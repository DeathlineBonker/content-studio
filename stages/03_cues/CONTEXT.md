# Stage 03_cues

## Reads
- `01_voice/brief.md`.
- `02_transcript/transcript.md`.
- `_shared/visual-system.md`, `_shared/sound.md`.
- Daftar aset yang tersedia (`_shared/`, `_shared/licenses.md`).

Don't read: raw `words.json` untuk menulis storyboard, kecuali memeriksa
timing exact yang sudah ditandai.

## Makes
- `videos/<slug>/03_cues/cues.md` (sumber untuk manusia).
- `videos/<slug>/03_cues/cues.json` (data timing terstruktur untuk scene).

## Aturan
- Satu cue per perubahan visual.
- Top-level cue = section; sub-cue = beat di dalam section.
- Setiap cue mengutip 3–6 kata exact dari transcript sebagai anchor.
- Beat baru kira-kira setiap 3–8 detik, kecuali ada alasan visual yang jelas.
- Tulis apa yang terlihat, gerakan, teks layar, aset/ikon/logo, transisi,
  music, dan SFX.
- Music/SFX ditulis eksplisit, mis. `music: calm-tech 0.12` dan
  `[sfx: soft-click]` pada kata pemicu.
- Benda nyata yang disebut script (file, command, page, app, produk) ditampilkan
  nyata bila asetnya tersedia dan lisensinya jelas.

## Validasi (wajib)
- Validasi setiap anchor phrase benar-benar ada di transcript. Phrase yang
  tidak ditemukan **menghentikan stage**; jangan menebak timing.
- `cues.json`: array cue; tiap item minimal `id`, `anchor`, `startMs`,
  `endMs`, `visual`, `text`, `sfx`.

## Person checks
- Baca storyboard sebelum scene dibuat.
- Setiap beat layak dilihat dan cerita dalam urutan benar.

## Stop conditions
- Anchor tidak ditemukan di transcript → berhenti, perbaiki anchor.
- Transcript belum ada/gagal → kembali ke stage 02.
