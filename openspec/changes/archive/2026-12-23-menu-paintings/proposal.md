# Menú con cuadros, Reference en grupos y una frase de portada cierta

## Why
La tarjeta de cada desplegable es un rectángulo blanco casi vacío. El menú Reference ocupa toda la
pantalla con 18 enlaces seguidos y en ventanas bajas hay que desplazarse dentro. La portada afirma
que "every control on this site can fail a build, block a release, or sign an attestation", y no es
cierto: de 93 controles, 46 paran o retienen algo y 71 no dicen cómo se verifican.

## What Changes
- Cada tarjeta de desplegable lleva un Monet distinto a cuadro completo, con un velo abajo y letra
  clara (versión B de las maquetas, aprobada por Jordi el 2026-12-23).
- Reference se reparte en cuatro grupos con nombre y sin descripciones: Law and deadlines, Frontier
  labs, Risk and incidents, Data and reading.
- La frase de portada pasa a ser el criterio, con el recuento real calculado desde los datos. La
  entradilla de `/controls` deja de prometer una verificación para todos.

## Impact
- Specs: `site-navigation`, `painting-mats`, `home-positioning`.
- Código: `nav.ts`, `Header.astro`, `paintings.ts`, portada, `/controls`. Cinco recortes WebP nuevos,
  hechos con los cuadros que ya están en el repositorio.
- Maquetas: `D:/Documents/aige-media/mockups/menu-monet/`.
