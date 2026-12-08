# Migration & API Safety Checklist

1. **Expand-and-Contract**: Never rename/drop a column or API field in one step on a live system.
2. **Non-Blocking Indexes**: Use `CREATE INDEX CONCURRENTLY` (Postgres) on large tables.
3. **Backfill Before `NOT NULL`**: Add nullable -> backfill in batches -> add `NOT NULL` constraint.
4. **RLS by Default**: Every new table with user/tenant data must define explicit `SELECT/INSERT/UPDATE/DELETE` policies or server-side ownership filters.
