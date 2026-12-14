-- =============================================================================
-- ghiffa.dev — Revamp 11 Existing Projects + Insert Flagship SkillStreak (Idempotent)
-- Generated: 2026-12-15
-- Instructions:
--   1. Jalankan seluruh script ini di Supabase SQL Editor.
--   2. 11 project existing di-UPDATE by id (category, description, content, tech_stack),
--      sambil mempertahankan penuh image_url, client, year, link, github_url, order_index asli.
--   3. Project #12 (SkillStreak) di-INSERT secara idempotent (WHERE NOT EXISTS).
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- PART 1: Revamp 11 Existing Projects (by UUID)
-- -----------------------------------------------------------------------------

UPDATE public.projects
SET
  title = $md$AgriNex Smart Drip System$md$,
  category = 'IoT & Smart Systems',
  description = $md$Platform irigasi presisi berbasis IoT dengan jaringan sensor ESP32/LoRa, dasbor monitoring real-time Laravel 12, dan kontrol katup otomatis.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya merancang dan mengembangkan **AgriNex Smart Drip** sebagai platform irigasi presisi skala produksi yang menjembatani jaringan sensor tertanam (*embedded hardware*) dengan dasbor pemantauan serta kendali berbasis web. Proyek ini lahir dari kebutuhan menghadirkan sistem penyiraman terukur bagi operasional pertanian agar tidak lagi bergantung pada perkiraan manual.

## Tantangan Utama
- **Sinkronisasi Node LoRa:** Mengatasi *race condition* pada FreeRTOS yang sebelumnya menyebabkan interupsi komunikasi antar-node sensor terlewat.
- **Konsistensi Zona Waktu:** Menyelaraskan data historis (+7 jam) dan menegakkan standar `Asia/Jakarta` (WIB) di seluruh lapisan sistem.
- **Adaptasi Basis Data Produksi & UI:** Menangani *schema drift* pada migrasi produksi serta memperbaiki konflik `x-transition` Alpine.js yang sempat memicu layar modal kosong.

## Solusi & Arsitektur Teknis
Di sisi perangkat keras, saya menggunakan mikrokontroler **ESP32** yang terhubung dalam jaringan **LoRa Mesh** untuk membaca sensor kelembapan tanah, suhu, kelembapan udara, dan intensitas cahaya, lalu menggerakkan katup solenoid secara otomatis melalui relai. Di sisi perangkat lunak, saya membangun API dan logika bisnis menggunakan **Laravel 12**, **MySQL** untuk data *time-series*, **Laravel Reverb (WebSocket)** untuk *streaming* telemetri *real-time*, serta antarmuka reaktif **Alpine.js** dan **Tailwind CSS**.

## Fitur Utama & Peran Saya
- **Monitoring Telemetri Real-Time:** Menyajikan aliran data sensor langsung ke dasbor operator melalui WebSocket tanpa perlu memuat ulang halaman.
- **Penjadwalan & Otomatisasi Irigasi:** Mengatur penyiraman otomatis berbasis jadwal maupun ambang batas kelembapan tanah.
- **WebSerial Firmware Flasher:** Membangun alat pembaruan firmware ESP32 langsung dari browser via WebSerial API tanpa memerlukan IDE tambahan.
- **Analitik Historis & Manajemen Perangkat:** Menyediakan grafik data historis dengan filter dinamis dan pemantauan status multi-perangkat.

## Dampak & Pencapaian
Sistem ini telah di-deploy pada lingkungan produksi di `smartdrip-system.agrinex.io` (dengan kode sumber di `github.com/ghiffa08/agrinex-web`) untuk mendukung operasional pertanian berbasis data, menekan pemborosan air, dan meningkatkan konsistensi hasil panen.$md$,
  tech_stack = '["ESP32","LoRa","Arduino","FreeRTOS","WebSerial API","Laravel 12","Alpine.js","Tailwind CSS","WebSocket","Reverb","MySQL"]'::jsonb
WHERE id = '9415be69-677e-45cc-95c2-00dcfb3904ae';

UPDATE public.projects
SET
  title = $md$PASTII - Platform Absensi HIMA-TI$md$,
  category = 'Mobile & IoT',
  description = $md$Aplikasi absensi modern HIMA-TI UNIKU berbasis Flutter dan Supabase dengan GPS geofencing, autentikasi biometrik, dan dukungan offline-first.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya membangun **PASTII (Platform Absensi HIMA-TI)** untuk menggantikan pencatatan kehadiran berbasis kertas di lingkungan HIMA-TI Universitas Kuningan. Sistem ini dirancang khusus untuk menghilangkan celah kecurangan titip absen sekaligus mempermudah panitia acara dalam merekap data kehadiran anggota.

## Tantangan Utama
- **Validasi Kehadiran Fisik:** Memastikan peserta benar-benar berada di lokasi kegiatan tanpa mudah dimanipulasi.
- **Keterbatasan Koneksi di Lokasi Acara:** Kegiatan organisasi sering berlangsung di area dengan sinyal seluler yang tidak stabil, sehingga pencatatan harus tetap berjalan secara *offline-first*.

## Solusi & Arsitektur Teknis
Saya mengembangkan aplikasi lintas platform menggunakan **Flutter** (Android serta **Web PWA** untuk pengguna iOS) dengan manajemen *state* **Riverpod**. Di sisi *backend*, saya memanfaatkan **Supabase** untuk basis data dan autentikasi, **Deno Edge Functions** untuk logika *serverless*, serta **Firebase Cloud Messaging (FCM)** untuk notifikasi pengingat acara secara *real-time*.

## Fitur Utama & Peran Saya
- **GPS Geofencing & Maps:** Memvalidasi koordinat lokasi pengguna saat *check-in* dan menampilkan riwayat absensi lengkap dengan visualisasi peta statis.
- **Keamanan Biometrik:** Mengintegrasikan autentikasi sidik jari atau Face ID untuk melindungi akun dari penggunaan oleh orang lain.
- **Arsitektur Offline-First & Ekspor Laporan:** Mendukung perekaman absensi saat koneksi terputus serta menyediakan fitur ekspor laporan kehadiran instan bagi panitia.

## Dampak & Pencapaian
Platform ini aktif digunakan oleh pengurus dan anggota HIMA-TI UNIKU melalui `pastii-hima-ti.vercel.app`, berhasil menekan budaya titip absen melalui akuntabilitas berbasis teknologi, dan memangkas waktu rekapitulasi panitia.$md$,
  tech_stack = '["Flutter","Dart","Riverpod","Supabase","Deno Edge Functions","Firebase Cloud Messaging","GPS Geofencing","Biometric Auth","Maps API","PWA"]'::jsonb
WHERE id = '0bdd376e-49b4-4345-a20e-ea286ae347be';

UPDATE public.projects
SET
  title = $md$Game Edukasi Harta Karun Angka$md$,
  category = 'Game & EdTech',
  description = $md$Game edukasi RPG interaktif bertema matematika yang meraih Juara 2 kompetisi internasional DMGC 2025 dan tercatat resmi di HAKI Kemenkumham.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya turut merancang dan mengembangkan **Harta Karun Angka**, sebuah *game* edukasi berbasis *Role-Playing Game* (RPG) untuk membantu siswa memahami konsep barisan dan deret aritmetika secara menyenangkan. Proyek ini berangkat dari keinginan mengubah persepsi siswa bahwa matematika adalah pelajaran yang kaku dan membosankan.

## Tantangan Utama
- **Menyeimbangkan Edukasi dan Hiburan:** Merancang mekanik permainan agar konsep matematika menyatu secara alami dengan alur petualangan, bukan terasa seperti soal ujian yang ditempelkan.
- **Umpan Balik Progresif:** Memastikan tantangan disusun bertahap sehingga siswa tetap termotivasi tanpa merasa kewalahan di level awal.

## Solusi & Arsitektur Teknis
Saya bersama tim merancang struktur level RPG yang menyajikan soal barisan dan deret sebagai teka-teki penjelajahan. Setiap jawaban siswa langsung divalidasi oleh sistem untuk memberikan umpan balik instan dan rasa pencapaian (*sense of accomplishment*) saat misi terselesaikan.

## Fitur Utama & Peran Saya
- **Mekanik Petualangan RPG:** Merancang alur permainan, sistem tantangan bertahap, serta interaksi antarmuka yang ramah bagi pelajar.
- **Kurasi Konten Matematika Interaktif:** Mengintegrasikan materi barisan dan deret aritmetika ke dalam skenario pencarian harta karun.
- **Pengelolaan Registrasi HAKI:** Mengawal proses dokumentasi dan pendaftaran Hak Kekayaan Intelektual secara resmi.

## Dampak & Pencapaian
Game ini berhasil meraih **Juara 2 di ajang The International Digital Mathematics Game Competition (DMGC) 2025** dan resmi terdaftar sebagai Hak Cipta di Direktorat Jenderal Kekayaan Intelektual (DJKI/DGIP) Kemenkumham RI dengan nomor registrasi **EC002025094494** (Juli 2025).$md$,
  tech_stack = '["Game Development","Educational Technology","RPG Design","Gamification","Copyright IP"]'::jsonb
WHERE id = '648069f7-ca3b-4b21-a151-0244bae5b6d7';

UPDATE public.projects
SET
  title = $md$HIMA-TI Official Website$md$,
  category = 'Fullstack & Web App',
  description = $md$Portal resmi HIMA-TI Universitas Kuningan yang dilengkapi asisten AI Aira, etalase produk divisi, dashboard organisasi, dan portal aspirasi anggota.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya mengembangkan situs web resmi **HIMA-TI (Himpunan Mahasiswa Teknik Informatika) Kabinet Perkasa, Universitas Kuningan** sebagai pusat informasi digital, publikasi program kerja, dan interaksi anggota. Sebelumnya, informasi struktur organisasi, kegiatan, dan layanan mahasiswa tersebar di berbagai kanal yang kurang terpusat.

## Tantangan Utama
- **Akses Informasi Organisasi yang Cepat:** Mahasiswa baru dan pihak eksternal membutuhkan cara instan untuk menanyakan informasi seputar Kabinet Perkasa, divisi, maupun kontak resmi.
- **Pemisahan Akses Publik & Internal:** Mengelola halaman informasi publik sekaligus portal khusus anggota terautentikasi dalam satu aplikasi yang aman.

## Solusi & Arsitektur Teknis
Saya membangun aplikasi web modern menggunakan **Next.js**, **React**, dan **TypeScript** dengan dukungan *Server-Side Rendering* (SSR) agar performa muat halaman cepat dan ramah mesin pencari. Saya juga mengintegrasikan asisten cerdas berbasis AI (**Aira**) serta kontrol akses berbasis peran (*role-based access control*) untuk pengelolaan internal.

## Fitur Utama & Peran Saya
- **Aira AI Assistant:** Mengintegrasikan *chatbot* pintar untuk menjawab pertanyaan pengunjung mengenai Kabinet Perkasa, struktur divisi, dan kontak organisasi.
- **Dashboard Organisasi & Etalase Produk:** Menampilkan profil kepengurusan, visualisasi statistik kegiatan secara *real-time*, dan katalog produk/layanan karya HIMA-TI.
- **Portal Aspirasi & Portal Anggota:** Menyediakan saluran penyampaian saran mahasiswa serta ruang manajemen internal berbasis autentikasi.

## Dampak & Pencapaian
Situs ini beroperasi aktif di `hima-ti.uniku.ac.id` sebagai wajah digital resmi HIMA-TI Universitas Kuningan, meningkatkan transparansi informasi organisasi, dan mempermudah komunikasi antara pengurus, mahasiswa, dan publik.$md$,
  tech_stack = '["Next.js","React","TypeScript","Tailwind CSS","SSR","AI Chatbot","Authentication","Analytics"]'::jsonb
WHERE id = 'b91dcc5e-2969-4c43-8239-7476d8f028c6';

UPDATE public.projects
SET
  title = $md$LSP SCADA APP$md$,
  category = 'Industrial Automation',
  description = $md$Platform digitalisasi alur sertifikasi profesi siswa di LSP-P1 SMKN 2 Kuningan, mencakup pengajuan peserta hingga modul penilaian asesor real-time.$md$,
  content = $md$## Ringkasan & Latar Belakang
Sebagai pengembang web untuk **LSP-P1 SMKN 2 Kuningan**, saya merancang dan membangun **LSP SCADA App** guna mendigitalisasi seluruh alur sertifikasi kompetensi profesi siswa. Sebelum platform ini hadir, proses pendaftaran peserta, pengumpulan berkas persyaratan, hingga rekap penilaian asesor masih dilakukan secara manual berbasis kertas.

## Tantangan Utama
- **Kompleksitas Alur Sertifikasi LSP:** Menyelaraskan tahapan pengajuan siswa, verifikasi berkas administrasi, dan penilaian asesor ke dalam satu alur kerja digital yang tertib.
- **Transparansi Status Aplikasi:** Peserta uji kompetensi membutuhkan kejelasan status verifikasi dokumen mereka tanpa harus bolak-balik bertanya ke ruang sekretariat.

## Solusi & Arsitektur Teknis
Saya membangun aplikasi web berbasis arsitektur **Laravel** dan **MySQL** dengan pemisahan hak akses antara siswa (peserta uji), admin LSP, dan asesor kompetensi. Seluruh berkas persyaratan dikelola secara terpusat sehingga proses peninjauan dan pencatatan hasil asesmen berjalan terstruktur.

## Fitur Utama & Peran Saya
- **Pengajuan & Unggah Dokumen Mandiri:** Memfasilitasi siswa mendaftar skema sertifikasi dan mengunggah dokumen persyaratan secara daring.
- **Pelacakan Status Real-Time:** Memberikan informasi tahapan verifikasi aplikasi secara transparan langsung dari akun peserta.
- **Modul Penilaian Asesor:** Menyediakan antarmuka khusus bagi asesor untuk memverifikasi kelengkapan berkas dan menginput hasil evaluasi kompetensi secara efisien.

## Dampak & Pencapaian
LSP SCADA App mempercepat siklus administrasi sertifikasi profesi di SMKN 2 Kuningan, mengurangi kesalahan pencatatan manual, dan mendukung sekolah dalam mencetak lulusan dengan kualifikasi kompetensi yang terdokumentasi rapi.$md$,
  tech_stack = '["PHP","Laravel","MySQL","JavaScript","Bootstrap","Fullstack Web"]'::jsonb
WHERE id = '4c6eb465-7017-4fd6-96df-b57312f30f5b';

UPDATE public.projects
SET
  title = $md$Digital Bank Raksa$md$,
  category = 'Fintech & Enterprise',
  description = $md$Platform perbankan digital untuk PT. BPR Raksa Wacana Agri Purnama yang menangani pembukaan rekening, deposito, pengaduan nasabah, dan pengajuan kredit online.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya merancang dan mengembangkan **Digital Bank Raksa** untuk mentransformasi layanan perbankan konvensional PT. BPR Raksa Wacana Agri Purnama ke dalam ekosistem web yang dapat diakses 24/7. Proyek ini menjawab kebutuhan nasabah agar tidak lagi harus mengantre di kantor cabang atau menunggu kunjungan *door-to-door* tim marketing hanya untuk menyerahkan berkas administrasi.

## Tantangan Utama
- **Digitalisasi Formulir Perbankan yang Kompleks:** Mengubah proses pembukaan rekening tabungan, deposito, dan pengaduan nasabah yang padat dokumen menjadi alur daring yang tetap intuitif.
- **Integrasi Sistem Analisis Kredit:** Menghubungkan data pengajuan kredit konsumtif dari portal nasabah langsung ke sistem penilaian risiko di *backend*.

## Solusi & Arsitektur Teknis
Saya membangun sistem inti menggunakan **PHP** dan **Laravel** dengan basis data **MySQL**, dilengkapi validasi berkas digital dan kontrol keamanan data nasabah. Untuk alur pengajuan kredit konsumtif, saya merancang integrasi langsung antara Digital Bank Raksa dengan mesin analitis **Kredit Raksa Analytica** agar tim analis dapat menindaklanjuti berkas yang masuk secara instan.

## Fitur Utama & Peran Saya
- **Pembukaan Rekening & Deposito Online:** Merancang alur pengisian data dan unggah dokumen persyaratan nasabah secara mandiri tanpa perlu hadir ke kantor cabang.
- **Layanan Pengaduan Nasabah Terpusat:** Membangun modul pelaporan dan pelacakan pengaduan nasabah yang transparan dan terdokumentasi.
- **Pengajuan Kredit Terintegrasi:** Menghubungkan formulir pengajuan kredit daring langsung ke *pipeline* evaluasi Kredit Raksa Analytica.

## Dampak & Pencapaian
Platform ini aktif digunakan secara komersial melalui `e-digital-bank.rwap.co.id` untuk Bank Raksa Indonesia, memangkas waktu pengumpulan berkas lapangan, dan menghadirkan akses layanan perbankan yang ringkas bagi nasabah.$md$,
  tech_stack = '["PHP","Laravel","MySQL","REST API","JavaScript","Tailwind CSS"]'::jsonb
WHERE id = '964a97f1-fc9b-4e29-85ef-fd47cc965a66';

UPDATE public.projects
SET
  title = $md$Smart Coffee Monitoring (IoT)$md$,
  category = 'IoT & Smart Systems',
  description = $md$Sistem irigasi tetes dan pemantauan kondisi kebun kopi berbasis ESP32, LoRa, dan dasbor Laravel real-time untuk meningkatkan produktivitas petani.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya turut mengembangkan **Smart Coffee Monitoring**, sebuah proyek riset yang menghubungkan perangkat keras tertanam (*atoms*) dengan dasbor web (*bits*) untuk membantu petani kopi memantau kondisi lahan dan mengotomatisasi irigasi tetes. Proyek ini dilatarbelakangi oleh kebutuhan menjaga kestabilan kelembapan tanah dan iklim mikro tanaman kopi tanpa pemantauan manual terus-menerus.

## Tantangan Utama
- **Konektivitas Area Perkebunan:** Lahan perkebunan kopi sering berada jauh dari jangkauan jaringan Wi-Fi standar sehingga membutuhkan transmisi jarak jauh yang hemat daya.
- **Peringatan Kondisi Kritis:** Petani memerlukan notifikasi cepat ketika kelembapan tanah atau suhu lingkungan melewati batas aman tanaman.

## Solusi & Arsitektur Teknis
Di sisi perangkat keras, tim mengintegrasikan mikrokontroler **ESP32/Arduino** dengan sensor kelembapan tanah, suhu, dan kelembapan udara, serta modul komunikasi **LoRa** untuk pengiriman data jarak jauh. Di sisi perangkat lunak, saya mengembangkan dasbor pemantauan berbasis **Laravel**, **MySQL**, dan **JavaScript** untuk memvisualisasikan data sensor dan mengendalikan sistem irigasi tetes secara jarak jauh.

## Fitur Utama & Peran Saya
- **Integrasi Sensor & Kontrol Irigasi:** Menghubungkan pembacaan sensor lingkungan dengan logika aktuasi irigasi tetes otomatis.
- **Dasbor Monitoring & Analitik:** Menyajikan visualisasi data kondisi kebun secara *real-time* beserta riwayat perubahannya.
- **Antarmuka Kendali & Peringatan:** Menyediakan tombol kontrol jarak jauh serta sistem peringatan dini untuk kondisi lahan yang kritis.

## Dampak & Pencapaian
Sistem ini berhasil meningkatkan efisiensi pengelolaan air dan produktivitas petani kopi melalui penjadwalan irigasi otomatis serta pemantauan lingkungan lahan berbasis data.$md$,
  tech_stack = '["ESP32","Arduino","LoRa","IoT","Laravel","PHP","MySQL","JavaScript"]'::jsonb
WHERE id = '3e882d70-18a3-4ab8-ba4e-b5cd1d3c1c36';

UPDATE public.projects
SET
  title = $md$HaiPOS$md$,
  category = 'Fullstack & Web App',
  description = $md$Aplikasi Point-of-Sale (POS) berbasis Laravel dan MySQL yang saya bangun secara mandiri untuk digitalisasi transaksi dan stok bisnis ritel lokal.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya mengembangkan **HaiPOS** secara mandiri sebagai aplikasi *Point-of-Sale* (POS) yang ditujukan bagi pelaku usaha ritel lokal. Proyek ini lahir dari pengamatan langsung terhadap toko-toko kecil yang masih mencatat transaksi penjualan dan keluar-masuk stok barang di buku tulis, sehingga rawan selisih hitungan saat tutup toko.

## Tantangan Utama
- **Antarmuka Ramah Operator Non-Teknis:** Kasir toko lokal membutuhkan alur transaksi yang sangat cepat, jelas, dan minim langkah agar tidak menghambat antrean pembeli.
- **Biaya Implementasi Terjangkau:** Pelaku UMKM membutuhkan solusi kasir yang ringan dijalankan tanpa memerlukan perangkat keras kasir yang mahal.

## Solusi & Arsitektur Teknis
Saya merancang aplikasi *fullstack* berbasis **Laravel**, **PHP**, dan **MySQL** dengan interaksi kasir yang responsif menggunakan **JavaScript**. Struktur basis data dirancang untuk menjaga konsistensi pemotongan stok otomatis setiap kali transaksi penjualan selesai dicatat.

## Fitur Utama & Peran Saya
- **Pemrosesan Transaksi Real-Time:** Merancang layar kasir yang cepat untuk mencatat keranjang belanja, menghitung kembalian, dan menyimpan riwayat struk.
- **Manajemen Inventaris & Stok:** Mengotomatiskan pembaruan jumlah stok barang saat terjadi penjualan maupun penambahan stok masuk.
- **Dasbor Analitik Penjualan:** Menyajikan ringkasan omzet harian, produk terlaris, dan laporan penjualan untuk pemilik usaha.

## Dampak & Pencapaian
HaiPOS memberikan solusi sistem kasir yang terjangkau dan praktis bagi bisnis ritel lokal untuk menggantikan pencatatan manual berbasis kertas, sehingga pemilik usaha dapat memantau arus barang dan penjualan dengan lebih akurat.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Tailwind CSS","Fullstack Web"]'::jsonb
WHERE id = '4179be9a-c38d-4c92-8528-ad1682ff40d2';

UPDATE public.projects
SET
  title = $md$Plesiranku$md$,
  category = 'Fullstack & Web App',
  description = $md$Platform web pariwisata daerah Kuningan, Jawa Barat yang menyajikan katalog destinasi, pemetaan lokasi interaktif, dan ulasan pengunjung.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya membangun **Plesiranku** secara mandiri sebagai platform web pariwisata yang mempromosikan berbagai destinasi wisata unggulan di Kabupaten Kuningan, Jawa Barat. Ide ini berangkat dari fakta bahwa banyak potensi wisata lokal yang menarik namun informasinya tersebar tidak terstruktur di media sosial, sehingga menyulitkan wisatawan saat merencanakan perjalanan.

## Tantangan Utama
- **Kurasi Informasi Destinasi yang Akurat:** Mengumpulkan dan menyusun data lokasi, deskripsi, serta galeri foto destinasi lokal agar mudah dijelajahi wisatawan.
- **Pengalaman Mobile-First:** Sebagian besar pelancong mengakses informasi wisata langsung dari ponsel saat sudah berada di perjalanan.

## Solusi & Arsitektur Teknis
Saya mengembangkan platform ini menggunakan **Laravel**, **PHP**, dan **MySQL** di sisi *backend*, serta **Tailwind CSS** dan **JavaScript** untuk menghadirkan antarmuka *mobile-first* yang ringan dan responsif. Informasi geografis tiap destinasi diintegrasikan dengan pemetaan lokasi interaktif untuk mempermudah navigasi pengunjung.

## Fitur Utama & Peran Saya
- **Katalog Destinasi Terkurasi:** Menyediakan daftar destinasi wisata Kuningan lengkap dengan informasi fasilitas, lokasi, dan galeri foto.
- **Pemetaan Lokasi & Ulasan Pengunjung:** Membantu wisatawan melihat titik lokasi destinasi dan membaca pengalaman dari pengunjung sebelumnya.
- **Desain Responsif Mobile-First:** Memastikan seluruh halaman tetap nyaman dibuka pada layar ponsel dengan koneksi standar.

## Dampak & Pencapaian
Plesiranku turut memperkenalkan potensi pariwisata daerah Kuningan melalui kanal digital yang terstruktur serta mendukung ekosistem ekonomi wisata lokal.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Tailwind CSS","Web Development"]'::jsonb
WHERE id = 'bd9e7beb-29a3-4fe4-bbe5-e89c481cf463';

UPDATE public.projects
SET
  title = $md$REThreee (Eco-Friendly Marketplace)$md$,
  category = 'Fullstack & Web App',
  description = $md$Platform marketplace digital untuk pengrajin produk daur ulang dan ramah lingkungan; Juara 1 Business Plan Competition & Finalis 20 Besar Astra Vocapreneur.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya ikut mendirikan (*co-founder*) dan membangun **REThreee**, sebuah konsep sekaligus *Minimum Viable Product* (MVP) *marketplace* digital yang menghubungkan pengrajin produk daur ulang dengan pembeli yang peduli terhadap kelestarian lingkungan. Proyek ini lahir dari keresahan sederhana saat masih duduk di bangku SMK mengenai sulitnya pengrajin produk *eco-friendly* menjangkau pasar yang lebih luas.

## Tantangan Utama
- **Menjembatani Pengrajin Lokal ke Pasar Digital:** Banyak pengrajin daur ulang memiliki karya berkualitas namun belum memiliki kanal penjualan daring yang terkurasi khusus bertema keberlanjutan.
- **Validasi Model Bisnis Sosial:** Merancang model bisnis yang tidak hanya berdampak bagi lingkungan, tetapi juga layak secara ekonomi di hadapan juri dan mitra industri.

## Solusi & Arsitektur Teknis
Sebagai *co-founder* sekaligus pengembang *fullstack*, saya merancang antarmuka pengguna di **Figma** dan membangun platform MVP menggunakan **Laravel**, **PHP**, **MySQL**, dan **JavaScript**. Di luar aspek teknis, saya juga terlibat aktif menyusun strategi *go-to-market* dan narasi dampak sosial platform.

## Fitur Utama & Peran Saya
- **Pengembangan MVP Marketplace:** Membangun katalog produk daur ulang, profil pengrajin, dan alur transaksi dasar dari nol.
- **Desain UI/UX & Strategi Digital:** Merancang identitas visual serta pengalaman belanja yang menonjolkan nilai ekonomi sirkular.
- **Penyusunan Model Bisnis & Pitching:** Merumuskan strategi bisnis untuk dipresentasikan pada ajang kompetisi kewirausahaan.

## Dampak & Pencapaian
REThreee berhasil meraih **Juara 1 Business Plan Competition Universitas Kuningan (Maret 2023)** dan terpilih sebagai **Top 20 Finalis SMK se-Indonesia dalam program Astra Vocapreneur oleh PT Astra International Tbk (Juli 2023)** di Desa Sejahtera Astra Mangunan, Yogyakarta.$md$,
  tech_stack = '["Laravel","PHP","MySQL","JavaScript","Figma","UI/UX Design"]'::jsonb
WHERE id = '0c46aa2a-a573-44bc-aea8-fa4dc3859113';

UPDATE public.projects
SET
  title = $md$Kredit Raksa Analytica$md$,
  category = 'Fintech & Enterprise',
  description = $md$Sistem analisis kelayakan kredit berbasis web untuk PT. BPR Raksa Wacana Agri Purnama yang mengotomatisasi kalkulasi risiko dan rekomendasi plafon kredit.$md$,
  content = $md$## Ringkasan & Latar Belakang
Saya merancang dan membangun **Kredit Raksa Analytica** untuk mengatasi hambatan utama dalam proses pengajuan kredit konsumtif tradisional di **PT. BPR Raksa Wacana Agri Purnama**, yaitu lamanya waktu validasi berkas dan potensi bias subjektif dalam penilaian manual. Aplikasi ini berfungsi sebagai mesin analisis kelayakan kredit berbasis web yang memproses indikator keuangan calon nasabah secara cepat dan objektif.

## Tantangan Utama
- **Objektivitas Penilaian Kapasitas Bayar:** Mengubah proses peninjauan manual yang memakan waktu berhari-hari menjadi kalkulasi berbasis data yang konsisten.
- **Penentuan Plafon Kredit yang Aman:** Menyeimbangkan kebutuhan pengajuan nasabah dengan batas aman likuiditas bank serta nilai jaminan riil.

## Solusi & Arsitektur Teknis
Saya membangun aplikasi ini menggunakan **PHP**, **Laravel**, dan **MySQL** dengan modul komputasi finansial di sisi *backend*. Sistem mengalkulasi rasio utang terhadap pendapatan (*debt-to-income ratio*), melacak riwayat finansial, serta menghitung nilai likuiditas agunan yang disesuaikan (*haircut*) untuk menghasilkan profil risiko dan rekomendasi nominal plafon kredit.

## Fitur Utama & Peran Saya
- **Analisis Kapasitas Bayar Otomatis:** Memproses indikator keuangan calon nasabah untuk memetakan profil risiko dan menekan potensi kredit bermasalah (NPL) sejak tahap awal.
- **Algoritma Rekomendasi Plafon Ideal:** Melakukan kalkulasi silang antara nilai pasar agunan setelah *haircut* dengan sisa pendapatan bersih nasabah guna menentukan batas nominal kredit yang rasional.
- **Dasbor Peninjauan Kredit Dinamis:** Mengintegrasikan seluruh alur evaluasi ke dalam satu dasbor terpusat bagi tim analis bank.

## Dampak & Pencapaian
Kredit Raksa Analytica memangkas birokrasi peninjauan pengajuan kredit dari hitungan hari menjadi jauh lebih ringkas, membantu PT. BPR Raksa Wacana Agri Purnama menyalurkan kredit konsumtif secara lebih aman, efisien, dan tepat sasaran.$md$,
  tech_stack = '["PHP","Laravel","MySQL","Financial Analytics","Fullstack Web"]'::jsonb
WHERE id = 'cbb64db2-1305-4b0b-8500-65bfa5621629';

-- -----------------------------------------------------------------------------
-- PART 2: Insert New Flagship Project #12 — SkillStreak (Idempotent)
-- -----------------------------------------------------------------------------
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
  $md$Platform belajar software engineering bergaya gamifikasi dengan sistem XP, daily streak, liga mingguan, dan evaluator kode langsung di browser.$md$,
  $md$## Ringkasan & Latar Belakang
Saya merancang dan membangun **SkillStreak** (`skillstreak.id`) sebagai platform belajar *software engineering* berbasis gamifikasi. Proyek ini lahir dari pengamatan bahwa banyak pembelajar pemrograman berhenti di tengah jalan bukan karena materinya terlalu sulit, melainkan karena proses belajarnya terasa monoton, pasif, dan tidak memberikan umpan balik progres yang nyata.

## Tantangan Utama
- **Menjaga Konsistensi Pembelajar Mandiri:** Bagaimana mengubah latihan ngoding yang sering terasa berat menjadi kebiasaan harian yang menyenangkan tanpa kehilangan kedalaman teknis.
- **Mengurangi Friksi Setup Environment:** Pemula sering menyerah sebelum mulai menulis kode karena kesulitan melakukan konfigurasi *environment* lokal di perangkat masing-masing.

## Solusi & Arsitektur Teknis
Saya membangun aplikasi web modern menggunakan **Next.js**, **React**, **TypeScript**, dan **Tailwind CSS** untuk antarmuka yang cepat dan responsif. Di sisi *backend* dan persistensi data, saya mengandalkan **Prisma ORM** dengan **PostgreSQL** serta layanan **Supabase** untuk mengelola progres XP pengguna, pencatatan *streak* harian, papan peringkat liga, dan modul evaluasi kode langsung di browser.

## Fitur Utama & Peran Saya
- **Sistem Reward XP & Leveling:** Mengonversi setiap modul yang diselesaikan dan tantangan kode yang dipecahkan menjadi poin pengalaman dan kenaikan level profil.
- **Mesin Daily Streak & Liga Mingguan:** Mendorong akuntabilitas latihan harian serta menghadirkan kompetisi sehat antar-pembelajar lewat papan peringkat mingguan.
- **Evaluator Kode Langsung di Browser:** Memungkinkan pengguna menulis, mengeksekusi, dan memvalidasi solusi kode secara *real-time* tanpa berpindah aplikasi.

## Dampak & Pencapaian
SkillStreak saat ini dikembangkan menuju peluncuran fase Beta sebagai produk unggulan (*flagship*) untuk membantu developer pemula hingga menengah membangun kebiasaan ngoding yang konsisten dan terukur.$md$,
  'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png',
  '["Next.js","React","TypeScript","Tailwind CSS","Prisma","PostgreSQL","Supabase"]'::jsonb,
  'Personal / Startup',
  '2026',
  'https://skillstreak.id',
  '',
  '["https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png"]'::jsonb,
  0
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects
  WHERE link = 'https://skillstreak.id'
     OR title = $md$SkillStreak — Platform Belajar Coding Gamifikasi$md$
);

COMMIT;
