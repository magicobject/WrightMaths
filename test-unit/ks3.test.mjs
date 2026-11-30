// The KS3 book's source data: every unit folder is valid, the prerequisite graph builds (KS2 missions allowed as
// prerequisites), and the units match the syllabus. Plain Node tests, no browser: data checks belong here, not in
// Playwright (docs/ks3-plan.md section 8). Counts are asserted against docs/ks3-syllabus.md, not hand-kept here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderLivePrereqs, addStartButton } from '../scripts/book-build-lib.mjs';
import { loadUnits, loadGlossary, buildUnitGraph, graphForLivePrereqs, BLURB_MAX, STRANDS, YEARS } from '../src/book/ks3/load.mjs';
import { loadMissions } from '../src/book/ks2/load.mjs';
import { TOPICS } from '../src/book/topics.mjs';

const units = await loadUnits();
const ks2 = await loadMissions();
const glossary = await loadGlossary();
const ks2Ids = new Set(ks2.map((m) => m.id));
const unitIds = new Set(units.map((u) => u.id));
const syllabus = readFileSync(new URL('../docs/ks3-syllabus.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const syllabusIds = [...syllabus.matchAll(/^\| (y[789]-[a-z0-9-]+) \|/gm)].map((m) => m[1]);

test('the years are 7, 8 and 9, and the book has 94 units: 32, 32 and 30', () => {
  assert.deepEqual(YEARS, [7, 8, 9]);
  assert.equal(units.length, 94);
  assert.deepEqual(YEARS.map((y) => units.filter((u) => u.year === y).length), [32, 32, 30]);
});

test('the unit folders are exactly the units in docs/ks3-syllabus.md', () => {
  assert.equal(new Set(syllabusIds).size, syllabusIds.length, 'an id is listed twice in the syllabus');
  assert.deepEqual([...unitIds].sort(), [...syllabusIds].sort());
});

test('the six strands use the same letters as the GCSE book, and every strand is used in every year', () => {
  assert.deepEqual(Object.keys(STRANDS), ['n', 'a', 'r', 'g', 'p', 's']);
  for (const year of YEARS) {
    for (const strand of Object.keys(STRANDS)) assert.ok(units.some((u) => u.year === year && u.strand === strand), `Year ${year} has no ${strand} unit`);
  }
  for (const u of units) assert.ok(STRANDS[u.strand], `${u.id} strand`);
});

test('the prerequisite graph builds: no unknown unit or KS2 mission, no cycle, and every KS2 id exists', async () => {
  const graph = await buildUnitGraph(units);
  for (const u of units) assert.ok(graph.has(u.id));
  for (const u of units) for (const need of u.needs) assert.ok(unitIds.has(need) || ks2Ids.has(need), `${u.id} needs ${need}`);
});

test('KS2 missions are allowed as prerequisites, and the bridge from KS2 is y7-ready', async () => {
  const ready = units.find((u) => u.id === 'y7-ready');
  assert.deepEqual(ready.needs, ['y6-ready-secondary']);
  assert.ok(units.some((u) => u.needs.some((n) => ks2Ids.has(n))), 'no unit needs a KS2 mission');
  const graph = await buildUnitGraph(units);
  assert.equal(graph.get('y6-ready-secondary').href, '../ks2/y6-ready-secondary.html');
  assert.ok(graph.get('y7-ready').layer > graph.get('y6-ready-secondary').layer);
});

test('a unit never needs a later year', () => {
  const year = new Map(units.map((u) => [u.id, u.year]));
  for (const u of units) for (const need of u.needs) if (year.has(need)) assert.ok(year.get(need) <= u.year, `${u.id} needs ${need}`);
});

test('the graph refuses an unknown prerequisite, a later year and a cycle', async () => {
  const unit = (id, needs) => ({ id, year: Number(id[1]), strand: 'n', title: id, needs, words: [], status: 'planned' });
  await assert.rejects(buildUnitGraph([unit('y7-a', ['y7-nope'])]), /unknown unit or KS2 mission "y7-nope"/);
  await assert.rejects(buildUnitGraph([unit('y7-a', ['y8-b']), unit('y8-b', [])]), /from a later year/);
  await assert.rejects(buildUnitGraph([unit('y7-a', ['y7-b']), unit('y7-b', ['y7-a'])]), /cycle/);
  await assert.rejects(buildUnitGraph([unit('y7-a', ['y7-a'])]), /needs itself/);
});

test('every unit says what it covers, has a short plain blurb that differs from it, and names the GCSE topics it leads to', () => {
  const gcseTopics = new Set(TOPICS.map((t) => t.id));
  for (const u of units) {
    assert.ok(u.covers && u.covers.length > 20, `${u.id} covers`);
    assert.ok(typeof u.blurb === 'string' && u.blurb.length >= 10 && u.blurb.length <= BLURB_MAX, `${u.id} blurb: ${u.blurb}`);
    assert.notEqual(u.blurb, u.covers, `${u.id} blurb repeats covers`);
    assert.doesNotMatch(u.blurb, /!/, `${u.id} blurb uses an exclamation mark`);
    const plain = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    const titleWords = plain(u.title).split(/\s+/);
    assert.ok(plain(u.blurb) !== plain(u.title) && !(titleWords.length > 2 && plain(u.blurb).includes(plain(u.title))), `${u.id} blurb only restates the title`);
    assert.ok(Array.isArray(u.leadsTo), `${u.id} leadsTo`);
    for (const topic of u.leadsTo) assert.ok(gcseTopics.has(topic), `${u.id} leads to unknown GCSE topic ${topic}`);
    assert.doesNotMatch(u.covers, /\by[789]-[a-z]/, `${u.id} covers names a unit id`);
    assert.doesNotMatch(u.title, /GCSE preview/, `${u.id}: the tag belongs in the preview flag, not the title`);
  }
  assert.equal(new Set(units.map((u) => u.title)).size, units.length, 'two units share a title');
});

test('GCSE preview: two whole units are flagged, and seven more units carry a preview part in their wording', () => {
  const whole = units.filter((u) => u.preview).map((u) => u.id).sort();
  assert.deepEqual(whole, ['y9-bearings', 'y9-fractional-indices']);
  for (const id of whole) assert.match(units.find((u) => u.id === id).covers, /^\[GCSE preview\]/);
  const parts = units.filter((u) => !u.preview && u.covers.includes('[GCSE preview]')).map((u) => u.id).sort();
  assert.deepEqual(parts, ['y8-inequalities', 'y9-3d-problems', 'y9-factorise', 'y9-percentage-multipliers', 'y9-simultaneous', 'y9-surds', 'y9-transformations-combined']);
  for (const u of units) assert.equal(typeof u.preview, 'boolean', `${u.id} preview must be a boolean`);
});

test('a unit is live only when it has a page; with none written, every unit is planned', () => {
  for (const u of units) assert.equal(u.status === 'live', u.pageFile.endsWith('page.html') && existsPage(u), `${u.id} status`);
});
function existsPage(u) {
  try { readFileSync(u.pageFile); return true; } catch { return false; }
}

test('the prerequisite box leaves out units that are not live, and disappears when none is live', () => {
  const topic = (id, needs, status) => ({ id, needs, status, unlocks: [], layer: 0 });
  const graph = new Map([
    ['base', topic('base', [], 'live')],
    ['soon', topic('soon', [], 'planned')],
    ['both', topic('both', ['base', 'soon'], 'live')],
    ['none', topic('none', ['soon'], 'live')],
  ]);
  assert.deepEqual(graphForLivePrereqs(graph, 'both').get('both').needs, ['base']);
  assert.equal(graphForLivePrereqs(graph, 'none'), null);
});

test('a KS2 mission a unit needs shows in "Before you start" as a link into the KS2 book, once the unit is live', async () => {
  const graph = await buildUnitGraph(units);
  assert.equal(renderLivePrereqs(graph, 'y7-ready').includes('<a href="../ks2/y6-ready-secondary.html">'), true);
  assert.match(renderLivePrereqs(graph, 'y7-place-value-decimals'), /<a href="\.\.\/ks2\/y6-decimals\.html">/, 'its KS2 prerequisites are live, so they are listed');
  assert.equal(renderLivePrereqs(graph, 'y7-rounding-estimating'), '', 'it needs only a KS3 unit that is not live yet, so the box is left out');
});

test('the Start button goes after the lead paragraph and points at the first lesson section', () => {
  const html = '<p class="lead">Hello.</p><h2 id="s-1-first-idea">1. First idea</h2>';
  const out = addStartButton(html, 'y7-x', { book: 'ks3', cls: 'ks3-start', label: 'Start the unit' });
  assert.match(out, /<p class="ks3-start-wrap"><a class="ks3-start" href="#s-1-first-idea">Start the unit<\/a><\/p>/);
  assert.throws(() => addStartButton('<p class="lead">x</p>', 'y7-x', { book: 'ks3', cls: 'ks3-start', label: 'Go' }), /no "1\." lesson section/);
});

test('every glossary term is unique, and every unit word is in the glossary', () => {
  const ids = new Set(glossary.map((g) => g.id));
  assert.equal(ids.size, glossary.length);
  for (const u of units) for (const w of u.words) assert.ok(ids.has(w), `${u.id} word ${w}`);
});

// Rules for every live unit page (docs/ks3-plan.md sections 3 and 9). Data checks here, not in a browser.
const live = units.filter((u) => u.status === 'live');
const questionsOf = (html) => html.split('<div class="q"').slice(1).map((chunk) => chunk.split(/<div class="q"|<\/section>/)[0]);
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');

for (const u of live) {
  const html = readFileSync(u.pageFile, 'utf8');
  const qs = questionsOf(html);

  test(`${u.id}: page shape (year class, topic id, a lead paragraph, a "1." section, {unlocks})`, () => {
    assert.match(html, new RegExp(`<main class="book ks3 ks3-y${u.year}" data-book-page="topic" data-topic="${u.id}">`));
    assert.match(html, /<p class="lead">/);
    assert.match(html, /<h2[^>]*>1\./);
    assert.match(html, /\{unlocks\}/);
  });

  test(`${u.id}: every question has clues and a worked answer, and a typed answer appears in its own solution`, () => {
    qs.forEach((q, i) => {
      assert.match(q, /<ol class="ladder">/, `question ${i + 1} has no clues`);
      assert.match(q, /<div class="solution">/, `question ${i + 1} has no worked answer`);
      if (q.includes('data-type="mc"')) return;
      const key = q.match(/data-answers="([^"]+)"/)?.[1];
      assert.ok(key, `a typed question has no data-answers: ${strip(q).slice(0, 60)}`);
      const solution = strip(q.split('<div class="solution">')[1]);
      assert.ok(key.split(';').some((k) => new RegExp(`(^|[^0-9])${k.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^0-9]|$)`).test(solution)), `answer ${key} is not in its solution`);
      for (const [, wrong] of q.matchAll(/data-if="([^"]+)"/g)) assert.notEqual(wrong, key, `a wrong answer equals the key ${key}`);
    });
  });

  test(`${u.id}: no "just", "simply", "easy" or "obviously", and no mascot names`, () => {
    assert.doesNotMatch(strip(html), /\b(just|simply|easy|obviously)\b/i);
    assert.doesNotMatch(strip(html), /\b(Pip|Dot|Captain Count)\b/);
  });
}

test('the hub lists every unit once, with its title and blurb', () => {
  const html = readFileSync(new URL('../public/courses/ks3/index.html', import.meta.url), 'utf8');
  const rows = [...html.matchAll(/<li class="ks3-card [^"]*" data-unit="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(rows.length, units.length);
  assert.deepEqual([...rows].sort(), [...unitIds].sort());
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const u of units) {
    assert.ok(html.includes(escape(u.title)), `${u.id} title`);
    assert.ok(html.includes(escape(u.blurb)), `${u.id} blurb`);
  }
  assert.equal((html.match(/class="ks3-tag"/g) ?? []).length, 2, 'two whole units carry the GCSE preview tag');
});
