"use client";

import { ChevronDown, Minus, PawPrint, Plus, RotateCcw, Send, Users } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { cn } from "@/lib/cn";
import { formatearFechaCorta } from "@/lib/fechas";
import { formatearCOP } from "@/lib/tarifas";
import { enlaceWhatsApp, mensajeReserva } from "@/lib/whatsapp";
import type { CodigoTemporada } from "@/types";
import { NeuButton, NeuIconButton } from "../ui/neu";
import { useReserva } from "./BookingProvider";
import { Calendario, LeyendaTemporadas } from "./Calendario";

const PRECIO_DESDE = Math.min(...Object.values(TARIFAS.temporadas).map((t) => t.precioNoche));
const COLOR: Record<CodigoTemporada, string> = {
  AE: "bg-season-ae",
  A: "bg-season-a",
  M: "bg-season-m",
  B: "bg-season-b",
};

function Contador({
  icono,
  titulo,
  ayuda,
  valor,
  min,
  max,
  onChange,
}: {
  icono: React.ReactNode;
  titulo: string;
  ayuda: string;
  valor: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl text-lake neu-inset-sm">{icono}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold text-ink">{titulo}</p>
        <p className="text-[12px] text-ink-mute">{ayuda}</p>
      </div>
      <div className="flex items-center gap-2">
        <NeuIconButton
          label={`Quitar ${titulo.toLowerCase()}`}
          className="size-9"
          disabled={valor <= min}
          onClick={() => onChange(valor - 1)}
        >
          <Minus className="size-4" />
        </NeuIconButton>
        <output className="w-6 text-center text-[17px] font-semibold tabular-nums" aria-live="polite">
          {valor}
        </output>
        <NeuIconButton
          label={`Agregar ${titulo.toLowerCase()}`}
          className="size-9"
          disabled={valor >= max}
          onClick={() => onChange(valor + 1)}
        >
          <Plus className="size-4" />
        </NeuIconButton>
      </div>
    </div>
  );
}

function CampoFecha({ etiqueta, valor, activo }: { etiqueta: string; valor: string | null; activo: boolean }) {
  return (
    <div
      className={cn(
        "flex-1 rounded-2xl px-4 py-2.5 transition-shadow",
        activo ? "ring-2 neu-pressed ring-lake/40" : "neu-inset-sm",
      )}
    >
      <p className="text-[11px] font-semibold tracking-wide text-ink-mute uppercase">{etiqueta}</p>
      <p className={cn("text-[15px] font-semibold", valor ? "text-ink" : "text-ink-mute")}>{valor ?? "Elegir"}</p>
    </div>
  );
}

/**
 * Cotizador: panel secundario del Split View (escritorio) y hoja inferior (móvil).
 * Calcula la tarifa por noche según la temporada y arma la solicitud para WhatsApp.
 */
export function BookingPanel({ conCalendario = true, className }: { conCalendario?: boolean; className?: string }) {
  const r = useReserva();
  const [verDetalle, setVerDetalle] = useState(false);
  const c = r.cotizacion;

  const enviar = () => {
    if (!c) return;
    const url = enlaceWhatsApp(
      mensajeReserva({ cotizacion: c, huespedes: r.huespedes, mascotas: r.mascotas, nombre: r.nombre, nota: r.nota }),
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.12em] text-clay uppercase">Cotiza tu estadía</p>
          <p className="mt-1 text-[15px] text-ink-soft">
            Desde <span className="text-2xl font-bold tracking-tight text-ink">{formatearCOP(PRECIO_DESDE)}</span> /
            noche
          </p>
        </div>
        {(r.llegada || r.salida) && (
          <NeuIconButton label="Limpiar fechas" className="size-9" onClick={r.limpiar}>
            <RotateCcw className="size-4" />
          </NeuIconButton>
        )}
      </header>

      <div className="flex gap-3">
        <CampoFecha etiqueta="Llegada" valor={r.llegada && formatearFechaCorta(r.llegada)} activo={!r.llegada} />
        <CampoFecha
          etiqueta="Salida"
          valor={r.salida && formatearFechaCorta(r.salida)}
          activo={Boolean(r.llegada && !r.salida)}
        />
      </div>

      {conCalendario && (
        <section aria-label="Calendario de disponibilidad y temporadas" className="rounded-neu-lg p-4 neu-raised">
          <Calendario />
          <LeyendaTemporadas className="mt-4 justify-center border-t border-ink/5 pt-3" />
        </section>
      )}

      <section aria-label="Huéspedes y mascotas" className="flex flex-col gap-4 rounded-neu-lg p-4 neu-raised">
        <Contador
          icono={<Users className="size-5" />}
          titulo="Huéspedes"
          ayuda="Adultos y niños"
          valor={r.huespedes}
          min={1}
          max={SITE.huespedesMaximo}
          onChange={r.setHuespedes}
        />
        <div className="h-px bg-ink/5" />
        <Contador
          icono={<PawPrint className="size-5" />}
          titulo="Mascotas"
          ayuda="Pequeñas o medianas, máx. 2"
          valor={r.mascotas}
          min={0}
          max={SITE.mascotas.maximo}
          onChange={r.setMascotas}
        />
      </section>

      <section aria-live="polite" className="rounded-neu-lg p-5 neu-inset">
        {c ? (
          <>
            <div className="flex items-baseline justify-between">
              <p className="text-[15px] text-ink-soft">
                {c.noches.length} {c.noches.length === 1 ? "noche" : "noches"}
              </p>
              <p className="text-3xl font-bold tracking-tight text-ink tabular-nums">{formatearCOP(c.total)}</p>
            </div>
            <ul className="mt-3 space-y-1.5">
              {c.resumen.map((x) => (
                <li key={x.temporada} className="flex items-center justify-between text-[14px] text-ink-soft">
                  <span className="flex items-center gap-2">
                    <span className={cn("size-2 rounded-full", COLOR[x.temporada])} aria-hidden="true" />
                    {TARIFAS.temporadas[x.temporada].nombre} · {x.noches} ×{" "}
                    {formatearCOP(TARIFAS.temporadas[x.temporada].precioNoche)}
                  </span>
                  <span className="tabular-nums">{formatearCOP(x.subtotal)}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setVerDetalle((v) => !v)}
              aria-expanded={verDetalle}
              className="mt-3 flex items-center gap-1 rounded-full text-[13px] font-semibold text-lake focus-ring"
            >
              Detalle por noche
              <ChevronDown className={cn("size-4 transition-transform", verDetalle && "rotate-180")} />
            </button>
            {verDetalle && (
              <ul className="animate-fade-in mt-2 space-y-1 border-t border-ink/5 pt-2">
                {c.noches.map((n) => (
                  <li key={n.fecha} className="flex justify-between gap-3 text-[13px]">
                    <span className="text-ink-soft">
                      {formatearFechaCorta(n.fecha)} <span className="text-ink-mute">· {n.motivo}</span>
                    </span>
                    <span className="shrink-0 tabular-nums">{formatearCOP(n.precio)}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="text-center text-[15px] text-ink-soft">
            {r.llegada
              ? "Ahora elige el día de salida."
              : "Elige tus fechas en el calendario para ver el precio al instante."}
          </p>
        )}
      </section>

      <div className="flex flex-col gap-3">
        <label className="sr-only" htmlFor="nombre-reserva">
          Tu nombre
        </label>
        <input
          id="nombre-reserva"
          value={r.nombre}
          onChange={(e) => r.setNombre(e.target.value)}
          placeholder="Tu nombre (opcional)"
          autoComplete="name"
          maxLength={60}
          className="h-12 rounded-2xl bg-transparent px-4 text-[15px] text-ink neu-inset-sm focus-ring placeholder:text-ink-mute"
        />
        <label className="sr-only" htmlFor="nota-reserva">
          Nota para el anfitrión
        </label>
        <textarea
          id="nota-reserva"
          value={r.nota}
          onChange={(e) => r.setNota(e.target.value)}
          placeholder="¿Algo que debamos saber? (opcional)"
          rows={2}
          maxLength={300}
          className="resize-none rounded-2xl bg-transparent px-4 py-3 text-[15px] text-ink neu-inset-sm focus-ring placeholder:text-ink-mute"
        />
      </div>

      <div>
        <NeuButton variante="accent" tamano="lg" className="w-full" disabled={!c} onClick={enviar}>
          <Send className="size-5" aria-hidden="true" />
          Solicitar por WhatsApp
        </NeuButton>
        <p className="mt-3 text-center text-[12px] leading-relaxed text-ink-mute">
          Aún no se cobra nada. Te confirmamos disponibilidad por WhatsApp. Precio estimado según las tarifas vigentes.
        </p>
      </div>
    </div>
  );
}
