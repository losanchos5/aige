/**
 * A decorative miniature of an archify diagram for the /figures gallery: the
 * boxes and the edges of the generated SVG, with each line of text drawn as a
 * bar, so no label shows at an unreadable size and a page of forty of them
 * stays light. Links, ids, names and the script hooks are dropped; the card's
 * heading link stays the only focus stop. Styled by figures-gallery.css.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const GENERATED_DIR = resolve(process.cwd(), 'src/generated/diagrams');
// Roughly half the 13-unit text size: the mean advance of one character.
const CHAR = 6.4;

const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const round = (v: string | undefined) => Math.round(Number(v ?? 0));

export function diagramThumbSvg(id: string): string {
  const path = resolve(GENERATED_DIR, `${id}.svg`);
  if (!existsSync(path)) return '';
  const svg = readFileSync(path, 'utf8').replace(/<defs>[\s\S]*?<\/defs>/g, '');
  const viewBox = attr(svg.match(/<svg\b[^>]*>/)![0], 'viewBox');
  const edges: string[] = [];
  const boxes: string[] = [];
  const bars: string[] = [];
  for (const m of svg.matchAll(/<(rect|path|line|text|g)\b([^>]*)>([^<]*)/g)) {
    const [tag, name, , text] = m;
    const cls = (attr(tag, 'class') ?? '').split(' ');
    if (name === 'path' && cls[0] === 'e') {
      edges.push(attr(tag, 'd') ?? '');
    } else if (name === 'rect' && (cls[0] === 'n' || cls[0] === 'gf')) {
      // The emphasis class sits on the node's group, just before its box.
      const em = /<g\b[^>]*\sclass="[^"]*\bem\b[^"]*"[^>]*>$/.test(svg.slice(0, m.index));
      boxes.push(
        `<rect class="${cls[0] === 'gf' ? 'dt-g' : em ? 'dt-n dt-em' : 'dt-n'}" x="${round(attr(tag, 'x'))}" y="${round(attr(tag, 'y'))}" width="${round(attr(tag, 'width'))}" height="${round(attr(tag, 'height'))}" rx="6"/>`,
      );
    } else if (name === 'text' && cls[0] === 't1') {
      bars.push(`M${round(attr(tag, 'x'))} ${round(attr(tag, 'y')) - 5}h${Math.round(text.length * CHAR)}`);
    }
  }
  return (
    `<svg class="dt" viewBox="${viewBox}" aria-hidden="true" focusable="false">` +
    boxes.filter((b) => b.includes('dt-g')).join('') +
    `<path class="dt-e" d="${edges.join('')}"/>` +
    boxes.filter((b) => !b.includes('dt-g')).join('') +
    `<path class="dt-t" d="${bars.join('')}"/></svg>`
  );
}
