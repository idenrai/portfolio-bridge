import { useState, memo } from "react";
import { Card } from "@/components/common";
import { TargetAllocationModal } from "@/components/portfolio";
import { useSettingsStore } from "@/stores";
import { useT, useExchangeRates } from "@/hooks";
import { formatCurrency, fromKRW, cn } from "@/utils";
import type { RebalanceSuggestion, AssetCategory } from "@/types";

interface Props {
  rebalancing: RebalanceSuggestion[];
}

export const CategoryAnalysisCard = memo(function CategoryAnalysisCard({
  rebalancing,
}: Props) {
  const t = useT();
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: rates } = useExchangeRates();
  const [modalOpen, setModalOpen] = useState(false);

  const convert = (krw: number) => fromKRW(krw, baseCurrency, rates);

  const setTargetBtn = (
    <button
      type="button"
      onClick={() => setModalOpen(true)}
      className="inline-flex min-h-8 cursor-pointer items-center rounded-none border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
    >
      {t.category_set_target}
    </button>
  );

  const modal = (
    <TargetAllocationModal
      open={modalOpen}
      onClose={() => setModalOpen(false)}
    />
  );

  if (rebalancing.length === 0) {
    return (
      <>
        <Card title={t.category_title} action={setTargetBtn}>
          <p className="py-4 text-center text-sm text-zinc-400">
            {t.category_empty}
          </p>
        </Card>
        {modal}
      </>
    );
  }

  const maxPercent = Math.max(
    ...rebalancing.map((r) => Math.max(r.currentPercent, r.targetPercent)),
    1,
  );
  const hasSignificantDrift = rebalancing.some(
    (r) => Math.abs(r.targetPercent - r.currentPercent) > 1,
  );

  return (
    <>
      <Card title={t.category_title} action={setTargetBtn}>
        <div className="space-y-3">
          {rebalancing.map((r) => {
            const diff = r.currentPercent - r.targetPercent;
            const absDiff = Math.abs(diff);
            const isOver = diff > 0;
            const needsRebalance = absDiff > 1;
            const isBuy = r.diffAmountKRW > 0;
            const label =
              t.category_labels[r.category as AssetCategory] ?? r.category;
            return (
              <div key={r.category} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-xs font-medium text-zinc-200">
                    {label}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs-plus tabular-nums">
                    <span
                      className={cn(
                        "font-medium",
                        absDiff > 5
                          ? isOver
                            ? "text-amber-400"
                            : "text-blue-400"
                          : "text-zinc-300",
                      )}
                    >
                      {r.currentPercent.toFixed(1)}% / {r.targetPercent}%
                      {needsRebalance && (
                        <span className="ml-1">
                          ({isOver ? "+" : ""}
                          {diff.toFixed(1)}%p)
                        </span>
                      )}
                    </span>
                    {needsRebalance && (
                      <span
                        className={cn(
                          "rounded-none border px-1.5 py-0.5 text-xs-plus font-semibold",
                          isBuy
                            ? "border-red-500/30 bg-red-500/10 text-red-400"
                            : "border-blue-500/30 bg-blue-500/10 text-blue-400",
                        )}
                      >
                        {isBuy ? t.rebalance_buy : t.rebalance_sell}{" "}
                        {formatCurrency(
                          Math.abs(convert(r.diffAmountKRW)),
                          baseCurrency,
                          true,
                        )}
                      </span>
                    )}
                  </div>
                </div>
                <div className="relative h-2">
                  <div className="absolute inset-0 overflow-hidden rounded-none bg-zinc-800/60">
                    <div
                      className={cn(
                        "absolute inset-y-0 left-0 rounded-none",
                        absDiff > 5
                          ? isOver
                            ? "bg-amber-400"
                            : "bg-blue-400"
                          : "bg-emerald-400",
                      )}
                      style={{
                        width: `${(r.currentPercent / maxPercent) * 100}%`,
                      }}
                    />
                  </div>
                  <div
                    className="absolute top-0 h-full w-0.5 -translate-x-1/2 rounded-none bg-zinc-400"
                    style={{ left: `${(r.targetPercent / maxPercent) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {!hasSignificantDrift && (
          <p className="mt-3 rounded-none border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-center font-mono text-xs text-emerald-400">
            {t.rebalance_ok}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-zinc-800/80 pt-3 text-xs-plus text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="inline-block h-3 w-0.5 bg-zinc-400" />
            {t.category_legend_target}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block size-2 rounded-none bg-emerald-400" />
            {t.category_legend_normal}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block size-2 rounded-none bg-amber-400" />
            {t.category_legend_over}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block size-2 rounded-none bg-blue-400" />
            {t.category_legend_under}
          </span>
        </div>
      </Card>
      {modal}
    </>
  );
});
