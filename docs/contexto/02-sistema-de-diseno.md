# Sistema de diseño aprobado

## Principios

- **Estilo limpio de resort:** fotos grandes a sangre completa, mucho espacio en blanco, líneas finas
  en vez de tarjetas con sombra. Sin neumorfismo, sin degradados decorativos, sin emojis.
- **Las fotos ponen el color** (verde, madera, agua); la interfaz se queda en azul noche y blanco.
- **Movimiento con propósito:** revelados al hacer scroll, parallax suave y transiciones entre fotos.
  Nada sigue al puntero.
- **Accesible:** contraste AA, objetivos táctiles de 44 px o más, foco visible, Escape cierra diálogos,
  y `prefers-reduced-motion` desactiva las animaciones.

## Color

| Token         | Hex                   | Uso                                                                           |
| ------------- | --------------------- | ----------------------------------------------------------------------------- |
| `noche`       | `#0E2533`             | Fondos oscuros (experiencias, pie, menú, entrada), texto fuerte, botón oscuro |
| `represa`     | `#1D4E66`             | Botón primario, eyebrows en fondo claro, acentos                              |
| `agua`        | `#8FC1D4`             | Acentos sobre fondo oscuro: eyebrows, ola del logo, barra de progreso         |
| `bruma`       | `#EEF3F5`             | Bandas claras (cómo llegar y tarifas), fondos de tarjeta suaves               |
| `blanco`      | `#FFFFFF`             | Fondo principal                                                               |
| `tinta`       | `#13222B`             | Texto principal                                                               |
| `tinta-suave` | `#4A5A63`             | Texto secundario                                                              |
| `tinta-tenue` | `#5B6B74`             | Etiquetas y metadatos                                                         |
| `linea`       | `#DBE5EA` / `#E3EAEE` | Divisores y bordes                                                            |

Temporadas (puntos del calendario y tarifas): AE `#C2553A`, A `#C48A1F`, M `#1D4E66`, B `#5F8C6A`.

## Tipografía

| Rol              | Fuente                                                               | Tamaños                                                 |
| ---------------- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| Títulos          | **Cormorant Garamond** 500/600, cursiva en la palabra clave (`<em>`) | Hero 82 px (48 px en móvil) · H2 52–56 px · H3 30–44 px |
| Texto e interfaz | **Manrope** 400–700                                                  | Cuerpo 15–18 px · botones 15–16 px                      |
| Eyebrow          | Manrope 700, 12–13 px, mayúsculas, `letter-spacing: 0.24em`          |                                                         |

Interlineado: 1.02–1.08 en títulos y 1.6–1.7 en el cuerpo.

## Logotipo (opción A: "techo y ancla")

El techo de teja de la cabaña corona un ancla, y una línea de agua la asienta en la represa.
Archivos: `public/brand/logo-mark.svg`, `logo-mark-light.svg` y `logo-horizontal.svg`.

```svg
<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 29L32 11l23 18"/>                       <!-- techo -->
  <circle cx="32" cy="22" r="3.4"/>                   <!-- argolla -->
  <path d="M32 25.4V51"/>                             <!-- caña -->
  <path d="M25.5 31.5h13"/>                           <!-- cepo -->
  <path d="M17 40.5c1.6 8 7.6 12.5 15 12.5s13.4-4.5 15-12.5"/> <!-- brazos -->
  <path d="M14 59c3-2.4 6-2.4 9 0s6 2.4 9 0 6-2.4 9 0 6 2.4 9 0" stroke="#8FC1D4"/> <!-- agua -->
</svg>
```

- **Composición horizontal:** símbolo a la izquierda; "El Ancla" en Cormorant 600 y debajo
  "CABAÑA · YAGUARÁ" en Manrope 600, 9–11 px, `letter-spacing: 0.38–0.42em`, en color `agua`.
- **Sobre fondo oscuro:** trazo blanco con la ola en `agua`. **Sobre fondo claro:** trazo `noche` con la ola en `represa`.
- **Ícono de 16–32 px:** sin cepo ni ola, con el trazo más grueso (5–7 en viewBox 64).

## Espaciado y forma

- Contenedor máximo de 1180 px con 24 px de margen lateral.
- Separación entre secciones de 130–150 px (en las bandas de color, 110–120 px de padding).
- Radios: fotos 18–20 px, tarjetas 24 px, botones y chips en píldora (999 px), miniaturas 10–14 px.
- Sombras solo en elementos flotantes (barra de reserva, panel y botón de WhatsApp).

## Componentes

- **Botón primario:** fondo `represa`, texto blanco, alto 52–60 px, píldora.
- **Botón secundario:** borde 1 px `noche`, fondo blanco. Sobre fondo oscuro: blanco sólido o borde blanco al 45 %.
- **Pestañas (Espacios):** texto con subrayado de 2 px en la activa, sobre una línea base.
- **Pestañas sobre fondo oscuro:** contenedor píldora translúcido; la activa va en blanco.
- **Chips de filtro (Galería):** píldora con contador; la activa en `noche`.
- **Eyebrow + H2:** patrón de encabezado en todas las secciones.
