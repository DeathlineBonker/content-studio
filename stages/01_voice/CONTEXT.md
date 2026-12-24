# Stage 01 — Voice

Plan bersama person dulu, script kemudian. Ask before writing.

Reads: `_shared/brand.md`, `_shared/voice.md`, `_shared/desk.md`,
dan `00_source/teardown.md` bila ada.
Makes, berurutan:
1. `01_voice/brief.md` — disusun bersama person: audience, one idea,
   shape/durasi, real pages/files worth showing, metaphor only if it
   earns its place, voice, offer/CTA, must-show real screens,
   must-not-claim. Brief adalah director's notes semua stage berikutnya.
2. `01_voice/script.md` — ditulis seperti person bicara, bukan esai
   slogan. Kalimat pendek, jeda alami.
3. `01_voice/performance.txt` — teks persis yang diucapkan TTS bila
   voice digenerate; atau voice rekaman person sebagai `voice.mp3/wav`.
4. `node scripts/studio.mjs speak <slug>` (GitHub Actions) →
   `01_voice/voice.mp3` + probe + checksum. Chunk/take jelek di-reroll,
   bukan mengulang semua.
Checks: person menyetujui brief sebelum script ditulis, lalu mendengar
whole take dari awal sampai akhir. Voice actual adalah timeline;
stage berikutnya tidak mengubahnya diam-diam.
