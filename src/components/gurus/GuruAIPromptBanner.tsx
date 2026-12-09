import { useState, useMemo } from "react";
import {
  MessageSquareQuote,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import {
  useT,
  useExchangeRates,
  useGuruPromptScope,
  useGuruPromptSession,
} from "@/hooks";
import {
  useLanguageStore,
  useSettingsStore,
  useProfileStore,
  useBrokerStore,
  useCustomGuruStore,
} from "@/stores";
import {
  buildGuruPrompt,
  buildGuruFollowUpPrompt,
  buildCustomGuruPrompt,
  cn,
} from "@/utils";
import type { GuruProfile, PortfolioSummary, PortfolioAsset } from "@/types";
import { en } from "@/i18n";
import { GuruScopeSelector } from "./prompt/GuruScopeSelector";
import { GuruPromptCard, type GuruPromptMode } from "./prompt/GuruPromptCard";

interface GuruAIPromptBannerProps {
  selectedGuru: GuruProfile;
  summary: PortfolioSummary;
  assets: PortfolioAsset[];
  allAssets?: PortfolioAsset[];
}

export function GuruAIPromptBanner({
  selectedGuru,
  summary,
  assets,
  allAssets,
}: GuruAIPromptBannerProps) {
  const t = useT();
  const lang = useLanguageStore((s) => s.lang);
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const targets = useSettingsStore((s) => s.targetAllocations);
  const { data: rates } = useExchangeRates();
  const brokers = useBrokerStore((s) => s.accounts);
  const customGuruConfig = useCustomGuruStore((s) => s.config);

  const nickname = useProfileStore((s) => s.nickname);
  const age = useProfileStore((s) => s.age);
  const annualIncome = useProfileStore((s) => s.annualIncome);
  const monthlyBudget = useProfileStore((s) => s.monthlyBudget);
  const plan3y = useProfileStore((s) => s.plan3y);
  const plan5y = useProfileStore((s) => s.plan5y);
  const plan10y = useProfileStore((s) => s.plan10y);
  const notes = useProfileStore((s) => s.notes);

  const profile = useMemo(
    () => ({ nickname, age, annualIncome, monthlyBudget, plan3y, plan5y, plan10y, notes }),
    [nickname, age, annualIncome, monthlyBudget, plan3y, plan5y, plan10y, notes],
  );

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<GuruPromptMode>("full");

  const {
    availableAssets,
    selectedAssetIds,
    isCustomScope,
    showScopeSelector,
    setShowScopeSelector,
    activeAssets,
    activeSummary,
    toggleAssetId,
    selectAll,
    deselectAll,
    resetToDefaultScope,
  } = useGuruPromptScope({
    assets,
    allAssets,
    summary,
    rates,
    targets,
    baseCurrency,
  });

  const sessionContextKey =
    selectedGuru.id === "custom"
      ? `${lang}|${JSON.stringify(customGuruConfig)}`
      : lang;

  const {
    prevSession,
    frozenFollowUpText,
    displayBaseDate,
    displayBaseTurn,
    autoAdvancedNextTurn,
    canRollback,
    copied,
    baselineResetFeedback,
    undoFeedback,
    copyPrompt,
    resetBaseline,
    undoBaseline,
  } = useGuruPromptSession({
    selectedGuru,
    activeSummary,
    activeAssets,
    baseCurrency,
    rates,
    contextKey: sessionContextKey,
  });

  const selectedPhilosophyKey =
    selectedGuru.id !== "custom"
      ? (`guru_philosophy_${selectedGuru.id}` as keyof typeof en)
      : null;
  const englishPhilosophy = selectedPhilosophyKey
    ? ((en[selectedPhilosophyKey] as string | undefined) ?? "")
    : "";

  const fullPromptText = useMemo(() => {
    if (activeAssets.length === 0) return "";
    if (selectedGuru.id === "custom") {
      return buildCustomGuruPrompt(
        customGuruConfig,
        activeSummary,
        activeAssets,
        targets,
        lang,
        baseCurrency,
        rates,
        profile,
        brokers,
      );
    }
    return buildGuruPrompt(
      selectedGuru,
      activeSummary,
      activeAssets,
      lang,
      baseCurrency,
      rates,
      englishPhilosophy,
      profile,
      brokers,
    );
  }, [
    selectedGuru,
    customGuruConfig,
    targets,
    activeSummary,
    activeAssets,
    lang,
    baseCurrency,
    rates,
    englishPhilosophy,
    profile,
    brokers,
  ]);

  const followUpPromptText = useMemo(() => {
    if (!prevSession || activeAssets.length === 0) return null;
    return buildGuruFollowUpPrompt(
      selectedGuru,
      prevSession,
      activeSummary,
      lang,
      baseCurrency,
      rates,
      profile,
      brokers,
      activeAssets,
      selectedGuru.id === "custom" ? customGuruConfig : undefined,
    );
  }, [
    selectedGuru,
    prevSession,
    activeSummary,
    activeAssets,
    lang,
    baseCurrency,
    rates,
    profile,
    brokers,
    customGuruConfig,
  ]);

  const handleToggleMode = (targetMode: GuruPromptMode) => {
    if (isOpen && mode === targetMode) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
      setMode(targetMode);
    }
  };

  return (
    <div className="rounded-none border border-zinc-800 bg-zinc-950 p-4 sm:px-5">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <MessageSquareQuote aria-hidden="true" className="size-5 text-amber-400" />
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold text-zinc-100">
              {t.guru_ai_banner_title}
            </p>
            <p className="mt-0.5 font-mono text-xs text-zinc-400">
              {t.guru_ai_banner_desc}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Scope Selector Button */}
          <button
            type="button"
            onClick={() => setShowScopeSelector((prev) => !prev)}
            aria-expanded={showScopeSelector}
            aria-pressed={showScopeSelector}
            className={cn(
              "inline-flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-none border px-2.5 py-2 font-mono text-xs font-medium whitespace-nowrap shadow-none transition-all focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:w-auto sm:justify-center",
              showScopeSelector || isCustomScope
                ? "border-amber-400 bg-amber-500/10 text-amber-300"
                : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white",
            )}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <SlidersHorizontal aria-hidden="true" className="size-3.5 shrink-0 text-amber-400" />
              <span className="truncate">{t.guru_ai_scope_title}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-none border border-zinc-800 bg-zinc-800 px-1.5 py-0.5 font-mono text-xs-plus text-zinc-200 tabular-nums">
                {selectedAssetIds.size}/{availableAssets.length}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn("size-3.5 shrink-0 text-zinc-400 transition-transform", showScopeSelector && "rotate-180")}
              />
            </span>
          </button>

          {/* Mode 1: Full Review Prompt Button */}
          <button
            type="button"
            onClick={() => handleToggleMode("full")}
            aria-expanded={isOpen && mode === "full"}
            aria-pressed={isOpen && mode === "full"}
            className={cn(
              "w-full min-w-0 cursor-pointer truncate rounded-none border px-2.5 py-2 text-center font-mono text-xs font-semibold shadow-none transition-all focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:w-auto",
              isOpen && mode === "full"
                ? "border-amber-400 bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50"
                : "border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-400 hover:text-black",
            )}
          >
            [ 01: {t.guru_ai_tab_full} ]
          </button>

          {/* Mode 2: Follow-up Delta Button */}
          <button
            type="button"
            onClick={() => handleToggleMode("followup")}
            aria-expanded={isOpen && mode === "followup"}
            aria-pressed={isOpen && mode === "followup"}
            className={cn(
              "w-full min-w-0 cursor-pointer rounded-none border px-2.5 py-2 text-center font-mono text-xs font-medium shadow-none transition-all focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:w-auto",
              isOpen && mode === "followup"
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50"
                : prevSession
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                  : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200",
            )}
          >
            <span className="flex min-w-0 items-center justify-center gap-1.5">
              <span className="truncate">[ 02: {t.guru_ai_tab_followup}</span>
              {prevSession && (
                <span className="inline-block size-1.5 shrink-0 rounded-none bg-emerald-400" aria-hidden="true" />
              )}
              <span className="shrink-0">]</span>
            </span>
          </button>
        </div>
      </div>

      {/* Scope Selector Panel */}
      {showScopeSelector && (
        <GuruScopeSelector
          availableAssets={availableAssets}
          selectedAssetIds={selectedAssetIds}
          toggleAssetId={toggleAssetId}
          selectAll={selectAll}
          deselectAll={deselectAll}
          resetToDefaultScope={resetToDefaultScope}
          activeAssetsCount={activeAssets.length}
          t={t}
        />
      )}

      {/* Unified Prompt Deck */}
      {isOpen && (
        <GuruPromptCard
          mode={mode}
          onModeChange={setMode}
          fullPromptText={fullPromptText}
          followUpPromptText={frozenFollowUpText ?? followUpPromptText}
          prevSessionDate={displayBaseDate}
          prevSessionTurn={displayBaseTurn}
          autoAdvancedNextTurn={autoAdvancedNextTurn}
          canRollback={canRollback}
          activeAssetsCount={activeAssets.length}
          copied={copied}
          onCopy={() => void copyPrompt(mode, fullPromptText, followUpPromptText)}
          onResetBaseline={resetBaseline}
          onUndoBaseline={undoBaseline}
          baselineResetFeedback={baselineResetFeedback}
          undoFeedback={undoFeedback}
          t={t}
        />
      )}
    </div>
  );
}
