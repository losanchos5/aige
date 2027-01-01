import type { PaintingId } from '../data/paintings';

/** The order the strips of a long reference page walk: neighbours differ in hue. */
const order: PaintingId[] = [
  'ice-floes',
  'antibes-morning',
  'charing-cross-bridge',
  'pourville-cliff-morning',
  'vernon-church-fog',
  'morning-seine-giverny',
  'pourville-misty-morning',
  'seine-giverny',
  'vetheuil-fog',
];

/** The painting of the nth strip on a page, starting after the head's own. */
export function stripPainting(n: number, after?: PaintingId): PaintingId {
  const start = after ? order.indexOf(after) + 1 : 0;
  return order[(start + n) % order.length];
}
