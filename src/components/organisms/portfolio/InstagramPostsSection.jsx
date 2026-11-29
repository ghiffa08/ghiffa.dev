import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useInstagramFeed } from '../../../hooks/useInstagramFeed';
import { ScrollReveal } from '../../atoms/ScrollReveal';

const POSTS_PER_PAGE = 6;

const FALLBACK_INSTAGRAM_POSTS = [
  {
    id: 'ig-fallback-1',
    media_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    caption: 'Engineering deep-dive: Building hardware-software integrations and connected IoT systems.',
    permalink: 'https://instagram.com/haikaljibraan'
  },
  {
    id: 'ig-fallback-2',
    media_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    caption: 'Clean code architecture and scalable UI design systems for modern digital products.',
    permalink: 'https://instagram.com/haikaljibraan'
  },
  {
    id: 'ig-fallback-3',
    media_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    caption: 'Exploring microcontrollers, embedded sensors, and real-time telemetry protocols.',
    permalink: 'https://instagram.com/haikaljibraan'
  },
  {
    id: 'ig-fallback-4',
    media_url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    caption: 'Focus sessions on system reliability, responsive layouts, and performance optimization.',
    permalink: 'https://instagram.com/haikaljibraan'
  },
  {
    id: 'ig-fallback-5',
    media_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    caption: 'Prototyping circuit schematics and bridging the boundary between hardware and web.',
    permalink: 'https://instagram.com/haikaljibraan'
  },
  {
    id: 'ig-fallback-6',
    media_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    caption: 'Data analytics pipelines and dashboard metrics for enterprise client deployments.',
    permalink: 'https://instagram.com/haikaljibraan'
  }
];

export const InstagramPostsSection = React.memo(function InstagramPostsSection({ sectionData }) {
  const sectionTitle = sectionData?.title || 'Instagram Journal';
  const handle = sectionData?.content?.handle || '@haikaljibraan';
  const cleanHandle = handle.replace('@', '');

  const { data: posts, isLoading } = useInstagramFeed();
  const [currentPage, setCurrentPage] = useState(1);

  const allPosts = (Array.isArray(posts) && posts.length > 0) ? posts : FALLBACK_INSTAGRAM_POSTS;
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    const el = document.getElementById('instagram-feed');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="instagram-feed" className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1280px] mx-auto overflow-hidden">
      <div id="instagram" className="absolute -top-24" />

      {/* Header without // VISUAL JOURNAL */}
      <ScrollReveal delay={0.05} y={28}>
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div>
            <h2
              data-builder-field="title"
              data-builder-label="Instagram Section Title"
              className="text-2xl sm:text-[38px] font-bold tracking-tight text-[#141414]"
            >
              {sectionTitle}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://instagram.com/${cleanHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              data-builder-field="handle"
              data-builder-label="Instagram Handle Badge"
              className="group text-xs font-medium border px-4 py-2 rounded-full transition-colors duration-300 inline-flex items-center gap-1.5 cursor-pointer shadow-xs text-gray-700 hover:text-black border-gray-200 hover:border-gray-400 bg-white"
            >
              <span>{handle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* Loading Skeleton */}
      {isLoading && allPosts.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="animate-pulse">
              <div className="aspect-square rounded-2xl bg-gray-100 mb-5" />
              <div className="h-4 bg-gray-100 rounded-md w-3/4 mb-2.5" />
              <div className="h-3 bg-gray-100 rounded-md w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Responsive 3-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {currentPosts.map((post, idx) => {
              const imgSrc = post.media_type === 'VIDEO' ? (post.thumbnail_url || post.media_url) : post.media_url;

              return (
                <ScrollReveal
                  key={post.id || idx}
                  delay={(idx % 3) * 0.1}
                  y={28}
                >
                  <article
                    className="group cursor-pointer flex flex-col select-none h-full"
                    onClick={() => {
                      if (post.permalink) {
                        window.open(post.permalink, '_blank', 'noopener,noreferrer');
                      }
                    }}
                  >
                    {/* Clean Card Visual: Consistent 4:5 vertical ratio, 100% full image, borderless */}
                    <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden mb-4 relative bg-[#18181B] shadow-md select-none pointer-events-none border-0">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={post.caption || 'Instagram Post'}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full block object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out pointer-events-none"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 flex items-center justify-center text-white font-mono text-xs">
                          Instagram Post
                        </div>
                      )}
                    </div>

                    {/* Caption Title */}
                    <h3 className="text-[17px] sm:text-[18px] lg:text-[19px] font-semibold leading-[1.35] mb-2 text-[#141414] group-hover:text-[#FF5500] transition-colors duration-300 line-clamp-2">
                      {post.caption ? post.caption.split('\n')[0] : 'Instagram Update'}
                    </h3>

                    {/* Caption Snippet */}
                    <p className="text-[13px] sm:text-[13.5px] leading-[1.6] line-clamp-2 font-normal text-[#71717A] mb-1">
                      {post.caption || 'View full post and discussion on Instagram.'}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <ScrollReveal delay={0.1} y={20}>
              <div className="mt-12 sm:mt-16 flex items-center justify-center gap-2 select-none">
                <button
                  type="button"
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-black transition-all bg-white shadow-2xs cursor-pointer active:scale-95"
                >
                  ← Prev
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => handlePageChange(pageNum)}
                      aria-label={`Go to page ${pageNum}`}
                      className={`w-8 h-8 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? 'bg-[#141414] text-white shadow-xs'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-black hover:text-black'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-black transition-all bg-white shadow-2xs cursor-pointer active:scale-95"
                >
                  Next →
                </button>
              </div>
            </ScrollReveal>
          )}
        </>
      )}
    </section>
  );
});
