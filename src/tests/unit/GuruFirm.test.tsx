import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { GuruFirm } from "@/components/gurus/GuruFirm";

describe("GuruFirm Component", () => {
  it("displays shortName when provided while preserving full firm in title tooltip", () => {
    const fullFirm = "Investor's Business Daily (hist.)";
    render(<GuruFirm firm={fullFirm} shortName="IBD" />);

    const el = screen.getByText("IBD");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("title", fullFirm);
  });

  it("falls back to stripParenthetical(firm) when shortName is omitted or blank", () => {
    const { rerender } = render(
      <GuruFirm firm="Berkshire Hathaway (Chairman Emeritus, hist.)" />,
    );
    expect(screen.getByText("Berkshire Hathaway")).toBeInTheDocument();

    rerender(<GuruFirm firm="オールウェザー投資（全天候型）" shortName="   " />);
    expect(screen.getByText("オールウェザー投資")).toBeInTheDocument();
  });
});
