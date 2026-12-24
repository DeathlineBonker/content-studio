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
  lampu pemeriksaan sage), `objects/EmbossPlate` (plat IS emboss fisik,
  satu per scene).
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

## Illustrated assets (asset-first)

Complex objects live in `_shared/assets/ilhamsafari/` (hand-pencil, hand-open, machine-arm, brass-gate, paper-stage, is-plate, books, ink-bottle, generic-sheet), verified in `_shared/gallery/asset-sheet.png`. Scene code assembles/animates assets; it does not draw complex objects as clipart. Inventory: `_shared/assets/ilhamsafari/README.md`.
