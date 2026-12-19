import { ArticleRepository } from '../repositories/ArticleRepository';

export const loadArticleDetail = () => import('../pages/ArticleDetailPage');
export const loadProjectDetail = () => import('../pages/ProjectDetailPage');

export function prefetchArticleDetail(slug) {
  if (!slug || navigator.connection?.saveData) return;
  loadArticleDetail().catch(() => {});
  ArticleRepository.prefetchArticle(slug);
}

export function prefetchProjectDetail() {
  if (navigator.connection?.saveData) return;
  loadProjectDetail().catch(() => {});
}
