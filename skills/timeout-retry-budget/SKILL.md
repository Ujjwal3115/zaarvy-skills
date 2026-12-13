---
name: timeout-retry-budget
description: Prevents hung requests, cascading failures, and retry storms on external network calls. Use when adding or modifying fetch(), Axios, HTTP clients, LLM API calls, third-party webhooks, or external SDK integrations. Do NOT use for in-memory pure computations or local static asset imports.
category: guardrail
tags:
  - guardrail
  - resilience
  - timeouts
  - retries
  - network
---

## Skill Purpose
Prevents hung processes and retry storms by enforcing explicit timeouts, bounded jittered retries on idempotent transient failures, and graceful degradation on outbound network calls.

## Trigger Conditions
- **Use when:** Adding or modifying `fetch()`, Axios, HTTP clients, LLM API calls, third-party webhooks, or external SDK integrations.
- **Do NOT use for:** In-memory pure computations or local static asset imports.

## Execution Protocol

1. **Mandatory Explicit Timeout:**
   - Every outbound HTTP or SDK call must specify `AbortSignal.timeout(ms)` (or client `timeout`). Never rely on infinite defaults.

2. **Bounded Idempotent Retries:**
   - Retry **only** transient status codes (`408`, `429`, `502`, `503`, `504`, network resets) on **idempotent** operations.
   - Use capped exponential backoff with jitter and `maxRetries <= 3`. Never retry `400`/`401`/`403`/`404` or non-idempotent `POST`s without an idempotency key.

3. **Graceful Degradation:**
   - Catch timeout/upstream failures and return a structured error or fallback state—never leave unhandled promise rejections.

### Examples (Bad vs Good)
```ts
// Bad: Infinite timeout + blind retry on all errors
const res = await fetch('https://api.partner.com/data');

// Good: Explicit timeout + bounded retry on transient errors
const res = await fetch('https://api.partner.com/data', {
  signal: AbortSignal.timeout(8000),
});
```

## Constraints
- **NEVER** make outbound network calls without an explicit timeout.
- **NEVER** retry non-idempotent mutations without an idempotency key.
- **NEVER** use unbounded or zero-delay retry loops.

## Output Contract
```markdown
### ⏱️ Timeout & Retry Budget
**Timeout Enforced:** `<ms>` (`AbortSignal.timeout`)
**Retry Policy:** Max `<= 3` with exponential backoff + jitter (transient only)
**Fallback:** Graceful error state returned
```
