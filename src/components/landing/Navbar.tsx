"use client";

import { NAV } from "@/content/site";
import { LogoHorizontal } from "../brand/Logo";
import { useLanding } from "./LandingProvider";

/** Navegación fija. Fondo, ocultar/mostrar y progreso los anima <Animaciones />. */
export function Navbar() {
  const { abrirPanel, menuAbierto, setMenuAbierto } = useLanding();
  return (
    <div className="fixnav fixed inset-x-0 top-0 z-30" data-fixnav>
      <div data-navbg aria-hidden="true" className="absolute inset-0 bg-noche/85 opacity-0 backdrop-blur-[14px]" />
      <div
        data-progress
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-agua"
      />
      <nav
        aria-label="Principal"
        className="relative mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-8 py-5 max-[960px]:px-6"
      >
        <a href="#top" aria-label="Cabaña El Ancla, inicio" className="rounded-lg">
          <LogoHorizontal />
        </a>
        <div className="flex items-center gap-8 max-[960px]:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] font-medium text-white transition-colors hover:text-agua"
            >
              {n.label}
            </a>
          ))}
          <button
            type="button"
            onClick={abrirPanel}
            className="h-[46px] cursor-pointer rounded-full border border-white/70 bg-white/10 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/20"
          >
            Reservar
          </button>
        </div>
        <button
          type="button"
          data-menu-toggle
          onClick={() => setMenuAbierto(true)}
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          className="hidden size-[46px] cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/10 text-white max-[960px]:flex"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>
    </div>
  );
}
