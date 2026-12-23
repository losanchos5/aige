## ADDED Requirements

### Requirement: El buscador del sitio cubre todas las páginas
El índice del buscador SHALL contener exactamente las páginas del sitemap, sin que cada página tenga
que declararlo: la plantilla común marca el contenido principal, y una página `noindex` o con canónica
en otra URL queda fuera. Los elementos que no son contenido (migas, firma y fechas, tablas
alternativas de gráficos, paginador, bloques de relacionados, formularios) MUST quedar fuera del
índice, de modo que el extracto de un resultado empiece por el texto de la página. Cada resultado
SHALL enlazar a la URL canónica, sin redirección.

#### Scenario: Página nueva
- **WHEN** se añade una página con la plantilla común y entra en el sitemap
- **THEN** el buscador la indexa sin ninguna marca propia

#### Scenario: Buscar una página por su nombre
- **WHEN** un lector busca "AI Act deadlines", "crosswalk", "controls", "obligations" o "competency
  matrix"
- **THEN** la página de ese nombre está entre los resultados que muestra el buscador

#### Scenario: Enlace directo
- **WHEN** se abre un resultado
- **THEN** la URL no lleva `.html` y responde 200 sin redirección
