import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { animate, motion, useMotionValue, type PanInfo } from 'motion/react';
import { ExternalLink, Code2, Lock, Check } from 'lucide-react';
import { LocalizedContent } from '../data/content';
import { VisualFrame } from './VisualFrame';
import { BrowserFrame } from './BrowserFrame';

interface ProjectsCarouselProps {
  projects: LocalizedContent['projects'];
}

// Cuánto hay que arrastrar (en % del ancho) para pasar al siguiente proyecto
const SWIPE_RATIO = 0.18;
// Movimiento tipo resorte: suave y natural al deslizar
const SLIDE_SPRING = { type: 'spring', stiffness: 220, damping: 32, mass: 0.9 } as const;
// Aparición suave al hacer scroll (efecto ScrollReveal)
const REVEAL = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const items = projects.items;
  const total = items.length;
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Mide el ancho del carrusel (y lo vuelve a medir si cambia el tamaño de la pantalla)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setWidth(el.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desliza la fila de proyectos hasta el proyecto actual
  useEffect(() => {
    if (!width) return;
    const controls = animate(x, -index * width, SLIDE_SPRING);
    return () => controls.stop();
  }, [index, width, x]);

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === index) {
      // Si no cambia de proyecto, vuelve suavemente a su lugar
      animate(x, -index * width, SLIDE_SPRING);
    }
    setIndex(clamped);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = width * SWIPE_RATIO;
    const swipedFast = Math.abs(info.velocity.x) > 500;
    if (info.offset.x < -threshold || (swipedFast && info.velocity.x < 0)) goTo(index + 1);
    else if (info.offset.x > threshold || (swipedFast && info.velocity.x > 0)) goTo(index - 1);
    else goTo(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  if (total === 0) return null;

  return (
    <section
      id="proyectos"
      className="scroll-mt-20 overflow-hidden border-b border-white/[0.08] bg-[#08090C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado */}
        <motion.div
          {...REVEAL}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-[#38BDF8]">
            {projects.sectionLabel}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl [text-wrap:balance]">
            {projects.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A2AAB8]">{projects.subtitle}</p>
        </motion.div>

        {/* Carrusel */}
        <motion.div
          {...REVEAL}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label={projects.title}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {/* Fila con todos los proyectos, uno al lado del otro */}
            <motion.div
              style={{ x }}
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: -(total - 1) * width, right: 0 }}
              dragElastic={0.12}
              dragMomentum={false}
              onDragEnd={handleDragEnd}
              className={`flex ${total > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
            >
              {items.map((project, i) => (
                <article
                  key={project.id}
                  aria-roledescription="slide"
                  aria-label={`${projects.slideLabel} ${i + 1} ${projects.ofLabel} ${total}: ${project.name}`}
                  aria-hidden={i !== index}
                  inert={i !== index}
                  className="w-full shrink-0 px-0.5"
                >
                  <div className="grid h-full grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101217] lg:grid-cols-12">
                    {/* Imagen */}
                    <div className="aspect-[16/10] w-full border-b border-white/[0.08] lg:col-span-7 lg:aspect-auto lg:min-h-[460px] lg:border-b-0 lg:border-r">
                      {project.imageStyle === 'browser' ? (
                        <BrowserFrame
                          src={project.image}
                          alt={project.imageAlt}
                          url={project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          fallbackTitle={project.name}
                          className="h-full w-full"
                        />
                      ) : (
                        <VisualFrame
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.name}
                          className="h-full w-full"
                          imgClassName="pointer-events-none select-none"
                        />
                      )}
                    </div>

                    {/* Información */}
                    <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-medium text-[#38BDF8]">{project.category}</p>
                          {project.badge && (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                                project.badgeTone === 'progress'
                                  ? 'border-amber-400/30 bg-amber-400/[0.08] text-amber-300'
                                  : 'border-emerald-400/25 bg-emerald-400/[0.08] text-emerald-300'
                              }`}
                            >
                              {project.badgeTone === 'progress' && (
                                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60 motion-reduce:animate-none" />
                                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
                                </span>
                              )}
                              {project.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F3F5F8]">
                          {project.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A2AAB8]">{project.description}</p>

                        {project.highlights && project.highlights.length > 0 && (
                          <ul className="mt-5 space-y-2.5">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-[#D1D7E3]">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {(project.demoUrl || project.codeUrl || project.privateCodeNote) && (
                        <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              draggable={false}
                              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#08090C] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              <span>{projects.demoLabel}</span>
                            </a>
                          )}
                          {project.codeUrl && (
                            <a
                              href={project.codeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              draggable={false}
                              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-semibold text-[#E5E9F0] transition-colors duration-150 hover:border-white/[0.28] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                            >
                              <Code2 className="h-4 w-4 text-[#9BA3B4]" aria-hidden="true" />
                              <span>{projects.codeLabel}</span>
                            </a>
                          )}
                          {!project.codeUrl && project.privateCodeNote && (
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#8E96A8]">
                              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                              {project.privateCodeNote}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Puntos de navegación */}
          {total > 1 && (
            <div className="mt-7 flex justify-center gap-1.5">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${projects.slideLabel} ${i + 1}: ${item.name}`}
                  aria-current={i === index}
                  className="group flex h-8 items-center px-1.5 focus-visible:outline-none"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-visible:ring-2 group-focus-visible:ring-[#38BDF8] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#08090C] ${
                      i === index ? 'w-10 bg-[#38BDF8]' : 'w-2 bg-white/25 group-hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
