---
name: hydration-ssr-guard
description: Prevents SSR/client hydration mismatches, "use client" boundary creep, and server-prop secret leaks. Use when editing Next.js App Router pages/layouts, React Server Components, SSR templates, or components touching window, document, localStorage, or Date.now(). Do NOT use for pure client-only SPA Vite apps without SSR or backend-only Python/Rust scripts.
category: guardrail
tags:
  - guardrail
  - nextjs
  - ssr
  - hydration
  - react
---

## Skill Purpose
Prevents React hydration errors, oversized client bundles, and accidental server-to-client data leaks by enforcing strict Server/Client component boundaries and deterministic initial renders.

## Trigger Conditions
- **Use when:** Editing Next.js App Router pages/layouts, React Server Components (RSC), SSR templates, or components touching `window`, `document`, `localStorage`, `Date.now()`, or `Math.random()`.
- **Do NOT use for:** Pure client-only SPA Vite apps without SSR or backend-only Python/Rust scripts.

## Execution Protocol

1. **Minimize `"use client"` Surface:**
   - Push `"use client"` down to the smallest interactive leaf component. Never mark entire layouts or data-fetching pages as client components.

2. **Deterministic Initial Render:**
   - Guard browser-only APIs (`window`, `localStorage`, `matchMedia`) and non-deterministic values (`Date.now()`, `Math.random()`) inside `useEffect` so initial server and client HTML match identically.

3. **Server-to-Client Prop Filtering:**
   - Never pass full database user/org records or server-only env vars across the Server-to-Client boundary—pick only explicit, safe fields.

### Examples (Bad vs Good)
```tsx
// Bad: Reads localStorage during render -> hydration mismatch
export function ThemeBadge() {
  const theme = typeof window !== 'undefined' ? localStorage.getItem('theme') : 'light';
  return <span>{theme}</span>;
}

// Good: Deterministic initial render + useEffect sync
export function ThemeBadge() {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    setTheme(localStorage.getItem('theme') ?? 'light');
  }, []);
  return <span>{theme}</span>;
}
```

## Constraints
- **NEVER** read `window`, `document`, or `localStorage` directly in SSR render paths.
- **NEVER** pass raw DB models or sensitive fields as props to `"use client"` components.
- **NEVER** add `"use client"` to a page/layout just to fix a hook error in one small button.

## Output Contract
```markdown
### 💧 Hydration & SSR Guard
**Client Boundary:** Minimal leaf component only
**Deterministic SSR:** Browser APIs guarded in `useEffect`
**Prop Serialization:** Explicit safe fields only
```
