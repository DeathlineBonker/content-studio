# Stage 02_transcript

## Reads
- `01_voice/script.md`.
- File voice final (`01_voice/voice.wav` / `voice.mp3`).

## Makes
- `videos/<slug>/02_transcript/words.json` (raw Whisper, bila CLI versi terpasang
  mendukung flag raw — periksa `npx remotion whisper transcribe --help` dulu;
  jangan mengarang flag).
- `videos/<slug>/02_transcript/captions.json`
- `videos/<slug>/02_transcript/transcript.md`

## Command dasar

GitHub Actions (CPU, jalur resmi untuk VO baru): jalankan workflow
`Transcribe` dengan `slug`, `language=id`, `model=small`. Artifact berisi
`captions.json`, `words.json`, dan `transcript.md` untuk person check.

Lokal GPU:
```powershell
npx remotion whisper transcribe videos/<slug>/01_voice/voice.wav --model small --language id --output videos/<slug>/02_transcript/captions.json
```
- Voice Indonesia → `--language id`. Voice Inggris → `--language en` dan model
  yang sesuai; jangan download model baru tanpa alasan yang dicatat.

## Aturan
- `transcript.md` = versi manusiawi bertimestamp untuk dibaca dan dikoreksi
  namanya.
- Jangan mengubah timing di `words.json` secara manual.
- Bandingkan transcript dengan script; tandai nama, angka, istilah, dan kata
  yang hilang/berbeda.

## Person checks
- Nama/ejaan benar.
- Tidak ada catatan "listen" tersisa.
- Timing masuk akal.

## Stop conditions
- WebGPU/GPU lokal tidak tersedia → gunakan workflow Actions Whisper.cpp CPU
  yang sudah disetujui. Bila keduanya gagal, laporkan error exact dan jangan
  mengganti diam-diam ke layanan transcription berbayar.
- Voice berubah → jalankan ulang stage ini.
