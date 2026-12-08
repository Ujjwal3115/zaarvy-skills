-- VIOLATION 1: Adding NOT NULL column without default or backfill
ALTER TABLE users ADD COLUMN role TEXT NOT NULL;

-- VIOLATION 2: Blocking index creation on large table
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- VIOLATION 3: New user-owned table with no RLS policy
CREATE TABLE api_keys (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  key_hash TEXT NOT NULL
);
