import { Check, PawPrint } from "lucide-react";
import type { Metadata } from "next";
import { Pagina } from "@/components/shell/Pagina";
import { ProximosFestivos } from "@/components/tarifas/ProximosFestivos";
import { Encabezado, IconoTallado, NeuCard } from "@/components/ui/neu";
import { SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { cn } from "@/lib/cn";
import { formatearCOP } from "@/lib/tarifas";
import type { CodigoTemporada } from "@/types";

export const metadata: Metadata = {
  title: "Tarifas",
  description:
    "Tarifas de Cabaña El Ancla por temporada: Alta Especial, Alta, Media y Baja. Plan 2 días 1 noche desde $500.000.",
};

const ESTILO: Record<CodigoTemporada, { punto: string; texto: string }> = {
  AE: { punto: "bg-season-ae", texto: "text-season-ae" },
  A: { punto: "bg-season-a", texto: "text-season-a" },
  M: { punto: "bg-season-m", texto: "text-season-m" },
  B: { punto: "bg-season-b", texto: "text-season-b" },
};

export default function Tarifas() {
  const temporadas = Object.values(TARIFAS.temporadas);

  return (
    <Pagina>
      <Encabezado
        as="h1"
        eyebrow="Tarifas"
        titulo="Precios claros, por noche"
        texto="Cada noche se cobra según su temporada. El cotizador las calcula por ti: elige fechas y verás el desglose."
      />

      <ul className="mt-10 grid gap-5 @xl:grid-cols-2">
        {temporadas.map((t) => (
          <li key={t.codigo}>
            <NeuCard as="article" className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-bold neu-inset-sm">
                  <span className={cn("size-2.5 rounded-full", ESTILO[t.codigo].punto)} aria-hidden="true" />
                  <span className={ESTILO[t.codigo].texto}>{t.codigo}</span>
                </span>
                <span className="text-[13px] text-ink-mute">2 días · 1 noche</span>
              </div>
              <h2 className="mt-5 text-[19px] font-bold text-ink">{t.nombre}</h2>
              <p className="mt-1 text-[clamp(1.9rem,3vw,2.4rem)] font-bold tracking-tight text-ink tabular-nums">
                {formatearCOP(t.precioNoche)}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{t.descripcion}</p>
            </NeuCard>
          </li>
        ))}
      </ul>

      <section className="mt-16" aria-labelledby="t-festivos">
        <Encabezado
          eyebrow="Planea con tiempo"
          titulo="Próximos puentes festivos"
          texto="Toca un festivo para cargar el puente en el cotizador."
        />
        <span id="t-festivos" className="sr-only">
          Próximos festivos
        </span>
        <div className="mt-8">
          <ProximosFestivos />
        </div>
      </section>

      <section className="mt-16" aria-labelledby="t-mascotas">
        <NeuCard className="grid gap-6 p-7 @2xl:grid-cols-[auto_1fr] @2xl:items-start">
          <IconoTallado className="size-14">
            <PawPrint className="size-7" aria-hidden="true" />
          </IconoTallado>
          <div>
            <h2 id="t-mascotas" className="text-[22px] font-bold text-ink">
              Tus mascotas también son bienvenidas
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Creamos un entorno seguro y cómodo para ti y tus compañeros peludos. Para que todos disfruten, ten en
              cuenta:
            </p>
            <ul className="mt-5 grid gap-3 @3xl:grid-cols-2">
              {SITE.mascotas.reglas.map((regla) => (
                <li
                  key={regla}
                  className="flex items-start gap-3 rounded-2xl p-4 text-[14px] text-ink-soft neu-inset-sm"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                  {regla}
                </li>
              ))}
            </ul>
          </div>
        </NeuCard>
      </section>
    </Pagina>
  );
}
