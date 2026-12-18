import { Sticker } from '../components/atoms/Sticker';
import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, BookOpen } from 'lucide-react';
import { ArticleRepository } from '../repositories/ArticleRepository';
import { useSupabaseSingle } from '../hooks/useSupabaseData';
import { SEO } from '../components/atoms/SEO';
import { ArticleList } from '../components/molecules/ArticleList';
import { ArticlesHeader, PortfolioFooter } from '../components/organisms/portfolio';

export default function ArticlesPage() {
  const { data: settings } = useSupabaseSingle('general_settings');
  const { data: info } = useSupabaseSingle('personal_info');

  const initialCache = useMemo(() => ArticleRepository.getCachedArticles(), []);
  const [articles, setArticles] = useState(() => initialCache.data || []);
  const [loading, setLoading] = useState(() => !initialCache.data);
  const [searchQuery, setSearchQuery] = useState('');

  const email = info?.email || 'hello@ghiffa.dev';
  const appName = settings?.app_name || 'ghiffa.dev';

  useEffect(() => {
    window.scrollTo(0, 0);

    // If memory cache is still fresh, skip redundant network fetch
    if (initialCache.isFresh) return;

    let cancelled = false;

    async function fetchArticles() {
      try {
        const data = await ArticleRepository.getAllArticles(null, {
          forceRefresh: Boolean(initialCache.data)
        });
        if (!cancelled) {
          setArticles(data);
        }
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    fetchArticles();

    return () => {
      cancelled = true;
    };
  }, [initialCache]);

  // Filter articles by search query (memoized to avoid recalculation on unrelated state updates)
  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const q = searchQuery.toLowerCase();
    return articles.filter(
      (article) =>
        article.title?.toLowerCase().includes(q) ||
        article.description?.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-[#141414] flex flex-col selection:bg-[#FF5500] selection:text-white">
      <SEO
        title={`Articles & Insights | ${appName}`}
        description="Engineering deep-dives, architectural notes, and tutorials on fullstack web development, IoT systems, and modern software design by Haikal Jibran Al-Ghiffarry."
        url="https://ghiffa.dev/articles"
      />

      {/* Reusable Portfolio-Styled Header */}
      <ArticlesHeader emailAddress={email} />

      <main className="flex-1 w-full max-w-[960px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-7 sm:mb-10">
          <h1 className="portfolio-heading archive-heading">
            Articles
            <Sticker name="article" className="size-[0.72em] rotate-[9deg]" />
          </h1>
          <div className="relative w-full sm:w-72">
            <Search aria-hidden="true" className="size-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search articles"
              placeholder="Search articles"
              className="w-full pl-11 pr-11 h-11 rounded-full border border-transparent bg-neutral-100 text-base sm:text-sm placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-0 top-0 grid place-items-center size-11 text-neutral-500 hover:text-black cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div role="status" aria-label="Loading articles" className="motion-safe:animate-pulse">
            {[1, 2, 3].map((index) => (
              <div key={index} className="flex items-center gap-6 py-8 border-t border-neutral-200">
                <div className="flex-1 space-y-4">
                  <div className="h-3 bg-neutral-100 rounded w-1/3" />
                  <div className="h-6 bg-neutral-100 rounded w-4/5" />
                  <div className="h-4 bg-neutral-100 rounded" />
                </div>
                <div className="w-[26%] max-w-52 aspect-square sm:aspect-[3/2] rounded-xl bg-neutral-100" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center border-t border-neutral-200">
            <BookOpen className="mx-auto size-6 text-neutral-500 mb-4" />
            <h2 className="text-lg font-semibold">No articles found</h2>
            {searchQuery.trim() && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-3 text-sm font-medium underline underline-offset-4 hover:text-[#FF5500] cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            {searchQuery.trim() && (
              <p role="status" className="mb-4 text-sm text-neutral-600">
                {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
              </p>
            )}
            <ArticleList articles={filtered} />
          </>
        )}
      </main>

      {/* Reusable Portfolio Footer */}
      <PortfolioFooter emailAddress={email} />
    </div>
  );
}
