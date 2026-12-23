// search-coverage.spec.ts: the site search reaches every page of the sitemap and
// finds a page by its name. Reads the built dist and the real Pagefind index in
// it (run `npm run build` first), like the other dist-reading specs.
import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sitemap = readFileSync(join('dist', 'sitemap-0.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

test('every sitemap page carries a body the search index takes', () => {
  expect(paths.length).toBeGreaterThan(100);
  const outside: string[] = [];
  for (const path of paths) {
    const file = path === '/' ? 'index.html' : `${path.replace(/\/$/, '')}.html`;
    const html = readFileSync(join('dist', existsSync(join('dist', file)) ? file : join(path, 'index.html')), 'utf8');
    if (!html.includes('data-pagefind-body')) outside.push(path);
  }
  expect(outside, 'pages the search index skips').toEqual([]);
});

// The page a reader means when they type its name.
const byName: [query: string, path: string][] = [
  ['AI Act deadlines', '/resources/ai-act-deadlines'],
  ['crosswalk', '/resources/crosswalk'],
  ['controls', '/controls'],
  ['obligations', '/obligations'],
  ['competency matrix', '/role/competencies'],
];

test.describe('search by page name', () => {
  for (const [query, path] of byName) {
    test(`"${query}" returns ${path} among the first three`, async ({ page }) => {
      await page.goto('/about');
      const urls = await page.evaluate(async (q) => {
        const bundle: string = '/pagefind/pagefind.js'; // built file: no types to resolve
        const pf = await import(/* @vite-ignore */ bundle);
        const found = await pf.search(q);
        const data = await Promise.all(found.results.slice(0, 3).map((r: { data(): Promise<{ url: string }> }) => r.data()));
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
