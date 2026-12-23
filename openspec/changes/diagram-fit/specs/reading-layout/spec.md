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

### Requirement: Nada tapa una flecha en un diagrama
Las etiquetas de las flechas y los títulos de fila de un diagrama MUST NOT cubrir una flecha. El build
SHALL fallar y nombrar el diagrama y el texto cuando ocurra.

#### Scenario: Etiqueta sin hueco
- **WHEN** la única posición de una etiqueta taparía otra flecha
- **THEN** el generador abre más espacio y la recoloca

#### Scenario: Título en el camino de una flecha
- **WHEN** una flecha vertical pasa por el título de una fila
- **THEN** la flecha o el título se desplazan y los dos se ven enteros
