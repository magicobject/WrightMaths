// Layout regressions from Greg's report on the live y5-place-value page (3 Dec 2026): Reading options sat off to the
// left of the content, the place value chart was squashed, and the number line labels ran into each other.
// The page lists are derived from the mission sources, so every chart and number line is checked, now and later.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './support/fixtures';
import { chromeOffsetsFromContent } from './support/layout';

const MISSIONS = join(__dirname, '..', 'src/book/ks2/missions');
const LIVE = readdirSync(MISSIONS).filter((id) => existsSync(join(MISSIONS, id, 'page.html')));
const sourceOf = (id: string) => readFileSync(join(MISSIONS, id, 'page.html'), 'utf8');
const WITH_CHART = LIVE.filter((id) => sourceOf(id).includes('class="ks2-pv-table"'));
const WITH_NUMBER_LINE = LIVE.filter((id) => sourceOf(id).includes('data-manip="number-line"'));
const PHONE = 320;
const DESKTOP = 1280;
// The smallest a number line label may be drawn on screen.
const MIN_LABEL_PX = 16;

test('the place value chart and number line lists are not empty', () => {
  expect(WITH_CHART).toContain('y5-place-value');
  expect(WITH_NUMBER_LINE).toContain('y5-place-value');
});

for (const id of WITH_CHART) {
  test(`${id}: every chart cell is at least as wide as its longest word, at ${PHONE}px and ${DESKTOP}px`, async ({ page }) => {
    for (const width of [PHONE, DESKTOP]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/courses/ks2/${id}.html`);
      const squashed = await page.locator('table.ks2-pv-table').evaluateAll((tables) => tables.flatMap((table) => {
        const caption = table.querySelector('caption')?.textContent ?? '';
        return [...table.querySelectorAll('th, td')].flatMap((cell) => {
          const style = getComputedStyle(cell);
          const room = cell.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          const probe = document.createElement('span');
          probe.style.whiteSpace = 'nowrap';
          // A hyphenated word may break after its hyphen ("Square-" / "based"), so each part counts as a word.
          const words = (cell.textContent ?? '').trim().split(/\s+|(?<=-)/).filter(Boolean);
          const tooWide = words.flatMap((word) => {
            probe.textContent = word;
            cell.append(probe);
            const needed = probe.getBoundingClientRect().width;
            probe.remove();
            return needed > room + 0.5 ? [`"${word}" needs ${Math.ceil(needed)}px, has ${Math.floor(room)}px`] : [];
          });
          const clipped = cell.scrollWidth > cell.clientWidth ? ['content spills out of the cell'] : [];
          return [...tooWide, ...clipped].map((problem) => `${caption}: ${problem}`);
        });
      }));
      expect(squashed, `${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px: the page never scrolls sideways`).toBeLessThanOrEqual(width);
    }
  });
}

test(`a chart too wide for a ${PHONE}px phone scrolls sideways inside its own box, which a keyboard can reach`, async ({ page }) => {
  await page.setViewportSize({ width: PHONE, height: 900 });
  await page.goto('/courses/ks2/y5-place-value.html');
  const box = page.locator('.qtable-wide').filter({ has: page.locator('caption', { hasText: 'The number 845,263 in a place value chart' }) });
  await expect(box).toHaveAttribute('role', 'region');
  await expect(box).toHaveAttribute('tabindex', '0');
  await expect(box).toHaveAttribute('aria-label', /^The number 845,263 in a place value chart/);
  const { scrollWidth, clientWidth } = await box.evaluate((el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }));
  expect(scrollWidth).toBeGreaterThan(clientWidth);
});

for (const id of WITH_NUMBER_LINE) {
  test(`${id}: number line labels never overlap and are at least ${MIN_LABEL_PX}px, at ${PHONE}px and ${DESKTOP}px`, async ({ page }) => {
    for (const width of [PHONE, DESKTOP]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/courses/ks2/${id}.html`);
      const problems = await page.locator('.manip[data-manip="number-line"] svg.nl-svg').evaluateAll((pictures, minLabelPx) => pictures.flatMap((picture, lineIndex) => {
        const svg = picture as SVGSVGElement;
        const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        const pictureBox = svg.getBoundingClientRect();
        const labels = [...svg.querySelectorAll('.nl-label')];
        const boxes = labels.map((label) => label.getBoundingClientRect());
        const found: string[] = [];
        boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b, offset) => {
          const overlaps = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
          if (overlaps) found.push(`line ${lineIndex + 1}: "${labels[i].textContent}" overlaps "${labels[i + 1 + offset].textContent}"`);
        }));
        boxes.forEach((box, i) => {
          if (box.left < pictureBox.left - 0.5 || box.right > pictureBox.right + 0.5) found.push(`line ${lineIndex + 1}: "${labels[i].textContent}" is cut off`);
        });
        const drawnPx = parseFloat(getComputedStyle(labels[0]).fontSize) * scale;
        if (drawnPx < minLabelPx) found.push(`line ${lineIndex + 1}: labels drawn at ${drawnPx.toFixed(1)}px`);
        return found;
      }), MIN_LABEL_PX);
      expect(problems, `${width}px`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px: the page never scrolls sideways`).toBeLessThanOrEqual(width);
    }
  });
}

test(`a number line too long for a ${PHONE}px phone scrolls inside its box and keeps the marker in view`, async ({ page }) => {
  await page.setViewportSize({ width: PHONE, height: 900 });
  await page.goto('/courses/ks2/y5-place-value.html');
  const slider = page.locator('.manip[data-manip="number-line"]').first().getByRole('slider');
  const { scrollWidth, clientWidth } = await slider.evaluate((el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }));
  expect(scrollWidth).toBeGreaterThan(clientWidth);
  await slider.focus();
  await page.keyboard.press('End');
  const markerInView = await slider.evaluate((el) => {
    const marker = el.querySelector('.nl-marker')!.getBoundingClientRect();
    const view = el.getBoundingClientRect();
    return marker.left >= view.left - 0.5 && marker.right <= view.right + 0.5;
  });
  expect(markerInView).toBe(true);
});

const ALIGNMENT_PAGES = ['/courses/ks2/', '/courses/ks2/parents.html', '/courses/ks2/key/y5.html', '/courses/ks2/y5-place-value.html'];
for (const path of ALIGNMENT_PAGES) {
  test(`${path}: Reading options, On this page and the fast route line up with the content, at ${PHONE}px and ${DESKTOP}px`, async ({ page }) => {
    for (const width of [PHONE, DESKTOP]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const offsets = await chromeOffsetsFromContent(page);
      expect(offsets.map((o) => o.control)).toContain('Reading options');
      for (const { control, pixelsRightOfContent } of offsets) expect(Math.abs(pixelsRightOfContent), `${width}px: ${control} is ${pixelsRightOfContent}px from the content edge`).toBeLessThanOrEqual(1);
    }
  });
}
