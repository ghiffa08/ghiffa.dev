import { prefetchProjectDetail } from '../../../utils/detailRoutes';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { slugify } from '../../../utils/slugify';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { getOptimizedImageUrl } from '../../../utils/cloudinary';
import { CertPaper } from './CertPaper';
import { GlossyBrochure } from './GlossyBrochure';
import { Sticker } from '../../atoms/Sticker';

export const SelectedWorksSection = React.memo(function SelectedWorksSection({
  projectsList = [],
  bentoCertificates = [],
  onSelectCert,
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
      className="relative portfolio-section px-4 sm:px-8 lg:px-12 max-w-[1280px] mx-auto overflow-visible transition-colors duration-700 ease-in-out"
    >
      {/* Anchor targets so both #works and #certifications navbar links scroll here */}
      <div id="work" className="absolute -top-24" />
      <div id="certifications" className="absolute -top-24" />

      <div className="archive-stage">
      {/* Centered Section Title */}
      <ScrollReveal delay={0.05} y={20}>
        <div className="text-center mb-14 sm:mb-20">
          <h2
            data-builder-field="title"
            data-builder-label="Showcase Section Title"
            className="portfolio-heading"
          >
            {headingText}
          </h2>
        </div>
      </ScrollReveal>

      {/* ─── Two Side-by-Side Interactive Folder Pockets ───────────────────── */}
      <div className="archive-grid grid grid-cols-1 md:grid-cols-2 px-3 sm:px-0 gap-14 md:gap-16 max-w-[1020px] mx-auto items-end">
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
              <div className="archive-docs relative h-[135px] sm:h-[155px] w-full flex items-end justify-center z-10 pointer-events-auto">
                {/* 3 portrait glossy brochures tucked in the pocket */}
                {[0, 1, 2].map((i) => {
                  const proj = topProjects[i];
                  const slug = proj ? proj.slug || slugify(proj.title) : null;
                  const pos = [
                    'left-2 sm:left-4 bottom-[-58px] origin-bottom-left -rotate-[7deg] lg:group-hover:-rotate-[12deg] lg:group-hover:-translate-x-3 group-hover:-translate-y-6 z-10',
                    'left-1/2 -translate-x-1/2 bottom-[-44px] origin-bottom rotate-[1deg] group-hover:rotate-0 group-hover:-translate-y-10 z-20',
                    'right-2 sm:right-4 bottom-[-60px] origin-bottom-right rotate-[7deg] lg:group-hover:rotate-[12deg] lg:group-hover:translate-x-3 group-hover:-translate-y-6 z-30'
                  ][i];
                  return (
                    <div
                      key={proj?.id || i}
                      onMouseEnter={prefetchProjectDetail}
                      onFocus={prefetchProjectDetail}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (slug) navigate(`/project/${slug}`);
                        else navigate('/works');
                      }}
                      className={`absolute w-[min(46%,152px)] sm:w-[min(46%,168px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!scale-105 ${pos}`}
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
                className="archive-flap relative z-40 w-full h-[195px] sm:h-[220px] rounded-[26px] border border-black/[0.07] border-t-[2px] border-t-white overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_-6px_20px_rgba(0,0,0,0.05),0_28px_50px_-12px_rgba(0,0,0,0.16)]"
                style={{
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 45%, #EBEEF3 100%)',
                  boxShadow:
                    '0 -4px 12px rgba(0,0,0,0.03), 0 20px 38px -12px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.04)'
                }}
              >
                {/* Subtle Paper Grain Texture (Desktop only) */}
                <div
                  className="hidden md:block absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-multiply"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='pNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23pNoise)'/%3E%3C/svg%3E")`
                  }}
                />

                <div className="absolute top-3.5 right-6 sm:right-8 w-16 h-16 sm:w-20 sm:h-20 rotate-[10deg] transition-transform duration-500 group-hover:rotate-[16deg] group-hover:scale-105">
                  <Sticker name="skillstreak-code" className="w-full h-full" />
                </div>

                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <Sticker name="branch" className="w-7 h-7 sm:w-8 sm:h-8 -rotate-6" />
                    <Sticker name="code" className="w-7 h-7 sm:w-8 sm:h-8 rotate-3" />
                    <Sticker name="bug" className="w-7 h-7 sm:w-8 sm:h-8 -rotate-3" />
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
              <div className="archive-docs relative h-[135px] sm:h-[155px] w-full flex items-end justify-center z-10 pointer-events-auto">
                {/* 3 real certificate sheets — original shape, no frame, real paper texture */}
                {[0, 1, 2].map((i) => {
                  const cert = topCerts[i];
                  const pos = [
                    'left-1 sm:left-3 bottom-[-46px] origin-bottom-left -rotate-[8deg] lg:group-hover:-rotate-[13deg] lg:group-hover:-translate-x-3 group-hover:-translate-y-6 z-10',
                    'left-1/2 -translate-x-1/2 bottom-[-34px] origin-bottom rotate-[1deg] group-hover:rotate-0 group-hover:-translate-y-10 z-20',
                    'right-1 sm:right-3 bottom-[-48px] origin-bottom-right rotate-[8deg] lg:group-hover:rotate-[13deg] lg:group-hover:translate-x-3 group-hover:-translate-y-6 z-30'
                  ][i];
                  return (
                    <div
                      key={cert?.id || i}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onSelectCert && cert?.image) onSelectCert(cert);
                        else setShowCertsDrawer(true);
                      }}
                      className={`absolute w-[min(52%,172px)] sm:w-[min(52%,192px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!scale-105 ${pos}`}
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
                className="archive-flap relative z-40 w-full h-[195px] sm:h-[220px] rounded-[26px] border border-black/[0.07] border-t-[2px] border-t-white overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_-6px_20px_rgba(0,0,0,0.05),0_28px_50px_-12px_rgba(0,0,0,0.16)]"
                style={{
                  background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 45%, #EBEEF3 100%)',
                  boxShadow:
                    '0 -4px 12px rgba(0,0,0,0.03), 0 20px 38px -12px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.04)'
                }}
              >
                {/* Subtle Paper Grain Texture (Desktop only) */}
                <div
                  className="hidden md:block absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-multiply"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='pNoise2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23pNoise2)'/%3E%3C/svg%3E")`
                  }}
                />

                <div className="absolute top-3 right-6 sm:right-8 w-16 h-16 sm:w-20 sm:h-20 rotate-[1deg] transition-transform duration-500 group-hover:rotate-[6deg] group-hover:scale-105">
                  <Sticker name="skillstreak-win" className="w-full h-full" />
                </div>

                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <Sticker name="database" className="w-7 h-7 sm:w-8 sm:h-8 -rotate-6" />
                    <Sticker name="globe" className="w-7 h-7 sm:w-8 sm:h-8 rotate-3" />
                    <Sticker name="cloud" className="w-7 h-7 sm:w-8 sm:h-8 -rotate-3" />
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
