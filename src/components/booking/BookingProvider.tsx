"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { SITE } from "@/content/site";
import { hoyLocal, type ISODate } from "@/lib/fechas";
import { cotizar, type Cotizacion } from "@/lib/tarifas";

/**
 * Estado compartido del cotizador.
 * Vive en el layout, así el panel secundario del Split View conserva las
 * fechas mientras el visitante navega por el panel principal.
 */
interface EstadoReserva {
  llegada: ISODate | null;
  salida: ISODate | null;
  huespedes: number;
  mascotas: number;
  nombre: string;
  nota: string;
}

interface ContextoReserva extends EstadoReserva {
  cotizacion: Cotizacion | null;
  seleccionarDia: (dia: ISODate) => void;
  fijarRango: (llegada: ISODate, salida: ISODate) => void;
  setHuespedes: (n: number) => void;
  setMascotas: (n: number) => void;
  setNombre: (v: string) => void;
  setNota: (v: string) => void;
  limpiar: () => void;
}

const Ctx = createContext<ContextoReserva | null>(null);

const INICIAL: EstadoReserva = { llegada: null, salida: null, huespedes: 2, mascotas: 0, nombre: "", nota: "" };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function BookingProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoReserva>(INICIAL);

  const seleccionarDia = useCallback((dia: ISODate) => {
    setEstado((e) => {
      // Primer clic o reinicio: fija la llegada. Segundo clic posterior: fija la salida.
      if (!e.llegada || e.salida || dia <= e.llegada) return { ...e, llegada: dia, salida: null };
      return { ...e, salida: dia };
    });
  }, []);

  const valor = useMemo<ContextoReserva>(() => {
    const cotizacion = estado.llegada && estado.salida ? cotizar(estado.llegada, estado.salida) : null;
    return {
      ...estado,
      cotizacion,
      seleccionarDia,
      fijarRango: (llegada, salida) => setEstado((e) => ({ ...e, llegada, salida })),
      setHuespedes: (n) => setEstado((e) => ({ ...e, huespedes: clamp(n, 1, SITE.huespedesMaximo) })),
      setMascotas: (n) => setEstado((e) => ({ ...e, mascotas: clamp(n, 0, SITE.mascotas.maximo) })),
      setNombre: (nombre) => setEstado((e) => ({ ...e, nombre })),
      setNota: (nota) => setEstado((e) => ({ ...e, nota })),
      limpiar: () => setEstado((e) => ({ ...INICIAL, nombre: e.nombre })),
    };
  }, [estado, seleccionarDia]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useReserva(): ContextoReserva {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useReserva debe usarse dentro de <BookingProvider>");
  return ctx;
}

const noSuscribir = () => () => {};

/**
 * Fecha de hoy del visitante. Devuelve null durante el render estático
 * (build) para evitar diferencias de hidratación con el navegador.
 */
export function useHoy(): ISODate | null {
  return useSyncExternalStore(noSuscribir, hoyLocal, () => null);
}
