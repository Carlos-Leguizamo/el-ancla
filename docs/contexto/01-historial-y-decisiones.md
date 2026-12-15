# Historial y decisiones

Proyecto: rehacer desde cero el sitio de **Cabaña El Ancla**, cabaña de alquiler a orillas de la
represa de Yaguará (Huila, Colombia). Repositorio original: `Carlos-Leguizamo/Caba-a_El_Ancla`
(proyecto de la materia Programación Web, abril de 2024).

## 1. Diagnóstico del sitio original

- HTML plano con Bootstrap 5.3 y jQuery por CDN, 9 archivos JS y ~76 KB de CSS en 4 hojas.
- Header, nav, footer y botones copiados en los 4 HTML.
- jQuery cargado sin uso; modo oscuro con dos scripts.
- Reseñas falsas: se agregaban al DOM y se perdían al recargar, con fotos de stock.
- Loader artificial de 2 s.
- Precios, temporadas y textos quemados en HTML y en strings de JS.
- ~6 MB de JPEG sin optimizar, con 5 duplicados.
- `lang="en"`, título "Incio", archivos con ñ y espacios, `console.log` en cada scroll, enlaces legales vacíos.
- Las reservas solo terminaban en un enlace de WhatsApp.

## 2. Stack (decidido)

- **Next.js (App Router) + TypeScript estricto + Tailwind CSS**, con exportación estática (`output: "export"`).
- **Sin backend por ahora.** El sitio es informativo y de contacto. Las reservas se arman en el navegador
  y se envían por WhatsApp con el mensaje prellenado.
- Hará falta backend si el dueño quiere editar precios o fechas sin programador, reseñas enviadas por
  visitantes con moderación, bloqueo de fechas ocupadas, pagos o historial de reservas.
- Se eligió Next.js sobre Astro porque deja abierta la puerta al backend y coincide con el stack
  que Carlos usa en el trabajo (.NET + Next.js).

## 3. Primera versión (descartada visualmente)

Requisitos pedidos en ese momento: paradigma GUI, estilo **Neumorphism** ("tallado en la superficie",
muy Apple) y arquitectura **Split View** (cotizador fijo a la derecha, divisor arrastrable).
Se construyó completa (es el código actual de `src/`). **Resultado: no gustó.**

## 4. Nueva dirección: referencia Punta Faro

Se tomó como referencia la distribución del sitio del hotel Punta Faro (puntafaro.com): hero a pantalla
completa con reserva integrada, secciones amplias y narrativas, pestañas y pie completo.

Respuestas de Carlos sobre la nueva dirección:

| Pregunta | Decisión                                                                                    |
| -------- | ------------------------------------------------------------------------------------------- |
| Paleta   | **Azul represa profundo** (azul noche, blanco y madera)                                     |
| Logotipo | **Diseñar uno nuevo** (el PNG original se descarta)                                         |
| Estilo   | **Limpio tipo Punta Faro**: superficies planas, aire, fotos grandes; neumorfismo descartado |
| Entrega  | Prototipo navegable                                                                         |

El Split View se conserva, pero solo como **panel de reserva que se abre a la derecha** y empuja el
contenido; ya no ocupa la pantalla todo el tiempo.

## 5. Iteraciones sobre el prototipo

1. **Animaciones:** Carlos pidió "muchas animaciones con GSAP" y sin barras de scroll visibles.
   Se agregaron GSAP + ScrollTrigger + Lenis (scroll suave) y se ocultaron las barras.
2. **Interacción con el mouse:** se eliminaron el cursor personalizado y los botones magnéticos.
   **No volver a agregar efectos que sigan al puntero.** El hover simple (zoom de fotos) sí se aceptó.
3. **Menú móvil:** el desplegable blanco "se veía feo". El segundo intento (pantalla azul con enlaces
   gigantes) también se rechazó: "usa prácticas de UI". La versión aprobada se describe en la especificación.
4. **Imágenes:** se pidió mejorar la distribución y la interacción. Se agregaron el carrusel del hero,
   la galería tipo bento con filtros animados (GSAP Flip), el visor a pantalla completa y los controles
   en Espacios.
5. **Footer:** "horrible". Se rehízo en tres niveles: franja de cierre, cuatro columnas y barra inferior.
6. **Logotipo:** el ancla anterior era genérica. Se propusieron tres opciones (A techo y ancla, B sello,
   C monograma EA). **Se eligió la A.** La animación de entrada se rehízo en torno a ese ícono.
7. Estado final: **Carlos aprobó el aspecto actual del prototipo** (15 de diciembre de 2026).

## 6. Reglas de contenido

- No inventar reseñas, cifras ni capacidades. Las reseñas reales van con autorización; mientras no
  existan, se invita a reseñar en Google.
- Datos confirmados: 5 km de Yaguará, Segundas Moyas, a 500 m del puente a mano izquierda;
  WhatsApp +57 320 816 4195; Facebook id 100076069230788; coordenadas 2.6990007, -75.4937768.
- Tarifas (plan 2 días 1 noche = precio por noche): AE $750.000, A $600.000, M $500.000, B $500.000.
- Mascotas: pequeñas o medianas, máximo 2, vacunadas.

## 7. Pendiente con el propietario

- Noches de San Pedro (por defecto 28 y 29 de junio) y fiestas de Yaguará de cada año.
- Confirmar que en mayo y septiembre aplica tarifa Alta solo los viernes y sábados.
- Capacidad máxima de huéspedes (hoy el máximo es 20).
- Reseñas reales con autorización.
- Textos legales, si se van a publicar.
