---
name: skill-forge
description: Governs how new SKILL.md files are authored and updated in zaarvy-skills. Use when creating, refactoring, or reviewing any SKILL.md file or agent rule directory. Do NOT use for general application feature code or runtime prompt engineering unrelated to agent skill definitions.
category: scaffolding
tags:
  - scaffolding
  - meta-skill
  - authoring
  - standards
---

## Skill Purpose
Enforces lean, deterministic, schema-compliant `SKILL.md` authoring across `zaarvy-skills` so every skill activates accurately, stays under token budgets, and passes `verify-skills.js`.

## Trigger Conditions
- **Use when:** Creating a new `skills/<skill-name>/SKILL.md`, refactoring an existing skill, or reviewing agent rule directories.
- **Do NOT use for:** General application feature code, runtime LLM prompts, or non-skill documentation.

## Execution Protocol

1. **Frontmatter & Naming Gate:**
   - Ensure `name` is lowercase kebab-case and **strictly matches** the parent folder (`skills/<name>/SKILL.md`).
   - Keep `description` under ~100 tokens with **both** positive triggers (`Use when...`) and negative boundaries (`Do NOT use for...`).
   - Use a valid `category`: `optimization | code-analysis | mocking | testing | security | scaffolding | ui-design | guardrail | devops | performance | refactoring`.

2. **Structure & Token Budget:**
   - Include all 5 required headings: `## Skill Purpose`, `## Trigger Conditions`, `## Execution Protocol`, `## Constraints`, `## Output Contract`.
   - Keep `SKILL.md` strictly **under 300 lines**. Offload bulky reference tables to `references/`.
   - Include crisp imperative rules and minimal `Bad` vs `Good` examples.

3. **Verification Checklist:**
   - [ ] Folder name matches `name` in frontmatter.
   - [ ] `description` has both `Use when` and `Do NOT use for`.
   - [ ] Total `SKILL.md` length `< 300` lines.
   - [ ] At least one realistic fixture in `test-fixtures/`.
   - [ ] `node scripts/verify-skills.js --sync` exits with `0`.

### Examples (Bad vs Good)
```yaml
# Bad: Vague description, missing negative boundary
description: Helps with React performance.

# Good: Concrete positive + negative triggers
description: Prevents SSR/client hydration mismatches and "use client" creep. Use when editing Next.js App Router pages or RSCs. Do NOT use for pure client-only SPAs or backend Python scripts.
```

## Constraints
- **NEVER** omit `Do NOT use for:` exclusions in `description`.
- **NEVER** exceed 300 lines in `SKILL.md`.
- **NEVER** mark a skill task complete without running `node scripts/verify-skills.js --sync`.

## Output Contract
```markdown
### ⚒️ Skill Forge Audit
**Skill:** `<skill-name>` | **Lines:** `<count>/300`
**Schema & Sync:** `node scripts/verify-skills.js --sync` → PASS (Exit 0)
```
