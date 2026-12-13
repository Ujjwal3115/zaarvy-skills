---
name: auth-boundary-check
description: Prevents Insecure Direct Object Reference (IDOR) and missing authorization/ownership checks. Use when creating or modifying API routes, server actions, GraphQL resolvers, RPC endpoints, or database read/write queries. Do NOT use for public static marketing pages, pure client-side styling, or unauthenticated health-check routes.
category: security
tags:
  - security
  - auth
  - idor
  - authorization
---

## Skill Purpose
Prevents IDOR vulnerabilities and privilege escalation by enforcing authenticated session ownership and tenant-scoped predicates on every protected endpoint and database query.

## Trigger Conditions
- **Use when:** Creating or modifying API routes, server actions, GraphQL resolvers, RPC endpoints, or DB `SELECT`/`UPDATE`/`DELETE` queries.
- **Do NOT use for:** Public static marketing pages, pure client-side styling, or public unauthenticated health-check routes.

## Execution Protocol

1. **Session & Identity Gate:**
   - Resolve `userId` / `orgId` / `role` strictly from the verified server session or JWT—never trust client-supplied `userId`, `orgId`, `tenantId`, or `role` in body/query params.

2. **Ownership-Scoped Queries:**
   - Scope every `SELECT`, `UPDATE`, and `DELETE` with the authenticated owner or tenant predicate (`WHERE id = ? AND user_id = ?`). Never fetch by primary `id` alone.

3. **Consistent Error Responses:**
   - Return `401` when unauthenticated and `403` (or `404` to prevent resource enumeration) when ownership/role checks fail.

### Examples (Bad vs Good)
```ts
// Bad: IDOR — trusts URL param without ownership check
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await db.invoice.delete({ where: { id: params.id } });
  return Response.json({ ok: true });
}

// Good: Session-verified and owner-scoped
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession();
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const deleted = await db.invoice.deleteMany({
    where: { id: params.id, userId: session.user.id },
  });
  if (deleted.count === 0) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json({ ok: true });
}
```

## Constraints
- **NEVER** trust client-supplied `userId`, `orgId`, or `role` without server-side session verification.
- **NEVER** query or mutate user-owned records by primary `id` alone.
- **NEVER** rely on frontend UI hiding as an authorization boundary.

## Output Contract
```markdown
### 🛡️ Auth Boundary Check
**Endpoints/Queries Audited:** `<count>`
**Ownership Predicates Enforced:** `userId` / `orgId` scoped on all reads & writes
**Status:** Protected (401/403/404 enforced)
```
