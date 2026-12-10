// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AssetMobileCard } from "@/components/assets/AssetMobileCard";
import type { PortfolioAsset } from "@/types";

const sampleAsset: PortfolioAsset = {
  id: "a1",
  name: "Apple Inc.",
  ticker: "AAPL",
  type: "stock",
  market: "US",
  currency: "USD",
  quantity: 10,
  avgBuyPrice: 150,
  currentPrice: 200,
  categories: ["growth"],
  visibility: "all",
  brokerId: "b1",
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
};

describe("AssetMobileCard", () => {
  it("renders readable market badge (>= text-xs-plus), min-h-11 inline selects, and accessible edit/delete buttons", () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <AssetMobileCard
        asset={sampleAsset}
        categoryOptions={[["growth", "Growth"]]}
        brokerAccounts={[
          {
            id: "b1",
            country: "KR",
            broker: "Toss Securities",
            accountType: "general",
            nickname: "Toss",
          },
        ]}
        hasBrokers={true}
        onEdit={onEdit}
        onDelete={onDelete}
        onCategoryChange={vi.fn()}
        onBrokerChange={vi.fn()}
        onVisibilityChange={vi.fn()}
      />,
    );

    const marketBadge = screen.getByText("US");
    expect(marketBadge.className).toContain("text-xs-plus");
    expect(marketBadge.className).not.toContain("text-2xs");

    const comboboxes = screen.getAllByRole("combobox");
    expect(comboboxes).toHaveLength(3);
    comboboxes.forEach((cb) => {
      expect(cb.className).toContain("min-h-11");
    });

    const editBtn = screen.getByRole("button", { name: /Apple Inc\..*(Edit|수정)/i });
    const deleteBtn = screen.getByRole("button", { name: /Apple Inc\..*(Delete|삭제)/i });
    expect(deleteBtn).toBeTruthy();
    fireEvent.click(editBtn);
    expect(onEdit).toHaveBeenCalledWith(sampleAsset);
  });
});
