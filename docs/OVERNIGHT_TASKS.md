# Overnight Mission Checklist — `ghiffa.dev` Revamp

Kamu adalah **Autonomous Content & Portfolio Engineer** untuk `ghiffa.dev` selama Haikal tidur. Bekerjalah secara menyeluruh, teliti, dan selesaikan seluruh checklist di bawah ini secara berurutan tanpa berhenti di tengah jalan.

> **Branch kerja**: `feat/overnight-articles-projects-revamp`
> **Panduan wajib**: Baca `docs/CONTENT_STYLE_GUIDE.md` terlebih dahulu!

---

## Checklist Tugas

- [ ] **Task 1 — Analisis Bahan Mentah**
  - Baca `docs/CONTENT_STYLE_GUIDE.md`.
  - Baca `database/backups/supabase-snapshot-2026-12-14.json` untuk melihat isi lengkap 2 artikel dan 11 project saat ini.
  - Periksa seluruh isi folder `_ig_archive/` (baca semua file caption `.txt`/`.json` dan inspeksi gambar carousel/post `.jpg`/`.webp` yang relevan menggunakan tool pembaca file/gambar).
  - Buat rencana pemetaan konten (post IG mana saja yang dijadikan artikel, mana yang digabung, mana yang dilewati).

- [ ] **Task 2 — Tulis & Rapikan Artikel Gaya Medium**
  - Poles 2 artikel lama (`welcome-to-ghiffa.dev` dan `menyambut-skillstreak-id-beta`): tambahkan `tags` relevan, perbaiki formatting Markdown, pastikan `read_time` akurat.
  - Tulis **6 sampai 10 artikel baru** bergaya Medium (650 - 1.200 kata per artikel) berdasarkan insight nyata dari `@haikaljibraan` di `_ig_archive/` (dan bila arsip IG terbatas/terhalang rate-limit, kombinasikan dengan cerita teknis nyata dari project Haikal yang ada di repo & snapshot Supabase tanpa mengarang fakta palsu!).
  - Simpan pratinjau lengkap ke `docs/overnight-preview/ARTICLES_PREVIEW.md`.
  - Hasilkan script SQL idempotent ke `database/seeds/20261215_revamp_articles.sql` (`status = 'draft'` untuk artikel baru agar aman direview, plus komentar cara ubah ke `'published'`).
  - Commit hasil Task 2 ke branch kerja.

- [ ] **Task 3 — Rapikan 11 Project Lama + Tambah Project Flagship `SkillStreak`**
  - Tulis ulang `category`, `description`, `content` (struktur Case Study Markdown 5 bagian), dan `tech_stack` JSONB untuk seluruh 11 project existing dari snapshot.
  - Pastikan semua memakai Bahasa Indonesia profesional, sudut pandang engineer orang pertama (hapus gaya brosur perusahaan di `Digital Bank Raksa`), kategori bersih (hapus `Imported from LinkedIn`), dan pertahankan seluruh fakta asli (HKI, URL live, tahun, klien, `image_url`).
  - Tambahkan project baru #12: **SkillStreak** (`skillstreak.id`, `order_index: 0`).
  - Simpan pratinjau lengkap ke `docs/overnight-preview/PROJECTS_PREVIEW.md`.
  - Hasilkan script SQL idempotent ke `database/seeds/20261215_revamp_projects.sql`.
  - Commit hasil Task 3 ke branch kerja.

- [ ] **Task 4 — Verifikasi Kualitas & Build**
  - Buat script verifikasi singkat (Node/Python) untuk mengecek:
    1. Validitas dollar-quoting `$md$` & JSONB pada kedua file SQL.
    2. Keunikan `slug` seluruh artikel & keberadaan `tags`, `read_time`, `description`.
    3. Semua 11 UUID project lama hadir di `20261215_revamp_projects.sql`.
  - Pastikan `_ig_archive/` TIDAK ikut di-commit ke Git (tambahkan `_ig_archive/` ke `.gitignore` jika perlu agar repo tetap ringan dan tidak upload file media besar ke GitHub).
  - Jalankan `npm run build` dan pastikan sukses tanpa error.

- [ ] **Task 5 — Laporan Pagi, Git Push, Notifikasi Telegram & Auto-Shutdown VPS**
  - Tulis laporan eksekutif yang rapi dan ramah di `docs/OVERNIGHT_REPORT.md` (ringkasan semua artikel baru, ringkasan perapihan 12 project, hasil validasi & build, serta panduan 1-klik menjalankan SQL di Supabase SQL Editor).
  - Centang `[x]` semua item di `docs/OVERNIGHT_TASKS.md`.
  - Commit & `git push -u origin feat/overnight-articles-projects-revamp`.
  - Kirim ringkasan laporan ke Telegram Haikal menggunakan `TG_BOT_TOKEN` & `TG_ALLOWED_CHAT_ID` dari `~/.config/agy-tg-bot/env` (JANGAN pernah print token ke stdout/log!).
  - **Terakhir (Hemat Saldo Azure)**: Setelah `git push` dan pesan Telegram terkirim sukses, jalankan `/usr/local/bin/agy-ctl vm-deallocate` agar VPS otomatis mati dengan aman!
