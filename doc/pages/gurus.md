# Investment Gurus Page

| Item | Value |
| --- | --- |
| Route | `/gurus` |
| Component | `src/pages/Gurus.tsx` |
| Sub-components | `src/components/gurus/page/`, `src/components/gurus/prompt/`, `src/components/gurus/guide/` |
| Modals | `CustomGuruModal`, `GuruGuideModal` |
| Hooks | `useAnalyzer`, `useGuruFilter`, `useGuruPromptScope`, `useGuruPromptSession` |
| Stores | `useGuruSessionStore`, `useCustomGuruStore` |

## Guru List

24 investment gurus defined in `src/utils/gurus.ts` (`GURU_PROFILES`).

`src/utils/gurus.ts`의 `GURU_PROFILES`에 정의된 24명의 투자 구루입니다.

| ID | Name |
| --- | --- |
| `buffett` | Warren Buffett |
| `munger` | Charlie Munger |
| `lynch` | Peter Lynch |
| `graham` | Benjamin Graham |
| `dalio` | Ray Dalio |
| `lilu` | Li Lu |
| `ackman` | Bill Ackman |
| `burry` | Michael Burry |
| `fisher` | Ken Fisher |
| `cohen` | Steven Cohen |
| `marks` | Howard Marks |
| `klarman` | Seth Klarman |
| `templeton` | John Templeton |
| `soros` | George Soros |
| `wood` | Cathie Wood |
| `druckenmiller` | Stanley Druckenmiller |
| `smith` | Terry Smith |
| `greenblatt` | Joel Greenblatt |
| `piotroski` | Joseph Piotroski |
| `oneil` | William O'Neil |
| `bogle` | John Bogle |
| `swensen` | David Swensen |
| `taleb` | Nassim Taleb |
| `griffin` | Ken Griffin |

Each guru has:

- `idealAllocation`: array of `{ category, targetPercent }` defining the guru's target portfolio mix.
- `style`: English communication style instructions (AI-facing only, not displayed to user).
- `GURU_METADATA` (`src/utils/guruMetadata.ts`): tracks `status` (`"active"` | `"retired"` | `"historical"` — updated as of Dec 2026 with `buffett`, `bogle`, and `swensen` marked `"historical"`/`hist.` and `burry` marked `"retired"`/`closed`), `analyzer` (`code`: `MKT IDX` / `10X PEG` / `DEF 6PT` / `ROCE` / `MAGIC` / `F-SCORE` / `CANSLIM` for the 7 gurus with built-in interactive modules), risk, horizon, and category tags.

각 구루는 다음을 가집니다:

- `idealAllocation`: 구루의 이상적 포트폴리오 배분을 정의하는 `{ category, targetPercent }` 배열.
- `style`: 영문 커뮤니케이션 스타일 지침 (AI 전용, 사용자에게 표시되지 않음).
- `GURU_METADATA` (`src/utils/guruMetadata.ts`): 상태(`"active"` | `"retired"` | `"historical"` — 2026년 12월 기준 `buffett`·`bogle`·`swensen` `hist.` 전환 및 `burry` 폐업/`RET` 반영), 전용 분석기 모듈 메타(`analyzer` — 7명의 고유 코드 `MKT IDX`/`10X PEG`/`DEF 6PT`/`ROCE`/`MAGIC`/`F-SCORE`/`CANSLIM`), 위험 성향, 투자 호흡, 카테고리 태그를 관리합니다.

## Guru Display

For each selected guru:

선택한 구루에 대해 다음이 표시됩니다:

| Element | Source |
| --- | --- |
| Status, Since & Category Badges / 상태·연도·카테고리 배지 | `GURU_METADATA[id].status` (`[ HIST ]`, `[ RET ]`, `● ACTIVE`), `GURU_SINCE_YEARS`, primary/secondary tags, interactive `GuruAnalyzerBadge` (quick-scrolls to `#guru-analyzer-section`) |
| Risk & Horizon Spec Grid / 위험 성향·투자 호흡 스펙 | `GURU_METADATA[id].risk` & `horizon` (`t.guru_spec_risk`, `t.guru_spec_horizon`) |
| Philosophy (Principles) / 철학 원칙 | `t.guru_philosophy_<id>` (localized) |
| Quotes / 명언 | `t.guru_quotes_<id>` (localized) |
| Ideal allocation pie chart / 이상적 배분 파이 차트 | `guru.idealAllocation` |
| Radar comparison & Portfolio Sync Score / 레이더 비교·일치도 | User's allocation vs guru's ideal + `syncScore` (`[ PORTFOLIO SYNC XX% ]`) |
| Rebalancing suggestions / 리밸런싱 제안 | Computed from `idealAllocation` vs current |

## AI Prompt Generation

### AI Consultation Prompt Interface / AI 상담 프롬프트 인터페이스 (`GuruAIPromptBanner.tsx`, `GuruPromptCard.tsx`)

The Guru AI consultation interface adopts a high-density, Bloomberg Terminal-compliant segmented tab system replacing multi-step modals:
- **Mode 01: Full Portfolio Review (`[ 01: 전체 포트폴리오 분석 ]`)**: In Amber telemetry styling. Generates an exhaustive portfolio evaluation prompt via `buildGuruPrompt()` or `buildCustomGuruPrompt()`. Copying this prompt automatically saves the current portfolio state as the baseline snapshot.
- **Mode 02: Delta Changes Feedback (`[ 02: 변동사항 피드백 ]`)**: In Emerald telemetry styling. Generates a delta-only prompt via `buildGuruFollowUpPrompt()` focusing strictly on changes since the baseline. Copying this follow-up prompt does NOT overwrite the baseline snapshot, preserving consecutive comparison integrity.
- **Baseline Date & Reset Controls (`[ ↺ 기준점 갱신 ]`)**: When a previous session exists, displays `Base: YYYY-MM-DD` alongside an instant baseline reset button, enabling manual baseline alignment without friction.
- **WAI-ARIA Tab Navigation & Accessibility**: Full keyboard navigation support (<kbd>→</kbd>/<kbd>↓</kbd> next tab, <kbd>←</kbd>/<kbd>↑</kbd> previous tab, <kbd>Home</kbd> first tab, <kbd>End</kbd> last tab) with explicit `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, and `aria-labelledby` bindings.
- **Responsive Terminal Prompt Viewer**: Formatted inside a monospaced terminal viewport (`font-mono text-xs-plus`) with responsive height constraints (`min-h-60 max-h-[55vh] sm:min-h-75`) preventing viewport overflows on mobile screens.

구루 AI 상담 인터페이스는 다단계 모달 대신 블룸버그 단말기 스타일의 고밀도 2-모드 세그먼트 탭 시스템을 적용했습니다:
- **01 모드: 전체 포트폴리오 분석 (`[ 01: 전체 포트폴리오 분석 ]`)**: 앰버 텔레메트리 스타일. `buildGuruPrompt()` 또는 `buildCustomGuruPrompt()`를 통해 포트폴리오 전체 종합 진단 프롬프트를 생성합니다. 이 프롬프트를 복사하면 현재 포트폴리오 상태가 기준 스냅샷으로 자동 저장됩니다.
- **02 모드: 변동사항 피드백 (`[ 02: 변동사항 피드백 ]`)**: 에메랄드 텔레메트리 스타일. 기준 스냅샷 이후의 변경점만 추출하는 델타 전용 프롬프트를 `buildGuruFollowUpPrompt()`로 생성합니다. 이 팔로우업 프롬프트를 복사해도 기준 스냅샷이 덮어써지지 않아 연속적인 비교 정합성이 유지됩니다.
- **기준점 일자 표기 및 수동 갱신 (`[ ↺ 기준점 갱신 ]`)**: 이전 분석 이력이 있는 경우 `Base: YYYY-MM-DD` 배지와 함께 원클릭 기준점 갱신 버튼을 노출하여 간편하게 새 기준점을 지정할 수 있습니다.
- **WAI-ARIA 탭 내비게이션 및 웹 접근성**: 화살표 키(<kbd>→</kbd>/<kbd>↓</kbd>, <kbd>←</kbd>/<kbd>↑</kbd>) 및 <kbd>Home</kbd>/<kbd>End</kbd> 키를 통한 키보드 탐색과 포커스 이동을 완벽 지원하며, `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-labelledby` 표준을 준수합니다.
- **반응형 터미널 프롬프트 뷰어**: 고밀도 터미널 뷰포트(`font-mono text-xs-plus`) 내에 반응형 높이 제약(`min-h-60 max-h-[55vh] sm:min-h-75`)을 두어 모바일 화면에서도 뷰포트 스크롤 이탈 없이 편안하게 프롬프트를 확인하고 복사할 수 있습니다.

### Consultation Holdings Selector / 상담 종목 선택 (`GuruAIPromptBanner.tsx`)

- **Default Scoping / 기본 스코프**: Initialized via `usePortfolio({ scope: "guru" })`, automatically including assets with `all` and `guru_only` visibilities while excluding `dashboard_only` (e.g., gold, crypto) and `hidden` assets to prevent repetitive divestment advice from gurus.
- **Dynamic Selection Accordion / 동적 선택 아코디언**: An accordion panel accessible via `[ 🎛️ Consultation Assets (X/Y) ]` allows users to dynamically check or uncheck individual positions for AI analysis without altering global visibility settings.
- **Real-time Recalculation / 실시간 재연산**: Toggling holdings immediately recalculates the portfolio summary and allocations via `calculateSummary()`, updating both the generated AI prompt and the session snapshot.
- **Quick Controls / 퀵 컨트롤**: Provides `Select All`, `Deselect All`, and `Reset to Default` actions.
- **Empty Scope Handling / 빈 스코프 안내**: If a portfolio contains assets but all are set to `dashboard_only` or `hidden`, Gurus page displays an informational notice banner (`guru_all_scoped_out_notice`) encouraging manual asset selection rather than blocking navigation with a generic empty screen.

- **기본 스코프**: `usePortfolio({ scope: "guru" })`를 통해 초기화되어 `전체(all)` 및 `구루 전용(guru_only)` 자산만 포함하고, `대시보드 전용`(예: 금, 암호화폐) 및 `숨김` 자산은 기본 배제하여 일률적인 매도 잔소리를 방지합니다.
- **동적 종목 선택 아코디언**: 배너 상단의 `[ 🎛️ 상담 포함 종목 선택 (X/Y) ]` 버튼을 통해 전역 설정을 바꾸지 않고도 AI 상담에 포함할 종목을 실시간으로 체크/해제할 수 있습니다.
- **실시간 재연산**: 종목 체크 상태 변경 시 `calculateSummary()`를 통해 로컬 요약치와 비중을 즉시 재계산하여 생성되는 AI 프롬프트와 세션 스냅샷에 실시간 반영합니다.
- **퀵 컨트롤**: `전체 선택`, `전체 해제`, `기본값으로 복원` 단축 액션을 제공합니다.
- **빈 스코프 안내**: 자산이 등록되어 있으나 모두 `대시보드 전용` 또는 `숨김`인 경우, 일반 빈 화면으로 차단하는 대신 페이지 상단에 안내 배너(`guru_all_scoped_out_notice`)를 띄워 수동 선택을 유도합니다.

### Session Management (`useGuruSessionStore`)

- Stores one `GuruSessionSnapshot` per guru. / 구루당 하나의 `GuruSessionSnapshot`을 저장합니다.
- Snapshot includes: date, total value, holdings list, category/market allocation, cash %, and raw assets. / 스냅샷에는 날짜, 총액, 보유 종목, 카테고리·시장 배분, 현금 비중, 계좌별 원본 자산이 포함됩니다.
- Snapshot is updated automatically upon copying the Mode 01 (Full Portfolio) prompt or manually clicking `[ ↺ Reset Baseline ]`. Copying Mode 02 does not overwrite the snapshot. / 스냅샷은 01(전체 분석) 프롬프트를 복사하거나 `[ ↺ 기준점 갱신 ]`을 클릭할 때 업데이트되며, 02 모드 복사 시에는 기준점이 보존됩니다.

## Quantitative Analyzers

All analyzers live in `src/utils/analyzers/` and render in `src/components/gurus/`.
Fundamental data is fetched via `useAnalyzer` → `yahooFundamentals.ts`.

모든 채점기는 `src/utils/analyzers/`에 있으며 `src/components/gurus/`에서 렌더링됩니다.
기초 데이터는 `useAnalyzer` → `yahooFundamentals.ts`를 통해 가져옵니다.

### Portfolio Stock Deduplication / 보유 주식 중복 제거

When analyzing portfolio holdings across multiple brokerage accounts, duplicate stocks with the same ticker (case/whitespace-normalized) are deduplicated by `useAnalyzer`.
- `portfolioStockCount` displays the number of unique stocks.
- API fetches and scoring run once per unique ticker.
- If multiple entries exist with differing names, the more descriptive company name (e.g., official company name over raw ticker string) is preferentially preserved for display.

여러 증권 계좌에 동일한 종목(티커)이 분산 등록되어 있는 경우, `useAnalyzer`에서 대소문자/공백 정규화된 티커를 기준으로 중복을 제거하여 채점합니다.
- `portfolioStockCount`는 고유 종목 수를 표시합니다.
- 고유 티커당 1회만 API 호출 및 채점을 수행합니다.
- 계좌별로 다른 이름이 등록되어 있는 경우, 단순 티커명보다 더 구체적인 정식 사명을 우선 채택하여 결과 카드에 표시합니다.

### Fallback Strategy / 폴백 전략

```text
financialData
  → incomeStatementHistory
    → balanceSheetHistory
      → earningsHistory
        → implied / calculated values
```

Used to maximize coverage for Korean and Japanese stocks.

한국·일본 종목의 데이터 커버리지를 최대화하기 위해 사용됩니다.

#### Terminal Theme & UI Standards (`analyzerTheme.ts`)

All quantitative analyzers utilize a Bloomberg Terminal-compliant UI framework (`AnalyzerCard.tsx` + `analyzerTheme.ts`):
- **4 Terminal Theme Colors**: Standardized on `"green"`, `"cyan"`, `"blue"`, and `"amber"` (legacy non-terminal `violet` removed).
- **Accessible Mode Navigation**: WAI-ARIA compliant tab navigation (`role="tablist"`, `role="tab"`) with Lucide icons (`Briefcase` for Portfolio Mode, `Search` for Search Mode) and monospace progress gauges.

모든 퀀트 분석기는 블룸버그 단말기 스타일의 UI 프레임워크(`AnalyzerCard.tsx` + `analyzerTheme.ts`)를 적용합니다:
- **4종 터미널 테마 컬러**: `"green"`, `"cyan"`, `"blue"`, `"amber"` 고대비 색상셋으로 일원화 (비-터미널 `violet` 완전 제거).
- **접근성 준수 모드 내비게이션**: WAI-ARIA 규격의 탭 내비게이션(`role="tablist"`, `role="tab"`)과 Lucide 아이콘(포트폴리오 모드: `Briefcase`, 검색 모드: `Search`), 직각 모노스페이스 게이지 적용.

### Lynch 10-Bagger (`LynchTenBaggerCard.tsx`)

피터 린치 성장주 기준. Max score: 100 / 최고 점수: 100점.

| Criterion / 기준 | Points / 점수 | Benchmark / 기준값 |
| --- | --- | --- |
| PEG ratio / PEG 비율 | 20 | PEG < 1.0 ideal |
| EPS growth (YoY) / EPS 성장률 | 20 | Higher is better |
| Revenue growth (YoY) / 매출 성장률 | 15 | Higher is better |
| Debt/Equity / 부채비율 | 15 | Lower is better |
| Operating margin / 영업이익률 | 15 | Higher is better |
| Market cap / 시가총액 | 15 | Small/mid-cap preferred |

### Greenblatt Magic Formula (`MagicFormulaCard.tsx`)

조엘 그린블라트 마법공식. Max score: 100 / 최고 점수: 100점.

| Criterion / 기준 | Points / 점수 | Benchmark / 기준값 |
| --- | --- | --- |
| Earnings yield (EBIT/EV) / 이익수익률 | 30 | Higher is better |
| Return on Capital (ROIC) / 자본수익률 | 30 | Higher is better |
| Operating margin / 영업이익률 | 20 | Higher is better |
| Debt/Equity / 부채비율 | 10 | Lower is better |
| Market cap filter / 시가총액 필터 | 10 | Excludes micro-cap |

### Graham Defensive Investor (`GrahamDefensiveCard.tsx`)

벤저민 그레이엄 방어적 투자 기준. Max score: 100 / 최고 점수: 100점.

| Criterion / 기준 | Points / 점수 | Benchmark / 기준값 |
| --- | --- | --- |
| P/E ratio / PER | 20 | P/E ≤ 15 |
| P/B ratio / PBR | 20 | P/B ≤ 1.5 |
| Graham Number (P/E × P/B) | 20 | Product ≤ 22.5 |
| Current ratio / 유동비율 | 15 | ≥ 2.0 |
| Debt/Equity / 부채비율 | 15 | Low leverage |
| Dividend yield / 배당수익률 | 10 | Pays a dividend |

### Smith Quality Compounder (`SmithQualityCard.tsx`)

테리 스미스 퀄리티 기준. Max score: 100 / 최고 점수: 100점.

| Criterion / 기준 | Points / 점수 | Benchmark / 기준값 |
| --- | --- | --- |
| ROE / 자기자본이익률 | 25 | High return on equity |
| Operating margin / 영업이익률 | 25 | High profitability |
| FCF conversion (FCF / Net Income) | 20 | > 80% |
| Revenue growth / 매출 성장률 | 15 | Consistent growth |
| Debt/Equity / 부채비율 | 15 | Low leverage |

### Piotroski F-Score (`PiotroskiFScoreCard.tsx`)

9개 이진 기준(각 0 또는 1점). 합계 0–9, 100점으로 환산.

**Profitability / 수익성 (4 points / 4점)**

| Signal | Condition |
| --- | --- |
| F1 — ROA | ROA > 0 in current year / 당해연도 ROA 양수 |
| F2 — Operating Cash Flow / 영업현금흐름 | CFO > 0 in current year |
| F3 — ΔROA | ROA improving YoY / ROA 전년 대비 개선 |
| F4 — Accruals quality / 발생주의 품질 | CFO > Net Income |

**Leverage & Liquidity / 레버리지·유동성 (3 points / 3점)**

| Signal | Condition |
| --- | --- |
| F5 — ΔLeverage / Δ부채비율 | Long-term debt ratio decreased YoY |
| F6 — ΔLiquidity / Δ유동비율 | Current ratio improved YoY |
| F7 — No dilution / 주식 희석 없음 | No new common shares issued |

**Operating Efficiency / 운영 효율성 (2 points / 2점)**

| Signal | Condition |
| --- | --- |
| F8 — ΔGross margin / Δ매출총이익률 | Gross margin improved YoY |
| F9 — ΔAsset turnover / Δ자산회전율 | Asset turnover improved YoY |

Score interpretation: **8–9 = Strong / 강함** · **4–7 = Neutral / 중립** · **0–3 = Weak / 약함**

### O'Neil CAN SLIM (`OneilCanSlimCard.tsx`)

윌리엄 오닐 성장주 시스템. Max score: 100 / 최고 점수: 100점.

| Letter | Criterion | Benchmark |
| --- | --- | --- |
| C | Current quarterly EPS growth / 분기 EPS 성장 | ≥ 25% YoY |
| A | Annual EPS growth / 연간 EPS 성장 | ≥ 25% for 3 consecutive years |
| N | New — near 52-week high / 52주 신고가 근접 | Within 5–10% of 52-week high |
| S | Supply / Float / 유통주식 수 | Small to mid float preferred |
| L | Leader (Relative Strength) / 상대강도 | RS ≥ 80 |
| I | Institutional sponsorship / 기관 보유 | Increasing ownership count |
| M | Market direction / 시장 방향 | Confirmed uptrend / 상승 추세 확인 |

## Empty State

When no assets are registered, the page shows a message directing the user to the Asset Management page.

등록된 자산이 없으면 자산 관리 페이지로 안내하는 메시지가 표시됩니다.

## Custom Guru Persona Service

Users can create and configure their own personalized AI Guru via `CustomGuruModal`:
- **Risk Tolerance / 위험 감수 성향**: `conservative` (안정 지향), `balanced` (균형 성장), `aggressive` (공격 투자).
- **Investment Strategy / 투자 전략**: `dividend_cashflow`, `tech_growth`, `deep_value`, `all_weather`, `quant_momentum`.
- **Coaching Tone / 코칭 톤**: `direct_unfiltered` (단도직입적), `supportive_mentor` (격려와 멘토링), `analytical_quant` (데이터 기반 분석).
- **Guiding Principles / 개인 원칙**: Custom free-text investment philosophy note.
- **Target Allocation Sync & In-place Edit / 목표 배분 연동 및 즉시 편집**: Automatically benchmarks against user's custom targets set in Settings or Dashboard. Users can click `[ Edit Target Allocation ]` to edit targets in-place via `TargetAllocationModal` without losing their in-progress persona configuration.
- **Dedicated Avatar & Card**: Represented by a terminal amber bordered card (`rounded-none border-zinc-800 bg-zinc-950`) with a customizable avatar icon (`bot`, `shield`, `rocket`, `scale`, `sparkles`).

사용자는 `CustomGuruModal`을 통해 자신만의 맞춤형 AI 구루를 생성하고 설정할 수 있습니다:
- **위험 감수 성향**: `conservative` (안정 지향), `balanced` (균형 성장), `aggressive` (공격 투자).
- **투자 전략**: 배당 및 현금흐름, 기술 성장, 딥 밸류, 올웨더, 퀀트 및 모멘텀.
- **코칭 톤**: 단도직입적 팩트 폭격, 지지적인 멘토, 계량적 퀀트 분석가.
- **개인 원칙/메모**: 자유 텍스트 투자 메모 입력.
- **목표 배분 연동 및 즉시 편집**: 설정 또는 대시보드에 등록된 목표 배분과 실시간 연동되며, 모달 내 `[ 목표 배분 수정 ]` 버튼을 통해 작성 중인 페르소나 데이터 유실 없이 인플레이스로 즉시 수정할 수 있습니다.
- **전용 아바타 및 카드**: 터미널 앰버 테두리 카드(`rounded-none border-zinc-800 bg-zinc-950`)와 선택 가능한 아바타 아이콘(`bot`, `shield`, `rocket`, `scale`, `sparkles`)으로 시각화.

## Strategy Filtering & Multi-Faceted Search

Managed by the `useGuruFilter` custom hook and rendered via `GuruFilterToolbar`:
- **Category Chips**: Quick toggle between `All`, `Value`, `Growth`, `Passive`, `Quant`, `Macro`, `Hedge`. Implemented as accessible toggle buttons with `role="group"` and `aria-pressed`.
- **Multi-Faceted Search**: Real-time matching across localized name, raw English name, firm (including `GURU_SHORT_FIRMS` aliases), primary/secondary category tag labels, investment style summary, and custom guru strategy keywords.

`useGuruFilter` 커스텀 훅과 `GuruFilterToolbar` 컴포넌트를 통해 제공됩니다:
- **카테고리 칩**: 전체, 가치투자, 성장·모멘텀, 자산배분·패시브, 퀀트, 매크로, 헤지 필터. `role="group"` 및 `aria-pressed` 속성을 갖춘 웹 접근성 토글 버튼 규격 준수.
- **다차원 실시간 검색**: 현지화 이름, 영문 원본 이름, 운용사(정식·단축명 포함), 1차/2차 카테고리 태그 번역 라벨, 투자 스타일 요약문, 커스텀 전략 키워드를 아우르는 포괄적 검색.

## Interactive Guru Guide Matcher (`GuruGuideModal`)

A 3-step interactive assessment modal that recommends the most suitable guru based on user tendencies:
1. **Risk & Volatility Stance / 위험 성향**: Conservative (drawdown defense) vs Balanced (diversified compounding) vs Aggressive (high-volatility growth).
2. **Analysis Methodology / 분석 방식**: Bottom-up Fundamentals vs Macro & Trends vs Systematic Rules & Factor Models.
3. **Coaching Style / 코칭 스타일**: Strict Margin of Safety vs Growth Potential vs Structural Asset Allocation.

Features:
- Refined micro-typography (minimum `text-xs` / `text-2xs` for crystal-clear readability across devices).
- Custom Guru interactive gradient callout card with full touch targets (`min-h-12`) directly opening persona configuration.
- Candidate quick-select buttons for alternative matching gurus.
- **Decomposed Step Architecture (`src/components/gurus/guide/`)**: Steps are split into focused subcomponents: `GuruGuideStepRisk.tsx` (Step 1), `GuruGuideStepStrategy.tsx` (Step 2), `GuruGuideStepTone.tsx` (Step 3), and `GuruGuideResultView.tsx` (Match result and recommendations), keeping the parent modal thin and maintainable.

3단계 대화형 진단을 통해 유저 성향에 최적화된 구루(또는 커스텀 구루)를 매칭하고 원클릭 선택을 지원합니다:
1. **위험 성향**: 손실 방어(보수) vs 분산 복리(중립) vs 고수익 성장(공격).
2. **분석 방식**: 기업 재무제표 펀더멘털 vs 거시경제 매크로 vs 수학적 퀀트/팩터.
3. **피드백 스타일**: 엄격한 안전마진 vs 미래 성장 잠재력 vs 기계적 자산배분.

주요 특징:
- 가독성 극대화를 위한 마이크로 타이포그래피 개선 (최소 `text-xs` / `text-2xs` 보장).
- 커스텀 구루 생성을 위한 인터랙티브 그라데이션 콜아웃 카드 (`min-h-12` 터치 타깃 준수).
- 추천 대안 후보들에 대한 원클릭 퀵 선택 버튼 제공.
- **단계별 컴포넌트 모듈화 (`src/components/gurus/guide/`)**: 각 진단 단계와 결과 화면이 `GuruGuideStepRisk.tsx`(1단계), `GuruGuideStepStrategy.tsx`(2단계), `GuruGuideStepTone.tsx`(3단계), `GuruGuideResultView.tsx`(결과 및 추천 구루 표시)로 분리되어 부모 모달의 복잡도를 낮추고 유지보수성을 극대화했습니다.

## Layout Structure

### Initial State (Hero Grid)

When no guru is selected, the page displays a responsive grid (Hero Grid) of all available gurus plus a filter toolbar with category tabs and a category-aware cyan `With Analyzer (N)` toggle (`GuruFilterToolbar.tsx`). Cards keep a sharp `rounded-none` flex-column layout (`min-h-40 sm:min-h-44`) with a single-row header (shared cyan `<GuruAnalyzerBadge />` displaying guru-specific terminal module codes such as `MKT IDX`, `10X PEG`, `DEF 6PT`, `ROCE`, `MAGIC`, `F-SCORE`, `CANSLIM` on the left, truncated `text-xs-plus` category tag on the right), centered `size-12 sm:size-14` avatars, name/concise firm (`GURU_SHORT_FIRMS`) bottom-left, and status/year (`HIST`/`RET`/`SINCE` + `’XX`) bottom-right.

구루가 선택되지 않은 초기 상태에서는 상단 필터 툴바(카테고리 칩 + 현재 카테고리와 연동되는 시안 `분석기 탑재 (N)` 토글 버튼)와 반응형 그리드(Hero Grid)를 표시합니다. 각 카드는 블룸버그 단말기 규격의 직각(`rounded-none`) 플렉스 컬럼 레이아웃(`min-h-40 sm:min-h-44`)으로, 1행 상단 헤더(좌측 공용 `<GuruAnalyzerBadge />` 고유 모듈 코드 `MKT IDX`·`10X PEG`·`DEF 6PT`·`ROCE`·`MAGIC`·`F-SCORE`·`CANSLIM`, 우측 `text-xs-plus` 카테고리 태그), 중앙 정렬 아바타(`size-12 sm:size-14`), 좌측 하단 이름/단축 소속명(`GURU_SHORT_FIRMS`), 우측 하단 상태(`HIST`/`RET`/`SINCE` + 연도)를 일관된 높이로 표시합니다.

### Firm Name Formatting

Guru firm names often include parentheses or long institutional suffixes (e.g., `Berkshire Hathaway (Chairman Emeritus, hist.)`). `GuruGridSection` passes concise `GURU_SHORT_FIRMS` labels (`Berkshire`, `Bridgewater`, `Point72`, etc.) to `GuruFirm` while preserving the full formal firm on `title` hover and in the left Detail View panel (`GuruDetailView.tsx`). Meanwhile, the compact `GuruSelector` horizontal switcher adopts a uniform 2-row telemetry card layout (`w-56 sm:w-60`), showing localized Investment Category (left) + `<GuruAnalyzerBadge />` or status chip (`HIST`/`RET`/`ACTIVE`, right) on row 1, and a prominent `text-sm font-bold` Name (highlighted in amber on selection, matching Custom Guru) paired with `GURU_SHORT_FIRMS` on row 2 without redundant year clutter.

구루의 소속 이름에는 직함이나 긴 운용사 접미사가 포함됩니다. `GuruGridSection` 카드에서는 `GURU_SHORT_FIRMS` 기반의 짧은 고유명(`Berkshire`, `Bridgewater`, `Point72` 등)을 `GuruFirm`에 전달해 말줄임 잘림을 방지하고, 전체 정식 소속명은 호버 툴팁(`title`)과 상세 뷰 좌측 프로필(`GuruDetailView.tsx`)에서 온전히 제공합니다. 상단 가로 선택기(`GuruSelector`)는 균일한 2단 텔레메트리 카드(`w-56 sm:w-60`)로 구성되어, 1행 좌측에 투자 카테고리·우측에 공용 `<GuruAnalyzerBadge />` 또는 상태 칩(`HIST`/`RET`/`ACTIVE`)을, 2행에 가장 큰 비중의 `text-sm` 구루 이름(선택 시 앰버 강조로 맞춤 구루와 일관성 통일)과 단축 소속명(`GURU_SHORT_FIRMS`)을 배치하여 긴 이름 잘림이나 위계 역전 없이 분석기 탑재 여부를 표시합니다.

### Detail View

Once a guru is selected, the selector converts into a compact 2-row horizontal strip (`GuruSelector`) at the top, revealing the 12-column detail view below with a sticky left profile panel (`max-w-56` avatar, full formal firm, status/tag badges + interactive `<GuruAnalyzerBadge />` quick-jump button that moves focus & scroll while honoring `prefers-reduced-motion`, 2-column risk/horizon spec grid, philosophy, quotes) and a scrollable right panel (mobile-stacked `GuruAIPromptBanner` command deck `flex-col sm:flex-row`, Bloomberg-tokenized pie/radar charts with Portfolio Sync score, responsive `GuruRebalanceTable` showing a 2-line `sm:hidden` list on mobile and a 5-column table on desktop, and specialist analyzers anchored at `#guru-analyzer-section`).

구루가 선택되면 목록은 상단의 2단 컴팩트 가로 스트립 선택기(`GuruSelector`)로 전환되어 그 아래에 12열 상세 뷰가 나타납니다. 좌측 고정 패널(`max-w-56` 아바타, 정식 소속명, 상태/카테고리 배지 및 `#guru-analyzer-section` 이동·포커스 전환을 지원하는 공용 `<GuruAnalyzerBadge />` 점프 버튼, 위험·호흡 2칸 스펙 바, 투자 철학, 명언)과 우측 스크롤 패널(모바일 1열 스택 `GuruAIPromptBanner` 커맨드 덱, 블룸버그 토큰 차트 및 포트폴리오 일치도, 모바일 2줄 리스트(`sm:hidden`)·데스크톱 5열 표가 결합된 반응형 `GuruRebalanceTable`, 전용 분석기)이 나란히 배치됩니다.

```
12-col grid
├── Left (col-span-4, sticky): Avatar (max-w-56) + Status/Spec Grid + Philosophy + Quotes
└── Right (col-span-8): GuruAIPromptBanner (Top) + Charts (with Sync Score) + Rebalancing + Analyzers
```

### Avatar Sizing

| Context | Size | Rationale |
|---------|------|-----------|
| Hero Grid (Gurus) | `min-h-40 sm:min-h-44`, avatar `size-12 sm:size-14` | Uniform card heights with single-row badges and centered avatar across all viewports |
| GuruSelector strip | `w-52 sm:w-56` compact row (custom `w-56 sm:w-60`), avatar `size-9` (36px) | Slim Name + Category horizontal switcher showing 6–7 gurus simultaneously without firm truncation |
| Profile panel | `w-full max-w-56 aspect-square` (224px) | Compact editorial portrait keeping badges, spec grid, and philosophy visible at first glance |

상단 구루 선택기는 1행 컴팩트 스트립(`size-9` 아바타)으로 구성해 세로 공간을 절약하고, 프로필 패널 아바타는 `max-w-56`으로 정돈해 첫 화면에서 상태 배지·스펙·투자 철학이 함께 노출되도록 설계했습니다.

## Design & Accessibility

The UI enforces an "anti-slop" aesthetic, avoiding unconditional center-alignment (center bias) in favor of editorial, left-aligned data presentations. Interactive elements support keyboard navigation (`focus-visible` rings).

UI는 무조건적인 중앙 정렬(Center Bias)을 지양하고 편집물 스타일의 좌측 정렬 데이터 표출을 선호하는 "anti-slop" 미학을 적용합니다. 인터랙티브 요소는 키보드 탐색을 지원합니다(`focus-visible` 링).
