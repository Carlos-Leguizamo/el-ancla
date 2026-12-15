export const SITE = {
  nombre: "Cabaña El Ancla",
  eslogan: "Deja que la naturaleza te inspire: más que un alojamiento, una experiencia.",
  descripcion:
    "Cabaña de descanso a orillas de la represa de Yaguará, Huila. Piscina, kiosco con BBQ frente al agua, zonas verdes y espacios para toda la familia y tus mascotas.",
  url: "https://carlos-leguizamo.github.io/cabana-el-ancla",
  whatsapp: {
    numero: "573208164195",
    visible: "+57 320 816 4195",
    saludo: "Hola, estoy interesado en alojarme en Cabaña El Ancla.",
  },
  redes: {
    facebook: "https://www.facebook.com/profile.php?id=100076069230788",
  },
  ubicacion: {
    municipio: "Yaguará",
    departamento: "Huila",
    pais: "Colombia",
    referencia: "Segundas Moyas, a 500 m del puente, a mano izquierda",
    distancia: "A 5 km del casco urbano de Yaguará",
    lat: 2.6990007,
    lng: -75.4937768,
    mapaEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3985.392382943948!2d-75.49635172593149!3d2.699006055756682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3b178dfb1c7edb%3A0x2d2620704aa46a68!2sCaba%C3%B1a%20El%20Ancla!5e0!3m2!1ses!2sco!4v1711314286248!5m2!1ses!2sco",
    comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=2.6990007%2C-75.4937768",
    fichaGoogle: "https://www.google.com/maps/search/?api=1&query=Caba%C3%B1a%20El%20Ancla%20Yaguar%C3%A1",
  },
  /** Política vigente publicada por la cabaña. */
  mascotas: {
    maximo: 2,
    reglas: [
      "Aceptamos mascotas de tamaño pequeño y mediano.",
      "Máximo dos mascotas por reserva.",
      "Deben estar vacunadas y con su carné al día.",
      "Sus dueños las mantienen bajo control y recogen sus desechos.",
    ],
  },
  /** Máximo de huéspedes que permite el cotizador. Ajustar con el propietario. */
  huespedesMaximo: 20,
} as const;

/** Secciones de la página (anclas). */
export const NAV = [
  { href: "#cabana", label: "La cabaña" },
  { href: "#espacios", label: "Espacios" },
  { href: "#experiencias", label: "Experiencias" },
  { href: "#galeria", label: "Galería" },
  { href: "#llegar", label: "Cómo llegar" },
  { href: "#tarifas", label: "Tarifas" },
] as const;
