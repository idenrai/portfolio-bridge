import type { AssetFormData, BrokerAccount } from "@/types";
import type { PortfolioSnapshot } from "@/stores/useSnapshotStore";

export type SampleBrokerKey = "krIsa" | "usBroker" | "jpNisa";

export interface SampleAssetSeed extends AssetFormData {
  sampleBrokerKey?: SampleBrokerKey;
}

/**
 * 온보딩 데모용 샘플 증권사 계좌 (절세/일반 과세 래퍼 체험용)
 */
export const SAMPLE_BROKERS: Record<SampleBrokerKey, Omit<BrokerAccount, "id">> = {
  krIsa: {
    country: "KR",
    broker: "한국투자증권",
    accountType: "ISA",
    nickname: "ISA",
  },
  usBroker: {
    country: "US",
    broker: "토스증권",
    accountType: "Taxable",
    nickname: "해외주식",
  },
  jpNisa: {
    country: "JP",
    broker: "SBI証券",
    accountType: "NISA (성장)",
    nickname: "NISA",
  },
};

/**
 * 온보딩 데모용 현실적 글로벌 코어-새틀라이트 샘플 포트폴리오
 * (4개국 KR/US/JP/DE + 현금 3종 + 배당/채권/지수/성장/가치, 2026년 12월 기준 근사 시세)
 */
export const SAMPLE_ASSETS: SampleAssetSeed[] = [
  // ── 현금 (총 ~568만 원 / 약 6%) ──────────────────────────────────────────────
  {
    name: "KRW Cash",
    ticker: undefined,
    type: "cash",
    market: "KR",
    currency: "KRW",
    quantity: 3000000,
    avgBuyPrice: 1,
    currentPrice: 1,
    categories: ["cash"],
    sampleBrokerKey: "krIsa",
  },
  {
    name: "USD Cash",
    ticker: undefined,
    type: "cash",
    market: "US",
    currency: "USD",
    quantity: 1200,
    avgBuyPrice: 1,
    currentPrice: 1,
    categories: ["cash"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "JPY Cash",
    ticker: undefined,
    type: "cash",
    market: "JP",
    currency: "JPY",
    quantity: 120000,
    avgBuyPrice: 1,
    currentPrice: 1,
    categories: ["cash"],
    sampleBrokerKey: "jpNisa",
  },

  // ── 미국 주식/ETF (~$33,968 ≈ 4,518만 원) ───────────────────────────────────
  {
    name: "Vanguard S&P 500 ETF",
    ticker: "VOO",
    type: "etf",
    market: "US",
    currency: "USD",
    quantity: 18,
    avgBuyPrice: 590,
    currentPrice: 665,
    categories: ["index"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "Schwab U.S. Dividend Equity ETF",
    ticker: "SCHD",
    type: "etf",
    market: "US",
    currency: "USD",
    quantity: 280,
    avgBuyPrice: 32.5,
    currentPrice: 35.5,
    categories: ["dividend", "value"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "Apple Inc.",
    ticker: "AAPL",
    type: "stock",
    market: "US",
    currency: "USD",
    quantity: 16,
    avgBuyPrice: 295,
    currentPrice: 348,
    categories: ["growth"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "NVIDIA Corp.",
    ticker: "NVDA",
    type: "stock",
    market: "US",
    currency: "USD",
    quantity: 35,
    avgBuyPrice: 145,
    currentPrice: 131,
    categories: ["growth"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "Berkshire Hathaway B",
    ticker: "BRK-B",
    type: "stock",
    market: "US",
    currency: "USD",
    quantity: 8,
    avgBuyPrice: 510,
    currentPrice: 577,
    categories: ["value"],
    sampleBrokerKey: "usBroker",
  },
  {
    name: "Vanguard Total Bond ETF",
    ticker: "BND",
    type: "etf",
    market: "US",
    currency: "USD",
    quantity: 60,
    avgBuyPrice: 72.5,
    currentPrice: 70.9,
    categories: ["bond"],
    sampleBrokerKey: "usBroker",
  },

  // ── 한국 주식/ETF (~2,362만 원) ──────────────────────────────────────────────
  {
    name: "KODEX 200",
    ticker: "069500.KS",
    type: "etf",
    market: "KR",
    currency: "KRW",
    quantity: 80,
    avgBuyPrice: 74000,
    currentPrice: 82000,
    categories: ["index"],
    sampleBrokerKey: "krIsa",
  },
  {
    name: "삼성전자",
    ticker: "005930.KS",
    type: "stock",
    market: "KR",
    currency: "KRW",
    quantity: 40,
    avgBuyPrice: 165000,
    currentPrice: 186000,
    categories: ["value", "dividend"],
    sampleBrokerKey: "krIsa",
  },
  {
    name: "SK하이닉스",
    ticker: "000660.KS",
    type: "stock",
    market: "KR",
    currency: "KRW",
    quantity: 5,
    avgBuyPrice: 1050000,
    currentPrice: 1270000,
    categories: ["growth"],
    sampleBrokerKey: "krIsa",
  },
  {
    name: "NAVER",
    ticker: "035420.KS",
    type: "stock",
    market: "KR",
    currency: "KRW",
    quantity: 20,
    avgBuyPrice: 188000,
    currentPrice: 163400,
    categories: ["growth"],
    sampleBrokerKey: "krIsa",
  },

  // ── 일본 주식/ETF (~¥1,775,700 ≈ 1,598만 원 / 1306.T 2026-04 분할가 반영) ──
  {
    name: "NEXT FUNDS TOPIX連動型ETF",
    ticker: "1306.T",
    type: "etf",
    market: "JP",
    currency: "JPY",
    quantity: 1200,
    avgBuyPrice: 370,
    currentPrice: 410,
    categories: ["index"],
    sampleBrokerKey: "jpNisa",
  },
  {
    name: "トヨタ自動車",
    ticker: "7203.T",
    type: "stock",
    market: "JP",
    currency: "JPY",
    quantity: 150,
    avgBuyPrice: 3150,
    currentPrice: 3418,
    categories: ["value", "dividend"],
    sampleBrokerKey: "jpNisa",
  },
  {
    name: "ソニーグループ",
    ticker: "6758.T",
    type: "stock",
    market: "JP",
    currency: "JPY",
    quantity: 100,
    avgBuyPrice: 3850,
    currentPrice: 4250,
    categories: ["growth"],
    sampleBrokerKey: "jpNisa",
  },
  {
    name: "日本電信電話",
    ticker: "9432.T",
    type: "stock",
    market: "JP",
    currency: "JPY",
    quantity: 2000,
    avgBuyPrice: 162,
    currentPrice: 173,
    categories: ["dividend"],
    sampleBrokerKey: "jpNisa",
  },

  // ── 유럽(독일) 주식 (€3,820 ≈ 546만 원) ──────────────────────────────────────
  {
    name: "SAP SE",
    ticker: "SAP.DE",
    type: "stock",
    market: "EU",
    currency: "EUR",
    quantity: 20,
    avgBuyPrice: 176,
    currentPrice: 191,
    categories: ["growth", "value"],
    sampleBrokerKey: "usBroker",
  },
];

/**
 * 온보딩 데모용 과거 90일 포트폴리오 스냅샷을 결정론적으로 생성합니다.
 * 마지막 포인트는 현재 총평가액·원가와 자연스럽게 이어집니다.
 */
export function generateSampleSnapshots(
  totalValueKRW: number,
  totalCostKRW: number,
  count = 24,
  baseDate = new Date(),
): PortfolioSnapshot[] {
  const safeCount = Math.max(2, count);
  const safeValue = Math.max(totalValueKRW, 1);
  const safeCost = Math.max(totalCostKRW, 1);
  const spanDays = 90;
  const snapshots: PortfolioSnapshot[] = [];

  for (let i = 0; i < safeCount; i++) {
    const progress = i / (safeCount - 1); // 0 → 1
    // 과거 90일 전부터 어제까지 분포 (오늘은 usePortfolioSnapshot이 실시간 기록)
    const daysAgo = Math.max(1, Math.round((1 - progress) * spanDays) + (i === safeCount - 1 ? 0 : 1));
    const d = new Date(baseDate);
    d.setDate(d.getDate() - daysAgo);
    const date = d.toLocaleDateString("en-CA");

    // 원금은 월 적립식으로 점진 증가 (88% → 100%)
    const costRatio = 0.88 + 0.12 * progress;
    // 평가액은 원금 대비 점진적 수익 확대 + 자연스러운 시장 파동
    const driftWave = Math.sin(progress * Math.PI * 3.2) * 0.018 * (1 - progress);
    const valueRatio = (0.85 + 0.15 * progress) + driftWave;

    snapshots.push({
      date,
      totalValueKRW: Math.round(safeValue * (i === safeCount - 1 ? 0.994 : valueRatio)),
      totalCostKRW: Math.round(safeCost * (i === safeCount - 1 ? 1 : costRatio)),
    });
  }

  // 날짜 중복 방지 및 오름차순 정렬
  const byDate = new Map<string, PortfolioSnapshot>();
  for (const snap of snapshots) {
    byDate.set(snap.date, snap);
  }
  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
}
