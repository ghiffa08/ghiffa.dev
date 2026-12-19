import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ProjectRepository } from '../../../repositories/ProjectRepository';
import { ArticleRepository } from '../../../repositories/ArticleRepository';

const prefetchRouteData = (href) => {
  if (href === '/works') ProjectRepository.prefetchProjects();
  else if (href === '/articles') ArticleRepository.getAllArticles().catch(() => {});
};

export const PortfolioHeader = React.memo(function PortfolioHeader({
  onOpenContact
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Works', href: '/works' },
    { label: 'Articles', href: '/articles' },
    { label: 'About', href: '/#about' },
    { label: 'Links', href: '/links', externalApp: true },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white md:bg-white/95 md:backdrop-blur-md border-b border-gray-100/80 text-[#111111]"
    >
      <div className="w-full site-shell h-[64px] sm:h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-[18px] sm:text-[20px] font-bold tracking-tight leading-none text-[#111111] hover:opacity-80 transition-opacity duration-300 select-none"
        >
          ghiffa.dev
        </Link>

        {/* Desktop & Tablet Sitelinks Navigation (Clean modern DM Sans) */}
        <nav aria-label="Main Navigation" className="site-nav hidden md:flex">
          {navItems.map((item) => (
            item.externalApp ? (
              <a
                key={item.label}
                href={item.href}
                className="text-[#52525B] hover:text-[#141414] transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onMouseEnter={() => prefetchRouteData(item.href)}
                onTouchStart={() => prefetchRouteData(item.href)}
                className="text-[#52525B] hover:text-[#141414] transition-colors"
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        {/* Right Action: Let's talk + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenContact('Header Inquiry')}
            className="site-contact bg-[#18181B] text-white hover:bg-[#2a2a2a] transition-colors active:scale-95 cursor-pointer shadow-xs"
          >
            Let&apos;s talk
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-black transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-white border-b border-gray-200 px-6 py-4 space-y-2 text-[14px] font-medium animate-in slide-in-from-top-2 duration-200"
        >
          {navItems.map((item) => (
            item.externalApp ? (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-gray-700 hover:text-[#FF5500] border-b border-gray-100 last:border-b-0"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onTouchStart={() => prefetchRouteData(item.href)}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-gray-700 hover:text-[#FF5500] border-b border-gray-100 last:border-b-0"
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>
      )}
    </header>
  );
});
