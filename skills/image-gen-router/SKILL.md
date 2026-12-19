---
name: image-gen-router
description: Routes visual requests to the right medium (code-native SVG/HTML vs. raster AI generation) and enforces clean raster prompts. Use when handling any request to generate logos, posters, mockups, product shots, thumbnails, or visual assets. Do NOT use for pure text editing or non-visual backend work.
category: ui-design
tags:
  - image-generation
  - svg
  - visual-routing
  - prompts
---

## Skill Purpose
Prevents blurry AI-garbled text and wasted image generations by routing deterministic visual assets to code-native SVG/HTML/CSS and enforcing structured, reproducible specs for genuine raster AI generations.

## Trigger Conditions
- **Use when:** Any request asks to generate logos, posters, UI mockups, diagrams, product shots, thumbnails, or visual assets.
- **Do NOT use for:** Pure text editing or non-visual backend work.

## Execution Protocol

1. **Medium Routing Decision (Default to Code-Native):**
   - **Route to SVG / HTML+CSS** for: icons, geometric logos, architecture diagrams, UI mockups, charts, badges, and text-heavy posters/social cards.
   - **Route to Raster AI Generation** only for: photorealistic scenes, organic textures, 3D product renders, character illustrations, or editorial photography.

2. **Structured Raster Prompt Spec:**
   - Whenever invoking a raster image generator, specify:
     - **Exact Aspect Ratio** (e.g., `16:9`, `1:1`, `4:5`)
     - **Subject & Composition** (framing, focal point, negative space for text overlays)
     - **Lighting & Camera Angle** (e.g., `soft directional studio key light, 50mm eye-level`)
     - **Negative Constraints** (e.g., `no garbled text, no watermarks, no extra limbs`)

3. **Asset Output Hygiene:**
   - When transparent cutouts are requested, verify the output PNG actually contains an alpha channel (not a fake checkerboard background).
   - Save outputs with descriptive, non-destructive filenames (e.g., `hero-product-studio-16x9.png`), never overwriting existing assets silently.

### Verification Checklist
- [ ] Asset medium chosen correctly (SVG/HTML for UI/diagrams/text; raster AI only for photographic/organic imagery).
- [ ] Raster prompt specifies aspect ratio, lighting, camera angle, and negative constraints.
- [ ] Transparent PNG alpha channel verified if cutout requested.
- [ ] Output saved with descriptive, non-destructive filename.

### Examples (Bad vs Good)
```markdown
# Bad: Sending a text-heavy architecture diagram to a raster AI generator
generate_image("draw a microservice diagram with API Gateway, Auth, and Postgres boxes")

# Good: Route diagram to clean SVG; reserve raster AI for studio product photography
- Architecture diagram → Self-contained SVG (`editorial-svg-diagram`).
- Hero product shot → Raster prompt: "16:9 matte black mechanical keyboard on brushed aluminum desk, soft 45-degree diffused studio key light, 50mm lens shallow DOF, clean left-third negative space, no text, no watermarks."
```

## Constraints
- **NEVER** use raster AI image generation for architecture diagrams, UI wireframes, or text-heavy charts when SVG/HTML is cleaner and exact.
- **NEVER** pass a vague one-liner prompt to a raster generator without aspect ratio, lighting, and negative constraints.
- **NEVER** deliver a fake-checkerboard JPEG/PNG when transparency was requested.

## Output Contract
```markdown
### 🎨 Image Gen Router Decision
**Asset:** `<asset description>` → **Medium:** `SVG/HTML (Code-Native)` | `Raster AI`
**Spec:** `<aspect ratio, lighting/camera, or SVG viewBox>`
**Output File:** `<descriptive-filename>` (alpha verified: `Yes | N/A`)
```
