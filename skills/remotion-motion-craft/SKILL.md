---
name: remotion-motion-craft
description: Scaffolds programmatic React videos in Remotion with real motion-design timing and render verification. Use when creating or editing Remotion compositions, useCurrentFrame/interpolate/spring animations, or programmatic video templates. Do NOT use for static React web UI, CSS hover transitions, or raw FFmpeg CLI trimming.
category: scaffolding
tags:
  - remotion
  - video
  - motion-design
  - react
---

## Skill Purpose
Ensures programmatic Remotion videos use frame-rate-independent timing, organic motion curves, safe-zone framing, and verified still/render outputs.

## Trigger Conditions
- **Use when:** Creating or editing Remotion compositions, `useCurrentFrame`/`interpolate`/`spring` animations, or programmatic video templates.
- **Do NOT use for:** Static React web UI, CSS hover transitions, or raw FFmpeg CLI trimming.

## Execution Protocol

1. **FPS-Derived Timing Only:**
   - Read `fps` and `durationInFrames` from `useVideoConfig()`. Express all delays, durations, and transitions as multiples of `fps` (e.g., `Math.round(0.6 * fps)`)—never hardcode magic frame numbers like `18` or `45` assuming 30fps.

2. **Organic Easing & Clamped Interpolation:**
   - Ban robotic linear-only motion for UI/text entrances. Use `spring({ frame, fps, config: { damping: 200 } })` or `interpolate()` with explicit easing (`Easing.out(Easing.cubic)`) **and** `extrapolateLeft: "clamp"`, `extrapolateRight: "clamp"`.

3. **Safe-Zone & Render Verification:**
   - Keep titles and captions inside safe margins (at least 8% horizontal, 10% top/bottom padding; 20% bottom for 9:16 social reels).
   - Run `npx remotion still <CompositionId> out/frame.png --frame=<N>` or `npx remotion render` before finishing and inspect for clipped text or overlapping layers.

### Verification Checklist
- [ ] All timing math derives from `useVideoConfig().fps`.
- [ ] Every `interpolate()` call sets `extrapolateLeft: "clamp"` and `extrapolateRight: "clamp"`.
- [ ] UI/text entrances use `spring()` or eased curves (no linear-only pops).
- [ ] Still or full render succeeded with zero layout overlap or safe-zone clipping.

### Examples (Bad vs Good)
```tsx
// Bad: Hardcoded 30fps magic numbers, unclamped linear motion
const frame = useCurrentFrame();
const opacity = interpolate(frame, [0, 30], [0, 1]);
const y = interpolate(frame, [0, 30], [40, 0]);

// Good: FPS-derived, spring-driven, clamped interpolation
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const entrance = spring({ frame, fps, config: { damping: 200 } });
const opacity = interpolate(frame, [0, Math.round(0.4 * fps)], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const y = interpolate(entrance, [0, 1], [40, 0]);
```

## Constraints
- **NEVER** hardcode raw frame counts without tying them to `fps`.
- **NEVER** leave `interpolate()` unclamped on opacity, scale, or transform values.
- **NEVER** claim a Remotion composition is complete without running a still/render check (or explicitly stating why rendering could not run).

## Output Contract
```markdown
### 🎬 Remotion Motion Craft Audit
**Composition:** `<CompositionId>` (`<width>x<height>` @ `<fps>`fps)
**Motion & Timing:** FPS-derived | Clamped `spring()`/`interpolate()` verified
**Render Check:** `npx remotion still ...` → PASS (safe zones clean)
```
