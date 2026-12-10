# Settings Page

| Item | Value |
| --- | --- |
| Route | `/settings` |
| Component | `src/pages/Settings.tsx` |
| Section components | `src/components/settings/` (`SettingsOutlineNav`, `DisplaySection`, `TargetAllocationSection`, `ProfileSection`, `DataRefreshSection`, `DataManagementSection`) |
| Stores | `useSettingsStore`, `useProfileStore`, `useGoogleDriveStore` |

## Page Structure

`Settings.tsx` acts as a 100% full-width responsive single-scroll workspace (`space-y-4 md:space-y-6`) without nested horizontal box tabs, pairing `SettingsOutlineNav` (an orthogonal `220px` sticky vertical outline rail on `lg:`, plus a `sticky top-14` inline underline jump bar on `< lg`) and a deterministic `requestAnimationFrame` Scroll-Spy across three numbered sections (`?tab=` deep-link scroll + focus transfer with StrictMode-safe initial mount and `prefers-reduced-motion` support; sections use `scroll-mt-28 lg:scroll-mt-20`):
- **Section `01` (`#settings-section-app` / `?tab=app` — App Preferences)**: `DisplaySection` (base currency + UI language, `xl:col-span-5`) and `DataRefreshSection` (exchange rates & quote refresh, `xl:col-span-7`).
- **Section `02` (`#settings-section-investment` / `?tab=investment` — Investment)**: `TargetAllocationSection` (target weights, `xl:col-span-5`) and `ProfileSection` (investor profile & multi-year plans for AI prompts, `xl:col-span-7`).
- **Section `03` (`#settings-section-data` / `?tab=data` — Data & Backup)**: `DataManagementSection`, split into a **Local Storage Status** card, a 2-column **Google Drive Sync + Local JSON Backup** grid, and an isolated **Danger Zone** card for full local reset.

`Settings.tsx`는 상단 전역 탭과 겹치는 중첩 가로 박스 탭을 제거하고, 좌측 고정 아웃라인 목차(`lg:` 이상 `220px` sticky 레일 + `IntersectionObserver` Scroll-Spy, 모바일 인라인 언더라인 점프 바)와 우측 단일 스크롤 워크스페이스(`01 //`, `02 //`, `03 //`)로 구성됩니다(`?tab=` 딥링크 진입 시 해당 구역으로 자동 스크롤):
- **섹션 `01` (`#settings-section-app` / `?tab=app` — 앱 설정)**: `DisplaySection` (표시 화폐 + 표시 언어 통합, `xl:col-span-5`) 및 `DataRefreshSection` (환율·시세 갱신, `xl:col-span-7`).
- **섹션 `02` (`#settings-section-investment` / `?tab=investment` — 투자 정보)**: `TargetAllocationSection` (목표 비중 배분, `xl:col-span-5`) 및 `ProfileSection` (투자자 프로필·장기 계획, `xl:col-span-7`).
- **섹션 `03` (`#settings-section-data` / `?tab=data` — 데이터 · 백업)**: `DataManagementSection` — **로컬 저장소 상태** 카드, 2열 **Google Drive 동기화 + 로컬 JSON 백업** 카드, 그리고 시각적으로 격리된 **위험 구역(전체 데이터 초기화)** 카드로 구성됩니다.

1. **DisplaySection**: Base display currency and interface language configuration.
2. **TargetAllocationSection**: Portfolio target allocation view, sum indicator, and launch point for `TargetAllocationModal`.
3. **ProfileSection**: Investor profile and long-term financial plans for AI prompt injection.
4. **DataRefreshSection**: Market quote and exchange rate auto-refresh controls & status.
5. **DataManagementSection**: Storage persistence diagnostics, Google Drive backup/restore, local JSON backup/restore, and an isolated Danger Zone for full data reset.

---

## Target Asset Allocation

**Store**: `useSettingsStore.targetAllocations`
**Component**: `TargetAllocationSection` (`src/components/settings/TargetAllocationSection.tsx`) & `TargetAllocationModal` (`src/components/portfolio/TargetAllocationModal.tsx`)

Displays configured portfolio target percentage chips across categories (growth, dividend, value, index, bond, reit, cash, crypto, commodity) and the cumulative allocation sum indicator (emerald if exactly 100%, rose otherwise).
Opening the target allocation modal (`TargetAllocationModal`) allows editing percentages with real-time 100% sum validation, Enter shortcut handling, and instant persistence to `useSettingsStore`. Changes synchronize seamlessly across Dashboard, Settings, and Custom Guru.

카테고리별(성장, 배당, 가치, 인덱스, 채권, 리츠, 현금성, 암호화폐, 원자재) 포트폴리오 목표 비중 칩과 합계 인디케이터(100% 충족 시 에메랄드, 미충족 시 로즈)를 표시합니다.
목표 설정 버튼 클릭 시 `TargetAllocationModal`이 열려 실시간 100% 합계 검증, Enter 키 단축 저장 기능과 함께 `useSettingsStore`에 즉시 저장됩니다. 대시보드, 설정 페이지, 맞춤 구루 간에 완벽하게 실시간 동기화됩니다.

---

## User Profile

**Store**: `useProfileStore` (`src/stores/useProfileStore.ts`)
**Component**: `ProfileSection` (`src/components/settings/ProfileSection.tsx`)

Purpose: personal context injected into AI guru prompts. Stored in localStorage only — never transmitted.

목적: AI 구루 프롬프트에 주입되는 개인 맥락 정보입니다. localStorage에만 저장되며 외부로 전송되지 않습니다.

### Fields

| Field | Type | UI Control | Description |
| --- | --- | --- | --- |
| `nickname` | `string` | `<input type="text">` | Name for gurus to address the investor / 구루가 투자자를 부를 이름 |
| `age` | `number \| null` | `<input type="number">` | Investor age / 투자자 나이 |
| `annualIncome` | `number \| null` | `<input type="number">` | Annual income in baseCurrency / 연소득 |
| `monthlyBudget` | `number \| null` | `<input type="number">` | Monthly investment budget / 월 투자 예산 |
| `plan3y` | `string` | `AutoResizeTextarea` | 3-year investment plan / 3년 투자 계획 |
| `plan5y` | `string` | `AutoResizeTextarea` | 5-year investment plan / 5년 투자 계획 |
| `plan10y` | `string` | `AutoResizeTextarea` | 10-year investment plan / 10년 투자 계획 |
| `notes` | `string` | `AutoResizeTextarea` | Notes / caveats / 특이사항·유의점 |

### AutoResizeTextarea

`plan3y`, `plan5y`, `plan10y`, `notes` fields use the shared `AutoResizeTextarea` component defined in `src/components/common/AutoResizeTextarea.tsx`.
It automatically grows in height as content is typed, using `useRef` + `useEffect` to set `height = scrollHeight`.

`plan3y`, `plan5y`, `plan10y`, `notes` 필드는 `src/components/common/AutoResizeTextarea.tsx`에 정의된 공통 `AutoResizeTextarea` 컴포넌트를 사용합니다.
입력 내용이 늘어나면 `useRef` + `useEffect`를 통해 `height = scrollHeight`로 자동 높이 조정됩니다.

### Prompt Injection Protection

Free-text fields are wrapped in `[INVESTOR DATA START]` / `[INVESTOR DATA END]` markers
when injected into AI prompts to prevent prompt injection.

자유 입력 필드는 AI 프롬프트에 주입될 때 `[INVESTOR DATA START]` / `[INVESTOR DATA END]` 마커로 감싸서
프롬프트 인젝션을 방지합니다.

## Display Currency & Language

**Store**: `useSettingsStore.baseCurrency`, `useLanguageStore.lang`
**Component**: `DisplaySection` (`src/components/settings/DisplaySection.tsx`)

Currency options: `KRW` · `JPY` · `USD` · `EUR` | Language options: `ko` · `en` · `ja` · `de`

All monetary values across the app are converted to and displayed in the selected baseCurrency, while UI labels follow the selected language (synchronized with the top header switcher).

앱 전체의 모든 금액은 선택한 `baseCurrency`로 변환되어 표시되며, 인터페이스 언어 선택기(상단 헤더와 단일 상태 동기화)도 함께 제공합니다.

## Exchange Rates & Price Refresh

**Store**: `useSettingsStore.exchangeRates`
**Component**: `DataRefreshSection` (`src/components/settings/DataRefreshSection.tsx`)
**Hook**: `useExchangeRates` / `usePriceRefresh` / `useDataRefresh`

### Cache & Fast-Fail Strategy

| Condition / 조건 | Behavior / 동작 |
| --- | --- |
| Cache fresh (`staleTime`: 24h) / 캐시 유효 (24시간 이내) | Use cached rates & prices (`retry: 0`) / 캐시 사용 (`retry: 0`) |
| Fetch fails (`429` or upstream error) with prior session data / 조회 실패(`429`·오류), 세션 캐시 존재 | Retain cached values + amber warning (`isCached`) / 기존 캐시 보존 + 경고 배너 |
| Fetch fails without prior cache / 캐시 없는 초기 상태에서 실패 | Keep manual/default values and show error notice / 기본·수동값 유지 및 오류 배너 표시 |
| Manual refresh / 수동 새로고침 | Invalidates React Query caches immediately (`useDataRefresh`) / 즉시 캐시 무효화 및 재조회 |

The refresh button shows: last-updated time, updated count, total asset count, and failed tickers.

새로고침 버튼에는 마지막 업데이트 시간, 업데이트 수, 전체 자산 수, 실패한 티커가 표시됩니다.

## Data Backup & Management

**Store**: `useSettingsStore.targetAllocations`, `useGoogleDriveStore`
**Component**: `DataManagementSection` (`src/components/settings/DataManagementSection.tsx`), composing three dedicated cards: Local Storage Status, 2-column `GoogleDriveSyncPanel` + `LocalBackupPanel`, and an isolated Danger Zone card (`border-rose-500/30`).

Features a top notice banner confirming all data is automatically and securely saved to browser `localStorage` in real time alongside storage persistence diagnostics (`navigator.storage.persist()`).
모든 자산 및 설정 데이터는 브라우저 `localStorage`에 실시간으로 안전하게 자동 저장된다는 상단 안내 배너와 영속성 진단 카드, Google Drive·JSON 백업 2열 카드, 그리고 시각적으로 격리된 위험 구역 카드로 구성됩니다.

### Google Drive Backup & Restore

**Store**: `useGoogleDriveStore`
**Hook**: `useGoogleDrive`

Optional integration to backup and sync localStorage data to the user's personal Google Drive.

localStorage 데이터를 사용자 개인 Google Drive의 비공개 앱 데이터 폴더로 수동/자동 백업 및 복원하는 클라우드 연동 기능입니다.

- Auth via Google OAuth (client-side, zero-knowledge serverless). / Google OAuth 인증 (클라이언트 전용).
- Backup file stored in the user's own Drive folder. / 백업 파일은 사용자 본인의 Google Drive 폴더에 저장됩니다.
- To delete the backup: revoke app access at `myaccount.google.com/permissions`. / 백업 삭제: 해당 페이지에서 앱 접근 권한을 해제할 수 있습니다.

### Local Data Reset

Clears all assets and settings from localStorage after a confirmation dialog.
Triggers `window.location.reload()` to reset the app to its initial state.
Keys cleared: `STORAGE_KEYS.ASSETS`, `STORAGE_KEYS.SETTINGS`, `STORAGE_KEYS.BROKERS`, `STORAGE_KEYS.SNAPSHOTS`, etc.

확인 다이얼로그 후 localStorage에서 모든 자산, 브로커 계좌, 스냅샷 기록, 설정을 일괄 삭제합니다.
`window.location.reload()`를 호출하여 앱을 초기 상태로 재설정합니다.
