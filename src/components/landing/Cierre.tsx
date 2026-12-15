"use client";

import { RUTA } from "@/content/landing";
import { NAV, SITE } from "@/content/site";
import { TARIFAS } from "@/content/tarifas";
import { formatearCOP } from "@/lib/tarifas";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import type { CodigoTemporada } from "@/types";
import { LogoHorizontal } from "../brand/Logo";
import { Foto } from "../ui/Foto";
import { IcoArriba, IcoChat, IcoFacebook, IcoPin, IcoTel } from "./Iconos";
import { useLanding } from "./LandingProvider";
import { Encabezado } from "./Secciones";

const COLOR: Record<CodigoTemporada, string> = {
  AE: "bg-temporada-ae",
  A: "bg-temporada-a",
  M: "bg-temporada-m",
  B: "bg-temporada-b",
};
const DESCRIPCION: Record<CodigoTemporada, string> = {
  AE: "Navidad, fin de año y San Pedro",
  A: "Puentes festivos, mayo y septiembre",
  M: "Viernes y sábados",
  B: "Noches entre semana",
};

export function LlegarTarifas() {
  return (
    <section className="bg-bruma px-6 py-[120px]">
      <div className="mx-auto flex max-w-[1180px] flex-wrap gap-8">
        <div id="llegar" data-reveal className="min-w-0 flex-[1_1_440px] rounded-3xl bg-white p-11 max-[960px]:p-7">
          <p className="m-0 eyebrow text-represa">Cómo llegar</p>
          <h2 className="mt-3.5 font-serif text-[42px] leading-[1.05] font-medium">A cinco minutos de Yaguará</h2>
          <svg
            viewBox="0 0 520 220"
            role="img"
            aria-label="Esquema de la ruta de Yaguará a la cabaña"
            className="mt-7 block h-auto w-full rounded-2xl bg-[#f5f8f9]"
          >
            <path d="M0 160 C110 140 170 196 270 162 S440 110 520 130 L520 220 L0 220Z" fill="#d6e6ed" />
            <path
              data-route
              d="M70 70 C160 70 200 130 285 120 S395 95 440 140"
              fill="none"
              stroke="#0e2533"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle data-pin cx="70" cy="70" r="9" fill="#ffffff" stroke="#0e2533" strokeWidth="2.5" />
            <text
              x="70"
              y="46"
              textAnchor="middle"
              fontSize="15"
              fontWeight="700"
              fill="#13222b"
              fontFamily="Manrope, sans-serif"
            >
              Yaguará
            </text>
            <rect data-pin x="276" y="110" width="24" height="9" rx="3" fill="#5b6b74" />
            <text x="288" y="100" textAnchor="middle" fontSize="13" fill="#4a5a63" fontFamily="Manrope, sans-serif">
              Puente
            </text>
            <g data-pin>
              <circle cx="440" cy="140" r="15" fill="#1d4e66" />
              <path
                d="M433 139l7-6 7 6M440 136v10M435 143c2 3 8 3 10 0"
                stroke="#ffffff"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <text
              x="440"
              y="180"
              textAnchor="middle"
              fontSize="15"
              fontWeight="700"
              fill="#13222b"
              fontFamily="Manrope, sans-serif"
            >
              Cabaña El Ancla
            </text>
            <text x="120" y="204" fontSize="13" fontWeight="600" fill="#1d4e66" fontFamily="Manrope, sans-serif">
              Represa de Yaguará
            </text>
          </svg>
          <ol className="mt-7 flex flex-col gap-3.5 text-[15px] text-tinta-suave">
            {RUTA.map((paso, i) => (
              <li key={paso} className="flex items-center gap-3.5">
                <span className="flex size-[30px] flex-none items-center justify-center rounded-full border border-represa text-[13px] font-bold text-represa">
                  {i + 1}
                </span>
                {paso}
              </li>
            ))}
          </ol>
          <a
            href={SITE.ubicacion.comoLlegar}
            className="mt-[30px] inline-flex h-[50px] items-center rounded-full bg-noche px-6 text-[15px] font-semibold text-white transition-colors hover:bg-represa"
          >
            Abrir en Google Maps
          </a>
        </div>

        <div id="tarifas" data-reveal className="min-w-0 flex-[1_1_440px] rounded-3xl bg-white p-11 max-[960px]:p-7">
          <p className="m-0 eyebrow text-represa">Tarifas</p>
          <h2 className="mt-3.5 font-serif text-[42px] leading-[1.05] font-medium">Precio claro por noche</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-tinta-suave">
            Plan 2 días 1 noche. Al cotizar, cada noche se suma según su temporada.
          </p>
          <div className="mt-[22px] flex flex-col">
            {(["AE", "A", "M", "B"] as CodigoTemporada[]).map((k) => (
              <div
                key={k}
                data-rate
                className="flex items-center justify-between gap-4 border-b border-linea-suave py-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className={`size-3 flex-none rounded-full ${COLOR[k]}`} aria-hidden="true" />
                  <div>
                    <span className="block text-[17px] font-bold">{TARIFAS.temporadas[k].nombre}</span>
                    <span className="mt-0.5 block text-sm text-tinta-tenue">{DESCRIPCION[k]}</span>
                  </div>
                </div>
                <span
                  data-price={TARIFAS.temporadas[k].precioNoche}
                  className="font-serif text-[32px] font-semibold whitespace-nowrap"
                >
                  {formatearCOP(TARIFAS.temporadas[k].precioNoche)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-[22px] text-sm leading-relaxed text-tinta-tenue">
            Mascotas bienvenidas: hasta dos, pequeñas o medianas, vacunadas.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ResenasYCta() {
  const { abrirPanel } = useLanding();
  return (
    <>
      <section className="mx-auto max-w-[900px] px-6 pt-[130px] text-center">
        <Encabezado eyebrow="Huéspedes" centrado>
          Lugares que se quedan <em>contigo</em>
        </Encabezado>
        <p data-reveal className="mx-auto mt-[18px] max-w-[600px] text-[17px] leading-[1.7] text-tinta-suave">
          Aquí se mostrarán las reseñas reales de quienes nos visitan. ¿Ya estuviste en El Ancla? Tu opinión ayuda a
          otras familias a elegir.
        </p>
        <a
          data-reveal
          href={SITE.ubicacion.fichaGoogle}
          className="mt-7 inline-flex h-[50px] items-center rounded-full border border-noche px-[26px] text-[15px] font-semibold text-noche transition-colors hover:bg-bruma"
        >
          Dejar una reseña en Google
        </a>
      </section>

      <section className="mx-auto max-w-[1232px] px-6 pt-[130px]">
        <div data-reveal className="relative flex min-h-[480px] items-center overflow-hidden rounded-[28px]">
          <Foto
            data-zoom=""
            id="terraza-noche"
            alt="Terraza de la cabaña iluminada de noche"
            sizes="100vw"
            className="absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,37,51,0.88)_0%,rgba(14,37,51,0.35)_70%,rgba(14,37,51,0.1)_100%)]"
          />
          <div className="relative max-w-[620px] p-14 text-white max-[960px]:p-8">
            <p className="m-0 eyebrow text-agua">Tu próxima escapada</p>
            <h2 className="mt-4 font-serif text-[52px] leading-[1.05] font-medium max-[960px]:text-[38px]">
              Elige tus fechas y conoce el precio al <em>instante</em>
            </h2>
            <button
              type="button"
              onClick={abrirPanel}
              className="mt-[30px] h-14 cursor-pointer rounded-full bg-white px-8 text-base font-bold text-noche"
            >
              Ver calendario
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function Contacto({ href, ico, arriba, abajo }: { href: string; ico: React.ReactNode; arriba: string; abajo: string }) {
  return (
    <a href={href} className="group flex items-center gap-3 text-white">
      <span className="flex size-9 flex-none items-center justify-center rounded-full bg-white/10 text-agua">
        {ico}
      </span>
      <span className="leading-[1.35]">
        <span className="block text-xs text-white/55">{arriba}</span>
        <span className="block text-[15px] font-semibold transition-colors group-hover:text-agua">{abajo}</span>
      </span>
    </a>
  );
}

export function Footer() {
  const { abrirPanel } = useLanding();
  const enlace = "text-[15px] text-white/80 transition-colors hover:text-agua";
  const titulo = "mb-5 text-xs font-bold tracking-[0.2em] text-agua";
  return (
    <footer className="mt-[130px] bg-noche px-6 text-white">
      <div className="mx-auto max-w-[1180px]">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-7 border-b border-white/10 pt-[72px] pb-14"
        >
          <div className="max-w-[560px]">
            <h2 className="font-serif text-[44px] leading-[1.08] font-medium max-[960px]:text-[36px]">
              ¿Listo para tu próxima <em>escapada</em>?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              Consulta fechas y precio en segundos. Confirmamos tu reserva por WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={abrirPanel}
              className="h-[54px] cursor-pointer rounded-full bg-white px-7 text-[15px] font-bold text-noche"
            >
              Ver disponibilidad
            </button>
            <a
              href={enlaceWhatsApp()}
              className="inline-flex h-[54px] items-center gap-2.5 rounded-full border border-white/45 px-[26px] text-[15px] font-semibold transition-colors hover:bg-white/10"
            >
              <IcoChat /> Escríbenos
            </a>
          </div>
        </div>

        <div className="grid grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-12 pt-14 pb-12 max-[960px]:grid-cols-2 max-[960px]:gap-x-6 max-[960px]:gap-y-10">
          <div data-reveal className="max-[960px]:col-span-2">
            <a href="#top" aria-label="Cabaña El Ancla, volver al inicio" className="inline-block">
              <LogoHorizontal tamano="lg" />
            </a>
            <p className="mt-5 max-w-[320px] text-[15px] leading-[1.7] text-white/70">
              Cabaña de descanso a orillas de la represa de Yaguará, con piscina, kiosco BBQ y espacio para toda la
              familia y sus mascotas.
            </p>
          </div>
          <nav data-reveal aria-label="Explora">
            <p className={titulo}>EXPLORA</p>
            <div className="flex flex-col gap-3">
              {NAV.slice(0, 4).map((n) => (
                <a key={n.href} href={n.href} className={enlace}>
                  {n.label}
                </a>
              ))}
            </div>
          </nav>
          <nav data-reveal aria-label="Planea tu visita">
            <p className={titulo}>PLANEA TU VISITA</p>
            <div className="flex flex-col gap-3">
              <a href="#tarifas" className={enlace}>
                Tarifas y temporadas
              </a>
              <a href="#llegar" className={enlace}>
                Cómo llegar
              </a>
              <a href="#tarifas" className={enlace}>
                Política de mascotas
              </a>
              <button type="button" onClick={abrirPanel} className={`${enlace} cursor-pointer text-left`}>
                Cotizar estadía
              </button>
            </div>
          </nav>
          <div data-reveal className="max-[960px]:col-span-2">
            <p className={titulo}>CONTACTO</p>
            <div className="flex flex-col gap-4">
              <Contacto
                href={`tel:+${SITE.whatsapp.numero}`}
                ico={<IcoTel size={16} />}
                arriba="Teléfono"
                abajo={SITE.whatsapp.visible}
              />
              <Contacto
                href={enlaceWhatsApp()}
                ico={<IcoChat size={16} />}
                arriba="WhatsApp"
                abajo="Escríbenos ahora"
              />
              <Contacto
                href={SITE.ubicacion.comoLlegar}
                ico={<IcoPin size={16} />}
                arriba="Segundas Moyas, Yaguará"
                abajo="Cómo llegar"
              />
              <Contacto
                href={SITE.redes.facebook}
                ico={<IcoFacebook size={16} />}
                arriba="Facebook"
                abajo="Cabaña El Ancla"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 pb-8 text-[13px] text-white/55">
          <span>© {new Date().getFullYear()} Cabaña El Ancla · Yaguará, Huila, Colombia</span>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-semibold text-white/80 transition-colors hover:text-agua"
          >
            Volver arriba
            <span className="flex size-[34px] items-center justify-center rounded-full border border-white/30">
              <IcoArriba size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={enlaceWhatsApp()}
      aria-label="Escribir por WhatsApp"
      className="fixed right-6 bottom-6 z-30 flex size-[58px] items-center justify-center rounded-full bg-represa text-white shadow-[0_14px_30px_rgba(14,37,51,0.35)] transition-colors hover:bg-noche"
    >
      <IcoChat size={26} />
    </a>
  );
}
