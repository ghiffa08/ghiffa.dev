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

  // Parallax Scroll Animation for Hero Components (Desktop only: keeps mobile touch scroll 100% compositor-native)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const scroller = document.getElementById('builder-canvas-scroll') || window;
    const grid = document.getElementById('hero-canvas');
    const title = document.getElementById('hero-title-inner');
    const workspace = document.getElementById('hero-workspace-items');
    if (!grid || !title || !workspace) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, scroller === window ? window.scrollY : scroller.scrollTop);
      const height = scroller === window ? window.innerHeight : scroller.clientHeight;
      const progress = Math.min(1, y / (height || 1));
      title.style.transform = `translateY(${-y * 0.42}px) scale(${1 - progress * 0.12})`;
      title.style.opacity = Math.max(0, 1 - progress * 1.35);
      workspace.style.transform = `translateY(${-y * 0.65}px)`;
      workspace.style.opacity = Math.max(0, 1 - progress * 1.45);
      grid.style.transform = `translateY(${-y * 0.15}px)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        scroller.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      } else {
        scroller.removeEventListener('scroll', onScroll);
      }
    });
    observer.observe(grid.parentElement);
    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={`relative w-full h-svh min-h-[600px] sm:min-h-[700px] ${isBuilderMode ? 'pt-0' : 'pt-[64px] sm:pt-[72px]'} bg-architectural-dots overflow-hidden select-none ${aiActive ? 'ai-mode-active' : ''}`}>
      {/* Edge-to-Edge Full Viewport Interactive Canvas */}
      <div id="hero-canvas" data-closing={closing || undefined} className="relative w-full h-full md:will-change-transform overflow-hidden max-w-full">
        <div className="absolute top-[45%] -translate-y-1/2 z-20 w-full flex justify-center pointer-events-none">
          <div id="hero-title-inner" className="relative md:will-change-transform pointer-events-auto">
            {!showWorkspace && (
              <div className="hero-detail absolute bottom-full mb-12 sm:mb-16 inset-x-0 flex justify-center">
                <span className="text-sm sm:text-base font-medium tracking-tight text-neutral-800">
                  {fullName || content.headline}
                </span>
              </div>
            )}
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
              <Sticker name="skillstreak" className="absolute right-[5%] top-0 -translate-y-[68%] rotate-12 size-11 sm:size-14 lg:size-20" />
              <Sticker name="cursor" className="absolute left-[6%] bottom-0 translate-y-[65%] -rotate-12 size-9 sm:size-12 lg:size-16" />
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
            {!showWorkspace && (
              <p className="hero-detail absolute top-full mt-12 sm:mt-16 left-1/2 -translate-x-1/2 w-[90vw] text-center text-[15px] sm:text-lg tracking-[-0.02em] text-neutral-600">
                {role || 'IoT Engineer & Full-stack Developer'}
              </p>
            )}
          </div>
        </div>

        {!isBuilderMode && (
          <div className={`site-shell absolute inset-x-0 sm:bottom-10 z-40 flex flex-col sm:flex-row items-center gap-4 pointer-events-none ${canvasOpen ? 'max-sm:top-2' : 'bottom-5'}`}>
            {!canvasOpen && (
              <nav aria-label="Social links" className="hero-detail flex items-center gap-5 sm:gap-7 pointer-events-auto">
                {socialLinks.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-11 text-[13px] font-medium text-neutral-600 hover:text-black transition-colors">
                    {name}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            )}
            <button
              type="button"
              onClick={toggleCanvas}
              aria-controls="hero-workspace-items" aria-expanded={canvasOpen}
              className={`pointer-events-auto sm:ml-auto inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 shadow-xs hover:border-neutral-400 transition-colors cursor-pointer px-4 min-h-11 text-[13px] font-medium ${canvasOpen ? 'max-sm:self-end' : ''}`}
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
