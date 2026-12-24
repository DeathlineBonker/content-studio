# Content Studio

Content engine ICM + Remotion untuk Ilham Safari: voice-first, satu
stage satu file, person check di tiap gate, benda nyata ditampilkan
nyata, kit brand dipakai ulang. Adaptasi kita dari fundamental ICM:
Remotion menggantikan scene kit browser, GitHub Actions menggantikan
compute lokal, brand Ilham Safari menggantikan cast contoh.

## Jalankan

1. Baca `AGENTS.md` (router) dan `CONTEXT.md` (pipeline satu tabel).
2. Video baru: salin `_templates/video/` ke `videos/<slug>/`.
3. Kerjakan stage berurutan; contract-nya di `stages/NN_*/CONTEXT.md`.
4. Command: `node scripts/studio.mjs status|speak|transcribe|cues|stills|render <slug>`.
   Compute berat (voice, Whisper, stills, render) berjalan di GitHub
   Actions lewat workflow wrapper command yang sama.
5. Berhenti di person check tiap stage. Render hanya setelah Stage 04
   pass tercatat.

## Fork

Fork repo, ganti `_shared/brand.md`, `_shared/kit.md`, `_shared/desk.md`,
`_shared/voice.md`, dan kit di `src/library/brand/` dengan brand sendiri.
Struktur stage, command, dan gate tetap sama.
