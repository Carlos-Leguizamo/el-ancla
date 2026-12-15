"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { cn } from "@/lib/cn";
import { formatearFecha, formatearFechaCorta, formatearMes, grillaMes, partes } from "@/lib/fechas";
import { esFestivo } from "@/lib/festivos";
import { motion } from "@/lib/motion";
import { clasificarNoche, formatearCOP } from "@/lib/tarifas";
import { enlaceWhatsApp, mensajeReserva } from "@/lib/whatsapp";
import type { CodigoTemporada } from "@/types";
import { useHoy, useReserva } from "../booking/BookingProvider";
import { IcoCerrar, IcoDer, IcoIzq } from "./Iconos";
import { useLanding } from "./LandingProvider";

const PUNTO: Record<CodigoTemporada, string> = {
  AE: "bg-temporada-ae",
  A: "bg-temporada-a",
  M: "bg-temporada-m",
  B: "bg-temporada-b",
};
const SEMANA = ["L", "M", "X", "J", "V", "S", "D"];

function Contador({
  titulo,
  ayuda,
  valor,
  min,
  max,
  onChange,
}: {
  titulo: string;
  ayuda: string;
  valor: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  const btn =
    "size-9 cursor-pointer rounded-full border border-[#c9d6dc] bg-white text-lg text-tinta disabled:cursor-default disabled:opacity-35";
  return (
    <div className="flex items-center justify-between rounded-2xl border border-linea-suave px-4 py-3">
      <div>
        <span className="block text-[15px] font-bold">{titulo}</span>
        <span className="text-[13px] text-tinta-tenue">{ayuda}</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className={btn}
          disabled={valor <= min}
          onClick={() => onChange(valor - 1)}
          aria-label={`Quitar ${titulo.toLowerCase()}`}
        >
          −
        </button>
        <output className="min-w-5 text-center font-bold" aria-live="polite">
          {valor}
        </output>
        <button
          type="button"
          className={btn}
          disabled={valor >= max}
          onClick={() => onChange(valor + 1)}
          aria-label={`Agregar ${titulo.toLowerCase()}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

/**
 * Split View: panel derecho de 440 px que empuja la página (en móvil, pantalla completa).
 * Calcula la tarifa por temporada y arma la solicitud para WhatsApp.
 */
export function Cotizador() {
  const { panelAbierto } = useLanding();
  return panelAbierto ? <Panel /> : null;
}

function Panel() {
  const { cerrarPanel } = useLanding();
  const r = useReserva();
  const hoy = useHoy();
  const [mes, setMes] = useState(0);
  const raiz = useRef<HTMLElement>(null);
  const c = r.cotizacion;

  useEffect(() => {
    raiz.current?.querySelector<HTMLButtonElement>("[data-panel-close]")?.focus();
    const refrescar = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    if (motion.activo()) {
      gsap.from(raiz.current, { xPercent: 100, duration: 0.85, ease: "expo.out" });
      gsap.from("[data-day]", {
        opacity: 0,
        scale: 0.5,
        duration: 0.5,
        stagger: 0.012,
        ease: "back.out(1.8)",
        delay: 0.25,
      });
    }
    return () => {
      window.clearTimeout(refrescar);
      window.setTimeout(() => ScrollTrigger.refresh(), 600);
    };
  }, []);

  useEffect(() => {
    if (c && motion.activo()) gsap.from("[data-total]", { opacity: 0, scale: 0.9, duration: 0.7, ease: "back.out(2)" });
  }, [c?.salida]); // eslint-disable-line react-hooks/exhaustive-deps

  const cerrar = () => {
    if (motion.activo() && raiz.current)
      gsap.to(raiz.current, { xPercent: 100, duration: 0.5, ease: "expo.in", onComplete: cerrarPanel });
    else cerrarPanel();
  };

  const cambiarMes = (d: number) => {
    setMes((m) => Math.min(17, Math.max(0, m + d)));
    if (motion.activo())
      requestAnimationFrame(() =>
        gsap.from("[data-day]", { opacity: 0, y: 10, duration: 0.4, stagger: 0.008, ease: "power3.out" }),
      );
  };

  let visible = { anio: 0, mes: 1 };
  if (hoy) {
    const p = partes(hoy);
    const total = p.mes - 1 + mes;
    visible = { anio: p.anio + Math.floor(total / 12), mes: (total % 12) + 1 };
  }

  const msg = c
    ? mensajeReserva({ cotizacion: c, huespedes: r.huespedes, mascotas: r.mascotas })
    : SITE.whatsapp.saludo;

  return (
    <aside
      ref={raiz}
      data-lenis-prevent
      role="dialog"
      aria-label="Cotizador de estadía"
      onKeyDown={(e) => e.key === "Escape" && cerrar()}
      className="fixed inset-y-0 right-0 z-40 box-border noscroll w-[440px] overflow-y-auto border-l border-linea bg-white px-[30px] pt-8 pb-10 shadow-[-24px_0_60px_rgba(14,37,51,0.14)] max-[960px]:w-full"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="m-0 text-xs font-bold tracking-[0.22em] text-represa">COTIZA TU ESTADÍA</p>
          <h2 className="mt-2.5 font-serif text-[34px] leading-[1.1] font-medium">
            {c ? `${formatearFechaCorta(c.llegada)} – ${formatearFechaCorta(c.salida)}` : "Elige tus fechas"}
          </h2>
        </div>
        <button
          type="button"
          data-panel-close
          onClick={cerrar}
          aria-label="Cerrar cotizador"
          className="flex size-[42px] flex-none cursor-pointer items-center justify-center rounded-full border border-linea"
        >
          <IcoCerrar />
        </button>
      </div>

      <div className="mt-[26px] rounded-[18px] border border-linea-suave p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => cambiarMes(-1)}
            disabled={mes === 0}
            aria-label="Mes anterior"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-linea-suave disabled:cursor-default disabled:opacity-35"
          >
            <IcoIzq size={16} />
          </button>
          <span className="text-base font-bold">{hoy ? formatearMes(visible.anio, visible.mes) : " "}</span>
          <button
            type="button"
            onClick={() => cambiarMes(1)}
            disabled={mes >= 17}
            aria-label="Mes siguiente"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-linea-suave disabled:opacity-35"
          >
            <IcoDer size={16} />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-7 text-center">
          {SEMANA.map((d, i) => (
            <span key={i} className="pb-1.5 text-[11px] font-bold text-tinta-tenue" aria-hidden="true">
              {d}
            </span>
          ))}
          {hoy &&
            grillaMes(visible.anio, visible.mes).map((dia, i) => {
              if (!dia) return <span key={`v${i}`} />;
              const pasado = dia < hoy;
              const { temporada, motivo } = clasificarNoche(dia);
              const festivo = esFestivo(dia);
              const extremo = dia === r.llegada || dia === r.salida;
              const dentro = Boolean(r.llegada && r.salida && dia > r.llegada && dia < r.salida);
              return (
                <div
                  key={dia}
                  className={cn(
                    "py-0.5",
                    dentro && "bg-[#e3eef2]",
                    dia === r.llegada && r.salida && "bg-[linear-gradient(90deg,transparent_50%,#e3eef2_50%)]",
                    dia === r.salida && r.llegada && "bg-[linear-gradient(90deg,#e3eef2_50%,transparent_50%)]",
                  )}
                >
                  <button
                    type="button"
                    data-day
                    disabled={pasado}
                    onClick={() => r.seleccionarDia(dia)}
                    aria-pressed={extremo}
                    aria-label={`${formatearFecha(dia)}. Noche ${TARIFAS.temporadas[temporada].nombre}, ${formatearCOP(TARIFAS.temporadas[temporada].precioNoche)}. ${motivo}${festivo ? `. Festivo: ${festivo.nombre}` : ""}`}
                    className={cn(
                      "relative mx-auto flex size-10 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                      pasado ? "cursor-default text-[#b6c3c9]" : "cursor-pointer hover:bg-bruma",
                      extremo
                        ? "bg-noche text-white hover:bg-noche"
                        : festivo && !pasado
                          ? "text-festivo"
                          : !pasado && "text-tinta",
                    )}
                  >
                    {partes(dia).dia}
                    {!pasado && (
                      <span
                        className={cn(
                          "absolute bottom-1 left-1/2 -ml-0.5 size-1 rounded-full",
                          extremo ? "bg-white" : PUNTO[temporada],
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              );
            })}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 border-t border-bruma pt-3 text-xs text-tinta-suave">
          {(["AE", "A", "M", "B"] as CodigoTemporada[]).map((k) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", PUNTO[k])} aria-hidden="true" />
              {TARIFAS.temporadas[k].nombre}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        <Contador
          titulo="Huéspedes"
          ayuda="Adultos y niños"
          valor={r.huespedes}
          min={1}
          max={SITE.huespedesMaximo}
          onChange={r.setHuespedes}
        />
        <Contador
          titulo="Mascotas"
          ayuda="Pequeñas o medianas, máx. 2"
          valor={r.mascotas}
          min={0}
          max={SITE.mascotas.maximo}
          onChange={r.setMascotas}
        />
      </div>

      <div className="mt-4 rounded-[18px] bg-bruma p-5" aria-live="polite">
        {c ? (
          <>
            <div data-total className="flex items-baseline justify-between">
              <span className="text-[15px] text-tinta-suave">
                {c.noches.length} {c.noches.length === 1 ? "noche" : "noches"}
              </span>
              <span className="font-serif text-[38px] font-semibold">{formatearCOP(c.total)}</span>
            </div>
            {c.resumen.map((x) => (
              <div key={x.temporada} className="mt-1.5 flex justify-between gap-3 text-sm text-tinta-suave">
                <span className="inline-flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", PUNTO[x.temporada])} aria-hidden="true" />
                  {TARIFAS.temporadas[x.temporada].nombre} · {x.noches} ×{" "}
                  {formatearCOP(TARIFAS.temporadas[x.temporada].precioNoche)}
                </span>
                <span>{formatearCOP(x.subtotal)}</span>
              </div>
            ))}
          </>
        ) : (
          <p className="m-0 text-center text-[15px] text-tinta-suave">
            {r.llegada
              ? "Ahora elige el día de salida."
              : "Toca el día de llegada y luego el de salida. Cada punto de color indica la temporada de esa noche."}
          </p>
        )}
      </div>

      <a
        href={enlaceWhatsApp(msg)}
        aria-disabled={!c}
        className={cn(
          "mt-[18px] flex h-14 items-center justify-center rounded-full text-base font-bold text-white transition-colors",
          c ? "bg-represa hover:bg-noche" : "pointer-events-none bg-[#9fb6c1]",
        )}
      >
        Solicitar por WhatsApp
      </a>
      <p className="mt-3.5 text-center text-xs leading-relaxed text-tinta-tenue">
        Aún no se cobra nada. Te confirmamos disponibilidad por WhatsApp.
      </p>
    </aside>
  );
}
