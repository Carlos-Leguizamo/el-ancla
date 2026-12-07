"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HERO } from "@/content/inicio";
import { cn } from "@/lib/cn";
import { Foto } from "../ui/Foto";
import { NeuIconButton } from "../ui/neu";

export function HeroCarousel() {
  const [emblaRef, api] = useEmblaCarousel({ loop: true, duration: 32 }, [
    Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [actual, setActual] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(true);

  useEffect(() => {
    if (!api) return;
    const alSeleccionar = () => setActual(api.selectedScrollSnap());
    const alCambiarAutoplay = () => setReproduciendo(Boolean(api.plugins().autoplay?.isPlaying()));
    api.on("select", alSeleccionar).on("autoplay:play", alCambiarAutoplay).on("autoplay:stop", alCambiarAutoplay);
    // Respeta "reducir movimiento" del sistema operativo.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) api.plugins().autoplay?.stop();
    return () => {
      api.off("select", alSeleccionar).off("autoplay:play", alCambiarAutoplay).off("autoplay:stop", alCambiarAutoplay);
    };
  }, [api]);

  const alternar = useCallback(() => {
    const autoplay = api?.plugins().autoplay;
    if (!autoplay) return;
    if (autoplay.isPlaying()) autoplay.stop();
    else autoplay.play();
  }, [api]);

  return (
    <section aria-roledescription="carrusel" aria-label="Bienvenida" className="rounded-neu-xl p-3 neu-raised sm:p-4">
      <div className="relative overflow-hidden rounded-[22px]" ref={emblaRef}>
        <div className="flex">
          {HERO.map((s, i) => (
            <div
              key={s.titulo}
              className="relative min-w-0 flex-[0_0_100%]"
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${HERO.length}`}
            >
              <div className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]">
                <Foto id={s.foto.id} alt={s.foto.alt} prioridad={i === 0} sizes="(min-width: 1024px) 60vw, 100vw" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <h2 className="max-w-xl text-[clamp(1.75rem,4vw,3rem)] leading-[1.05] font-bold text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.35)]">
                  {s.titulo}
                </h2>
                <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-white/85 sm:text-[17px]">{s.texto}</p>
                {s.cta && (
                  <Link
                    href={s.cta.href}
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white/90 px-5 text-[15px] font-semibold text-[#1d1a17] focus-ring backdrop-blur transition hover:bg-white"
                  >
                    {s.cta.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <div
          className="flex items-center gap-2 rounded-full px-3 py-2 neu-inset-sm"
          role="tablist"
          aria-label="Diapositivas"
        >
          {HERO.map((s, i) => (
            <button
              key={s.titulo}
              type="button"
              role="tab"
              aria-selected={actual === i}
              aria-label={`Ir a la diapositiva ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                "h-2 rounded-full focus-ring transition-all duration-300",
                actual === i ? "w-7 bg-lake" : "w-2 bg-ink/20 hover:bg-ink/35",
              )}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <NeuIconButton label={reproduciendo ? "Pausar carrusel" : "Reproducir carrusel"} onClick={alternar}>
            {reproduciendo ? <Pause className="size-4" /> : <Play className="size-4" />}
          </NeuIconButton>
          <NeuIconButton label="Anterior" onClick={() => api?.scrollPrev()}>
            <ChevronLeft className="size-5" />
          </NeuIconButton>
          <NeuIconButton label="Siguiente" onClick={() => api?.scrollNext()}>
            <ChevronRight className="size-5" />
          </NeuIconButton>
        </div>
      </div>
    </section>
  );
}
