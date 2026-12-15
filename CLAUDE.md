# Guía para Claude Code: Cabaña El Ancla

@AGENTS.md

## Lee esto primero

Este proyecto viene de una conversación de diseño en claude.ai. Todo el contexto está en `docs/contexto/`:

@docs/contexto/00-LEEME.md
@docs/contexto/01-historial-y-decisiones.md
@docs/contexto/02-sistema-de-diseno.md
@docs/contexto/03-especificacion-prototipo.md

El plan por fases y los prompts están en `docs/contexto/04-plan-y-prompt-claude-code.md`.
La fuente de verdad visual es `docs/contexto/referencia/prototipo-inicio.dc.html` (prototipo aprobado).

## Estado

- **El diseño aprobado ya está implementado** (15 de diciembre de 2026): landing en `src/app/page.tsx` con
  los componentes de `src/components/landing/`. La v1 neumórfica se eliminó.
- El plan de `docs/contexto/04-plan-y-prompt-claude-code.md` queda como referencia; las fases 1 a 4
  están hechas. Lo siguiente son ajustes finos y los pendientes con el propietario.
- El estado de la interfaz vive en `LandingProvider` (panel, menú, visor) y el de la reserva en `BookingProvider`.
- Animaciones globales en `src/components/landing/Animaciones.tsx`; las locales (carrusel del hero,
  Flip de la galería, visor, menú, panel) viven en su componente.

## Contexto

Sitio de alquiler de una cabaña en Yaguará (Huila). Next.js con `output: "export"` (sin servidor).
Estilo limpio de resort (referencia: Punta Faro), paleta azul represa y logotipo "techo y ancla".
Animaciones con GSAP (ScrollTrigger, Flip) y scroll suave con Lenis.

## Reglas

- Todo el contenido (textos, precios, fotos, contacto) vive en `src/content/`. Nunca lo quemes en componentes.
- Componentes de servidor por defecto; `"use client"` solo para estado, eventos, GSAP o APIs del navegador.
- Nada que requiera servidor: sin Route Handlers dinámicos, Server Actions, `cookies()` ni `headers()`.
- Colores y tipografía solo desde los tokens de `02-sistema-de-diseno.md`. No agregues hex sueltos.
- Animaciones con `gsap.context()` o `useGSAP`, siempre con limpieza al desmontar y desactivadas con
  `prefers-reduced-motion`.
- **Prohibido** cualquier efecto que siga al puntero (cursor personalizado, botones magnéticos). Carlos los rechazó.
- No inventes reseñas, cifras, capacidades ni servicios. Lo que falte se marca como pendiente.
- Fechas: usa `src/lib/fechas.ts` (strings `YYYY-MM-DD` en UTC). Lo que dependa de "hoy" se calcula en cliente.
- Imágenes: archivos WebP de `public/images/` (`<nombre>-lg.webp` y `-sm.webp`). Las nuevas se agregan con `pnpm images`.
- Accesibilidad: foco visible, `aria-label` en botones de solo ícono, Escape cierra diálogos, objetivos de 44 px o más.
- Cualquier cambio en las reglas de tarifas va con su prueba en `src/lib/__tests__/`.
- Antes de terminar una tarea: `pnpm check` debe pasar.
- Commits con Conventional Commits en español.
