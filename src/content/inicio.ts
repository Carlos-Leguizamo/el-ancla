import type { Resena, SlideHero, Valor } from "@/types";

export const HERO: SlideHero[] = [
  {
    titulo: "Tu refugio junto a la represa de Yaguará",
    texto: "Desconecta de la rutina en un entorno natural lleno de paz, a orillas del agua y a 5 km del pueblo.",
    foto: { id: "piscina-casa", alt: "Piscina y casa de Cabaña El Ancla entre palmas" },
    cta: { label: "Conocer la cabaña", href: "/cabana/" },
  },
  {
    titulo: "Naturaleza para toda la familia",
    texto: "Senderismo, pesca, observación de aves, piscina y asados en el jardín.",
    foto: { id: "kiosco-bbq", alt: "Kiosco de asados frente a la represa" },
    cta: { label: "Ver tarifas", href: "/tarifas/" },
  },
  {
    titulo: "Te esperamos",
    texto: "Elige tus fechas, cotiza al instante y confirma tu reserva por WhatsApp.",
    foto: { id: "terraza-noche", alt: "Terraza de la cabaña iluminada de noche" },
    cta: { label: "Reservar", href: "/reservar/" },
  },
];

export const MISION =
  "Brindar a nuestros huéspedes una experiencia única de hospedaje en un entorno natural incomparable, a orillas de la represa de Yaguará: un espacio de paz, tranquilidad y confort para desconectarse de la rutina y disfrutar del paisaje.";

export const VISION =
  "Ser el referente de excelencia en hospedaje en la región de Yaguará, Huila, reconocidos por nuestro compromiso con la calidad, la sostenibilidad y la satisfacción de nuestros huéspedes.";

export const COMODIDADES = [
  { icono: "waves", titulo: "Piscina", texto: "Al aire libre, rodeada de jardín" },
  { icono: "flame", titulo: "Kiosco BBQ", texto: "Asados frente a la represa" },
  { icono: "fish", titulo: "Pesca y aves", texto: "Orilla de la represa a pasos" },
  { icono: "footprints", titulo: "Senderismo", texto: "Caminos entre la vegetación" },
  { icono: "paw-print", titulo: "Pet friendly", texto: "Hasta 2 mascotas pequeñas o medianas" },
  { icono: "utensils", titulo: "Cocina equipada", texto: "Y comedor para todo el grupo" },
] as const;

export const VALORES: Valor[] = [
  {
    titulo: "Responsabilidad",
    texto:
      "Fomentamos un compromiso colectivo con el medio ambiente, la comunidad local y la experiencia de cada visitante.",
    icono: "shield-check",
  },
  {
    titulo: "Compromiso",
    texto: "Más que alojamiento: cuidamos un entorno natural intocado y a la comunidad que lo rodea.",
    icono: "handshake",
  },
  {
    titulo: "Respeto",
    texto: "Un refugio de respeto hacia el huésped, con una experiencia personalizada y memorable.",
    icono: "heart-handshake",
  },
  {
    titulo: "Amabilidad",
    texto: "Te recibimos como en casa y te acompañamos con recomendaciones locales durante tu estadía.",
    icono: "smile",
  },
  {
    titulo: "Sostenibilidad",
    texto:
      "Aplicamos prácticas sostenibles en todos los aspectos de la cabaña, pensando en el planeta y en las próximas generaciones.",
    icono: "leaf",
  },
  {
    titulo: "Seguridad",
    texto: "Una ubicación tranquila y segura para que tú y tus pertenencias descansen sin preocupaciones.",
    icono: "lock",
  },
];

/**
 * Reseñas reales de huéspedes (copiadas de Google, Facebook o WhatsApp con su autorización).
 * Mientras esté vacío, el sitio invita a dejar reseñas en Google y Facebook.
 */
export const RESENAS: Resena[] = [];
