import { Sticker } from '../../atoms/Sticker';
import React, { useEffect, useRef } from 'react';
import { DEFAULT_LANDING_SECTIONS } from '../../../repositories/LandingContentRepository';

const defaults = DEFAULT_LANDING_SECTIONS.sticky_text;

export function StickyScrollText({ sectionData }) {
  const ref = useRef(null);
  const rawHeadline = sectionData?.content?.headline || sectionData?.title;
  const rawSubtitle = sectionData?.content?.subtitle || sectionData?.subtitle;

  const headlineText =
    rawHeadline && !rawHeadline.toLowerCase().includes('precision') && !rawHeadline.toLowerCase().includes('attoms')
      ? rawHeadline
      : defaults.title;

  const subtitleText =
    rawSubtitle && rawSubtitle.trim().toLowerCase() !== 'tagline'
      ? rawSubtitle
      : defaults.subtitle;

  // Clean trailing spaces before punctuation (e.g. "companies ," -> "companies,")
  const cleanHeadline = headlineText.replace(/\s+([,.:;?!])/g, '$1').trim();
  const cleanSubtitle = subtitleText.replace(/\s+([,.:;?!])/g, '$1').trim();

  const headlineWords = cleanHeadline.split(/\s+/).filter(Boolean);
  const subtitleWords = cleanSubtitle.split(/\s+/).filter(Boolean);

  // Word-by-Word Scroll Reveal Animation (Phase 1: Headline -> Phase 2: Subtitle)
  useEffect(() => {
    const track = ref.current;
    const root = track.closest('#builder-canvas-scroll');
    const scroller = root || window;
    const reveal = (selector, start, end) => {
      const words = track.querySelectorAll(selector);
      let previous = -1;
      return progress => {
        const fraction = Math.min(1, Math.max(0, (progress - start) / (end - start)));
        const count = Math.floor(fraction * (words.length + 1));
        if (previous === count) return;
        words.forEach((word, index) => word.classList.toggle('active', index < count));
        previous = count;
      };
    };
    const main = reveal('.reveal-word', -0.38, 0.60);
    const subtitle = reveal('.reveal-subword', 0.48, 0.84);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 499px)');

    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduced.matches) {
        main(1);
        subtitle(1);
        return;
      }
      const rect = track.getBoundingClientRect();
      const top = root ? root.getBoundingClientRect().top : 0;
      const height = root ? root.clientHeight : window.innerHeight;
      const progress = (top - rect.top) / Math.max(1, rect.height - (track.firstElementChild.offsetHeight || height));
      main(progress);
      subtitle(progress);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        scroller.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
      } else {
        scroller.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      }
      schedule();
    }, { root });
    reduced.addEventListener('change', schedule);
    observer.observe(track);
    schedule();
    return () => {
      reduced.removeEventListener('change', schedule);
      observer.disconnect();
      scroller.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [cleanHeadline, cleanSubtitle]);

  return (
    <section ref={ref} id="scroll-text-track" className="relative h-[145svh] sm:h-[165svh] motion-reduce:!h-auto bg-white">
      <div className="sticky top-0 min-h-[100svh] motion-reduce:min-h-[65svh] w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-16 sm:pt-[72px]">
        <div className="relative max-w-[960px] w-full mx-auto text-center">
          <div aria-hidden="true" className="canvas-icons">
            {['terminal','code','chip','cloud'].map(name => <Sticker key={name} name={name} />)}
          </div>
          <h2
            id="animated-scroll-title"
            data-builder-field="title"
            data-builder-label="Main Headline Sentence"
            className="text-[clamp(1.875rem,6.4vw,4rem)] font-bold tracking-[-0.045em] leading-[1.1] text-balance"
          >
            {headlineWords.map((word, idx) => (
              <React.Fragment key={idx}>
                {cleanHeadline === defaults.title && idx === 4 && <br className="hidden sm:block" />}
                <span className="reveal-word" data-accent={word.match(/^(bits|atoms)\b/i)?.[0].toLowerCase()}>
                  {word}
                </span>{' '}
              </React.Fragment>
            ))}
          </h2>

          <p
            id="animated-scroll-subtitle"
            data-builder-field="subtitle"
            data-builder-label="Subtext Sentence"
            className="mt-5 sm:mt-6 text-[15px] sm:text-[18px] font-medium tracking-[-0.015em] leading-relaxed max-w-xl mx-auto text-balance"
          >
            {subtitleWords.map((word, idx) => (
              <React.Fragment key={idx}>
                <span className="reveal-subword">{word}</span>{' '}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
