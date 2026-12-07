import type { Metadata } from "next";
import { ExploradorEspacios } from "@/components/cabana/ExploradorEspacios";
import { Pagina } from "@/components/shell/Pagina";
import { Encabezado, NeuCard } from "@/components/ui/neu";

export const metadata: Metadata = {
  title: "La cabaña",
  description:
    "Recorre los espacios de Cabaña El Ancla: piscina, kiosco BBQ frente a la represa, sala, comedor, cocina y habitaciones en dos pisos.",
};

const PILARES = [
  {
    titulo: "Un hogar fuera de casa",
    texto: "Áreas de descanso cálidas, habitaciones espaciosas y vistas a la naturaleza, pensadas para tu comodidad.",
  },
  {
    titulo: "Atención personalizada",
    texto: "Te damos recomendaciones locales y nos aseguramos de que tengas todo lo necesario durante tu estadía.",
  },
  {
    titulo: "Reconecta con la naturaleza",
    texto: "Un refugio para relajarte y crear recuerdos con tus seres queridos, lejos del ruido de la ciudad.",
  },
];

export default function Cabana() {
  return (
    <Pagina>
      <Encabezado
        as="h1"
        eyebrow="La cabaña"
        titulo="Bienvenido a tu oasis natural"
        texto="Recorre cada espacio. Elige un ambiente de la lista para ver sus fotos y ábrelas en pantalla completa."
      />

      <div className="mt-10">
        <ExploradorEspacios />
      </div>

      <section className="mt-16 grid gap-5 @3xl:grid-cols-3" aria-label="Por qué elegirnos">
        {PILARES.map((p) => (
          <NeuCard as="article" key={p.titulo} className="p-6">
            <h2 className="text-[18px] font-bold text-ink">{p.titulo}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.texto}</p>
          </NeuCard>
        ))}
      </section>
    </Pagina>
  );
}
