---
name: arch-drift-check
description: Stops architectural layer violations and circular dependencies as repositories grow. Use when creating new folders/modules, refactoring imports, or wiring UI components to backend/data services. Do NOT use for single-file scripts, CSS-only tweaks, or Markdown documentation edits.
category: code-analysis
tags:
  - code-analysis
  - architecture
  - layering
  - circular-deps
---

## Skill Purpose
Prevents architectural rot by enforcing directional module layering, breaking circular imports, and keeping new files aligned with existing domain/feature conventions.

## Trigger Conditions
- **Use when:** Creating new folders/modules, refactoring imports, or wiring UI components to backend/data services.
- **Do NOT use for:** Single-file scripts, CSS-only tweaks, or Markdown documentation edits.

## Execution Protocol

1. **Directional Layering Gate:**
   - UI/presentation components must **never** import ORM/database clients, raw SQL, or server secrets directly.
   - Route data flow through dedicated service/API/server-action boundaries.

2. **Circular Dependency Detection:**
   - Detect `A -> B -> A` import cycles and break them by extracting shared types or interfaces into a lower-level `types` / `contracts` module.

3. **Convention Alignment:**
   - Place new files inside the repository's established domain/feature folders rather than inventing ad-hoc top-level directories.

### Examples (Bad vs Good)
```tsx
// Bad: Client/UI component directly imports Prisma DB client
import { prisma } from '@/lib/prisma';
export function UserCard() { /* ... */ }

// Good: UI imports only view types; data fetched via server boundary
import type { UserSummary } from '@/types/user';
export function UserCard({ user }: { user: UserSummary }) { /* ... */ }
```

## Constraints
- **NEVER** import database clients or server-only modules into UI/presentation components.
- **NEVER** introduce circular imports between feature modules.
- **NEVER** create ad-hoc top-level folders when a domain convention already exists.

## Output Contract
```markdown
### 🏛️ Architecture Drift Check
**Layering:** Clean (UI → API/Service → Data)
**Circular Imports:** 0 detected
**Placement:** Matches repo domain conventions
```
