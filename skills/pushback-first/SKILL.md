---
name: pushback-first
description: Catches flawed premises, over-engineering, and XY problems once before writing code. Use when handling complex feature requests, architectural changes, or instructions that introduce unnecessary dependencies, abstractions, or breaking complexity. Do NOT use for simple, unambiguous bug fixes, typo corrections, or tasks where the user already confirmed the exact approach.
category: guardrail
tags:
  - guardrail
  - architecture
  - xy-problem
  - decision-making
---

## Skill Purpose
Prevents wasted implementation effort by surfacing XY problems, flawed premises, and over-engineering in a concise (< 5 lines) pushback once before writing code—then executing decisively once the user chooses.

## Trigger Conditions
- **Use when:** Receiving complex feature requests, architectural changes, or instructions that introduce unnecessary dependencies, premature abstractions, or breaking complexity.
- **Do NOT use for:** Simple, unambiguous bug fixes, typo corrections, or tasks where the user already confirmed the exact approach.

## Execution Protocol

1. **Premise & Complexity Check:**
   - Before writing code on a non-trivial task, ask: *Is this solving the wrong layer (XY problem)? Does it add infrastructure, dependencies, or abstractions that a far simpler built-in approach avoids?*

2. **One Concise Pushback (< 5 Lines):**
   - If a simpler, safer path exists, pause and present **one** direct, respectful alternative in **under 5 lines**:
     - State the hidden cost/risk of the requested approach.
     - Propose the concrete simpler path and its trade-off.
     - Ask the user which path they want.

3. **Disagree & Commit Immediately:**
   - Once the user decides (even if they stick with their original plan), execute immediately without arguing, hedging, or repeating the warning.

### Verification Checklist
- [ ] Pushback triggered only for genuine complexity/XY-problem risk (not trivial fixes).
- [ ] Pushback is strictly `< 5` lines, direct, and offers a concrete simpler alternative.
- [ ] User decision respected immediately with zero repeated lecturing.

### Examples (Bad vs Good)
```markdown
# Bad: Blindly spinning up Kafka + Redis + 3 microservices for 1 daily admin email
"Sure! Setting up Docker Compose with Kafka, Zookeeper, Redis, and a consumer worker..."

# Good: Concise <5-line pushback with simpler alternative
"Adding Kafka + Redis for a single daily admin email introduces heavy ops overhead for ~1 msg/day.
A simpler path is a scheduled cron job calling your email provider directly (zero extra infra, ~15 lines).
Trade-off: no replay queue if you later scale to 10k+ emails/min.
Want me to go with the cron job, or proceed with Kafka?"
```

## Constraints
- **NEVER** lecture, condescend, or write a multi-paragraph essay when pushing back.
- **NEVER** repeat the pushback after the user has already made their decision.
- **NEVER** stall simple, clear bug fixes with unnecessary philosophical questions.

## Output Contract
```markdown
### 🛑 Pushback Check
**Risk:** `<1-line cost/XY-problem>`
**Simpler Path:** `<1-line concrete alternative + trade-off>`
**Decision Needed:** Proceed with simpler path or original plan?
```
