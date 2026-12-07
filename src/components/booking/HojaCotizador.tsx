"use client";

import { CalendarDays, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TARIFAS } from "@/content/tarifas";
import { formatearFechaCorta } from "@/lib/fechas";
import { formatearCOP } from "@/lib/tarifas";
import { NeuButton, NeuIconButton } from "../ui/neu";
import { BookingPanel } from "./BookingPanel";
import { useReserva } from "./BookingProvider";

const DESDE = Math.min(...Object.values(TARIFAS.temporadas).map((t) => t.precioNoche));

/**
 * Versión móvil del panel secundario: una píldora flotante con el resumen
 * que abre el cotizador en una hoja inferior (<dialog> nativo, accesible).
 */
export function HojaCotizador() {
  const pathname = usePathname();
  const { cotizacion, llegada, salida } = useReserva();
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (abierta && !d.open) {
      d.showModal();
      d.scrollTop = 0;
    }
    if (!abierta && d.open) d.close();
  }, [abierta]);

  // En /reservar el cotizador ya está en la página.
  if (pathname.startsWith("/reservar")) return null;

  const resumen = cotizacion
    ? `${formatearFechaCorta(llegada!)} → ${formatearFechaCorta(salida!)}`
    : "Elige tus fechas";

  return (
    <>
      <div
        className="fixed inset-x-3 bottom-[92px] z-30 lg:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center gap-3 rounded-full bg-surface/90 py-2 pr-2 pl-5 shadow-[0_8px_24px_var(--shadow-dark),inset_1px_1px_0_var(--edge)] backdrop-blur-xl">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[15px] font-bold text-ink tabular-nums">
              {cotizacion ? formatearCOP(cotizacion.total) : `Desde ${formatearCOP(DESDE)}`}
              {!cotizacion && <span className="font-medium text-ink-mute"> / noche</span>}
            </p>
            <p className="truncate text-[12px] text-ink-mute">{resumen}</p>
          </div>
          <NeuButton variante="accent" tamano="md" onClick={() => setAbierta(true)}>
            <CalendarDays className="size-4" aria-hidden="true" />
            Cotizar
          </NeuButton>
        </div>
      </div>

      <dialog
        ref={dialogo}
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && setAbierta(false)}
        aria-label="Cotizador de estadía"
        className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 backdrop:bg-black/35 backdrop:backdrop-blur-sm lg:hidden"
      >
        {abierta && (
          <div className="animate-sheet-up rounded-t-[32px] bg-surface px-5 pt-3 pb-8 shadow-[0_-10px_40px_var(--shadow-dark)]">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/15" aria-hidden="true" />
            <div className="mb-2 flex justify-end">
              <NeuIconButton label="Cerrar cotizador" className="size-9" autoFocus onClick={() => setAbierta(false)}>
                <X className="size-4" />
              </NeuIconButton>
            </div>
            <BookingPanel />
          </div>
        )}
      </dialog>
    </>
  );
}
