// mark.ts: the geometry of the brand mark, an A cut out of the five layers of
// the stack (L1 at the apex, L5 at the feet). One source for RegisterMark, the
// header's wordmark and the Open Graph cards; public/favicon.svg carries the
// same paths (scripts/favicon-build.mjs renders the raster icons from it).

export const MARK_WIDTH = 28;
export const MARK_HEIGHT = 23.4;

/** Height of the counter's tip: above it the A is solid, below it two legs. */
const TIP = 7.6;
const BAR = 3.8;
const PITCH = 4.9;

const r = (n: number) => Math.round(n * 100) / 100;
// The left half of the A at height y: its outer edge and the counter's edge.
const outer = (y: number) => 10 - (10 * y) / MARK_HEIGHT;
const inner = (y: number) => 14 - (6.6 * (y - TIP)) / (MARK_HEIGHT - TIP);
const poly = (points: number[][]) => `M${points.map(([x, y]) => `${r(x)} ${r(y)}`).join('L')}Z`;

/** One SVG path per layer, L1 to L5. */
export const markPaths: readonly string[] = [0, 1, 2, 3, 4].map((i) => {
  const top = i * PITCH;
  const end = top + BAR;
  const w = MARK_WIDTH;
  if (end <= TIP) {
    return poly([[outer(top), top], [w - outer(top), top], [w - outer(end), end], [outer(end), end]]);
  }
  if (top < TIP) {
    return poly([
      [outer(top), top], [w - outer(top), top], [w - outer(end), end], [w - inner(end), end],
      [w / 2, TIP], [inner(end), end], [outer(end), end],
    ]);
  }
  const leg = [[outer(top), top], [inner(top), top], [inner(end), end], [outer(end), end]];
  return poly(leg) + poly(leg.map(([x, y]) => [w - x, y]));
});
