"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { ESPACIOS, EXPERIENCIAS } from "@/content/landing";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion";
import { Foto } from "../ui/Foto";
import { IcoAmpliar, IcoCheck, IcoDer, IcoIzq } from "./Iconos";
import { useLanding } from "./LandingProvider";
import { Encabezado } from "./Secciones";

/** Espacios: pestañas + visor de 3 fotos por espacio (maestro-detalle). */
export function Espacios() {
  const { abrirPanel, abrirVisor } = useLanding();
  const [esp, setEsp] = useState(0);
  const [foto, setFoto] = useState(0);
  const px = useRef<number | null>(null);
  const primera = useRef(true);
  const e = ESPACIOS[esp];
  const fotos = e.fotos.map((id, i) => ({ id, alt: `${e.nombre} · foto ${i + 1}` }));
  const mover = (d: number) => setFoto((f) => (f + d + e.fotos.length) % e.fotos.length);

  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    if (!motion.activo()) return;
    gsap.fromTo("[data-esp-img]", { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1, ease: "expo.out" });
  }, [esp, foto]);

  useEffect(() => {
    if (!motion.activo() || esp === 0) return;
    gsap.fromTo(
      "[data-esp-text] > *",
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" },
    );
  }, [esp]);

  return (
    <section id="espacios" className="mx-auto max-w-[1180px] px-6 pt-[150px]">
      <Encabezado eyebrow="Espacios">
        Espacios pensados para <em>quedarse</em>
      </Encabezado>
      <div
        data-reveal
        role="tablist"
        aria-label="Espacios"
        className="mt-9 noscroll flex gap-7 overflow-x-auto border-b border-linea"
      >
        {ESPACIOS.map((x, i) => (
          <button
            key={x.nombre}
            type="button"
            role="tab"
            aria-selected={i === esp}
            onClick={() => {
              setEsp(i);
              setFoto(0);
            }}
            className={cn(
              "-mb-px h-[52px] flex-none cursor-pointer border-b-2 px-0.5 text-[15px] whitespace-nowrap transition-colors",
              i === esp
                ? "border-noche font-bold text-noche"
                : "border-transparent font-medium text-tinta-tenue hover:text-noche",
            )}
          >
            {x.nombre}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-12">
        <div data-reveal className="min-w-0 flex-[1.4_1_480px]">
          <div
            className="zoom relative h-[500px] cursor-zoom-in touch-pan-y overflow-hidden rounded-[20px] bg-noche max-[960px]:h-[360px]"
            onPointerDown={(ev) => (px.current = ev.clientX)}
            onPointerUp={(ev) => {
              if ((ev.target as HTMLElement).closest("button")) return;
              const dx = ev.clientX - (px.current ?? ev.clientX);
              px.current = null;
              if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1);
              else if (Math.abs(dx) < 6) abrirVisor(fotos, foto);
            }}
          >
            <div className="zoom-img absolute inset-0">
              <Foto
                data-esp-img=""
                id={e.fotos[foto]}
                alt={`${e.nombre}, foto ${foto + 1}`}
                sizes="(min-width: 961px) 55vw, 100vw"
                draggable={false}
                className="select-none"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-noche/60 to-transparent"
            />
            <span className="absolute bottom-[18px] left-5 text-sm font-semibold tracking-[0.08em] text-white">
              {foto + 1} / {e.fotos.length}
            </span>
            <button
              type="button"
              onClick={() => abrirVisor(fotos, foto)}
              className="absolute top-4 right-4 flex h-10 cursor-pointer items-center gap-2 rounded-full bg-white/90 px-3.5 text-[13px] font-bold text-noche"
            >
              <IcoAmpliar size={15} /> Ampliar
            </button>
            <div className="absolute right-4 bottom-3.5 flex gap-2 max-[960px]:hidden">
              <button
                type="button"
                onClick={() => mover(-1)}
                aria-label="Foto anterior"
                className="flex size-[42px] cursor-pointer items-center justify-center rounded-full bg-white/90 text-noche"
              >
                <IcoIzq size={16} />
              </button>
              <button
                type="button"
                onClick={() => mover(1)}
                aria-label="Foto siguiente"
                className="flex size-[42px] cursor-pointer items-center justify-center rounded-full bg-white/90 text-noche"
              >
                <IcoDer size={16} />
              </button>
            </div>
          </div>
          <div className="mt-3 flex gap-3">
            {e.fotos.map((id, i) => (
              <button
                key={id}
                type="button"
                onClick={() => setFoto(i)}
                aria-label={`Ver foto ${i + 1}`}
                className={cn(
                  "h-[68px] w-24 cursor-pointer overflow-hidden rounded-xl border-2 transition-opacity",
                  i === foto ? "border-noche opacity-100" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Foto id={id} alt="" sizes="96px" />
              </button>
            ))}
          </div>
        </div>

        <div data-esp-text className="min-w-0 flex-[1_1_320px] pt-2">
          <p className="m-0 text-[13px] font-bold tracking-[0.18em] text-tinta-tenue uppercase">{e.sub}</p>
          <h3 className="mt-3 font-serif text-[44px] leading-[1.05] font-medium">{e.nombre}</h3>
          <p className="mt-4 text-[17px] leading-[1.7] text-tinta-suave">{e.descripcion}</p>
          <ul className="mt-7 flex flex-col gap-3.5">
            {e.caracteristicas.map((c) => (
              <li key={c} className="flex items-center gap-3 border-b border-[#e8eef1] pb-3.5 text-[15px]">
                <IcoCheck className="text-represa" /> {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={abrirPanel}
              className="h-[52px] cursor-pointer rounded-full bg-represa px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-noche"
            >
              Cotizar estadía
            </button>
            <button
              type="button"
              onClick={() => abrirVisor(fotos, foto)}
              className="h-[52px] cursor-pointer rounded-full border border-noche bg-white px-[26px] text-[15px] font-semibold text-noche transition-colors hover:bg-bruma"
            >
              Ver galería del espacio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Experiencias: pista horizontal fijada en escritorio (la animación está en <Animaciones />). */
export function Experiencias() {
  return (
    <section
      id="experiencias"
      data-hscroll
      className="mt-[150px] flex h-[780px] items-center overflow-hidden bg-noche text-white"
    >
      <div
        data-htrack
        className="noscroll flex w-full items-center gap-7 overflow-x-auto px-14 max-[960px]:px-6 min-[961px]:overflow-visible"
      >
        <div className="flex-[0_0_380px] max-[960px]:flex-[0_0_300px]">
          <p className="m-0 eyebrow text-agua">Experiencias</p>
          <h2 className="mt-4 font-serif text-[56px] leading-[1.02] font-medium max-[960px]:text-[42px]">
            Vive El Ancla a tu <em>manera</em>
          </h2>
          <p className="mt-[18px] text-base leading-[1.7] text-white/70">
            En el agua, en tierra o simplemente descansando. Sigue bajando para recorrerlas.
          </p>
          <div className="mt-[26px] flex items-center gap-3 text-sm font-semibold text-agua">
            <svg
              width="40"
              height="12"
              viewBox="0 0 40 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M1 6h37M33 1l5 5-5 5" />
            </svg>
            {EXPERIENCIAS.length} experiencias
          </div>
        </div>
        {EXPERIENCIAS.map((x) => (
          <article key={x.titulo} data-hcard className="zoom flex-[0_0_380px] max-[960px]:flex-[0_0_280px]">
            <div className="h-[460px] overflow-hidden rounded-[20px] max-[960px]:h-[360px]">
              <div className="zoom-img h-full w-full">
                <Foto id={x.id} alt={x.titulo} sizes="380px" />
              </div>
            </div>
            <p className="mt-5 text-xs font-bold tracking-[0.2em] text-agua uppercase">{x.cat}</p>
            <h3 className="mt-2 font-serif text-[32px] font-medium">{x.titulo}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{x.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
