import type { Market } from "@/types";

export type AccountTypeCategory = "tax_free" | "pension" | "taxable" | "other";

export interface AccountTypeOption {
  value: string;
  label: string;
  category: AccountTypeCategory;
}

export interface AccountTypeClassification {
  category: AccountTypeCategory;
  labelEn: string;
  categoryTag: string;
  badgeStyle: string;
}

const BADGE_STYLES = {
  tax_free: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  pension: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
  special_amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  taxable: "border-zinc-700 bg-zinc-800/60 text-zinc-300",
  unassigned: "border-zinc-700 bg-zinc-800/60 text-zinc-400",
} as const;

export const ACCOUNT_TYPES_BY_COUNTRY: Record<Market, AccountTypeOption[]> = {
  JP: [
    { value: "NISA (성장)", label: "NISA (성장투자 / 成長投資枠)", category: "tax_free" },
    { value: "NISA (적립)", label: "NISA (적립투자 / つみたて投資枠)", category: "tax_free" },
    { value: "特定", label: "特定 (원천징수 과세 / 特定口座)", category: "taxable" },
    { value: "一般", label: "一般 (일반과세 / 一般口座)", category: "taxable" },
    { value: "iDeCo", label: "iDeCo (개인형 확정기여연금)", category: "pension" },
    { value: "法人口座", label: "法人口座 (법인계좌)", category: "other" },
  ],
  KR: [
    { value: "일반위탁", label: "일반위탁 (종합매매 / 주식계좌)", category: "taxable" },
    { value: "ISA", label: "ISA (개인종합자산관리계좌)", category: "tax_free" },
    { value: "연금저축", label: "연금저축 (연금저축펀드/신탁)", category: "pension" },
    { value: "IRP", label: "IRP (개인형 퇴직연금)", category: "pension" },
    { value: "CMA", label: "CMA (수시입출금 / 자산관리)", category: "other" },
    { value: "해외주식비과세", label: "해외주식 비과세 (전용펀드)", category: "tax_free" },
  ],
  US: [
    { value: "Taxable", label: "Taxable (Standard Brokerage)", category: "taxable" },
    { value: "Roth IRA", label: "Roth IRA (Tax-Free Retirement)", category: "tax_free" },
    { value: "Traditional IRA", label: "Traditional IRA (Tax-Deferred)", category: "pension" },
    { value: "401(k)", label: "401(k) / Solo 401(k) (Employer Pension)", category: "pension" },
    { value: "HSA", label: "HSA (Health Savings Account)", category: "tax_free" },
  ],
  EU: [
    { value: "Standard Depot", label: "Standard Depot (Wertpapierdepot)", category: "taxable" },
    { value: "Sparplan", label: "Sparplan (Wertpapiersparplan)", category: "taxable" },
    { value: "Riester / Rürup", label: "Riester / Rürup (Altersvorsorge)", category: "pension" },
    { value: "PEA / ISA", label: "PEA / ISA (Tax-Advantaged Share Account)", category: "tax_free" },
  ],
  OTHER: [
    { value: "Taxable", label: "Taxable / General Brokerage", category: "taxable" },
    { value: "Tax-Advantaged", label: "Tax-Advantaged / Tax-Free", category: "tax_free" },
    { value: "Pension", label: "Pension / Retirement", category: "pension" },
    { value: "Crypto Wallet", label: "Crypto Wallet / Exchange", category: "other" },
    { value: "Bank Deposit", label: "Bank Deposit / Savings", category: "other" },
  ],
};

interface AccountClassificationRule {
  match: (raw: string, lower: string) => boolean;
  labelEn: string | ((raw: string) => string);
  category: AccountTypeCategory;
  categoryTag: string;
  badgeStyle: string;
}

const ACCOUNT_CLASSIFICATION_RULES: AccountClassificationRule[] = [
  // 1. Tax-Free / 비과세 (NISA, PEA, ISA, Roth IRA, HSA 등)
  {
    match: (raw, lower) =>
      raw.includes("NISA (성장)") ||
      (lower.includes("nisa") &&
        (lower.includes("성장") || lower.includes("growth") || raw.includes("成長"))),
    labelEn: "NISA Growth",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (raw, lower) =>
      raw.includes("NISA (적립)") ||
      lower.includes("tsumitate") ||
      (lower.includes("nisa") &&
        (lower.includes("적립") ||
          lower.includes("accumulation") ||
          raw.includes("つみたて"))),
    labelEn: "NISA Accumulation",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (_raw, lower) => /\bnisa\b/i.test(lower),
    labelEn: "NISA",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    // PEA / ISA 프리셋이 단순 ISA 규칙에 가려지지 않도록 상위에 배치
    match: (_raw, lower) => /\bpea\b/i.test(lower),
    labelEn: "PEA / Tax-Advantaged Share",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (raw, lower) => /\bisa\b/i.test(lower) || raw.includes("ISA"),
    labelEn: "ISA",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (_raw, lower) => /\broth\b/i.test(lower),
    labelEn: "Roth IRA",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (_raw, lower) => /\bhsa\b/i.test(lower),
    labelEn: "HSA",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },
  {
    match: (raw, lower) =>
      raw.includes("비과세") ||
      lower.includes("tax-free") ||
      lower.includes("tax-advantaged"),
    labelEn: "Tax-Free Account",
    category: "tax_free",
    categoryTag: "[Tax-Free]",
    badgeStyle: BADGE_STYLES.tax_free,
  },

  // 2. Pension / 과세이연 연금 (연금저축, IRP, iDeCo, 401k, Traditional IRA, Riester, Rürup 등)
  {
    match: (raw, lower) => raw.includes("연금저축") || lower.includes("pension savings"),
    labelEn: "Pension Savings",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (raw, lower) => /\birp\b/i.test(lower) || raw.includes("IRP"),
    labelEn: "IRP Retirement",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (raw, lower) => /\bideco\b/i.test(lower) || raw.includes("iDeCo"),
    labelEn: "iDeCo Pension",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (_raw, lower) => /\b401\b|\b401\(k\)/i.test(lower),
    labelEn: "401(k) Pension",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (_raw, lower) => lower.includes("traditional ira"),
    labelEn: "Traditional IRA",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (_raw, lower) =>
      lower.includes("riester") || lower.includes("rürup") || lower.includes("rurup"),
    labelEn: "Riester/Rürup Pension",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },
  {
    match: (raw, lower) =>
      raw.includes("연금") ||
      lower.includes("pension") ||
      lower.includes("retirement") ||
      /\bira\b/i.test(lower),
    labelEn: "Retirement Pension",
    category: "pension",
    categoryTag: "[Tax-Deferred Pension]",
    badgeStyle: BADGE_STYLES.pension,
  },

  // 3. Taxable / 일반 과세 (일반위탁, 특정, 일반, Standard Depot, Sparplan 등)
  {
    match: (raw, lower) =>
      raw.includes("特定") || raw.includes("특정") || lower.includes("tokutei"),
    labelEn: "Specific/Withholding Tax",
    category: "taxable",
    categoryTag: "[Taxable]",
    badgeStyle: BADGE_STYLES.taxable,
  },
  {
    match: (raw, lower) => raw.includes("일반위탁") || lower.includes("standard brokerage"),
    labelEn: "Standard Brokerage",
    category: "taxable",
    categoryTag: "[Taxable]",
    badgeStyle: BADGE_STYLES.taxable,
  },
  {
    match: (raw, lower) =>
      raw.includes("一般") || raw.includes("일반") || lower.includes("general taxable"),
    labelEn: "General Taxable",
    category: "taxable",
    categoryTag: "[Taxable]",
    badgeStyle: BADGE_STYLES.taxable,
  },
  {
    match: (_raw, lower) => lower.includes("sparplan"),
    labelEn: "Savings Plan (Sparplan)",
    category: "taxable",
    categoryTag: "[Taxable]",
    badgeStyle: BADGE_STYLES.taxable,
  },
  {
    match: (_raw, lower) => /\bdepot\b/i.test(lower) || /\btaxable\b/i.test(lower),
    labelEn: "Taxable Depot",
    category: "taxable",
    categoryTag: "[Taxable]",
    badgeStyle: BADGE_STYLES.taxable,
  },

  // 4. Other / Special (CMA, 법인, Crypto Wallet)
  {
    match: (raw, lower) => /\bcma\b/i.test(lower) || raw.includes("CMA"),
    labelEn: "CMA Cash Management",
    category: "other",
    categoryTag: "[Other]",
    badgeStyle: BADGE_STYLES.special_amber,
  },
  {
    match: (raw, lower) =>
      raw.includes("법인") || raw.includes("法人") || lower.includes("corporate"),
    labelEn: "Corporate Account",
    category: "other",
    categoryTag: "[Corporate]",
    badgeStyle: BADGE_STYLES.special_amber,
  },
  {
    match: (raw, lower) =>
      lower.includes("crypto") || lower.includes("wallet") || raw.includes("코인"),
    labelEn: "Crypto Wallet",
    category: "other",
    categoryTag: "[Crypto]",
    badgeStyle: BADGE_STYLES.special_amber,
  },
];

/**
 * 계좌 유형 문자열의 단일 진실 공급원(SSoT) 분류기.
 * UI 배지 스타일과 AI 프롬프트 세무 래퍼 태그 모두 이 함수를 사용합니다.
 */
export function classifyAccountType(
  accountType?: string,
): AccountTypeClassification {
  if (!accountType) {
    return {
      labelEn: "Unassigned",
      category: "other",
      categoryTag: "[Other]",
      badgeStyle: BADGE_STYLES.unassigned,
    };
  }

  const lower = accountType.toLowerCase();
  for (const rule of ACCOUNT_CLASSIFICATION_RULES) {
    if (rule.match(accountType, lower)) {
      return {
        labelEn:
          typeof rule.labelEn === "function" ? rule.labelEn(accountType) : rule.labelEn,
        category: rule.category,
        categoryTag: rule.categoryTag,
        badgeStyle: rule.badgeStyle,
      };
    }
  }

  return {
    labelEn: accountType,
    category: "other",
    categoryTag: "[Other]",
    badgeStyle: BADGE_STYLES.taxable,
  };
}

/**
 * 계좌 유형 문자열을 분석하여 시각적 배지 컬러 클래스 반환
 */
export function getAccountTypeBadgeStyle(accountType?: string): string {
  return classifyAccountType(accountType).badgeStyle;
}
