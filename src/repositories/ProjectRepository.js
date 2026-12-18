import { supabase } from '../lib/supabaseClient';
import { slugify } from '../utils/slugify';

const CACHE_STORAGE_KEY = 'ghiffa_projects_list_v1';
const MEMORY_FRESH_TTL_MS = 5 * 60 * 1000; // 5 minutes fresh in-memory (0 network requests across SPA transitions)
const STORAGE_STALE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours stale fallback for instant cold-load render

let memoryListCache = { data: null, timestamp: 0 };
let inFlightListPromise = null;

const hasStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const normalizeProjects = (data) =>
  (data || []).map((p) => {
    const allUrls =
      Array.isArray(p.image_urls) && p.image_urls.length > 0
        ? p.image_urls
        : p.image_url
          ? [p.image_url]
          : [];
    const thumbnail = p.thumbnail_url || p.thumbnail || p.image_url || allUrls[0] || '';
    return {
      ...p,
      thumbnail_url: thumbnail,
      image_urls: allUrls
    };
  });

const readStorageCache = () => {
  if (!hasStorage()) return null;
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data) || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > STORAGE_STALE_TTL_MS) {
      window.localStorage.removeItem(CACHE_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

const writeStorageCache = (projects) => {
  if (!hasStorage() || !Array.isArray(projects)) return;
  try {
    window.localStorage.setItem(
      CACHE_STORAGE_KEY,
      JSON.stringify({ data: projects, timestamp: Date.now() })
    );
  } catch {
    // Storage quota full or unavailable
  }
};

const invalidateProjectsCache = () => {
  memoryListCache = { data: null, timestamp: 0 };
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(CACHE_STORAGE_KEY);
    Object.keys(window.localStorage).forEach((key) => {
      if (key.startsWith('ghiffa_swr_cache_v2_') && key.includes('"projects"')) {
        window.localStorage.removeItem(key);
      }
    });
  } catch {
    // ignore storage errors
  }
};

export const ProjectRepository = {
  /**
   * Synchronously reads projects from memory or localStorage for 0ms SPA transitions.
   */
  getCachedProjects() {
    if (Array.isArray(memoryListCache.data)) {
      const isFresh = Date.now() - memoryListCache.timestamp < MEMORY_FRESH_TTL_MS;
      return { data: memoryListCache.data, isFresh };
    }
    const stored = readStorageCache();
    if (stored) {
      memoryListCache = { data: stored.data, timestamp: stored.timestamp };
      const isFresh = Date.now() - stored.timestamp < MEMORY_FRESH_TTL_MS;
      return { data: stored.data, isFresh };
    }
    return { data: null, isFresh: false };
  },

  /**
   * Synchronously resolves a single project + recommendations from cache by slug.
   */
  getCachedProjectBySlug(slug) {
    const cached = this.getCachedProjects();
    if (!cached.data || !slug) return { data: null, all: null, isFresh: false };
    const found = cached.data.find((p) => (p.slug || slugify(p.title)) === slug) || null;
    return { data: found, all: cached.data, isFresh: cached.isFresh };
  },

  /**
   * Background pre-warms project list into memory on link hover/touch.
   */
  prefetchProjects() {
    const cached = this.getCachedProjects();
    if (cached.isFresh || inFlightListPromise) return;
    this.getAllProjects().catch(() => {});
  },

  /**
   * Fetches projects from Supabase with two-tier SWR caching & request deduplication.
   * @param {number|null} limit
   * @param {{ forceRefresh?: boolean }} options
   * @returns {Promise<Array>} List of projects.
   */
  async getAllProjects(limit = null, options = {}) {
    const { forceRefresh = false } = options;

    if (!forceRefresh) {
      const cached = this.getCachedProjects();
      if (cached.isFresh && cached.data) {
        return limit ? cached.data.slice(0, limit) : cached.data;
      }
    }

    if (!inFlightListPromise) {
      inFlightListPromise = (async () => {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('order_index', { ascending: true })
          .order('created_at', { ascending: false });

        if (error) {
          throw new Error(error.message);
        }

        const normalized = normalizeProjects(data);
        memoryListCache = { data: normalized, timestamp: Date.now() };
        writeStorageCache(normalized);
        return normalized;
      })().finally(() => {
        inFlightListPromise = null;
      });
    }

    const all = await inFlightListPromise;
    return limit ? all.slice(0, limit) : all;
  },

  /**
   * Finds a project by its URL-friendly slug.
   * @param {string} slug
   * @returns {Promise<Object|null>} The matching project object.
   */
  async getProjectBySlug(slug) {
    const projects = await this.getAllProjects();
    if (!projects) return null;
    return projects.find((p) => (p.slug || slugify(p.title)) === slug) || null;
  },

  /**
   * Creates a new project in the database.
   * @param {Object} payload
   * @returns {Promise<Object|null>} The created project.
   */
  async createProject(payload) {
    const { data, error } = await supabase
      .from('projects')
      .insert([payload])
      .select();
    if (error) throw new Error(error.message);
    invalidateProjectsCache();
    return data?.[0] || null;
  },

  /**
   * Updates an existing project in the database.
   * @param {string} id
   * @param {Object} payload
   * @returns {Promise<Object|null>} The updated project.
   */
  async updateProject(id, payload) {
    const { data, error } = await supabase
      .from('projects')
      .update(payload)
      .eq('id', id)
      .select();
    if (error) throw new Error(error.message);
    invalidateProjectsCache();
    return data?.[0] || null;
  },

  /**
   * Deletes a project from the database.
   * @param {string} id
   * @returns {Promise<boolean>} Success state.
   */
  async deleteProject(id) {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    if (error) throw new Error(error.message);
    invalidateProjectsCache();
    return true;
  }
};
