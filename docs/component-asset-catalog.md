# Component and Asset Catalog

## Components siap pakai

| Component | File | Fungsi | QC |
|---|---|---|---|
| `TitleCard` | `src/components/index.tsx` | Judul dan subtitle | Typecheck + pilot regression |
| `StageCard` | `src/components/index.tsx` | Kartu stage dengan Lucide icon | Typecheck + pilot regression |
| `CaptionBar` | `src/components/index.tsx` | Caption bawah safe area | Typecheck |
| `Callout` | `src/components/index.tsx` | Penjelasan/penekanan | Typecheck |
| `ProgressSteps` | `src/components/index.tsx` | Indikator langkah | Typecheck |
| `fadeIn`, `riseIn`, `fadeOut` | `src/effects/index.ts` | Motion deterministik | Typecheck |

## Asset

| Kategori | Status | Keputusan |
|---|---|---|
| Icons | Lucide React terinstall | Siap pakai, lisensi tercatat |
| Fonts | Belum ada file | System font stack dicatat di theme; font brand menunggu James |
| Logo | Belum ada file | Menunggu file resmi James |
| Images | Belum ada file | Tambah per video dengan lisensi |
| Music | Belum ada file | Menunggu aset berlisensi jelas |
| SFX | Belum ada file | Menunggu aset berlisensi jelas |

Folder kosong bukan bukti asset tersedia. Jangan memakai asset eksternal sebelum
sumber dan lisensinya dicatat di `_shared/licenses.md`.
