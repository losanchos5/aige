// search-coverage.spec.ts: the site search reaches every page of the sitemap and
// finds a page by its name. Reads the built dist and the real Pagefind index in
// it (run `npm run build` first), like the other dist-reading specs.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const sitemap = readFileSync(join('dist', 'sitemap-0.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

test('the search index holds exactly the pages of the sitemap', () => {
  const entry = JSON.parse(readFileSync(join('dist', 'pagefind', 'pagefind-entry.json'), 'utf8'));
  const languages: { page_count: number }[] = Object.values(entry.languages);
  expect(languages.reduce((n, l) => n + l.page_count, 0), 'pages in the search index').toBe(paths.length);
});

// The page a reader means when they type its name, among the eight results the dialog shows.
const byName: [query: string, path: string][] = [
  ['AI Act deadlines', '/resources/ai-act-deadlines'],
  ['crosswalk', '/resources/crosswalk'],
  ['controls', '/controls'],
  ['obligations', '/obligations'],
  ['competency matrix', '/role/competencies'],
];

test.describe('search by page name', () => {
  for (const [query, path] of byName) {
    test(`"${query}" finds ${path}`, async ({ page }) => {
      await page.goto('/about');
      const urls = await page.evaluate(async (q) => {
        const bundle: string = '/pagefind/pagefind.js'; // built file: no types to resolve
        const pf = await import(/* @vite-ignore */ bundle);
        const found = await pf.search(q);
        const data = await Promise.all(found.results.slice(0, 8).map((r: { data(): Promise<{ url: string }> }) => r.data()));
        return data.map((d) => d.url.replace(/\.html$/, ''));
      }, query);
      expect(urls).toContain(path);
    });
  }
});

test('a search result links to the canonical URL, without .html', async ({ page }) => {
  await page.goto('/about');
  await page.locator('header.site-header [data-search-open]').click();
  await page.locator('#search-input').fill('crosswalk');
  const links = page.locator('#search-results .search-result a');
  await expect(links.first()).toBeVisible();
  const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
  expect(hrefs.filter((href) => /\.html(#|$)/.test(href))).toEqual([]);
});
