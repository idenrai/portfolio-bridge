import { useMemo } from "react";
import { useT, useExchangeRates } from "@/hooks";
import { useSettingsStore } from "@/stores";
import { Card } from "@/components/common";
import { formatCurrency, fromKRW, cn } from "@/utils";
import type { RebalanceSuggestion } from "@/types";

interface GuruRebalanceTableProps {
  guruRebalancing: RebalanceSuggestion[];
}

export function GuruRebalanceTable({
  guruRebalancing,
}: GuruRebalanceTableProps) {
  const t = useT();
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: exchangeRates } = useExchangeRates();

  const rows = useMemo(
    () =>
      guruRebalancing.map((s) => {
        const diff = s.targetPercent - s.currentPercent;
        const roundedDiff = Number(diff.toFixed(1));
        const roundedAmount = Math.round(s.diffAmountKRW);
        return {
          category: s.category,
          label: t.category_labels[s.category] ?? s.category,
          currentText: `${s.currentPercent.toFixed(1)}%`,
          targetText: `${s.targetPercent.toFixed(1)}%`,
          diffText: `${roundedDiff > 0 ? "+" : ""}${roundedDiff.toFixed(1)}%p`,
          amountText: `${roundedAmount > 0 ? "+" : ""}${formatCurrency(fromKRW(roundedAmount, baseCurrency, exchangeRates), baseCurrency, true)}`,
          diffColor:
            roundedDiff > 0
              ? "text-emerald-400"
              : roundedDiff < 0
                ? "text-rose-400"
                : "text-zinc-400",
          amountColor:
            roundedAmount > 0
              ? "text-emerald-400"
              : roundedAmount < 0
                ? "text-rose-400"
                : "text-zinc-400",
        };
      }),
    [guruRebalancing, t.category_labels, baseCurrency, exchangeRates],
  );

  return (
    <Card title={t.guru_rebalance_title}>
      {/* 모바일(<sm): 가로 스크롤 없는 2줄 컴팩트 터미널 리스트 */}
      <div className="divide-y divide-zinc-800/60 sm:hidden">
        {rows.map((r) => (
          <div key={r.category} className="flex flex-col gap-1 py-2.5 font-mono first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate text-xs font-semibold text-zinc-100">
                {r.label}
              </span>
              <div className="flex shrink-0 items-baseline gap-2 text-xs tabular-nums">
                <span className={cn("font-semibold", r.diffColor)}>{r.diffText}</span>
                <span className={cn("font-bold", r.amountColor)}>{r.amountText}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs-plus text-zinc-400 tabular-nums">
              <span>
                {t.guru_col_current} {r.currentText} → {t.guru_col_guru_target} {r.targetText}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 태블릿/데스크톱(sm+): 기존 5열 테이블 */}
      <div className="-mx-4 hidden overflow-x-auto px-4 sm:block md:-mx-5 md:px-5">
        <table className="w-full min-w-125 text-sm">
          <thead>
            <tr className="border-b border-zinc-800/80 text-left font-mono text-xs-plus tracking-wider text-zinc-400 uppercase">
              <th className="pb-2 font-medium">{t.guru_col_category}</th>
              <th className="pb-2 text-right font-medium">
                {t.guru_col_current}
              </th>
              <th className="pb-2 text-right font-medium">
                {t.guru_col_guru_target}
              </th>
              <th className="pb-2 text-right font-medium">
                {t.guru_col_diff}
              </th>
              <th className="pb-2 text-right font-medium">
                {t.guru_col_amount}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/40">
            {rows.map((r) => (
              <tr key={r.category} className="transition-colors hover:bg-zinc-900/40">
                <td className="py-2 font-mono text-xs text-zinc-200">{r.label}</td>
                <td className="py-2 text-right font-mono text-xs text-zinc-300 tabular-nums">
                  {r.currentText}
                </td>
                <td className="py-2 text-right font-mono text-xs text-zinc-300 tabular-nums">
                  {r.targetText}
                </td>
                <td className={cn("py-2 text-right font-mono text-xs font-medium tabular-nums", r.diffColor)}>
                  {r.diffText}
                </td>
                <td className={cn("py-2 text-right font-mono text-xs tabular-nums", r.amountColor)}>
                  {r.amountText}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
