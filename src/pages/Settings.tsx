import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Sliders, User, Database } from "lucide-react";
import { useT } from "@/hooks";
import {
  ProfileSection,
  DisplaySection,
  TargetAllocationSection,
  DataRefreshSection,
  DataManagementSection,
  SettingsMobileJumpBar,
  SettingsDesktopOutline,
  type SettingsSectionId,
  type SettingsSectionItem,
} from "@/components/settings";

const VALID_SECTIONS: readonly SettingsSectionId[] = [
  "app",
  "investment",
  "data",
];

function parseSettingsSection(raw: string | null): SettingsSectionId {
  return VALID_SECTIONS.includes(raw as SettingsSectionId)
    ? (raw as SettingsSectionId)
    : "app";
}

function getSectionDomId(id: SettingsSectionId): string {
  return `settings-section-${id}`;
}

function getScrollBehavior(): ScrollBehavior {
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return "auto";
  }
  return "smooth";
}

function scrollAndFocusSection(id: SettingsSectionId): void {
  const el = document.getElementById(getSectionDomId(id));
  if (!el) return;
  el.scrollIntoView?.({ behavior: getScrollBehavior(), block: "start" });
  el.focus?.({ preventScroll: true });
}

export function SettingsPage() {
  const t = useT();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeSection, setActiveSection] = useState<SettingsSectionId>(() =>
    parseSettingsSection(tabParam),
  );

  const jumpLockUntilRef = useRef(0);
  const skipNextParamEffectRef = useRef(false);
  const prevTabParamRef = useRef<string | null>(tabParam);
  const didInitialDeepLinkRef = useRef(false);

  const sections: SettingsSectionItem[] = [
    {
      id: "app",
      domId: getSectionDomId("app"),
      code: "01",
      label: t.settings_tab_app,
      icon: Sliders,
      subs: [t.settings_sub_display, t.settings_sub_refresh],
    },
    {
      id: "investment",
      domId: getSectionDomId("investment"),
      code: "02",
      label: t.settings_tab_investment,
      icon: User,
      subs: [t.settings_sub_target, t.settings_sub_profile],
    },
    {
      id: "data",
      domId: getSectionDomId("data"),
      code: "03",
      label: t.settings_tab_data,
      icon: Database,
      subs: [t.settings_sub_storage, t.settings_sub_danger],
    },
  ];

  // 초기 ?tab= 딥링크(비기본 섹션) 및 외부 내비게이션(뒤로가기 등) 변경 시에만 스크롤 & 포커스 이동
  useEffect(() => {
    const requested = parseSettingsSection(tabParam);
    const paramChanged = prevTabParamRef.current !== tabParam;
    prevTabParamRef.current = tabParam;

    if (skipNextParamEffectRef.current) {
      skipNextParamEffectRef.current = false;
      return;
    }

    const shouldHandleInitialDeepLink =
      !didInitialDeepLinkRef.current && requested !== "app";

    if (!shouldHandleInitialDeepLink && !paramChanged) {
      return;
    }

    didInitialDeepLinkRef.current = true;
    jumpLockUntilRef.current = Date.now() + 650;
    scrollAndFocusSection(requested);
    const rafId = window.requestAnimationFrame(() => {
      setActiveSection(requested);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [tabParam]);

  // 결정론적 rAF Scroll-Spy: 뷰포트 내 모든 섹션 좌표를 매 스크롤마다 일관되게 계산 (고착 방지)
  useEffect(() => {
    let rafId: number | null = null;

    const evaluateActiveSection = () => {
      rafId = null;
      if (Date.now() < jumpLockUntilRef.current) return;

      const doc = document.documentElement;
      if (
        window.innerHeight + window.scrollY >= doc.scrollHeight - 48 &&
        doc.scrollHeight > window.innerHeight
      ) {
        setActiveSection("data");
        return;
      }

      const thresholdPx = 140;
      let current: SettingsSectionId = "app";
      for (const id of VALID_SECTIONS) {
        const el = document.getElementById(getSectionDomId(id));
        if (el && el.getBoundingClientRect().top <= thresholdPx) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const jumpToSection = useCallback(
    (id: SettingsSectionId) => {
      jumpLockUntilRef.current = Date.now() + 650;
      setActiveSection(id);
      scrollAndFocusSection(id);

      const expectedParam = id === "app" ? null : id;
      if (tabParam !== expectedParam) {
        skipNextParamEffectRef.current = true;
        setSearchParams(
          (prev) => {
            const next = new URLSearchParams(prev);
            if (expectedParam === null) {
              next.delete("tab");
            } else {
              next.set("tab", expectedParam);
            }
            return next;
          },
          { replace: true },
        );
      }
    },
    [setSearchParams, tabParam],
  );

  return (
    <div className="space-y-4 md:space-y-6">
      {/* 페이지 헤더 */}
      <h1 className="text-2xl font-bold tracking-tight text-balance text-white md:text-3xl">
        {t.settings_title}
      </h1>

      <SettingsMobileJumpBar
        sections={sections}
        activeSection={activeSection}
        navLabel={t.settings_outline_nav}
        onSelect={jumpToSection}
      />

      {/* 데스크톱 2열: 좌측 고정 아웃라인 레일 + 우측 단일 스크롤 워크스페이스 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[220px_1fr] lg:gap-8">
        <SettingsDesktopOutline
          sections={sections}
          activeSection={activeSection}
          navLabel={t.settings_outline_nav}
          onSelect={jumpToSection}
        />

        {/* 우측 단일 스크롤 워크스페이스 */}
        <div className="min-w-0 space-y-8">
          {/* 01 // 앱 설정 */}
          <section
            id={sections[0].domId}
            tabIndex={-1}
            aria-labelledby="settings-heading-app"
            className="scroll-mt-28 space-y-4 focus:outline-none lg:scroll-mt-20"
          >
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 font-mono">
              <span className="text-xs font-bold text-amber-400">
                01 //
              </span>
              <h2
                id="settings-heading-app"
                className="text-sm font-bold tracking-wide text-zinc-200"
              >
                {t.settings_tab_app}
              </h2>
            </div>
            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-6">
              <div className="xl:col-span-5">
                <DisplaySection />
              </div>
              <div className="xl:col-span-7">
                <DataRefreshSection />
              </div>
            </div>
          </section>

          {/* 02 // 투자 정보 */}
          <section
            id={sections[1].domId}
            tabIndex={-1}
            aria-labelledby="settings-heading-investment"
            className="scroll-mt-28 space-y-4 focus:outline-none lg:scroll-mt-20"
          >
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 font-mono">
              <span className="text-xs font-bold text-amber-400">
                02 //
              </span>
              <h2
                id="settings-heading-investment"
                className="text-sm font-bold tracking-wide text-zinc-200"
              >
                {t.settings_tab_investment}
              </h2>
            </div>
            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-6">
              <div className="xl:col-span-5">
                <TargetAllocationSection />
              </div>
              <div className="xl:col-span-7">
                <ProfileSection />
              </div>
            </div>
          </section>

          {/* 03 // 데이터 · 백업 */}
          <section
            id={sections[2].domId}
            tabIndex={-1}
            aria-labelledby="settings-heading-data"
            className="scroll-mt-28 space-y-4 focus:outline-none lg:scroll-mt-20"
          >
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2 font-mono">
              <span className="text-xs font-bold text-amber-400">
                03 //
              </span>
              <h2
                id="settings-heading-data"
                className="text-sm font-bold tracking-wide text-zinc-200"
              >
                {t.settings_tab_data}
              </h2>
            </div>
            <DataManagementSection />
          </section>
        </div>
      </div>
    </div>
  );
}
