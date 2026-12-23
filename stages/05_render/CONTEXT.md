# Stage 05_render

## Reads
- Scene yang sudah lulus gate stage 04.
- Voice/music/SFX final, cues, brief.

## Makes (di `videos/<slug>/05_render/`)
- MP4 utama.
- MP4 phone 540p.
- Thumbnail PNG.
- Chapters (di `DESCRIPTION.md`).
- `DESCRIPTION.md`.

## Aturan
- Render utama: Remotion CLI lokal atau workflow Actions `Render Video`.
- Phone copy: FFmpeg dari MP4 utama.
- Actions wajib install FFmpeg/ffprobe eksplisit dan upload artifact walau
  step akhir gagal.
- Thumbnail: Remotion still atau frame terpilih yang diverifikasi.
- `DESCRIPTION.md` memuat: title options, description, chapters bertimestamp,
  sumber/lisensi aset, dan catatan klaim yang tidak boleh ditambah.

## Contoh phone copy (FFmpeg)
```powershell
ffmpeg -y -i videos/<slug>/05_render/<slug>.mp4 -vf scale=-2:540 -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart videos/<slug>/05_render/<slug>-540p.mp4
```

## Verifikasi final
- `ffprobe -hide_banner -show_format -show_streams <mp4>` pada MP4 utama dan
  phone copy: codec, resolusi, fps, durasi, audio stream, ukuran file.

## Person checks
- Tonton final.
- Pilih title dan thumbnail sendiri.

## Stop conditions / batas
- Upload/publish bukan bagian stage ini tanpa contract baru.
- Render gagal → simpan log dan artifact diagnosis, berhenti pada batch itu,
  lalu laporkan error exact sebelum perubahan berikutnya.
