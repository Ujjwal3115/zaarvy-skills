---
name: doubt-driven-review
description: Runs an adversarial pre-ship self-audit on high-stakes code changes. Use when modifying authentication, billing/payments, database migrations, concurrency logic, security boundaries, or unfamiliar legacy modules. Do NOT use for trivial copy edits, CSS tweaks, or formatting-only commits.
category: code-analysis
tags:
  - code-review
  - adversarial-audit
  - security
  - reliability
---

## Skill Purpose
Eliminates unverified "looks good" assumptions on high-stakes code by running a strict adversarial `CLAIM -> EXTRACT -> DOUBT -> RECONCILE` audit backed by concrete file and command evidence.

## Trigger Conditions
- **Use when:** Modifying authentication, billing/payments, database migrations, concurrency logic, security boundaries, or unfamiliar legacy modules.
- **Do NOT use for:** Trivial copy edits, CSS tweaks, or formatting-only commits.

## Execution Protocol

1. **CLAIM:**
   - State the exact behavior the change is supposed to guarantee (e.g., *"Stripe webhook credits user balance exactly once"*).

2. **EXTRACT:**
   - List every implicit assumption the code relies on (e.g., *"webhook signature is verified"*, *"event ID is deduplicated"*, *"`customer_id` is never null"*, *"balance update is atomic"*).

3. **DOUBT:**
   - Challenge each assumption adversarially: *What if this input is null, replayed twice concurrently, malformed, or called by an unauthenticated client?*

4. **RECONCILE:**
   - Verify every assumption against **actual code lines, types, or executed test commands**. Fix any unverified gap immediately. Never write "should work" without citing the exact file/line or test output that proves it.

### Verification Checklist
- [ ] `CLAIM`, `EXTRACT`, `DOUBT`, and `RECONCILE` steps completed explicitly.
- [ ] Every implicit assumption verified against actual code or test output.
- [ ] Zero unverified "should work" or "looks good" statements remain.

### Examples (Bad vs Good)
```markdown
# Bad: Rubber-stamp completion
"Updated the Stripe webhook handler. Everything looks good and should work!"

# Good: Evidence-backed doubt-driven audit
- **CLAIM:** `invoice.paid` credits org balance once.
- **DOUBT 1:** What if Stripe retries the same `event.id` concurrently? → **RECONCILE:** `webhook_events.event_id` has a `UNIQUE` constraint (`schema.sql:44`) and handler wraps insert + credit in one transaction (`webhook.ts:31-48`).
- **DOUBT 2:** What if `invoice.customer` is null? → **RECONCILE:** Fixed missing null guard at `webhook.ts:19` and verified with `npm test -- webhook.test.ts` (4/4 passed).
```

## Constraints
- **NEVER** report "should work" or "looks good" on high-stakes code without citing concrete file paths, line numbers, or test output.
- **NEVER** skip checking replay/idempotency, nullability, and auth boundaries on payment/auth/migration diffs.

## Output Contract
```markdown
### 🔍 Doubt-Driven Review
**CLAIM:** `<exact guarantee>`
| Implicit Assumption | Adversarial Doubt | Reconciled Evidence (`file:line` / test) | Status |
| :--- | :--- | :--- | :--- |
| `<assumption>` | `<failure mode>` | `<proof or fix>` | ✅ Verified / 🛑 Fixed |
```
