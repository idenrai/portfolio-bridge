#!/usr/bin/env bash
# verify-all.sh - Fail-Fast Pipeline Verification Script
# Executes: App/Node TS Check -> API TS Check -> Lint -> Vitest -> Vite Build

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

echo "=================================================="
echo "🚀 [Quality Gate] Starting Full Pipeline Check..."
echo "=================================================="

# 1. App & Node Type Check (Fail-Fast via Project References)
echo "🔍 Step 1: Checking TypeScript types (npx tsc -b --noEmit)..."
npx tsc -b --noEmit
echo "✅ Step 1 Passed: 0 App/Node Type Errors"
echo ""

# 2. API Edge Runtime Type Check
echo "🔍 Step 2: Checking Vercel Edge API types (npm run typecheck:api)..."
npm run typecheck:api
echo "✅ Step 2 Passed: 0 API Type Errors"
echo ""

# 3. Lint Check
echo "🔍 Step 3: Running ESLint (npm run lint)..."
npm run lint
echo "✅ Step 3 Passed: 0 Lint Errors"
echo ""

# 4. Unit Tests
echo "🔍 Step 4: Running Vitest Unit Tests (npx vitest run)..."
npx vitest run
echo "✅ Step 4 Passed: All Unit Tests Green"
echo ""

# 5. Production Build
echo "🔍 Step 5: Running Production Build (npm run build)..."
npm run build
echo "✅ Step 5 Passed: Production Build Succeeded"
echo ""

echo "=================================================="
echo "🎉 [Quality Gate] All 5 checks passed successfully!"
echo "=================================================="
