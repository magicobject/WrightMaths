#!/usr/bin/env node
// Builds the KS2 book (public/courses/ks2/) from src/book/ks2/. scripts/build.mjs runs this at the end.
// Plan: docs/ks2-plan.md. Every mission is a folder (src/book/ks2/missions/<id>/); one with page.html is live and
// gets its own page, the rest are shown on the hub as "coming soon". Nothing here is a hand-kept list.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { NAV } from '../src/pages.config.mjs';
import { STRANDS, YEARS, loadMissions, loadGlossary, graphForLivePrereqs } from '../src/book/ks2/load.mjs';
import { buildGraph, expandInline, addQuestionIds, renderPrereqs, renderUnlocks, renderWords, addHeadingIds, plainText } from './book-lib.mjs';
import { buildSearchIndex, renderSearchBox } from './book-search-lib.mjs';
import { loadShell, renderShell } from './page-shell.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BOOK = 'ks2';
const shell = loadShell(root);

const missions = await loadMissions();
const graph = buildGraph(missions);
const glossary = await loadGlossary();
const glossaryById = new Map(glossary.map((g) => [g.id, g]));
const live = missions.filter((m) => m.status === 'live');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strandChip = (m) => `<span class="ks2-strand"><span aria-hidden="true">${STRANDS[m.strand].icon}</span> ${STRANDS[m.strand].short}</span>`;

function renderYear(year) {
  const cards = missions.filter((m) => m.year === year).sort((a, b) => (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1) || graph.get(a.id).layer - graph.get(b.id).layer || a.id.localeCompare(b.id)).map((m) => {
    const head = m.status === 'live'
      ? `<h3><a href="${m.id}.html">${esc(m.title)}</a></h3>`
      : `<h3>${esc(m.title)}</h3>`;
    const state = m.status === 'live' ? '' : '<span class="ks2-soon">Coming soon</span>';
    return `<li class="ks2-card ${m.status}" data-mission="${m.id}">
          ${head}
          <p>${strandChip(m)} ${state}</p>
          <p class="ks2-kid">${esc(m.kid ?? m.covers)}</p>
          <p class="ks2-covers"><span class="ks2-covers-label">For grown-ups:</span> ${esc(m.covers)}</p>
        </li>`;
  }).join('\n        ');
  const count = missions.filter((m) => m.year === year).length;
  const done = missions.filter((m) => m.year === year && m.status === 'live').length;
  return `<section class="ks2-year ks2-y${year}" aria-labelledby="year-${year}">
      <h2 id="year-${year}">Year ${year}</h2>
      <p class="ks2-count">${done} of ${count} missions ready</p>
      <ul class="ks2-cards">
        ${cards}
      </ul>
    </section>`;
}

function renderHub() {
  return `<main class="book ks2" data-book-page="hub">
  <section class="ks2-hero">
    <h1>Maths missions for Years 3 to 6</h1>
    <p class="ks2-lead">Short, fun maths missions for Key Stage 2. Play with blocks and number lines, help Dot fix mistakes, and fill your map with colour.</p>
    <p>Every mission takes about five minutes a chunk. Your progress stays on this device. Nothing is sent anywhere.</p>
    <p class="ks2-note">We are writing the missions now. The ones marked "Coming soon" are on their way.</p>
  </section>
  <nav class="ks2-years" aria-label="Jump to a year">
    <ul>${YEARS.map((y) => `<li><a href="#year-${y}">Year ${y}</a></li>`).join('')}</ul>
  </nav>
  ${YEARS.map(renderYear).join('\n  ')}
</main>`;
}

// The "Before you start" box only names missions that are live; with none live yet it is left out (graphForLivePrereqs).
function renderLivePrereqs(id) {
  const liveGraph = graphForLivePrereqs(graph, id);
  return liveGraph ? renderPrereqs(id, liveGraph) : '';
}

// A big button in the hero that jumps to the first lesson section ("1. ..."), skipping the warm-up, so a child on a
// phone does not have to scroll past the grown-up parts. It is a plain in-page link; ks2.mjs moves focus to the heading.
function addStartButton(html, id) {
  const lesson = html.match(/<h2 id="(s-1-[^"]*)"/);
  if (!lesson) throw new Error(`ks2 ${id}: no "1." lesson section for the Start button`);
  const hook = html.match(/<p class="lead">[\s\S]*?<\/p>/);
  if (!hook) throw new Error(`ks2 ${id}: no lead paragraph in the hero to put the Start button after`);
  return html.replace(hook[0], () => `${hook[0]}\n      <p class="ks2-start-wrap"><a class="ks2-start" href="#${lesson[1]}">Start the mission</a></p>`);
}

function renderMission(m) {
  let html = readFileSync(m.pageFile, 'utf8').trimEnd();
  html = addQuestionIds(html, m.id)
    .replaceAll('{prereqs}', () => renderLivePrereqs(m.id))
    .replaceAll('{unlocks}', () => renderUnlocks(m.id, graph))
    .replaceAll('{words}', () => renderWords(m.id, graph, glossaryById));
  html = addHeadingIds(html);
  html = addStartButton(html, m.id);
  html = expandInline(html, { glossaryById, page: m.id });
  const leftover = html.match(/\{(frac|term|prereqs|unlocks|words|m|md)[:}]/);
  if (leftover) throw new Error(`ks2 ${m.id}: unexpanded shorthand ${leftover[0]}`);
  return html;
}

const pageDefaults = {
  base: '../../',
  active: null,
  extraCss: ['css/book.css', 'css/ks2.css'],
  extraBootScripts: ['js/book-boot.js'],
  extraModuleScripts: ['js/book.mjs', 'js/book-search-ui.mjs', 'js/ks2.mjs'],
};

const pages = [
  {
    slug: `courses/${BOOK}/index`,
    canonicalPath: `courses/${BOOK}/`,
    title: 'KS2 Maths Missions | Wright Maths Tuition',
    description: 'Free, colourful maths missions for Key Stage 2 (Years 3 to 6): play, practise and get help whenever you are stuck.',
    content: renderHub(),
  },
  ...live.map((m) => ({
    slug: `courses/${BOOK}/${m.id}`,
    title: `${m.title} | Year ${m.year} | KS2 Maths Missions`,
    description: m.covers,
    content: renderMission(m),
    mission: m,
  })),
];

const searchPages = [];
for (const page of pages) {
  const merged = { ...pageDefaults, ...page };
  // Recorded audio and the on/off switch come with the first recorded mission (backlog item 8); until then no voice.
  const content = merged.content.replace('<main class="book', `<main data-book-id="${BOOK}" data-voice-switch class="book`);
  searchPages.push({
    href: `${merged.slug.replace(`courses/${BOOK}/`, '')}.html`,
    title: plainText(merged.title.split(' | ')[0]),
    kind: page.mission ? 'Mission' : 'Page',
    sub: page.mission ? `Year ${page.mission.year}` : 'Book',
    snippet: merged.description,
    sections: page.mission ? undefined : false,
    html: content,
  });
  const html = renderShell({ shell, nav: NAV, merged, content, isBook: true, searchBox: renderSearchBox(merged.base, `courses/${BOOK}`) });
  const out = join(root, 'public', `${merged.slug}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`built public/${merged.slug}.html`);
}

const index = buildSearchIndex({ pages: searchPages, glossary, strands: STRANDS, glossaryHref: 'index.html', synonyms: {} });
writeFileSync(join(root, `public/courses/${BOOK}/search-index.json`), JSON.stringify(index));
console.log(`built public/courses/${BOOK}/search-index.json (${index.length} entries; ${live.length} of ${missions.length} missions live)`);
