<div align="center">

<img src="assets/banner.jpg" alt="Zaarvy Skills" width="540" />
<br />
<br />

**Zero-Install, Agent-Native Skills Warehouse for AI Coding Agents**

🌐 **[Explore Zaarvy Skills](https://zaarvy.in/skills)**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Anthropic Agent Standard](https://img.shields.io/badge/Standard-Anthropic%20Agent%20Skills-7C3AED.svg)](https://github.com/anthropics)
[![Compatibility](https://img.shields.io/badge/Agents-Claude%20Code%20%7C%20Cursor%20%7C%20Antigravity-orange.svg)](#-agent-compatibility--quickstart)
[![Build Status](https://img.shields.io/badge/Build-Verified%20100%25-brightgreen.svg)](#-validation--testing)

<p align="center">
  A curated catalog of progressive-disclosure agent skills engineered for instant drop-in compatibility across modern AI coding agents (Claude Code, Cursor, Antigravity, OpenCode).
</p>

</div>

---

## 🚀 Core Value Proposition

1. **Zero-Install Progressive Disclosure**: Written in the open Agent Skills markdown format with lean instructions, contextual triggers, explicit boundary constraints, and zero heavy dependencies.
2. **Cross-Agent Universality**: Directly compatible out-of-the-box with **Claude Code**, **Cursor**, **Google Antigravity**, and **OpenCode CLI**.
3. **Deterministic & Production-Ready**: Each skill is verified against concrete test fixtures with strict behavioral constraints and predictable output contracts.

---

## 📦 Foundational Skills Index

| Skill | Category | Description | Primary Triggers |
| :--- | :--- | :--- | :--- |
| [`anti-slop-ui`](skills/anti-slop-ui/SKILL.md) | `ui-design` | Purges generic AI frontend clichés (purple gradients, bento bloat) and enforces 3-tier canvas depth & editorial typography. | Web UI builds, dashboards, design systems, Tailwind refactors |
| [`scope-guard`](skills/scope-guard/SKILL.md) | `guardrail` | Forbids the agent from touching, cleaning up, or refactoring files outside the exact function/component requested. | Bug fixes, isolated component edits, minimal PR diffs |
| [`loop-breaker`](skills/loop-breaker/SKILL.md) | `guardrail` | Halts repetitive code thrashing after 2 failed fixes, locking code edits until root assumptions are diagnosed. | Consecutive test failures, cyclical build errors, elusive bugs |
| [`env-auditor`](skills/env-auditor/SKILL.md) | `devops` | Audits process.env and os.getenv calls against .env.example to prevent deployment crashes and secret leaks. | Pre-commit, deployment prep, CI pipelines, config verification |
| [`n-plus-one-hunter`](skills/n-plus-one-hunter/SKILL.md) | `performance` | Scans ORM loops (Prisma, SQLAlchemy, Mongoose) to catch hidden N+1 queries and missing index bottlenecks. | Slow endpoints, ORM queries, relationship lookups, high DB load |
| [`dead-code-reaper`](skills/dead-code-reaper/SKILL.md) | `refactoring` | Identifies orphaned components, zombie exports, and abandoned helpers left behind after AI refactors. | Post-refactor audits, codebase pruning, bundle size optimization |
| [`context-diet`](skills/context-diet/SKILL.md) | `optimization` | Strips comments, docstrings, and redundant lines while preserving 100% functional logic (saves ~50–65% tokens). | Files > 100 lines, context compression, prompt pruning |
| [`pr-distiller`](skills/pr-distiller/SKILL.md) | `code-analysis` | Distills multi-file unified git diffs into executive risk ratings, breaking change audits, and changelogs. | Git diff reviews, PR audits, pre-merge checks |
| [`api-contract-mocker`](skills/api-contract-mocker/SKILL.md) | `mocking` | Synthesizes realistic JSON test fixtures and zero-dependency in-memory Fetch interceptors from OpenAPI/Swagger. | OpenAPI / Swagger specs, frontend mocking, API stubs |
| [`env-guard`](skills/env-guard/SKILL.md) | `security` | Stops agents from printing `.env` values, hardcoding fallback secrets, or exposing server-only vars on the client. | Env reads, Next.js/Vite client bundles, secret handling |
| [`diff-scope-lock`](skills/diff-scope-lock/SKILL.md) | `guardrail` | Locks edits to files/functions tied to the requested fix, refusing unrequested refactors, reformatting, or library swaps. | Bug fixes, targeted patches, anti-creep enforcement |
| [`schema-migration-check`](skills/schema-migration-check/SKILL.md) | `guardrail` | Runs a pre-flight safety checklist before DB schema or API payload changes to catch breaking changes, missing backfills, and RLS gaps. | SQL/ORM migrations, API contract changes, new tables |
| [`test-before-done`](skills/test-before-done/SKILL.md) | `testing` | Blocks premature "done" claims until edge cases, failure modes, and concrete verification steps are checked. | Pre-completion checks, bug fixes, feature verification |
| [`error-boundary-craft`](skills/error-boundary-craft/SKILL.md) | `guardrail` | Ensures async calls, API routes, and UI states handle timeouts, empty states, and malformed responses without leaking stack traces. | `fetch`/API routes, async UI states, error handling |
| [`skill-forge`](skills/skill-forge/SKILL.md) | `scaffolding` | Governs `SKILL.md` authoring, frontmatter schema, `<300` line budgets, and `verify-skills.js --sync` compliance. | Creating or refactoring `SKILL.md` files |
| [`auth-boundary-check`](skills/auth-boundary-check/SKILL.md) | `security` | Prevents IDOR and missing ownership/role checks on API routes, server actions, and DB queries. | API routes, resolvers, DB reads/writes |
| [`prompt-injection-shield`](skills/prompt-injection-shield/SKILL.md) | `security` | Isolates untrusted input in `<untrusted_context>` delimiters and validates LLM outputs with strict schemas. | LLM prompts, RAG ingestion, tool-calling |
| [`race-condition-hunter`](skills/race-condition-hunter/SKILL.md) | `guardrail` | Eliminates `useEffect` stale state, double-submit mutations, and non-atomic DB read-modify-write bugs. | `useEffect` fetches, forms, shared counters |
| [`timeout-retry-budget`](skills/timeout-retry-budget/SKILL.md) | `guardrail` | Enforces `AbortSignal.timeout` and bounded jittered retries on idempotent transient network failures. | `fetch`/Axios, LLM APIs, webhooks |
| [`dep-bloat-gate`](skills/dep-bloat-gate/SKILL.md) | `optimization` | Blocks unnecessary package installs when native APIs or existing dependencies suffice in `<40` lines. | `npm install`, `pnpm add`, `pip install` |
| [`hydration-ssr-guard`](skills/hydration-ssr-guard/SKILL.md) | `guardrail` | Prevents SSR hydration mismatches, `"use client"` boundary creep, and server-prop secret leaks. | Next.js App Router, RSCs, `window`/`localStorage` |
| [`a11y-keyboard-first`](skills/a11y-keyboard-first/SKILL.md) | `ui-design` | Enforces semantic HTML, `:focus-visible`, `aria-label`, `Escape` dismissal, and reduced-motion support. | Modals, drawers, dropdowns, custom controls |
| [`arch-drift-check`](skills/arch-drift-check/SKILL.md) | `code-analysis` | Stops UI-to-DB layer violations, circular imports, and ad-hoc folder drift. | New modules, import refactors, service wiring |
| [`remotion-motion-craft`](skills/remotion-motion-craft/SKILL.md) | `scaffolding` | Scaffolds programmatic Remotion videos with FPS-derived timing, clamped springs, and render verification. | Remotion compositions, `useCurrentFrame`, programmatic video |
| [`ffmpeg-safe-pipeline`](skills/ffmpeg-safe-pipeline/SKILL.md) | `devops` | Enforces `ffprobe` pre-inspection, non-destructive outputs, `yuv420p` + `faststart` flags, and post-render checks. | FFmpeg trimming, resizing, encoding, audio normalization |
| [`storyboard-to-frames`](skills/storyboard-to-frames/SKILL.md) | `scaffolding` | Converts rough video ideas into continuity-locked multi-shot tables with 2s hooks and mobile safe zones. | AI video reels, Google Flow / Veo / ComfyUI shots |
| [`captions-and-audio-polish`](skills/captions-and-audio-polish/SKILL.md) | `optimization` | Enforces safe-margin subtitles (3–5 words/line), verified timestamps, `-14 LUFS` voiceovers, and ducked music. | SRT/ASS subtitles, Whisper captions, voiceover mixing |
| [`editorial-svg-diagram`](skills/editorial-svg-diagram/SKILL.md) | `ui-design` | Produces crisp self-contained SVG diagrams with explicit `viewBox`, strict color tokens, and clean connectors. | Architecture diagrams, system flows, slide visuals |
| [`image-gen-router`](skills/image-gen-router/SKILL.md) | `ui-design` | Routes deterministic visuals to code-native SVG/HTML and enforces structured specs for raster AI prompts. | Logos, posters, UI mockups, product shots, thumbnails |
| [`taste-and-art-direction`](skills/taste-and-art-direction/SKILL.md) | `ui-design` | Visual critique and desktop/mobile browser QA gate that eliminates generic AI-template layouts. | Landing page reviews, visual polish, browser QA |
| [`pushback-first`](skills/pushback-first/SKILL.md) | `guardrail` | Catches XY problems and over-engineering in one `<5`-line pushback before writing code, then executes decisively. | Complex features, premature abstractions, heavy infra |
| [`humanizer-copy`](skills/humanizer-copy/SKILL.md) | `refactoring` | Strips robotic LLM clichés, hollow hype, and excessive em-dashes from developer writing. | READMEs, landing copy, release notes, social drafts |
| [`doubt-driven-review`](skills/doubt-driven-review/SKILL.md) | `code-analysis` | Runs an adversarial `CLAIM -> EXTRACT -> DOUBT -> RECONCILE` self-audit on high-stakes code changes. | Auth, billing, migrations, concurrency, legacy code |

---

## 🛠️ Agent Compatibility & Quickstart

### 1. Claude Code
To load a skill directly into your Claude Code workspace:
```bash
mkdir -p .claude/skills
cp -r skills/context-diet .claude/skills/
```

### 2. Cursor IDE
To map any skill to a Cursor workspace rule:
```bash
mkdir -p .cursor/rules
# Point your cursor rule to the skill instruction:
cp skills/pr-distiller/SKILL.md .cursor/rules/pr-distiller.mdc
```

### 3. Google Antigravity
To install globally or locally in your Antigravity skills repository:
```bash
# Workspace level
mkdir -p .gemini/skills
cp -r skills/api-contract-mocker .gemini/skills/

# Global level
cp -r skills/context-diet ~/.gemini/config/skills/
```

---

## 🧪 Validation & Testing

`zaarvy-skills` includes a zero-dependency verification script to validate skill frontmatter, folder integrity, and registry alignment:

```bash
# Run verification across all skills
node scripts/verify-skills.js

# Regenerate and sync registry.json automatically
node scripts/verify-skills.js --sync

# Validate a single skill
node scripts/verify-skills.js --skill context-diet
```

---

## 🤝 Contributing

Contributions of new agent skills are welcome! See [`CONTRIBUTING.md`](CONTRIBUTING.md) for architecture guidelines, frontmatter specifications, and the PR verification checklist.

---

## 📄 License

Distributed under the [MIT License](LICENSE). Built for the open agent ecosystem by Zaarvy Contributors.
