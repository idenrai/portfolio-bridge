import { useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAssetStore, useLanguageStore } from "@/stores";
import { TRANSLATIONS } from "@/i18n";
import { fetchBatchQuote, fetchCurrentPrice, YahooRateLimitError } from "@/utils";

const CACHE_FALLBACK_MS = 24 * 60 * 1000;
const EMPTY_ARRAY: never[] = [];

export interface FailedAsset {
  ticker: string;
  name: string;
}

export type PriceUpdate = {
  id: string;
  ticker: string;
  currentPrice: number;
  peRatio?: number | null;
  pbRatio?: number | null;
  dividendYield?: number | null;
};

export interface UsePriceRefreshResult {
  refreshPrices: () => Promise<void>;
  isLoading: boolean;
  isInitialLoading: boolean;
  progress: number;
  lastUpdated: string | null;
  error: string | null;
  isCached: boolean;
  updatedCount: number;
  totalCount: number;
  failedAssets: FailedAsset[];
  data: PriceUpdate[];
}

export function usePriceRefresh(): UsePriceRefreshResult {
  const assets = useAssetStore((s) => s.assets);
  const lang = useLanguageStore((s) => s.lang);

  const [progress, setProgress] = useState(0);

  // Memoize targets so we don't cause infinite re-renders for queryKey
  const targets = useMemo(
    () => assets.filter((a) => a.ticker && !a.categories.includes("cash")),
    [assets]
  );

  // Memoize queryKey string to prevent array reallocation
  const queryKeyStr = useMemo(
    () => targets.map((t) => t.ticker).sort().join(","),
    [targets]
  );
  const queryKey = useMemo(() => ["prices", queryKeyStr], [queryKeyStr]);

  const { data, isLoading, isError, refetch, isFetching, dataUpdatedAt } = useQuery({
    queryKey,
    queryFn: async () => {
      setProgress(0);

      if (targets.length === 0) return { updates: [], failed: [] };

      const updates: PriceUpdate[] = [];
      const failed: FailedAsset[] = [];

      try {
        const tickers = targets.map((a) => a.ticker!);
        const batchMap = await fetchBatchQuote(
          tickers,
          1500,
          (done: number, total: number) => setProgress((done / total) * 0.9),
        );

        const needsFallback: typeof targets = [];
        for (const asset of targets) {
          const data = batchMap.get(asset.ticker!);
          if (data?.currentPrice != null && data.currentPrice > 0) {
            updates.push({
              id: asset.id,
              ticker: asset.ticker!,
              currentPrice: data.currentPrice,
              peRatio: data.peRatio,
              pbRatio: data.pbRatio,
              dividendYield: data.dividendYield,
            });
          } else {
            needsFallback.push(asset);
          }
        }

        let consecutiveFailures = 0;
        for (let i = 0; i < needsFallback.length; i++) {
          const asset = needsFallback[i];
          try {
            const quote = await fetchCurrentPrice(asset.ticker!);
            if (quote && quote.price > 0) {
              updates.push({ id: asset.id, ticker: asset.ticker!, currentPrice: quote.price });
              consecutiveFailures = 0;
            } else {
              failed.push({ ticker: asset.ticker!, name: asset.name });
              consecutiveFailures++;
            }
          } catch (err) {
            if (err instanceof YahooRateLimitError) {
              for (let j = i; j < needsFallback.length; j++) {
                failed.push({ ticker: needsFallback[j].ticker!, name: needsFallback[j].name });
              }
              if (updates.length === 0) {
                throw err;
              }
              break;
            }
            failed.push({ ticker: asset.ticker!, name: asset.name });
            consecutiveFailures++;
          }
          setProgress(0.9 + ((i + 1) / Math.max(needsFallback.length, 1)) * 0.1);
          if (consecutiveFailures >= 3) {
            for (let j = i + 1; j < needsFallback.length; j++) {
              failed.push({ ticker: needsFallback[j].ticker!, name: needsFallback[j].name });
            }
            break;
          }
        }

        // 전 종목 실패 시 이전 정상 React Query 캐시(isFallbackCached)가 빈 배열로 덮어씌워지지 않도록 예외 발생
        if (updates.length === 0 && failed.length > 0) {
          throw new Error("Failed to refresh prices");
        }

        return { updates, failed };
      } finally {
        setProgress(1);
      }
    },
    staleTime: CACHE_FALLBACK_MS,
    enabled: targets.length > 0,
    retry: 0,
  });

  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toISOString() : null;
  const isFallbackCached = isError && !!data;

  const hasActualError =
    isError || (data && data.updates.length === 0 && data.failed.length > 0);
  const errorMsg =
    hasActualError && !isFallbackCached
      ? TRANSLATIONS[lang].data_refresh_error
      : null;

  return {
    refreshPrices: useCallback(async () => {
      await refetch();
    }, [refetch]),
    isLoading: isLoading || isFetching,
    isInitialLoading: isLoading,
    progress,
    lastUpdated,
    error: errorMsg,
    isCached: isFallbackCached,
    updatedCount: data?.updates.length ?? 0,
    totalCount: targets.length,
    failedAssets: data?.failed ?? EMPTY_ARRAY,
    data: data?.updates ?? EMPTY_ARRAY,
  };
}
