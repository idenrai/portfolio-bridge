import { useState, useMemo, memo } from "react";
import { Card } from "@/components/common";
import { formatCurrency, formatPercent, fromKRW, cn } from "@/utils";
import { useSettingsStore } from "@/stores";
import { useT, useExchangeRates } from "@/hooks";
import type {
  PortfolioSummary,
  AssetCategory,
  AssetType,
  Market,
} from "@/types";

interface Props {
  summary: PortfolioSummary;
}

type SortKey = "value" | "pnl" | "return" | "weight";

export const TopHoldingsTable = memo(function TopHoldingsTable({ summary }: Props) {
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: rates } = useExchangeRates();
  const [sortKey, setSortKey] = useState<SortKey>("value");
  const [showAll, setShowAll] = useState(false);
  const t = useT();

  const cashNames = useMemo<Record<string, string | undefined>>(
    () => ({
      KRW: t.currency_krw,
      USD: t.currency_usd,
      JPY: t.currency_jpy,
      EUR: t.currency_eur,
    }),
    [t.currency_krw, t.currency_usd, t.currency_jpy, t.currency_eur],
  );

  const getHoldingDisplayName = (h: PortfolioSummary["holdings"][number]) =>
    h.type === "cash" ? (cashNames[h.currency] ?? h.name) : h.name;

  const convert = (krw: number) => fromKRW(krw, baseCurrency, rates);

  const sorted = useMemo(
    () =>
      [...summary.holdings].sort((a, b) => {
        switch (sortKey) {
          case "pnl":
            return b.pnlKRW - a.pnlKRW;
          case "return":
            return b.returnPercent - a.returnPercent;
          case "weight":
            return b.weightPercent - a.weightPercent;
          default:
            return b.valueKRW - a.valueKRW;
        }
      }),
    [summary.holdings, sortKey],
  );

  const DEFAULT_LIMIT = 10;
  const display = showAll ? sorted : sorted.slice(0, DEFAULT_LIMIT);

  const thCls =
    "px-3 py-2 text-right text-xs-plus font-bold text-zinc-400 transition-colors";
  const tdCls = "px-3 py-2 text-right text-sm tabular-nums";

  const sortBtn = (key: SortKey, label: string) => (
    <th aria-sort={sortKey === key ? "descending" : "none"} className="p-0">
      <button
        type="button"
        onClick={() => setSortKey(key)}
        className={cn(
          thCls,
          "w-full cursor-pointer hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none focus-visible:ring-inset",
          sortKey === key ? "font-bold text-white" : "",
        )}
      >
        {label}
        {sortKey === key ? " ↓" : ""}
      </button>
    </th>
  );

  return (
    <Card
      title={t.holdings_title}
      action={
        sorted.length > DEFAULT_LIMIT && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="cursor-pointer text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
          >
            {showAll
              ? t.holdings_show_top(DEFAULT_LIMIT)
              : t.holdings_show_all(sorted.length)}
          </button>
        )
      }
    >
      {/* 모바일 전용 2줄 컴팩트 보유종목 리스트 (< sm) */}
      <div className="space-y-3 sm:hidden">
        <div className="flex flex-wrap items-center gap-1.5 font-mono">
          {(
            [
              { key: "value", label: t.holdings_col_value },
              { key: "pnl", label: t.holdings_col_pnl },
              { key: "return", label: t.holdings_col_return },
              { key: "weight", label: t.holdings_col_weight },
            ] as { key: SortKey; label: string }[]
          ).map(({ key, label }) => {
            const active = sortKey === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setSortKey(key)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-none border px-2.5 py-2 text-xs transition-colors focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none",
                  active
                    ? "border-amber-400 bg-amber-500/10 font-bold text-amber-300"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200",
                )}
              >
                {label}
                {active && <span aria-hidden="true"> ↓</span>}
              </button>
            );
          })}
        </div>

        <ul className="divide-y divide-zinc-900">
          {display.map((h) => {
            const holdingName = getHoldingDisplayName(h);
            const isCash = h.type === "cash";
            const retColor = isCash
              ? "text-zinc-400"
              : h.returnPercent >= 0
                ? "text-red-500"
                : "text-blue-500";
            const pnlColor = isCash
              ? "text-zinc-400"
              : h.pnlKRW >= 0
                ? "text-red-500"
                : "text-blue-500";
            return (
              <li key={h.id} className="space-y-1 py-2.5 first:pt-1 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="min-w-0 truncate font-sans text-sm font-bold text-white"
                    title={holdingName}
                  >
                    {holdingName}
                  </span>
                  <div className="shrink-0 text-right font-mono tabular-nums">
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(convert(h.valueKRW), baseCurrency)}
                    </span>
                    {sortKey === "pnl" && (
                      <p className={cn("text-xs font-semibold", pnlColor)}>
                        {isCash ? "-" : formatCurrency(convert(h.pnlKRW), baseCurrency)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs-plus">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-zinc-400">
                    {h.ticker && <span className="font-mono">{h.ticker}</span>}
                    <span>{t.asset_type_labels[h.type as AssetType] ?? h.type}</span>
                    {h.category && (
                      <span className="rounded-none bg-zinc-800/80 px-1 py-0.5 text-zinc-300">
                        {t.category_labels[h.category as AssetCategory] ?? h.category}
                      </span>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono tabular-nums">
                    <span className={cn("font-bold", retColor)}>
                      {isCash ? "-" : formatPercent(h.returnPercent)}
                    </span>
                    <span className="text-zinc-400">{h.weightPercent.toFixed(1)}%</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 데스크톱 6열 테이블 (sm+) */}
      <div className="-mx-4 hidden overflow-x-auto px-4 sm:block md:-mx-5 md:px-5">
        <table className="w-full min-w-160">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="px-3 py-2 text-left text-xs-plus font-bold text-zinc-400">
                {t.holdings_col_name}
              </th>
              <th className="px-3 py-2 text-left text-xs-plus font-bold text-zinc-400">
                {t.holdings_col_type}
              </th>
              {sortBtn("value", t.holdings_col_value)}
              {sortBtn("pnl", t.holdings_col_pnl)}
              {sortBtn("return", t.holdings_col_return)}
              {sortBtn("weight", t.holdings_col_weight)}
            </tr>
          </thead>
          <tbody>
            {display.map((h) => (
              <tr
                key={h.id}
                className="border-b border-zinc-900 hover:bg-zinc-900"
              >
                <td className="px-3 py-2 text-left">
                  <div className="max-w-72 text-sm font-bold wrap-break-word text-white">
                    {getHoldingDisplayName(h)}
                  </div>
                  <div className="text-xs-plus text-zinc-400">
                    {h.ticker && <span>{h.ticker}</span>}
                    {h.category && (
                      <span className="ml-1 rounded-none bg-zinc-800/80 px-1 py-0.5 text-xs-plus text-zinc-300">
                        {t.category_labels[h.category as AssetCategory] ??
                          h.category}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-2 text-left text-xs-plus whitespace-nowrap text-zinc-300">
                  <div>
                    {t.asset_type_labels[h.type as AssetType] ?? h.type}
                  </div>
                  <div className="text-xs-plus text-zinc-400">
                    {t.market_labels[h.market as Market] ?? h.market}
                  </div>
                </td>
                <td className={tdCls}>
                  {formatCurrency(convert(h.valueKRW), baseCurrency)}
                </td>
                <td
                  className={cn(
                    tdCls,
                    h.type === "cash"
                      ? "text-zinc-500"
                      : h.pnlKRW >= 0
                        ? "text-red-500"
                        : "text-blue-500",
                  )}
                >
                  {h.type === "cash"
                    ? "-"
                    : formatCurrency(convert(h.pnlKRW), baseCurrency)}
                </td>
                <td
                  className={cn(
                    tdCls,
                    "font-bold",
                    h.type === "cash"
                      ? "text-zinc-500"
                      : h.returnPercent >= 0
                        ? "text-red-500"
                        : "text-blue-500",
                  )}
                >
                  {h.type === "cash" ? "-" : formatPercent(h.returnPercent)}
                </td>
                <td className={tdCls}>
                  <div className="flex items-center justify-end gap-1.5">
                    <div className="h-1.5 w-12 overflow-hidden rounded-none border border-zinc-700 bg-zinc-800">
                      <div
                        className="h-full rounded-none bg-zinc-300"
                        style={{
                          width: `${Math.min(h.weightPercent, 100)}%`,
                        }}
                      />
                    </div>
                    <span className="w-10 text-right text-xs-plus text-zinc-400">
                      {h.weightPercent.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
});

