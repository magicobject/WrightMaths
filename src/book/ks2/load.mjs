// Loads the KS2 book's source. Nothing here is a hand-kept list: missions are the folders in missions/, a mission is
// live when its folder has page.html, and glossary terms are the files in glossary/. A mission PR therefore adds
// files and never edits a shared one (the lesson from the A-level book's merge conflicts, 30 Nov 2026).
// Used by scripts/build-ks2.mjs and by test-unit/ks2.test.mjs.

import { readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const KS2_DIR = dirname(fileURLToPath(import.meta.url));

export const YEARS = [3, 4, 5, 6];

// Colours are in public/css/ks2.css; contrast ratios are recorded in docs/ks2-design.md.
export const STRANDS = {
  npv: { name: 'Number and place value', short: 'Number', icon: '🔢' },
  as: { name: 'Addition and subtraction', short: 'Add and take away', icon: '➕' },
  md: { name: 'Multiplication and division', short: 'Times and divide', icon: '✖️' },
  fr: { name: 'Fractions, decimals and percentages', short: 'Fractions', icon: '🍕' },
  ms: { name: 'Measurement', short: 'Measure', icon: '📏' },
  gs: { name: 'Shape', short: 'Shape', icon: '🔺' },
  gp: { name: 'Position and direction', short: 'Position', icon: '🧭' },
  st: { name: 'Statistics', short: 'Charts', icon: '📊' },
  rp: { name: 'Ratio and proportion', short: 'Ratio', icon: '⚖️' },
  al: { name: 'Algebra', short: 'Algebra', icon: '🔤' },
  mix: { name: 'Mixed practice', short: 'Mixed', icon: '🎯' },
};

// The hub card's child-friendly line ("Learn to ..."); `covers` stays the curriculum wording for grown-ups.
export const KID_MAX = 60;

const ID = /^y[3-6]-[a-z0-9-]+$/;

export async function loadMissions() {
  const dir = join(KS2_DIR, 'missions');
  const missions = [];
  for (const id of readdirSync(dir).sort()) {
    const file = join(dir, id, 'mission.mjs');
    if (!existsSync(file)) throw new Error(`ks2: missions/${id} has no mission.mjs`);
    if (!ID.test(id)) throw new Error(`ks2: mission folder "${id}" must look like y3-some-name`);
    const { MISSION: m } = await import(pathToFileURL(file).href);
    if (!m || typeof m.title !== 'string' || !m.title) throw new Error(`ks2: ${id} needs a title`);
    if (m.year !== Number(id[1])) throw new Error(`ks2: ${id} has year ${m.year} but its id says ${id[1]}`);
    if (!STRANDS[m.strand]) throw new Error(`ks2: ${id} has unknown strand "${m.strand}"`);
    if (!Array.isArray(m.needs)) throw new Error(`ks2: ${id} needs must be a list`);
    if (m.kid !== undefined && (typeof m.kid !== 'string' || m.kid.length > KID_MAX)) throw new Error(`ks2: ${id} kid must be a line of at most ${KID_MAX} characters`);
    const pageFile = join(dir, id, 'page.html');
    missions.push({
      id,
      ...m,
      words: m.words ?? [],
      strandName: STRANDS[m.strand].short,
      status: existsSync(pageFile) ? 'live' : 'planned',
      pageFile,
      flip: m.flip ?? m.covers,
    });
  }
  return missions;
}

export async function loadGlossary() {
  const dir = join(KS2_DIR, 'glossary');
  const terms = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
    const { TERM: t } = await import(pathToFileURL(join(dir, file)).href);
    const id = file.replace(/\.mjs$/, '');
    if (!t || !t.term || !t.def) throw new Error(`ks2 glossary: ${file} needs term and def`);
    terms.push({ id, strand: 'npv', ...t });
  }
  return terms;
}

/**
 * The prerequisite box lists only missions that are live: a link to a page that does not exist helps nobody.
 * Returns the graph to hand to renderPrereqs, or null when the mission has prerequisites but none is live yet
 * (the box is then left out). A mission with no prerequisites at all keeps the "base of the pyramid" box.
 */
export function graphForLivePrereqs(graph, id) {
  const topic = graph.get(id);
  const liveNeeds = topic.needs.filter((need) => graph.get(need).status === 'live');
  if (topic.needs.length > 0 && liveNeeds.length === 0) return null;
  return new Map(graph).set(id, { ...topic, needs: liveNeeds });
}
