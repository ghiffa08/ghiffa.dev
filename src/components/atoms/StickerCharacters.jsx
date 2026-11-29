import React from 'react';

/**
 * Modern Ultra-Clean Vector Stickers & Characters
 * Inspired by akoder.xyz / Figma stickers, crafted with high precision & micro-interactions.
 */

// 1. Peace Hand Sticker (✌️ next to profile name)
export function PeaceHandSticker({ className = 'w-5 h-5', ...props }) {
  return (
    <span
      className={`inline-flex items-center justify-center select-none transition-transform duration-200 ease-out cursor-pointer hover:scale-125 hover:rotate-12 active:scale-95 ${className}`}
      title="Peace! Let's connect"
      {...props}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xs"
      >
        {/* Soft Sticker Border / Die-cut outline */}
        <path
          d="M10 13V6a2 2 0 0 1 4 0v6M14 6.5a2 2 0 0 1 4 0v6M18 10a2 2 0 0 1 4 0v4M7 16a2 2 0 0 1 3-2v8M7 16c0 6 3 10 9 10s9-4 9-10v-3a2 2 0 0 0-2-2h-1"
          stroke="#141414"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 13V6a2 2 0 0 1 4 0v6M14 6.5a2 2 0 0 1 4 0v6M18 10a2 2 0 0 1 4 0v4M7 16a2 2 0 0 1 3-2v8M7 16c0 6 3 10 9 10s9-4 9-10v-3a2 2 0 0 0-2-2h-1"
          fill="#FFF4ED"
        />
        {/* Warm Orange Fingertips accent */}
        <circle cx="12" cy="6" r="1.5" fill="#FF5500" />
        <circle cx="16" cy="6.5" r="1.5" fill="#FF5500" />
      </svg>
    </span>
  );
}

// 2. Earth / Globe Sticker (Location pill)
export function EarthSticker({ className = 'w-4 h-4', ...props }) {
  return (
    <span
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 ease-out group-hover:rotate-180 group-hover:scale-110 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <circle cx="12" cy="12" r="9.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        {/* Continents in Emerald */}
        <path
          d="M7 10c1-1 3-0.5 4 1s1.5 2 2.5 1.5 2-2 2.5-1c.5 1-1 3-2 3.5s-2.5 1.5-3 3c-.3.8-1 1-1.5 0s0-2-1-2.5-2-.5-1.5-2.5-1-1.5-.5-3z"
          fill="#10B981"
          stroke="#059669"
          strokeWidth="0.8"
        />
        <path
          d="M17 6c-.5 1-1.5 1.5-2 1s-1-1.5 0-2 2 .5 2 1z"
          fill="#10B981"
        />
      </svg>
    </span>
  );
}

// 3. "BitBot" - Ultra Clean Friendly IoT Mascot Character
export function BitBotSticker({ className = 'w-10 h-10', ...props }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none transition-transform duration-300 ease-out hover:scale-110 hover:-rotate-3 cursor-pointer group ${className}`}
      title="BitBot: Bridging bits and atoms"
      {...props}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        {/* Antenna */}
        <line x1="24" y1="11" x2="24" y2="4" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="4" r="3" fill="#FF5500" stroke="#141414" strokeWidth="2" className="animate-pulse" />

        {/* Head Shell */}
        <rect
          x="8"
          y="11"
          width="32"
          height="24"
          rx="8"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.5"
        />

        {/* Visor Screen */}
        <rect
          x="13"
          y="16"
          width="22"
          height="12"
          rx="4"
          fill="#141414"
        />

        {/* Happy Smiling LED Eyes (^ ^) */}
        <path
          d="M17 23l2-3 2 3"
          stroke="#22C55E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:stroke-[#FF5500] transition-colors"
        />
        <path
          d="M27 23l2-3 2 3"
          stroke="#22C55E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:stroke-[#FF5500] transition-colors"
        />

        {/* Cheeks blush */}
        <circle cx="11" cy="27" r="1.5" fill="#FDA4AF" />
        <circle cx="37" cy="27" r="1.5" fill="#FDA4AF" />

        {/* Cute Ear Bolts */}
        <rect x="5" y="19" width="3" height="7" rx="1.5" fill="#FF5500" stroke="#141414" strokeWidth="1.5" />
        <rect x="40" y="19" width="3" height="7" rx="1.5" fill="#FF5500" stroke="#141414" strokeWidth="1.5" />

        {/* Body Base */}
        <path
          d="M17 35v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"
          fill="#FFF4ED"
          stroke="#141414"
          strokeWidth="2"
        />
        <circle cx="24" cy="38" r="1" fill="#FF5500" />
      </svg>
    </div>
  );
}

// 4. "Work Folder" Sticker (Folder with sticker stamp)
export function WorkFolderSticker({ className = 'w-7 h-7', year = '2026', ...props }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 select-none transition-transform duration-200 hover:-translate-y-0.5 hover:-rotate-3 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 shrink-0 drop-shadow-2xs"
      >
        <path
          d="M4 8a2 2 0 0 1 2-2h6l3 3h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z"
          fill="#FFF9F5"
          stroke="#141414"
          strokeWidth="2"
        />
        <path
          d="M4 14h24v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9z"
          fill="#FFE8D6"
          stroke="#141414"
          strokeWidth="2"
        />
        {/* File Peeking */}
        <rect x="8" y="9" width="10" height="5" rx="1" fill="#FFFFFF" stroke="#141414" strokeWidth="1.2" />
      </svg>

      {year && (
        <span
          className="relative px-2 py-0.5 font-mono text-[11px] font-bold text-[#141414] bg-[#FFF2EB] border border-[#FF5500]/40 rounded-md -rotate-2 shadow-2xs"
          style={{ clipPath: 'polygon(0% 4%, 96% 0%, 100% 96%, 4% 100%)' }}
        >
          {year}
        </span>
      )}
    </div>
  );
}

// 5. "Microchip Bug" / IoT Hardware Chip Character
export function ChipMascotSticker({ className = 'w-6 h-6', ...props }) {
  return (
    <span
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 hover:scale-115 hover:rotate-6 ${className}`}
      title="Hardware IoT Chip"
      {...props}
    >
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Chip Body */}
        <rect
          x="6"
          y="6"
          width="16"
          height="16"
          rx="3"
          fill="#18181B"
          stroke="#141414"
          strokeWidth="1.8"
        />
        {/* Gold Corner Notch */}
        <circle cx="9" cy="9" r="1.2" fill="#EAB308" />

        {/* Happy Eyes */}
        <circle cx="11.5" cy="14" r="1.2" fill="#22C55E" />
        <circle cx="16.5" cy="14" r="1.2" fill="#22C55E" />
        <path d="M12.5 17c.5.6 1.5.6 2 0" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />

        {/* Pins Top & Bottom */}
        <line x1="9" y1="2" x2="9" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="2" x2="14" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="19" y1="2" x2="19" y2="6" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="9" y1="22" x2="9" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="22" x2="14" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="19" y1="22" x2="19" y2="26" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />

        {/* Pins Left & Right */}
        <line x1="2" y1="9" x2="6" y2="9" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="2" y1="14" x2="6" y2="14" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="2" y1="19" x2="6" y2="19" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="22" y1="9" x2="26" y2="9" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="22" y1="14" x2="26" y2="14" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="22" y1="19" x2="26" y2="19" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

// 6. 8-Point Retro Sparkle Star Sticker
export function SparkleStarSticker({ className = 'w-4 h-4 text-[#FF5500]', ...props }) {
  return (
    <span
      className={`inline-flex items-center justify-center select-none transition-transform duration-300 hover:rotate-90 hover:scale-125 ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
      </svg>
    </span>
  );
}

// 7. Interactive Floating Figma Cursor Pill Badge
export function FloatingFigmaCursor({
  label = 'Haikal (You)',
  color = '#FF5500',
  className = ''
}) {
  return (
    <div className={`pointer-events-none select-none flex items-start gap-1 ${className}`}>
      {/* Figma Arrow Cursor */}
      <svg
        className="w-3.5 h-3.5 -mt-0.5 -ml-1 drop-shadow-sm shrink-0"
        style={{ color }}
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
      </svg>

      {/* Cursor Label Pill */}
      <span
        className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-[4px] text-white shadow-xs tracking-tight whitespace-nowrap flex items-center gap-1"
        style={{ backgroundColor: color }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
        <span>{label}</span>
      </span>
    </div>
  );
}
