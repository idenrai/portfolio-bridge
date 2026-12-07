# Portfolio Bridge — Application Overview

## Purpose

Portfolio Bridge is a privacy-first, multi-currency portfolio management web application.
Users can track and analyze financial assets across Korea, Japan, the US, and Germany from a single dashboard.
All user data is stored in browser `localStorage` only — no server-side storage, no account required.

Portfolio Bridge는 프라이버시 우선 원칙으로 설계된 다통화 포트폴리오 관리 웹 애플리케이션입니다.
한국·일본·미국·독일의 금융 자산을 하나의 대시보드에서 추적하고 분석할 수 있습니다.
모든 사용자 데이터는 브라우저 `localStorage`에만 저장되며 서버 저장소나 계정이 필요하지 않습니다.

## Key Features

| Feature | Description |
| --- | --- |
| Unified Dashboard | KPI bar, allocation charts, holdings table, rebalance suggestions, auto insights |
| Asset Management | Yahoo Finance ticker search, manual entry, AI classification, CSV import/export, display scope |
| Investment Gurus | 24 guru personas, ideal allocation comparison, 6 quantitative analyzers, AI prompt generation with dynamic asset scoping |
| AI Portfolio Analysis | Structured prompts for ChatGPT / Claude / Gemini / Grok |
| Auto Insights | Alerts for overweight, large losses, low cash, currency overexposure |
| Multi-language | Korean / English / 日本語 / Deutsch with instant switch |
| FIRE Planner | Project portfolio growth to FIRE based on safe withdrawal rates |
| Google Drive Backup | Optional sync of localStorage data to the user's own Google Drive |

| 기능 | 설명 |
| --- | --- |
| 통합 대시보드 | KPI 바, 배분 차트, 보유 종목 테이블, 리밸런싱 제안, 자동 인사이트 |
| 자산 관리 | Yahoo Finance 종목 검색, 수동 등록, AI 카테고리 분류, CSV 가져오기·내보내기, 표시 범위 설정 |
| 투자 구루 | 24명의 구루 페르소나, 이상적 배분 비교, 6종 정량 채점기, 상담 종목 동적 선택 AI 프롬프트 생성 |
| AI 포트폴리오 분석 | ChatGPT / Claude / Gemini / Grok에 바로 붙여넣을 구조화 프롬프트 |
| 자동 인사이트 | 과대비중·큰 손실·현금 부족·환 노출 초과 자동 감지 경고 |
| 다국어 | 한국어 / English / 日本語 / Deutsch 즉시 전환 |
| FIRE 플래너 | 안전 인출률을 기반으로 FIRE 달성까지의 포트폴리오 성장 시뮬레이션 |
| Google Drive 백업 | localStorage 데이터를 사용자 개인 Google Drive에 선택적 동기화 |

## Architecture

The app runs as a React SPA with client-side caching (TanStack Query + Zustand 5) and resilient Edge Runtime API proxies.

앱은 클라이언트 측 비동기 캐싱(TanStack Query + Zustand 5 Granular Selector) 및 복원력 높은 엣지 런타임 API 프록시를 갖춘 React SPA로 동작합니다.

```text
Local dev (Vite)                       Vercel deployment
┌──────────────────────────────┐    ┌──────────────────────────────────┐
│ React 19 SPA                 │    │ React 19 SPA (Static CDN)        │
│ TanStack Query + Zustand 5   │    │ TanStack Query + Zustand 5       │
│ Vite dev API proxy plugin    │    │ Vercel Edge Runtime Functions    │
│ (`vite/devApiProxy.ts` →     │    │ (`api/proxy, fred, health` +     │
│  executes `api/*.ts` directly)│   │  `api/_lib/{http,yahooCrumb}`)  │
└──────────────┬───────────────┘    └────────────────┬─────────────────┘
               └───────────────────┬─────────────────┘
                                   ↓
                   Yahoo Finance & FRED St. Louis API
```

`yahooFetch()` in `src/utils/yahoo/yahooCore.ts` and FRED utilities auto-detect the runtime and route requests accordingly.

`yahooFetch()` 및 FRED 관련 유틸리티는 런타임을 자동 감지하여 적절한 프록시 엔드포인트로 요청을 전달합니다.

## Routing

앱의 라우트 구성입니다.

| Route | Page | Component |
| --- | --- | --- |
| `/` | Dashboard | `src/pages/Dashboard.tsx` |
| `/assets` | Asset Management | `src/pages/Assets.tsx` |
| `/gurus` | Investment Gurus | `src/pages/Gurus.tsx` |
| `/fire` | FIRE Planner | `src/pages/FirePlanner.tsx` |
| `/settings` | Settings | `src/pages/Settings.tsx` |
| `/about` | About | `src/pages/About.tsx` |

## State Management

All global state uses Zustand 5 with `persist` middleware (localStorage) and granular selector subscriptions alongside TanStack Query for server state. Store files live in `src/stores/`.

모든 전역 상태는 `persist` 미들웨어(localStorage)를 사용하는 Zustand 5 스토어(Granular Selector 최적화 적용) 및 서버 상태를 위한 TanStack Query로 관리됩니다. 스토어 파일은 `src/stores/`에 위치합니다.

| Store | File | Purpose |
| --- | --- | --- |
| `useAssetStore` | `useAssetStore.ts` | Asset list / 자산 목록 |
| `useBrokerStore` | `useBrokerStore.ts` | Broker accounts / 브로커 계좌 |
| `useFireStore` | `useFireStore.ts` | FIRE simulation inputs & preferences / FIRE 시뮬레이터 설정 |
| `useSettingsStore` | `useSettingsStore.ts` | Currency, exchange rates, target allocations / 통화·환율·목표 배분 |
| `useProfileStore` | `useProfileStore.ts` | User profile / 사용자 프로필 |
| `useLanguageStore` | `useLanguageStore.ts` | Active locale / 현재 언어 |
| `useSnapshotStore` | `useSnapshotStore.ts` | Portfolio value history / 포트폴리오 가치 이력 |
| `useGuruSessionStore` | `useGuruSessionStore.ts` | Guru AI chat sessions / 구루 AI 채팅 세션 |
| `useGoogleDriveStore` | `useGoogleDriveStore.ts` | Google Drive auth state / Google Drive 인증 상태 |

Storage keys are defined in `src/constants/storage.ts`. Global store subscriptions (`useLanguageStore` ↔ `useSettingsStore`) and currency formatter language lookup are wired idempotently via `initAppSideEffects()` in `src/app/initApp.ts` (called from `src/main.tsx`). Domain-shared portfolio components (e.g., `TargetAllocationModal`) reside in `src/components/portfolio/`, and ESLint (`eslint.config.js`) enforces one-way architectural layer boundaries (`no-restricted-imports`).

스토리지 키는 `src/constants/storage.ts`에 정의되어 있습니다. 전역 스토어 구독 연동(`useLanguageStore` ↔ `useSettingsStore`)과 통화 포매터 언어 조회는 `src/app/initApp.ts`의 `initAppSideEffects()`에서 멱등하게 초기화됩니다(`src/main.tsx` 호출). 다중 도메인 공용 포트폴리오 컴포넌트(`TargetAllocationModal`)는 `src/components/portfolio/`에 분리되어 있으며, `eslint.config.js`의 `no-restricted-imports` 규칙으로 계층 경계가 기계적으로 강제됩니다.

## App Layout

All pages (`/`, `/assets`, `/gurus`, `/fire`, `/settings`, `/about`) utilize a unified 100% full-width responsive layout inside `Layout.tsx`, preventing horizontal container jitter across tab transitions and maximizing data visibility on large monitors.

모든 페이지(`/`, `/assets`, `/gurus`, `/fire`, `/settings`, `/about`)는 `Layout.tsx` 내에서 통일된 100% 전폭 반응형 레이아웃을 사용하여 탭 전환 시 시야가 흔들리는 현상을 방지하고 와이드 디스플레이의 공간을 극대화합니다.

| Component | Location | Role |
| --- | --- | --- |
| `Layout` | `components/layout/Layout.tsx` | Root shell (header + full-width content area + bottom nav) / 루트 셸 |
| `Header` | `components/layout/Header.tsx` | Top bar (logo, global navigation, language dropdown) / 상단 GNB 바 |
| `BottomNav` | `components/layout/BottomNav.tsx` | Mobile bottom navigation bar with icons, compact labels, and keyboard focus rings / 아이콘·컴팩트 라벨·포커스 링을 갖춘 모바일 하단 내비게이션 |
| `ScrollToTop` | `components/layout/ScrollToTop.tsx` | Scroll restoration on route change / 라우트 이동 시 스크롤 상단 복원 |

## Design System & Aesthetics

Portfolio Bridge adopts a **Bloomberg Terminal-inspired aesthetic**:
- **High Information Density (`DENSITY: 9`)**: Clear readability floor (`text-xs` 12px for standard labels/copy, `text-xs-plus` 11px CJK compact floor, `text-2xs` 10px ASCII-only micro badges; sub-10px fonts forbidden), dense tabular layouts, and efficient screen real estate utilization.
- **Monospace Typography**: `Fira Code` (`font-mono`) as the primary data font for tickers, quantities, monetary amounts, percentages, and status badges.
- **Terminal Color Palette**: Terminal Amber (`amber-400` / `#f59e0b`) as the primary highlight color, Terminal Cyan (`cyan-400`) for high-contrast accents, and Zinc (`zinc-100` to `zinc-950`) / pure black surfaces. Legacy decorative colors (`indigo`, `purple`, `violet`) are strictly excluded.
- **Sharp Geometry & Hairline Borders (`rounded-none`)**: Crisp right-angle corners without rounded borders (`rounded-none`), 1px hairline borders (`border-zinc-800`), bracketed terminal signage (`[FIRE REACHED]`, `[action]`), and clean focus rings. Non-terminal decorative aura/blur effects (`blur-2xl`, glassmorphism) are prohibited.

Portfolio Bridge는 **블룸버그 단말기(Bloomberg Terminal) 감성의 디자인 시스템**을 엄격히 적용합니다:
- **초고밀도 정보 표현 (`DENSITY: 9`)**: 가독성 하한선 기반의 조밀한 폰트 스케일(`text-xs` 12px 표준 라벨/보조문, `text-xs-plus` 11px CJK·표 컴팩트 하한선, `text-2xs` 10px 영문 배지 한정; 10px 미만 금지), 표 형식 데이터 레이아웃, 와이드 디스플레이의 공간 효율 극대화.
- **모노스페이스 타이포그래피**: 티커, 수량, 평가액, 수익률 및 상태 배지에 `Fira Code`(`font-mono`) 고정폭 글꼴 사용.
- **터미널 전용 컬러 팔레트**: 메인 하이라이트로 터미널 앰버(`amber-400` / `#f59e0b`), 고대비 액센트로 터미널 시안(`cyan-400`), 징크(`zinc-100`~`zinc-950`) 및 칠흑색(`bg-black`) 서피스 사용. 비-터미널 장식성 색상(`indigo`, `purple`, `violet`) 전면 배제.
- **칼각 직각 기하학 및 1px 헤어라인 (`rounded-none`)**: 둥근 모서리를 배제한 완전 직각 모서리(`rounded-none`), 1px 헤어라인 테두리(`border-zinc-800`), 각괄호 터미널 사이니지(`[FIRE REACHED]`, `[action]`), 직각 포커스 링. 장식성 블러 오라(`blur-2xl`) 및 글래스모피즘 전면 금지.

## Privacy Model

- No backend, no database, no user accounts.
- All data lives in browser `localStorage`.
- Yahoo Finance and FRED requests are proxied — the proxy does **not** receive or store portfolio data.
- Google Drive integration is optional; data is stored in the user's own Drive folder.
- AI prompts are generated client-side and placed in clipboard — never transmitted by the app.

- 백엔드, 데이터베이스, 사용자 계정 없음.
- 모든 데이터는 브라우저 `localStorage`에 저장.
- Yahoo Finance 및 FRED 요청은 프록시를 통하지만, 프록시는 포트폴리오 데이터를 받거나 저장하지 않음.
- Google Drive 연동은 선택사항이며, 데이터는 사용자 본인의 Drive 폴더에 저장.
- AI 프롬프트는 클라이언트에서 생성되어 클립보드에 저장되며 앱이 전송하지 않음.

## Document Index

설계 문서 목록입니다.

| Document | Path | Contents |
| --- | --- | --- |
| Overview / 전체 개요 | `doc/overview.md` | App concept, routing, state, privacy |
| Dashboard / 대시보드 | `doc/pages/dashboard.md` | Dashboard page spec |
| Asset Management / 자산 관리 | `doc/pages/assets.md` | Asset management page spec |
| Gurus / 투자 구루 | `doc/pages/gurus.md` | Gurus page + analyzers |
| FIRE Planner / FIRE 플래너 | `doc/pages/fire.md` | FIRE projection & compounding simulation |
| Settings / 설정 | `doc/pages/settings.md` | Settings page + user profile |
| AI Prompts / AI 프롬프트 | `doc/features/ai-prompts.md` | AI prompt system |
| i18n / 다국어 | `doc/features/i18n.md` | i18n system + translation guide |
| Yahoo Finance | `doc/system/yahoo-finance.md` | Yahoo Finance & FRED proxy integration |

## AI Engineering Workflows

The repository maintains Single Source of Truth (SSoT) guidelines under `.agents/` to coordinate AI-assisted development across frontend, backend, and prompt engineering domains.

본 저장소는 프론트엔드, 백엔드 및 프롬프트 엔지니어링 전반에 걸친 AI 페어 프로그래밍을 조율하기 위해 `.agents/` 디렉토리 아래에 단일 진실 공급원(SSoT) 가이드라인을 유지 관리합니다.

### Available Engineering Workflows

| Workflow | Activation | Primary Focus |
| :--- | :--- | :--- |
| Frontend Engineering | `/frontend` | UI/UX components, Tailwind CSS v4 canonical styling, accessibility, and Zustand 5 state integration. |
| Backend Engineering | `/backend` | Vercel Edge Runtime proxies, privacy-first stateless architecture, and zero-trust validation. |
| Prompt Engineering | `/prompt` | Guru persona frameworks, multi-account tax wrapper tags, prompt injection protection, and client-side assembly. |
| Code Refactoring | `/refactor` | Clean code, smell elimination, single responsibility decomposition, and behavior-preserving refactoring. |

엔지니어링 작업 영역별 주요 워크플로우 매트릭스:
- 프론트엔드 워크플로우 (`/frontend`): UI/UX 컴포넌트, Tailwind CSS v4 스타일링, 웹 접근성 감사 및 Zustand 5 상태 연동.
- 백엔드 워크플로우 (`/backend`): Vercel Edge Runtime 프록시, 무상태 프라이버시 아키텍처 및 제로 트러스트 검증.
- 프롬프트 엔지니어링 워크플로우 (`/prompt`): 구루 페르소나 분석 프레임워크, 다계좌 절세 래퍼 태그, 프롬프트 인젝션 방어 및 클라이언트 사이드 조립.
- 코드 리팩토링 워크플로우 (`/refactor`): 클린 코드, 코드 스멜 제거, 단일 책임 원칙(SRP)에 따른 컴포넌트 분해 및 행위 보존 리팩토링.

## Build & Bundle Optimization (`vite.config.ts`)

The production build employs Rollup `manualChunks` partitioning in `vite.config.ts` to prevent oversized vendor bundles:
- `vendor-react`: `react`, `react-dom`, `react-router-dom`
- `vendor-query`: `@tanstack/react-query`
- `vendor-date`: `date-fns`
- `app-i18n`: All translation dictionary files under `src/i18n/`

This optimization reduced the main `index.js` bundle size from 613.9 kB to 78.17 kB (an 87% reduction), eliminating Vite's 500 kB chunk warning and maximizing initial load performance and browser cache efficiency.

프로덕션 빌드는 대형 벤더 번들 생성을 방지하기 위해 `vite.config.ts`의 Rollup `manualChunks` 분할 전략을 사용합니다:
- `vendor-react`: `react`, `react-dom`, `react-router-dom`
- `vendor-query`: `@tanstack/react-query`
- `vendor-date`: `date-fns`
- `app-i18n`: `src/i18n/` 하위의 모든 다국어 사전 파일

이 최적화를 통해 메인 `index.js` 번들 크기가 613.9 kB에서 78.17 kB로 87% 대폭 감축되었으며, Vite의 500 kB 청크 경고가 완전히 해소되고 초기 로드 속도와 브라우저 캐시 재사용성이 극대화되었습니다.

## Pure Calculation & Shared UI Primitives

1. **Pure Calculation Extraction (`src/utils/calc/calculations.ts`)**: Extracted `mergeHoldingsByTicker`, `calculateCurrencyExposure`, and `calculateCurrencyScenarios` as standalone pure functions from the monolithic `calculateSummary` function, improving testability and code reuse.
2. **Shared Dropdown Positioning Hook (`src/hooks/useDropdownPosition.ts`)**: Extracted dynamic fixed-coordinate calculation and window/scroll event listeners into a reusable hook, eliminating duplicated positioning logic across `CustomSelect` and `MultiSelect`.

1. **순수 연산 함수 분리 (`src/utils/calc/calculations.ts`)**: 거대했던 `calculateSummary` 함수로부터 `mergeHoldingsByTicker`(티커별 종목 합산), `calculateCurrencyExposure`(통화별 노출액 계산), `calculateCurrencyScenarios`(환율 변동 시나리오 연산)를 독립 순수 함수로 추출하여 테스트 용이성과 재사용성을 향상했습니다.
2. **공용 드롭다운 포지셔닝 훅 (`src/hooks/useDropdownPosition.ts`)**: `CustomSelect` 및 `MultiSelect`에 중복되어 있던 fixed 뷰포트 좌표 계산과 스크롤/리사이즈 이벤트 리스너 로직을 단일 커스텀 훅으로 추출하여 유지보수성을 강화했습니다.

