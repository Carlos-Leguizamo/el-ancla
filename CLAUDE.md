# Guía para Claude Code: Cabaña El Ancla

@AGENTS.md

## Contexto

Sitio de alquiler de una cabaña en Yaguará (Huila). Next.js 16 con `output: "export"` (sin servidor).
Paradigma GUI, estilo Neumorphism y arquitectura Split View. Lee `README.md` antes de cambios grandes.

## Reglas

- Todo el contenido (textos, precios, fotos, contacto) vive en `src/content/`. Nunca lo quemes en componentes.
- Componentes de servidor por defecto; `"use client"` solo para estado, eventos o APIs del navegador.
- Nada que requiera servidor: sin Route Handlers dinámicos, Server Actions, `cookies()` ni `headers()`.
- Estilos con las utilidades `neu-*` y los tokens de `globals.css`. No agregues colores sueltos (hex).
- Dentro del panel principal usa **container queries** (`@xl:`, `@2xl:`…), no breakpoints de ventana,
  porque el ancho depende del divisor del Split View.
- El estado del cotizador se lee y escribe solo con `useReserva()`.
- Fechas: usa `src/lib/fechas.ts` (strings `YYYY-MM-DD` en UTC). Nunca `new Date()` directo para días.
- Lo que dependa de "hoy" se calcula en cliente con `useHoy()` (evita desajustes de hidratación).
- Imágenes: componente `Foto` con un `ImagenId`. Las nuevas se agregan en `scripts/optimize-images.mjs`.
- Accesibilidad: foco visible (`focus-ring`), `aria-label` en botones de solo icono, alt descriptivo en español.
- Cualquier cambio en reglas de tarifas va con su prueba en `src/lib/__tests__/`.
- Antes de terminar: `pnpm check` debe pasar.
- Commits con Conventional Commits en español (`feat: …`, `fix: …`).
