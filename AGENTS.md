# AGENTS.md — router

Satu repo produksi. AI mana pun menjalankan sistem ini dari file saja:
baca file ini, lalu `CONTEXT.md`, lalu contract stage yang aktif.
Aturan stage hanya di `stages/NN_*/CONTEXT.md`. Tidak ada aturan kedua
di skill, template, atau chat.

## Apa tinggal di mana

| Tempat | Isi |
|---|---|
| `CONTEXT.md` | Pipeline satu tabel: stage, command, output, person check |
| `stages/00_source` … `stages/05_render` | Contract tiap stage: reads / makes / checks |
| `videos/<slug>/` | Satu video; folder `00_`–`05_` adalah output stage-nya |
| `_shared/` | Desk (layar nyata), kit (yang bisa digambar), gallery, voice, sound, brand, licenses |
| `_templates/video/` | Template video baru; salin, jangan edit jadi aturan |
| `src/library/brand/ilhamsafari/` | Kit Remotion brand yang benar-benar ada |
| `src/library/` (selain brand) | Komponen generik = mekanik saja, wajib di-reskin brand |
| `scripts/studio.mjs` | Satu command surface: `status|speak|transcribe|cues|stills|render <slug>` |
| `.github/workflows/` | Wrapper tipis command yang sama; compute di GitHub Actions, satu pintu |
| `.agents/skills/remotion-*` | Skill Remotion resmi (vendored, lihat `skills-lock.json`) |

Planning, contract pengembangan, dan audit tinggal di luar repo ini.
Repo hanya sistem produksi.

## Ke mana tiap job

- Video baru: salin `_templates/video/` ke `videos/<slug>/`, mulai Stage 01.
- Lanjut video: `node scripts/studio.mjs status <slug>`, baca contract
  stage aktif, kerjakan stage itu saja.
- Revisi: mundur itu normal dan murah. Perbaiki file stage yang salah
  (brief, kata, cue, chunk voice), jalankan lagi command stage itu,
  person check lagi. Gate berikutnya tidak dibuka oleh revisi.
- Render: hanya Stage 05, hanya setelah Stage 04 pass tercatat.

## Gate tetap, isi stage bebas

- Stage terkunci berurutan: `00_source` (opsional), `01_voice`,
  `02_transcript`, `03_cues`, `04_scene`, `05_render`.
  Tidak skip, tidak reorder, tidak merge, tidak rename.
- Di dalam stage: creative freedom. Di antara stage: gate tetap.
- Tiap stage menghasilkan satu file yang dinilai person. Kirim output
  itu begitu jadi; person check eksplisit sebelum stage berikutnya.
- Status adalah file yang ada (`studio.mjs status`), bukan ingatan chat.
  `content.json` + `check.md` hanya mencatat keputusan person/gate.
- Voice actual adalah timeline. Transcript dari audio actual.
  Cues mengunci phrase/timing. Scene membaca cues.
- Benda nyata ditampilkan nyata: file, command, halaman, app yang
  disebut kata-kata ditampilkan apa adanya, dengan pointer/typing/spot.
  Metafora hanya bila earns its place, membawa ide, bukan mengganti isi.
- Jangan fake transcript, timing, caption, evidence, atau success.
  CI hijau bukan person check. Builder tidak mengklaim pass.
- Brand Ilham Safari: archival warm paper, soot ink, dried sage,
  Cormorant Garamond display, JetBrains Mono telemetry. Tolak pure
  white/black, gradient ungu/indigo, buzzword hype, template generik.
  Detail: `_shared/brand.md`, `_shared/visual-system.md`, `_shared/kit.md`.
- Tidak ada secret atau media privat/klien yang belum rilis di repo publik.
  Aset eksternal wajib tercatat di `_shared/licenses.md` sebelum dipakai.
