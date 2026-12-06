import type {
  Asset,
  BrokerAccount,
  GuruSessionSnapshot,
  PortfolioSummary,
  TargetAllocation,
} from "@/types";
import { CATEGORY_LABELS_EN, MARKET_LABELS_EN } from "@/constants";
import { getNormalizedHoldingKey, sign } from "./promptFormatters";
import { getAccountTypePromptInfo } from "./promptAccountBreakdown";
import { sanitizePromptField } from "./promptSections";

export interface PortfolioDeltaResult {
  valueDelta: number;
  valueDeltaPct: number;
  pnlDelta: number;
  returnDelta: number;
  cashDiff: number;
  activeTradesCount: number;
  newHoldings: string[];
  removedHoldings: string[];
  changedWeights: string[];
  categorySection: string;
  marketSection: string;
  idealAllocSection: string;
}

function formatHoldingLabel(name: string, ticker?: string): string {
  const safeName = sanitizePromptField(name, 120);
  const safeTicker = ticker ? sanitizePromptField(ticker, 40) : "";
  return `${safeName}${safeTicker ? ` [${safeTicker}]` : ""}`;
}

function sumBrokerQuantity(
  items: ReadonlyArray<{ quantity: number; brokerId?: string }>,
  brokerIdKey: string,
): number {
  return items.reduce(
    (sum, item) =>
      (item.brokerId || "__unassigned__") === brokerIdKey
        ? sum + item.quantity
        : sum,
    0,
  );
}

/**
 * 이전 스냅샷과 현재 포트폴리오 요약 간의 정량적 변화량(신규/제거/매매/드리프트/배분 갭)을 계산합니다.
 */
export function computePortfolioDelta(
  prev: GuruSessionSnapshot,
  current: PortfolioSummary,
  idealAllocation: TargetAllocation[],
  brokers: BrokerAccount[] = [],
  currentAssets: Asset[] = [],
): PortfolioDeltaResult {
  const valueDelta = current.totalValueKRW - prev.totalValueKRW;
  const valueDeltaPct =
    prev.totalValueKRW > 0 ? (valueDelta / prev.totalValueKRW) * 100 : 0;
  const pnlDelta = current.totalPnLKRW - prev.totalPnLKRW;
  const returnDelta = current.totalReturnPercent - prev.totalReturnPercent;

  // ── 정규화된 종목 비교 (대소문자/공백/ID 불일치 방어) ─────────────────────
  const prevMap = new Map(
    (prev.holdings ?? []).map((h) => [getNormalizedHoldingKey(h), h]),
  );
  const currMap = new Map(
    current.holdings
      .filter((h) => h.type !== "cash")
      .map((h) => [getNormalizedHoldingKey(h), h]),
  );
  const brokerMap = new Map<string, BrokerAccount>(
    brokers.map((b) => [b.id, b]),
  );

  const newHoldings: string[] = [];
  const removedHoldings: string[] = [];
  const changedWeights: string[] = [];
  let activeTradesCount = 0;

  // 신규 편입
  for (const [key, h] of currMap) {
    if (!prevMap.has(key)) {
      activeTradesCount++;
      newHoldings.push(
        `  + ${formatHoldingLabel(h.name, h.ticker)} — weight: ${h.weightPercent.toFixed(1)}%` +
          ` | return: ${sign(h.returnPercent)}${h.returnPercent.toFixed(1)}%`,
      );
    }
  }

  // 제거된 종목
  for (const [key, h] of prevMap) {
    if (!currMap.has(key)) {
      activeTradesCount++;
      removedHoldings.push(
        `  - ${formatHoldingLabel(h.name, h.ticker)} (was ${h.weightPercent.toFixed(1)}%)`,
      );
    }
  }

  // 비중 및 포지션 변화 (능동 매매 vs 단순 시세 변동 구분)
  for (const [key, curr] of currMap) {
    const p = prevMap.get(key);
    if (!p) continue;
    const wDiff = curr.weightPercent - p.weightPercent;
    const rDiff = curr.returnPercent - p.returnPercent;
    const qtyChanged = curr.quantity !== p.quantity;
    const costChanged = Math.abs(curr.avgBuyPrice - p.avgBuyPrice) > 0.001;

    const isTraded = qtyChanged || costChanged;
    if (isTraded) {
      activeTradesCount++;
    }
    const isSignificantDrift = Math.abs(wDiff) >= 0.5 || Math.abs(rDiff) >= 2.0;

    if (isTraded || isSignificantDrift) {
      const typeTag = isTraded ? "[TRADE DETECTED]" : "[PRICE DRIFT ONLY]";
      const parts: string[] = [
        `  ${typeTag} ${formatHoldingLabel(curr.name, curr.ticker)}`,
      ];
      if (qtyChanged) {
        const qDiff = curr.quantity - p.quantity;
        parts.push(
          `qty: ${p.quantity} → ${curr.quantity} (${sign(qDiff)}${qDiff})`,
        );
      } else {
        parts.push(`qty: ${curr.quantity} (no trades)`);
      }
      if (costChanged) {
        parts.push(
          `avg cost: ${p.avgBuyPrice.toFixed(2)} → ${curr.avgBuyPrice.toFixed(2)} ${curr.currency}`,
        );
      }
      parts.push(
        `weight: ${p.weightPercent.toFixed(1)}% → ${curr.weightPercent.toFixed(1)}% (${sign(wDiff)}${wDiff.toFixed(1)}%p)`,
      );
      parts.push(
        `return: ${sign(p.returnPercent)}${p.returnPercent.toFixed(1)}% → ${sign(curr.returnPercent)}${curr.returnPercent.toFixed(1)}% (${sign(rDiff)}${rDiff.toFixed(1)}pp)`,
      );

      if (currentAssets.length > 0 && brokerMap.size > 0) {
        const currMatching = currentAssets.filter(
          (a) => a.type !== "cash" && getNormalizedHoldingKey(a) === key,
        );
        const prevMatching =
          prev.assets?.filter((a) => getNormalizedHoldingKey(a) === key) ?? [];

        if (prev.assets && prev.assets.length > 0) {
          const allBrokerIds = Array.from(
            new Set([
              ...currMatching.map((a) => a.brokerId || "__unassigned__"),
              ...prevMatching.map((a) => a.brokerId || "__unassigned__"),
            ]),
          );

          if (allBrokerIds.length > 1) {
            const accDeltas: string[] = [];
            for (const bid of allBrokerIds) {
              const b = bid !== "__unassigned__" ? brokerMap.get(bid) : undefined;
              const bName = b
                ? sanitizePromptField(b.nickname || b.broker, 80)
                : "Unassigned";
              const tag = b
                ? ` ${getAccountTypePromptInfo(b.accountType).categoryTag}`
                : "";

              const prevQ = sumBrokerQuantity(prevMatching, bid);
              const currQ = sumBrokerQuantity(currMatching, bid);
              if (prevQ !== currQ) {
                const qDelta = currQ - prevQ;
                accDeltas.push(
                  `"${bName}"${tag}: ${prevQ.toLocaleString()} → ${currQ.toLocaleString()} (${sign(qDelta)}${qDelta.toLocaleString()})`,
                );
              } else if (currQ > 0) {
                accDeltas.push(
                  `"${bName}"${tag}: ${currQ.toLocaleString()} (no change)`,
                );
              }
            }
            if (accDeltas.length > 0) {
              parts.push(`account changes: ${accDeltas.join(", ")}`);
            }
          } else if (currMatching.length === 1 && currMatching[0].brokerId) {
            const b = brokerMap.get(currMatching[0].brokerId);
            if (b) {
              const bName = sanitizePromptField(b.nickname || b.broker, 80);
              const tag = ` ${getAccountTypePromptInfo(b.accountType).categoryTag}`;
              parts.push(`account: "${bName}"${tag}`);
            }
          }
        } else if (currMatching.length > 1) {
          // 레거시 스냅샷 폴백
          const accParts = currMatching
            .map((a) => {
              const b = a.brokerId ? brokerMap.get(a.brokerId) : undefined;
              const bName = b
                ? sanitizePromptField(b.nickname || b.broker, 80)
                : "Unassigned";
              const tag = b
                ? ` ${getAccountTypePromptInfo(b.accountType).categoryTag}`
                : "";
              return `${a.quantity.toLocaleString()} in "${bName}"${tag}`;
            })
            .join(", ");
          parts.push(`accounts: ${accParts}`);
        }
      }
      changedWeights.push(parts[0] + " | " + parts.slice(1).join(" | "));
    }
  }

  // ── 카테고리 배분 변화 (0.5%p 완화 기준) ──────────────────────────────────
  const prevCatMap = new Map(
    (prev.categoryAllocation ?? []).map((c) => [c.category, c.percent]),
  );
  const catChanges = current.categoryAllocation
    .map((c) => {
      const prevPct = prevCatMap.get(c.category) ?? 0;
      const diff = c.percent - prevPct;
      const label =
        CATEGORY_LABELS_EN[c.category as keyof typeof CATEGORY_LABELS_EN] ??
        c.category;
      return { label, prev: prevPct, curr: c.percent, diff };
    })
    .filter((c) => Math.abs(c.diff) >= 0.5);

  for (const [cat, pct] of prevCatMap) {
    if (!current.categoryAllocation.find((c) => c.category === cat) && Math.abs(pct) >= 0.5) {
      const label =
        CATEGORY_LABELS_EN[cat as keyof typeof CATEGORY_LABELS_EN] ?? cat;
      catChanges.push({ label, prev: pct, curr: 0, diff: -pct });
    }
  }

  const categorySection =
    catChanges.length > 0
      ? catChanges
          .map(
            (c) =>
              `  - ${c.label}: ${c.prev.toFixed(1)}% → ${c.curr.toFixed(1)}% (${sign(c.diff)}${c.diff.toFixed(1)}%p)`,
          )
          .join("\n")
      : "  (no significant category changes)";

  // ── 시장 배분 변화 (0.5%p 완화 기준 + 전량 이탈 시장 포함) ──────────────────
  const prevMktMap = new Map(
    (prev.marketAllocation ?? []).map((m) => [m.market, m.percent]),
  );
  const mktChanges = current.marketAllocation
    .map((m) => {
      const prevPct = prevMktMap.get(m.market) ?? 0;
      const diff = m.percent - prevPct;
      const label =
        MARKET_LABELS_EN[m.market as keyof typeof MARKET_LABELS_EN] ?? m.market;
      return { label, prev: prevPct, curr: m.percent, diff };
    })
    .filter((m) => Math.abs(m.diff) >= 0.5);

  for (const [mkt, pct] of prevMktMap) {
    if (!current.marketAllocation.find((m) => m.market === mkt) && Math.abs(pct) >= 0.5) {
      const label =
        MARKET_LABELS_EN[mkt as keyof typeof MARKET_LABELS_EN] ?? mkt;
      mktChanges.push({ label, prev: pct, curr: 0, diff: -pct });
    }
  }

  const marketSection =
    mktChanges.length > 0
      ? mktChanges
          .map(
            (m) =>
              `  - ${m.label}: ${m.prev.toFixed(1)}% → ${m.curr.toFixed(1)}% (${sign(m.diff)}${m.diff.toFixed(1)}%p)`,
          )
          .join("\n")
      : "  (no significant market changes)";

  // ── 현금 비중 변화 ────────────────────────────────────────────────────────
  const cashDiff = current.cashPercent - prev.cashPercent;

  // ── 이상 배분 대비 현재 배분 ──────────────────────────────────────────────
  const idealAllocSection = idealAllocation
    .map((ia) => {
      const label =
        CATEGORY_LABELS_EN[ia.category as keyof typeof CATEGORY_LABELS_EN] ??
        ia.category;
      const currAlloc = current.categoryAllocation.find(
        (c) => c.category === ia.category,
      );
      const currPct = currAlloc?.percent ?? 0;
      const gap = currPct - ia.targetPercent;
      return (
        `  ${label}: target ${ia.targetPercent}% | actual ${currPct.toFixed(1)}%` +
        ` (gap ${sign(gap)}${gap.toFixed(1)}%p)`
      );
    })
    .join("\n");

  return {
    valueDelta,
    valueDeltaPct,
    pnlDelta,
    returnDelta,
    cashDiff,
    activeTradesCount,
    newHoldings,
    removedHoldings,
    changedWeights,
    categorySection,
    marketSection,
    idealAllocSection,
  };
}
