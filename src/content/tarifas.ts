import type { ConfigTarifas } from "@/types";

/**
 * Tarifas oficiales de la cabaña (plan "2 días 1 noche" = precio por noche).
 * Las reglas de temporada se aplican en src/lib/tarifas.ts con esta prioridad:
 * Alta Especial > Alta > Media > Baja.
 *
 * ⚠️ Fechas a confirmar con el propietario:
 *   - Noches de San Pedro (por defecto 28 y 29 de junio).
 *   - Fiestas del municipio de Yaguará (agregar en nochesAltaEspecialPuntuales cada año).
 */
export const TARIFAS: ConfigTarifas = {
  temporadas: {
    AE: {
      codigo: "AE",
      nombre: "Alta Especial",
      precioNoche: 750_000,
      descripcion: "Noches de fechas específicas: Navidad, fin de año, San Pedro y fiestas del municipio.",
    },
    A: {
      codigo: "A",
      nombre: "Alta",
      precioNoche: 600_000,
      descripcion: "Puentes festivos y fines de semana del mes de las madres y del mes de amor y amistad.",
    },
    M: {
      codigo: "M",
      nombre: "Media",
      precioNoche: 500_000,
      descripcion: "Noches de viernes y sábado que no coinciden con festivos ni con temporada alta.",
    },
    B: {
      codigo: "B",
      nombre: "Baja",
      precioNoche: 500_000,
      descripcion: "Noches entre semana fuera de puentes festivos y temporadas altas.",
    },
  },
  nochesAltaEspecial: [
    { mes: 12, dia: 24, motivo: "Nochebuena" },
    { mes: 12, dia: 31, motivo: "Fin de año" },
    { mes: 6, dia: 28, motivo: "Fiestas de San Pedro" },
    { mes: 6, dia: 29, motivo: "Fiestas de San Pedro" },
  ],
  mesesAltaFinDeSemana: [
    { mes: 5, motivo: "Mes de las madres" },
    { mes: 9, motivo: "Mes de amor y amistad" },
  ],
  nochesAltaEspecialPuntuales: [],
};
