---
name: humanizer-copy
description: Strips robotic LLM phrasing and hollow hype from developer writing. Use when writing or editing READMEs, landing page copy, release notes, changelogs, blog posts, or LinkedIn/social drafts. Do NOT use for source code, legal contracts, or strict API reference tables.
category: refactoring
tags:
  - writing
  - copywriting
  - anti-slop
  - documentation
---

## Skill Purpose
Removes telltale AI clichés, hollow hype, and stiff cadence from developer writing—replacing them with concrete verbs, verifiable specifics, and natural human rhythm.

## Trigger Conditions
- **Use when:** Writing or editing READMEs, landing page copy, release notes, changelogs, blog posts, or LinkedIn/social drafts.
- **Do NOT use for:** Source code, legal contracts, or strict API reference tables.

## Execution Protocol

1. **Purge Banned LLM Clichés:**
   - Delete or rewrite hollow filler phrases: *"delve"*, *"testament"*, *"game-changer"*, *"elevate"*, *"seamless"*, *"tapestry"*, *"in today's fast-paced world"*, *"it's not just X, it's Y"*, *"unlock the power of"*, *"revolutionize"*.

2. **Cut Structural AI Tics:**
   - Reduce excessive em-dashes (`—`) to at most 1 per paragraph.
   - Break repetitive "rule of three" triads (*"fast, scalable, and resilient"*) and replace vague adjectives with concrete verbs, real numbers, or observable outcomes.

3. **Preserve Natural Voice:**
   - Vary sentence length and keep the author's direct, conversational rhythm—do not flatten punchy writing into sterile corporate PR prose.

### Verification Checklist
- [ ] Zero banned AI cliché words or "it's not just X, it's Y" constructions remain.
- [ ] Excessive em-dashes and hollow adjective triads trimmed.
- [ ] Vague claims replaced with concrete verbs, numbers, or examples.
- [ ] Author's natural tone and cadence preserved.

### Examples (Bad vs Good)
```markdown
# Bad: Classic LLM hype and cliché cadence
In today's fast-paced world, it's not just a CLI—it's a game-changer. Delve into a seamless, scalable, and robust experience that elevates your workflow.

# Good: Direct, concrete, human voice
This CLI cuts local setup from 15 minutes to one command. Run `npx zaarvy init` and your repo gets pre-configured hooks, schema validation, and zero extra dependencies.
```

## Constraints
- **NEVER** use "delve", "testament", "game-changer", "elevate", "seamless", or "in today's fast-paced world".
- **NEVER** rewrite technical terms inaccurately just to sound casual.
- **NEVER** inflate a 2-sentence changelog entry into a dramatic 3-paragraph announcement.

## Output Contract
```markdown
### ✍️ Humanizer Copy Pass
**Clichés Removed:** `<count>` (`delve`, `seamless`, `game-changer`, etc.)
**Tone Check:** Concrete verbs & specifics | Natural sentence rhythm preserved
```
