import { useId } from 'react';

import { Sticker } from './Sticker';

export function PointerSticker(props) {
  return <Sticker name="cursor" {...props} />;
}

export function WebSticker(props) {
  return <Sticker name="globe" {...props} />;
}

export function WorkFolderSticker({
  className = '',
  label = '2025 — 2026',
  isOpen = true
}) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <Sticker
        name="build"
        className={`w-9 h-9 shrink-0 ${isOpen ? '-rotate-6' : 'opacity-80'}`}
      />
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

function LedgeMascot({ robot = false, swapped = false, onClick }) {
  const gloss = useId();
  const happy = robot ? swapped : !swapped;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={robot ? 'Toggle BitBot hardware mascot expression' : 'Toggle Spark mascot expression'}
      aria-pressed={swapped}
      className="group relative w-13 h-12 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
    >
      <svg
        viewBox="0 0 24 22"
        aria-hidden="true"
        className="vinyl-sticker w-full h-full overflow-visible motion-safe:active:scale-95"
      >
        <defs>
          <linearGradient id={gloss} x1="0" y1="0" x2="0.4" y2="1">
            <stop stopColor="white" stopOpacity=".55" />
            <stop offset=".46" stopColor="white" stopOpacity=".21" />
            <stop offset=".47" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="#241239" stopOpacity=".12" />
          </linearGradient>
        </defs>
        {robot ? (
          <>
            <path fill="#222340" stroke="white" strokeWidth="1.6" paintOrder="stroke"
              d="M11 3h2v3h6v4h2v5h-2v4H5v-4H3v-5h2V6h6Z" />
            <path fill={swapped ? '#26dba2' : '#ff5900'} d="M10 2h4v3h-4ZM3 10h2v5H3zm16 0h2v5h-2Z" />
          </>
        ) : (
          <path fill={swapped ? '#ffc21a' : '#ff5900'} stroke="white" strokeWidth="1.6" paintOrder="stroke"
            d="M11 3h2v2h2v3h6v3h-2v2h-2v3h1v3H6v-3h1v-3H5v-2H3V8h6V5h2Z" />
        )}
        <path
          fill={robot ? '#50efbb' : '#25160f'}
          d={happy
            ? 'M7 12h1v-1h2v1h1v2h-1v-1H8v1H7zm6 0h1v-1h2v1h1v2h-1v-1h-2v1h-1Z'
            : 'M8 11h2v2H8zm6 0h2v2h-2Z'}
        />
        <path fill={`url(#${gloss})`} d={robot
          ? 'M5 6h14v13H5Z'
          : 'M11 3h2v2h2v3h6v3h-2v2h-2v3h1v3H6v-3h1v-3H5v-2H3V8h6V5h2Z'} />
        <path fill="#ffeddc" d="M6 17h4v3H6zm8 0h4v3h-4Z" />
      </svg>
    </button>
  );
}

export function LedgeBitBotMascot(props) {
  return <LedgeMascot robot {...props} />;
}

export function LedgeSparkMascot(props) {
  return <LedgeMascot {...props} />;
}
