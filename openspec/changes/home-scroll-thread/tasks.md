# Tasks

## 1. Puerta visual

- [x] 1.1 Estudiar la técnica de ardia.dev y two26.studio (DOM, CSS, SVG o shaders) y resumirla sin copiar código ni trazados. Verificar: nota en `D:/Documents/aige-wt/handoffs/scroll-thread/references.md`.
- [x] 1.2 Prototipo de las tres variantes de D3 inyectado sobre la home en preview, sin tocar el código del sitio. Verificar: capturas al 0, 25, 50, 75 y 100 % de scroll a 1440 y 390, claro y oscuro, y un vídeo corto por variante en `D:/Documents/aige-wt/handoffs/scroll-thread/`.
- [x] 1.3 Jordi elige variante; registrar la decisión en `design.md`. Verificar: Open Questions vacía.

## 2. Implementación

- [x] 2.1 `ScrollThread.astro` con trazado derivado de las bandas y montaje bajo la hero. Verificar: escenarios "El trazo crece con el scroll" y "Hero intacta".
- [x] 2.2 Motor de máximo alcanzado (listener pasivo + rAF), gota, ondas, destellos y movimiento reducido (D6). Verificar: escenarios de movimiento reducido y "Mismo motor en todos los navegadores" (sin errores en consola).
- [x] 2.3 Test de no solape con texto a 390, 1440 y 1900. Verificar: escenario "Sin solape con texto".
- [x] 2.4 Tema oscuro y axe. Verificar: escenario "Modo oscuro".

- [x] 2.5 Fondo pintado (D7): textura en `site/public/textures/`, banda `::before` por sección con tono de su cuadro, bordes de pincel, re-escopado de `--muted`. Verificar: escenarios de "Fondo pintado por sección" y axe claro/oscuro.

## 3. Cierre

- [x] 3.1 `npm run build`, `npm test`, capturas visuales nuevas de la home, lhci al final; JS del componente ≤ 4 KB gzip; revisión de `code-reviewer`. Verificar: todo verde.
- [ ] 3.2 PR propio contra main; Jordi fusiona; verificar prod. Verificar: curl y capturas de prod.
