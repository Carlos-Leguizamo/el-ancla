import { crearFecha, diaSemana, sumarDias, type ISODate } from "./fechas";

/**
 * Festivos de Colombia (Ley 51 de 1983, "Ley Emiliani").
 * - Fijos: no se trasladan.
 * - Trasladables: pasan al lunes siguiente si no caen en lunes.
 * - Religiosos móviles: se calculan a partir del Domingo de Pascua.
 */

/** Domingo de Pascua (algoritmo gregoriano anónimo / Meeus). */
export function domingoDePascua(anio: number): ISODate {
  const a = anio % 19;
  const b = Math.floor(anio / 100);
  const c = anio % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return crearFecha(anio, mes, dia);
}

function siguienteLunes(iso: ISODate): ISODate {
  const dow = diaSemana(iso);
  if (dow === 1) return iso;
  return sumarDias(iso, (8 - dow) % 7);
}

export interface Festivo {
  fecha: ISODate;
  nombre: string;
}

const cache = new Map<number, Festivo[]>();

export function festivosDeColombia(anio: number): Festivo[] {
  const enCache = cache.get(anio);
  if (enCache) return enCache;

  const fijos: Festivo[] = [
    { fecha: crearFecha(anio, 1, 1), nombre: "Año Nuevo" },
    { fecha: crearFecha(anio, 5, 1), nombre: "Día del Trabajo" },
    { fecha: crearFecha(anio, 7, 20), nombre: "Día de la Independencia" },
    { fecha: crearFecha(anio, 8, 7), nombre: "Batalla de Boyacá" },
    { fecha: crearFecha(anio, 12, 8), nombre: "Inmaculada Concepción" },
    { fecha: crearFecha(anio, 12, 25), nombre: "Navidad" },
  ];

  const trasladables: Festivo[] = (
    [
      [1, 6, "Reyes Magos"],
      [3, 19, "San José"],
      [6, 29, "San Pedro y San Pablo"],
      [8, 15, "Asunción de la Virgen"],
      [10, 12, "Día de la Raza"],
      [11, 1, "Todos los Santos"],
      [11, 11, "Independencia de Cartagena"],
    ] as const
  ).map(([mes, dia, nombre]) => ({ fecha: siguienteLunes(crearFecha(anio, mes, dia)), nombre }));

  const pascua = domingoDePascua(anio);
  const moviles: Festivo[] = [
    { fecha: sumarDias(pascua, -3), nombre: "Jueves Santo" },
    { fecha: sumarDias(pascua, -2), nombre: "Viernes Santo" },
    { fecha: sumarDias(pascua, 43), nombre: "Ascensión del Señor" },
    { fecha: sumarDias(pascua, 64), nombre: "Corpus Christi" },
    { fecha: sumarDias(pascua, 71), nombre: "Sagrado Corazón" },
  ];

  const lista = [...fijos, ...trasladables, ...moviles].sort((x, y) => x.fecha.localeCompare(y.fecha));
  cache.set(anio, lista);
  return lista;
}

export function esFestivo(iso: ISODate): Festivo | undefined {
  const anio = Number(iso.slice(0, 4));
  return festivosDeColombia(anio).find((f) => f.fecha === iso);
}
