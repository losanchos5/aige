# Spec Delta

## Purpose

Un trazo azul decorativo que nace bajo el cuadro de la hero y se dibuja con el scroll, conduciendo la
lectura de la home sin competir con el texto.

## ADDED Requirements

### Requirement: Trazo ligado al scroll
La home SHALL mostrar bajo la hero un componente `ScrollThread` con uno o varios trazos SVG en tonos
derivados de `--accent`, cuyo trazo visible SHALL crecer hasta el punto más bajo alcanzado por el lector y MUST NOT
retroceder al subir, desde el borde inferior de la hero hasta el inicio del footer. La hero MUST NOT cambiar:
el componente MUST NOT pintar dentro de `.hero` ni alterar su caja.

#### Scenario: El trazo se queda al subir
- **WHEN** se baja al 75 % y se vuelve al 25 %
- **THEN** la longitud visible del trazo es la misma que al 75 %

#### Scenario: El trazo crece con el scroll
- **WHEN** se hace scroll de la home al 25 %, 50 % y 75 % en un navegador con soporte
- **THEN** la longitud visible del trazo aumenta en cada punto

#### Scenario: Hero intacta
- **WHEN** se compara la caja de `.hero` y de `.hero-art` con y sin el componente
- **THEN** son idénticas y ningún trazo se pinta dentro de `.hero`

### Requirement: Nunca sobre el texto
Los trazos MUST NOT cruzar ni solaparse con texto, enlaces o controles; SHALL discurrir por los
márgenes o los espacios entre bandas. El contraste de lectura de toda la home MUST seguir pasando
las pruebas axe actuales.

#### Scenario: Sin solape con texto
- **WHEN** se calculan las cajas de los trazos y de los nodos de texto a 390, 1440 y 1900 px
- **THEN** ninguna caja de trazo intersecta una caja de texto o de control

### Requirement: Decorativo, estable y accesible
El componente MUST llevar `aria-hidden="true"`, MUST NOT recibir foco, MUST NOT provocar layout shift
(CLS de la home sin aumento) y MUST NOT animar propiedades de layout. Con
`prefers-reduced-motion: reduce` SHALL mostrarse completo y estático. SHALL funcionar en claro y en
oscuro con su tono derivado del `--accent` de cada tema.

#### Scenario: Movimiento reducido
- **WHEN** se abre la home con `prefers-reduced-motion: reduce`
- **THEN** el trazo está completo desde la carga y no cambia con el scroll

#### Scenario: Modo oscuro
- **WHEN** se abre la home en tema oscuro
- **THEN** el trazo usa el tono del `--accent` oscuro y axe no reporta violaciones

### Requirement: Coste de rendimiento
El componente SHALL avanzar el trazo con un único listener de scroll pasivo que agenda
`requestAnimationFrame`. Su JavaScript MUST NOT
superar 4 KB gzip, los filtros de textura MUST calcularse una sola vez (sin recalcular por frame) y
lhci de la home MUST pasar los umbrales actuales de CI.

#### Scenario: Mismo motor en todos los navegadores
- **WHEN** se abre la home y se hace scroll, con o sin soporte de `animation-timeline`
- **THEN** el trazo se dibuja con el listener de scroll pasivo y el `requestAnimationFrame` (marca de máximo alcanzado) y no hay errores en consola

#### Scenario: lhci
- **WHEN** se ejecuta lhci sobre la home
- **THEN** rendimiento, accesibilidad y CLS pasan los umbrales actuales

### Requirement: Fondo pintado por sección
Cada sección de la home bajo la hero, salvo las que ya tienen fondo propio (la banda oscura final),
SHALL pintarse con una banda de color del matiz de su cuadro de Monet (campo `color` de
`site/src/data/paintings.ts`; las secciones sin cuadro toman el del cuadro más cercano), a una
luminosidad cercana al papel (claro: HSL L 90 o 93 %, alternando; oscuro: L 11 o 14 %), con una
textura propia de empaste (`impasto-640.webp`, ≤ 25 KB, generada por el proyecto, en mosaico y mezcla
`soft-light`; `overlay` en oscuro) y bordes superior e inferior irregulares de pincel. La banda MUST
calcularse en build y renderizarse con CSS, sin JavaScript. El orden de capas MUST ser: banda pintada
por debajo del río, el río por debajo del grano de papel (`.page-grain`), y todo por debajo del
contenido. La hero MUST NOT cambiar. Sobre las bandas, `--muted` SHALL re-escoparse más oscuro (claro)
o más claro (oscuro) para que todo texto mantenga contraste ≥ 4.5 (≥ 3 en texto grande); el texto
MUST NOT atenuarse con `opacity`.

#### Scenario: Bandas con el tono de su cuadro
- **WHEN** se abre la home a 1440 px en claro
- **THEN** cada sección bajo la hero tiene una banda pintada con matiz distinto al de la anterior y
  la textura de empaste visible

#### Scenario: Contraste sobre la pintura
- **WHEN** se ejecuta axe sobre la home en claro y en oscuro a 390 y 1440 px
- **THEN** no hay violaciones de contraste

#### Scenario: Sin JavaScript
- **WHEN** se abre la home con JavaScript desactivado
- **THEN** las bandas pintadas se ven igual (el río no se dibuja)

