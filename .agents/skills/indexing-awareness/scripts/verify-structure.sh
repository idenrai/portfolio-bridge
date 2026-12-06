#!/usr/bin/env bash
# verify-structure.sh - Antigravity 2.0 Agent Harness Integrity & SSoT Auditor
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"
cd "$PROJECT_ROOT" || exit 1

echo "🔍 Verifying Antigravity 2.0 agent harness integrity..."
echo "   Project root: $PROJECT_ROOT"
echo "============================================================"

if [ ! -f "AGENTS.md" ]; then
  echo "❌ AGENTS.md not found at project root."
  exit 1
fi

node -e '
const fs = require("fs");
const path = require("path");

const agentsMd = fs.readFileSync("AGENTS.md", "utf8");
let exitCode = 0;

function parseFrontmatter(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const map = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kv) {
      map[kv[1]] = kv[2].replace(/^["'\'']|["'\'']$/g, "").trim();
    }
  }
  return map;
}

// 1. Rules Check (Antigravity 2.0 trigger validation)
console.log("Checking Rules (.agents/rules/)...");
const validTriggers = new Set(["always_on", "glob", "model_decision", "manual"]);
const ruleFiles = fs.readdirSync(".agents/rules").filter(f => f.endsWith(".md")).sort();
for (const file of ruleFiles) {
  const fullPath = path.join(".agents/rules", file);
  const content = fs.readFileSync(fullPath, "utf8");
  const fm = parseFrontmatter(content);
  if (!fm) {
    console.log("❌ Missing YAML frontmatter in rule:", file);
    exitCode = 1;
  } else if (fm.applyTo !== undefined) {
    console.log("❌ Legacy VS Code applyTo frontmatter found in rule:", file);
    exitCode = 1;
  } else if (!validTriggers.has(fm.trigger)) {
    console.log("❌ Invalid or missing Antigravity trigger in rule:", file, "(got:", fm.trigger, ")");
    exitCode = 1;
  } else if (fm.trigger === "glob" && !fm.globs) {
    console.log("❌ Missing globs for glob-triggered rule:", file);
    exitCode = 1;
  } else if (!agentsMd.includes(file)) {
    console.log("❌ Rule missing in AGENTS.md:", file);
    exitCode = 1;
  } else {
    console.log(`✅ Rule valid & registered: ${file} [trigger: ${fm.trigger}]`);
  }
}

// 2. Declarative Subagents Check (.agents/agents/)
console.log("\nChecking Declarative Subagents (.agents/agents/)...");
if (fs.existsSync(".agents/agents")) {
  const agentFiles = fs.readdirSync(".agents/agents").filter(f => f.endsWith(".md")).sort();
  for (const file of agentFiles) {
    const content = fs.readFileSync(path.join(".agents/agents", file), "utf8");
    const fm = parseFrontmatter(content);
    if (!fm || !fm.name || !fm.description || fm.subagent !== "true") {
      console.log("❌ Invalid subagent frontmatter in:", file);
      exitCode = 1;
    } else if (!agentsMd.includes(file)) {
      console.log("❌ Subagent missing in AGENTS.md:", file);
      exitCode = 1;
    } else {
      console.log(`✅ Subagent valid & registered: ${file}`);
    }
  }
}

// 3. Skills Check (.agents/skills/)
console.log("\nChecking Skills (.agents/skills/)...");
const skillDirs = fs.readdirSync(".agents/skills", { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

for (const dir of skillDirs) {
  const skillMdPath = path.join(".agents/skills", dir, "SKILL.md");
  if (!fs.existsSync(skillMdPath)) {
    console.log("❌ Missing SKILL.md in:", dir);
    exitCode = 1;
    continue;
  }
  const fm = parseFrontmatter(fs.readFileSync(skillMdPath, "utf8"));
  if (!fm || fm.name !== dir || !fm.description) {
    console.log(`❌ Invalid SKILL.md frontmatter in ${dir} (name=${fm?.name}, hasDesc=${Boolean(fm?.description)})`);
    exitCode = 1;
    continue;
  }
  if (!agentsMd.includes(`/${dir}/`)) {
    console.log("⚠️  Skill not registered in AGENTS.md:", dir);
    exitCode = 1;
  } else {
    console.log(`✅ Skill valid & registered: ${dir}`);
  }
}

// 4. Lifecycle Hooks Check (.agents/hooks.json)
console.log("\nChecking Lifecycle Hooks (.agents/hooks.json)...");
if (!fs.existsSync(".agents/hooks.json")) {
  console.log("❌ .agents/hooks.json missing!");
  exitCode = 1;
} else {
  try {
    const hooksJson = JSON.parse(fs.readFileSync(".agents/hooks.json", "utf8"));
    for (const [hookName, cfg] of Object.entries(hooksJson)) {
      for (const ev of ["SessionStart", "PreToolUse", "PostToolUse", "PreInvocation", "PostInvocation", "Stop"]) {
        const list = cfg?.[ev];
        if (!Array.isArray(list)) continue;
        const handlers = list.flatMap(item => Array.isArray(item.hooks) ? item.hooks : [item]);
        for (const h of handlers) {
          if (typeof h?.command === "string") {
            const m = h.command.match(/(\.\/[^\s"'\'']+)/);
            if (m) {
              const scriptPath = path.resolve(".agents", m[1]);
              if (!fs.existsSync(scriptPath)) {
                console.log(`❌ Hook ${hookName} (${ev}) references missing script: ${m[1]}`);
                exitCode = 1;
              } else {
                console.log(`✅ Hook ${hookName} (${ev}) -> ${m[1]}`);
              }
            }
          }
        }
      }
    }
  } catch (err) {
    console.log("❌ Invalid JSON in .agents/hooks.json:", err.message);
    exitCode = 1;
  }
}

console.log("============================================================");
console.log(`Summary: ${ruleFiles.length} rules, ${skillDirs.length} skills checked.`);
if (exitCode === 0) {
  console.log("🎉 All harness checks passed!");
} else {
  console.log("⚠️  Harness issues detected above.");
}
process.exit(exitCode);
'
