import type { ImagenId } from "@/content/imagenes.generated";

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

export interface Foto {
  id: ImagenId;
  alt: string;
}

export interface Espacio {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  icono: "trees" | "waves" | "flame" | "sofa" | "utensils" | "bed-double";
  fotos: Foto[];
}

export interface Valor {
  titulo: string;
  texto: string;
  icono: "shield-check" | "handshake" | "heart-handshake" | "smile" | "leaf" | "lock";
}

export interface Resena {
  nombre: string;
  texto: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  fuente: "Google" | "Facebook" | "WhatsApp";
  fecha: string;
}

export interface SlideHero {
  titulo: string;
  texto: string;
  foto: Foto;
  cta?: { label: string; href: string };
}
