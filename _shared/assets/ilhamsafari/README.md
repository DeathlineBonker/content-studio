# Asset rule — ilhamsafari editorial kit (full-code)

Aturan mengikat sejak instruksi James 2026-12-24 22:21 +08
("buat ulang semuanya dari awal, full pakai code"):

- Semua objek visual scene adalah komponen kode SVG/React parametrik
  di `src/library/brand/ilhamsafari/objects/`. Parameter state/pose
  (curl, reach/grip, open, fold, press, panel, write, books open,
  bottle dip, sheet foldAway) mengubah geometri objek.
- Nol ilustrasi binary: tidak ada PNG/JPG/WebP/GIF ilustrasi, tidak ada
  `<image>` / `<img>` / `data:image` di scene dan komponen. Sembilan
  PNG generated asset-first (hand, arm, gate, stage, plate, books,
  ink-bottle, generic-sheet) sudah dihapus; pose raster terkunci
  adalah akar komponen tidak akurat.
- Binary visual hanya boleh: logo resmi, foto nyata, screen nyata —
  masing-masing dengan provenance + lisensi/hak pakai tercatat di
  `_shared/licenses.md` sebelum dipakai. Saat ini tidak ada satu pun.
  Plat IS adalah komponen kode `EmbossPlate`, bukan gambar.
- PNG yang boleh ada hanya output QC generated GitHub Actions
  (contact sheet, stills, gallery/component sheet). File QC tidak
  pernah diimpor scene.
- Tekstur/depth dari kode: gradient tonal, serat kertas deterministik,
  shadow berlapis, bevel, grain prosedural.
