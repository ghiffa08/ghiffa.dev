import { Sticker } from '../../atoms/Sticker';
import { lazy, memo, Suspense, useState } from 'react';
import { ArrowDown, ArrowUpRight, MousePointer2, X } from 'lucide-react';

const HeroWorkspace = lazy(() => import('./HeroWorkspace'));

function exploreStory(event) {
  // The next section can be hidden by the builder at this breakpoint.
  let next = event.currentTarget.closest('[data-section-scope]')?.nextElementSibling;
  while (next && !next.offsetHeight) next = next.nextElementSibling;
  if (!next) return;
  // Continue keyboard navigation from the story instead of returning to the hero.
  const heading = next.querySelector('h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  next.scrollIntoView({ block: 'start' });
}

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

  return (
    <section
      data-canvas-state={isBuilderMode ? 'open' : canvasState}
      className={`hero-scene relative w-full h-svh min-h-[600px] sm:min-h-[700px] ${isBuilderMode ? 'pt-0' : 'pt-[64px] sm:pt-[72px]'} overflow-hidden select-none ${aiActive ? 'ai-mode-active' : ''}`}
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-architectural-dots" />
      </div>
      <div id="hero-canvas" data-open={canvasOpen || undefined} data-closing={closing || undefined} className="relative w-full h-full overflow-hidden max-w-full">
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
              <Sticker name="skillstreak" className="hero-fox absolute right-[5%] top-0 -translate-y-[91%] rotate-12 size-10 sm:size-14 xl:size-18" />
              <Sticker name="cursor" className="hero-pointer absolute left-[6%] bottom-0 translate-y-[82%] -rotate-12 size-8 sm:size-11 lg:size-14" />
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
          <div className={`site-shell absolute inset-x-0 sm:bottom-6 lg:bottom-8 z-40 flex items-center gap-3 sm:justify-between pointer-events-none ${canvasOpen ? 'max-sm:top-2 max-sm:justify-end' : 'max-sm:bottom-5 max-sm:justify-center'}`}>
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
              inert={canvasOpen}
              onClick={exploreStory}
              className="hero-detail group lg:absolute lg:left-1/2 lg:-translate-x-1/2 inline-flex items-center gap-2 min-h-11 whitespace-nowrap text-[13px] font-medium text-neutral-600 hover:text-black pointer-events-auto"
            >
              Explore my story
              <ArrowDown aria-hidden="true" size={16} className="text-[#ff5500] motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
            </button>
            <button
              type="button"
              onClick={toggleCanvas}
              aria-controls="hero-workspace-items" aria-expanded={canvasOpen}
              className="hero-canvas-toggle pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 shadow-xs hover:border-neutral-400 transition-colors cursor-pointer px-4 min-h-11 text-[13px] font-medium"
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
