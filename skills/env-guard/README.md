# Env Guard

Active coding and debugging guardrail that stops AI agents from printing `.env` values, hardcoding fallback secrets, or leaking server-only environment variables to client bundles.

## Quickstart

```bash
# Claude Code
cp -r skills/env-guard .claude/skills/

# Antigravity
cp -r skills/env-guard .gemini/skills/
```

## What It Catches
- `console.log(process.env.API_KEY)` or `print(os.getenv("OPENAI_API_KEY"))`
- Hardcoded secret fallbacks like `process.env.JWT_SECRET || "dev-secret"`
- Server secrets prefixed with `NEXT_PUBLIC_`, `VITE_`, or `REACT_APP_`
- Server-only env reads inside `'use client'` components
