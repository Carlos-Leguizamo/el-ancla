"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { TARIFAS } from "@/content/tarifas";
import { cn } from "@/lib/cn";
import { formatearFecha, formatearMes, grillaMes, partes, type ISODate } from "@/lib/fechas";
import { esFestivo } from "@/lib/festivos";
import { clasificarNoche, formatearCOP } from "@/lib/tarifas";
import type { CodigoTemporada } from "@/types";
import { NeuIconButton } from "../ui/neu";
import { useHoy, useReserva } from "./BookingProvider";

const COLOR: Record<CodigoTemporada, string> = {
  AE: "bg-season-ae",
  A: "bg-season-a",
  M: "bg-season-m",
  B: "bg-season-b",
};
const DIAS = ["L", "M", "X", "J", "V", "S", "D"];

export function LeyendaTemporadas({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-ink-soft", className)}>
      {(Object.keys(TARIFAS.temporadas) as CodigoTemporada[]).map((c) => (
        <li key={c} className="flex items-center gap-1.5">
          <span className={cn("size-2.5 rounded-full", COLOR[c])} aria-hidden="true" />
          {TARIFAS.temporadas[c].nombre}
          <span className="text-ink-mute">{formatearCOP(TARIFAS.temporadas[c].precioNoche)}</span>
        </li>
      ))}
    </ul>
  );
}

function Mes({
  anio,
  mes,
  hoy,
  hover,
  setHover,
  grande,
}: {
  anio: number;
  mes: number;
  hoy: ISODate;
  hover: ISODate | null;
  setHover: (d: ISODate | null) => void;
  grande?: boolean;
}) {
  const { llegada, salida, seleccionarDia } = useReserva();
  const finRango = salida ?? (llegada && hover && hover > llegada ? hover : null);

  return (
    <div className="min-w-0 flex-1">
      <p className="mb-3 flex h-9 items-center justify-center text-[15px] font-semibold text-ink">
        {formatearMes(anio, mes)}
      </p>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {DIAS.map((d, i) => (
          <span key={i} className="pb-1 text-[11px] font-semibold text-ink-mute" aria-hidden="true">
            {d}
          </span>
        ))}
        {grillaMes(anio, mes).map((dia, i) => {
          if (!dia) return <span key={`v-${i}`} />;
          const pasado = dia < hoy;
          const { temporada, motivo } = clasificarNoche(dia);
          const festivo = esFestivo(dia);
          const esInicio = dia === llegada;
          const esFin = dia === finRango;
          const enRango = Boolean(llegada && finRango && dia > llegada && dia < finRango);
          const seleccionado = esInicio || esFin;
          const etiqueta = `${formatearFecha(dia)}. Noche ${TARIFAS.temporadas[temporada].nombre}, ${formatearCOP(
            TARIFAS.temporadas[temporada].precioNoche,
          )}. ${motivo}${festivo ? `. Festivo: ${festivo.nombre}` : ""}`;

          return (
            <div
              key={dia}
              className={cn(
                "relative flex justify-center py-0.5",
                enRango && "bg-lake-soft",
                esInicio && finRango && "rounded-l-full bg-lake-soft",
                esFin && llegada && "rounded-r-full bg-lake-soft",
              )}
            >
              <button
                type="button"
                disabled={pasado}
                onClick={() => seleccionarDia(dia)}
                onMouseEnter={() => setHover(dia)}
                onFocus={() => setHover(dia)}
                aria-label={etiqueta}
                aria-pressed={seleccionado}
                title={pasado ? undefined : etiqueta}
                className={cn(
                  "relative grid place-items-center rounded-full font-medium tabular-nums focus-ring transition-[box-shadow,transform,color] duration-150",
                  grande ? "size-11 text-[15px]" : "size-9 text-[13px]",
                  pasado && "text-ink-mute/45 line-through decoration-1",
                  !pasado && !seleccionado && "text-ink hover:neu-raised-sm active:scale-95",
                  seleccionado && "bg-lake text-white shadow-[3px_3px_8px_var(--shadow-dark)] dark:text-[#10232b]",
                  festivo && !seleccionado && !pasado && "text-clay",
                )}
              >
                {partes(dia).dia}
                {!pasado && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-1 size-1 rounded-full",
                      seleccionado ? "bg-white/90" : COLOR[temporada],
                    )}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Calendario de rango con colores de temporada por noche.
 * - 1 mes en el panel lateral, 2 meses en la página de reservas.
 */
export function Calendario({ meses = 1, grande }: { meses?: 1 | 2; grande?: boolean }) {
  const hoy = useHoy();
  const [offset, setOffset] = useState(0);
  const [hover, setHover] = useState<ISODate | null>(null);

  if (!hoy) {
    return (
      <div className={cn("animate-pulse rounded-neu-lg neu-inset-sm", grande ? "h-96" : "h-80")} aria-hidden="true" />
    );
  }

  const { anio, mes } = partes(hoy);
  const visibles = Array.from({ length: meses }, (_, i) => {
    const total = mes - 1 + offset + i;
    return { anio: anio + Math.floor(total / 12), mes: (total % 12) + 1 };
  });

  return (
    <div onMouseLeave={() => setHover(null)}>
      <div className="relative">
        <div className="absolute inset-x-0 top-0 flex justify-between">
          <NeuIconButton
            label="Mes anterior"
            className="size-9"
            disabled={offset === 0}
            onClick={() => setOffset((o) => Math.max(0, o - 1))}
          >
            <ChevronLeft className="size-4" />
          </NeuIconButton>
          <NeuIconButton
            label="Mes siguiente"
            className="size-9"
            disabled={offset >= 17}
            onClick={() => setOffset((o) => o + 1)}
          >
            <ChevronRight className="size-4" />
          </NeuIconButton>
        </div>
        <div className={cn("flex", meses === 2 ? "flex-col gap-8 @2xl:flex-row @2xl:gap-10" : "")}>
          {visibles.map((v) => (
            <Mes key={`${v.anio}-${v.mes}`} {...v} hoy={hoy} hover={hover} setHover={setHover} grande={grande} />
          ))}
        </div>
      </div>
    </div>
  );
}
