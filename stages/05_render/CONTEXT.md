# Stage 05_render — Render

Factory contract. This file is the single source of truth for how this stage
works for every content item. Do not copy this file into a content slug folder.

## Inputs
- Stage 04 person-check pass
- Content manifest: `videos/<slug>/content.json`
- Content-specific rules: `videos/<slug>/AGENTS.md` if present

## Do not load
- Other stage contracts unless needed for handoff verification.
- Development planning documents; they do not belong in production repo.

## Process
1. Read this contract and content manifest.
2. Confirm previous stage person-check state.
3. Produce exact outputs in `videos/<slug>/05_render/`.
4. Run stage check and write `videos/<slug>/05_render/check.md`.
5. Stop for James person check. Do not start next stage.

## Outputs
- GitHub Actions render publish package
- `check.md` with facts, assumptions, unknowns, and gate decision needed.

## Gate
Forbidden next action: starting the next stage before James records pass.
Stage 05 render is forbidden until Stage 04 person-check pass.
