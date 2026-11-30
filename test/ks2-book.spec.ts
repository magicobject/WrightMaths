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

// The hands-on tools (public/js/ks2.mjs), on the first live mission that has each one.
const firstWith = (tool: string) => LIVE.find((id) => readFileSync(join(MISSIONS, id, 'page.html'), 'utf8').includes(`data-manip="${tool}"`));

test('place-value blocks: + adds, exchange keeps the number, and it is said in words', async ({ page }) => {
  const id = firstWith('place-value');
  test.skip(!id, 'no live mission uses it yet');
  await page.goto(`/courses/ks2/${id}.html`);
  const tool = page.locator('.manip[data-manip="place-value"]').first();
  const before = Number((await tool.locator('.manip-total').textContent())!.match(/make ([\d,]+)/)![1].replace(/,/g, ''));
  for (let i = 0; i < 10; i += 1) await tool.getByRole('button', { name: 'Add one one' }).click();
  await expect(tool.locator('.manip-total')).toContainText(`make ${(before + 10).toLocaleString('en-GB')}`);
  await tool.getByRole('button', { name: 'Exchange ten ones for one ten' }).click();
  await expect(tool.locator('.manip-say')).toContainText(`still ${(before + 10).toLocaleString('en-GB')}`);
});

test('number line: arrow keys move the marker and it reports its value', async ({ page }) => {
  const id = firstWith('number-line');
  test.skip(!id, 'no live mission uses it yet');
  await page.goto(`/courses/ks2/${id}.html`);
  const slider = page.getByRole('slider').first();
  const start = Number(await slider.getAttribute('aria-valuenow'));
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  expect(Number(await slider.getAttribute('aria-valuenow'))).toBeGreaterThan(start);
  await page.keyboard.press('Home');
  await expect(slider).toHaveAttribute('aria-valuenow', await slider.getAttribute('aria-valuemin') ?? '0');
});

test('Voice on/off: the hero switch hides every Listen button, stays off on the next page, and agrees with Reading options', async ({ page }) => {
  test.skip(LIVE.length < 2, 'needs two live missions');
  await page.goto(`/courses/ks2/${LIVE[0]}.html`);
  const voice = page.locator('.hero .voice-switch');
  await expect(voice).toHaveText('Voice: on');
  await expect(voice).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.listen').first()).toBeVisible();
  await voice.click();
  await expect(voice).toHaveText('Voice: off');
  await expect(voice).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.listen').first()).toBeHidden();
  await page.locator('details.read-tools > summary').click();
  await expect(page.getByRole('button', { name: 'Hide the Listen buttons' })).toHaveAttribute('aria-pressed', 'true');
  await page.goto(`/courses/ks2/${LIVE[1]}.html`);
  await expect(page.locator('.hero .voice-switch')).toHaveText('Voice: off');
  await page.locator('details.read-tools > summary').click();
  await page.locator('.read-reset').click();
  await expect(page.locator('.hero .voice-switch')).toHaveText('Voice: on');
  await expect(page.locator('.hero .voice-switch')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.hero .voice-switch').click();
  await expect(page.locator('.listen').first()).toBeHidden();
  expect(await axe(page)).toEqual([]);
});

test('every KS2 Listen sentence has a recording', async ({ page }) => {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'public/audio/book/manifest.json'), 'utf8')) as Record<string, string>;
  const missing: string[] = [];
  for (const id of LIVE) {
    await page.goto(`/courses/ks2/${id}.html`);
    const units = await page.evaluate(async () => (await import('/js/book-audio.mjs')).speechUnits(document) as { hash: string; text: string }[]);
    for (const u of units) if (!manifest[u.hash]) missing.push(`${id}: ${u.text}`);
  }
  expect(missing, 'run npm run book:audio -- todo, then scripts/piper-batch.py (docs/book-authoring.md)').toEqual([]);
});

test('the KS2 recordings review page is private and lists only KS2 clips', async ({ page }) => {
  const sitemap = readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8');
  expect(sitemap).not.toContain('ks2/audio-review');
  await page.goto('/courses/ks2/audio-review.html');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('#ar-count')).not.toContainText('Loading');
  const review = JSON.parse(readFileSync(join(ROOT, 'public/audio/book/review.json'), 'utf8')) as { b?: string[] }[];
  const ks2Count = review.filter((r) => r.b?.includes('ks2')).length;
  expect(ks2Count).toBeGreaterThan(0);
  await expect(page.locator('#ar-count')).toContainText(`of ${ks2Count} reviewed`);
});

test('Tinted page (reading options) tints a KS2 mission, and it still passes axe', async ({ page }) => {
  test.skip(!LIVE.length, 'no live mission yet');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(`/courses/ks2/${LIVE[0]}.html`);
  await page.evaluate(() => document.documentElement.classList.add('read-tint'));
  const bg = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await bg('main.ks2')).toBe('rgb(253, 241, 214)');
  expect(await bg('main.ks2 .q')).toBe('rgb(255, 250, 240)');
  expect(await axe(page)).toEqual([]);
});

for (const id of LIVE) {
  test(`${id}: the number pad types into the answer box, and the page passes axe with tools in use and the pad open`, async ({ page }) => {
    await page.goto(`/courses/ks2/${id}.html`);
    const q = page.locator('.q').filter({ has: page.locator('.ks2-pad-toggle') }).first();
    await q.locator('.ks2-pad-toggle').click();
    await q.locator('.ks2-key', { hasText: '7' }).click();
    await expect(q.locator('.q-form input')).toHaveValue('7');
    await q.getByRole('button', { name: 'Check' }).click();
    const plus = page.locator('.manip .manip-btn').first();
    if (await plus.count()) await plus.click();
    expect(await axe(page)).toEqual([]);
    await page.emulateMedia({ colorScheme: 'dark' });
    expect(await axe(page)).toEqual([]);
  });
}
