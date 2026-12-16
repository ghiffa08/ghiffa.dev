import React from 'react';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { RefineImage } from '../../RefineImage';

export const SkillstreakBannerSection = React.memo(function SkillstreakBannerSection({ bannerRef, _isBannerDark, sectionData }) {
  const title = sectionData?.title || 'skillstreak.id';
  const heading = sectionData?.content?.heading || 'The fastest path from zero to deployable engineer, built like a game and engineered for the real world.';
  const desc = sectionData?.content?.desc || 'Most developers quit because learning feels like a grind with no visible progress. skillstreak.id changes the feedback loop with XP rewards, daily streak accountability, and real-time code evaluations.';
  const ctaUrl = sectionData?.content?.cta_url || 'https://skillstreak.id';
  const ctaText = sectionData?.content?.cta_text || 'Get Early Access';

  return (
    <section
      ref={bannerRef}
      id="skillstreak-banner"
      className="py-16 sm:py-24 lg:py-28 w-full flex flex-col justify-center items-center px-4 sm:px-8 lg:px-12 relative z-10 select-none bg-white"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        <ScrollReveal delay={0.05} y={36}>
          {/* Folder-Styled Container (Matches SelectedWorksSection Tactile Cardstock Pocket) */}
          <div className="group relative pt-3.5 sm:pt-4">
            {/* Back Folder Flap / Wall */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 sm:inset-x-7 top-0 h-16 rounded-t-[28px] transition-transform duration-500 group-hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(180deg, #E8EAEE 0%, #DCDFE5 100%)',
                boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.05)'
              }}
            />

            {/* Front Tactile Cardstock Banner */}
            <div
              className="relative z-10 rounded-[26px] border border-black/[0.07] border-t-[2px] border-t-white overflow-hidden min-h-[460px] lg:h-[530px] flex items-center transition-shadow duration-500 group-hover:shadow-[0_-6px_20px_rgba(0,0,0,0.05),0_28px_50px_-12px_rgba(0,0,0,0.16)]"
              style={{
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F8FA 45%, #EBEEF3 100%)',
                boxShadow:
                  '0 -4px 12px rgba(0,0,0,0.03), 0 20px 38px -12px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.04)'
              }}
            >
              {/* Subtle Paper Grain Texture */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-multiply"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='pNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23pNoise)'/%3E%3C/svg%3E")`
                }}
              />

              {/* Inner Grid: Left Content (50%) + Right Laptop (50%) */}
              <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 items-center relative z-10">
                {/* Left Column: Clean Typography, Figma selection box & Skillstreak Orange CTA */}
                <div className="lg:col-span-6 px-6 sm:px-12 lg:pl-14 lg:pr-4 py-8 sm:py-10 lg:py-12 flex flex-col justify-center">
                  {/* Figma Dashed Bounding Box */}
                  <div className="relative inline-block border border-dashed border-gray-400 bg-white/60 px-3 min-[400px]:px-3.5 py-1.5 -ml-1 sm:-ml-2 rounded-[1px] select-none self-start">
                    {/* 4 Corner Handles */}
                    <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    {/* 4 Midpoint Handles */}
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />
                    <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 bg-gray-800 border border-white rounded-[1px]" />

                    <h2
                      data-builder-field="title"
                      data-builder-label="Skillstreak Brand Title"
                      className="text-[28px] min-[360px]:text-[34px] sm:text-[46px] lg:text-[50px] font-bold tracking-tight text-[#111111] leading-none"
                    >
                      {title}
                    </h2>
                  </div>

                  {/* Primary bold lead text */}
                  <p
                    data-builder-field="heading"
                    data-builder-label="Skillstreak Value Proposition"
                    className="text-[#18181B] text-[15px] sm:text-[18px] font-medium leading-[1.48] mt-5 sm:mt-6 max-w-[430px]"
                  >
                    {heading}
                  </p>

                  {/* Secondary muted text */}
                  <p
                    data-builder-field="desc"
                    data-builder-label="Skillstreak Description"
                    className="text-[#52525B] text-[12.5px] sm:text-[13.5px] leading-[1.6] mt-3.5 sm:mt-4 max-w-[400px]"
                  >
                    {desc}
                  </p>

                  {/* Fiery Skillstreak Orange Pill CTA Button */}
                  <div className="mt-6 sm:mt-8">
                    <a
                      href={ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-builder-field="cta_text"
                      data-builder-label="Skillstreak CTA Button"
                      className="inline-block bg-[#FF5500] hover:bg-[#E64D00] text-white text-[13.5px] sm:text-[14px] font-semibold px-7 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg shadow-orange-600/25 transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                      {ctaText}
                    </a>
                  </div>
                </div>

                {/* Right Column: Dark Laptop with skillstreak-dekstop.png on screen */}
                <div className="lg:col-span-6 h-full flex items-center justify-center lg:justify-end relative overflow-hidden px-4 sm:px-6 lg:pl-4 lg:pr-0 pb-8 lg:pb-0">
                  {/* Laptop Mockup Wrapper */}
                  <div className="w-full max-w-[340px] min-[400px]:max-w-[420px] sm:max-w-[480px] lg:w-[480px] xl:w-[560px] mx-auto lg:mx-0 translate-x-0 lg:translate-x-6 xl:translate-x-8 pointer-events-none select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                    {/* Dark MacBook Lid / Screen Frame */}
                    <div className="bg-[#0e0e10] p-2 sm:p-2.5 sm:p-3 rounded-t-[18px] sm:rounded-t-[20px] border-2 border-[#262628] shadow-2xl relative">
                      {/* Camera Notch protruding into screen */}
                      <div className="w-12 sm:w-14 h-2 sm:h-2.5 bg-[#0e0e10] mx-auto rounded-b-md flex items-center justify-center -mt-1 mb-1 z-20 relative">
                        <div className="w-1 h-1 rounded-full bg-[#1c1c20]" />
                      </div>

                      {/* Screen with skillstreak-dekstop.png */}
                      <div
                        className="w-full rounded-[6px] sm:rounded-[8px] overflow-hidden relative shadow-inner bg-[#141416]"
                        style={{ aspectRatio: '16/10' }}
                      >
                        <RefineImage
                          src="/skillstreak-dekstop.webp"
                          fallbackSrc="/skillstreak-dekstop.png"
                          alt="Skillstreak Desktop Platform"
                          aspectRatio="16 / 10"
                          radius={8}
                          className="w-full h-full"
                          imgClassName="object-cover object-top select-none pointer-events-none"
                        />
                      </div>
                    </div>

                    {/* Laptop Base / Deck with center thumb indent and hinge */}
                    <div
                      className="h-[14px] sm:h-[18px] -mx-2 sm:-mx-2.5 rounded-b-[14px] sm:rounded-b-[16px] border-t border-[#303034] shadow-xl flex items-center justify-center relative z-10"
                      style={{ background: 'linear-gradient(to bottom, #242426 0%, #151517 100%)' }}
                    >
                      <div className="w-12 sm:w-14 h-1 rounded-full bg-[#08080a]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtext below card */}
          <p className="text-[12px] text-[#4B5563]/85 font-medium mt-5 pl-2 max-w-lg leading-relaxed">
            * Early members receive Founder Badge + lifetime discounted access on skillstreak.id
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
});
