import React, { useRef, Suspense, lazy } from 'react';
import { useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ErrorBoundary } from '../../atoms/ErrorBoundary';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { Sticker } from '../../atoms/Sticker';
import { TypewriterText } from '../../atoms/TypewriterText';
import { slugify } from '../../../utils/slugify';

const ReactMarkdown = lazy(() => import('react-markdown'));
const Lanyard = lazy(() => import('../../Lanyard'));

const titleTranslations = {
  'teknik informatika': 'Informatics Engineering',
  'rekayasa perangkat lunak': 'Software Engineering',
  's1 teknik informatika': 'B.S. in Informatics Engineering',
  'sistem informasi': 'Information Systems',
  'ilmu komputer': 'Computer Science'
};

const formatPeriod = (period) => {
  if (!period) return '';
  return period.replace(/\bsekarang\b/gi, 'PRESENT');
};

const formatTitle = (rawTitle, t) => {
  if (!rawTitle) return '';
  const key = `education.${slugify(rawTitle)}.title`;
  if (t) {
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  const clean = rawTitle.trim().toLowerCase();
  return titleTranslations[clean] || rawTitle;
};

const formatInstitution = (rawInst, rawTitle, t) => {
  if (!rawInst) return '';
  if (rawTitle && t) {
    const key = `education.${slugify(rawTitle)}.institution`;
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  return rawInst.replace(/\buniversitas kuningan\b/gi, 'Universitas Kuningan');
};

const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export const AboutMeSection = React.memo(function AboutMeSection({ aboutBio, educationList = [], sectionData }) {
  const { t } = useTranslation();
  const [coarse] = React.useState(isCoarsePointer);
  const headerRef = useRef(null);
  const containerRef = useRef(null);
  const nearAbout = useInView(containerRef, { once: true, margin: coarse ? '240px 0px' : '600px 0px' });
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px 0px -40px 0px' });

  const sectionTitle = sectionData?.title || 'About me.';
  const customBio = sectionData?.content?.bio;
  const educationTitle = sectionData?.content?.education_title || 'Education';
  const languagesTitle = sectionData?.content?.languages_title || 'Languages';
  const statusBadge = sectionData?.content?.status_badge || 'Available for Full-Time & Contracts';
  const effectiveBio = customBio || aboutBio;
  const plainBio = <p className="whitespace-pre-line">{effectiveBio?.replace(/\*\*([^*]+)\*\*/g, '$1')}</p>;

  return (
    <section
      id="about"
      className="relative scroll-mt-20 portfolio-section px-4 sm:px-8 lg:px-12 max-w-[1280px] mx-auto overflow-visible"
    >
      {/* 3D LANYARD INTERACTIVE CANVAS LAYER (Bounded on mobile so WebGL doesn't rasterize empty pixels behind bio text) */}
      <div
        ref={containerRef}
        className="canvas-id absolute inset-x-0 top-0 h-[540px] lg:inset-0 lg:h-auto z-0 overflow-visible pointer-events-none"
      >
        {nearAbout && (
          <Suspense fallback={null}>
            <Lanyard
              frontImage="/id-card-front.webp"
              backImage="/id-card-back.webp"
              strapImage="/id-card-strap.webp"
              cardColor="#ffffff"
              finish="glossy"
              metal="silver"
              strapColor="#18181B"
              strapWidth={0.65}
              size={w => (w >= 1024 ? 0.44 : w >= 640 ? 0.32 : 0.29)}
              anchor={w => (w >= 1024 ? 0.24 : 0.5)}
              strapLength={w => (w >= 1024 ? 0.52 : w >= 640 ? 0.28 : 0.20)}
              cornerRadius={0.3}
              intro={true}
              gravity={1.2}
              damping={0.65}
              elasticity={0.45}
              breeze={coarse ? 0 : 0.16}
              interactive={true}
              className="w-full h-full pointer-events-auto"
            />
          </Suspense>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Leave the canvas exposed for dragging the ID card. */}
        <div aria-hidden="true" className="pointer-events-none lg:col-span-5 h-[clamp(300px,calc(29vh+100px),460px)] sm:h-[clamp(340px,calc(32vh+100px),460px)] lg:h-auto lg:min-h-[620px]" />

        <ScrollReveal
          delay={0.15}
          y={24}
          className="lg:col-span-7 min-w-0 relative z-10 flex flex-col gap-7 sm:gap-8"
        >
          <h2
            ref={headerRef}
            data-builder-field="title"
            data-builder-label="About Heading"
            aria-label={sectionTitle}
            className="portfolio-heading relative self-start flex items-center border border-[#ff5500]/60 px-4 py-2"
          >
            <span aria-hidden="true" className="absolute -top-1 -left-1 size-2 border border-[#ff5500] bg-white" />
            <TypewriterText text={sectionTitle} trigger={isHeaderInView} delay={300} speed={70} />
            <span aria-hidden="true" className="absolute -bottom-1 -right-1 size-2 border border-[#ff5500] bg-white" />
          </h2>

          {/* Bio Narrative Paragraph */}
          <div
            lang="en"
            data-builder-field="bio"
            data-builder-label="Bio Narrative Paragraph"
            className="max-w-2xl space-y-4 text-left text-base leading-[1.7] text-zinc-600 tracking-[-0.01em] break-words [&_strong]:font-semibold [&_strong]:text-zinc-900"
          >
            {effectiveBio ? (
              nearAbout ? (
                <ErrorBoundary fallback={plainBio}>
                  <Suspense fallback={plainBio}>
                    <ReactMarkdown>{effectiveBio}</ReactMarkdown>
                  </Suspense>
                </ErrorBoundary>
              ) : plainBio
            ) : (
              <p>
                As a Fullstack Web Developer and IoT Engineer, I design end-to-end technological solutions from the ground up. My technical scope encompasses scalable cloud architectures, high-performance web applications, edge computing, LoRa network telemetry, and custom PCB hardware design.
              </p>
            )}
          </div>

          {educationList.length > 0 && (
            <div>
              <h3
                data-builder-field="education_title"
                data-builder-label="Education Heading"
                className="text-lg font-semibold tracking-tight text-[#141414]"
              >
                {educationTitle}
              </h3>
              <ul className="mt-3.5 space-y-4">
                {educationList.map((edu, idx) => (
                  <li key={edu.id || idx} className="flex items-center gap-3">
                    <Sticker name="folder" className="size-9 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold leading-snug text-zinc-900">
                        {formatTitle(edu.title, t)}
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-600">
                        {formatInstitution(edu.institution, edu.title, t)}
                        {edu.period && <span className="whitespace-nowrap"> · {formatPeriod(edu.period)}</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3
              data-builder-field="languages_title"
              data-builder-label="Languages Heading"
              className="text-lg font-semibold tracking-tight text-[#141414]"
            >
              {languagesTitle}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-[13px] text-zinc-600">
              {['Indonesian · Native', 'English · Professional Working'].map(language => (
                <li key={language} className="rounded-full bg-[#f7f7f8] px-3.5 py-2 font-medium">
                  {language}
                </li>
              ))}
            </ul>
            <p
              data-builder-field="status_badge"
              data-builder-label="Availability"
              className="mt-5 flex items-center gap-2.5 text-sm text-zinc-700"
            >
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-500" />
              {statusBadge}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
});
