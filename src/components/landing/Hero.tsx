"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { HERO } from "@/content/landing";
import { formatearFechaCorta } from "@/lib/fechas";
import { motion } from "@/lib/motion";
import { useReserva } from "../booking/BookingProvider";
import { Foto } from "../ui/Foto";
import { useLanding } from "./LandingProvider";

const DURACION = 6.5;

/** Hero con carrusel de fotos (Ken Burns) y barra de reserva flotante. */
export function Hero() {
  const raiz = useRef<HTMLElement>(null);
  const ir = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const el = raiz.current;
    if (!el || !motion.activo()) return;
    gsap.registerPlugin(ScrollTrigger);
    const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", el);
    const barras = gsap.utils.toArray<HTMLElement>("[data-bar]", el);
    const etiquetas = gsap.utils.toArray<HTMLElement>("[data-slide-label]", el);
    let actual = 0;
    let timer: gsap.core.Tween | null = null;
    let fuera = false;

    const ctx = gsap.context(() => {
      ir.current = (i: number) => {
        timer?.kill();
        if (i !== actual) {
          gsap.to(slides[actual], { opacity: 0, duration: 1.4, ease: "power2.inOut" });
          gsap.to(slides[i], { opacity: 1, duration: 1.4, ease: "power2.inOut" });
          gsap.fromTo(slides[i], { scale: 1.14 }, { scale: 1, duration: 8, ease: "none" });
          gsap.to(etiquetas[actual], { opacity: 0, y: -10, duration: 0.5 });
          gsap.fromTo(etiquetas[i], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.2 });
        }
        barras.forEach((b, k) => k !== i && gsap.to(b, { scaleX: 0, duration: 0.4 }));
        actual = i;
        timer = gsap.fromTo(
          barras[i],
          { scaleX: 0 },
          { scaleX: 1, duration: DURACION, ease: "none", onComplete: () => ir.current((i + 1) % slides.length) },
        );
        if (fuera) timer.pause();
      };
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        onToggle: (st) => {
          fuera = !st.isActive;
          if (st.isActive) timer?.resume();
          else timer?.pause();
        },
      });
    }, el);

    const iniciar = () => ir.current(0);
    window.addEventListener("ancla:intro-fin", iniciar, { once: true });
    return () => {
      window.removeEventListener("ancla:intro-fin", iniciar);
      timer?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <header id="top" ref={raiz} data-hero className="relative h-[860px] overflow-hidden bg-noche max-[960px]:h-[760px]">
      <div data-hero-par className="absolute inset-x-0 -top-[6%] bottom-0">
        {HERO.slides.map((s, i) => (
          <Foto
            key={s.id}
            id={s.id}
            alt={s.alt}
            sizes="100vw"
            prioridad={i === 0}
            data-slide=""
            data-hero-img={i === 0 ? "" : undefined}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,37,51,0.6)_0%,rgba(14,37,51,0.05)_32%,rgba(14,37,51,0.2)_58%,rgba(14,37,51,0.85)_100%)]"
      />

      {/* Indicadores del carrusel */}
      <div data-hero-fade className="absolute right-10 bottom-24 z-[2] w-[260px] text-white max-[960px]:hidden">
        <div className="relative h-5">
          {HERO.slides.map((s, i) => (
            <p
              key={s.id}
              data-slide-label
              className="absolute inset-0 m-0 text-[13px] font-semibold tracking-[0.06em] whitespace-nowrap"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <span className="text-agua">{String(i + 1).padStart(2, "0")}</span> {s.label}
            </p>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          {HERO.slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => ir.current(i)}
              aria-label={`Ver foto ${i + 1}: ${s.label}`}
              className="flex h-5 flex-1 cursor-pointer items-center"
            >
              <span className="block h-0.5 w-full overflow-hidden bg-white/30">
                <span data-bar className="block h-0.5 origin-left scale-x-0 bg-white" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        data-hero-copy
        className="absolute inset-x-0 bottom-[170px] px-6 text-center text-white max-[960px]:bottom-[200px]"
      >
        <p data-hero-fade className="m-0 eyebrow tracking-[0.32em]">
          {HERO.eyebrow}
        </p>
        <h1 className="mx-auto mt-[18px] max-w-[940px] font-serif text-[82px] leading-[1.02] font-medium tracking-[-0.01em] max-[960px]:text-[48px]">
          {HERO.titulo.map((w) => {
            const cursiva = w.startsWith("*");
            return (
              <span key={w} className="inline-block overflow-hidden px-[0.08em] pb-[0.1em] align-top">
                <span data-word className={`inline-block ${cursiva ? "italic" : ""}`}>
                  {cursiva ? w.slice(1) : w}
                </span>
              </span>
            );
          })}
        </h1>
        <p data-hero-fade className="mx-auto mt-[18px] max-w-[560px] text-lg leading-relaxed text-white/90">
          {HERO.subtitulo}
        </p>
        <div data-hero-fade className="mt-[34px] flex justify-center">
          <a
            href="#bienvenida"
            aria-label="Bajar"
            className="flex h-[46px] w-7 justify-center rounded-full border-[1.5px] border-white/70 pt-2"
          >
            <span data-scrollhint className="h-[9px] w-[3px] rounded-sm bg-white" />
          </a>
        </div>
      </div>
    </header>
  );
}

/** Barra de reserva: medio sobre el hero, abre el cotizador. */
export function BookingBar() {
  const { abrirPanel } = useLanding();
  const r = useReserva();
  const huespedes = `${r.huespedes} huéspedes${r.mascotas ? ` · ${r.mascotas} ${r.mascotas === 1 ? "mascota" : "mascotas"}` : ""}`;
  const campos = [
    ["Llegada", r.llegada ? formatearFechaCorta(r.llegada) : "Elegir fecha"],
    ["Salida", r.salida ? formatearFechaCorta(r.salida) : "Elegir fecha"],
    ["Huéspedes", huespedes],
  ];
  return (
    <div className="relative z-[4] mx-auto -mt-[58px] max-w-[1080px] px-5">
      <div
        data-bookbar
        className="flex items-stretch gap-2 rounded-[22px] bg-white p-2.5 shadow-[0_24px_60px_rgba(14,37,51,0.18),0_2px_6px_rgba(14,37,51,0.06)] max-[960px]:flex-col"
      >
        {campos.map(([k, v], i) => (
          <button
            key={k}
            type="button"
            onClick={abrirPanel}
            className={`flex-1 cursor-pointer rounded-[14px] px-5 py-3.5 text-left transition-colors hover:bg-bruma ${
              i < 2 ? "border-r border-linea-suave max-[960px]:border-r-0 max-[960px]:border-b" : ""
            }`}
          >
            <span className="block text-[11px] font-bold tracking-[0.14em] text-tinta-tenue uppercase">{k}</span>
            <span className="mt-1 block text-base font-semibold text-tinta">{v}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={abrirPanel}
          className="min-h-[60px] flex-none cursor-pointer rounded-[14px] bg-represa px-[30px] text-base font-semibold text-white transition-colors hover:bg-noche"
        >
          Ver precio y disponibilidad
        </button>
      </div>
      <p data-reveal className="mt-[18px] text-center text-sm text-tinta-tenue">
        Desde <strong className="text-tinta">$500.000</strong> por noche · sin pagos en línea, confirmas por WhatsApp
      </p>
    </div>
  );
}
