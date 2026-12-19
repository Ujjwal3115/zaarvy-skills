---
name: editorial-svg-diagram
description: Produces crisp, self-contained HTML/SVG technical diagrams instead of cramped Mermaid charts. Use when creating architecture diagrams, system flows, comparison matrices, timelines, or technical illustrations for docs, slides, or social posts. Do NOT use for photorealistic imagery, hand-drawn illustrations, or runtime charting libraries (Chart.js/Recharts).
category: ui-design
tags:
  - svg
  - diagrams
  - architecture
  - editorial-design
---

## Skill Purpose
Replaces cramped auto-laid-out charts with clean, publication-grade self-contained SVG (or HTML+SVG) diagrams featuring explicit geometry, disciplined color tokens, and crisp connector routing.

## Trigger Conditions
- **Use when:** Creating architecture diagrams, system flows, comparison matrices, timelines, or technical illustrations for docs, slides, or social posts.
- **Do NOT use for:** Photorealistic imagery, hand-drawn illustrations, or runtime charting libraries (`Chart.js`, `Recharts`, `D3` live dashboards).

## Execution Protocol

1. **Explicit Geometry & Whitespace:**
   - Always declare an explicit `viewBox="0 0 W H"` with consistent grid multiples (e.g., `8px` or `16px` grid) and at least `32px` outer canvas padding.

2. **Strict Color & Type Discipline:**
   - Limit colors to 5 tokens: `background`, `surface`, `primary-ink`, `muted-ink`, and **1–2 accent colors**.
   - Enforce a minimum readable font size of **`12px`** (`14px+` for node titles, `12px` for edge labels).
   - Ban muddy Gaussian drop shadows (`feDropShadow` blur > 4), neon glows, and rainbow palettes.

3. **Clean Connector Routing:**
   - Terminate every arrow/connector cleanly on exact node border coordinates (`x + width`, `y + height / 2`) using an SVG `<marker>` arrowhead—zero overlapping lines over text labels.

### Verification Checklist
- [ ] Explicit `viewBox` set; generous whitespace around all nodes.
- [ ] Palette restricted to bg, surface, primary/muted ink, and 1–2 accents.
- [ ] All text elements are `>= 12px` with high contrast.
- [ ] Every connector terminates cleanly at node boundaries with no text collisions.

### Examples (Bad vs Good)
```xml
<!-- Bad: No viewBox, tiny 8px font, muddy shadow, line cuts across text -->
<svg width="400" height="100">
  <rect x="5" y="5" width="80" height="30" filter="url(#heavyBlur)" fill="purple"/>
  <text x="10" y="20" font-size="8">API</text>
  <line x1="40" y1="20" x2="200" y2="20" stroke="black"/>
</svg>

<!-- Good: Explicit viewBox, crisp tokens, 14px type, boundary-aligned connector -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" role="img" aria-label="Request flow">
  <rect width="640" height="160" fill="#FAFAFA"/>
  <rect x="40" y="48" width="160" height="64" rx="8" fill="#FFFFFF" stroke="#18181B" stroke-width="1.5"/>
  <text x="120" y="85" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#18181B">API Gateway</text>
  <line x1="200" y1="80" x2="296" y2="80" stroke="#2563EB" stroke-width="2" marker-end="url(#arrow)"/>
</svg>
```

## Constraints
- **NEVER** omit `viewBox` on an exported SVG diagram.
- **NEVER** use font sizes below `12px`.
- **NEVER** route connectors underneath or directly through node text.

## Output Contract
```markdown
### 📐 Editorial SVG Diagram Audit
**Canvas:** `viewBox="0 0 <W> <H>"` | **Min Font:** `>= 12px`
**Palette:** Strict 5-token editorial set (no muddy shadows)
**Connectors:** Boundary-terminated with zero label collisions
```
