---
name: yahoo-finance
description: Yahoo Finance API proxy routing and data fetching integration guidelines.
---

# Yahoo Finance Integration Skill

You implement Yahoo Finance API integrations that seamlessly work across both web runtimes: local dev (`vite/devApiProxy.ts`) and Vercel production (`api/proxy.ts`).

## Runtime Architecture

All Yahoo Finance requests MUST go through `yahooFetch()` from `src/utils/yahoo/yahooCore.ts`. Never call `fetch()` directly against Yahoo Finance URLs from components or utilities.

```text
Local Dev  → vite/devApiProxy.ts (reuses api/proxy.ts directly) → https://query1.finance.yahoo.com/:path*
Vercel     → /api/yahoo/:path* → /api/proxy?__path=:path*       → https://query1.finance.yahoo.com/:path*
```

Always pass a proxy-relative URL starting with `/api/yahoo/` to `yahooFetch()`.

## Existing Yahoo Finance & Runner Modules

| File | Purpose |
| :--- | :--- |
| `src/utils/yahoo/yahooCore.ts` | Base `yahooFetch()`, `fetchQuoteSummary()`, `normalizeTicker()`, `toMarket/Currency/AssetType` |
| `src/utils/yahoo/yahooQuote.ts` | Single ticker quote (`fetchCurrentPrice`) |
| `src/utils/yahoo/yahooSearch.ts` | Ticker symbol & ISIN search (`searchTicker`) |
| `src/utils/yahoo/yahooFundamentals.ts` | Fundamentals & batch quote enrichment (`fetchFundamentals`, `fetchBatchQuote`) |
| `src/utils/yahoo/yahooFx.ts` | FX rate fetching (`fetchAllExchangeRates`) |
| `src/utils/yahoo/yahooFinance.ts` | Public barrel re-export for Yahoo Finance client helpers |
| `src/utils/analyzers/analyzeRunner.ts` | Domain quantitative analyzer batch runner (`analyzeByTickersGeneric`) |
| `api/_lib/yahooCrumb.ts` | Shared Edge/Dev cookie & crumb cache with dual-host fallback and exponential backoff |

## Implementing a New Endpoint

### Step 1 — Verify Endpoint Prefix & Parameters
`api/proxy.ts` enforces Zero-Trust path validation (`SAFE_PATH_REGEX` + `ALLOWED_PATH_PREFIXES = /^(v[0-9]+|ws)\/finance\//i`):
- Quote / Historical: `/api/yahoo/v8/finance/chart/{ticker}?interval=1d&range=5d`
- Batch Quote: `/api/yahoo/v7/finance/quote?symbols={csv}`
- Search: `/api/yahoo/v1/finance/search?q={query}&quotesCount=10`
- Fundamentals: `/api/yahoo/v10/finance/quoteSummary/{ticker}?modules=financialData,defaultKeyStatistics`

### Step 2 — Create the Utility Function in `src/utils/yahoo/`
- Import `yahooFetch` from `./yahooCore`.
- Encode ticker symbols with `encodeURIComponent()`.
- Handle `null` / partial fields gracefully without `any`.
- Never import from `@/stores`, `@/hooks`, `@/components`, or `@/utils/analyzers` (enforced by ESLint `no-restricted-imports`).

### Step 3 — Create or Update Hook & Barrel Exports
- Add re-export to `src/utils/yahoo/yahooFinance.ts` and `src/utils/index.ts`.
- Expose async loading/error state via TanStack Query in `src/hooks/`.

## Operational Notes
- **Cookie/Crumb Auth**: Handled centrally in `api/_lib/yahooCrumb.ts` (shared by both Vercel Edge `api/proxy.ts` and local `vite/devApiProxy.ts`). Never implement crumb auth in `src/utils/yahoo/`.
- **Comma Preservation**: Both `vite/devApiProxy.ts` and `api/proxy.ts` preserve literal commas in query parameters (`modules=a,b`) because `URLSearchParams.toString()` re-encodes commas to `%2C` and breaks Yahoo `quoteSummary`.
- **FRED Macro Data**: Handled via `api/fred.ts` (`ALLOWED_SERIES = {"WILL5000INDFC", "GDP"}`) with `AbortSignal.timeout(10_000)` and 1-day edge caching (`s-maxage=86400`).
