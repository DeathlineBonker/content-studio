# Experiment Log — Content Engine

Dokumen ini mencatat hasil experiment apa adanya: berhasil, gagal, dan
sebagian. Jangan menghapus kegagalan. Tambahkan status perbaikan dan bukti
barunya.

## Template

```md
## EXP-000 — Judul

- Tanggal:
- Operator:
- Status: planned | running | passed | failed | partial | resolved
- Tujuan:
- Hipotesis:
- Exact files/resources:
- Input dan checksum:
- Workflow/run/artifact:
- Berhasil:
- Gagal:
- Belum terbukti:
- Keputusan:
- Update kontrak/batch:
```

## EXP-001 — Sample English 30 detik

- Tanggal: 2026-12-23
- Operator: Muse
- Status: running
- Tujuan: membuktikan satu folder proyek baru dapat membawa manifest, brief,
  script, voice English, transcript, cues, scene, dan description ke workflow
  render GitHub Actions yang sudah ada.
- Hipotesis: composition `ContentEngine30s` dapat dirender menjadi publish
  package 30 detik dengan voice English yang terdengar, tanpa render lokal
  sebagai deliverable.
- Exact files/resources:
  - `src/Root.tsx`
  - `videos/2026-12-23-content-engine-30s/video.json`
  - `videos/2026-12-23-content-engine-30s/00_source/brief.md`
  - `videos/2026-12-23-content-engine-30s/01_voice/script.md`
  - `videos/2026-12-23-content-engine-30s/01_voice/voice.mp3`
  - `videos/2026-12-23-content-engine-30s/02_transcript/transcript.md`
  - `videos/2026-12-23-content-engine-30s/03_cues/cues.json`
  - `videos/2026-12-23-content-engine-30s/04_scene/Scene.tsx`
  - `videos/2026-12-23-content-engine-30s/05_render/DESCRIPTION.md`
  - `docs/content-engine-contract.md`
  - `docs/experiment-log.md`
- Input dan checksum:
  - Voice English sintetis, 26,28 detik, 441.572 byte.
  - SHA-256 voice:
    `1346f9c51dce9f1c12d6d244907a27ccdf5f12f1022138490d96d3e8744e5fd7`
  - Composition 1.920×1.080, 30 fps, 900 frame = 30 detik.
- Workflow/run/artifact: pending
- Berhasil: pending
- Gagal: pending
- Belum terbukti:
  - VO asli James.
  - Raw video dan screen recording.
  - Whisper word timing untuk proyek ini.
  - PR preview dan merge final otomatis.
  - Repurpose Shorts.
- Keputusan: pending hasil render.
- Update kontrak/batch: hasil experiment menentukan apakah pola folder dan
  manifest ini dipertahankan untuk Batch 1.
