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
- Status: passed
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
- Workflow/run/artifact:
  - Head commit: `6726a864f31d19fb69a9bd0df70198ab6ea11e78`
  - Render Video #2: success, 2 menit 9 detik
  - Run: https://github.com/DeathlineBonker/content-studio/actions/runs/51344786972
  - Artifact: `publish-2026-12-23-content-engine-30s`, 16.501.684 byte
  - Artifact digest: `sha256:28a58ecca519a3651508060e621dc3e533840381cb93b673dd5e086fd395449c`
- Berhasil:
  - Folder proyek lengkap diterima repo dan composition terdaftar.
  - GitHub Actions merender sample 30 detik dengan voice English.
  - Publish artifact tersedia dan belum expired saat diverifikasi.
- Gagal:
  - Tidak ada kegagalan render.
  - Annotation non-failing: `actions/checkout@v4` dan
    `actions/setup-node@v4` memicu peringatan deprecasi Node.js 20 dan
    dipaksa berjalan dengan Node.js 24; perlu update action pada batch
    pemeliharaan workflow.
- Belum terbukti:
  - VO asli James.
  - Raw video dan screen recording.
  - Whisper word timing untuk proyek ini.
  - PR preview dan merge final otomatis.
  - Repurpose Shorts.
- Keputusan: pertahankan pola folder proyek + manifest sebagai dasar Batch 1.
- Update kontrak/batch: pola folder dan manifest dipertahankan untuk Batch 1; update GitHub Actions Node runtime masuk batch pemeliharaan workflow.
