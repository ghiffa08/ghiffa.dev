import { useEffect } from 'react';
import './canvas-story.css';

const clamp = n => Math.max(0, Math.min(1, n));
const smooth = n => n * n * (3 - 2 * n);
const write = (node, key, n) => {
  const value = n.toFixed(4);
  if (node.style.getPropertyValue(key) !== value) node.style.setProperty(key, value);
};

export function useCanvasStory(page, enabled, sections, experiences) {
  useEffect(() => {
    if (!enabled) return;
    const root = page.current;
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 500px)');
    const desktop = matchMedia('(min-width: 1024px) and (min-height: 740px) and (pointer:fine)');
    // StickyScrollText owns its word and circuit timing in both scrollers.
    const tracks = [...root.querySelectorAll('[data-section-scope]:not([data-section-scope="sticky_text"])')];
    const hero = root.querySelector('.hero-scene');
    const mouse = matchMedia('(hover: hover) and (pointer: fine)');
    const cards = root.querySelectorAll('.service-grid > div');
    const archive = root.querySelector('.archive-stage');
    const near = new Set();
    const rows = [...root.querySelectorAll('[data-period]')];
    const year = root.querySelector('.canvas-year');
    let frame = 0;
    let active;
    let yearAnimation;
    let measure = true;
    let lastTime = 0;
    const targets = new Map();
    const steps = root.querySelector('.career-steps');
    const setTarget = (node, key, target, tau = 85, initial = target) => {
      if (!targets.has(node)) targets.set(node, new Map());
      const values = targets.get(node);
      const value = values.get(key)?.value ?? initial;
      values.set(key, { value, target, tau });
    };
    // Pointer frames only ease the hero layers. Layout is read on scroll or resize.
    function aim(x, y) {
      if (!hero || !motion.matches) return;
      setTarget(hero, '--aim-x', x, 95, 0);
      setTarget(hero, '--aim-y', y, 95, 0);
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function followPointer(event) {
      if (!mouse.matches || event.pointerType !== 'mouse' || event.buttons || hero.dataset.canvasState !== 'closed') return;
      aim(2 * event.clientX / window.innerWidth - 1, 2 * event.clientY / window.innerHeight - 1);
    }
    const centerPointer = () => {
      if (targets.has(hero)) aim(0, 0);
    };
    const resetEvents = ['pointerleave', 'pointercancel', 'pointerdown', 'focusin'];
    hero?.addEventListener('pointermove', followPointer, { passive: true });
    resetEvents.forEach(type => hero?.addEventListener(type, centerPointer));
    mouse.addEventListener('change', centerPointer);
    window.addEventListener('blur', centerPointer);
    const articles = root.querySelector('#articles');
    const rail = articles?.querySelector('#article-track');
    const stopDriving = () => { rail?.removeAttribute('data-driving'); };
    const manualEvents = ['pointerdown','focusin','keydown'];
    const onWheel = event => { if (event.deltaX) stopDriving(); };
    if (rail && desktop.matches && motion.matches && !rail.scrollLeft) rail.setAttribute('data-driving','');
    manualEvents.forEach(type => articles?.addEventListener(type,stopDriving));
    articles?.addEventListener('wheel',onWheel,{passive:true});
    function paint(now) {
      frame = 0;
      if (!motion.matches) return;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;
      let pending = false;
      if (measure) {
        measure = false;
        let current = active;
        let scrollLeft;
        targets.forEach((values, node) => {
          if (!near.has(node.closest('[data-section-scope]'))) {
            if (node === hero) {
              write(hero, '--aim-x', 0);
              write(hero, '--aim-y', 0);
            }
            targets.delete(node);
          }
        });
        const h = window.innerHeight;
        const wide = desktop.matches;
        for (const track of near) {
          const id = track.dataset.sectionScope;
          const rect = track.getBoundingClientRect();
          if (!rect.height) continue;
          const enter = (from, to) => smooth(clamp((from - rect.top / h) / (from - to)));
          if (id === 'hero') {
            // Follow native scroll directly so the title never springs back after a wheel step.
            setTarget(track, '--hero-progress', clamp(-rect.top / rect.height), 0);
          } else if (id === 'journey' && steps) {
            // Layout offsets exclude the reveal transform. Keep a small dead band
            // around each boundary so trackpad jitter cannot flip the year back.
            const line = h * .48 - steps.getBoundingClientRect().top;
            const band = Math.min(26, h * .03);
            const previous = rows.indexOf(active);
            current = rows[0];
            for (let index = 1; index < rows.length; index++) {
              const row = rows[index];
              const threshold = previous < 0 ? 0 : index > previous ? band : -band;
              if (line < row.offsetTop + threshold) break;
              current = row;
            }
          } else if (id === 'works') {
            const distance = archive ? rect.height - archive.offsetHeight : 0;
            const progress = wide && distance > 1 ? clamp((h*.42-rect.top)/(distance+h*.42-76)) : enter(.9,.29);
            setTarget(track,'--split',smooth(clamp(progress/.62)));
            setTarget(track,'--open',smooth(clamp((progress-.29)/.53)));
            for (let i=0;i<3;i++) setTarget(track,'--paper'+i,smooth(clamp((progress-.34-i*.075)/.51)));
          } else if (id === 'footer') {
            setTarget(track,'--arrive',smooth(clamp((h-rect.bottom+250)/246)));
          } else if (id === 'articles') {
            if (wide && rail?.hasAttribute('data-driving')) {
              const distance = Math.min(rail.clientWidth / 3, rail.scrollWidth - rail.clientWidth);
              if (distance > 0) scrollLeft = Math.round(distance * enter(.55,-.12));
            }
          } else if (id === 'services') {
            for (const card of cards) {
              const top = card.getBoundingClientRect().top;
              setTarget(card, '--assemble', smooth(clamp((h * .98 - top) / (h * .46))));
            }
          } else {
            setTarget(track, '--arrive', enter(.98, id === 'about' ? .28 : .20));
          }
        }
        if (current && current !== active) {
          active?.removeAttribute('data-current');
          current.setAttribute('data-current','');
          const label = current.dataset.period.match(/(?:19|20)\d{2}/)?.[0] || '';
          if (year && year.textContent !== label) {
            yearAnimation?.cancel();
            year.textContent = label;
            if (wide && active) yearAnimation = year.animate(
              [{ opacity: .45, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }],
              { duration: 480, easing: 'cubic-bezier(.22, .8, .3, 1)' }
            );
          }
          active = current;
        }
        if (scrollLeft !== undefined && rail.scrollLeft !== scrollLeft) rail.scrollLeft = scrollLeft;
      }

      // Time-based easing also works on high-refresh displays. Settling frames
      // only write styles, without measuring the page again.
      for (const [node, values] of targets) {
        for (const [key, state] of values) {
          const delta = state.target - state.value;
          if (!state.tau || Math.abs(delta) < .001) state.value = state.target;
          else {
            state.value += delta * (1 - Math.exp(-dt / state.tau));
            pending = true;
          }
          write(node, key, state.value);
        }
      }
      if (pending) frame = requestAnimationFrame(paint);
      else lastTime = 0;
    }
    const schedule = () => {
      measure = true;
      if (!motion.matches) {
        cancelAnimationFrame(frame);
        frame = lastTime = 0;
        targets.forEach((values, node) => values.forEach((_, key) => node.style.removeProperty(key)));
        targets.clear();
        yearAnimation?.cancel();
        stopDriving();
        return;
      }
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) near.add(entry.target);
        else near.delete(entry.target);
      }
      schedule();
    }, {rootMargin:'250px 0px'});
    const resize = new ResizeObserver(schedule);
    tracks.forEach(track => { observer.observe(track); resize.observe(track); });
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    motion.addEventListener('change',schedule);
    return () => {
      yearAnimation?.cancel();
      hero?.style.removeProperty('--aim-x');
      hero?.style.removeProperty('--aim-y');
      hero?.removeEventListener('pointermove', followPointer);
      resetEvents.forEach(type => hero?.removeEventListener(type, centerPointer));
      mouse.removeEventListener('change', centerPointer);
      window.removeEventListener('blur', centerPointer);
      stopDriving();
      manualEvents.forEach(type => articles?.removeEventListener(type,stopDriving));
      articles?.removeEventListener('wheel',onWheel);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      motion.removeEventListener('change',schedule);
      cancelAnimationFrame(frame);
      active?.removeAttribute('data-current');
    };
  }, [page, enabled, sections, experiences]);
}
