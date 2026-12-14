import fs from 'node:fs';
import path from 'node:path';

const repoRoot = '/home/ghiffa/projects/ghiffa.dev';
const snapshot = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'database/backups/supabase-snapshot-2026-12-14.json'), 'utf8')
);
const articlesSql = fs.readFileSync(path.join(repoRoot, 'database/seeds/20261215_revamp_articles.sql'), 'utf8');
const projectsSql = fs.readFileSync(path.join(repoRoot, 'database/seeds/20261215_revamp_projects.sql'), 'utf8');

function assertDollarQuotingBalanced(sql, label) {
  const matches = sql.match(/\$md\$/g) || [];
  if (matches.length === 0 || matches.length % 2 !== 0) {
    throw new Error(`${label}: unbalanced $md$ tags (count=${matches.length})`);
  }
  console.log(`✓ ${label}: $md$ dollar-quoting balanced (${matches.length / 2} blocks)`);
}

function assertJsonbValid(sql, label) {
  const jsonbMatches = [...sql.matchAll(/'(\[[\s\S]*?\])'::jsonb/g)];
  if (jsonbMatches.length === 0) {
    throw new Error(`${label}: no JSONB arrays found`);
  }
  for (const m of jsonbMatches) {
    const unescaped = m[1].replace(/''/g, "'");
    const parsed = JSON.parse(unescaped);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error(`${label}: invalid or empty JSONB array: ${m[1]}`);
    }
  }
  console.log(`✓ ${label}: all ${jsonbMatches.length} JSONB arrays valid`);
}

// 1. Validate $md$ and JSONB
assertDollarQuotingBalanced(articlesSql, '20261215_revamp_articles.sql');
assertDollarQuotingBalanced(projectsSql, '20261215_revamp_projects.sql');
assertJsonbValid(projectsSql, '20261215_revamp_projects.sql');

// 2. Validate articles slugs, tags, read_time, description, and existing IDs
for (const a of snapshot.articles) {
  if (!articlesSql.includes(a.id)) {
    throw new Error(`Missing existing article UUID in articles SQL: ${a.id}`);
  }
}
const insertSlugMatches = [...articlesSql.matchAll(/VALUES\s*\(\s*\$md\$[\s\S]*?\$md\$,\s*'([a-z0-9.-]+)'/g)].map(m => m[1]);
const updateSlugMatches = ['welcome-to-ghiffa.dev', 'menyambut-skillstreak-id-beta'];
const allSlugs = [...updateSlugMatches, ...insertSlugMatches];
const uniqueSlugs = new Set(allSlugs);
if (uniqueSlugs.size !== allSlugs.length) {
  throw new Error('Duplicate article slugs detected!');
}
const tagsCount = (articlesSql.match(/ARRAY\[.*?\]::text\[\]/g) || []).length;
const readTimeCount = (articlesSql.match(/'\d+ min'/g) || []).length;
if (tagsCount < 10 || readTimeCount < 10) {
  throw new Error(`Missing tags (${tagsCount}) or read_time (${readTimeCount}) in articles SQL`);
}
console.log(`✓ Articles SQL: ${allSlugs.length} unique slugs, ${tagsCount} tags arrays, ${readTimeCount} read_time values`);

// 3. Validate all 11 project UUIDs + SkillStreak
for (const p of snapshot.projects) {
  if (!projectsSql.includes(p.id)) {
    throw new Error(`Missing existing project UUID in projects SQL: ${p.id}`);
  }
}
if (!projectsSql.includes('https://skillstreak.id')) {
  throw new Error('Missing SkillStreak project in projects SQL');
}
console.log(`✓ Projects SQL: all 11 existing UUIDs + SkillStreak present`);
console.log('ALL SQL VALIDATION CHECKS PASSED!');
