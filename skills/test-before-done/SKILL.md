---
name: test-before-done
description: Prevents an agent from claiming a feature or fix is complete until it identifies edge cases, checks failure modes, and runs or proposes concrete verification steps rather than assuming the happy path works.
category: testing
tags:
  - testing
  - verification
  - edge-cases
  - quality-gate
---

## Skill Purpose
Eliminates premature "done" claims by requiring the agent to enumerate edge cases, inspect failure modes, and execute or specify concrete verification steps before declaring any feature or bug fix complete.

## Trigger Conditions
Activate this skill whenever:
- Concluding any code edit, bug fix, refactor, or feature implementation.
- About to write "Done", "Fixed", "Complete", or "Ready to merge".
- User asks to "verify this works", "check edge cases", or "make sure nothing broke".

## Execution Protocol

1. **Pre-Completion Gate**:
   - Intercept any completion claim before sending the final response.

2. **Edge Case & Failure Mode Matrix**:
   - Identify at least **3 concrete edge cases** relevant to the change:
     - Boundary/empty inputs (`null`, `undefined`, `""`, `0`, `[]`).
     - Auth/permission failures (`401`, `403`, missing token).
     - Network/timeout or malformed payload failures.
     - Concurrency/idempotency (double-click, duplicate webhook).

3. **Concrete Verification Execution**:
   - Run the relevant unit tests, typecheck (`tsc --noEmit`), linter, or reproduction command.
   - If no automated runner is available or an external dependency blocks execution, **explicitly state what was not run** and provide the exact runnable verification command.

4. **Honest Status Reporting**:
   - Report exact observed counts and exit codes. Never extrapolate a mocked or filtered run as a full suite pass.

## Constraints
- **NEVER** claim a fix is verified without running a check or stating the exact unverified gap.
- **NEVER** assume the happy path implies edge cases work.
- **NEVER** report tests as passing if they were skipped, mocked away, or run before the final edit.

## Output Contract
Append a Verification Gate Receipt to every completion response:

```markdown
### ✅ Verification Gate Receipt
**Checks Executed:** `<command>` → `<exit code / pass count>`
**Edge Cases Checked:**
1. `<edge case 1>` — Verified / Needs manual check
2. `<edge case 2>` — Verified / Needs manual check
3. `<edge case 3>` — Verified / Needs manual check
**Unverified Gaps:** None (or exact list of what could not be run)
```
