# AGENTS.md — for ANY AI agent (Claude, Codex, Gemini CLI, ...)

This repo is a local-first ICM + Remotion video studio.

## Read first (in order)
1. `CLAUDE.md` — map/router + hard rules (applies to all agents).
2. `CONTEXT.md` — the pipeline as one table.
3. `stages/NN_*/CONTEXT.md` — the contract for the stage you're touching.
4. Remotion Agent Skills in `.agents/skills/` — before writing/changing any
   composition. Do not invent Remotion APIs.

## Working rules
- ICM pipeline: voice drives timing; cues lock to transcript phrases; scene
  follows cues. Person checks are gates between stages — stop and report,
  don't guess.
- One video = one `videos/<slug>/` folder, copied from `_templates/video`.
- Never build your own engine/runtime/kit/renderer. Use Remotion +
  `@remotion/media`/`transitions`/`captions`/`whisper-webgpu`, Lucide, FFmpeg.
- Never edit generated files: `words.json`, `captions.json`, `cues.json`,
  contact sheets, thumbnails, MP4s.
- Assets: source of truth in `_shared/`; copy explicitly into `public/` before
  render (Remotion only reads `public/` via `staticFile()`). Log every external
  asset in `_shared/licenses.md`.

## Before claiming done
- `npm run typecheck` and `npx eslint src` must pass.
- CI must be green: `CI` (typecheck/lint/composition smoke test) and
  `Render Pilot` (renders `PilotIcm` + contact sheet as a regression test,
  uploads artifacts).
- Report verified facts, assumptions, and unknowns separately.

## Scope
- GitHub + CI are in scope (public repo, MIT). Cloud render services and
  publish/upload of videos are NOT.
