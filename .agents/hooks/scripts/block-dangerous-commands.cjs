#!/usr/bin/env node

/**
 * block-dangerous-commands.cjs
 * Antigravity 2.0 Lifecycle Hook: PreToolUse gate for `run_command`
 * Prevents destructive commands (force-push, hard-reset, git clean -f, git checkout/restore .,
 * rm -rf, deleting main/master branch, --no-verify)
 */

const fs = require("fs");

try {
  const stdinBuffer = fs.readFileSync(0);
  if (!stdinBuffer || stdinBuffer.length === 0) {
    console.log(JSON.stringify({ decision: "allow" }));
    process.exit(0);
  }

  const payload = JSON.parse(stdinBuffer.toString("utf-8"));
  const command = payload?.toolCall?.args?.CommandLine || "";

  if (!command) {
    console.log(JSON.stringify({ decision: "allow" }));
    process.exit(0);
  }

  let denyReason = "";

  // 1. Force push 방어 (-f, --force, +main/+master)
  if (/\bgit\s+push\b.*(?:-f\b|--force|\s\+(?:[^\s:]+:)?(?:main|master)\b)/.test(command)) {
    denyReason = "Force push is strictly prohibited. Use git push without --force.";
  }
  // 2. Hard reset 방어
  else if (/\bgit\s+reset\s+--hard\b/.test(command)) {
    denyReason = "git reset --hard is prohibited as it destroys uncommitted changes.";
  }
  // 3. git clean -f 방어 (미추적 파일 강제 삭제 방지)
  else if (/\bgit\s+clean\b.*(?:-[a-zA-Z]*f|--force)/.test(command)) {
    denyReason = "git clean -f is prohibited as it deletes untracked files irreversibly.";
  }
  // 4. 작업 트리 전체 덮어쓰기 방어 (git checkout [--] . / git restore [--] .)
  else if (/\bgit\s+(?:checkout(?:\s+--)?\s+\.|restore(?:\s+--worktree|\s+--staged|\s+--source=\S+|\s+--)*(?:\s+--)?\s+\.)(?:\s|$)/.test(command)) {
    denyReason = "Discarding all working tree changes (git checkout . / git restore .) is prohibited.";
  }
  // 5. Recursive force delete 방어 (rm -rf, rm -r -f 등)
  else if (/(?:^|[;&|]\s*|&&\s*|\|\|\s*)rm\b(?=[^;&|\n]*\s-[a-zA-Z]*r|[^;&|\n]*\s--recursive)(?=[^;&|\n]*\s-[a-zA-Z]*f|[^;&|\n]*\s--force)/.test(command)) {
    denyReason = "rm -rf is prohibited. Use targeted and safe file deletions instead.";
  }
  // 6. Git hook 우회 방어 (--no-verify)
  else if (/--no-verify/.test(command)) {
    denyReason = "Bypassing git hooks with --no-verify is strictly prohibited.";
  }
  // 7. main / master 브랜치 및 태그 삭제 방어
  else if (/\bgit\s+(?:branch|tag)\s+(?:-[dD]|--delete)\b.*\b(?:main|master)\b/.test(command)) {
    denyReason = "Deleting the main/master branch or tag is strictly prohibited.";
  }

  if (denyReason) {
    const shortCmd = command.slice(0, 80);
    console.log(
      JSON.stringify({
        decision: "deny",
        reason: `Blocked by Safety Guard: ${denyReason} (command: ${shortCmd}...)`,
      }),
    );
    process.exit(0);
  }

  console.log(JSON.stringify({ decision: "allow" }));
  process.exit(0);
} catch {
  // 에러 발생 시 fail-open (도구 실행 허용)
  console.log(JSON.stringify({ decision: "allow" }));
  process.exit(0);
}
