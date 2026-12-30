import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DEFAULT_LANDING_SECTIONS } from '../../../repositories/LandingContentRepository';
import { ServiceStickers } from '../../atoms/StackSticker';
import { ScrollReveal } from '../../atoms/ScrollReveal';
import { PcbShowcase } from './PcbShowcase';

const defaults = DEFAULT_LANDING_SECTIONS.services.content;
const card = 'group relative h-full overflow-hidden rounded-3xl shadow-[0_3px_12px_rgba(20,20,25,0.035)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1';
const lightCard = `${card} border border-black/5 bg-[#f7f7f8] text-[#141414]`;
const mockup = 'select-none pointer-events-none drop-shadow-[0_10px_14px_rgba(0,0,0,0.09)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]';

function ServiceIntro({ field, content }) {
  const title = field + '_title';
  const description = field + '_desc';
  return (
    <>
      <h3
        data-builder-field={title}
        data-builder-label="Card title"
        className="text-[clamp(1.5rem,2.2vw,1.75rem)] font-semibold tracking-[-0.04em] leading-[1.15]"
      >
        {content[title] || defaults[title]}
      </h3>
      <p
        data-builder-field={description}
        data-builder-label="Card description"
        className={`mt-3 max-w-sm text-[15px] leading-relaxed text-pretty ${field === 'stack' ? 'text-[#28170e]' : 'text-zinc-600'}`}
      >
        {content[description] || defaults[description]}
      </p>
    </>
  );
}

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = 'mailto:' + email;
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      className="mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-medium hover:border-orange-300 transition-colors cursor-pointer"
      aria-label={copied ? 'Email copied' : 'Copy email ' + email}
    >
      <span className="truncate">{email}</span>
      {copied ? <Check size={16} className="text-green-700" /> : <Copy size={16} className="text-[#ed5000]" />}
    </button>
  );
}

export function ServiceCardsSection({ sectionData }) {
  const content = sectionData?.content || {};
  return (
    <section id="services" className="portfolio-section px-4 sm:px-8 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-[1184px] mx-auto">
        <ScrollReveal y={20}>
          <h2 data-builder-field="heading" data-builder-label="Services Heading" className="portfolio-heading text-center mb-9 sm:mb-12">
            {content.heading || defaults.heading}
          </h2>
        </ScrollReveal>

        <div className="service-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <ScrollReveal delay={0.05} y={24} className="md:row-span-2">
            <div className={`${lightCard} flex flex-col`}>
              <div className="p-6 xl:p-8">
                <ServiceIntro field="card1" content={content} />
                <ul className="mt-5 space-y-2.5 text-sm text-zinc-700">
                  {['One codebase for iOS and Android', 'Offline access', 'App Store and Google Play releases'].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#ed5000]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-auto min-h-[270px] md:min-h-[340px] flex-1 flex justify-center">
                <img src="/mobile.svg" alt="Skillstreak mobile app" width="816" height="1664" loading="lazy"
                  className={`${mockup} absolute top-2 w-[72%] max-w-[250px] h-auto`} />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} y={24}>
            <div className={`${lightCard} flex flex-col pt-6 xl:pt-8`}>
              <div className="px-6 xl:px-8">
                <ServiceIntro field="card2" content={content} />
              </div>
              <img src="/dekstop.svg" alt="Skillstreak on desktop and mobile" width="2866" height="1646" loading="lazy"
                className={`${mockup} mt-auto pt-5 mx-auto w-[94%] max-w-[370px] h-auto translate-y-[8%]`} />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} y={24}>
            <div className={`${card} service-stack flex flex-col p-6 xl:p-8 text-[#141414]`}>
              <ServiceIntro field="stack" content={content} />
              <div className="mt-auto pt-12 pb-2 flex items-end justify-between xl:px-2">
                <ServiceStickers />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} y={24} className="relative md:col-span-2">
            <div id="hardware" className="absolute -top-24" />
            <div className={`${lightCard} grid sm:grid-cols-2 items-center`}>
              <div className="p-6 xl:p-8 min-w-0">
                <ServiceIntro field="card3" content={content} />
                <CopyEmail email={content.contact_email || 'hello@ghiffa.dev'} />
              </div>
              <PcbShowcase className="relative h-full min-h-[230px] min-w-0 flex items-center justify-center" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
