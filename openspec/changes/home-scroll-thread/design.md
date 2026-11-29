# Design

## Context

La home tiene la hero de Monet (The Seine at Giverny) y debajo bandas sobre papel con grano, algunas
con mate de cuadro. Tokens: `--accent` `#1F3A63` (claro) y `#CBD8F0` (oscuro) en `tokens.css`;
`effects.css` ya re-escopa colores y el reveal es solo de transform. Jordi quiere un hilo azul que
nazca del cuadro y se dibuje con el scroll, con sensación de pintura. Referencias: ardia.dev y
two26.studio (estudio de técnica en la tarea 1.1; no se copia nada).

## Goals / Non-Goals

**Goals:** conducir la lectura entre bandas; parecer parte del cuadro y del papel; coste casi nulo.

**Non-Goals:** tocar la hero; WebGL o three.js; animar texto; efectos en otras páginas (se valorará
tras ver la home).

## Decisions

### D1. Geometría derivada del layout, no a mano (sustituida en detalle por D5)
El trazado se calcula en build a partir de una plantilla de curvas por banda (entra por el margen,
rodea el título de sección por fuera de su caja, sale hacia la siguiente) y se recalcula en el cliente
solo al cambiar el ancho (`ResizeObserver`, con debounce), para que no cruce texto a ningún ancho. El
SVG va `position: absolute` en una capa bajo el contenido del `main` con altura fija al contenedor:
CLS 0.

### D2. Dibujo con scroll
`pathLength="1"`, `stroke-dasharray: 1` y `stroke-dashoffset` de 1 a 0. El motor es el mismo en todos
los navegadores (ver D6): un listener de scroll pasivo agenda un `requestAnimationFrame` que calcula
la marca de máximo alcanzado y escribe `stroke-dashoffset`. No se usa `animation-timeline` (D6
explica por qué: retrocede al subir).

### D3. Tres variantes para la puerta visual
1. **Tinta**: una línea de grosor variable (dos trazos superpuestos, el interior más fino y oscuro),
   como tinta sobre papel.
2. **Río**: tres líneas que nacen juntas bajo el cuadro, se separan alrededor de las bandas y se
   reúnen antes del footer, en tres matices de `--accent` con `color-mix` hacia el papel.
3. **Pincel con scroll**: un trazo ancho con textura de pintura (filtro SVG `feTurbulence` +
   `feDisplacementMap` aplicado a una máscara, calculado una vez) que se revela con el scroll; combina
   las dos referencias de Jordi.
Recomendación previa a ver capturas: 3, con la densidad de la 2 reducida a dos líneas si el pincel
solo resulta pesado en móvil.

### D4. Contraste y texto
Los trazos ocupan solo márgenes y huecos entre bandas; un test calcula intersecciones de cajas. A 390
px el hilo pasa a una sola línea en el margen izquierdo, más fina.

### D5. Decisión de Jordi (2026-11-28): "river 2", el río de margen
Tras ver tinta, río y pincel (los tres cruzaban la página de lado a lado), Jordi pidió mejorar el río
porque atravesaba partes de la web y no lo veía integrado. Aprobó la versión "river 2":
- Carril fijo en el margen izquierdo, en el centro del hueco libre entre el borde y el contenido (los
  cuadros sobresalen unos 35 px del contenedor); nunca cruza la página.
- Capa por detrás del grano y del contenido (`z-index` por debajo de `.page-grain`); el cuadro de la
  banda final lo tapa, como si el río pasara bajo él.
- Tres hebras como cintas rellenas con grosor variable (presión de pincel), que se trenzan y se
  juntan en un nudo a la altura de la primera línea del número de cada sección (`.label`); de cada
  nudo sale un afluente afilado que acaba 10 px antes del número (solo escritorio).
- Colores: `--accent` y dos tonos muestreados del tercio inferior del cuadro de la hero, mezclados
  con `color-mix` hacia el acento; en oscuro, hacia `#CBD8F0`.
- El trazo se revela con una máscara cuyo `stroke-dashoffset` sigue el scroll; la punta va al 62 %
  del viewport; cada afluente se rellena cuando su número llega a esa línea.
- En 390 px es un hilo fino junto al borde, sin afluentes.
- Se re-traza con `ResizeObserver` cuando cambia la altura del documento (fuentes e imágenes tardías).
Prototipo de referencia: `D:/Documents/aige-wt/handoffs/scroll-thread/river2.mjs` (función
`mountRiver`); capturas en `out-river2/`. En producción la geometría se calcula en cliente sobre el
layout real (no en build), porque depende de la posición de los números y del ancho.

### D6. Persistencia y efectos (aprobado por Jordi 2026-11-28, "déjalo así")
- El trazo es una marca de máximo: se dibuja hasta el punto más bajo alcanzado y no se borra al subir.
  Por eso el motor no es `animation-timeline` (retrocede al subir) sino un listener de scroll pasivo
  con un solo `requestAnimationFrame` que escribe `stroke-dashoffset`, con `transition` de 0.5 s.
- Gota en la punta: círculo con gradiente radial de los tres tonos, latido de escala de 2.6 s; se
  oculta al llegar al final.
- Ondas: dos elipses concéntricas por nudo que se expanden y desvanecen una sola vez, la primera vez
  que el río alcanza ese número.
- Destellos: dos reflejos (dash corto) que bajan por la hebra principal en bucle (5.5 s y 3.8 s).
- `prefers-reduced-motion`: río completo y estático, sin gota, ondas ni destellos.
- Prototipo de referencia: `river2.mjs` tal como quedó el 2026-11-28.

### D7. Fondo pintado (aprobado por Jordi 2026-11-29, "a prod ok")
Técnica estudiada en ardia.dev: color por sección + mosaico gris de empaste en `soft-light` + bordes
de pincel. Implementación propia: textura generada por `handoffs/scroll-thread/impasto-tile.mjs`
(520 pinceladas con cerdas como mapa de alturas, iluminadas desde arriba a la izquierda, 640 px, 19 KB),
copiada a `site/public/textures/impasto-640.webp`. Banda en `::before` de la sección con `z-index: -3`
(la sección no crea contexto de apilamiento), así queda bajo el río (-2) y el grano (-1); bordes con
`mask-image` SVG irregular. Tonos desde `paintings.ts` (`color` → matiz HSL a luminosidad fija) en
build. Prototipo: `handoffs/scroll-thread/paint.mjs`.

## Risks / Trade-offs

- [El filtro de textura cuesta en móvil] → se rasteriza una vez como máscara; si lhci empeora, la
  variante 3 usa la máscara de grano existente en vez de `feTurbulence`.
- [Recalcular trazado al redimensionar] → debounce y solo si cambia el ancho.
- [Choque con el reorden de bandas de `observatory-landing`] → el trazado se deriva de las bandas
  presentes, no de una lista fija.

## Migration Plan

Prototipo y capturas, elección de Jordi, implementación, PR propio, deploy sin flag. Rollback:
quitar el componente de `index.astro`.

## Open Questions

(ninguna: variante elegida en D5)
