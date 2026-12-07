"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { VALORES } from "@/content/inicio";
import { Icono } from "../ui/Icono";
import { IconoTallado, NeuIconButton } from "../ui/neu";

export function ValoresCarousel() {
  const [ref, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [puede, setPuede] = useState({ prev: false, next: true });

  useEffect(() => {
    if (!api) return;
    const actualizar = () => setPuede({ prev: api.canScrollPrev(), next: api.canScrollNext() });
    actualizar();
    api.on("select", actualizar).on("reInit", actualizar);
    return () => {
      api.off("select", actualizar).off("reInit", actualizar);
    };
  }, [api]);

  return (
    <div>
      <div className="-m-6 overflow-hidden p-6" ref={ref}>
        <ul className="-ml-5 flex">
          {VALORES.map((v) => (
            <li key={v.titulo} className="min-w-0 flex-[0_0_85%] pl-5 @xl:flex-[0_0_50%] @4xl:flex-[0_0_33.333%]">
              <article className="h-full rounded-neu-lg p-6 neu-raised">
                <IconoTallado>
                  <Icono nombre={v.icono} className="size-6" />
                </IconoTallado>
                <h3 className="mt-5 text-[19px] font-bold text-ink">{v.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{v.texto}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <NeuIconButton label="Valores anteriores" disabled={!puede.prev} onClick={() => api?.scrollPrev()}>
          <ChevronLeft className="size-5" />
        </NeuIconButton>
        <NeuIconButton label="Más valores" disabled={!puede.next} onClick={() => api?.scrollNext()}>
          <ChevronRight className="size-5" />
        </NeuIconButton>
      </div>
    </div>
  );
}
