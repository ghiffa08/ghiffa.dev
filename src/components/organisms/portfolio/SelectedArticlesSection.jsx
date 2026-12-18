import { memo, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { ArticleRepository } from '../../../repositories/ArticleRepository';
import { getOptimizedImageUrl } from '../../../utils/cloudinary';
import { formatReadTime } from '../../../utils/formatReadTime';
import { slugify } from '../../../utils/slugify';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
});

function ArticleCard({ article }) {
  const cover = article.cover_image || article.image_url;
  const src = getOptimizedImageUrl(cover, { width: 800 });
  const srcSet = src && src.includes('res.cloudinary.com/')
    ? [400, 640, 800, 1200].map(width => `${getOptimizedImageUrl(cover, { width })} ${width}w`).join(', ')
    : undefined;
  const date = article.published_at && new Date(article.published_at);
  const hasDate = date && Number.isFinite(date.getTime());
  const external = !article.slug && /^https?:\/\//i.test(article.link);
  const slug = article.slug || (article.title && slugify(article.title));
  const CardLink = external ? 'a' : Link;
  const destination = external
    ? { href: article.link, target: '_blank', rel: 'noopener noreferrer' }
    : { to: slug ? `/article/${slug}` : '/articles' };
  const prefetch = !external && slug
    ? () => ArticleRepository.prefetchArticle(slug)
    : undefined;

  return (
    <article className="snap-start min-w-0">
      <CardLink
        {...destination}
        onMouseEnter={prefetch}
        onFocus={prefetch}
        draggable={false}
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ff5500]"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#f7f7f8] after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-black/[0.07]">
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-xl font-bold tracking-tight text-zinc-500">
            ghiffa.dev
          </span>
          {src && (
            <img
              key={src}
              src={src}
              srcSet={srcSet}
              sizes="(min-width: 1280px) 379px, (min-width: 1024px) calc((100vw - 144px) / 3), (min-width: 640px) calc((100vw - 88px) / 2), calc(100vw - 32px)"
              alt=""
              draggable={false}
              loading="lazy"
              decoding="async"
              onError={event => { event.currentTarget.hidden = true; }}
              className="relative size-full object-cover bg-[#f7f7f8] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
            />
          )}
        </div>
        <div className="mt-5">
          {(hasDate || article.read_time) && (
            <div className="mb-2 flex items-center gap-2 text-[13px] text-zinc-600">
              {hasDate && <time dateTime={article.published_at}>{dateFormat.format(date)}</time>}
              {hasDate && article.read_time && <span aria-hidden="true" className="size-1 rounded-full bg-[#ff5500]" />}
              {article.read_time && <span>{formatReadTime(article.read_time).toLowerCase()}</span>}
            </div>
          )}
          <h3 className="line-clamp-2 text-xl xl:text-[22px] font-semibold leading-[1.25] tracking-[-0.035em] text-[#141414] [overflow-wrap:anywhere] group-hover:underline decoration-[#ff5500] decoration-1 underline-offset-4">
            {article.title}
          </h3>
          {article.description && (
            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-zinc-600 [overflow-wrap:anywhere]">
              {article.description}
            </p>
          )}
        </div>
      </CardLink>
    </article>
  );
}

function ArticleControls({ track, count }) {
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft <= 1;
      const end = el.scrollWidth - el.clientWidth - el.scrollLeft <= 1;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    };
    const resize = new ResizeObserver(update);
    resize.observe(el);
    if (el.firstElementChild) resize.observe(el.firstElementChild);
    el.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, [track, count]);

  function move(direction) {
    const el = track.current;
    if (!el) return;
    const [first, second] = el.children;
    if (!second) return;
    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;
    el.scrollTo({ left: (Math.round(el.scrollLeft / step) + direction) * step });
  }

  if (edges.start && edges.end) return null;
  const button = 'grid size-11 place-items-center rounded-full border border-zinc-200 text-zinc-900 transition-colors enabled:cursor-pointer enabled:hover:bg-zinc-100 disabled:opacity-35';
  return (
    <div className="flex gap-2">
      <button type="button" className={button} aria-label="Previous article" aria-controls="article-track" disabled={edges.start} onClick={() => move(-1)}>
        <ArrowLeft size={18} />
      </button>
      <button type="button" className={button} aria-label="Next article" aria-controls="article-track" disabled={edges.end} onClick={() => move(1)}>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export const SelectedArticlesSection = memo(function SelectedArticlesSection({ articlesList = [], sectionData }) {
  const track = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const title = sectionData?.title || 'Selected articles.';
  const ctaText = (sectionData?.content?.cta_text || 'Explore all articles').replace(/\s*→\s*$/, '');

  // Capture only intentional mouse drags so ordinary clicks and native swipes still work.
  function startDrag(event) {
    const el = event.currentTarget;
    if (event.pointerType !== 'mouse' || event.button !== 0 || el.scrollWidth <= el.clientWidth) return;
    suppressClick.current = false;
    drag.current = { x: event.clientX, left: el.scrollLeft, id: event.pointerId, moved: false };
  }

  function moveDrag(event) {
    const origin = drag.current;
    if (origin?.id !== event.pointerId) return;
    const el = event.currentTarget;
    const distance = event.clientX - origin.x;
    if (!origin.moved) {
      if (Math.abs(distance) < 6) return;
      origin.moved = true;
      el.setPointerCapture(event.pointerId);
      el.style.scrollSnapType = 'none';
      el.style.scrollBehavior = 'auto';
      el.style.cursor = 'grabbing';
    }
    el.scrollLeft = origin.left - distance;
  }

  function finishDrag(event) {
    const origin = drag.current;
    if (origin?.id !== event.pointerId) return;
    drag.current = null;
    const el = event.currentTarget;
    if (origin.moved) {
      suppressClick.current = true;
      if (el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    }
    el.style.scrollSnapType = '';
    el.style.scrollBehavior = '';
    el.style.cursor = '';
  }

  function blockDraggedClick(event) {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <section id="articles" aria-labelledby="articles-heading" className="cv-section relative portfolio-section px-4 sm:px-8 lg:px-12 max-w-[1280px] mx-auto">
      <div id="insights" className="absolute -top-24" />
      <div id="blog" className="absolute -top-24" />
      <ScrollReveal y={24} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-center gap-x-4 gap-y-7 sm:gap-y-10">
        <h2
          id="articles-heading"
          data-builder-field="title"
          data-builder-label="Articles Section Title"
          className="portfolio-heading"
        >
          {/^selected articles$/i.test(title) ? 'Selected articles.' : title}
        </h2>
        <ArticleControls track={track} count={articlesList.length} />
        <Link
          to="/articles"
          data-builder-field="cta_text"
          data-builder-label="Explore Articles Button"
          className="row-start-3 col-span-full justify-self-center sm:row-start-1 sm:col-start-3 sm:col-span-1 inline-flex items-center gap-2 min-h-11 rounded-full bg-[#18181b] px-5 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
        >
          {ctaText}
          <ArrowUpRight size={16} />
        </Link>
        <div
          id="article-track"
          ref={track}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onPointerLeave={finishDrag}
          onClickCapture={blockDraggedClick}
          className="no-scrollbar relative col-span-full row-start-2 grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc((100%-1.5rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)] gap-6 overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth overscroll-x-contain select-none"
        >
          {articlesList.map(article => (
            <ArticleCard key={article.id || article.slug || article.link || article.title} article={article} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
});
