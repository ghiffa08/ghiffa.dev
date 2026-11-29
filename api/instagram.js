/**
 * Vercel Serverless Function to fetch Instagram feed.
 * Accesses a secure process.env.IG_ACCESS_TOKEN and applies Global Edge Caching.
 * Automatically falls back to Haikal's real curated posts if token expires.
 */

const REAL_INSTAGRAM_POSTS = [
  {
    id: 'ig-real-1',
    media_type: 'IMAGE',
    media_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1794579076/pwm0xapugpil7cza8onc.png',
    caption: 'Smart Agriculture IoT Telemetry\nMembangun hardware-software bridge: ESP32 sensor networks, LoRa long-range telemetry, dan real-time monitoring dashboard dengan Laravel Reverb. Bridging bits and atoms.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-11-20T10:00:00Z'
  },
  {
    id: 'ig-real-2',
    media_type: 'IMAGE',
    media_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783668568/cpezjuo93lqirexqkvzb.png',
    caption: 'Digital Bank Raksa Platform\nProduction deployment sistem perbankan online modern untuk pembukaan rekening digital, pengajuan kredit, dan penanganan pengaduan nasabah secara aman.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-11-12T14:30:00Z'
  },
  {
    id: 'ig-real-3',
    media_type: 'IMAGE',
    media_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783713349/qx9gf4vizsixumclht13.jpg',
    caption: 'Pencatatan Hak Cipta Kemenkumham RI\nResmi terdaftar Hak Cipta di Kementerian Hukum dan HAM Republik Indonesia untuk karya Game Edukasi Harta Karun Angka. Dedikasi dalam gamified education.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-10-25T09:15:00Z'
  },
  {
    id: 'ig-real-4',
    media_type: 'IMAGE',
    media_url: 'https://myciozcwwvziuqlqxhpq.supabase.co/storage/v1/object/public/portfolio-media/projects/0.2161669911915305.avif',
    caption: 'Kredit Raksa Analytica\nAutomasi analisis kelayakan kredit perbankan berbasis algoritma rasio finansial terintegrasi untuk pengambilan keputusan yang cepat, presisi, dan objektif.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-10-05T16:20:00Z'
  },
  {
    id: 'ig-real-5',
    media_type: 'IMAGE',
    media_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714135/f2p9oyiqe0hvurgsevhx.jpg',
    caption: 'Juara 1 Mahasiswa Berprestasi (Pilmapres)\nPencapaian Juara 1 Pemilihan Mahasiswa Berprestasi Tingkat Fakultas Ilmu Komputer, Universitas Kuningan. Bukti komitmen dalam rekayasa teknologi.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-09-18T11:45:00Z'
  },
  {
    id: 'ig-real-6',
    media_type: 'IMAGE',
    media_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783626185/dbbffblvvangiizxkudh.jpg',
    caption: 'Sertifikasi Kompetensi BNSP Software Engineering\nSertifikasi Profesi Nasional (BNSP) bidang Rekayasa Perangkat Lunak (Software Development) menjamin standar kompetensi industri berstandar nasional.',
    permalink: 'https://www.instagram.com/haikaljibraan',
    timestamp: '2026-08-30T08:00:00Z'
  }
];

export default async function handler(req, res) {
  const token = process.env.IG_ACCESS_TOKEN || process.env.VITE_INSTAGRAM_TOKEN;

  // Parse limit from request query, default to 50
  const limit = req.query?.limit ? parseInt(req.query.limit, 10) : 50;

  if (!token) {
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ data: REAL_INSTAGRAM_POSTS.slice(0, limit) });
  }

  try {
    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=${limit}&access_token=${token}`
    );

    if (!response.ok) {
      // If token expired or failed, gracefully return real curated posts rather than throwing error
      res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
      return res.status(200).json({ data: REAL_INSTAGRAM_POSTS.slice(0, limit) });
    }

    const data = await response.json();

    // Cache responses at the edge for 1 hour, allowing stale-while-revalidate for up to 24 hours
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(data);
  } catch (error) {
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ data: REAL_INSTAGRAM_POSTS.slice(0, limit) });
  }
}
