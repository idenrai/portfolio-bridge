
import { useT } from "@/hooks";
import { AlertTriangle, CheckCircle2, TrendingUp, Target, PiggyBank, Hourglass, Zap } from "lucide-react";
import { Card } from "@/components/common";
import { formatCurrency, type FireResult, type FireSensitivity } from "@/utils";
import { useSettingsStore } from "@/stores";

interface FireResultCardProps {
  result: FireResult | null;
  targetAmount?: number;
  currentAssets?: number;
  monthlySavings?: number;
  currentAge?: number | null;
  sensitivity?: FireSensitivity | null;
}

export function FireResultCard({
  result,
  targetAmount = 0,
  currentAssets = 0,
  monthlySavings = 0,
  currentAge = null,
  sensitivity = null,
}: FireResultCardProps) {
  const t = useT();
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);

  if (!result) return null;

  if (result.isInvalidInput) {
    return (
      <div className="flex w-full items-start gap-2.5 rounded-none border border-amber-500/40 bg-amber-500/10 p-4 font-mono text-amber-400 shadow-none">
        <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-500" />
        <span className="flex-1 text-sm leading-relaxed font-medium">
          {t.fire_error_savings_exceed_target}
        </span>
      </div>
    );
  }

  // 재무 메트릭 계산 (차트 달성 연도 데이터와 정합성 유지, 달성 불가 시 거짓 수치 방지)
  const milestonePoint =
    result.successYear !== null
      ? result.data.find((d) => d.year === result.successYear)
      : undefined;
  const hasValidMilestone = !result.alreadyReached && result.successYear !== null;
  const totalContributions = result.alreadyReached
    ? currentAssets
    : hasValidMilestone
      ? (milestonePoint?.contributions ??
        currentAssets + monthlySavings * 12 * (result.successYear ?? 0))
      : null;
  const milestoneAsset = milestonePoint?.asset ?? targetAmount;
  const compoundGrowth =
    totalContributions !== null ? Math.max(0, milestoneAsset - totalContributions) : null;
  const growthRatio =
    compoundGrowth !== null && milestoneAsset > 0 ? (compoundGrowth / milestoneAsset) * 100 : 0;

  const hasWhatIf =
    !result.alreadyReached &&
    result.successYear !== null &&
    sensitivity !== null &&
    (sensitivity.savingsBoostYearsSaved > 0 || sensitivity.returnBoostYearsSaved > 0);

  return (
    <Card
      title={t.fire_res_years_label}
      action={
        !result.alreadyReached && result.successYear !== null ? (
          <span className="border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-400 tabular-nums">
            {t.fire_kpi_compound_ratio(growthRatio.toFixed(1))}
          </span>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-5">
        {/* 1. 상단: 메인 결론 헤더 */}
        {result.alreadyReached ? (
          <div className="flex items-center gap-3 border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-400">
            <CheckCircle2 aria-hidden="true" className="size-6 shrink-0 text-emerald-400" />
            <div>
              <h2 className="font-mono text-base font-bold text-white md:text-lg">
                {t.fire_result_already_reached}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-emerald-400/90">
                {t.fire_already_reached_desc}
              </p>
            </div>
          </div>
        ) : result.successYear !== null ? (
          <div className="flex flex-col justify-between gap-3 border-b border-zinc-800 pb-4 sm:flex-row sm:items-end">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums md:text-5xl">
                {result.successYear}
              </span>
              <span className="font-mono text-lg font-medium text-zinc-400">{t.fire_res_yrs}</span>
              {result.successAge && (
                <span className="ml-1 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300 tabular-nums">
                  {t.fire_age_reached_badge(result.successAge)}
                </span>
              )}
            </div>

            {hasWhatIf && sensitivity && (
              <div className="flex flex-wrap items-center gap-2 border border-zinc-800 bg-black/50 px-3 py-1.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1 font-bold text-amber-400 uppercase">
                  <Zap aria-hidden="true" className="size-3.5" />
                  {t.fire_whatif_label}
                </span>
                {sensitivity.savingsBoostYearsSaved > 0 && (
                  <span className="border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-emerald-300 tabular-nums">
                    {t.fire_whatif_savings(sensitivity.savingsBoostYearsSaved)}
                  </span>
                )}
                {sensitivity.returnBoostYearsSaved > 0 && (
                  <span className="border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-cyan-300 tabular-nums">
                    {t.fire_whatif_return(sensitivity.returnBoostYearsSaved)}
                  </span>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3 border border-zinc-800 bg-zinc-900/40 p-4">
            <AlertTriangle aria-hidden="true" className="size-5 shrink-0 text-zinc-400" />
            <p className="font-mono text-sm text-zinc-400">
              {t.fire_res_out_of_bounds}
            </p>
          </div>
        )}

      {/* 2. 하단: 4대 핵심 재무 KPI 카드 그리드 */}
      {targetAmount > 0 && (
        <div className="grid grid-cols-2 gap-3 font-mono xl:grid-cols-4">
          {/* 목표 자산 */}
          <div className="flex min-w-0 flex-col gap-1.5 border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              <Target aria-hidden="true" className="size-3.5 shrink-0 text-zinc-300" />
              <span className="truncate">{t.fire_kpi_target_amount}</span>
            </div>
            <div
              title={formatCurrency(targetAmount, baseCurrency, false)}
              className="truncate text-base font-bold text-zinc-100 tabular-nums sm:text-lg"
            >
              {formatCurrency(targetAmount, baseCurrency, true)}
            </div>
          </div>

          {/* 총 저축 원금 */}
          <div className="flex min-w-0 flex-col gap-1.5 border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              <PiggyBank aria-hidden="true" className="size-3.5 shrink-0 text-cyan-400" />
              <span className="truncate">{t.fire_kpi_total_contributions}</span>
            </div>
            <div
              title={
                totalContributions !== null
                  ? formatCurrency(totalContributions, baseCurrency, false)
                  : undefined
              }
              className="truncate text-base font-bold text-zinc-100 tabular-nums sm:text-lg"
            >
              {totalContributions !== null
                ? formatCurrency(totalContributions, baseCurrency, true)
                : "-"}
            </div>
          </div>

          {/* 복리 창출 수익 */}
          <div className="flex min-w-0 flex-col gap-1.5 border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              <TrendingUp aria-hidden="true" className="size-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{t.fire_kpi_compound_growth}</span>
            </div>
            <div
              title={
                compoundGrowth !== null
                  ? `+${formatCurrency(compoundGrowth, baseCurrency, false)}`
                  : undefined
              }
              className="truncate text-base font-bold text-emerald-400 tabular-nums sm:text-lg"
            >
              {compoundGrowth !== null
                ? `+${formatCurrency(compoundGrowth, baseCurrency, true)}`
                : "-"}
            </div>
          </div>

          {/* FIRE 마일스톤 */}
          <div className="flex min-w-0 flex-col gap-1.5 border border-zinc-800 bg-zinc-900/40 p-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              <Hourglass aria-hidden="true" className="size-3.5 shrink-0 text-amber-400" />
              <span className="truncate">{t.fire_kpi_years_to_fire}</span>
            </div>
            <div className="truncate text-base font-bold text-amber-300 tabular-nums sm:text-lg">
              {result.alreadyReached
                ? t.fire_kpi_already_achieved
                : result.successYear !== null
                  ? t.fire_kpi_years_suffix(result.successYear)
                  : "-"}
            </div>
          </div>
        </div>
      )}

      {/* 3. 은퇴 라이프사이클 타임라인 (기대 수명 & 인출 지속 기간) */}
      {typeof result.successAge === "number" && typeof result.retirementYears === "number" && (() => {
        const targetLongevity = result.targetLongevity ?? 100;
        const totalSpan = currentAge !== null ? Math.max(1, targetLongevity - currentAge) : 100;
        const accumSpan = currentAge !== null ? Math.max(0, result.successAge - currentAge) : 0;
        const accumPct = currentAge !== null && result.successAge > currentAge
          ? Math.min(92, Math.max(8, (accumSpan / totalSpan) * 100))
          : 0;

        return (
          <div className="flex flex-col gap-3 border border-zinc-800 bg-zinc-900/40 p-4 font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Hourglass aria-hidden="true" className="size-4 text-emerald-400" />
                <span className="text-sm font-semibold text-zinc-200">
                  {t.fire_longevity_title}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                {t.fire_longevity_badge(result.retirementYears)}
              </span>
            </div>

            {/* 시각적 라이프사이클 타임라인 */}
            <div className="space-y-1.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-medium text-zinc-300">
                {currentAge !== null && <span>{t.fire_timeline_current_age(currentAge)}</span>}
                <span className="font-bold text-emerald-400">
                  {t.fire_timeline_target_age(result.successAge)}
                </span>
                <span>{t.fire_timeline_longevity_age}</span>
              </div>
              <div className="relative flex h-2.5 w-full overflow-hidden bg-zinc-800">
                {accumPct > 0 && (
                  <div
                    className="h-full bg-amber-500/80 transition-all duration-500"
                    style={{ width: `${accumPct}%` }}
                    title={t.fire_timeline_accum_title(accumSpan)}
                  />
                )}
                <div
                  className="h-full flex-1 bg-emerald-500/80 transition-all duration-500"
                  title={t.fire_timeline_withdraw_title(result.retirementYears)}
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-zinc-300">
              {t.fire_longevity_desc(result.successAge, result.retirementYears)}
            </p>

            {/* 30년 초과 시 조기 은퇴 장기 인출 리스크 알림 */}
            {result.isExtendedRetirement && (
              <div className="flex items-start gap-2.5 border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-xs leading-relaxed text-amber-200">
                <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-400" />
                <span>{t.fire_longevity_warning_extended}</span>
              </div>
            )}
          </div>
        );
      })()}
      </div>
    </Card>
  );
}
