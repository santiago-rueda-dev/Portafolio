import { useState } from 'react';
import { Lock } from 'lucide-react';
import { VisualFrame } from './VisualFrame';

interface BrowserFrameProps {
  src: string;
  alt: string;
  /** Dirección que se muestra en la barra del navegador, ej. "klinu.co" */
  url?: string;
  fallbackTitle: string;
  className?: string;
}

/**
 * Muestra una captura de pantalla dentro de una ventana de navegador.
 * Ideal para capturas anchas: se ven completas, sin recortes.
 */
export function BrowserFrame({ src, alt, url, fallbackTitle, className = '' }: BrowserFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <VisualFrame src="" alt={alt} fallbackTitle={fallbackTitle} className={className} />;
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0B0D12] p-4 sm:p-7 ${className}`}
    >
      {/* Brillo de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/[0.12] blur-3xl"
      />

      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0E1117] shadow-2xl shadow-black/60">
        {/* Barra del navegador */}
        <div className="flex h-8 items-center gap-3 border-b border-white/[0.08] bg-[#151922] px-3 sm:h-9">
          <div className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
          </div>
          {url && (
            <div className="mx-auto flex min-w-0 max-w-[60%] items-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 text-[11px] text-[#8E96A8]">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{url}</span>
            </div>
          )}
          {/* Espacio del mismo ancho que los puntos, para centrar la dirección */}
          <div className="w-[42px] shrink-0" aria-hidden="true" />
        </div>

        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          onError={() => setHasError(true)}
          className="pointer-events-none block h-auto w-full select-none"
        />
      </div>
    </div>
  );
}
