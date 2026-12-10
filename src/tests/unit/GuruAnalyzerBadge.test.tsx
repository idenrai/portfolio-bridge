// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GuruAnalyzerBadge } from "@/components/gurus/GuruAnalyzerBadge";
import { GURU_METADATA } from "@/utils";

describe("GuruAnalyzerBadge", () => {
  it("renders static span badge with module code and localized tooltip when onClick is omitted", () => {
    const buffettAnalyzer = GURU_METADATA.buffett.analyzer!;
    render(
      <GuruAnalyzerBadge
        analyzer={buffettAnalyzer}
        label="버핏 지수 계기판"
      />,
    );

    const badge = screen.getByTitle("버핏 지수 계기판");
    expect(badge.tagName).toBe("SPAN");
    expect(badge.textContent).toContain("MKT IDX");
  });

  it("renders interactive button badge with jump hint when onClick is provided", () => {
    const onClick = vi.fn();
    const piotroskiAnalyzer = GURU_METADATA.piotroski.analyzer!;
    render(
      <GuruAnalyzerBadge
        size="md"
        analyzer={piotroskiAnalyzer}
        label="F-Score 9점 채점기"
        jumpHint="클릭하여 전용 분석기로 이동"
        onClick={onClick}
      />,
    );

    const button = screen.getByRole("button", {
      name: "F-Score 9점 채점기 — 클릭하여 전용 분석기로 이동",
    });
    expect(button.textContent).toContain("F-SCORE");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
