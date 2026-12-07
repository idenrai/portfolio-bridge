import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/common";
import { useT, usePortfolio, useExchangeRates } from "@/hooks";
import { useFireStore, useSettingsStore, useProfileStore } from "@/stores";
import { fromKRW, toKRW, formatCurrency, getTargetAmountFromExpense, cn } from "@/utils";
import { FireAdvancedAssumptions } from "./FireAdvancedAssumptions";

const SCENARIOS = [
  { id: "conservative", labelKey: "fire_scenario_conservative", ret: 4, swr: 3.5 },
  { id: "standard", labelKey: "fire_scenario_standard", ret: 7, swr: 4.0 },
  { id: "aggressive", labelKey: "fire_scenario_aggressive", ret: 10, swr: 4.5 },
] as const;

function formatWithComma(value: number): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function parseDigitsOnly(str: string): number {
  const digits = str.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

export function FireInputForm() {
  const t = useT();
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);
  const { data: exchangeRates } = useExchangeRates();
  const mode = useFireStore((s) => s.mode);
  const setMode = useFireStore((s) => s.setMode);
  const usePortfolioAssets = useFireStore((s) => s.usePortfolioAssets);
  const setUsePortfolioAssets = useFireStore((s) => s.setUsePortfolioAssets);
  const manualCurrentAssets = useFireStore((s) => s.manualCurrentAssets);
  const setManualCurrentAssets = useFireStore((s) => s.setManualCurrentAssets);
  const monthlySavings = useFireStore((s) => s.monthlySavings);
  const setMonthlySavings = useFireStore((s) => s.setMonthlySavings);
  const expectedReturnRate = useFireStore((s) => s.expectedReturnRate);
  const setExpectedReturnRate = useFireStore((s) => s.setExpectedReturnRate);
  const currentAge = useFireStore((s) => s.currentAge);
  const setCurrentAge = useFireStore((s) => s.setCurrentAge);
  const targetAmount = useFireStore((s) => s.targetAmount);
  const setTargetAmount = useFireStore((s) => s.setTargetAmount);
  const monthlyExpense = useFireStore((s) => s.monthlyExpense);
  const setMonthlyExpense = useFireStore((s) => s.setMonthlyExpense);
  const safeWithdrawalRate = useFireStore((s) => s.safeWithdrawalRate);
  const setSafeWithdrawalRate = useFireStore((s) => s.setSafeWithdrawalRate);

  const profileAge = useProfileStore((s) => s.age);
  const profileMonthlyBudget = useProfileStore((s) => s.monthlyBudget);
  const { summary } = usePortfolio();

  const [showAdvanced, setShowAdvanced] = useState(false);

  const effectiveAge = currentAge ?? profileAge;
  const activeAssetsKRW = usePortfolioAssets ? summary.totalValueKRW : manualCurrentAssets;
  const activeAssetsInBase = fromKRW(activeAssetsKRW, baseCurrency, exchangeRates);
  const monthlyExpenseInBase = fromKRW(monthlyExpense, baseCurrency, exchangeRates);
  const impliedTargetInBase = getTargetAmountFromExpense(monthlyExpenseInBase, safeWithdrawalRate);

  const matchedScenario = SCENARIOS.find(
    (s) => s.ret === expectedReturnRate && s.swr === safeWithdrawalRate,
  );

  const openAdvancedAndFocus = (elementId: string) => {
    setShowAdvanced(true);
    requestAnimationFrame(() => {
      document.getElementById(elementId)?.focus();
    });
  };

  return (
    <Card title={t.fire_form_title} className="h-full">
      <div className="flex flex-col gap-5">
        {/* 상단 자동 연동 컨텍스트 요약 스트립 */}
        <div className="grid grid-cols-2 border border-zinc-800 bg-black/50 font-mono">
          <button
            type="button"
            aria-expanded={showAdvanced}
            aria-controls="fire-advanced-panel"
            onClick={() =>
              openAdvancedAndFocus(
                usePortfolioAssets ? "fire-assets-toggle" : "fire-current-assets",
              )
            }
            className="cursor-pointer border-r border-zinc-800 px-3 py-2 text-left transition-colors hover:bg-zinc-900/60 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
          >
            <span className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-zinc-400 uppercase">
              <span
                className={cn(
                  "inline-block size-1.5 rounded-none",
                  usePortfolioAssets ? "bg-emerald-400" : "bg-amber-400",
                )}
              />
              {usePortfolioAssets ? t.fire_context_portfolio_linked : t.fire_context_manual}
            </span>
            <p className="mt-1 truncate text-sm font-bold text-zinc-100 tabular-nums">
              {formatCurrency(activeAssetsInBase, baseCurrency, true)}
            </p>
          </button>

          <button
            type="button"
            aria-expanded={showAdvanced}
            aria-controls="fire-advanced-panel"
            onClick={() => openAdvancedAndFocus("fire-current-age")}
            className="cursor-pointer px-3 py-2 text-left transition-colors hover:bg-zinc-900/60 focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
          >
            <span className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-zinc-400 uppercase">
              <span
                className={cn(
                  "inline-block size-1.5 rounded-none",
                  effectiveAge !== null ? "bg-emerald-400" : "bg-zinc-600",
                )}
              />
              {t.fire_age_label}
            </span>
            <p className="mt-1 truncate text-sm font-bold text-zinc-100 tabular-nums">
              {effectiveAge !== null ? `${effectiveAge}${t.fire_age_unit}` : t.fire_context_age_unset}
            </p>
          </button>
        </div>

        {/* 핵심 1: 월 저축 가능 금액 */}
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <label htmlFor="fire-monthly-savings" className="text-sm font-semibold text-zinc-200">
              {t.fire_monthly_savings}
            </label>
            {profileMonthlyBudget !== null && profileMonthlyBudget > 0 && (
              <button
                type="button"
                onClick={() =>
                  setMonthlySavings(toKRW(profileMonthlyBudget, baseCurrency, exchangeRates))
                }
                className="cursor-pointer rounded-none border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-medium text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-400 hover:text-black focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none"
              >
                {t.fire_profile_budget_apply(
                  formatCurrency(profileMonthlyBudget, baseCurrency, true),
                )}
              </button>
            )}
          </div>
          <div className="relative">
            <input
              id="fire-monthly-savings"
              type="text"
              inputMode="numeric"
              className="w-full rounded-none border border-zinc-800 bg-black px-3 py-2 pr-14 font-mono text-base font-medium text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
              value={
                monthlySavings
                  ? formatWithComma(
                      Number(fromKRW(monthlySavings, baseCurrency, exchangeRates).toFixed(0)),
                    )
                  : ""
              }
              onChange={(e) =>
                setMonthlySavings(
                  toKRW(parseDigitsOnly(e.target.value), baseCurrency, exchangeRates),
                )
              }
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs font-semibold text-zinc-400">
              {baseCurrency}
            </span>
          </div>
        </div>

        {/* 핵심 2: 은퇴 목표 (인라인 모드 스위치 + 단일 입력) */}
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={mode === "expense" ? "fire-monthly-expense" : "fire-target-amount"}
              className="text-sm font-semibold text-zinc-200"
            >
              {t.fire_goal_label}
            </label>
            <div
              role="group"
              aria-label={t.fire_goal_label}
              className="flex border border-zinc-800 bg-black p-0.5 font-mono"
            >
              <button
                type="button"
                aria-pressed={mode === "expense"}
                onClick={() => setMode("expense")}
                className={cn(
                  "cursor-pointer rounded-none px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
                  mode === "expense"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                {t.fire_mode_expense_short}
              </button>
              <button
                type="button"
                aria-pressed={mode === "target"}
                onClick={() => setMode("target")}
                className={cn(
                  "cursor-pointer rounded-none px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
                  mode === "target"
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                {t.fire_mode_target_short}
              </button>
            </div>
          </div>

          {mode === "expense" ? (
            <>
              <div className="relative">
                <input
                  id="fire-monthly-expense"
                  type="text"
                  inputMode="numeric"
                  className="w-full rounded-none border border-zinc-800 bg-black px-3 py-2 pr-14 font-mono text-base font-medium text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
                  value={
                    monthlyExpense
                      ? formatWithComma(Number(monthlyExpenseInBase.toFixed(0)))
                      : ""
                  }
                  onChange={(e) =>
                    setMonthlyExpense(
                      toKRW(parseDigitsOnly(e.target.value), baseCurrency, exchangeRates),
                    )
                  }
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs font-semibold text-zinc-400">
                  {baseCurrency}
                </span>
              </div>
              {impliedTargetInBase > 0 && (
                <p className="font-mono text-xs font-medium text-amber-400 tabular-nums">
                  → {t.fire_implied_target(
                    formatCurrency(impliedTargetInBase, baseCurrency, true),
                    safeWithdrawalRate,
                  )}
                </p>
              )}
            </>
          ) : (
            <div className="relative">
              <input
                id="fire-target-amount"
                type="text"
                inputMode="numeric"
                className="w-full rounded-none border border-zinc-800 bg-black px-3 py-2 pr-14 font-mono text-base font-medium text-white tabular-nums transition-colors focus:border-amber-400 focus:outline-none"
                value={
                  targetAmount
                    ? formatWithComma(
                        Number(fromKRW(targetAmount, baseCurrency, exchangeRates).toFixed(0)),
                      )
                    : ""
                }
                onChange={(e) =>
                  setTargetAmount(
                    toKRW(parseDigitsOnly(e.target.value), baseCurrency, exchangeRates),
                  )
                }
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs font-semibold text-zinc-400">
                {baseCurrency}
              </span>
            </div>
          )}
        </div>

        {/* 핵심 3: 통합 운용 시나리오 (3종 원클릭 프리셋) */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
            <span className="font-sans text-sm font-semibold text-zinc-200">
              {t.fire_scenario_label}
            </span>
            <span
              className={cn(
                "text-xs font-semibold tabular-nums",
                matchedScenario ? "text-zinc-300" : "text-amber-400",
              )}
            >
              {matchedScenario
                ? t.fire_scenario_meta(expectedReturnRate, safeWithdrawalRate)
                : `[ ${t.fire_scenario_custom} · ${t.fire_scenario_meta(expectedReturnRate, safeWithdrawalRate)} ]`}
            </span>
          </div>
          <div role="group" aria-label={t.fire_scenario_label} className="grid grid-cols-3 gap-1.5 font-mono">
            {SCENARIOS.map((s) => {
              const active = matchedScenario?.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setExpectedReturnRate(s.ret);
                    setSafeWithdrawalRate(s.swr);
                  }}
                  className={cn(
                    "min-w-0 cursor-pointer rounded-none border px-2 py-2.5 text-center transition-colors focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none",
                    active
                      ? "border-amber-400 bg-amber-500/15 text-amber-300"
                      : "border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:text-white",
                  )}
                >
                  <span className="block truncate font-sans text-xs font-bold sm:text-sm">
                    {t[s.labelKey]}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-xs font-medium whitespace-nowrap tabular-nums",
                      active ? "text-amber-200" : "text-zinc-400",
                    )}
                  >
                    {s.ret}% / {s.swr}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 접이식 세부 가정 조정 (Advanced Assumptions) */}
        <div>
          <button
            type="button"
            aria-expanded={showAdvanced}
            aria-controls="fire-advanced-panel"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between rounded-none border border-zinc-800 bg-zinc-900/40 px-3 py-2.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white focus-visible:ring-1 focus-visible:ring-amber-400/50 focus-visible:outline-none sm:text-sm"
          >
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal aria-hidden="true" className="size-3.5 text-amber-400" />
              <span>{t.fire_advanced_toggle}</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 text-zinc-400 transition-transform", showAdvanced && "rotate-180")}
            />
          </button>

          {showAdvanced && (
            <FireAdvancedAssumptions
              expectedReturnRate={expectedReturnRate}
              setExpectedReturnRate={setExpectedReturnRate}
              safeWithdrawalRate={safeWithdrawalRate}
              setSafeWithdrawalRate={setSafeWithdrawalRate}
              usePortfolioAssets={usePortfolioAssets}
              setUsePortfolioAssets={setUsePortfolioAssets}
              manualCurrentAssets={manualCurrentAssets}
              setManualCurrentAssets={setManualCurrentAssets}
              portfolioTotalValueKRW={summary.totalValueKRW}
              currentAge={currentAge}
              setCurrentAge={setCurrentAge}
              profileAge={profileAge}
              baseCurrency={baseCurrency}
              exchangeRates={exchangeRates}
            />
          )}
        </div>
      </div>
    </Card>
  );
}
