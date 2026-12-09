import { useSettingsStore, useLanguageStore } from "@/stores";
import { useT } from "@/hooks";
import { Card, CustomSelect } from "@/components/common";
import { Monitor } from "lucide-react";
import type { CurrencyCode } from "@/types";
import type { Lang } from "@/i18n";

const LANGUAGE_OPTIONS: { value: Lang; label: string }[] = [
  { value: "ko", label: "한국어 (KR)" },
  { value: "en", label: "English (US)" },
  { value: "ja", label: "日本語 (JP)" },
  { value: "de", label: "Deutsch (DE)" },
];

export function DisplaySection() {
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const setBaseCurrency = useSettingsStore((s) => s.setBaseCurrency);
  const lang = useLanguageStore((s) => s.lang);
  const setLang = useLanguageStore((s) => s.setLang);
  const t = useT();

  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <Monitor aria-hidden="true" className="size-4 text-emerald-500" />
          {t.settings_display_title}
        </div>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-zinc-400">
          {t.settings_display_currency_desc}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-zinc-400">
              {t.settings_display_currency_title}
            </span>
            <CustomSelect<CurrencyCode>
              value={baseCurrency}
              onChange={(val) => setBaseCurrency(val, true)}
              ariaLabel={t.settings_display_currency_title}
              options={[
                { value: "KRW", label: t.currency_krw },
                { value: "USD", label: t.currency_usd },
                { value: "JPY", label: t.currency_jpy },
                { value: "EUR", label: t.currency_eur },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-zinc-400">
              {t.settings_language_label}
            </span>
            <CustomSelect<Lang>
              value={lang}
              onChange={(val) => setLang(val)}
              ariaLabel={t.settings_language_label}
              options={LANGUAGE_OPTIONS}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
