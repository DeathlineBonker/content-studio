# Transcript — Pilot ICM

> Sumber: Whisper lokal, model `small`, `--language id` (hasil di
> `words.json`/`captions.json`). Baris "raw" adalah apa adanya keluaran
> Whisper — **jangan diedit agar terlihat sempurna**. Baris "diperbaiki"
> adalah koreksi ejaan untuk tampilan/scene, berdasarkan perbandingan dengan
> `01_voice/script.md`. Timing (ms) dari Whisper, tidak diubah manual.

## Per-kata (timing dari Whisper)

| Mulai (ms) | Akhir (ms) | Raw Whisper | Diperbaiki |
|---|---|---|---|
| 340 | 1540 | Satu folder | Satu folder |
| 2000 | 3340 | Lima stage | Lima stage |
| 3700 | 5640 | Voice Menentuk & Timing | Voice menentukan timing |
| 6060 | 8200 | Transcript Men Gun Psykata | Transcript mengunci kata |
| 8580 | 10740 | Qz Menjadi Storyboard | Cues menjadi storyboard |
| 11140 | 13300 | Scene Daiboat Dengen Remotion | Scene dibuat dengan Remotion |
| 13680 | 15360 | Render Selisei Di Computer Local | Render selesai di komputer lokal |

## Catatan koreksi

- "Menentuk &" → "menentukan" (salah dengar TTS oleh Whisper).
- "Men Gun Psykata" → "mengunci kata".
- "Qz" → "Cues".
- "Daiboat Dengen" → "dibuat dengan".
- "Selisei" → "selesai"; "Computer Local" → "komputer lokal".

## Status

- Whisper berhasil di GPU Intel UHD 620 (WebGPU) — tidak ada stop condition.
- Akurasi teks rendah karena voice TTS sintetis (Windows Speech); timing tetap
  valid dan sesuai script. Ini pilot verifikasi pipeline, bukan konten.
