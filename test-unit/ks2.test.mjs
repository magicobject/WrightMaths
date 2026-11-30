// The KS2 book's source data: every mission folder is valid and the prerequisite graph builds.
// Plain Node tests, no browser: data checks belong here, not in Playwright (docs/ks2-plan.md section 7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMissions, loadGlossary, graphForLivePrereqs, KID_MAX, STRANDS, YEARS } from '../src/book/ks2/load.mjs';
import { buildGraph } from '../scripts/book-lib.mjs';

const missions = await loadMissions();
const glossary = await loadGlossary();

test('the whole KS2 programme is mapped: at least 25 missions in every year', () => {
  for (const y of YEARS) assert.ok(missions.filter((m) => m.year === y).length >= 25, `Year ${y}`);
});

test('the prerequisite graph builds: no unknown mission, no cycle', () => {
  const graph = buildGraph(missions);
  assert.equal(graph.size, missions.length);
});

test('a mission never needs a later year', () => {
  const year = new Map(missions.map((m) => [m.id, m.year]));
  for (const m of missions) for (const n of m.needs) assert.ok(year.get(n) <= m.year, `${m.id} needs ${n}`);
});

test('every mission says what it covers and uses a known strand', () => {
  for (const m of missions) {
    assert.ok(m.covers && m.covers.length > 10, `${m.id} covers`);
    assert.ok(STRANDS[m.strand], `${m.id} strand`);
  }
});

test('every mission has a child-friendly hub line, short, and different from its curriculum wording', () => {
  for (const m of missions) {
    assert.ok(typeof m.kid === 'string' && m.kid.length >= 10 && m.kid.length <= KID_MAX, `${m.id} kid: ${m.kid}`);
    assert.notEqual(m.kid, m.covers, `${m.id} kid repeats covers`);
  }
});

test('the prerequisite box leaves out missions that are not live, and disappears when none is live', () => {
  const topic = (id, needs, status) => ({ id, needs, status, unlocks: [], layer: 0 });
  const graph = new Map([
    ['base', topic('base', [], 'live')],
    ['soon', topic('soon', [], 'planned')],
    ['both', topic('both', ['base', 'soon'], 'live')],
    ['none', topic('none', ['soon'], 'live')],
  ]);
  assert.deepEqual(graphForLivePrereqs(graph, 'both').get('both').needs, ['base']);
  assert.equal(graphForLivePrereqs(graph, 'none'), null);
  assert.deepEqual(graphForLivePrereqs(graph, 'base').get('base').needs, []);
  assert.deepEqual(graph.get('both').needs, ['base', 'soon'], 'the real graph is not changed');
});

test('every glossary term is unique, and every mission word is in the glossary', () => {
  const ids = new Set(glossary.map((g) => g.id));
  assert.equal(ids.size, glossary.length);
  for (const m of missions) for (const w of m.words) assert.ok(ids.has(w), `${m.id} word ${w}`);
});

// Rules for every live mission page (docs/ks2-plan.md section 3). Data checks here, not in a browser.
const live = missions.filter((m) => m.status === 'live');
const { readFileSync } = await import('node:fs');
const questionsOf = (html) => html.split('<div class="q"').slice(1).map((chunk) => chunk.split(/<div class="q"|<\/section>/)[0]);
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');

for (const m of live) {
  const html = readFileSync(m.pageFile, 'utf8');
  const qs = questionsOf(html);

  test(`${m.id}: page shape (year class, ≥20 questions, ≥4 check sets, one Flip it, Dot's mistake, I can)`, () => {
    assert.match(html, new RegExp(`<main class="book ks2 ks2-y${m.year}" data-book-page="topic" data-topic="${m.id}">`));
    assert.ok(qs.length >= 20, `${qs.length} questions`);
    assert.ok((html.match(/<section class="ckw">/g) ?? []).length >= 4);
    assert.equal((html.match(/<section class="flip-section">/g) ?? []).length, 1);
    assert.match(html, /Spot Dot/);
    assert.match(html, /<ul class="ican">/);
    assert.match(html, /\{unlocks\}/);
  });

  test(`${m.id}: every question has clues and a worked answer`, () => {
    qs.forEach((q, i) => {
      assert.match(q, /<ol class="ladder">/, `question ${i + 1} has no clues`);
      assert.match(q, /<div class="solution">/, `question ${i + 1} has no worked answer`);
    });
  });

  test(`${m.id}: typed answers appear in their own worked answer, and have wrong-answer messages`, () => {
    qs.filter((q) => !q.includes('data-type="mc"')).forEach((q) => {
      const key = q.match(/data-answers="([^"]+)"/)?.[1];
      assert.ok(key, `a typed question has no data-answers: ${strip(q).slice(0, 60)}`);
      const sol = strip(q.split('<div class="solution">')[1]);
      assert.ok(key.split(';').some((k) => new RegExp(`(^|[^0-9])${k.trim()}([^0-9]|$)`).test(sol)), `answer ${key} is not in its solution`);
      assert.match(q, /<ul class="wrong">/, `no wrong-answer messages for answer ${key}`);
      for (const [, wrong] of q.matchAll(/data-if="([^"]+)"/g)) assert.notEqual(wrong, key, `a wrong answer equals the key ${key}`);
    });
  });

  test(`${m.id}: multiple choice has 3 options, one right, each wrong one explained`, () => {
    qs.filter((q) => q.includes('data-type="mc"')).forEach((q) => {
      const opts = q.split('<ul class="options">')[1].split('</ul>')[0].match(/<li[^>]*>/g);
      assert.equal(opts.length, 3);
      assert.equal(opts.filter((o) => o.includes('data-correct')).length, 1);
      assert.equal(opts.filter((o) => o.includes('data-why="')).length, 2);
    });
  });

  test(`${m.id}: no "just", "simply", "easy" or "obviously"`, () => {
    assert.doesNotMatch(strip(html), /\b(just|simply|easy|obviously)\b/i);
  });
}

test('the teachers page coverage tables list every mission once, each with its curriculum wording', () => {
  const html = readFileSync(new URL('../public/courses/ks2/teachers.html', import.meta.url), 'utf8');
  const rows = [...html.matchAll(/<tr data-mission="([^"]+)">/g)].map((m) => m[1]);
  assert.equal(rows.length, missions.length);
  assert.deepEqual([...rows].sort(), missions.map((m) => m.id).sort());
  assert.equal(new Set(rows).size, rows.length, 'a mission is listed twice');
  for (const m of missions) assert.ok(html.includes(m.covers.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')), `${m.id} covers wording`);
});
