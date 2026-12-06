import { useMemo } from "react";
import { useT } from "@/hooks";
import { Card } from "@/components/common";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import type { GuruProfile } from "@/types";

const COLORS = [
  "#38bdf8", // Sky
  "#34d399", // Emerald
  "#fbbf24", // Amber
  "#f87171", // Rose
  "#2dd4bf", // Teal
  "#fb923c", // Orange
  "#60a5fa", // Blue
  "#a3e635", // Lime
  "#94a3b8", // Slate
  "#cbd5e1", // Light Slate
];

const TOOLTIP_STYLE = {
  backgroundColor: "#09090b",
  borderColor: "#27272a",
  borderRadius: 0,
  color: "#f4f4f5",
  fontFamily: "'Fira Code', monospace",
  fontSize: "12px",
} as const;

const TOOLTIP_ITEM_STYLE = {
  color: "#f4f4f5",
  fontVariantNumeric: "tabular-nums",
} as const;

const LEGEND_STYLE = {
  fontSize: "11px",
  fontFamily: "'Fira Code', monospace",
} as const;

const RADAR_TICK_STYLE = {
  fontSize: 11,
  fill: "#a1a1aa",
  fontFamily: "'Fira Code', monospace",
} as const;

interface GuruChartsProps {
  selectedGuru: GuruProfile;
  radarData: {
    category: string;
    guru: number;
    mine: number;
  }[];
  syncScore?: number | null;
}

export function GuruCharts({ selectedGuru, radarData, syncScore }: GuruChartsProps) {
  const t = useT();

  const guruName = (guru: GuruProfile) => {
    if (guru.id === "custom") {
      return guru.name || (t.custom_guru_default_name ?? "Custom Guru");
    }
    return (t[`guru_name_${guru.id}` as keyof typeof t] as string) ?? guru.name;
  };

  const maxRadarVal = Math.max(
    60,
    ...radarData.flatMap((d) => [d.guru, d.mine]),
  );
  const radarDomainMax = Math.min(100, Math.ceil(maxRadarVal / 10) * 10);

  const pieData = useMemo(
    () =>
      selectedGuru.idealAllocation.map((a) => ({
        name: t.category_labels[a.category] ?? a.category,
        value: a.targetPercent,
      })),
    [selectedGuru.idealAllocation, t],
  );

  return (
    <div className="grid grid-cols-1 gap-3 md:gap-4 lg:grid-cols-2">
      {/* 이상적 배분 파이 차트 */}
      <Card title={t.guru_ideal_alloc}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              dataKey="value"
              nameKey="name"
              paddingAngle={2}
            >
              {selectedGuru.idealAllocation.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v) => `${Number(v)}%`}
              contentStyle={TOOLTIP_STYLE}
              itemStyle={TOOLTIP_ITEM_STYLE}
            />
            <Legend wrapperStyle={LEGEND_STYLE} />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* 레이더 비교 차트 */}
      <Card
        title={t.guru_radar_title}
        action={
          syncScore !== null && syncScore !== undefined ? (
            <span
              className={
                syncScore >= 75
                  ? "border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-2xs font-bold text-emerald-400 tabular-nums"
                  : syncScore >= 50
                    ? "border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-2xs font-bold text-amber-400 tabular-nums"
                    : "border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-2xs font-bold text-rose-400 tabular-nums"
              }
            >
              [ {t.guru_sync_score_label} {syncScore}% ]
            </span>
          ) : undefined
        }
      >
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis
              dataKey="category"
              tick={RADAR_TICK_STYLE}
            />
            <PolarRadiusAxis angle={90} domain={[0, radarDomainMax]} tick={false} axisLine={false} />
            <Radar
              name={guruName(selectedGuru)}
              dataKey="guru"
              stroke="#fbbf24"
              fill="#fbbf24"
              fillOpacity={0.18}
            />
            <Radar
              name={t.guru_my_portfolio}
              dataKey="mine"
              stroke="#34d399"
              fill="#34d399"
              fillOpacity={0.18}
            />
            <Legend wrapperStyle={LEGEND_STYLE} />
            <Tooltip
              formatter={(v) => `${Number(v)}%`}
              contentStyle={TOOLTIP_STYLE}
              itemStyle={TOOLTIP_ITEM_STYLE}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
