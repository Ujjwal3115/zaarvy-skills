# Failure Handling Patterns

1. **Safe API Error Envelope**:
   ```ts
   return Response.json(
     { error: { code: 'UPSTREAM_TIMEOUT', message: 'Service temporarily unavailable.' } },
     { status: 504 }
   );
   ```
2. **Fetch with Timeout**:
   ```ts
   const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
   if (!res.ok) throw new Error(`Upstream HTTP ${res.status}`);
   ```
3. **UI State Machine**: Always model `loading | error | empty | ready`.
