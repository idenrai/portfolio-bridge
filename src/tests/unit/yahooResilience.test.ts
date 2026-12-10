// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor, act } from "@testing-library/react";
import { fetchAllExchangeRates } from "@/utils/yahoo/yahooFx";
import { fetchBatchQuote } from "@/utils/yahoo/yahooFundamentals";
import { YahooRateLimitError } from "@/utils/yahoo/yahooCore";
import { usePriceRefresh } from "@/hooks/usePriceRefresh";
import { useAssetStore } from "@/stores";

describe("Yahoo Finance Client Resilience & Partial Success", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    useAssetStore.setState({ assets: [] });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("preserves fulfilled exchange rates when one currency hits 429, and throws YahooRateLimitError only if all fail with 429", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL) => {
        const u = String(input);
        if (u.includes("EURKRW=X")) {
          return new Response("Too Many Requests", { status: 429 });
        }
        if (u.includes("USDKRW=X")) {
          return new Response(
            JSON.stringify({ chart: { result: [{ meta: { regularMarketPrice: 1335 } }] } }),
            { status: 200 },
          );
        }
        return new Response(
          JSON.stringify({ chart: { result: [{ meta: { regularMarketPrice: 9.1 } }] } }),
          { status: 200 },
        );
      }),
    );

    const partial = await fetchAllExchangeRates();
    expect(partial).toEqual({ JPY: 9.1, USD: 1335 });

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("Too Many Requests", { status: 429 })),
    );
    await expect(fetchAllExchangeRates()).rejects.toBeInstanceOf(YahooRateLimitError);
  });

  it("preserves chunk 1 batch quotes when chunk 2 returns 429, and throws if chunk 1 returns 429", async () => {
    const symbols = Array.from({ length: 16 }, (_, idx) => `SYM${idx}`);
    let callCount = 0;

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        callCount++;
        if (callCount === 1) {
          return new Response(
            JSON.stringify({
              quoteResponse: {
                result: [{ symbol: "SYM0", regularMarketPrice: 100 }],
              },
            }),
            { status: 200 },
          );
        }
        return new Response("Too Many Requests", { status: 429 });
      }),
    );

    const partialMap = await fetchBatchQuote(symbols, 0);
    expect(partialMap.get("SYM0")?.currentPrice).toBe(100);
    expect(partialMap.size).toBe(1);

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("Too Many Requests", { status: 429 })),
    );
    await expect(fetchBatchQuote(["AAPL"], 0)).rejects.toBeInstanceOf(YahooRateLimitError);
  });

  it("preserves prior React Query cached prices (isCached: true) on subsequent total failure", async () => {
    useAssetStore.setState({
      assets: [
        {
          id: "a-1",
          name: "Apple Inc.",
          ticker: "AAPL",
          type: "stock",
          market: "US",
          currency: "USD",
          quantity: 10,
          avgBuyPrice: 200,
          currentPrice: 250,
          categories: ["growth"],
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ],
    });

    let shouldFail = false;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        if (shouldFail) {
          return new Response("Bad Gateway", { status: 502 });
        }
        return new Response(
          JSON.stringify({
            quoteResponse: { result: [{ symbol: "AAPL", regularMarketPrice: 345 }] },
          }),
          { status: 200 },
        );
      }),
    );

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children);

    const { result } = renderHook(() => usePriceRefresh(), { wrapper });

    await waitFor(() => {
      expect(result.current.data[0]?.currentPrice).toBe(345);
    });

    // 후속 전체 실패 시(예: 502) 기존 캐시 345 보존 및 isCached: true 전환
    shouldFail = true;
    await act(async () => {
      await result.current.refreshPrices();
    });

    expect(result.current.data[0]?.currentPrice).toBe(345);
    expect(result.current.isCached).toBe(true);
    expect(result.current.progress).toBe(1);
  });
});
