import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  LayoutDashboard,
  MonitorSmartphone,
  Rocket,
  Rotate3d,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { LocalizedContent, ServiceIcon } from '../data/content';

interface ServicesProps {
  services: LocalizedContent['services'];
}

// Ícono de cada tarjeta (se elige en content.ts con el campo "icon")
const ICONS: Record<ServiceIcon, LucideIcon> = {
  web: MonitorSmartphone,
  platform: LayoutDashboard,
  ai: Sparkles,
  health: Stethoscope,
  interactive: Rotate3d,
  rocket: Rocket,
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function Services({ services }: ServicesProps) {
  const items = services.items;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(items.length);
  const drag = useRef({ down: false, moved: false, startX: 0, startScroll: 0 });
  const [dragging, setDragging] = useState(false);

  // Distancia entre el inicio de una tarjeta y la siguiente
  const getStep = () => {
    const track = trackRef.current;
    const card = track?.children[0] as HTMLElement | undefined;
    if (!track || !card) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  };

  // Calcula cuántas posiciones tiene el carrusel según el ancho de la pantalla
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const step = getStep();
      const visible = Math.max(1, Math.round((track.clientWidth + 1) / step));
      setPages(Math.max(1, items.length - visible + 1));
      setActive(Math.round(track.scrollLeft / step));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [items.length]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setActive(Math.min(pages - 1, Math.round(track.scrollLeft / getStep())));
  };

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(pages - 1, i));
    track.scrollTo({ left: target * getStep(), behavior: 'smooth' });
  };

  // Arrastrar con el mouse en computador (en celular se desliza con el dedo de forma nativa)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    drag.current = { down: true, moved: false, startX: e.clientX, startScroll: trackRef.current.scrollLeft };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down || !trackRef.current) return;
    const delta = e.clientX - d.startX;
    if (!d.moved && Math.abs(delta) > 5) {
      d.moved = true;
      setDragging(true);
      trackRef.current.setPointerCapture(e.pointerId);
    }
    if (d.moved) trackRef.current.scrollLeft = d.startScroll - delta;
  };
  const onPointerUp = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.moved && trackRef.current) {
      setDragging(false);
      scrollToIndex(Math.round(trackRef.current.scrollLeft / getStep()));
    }
  };

  return (
    <section
      id="servicios"
      className="scroll-mt-20 overflow-hidden border-b border-white/[0.08] bg-[#08090C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-[#38BDF8]">
            {services.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl [text-wrap:balance]">
            {services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A2AAB8]">{services.subtitle}</p>
        </motion.div>

        {/* Carrusel de tarjetas */}
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={services.title}
          tabIndex={0}
          onScroll={handleScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); scrollToIndex(active + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); scrollToIndex(active - 1); }
          }}
          className={`-mx-5 mt-12 flex scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 pt-3 sm:scroll-px-8 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
            dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          {items.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.1, ease: EASE }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: EASE } }}
                aria-roledescription="slide"
                aria-label={`${services.slideLabel} ${index + 1} ${services.ofLabel} ${items.length}: ${service.title}`}
                className={`group relative flex min-h-[470px] w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-gradient-to-b from-[#12151C] to-[#0B0D12] p-7 transition-colors duration-300 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] ${
                  service.featured
                    ? 'border-[#38BDF8]/35 hover:border-[#38BDF8]/60'
                    : 'border-white/[0.08] hover:border-[#38BDF8]/35'
                }`}
              >
                {/* Brillo de fondo (siempre visible en la destacada, al pasar el mouse en las demás) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-28 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#38BDF8]/20 blur-3xl transition-opacity duration-500 ${
                    service.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'
                  }`}
                />
                {/* Línea de luz superior */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent transition-opacity duration-500 ${
                    service.featured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {service.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 text-[11px] font-semibold text-[#7DD3FC]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold leading-snug text-[#F3F5F8] [text-wrap:balance]">
                  {service.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-[#A2AAB8]">{service.description}</p>

                <ul className="relative mt-auto space-y-2.5 border-t border-white/[0.08] pt-5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#D1D7E3]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Puntos de navegación */}
        {pages > 1 && (
          <div className="mt-6 flex justify-center gap-1.5">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`${services.slideLabel} ${i + 1}`}
                aria-current={i === active}
                className="group flex h-8 items-center px-1.5 focus-visible:outline-none"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-visible:ring-2 group-focus-visible:ring-[#38BDF8] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#08090C] ${
                    i === active ? 'w-10 bg-[#38BDF8]' : 'w-2 bg-white/25 group-hover:bg-white/50'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
