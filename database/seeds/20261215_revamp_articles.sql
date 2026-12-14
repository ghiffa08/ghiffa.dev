-- =============================================================================
-- ghiffa.dev — Revamp Articles Seed (Idempotent)
-- Generated: 2026-12-15
-- Instructions:
--   1. Jalankan seluruh script ini di Supabase SQL Editor.
--   2. 2 artikel existing akan di-UPDATE (tags, formatting Markdown bersih, read_time).
--   3. 8 artikel baru dari arsip Instagram @haikaljibraan akan di-INSERT
--      dengan status = 'draft' agar aman direview di /admin sebelum publish.
--   4. Untuk langsung mem-publish semua artikel draft setelah review, jalankan:
--      UPDATE public.articles SET status = 'published', published_at = COALESCE(published_at, now()) WHERE status = 'draft';
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- PART 1: Polish 2 Existing Articles (status tetap 'published')
-- -----------------------------------------------------------------------------

UPDATE public.articles
SET
  title = $md$Welcome to ghiffa.dev: Ruang Eksperimen Digital dengan Napas Swiss Design$md$,
  description = $md$Mengintip di balik layar ghiffa.dev: filosofi desain editorial, arsitektur React 19, dan rencana menulis lebih banyak catatan engineering di sini.$md$,
  content = $md$Selamat datang di sudut kecil saya di internet. Jika kamu sedang membaca tulisan ini, berarti kamu baru saja mendarat di **ghiffa.dev**—ruang eksperimen digital tempat saya mendokumentasikan pikiran, proyek rekayasa perangkat lunak, dan perjalanan membangun sistem dari layar kode hingga perangkat keras.

Saya **Haikal Jibran Al-Ghiffarry**. Selama beberapa tahun terakhir, saya sering merasa portofolio developer di luar sana terjebak di dua kutub: terlalu kaku seperti brosur korporat, atau terlalu ramai animasi sampai informasi utamanya tenggelam. Dari keresahan itu, saya merancang ulang rumah digital ini dengan pendekatan yang lebih jujur terhadap cara saya bekerja.

## Mengapa Mengusung Gaya Editorial Swiss Design?

Saya ingin ghiffa.dev terasa seperti majalah teknologi yang tenang namun tegas. Tanpa *noise*, tanpa *pop-up* yang mengganggu, hanya garis-garis tipis (*hairlines*), ruang kosong yang lega, dan tipografi yang memandu mata pembaca secara alami.

> "Desain yang baik bukan tentang seberapa banyak elemen yang bisa kita tambahkan, melainkan seberapa jernih cerita yang tersisa setelah kita membuang hal-hal yang tidak perlu."

Nuansa kertas *off-white* dan tata letak grid yang ketat terinspirasi dari tradisi *Swiss Design*. Tujuannya sederhana: memastikan setiap studi kasus proyek dan artikel teknis di sini nyaman dibaca, baik dari monitor desktop maupun layar ponsel saat kamu sedang dalam perjalanan.

## Di Balik Kap Mesin: Tech Stack Pilihan

Tampilan yang tenang di permukaan tetap membutuhkan fondasi teknis yang gesit di bawahnya. Saya memilih kombinasi teknologi yang memberi keseimbangan antara kecepatan pengembangan dan kelancaran interaksi di sisi pengguna:

- **Frontend Core:** React 19 yang dijalankan di atas Vite agar proses *Hot Module Replacement* (HMR) terasa instan dan hasil *build* tetap ramping.
- **Styling System:** Tailwind CSS v4 untuk menjaga konsistensi sistem grid dan proporsi tipografi tanpa membuat berkas CSS membengkak.
- **Motion & 3D:** GSAP v3 untuk transisi teks yang presisi, Lenis untuk pengalaman *scrolling* sehalus membalik halaman majalah, serta Three.js untuk elemen visual interaktif di latar belakang.
- **Backend & Caching:** Supabase sebagai tulang punggung basis data dan autentikasi, dipadukan dengan SWR agar pengambilan data dan *caching* berjalan responsif.

```js
// Contoh pola pengambilan data dengan SWR agar UI tetap terasa instan
const { data: articles, isLoading } = useSWR('published-articles', async () => {
  const { data, error } = await supabase
    .from('articles')
    .select('id, title, slug, description, read_time, tags, published_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false });
  if (error) throw error;
  return data;
});
```

## Apa yang Bisa Kamu Temukan di Sini?

Website ini saya niatkan sebagai *living journal*—catatan hidup yang terus bertumbuh seiring proyek baru yang saya kerjakan. Di sini saya akan berbagi catatan teknis di balik proyek seperti *Digital Bank Raksa*, *LSP SCADA*, sistem irigasi IoT *AgriNex*, hingga perjalanan membangun *SkillStreak*.

### Key Takeaways
- Portofolio bukan sekadar galeri tangkapan layar, melainkan medium bercerita tentang bagaimana masalah nyata diselesaikan.
- Pendekatan *Swiss Design* membantu pembaca fokus pada substansi tulisan dan arsitektur proyek.
- Pemilihan *tech stack* modern seperti React 19, Vite, Tailwind CSS v4, dan Supabase memungkinkan iterasi cepat tanpa mengorbankan performa.

Terima kasih sudah mampir. Silakan jelajahi halaman proyek atau baca tulisan lainnya, dan jangan ragu menghubungi saya jika kamu ingin berdiskusi atau berkolaborasi.$md$,
  read_time = '4 min',
  tags = ARRAY['Portfolio', 'React', 'Tailwind CSS', 'Web Engineering']::text[],
  status = 'published'
WHERE id = '2ee77991-c4c4-4000-8154-c0da63b958a0';

UPDATE public.articles
SET
  title = $md$Menyambut Skillstreak.id: Platform Belajar Coding yang Gak Bikin Bosan$md$,
  description = $md$Mengapa banyak pembelajar coding berhenti di tengah jalan, dan bagaimana Skillstreak.id hadir dengan XP, streak harian, dan evaluator kode langsung.$md$,
  content = $md$Pernahkah kamu membuka tutorial pemrograman dengan semangat membara di hari pertama, lalu tiga hari kemudian tab browser-nya tertutup begitu saja dan tidak pernah dibuka lagi? Jika kamu pernah mengalaminya, percayalah—kamu tidak sendirian.

Saya sering melihat teman-teman mahasiswa maupun pembelajar mandiri berhenti di tengah jalan bukan karena mereka tidak mampu memahami logika pemrograman. Masalahnya jauh lebih manusiawi: proses belajarnya terasa sepi, monoton, dan tidak memberi gambaran progres yang nyata.

Berangkat dari keresahan itulah saya membangun **Skillstreak.id**. Saya ingin menghadirkan ruang belajar *software engineering* yang memadukan kedalaman materi rekayasa perangkat lunak dengan mekanik gamifikasi yang sehat.

> "Konsistensi dalam belajar coding jarang lahir dari motivasi sesaat; ia tumbuh dari sistem umpan balik yang membuat progres kecil terasa berharga."

## Masalah Klasik Belajar Coding Secara Mandiri

Sebagian besar platform kursus daring menempatkan pembelajar sebagai penonton pasif. Kamu menonton video berjam-jam, merasa paham, lalu mendadak bingung saat berhadapan dengan editor kode yang kosong.

Di sisi lain, tidak ada mekanisme akuntabilitas harian. Ketika tidak ada tanda bahwa kamu baru saja menaklukkan satu konsep penting, otak kita mudah kehilangan dorongan untuk kembali membuka materi keesokan harinya.

## Empat Pilar Utama di Skillstreak.id

Di Skillstreak.id, saya merancang ulang alur belajar agar terasa aktif sejak menit pertama kamu masuk ke platform:

### 1. Sistem Reward XP dan Leveling
Setiap kali kamu menuntaskan modul, memahami konsep baru, atau memecahkan tantangan kode, kamu memperoleh *Experience Points* (XP). Akumulasi XP ini menaikkan level profilmu secara bertahap sehingga perjalanan belajarmu dari pemula hingga siap kerja punya peta progres yang jelas.

### 2. Mesin Streak Harian
Kemampuan *software engineering* dibangun lewat repetisi harian, bukan sesi maraton semalam sebelum tenggat waktu. Fitur *daily streak* dirancang untuk menjaga ritme latihanmu tetap menyala, meski hanya 15–20 menit setiap hari.

### 3. Evaluator Kode Langsung di Browser
Kamu tidak perlu bolak-balik memasang *environment* lokal yang rumit hanya untuk menguji satu fungsi dasar. Tantangan kode di Skillstreak.id dapat dieksekusi langsung di browser dengan validasi otomatis dan umpan balik instan.

```ts
// Contoh alur sederhana validasi tantangan di sisi evaluator
export function evaluateSubmission(userOutput: string, expectedOutput: string): boolean {
  return userOutput.trim() === expectedOutput.trim();
}
```

### 4. Papan Peringkat Liga Mingguan
Untuk kamu yang menyukai tantangan kompetitif yang sehat, liga koding mingguan memungkinkan kamu melihat posisi progresmu bersama pembelajar lain. Tujuannya bukan saling menjatuhkan, melainkan menumbuhkan semangat bertumbuh bersama komunitas.

## Menuju Fase Beta

Saat ini Skillstreak.id terus disempurnakan menuju peluncuran **versi Beta**. Para pengguna awal yang bergabung di fase ini akan mendapatkan **Tester Badge** khusus serta diskon akses seumur hidup sebagai bentuk apresiasi karena ikut membentuk arah pengembangan platform.

### Key Takeaways
- Hambatan terbesar belajar coding sering kali bukan tingkat kesulitan materi, melainkan hilangnya ritme dan umpan balik.
- Gamifikasi yang tepat (XP, *daily streak*, dan liga) mengubah latihan teknis menjadi kebiasaan harian yang menyenangkan.
- Evaluator kode langsung di browser memangkas friksi teknis bagi pemula yang baru memulai.

Jika kamu sedang mencari cara belajar yang lebih terukur dan tidak membosankan, pantau terus pembaruan Skillstreak.id. Mari ubah kebiasaan ngoding menjadi rutinitas yang berdampak nyata.$md$,
  read_time = '5 min',
  tags = ARRAY['SkillStreak', 'EdTech', 'Gamification', 'Software Engineering']::text[],
  status = 'published'
WHERE id = '5d232ae6-7e78-4f9f-be0f-1e3543b75783';

-- -----------------------------------------------------------------------------
-- PART 2: Insert 8 New Medium-Style Articles (status = 'draft')
-- -----------------------------------------------------------------------------

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Dari Bits ke Atoms: Belajar Elektronika & IoT Tanpa Overthinking dengan Analogi Pipa Air$md$,
  'dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking',
  $md$Mengapa anak software sering takut pegang hardware, dan bagaimana analogi pipa air membuat konsep resistor, kapasitor, dioda, hingga transistor mudah dicerna.$md$,
  $md$Bagi sebagian besar mahasiswa IT, dunia *software* adalah zona nyaman yang aman. Kalau kode error, kita tinggal tekan Ctrl+Z, baca pesan kesalahan di terminal, lalu jalankan ulang. Tidak ada risiko komponen meledak atau keluar asap.

Begitu diminta menyentuh *hardware* dan merakit sirkuit IoT, ceritanya langsung berubah. Banyak yang langsung *overthinking*: takut salah colok kabel, takut komponen gosong (*magic smoke*), hingga takut keluar biaya mahal. Padahal, pengalaman saya mengisi workshop *From Bits to Atoms* bersama M. Haqil Abdillah dan teman-teman PBK FKOM membuktikan bahwa belajar elektronika dasar sebenarnya bisa dibuat sangat sederhana—bahkan gratis.

Kuncinya hanya satu: singkirkan sejenak rumus Fisika yang terlihat menakutkan, lalu ganti dengan **analogi pipa air di rumah**.

> "Ngerakit hardware itu aslinya cuma seni menjadi 'tukang ledeng' buat mengatur aliran elektron agar tidak bocor dan alat kita bisa menyala dengan normal."

## Memahami Listrik Lewat Instalasi Pipa Air

Bayangkan sirkuit listrik persis seperti sistem perpipaan air di rumahmu. Dari analogi ini, tiga besaran listrik paling dasar langsung masuk akal tanpa perlu menghafal definisi buku teks:

- **Voltage (Volt):** Ibarat tekanan pompa air yang mendorong aliran di dalam pipa. Semakin besar tegangannya, semakin kuat dorongannya.
- **Current (Ampere):** Ibarat volume atau debit air yang mengalir melewati pipa setiap detiknya.
- **Resistance (Ohm):** Ibarat pipa yang menyempit atau berbelok sehingga menahan laju aliran air.

Di dunia nyata, "air" yang mengalir di dalam sirkuit adalah elektron. Ketika kamu memahami bahwa semua komponen elektronika bekerja dengan cara mengatur tekanan, debit, dan hambatan elektron ini, ketakutan terhadap papan *breadboard* perlahan akan hilang.

## Empat Komponen Dasar yang Wajib Kamu Kenal

Saat pertama kali membuka kotak komponen elektronika, kamu tidak perlu langsung menghafal puluhan jenis IC. Cukup kenali empat komponen utama berikut beserta peran "tukang ledeng"-nya:

### 1. Resistor: Keran Pembatas Arus
Fungsi resistor sangat simpel: membatasi arus listrik. Bayangkan keran air yang sengaja dikecilkan sedikit supaya airnya tidak menyemprot terlalu kencang dan merusak komponen lain di hilir.

Kabar baiknya, resistor tidak punya kutub positif atau negatif. Kamu bebas memasangnya bolak-balik tanpa takut korslet. Nilai hambatannya dibaca lewat sandi cincin warna di badannya—misalnya kombinasi **Merah-Merah-Coklat** yang bernilai **220 Ohm**, ukuran paling pas untuk menyalakan LED standar agar tidak putus.

### 2. Kapasitor: Toren Penstabil Tekanan
Kapasitor bertugas menyimpan listrik sementara dan menjaga tegangan tetap stabil. Bayangkan toren air di atap rumah: ketika pompa air mendadak mati sesaat, toren inilah yang memberi cadangan air agar keran di bawah tetap mengalir lancar.

Satu catatan penting yang wajib kamu ingat: khusus kapasitor tipe **Elco** (elektrolit), ia memiliki kutub positif (+) dan negatif (-) yang tidak boleh dipasang terbalik.

### 3. Dioda & LED: Katup Satu Arah
Dioda bekerja seperti katup satu arah pada pipa. Air hanya diizinkan mengalir ke satu sisi; jika memaksa berbalik arah, alirannya langsung diblokir.

Fakta menariknya, **LED** (*Light Emitting Diode*) sebenarnya adalah dioda yang memancarkan cahaya. Karena sifatnya satu arah, LED hanya mau menyala jika aliran listrik masuk dari kaki positif (anoda) ke negatif (katoda).

### 4. Transistor: Saklar Keran Otomatis
Pernah mencuci tangan di wastafel mal? Kamu cukup melambaikan tangan sebagai sinyal kecil, lalu keran langsung terbuka lebar mengalirkan air deras.

Begitulah cara kerja transistor. "Otak" mikrokontroler seperti ESP32 atau Arduino hanya memiliki tenaga sinyal yang kecil di pin GPIO-nya. Untuk menggerakkan dinamo motor atau beban yang butuh arus besar, mikrokontroler memerlukan transistor sebagai perantara.

```cpp
// Contoh sederhana menyalakan LED melalui pin GPIO ESP32 dengan resistor 220 Ohm
const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH); // Mengalirkan sinyal ke LED
  delay(1000);
  digitalWrite(LED_PIN, LOW);  // Memutus aliran
  delay(1000);
}
```

## Menjembatani Layar Kode dan Dunia Nyata

Tahun lalu saya banyak menghabiskan waktu berpindah dari baris kode (*bits*) ke perangkat fisik (*atoms*). Mulai dari merakit sensor di lahan irigasi hingga melihat langsung komponen terbakar karena kesalahan kabel. Justru dari error fisik itulah pemahaman kita tentang sistem tertanam menjadi jauh lebih matang.

### Key Takeaways
- Elektronika dasar jauh lebih mudah dipahami dengan analogi pipa air: *Voltage* (tekanan), *Current* (debit), dan *Resistance* (penyempitan).
- Resistor bersifat non-polar (aman dipasang bolak-balik), sedangkan kapasitor Elco dan LED memiliki kutub yang harus diperhatikan.
- Transistor menjadi jembatan vital antara sinyal kecil mikrokontroler dan aktuator berarus besar.
- Jangan takut komponen rusak saat belajar; gunakan simulator gratis lebih dulu sebelum menyentuh perangkat keras asli.

Kalau kamu anak software yang selama ini ragu menyentuh IoT, mulailah dari satu LED dan satu resistor 220 Ohm. Sekali lampu kecil itu menyala dari baris kode yang kamu tulis sendiri, kamu akan ketagihan melihat kode hidup di dunia nyata.$md$,
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  '6 min',
  'draft',
  ARRAY['IoT', 'Hardware Engineering', 'Elektronika Dasar', 'Workshop']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Merancang Irigasi Pintar Off-Grid untuk Daerah Blank Spot: Perjalanan Riset di Pilmapres 2026$md$,
  'merancang-irigasi-pintar-off-grid-pilmapres-2026',
  $md$Catatan di balik gagasan smart irrigation off-grid untuk petani Kuningan yang mengantarkan saya meraih Peringkat I Pilmapres Universitas Kuningan 2026.$md$,
  $md$Sebagai mahasiswa Teknik Informatika, rutinitas harian saya biasanya tidak jauh-jauh dari layar monitor: melakukan *slicing* antarmuka, mengatur *state management*, mengonsumsi API, merancang skema basis data, hingga mengintegrasikan sensor mikrokontroler di dalam lab. Dunia yang serba logis itu sudah lama menjadi zona nyaman saya.

Namun, lewat ajang **Pemilihan Mahasiswa Berprestasi (Pilmapres) Universitas Kuningan** pada Maret 2026, saya memutuskan untuk melangkah keluar dari balik meja kerja. Saya sadar bahwa inovasi teknologi tidak seharusnya berhenti sebagai kode yang rapi di repositori GitHub, melainkan harus turun ke lapangan dan menjawab krisis nyata di masyarakat.

Perjalanan itu membawa saya pada persoalan krusial di sektor pertanian Kabupaten Kuningan—dan akhirnya mengantarkan saya meraih **Peringkat I Pilmapres Tingkat Universitas Kuningan Tahun 2026**.

> "True innovation is not measured by how complex the lines of code are, but by how meaningful the impact it creates."

## Masalah Nyata: Blind Farming dan Daerah Blank Spot

Ketika mengamati praktik irigasi konvensional di lapangan, saya menemukan dua masalah yang saling berkaitan. Pertama, banyak petani masih terjebak dalam praktik *blind farming*—menyiram tanaman hanya mengandalkan insting atau jadwal kaku tanpa mengetahui data kelembapan tanah secara pasti. Akibatnya, air terbuang percuma dan energi pompa pun ikut boros.

Kedua, solusi IoT pertanian yang sering dibahas di seminar biasanya berasumsi bahwa lahan pertanian selalu punya akses listrik PLN dan sinyal Wi-Fi atau seluler yang stabil. Realitanya, banyak lahan produktif berada di area *blank spot* yang jauh dari jangkauan jaringan internet maupun sumber listrik konvensional.

Jika kita memaksakan arsitektur IoT berbasis Wi-Fi di lahan seperti itu, alat tersebut hanya akan berfungsi di ruang presentasi, bukan di kebun petani.

## Merancang Arsitektur Off-Grid untuk Lahan Tanpa Sinyal

Dari temuan lapangan tersebut, saya merumuskan gagasan sistem irigasi tetes pintar (*smart drip irrigation*) yang mampu bekerja secara **off-grid** di daerah *blank spot*. Pendekatan ini juga menjadi fondasi riset yang saya kembangkan di ekosistem **AgriNex**.

Secara garis besar, sistem dirancang dengan tiga prinsip utama:

1. **Kemandirian Energi & Sensor Lokal:** Node mikrokontroler ESP32 membaca data kelembapan tanah, suhu, dan kondisi lingkungan secara berkala tanpa bergantung pada jaringan internet publik untuk mengambil keputusan dasar.
2. **Komunikasi Jarak Jauh via LoRa:** Untuk menghubungkan node sensor yang tersebar di lahan dengan gerbang pemantauan, saya mengandalkan jaringan **LoRa** (*Long Range*) yang hemat daya dan mampu menembus area tanpa sinyal seluler.
3. **Otomatisasi Katup Berbasis Ambang Batas:** Ketika kelembapan tanah turun di bawah ambang batas tertentu, sistem secara otomatis mengaktifkan aktuator katup solenoid untuk menyalurkan air tepat ke area perakaran, sehingga pemborosan air dapat ditekan drastis.

```cpp
// Ilustrasi logika keputusan irigasi lokal saat node beroperasi off-grid
void evaluateIrrigation(float soilMoisture, float thresholdMin, float thresholdMax) {
  if (soilMoisture < thresholdMin && !valveOpen) {
    openSolenoidValve();
  } else if (soilMoisture >= thresholdMax && valveOpen) {
    closeSolenoidValve();
  }
}
```

## Pelajaran Terbesar dari Ruang Sidang Pilmapres

Menyiapkan naskah Gagasan Kreatif untuk Pilmapres memaksa saya berpikir jauh melampaui aspek teknis. Juri tidak hanya bertanya tentang bagaimana ESP32 mengirim paket data, tetapi juga: *apakah alat ini terjangkau oleh kelompok tani? Bagaimana perawatannya jika ada sensor yang kotor? Seberapa besar penghematan airnya?*

Pertanyaan-pertanyaan itu mengubah cara pandang saya sebagai *engineer*. Kompleksitas arsitektur tidak ada artinya jika pengguna di lapangan justru kesulitan mengoperasikannya. Saya belajar menyederhanakan alur kalibrasi sensor, memisahkan komponen elektronik ke dalam boks tahan cuaca, dan memastikan petani cukup memantau status lahan lewat indikator yang mudah dipahami.

Di samping itu, membawa riset dari laboratorium ke panggung Pilmapres melatih kemampuan saya menyusun argumen berbasis data. Setiap klaim efisiensi harus punya dasar logika yang jelas—mulai dari cara kerja katup solenoid hingga estimasi pengurangan pemborosan air dibandingkan metode siram manual. Pengalaman ini menjadi pengingat penting bahwa seorang *engineer* yang baik tidak hanya membangun sistem yang berjalan, tetapi juga mampu mempertanggungjawabkan dampak sosial dan keberlanjutannya.

### Key Takeaways
- Riset teknologi yang kuat selalu dimulai dari observasi masalah nyata di lapangan, bukan dari tren teknologi semata.
- Merancang IoT untuk sektor pertanian di Indonesia menuntut kesiapan menghadapi kondisi *blank spot* dan keterbatasan daya (*off-grid*).
- Kombinasi ESP32, jaringan LoRa, dan kontrol katup otomatis berbasis ambang batas mampu menghentikan praktik *blind farming*.
- Kemampuan menjelaskan dampak sosial dan kelayakan operasional sama pentingnya dengan ketangguhan kode.

Penghargaan di Pilmapres bukanlah garis finis, melainkan pengingat bahwa setiap baris kode yang kita tulis punya potensi untuk mempermudah hidup orang lain. Menurutmu, sektor lokal mana lagi yang paling membutuhkan sentuhan IoT sederhana namun berdampak?$md$,
  'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
  '6 min',
  'draft',
  ARRAY['IoT', 'Smart Agriculture', 'Pilmapres', 'AgriNex']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$"Dahlah, Mending Ternak Lele": Saat Anak IT Membangun Smart Bioflok di Desa Geresik$md$,
  'smart-bioflok-desa-geresik-iot-untuk-masyarakat',
  $md$Cerita pengabdian masyarakat di Desa Geresik: membangun sensor IoT pemantau kesehatan air kolam bioflok sekaligus mengolah panen menjadi abon dan pupuk cair.$md$,
  $md$Kalimat *"Dahlah, mending ternak lele"* sering kali muncul sebagai lelucon wajib di kalangan programmer setiap kali berhadapan dengan *bug* yang tidak kunjung ketemu atau tenggat waktu yang mencekik. Saya pun pernah mengucapkannya sambil tertawa di depan laptop.

Namun, dalam kegiatan Pengabdian Masyarakat di **Desa Geresik** bersama Pak Iwan Lesmana, warga setempat, dan Karang Taruna, lelucon itu benar-benar kami wujudkan. Tentu saja bukan dengan cara tradisional sepenuhnya, melainkan lewat sentuhan anak Teknik Informatika: **Smart Bioflok**.

> "Teknologi terhebat bukanlah teknologi yang paling rumit di atas kertas, melainkan teknologi yang diam-diam membuat hidup orang lain menjadi lebih mudah."

## Tantangan Budidaya Bioflok di Lapangan

Sistem bioflok sangat efektif untuk budidaya ikan lele di lahan terbatas karena kepadatan tebarnya tinggi dan penggunaan airnya lebih hemat. Namun, keberhasilan bioflok sangat bergantung pada kestabilan kualitas air kolam.

Selama ini, warga dan pemuda Karang Taruna harus memeriksa kondisi kolam secara manual dengan bolak-balik mengecek langsung ke lokasi. Jika perubahan kualitas air terlambat disadari, risiko ikan stres hingga gagal panen meningkat drastis. Di sisi lain, para pengelola kolam juga memiliki aktivitas harian lain yang tidak selalu memungkinkan mereka berjaga di pinggir kolam sepanjang waktu.

## Menghadirkan "Sensor Pintar" ke Kolam Warga

Bersama tim mahasiswa Teknik Informatika Universitas Kuningan, kami merancang sistem pemantauan berbasis IoT yang terhubung ke kolam bioflok warga. Fokus kami bukan membuat antarmuka yang penuh istilah teknis membingungkan, melainkan alat bantu yang praktis dibaca oleh siapa saja.

Dengan perangkat sensor yang terpasang di kolam, parameter kesehatan air dapat dipantau secara *real-time* langsung dari layar ponsel warga. Pengelola kolam tidak lagi harus menebak-nebak kondisi air atau bolak-balik melakukan pengecekan fisik hanya untuk memastikan kolam dalam keadaan aman. Jika terjadi perubahan kondisi yang membutuhkan perhatian, pengelola dapat segera mengambil tindakan pencegahan sebelum ikan mengalami stres.

Pendekatan ini membuat jadwal pemeliharaan harian warga menjadi jauh lebih efisien. Pemuda Karang Taruna yang sebelumnya harus membagi waktu antara pekerjaan utama dan giliran jaga kolam kini bisa memantau kondisi kolam bioflok dari mana saja.

### Prinsip Desain untuk Pengguna Non-Teknis
Saat membangun teknologi untuk komunitas desa, saya belajar tiga aturan penting:
- **Informasi harus langsung terbaca:** Tampilkan status kondisi air dengan indikator yang jelas, bukan sekadar deretan angka mentah.
- **Minim perawatan rumit:** Penempatan sensor dan kabel harus aman dari cipratan air dan mudah dibersihkan oleh pengelola kolam.
- **Pendampingan langsung:** Alat secanggih apa pun tidak akan bertahan lama tanpa sesi pelatihan dan serah terima pengetahuan bersama Karang Taruna.

## Tidak Berhenti di Sensor: Ekonomi Sirkular Desa

Salah satu hal paling berkesan dari program di Desa Geresik adalah pendekatan menyeluruh dari hulu ke hilir. Kami sadar bahwa teknologi pemantauan kolam hanyalah satu bagian dari ekosistem usaha warga. Jika panen melimpah tetapi nilai jualnya tetap rendah, kesejahteraan pengelola kolam belum tentu meningkat signifikan.

Selain memasang sensor IoT, tim juga mendampingi warga meningkatkan nilai tambah hasil panen lele menjadi produk olahan **Abon Lele** agar nilai jualnya jauh lebih tinggi dan daya simpannya lebih lama dibandingkan menjual ikan segar saja. Tidak berhenti di situ, limbah air dari kolam bioflok yang kaya nutrisi pun dimanfaatkan kembali menjadi **pupuk organik cair** untuk menyuburkan lahan pertanian dan sawah warga sekitar.

Kolaborasi antara akademisi seperti Pak Iwan Lesmana, mahasiswa Teknik Informatika, dan pemuda Karang Taruna ini menunjukkan pola pengabdian yang saling melengkapi. Warga membawa kearifan lokal dan pengalaman budidaya di lapangan, sementara kami membantu menerjemahkan kebutuhan mereka ke dalam sistem pemantauan yang lebih terukur. Dari proyek ini, saya belajar bahwa mendengarkan keluhan pengguna di pinggir kolam jauh lebih berharga daripada berdebat soal pilihan teknologi di ruang rapat.

### Key Takeaways
- Masalah sehari-hari di masyarakat desa sering kali menjadi ruang terbaik untuk menguji manfaat nyata ilmu rekayasa perangkat lunak dan IoT.
- Sistem IoT untuk masyarakat harus mengutamakan kepraktisan antarmuka dan kemudahan perawatan di lapangan.
- Integrasi teknologi dengan pengolahan pascapanen (seperti abon lele dan pupuk organik cair) menciptakan dampak ekonomi yang berkelanjutan.

Pulang dari Desa Geresik, saya menyadari satu hal penting: menjadi *engineer* bukan hanya soal mengejar metrik performa di server, tetapi juga tentang bagaimana keahlian kita bisa ikut menjaga kolam warga tetap sehat dan panen mereka makin berkah.$md$,
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'draft',
  ARRAY['IoT', 'Pengabdian Masyarakat', 'Smart Bioflok', 'TechForGood']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Membangun Haibooth: Cara Kami Menghadirkan Digital Photobooth Tanpa Ribet di Event Kampus$md$,
  'membangun-haibooth-digital-photobooth-untuk-event',
  $md$Di balik lahirnya haibooth.ghiffa.dev: solusi photobooth berbasis web tanpa install aplikasi untuk mendongkrak engagement event HIMA-TI secara hemat biaya.$md$,
  $md$Mengelola sebuah acara kampus itu melelahkan. Panitia sudah habis tenaga mengurus perizinan, konsumsi, susunan acara, hingga perlengkapan teknis. Sayangnya, urusan dokumentasi dan pengalaman peserta di sela-sela acara sering kali mentok di gaya yang itu-itu saja.

Kami sempat terpikir untuk menyewa alat *photobooth* fisik agar peserta acara punya kenang-kenangan yang seru. Masalahnya, biaya sewa perangkat *photobooth* cukup menguras anggaran organisasi mahasiswa. Di titik itulah, sebagai anggota Divisi IPTEK HIMA-TI Universitas Kuningan, saya bertanya pada diri sendiri: *bagaimana caranya menghadirkan pengalaman photobooth yang seru, tetap hemat biaya, dan bisa diakses siapa saja?*

Dari pertanyaan sederhana itulah lahir **Haibooth** (`haibooth.ghiffa.dev`).

> "Produk yang sukses di sebuah event bukanlah yang paling canggih fiturnya, melainkan yang paling minim friksi saat digunakan oleh peserta yang sedang buru-buru."

## Fokus pada Frictionless Experience

Kesalahan umum saat membuat aplikasi pendamping acara adalah meminta peserta mengunduh aplikasi terlebih dahulu. Di tengah acara yang ramai, dengan kuota dan memori ponsel yang terbatas, hampir tidak ada peserta yang mau repot memasang aplikasi baru hanya untuk berfoto.

Oleh karena itu, sejak hari pertama saya merancang Haibooth sebagai platform berbasis web yang langsung jalan di browser ponsel masing-masing peserta. Alur pengalamannya saya pangkas menjadi sesederhana mungkin:

1. Peserta memindai tautan atau membuka `haibooth.ghiffa.dev` langsung dari browser HP.
2. Peserta memilih tata letak (*layout*) foto yang diinginkan.
3. Peserta memilih bingkai (*custom frame*) yang sudah disesuaikan dengan identitas visual acara—seperti Workshop Ignite atau Pengabdian Masyarakat.
4. *Strike a pose*, dan hasil cetakan digital berkualitas tinggi langsung siap diunduh dan dibagikan ke media sosial.

## Mengapa Custom Frame Penting untuk Branding Event?

Bagi panitia acara, Haibooth bukan sekadar mainan foto-foto. Ketika puluhan peserta mengunggah hasil foto mereka ke Instagram Story lengkap dengan bingkai acara HIMA-TI, jangkauan organik (*organic engagement*) acara tersebut langsung naik tanpa biaya iklan tambahan.

Peserta pulang membawa kenangan visual yang estetik, sementara penyelenggara acara mendapatkan dokumentasi sekaligus promosi alami. Sebuah *win-win solution* yang lahir dari pemanfaatan web modern. Lebih jauh lagi, karena seluruh proses berjalan di sisi browser tanpa membutuhkan server rendering foto yang berat, biaya operasionalnya nyaris nol sehingga bisa dipakai berulang kali di berbagai program kerja organisasi—mulai dari seminar teknologi, workshop sekolah, hingga kegiatan pengabdian masyarakat.

## Pelajaran Teknis: Merancang UI/UX untuk Kondisi Lapangan

Membangun aplikasi untuk dipakai langsung di keramaian acara memberi saya banyak pelajaran berharga tentang desain antarmuka dan keandalan sisi klien:

- **Tombol harus besar dan jelas:** Pengguna memakai aplikasi sambil berdiri dan berpose bersama teman-temannya, jadi hierarki tombol utama seperti *Start* dan *Capture* harus langsung terlihat tanpa perlu berpikir.
- **Pratinjau kamera yang responsif:** Penanganan izin kamera browser (*MediaDevices API*) dan pencerminan pratinjau harus mulus agar pengguna merasa nyaman saat bergaya.
- **Ringan di berbagai perangkat:** Tidak semua peserta memakai ponsel *flagship*, sehingga proses komposisi gambar dan bingkai di sisi klien menggunakan HTML5 Canvas harus tetap ringan agar tidak terjadi jeda saat tombol unduh ditekan.

```js
// Contoh sederhana memicu akses kamera depan di browser via MediaDevices API
async function startCameraPreview(videoEl) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false
  });
  videoEl.srcObject = stream;
}
```

Selain sisi teknis, menguji langsung aplikasi di tengah acara kampus membuat saya sadar betapa berharganya umpan balik langsung dari pengguna. Ketika melihat peserta langsung tersenyum, mengulang pose, lalu mengunggah hasil fotonya ke media sosial dalam hitungan detik, di situlah validasi produk yang sesungguhnya terjadi. Ditambah lagi, pemrosesan foto secara lokal di perangkat pengguna membuat privasi tetap terjaga tanpa perlu menyimpan ribuan berkas gambar mentah di server organisasi.

### Key Takeaways
- Keterbatasan anggaran organisasi justru sering menjadi pemicu terbaik untuk melahirkan inovasi produk digital.
- Menghilangkan langkah instalasi (*zero-install web app*) adalah kunci agar peserta acara mau langsung mencoba produk yang kita buat.
- Menyatukan kebutuhan hiburan pengguna dengan identitas branding acara menciptakan efek berantai pada *engagement* media sosial.

Melihat teman-teman antusias berpose dan langsung memamerkan hasil foto Haibooth di media sosial mereka adalah kepuasan tersendiri bagi seorang *builder*. Bahkan, beberapa panitia acara lain di kampus mulai menanyakan bagaimana cara menyesuaikan bingkai acara mereka sendiri di platform yang sama. Kalau kamu sedang merancang acara komunitas, masalah kecil apa yang menurutmu bisa diselesaikan dengan satu aplikasi web sederhana?$md$,
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'draft',
  ARRAY['Web Development', 'Product Engineering', 'UI/UX', 'HIMA-TI']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Roadmap Menjadi Software Engineer dari Nol: Catatan dari Technoversary HIMA-TI UNIKU$md$,
  'roadmap-software-engineer-dari-nol-technoversary',
  $md$Rangkuman insight berharga dari Kang Avip Syaifulloh di Technoversary HIMA-TI: realita industri, urutan belajar agar tidak tersesat, dan hack timeline kuliah.$md$,
  $md$Banyak mahasiswa informatika membayangkan kehidupan seorang *software engineer* seperti potongan klip estetik di media sosial: duduk santai di kafe, mengetik kode dengan layar gelap, lalu gajian setiap bulan. Namun, di acara **Technoversary HIMA-TI Universitas Kuningan** (Desember 2025), Kang Avip Syaifulloh membongkar realita di balik layar industri IT dengan sangat jujur.

Buat kamu yang sedang merintis karier di bidang *software engineering* dari nol atau masih duduk di bangku kuliah, saya merangkum seluruh catatan penting dari sesi tersebut—ditambah refleksi pribadi saya selama membangun berbagai proyek.

> "Ngoding itu nggak cuma ngetik asyik di kafe. Kamu bakal diuji oleh teknologi yang berubah cepat, codebase warisan programmer lama, hingga kejaran deadline di tengah masa Tech Winter."

## Realita & Tantangan di Lapangan (Biar Nggak Kaget)

Memasuki industri teknologi berarti siap beradaptasi dengan perubahan yang konstan. *Framework* yang populer hari ini bisa saja bergeser dua tahun lagi. Selain itu, di dunia kerja nyata kamu jauh lebih sering membaca dan memperbaiki *codebase* lama milik orang lain daripada menulis proyek dari halaman kosong.

Tekanan tenggat waktu juga nyata. Karena itu, menjaga kesehatan mental dan *work-life balance* bukan lagi sekadar gaya hidup, melainkan strategi bertahan hidup agar tidak mengalami *burnout* di tengah ketatnya persaingan industri saat ini.

## Roadmap Belajar Terstruktur (Biar Nggak Kesaasar)

Salah satu penyebab pemula cepat menyerah adalah langsung melompat ke *framework* populer tanpa menguasai fondasi. Urutan belajar yang disarankan agar jalurmu tetap kokoh adalah:

1. **Kuasai Git terlebih dahulu:** Sebelum menulis aplikasi besar, pahami cara mengelola versi berkas, membuat cabang (*branch*), dan berkolaborasi lewat Git.
2. **Perkuat fundamental HTML & CSS:** Pahami struktur semantik dokumen web dan teknik *layouting* sebelum bergantung pada pustaka komponen siap pakai.
3. **Asah logika dengan JavaScript:** Pahami cara kerja variabel, fungsi, manipulasi DOM, dan *asynchronous programming* dengan JavaScript murni.
4. **Baru masuk ke Framework:** Setelah fondasi di atas matang, barulah melangkah ke React untuk sisi antarmuka atau Node.js untuk sisi server.

## Skill Wajib Selain Ngoding

Memahami bahasa pemrograman, struktur data, dan algoritma memang merupakan syarat dasar (*basic requirement*) untuk lolos wawancara teknis dan menyelesaikan masalah logika. Namun, di tim teknik profesional, kemampuan menulis kode saja tidak cukup untuk membuatmu menonjol.

Kamu juga wajib mengasah **soft skill komunikasi** agar bisa berkolaborasi dengan desainer, manajer produk, dan sesama *engineer*. Di samping itu, bangun pola pikir yang selalu ingin tahu dan rajin mengeksplorasi teknologi baru tanpa menunggu disuruh dosen atau atasan.

## Hack Timeline Anak Kampus (Semester 1 hingga 8)

Jika kamu masih kuliah, jangan menunggu wisuda baru mulai mencari pengalaman. Gunakan strategi *timeline* berikut untuk mencuri *start* karier:

- **Semester 1–6:** Fokus mengasah keterampilan teknis, mengerjakan proyek nyata, dan memperbanyak koneksi lewat komunitas.
- **Semester 6:** Mulai aktif berburu tempat magang di perusahaan IT yang memiliki standar kerja baik.
- **Akhir Semester 6:** Buktikan etos kerja dan kemampuan terbaikmu selama masa magang agar tim dan atasan terkesan.
- **Semester 7:** Mulai bekerja secara profesional sebagai *Software Engineer*, lalu ambil topik skripsi yang relevan dengan proyek kerjamu agar tidak bekerja dua kali.
- **Semester 8:** Tuntaskan penulisan skripsi dan lulus tepat waktu dengan portofolio kerja yang sudah siap.

## Jangan Ngoding di Goa!

Pesan penutup yang paling menempel dari sesi tersebut adalah pentingnya keluar dari gua. Jangan hanya belajar sendirian di kamar tanpa pernah berinteraksi dengan ekosistem luar.

Mulailah dengan bergabung ke komunitas IT aktif (seperti komunitas Discord WPU), rajin berbagi tulisan atau konten edukasi, ikut menjadi pembicara di seminar kampus, berkontribusi ke proyek *open source*, atau bahkan mencoba membangun produk rintisan (*tech startup*) sendiri.

### Key Takeaways
- Kuasai fondasi secara berurutan (Git → HTML/CSS → JavaScript) sebelum tergoda melompat ke *framework*.
- Keseimbangan antara *hard skill* (algoritma & struktur data) dan *soft skill* (komunikasi tim) menentukan seberapa jauh kariermu melangkah.
- Manfaatkan semester 6 dan 7 untuk magang dan bekerja agar lulus kuliah dengan pengalaman nyata, bukan sekadar ijazah.
- Bangun *networking* di komunitas teknologi agar peluang karier dan kolaborasi datang menghampirimu.

Sekarang coba lihat kembali posisi belajarmu hari ini: fondasi mana yang masih perlu kamu perkuat sebelum melangkah ke tahap berikutnya?$md$,
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
  '7 min',
  'draft',
  ARRAY['Career', 'Software Engineering', 'Roadmap', 'Mahasiswa IT']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Mengapa Gamifikasi Mengubah Cara Kita Belajar? Pelajaran dari Harta Karun Angka hingga SkillStreak$md$,
  'mengapa-gamifikasi-mengubah-cara-belajar',
  $md$Bagaimana merancang game edukasi RPG Harta Karun Angka hingga meraih Juara 2 internasional dan HAKI Kemenkumham menginspirasi lahirnya SkillStreak.$md$,
  $md$Hampir semua orang setuju bahwa proses belajar menjadi jauh lebih efektif ketika terasa menyenangkan. Namun, di ruang kelas tradisional maupun platform belajar daring, materi teknis seperti matematika atau pemrograman sering kali disajikan secara kaku—penuh rumus dan latihan soal yang terasa seperti beban.

Saat bersama tim mengembangkan game edukasi **Harta Karun Angka**, saya melihat langsung bagaimana perubahan medium penyampaian mampu mengubah sikap siswa terhadap pelajaran yang sebelumnya dianggap menakutkan. Pengalaman itu pula yang kelak menjadi bahan bakar utama saat saya merancang platform belajar coding **SkillStreak**.

> "Gamifikasi bukan sekadar menempelkan skor atau lencana ke dalam materi pelajaran, melainkan merancang ulang cara otak kita merasakan progres."

## Tiga Elemen Gamifikasi yang Benar-Benar Bekerja

Banyak proyek edukasi gagal menerapkan gamifikasi karena hanya menambahkan poin tanpa memikirkan alur psikologis pemainnya. Dari pengalaman merancang *Harta Karun Angka*, ada tiga prinsip yang paling terasa dampaknya:

1. **Tantangan Bertahap yang Menjaga Ritme:** Materi tidak langsung dilempar sekaligus dalam tingkat kesulitan tinggi. Dalam *Harta Karun Angka*, konsep barisan dan deret aritmetika dipecah menjadi teka-teki petualangan bertahap sehingga siswa merasa tertantang, namun tidak kewalahan.
2. **Umpan Balik Langsung (*Instant Feedback*):** Dalam ujian kertas konvensional, siswa harus menunggu berhari-hari untuk tahu apakah jawabannya benar. Di dalam game RPG interaktif, setiap langkah langsung mendapat respons sehingga siswa bisa belajar dari kesalahan detik itu juga.
3. **Rasa Pencapaian (*Sense of Accomplishment*):** Ketika berhasil memecahkan teka-teki dan membuka area baru, siswa merasakan kepuasan emosional yang mendorong mereka melangkah ke tantangan berikutnya secara sukarela.

## Dari Ide Kampus Menuju Pengakuan Internasional & HAKI

Pendekatan petualangan interaktif pada *Harta Karun Angka* melatih siswa berpikir logis, sistematis, dan konsisten tanpa merasa sedang "dipaksa belajar".

Kerja keras tim kami terbayar ketika game ini berhasil meraih **Juara 2 di ajang The International Digital Mathematics Game Competition (DMGC) 2025**. Lebih jauh lagi, karya ini telah resmi tercatat dalam pendaftaran Hak Kekayaan Intelektual (HAKI) oleh Direktorat Jenderal Kekayaan Intelektual Kemenkumham dengan nomor registrasi **EC002025094494** pada Juli 2025.

Pencapaian tersebut membuktikan bahwa inovasi teknologi pendidikan buatan mahasiswa daerah pun mampu bersaing dan diakui secara resmi. Selain memberi pengakuan hukum atas karya tim, proses pendaftaran HAKI juga mengajarkan kami pentingnya mendokumentasikan aset intelektual sejak dini agar produk edukasi memiliki pijakan yang kuat untuk dikembangkan lebih luas.

## Benang Merah Menuju SkillStreak.id

Setelah melihat betapa efektifnya mekanik RPG untuk mengajarkan matematika, saya bertanya: *mengapa pendekatan yang sama tidak kita terapkan untuk belajar software engineering?*

Banyak calon developer menyerah di bulan pertama bukan karena mereka kurang cerdas, melainkan karena belajar coding sendirian terasa seperti berjalan di terowongan gelap tanpa penanda jarak. Pertanyaan itu akhirnya melahirkan **SkillStreak** (`skillstreak.id`). Alih-alih meminta pembelajar hanya menonton video berjam-jam secara pasif, SkillStreak mengambil elemen terbaik dari dunia game untuk menjaga konsistensi belajar pemrograman setiap hari:

- **Experience Points (XP) & Leveling:** Setiap tantangan yang berhasil diselesaikan langsung mengonversi usaha belajar menjadi angka progres yang terlihat nyata.
- **Daily Streak:** Membangun kebiasaan menulis kode sedikit demi sedikit setiap hari jauh lebih efektif daripada belajar maraton lalu berhenti berminggu-minggu.
- **Evaluator Kode Langsung:** Pembelajar bisa langsung menulis dan menguji kode di browser untuk mendapatkan umpan balik instan tanpa terhambat urusan instalasi *environment*.
- **Liga Mingguan:** Kompetisi sehat bersama sesama pembelajar membuat proses mengasah logika terasa hidup.

```ts
// Contoh model sederhana perhitungan progres XP & level di platform EdTech
export function calculateLevel(totalXp: number): number {
  return Math.floor(Math.sqrt(totalXp / 100)) + 1;
}
```

Baik di *Harta Karun Angka* maupun di *SkillStreak*, filosofinya tetap sama: ketika rasa ingin tahu bertemu dengan mekanisme umpan balik yang menyenangkan, belajar berhenti terasa sebagai kewajiban dan berubah menjadi petualangan.

### Key Takeaways
- Gamifikasi yang efektif berfokus pada tantangan bertahap, umpan balik instan, dan rasa pencapaian yang nyata.
- Mengemas konsep abstrak seperti deret aritmetika ke dalam petualangan RPG terbukti meningkatkan keterlibatan siswa.
- Validasi kompetisi internasional dan pencatatan HAKI (`EC002025094494`) menunjukkan bahwa produk EdTech lokal memiliki nilai inovasi yang kuat.
- Prinsip yang sama kini menjadi fondasi utama pengembangan platform belajar coding di `skillstreak.id`.

Belajar hal baru tidak harus selalu terasa seperti hukuman yang membosankan. Menurutmu, topik pelajaran atau keahlian teknis apa yang paling cocok diubah menjadi pengalaman belajar interaktif?$md$,
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'draft',
  ARRAY['Gamification', 'EdTech', 'Game Development', 'Innovation']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Mengajar Robotika untuk Anak SMP dengan Analogi Tubuh Manusia$md$,
  'mengajar-robotika-anak-smp-analogi-tubuh-manusia',
  $md$Pengalaman mengisi materi robotika di Desa Ciputat: bagaimana menyederhanakan konsep sensor dan aktuator bagi siswa SMP lewat analogi panca indra dan otot.$md$,
  $md$Bagaimana cara termudah menjelaskan cara kerja robotika kepada siswa SMP yang mungkin baru pertama kali melihat papan mikrokontroler? Jika saya langsung membuka slide berisi diagram blok sistem tertanam, sinyal PWM, atau protokol komunikasi serial, bisa dipastikan setengah ruangan akan mengantuk dalam sepuluh menit pertama.

Tantangan itulah yang saya hadapi saat mendapat kesempatan membawakan materi pengenalan robotika dalam kegiatan **Pengabdian Masyarakat Himpunan Mahasiswa Teknik Informatika (HIMA-TI)** di **Desa Ciputat**.

Setelah berpikir sejenak sebelum sesi dimulai, saya menyadari bahwa jawabannya sebenarnya sudah menempel pada diri kita sendiri sejak lahir: **tubuh manusia**.

> "Teknologi, serumit apa pun arsitekturnya, akan selalu lebih mudah dipahami dan terasa bermakna ketika kita mampu menghubungkannya dengan kehidupan nyata."

## Memetakan Robot ke Anatomi Tubuh Kita

Begitu sesi dimulai, saya meminta adik-adik SMP membayangkan apa yang terjadi saat tangan mereka tidak sengaja menyentuh gelas berisi air panas. Mata melihat atau kulit merasakan panas, sinyal dikirim ke kepala untuk berpikir, lalu otot tangan otomatis menarik diri.

Dari cerita sederhana itu, seluruh komponen inti robotika langsung terjawab dengan sendirinya:

- **Sensor = Panca Indra:** Sama seperti mata untuk melihat, telinga untuk mendengar, dan kulit untuk merasakan suhu, robot menggunakan sensor ultrasonik untuk "melihat" jarak rintangan, sensor suhu untuk merasakan panas, dan sensor cahaya untuk mengenali gelap atau terang.
- **Mikrokontroler = Otak:** Semua informasi dari sensor dikirim ke mikrokontroler. Di sinilah keputusan diambil berdasarkan instruksi (program) yang sudah kita tanamkan.
- **Aktuator = Otot & Gerak:** Setelah otak memutuskan sesuatu, perintah dikirim ke aktuator seperti motor DC, servo, atau pompa. Merekalah "otot" robot yang bertugas menggerakkan roda, memutar lengan, atau menyalakan lampu.

## Momen "Aha!" di Ruang Kelas Desa Ciputat

Melihat ekspresi berbinar—*"aha moment"*—di mata adik-adik SMP saat mereka sadar bahwa robot canggih di film atau pabrik ternyata meniru cara kerja tubuh mereka sendiri adalah pengalaman yang sangat berkesan.

Seketika jarak psikologis mereka terhadap teknologi menghilang. Mereka tidak lagi melihat robot sebagai benda asing yang hanya milik ilmuwan di laboratorium luar negeri, melainkan sesuatu yang masuk akal dan bisa mereka pelajari. Beberapa siswa bahkan langsung aktif menebak sensor apa saja yang kira-kira dipakai pada pintu otomatis pusat perbelanjaan atau lampu taman yang menyala sendiri saat malam tiba.

Diskusi interaktif semacam itulah yang paling saya tunggu saat mengajar. Ketika siswa mulai menghubungkan konsep sensor dan aktuator dengan benda-benda di sekitar mereka, di titik itulah benih rasa ingin tahu di bidang STEM mulai tumbuh secara alami.

## Pelajaran Komunikasi untuk Seorang Engineer

Pengalaman mengajar di Desa Ciputat juga menjadi cermin berharga bagi saya pribadi. Di dunia teknik, kita sering terjebak dalam jargon teknis untuk terlihat pintar—mulai dari menyebut protokol komunikasi, arsitektur sistem, hingga istilah *embedded* yang asing bagi orang awam. Padahal, ukuran pemahaman yang sesungguhnya justru terlihat saat kita mampu menjelaskan konsep kompleks kepada seseorang yang belum pernah mendengarnya sama sekali.

Jika kamu belum bisa menjelaskan cara kerja sistem yang kamu bangun dengan bahasa sederhana, kemungkinan besar ada bagian dari sistem tersebut yang belum benar-benar kamu pahami secara utuh. Kemampuan membangun analogi yang tepat—seperti panca indra, otak, dan otot—tidak hanya berguna saat mengajar anak SMP di desa, tetapi juga saat menjelaskan arsitektur aplikasi kepada klien non-teknis atau mempresentasikan produk di depan investor dan juri lomba.

Menyederhanakan materi tanpa mengorbankan kebenaran konsepnya adalah keterampilan yang terus saya latih hingga hari ini. Karena pada akhirnya, teknologi akan selalu menjadi milik lebih banyak orang ketika kita mau membuka pintunya dengan bahasa yang ramah.

### Key Takeaways
- Analogi tubuh manusia (sensor sebagai panca indra, mikrokontroler sebagai otak, aktuator sebagai otot) sangat efektif menjembatani pemahaman STEM bagi pemula.
- Menghilangkan ketakutan awal terhadap teknologi jauh lebih penting daripada langsung menjejali siswa dengan istilah teknis.
- Mengajar masyarakat dan pelajar melatih *engineer* untuk menyederhanakan komunikasi teknis tanpa kehilangan esensi logikanya.

Semoga suatu hari nanti, salah satu dari adik-adik di Desa Ciputat yang hari itu duduk menyimak dengan mata berbinar benar-benar tumbuh menjadi perancang robot dan sistem cerdas masa depan. Tugas kita sebagai mahasiswa teknologi hanyalah membantu menyalakan percikan rasa penasaran pertama itu sejak dini.$md$,
  'https://images.unsplash.com/photo-1561557944-6e7860d113eb?auto=format&fit=crop&w=1200&q=80',
  '5 min',
  'draft',
  ARRAY['Robotics', 'STEM Education', 'Pengabdian Masyarakat', 'IoT']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

INSERT INTO public.articles (
  title,
  slug,
  description,
  content,
  cover_image,
  read_time,
  status,
  tags
) VALUES (
  $md$Code Builds the Product, Communication Builds the Bridge: Pelajaran dari SMK hingga Panggung Nasional$md$,
  'code-builds-the-product-communication-builds-the-bridge',
  $md$Refleksi perjalanan dari jurusan RPL SMKN 2 Kuningan, merancang LSP SCADA, membawa REThreee ke Astra Vocapreneur, hingga pentingnya soft skill bagi programmer.$md$,
  $md$Ada satu stereotipe klasik yang sudah puluhan tahun melekat pada anak IT: pendiam, introvert, dan lebih nyaman berbicara dengan layar monitor daripada berbicara di depan manusia. Jujur saja, di masa-masa awal belajar pemrograman, saya pun sempat merasa cukup dengan hanya menulis kode di balik layar.

Namun, perjalanan saya sejak duduk di bangku jurusan **Rekayasa Perangkat Lunak (RPL) SMKN 2 Kuningan** hingga melangkah ke berbagai panggung kompetisi membuktikan sebaliknya. Di era sekarang, kemampuan teknis yang hebat sering kali tidak cukup jika kita tidak mampu menyampaikannya kepada orang lain.

> "Code builds the product, but communication builds the bridge."

## Fondasi Tiga Tahun di SMKN 2 Kuningan

Tiga tahun menempuh pendidikan di RPL SMKN 2 Kuningan memberi saya ribuan baris kode pertama sekaligus fondasi disiplin rekayasa perangkat lunak. Menjelang kelulusan pada Mei 2024, saya bersyukur dapat menutup babak tersebut dengan meraih predikat **nilai tertinggi Uji Kompetensi Keahlian (UKK) RPL tahun 2024**.

Di masa-masa itu pula saya dipercaya menggarap proyek nyata seperti **LSP SCADA App** untuk mendigitalisasi alur sertifikasi profesi siswa di LSP-P1 SMKN 2 Kuningan—dari pendaftaran, unggah dokumen, hingga modul penilaian asesor secara *real-time*. Proyek ini mengajarkan saya bahwa aplikasi yang baik harus menjawab kebutuhan alur kerja pengguna di lapangan, bukan sekadar memuaskan ego teknis pembuatnya.

## Membawa Keresahan Lingkungan ke Panggung Nasional lewat REThreee

Titik balik terbesar dalam pemahaman saya tentang komunikasi terjadi ketika saya dan tim memberanikan diri membawa gagasan **REThreee** ke ajang *Business Plan Competition* Universitas Kuningan pada 2023. REThreee adalah konsep *marketplace* digital untuk menghubungkan pengrajin produk daur ulang dan barang ramah lingkungan dengan pembeli yang peduli keberlanjutan.

Gagasan itu berhasil meraih **Juara 1**, lalu membawa kami melangkah lebih jauh sebagai salah satu dari **20 finalis SMK se-Indonesia dalam program Astra Vocapreneur** di Desa Sejahtera Astra Mangunan, Yogyakarta pada Juli 2023.

Di hadapan dewan juri dan perwakilan PT Astra International Tbk, tidak ada yang bertanya tentang berapa baris kode yang kami tulis. Mereka ingin mendengar visi, keberlanjutan model bisnis, dampak sosial bagi pengrajin lokal, dan seberapa yakin kami mampu mengeksekusinya. Di panggung itulah saya sadar bahwa seorang *programmer* modern harus mampu menjadi *storyteller*—menerjemahkan bahasa teknis menjadi visi yang mudah dipahami semua orang.

Pengalaman berinteraksi dengan sesama finalis dari berbagai daerah di Indonesia juga membuka wawasan saya bahwa produk digital terbaik selalu lahir dari empati terhadap masalah nyata di sekitar kita. Tanpa kemampuan mendengarkan dan menyampaikan ide dengan jernih, solusi teknis paling canggih sekalipun akan sulit mendapatkan dukungan dari mitra maupun pengguna.

## Terus Belajar dari Mentor dan Komunitas

Setelah lulus SMK dan melanjutkan studi di Teknik Informatika Universitas Kuningan, saya tetap memegang prinsip untuk tidak berhenti belajar dari para praktisi yang lebih berpengalaman. Salah satu momen berkesan terjadi di **DevFest Bandung 2024**, ketika saya berkesempatan bertemu langsung dengan Bapak **Sandhika Galih**—sosok dosen dan kreator edukasi pemrograman yang menjadi salah satu inspirasi utama saya sejak masih berseragam SMK.

Pertemuan semacam itu mengingatkan saya bahwa sebanyak apa pun pencapaian kecil yang sudah diraih, gelas kita harus selalu tetap kosong untuk menerima ilmu baru. Mengikuti konferensi pengembang, berdiskusi di komunitas, dan mendengarkan pengalaman orang-orang yang sudah lebih dulu menempuh jalan ini membantu saya menjaga perspektif agar tetap rendah hati dan terus bertumbuh.

Kini, setiap kali membangun proyek baru—baik aplikasi perbankan, sistem IoT pertanian, maupun platform belajar coding—saya selalu membawa dua bekal utama dari perjalanan panjang tersebut: ketelitian teknis untuk memastikan sistem berjalan andal, dan kepekaan komunikasi untuk memastikan solusi tersebut benar-benar dipahami dan dirasakan manfaatnya oleh manusia di baliknya.

### Key Takeaways
- *Hard skill* membangun produk, tetapi *soft skill* komunikasi dan presentasi membangun jembatan kepercayaan dengan klien, pengguna, dan juri.
- Pengalaman mengerjakan sistem nyata sejak bangku SMK (seperti LSP SCADA) melatih kepekaan terhadap kebutuhan bisnis pengguna.
- Kompetisi kewirausahaan seperti *Astra Vocapreneur* mengasah kemampuan menerjemahkan solusi teknologi menjadi nilai dampak yang jelas.
- Kelulusan atau penghargaan hanyalah garis awal; *the real coding—and learning—begins now*.

Buat kamu yang saat ini masih merasa canggung saat harus mempresentasikan proyek buatanmu sendiri, mulailah berlatih dari ruang diskusi kecil bersama teman satu tim. Produk hebatmu pantas didengar oleh lebih banyak orang.$md$,
  'https://images.unsplash.com/photo-1515187029135-18ee286d14f9?auto=format&fit=crop&w=1200&q=80',
  '6 min',
  'draft',
  ARRAY['Career', 'Soft Skills', 'Entrepreneurship', 'Personal Growth']::text[]
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  read_time = EXCLUDED.read_time,
  tags = EXCLUDED.tags;

COMMIT;
