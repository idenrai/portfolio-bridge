import { describe, it, expect } from "vitest";
import { matchGurus } from "@/utils/guruMatcher";
import { GURU_METADATA, GURU_SHORT_FIRMS, stripParenthetical } from "@/utils/guruMetadata";
import { GURU_PROFILES, getGuruDetails } from "@/utils/gurus";
import { en } from "@/i18n";

describe("guruMatcher", () => {
  it("covers all 24 historical gurus in GURU_METADATA", () => {
    expect(GURU_PROFILES.length).toBe(24);
    for (const guru of GURU_PROFILES) {
      const meta = GURU_METADATA[guru.id];
      expect(meta).toBeDefined();
      expect(["active", "retired", "historical"]).toContain(meta.status);
      expect(meta.category).toBeDefined();
      expect(meta.risk).toBeDefined();
      expect(meta.horizon).toBeDefined();
      expect(meta.tone).toBeDefined();
      const details = getGuruDetails(guru.id);
      expect(details).not.toBeNull();
      expect(en[details!.philosophyKey as keyof typeof en]).toBeDefined();
      expect(GURU_SHORT_FIRMS[guru.id]).toBeTruthy();
      expect(GURU_SHORT_FIRMS[guru.id].length).toBeLessThanOrEqual(16);
    }
    expect(GURU_SHORT_FIRMS.custom).toBeTruthy();
    expect(GURU_SHORT_FIRMS.custom.length).toBeLessThanOrEqual(16);
  });

  it("strips both half-width and full-width parenthetical suffixes via stripParenthetical", () => {
    expect(stripParenthetical("Berkshire Hathaway (Chairman Emeritus, hist.)")).toBe("Berkshire Hathaway");
    expect(stripParenthetical("オールウェザー戦略（景気サイクル分散）")).toBe("オールウェザー戦略");
    expect(stripParenthetical("  Fidelity Investments  ")).toBe("Fidelity Investments");
  });

  it("marks deceased gurus as historical with hist. firm attribution and Burry as closed/retired", () => {
    const historicalIds = [
      "buffett",
      "munger",
      "graham",
      "templeton",
      "oneil",
      "bogle",
      "swensen",
    ] as const;

    for (const id of historicalIds) {
      expect(GURU_METADATA[id].status).toBe("historical");
      const profile = GURU_PROFILES.find((g) => g.id === id);
      expect(profile?.firm.toLowerCase()).toContain("hist.");
    }

    expect(GURU_METADATA.burry.status).toBe("retired");
    const burry = GURU_PROFILES.find((g) => g.id === "burry");
    expect(burry?.firm.toLowerCase()).toContain("closed");

    const customDetails = getGuruDetails("custom", {
      isConfigured: true,
      name: "My AI",
      avatarIcon: "terminal",
      riskTolerance: "balanced",
      strategy: "deep_value",
      tone: "direct_unfiltered",
    });
    expect(customDetails?.metadata).toBe(GURU_METADATA.custom);
  });

  it("recommends Warren Buffett or Benjamin Graham for conservative value investors seeking warm mentorship", () => {
    const results = matchGurus({
      risk: "conservative",
      strategy: "value",
      tone: "mentor",
    });

    expect(results.length).toBeGreaterThan(0);
    const topMatch = results[0];
    // Buffett is conservative + value + mentor -> should score 45 + 30 + 25 = 100 -> 98 max
    expect(topMatch.guru.id).toBe("buffett");
    expect(topMatch.score).toBe(98);
    expect(topMatch.matchReasonKey).toBe("guru_match_reason_buffett");
  });

  it("recommends Ray Dalio or John Bogle for passive/all-weather asset allocation", () => {
    const results = matchGurus({
      risk: "balanced",
      strategy: "passive",
      tone: "academic",
    });

    expect(results.length).toBeGreaterThan(0);
    const topMatch = results[0];
    expect(["dalio", "swensen", "bogle"]).toContain(topMatch.guru.id);
  });

  it("recommends Cathie Wood or William O'Neil for aggressive growth investors", () => {
    const results = matchGurus({
      risk: "aggressive",
      strategy: "growth",
      tone: "mentor",
    });

    expect(results.length).toBeGreaterThan(0);
    const topGuruIds = results.slice(0, 3).map((r) => r.guru.id);
    expect(topGuruIds).toContain("wood");
  });

  it("recommends Nassim Taleb or Michael Burry for hedging and contrarian strategies", () => {
    const results = matchGurus({
      risk: "conservative",
      strategy: "hedge",
      tone: "blunt",
    });

    expect(results.length).toBeGreaterThan(0);
    const topMatch = results[0];
    expect(topMatch.guru.id).toBe("taleb");
    expect(topMatch.score).toBe(98);
  });

  it("recommends Joel Greenblatt or Joseph Piotroski for quantitative value strategies", () => {
    const results = matchGurus({
      risk: "balanced",
      strategy: "quant",
      tone: "academic",
    });

    expect(results.length).toBeGreaterThan(0);
    const topMatch = results[0];
    expect(topMatch.guru.id).toBe("greenblatt");
  });

  it("recommends Ken Griffin for balanced quant investors seeking trader discipline", () => {
    const results = matchGurus({
      risk: "balanced",
      strategy: "quant",
      tone: "trader",
    });

    expect(results.length).toBeGreaterThan(0);
    const topMatch = results[0];
    expect(topMatch.guru.id).toBe("griffin");
    expect(topMatch.score).toBe(98);
    expect(topMatch.matchReasonKey).toBe("guru_match_reason_griffin");
  });
});
