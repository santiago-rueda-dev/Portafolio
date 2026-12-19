import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { LocalizedContent, TechItem } from '../data/content';
import { TECH_LOGOS } from '../data/techLogos';

interface TechStackProps {
  tech: LocalizedContent['tech'];
}

function TechBadge({ item }: { item: TechItem }) {
  const logo = TECH_LOGOS[item.logo];
  return (
    <li
      className="group flex shrink-0 items-center gap-3 rounded-full border border-white/[0.06] bg-white/[0.02] py-2.5 pl-3 pr-5 transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]"
      style={{ '--brand': logo.color } as CSSProperties}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-[#8E96A8] transition-[fill] duration-300 group-hover:fill-[var(--brand)]"
      >
        <path d={logo.path} />
      </svg>
      <span className="whitespace-nowrap text-sm font-medium text-[#B4BCCB] transition-colors duration-300 group-hover:text-[#F3F5F8]">
        {item.name}
      </span>
    </li>
  );
}

export function TechStack({ tech }: TechStackProps) {
  return (
    <section
      id="tecnologias"
      aria-label={tech.title}
      className="scroll-mt-20 overflow-hidden border-b border-white/[0.08] bg-[#08090C] py-14 sm:py-16"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 text-center font-mono text-xs font-medium tracking-wide text-[#38BDF8]"
      >
        {tech.title}
      </motion.p>

      {/* Lista accesible para lectores de pantalla (la franja animada es solo visual) */}
      <ul className="sr-only">
        {tech.items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        aria-hidden="true"
        className="group/marquee relative mt-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        {/* La lista va dos veces seguidas para que el bucle no tenga cortes */}
        <div className="flex w-max animate-[marquee_45s_linear_infinite] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 gap-3 pr-3">
              {tech.items.map((item) => (
                <TechBadge key={`${copy}-${item.name}`} item={item} />
              ))}
            </ul>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
