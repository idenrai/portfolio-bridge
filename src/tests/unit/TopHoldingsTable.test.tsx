// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TopHoldingsTable } from "@/components/dashboard/TopHoldingsTable";
import type { PortfolioSummary } from "@/types";

const summary: PortfolioSummary = {
  totalValueKRW: 10_000_000,
  totalCostKRW: 8_000_000,
  totalPnLKRW: 2_000_000,
  totalReturnPercent: 25,
  holdingCount: 1,
  assetTypeCount: 1,
  cashPercent: 0,
  currencyExposure: [],
  categoryAllocation: [],
  marketAllocation: [],
  currencyAllocation: [],
  holdings: [
    {
      id: "h1",
      name: "Vanguard S&P 500",
      ticker: "VOO",
      type: "etf",
      market: "US",
      currency: "KRW",
      quantity: 100,
      avgBuyPrice: 80_000,
      currentPrice: 100_000,
      category: "index",
      valueKRW: 10_000_000,
      costKRW: 8_000_000,
      pnlKRW: 2_000_000,
      returnPercent: 25,
      weightPercent: 100,
    },
  ],
  currencyScenarios: [],
  insights: [],
};

describe("TopHoldingsTable mobile list", () => {
  it("renders min-h-11 sort buttons and reveals P&L monetary amount in mobile list when sorted by P&L", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <TopHoldingsTable summary={summary} />
      </QueryClientProvider>,
    );

    const pnlSortBtn = screen.getAllByRole("button", { name: /^P&L$|^손익$/i })[0];
    expect(pnlSortBtn.className).toContain("min-h-11");

    fireEvent.click(pnlSortBtn);
    // 모바일 리스트(sm:hidden) 내부에서도 P&L 금액(₩2,000,000)이 표시되는지 확인
    const listItem = screen.getAllByText("Vanguard S&P 500")[0].closest("li");
    expect(listItem?.textContent).toMatch(/2,000,000/);
  });
});
