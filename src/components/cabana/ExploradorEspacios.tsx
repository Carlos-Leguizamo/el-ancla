"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ESPACIOS } from "@/content/espacios";
import { cn } from "@/lib/cn";
import { Foto } from "../ui/Foto";
import { Icono } from "../ui/Icono";

const BTN_VISOR =
  "focus-ring absolute grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20";

/**
 * Patrón maestro-detalle (Split View interno):
 * lista de espacios a la izquierda y galería del espacio elegido a la derecha.
 * En móvil la lista se convierte en un selector horizontal.
 */
export function ExploradorEspacios() {
  const [indice, setIndice] = useState(0);
  const [foto, setFoto] = useState(0);
  const [visor, setVisor] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  const espacio = ESPACIOS[indice];
  const total = espacio.fotos.length;

  const elegirEspacio = (i: number) => {
    setIndice(i);
    setFoto(0);
  };
  const mover = useCallback((delta: number) => setFoto((f) => (f + delta + total) % total), [total]);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (visor && !d.open) d.showModal();
    if (!visor && d.open) d.close();
  }, [visor]);

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  };

  return (
    <div className="grid gap-6 @2xl:grid-cols-[250px_minmax(0,1fr)]">
      {/* Maestro */}
      <nav aria-label="Espacios de la cabaña">
        <ul className="-mx-5 scrollbar-none flex gap-3 overflow-x-auto px-5 pt-1 pb-4 @2xl:mx-0 @2xl:flex-col @2xl:overflow-visible @2xl:px-0">
          {ESPACIOS.map((e, i) => {
            const activo = i === indice;
            return (
              <li key={e.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => elegirEspacio(i)}
                  aria-current={activo ? "true" : undefined}
                  className={cn(
                    "flex w-full neu-press items-center gap-3 rounded-2xl p-3 text-left focus-ring transition-colors",
                    activo ? "neu-pressed" : "neu-raised-sm",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-xl transition-colors",
                      activo ? "bg-lake text-white dark:text-[#10232b]" : "text-lake neu-inset-sm",
                    )}
                  >
                    <Icono nombre={e.icono} className="size-5" />
                  </span>
                  <span className="pr-2">
                    <span
                      className={cn(
                        "block text-[15px] font-semibold whitespace-nowrap @2xl:whitespace-normal",
                        activo ? "text-lake" : "text-ink",
                      )}
                    >
                      {e.nombre}
                    </span>
                    <span className="hidden text-[13px] text-ink-mute @2xl:block">{e.resumen}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Detalle */}
      <section aria-live="polite" aria-label={espacio.nombre} className="min-w-0" onKeyDown={teclas}>
        <div className="rounded-neu-xl p-2.5 neu-inset">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[20px] sm:aspect-[16/10]">
            <div key={`${espacio.slug}-${foto}`} className="animate-fade-in h-full">
              <Foto id={espacio.fotos[foto].id} alt={espacio.fotos[foto].alt} sizes="(min-width: 1280px) 50vw, 100vw" />
            </div>
            <button
              type="button"
              onClick={() => setVisor(true)}
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/40 text-white focus-ring backdrop-blur transition hover:bg-black/60"
              aria-label="Ver en pantalla completa"
            >
              <Expand className="size-5" />
            </button>
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  aria-label="Foto anterior"
                  className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white focus-ring backdrop-blur transition hover:bg-black/55"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => mover(1)}
                  aria-label="Foto siguiente"
                  className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white focus-ring backdrop-blur transition hover:bg-black/55"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
            <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur">
              {foto + 1} / {total}
            </span>
          </div>
        </div>

        {/* Miniaturas */}
        <ul className="mt-5 scrollbar-none flex gap-3 overflow-x-auto p-1" aria-label="Miniaturas">
          {espacio.fotos.map((f, i) => (
            <li key={f.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setFoto(i)}
                aria-label={`Ver foto: ${f.alt}`}
                aria-current={i === foto ? "true" : undefined}
                className={cn(
                  "block overflow-hidden rounded-2xl p-1 focus-ring transition-all",
                  i === foto ? "ring-2 neu-pressed ring-lake/50" : "opacity-80 neu-raised-sm hover:opacity-100",
                )}
              >
                <span className="block h-16 w-24 overflow-hidden rounded-xl">
                  <Foto id={f.id} alt="" sizes="96px" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <h2 className="text-2xl font-bold text-ink">{espacio.nombre}</h2>
          <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{espacio.descripcion}</p>
        </div>
      </section>

      {/* Visor a pantalla completa */}
      <dialog
        ref={dialogo}
        onClose={() => setVisor(false)}
        onKeyDown={teclas}
        aria-label={`Galería: ${espacio.nombre}`}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-black/92 p-0 text-white backdrop:bg-black/80"
      >
        {visor && (
          <div className="animate-fade-in flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <p className="text-[15px] font-semibold">
                {espacio.nombre} · {foto + 1} / {total}
              </p>
              <button
                type="button"
                onClick={() => setVisor(false)}
                className="grid size-11 place-items-center rounded-full bg-white/10 focus-ring hover:bg-white/20"
                aria-label="Cerrar galería"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
              <div key={foto} className="animate-fade-in flex h-full w-full items-center justify-center">
                <Foto
                  id={espacio.fotos[foto].id}
                  alt={espacio.fotos[foto].alt}
                  sizes="100vw"
                  className="!h-auto max-h-full !w-auto max-w-full rounded-2xl object-contain"
                />
              </div>
              {total > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() => mover(-1)}
                    className={BTN_VISOR + " left-4"}
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto siguiente"
                    onClick={() => mover(1)}
                    className={BTN_VISOR + " right-4"}
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}
            </div>
            <p className="px-4 pb-6 text-center text-[14px] text-white/70">{espacio.fotos[foto].alt}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
