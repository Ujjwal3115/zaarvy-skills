---
name: valid-skill-sample
description: Validates API payloads. Use when editing route handlers. Do NOT use for CSS styling.
category: guardrail
tags:
  - guardrail
---
## Skill Purpose
Validates API payloads.
## Trigger Conditions
Use when editing route handlers.
## Execution Protocol
1. Validate input with Zod.
## Constraints
- NEVER trust unvalidated req.body.
## Output Contract
Return validation receipt.
