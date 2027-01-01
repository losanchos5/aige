/**
 * The painting behind a component-placed figure (styles/effects.css "Figure
 * mats"): Chart, Figure and Diagram each take the next of the four .fm-N
 * classes on the page, and the start depends on the path, so two figures in a
 * row never share a painting and two pages do not open on the same one.
 * Chapter figures (rehype-diagrams) are siblings and alternate in CSS alone.
 */
const MATS = 4;
const counts = new WeakMap<Request, number>();

export function nextFigureMat(astro: { request: Request; url: URL }): string {
  const start = [...astro.url.pathname.replace(/\/$|\.html$/g, '')].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  const n = counts.get(astro.request) ?? start;
  counts.set(astro.request, n + 1);
  return `fm-${(n % MATS) + 1}`;
}
