// home-river.spec.ts: the home's river (ScrollThread.astro) and its painted section grounds
// (effects.css .paint-band, lib/paint.ts). The river is a high-water mark drawn by a passive scroll
// listener; the bands are build-time CSS. axe cannot see a ::before ground, so the contrast of text
// over the paint is measured here. Specs: openspec/changes/home-scroll-thread.

import { test, expect, type Page } from '@playwright/test';

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 834, height: 1112 },
  { width: 1024, height: 768 },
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

// The page sets scroll-behavior: smooth, so jump instantly, then let two frames run the listener.
async function scrollToFraction(page: Page, f: number) {
  await page.evaluate(
    (k) => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * k, behavior: 'instant' }),
    f,
  );
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

/** Hero and painting boxes in document coordinates. */
const heroBoxes = (page: Page) =>
  page.evaluate(() => {
    const r = (sel: string) => {
      const b = document.querySelector(sel)!.getBoundingClientRect();
      return [b.x + scrollX, b.y + scrollY, b.width, b.height].map((v) => Math.round(v * 2) / 2);
    };
    return { hero: r('.hero'), art: r('.hero-art') };
  });

/** Names of the text and control boxes under the hero that the river's outlines, rings or drop touch. */
function riverHits(page: Page) {
  return page.evaluate(() => {
    const svg = document.querySelector('.scroll-thread')!;
    const o = svg.getBoundingClientRect();
    const ox = o.left + scrollX;
    const oy = o.top + scrollY;
    const heroBottom = document.querySelector('.hero')!.getBoundingClientRect().bottom + scrollY;
    const sel = 'h1,h2,h3,h4,p,li,a,button,label,td,th,pre,code,small,figcaption,blockquote,dt,dd,span,input,select,textarea';
    const boxes = [...document.querySelectorAll(`main :is(${sel})`)]
      .filter((e) => /^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim()))
      .map((e) => {
        const r = e.getBoundingClientRect();
        return { l: r.left + scrollX, r: r.right + scrollX, t: r.top + scrollY, b: r.bottom + scrollY, n: (e.textContent || e.tagName).trim().slice(0, 24) };
      })
      .filter((r) => r.r > r.l && r.b > r.t && r.t > heroBottom);
    const found = new Set<string>();
    const hitBox = (cx: number, cy: number, hw: number, hh: number) => {
      for (const b of boxes) if (cy + hh >= b.t && cy - hh <= b.b && cx + hw >= b.l && cx - hw <= b.r) found.add(b.n);
    };
    for (const p of svg.querySelectorAll<SVGPathElement>('.st-ribbon')) {
      const len = p.getTotalLength();
      for (let s = 0; s <= len; s += 5) {
        const pt = p.getPointAtLength(s);
        hitBox(pt.x + ox, pt.y + oy, 0, 0);
      }
    }
    // Rings at their widest (scale 1.35) and the drop where it is now.
    for (const g of svg.querySelectorAll<SVGGElement>('.st-ripple')) {
      const m = g.transform.baseVal[0].matrix;
      const e = g.querySelector('ellipse')!;
      hitBox(m.e + ox, m.f + oy, e.rx.baseVal.value * 1.35, e.ry.baseVal.value * 1.35);
    }
    const tip = svg.querySelector<SVGCircleElement>('.st-tip');
    if (tip && tip.style.display !== 'none') {
      const r = tip.r.baseVal.value * 1.35;
      hitBox(tip.cx.baseVal.value + ox, tip.cy.baseVal.value + oy, r, r);
    }
    return [...found];
  });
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

  test('leaves the hero alone: same boxes with and without the river, and it starts below the hero', async ({ browser }) => {
    const size = { width: 1440, height: 900 };
    const off = await browser.newContext({ viewport: size, javaScriptEnabled: false });
    const offPage = await off.newPage();
    await offPage.goto('/');
    const without = await heroBoxes(offPage);
    await off.close();

    const on = await browser.newContext({ viewport: size });
    const page = await on.newPage();
    await river(page);
    await scrollToFraction(page, 1); // the river draws all the way down
    await scrollToFraction(page, 0);
    expect(await heroBoxes(page)).toEqual(without);
    const gap = await page.evaluate(() => {
      const heroBottom = document.querySelector('.hero')!.getBoundingClientRect().bottom + scrollY;
      return document.querySelector<SVGGElement>('.scroll-thread g[mask]')!.getBBox().y - heroBottom;
    });
    expect(gap).toBeGreaterThanOrEqual(0);
    await on.close();
  });

  test('the page shrinks back after a resize: the svg does not pin the document height', async ({ page }) => {
    await page.setViewportSize({ width: 834, height: 1112 });
    await river(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    // After the debounced re-trace, the svg adds nothing to the document height.
    await expect
      .poll(() =>
        page.evaluate(() => {
          const svg = document.querySelector<SVGSVGElement>('.scroll-thread')!;
          const withSvg = document.documentElement.scrollHeight;
          svg.style.display = 'none';
          const without = document.documentElement.scrollHeight;
          svg.style.display = '';
          return withSvg - without;
        }),
      )
      .toBe(0);
  });

  for (const vp of VIEWPORTS) {
    for (const reduced of [true, false]) {
      test(`never touches text or controls at ${vp.width}px (${reduced ? 'reduced motion' : 'with rings and drop'})`, async ({ page }) => {
        await page.setViewportSize(vp);
        await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
        await river(page);
        const hits = new Set(await riverHits(page));
        if (!reduced) {
          // Walk the page so the reveals have settled and the drop is sampled along the way.
          for (const f of [0.2, 0.4, 0.6, 0.8]) {
            await scrollToFraction(page, f);
            for (const n of await riverHits(page)) hits.add(n);
          }
        }
        expect([...hits]).toEqual([]);
      });
    }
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
  /** Computed ::before colour of each section under the hero, and which of them carry .paint-band. */
  const bands = (page: Page) =>
    page.evaluate(() => {
      const secs = [...document.querySelectorAll<HTMLElement>('.marketing > section')].filter(
        (s) => !s.classList.contains('hero') && !s.classList.contains('band'),
      );
      return {
        unpainted: secs.filter((s) => !s.classList.contains('paint-band')).map((s) => s.className),
        colors: secs.map((s) => getComputedStyle(s, '::before').backgroundColor),
        closingPainted: document.querySelectorAll('.marketing > .band.paint-band').length,
      };
    });

  /** Hue of an `rgb(...)` string, in degrees. */
  const hue = (rgb: string) => {
    const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => Number(v) / 255);
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  };

  test('every section under the hero is painted, and neighbours differ in hue', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const { unpainted, colors, closingPainted } = await bands(page);
    expect(unpainted).toEqual([]);
    expect(colors.length).toBeGreaterThan(0);
    for (let i = 1; i < colors.length; i++) {
      const d = Math.abs(hue(colors[i]) - hue(colors[i - 1]));
      expect(Math.min(d, 360 - d), `bands ${i - 1} and ${i}`).toBeGreaterThanOrEqual(5);
    }
    // The closing band keeps its own dark ground.
    expect(closingPainted).toBe(0);
  });

  test('stay painted with JavaScript off, and then the river is just an empty svg', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    const { unpainted, colors } = await bands(page);
    expect(unpainted).toEqual([]);
    expect(colors.length).toBeGreaterThan(0);
    expect(colors.every((c) => c !== 'rgba(0, 0, 0, 0)')).toBe(true);
    expect(await page.locator('.scroll-thread *').count()).toBe(0);
    await ctx.close();
  });

  for (const scheme of ['light', 'dark'] as const) {
    for (const vp of [VIEWPORTS[0], VIEWPORTS[3]]) {
      // axe cannot see a ::before ground, so measure text against the band colour behind it, pushed 8% toward
      // the text colour as the worst case of the texture's soft-light shading.
      test(`text holds its contrast over the paint (${scheme}, ${vp.width}px)`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.setViewportSize(vp);
        await page.goto('/');
        const { low, checked } = await page.evaluate(() => {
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
          let checked = 0;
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
            const fg = rgb(cs.color);
            const ground = band.col.map((c, i) => c + 0.08 * (fg[i] - c));
            const a = lum(fg);
            const bl = lum(ground);
            const ratio = (Math.max(a, bl) + 0.05) / (Math.min(a, bl) + 0.05);
            checked++;
            if (ratio < (parseFloat(cs.fontSize) >= 24 ? 3 : 4.5)) out.push(`${ratio.toFixed(2)} ${e.textContent!.trim().slice(0, 28)}`);
          }
          return { low: out, checked };
        });
        expect(checked).toBeGreaterThan(20); // a selector that matched nothing would pass vacuously
        expect(low).toEqual([]);
      });
    }
  }
});
