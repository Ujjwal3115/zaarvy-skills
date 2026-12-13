---
name: dep-bloat-gate
description: Prevents unnecessary third-party package installs when native APIs or existing dependencies suffice. Use when planning or running npm install, pnpm add, yarn add, bun add, pip install, or cargo add. Do NOT use for updating lockfiles for existing approved dependencies or fixing critical security CVEs.
category: optimization
tags:
  - optimization
  - dependencies
  - bundle-size
  - zero-dep
---

## Skill Purpose
Prevents dependency bloat and supply-chain risk by requiring a native-API and existing-dependency check before installing any new third-party package.

## Trigger Conditions
- **Use when:** Any plan or command involves `npm install`, `pnpm add`, `yarn add`, `bun add`, `pip install`, or `cargo add`.
- **Do NOT use for:** Updating lockfiles for existing approved dependencies or patching critical security CVEs.

## Execution Protocol

1. **Native Platform Check (< 40 Lines Rule):**
   - Check if built-in APIs (`Intl`, `crypto.randomUUID()`, `fetch`, `URLSearchParams`, `structuredClone`, CSS Grid/Subgrid, Python stdlib) or an already-installed dependency solve the need in `< 40` lines of clean code.

2. **Bloat & Duplication Rejection:**
   - Reject single-function micro-packages (`is-odd`, `left-pad`-style wrappers), abandoned packages, or libraries that duplicate an existing dependency in `package.json` / `pyproject.toml`.

3. **Justification Gate:**
   - When a new package is genuinely warranted (e.g., complex cryptography, parsing, UI primitives), explicitly state its bundle/runtime impact and maintenance health.

### Examples (Bad vs Good)
```bash
# Bad: Installing uuid + axios + lodash.debounce for trivial tasks
npm install uuid axios lodash.debounce

# Good: Use native crypto.randomUUID(), fetch(), and a 10-line debounce helper
```

## Constraints
- **NEVER** install a package for functionality achievable in `< 40` lines of native code.
- **NEVER** add a second library that duplicates an existing one in the repo.

## Output Contract
```markdown
### 📦 Dep Bloat Gate
**Proposed Package:** `<name>` → **Decision:** `APPROVED` | `REJECTED (Native Alternative)`
**Rationale:** [Native API / existing dep / justified complex domain]
```
