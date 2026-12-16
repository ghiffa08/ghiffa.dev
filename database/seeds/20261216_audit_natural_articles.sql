-- =============================================================================
-- ghiffa.dev — Natural Editorial Audit: 10 Articles (Idempotent, All Published)
-- Generated: 2026-12-16
-- Notes:
--   1. Seluruh 10 artikel ditulis ulang dengan suara asli Haikal (santai, lugas,
--      mengalir, bebas frasa AI slop).
--   2. Semua slug dipertahankan agar ON CONFLICT (slug) DO UPDATE langsung
--      memperbarui baris existing di Supabase tanpa duplikat.
--   3. Semua artikel diset status = 'published' dengan published_at kronologis.
-- =============================================================================

BEGIN;

-- 1. welcome-to-ghiffa.dev
UPDATE public.articles
SET
  title = $md$Halo, Selamat Datang di ghiffa.dev$md$,
  description = $md$Kenalan sama Haikal, alasan bikin ghiffa.dev dengan konsep kanvas interaktif ala Figma, dan apa saja yang bisa kamu baca di sini.$md$,
  content = $md$Halo, selamat datang di sudut kecil saya di internet. Kalau kamu lagi baca tulisan ini, berarti kamu baru saja mampir ke **ghiffa.dev**—tempat saya menyimpan karya, catatan ngulik hardware, dan cerita di balik proyek software yang pernah saya kerjakan.

Saya **Haikal Jibran Al-Ghiffarry**. Sehari-hari saya kuliah di Teknik Informatika Universitas Kuningan sambil ngerjain proyek sebagai IoT Engineer dan Fullstack Developer.

Selama beberapa tahun terakhir, saya sering merasa portofolio developer di luar sana terjebak di dua pilihan: terlalu kaku seperti brosur perusahaan, atau terlalu penuh efek sampai tulisan utamanya susah dibaca. Dari situ saya kepikiran buat bikin rumah digital sendiri yang terasa lebih jujur sama cara kerja saya sehari-hari.

## Kenapa Desainnya Ala Kanvas Figma?

Kalau kamu perhatikan bagian atas halaman utama `ghiffa.dev`, tampilannya sengaja dibuat seperti **kanvas interaktif ala Figma**. Ada *bounding box* lengkap dengan delapan *handles* di tengah, kursor *multiplayer* (`Ghiffa (Tech Lead)` dan `Client Review`), latar titik-titik arsitektural, sampai stiker interaktif yang bikin halamannya terasa hidup.

> "Portofolio yang enak dilihat itu mirip ruang kerja yang rapi: alatnya kelihatan, prosesnya kebaca, tapi nggak bikin mata capek."

Kenapa pilih konsep itu? Karena di dunia nyata, proses bikin produk hampir selalu berawal dari papan kanvas—coret-coret *wireframe*, geser komponen, lalu diskusi bareng klien atau tim. Saya ingin nuansa ruang kerja itu kebawa ke halaman web, tapi tetap ringan dan nyaman dibuka lewat layar HP maupun desktop.

## Apa yang Ada di Balik Layar?

Supaya tampilannya responsif dan cepat dibuka, saya merakit situs ini pakai kombinasi tool yang memang saya pakai di proyek harian:

- **React 19 + Vite** biar pengembangan cepat dan hasil *build* tetap ringan.
- **Tailwind CSS** untuk menjaga spasi, tipografi, dan layout responsif di layar HP maupun monitor lebar.
- **Supabase** sebagai database untuk menyimpan daftar karya, pengalaman, sertifikat, dan artikel seperti yang lagi kamu baca sekarang.
- **Three.js** untuk menampilkan visualisasi PCB 3D interaktif di halaman portofolio.

```js
// Contoh query ringkas di frontend untuk ambil artikel yang sudah tayang
const { data, error } = await supabase
  .from('articles')
  .select('id, title, slug, description, read_time, tags, published_at')
  .eq('status', 'published')
  .order('published_at', { ascending: false });
```

## Apa Saja yang Bisa Kamu Temukan di Sini?

Anggap saja situs ini sebagai catatan kerja yang terus bertambah. Di halaman karya, kamu bisa lihat proyek yang pernah saya garap—mulai dari sistem perbankan *Digital Bank Raksa*, platform sertifikasi *LSP SCADA*, sistem irigasi IoT *AgriNex*, sampai produk belajar coding yang lagi saya kembangkan di [SkillStreak](https://skillstreak.id).

Di bagian tulisan, saya bakal rutin berbagi catatan belajar soal elektronika, IoT, pengembangan web, dan cerita lapangan waktu ngajar atau ikut kompetisi. Terima kasih sudah mampir, silakan keliling dulu, dan kalau ada yang mau didiskusikan, langsung saja sapa lewat halaman kontak.$md$,
  read_time = '4 min',
  tags = ARRAY['Portfolio', 'React', 'Tailwind CSS', 'Web Engineering']::text[],
  status = 'published',
  published_at = '2026-08-05T09:39:17.927+00:00'
WHERE slug = 'welcome-to-ghiffa.dev';

-- 2. menyambut-skillstreak-id-beta
UPDATE public.articles
SET
  title = $md$Kenapa Saya Bikin Skillstreak.id$md$,
  description = $md$Banyak orang berhenti belajar coding bukan karena nggak mampu, tapi karena belajarnya sepi dan nggak kelihatan progresnya.$md$,
  content = $md$Pernah nggak kamu buka tutorial ngoding dengan semangat penuh di hari pertama, lalu tiga hari kemudian tab browser-nya ketutup dan nggak pernah dibuka lagi? Kalau iya, tenang—kamu nggak sendirian.

Saya sering lihat teman kampus maupun orang yang belajar otodidak berhenti di tengah jalan bukan karena logika pemrogramannya terlalu susah. Masalahnya lebih sederhana: proses belajarnya terasa sepi, datar, dan nggak kasih tanda apakah kita beneran maju atau jalan di tempat.

Dari keresahan itu saya mulai membangun **Skillstreak.id**. Saya pengin bikin tempat belajar *software engineering* yang materinya tetap serius, tapi punya mekanik umpan balik yang bikin kita betah balik lagi besoknya.

> "Konsistensi ngoding jarang lahir dari motivasi sesaat; ia tumbuh karena kita bisa melihat progres kecil setiap hari."

## Masalah Klasik Belajar Sendiri

Kebanyakan platform kursus online menempatkan kita sebagai penonton pasif. Kita nonton video dua jam, merasa paham, lalu mendadak bingung begitu dihadapkan sama layar editor yang kosong.

Belum lagi urusan pasang *environment* di laptop yang kadang bikin pemula kehabisan energi duluan sebelum nulis satu baris kode pun. Ditambah nggak ada pengingat harian, wajar kalau semangat di minggu pertama pelan-pelan menguap.

## Empat Hal yang Saya Fokuskan di Skillstreak.id

Di Skillstreak.id, alur belajarnya saya susun supaya kamu langsung praktik sejak menit pertama:

### 1. Sistem XP dan Level
Setiap kali kamu menuntaskan satu materi atau menyelesaikan tantangan kode, kamu dapat *Experience Points* (XP). Angka ini pelan-pelan menaikkan level profilmu, jadi perjalanan belajar dari nol punya penanda progres yang jelas.

### 2. Streak Harian
Skill ngoding itu dibangun lewat latihan rutin, bukan begadang semalam sebelum ujian. Fitur *daily streak* dibuat buat menjaga ritme latihanmu tetap nyala, cukup 15 sampai 20 menit sehari.

### 3. Evaluator Kode Langsung di Browser
Kamu nggak perlu repot atur *environment* lokal hanya untuk ngetes satu fungsi dasar. Tantangan kode di Skillstreak.id bisa langsung dijalankan dan dicek otomatis di browser.

```ts
// Contoh sederhana pengecekan jawaban tantangan di sisi evaluator
export function evaluateSubmission(userOutput: string, expectedOutput: string): boolean {
  return userOutput.trim() === expectedOutput.trim();
}
```

### 4. Liga Mingguan
Buat kamu yang suka sedikit tantangan bareng teman, ada papan peringkat mingguan. Tujuannya bukan buat pamer-pameran, tapi biar ada rasa tumbuh bareng komunitas yang lagi belajar hal yang sama.

## Menuju Versi Beta

Sekarang Skillstreak.id lagi dalam tahap penyempurnaan menuju rilis **versi Beta**. Buat teman-teman yang ikut nyobain lebih awal di fase ini, bakal ada **Tester Badge** khusus dan diskon akses seumur hidup sebagai ucapan terima kasih karena sudah ikut kasih masukan.

Kalau kamu lagi cari cara belajar ngoding yang lebih terukur dan nggak gampang bikin bosan, pantau terus update di `skillstreak.id`. Yuk ubah kebiasaan ngoding jadi rutinitas harian yang beneran kepake.$md$,
  read_time = '4 min',
  tags = ARRAY['SkillStreak', 'EdTech', 'Gamification', 'Software Engineering']::text[],
  status = 'published',
  published_at = '2026-08-16T08:52:16.483558+00:00'
WHERE slug = 'menyambut-skillstreak-id-beta';

-- 3. dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Belajar Elektronika & IoT Pakai Analogi Pipa Air$md$,
  'dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking',
  $md$Cara gampang buat anak software memahami resistor, kapasitor, dioda, dan transistor tanpa pusing duluan sama rumus Fisika.$md$,
  $md$Buat kebanyakan anak IT, dunia *software* itu zona nyaman yang aman banget. Kalau kode error, tinggal tekan Ctrl+Z, baca pesan merah di terminal, lalu jalankan lagi. Nggak ada risiko barang meledak atau keluar asap.

Begitu disuruh pegang *hardware* dan ngerakit sirkuit IoT, ceritanya langsung beda. Banyak yang langsung *overthinking*: takut salah colok kabel, takut komponennya gosong (*magic smoke*), sampai takut boncos beli alat baru. Padahal, waktu saya ngisi workshop *From Bits to Atoms* bareng M. Haqil Abdillah dan teman-teman PBK FKOM, ternyata belajar elektronika dasar itu bisa simpel banget—bahkan gratis lewat simulator.

Kuncinya cuma satu: singkirkan dulu rumus Fisika yang kelihatan serem, lalu ganti pakai **analogi pipa air di rumah**.

> "Ngerakit hardware itu aslinya mirip kerja tukang ledeng: tugas kita cuma ngatur tekanan dan aliran elektron supaya nggak bocor."

## Listrik Itu Mirip Pipa Air

Bayangkan rangkaian listrik persis seperti instalasi air di rumahmu. Dari situ, tiga istilah paling dasar langsung kebayang tanpa perlu hafalan buku teks:

- **Voltage (Volt):** Anggap saja ini tekanan pompa air yang mendorong aliran di dalam pipa. Makin besar tegangannya, makin kencang dorongannya.
- **Current (Ampere):** Ini debit atau banyaknya air yang lewat di dalam pipa tiap detik.
- **Resistance (Ohm):** Ini bagian pipa yang menyempit atau keran yang diputar setengah sehingga menahan laju air.

Di sirkuit elektronik, "air" yang mengalir itu adalah elektron. Begitu kamu paham bahwa semua komponen bekerja dengan cara mengatur tekanan, debit, dan hambatan elektron ini, papan *breadboard* nggak bakal kelihatan menakutkan lagi.

## Empat Komponen Dasar yang Perlu Kamu Kenal

Waktu pertama buka kotak komponen, kamu nggak perlu hafal puluhan jenis IC. Kenali dulu empat komponen yang paling sering kepake ini:

### 1. Resistor: Keran Pembatas Arus
Tugas resistor simpel: menahan laju arus listrik biar nggak kebesaran. Bayangkan keran yang sedikit ditutup supaya air nggak nyemprot terlalu deras dan merusak alat di hilir.

Enaknya lagi, resistor nggak punya kutub positif atau negatif, jadi aman dipasang bolak-balik. Nilai hambatannya dibaca dari gelang warna di badannya—misalnya **Merah-Merah-Coklat** itu **220 Ohm**, ukuran paling aman buat nyalain LED standar biar nggak putus.

### 2. Kapasitor: Toren Penampung Air
Kapasitor menyimpan muatan listrik sementara dan menjaga tegangan tetap stabil. Persis seperti toren air di atap rumah: kalau pompa mendadak mati sebentar, toren ini yang nahan aliran air biar keran di bawah nggak langsung kering.

Catatannya cuma satu: untuk kapasitor jenis **Elco** (yang bentuknya tabung kecil), dia punya kutub positif dan negatif. Jangan sampai kebalik pas masang.

### 3. Dioda & LED: Katup Satu Arah
Dioda kerja kayak katup satu arah di pipa air. Arus cuma boleh lewat ke satu sisi; kalau coba balik arah, langsung ketahan.

Nah, **LED** itu sebenarnya dioda yang bisa nyala. Karena sifatnya satu arah, LED cuma mau hidup kalau listrik masuk dari kaki positif ke kaki negatif.

### 4. Transistor: Saklar Keran Otomatis
Pernah cuci tangan di wastafel mal yang kerannya otomatis nyala waktu tangan kita mendekat? Sinyal geraknya kecil, tapi air yang keluar deras.

Begitulah cara kerja transistor. Pin GPIO di mikrokontroler seperti ESP32 atau Arduino tenaganya kecil banget. Kalau kita mau nyalain dinamo atau pompa yang butuh arus besar, mikrokontroler butuh transistor sebagai saklar perantaranya.

```cpp
// Nyalain LED lewat pin GPIO ESP32 (pasang resistor 220 Ohm seri)
const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(1000);
  digitalWrite(LED_PIN, LOW);
  delay(1000);
}
```

## Berani Coba dari Hal Kecil

Setahun terakhir saya banyak belajar pindah dari layar kode (*bits*) ke perangkat keras (*atoms*). Mulai dari pasang sensor di lahan irigasi sampai ngalamin komponen kebakar gara-gara kabel ketukar. Justru dari kesalahan fisik kayak gitu kita jadi beneran paham cara kerja sistem.

Kalau kamu anak software yang selama ini ragu nyentuh IoT, mulai saja dari satu LED dan satu resistor 220 Ohm di simulator gratis atau papan murah. Sekali lampu kecil itu kedip-kedip dari kode yang kamu tulis sendiri, biasanya langsung ketagihan.$md$,
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'published',
  '2026-05-17T06:07:54+00:00',
  ARRAY['IoT', 'Hardware Engineering', 'Elektronika Dasar', 'Workshop']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 4. merancang-irigasi-pintar-off-grid-pilmapres-2026
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Bikin Irigasi Pintar Off-Grid untuk Lahan Tanpa Sinyal$md$,
  'merancang-irigasi-pintar-off-grid-pilmapres-2026',
  $md$Cerita di balik gagasan smart irrigation off-grid untuk petani Kuningan yang membawa saya meraih Peringkat I Pilmapres UNIKU 2026.$md$,
  $md$Sebagai anak Teknik Informatika, hari-hari saya biasanya habis di depan monitor: *slicing* UI, ngatur *state*, konsumsi API, bikin skema database, sampai ngoprek sensor mikrokontroler di meja kerja. Dunia yang rapi di dalam ruangan itu sudah lama jadi zona nyaman saya.

Tapi waktu ikut **Pemilihan Mahasiswa Berprestasi (Pilmapres) Universitas Kuningan** pada Maret 2026, saya pengin keluar dari kebiasaan itu. Saya sadar percuma kalau kode kelihatan rapi di GitHub tapi nggak pernah nyentuh masalah nyata di sekitar kita.

Perjalanan itu membawa saya ngelihat langsung masalah irigasi pertanian di Kabupaten Kuningan—dan syukurnya, gagasan ini mengantarkan saya meraih **Peringkat I Pilmapres Tingkat Universitas Kuningan Tahun 2026**.

> "Inovasi nggak diukur dari seberapa rumit baris kode yang kita tulis, tapi dari seberapa berguna alat itu waktu dipakai orang di lapangan."

## Masalah Asli di Kebun: Siram Pakai Kira-Kira dan Lahan Blank Spot

Waktu ngobrol dan mengamati cara penyiraman konvensional di lahan, ada dua masalah yang langsung kelihatan. Pertama, banyak petani masih menyiram tanaman pakai feeling atau jadwal kaku tanpa tahu kondisi kelembapan tanah yang sebenarnya. Akibatnya, air sering terbuang percuma dan listrik atau bahan bakar pompa ikut boros.

Kedua, banyak proyek IoT pertanian yang dipresentasikan di kampus menganggap semua kebun punya listrik PLN dan sinyal Wi-Fi yang lancar. Kenyataannya, banyak lahan produktif justru berada di daerah *blank spot* yang sinyal selulernya saja putus-nyambung.

Kalau kita maksain sistem IoT berbasis Wi-Fi buat lahan seperti itu, alatnya cuma bakal jalan manis di ruang seminar, bukan di kebun petani.

## Merancang Sistem yang Jalan Sendiri Tanpa Internet

Dari kondisi lapangan itu, saya merumuskan konsep irigasi tetes pintar yang bisa bekerja **off-grid** di daerah tanpa sinyal. Pendekatan ini juga yang jadi fondasi riset di proyek **AgriNex**.

Garis besarnya bertumpu pada tiga hal sederhana:

1. **Sensor dan Keputusan Lokal:** Node mikrokontroler ESP32 membaca kelembapan tanah dan suhu secara berkala, lalu mengambil keputusan langsung di perangkat tanpa harus nunggu perintah dari server cloud.
2. **Jaringan LoRa untuk Jarak Jauh:** Untuk mengirim data antar-node di kebun ke titik pantau, saya memakai **LoRa** yang hemat daya dan tetap bisa komunikasi di area tanpa sinyal seluler.
3. **Katup Otomatis Berbasis Ambang Batas:** Begitu kelembapan tanah turun melewati batas aman, relai langsung membuka katup solenoid ke area perakaran, dan menutupnya lagi saat tanah sudah cukup basah.

```cpp
// Logika dasar di node lokal saat berjalan tanpa koneksi internet
void evaluateIrrigation(float soilMoisture, float thresholdMin, float thresholdMax) {
  if (soilMoisture < thresholdMin && !valveOpen) {
    openSolenoidValve();
  } else if (soilMoisture >= thresholdMax && valveOpen) {
    closeSolenoidValve();
  }
}
```

## Pelajaran Penting dari Ruang Sidang Pilmapres

Nyiapin naskah Gagasan Kreatif buat Pilmapres memaksa saya mikir jauh di luar urusan koding. Juri nggak cuma nanya gimana ESP32 ngirim paket data, tapi juga hal-hal praktis: *berapa biaya rakitnya buat kelompok tani? Gimana bersihin sensornya kalau kena lumpur? Seberapa banyak air yang beneran dihemat?*

Pertanyaan kayak gitu bikin saya sadar bahwa arsitektur yang canggih nggak ada gunanya kalau orang di lapangan kesusahan pakainya. Saya belajar merapikan alur kalibrasi sensor, menaruh komponen ke dalam boks tahan cuaca, dan bikin indikator status yang gampang dibaca siapa saja.

Penghargaan di Pilmapres tentu bukan garis akhir. Buat saya, ini pengingat supaya ilmu teknik yang kita pelajari di kampus nggak berhenti di layar laptop, tapi pelan-pelan bisa bantu kerja orang lain di lapangan.$md$,
  'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'published',
  '2026-05-08T02:24:38+00:00',
  ARRAY['IoT', 'Smart Agriculture', 'Pilmapres', 'AgriNex']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 5. smart-bioflok-desa-geresik-iot-untuk-masyarakat
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$"Mending Ternak Lele": Bikin Smart Bioflok di Desa Geresik$md$,
  'smart-bioflok-desa-geresik-iot-untuk-masyarakat',
  $md$Cerita pengabdian masyarakat di Desa Geresik: pasang sensor IoT buat pantau kolam bioflok sampai ngolah panen jadi abon dan pupuk cair.$md$,
  $md$Kalimat *"Dahlah, mending ternak lele"* sering jadi candaan wajib anak IT tiap ketemu *bug* yang nggak kelar-kelar. Saya juga pernah ngomong gitu sambil ketawa depan laptop.

Lucunya, di kegiatan Pengabdian Masyarakat **Desa Geresik** bareng Pak Iwan Lesmana, warga, dan Karang Taruna setempat, candaan itu beneran kejadian. Tapi versinya tetap pakai sentuhan anak Teknik Informatika: **Smart Bioflok**.

> "Teknologi yang paling kepake itu bukan yang paling rumit di slide presentasi, tapi yang diam-diam bikin kerjaan orang lain jadi lebih ringan."

## Repotnya Jaga Kolam Bioflok Manual

Budidaya lele sistem bioflok itu hemat lahan dan hemat air, tapi sensitif banget sama kestabilan kualitas airnya. Kalau air mendadak bermasalah dan telat ketahuan, ikan bisa stres massal sampai gagal panen.

Sebelumnya, warga dan pemuda Karang Taruna harus bolak-balik ngecek kolam langsung ke lokasi. Masalahnya, mereka juga punya kerjaan dan kesibukan harian lain, jadi nggak mungkin terus-terusan nongkrong di pinggir kolam.

## Pasang "Sensor Pintar" yang Gampang Dibaca

Bareng tim mahasiswa Teknik Informatika Universitas Kuningan, kami merakit sistem pemantauan berbasis IoT buat kolam warga. Fokus kami waktu itu simpel: jangan bikin tampilan yang penuh angka teknis membingungkan.

Dengan sensor yang terpasang di kolam, kondisi air bisa dipantau langsung dari layar HP secara *real-time*. Pengelola kolam nggak perlu lagi nebak-nebak atau bolak-balik ke lokasi cuma buat mastiin airnya aman. Kalau ada perubahan kondisi, mereka bisa langsung ambil tindakan sebelum ikan telanjur stres.

Dari pengalaman di pinggir kolam itu, saya pegang tiga aturan tiap bikin alat untuk warga:

- **Status harus langsung kebaca:** Pakai indikator aman atau perlu dicek, bukan cuma deretan angka mentah.
- **Tahan cipratan dan gampang dirawat:** Posisi kabel dan sensor harus aman dari air dan mudah dibersihkan pengelola.
- **Ada serah terima yang jelas:** Kami bareng Karang Taruna latihan cara baca data dan perawatan dasar alatnya, biar sistemnya tetap jalan setelah tim mahasiswa pulang.

## Nggak Berhenti di Kolam: Abon Lele dan Pupuk Cair

Hal paling seru dari program di Desa Geresik ini adalah kami nggak cuma berhenti di urusan sensor. Kalau panennya bagus tapi dijual mentah terus, untungnya kadang masih tipis.

Tim juga bantu warga mengolah hasil panen jadi **Abon Lele** supaya daya simpannya lebih lama dan nilai jualnya naik. Sementara itu, limbah air kolam bioflok yang kaya nutrisi diolah lagi jadi **pupuk organik cair** buat sawah dan tanaman warga sekitar.

Pulang dari Desa Geresik, saya dapat pelajaran yang nggak ada di mata kuliah mana pun: ngobrol dan dengerin keluhan pengguna langsung di pinggir kolam jauh lebih berharga daripada debat soal pilihan teknologi di ruang rapat.$md$,
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2026-04-22T01:43:26+00:00',
  ARRAY['IoT', 'Pengabdian Masyarakat', 'Smart Bioflok', 'TechForGood']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 6. membangun-haibooth-digital-photobooth-untuk-event
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Bikin Haibooth: Photobooth Web Tanpa Install Aplikasi$md$,
  'membangun-haibooth-digital-photobooth-untuk-event',
  $md$Cerita bikin haibooth.ghiffa.dev buat acara HIMA-TI: solusi photobooth hemat biaya yang langsung jalan di browser HP peserta.$md$,
  $md$Ngelola acara kampus itu capek. Panitia sudah habis tenaga ngurus surat izin, konsumsi, sampai perlengkapan teknis. Sayangnya, urusan dokumentasi peserta di sela-sela acara sering mentok di gaya yang itu-itu saja.

Kami sempat kepikiran sewa alat *photobooth* fisik biar peserta punya kenang-kenangan yang seru. Masalahnya, biaya sewanya lumayan nguras kas himpunan. Di situ saya sebagai anggota Divisi IPTEK HIMA-TI UNIKU mikir: *gimana caranya kasih pengalaman photobooth yang asyik buat teman-teman, tapi biayanya nyaris nol dan gampang dipakai?*

Dari situ lahir **Haibooth** (`haibooth.ghiffa.dev`).

> "Aplikasi pendamping acara itu nggak perlu fitur macem-macem; yang penting peserta yang lagi buru-buru bisa langsung pakai tanpa mikir."

## Jangan Suruh Peserta Install Aplikasi

Kesalahan paling sering waktu bikin aplikasi buat acara adalah nyuruh peserta download aplikasi dulu. Di tengah acara yang ramai, dengan memori HP yang pas-pasan, hampir nggak ada orang yang mau repot install aplikasi baru cuma buat foto.

Makanya sejak awal saya bikin Haibooth jalan penuh di browser HP. Alurnya saya pangkas jadi empat langkah cepat:

1. Buka `haibooth.ghiffa.dev` langsung dari browser HP.
2. Pilih *layout* foto yang disukai.
3. Pilih bingkai (*custom frame*) yang sudah disesuaikan sama tema acara—seperti Workshop Ignite atau Pengabdian Masyarakat.
4. Pose, jepret, lalu langsung unduh dan bagikan ke media sosial.

## Kenapa Custom Frame Penting Buat Acara?

Buat panitia, Haibooth ini bukan cuma mainan foto. Waktu puluhan peserta mengunggah foto mereka ke Instagram Story lengkap dengan bingkai acara HIMA-TI, jangkauan organik acara langsung naik tanpa keluar biaya iklan.

Peserta pulang bawa foto yang rapi, panitia dapat dokumentasi plus promosi gratis. Karena semua proses gabungin foto dan bingkai dikerjakan di browser HP masing-masing, server nggak terbebani dan alatnya bisa dipakai berulang kali di berbagai proker.

## Catatan Teknis Desain untuk Keramaian Acara

Ngetes aplikasi langsung di tengah acara kampus ngajarin saya banyak hal soal antarmuka:

- **Tombol utama harus gede dan jelas:** Orang pakai aplikasi sambil berdiri dan ngatur pose bareng teman, jadi tombol *Start* dan *Capture* harus langsung kelihatan.
- **Pratinjau kamera harus responsif:** Penanganan izin kamera lewat `MediaDevices API` dan efek cermin (*mirror*) harus mulus biar orang nyaman pas bergaya.
- **Ringan di HP spek standar:** Komposisi gambar lewat HTML5 Canvas harus enteng supaya nggak nge-lag pas tombol unduh ditekan.

```js
// Membuka kamera depan di browser lewat MediaDevices API
async function startCameraPreview(videoEl) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false
  });
  videoEl.srcObject = stream;
}
```

Selain lebih hemat, pemrosesan foto lokal di perangkat pengguna bikin privasi tetap aman karena foto mentah nggak perlu disimpan di server panitia. Kadang ide produk paling kepake justru lahir dari kondisi anggaran yang mepet.$md$,
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2026-08-29T10:30:22+00:00',
  ARRAY['Web Development', 'Product Engineering', 'UI/UX', 'HIMA-TI']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 7. roadmap-software-engineer-dari-nol-technoversary
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Rute Belajar Jadi Software Engineer dari Nol$md$,
  'roadmap-software-engineer-dari-nol-technoversary',
  $md$Catatan dari sesi Kang Avip Syaifulloh di Technoversary HIMA-TI UNIKU: realita kerja di industri IT, urutan belajar, dan strategi masa kuliah.$md$,
  $md$Banyak mahasiswa informatika membayangkan kerja jadi *software engineer* itu kayak video pendek di media sosial: duduk santai di kafe, ngetik kode di layar gelap, lalu gajian tiap bulan. Di acara **Technoversary HIMA-TI Universitas Kuningan**, Kang Avip Syaifulloh ngebuka realita di balik layar industri IT dengan jujur.

Buat kamu yang lagi merintis belajar dari nol atau masih kuliah, ini rangkuman poin paling penting dari sesi tersebut, ditambah beberapa catatan dari pengalaman saya sendiri ngerjain proyek.

> "Kerja di IT itu nggak melulu nulis kode baru dari nol. Lebih sering kamu bakal baca dan ngerapihin kode warisan orang lain di bawah tekanan deadline."

## Realita Industri Biar Nggak Kaget

Masuk ke industri teknologi artinya siap terus belajar hal baru. *Framework* yang lagi ramai hari ini bisa saja bergeser dua tahun lagi. Di kantor nanti, kemampuan membaca *codebase* lama dan menjaga ritme kerja tanpa *burnout* sama pentingnya dengan kecepatan ngetik kode.

## Urutan Belajar Supaya Nggak Nyasar

Salah satu penyebab pemula cepat nyerah adalah langsung loncat ke *framework* besar sebelum paham dasarnya. Urutan belajar yang jauh lebih aman untuk diikutin:

1. **Pahami Git duluan:** Sebelum bikin proyek besar, biasakan atur versi file, bikin *branch*, dan kolaborasi lewat Git.
2. **Kuatkan HTML & CSS:** Pahami struktur dokumen web dan cara ngatur layout sebelum bergantung penuh ke library komponen.
3. **Asah logika dengan JavaScript:** Pahami variabel, fungsi, manipulasi DOM, dan *asynchronous* di JavaScript murni.
4. **Baru masuk ke Framework:** Setelah tiga dasar di atas aman, barulah lanjut ke React untuk antarmuka atau Node.js di sisi server.

## Skill Pendukung Selain Ngoding

Paham struktur data dan algoritma memang syarat dasar buat ngelewatin tes teknis. Tapi di tim kerja beneran, jago ngoding sendirian nggak cukup. Kamu perlu latihan komunikasi biar nyambung waktu diskusi sama desainer, manajer produk, dan sesama developer, plus punya rasa penasaran buat ngulik tanpa nunggu disuruh.

## Strategi Timeline Anak Kampus

Kalau kamu masih kuliah, jangan nunggu wisuda baru mulai nyari pengalaman kerja:

- **Semester 1–6:** Fokus perkuat dasar teknis, bikin proyek nyata yang bisa didemokan, dan aktif di komunitas.
- **Semester 6:** Mulai rajin lamar magang ke perusahaan yang punya standar kerja jelas.
- **Akhir Semester 6:** Tunjukkan etos kerja terbaik selama magang biar tim di sana percaya sama kemampuanmu.
- **Semester 7:** Coba masuk kerja profesional dan ambil topik skripsi yang nyambung sama proyek kerjamu biar nggak kerja dua kali.
- **Semester 8:** Beresin skripsi tepat waktu dengan portofolio yang sudah kebentuk.

## Jangan Ngoding Sendirian di Kamar

Pesan terakhir yang paling nempel dari sesi itu adalah jangan ngurung diri. Masuk ke komunitas IT aktif (seperti komunitas Discord WPU), sering-sering bikin tulisan atau berbagi catatan belajar, coba ikut proyek *open source*, atau bikin produk kecil bareng teman. Kadang peluang kerja terbaik datangnya justru dari obrolan santai di komunitas.$md$,
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2026-04-21T00:57:13+00:00',
  ARRAY['Career', 'Software Engineering', 'Roadmap', 'Mahasiswa IT']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 8. mengapa-gamifikasi-mengubah-cara-belajar
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Belajar Jadi Seru Saat Diubah Jadi Game$md$,
  'mengapa-gamifikasi-mengubah-cara-belajar',
  $md$Pengalaman bikin game matematika Harta Karun Angka sampai Juara 2 DMGC 2025 dan HAKI Kemenkumham yang menginspirasi SkillStreak.$md$,
  $md$Hampir semua orang setuju kalau belajar itu jauh lebih masuk pas suasananya asyik. Masalahnya, di kelas maupun platform belajar online, pelajaran seperti matematika atau pemrograman sering disajikan kaku—penuh rumus dan latihan soal yang rasanya kayak beban.

Waktu bareng tim bikin game edukasi **Harta Karun Angka**, saya lihat sendiri gimana perubahan cara penyajian bisa mengubah sikap siswa ke pelajaran yang tadinya mereka takuti. Pengalaman itu juga yang bikin saya kepikiran membangun **SkillStreak**.

> "Gamifikasi itu bukan cuma nempelin skor atau lencana ke soal ujian, tapi ngubah cara kita ngerasain progres belajar."

## Tiga Hal yang Bikin Gamifikasi Jalan

Banyak proyek edukasi gagal menerapkan gamifikasi karena cuma nambahin poin tanpa mikirin alur mainnya. Dari proses merancang *Harta Karun Angka*, ada tiga bagian yang paling kerasa efeknya:

1. **Tantangan Bertahap:** Soal nggak langsung dilempar dari yang paling susah. Materi barisan dan deret aritmetika kami pecah jadi teka-teki petualangan bertahap, jadi siswa tertantang tapi nggak langsung patah semangat.
2. **Umpan Balik Instan:** Di ujian kertas, siswa harus nunggu berhari-hari buat tahu jawabannya benar atau salah. Di game RPG, setiap langkah langsung dapat respons detik itu juga.
3. **Rasa Pencapaian:** Setiap kali teka-teki beres dan area baru kebuka, siswa ngerasa usahanya terbayar dan mau lanjut ke misi berikutnya tanpa dipaksa.

## Dari Ide Kampus ke Pengakuan HAKI

Pendekatan petualangan di *Harta Karun Angka* melatih siswa berpikir runtut sambil menikmati permainannya. Kerja tim kami kebayar waktu game ini meraih **Juara 2 di The International Digital Mathematics Game Competition (DMGC) 2025** dan resmi tercatat sebagai Hak Cipta di DJKI Kemenkumham dengan nomor **EC002025094494** pada Juli 2025.

Pencapaian itu jadi bukti buat kami kalau karya mahasiswa daerah juga bisa bersaing, sekaligus ngajarin pentingnya mendokumentasikan hak cipta sejak awal.

## Benang Merah ke SkillStreak.id

Setelah lihat mekanik RPG bisa bikin materi matematika lebih gampang dicerna, saya kepikiran: *kenapa cara yang sama nggak dipakai buat belajar software engineering?*

Banyak orang berhenti belajar coding di bulan pertama karena rasanya kayak jalan di lorong gelap tanpa penanda jarak. Dari situ lahir **SkillStreak** (`skillstreak.id`) dengan elemen XP, *daily streak*, liga mingguan, dan evaluator kode langsung di browser.

```ts
// Model sederhana menghitung level dari akumulasi XP
export function calculateLevel(totalXp: number): number {
  return Math.floor(Math.sqrt(totalXp / 100)) + 1;
}
```

Mau itu di *Harta Karun Angka* atau *SkillStreak*, prinsipnya sama: kalau rasa penasaran ketemu sama umpan balik yang cepat dan menyenangkan, belajar berhenti terasa kayak hukuman.$md$,
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2025-09-19T16:19:24+00:00',
  ARRAY['Gamification', 'EdTech', 'Game Development', 'Innovation']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 9. mengajar-robotika-anak-smp-analogi-tubuh-manusia
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Mengajar Robotika ke Anak SMP Pakai Analogi Tubuh$md$,
  'mengajar-robotika-anak-smp-analogi-tubuh-manusia',
  $md$Pengalaman pengabdian di Desa Ciputat: cara menyederhanakan konsep sensor, mikrokontroler, dan aktuator buat siswa SMP.$md$,
  $md$Gimana cara paling gampang jelasin cara kerja robot ke anak SMP yang baru pertama kali lihat papan mikrokontroler? Kalau saya langsung buka slide isi diagram blok, sinyal PWM, atau protokol serial, sepuluh menit pertama pasti sudah banyak yang ngantuk.

Tantangan itu yang saya hadapi waktu dapat giliran ngisi materi pengenalan robotika di acara **Pengabdian Masyarakat HIMA-TI** di **Desa Ciputat**.

Sebelum mulai, saya mikir sebentar dan sadar kalau jawabannya ternyata sudah menempel di badan kita sendiri: **tubuh manusia**.

> "Teknologi serumit apa pun bakal jauh lebih gampang masuk kalau kita bisa nyambunginnya dengan hal yang sudah dikenal orang."

## Memetakan Robot ke Badan Kita

Begitu sesi dimulai, saya ajak adik-adik SMP bayangin apa yang terjadi waktu tangan mereka nggak sengaja nyentuh gelas panas. Kulit merasakan panas, sinyal lari ke otak untuk mikir, lalu otot tangan refleks menarik diri.

Dari cerita sesimpel itu, tiga bagian utama robot langsung kebayang:

- **Sensor = Panca Indra:** Seperti mata buat lihat atau kulit buat rasa panas, robot pakai sensor ultrasonik buat ngukur jarak, sensor suhu buat baca panas, dan sensor cahaya buat bedain gelap-terang.
- **Mikrokontroler = Otak:** Semua laporan dari sensor masuk ke mikrokontroler. Di sini keputusan diambil sesuai program yang kita tanam.
- **Aktuator = Otot:** Begitu otak kasih perintah, aktuator seperti motor DC atau servo yang bergerak—muter roda, ngegerakin lengan, atau nyalain lampu.

## Momen "Aha!" di Kelas Desa Ciputat

Lihat mata adik-adik SMP langsung berbinar waktu mereka sadar robot canggih ternyata meniru cara kerja badan mereka sendiri itu rasanya senang banget. Jarak takut mereka sama teknologi langsung hilang.

Beberapa siswa malah langsung aktif nebak-nebak sensor apa yang dipakai di pintu otomatis minimarket atau lampu jalan yang nyala sendiri pas magrib. Obrolan dua arah kayak gitu yang paling saya tunggu tiap ngajar.

## Cermin Buat Seorang Engineer

Ngajar di Desa Ciputat juga jadi pengingat buat saya sendiri. Di dunia teknis, kita kadang keasikan pakai istilah rumit biar kelihatan jago. Padahal, ukuran kita beneran paham sesuatu justru kelihatan saat kita bisa jelasinnya ke orang awam dengan bahasa yang sederhana.

Kemampuan bikin analogi yang pas—seperti panca indra, otak, dan otot—ternyata nggak cuma kepake waktu ngajar anak SMP, tapi juga pas jelasin arsitektur aplikasi ke klien non-teknis atau presentasi di depan juri lomba.$md$,
  'https://images.unsplash.com/photo-1561557944-6e7860d113eb?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2025-06-05T08:03:11+00:00',
  ARRAY['Robotics', 'STEM Education', 'Pengabdian Masyarakat', 'IoT']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

-- 10. code-builds-the-product-communication-builds-the-bridge
INSERT INTO public.articles (
  title, slug, description, content, cover_image, read_time, status, published_at, tags
) VALUES (
  $md$Bisa Ngoding Saja Tidak Cukup, Kamu Perlu Bisa Cerita$md$,
  'code-builds-the-product-communication-builds-the-bridge',
  $md$Cerita perjalanan dari RPL SMKN 2 Kuningan, bikin LSP SCADA, sampai bawa REThreee ke Astra Vocapreneur di Yogyakarta.$md$,
  $md$Ada satu anggapan lama soal anak IT: pendiam, introvert, dan lebih betah ngobrol sama layar monitor ketimbang ngobrol di depan orang banyak. Jujur, waktu awal belajar ngoding, saya sempat mikir yang penting kodenya jalan, urusan ngomong biar orang lain saja.

Tapi perjalanan sejak sekolah di **Rekayasa Perangkat Lunak (RPL) SMKN 2 Kuningan** sampai ikut beberapa kompetisi ngebuktiin sebaliknya. Kode yang rapi tetap butuh suara yang bisa ngejelasin kenapa karya itu layak dipakai.

> "Code builds the product, but communication builds the bridge."

## Tiga Tahun di SMKN 2 Kuningan

Tiga tahun di RPL SMKN 2 Kuningan ngasih saya ribuan baris kode pertama sekaligus kebiasaan kerja yang rapi. Waktu lulus di Mei 2024, saya bersyukur bisa menutup masa sekolah dengan meraih **nilai tertinggi Uji Kompetensi Keahlian (UKK) RPL tahun 2024**.

Di masa itu juga saya dipercaya bikin **LSP SCADA App** buat mendigitalisasi alur sertifikasi siswa di LSP-P1 SMKN 2 Kuningan—mulai dari daftar, unggah berkas, sampai penilaian asesor. Dari situ saya belajar bahwa aplikasi yang bagus itu yang ngikutin alur kerja orang di lapangan, bukan yang cuma seru buat pembuatnya.

## Bawa REThreee ke Panggung Nasional

Titik balik soal pentingnya komunikasi terjadi waktu saya dan tim bawa ide **REThreee** ke *Business Plan Competition* Universitas Kuningan tahun 2023. REThreee ini konsep *marketplace* buat menghubungkan pengrajin produk daur ulang dengan pembeli yang peduli lingkungan.

Setelah dapat **Juara 1**, kami terpilih jadi salah satu dari **20 finalis SMK se-Indonesia di program Astra Vocapreneur** di Desa Sejahtera Astra Mangunan, Yogyakarta pada Juli 2023.

Di depan juri dan perwakilan PT Astra International Tbk, nggak ada satu pun yang nanya soal baris kode kami. Mereka tanya soal dampak ke pengrajin lokal, keberlanjutan bisnisnya, dan seberapa siap kami ngejalaninnya. Di panggung itu saya sadar seorang developer juga harus bisa jadi pencerita yang menerjemahkan hal teknis ke bahasa manusia.

## Terus Belajar dari Mentor dan Komunitas

Setelah masuk Teknik Informatika Universitas Kuningan, saya tetap jaga kebiasaan belajar dari praktisi yang lebih dulu jalan. Salah satu momen yang paling berkesan itu waktu ketemu langsung sama Bapak **Sandhika Galih** di **DevFest Bandung 2024**—sosok dosen dan kreator edukasi web yang videonya sering saya tonton sejak masih berseragam SMK.

Pertemuan kayak gitu ngingetin saya buat selalu jaga gelas tetap kosong. Mau proyek apa pun yang lagi dikerjakan—aplikasi bank, sistem IoT kebun, atau platform belajar coding—bekalnya selalu dua: teliti nulis kode biar sistemnya kuat, dan jujur bercerita biar manfaatnya nyampe ke orang lain.$md$,
  'https://images.unsplash.com/photo-1515187029135-18ee286d14f9?auto=format&fit=crop&w=1200&q=80',
  '4 min',
  'published',
  '2024-05-10T09:00:00+00:00',
  ARRAY['Career', 'Soft Skills', 'Entrepreneurship', 'Personal Growth']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  status = EXCLUDED.status,
  published_at = EXCLUDED.published_at,
  tags = EXCLUDED.tags;

COMMIT;
