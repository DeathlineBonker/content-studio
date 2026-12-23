# Cues — Pilot ICM

Storyboard untuk proof-of-pipeline. Anchor divalidasi terhadap
`02_transcript/transcript.md` (versi diperbaiki); timing dari Whisper
(`captions.json`) — tidak ada tebakan durasi.

- music: `none` (belum ada file music berlisensi jelas — dilarang mengunduh).
- sfx: `none` (belum ada file SFX lokal berlisensi jelas).
- Struktur track music/SFX tetap siap di scene (satu track per cue).

## Section: title
- Cue: judul + sub-judul
  - anchor: "Satu folder. Lima stage."
  - start–end: 340–3340 ms
  - visual: background gelap bersih; "ICM Motion Studio" muncul di tengah
    (fade/slide halus), subtitle "Satu folder. Lima stage." di bawahnya.
  - teks layar: ICM Motion Studio / Satu folder. Lima stage.
  - aset/ikon/logo: tidak ada (belum ada brand).
  - transisi: fade in 0–500 ms; fade out 3340–3700 ms.
  - music: none · sfx: none

## Section: voice
- Cue: kartu 01 Voice
  - anchor: "Voice menentukan timing"
  - start–end: 3700–5640 ms
  - visual: kartu 01 Voice (ikon Mic) slide-up masuk dari bawah, tetap
    terlihat sampai akhir. Caption baris "Voice menentukan timing."
  - teks layar: 01 · Voice
  - aset/ikon: Lucide `Mic`.
  - transisi: slide-up + fade 0,4 s (bezier).
  - music: none · sfx: none

## Section: transcript
- Cue: kartu 02 Transcript
  - anchor: "Transcript mengunci kata"
  - start–end: 6060–8200 ms
  - visual: kartu 02 Transcript (ikon Captions) muncul di samping kartu 01.
  - teks layar: 02 · Transcript
  - aset/ikon: Lucide `Captions`.
  - music: none · sfx: none

## Section: cues
- Cue: kartu 03 Cues
  - anchor: "Cues menjadi storyboard"
  - start–end: 8580–10740 ms
  - visual: kartu 03 Cues (ikon ListChecks) muncul.
  - teks layar: 03 · Cues
  - aset/ikon: Lucide `ListChecks`.
  - music: none · sfx: none

## Section: scene
- Cue: kartu 04 Scene
  - anchor: "Scene dibuat dengan Remotion"
  - start–end: 11140–13300 ms
  - visual: kartu 04 Scene (ikon Clapperboard) muncul.
  - teks layar: 04 · Scene
  - aset/ikon: Lucide `Clapperboard`.
  - music: none · sfx: none

## Section: render
- Cue: kartu 05 Render
  - anchor: "Render selesai di komputer lokal"
  - start–end: 13680–15360 ms
  - visual: kartu 05 Render (ikon MonitorPlay) muncul; semua 5 kartu
    terlihat sampai akhir.
  - teks layar: 05 · Render
  - aset/ikon: Lucide `MonitorPlay`.
  - music: none · sfx: none

## Caption

Caption per beat = baris script yang sudah diperbaiki (lihat
`02_transcript/transcript.md`), timing-nya dari `captions.json`. Teks
caption adalah hasil koreksi stage 02 — timing tetap milik Whisper.
