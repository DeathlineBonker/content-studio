# Stage 04 — Scene

Reads: `03_cues/cues.md` + `cues.json`, `01_voice/brief.md`,
`_shared/kit.md`, `_shared/gallery/`, caption dari Stage 02.
Makes: scene Remotion kontinu, one function per section cue, dibangun
dari kit yang ada — karakter, ruang, props, real screens dari file
nyata. Daftarkan composition di `src/Root.tsx`.
Lalu `node scripts/studio.mjs stills <slug> <composition>`
(GitHub Actions): frame tiap beat → `04_scene/contact-sheet.png`.
AI membaca contact sheet dan memperbaiki overlap/cut-off/caption
tidak sinkron dulu, sebelum person menonton.
Checks: person menonton scene dengan voice. Timing notes kembali ke
`03_cues/cues.md` (mundur murah), bukan dipaksa di render.
Stage 05 forbidden sampai pass eksplisit tercatat di `content.json`
dan `04_scene/check.md`.
