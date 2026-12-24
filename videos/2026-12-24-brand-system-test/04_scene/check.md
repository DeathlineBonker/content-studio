# Stage 04 check — Scene v2: Warm Paper Calm, Machine Underneath

- Contract: stage04-scene-contract-v2 (James "eksekusi", Stage03 pass tercatat)
- Scene: satu fungsi kontinu `Scene.tsx` membaca `03_cues/cues.json` (7 beat,
  0–29,28 dtk) + `02_transcript/captions.json` (koreksi AI/cues). Beat =
  section fungsi per cue id; meja/tangan/garis/mesin/tinta/panggung/gerbang/
  plat yang sama hidup lintas beat; plat IS hanya satu. Kamera bergerak
  kontinu, bukan cut slide. Tidak ada headline; caption bukan headline.
- Komponen brand baru: LivingDesk, HumanHand, MachineArm, InkThread,
  FoldStage, BrassGate, EmbossPlate — terdaftar `_shared/kit.md`, gallery
  still `_shared/gallery/kit-*.png` dari GitHub Actions.
- Konflik dicatat: brief lama `01_voice/brief.md` (must-show file nyata/tur
  file) SUPERSEDED oleh cues kreatif yang dipass James; scene mengikuti cues.
  Brief tidak diedit di batch ini.
- Jujur belum ada: file font/logo binary di repo (stack Cormorant Garamond /
  Times New Roman / JetBrains Mono + fallback, tidak diklaim ter-load);
  music none; SFX cue = intent timing, asset belum ada, tidak dikarang.
- Preview: GitHub Actions scene-preview — still midpoint 7 beat + still
  transisi antar beat, contact sheet berlabel beat/waktu.
- Builder TIDAK mengklaim pass. Verifier terpisah + person check James
  menentukan. Stage05 render forbidden, tidak disentuh/didispatch.

- Repair loop lanjutan atas instruksi James 2026-12-24 21:14 +08 (jangan hentikan loop Stage04, refine sampai verifier A1–A7 pass): skala tangan konsisten, arm bangun hanya di beat system.machine, template generik dikecilkan/desaturasi, caption hold antar-gap, panggung melipat ke plat IS yang sama, benang tinta dipertebal, opening dipadatkan. Stage05 tetap forbidden.

- Pivot asset-first atas koreksi James 2026-12-24 21:59 +08: objek kompleks dibuat sebagai asset ilustrasi reusable dulu (`_shared/assets/ilhamsafari/`, gallery `_shared/gallery/asset-sheet.png`), diverifikasi, baru scene merakit/menganimasikan. Code-drawn clipart tangan/arm/gate/stage/plate diganti asset.

## Person check Stage04 — pass untuk membuka Stage05

- James: "lanjut stage 5 sekarang" 2026-12-24 22:03 +08, setelah melihat
  contact sheet Stage04.
- Dicatat sebagai person-check pass Stage04 untuk membuka Stage05 render.
- Caveat tetap: verifier internal sebelumnya memberi Fail untuk kontinuitas
  objek dan caption. Pass ini tidak menghapus caveat itu; hasil render apa
  adanya dinilai James di final person check.
- Label pojok kiri atas contact sheet adalah label QC preview, bukan elemen
  scene; QC render wajib membuktikan label itu tidak muncul di MP4.
- Stage05 render contract dieksekusi atas reply contract + kata persis
  "eksekusi" dari James 2026-12-24 22:07 +08.
