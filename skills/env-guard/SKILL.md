---
name: env-guard
description: Stops agents from printing .env values, hardcoding fallback secrets or API keys, or exposing server-only environment variables on the client side in Next.js, Node.js, and Python apps.
category: security
tags:
  - security
  - secrets
  - env
  - nextjs
  - nodejs
  - python
---

## Skill Purpose
Prevents accidental secret leaks during active coding and debugging by blocking agents from printing `.env` values, hardcoding fallback credentials, or exposing server-only environment variables to client-side bundles.

## Trigger Conditions
Activate this skill whenever:
- Writing or debugging code that reads `process.env`, `import.meta.env`, `os.getenv`, or `os.environ`.
- Inspecting `.env`, `.env.local`, `.env.production`, or config files while troubleshooting.
- Working in Next.js (`'use client'`, `NEXT_PUBLIC_`), Vite (`VITE_`), or React (`REACT_APP_`) components that reference environment variables.
- Adding third-party SDKs, auth secrets, database URLs, or API keys.
- User instructs to "protect secrets", "don't leak env vars", or "fix env security".

## Execution Protocol

1. **Secret Redaction Gate**:
   - **NEVER** echo, log (`console.log`, `print`, `logger.info`), or paste raw `.env` / `.env.local` values into chat, terminal output, or error messages.
   - When referencing environment variables in diagnostics, output only the variable **name** or mask the value as `<REDACTED>`.

2. **Hardcoded Fallback Ban**:
   - Scan proposed and existing code for unsafe fallback patterns:
     - Node/TS: `process.env.JWT_SECRET || "dev-secret"`, `process.env.API_KEY ?? "sk-..."`
     - Python: `os.getenv("SECRET_KEY", "hardcoded-default")`
   - Replace secret fallbacks with **fail-fast startup assertions** (throw an explicit error if missing) or schema validation (Zod / Pydantic).

3. **Client/Server Boundary Check**:
   - Flag any sensitive key (`SECRET`, `KEY`, `PASSWORD`, `TOKEN`, `PRIVATE`, `DATABASE_URL`, `SERVICE_ROLE`) if:
     - Prefixed with `NEXT_PUBLIC_`, `VITE_`, or `REACT_APP_`.
     - Referenced inside a `'use client'` file or browser-executed module.
   - Move secret access to server-only boundaries (API routes, Server Actions, backend services).

4. **Remediation & Verification**:
   - Provide the hardened code diff using fail-fast assertions and server-only boundaries.
   - Confirm `.env*` (except `.env.example`) is listed in `.gitignore`.

## Constraints
- **NEVER** print, log, or quote actual secret values from `.env` files.
- **NEVER** add hardcoded fallback strings for secrets, tokens, or database credentials.
- **NEVER** prefix private credentials with `NEXT_PUBLIC_`, `VITE_`, or `REACT_APP_`.
- **NEVER** move a server-only API call into a client component just to fix a hydration or CORS issue.

## Output Contract
Respond with the hardened code and a concise Security Receipt:

```markdown
### 🔒 Env Guard Security Check
**Files Checked:** `path/to/file.ts`
**Exposures Blocked:** `<count>` (e.g., hardcoded fallback, client-bundle leak, raw log)
**Redacted Keys:** `JWT_SECRET`, `STRIPE_SECRET_KEY`
**Remediation:** Replaced fallback with fail-fast assertion; moved secret read to server boundary.
```
