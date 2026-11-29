import React from 'react';

/**
 * HeroCanvasBanner (Figma Stage Theme)
 * 100% Consistent with the desktop version's signature Figma Canvas:
 * - Pure white background with architectural dot grid (.bg-architectural-dots)
 * - Signature Figma selection bounding box (.figma-bbox) with 8 handles around "ghiffa.dev"
 * - Authentic multiplayer character cursors:
 *     - Ghiffa (Tech Lead) [#10B981]
 *     - Client Review [#FF5500]
 *     - Code Reviewer [#F59E0B]
 * - Signature floating Figma social & channel bubbles:
 *     - Email: hello@ghiffa.dev (Red mail icon)
 *     - Instagram: @haikaljibraan (Instagram gradient icon)
 *     - Skillstreak: skillstreak.id (Orange gradient icon)
 *     - GitHub: ghiffa08 (Black GitHub icon)
 * - Floating tools: VS Code, Figma, React, TypeScript
 * - Ultra-clean, modern, minimalist aesthetic — NO fake editor breadcrumbs or dimension clutter.
 */
export function HeroCanvasBanner() {
  return (
    <div
      className="relative w-full h-48 sm:h-56 md:h-60 rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200/90 shadow-2xs select-none bg-white bg-architectural-dots group transition-all duration-300 hover:border-gray-300"
    >
      {/* ── 1. CENTER: Main "ghiffa.dev" Display inside authentic Figma Bounding Box ── */}
      <div className="absolute inset-0 flex items-center justify-center z-15 pointer-events-none">
        <div className="figma-bbox px-5 sm:px-8 py-2.5 sm:py-3.5 bg-white/90 backdrop-blur-xs shadow-xs transition-transform duration-500 group-hover:scale-[1.02]">
          {/* 8 Signature Figma Selection Handles */}
          <span className="figma-handle -top-1 -left-1" />
          <span className="figma-handle -top-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -top-1 -right-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -left-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -right-1" />
          <span className="figma-handle -bottom-1 -left-1" />
          <span className="figma-handle -bottom-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -bottom-1 -right-1" />

          <h2 className="text-[26px] min-[400px]:text-[30px] sm:text-[38px] md:text-[44px] font-bold tracking-[-0.04em] text-[#141414] select-none flex items-center gap-1.5 leading-none">
            <span>ghiffa.dev</span>
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#FF5500] inline-block mb-0.5" />
          </h2>
        </div>
      </div>

      {/* ── 2. MULTIPLAYER FIGMA COLLABORATOR CURSORS (Desktop Consistent) ── */}

      {/* Cursor 1: Ghiffa (Tech Lead - Emerald Green #10B981) */}
      <div className="absolute top-6 sm:top-8 left-4 sm:left-8 z-25 pointer-events-none transition-transform duration-700 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1">
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#10B981] -ml-1.5 -mt-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#10B981] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-xs whitespace-nowrap">
            Ghiffa (Tech Lead)
          </span>
        </div>
      </div>

      {/* Cursor 2: Client Review (Skillstreak Orange #FF5500) */}
      <div className="absolute bottom-6 sm:bottom-7 right-4 sm:right-8 z-25 pointer-events-none transition-transform duration-700 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1">
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#FF5500] -ml-1.5 -mt-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#FF5500] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-xs whitespace-nowrap">
            Client Review
          </span>
        </div>
      </div>

      {/* Cursor 3: Code Reviewer (Amber #F59E0B) */}
      <div className="hidden sm:block absolute top-7 right-14 sm:right-24 z-25 pointer-events-none transition-transform duration-700 ease-out group-hover:translate-y-1">
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#F59E0B] -ml-1.5 -mt-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#F59E0B] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-xs whitespace-nowrap">
            Code Reviewer
          </span>
        </div>
      </div>

      {/* ── 3. FLOATING FIGMA SOCIAL & WORKSPACE BUBBLES (Desktop Consistent) ── */}

      {/* Top-Right: Instagram Bubble */}
      <div className="absolute top-4 sm:top-5 right-3 sm:right-5 z-20 pointer-events-none transition-transform duration-500 group-hover:scale-105">
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-gray-100 comment-shadow">
          <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#C13584] text-white flex items-center justify-center shrink-0 shadow-2xs">
            <svg className="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
            </svg>
          </div>
          <span className="text-[10px] sm:text-[11px] font-semibold text-gray-900 font-mono tracking-tight">
            @haikaljibraan
          </span>
        </div>
      </div>

      {/* Mid-Left: Email hello@ghiffa.dev */}
      <div className="hidden min-[420px]:flex absolute top-16 sm:top-20 left-3 sm:left-6 z-20 pointer-events-none transition-transform duration-500 group-hover:scale-105">
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-gray-100 comment-shadow">
          <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-[#EA4335] text-white flex items-center justify-center shrink-0 shadow-2xs">
            <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <span className="text-[10px] sm:text-[11px] font-medium text-gray-800 tracking-tight">
            hello@ghiffa.dev
          </span>
        </div>
      </div>

      {/* Bottom-Center/Right: Skillstreak Bubble */}
      <div className="hidden sm:flex absolute bottom-5 right-36 md:right-44 z-20 pointer-events-none transition-transform duration-500 group-hover:scale-105">
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-gray-100 comment-shadow">
          <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-gradient-to-tr from-[#FF4500] via-[#FF5500] to-[#FFA116] flex items-center justify-center shrink-0 shadow-2xs">
            <img
              src="/skillstreak-white.svg"
              alt="Skillstreak"
              className="w-2.5 h-2.5 object-contain"
            />
          </div>
          <span className="text-[10px] sm:text-[11px] font-semibold text-[#FF5500] font-mono tracking-tight">
            skillstreak.id
          </span>
        </div>
      </div>

      {/* ── 4. FLOATING TECH ICONS (Desktop Consistent) ── */}

      {/* VS Code Tile (Top-Center) */}
      <div
        className="hidden md:flex absolute top-5 left-1/3 z-15 w-8 h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 group-hover:-rotate-6"
        title="VS Code"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path d="M17.5 2L7.2 11.4L3.2 8.3L1.5 9.2V14.8L3.2 15.7L7.2 12.6L17.5 22L22.5 19.9V4.1L17.5 2ZM17.5 17.2L10.8 12L17.5 6.8V17.2Z" fill="#007ACC" />
        </svg>
      </div>

      {/* Figma Tile (Mid-Right) */}
      <div
        className="flex absolute top-16 sm:top-20 right-5 sm:right-8 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 group-hover:rotate-6"
        title="Figma"
      >
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 38 57" fill="none">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
        </svg>
      </div>

      {/* React Tile (Bottom Center-Left) */}
      <div
        className="hidden sm:flex absolute bottom-4 left-1/3 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 group-hover:scale-110"
        title="React"
      >
        <svg className="w-4 h-4 text-[#00D8FE]" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
          <circle cx="0" cy="0" r="2.05" fill="#00D8FE" />
          <g stroke="#00D8FE" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

