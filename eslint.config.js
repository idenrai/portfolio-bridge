import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import tailwind from 'eslint-plugin-tailwindcss'
import { defineConfig, globalIgnores } from 'eslint/config'

const DEEP_RELATIVE_IMPORT_PATTERN = {
  group: ['../../*'],
  message: 'Use the @/ path alias instead of deep relative imports (../../*).',
}

export default defineConfig([
  // d.ts files are pure type declarations — no point linting them
  globalIgnores(['dist', '**/*.d.ts']),
  tailwind.configs.recommended,

  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    settings: {
      tailwindcss: {
        config: 'src/style.css',
        callees: ['cn'],
        whitelist: [
          'safe-bottom',
          'custom-scrollbar',
          'animate-popup',
          'animate-zoom-in',
          'animate-in',
          'fade-in',
          'zoom-in-95',
          'slide-in-from-top-2',
        ],
      },
    },
    rules: {
      'tailwindcss/no-custom-classname': ['warn', {
        whitelist: [
          'safe-bottom',
          'custom-scrollbar',
          'animate-popup',
          'animate-zoom-in',
          'animate-in',
          'fade-in',
          'zoom-in-95',
          'slide-in-from-top-2',
        ],
      }],
      // Allow intentionally unused variables when prefixed with _
      '@typescript-eslint/no-unused-vars': ['error', {
        varsIgnorePattern: '^_',
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      }],
    },
  },
  {
    files: ['src/utils/cn.ts'],
    rules: {
      'tailwindcss/no-custom-classname': 'off',
    },
  },
  // ── Architectural Boundary Guards ──────────────────────────────────────────
  // ESLint 9 Flat Config은 동일 규칙 키를 병합하지 않고 덮어쓰므로,
  // 범용 규칙을 먼저 선언하고 각 레이어 블록에도 DEEP_RELATIVE_IMPORT_PATTERN을 함께 포함합니다.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/tests/**'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [DEEP_RELATIVE_IMPORT_PATTERN],
      }],
    },
  },
  {
    files: ['src/components/common/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          DEEP_RELATIVE_IMPORT_PATTERN,
          {
            group: [
              '@/stores',
              '@/stores/*',
              '@/components/assets',
              '@/components/assets/*',
              '@/components/dashboard',
              '@/components/dashboard/*',
              '@/components/fire',
              '@/components/fire/*',
              '@/components/gurus',
              '@/components/gurus/*',
              '@/components/settings',
              '@/components/settings/*',
              '@/components/portfolio',
              '@/components/portfolio/*',
            ],
            message: 'src/components/common must remain domain-free UI primitives.',
          },
        ],
      }],
    },
  },
  {
    files: ['src/utils/calc/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          DEEP_RELATIVE_IMPORT_PATTERN,
          {
            group: [
              '@/stores',
              '@/stores/*',
              '@/hooks',
              '@/hooks/*',
              '@/components/*',
              '@/pages/*',
              '@/utils/ai',
              '@/utils/ai/*',
              '../ai/*',
            ],
            message: 'Pure calculation utilities must not depend on stores, UI, hooks, or AI modules.',
          },
        ],
      }],
    },
  },
  {
    files: ['src/utils/yahoo/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          DEEP_RELATIVE_IMPORT_PATTERN,
          {
            group: [
              '@/stores',
              '@/stores/*',
              '@/hooks',
              '@/hooks/*',
              '@/components/*',
              '@/pages/*',
              '@/utils/analyzers',
              '@/utils/analyzers/*',
              '../analyzers/*',
            ],
            message: 'Yahoo infrastructure layer must not depend on stores, UI, hooks, or domain analyzers.',
          },
        ],
      }],
    },
  },
  {
    files: ['src/utils/ai/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          DEEP_RELATIVE_IMPORT_PATTERN,
          {
            group: ['@/stores', '@/stores/*', '@/hooks', '@/hooks/*', '@/components/*', '@/pages/*'],
            message: 'AI prompt builders must remain pure and receive state as parameters (import types from @/types).',
          },
        ],
      }],
    },
  },
])
