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

## Repair iteration 2 (checkpoint1 verifier defects)

James: lanjut semua iterasi sampai render (2026-12-24), tanpa menunggu
checkpoint; budget preview total maks 4, checkpoint1 memakai 1.
Perbaikan iteration 2: CI unused `sClosing` kini dipakai glide plat;
kit.md mendaftarkan DeskBooks/InkBottle/GenericSheet (10 komponen);
component sheet layout 2x5 ter-clip per sel, skala lebih besar, label
0/0,5/1, delta parameter diperkuat (press plat, open buku, dip botol,
curl tangan, grip arm); caption opacity penuh selalu, teks transcript
in-scene dihapus (goresan tinta tanpa huruf, tidak menduplikasi
caption, tidak ditusuk garis sage); garis sage memudar saat kertas
melipat jadi panggung; MachineArm lebih besar/tebal, grip = gaya
menutup menjepit blok takik, hanya bangun di beat system.machine lalu
mundur; pensil tangan dipanjangkan di depan jari dengan ujung grafit
titik kontak tetap, track tangan dihitung dari target kontak (plat,
garis, takik, tinta, sayap panggung, tepi lembaran generik), skala
tangan tetap 0,58; gerbang terbuka jelas sebelum midpoint beat gate;
lembaran generik melipat terlihat, tangan hanya di tepi kiri; plat IS
ukuran tetap 196 di semua beat, jalur busur margin -> lantai panggung
-> closing. Builder tetap TIDAK mengklaim pass; verifier + person
check James.
