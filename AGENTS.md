# AGENTS.md

Production operation rules for this content engine.

## Read first

1. `README.md`
2. `CLAUDE.md`
3. `CONTEXT.md`
4. Active `stages/NN_*/CONTEXT.md`
5. Remotion skills in `.agents/skills/` before changing compositions

## Hard rules

- Big picture first. Never reactive. Access is not permission.
- Work per approved stage/batch with exact actions and exact files.
- Scope drift means stop and ask James.
- Report verified facts separately from assumptions, proposals, and unknowns.
- Every GitHub file/folder/commit/PR/workflow run/artifact reported to James
  must include a clickable URL.
- GitHub Actions is compute layer: Whisper, heavy FFmpeg, validation, render.
  Agent is operator.
- Generic library components are mechanics only; final content must be
  on-brand Ilham Safari.
- Do not commit secrets, private raw media, client voice, or confidential
  assets to this public repository.

## ICM stage hard rule

Locked stages: `00_source` optional, `01_voice`, `02_transcript`, `03_cues`,
`04_scene`, `05_render`.

Never skip, reorder, merge, rename, or improvise around stages. One stage at a
time, exact outputs, check, person check, then next stage. Missing input or
failed check means stop. Never fake transcript, timing, captions, evidence, or
success.

Stage 04 means continuous animated scene, stills/contact sheet, caption-sync
QC, then stop for James pass/revise. Stage 05 render tools are forbidden until
Stage 04 person check passes.
