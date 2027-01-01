// updates.spec.ts: the dated list of site updates (data/updates.ts) and the
// places that read it: the strip under the home hero, /about/updates, the feed
// and the footer date.
import { test, expect } from '@playwright/test';
import { updateProblems, updates, type Update } from '../src/data/updates';

test('the list holds, and its checks catch a bad entry', () => {
  expect(updateProblems()).toEqual([]);
  const ok: Update = { ...updates[0], id: 'x' };
  expect(updateProblems([{ ...ok, date: '2026-02-30' }]).join()).toContain('real YYYY-MM-DD');
  expect(updateProblems([{ ...ok, date: '2999-01-01' }]).join()).toContain('in the future');
  expect(updateProblems([{ ...ok, date: '2026-01-01' }, { ...ok, id: 'y', date: '2026-01-02' }]).join()).toContain(
    'newer than the entry above',
  );
});

test('the home shows the three newest updates right under the hero', async ({ page }) => {
  await page.goto('/');
  const strip = page.locator('.hero + [data-latest-updates]');
  await expect(strip.locator('li')).toHaveCount(3);
  for (const [i, u] of updates.slice(0, 3).entries()) {
    const row = strip.locator('li').nth(i);
    await expect(row.locator('time')).toHaveAttribute('datetime', u.date);
    await expect(row.locator('a')).toHaveAttribute('href', u.href);
  }
  await expect(strip.locator('a[href="/about/updates"]')).toHaveCount(1);
});

test('/about/updates lists every entry, and each link opens a page', async ({ page, request }) => {
  await page.goto('/about/updates');
  await expect(page.locator('.up-item')).toHaveCount(updates.length);
  for (const href of new Set(updates.map((u) => u.href))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test('the feed carries every update under its own guid', async ({ request }) => {
  const xml = await (await request.get('/rss.xml')).text();
  for (const u of updates) expect(xml).toContain(`/about/updates#${u.id}</guid>`);
});

test('the footer dates the site, no earlier than the newest update', async ({ page }) => {
  for (const path of ['/', '/bok/the-stack', '/es/thesis']) {
    await page.goto(path);
    const date = await page.locator('.site-footer [data-site-updated] time').getAttribute('datetime');
    expect(date! >= updates[0].date, `${path}: ${date}`).toBe(true);
  }
});
