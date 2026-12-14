# Overnight Revamp Report — `ghiffa.dev`

Selamat pagi, Haikal! Berikut laporan ringkas hasil pengerjaan **Content & Portfolio Revamp** di branch `feat/overnight-articles-projects-revamp`.

---

## 1. Ringkasan Analisis Bahan Mentah
- **Snapshot Supabase (`database/backups/supabase-snapshot-2026-12-14.json`)**: 2 artikel existing (`published`) dan 11 project existing telah diaudit penuh tanpa mengubah file backup.
- **Arsip Instagram (`_ig_archive/`)**: Seluruh **20 postingan** di `IG_INDEX.md` beserta slide carousel relevan (termasuk *From Bits to Atoms*, *Pilmapres UNIKU 2026*, *Technoversary HIMA-TI*, *Haibooth*, *Smart Bioflok Desa Geresik*, dan *Harta Karun Angka*) telah dianalisis dan dipetakan menjadi **8 esai Medium Indonesia baru**. Postingan kasual/dokumentasi acara murni dilewati.

---

## 2. Artikel (`database/seeds/20261215_revamp_articles.sql`)
Preview lengkap tersedia di `docs/overnight-preview/ARTICLES_PREVIEW.md`.

### A. 2 Artikel Lama yang Dipoles (`status = 'published'`)
1. **Welcome to ghiffa.dev: Ruang Eksperimen Digital dengan Napas Swiss Design** (`welcome-to-ghiffa.dev`, `4 min`) — Diubah dari HTML `<p>` ke Markdown murni + dilengkapi `tags`.
2. **Menyambut Skillstreak.id: Platform Belajar Coding yang Gak Bikin Bosan** (`menyambut-skillstreak-id-beta`, `5 min`) — Diubah ke Markdown terstruktur + *code block* + `tags`.

### B. 8 Artikel Baru Bergaya Medium Indonesia (`status = 'draft'`)
Semua artikel baru berdurasi baca `5 min`–`7 min` (**651–708 kata**), dilengkapi *opening hook*, `##` sub-heading, *blockquote*, contoh kode (bila teknis), *Key Takeaways*, dan 4 `tags`:
1. **Dari Bits ke Atoms: Belajar Elektronika & IoT Tanpa Overthinking dengan Analogi Pipa Air** (`dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking`, 708 kata)
2. **Merancang Irigasi Pintar Off-Grid untuk Daerah Blank Spot: Perjalanan Riset di Pilmapres 2026** (`merancang-irigasi-pintar-off-grid-pilmapres-2026`, 679 kata)
3. **"Dahlah, Mending Ternak Lele": Saat Anak IT Membangun Smart Bioflok di Desa Geresik** (`smart-bioflok-desa-geresik-iot-untuk-masyarakat`, 669 kata)
4. **Membangun Haibooth: Cara Kami Menghadirkan Digital Photobooth Tanpa Ribet di Event Kampus** (`membangun-haibooth-digital-photobooth-untuk-event`, 651 kata)
5. **Roadmap Menjadi Software Engineer dari Nol: Catatan dari Technoversary HIMA-TI UNIKU** (`roadmap-software-engineer-dari-nol-technoversary`, 656 kata)
6. **Mengapa Gamifikasi Mengubah Cara Kita Belajar? Pelajaran dari Harta Karun Angka hingga SkillStreak** (`mengapa-gamifikasi-mengubah-cara-belajar`, 653 kata)
7. **Mengajar Robotika untuk Anak SMP dengan Analogi Tubuh Manusia** (`mengajar-robotika-anak-smp-analogi-tubuh-manusia`, 658 kata)
8. **Code Builds the Product, Communication Builds the Bridge: Pelajaran dari SMK hingga Panggung Nasional** (`code-builds-the-product-communication-builds-the-bridge`, 672 kata)

---

## 3. Portofolio Project (`database/seeds/20261215_revamp_projects.sql`)
Preview before/after dan copy lengkap tersedia di `docs/overnight-preview/PROJECTS_PREVIEW.md`.
- **11 Project Existing** diseragamkan ke **Bahasa Indonesia profesional** dengan sudut pandang engineer orang pertama (**"saya"**), menghapus gaya brosur perusahaan di *Digital Bank Raksa*, merapikan kategori (`Industrial Automation` menggantikan `Imported from LinkedIn`), dan memakai struktur Case Study Markdown 5 bagian (*Ringkasan & Latar Belakang*, *Tantangan Utama*, *Solusi & Arsitektur Teknis*, *Fitur Utama & Peran Saya*, *Dampak & Pencapaian*). Seluruh fakta asli (UUID, HKI `EC002025094494`, URL live, `image_url`, `client`, `year`) dipertahankan utuh.
- **Project Baru #12**: **SkillStreak — Platform Belajar Coding Gamifikasi** (`https://skillstreak.id`, `Fullstack & Web App`, `order_index: 0`, `year: 2026`) ditambahkan secara idempotent (`WHERE NOT EXISTS`).

---

## 4. Hasil Validasi & Build
- **Script Validasi (`node scripts/verify-overnight-seeds.mjs`)**:
  - `20261215_revamp_articles.sql`: `$md$` *dollar-quoting* seimbang (30 blok), 10 *slug* unik, 10 array `tags`, 10 `read_time`, 2 UUID lama hadir.
  - `20261215_revamp_projects.sql`: `$md$` *dollar-quoting* seimbang (37 blok), 13 array JSONB valid, seluruh 11 UUID lama + `SkillStreak` hadir.
- **Gitignore**: `_ig_archive/` terkonfirmasi diabaikan oleh `.gitignore`.
- **Production Build (`npm run build`)**: Lolos tanpa error (`vite build` selesai dalam 3.02s).

---

## 5. Panduan 1-Klik Eksekusi ke Supabase
1. Buka **Supabase Dashboard → SQL Editor**.
2. Salin isi `database/seeds/20261215_revamp_projects.sql` lalu klik **Run** (aman dijalankan ulang berkali-kali / idempotent).
3. Salin isi `database/seeds/20261215_revamp_articles.sql` lalu klik **Run**.
4. Review 8 artikel baru berstatus `draft` di halaman `/admin` (atau jalankan query publish di bagian komentar atas file SQL jika sudah siap tayang).
