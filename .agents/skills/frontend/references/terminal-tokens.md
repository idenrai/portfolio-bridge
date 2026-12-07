# Bloomberg Terminal Design Tokens & Signage

Portfolio Bridge 프론트엔드 UI를 위한 블룸버그 단말기 시그니처 토큰 및 사이니지 규격서입니다.

---

## 1. Color Palette (Terminal Telemetry)

| 용도 | Tailwind CSS v4 토큰 | 용례 |
| :--- | :--- | :--- |
| **Canvas Background** | `bg-black`, `bg-zinc-950` | 최상위 캔버스 및 카드 배경 |
| **Hairline Border** | `border-zinc-850`, `border-border` | 컴포넌트 간 1px 하이퍼라인 분할선 |
| **Primary Amber** | `text-amber-400`, `border-amber-500/30`, `bg-amber-500/10` | 시스템 프롬프트, 경고, 활성 탭 하이라이트 |
| **Terminal Emerald** | `text-emerald-400`, `border-emerald-500/30`, `bg-emerald-500/10` | 플러스 수익률, 안정 상태, 텔레메트리 정상 지표 |
| **Terminal Rose** | `text-rose-400`, `border-rose-500/30`, `bg-rose-500/10` | 마이너스 손실, 위험 상태, 임계치 초과 |
| **Terminal Cyan** | `text-cyan-400`, `border-cyan-500/30`, `bg-cyan-500/10` | 퀀트 분석, 헤지펀드 지표, 델타 메트릭 |
| **Muted Text** | `text-zinc-400`, `text-zinc-500` | `text-zinc-400`: 보조 라벨·단위 표시 기본 · `text-zinc-500`: 비활성·플레이스홀더 한정 |

> [!CAUTION]
> `violet-*`, `purple-*`, `indigo-*` 및 그라디언트는 안티-AI-슬롭 원칙에 따라 프로젝트 전역에서 엄격히 금지됩니다.

---

## 2. Typography & Micro Tokens

- **Font Family**:
  - 기본 텍스트: `font-sans` (`Inter`)
  - 티커 심볼, 가격, 수치, 퍼센트, 날짜: `font-mono` (`Fira Code`)
- **Tabular Numbers**: 모든 수치 데이터에 `tabular-nums` 적용 필수.
- **Typography Floor & Readability (10px 미만 금지)**:
  - **사용 금지**: `text-4xs` (6px), `text-3xs` (8px), `text-[8px]`, `text-[9px]`, 차트 `fontSize < 11` — CJK 가독성 파괴로 전역 영구 금지
  - **영문·숫자 전용 마이크로 배지 (`text-2xs`, 10px)**: 좁은 카드 코너의 영문·숫자 축약 태그(`QUANT`, `HIST`, `RET`, `AI`, `USD`, `KR`)에 한해 허용 — 한글/일본어 문장 및 라벨 사용 금지
  - **컴팩트 캡션·테이블 최소선 (`text-xs-plus`, 11px)**: 고밀도 테이블 헤더, 컴팩트 CJK 배지, 차트 축 눈금의 최소 가독선
  - **표준 라벨·보조문 하한선 (`text-xs`, 12px)**: KPI 라벨, 타임라인, 헬퍼 문구, 경고 배너, 시나리오 수치, 토글/보조 버튼의 기본 최소 크기
  - **폼 라벨·카드 주요 제목 (`text-sm`, 14px 이상)**: `text-sm font-semibold tracking-tight text-zinc-200` (카드 헤더는 `text-xs font-semibold text-zinc-300` 이상)
  - **대비 주의**: `text-xs` 이하 소형 텍스트를 `bg-black`/`bg-zinc-950` 위에 둘 때 `text-zinc-500`이나 `opacity-80` 중첩으로 대비가 죽지 않도록 `text-zinc-400` 또는 `text-zinc-300`을 우선 사용합니다.

---

## 3. Terminal Signage & Brackets

- **버튼 및 배지 감싸기**: `[ SUBMIT ]`, `[ LIVE ]`, `[ 01 ]`, `[ OK ]`
- **시스템 프롬프트 사이니지**: `> READY`, `> EVALUATING`, `> ERROR`
- **상태 인디케이터**: `● LIVE`, `○ IDLE`, `▲ +2.45%`, `▼ -1.12%`
- **모서리(Radius)**: 전역 `rounded-none` 원칙 (라운딩 배제). 초소형 인풋/태그에 한해 `rounded-sm` 허용.

