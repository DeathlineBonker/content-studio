# CONTEXT — Pipeline ICM Motion Studio

## Pipeline (satu tabel)

| Stage | Command / tindakan | Output di `videos/<slug>/` | Person checks |
|---|---|---|---|
| `00_source` | Simpan sumber/teardown bila remake/series | `00_source/teardown.md` | Angle dan sumber benar |
| `01_voice` | Brief, script, rekam/generate voice lokal | `01_voice/brief.md`, `script.md`, `voice.wav` atau `voice.mp3` | Dengarkan whole take |
| `02_transcript` | Lokal WebGPU atau Actions `Transcribe` Whisper.cpp CPU | `02_transcript/words.json`, `captions.json`, `transcript.md` | Nama/ejaan/timing benar |
| `03_cues` | Tulis storyboard, validasi phrase ke transcript | `03_cues/cues.md`, `cues.json` | Setiap beat layak dan urutan benar |
| `04_scene` | Tulis Remotion composition, render stills | `04_scene/Scene.tsx`, `05_render/sheets/` | Tonton scene + voice |
| `05_render` | Lokal atau Actions `Render Video` + FFmpeg phone copy | MP4, phone MP4, thumbnail, `DESCRIPTION.md` | Pilih title/thumbnail, cek final |

## Status

Status video ditentukan oleh file yang benar-benar ada di `videos/<slug>/`, bukan
ingatan chat. Stage dianggap selesai bila file Makes-nya ada **dan** person check
lulus.

## Aturan

- Original video boleh melewati `00_source`.
- Kembali ke stage sebelumnya adalah normal.
- Perubahan voice memaksa ulang: transcript, cues, scene timing, stills, dan render
  harus diperiksa ulang.
- Gate antar-stage: creative freedom di dalam stage, gate tetap antar-stage.
