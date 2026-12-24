# Kit — yang benar-benar bisa digambar

Kit adalah akumulasi craft: cue memilih dan menggerakkan yang sudah
ada di sini, bukan memerintahkan Stage 04 mengarang dunia baru.
Semua komponen di bawah ada sebagai kode di
`src/library/brand/ilhamsafari/` dan terdaftar sebagai preview
composition di `src/Root.tsx`. Still terbukti: `_shared/gallery/`.
Komponen generik di `src/library/` selain brand adalah mekanik saja
dan wajib di-reskin ke kit ini sebelum tampil di video final.

## Cast (abstrak, bukan likeness orang)
- `characters/OrchestratorCharacter`, `BuilderCharacter`,
  `ReviewerCharacter` (+ `poses.ts`, `gestures.ts`) — figur operator
  yang menunjuk, membangun, memeriksa.
- `avatars/JamesAvatar`, `NanaAvatar`, `OperatorAvatar`
  (+ `expressions.ts`, `poses.ts`) — avatar abstrak. Bukan wajah
  James/Nana; jangan klaim likeness.

## Rooms / backgrounds
- `backgrounds/ArchivalPaper` — ruang utama: meja kertas arsip.
- `backgrounds/LinenPlate`, `EditorialMargin`, `HairlineGrid` —
  varian permukaan editorial.
- `backgrounds/DarkRoom` — ruang gelap untuk kontras mesin/terminal.
- `layouts/ArchivalPlate`, `EditorialSplit`, `MarginLayout`,
  `StackedSheets`, `DarkInsetPlate` — tata letak plat di ruang itu.

## Props / objects
- `objects/FolderObject`, `RepositoryObject`, `VoiceFileObject`,
  `TerminalObject`, `BrowserObject`, `PhoneObject`, `QuestObject`,
  `SystemMapObject`.
- `objects/BrandObjects.tsx` (import langsung dari file ini, belum
  di-re-export `objects/index.ts`): `Waveform`, `TranscriptLines`,
  `CueCard`, `GateRow`, `OperatorArrow`, `SceneFrame`, `FinalPlate`,
  `CaptionChunk`.
- Dunia meja kertas hidup (Stage04 v2, render `<g>` SVG, gallery
  `_shared/gallery/kit-*.png`, preview composition `BrandKitGallery`):
  `objects/LivingDesk` (meja kertas bertekstur, panel terangkat, ruang
  mesin + lampu sage), `objects/HumanHand` (tangan editorial stylized,
  bukan likeness; curl + pensil), `objects/MachineArm` (lengan kuningan
  bawah meja; reach/grip/lamp), `objects/InkThread` (gelombang → benang
  tinta menulis transcript), `objects/FoldStage` (kertas bertinta melipat
  jadi panggung mini berlapis), `objects/BrassGate` (gerbang kuningan +
  lampu pemeriksaan sage; + `GateNotch` takik kecil di garis arah),
  `objects/EmbossPlate` (plat IS emboss fisik, satu per scene; press),
  `objects/DeskBooks` (tumpukan buku editorial; open),
  `objects/InkBottle` (botol tinta kaca soot; level/dip),
  `objects/GenericSheet` (lembaran template generik antagonis;
  foldAway/gloss). Total 10 komponen dunia meja kertas, semua kode
  parametrik SVG/React, nol ilustrasi binary; bukti state 0/0,5/1 di
  `_shared/gallery/component-sheet.png` (composition
  `BrandComponentSheet`).
- `diagrams/FolderTree`, `FiveStagePipeline`, `WorkflowMap`,
  `SystemArchitecture`, `BeforeAfter`.
- `primitives/PaperSurface`, `Hairline`, `SageBadge`, `Eyebrow`,
  `Monogram` (IS), `Wordmark`.

## Looks
- `typography/DisplayTitle`, `ChapterTitle`, `KineticTitle`,
  `LowerThird`, `Quote`.
- `captions/EditorialCaption`, `WordHighlightCaption`, `ShortsCaption`.
- `scenes/HookScene`, `ProblemScene`, `ExplanationScene`, `DemoScene`,
  `ProcessScene`, `ProofScene`, `RecapScene`, `EndScene`, `ShortsScene`
  — template scene brand; scene video tetap one function per section cue.
- Token: `tokens/colors.ts`, `fonts.ts`, `typography.ts`, `motion.ts`,
  `spacing.ts`, `radius.ts`, `shadows.ts`, `safe-areas.ts`.
- Preview pembuktian: `previews/Brand*Preview.tsx` (foundation,
  backgrounds, typography, captions, characters, objects,
  diagrams/layouts, scenes).

## Belum ada (jujur, jangan digambar seolah ada)
- File binary logo/font brand di repo: belum ada. Monogram/wordmark
  adalah komponen kode; font stack bernama Cormorant Garamond /
  Times New Roman / JetBrains Mono dengan fallback, file font belum
  dimuat dari repo.
- Cast likeness James/Nana, ruangan selain di atas, props selain di
  atas: belum ada. Tangan di kit adalah stylized editorial, bukan likeness.
- Music dan SFX asset: belum ada file-nya (lihat `_shared/sound.md`).
- Screenshot layar nyata tersimpan: belum ada (lihat `_shared/desk.md`).

## Full-code rule (mengikat)

Nol ilustrasi binary. Semua objek visual adalah komponen kode
parametrik di atas; binary hanya logo resmi/foto/screen nyata
berprovenance di `_shared/licenses.md` (saat ini nol). Aturan lengkap:
`_shared/assets/ilhamsafari/README.md`.
