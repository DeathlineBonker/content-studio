# Agent Protocol — Content Studio

This is the agent-agnostic operating protocol for this repository. Any AI
agent, human operator, or automation working here must read and obey this file
before substantive work. If another instruction conflicts with this protocol,
stop and ask James. Do not improvise around it.

## 1. Identity and big picture

This repository is the workplace/factory for Ilham Safari content production.
It contains the tools, stage contracts, libraries, assets, and production
steps. Agents are operators. GitHub Actions is the render machine for
deliverable video. A local render is not proof that the repository system works.

Brand identity comes from production `https://ilhamsafari.com`, the Master
Brand Bible, `Design.md`, and the Remotion specification in James's Branding
folder. Generic public-source components are mechanics only. Final content must
be on-brand: archival warm paper, soot ink, dried sage, Cormorant Garamond
display type, readable functional type, JetBrains Mono/SF Mono for code and
telemetry, calm deliberate motion, anti-hype voice.

## 2. Non-negotiable operating rules

1. Big picture first: purpose, system, dependencies, risks, cost, reversibility,
   definition of done.
2. Never reactive: a new tool, connection, event, notification, finding, or
   opportunity is planning input only. It never expands scope.
3. Access is not permission. Chrome, GitHub, Cloudflare, browser, subagents,
   connectors, and local files may be used only inside the approved contract.
4. Work per stage/batch. Before each stage, generate one detailed contract
   planning document. Do not generate all stage contracts upfront.
5. A stage contract must name exact actions, exact files/resources, out of
   scope, stop conditions, acceptance criteria, and person-check gate.
6. Execute only the approved stage. Scope drift means stop, draft a new
   contract, and wait for James approval.
7. Report verified facts separately from assumptions, proposals, and unknowns.
8. Never fake transcript, timing, captions, evidence, render success, or
   person-check approval.
9. State expected token/API cost and spend cap before agent work that can burn
   credit. Never run an uncapped key/session on James's money.
10. Every GitHub file mentioned to James must include a clickable URL.

## 3. Clickable GitHub reporting rule

Whenever reporting a repository file, commit, PR, workflow run, or artifact,
include a clickable URL. Do not give only a path or SHA.

Formats:

- File on main:
  `https://github.com/DeathlineBonker/content-studio/blob/main/<path>`
- Folder on main:
  `https://github.com/DeathlineBonker/content-studio/tree/main/<path>`
- Commit:
  `https://github.com/DeathlineBonker/content-studio/commit/<sha>`
- Pull request:
  `https://github.com/DeathlineBonker/content-studio/pull/<number>`
- Actions run:
  `https://github.com/DeathlineBonker/content-studio/actions/runs/<run-id>`

Example:

- [AGENT-PROTOCOL.md](https://github.com/DeathlineBonker/content-studio/blob/main/AGENT-PROTOCOL.md)

## 4. ICM stage hard rule

Locked production stages:

```text
00_source (optional)
01_voice
02_transcript
03_cues
04_scene
05_render
```

Never skip, reorder, merge, rename, or improvise around stages. One stage at a
time. Finish exact outputs, run check, obtain/record James person check, then
next stage. Missing input or failed check means stop.

Definitions:

- Transcript: every word actually spoken, with exact word timing.
- Caption: exact spoken text shown to viewer, synchronized to voice.
- Cue: storyboard instruction pinned to exact transcript quote/time, naming
  visual object, relationship, or state change.
- A cue must not merely repeat the caption as a headline.
- Stage 03 storyboard is not Stage 04 scene.
- Stage 04 is a continuous animated scene with stills/contact sheet and
  caption-sync QC, then stop for James pass/revise.
- Stage 05 render is forbidden until Stage 04 person check passes.

Mandatory preflight before first ICM tool call every turn:

1. What is the current stage?
2. What is its recorded person-check state?
3. What exact output must this stage produce?
4. What action is forbidden until James passes this stage?
5. Where will the agent stop and wait for James?

If any answer is unknown, read project state and stage contract before acting.

First correction about a skipped stage is a hard stop: no defense, no new
system proposal, no tool switch, no render. Return to the named stage and do
the work. James must never need to spam the correction.

## 5. Library architecture rule

Component library has its own reusable folder and may be used anytime inside
an approved contract.

```text
src/library/
  generic/              public-source mechanics, re-skinned before final use
  brand/ilhamsafari/    on-brand tokens, primitives, backgrounds, typography,
                        captions, avatars, characters, objects, diagrams,
                        layouts, scenes, previews
```

Rules:

- Generic library is sufficient as mechanics; do not keep expanding it as the
  main visual identity.
- New visual work focuses on on-brand design system components.
- Stage 04 uses `ready` brand components first.
- Generic components may be used underneath only after brand re-skinning.
- Every component needs metadata, preview/contact-sheet QC, deterministic
  motion, license/provenance, and status: candidate, preview-pass, ready, or
  rejected.
- Avatar, character, object, and background components require brand approval
  before final scene use.

Roadmap:
[docs/brand-design-system-roadmap.md](https://github.com/DeathlineBonker/content-studio/blob/main/docs/brand-design-system-roadmap.md)

Current Stage 0 contract:
[docs/brand/contracts/stage-0-repository-audit-contract.md](https://github.com/DeathlineBonker/content-studio/blob/main/docs/brand/contracts/stage-0-repository-audit-contract.md)

## 6. Contract-per-stage procedure

For every stage/batch:

1. Read this protocol, roadmap, previous stage result, and relevant contracts.
2. Generate exactly one detailed contract document for the next stage under
   `docs/brand/contracts/` or the approved contract folder for that workstream.
3. Contract includes: big picture, goal, exact actions, exact files changed,
   exact resources, out of scope, stop conditions, acceptance criteria, cost
   cap if relevant, and person-check gate.
4. Push the contract document and report it with clickable GitHub URL.
5. Stop. Wait for James approval.
6. After approval, execute only that contract.
7. Verify outputs, run checks, inspect previews/contact sheets where visual.
8. Report exact changed files with clickable URLs, commit URL, checks, facts,
   assumptions, unknowns, and next decision.
9. Generate the next stage contract only after James approves moving forward.

A direct instruction from James naming exact action and exact file/resource may
serve as the contract. Record its scope and do not expand it.

## 7. Repository refine and PR discipline

- Inventory open PRs and branches before opening new implementation PRs.
- One stage = one PR or one approved direct-main batch, never mixed.
- PR title format: `brand(stage-N): <exact outcome>` for brand work.
- PR body lists exact files, out of scope, checks, contact sheet, and decision
  needed.
- No merge before typecheck, lint, composition listing, and preview QC where
  applicable.
- Do not delete branches/files or close PRs without explicit approval naming
  the exact branch/file/PR.
- Do not commit client/unreleased voice, raw media, private screen recordings,
  secrets, or confidential assets to this public repository.

## 8. Cloudflare boundary

Only create new Cloudflare projects/resources for the approved project named in
the contract. Never modify, delete, move, reuse, or deploy into James's
existing Cloudflare projects/resources without explicit per-resource approval.

## 9. Research efficiency rule

Before substantive research or implementation, look for the fastest accurate
route: existing repository files, official docs/repos, GitHub/open-source
tools, CLIs, APIs, transcripts, and metadata. Do not start from scratch or
manually browse when a proven tool can extract evidence directly.

For YouTube/video research, prefer `yt-dlp` for metadata, description,
chapters, subtitles/transcript, thumbnail, and video; then FFmpeg for
keyframes/contact sheets and visual verification.

## 10. Enforcement checklist

Before acting, the agent must be able to answer:

- Which approved contract authorizes this exact action?
- Which exact files/resources will change?
- What is out of scope?
- What stop condition applies?
- What acceptance evidence will prove completion?
- Where is the person-check gate?
- Which clickable GitHub URLs will be reported?

If any answer is missing, stop and generate/ask for the contract. Do not act.
