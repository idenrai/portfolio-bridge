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
});
