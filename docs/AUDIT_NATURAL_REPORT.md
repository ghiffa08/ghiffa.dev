# Laporan Audit Editorial Natural (`ghiffa.dev`)

Tanggal: 16 Desember 2026  
Branch: `feat/content-natural-audit`

## Ringkasan Eksekusi
Seluruh **10 artikel** dan **12 project** di `ghiffa.dev` (plus override di `src/locales/id.json` dan `src/locales/en.json`) telah diaudit dan ditulis ulang dengan 1 suara konsisten milik Haikal (`saya` dan `kamu`), gaya bahasa Indonesia santai-profesional, dan bebas frasa AI slop.

- **Seed Artikel:** `database/seeds/20261216_audit_natural_articles.sql` (semua `status = 'published'`, `published_at` kronologis, slug dipertahankan untuk `ON CONFLICT (slug) DO UPDATE`).
- **Seed Project:** `database/seeds/20261216_audit_natural_projects.sql` (11 project lama by UUID + `SkillStreak` dengan `image_urls` bertipe `ARRAY[...]::text[]`).
- **Locales:** `src/locales/id.json` & `src/locales/en.json` untuk `kredit-raksa-analytica` dan `digital-bank-raksa`.
- **Preview:** `docs/overnight-preview/ARTICLES_PREVIEW.md` & `docs/overnight-preview/PROJECTS_PREVIEW.md`.

---

## Perbandingan Before / After — 10 Artikel

| # | Slug | Judul Sebelum | Judul Sesudah (<= 70 char) | Perubahan Tone & Konten |
|---|------|---------------|----------------------------|-------------------------|
| 1 | `welcome-to-ghiffa.dev` | *Welcome to ghiffa.dev: Ruang Eksperimen Digital dengan Napas Swiss Design* | *Halo, Selamat Datang di ghiffa.dev* | Diubah total dari konsep Swiss Design lama ke desain sekarang: **kanvas interaktif ala Figma** (`HeroCanvasBanner`, *bounding box*, *multiplayer cursors*, stiker interaktif, dan Three.js PCB viewer). |
| 2 | `menyambut-skillstreak-id-beta` | *Menyambut Skillstreak.id: Platform Belajar Coding yang Gak Bikin Bosan* | *Kenapa Saya Bikin Skillstreak.id* | Lebih personal dan langsung ke keresahan belajar coding sendirian tanpa progres yang jelas. |
| 3 | `dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking` | *Dari Bits ke Atoms: Belajar Elektronika & IoT Tanpa Overthinking dengan Analogi Pipa Air* | *Belajar Elektronika & IoT Pakai Analogi Pipa Air* | Judul dipangkas dari 84 char jadi 48 char; bahasa lebih cair dan tidak kaku. |
| 4 | `merancang-irigasi-pintar-off-grid-pilmapres-2026` | *Merancang Irigasi Pintar Off-Grid untuk Daerah Blank Spot: Perjalanan Riset di Pilmapres 2026* | *Bikin Irigasi Pintar Off-Grid untuk Lahan Tanpa Sinyal* | Menghilangkan pola titik dua panjang dan frasa klise seperti *krusial* dan *melainkan*. |
| 5 | `smart-bioflok-desa-geresik-iot-untuk-masyarakat` | *"Dahlah, Mending Ternak Lele": Saat Anak IT Membangun Smart Bioflok di Desa Geresik* | *"Mending Ternak Lele": Bikin Smart Bioflok di Desa Geresik* | Judul lebih ringkas; cerita pengabdian Desa Geresik terasa lebih membumi. |
| 6 | `membangun-haibooth-digital-photobooth-untuk-event` | *Membangun Haibooth: Cara Kami Menghadirkan Digital Photobooth Tanpa Ribet di Event Kampus* | *Bikin Haibooth: Photobooth Web Tanpa Install Aplikasi* | Menghapus kata transisi kaku (*oleh karena itu*) dan langsung menceritakan solusi hemat kas himpunan. |
| 7 | `roadmap-software-engineer-dari-nol-technoversary` | *Roadmap Menjadi Software Engineer dari Nol: Catatan dari Technoversary HIMA-TI UNIKU* | *Rute Belajar Jadi Software Engineer dari Nol* | Lebih ringkas, langsung ke inti materi Kang Avip Syaifulloh dan strategi kuliah semester 1–8. |
| 8 | `mengapa-gamifikasi-mengubah-cara-belajar` | *Mengapa Gamifikasi Mengubah Cara Kita Belajar? Pelajaran dari Harta Karun Angka hingga SkillStreak* | *Belajar Jadi Seru Saat Diubah Jadi Game* | Menghapus pola klise *bukan sekadar... melainkan...* dan merapikan alur ke HKI `EC002025094494`. |
| 9 | `mengajar-robotika-anak-smp-analogi-tubuh-manusia` | *Mengajar Robotika untuk Anak SMP dengan Analogi Tubuh Manusia* | *Mengajar Robotika ke Anak SMP Pakai Analogi Tubuh* | Menghilangkan penutup AI klise (*pada akhirnya*) dan menjaga cerita kelas di Desa Ciputat tetap hangat. |
| 10 | `code-builds-the-product-communication-builds-the-bridge` | *Code Builds the Product, Communication Builds the Bridge: Pelajaran dari SMK hingga Panggung Nasional* | *Bisa Ngoding Saja Tidak Cukup, Kamu Perlu Bisa Cerita* | Mengganti judul Inggris-Indonesia yang kepanjangan (98 char) menjadi 53 char yang lugas. |

---

## Perbandingan Before / After — 12 Project

- **Sebelum:** Sebagian project memakai heading robotik yang identik (`## Ringkasan & Latar Belakang`, `## Tantangan Utama`, `## Solusi & Arsitektur Teknis`, `## Fitur Utama & Peran Saya`, `## Dampak & Pencapaian`), dan di `id.json`/`en.json` untuk `digital-bank-raksa` serta `kredit-raksa-analytica` masih memakai gaya brosur perusahaan (*"Di era di mana waktu menjadi aset paling berharga..."*, *"Sebagai pengembang di balik platform ini..."*).
- **Sesudah:** Ke-12 project memakai alur seragam yang natural (**Paragraf Pembuka** -> `## Masalah di Lapangan` -> `## Yang Saya Bangun` -> `## Hasilnya`), seluruh fakta asli (HKI `EC002025094494`, URL produksi `e-digital-bank.rwap.co.id`, `smartdrip-system.agrinex.io`, `pastii-hima-ti.vercel.app`, `hima-ti.uniku.ac.id`, `skillstreak.id`) dipertahankan utuh, dan `image_urls` untuk `SkillStreak` memakai `ARRAY[...]::text[]`.
