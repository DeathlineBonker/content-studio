# Voice

- Bahasa default konten: Indonesia. Script mengikuti bahasa brief;
  sample test boleh English bila brief menyatakannya.
- Script ditulis seperti person bicara, bukan esai slogan: kalimat
  pendek, jeda alami, satu ide per napas.
- Pace santai dan jelas; jangan buru-buru mengejar durasi.
- Voice person: rekaman James/Nana apa adanya sebagai
  `01_voice/voice.mp3` atau `voice.wav` (mono cukup).
- Voice generate: `studio.mjs speak` di GitHub Actions memakai
  edge-tts dari `01_voice/performance.txt`. Voice/rate/pitch yang
  dipakai dicatat di `01_voice/voice.md` bersama durasi dan checksum.
  Layanan TTS berbayar lain tidak dipakai tanpa contract baru.
- Take/chunk jelek di-reroll per chunk; whole take tetap didengar
  person dari awal sampai akhir sebelum Stage 02.
- Voice actual adalah timeline. Mengganti voice berarti mundur ke
  Stage 01 dan mengulang transcript/cues, bukan menggeser timing diam-diam.
