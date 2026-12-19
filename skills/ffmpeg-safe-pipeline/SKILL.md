---
name: ffmpeg-safe-pipeline
description: Ensures non-destructive, verified FFmpeg video/audio processing without hallucinated flags. Use when trimming, cropping, resizing, concatenating, converting formats, generating GIFs, or normalizing audio with FFmpeg. Do NOT use for programmatic React video creation (use remotion-motion-craft) or AI video generation prompts.
category: devops
tags:
  - ffmpeg
  - video
  - audio
  - media-pipeline
---

## Skill Purpose
Prevents corrupted renders, overwritten source footage, and incompatible codecs by enforcing `ffprobe` pre-inspection, non-destructive outputs, web-safe encoding flags, and post-render verification.

## Trigger Conditions
- **Use when:** Trimming, cropping, resizing, concatenating, converting formats, generating GIFs, or normalizing audio with FFmpeg.
- **Do NOT use for:** Programmatic React video creation (`remotion-motion-craft`) or AI video generation prompts.

## Execution Protocol

1. **Inspect First with `ffprobe`:**
   - Run `ffprobe -v error -show_format -show_streams <input>` before writing any filtergraph to verify resolution, frame rate, pixel format, duration, and whether an audio stream exists.

2. **Non-Destructive Output Naming:**
   - Never write output to the same path as the input file (`ffmpeg -i clip.mp4 ... clip.mp4` corrupts the source). Always emit a distinct output path (e.g., `clip_trimmed.mp4`).

3. **Web & Social Compatibility Flags:**
   - For H.264 MP4 outputs targeting browsers or social platforms, always enforce `-c:v libx264 -pix_fmt yuv420p -movflags +faststart` (and `-c:a aac` when audio is present). Ensure even dimensions (`scale=trunc(iw/2)*2:trunc(ih/2)*2`) when resizing.

4. **Verify Output Integrity:**
   - Confirm the output file exists, is non-empty, and passes `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 <output>`.

### Verification Checklist
- [ ] Source streams inspected with `ffprobe` prior to building command.
- [ ] Output filename is distinct from input filename.
- [ ] Web/social MP4 includes `-pix_fmt yuv420p` and `-movflags +faststart`.
- [ ] Output verified non-empty and readable via `ffprobe`.

### Examples (Bad vs Good)
```bash
# Bad: Overwrites input in place, skips ffprobe, missing yuv420p and faststart
ffmpeg -y -i raw.mov -ss 00:00:05 -t 10 raw.mov

# Good: Probe first, non-destructive output, web-safe MP4 flags, verify output
ffprobe -v error -show_streams raw.mov
ffmpeg -i raw.mov -ss 00:00:05 -t 10 \
  -c:v libx264 -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 192k raw_clip_10s.mp4
ffprobe -v error -show_entries format=duration raw_clip_10s.mp4
```

## Constraints
- **NEVER** overwrite the source media file in place.
- **NEVER** invent or guess FFmpeg filter flags without confirming syntax.
- **NEVER** omit `-pix_fmt yuv420p` for browser/QuickTime/social H.264 MP4 exports.

## Output Contract
```markdown
### 🎞️ FFmpeg Safe Pipeline Receipt
**Input Probed:** `<input>` (`<res>`, `<fps>`fps, `<codec>`)
**Output Written:** `<output>` (non-destructive)
**Verification:** `ffprobe` confirmed `<duration>`s, `yuv420p`, `+faststart`
```
