# Respuestas de controles del servidor MCP

## Why
El catálogo pasó de 93 a 192 controles el 2026-12-23. La lista sin filtros ocupa 107 KB de texto y
los clientes la cortan. Además, 132 controles no tienen respuesta al fallo en su fuente y el servidor
los presenta como `alert`, y la fecha de la lista decía "checked against their sources on 2026-09-26"
también para perfiles escritos en noviembre.

## What Changes
- Una lista de más de 60 controles escribe una línea por control. El contenido estructurado sigue completo.
- Una respuesta al fallo sin especificar no se presenta como alerta, y lleva `toBeSpecified: true`.
- La lista dice entre qué fechas se revisaron los mapeos de los controles que enseña.
- Versión 0.7.0, que también publica los filtros `family` y `actor`.

## Impact
- Spec `mcp-server`. Código en `tools/mcp-server`; una línea en `site/src/pages/mcp.astro`.
- Frente a la 0.6.2, `get_control` gana `family`, `secondaryFamilies`, `appliesTo`, `mappingsReviewed`,
  `mappings.gpaiCode` y `failureResponse.toBeSpecified`, y `list_controls` gana `families`. Ningún
  campo cambia ni desaparece. Un cliente que guarde el esquema de salida entre sesiones tiene que
  volver a pedir `tools/list`.
