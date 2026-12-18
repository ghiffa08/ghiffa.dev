import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useMaintenanceMode } from './hooks/useMaintenanceMode';
import { ProjectRepository } from './repositories/ProjectRepository';
import { ArticleRepository } from './repositories/ArticleRepository';

// Primary Public Pages (Eagerly bundled for 0ms instant SPA tab switching without splash flashes)
import Portfolio from './pages/Portfolio';
import WorksPage from './pages/WorksPage';
import ArticlesPage from './pages/ArticlesPage';
import ShortURLRedirect from './pages/ShortURLRedirect';
import MaintenancePage from './pages/MaintenancePage';

// Public Detail Pages (Pre-warmed on idle for 0ms card transitions)
const loadArticleDetailPage = () => import('./pages/ArticleDetailPage');
const loadProjectDetailPage = () => import('./pages/ProjectDetailPage');
const ArticleDetailPage = lazy(loadArticleDetailPage);
const ProjectDetailPage = lazy(loadProjectDetailPage);
const DemoAdaptivePage = lazy(() => import('./pages/DemoAdaptivePage'));

// Admin Pages (Lazy loaded to keep public bundle lean)
const Login = lazy(() => import('./pages/admin/Login'));
const AppLayout = lazy(() => import('./components/admin-ui/AppLayout'));
const DashboardHome = lazy(() => import('./pages/admin/DashboardHome'));
const SettingsManager = lazy(() => import('./pages/admin/SettingsManager'));
const PersonalInfoManager = lazy(() => import('./pages/admin/PersonalInfoManager'));
const ExperienceManager = lazy(() => import('./pages/admin/ExperienceManager'));
const ProjectsManager = lazy(() => import('./pages/admin/ProjectsManager'));
const EducationManager = lazy(() => import('./pages/admin/EducationManager'));
const BioLinksManager = lazy(() => import('./pages/admin/BioLinksManager'));
const URLShortenerManager = lazy(() => import('./pages/admin/URLShortenerManager'));
const QRCodeGenerator = lazy(() => import('./pages/admin/QRCodeGenerator'));
const ArticlesManager = lazy(() => import('./pages/admin/ArticlesManager'));
const CommentsManager = lazy(() => import('./pages/admin/CommentsManager'));
const MessagesManager = lazy(() => import('./pages/admin/MessagesManager'));
const VisualBuilder = lazy(() => import('./pages/admin/VisualBuilder'));

// Minimal top progress bar for cold deep-link loads (never flashes a full-screen white splash during SPA navigation)
const SpaRouteBar = () => (
  <div className="fixed top-0 left-0 right-0 h-0.5 bg-[#FF5500] z-[9999] animate-pulse pointer-events-none" />
);

// Central SPA Scroll & Cross-Route Hash Anchor Manager
function SpaScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let rafId = 0;

      const tryScrollToHash = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts < 15) {
          attempts += 1;
          rafId = requestAnimationFrame(tryScrollToHash);
        }
      };

      rafId = requestAnimationFrame(tryScrollToHash);
      return () => cancelAnimationFrame(rafId);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash, key]);

  return null;
}

// Admin Loading Fallback
const AdminLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
    <div className="w-8 h-8 border-4 border-[#111111] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  const { isMaintenanceMode, loading } = useMaintenanceMode();

  // Pre-warm detail route chunks & SWR caches during browser idle time for 0ms SPA transitions
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.pathname.startsWith('/admin')) {
      return undefined;
    }

    const warmSpaAssets = () => {
      loadArticleDetailPage().catch(() => {});
      loadProjectDetailPage().catch(() => {});
      ProjectRepository.prefetchProjects();
      const articlesCache = ArticleRepository.getCachedArticles();
      if (!articlesCache.isFresh) {
        ArticleRepository.getAllArticles().catch(() => {});
      }
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(warmSpaAssets, { timeout: 2000 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timerId = setTimeout(warmSpaAssets, 1000);
    return () => clearTimeout(timerId);
  }, []);

  // Only block admin routes while checking maintenance mode; public pages render immediately
  if (loading && typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
    return <AdminLoader />;
  }

  return (
    <>
      <SpaScrollManager />
      <Routes>
        {isMaintenanceMode ? (
          <Route path="*" element={<MaintenancePage />} />
        ) : (
          <>
            <Route path="/" element={<Portfolio />} />
            <Route path="/works" element={<WorksPage />} />
            <Route path="/projects" element={<Navigate to="/works" replace />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/demo" element={
              <Suspense fallback={<SpaRouteBar />}>
                <DemoAdaptivePage />
              </Suspense>
            } />
            <Route path="/article/:slug" element={
              <Suspense fallback={<SpaRouteBar />}>
                <ArticleDetailPage />
              </Suspense>
            } />
            <Route path="/project/:slug" element={
              <Suspense fallback={<SpaRouteBar />}>
                <ProjectDetailPage />
              </Suspense>
            } />
            <Route path="/work/:slug" element={
              <Suspense fallback={<SpaRouteBar />}>
                <ProjectDetailPage />
              </Suspense>
            } />

            {/* Short URL Redirect */}
            <Route path="/s/:shortCode" element={<ShortURLRedirect />} />
          </>
        )}

      {/* Admin Routes with Suspense Boundary */}
      <Route path="/admin" element={
        <Suspense fallback={<AdminLoader />}>
          <Login />
        </Suspense>
      } />

      <Route path="/admin/panel" element={
        <Suspense fallback={<AdminLoader />}>
          <AppLayout />
        </Suspense>
      }>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="settings" element={<SettingsManager />} />
        <Route path="personal" element={<PersonalInfoManager />} />
        <Route path="experiences" element={<ExperienceManager />} />
        <Route path="projects" element={<ProjectsManager />} />
        <Route path="qualifications" element={<EducationManager />} />
        <Route path="links" element={<BioLinksManager />} />
        <Route path="articles" element={<ArticlesManager />} />
        <Route path="comments" element={<CommentsManager />} />
        <Route path="messages" element={<MessagesManager />} />
        <Route path="url-shortener" element={<URLShortenerManager />} />
        <Route path="qr-generator" element={<QRCodeGenerator />} />
        <Route path="builder" element={<VisualBuilder />} />
      </Route>

      <Route path="/admin/builder" element={
        <Suspense fallback={<AdminLoader />}>
          <VisualBuilder />
        </Suspense>
      } />
      </Routes>
    </>
  );
}
