---
name: icm-03-cues
description: ICM Stage 03 storyboard/cue system. Use after Stage 02 pass, before any Stage 04 scene code.
---
# icm-03-cues — storyboard is a visual contract, not prose

## Inputs (verify, do not assume)
Passed Stage 02 transcript.md/captions.json/words.json, content.json state, brand registry. Corrections from person check must be applied to caption/quote text.

## Outputs (all required)
- `03_cues/storyboard.md` — board view: one 16:9/9:16 thumbnail image per panel + compact panel notes.
- `03_cues/panels/<panelId>.png` — thumbnail per beat, focal object readable, fg/mg/bg layers.
- `03_cues/storyboard-sheet.png` — labeled contact sheet of all panels.
- `03_cues/styleframes/{opening,proof,final}.png` — look lock: palette, type, illustration, texture.
- `03_cues/cues.json` — machine truth, schema v2 (references/schema.md).
- `03_cues/cues.md` — cue/X-sheet board table generated from cues.json.
- `03_cues/animatic.gif` + `animatic.md` — timed panel sequence vs voice ranges.
- `03_cues/check.md` — evidence + QC table + person-check record.

## Procedure
1. Beat sheet from transcript: one panel per spoken beat; trigger word per panel.
2. Cue-visual matrix: every spoken claim maps to a visual action/object state change. A cue that only repeats caption text is not a cue.
3. Thumbnail first: composition, focal >=45% frame, shot size/angle, layers, caption safe zone. No thumbnail = no Stage 04.
4. Styleframes lock look before animation.
5. Fill cues.json schema v2: time sec+frames, trigger, dialogue/caption/onScreenText (on-screen != caption), purpose, thumbnail, composition, action start/beats/end, camera, components (IDs must exist in brand registry), assets+license, audio SFX hit, transition+gap hold, continuity, QC stillMustShow/forbidden.
6. Animatic timed to voice; gaps get hold behavior, never empty frame.
7. Validate: `node .agents/skills/icm-03-cues/scripts/validate-cues.mjs videos/<slug>` and `node scripts/validate.mjs videos/<slug>`.
8. Self-QC the sheet with eyes: focal readable, labels legible, no empty/icon/PPT panel. Fix before James.
9. Stop. Person check storyboard. Stage 04 code forbidden until pass; Stage 05 forbidden.

## Anti-patterns
Prose bullet storyboard, boilerplate brand/QC repeated per panel, headline=caption, tiny icon in empty field, component IDs that do not exist, quote not in transcript, gaps undefined, CI-as-quality.

## Provenance
Format: Agent Skills spec. Stage/gate: ICM Jake Van Clief + James hard rules. Pattern adopted/adapted: MotionCraft frame-range/preview/SFX-cue pattern (MIT), animation-storyboard validator/timing discipline (MIT), cue-visual matrix pattern (reference only, license unverified — no code copied), official Remotion skills for mechanics. Custom: ICM gates, Ilham Safari brand, GitHub Actions compute, MCP operator. License: repo code MIT, Remotion engine license applies, brand assets not MIT.
