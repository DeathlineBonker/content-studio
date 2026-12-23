# ICM Motion Studio

Workspace ICM (Interpretable Context Methodology, dari Jake Van Clief) + Remotion
untuk membuat video animasi/motion graphics, lokal di disk D dan GitHub Actions untuk transcript/render terverifikasi.
Ditulis untuk James sebagai manusia.

## Membuka studio

Buka folder `D:\Projects\icm-motion-studio` di Claude Desktop, tab **Code**,
environment **Local**. `CLAUDE.md` adalah map/router; `CONTEXT.md` adalah pipeline
satu tabel; contract tiap stage ada di `stages/NN_*/CONTEXT.md`.

## Menjalankan Remotion Studio

```powershell
npm run studio
```

Ini membuka Remotion Studio lokal (browser). Studio dipakai untuk menonton scene
bersama voice, memeriksa stills, dan cek visual sebelum render final.
(`npm run dev` adalah script scaffold untuk hal yang sama; keduanya dijalankan.)

## Membuat video baru

1. Salin folder `_templates/video` ke `videos/YYYY-MM-DD-<slug>/` (Claude yang
   menyalin saat diminta; template sumber tidak diubah).
2. Kerjakan stage berurutan sesuai `CONTEXT.md` dan **berhenti di setiap
   person check** sampai James mengok-kan.
3. Jangan lompat ke scene sebelum voice, transcript, dan cues lulus gate.
4. Jangan render final sebelum stills/contact sheet dibuat dan scene + voice
   ditonton.

## Urutan stage dan gate

`00_source` (hanya remake/series) → `01_voice` → `02_transcript` → `03_cues` →
`04_scene` → `05_render`. Detail tiap stage ada di `stages/NN_*/CONTEXT.md`.

## Menaruh aset

- Voice, music, SFX, logo, gambar, ikon, font → folder yang sesuai di `_shared/`
  (mis. `_shared/music`, `_shared/logo`, `_shared/fonts`).
- Setiap aset eksternal wajib dicatat di `_shared/licenses.md` (nama file, sumber,
  lisensi, tanggal, batas penggunaan). Lisensi tidak jelas → jangan dipakai.
- Saat scene memakai aset, salin eksplisit ke `public/_shared/...` atau
  `public/videos/<slug>/...`; Remotion hanya membaca dari `public/` via
  `staticFile()`.
- Ikon UI default: `lucide-react`. Ikon brand/logo milik James: file SVG/PNG di
  `_shared/icons` atau `_shared/logo`.

## Transcribe lokal (Whisper)

Model `small` multilingual sudah diunduh lokal. Command dasar:

```powershell
npx remotion whisper transcribe videos/<slug>/01_voice/voice.wav --model small --language id --output videos/<slug>/02_transcript/captions.json
```

Untuk voice Inggris pakai `--language en`. Detail dan aturan ada di
`stages/02_transcript/CONTEXT.md`. Catatan: mesin ini memakai GPU Intel UHD 620;
bila WebGPU gagal, stop condition stage ini berlaku (laporkan, jangan pindah ke
cloud diam-diam).

## Render

- Still: `npx remotion still <CompositionId> <output.png> --frame=N`
- Contact sheet: still PNG → tile dengan FFmpeg (lihat `stages/04_scene/CONTEXT.md`).
- Render utama: `npx remotion render <CompositionId> <out.mp4>`
  (pilot: `npm run render:pilot`).
- Phone copy 540p: FFmpeg lokal dari MP4 utama (contoh di `stages/05_render/CONTEXT.md`).
- Thumbnail: still/frame terpilih yang diverifikasi.

## Lisensi Remotion (fakta penting)

Remotion gratis untuk individu dan organisasi sampai 3 orang, termasuk penggunaan
komersial. Organisasi for-profit lebih dari 3 orang membutuhkan Company License.
Tidak ada pembelian lisensi dalam setup ini. Rujuk:
https://www.remotion.dev/docs/license/pricing

## GitHub + CI (Batch 2)

- Repo publik: `content-studio` (MIT). Clone: `git clone <url>` →
  `npm ci` → `npm run studio`.
- `AGENTS.md` adalah pintu masuk untuk AI agent apa pun (Claude, Codex,
  Gemini CLI, dll).
- CI (`.github/workflows/`):
  - `ci.yml` — typecheck, lint, composition smoke test (tiap push/PR).
  - `render-pilot.yml` — install FFmpeg, render `PilotIcm`, stills, contact
    sheet, phone copy, ffprobe JSON, dan artifact. Ini regression test mesin.
  - `transcribe.yml` — workflow manual: slug + bahasa + model → Whisper.cpp
    CPU → captions/words/transcript artifact untuk person check.
  - `render-video.yml` — workflow manual generik: slug + composition → MP4,
    phone copy, contact sheet, thumbnail, description, ffprobe JSON.
- Sebelum klaim selesai: `npm run typecheck` + CI hijau.

## Batas scope

Render, aset, model Whisper, Git, dan GitHub Actions untuk repo ini. **Tanpa**
Cloudflare, cloud render service berbayar, layanan TTS/music/image eksternal,
atau upload/publish video — kecuali batch contract baru dari James.
