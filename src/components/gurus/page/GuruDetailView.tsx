import { useMemo } from "react";
import { Settings } from "lucide-react";
import type { GuruProfile, PortfolioSummary, PortfolioAsset, RebalanceSuggestion } from "@/types";
import type { CustomGuruConfig } from "@/stores";
import {
  CUSTOM_GURU_RISK_KEYS,
  CUSTOM_GURU_STRATEGY_KEYS,
  CUSTOM_GURU_TONE_KEYS,
} from "@/stores";
import {
  GURU_METADATA,
  GURU_SINCE_YEARS,
  GURU_STATUS_KEYS,
  GURU_RISK_KEYS,
  GURU_HORIZON_KEYS,
  GURU_TAG_KEYS,
} from "@/utils";
import { en } from "@/i18n";
import type { Translations } from "@/i18n";
import { GuruSelector } from "../GuruSelector";
import { GuruAIPromptBanner } from "../GuruAIPromptBanner";
import { GuruCharts } from "../GuruCharts";
import { GuruRebalanceTable } from "../GuruRebalanceTable";
import { GrahamDefensiveCard } from "../GrahamDefensiveCard";
import { LynchTenBaggerCard } from "../LynchTenBaggerCard";
import { BuffettIndicatorCard } from "../BuffettIndicatorCard";
import { MagicFormulaCard } from "../MagicFormulaCard";
import { SmithQualityCard } from "../SmithQualityCard";
import { PiotroskiFScoreCard } from "../PiotroskiFScoreCard";
import { OneilCanSlimCard } from "../OneilCanSlimCard";
import { CustomGuruAvatarIcon } from "../CustomGuruAvatarIcon";
import { GuruAnalyzerBadge } from "../GuruAnalyzerBadge";

interface GuruDetailViewProps {
  selectedGuru: GuruProfile;
  customGuruConfig: CustomGuruConfig;
  summary: PortfolioSummary;
  assets: PortfolioAsset[];
  allAssets?: PortfolioAsset[];
  guruRebalancing: RebalanceSuggestion[];
  radarData: Array<{ category: string; guru: number; mine: number }>;
  onSelectGuru: (guru: GuruProfile) => void;
  onOpenCustomModal: () => void;
  guruName: (guru: GuruProfile) => string;
  t: Translations;
}

export function GuruDetailView({
  selectedGuru,
  customGuruConfig,
  summary,
  assets,
  allAssets,
  guruRebalancing,
  radarData,
  onSelectGuru,
  onOpenCustomModal,
  guruName,
  t,
}: GuruDetailViewProps) {
  const isCustom = selectedGuru.id === "custom";
  const strategyKey = CUSTOM_GURU_STRATEGY_KEYS[customGuruConfig.strategy];
  const strategyLabel = (t[strategyKey] as string) ?? customGuruConfig.strategy;

  const customPrinciples = useMemo(() => {
    if (!isCustom) return [];
    const riskKey = CUSTOM_GURU_RISK_KEYS[customGuruConfig.riskTolerance];
    const toneKey = CUSTOM_GURU_TONE_KEYS[customGuruConfig.tone];
    const list = [
      `${t.custom_guru_risk_label}: ${(t[riskKey] as string) ?? customGuruConfig.riskTolerance}`,
      `${t.custom_guru_strategy_label}: ${strategyLabel}`,
      `${t.custom_guru_tone_label}: ${(t[toneKey] as string) ?? customGuruConfig.tone}`,
    ];
    if (customGuruConfig.customPhilosophy?.trim()) {
      list.push(`"${customGuruConfig.customPhilosophy.trim()}"`);
    }
    return list;
  }, [isCustom, customGuruConfig, strategyLabel, t]);

  const selectedPhilosophyKey =
    !isCustom ? (`guru_philosophy_${selectedGuru.id}` as keyof typeof en) : null;
  const selectedQuotesKey =
    !isCustom ? (`guru_quotes_${selectedGuru.id}` as keyof typeof en) : null;

  const localizedPhilosophy = selectedPhilosophyKey
    ? ((t[selectedPhilosophyKey as keyof typeof t] as string | undefined) ??
      (en[selectedPhilosophyKey] as string | undefined) ??
      "")
    : "";

  const localizedQuotes = selectedQuotesKey
    ? ((t[selectedQuotesKey as keyof typeof t] as string | undefined) ??
      (en[selectedQuotesKey] as string | undefined) ??
      "")
    : "";

  const principles = isCustom
    ? customPrinciples
    : localizedPhilosophy
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

  const quotes = isCustom
    ? []
    : localizedQuotes
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

  const guruMeta = !isCustom ? GURU_METADATA[selectedGuru.id] : undefined;

  const syncScore = useMemo(() => {
    if (summary.totalValueKRW <= 0 || guruRebalancing.length === 0) return null;
    const targetSum = guruRebalancing.reduce((acc, item) => acc + item.targetPercent, 0);
    if (targetSum <= 0) return null;
    const totalAbsDiff = guruRebalancing.reduce(
      (acc, item) => acc + Math.abs(item.targetPercent - item.currentPercent),
      0,
    );
    return Math.max(0, Math.min(100, Math.round(100 - totalAbsDiff / 2)));
  }, [summary.totalValueKRW, guruRebalancing]);

  return (
    <>
      <GuruSelector
        selectedGuru={selectedGuru}
        onSelect={onSelectGuru}
        onOpenCustomModal={onOpenCustomModal}
      />

      <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Avatar, Philosophy, Quotes */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-20 lg:col-span-4">
          <div className="rounded-none border border-zinc-800 bg-zinc-950 p-5 shadow-none">
            <div className="mb-5 flex flex-col gap-4">
              {isCustom ? (
                <div className="mx-auto flex aspect-square w-full max-w-56 shrink-0 items-center justify-center rounded-none border border-amber-500/40 bg-zinc-900 text-amber-400 shadow-none">
                  <CustomGuruAvatarIcon
                    iconId={customGuruConfig.avatarIcon}
                    className="size-20"
                  />
                </div>
              ) : (
                <img
                  src={selectedGuru.avatar || "/fallback-avatar.svg"}
                  alt={guruName(selectedGuru)}
                  width={224}
                  height={224}
                  fetchPriority="high"
                  className="mx-auto aspect-square w-full max-w-56 shrink-0 rounded-none border border-zinc-800 bg-zinc-900 object-cover shadow-none"
                />
              )}
              <div className="pt-1 text-center lg:text-left">
                <h2 className="mb-1 font-mono text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {guruName(selectedGuru)}
                </h2>
                <p className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
                  {isCustom ? strategyLabel : selectedGuru.firm}
                </p>
                {!isCustom && guruMeta && (
                  <>
                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
                      <span
                        title={t[GURU_STATUS_KEYS[guruMeta.status]] as string}
                        className={
                          guruMeta.status === "active"
                            ? "rounded-none border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs-plus font-semibold text-emerald-400"
                            : "rounded-none border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-xs-plus font-semibold text-zinc-300"
                        }
                      >
                        {guruMeta.status === "historical"
                          ? "[ HIST ]"
                          : guruMeta.status === "retired"
                            ? "[ RET ]"
                            : `● ${t.guru_status_active}`}
                      </span>
                      <span className="rounded-none border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-xs-plus font-semibold text-amber-400 tabular-nums">
                        SINCE ’{GURU_SINCE_YEARS[selectedGuru.id] || "26"}
                      </span>
                      <span className="rounded-none border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs-plus font-medium text-zinc-300">
                        #{t[GURU_TAG_KEYS[guruMeta.category]] as string}
                      </span>
                      {guruMeta.secondaryCategory && (
                        <span className="rounded-none border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs-plus font-medium text-zinc-300">
                          #{t[GURU_TAG_KEYS[guruMeta.secondaryCategory]] as string}
                        </span>
                      )}
                      {guruMeta.analyzer && (
                        <GuruAnalyzerBadge
                          size="md"
                          analyzer={guruMeta.analyzer}
                          label={t[guruMeta.analyzer.titleKey]}
                          jumpHint={t.guru_tool_jump_hint}
                          onClick={() => {
                            const target = document.getElementById("guru-analyzer-section");
                            if (!target) return;
                            const prefersReduced =
                              typeof window.matchMedia === "function" &&
                              window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                            target.scrollIntoView?.({
                              behavior: prefersReduced ? "auto" : "smooth",
                              block: "start",
                            });
                            target.focus?.({ preventScroll: true });
                          }}
                        />
                      )}
                    </div>
                    <div className="mt-3 grid grid-cols-2 border border-zinc-800 bg-black/50 text-left font-mono">
                      <div className="border-r border-zinc-800 px-2.5 py-2">
                        <p className="text-xs-plus tracking-wider text-zinc-400 uppercase">
                          {t.guru_spec_risk}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-200">
                          {t[GURU_RISK_KEYS[guruMeta.risk]] as string}
                        </p>
                      </div>
                      <div className="px-2.5 py-2">
                        <p className="text-xs-plus tracking-wider text-zinc-400 uppercase">
                          {t.guru_spec_horizon}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-200">
                          {t[GURU_HORIZON_KEYS[guruMeta.horizon]] as string}
                        </p>
                      </div>
                    </div>
                  </>
                )}
                {isCustom && (
                  <button
                    type="button"
                    onClick={onOpenCustomModal}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-none border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 font-mono text-xs font-medium text-amber-300 transition-colors hover:bg-amber-400 hover:text-black focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
                  >
                    <Settings aria-hidden="true" className="size-3.5" />
                    <span>{t.custom_guru_settings_btn}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4 border-t border-zinc-800/80 pt-4">
              <div className="flex items-center gap-2">
                <span className="inline-block h-3.5 w-1 rounded-none bg-amber-400" />
                <h3 className="font-mono text-xs font-bold tracking-widest text-zinc-400 uppercase">
                  {t.guru_philosophy_label}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {principles.map((principle, index) => (
                  <li
                    key={index}
                    className="font-mono text-xs leading-relaxed text-zinc-300"
                  >
                    {principle}
                  </li>
                ))}
              </ul>
            </div>

            {quotes.length > 0 && (
              <div className="mt-4 flex flex-col gap-3 border-t border-zinc-800/80 pt-4">
                {quotes.map((quote, idx) => (
                  <blockquote key={idx} className="relative">
                    <p className="border-l-2 border-amber-500/40 pl-3 font-mono text-xs leading-relaxed text-zinc-300/90 italic">
                      "{quote}"
                    </p>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Prompt, Radar Chart, Rebalance Table, Specialist Analyzers */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <GuruAIPromptBanner
            selectedGuru={selectedGuru}
            summary={summary}
            assets={assets}
            allAssets={allAssets}
          />

          <GuruCharts
            selectedGuru={selectedGuru}
            radarData={radarData}
            syncScore={syncScore}
          />

          <GuruRebalanceTable
            guruRebalancing={guruRebalancing}
          />

          {guruMeta?.analyzer && (
            <div
              id="guru-analyzer-section"
              tabIndex={-1}
              className="scroll-mt-20 focus:outline-none"
            >
              {selectedGuru.id === "graham" && <GrahamDefensiveCard />}
              {selectedGuru.id === "lynch" && <LynchTenBaggerCard />}
              {selectedGuru.id === "buffett" && <BuffettIndicatorCard />}
              {selectedGuru.id === "greenblatt" && <MagicFormulaCard />}
              {selectedGuru.id === "smith" && <SmithQualityCard />}
              {selectedGuru.id === "piotroski" && <PiotroskiFScoreCard />}
              {selectedGuru.id === "oneil" && <OneilCanSlimCard />}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
