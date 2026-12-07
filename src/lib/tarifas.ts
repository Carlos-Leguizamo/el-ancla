import { TARIFAS } from "@/content/tarifas";
import type { CodigoTemporada, ConfigTarifas } from "@/types";
import { diaSemana, diferenciaDias, partes, sumarDias, type ISODate } from "./fechas";
import { esFestivo } from "./festivos";

export interface NocheCotizada {
  /** Fecha de la noche (se llega este día y se sale al siguiente). */
  fecha: ISODate;
  temporada: CodigoTemporada;
  precio: number;
  motivo: string;
}

export interface Cotizacion {
  llegada: ISODate;
  salida: ISODate;
  noches: NocheCotizada[];
  total: number;
  resumen: { temporada: CodigoTemporada; noches: number; subtotal: number }[];
}

const esFinDeSemana = (iso: ISODate) => {
  const d = diaSemana(iso);
  return d === 0 || d === 6;
};
const esNoLaboral = (iso: ISODate) => esFinDeSemana(iso) || Boolean(esFestivo(iso));

/**
 * Devuelve el festivo del "puente" al que pertenece un día no laboral, si existe.
 * Un puente es un bloque continuo de días no laborales (sábados, domingos y festivos)
 * que contiene al menos un festivo.
 */
function festivoDelPuente(dia: ISODate): string | undefined {
  if (!esNoLaboral(dia)) return undefined;
  let inicio = dia;
  while (esNoLaboral(sumarDias(inicio, -1))) inicio = sumarDias(inicio, -1);
  for (let d = inicio; esNoLaboral(d); d = sumarDias(d, 1)) {
    const f = esFestivo(d);
    if (f) return f.nombre;
  }
  return undefined;
}

/** Clasifica una noche según las reglas de la cabaña (prioridad AE > A > M > B). */
export function clasificarNoche(
  fecha: ISODate,
  config: ConfigTarifas = TARIFAS,
): { temporada: CodigoTemporada; motivo: string } {
  const { mes, dia } = partes(fecha);

  const puntual = config.nochesAltaEspecialPuntuales.find((n) => n.fecha === fecha);
  if (puntual) return { temporada: "AE", motivo: puntual.motivo };
  const recurrente = config.nochesAltaEspecial.find((n) => n.mes === mes && n.dia === dia);
  if (recurrente) return { temporada: "AE", motivo: recurrente.motivo };

  // La noche pertenece a un puente si el día siguiente forma parte de él.
  const puente = festivoDelPuente(sumarDias(fecha, 1));
  if (puente) return { temporada: "A", motivo: `Puente festivo · ${puente}` };

  const dow = diaSemana(fecha);
  const viernesOSabado = dow === 5 || dow === 6;
  if (viernesOSabado) {
    const mesAlto = config.mesesAltaFinDeSemana.find((m) => m.mes === mes);
    if (mesAlto) return { temporada: "A", motivo: mesAlto.motivo };
    return { temporada: "M", motivo: "Fin de semana" };
  }
  return { temporada: "B", motivo: dow === 0 ? "Domingo" : "Entre semana" };
}

export function cotizar(llegada: ISODate, salida: ISODate, config: ConfigTarifas = TARIFAS): Cotizacion {
  const totalNoches = diferenciaDias(llegada, salida);
  if (totalNoches < 1) throw new RangeError("La salida debe ser posterior a la llegada.");

  const noches: NocheCotizada[] = [];
  for (let i = 0; i < totalNoches; i++) {
    const fecha = sumarDias(llegada, i);
    const { temporada, motivo } = clasificarNoche(fecha, config);
    noches.push({ fecha, temporada, motivo, precio: config.temporadas[temporada].precioNoche });
  }

  const orden: CodigoTemporada[] = ["AE", "A", "M", "B"];
  const resumen = orden
    .map((t) => {
      const delTipo = noches.filter((n) => n.temporada === t);
      return { temporada: t, noches: delTipo.length, subtotal: delTipo.reduce((s, n) => s + n.precio, 0) };
    })
    .filter((r) => r.noches > 0);

  return { llegada, salida, noches, total: noches.reduce((s, n) => s + n.precio, 0), resumen };
}

const fmtCOP = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});
/** "$ 750.000" → "$750.000" (formato habitual en Colombia). */
export const formatearCOP = (valor: number) => fmtCOP.format(valor).replace(/\s/g, "");
