import React from 'react';

/**
 * Modern Ultra-Clean Vector Stickers, Ledge Mascots & Inline Story Illustrations
 * Inspired by akoder.xyz mobile craftsmanship, styled in ghiffa.dev's Figma & Skillstreak (#FF5500 / #141414) theme.
 */

// 1. Peace Hand Sticker (next to profile name)
export function PeaceHandSticker({ className = 'w-5 h-5', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none transition-transform duration-200 ease-out motion-safe:hover:scale-120 motion-safe:hover:rotate-12 active:scale-95 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xs"
      >
        <path
          d="M10 13V6a2 2 0 0 1 4 0v6M14 6.5a2 2 0 0 1 4 0v6M18 10a2 2 0 0 1 4 0v4M7 16a2 2 0 0 1 3-2v8M7 16c0 6 3 10 9 10s9-4 9-10v-3a2 2 0 0 0-2-2h-1"
          stroke="#141414"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 13V6a2 2 0 0 1 4 0v6M14 6.5a2 2 0 0 1 4 0v6M18 10a2 2 0 0 1 4 0v4M7 16a2 2 0 0 1 3-2v8M7 16c0 6 3 10 9 10s9-4 9-10v-3a2 2 0 0 0-2-2h-1"
          fill="#FFF4ED"
        />
        <circle cx="12" cy="6" r="1.5" fill="#FF5500" />
        <circle cx="16" cy="6.5" r="1.5" fill="#FF5500" />
      </svg>
    </span>
  );
}

// 2. Earth / Globe Sticker (Location inline button)
export function EarthSticker({ className = 'w-4 h-4', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 ease-out motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <circle cx="12" cy="12" r="9.5" fill="#FFF2EB" stroke="#141414" strokeWidth="1.6" />
        <path
          d="M7 10c1-1 3-0.5 4 1s1.5 2 2.5 1.5 2-2 2.5-1c.5 1-1 3-2 3.5s-2.5 1.5-3 3c-.3.8-1 1-1.5 0s0-2-1-2.5-2-.5-1.5-2.5-1-1.5-.5-3z"
          fill="#FF5500"
        />
        <path
          d="M17 6.5c-.5 1-1.5 1.5-2 1s-1-1.5 0-2 2 .5 2 1z"
          fill="#10B981"
        />
      </svg>
    </span>
  );
}

// 3. Tactile Work Folder Sticker + Torn Paper Tag (akoder.xyz Work group trigger in ghiffa.dev theme)
export function WorkFolderSticker({
  className = '',
  label = '2025 — 2026',
  isOpen = true,
  accent = '#FF5500'
}) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 40 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`w-8 h-8 shrink-0 drop-shadow-2xs transition-transform duration-200 ease-out ${
          isOpen
            ? '-rotate-6 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-12'
            : 'rotate-0 opacity-80'
        }`}
      >
        {/* Back Folder Tab */}
        <path
          d="M4 9.5A2.5 2.5 0 0 1 6.5 7h8.2l2.8 3H33.5A2.5 2.5 0 0 1 36 12.5v16A2.5 2.5 0 0 1 33.5 31h-27A2.5 2.5 0 0 1 4 28.5v-19Z"
          fill="#FFF4ED"
          stroke="#141414"
          strokeWidth="2"
        />
        {/* Inner Document Sheet Peeking */}
        <rect
          x="8.5"
          y={isOpen ? '10.5' : '13'}
          width="21"
          height="9"
          rx="1.5"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="1.4"
          className="transition-all duration-200"
        />
        <line x1="11.5" y1="14" x2="21" y2="14" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        {/* Front Folder Pocket */}
        <path
          d={
            isOpen
              ? 'M4 16.5h32l-1.4 12a2.5 2.5 0 0 1-2.48 2.2H7.88A2.5 2.5 0 0 1 5.4 28.5L4 16.5Z'
              : 'M4 14.5h32v14a2.5 2.5 0 0 1-2.5 2.5h-27A2.5 2.5 0 0 1 4 28.5v-14Z'
          }
          fill={accent === '#FF5500' ? '#FFD9C2' : '#E4E4E7'}
          stroke="#141414"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Torn / Figma-Cut Label Badge */}
      <span
        className="relative isolate -rotate-1 px-2.5 py-1 font-mono text-[12px] font-bold leading-none text-[#141414] transition-transform duration-200 motion-safe:group-hover:rotate-0"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#FFF2EB] border border-[#FF5500]/30 rounded-[4px]"
          style={{
            clipPath:
              'polygon(1% 3%, 24% 0%, 54% 2%, 83% 0%, 99% 3%, 100% 48%, 98.5% 97%, 72% 100%, 38% 98%, 1% 99%, 0% 52%)'
          }}
        />
        {label}
      </span>
    </span>
  );
}

// 4. Ledge Mascot Left — BitBot Peeking Over Dashed Section Ledge (akoder.xyz #about mascot homage)
export function LedgeBitBotMascot({ swapped = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Toggle BitBot hardware mascot expression"
      className="group relative w-13 h-12 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
    >
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full overflow-visible transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:active:scale-95"
      >
        {/* Antenna */}
        <line x1="32" y1="16" x2="32" y2="8" stroke="#141414" strokeWidth="2.4" strokeLinecap="round" />
        <circle
          cx="32"
          cy="7"
          r="3.2"
          fill={swapped ? '#10B981' : '#FF5500'}
          stroke="#141414"
          strokeWidth="2"
        />

        {/* Head Body Peeking Above Ledge (y=46 is the dashed ledge line) */}
        <rect
          x="14"
          y="16"
          width="36"
          height="30"
          rx="9"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.4"
        />
        {/* Side Ear Pins */}
        <rect x="10" y="26" width="4" height="9" rx="2" fill="#FF5500" stroke="#141414" strokeWidth="1.8" />
        <rect x="50" y="26" width="4" height="9" rx="2" fill="#FF5500" stroke="#141414" strokeWidth="1.8" />

        {/* Dark Visor */}
        <rect x="19" y="22" width="26" height="14" rx="4.5" fill="#141414" />

        {/* Expressive Eyes */}
        {swapped ? (
          <>
            <path d="M23.5 30.5l2.5-3 2.5 3" stroke="#FF5500" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M35.5 30.5l2.5-3 2.5 3" stroke="#FF5500" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <rect x="24" y="26" width="3.8" height="6.2" rx="1.9" fill="#10B981" />
            <circle cx="26.5" cy="27.6" r="0.8" fill="#FFFFFF" />
            <rect x="36.2" y="26" width="3.8" height="6.2" rx="1.9" fill="#10B981" />
            <circle cx="38.7" cy="27.6" r="0.8" fill="#FFFFFF" />
          </>
        )}

        {/* Little Paws Gripping the Ledge */}
        <g transform="rotate(-5 21 46)">
          <rect x="15.5" y="43" width="11" height="5.8" rx="2.9" fill="#FFF2EB" stroke="#141414" strokeWidth="1.8" />
          <path d="M19.5 44.5v2.5M22.5 44.5v2.5" stroke="#141414" strokeWidth="1.2" strokeLinecap="round" />
        </g>
        <g transform="rotate(5 43 46)">
          <rect x="37.5" y="43" width="11" height="5.8" rx="2.9" fill="#FFF2EB" stroke="#141414" strokeWidth="1.8" />
          <path d="M41.5 44.5v2.5M44.5 44.5v2.5" stroke="#141414" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    </button>
  );
}

// 5. Ledge Mascot Right — Figma Spark Star Buddy Peeking Over Ledge
export function LedgeSparkMascot({ swapped = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Toggle Figma Spark mascot expression"
      className="group relative w-13 h-12 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
    >
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full overflow-visible transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:active:scale-95"
      >
        {/* Star / Crowned Figma Buddy Body */}
        <path
          d="M32 10 L37.8 20.5 L49.5 22.2 L41.6 31 L43.5 46 H20.5 L22.4 31 L14.5 22.2 L26.2 20.5 Z"
          fill={swapped ? '#FFF2EB' : '#FF5500'}
          stroke="#141414"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Happy Curved Eyes */}
        <path
          d="M25.5 31.5q2.4-3.2 4.8 0"
          stroke={swapped ? '#141414' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M33.7 31.5q2.4-3.2 4.8 0"
          stroke={swapped ? '#141414' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Rosy Cheeks */}
        <ellipse cx="24.5" cy="34.8" rx="2.2" ry="1.2" fill={swapped ? '#FB923C' : '#FED7AA'} />
        <ellipse cx="39.5" cy="34.8" rx="2.2" ry="1.2" fill={swapped ? '#FB923C' : '#FED7AA'} />

        {/* Little Paws Gripping the Ledge */}
        <g transform="rotate(-5 21 46)">
          <rect x="15.5" y="43" width="11" height="5.8" rx="2.9" fill="#FFFFFF" stroke="#141414" strokeWidth="1.8" />
        </g>
        <g transform="rotate(5 43 46)">
          <rect x="37.5" y="43" width="11" height="5.8" rx="2.9" fill="#FFFFFF" stroke="#141414" strokeWidth="1.8" />
        </g>
      </svg>
    </button>
  );
}

// 6. Inline Story Illustrations (akoder.xyz #about inline micro-illustrations in ghiffa.dev Figma style)
export function InlineWebIllustration() {
  return (
    <svg
      viewBox="0 0 52 36"
      aria-hidden="true"
      className="mx-1 inline-block h-6 w-9 align-[-0.35em] overflow-visible select-none"
      fill="none"
    >
      <ellipse cx="26" cy="32" rx="17" ry="2.2" fill="rgba(20,20,20,0.07)" />
      <g transform="rotate(-5 26 18)">
        <rect x="6" y="4" width="38" height="25" rx="4.5" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
        <path d="M6 11.5h38" stroke="#E4E4E7" strokeWidth="1.3" />
        <circle cx="11" cy="7.8" r="1.2" fill="#FF5500" />
        <circle cx="15" cy="7.8" r="1.2" fill="#F59E0B" />
        <circle cx="19" cy="7.8" r="1.2" fill="#10B981" />
        <rect x="10.5" y="15" width="10" height="9.5" rx="2" fill="#FFF2EB" stroke="#FF5500" strokeWidth="1.1" />
        <path d="M24 16.5h14M24 21h9" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <circle cx="42" cy="27" r="5.5" fill="#FF5500" />
      <path d="m39.5 27 1.8 1.9 3.4-3.7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InlineHardwareIllustration() {
  return (
    <svg
      viewBox="0 0 52 36"
      aria-hidden="true"
      className="mx-1 inline-block h-6 w-9 align-[-0.35em] overflow-visible select-none"
      fill="none"
    >
      <ellipse cx="26" cy="32" rx="16" ry="2.2" fill="rgba(20,20,20,0.07)" />
      <g transform="rotate(4 26 17)">
        <rect x="11" y="5" width="30" height="22" rx="4" fill="#18181B" stroke="#141414" strokeWidth="1.5" />
        {/* Chip Pins */}
        <path d="M17 2v3M26 2v3M35 2v3M17 27v3M26 27v3M35 27v3" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
        {/* Copper Traces & Core */}
        <rect x="19" y="10" width="14" height="12" rx="2.5" fill="#27272A" stroke="#FF5500" strokeWidth="1.2" />
        <circle cx="23.5" cy="16" r="1.3" fill="#10B981" />
        <circle cx="28.5" cy="16" r="1.3" fill="#FF5500" />
      </g>
    </svg>
  );
}

export function InlineShipIllustration() {
  return (
    <svg
      viewBox="0 0 52 36"
      aria-hidden="true"
      className="mx-1 inline-block h-6 w-9 align-[-0.35em] overflow-visible select-none"
      fill="none"
    >
      <path
        d="M4 26c9 9 21 1 10-2.5-5-1.6-6 6 3.5 5"
        stroke="#A1A1AA"
        strokeWidth="1.2"
        strokeDasharray="2 2.5"
        strokeLinecap="round"
      />
      <path d="m13 13 33-8-10.5 24-8-9.5Z" fill="#FFFFFF" stroke="#141414" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M13 13 46 5 27.5 19.5Z" fill="#FFF2EB" />
      <path d="m27.5 19.5-1.8 8.5 7-5.2" fill="#FFD9C2" stroke="#141414" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M27.5 19.5 46 5" stroke="#FF5500" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

// 7. 8-Point Retro Sparkle Star Sticker
export function SparkleStarSticker({ className = 'w-4 h-4 text-[#FF5500]', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 motion-safe:hover:rotate-90 motion-safe:hover:scale-125 ${className}`}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
      </svg>
    </span>
  );
}

// 8. Hardware IoT Chip Mascot Sticker
export function ChipMascotSticker({ className = 'w-6 h-6', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 motion-safe:hover:scale-110 motion-safe:hover:rotate-6 ${className}`}
      {...props}
    >
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="6" y="6" width="16" height="16" rx="3" fill="#18181B" stroke="#141414" strokeWidth="1.8" />
        <circle cx="9" cy="9" r="1.2" fill="#FF5500" />
        <circle cx="11.5" cy="14" r="1.2" fill="#22C55E" />
        <circle cx="16.5" cy="14" r="1.2" fill="#22C55E" />
        <path d="M12.5 17c.5.6 1.5.6 2 0" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
        <line x1="9" y1="2" x2="9" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="2" x2="14" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="19" y1="2" x2="19" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="9" y1="22" x2="9" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="22" x2="14" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="19" y1="22" x2="19" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
