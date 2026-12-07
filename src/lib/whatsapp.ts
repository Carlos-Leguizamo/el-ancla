import { SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { formatearFecha } from "./fechas";
import { formatearCOP, type Cotizacion } from "./tarifas";

export function enlaceWhatsApp(mensaje: string = SITE.whatsapp.saludo): string {
  return `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

export interface DatosSolicitud {
  cotizacion: Cotizacion;
  huespedes: number;
  mascotas: number;
  nombre?: string;
  nota?: string;
}

export function mensajeReserva({ cotizacion, huespedes, mascotas, nombre, nota }: DatosSolicitud): string {
  const n = cotizacion.noches.length;
  const lineas = [
    `Hola, ${nombre?.trim() ? `soy ${nombre.trim()} y ` : ""}quiero reservar en ${SITE.nombre}:`,
    "",
    `📅 Llegada: ${formatearFecha(cotizacion.llegada)}`,
    `📅 Salida: ${formatearFecha(cotizacion.salida)} (${n} ${n === 1 ? "noche" : "noches"})`,
    `👥 Huéspedes: ${huespedes}`,
    `🐾 Mascotas: ${mascotas === 0 ? "ninguna" : mascotas}`,
    "",
    "Desglose:",
    ...cotizacion.resumen.map(
      (r) =>
        `• ${TARIFAS.temporadas[r.temporada].nombre}: ${r.noches} × ${formatearCOP(
          TARIFAS.temporadas[r.temporada].precioNoche,
        )} = ${formatearCOP(r.subtotal)}`,
    ),
    `💰 Total estimado: ${formatearCOP(cotizacion.total)}`,
  ];
  if (nota?.trim()) lineas.push("", `Nota: ${nota.trim()}`);
  lineas.push("", "¿Tienen disponibilidad para esas fechas?");
  return lineas.join("\n");
}
