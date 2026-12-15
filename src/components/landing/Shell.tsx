"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useLanding } from "./LandingProvider";

/** Contenedor de la página: se corre a la izquierda cuando el cotizador está abierto (Split View). */
export function Shell({ children }: { children: ReactNode }) {
  const { panelAbierto } = useLanding();
  return <div className={cn("shell min-h-full overflow-x-clip bg-white", panelAbierto && "split")}>{children}</div>;
}
