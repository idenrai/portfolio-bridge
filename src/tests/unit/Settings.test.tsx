// @vitest-environment jsdom
import { StrictMode } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SettingsPage } from "@/pages/Settings";

vi.mock("@/hooks/useExchangeRates", () => ({
  useExchangeRates: () => ({
    data: { KRW: 1, USD: 1330, JPY: 9.0, EUR: 1430 },
    isLoading: false,
    error: null,
  }),
}));

vi.mock("@/hooks/useDataRefresh", () => ({
  useDataRefresh: () => ({
    refreshAll: vi.fn(),
    isLoading: false,
    lastUpdated: null,
    error: null,
    isCached: false,
    updatedCount: 0,
    totalCount: 0,
    failedAssets: [],
  }),
}));

describe("SettingsPage", () => {
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  let scrolledIds: string[] = [];

  beforeEach(() => {
    scrolledIds = [];
    Element.prototype.scrollIntoView = vi.fn(function (this: Element) {
      if (this.id) scrolledIds.push(this.id);
    });
  });

  afterEach(() => {
    Element.prototype.scrollIntoView = originalScrollIntoView;
  });

  const renderSettings = (initialEntry = "/settings") => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    return render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[initialEntry]}>
          <SettingsPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );
  };

  it("renders all three sections in a single scroll workspace without nested tablists", () => {
    renderSettings();

    expect(screen.queryByRole("tablist")).toBeNull();
    expect(document.getElementById("settings-section-app")).not.toBeNull();
    expect(document.getElementById("settings-section-investment")).not.toBeNull();
    expect(document.getElementById("settings-section-data")).not.toBeNull();
  });

  it("scrolls and transfers focus to the target section when deep-linking via ?tab= or clicking outline nav", () => {
    renderSettings("/settings?tab=data");

    expect(scrolledIds).toEqual(["settings-section-data"]);
    expect(document.activeElement?.id).toBe("settings-section-data");

    const outlineLinks = screen.getAllByRole("button", { name: /Investment|투자 정보/ });
    fireEvent.click(outlineLinks[0]);

    expect(scrolledIds).toEqual([
      "settings-section-data",
      "settings-section-investment",
    ]);
    expect(document.activeElement?.id).toBe("settings-section-investment");
    expect(outlineLinks[0].getAttribute("aria-current")).toBe("location");
  });

  it("falls back safely to the app section when ?tab= is invalid", () => {
    renderSettings("/settings?tab=unknown");

    expect(scrolledIds).toEqual([]);
    const appOutlineButtons = screen.getAllByRole("button", {
      name: /App Preferences|앱 설정/,
    });
    expect(appOutlineButtons[0].getAttribute("aria-current")).toBe("location");
  });

  it("does not trigger auto-scroll on initial mount under React StrictMode when ?tab= is omitted", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter initialEntries={["/settings"]}>
            <SettingsPage />
          </MemoryRouter>
        </QueryClientProvider>
      </StrictMode>,
    );

    expect(scrolledIds).toEqual([]);
  });

  it("triggers exactly one deep-link scroll under React StrictMode when ?tab=data", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter initialEntries={["/settings?tab=data"]}>
            <SettingsPage />
          </MemoryRouter>
        </QueryClientProvider>
      </StrictMode>,
    );

    expect(scrolledIds).toEqual(["settings-section-data"]);
    expect(document.activeElement?.id).toBe("settings-section-data");
  });
});
