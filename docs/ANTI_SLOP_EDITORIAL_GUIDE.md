# Anti-Slop Editorial Guide — `ghiffa.dev` (Suara Asli Haikal)

Tugas kali ini adalah **AUDIT & TULIS ULANG TOTAL** seluruh **10 artikel** dan **12 project** di `ghiffa.dev` supaya **100% bebas bahasa AI kaku/slop**, judulnya enak dibaca, dan gaya penyampaian antar-artikel serta antar-project **benar-benar seragam, ngalir, dan terasa ditulis manusia asli**.

---

## 1. Suara & Karakter Penulis (1 Suara Konsisten untuk Semua Konten)

- **Siapa yang berbicara?** Haikal Jibran Al-Ghiffarry (`ghiffa.dev` / `@haikaljibraan`) — mahasiswa TI UNIKU, IoT Engineer, & Fullstack Developer yang suka ngulik hardware, bikin produk web/mobile nyata, dan senang cerita proses belajarnya tanpa sok pintar.
- **Nada bicara**: Seperti ngobrol santai tapi berisi di Medium/blog pribadi bareng teman developer atau recruiter yang ingin tahu cara berpikir kamu.
  - Pakai **"saya"** dan **"kamu"** secara konsisten di semua artikel dan project.
  - Pakai kata Indonesia yang natural dipakai sehari-hari (*bikin, ngoding, ngulik, ribet, kepake, jadi, tapi, karena, ternyata, akhirnya*) — **bukan** bahasa siaran pers atau terjemahan kaku dari bahasa Inggris.
  - Variasikan panjang kalimat: campur kalimat pendek yang tajam (5-10 kata) dengan kalimat sedang (12-20 kata). Paragraf cukup 2-4 kalimat biar ringan dibaca di HP.

---

## 2. BLACKLIST AI SLOP (WAJIB 0 PELANGGARAN!)

File hasil akhir akan diuji dengan `node scripts/audit-anti-slop.mjs`. **DILARANG KERAS** memakai kata/pola berikut:
- ❌ `"di era digital"`, `"bukan sekadar"`, `"bukan lagi sekadar"`, `"melainkan"`, `"ekosistem digital"`, `"solusi inovatif"`, `"komprehensif"`, `"holistik"`, `"langkah strategis"`, `"memangkas birokrasi"`, `"sebagai pengembang di balik"`, `"mari kita selami"`, `"mari kita telusuri"`, `"tidak dapat dipungkiri"`, `"pada akhirnya"`, `"seamless"`, `"krusial"`, `"kunci utama"`, `"tanpa batas jarak"`, `"transformasi digital"`, `"oleh karena itu"`, `"dengan demikian"`, `"namun demikian"`, `"guna mewujudkan"`.
- ❌ **Menyebut "Swiss Design"**! Desain `ghiffa.dev` yang sekarang **BUKAN** Swiss Design lama. Baca dulu kode tampilan sekarang (`src/components/molecules/HeroCanvasBanner.jsx`, `src/pages/DemoAdaptivePage.jsx`, `src/pages/Portfolio.jsx`) sebelum menulis ulang `welcome-to-ghiffa.dev`: desain sekarang memakai konsep **kanvas interaktif ala Figma** (bounding box, multiplayer cursors, stiker interaktif, layout bersih responsif mobile & desktop) untuk memperkenalkan portofolio pribadi Haikal!
- ❌ **Judul kaku & kepanjangan (> 75 karakter) atau terlalu banyak memakai pola klise `Catchphrase Inggris: Subjudul Panjang`**.
  - Contoh judul **SALAH**: *"Welcome to ghiffa.dev: Ruang Eksperimen Digital dengan Napas Swiss Design"*
  - Contoh judul **BENAR**: *"Halo, Selamat Datang di ghiffa.dev"*
  - Contoh judul **SALAH**: *"Dari Bits ke Atoms: Belajar Elektronika & IoT Tanpa Overthinking dengan Analogi Pipa Air"*
  - Contoh judul **BENAR**: *"Belajar Elektronika & IoT Pakai Analogi Pipa Air"*
  - Contoh judul **SALAH**: *"Code Builds the Product, Communication Builds the Bridge: Pelajaran dari SMK hingga Panggung Nasional"*
  - Contoh judul **BENAR**: *"Bisa Ngoding Saja Tidak Cukup, Kamu Juga Perlu Bisa Cerita Soal Karyamu"*
- ❌ **Heading robotik yang diulang persis sama di setiap project** (`## Ringkasan & Latar Belakang`, `## Tantangan Utama`, `## Solusi & Arsitektur Teknis`, `## Fitur Utama & Peran Saya`, `## Dampak & Pencapaian`).

---

## 3. Struktur Seragam & Ngalir untuk 10 Artikel (`20261216_audit_natural_articles.sql`)

1. **`welcome-to-ghiffa.dev` (Perkenalan Portofolio Sekarang)**:
   - Harus memperkenalkan **siapa Haikal** (IoT Engineer & Fullstack Developer dari Kuningan), **kenapa bikin `ghiffa.dev`**, **desain sekarang** (kanvas interaktif ala Figma dengan bounding box, multiplayer cursors, dan layout bersih buat pamer karya + catatan), dan **apa yang bisa pembaca temukan di sini** (daftar karya, catatan belajar IoT & web, plus link ke SkillStreak).
2. **9 Artikel Lainnya** (1 artikel `menyambut-skillstreak-id-beta` + 8 artikel dari postingan & carousel IG `@haikaljibraan`):
   - **Judul**: Singkat, tajam, natural (<= 70 karakter).
   - **Subjudul (`description`)**: 1 kalimat jujur yang langsung bikin penasaran (<= 150 karakter).
   - **Alur cerita ngalir**:
     - Buka langsung dari kejadian nyata / obrolan / masalah yang benar-benar dialami (bukan definisi umum).
     - Pakai **2 sampai 4 sub-heading (`##`) yang unik dan kontekstual** mengikuti alur cerita tiap artikel (bukan template kaku).
     - Boleh pakai **1 blockquote (`>`)** yang benar-benar ngena dan terasa seperti kutipan asli Haikal, plus contoh kode (wajib pakai tag bahasa) hanya jika memang relevan.
     - Tutup dengan refleksi singkat / pelajaran yang bisa langsung dipraktikkan pembaca.
   - **Panjang**: 550 - 950 kata per artikel (`4 min` - `6 min` read time) — padat, tidak bertele-tele.
   - **Status**: Set **`status = 'published'`** dan isi `published_at` secara kronologis/realistis agar begitu SQL dijalankan ke Supabase, seluruh 10 artikel langsung tayang rapi di `ghiffa.dev`!
   - **Slug**: Pertahankan `slug` yang sudah ada di `database/seeds/20261215_revamp_articles.sql` agar `ON CONFLICT (slug) DO UPDATE` langsung memperbarui baris yang sudah ada di database tanpa bikin duplikat!

---

## 4. Struktur Seragam & Ngalir untuk 12 Project (`20261216_audit_natural_projects.sql`)

Gaya penyampaian **ke-12 project** (11 project lama + `SkillStreak`) WAJIB **100% seragam dalam suara, bahasa (Bahasa Indonesia santai-profesional), dan alur cerita**:
1. **Paragraf Pembuka (Tanpa Heading Kaku)**: Langsung ceritakan dalam 1 paragraf (2-3 kalimat) apa project ini, buat siapa, dan kenapa project ini dibuat.
2. **`## Masalah di Lapangan`**: Ceritakan secara konkret apa yang tadinya bikin ribet atau jadi hambatan nyata sebelum sistem ini dibuat (2-3 kalimat atau 2-3 poin singkat).
3. **`## Yang Saya Bangun`**: Jelaskan bagian teknis & fitur inti yang benar-benar Haikal kerjakan, termasuk bagaimana stack teknologinya bekerja sama (nyata, konkret, tanpa jargon kosong).
4. **`## Hasilnya`**: Ceritakan dampak nyata, status project, atau pencapaian seperti nomor HKI `EC002025094494`, URL live `https://e-digital-bank.rwap.co.id/`, atau peluncuran Beta `https://skillstreak.id`.

### Aturan Teknis SQL Project (KRITIS!):
- Pertahankan **seluruh 11 UUID project lama** persis dari `database/backups/supabase-snapshot-2026-12-14.json`.
- Untuk `SkillStreak`, update jika sudah ada (`WHERE link = 'https://skillstreak.id' OR title LIKE 'SkillStreak%'`) atau insert jika belum ada — **WAJIB pakai `ARRAY[...]::text[]` untuk kolom `image_urls`** (BUKAN `::jsonb`! Di Supabase `image_urls` bertipe `text[]`).
- Jangan ubah `image_url`, `client`, `year`, atau `link` valid yang sudah ada.
- Kategori tetap bersih: `Fullstack & Web App`, `Fintech & Enterprise`, `IoT & Smart Systems`, `Mobile & IoT`, `Industrial Automation`, `Game & EdTech`.
- Sekalian bersihkan override lama di `src/locales/id.json` & `src/locales/en.json` pada key `project.kredit-raksa-analytica.*` dan `project.digital-bank-raksa.*` supaya konsisten!

---

## 5. Checklist Selesai & Verifikasi

1. Tulis `database/seeds/20261216_audit_natural_articles.sql` dan `database/seeds/20261216_audit_natural_projects.sql`.
2. Perbarui preview bersih di `docs/overnight-preview/ARTICLES_PREVIEW.md` dan `docs/overnight-preview/PROJECTS_PREVIEW.md`.
3. Jalankan `node scripts/audit-anti-slop.mjs` -> **WAJIB EXIT 0 (0 pelanggaran!)**.
4. Jalankan `npm run build` -> **WAJIB EXIT 0**.
5. Tulis laporan ringkas di `docs/AUDIT_NATURAL_REPORT.md` (berisi perbandingan before/after judul & tone).
6. Commit semua perubahan bersih di branch `feat/content-natural-audit` dan `git push -u origin feat/content-natural-audit`.
