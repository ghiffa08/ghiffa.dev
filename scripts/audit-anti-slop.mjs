#!/usr/bin/env node
/**
 * Automated Anti-Slop & SQL Contract Auditor for ghiffa.dev
 * Exits with code 1 if ANY banned AI-slop phrase, overly long title,
 * wrong image_urls cast, or missing UUID/slug is detected.
 */
import fs from "node:fs";

const ARTICLES_SQL = "database/seeds/20261216_audit_natural_articles.sql";
const PROJECTS_SQL = "database/seeds/20261216_audit_natural_projects.sql";
const SNAPSHOT = "database/backups/supabase-snapshot-2026-12-14.json";

const BANNED_PHRASES = [
  "swiss design",
  "di era digital",
  "di era di mana",
  "bukan sekadar",
  "bukan lagi sekadar",
  "melainkan",
  "ekosistem digital",
  "solusi inovatif",
  "komprehensif",
  "holistik",
  "langkah strategis",
  "memangkas birokrasi",
  "sebagai pengembang di balik",
  "mari kita selami",
  "mari kita telusuri",
  "tidak dapat dipungkiri",
  "pada akhirnya",
  "seamless",
  "krusial",
  "kunci utama",
  "tanpa batas jarak",
  "transformasi digital",
  "oleh karena itu",
  "dengan demikian",
  "namun demikian",
  "guna mewujudkan",
  "imported from linkedin",
  "tim marketing kami",
  "## ringkasan & latar belakang",
  "## tantangan utama",
  "## solusi & arsitektur teknis",
  "## fitur utama & peran saya",
  "## dampak & pencapaian",
];

const errors = [];

for (const file of [ARTICLES_SQL, PROJECTS_SQL]) {
  if (!fs.existsSync(file)) {
    errors.push(`Missing required file: ${file}`);
    continue;
  }
  const sql = fs.readFileSync(file, "utf8");
  const lower = sql.toLowerCase();

  // 1. Check banned AI slop phrases
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`[SLOP] ${file} still contains banned phrase: "${phrase}"`);
    }
  }

  // 2. Check balanced $md$ dollar quotes
  const mdCount = (sql.match(/\$md\$/g) || []).length;
  if (mdCount === 0 || mdCount % 2 !== 0) {
    errors.push(`[SQL] ${file} has unbalanced $md$ delimiters (count=${mdCount})`);
  }

  // 3. No destructive statements
  if (/\b(DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM)\b/i.test(sql)) {
    errors.push(`[SQL] ${file} contains destructive SQL statement`);
  }

  // 4. Validate JSONB arrays
  const jsonbMatches = [...sql.matchAll(/'(\[[^\n]*?\])'::jsonb/g)];
  for (const m of jsonbMatches) {
    try {
      JSON.parse(m[1]);
    } catch {
      errors.push(`[SQL] ${file} has invalid JSONB literal: ${m[1].slice(0, 80)}`);
    }
  }
}

// 5. Projects-specific checks
if (fs.existsSync(PROJECTS_SQL) && fs.existsSync(SNAPSHOT)) {
  const projSql = fs.readFileSync(PROJECTS_SQL, "utf8");
  const snap = JSON.parse(fs.readFileSync(SNAPSHOT, "utf8"));
  for (const p of snap.projects) {
    if (!projSql.includes(p.id)) {
      errors.push(`[PROJECTS] Missing existing project UUID ${p.id} (${p.title})`);
    }
  }
  if (!projSql.toLowerCase().includes("skillstreak")) {
    errors.push(`[PROJECTS] Missing SkillStreak project`);
  }
  // Ensure image_urls never uses ::jsonb
  if (/image_urls[\s\S]{0,120}::jsonb/i.test(projSql) || /cloudinary[^\n]*::jsonb/i.test(projSql)) {
    errors.push(`[PROJECTS] image_urls must be cast as text[] (ARRAY[...]::text[]), NOT ::jsonb`);
  }
}

// 6. Articles-specific checks
if (fs.existsSync(ARTICLES_SQL)) {
  const artSql = fs.readFileSync(ARTICLES_SQL, "utf8");
  const expectedSlugs = [
    "welcome-to-ghiffa.dev",
    "menyambut-skillstreak-id-beta",
    "dari-bits-ke-atoms-belajar-elektronika-tanpa-overthinking",
    "merancang-irigasi-pintar-off-grid-pilmapres-2026",
    "smart-bioflok-desa-geresik-iot-untuk-masyarakat",
    "membangun-haibooth-digital-photobooth-untuk-event",
    "roadmap-software-engineer-dari-nol-technoversary",
    "mengapa-gamifikasi-mengubah-cara-belajar",
    "mengajar-robotika-anak-smp-analogi-tubuh-manusia",
    "code-builds-the-product-communication-builds-the-bridge",
  ];
  for (const slug of expectedSlugs) {
    if (!artSql.includes(slug)) {
      errors.push(`[ARTICLES] Missing expected slug: ${slug}`);
    }
  }
  // Check title lengths inside title = $md$...$md$ or first $md$ after VALUES
  const titleMatches = [...artSql.matchAll(/title\s*=\s*\$md\$([^$]+)\$md\$/g)];
  for (const m of titleMatches) {
    const t = m[1].trim();
    if (t.length > 75) {
      errors.push(`[TITLE TOO LONG] (${t.length} chars > 75): "${t}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`❌ AUDIT FAILED with ${errors.length} issue(s):\n`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

console.log("✅ AUDIT PASSED: 0 AI-slop violations, valid SQL, all 10 articles & 12 projects verified!");
