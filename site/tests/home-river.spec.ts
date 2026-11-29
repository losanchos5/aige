// home-river.spec.ts: the home's river (ScrollThread.astro) and its painted section grounds
// (effects.css .paint-band, lib/paint.ts). The river is a high-water mark drawn by a passive scroll
// listener; the bands are build-time CSS. axe cannot see a ::before ground, so the contrast of text
// over the paint is measured here. Specs: openspec/changes/home-scroll-thread.

import { test, expect, type Page } from '@playwright/test';

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
  { width: 1900, height: 1000 },
];

/** The river is traced once fonts and the hero image are in: wait for its ribbons. */
async function river(page: Page, url = '/') {
  await page.goto(url);
  await page.waitForSelector('.scroll-thread .st-ribbon', { state: 'attached' });
}

/** The drawn fraction of the main strand: 1 - its dashoffset. */
const drawn = (page: Page) =>
  page.evaluate(() => 1 - Number(document.querySelector<SVGPathElement>('.st-main')!.style.strokeDashoffset));

async function scrollToFraction(page: Page, f: number) {
  await page.evaluate((k) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * k), f);
  await page.waitForTimeout(150); // one rAF frame for the listener
}

test.describe('the river', () => {
  test('grows as the reader goes down and stays drawn when they scroll back up', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await river(page);
    const at = async (f: number) => {
      await scrollToFraction(page, f);
      return drawn(page);
    };
    const top = await drawn(page);
    const q25 = await at(0.25);
    const q50 = await at(0.5);
    const q75 = await at(0.75);
    expect(top).toBeLessThan(q25);
    expect(q25).toBeLessThan(q50);
    expect(q50).toBeLessThan(q75);
    expect(await at(0.25)).toBe(q75); // scrolling back up retreats nothing
  });

  test('leaves the hero alone: no river node inside it, its box unchanged by the river', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await river(page);
    const box = () =>
      page.evaluate(() => {
        const r = (s: string) => {
          const b = document.querySelector(s)!.getBoundingClientRect();
          return [b.x, b.y, b.width, b.height].map((v) => Math.round(v * 10) / 10);
        };
        return { hero: r('.hero'), art: r('.hero-art') };
      });
    const before = await box();
    await scrollToFraction(page, 1); // the river draws all the way down
    await scrollToFraction(page, 0);
    expect(await box()).toEqual(before);
    expect(await page.locator('.hero .scroll-thread, .hero [class*="st-"]').count()).toBe(0);
    expect(await page.evaluate(() => document.querySelector('.scroll-thread')!.parentElement === document.body)).toBe(true);
  });

  for (const vp of VIEWPORTS) {
    test(`never touches text or controls at ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.emulateMedia({ reducedMotion: 'reduce' }); // no reveal offsets on the boxes
      await river(page);
      // The shipped outlines (strands and inlets), sampled along their length, against every text box.
      const hits = await page.evaluate(() => {
        const svg = document.querySelector('.scroll-thread')!;
        const o = svg.getBoundingClientRect();
        const ox = o.left + scrollX;
        const oy = o.top + scrollY;
        const hero = document.querySelector('.hero')!.getBoundingClientRect();
        const heroBottom = hero.bottom + scrollY;
        const boxes = [
          ...document.querySelectorAll('main :is(h1,h2,h3,h4,p,li,a,button,label,td,th,pre,code,small,figcaption,blockquote,dt,dd,span,input,select,textarea)'),
        ]
          .filter((e) => /^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim()))
          .map((e) => {
            const r = e.getBoundingClientRect();
            return { l: r.left + scrollX, r: r.right + scrollX, t: r.top + scrollY, b: r.bottom + scrollY, n: (e.textContent || e.tagName).trim().slice(0, 24) };
          })
          .filter((r) => r.r > r.l && r.b > r.t && r.t > heroBottom);
        const found = new Set<string>();
        for (const p of svg.querySelectorAll<SVGPathElement>('.st-ribbon')) {
          const len = p.getTotalLength();
          for (let s = 0; s <= len; s += 5) {
            const pt = p.getPointAtLength(s);
            const x = pt.x + ox;
            const y = pt.y + oy;
            for (const b of boxes) if (y >= b.t && y <= b.b && x >= b.l && x <= b.r) found.add(b.n);
          }
        }
        return [...found];
      });
      expect(hits).toEqual([]);
    });
  }

  test('is drawn in full from the first frame with reduced motion, with no drop, ring or glint', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await river(page);
    expect(await drawn(page)).toBe(1);
    expect(await page.locator('.st-tip, .st-glint, .st-ripple').count()).toBe(0);
  });
});

test.describe('the painted grounds', () => {
  /** Computed ::before colour and image of each painted section, in page order. */
  const bands = (page: Page) =>
    page.evaluate(() =>
      [...document.querySelectorAll('.marketing > .paint-band')].map((s) => {
        const cs = getComputedStyle(s, '::before');
        return { color: cs.backgroundColor, image: cs.backgroundImage, mask: cs.maskImage };
      }),
    );

  /** Hue of an `rgb(...)` string, in degrees. */
  const hue = (rgb: string) => {
    const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => Number(v) / 255);
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  };

  test('every section under the hero has a textured band, and neighbours differ in hue', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const list = await bands(page);
    expect(list).toHaveLength(7);
    for (const b of list) {
      expect(b.image).toContain('/textures/impasto-640.webp');
      expect(b.mask).not.toBe('none');
    }
    for (let i = 1; i < list.length; i++) {
      const d = Math.abs(hue(list[i].color) - hue(list[i - 1].color));
      expect(Math.min(d, 360 - d), `bands ${i - 1} and ${i}`).toBeGreaterThanOrEqual(5);
    }
    // The closing band keeps its own dark ground.
    expect(await page.locator('.marketing > .band.paint-band').count()).toBe(0);
  });

  test('stay painted with JavaScript off, and then the river is just an empty svg', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    const list = await bands(page);
    expect(list).toHaveLength(7);
    expect(list.every((b) => b.image.includes('impasto-640') && b.color !== 'rgba(0, 0, 0, 0)')).toBe(true);
    expect(await page.locator('.scroll-thread *').count()).toBe(0);
    await ctx.close();
  });

  for (const scheme of ['light', 'dark'] as const) {
    for (const vp of [VIEWPORTS[0], VIEWPORTS[1]]) {
      // axe cannot see a ::before ground, so measure text against the band colour behind it.
      test(`text holds its contrast over the paint (${scheme}, ${vp.width}px)`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.setViewportSize(vp);
        await page.goto('/');
        const low = await page.evaluate(() => {
          const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
          const rgb = (s: string) => {
            cx.clearRect(0, 0, 1, 1);
            cx.fillStyle = s;
            cx.fillRect(0, 0, 1, 1);
            return [...cx.getImageData(0, 0, 1, 1).data].slice(0, 3);
          };
          const lum = ([r, g, b]: number[]) => {
            const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
          };
          const bands = [...document.querySelectorAll<HTMLElement>('.marketing > .paint-band')].map((s) => ({
            t: s.offsetTop,
            b: s.offsetTop + s.offsetHeight,
            col: rgb(getComputedStyle(s, '::before').backgroundColor),
          }));
          const out: string[] = [];
          for (const e of document.querySelectorAll('main :is(h1,h2,h3,p,li,a,span,small,figcaption,td,th,dt,dd,label)')) {
            if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) continue;
            // Text on a card, panel or painting has its own ground, which axe does see.
            let own = false;
            for (let n: Element | null = e; n && n !== document.body; n = n.parentElement) {
              if (getComputedStyle(n).backgroundColor !== 'rgba(0, 0, 0, 0)' || n.querySelector(':scope > img')) own = true;
            }
            if (own) continue;
            const r = e.getBoundingClientRect();
            const y = r.top + scrollY + r.height / 2;
            const band = bands.find((x) => y >= x.t && y <= x.b);
            if (!band || r.width === 0) continue;
            const cs = getComputedStyle(e);
            const a = lum(rgb(cs.color));
            const bl = lum(band.col);
            const ratio = (Math.max(a, bl) + 0.05) / (Math.min(a, bl) + 0.05);
            if (ratio < (parseFloat(cs.fontSize) >= 24 ? 3 : 4.5)) out.push(`${ratio.toFixed(2)} ${e.textContent!.trim().slice(0, 28)}`);
          }
          return out;
        });
        expect(low).toEqual([]);
      });
    }
  }
});
