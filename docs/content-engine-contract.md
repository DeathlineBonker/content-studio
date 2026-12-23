# Contract Planning — Content Engine Production-Ready

Tanggal: 2026-12-23
Repo kanonis: `DeathlineBonker/content-studio`
Status: **planning untuk persetujuan James; belum dieksekusi**

## 1. Big picture

Sistem yang dibangun bukan sekadar studio motion graphic. Targetnya adalah **content engine mingguan** yang dapat dioperasikan Muse dan tim James dari repository GitHub:

- Satu episode utama **30–60 menit per minggu**.
- Input campuran:
  - voice-over audio James sendiri;
  - screen recording;
  - raw video kamera yang perlu diedit;
  - full motion graphic;
  - hybrid: raw/screen recording + motion overlay, diagram, caption, B-roll, dan callout.
- Output:
  - long-form 16:9;
  - beberapa Shorts/Reels/TikTok 9:16 hasil repurpose;
  - thumbnail, title/description/chapter, caption/subtitle, transcript, dan publish package.
- Repository adalah tempat kerja, alat, resep, dan riwayat produksi.
- Muse/tim adalah operator.
- GitHub Actions adalah mesin preview/final render.
- Sistem harus **reliable, scalable, valid, portable, dan dapat diduplikasi tim**.

## 2. Fakta terverifikasi saat ini

- Repo `content-studio` sudah mempunyai Remotion, component/effect library awal, katalog resource, dan workflow `CI`, `Render Pilot`, `Render Video`, `Transcribe`.
- CI dan Render Pilot sudah hijau.
- Sample English dengan voice berhasil dirender GitHub Actions dan menghasilkan artifact publish package.
- Mesin render dasar portable: dependency dibangun ulang dari lockfile dan FFmpeg diinstall workflow.

## 3. Gap menuju production-ready

- Render video baru masih manual; belum ada `video.json`, deteksi folder berubah, PR preview, dan merge-to-main final render.
- Folder sample belum lengkap sebagai paket ICM 00–05.
- Scene masih berada di `src/`, belum terikat rapi ke folder episode.
- Komponen eksternal baru berupa katalog; belum dikurasi dan dipasang.
- Font, logo, image, music, dan SFX bersama masih kosong/placeholder.
- Voice generation dan transcript VO baru belum terbukti end-to-end di GitHub Actions.
- Belum ada pipeline raw video/screen recording: intake, proxy, silence/cut detection, timeline edit, audio cleanup, loudness, dan QC.
- Belum ada repurpose engine untuk memilih dan merender Shorts dari long-form.
- Belum ada strategi storage media besar dan privasi raw/unreleased content.
- Belum ada acceptance test episode nyata 30–60 menit dan uji duplikasi oleh operator lain.

## 4. Prinsip arsitektur

### 4.1 Git menyimpan resep, bukan semua bahan mentah

Git cocok untuk:

- source code, template, komponen, workflow, schema;
- brief, script, transcript yang sudah dicek, cues, timeline/edit decision;
- manifest media dan checksum;
- asset kecil yang lisensinya jelas;
- dokumentasi dan QC report.

Raw video, screen recording panjang, dan render final tidak boleh dipaksa masuk Git biasa. Batas file GitHub, ukuran repo, bandwidth, dan privasi akan menjadi bottleneck.

Keputusan storage harus dikunci di Batch 0. Opsi yang dinilai:

1. **Cloudflare R2 baru khusus content engine** — direkomendasikan untuk raw media dan publish package; repo menyimpan manifest + SHA-256.
2. Git LFS — sederhana, tetapi bandwidth/storage dan file besar mingguan cepat mahal.
3. Drive/storage lain — hanya bila akses otomatis, checksum, dan signed URL dapat dijamin.

Tidak ada resource Cloudflare yang dibuat/disentuh sebelum Batch 0 disetujui. Bila R2 dipilih, hanya bucket baru khusus proyek ini yang dibuat; project Cloudflare lama tidak disentuh.

### 4.2 Privasi sebelum produksi nyata

Repo saat ini publik. Raw video, VO belum rilis, screen recording yang mungkin memuat data pribadi, dan materi klien tidak boleh masuk repo publik.

Batch 0 harus memilih salah satu:

- repo produksi menjadi private; atau
- engine/template publik, produksi/raw/media private; atau
- repo tetap publik hanya untuk sample/template, sedangkan episode nyata memakai storage/repo private.

Rekomendasi: **engine dapat diduplikasi, tetapi produksi nyata private**. Jangan mengorbankan privasi demi kemudahan copy.

### 4.3 FFmpeg untuk edit panjang, Remotion untuk grafis

Merender 60 menit seluruhnya sebagai frame Remotion tidak efisien dan rapuh.

Pembagian mesin:

- **FFmpeg/ffprobe**: normalize, proxy, cut/concat, crop, audio mix, loudness, caption burn-in bila perlu, transcode, QC teknis.
- **Remotion**: title, lower-third, diagram, motion graphic, caption animasi, scene full-motion, Shorts, thumbnail still.
- **Whisper.cpp**: transcript dan word timing.
- **Timeline sebagai data**: edit decision disimpan dalam JSON tervalidasi, bukan klik manual yang tidak dapat direproduksi.

### 4.4 Chunking dan paralelisasi

Episode panjang dibagi per chapter/segmen 3–7 menit:

```text
episode manifest
→ chapter jobs paralel
→ segment render + QC
→ concat final
→ loudness/caption final
→ publish package
```

Setiap chunk mempunyai input hash. Chunk yang tidak berubah tidak perlu dirender ulang. Ini membuat sistem scalable dan kegagalan dapat diulang per bagian, bukan dari nol.

### 4.5 PR adalah staging, merge adalah produksi

```text
branch episode/<slug>
→ folder episodes/<slug>/
→ PR
→ validasi + proxy/preview + contact sheet + QC report
→ review James/tim
→ merge main
→ final render long-form + Shorts
→ publish package
```

Direct commit ke `main` hanya untuk perbaikan sistem kecil yang sudah disetujui. Episode dan perubahan scene masuk lewat PR.

## 5. Struktur target repository

```text
content-studio/
├── .github/workflows/
│   ├── ci.yml
│   ├── episode-preview.yml
│   ├── episode-final.yml
│   ├── transcribe.yml
│   ├── render-short.yml
│   └── qc.yml
├── docs/
│   ├── operator-guide.md
│   ├── team-replication.md
│   ├── media-storage.md
│   ├── quality-gates.md
│   └── runbooks/
├── schemas/
│   ├── episode.schema.json
│   ├── timeline.schema.json
│   ├── cues.schema.json
│   └── shorts.schema.json
├── scripts/
│   ├── new-episode.mjs
│   ├── validate-episode.mjs
│   ├── detect-changed-episodes.mjs
│   ├── media-intake.mjs
│   ├── transcribe.mjs
│   ├── build-timeline.mjs
│   ├── render-chunks.mjs
│   ├── qc-media.mjs
│   └── package-publish.mjs
├── src/
│   ├── components/
│   ├── effects/
│   ├── templates/
│   │   ├── long-form/
│   │   ├── screen-record/
│   │   ├── talking-head/
│   │   ├── full-motion/
│   │   └── shorts/
│   └── Root.tsx
├── _shared/
│   ├── brand/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   ├── logo/
│   ├── music/
│   ├── sfx/
│   └── licenses.md
└── episodes/
    └── 2026-12-28-judul-episode/
        ├── episode.json
        ├── 00_source/
        │   ├── brief.md
        │   ├── sources.md
        │   └── media-manifest.json
        ├── 01_voice/
        │   └── script.md
        ├── 02_transcript/
        │   ├── transcript.md
        │   ├── words.json
        │   └── captions.json
        ├── 03_edit/
        │   ├── timeline.json
        │   ├── chapters.json
        │   └── cues.json
        ├── 04_scene/
        │   └── Scene.tsx
        ├── 05_shorts/
        │   └── shorts.json
        └── 06_publish/
            ├── title.md
            ├── description.md
            ├── chapters.md
            └── thumbnail-brief.md
```

Catatan: folder lama `videos/` tidak dihapus sembarangan. Migrasi ke `episodes/` dilakukan dalam batch tersendiri dengan kompatibilitas pilot/sample.

## 6. Manifest episode

`episode.json` adalah kontrak mesin. Contoh field wajib:

```json
{
  "schemaVersion": 1,
  "slug": "2026-12-28-judul-episode",
  "type": "hybrid",
  "language": "id",
  "status": "preview",
  "longForm": {
    "width": 1920,
    "height": 1080,
    "fps": 30,
    "targetMinutes": 45
  },
  "inputs": [
    {
      "id": "screen-main",
      "kind": "screen-record",
      "uri": "r2://content-engine/episodes/.../screen-main.mp4",
      "sha256": "..."
    }
  ],
  "chapters": [],
  "shorts": [],
  "publish": {
    "platforms": ["youtube", "tiktok", "instagram"]
  }
}
```

Semua output harus dapat ditelusuri ke manifest, commit SHA, input checksum, workflow run, dan artifact/package checksum.

## 7. Batch pelaksanaan

### Batch 0 — Keputusan fondasi dan batas produksi

Tujuan: mengunci keputusan yang mahal bila diubah belakangan.

Exact actions:

- Audit ulang repo, workflow, ukuran file, lisensi, dan data publik.
- Putuskan visibilitas repo produksi.
- Putuskan storage raw/final: R2 baru, Git LFS, atau storage lain.
- Putuskan platform output dan spesifikasi long-form/Shorts.
- Putuskan batas biaya Actions/storage dan retention artifact.
- Tulis keputusan ke `docs/architecture-decisions.md`.

Out of scope:

- Membuat bucket/resource.
- Mengubah visibility repo.
- Mengupload raw media.
- Mengubah workflow.

Acceptance:

- Keputusan tertulis, risiko privasi/biaya jelas, dan James menyetujui fondasi sebelum implementasi.

Stop conditions:

- Raw/unreleased media akan masuk repo publik.
- Storage belum mempunyai akses otomatis dan checksum.
- Biaya atau batas Actions tidak dapat diperkirakan.

### Batch 1 — Episode template, schema, dan generator

Exact files:

- `schemas/episode.schema.json`
- `schemas/timeline.schema.json`
- `schemas/cues.schema.json`
- `schemas/shorts.schema.json`
- `_templates/episode/**`
- `scripts/new-episode.mjs`
- `scripts/validate-episode.mjs`
- `docs/episode-contract.md`

Exact actions:

- Generator membuat folder episode lengkap dari satu perintah.
- Validator menolak manifest tidak lengkap, slug salah, input tanpa checksum, chapter tumpang tindih, dan output tidak valid.
- Tambahkan fixture episode valid dan invalid untuk test.

Acceptance:

- Episode baru dapat dibuat tanpa copy manual.
- Fixture valid lolos; fixture invalid gagal dengan pesan yang dapat ditindaklanjuti.

### Batch 2 — PR preview dan merge final otomatis

Exact files:

- `.github/workflows/episode-preview.yml`
- `.github/workflows/episode-final.yml`
- `scripts/detect-changed-episodes.mjs`
- `.github/pull_request_template.md`
- `docs/staging-production-flow.md`

Exact actions:

- PR mendeteksi episode berubah dan menjalankan validasi/preview hanya untuk episode itu.
- Merge ke `main` menjalankan final render episode yang berubah.
- Manual dispatch tetap tersedia untuk rerun terkontrol.
- Concurrency mencegah dua final render episode sama berjalan bersamaan.
- Artifact preview berisi proxy/contact sheet/QC report; artifact final berisi publish package.

Acceptance:

- PR fixture menghasilkan preview tanpa input manual slug/composition.
- Merge fixture menghasilkan final package.
- Perubahan docs saja tidak memicu render mahal.

### Batch 3 — Media intake, normalize, dan transcript

Exact files:

- `scripts/media-intake.mjs`
- `scripts/normalize-media.mjs`
- `scripts/transcribe.mjs`
- `.github/workflows/transcribe.yml`
- `docs/media-intake.md`

Exact actions:

- Download input dari storage terpilih memakai secret GitHub Actions; secret tidak masuk repo/log.
- Verifikasi SHA-256 sebelum proses.
- ffprobe semua input; buat proxy ringan untuk review.
- Ekstrak audio 16 kHz mono untuk Whisper.
- Transcribe VO/raw/screen recording; hasilkan transcript, words, captions.
- Tandai transcript sebagai draft sampai person check selesai.

Acceptance:

- Satu VO baru dan satu raw/screen sample menghasilkan transcript artifact di Actions.
- Checksum salah membuat job gagal sebelum render.
- Tidak ada raw media privat bocor ke artifact publik/log.

### Batch 4 — Timeline edit engine untuk raw dan screen recording

Exact files:

- `scripts/build-timeline.mjs`
- `scripts/render-timeline.mjs`
- `scripts/detect-silence.mjs`
- `docs/timeline-editing.md`
- fixture timeline di `tests/fixtures/timeline/**`

Exact actions:

- Timeline JSON mendukung trim, cut, concat, crop, zoom/focus screen, overlay, B-roll, chapter, dan audio track.
- Silence/filler detection hanya memberi usulan cut; manusia menyetujui sebelum final.
- Render proxy timeline untuk review sebelum final.
- Semua keputusan edit dapat direproduksi dari timeline + input checksum.

Acceptance:

- Raw/screen sample 5–10 menit dapat dipotong, diberi overlay/caption, dan dirender proxy dari timeline.
- Mengubah satu cut hanya mengubah chunk terkait.

### Batch 5 — Brand, asset, template, dan komponen kurasi

Exact files:

- `_shared/brand/**`
- `_shared/fonts/**`
- `_shared/logo/**`
- `_shared/music/**`
- `_shared/sfx/**`
- `_shared/licenses.md`
- `src/components/**`
- `src/templates/long-form/**`
- `src/templates/screen-record/**`
- `src/templates/talking-head/**`
- `src/templates/full-motion/**`
- `src/templates/shorts/**`
- `docs/component-catalog.md`

Exact actions:

- Kunci brand token: warna, font, logo, safe area, caption style, lower-third, title, end card.
- Kurasi 12–20 komponen awal dari resource yang sudah diteliti; verifikasi lisensi per komponen/asset.
- Render still/contact sheet setiap template pada 16:9 dan 9:16.
- Tolak komponen yang lambat, tidak konsisten, atau lisensinya tidak jelas.

Acceptance:

- Empat tipe episode mempunyai template yang dapat dipakai ulang.
- Semua asset/komponen mempunyai sumber dan lisensi tercatat.
- Contact sheet lolos review visual James.

### Batch 6 — Long-form render, audio, caption, dan QC

Exact files:

- `scripts/render-chunks.mjs`
- `scripts/mix-audio.mjs`
- `scripts/qc-media.mjs`
- `.github/workflows/episode-final.yml`
- `docs/quality-gates.md`

Exact actions:

- Render chapter/segment paralel dengan cache berdasarkan input hash.
- Concat final, normalisasi loudness, cek true peak/clipping.
- Caption dari transcript yang sudah dicek; dukung burn-in dan file subtitle.
- QC otomatis: durasi, resolusi, fps, codec, audio stream, silence panjang, black/freeze frame, caption timing, checksum.
- QC report menjadi artifact dan ringkasan PR/run.

Acceptance:

- Episode uji minimal 30 menit selesai sebagai final package.
- Kegagalan satu chunk dapat diulang tanpa render ulang semua chunk.
- QC gagal menghentikan publish package, bukan sekadar memberi warning yang mudah terlewat.

### Batch 7 — Repurpose Shorts engine

Exact files:

- `scripts/select-shorts.mjs`
- `scripts/render-shorts.mjs`
- `src/templates/shorts/**`
- `docs/shorts-repurpose.md`

Exact actions:

- Usulkan kandidat Shorts dari transcript/chapter: hook, klaim kuat, demo, before/after, dan kesimpulan.
- Manusia memilih/menyetujui kandidat dan rentang waktu.
- Render 9:16 dengan crop/focus, caption besar, title hook, dan safe area platform.
- Setiap Short mempunyai manifest turunan yang menunjuk episode dan timestamp sumber.

Acceptance:

- Satu long-form menghasilkan minimal lima Shorts siap review.
- Tidak ada caption terpotong, wajah/screen penting keluar safe area, atau audio tidak sinkron.

### Batch 8 — Publish package dan metadata

Exact files:

- `scripts/package-publish.mjs`
- `_templates/publish/**`
- `docs/publish-package.md`

Exact actions:

- Paket final berisi long-form, Shorts, thumbnail, subtitle, transcript, title options, description, chapters, tags, dan QC report.
- Nama file konsisten per platform.
- Checksum manifest untuk semua output.
- Upload package ke storage terpilih; artifact Actions hanya salinan sementara.

Acceptance:

- Tim dapat mengambil satu paket dan publish tanpa mencari file tambahan.
- Semua file dalam paket cocok dengan checksum manifest.

### Batch 9 — Replikasi tim, keamanan, dan operasional

Exact files:

- `README.md`
- `docs/operator-guide.md`
- `docs/team-replication.md`
- `docs/runbooks/render-failure.md`
- `docs/runbooks/new-episode.md`
- `docs/runbooks/duplicate-system.md`
- `.github/ISSUE_TEMPLATE/**`
- `.github/pull_request_template.md`
- `CHANGELOG.md`

Exact actions:

- Dokumentasikan setup dari nol: fork/copy, secrets, storage, branch, episode pertama, PR, merge, publish.
- Definisikan peran: James sebagai approver, operator episode, reviewer visual, publisher.
- Tambahkan secret scan, dependency update policy, branch protection recommendation, dan CODEOWNERS bila repo/plan mendukung.
- Versi engine memakai tag/release agar tim tahu versi sistem yang dipakai episode.

Acceptance:

- Operator selain pembuat sistem dapat mengikuti dokumen dan menghasilkan preview episode fixture tanpa bantuan lisan.
- Tidak ada secret, raw privat, atau asset tanpa lisensi dalam template duplikasi.

### Batch 10 — Acceptance produksi nyata

Exact actions:

- Produksi satu episode nyata 30–60 menit dengan input campuran.
- Hasilkan long-form dan minimal lima Shorts melalui PR → merge → final.
- Ukur waktu operator, waktu Actions, biaya/storage, jumlah revisi, dan kegagalan.
- Duplikasi sistem ke repo/storage uji bersih dan render fixture dari nol.
- Tulis laporan acceptance dan daftar gap tersisa.

Acceptance final:

- Episode nyata dan Shorts lolos QC serta review James.
- Sistem dapat diduplikasi dari dokumentasi.
- Tidak ada langkah kritis yang hanya hidup di komputer lokal atau ingatan operator.
- Biaya dan waktu mingguan diketahui dari data nyata, bukan perkiraan.

## 8. Quality gates wajib

Tidak ada episode yang boleh disebut production-ready bila salah satu gate ini dilewati:

1. Input checksum cocok.
2. Transcript dicek manusia.
3. Timeline/cues disetujui.
4. Preview/contact sheet direview.
5. Audio tidak clipping dan loudness sesuai target platform.
6. Caption sinkron dan terbaca di safe area.
7. Tidak ada black/freeze/silence yang tidak disengaja.
8. Asset/komponen/music mempunyai lisensi tercatat.
9. Screen recording tidak membocorkan secret/data pribadi.
10. Publish package lengkap dan checksum cocok.

## 9. Risiko utama dan mitigasi

- **Repo publik membocorkan raw/unreleased content** → pisahkan produksi private sebelum episode nyata.
- **File media terlalu besar untuk Git** → storage objek + manifest/checksum.
- **Render 60 menit lambat/gagal** → FFmpeg untuk edit panjang, Remotion untuk grafis, chunk paralel dan cache.
- **Transcript salah** → person check wajib; caption final tidak dibuat dari draft mentah.
- **Komponen eksternal tidak konsisten/lisensi kabur** → kurasi kecil, contact sheet, license log.
- **Screen recording memuat secret** → review frame/contact sheet dan redaction gate sebelum PR final.
- **Biaya Actions/storage membengkak** → preview proxy, deteksi perubahan, chunk cache, retention dan budget report.
- **Sistem hanya dipahami satu operator** → template, runbook, fixture, dan uji duplikasi oleh operator lain.

## 10. Urutan rekomendasi

Jangan mulai dari mengimpor ratusan komponen. Urutan yang memberi sistem solid:

```text
Batch 0 keputusan privasi/storage
→ Batch 1 manifest/template
→ Batch 2 PR staging/merge production
→ Batch 3 intake/transcript
→ Batch 4 timeline raw/screen
→ Batch 5 brand/template/komponen
→ Batch 6 long-form/QC
→ Batch 7 Shorts
→ Batch 8 publish package
→ Batch 9 replikasi tim
→ Batch 10 episode nyata
```

Setiap batch memerlukan persetujuan James sebelum eksekusi, exact file yang disentuh, dan laporan verifikasi sebelum batch berikutnya dimulai.

## 11. Protokol experiment dan living document

Dokumen ini adalah acuan hidup. Setiap experiment wajib dicatat di
`docs/experiment-log.md` sebelum hasilnya dipakai untuk mengubah sistem.

Format minimum setiap experiment:

- ID, tanggal, operator, dan tujuan.
- Hipotesis yang diuji.
- Exact files/resources yang disentuh.
- Input, script/voice, checksum, dan asumsi.
- Workflow/run/artifact yang menjadi bukti.
- Hasil terverifikasi: berhasil, gagal, atau sebagian.
- Kegagalan exact: step, error, dan dampak.
- Keputusan: pertahankan, ubah, atau buang.
- Update kontrak berikutnya dan batch yang terpengaruh.

Aturan update:

1. Fakta hasil experiment tidak dicampur dengan rencana.
2. Kegagalan tidak dihapus; statusnya diubah menjadi `resolved` dengan bukti perbaikan.
3. Perubahan arsitektur hanya masuk kontrak setelah experiment atau keputusan James.
4. Setiap experiment mempunyai satu folder proyek dan satu ID permanen.
5. Artifact/run URL dan commit SHA dicatat agar tim dapat mengulang pemeriksaan.

### EXP-001 — Sample English 30 detik

- Folder: `videos/2026-12-23-content-engine-30s/`
- Composition: `ContentEngine30s`
- Tujuan: membuktikan folder proyek baru berisi manifest, brief, script,
  voice English, transcript, cues, scene, dan description dapat dirender
  oleh workflow GitHub Actions yang sudah ada.
- Batas: voice sintetis untuk experiment; belum menguji VO James, raw video,
  screen recording, Whisper timing, PR preview otomatis, atau Shorts.
- Status: `failed`; Render Video #2 menghasilkan artifact, tetapi review James menemukan video/caption tidak akurat terhadap voice-over. Detail root cause dicatat di `docs/experiment-log.md`.

## 12. Refinement 2026-12-23 — validitas, anti-spaghetti, dan R2 sementara

### 12.1 Verdict validitas

Kontrak ini **valid sebagai arah arsitektur**, tetapi belum valid sebagai
sistem production-ready. EXP-001 membuktikan jalur folder proyek → composition
→ GitHub Actions → artifact. Itu belum membuktikan episode panjang, raw video,
screen recording, transcript otomatis, PR staging, Shorts, storage privat,
atau duplikasi oleh tim.

Risiko spaghetti yang sudah terlihat dan harus dibereskan sebelum scale:

- `src/Root.tsx` masih didaftarkan manual untuk setiap composition.
- Sample lama menaruh scene di `src/SampleEnglish.tsx`, sedangkan pilot dan
  EXP-001 menaruh scene di folder proyek; pola harus menjadi satu.
- Nama domain belum final: `videos/` untuk sample, `episodes/` untuk target
  mingguan. Migrasi harus eksplisit, bukan dua sistem hidup berdampingan.
- Workflow masih menerima input manual dan berpotensi menampung logika bisnis
  di YAML.
- Component library masih terkumpul dalam satu `index.tsx`.
- Belum ada schema, validator, fixture test, generated registry, atau aturan
  dependency yang ditegakkan otomatis.
- `.agents/` dan `.claude/` besar serta berpotensi duplikatif; keduanya adalah
  referensi agent, bukan engine produksi, dan harus dipisahkan dari source
  aplikasi dalam peta repo.

Keputusan: **jangan menambah fitur produksi besar sebelum Batch 1
merapikan struktur dan registry**. Menambah raw/shorts di atas pola manual
akan mempercepat spaghetti.

### 12.2 Struktur kanonis target

```text
content-studio/
├── README.md                  # pintu masuk manusia
├── AGENTS.md                  # pintu masuk AI agent
├── CONTEXT.md                 # peta sistem satu halaman
├── docs/
│   ├── architecture.md
│   ├── content-engine-contract.md
│   ├── experiment-log.md
│   ├── decisions/             # ADR bernomor
│   └── runbooks/
├── schemas/                   # kontrak data, satu sumber kebenaran
├── engine/
│   ├── cli/                   # command tipis untuk operator/workflow
│   ├── domain/                # manifest, timeline, cues, shorts
│   ├── media/                 # ffprobe, normalize, audio, QC
│   ├── render/                # chunk, concat, package
│   └── storage/               # R2 adapter
├── src/
│   ├── theme/
│   ├── components/            # satu folder per komponen
│   ├── templates/             # long-form, screen, talking-head, shorts
│   └── registry.generated.ts  # dihasilkan dari manifest, jangan edit manual
├── episodes/
│   └── YYYY-MM-DD-slug/
│       ├── episode.json
│       ├── 00_source/
│       ├── 01_voice/
│       ├── 02_transcript/
│       ├── 03_edit/
│       ├── 04_scene/
│       ├── 05_shorts/
│       └── 06_publish/
├── tests/
│   ├── fixtures/
│   ├── unit/
│   └── contract/
└── .github/workflows/         # tipis: checkout, setup, panggil engine CLI
```

Aturan struktur:

1. Satu episode = satu folder; scene episode tidak tinggal di `src/`.
2. `episode.json` adalah manifest; registry composition dihasilkan otomatis.
3. Manusia dan AI mulai dari `README.md`/`AGENTS.md` → `CONTEXT.md` → stage
   contract. Tidak ada pengetahuan kritis yang hanya ada di chat.
4. Workflow YAML tidak berisi logika bisnis. YAML hanya memanggil command
   engine yang sama dengan yang dapat dijalankan operator.
5. Dependency satu arah:
   `episodes → templates → components → theme`.
   Komponen tidak mengimpor episode; engine tidak mengimpor scene episode.
6. Setiap modul mempunyai satu tanggung jawab, test/fixture, dan README lokal
   bila kontraknya tidak jelas dari nama file.
7. File generated diberi nama `*.generated.*`, tidak diedit manual, dan
   generatornya tercatat.
8. Tidak ada file `utils.ts` raksasa, `index.tsx` berisi semua komponen, atau
   script sekali pakai tanpa pemilik dan tanggal penghapusan.
9. Nama file memakai kebab-case; slug episode memakai
   `YYYY-MM-DD-kebab-case`; ID output stabil dan tidak memakai judul bebas.
10. Perubahan schema wajib menaikkan `schemaVersion` dan menyediakan migrasi
    atau penolakan yang jelas untuk manifest lama.

### 12.3 R2 sebagai storage kerja sementara

R2 dipilih sebagai **working storage privat**, bukan arsip permanen raw media
dan bukan tempat publikasi publik.

Satu bucket baru khusus proyek, misalnya `content-engine-work`, dengan prefix:

```text
raw/<episode-slug>/<input-id>/<filename>
work/<episode-slug>/<run-id>/...
preview/<episode-slug>/<pr-or-run-id>/...
publish/<episode-slug>/<output-id>/<filename>
quarantine/<episode-slug>/...
```

Aturan:

- Bucket private; tidak ada public bucket/custom domain untuk raw.
- Git menyimpan `episode.json`, object key, ukuran, SHA-256, status, dan
  retention decision; Git tidak menyimpan raw besar.
- Upload memakai multipart untuk file besar dan verifikasi checksum setelah
  upload.
- GitHub Actions membaca raw dengan credential least-privilege. Credential
  upload operator, read render, dan delete cleanup dipisah bila memungkinkan.
- Signed URL hanya untuk kebutuhan terbatas, berumur pendek, dan tidak dicatat
  di log/PR.
- `work/` dan `preview/` bersifat sementara dan boleh dihapus lebih cepat.
- `publish/` dipertahankan sampai paket terverifikasi terunduh/terpublish dan
  masa tenggang selesai.

### 12.4 Penghapusan raw setelah publish

Raw tidak dihapus tepat saat tombol publish ditekan. Penghapusan hanya boleh
setelah semua gate berikut lolos:

1. Long-form dan Shorts final lolos QC.
2. Publish package lengkap dan checksum cocok.
3. Platform tujuan mengonfirmasi upload/publish, atau James menyetujui paket
   final sebagai arsip hasil.
4. Masa tenggang revisi selesai; rekomendasi awal **14 hari setelah publish**.
5. Episode tidak ditandai `retention: keep` atau legal/client hold.
6. Deletion ledger mencatat object key, checksum, alasan, approver, waktu,
   dan hasil penghapusan.

Lifecycle R2 menjadi pengaman terakhir, bukan satu-satunya mekanisme:

- `work/` dan `preview/`: expire 7–14 hari.
- `raw/`: expire maksimum 45 hari sejak upload bila cleanup manual terlewat.
- Multipart upload tidak selesai: abort 1–7 hari.
- `publish/`: retention diputuskan terpisah; rekomendasi awal 90 hari atau
  sampai James mengonfirmasi arsip final di tempat lain.

Konsekuensi yang harus disadari: setelah raw dihapus, episode tidak dapat
diedit ulang persis sama dari bahan asli. Yang tetap dapat direproduksi adalah
resep, transcript, timeline, scene, metadata, dan final output yang disimpan.
Bila James ingin kemampuan re-edit jangka panjang, raw terpilih harus diarsipkan
di luar R2 sementara sebelum deletion gate.

### 12.5 Batch yang diperbarui

Urutan pelaksanaan diperketat:

```text
Batch 0  Keputusan privasi + R2 + retention
Batch 1  Struktur kanonis, schema, validator, generated registry
Batch 2  PR preview / merge final otomatis
Batch 3  R2 intake, checksum, normalize, transcript
Batch 4  Timeline raw/screen recording
Batch 5  Brand, template, komponen kurasi
Batch 6  Long-form chunk render, audio, caption, QC
Batch 7  Shorts repurpose
Batch 8  Publish package + deletion ledger
Batch 9  Replikasi tim dan runbook
Batch 10 Episode nyata + uji duplikasi
```

Acceptance tambahan Batch 1:

- Menambah episode fixture tidak memerlukan edit manual `Root.tsx`.
- Validator menolak manifest/schema/dependency yang melanggar kontrak.
- Peta folder dapat dijelaskan manusia dan AI agent dari `CONTEXT.md` tanpa
  membaca seluruh repo.
- Tidak ada dua pola lokasi scene yang hidup bersamaan setelah migrasi.

Acceptance tambahan Batch 3/8:

- Raw sample dapat upload ke R2, diverifikasi checksum, dibaca Actions,
  dirender, lalu dihapus melalui deletion gate.
- Lifecycle rule terbukti pada prefix uji, bukan langsung pada raw produksi.
- Credential bocor/log dan signed URL tidak muncul di artifact/PR.


### 12.6 Hard gate akurasi ICM

Artifact yang berhasil dirender bukan bukti experiment berhasil.

Render final wajib ditolak bila salah satu kondisi berikut terjadi:

- Transcript belum dihasilkan dari voice aktual dengan word timing.
- Person check transcript belum tercatat.
- Cues tidak menunjuk timestamp kata/frasa dari transcript.
- Scene memakai timing manual yang tidak dapat ditelusuri ke cues/captions.
- Caption adalah parafrase atau tidak sinkron dengan kata yang diucapkan.
- Contact sheet dan caption sync QC belum direview.

Urutan yang tidak boleh dilewati:

```text
voice aktual
→ Whisper words/captions
→ person check
→ cues dipin ke timestamp
→ scene membaca cues/captions
→ preview/contact sheet/caption sync QC
→ final render
```
