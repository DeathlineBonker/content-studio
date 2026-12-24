# Stage 02 — Transcript

Exposure sheet modern: kata exact dengan timing dari audio actual.

Reads: `01_voice/voice.mp3` (actual), `01_voice/script.md` (pembanding).
Makes: `node scripts/studio.mjs transcribe <slug> [lang] [model]`
(GitHub Actions, Whisper) → `02_transcript/words.json` (tiap kata
start/end exact), `captions.json`, `transcript.md` yang dibaca person.
Checks: person membaca transcript dan mengoreksi nama/angka/istilah.
Bila transcript dan script tidak sepakat, flag disagreement-nya di
`02_transcript/check.md` — jangan diam-diam memilih salah satu.
Koreksi kata dicatat; timing tidak dikarang. Caption bersih dari
salah dengar yang sudah dikoreksi person.
