# Secret & Boundary Patterns Reference

## 1. Unsafe Fallback Patterns
| Language | Anti-Pattern | Safe Replacement |
| :--- | :--- | :--- |
| TypeScript / Node | `const secret = process.env.JWT_SECRET \|\| 'dev-secret';` | `const secret = process.env.JWT_SECRET; if (!secret) throw new Error('Missing JWT_SECRET');` |
| Python | `key = os.getenv("STRIPE_KEY", "sk_test_123")` | `key = os.environ["STRIPE_KEY"]` (or Pydantic `BaseSettings`) |

## 2. Client-Bundle Prefixes (Publicly Exposed)
Variables with these prefixes are inlined into browser JavaScript bundles at build time:
- Next.js: `NEXT_PUBLIC_*`
- Vite: `VITE_*`
- Create React App: `REACT_APP_*`
- Astro: `PUBLIC_*`

Never attach these prefixes to `SECRET`, `KEY`, `TOKEN`, `PASSWORD`, `PRIVATE`, `DATABASE_URL`, or `SERVICE_ROLE`.
