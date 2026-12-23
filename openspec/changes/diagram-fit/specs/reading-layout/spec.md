## ADDED Requirements

### Requirement: Un diagrama cabe en la columna o avisa de que sigue
La disposición de un diagrama en la columna de lectura SHALL preferir la que cabe en el marco de un
capítulo en escritorio, sin bajar el texto de 12 px. Un diagrama que no quepa SHALL mostrar una señal
visible en el borde donde hay contenido oculto, y su marco MUST poder enfocarse y desplazarse con el
teclado y tener nombre accesible.

#### Scenario: Diagrama que cabe
- **WHEN** se abre `/thesis` en una ventana de 1440 px
- **THEN** el primer diagrama se ve entero, sin desplazamiento lateral

#### Scenario: Diagrama que no cabe
- **WHEN** un diagrama es más ancho que su marco
- **THEN** el borde derecho muestra que hay más contenido, y al llegar con el tabulador al marco las
  flechas lo desplazan
