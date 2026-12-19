import { Sticker } from '../../atoms/Sticker';
import { lazy, memo, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, MousePointer2, X } from 'lucide-react';

const HeroWorkspace = lazy(() => import('./HeroWorkspace'));

export const PortfolioHero = memo(function PortfolioHero({ fullName, role, sectionData, isBuilderMode = false }) {
  const heroTitle = sectionData?.title || 'ghiffa.dev';
  const content = sectionData?.content || {};
  const [aiActive, setAiActive] = useState(false);
  const [canvasState, setCanvasState] = useState('closed');
  const canvasOpen = canvasState === 'open';
  const closing = canvasState === 'closing' && !isBuilderMode;
  const showWorkspace = canvasOpen || isBuilderMode;
  const socialLinks = [
    ['GitHub', content.github_url || 'https://github.com/ghiffa08'],
    ['LinkedIn', content.linkedin_url || 'https://www.linkedin.com/in/haikal-jibran-al-ghiffarry'],
    ['Instagram', content.instagram_url || 'https://instagram.com/haikaljibraan'],
  ];

  function toggleCanvas() {
    if (!canvasOpen) {
      setCanvasState('open');
      return;
    }
    setAiActive(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanvasState(reduced ? 'closed' : 'closing');
  }

  useEffect(() => {
    const grid = document.getElementById('hero-canvas');
    const title = document.getElementById('hero-title-inner');
    const workspace = document.getElementById('hero-workspace-items');
    const root = grid.closest('#builder-canvas-scroll');
    const scroller = root || window;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;

    function update() {
      frame = 0;
      const height = root ? root.clientHeight : window.innerHeight;
      const offset = root ? root.scrollTop : window.scrollY;
      const progress = Math.min(1, Math.max(0, offset / Math.max(1, height)));
      const travel = progress * Math.min(height, 1000);
      grid.style.transform = `translate3d(0, ${-travel * 0.08}px, 0)`;
      title.style.transform = `translate3d(0, ${-travel * 0.28}px, 0) scale(${1 - progress * 0.1})`;
      workspace.style.transform = `translate3d(0, ${-travel * 0.28}px, 0)`;
      title.style.opacity = String(Math.max(0, 1 - progress * 1.45));
      workspace.style.opacity = String(Math.max(0, 1 - progress * 1.8));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function stop() {
      scroller.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function sync() {
      stop();
      if (reduced.matches) {
        for (const layer of [grid, title, workspace]) {
          layer.style.transform = '';
          layer.style.opacity = '';
        }
      } else if (visible) {
        scroller.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { root, rootMargin: '120px 0px' });
    observer.observe(grid.parentElement);
    reduced.addEventListener('change', sync);
    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener('change', sync);
    };
  }, []);

  return (
    <section className={`relative w-full h-svh min-h-[600px] sm:min-h-[700px] ${isBuilderMode ? 'pt-0' : 'pt-[64px] sm:pt-[72px]'} overflow-hidden select-none ${aiActive ? 'ai-mode-active' : ''}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-architectural-dots pointer-events-none" />
      <div id="hero-canvas" data-open={canvasOpen || undefined} data-closing={closing || undefined} className="relative w-full h-full md:will-change-transform overflow-hidden max-w-full">
        <div className={`absolute ${showWorkspace ? 'top-[47%] sm:top-[45%]' : 'top-[37%] sm:top-[41%]'} -translate-y-1/2 z-20 w-full flex justify-center pointer-events-none motion-safe:transition-[top] motion-safe:duration-300`}>
          <div id="hero-title-inner" className="relative md:will-change-transform pointer-events-auto">
            <div
              id="hero-bbox"
              data-builder-field="title"
              data-builder-label="Main Display Title"
              className="figma-bbox px-[5vw] sm:px-10 lg:px-12 pt-2 sm:pt-4 pb-3 sm:pb-6"
            >
              {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1',
                '-top-1 left-1/2 -translate-x-1/2', '-bottom-1 left-1/2 -translate-x-1/2',
                'top-1/2 -translate-y-1/2 -left-1', 'top-1/2 -translate-y-1/2 -right-1'
              ].map((position) => (
                <span key={position} className={`figma-handle ${position}`} />
              ))}
              <Sticker name="skillstreak" className="absolute right-[5%] top-0 -translate-y-[91%] rotate-12 size-10 sm:size-14 xl:size-18" />
              <Sticker name="cursor" className="absolute left-[6%] bottom-0 translate-y-[82%] -rotate-12 size-8 sm:size-11 lg:size-14" />
              <h1
                id="hero-title"
                className={`font-bold tracking-[-0.055em] leading-[1.08] whitespace-nowrap ${showWorkspace ? 'text-[10vw] sm:text-[8vw] lg:text-[min(9vw,132px)]' : 'text-[clamp(2.5rem,15vw,9rem)] sm:text-[min(12vw,9rem)]'}`}
              >
                {isBuilderMode ? heroTitle : (
                  <button type="button" className="block cursor-pointer [letter-spacing:inherit]" onClick={toggleCanvas} aria-controls="hero-workspace-items" aria-expanded={canvasOpen}>
                    {heroTitle}
                  </button>
                )}
              </h1>
            </div>
            {!isBuilderMode && (
              <div inert={canvasOpen} className="hero-detail absolute top-full left-1/2 mt-9 sm:mt-12 lg:mt-14 w-[90vw] max-w-lg -translate-x-1/2 text-center text-balance">
                <p className="text-base sm:text-lg font-semibold leading-snug tracking-tight text-neutral-900">
                  {fullName || content.headline}
                </p>
                <p className="mt-1 text-sm sm:text-base leading-relaxed tracking-[-0.01em] text-neutral-600">
                  {role || 'IoT Engineer & Full-stack Developer'}
                </p>
              </div>
            )}
          </div>
        </div>

        {!isBuilderMode && (
          <div className={`site-shell absolute inset-x-0 max-sm:top-2 bottom-5 sm:bottom-6 lg:bottom-8 z-40 flex flex-col sm:flex-row items-center gap-4 pointer-events-none ${canvasOpen ? 'max-sm:justify-start' : 'max-sm:justify-end'}`}>
            <nav aria-label="Social links" inert={canvasOpen} className="hero-detail max-sm:absolute max-sm:bottom-15 flex items-center gap-4 sm:gap-7 pointer-events-auto">
              {socialLinks.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-11 text-[13px] font-medium text-neutral-600 hover:text-black transition-colors">
                  {name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={toggleCanvas}
              aria-controls="hero-workspace-items" aria-expanded={canvasOpen}
              className={`hero-canvas-toggle pointer-events-auto sm:ml-auto inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 shadow-xs hover:border-neutral-400 transition-colors cursor-pointer px-4 min-h-11 text-[13px] font-medium ${canvasOpen ? 'max-sm:self-end' : ''}`}
            >
              {canvasOpen ? <X size={16} /> : <MousePointer2 size={16} fill="#ff5500" stroke="#ff5500" />}
              {canvasOpen ? 'Close canvas' : 'Open canvas'}
            </button>
          </div>
        )}

        <div
          id="hero-workspace-items"
          hidden={!showWorkspace && !closing}
          inert={closing}
          className="absolute inset-0 md:will-change-transform overflow-hidden"
        >
          {(showWorkspace || closing) && (
            <div
              className="absolute inset-0 hero-workspace-layer"
              onAnimationEnd={event => {
                if (closing && event.target === event.currentTarget) setCanvasState('closed');
              }}
            >
              <Suspense fallback={null}>
                <HeroWorkspace
                  content={content}
                  aiActive={aiActive}
                  setAiActive={setAiActive}
                  isBuilderMode={isBuilderMode}
                />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});
