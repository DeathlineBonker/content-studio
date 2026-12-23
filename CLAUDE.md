# ICM Motion Studio — Map / Router

Studio animasi/motion graphics **local-first + GitHub Actions**. ICM (Interpretable Context Methodology, dari
Jake Van Clief) adalah fundamental workflow; **Remotion** adalah engine animasi/render.
Adaptasi James: bukan klaim bahwa Jake memakai Remotion.

## Aturan utama

- Studio ini hanya untuk animasi/motion graphics. Render dapat berjalan lokal
  di disk D atau GitHub Actions sesuai workflow yang disetujui.
- **Jangan membangun engine/runtime/kit/renderer sendiri.** Pakai tool mature:
  Remotion + Remotion Agent Skills (`.agents/skills/`), `@remotion/media`,
  `@remotion/transitions`, `@remotion/captions`, `@remotion/install-whisper-cpp` untuk Actions CPU dan
  `@remotion/whisper-webgpu` untuk lokal GPU,
  Lucide React, FFmpeg, Git, Node.js.
- `CONTEXT.md` adalah pipeline dalam satu tabel. Baca sebelum mulai.
- Baca contract stage yang relevan (`stages/NN_*/CONTEXT.md`) sebelum bekerja di
  stage itu.
- Baca Remotion Agent Skills sebelum menulis/mengubah composition. Jangan mengarang
  API Remotion.
- Satu video = satu folder `videos/<slug>/`. Buat dari `_templates/video`, salin ke
  `videos/YYYY-MM-DD-<slug>`; jangan mengubah template sumber.
- Voice datang lebih dulu dan menentukan timing. Cues dikunci ke kata/frasa
  transcript. Scene mengikuti cues.
- Person check adalah gate wajib antar-stage. Jangan lanjut ke stage berikutnya
  sebelum James lulus-kan gate.
- Aset bersama di `_shared/` (sumber kebenaran + `licenses.md`). Aset yang dipakai
  render disalin eksplisit ke `public/_shared/...` atau `public/videos/<slug>/...`;
  Remotion hanya membaca `public/` via `staticFile()`.
- Cloudflare, cloud render service berbayar, dan publish/upload video tetap
  di luar scope.

## Batch 2: GitHub + CI (mulai 2026-12-23)

- Repo publik GitHub (`content-studio`), lisensi MIT. **GitHub dan GitHub
  Actions sekarang in scope** untuk repo ini.
- CI: `ci.yml`, `render-pilot.yml`, `transcribe.yml`, dan `render-video.yml`.
  Workflow render/transcribe wajib install FFmpeg eksplisit. Transcript
  Actions memakai Whisper.cpp CPU; hasil artifact belum lulus gate sebelum
  person check James.
- `AGENTS.md` adalah pintu masuk untuk AI agent apa pun; aturan di sini tetap
  berlaku untuk semua agent.
- Sebelum klaim selesai: CI harus hijau.
- Aset pilot (`public/videos/2026-12-23-pilot-icm/`) ikut commit karena
  dipakai CI; MP4/sheet tidak pernah masuk Git.
- Jangan mengedit file generated secara manual: `words.json`, `captions.json`,
  `cues.json`, contact sheet, thumbnail hasil render, dan MP4. Kembali ke stage
  sebelumnya bila perlu mengubah.
- Laporkan fakta terverifikasi, asumsi, dan unknown secara terpisah. Jangan mengklaim
  sesuatu selesai sebelum terbukti.
