import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { Language, LocalizedContent, getWhatsAppUrl, siteConfig } from '../data/content';

interface ContactProps {
  lang: Language;
  contact: LocalizedContent['contact'];
}

export function Contact({ lang, contact }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const whatsappUrl = getWhatsAppUrl(lang);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-[#08090C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/[0.1] bg-[#101217] p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-wide text-[#38BDF8]">
                {contact.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl [text-wrap:balance]">
                {contact.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A2AAB8]">
                {contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#08090C] transition-colors duration-150 hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101217]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{contact.whatsappCta}</span>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0B0D12] px-5 py-3 text-sm font-medium text-[#F3F5F8] transition-colors duration-150 hover:border-[#38BDF8]/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>

              <p className="mt-6 text-xs text-[#8E96A8]">{contact.availabilityNote}</p>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-3 border-t border-white/[0.08] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                {/* Copy Email Action */}
                <div className="flex flex-col items-start gap-3 rounded-xl sm:flex-row sm:items-center sm:justify-between sm:gap-4 border border-white/[0.08] bg-[#08090C] px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs text-[#7C8598]">{contact.emailLabel}</p>
                    <p className="break-all text-sm font-medium text-[#F3F5F8] sm:truncate">{siteConfig.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#101217] px-3 py-1.5 text-xs font-medium text-[#E5E9F0] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>{contact.copiedEmailLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{contact.copyEmailLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub Link */}
                {siteConfig.githubUrl && (
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between rounded-xl border border-white/[0.08] bg-[#08090C] px-4 py-3.5 transition-colors hover:border-[#38BDF8]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-[#9BA3B4]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#F3F5F8]">
                        {contact.githubLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8E96A8]" aria-hidden="true" />
                  </a>
                )}

                {/* LinkedIn Link */}
                {siteConfig.linkedinUrl && (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between rounded-xl border border-white/[0.08] bg-[#08090C] px-4 py-3.5 transition-colors hover:border-[#38BDF8]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-[#9BA3B4]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#F3F5F8]">
                        {contact.linkedinLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8E96A8]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
