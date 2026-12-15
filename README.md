# Cabaña El Ancla

> **Nota (15 de diciembre de 2026):** este README describe la primera versión (neumorfismo + Split View fijo),
> que fue reemplazada por un nuevo diseño aprobado. El contexto completo, el sistema de diseño, el prototipo
> y el plan de implementación están en [`docs/contexto/`](docs/contexto/00-LEEME.md).

Sitio web de alquiler de **Cabaña El Ancla**, a orillas de la represa de Yaguará (Huila, Colombia).
Es la reescritura completa del proyecto original
[`Caba-a_El_Ancla`](https://github.com/Carlos-Leguizamo/Caba-a_El_Ancla) (HTML + Bootstrap + jQuery):
cambian la tecnología, la arquitectura y la forma de presentar el contenido.

|                  |                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Paradigma**    | GUI: interfaz gráfica, directa y manipulable (calendario, contadores, divisor arrastrable, galería)                                                    |
| **Estilo**       | Neumorphism: la interfaz parece tallada en la superficie, con relieves y huecos del mismo material                                                     |
| **Arquitectura** | Split View: navegación + panel principal + panel secundario persistente (cotizador)                                                                    |
| **Stack**        | Next.js 16 (App Router, exportación estática) · React 19 · TypeScript estricto · Tailwind CSS 4 · Embla Carousel · lucide-react · next-themes · Vitest |
| **Backend**      | Ninguno por ahora. El sitio es 100 % estático y las reservas se confirman por WhatsApp                                                                 |

## Requisitos

- Node.js 22 o superior
- pnpm 10 (`corepack enable` lo activa)

## Instalación y uso

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm check        # lint + typecheck + tests + build
pnpm build        # genera /out (sitio estático)
pnpm start        # sirve /out localmente
```

| Script                      | Qué hace                                              |
| --------------------------- | ----------------------------------------------------- |
| `pnpm lint`                 | ESLint (reglas de Next.js y React Hooks)              |
| `pnpm typecheck`            | TypeScript sin emitir archivos                        |
| `pnpm test`                 | Pruebas unitarias del motor de tarifas y festivos     |
| `pnpm format`               | Prettier con orden automático de clases de Tailwind   |
| `pnpm images <ruta-legacy>` | Regenera las fotos WebP desde el repositorio original |

## Arquitectura Split View

```
┌──────────┬───────────────────────────────┬──┬────────────────────┐
│ Sidebar  │ Panel principal               │⋮ │ Panel secundario   │
│ nav,     │ (contenido de la página,      │  │ (cotizador:        │
│ tema,    │  scroll independiente,        │  │  calendario,       │
│ WhatsApp │  container queries)           │  │  huéspedes, total) │
└──────────┴───────────────────────────────┴──┴────────────────────┘
```

- **El panel secundario vive en el layout** (`src/app/layout.tsx` → `AppShell`). No se desmonta al navegar,
  así las fechas elegidas se conservan entre páginas.
- **Divisor arrastrable** con ratón, táctil y teclado (←/→, Shift para pasos largos, Inicio/Fin, Enter oculta,
  doble clic restablece). El ancho y la visibilidad se guardan en `localStorage`.
- **Los paneles se comunican**: tocar un festivo en _Tarifas_ o elegir días en el calendario grande de
  _Reservar_ actualiza el cotizador lateral al instante (`BookingProvider`).
- **Container queries** (`@container` en `Pagina`): las grillas se adaptan al ancho real del panel principal,
  no al de la ventana. Por eso el diseño funciona con cualquier ancho del divisor.
- **Patrón maestro-detalle** dentro de _La cabaña_: lista de espacios a la izquierda y galería a la derecha.
- **Móvil**: el sidebar pasa a una barra superior y una barra de pestañas estilo iOS. El panel secundario
  se convierte en una píldora flotante que abre una hoja inferior (`<dialog>` nativo).

## Sistema de diseño neumórfico

Definido en `src/app/globals.css` con tokens CSS (modo claro y oscuro) y utilidades de Tailwind:

| Utilidad                       | Efecto                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------- |
| `neu-raised` / `neu-raised-sm` | El elemento sobresale de la superficie (tarjetas, botones)                             |
| `neu-inset` / `neu-inset-sm`   | El elemento está tallado hacia dentro (campos, marcos de foto, contenedores de iconos) |
| `neu-pressed`                  | Estado activo/presionado (navegación actual, selección)                                |
| `neu-press`                    | Animación táctil al hacer clic                                                         |
| `focus-ring`                   | Foco visible de alto contraste                                                         |

**Paleta tomada del entorno**: arena y madera (superficie), azul represa del logotipo (acento) y
terracota de las tejas (secundario). Cada temporada tiene su color, que se repite en el calendario,
las tarifas y el desglose.

**Accesibilidad**: el neumorfismo puro tiene poco contraste, así que el texto usa tonos oscuros sobre
la superficie, los estados activos se refuerzan con color (no solo con sombra), hay foco visible en todos
los controles, etiquetas ARIA, navegación por teclado y se respeta `prefers-reduced-motion`.

## Motor de tarifas

`src/lib/tarifas.ts` clasifica **cada noche** con esta prioridad:

1. **Alta Especial (AE)**: noches configuradas (24 y 31 de diciembre, San Pedro y fiestas puntuales).
2. **Alta (A)**: noches de puente festivo (el día siguiente pertenece a un bloque no laboral con festivo)
   y viernes o sábado del mes de las madres (mayo) y de amor y amistad (septiembre).
3. **Media (M)**: viernes y sábado restantes.
4. **Baja (B)**: el resto.

Los festivos de Colombia se calculan para cualquier año en `src/lib/festivos.ts` (Ley Emiliani + Pascua).
Los precios y fechas se editan en `src/content/tarifas.ts`, sin tocar la lógica.

## Estructura

```
src/
├─ app/                    Rutas: /, /cabana, /tarifas, /ubicacion, /reservar, 404, sitemap, robots
├─ components/
│  ├─ shell/               AppShell, SplitView, Navegacion (Sidebar, TopBar, TabBar), ThemeToggle, Pagina, Pie
│  ├─ booking/             BookingProvider (estado), BookingPanel, Calendario, HojaCotizador, PanelSecundario
│  ├─ inicio/              HeroCarousel, ValoresCarousel
│  ├─ cabana/              ExploradorEspacios (maestro-detalle + visor)
│  ├─ tarifas/             ProximosFestivos
│  ├─ ubicacion/           MapaConsentido, CopiarCoordenadas
│  └─ ui/                  Primitivas neumórficas, Foto, Icono
├─ content/                Todo el contenido editable (textos, precios, espacios, contacto)
├─ lib/                    fechas, festivos, tarifas, whatsapp (+ pruebas)
└─ types/
scripts/optimize-images.mjs  Deduplicación SHA-256 + WebP 640/1600 px + placeholders
```

## Despliegue

**GitHub Pages** (incluido): el workflow `.github/workflows/ci.yml` verifica y publica en cada push a `main`.
En el repositorio activa _Settings → Pages → Source: GitHub Actions_. El `basePath` se toma del nombre del repo.

**Vercel / Netlify**: importa el repositorio. No requiere variables de entorno (sin `NEXT_PUBLIC_BASE_PATH`).

## Mejoras frente al proyecto original

- Header, nav y footer escritos una sola vez (antes copiados en 4 HTML).
- Sin jQuery ni Bootstrap. Sin el loader artificial de 2 segundos.
- Imágenes de 7,7 MB en JPEG → WebP responsivo, con 5 duplicados eliminados.
- Rutas sin ñ ni espacios. `lang="es-CO"`, metadatos SEO, Open Graph, sitemap y robots.
- Las reseñas falsas que se perdían al recargar se reemplazaron por reseñas curadas en `src/content/inicio.ts`,
  con un llamado a reseñar en Google mientras no haya.
- Cotizador real por temporada con solicitud prellenada por WhatsApp.
- Mapa de Google cargado solo cuando el visitante lo pide.

## Pendiente con el propietario

- Confirmar las noches de **San Pedro** y las **fiestas de Yaguará** de cada año (`src/content/tarifas.ts`).
- Confirmar si en **mayo y septiembre** aplica Alta solo los fines de semana (así está configurado).
- Definir la **capacidad máxima** de huéspedes (`SITE.huespedesMaximo`, hoy 20).
- Agregar **reseñas reales** con autorización (`RESENAS`).
- Redactar los textos legales (términos, privacidad y tratamiento de datos) si se van a publicar.

## Autores

- John Camilo Garzón Vargas
- Carlos Leguizamo
