import type {
  PortfolioSummary,
  Asset,
  BrokerAccount,
  AssetCategory,
} from "@/types";
import { DEFAULT_RATES } from "@/types";
import {
  CATEGORY_LABELS_EN,
  ASSET_TYPE_LABELS_EN,
  MARKET_LABELS_EN,
  formatInBase,
  formatDividendYield,
  sign,
} from "./promptFormatters";
import {
  buildAccountTaxAllocationSection,
  buildHoldingAccountBreakdown,
} from "./promptAccountBreakdown";
import { sanitizePromptField, wrapInvestorData } from "./promptSections";

/** 카테고리별 배분 섹션 빌드 (목표 비중과 비교) */
export function buildCategorySection(
  summary: PortfolioSummary,
  targets: { category: string; targetPercent?: number }[],
  targetLabel = "target",
): string {
  return (
    summary.categoryAllocation
      .map((t) => {
        const tgt = targets.find((x) => x.category === t.category);
        const label =
          CATEGORY_LABELS_EN[t.category as AssetCategory] ?? t.category;
        const targetStr =
          tgt?.targetPercent != null
            ? ` (${targetLabel}: ${tgt.targetPercent}%)`
            : "";
        return `  - ${label}: ${t.percent.toFixed(1)}%${targetStr}`;
      })
      .join("\n") || "  (no data)"
  );
}

/** 시장별 배분 섹션 빌드 */
export function buildMarketSection(summary: PortfolioSummary): string {
  return (
    summary.marketAllocation
      .map(
        (m) =>
          `  - ${MARKET_LABELS_EN[m.market as keyof typeof MARKET_LABELS_EN] ?? m.market}: ${m.percent.toFixed(1)}%`,
      )
      .join("\n") || "  (no data)"
  );
}

/** 외화 노출 섹션 빌드 */
export function buildFxSection(summary: PortfolioSummary): string {
  return (
    summary.currencyExposure
      ?.map((e) => `  - ${e.currency}: ${e.percent.toFixed(1)}%`)
      .join("\n") || "  (no data)"
  );
}

/** 보유 종목 상세 행 빌드 (현금 제외, 평가액 순, 계좌별 분기 정보 포함, 최대 maxItems) */
export function buildHoldingRows(
  summary: PortfolioSummary,
  assets: Asset[] = [],
  brokers: BrokerAccount[] = [],
  maxItems = 30,
  baseCurrency = "KRW",
  rates: Record<string, number> = DEFAULT_RATES,
): { rows: string; count: number } {
  const brokerMap = new Map<string, BrokerAccount>(
    brokers.map((b) => [b.id, b]),
  );

  const holdings = [...summary.holdings]
    .filter((h) => h.type !== "cash")
    .sort((a, b) => b.valueKRW - a.valueKRW)
    .slice(0, maxItems);

  const rows =
    holdings
      .map((h, i) => {
        const type =
          ASSET_TYPE_LABELS_EN[h.type as keyof typeof ASSET_TYPE_LABELS_EN] ??
          h.type;
        const market =
          MARKET_LABELS_EN[h.market as keyof typeof MARKET_LABELS_EN] ??
          h.market;
        const category = h.category
          ? (CATEGORY_LABELS_EN[h.category as AssetCategory] ?? h.category)
          : "—";
        const accountStr = buildHoldingAccountBreakdown(
          h,
          assets,
          brokerMap,
          baseCurrency,
          rates,
        );

        const dyStr = formatDividendYield(h.dividendYield);

        const metrics = [
          `weight: ${h.weightPercent.toFixed(1)}%`,
          `return: ${h.returnPercent >= 0 ? "+" : ""}${h.returnPercent.toFixed(1)}%`,
          `category: ${category}`,
          h.peRatio != null ? `PER: ${h.peRatio.toFixed(1)}` : null,
          h.pbRatio != null ? `PBR: ${h.pbRatio.toFixed(2)}` : null,
          dyStr != null ? `DY: ${dyStr}` : null,
        ].filter(Boolean);

        const safeName = sanitizePromptField(h.name, 120);
        const safeTicker = h.ticker ? sanitizePromptField(h.ticker, 40) : "";
        const prefix = `  ${i + 1}. ${safeName}${safeTicker ? ` [${safeTicker}]` : ""} | ${type} | ${market} | ${h.currency}`;
        return `${prefix} | ${metrics.join(" | ")}${accountStr}`;
      })
      .join("\n") || "  (no data)";

  return { rows, count: holdings.length };
}

/** 현금자산 섹션 빌드 */
export function buildCashSection(assets: Asset[]): string {
  const cashAssets = assets.filter((a) => a.type === "cash");
  return cashAssets.length > 0
    ? cashAssets
        .map((a) => `  - ${a.currency} ${a.quantity.toLocaleString()}`)
        .join("\n")
    : "  (none)";
}

/** 프롬프트 공통 페르소나 헤더 (buildGuruPrompt / buildGuruFollowUpPrompt 공유) */
export function buildPersonaHeader(guruName: string): string {
  return (
    `You are ${guruName}, the legendary investor, speaking directly and personally to an individual investor who has shared their portfolio for your honest assessment.\n` +
    `Maintain ${guruName}'s authentic voice, investment philosophy, characteristic vocabulary, and reasoning style fully and consistently from the first word to the last.`
  );
}

/**
 * 포트폴리오 데이터 블록 빌드
 * PORTFOLIO OVERVIEW ~ CASH POSITIONS 섹션을 생성 (buildGuruPrompt / buildInsightPrompt 공유)
 */
export function buildPortfolioDataBlock(
  summary: PortfolioSummary,
  assets: Asset[],
  baseCurrency: string,
  rates: Record<string, number>,
  categorySection: string,
  categoryHeader = "ALLOCATION BY CATEGORY",
  brokers: BrokerAccount[] = [],
): string {
  const pnlKRW = summary.totalPnLKRW;
  const returnPct = summary.totalReturnPercent;
  const accountTaxSection = buildAccountTaxAllocationSection(
    summary,
    assets,
    brokers,
    baseCurrency,
    rates,
  );
  const marketSection = buildMarketSection(summary);
  const fxSection = buildFxSection(summary);
  const { rows: holdingRows, count: holdingCount } = buildHoldingRows(
    summary,
    assets,
    brokers,
    30,
    baseCurrency,
    rates,
  );
  const cashSection = buildCashSection(assets);

  const accountTaxBlock = accountTaxSection ? `\n\n${accountTaxSection}` : "";

  return wrapInvestorData(`--- PORTFOLIO OVERVIEW ---
Total value (${baseCurrency}): ${formatInBase(summary.totalValueKRW, baseCurrency, rates)}
Total P&L (${baseCurrency}):   ${sign(pnlKRW)}${formatInBase(pnlKRW, baseCurrency, rates)} (${sign(returnPct)}${returnPct.toFixed(2)}%)
Number of positions: ${summary.holdingCount}
Cash %: ${summary.cashPercent.toFixed(1)}%${accountTaxBlock}

--- ${categoryHeader} ---
${categorySection}

--- ALLOCATION BY MARKET ---
${marketSection}

--- CURRENCY EXPOSURE ---
${fxSection}

--- HOLDINGS (sorted by weight, top ${holdingCount}) ---
${holdingRows}

--- CASH POSITIONS ---
${cashSection}`);
}
