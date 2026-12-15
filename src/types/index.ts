/** Códigos de temporada definidos por la cabaña. */
export type CodigoTemporada = "AE" | "A" | "M" | "B";

export interface Temporada {
  codigo: CodigoTemporada;
  nombre: string;
  /** Precio por noche (plan "2 días 1 noche") en COP. */
  precioNoche: number;
  descripcion: string;
}

/** Fecha recurrente (día y mes) sin año. Mes de 1 a 12. */
export interface FechaRecurrente {
  mes: number;
  dia: number;
  motivo: string;
}

export interface ConfigTarifas {
  temporadas: Record<CodigoTemporada, Temporada>;
  /** Noches de Alta Especial que se repiten cada año. */
  nochesAltaEspecial: FechaRecurrente[];
  /** Meses (1-12) en los que las noches de viernes y sábado pasan a Alta. */
  mesesAltaFinDeSemana: { mes: number; motivo: string }[];
  /** Noches de Alta Especial de un año puntual (YYYY-MM-DD), p. ej. fiestas del municipio. */
  nochesAltaEspecialPuntuales: { fecha: string; motivo: string }[];
}
