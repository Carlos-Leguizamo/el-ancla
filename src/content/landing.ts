import type { ImagenId } from "@/content/imagenes.generated";

/** Contenido de la página de inicio. Todo texto visible vive aquí. */

export interface FotoRef {
  id: ImagenId;
  alt: string;
}

export const HERO = {
  eyebrow: "Yaguará · Huila · Colombia",
  /** Palabras del título; la marcada con `*` va en cursiva. */
  titulo: ["Tu", "refugio", "a", "orillas", "de", "la", "*represa"],
  subtitulo: "Piscina, kiosco frente al agua y naturaleza para toda la familia, a cinco minutos del pueblo.",
  slides: [
    { id: "piscina-casa", alt: "Piscina y casa de Cabaña El Ancla entre palmas", label: "Piscina entre palmas" },
    { id: "kiosco-bbq", alt: "Kiosco de asados frente a la represa", label: "Kiosco frente a la represa" },
    { id: "fachada", alt: "Fachada de la casa principal", label: "La casa principal" },
    { id: "terraza-noche", alt: "Terraza iluminada de noche", label: "Noches en la terraza" },
  ] satisfies (FotoRef & { label: string })[],
};

export const PILARES = [
  { n: "01", titulo: "Frente al agua", texto: "A orillas de la represa de Yaguará, con acceso a la orilla." },
  { n: "02", titulo: "Cerca de todo", texto: "A 5 km de Yaguará, en las Segundas Moyas." },
  { n: "03", titulo: "Naturaleza viva", texto: "Senderos, aves, pesca y zonas verdes para recorrer." },
  { n: "04", titulo: "Pet friendly", texto: "Hasta dos mascotas pequeñas o medianas." },
];

export const CINTA = "Represa · Piscina · Naturaleza · Asados · Pesca · Descanso · Atardeceres ·";

export const CABANA = {
  texto:
    "Techos de madera, corredores con hamaca, piscina entre palmas y un kiosco para asados mirando el agua. Dos pisos de habitaciones y espacios amplios para compartir.",
  cifras: [
    { valor: 2, sufijo: "", etiqueta: "pisos de habitaciones" },
    { valor: 6, sufijo: "", etiqueta: "espacios para disfrutar" },
    { valor: 5, sufijo: " km", etiqueta: "de Yaguará" },
  ],
  mosaico: [
    { id: "kiosco-bbq", alt: "Kiosco de asados frente a la represa" },
    { id: "corredor-hamaca", alt: "Corredor con hamaca" },
    { id: "comedor-principal", alt: "Comedor principal" },
  ] satisfies FotoRef[],
};

export interface Espacio {
  nombre: string;
  sub: string;
  descripcion: string;
  caracteristicas: string[];
  fotos: ImagenId[];
}

export const ESPACIOS: Espacio[] = [
  {
    nombre: "Habitaciones",
    sub: "Primer y segundo piso",
    descripcion: "Camas dobles, sencillas y camarotes, con ventilación natural y vista a la vegetación.",
    caracteristicas: ["Camas dobles y sencillas", "Camarotes para los niños", "Ventilación natural", "Vista al jardín"],
    fotos: ["habitacion-1-piso-izquierda", "habitacion-2-piso", "habitacion-entrada"],
  },
  {
    nombre: "Piscina y jardín",
    sub: "Al aire libre",
    descripcion: "Piscina rodeada de césped y palmas, a pocos pasos de la casa. El lugar favorito para pasar la tarde.",
    caracteristicas: ["Piscina al aire libre", "Zonas verdes amplias", "Sombra de palmas", "A pasos de la casa"],
    fotos: ["piscina-jardin", "piscina-casa", "jardin-casa"],
  },
  {
    nombre: "Represa y kiosco BBQ",
    sub: "Frente al agua",
    descripcion:
      "Kiosco con mesón y zona de asados a orillas de la represa. Ideal para pescar, observar aves o mirar el agua.",
    caracteristicas: ["Zona de asados", "Mesón de trabajo", "Acceso a la orilla", "Pesca y aves"],
    fotos: ["kiosco-bbq", "vista-represa", "represa-desde-arboles"],
  },
  {
    nombre: "Sala y corredores",
    sub: "Para descansar",
    descripcion:
      "Sala con televisión, techos de madera y corredores con hamaca. De noche, la terraza iluminada invita a quedarse.",
    caracteristicas: ["Sala con televisión", "Hamacas en el corredor", "Techos de madera", "Terraza iluminada"],
    fotos: ["sala-principal", "corredor-hamaca", "terraza-noche"],
  },
  {
    nombre: "Comedor y cocina",
    sub: "Para compartir",
    descripcion: "Comedor amplio para reuniones familiares y cocina equipada con nevera, estantería y barra.",
    caracteristicas: ["Mesa para todo el grupo", "Cocina equipada", "Nevera", "Barra con sillas altas"],
    fotos: ["comedor-principal", "cocina", "cocina-barra"],
  },
  {
    nombre: "Llegada y exteriores",
    sub: "La bienvenida",
    descripcion: "Un camino empedrado entre árboles conduce a la casa de teja de barro y a sus corredores amplios.",
    caracteristicas: ["Camino empedrado", "Casa de teja de barro", "Corredores amplios", "Rodeada de vegetación"],
    fotos: ["fachada", "camino-empedrado", "acceso-sendero"],
  },
];

export const EXPERIENCIAS: { cat: string; id: ImagenId; titulo: string; texto: string }[] = [
  {
    cat: "En el agua",
    id: "piscina-jardin",
    titulo: "Piscina al aire libre",
    texto: "Rodeada de césped y palmas, a pasos de la casa.",
  },
  {
    cat: "En el agua",
    id: "represa-desde-arboles",
    titulo: "Pesca en la represa",
    texto: "La orilla está a una caminata corta entre los árboles.",
  },
  {
    cat: "En el agua",
    id: "vista-represa",
    titulo: "Tardes frente al agua",
    texto: "Observa aves y el paisaje desde la orilla.",
  },
  {
    cat: "En tierra",
    id: "camino-empedrado",
    titulo: "Senderismo",
    texto: "Caminos entre la vegetación que rodea la cabaña.",
  },
  {
    cat: "En tierra",
    id: "kiosco-bbq",
    titulo: "Asados en el kiosco",
    texto: "Mesón y zona de BBQ frente a la represa.",
  },
  {
    cat: "En tierra",
    id: "acceso-sendero",
    titulo: "Observación de aves",
    texto: "La arboleda junto al agua es su refugio.",
  },
  {
    cat: "Descanso",
    id: "corredor-hamaca",
    titulo: "Siesta en la hamaca",
    texto: "Corredores frescos con techo de madera.",
  },
  {
    cat: "Descanso",
    id: "sala-principal",
    titulo: "Tardes en la sala",
    texto: "Un espacio cómodo para toda la familia.",
  },
  {
    cat: "Descanso",
    id: "terraza-noche",
    titulo: "Noches en la terraza",
    texto: "Iluminada y tranquila, para cerrar el día.",
  },
];

export type CategoriaGaleria = "agua" | "ext" | "int" | "hab";

export const GALERIA_FILTROS: { id: "todo" | CategoriaGaleria; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "agua", label: "Agua y piscina" },
  { id: "ext", label: "Exteriores" },
  { id: "int", label: "Interiores" },
  { id: "hab", label: "Habitaciones" },
];

/** Orden pensado para que las fotos panorámicas caigan en las celdas grandes. */
export const GALERIA: (FotoRef & { cat: CategoriaGaleria })[] = [
  { id: "piscina-casa", cat: "agua", alt: "Piscina y casa entre palmas" },
  { id: "habitacion-1-piso-izquierda", cat: "hab", alt: "Habitación del primer piso" },
  { id: "cocina", cat: "int", alt: "Cocina equipada" },
  { id: "acceso-sendero", cat: "ext", alt: "Sendero de acceso" },
  { id: "comedor-principal", cat: "int", alt: "Comedor principal" },
  { id: "vista-represa", cat: "agua", alt: "Vista de la represa" },
  { id: "fachada", cat: "ext", alt: "Fachada de la casa" },
  { id: "corredor-hamaca", cat: "int", alt: "Corredor con hamaca" },
  { id: "habitacion-2-piso", cat: "hab", alt: "Habitación del segundo piso" },
  { id: "sala-principal", cat: "int", alt: "Sala principal" },
  { id: "kiosco-bbq", cat: "agua", alt: "Kiosco BBQ frente al agua" },
  { id: "represa-desde-arboles", cat: "agua", alt: "Orilla de la represa" },
  { id: "cocina-barra", cat: "int", alt: "Barra de la cocina" },
  { id: "terraza-noche", cat: "int", alt: "Terraza de noche" },
  { id: "habitacion-entrada", cat: "hab", alt: "Habitación junto a la entrada" },
  { id: "jardin-casa", cat: "ext", alt: "Jardín de la casa" },
  { id: "camino-empedrado", cat: "ext", alt: "Camino empedrado" },
  { id: "piscina-jardin", cat: "agua", alt: "Piscina y zona verde" },
];

/** Tamaños [columnas, filas] por cantidad de fotos visibles, para llenar la cuadrícula sin huecos. */
const B5: [number, number][] = [
  [2, 2],
  [1, 1],
  [1, 1],
  [1, 1],
  [1, 1],
];
const B6: [number, number][] = [
  [2, 2],
  [2, 1],
  [2, 1],
  [1, 1],
  [1, 1],
  [2, 1],
];
export const GALERIA_LAYOUT: Record<number, [number, number][]> = {
  3: [
    [2, 2],
    [2, 1],
    [2, 1],
  ],
  4: [
    [2, 2],
    [1, 1],
    [1, 1],
    [2, 1],
  ],
  5: B5,
  6: B6,
  18: [...B5, ...B6, [1, 1], [1, 1], [2, 2], [1, 1], [1, 1], [2, 1], [2, 1]],
};

export const MENU_MOVIL: { href: string; titulo: string; sub: string; id: ImagenId }[] = [
  { href: "#cabana", titulo: "La cabaña", sub: "La casa y su entorno", id: "kiosco-bbq" },
  { href: "#espacios", titulo: "Espacios", sub: "Habitaciones, piscina y kiosco", id: "habitacion-1-piso-izquierda" },
  { href: "#experiencias", titulo: "Experiencias", sub: "Agua, tierra y descanso", id: "represa-desde-arboles" },
  { href: "#galeria", titulo: "Galería", sub: "18 fotos de la cabaña", id: "corredor-hamaca" },
  { href: "#llegar", titulo: "Cómo llegar", sub: "A 5 km de Yaguará", id: "camino-empedrado" },
  { href: "#tarifas", titulo: "Tarifas", sub: "Desde $500.000 por noche", id: "piscina-jardin" },
];

export const RUTA = [
  "Sal de Yaguará hacia las Segundas Moyas (5 km).",
  "Pasa el puente y avanza 500 metros.",
  "La entrada está a mano izquierda.",
];
