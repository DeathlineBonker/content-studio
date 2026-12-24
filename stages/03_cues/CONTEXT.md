# Stage 03 — Cues

Storyboard teks. Memperbaiki beat di file teks jauh lebih murah
daripada memperbaikinya di scene jadi.

Reads: `02_transcript/transcript.md`, `01_voice/brief.md`,
`_shared/desk.md`, `_shared/kit.md`, `_shared/gallery/`.
Don't read: `02_transcript/words.json` manual — command yang membaca.
Makes: `03_cues/cues.md`, satu cue per perubahan gambar:
- Heading `## id "quote"` — quote 3–6 kata persis dari transcript;
  cue mulai pada kata pertama quote. Sub-cue `## id.sub "quote"`.
- Beat baru tiap 3–8 detik. Satu kalimat visual: apa di layar dan
  karakter melakukan apa, dalam satu ruang yang kontinu.
- Benda nyata ditampilkan nyata: file/command/halaman/app yang
  disebut kata-kata ditampilkan apa adanya; sebut screen-nya dan apa
  yang pointer, typing, atau spot lakukan pada kata itu.
- Ruang/karakter hanya dari `_shared/kit.md`. Metafora hanya yang
  sudah disetujui di brief; jangan menambah metafora generik baru.
- Sound inline: baris `music:` sebelum cue pertama, `[sfx: ...]`
  pada heading cue.
Lalu `node scripts/studio.mjs cues <slug>` mencocokkan tiap quote ke
timing, mencetak timing table, menulis `03_cues/cues.json` generated
(jangan edit manual). Phrase tidak ketemu = run gagal.
Checks: person membaca storyboard sebelum animasi apa pun dibuat.
Stage 04 blocked sampai pass eksplisit tercatat.
