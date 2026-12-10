import { useRef, useState, useEffect, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Terminal,
  Settings,
} from "lucide-react";
import { useT } from "@/hooks";
import {
  useCustomGuruStore,
  useSettingsStore,
  CUSTOM_GURU_STRATEGY_KEYS,
} from "@/stores";
import {
  GURU_PROFILES,
  GURU_METADATA,
  GURU_SHORT_FIRMS,
  GURU_TAG_KEYS,
  createCustomGuruProfile,
  stripParenthetical,
  cn,
} from "@/utils";
import { CustomGuruAvatarIcon } from "./CustomGuruAvatarIcon";
import { GuruAnalyzerBadge } from "./GuruAnalyzerBadge";
import type { GuruProfile } from "@/types";

interface GuruSelectorProps {
  selectedGuru: GuruProfile | null;
  onSelect: (guru: GuruProfile) => void;
  onOpenCustomModal?: () => void;
}

export function GuruSelector({
  selectedGuru,
  onSelect,
  onOpenCustomModal,
}: GuruSelectorProps) {
  const t = useT();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const selectedCardRef = useRef<HTMLButtonElement | HTMLDivElement | null>(null);
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(true);

  const customGuruConfig = useCustomGuruStore((s) => s.config);
  const targetAllocations = useSettingsStore((s) => s.targetAllocations);
  const customProfile = useMemo(
    () => createCustomGuruProfile(customGuruConfig, targetAllocations),
    [customGuruConfig, targetAllocations],
  );
  const isCustomSelected = selectedGuru?.id === "custom";
  const strategyKey = CUSTOM_GURU_STRATEGY_KEYS[customGuruConfig.strategy];
  const strategyLabel = (t[strategyKey] as string) ?? customGuruConfig.strategy;
  const shortStrategyLabel = stripParenthetical(strategyLabel);

  const guruName = (guru: GuruProfile) =>
    guru.id === "custom"
      ? customGuruConfig.name || t.custom_guru_default_name
      : ((t[`guru_name_${guru.id}` as keyof typeof t] as string) ?? guru.name);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setShowLeftScroll(scrollLeft > 0);
      setShowRightScroll(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  // 선택된 구루 카드가 뷰포트 중앙에 오도록 자동 스크롤
  useEffect(() => {
    if (selectedCardRef.current && scrollContainerRef.current) {
      selectedCardRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [selectedGuru?.id]);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="group relative -mx-3 px-3 sm:-mx-4 sm:px-4 md:mx-0 md:px-0">
      {/* Left Scroll Button */}
      {showLeftScroll && (
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-zinc-800 bg-black/90 p-1.5 text-zinc-400 shadow-none transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none md:flex"
          aria-label={t.guru_scroll_left}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
      )}

      {/* Fade left gradient */}
      {showLeftScroll && (
        <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-8 bg-linear-to-r from-black to-transparent sm:w-12" />
      )}

      <div
        ref={scrollContainerRef}
        onScroll={checkScroll}
        className="flex snap-x snap-mandatory scroll-px-12 gap-2.5 overflow-x-auto pt-1 pb-3 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-thumb]:bg-zinc-800/80 hover:[&::-webkit-scrollbar-thumb]:bg-zinc-700 [&::-webkit-scrollbar-track]:bg-transparent"
      >
        {/* ── Slot 0: Custom Guru Compact Card (중첩 버튼 제거: 형제 <button> 2단 구조) ── */}
        <div
          ref={isCustomSelected ? (el) => { selectedCardRef.current = el; } : null}
          className={cn(
            "relative flex w-56 shrink-0 snap-start overflow-hidden rounded-none border transition-colors sm:w-60",
            isCustomSelected
              ? "border-amber-400 bg-zinc-900 text-white"
              : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-amber-400/40",
          )}
        >
          <button
            type="button"
            aria-current={isCustomSelected ? "true" : undefined}
            onClick={() => onSelect(customProfile)}
            aria-label={`${customGuruConfig.name || t.custom_guru_default_name}, ${strategyLabel}`}
            className="flex min-w-0 flex-1 cursor-pointer flex-col gap-2 px-3 py-2 text-left focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none focus-visible:ring-inset"
          >
            {/* 1행: 좌측 AI 배지 (+ 우측 설정 아이콘 여백) */}
            <div
              className={cn(
                "flex min-h-5 items-center justify-between gap-2 font-mono",
                onOpenCustomModal && "pr-7",
              )}
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-none border px-1.5 py-0.5 text-2xs leading-none font-bold tracking-wider uppercase",
                  isCustomSelected
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                    : "border-zinc-800 bg-zinc-900 text-zinc-300",
                )}
              >
                <Terminal aria-hidden="true" className="size-2.5 shrink-0 text-amber-400" />
                <span>AI GURU</span>
              </span>
            </div>

            {/* 2행: 아이콘 + 이름(Primary) & 전략(Secondary) */}
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-none border transition-colors",
                  isCustomSelected
                    ? "border-amber-400 bg-amber-500/10 text-amber-300"
                    : "border-zinc-800 bg-black text-zinc-400",
                )}
              >
                <CustomGuruAvatarIcon
                  iconId={customGuruConfig.avatarIcon}
                  className="size-4.5"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "truncate font-sans text-sm leading-snug font-bold tracking-tight transition-colors",
                    isCustomSelected ? "text-amber-300" : "text-amber-400",
                  )}
                >
                  {customGuruConfig.name || t.custom_guru_default_name}
                </p>
                <p
                  title={strategyLabel}
                  className="mt-0.5 truncate font-sans text-xs-plus font-medium text-zinc-400"
                >
                  {shortStrategyLabel}
                </p>
              </div>
            </div>
          </button>

          {onOpenCustomModal && (
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="absolute top-1.5 right-2 z-10 flex size-6 cursor-pointer items-center justify-center rounded-none text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
              aria-label={t.custom_guru_settings_btn}
            >
              <Settings aria-hidden="true" className="size-3.5" />
            </button>
          )}
        </div>

        {/* ── Historical & Active Gurus Compact Strip (2단 텔레메트리 카드) ── */}
        {GURU_PROFILES.map((guru) => {
          const avatarUrl = guru.avatar || "/fallback-avatar.svg";
          const isSelected = selectedGuru?.id === guru.id;
          const meta = GURU_METADATA[guru.id];
          const name = guruName(guru);
          const categoryLabel = meta ? (t[GURU_TAG_KEYS[meta.category]] as string) : "";
          const analyzerLabel = meta?.analyzer
            ? t[meta.analyzer.titleKey]
            : undefined;
          const shortFirm = GURU_SHORT_FIRMS[guru.id] ?? guru.firm;
          const statusTag =
            meta?.status === "historical"
              ? "HIST"
              : meta?.status === "retired"
                ? "RET"
                : "ACTIVE";
          const titleParts = [
            categoryLabel ? `${name} — ${categoryLabel}` : name,
            analyzerLabel ? `[${analyzerLabel}]` : null,
            `(${guru.firm})`,
          ].filter(Boolean);
          const ariaParts = [name, categoryLabel, analyzerLabel, guru.firm].filter(Boolean);

          return (
            <button
              key={guru.id}
              type="button"
              ref={isSelected ? (el) => { selectedCardRef.current = el; } : null}
              aria-current={isSelected ? "true" : undefined}
              onClick={() => onSelect(guru)}
              title={titleParts.join(" ")}
              aria-label={ariaParts.join(", ")}
              className={cn(
                "relative flex w-56 shrink-0 cursor-pointer snap-start flex-col gap-2 overflow-hidden rounded-none border px-3 py-2 text-left transition-colors focus-visible:border-transparent focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none focus-visible:ring-inset sm:w-60",
                isSelected
                  ? "border-amber-400 bg-zinc-900 text-white"
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600",
              )}
            >
              {/* 1행: 좌측 투자 스타일(공통 채움) / 우측 모듈 배지(7명) or 상태 칩(17명) */}
              <div className="flex min-h-5 items-center justify-between gap-2">
                {categoryLabel ? (
                  <span className="min-w-0 truncate font-sans text-xs-plus font-medium text-zinc-400">
                    {categoryLabel}
                  </span>
                ) : (
                  <span aria-hidden="true" />
                )}

                {meta?.analyzer && analyzerLabel ? (
                  <GuruAnalyzerBadge
                    analyzer={meta.analyzer}
                    label={analyzerLabel}
                  />
                ) : (
                  <span className="shrink-0 rounded-none border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-2xs leading-none font-semibold tracking-wider text-zinc-400 uppercase">
                    {statusTag}
                  </span>
                )}
              </div>

              {/* 2행: 아바타 + Primary 이름(앰버 강조 통일) & Secondary 단축 소속명 */}
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "size-9 shrink-0 overflow-hidden rounded-none border p-0.5 transition-colors",
                    isSelected
                      ? "border-amber-400/80 bg-zinc-800/50"
                      : "border-zinc-800 bg-black/40",
                  )}
                >
                  <img
                    src={avatarUrl}
                    alt={name}
                    width={36}
                    height={36}
                    className={cn(
                      "size-full object-cover transition-[filter] duration-200",
                      isSelected
                        ? "brightness-100 contrast-100 grayscale-0"
                        : "brightness-90 contrast-125 grayscale",
                    )}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate font-sans text-sm leading-snug font-bold tracking-tight transition-colors",
                      isSelected ? "text-amber-300" : "text-zinc-100",
                    )}
                  >
                    {name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs-plus tracking-wider text-zinc-400 uppercase">
                    {shortFirm}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right fade gradient */}
      {showRightScroll && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-0 w-8 bg-linear-to-l from-black to-transparent sm:w-16" />
      )}

      {/* Right Scroll Button */}
      {showRightScroll && (
        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-none border border-zinc-800 bg-black/90 p-1.5 text-zinc-400 shadow-none transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none md:flex"
          aria-label={t.guru_scroll_right}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
