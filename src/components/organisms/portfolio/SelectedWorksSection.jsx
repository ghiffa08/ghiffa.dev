import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { slugify } from '../../../utils/slugify';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { getOptimizedImageUrl } from '../../../utils/cloudinary';
import { CertPaper } from './CertPaper';
import { GlossyBrochure } from './GlossyBrochure';

/* ─── HD Glossy Clearcoat Die-Cut Vinyl Stickers (Lanyard Finish) ────────── */

// Coral-Red Cat Die-Cut Glossy Clearcoat Sticker (Front-Right of Left Folder)
function CoralCatPocketSticker({ className = '' }) {
  return (
    <div
      className={`filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.24)] drop-shadow-[0_10px_18px_rgba(225,29,72,0.28)] select-none pointer-events-none ${className}`}
    >
      <svg width="100%" height="100%" viewBox="0 0 112 108" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="catBodyGrad" cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FF8A95" />
            <stop offset="48%" stopColor="#F45B69" />
            <stop offset="100%" stopColor="#C82A3C" />
          </radialGradient>
          <linearGradient id="catClearcoat" x1="16" y1="10" x2="94" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0.72" />
            <stop offset="28%" stopColor="white" stopOpacity="0.24" />
            <stop offset="44%" stopColor="white" stopOpacity="0" />
            <stop offset="82%" stopColor="#881337" stopOpacity="0.06" />
            <stop offset="100%" stopColor="white" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="catDomeShine" x1="56" y1="14" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0.62" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <clipPath id="catHeadClip">
            <path d="M29 47 L34 17 L50 36 C54 35 58 35 62 36 L78 17 L83 47 C90 55 90 69 81 78 C71 87 41 87 31 78 C22 69 22 55 29 47 Z" />
          </clipPath>
        </defs>

        {/* 3D Vinyl Thickness Rim */}
        <g transform="translate(0, 2.5)">
          <path
            d="M28 46 L33 14 L50 34 C54 33 58 33 62 34 L79 14 L84 46 C92 55 92 70 83 80 C72 90 40 90 29 80 C20 70 20 55 28 46 Z"
            fill="#CBD5E1"
            stroke="#CBD5E1"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <g stroke="#CBD5E1" strokeWidth="9" strokeLinecap="round">
            <line x1="25" y1="62" x2="10" y2="57" />
            <line x1="24" y1="68" x2="9" y2="68" />
            <line x1="26" y1="74" x2="12" y2="78" />
            <line x1="85" y1="62" x2="100" y2="57" />
            <line x1="86" y1="68" x2="101" y2="68" />
            <line x1="84" y1="74" x2="98" y2="78" />
          </g>
        </g>

        {/* Crisp White Die-Cut PVC Vinyl Outline */}
        <path
          d="M28 46 L33 14 L50 34 C54 33 58 33 62 34 L79 14 L84 46 C92 55 92 70 83 80 C72 90 40 90 29 80 C20 70 20 55 28 46 Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="11.5"
          strokeLinejoin="round"
        />
        {/* Whiskers White Backing */}
        <g stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round">
          <line x1="25" y1="62" x2="10" y2="57" />
          <line x1="24" y1="68" x2="9" y2="68" />
          <line x1="26" y1="74" x2="12" y2="78" />
          <line x1="85" y1="62" x2="100" y2="57" />
          <line x1="86" y1="68" x2="101" y2="68" />
          <line x1="84" y1="74" x2="98" y2="78" />
        </g>

        {/* Volumetric Coral-Red Cat Head */}
        <path
          d="M29 47 L34 17 L50 36 C54 35 58 35 62 36 L78 17 L83 47 C90 55 90 69 81 78 C71 87 41 87 31 78 C22 69 22 55 29 47 Z"
          fill="url(#catBodyGrad)"
        />

        {/* Soft Inner Ear Highlights */}
        <path d="M35 24 L45 36 L34 42 Z" fill="#FFB3BC" opacity="0.55" />
        <path d="M77 24 L67 36 L78 42 Z" fill="#FFB3BC" opacity="0.45" />

        {/* Cute Glossy Eyes with Specular Catchlights */}
        <circle cx="43" cy="61" r="6.2" fill="white" />
        <circle cx="68" cy="61" r="6.2" fill="white" />
        <circle cx="41.5" cy="61" r="3.2" fill="#3B0A10" />
        <circle cx="66.5" cy="61" r="3.2" fill="#3B0A10" />
        <circle cx="40.3" cy="59.6" r="1.2" fill="white" />
        <circle cx="65.3" cy="59.6" r="1.2" fill="white" />

        {/* Glossy Pink Nose */}
        <ellipse cx="55.5" cy="67.5" rx="2.7" ry="1.9" fill="#FFC2CA" />
        <ellipse cx="54.8" cy="66.8" rx="1" ry="0.6" fill="white" opacity="0.85" />

        {/* Coral Whiskers */}
        <g stroke="#E13F50" strokeWidth="2.6" strokeLinecap="round">
          <line x1="26" y1="62" x2="12" y2="58" />
          <line x1="25" y1="68" x2="11" y2="68" />
          <line x1="27" y1="74" x2="14" y2="77" />
          <line x1="84" y1="62" x2="98" y2="58" />
          <line x1="85" y1="68" x2="99" y2="68" />
          <line x1="83" y1="74" x2="96" y2="77" />
        </g>

        {/* HD Clearcoat Epoxy Dome & Diagonal Gloss Sheen */}
        <g clipPath="url(#catHeadClip)" pointerEvents="none">
          <rect x="20" y="14" width="72" height="76" fill="url(#catClearcoat)" />
          <ellipse cx="52" cy="36" rx="28" ry="16" fill="url(#catDomeShine)" />
          <path d="M18 14 L52 14 L28 90 L14 90 Z" fill="white" opacity="0.22" />
          <path d="M58 14 L66 14 L42 90 L34 90 Z" fill="white" opacity="0.14" />
        </g>
        {/* Crisp Specular Rim Bevel */}
        <path
          d="M29 47 L34 17 L50 36 C54 35 58 35 62 36 L78 17 L83 47 C90 55 90 69 81 78 C71 87 41 87 31 78 C22 69 22 55 29 47 Z"
          stroke="white"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    </div>
  );
}

// Perforated Scenic Postage Stamp Glossy Laminated Sticker (Front-Right of Right Folder)
function PostageStampSticker({ className = '' }) {
  return (
    <div
      className={`filter drop-shadow-[0_2px_3px_rgba(0,0,0,0.26)] drop-shadow-[0_12px_22px_rgba(0,0,0,0.18)] select-none pointer-events-none ${className}`}
    >
      <svg width="100%" height="100%" viewBox="0 0 98 118" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="stampBorderGrad" x1="6" y1="6" x2="90" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7582" />
            <stop offset="50%" stopColor="#F45B69" />
            <stop offset="100%" stopColor="#C92A3E" />
          </linearGradient>
          <linearGradient id="stampSky" x1="48" y1="12" x2="48" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38A3F1" />
            <stop offset="55%" stopColor="#8BD3FA" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="stampClearcoat" x1="8" y1="8" x2="88" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0.62" />
            <stop offset="30%" stopColor="white" stopOpacity="0.18" />
            <stop offset="46%" stopColor="white" stopOpacity="0" />
            <stop offset="85%" stopColor="black" stopOpacity="0.06" />
            <stop offset="100%" stopColor="white" stopOpacity="0.2" />
          </linearGradient>
          <clipPath id="stampInnerClip">
            <rect x="11" y="11" width="74" height="94" rx="2.5" />
          </clipPath>
          <clipPath id="stampOuterClip">
            <rect x="5" y="5" width="86" height="106" rx="3.5" />
          </clipPath>
        </defs>

        {/* 3D Thick Vinyl Backing Rim */}
        <rect x="5" y="7.5" width="86" height="106" rx="3.5" fill="#CBD5E1" stroke="#CBD5E1" strokeWidth="3.5" strokeDasharray="4 4" />

        {/* Outer Glossy Coral-Red Serrated Stamp Base */}
        <rect
          x="5"
          y="5"
          width="86"
          height="106"
          rx="3.5"
          fill="url(#stampBorderGrad)"
          stroke="#FFFFFF"
          strokeWidth="3.8"
          strokeDasharray="4 4"
        />
        {/* Inner White Frame */}
        <rect x="8.5" y="8.5" width="79" height="99" rx="2.5" fill="#FFFFFF" />
        {/* Inner Red Hairline Frame */}
        <rect x="10.5" y="10.5" width="75" height="95" rx="2" stroke="#E13F50" strokeWidth="1.5" fill="url(#stampSky)" />

        <g clipPath="url(#stampInnerClip)">
          {/* Fluffy White Clouds */}
          <path
            d="M10 42 Q22 36 32 41 Q42 35 54 42 L54 50 L10 50 Z"
            fill="white"
            opacity="0.92"
          />
          <ellipse cx="28" cy="28" rx="16" ry="4.5" fill="white" opacity="0.82" />

          {/* Distant Blue Mountains & Lake */}
          <path d="M10 78 L34 62 L58 76 L86 64 L86 106 L10 106 Z" fill="#2563EB" opacity="0.58" />
          <rect x="10" y="80" width="76" height="26" fill="#1D4ED8" opacity="0.48" />

          {/* Multi-Tiered Pagoda / Temple on Right */}
          <g transform="translate(46, 22)">
            <line x1="22" y1="0" x2="22" y2="14" stroke="#991B1B" strokeWidth="2.5" />
            <path d="M8 16 Q22 10 36 16 L32 21 L12 21 Z" fill="#1E293B" />
            <rect x="14" y="21" width="16" height="6" fill="#EF4444" />
            <path d="M5 29 Q22 23 39 29 L34 35 L10 35 Z" fill="#1E293B" />
            <rect x="12" y="35" width="20" height="7" fill="#DC2626" />
            <path d="M2 44 Q22 37 42 44 L36 50 L8 50 Z" fill="#1E293B" />
            <rect x="10" y="50" width="24" height="8" fill="#DC2626" />
            <path d="M0 60 Q22 52 44 60 L38 67 L6 67 Z" fill="#1E293B" />
            <rect x="8" y="67" width="28" height="12" fill="#B91C1C" />
          </g>

          {/* Pink Cherry Blossom Foreground */}
          <circle cx="22" cy="96" r="10" fill="#F472B6" />
          <circle cx="34" cy="99" r="9" fill="#FB7185" />
          <circle cx="15" cy="88" r="7" fill="#FCE7F3" />
          <circle cx="27" cy="91" r="6" fill="#F9A8D4" />
        </g>

        {/* HD Clearcoat Vinyl Lamination Glare & Dual Diagonal Reflection Streaks */}
        <g clipPath="url(#stampOuterClip)" pointerEvents="none">
          <rect x="5" y="5" width="86" height="106" fill="url(#stampClearcoat)" />
          <path d="M2 5 L48 5 L16 111 L2 111 Z" fill="white" opacity="0.24" />
          <path d="M56 5 L65 5 L33 111 L24 111 Z" fill="white" opacity="0.16" />
        </g>
        <rect x="10.5" y="10.5" width="75" height="95" rx="2" stroke="white" strokeOpacity="0.45" strokeWidth="1" fill="none" />
      </svg>
    </div>
  );
}

// Mini HD Glossy Flame Emoji (Borderless 3D Clearcoat)
function MiniFlameIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="miniFlameOuter" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFB84D" />
          <stop offset="45%" stopColor="#FF6200" />
          <stop offset="100%" stopColor="#C81E1E" />
        </radialGradient>
        <radialGradient id="miniFlameInner" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="55%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#F59F00" />
        </radialGradient>
        <linearGradient id="miniFlameShine" x1="16" y1="10" x2="40" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.65" />
          <stop offset="55%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 5 C32 5 50 21 50 37 C50 50 40 59 29 59 C17 59 11 49 11 38 C11 26 21 17 24 9 C24 9 30 15 30 22 C30 14 32 5 32 5 Z"
        fill="url(#miniFlameOuter)"
      />
      <path
        d="M30 27 C30 27 40 35 40 44 C40 51 35 55 29 55 C23 55 19 50 19 44 C19 37 26 33 30 27 Z"
        fill="url(#miniFlameInner)"
      />
      <path
        d="M32 7 C32 7 44 19 46 31 C40 24 31 23 24 32 C17 40 16 48 16 48 C13 44 13 36 16 28 C19 20 24 14 25 11 C25 11 30 17 30 22 C30 15 32 7 32 7 Z"
        fill="url(#miniFlameShine)"
      />
      <ellipse cx="25" cy="34" rx="2.6" ry="5.5" transform="rotate(-14 25 34)" fill="white" opacity="0.55" />
    </svg>
  );
}

// Mini HD Glossy Purple Star Emoji (Borderless 3D Clearcoat)
function MiniStarIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="miniStarGrad" cx="34%" cy="24%" r="75%">
          <stop offset="0%" stopColor="#C7D2FE" />
          <stop offset="42%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3730A3" />
        </radialGradient>
        <linearGradient id="miniStarShine" x1="32" y1="6" x2="32" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.65" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 5 L40 22 L59 25 L45 38 L48 57 L32 47 L16 57 L19 38 L5 25 L24 22 Z"
        fill="url(#miniStarGrad)"
      />
      <path
        d="M32 6 L39 22 L56 25 L43 32 C37 29 27 29 21 32 L8 25 L25 22 Z"
        fill="url(#miniStarShine)"
      />
      <circle cx="26.5" cy="33" r="2.7" fill="#1E1B4B" />
      <circle cx="37.5" cy="33" r="2.7" fill="#1E1B4B" />
      <circle cx="25.6" cy="32" r="1" fill="white" />
      <circle cx="36.6" cy="32" r="1" fill="white" />
    </svg>
  );
}

// Mini HD Glossy Berries Emoji (Borderless 3D Clearcoat)
function MiniBerriesIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="berryBlue" cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#C7D2FE" />
          <stop offset="45%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#312E81" />
        </radialGradient>
        <radialGradient id="berryRed" cx="32%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#FECDD3" />
          <stop offset="45%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </radialGradient>
        <linearGradient id="berryLeaf" x1="24" y1="14" x2="42" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <ellipse cx="34" cy="18" rx="9" ry="4.8" transform="rotate(-20 34 18)" fill="url(#berryLeaf)" />
      <ellipse cx="31" cy="16.8" rx="4.5" ry="1.6" transform="rotate(-20 31 16.8)" fill="white" opacity="0.45" />
      <circle cx="24" cy="38" r="15.5" fill="url(#berryBlue)" />
      <circle cx="43" cy="40" r="12.5" fill="url(#berryRed)" />
      <ellipse cx="18.5" cy="31" rx="4.8" ry="2.6" transform="rotate(-32 18.5 31)" fill="white" opacity="0.72" />
      <ellipse cx="38.5" cy="34" rx="3.8" ry="2" transform="rotate(-32 38.5 34)" fill="white" opacity="0.72" />
    </svg>
  );
}

// Mini HD Glossy Purple Cat Emoji (Borderless 3D Clearcoat)
function MiniPurpleCatIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="miniCatGrad" cx="34%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#C7D2FE" />
          <stop offset="45%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#312E81" />
        </radialGradient>
        <linearGradient id="miniCatShine" x1="32" y1="10" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M12 26 L17 8 L29 18 C31 17 33 17 35 18 L47 8 L52 26 C57 34 57 45 50 52 C41 59 23 59 14 52 C7 45 7 34 12 26 Z"
        fill="url(#miniCatGrad)"
      />
      <ellipse cx="32" cy="24" rx="16" ry="7.5" fill="url(#miniCatShine)" />
      <circle cx="24" cy="36" r="3.4" fill="white" />
      <circle cx="40" cy="36" r="3.4" fill="white" />
      <circle cx="23.5" cy="36" r="1.8" fill="#1E1B4B" />
      <circle cx="39.5" cy="36" r="1.8" fill="#1E1B4B" />
      <circle cx="22.8" cy="35.1" r="0.7" fill="white" />
      <circle cx="38.8" cy="35.1" r="0.7" fill="white" />
    </svg>
  );
}

// Mini HD Glossy Globe Emoji (Borderless 3D Clearcoat)
function MiniGlobeIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="miniGlobeGrad" cx="32%" cy="24%" r="74%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="48%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
        <linearGradient id="miniGlobeShine" x1="32" y1="8" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.68" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="24" fill="url(#miniGlobeGrad)" />
      <ellipse cx="32" cy="32" rx="11.5" ry="23" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
      <line x1="9" y1="32" x2="55" y2="32" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
      <line x1="12" y1="21" x2="52" y2="21" stroke="white" strokeOpacity="0.35" strokeWidth="1.6" />
      <line x1="12" y1="43" x2="52" y2="43" stroke="white" strokeOpacity="0.35" strokeWidth="1.6" />
      <ellipse cx="30" cy="18" rx="14" ry="8" fill="url(#miniGlobeShine)" />
      <circle cx="26" cy="31" r="3.4" fill="white" />
      <circle cx="38" cy="31" r="3.4" fill="white" />
      <circle cx="26.5" cy="31" r="1.7" fill="#1E3A8A" />
      <circle cx="38.5" cy="31" r="1.7" fill="#1E3A8A" />
      <circle cx="25.8" cy="30.2" r="0.7" fill="white" />
      <circle cx="37.8" cy="30.2" r="0.7" fill="white" />
    </svg>
  );
}

/* ─── Main Unified Folder Showcase Component ─────────────────────────────── */

export const SelectedWorksSection = React.memo(function SelectedWorksSection({
  projectsList = [],
  bentoCertificates = [],
  onSelectCert,
  _isBannerDark,
  sectionData
}) {
  const navigate = useNavigate();
  const [showCertsDrawer, setShowCertsDrawer] = useState(false);

  const rawTitle = sectionData?.title;
  const headingText =
    rawTitle && rawTitle.toLowerCase() !== 'selected works'
      ? rawTitle
      : "Things I've built & earned.";

  // Top 3 projects for Left Folder ("Selected works")
  const topProjects = projectsList.slice(0, 3);

  // Top 3 certificates for Right Folder ("Certifications & HAKI")
  const topCerts = bentoCertificates.slice(0, 3);

  const getProjImg = (proj) => {
    if (!proj) return null;
    const raw =
      proj.thumbnail_url ||
      proj.thumbnail ||
      proj.image_url ||
      (Array.isArray(proj.image_urls) && proj.image_urls.length > 0 ? proj.image_urls[0] : null);
    return getOptimizedImageUrl(raw, { width: 500 });
  };

  return (
    <section
      id="works"
      className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 max-w-[1280px] mx-auto overflow-visible transition-colors duration-700 ease-in-out"
    >
      {/* Anchor targets so both #works and #certifications navbar links scroll here */}
      <div id="work" className="absolute -top-24" />
      <div id="certifications" className="absolute -top-24" />

      {/* Centered Section Title */}
      <ScrollReveal delay={0.05} y={20}>
        <div className="text-center mb-14 sm:mb-20">
          <h2
            data-builder-field="title"
            data-builder-label="Showcase Section Title"
            className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#141414]"
          >
            {headingText}
          </h2>
        </div>
      </ScrollReveal>

      {/* ─── Two Side-by-Side Interactive Folder Pockets ───────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 sm:gap-12 lg:gap-16 max-w-[1020px] mx-auto items-end">
        {/* =====================================================================
            FOLDER 1 (LEFT): SELECTED WORKS (Browser Cards Fanned Out)
           ===================================================================== */}
        <ScrollReveal delay={0.1} y={28}>
          <div
            onClick={() => navigate('/works')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigate('/works');
            }}
            className="group relative flex flex-col items-center cursor-pointer select-none focus:outline-none"
          >
            {/* Folder Container */}
            <div className="relative w-full max-w-[440px] pt-16 sm:pt-20">
              {/* Back Folder Flap / Wall */}
              <div
                className="absolute inset-x-2 top-8 sm:top-10 h-[220px] sm:h-[250px] rounded-[28px] transition-transform duration-500 group-hover:scale-[1.01]"
                style={{
                  background: 'linear-gradient(180deg, #E8EAEE 0%, #DCDFE5 100%)',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.05)'
                }}
              />

              {/* 3 Fanned-Out Portrait Glossy Brochures Sticking Out of Pocket */}
              <div className="relative h-[135px] sm:h-[155px] w-full flex items-end justify-center z-10 pointer-events-auto">
                {/* 3 portrait glossy brochures tucked in the pocket */}
                {[0, 1, 2].map((i) => {
                  const proj = topProjects[i];
                  const slug = proj ? proj.slug || slugify(proj.title) : null;
                  const pos = [
                    'left-2 sm:left-4 bottom-[-58px] origin-bottom-left -rotate-[7deg] group-hover:-rotate-[12deg] group-hover:-translate-x-3 group-hover:-translate-y-6 z-10',
                    'left-1/2 -ml-[76px] sm:-ml-[84px] bottom-[-44px] origin-bottom rotate-[1deg] group-hover:rotate-0 group-hover:-translate-y-10 z-20',
                    'right-2 sm:right-4 bottom-[-60px] origin-bottom-right rotate-[7deg] group-hover:rotate-[12deg] group-hover:translate-x-3 group-hover:-translate-y-6 z-30'
                  ][i];
                  return (
                    <div
                      key={proj?.id || i}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (slug) navigate(`/project/${slug}`);
                        else navigate('/works');
                      }}
                      className={`absolute w-[152px] sm:w-[168px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!scale-105 ${pos}`}
                    >
                      <GlossyBrochure
                        project={proj}
                        image={getProjImg(proj)}
                        accent={['#FF5500', '#1D3B8B', '#0F766E'][i]}

                        className="w-full"
                      />
                    </div>
                  );
                })}
              </div>

              {/* ─── Front Tactile Cardstock Pocket Flap ─── */}
              <div
                className="relative z-40 w-full h-[195px] sm:h-[220px] rounded-[26px] border border-black/[0.07] border-t-[2px] border-t-white overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_-6px_20px_rgba(0,0,0,0.05),0_28px_50px_-12px_rgba(0,0,0,0.16)]"
                style={{
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 45%, #EBEEF3 100%)',
                  boxShadow:
                    '0 -4px 12px rgba(0,0,0,0.03), 0 20px 38px -12px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.04)'
                }}
              >
                {/* Subtle Paper Grain Texture */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-multiply"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='pNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23pNoise)'/%3E%3C/svg%3E")`
                  }}
                />

                {/* Top-Right Coral Cat Die-Cut Sticker (Exact Match to Reference) */}
                <div className="absolute top-3.5 right-6 sm:right-8 w-16 h-16 sm:w-20 sm:h-20 rotate-[10deg] transition-transform duration-500 group-hover:rotate-[16deg] group-hover:scale-105">
                  <CoralCatPocketSticker className="w-full h-full" />
                </div>

                {/* Bottom-Left 3 Standalone HD Glossy Mini Emojis + Count */}
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <MiniBerriesIcon className="w-7 h-7 sm:w-8 sm:h-8 -rotate-6 drop-shadow-[0_4px_6px_rgba(79,70,229,0.22)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-12" />
                    <MiniStarIcon className="w-7 h-7 sm:w-8 sm:h-8 rotate-3 drop-shadow-[0_4px_6px_rgba(99,102,241,0.24)] transition-transform duration-300 delay-75 group-hover:-translate-y-1 group-hover:rotate-12" />
                    <MiniFlameIcon className="w-7 h-7 sm:w-8 sm:h-8 -rotate-3 drop-shadow-[0_4px_6px_rgba(234,88,12,0.26)] transition-transform duration-300 delay-150 group-hover:-translate-y-0.5 group-hover:scale-105" />
                  </div>
                  <span className="text-[11px] font-mono font-medium text-gray-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex items-center gap-1">
                    Explore {projectsList.length} works <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5500]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Folder Label Below */}
            <h3 className="mt-6 text-xl sm:text-[22px] font-medium tracking-tight text-[#4B5563] group-hover:text-[#141414] transition-colors">
              Selected works
            </h3>
          </div>
        </ScrollReveal>

        {/* =====================================================================
            FOLDER 2 (RIGHT): CERTIFICATIONS & HAKI (Credential Cards Fanned Out)
           ===================================================================== */}
        <ScrollReveal delay={0.18} y={28}>
          <div
            onClick={() => setShowCertsDrawer(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setShowCertsDrawer(true);
            }}
            className="group relative flex flex-col items-center cursor-pointer select-none focus:outline-none"
          >
            {/* Folder Container */}
            <div className="relative w-full max-w-[440px] pt-16 sm:pt-20">
              {/* Back Folder Flap / Wall */}
              <div
                className="absolute inset-x-2 top-8 sm:top-10 h-[220px] sm:h-[250px] rounded-[28px] transition-transform duration-500 group-hover:scale-[1.01]"
                style={{
                  background: 'linear-gradient(180deg, #E8EAEE 0%, #DCDFE5 100%)',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.05)'
                }}
              />

              {/* 3 Fanned-Out Mobile / Credential Cards Sticking Out of Pocket */}
              <div className="relative h-[135px] sm:h-[155px] w-full flex items-end justify-center z-10 pointer-events-auto">
                {/* 3 real certificate sheets — original shape, no frame, real paper texture */}
                {[0, 1, 2].map((i) => {
                  const cert = topCerts[i];
                  const pos = [
                    'left-1 sm:left-3 bottom-[-46px] origin-bottom-left -rotate-[8deg] group-hover:-rotate-[13deg] group-hover:-translate-x-3 group-hover:-translate-y-6 z-10',
                    'left-1/2 -ml-[86px] sm:-ml-[96px] bottom-[-34px] origin-bottom rotate-[1deg] group-hover:rotate-0 group-hover:-translate-y-10 z-20',
                    'right-1 sm:right-3 bottom-[-48px] origin-bottom-right rotate-[8deg] group-hover:rotate-[13deg] group-hover:translate-x-3 group-hover:-translate-y-6 z-30'
                  ][i];
                  return (
                    <div
                      key={cert?.id || i}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectCert && cert?.image) onSelectCert(cert);
                        else setShowCertsDrawer(true);
                      }}
                      className={`absolute w-[172px] sm:w-[192px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!scale-105 ${pos}`}
                    >
                      <CertPaper
                        src={cert?.image ? getOptimizedImageUrl(cert.image, { width: 480 }) : null}
                        alt={cert?.title || 'Certificate'}
                        className="w-full max-h-[205px] sm:max-h-[230px]"
                      />
                    </div>
                  );
                })}
              </div>

              {/* ─── Front Tactile Cardstock Pocket Flap ─── */}
              <div
                className="relative z-40 w-full h-[195px] sm:h-[220px] rounded-[26px] border border-black/[0.07] border-t-[2px] border-t-white overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_-6px_20px_rgba(0,0,0,0.05),0_28px_50px_-12px_rgba(0,0,0,0.16)]"
                style={{
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 45%, #EBEEF3 100%)',
                  boxShadow:
                    '0 -4px 12px rgba(0,0,0,0.03), 0 20px 38px -12px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.04)'
                }}
              >
                {/* Subtle Paper Grain Texture */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-multiply"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='pNoise2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23pNoise2)'/%3E%3C/svg%3E")`
                  }}
                />

                {/* Top-Right Perforated Postage Stamp Sticker (Exact Match to Reference) */}
                <div className="absolute top-3 right-6 sm:right-8 w-16 h-20 sm:w-[74px] sm:h-[90px] rotate-[1deg] transition-transform duration-500 group-hover:rotate-[6deg] group-hover:scale-105">
                  <PostageStampSticker className="w-full h-full" />
                </div>

                {/* Bottom-Left 3 Standalone HD Glossy Mini Emojis + Count */}
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <MiniPurpleCatIcon className="w-7 h-7 sm:w-8 sm:h-8 -rotate-6 drop-shadow-[0_4px_6px_rgba(79,70,229,0.24)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-12" />
                    <MiniGlobeIcon className="w-7 h-7 sm:w-8 sm:h-8 rotate-3 drop-shadow-[0_4px_6px_rgba(37,99,235,0.24)] transition-transform duration-300 delay-75 group-hover:-translate-y-1 group-hover:rotate-12" />
                    <MiniFlameIcon className="w-7 h-7 sm:w-8 sm:h-8 -rotate-3 drop-shadow-[0_4px_6px_rgba(234,88,12,0.26)] transition-transform duration-300 delay-150 group-hover:-translate-y-0.5 group-hover:scale-105" />
                  </div>
                  <span className="text-[11px] font-mono font-medium text-gray-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex items-center gap-1">
                    View {bentoCertificates.length} credentials <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5500]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Folder Label Below */}
            <h3 className="mt-6 text-xl sm:text-[22px] font-medium tracking-tight text-[#4B5563] group-hover:text-[#141414] transition-colors">
              Certifications &amp; HAKI
            </h3>
          </div>
        </ScrollReveal>
      </div>

      {/* ─── Ultra-clean Certifications & HAKI Gallery (When Right Folder Clicked) ─── */}
      {showCertsDrawer && (
        <div
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md animate-fadeIn overflow-y-auto overscroll-contain"
          onClick={() => setShowCertsDrawer(false)}
        >
          <button
            type="button"
            onClick={() => setShowCertsDrawer(false)}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close certifications gallery"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Masonry: every certificate keeps its natural portrait/landscape shape */}
          <div className="max-w-[1180px] mx-auto px-5 sm:px-10 pt-20 pb-16 columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-8">
            {bentoCertificates.map((cert, idx) => (
              <button
                type="button"
                key={cert.id || idx}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectCert) onSelectCert(cert);
                }}
                aria-label={cert.title}
                className="block w-full mb-6 sm:mb-8 break-inside-avoid cursor-zoom-in transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.015] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                <CertPaper
                  src={getOptimizedImageUrl(cert.image, { width: 800 })}
                  alt={cert.title}
                  className="w-full"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
});
