/**
 * The two paintings of a reading page (layouts/Doc.astro): the strip over the
 * title and the portrait under the rail. A chapter takes them from its part of
 * the book, any other page from its section of the site, so neighbouring pages
 * read as one set and nobody has to pick a painting per page. The portrait uses
 * the 2:3 "menu" crops, and is never the painting of the strip.
 */
import type { PaintingId } from '../data/paintings';
import type { ChapterPart } from '../data/chapters';

export interface DocArt {
  strip: PaintingId;
  /** A painting with a `menu` crop. */
  rail: PaintingId;
}

const byPart: Record<ChapterPart, DocArt> = {
  discipline: { strip: 'seine-giverny', rail: 'morning-seine-giverny' },
  reference: { strip: 'ice-floes', rail: 'vernon-church-fog' },
  foundations: { strip: 'charing-cross-bridge', rail: 'antibes-morning' },
  lifecycle: { strip: 'pourville-cliff-morning', rail: 'pourville-misty-morning' },
  law: { strip: 'vetheuil-fog', rail: 'seine-giverny' },
};

/** First path segment after an optional language. */
const bySection: Record<string, DocArt> = {
  patterns: { strip: 'antibes-morning', rail: 'pourville-misty-morning' },
  about: { strip: 'pourville-misty-morning', rail: 'antibes-morning' },
  privacy: { strip: 'pourville-misty-morning', rail: 'antibes-morning' },
  thesis: { strip: 'morning-seine-giverny', rail: 'vernon-church-fog' },
  research: { strip: 'vernon-church-fog', rail: 'morning-seine-giverny' },
  controls: { strip: 'ice-floes', rail: 'morning-seine-giverny' },
};

const fallback: DocArt = { strip: 'charing-cross-bridge', rail: 'seine-giverny' };

export function docArt(pathname: string, part?: ChapterPart): DocArt {
  if (part) return byPart[part];
  const section = pathname
    .replace(/\.html$/, '')
    .split('/')
    .filter((s) => s && !/^(es|fr|de|pt)$/.test(s))[0];
  return bySection[section] ?? fallback;
}
