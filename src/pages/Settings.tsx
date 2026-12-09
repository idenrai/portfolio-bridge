import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Sliders, User, Database } from "lucide-react";
import { useT } from "@/hooks";
import { cn } from "@/utils";
import {
  ProfileSection,
  DisplaySection,
  TargetAllocationSection,
  DataRefreshSection,
  DataManagementSection,
} from "@/components/settings";

type SettingsTab = "app" | "investment" | "data";

const VALID_TABS: readonly SettingsTab[] = ["app", "investment", "data"];

function parseSettingsTab(raw: string | null): SettingsTab {
  return VALID_TABS.includes(raw as SettingsTab) ? (raw as SettingsTab) : "app";
}

export function SettingsPage() {
  const t = useT();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = parseSettingsTab(searchParams.get("tab"));

  const tabRefs = useRef<Record<SettingsTab, HTMLButtonElement | null>>({
    app: null,
    investment: null,
    data: null,
  });

  const tabs: { id: SettingsTab; code: string; label: string; icon: typeof Sliders }[] = [
    { id: "app", code: "01", label: t.settings_tab_app, icon: Sliders },
    { id: "investment", code: "02", label: t.settings_tab_investment, icon: User },
    { id: "data", code: "03", label: t.settings_tab_data, icon: Database },
  ];

  const selectTab = (tab: SettingsTab) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (tab === "app") {
          next.delete("tab");
        } else {
          next.set("tab", tab);
        }
        return next;
      },
      { replace: true },
    );
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let targetIdx: number | null = null;
    if (e.key === "ArrowRight") {
      targetIdx = (idx + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      targetIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      targetIdx = 0;
    } else if (e.key === "End") {
      targetIdx = tabs.length - 1;
    }
    if (targetIdx !== null) {
      e.preventDefault();
      const targetTab = tabs[targetIdx].id;
      selectTab(targetTab);
      tabRefs.current[targetTab]?.focus();
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-balance text-white md:text-3xl">
          {t.settings_title}
        </h1>

        {/* 3탭 네비게이션 바 (WAI-ARIA Tablist) */}
        <div
          role="tablist"
          aria-label={t.settings_title}
          className="flex flex-wrap items-center gap-1.5 font-mono"
        >
          {tabs.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`settings-tab-${tab.id}`}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`settings-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-none border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:ring-amber-400 focus-visible:outline-none",
                  isSelected
                    ? "border-amber-400 bg-amber-500/15 text-amber-300"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200",
                )}
              >
                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                <span>
                  [ {tab.code}: {tab.label} ]
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 탭 패널 */}
      <div
        id={`settings-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`settings-tab-${activeTab}`}
      >
        {activeTab === "app" && (
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <DisplaySection />
            </div>
            <div className="lg:col-span-7">
              <DataRefreshSection />
            </div>
          </div>
        )}

        {activeTab === "investment" && (
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <TargetAllocationSection />
            </div>
            <div className="lg:col-span-7">
              <ProfileSection />
            </div>
          </div>
        )}

        {activeTab === "data" && <DataManagementSection />}
      </div>
    </div>
  );
}
