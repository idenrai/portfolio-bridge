# Portfolio Bridge Copilot Instructions

Portfolio Bridge is a privacy-first, multi-currency portfolio management web app (React SPA served via Vite + Vercel Edge Functions).

For complete workspace rules, subagents, skills, and lifecycle hooks, see the Single Source of Truth in [`AGENTS.md`](../AGENTS.md).

## Core Rules & Conventions

1. **Tech Stack:**
   - React 19, TypeScript 5.9 (strict), Vite 7, Tailwind CSS v4, Zustand 5, TanStack Query v5, React Router v7, Recharts 3.

2. **Architecture & Layer Boundaries (ESLint enforced via `no-restricted-imports`):**
   - `src/components/common/` must remain domain-free UI primitives (cross-domain portfolio components belong in `src/components/portfolio/`).
   - `src/utils/calc/`, `src/utils/yahoo/`, and `src/utils/ai/` must remain pure and never import from `@/stores`, `@/hooks`, `@/components`, or `@/pages`.
   - Use `@/` path alias for all `src/` imports; deep relative imports (`../../*`) are disallowed outside `src/tests/`.

3. **React & Zustand State Management:**
   - Functional components with hooks only; use Tailwind CSS v4 exclusively (Bloomberg Terminal aesthetic: `rounded-none`, `font-mono tabular-nums`, hairline `border-zinc-800`, no generic gradients or `Sparkles`).
   - All global state lives in `src/stores/use<Domain>Store.ts` with `persist` middleware keyed by `STORAGE_KEYS`.
   - Always subscribe with granular selectors (`useSettingsStore((s) => s.baseCurrency)`), never whole-store destructuring.

4. **Backend & Data Fetching:**
   - **Never call `fetch()` directly** against Yahoo Finance or FRED URLs from components; route through `yahooFetch()` in `src/utils/yahoo/yahooCore.ts` or `/api/fred`.
   - Edge Functions (`api/*.ts`) share Web Standard helpers under `api/_lib/` and are executed identically in local dev by `vite/devApiProxy.ts`.

5. **Internationalisation (i18n):**
   - Never hardcode user-visible strings. Always use `const t = useT()` and sync `src/i18n/types.ts` plus all 4 locale files (`ko.ts`, `en.ts`, `ja.ts`, `de.ts`).
   - AI-facing prompts (`src/utils/ai/`) must always be generated in English and sanitize user inputs with `sanitizePromptField()`.

6. **Verification Gate:**
   - Run `./.agents/skills/quality-gate/scripts/verify-all.sh` (`npx tsc -b --noEmit`, `npm run typecheck:api`, `npm run lint`, `npx vitest run`, `npm run build`).
