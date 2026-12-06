#!/usr/bin/env bash
# audit-i18n.sh - Verifies bidirectional translation key consistency across types.ts and ko/en/ja/de
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

I18N_DIR="src/i18n"
TMP_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR"' EXIT

echo "=================================================="
echo "🌐 [i18n Audit] Verifying bidirectional locale & types parity..."
echo "=================================================="

# Translations 인터페이스 내부의 최상위 키(optional `?` 포함)만 추출
awk '/^export interface Translations \{/{in_block=1; next} /^\}/{if(in_block) exit} in_block && /^  [a-zA-Z_][a-zA-Z0-9_]*\??:/{
  sub(/^  /, "");
  sub(/\??:.*$/, "");
  print
}' "$I18N_DIR/types.ts" | sort -u > "$TMP_DIR/types.txt"

# 각 로캘 객체 내부의 최상위 키(2칸 들여쓰기)만 추출
extract_locale_keys() {
  local file="$1"
  local outfile="$2"
  awk '/^export const [a-z]+: Translations = \{/{in_block=1; next} /^\};/{if(in_block) exit} in_block && /^  [a-zA-Z_][a-zA-Z0-9_]*[[:space:]]*[:(]/{
    sub(/^  /, "");
    sub(/[[:space:]]*[:(].*$/, "");
    print
  }' "$file" | sort -u > "$outfile"
}

extract_locale_keys "$I18N_DIR/ko.ts" "$TMP_DIR/ko.txt"
extract_locale_keys "$I18N_DIR/en.ts" "$TMP_DIR/en.txt"
extract_locale_keys "$I18N_DIR/ja.ts" "$TMP_DIR/ja.txt"
extract_locale_keys "$I18N_DIR/de.ts" "$TMP_DIR/de.txt"

HAS_ERROR=0

check_parity() {
  local label="$1"
  local target_file="$2"
  local missing extra
  missing=$(comm -23 "$TMP_DIR/types.txt" "$target_file")
  extra=$(comm -13 "$TMP_DIR/types.txt" "$target_file")

  if [[ -n "$missing" || -n "$extra" ]]; then
    if [[ -n "$missing" ]]; then
      echo "❌ Missing in ${label} (defined in types.ts):"
      echo "$missing" | sed 's/^/   - /'
    fi
    if [[ -n "$extra" ]]; then
      echo "❌ Extra in ${label} (missing in types.ts):"
      echo "$extra" | sed 's/^/   + /'
    fi
    HAS_ERROR=1
  else
    local count
    count=$(wc -l < "$target_file" | tr -d ' ')
    echo "✅ ${label} matches types.ts (${count} keys)"
  fi
}

check_parity "ko.ts" "$TMP_DIR/ko.txt"
check_parity "en.ts" "$TMP_DIR/en.txt"
check_parity "ja.ts" "$TMP_DIR/ja.txt"
check_parity "de.ts" "$TMP_DIR/de.txt"

echo "=================================================="
if [[ $HAS_ERROR -eq 0 ]]; then
  echo "🎉 [i18n Audit] types.ts and all 4 locale files are 100% in bidirectional sync!"
  exit 0
else
  echo "⚠️  [i18n Audit] Translation discrepancies detected. Please resolve above."
  exit 1
fi
