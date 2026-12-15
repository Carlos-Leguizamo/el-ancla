# Plan de implementación y prompts para Claude Code

Pega cada prompt en el chat de Claude Code (VS Code), una fase a la vez. Revisa y confirma antes de
pasar a la siguiente.

---

## Fase 1: Base del nuevo diseño

```
Lee CLAUDE.md y todos los archivos de docs/contexto/ antes de empezar. Vamos a reemplazar la interfaz
actual (estilo neumórfico con Split View fijo) por el diseño aprobado descrito en
docs/contexto/02-sistema-de-diseno.md y docs/contexto/03-especificacion-prototipo.md. La fuente de
verdad visual es docs/contexto/referencia/prototipo-inicio.dc.html.

En esta fase:
1. Instala gsap y lenis con pnpm.
2. Reescribe src/app/globals.css con los tokens del nuevo sistema (noche, represa, agua, bruma, tintas,
   temporadas) como variables de Tailwind v4 en @theme. Elimina las utilidades neu-* y el modo oscuro
   (el nuevo diseño no lo usa). Oculta las barras de scroll en html y body.
3. Carga Cormorant Garamond (500, 600 y cursiva 500) y Manrope (400–700) con next/font/google,
   expuestas como variables CSS.
4. Crea src/components/brand/Logo.tsx con el símbolo A (variantes "mark" y "horizontal", props de
   color para trazo y ola, y versión simplificada para tamaños de 32 px o menos), usando las rutas
   SVG de docs/contexto/02-sistema-de-diseno.md. Reemplaza src/app/icon.png, apple-icon.png y
   favicon.ico por versiones generadas desde public/brand/logo-mark.svg.
5. Crea src/lib/motion.ts: un proveedor cliente que inicializa Lenis, registra ScrollTrigger y Flip,
   sincroniza Lenis con el ticker de GSAP, intercepta los enlaces #ancla para desplazarse con Lenis,
   expone stop() y start(), y no hace nada si el usuario prefiere movimiento reducido.
6. Elimina los componentes que ya no aplican (shell/SplitView, Navegacion, ThemeToggle, booking/HojaCotizador,
   PanelSecundario, ui/neu y next-themes). CONSERVA src/lib/{fechas,festivos,tarifas,whatsapp}.ts
   y sus pruebas, src/content/* y BookingProvider.

No construyas secciones todavía. Al final, pnpm check debe pasar.
```

## Fase 2: Estructura y secciones estáticas

```
Construye la página de inicio sección por sección, siguiendo docs/contexto/03-especificacion-prototipo.md
y copiando textos, medidas, colores y orden de docs/contexto/referencia/prototipo-inicio.dc.html.
Todo el contenido debe venir de src/content/ (crea o actualiza los archivos que falten: hero.ts,
pilares.ts, espacios.ts, experiencias.ts, galeria.ts con categoría y tamaño, contacto).

Componentes, en src/components/sections/: Navbar, MobileMenu, Hero (con BookingBar), Pilares, Cinta,
LaCabana, Espacios, Experiencias, Galeria, LlegarTarifas, Resenas, CtaFinal, Footer, WhatsAppFab.
Usa next/image con unoptimized (exportación estática) o el componente Foto existente.
Diseño responsive: los cortes del prototipo están en 960 px.
En esta fase todavía sin animaciones GSAP: solo estructura, estilos, accesibilidad y estados de interacción
(pestañas de Espacios, filtros de Galería sin Flip, menú móvil abierto o cerrado, visor de fotos).
Al final, pnpm check debe pasar.
```

## Fase 3: Cotizador (Split View)

```
Implementa el panel cotizador de 440 px a la derecha, como en el prototipo: se abre desde la barra de
reserva, la navegación, Espacios, el llamado final y el pie, y empuja el contenido con margin-right
(en menos de 960 px ocupa toda la pantalla). Reutiliza BookingProvider y src/lib/tarifas.ts.
El calendario empieza en lunes, muestra el punto de temporada, los festivos en terracota y los días
pasados deshabilitados. Agrega contadores, total con desglose y el enlace a WhatsApp con
mensajeReserva(). Accesibilidad: role dialog, foco inicial, Escape y data-lenis-prevent.
Agrega pruebas de los cálculos que cambien.
```

## Fase 4: Animaciones

```
Agrega las animaciones exactas de docs/contexto/03-especificacion-prototipo.md con GSAP, usando
gsap.context() o el hook useGSAP de @gsap/react dentro de componentes cliente, con limpieza al desmontar:
- Entrada con el logo dibujado (respeta la secuencia y duraciones del documento) y su respaldo CSS.
- Hero: carrusel con Ken Burns, barras de progreso, palabras del H1, parallax y salida del texto.
- Nav: fondo tras 80 px, ocultar al bajar y mostrar al subir, barra de progreso.
- Revelados con ScrollTrigger.batch, líneas de pilares, cinta reactiva a la velocidad, mosaico con
  clip-path, contadores, ruta dibujada, precios que cuentan y zoom del llamado final.
- Experiencias: pin y pista horizontal con containerAnimation, solo en 961 px o más (gsap.matchMedia).
- Galería: Flip al filtrar y entrada escalonada.
- Panel, menú (clip-path circle desde el botón) y visor con sus transiciones.
Prohibido: cursor personalizado, botones magnéticos o cualquier efecto que siga al puntero.
Todo debe quedar desactivado con prefers-reduced-motion.
Al final, pnpm check y revisa en móvil (390 px) y escritorio (1440 px).
```

## Fase 5: Cierre

```
Actualiza README.md con el nuevo diseño y la arquitectura, revisa metadatos SEO y Open Graph,
el sitemap con la ruta única, Lighthouse (rendimiento, accesibilidad y SEO de 90 o más) y que el
workflow de GitHub Pages siga funcionando. Lista lo pendiente con el propietario
(docs/contexto/01-historial-y-decisiones.md, sección 7).
```
