import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { StackSticker } from '../../atoms/StackSticker';

export const PortfolioFooter = React.memo(function PortfolioFooter({ emailAddress, onOpenContact, sectionData }) {
  const email = emailAddress || sectionData?.content?.email || 'hello@ghiffa.dev';
  const currentYear = new Date().getFullYear();

  const footerTitle = sectionData?.title || 'ghiffa.dev';
  const taglineLine1 = sectionData?.content?.tagline_1 || 'I connect devices';
  const taglineLine2 = sectionData?.content?.tagline_2 || 'to the web.';
  const rawCopyright = sectionData?.content?.copyright || 'Haikal Jibran';

  const cleanCopyright = rawCopyright
    .replace(/^©\s*/i, '')
    .replace(/\s*all rights reserved\.?/gi, '')
    .replace(/\.+$/, '')
    .trim() || 'Haikal Jibran';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Selected Works', href: '/works' },
    { label: 'Articles', href: '/articles' },
    { label: 'Certifications', href: '/#certifications' },
  ];

  const serviceLinks = [
    { label: 'Fullstack Web', href: '/#services' },
    { label: 'Mobile Apps', href: '/#services' },
    { label: 'IoT & Hardware', href: '/#hardware' },
    { label: 'UI/UX Architecture', href: '/#services' },
  ];

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/ghiffa08', external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/haikal-jibran-al-ghiffarry', external: true },
    { label: 'Instagram', href: 'https://www.instagram.com/haikaljibraan', external: true },
    { label: 'Email', href: `mailto:${email}`, external: false },
  ];

  return (
    <footer
      className="cv-section relative text-[#141414] overflow-hidden transition-colors"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF9F5 15%, #FFF0E5 30%, #FFDECC 45%, #FFC2A0 60%, #FFA16F 75%, #FF7530 88%, #FF5500 100%)'
      }}
    >
      {/* Subtle Fine Grain Noise Texture Overlay (Desktop only to avoid mobile SVG feTurbulence + mix-blend tile stalls) */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Soft Bottom Radial Glow (Desktop only; linear-gradient already renders warm orange on mobile) */}
      <div
        className="hidden md:block absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[320px] pointer-events-none opacity-40 blur-2xl"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, #FF5500 0%, #FF8F50 40%, transparent 75%)'
        }}
      />

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(var(--rot, 0deg)); }
          50% { transform: translateY(-6px) rotate(calc(var(--rot, 0deg) + 2deg)); }
        }
        @keyframes floatAlt {
          0%, 100% { transform: translateY(0px) rotate(var(--rot, 0deg)); }
          50% { transform: translateY(-7px) rotate(calc(var(--rot, 0deg) - 2deg)); }
        }
        .animate-float-slow,
        .animate-float-alt {
          transform: rotate(var(--rot, 0deg));
        }
        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          .animate-float-slow {
            animation: floatSlow 4s ease-in-out infinite;
          }
          .animate-float-alt {
            animation: floatAlt 4.5s ease-in-out infinite;
          }
        }
      `}</style>

      {/* Top Section: Tagline + 4 Navigation Columns */}
      <div className="site-shell pt-16 sm:pt-24 pb-8 sm:pb-12">
        <ScrollReveal delay={0.05} y={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Big Punchy Tagline + Copyright Subtext */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141414] leading-[1.18] select-none">
                  <span className="block">{taglineLine1}</span>
                  <span className="block">{taglineLine2}</span>
                </h2>

                <div
                  data-builder-field="copyright"
                  data-builder-label="Copyright Notice"
                  className="mt-6 sm:mt-8 space-y-1 text-xs text-[#52525B] font-normal leading-relaxed"
                >
                  <p>&copy; {currentYear} {footerTitle}. All rights reserved.</p>
                  <p>
                    Made with care by{' '}
                    <span className="font-medium text-[#18181B]">{cleanCopyright}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: 4 Clean Columns matching reference (PRODUCT, EXPERTISE, CONNECT, LEGAL) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-7 xl:gap-8 [overflow-wrap:anywhere]">
              {/* Col 1: PRODUCT / PAGES */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500/80">
                  Product
                </h3>
                <ul className="space-y-2.5 text-[13px] sm:text-sm">
                  {navLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="text-gray-700 hover:text-black transition-colors block font-normal"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 2: EXPERTISE / SERVICES */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500/80">
                  Expertise
                </h3>
                <ul className="space-y-2.5 text-[13px] sm:text-sm">
                  {serviceLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="text-gray-700 hover:text-black transition-colors block font-normal"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 3: CONNECT */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500/80">
                  Connect
                </h3>
                <ul className="space-y-2.5 text-[13px] sm:text-sm">
                  {socialLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="text-gray-700 hover:text-black transition-colors block font-normal"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  {onOpenContact && (
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenContact('Footer Inquiry')}
                        className="text-gray-700 hover:text-black transition-colors text-left font-normal cursor-pointer"
                      >
                        Let&apos;s Talk
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              {/* Col 4: LEGAL / DETAILS */}
              <div className="space-y-3.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500/80">
                  Legal
                </h3>
                <ul className="space-y-2.5 text-[13px] sm:text-sm">
                  <li>
                    <span className="text-gray-700 block font-normal">
                      MIT License
                    </span>
                  </li>
                  <li>
                    <span className="text-gray-700 block font-normal">
                      Kuningan, ID 🇮🇩
                    </span>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="group inline-flex items-center gap-1.5 text-gray-700 hover:text-black transition-colors cursor-pointer font-normal pt-1"
                    >
                      <span>Back to top</span>
                      <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="relative w-full pt-16 sm:pt-24 lg:pt-28 select-none">
        <div className="relative site-shell pointer-events-auto h-0 z-10">
          <div
            className="absolute top-[-18px] sm:top-[-28px] lg:top-[-36px] left-[3%] sm:left-[5%] lg:left-[6%] animate-float-slow z-10"
            style={{ '--rot': '-14deg' }}
          >
            <StackSticker tech="React" className="w-12 h-12 sm:w-16 sm:h-16 lg:w-22 lg:h-22" />
          </div>

          <div
            className="absolute top-[6px] sm:top-[2px] lg:top-[-4px] left-[24%] sm:left-[26%] lg:left-[27%] animate-float-alt z-10"
            style={{ '--rot': '-6deg' }}
          >
            <StackSticker tech="JavaScript" className="w-10 h-10 sm:w-14 sm:h-14 lg:w-18 lg:h-18" />
          </div>

          <div
            className="absolute top-[-22px] sm:top-[-34px] lg:top-[-42px] left-[46%] sm:left-[47%] lg:left-[47.5%] animate-float-slow z-10"
            style={{ '--rot': '6deg' }}
          >
            <StackSticker tech="Python" className="w-11 h-11 sm:w-15 sm:h-15 lg:w-20 lg:h-20" />
          </div>

          <div
            className="absolute top-[-8px] sm:top-[-12px] lg:top-[-18px] right-[27%] sm:right-[26%] lg:right-[27%] animate-float-alt z-10"
            style={{ '--rot': '12deg' }}
          >
            <StackSticker tech="TypeScript" className="w-10 h-10 sm:w-14 sm:h-14 lg:w-18 lg:h-18" />
          </div>

          <div
            className="absolute top-[-16px] sm:top-[-24px] lg:top-[-32px] right-[4%] sm:right-[6%] lg:right-[8%] animate-float-slow z-10"
            style={{ '--rot': '14deg' }}
          >
            <StackSticker tech="Arduino" className="w-12 h-12 sm:w-18 sm:h-18 lg:w-24 lg:h-24" />
          </div>
        </div>

        {/* Giant Cropped Title overflowing bottom border */}
        <div className="w-full flex justify-center text-center overflow-hidden pointer-events-none">
          <h1
            data-builder-field="title"
            data-builder-label="Footer Brand Title"
            className="text-[15.5vw] sm:text-[16vw] lg:text-[16.5vw] font-black tracking-tighter leading-[0.78] text-white select-none whitespace-nowrap transform translate-y-[10%]"
            style={{ textShadow: '0 16px 36px rgba(150, 40, 0, 0.18)' }}
          >
            {footerTitle}
          </h1>
        </div>
      </div>
    </footer>
  );
});

export default PortfolioFooter;
