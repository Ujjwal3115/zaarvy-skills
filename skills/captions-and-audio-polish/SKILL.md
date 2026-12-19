---
name: captions-and-audio-polish
description: Enforces broadcast-clean subtitles and audio mixing for short-form and demo videos. Use when adding Whisper/SRT/ASS captions, burning subtitles into video, syncing voiceovers, or mixing background music. Do NOT use for silent UI micro-interactions or text-only documentation.
category: optimization
tags:
  - subtitles
  - captions
  - audio-mixing
  - video
---

## Skill Purpose
Ensures burned-in subtitles stay legible inside mobile safe zones with accurate technical terms, while voiceover and music mixes hit broadcast loudness and clarity targets.

## Trigger Conditions
- **Use when:** Adding Whisper/SRT/ASS captions, burning subtitles into video, syncing voiceovers, or mixing background music.
- **Do NOT use for:** Silent UI micro-interactions or text-only documentation.

## Execution Protocol

1. **Mobile Safe-Zone & Chunking Rules:**
   - Position burned-in captions above the bottom 20% and away from the right-edge 15% platform UI zone on `9:16` reels.
   - Limit short-form captions to **3–5 words per line** (max 2 lines) with high-contrast stroke/shadow or subtle dark pill background.

2. **Timestamp & Glossary QA:**
   - Verify all subtitle timestamps fall within actual audio duration with zero unintended overlaps.
   - Audit Whisper/ASR transcripts for misspelled technical terms (e.g., `Next.js`, `PostgreSQL`, `FFmpeg`, `Remotion`) and awkward mid-phrase line breaks.

3. **Loudness & Ducking Mix:**
   - Normalize voiceover narration to **-14 to -16 LUFS** (true peak `<= -1.0 dBTP`, e.g., FFmpeg `loudnorm=I=-14:TP=-1:LRA=11`).
   - Duck background music **-18 to -24 dB** beneath active speech (via sidechain compression or volume keyframes) so voiceover stays crisp.

### Verification Checklist
- [ ] Captions sit inside safe margins (clear of bottom 20% & right edge).
- [ ] Short-form lines are 3–5 words max with high contrast.
- [ ] Technical terms spell-checked and timestamps verified against audio length.
- [ ] Voiceover normalized to `-14` to `-16 LUFS` and music ducked `-18` to `-24 dB`.

### Examples (Bad vs Good)
```srt
# Bad: 14 words on one line, misspelled technical term, overlaps next cue
1
00:00:00,000 --> 00:00:04,500
Today we are going to build a fast server using next js and post gress

# Good: Crisp 3–5 word chunks, exact technical spelling, clean timing
1
00:00:00,000 --> 00:00:01,800
Build a fast server

2
00:00:01,850 --> 00:00:03,800
with Next.js and PostgreSQL
```

## Constraints
- **NEVER** burn subtitles in the bottom 20% of a vertical `9:16` video.
- **NEVER** ship raw Whisper output without auditing technical nouns and timestamps.
- **NEVER** mix background music at equal loudness to narration.

## Output Contract
```markdown
### 🎙️ Captions & Audio Polish Audit
**Captions:** Safe-zone verified | Max 3–5 words/line | Glossary checked
**Audio Mix:** Voiceover `-14 LUFS` (`-1 dBTP`) | Music ducked `-20 dB`
```
