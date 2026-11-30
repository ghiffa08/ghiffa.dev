/**
 * Vercel Serverless Function to fetch Instagram feed.
 * Accesses a secure process.env.IG_ACCESS_TOKEN and applies Global Edge Caching.
 * Automatically falls back to Haikal's real curated posts if token expires.
 */

const REAL_INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    permalink: "https://www.instagram.com/p/DDS_AlvTWUy/",
    caption: "Merupakan sebuah kehormatan bisa bertemu langsung dengan sosok yang sangat berpengaruh dalam perjalanan saya, Bapak Sandhika Galih di DevFest Bandung 2024. We are programmers, unite!",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786879160/oslgl5w432fjmnojpeqj.png",
    timestamp: "2024-12-08T00:05:47+0000"
  },
  {
    id: "ig-2",
    permalink: "https://www.instagram.com/p/C6vZglurhj1/",
    caption: "Tiga tahun, ribuan baris kode. Meraih predikat nilai tertinggi Uji Kompetensi Keahlian (UKK) di SMKN 2 Kuningan jurusan Rekayasa Perangkat Lunak. The real coding begins now!",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714204/bnv45qjsh61acgc9xjcy.jpg",
    timestamp: "2024-05-09T08:13:32+0000"
  },
  {
    id: "ig-3",
    permalink: "https://www.instagram.com/p/CvUx7g2LQmt/",
    caption: "Program Astra Voca Preneur di Desa Sejahtera Astra, Mangunan Yogyakarta. Membawa ide lingkungan RETHREEE ke panggung nasional bersama PT Astra International Tbk.",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714016/vcjgxnflef3o6blw3v1o.jpg",
    timestamp: "2023-07-30T14:22:06+0000"
  },
  {
    id: "ig-4",
    permalink: "https://www.instagram.com/p/CqQBrFXL-LN/",
    caption: "Marketplace digital REThreee untuk pengrajin daur ulang dan eco-friendly diapresiasi Juara 1. Validasi bahwa ide anak muda untuk lingkungan bisa punya panggung.",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1790349503/o6nrysdsqeq6qmcrbouh.jpg",
    timestamp: "2023-03-26T11:26:30+0000"
  },
  {
    id: "ig-5",
    permalink: "https://www.instagram.com/p/DDS_AlvTWUy/",
    caption: "Piagam Penghargaan Juara 1 Mahasiswa Berprestasi (Pilmapres) Fakultas Ilmu Komputer, Universitas Kuningan. Komitmen rekayasa teknologi dan riset perangkat cerdas.",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714135/f2p9oyiqe0hvurgsevhx.jpg",
    timestamp: "2024-05-18T10:00:00+0000"
  },
  {
    id: "ig-6",
    permalink: "https://www.instagram.com/p/C6vZglurhj1/",
    caption: "Surat Pencatatan Ciptaan Hak Cipta Kemenkumham RI untuk Game Edukasi Harta Karun Angka. Sinergi game development dengan media pembelajaran interaktif.",
    media_type: "CAROUSEL_ALBUM",
    media_url: "https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783713349/qx9gf4vizsixumclht13.jpg",
    timestamp: "2024-03-10T14:00:00+0000"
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
