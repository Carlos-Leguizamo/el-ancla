"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { MENU_MOVIL } from "@/content/landing";
import { SITE } from "@/content/site";
import { asset, cn } from "@/lib/cn";
import { motion } from "@/lib/motion";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { LogoHorizontal } from "../brand/Logo";
import { Foto } from "../ui/Foto";
import { IcoCerrar, IcoChat, IcoDer, IcoIzq, IcoRuta, IcoTel } from "./Iconos";
import { useLanding } from "./LandingProvider";

const ORIGEN = "calc(100% - 47px) 43px"; // centro del botón de menú

function seccionVisible(): string {
  const centro = window.innerHeight / 2;
  return (
    MENU_MOVIL.map((m) => m.href).find((h) => {
      const r = document.querySelector(h)?.getBoundingClientRect();
      return r && r.top <= centro && r.bottom >= centro;
    }) ?? ""
  );
}

/** Menú móvil a pantalla completa (abre como círculo desde el botón). */
export function MenuMovil() {
  const { menuAbierto } = useLanding();
  return menuAbierto ? <MenuContenido /> : null;
}

function MenuContenido() {
  const { setMenuAbierto, abrirPanel } = useLanding();
  const raiz = useRef<HTMLDivElement>(null);
  const [seccion] = useState(seccionVisible);

  useEffect(() => {
    motion.bloquear(true);
    raiz.current?.querySelector<HTMLButtonElement>("[data-menu-close]")?.focus();
    if (motion.activo()) {
      gsap.fromTo(
        raiz.current,
        { clipPath: `circle(0% at ${ORIGEN})` },
        { clipPath: `circle(150% at ${ORIGEN})`, duration: 0.9, ease: "expo.inOut" },
      );
      gsap.fromTo(
        "[data-menu-item]",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", delay: 0.3 },
      );
    }
    return () => motion.bloquear(false);
  }, []);

  const cerrar = () => {
    const fin = () => {
      setMenuAbierto(false);
      document.querySelector<HTMLButtonElement>("[data-menu-toggle]")?.focus();
    };
    if (motion.activo() && raiz.current)
      gsap.to(raiz.current, {
        clipPath: `circle(0% at ${ORIGEN})`,
        duration: 0.55,
        ease: "power3.in",
        onComplete: fin,
      });
    else fin();
  };

  return (
    <div
      id="menu-movil"
      ref={raiz}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      onKeyDown={(e) => e.key === "Escape" && cerrar()}
      className="fixed inset-0 z-[60] noscroll flex flex-col overflow-y-auto bg-noche pb-[max(20px,env(safe-area-inset-bottom))] text-white"
    >
      <div className="flex items-center justify-between px-6 py-5">
        <a href="#top" onClick={cerrar} aria-label="Ir al inicio">
          <LogoHorizontal />
        </a>
        <button
          type="button"
          data-menu-close
          onClick={cerrar}
          aria-label="Cerrar menú"
          className="flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/10"
        >
          <IcoCerrar />
        </button>
      </div>
      <nav aria-label="Secciones" className="px-5 pt-3">
        <ul className="flex flex-col gap-1">
          {MENU_MOVIL.map((m) => {
            const on = seccion === m.href;
            return (
              <li key={m.href} data-menu-item>
                <a
                  href={m.href}
                  onClick={cerrar}
                  aria-current={on ? "location" : undefined}
                  className={cn(
                    "flex min-h-[76px] items-center gap-3.5 rounded-[18px] px-3 py-2.5",
                    on && "bg-agua/15",
                  )}
                >
                  <span className="size-14 flex-none overflow-hidden rounded-[14px]">
                    <Foto id={m.id} alt="" sizes="56px" />
                  </span>
                  <span className="min-w-0 flex-auto">
                    <span className="block font-serif text-[26px] leading-[1.1] font-medium">{m.titulo}</span>
                    <span className="mt-0.5 block text-[13px] text-white/65">{m.sub}</span>
                  </span>
                  <span
                    className={cn("size-2 flex-none rounded-full bg-agua", !on && "opacity-0")}
                    aria-hidden="true"
                  />
                  <IcoDer className="flex-none text-white/55" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div data-menu-item className="mt-auto px-5 pt-7">
        <button
          type="button"
          onClick={abrirPanel}
          className="h-14 w-full cursor-pointer rounded-2xl bg-white text-base font-bold text-noche"
        >
          Ver precio y disponibilidad
        </button>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[
            [enlaceWhatsApp(), <IcoChat key="c" size={20} />, "WhatsApp"],
            [`tel:+${SITE.whatsapp.numero}`, <IcoTel key="t" size={20} />, "Llamar"],
            [SITE.ubicacion.comoLlegar, <IcoRuta key="r" size={20} />, "Cómo llegar"],
          ].map(([href, ico, label]) => (
            <a
              key={label as string}
              href={href as string}
              className="flex h-16 flex-col items-center justify-center gap-1.5 rounded-2xl bg-white/10 text-xs font-semibold"
            >
              {ico}
              {label}
            </a>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-white/55">Desde $500.000 por noche · Yaguará, Huila</p>
      </div>
    </div>
  );
}

/** Visor de fotos a pantalla completa (teclado, deslizamiento y miniaturas). */
export function Visor() {
  const { visor, setIndiceVisor, cerrarVisor } = useLanding();
  const raiz = useRef<HTMLDivElement>(null);
  const tira = useRef<HTMLDivElement>(null);
  const dir = useRef(1);
  const lx = useRef<number | null>(null);
  const abierto = Boolean(visor);
  const i = visor?.indice ?? 0;

  useEffect(() => {
    if (!abierto) return;
    motion.bloquear(true);
    raiz.current?.querySelector<HTMLButtonElement>("[data-lb-close]")?.focus();
    if (motion.activo()) {
      gsap.fromTo(raiz.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
      gsap.fromTo(
        "[data-lb-img]",
        { opacity: 0, scale: 0.92, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "expo.out", delay: 0.1 },
      );
    }
    return () => motion.bloquear(false);
  }, [abierto]);

  const primero = useRef(true);
  useEffect(() => {
    if (!abierto) {
      primero.current = true;
      return;
    }
    const t = tira.current?.querySelector<HTMLElement>('[aria-current="true"]');
    if (tira.current && t)
      tira.current.scrollTo({
        left: t.offsetLeft - tira.current.clientWidth / 2 + t.clientWidth / 2,
        behavior: "smooth",
      });
    if (primero.current) {
      primero.current = false;
      return;
    }
    if (motion.activo())
      gsap.fromTo(
        "[data-lb-img]",
        { opacity: 0, x: 60 * dir.current },
        { opacity: 1, x: 0, duration: 0.7, ease: "expo.out" },
      );
  }, [abierto, i]);

  if (!visor) return null;
  const actual = visor.fotos[i];
  const ir = (d: number) => {
    dir.current = d;
    setIndiceVisor(i + d);
  };
  const cerrar = () => {
    if (motion.activo() && raiz.current) gsap.to(raiz.current, { opacity: 0, duration: 0.35, onComplete: cerrarVisor });
    else cerrarVisor();
  };
  const boton =
    "flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20";

  return (
    <div
      ref={raiz}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Visor de fotos"
      onKeyDown={(e) => {
        if (e.key === "Escape") cerrar();
        else if (e.key === "ArrowRight") ir(1);
        else if (e.key === "ArrowLeft") ir(-1);
      }}
      className="fixed inset-0 z-[70] flex flex-col bg-[rgba(8,20,28,0.97)] pb-[max(16px,env(safe-area-inset-bottom))] text-white"
    >
      <div className="flex items-center justify-between gap-4 px-6 py-[18px]">
        <div className="min-w-0">
          <p className="m-0 text-xs font-bold tracking-[0.2em] text-agua">
            {i + 1} / {visor.fotos.length}
          </p>
          <p className="mt-1 truncate font-serif text-2xl">{actual.alt}</p>
        </div>
        <button
          type="button"
          data-lb-close
          onClick={cerrar}
          aria-label="Cerrar visor"
          className={cn(boton, "size-[46px] flex-none")}
        >
          <IcoCerrar />
        </button>
      </div>
      <div
        className="relative flex min-h-0 flex-auto touch-pan-y items-center justify-center px-[84px] max-[960px]:px-4"
        onPointerDown={(e) => (lx.current = e.clientX)}
        onPointerUp={(e) => {
          const dx = e.clientX - (lx.current ?? e.clientX);
          lx.current = null;
          if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-lb-img
          src={asset(`/images/${actual.id}-lg.webp`)}
          alt={actual.alt}
          draggable={false}
          className="block max-h-full max-w-full rounded-xl object-contain select-none"
        />
        <button
          type="button"
          onClick={() => ir(-1)}
          aria-label="Foto anterior"
          className={cn(boton, "absolute top-1/2 left-5 -mt-[26px] max-[960px]:hidden")}
        >
          <IcoIzq size={20} />
        </button>
        <button
          type="button"
          onClick={() => ir(1)}
          aria-label="Foto siguiente"
          className={cn(boton, "absolute top-1/2 right-5 -mt-[26px] max-[960px]:hidden")}
        >
          <IcoDer size={20} />
        </button>
      </div>
      <div ref={tira} className="noscroll flex justify-center-safe gap-2 overflow-x-auto px-6 pt-4 pb-1">
        {visor.fotos.map((f, k) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              dir.current = k > i ? 1 : -1;
              setIndiceVisor(k);
            }}
            aria-label={`Ver foto ${k + 1}`}
            aria-current={k === i ? "true" : undefined}
            className={cn(
              "h-[58px] w-[84px] flex-none cursor-pointer overflow-hidden rounded-[10px] border-2 transition-opacity",
              k === i ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-80",
            )}
          >
            <Foto id={f.id} alt="" sizes="84px" />
          </button>
        ))}
      </div>
    </div>
  );
}
