import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { Card } from "@/components/common";
import { useT } from "@/hooks";
import { formatCurrency, type FireDataPoint } from "@/utils";
import { useSettingsStore } from "@/stores";

interface FireChartProps {
  data: FireDataPoint[];
  successYear?: number | null;
}

const AXIS_TICK_STYLE = { fontFamily: "Fira Code, monospace", fill: "#a1a1aa" } as const;

interface FireReachedLabelProps {
  viewBox?: { x?: number; y?: number };
  text: string;
  align: "left" | "center" | "right";
}

function FireReachedLabel({ viewBox, text, align }: FireReachedLabelProps) {
  if (typeof viewBox?.x !== "number" || typeof viewBox?.y !== "number") {
    return null;
  }
  const textX = align === "right" ? viewBox.x - 6 : align === "left" ? viewBox.x + 6 : viewBox.x;
  const textY = align === "center" ? Math.max(12, viewBox.y - 6) : viewBox.y + 14;
  const anchor = align === "right" ? "end" : align === "left" ? "start" : "middle";
  return (
    <text
      x={textX}
      y={textY}
      textAnchor={anchor}
      fill="#34d399"
      fontSize={11}
      fontWeight={700}
      fontFamily="Fira Code, monospace"
    >
      {text}
    </text>
  );
}

export function FireChart({ data, successYear }: FireChartProps) {
  const t = useT();
  const baseCurrency = useSettingsStore((s) => s.baseCurrency);

  if (!data || data.length === 0) return null;

  const maxYear = data[data.length - 1]?.year ?? 1;
  const successRatio = successYear && maxYear > 0 ? successYear / maxYear : 0.5;
  const labelAlign: "left" | "center" | "right" =
    successRatio > 0.65 ? "right" : successRatio < 0.35 ? "left" : "center";

  return (
    <Card
      title={t.fire_chart_title}
      action={
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-medium text-zinc-300">
          <span className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-none bg-emerald-400" />
            {t.fire_chart_asset}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 border-t border-dotted border-zinc-400" />
            {t.fire_chart_contributions}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 border-t-2 border-dashed border-amber-400" />
            {t.fire_chart_target}
          </span>
        </div>
      }
      className="flex h-full flex-1 flex-col"
    >
      <div className="h-72 min-h-72 w-full sm:h-80 sm:min-h-80 lg:h-96 lg:min-h-96">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 22, right: 12, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAsset" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis
              dataKey="year"
              unit="Y"
              stroke="#a1a1aa"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={AXIS_TICK_STYLE}
            />
            <YAxis
              stroke="#a1a1aa"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val: number) => formatCurrency(val, baseCurrency, true)}
              width={72}
              tick={AXIS_TICK_STYLE}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const point = payload[0].payload as FireDataPoint;
                return (
                  <div className="rounded-none border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs shadow-none">
                    <p className="border-b border-zinc-800/80 pb-1 font-mono text-xs font-semibold text-zinc-200">
                      {t.fire_tooltip_year(point.year, point.age)}
                    </p>
                    <div className="mt-2 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-zinc-400">{t.fire_chart_asset}:</span>
                        <span className="font-mono font-bold text-emerald-400 tabular-nums">
                          {formatCurrency(point.asset, baseCurrency, false)}
                        </span>
                      </div>
                      {point.contributions !== undefined && (
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-zinc-400">{t.fire_chart_contributions}:</span>
                          <span className="font-mono font-medium text-zinc-300 tabular-nums">
                            {formatCurrency(point.contributions, baseCurrency, false)}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-zinc-400">{t.fire_chart_target}:</span>
                        <span className="font-mono font-medium text-amber-400 tabular-nums">
                          {formatCurrency(point.target, baseCurrency, false)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />
            {/* FIRE 달성 연도 수직선 하이라이트 */}
            {successYear != null && successYear > 0 && (
              <ReferenceLine
                x={successYear}
                stroke="#10b981"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={<FireReachedLabel text={`[FIRE REACHED: ${successYear}Y]`} align={labelAlign} />}
              />
            )}
            <Area
              type="monotone"
              dataKey="asset"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorAsset)"
              name="asset"
            />
            <Line
              type="monotone"
              dataKey="contributions"
              stroke="#71717a"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
              name="contributions"
            />
            <Line
              type="stepAfter"
              dataKey="target"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              name="target"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
