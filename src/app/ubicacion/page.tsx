import { Car, Navigation, Signpost, Waves } from "lucide-react";
import type { Metadata } from "next";
import { Pagina } from "@/components/shell/Pagina";
import { CopiarCoordenadas, MapaConsentido } from "@/components/ubicacion/MapaConsentido";
import { Encabezado, IconoTallado, NeuCard, NeuLink } from "@/components/ui/neu";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Ubicación",
  description: `${SITE.nombre} está en las Segundas Moyas, a 5 km de Yaguará, Huila, a orillas de la represa.`,
};

const DATOS = [
  {
    icono: Car,
    titulo: SITE.ubicacion.distancia,
    texto: `${SITE.ubicacion.municipio}, ${SITE.ubicacion.departamento}`,
  },
  { icono: Signpost, titulo: "Segundas Moyas", texto: "A 500 m del puente, a mano izquierda" },
  { icono: Waves, titulo: "Frente a la represa", texto: "Acceso directo a la orilla" },
];

export default function Ubicacion() {
  return (
    <Pagina>
      <Encabezado
        as="h1"
        eyebrow="Ubicación"
        titulo="Un oasis de tranquilidad a las puertas de Yaguará"
        texto="Una ubicación estratégica para una escapada tranquila y reconfortante, lejos del ruido pero cerca del pueblo."
      />

      <div className="mt-10">
        <MapaConsentido />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <NeuLink href={SITE.ubicacion.comoLlegar} externo variante="accent">
          <Navigation className="size-4" aria-hidden="true" /> Cómo llegar
        </NeuLink>
        <CopiarCoordenadas />
      </div>

      <ul className="mt-12 grid gap-5 @4xl:grid-cols-3">
        {DATOS.map(({ icono: I, titulo, texto }) => (
          <li key={titulo}>
            <NeuCard className="flex h-full items-center gap-4 rounded-neu-lg p-5">
              <IconoTallado>
                <I className="size-6" aria-hidden="true" />
              </IconoTallado>
              <div>
                <h2 className="text-[16px] font-bold text-ink">{titulo}</h2>
                <p className="text-[14px] text-ink-soft">{texto}</p>
              </div>
            </NeuCard>
          </li>
        ))}
      </ul>
    </Pagina>
  );
}
