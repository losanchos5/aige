# Cobertura del buscador del sitio

## Why
Pagefind solo indexa las páginas que llevan `data-pagefind-body` en cuanto una lo lleva. Hoy cada
página se marca por su cuenta y 24 no lo hacen: `/`, `/controls`, `/obligations`, `/stack`, `/role`,
`/resources/crosswalk`, los plazos del Reglamento de IA y otras. Un lector que busca "AI Act
deadlines" no encuentra la página que se llama así (medido el 2026-12-23: 0 de 11 páginas buscadas).
Los extractos empiezan por la firma del autor o por la tabla alternativa de un gráfico, y cada
resultado enlaza a una URL `.html` que redirige.

## What Changes
- El contenido de toda página se marca una vez, en el `<main>` de la plantilla común, y se quitan las
  marcas sueltas. Lo que no es contenido (migas, firma, tablas alternativas, relacionados) lleva
  `data-pagefind-ignore`.
- Los resultados enlazan a la URL canónica, sin `.html`.
- Un test comprueba que toda página del sitemap es indexable y que cinco búsquedas de ejemplo
  devuelven su página entre los tres primeros resultados.

## Impact
- Spec: `site-navigation`. Código: plantilla base, componentes con marcas, `public/search.js`.
- El índice crece; se mide antes y después.
