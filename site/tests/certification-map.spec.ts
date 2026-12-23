// certification-map.spec.ts: the credential map on /for/certifications (OpenSpec
// change certification-map). certificationProblems(), which the page build runs,
// owns the data rules, and check:links owns "every box's #cert-<id> exists";
// a11y.spec.ts sweeps axe on every built route in both themes. This spec covers
// what only a browser shows: where a box's link lands, and the phone layout.
import { test, expect } from '@playwright/test';
import { certifications, isStale } from '../src/data/certifications';

const PAGE = '/for/certifications';

test.describe('certification map', () => {
  test('a box lands on its facts row below the sticky header, marks it and links back to the map', async ({ page }) => {
    // Reduced motion turns off the site's smooth scroll, so the jump is instant.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const cert = certifications.find((c) => c.scope === 'core')!;
    await page.goto(PAGE);
    await page.locator(`a.cm-node[href="#cert-${cert.id}"]`).first().click();

    const row = page.locator(`tr[id="cert-${cert.id}"]`);
    await expect(page.locator('tr:target')).toHaveAttribute('id', `cert-${cert.id}`);
    const header = (await page.locator('.site-header').boundingBox())!;
    const viewportHeight = page.viewportSize()!.height;
    await expect
      .poll(async () => {
        const box = await row.boundingBox();
        return box !== null && box.y >= header.y + header.height && box.y < viewportHeight;
      })
      .toBe(true);
    await expect(row).toContainText(cert.name);

    const back = row.locator('a.cm-back');
    await expect(back).toBeVisible();
    await back.click();
    await expect(page).toHaveURL(/#certification-map$/);
  });

  test('at 390 px every box and facts row sits inside the viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PAGE);
    // The mat and the cards clip their overflow, so the document's scroll width
    // proves nothing: measure each box and row against the viewport instead.
    const outside = await page.evaluate(() =>
      [...document.querySelectorAll('a.cm-node, tr[id^="cert-"]')]
        .map((el) => ({ id: el.getAttribute('href') ?? el.id, r: el.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 0 && (r.left < -0.5 || r.right > window.innerWidth + 0.5))
        .map(({ id }) => id),
    );
    expect(outside).toEqual([]);
  });

  test('a status the issuer page did not confirm is not shown as a fact', async ({ page }) => {
    const unconfirmed = certifications.filter((c) => c.unverified.includes('status'));
    expect(unconfirmed.length).toBeGreaterThan(0);
    await page.goto(PAGE);
    for (const c of unconfirmed) {
      await expect(page.locator(`tr[id="cert-${c.id}"] td`).nth(1)).toContainText('Not confirmed');
      const box = page.locator(`a.cm-node[href="#cert-${c.id}"]`).first();
      await expect(box.locator('.cm-tag--unv', { hasText: 'UNVERIFIED' })).toHaveCount(1);
      await expect(box.locator('.cm-tag:not(.cm-tag--unv):not(.cm-tag--gov)')).toHaveCount(0);
    }
  });
});

test('isStale flips after twelve months, to the day', () => {
  const today = new Date('2026-12-23T12:00:00Z');
  expect(isStale({ asOf: '2025-12-23' }, today)).toBe(false);
  expect(isStale({ asOf: '2025-12-22' }, today)).toBe(true);
});
