import { StackSticker } from '../atoms/StackSticker';
import React from 'react';

/**
 * HeroCanvasBanner (akoder.xyz Mobile Stage Proportion × ghiffa.dev Desktop Figma Theme)
 * Pulls dynamic hero content directly from Supabase `landing_sections.hero` identically to PortfolioHero.jsx.
 */
export function HeroCanvasBanner({ sectionData }) {
  const heroTitle = sectionData?.title || 'ghiffa.dev';
  const content = sectionData?.content || {};
  const instagramHandle = content.instagram_value || '@haikaljibraan';
  const skillstreakHandle = content.skillstreak_value || 'skillstreak.id';

  return (
    <div
      role="img"
      aria-label={`${heroTitle} interactive Figma canvas stage`}
      className="relative w-full h-[188px] sm:h-[224px] overflow-hidden select-none bg-white border-b border-dashed border-gray-200/90 group"
    >
      {/* Subtle Warm Desktop Glow + Architectural Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-dots opacity-85 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_45%,black_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full bg-[#FF5500]/[0.06] blur-2xl pointer-events-none"
      />

      {/* ── 1. CENTER: Signature Figma Selection Bounding Box ── */}
      <div className="absolute inset-0 flex items-center justify-center z-15 pointer-events-none -mt-1">
        <div className="figma-bbox px-5 sm:px-7 py-2 sm:py-3 bg-white/92 backdrop-blur-xs shadow-[0_8px_24px_-6px_rgba(255,85,0,0.12)] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]">
          <span className="figma-handle -top-1 -left-1" />
          <span className="figma-handle -top-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -top-1 -right-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -left-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -right-1" />
          <span className="figma-handle -bottom-1 -left-1" />
          <span className="figma-handle -bottom-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -bottom-1 -right-1" />

          <span className="text-[26px] min-[390px]:text-[30px] sm:text-[38px] font-bold tracking-[-0.04em] text-[#141414] flex items-center gap-1.5 leading-none">
            <span>{heroTitle}</span>
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#FF5500] inline-block" />
          </span>
        </div>
      </div>

      {/* ── 2. MULTIPLAYER FIGMA CURSORS (Desktop Consistent) ── */}
      <div
        aria-hidden="true"
        className="absolute top-5 sm:top-6 left-4 sm:left-7 z-25 pointer-events-none transition-transform duration-700 ease-out motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-0.5"
      >
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#10B981] -ml-1 -mt-0.5 drop-shadow-2xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#10B981] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-2xs whitespace-nowrap">
            Ghiffa (Tech Lead)
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-5 sm:bottom-6 right-4 sm:right-7 z-25 pointer-events-none transition-transform duration-700 ease-out motion-safe:group-hover:-translate-x-1.5 motion-safe:group-hover:translate-y-0.5"
      >
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#FF5500] -ml-1 -mt-0.5 drop-shadow-2xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#FF5500] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-2xs whitespace-nowrap">
            Client Review
          </span>
        </div>
      </div>

      {/* ── 3. FLOATING FIGMA WORKSPACE PILLS & TOOL TILES ── */}
      <div
        aria-hidden="true"
        className="absolute top-4 sm:top-5 right-3.5 sm:right-6 z-20 pointer-events-none transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-0.5"
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
          <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#C13584] flex items-center justify-center shrink-0">
            <svg className="w-2 h-2 fill-white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
            </svg>
          </span>
          <span className="text-[10px] font-semibold text-gray-800 font-mono tracking-tight">
            {instagramHandle}
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden sm:flex absolute bottom-5 left-28 z-20 pointer-events-none transition-transform duration-500 ease-out motion-safe:group-hover:translate-y-0.5"
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF5500] flex items-center justify-center shrink-0">
            <img src="/skillstreak-white.svg" alt="" className="w-2 h-2 object-contain" />
          </span>
          <span className="text-[10px] font-semibold text-[#FF5500] font-mono tracking-tight">
            {skillstreakHandle}
          </span>
        </div>
      </div>

      <StackSticker tech="Figma" className="absolute top-16 left-5 sm:left-10 z-15 size-9 sm:size-11 -rotate-12" />
      <StackSticker tech="React" className="absolute top-16 right-5 sm:right-10 z-15 size-9 sm:size-11 rotate-12" />
    </div>
  );
}
