"use client";

import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const MIN = 360;
const MAX = 560;
const DEFECTO = 420;
const CLAVE = "ancla:split";

function leer(): { ancho: number; abierto: boolean } {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (raw) {
      const v = JSON.parse(raw) as { ancho?: number; abierto?: boolean };
      return { ancho: Math.min(MAX, Math.max(MIN, v.ancho ?? DEFECTO)), abierto: v.abierto ?? true };
    }
  } catch {
    /* almacenamiento no disponible: se usan los valores por defecto */
  }
  return { ancho: DEFECTO, abierto: true };
}

function guardar(v: { ancho: number; abierto: boolean }) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(v));
  } catch {
    /* ignorado */
  }
}

/**
 * Split View al estilo iPadOS / macOS:
 * - Panel principal (contenido) y panel secundario (cotizador) con scroll independiente.
 * - Divisor arrastrable con ratón, táctil y teclado (←/→, Inicio/Fin; doble clic restablece).
 * - El panel secundario se puede ocultar y el ancho se recuerda entre visitas.
 * En pantallas < lg el panel secundario se oculta y se reemplaza por una hoja inferior.
 */
export function SplitView({
  principal,
  secundario,
  etiquetaSecundario,
}: {
  principal: ReactNode;
  secundario: ReactNode;
  etiquetaSecundario: string;
}) {
  const [vista, setVista] = useState({ ancho: DEFECTO, abierto: true });
  const [arrastrando, setArrastrando] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const { ancho, abierto } = vista;

  // Restaura las preferencias guardadas tras montar (evita desajustes de hidratación).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sincronización única con localStorage
    setVista(leer());
  }, []);

  const actualizar = useCallback((nuevo: { ancho?: number; abierto?: boolean }) => {
    setVista((v) => {
      const siguiente = {
        ancho: Math.min(MAX, Math.max(MIN, nuevo.ancho ?? v.ancho)),
        abierto: nuevo.abierto ?? v.abierto,
      };
      guardar(siguiente);
      return siguiente;
    });
  }, []);

  const iniciarArrastre = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setArrastrando(true);
  };
  const mover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrastrando || !contenedor.current) return;
    const rect = contenedor.current.getBoundingClientRect();
    actualizar({ ancho: rect.right - e.clientX });
  };
  const soltar = () => setArrastrando(false);

  const teclado = (e: KeyboardEvent<HTMLDivElement>) => {
    const paso = e.shiftKey ? 40 : 16;
    if (e.key === "ArrowLeft") actualizar({ ancho: ancho + paso });
    else if (e.key === "ArrowRight") actualizar({ ancho: ancho - paso });
    else if (e.key === "Home") actualizar({ ancho: MAX });
    else if (e.key === "End") actualizar({ ancho: MIN });
    else if (e.key === "Enter") actualizar({ abierto: false });
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={contenedor}
      className={cn("relative flex min-w-0 flex-1 lg:h-dvh", arrastrando && "cursor-col-resize select-none")}
    >
      {/* Panel principal */}
      <main id="contenido" className="pane-scroll min-w-0 flex-1 lg:h-dvh lg:overflow-y-auto">
        {principal}
      </main>

      {/* Divisor + panel secundario (solo escritorio) */}
      {abierto ? (
        <>
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label={`Cambiar ancho del panel ${etiquetaSecundario}`}
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={Math.round(ancho)}
            tabIndex={0}
            onPointerDown={iniciarArrastre}
            onPointerMove={mover}
            onPointerUp={soltar}
            onPointerCancel={soltar}
            onDoubleClick={() => actualizar({ ancho: DEFECTO })}
            onKeyDown={teclado}
            className="group relative hidden w-4 shrink-0 cursor-col-resize touch-none items-center justify-center rounded-full focus-ring lg:flex"
          >
            <span
              className={cn(
                "h-24 w-1.5 rounded-full neu-inset-sm transition-all duration-200 group-hover:h-32",
                arrastrando && "h-40 bg-lake/60",
              )}
            />
          </div>
          <aside
            aria-label={etiquetaSecundario}
            style={{ width: ancho }}
            className="pane-scroll relative hidden shrink-0 py-5 pr-5 lg:block lg:h-dvh lg:overflow-y-auto"
          >
            <div className="rounded-neu-xl p-6 neu-raised">
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => actualizar({ abierto: false })}
                  className="-mt-2 -mr-2 grid size-9 place-items-center rounded-full text-ink-mute focus-ring hover:text-ink"
                  aria-label={`Ocultar ${etiquetaSecundario}`}
                  title={`Ocultar ${etiquetaSecundario}`}
                >
                  <PanelRightClose className="size-5" />
                </button>
              </div>
              {secundario}
            </div>
          </aside>
        </>
      ) : (
        <button
          type="button"
          onClick={() => actualizar({ abierto: true })}
          className="fixed top-6 right-6 z-30 hidden neu-press items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-lake neu-raised focus-ring lg:flex"
        >
          <PanelRightOpen className="size-5" aria-hidden="true" />
          Mostrar {etiquetaSecundario}
        </button>
      )}
    </div>
  );
}
