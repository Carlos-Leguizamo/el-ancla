# Cabaña El Ancla

Sitio web de alquiler de **Cabaña El Ancla**, a orillas de la represa de Yaguará (Huila, Colombia).
Es la reescritura completa del proyecto original
[`Caba-a_El_Ancla`](https://github.com/Carlos-Leguizamo/Caba-a_El_Ancla) (HTML + Bootstrap + jQuery).

|                  |                                                                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diseño**       | Estilo limpio de resort, paleta "azul represa", logotipo "techo y ancla"                                                                      |
| **Arquitectura** | Landing de una página con anclas + panel cotizador en Split View que empuja el contenido                                                      |
| **Stack**        | Next.js 16 (App Router, exportación estática) · React 19 · TypeScript estricto · Tailwind CSS 4 · GSAP (ScrollTrigger, Flip) · Lenis · Vitest |
| **Backend**      | Ninguno por ahora. Las reservas se arman en el navegador y se envían por WhatsApp                                                             |

El contexto completo (decisiones, sistema de diseño, especificación y prototipo aprobado) está en
[`docs/contexto/`](docs/contexto/00-LEEME.md).

## Uso

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm check        # lint + typecheck + tests + build
pnpm build        # genera /out (sitio estático)
```

| Script                         | Qué hace                                              |
| ------------------------------ | ----------------------------------------------------- |
| `pnpm lint` / `pnpm typecheck` | ESLint y TypeScript                                   |
| `pnpm test`                    | Pruebas del motor de tarifas y festivos de Colombia   |
| `pnpm format`                  | Prettier con orden de clases de Tailwind              |
| `pnpm images <ruta-legacy>`    | Regenera las fotos WebP desde el repositorio original |

## Estructura

```
src/
├─ app/                       layout (fuentes y providers), page (landing), 404, sitemap, robots
├─ components/
│  ├─ brand/Logo.tsx          Símbolo y composición horizontal del logotipo
│  ├─ booking/                BookingProvider: estado de fechas, huéspedes y cotización
│  ├─ landing/
│  │  ├─ LandingProvider      Estado de UI: panel, menú y visor
│  │  ├─ Animaciones          GSAP + ScrollTrigger + Lenis (entrada, revelados, pin, contadores…)
│  │  ├─ Navbar, Hero, Secciones, Espacios, Galeria, Cierre
│  │  ├─ Overlays             Menú móvil y visor de fotos
│  │  └─ Cotizador            Panel Split View con calendario por temporadas
│  └─ ui/Foto.tsx             Imagen WebP responsiva con placeholder
├─ content/                   Todo el contenido editable (textos, fotos, tarifas, contacto)
├─ lib/                       fechas, festivos, tarifas, whatsapp, motion (+ pruebas)
docs/contexto/                Contexto del diseño traído desde claude.ai
public/brand/                 Logotipo en SVG
```

## Motor de tarifas

`src/lib/tarifas.ts` clasifica cada noche: **Alta Especial** (24 y 31 de diciembre, San Pedro, fiestas
puntuales) > **Alta** (puentes festivos; viernes y sábados de mayo y septiembre) > **Media** (viernes y
sábados) > **Baja**. Los festivos de Colombia se calculan para cualquier año (Ley Emiliani + Pascua).
Precios y fechas se editan en `src/content/tarifas.ts`.

## Despliegue

**GitHub Pages:** el workflow `.github/workflows/ci.yml` verifica y publica en cada push a `main`.
En el repositorio, _Settings → Pages → Source: GitHub Actions_. El `basePath` se toma del nombre del repo.

**Vercel / Netlify:** importa el repositorio, sin variables de entorno.

## Accesibilidad y movimiento

Foco visible, diálogos con Escape y foco gestionado, objetivos táctiles de 44 px o más, y textos alternativos
en todas las fotos. Con "reducir movimiento" no se ejecuta ninguna animación ni el scroll suave.
No hay efectos que sigan al puntero (decisión de diseño).

## Pendiente con el propietario

Ver [`docs/contexto/01-historial-y-decisiones.md`](docs/contexto/01-historial-y-decisiones.md), sección 7:
noches de San Pedro y fiestas de Yaguará, temporada de mayo y septiembre, capacidad máxima, reseñas reales y textos legales.

## Autores

- John Camilo Garzón Vargas
- Carlos Leguizamo
