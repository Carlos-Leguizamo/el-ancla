import type { ReactNode } from "react";
import { PanelSecundario } from "../booking/PanelSecundario";
import { HojaCotizador } from "../booking/HojaCotizador";
import { Sidebar, TabBar, TopBar } from "./Navegacion";
import { SplitView } from "./SplitView";

/**
 * Arquitectura Split View:
 *  ┌──────────┬─────────────────────────────┬──┬──────────────────┐
 *  │ Sidebar  │ Panel principal (página)    │ ⋮│ Panel secundario │
 *  │ (nav)    │ scroll independiente        │  │ cotizador fijo   │
 *  └──────────┴─────────────────────────────┴──┴──────────────────┘
 * El panel secundario vive en el layout, así no se desmonta al navegar
 * y conserva las fechas elegidas. En móvil se convierte en hoja inferior.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="lg:flex lg:h-dvh lg:overflow-hidden">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full px-4 py-2 neu-raised focus-ring focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Sidebar />
      <TopBar />
      <SplitView principal={children} secundario={<PanelSecundario />} etiquetaSecundario="cotizador" />
      <HojaCotizador />
      <TabBar />
    </div>
  );
}
