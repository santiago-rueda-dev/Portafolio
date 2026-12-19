import { useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { Language, LocalizedContent, getWhatsAppUrl, siteConfig } from '../data/content';

interface HeroProps {
  lang: Language;
  hero: LocalizedContent['hero'];
}

export function Hero({ lang, hero }: HeroProps) {
  const whatsappUrl = getWhatsAppUrl(lang);
  const [photoError, setPhotoError] = useState(false);
  const { profile } = hero;
  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2);

  return (
    <section
      id="top"
      className="relative border-b border-white/[0.08] bg-[#08090C] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      {/* Subtle top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(56,189,248,0.09),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Value Proposition & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div>
              <p className="mb-5 text-sm font-medium tracking-wide text-[#38BDF8]">
                {hero.eyebrow}
              </p>

              <h1 className="font-display max-w-2xl text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F3F5F8] [text-wrap:balance]">
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.65] text-[#A2AAB8] sm:text-lg">
                {hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#proyectos"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#08090C] transition-colors duration-150 hover:bg-[#7DD3FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#101217] px-6 py-3 text-sm font-semibold text-[#F3F5F8] transition-colors duration-150 hover:border-[#38BDF8]/50 hover:bg-[#161922] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <MessageCircle className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{hero.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Photo */}
          <div className="lg:col-span-5">
            <figure className="relative mx-auto flex h-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101217] lg:max-w-none">
              <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                {photoError ? (
                  <div
                    role="img"
                    aria-label={profile.imageAlt}
                    className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121620] via-[#0D1017] to-[#08090C]"
                  >
                    <span className="font-display text-6xl font-bold text-[#38BDF8]/70">{initials}</span>
                  </div>
                ) : (
                  <img
                    src={siteConfig.profileImage}
                    alt={profile.imageAlt}
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setPhotoError(true)}
                    className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101217] via-transparent to-transparent"
                />
              </div>

              <figcaption className="relative border-t border-white/[0.08] bg-[#101217] px-6 py-5">
                <p className="font-display text-lg font-semibold text-[#F3F5F8]">{profile.name}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
