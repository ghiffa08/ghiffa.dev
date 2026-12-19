import { supabase } from '../lib/supabaseClient';

// Keep the ordered IDs in one CMS record so a reorder is a single atomic write.
export const ARTICLE_ORDER_ID = 'article_order';

export async function readArticleOrder() {
  const { data, error } = await supabase.from('landing_sections')
    .select('content').eq('id', ARTICLE_ORDER_ID).maybeSingle();
  if (error) throw new Error(error.message);
  return Array.isArray(data?.content?.ids) ? data.content.ids : [];
}

export function orderArticles(articles, ids) {
  const ranks = new Map(ids.map((id, index) => [id, index]));
  // Stable sort keeps new publications first in the query's newest-first order.
  const rank = item => item.status === 'published' ? (ranks.get(item.id) ?? -1) : ids.length;
  return [...articles].sort((a, b) => rank(a) - rank(b));
}
