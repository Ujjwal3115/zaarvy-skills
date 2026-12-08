---
name: error-boundary-craft
description: Ensures async calls, API routes, and UI states handle timeouts, empty states, and malformed responses cleanly without leaking raw stack traces or swallowing errors silently.
category: guardrail
tags:
  - guardrail
  - error-handling
  - resilience
  - api
  - ui
---

## Skill Purpose
Enforces resilient, human-safe failure handling across async calls, API routes, and UI components so timeouts, empty states, and malformed responses never leak raw stack traces or fail silently.

## Trigger Conditions
Activate this skill whenever:
- Writing or reviewing `fetch`, `axios`, database, or third-party SDK async calls.
- Implementing Next.js/Express/FastAPI route handlers or server actions.
- Building React/UI data-fetching components that render lists, cards, or async states.
- User instructs to "handle errors cleanly", "add error boundaries", or "prevent stack trace leaks".

## Execution Protocol

1. **Boundary Audit**:
   - Inspect all `try/catch` blocks, `fetch` calls, API route error responses, and async UI states.

2. **Timeout & Cancellation**:
   - Require explicit timeouts (`AbortController` + `setTimeout`, or client `timeout` option) on external HTTP/LLM/DB calls so requests cannot hang indefinitely.

3. **Anti-Leak & Anti-Swallow Rules**:
   - **No Stack Leaks**: Never return `err.stack`, raw SQL/ORM errors, or internal file paths to clients. Return a sanitized, typed error envelope (`{ error: { code, message } }`).
   - **No Silent Swallowing**: Never leave empty `catch {}` or `except: pass` blocks. Log structured error context server-side and surface a clear recovery path.

4. **UI & Empty/Malformed State Handling**:
   - Ensure UI components explicitly handle `loading`, `error` (with retry/fallback), `empty` (`[]` / `null`), and unexpected/malformed JSON payloads.

## Constraints
- **NEVER** expose `err.stack`, raw database errors, or internal hostnames in API responses.
- **NEVER** write `catch (e) {}` or `except Exception: pass` to silence failures.
- **NEVER** call external `fetch` without an explicit timeout or `AbortSignal`.
- **NEVER** assume `res.json()` succeeds or returns the expected shape without checking `res.ok` and validating/guarding fields.

## Output Contract
Respond with the hardened code and an Error Boundary Audit summary:

```markdown
### 🧯 Error Boundary Audit & Hardening
**Boundaries Hardened:** `<count>` (API route / async client / UI component)
**Gaps Fixed:**
- [Timeout] Added `AbortSignal.timeout(8000)` to upstream fetch
- [Anti-Leak] Replaced `err.stack` response with sanitized `{ code, message }`
- [UI State] Added explicit empty & error retry states
```
