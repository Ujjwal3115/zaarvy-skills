---
name: race-condition-hunter
description: Eliminates async race conditions, stale React state updates, and double-submit mutations. Use when writing React useEffect data fetching, debounced search inputs, form/payment submission handlers, webhook processors, or shared-counter DB updates. Do NOT use for pure synchronous utility functions or static markup.
category: guardrail
tags:
  - guardrail
  - concurrency
  - react
  - idempotency
  - database
---

## Skill Purpose
Prevents stale UI overwrites, duplicate mutations, and lost-update database bugs by enforcing cancellation guards, idempotency, and atomic transactions.

## Trigger Conditions
- **Use when:** Writing React `useEffect` data fetching, debounced search inputs, form/payment submission handlers, webhook processors, or shared-counter DB updates.
- **Do NOT use for:** Pure synchronous utility functions or static markup.

## Execution Protocol

1. **Cancel Stale Async Effects:**
   - In `useEffect` fetches, pass an `AbortController.signal` and abort in the cleanup function (or guard with a `let cancelled = false` / request-ID check).

2. **Double-Submit & Idempotency Guard:**
   - Disable submit buttons while `isSubmitting` is true and attach idempotency keys on mutating requests (`POST`/`PUT`/`DELETE`/payments/webhooks).

3. **Atomic DB Read-Modify-Write:**
   - Wrap shared balance, inventory, or counter updates in atomic SQL (`SET count = count - 1 WHERE count > 0`) or serializable transactions—never read-then-write in application memory.

### Examples (Bad vs Good)
```tsx
// Bad: Stale response can overwrite newer search results
useEffect(() => {
  fetch(`/api/search?q=${query}`).then(r => r.json()).then(setResults);
}, [query]);

// Good: AbortController cancels in-flight stale request
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${query}`, { signal: controller.signal })
    .then(r => r.json())
    .then(setResults)
    .catch(err => { if (err.name !== 'AbortError') setError(err); });
  return () => controller.abort();
}, [query]);
```

## Constraints
- **NEVER** leave `useEffect` async fetches without cleanup cancellation.
- **NEVER** allow unguarded double-clicks on payment or mutation buttons.
- **NEVER** perform non-atomic read-modify-write on shared counters/balances.

## Output Contract
```markdown
### ⚡ Race Condition Hunter
**Async Effects Guarded:** `AbortController` cleanup verified
**Mutations Protected:** Submit lock + idempotency key
**DB Updates:** Atomic / transactional
```
