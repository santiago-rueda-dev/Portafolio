import { ArrowUp } from 'lucide-react';
import { Language, LocalizedContent, siteConfig } from '../data/content';

interface FooterProps {
  lang: Language;
  navLinks: LocalizedContent['nav']['links'];
  footer: LocalizedContent['footer'];
}

export function Footer({ lang, navLinks, footer }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090C] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#F3F5F8]"
            >
              {siteConfig.brandName}
              <span className="text-[#38BDF8]">.</span>
            </a>
            <p className="mt-1.5 text-xs text-[#8E96A8]">
              {footer.tagline} · {siteConfig.locationLabel[lang]}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-[#9BA3B4] transition-colors hover:text-[#F3F5F8] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#7C8598] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {currentYear} {siteConfig.brandName}. {footer.rights}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#9BA3B4] transition-colors hover:text-[#38BDF8] w-fit"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
