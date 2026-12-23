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
- Ninguna etiqueta ni título de fila tapa una flecha: el programa abre hueco, recoloca la etiqueta o
  desvía la flecha, y el build falla si vuelve a pasar. Antes ocurría con 7 etiquetas y 15 títulos.
- El texto no baja de 12 px: no se encoge nada.

## Impact
- Spec: `reading-layout`. Código: `scripts/diagrams-readable.mjs`, `diagrams.css`, `lib/diagrams.ts`.
- Los 41 diagramas se redibujan y se han revisado con capturas; en la mayoría solo cambia el fondo de
  los títulos. Caben 31 de 41; antes, 19. Los diez que siguen siendo más anchos avisan en el borde.
- Quedan cinco rótulos de marco (`agent-identity-registry`, `eval-gate-ci`, `framework-crosswalk`,
  `runtime-guardrail`) que interrumpen una flecha, como antes: no hay hueco libre dentro del marco.
