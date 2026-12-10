// Vercel Edge Runtime — Yahoo Finance 프록시
// catch-all 파일명([...path])이 Vite 프리셋에서 작동하지 않아
// 일반 파일명 + vercel.json rewrites 조합으로 라우팅합니다.
import {
  TIMEOUT_MS,
  buildCorsHeaders,
  handlePreflight,
  handleUpstreamError,
  jsonError,
  methodNotAllowed,
} from "./_lib/http";
import {
  YAHOO_UA,
  YahooRateLimitError,
  getRemainingCooldownSec,
  getYahooCrumb,
  markYahooRateLimited,
} from "./_lib/yahooCrumb";

export const config = { runtime: "edge" };

const ALLOWED_METHODS = "GET, POST, OPTIONS";
// 환율(USDKRW=X), 지수(^W5000 / %5EW5000), 거래소 접미사(., -), 쉼표를 허용
const SAFE_PATH_REGEX = /^[a-zA-Z0-9/_.,^=%-]+$/;
const ALLOWED_PATH_PREFIXES = /^(v[0-9]+|ws)\/finance\//i;
// eslint-disable-next-line no-control-regex
const CONTROL_CHAR_REGEX = /[\x00-\x1f\x7f]/;

let _rateLimitDelayMs = 1000;

/** 단위 테스트용 429 재시도 대기시간 설정 */
export function setProxyRateLimitDelayMs(ms: number): void {
  _rateLimitDelayMs = ms;
}

function hasUnsafePathTokens(value: string): boolean {
  return (
    value.includes("..") ||
    value.includes("//") ||
    value.includes("\\") ||
    CONTROL_CHAR_REGEX.test(value)
  );
}

/**
 * Yahoo Finance 프록시 핸들러
 *
 * vercel.json rewrite:
 *   /api/yahoo/:path* → /api/proxy?__path=:path*
 *
 * `__path` 쿼리 파라미터에서 Yahoo API 경로를 추출합니다.
 */
export default async function handler(request: Request) {
  const preflight = handlePreflight(request, ALLOWED_METHODS);
  if (preflight) return preflight;

  if (request.method !== "GET" && request.method !== "POST") {
    return methodNotAllowed(ALLOWED_METHODS);
  }

  const url = new URL(request.url);

  // rewrite를 통해 전달된 Yahoo API 경로
  const yahooPath = url.searchParams.get("__path")?.trim() ?? "";
  if (!yahooPath) {
    return jsonError(400, "Missing __path parameter", ALLOWED_METHODS);
  }

  // 보안 1차: 원시 경로 포맷 및 비정상 문자열 검증
  if (!SAFE_PATH_REGEX.test(yahooPath) || hasUnsafePathTokens(yahooPath)) {
    console.error(`[Proxy Error] Suspicious path detected: ${yahooPath}`);
    return jsonError(400, "Invalid path parameter", ALLOWED_METHODS);
  }

  // 보안 2차: URL 디코딩 후 인코딩 우회(%2e%2e, %2f%2f, %5c, ?, #, 제어문자) 검증
  let decodedPath = "";
  try {
    decodedPath = decodeURIComponent(yahooPath);
  } catch {
    console.error(`[Proxy Error] Malformed URI encoding: ${yahooPath}`);
    return jsonError(400, "Invalid path encoding", ALLOWED_METHODS);
  }

  if (
    hasUnsafePathTokens(decodedPath) ||
    decodedPath.includes("?") ||
    decodedPath.includes("#")
  ) {
    console.error(`[Proxy Error] Unsafe decoded path detected: ${yahooPath}`);
    return jsonError(400, "Invalid path parameter", ALLOWED_METHODS);
  }

  // 허용된 Yahoo Finance API 네임스페이스 검증 (원시 및 디코딩 경로 모두 일치)
  if (!ALLOWED_PATH_PREFIXES.test(decodedPath)) {
    console.error(`[Proxy Error] Unrecognized endpoint prefix: ${yahooPath}`);
    return jsonError(400, "Endpoint prefix not allowed", ALLOWED_METHODS);
  }

  // 업스트림 요청 시 원시 `^`가 포함된 경우 표준 `%5E`로 정규화
  const safeUpstreamPath = yahooPath.replace(/\^/g, "%5E");

  // ⚠️ URLSearchParams.toString()은 쉼표(,)를 %2C로 재인코딩합니다.
  // 원본 URL에서 __path= 및 클라이언트 주입 crumb= 부분만 제거하여 쉼표를 보존합니다.
  const originalSearch = url.search
    .replace(/[?&](?:__path|crumb)=[^&]*/g, "")
    .replace(/^&/, "?");

  // POST 바디는 재시도 시 스트림 재소진 방지를 위해 미리 버퍼링
  const bufferedBody =
    request.method === "POST" && request.body
      ? await request.arrayBuffer()
      : undefined;

  const doFetch = async (forceNewCrumb: boolean) => {
    const { crumb, cookie } = await getYahooCrumb(forceNewCrumb);
    const sep = originalSearch ? "&" : "?";
    const targetUrl = `https://query1.finance.yahoo.com/${safeUpstreamPath}${originalSearch}${sep}crumb=${encodeURIComponent(crumb)}`;

    const reqHeaders: Record<string, string> = {
      "User-Agent": YAHOO_UA,
      Cookie: cookie,
    };

    const init: RequestInit = {
      method: request.method,
      headers: reqHeaders,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    };

    if (bufferedBody !== undefined) {
      init.body = bufferedBody;
      const ct = request.headers.get("content-type");
      if (ct) reqHeaders["Content-Type"] = ct;
    }

    return fetch(targetUrl, init);
  };

  try {
    let response = await doFetch(false);

    if (response.status === 401 || response.status === 403) {
      void response.body?.cancel();
      response = await doFetch(true);
    } else if (response.status === 429) {
      void response.body?.cancel();
      if (_rateLimitDelayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, _rateLimitDelayMs));
      }
      response = await doFetch(false);
    }

    const headers = new Headers(buildCorsHeaders(ALLOWED_METHODS));
    const contentType = response.headers.get("content-type");
    if (contentType) headers.set("Content-Type", contentType);

    if (response.status === 429) {
      const retryAfterSec = markYahooRateLimited();
      headers.set("Retry-After", String(retryAfterSec));
      headers.set("Cache-Control", "no-store");
    } else if (response.status >= 400) {
      headers.set("Cache-Control", "no-store");
    } else if (request.method === "GET" && response.status === 200) {
      // 200 OK GET 응답에 대해 엔드포인트별 스마트 엣지 캐시 적용 (Yahoo 429 레이트리밋 방어 및 응답속도 향상)
      if (decodedPath.includes("/chart/")) {
        // 과거 차트/시계열 데이터: 5분 엣지 캐시 + 10분 백그라운드 갱신
        headers.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
      } else if (decodedPath.includes("/quoteSummary/") || decodedPath.includes("/search")) {
        // 재무제표 / 티커 검색: 1분 엣지 캐시 + 2분 백그라운드 갱신
        headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=120");
      } else {
        // 실시간 시세: 15초 엣지 캐시 + 30초 백그라운드 갱신
        headers.set("Cache-Control", "public, s-maxage=15, stale-while-revalidate=30");
      }
    }

    // 204/304 응답은 Web Response 생성자 규약상 null 본문 필수
    if (response.status === 204 || response.status === 304) {
      void response.body?.cancel();
      return new Response(null, {
        status: response.status,
        headers,
      });
    }

    return new Response(await response.text(), {
      status: response.status,
      headers,
    });
  } catch (err) {
    if (
      err instanceof YahooRateLimitError ||
      (err instanceof Error && err.name === "YahooRateLimitError")
    ) {
      const retryAfterSec =
        err instanceof YahooRateLimitError
          ? err.retryAfterSec
          : getRemainingCooldownSec();
      console.error("[Yahoo Proxy RateLimit]", err);
      return jsonError(429, "Yahoo Finance rate limited", ALLOWED_METHODS, {
        "Retry-After": String(retryAfterSec),
        "Cache-Control": "no-store",
      });
    }
    return handleUpstreamError("Yahoo Proxy Error", err, "Yahoo Finance", ALLOWED_METHODS);
  }
}
