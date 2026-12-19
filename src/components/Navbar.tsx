import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, LocalizedContent, siteConfig } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  navContent: LocalizedContent['nav'];
}

export function Navbar({ lang, onToggleLang, navContent }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08090C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#F3F5F8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
        >
          {siteConfig.brandName}
          <span className="text-[#38BDF8]">.</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {navContent.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#9BA3B4] transition-colors duration-150 hover:text-[#F3F5F8] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#38BDF8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="flex items-center rounded-lg border border-white/[0.1] bg-[#101217] p-0.5"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onToggleLang('es')}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                lang === 'es'
                  ? 'bg-[#38BDF8] text-[#08090C] font-semibold'
                  : 'text-[#9BA3B4] hover:text-[#F3F5F8]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                lang === 'en'
                  ? 'bg-[#38BDF8] text-[#08090C] font-semibold'
                  : 'text-[#9BA3B4] hover:text-[#F3F5F8]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contacto"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#08090C] transition-colors duration-150 hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
          >
            {navContent.contactCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? navContent.menuCloseLabel : navContent.menuOpenLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#101217] text-[#F3F5F8] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0D12] px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navContent.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#C5CCD9] transition-colors hover:bg-white/[0.04] hover:text-[#F3F5F8]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#08090C] transition-colors hover:bg-[#7DD3FC]"
            >
              {navContent.contactCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
