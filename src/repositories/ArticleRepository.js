import { supabase } from '../lib/supabaseClient';

const CACHE_STORAGE_LIST_KEY = 'ghiffa_articles_list_v1';
const CACHE_STORAGE_SLUG_PREFIX = 'ghiffa_article_slug_v1_';
const MEMORY_FRESH_TTL_MS = 2 * 60 * 1000; // 2 minutes fresh in-memory (0 network requests on repeat navigation)
const STORAGE_STALE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours stale fallback for instant cold-load render
const RESPONSES_FRESH_TTL_MS = 60 * 1000; // 1 minute in-memory cache for comments

// In-memory cache & in-flight request deduplication
let memoryListCache = { data: null, timestamp: 0 };
const memorySlugCache = new Map(); // slug -> { data, timestamp }
const memoryResponsesCache = new Map(); // articleId -> { data, timestamp }
let inFlightListPromise = null;
const inFlightSlugPromises = new Map();

const hasStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const readStorageEntry = (key, maxAgeMs = STORAGE_STALE_TTL_MS) => {
  if (!hasStorage()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > maxAgeMs) {
      window.localStorage.removeItem(key);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

const writeStorageEntry = (key, data) => {
  if (!hasStorage() || data == null) return;
  try {
    window.localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
  } catch {
    // Storage full or disabled; gracefully skip persistence
  }
};

const hydrateListIntoCache = (articles) => {
  const now = Date.now();
  memoryListCache = { data: articles, timestamp: now };
  writeStorageEntry(CACHE_STORAGE_LIST_KEY, articles);

  if (Array.isArray(articles)) {
    articles.forEach((article) => {
      if (article?.slug) {
        memorySlugCache.set(article.slug, { data: article, timestamp: now });
        writeStorageEntry(`${CACHE_STORAGE_SLUG_PREFIX}${article.slug}`, article);
      }
    });
  }
};

const hydrateSingleIntoCache = (slug, article) => {
  if (!slug || !article) return;
  const now = Date.now();
  memorySlugCache.set(slug, { data: article, timestamp: now });
  writeStorageEntry(`${CACHE_STORAGE_SLUG_PREFIX}${slug}`, article);

  // Keep in-memory list synchronized if already loaded
  if (Array.isArray(memoryListCache.data)) {
    const idx = memoryListCache.data.findIndex((item) => item.slug === slug || item.id === article.id);
    if (idx !== -1) {
      const nextList = [...memoryListCache.data];
      nextList[idx] = article;
      memoryListCache = { data: nextList, timestamp: memoryListCache.timestamp };
      writeStorageEntry(CACHE_STORAGE_LIST_KEY, nextList);
    }
  }
};

const patchCachedClaps = (id, amount) => {
  if (!id || !amount) return;

  for (const [slug, entry] of memorySlugCache.entries()) {
    if (entry?.data?.id === id) {
      const updated = { ...entry.data, claps_count: (entry.data.claps_count || 0) + amount };
      memorySlugCache.set(slug, { data: updated, timestamp: entry.timestamp });
      writeStorageEntry(`${CACHE_STORAGE_SLUG_PREFIX}${slug}`, updated);
    }
  }

  if (Array.isArray(memoryListCache.data)) {
    let changed = false;
    const nextList = memoryListCache.data.map((item) => {
      if (item.id === id) {
        changed = true;
        return { ...item, claps_count: (item.claps_count || 0) + amount };
      }
      return item;
    });
    if (changed) {
      memoryListCache = { data: nextList, timestamp: memoryListCache.timestamp };
      writeStorageEntry(CACHE_STORAGE_LIST_KEY, nextList);
    }
  }
};

export const ArticleRepository = {
  /**
   * Synchronously reads cached published articles from memory or localStorage
   * so pages can render immediately without a loading skeleton.
   * @param {number|null} limit
   * @returns {{ data: Array|null, isFresh: boolean, source: 'memory'|'storage'|null }}
   */
  getCachedArticles(limit = null) {
    const slice = (list) => (limit ? list.slice(0, limit) : list);

    if (Array.isArray(memoryListCache.data)) {
      const isFresh = Date.now() - memoryListCache.timestamp < MEMORY_FRESH_TTL_MS;
      return { data: slice(memoryListCache.data), isFresh, source: 'memory' };
    }

    const stored = readStorageEntry(CACHE_STORAGE_LIST_KEY);
    if (stored && Array.isArray(stored.data)) {
      // Populate memory for instant subsequent navigation, but mark stale so SWR revalidates silently once
      memoryListCache = { data: stored.data, timestamp: 0 };
      stored.data.forEach((article) => {
        if (article?.slug && !memorySlugCache.has(article.slug)) {
          memorySlugCache.set(article.slug, { data: article, timestamp: 0 });
        }
      });
      return { data: slice(stored.data), isFresh: false, source: 'storage' };
    }

    return { data: null, isFresh: false, source: null };
  },

  /**
   * Synchronously reads a cached article by slug from memory, cached list, or localStorage.
   * @param {string} slug
   * @returns {{ data: Object|null, isFresh: boolean, source: 'memory'|'storage'|null }}
   */
  getCachedArticleBySlug(slug) {
    if (!slug) return { data: null, isFresh: false, source: null };

    const memEntry = memorySlugCache.get(slug);
    if (memEntry?.data) {
      const isFresh = memEntry.timestamp > 0 && Date.now() - memEntry.timestamp < MEMORY_FRESH_TTL_MS;
      return { data: memEntry.data, isFresh, source: 'memory' };
    }

    if (Array.isArray(memoryListCache.data)) {
      const found = memoryListCache.data.find((item) => item.slug === slug);
      if (found) {
        const isFresh = memoryListCache.timestamp > 0 && Date.now() - memoryListCache.timestamp < MEMORY_FRESH_TTL_MS;
        memorySlugCache.set(slug, { data: found, timestamp: memoryListCache.timestamp });
        return { data: found, isFresh, source: 'memory' };
      }
    }

    const storedSingle = readStorageEntry(`${CACHE_STORAGE_SLUG_PREFIX}${slug}`);
    if (storedSingle?.data) {
      memorySlugCache.set(slug, { data: storedSingle.data, timestamp: 0 });
      return { data: storedSingle.data, isFresh: false, source: 'storage' };
    }

    const storedList = readStorageEntry(CACHE_STORAGE_LIST_KEY);
    if (storedList && Array.isArray(storedList.data)) {
      const found = storedList.data.find((item) => item.slug === slug);
      if (found) {
        memorySlugCache.set(slug, { data: found, timestamp: 0 });
        return { data: found, isFresh: false, source: 'storage' };
      }
    }

    return { data: null, isFresh: false, source: null };
  },

  /**
   * Synchronously reads cached responses for an article from memory.
   * @param {string} articleId
   * @returns {{ data: Array|null, isFresh: boolean }}
   */
  getCachedResponses(articleId) {
    const entry = memoryResponsesCache.get(articleId);
    if (!entry) return { data: null, isFresh: false };
    return {
      data: entry.data,
      isFresh: Date.now() - entry.timestamp < RESPONSES_FRESH_TTL_MS
    };
  },

  /**
   * Clears in-memory and localStorage article caches (used after CMS mutations).
   * @param {string|null} slug Optional specific slug to invalidate.
   */
  invalidateArticleCache(slug = null) {
    memoryListCache = { data: null, timestamp: 0 };
    if (slug) {
      memorySlugCache.delete(slug);
    } else {
      memorySlugCache.clear();
    }

    if (hasStorage()) {
      try {
        window.localStorage.removeItem(CACHE_STORAGE_LIST_KEY);
        if (slug) {
          window.localStorage.removeItem(`${CACHE_STORAGE_SLUG_PREFIX}${slug}`);
        } else {
          const keysToRemove = [];
          for (let i = 0; i < window.localStorage.length; i++) {
            const k = window.localStorage.key(i);
            if (
              k &&
              (k.startsWith(CACHE_STORAGE_SLUG_PREFIX) ||
                (k.startsWith('ghiffa_swr_cache_v2_') && k.includes('"articles"')))
            ) {
              keysToRemove.push(k);
            }
          }
          keysToRemove.forEach((k) => window.localStorage.removeItem(k));
        }
      } catch {
        // ignore storage errors
      }
    }
  },

  /**
   * Prefetches a single article silently on hover/focus if not fresh in memory.
   * @param {string} slug
   */
  prefetchArticle(slug) {
    if (!slug) return;
    const cached = this.getCachedArticleBySlug(slug);
    if (cached.data && cached.isFresh) return;
    this.getArticleBySlug(slug).catch(() => {});
  },

  /**
   * Fetches published articles from Supabase with in-memory + localStorage caching
   * and concurrent request deduplication.
   * @param {number|null} limit
   * @param {{ forceRefresh?: boolean }} options
   * @returns {Promise<Array>} List of published articles.
   */
  async getAllArticles(limit = null, { forceRefresh = false } = {}) {
    const slice = (list) => (limit ? list.slice(0, limit) : list);

    if (!forceRefresh && Array.isArray(memoryListCache.data)) {
      if (Date.now() - memoryListCache.timestamp < MEMORY_FRESH_TTL_MS) {
        return slice(memoryListCache.data);
      }
    }

    if (!inFlightListPromise) {
      inFlightListPromise = (async () => {
        const { data, error } = await supabase
          .from('articles')
          .select('*')
          .eq('status', 'published')
          .order('published_at', { ascending: false });

        if (error) {
          throw new Error(error.message);
        }

        const list = data || [];
        hydrateListIntoCache(list);
        return list;
      })().finally(() => {
        inFlightListPromise = null;
      });
    }

    const fullList = await inFlightListPromise;
    return slice(fullList);
  },

  /**
   * Fetches ALL articles (including drafts) for admin use.
   * @returns {Promise<Array>} List of all articles.
   */
  async getAllArticlesAdmin() {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  },

  /**
   * Finds a published article by its slug with in-memory + localStorage caching
   * and concurrent request deduplication.
   * @param {string} slug
   * @param {{ forceRefresh?: boolean }} options
   * @returns {Promise<Object|null>} The matching article object.
   */
  async getArticleBySlug(slug, { forceRefresh = false } = {}) {
    if (!slug) return null;

    if (!forceRefresh) {
      const cached = this.getCachedArticleBySlug(slug);
      if (cached.data && cached.isFresh) {
        return cached.data;
      }
    }

    if (!inFlightSlugPromises.has(slug)) {
      const promise = (async () => {
        const { data, error } = await supabase
          .from('articles')
          .select('*')
          .eq('slug', slug)
          .eq('status', 'published')
          .single();

        if (error) {
          if (error.code === 'PGRST116') return null; // Not found
          throw new Error(error.message);
        }

        if (data) {
          hydrateSingleIntoCache(slug, data);
        }

        return data || null;
      })().finally(() => {
        inFlightSlugPromises.delete(slug);
      });

      inFlightSlugPromises.set(slug, promise);
    }

    return inFlightSlugPromises.get(slug);
  },

  /**
   * Creates a new article in the database.
   * @param {Object} payload 
   * @returns {Promise<Object|null>} The created article.
   */
  async createArticle(payload) {
    const { data, error } = await supabase
      .from('articles')
      .insert([payload])
      .select();
    if (error) throw new Error(error.message);
    this.invalidateArticleCache();
    return data?.[0] || null;
  },

  /**
   * Updates an existing article in the database.
   * @param {string} id 
   * @param {Object} payload 
   * @returns {Promise<Object|null>} The updated article.
   */
  async updateArticle(id, payload) {
    const { data, error } = await supabase
      .from('articles')
      .update(payload)
      .eq('id', id)
      .select();
    if (error) throw new Error(error.message);
    this.invalidateArticleCache();
    return data?.[0] || null;
  },

  /**
   * Deletes an article from the database.
   * @param {string} id 
   * @returns {Promise<boolean>} Success state.
   */
  async deleteArticle(id) {
    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id);
    if (error) throw new Error(error.message);
    this.invalidateArticleCache();
    return true;
  },

  /**
   * Increments the clap count for an article.
   * @param {string} id 
   * @param {number} amount
   */
  async incrementClaps(id, amount = 1) {
    patchCachedClaps(id, amount);
    try {
      // 1. Try atomic PostgreSQL RPC first to prevent race conditions and egress bloat
      const { error: rpcError } = await supabase.rpc('increment_article_claps', {
        article_id: id,
        amount
      });
      if (!rpcError) return true;

      // 2. Fallback to select + update if RPC is not yet registered in database
      const { data: current } = await supabase
        .from('articles')
        .select('claps_count')
        .eq('id', id)
        .single();
      
      const newCount = (current?.claps_count || 0) + amount;
      await supabase
        .from('articles')
        .update({ claps_count: newCount })
        .eq('id', id);
      return newCount;
    } catch (err) {
      console.warn('Could not increment claps in Supabase, using optimistic count:', err);
      return null;
    }
  },

  /**
   * Fetches community responses for an article with short-TTL in-memory caching.
   * @param {string} articleId
   * @param {{ forceRefresh?: boolean }} options
   */
  async getResponses(articleId, { forceRefresh = false } = {}) {
    if (!articleId) return [];

    if (!forceRefresh) {
      const cached = this.getCachedResponses(articleId);
      if (cached.data && cached.isFresh) {
        return cached.data;
      }
    }

    const { data, error } = await supabase
      .from('article_responses')
      .select('*')
      .eq('article_id', articleId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching responses:', error);
      return [];
    }

    const list = data || [];
    memoryResponsesCache.set(articleId, { data: list, timestamp: Date.now() });
    return list;
  },

  /**
   * Submits a community response/comment to an article.
   * @param {Object} payload { articleId, authorName, authorEmail, content }
   */
  async submitResponse({ articleId, authorName, authorEmail, content }) {
    const { data, error } = await supabase
      .from('article_responses')
      .insert([{
        article_id: articleId,
        author_name: authorName,
        author_email: authorEmail || null,
        content: content
      }])
      .select();

    if (error) throw new Error(error.message);
    memoryResponsesCache.delete(articleId);
    return data?.[0] || null;
  },

  /**
   * Deletes a community response/comment by ID.
   * @param {string} responseId
   * @returns {Promise<boolean>}
   */
  async deleteResponse(responseId) {
    const { error } = await supabase
      .from('article_responses')
      .delete()
      .eq('id', responseId);

    if (error) throw new Error(error.message);
    memoryResponsesCache.clear();
    return true;
  },

  /**
   * Fetches all responses across all articles with article details for admin CMS.
   * @returns {Promise<Array>}
   */
  async getAllResponsesAdmin() {
    const { data, error } = await supabase
      .from('article_responses')
      .select(`
        id,
        article_id,
        author_name,
        author_email,
        content,
        created_at,
        articles (
          id,
          title,
          slug
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching admin responses:', error);
      throw new Error(error.message);
    }
    return data || [];
  }
};
