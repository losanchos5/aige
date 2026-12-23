# Diagramas que caben en la columna de lectura

## Why
El marco útil de un capítulo mide 662 px y 25 inserciones de diagrama declaran un ancho mínimo mayor.
En escritorio, a 1440 y también a 1920 px, los nodos de la derecha salen cortados sin ninguna señal
de que el marco se puede desplazar. En `/thesis` le pasa al primer diagrama (medido el 2026-12-23: 13
de 16 páginas comprobadas).

## What Changes
- La elección de disposición penaliza de verdad el ancho que no cabe, de modo que gana la disposición
  que entra en la columna cuando existe y sigue siendo legible.
- El diagrama que aun así no quepa avisa: sombra en el borde con contenido oculto, y marco enfocable
  con nombre para desplazarlo con el teclado.
- El texto no baja de 12 px: no se encoge nada.

## Impact
- Spec: `reading-layout`. Código: `scripts/diagrams-readable.mjs`, `diagrams.css`, `lib/diagrams.ts`.
- Cambia el dibujo de 14 diagramas, revisados uno a uno con capturas antes y después. Caben 33 de 41;
  antes, 19. Los ocho que siguen siendo más anchos avisan en el borde.
