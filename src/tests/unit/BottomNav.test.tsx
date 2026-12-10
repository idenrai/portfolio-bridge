// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { BottomNav } from "@/components/layout/BottomNav";

describe("BottomNav", () => {
  it("renders 6 accessible navigation links with expected paths, active state, and mobile icon-only labels", () => {
    render(
      <MemoryRouter initialEntries={["/gurus"]}>
        <BottomNav />
      </MemoryRouter>,
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(6);
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/",
      "/assets",
      "/gurus",
      "/fire",
      "/settings",
      "/about",
    ]);

    expect(links[0].getAttribute("aria-current")).toBeNull();
    expect(links[2].getAttribute("aria-current")).toBe("page");

    links.forEach((link) => {
      const label = link.getAttribute("aria-label");
      expect(label).toBeTruthy();
      const labelSpan = link.querySelector("span");
      expect(labelSpan?.className).toContain("sr-only");
      expect(labelSpan?.className).toContain("sm:not-sr-only");
    });
  });
});
