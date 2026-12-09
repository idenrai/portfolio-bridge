/** 통화 코드 */
export type CurrencyCode = "KRW" | "JPY" | "USD" | "EUR";

/** 기본 환율 (수동 입력 초기값, 2026-12 기준 근사치) */
export const DEFAULT_RATES: Record<CurrencyCode, number> = {
  KRW: 1,
  JPY: 9.0, // 1 JPY ≈ 9.0 KRW
  USD: 1330, // 1 USD ≈ 1,330 KRW
  EUR: 1430, // 1 EUR ≈ 1,430 KRW
};

/** 통화 기호 */
export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  KRW: "₩",
  JPY: "¥",
  USD: "$",
  EUR: "€",
};

/** 통화별 한글 라벨 */
export const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  KRW: "원화 (KRW)",
  JPY: "엔화 (JPY)",
  USD: "달러 (USD)",
  EUR: "유로 (EUR)",
};
