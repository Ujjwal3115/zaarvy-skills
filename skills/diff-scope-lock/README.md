# Diff Scope Lock

Anti-creep patch guardrail that keeps coding agents from turning a 10-line bug fix into a 400-line rewrite.

## Quickstart

```bash
# Claude Code
cp -r skills/diff-scope-lock .claude/skills/

# Antigravity
cp -r skills/diff-scope-lock .gemini/skills/
```

## What It Blocks
- Unrequested library swaps mid-task (e.g., `axios` -> `fetch`)
- Drive-by Prettier/ESLint reformatting of untouched lines
- "While I'm here" helper renames and import reordering
