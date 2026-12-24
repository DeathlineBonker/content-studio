# CONTEXT.md — pipeline

Satu folder video, lima stage (00 opsional), satu file dinilai person
di tiap stage. Command semua lewat `scripts/studio.mjs`; workflow
GitHub Actions adalah wrapper tipis command yang sama.

| Stage | Command | Output yang dinilai person | Person checks |
|---|---|---|---|
| 00_source (opsional) | — (tulis file) | `00_source/teardown.md` | Sumber/angle layak dipakai |
| 01_voice | `node scripts/studio.mjs speak <slug>` | `01_voice/brief.md` + `script.md` + `voice.mp3` | Brief disetujui sebelum script; dengar whole take |
| 02_transcript | `node scripts/studio.mjs transcribe <slug> [lang] [model]` | `02_transcript/transcript.md` (+ `words.json`, `captions.json`) | Baca transcript, koreksi nama/istilah |
| 03_cues | `node scripts/studio.mjs cues <slug>` | `03_cues/cues.md` (+ `cues.json` generated) | Baca storyboard teks sebelum animasi |
| 04_scene | `node scripts/studio.mjs stills <slug> <composition>` | Scene + `04_scene/contact-sheet.png` | Tonton scene dengan voice |
| 05_render | `node scripts/studio.mjs render <slug> <composition>` | Video + phone copy + thumbnail/description/chapters | Pilih title/thumbnail |

Status: `node scripts/studio.mjs status <slug>` — file yang ada per stage.
Mundur normal: perbaiki file stage awal, jalankan lagi command-nya.
Stage 05 terkunci sampai Stage 04 pass tercatat di `content.json` + `check.md`.
Contract tiap stage: `stages/NN_*/CONTEXT.md`. Router: `AGENTS.md`.
