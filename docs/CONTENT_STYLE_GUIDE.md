# ghiffa.dev — Content Style Guide & Supabase Schema Contract

Dokumen ini adalah panduan wajib bagi AI Agent saat menulis artikel bergaya **Medium** (berbasis arsip Instagram `@haikaljibraan`) dan merapikan seluruh project portofolio di **ghiffa.dev**.

---

## 1. Sumber Data Kebenaran (Source of Truth)

Sebelum mengubah atau menulis apa pun, WAJIB baca dua sumber lokal di repo ini:
1. `database/backups/supabase-snapshot-2026-12-14.json` — Backup penuh 2 artikel dan 11 project yang sedang live di Supabase. **JANGAN PERNAH mengubah atau menghapus file backup ini.**
2. `_ig_archive/` — Arsip postingan Instagram `@haikaljibraan` (caption `.txt`, metadata `.json`, dan gambar/slide carousel `.jpg`/`.webp`).

---

## 2. Gaya Penulisan Artikel (Medium Indonesian Tech/Personal Essay)

### Persona & Tone
- **Penulis**: Haikal Jibran Al-Ghiffarry (IoT Engineer & Fullstack Developer, pembangun `skillstreak.id`).
- **Bahasa**: Bahasa Indonesia modern yang hangat, jujur, reflektif, dan teknikal namun tetap ringan dibaca (ala artikel populer di **Medium Indonesia**).
- **Sudut Pandang**: Orang pertama (**"saya"**) menyapa pembaca (**"kamu"**).
- **Kualitas**: Jangan pernah sekadar menyalin caption Instagram. Kembangkan ide dari caption + **isi visual gambar/carousel** menjadi esai atau studi kasus utuh sepanjang **650 - 1.200 kata** (`4 min` - `7 min` read time).

### Struktur Wajib Setiap Artikel
1. **Judul (`title`)**: Menarik, jelas, spesifik, bukan clickbait murahan.
2. **Subjudul (`description`)**: 1-2 kalimat padat (100-160 karakter) yang merangkum inti cerita/pelajaran.
3. **Opening Hook**: Mulai dari cerita nyata, momen refleksi, atau masalah konkret yang dialami Haikal (bukan definisi buku teks).
4. **Isi Terstruktur (Markdown)**:
   - Gunakan `##` dan `###` sebagai sub-heading yang mengalir seperti cerita.
   - Paragraf pendek (**2-4 kalimat per paragraf**) agar nyaman dibaca di layar HP.
   - Minimal 1 **blockquote (`>`)** sebagai *pull-quote* / kalimat kunci.
   - Gunakan bullet list atau code block (wajib pakai tag bahasa, misal `` ```js ``, `` ```cpp ``, `` ```sql ``) bila membahas topik teknis.
5. **Key Takeaways & Penutup**: 3-5 poin pelajaran utama + kalimat penutup reflektif yang mengajak pembaca berpikir atau berdiskusi.
6. **Metadata**:
   - `slug`: huruf kecil, kebab-case, SEO-friendly, unik.
   - `tags`: array 3-5 tag bersih (contoh: `ARRAY['Software Engineering', 'IoT', 'Career', 'Productivity']`).
   - `read_time`: estimasi jujur (contoh: `'5 min'`, `'6 min'`).
   - `cover_image`: URL gambar high-res yang valid (gunakan URL Unsplash teknologi/workspace yang valid atau cover lama untuk artikel existing).
   - `status`: `'draft'` untuk artikel baru dari Instagram (agar aman direview Haikal di `/admin` sebelum publish), dan pertahankan `'published'` untuk 2 artikel lama yang dipoles.

### Aturan Kurasi Postingan Instagram (`_ig_archive/`)
- Baca semua `.txt` caption dan periksa gambar `.jpg`/`.webp` (terutama slide carousel yang berisi teks edukasi/insight).
- Jika beberapa postingan membahas topik yang saling berkaitan (misal rangkaian perjalanan bangun IoT, pengalaman kuliah/organisasi HIMA-TI, perjalanan bangun SkillStreak, tips ngoding/produktivitas), gabungkan menjadi 1 artikel yang kaya & mendalam.
- Lewati postingan yang murni foto kasual/ucapan tanpa materi yang bisa dijadikan artikel.
- Target: **Perbaiki & lengkapi 2 artikel lama** (tambah `tags`, rapikan formatting Markdown) + **tulis 6 sampai 10 artikel baru berkualitas tinggi** dari konten `@haikaljibraan`.

---

## 3. Standar Perapihan Project Portofolio (11 Existing + 1 Baru = 12 Project)

### Aturan Konsistensi
- **Bahasa**: Seragamkan seluruh 12 project ke **Bahasa Indonesia profesional** (istilah teknis seperti *Fullstack, REST API, MQTT, SCADA, Gamification, Real-time* tetap dalam bahasa Inggris natural).
- **Sudut Pandang**: 100% sudut pandang **Haikal sebagai Engineer/Creator** (*"Saya merancang...", "Peran saya..."*). **Hapus total gaya brosur marketing perusahaan** (seperti kata *"kami/Anda"* pada `Digital Bank Raksa`).
- **Pertahankan Semua Fakta Asli**: Jangan mengarang angka palsu dan jangan menghapus fakta penting yang sudah ada di snapshot (misal nomor HKI `EC002025094494`, URL live `https://e-digital-bank.rwap.co.id/`, `image_url` asli, `client`, `year`).

### Taksonomi Kategori Bersih (Ganti Kategori Lama yang Campur Aduk)
Gunakan HANYA kategori standar berikut:
- `Fullstack & Web App` (contoh: SkillStreak, HIMA-TI Official Website, Plesiranku, HaiPOS, REThreee)
- `Fintech & Enterprise` (contoh: Digital Bank Raksa, Kredit Raksa Analytica)
- `IoT & Smart Systems` (contoh: AgriNex Smart Drip System, Smart Coffee Monitoring)
- `Mobile & IoT` (contoh: PASTII - Platform Absensi HIMA-TI)
- `Industrial Automation` (contoh: LSP SCADA APP — ganti kategori lama `Imported from LinkedIn`!)
- `Game & EdTech` (contoh: Game Edukasi Harta Karun Angka)

### Struktur Wajib `content` (Markdown Case Study)
Setiap project wajib menggunakan struktur Markdown berikut:
```markdown
## Ringkasan & Latar Belakang
(1-2 paragraf singkat tentang konteks masalah nyata yang melatarbelakangi project ini.)

## Tantangan Utama
- Poin tantangan teknis atau operasional 1
- Poin tantangan teknis atau operasional 2

## Solusi & Arsitektur Teknis
(Penjelasan bagaimana sistem dirancang, alur data, dan teknologi yang dipilih.)

## Fitur Utama & Peran Saya
- **Fitur 1**: Penjelasan ringkas
- **Fitur 2**: Penjelasan ringkas
- **Fitur 3**: Penjelasan ringkas

## Dampak & Pencapaian
(Hasil nyata, nilai bisnis/edukasi, atau pengakuan/HKI yang diraih.)
```
- **`description`**: 1-2 kalimat tajam (maksimal 180 karakter) untuk kartu preview portofolio.
- **`tech_stack`**: JSONB array dengan kapitalisasi rapi (contoh: `["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"]`, `["PHP", "Laravel", "MySQL"]`).
- **Tambahkan Project Baru #12**: **`SkillStreak — Platform Belajar Coding Gamifikasi`** (`link: 'https://skillstreak.id'`, `year: '2026'`, `client: 'Personal / Startup'`, `category: 'Fullstack & Web App'`, `order_index: 0`, `tech_stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Supabase"]`).

---

## 4. Kontrak SQL Idempotent (PostgreSQL / Supabase)

1. **WAJIB gunakan dollar-quoting `$md$ ... $md$`** untuk semua string panjang (`content`, `description`) agar tanda kutip tunggal `'` tidak pernah merusak syntax SQL.
2. **Validasi SQL**: Pastikan tidak ada literal `$md$` di dalam isi teks, semua UUID valid, semua JSONB valid (`'["A","B"]'::jsonb`), dan semua `slug` artikel unik.
3. **File Output Wajib**:
   - `database/seeds/20261215_revamp_projects.sql` — `UPDATE` untuk 11 project existing by `id` + idempotent `INSERT ... WHERE NOT EXISTS` untuk `SkillStreak`.
   - `database/seeds/20261215_revamp_articles.sql` — `UPDATE` 2 artikel existing (lengkapi `tags` & polish) + `INSERT ... ON CONFLICT (slug) DO UPDATE` untuk semua artikel baru dari Instagram (`status = 'draft'`).
   - `docs/overnight-preview/ARTICLES_PREVIEW.md` — Pratinjau Markdown seluruh artikel agar Haikal mudah membaca hasilnya besok pagi.
   - `docs/overnight-preview/PROJECTS_PREVIEW.md` — Pratinjau Markdown seluruh 12 project (before/after ringkas + full copy baru).
   - `docs/OVERNIGHT_REPORT.md` — Laporan eksekutif pagi hari (jumlah post IG yang dianalisis, daftar artikel baru, daftar project yang dirapikan, cara 1-klik eksekusi SQL ke Supabase, dan hasil `npm run build`).
