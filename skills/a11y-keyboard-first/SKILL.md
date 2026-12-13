---
name: a11y-keyboard-first
description: Ensures interactive UI components work cleanly with keyboards, screen readers, and reduced-motion preferences. Use when creating or modifying modals, drawers, command palettes, dropdowns, tabs, custom buttons, or form inputs. Do NOT use for backend API handlers, CLI scripts, or database migrations.
category: ui-design
tags:
  - ui-design
  - accessibility
  - a11y
  - keyboard
  - aria
---

## Skill Purpose
Guarantees keyboard navigability, screen-reader semantics, and reduced-motion respect across all interactive UI components.

## Trigger Conditions
- **Use when:** Creating or modifying modals, drawers, command palettes, dropdowns, tabs, custom buttons, or form inputs.
- **Do NOT use for:** Backend API handlers, CLI scripts, or database migrations.

## Execution Protocol

1. **Semantic HTML First:**
   - Use `<button>`, `<nav>`, `<dialog>`, `<label>` instead of `onClick` handlers on `<div>` or `<span>`.

2. **Focus & ARIA Labeling:**
   - Ensure every interactive control has a visible `:focus-visible` ring.
   - Ensure every icon-only button has an explicit `aria-label` (or visually hidden text).

3. **Overlay & Motion Hygiene:**
   - Support `Escape` key dismissal and focus restoration when closing modals/drawers.
   - Respect `@media (prefers-reduced-motion: reduce)` for non-essential animations.

### Examples (Bad vs Good)
```tsx
// Bad: Non-semantic clickable div + unlabeled icon button
<div onClick={onOpen}>Open</div>
<button onClick={onClose}><XIcon /></button>

// Good: Semantic button + explicit aria-label + focus-visible
<button type="button" onClick={onOpen} className="focus-visible:ring-2">Open</button>
<button type="button" aria-label="Close modal" onClick={onClose} className="focus-visible:ring-2"><XIcon /></button>
```

## Constraints
- **NEVER** attach `onClick` to a `<div>` or `<span>` for primary actions without keyboard roles.
- **NEVER** ship icon-only buttons without `aria-label`.
- **NEVER** remove focus outlines (`outline-none`) without providing a `:focus-visible` replacement.

## Output Contract
```markdown
### ⌨️ A11y Keyboard-First Audit
**Semantic Controls:** Verified (`<button>` / `<dialog>` / `<label>`)
**Focus & ARIA:** `:focus-visible` + `aria-label` applied
**Overlays & Motion:** `Escape` dismissal + `prefers-reduced-motion` supported
```
