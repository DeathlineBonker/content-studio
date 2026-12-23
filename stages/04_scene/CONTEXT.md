# Stage 04_scene

## Reads
- `03_cues/cues.md`, `03_cues/cues.json`.
- `02_transcript/captions.json`.
- `_shared/visual-system.md`.
- Aset terpilih (dari `_shared/`, disalin ke `public/`).
- Remotion Agent Skills (`.agents/skills/`) — wajib sebelum menulis composition.

## Makes
- `videos/<slug>/04_scene/Scene.tsx`
- Salinan aset yang dipakai di `public/videos/<slug>/` (dengan `Copy-Item`).
- Stills + contact sheet di `videos/<slug>/05_render/sheets/`.

## Aturan
- Daftarkan composition di `src/Root.tsx` dengan ID stabil dan jelas.
- Gunakan API Remotion resmi sesuai skill: frame-based animation, `Sequence`,
  `AbsoluteFill`, `Img`, `Audio` dari `@remotion/media`, transitions, captions,
  `staticFile()`. Jangan pakai CSS animation yang tidak seekable/deterministik.
- Timing scene berasal dari cues/transcript, bukan tebakan durasi.
- Voice, music, SFX = track terpisah; music tidak menutupi voice.
- Font lokal dari `_shared/fonts` → salin ke `public/_shared/fonts`, muat dengan
  cara resmi Remotion/FontFace + `delayRender` sesuai skill. Jangan andalkan
  font sistem yang tidak tercatat.
- Logo/gambar: `Img` Remotion. Ikon UI: `lucide-react`.
- Render still pada awal/tengah setiap section; buat contact sheet dengan
  FFmpeg tile. Periksa overlap, teks terpotong, kontras, safe area, logo,
  ikon, font, caption.

## Person checks
- Tonton scene di Remotion Studio bersama voice dari awal sampai akhir.
- Timing notes kembali ke `cues.md`, bukan dihack diam-diam di scene.
- Gate belum lulus bila: teks terpotong, elemen overlap, aset hilang, font
  fallback tidak tercatat, atau beat tidak sinkron dengan kata.

## Stop conditions
- Aset tidak berlisensi jelas → jangan dipakai, kembalikan ke stage 03/asset.
- Scene mengarang API Remotion → perbaiki mengikuti skill, bukan menebak.
