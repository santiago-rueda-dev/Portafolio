import { MessageCircle } from 'lucide-react';
import { Language, LocalizedContent, getWhatsAppUrl } from '../data/content';

interface FloatingWhatsAppProps {
  lang: Language;
  content: LocalizedContent['floatingWhatsapp'];
}

export function FloatingWhatsApp({ lang, content }: FloatingWhatsAppProps) {
  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.ariaLabel}
      title={content.tooltip}
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0F172A] px-4 text-sm font-semibold text-[#F3F5F8] shadow-lg shadow-black/40 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#131E36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
    >
      <MessageCircle className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
