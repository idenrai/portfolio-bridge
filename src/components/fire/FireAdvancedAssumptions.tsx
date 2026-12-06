import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useT } from "@/hooks";
import { toKRW, fromKRW, cn } from "@/utils";
import type { CurrencyCode } from "@/types";

function formatWithComma(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function parseDigitsOnly(str: string): number {
  const digits = str.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

interface FireAdvancedAssumptionsProps {
  expectedReturnRate: number;
  setExpectedReturnRate: (val: number) => void;
  safeWithdrawalRate: number;
  setSafeWithdrawalRate: (val: number) => void;
  usePortfolioAssets: boolean;
  setUsePortfolioAssets: (val: boolean) => void;
  manualCurrentAssets: number;
  setManualCurrentAssets: (val: number) => void;
  portfolioTotalValueKRW: number;
  currentAge: number | null;
  setCurrentAge: (val: number | null) => void;
  profileAge: number | null;
  baseCurrency: CurrencyCode;
  exchangeRates: Record<CurrencyCode, number>;
}

export function FireAdvancedAssumptions({
  expectedReturnRate,
  setExpectedReturnRate,
  safeWithdrawalRate,
  setSafeWithdrawalRate,
  usePortfolioAssets,
  setUsePortfolioAssets,
  manualCurrentAssets,
  setManualCurrentAssets,
  portfolioTotalValueKRW,
  currentAge,
  setCurrentAge,
  profileAge,
  baseCurrency,
  exchangeRates,
}: FireAdvancedAssumptionsProps) {
  const t = useT();
  const [editingField, setEditingField] = useState<"return" | "swr" | "age" | null>(null);
  const [returnDraft, setReturnDraft] = useState("");
  const [swrDraft, setSwrDraft] = useState("");
  const [ageDraft, setAgeDraft] = useState("");

  const handleReturnChange = (raw: string) => {
    setReturnDraft(raw);
    if (raw.trim() === "") return;
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      setExpectedReturnRate(clamp(parsed, 0, 30));
    }
  };

  const handleReturnBlur = () => {
    setEditingField(null);
    if (returnDraft.trim() === "") return;
    const parsed = Number(returnDraft);
    if (Number.isFinite(parsed)) {
      setExpectedReturnRate(clamp(parsed, 0, 30));
    }
  };

  const handleSwrChange = (raw: string) => {
    setSwrDraft(raw);
    if (raw.trim() === "") return;
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 1) {
      setSafeWithdrawalRate(clamp(parsed, 1, 10));
    }
  };

  const handleSwrBlur = () => {
    setEditingField(null);
    if (swrDraft.trim() === "") return;
    const parsed = Number(swrDraft);
    if (Number.isFinite(parsed)) {
      setSafeWithdrawalRate(clamp(parsed, 1, 10));
    }
  };

  const handleAgeChange = (raw: string) => {
    setAgeDraft(raw);
    if (raw.trim() === "") {
      setCurrentAge(null);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 10 && parsed <= 100) {
      setCurrentAge(Math.round(parsed));
    }
  };

  const handleAgeBlur = () => {
    setEditingField(null);
    if (ageDraft.trim() === "") {
      setCurrentAge(null);
      return;
    }
    const parsed = Number(ageDraft);
    if (Number.isFinite(parsed)) {
      setCurrentAge(Math.round(clamp(parsed, 10, 100)));
    }
  };

  return (
    <div
      id="fire-advanced-panel"
      className="space-y-4 border border-t-0 border-zinc-800 bg-black/40 p-3.5"
    >
      {/* A. 연간 기대 수익률 (%) */}
      <div className="flex flex-col gap-2 font-mono">
        <div className="flex items-center justify-between">
          <label htmlFor="fire-expected-return" className="text-xs font-semibold text-zinc-300">
            {t.fire_expected_return}
          </label>
          <div className="flex items-center gap-1">
            <input
              id="fire-expected-return"
              type="number"
              step="0.5"
              min={0}
              max={30}
              className="w-16 rounded-none border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 text-right font-mono text-xs font-bold text-amber-400 tabular-nums focus:border-amber-400 focus:outline-none"
              value={editingField === "return" ? returnDraft : String(expectedReturnRate)}
              onFocus={() => {
                setReturnDraft(String(expectedReturnRate));
                setEditingField("return");
              }}
              onChange={(e) => handleReturnChange(e.target.value)}
              onBlur={handleReturnBlur}
            />
            <span className="text-2xs text-zinc-400">%</span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={30}
          step="0.5"
          aria-label={t.fire_expected_return}
          aria-valuemin={0}
          aria-valuemax={30}
          aria-valuenow={expectedReturnRate}
          aria-valuetext={`${expectedReturnRate}%`}
          value={expectedReturnRate}
          onChange={(e) => setExpectedReturnRate(clamp(Number(e.target.value), 0, 30))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-none bg-zinc-800 accent-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
        />
        <p className="font-sans text-3xs leading-relaxed text-zinc-500">
          {t.fire_helper_expected_return}
        </p>
      </div>

      {/* B. 안전 인출률 (%) */}
      <div className="flex flex-col gap-2 border-t border-zinc-800/80 pt-3 font-mono">
        <div className="flex items-center justify-between">
          <label htmlFor="fire-swr" className="text-xs font-semibold text-zinc-300">
            {t.fire_safe_withdrawal_rate}
          </label>
          <div className="flex items-center gap-1">
            <input
              id="fire-swr"
              type="number"
              step="0.1"
              min={1}
              max={10}
              className="w-16 rounded-none border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 text-right font-mono text-xs font-bold text-cyan-400 tabular-nums focus:border-cyan-400 focus:outline-none"
              value={editingField === "swr" ? swrDraft : String(safeWithdrawalRate)}
              onFocus={() => {
                setSwrDraft(String(safeWithdrawalRate));
                setEditingField("swr");
              }}
              onChange={(e) => handleSwrChange(e.target.value)}
              onBlur={handleSwrBlur}
            />
            <span className="text-2xs text-zinc-400">%</span>
          </div>
        </div>
        <input
          type="range"
          min={1}
          max={10}
          step="0.1"
          aria-label={t.fire_safe_withdrawal_rate}
          aria-valuemin={1}
          aria-valuemax={10}
          aria-valuenow={safeWithdrawalRate}
          aria-valuetext={`${safeWithdrawalRate}%`}
          value={safeWithdrawalRate}
          onChange={(e) => setSafeWithdrawalRate(clamp(Number(e.target.value), 1, 10))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-none bg-zinc-800 accent-cyan-400 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
        />
        <p className="font-sans text-3xs leading-relaxed text-zinc-500">
          {t.fire_helper_safe_withdrawal}
        </p>
      </div>

      {/* C. 현재 보유 자산 (연동 토글 / 수동 입력) */}
      <div className="flex flex-col gap-1.5 border-t border-zinc-800/80 pt-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="fire-current-assets" className="text-xs font-semibold text-zinc-300">
            {t.fire_current_assets}
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400 select-none hover:text-zinc-200">
            <input
              id="fire-assets-toggle"
              type="checkbox"
              checked={usePortfolioAssets}
              onChange={(e) => setUsePortfolioAssets(e.target.checked)}
              className="size-3.5 cursor-pointer rounded-none border-zinc-700 bg-zinc-900 accent-amber-400 focus-visible:ring-1 focus-visible:ring-amber-400/50"
            />
            <span>{t.fire_use_portfolio_assets}</span>
          </label>
        </div>
        <div className="relative">
          <input
            id="fire-current-assets"
            type="text"
            inputMode="numeric"
            className={cn(
              "w-full rounded-none border border-zinc-800 bg-zinc-950 px-3 py-1.5 pr-14 font-mono text-xs font-medium text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none",
              usePortfolioAssets && "cursor-not-allowed bg-zinc-900/40 text-zinc-500",
            )}
            disabled={usePortfolioAssets}
            value={
              usePortfolioAssets
                ? formatWithComma(
                    Number(fromKRW(portfolioTotalValueKRW, baseCurrency, exchangeRates).toFixed(0)),
                  )
                : manualCurrentAssets
                  ? formatWithComma(
                      Number(fromKRW(manualCurrentAssets, baseCurrency, exchangeRates).toFixed(0)),
                    )
                  : ""
            }
            onChange={(e) => {
              if (!usePortfolioAssets) {
                setManualCurrentAssets(
                  toKRW(parseDigitsOnly(e.target.value), baseCurrency, exchangeRates),
                );
              }
            }}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-2xs font-semibold text-zinc-500">
            {baseCurrency}
          </span>
        </div>
      </div>

      {/* D. 현재 나이 (선택 / 프로필 연동) */}
      <div className="flex flex-col gap-1.5 border-t border-zinc-800/80 pt-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="fire-current-age" className="text-xs font-semibold text-zinc-300">
            {t.fire_age_label}
          </label>
          {currentAge !== null && profileAge !== null ? (
            <button
              type="button"
              onClick={() => setCurrentAge(null)}
              className="flex cursor-pointer items-center gap-1 rounded-none border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-3xs font-medium text-zinc-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
              title={t.fire_reset_to_profile_age}
            >
              <RotateCcw aria-hidden="true" className="size-2.5" />
              <span>{t.fire_reset_to_profile_age}</span>
            </button>
          ) : currentAge === null && profileAge !== null ? (
            <span className="rounded-none border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-3xs font-medium text-emerald-400">
              {t.fire_profile_age_linked(profileAge)}
            </span>
          ) : null}
        </div>
        <div className="relative">
          <input
            id="fire-current-age"
            type="number"
            min={10}
            max={100}
            className="w-full rounded-none border border-zinc-800 bg-zinc-950 px-3 py-1.5 pr-12 font-mono text-xs font-medium text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
            placeholder={profileAge !== null ? String(profileAge) : t.fire_age_placeholder}
            value={editingField === "age" ? ageDraft : (currentAge ?? "")}
            onFocus={() => {
              setAgeDraft(currentAge !== null ? String(currentAge) : "");
              setEditingField("age");
            }}
            onChange={(e) => handleAgeChange(e.target.value)}
            onBlur={handleAgeBlur}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-2xs text-zinc-500">
            {t.fire_age_unit}
          </span>
        </div>
      </div>
    </div>
  );
}
