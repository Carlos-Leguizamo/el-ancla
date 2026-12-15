"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { FotoRef } from "@/content/landing";

/** Estado de la interfaz: panel cotizador, menú móvil y visor de fotos. */
interface Visor {
  fotos: FotoRef[];
  indice: number;
}

interface ContextoLanding {
  panelAbierto: boolean;
  abrirPanel: () => void;
  cerrarPanel: () => void;
  menuAbierto: boolean;
  setMenuAbierto: (v: boolean) => void;
  visor: Visor | null;
  abrirVisor: (fotos: FotoRef[], indice: number) => void;
  setIndiceVisor: (i: number) => void;
  cerrarVisor: () => void;
}

const Ctx = createContext<ContextoLanding | null>(null);

export function LandingProvider({ children }: { children: ReactNode }) {
  const [panelAbierto, setPanel] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [visor, setVisor] = useState<Visor | null>(null);

  const valor = useMemo<ContextoLanding>(
    () => ({
      panelAbierto,
      abrirPanel: () => {
        setMenuAbierto(false);
        setPanel(true);
      },
      cerrarPanel: () => setPanel(false),
      menuAbierto,
      setMenuAbierto,
      visor,
      abrirVisor: (fotos, indice) => setVisor({ fotos, indice }),
      setIndiceVisor: (i) => setVisor((v) => (v ? { ...v, indice: (i + v.fotos.length) % v.fotos.length } : v)),
      cerrarVisor: () => setVisor(null),
    }),
    [panelAbierto, menuAbierto, visor],
  );

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useLanding(): ContextoLanding {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLanding debe usarse dentro de <LandingProvider>");
  return c;
}
