# AGENTS.md — for ANY AI agent (Claude, Codex, Gemini CLI, ...)

This repo is a local-first ICM + Remotion video studio with GitHub Actions.

## Read first (in order)
1. `.agents/skills/content-engine-operator/SKILL.md` — mandatory operator
   skill and stage-gate discipline for every video/sample/experiment.
2. `CLAUDE.md` — map/router + hard rules (applies to all agents).
3. `CONTEXT.md` — the pipeline as one table.
4. `docs/content-engine-contract.md` and `docs/experiment-log.md`.
5. `stages/NN_*/CONTEXT.md` — the contract for the stage you're touching.
6. Remotion Agent Skills in `.agents/skills/` — before writing/changing any
   composition. Do not invent Remotion APIs.

## Working rules
- ICM pipeline: voice drives timing; cues lock to transcript phrases; scene
  follows cues. Person checks are gates between stages — stop and report,
  don't guess.
- One video = one `videos/<slug>/` folder, copied from `_templates/video`.
- Never build your own engine/runtime/kit/renderer. Use Remotion +
  `@remotion/media`/`transitions`/`captions`, Whisper.cpp in Actions,
  Whisper WebGPU locally when GPU is available, Lucide, FFmpeg.
- Never edit generated files: `words.json`, `captions.json`, `cues.json`,
  contact sheets, thumbnails, MP4s.
- Assets: source of truth in `_shared/`; copy explicitly into `public/` before
  render (Remotion only reads `public/` via `staticFile()`). Log every external
  asset in `_shared/licenses.md`.

## Before claiming done
- `npm run typecheck` and `npx eslint src` must pass.
- CI must be green: `CI` and `Render Pilot`. New voice acceptance also
  requires `Transcribe`, person check, cues/scene approval, and
  `Render Video` publish package verification.
- Report verified facts, assumptions, and unknowns separately.

## Scope
- GitHub + CI are in scope (public repo, MIT). Cloud render services and
  publish/upload of videos are NOT.

## Agent protocol and clickable reporting — James, 2026-12-24
- Read and obey root `AGENT-PROTOCOL.md` before substantive work. It is the agent-agnostic enforcement document for this repository.
- Generate detailed contract planning documents one stage at a time before starting that stage. Do not generate all stage contracts upfront.
- Every GitHub file, folder, commit, PR, workflow run, or artifact reported to James must include a clickable URL, not only a path or SHA.
- Generic library components are mechanics only; final content must use the on-brand Ilham Safari design system.
