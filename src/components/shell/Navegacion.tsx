"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/content/site";
import { asset, cn } from "@/lib/cn";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { Icono } from "../ui/Icono";
import { IconoWhatsApp } from "../ui/marcas";
import { ThemeToggle } from "./ThemeToggle";

function useActivo() {
  const pathname = usePathname();
  return (href: string) => {
    const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
    return href === "/" ? p === "/" : p.startsWith(href);
  };
}

function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/images/logo-cabana-el-ancla.png")}
      alt={SITE.nombre}
      width={300}
      height={175}
      className={cn("h-auto dark:brightness-[1.6] dark:contrast-[0.9] dark:saturate-[0.7]", className)}
    />
  );
}

/** Barra lateral (escritorio): primera columna del Split View. */
export function Sidebar() {
  const activo = useActivo();
  return (
    <aside
      className="hidden h-dvh w-[248px] shrink-0 flex-col gap-6 px-5 py-6 lg:flex"
      aria-label="Navegación principal"
    >
      <Link href="/" className="block rounded-neu-lg px-4 py-3 neu-raised focus-ring" aria-label="Ir al inicio">
        <Logo className="mx-auto w-[170px]" />
      </Link>

      <nav className="flex flex-col gap-3">
        {NAV.map((item) => {
          const on = activo(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "flex h-12 neu-press items-center gap-3 rounded-2xl px-4 text-[15px] font-semibold focus-ring transition-colors",
                on ? "text-lake neu-pressed" : "text-ink-soft neu-raised-sm hover:text-ink",
              )}
            >
              <Icono nombre={item.icono} className="size-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        <a
          href={enlaceWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex neu-press items-center gap-3 rounded-2xl px-4 py-3 neu-raised-sm focus-ring"
        >
          <span className="grid size-9 place-items-center rounded-full bg-[#25d366] text-white">
            <IconoWhatsApp className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-ink">Escríbenos</span>
            <span className="block text-[12px] text-ink-mute">{SITE.whatsapp.visible}</span>
          </span>
        </a>
        <ThemeToggle />
      </div>
    </aside>
  );
}

/** Barra superior (móvil y tablet). */
export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-surface/85 px-4 py-2.5 backdrop-blur-xl lg:hidden">
      <Link href="/" className="rounded-xl focus-ring" aria-label="Ir al inicio">
        <Logo className="w-[112px]" />
      </Link>
      <ThemeToggle compacto />
    </header>
  );
}

/** Barra de pestañas inferior, al estilo iOS (móvil y tablet). */
export function TabBar() {
  const activo = useActivo();
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-3 bottom-3 z-40 rounded-[26px] bg-surface/90 p-1.5 shadow-[0_10px_30px_var(--shadow-dark),inset_1px_1px_0_var(--edge)] backdrop-blur-xl lg:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {NAV.map((item) => {
          const on = activo(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-[20px] py-2 text-[10.5px] font-semibold focus-ring transition-all",
                  on ? "text-lake neu-pressed" : "text-ink-mute",
                )}
              >
                <Icono nombre={item.icono} className="size-[22px]" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
