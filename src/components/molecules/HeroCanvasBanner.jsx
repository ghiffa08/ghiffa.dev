import React from 'react';

/**
 * HeroCanvasBanner (Figma Stage Theme)
 * 100% Consistent with the desktop version's signature Figma Canvas:
 * - Pure white background with architectural dot grid (.bg-architectural-dots)
 * - Centered Figma Selection Bounding Box (.figma-bbox) with 8 handles and dimension badge
 * - Authentic Figma multiplayer roaming cursors (Ghiffa Tech Lead & Client Review)
 * - Signature floating tool icons (VS Code, Figma, React, TypeScript, Next.js)
 * - Ultra-clean, modern, minimalist Figma workspace aesthetic.
 */
export function HeroCanvasBanner() {
  return (
    <div
      className="relative w-full h-40 sm:h-48 rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200/90 shadow-2xs select-none bg-white bg-architectural-dots group transition-all duration-300 hover:border-gray-300"
    >
      {/* ── Top-Left: Figma Component Frame Tag ── */}
      <div className="absolute top-3 sm:top-3.5 left-3 sm:left-4 z-20 flex items-center gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-gray-200 text-[#141414] text-[10px] sm:text-[11px] font-mono font-medium shadow-2xs">
          <span className="text-[#FF5500] font-bold">❖</span>
          <span>ghiffa.dev</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-500">hero_stage</span>
        </span>
      </div>

      {/* ── Top-Right: Figma Canvas Viewport Zoom & Live Mode ── */}
      <div className="absolute top-3 sm:top-3.5 right-3 sm:right-4 z-20 flex items-center gap-2 pointer-events-none">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-gray-200 text-[10px] sm:text-[10.5px] font-mono text-gray-500 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>100%</span>
        </div>
      </div>

      {/* ── Center: Display Title inside authentic Figma Bounding Box ── */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <div className="figma-bbox px-5 sm:px-8 py-2 sm:py-2.5 bg-white/80 backdrop-blur-2xs shadow-xs">
          {/* 8 Signature Figma Selection Handles */}
          <span className="figma-handle -top-1 -left-1" />
          <span className="figma-handle -top-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -top-1 -right-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -left-1" />
          <span className="figma-handle top-1/2 -translate-y-1/2 -right-1" />
          <span className="figma-handle -bottom-1 -left-1" />
          <span className="figma-handle -bottom-1 left-1/2 -translate-x-1/2" />
          <span className="figma-handle -bottom-1 -right-1" />

          {/* Dimension Tag */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-1.5 py-[0.5px] rounded-[3px] text-[8.5px] font-mono font-bold text-white bg-[#FF5500] shadow-xs leading-none">
            320 × 48
          </div>

          <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight text-[#141414] select-none flex items-center gap-1 leading-none">
            <span>ghiffa.dev</span>
            <span className="w-2 h-2 rounded-full bg-[#FF5500] inline-block mb-0.5" />
          </h2>
        </div>
      </div>

      {/* ── Desktop Signature Collaborative Figma Cursors ── */}

      {/* Cursor 1: Ghiffa (Tech Lead - Green #10B981) */}
      <div className="absolute top-10 sm:top-12 left-5 sm:left-10 z-20 pointer-events-none transition-transform duration-700 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#10B981] -ml-1 -mt-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#10B981] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-xs whitespace-nowrap">
            Ghiffa (Tech Lead)
          </span>
        </div>
      </div>

      {/* Cursor 2: Client Review (Skillstreak Orange #FF5500) */}
      <div className="absolute bottom-8 sm:bottom-10 right-8 sm:right-14 z-20 pointer-events-none transition-transform duration-700 ease-out group-hover:-translate-x-1 group-hover:translate-y-1">
        <div className="flex items-start">
          <svg className="w-3.5 h-3.5 text-[#FF5500] -ml-1 -mt-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
          </svg>
          <span className="ml-0.5 px-2 py-0.5 rounded-[4px] rounded-tl-none bg-[#FF5500] text-white text-[9.5px] sm:text-[10px] font-medium tracking-tight shadow-xs whitespace-nowrap">
            Client Review
          </span>
        </div>
      </div>

      {/* ── Desktop Signature Floating Tool Icons ── */}

      {/* VS Code Tile (Top Right Channel) */}
      <div
        className="hidden min-[380px]:flex absolute top-12 right-6 sm:right-10 z-15 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3"
        title="VS Code"
      >
        <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" viewBox="0 0 24 24" fill="none">
          <path d="M17.5 2L7.2 11.4L3.2 8.3L1.5 9.2V14.8L3.2 15.7L7.2 12.6L17.5 22L22.5 19.9V4.1L17.5 2ZM17.5 17.2L10.8 12L17.5 6.8V17.2Z" fill="#007ACC" />
        </svg>
      </div>

      {/* Figma Tile (Bottom Left Channel) */}
      <div
        className="flex absolute bottom-5 left-8 sm:left-14 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6"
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

      {/* React Tile (Bottom Center-Right) */}
      <div
        className="hidden sm:flex absolute bottom-4 right-1/3 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6"
        title="React"
      >
        <svg className="w-4 h-4 text-[#00D8FE] animate-[spin_10s_linear_infinite]" viewBox="0 0 115.3 100" fill="currentColor">
          <path d="M57.65 65.65c7.54 0 13.65-6.11 13.65-13.65s-6.11-13.65-13.65-13.65-13.65 6.11-13.65 13.65 6.11 13.65 13.65 13.65z" />
          <path d="M114.72 43.68c-1.39-7.79-5.91-14.54-12.39-18.52-5.74-3.53-12.74-4.83-19.89-3.71 1.6-4.66 2.47-9.52 2.47-14.45 0-3.69-.5-7.3-1.48-10.74C81.18 -7.63 72.8 -13.9 63.26 -16.03c-7.98-1.78-16.29-.44-23.41 3.77-6.09 3.6-10.74 9.17-13.11 15.74-4.75 1.5-9.28 3.79-13.37 6.77-5.96 4.34-10.14 10.51-11.77 17.38-1.92 8.08-.66 16.55 3.56 23.86 4.23 7.32 10.98 12.63 19.01 14.96-1.57 4.67-2.42 9.53-2.42 14.46 0 3.69.5 7.3 1.48 10.74 2.25 13.89 10.63 20.16 20.17 22.29 7.98 1.78 16.29.44 23.41-3.77 6.09-3.6 10.74-9.17 13.11-15.74 4.75-1.5 9.28-3.79 13.37-6.77 5.96-4.34 10.14-10.51 11.77-17.38 1.92-8.08.66-16.55-3.56-23.86-4.23-7.32-10.98-12.63-19.01-14.96z" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      {/* TypeScript Tile (Top Center-Left) */}
      <div
        className="hidden sm:flex absolute top-4 left-1/3 z-15 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-gray-100 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3"
        title="TypeScript"
      >
        <span className="text-[10px] font-bold text-[#3178C6] font-mono">TS</span>
      </div>
    </div>
  );
}
