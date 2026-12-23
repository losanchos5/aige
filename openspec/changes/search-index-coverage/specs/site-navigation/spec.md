## ADDED Requirements

### Requirement: El buscador del sitio cubre todas las páginas
Toda página del sitemap SHALL estar en el índice del buscador sin que la página tenga que declararlo:
la plantilla común marca el contenido principal. Los elementos que no son contenido (migas, firma y
fechas, tablas alternativas de gráficos, bloques de relacionados, formularios) MUST quedar fuera del
índice, de modo que el extracto de un resultado empiece por el texto de la página. Cada resultado
SHALL enlazar a la URL canónica, sin redirección.

#### Scenario: Página nueva
- **WHEN** se añade una página con la plantilla común y entra en el sitemap
- **THEN** el buscador la indexa sin ninguna marca propia

#### Scenario: Buscar una página por su nombre
- **WHEN** un lector busca "AI Act deadlines", "crosswalk", "controls", "obligations" o "competency
  matrix"
- **THEN** la página de ese nombre está entre los tres primeros resultados

#### Scenario: Enlace directo
- **WHEN** se abre un resultado
- **THEN** la URL no lleva `.html` y responde 200 sin redirección
