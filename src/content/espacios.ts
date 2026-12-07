import type { Espacio } from "@/types";

export const ESPACIOS: Espacio[] = [
  {
    slug: "exteriores",
    nombre: "Llegada y exteriores",
    resumen: "Sendero empedrado y casa entre árboles",
    descripcion:
      "La llegada es por un camino empedrado rodeado de vegetación hasta la casa de teja de barro. Corredores amplios y zonas verdes para recibir a toda la familia.",
    icono: "trees",
    fotos: [
      { id: "fachada", alt: "Fachada de la cabaña con techo de teja de barro y corredor" },
      { id: "camino-empedrado", alt: "Camino empedrado entre árboles hacia la cabaña" },
      { id: "acceso-sendero", alt: "Sendero de acceso empedrado con vista a la represa" },
      { id: "fachada-lateral", alt: "Vista lateral de la casa y su corredor exterior" },
      { id: "jardin-casa", alt: "Jardín amplio frente a la casa principal" },
    ],
  },
  {
    slug: "piscina",
    nombre: "Piscina y jardín",
    resumen: "Para refrescarse bajo el sol del Huila",
    descripcion:
      "Piscina al aire libre rodeada de césped y palmas, a pocos pasos de la casa. El lugar favorito para pasar la tarde.",
    icono: "waves",
    fotos: [
      { id: "piscina-casa", alt: "Piscina junto a la casa, rodeada de palmas" },
      { id: "piscina-jardin", alt: "Piscina y zona verde con escalera al segundo piso" },
    ],
  },
  {
    slug: "represa",
    nombre: "Represa y kiosco BBQ",
    resumen: "Asados con vista al agua",
    descripcion:
      "Kiosco con mesón y zona de asados a orillas de la represa. Ideal para pescar, observar aves o simplemente mirar el agua.",
    icono: "flame",
    fotos: [
      { id: "kiosco-bbq", alt: "Kiosco con mesón de asados frente a la represa" },
      { id: "vista-represa", alt: "Vista de la represa de Yaguará entre los árboles" },
      { id: "represa-desde-arboles", alt: "Orilla de la represa vista desde la arboleda" },
    ],
  },
  {
    slug: "sala",
    nombre: "Sala y corredores",
    resumen: "Hamacas, techo de madera y aire fresco",
    descripcion:
      "Sala con televisión y zonas de descanso, techo de vigas de madera y corredores con hamaca para la siesta. De noche, la terraza iluminada invita a quedarse.",
    icono: "sofa",
    fotos: [
      { id: "sala-principal", alt: "Sala con sofá, cuadros y ventanales hacia el jardín" },
      { id: "corredor-hamaca", alt: "Corredor con hamaca y techo de madera" },
      { id: "sala-tv", alt: "Sala de televisión con sofá cama" },
      { id: "sala-descanso", alt: "Zona de descanso con sofá junto a la ventana" },
      { id: "terraza-noche", alt: "Terraza iluminada de noche" },
    ],
  },
  {
    slug: "comedor-cocina",
    nombre: "Comedor y cocina",
    resumen: "Mesa grande para compartir",
    descripcion: "Comedor amplio para reuniones familiares y cocina equipada con nevera, estantería y barra.",
    icono: "utensils",
    fotos: [
      { id: "comedor-principal", alt: "Comedor principal con mesa larga y lámpara colgante" },
      { id: "comedor", alt: "Comedor junto a las puertas hacia el corredor" },
      { id: "comedor-lateral", alt: "Vista lateral del comedor" },
      { id: "corredor-comedor", alt: "Corredor exterior que conduce al comedor" },
      { id: "cocina", alt: "Cocina con nevera y estantería" },
      { id: "cocina-barra", alt: "Barra de la cocina con sillas altas" },
    ],
  },
  {
    slug: "habitaciones",
    nombre: "Habitaciones",
    resumen: "Dos pisos para descansar",
    descripcion:
      "Habitaciones en el primer y segundo piso con camas dobles, sencillas y camarotes, ventilación natural y vista a la vegetación.",
    icono: "bed-double",
    fotos: [
      { id: "habitacion-1-piso-izquierda", alt: "Habitación del primer piso con cama doble y sencilla" },
      { id: "habitacion-entrada", alt: "Habitación junto a la entrada con ventana al jardín" },
      { id: "habitacion-1-piso-derecha", alt: "Habitación del primer piso con cama doble" },
      { id: "habitacion-2-piso", alt: "Habitación del segundo piso con cama doble" },
      { id: "habitacion-2-piso-camarotes", alt: "Habitación del segundo piso con camas sencillas" },
      { id: "habitacion-2-piso-sencilla", alt: "Habitación del segundo piso con cama sencilla" },
    ],
  },
];
