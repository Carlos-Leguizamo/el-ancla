"use client";

import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GALERIA, GALERIA_FILTROS, GALERIA_LAYOUT, type CategoriaGaleria } from "@/content/landing";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion";
import { Foto } from "../ui/Foto";
import { IcoAmpliar } from "./Iconos";
import { useLanding } from "./LandingProvider";
import { Encabezado } from "./Secciones";

/** Galería bento con filtros animados (GSAP Flip) y visor a pantalla completa. */
export function Galeria() {
  const { abrirVisor } = useLanding();
  const [filtro, setFiltro] = useState<"todo" | CategoriaGaleria>("todo");
  const estado = useRef<Flip.FlipState | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  const visibles = GALERIA.filter((x) => filtro === "todo" || x.cat === filtro);
  const tamanos = GALERIA_LAYOUT[visibles.length] ?? visibles.map(() => [1, 1] as [number, number]);

  useEffect(() => {
    gsap.registerPlugin(Flip, ScrollTrigger);
  }, []);

  useLayoutEffect(() => {
    if (!estado.current) return;
    Flip.from(estado.current, {
      duration: 0.9,
      ease: "expo.inOut",
      absolute: true,
      scale: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7, delay: 0.25, ease: "expo.out" },
        ),
      onComplete: () => ScrollTrigger.refresh(),
    });
    estado.current = null;
  }, [filtro]);

  const filtrar = (f: typeof filtro) => {
    if (f === filtro) return;
    if (motion.activo() && grid.current) estado.current = Flip.getState(grid.current.querySelectorAll("[data-gitem]"));
    setFiltro(f);
  };

  return (
    <section id="galeria" className="mx-auto max-w-[1180px] px-6 py-[140px]">
      <div className="flex flex-wrap items-end justify-between gap-7">
        <Encabezado eyebrow="Galería">
          Recorre cada <em>rincón</em>
        </Encabezado>
        <div
          data-reveal
          role="group"
          aria-label="Filtrar fotos"
          className="noscroll flex max-w-full gap-2 overflow-x-auto"
        >
          {GALERIA_FILTROS.map((f) => {
            const on = f.id === filtro;
            const n = f.id === "todo" ? GALERIA.length : GALERIA.filter((x) => x.cat === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => filtrar(f.id)}
                className={cn(
                  "h-[42px] flex-none cursor-pointer rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                  on ? "border-noche bg-noche text-white" : "border-[#cfdce3] bg-white text-tinta hover:border-noche",
                )}
              >
                {f.label} <span className="ml-1.5 text-xs opacity-60">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={grid} className="bento mt-10">
        {GALERIA.map((x) => {
          const vi = visibles.indexOf(x);
          const [c, r] = vi >= 0 ? tamanos[vi] : [1, 1];
          return (
            <button
              key={x.id}
              type="button"
              data-gitem=""
              data-flip-id={x.id}
              onClick={() => abrirVisor(visibles, vi)}
              aria-label={`Ampliar foto: ${x.alt}`}
              className="zoom relative cursor-zoom-in overflow-hidden rounded-[18px] bg-noche"
              style={{ gridColumn: `span ${c}`, gridRow: `span ${r}`, display: vi >= 0 ? undefined : "none" }}
            >
              <div className="zoom-img absolute inset-0">
                <Foto
                  id={x.id}
                  alt=""
                  sizes={c === 2 ? "(min-width: 961px) 50vw, 100vw" : "(min-width: 961px) 25vw, 50vw"}
                />
              </div>
              <div className="zoom-cap absolute inset-x-0 bottom-0 flex items-end justify-between gap-2.5 bg-gradient-to-t from-noche/75 to-transparent px-4 pt-10 pb-3.5 text-left text-white">
                <span className="text-sm leading-snug font-semibold">{x.alt}</span>
                <IcoAmpliar className="flex-none" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
