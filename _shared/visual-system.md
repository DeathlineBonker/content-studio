# Visual System

## Rasio aspek
- 16:9 (1920x1080) untuk desktop/YouTube.
- 9:16 (1080x1920) untuk phone (Reels/Shorts) bila diperlukan.

## Safe area
- Teks dan elemen penting minimal 5% margin dari tepi frame.
- Caption: 8–10% dari bawah.

## Tipografi
- Font: pakai font berlisensi yang tercatat di `_shared/fonts` +
  `_shared/licenses.md`. Sebelum itu ada, pakai system font stack yang
  dicatat di scene.
- Kontras tinggi terhadap background. Jangan teks kecil di atas noise.

## Motion
- Deterministik frame-based (Remotion), seekable di Studio.
- Satu aksi per beat; hindari gerakan yang bersaing.
- Easing konsisten; enter/exit jelas.

## Caption
- Mudah dibaca, maksimal ~2 baris per beat.
- Teks terpotong = gate gagal. Selalu cek contact sheet.
