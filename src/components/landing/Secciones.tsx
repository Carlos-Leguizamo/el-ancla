import { CABANA, CINTA, PILARES } from "@/content/landing";
import { Foto } from "../ui/Foto";
import { IcoFlecha } from "./Iconos";

/** Pantalla de entrada: el logotipo se dibuja trazo a trazo (ver <Animaciones />). */
export function Loader() {
  return (
    <div
      data-loader
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-[26px] bg-noche"
      style={{ animation: "loaderOut 0.4s 4.2s forwards" }}
    >
      <svg
        data-lmark
        width="132"
        height="132"
        viewBox="0 0 64 64"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="overflow-visible"
      >
        <path data-l1="" d="M32 11L9 29" />
        <path data-l1="" d="M32 11L55 29" />
        <circle data-l2="" cx="32" cy="22" r="3.4" />
        <path data-l3="" d="M32 25.4V51" />
        <path data-l4="" d="M25.5 31.5h13" />
        <path data-l5="" d="M32 53C24.6 53 18.6 48.5 17 40.5" />
        <path data-l5="" d="M32 53C39.4 53 45.4 48.5 47 40.5" />
        <path data-l6="" d="M14 59c3-2.4 6-2.4 9 0s6 2.4 9 0 6-2.4 9 0 6 2.4 9 0" stroke="#8fc1d4" />
      </svg>
      <div className="text-center leading-none text-white">
        <div className="overflow-hidden pb-1">
          <span data-lname className="block font-serif text-[52px] font-medium">
            El Ancla
          </span>
        </div>
        <span data-ltag className="mt-3 block text-[11px] font-semibold tracking-[0.42em] text-agua">
          CABAÑA · YAGUARÁ
        </span>
      </div>
    </div>
  );
}

function Encabezado({
  eyebrow,
  children,
  centrado,
  claro,
}: {
  eyebrow: string;
  children: React.ReactNode;
  centrado?: boolean;
  claro?: boolean;
}) {
  return (
    <div className={centrado ? "mx-auto max-w-[760px] text-center" : ""}>
      <p data-reveal className={`m-0 eyebrow ${claro ? "text-agua" : "text-represa"}`}>
        {eyebrow}
      </p>
      <h2 data-reveal className="mt-4 font-serif text-[52px] leading-[1.05] font-medium max-[960px]:text-[40px]">
        {children}
      </h2>
    </div>
  );
}
export { Encabezado };

export function Pilares() {
  return (
    <section id="bienvenida" className="mx-auto max-w-[1180px] px-6 pt-[130px]">
      <Encabezado eyebrow="Bienvenidos" centrado>
        Donde la naturaleza se vuelve <em>descanso</em>
      </Encabezado>
      <p data-reveal className="mx-auto mt-[18px] max-w-[760px] text-center text-lg leading-relaxed text-tinta-suave">
        Más que un alojamiento, una experiencia: aire fresco, agua y silencio, con todo lo necesario para reunir a la
        familia.
      </p>
      <div className="mt-[76px] flex flex-wrap gap-10">
        {PILARES.map((p) => (
          <article key={p.n} className="flex-[1_1_220px]">
            <div data-line className="h-px origin-left bg-[#cfdce3]" />
            <div data-reveal className="pt-[26px]">
              <span className="font-serif text-[30px] text-represa">{p.n}</span>
              <h3 className="mt-3.5 text-[19px] font-bold">{p.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-tinta-suave">{p.texto}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Cinta() {
  return (
    <div aria-hidden="true" className="mt-[130px] overflow-hidden border-y border-linea-suave py-[26px]">
      <div
        data-marquee
        className="flex w-max font-serif text-[64px] leading-none whitespace-nowrap text-represa italic max-[960px]:text-[44px]"
      >
        <span className="pr-12">{CINTA}</span>
        <span className="pr-12">{CINTA}</span>
      </div>
    </div>
  );
}

export function LaCabana() {
  const [alto, a, b] = CABANA.mosaico;
  return (
    <section id="cabana" className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-16 px-6 pt-[130px]">
      <div className="min-w-0 flex-[1_1_380px]">
        <Encabezado eyebrow="La cabaña">
          Una casa que te devuelve a lo <em>esencial</em>
        </Encabezado>
        <p data-reveal className="mt-5 text-[17px] leading-[1.7] text-tinta-suave">
          {CABANA.texto}
        </p>
        <div data-reveal className="mt-9 flex flex-wrap gap-10">
          {CABANA.cifras.map((c) => (
            <div key={c.etiqueta}>
              <span className="block font-serif text-[44px] text-noche">
                <span data-count={c.valor}>{c.valor}</span>
                {c.sufijo}
              </span>
              <span className="text-sm text-tinta-tenue">{c.etiqueta}</span>
            </div>
          ))}
        </div>
        <a
          data-reveal
          href="#espacios"
          className="mt-9 inline-flex items-center gap-2.5 border-b border-noche pb-1 font-semibold text-noche"
        >
          Recorrer los espacios <IcoFlecha size={16} />
        </a>
      </div>
      <div className="grid min-w-0 flex-[1.3_1_460px] grid-cols-2 gap-4">
        <div data-clip className="row-span-2 h-[540px] overflow-hidden rounded-[18px] max-[960px]:h-[420px]">
          <Foto id={alto.id} alt={alto.alt} sizes="(min-width: 961px) 30vw, 50vw" />
        </div>
        {[a, b].map((f) => (
          <div key={f.id} data-clip className="h-[262px] overflow-hidden rounded-[18px] max-[960px]:h-[202px]">
            <Foto id={f.id} alt={f.alt} sizes="(min-width: 961px) 30vw, 50vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
