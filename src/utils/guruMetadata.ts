import type { GuruId } from "@/types";
import type { Translations } from "@/i18n";

export type GuruCategoryTag =
  | "value"     // 가치투자
  | "growth"    // 성장·모멘텀
  | "passive"   // 자산배분·패시브
  | "quant"     // 퀀트·지표·공식
  | "macro"     // 글로벌 매크로·추세
  | "hedge";    // 역발상·헤지

export type GuruStatus = "active" | "retired" | "historical";

export const GURU_STATUS_KEYS: Record<GuruStatus, keyof Translations> = {
  active: "guru_status_active",
  retired: "guru_status_retired",
  historical: "guru_status_historical",
};

export const GURU_RISK_KEYS: Record<"conservative" | "balanced" | "aggressive", keyof Translations> = {
  conservative: "guru_risk_conservative",
  balanced: "guru_risk_balanced",
  aggressive: "guru_risk_aggressive",
};

export const GURU_HORIZON_KEYS: Record<"long_term" | "medium_term" | "tactical", keyof Translations> = {
  long_term: "guru_horizon_long_term",
  medium_term: "guru_horizon_medium_term",
  tactical: "guru_horizon_tactical",
};

export const GURU_TAG_KEYS: Record<GuruCategoryTag, keyof Translations> = {
  value: "guru_tag_value",
  growth: "guru_tag_growth",
  passive: "guru_tag_passive",
  quant: "guru_tag_quant",
  macro: "guru_tag_macro",
  hedge: "guru_tag_hedge",
};

export const GURU_SHORT_FIRMS: Record<GuruId, string> = {
  buffett: "Berkshire",
  munger: "Berkshire",
  lynch: "Fidelity",
  graham: "Graham",
  dalio: "Bridgewater",
  lilu: "Himalaya",
  ackman: "Pershing",
  burry: "Scion",
  fisher: "Fisher",
  cohen: "Point72",
  marks: "Oaktree",
  klarman: "Baupost",
  templeton: "Templeton",
  soros: "Soros Fund",
  wood: "ARK Invest",
  druckenmiller: "Duquesne",
  smith: "Fundsmith",
  greenblatt: "Gotham",
  piotroski: "Stanford",
  oneil: "IBD",
  bogle: "Vanguard",
  swensen: "Yale",
  taleb: "Universa",
  griffin: "Citadel",
  custom: "Custom AI",
};

/** 괄호(반각/전각) 이후 부가 설명·직함을 제거하고 앞부분만 반환 */
export function stripParenthetical(text: string): string {
  return text.split(/[（(]/)[0].trim();
}

export type StringTranslationKey = Exclude<
  {
    [K in keyof Translations]: Translations[K] extends string ? K : never;
  }[keyof Translations],
  undefined
>;

export interface GuruAnalyzerMeta {
  code: string;
  titleKey: StringTranslationKey;
}

export interface GuruMetadata {
  id: GuruId;
  status: GuruStatus;
  analyzer?: GuruAnalyzerMeta;
  category: GuruCategoryTag;
  secondaryCategory?: GuruCategoryTag;
  risk: "conservative" | "balanced" | "aggressive";
  horizon: "long_term" | "medium_term" | "tactical";
  tone: "mentor" | "blunt" | "academic" | "trader";
  tagKey: string;
}

export const GURU_METADATA: Record<GuruId, GuruMetadata> = {
  buffett: {
    id: "buffett",
    status: "historical",
    analyzer: { code: "MKT IDX", titleKey: "guru_tool_buffett" },
    category: "value",
    secondaryCategory: "passive",
    risk: "conservative",
    horizon: "long_term",
    tone: "mentor",
    tagKey: "guru_tag_value",
  },
  munger: {
    id: "munger",
    status: "historical",
    category: "value",
    secondaryCategory: "growth",
    risk: "balanced",
    horizon: "long_term",
    tone: "blunt",
    tagKey: "guru_tag_value",
  },
  lynch: {
    id: "lynch",
    status: "retired",
    analyzer: { code: "10X PEG", titleKey: "guru_tool_lynch" },
    category: "growth",
    secondaryCategory: "value",
    risk: "balanced",
    horizon: "medium_term",
    tone: "mentor",
    tagKey: "guru_tag_growth",
  },
  graham: {
    id: "graham",
    status: "historical",
    analyzer: { code: "DEF 6PT", titleKey: "guru_tool_graham" },
    category: "value",
    risk: "conservative",
    horizon: "medium_term",
    tone: "academic",
    tagKey: "guru_tag_value",
  },
  dalio: {
    id: "dalio",
    status: "retired",
    category: "passive",
    secondaryCategory: "macro",
    risk: "balanced",
    horizon: "long_term",
    tone: "academic",
    tagKey: "guru_tag_passive",
  },
  lilu: {
    id: "lilu",
    status: "active",
    category: "value",
    secondaryCategory: "growth",
    risk: "balanced",
    horizon: "long_term",
    tone: "mentor",
    tagKey: "guru_tag_value",
  },
  ackman: {
    id: "ackman",
    status: "active",
    category: "value",
    secondaryCategory: "hedge",
    risk: "aggressive",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_value",
  },
  burry: {
    id: "burry",
    status: "retired",
    category: "hedge",
    secondaryCategory: "value",
    risk: "aggressive",
    horizon: "tactical",
    tone: "blunt",
    tagKey: "guru_tag_hedge",
  },
  fisher: {
    id: "fisher",
    status: "active",
    category: "growth",
    risk: "balanced",
    horizon: "long_term",
    tone: "academic",
    tagKey: "guru_tag_growth",
  },
  cohen: {
    id: "cohen",
    status: "active",
    category: "macro",
    secondaryCategory: "growth",
    risk: "aggressive",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_macro",
  },
  marks: {
    id: "marks",
    status: "active",
    category: "value",
    secondaryCategory: "macro",
    risk: "conservative",
    horizon: "medium_term",
    tone: "academic",
    tagKey: "guru_tag_value",
  },
  klarman: {
    id: "klarman",
    status: "active",
    category: "value",
    secondaryCategory: "hedge",
    risk: "conservative",
    horizon: "medium_term",
    tone: "academic",
    tagKey: "guru_tag_value",
  },
  templeton: {
    id: "templeton",
    status: "historical",
    category: "value",
    secondaryCategory: "macro",
    risk: "balanced",
    horizon: "medium_term",
    tone: "mentor",
    tagKey: "guru_tag_value",
  },
  soros: {
    id: "soros",
    status: "retired",
    category: "macro",
    secondaryCategory: "hedge",
    risk: "aggressive",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_macro",
  },
  wood: {
    id: "wood",
    status: "active",
    category: "growth",
    risk: "aggressive",
    horizon: "tactical",
    tone: "mentor",
    tagKey: "guru_tag_growth",
  },
  druckenmiller: {
    id: "druckenmiller",
    status: "active",
    category: "macro",
    secondaryCategory: "growth",
    risk: "aggressive",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_macro",
  },
  smith: {
    id: "smith",
    status: "active",
    analyzer: { code: "ROCE", titleKey: "guru_tool_smith" },
    category: "value",
    secondaryCategory: "growth",
    risk: "balanced",
    horizon: "long_term",
    tone: "blunt",
    tagKey: "guru_tag_value",
  },
  greenblatt: {
    id: "greenblatt",
    status: "active",
    analyzer: { code: "MAGIC", titleKey: "guru_tool_greenblatt" },
    category: "quant",
    secondaryCategory: "value",
    risk: "balanced",
    horizon: "medium_term",
    tone: "academic",
    tagKey: "guru_tag_quant",
  },
  piotroski: {
    id: "piotroski",
    status: "active",
    analyzer: { code: "F-SCORE", titleKey: "guru_tool_piotroski" },
    category: "quant",
    secondaryCategory: "value",
    risk: "conservative",
    horizon: "medium_term",
    tone: "academic",
    tagKey: "guru_tag_quant",
  },
  oneil: {
    id: "oneil",
    status: "historical",
    analyzer: { code: "CANSLIM", titleKey: "guru_tool_oneil" },
    category: "growth",
    secondaryCategory: "quant",
    risk: "aggressive",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_growth",
  },
  bogle: {
    id: "bogle",
    status: "historical",
    category: "passive",
    risk: "conservative",
    horizon: "long_term",
    tone: "mentor",
    tagKey: "guru_tag_passive",
  },
  swensen: {
    id: "swensen",
    status: "historical",
    category: "passive",
    secondaryCategory: "macro",
    risk: "balanced",
    horizon: "long_term",
    tone: "academic",
    tagKey: "guru_tag_passive",
  },
  taleb: {
    id: "taleb",
    status: "active",
    category: "hedge",
    risk: "conservative",
    horizon: "long_term",
    tone: "blunt",
    tagKey: "guru_tag_hedge",
  },
  griffin: {
    id: "griffin",
    status: "active",
    category: "quant",
    secondaryCategory: "hedge",
    risk: "balanced",
    horizon: "tactical",
    tone: "trader",
    tagKey: "guru_tag_quant",
  },
  custom: {
    id: "custom",
    status: "active",
    category: "value",
    risk: "balanced",
    horizon: "medium_term",
    tone: "mentor",
    tagKey: "custom_guru_selector_badge",
  },
};

export const GURU_ANALYZER_COUNT = Object.values(GURU_METADATA).filter(
  (meta) => Boolean(meta.analyzer),
).length;
