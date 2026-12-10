import { memo, useMemo } from "react";
import { useSettingsStore } from "@/stores";
import { formatCurrency, formatPercent, fromKRW, cn } from "@/utils";
import { useT, useExchangeRates } from "@/hooks";
import type { PortfolioSummary } from "@/types";
import { Loader2 } from "lucide-react";

interface Props {
  summary: PortfolioSummary;
  isInitialLoading?: boolean;
}

export const KpiBar = memo(function KpiBar({ summary, isInitialLoading }: Props) {
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: rates } = useExchangeRates();
  const t = useT();

  const convert = (krw: number) => fromKRW(krw, baseCurrency, rates);

  const cashValueKRW = useMemo(() => {
    const sumFromHoldings = summary.holdings
      .filter((h) => h.type === "cash")
      .reduce((sum, h) => sum + h.valueKRW, 0);
    if (sumFromHoldings > 0 || (summary.cashPercent || 0) === 0) {
      return sumFromHoldings;
    }
    return (summary.totalValueKRW * (summary.cashPercent || 0)) / 100;
  }, [summary.holdings, summary.cashPercent, summary.totalValueKRW]);

  // 외화 노출 합산 (baseCurrency 제외)
  const foreignCurrencies = summary.currencyExposure.filter((e) => e.currency !== baseCurrency);
  const fxExposure = foreignCurrencies.reduce((sum, e) => sum + e.percent, 0);
  const foreignCurrencySummary =
    foreignCurrencies.length > 0
      ? foreignCurrencies.map((e) => `${e.currency} ${e.percent.toFixed(0)}%`).join(" · ")
      : "-";

  const isZeroPnL = summary.totalPnLKRW === 0;
  const isPositivePnL = summary.totalPnLKRW > 0;
  const pnlColor = isZeroPnL ? "text-zinc-400" : isPositivePnL ? "text-red-500" : "text-blue-500";
  const pnlSubColor = isZeroPnL ? "text-zinc-500" : isPositivePnL ? "text-red-500/80" : "text-blue-500/80";

  return (
    <div className="relative flex flex-col gap-4">
      {/* 주 계기판 (Total Value & PnL) */}
      <div className="relative flex flex-col justify-between gap-6 overflow-hidden border border-zinc-800 bg-zinc-950 p-6 md:flex-row md:items-end">
        {/* 장식용 스캔라인/도트 배경 */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[16px_16px] opacity-50" />
        
        <div className="relative z-10">
          <div className="mb-2 flex min-h-6 flex-wrap items-center gap-2.5">
            <p className="text-sm font-bold tracking-widest text-zinc-400 uppercase">{t.kpi_total_value}</p>
            {isInitialLoading && (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 rounded-none border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-medium text-amber-300"
              >
                <Loader2 aria-hidden="true" className="size-3 motion-safe:animate-spin" />
                <span>{t.dash_refreshing}</span>
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2
              className="font-mono text-4xl font-light tracking-tighter whitespace-nowrap text-white tabular-nums md:text-6xl"
              aria-label={`${t.kpi_total_value}: ${formatCurrency(convert(summary.totalValueKRW), baseCurrency)}`}
            >
              {formatCurrency(convert(summary.totalValueKRW), baseCurrency)}
            </h2>
          </div>
          <p className="mt-2 font-mono text-xs text-zinc-400 tabular-nums">
            {t.kpi_total_cost}:{" "}
            <span className="text-zinc-300">
              {formatCurrency(convert(summary.totalCostKRW), baseCurrency)}
            </span>
          </p>
        </div>

        <div className="relative z-10 flex flex-col md:items-end">
          <p className="mb-1 text-sm font-bold tracking-widest text-zinc-400 uppercase md:mb-2">{t.kpi_pnl}</p>
          <div
            className="flex flex-wrap items-baseline gap-2 md:justify-end"
            aria-label={`${t.kpi_pnl}: ${formatCurrency(convert(summary.totalPnLKRW), baseCurrency, false, true)} (${formatPercent(summary.totalReturnPercent)})`}
          >
            <span
              aria-hidden="true"
              className={cn(
                "font-mono text-2xl font-medium tracking-tight whitespace-nowrap tabular-nums md:text-3xl",
                pnlColor,
              )}
            >
              {formatCurrency(convert(summary.totalPnLKRW), baseCurrency, false, true)}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "font-mono text-sm font-medium whitespace-nowrap md:text-base",
                pnlSubColor,
              )}
            >
              ({formatPercent(summary.totalReturnPercent)})
            </span>
          </div>
        </div>
      </div>

      {/* 보조 지표 그리드 */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        <div className="border border-zinc-800 bg-black px-4 py-3">
          <p className="mb-1 text-xs font-bold tracking-wider text-zinc-400 uppercase">{t.holdings_title}</p>
          <p className="font-mono text-lg text-zinc-200 tabular-nums">
            {summary.holdingCount ?? 0}{t.kpi_holdings_unit}
          </p>
          <p className="mt-0.5 truncate font-mono text-xs text-zinc-400">
            {summary.assetTypeCount ?? 0}{t.kpi_asset_type_unit}
          </p>
        </div>
        
        <div className="border border-zinc-800 bg-black px-4 py-3">
          <p className="mb-1 text-xs font-bold tracking-wider text-zinc-400 uppercase">{t.kpi_cash_weight}</p>
          <p className="font-mono text-lg text-zinc-200 tabular-nums">
            {(summary.cashPercent || 0).toFixed(1)}%
          </p>
          <p className="mt-0.5 truncate font-mono text-xs text-zinc-400 tabular-nums">
            {formatCurrency(convert(cashValueKRW), baseCurrency, true)}
          </p>
        </div>

        <div className="col-span-2 border border-zinc-800 bg-black px-4 py-3 md:col-span-1">
          <p className="mb-1 text-xs font-bold tracking-wider text-zinc-400 uppercase">{t.kpi_fx_exposure}</p>
          <p className="font-mono text-lg text-zinc-200 tabular-nums">
            {(fxExposure || 0).toFixed(1)}%
          </p>
          <p
            className="mt-0.5 truncate font-mono text-xs text-zinc-400"
            title={foreignCurrencySummary !== "-" ? foreignCurrencySummary : undefined}
          >
            {foreignCurrencySummary}
          </p>
        </div>
      </div>
    </div>
  );
});

