/**
 * Utilidades de fechas "solo día" (sin hora ni zona horaria).
 * Se representan como strings ISO "YYYY-MM-DD" y se operan en UTC,
 * así un cálculo da lo mismo en Bogotá, en el servidor de build o en otro país.
 */
export type ISODate = string;

export function toISO(d: Date): ISODate {
  return d.toISOString().slice(0, 10);
}

export function fromISO(iso: ISODate): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function crearFecha(anio: number, mes: number, dia: number): ISODate {
  return toISO(new Date(Date.UTC(anio, mes - 1, dia)));
}

export function sumarDias(iso: ISODate, dias: number): ISODate {
  const d = fromISO(iso);
  d.setUTCDate(d.getUTCDate() + dias);
  return toISO(d);
}

export function diferenciaDias(desde: ISODate, hasta: ISODate): number {
  return Math.round((fromISO(hasta).getTime() - fromISO(desde).getTime()) / 86_400_000);
}

/** 0 = domingo … 6 = sábado */
export function diaSemana(iso: ISODate): number {
  return fromISO(iso).getUTCDay();
}

export function partes(iso: ISODate) {
  const d = fromISO(iso);
  return { anio: d.getUTCFullYear(), mes: d.getUTCMonth() + 1, dia: d.getUTCDate() };
}

/** Fecha de hoy según el calendario local del visitante. */
export function hoyLocal(): ISODate {
  const n = new Date();
  return crearFecha(n.getFullYear(), n.getMonth() + 1, n.getDate());
}

/** Lista de días de un mes con relleno para una grilla que empieza en lunes. */
export function grillaMes(anio: number, mes: number): (ISODate | null)[] {
  const primero = crearFecha(anio, mes, 1);
  const offset = (diaSemana(primero) + 6) % 7; // lunes = 0
  const diasMes = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  const celdas: (ISODate | null)[] = Array.from({ length: offset }, () => null);
  for (let d = 1; d <= diasMes; d++) celdas.push(crearFecha(anio, mes, d));
  while (celdas.length % 7 !== 0) celdas.push(null);
  return celdas;
}

const fmtLarga = new Intl.DateTimeFormat("es-CO", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const fmtCorta = new Intl.DateTimeFormat("es-CO", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const fmtMes = new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" });

export const formatearFecha = (iso: ISODate) => fmtLarga.format(fromISO(iso)).replace(/\./g, "");
export const formatearFechaCorta = (iso: ISODate) => fmtCorta.format(fromISO(iso)).replace(/\./g, "");
export const formatearMes = (anio: number, mes: number) => {
  const t = fmtMes.format(new Date(Date.UTC(anio, mes - 1, 1)));
  return t.charAt(0).toUpperCase() + t.slice(1);
};
