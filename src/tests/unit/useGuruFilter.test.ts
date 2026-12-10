import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useGuruFilter } from "@/hooks/useGuruFilter";
import { DEFAULT_CUSTOM_GURU } from "@/stores";
import { en } from "@/i18n";

describe("useGuruFilter", () => {
  it("matches gurus by GURU_SHORT_FIRMS short names (e.g., IBD, Berkshire)", () => {
    const { result } = renderHook(() => useGuruFilter(en, DEFAULT_CUSTOM_GURU));

    act(() => {
      result.current.setSearchQuery("IBD");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["oneil"]);

    act(() => {
      result.current.setSearchQuery("ibd");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["oneil"]);

    act(() => {
      result.current.setSearchQuery("Berkshire");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["buffett", "munger"]);
  });

  it("matches custom guru card by GURU_SHORT_FIRMS.custom label", () => {
    const { result } = renderHook(() => useGuruFilter(en, DEFAULT_CUSTOM_GURU));

    act(() => {
      result.current.setSearchQuery("Custom AI");
    });
    expect(result.current.showCustomGuruCard).toBe(true);
  });

  it("matches gurus by module analyzer codes and filters by onlyWithAnalyzer", () => {
    const { result } = renderHook(() => useGuruFilter(en, DEFAULT_CUSTOM_GURU));

    act(() => {
      result.current.setSearchQuery("F-SCORE");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["piotroski"]);

    act(() => {
      result.current.setSearchQuery("MKT IDX");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["buffett"]);

    act(() => {
      result.current.setSearchQuery("");
      result.current.setOnlyWithAnalyzer(true);
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual([
      "buffett",
      "lynch",
      "graham",
      "smith",
      "greenblatt",
      "piotroski",
      "oneil",
    ]);
    expect(result.current.showCustomGuruCard).toBe(false);
    expect(result.current.totalCount).toBe(7);

    // 번역된 분석기 도구명 검색
    act(() => {
      result.current.setOnlyWithAnalyzer(false);
      result.current.setSearchQuery("Buffett Indicator");
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual(["buffett"]);

    // 선택된 카테고리에 연동된 동적 분석기 수 및 복합 필터 검증
    act(() => {
      result.current.setSearchQuery("");
      result.current.setSelectedCategory("quant");
    });
    expect(result.current.analyzerCountInCategory).toBe(3);

    act(() => {
      result.current.setOnlyWithAnalyzer(true);
    });
    expect(result.current.filteredGurus.map((g) => g.id)).toEqual([
      "greenblatt",
      "piotroski",
      "oneil",
    ]);

    act(() => {
      result.current.setSelectedCategory("macro");
    });
    expect(result.current.analyzerCountInCategory).toBe(0);
    expect(result.current.filteredGurus).toEqual([]);
  });
});
