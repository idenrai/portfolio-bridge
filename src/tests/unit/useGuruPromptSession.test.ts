import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useGuruPromptSession } from "@/hooks/useGuruPromptSession";
import { useGuruSessionStore } from "@/stores";
import { GURU_PROFILES } from "@/utils/gurus";
import { DEFAULT_RATES, type PortfolioAsset, type PortfolioSummary } from "@/types";

function makeSummary(
  totalValueKRW: number,
  totalCostKRW: number,
  qty: number,
): PortfolioSummary {
  const pnlKRW = totalValueKRW - totalCostKRW;
  return {
    totalValueKRW,
    totalCostKRW,
    totalPnLKRW: pnlKRW,
    totalReturnPercent: (pnlKRW / totalCostKRW) * 100,
    holdingCount: 1,
    assetTypeCount: 1,
    cashPercent: 0,
    categoryAllocation: [{ category: "growth", valueKRW: totalValueKRW, percent: 100 }],
    marketAllocation: [{ market: "US", valueKRW: totalValueKRW, percent: 100 }],
    currencyAllocation: [{ currency: "USD", valueKRW: totalValueKRW, percent: 100 }],
    currencyExposure: [
      {
        currency: "USD",
        totalLocal: totalValueKRW / 1330,
        totalKRW: totalValueKRW,
        percent: 100,
        rate: 1330,
      },
    ],
    currencyScenarios: [],
    insights: [],
    holdings: [
      {
        id: "a-1",
        name: "Apple Inc.",
        ticker: "AAPL",
        type: "stock",
        market: "US",
        currency: "USD",
        quantity: qty,
        avgBuyPrice: 300,
        currentPrice: 340,
        category: "growth",
        valueKRW: totalValueKRW,
        costKRW: totalCostKRW,
        pnlKRW,
        returnPercent: (pnlKRW / totalCostKRW) * 100,
        weightPercent: 100,
      },
    ],
  };
}

function makeAssets(qty: number): PortfolioAsset[] {
  return [
    {
      id: "a-1",
      name: "Apple Inc.",
      ticker: "AAPL",
      type: "stock",
      market: "US",
      currency: "USD",
      quantity: qty,
      avgBuyPrice: 300,
      currentPrice: 340,
      categories: ["growth"],
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    },
  ];
}

describe("useGuruPromptSession multi-turn rolling baseline", () => {
  const guru = GURU_PROFILES[0];

  beforeEach(() => {
    useGuruSessionStore.getState().clearAllSessions();
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  it("saves turn #1 on full copy, auto-advances baseline to #2 on followup copy while keeping frozen text, and supports undo", async () => {
    let summary = makeSummary(4_522_000, 3_990_000, 10);
    let assets = makeAssets(10);

    const { result, rerender } = renderHook(
      ({ s, a }) =>
        useGuruPromptSession({
          selectedGuru: guru,
          activeSummary: s,
          activeAssets: a,
          baseCurrency: "KRW",
          rates: DEFAULT_RATES,
        }),
      { initialProps: { s: summary, a: assets } },
    );

    // 1차 전체 분석 복사 -> reviewCount = 1 저장
    await act(async () => {
      await result.current.copyPrompt("full", "FULL PROMPT #1", null);
    });
    expect(result.current.prevSession?.reviewCount).toBe(1);
    expect(result.current.displayBaseTurn).toBe(1);
    expect(result.current.canRollback).toBe(false);

    // 자산 수량 변경 (10주 -> 15주)
    summary = makeSummary(6_783_000, 5_985_000, 15);
    assets = makeAssets(15);
    rerender({ s: summary, a: assets });

    // 2차 변동사항 피드백 복사 -> 기준점 #2로 자동 전진 + 화면 표시 텍스트는 동결 유지
    await act(async () => {
      await result.current.copyPrompt("followup", "FULL PROMPT #2", "DELTA PROMPT #2");
    });

    expect(result.current.prevSession?.reviewCount).toBe(2);
    expect(result.current.prevSession?.holdings[0].quantity).toBe(15);
    expect(result.current.frozenFollowUpText).toBe("DELTA PROMPT #2");
    expect(result.current.displayBaseTurn).toBe(1);
    expect(result.current.autoAdvancedNextTurn).toBe(3);
    expect(result.current.canRollback).toBe(true);

    // 포트폴리오 재수정 (15주 -> 20주) -> 동결 버퍼 자동 해제, 기준점은 #2(15주)
    summary = makeSummary(9_044_000, 7_980_000, 20);
    assets = makeAssets(20);
    rerender({ s: summary, a: assets });

    expect(result.current.frozenFollowUpText).toBeNull();
    expect(result.current.displayBaseTurn).toBe(2);

    // 1단계 되돌리기 클릭 시 #1(10주)로 복원
    act(() => {
      result.current.undoBaseline();
    });
    expect(result.current.prevSession?.reviewCount).toBe(1);
    expect(result.current.prevSession?.holdings[0].quantity).toBe(10);
    expect(result.current.canRollback).toBe(false);
  });

  it("invalidates frozen followup on currency/context changes or external clearSession, and avoids double-advancing on resetBaseline", async () => {
    const summary = makeSummary(4_522_000, 3_990_000, 10);
    const assets = makeAssets(10);

    const { result, rerender } = renderHook(
      ({ currency, ctx }) =>
        useGuruPromptSession({
          selectedGuru: guru,
          activeSummary: summary,
          activeAssets: assets,
          baseCurrency: currency,
          rates: DEFAULT_RATES,
          contextKey: ctx,
        }),
      { initialProps: { currency: "KRW", ctx: "ko" } },
    );

    await act(async () => {
      await result.current.copyPrompt("full", "FULL", null);
    });
    await act(async () => {
      await result.current.copyPrompt("followup", "FULL", "DELTA KO KRW");
    });
    expect(result.current.frozenFollowUpText).toBe("DELTA KO KRW");
    expect(result.current.prevSession?.reviewCount).toBe(2);

    // 동결 상태에서 resetBaseline 클릭 시 턴 이중 전진(3차)하지 않고 동결만 해제
    act(() => {
      result.current.resetBaseline();
    });
    expect(result.current.prevSession?.reviewCount).toBe(2);
    expect(result.current.frozenFollowUpText).toBeNull();

    // 다시 동결 후 통화(KRW -> USD) 변경 시 동결 무효화
    await act(async () => {
      await result.current.copyPrompt("followup", "FULL", "DELTA KRW #3");
    });
    expect(result.current.frozenFollowUpText).toBe("DELTA KRW #3");
    rerender({ currency: "USD", ctx: "ko" });
    expect(result.current.frozenFollowUpText).toBeNull();

    // 다시 동결 후 언어 변경(ko -> en) 시 동결 무효화
    await act(async () => {
      await result.current.copyPrompt("followup", "FULL", "DELTA USD #4");
    });
    expect(result.current.frozenFollowUpText).toBe("DELTA USD #4");
    rerender({ currency: "USD", ctx: "en" });
    expect(result.current.frozenFollowUpText).toBeNull();

    // 다시 동결 후 외부 clearSession 호출 시 즉시 동결 해제
    await act(async () => {
      await result.current.copyPrompt("followup", "FULL", "DELTA EN #5");
    });
    expect(result.current.frozenFollowUpText).toBe("DELTA EN #5");
    act(() => {
      useGuruSessionStore.getState().clearSession(guru.id);
    });
    expect(result.current.frozenFollowUpText).toBeNull();
  });
});
