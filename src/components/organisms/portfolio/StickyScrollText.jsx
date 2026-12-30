import { Sticker } from '../../atoms/Sticker';
import React, { useEffect, useRef } from 'react';
import { DEFAULT_LANDING_SECTIONS } from '../../../repositories/LandingContentRepository';

const defaults = DEFAULT_LANDING_SECTIONS.sticky_text;
const clamp = value => Math.min(1, Math.max(0, value));
const trace = 'M5 20H37L49 8H68L92 32H111L123 20H155';

function CircuitBridge() {
  return (
    <div aria-hidden="true" className="circuit-bridge">
      <Sticker name="code" />
      <svg viewBox="0 0 160 40" fill="none" strokeWidth="1.6" strokeLinejoin="round">
        <path d={trace} stroke="#e4e4e7" />
        <path className="circuit-signal" d={trace} stroke="currentColor" pathLength="1" strokeDasharray="1" />
        <g fill="white" stroke="currentColor">
          <rect x="1" y="16" width="8" height="8" rx="1" />
          <rect x="151" y="16" width="8" height="8" rx="1" />
        </g>
      </svg>
      <Sticker name="chip" />
    </div>
  );
}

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

  // Measure once for the words, selection frames and the trace between the stickers.
  useEffect(() => {
    const track = ref.current;
    const root = track.closest('#builder-canvas-scroll');
    const scroller = root || window;
    const reveal = (selector, start, end) => {
      const words = track.querySelectorAll(selector);
      let previous = -1;
      return progress => {
        const fraction = clamp((progress - start) / (end - start));
        const count = Math.floor(fraction * (words.length + 1));
        if (previous === count) return;
        words.forEach((word, index) => word.classList.toggle('active', index < count));
        previous = count;
      };
    };
    const main = reveal('.reveal-word', -.10, .59);
    const subtitle = reveal('.reveal-subword', .52, .84);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 499px)');

    let frame = 0;
    let lastProgress;
    const update = () => {
      frame = 0;
      let progress = 1;
      if (!reduced.matches) {
        const rect = track.getBoundingClientRect();
        const top = root ? root.getBoundingClientRect().top : 0;
        const lead = (root ? root.clientHeight : window.innerHeight) * .45;
        const distance = rect.height - track.firstElementChild.offsetHeight;
        // Begin reading as the heading enters. Long custom copy may leave no room to pin.
        if (distance > 1) progress = clamp((lead + top - rect.top) / (lead + distance));
      }
      if (progress === lastProgress) return;
      lastProgress = progress;
      main(progress);
      subtitle(progress);
      const phase = (start, end) => {
        const t = clamp((progress - start) / (end - start));
        return t * t * (3 - 2 * t);
      };
      track.style.setProperty('--bits', phase(.27, .36) - phase(.46, .55));
      track.style.setProperty('--signal', phase(.31, .55));
      track.style.setProperty('--atoms', phase(.46, .55) - phase(.74, .86));
      track.style.setProperty('--handoff', phase(.84, 1));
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
    }, { root, rootMargin: '100px 0px' });
    const resize = new ResizeObserver(schedule);
    resize.observe(track.firstElementChild);
    reduced.addEventListener('change', schedule);
    observer.observe(track);
    schedule();
    return () => {
      reduced.removeEventListener('change', schedule);
      observer.disconnect();
      resize.disconnect();
      scroller.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [cleanHeadline, cleanSubtitle]);

  return (
    <section ref={ref} id="scroll-text-track" className="relative h-[145svh] sm:h-[165svh] motion-reduce:!h-auto bg-white">
      <div className="sticky top-0 min-h-[100svh] motion-reduce:min-h-[65svh] w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-16 sm:pt-[72px]">
        <div className="story-intro relative max-w-[960px] w-full mx-auto text-center">
          <CircuitBridge />
          <h2
            id="animated-scroll-title"
            data-builder-field="title"
            data-builder-label="Main Headline Sentence"
            className="text-[clamp(1.875rem,6.4vw,4rem)] font-bold tracking-[-0.045em] leading-[1.1] text-balance focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5500]"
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
