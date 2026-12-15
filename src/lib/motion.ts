import type Lenis from "lenis";

/**
 * Referencias compartidas de movimiento (scroll suave y preferencia del usuario).
 * Las inicializa <Animaciones /> al montar la página.
 */
let lenis: Lenis | null = null;

export const motion = {
  setLenis(l: Lenis | null) {
    lenis = l;
  },
  get lenis() {
    return lenis;
  },
  /** Detiene o reanuda el scroll de la página (menú, visor, etc.). */
  bloquear(si: boolean) {
    if (!lenis) return;
    if (si) lenis.stop();
    else lenis.start();
  },
  /** true si hay que animar (GSAP cargado y sin "reducir movimiento"). */
  activo(): boolean {
    return typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },
};
