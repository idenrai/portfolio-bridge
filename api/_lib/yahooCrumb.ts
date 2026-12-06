// Yahoo Finance 쿠키 및 Crumb 인증 캐시/재발급 헬퍼 (Web Standard API 전용)
import { TIMEOUT_MS } from "./http";

export const YAHOO_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const COOKIE_URLS = [
  "https://fc.yahoo.com/",
  "https://finance.yahoo.com/",
] as const;

const CRUMB_URLS = [
  "https://query2.finance.yahoo.com/v1/test/getcrumb",
  "https://query1.finance.yahoo.com/v1/test/getcrumb",
] as const;

const CRUMB_TTL = 5 * 60_000; // 5 min

let _crumb = "";
let _cookie = "";
let _crumbTs = 0;
let _retryBaseDelayMs = 2000;
let _inflightCrumb: Promise<{ crumb: string; cookie: string }> | null = null;

/** 단위 테스트용 캐시 초기화 */
export function resetCrumbCache(): void {
  _crumb = "";
  _cookie = "";
  _crumbTs = 0;
  _inflightCrumb = null;
}

/** 단위 테스트용 재시도 기본 지연시간 설정 */
export function setCrumbRetryBaseDelayMs(ms: number): void {
  _retryBaseDelayMs = ms;
}

function extractCookies(headers: Headers): string {
  const parts: string[] = [];
  const maybeGetSetCookie = (
    headers as Headers & { getSetCookie?: () => string[] }
  ).getSetCookie;

  if (typeof maybeGetSetCookie === "function") {
    for (const sc of maybeGetSetCookie.call(headers)) {
      const name = sc.split(";")[0]?.trim();
      if (name) parts.push(name);
    }
  }

  if (parts.length === 0) {
    const raw = headers.get("set-cookie") ?? "";
    for (const piece of raw.split(/,(?=[^ ])/)) {
      const name = piece.trim().split(";")[0]?.trim();
      if (name) parts.push(name);
    }
  }

  return parts.join("; ");
}

async function fetchNewCrumb(): Promise<{ crumb: string; cookie: string }> {
  let cookie = "";
  for (const cookieUrl of COOKIE_URLS) {
    try {
      const r1 = await fetch(cookieUrl, {
        redirect: "manual",
        headers: { "User-Agent": YAHOO_UA },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      cookie = extractCookies(r1.headers);
      void r1.body?.cancel();
      if (cookie) break;
    } catch {
      // 다음 쿠키 호스트로 폴백
    }
  }

  let crumb = "";
  let lastErr = "";

  for (const crumbUrl of CRUMB_URLS) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r2 = await fetch(crumbUrl, {
          headers: { "User-Agent": YAHOO_UA, Cookie: cookie },
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (r2.status === 429) {
          void r2.body?.cancel();
          lastErr = "429 rate limited";
          if (_retryBaseDelayMs > 0) {
            await new Promise((resolve) =>
              setTimeout(resolve, _retryBaseDelayMs * 2 ** attempt),
            );
          }
          continue;
        }
        if (!r2.ok) {
          void r2.body?.cancel();
          lastErr = `status ${r2.status}`;
          break;
        }
        crumb = (await r2.text()).trim();
        if (crumb) break;
      } catch (err) {
        lastErr = String(err);
      }
    }
    if (crumb) break;
  }

  if (!crumb) {
    throw new Error(`crumb fetch failed: ${lastErr || "empty crumb"}`);
  }

  _crumb = crumb;
  _cookie = cookie;
  _crumbTs = Date.now();
  return { crumb, cookie };
}

/**
 * Yahoo Finance 쿠키 + Crumb 발급 (메모리 캐시, Singleflight 병합 및 이중 호스트/지수 백오프 포함)
 */
export async function getYahooCrumb(
  force = false,
): Promise<{ crumb: string; cookie: string }> {
  if (!force && _crumb && Date.now() - _crumbTs < CRUMB_TTL) {
    return { crumb: _crumb, cookie: _cookie };
  }

  if (!force && _inflightCrumb) {
    return _inflightCrumb;
  }

  const pending = fetchNewCrumb().finally(() => {
    if (_inflightCrumb === pending) {
      _inflightCrumb = null;
    }
  });

  if (!force) {
    _inflightCrumb = pending;
  }

  return pending;
}
