# Yahoo Finance & FRED Proxy Integration

Yahoo Finance 및 FRED API 연동 프록시 시스템입니다.

## Core Rule

**Never call `fetch()` directly against external market or economic API URLs from React components or utility code.**
Always route requests through the proxy layer via `yahooFetch()` from `src/utils/yahoo/yahooCore.ts` or FRED proxy endpoints.

**React 컴포넌트나 유틸리티 코드에서 외부 시세/경제 API URL로 `fetch()`를 직접 호출하지 마세요.**
항상 `src/utils/yahoo/yahooCore.ts`의 `yahooFetch()` 또는 FRED 프록시 엔드포인트를 통해 요청하세요.

## Runtime Detection

`yahooFetch()` auto-detects the environment and routes requests accordingly.

`yahooFetch()`는 실행 환경을 자동 감지하여 적절한 경로로 요청을 라우팅합니다.

| Environment / 환경 | Detection / 감지 방법 | Mechanism / 메커니즘 |
| --- | --- | --- |
| Local dev (Vite) | `import.meta.env.DEV` | Vite dev proxy plugin at `/api/yahoo/…` |
| Vercel deployment | Production runtime | Vercel Edge Runtime proxy (`api/proxy.ts`, `api/fred.ts`) |

## Utility Files

| File | Purpose |
| --- | --- |
| `yahooCore.ts` | Runtime detection, `normalizeTicker()`, `yahooFetch()`, `fetchQuoteSummary()` base / 런타임 감지, 티커 정규화, 기본 fetch 함수 (범용 채점 실행기 `analyzeByTickersGeneric`는 `src/utils/analyzers/analyzeRunner.ts`에 위치) |
| `yahooSearch.ts` | Ticker search (`/v1/finance/search`) / 종목 검색 |
| `yahooQuote.ts` | Single ticker current price / 단일 종목 현재가 |
| `yahooFinance.ts` | Combined search and quote helpers / 검색·시세 통합 헬퍼 |
| `yahooFundamentals.ts` | Financial fundamentals / 재무 기초 데이터 |
| `yahooFx.ts` | Exchange rate pairs (e.g., `USDKRW=X`) / 환율 쌍 |

## Endpoints

| Endpoint | Usage |
| --- | --- |
| `query1.finance.yahoo.com/v1/finance/search` | Ticker search / 종목 검색 |
| `query1.finance.yahoo.com/v8/finance/chart/{ticker}` | Current price / 현재가 |
| `query1.finance.yahoo.com/v7/finance/quote` | Batch quote & market stats (`fetchBatchQuote`) / 일괄 시세 및 통계 |
| `query1.finance.yahoo.com/v10/finance/quoteSummary/{ticker}` | Fundamentals / 재무 데이터 |
| `fred.stlouisfed.org/graph/fredgraph.csv` | Economic data series (via `api/fred.ts`) / 거시경제 지표 데이터 |

Dividend yield scaling normalization: `fetchBatchQuote` normalizes `/v7/finance/quote` dividend yields (which arrive on a 0–100 percentage scale) to a decimal ratio (`0.01 = 1%`), matching `quoteSummary.summaryDetail` conventions and preventing 100x calculation skew across analyzers and AI prompt generators.

배당수익률 스케일 정규화: `fetchBatchQuote`는 `/v7/finance/quote`에서 백분율 스케일(0~100)로 제공되는 배당수익률을 소수점 비율(`0.01 = 1%`)로 정규화하여 `quoteSummary.summaryDetail` 규격과 일치시키며, 분석기 및 AI 프롬프트 생성기에서의 100배 왜곡 현상을 원천 방지합니다.

Fundamentals modules used: `financialData`, `incomeStatementHistory`, `balanceSheetHistory`,
`earningsHistory`, `defaultKeyStatistics`.

사용하는 펀더멘털 모듈: 위 목록과 동일합니다.

## Fundamentals Fallback Strategy

To maximize data coverage for Korean and Japanese stocks.

한국·일본 종목의 데이터 커버리지를 최대화하기 위한 폴백 전략입니다.

```text
financialData
  → incomeStatementHistory
    → balanceSheetHistory
      → earningsHistory
        → implied / calculated values
```

Applied in `yahooFundamentals.ts` and used by all 6 quantitative analyzers.

`yahooFundamentals.ts`에 적용되며 6종 정량 채점기 모두가 사용합니다.

## Vite Proxy (Local Dev)

Configured via `vite/devApiProxy.ts` and registered in `vite.config.ts`. Converts Node HTTP requests/responses to Web Standard `Request`/`Response` and executes the exact `api/health.ts`, `api/fred.ts`, and `api/proxy.ts` handlers directly—guaranteeing 100% local/production parity without duplicate logic.

`vite/devApiProxy.ts`에서 구성되어 `vite.config.ts`에 등록됩니다. Node 요청/응답을 Web Standard `Request`/`Response`로 변환해 `api/health.ts`, `api/fred.ts`, `api/proxy.ts` 핸들러를 직접 실행하므로 중복 코드 없이 로컬과 프로덕션 동작이 100% 일치합니다.

## Vercel Edge Proxies & Shared Helpers (`api/_lib/`)

Shared Web-Standard helpers reside under `api/_lib/` (ignored as routes by Vercel's `_` prefix convention):
- `api/_lib/http.ts`: Shared CORS headers, `OPTIONS` preflight, `405` rejection, JSON error helpers, and `TimeoutError` (`504`) classification.
- `api/_lib/yahooCrumb.ts`: Warm in-memory cookie/crumb cache with dual cookie/crumb host fallback, unified singleflight promise coalescing (`_inflightCrumb`, including `force=true` refreshes), `COOKIE_URLS`/`CRUMB_URLS` `429` detection, discarded body cancellation, and a 30-second `429` circuit breaker (`_rateLimitedUntil`, `markYahooRateLimited()`, `YahooRateLimitError`). / 이중 호스트 폴백, `force=true` 갱신까지 병합하는 통합 singleflight(`_inflightCrumb`), 쿠키/크럼 엔드포인트 `429` 감지, 폐기 응답 본문 해제 및 30초 `429` 서킷 브레이커(`_rateLimitedUntil`, `markYahooRateLimited`, `YahooRateLimitError`)가 적용된 인메모리 쿠키·크럼 캐시.

### 1. Yahoo Finance Proxy (`api/proxy.ts`)
- **Runtime**: Vercel Edge Runtime (`export const config = { runtime: "edge" };`).
- **Routing**: `vercel.json` rewrite maps `/api/yahoo/:path*` to `/api/proxy?__path=:path*`.
- **Zero-Trust Validation**: Restricts methods to `GET`, `POST`, `OPTIONS` (returns `405 Method Not Allowed` with `Allow` header otherwise). Enforces path validation regex (`/^[a-zA-Z0-9/_.,^=%-]+$/`) allowing FX (`=`) and index (`^`, `%5E`) tickers, applies a `decodeURIComponent` second-pass traversal/smuggling check (`..`, `//`, `\`, control chars, `?`, `#`), strips client-supplied `__path`/`crumb` params, and restricts prefixes to allowed namespaces (`^(v[0-9]+|ws)/finance/`). / 허용 메서드 제한(`GET`, `POST`, `OPTIONS`), FX(`=`)·지수(`^`, `%5E`)를 허용하는 경로 정규식 검증, `decodeURIComponent` 2차 디코딩 기반 인코딩 경로 탐색 차단 및 클라이언트 `crumb` 파라미터 제거.
- **Resilience & Timeout Guard**: Upstream fetches use `AbortSignal.timeout(10_000)` to eliminate hanging edge executions (returns `504 Gateway Timeout` on timeout).
- **Smart Edge Caching**:
  - `chart` (historical/range): `public, s-maxage=300, stale-while-revalidate=600` (5 minutes)
  - `quoteSummary` / `search`: `public, s-maxage=60, stale-while-revalidate=120` (1 minute)
  - Real-time quote: `public, s-maxage=15, stale-while-revalidate=30` (15 seconds)
  - Errors & Rate Limits (`>= 400` / `429`): `Cache-Control: no-store` (with dynamic `Retry-After` seconds header on `429` to prevent CDN/browser error caching and retry storms)
- Does **not** accept or store user portfolio data.

### 2. FRED Economic Data Proxy (`api/fred.ts`)
- **Runtime**: Vercel Edge Runtime (`export const config = { runtime: "edge" };`).
- **Endpoint**: `/api/fred?id={seriesId}`.
- **Validation**: Rejects non-GET/OPTIONS with `405 Method Not Allowed`. Enforces regex check (`/^[A-Z0-9_]{3,30}$/`) and whitelist matching (`WILL5000INDFC`, `GDP`).
- **Resilience & Timeout Guard**: Uses `AbortSignal.timeout(10_000)` to guard upstream FRED CSV requests.
- **Edge Caching**: Applies 1-day public edge cache (`Cache-Control: public, s-maxage=86400, stale-while-revalidate=43200`).

### 3. Health Check (`api/health.ts`)
- **Runtime**: Vercel Edge Runtime.
- **Endpoint**: `/api/health`.
- **Validation**: Rejects non-GET/OPTIONS with `405 Method Not Allowed`.
- **Cache Control**: `no-store, no-cache, must-revalidate, proxy-revalidate`.
- **Payload**: `{ status: "healthy", ok: true, timestamp: Date.now(), runtime: "edge" }`.

## Crumb Fetching, Rate-Limit Circuit Breaker & Resilience Strategy

To bypass cookie restrictions and prevent `429 Too Many Requests` retry storms:
- **Unified Singleflight & Short Retries (`yahooCrumb.ts`)**: Both cold-start and `force=true` refreshes share `_inflightCrumb` to eliminate thundering-herd `getcrumb` requests across concurrent calls. Crumb retries are bounded to a single 600ms retry per host, and `429` responses from `fc.yahoo.com` / `finance.yahoo.com` immediately short-circuit before calling `getcrumb`.
- **30-Second Proxy Circuit Breaker (`api/proxy.ts` + `yahooCrumb.ts`)**: When `COOKIE_URLS`, `CRUMB_URLS`, or target endpoints repeatedly return `429`, `markYahooRateLimited()` activates a 30-second `_rateLimitedUntil` cooldown so subsequent proxy requests fail fast with HTTP `429`, `Retry-After`, and `Cache-Control: no-store` instead of blocking downstream UI. `401/403` crumb refreshes and `429` single-retry paths are mutually exclusive.
- **Client Fast-Fail & Partial Success Preservation (`src/utils/yahoo/*`, `usePriceRefresh`, `useExchangeRates`)**: Client helpers throw `YahooRateLimitError` on `429` without redundant retries or empty `fetchFundamentals` loops; `fetchAllExchangeRates` (`Promise.allSettled`) and multi-chunk `fetchBatchQuote` preserve already-fetched partial results; `usePriceRefresh` halts after `YahooRateLimitError` or 3 consecutive chart failures and throws on total 0-hit failure so React Query retains prior cached quotes.

쿠키 제한을 우회하고 `429 Too Many Requests` 연쇄 지연 폭풍을 차단하기 위해 프록시와 클라이언트 모두에 다중 보호 계층을 적용했습니다:
- **통합 Singleflight & 짧은 재시도 (`yahooCrumb.ts`)**: 최초 발급과 `force=true` 재발급 모두 `_inflightCrumb`를 공유해 동시 요청의 중복 크럼 조회를 제거하며, 호스트당 짧은 1회(`600ms`) 재시도로 제한하고 쿠키 호스트(`COOKIE_URLS`) `429` 시 `getcrumb`를 건너뜁니다.
- **프록시 30초 서킷 브레이커 (`api/proxy.ts`)**: 쿠키/크럼 또는 타깃 엔드포인트가 연이어 `429`를 반환하면 30초 쿨다운(`_rateLimitedUntil`)을 활성화해 후속 요청을 즉시 HTTP `429`(`Retry-After`, `Cache-Control: no-store`)로 차단합니다.
- **클라이언트 빠른 실패 및 부분 성공·캐시 보존 (`src/utils/yahoo/*`, `usePriceRefresh`, `useExchangeRates`)**: `429` 시 `YahooRateLimitError`로 즉시 중단하고 불필요한 펀더멘털 폴백 루프를 제거했으며, 환율 조회(`Promise.allSettled`)·다중 청크 배치 조회의 부분 성공과 전체 실패 시 React Query 기존 캐시(`retry: 0`)를 안전하게 보존합니다.

## Exchange Rate Caching

Rates are stored in `useSettingsStore.exchangeRates`.

환율은 `useSettingsStore.exchangeRates`에 저장됩니다.

| Condition / 조건 | Behavior / 동작 |
| --- | --- |
| Last fetch < 1 hour ago / 마지막 조회 1시간 이내 | Use cached rates / 캐시 사용 |
| Fetch fails, cache < 24 hours / 조회 실패, 24시간 이내 캐시 | Cached + amber warning / 캐시 + 경고 |
| Fetch fails, cache > 24 hours / 조회 실패, 24시간 초과 캐시 | Show error / 오류 표시 |

Refresh is triggered automatically on app startup via `useDataRefresh`.

앱 시작 시 `useDataRefresh`를 통해 자동으로 새로고침이 실행됩니다.

## Notes

- Uses **unofficial** Yahoo Finance API endpoints — API changes may break data fetching without notice. / **비공식** Yahoo Finance API 엔드포인트를 사용하므로 API 변경 시 예고 없이 조회가 실패할 수 있습니다.
- Japanese investment trusts and other assets not found in search must be registered manually. / 일본 투자신탁 등 검색되지 않는 자산은 수동으로 등록해야 합니다.
- Commercial use may violate Yahoo's Terms of Service — for personal, non-commercial use only. / 상업적 이용은 Yahoo 이용약관에 따라 제한될 수 있으므로 개인 비상업적 용도로만 사용하세요.
