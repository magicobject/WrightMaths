// The KS2 book (public from the start, Greg 30 Nov 2026). Run on its own with `npx playwright test ks2`.
// The page list is derived from the mission folders, so a mission PR never edits this file (docs/ks2-plan.md section 7).
import AxeBuilder from '@axe-core/playwright';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './support/fixtures';

const ROOT = join(__dirname, '..');
const MISSIONS = join(ROOT, 'src/book/ks2/missions');
const ALL = readdirSync(MISSIONS);
const LIVE = ALL.filter((id) => existsSync(join(MISSIONS, id, 'page.html')));
const PAGES = ['/courses/ks2/', ...LIVE.map((id) => `/courses/ks2/${id}.html`)];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

const axe = async (page: import('@playwright/test').Page) =>
  (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.help} ${v.nodes[0]?.target.join(' ')}`);

test('the KS2 hub is public: in the sitemap, linked from Courses, indexable', async ({ page }) => {
  expect(readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8')).toContain('<loc>https://wrightmaths.uk/courses/ks2/</loc>');
  await page.goto('/courses/');
  await expect(page.locator('a[href="ks2/"]')).toHaveCount(1);
  await page.goto('/courses/ks2/');
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveText(/Maths missions/);
});

test('the hub shows every mission, live or coming soon, under its year', async ({ page }) => {
  await page.goto('/courses/ks2/');
  await expect(page.locator('[data-mission]')).toHaveCount(ALL.length);
  await expect(page.locator('.ks2-card.planned .ks2-soon')).toHaveCount(ALL.length - LIVE.length);
  for (const y of [3, 4, 5, 6]) await expect(page.locator(`#year-${y}`)).toHaveText(`Year ${y}`);
});

for (const path of PAGES) {
  test(`${path}: no third-party requests and no axe violations, light, dark and at 320px`, async ({ page }) => {
    const foreign: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) foreign.push(r.url()); });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(foreign).toEqual([]);
    expect(await axe(page)).toEqual([]);
    await page.emulateMedia({ colorScheme: 'dark' });
    expect(await axe(page)).toEqual([]);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}
