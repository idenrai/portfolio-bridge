import { useState, useMemo, useCallback } from "react";
import {
  GURU_PROFILES,
  GURU_METADATA,
  GURU_SHORT_FIRMS,
  GURU_STATUS_KEYS,
  GURU_TAG_KEYS,
  type GuruCategoryTag,
} from "@/utils";
import type { GuruProfile } from "@/types";
import {
  type CustomGuruConfig,
  type CustomGuruStrategy,
  CUSTOM_GURU_STRATEGY_KEYS,
} from "@/stores";
import type { Translations } from "@/i18n";

export const CUSTOM_STRATEGY_TO_CATEGORY: Record<CustomGuruStrategy, GuruCategoryTag> = {
  all_weather: "passive",
  dividend_cashflow: "value",
  tech_growth: "growth",
  deep_value: "value",
  quant_momentum: "quant",
};

export function useGuruFilter(
  t: Translations,
  customGuruConfig: CustomGuruConfig,
) {
  const [selectedCategory, setSelectedCategory] = useState<GuruCategoryTag | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  /** i18n 구루 이름 조회 */
  const guruName = useCallback(
    (guru: GuruProfile) =>
      guru.id === "custom"
        ? customGuruConfig.name || t.custom_guru_default_name
        : ((t[`guru_name_${guru.id}` as keyof typeof t] as string) ?? guru.name),
    [customGuruConfig.name, t],
  );

  // 카테고리 및 검색어 기반 구루 필터링
  const filteredGurus = useMemo(() => {
    return GURU_PROFILES.filter((guru) => {
      const meta = GURU_METADATA[guru.id];
      if (selectedCategory !== "all") {
        if (meta.category !== selectedCategory && meta.secondaryCategory !== selectedCategory) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const localizedName = guruName(guru).toLowerCase();
        const rawName = guru.name.toLowerCase();
        const firm = guru.firm.toLowerCase();
        const shortFirm = GURU_SHORT_FIRMS[guru.id].toLowerCase();
        const tagLabel = (t[GURU_TAG_KEYS[meta.category]] as string).toLowerCase();
        const secTagLabel = meta.secondaryCategory
          ? (t[GURU_TAG_KEYS[meta.secondaryCategory]] as string).toLowerCase()
          : "";
        const statusLabel = (t[GURU_STATUS_KEYS[meta.status]] as string).toLowerCase();
        const statusCode = meta.status === "historical" ? "hist" : meta.status === "retired" ? "ret" : "active";
        const quantLabel = meta.hasAnalyzer ? t.guru_badge_quant_title.toLowerCase() : "";
        const style = guru.style.toLowerCase();

        const matches =
          localizedName.includes(q) ||
          rawName.includes(q) ||
          firm.includes(q) ||
          shortFirm.includes(q) ||
          tagLabel.includes(q) ||
          secTagLabel.includes(q) ||
          statusLabel.includes(q) ||
          statusCode.includes(q) ||
          meta.status.toLowerCase().includes(q) ||
          (meta.hasAnalyzer && (q.includes("quant") || quantLabel.includes(q))) ||
          style.includes(q) ||
          meta.category.toLowerCase().includes(q) ||
          (meta.secondaryCategory?.toLowerCase().includes(q) ?? false);

        if (!matches) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, searchQuery, guruName, t]);

  const showCustomGuruCard = useMemo(() => {
    const customCategory = CUSTOM_STRATEGY_TO_CATEGORY[customGuruConfig.strategy] ?? "value";
    if (selectedCategory !== "all" && selectedCategory !== customCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const customName = (customGuruConfig.name || t.custom_guru_default_name).toLowerCase();
      const strategyKey = CUSTOM_GURU_STRATEGY_KEYS[customGuruConfig.strategy];
      const strategyLabel = (t[strategyKey] as string | undefined)?.toLowerCase() ?? "";

      const matches =
        customName.includes(q) ||
        strategyLabel.includes(q) ||
        GURU_SHORT_FIRMS.custom.toLowerCase().includes(q) ||
        customGuruConfig.strategy.toLowerCase().includes(q) ||
        customCategory.toLowerCase().includes(q) ||
        q.includes("ai") ||
        q.includes("커스텀") ||
        q.includes("custom");

      if (!matches) {
        return false;
      }
    }
    return true;
  }, [selectedCategory, searchQuery, customGuruConfig.name, customGuruConfig.strategy, t]);

  const totalCount = filteredGurus.length + (showCustomGuruCard ? 1 : 0);

  return {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredGurus,
    showCustomGuruCard,
    guruName,
    totalCount,
  };
}
