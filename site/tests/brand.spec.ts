import { expect, test } from '@playwright/test';

// The folding wordmark (Header.astro, initBrand in ui.js): at the top the bar
// reads the site's name; once the h1 is under it, AIGE and the h1's text.
const CHAPTER = '/bok/the-stack';

for (const width of [1280, 1000, 700, 390]) {
  test(`the name folds to AIGE and back at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 800 });
    await page.goto(CHAPTER);
    const header = page.locator('header.site-header');
    const title = header.locator('[data-page-title]');
    await expect(title).toBeHidden();

    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(title).toBeVisible();
    const h1 = (await page.locator('main h1').first().textContent())!.trim();
    await expect(title.locator('span')).toHaveAttribute('data-text', h1);

    // The capitals close up in order on one line, and the title clears them.
    const m = await header.evaluate((el) => {
      const box = (s: string) => el.querySelector(s)!.getBoundingClientRect();
      const [a, g, e] = ['.wm-a svg', '.wm-g .wm-cap', '.wm-e .wm-cap'].map(box);
      const t = box('[data-page-title] > span');
      return {
        gap: e.left - g.right,
        ig: g.left - a.right,
        rise: e.top - g.top,
        clear: t.left >= e.right || t.top >= a.bottom,
        fits: t.right <= box('.right').left,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    expect(Math.abs(m.gap)).toBeLessThan(0.5);
    expect(m.ig).toBeGreaterThan(0);
    expect(m.ig).toBeLessThan(10);
    expect(Math.abs(m.rise)).toBeLessThan(0.5);
    expect(m.clear).toBe(true);
    expect(m.fits).toBe(true);
    expect(m.overflow).toBeLessThanOrEqual(0);

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(title).toBeHidden();
  });
}

test('the home keeps the full name when scrolled', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 2000));
  const header = page.locator('header.site-header');
  await expect(header).toHaveClass(/is-scrolled/);
  await expect(header).not.toHaveClass(/is-titled/);
});

// A reader who visited before the header changed holds an old /ui.js. The page
// asks for the copy its markup was built with, so the name still folds.
test('a stale cached ui.js does not break the fold', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route(
    (url) => /^\/(ui|nav)\.js$/.test(url.pathname) && url.search === '',
    (route) => route.fulfill({ contentType: 'text/javascript', body: '/* stale */' }),
  );
  await page.goto(CHAPTER);
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(page.locator('header.site-header')).toHaveClass(/is-titled/);
});
