"use client";

import { CalendarPlus } from "lucide-react";
import { formatearFecha, sumarDias, diaSemana, partes } from "@/lib/fechas";
import { festivosDeColombia } from "@/lib/festivos";
import { useHoy, useReserva } from "../booking/BookingProvider";

/**
 * Lista de los próximos puentes festivos. Al tocar uno se precarga el
 * rango en el cotizador (panel secundario) — interacción entre paneles.
 */
export function ProximosFestivos() {
  const hoy = useHoy();
  const { fijarRango } = useReserva();

  if (!hoy) return <div className="h-64 animate-pulse rounded-neu-lg neu-inset-sm" aria-hidden="true" />;

  const { anio } = partes(hoy);
  const proximos = [...festivosDeColombia(anio), ...festivosDeColombia(anio + 1)]
    .filter((f) => f.fecha > hoy)
    .slice(0, 6);

  /** Rango sugerido: desde el viernes/sábado previo hasta el día siguiente al festivo. */
  const rangoPuente = (fecha: string) => {
    const dow = diaSemana(fecha);
    if (dow === 1) return { llegada: sumarDias(fecha, -3), salida: sumarDias(fecha, 1) }; // lunes festivo
    if (dow === 5) return { llegada: sumarDias(fecha, -1), salida: sumarDias(fecha, 2) }; // viernes festivo
    return { llegada: sumarDias(fecha, -1), salida: sumarDias(fecha, 1) };
  };

  return (
    <ul className="grid gap-3 @xl:grid-cols-2">
      {proximos.map((f) => {
        const r = rangoPuente(f.fecha);
        return (
          <li key={f.fecha}>
            <button
              type="button"
              onClick={() => fijarRango(r.llegada > hoy ? r.llegada : hoy, r.salida)}
              className="group flex w-full neu-press items-center gap-3 rounded-2xl p-4 text-left neu-raised-sm focus-ring"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl text-season-a neu-inset-sm">
                <CalendarPlus className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-ink">{f.nombre}</span>
                <span className="block text-[13px] text-ink-mute">{formatearFecha(f.fecha)}</span>
              </span>
              <span className="text-[12px] font-semibold text-lake opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                Cotizar
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
