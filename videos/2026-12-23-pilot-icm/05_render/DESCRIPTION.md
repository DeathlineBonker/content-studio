# Description & Metadata — Pilot ICM

## Title options
- ICM Motion Studio — Proof of Pipeline (internal, bukan publik)
- Pilot ICM + Remotion Lokal

## Description
Pilot verifikasi pipeline ICM + Remotion lokal. Video internal, bukan konten
publik, tanpa klaim brand. Membuktikan: brief → script → voice lokal →
transkripsi Whisper lokal → cues → scene Remotion → render + phone copy,
semuanya di disk D.

## Chapters (dari `03_cues/cues.json`)
| Waktu | Bab |
|---|---|
| 0:00 | Title — ICM Motion Studio |
| 0:04 | Voice — kartu 01 |
| 0:06 | Transcript — kartu 02 |
| 0:09 | Cues — kartu 03 |
| 0:11 | Scene — kartu 04 |
| 0:14 | Render — kartu 05 |

## File
- MP4 utama: `2026-12-23-pilot-icm.mp4` (1920x1080, 30 fps, h264/aac, 16.32 s)
- Phone copy: `2026-12-23-pilot-icm-540p.mp4` (960x540, 30 fps)
- Thumbnail: `thumbnail-1.png` (from `sheets/still-01-title.png`)

## Sumber aset & lisensi
- Voice: Windows Speech lokal (System.Speech) — pilot only, bukan brand voice.
- Ikon: `lucide-react` (ISC) — tercatat di `_shared/licenses.md`.
- Musik/SFX: none (belum ada file berlisensi jelas; struktur track sudah siap).
- Font: system font stack (dicatat di `04_scene/Scene.tsx`) sampai James
  menyediakan font berlisensi di `_shared/fonts`.

## Klaim yang tidak boleh ditambah
- Tidak ada klaim produk, hasil, harga, member, atau testimonial.
- Jangan menyebut pilot ini sebagai konten brand/James.

## Status verifikasi
- ffprobe MP4 utama & phone copy: OK (lihat section Verifikasi di template).
- Stills + contact sheet: dibuat; cek visual masih menunggu person check James
  (tonton scene + voice di Remotion Studio).
- Caption teks = koreksi ejaan stage 02 (timing dari Whisper tetap asli).
