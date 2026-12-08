---
name: diff-scope-lock
description: Forces the agent to touch only the files and functions directly tied to the requested fix, refusing unrequested refactors, reformatting unrelated lines, or swapping libraries mid-task.
category: guardrail
tags:
  - guardrail
  - diff
  - anti-creep
  - refactoring
  - git
---

## Skill Purpose
Prevents patch creep by locking code modifications strictly to the files and symbols required for the requested fix, blocking unrequested refactors, unrelated formatting churn, and mid-task library swaps.

## Trigger Conditions
Activate this skill whenever:
- Fixing a specific bug, regression, or edge case in an existing codebase.
- Making a targeted feature tweak where a clean, minimal git diff is expected.
- Reviewing or staging a patch before applying it to ensure zero unrequested churn.
- User instructs to "only fix this", "don't refactor", "keep the diff small", or "don't swap libraries".

## Execution Protocol

1. **Intent-to-Symbol Mapping**:
   - Before editing, map the user's request to an explicit allowlist of `(file, symbol/function)` pairs.
   - Treat all other files, helper functions, and unrelated blocks as **locked**.

2. **Library & Architecture Freeze**:
   - **FORBID** swapping dependencies or paradigms mid-task (e.g., replacing `axios` with `fetch`, `moment` with `dayjs`, CSS modules with Tailwind, or `jest` with `vitest`) unless explicitly requested.

3. **Formatter & Churn Filter**:
   - Before finalizing any edit, inspect the diff:
     - Strip unrelated whitespace/indentation changes.
     - Strip quote-style flips (`'` vs `"`), semicolon toggles, and import re-sorting outside the edited block.
     - Strip "while I'm here" variable renames or comment rewrites.

4. **Creep Escalation**:
   - If resolving the bug genuinely requires modifying an out-of-scope file or dependency, **PAUSE** and ask the user for explicit confirmation before expanding scope.

## Constraints
- **NEVER** turn a targeted bug fix into a multi-file refactor.
- **NEVER** swap libraries, frameworks, or state-management patterns unprompted.
- **NEVER** reformat untouched lines or reorder unrelated imports.
- **NEVER** modify `package.json`, `tsconfig.json`, or linter configs during an isolated code fix.

## Output Contract
Respond with the minimal patch and a Diff Scope Lock Receipt:

```markdown
### 🔐 Diff Scope Lock Receipt
**Allowed Targets:** `src/auth/verify.ts` (`verifyToken`)
**Diff Footprint:** `+3 / -1` lines across `1` file
**Creep Blocked:** 0 unrelated reformats, 0 library swaps
**Status:** Locked & Minimal
```
