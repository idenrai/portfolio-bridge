import { Search, X, Gauge } from "lucide-react";
import type { GuruCategoryTag } from "@/utils";
import { cn } from "@/utils";
import type { Translations } from "@/i18n";
import { CATEGORY_TABS } from "@/constants/guruCategoryTabs";

interface GuruFilterToolbarProps {
  selectedCategory: GuruCategoryTag | "all";
  onSelectCategory: (cat: GuruCategoryTag | "all") => void;
  onlyWithAnalyzer: boolean;
  onToggleAnalyzerOnly: () => void;
  analyzerCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalCount: number;
  t: Translations;
}

export function GuruFilterToolbar({
  selectedCategory,
  onSelectCategory,
  onlyWithAnalyzer,
  onToggleAnalyzerOnly,
  analyzerCount,
  searchQuery,
  onSearchChange,
  totalCount,
  t,
}: GuruFilterToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* 카테고리 칩 목록 + 분석기 탑재 필터 */}
      <div role="group" aria-label={t.guru_filter_group_label} className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_TABS.map((tab) => {
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectCategory(tab.id)}
              className={cn(
                "cursor-pointer rounded-none border px-2.5 py-1 font-mono text-xs transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
                active
                  ? "border-amber-400 bg-amber-500/10 font-bold text-amber-300"
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200",
              )}
            >
              {t[tab.labelKey as keyof typeof t] as string}
            </button>
          );
        })}

        <span aria-hidden="true" className="mx-0.5 hidden h-4 w-px bg-zinc-800 sm:inline-block" />

        <button
          type="button"
          aria-pressed={onlyWithAnalyzer}
          onClick={onToggleAnalyzerOnly}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-none border px-2.5 py-1 font-mono text-xs transition-colors focus-visible:ring-1 focus-visible:ring-cyan-400/50 focus-visible:outline-none",
            onlyWithAnalyzer
              ? "border-cyan-400 bg-cyan-500/15 font-bold text-cyan-300"
              : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-cyan-500/40 hover:text-cyan-300",
          )}
        >
          <Gauge aria-hidden="true" className="size-3 shrink-0" />
          <span>{t.guru_filter_analyzer_only}</span>
          <span
            className={cn(
              "tabular-nums",
              onlyWithAnalyzer ? "text-cyan-200" : "text-zinc-400",
            )}
          >
            ({analyzerCount})
          </span>
        </button>
      </div>

      {/* 검색 입력창 및 카운트 뱃지 */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 sm:w-56">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.guru_search_placeholder}
            aria-label={t.guru_search_placeholder}
            className="w-full rounded-none border border-zinc-800 bg-zinc-950 py-1.5 pr-7 pl-8 font-mono text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-zinc-500 hover:text-zinc-300 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
              aria-label={t.guru_search_clear}
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          )}
        </div>
        <span
          aria-live="polite"
          className="shrink-0 rounded-none border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-xs text-zinc-400 tabular-nums"
        >
          {totalCount}
        </span>
      </div>
    </div>
  );
}
