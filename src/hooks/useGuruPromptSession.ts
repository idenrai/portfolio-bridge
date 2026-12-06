import { useState, useRef, useEffect, useCallback } from "react";
import { useGuruSessionStore } from "@/stores";
import type { GuruProfile, PortfolioSummary, PortfolioAsset, GuruPromptMode } from "@/types";

interface UseGuruPromptSessionOptions {
  selectedGuru: GuruProfile;
  activeSummary: PortfolioSummary;
  activeAssets: PortfolioAsset[];
  baseCurrency: string;
  rates: Record<string, number>;
}

/**
 * 구루 AI 프롬프트의 세션 스냅샷 저장, 클립보드 복사 및 피드백 타이머를 관리하는 훅
 */
export function useGuruPromptSession({
  selectedGuru,
  activeSummary,
  activeAssets,
  baseCurrency,
  rates,
}: UseGuruPromptSessionOptions) {
  const prevSession = useGuruSessionStore((s) => s.sessions[selectedGuru.id]);
  const saveSession = useGuruSessionStore((s) => s.saveSession);

  const [copied, setCopied] = useState(false);
  const [baselineResetFeedback, setBaselineResetFeedback] = useState(false);

  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const updateCurrentSession = useCallback(() => {
    saveSession({
      guruId: selectedGuru.id,
      date: new Date().toLocaleDateString("en-CA"),
      totalValueKRW: activeSummary.totalValueKRW,
      totalCostKRW: activeSummary.totalCostKRW,
      totalPnLKRW: activeSummary.totalPnLKRW,
      totalReturnPercent: activeSummary.totalReturnPercent,
      holdingCount: activeSummary.holdingCount,
      cashPercent: activeSummary.cashPercent,
      categoryAllocation: activeSummary.categoryAllocation.map((c) => ({
        category: c.category,
        percent: c.percent,
      })),
      marketAllocation: activeSummary.marketAllocation.map((m) => ({
        market: m.market,
        percent: m.percent,
      })),
      currencyAllocation:
        activeSummary.currencyExposure?.map((c) => ({
          currency: c.currency,
          percent: c.percent,
        })) ?? [],
      holdings: activeSummary.holdings
        .filter((h) => h.type !== "cash")
        .map((h) => ({
          id: h.id,
          ticker: h.ticker,
          name: h.name,
          currency: h.currency,
          quantity: h.quantity,
          avgBuyPrice: h.avgBuyPrice,
          weightPercent: h.weightPercent,
          returnPercent: h.returnPercent,
          category: h.category,
        })),
      baseCurrency,
      rates,
      assets: activeAssets.map((a) => ({
        id: a.id,
        ticker: a.ticker,
        name: a.name,
        currency: a.currency,
        quantity: a.quantity,
        avgBuyPrice: a.avgBuyPrice,
        brokerId: a.brokerId,
      })),
    });
  }, [selectedGuru.id, activeSummary, activeAssets, baseCurrency, rates, saveSession]);

  const copyPrompt = useCallback(
    async (
      mode: GuruPromptMode,
      fullPromptText: string,
      followUpPromptText: string | null,
    ) => {
      const textToCopy =
        mode === "followup" && followUpPromptText
          ? followUpPromptText
          : fullPromptText;
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (mode === "full") {
        updateCurrentSession();
      }
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2000);
    },
    [updateCurrentSession],
  );

  const resetBaseline = useCallback(() => {
    updateCurrentSession();
    setBaselineResetFeedback(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setBaselineResetFeedback(false), 2000);
  }, [updateCurrentSession]);

  return {
    prevSession,
    copied,
    baselineResetFeedback,
    copyPrompt,
    resetBaseline,
  };
}
