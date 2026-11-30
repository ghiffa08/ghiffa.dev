import React from 'react';

/**
 * HeroCanvasBanner (akoder.xyz Mobile Stage Proportion × ghiffa.dev Desktop Figma Theme)
 * - Flush stage header with subtle warm radial glow + architectural dot matrix (.bg-architectural-dots)
 * - Soft bottom fade into white surface so profile avatar overlaps cleanly like akoder.xyz
 * - Central Figma selection bounding box (.figma-bbox + 8 handles) around "ghiffa.dev"
 * - Compositor-smooth multiplayer cursors & floating Figma workspace badges
 */
export function HeroCanvasBanner({ heroTitle = 'ghiffa.dev', instagramHandle = '@haikaljibraan' }) {
  return (
    <div
      role="img"
      aria-label="ghiffa.dev interactive Figma canvas stage"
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
      {/* Top-Left: Ghiffa (Tech Lead) */}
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

      {/* Bottom-Right: Client Review */}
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
      {/* Top-Right: Instagram Comment Bubble */}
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

      {/* Bottom-Center-Right (sm+): Skillstreak Pill */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute bottom-5 left-28 z-20 pointer-events-none transition-transform duration-500 ease-out motion-safe:group-hover:translate-y-0.5"
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF5500] flex items-center justify-center shrink-0">
            <img src="/skillstreak-white.svg" alt="" className="w-2 h-2 object-contain" />
          </span>
          <span className="text-[10px] font-semibold text-[#FF5500] font-mono tracking-tight">
            skillstreak.id
          </span>
        </div>
      </div>

      {/* Floating Tool Tile: Figma (Bottom-Left above avatar clearance) */}
      <div
        aria-hidden="true"
        className="flex absolute top-16 left-5 sm:left-10 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 motion-safe:group-hover:-rotate-6"
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 38 57" fill="none">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
        </svg>
      </div>

      {/* Floating Tool Tile: VS Code / React (Mid-Right) */}
      <div
        aria-hidden="true"
        className="flex absolute top-16 right-5 sm:right-10 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 motion-safe:group-hover:rotate-6"
      >
        <svg className="w-3.5 h-3.5 text-[#00D8FE]" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
          <circle cx="0" cy="0" r="2.05" fill="#00D8FE" />
          <g stroke="#00D8FE" strokeWidth="1.1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
