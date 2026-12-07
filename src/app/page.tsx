import { ArrowRight, MapPin, PawPrint, Star, Tag } from "lucide-react";
import { HeroCarousel } from "@/components/inicio/HeroCarousel";
import { ValoresCarousel } from "@/components/inicio/ValoresCarousel";
import { Pagina } from "@/components/shell/Pagina";
import { Foto } from "@/components/ui/Foto";
import { Icono } from "@/components/ui/Icono";
import { Chip, Encabezado, IconoTallado, NeuCard, NeuLink } from "@/components/ui/neu";
import { COMODIDADES, MISION, RESENAS, VISION } from "@/content/inicio";
import { SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { formatearCOP } from "@/lib/tarifas";

const DESDE = Math.min(...Object.values(TARIFAS.temporadas).map((t) => t.precioNoche));

export default function Inicio() {
  return (
    <Pagina>
      <h1 className="sr-only">{SITE.nombre}: cabaña de descanso a orillas de la represa de Yaguará, Huila</h1>

      <HeroCarousel />

      <ul className="mt-8 flex flex-wrap gap-3" aria-label="Datos rápidos">
        <li>
          <Chip>
            <MapPin className="size-4 text-lake" aria-hidden="true" /> {SITE.ubicacion.distancia}
          </Chip>
        </li>
        <li>
          <Chip>
            <PawPrint className="size-4 text-lake" aria-hidden="true" /> Pet friendly
          </Chip>
        </li>
        <li>
          <Chip>
            <Tag className="size-4 text-lake" aria-hidden="true" /> Desde {formatearCOP(DESDE)} / noche
          </Chip>
        </li>
      </ul>

      {/* Comodidades */}
      <section className="mt-16" aria-labelledby="t-comodidades">
        <Encabezado
          eyebrow="La experiencia"
          titulo="Todo para desconectarte"
          texto="Cabaña completamente equipada, paisajes únicos, aire fresco y actividades al aire libre para todos los gustos."
        />
        <span id="t-comodidades" className="sr-only">
          Comodidades
        </span>
        <ul className="mt-8 grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
          {COMODIDADES.map((c) => (
            <li key={c.titulo}>
              <NeuCard className="flex h-full items-center gap-4 rounded-neu-lg p-5">
                <IconoTallado>
                  <Icono nombre={c.icono} className="size-6" />
                </IconoTallado>
                <div>
                  <h3 className="text-[17px] font-bold text-ink">{c.titulo}</h3>
                  <p className="text-[14px] text-ink-soft">{c.texto}</p>
                </div>
              </NeuCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Mosaico tallado */}
      <section className="mt-16 grid gap-5 @2xl:grid-cols-5" aria-label="Galería destacada">
        <div className="overflow-hidden rounded-neu-xl p-2.5 neu-inset @2xl:col-span-3 @2xl:row-span-2">
          <div className="h-full min-h-64 overflow-hidden rounded-[20px]">
            <Foto
              id="vista-represa"
              alt="Vista de la represa de Yaguará entre los árboles"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
        </div>
        <div className="overflow-hidden rounded-neu-xl p-2.5 neu-inset @2xl:col-span-2">
          <div className="aspect-[4/3] overflow-hidden rounded-[20px]">
            <Foto id="corredor-hamaca" alt="Corredor con hamaca" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>
        </div>
        <div className="overflow-hidden rounded-neu-xl p-2.5 neu-inset @2xl:col-span-2">
          <div className="aspect-[4/3] overflow-hidden rounded-[20px]">
            <Foto id="comedor-principal" alt="Comedor principal" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>
        </div>
      </section>
      <div className="mt-6 flex justify-end">
        <NeuLink href="/cabana/">
          Explorar todos los espacios <ArrowRight className="size-4" aria-hidden="true" />
        </NeuLink>
      </div>

      {/* Misión y visión */}
      <section className="mt-16 grid gap-5 @2xl:grid-cols-2" aria-label="Quiénes somos">
        <NeuCard as="article" className="p-7">
          <p className="text-[13px] font-semibold tracking-[0.12em] text-clay uppercase">Misión</p>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{MISION}</p>
        </NeuCard>
        <NeuCard as="article" className="p-7">
          <p className="text-[13px] font-semibold tracking-[0.12em] text-clay uppercase">Visión</p>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{VISION}</p>
        </NeuCard>
      </section>

      {/* Valores */}
      <section className="mt-16" aria-labelledby="t-valores">
        <Encabezado eyebrow="Nuestros valores" titulo="Lo que nos mueve" />
        <span id="t-valores" className="sr-only">
          Valores
        </span>
        <div className="mt-8">
          <ValoresCarousel />
        </div>
      </section>

      {/* Reseñas */}
      <section className="mt-16" aria-labelledby="t-resenas">
        <Encabezado eyebrow="Huéspedes" titulo="Lo que dicen quienes nos visitan" />
        <span id="t-resenas" className="sr-only">
          Reseñas
        </span>
        {RESENAS.length > 0 ? (
          <ul className="mt-8 grid gap-5 @2xl:grid-cols-2">
            {RESENAS.map((r) => (
              <li key={`${r.nombre}-${r.fecha}`}>
                <NeuCard as="article" className="h-full p-6">
                  <div className="flex gap-0.5 text-sun" aria-label={`${r.estrellas} de 5 estrellas`}>
                    {Array.from({ length: r.estrellas }, (_, i) => (
                      <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">“{r.texto}”</p>
                  <p className="mt-4 text-[14px] font-semibold text-ink">
                    {r.nombre} <span className="font-normal text-ink-mute">· vía {r.fuente}</span>
                  </p>
                </NeuCard>
              </li>
            ))}
          </ul>
        ) : (
          <NeuCard
            tallado
            className="mt-8 flex flex-col items-start gap-5 p-7 @3xl:flex-row @3xl:items-center @3xl:justify-between"
          >
            <p className="max-w-md text-[16px] leading-relaxed text-ink-soft">
              ¿Ya nos visitaste? Tu opinión ayuda a otras familias a elegir. Déjanos tu reseña en Google o en Facebook.
            </p>
            <div className="flex flex-wrap gap-3">
              <NeuLink href={SITE.ubicacion.fichaGoogle} externo>
                <Star className="size-4 text-sun" aria-hidden="true" /> Reseñar en Google
              </NeuLink>
              <NeuLink href={SITE.redes.facebook} externo>
                Facebook
              </NeuLink>
            </div>
          </NeuCard>
        )}
      </section>

      {/* Llamado a la acción */}
      <section className="mt-16">
        <NeuCard className="relative overflow-hidden p-8 sm:p-10">
          <p className="text-[13px] font-semibold tracking-[0.12em] text-clay uppercase">Tu próxima escapada</p>
          <h2 className="mt-2 max-w-lg text-[clamp(1.6rem,3vw,2.3rem)] leading-tight font-bold text-ink">
            Elige tus fechas y conoce el precio al instante
          </h2>
          <p className="mt-3 max-w-lg text-[16px] text-ink-soft">
            El cotizador calcula cada noche según la temporada. Confirmas disponibilidad directo con nosotros por
            WhatsApp.
          </p>
          <NeuLink href="/reservar/" variante="accent" tamano="lg" className="mt-6">
            Ver calendario <ArrowRight className="size-5" aria-hidden="true" />
          </NeuLink>
        </NeuCard>
      </section>
    </Pagina>
  );
}
