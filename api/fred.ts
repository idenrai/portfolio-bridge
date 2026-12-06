// Vercel Edge Runtime — FRED (Federal Reserve Economic Data) 프록시
// FRED fredgraph.csv 엔드포인트는 CORS 헤더를 제공하지 않아 브라우저 직접 접근 불가
// 이 프록시를 통해 CSV를 가져옵니다.
//
// 사용 예: GET /api/fred?id=WILL5000INDFC
import {
  TIMEOUT_MS,
  buildCorsHeaders,
  handlePreflight,
  handleUpstreamError,
  jsonError,
  methodNotAllowed,
} from "./_lib/http";

export const config = { runtime: "edge" };

const ALLOWED_METHODS = "GET, OPTIONS";
const ALLOWED_SERIES = new Set(["WILL5000INDFC", "GDP"]);
const SERIES_ID_REGEX = /^[A-Z0-9_]{3,30}$/;

export default async function handler(request: Request) {
  const preflight = handlePreflight(request, ALLOWED_METHODS);
  if (preflight) return preflight;

  if (request.method !== "GET") {
    return methodNotAllowed(ALLOWED_METHODS);
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim() ?? "";

  // 형식 및 허용된 시리즈 ID 검증 (Zero-Trust)
  if (!SERIES_ID_REGEX.test(id) || !ALLOWED_SERIES.has(id)) {
    return jsonError(400, "Series not allowed or invalid", ALLOWED_METHODS);
  }

  // 1년 전 날짜를 cosd(cut-off start date)로 지정해 최소한의 데이터만 수신
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  const cosd = oneYearAgo.toISOString().slice(0, 10); // YYYY-MM-DD

  const fredUrl = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(id)}&cosd=${cosd}`;

  try {
    const res = await fetch(fredUrl, {
      headers: { "User-Agent": "portfolio-bridge/1.0" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!res.ok) {
      return jsonError(res.status, `FRED responded with ${res.status}`, ALLOWED_METHODS);
    }

    const text = await res.text();
    return new Response(text, {
      status: 200,
      headers: {
        ...buildCorsHeaders(ALLOWED_METHODS),
        "Content-Type": "text/csv; charset=utf-8",
        // 거시 경제 데이터: 1일 엣지 캐시 + 12시간 백그라운드 갱신
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      },
    });
  } catch (err) {
    return handleUpstreamError(
      `FRED Error: series=${id}`,
      err,
      "FRED API",
      ALLOWED_METHODS,
    );
  }
}
