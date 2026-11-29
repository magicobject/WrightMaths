import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './support/fixtures';
import { ALEVEL_TOPICS } from './support/alevel-pages';

// A-level papers allow a calculator, so every topic page offers the scientific one. It is ONE calculator for the page,
// opened from a small round icon button above the Top button (not a wide button under every question, as on the GCSE pages).
const PAGE = '/courses/a-level/trig-graphs.html';
const fab = (page: Page) => page.getByRole('button', { name: 'Calculator', exact: true });
const panel = (page: Page) => page.getByRole('dialog', { name: 'Calculator' });
const key = (page: Page, name: string) => panel(page).getByRole('button', { name, exact: true });

/** Scroll far enough down for the Top button to show, as it only appears after a screenful or two. */
async function scrollDown(page: Page) {
  await page.evaluate(() => window.scrollTo(0, 2500));
  await expect(page.locator('.to-top')).toBeVisible();
}

test.describe('the scientific calculator on every A-level topic page', () => {
  for (const topic of ALEVEL_TOPICS) {
    test(`${topic.path} has one calculator icon, no per-question buttons, and the scientific keypad`, async ({ page }) => {
      await page.goto(topic.path);
      await expect(page.locator('.calc-fab')).toHaveCount(1);
      await expect(page.locator('.calc-toggle, .q-calc')).toHaveCount(0);
      await fab(page).click();
      await expect(key(page, 'sin, sine')).toBeVisible();
    });
  }
});

test('only the <main> element of an A-level topic page sets the calculator, so the page gets one scientific keypad', () => {
  const { readFileSync } = require('node:fs');
  const { join } = require('node:path');
  const bad: string[] = [];
  for (const topic of ALEVEL_TOPICS) {
    const src = readFileSync(join(__dirname, '..', 'src', 'pages', topic.path.replace(/^\//, '')), 'utf8') as string;
    const marks = src.match(/data-calc="[a-z]*"/g) ?? [];
    if (marks.length !== 1 || !/^<main[^>]*data-calc="scientific"/.test(src)) bad.push(`${topic.path}: ${marks.join(' ')}`);
  }
  expect(bad).toEqual([]);
});

test('the GCSE book keeps its per-question Calculator buttons and has no floating icon', async ({ page }) => {
  await page.goto('/courses/gcse/percentages.html');
  await expect(page.locator('.calc-toggle').first()).toBeVisible();
  await expect(page.locator('.calc-fab')).toHaveCount(0);
});

test('a page with no calculator setting gets no icon', async ({ page }) => {
  await page.goto('/courses/a-level/how-to-use.html');
  await expect(page.locator('.calc-fab')).toHaveCount(0);
});

test.describe('where the icon sits', () => {
  for (const width of [320, 375, 1280]) {
    test(`at ${width}px it is a 44px target stacked above Top, overlapping nothing, with no sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height: width > 700 ? 800 : 667 });
      await page.goto(PAGE);
      await scrollDown(page);
      const f = (await fab(page).boundingBox())!;
      const t = (await page.locator('.to-top').boundingBox())!;
      expect(f.width).toBeGreaterThanOrEqual(44);
      expect(f.height).toBeGreaterThanOrEqual(44);
      expect(f.y + f.height, 'icon is above Top').toBeLessThanOrEqual(t.y);
      expect(f.x + f.width, 'icon is on screen').toBeLessThanOrEqual(width);
      expect(f.y).toBeGreaterThanOrEqual(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }

  test('it is there from the top of the page, before Top has appeared', async ({ page }) => {
    await page.goto(PAGE);
    await expect(fab(page)).toBeVisible();
    await expect(page.locator('.to-top')).toBeHidden();
  });

  test('on a phone it fades while a clue is under it, so it never hides a hint', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(PAGE);
    const q = page.locator('.q').nth(3);
    await q.locator('.btn-stuck').scrollIntoViewIfNeeded();
    await q.locator('.btn-stuck').click();
    await page.evaluate(() => {
      const li = document.querySelector('.rungs li')!;
      window.scrollTo(0, li.getBoundingClientRect().top + window.scrollY - (window.innerHeight - 230));
    });
    await expect(fab(page)).toHaveClass(/top-fade/);
  });

  test('on a phone it never covers a Check button', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(PAGE);
    const q = page.locator('.q').nth(3);
    await q.locator('.btn-stuck').scrollIntoViewIfNeeded();
    await q.locator('.btn-stuck').click();
    await q.locator('.q-input').focus();
    await page.waitForTimeout(300);
    const f = (await fab(page).boundingBox())!;
    for (const check of await page.locator('.q-form .btn-check:visible').all()) {
      const c = (await check.boundingBox())!;
      const overlap = c.x < f.x + f.width && c.x + c.width > f.x && c.y < f.y + f.height && c.y + c.height > f.y;
      expect(overlap, 'the calculator icon overlaps a Check button').toBe(false);
    }
  });
});

test.describe('opening and closing', () => {
  test('keyboard: Enter opens it with focus inside, typed keys work, Escape closes and focus returns to the icon', async ({ page }) => {
    await page.goto(PAGE);
    await expect(fab(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(panel(page)).toBeHidden();
    await fab(page).focus();
    await page.keyboard.press('Enter');
    await expect(fab(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(panel(page)).toBeFocused();
    await page.keyboard.type('sin30=');
    await expect(panel(page).locator('.calc-result')).toHaveText('0.5');
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await expect(fab(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(fab(page)).toBeFocused();
  });

  test('the icon, the Close key and Escape from the icon all close it, and it does not trap focus', async ({ page }) => {
    await page.goto(PAGE);
    await fab(page).click();
    await expect(panel(page)).toBeVisible();
    await fab(page).click();
    await expect(panel(page)).toBeHidden();
    await fab(page).click();
    await key(page, 'Close calculator').click();
    await expect(panel(page)).toBeHidden();
    await expect(fab(page)).toBeFocused();
    await fab(page).click();
    await fab(page).focus();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await fab(page).click();
    await expect(panel(page)).not.toHaveAttribute('aria-modal', /.*/);
    await page.evaluate(() => (document.querySelector('.calc-dismiss') as HTMLElement).focus());
    await page.keyboard.press('Tab');
    await expect(page.locator('.calc-dismiss')).not.toBeFocused(); // Tab moves on to the next key
  });

  test('it keeps its sum while the page is open, is the same calculator for every question, and starts closed on a new visit', async ({ page }) => {
    await page.goto(PAGE);
    await fab(page).click();
    await page.keyboard.type('6*7');
    await key(page, 'Close calculator').click();
    await page.locator('.q').nth(5).scrollIntoViewIfNeeded();
    await fab(page).click();
    await expect(panel(page).locator('.calc-expr')).toHaveText('6 × 7');
    expect(await page.evaluate(() => Object.keys(window.localStorage).filter((k) => /calc/i.test(k)))).toEqual([]);
    await page.reload();
    await expect(panel(page)).toBeHidden();
    await fab(page).click();
    await expect(panel(page).locator('.calc-expr')).toHaveText('');
  });
});

test.describe('degrees and radians', () => {
  test('it starts in degrees and the DEG/RAD switch changes sin, cos and tan to radians, and says so', async ({ page }) => {
    await page.goto(PAGE);
    await fab(page).click();
    const result = panel(page).locator('.calc-result');
    await page.keyboard.type('sin30=');
    await expect(result).toHaveText('0.5');
    const unit = panel(page).getByRole('button', { name: /^DEG, angles are in degrees/ });
    await expect(unit).toHaveText('DEG');
    await unit.click();
    const radians = panel(page).getByRole('button', { name: /^RAD, angles are in radians/ });
    await expect(radians).toHaveText('RAD');
    await expect(result).toHaveText(''); // the old answer was worked out in degrees
    await key(page, 'Clear').click();
    await panel(page).focus();
    await page.keyboard.type('sin30=');
    await expect(result).toHaveText('−0.9880316241');
    await key(page, 'Clear').click();
    await panel(page).focus();
    await page.keyboard.type('cospi=');
    await expect(result).toHaveText('−1');
    await key(page, 'Clear').click();
    await key(page, 'tan⁻¹, inverse tangent').click();
    await page.keyboard.type('1)=');
    await expect(result).toHaveText('0.7853981634');
    await radians.click();
    await expect(panel(page).getByRole('button', { name: /^DEG, angles are in degrees/ })).toHaveText('DEG');
  });
});

test.describe('the open calculator is accessible', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test(`no axe violations at 320px, ${scheme}, open with a result showing; it scrolls inside itself, not the page`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await page.goto(PAGE);
      await fab(page).click();
      await page.keyboard.type('6*7=');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.help} ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      const box = (await panel(page).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(320);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(568);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      expect(await panel(page).evaluate((n) => getComputedStyle(n).overflowY)).toBe('auto');
    });
  }

  test('the icon has a visible focus ring', async ({ page }) => {
    await page.goto(PAGE);
    await fab(page).focus();
    const outline = await fab(page).evaluate((n) => `${getComputedStyle(n).outlineStyle} ${getComputedStyle(n).outlineWidth}`);
    expect(outline).toBe('solid 3px');
  });
});
