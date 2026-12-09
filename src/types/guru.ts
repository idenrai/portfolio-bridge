export type CustomGuruRisk = "conservative" | "balanced" | "aggressive";
export type CustomGuruStrategy =
  | "dividend_cashflow"
  | "tech_growth"
  | "deep_value"
  | "all_weather"
  | "quant_momentum";
export type CustomGuruTone =
  | "direct_unfiltered"
  | "supportive_mentor"
  | "analytical_quant";

export type GuruPromptMode = "full" | "followup";

export interface CustomGuruConfig {
  name: string;
  avatarIcon: string;
  riskTolerance: CustomGuruRisk;
  strategy: CustomGuruStrategy;
  tone: CustomGuruTone;
  customPhilosophy?: string;
  isConfigured: boolean;
}

/** 구루 세션 스냅샷: 첫 번째 프롬프트 생성 시점의 포트폴리오 상태 */
export interface GuruSessionSnapshot {
  guruId: string;
  /** 스냅샷 생성 날짜 (YYYY-MM-DD) */
  date: string;
  /** 누적 상담 차수 (1차 전체 분석 = 1, 팔로우업마다 +1) */
  reviewCount?: number;
  /** 스냅샷 갱신 시각 (ISO-8601) */
  updatedAt?: string;
  /** 1단계 되돌리기(Undo)용 직전 스냅샷 */
  previousSnapshot?: Omit<GuruSessionSnapshot, "previousSnapshot">;
  totalValueKRW: number;
  totalCostKRW: number;
  totalPnLKRW: number;
  totalReturnPercent: number;
  holdingCount: number;
  cashPercent: number;
  categoryAllocation: { category: string; percent: number }[];
  marketAllocation: { market: string; percent: number }[];
  currencyAllocation: { currency: string; percent: number }[];
  holdings: {
    id: string;
    ticker?: string;
    name: string;
    currency: string;
    quantity: number;
    avgBuyPrice: number;
    weightPercent: number;
    returnPercent: number;
    category: string | null;
  }[];
  baseCurrency: string;
  rates: Record<string, number>;
  /** (선택) 계좌별 개별 자산 스냅샷 (후속 프롬프트에서 계좌별 델타 추적용) */
  assets?: {
    id: string;
    ticker?: string;
    name: string;
    currency: string;
    quantity: number;
    avgBuyPrice: number;
    brokerId?: string;
  }[];
}
