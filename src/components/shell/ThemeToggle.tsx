"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const OPCIONES = [
  { valor: "light", label: "Claro", Icono: Sun },
  { valor: "dark", label: "Oscuro", Icono: Moon },
  { valor: "system", label: "Sistema", Icono: Laptop },
] as const;

const noSuscribir = () => () => {};

/** Control segmentado tallado, al estilo de los ajustes de iOS. */
export function ThemeToggle({ compacto }: { compacto?: boolean }) {
  const { theme, setTheme } = useTheme();
  const montado = useSyncExternalStore(
    noSuscribir,
    () => true,
    () => false,
  );

  return (
    <div role="radiogroup" aria-label="Tema de color" className="flex rounded-full p-1 neu-inset-sm">
      {OPCIONES.map(({ valor, label, Icono }) => {
        const activo = montado && theme === valor;
        return (
          <button
            key={valor}
            type="button"
            role="radio"
            aria-checked={activo}
            aria-label={label}
            title={label}
            onClick={() => setTheme(valor)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-full text-[12px] font-semibold focus-ring transition-all duration-200",
              compacto ? "size-8" : "h-8 px-2",
              activo ? "text-lake neu-raised-sm" : "text-ink-mute hover:text-ink",
            )}
          >
            <Icono className="size-4" aria-hidden="true" />
            {!compacto && <span className="hidden xl:inline">{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
