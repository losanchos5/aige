// script-url.ts: the URL of a script in public/, stamped with a hash of its
// bytes. These files keep their names between releases, so a browser or CDN that
// holds last week's copy would run it against today's markup: after the folding
// header shipped, returning readers got the new name and the old ui.js, which
// never folds it. A changed file gets a new URL; an unchanged one stays cached.
//
// Pages render from the site directory (the build cwd), like src/lib/og.ts.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const cached = new Map<string, string>();

export function scriptUrl(path: `/${string}.js`): string {
  let url = import.meta.env.PROD ? cached.get(path) : undefined;
  if (!url) {
    const bytes = readFileSync(resolve(process.cwd(), 'public', path.slice(1)));
    url = `${path}?v=${createHash('sha256').update(bytes).digest('hex').slice(0, 10)}`;
    cached.set(path, url);
  }
  return url;
}
