-- =============================================================================
-- ghiffa.dev — Natural Editorial Audit: 12 Projects (11 by UUID + SkillStreak)
-- Generated: 2026-12-16
-- Notes:
--   1. Seluruh 12 project memakai 1 suara konsisten (Haikal, "saya"), bahasa
--      Indonesia santai-profesional, bebas frasa AI slop.
--   2. Struktur seragam: Paragraf Pembuka -> ## Masalah di Lapangan ->
--      ## Yang Saya Bangun -> ## Hasilnya.
--   3. image_urls untuk SkillStreak wajib memakai ARRAY[...]::text[].
-- =============================================================================

BEGIN;

-- 1. AgriNex Smart Drip System
UPDATE public.projects
SET
  title = $md$AgriNex Smart Drip System$md$,
  category = 'IoT & Smart Systems',
  description = $md$Sistem irigasi tetes pintar berbasis ESP32, jaringan LoRa, dan dasbor Laravel 12 real-time untuk penyiraman lahan terukur.$md$,
  content = $md$Saya merancang dan membangun **AgriNex Smart Drip** sebagai sistem irigasi tetes pintar yang menghubungkan jaringan sensor di kebun dengan dasbor kendali berbasis web. Proyek ini saya kerjakan untuk riset dan operasional pertanian agar petani tidak lagi menyiram tanaman hanya mengandalkan perkiraan cuaca.

## Masalah di Lapangan
- Penyiraman manual sering membuat air dan tenaga pompa terbuang karena tidak ada data kelembapan tanah yang pasti.
- Di sisi teknis, komunikasi antar-node **LoRa** sempat mengalami *race condition* pada FreeRTOS yang bikin interupsi paket data terlewat.
- Ada ketidaksinkronan zona waktu (+7 jam) pada data historis serta *schema drift* di database produksi dan konflik `x-transition` Alpine.js yang sempat memicu layar modal kosong.

## Yang Saya Bangun
Di sisi *hardware*, saya merangkai mikrokontroler **ESP32** dalam jaringan **LoRa Mesh** untuk membaca kelembapan tanah, suhu, kelembapan udara, dan cahaya, lalu menggerakkan katup solenoid otomatis lewat relai. Di sisi *software*, saya membangun backend **Laravel 12** dan **MySQL** untuk data *time-series*, **Laravel Reverb (WebSocket)** untuk *streaming* telemetri langsung, serta antarmuka **Alpine.js** dan **Tailwind CSS**. Saya juga menyertakan *WebSerial Firmware Flasher* agar pembaruan firmware ESP32 bisa langsung dilakukan dari browser tanpa IDE, sekaligus menyelaraskan seluruh sistem ke zona waktu `Asia/Jakarta` (WIB).

## Hasilnya
Sistem ini sudah berjalan di lingkungan produksi pada `https://smartdrip-system.agrinex.io/` (kode sumber di `https://github.com/ghiffa08/agrinex-web`) untuk membantu operasional irigasi yang lebih hemat air dan terukur.$md$,
  tech_stack = '["ESP32","LoRa","Arduino","FreeRTOS","WebSerial API","Laravel 12","Alpine.js","Tailwind CSS","WebSocket","Reverb","MySQL"]'::jsonb
WHERE id = '9415be69-677e-45cc-95c2-00dcfb3904ae';

-- 2. PASTII - Platform Absensi HIMA-TI
UPDATE public.projects
SET
  title = $md$PASTII - Platform Absensi HIMA-TI$md$,
  category = 'Mobile & IoT',
  description = $md$Aplikasi absensi HIMA-TI UNIKU berbasis Flutter dan Supabase dengan GPS geofencing, login biometrik, dan mode offline-first.$md$,
  content = $md$Saya membangun **PASTII (Platform Absensi HIMA-TI)** untuk menggantikan daftar hadir kertas di kegiatan HIMA-TI Universitas Kuningan. Aplikasi ini dibuat khusus untuk pengurus dan anggota himpunan supaya pencatatan kehadiran lebih jujur dan rekap panitia tidak makan waktu.

## Masalah di Lapangan
- Daftar hadir kertas gampang sekali disalahgunakan lewat titip absen dari luar ruangan acara.
- Kegiatan himpunan atau pengabdian sering digelar di lokasi yang sinyal selulernya kurang stabil, sehingga aplikasi biasa gagal mengirim data absen.

## Yang Saya Bangun
Saya mengembangkan aplikasi lintas platform menggunakan **Flutter** (Android serta **Web PWA** untuk pengguna iOS) dengan *state management* **Riverpod**. Di sisi *backend*, saya memakai **Supabase** untuk database dan autentikasi, **Deno Edge Functions** untuk logika *serverless*, serta **Firebase Cloud Messaging (FCM)** untuk pengingat acara. Saya menambahkan validasi **GPS Geofencing** dan peta statis saat *check-in*, kunci **biometrik** (sidik jari/Face ID), penyimpanan *offline-first* saat koneksi putus, dan tombol ekspor laporan kehadiran instan.

## Hasilnya
PASTII aktif dipakai oleh pengurus dan anggota HIMA-TI UNIKU melalui `https://pastii-hima-ti.vercel.app/`, berhasil menekan praktik titip absen, dan memangkas waktu rekap panitia setelah acara selesai.$md$,
  tech_stack = '["Flutter","Dart","Riverpod","Supabase","Deno Edge Functions","Firebase Cloud Messaging","GPS Geofencing","Biometric Auth","Maps API","PWA"]'::jsonb
WHERE id = '0bdd376e-49b4-4345-a20e-ea286ae347be';

-- 3. Game Edukasi Harta Karun Angka
UPDATE public.projects
SET
  title = $md$Game Edukasi Harta Karun Angka$md$,
  category = 'Game & EdTech',
  description = $md$Game edukasi RPG matematika barisan dan deret yang meraih Juara 2 DMGC 2025 dan terdaftar resmi di HAKI Kemenkumham.$md$,
  content = $md$Saya bersama tim merancang dan mengembangkan **Harta Karun Angka**, sebuah *game* edukasi bergenre *Role-Playing Game* (RPG) untuk membantu siswa belajar barisan dan deret aritmetika. Proyek riset akademik ini lahir dari keinginan bikin materi matematika terasa seperti petualangan yang seru, bukan hafalan rumus yang kaku.

## Masalah di Lapangan
- Banyak siswa cepat bosan dan menganggap soal barisan dan deret terlalu abstrak kalau hanya dikerjakan di lembar kertas.
- Di sisi desain game, tantangannya adalah menanamkan soal matematika ke dalam alur RPG secara wajar agar tidak terasa seperti ujian sekolah yang ditempelkan paksa.

## Yang Saya Bangun
Saya ikut merancang mekanik petualangan RPG, menyusun level soal bertahap yang disamarkan menjadi teka-teki berburu harta karun, serta membangun interaksi antarmuka yang langsung memberi respons setiap kali pemain menjawab. Saya juga ikut mengawal penyusunan dokumen teknis untuk pendaftaran Hak Kekayaan Intelektual.

## Hasilnya
Game ini meraih **Juara 2 di The International Digital Mathematics Game Competition (DMGC) 2025** dan resmi tercatat sebagai Hak Cipta di DJKI/DGIP Kemenkumham RI dengan nomor registrasi **EC002025094494** pada Juli 2025.$md$,
  tech_stack = '["Game Development","Educational Technology","RPG Design","Gamification","Copyright IP"]'::jsonb
WHERE id = '648069f7-ca3b-4b21-a151-0244bae5b6d7';

-- 4. HIMA-TI Official Website
UPDATE public.projects
SET
  title = $md$HIMA-TI Official Website$md$,
  category = 'Fullstack & Web App',
  description = $md$Portal resmi HIMA-TI Universitas Kuningan dengan asisten AI Aira, etalase produk divisi, dashboard organisasi, dan portal aspirasi.$md$,
  content = $md$Saya membangun situs web resmi **HIMA-TI (Himpunan Mahasiswa Teknik Informatika) Kabinet Perkasa, Universitas Kuningan** sebagai pusat informasi dan layanan digital organisasi. Portal ini ditujukan untuk mahasiswa informatika, pengurus himpunan, dan tamu eksternal yang butuh informasi resmi dalam satu tempat.

## Masalah di Lapangan
- Informasi soal struktur kabinet, jadwal program kerja, dan kontak divisi sebelumnya tersebar di banyak unggahan media sosial sehingga susah dicari ulang.
- Pengurus juga butuh ruang internal yang terpisah dan aman dari halaman publik untuk mengelola data anggota serta menampung aspirasi mahasiswa.

## Yang Saya Bangun
Saya mengembangkan portal ini dengan **Next.js**, **React**, dan **TypeScript** memakai *Server-Side Rendering* (SSR) agar halaman cepat dibuka dan ramah mesin pencari. Saya mengintegrasikan asisten AI **Aira** untuk menjawab pertanyaan pengunjung seputar Kabinet Perkasa dan divisi, membuat dashboard statistik kegiatan, halaman etalase produk divisi, portal aspirasi mahasiswa, serta sistem login berbasis peran (*role-based access control*) untuk pengurus.

## Hasilnya
Situs ini aktif beroperasi di `https://hima-ti.uniku.ac.id/` sebagai wajah resmi HIMA-TI UNIKU yang memudahkan mahasiswa mencari info kegiatan dan menyampaikan masukan ke pengurus.$md$,
  tech_stack = '["Next.js","React","TypeScript","Tailwind CSS","SSR","AI Chatbot","Authentication","Analytics"]'::jsonb
WHERE id = 'b91dcc5e-2969-4c43-8239-7476d8f028c6';

-- 5. LSP SCADA APP
UPDATE public.projects
SET
  title = $md$LSP SCADA APP$md$,
  category = 'Industrial Automation',
  description = $md$Aplikasi web untuk mendigitalisasi alur sertifikasi profesi siswa di LSP-P1 SMKN 2 Kuningan dari pendaftaran hingga penilaian asesor.$md$,
  content = $md$Saya merancang dan membangun **LSP SCADA App** saat bekerja sebagai pengembang web untuk **LSP-P1 SMKN 2 Kuningan**. Aplikasi ini dibuat untuk menggantikan proses administrasi uji kompetensi siswa yang sebelumnya masih dikerjakan manual di atas kertas.

## Masalah di Lapangan
- Pendaftaran skema sertifikasi, pengumpulan berkas syarat siswa, hingga rekap nilai dari asesor masih mengandalkan map fisik yang rawan tercecer.
- Siswa peserta uji kompetensi sering harus bolak-balik ke ruang sekretariat hanya untuk menanyakan status verifikasi berkas mereka.

## Yang Saya Bangun
Saya membangun sistem berbasis **Laravel** dan **MySQL** dengan pemisahan hak akses untuk tiga peran: siswa (peserta uji), admin LSP, dan asesor kompetensi. Siswa bisa mendaftar dan mengunggah dokumen secara daring lalu memantau status verifikasinya secara langsung, sementara asesor punya modul khusus untuk memeriksa kelengkapan berkas dan menginput hasil penilaian.

## Hasilnya
LSP SCADA App mempercepat siklus administrasi sertifikasi profesi di SMKN 2 Kuningan, mengurangi salah catat manual, dan membantu sekolah mendokumentasikan kelayakan kompetensi lulusan dengan lebih rapi.$md$,
  tech_stack = '["PHP","Laravel","MySQL","JavaScript","Bootstrap","Fullstack Web"]'::jsonb
WHERE id = '4c6eb465-7017-4fd6-96df-b57312f30f5b';

-- 6. Digital Bank Raksa
UPDATE public.projects
SET
  title = $md$Digital Bank Raksa$md$,
  category = 'Fintech & Enterprise',
  description = $md$Platform perbankan web untuk PT. BPR Raksa Wacana Agri Purnama: pembukaan rekening, deposito, pengaduan nasabah, dan pengajuan kredit.$md$,
  content = $md$Saya merancang dan mengembangkan **Digital Bank Raksa** untuk membantu **PT. BPR Raksa Wacana Agri Purnama** memindahkan layanan dasar perbankan ke web yang bisa diakses 24 jam. Platform ini dibuat supaya nasabah bisa mengurus administrasi perbankan dari HP tanpa harus selalu datang ke kantor cabang.

## Masalah di Lapangan
- Sebelumnya, nasabah harus meluangkan waktu antre di kantor cabang atau menunggu kunjungan *door-to-door* petugas lapangan untuk mengisi formulir fisik pembukaan rekening dan pengajuan kredit.
- Pengaduan nasabah dan berkas pengajuan kredit konsumtif sulit dilacak cepat karena belum terhubung langsung ke sistem evaluasi analis di kantor.

## Yang Saya Bangun
Saya membangun aplikasi web inti menggunakan **PHP**, **Laravel**, dan **MySQL** dengan validasi dokumen digital serta pengamanan data nasabah. Saya membuat alur pembukaan rekening tabungan dan pengajuan deposito secara mandiri, modul pengaduan nasabah yang terpantau statusnya, serta menghubungkan formulir pengajuan kredit langsung ke mesin penilai **Kredit Raksa Analytica** agar tim analis bisa menindaklanjuti berkas yang masuk tanpa proses ulang.

## Hasilnya
Platform ini sudah berjalan secara komersial di `https://e-digital-bank.rwap.co.id/` untuk Bank Raksa Indonesia, mengurangi waktu pengumpulan berkas lapangan, dan memberi akses layanan yang lebih ringkas bagi nasabah.$md$,
  tech_stack = '["PHP","Laravel","MySQL","REST API","JavaScript","Tailwind CSS"]'::jsonb
WHERE id = '964a97f1-fc9b-4e29-85ef-fd47cc965a66';

-- 7. Smart Coffee Monitoring (IoT)
UPDATE public.projects
SET
  title = $md$Smart Coffee Monitoring (IoT)$md$,
  category = 'IoT & Smart Systems',
  description = $md$Sistem pemantauan kebun kopi dan irigasi tetes otomatis berbasis ESP32, LoRa, dan dasbor Laravel untuk petani kopi.$md$,
  content = $md$Saya ikut mengembangkan **Smart Coffee Monitoring**, sebuah proyek riset yang menghubungkan perangkat sensor di kebun kopi dengan dasbor web pemantauan. Sistem ini ditujukan bagi petani kopi agar kondisi kelembapan tanah dan iklim mikro tanaman bisa dijaga tanpa harus dicek manual terus-menerus.

## Masalah di Lapangan
- Lahan perkebunan kopi umumnya berada jauh dari jangkauan Wi-Fi, sehingga sensor biasa kesulitan mengirim data ke server.
- Petani butuh peringatan cepat saat kondisi tanah terlalu kering atau suhu lingkungan berubah ekstrem sebelum tanaman terganggu.

## Yang Saya Bangun
Di sisi *hardware*, tim memasang mikrokontroler **ESP32/Arduino** dengan sensor kelembapan tanah, suhu, dan kelembapan udara yang terhubung lewat jaringan **LoRa** ke sistem irigasi tetes. Di sisi *software*, saya membangun dasbor web berbasis **Laravel**, **MySQL**, dan **JavaScript** untuk menampilkan grafik data sensor secara *real-time*, mengirim peringatan saat kondisi kritis, dan menyediakan tombol kendali irigasi jarak jauh.

## Hasilnya
Sistem ini membantu petani mengatur jadwal penyiraman tetes secara otomatis dan memantau kondisi kebun berbasis data sehingga pemakaian air lebih efisien.$md$,
  tech_stack = '["ESP32","Arduino","LoRa","IoT","Laravel","PHP","MySQL","JavaScript"]'::jsonb
WHERE id = '3e882d70-18a3-4ab8-ba4e-b5cd1d3c1c36';

-- 8. HaiPOS
UPDATE public.projects
SET
  title = $md$HaiPOS$md$,
  category = 'Fullstack & Web App',
  description = $md$Aplikasi kasir (Point-of-Sale) berbasis Laravel dan MySQL yang saya bangun mandiri untuk pencatatan transaksi dan stok toko ritel lokal.$md$,
  content = $md$Saya membangun **HaiPOS** secara mandiri sebagai aplikasi kasir (*Point-of-Sale*) ringan untuk pelaku usaha ritel lokal. Ide proyek ini muncul setelah melihat banyak toko kecil masih mencatat keluar-masuk barang dan nota penjualan di buku tulis.

## Masalah di Lapangan
- Pencatatan manual di buku tulis sering memicu selisih stok dan salah hitung uang saat tutup toko.
- Kasir toko butuh tampilan yang sangat ringkas dan cepat dipakai tanpa harus membeli perangkat mesin kasir yang mahal.

## Yang Saya Bangun
Saya merancang aplikasi *fullstack* berbasis **Laravel**, **PHP**, **MySQL**, dan **JavaScript** yang cukup dijalankan lewat browser biasa. Sistem ini menangani input keranjang belanja dan hitung kembalian secara cepat, otomatis memotong stok barang setiap kali transaksi selesai, dan menyajikan rekap omzet harian serta produk terlaris di dasbor pemilik toko.

## Hasilnya
HaiPOS memberi alternatif sistem kasir yang terjangkau dan gampang dioperasikan oleh pelaku UMKM untuk menggantikan pembukuan kertas harian.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Tailwind CSS","Fullstack Web"]'::jsonb
WHERE id = '4179be9a-c38d-4c92-8528-ad1682ff40d2';

-- 9. Plesiranku
UPDATE public.projects
SET
  title = $md$Plesiranku$md$,
  category = 'Fullstack & Web App',
  description = $md$Platform web wisata Kabupaten Kuningan dengan katalog destinasi, peta lokasi interaktif, dan ulasan pengunjung.$md$,
  content = $md$Saya membangun **Plesiranku** secara mandiri sebagai situs direktori wisata untuk memperkenalkan destinasi lokal di Kabupaten Kuningan, Jawa Barat. Proyek ini dibuat untuk membantu wisatawan menemukan lokasi wisata alam maupun kuliner daerah dalam satu halaman yang rapi.

## Masalah di Lapangan
- Informasi tempat wisata di Kuningan sering tersebar acak di berbagai postingan media sosial, sehingga pelancong kesulitan mencari jam buka, rute, dan gambaran lokasinya.
- Pengunjung butuh tampilan yang ringan dan nyaman dibuka langsung dari browser HP saat sudah berada di jalan.

## Yang Saya Bangun
Saya mengembangkan situs ini memakai **Laravel**, **PHP**, dan **MySQL** dengan tampilan *mobile-first* berbasis **Tailwind CSS** dan **JavaScript**. Saya menyusun katalog destinasi lengkap dengan galeri foto, peta titik lokasi interaktif untuk memudahkan navigasi, serta kolom ulasan dari pengunjung lain.

## Hasilnya
Plesiranku menjadi etalase digital yang rapi untuk mempromosikan potensi wisata Kabupaten Kuningan agar lebih mudah dijangkau pelancong dari luar daerah.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Tailwind CSS","Web Development"]'::jsonb
WHERE id = 'bd9e7beb-29a3-4fe4-bbe5-e89c481cf463';

-- 10. REThreee (Eco-Friendly Marketplace)
UPDATE public.projects
SET
  title = $md$REThreee (Eco-Friendly Marketplace)$md$,
  category = 'Fullstack & Web App',
  description = $md$Marketplace produk daur ulang ramah lingkungan; Juara 1 Business Plan Competition UNIKU & Top 20 Finalis Astra Vocapreneur 2023.$md$,
  content = $md$Saya ikut mendirikan (*co-founder*) dan membangun **REThreee**, sebuah *marketplace* digital yang mempertemukan pengrajin produk daur ulang dengan pembeli yang peduli lingkungan. Proyek ini berawal dari keresahan kami waktu masih duduk di bangku SMK melihat karya pengrajin lokal yang bagus tapi susah menembus pasar online.

## Masalah di Lapangan
- Pengrajin barang daur ulang belum punya kanal jualan khusus yang menonjolkan nilai ramah lingkungan dari produk mereka.
- Di sisi lomba kewirausahaan, kami harus membuktikan bahwa ide sosial ini masuk akal secara model bisnis, bukan cuma bagus di atas kertas.

## Yang Saya Bangun
Saya merancang antarmuka di **Figma** lalu membangun prototipe MVP *marketplace* menggunakan **Laravel**, **PHP**, **MySQL**, dan **JavaScript** lengkap dengan katalog produk dan profil pengrajin. Selain bagian teknis, saya ikut menyusun strategi *go-to-market* dan mempresentasikan model bisnisnya di hadapan dewan juri.

## Hasilnya
REThreee meraih **Juara 1 Business Plan Competition Universitas Kuningan (Maret 2023)** dan terpilih sebagai **Top 20 Finalis SMK se-Indonesia di program Astra Vocapreneur oleh PT Astra International Tbk (Juli 2023)** di Desa Sejahtera Astra Mangunan, Yogyakarta.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Figma","UI/UX Design"]'::jsonb
WHERE id = '0c46aa2a-a573-44bc-aea8-fa4dc3859113';

-- 11. Kredit Raksa Analytica
UPDATE public.projects
SET
  title = $md$Kredit Raksa Analytica$md$,
  category = 'Fintech & Enterprise',
  description = $md$Mesin analisis kelayakan kredit berbasis web untuk PT. BPR Raksa Wacana Agri Purnama untuk menghitung rasio keuangan dan rekomendasi plafon.$md$,
  content = $md$Saya merancang dan membangun **Kredit Raksa Analytica** sebagai aplikasi web analisis kelayakan kredit untuk **PT. BPR Raksa Wacana Agri Purnama**. Sistem ini membantu tim analis kredit bank memproses data keuangan calon debitur dengan hitungan yang terukur dan konsisten.

## Masalah di Lapangan
- Validasi berkas kredit konsumtif secara manual sebelumnya memakan waktu berhari-hari dan rawan perbedaan standar penilaian antar-analis.
- Menentukan batas plafon yang aman butuh hitungan silang yang teliti antara sisa pendapatan bersih nasabah dan nilai likuiditas jaminan agar tidak memicu kredit macet (NPL).

## Yang Saya Bangun
Saya membangun sistem ini menggunakan **PHP**, **Laravel**, dan **MySQL** dengan modul kalkulasi finansial di sisi *backend*. Aplikasi menghitung otomatis rasio utang terhadap pendapatan (*debt-to-income ratio*), mengecek riwayat finansial, dan menghitung nilai jaminan setelah penyesuaian (*haircut*) untuk mengeluarkan profil risiko serta rekomendasi batas plafon kredit yang paling aman di satu dasbor analis.

## Hasilnya
Proses peninjauan pengajuan kredit di PT. BPR Raksa Wacana Agri Purnama jauh lebih cepat dan terstruktur, membantu bank menyalurkan kredit konsumtif secara lebih aman dan tepat sasaran.$md$,
  tech_stack = '["PHP","Laravel","MySQL","Financial Analytics","Fullstack Web"]'::jsonb
WHERE id = 'cbb64db2-1305-4b0b-8500-65bfa5621629';

-- 12. SkillStreak (Update if exists, Insert if not exists; image_urls MUST be text[])
UPDATE public.projects
SET
  title = $md$SkillStreak — Platform Belajar Coding Gamifikasi$md$,
  category = 'Fullstack & Web App',
  description = $md$Platform belajar software engineering dengan sistem XP, daily streak, liga mingguan, dan evaluator kode langsung di browser.$md$,
  content = $md$Saya merancang dan membangun **SkillStreak** (`skillstreak.id`) sebagai platform belajar *software engineering* yang memadukan materi teknis dengan mekanik gamifikasi. Produk ini lahir dari pengamatan saya bahwa banyak orang berhenti belajar coding di tengah jalan karena prosesnya terasa sepi dan nggak kelihatan progresnya.

## Masalah di Lapangan
- Pemula sering kehilangan semangat karena cuma menonton video tutorial berjam-jam tanpa umpan balik langsung saat praktik.
- Urusan pasang *environment* di laptop masing-masing sering bikin orang menyerah duluan sebelum sempat menulis baris kode pertama.

## Yang Saya Bangun
Saya membangun aplikasinya memakai **Next.js**, **React**, **TypeScript**, dan **Tailwind CSS** supaya antarmukanya responsif. Di sisi *backend*, saya memakai **Prisma ORM**, **PostgreSQL**, dan **Supabase** untuk mengelola sistem reward **XP & Leveling**, pencatat **Daily Streak**, papan peringkat **Liga Mingguan**, serta evaluator kode yang bisa langsung menjalankan dan menguji jawaban di browser.

## Hasilnya
SkillStreak saat ini sedang memasuki tahap peluncuran **versi Beta** di `https://skillstreak.id` sebagai produk utama saya untuk membantu pembelajar coding membangun kebiasaan latihan harian yang konsisten.$md$,
  image_url = 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png',
  tech_stack = '["Next.js","React","TypeScript","Tailwind CSS","Prisma","PostgreSQL","Supabase"]'::jsonb,
  client = 'Personal / Startup',
  year = '2026',
  link = 'https://skillstreak.id',
  image_urls = ARRAY['https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png']::text[],
  order_index = 0
WHERE link = 'https://skillstreak.id'
   OR title LIKE 'SkillStreak%';

INSERT INTO public.projects (
  title,
  category,
  description,
  content,
  image_url,
  tech_stack,
  client,
  year,
  link,
  github_url,
  image_urls,
  order_index
)
SELECT
  $md$SkillStreak — Platform Belajar Coding Gamifikasi$md$,
  'Fullstack & Web App',
  $md$Platform belajar software engineering dengan sistem XP, daily streak, liga mingguan, dan evaluator kode langsung di browser.$md$,
  $md$Saya merancang dan membangun **SkillStreak** (`skillstreak.id`) sebagai platform belajar *software engineering* yang memadukan materi teknis dengan mekanik gamifikasi. Produk ini lahir dari pengamatan saya bahwa banyak orang berhenti belajar coding di tengah jalan karena prosesnya terasa sepi dan nggak kelihatan progresnya.

## Masalah di Lapangan
- Pemula sering kehilangan semangat karena cuma menonton video tutorial berjam-jam tanpa umpan balik langsung saat praktik.
- Urusan pasang *environment* di laptop masing-masing sering bikin orang menyerah duluan sebelum sempat menulis baris kode pertama.

## Yang Saya Bangun
Saya membangun aplikasinya memakai **Next.js**, **React**, **TypeScript**, dan **Tailwind CSS** supaya antarmukanya responsif. Di sisi *backend*, saya memakai **Prisma ORM**, **PostgreSQL**, dan **Supabase** untuk mengelola sistem reward **XP & Leveling**, pencatat **Daily Streak**, papan peringkat **Liga Mingguan**, serta evaluator kode yang bisa langsung menjalankan dan menguji jawaban di browser.

## Hasilnya
SkillStreak saat ini sedang memasuki tahap peluncuran **versi Beta** di `https://skillstreak.id` sebagai produk utama saya untuk membantu pembelajar coding membangun kebiasaan latihan harian yang konsisten.$md$,
  'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png',
  '["Next.js","React","TypeScript","Tailwind CSS","Prisma","PostgreSQL","Supabase"]'::jsonb,
  'Personal / Startup',
  '2026',
  'https://skillstreak.id',
  '',
  ARRAY['https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png']::text[],
  0
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects
  WHERE link = 'https://skillstreak.id'
     OR title LIKE 'SkillStreak%'
);

COMMIT;
