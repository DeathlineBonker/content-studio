# Desk — layar nyata yang boleh ditampilkan apa adanya

Aturan Stage 03: benda yang disebut kata-kata dan benar-benar ada
ditampilkan nyata, bukan diganti metafora. Cue menyebut screen dari
daftar ini plus aksi pointer/typing/spot pada kata tertentu.
Capture baru dicatat tanggalnya di cue/check; isi layar tidak diedit
jadi klaim yang tidak ada.

| Screen nyata | Isi yang boleh ditampilkan | Cara capture |
|---|---|---|
| Folder video `videos/<slug>/` | Tree stage `00_`–`05_`, nama file output tiap stage | Render teks tree dari repo apa adanya di scene (Remotion), spot bergerak antar folder |
| `01_voice/brief.md`, `script.md`, `performance.txt` | Baris brief/script persis | Teks file asli di plat kertas, typing per baris, spot pada kata yang diucapkan |
| `01_voice/voice.mp3` | Nama file, durasi, checksum dari `voice.md`/`voice.sha256`, waveform dari audio actual | Waveform dihitung dari file actual saat scene dibangun; jangan gambar gelombang karangan |
| `02_transcript/transcript.md`, `words.json`, `captions.json` | Baris transcript dan timing kata persis, termasuk koreksi person | Teks asli, highlight kata mengikuti timing |
| `03_cues/cues.md`, `cues.json` | Heading cue, quote, visual sentence, timing generated | Teks asli; pointer menunjuk beat yang sedang dibicarakan |
| `content.json`, `check.md` tiap stage | State gate dan person check yang tercatat | Teks asli; spot hanya pada field yang benar-benar tercatat |
| `AGENTS.md`, `CONTEXT.md`, `stages/*/CONTEXT.md` | Router, tabel pipeline, contract stage | Teks asli, crop pada baris yang dibicarakan |
| Terminal command studio | `node scripts/studio.mjs status|cues|stills|render <slug>` dan output aslinya | Typing command persis; output dari run nyata, bukan karangan |
| GitHub repo `DeathlineBonker/content-studio` | Tree, file, commit, workflow run yang benar-benar ada | Screenshot operator bertanggal, atau teks path/URL asli di plat; jangan tampilkan state yang belum terjadi |
| GitHub Actions run | Nama workflow, status, artifact yang benar-benar dihasilkan | Screenshot operator bertanggal setelah run selesai |
| Remotion Studio / preview composition | Composition brand preview yang terdaftar di `src/Root.tsx` | Still dari `studio.mjs stills` di GitHub Actions |
| ilhamsafari.com (production) | Halaman publik apa adanya | Screenshot operator bertanggal; harga Premium/VIP dan angka member yang belum dikonfirmasi James tidak ditampilkan sebagai klaim |

Belum ada di repo: screenshot editor, screenshot dashboard, rekaman
layar mentah. Screen seperti itu hanya masuk daftar ini setelah
capture nyata + tanggal + izin pemilik layar dicatat.
