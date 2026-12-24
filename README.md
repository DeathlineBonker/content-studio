# Content Studio

Clean production content engine for Ilham Safari content: motion graphics,
raw media editing, screen recordings, voice-over, captions, diagrams, Shorts,
and long-form episodes.

## Mental model

- This repository is the production workplace/factory.
- Agents are operators.
- GitHub Actions is the compute layer for Whisper transcription, heavy FFmpeg
  work, validation, and final render.
- Development planning lives outside this production repository.
- One content item has its own folder with ICM stages 00-05.

## ICM stages

```text
00_source (optional)
01_voice
02_transcript
03_cues
04_scene
05_render
```

One stage at a time. Finish exact outputs, run check, obtain person check,
then next stage. Stage 05 render is forbidden until Stage 04 passes.

## Folder map

- `_shared/` — brand/content assets, fonts, music, SFX, licenses.
- `src/library/` — reusable Remotion components. Generic components are
  mechanics; final content must be on-brand.
- `stages/` — production stage instructions.
- `_templates/` — copyable content templates.
- `videos/` — current content folders; naming refinement is pending.
- `.github/workflows/` — compute workflows for transcription and render.

## Brand

Final content follows Ilham Safari brand: archival warm paper, soot ink,
dried sage, Cormorant Garamond display type, readable functional type, calm
deliberate motion, anti-hype voice.
