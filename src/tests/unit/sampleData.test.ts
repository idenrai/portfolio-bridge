import { describe, it, expect } from "vitest";
import { ACCOUNT_TYPES_BY_COUNTRY } from "@/constants";
import {
  SAMPLE_ASSETS,
  SAMPLE_BROKERS,
  generateSampleSnapshots,
} from "@/utils/sampleData";

describe("sampleData", () => {
  it("covers KR, US, JP, and EU markets plus cash, dividend, and bond allocations without hardcoded memos", () => {
    const markets = new Set(SAMPLE_ASSETS.map((a) => a.market));
    expect(markets).toEqual(new Set(["KR", "US", "JP", "EU"]));

    const categories = new Set(SAMPLE_ASSETS.flatMap((a) => a.categories));
    expect(categories.has("cash")).toBe(true);
    expect(categories.has("dividend")).toBe(true);
    expect(categories.has("bond")).toBe(true);
    expect(categories.has("index")).toBe(true);
    expect(categories.has("growth")).toBe(true);
    expect(categories.has("value")).toBe(true);

    // 1306.T 2026-04 액면분할 반영 검증 (구 버전 2300엔이 아님)
    const topix = SAMPLE_ASSETS.find((a) => a.ticker === "1306.T");
    expect(topix).toBeDefined();
    expect(topix!.currentPrice).toBeLessThan(1000);

    // 다국어 오염 방지를 위해 한국어 하드코딩 메모 금지
    for (const asset of SAMPLE_ASSETS) {
      expect(asset.memo).toBeUndefined();
    }
  });

  it("provides sample brokerage accounts matching all sampleBrokerKey references and country presets", () => {
    const brokerKeys = new Set(Object.keys(SAMPLE_BROKERS));
    for (const asset of SAMPLE_ASSETS) {
      if (asset.sampleBrokerKey) {
        expect(brokerKeys.has(asset.sampleBrokerKey)).toBe(true);
      }
    }
    for (const broker of Object.values(SAMPLE_BROKERS)) {
      const presets = ACCOUNT_TYPES_BY_COUNTRY[broker.country].map((opt) => opt.value);
      expect(presets).toContain(broker.accountType);
    }
  });

  it("generates chronologically sorted 90-day portfolio snapshots", () => {
    const snaps = generateSampleSnapshots(
      90_000_000,
      82_000_000,
      24,
      new Date("2026-12-09T09:00:00Z"),
    );
    expect(snaps.length).toBeGreaterThanOrEqual(20);
    for (let i = 1; i < snaps.length; i++) {
      expect(snaps[i].date > snaps[i - 1].date).toBe(true);
    }
    for (const snap of snaps) {
      expect(snap.totalValueKRW).toBeGreaterThan(0);
      expect(snap.totalCostKRW).toBeGreaterThan(0);
    }
  });
});
