# Batch 0 Audit — Content Studio

Tanggal audit: 23 Desember 2026
Commit: `335722a29d2d1354e5f28acc00f17016a0e8f8d6`

## Terverifikasi bekerja

- CI: `npm ci`, typecheck, lint, composition registry.
- Render `PilotIcm` dan enam still di GitHub Actions.
- Struktur ICM stage 00–05 dan template video.
- Pilot voice, transcript, cues, scene, description, thumbnail.

## Gap ditemukan

| Area | Status awal | Dampak |
|---|---|---|
| FFmpeg/ffprobe | Tidak diinstall workflow | Contact sheet gagal, artifact hilang |
| Transcript VO baru | Tidak ada workflow CPU | Stage 02 tidak dapat berjalan di Actions |
| Render generik | Hanya PilotIcm | Video baru tidak punya jalur render resmi |
| Packaging | MP4 pilot + sheets saja | Phone copy/thumbnail/ffprobe JSON belum satu paket |
| Component/effect | Belum ada library | Scene berikutnya mulai dari nol |
| Asset bersama | Folder inti `.gitkeep` | Font/logo/music/SFX/image belum tersedia |
| Workflow safety | Tanpa timeout/concurrency/artifact-on-failure | Diagnosis dan hasil mudah hilang |
| Dokumentasi | Lokal-only dan GitHub bercampur | Agent dapat salah memilih jalur eksekusi |
| Repo duplikat | `icm-motion-studio` masih ada | Risiko mengembangkan master yang salah |

## Keputusan eksekusi

- `content-studio` adalah repo canonical.
- `icm-motion-studio` dibekukan; penghapusan/arsip membutuhkan approval terpisah.
- GitHub Actions memakai Whisper.cpp CPU melalui
  `@remotion/install-whisper-cpp`, bukan Whisper WebGPU yang membutuhkan GPU.
- Asset brand/music/SFX tidak dikarang. Folder kosong dicatat sebagai keputusan
  menunggu aset dan lisensi dari James.
- Pilot lama adalah regression test. Acceptance final tetap membutuhkan VO baru
  dan person check James.
