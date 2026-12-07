import { CalendarRange, MessageCircle, Users } from "lucide-react";
import type { Metadata } from "next";
import { BookingPanel } from "@/components/booking/BookingPanel";
import { Calendario, LeyendaTemporadas } from "@/components/booking/Calendario";
import { Pagina } from "@/components/shell/Pagina";
import { Encabezado, IconoTallado, NeuCard } from "@/components/ui/neu";

export const metadata: Metadata = {
  title: "Reservar",
  description:
    "Elige tus fechas en el calendario, conoce el precio por temporada al instante y solicita tu reserva por WhatsApp.",
};

const PASOS = [
  { icono: CalendarRange, titulo: "Elige tus fechas", texto: "Toca el día de llegada y luego el de salida." },
  { icono: Users, titulo: "Cuéntanos quiénes vienen", texto: "Huéspedes y mascotas (máx. 2)." },
  { icono: MessageCircle, titulo: "Envía la solicitud", texto: "Te confirmamos disponibilidad por WhatsApp." },
];

export default function Reservar() {
  return (
    <Pagina>
      <Encabezado
        as="h1"
        eyebrow="Reservar"
        titulo="Arma tu estadía"
        texto="Cada día muestra con un punto de color la temporada de esa noche. Pasa el cursor o mantén el foco sobre un día para ver su precio."
      />

      <ol className="mt-8 grid gap-4 @4xl:grid-cols-3">
        {PASOS.map(({ icono: I, titulo, texto }, i) => (
          <li key={titulo}>
            <NeuCard className="flex h-full items-center gap-4 rounded-neu-lg p-4">
              <IconoTallado className="size-11">
                <I className="size-5" aria-hidden="true" />
              </IconoTallado>
              <div>
                <p className="text-[15px] font-semibold text-ink">
                  <span className="text-ink-mute">{i + 1}.</span> {titulo}
                </p>
                <p className="text-[13px] text-ink-soft">{texto}</p>
              </div>
            </NeuCard>
          </li>
        ))}
      </ol>

      <NeuCard as="section" aria-label="Calendario" className="mt-8 p-5 sm:p-8">
        <Calendario meses={2} grande />
        <LeyendaTemporadas className="mt-6 justify-center border-t border-ink/5 pt-5" />
      </NeuCard>

      {/* En móvil y tablet el cotizador va debajo; en escritorio vive en el panel secundario. */}
      <NeuCard as="section" aria-label="Resumen de la solicitud" className="mt-8 p-5 sm:p-8 lg:hidden">
        <BookingPanel conCalendario={false} />
      </NeuCard>
    </Pagina>
  );
}
