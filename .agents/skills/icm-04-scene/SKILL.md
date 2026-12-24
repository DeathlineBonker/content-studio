---
name: icm-04-scene
description: Stage04 continuous brand scene. Use only after Stage 03 storyboard person-check pass.
---
# icm-04-scene
Input: passed Stage 03 storyboard.md thumbnails, styleframes, cues.json schema v2, captions/words. Forbidden to start if Stage 03 personCheck != pass.
Consume the visual contract: map every panelId to thumbnail composition, brand component IDs from cues.json, camera, action beats, previewFrame still. Import brand library; no hardcoded PPT layout; headline/on-screen text never repeats caption; object/state changes per panel; labeled contact sheet at previewFrames; still-vs-thumbnail fidelity self-audit table in check.md (composition, focal, layers, state, caption). Fail own QC if still is emptier/icon-only vs thumbnail. Stop person check; render forbidden.
## Anti-patterns
PPT static layout, headline=caption, ignoring storyboard thumbnail, stale state, CI-as-quality, generic SaaS identity, skipping person check.
## Evidence
check.md with panel mapping, thumbnail-vs-still QC, commit/run URLs, person-check record.
## Provenance
Format Agent Skills spec; stage/gate ICM Jake+James; Remotion mechanics official remotion-dev/skills in .agents/skills/remotion-best-practices; brand Ilham Safari Bible/Design; custom gates James. License: repo MIT for code, Remotion engine license applies, brand assets not MIT.
