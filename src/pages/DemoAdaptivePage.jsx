import { StackSticker, ServiceStickers } from '../components/atoms/StackSticker';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import {
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  Smartphone,
  Tablet,
  Monitor,
  Eye,
  X,
  FileText,
  SlidersHorizontal,
  Cpu,
  Radio,
  Wrench,
  Sparkles,
  Database,
  Code2
} from 'lucide-react';
import { useSupabaseSingle, useSupabaseList } from '../hooks/useSupabaseData';
import { ContactRepository } from '../repositories/ContactRepository';
import { LandingContentRepository, DEFAULT_LANDING_SECTIONS } from '../repositories/LandingContentRepository';
import { SEO } from '../components/atoms/SEO';
import { ScrollReveal } from '../components/atoms/ScrollReveal';
import { PcbShowcase } from '../components/organisms/portfolio/PcbShowcase';
import { getOptimizedImageUrl } from '../utils/cloudinary';
import { slugify } from '../utils/slugify';
import Portfolio from './Portfolio';
import {
  PortfolioFooter,
  ContactModal,
  CertificateModal,
  CommunicationCtaSection,
  InstagramPostsSection
} from '../components/organisms/portfolio';
import { HeroCanvasBanner } from '../components/molecules/HeroCanvasBanner';
import {
  PointerSticker,
  WebSticker,
  WorkFolderSticker,
  LedgeBitBotMascot,
  LedgeSparkMascot
} from '../components/atoms/StickerCharacters';


// Desktop Certificate Paper & Glossy Coating Textures
const FIBER_NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.35 0 0 0 0 0.3 0 0 0 0 0.22 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E")`;
const COTTON_MOTTLE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.018 0.06' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.48 0 0 0 0 0.35 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23m)'/%3E%3C/svg%3E")`;
const COAT_GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.6' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.4 0 0 0 0 0.35 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

/* ─── Exact Desktop Formatting Helpers (from AboutMeSection & ProfessionalJourneySection) ─── */
const eduTitleTranslations = {
  'teknik informatika': 'Informatics Engineering',
  'rekayasa perangkat lunak': 'Software Engineering',
  's1 teknik informatika': 'B.S. in Informatics Engineering',
  'sistem informasi': 'Information Systems',
  'ilmu komputer': 'Computer Science'
};

const formatEduPeriod = (period) => {
  if (!period) return '';
  return period.replace(/\bsekarang\b/gi, 'PRESENT');
};

const formatEduTitle = (rawTitle, t) => {
  if (!rawTitle) return '';
  const key = `education.${slugify(rawTitle)}.title`;
  if (t) {
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  const clean = rawTitle.trim().toLowerCase();
  return eduTitleTranslations[clean] || rawTitle;
};

const formatEduInstitution = (rawInst, rawTitle, t) => {
  if (!rawInst) return '';
  if (rawTitle && t) {
    const key = `education.${slugify(rawTitle)}.institution`;
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  return rawInst.replace(/\buniversitas kuningan\b/gi, 'Universitas Kuningan');
};

const formatExperienceRole = (exp, t) => {
  if (!exp) return '';
  const rawRole = exp.role || exp.position || '';
  const companySlug = slugify(exp.company || '');
  const roleSlug = slugify(rawRole);
  const key = `experience.${companySlug}.${roleSlug}.role`;
  if (t) {
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  return rawRole;
};

const formatExperienceDesc = (exp, t) => {
  if (!exp) return '';
  const rawDesc = exp.description || '';
  const companySlug = slugify(exp.company || '');
  const rawRole = exp.role || exp.position || '';
  const roleSlug = slugify(rawRole);
  const key = `experience.${companySlug}.${roleSlug}.description`;
  if (t) {
    const val = t(key, '');
    if (val && val !== key) return val;
  }
  return rawDesc;
};

const formatPeriodLabel = (period) => {
  if (!period) return '';
  return period
    .replace(/\bsekarang\b/gi, 'Present')
    .replace(/\bokt\b/gi, 'Oct')
    .replace(/\bfeb\b/gi, 'Feb')
    .replace(/\bmei\b/gi, 'May')
    .replace(/\bjun\b/gi, 'Jun')
    .replace(/\bdes\b/gi, 'Dec')
    .replace(/\bsep\b/gi, 'Sep')
    .replace(/\bagu\b/gi, 'Aug');
};

/* ─── Dynamic Supabase Skill Formatter & Icon Resolver ─── */
const formatSkillDisplay = (raw) => {
  if (!raw) return '';
  const trimmed = raw.trim();
  const exactMap = {
    'REACT': 'React',
    'NEXT.JS': 'Next.js',
    'TAILWIND CSS': 'Tailwind CSS',
    'LARAVEL': 'Laravel',
    'NODE.JS': 'Node.js',
    'EXPRESS': 'Express',
    'POSTGRESQL': 'PostgreSQL',
    'MYSQL': 'MySQL',
    'SUPABASE': 'Supabase',
    'GSAP': 'GSAP',
    'WEB DESIGN': 'Web Design',
    'UI/UX': 'UI/UX',
    'ESP32 MICROCONTROLLER': 'ESP32',
    'C/C++ FOR EMBEDDED': 'Embedded C/C++',
    'LORA / LORAWAN TELEMETRY': 'LoRa / LoRaWAN',
    'MQTT PROTOCOL': 'MQTT Protocol',
    'HTTP REST API': 'HTTP REST API',
    'CUSTOM PCB DESIGN': 'Custom PCB Design',
    'EASYEDA / FLUX': 'EasyEDA / Flux',
    'SENSOR INTEGRATION (I2C/SPI/ADC)': 'Sensors (I2C/SPI/ADC)',
    'SMART IRRIGATION SYSTEM': 'Smart Irrigation',
    'ACTUATOR CONTROL': 'Actuator Control',
    'POWER MANAGEMENT': 'Power Management'
  };
  return exactMap[trimmed.toUpperCase()] || trimmed;
};

const categorizeSupabaseSkills = (skillsArray) => {
  const rawSkills =
    Array.isArray(skillsArray) && skillsArray.length > 0
      ? skillsArray.filter(Boolean)
      : [
          'React',
          'Next.js',
          'Tailwind CSS',
          'Laravel',
          'Node.js',
          'PostgreSQL',
          'MySQL',
          'Supabase',
          'ESP32 Microcontroller',
          'C/C++ for Embedded',
          'LoRa / LoRaWAN Telemetry',
          'Custom PCB Design'
        ];

  const groups = [
    { index: '01', label: 'Frontend & UI', items: [], fallbackLucide: Sparkles },
    { index: '02', label: 'Backend & Data', items: [], fallbackLucide: Database },
    { index: '03', label: 'Embedded & IoT', items: [], fallbackLucide: Radio },
    { index: '04', label: 'Hardware & PCB', items: [], fallbackLucide: Wrench }
  ];

  rawSkills.forEach((raw) => {
    const s = raw.toLowerCase();
    const item = { name: formatSkillDisplay(raw), raw };

    if (/pcb|easyeda|flux|sensor|actuator|power|irrigation|hardware/.test(s)) {
      groups[3].items.push(item);
    } else if (/esp32|arduino|c\/c\+\+|embedded|lora|mqtt|iot|telemetry|raspberry/.test(s)) {
      groups[2].items.push(item);
    } else if (/laravel|node|express|postgres|mysql|supabase|api|php|sql|prisma/.test(s)) {
      groups[1].items.push(item);
    } else {
      groups[0].items.push(item);
    }
  });

  return groups.filter((g) => g.items.length > 0);
};

// Desktop Service Card Helpers (1:1 with ServiceCardsSection.jsx)
const ServiceCheckItem = ({ children }) => (
  <li className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] text-white/92 leading-snug">
    <span className="mt-[1px] w-[17px] h-[17px] shrink-0 rounded-full bg-white text-[#FF5500] shadow-[0_1px_3px_rgba(0,0,0,0.15)] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" stroke="#FF5500" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
    <span>{children}</span>
  </li>
);

/* ─── Exact Fallback Data Matching Portfolio.jsx 1:1 (Only used while offline/empty) ─── */
const fallbackExperiences = [
  {
    id: 'exp-0',
    period: 'Nov 2026 - Present',
    role: 'Technical Intern Staff',
    company: 'PT. BRIMO Technology, Inc. (Taiwan)',
    description:
      'Contributing to technical engineering operations, software-hardware system integration, and the development of enterprise technology solutions.',
    order_index: 1
  },
  {
    id: 'exp-1',
    period: 'Oct 2024 - Feb 2025',
    role: 'Web Developer',
    company: 'PT. Bengkel Aplikasi Nusantara',
    description:
      'Mengembangkan modul aplikasi web dinamis sesuai kebutuhan spesifik klien perusahaan. Merancang dan mengoptimalkan API internal serta melakukan pemeliharaan database.',
    order_index: 2
  },
  {
    id: 'exp-2',
    period: 'May 2024 - Jun 2024',
    role: 'Web Developer & System Designer',
    company: 'LSP-P1 SMKN 2 Kuningan',
    description:
      'Merancang dan membangun aplikasi manajemen sertifikasi profesi online. Mengintegrasikan alur registrasi asesi, form pengisian asesmen mandiri, dan evaluasi portofolio.',
    order_index: 3
  },
  {
    id: 'exp-3',
    period: 'Sep 2023 - Dec 2023',
    role: 'Website Developer',
    company: 'PT BPR Raksa Wacana Agri Purnama',
    description:
      'Built banking digitization platforms for online account opening, credit applications, and deposit placements, along with an automated consumer credit eligibility analysis system.',
    order_index: 4
  }
];

const fallbackProjects = [
  {
    id: 'proj-1',
    title: 'Kredit Raksa Analytica',
    category: 'COMMERCIAL PLATFORM',
    description:
      'Otomatisasi Analisis Kelayakan Kredit yang Presisi dan Objektif berbasis algoritma rasio finansial terintegrasi.',
    tech_stack: ['Laravel', 'PHP', 'MySQL', 'System Design'],
    image_url:
      'https://myciozcwwvziuqlqxhpq.supabase.co/storage/v1/object/public/portfolio-media/projects/0.2161669911915305.avif',
    link: '#'
  },
  {
    id: 'proj-2',
    title: 'Digital Bank Raksa',
    category: 'ENTERPRISE BANKING',
    description:
      'Sistem perbankan online modern untuk penanganan pengaduan nasabah, pengajuan kredit secara digital, serta pembukaan rekening.',
    tech_stack: ['PHP', 'Laravel', 'MySQL', 'TailwindCSS'],
    image_url:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783668568/cpezjuo93lqirexqkvzb.png',
    link: 'https://e-digital-bank.rwap.co.id/'
  },
  {
    id: 'proj-3',
    title: 'Game Edukasi Harta Karun Angka',
    category: 'GAME DEV & IP',
    description:
      'Interactive RPG math-education game registered as official Intellectual Property (Hak Cipta) under DGIP Indonesia.',
    tech_stack: ['Game Dev', 'Educational Tech', 'RPG Design', 'DGIP Copyright'],
    image_url:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1784846871/kuoufsejrp60iwgrowbo.png',
    link: '#'
  }
];

const fallbackArticles = [
  {
    id: 'art-1',
    title: 'Welcome to ghiffa.dev',
    slug: 'welcome-to-ghiffa.dev',
    cover_image:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786879160/oslgl5w432fjmnojpeqj.png',
    description:
      'Welcome to my digital playground. A quick dive into who I am, the vibes behind this site, and the tech stack running the show.'
  },
  {
    id: 'art-2',
    title: 'Menyambut Skillstreak.web.id: Platform Belajar Coding yang Gak Bikin Bosan',
    slug: 'menyambut-skillstreak-web-id-beta',
    cover_image:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png',
    description:
      'Versi Beta Segera Hadir untuk Mengubah Cara Kita Belajar Software Engineering'
  }
];

// Clean 24-column dot contribution matrix
const CONTRIBUTION_WEEKS = 24;
const CONTRIBUTION_DAYS = 7;
const generateContributions = () => {
  const grid = [];
  for (let w = 0; w < CONTRIBUTION_WEEKS; w++) {
    const col = [];
    for (let d = 0; d < CONTRIBUTION_DAYS; d++) {
      const seed = (w * 11 + d * 7 + (w % 4) * 5) % 21;
      let level = 0;
      if (seed > 17) level = 4;
      else if (seed > 13) level = 3;
      else if (seed > 9) level = 2;
      else if (seed > 5) level = 1;
      col.push(level);
    }
    grid.push(col);
  }
  return grid;
};
const CONTRIBUTION_MATRIX = generateContributions();

const LEVEL_COLORS = [
  'bg-[#EFEFF1]',
  'bg-[#FFE3D3]',
  'bg-[#FFB085]',
  'bg-[#FF7933]',
  'bg-[#FF5500]'
];

const resolveProjectImage = (proj) => {
  if (!proj) return '';
  return (
    proj.thumbnail_url ||
    proj.thumbnail ||
    proj.image_url ||
    (Array.isArray(proj.image_urls) && proj.image_urls.length > 0 ? proj.image_urls[0] : '') ||
    ''
  );
};

export default function DemoAdaptivePage({ showDemoSwitcher = false }) {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  // 'auto' | 'mobile' | 'tablet' | 'desktop'
  const [previewMode, setPreviewMode] = useState('auto');
  const [switcherOpen, setSwitcherOpen] = useState(false);

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const effectiveTier = useMemo(() => {
    if (!showDemoSwitcher) {
      if (windowWidth >= 1024) return 'desktop';
      if (windowWidth >= 768) return 'tablet';
      return 'mobile';
    }
    if (previewMode !== 'auto') return previewMode;
    if (windowWidth >= 1024) return 'desktop';
    if (windowWidth >= 768) return 'tablet';
    return 'mobile';
  }, [showDemoSwitcher, previewMode, windowWidth]);

  // Safe-area aware Floating Viewport Switcher (enabled only on /demo)
  const renderDemoSwitcherBar = () => {
    if (!showDemoSwitcher) return null;
    return (
      <div
        className="fixed right-3.5 z-[120] select-none"
        style={{ bottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))' }}
      >
        {switcherOpen ? (
          <div className="flex items-center gap-1 bg-[#141414]/95 text-white p-1.5 rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.25)] border border-white/15 backdrop-blur-md">
            {[
              { id: 'auto', label: 'Auto', icon: Eye },
              { id: 'mobile', label: 'Mobile', icon: Smartphone },
              { id: 'tablet', label: 'Tablet', icon: Tablet },
              { id: 'desktop', label: 'Desktop', icon: Monitor }
            ].map((mode) => {
              const Icon = mode.icon;
              const active = previewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setPreviewMode(mode.id);
                    setSwitcherOpen(false);
                  }}
                  className={`min-h-8 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#FF5500] text-white font-semibold'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3 h-3" aria-hidden="true" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSwitcherOpen(false)}
              className="relative p-1.5 rounded-full text-gray-400 hover:text-white cursor-pointer after:absolute after:-inset-1.5"
              aria-label="Close viewport switcher"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setSwitcherOpen(true)}
            aria-label={`Switch adaptive viewport, current mode ${effectiveTier}`}
            className="relative h-8 px-3 rounded-full bg-[#141414]/90 hover:bg-[#141414] text-white/95 shadow-md border border-white/10 backdrop-blur-md flex items-center gap-1.5 text-[10.5px] font-mono cursor-pointer transition-colors after:absolute after:-inset-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" aria-hidden="true" />
            <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
            <span className="capitalize">{effectiveTier}</span>
          </button>
        )}
      </div>
    );
  };

  // Desktop tier (>= 1024px) renders the exact original Desktop Portfolio with zero duplicate queries
  if (effectiveTier === 'desktop') {
    if (!showDemoSwitcher) return <Portfolio />;
    return (
      <div className="relative">
        <Portfolio />
        {renderDemoSwitcherBar()}
      </div>
    );
  }

  return (
    <AdaptiveMobilePortfolio
      previewMode={showDemoSwitcher ? previewMode : 'auto'}
      windowWidth={windowWidth}
      showDemoSwitcher={showDemoSwitcher}
      renderDemoSwitcherBar={renderDemoSwitcherBar}
    />
  );
}

function AdaptiveMobilePortfolio({
  previewMode,
  windowWidth,
  showDemoSwitcher,
  renderDemoSwitcherBar
}) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  /* ─── 100% Live Supabase Queries Identical to Portfolio.jsx ─── */
  const [sections, setSections] = useState(DEFAULT_LANDING_SECTIONS);
  useEffect(() => {
    LandingContentRepository.getAllSections().then((data) => {
      if (data) setSections(data);
    });
  }, []);

  const { data: info } = useSupabaseSingle('personal_info');
  const { data: supabaseProjects } = useSupabaseList('projects');
  const { data: supabaseArticles } = useSupabaseList('articles', {
    order: { column: 'published_at', ascending: false }
  });
  const { data: supabaseExperiences } = useSupabaseList('experiences', {
    order: { column: 'order_index', ascending: true }
  });
  const { data: supabaseQualifications } = useSupabaseList('qualifications', {
    order: { column: 'order_index', ascending: true }
  });
  const { data: supabaseBioLinks } = useSupabaseList('bio_links', {
    order: { column: 'order_index', ascending: true }
  });

  // Pin-Scrolling State & Refs for Works & Certificates
  const [selectedWorkIdx, setSelectedWorkIdx] = useState(0);
  const [selectedCertIdx, setSelectedCertIdx] = useState(0);
  const worksSectionRef = useRef(null);
  const worksStickyRef = useRef(null);
  const certsSectionRef = useRef(null);
  const certsStickyRef = useRef(null);
  const isClickingWorkRef = useRef(false);
  const isClickingCertRef = useRef(false);
  const rafIdRef = useRef(null);

  // Mascot & Clipboard States
  const [leftMascotSwapped, setLeftMascotSwapped] = useState(false);
  const [rightMascotSwapped, setRightMascotSwapped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Modals
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactErrorMessage, setContactErrorMessage] = useState('');
  const [certModalItem, setCertModalItem] = useState(null);

  /* ─── Exact Personal Info & Section Content Derivation (Synced 1:1 with Desktop) ─── */
  const emailAddress = info?.email || sections?.hero?.content?.email_value || 'hello@ghiffa.dev';
  const fullName =
    info?.full_name || info?.name || sections?.hero?.content?.headline || 'Haikal Jibran Al-Ghiffarry';
  const roleTitle = info?.role || 'IoT Engineer & Full-stack Developer';
  const heroHeadline =
    info?.headline || sections?.hero?.content?.tagline || 'Building the bridge between bits and atoms.';
  const avatarImage = info?.avatar_url || '/id-card-front.png';
  const locationLabel = sections?.footer?.content?.location || 'Kuningan, West Java, ID';

  // Bio narrative identical to AboutMeSection.jsx (custom section bio -> about_content_en -> about_content)
  const aboutSection = sections?.about || DEFAULT_LANDING_SECTIONS.about;
  const effectiveAboutBio =
    aboutSection?.content?.bio || info?.about_content_en || info?.about_content || '';
  const educationHeading = aboutSection?.content?.education_title || 'Education';
  const languagesHeading = aboutSection?.content?.languages_title || 'Languages & Specialization';
  const statusBadgeText =
    aboutSection?.content?.status_badge ||
    info?.availability_status ||
    'Available for Full-Time & Contracts';

  // Lead paragraph derived from sticky_text section in Supabase (same source as StickyScrollText.jsx)
  const stickySection = sections?.sticky_text || DEFAULT_LANDING_SECTIONS.sticky_text;
  const stickyLeadHeadline =
    stickySection?.content?.headline ||
    stickySection?.title ||
    'Building the bridge between bits and atoms.';
  const stickyLeadSubtitle =
    stickySection?.content?.subtitle ||
    stickySection?.subtitle ||
    'I build web apps and connected devices.';

  // Social URLs derived from personal_info.social_links + bio_links + hero section
  const activeBioLinks = useMemo(() => {
    if (!Array.isArray(supabaseBioLinks)) return [];
    return supabaseBioLinks.filter((item) => item.is_active !== false);
  }, [supabaseBioLinks]);

  const findBioLinkUrl = (regex) => {
    const found = activeBioLinks.find(
      (b) => regex.test(b.title || '') || regex.test(b.url || '')
    );
    return found?.url || '';
  };

  const githubUrl =
    info?.social_links?.github ||
    findBioLinkUrl(/github/i) ||
    sections?.hero?.content?.github_url ||
    'https://github.com/ghiffa08';
  const linkedinUrl =
    info?.social_links?.linkedin ||
    findBioLinkUrl(/linkedin/i) ||
    sections?.hero?.content?.linkedin_url ||
    'https://www.linkedin.com/in/haikal-jibran-al-ghiffarry';
  const instagramUrl =
    info?.social_links?.instagram ||
    findBioLinkUrl(/instagram/i) ||
    sections?.hero?.content?.instagram_url ||
    'https://www.instagram.com/haikaljibraan';
  const skillstreakUrl =
    sections?.skillstreak?.content?.cta_url ||
    sections?.hero?.content?.skillstreak_url ||
    'https://skillstreak.id';

  // Stack Groups dynamically built from Supabase personal_info.skills
  const dynamicStackGroups = useMemo(
    () => categorizeSupabaseSkills(info?.skills),
    [info?.skills]
  );

  // Projects List 1:1 with Portfolio.jsx
  const projectsList = useMemo(() => {
    if (Array.isArray(supabaseProjects) && supabaseProjects.length > 0) {
      return supabaseProjects;
    }
    return fallbackProjects;
  }, [supabaseProjects]);

  // Experiences List 1:1 with Portfolio.jsx
  const experiencesList =
    Array.isArray(supabaseExperiences) && supabaseExperiences.length > 0
      ? supabaseExperiences
      : fallbackExperiences;

  // Education List 1:1 with Portfolio.jsx
  const educationList = useMemo(() => {
    const raw =
      Array.isArray(supabaseQualifications) && supabaseQualifications.length > 0
        ? supabaseQualifications
        : [];
    const list = raw.filter((item) => item.type === 'education');
    if (list.length > 0) return list;

    return [
      {
        id: 'edu-1',
        title: 'Informatics Engineering',
        institution: 'Universitas Kuningan, West Java, Indonesia',
        period: '2024 — Present'
      },
      {
        id: 'edu-2',
        title: 'Software Engineering',
        institution: 'SMKN 2 Kuningan, Indonesia',
        period: '2021 — 2024'
      }
    ];
  }, [supabaseQualifications]);

  // Articles List 1:1 with Portfolio.jsx
  const articlesList = useMemo(() => {
    if (Array.isArray(supabaseArticles) && supabaseArticles.length > 0) {
      const published = supabaseArticles.filter((a) => a.status === 'published' || !a.status);
      if (published.length > 0) return published;
    }
    return fallbackArticles;
  }, [supabaseArticles]);

  // Certificates List 1:1 with Portfolio.jsx bentoCertificates
  const certificatesList = useMemo(() => {
    const raw =
      Array.isArray(supabaseQualifications) && supabaseQualifications.length > 0
        ? supabaseQualifications
        : [];
    const list = [];
    const seenUrls = new Set();
    const seenTitles = new Set();
    const knownImages = {
      bnsp: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783626185/dbbffblvvangiizxkudh.jpg',
      pilmapres: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714135/f2p9oyiqe0hvurgsevhx.jpg',
      ciptaan: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783713349/qx9gf4vizsixumclht13.jpg',
      mathematics: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783712546/h4bw2py6ldnxwzdfxmls.jpg',
      'business plan': 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1790349503/o6nrysdsqeq6qmcrbouh.jpg',
      'kompetensi keahlian': 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714204/bnv45qjsh61acgc9xjcy.jpg',
      'vocational school graduate academy': 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714016/vcjgxnflef3o6blw3v1o.jpg'
    };

    raw.forEach((item, idx) => {
      if (item.type === 'education') return;
      const titleLower = (item.title || '').toLowerCase();
      let docUrl = item.certificate_url || '';
      if (!docUrl) {
        for (const [k, v] of Object.entries(knownImages)) {
          if (titleLower.includes(k)) {
            docUrl = v;
            break;
          }
        }
      }
      if (!docUrl) return;
      const imgUrl = docUrl.endsWith('.pdf') ? docUrl.replace(/\.pdf$/, '.jpg') : docUrl;

      const normTitle = titleLower.replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
      if (seenUrls.has(imgUrl) || seenTitles.has(normTitle)) return;
      seenUrls.add(imgUrl);
      seenTitles.add(normTitle);

      list.push({
        id: item.id || `cert-db-${idx}`,
        order_index: item.order_index !== undefined && item.order_index !== null ? item.order_index : 999,
        title: item.title,
        institution: item.institution || '',
        period: formatPeriodLabel(item.period || ''),
        badge: item.badge || (item.type === 'honor' ? 'HONOR' : 'CERTIFIED'),
        tag:
          titleLower.includes('ciptaan') || titleLower.includes('haki') || item.type === 'haki'
            ? 'HAK'
            : 'CRT',
        image: imgUrl,
        document_url: docUrl,
        type: item.type
      });
    });

    list.sort((a, b) => (a.order_index ?? 999) - (b.order_index ?? 999));
    return list;
  }, [supabaseQualifications]);

  // Preload active preview assets for zero-lag pin-scroll crossfades
  useEffect(() => {
    const urls = [
      ...projectsList.map((p) => resolveProjectImage(p)),
      ...certificatesList.map((c) => c.image)
    ].filter(Boolean);

    urls.slice(0, 18).forEach((url) => {
      const img = new Image();
      img.src = getOptimizedImageUrl(url, 750);
    });
  }, [projectsList, certificatesList]);

  // 60fps Automatic Pin-Scroll Focal Detection for BOTH Works & Certificates
  useEffect(() => {

    const updatePinFocus = () => {
      if (!isClickingWorkRef.current && worksSectionRef.current && worksStickyRef.current && projectsList.length > 0) {
        const secRect = worksSectionRef.current.getBoundingClientRect();
        if (secRect.top < window.innerHeight && secRect.bottom > 0) {
          const stickyBottom = worksStickyRef.current.getBoundingClientRect().bottom;
          const focalY = stickyBottom + 48;

          let nextWorkIdx = 0;
          for (let i = 0; i < projectsList.length; i++) {
            const rowEl = document.getElementById(`works-pin-row-${i}`);
            if (rowEl && rowEl.getBoundingClientRect().top <= focalY) {
              nextWorkIdx = i;
            }
          }
          if (secRect.bottom <= stickyBottom + 96) {
            nextWorkIdx = projectsList.length - 1;
          }
          setSelectedWorkIdx((prev) => (prev !== nextWorkIdx ? nextWorkIdx : prev));
        }
      }

      if (!isClickingCertRef.current && certsSectionRef.current && certsStickyRef.current && certificatesList.length > 0) {
        const secRect = certsSectionRef.current.getBoundingClientRect();
        if (secRect.top < window.innerHeight && secRect.bottom > 0) {
          const stickyBottom = certsStickyRef.current.getBoundingClientRect().bottom;
          const focalY = stickyBottom + 48;

          let nextCertIdx = 0;
          for (let i = 0; i < certificatesList.length; i++) {
            const rowEl = document.getElementById(`certs-pin-row-${i}`);
            if (rowEl && rowEl.getBoundingClientRect().top <= focalY) {
              nextCertIdx = i;
            }
          }
          if (secRect.bottom <= stickyBottom + 96) {
            nextCertIdx = certificatesList.length - 1;
          }
          setSelectedCertIdx((prev) => (prev !== nextCertIdx ? nextCertIdx : prev));
        }
      }
    };

    const onScroll = () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(updatePinFocus);
    };

    updatePinFocus();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [projectsList, certificatesList]);

  const handleWorkRowTap = (idx) => {
    isClickingWorkRef.current = true;
    setSelectedWorkIdx(idx);
    const rowEl = document.getElementById(`works-pin-row-${idx}`);
    const stickyEl = worksStickyRef.current;
    if (rowEl && stickyEl) {
      const offset = rowEl.getBoundingClientRect().top - (stickyEl.getBoundingClientRect().bottom + 18);
      window.scrollBy({ top: offset, behavior: 'smooth' });
    }
    setTimeout(() => {
      isClickingWorkRef.current = false;
    }, 550);
  };

  const handleCertRowTap = (idx) => {
    isClickingCertRef.current = true;
    setSelectedCertIdx(idx);
    const rowEl = document.getElementById(`certs-pin-row-${idx}`);
    const stickyEl = certsStickyRef.current;
    if (rowEl && stickyEl) {
      const offset = rowEl.getBoundingClientRect().top - (stickyEl.getBoundingClientRect().bottom + 18);
      window.scrollBy({ top: offset, behavior: 'smooth' });
    }
    setTimeout(() => {
      isClickingCertRef.current = false;
    }, 550);
  };

  const openContactModal = (topic = '') => {
    setModalTopic(topic);
    if (topic) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi ghiffa.dev, I would like to talk about: ${topic}`
      }));
    }
    setContactModalOpen(true);
    setFormSent(false);
    setContactErrorMessage('');
  };

  const closeContactModal = () => {
    setContactModalOpen(false);
    setFormSent(false);
    setContactErrorMessage('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmittingContact(true);
    setContactErrorMessage('');
    try {
      await ContactRepository.submitMessage({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        topic: modalTopic || 'General Inquiry',
        honeypot: formData.honeypot
      });
      setFormSent(true);
      setTimeout(() => {
        closeContactModal();
        setFormData({ name: '', email: '', message: '', honeypot: '' });
      }, 1800);
    } catch (err) {
      setContactErrorMessage(err.message || 'Failed to send message.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const isSimulatedFrame =
    (previewMode === 'mobile' && windowWidth >= 768) ||
    (previewMode === 'tablet' && windowWidth >= 1024);

  const previewContainerClass =
    previewMode === 'mobile' && windowWidth >= 768
      ? 'max-w-[420px] mx-auto my-6 rounded-[36px] border-[6px] border-[#18181B] shadow-[0_24px_64px_rgba(0,0,0,0.14)] bg-white'
      : previewMode === 'tablet' && windowWidth >= 1024
      ? 'max-w-[780px] mx-auto my-6 rounded-[32px] border-[6px] border-[#18181B] shadow-[0_24px_64px_rgba(0,0,0,0.14)] bg-white'
      : 'w-full bg-[#FAFAFA] min-h-dvh';

  const activeWork = projectsList[selectedWorkIdx] || projectsList[0];
  const activeCert = certificatesList[selectedCertIdx] || certificatesList[0];
  const servicesSection = sections?.services || DEFAULT_LANDING_SECTIONS.services;
  const servicesContent = servicesSection?.content || {};
  const serviceCardBase =
    'relative bg-skillstreak-orange-grid text-white rounded-3xl overflow-hidden group shadow-[0_1px_2px_rgba(0,0,0,0.04),0_14px_34px_-12px_rgba(255,85,0,0.32)]';

  const socialCells = [
    {
      id: 'soc-github',
      label: 'GitHub',
      handle: `@${sections?.hero?.content?.github_value || 'ghiffa08'}`,
      href: githubUrl,
      icon: (
        <svg className="w-4 h-4 fill-[#141414]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      )
    },
    {
      id: 'soc-linkedin',
      label: 'LinkedIn',
      handle: sections?.hero?.content?.linkedin_value || 'Haikal Jibran',
      href: linkedinUrl,
      icon: (
        <svg className="w-4 h-4 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      id: 'soc-instagram',
      label: 'Instagram',
      handle: sections?.hero?.content?.instagram_value || '@haikaljibraan',
      href: instagramUrl,
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="url(#ig-grad-cell)" aria-hidden="true">
          <defs>
            <linearGradient id="ig-grad-cell" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433" />
              <stop offset="50%" stopColor="#dc2743" />
              <stop offset="100%" stopColor="#bc1888" />
            </linearGradient>
          </defs>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      id: 'soc-email',
      label: 'Email',
      handle: copiedEmail ? 'Copied to clipboard!' : emailAddress,
      onClick: handleCopyEmail,
      isCopy: true,
      icon: <Mail className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
    },
    {
      id: 'soc-skillstreak',
      label: 'Skillstreak',
      handle: sections?.hero?.content?.skillstreak_value || 'skillstreak.id',
      href: skillstreakUrl,
      icon: (
        <span className="w-4.5 h-4.5 rounded-md bg-[#FF5500] flex items-center justify-center">
          <img src="/skillstreak-white.svg" alt="" className="w-2.5 h-2.5 object-contain" />
        </span>
      )
    },
    {
      id: 'soc-llms',
      label: 'AI Context',
      handle: '/llms.txt',
      href: '/llms.txt',
      icon: <FileText className="w-4 h-4 text-gray-600" aria-hidden="true" />
    }
  ];

  return (
    <div
      className={`min-h-dvh font-sans antialiased selection:bg-[#FF5500] selection:text-white text-[#141414] scroll-pt-16 ${
        isSimulatedFrame ? 'bg-[#F4F4F5] py-2' : 'bg-[#FAFAFA]'
      }`}
    >
      <SEO
        title={`${fullName} | Portofolio & Resume`}
        description={`Official portfolio of ${fullName} (ghiffa.dev). ${heroHeadline}`}
        url={showDemoSwitcher ? 'https://ghiffa.dev/demo' : 'https://ghiffa.dev/'}
      />

      <div className={previewContainerClass}>
        <div
          className={`relative mx-auto w-full max-w-[680px] bg-white sm:border-x sm:border-gray-200/80 ${
            isSimulatedFrame ? 'rounded-[30px]' : ''
          }`}
        >
          {/* ─── 1. STICKY MINIMAL CHROME HEADER ─── */}
          <header
            className={`sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-dashed border-gray-200/90 ${
              isSimulatedFrame ? 'rounded-t-[30px]' : ''
            }`}
            style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
          >
            <div className="px-5 h-[52px] flex items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[15.5px] font-bold tracking-[-0.03em] text-[#141414] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] rounded-md"
              >
                <span>{sections?.hero?.title || 'ghiffa.dev'}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-1.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View GitHub profile (opens in a new tab)"
                  className="relative w-8 h-8 rounded-lg border border-gray-200/80 bg-[#FAFAFA] hover:bg-white text-[#141414] inline-flex items-center justify-center transition-colors after:absolute after:-inset-1.5"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={() => openContactModal('Header Inquiry')}
                  className="min-h-8 px-3.5 rounded-full bg-[#141414] hover:bg-[#FF5500] text-white text-[11.5px] font-medium transition-colors cursor-pointer relative after:absolute after:-inset-y-1.5 after:inset-x-0"
                >
                  Let&apos;s talk
                </button>
              </div>
            </div>
          </header>

          {/* ─── MAIN CONTENT SURFACE ─── */}
          <main id="main-content" className="relative flex flex-col bg-white">
            {/* ══════ SECTION 1: HERO STAGE & IDENTITY (100% from Supabase personal_info & landing_sections) ══════ */}
            {sections?.hero?.is_active !== false && (
              <div id="hero" className="scroll-mt-16 bg-white pb-6 overflow-x-clip">
                <HeroCanvasBanner sectionData={sections?.hero || DEFAULT_LANDING_SECTIONS.hero} />

                <section className="relative z-20 px-5 pt-0 space-y-3.5">
                  <div className="flex items-end justify-between -mt-7 sm:-mt-8">
                    <div className="relative shrink-0 select-none">
                      <div className="w-15 h-15 sm:w-17 sm:h-17 rounded-2xl bg-[#FFF2EB] ring-4 ring-white shadow-md overflow-hidden">
                        <img
                          src={avatarImage}
                          alt={fullName}
                          fetchPriority="high"
                          className={`w-full h-full object-cover ${
                            avatarImage === '/id-card-front.png' ? 'object-[50%_22%] scale-[1.45]' : ''
                          }`}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white"
                      />
                    </div>
                  </div>

                  {/* Name + Pointer Sticker + Location from Supabase */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="flex flex-wrap items-center justify-between sm:justify-start gap-x-4 gap-y-1">
                      <div className="flex min-w-0 items-center gap-1.5 text-[20px] sm:text-[23px] font-bold tracking-[-0.03em] text-[#141414] leading-tight">
                        <span className="text-balance">{fullName}</span>
                        <PointerSticker className="w-5 h-5 shrink-0" />
                      </div>

                      <span aria-hidden="true" className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-gray-200" />

                      <button
                        type="button"
                        onClick={() => openContactModal('Location Inquiry')}
                        className="group inline-flex min-h-7 items-center gap-1.5 text-[12px] sm:text-[13px] text-[#71717A] hover:text-[#141414] transition-colors cursor-pointer"
                      >
                        <WebSticker className="w-4 h-4 shrink-0" />
                        <span>{locationLabel}</span>
                      </button>
                    </div>

                    <p className="text-[13px] sm:text-[13.5px] font-medium text-[#71717A] tracking-[-0.01em]">
                      {roleTitle}
                    </p>
                  </div>

                  {/* Headline & Lead Subtitle from Supabase personal_info.headline + landing_sections.sticky_text */}
                  <div className="space-y-2 pt-0.5">
                    <h1 className="text-[18px] sm:text-[20px] font-bold leading-[1.22] tracking-tight text-[#141414] text-balance">
                      {heroHeadline.toLowerCase().includes('bits and atoms') ? (
                        <>
                          {heroHeadline.split(/bits and atoms/i)[0]}
                          <span className="text-[#FF5500]">bits and atoms</span>
                          {heroHeadline.split(/bits and atoms/i)[1]}
                        </>
                      ) : (
                        heroHeadline
                      )}
                    </h1>

                    {sections?.sticky_text?.is_active !== false && (
                      <p className="text-[13px] sm:text-[14px] leading-[1.65] text-[#52525B] text-pretty">
                        {stickyLeadHeadline}{' '}
                        <span className="text-[#71717A]">{stickyLeadSubtitle}</span>
                      </p>
                    )}
                  </div>

                  {/* Clean 2-Button Action Row */}
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => openContactModal('Direct Inquiry')}
                      className="group min-h-11 px-4 rounded-xl bg-[#141414] hover:bg-[#27272A] text-white text-[12.5px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
                    >
                      <Mail className="w-3.5 h-3.5 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
                      <span>Get in touch</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="group min-h-11 px-3.5 rounded-xl bg-white hover:bg-[#FAFAFA] text-[#141414] border border-dashed border-gray-300 hover:border-[#FF5500] text-[12px] font-mono font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                          <span className="text-emerald-700">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-gray-400 shrink-0 transition-transform duration-200 motion-safe:group-hover:scale-110" aria-hidden="true" />
                          <span className="truncate">{emailAddress}</span>
                        </>
                      )}
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* ══════ SECTION 2A: SELECTED WORKS — PIN SCROLLING (100% from Supabase projects & landing_sections.works) ══════ */}
            {sections?.works?.is_active !== false && projectsList.length > 0 && (
              <div id="works" className="scroll-mt-16 border-t border-dashed border-gray-200 pt-6 pb-8">
                <div className="px-5 mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414] capitalize">
                      {sections?.works?.title || 'Selected Works'}
                    </h2>
                    <WorkFolderSticker label={`${projectsList.length} Builds`} isOpen />
                  </div>
                  <Link
                    to="/works"
                    className="group inline-flex min-h-8 items-center gap-1 text-[12px] font-medium text-[#71717A] hover:text-[#FF5500] transition-colors shrink-0"
                  >
                    <span>
                      {(sections?.works?.content?.cta_text || 'All works').replace(/\s*→\s*$/, '')}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>

                <div ref={worksSectionRef} className="relative px-5">
                  {activeWork && (
                    <div
                      ref={worksStickyRef}
                      className="sticky top-[52px] z-20 bg-white/96 backdrop-blur-md pt-2 pb-3.5 space-y-2.5 border-b border-dashed border-gray-200 shadow-[0_6px_18px_rgba(0,0,0,0.025)]"
                    >
                      <div
                        onClick={() => {
                          const slug = activeWork.slug || slugify(activeWork.title);
                          navigate(`/project/${slug}`);
                        }}
                        className="relative aspect-[16/9] max-h-[200px] sm:max-h-[245px] w-full rounded-2xl overflow-hidden bg-[#FAFAFA] border border-gray-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] cursor-pointer group"
                      >
                        {projectsList.map((proj, idx) => {
                          const rawImg = resolveProjectImage(proj);
                          const isCurrent = idx === selectedWorkIdx;
                          return rawImg ? (
                            <img
                              key={proj.id || idx}
                              src={getOptimizedImageUrl(rawImg, 750)}
                              alt={proj.title}
                              className={`absolute inset-0 w-full h-full object-cover select-none transition-all duration-300 ease-out will-change-[opacity,transform] ${
                                isCurrent
                                  ? 'opacity-100 scale-100 z-10'
                                  : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                              }`}
                              loading={idx < 2 ? 'eager' : 'lazy'}
                            />
                          ) : (
                            <div
                              key={proj.id || idx}
                              className={`absolute inset-0 w-full h-full bg-white bg-architectural-dots flex flex-col justify-between p-4 sm:p-5 select-none transition-all duration-300 ease-out ${
                                isCurrent
                                  ? 'opacity-100 scale-100 z-10'
                                  : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2EB] border border-[#FF5500]/25 text-[#FF5500] font-mono text-[10px] font-semibold">
                                  {proj.category || 'Case Study'}
                                </span>
                                <Code2 className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
                              </div>
                              <div className="space-y-1.5">
                                <div className="inline-block border border-dashed border-[#FF5500]/60 bg-white/95 px-2.5 py-1 rounded-[3px]">
                                  <span className="text-[16px] sm:text-[18px] font-bold tracking-tight text-[#141414]">
                                    {proj.title}
                                  </span>
                                </div>
                                {Array.isArray(proj.tech_stack) && proj.tech_stack.filter(Boolean).length > 0 && (
                                  <div className="flex flex-wrap gap-1 pt-0.5">
                                    {proj.tech_stack
                                      .filter(Boolean)
                                      .slice(0, 4)
                                      .map((st, sIdx) => (
                                        <span
                                          key={sIdx}
                                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[10px] font-mono text-[#52525B]"
                                        >
                                          <StackSticker tech={st} />
                                          {st}
                                        </span>
                                      ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-1 min-h-[54px]">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[15.5px] sm:text-[16.5px] font-bold text-[#141414] tracking-tight truncate">
                            <span className="text-gray-400 font-normal mr-1.5">Meet</span>
                            <span>{activeWork.title}</span>
                          </p>

                          {activeWork.link && activeWork.link !== '#' ? (
                            <a
                              href={activeWork.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[12px] sm:text-[12.5px] font-medium text-[#141414] hover:text-[#FF5500] inline-flex items-center gap-1 transition-colors shrink-0"
                            >
                              <span>Visit Website</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const slug = activeWork.slug || slugify(activeWork.title);
                                navigate(`/project/${slug}`);
                              }}
                              className="text-[12px] sm:text-[12.5px] font-medium text-[#141414] hover:text-[#FF5500] inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>

                        <p className="text-[12.5px] text-[#52525B] leading-[1.5] line-clamp-2">
                          {activeWork.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Scroll-Tracked Works Focus List */}
                  <div className="divide-y divide-gray-100 pt-2 pb-10">
                    {projectsList.map((proj, idx) => {
                      const isSelected = idx === selectedWorkIdx;
                      return (
                        <div
                          key={proj.id || idx}
                          id={`works-pin-row-${idx}`}
                          onClick={() => handleWorkRowTap(idx)}
                          className={`py-4 transition-all duration-300 ease-out cursor-pointer select-none group ${
                            isSelected
                              ? 'opacity-100 translate-x-1.5 pl-1'
                              : 'opacity-35 hover:opacity-75 translate-x-0'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <h3
                                  className={`text-[15px] tracking-tight leading-snug transition-colors text-balance ${
                                    isSelected ? 'font-bold text-[#141414]' : 'font-medium text-gray-500 group-hover:text-black'
                                  }`}
                                >
                                  {proj.title}
                                </h3>
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full bg-[#FF5500] shrink-0 transition-all duration-300 ${
                                    isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                  }`}
                                />
                              </div>
                              <p
                                className={`text-[12.5px] leading-relaxed line-clamp-2 ${
                                  isSelected ? 'text-[#52525B]' : 'text-gray-400'
                                }`}
                              >
                                {proj.description}
                              </p>
                            </div>

                            {proj.category && (
                              <span
                                className={`shrink-0 max-w-[110px] truncate text-[10.5px] font-mono ${
                                  isSelected ? 'text-[#141414] font-semibold' : 'text-gray-400'
                                }`}
                              >
                                {proj.category}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ══════ SECTION 2B: CREDENTIALS — PIN SCROLLING (100% from Supabase qualifications & landing_sections.certifications) ══════ */}
            {sections?.certifications?.is_active !== false && certificatesList.length > 0 && (
              <div id="credentials" className="scroll-mt-16 border-t border-dashed border-gray-200 pt-6 pb-8">
                <div className="px-5 mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414]">
                      {sections?.certifications?.title || 'Credentials & Achievements'}
                    </h2>
                    <WorkFolderSticker label={`${certificatesList.length}`} isOpen />
                  </div>
                  <span className="font-mono text-[11px] text-[#71717A] shrink-0">
                    {sections?.certifications?.content?.badge_text || 'Verified'}
                  </span>
                </div>

                <div ref={certsSectionRef} className="relative px-5">
                  {activeCert && (
                    <div
                      ref={certsStickyRef}
                      className="sticky top-[52px] z-20 bg-white/96 backdrop-blur-md pt-2 pb-3.5 border-b border-dashed border-gray-200 shadow-[0_6px_18px_rgba(0,0,0,0.025)]"
                    >
                      <div
                        onClick={() => setCertModalItem(activeCert)}
                        className="relative aspect-[1.414/1] w-full rounded-2xl overflow-hidden bg-[#FBF8F1] border border-black/8 cursor-pointer group select-none"
                        style={{
                          boxShadow:
                            '0 2px 4px rgba(60,45,20,0.06), 0 8px 22px -4px rgba(60,45,20,0.16), 0 22px 38px -14px rgba(0,0,0,0.18)'
                        }}
                      >
                        {certificatesList.map((cert, idx) => (
                          <img
                            key={cert.id || idx}
                            src={getOptimizedImageUrl(cert.image, 800)}
                            alt={cert.title}
                            className={`absolute inset-0 w-full h-full object-contain sm:object-cover select-none transition-all duration-300 ease-out will-change-[opacity,transform] ${
                              idx === selectedCertIdx
                                ? 'opacity-100 scale-100 z-10'
                                : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                            }`}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                          />
                        ))}

                        <div className="absolute inset-0 pointer-events-none mix-blend-multiply bg-[#F3E9D2] opacity-[0.18] z-20" />
                        <div
                          className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.22] z-20"
                          style={{ backgroundImage: COTTON_MOTTLE, backgroundSize: '400px 400px' }}
                        />
                        <div
                          className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.14] z-20"
                          style={{ backgroundImage: FIBER_NOISE, backgroundSize: '240px 240px' }}
                        />
                        <div
                          className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay z-20"
                          style={{ backgroundImage: COAT_GRAIN, backgroundSize: '160px 160px' }}
                        />
                        <div
                          className="absolute inset-0 pointer-events-none z-20"
                          style={{
                            background:
                              'linear-gradient(155deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.14) 25%, rgba(255,255,255,0) 45%, rgba(0,0,0,0) 72%, rgba(80,60,30,0.08) 100%)'
                          }}
                        />

                        <div
                          key={`cert-streak-${selectedCertIdx}`}
                          className="absolute -inset-y-12 -left-[70%] w-[60%] pointer-events-none rotate-[20deg] z-20 motion-safe:animate-[certGloss_1s_cubic-bezier(0.22,1,0.36,1)_forwards]"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 100%)',
                            mixBlendMode: 'soft-light'
                          }}
                        />

                        <div className="absolute bottom-3 right-3 z-30 pointer-events-none">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/75 text-white text-[11px] font-medium backdrop-blur-md shadow-xs">
                            <span>View Document</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5500]" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-gray-100 pt-2 pb-10">
                    {certificatesList.map((cert, idx) => {
                      const isSelected = idx === selectedCertIdx;
                      return (
                        <div
                          key={cert.id || idx}
                          id={`certs-pin-row-${idx}`}
                          onClick={() => handleCertRowTap(idx)}
                          className={`py-4 transition-all duration-300 ease-out cursor-pointer select-none group ${
                            isSelected
                              ? 'opacity-100 translate-x-1.5 pl-1'
                              : 'opacity-35 hover:opacity-75 translate-x-0'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <h3
                                  className={`text-[14.5px] sm:text-[15px] tracking-tight leading-snug transition-colors text-balance ${
                                    isSelected ? 'font-bold text-[#141414]' : 'font-medium text-gray-500 group-hover:text-black'
                                  }`}
                                >
                                  {cert.title}
                                </h3>
                                <span
                                  aria-hidden="true"
                                  className={`w-1.5 h-1.5 rounded-full bg-[#FF5500] shrink-0 transition-all duration-300 ${
                                    isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                  }`}
                                />
                              </div>
                              {cert.institution && (
                                <p
                                  className={`text-[12.5px] leading-relaxed line-clamp-1 ${
                                    isSelected ? 'text-[#52525B]' : 'text-gray-400'
                                  }`}
                                >
                                  {cert.institution}
                                </p>
                              )}
                            </div>

                            <span
                              className={`shrink-0 text-[11.5px] font-mono ${
                                isSelected ? 'text-[#141414] font-semibold' : 'text-gray-400'
                              }`}
                            >
                              {cert.period}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ══════ SECTION 3: CAPABILITIES & SERVICES (100% from Supabase landing_sections.services) ══════ */}
            {servicesSection?.is_active !== false && (
              <ScrollReveal delay={0.04} y={18}>
                <div id="services" className="scroll-mt-16 border-t border-dashed border-gray-200 px-5 py-7 space-y-4 overflow-x-clip">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-[#141414] text-balance">
                      {servicesContent.heading || 'Everything you need to ship.'}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`${serviceCardBase} flex flex-col justify-between`}>
                      <div className="relative z-10 p-6 pb-2">
                        <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.15] tracking-tight text-white mb-2 text-balance">
                          {servicesContent.card1_title || 'Mobile app services'}
                        </h3>
                        <p className="text-white/88 text-[13px] leading-relaxed mb-4 text-pretty">
                          {servicesContent.card1_desc ||
                            'Crafting intuitive, responsive, and high-performance mobile applications across iOS & Android.'}
                        </p>
                        <ul className="space-y-2">
                          <ServiceCheckItem>iOS &amp; Android from one codebase</ServiceCheckItem>
                          <ServiceCheckItem>Pixel-perfect UI &amp; smooth motion</ServiceCheckItem>
                          <ServiceCheckItem>Fast, offline-ready experience</ServiceCheckItem>
                          <ServiceCheckItem>Store deployment included</ServiceCheckItem>
                        </ul>
                      </div>

                      <div className="relative mt-3 flex justify-center overflow-hidden">
                        <img
                          src="/mobile.svg"
                          alt="Mobile App Services Mockup"
                          width="210"
                          height="410"
                          className="w-[185px] sm:w-[205px] h-auto translate-y-[14%] drop-shadow-2xl select-none pointer-events-none transition-transform duration-500 ease-out motion-safe:group-hover:translate-y-[8%]"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className={`${serviceCardBase} flex flex-col justify-between`}>
                      <div className="relative z-10 p-6 pb-2">
                        <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.15] tracking-tight text-white text-balance">
                          {servicesContent.card2_title || 'Web development'}
                        </h3>
                        <p className="mt-2 text-[13px] leading-relaxed text-white/88 text-pretty">
                          {servicesContent.card2_desc ||
                            'Self-manageable websites & web apps on modern stacks — fast, secure, built to scale.'}
                        </p>
                      </div>

                      <div className="relative mt-4 px-5 flex justify-center overflow-hidden">
                        <img
                          src="/dekstop.svg"
                          alt="Web Development Services Desktop Mockup"
                          width="300"
                          height="190"
                          className="w-full max-w-[290px] h-auto translate-y-[12%] drop-shadow-2xl select-none pointer-events-none transition-transform duration-500 ease-out motion-safe:group-hover:translate-y-[6%]"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className={`${serviceCardBase} flex flex-col justify-between p-6`}>
                      <div>
                        <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.15] tracking-tight text-white text-balance">
                          {servicesContent.stack_title || 'Built to ship. Made to last.'}
                        </h3>
                        <p className="mt-2 text-[13px] leading-relaxed text-white/88 text-pretty">
                          {servicesContent.stack_desc ||
                            'One engineer across the whole stack — app, web, and the hardware underneath.'}
                        </p>
                      </div>

                      <div className="pt-6 pb-1 flex items-end justify-around">
                        <ServiceStickers />
                      </div>
                    </div>

                    <div className={`${serviceCardBase} sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 items-center`}>
                      <div className="relative z-10 p-6">
                        <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.15] tracking-tight text-white text-balance">
                          {servicesContent.card3_title || 'IoT & hardware services'}
                        </h3>
                        <p className="mt-2 text-[13px] leading-relaxed text-white/88 text-pretty">
                          {servicesContent.card3_desc ||
                            'Custom PCB schematic & layout, embedded firmware, sensor telemetry, and continuous support — from prototype to production.'}
                        </p>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="mt-5 min-h-11 inline-flex items-center gap-2.5 pl-4 pr-2.5 py-2 rounded-xl bg-white text-[#141414] hover:bg-white/95 shadow-md font-mono text-[12px] transition-colors cursor-pointer"
                          aria-label="Copy contact email"
                        >
                          <span className="font-semibold">{servicesContent.contact_email || emailAddress}</span>
                          <span className="w-7 h-7 rounded-lg bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center">
                            {copiedEmail ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                          </span>
                        </button>
                      </div>

                      <PcbShowcase className="relative h-[220px] w-full flex items-center justify-center" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* ══════ SECTION 4: STACK (100% Dynamic from Supabase personal_info.skills) ══════ */}
            <ScrollReveal delay={0.04} y={18}>
              <div id="stack" className="scroll-mt-16 border-t border-dashed border-gray-200 pt-6 pb-2">
                <h2 className="px-5 mb-2 text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414]">
                  Stack
                </h2>

                <div className="divide-y divide-gray-100">
                  {dynamicStackGroups.map((group) => {
                    const FallbackIcon = group.fallbackLucide || Cpu;
                    return (
                      <div
                        key={group.index}
                        className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 px-5 py-3.5"
                      >
                        <span className="shrink-0 sm:w-38 font-mono text-[11.5px] tracking-wider text-[#71717A]">
                          {group.index} {group.label}
                        </span>
                        <div className="flex flex-wrap gap-2 flex-1">
                          {group.items.map((tech) => (
                            <span
                              key={tech.name}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-gray-300 bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#3F3F46] hover:border-[#FF5500] hover:text-[#141414] transition-colors select-none"
                            >
                              <StackSticker
                                tech={tech.raw}
                                className="size-6 shrink-0"
                                fallback={<FallbackIcon className="size-4 text-[#FF5500] shrink-0" aria-hidden="true" />}
                              />
                              <span>{tech.name}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* ══════ SECTION 5: SOCIALS (Dynamic from Supabase personal_info.social_links + bio_links + hero) ══════ */}
            <ScrollReveal delay={0.04} y={18}>
              <div id="socials" className="scroll-mt-16 border-t border-dashed border-gray-200 pt-6">
                <h2 className="px-5 mb-3 text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414]">
                  Socials
                </h2>

                <div className="grid grid-cols-1 min-[430px]:grid-cols-2 border-t border-gray-100">
                  {socialCells.map((cell) => {
                    const Inner = (
                      <div className="relative flex items-center gap-3 overflow-hidden p-4 transition-colors group-hover:bg-[#FAFAFA]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-architectural-dots opacity-35 transition-opacity group-hover:opacity-85"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gray-200/55"
                        />

                        <div className="relative z-10 flex w-full items-center gap-3">
                          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-gray-200/80 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5">
                            {cell.icon}
                          </div>
                          <div className="flex min-w-0 flex-col text-left">
                            <span className="text-[13.5px] font-semibold leading-none text-[#141414]">
                              {cell.label}
                            </span>
                            <span className="mt-1 truncate font-mono text-[11.5px] text-[#71717A]">
                              {cell.handle}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className="ml-auto shrink-0 text-gray-400 transition-all duration-200 group-hover:text-[#FF5500] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                          >
                            {cell.isCopy ? (
                              copiedEmail ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </div>
                      </div>
                    );

                    if (cell.onClick) {
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          onClick={cell.onClick}
                          className="group block w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FF5500]"
                        >
                          {Inner}
                        </button>
                      );
                    }

                    return (
                      <a
                        key={cell.id}
                        href={cell.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FF5500]"
                      >
                        {Inner}
                      </a>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* ══════ SECTION 6: ABOUT ME & PROFESSIONAL JOURNEY (100% Live from Supabase personal_info, qualifications & experiences!) ══════ */}
            {aboutSection?.is_active !== false && (
              <ScrollReveal delay={0.04} y={18}>
                <div id="about" className="relative scroll-mt-16 border-t border-dashed border-gray-200 pt-9 pb-6 mt-8">
                  {/* Peeking Ledge Mascots */}
                  <div className="absolute -top-[42px] left-5 z-20">
                    <LedgeBitBotMascot
                      swapped={leftMascotSwapped}
                      onClick={() => setLeftMascotSwapped((v) => !v)}
                    />
                  </div>
                  <div className="absolute -top-[42px] right-5 z-20">
                    <LedgeSparkMascot
                      swapped={rightMascotSwapped}
                      onClick={() => setRightMascotSwapped((v) => !v)}
                    />
                  </div>

                  {/* Desktop Signature Figma Selection-Highlighted Heading */}
                  <div className="px-5 mb-4">
                    <div className="inline-flex items-center relative select-none">
                      <div className="absolute -left-[2px] top-0 bottom-0 flex flex-col items-center" aria-hidden="true">
                        <div className="w-2 h-2 rounded-full bg-[#FF5500] ring-2 ring-white -translate-y-1/2" />
                        <div className="w-[2px] flex-1 bg-[#FF5500]" />
                      </div>
                      <div className="bg-[#FFF2EB] border-y border-[#FF5500]/30 px-3.5 py-1.5">
                        <h2 className="text-[19px] sm:text-[22px] font-bold tracking-tight text-[#141414] leading-none">
                          {aboutSection?.title || 'About Me'}
                        </h2>
                      </div>
                      <div className="absolute -right-[2px] top-0 bottom-0 flex flex-col items-center" aria-hidden="true">
                        <div className="w-[2px] flex-1 bg-[#FF5500]" />
                        <div className="w-2 h-2 rounded-full bg-[#FF5500] ring-2 ring-white translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  {/* Live Markdown Bio from Supabase personal_info (Identical to Desktop AboutMeSection.jsx) */}
                  <div
                    lang="en"
                    className="px-5 text-[13.5px] sm:text-[14.5px] text-[#52525B] leading-[1.72] space-y-3 font-normal text-pretty [&>p]:leading-[1.72] [&_strong]:text-[#141414] [&_strong]:font-semibold"
                  >
                    {effectiveAboutBio ? (
                      <ReactMarkdown>{effectiveAboutBio}</ReactMarkdown>
                    ) : (
                      <p>
                        As a Fullstack Web Developer and IoT Engineer, I design end-to-end technological solutions from the ground up — bridging scalable cloud architectures, high-performance web applications, LoRa network telemetry, and custom PCB hardware design.
                      </p>
                    )}
                  </div>

                  {/* Education + Languages & Availability Status (Identical to Desktop AboutMeSection.jsx) */}
                  <div className="mt-6 px-5 pt-5 border-t border-dashed border-gray-200 space-y-5">
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-tight text-[#141414] mb-3">
                        {educationHeading}
                      </h3>
                      <div className="space-y-3">
                        {educationList.map((edu, idx) => (
                          <div key={edu.id || idx} className="flex items-start gap-3">
                            <div className="shrink-0 pt-0.5" aria-hidden="true">
                              <svg className="w-8 h-6.5 drop-shadow-2xs" viewBox="0 0 48 38" fill="none">
                                <path d="M4 6C4 3.79086 5.79086 2 8 2H18.5858C19.6466 2 20.664 2.42143 21.4142 3.17157L24.8284 6.58579C25.5786 7.33593 26.596 7.75736 27.6569 7.75736H40C42.2091 7.75736 44 9.54822 44 11.7574V14H4V6Z" fill="#FFA06B" />
                                <rect x="2" y="10" width="44" height="26" rx="4" fill="#FF5500" />
                              </svg>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-semibold text-[14px] text-[#141414] leading-snug">
                                {formatEduTitle(edu.title, t)}
                              </div>
                              <div className="text-[12.5px] text-[#71717A] mt-0.5">
                                {formatEduInstitution(edu.institution, edu.title, t)}{' '}
                                {edu.period && (
                                  <span className="font-mono text-[11.5px]">
                                    ({formatEduPeriod(edu.period)})
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Languages & Status Badge from Supabase */}
                    <div className="pt-4 border-t border-gray-100 space-y-2.5">
                      <h3 className="text-[15px] font-semibold tracking-tight text-[#141414]">
                        {languagesHeading}
                      </h3>
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="inline-flex items-center bg-[#FF5500] text-white text-[12px] font-medium px-3.5 py-1.5 rounded-2xl rounded-br-xs shadow-2xs select-none">
                          Indonesian - Native
                        </span>
                        <span className="inline-flex items-center bg-[#18181B] text-white text-[12px] font-medium px-3.5 py-1.5 rounded-2xl rounded-bl-xs shadow-2xs select-none">
                          English - Professional Working
                        </span>
                      </div>
                      <div className="pt-0.5">
                        <span className="inline-flex items-center gap-2 bg-white text-[#141414] text-[12px] font-medium px-3.5 py-1.5 rounded-2xl border border-gray-200/90 shadow-2xs select-none">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" aria-hidden="true" />
                          <span>{statusBadgeText}</span>
                        </span>
                      </div>
                    </div>

                    {/* Professional Journey (100% Synced with Desktop ProfessionalJourneySection.jsx) */}
                    {sections?.journey?.is_active !== false && (
                      <div id="journey" className="pt-4 border-t border-dashed border-gray-200">
                        <div className="flex items-center justify-between mb-2.5">
                          <h3 className="text-[16px] font-bold tracking-tight text-[#141414] capitalize">
                            {sections?.journey?.title || 'Professional Journey'}
                          </h3>
                          <span className="text-[11px] font-mono text-[#71717A]">
                            {experiencesList.length} roles
                          </span>
                        </div>

                        <div className="divide-y divide-gray-100">
                          {experiencesList.map((exp, idx) => (
                            <div key={exp.id || idx} className="py-3.5 first:pt-1 last:pb-0">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <h4 className="text-[14px] font-semibold text-[#141414] leading-snug">
                                    {formatExperienceRole(exp, t)}
                                  </h4>
                                  <p className="text-[12.5px] text-[#52525B] font-medium mt-0.5">
                                    {exp.company}
                                  </p>
                                  {formatExperienceDesc(exp, t) && (
                                    <p className="mt-1.5 text-[12.5px] text-[#71717A] leading-relaxed text-pretty">
                                      {formatExperienceDesc(exp, t)}
                                    </p>
                                  )}
                                  {Array.isArray(exp.skills) && exp.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-2">
                                      {exp.skills.map((sk, sIdx) => (
                                        <span
                                          key={sIdx}
                                          className="inline-flex items-center gap-1.5 text-[10.5px] font-mono bg-[#FAFAFA] text-[#52525B] px-2 py-0.5 rounded-md border border-gray-200/80"
                                        >
                                          <StackSticker tech={sk} />
                                          {sk}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                                <span className="shrink-0 font-mono text-[11px] text-[#71717A] pt-0.5">
                                  {formatPeriodLabel(exp.period)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* ══════ SECTION 7: SKILLSTREAK SHOWCASE (100% from Supabase landing_sections.skillstreak) ══════ */}
            {sections?.skillstreak?.is_active !== false && (
              <ScrollReveal delay={0.04} y={18}>
                <div id="skillstreak" className="scroll-mt-16 border-t border-dashed border-gray-200 px-5 py-6 overflow-x-clip">
                  <div className="relative rounded-3xl bg-gradient-to-b from-white via-[#FFFDFB] to-[#FFF6EE] border border-gray-200/90 shadow-[0_8px_28px_rgba(255,85,0,0.06)] overflow-hidden p-5 sm:p-6">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-48 h-48 bg-orange-100/50 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"
                    />

                    <div className="relative z-10 space-y-3.5">
                      <div className="relative inline-block border border-dashed border-gray-400 px-3 py-1 rounded-[2px] select-none">
                        <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-gray-800 border border-white" />
                        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-gray-800 border border-white" />
                        <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-gray-800 border border-white" />
                        <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-gray-800 border border-white" />
                        <h3 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-[#111111] leading-none">
                          {sections?.skillstreak?.title || 'skillstreak.id'}
                        </h3>
                      </div>

                      <p className="text-[#18181B] text-[14px] sm:text-[15px] font-medium leading-[1.45] text-balance">
                        {sections?.skillstreak?.content?.heading ||
                          DEFAULT_LANDING_SECTIONS.skillstreak.content.heading}
                      </p>

                      <p className="text-[#666666] text-[12.5px] leading-[1.6] text-pretty">
                        {sections?.skillstreak?.content?.desc ||
                          DEFAULT_LANDING_SECTIONS.skillstreak.content.desc}
                      </p>

                      <div className="pt-0.5">
                        <a
                          href={skillstreakUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 bg-[#FF5500] hover:bg-[#E64D00] text-white text-[12.5px] font-semibold px-5 py-2 rounded-full shadow-md shadow-orange-600/20 transition-colors"
                        >
                          <span>{sections?.skillstreak?.content?.cta_text || 'Get Early Access'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>

                      <div className="pt-2 pointer-events-none select-none">
                        <div className="w-full max-w-[400px] mx-auto">
                          <div className="bg-[#0e0e10] p-2 rounded-t-[13px] border-2 border-[#262628] shadow-xl">
                            <div
                              className="w-full rounded-[6px] overflow-hidden bg-[#141416]"
                              style={{ aspectRatio: '16/10' }}
                            >
                              <picture>
                                <source srcSet="/skillstreak-dekstop.webp" type="image/webp" />
                                <img
                                  src="/skillstreak-dekstop.png"
                                  alt="Skillstreak Platform Preview"
                                  className="w-full h-full object-cover object-top"
                                  loading="lazy"
                                />
                              </picture>
                            </div>
                          </div>
                          <div
                            className="h-[10px] -mx-1.5 rounded-b-[10px] border-t border-[#303034]"
                            style={{ background: 'linear-gradient(to bottom, #242426 0%, #151517 100%)' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* ══════ SECTION 8: WRITING & ARTICLES (100% from Supabase articles & landing_sections.articles) ══════ */}
            {sections?.articles?.is_active !== false && articlesList.length > 0 && (
              <ScrollReveal delay={0.04} y={18}>
                <div id="writing" className="scroll-mt-16 border-t border-dashed border-gray-200 pt-6">
                  <h2 className="px-5 mb-3 text-[18px] sm:text-[20px] font-bold tracking-tight text-[#141414] capitalize">
                    {sections?.articles?.title || 'Selected Articles'}
                  </h2>

                  <div className="divide-y divide-gray-100 border-t border-gray-100">
                    {articlesList.map((art, idx) => (
                      <Link
                        key={art.id || idx}
                        to={`/article/${art.slug || slugify(art.title)}`}
                        className="group flex items-center gap-3.5 px-5 py-3.5 hover:bg-[#FAFAFA] transition-colors"
                      >
                        {art.cover_image && (
                          <div className="w-14 h-11 rounded-lg overflow-hidden bg-gray-100 border border-gray-200/80 shrink-0">
                            <img
                              src={getOptimizedImageUrl(art.cover_image, 220)}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[13.5px] sm:text-[14px] font-semibold leading-snug text-[#141414] group-hover:text-[#FF5500] transition-colors text-balance">
                            {art.title}
                          </h3>
                          {art.description && (
                            <p className="mt-0.5 text-[12px] text-[#71717A] truncate">
                              {art.description}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 text-gray-400 group-hover:text-[#FF5500] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        />
                      </Link>
                    ))}
                  </div>

                  <div className="flex justify-center items-center border-t border-gray-100 py-3.5">
                    <Link
                      to="/articles"
                      className="inline-flex min-h-9 items-center gap-1.5 text-[12px] font-medium text-[#71717A] hover:text-[#141414] transition-colors"
                    >
                      <span>
                        {(sections?.articles?.content?.cta_text || 'Explore all articles').replace(/\s*→\s*$/, '')}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* ══════ SECTION 9: GITHUB ACTIVITY MATRIX (Dynamic from Supabase landing_sections.hero) ══════ */}
            <ScrollReveal delay={0.04} y={18}>
              <div id="github" className="scroll-mt-16 border-t border-dashed border-gray-200 px-5 py-6 space-y-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono text-[#52525B]">
                    <strong className="text-[#141414] font-bold">
                      {sections?.hero?.content?.github_contributions || '4,622+'}
                    </strong>{' '}
                    contributions
                  </span>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-[#71717A] hover:text-[#FF5500] transition-colors"
                  >
                    @{sections?.hero?.content?.github_value || 'ghiffa08'}
                  </a>
                </div>

                <div className="w-full overflow-hidden">
                  <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px] sm:gap-[3.5px]">
                    {CONTRIBUTION_MATRIX.map((col, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px] sm:gap-[3.5px]">
                        {col.map((lvl, dIdx) => (
                          <div
                            key={dIdx}
                            className={`aspect-square w-full rounded-full ${LEVEL_COLORS[lvl]}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1.5 text-[10.5px] font-mono text-[#71717A]">
                  <span>Less</span>
                  {LEVEL_COLORS.map((cls, i) => (
                    <span key={i} className={`w-2 h-2 rounded-full ${cls}`} />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </ScrollReveal>
          </main>

          {/* ─── 10. INSTAGRAM JOURNAL SECTION (100% Real API via useInstagramFeed + Supabase landing_sections.instagram) ─── */}
          {(sections?.instagram || DEFAULT_LANDING_SECTIONS.instagram)?.is_active !== false && (
            <div className="border-t border-dashed border-gray-200 overflow-x-clip">
              <InstagramPostsSection
                sectionData={sections?.instagram || DEFAULT_LANDING_SECTIONS.instagram}
              />
            </div>
          )}

          {/* ─── 11. COMMUNICATION MATTERS CTA SECTION (100% from Supabase landing_sections.cta) ─── */}
          {(sections?.cta || DEFAULT_LANDING_SECTIONS.cta)?.is_active !== false && (
            <div className="border-t border-dashed border-gray-200 overflow-x-clip">
              <CommunicationCtaSection
                emailAddress={emailAddress}
                onOpenContact={openContactModal}
                sectionData={sections?.cta || DEFAULT_LANDING_SECTIONS.cta}
              />
            </div>
          )}

          {/* ─── 12. SIGNATURE DESKTOP SUNSET FOOTER (100% from Supabase landing_sections.footer) ─── */}
          {(sections?.footer || DEFAULT_LANDING_SECTIONS.footer)?.is_active !== false && (
            <div className={isSimulatedFrame ? 'rounded-b-[30px] overflow-hidden' : ''}>
              <PortfolioFooter
                emailAddress={emailAddress}
                onOpenContact={openContactModal}
                sectionData={sections?.footer || DEFAULT_LANDING_SECTIONS.footer}
              />
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={closeContactModal}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleFormSubmit}
        formSent={formSent}
        isSubmitting={isSubmittingContact}
        errorMessage={contactErrorMessage}
      />

      <CertificateModal item={certModalItem} onClose={() => setCertModalItem(null)} />

      {/* Viewport Switcher */}
      {renderDemoSwitcherBar()}
    </div>
  );
}
