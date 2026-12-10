import { yahooFetch, YahooRateLimitError } from "./yahooCore";
import type { CurrencyCode } from "@/types";

/**
 * Yahoo Finance에서 환율을 KRW 기준으로 조회
 */
export async function fetchExchangeRate(
  fromCurrency: string,
  toCurrency = "KRW",
): Promise<number | null> {
  if (fromCurrency === toCurrency) return 1;

  const symbol = `${fromCurrency}${toCurrency}=X`;
  const url = `/api/yahoo/v8/finance/chart/${symbol}?interval=1d&range=1d`;

  const res = await yahooFetch(url);
  if (res.status === 429) {
    throw new YahooRateLimitError();
  }
  if (!res.ok) return null;
  const data = await res.json();
  const result = data.chart?.result?.[0];
  if (!result) return null;

  return result.meta?.regularMarketPrice ?? null;
}

/**
 * KRW 기준 환율 전체 갱신 (JPY, USD, EUR → KRW)
 * 부분 성공 시 수신된 환율을 보존하고, 전부 실패한 경우에만 예외를 발생시킵니다.
 */
export async function fetchAllExchangeRates(): Promise<
  Partial<Record<CurrencyCode, number>>
> {
  const currencies = ["JPY", "USD", "EUR"] as const;
  const settled = await Promise.allSettled(
    currencies.map((code) => fetchExchangeRate(code, "KRW")),
  );

  const result: Partial<Record<CurrencyCode, number>> = {};
  let rateLimitedError: YahooRateLimitError | null = null;

  settled.forEach((entry, idx) => {
    const code = currencies[idx];
    if (entry.status === "fulfilled" && entry.value !== null) {
      result[code] = entry.value;
    } else if (
      entry.status === "rejected" &&
      entry.reason instanceof YahooRateLimitError
    ) {
      rateLimitedError = entry.reason;
    }
  });

  if (Object.keys(result).length === 0) {
    if (rateLimitedError) throw rateLimitedError;
    throw new Error("Failed to fetch exchange rates");
  }
  return result;
}
