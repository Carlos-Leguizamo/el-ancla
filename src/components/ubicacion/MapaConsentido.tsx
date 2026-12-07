"use client";

import { Check, Copy, MapPinned } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/content/site";
import { NeuButton } from "../ui/neu";

/**
 * El mapa de Google se carga solo cuando el visitante lo pide:
 * la página es más rápida y no se envían datos a terceros sin acción del usuario.
 */
export function MapaConsentido() {
  const [cargado, setCargado] = useState(false);
  return (
    <div className="rounded-neu-xl p-2.5 neu-inset">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] sm:aspect-[16/9]">
        {cargado ? (
          <iframe
            src={SITE.ubicacion.mapaEmbed}
            title={`Mapa de ${SITE.nombre}`}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="grid size-16 place-items-center rounded-full text-lake neu-raised">
              <MapPinned className="size-7" aria-hidden="true" />
            </span>
            <p className="max-w-xs text-[15px] text-ink-soft">El mapa interactivo se carga desde Google Maps.</p>
            <NeuButton variante="accent" onClick={() => setCargado(true)}>
              Cargar mapa
            </NeuButton>
          </div>
        )}
      </div>
    </div>
  );
}

export function CopiarCoordenadas() {
  const [copiado, setCopiado] = useState(false);
  const texto = `${SITE.ubicacion.lat}, ${SITE.ubicacion.lng}`;
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  };
  return (
    <NeuButton onClick={copiar} aria-live="polite">
      {copiado ? (
        <Check className="size-4 text-leaf" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      {copiado ? "Coordenadas copiadas" : "Copiar coordenadas"}
    </NeuButton>
  );
}
