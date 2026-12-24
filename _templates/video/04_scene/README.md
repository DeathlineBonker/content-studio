# Scene

Dibuat hanya setelah Stage 03 pass tercatat. Contract:
`stages/04_scene/CONTEXT.md`.

- One function per section cue, dari kit `_shared/kit.md`.
- Real screens dari file nyata (`_shared/desk.md`), bukan gambar karangan.
- Daftarkan composition di `src/Root.tsx` dengan ID stabil.
- `node scripts/studio.mjs stills <slug> <composition>` (GitHub Actions)
  menghasilkan still tiap beat + `contact-sheet.png`.
- AI memperbaiki overlap/cut-off/caption dulu; person menonton scene
  dengan voice. Timing notes kembali ke `03_cues/cues.md`.
