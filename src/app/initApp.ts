import type { Lang } from "@/i18n";
import type { CurrencyCode } from "@/types";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { registerDefaultLangProvider } from "@/utils/calc/currency";

const LANG_TO_CURRENCY: Record<Lang, CurrencyCode> = {
  ko: "KRW",
  ja: "JPY",
  en: "USD",
  de: "EUR",
};

let initialized = false;

/**
 * 앱 전역 사이드이펙트(언어-기준통화 연동 구독, 통화 포매터 언어 프로바이더)를
 * 단 1회 멱등하게 초기화합니다.
 */
export function initAppSideEffects(): void {
  if (initialized) return;
  initialized = true;

  registerDefaultLangProvider(() => useLanguageStore.getState().lang);

  useLanguageStore.subscribe((state, prevState) => {
    if (state.lang !== prevState.lang) {
      const { isBaseCurrencyManuallySet, setBaseCurrency } =
        useSettingsStore.getState();
      if (!isBaseCurrencyManuallySet) {
        setBaseCurrency(LANG_TO_CURRENCY[state.lang], false);
      }
    }
  });
}
