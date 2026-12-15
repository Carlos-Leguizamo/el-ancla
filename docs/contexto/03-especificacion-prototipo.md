# Especificación de la página aprobada

Fuente de verdad: `referencia/prototipo-inicio.dc.html`. Las imágenes de ese archivo ya apuntan a
`public/images/<nombre>-lg.webp`. Es una sola página (landing) con anclas; las rutas internas
(`/cabana`, `/tarifas`…) pueden quedar como secciones o pasar a páginas después.

## Orden de secciones

| #   | Sección                                                                 | Ancla                 | Fondo                                              |
| --- | ----------------------------------------------------------------------- | --------------------- | -------------------------------------------------- |
| 0   | Pantalla de entrada                                                     | —                     | `noche`                                            |
| 1   | Navegación fija                                                         | —                     | Transparente, luego `noche` al 86 % con desenfoque |
| 2   | Hero con carrusel y barra de reserva                                    | `#top`                | Fotos                                              |
| 3   | Bienvenida: 4 pilares                                                   | `#bienvenida`         | Blanco                                             |
| 4   | Cinta en movimiento                                                     | —                     | Blanco con líneas                                  |
| 5   | La cabaña: texto, cifras y mosaico                                      | `#cabana`             | Blanco                                             |
| 6   | Espacios: pestañas y visor                                              | `#espacios`           | Blanco                                             |
| 7   | Experiencias: galería horizontal fijada                                 | `#experiencias`       | `noche`                                            |
| 8   | Galería bento con filtros                                               | `#galeria`            | Blanco                                             |
| 9   | Cómo llegar + Tarifas                                                   | `#llegar`, `#tarifas` | `bruma` con tarjetas blancas                       |
| 10  | Reseñas (invitación)                                                    | —                     | Blanco                                             |
| 11  | Llamado final con foto nocturna                                         | —                     | Foto                                               |
| 12  | Pie de página                                                           | —                     | `noche`                                            |
| —   | Botón flotante de WhatsApp, panel cotizador, menú móvil, visor de fotos | —                     | —                                                  |

## Detalle por sección

### 0. Pantalla de entrada (unos 4 s)

Fondo `noche`, el logotipo A a 132 px y el nombre debajo. Secuencia con GSAP (dibujo de trazo con
`strokeDashoffset`):

1. Techo: dos trazos que nacen en la cumbrera hacia los lados (0.8 s).
2. Argolla (0.45 s), caña (0.55 s), cepo (0.35 s) y brazos desde el centro hacia afuera (0.6 s).
3. Ola en `agua` (0.8 s); después oscila en x ±9 px una vez.
4. El trazo pasa de 1.7 a 2.4. "El Ancla" sube desde una máscara y "CABAÑA · YAGUARÁ" pasa de
   `letter-spacing` 0.9em a 0.42em mientras aparece.
5. Salida: el símbolo y el texto suben 18 px y se desvanecen, la cortina sube (`yPercent -100`,
   `expo.inOut`) y entra el hero.
   Respaldo sin JavaScript: animación CSS que oculta la entrada a los 4.2 s.

### 1. Navegación

- Logo horizontal a la izquierda; a la derecha: La cabaña, Espacios, Experiencias, Galería,
  Cómo llegar, Tarifas y el botón "Reservar" (borde blanco).
- Se oculta al bajar y reaparece al subir. Después de 80 px de scroll gana fondo `noche` al 86 % con blur.
- Línea de progreso de lectura de 2 px en `agua` en el borde inferior.
- Menos de 960 px: solo el logo y un botón de menú circular.

### Menú móvil (aprobado)

- Diálogo a pantalla completa en `noche` que se expande como un círculo desde el botón
  (`clip-path: circle()`) y se cierra de vuelta hacia él.
- El encabezado repite exactamente la posición del logo y del botón; el ícono pasa a ser una X en el mismo lugar.
- Lista de 6 secciones. Cada fila: miniatura de 56 px con radio 14, título en Cormorant 26 px,
  subtítulo de 13 px y chevron. Alto mínimo de 76 px. La sección actual se resalta con un fondo
  `agua` al 14 % y un punto.
- Abajo, en la zona del pulgar: botón blanco "Ver precio y disponibilidad" y tres accesos
  (WhatsApp, Llamar, Cómo llegar) en una cuadrícula de 3.
- Accesibilidad: `aria-expanded` y `aria-controls` en el botón; el foco va a "Cerrar" al abrir y vuelve
  al botón al cerrar; Escape cierra; se respeta el área segura del dispositivo.
- Mientras está abierto, Lenis se detiene.

### 2. Hero

- Alto de 860 px. Carrusel de 4 fotos (piscina-casa, kiosco-bbq, fachada, terraza-noche) con fundido
  de 1.4 s y zoom lento (de 1.14 a 1, 8 s). Cambia cada 6.5 s y se pausa fuera de pantalla.
- Indicadores abajo a la derecha: etiqueta "01 Piscina entre palmas" y 4 barras de progreso que se
  pueden tocar (ocultas en móvil).
- Degradado `noche` arriba y abajo. Texto centrado: eyebrow "YAGUARÁ · HUILA · COLOMBIA",
  H1 "Tu refugio a orillas de la _represa_" que entra palabra por palabra, subtítulo e indicador de scroll animado.
- Parallax: las fotos bajan un 16 % y el texto sube y se desvanece al hacer scroll.
- **Barra de reserva** flotante (sube 58 px sobre el hero): Llegada | Salida | Huéspedes | botón
  "Ver precio y disponibilidad". Cualquier campo abre el panel cotizador. Debajo: "Desde $500.000 por noche…".

### 3. Bienvenida

Encabezado centrado y 4 pilares numerados 01–04 (Frente al agua, Cerca de todo, Naturaleza viva,
Pet friendly). Cada uno con una línea superior que se dibuja con `scaleX` y su texto.

### 4. Cinta

Texto en Cormorant cursiva de 64 px en `represa`: "Represa · Piscina · Naturaleza · Asados · Pesca ·
Descanso · Atardeceres ·", en bucle. Se acelera según la velocidad del scroll e invierte la dirección al subir.

### 5. La cabaña

Texto con 3 cifras que cuentan desde 0 (2 pisos, 6 espacios, 5 km) y un mosaico de 3 fotos
(kiosco alto, corredor-hamaca y comedor) que se revela con `clip-path` y tiene parallax interno.

### 6. Espacios

- Pestañas: Habitaciones, Piscina y jardín, Represa y kiosco BBQ, Sala y corredores, Comedor y cocina,
  Llegada y exteriores. Tres fotos por espacio.
- Foto principal de 500 px con zoom al pasar el mouse, contador "1 / 3", botón "Ampliar" y flechas.
  En móvil se desliza con el dedo, y un toque abre el visor.
- Miniaturas debajo. Texto a la derecha: subtítulo, nombre, descripción, 4 características con ✓ y los
  botones "Cotizar estadía" y "Ver galería del espacio".
- Al cambiar de pestaña o de foto: fundido con escala y textos escalonados.

### 7. Experiencias

Sección fijada (`pin`) de 780 px en `noche`. Mientras se hace scroll, una pista horizontal recorre una
columna de introducción y 9 tarjetas de 380 px (3 de agua, 3 de tierra, 3 de descanso) con parallax en
cada foto. En móvil se desliza en horizontal sin pin. Hover: zoom suave de la foto.

### 8. Galería

- Encabezado "Recorre cada _rincón_" y chips de filtro con contador: Todo (18), Agua y piscina (5),
  Exteriores (4), Interiores (6), Habitaciones (3).
- Cuadrícula bento de 4 columnas, filas de 230 px, `grid-auto-flow: dense`, con tamaños calculados
  para que no queden huecos según la cantidad de fotos (ver `LAY` en el prototipo). En móvil: 2 columnas de 170 px.
- Al filtrar, las fotos se reacomodan con **GSAP Flip** (0.9 s, `expo.inOut`) y las nuevas aparecen con escala.
- Hover: zoom de 1.07 y la descripción sube desde abajo (en móvil siempre visible). Clic: abre el visor.

### Visor de fotos (lightbox)

Fondo casi negro. Contador y descripción arriba, botón cerrar, foto centrada con `object-fit: contain`,
flechas a los lados y una tira de miniaturas que se centra en la activa. Teclado (← → Escape) y
deslizamiento táctil. Las transiciones siguen la dirección en que se avanza. Lenis se detiene mientras está abierto.

### 9. Cómo llegar + Tarifas

- Dos tarjetas blancas sobre `bruma`.
- **Cómo llegar:** esquema SVG de la ruta Yaguará → puente → cabaña; la ruta se dibuja y los puntos
  aparecen con rebote. 3 pasos numerados y el botón "Abrir en Google Maps".
- **Tarifas:** 4 filas con el punto de color de la temporada; los precios cuentan hasta su valor.
  Nota de mascotas.

### 10–11. Reseñas y llamado final

Invitación honesta a reseñar en Google (sin reseñas inventadas). Después, la foto nocturna de la terraza
con zoom al hacer scroll y el botón "Ver calendario".

### 12. Pie de página

1. Franja de cierre: "¿Listo para tu próxima _escapada_?" con "Ver disponibilidad" (blanco) y "Escríbenos" (borde).
2. Cuadrícula `1.5fr 1fr 1fr 1.3fr`:
   - Marca con descripción.
   - Explora: La cabaña, Espacios, Experiencias, Galería.
   - Planea tu visita: Tarifas y temporadas, Cómo llegar, Política de mascotas, Cotizar estadía.
   - Contacto: teléfono, WhatsApp, ubicación y Facebook, con ícono en círculo, etiqueta y dato.
     En móvil, 2 columnas y la marca a todo el ancho.
3. Barra inferior: © y "Volver arriba" con flecha.

### Panel cotizador (Split View)

- Panel derecho de 440 px. El contenido de la página se corre con `margin-right` y transición; en móvil ocupa toda la pantalla.
- Entra deslizándose (`xPercent 100 → 0`) y los días del calendario aparecen en cascada.
- Calendario mensual que empieza en lunes, con un punto de color por temporada, festivos en terracota
  y días pasados deshabilitados. Se elige llegada y luego salida.
- Contadores de huéspedes (1–20) y mascotas (0–2).
- Total con desglose por temporada.
- El botón "Solicitar por WhatsApp" abre `wa.me` con el mensaje armado.
- Reglas de temporada: las de `src/lib/tarifas.ts` (ya probadas).

## Librerías

`gsap` (con ScrollTrigger y Flip; todos sus plugins son gratuitos desde la versión 3.13) y `lenis`.
Se instalan con pnpm, no por CDN.
