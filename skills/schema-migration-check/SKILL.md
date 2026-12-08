---
name: schema-migration-check
description: Prompts a pre-flight safety checklist before modifying database tables, columns, indexes, or API payloads—flagging breaking changes, missing backfills, lock hazards, and silent row-level permission gaps.
category: guardrail
tags:
  - guardrail
  - database
  - migrations
  - api-contract
  - security
---

## Skill Purpose
Prevents production outages, data loss, and silent authorization leaks by running a pre-flight safety checklist before any database schema migration or API payload contract change.

## Trigger Conditions
Activate this skill whenever:
- Creating or editing SQL migrations, Prisma schemas, Drizzle/TypeORM entities, Alembic/Django migrations.
- Adding, dropping, renaming, or altering database columns, constraints, or indexes.
- Modifying REST/GraphQL/tRPC API request or response payload shapes.
- Creating new database tables or endpoints that store user- or tenant-owned data.
- User instructs to "add a column", "update the schema", "migrate the DB", or "change the API response".

## Execution Protocol

1. **Change Classification**:
   - Classify the modification: `ADD_COLUMN`, `DROP_OR_RENAME`, `TYPE_OR_NULL_CHANGE`, `INDEX_CHANGE`, `NEW_TABLE`, or `API_PAYLOAD_CHANGE`.

2. **Breaking Change & Expand-Contract Check**:
   - Flag destructive operations (`DROP COLUMN`, `RENAME COLUMN`, `NOT NULL` without default/backfill, removing or renaming API response fields).
   - Require an **expand-and-contract** rollout (add new nullable field -> dual-write/backfill -> switch readers -> drop old field) for live systems.

3. **Backfill & Lock Safety**:
   - Check that new `NOT NULL` or derived columns have a deterministic backfill plan.
   - Flag blocking index creation on large tables; recommend non-blocking alternatives (e.g., `CREATE INDEX CONCURRENTLY` in Postgres).

4. **Row-Level Security (RLS) & Auth Audit**:
   - For any new table, view, or API payload: verify tenant/user ownership enforcement (`RLS` policies, `WHERE user_id = ?`, or server-side auth checks) and confirm no sensitive internal fields are leaked in responses.

## Constraints
- **NEVER** propose `DROP COLUMN` or `ALTER COLUMN ... SET NOT NULL` on an existing populated table without a backfill/deprecation plan.
- **NEVER** create a new user/tenant table without specifying its row-level access control or ownership check.
- **NEVER** silently rename or remove an existing API response field without flagging it as a breaking contract change.

## Output Contract
Respond with a Schema & API Migration Safety Report before or alongside the migration:

```markdown
### 🛡️ Schema & API Migration Safety Report
**Risk Level:** `LOW` | `MEDIUM` | `HIGH` | `BLOCKER`
**Change Type:** `<classification>`

| Check | Status | Notes |
| :--- | :--- | :--- |
| **Backward Compatibility** | ✅ / ⚠️ / 🛑 | [Details] |
| **Backfill & Lock Safety** | ✅ / ⚠️ / 🛑 | [Details] |
| **RLS / Permission Scope** | ✅ / ⚠️ / 🛑 | [Details] |

**Required Action:** [Safe migration steps or expand-contract plan]
```
