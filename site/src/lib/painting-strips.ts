import type { PaintingId } from '../data/paintings';

/** The order the strips of a long reference page walk: neighbours differ in hue. */
const order: PaintingId[] = [
  'ice-floes',
  'stacks-of-wheat-end-of-summer',
  'antibes-morning',
  'water-lilies',
  'charing-cross-bridge',
  'poppy-field-giverny',
  'pourville-cliff-morning',
  'magpie',
  'vernon-church-fog',
  'beach-sainte-adresse',
  'morning-seine-giverny',
  'stack-of-wheat-snow-effect',
  'pourville-misty-morning',
  'water-lily-pond',
  'seine-giverny',
  'houses-of-parliament-sunlight',
  'vetheuil-fog',
  'departure-of-the-boats-etretat',
];

/** The painting of the nth strip on a page, starting after the head's own. */
export function stripPainting(n: number, after?: PaintingId): PaintingId {
  const start = after ? order.indexOf(after) + 1 : 0;
  return order[(start + n) % order.length];
}
