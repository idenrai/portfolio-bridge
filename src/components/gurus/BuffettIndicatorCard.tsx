import { Card } from "@/components/common";
import { useT, useBuffettIndicator } from "@/hooks";
import { cn } from "@/utils";

// ─── 평가 구간 정의 ───────────────────────────────────────────────────────────

interface Zone {
  labelKey:
    | "buffett_indicator_status_deep_under"
    | "buffett_indicator_status_under"
    | "buffett_indicator_status_fair"
    | "buffett_indicator_status_over"
    | "buffett_indicator_status_deep_over";
  color: string;
  bgColor: string;
  borderColor: string;
  gaugeColor: string;
  /** 해당 구간의 상한 (%) — 마지막은 Infinity */
  max: number;
}

const ZONES: Zone[] = [
  {
    labelKey: "buffett_indicator_status_deep_under",
    color: "text-sky-400",
    bgColor: "bg-sky-500/10",
    borderColor: "border-sky-500/30",
    gaugeColor: "bg-sky-500",
    max: 80,
  },
  {
    labelKey: "buffett_indicator_status_under",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    gaugeColor: "bg-emerald-500",
    max: 100,
  },
  {
    labelKey: "buffett_indicator_status_fair",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    gaugeColor: "bg-amber-400",
    max: 130,
  },
  {
    labelKey: "buffett_indicator_status_over",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    gaugeColor: "bg-orange-500",
    max: 165,
  },
  {
    labelKey: "buffett_indicator_status_deep_over",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    gaugeColor: "bg-red-500",
    max: Infinity,
  },
];

function getZone(ratio: number): Zone {
  return ZONES.find((z) => ratio < z.max) ?? ZONES[ZONES.length - 1];
}

/** 게이지 바 너비 계산 (0~100%) — 200%를 MAX로 클램핑 */
function gaugeWidth(ratio: number): number {
  return Math.min((ratio / 200) * 100, 100);
}

function formatTrillions(value: number, lang: string): string {
  const locale = lang === "ko" ? "ko-KR" : lang === "ja" ? "ja-JP" : "en-US";
  return (
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    }).format(value) + "T"
  );
}

// ─── 게이지 마커 (주요 임계값 표시) ─────────────────────────────────────────

const MARKERS = [
  { value: 80, label: "80%" },
  { value: 100, label: "100%" },
  { value: 130, label: "130%" },
  { value: 165, label: "165%" },
];

// ─── 컴포넌트 ─────────────────────────────────────────────────────────────────

export function BuffettIndicatorCard() {
  const t = useT();
  const { ratio, gdpTrillions, marketCapTrillions, date, loading, error } =
    useBuffettIndicator();

  return (
    <Card title={t.buffett_indicator_title}>
      {loading ? (
        <p className="animate-pulse py-4 text-center text-sm text-zinc-500">
          {t.buffett_indicator_loading}
        </p>
      ) : error ? (
        <p className="py-4 text-center text-sm text-red-500">
          {t.buffett_indicator_error}
        </p>
      ) : (
        <div className="space-y-5">
          {/* 상태 뱃지 + 비율 */}
          {(() => {
            const zone = getZone(ratio);
            return (
              <div
                className={cn(
                  "flex items-center justify-between rounded-none border px-4 py-3 font-mono",
                  zone.bgColor,
                  zone.borderColor,
                )}
              >
                <div>
                  <p className="mb-0.5 text-xs text-zinc-500">
                    {t.buffett_indicator_ratio_label}
                  </p>
                  <p className={cn("text-3xl font-bold tabular-nums", zone.color)}>
                    {ratio.toFixed(1)}%
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-none border px-3 py-1 font-mono text-xs font-semibold",
                    zone.bgColor,
                    zone.color,
                    zone.borderColor,
                  )}
                >
                  {t[zone.labelKey]}
                </span>
              </div>
            );
          })()}

          {/* 게이지 바 */}
          <div className="space-y-1">
            <div className="relative h-4 overflow-hidden rounded-none bg-zinc-800/50">
              {/* 구간 색상 배경 */}
              <div className="absolute inset-0 flex">
                <div className="h-full w-[40%] bg-sky-500/25" />
                <div className="h-full w-[10%] bg-emerald-500/25" />
                <div className="h-full w-[15%] bg-amber-500/25" />
                <div className="h-full w-[17.5%] bg-orange-500/25" />
                <div className="h-full w-[17.5%] bg-red-500/25" />
              </div>
              {/* 현재값 포인터 */}
              <div
                className="absolute top-0 h-full w-1 -translate-x-0.5 rounded-none bg-white"
                style={{ left: `${gaugeWidth(ratio)}%` }}
              />
            </div>
            {/* 마커 레이블 */}
            <div className="relative h-4">
              {MARKERS.map((m) => (
                <span
                  key={m.value}
                  className="absolute -translate-x-1/2 text-2xs text-zinc-400"
                  style={{ left: `${(m.value / 200) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>
          </div>

          {/* 세부 수치 */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-none border border-zinc-800/80 bg-zinc-900/50 px-3 py-2 text-left">
              <p className="mb-0.5 text-xs-plus tracking-wider text-zinc-500 uppercase">
                {t.buffett_indicator_market_cap} (USD)
              </p>
              <p className="font-mono text-sm font-semibold tracking-tight text-zinc-200 tabular-nums">
                ${formatTrillions(marketCapTrillions, "en")}
              </p>
            </div>
            <div className="rounded-none border border-zinc-800/80 bg-zinc-900/50 px-3 py-2 text-left">
              <p className="mb-0.5 text-xs-plus tracking-wider text-zinc-500 uppercase">
                {t.buffett_indicator_gdp} (USD)
              </p>
              <p className="font-mono text-sm font-semibold tracking-tight text-zinc-200 tabular-nums">
                ${formatTrillions(gdpTrillions, "en")}
              </p>
            </div>
            <div className="rounded-none border border-zinc-800/80 bg-zinc-900/50 px-3 py-2 text-left">
              <p className="mb-0.5 text-xs-plus tracking-wider text-zinc-500 uppercase">
                {t.buffett_indicator_year}
              </p>
              <p className="font-mono text-sm font-semibold tracking-tight text-zinc-200 tabular-nums">{date}</p>
            </div>
          </div>

          {/* 설명 */}
          <p className="text-xs leading-relaxed text-zinc-500">
            {t.buffett_indicator_desc}
          </p>

          {/* 출처 */}
          <p className="text-right text-xs-plus text-zinc-400">
            {t.buffett_indicator_source}
          </p>
        </div>
      )}
    </Card>
  );
}
