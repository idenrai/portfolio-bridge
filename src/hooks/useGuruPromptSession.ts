import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useGuruSessionStore } from "@/stores";
import type {
  GuruProfile,
  PortfolioSummary,
  PortfolioAsset,
  GuruPromptMode,
  GuruSessionSnapshot,
} from "@/types";

interface UseGuruPromptSessionOptions {
  selectedGuru: GuruProfile;
  activeSummary: PortfolioSummary;
  activeAssets: PortfolioAsset[];
  baseCurrency: string;
  rates: Record<string, number>;
  /** 언어·커스텀 구루 설정 등 동결 버퍼 무효화를 위한 추가 컨텍스트 시그니처 */
  contextKey?: string;
}

interface FrozenFollowUpState {
  text: string;
  baseDate: string;
  baseTurn: number;
  nextTurn: number;
  guruId: string;
  assetsSignature: string;
}

/**
 * 구루 AI 프롬프트의 세션 스냅샷 저장, 멀티턴 롤링 기준점 전진, 되돌리기(Undo) 및 클립보드 복사를 관리하는 훅
 */
export function useGuruPromptSession({
  selectedGuru,
  activeSummary,
  activeAssets,
  baseCurrency,
  rates,
  contextKey = "",
}: UseGuruPromptSessionOptions) {
  const prevSession = useGuruSessionStore((s) => s.sessions[selectedGuru.id]);
  const saveSession = useGuruSessionStore((s) => s.saveSession);
  const advanceSession = useGuruSessionStore((s) => s.advanceSession);
  const rollbackSession = useGuruSessionStore((s) => s.rollbackSession);

  const [copied, setCopied] = useState(false);
  const [baselineResetFeedback, setBaselineResetFeedback] = useState(false);
  const [undoFeedback, setUndoFeedback] = useState(false);
  const [frozenFollowUp, setFrozenFollowUp] =
    useState<FrozenFollowUpState | null>(null);

  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  // 현재 포트폴리오·구루·통화·환율·컨텍스트 상태 시그니처 (변경 시 복사 동결 버퍼 자동 해제)
  const ratesSignature = useMemo(
    () =>
      Object.keys(rates)
        .sort()
        .map((k) => `${k}:${rates[k]}`)
        .join(","),
    [rates],
  );

  const assetsSignature = useMemo(
    () =>
      `${selectedGuru.id}|${baseCurrency}|${ratesSignature}|${contextKey}|${Math.round(activeSummary.totalValueKRW)}|${Math.round(activeSummary.totalCostKRW)}|${activeAssets
        .map(
          (a) =>
            `${a.id}:${a.quantity}:${a.avgBuyPrice}:${a.currentPrice}:${a.brokerId ?? ""}`,
        )
        .join(",")}`,
    [
      selectedGuru.id,
      baseCurrency,
      ratesSignature,
      contextKey,
      activeSummary.totalValueKRW,
      activeSummary.totalCostKRW,
      activeAssets,
    ],
  );

  const activeFrozen =
    frozenFollowUp &&
    frozenFollowUp.guruId === selectedGuru.id &&
    frozenFollowUp.assetsSignature === assetsSignature &&
    Boolean(prevSession) &&
    (prevSession?.reviewCount ?? 1) === frozenFollowUp.nextTurn
      ? frozenFollowUp
      : null;

  const buildSnapshot = useCallback(
    (reviewCount: number): GuruSessionSnapshot => ({
      guruId: selectedGuru.id,
      date: new Date().toLocaleDateString("en-CA"),
      reviewCount,
      updatedAt: new Date().toISOString(),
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
    }),
    [selectedGuru.id, activeSummary, activeAssets, baseCurrency, rates],
  );

  const copyPrompt = useCallback(
    async (
      mode: GuruPromptMode,
      fullPromptText: string,
      followUpPromptText: string | null,
    ) => {
      const effectiveFollowUp = activeFrozen?.text ?? followUpPromptText;
      const textToCopy =
        mode === "followup" && effectiveFollowUp
          ? effectiveFollowUp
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
        saveSession(buildSnapshot(1));
        setFrozenFollowUp(null);
      } else if (mode === "followup" && effectiveFollowUp && !activeFrozen && prevSession) {
        // 3차 이상 팔로우업 오작동 방지: 현재 텍스트를 화면에 동결한 채 기준점을 다음 턴으로 자동 전진
        const baseTurn = prevSession.reviewCount ?? 1;
        const nextTurn = baseTurn + 1;
        advanceSession(buildSnapshot(nextTurn));
        setFrozenFollowUp({
          text: textToCopy,
          baseDate: prevSession.date,
          baseTurn,
          nextTurn,
          guruId: selectedGuru.id,
          assetsSignature,
        });
      }

      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2000);
    },
    [
      activeFrozen,
      advanceSession,
      assetsSignature,
      buildSnapshot,
      prevSession,
      saveSession,
      selectedGuru.id,
    ],
  );

  const resetBaseline = useCallback(() => {
    // 방금 팔로우업 복사로 이미 기준점이 자동 전진된 상태라면 이중 전진·1차 Undo 유실 없이 동결만 해제
    if (activeFrozen) {
      setFrozenFollowUp(null);
      setBaselineResetFeedback(true);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => setBaselineResetFeedback(false), 2000);
      return;
    }

    if (prevSession) {
      advanceSession(buildSnapshot((prevSession.reviewCount ?? 1) + 1));
    } else {
      saveSession(buildSnapshot(1));
    }
    setFrozenFollowUp(null);
    setBaselineResetFeedback(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setBaselineResetFeedback(false), 2000);
  }, [activeFrozen, advanceSession, buildSnapshot, prevSession, saveSession]);

  const undoBaseline = useCallback(() => {
    rollbackSession(selectedGuru.id);
    setFrozenFollowUp(null);
    setUndoFeedback(true);
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => setUndoFeedback(false), 2500);
  }, [rollbackSession, selectedGuru.id]);

  return {
    prevSession,
    frozenFollowUpText: activeFrozen?.text ?? null,
    displayBaseDate: activeFrozen?.baseDate ?? prevSession?.date,
    displayBaseTurn:
      activeFrozen?.baseTurn ??
      (prevSession ? (prevSession.reviewCount ?? 1) : undefined),
    autoAdvancedNextTurn: activeFrozen ? activeFrozen.nextTurn + 1 : null,
    canRollback: Boolean(prevSession?.previousSnapshot),
    copied,
    baselineResetFeedback,
    undoFeedback,
    copyPrompt,
    resetBaseline,
    undoBaseline,
  };
}
