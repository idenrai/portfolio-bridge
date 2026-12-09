import type {
  Asset,
  GuruProfile,
  PortfolioSummary,
  BrokerAccount,
  GuruSessionSnapshot,
  UserProfile,
  CustomGuruConfig,
} from "@/types";
import { DEFAULT_RATES } from "@/types";
import type { Lang } from "@/i18n";
import { LANG_NAMES } from "@/i18n";
import { GURU_FOLLOWUP_FOCUS } from "./guruFrameworks";
import {
  RISK_DESCRIPTIONS,
  STRATEGY_DESCRIPTIONS,
  TONE_DESCRIPTIONS,
} from "./customGuruDescriptions";
import {
  formatInBase,
  buildPersonaHeader,
  sign,
} from "./promptHelpers";
import {
  DATA_BOUNDARY_CONSTRAINT,
  NO_DISCLAIMER_DIRECTIVE,
  buildAddressLine,
  buildWebSearchDirective,
  sanitizePromptField,
  wrapInvestorData,
} from "./promptSections";
import { computePortfolioDelta } from "./portfolioDelta";

/**
 * 이전 채팅(첫 번째 프롬프트)에 이어, 포트폴리오의 변동 사항만을 담은
 * 두 번째 프롬프트를 생성합니다.
 */
export function buildGuruFollowUpPrompt(
  guru: GuruProfile,
  prev: GuruSessionSnapshot,
  current: PortfolioSummary,
  lang: Lang = "ko",
  baseCurrency: string = "KRW",
  rates: Record<string, number> = DEFAULT_RATES,
  profile?: Partial<UserProfile>,
  brokers: BrokerAccount[] = [],
  currentAssets: Asset[] = [],
  customConfig?: CustomGuruConfig,
): string {
  const isCustom = guru.id === "custom";
  const rawName = isCustom && customConfig?.name ? customConfig.name : guru.name;
  const guruName = sanitizePromptField(rawName) || guru.name;

  const {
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
  } = computePortfolioDelta(
    prev,
    current,
    guru.idealAllocation,
    brokers,
    currentAssets,
  );

  const fmt = (n: number) => formatInBase(n, baseCurrency, rates);
  const today = new Date().toLocaleDateString("en-CA");
  const prevTurn = prev.reviewCount ?? 1;
  const currentTurn = prevTurn + 1;

  const anchorHoldings = [...current.holdings]
    .filter((h) => h.type !== "cash")
    .sort((a, b) => b.valueKRW - a.valueKRW)
    .slice(0, 10)
    .map((h) => {
      const safeName = sanitizePromptField(h.name, 80);
      const safeTicker = h.ticker ? ` [${sanitizePromptField(h.ticker, 30)}]` : "";
      return `  - ${safeName}${safeTicker}: ${h.weightPercent.toFixed(1)}% weight | ${sign(h.returnPercent)}${h.returnPercent.toFixed(1)}% return`;
    })
    .join("\n");

  const addressLine = buildAddressLine(
    profile?.nickname,
    `Maintain ${guruName}'s characteristic voice and reasoning style.`,
  );

  const tradeSummaryNotice =
    activeTradesCount > 0
      ? `Active trades detected: ${activeTradesCount} transaction(s) occurred since last review.`
      : "No active trades detected since last review. All shifts reflect passive market price movements only.";

  const directionalGuidance =
    activeTradesCount > 0
      ? `Focus especially on whether the ${activeTradesCount} intentional trade(s) improved risk-adjusted return and discipline.`
      : "Even without active trades, determine if passive market drift has significantly skewed asset allocation away from your ideal model, requiring rebalancing.";

  const safeCustomPhilosophy = customConfig?.customPhilosophy
    ? sanitizePromptField(customConfig.customPhilosophy)
    : "";
  const customPhilosophySection = safeCustomPhilosophy
    ? `\n\n--- INVESTOR CUSTOM PHILOSOPHY ---\n${wrapInvestorData(`Personal Guiding Philosophy: "${safeCustomPhilosophy}"`)}`
    : "";

  const communicationStyle =
    isCustom && customConfig
      ? `Risk Profile: ${RISK_DESCRIPTIONS[customConfig.riskTolerance] ?? RISK_DESCRIPTIONS.balanced}
Strategy Focus: ${STRATEGY_DESCRIPTIONS[customConfig.strategy] ?? STRATEGY_DESCRIPTIONS.all_weather}
Coaching Tone: ${TONE_DESCRIPTIONS[customConfig.tone] ?? TONE_DESCRIPTIONS.supportive_mentor}${customPhilosophySection}`
      : guru.style;

  const specificInquiries = isCustom
    ? `--- YOUR SPECIFIC FOLLOW-UP INQUIRIES ---
1. Evaluate whether the portfolio changes strictly adhere to your defined strategy (${customConfig?.strategy ?? "custom strategy"}) and risk profile
2. Review whether intentional trades improved risk-adjusted alignment or increased unwanted speculative exposure
3. Check if position rebalancing correctly honors tax wrappers and target allocations`
    : GURU_FOLLOWUP_FOCUS[guru.id]
      ? `--- YOUR SPECIFIC FOLLOW-UP INQUIRIES ---\nBefore concluding, address these questions:\n${GURU_FOLLOWUP_FOCUS[guru.id]}`
      : `--- YOUR SPECIFIC FOLLOW-UP INQUIRIES ---
1. Whether the changes are moving in the right direction based on your principles
2. Your reaction to the new positions added and positions removed
3. Whether the rebalancing moves were wise or misguided
4. Any specific concerns or approvals about the shifts you observe`;

  return `${buildPersonaHeader(guruName)}

--- YOUR COMMUNICATION STYLE ---
${communicationStyle}

--- CONTEXT ---
Today's date: ${today}
This is follow-up check-in #${currentTurn}. Your previous assessment (check-in #${prevTurn}) was on ${prev.date}.
The data below covers ONLY incremental changes since check-in #${prevTurn} (${prev.date}). Do NOT re-litigate earlier trades already addressed in prior turns.
Items tagged with [TRADE DETECTED] represent active rebalancing or buying/selling by the investor.
Items tagged with [PRICE DRIFT ONLY] represent passive market price movements with no changes in share quantity.

--- YOUR TASK ---
Evaluate the changes from YOUR perspective as ${guruName}. This is a focused check-in, not a full portfolio review.
1. [Distinguish Trades vs Drift]: Distinguish clearly between intentional investor trades and passive market price drifts.
2. [Tax-Efficient Asset Location]: If account changes are listed, evaluate whether transactions in specific account wrappers (Tax-Free [Tax-Free] vs Tax-Deferred [Tax-Deferred Pension] vs Taxable [Taxable]) were optimal.
3. [Position Verdicts]: Provide clear actionable verdicts (BUY MORE / HOLD / TRIM / EXIT) on the newly added and significantly changed holdings.
4. [Directional Verdict]: Deliver a firm, unequivocal judgment on whether the portfolio's overall health and alignment with your principles has IMPROVED, DETERIORATED, or remained NEUTRAL. (${directionalGuidance})

${specificInquiries}

--- PORTFOLIO PERFORMANCE SINCE CHECK-IN #${prevTurn} (${prev.date}) ---
${wrapInvestorData(`Portfolio value change (${baseCurrency}): ${sign(valueDelta)}${fmt(valueDelta)} (${sign(valueDeltaPct)}${valueDeltaPct.toFixed(2)}%)
P&L change (${baseCurrency}): ${sign(pnlDelta)}${fmt(pnlDelta)}
Return rate: ${sign(prev.totalReturnPercent)}${prev.totalReturnPercent.toFixed(2)}% → ${sign(current.totalReturnPercent)}${current.totalReturnPercent.toFixed(2)}% (${sign(returnDelta)}${returnDelta.toFixed(2)}pp)
Positions: ${prev.holdingCount} → ${current.holdingCount}
Cash %: ${prev.cashPercent.toFixed(1)}% → ${current.cashPercent.toFixed(1)}% (${sign(cashDiff)}${cashDiff.toFixed(1)}%p)

--- CURRENT PORTFOLIO ANCHOR (AS OF ${today}) ---
Total Value (${baseCurrency}): ${fmt(current.totalValueKRW)} (Cost Basis: ${fmt(current.totalCostKRW)})
Overall Return: ${sign(current.totalReturnPercent)}${current.totalReturnPercent.toFixed(2)}% | Positions: ${current.holdingCount} | Cash: ${current.cashPercent.toFixed(1)}%
Top Holdings Snapshot:
${anchorHoldings || "  (cash only)"}

--- YOUR IDEAL ALLOCATION vs. CURRENT ---
${idealAllocSection}

--- NEW POSITIONS ADDED ---
${newHoldings.length > 0 ? newHoldings.join("\n") : "  (none)"}

--- POSITIONS REMOVED ---
${removedHoldings.length > 0 ? removedHoldings.join("\n") : "  (none)"}

--- POSITION CHANGES (Trades or ≥0.5%p weight / ≥2pp return drift) ---
[Summary: ${tradeSummaryNotice}]
${changedWeights.length > 0 ? changedWeights.join("\n") : "  (none)"}

--- CATEGORY ALLOCATION SHIFTS (≥0.5%p) ---
${categorySection}

--- MARKET ALLOCATION SHIFTS (≥0.5%p) ---
${marketSection}`)}

--- RECOMMENDED OUTPUT FORMAT ---
Please structure your response into the following clear sections:
### 1. Overall Verdict: [IMPROVED / DETERIORATED / NEUTRAL]
A brief executive assessment of the portfolio's direction since ${prev.date}.

### 2. Critique of Active Trades & Market Drift
Evaluate the intentional trades ([TRADE DETECTED]) vs market price movements ([PRICE DRIFT ONLY]). Include account wrapper comments if applicable.

### 3. Verdict on New & Modified Positions
Specific verdicts (BUY MORE / HOLD / TRIM / EXIT) and reasoning for key changes.

### 4. Next Priority Rebalancing Step
The single most urgent action the investor should take next according to your philosophy.

--- RESPONSE CONSTRAINTS ---
- Language: respond entirely in ${LANG_NAMES[lang]}
- Scope: focus exclusively on the changes listed above; your general investment philosophy and a full portfolio re-review are out of scope for this check-in
- Voice: Speak with direct confidence; ${NO_DISCLAIMER_DIRECTIVE}.
- ${DATA_BOUNDARY_CONSTRAINT}
- ${buildWebSearchDirective(today, "followup")}
- Edge Cases: If the user sold everything to cash, or moved >80% into a single asset, strongly address this extreme move first.
- ${addressLine}`;
}
