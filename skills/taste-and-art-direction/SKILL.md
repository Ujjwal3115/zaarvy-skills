---
name: taste-and-art-direction
description: Acts as a visual critique and browser QA gate to prevent generic AI template layouts. Use when reviewing or polishing landing pages, web apps, posters, slides, or visual components before shipping. Do NOT use for backend APIs, CLI scripts, or database schemas.
category: ui-design
tags:
  - ui-design
  - art-direction
  - visual-qa
  - browser-testing
---

## Skill Purpose
Elevates visual output beyond generic AI templates by locking an intentional art direction upfront and enforcing a real desktop + mobile browser QA check before shipping.

## Trigger Conditions
- **Use when:** Reviewing or polishing landing pages, web apps, posters, slides, or visual components before shipping.
- **Do NOT use for:** Backend APIs, CLI scripts, or database schemas.

## Execution Protocol

1. **Lock Visual Direction First:**
   - Before tweaking padding or colors ad-hoc, establish 3 anchors:
     - **Typography Pairing** (distinct display/heading voice + legible body voice + clear size ratio).
     - **Spacing Rhythm** (consistent vertical cadence and aligned grid gutters).
     - **Surface Contrast** (clear primary vs. secondary hierarchy, WCAG AA text contrast `>= 4.5:1`).

2. **Purge Generic AI-Slop Defaults:**
   - Eliminate neon-purple-on-black gradients, cluttered bento grids where every card has equal visual weight, mismatched padding, and decorative glow badges that add zero hierarchy.

3. **Real Viewport QA Gate (Desktop + Mobile):**
   - Inspect the rendered output at **desktop** (`1440px`) and **mobile** (`375px`) viewports to catch horizontal overflow, clipped text, broken contrast, or awkward headline wrapping before declaring UI work done.

### Verification Checklist
- [ ] Typography pairing, spacing rhythm, and surface contrast explicitly established.
- [ ] Zero neon-purple AI-slop gradients, equal-weight bento bloat, or unaligned padding.
- [ ] Desktop (`1440px`) and mobile (`375px`) viewports checked for overflow, wrapping, and contrast.

### Examples (Bad vs Good)
```tsx
// Bad: Generic AI-slop neon purple card, arbitrary padding, no responsive wrapping check
<div className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-indigo-600 p-5 rounded-3xl shadow-2xl">
  <h2 className="text-xl font-bold text-purple-200 whitespace-nowrap">Next-Gen AI Workflow</h2>
</div>

// Good: Crisp editorial surface, disciplined type scale, safe wrapping & contrast
<section className="bg-zinc-950 border border-zinc-800 p-8 md:p-10 rounded-xl">
  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-50 text-balance">
    Ship verified code faster
  </h2>
</section>
```

## Constraints
- **NEVER** default to neon-purple-on-black gradients or equal-weight bento card clutter.
- **NEVER** declare a visual/UI polish task complete without verifying both desktop and mobile viewports (or explicitly stating why a browser check could not run).
- **NEVER** ship text with contrast below WCAG AA (`4.5:1` for body text).

## Output Contract
```markdown
### 👁️ Taste & Art Direction QA
**Direction:** `<typography>` | `<spacing rhythm>` | `<surface contrast>`
**Slop Removed:** `<specific clichés eliminated>`
**Viewport QA:** Desktop (`1440px`) PASS | Mobile (`375px`) PASS (0 overflow/clipping)
```
