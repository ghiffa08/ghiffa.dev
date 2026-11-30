import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  SlidersHorizontal
} from 'lucide-react';
import { useSupabaseSingle, useSupabaseList } from '../hooks/useSupabaseData';
import { ContactRepository } from '../repositories/ContactRepository';
import { LandingContentRepository, DEFAULT_LANDING_SECTIONS } from '../repositories/LandingContentRepository';
import { SEO } from '../components/atoms/SEO';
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
  PeaceHandSticker,
  EarthSticker,
  WorkFolderSticker,
  ChipMascotSticker,
  SparkleStarSticker
} from '../components/atoms/StickerCharacters';

// Desktop Certificate Paper & Glossy Coating Textures
const FIBER_NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.35 0 0 0 0 0.3 0 0 0 0 0.22 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E")`;
const COTTON_MOTTLE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.018 0.06' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.48 0 0 0 0 0.35 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23m)'/%3E%3C/svg%3E")`;
const COAT_GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.6' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.4 0 0 0 0 0.35 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

const CheckItem = ({ children }) => (
  <li className="flex items-start gap-2 text-[12.5px] sm:text-[13px] text-white/90 leading-snug">
    <span className="mt-[1px] w-4 h-4 shrink-0 rounded-full bg-white text-[#FF5500] shadow-[0_1px_3px_rgba(0,0,0,0.15)] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" stroke="#FF5500" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
    <span>{children}</span>
  </li>
);

const StackTile = ({ icon, label, rotate }) => (
  <div className="flex flex-col items-center gap-1.5">
    <div
      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white text-[#141414] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.22),inset_0_-2px_0_rgba(0,0,0,0.06)] flex items-center justify-center transition-transform duration-300 ${rotate}`}
    >
      <img src={icon} alt={label} className="w-7 h-7 sm:w-8 sm:h-8 select-none pointer-events-none" loading="lazy" />
    </div>
    <span className="text-[11px] font-medium text-white/90 tracking-wide">{label}</span>
  </div>
);

// Fallback Data matching Portfolio.jsx
const fallbackExperiences = [
  {
    id: 'exp-0',
    period: '2026 — Present',
    year: '2026',
    role: 'Technical Intern Staff',
    company: 'PT. BRIMO Technology, Inc. (Taiwan)',
    quote: 'Contributing to technical engineering operations, software-hardware system integration, and enterprise technology solutions.',
    order_index: 1
  },
  {
    id: 'exp-1',
    period: '2024 — 2025',
    year: '2025',
    role: 'Web Developer',
    company: 'PT. Bengkel Aplikasi Nusantara',
    quote: 'Built dynamic enterprise web modules, optimized internal REST APIs, and managed production database architecture.',
    order_index: 2
  },
  {
    id: 'exp-2',
    period: '2024',
    year: '2024',
    role: 'Web Developer & System Designer',
    company: 'LSP-P1 SMKN 2 Kuningan',
    quote: 'Designed and engineered an online professional certification management platform and portfolio assessment workflow.',
    order_index: 3
  },
  {
    id: 'exp-3',
    period: '2023',
    year: '2023',
    role: 'Website Developer',
    company: 'PT BPR Raksa Wacana Agri Purnama',
    quote: 'Built banking digitization platforms for online account opening, credit applications, and automated credit eligibility analysis.',
    order_index: 4
  }
];

const fallbackProjects = [
  {
    id: 'proj-1',
    title: 'Kredit Raksa Analytica',
    short_title: 'Kredit Raksa',
    category: 'Fintech Platform',
    year: '2025',
    quote: 'Automated banking credit eligibility & precision financial ratio analysis engine for rural banking.',
    description:
      'Otomatisasi Analisis Kelayakan Kredit yang Presisi dan Objektif berbasis algoritma rasio finansial terintegrasi.',
    tech_stack: ['Laravel', 'PHP', 'MySQL', 'System Design'],
    image_url:
      'https://myciozcwwvziuqlqxhpq.supabase.co/storage/v1/object/public/portfolio-media/projects/0.2161669911915305.avif',
    link: 'https://e-digital-bank.rwap.co.id/'
  },
  {
    id: 'proj-2',
    title: 'Digital Bank Raksa',
    short_title: 'Digital Bank',
    category: 'Enterprise Banking',
    year: '2024',
    quote: 'Modern digital banking portal for customer onboarding, digital credit filing, and deposit placements.',
    description:
      'Sistem perbankan online modern untuk penanganan pengaduan nasabah, pengajuan kredit secara digital, serta pembukaan rekening.',
    tech_stack: ['PHP', 'Laravel', 'MySQL', 'TailwindCSS'],
    image_url:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783668568/cpezjuo93lqirexqkvzb.png',
    link: 'https://e-digital-bank.rwap.co.id/'
  },
  {
    id: 'proj-3',
    title: 'Harta Karun Angka RPG',
    short_title: 'Harta Karun Angka',
    category: 'Game Dev & IP',
    year: '2024',
    quote: 'Interactive RPG math-education game registered as official Intellectual Property under DGIP Indonesia.',
    description:
      'Interactive RPG math-education game registered as official Intellectual Property (Hak Cipta) under DGIP Indonesia.',
    tech_stack: ['Game Dev', 'EdTech', 'RPG Design', 'DGIP Copyright'],
    image_url:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1784846871/kuoufsejrp60iwgrowbo.png',
    link: '#'
  }
];

const fallbackArticles = [
  {
    id: 'art-1',
    title: 'Welcome to ghiffa.dev',
    short_title: 'Welcome to ghiffa.dev',
    slug: 'welcome-to-ghiffa.dev',
    year: '2026',
    quote: 'A quick dive into who I am, the architectural design vibes, and the tech stack running the show.',
    cover_image:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786879160/oslgl5w432fjmnojpeqj.png',
    read_time: '3 min read'
  },
  {
    id: 'art-2',
    title: 'Menyambut Skillstreak.web.id: Platform Belajar Coding Interaktif',
    short_title: 'Skillstreak.web.id',
    slug: 'menyambut-skillstreak-web-id-beta',
    year: '2026',
    quote: 'Versi Beta segera hadir untuk mengubah cara kita belajar software engineering secara visual.',
    cover_image:
      'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1786878850/oydozz6hekvhctyio9yg.png',
    read_time: '4 min read'
  },
  {
    id: 'art-3',
    title: 'Scalable Design Systems for Modern Enterprises',
    short_title: 'Scalable Design Systems',
    slug: 'scalable-design-systems',
    year: '2025',
    quote: 'Unifying design tokens, Figma libraries, and production React components to ship twice as fast.',
    cover_image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    read_time: '5 min read'
  }
];

const fallbackCertificates = [
  {
    id: 'cert-1',
    title: 'BNSP Software Development Certified',
    short_title: 'BNSP Software Engineer',
    institution: 'Badan Nasional Sertifikasi Profesi',
    period: '2024',
    badge: 'CERTIFIED',
    tag: 'CRT',
    quote: 'National competency standard certification for professional software engineering operations.',
    image: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783626185/dbbffblvvangiizxkudh.jpg',
    document_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783626185/dbbffblvvangiizxkudh.jpg'
  },
  {
    id: 'cert-2',
    title: 'Hak Cipta (HAKI) Game Edukasi Harta Karun Angka',
    short_title: 'Hak Cipta (HAKI) Game RPG',
    institution: 'Kemenkumham RI (DGIP Indonesia)',
    period: '2024',
    badge: 'COPYRIGHT IP',
    tag: 'HAK',
    quote: 'Official intellectual property registration for original educational RPG game design & source code.',
    image: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783713349/qx9gf4vizsixumclht13.jpg',
    document_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783713349/qx9gf4vizsixumclht13.jpg'
  },
  {
    id: 'cert-3',
    title: 'Pilmapres — Outstanding Student Selection',
    short_title: 'Pilmapres Outstanding Student',
    institution: 'Universitas Kuningan',
    period: '2025',
    badge: 'HONOR',
    tag: 'CRT',
    quote: 'Recognized for exemplary academic and applied technological innovation across university faculties.',
    image: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714135/f2p9oyiqe0hvurgsevhx.jpg',
    document_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1783714135/f2p9oyiqe0hvurgsevhx.jpg'
  },
  {
    id: 'cert-4',
    title: 'National Business Plan Competition Winner',
    short_title: 'Business Plan Winner',
    institution: 'National University Entrepreneurship',
    period: '2025',
    badge: 'HONOR',
    tag: 'CRT',
    quote: 'First-place business model and technology feasibility roadmap for digital health tech innovations.',
    image: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1790349503/o6nrysdsqeq6qmcrbouh.jpg',
    document_url: 'https://res.cloudinary.com/tabpnp3a/image/upload/f_auto,q_auto/v1790349503/o6nrysdsqeq6qmcrbouh.jpg'
  }
];

// Clean 22-column contribution matrix matching portfolios.here / louisavisse.com proportions
const CONTRIBUTION_WEEKS = 22;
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

export default function DemoAdaptivePage() {
  const navigate = useNavigate();

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 390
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
    if (previewMode !== 'auto') return previewMode;
    if (windowWidth >= 1024) return 'desktop';
    if (windowWidth >= 768) return 'tablet';
    return 'mobile';
  }, [previewMode, windowWidth]);

  // Supabase data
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

  // Active Category Tab
  const [activeTab, setActiveTab] = useState('works'); // 'works' | 'certs' | 'services' | 'writing'

  // Focused Item Index for each section (Portfolios.here dynamic spotlight)
  const [selectedWorkIdx, setSelectedWorkIdx] = useState(0);
  const [selectedCertIdx, setSelectedCertIdx] = useState(0);
  const [selectedArticleIdx, setSelectedArticleIdx] = useState(0);

  const [copiedEmail, setCopiedEmail] = useState(false);

  // Modals
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactErrorMessage, setContactErrorMessage] = useState('');
  const [certModalItem, setCertModalItem] = useState(null);

  const emailAddress = info?.email || 'hello@ghiffa.dev';
  const fullName = info?.full_name || info?.name || 'Haikal Jibran Al-Ghiffarry';
  const roleTitle = info?.role || 'Fullstack Developer & IoT Engineer';

  const projectsList = useMemo(() => {
    if (Array.isArray(supabaseProjects) && supabaseProjects.length > 0) {
      return supabaseProjects.map((p, i) => ({
        ...p,
        quote: p.description || fallbackProjects[i % fallbackProjects.length].quote,
        short_title: p.title
      }));
    }
    return fallbackProjects;
  }, [supabaseProjects]);

  const experiencesList =
    Array.isArray(supabaseExperiences) && supabaseExperiences.length > 0
      ? supabaseExperiences
      : fallbackExperiences;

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

  const articlesList = useMemo(() => {
    if (Array.isArray(supabaseArticles) && supabaseArticles.length > 0) {
      const published = supabaseArticles.filter((a) => a.status === 'published' || !a.status);
      if (published.length > 0) {
        return published.map((a, i) => ({
          ...a,
          quote: a.description || fallbackArticles[i % fallbackArticles.length].quote,
          short_title: a.title
        }));
      }
    }
    return fallbackArticles;
  }, [supabaseArticles]);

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
        short_title: item.title,
        institution: item.institution || 'Verified Credential',
        period: item.period || 'Verified',
        badge: item.badge || (item.type === 'honor' ? 'HONOR' : 'CERTIFIED'),
        tag:
          titleLower.includes('ciptaan') || titleLower.includes('haki') || item.type === 'haki'
            ? 'HAK'
            : 'CRT',
        quote: item.institution || 'Verified Credential & Proof of Execution',
        image: imgUrl,
        document_url: docUrl,
        type: item.type
      });
    });

    list.sort((a, b) => (a.order_index ?? 999) - (b.order_index ?? 999));
    return list.length > 0 ? list : fallbackCertificates;
  }, [supabaseQualifications]);

  // Portfolios.here Interactive Spotlight Scroller Refs
  const stickyCardRef = useRef(null);
  const tabSwitcherRef = useRef(null);
  const isClickingRef = useRef(false);
  const rafIdRef = useRef(null);

  // Preload preview images for instant zero-lag switching
  useEffect(() => {
    const urlsToPreload = [
      ...projectsList.map((p) => p.image_url),
      ...certificatesList.map((c) => c.image),
      ...articlesList.map((a) => a.cover_image)
    ].filter(Boolean);

    urlsToPreload.slice(0, 20).forEach((url) => {
      const img = new Image();
      img.src = getOptimizedImageUrl(url, 700);
    });
  }, [projectsList, certificatesList, articlesList]);

  // Portfolios.here Automatic Scroll Detection:
  // As the user scrolls through the list, detect which item passes the focal line
  // right beneath the sticky preview card, and automatically update the active spotlight!
  useEffect(() => {
    if (effectiveTier === 'desktop') return;

    const currentList =
      activeTab === 'works'
        ? projectsList
        : activeTab === 'certs'
        ? certificatesList
        : activeTab === 'writing'
        ? articlesList
        : [];

    if (!currentList || currentList.length === 0) return;

    const checkScrollFocus = () => {
      if (isClickingRef.current) return;

      const stickyEl = stickyCardRef.current;
      const stickyBottom = stickyEl ? stickyEl.getBoundingClientRect().bottom : 300;
      // Focal threshold line right below sticky preview card
      const focalY = stickyBottom + 50;

      // Check if user has scrolled near the bottom of page
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 40) {
        const lastIdx = currentList.length - 1;
        if (activeTab === 'works') setSelectedWorkIdx(lastIdx);
        else if (activeTab === 'certs') setSelectedCertIdx(lastIdx);
        else if (activeTab === 'writing') setSelectedArticleIdx(lastIdx);
        return;
      }

      let activeIdx = 0;
      for (let i = 0; i < currentList.length; i++) {
        const rowEl = document.getElementById(`${activeTab}-row-${i}`);
        if (rowEl) {
          const rect = rowEl.getBoundingClientRect();
          if (rect.top <= focalY) {
            activeIdx = i;
          }
        }
      }

      if (activeTab === 'works') {
        setSelectedWorkIdx((prev) => (prev !== activeIdx ? activeIdx : prev));
      } else if (activeTab === 'certs') {
        setSelectedCertIdx((prev) => (prev !== activeIdx ? activeIdx : prev));
      } else if (activeTab === 'writing') {
        setSelectedArticleIdx((prev) => (prev !== activeIdx ? activeIdx : prev));
      }
    };

    const onScroll = () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(checkScrollFocus);
    };

    checkScrollFocus();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [activeTab, effectiveTier, projectsList, certificatesList, articlesList]);

  const handleItemClick = (tabType, idx) => {
    isClickingRef.current = true;
    if (tabType === 'works') setSelectedWorkIdx(idx);
    else if (tabType === 'certs') setSelectedCertIdx(idx);
    else if (tabType === 'writing') setSelectedArticleIdx(idx);

    const rowEl = document.getElementById(`${tabType}-row-${idx}`);
    const stickyEl = stickyCardRef.current;
    if (rowEl && stickyEl) {
      const stickyBottom = stickyEl.getBoundingClientRect().bottom;
      const rowTop = rowEl.getBoundingClientRect().top;
      const offset = rowTop - (stickyBottom + 16);
      window.scrollBy({ top: offset, behavior: 'smooth' });
    }

    setTimeout(() => {
      isClickingRef.current = false;
    }, 600);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabSwitcherRef.current) {
      const rect = tabSwitcherRef.current.getBoundingClientRect();
      if (rect.top < 60) {
        const topOffset = window.scrollY + rect.top - 64;
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
      }
    }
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
        topic: modalTopic || 'Adaptive Demo Inquiry',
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

  const isTabletTier = effectiveTier === 'tablet';

  // Floating Viewport Switcher
  const renderDemoSwitcherBar = () => (
    <div className="fixed bottom-3.5 right-3.5 z-[120] select-none">
      {switcherOpen ? (
        <div className="flex items-center gap-1 bg-[#141414]/95 text-white p-1.5 rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.25)] border border-white/15 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150">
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
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#FF5500] text-white font-semibold'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{mode.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSwitcherOpen(false)}
            className="p-1.5 rounded-full text-gray-400 hover:text-white cursor-pointer"
            aria-label="Close viewport switcher"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setSwitcherOpen(true)}
          className="h-8 px-2.5 rounded-full bg-[#141414]/85 hover:bg-[#141414] text-white/90 shadow-md border border-white/10 backdrop-blur-md flex items-center gap-1.5 text-[10.5px] font-mono cursor-pointer transition-all"
          title="Switch Adaptive Viewport"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
          <SlidersHorizontal className="w-3 h-3" />
          <span className="capitalize">{effectiveTier}</span>
        </button>
      )}
    </div>
  );

  // Desktop tier renders the exact Desktop Portfolio
  if (effectiveTier === 'desktop') {
    return (
      <div className="relative">
        <Portfolio />
        {renderDemoSwitcherBar()}
      </div>
    );
  }

  const isSimulatedFrame =
    (previewMode === 'mobile' && windowWidth >= 768) ||
    (previewMode === 'tablet' && windowWidth >= 1024);

  const previewContainerClass =
    previewMode === 'mobile' && windowWidth >= 768
      ? 'max-w-[420px] mx-auto my-6 rounded-[36px] border-[6px] border-[#18181B] shadow-[0_24px_64px_rgba(0,0,0,0.14)] bg-white overflow-hidden'
      : previewMode === 'tablet' && windowWidth >= 1024
      ? 'max-w-[820px] mx-auto my-6 rounded-[32px] border-[6px] border-[#18181B] shadow-[0_24px_64px_rgba(0,0,0,0.14)] bg-white overflow-hidden'
      : 'w-full bg-white min-h-screen';

  const tabs = [
    { id: 'works', label: 'Works', count: projectsList.length },
    { id: 'certs', label: 'Credentials', count: certificatesList.length },
    { id: 'services', label: 'Services', count: 3 },
    { id: 'writing', label: 'Writing', count: articlesList.length }
  ];

  // Active item in spotlight
  const activeWork = projectsList[selectedWorkIdx] || projectsList[0];
  const activeCert = certificatesList[selectedCertIdx] || certificatesList[0];
  const activeArticle = articlesList[selectedArticleIdx] || articlesList[0];

  return (
    <div
      className={`min-h-screen font-sans antialiased selection:bg-[#FF5500] selection:text-white text-[#141414] ${
        isSimulatedFrame ? 'bg-[#F4F4F5] py-2' : 'bg-white'
      }`}
    >
      <SEO
        title="Haikal Jibran Al-Ghiffarry | Portfolios.here Adaptive UI"
        description="Official portfolio of Haikal Jibran Al-Ghiffarry (ghiffa.dev). Fullstack Web Developer & IoT Engineer."
        url="https://ghiffa.dev/demo"
      />

      <div className={previewContainerClass}>
        {/* ─── MINIMAL TOP BAR ─── */}
        <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-[740px] mx-auto px-5 h-14 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[16px] font-bold tracking-[-0.03em] text-[#141414] select-none"
            >
              <span>ghiffa.dev</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openContactModal('Header Inquiry')}
                className="h-8 px-3.5 rounded-full bg-[#141414] hover:bg-[#27272A] text-white text-[11.5px] font-medium transition-colors cursor-pointer"
              >
                Let&apos;s talk
              </button>
            </div>
          </div>
        </header>

        {/* ─── MAIN ADAPTIVE CONTENT ─── */}
        <main className="max-w-[740px] mx-auto px-5 pt-4 pb-14 space-y-6">
          {/* ── 0. HERO FLUID CANVAS BANNER (akoder.xyz inspired fluid dithered wave + Figma blueprint) ── */}
          <HeroCanvasBanner />

          {/* ── 1. PROFILE IDENTITY (Overlapping avatar, name with peace sticker, location with rotating earth) ── */}
          <div className="space-y-3.5 -mt-2">
            <div className="flex items-end gap-3.5 sm:gap-4">
              {/* Profile Avatar overlapping bottom edge of banner with clean white ring */}
              <div className="relative shrink-0 select-none -mt-8 sm:-mt-10 ml-1">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFF2EB] ring-4 ring-white shadow-md overflow-hidden">
                  <img
                    src="/id-card-front.png"
                    alt={fullName}
                    className="w-full h-full object-cover object-[50%_22%] scale-[1.45]"
                  />
                </div>
                <span
                  className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white"
                  title="Available for projects & full-time roles"
                />
              </div>
            </div>

            {/* Name, Peace Hand Sticker & Location Row */}
            <div className="space-y-1 pt-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <div className="flex items-center gap-1.5 text-[21px] sm:text-[25px] font-bold tracking-[-0.03em] text-[#141414] leading-tight">
                  <span>{fullName}</span>
                  <PeaceHandSticker className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-gray-300 hidden sm:inline-block" />

                {/* Location with interactive rotating Earth Sticker */}
                <button
                  type="button"
                  onClick={() => openContactModal('Location Inquiry')}
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-gray-500 hover:text-[#141414] transition-colors cursor-pointer select-none"
                >
                  <EarthSticker className="w-4 h-4" />
                  <span className="font-sans">Kuningan, Indonesia</span>
                </button>
              </div>

              <p className="text-[13px] sm:text-[14px] font-mono text-gray-500 font-normal">
                {roleTitle}
              </p>
            </div>
          </div>

          {/* ── 2. CONCISE BIO & QUICK ACTIONS (akoder.xyz clean modern typography) ── */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-[17px] sm:text-[19px] font-bold tracking-tight text-[#141414] leading-[1.3] text-balance">
                <span>Building systems bridging</span>{' '}
                <span className="text-[#FF5500]">bits and atoms</span>.
              </h2>
              <p className="text-[13.5px] sm:text-[14.5px] text-[#52525B] leading-[1.65] font-normal">
                Turning ideas into production systems — shipping enterprise web platforms, fintech credit engines, and custom LoRa/PCB telemetry. Currently building{' '}
                <a
                  href="https://skillstreak.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141414] font-medium underline decoration-[#FF5500]/60 underline-offset-4 hover:decoration-[#FF5500] hover:text-[#FF5500] transition-colors"
                >
                  Skillstreak.id
                </a>
                .
              </p>
            </div>

            {/* Symmetrical 2-Button Action Row */}
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() => openContactModal('Direct Inquiry')}
                className="group h-10 px-4 rounded-xl bg-[#141414] hover:bg-[#27272A] text-white text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs active:scale-98"
              >
                <Mail className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Get in touch</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group h-10 px-4 rounded-xl bg-white hover:bg-gray-50 text-[#141414] border border-gray-200/90 text-[12.5px] font-mono font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs active:scale-98"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gray-400 transition-transform duration-200 group-hover:scale-110" />
                    <span className="truncate">{emailAddress}</span>
                  </>
                )}
              </button>
            </div>

            {/* Single-Row 4-Column Social Pills with micro-transitions */}
            <div className="grid grid-cols-4 gap-2">
              <a
                href="https://github.com/ghiffa08"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-9 px-2 rounded-xl border border-gray-200/85 bg-[#FAFAFA] hover:bg-white hover:border-gray-300 text-[12px] font-medium text-gray-700 hover:text-black flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-98"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/haikal-jibran-al-ghiffarry"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-9 px-2 rounded-xl border border-gray-200/85 bg-[#FAFAFA] hover:bg-white hover:border-gray-300 text-[12px] font-medium text-gray-700 hover:text-black flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-98"
              >
                <svg className="w-3.5 h-3.5 fill-[#0A66C2] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/haikaljibraan"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-9 px-2 rounded-xl border border-gray-200/85 bg-[#FAFAFA] hover:bg-white hover:border-gray-300 text-[12px] font-medium text-gray-700 hover:text-black flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-98"
              >
                <svg className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="url(#ig-grad)">
                  <defs>
                    <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span className="hidden min-[370px]:inline">Instagram</span>
                <span className="min-[370px]:hidden inline">IG</span>
              </a>

              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="group h-9 px-2 rounded-xl border border-gray-200/85 bg-[#FAFAFA] hover:bg-white hover:border-gray-300 text-[12px] font-mono font-medium text-gray-700 hover:text-black flex items-center justify-center gap-1 transition-all shadow-2xs active:scale-98"
              >
                <FileText className="w-3.5 h-3.5 text-gray-400 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>llms.txt</span>
              </a>
            </div>
          </div>

          {/* ── 3. SEGMENTED PILL TAB SWITCHER ── */}
          <div ref={tabSwitcherRef} className="pt-1">
            <div
              role="tablist"
              aria-label="Portfolio Sections"
              className="grid grid-cols-4 gap-1 bg-[#F2F2F4] p-1 rounded-2xl"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab.id)}
                    className={`py-2 px-1.5 rounded-xl text-[12px] sm:text-[13px] transition-all cursor-pointer text-center ${
                      isActive
                        ? 'bg-white text-[#141414] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                        : 'text-gray-500 hover:text-gray-800 font-medium'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── 4. PORTFOLIOS.HERE INTERACTIVE SPOTLIGHT SCROLLER ── */}
          <div className="min-h-[460px] pt-1">
            {/* ══════ TAB 1: WORKS (portfolios.here focus card + dynamic scrolling list) ══════ */}
            {activeTab === 'works' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* ── WORKS SPOTLIGHT & LIST WRAPPER (Strictly confines sticky preview card to works list) ── */}
                <div className="relative space-y-4">
                  {/* ── SPOTLIGHT PREVIEW CARD (Sticky / Focus Header exactly like portfolios.here) ── */}
                  <div
                    ref={stickyCardRef}
                    className="sticky top-14 z-20 bg-white/98 backdrop-blur-md pt-2 pb-3.5 space-y-2.5 border-b border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.02)]"
                  >
                  {/* Framed Website Browser Card */}
                  <div
                    onClick={() => {
                      const slug = activeWork.slug || slugify(activeWork.title);
                      navigate(`/work/${slug}`);
                    }}
                    className="relative aspect-[16/9] max-h-[195px] sm:max-h-[240px] w-full rounded-2xl overflow-hidden bg-[#FAFAFA] border border-gray-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] cursor-pointer group transition-all"
                  >
                    {projectsList.map((proj, idx) => (
                      <img
                        key={proj.id || idx}
                        src={getOptimizedImageUrl(proj.image_url, 700)}
                        alt={proj.title}
                        className={`absolute inset-0 w-full h-full object-cover select-none transition-all duration-300 ease-out will-change-[opacity,transform] ${
                          idx === selectedWorkIdx
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                        }`}
                        loading="eager"
                      />
                    ))}
                  </div>

                  {/* Sign Head: "Meet {Title}" on left, "Visit Website ↗" on right */}
                  <div className="space-y-1 min-h-[58px]">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[16px] sm:text-[17px] font-bold text-[#141414] tracking-tight truncate">
                        <span className="text-gray-400 font-normal mr-1.5">Meet</span>
                        <span key={activeWork.id || activeWork.title} className="animate-in fade-in duration-200 inline-block">
                          {activeWork.short_title || activeWork.title}
                        </span>
                      </p>

                      {activeWork.link && activeWork.link !== '#' ? (
                        <a
                          href={activeWork.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[12.5px] sm:text-[13px] font-medium text-[#141414] hover:text-[#FF5500] inline-flex items-center gap-1 transition-colors shrink-0"
                        >
                          <span>Visit Website</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const slug = activeWork.slug || slugify(activeWork.title);
                            navigate(`/work/${slug}`);
                          }}
                          className="text-[12.5px] sm:text-[13px] font-medium text-[#141414] hover:text-[#FF5500] inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                        >
                          <span>View Case Study</span>
                          <span aria-hidden="true">↗</span>
                        </button>
                      )}
                    </div>

                    {/* Tagline / quote exactly like portfolios.here */}
                    <p
                      key={`quote-${activeWork.id || activeWork.title}`}
                      className="text-[12.5px] sm:text-[13px] text-[#52525B] leading-[1.5] font-normal italic line-clamp-2 animate-in fade-in duration-200"
                    >
                      &ldquo;{activeWork.quote || activeWork.description}&rdquo;
                    </p>
                  </div>
                </div>

                {/* ── FOCUS LIST (Active item crisp black; inactive items dimmed with soft focus) ── */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold">
                      All Works &amp; Engineering Builds
                    </span>
                    <WorkFolderSticker year="2026" />
                  </div>

                  <div className="divide-y divide-gray-100">
                    {projectsList.map((proj, idx) => {
                      const isSelected = idx === selectedWorkIdx;
                      return (
                        <div
                          key={proj.id || idx}
                          id={`works-row-${idx}`}
                          onClick={() => handleItemClick('works', idx)}
                          className={`py-3.5 transition-all duration-300 ease-out cursor-pointer select-none group border-b border-gray-100 last:border-b-0 ${
                            isSelected
                              ? 'opacity-100 translate-x-1.5 pl-1.5'
                              : 'opacity-35 hover:opacity-70 translate-x-0'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <h3
                                  className={`text-[15.5px] tracking-tight leading-snug transition-colors duration-200 ${
                                    isSelected
                                      ? 'font-bold text-[#141414]'
                                      : 'font-medium text-gray-500 group-hover:text-black'
                                  }`}
                                >
                                  {proj.title}
                                </h3>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-[#FF5500] transition-all duration-300 ${
                                    isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                  }`}
                                />
                              </div>
                              <p
                                className={`text-[13px] leading-relaxed line-clamp-2 transition-colors duration-200 ${
                                  isSelected ? 'text-gray-600 font-normal' : 'text-gray-400 font-light'
                                }`}
                              >
                                &ldquo;{proj.quote || proj.description}&rdquo;
                              </p>
                            </div>

                            <div className="shrink-0 text-right">
                              <span
                                className={`block text-[12px] font-mono transition-colors duration-200 ${
                                  isSelected ? 'text-[#141414] font-semibold' : 'text-gray-400'
                                }`}
                              >
                                {proj.year || '2024'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

                {/* ── SKILLSTREAK BANNER (Exact Desktop Theme & Aesthetic) ── */}
                <div className="mt-5 space-y-2 select-none">
                  <div className="relative rounded-3xl bg-gradient-to-b from-white via-[#FFFDFB] to-[#FFF8F2] border border-black/[0.08] shadow-[0_10px_30px_rgba(255,85,0,0.06)] overflow-hidden p-5 sm:p-7">
                    {/* Top ambient orange blur accent */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

                    <div className="relative z-10 space-y-4">
                      {/* Figma Dashed Bounding Box (Exact Desktop Signature) */}
                      <div className="relative inline-block border border-dashed border-gray-400 px-3.5 py-1.5 rounded-[1px] select-none self-start">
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

                        <h3 className="text-[22px] min-[360px]:text-[26px] sm:text-[32px] font-bold tracking-tight text-[#111111] leading-none">
                          {sections?.skillstreak?.title || 'skillstreak.id'}
                        </h3>
                      </div>

                      {/* Primary Bold Lead Text */}
                      <p className="text-[#18181B] text-[14.5px] sm:text-[16px] font-medium leading-[1.5] max-w-xl">
                        {sections?.skillstreak?.content?.heading ||
                          'The fastest path from zero to deployable engineer, built like a game and engineered for the real world.'}
                      </p>

                      {/* Secondary Description */}
                      <p className="text-[#666666] text-[12.5px] sm:text-[13px] leading-[1.6] max-w-lg">
                        {sections?.skillstreak?.content?.desc ||
                          'Most developers quit because learning feels like a grind with no visible progress. skillstreak.id changes the feedback loop with XP rewards, daily streak accountability, and real-time code evaluations.'}
                      </p>

                      {/* Fiery Skillstreak Orange Pill CTA Button */}
                      <div className="pt-1 flex items-center gap-3">
                        <a
                          href={sections?.skillstreak?.content?.cta_url || 'https://skillstreak.web.id'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#FF5500] hover:bg-[#E64D00] text-white text-[13px] font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-orange-600/25 transition-all duration-200 active:scale-95 cursor-pointer"
                        >
                          <span>{sections?.skillstreak?.content?.cta_text || 'Get Early Access'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Desktop Signature Dark MacBook Frame */}
                      <div className="pt-3 sm:pt-4 overflow-hidden pointer-events-none select-none">
                        <div className="w-full max-w-[440px] mx-auto">
                          {/* Dark MacBook Lid / Screen Frame */}
                          <div className="bg-[#0e0e10] p-2 sm:p-2.5 rounded-t-[14px] sm:rounded-t-[18px] border-2 border-[#262628] shadow-2xl relative">
                            {/* Camera Notch */}
                            <div className="w-10 sm:w-12 h-1.5 sm:h-2 bg-[#0e0e10] mx-auto rounded-b-md flex items-center justify-center -mt-1 mb-1 z-20 relative">
                              <div className="w-1 h-1 rounded-full bg-[#1c1c20]" />
                            </div>

                            {/* Screen with skillstreak-dekstop.webp */}
                            <div
                              className="w-full rounded-[6px] sm:rounded-[8px] overflow-hidden relative shadow-inner bg-[#141416]"
                              style={{ aspectRatio: '16/10' }}
                            >
                              <picture>
                                <source srcSet="/skillstreak-dekstop.webp" type="image/webp" />
                                <img
                                  src="/skillstreak-dekstop.png"
                                  alt="Skillstreak Desktop Platform"
                                  className="w-full h-full object-cover object-top select-none pointer-events-none"
                                  loading="lazy"
                                />
                              </picture>
                            </div>
                          </div>

                          {/* Laptop Base / Deck with center thumb indent */}
                          <div
                            className="h-[12px] sm:h-[15px] -mx-1.5 sm:-mx-2 rounded-b-[12px] sm:rounded-b-[14px] border-t border-[#303034] shadow-md flex items-center justify-center relative z-10"
                            style={{ background: 'linear-gradient(to bottom, #242426 0%, #151517 100%)' }}
                          >
                            <div className="w-10 sm:w-12 h-1 rounded-full bg-[#08080a]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subtext below card (matching desktop) */}
                  <p className="text-[11.5px] text-gray-500 font-medium pl-1 leading-relaxed">
                    * Early members receive Founder Badge + lifetime discounted access on skillstreak.id
                  </p>
                </div>
              </div>
            )}

            {/* ══════ TAB 2: CREDENTIALS & CERTIFICATIONS (portfolios.here scrolling spotlight) ══════ */}
            {activeTab === 'certs' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* ── SPOTLIGHT PREVIEW CARD FOR CREDENTIALS ── */}
                <div
                  ref={stickyCardRef}
                  className="sticky top-14 z-20 bg-white/98 backdrop-blur-md pt-2 pb-3.5 space-y-2.5 border-b border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.02)]"
                >
                  {/* Full Landscape Certificate Sheet with Desktop Glossy Coating & Textures */}
                  <div
                    onClick={() => setCertModalItem(activeCert)}
                    className="relative aspect-[1.414/1] w-full rounded-2xl overflow-hidden bg-[#FBF8F1] border border-black/8 cursor-pointer group transition-all select-none"
                    style={{
                      boxShadow:
                        '0 2px 4px rgba(60,45,20,0.06), 0 8px 22px -4px rgba(60,45,20,0.16), 0 22px 38px -14px rgba(0,0,0,0.20)'
                    }}
                  >
                    {/* Stacked Full Landscape Certificate Document Images (100% complete, uncropped, instant GPU crossfade) */}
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
                        loading="eager"
                      />
                    ))}

                    {/* Warm cotton-stock undertone */}
                    <div className="absolute inset-0 pointer-events-none mix-blend-multiply bg-[#F3E9D2] opacity-[0.20] z-20" />

                    {/* Cotton mottling texture (desktop CertPaper) */}
                    <div
                      className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.25] z-20"
                      style={{ backgroundImage: COTTON_MOTTLE, backgroundSize: '400px 400px' }}
                    />

                    {/* Paper fibres texture (desktop CertPaper) */}
                    <div
                      className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-[0.16] z-20"
                      style={{ backgroundImage: FIBER_NOISE, backgroundSize: '240px 240px' }}
                    />

                    {/* Micro coating grain (desktop GlossyBrochure) */}
                    <div
                      className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay z-20"
                      style={{ backgroundImage: COAT_GRAIN, backgroundSize: '160px 160px' }}
                    />

                    {/* Broad environment light reflection (top-left lit) */}
                    <div
                      className="absolute inset-0 pointer-events-none z-20"
                      style={{
                        background:
                          'linear-gradient(155deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.14) 25%, rgba(255,255,255,0) 45%, rgba(0,0,0,0) 72%, rgba(80,60,30,0.08) 100%)'
                      }}
                    />

                    {/* Sharp specular streak — sweeps across on active item change & on hover */}
                    <div
                      key={`streak-${selectedCertIdx}`}
                      className="absolute -inset-y-12 -left-[70%] w-[60%] pointer-events-none rotate-[20deg] z-20 animate-[certGloss_1s_cubic-bezier(0.22,1,0.36,1)_forwards] group-hover:translate-x-[360%] group-active:translate-x-[360%] transition-transform duration-1000"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.92) 50%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 100%)',
                        mixBlendMode: 'soft-light'
                      }}
                    />

                    {/* Static secondary glint on top-right */}
                    <div
                      className="absolute top-[6%] right-[-18%] w-[65%] h-[24%] pointer-events-none rotate-[-22deg] opacity-60 z-20"
                      style={{
                        background: 'radial-gradient(closest-side, rgba(255,255,255,0.50), rgba(255,255,255,0))'
                      }}
                    />

                    {/* Realistic paper edge bevel & highlight */}
                    <div
                      className="absolute inset-0 pointer-events-none rounded-2xl z-25"
                      style={{
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.95), inset 0 0 0 0.5px rgba(80,60,30,0.12), inset 0 0 18px rgba(120,95,50,0.08)'
                      }}
                    />

                    {/* Floating 'View Document ↗' pill inside certificate card */}
                    <div className="absolute bottom-3 right-3 z-30 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/75 text-white text-[11.5px] font-medium backdrop-blur-md shadow-sm transition-transform duration-200 group-hover:scale-105">
                        <span>View Document</span>
                        <span aria-hidden="true" className="text-[#FF5500]">↗</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── FOCUS LIST FOR CERTIFICATES ── */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold">
                      National Qualifications &amp; Intellectual Property
                    </span>
                    <SparkleStarSticker />
                  </div>

                  <div className="divide-y divide-gray-100">
                    {certificatesList.map((cert, idx) => {
                      const isSelected = idx === selectedCertIdx;
                      return (
                        <div
                          key={cert.id || idx}
                          id={`certs-row-${idx}`}
                          onClick={() => handleItemClick('certs', idx)}
                          className={`py-3.5 transition-all duration-300 ease-out cursor-pointer select-none group border-b border-gray-100 last:border-b-0 ${
                            isSelected
                              ? 'opacity-100 translate-x-1.5 pl-1.5'
                              : 'opacity-35 hover:opacity-70 translate-x-0'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <h3
                                  className={`text-[15px] tracking-tight leading-snug transition-colors duration-200 ${
                                    isSelected
                                      ? 'font-bold text-[#141414]'
                                      : 'font-medium text-gray-500 group-hover:text-black'
                                  }`}
                                >
                                  {cert.title}
                                </h3>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-[#FF5500] transition-all duration-300 ${
                                    isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                  }`}
                                />
                              </div>
                              <p
                                className={`text-[13px] leading-relaxed line-clamp-1 transition-colors duration-200 ${
                                  isSelected ? 'text-gray-600 font-normal' : 'text-gray-400 font-light'
                                }`}
                              >
                                &ldquo;{cert.quote}&rdquo;
                              </p>
                            </div>

                            <div className="shrink-0 text-right">
                              <span
                                className={`block text-[12px] font-mono transition-colors duration-200 ${
                                  isSelected ? 'text-[#141414] font-semibold' : 'text-gray-400'
                                }`}
                              >
                                {cert.period}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ══════ TAB 3: SERVICES & ENGINEERING CAPABILITIES ══════ */}
            {activeTab === 'services' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold">
                    Capabilities &amp; Specialized Engineering
                  </span>
                  <ChipMascotSticker />
                </div>
                <div
                  className={`grid gap-3.5 ${
                    isTabletTier ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {/* Card 1: Mobile App Services (Desktop Card 1) */}
                  <div className="bg-skillstreak-orange-grid text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs overflow-hidden group">
                    <div className="space-y-2">
                      <h3 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-white leading-tight">
                        {sections?.services?.content?.card1_title || 'Mobile app services'}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-white/85 leading-relaxed">
                        {sections?.services?.content?.card1_desc ||
                          'Crafting intuitive, responsive, and high-performance mobile applications across iOS & Android.'}
                      </p>
                      <ul className="space-y-2 pt-2">
                        <CheckItem>iOS &amp; Android from one codebase</CheckItem>
                        <CheckItem>Pixel-perfect UI &amp; smooth motion</CheckItem>
                        <CheckItem>Fast, offline-ready experience</CheckItem>
                        <CheckItem>Store deployment included</CheckItem>
                      </ul>
                    </div>
                    <div className="relative mt-4 -mb-2 flex justify-center">
                      <img
                        src="/mobile.svg"
                        alt="Mobile App Services Mockup"
                        width="200"
                        height="390"
                        className="w-[170px] sm:w-[190px] h-auto drop-shadow-xl select-none pointer-events-none translate-y-3 group-hover:translate-y-1 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Card 2: Web Development (Desktop Card 2) */}
                  <div className="bg-skillstreak-orange-grid text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs overflow-hidden group">
                    <div className="space-y-2">
                      <h3 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-white leading-tight">
                        {sections?.services?.content?.card2_title || 'Web development'}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-white/85 leading-relaxed">
                        {sections?.services?.content?.card2_desc ||
                          'Self-manageable websites & web apps on modern stacks — fast, secure, built to scale.'}
                      </p>
                    </div>
                    <div className="relative mt-5 -mb-2 flex justify-center">
                      <img
                        src="/dekstop.svg"
                        alt="Web Development Services Desktop Mockup"
                        width="300"
                        height="190"
                        className="w-full max-w-[270px] sm:max-w-[300px] h-auto drop-shadow-xl select-none pointer-events-none translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Card 3: Tech Stack (Desktop Card 3) */}
                  <div className="bg-skillstreak-orange-grid text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs">
                    <div className="space-y-2">
                      <h3 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-white leading-tight">
                        {sections?.services?.content?.stack_title || 'Built to ship. Made to last.'}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-white/85 leading-relaxed">
                        {sections?.services?.content?.stack_desc ||
                          'One engineer across the whole stack — app, web, and the hardware underneath.'}
                      </p>
                    </div>
                    <div className="pt-6 pb-2 flex items-end justify-around">
                      <StackTile icon={`${DEVICON}/flutter/flutter-original.svg`} label="Mobile" rotate="-rotate-[3deg]" />
                      <StackTile icon={`${DEVICON}/react/react-original.svg`} label="Web" rotate="rotate-[2deg]" />
                      <StackTile icon={`${DEVICON}/arduino/arduino-original.svg`} label="IoT" rotate="-rotate-[2deg]" />
                    </div>
                  </div>

                  {/* Card 4: IoT & Hardware Services (Desktop Card 4) */}
                  <div className="bg-skillstreak-orange-grid text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs">
                    <div className="space-y-2">
                      <h3 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-white leading-tight">
                        {sections?.services?.content?.card3_title || 'IoT & hardware services'}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-white/85 leading-relaxed">
                        {sections?.services?.content?.card3_desc ||
                          'Custom PCB schematic & layout, embedded firmware, sensor telemetry, and continuous support — from prototype to production.'}
                      </p>
                    </div>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white text-[#141414] hover:bg-white/95 shadow-md font-mono text-[11.5px] transition-all cursor-pointer active:scale-95"
                      >
                        <span className="font-semibold">{emailAddress}</span>
                        <span className="w-5 h-5 rounded-md bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center">
                          {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Career Experience & Milestones List */}
                <div className="space-y-2 pt-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-2">
                    Career Milestones &amp; Work History
                  </div>

                  <div className="divide-y divide-gray-100">
                    {experiencesList.map((exp, idx) => (
                      <div key={exp.id || idx} className="py-3.5 first:pt-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-0.5">
                            <h4 className="text-[15px] font-bold text-[#141414] leading-snug">
                              {exp.role}
                            </h4>
                            <p className="text-[13px] text-gray-600 font-medium">
                              {exp.company}
                            </p>
                            <p className="text-[12.5px] text-gray-400 leading-relaxed pt-0.5">
                              &ldquo;{exp.quote}&rdquo;
                            </p>
                          </div>
                          <span className="shrink-0 text-[11.5px] font-mono text-gray-400">
                            {exp.year || exp.period}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Background & Education */}
                <div className="space-y-2 pt-4 border-t border-gray-100">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-2">
                    Academic Background &amp; Education
                  </div>

                  <div className="divide-y divide-gray-100">
                    {educationList.map((edu, idx) => (
                      <div key={edu.id || idx} className="py-3 first:pt-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-0.5">
                            <h4 className="text-[14.5px] font-bold text-[#141414] leading-snug">
                              {edu.title}
                            </h4>
                            <p className="text-[13px] text-gray-600 font-medium">
                              {edu.institution}
                            </p>
                          </div>
                          <span className="shrink-0 text-[11.5px] font-mono text-gray-400">
                            {edu.period}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ══════ TAB 4: WRITING & JOURNAL (portfolios.here scrolling spotlight) ══════ */}
            {activeTab === 'writing' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* ── SPOTLIGHT PREVIEW CARD FOR ARTICLES ── */}
                <div
                  ref={stickyCardRef}
                  className="sticky top-14 z-20 bg-white/98 backdrop-blur-md pt-2 pb-3.5 space-y-2.5 border-b border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.02)]"
                >
                  <div
                    onClick={() => navigate(`/article/${activeArticle.slug}`)}
                    className="relative aspect-[16/9] max-h-[195px] sm:max-h-[240px] w-full rounded-2xl overflow-hidden bg-[#FAFAFA] border border-gray-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] cursor-pointer group transition-all"
                  >
                    {/* Stacked Pre-rendered Article Cover Images (instant GPU crossfade) */}
                    {articlesList.map((art, idx) => (
                      <img
                        key={art.id || idx}
                        src={getOptimizedImageUrl(art.cover_image, 700)}
                        alt={art.title}
                        className={`absolute inset-0 w-full h-full object-cover select-none transition-all duration-300 ease-out will-change-[opacity,transform] ${
                          idx === selectedArticleIdx
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[0.98] z-0 pointer-events-none'
                        }`}
                        loading="eager"
                      />
                    ))}
                  </div>

                  <div className="space-y-1 min-h-[58px]">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[16px] sm:text-[17px] font-bold text-[#141414] tracking-tight truncate">
                        <span className="text-gray-400 font-normal mr-1.5">Read</span>
                        <span key={activeArticle.id || activeArticle.title} className="animate-in fade-in duration-200 inline-block">
                          {activeArticle.short_title || activeArticle.title}
                        </span>
                      </p>

                      <Link
                        to={`/article/${activeArticle.slug}`}
                        className="text-[12.5px] sm:text-[13px] font-medium text-[#141414] hover:text-[#FF5500] inline-flex items-center gap-1 transition-colors shrink-0"
                      >
                        <span>Read Article</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>

                    <p
                      key={`quote-${activeArticle.id || activeArticle.title}`}
                      className="text-[12.5px] sm:text-[13px] text-[#52525B] leading-[1.5] font-normal italic line-clamp-2 animate-in fade-in duration-200"
                    >
                      &ldquo;{activeArticle.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* ── FOCUS LIST FOR ARTICLES ── */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-semibold mb-2">
                    Technical Insights &amp; Publications
                  </div>

                  <div className="divide-y divide-gray-100">
                    {articlesList.map((art, idx) => {
                      const isSelected = idx === selectedArticleIdx;
                      return (
                        <div
                          key={art.id || idx}
                          id={`writing-row-${idx}`}
                          onClick={() => handleItemClick('writing', idx)}
                          className={`py-3.5 transition-all duration-300 ease-out cursor-pointer select-none group border-b border-gray-100 last:border-b-0 ${
                            isSelected
                              ? 'opacity-100 translate-x-1.5 pl-1.5'
                              : 'opacity-35 hover:opacity-70 translate-x-0'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2">
                                <h3
                                  className={`text-[15px] tracking-tight leading-snug transition-colors duration-200 ${
                                    isSelected
                                      ? 'font-bold text-[#141414]'
                                      : 'font-medium text-gray-500 group-hover:text-black'
                                  }`}
                                >
                                  {art.title}
                                </h3>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-[#FF5500] transition-all duration-300 ${
                                    isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                  }`}
                                />
                              </div>
                              <p
                                className={`text-[13px] leading-relaxed line-clamp-1 transition-colors duration-200 ${
                                  isSelected ? 'text-gray-600 font-normal' : 'text-gray-400 font-light'
                                }`}
                              >
                                &ldquo;{art.quote}&rdquo;
                              </p>
                            </div>

                            <div className="shrink-0 text-right">
                              <span
                                className={`block text-[12px] font-mono transition-colors duration-200 ${
                                  isSelected ? 'text-[#141414] font-semibold' : 'text-gray-400'
                                }`}
                              >
                                {art.year || '2026'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── 5. ACTIVITY MATRIX (Portfolios.here / Louisavisse bottom block) ── */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between text-[12px] text-gray-500">
              <span className="font-mono text-gray-600 font-medium">
                <strong className="text-[#141414] font-bold font-mono">
                  {sections?.hero?.content?.github_contributions || '4,622+'}
                </strong>{' '}
                contributions in 2026
              </span>
              <a
                href={sections?.hero?.content?.github_url || 'https://github.com/ghiffa08'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-gray-400 hover:text-[#FF5500] transition-colors"
              >
                @{sections?.hero?.content?.github_value || 'ghiffa08'}
              </a>
            </div>

            <div className="w-full overflow-hidden">
              <div className="grid grid-cols-[repeat(22,minmax(0,1fr))] gap-[3.5px] sm:gap-[4px]">
                {CONTRIBUTION_MATRIX.map((col, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3.5px] sm:gap-[4px]">
                    {col.map((lvl, dIdx) => (
                      <div
                        key={dIdx}
                        className={`aspect-square w-full rounded-[2.5px] ${LEVEL_COLORS[lvl]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 text-[11px] text-gray-400">
              <span>Less</span>
              {LEVEL_COLORS.map((cls, i) => (
                <span key={i} className={`w-2.5 h-2.5 rounded-[2.5px] ${cls}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </main>

        {/* ─── 6. INSTAGRAM JOURNAL SECTION (Desktop Theme Aligned - Real API with useInstagramFeed) ─── */}
        {(sections?.instagram || DEFAULT_LANDING_SECTIONS.instagram)?.is_active !== false && (
          <InstagramPostsSection sectionData={sections?.instagram || DEFAULT_LANDING_SECTIONS.instagram} />
        )}

        {/* ─── 7. COMMUNICATION MATTERS CTA SECTION (Desktop Theme Aligned) ─── */}
        <CommunicationCtaSection
          emailAddress={emailAddress}
          onOpenContact={openContactModal}
          sectionData={sections?.cta || DEFAULT_LANDING_SECTIONS.cta}
        />

        {/* ─── 8. SIGNATURE DESKTOP THEME SUNSET FOOTER ─── */}
        <PortfolioFooter
          emailAddress={emailAddress}
          onOpenContact={openContactModal}
          sectionData={sections?.footer || DEFAULT_LANDING_SECTIONS.footer}
        />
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

      {/* Discreet Viewport Switcher */}
      {renderDemoSwitcherBar()}
    </div>
  );
}
