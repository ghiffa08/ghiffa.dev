import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { ArticleRepository } from '../../../repositories/ArticleRepository';

export function WorksHeader({ currentTitle, showBack = false, emailAddress }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const email = emailAddress || 'hello@ghiffa.dev';

  const navItems = [
    { label: 'Works', href: '/works' },
    { label: 'Articles', href: '/articles' },
    { label: 'About', href: '/#about' },
    { label: 'Links', href: '/links', externalApp: true },
  ];

  const prefetchIfArticles = (href) => {
    if (href === '/articles') ArticleRepository.getAllArticles().catch(() => {});
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white md:bg-white/95 md:backdrop-blur-md border-b border-gray-100/80 text-[#111111] transition-colors">
      <div className="w-full site-shell h-[64px] sm:h-[72px] flex items-center justify-between">
        {/* Brand & Breadcrumb */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <Link
            to="/"
            className="text-[18px] sm:text-[20px] font-bold tracking-tight leading-none text-[#111111] hover:opacity-80 transition-opacity select-none"
          >
            ghiffa.dev
          </Link>
          <span className="text-gray-300 text-sm">/</span>
          <Link
            to="/works"
            className="text-xs sm:text-[13px] text-gray-500 hover:text-black transition-colors font-medium"
          >
            Works
          </Link>
          {currentTitle && (
            <>
              <span className="hidden lg:inline text-gray-300 text-sm">/</span>
              <span className="hidden lg:inline text-xs text-gray-400 truncate max-w-[200px]">
                {currentTitle}
              </span>
            </>
          )}
        </div>

        {/* Desktop & Tablet Sitelinks Navigation */}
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
                onMouseEnter={() => prefetchIfArticles(item.href)}
                onTouchStart={() => prefetchIfArticles(item.href)}
                className={`transition-colors ${
                  item.href === '/works' ? 'text-[#141414] font-semibold' : 'text-[#52525B] hover:text-[#141414]'
                }`}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        {/* Action Controls & Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showBack && (
            <Link
              to="/works"
              className="inline-flex items-center gap-1.5 text-xs text-gray-600 hover:text-black px-3 py-1.5 rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">All Works</span>
            </Link>
          )}

          <a
            href={`mailto:${email}`}
            className="site-contact bg-[#18181B] text-white hover:bg-[#2a2a2a] transition-colors active:scale-95 cursor-pointer shadow-xs"
          >
            Let&apos;s talk
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-black transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-3 text-sm font-medium animate-in slide-in-from-top-2 duration-200"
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
                onTouchStart={() => prefetchIfArticles(item.href)}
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
}
export default WorksHeader;
