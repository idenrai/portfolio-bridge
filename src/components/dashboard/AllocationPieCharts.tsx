import { useState, useRef, memo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card } from "@/components/common";
import { formatCurrency, fromKRW, cn } from "@/utils";
import { useSettingsStore } from "@/stores";
import { useT, useExchangeRates } from "@/hooks";
import type { PortfolioSummary, Market, AssetCategory } from "@/types";

const COLORS = [
  "#f59e0b",
  "#10b981",
  "#38bdf8",
  "#fb923c",
  "#f43f5e",
  "#14b8a6",
  "#84cc16",
  "#eab308",
  "#0ea5e9",
  "#a1a1aa",
];

interface ChartEntry {
  name: string;
  value: number;
  percent: number;
}

interface Props {
  summary: PortfolioSummary;
}

export const AllocationPieCharts = memo(function AllocationPieCharts({
  summary,
}: Props) {
  const [activeTab, setActiveTab] = useState<"market" | "category">("market");
  const marketTabRef = useRef<HTMLButtonElement>(null);
  const categoryTabRef = useRef<HTMLButtonElement>(null);
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: rates } = useExchangeRates();
  const t = useT();

  const handleTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "End") {
      e.preventDefault();
      if (activeTab !== "category" || e.key === "ArrowRight" || e.key === "ArrowDown") {
        const next = e.key === "End" ? "category" : activeTab === "market" ? "category" : "market";
        setActiveTab(next);
        (next === "category" ? categoryTabRef : marketTabRef).current?.focus();
      }
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "Home") {
      e.preventDefault();
      const next = e.key === "Home" ? "market" : activeTab === "category" ? "market" : "category";
      setActiveTab(next);
      (next === "market" ? marketTabRef : categoryTabRef).current?.focus();
    }
  };

  if (summary.totalValueKRW === 0) return null;

  const fmt = (krw: number) =>
    formatCurrency(fromKRW(krw, baseCurrency, rates), baseCurrency, true);

  // 국가(시장)별
  const marketData: ChartEntry[] = summary.marketAllocation.map((x) => ({
    name: t.market_labels[x.market as Market] ?? x.market,
    value: x.valueKRW,
    percent: x.percent,
  }));

  // 카테고리별
  const categoryData: ChartEntry[] = summary.categoryAllocation.map((x) => ({
    name: t.category_labels[x.category as AssetCategory] ?? x.category,
    value: x.valueKRW,
    percent: x.percent,
  }));

  const currentData = activeTab === "market" ? marketData : categoryData;

  return (
    <Card
      title={t.chart_allocation_title}
      action={
        <div
          role="tablist"
          aria-label={t.chart_allocation_title}
          className="inline-flex rounded-none border border-zinc-800 bg-zinc-900/80 p-0.5 text-xs"
        >
          <button
            id="allocation-tab-market"
            ref={marketTabRef}
            type="button"
            role="tab"
            aria-selected={activeTab === "market"}
            aria-controls="allocation-tabpanel"
            tabIndex={activeTab === "market" ? 0 : -1}
            onClick={() => setActiveTab("market")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "cursor-pointer rounded-none px-2.5 py-1 font-mono font-medium transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
              activeTab === "market"
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:text-zinc-200",
            )}
          >
            {t.chart_market}
          </button>
          <button
            id="allocation-tab-category"
            ref={categoryTabRef}
            type="button"
            role="tab"
            aria-selected={activeTab === "category"}
            aria-controls="allocation-tabpanel"
            tabIndex={activeTab === "category" ? 0 : -1}
            onClick={() => setActiveTab("category")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "cursor-pointer rounded-none px-2.5 py-1 font-mono font-medium transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
              activeTab === "category"
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:text-zinc-200",
            )}
          >
            {t.chart_category}
          </button>
        </div>
      }
    >
      <div
        id="allocation-tabpanel"
        role="tabpanel"
        aria-labelledby={
          activeTab === "market" ? "allocation-tab-market" : "allocation-tab-category"
        }
      >
      {currentData.length === 0 ? (
        <div className="flex h-56 items-center justify-center text-sm text-zinc-400">
          {t.chart_no_data}
        </div>
      ) : (
        <div className="flex flex-col">
          {/* 도넛 차트 영역 */}
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                <Pie
                  data={currentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  nameKey="name"
                  paddingAngle={2}
                >
                  {currentData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const entry = payload[0].payload as ChartEntry;
                    return (
                      <div className="rounded-none border border-zinc-800 bg-zinc-950 p-2.5 font-mono text-xs tabular-nums">
                        <p className="font-semibold text-zinc-200">{entry.name}</p>
                        <p className="mt-1 text-amber-300">
                          {fmt(entry.value)} ({entry.percent.toFixed(1)}%)
                        </p>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 커스텀 2열 그리드 범례 (Recharts SVG 충돌 및 글자 가림 원천 방지) */}
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-zinc-800/80 pt-3">
            {currentData.map((item, i) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex min-w-0 items-center gap-1.5 pr-1">
                  <span
                    className="size-2 shrink-0 rounded-none"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <span className="truncate text-zinc-300" title={item.name}>
                    {item.name}
                  </span>
                </div>
                <span className="shrink-0 font-mono font-medium text-zinc-400 tabular-nums">
                  {item.percent.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </Card>
  );
});


