---
name: guru-prompt
description: Portfolio Bridge 투자 거장 AI 프롬프트 아키텍처, 페르소나 설계, 프롬프트 인젝션 방어, 세무 최적화(Tax-Efficient Asset Location) 및 델타 팔로우업 프롬프트 엔지니어링 마스터 스킬
---

# Guru Prompt Engineering Skill

**트리거:** `/prompt` 또는 `/guru-prompt` (AI 프롬프트의 신규 작성, 템플릿 설계, 구루 페르소나 추가, 세무 지침 개선 시)

이 스킬은 Portfolio Bridge의 순수 클라이언트 사이드 AI 프롬프트 조립 시스템(`src/utils/ai/`)의 모듈 구조, 보안, 다국어 처리 및 테스트 동기화 가이드라인입니다. *(ESLint 규칙상 `src/utils/ai/`는 `@/stores`, `@/hooks`, `@/components`, `@/pages`를 직접 임포트할 수 없으며, 도메인 타입은 `@/types`에서 가져옵니다.)*

---

## 1. 모듈 아키텍처 (`src/utils/ai/`)
- **조립기**: `buildGuruPrompt.ts`, `buildCustomGuruPrompt.ts`, `buildGuruFollowUpPrompt.ts`, `buildInsightPrompt.ts`, `aiClassification.ts`
- **공통 섹션 & 보안 (`promptSections.ts`)**: `sanitizePromptField()`, `wrapInvestorData()`, `buildInvestorProfileSection()`, `buildAddressLine()`, `MULTI_ACCOUNT_TAX_DIRECTIVE`, `DATA_BOUNDARY_CONSTRAINT`, `NO_DISCLAIMER_DIRECTIVE`, `buildWebSearchDirective()`
- **델타 계산 & 상수**: `portfolioDelta.ts` (`computePortfolioDelta`), `customGuruDescriptions.ts` (`RISK`/`STRATEGY`/`TONE`), `guruFrameworks.ts`
- **계좌·보유종목 포맷**: `promptAccountBreakdown.ts` (계좌 분류는 `@/constants/accountTypes`의 `classifyAccountType` SSoT 위임), `promptHoldings.ts` (`DEFAULT_RATES` 사용), `promptFormatters.ts`, `promptHelpers.ts` (호환 파사드)

---

## 2. 프롬프트 계층 구조 (Instruction Hierarchy)
```text
[System Context / Role Persona (buildPersonaHeader)]
  ↓
[Investment Philosophy & Communication Style (philosophyEn & guru.style)]
  ↓
[Context & Real-Time Anchor (Today's date: YYYY-MM-DD)]
  ↓
[Investor Profile & Custom Philosophy ([INVESTOR DATA START] ... [INVESTOR DATA END])]
  ↓
[Task Instructions (Step-by-Step Reasoning, Tax-Efficient Asset Location)]
  ↓
[Portfolio Data Block (Allocations, Accounts, Holdings Table)]
  ↓
[Output Format / Schema]
  ↓
[Response Constraints (Language, No Disclaimers, Data Boundary, Web Search, Edge Cases)]
```

---

## 3. 5대 핵심 가드레일 (Negative Constraints)
1. **프롬프트 인젝션 및 구분자 탈옥 방어 (Prompt Injection Defense):**
   - 모든 사용자 자유 입력(닉네임, 메모, 3/5/10개년 계획, `customPhilosophy`, 자산명/티커)은 `sanitizePromptField()`로 구분자 스푸핑(`[INVESTOR DATA END]`, `[ASSET LIST END]`)을 무력화한 뒤 `[INVESTOR DATA START]` / `[INVESTOR DATA END]` 또는 `[ASSET LIST START]` / `[ASSET LIST END]` 마커로 격리합니다.
2. **영문 철학 SSoT & 다국어 응답 일관성:**
   - 구루의 철학 원문(`philosophyEn`)과 렌즈는 뉘앙스 왜곡 방지를 위해 항상 **영문**을 유지하되, 응답 언어 지시(`respond entirely in [Language]`)를 통해 UI 활성 언어로 출력하도록 유도합니다.
3. **세무 래퍼(Tax Wrappers) 최적 배치 지침:**
   - 복수 계좌 분산 종목에는 `[Tax-Free]`, `[Tax-Deferred Pension]`, `[Taxable]` 태그를 명시하고, `Tax-Efficient Asset Location` 조언을 반드시 포함합니다.
4. **실시간 최신 웹 검색 강제:**
   - `buildWebSearchDirective(today, scope)`를 통해 모델 내부 지식 컷오프를 극복하는 웹 검색 지침을 부여합니다.
5. **면책 조항 반복 배제:**
   - `NO_DISCLAIMER_DIRECTIVE`로 AI 특유의 뻔한 면책 조항을 금지하고 단호하고 진정성 있는 조언 톤을 유지합니다.

---

## 4. 테스트 및 설계 문서 동기화
프롬프트 구조나 문구가 변경될 경우 반드시 다음 파일들을 동기화하고 단위 테스트를 100% 통과해야 합니다:
- `src/tests/unit/promptHelpers.test.ts`
- `src/tests/unit/customGuru.test.ts`
- `src/tests/unit/aiPrompts.test.ts`
- `doc/features/ai-prompts.md`
