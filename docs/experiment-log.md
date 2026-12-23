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
- Status: failed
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

## EXP-002 — Struktur anti-spaghetti dan R2 sementara

- Tanggal: 2026-12-23
- Operator: Muse
- Status: planned
- Tujuan: membuktikan struktur kanonis, generated registry, dan lifecycle R2
  sebelum pipeline raw/screen recording diperbesar.
- Hipotesis: episode fixture baru dapat didaftarkan tanpa edit manual
  `Root.tsx`; raw sample dapat masuk R2 privat, diverifikasi checksum,
  dibaca GitHub Actions, lalu dihapus melalui deletion gate dan lifecycle
  prefix uji.
- Exact files/resources: ditentukan pada Batch 0–1 dan Batch 3; belum ada
  bucket/resource yang dibuat oleh catatan ini.
- Berhasil: belum dijalankan.
- Gagal: belum dijalankan.
- Belum terbukti:
  - Generated composition registry.
  - Validator schema dan dependency.
  - R2 upload/read/delete dari GitHub Actions.
  - Lifecycle expiration pada prefix uji.
  - Deletion ledger setelah publish.
- Keputusan: jangan scale fitur produksi sebelum experiment struktur dan
  storage ini lolos.
- Update kontrak/batch: Batch 1 menjadi gerbang anti-spaghetti; Batch 3 dan
  Batch 8 menjadi gerbang R2/deletion.

### Koreksi EXP-001 setelah review James

- Status sebelumnya `passed` salah. Artifact berhasil dibuat, tetapi video
  dan caption tidak akurat terhadap voice-over.
- Root cause: transcript hanya salinan script, bukan hasil Whisper;
  `cues.json` memakai timing manual/tebakan; scene memakai frame hardcoded;
  caption adalah parafrase, bukan teks yang diucapkan pada timestamp itu.
- Gate yang dilewati: voice → Whisper word timing → person check → cues
  dipin ke kata → scene membaca cues/captions → contact sheet dan caption
  sync QC.
- Kesimpulan: sistem saat itu mengizinkan AI agent melewati gate ICM dan
  menyebut artifact sukses sebagai experiment berhasil. Itu tidak valid.
- Perbaikan wajib: workflow/validator harus menolak render final bila
  `words.json`, `captions.json`, person-check status, dan cues berbasis
  timestamp tidak ada atau tidak konsisten.
