import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils";

export type SettingsSectionId = "app" | "investment" | "data";

export interface SettingsSectionItem {
  id: SettingsSectionId;
  domId: string;
  code: string;
  label: string;
  icon: LucideIcon;
  subs: [string, string];
}

interface SettingsOutlineNavProps {
  sections: SettingsSectionItem[];
  activeSection: SettingsSectionId;
  navLabel: string;
  onSelect: (id: SettingsSectionId) => void;
}

/**
 * 모바일 전용 인라인 점프 바 (상단 GNB와 겹치는 박스 탭을 배제한 언더라인 목차)
 */
export function SettingsMobileJumpBar({
  sections,
  activeSection,
  navLabel,
  onSelect,
}: SettingsOutlineNavProps) {
  return (
    <nav
      aria-label={navLabel}
      className="sticky top-14 z-30 -mx-3 flex items-center gap-4 overflow-x-auto border-b border-zinc-800 bg-black/95 px-3 font-mono sm:-mx-4 sm:px-4 md:-mx-6 md:px-6 lg:hidden"
    >
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            aria-current={isActive ? "location" : undefined}
            onClick={() => onSelect(sec.id)}
            className={cn(
              "-mb-px inline-flex min-h-11 shrink-0 cursor-pointer items-center border-b-2 px-0.5 py-2 text-xs whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none",
              isActive
                ? "border-amber-400 font-bold text-amber-300"
                : "border-transparent font-medium text-zinc-400 hover:text-zinc-200",
            )}
          >
            <span
              className={cn(
                "mr-1.5 tabular-nums",
                isActive ? "text-amber-400" : "text-zinc-400",
              )}
            >
              {sec.code}
            </span>
            <span>{sec.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/**
 * 데스크톱 전용 좌측 고정 아웃라인 레일 (상단 가로 탭과 직교하는 세로 계층 목차)
 */
export function SettingsDesktopOutline({
  sections,
  activeSection,
  navLabel,
  onSelect,
}: SettingsOutlineNavProps) {
  return (
    <aside className="hidden lg:sticky lg:top-20 lg:block">
      <nav aria-label={navLabel} className="border-l border-zinc-800">
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              aria-current={isActive ? "location" : undefined}
              onClick={() => onSelect(sec.id)}
              className={cn(
                "-ml-px flex w-full cursor-pointer flex-col border-l-2 py-2.5 pr-2 pl-3.5 text-left transition-colors focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none",
                isActive
                  ? "border-amber-400 bg-amber-500/5 text-amber-300"
                  : "border-transparent text-zinc-400 hover:border-zinc-600 hover:text-zinc-200",
              )}
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold">
                <span
                  className={cn(
                    "tabular-nums",
                    isActive ? "text-amber-400" : "text-zinc-400",
                  )}
                >
                  {sec.code}
                </span>
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate">{sec.label}</span>
              </div>
              <p
                className={cn(
                  "mt-1 truncate pl-5 text-xs",
                  isActive ? "text-zinc-300" : "text-zinc-400",
                )}
              >
                {sec.subs.join(" / ")}
              </p>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
