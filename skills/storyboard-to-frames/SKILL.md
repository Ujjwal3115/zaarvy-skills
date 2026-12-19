---
name: storyboard-to-frames
description: Converts rough video/reel concepts into structured, visually consistent multi-shot plans before calling image/video generators. Use when planning multi-scene AI videos, short-form reels, Google Flow / Veo / ComfyUI shots, or keyframe sequences. Do NOT use for single static icon/diagram tasks or backend code changes.
category: scaffolding
tags:
  - storyboard
  - video
  - ai-video
  - prompts
---

## Skill Purpose
Prevents visual drift and wasted generation credits by converting rough video ideas into a continuity-locked multi-shot storyboard before invoking any image or video model.

## Trigger Conditions
- **Use when:** Planning multi-scene AI videos, short-form reels, Google Flow / Veo / ComfyUI shots, or keyframe sequences.
- **Do NOT use for:** Single static icon/diagram tasks or backend code changes.

## Execution Protocol

1. **Lock Global Continuity Bible First:**
   - Define immutable tokens shared across every shot: **Subject Appearance**, **Lighting Temperature** (e.g., `5600K overcast softbox`), **Lens Focal Length** (e.g., `35mm anamorphic`), **Color Palette**, and **Aspect Ratio** (`9:16` or `16:9`).

2. **Define 2-Second Hook & Safe-Zone Framing:**
   - Explicitly specify the first 2-second visual hook and keep primary subjects/text inside the center 65% safe zone (avoiding top 12% and bottom 20% platform UI overlays for `9:16` reels).

3. **Emit Structured Shot Table:**
   - Break the concept into a numbered shot table containing: `Shot #`, `Duration (s)`, `Aspect Ratio`, `Camera Move`, `Locked Subject/Style Tokens`, and `Transition`.

### Verification Checklist
- [ ] Global continuity tokens (character, lighting, lens, palette) locked before Shot 1.
- [ ] First 2-second visual hook and mobile safe-zone framing explicitly stated.
- [ ] Every shot specifies duration, aspect ratio, camera move, and transition.
- [ ] Total duration matches target runtime.

### Examples (Bad vs Good)
```markdown
# Bad: Unstructured prompt causing visual drift between clips
"Generate 3 cool shots of a developer coding at night, then launching an app."

# Good: Continuity-locked shot table
**Continuity Bible:** South Asian founder, charcoal crewneck, warm 3200K desk lamp + cool teal monitor bounce, 35mm f/2, 9:16 vertical, subject centered in middle 65% safe zone.
| Shot # | Duration | Aspect | Camera Move | Visual Action & Locked Tokens | Transition |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 (Hook) | 2.0s | 9:16 | Fast push-in | Close-up on terminal error turning green; 3200K lamp + teal bounce | Whip cut |
| 2 | 3.0s | 9:16 | Slow dolly left | Founder in charcoal crewneck reacts, 35mm f/2 shallow DOF | Match cut |
```

## Constraints
- **NEVER** generate multi-shot AI video prompts without a shared continuity bible.
- **NEVER** change lighting temperature, wardrobe, or lens look mid-sequence unless scripted as a scene change.
- **NEVER** place key text or faces in the bottom 20% of a `9:16` frame.

## Output Contract
```markdown
### 🎥 Storyboard Plan
**Aspect Ratio:** `<9:16 | 16:9>` | **Total Duration:** `<N>s`
**Hook (0–2s):** `<visual hook>`
**Continuity Bible:** `<subject, lighting, lens, palette>`
| Shot # | Duration (s) | Aspect Ratio | Camera Move | Locked Subject/Style Tokens | Transition |
| :--- | :--- | :--- | :--- | :--- | :--- |
```
