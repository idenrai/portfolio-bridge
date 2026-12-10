import { Gauge, ArrowDownRight } from "lucide-react";
import { cn, type GuruAnalyzerMeta } from "@/utils";

interface GuruAnalyzerBadgeProps {
  analyzer: GuruAnalyzerMeta;
  label: string;
  jumpHint?: string;
  onClick?: () => void;
  size?: "sm" | "md";
  className?: string;
}

/**
 * 구루 전용 정량/거시 분석기 탑재 여부를 나타내는 블룸버그 시안 텔레메트리 배지.
 * 그리드 카드·축소 스트립(`sm`)과 상세 프로필 퀵점프(`md`)에서 SSoT로 재사용합니다.
 */
export function GuruAnalyzerBadge({
  analyzer,
  label,
  jumpHint,
  onClick,
  size = "sm",
  className,
}: GuruAnalyzerBadgeProps) {
  const isInteractive = typeof onClick === "function";
  const tooltipText = jumpHint ? `${label} — ${jumpHint}` : label;

  const baseClasses = cn(
    "inline-flex shrink-0 items-center gap-1 rounded-none border border-cyan-500/35 bg-cyan-500/10 font-mono font-semibold tracking-wider whitespace-nowrap text-cyan-400 uppercase",
    size === "sm"
      ? "px-1.5 py-0.5 text-2xs leading-none"
      : "px-2 py-0.5 text-xs-plus leading-tight",
    isInteractive &&
      "cursor-pointer transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-black focus-visible:ring-1 focus-visible:ring-cyan-400 focus-visible:outline-none",
    className,
  );

  const iconClass = size === "sm" ? "size-2.5 shrink-0" : "size-3 shrink-0";

  if (isInteractive) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={tooltipText}
        aria-label={tooltipText}
        className={baseClasses}
      >
        <Gauge aria-hidden="true" className={iconClass} />
        <span>{analyzer.code}</span>
        <ArrowDownRight aria-hidden="true" className={iconClass} />
      </button>
    );
  }

  return (
    <span title={label} className={baseClasses}>
      <Gauge aria-hidden="true" className={iconClass} />
      <span>{analyzer.code}</span>
    </span>
  );
}
