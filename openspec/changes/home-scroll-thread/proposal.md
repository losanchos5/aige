# Proposal

## Why

Desde la hero hasta el footer la home es el mismo fondo de papel claro y a Jordi no le gusta: no hay
nada que conduzca la lectura de una banda a la siguiente. Quiere un efecto que impresione y encaje con
el estilo Monet: una o varias líneas azules que nacen del cuadro de la hero y se dibujan hacia abajo
con el scroll. Referencias de sensación de Jordi: ardia.dev (tratamiento de "rollo de pintura") y
two26.studio (SVG que se rellena con el scroll). Se usan como referencia de técnica, sin copiar
código, trazados ni diseño.

Va aparte del observatorio porque no nombra labs ni depende del flag del registro: puede salir ya.

## What Changes

- Nuevo componente decorativo `ScrollThread` en la home, bajo la hero (que no se toca): uno o varios
  trazos SVG con el azul de la paleta (`--accent`, `#1F3A63` en claro, `#CBD8F0` en oscuro, y
  matices derivados con `color-mix`) cuyo trazo se dibuja según el progreso de scroll.
- Técnica: `stroke-dasharray`/`stroke-dashoffset` escritos por un único listener de scroll pasivo que
  solo agenda un `requestAnimationFrame` y guarda la marca de máximo alcanzado, igual en todos los
  navegadores (sin `animation-timeline`).
- Textura de pintura opcional mediante filtro SVG (`feTurbulence` + `feDisplacementMap`) o máscara
  de grano ya usada en el papel, calculada una vez, nunca por frame.
- Decorativo (`aria-hidden`), nunca encima de texto, CLS 0, estático completo con
  `prefers-reduced-motion`, claro y oscuro, de 390 a 1900 px.
- Puerta previa: prototipo de 3 variantes (tinta simple, río de varias líneas, trazo con textura de
  pintura que se dibuja con el scroll) en secuencia de capturas o vídeo corto para que Jordi elija.

- Fondo pintado: cada sección bajo la hero lleva una banda del tono de su cuadro de Monet con
  textura de empaste propia y bordes de pincel, en CSS y sin JS (técnica estudiada en ardia.dev).

## Capabilities

### New Capabilities

- `home-scroll-thread`: trazo decorativo ligado al scroll en la home, con sus garantías de
  accesibilidad, layout y rendimiento.

### Modified Capabilities

(ninguna; la hero y las bandas no cambian de requisitos)

## Impact

- `site/src/pages/index.astro` (montaje bajo la hero), nuevo `site/src/components/ScrollThread.astro`,
  estilos en `effects.css`.
- Tests: nuevo spec Playwright del hilo, capturas visuales de la home (claro/oscuro, 390/1440/1900),
  axe, lhci de la home.
- Compatible con `observatory-landing`: el hilo enlaza bandas, sea cual sea su orden.
