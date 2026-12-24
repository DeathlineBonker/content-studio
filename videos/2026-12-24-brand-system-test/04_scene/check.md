# Stage 04 check — Scene full-code redo: Warm Paper Calm, Machine Underneath

- Contract: stage04-full-code-redo-contract (James reply contract +
  "eksekusi semua stage tersisa satu per satu" 2026-12-24 22:24 +08;
  Stage04 dulu, Stage05 dilarang sampai James pass Stage04 redo).
- Asal redo: scene sebelumnya memakai 9 PNG ilustrasi generated
  (asset-first); pose raster terkunci = komponen tidak akurat.
  James menolak arah itu 2026-12-24 22:21 +08. Pass Stage04 lama +
  render run 51601581604 superseded, bukan bukti, tidak dipublish.
- Scene: satu fungsi kontinu `Scene.tsx` membaca `03_cues/cues.json`
  (7 beat, 0–29,28 dtk) + `02_transcript/captions.json` (koreksi
  AI/cues). Objek yang sama hidup lintas beat: meja, tangan (skala
  tetap), garis sage, mesin, tinta, kertas/panggung, gerbang, SATU
  plat IS. Kamera kontinu, bukan cut slide. Tidak ada headline.
- Komponen kit kode (10): LivingDesk, HumanHand, MachineArm,
  InkThread (+DirectionLine), FoldStage, BrassGate (+GateNotch),
  EmbossPlate, DeskBooks (baru), InkBottle (baru), GenericSheet
  (baru). Terdaftar `_shared/kit.md` + `objects/index.ts`.
- Nol ilustrasi binary: 9 PNG + `_shared/gallery/asset-sheet.png`
  dihapus; grep scene+komponen nol import gambar / `<image>` /
  `data:image`. PNG hanya output QC Actions (contact sheet, stills,
  gallery/component sheet).
- Component sheet state 0/0,5/1 via Actions
  (`_shared/gallery/component-sheet.png`) membuktikan parameter
  mengubah geometri. Preview scene via Actions: still midpoint
  7 beat + transisi, contact sheet berlabel (label QC hanya di
  contact sheet, tidak di scene).
- Budget preview batch ini: maks 4 Actions preview; checkpoint
  contact/component sheet ditunjukkan ke James tiap iterasi sebelum
  iterasi berikutnya. Defect sama gagal 2x = stop akui limit.
- Jujur belum ada: file font/logo binary di repo (stack Cormorant
  Garamond / Times New Roman / JetBrains Mono + fallback, tidak
  diklaim ter-load); music none; SFX cue = intent timing, asset
  belum ada, tidak dikarang.
- Builder TIDAK mengklaim pass. Verifier terpisah + person check
  James menentukan. Stage05 render forbidden, tidak disentuh/
  didispatch.
