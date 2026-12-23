// nav.spec.ts: the navigation data model (data/nav.ts) and its rendered surfaces
//: every internal href resolves, descriptions stay short, the Body of Knowledge
// is grouped by part, the footer sitemap covers every public route (a
// collection's detail pages through their index), and axe finds nothing
// serious/critical with a desktop panel open (1440) or the drawer open (390),
// in light and dark. Also the menu cards: Reference in four named groups that
// fit 1280x720, no card image before a panel opens, and the card text's
// contrast over its painting, measured from pixels.
import { createRequire } from 'node:module';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { nav, feeds, allHrefs } from '../src/data/nav';
import { chapterParts, chaptersOrdered } from '../src/data/chapters';
import { bookParts } from '../src/data/parts';
import { TRANSLATED_LOCALES } from '../src/i18n/locales';
import { NOT_IN_SITEMAP } from '../src/lib/sitemap-policy';
import { profiles as controlProfiles, profilePath } from '../src/data/controls';

// sharp through a plain require (see hero-art.spec.ts: ESM import throws under Playwright).
const sharp = createRequire(import.meta.url)('sharp') as typeof import('sharp');

const DIST = 'dist';

// Collections whose detail pages are linked from their index page rather than
// from the footer (the footer links the index). Add a prefix here when a new
// collection of generated detail pages lands.
const DETAIL_COLLECTIONS: { prefix: string; index: string }[] = [
  { prefix: '/cases/', index: '/cases' },
  { prefix: '/obligations/', index: '/obligations' },
  { prefix: '/patterns/', index: '/patterns' },
  { prefix: '/figures/', index: '/figures' },
  // One page per glossary term; the glossary chapter links every one of them.
  { prefix: '/glossary/', index: '/bok/glossary' },
  { prefix: '/toolkit/', index: '/toolkit' },
  // Framework comparisons (/resources/crosswalk/<a>-vs-<b>); the crosswalk links each one.
  { prefix: '/resources/crosswalk/', index: '/resources/crosswalk' },
  // Block orp-shell: the control profiles hang off /controls, the research
  // notes off /research; each index links every detail page from <main>. A
  // specified control's page (/controls/<profile>/<id>) hangs off its profile
  // page, one collection per profile of the registry; they come first, since
  // the first matching prefix wins.
  ...controlProfiles.map((profile) => ({ prefix: `${profilePath(profile)}/`, index: profilePath(profile) })),
  { prefix: '/controls/', index: '/controls' },
  { prefix: '/research/', index: '/research' },
  // Translations (openspec/changes/i18n-site-rendering): a language's chapters
  // hang off its book index, every other page of the language off its landing
  // /<lang>, which the footer links. A collection only counts when its index is
  // built: /es/thesis (the hand translation) stays linked from the footer when
  // there is no /es landing.
  ...TRANSLATED_LOCALES.flatMap((lang) => [
    { prefix: `/${lang}/bok/`, index: `/${lang}/bok` },
    { prefix: `/${lang}/`, index: `/${lang}` },
  ]),
];

// Built pages the host answers with a redirect (public/_redirects, copied to
// dist): not destinations, so the footer must not link them. Today that is
// /resources/glossary, kept built for local previews and 301'd to /bok/glossary.
function redirectedRoutes(): Set<string> {
  const text = readFileSync(join(DIST, '_redirects'), 'utf8');
  const out = new Set<string>();
  for (const line of text.split(/\r?\n/)) {
    const [from, , status] = line.trim().split(/\s+/);
    if (from?.startsWith('/') && /^30[178]$/.test(status ?? '')) out.add(from);
  }
  return out;
}

function htmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...htmlFiles(full));
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

function toRoute(file: string): string {
  let route = file.replace(/\\/g, '/').replace(new RegExp(`^${DIST}/`), '/');
  route = route.replace(/\.html$/, '');
  if (route.endsWith('/index')) route = route.slice(0, -'/index'.length);
  return route === '' ? '/' : route;
}

test('every internal href in the model is unique', () => {
  const hrefs = allHrefs();
  expect(new Set(hrefs).size).toBe(hrefs.length);
});

test('every internal href resolves with 200', async ({ request }) => {
  for (const href of allHrefs()) {
    const res = await request.get(href);
    expect(res.status(), `${href} should respond 200`).toBe(200);
  }
});

test('group descriptions are one short line (<= 90 chars)', () => {
  for (const group of nav) {
    expect(group.description.length, `group ${group.id}`).toBeLessThanOrEqual(90);
    for (const item of group.items) {
      if (item.num) continue; // chapters render as number + short title only
      expect(item.description, `${group.id} · ${item.label} needs a description`).toBeTruthy();
      expect(item.description!.length, `${group.id} · ${item.label}`).toBeLessThanOrEqual(90);
    }
  }
});

test('"Body of Knowledge" appears in no description, only as the bok label', () => {
  for (const group of nav) {
    expect(group.id === 'bok' || !group.description.includes('Body of Knowledge')).toBe(true);
    for (const item of group.items) {
      expect(item.description?.includes('Body of Knowledge') ?? false).toBe(false);
    }
  }
});

test('the footer sitemap links every model href and every public route', async ({ page }) => {
  await page.goto('/');
  const sitemap = page.locator('nav[aria-label="Site map"]');
  await expect(sitemap).toBeVisible();

  for (const href of [...allHrefs(), ...feeds.map((f) => f.href)]) {
    await expect(
      sitemap.locator(`a[href="${href}"]`).first(),
      `footer should link ${href}`,
    ).toHaveCount(1);
  }

  const redirected = redirectedRoutes();
  // Built pages that declare another page as canonical (src/lib/sitemap-policy.ts,
  // e.g. /resources/reading-list, a filtered view of /bok/reading-list): the
  // sitewide footer links their canonical instead, never them.
  const nonCanonical = new Set(NOT_IN_SITEMAP.map((entry) => entry.path));
  const routes = htmlFiles(DIST)
    .map(toRoute)
    .filter(
      (route) =>
        !route.startsWith('/og/') &&
        !route.startsWith('/diagrams/') &&
        route !== '/404' &&
        !redirected.has(route) &&
        !nonCanonical.has(route),
    );
  for (const route of [...redirected, ...nonCanonical]) {
    await expect(
      sitemap.locator(`a[href="${route}"]`),
      `footer must not link the redirected or non-canonical route ${route}`,
    ).toHaveCount(0);
  }

  const built = new Set(routes);
  const detailOf = (route: string) =>
    DETAIL_COLLECTIONS.find(
      (c) => route.startsWith(c.prefix) && route !== c.index && built.has(c.index),
    );

  for (const route of routes.filter((r) => !detailOf(r))) {
    await expect(
      sitemap.locator(`a[href="${route}"]`).first(),
      `footer should link the built route ${route}`,
    ).toHaveCount(1);
  }

  // Detail pages: their collection index is in the footer (checked above) and
  // links each of them.
  for (const collection of DETAIL_COLLECTIONS) {
    const details = routes.filter((r) => detailOf(r) === collection);
    if (details.length === 0) continue;
    await page.goto(collection.index);
    for (const route of details) {
      await expect(
        page.locator(`main a[href="${route}"]`).first(),
        `${collection.index} should link its detail page ${route}`,
      ).toHaveCount(1);
    }
  }
});

test('the Body of Knowledge group lists every chapter once, grouped by part in order', () => {
  const bok = nav.find((g) => g.id === 'bok')!;
  expect(bok.sections, 'bok has part sections').toBeTruthy();
  const sections = bok.sections!;
  expect(sections.map((s) => s.id)).toEqual(chapterParts.map((p) => p.id));
  expect(sections.map((s) => s.label)).toEqual(chapterParts.map((p) => p.title));

  const inSections = sections.flatMap((s) => s.items.map((i) => i.href));
  expect(new Set(inSections).size).toBe(inSections.length);
  expect([...inSections].sort()).toEqual(
    chaptersOrdered.map((c) => `/bok/${c.slug}`).sort(),
  );
  expect(bok.items.map((i) => i.href)).toEqual(chaptersOrdered.map((c) => `/bok/${c.slug}`));

  // The count in the description is computed, not typed.
  expect(bok.description).toContain(`${chaptersOrdered.length} chapters`);
  for (const section of sections) {
    expect(section.range).toMatch(/^\d{2}(–\d{2})?(, \d{2}(–\d{2})?)*$/);
  }
});

test('Practice, Reference and About carry the new destinations', () => {
  const hrefsOf = (id: string) => nav.find((g) => g.id === id)!.items.map((i) => i.href);
  expect(hrefsOf('practice')).toEqual(
    expect.arrayContaining(['/patterns', '/controls', '/toolkit', '/agents']),
  );
  expect(hrefsOf('for-you')).toContain('/frontier');
  expect(hrefsOf('reference')).toEqual(
    expect.arrayContaining([
      '/obligations',
      '/resources/harms',
      '/cases',
      '/resources/contracts',
      '/resources/templates',
      '/figures',
      '/resources/data',
      '/bok/glossary',
      '/research',
    ]),
  );
  // The incident cases keep their /cases URL under the label "Incidents".
  const reference = nav.find((g) => g.id === 'reference')!;
  expect(reference.items.find((i) => i.href === '/cases')?.label).toBe('Incidents');
  // The chapter is the glossary's home; the old A-Z page only redirects to it.
  expect(hrefsOf('reference')).not.toContain('/resources/glossary');
  expect(hrefsOf('about')).toEqual(
    expect.arrayContaining(['/about/changelog', '/about/contributors', '/about/methodology', '/contribute']),
  );
});

test('the footer groups the chapters under one named list per part', async ({ page }) => {
  await page.goto('/');
  const sitemap = page.locator('nav[aria-label="Site map"]');
  // Each part's list is named by its caption: the part title and its range.
  for (const part of bookParts) {
    const name = `${part.title} ${part.range}`;
    const list = sitemap.getByRole('list', { name, exact: true });
    await expect(list, `footer list for ${name}`).toHaveCount(1);
  }
  await expect(sitemap.locator('.fchap a')).toHaveCount(chaptersOrdered.length);
});

test('the desktop Body of Knowledge panel shows one named list per part', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.locator('header.site-header').getByRole('button', { name: 'Body of Knowledge' }).click();
  const menu = page.locator('#nav-menu-bok');
  await expect(menu).toBeVisible();
  for (const part of bookParts) {
    const name = `${part.title} ${part.range}`;
    await expect(menu.getByRole('list', { name, exact: true }), name).toBeVisible();
  }
  await expect(menu.locator('.nav-menu-chapters a')).toHaveCount(chaptersOrdered.length);
});

const schemes = ['light', 'dark'] as const;

for (const scheme of schemes) {
  test(`axe is clean with the Body of Knowledge panel open at 1440 (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.locator('header.site-header').getByRole('button', { name: 'Body of Knowledge' }).click();
    await expect(page.locator('#nav-menu-bok')).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    const detail = serious
      .map((v) => `${v.id} [${v.impact}] ${v.help}: ${v.nodes.length} node(s)`)
      .join('\n');
    expect(serious, `panel open ${scheme}:\n${detail}`).toEqual([]);
  });

  test(`axe is clean with the drawer open at 390 (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    await page.locator('.burger').click();
    await expect(page.locator('#nav-drawer')).toHaveJSProperty('open', true);

    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    const detail = serious
      .map((v) => `${v.id} [${v.impact}] ${v.help}: ${v.nodes.length} node(s)`)
      .join('\n');
    expect(serious, `drawer open ${scheme}:\n${detail}`).toEqual([]);
  });
}

const referenceGroup = () => nav.find((g) => g.id === 'reference')!;

test('every Reference panel link is in exactly one named group', () => {
  const reference = referenceGroup();
  const sections = reference.sections ?? [];
  expect(sections.map((s) => s.label)).toEqual([
    'Law and deadlines',
    'Frontier labs',
    'Risk and incidents',
    'Data and reading',
  ]);
  const placed = sections.flatMap((s) => s.items.map((i) => i.href));
  for (const item of reference.items.filter((i) => i.placement !== 'footer')) {
    const times = placed.filter((href) => href === item.href).length;
    expect(times, `${item.label} (${item.href}) must be in exactly one Reference group`).toBe(1);
  }
  // Nothing in a group that the panel does not list (a footer-only link stays out).
  const panel = reference.items.filter((i) => i.placement !== 'footer').map((i) => i.href);
  expect([...placed].sort()).toEqual([...panel].sort());
});

test('the desktop Reference panel fits 1280x720 with every group and link, no inner scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await page.locator('header.site-header').getByRole('button', { name: 'Reference' }).click();
  const menu = page.locator('#nav-menu-reference');
  await expect(menu).toBeVisible();
  const reference = referenceGroup();
  for (const section of reference.sections!) {
    await expect(menu.getByRole('list', { name: section.label, exact: true }), section.label).toBeVisible();
    await expect(menu.locator('.nav-part-title', { hasText: section.label })).toBeVisible();
  }
  await expect(menu.locator('.nav-menu-chapters a')).toHaveCount(
    reference.items.filter((i) => i.placement !== 'footer').length,
  );
  // No descriptions in the desktop panel.
  await expect(menu.locator('.nav-menu-list')).toHaveCount(0);
  const fit = await menu.evaluate((el) => ({
    scroll: el.scrollHeight,
    client: el.clientHeight,
    bottom: el.getBoundingClientRect().bottom,
  }));
  expect(fit.scroll, 'the panel scrolls inside itself').toBeLessThanOrEqual(fit.client);
  expect(fit.bottom).toBeLessThanOrEqual(720);
});

const MENU_IMAGE = /-crop-menu-\d+\.webp$/;
const MENU_GROUPS = ['bok', 'practice', 'for-you', 'reference', 'about'] as const;

test('no menu card image is requested until its panel opens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const requested: string[] = [];
  page.on('request', (req) => {
    if (MENU_IMAGE.test(new URL(req.url()).pathname)) requested.push(req.url());
  });
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(500);
  expect(requested, 'a hidden panel must not load its picture').toEqual([]);
  await page.locator('header.site-header').getByRole('button', { name: 'Reference' }).click();
  await expect.poll(() => requested.length).toBeGreaterThan(0);
  // Only the open card's painting, not the other four.
  expect(new Set(requested.map((u) => new URL(u).pathname.replace(/-\d+\.webp$/, ''))).size).toBe(1);
});

// Contrast of the card text over its painting, in both themes: the glyphs are
// made transparent, the viewport is captured once the picture is decoded and
// every pixel under the title and the description is checked against the ink
// the text is drawn in (hero-art.spec.ts uses the same method).
const channel = (v: number) => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const luminance = (r: number, g: number, b: number) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

for (const scheme of schemes) {
  test(`the text of the five menu cards holds 4.5:1 over its painting (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    for (const id of MENU_GROUPS) {
      const trigger = page.locator(`[data-nav-group="${id}"] [data-nav-trigger]`);
      await trigger.click();
      const card = page.locator(`#nav-menu-${id} .nav-card`);
      await expect(card).toBeVisible();
      const img = card.locator('img.nav-card-img');
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      await img.evaluate((el: HTMLImageElement) => el.decode());
      // Full bleed: the picture fills the card, no paper showing round it.
      const [cardBox, imgBox] = [await card.boundingBox(), await img.boundingBox()];
      expect(imgBox!.width, `${id} picture fills the card`).toBeGreaterThanOrEqual(cardBox!.width - 1);
      expect(imgBox!.height, `${id} picture fills the card`).toBeGreaterThanOrEqual(cardBox!.height - 1);
      const targets = await card.evaluate((el) => {
        const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
        return ['.nav-lead', '.nav-lead-d'].map((sel) => {
          const text = el.querySelector(sel)!;
          cx.clearRect(0, 0, 1, 1);
          cx.fillStyle = getComputedStyle(text).color;
          cx.fillRect(0, 0, 1, 1);
          const [r, g, b] = cx.getImageData(0, 0, 1, 1).data;
          const range = document.createRange();
          range.selectNodeContents(text);
          return { sel, ink: [r, g, b], boxes: [...range.getClientRects()].map((q) => ({ x: q.left, y: q.top, w: q.width, h: q.height })) };
        });
      });
      await card.evaluate((el) => {
        for (const text of el.querySelectorAll<HTMLElement>('.nav-lead, .nav-lead-d')) {
          text.style.setProperty('color', 'transparent', 'important');
          text.style.setProperty('transition', 'none', 'important');
        }
      });
      const { data, info } = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      for (const t of targets) {
        expect(t.boxes.length, `${id} ${t.sel} on screen`).toBeGreaterThan(0);
        const li = luminance(t.ink[0], t.ink[1], t.ink[2]);
        let worst = Infinity;
        for (const b of t.boxes) {
          for (let y = Math.max(0, Math.floor(b.y)); y < Math.min(info.height, Math.ceil(b.y + b.h)); y++) {
            for (let x = Math.max(0, Math.floor(b.x)); x < Math.min(info.width, Math.ceil(b.x + b.w)); x++) {
              const i = (y * info.width + x) * info.channels;
              const lb = luminance(data[i], data[i + 1], data[i + 2]);
              worst = Math.min(worst, (Math.max(lb, li) + 0.05) / (Math.min(lb, li) + 0.05));
            }
          }
        }
        expect(worst, `${id} ${t.sel} (${scheme}) worst pixel`).toBeGreaterThanOrEqual(4.5);
      }
      // Restore the text for the next card (a reload is cheaper than tracking styles).
      await page.reload();
    }
  });
}
