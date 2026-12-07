import { SITE } from "@/content/site";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { IconoFacebook, IconoWhatsApp } from "../ui/marcas";

export function Pie() {
  return (
    <footer className="mt-20 border-t border-ink/5 pt-8 pb-36 lg:pb-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-ink">{SITE.nombre}</p>
          <p className="text-[14px] text-ink-mute">
            {SITE.ubicacion.municipio}, {SITE.ubicacion.departamento} · {SITE.ubicacion.distancia.toLowerCase()}
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 neu-press items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-ink-soft neu-raised-sm focus-ring hover:text-ink"
          >
            <IconoWhatsApp className="size-[18px] text-[#1f9d55]" /> WhatsApp
          </a>
          <a
            href={SITE.redes.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 neu-press items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-ink-soft neu-raised-sm focus-ring hover:text-ink"
          >
            <IconoFacebook className="size-[18px] text-lake" /> Facebook
          </a>
        </div>
      </div>
      <p className="mt-6 text-[13px] text-ink-mute">
        © {new Date().getFullYear()} {SITE.nombre}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
