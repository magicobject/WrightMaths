// The KS2 book's source data: every mission folder is valid and the prerequisite graph builds.
// Plain Node tests, no browser: data checks belong here, not in Playwright (docs/ks2-plan.md section 7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMissions, loadGlossary, STRANDS, YEARS } from '../src/book/ks2/load.mjs';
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

test('every glossary term is unique, and every mission word is in the glossary', () => {
  const ids = new Set(glossary.map((g) => g.id));
  assert.equal(ids.size, glossary.length);
  for (const m of missions) for (const w of m.words) assert.ok(ids.has(w), `${m.id} word ${w}`);
});
