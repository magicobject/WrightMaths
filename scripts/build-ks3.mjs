#!/usr/bin/env node
// Builds the KS3 book (public/courses/ks3/) from src/book/ks3/. scripts/build.mjs runs this at the end, after KS2.
// Plan: docs/ks3-plan.md. Every unit is a folder (src/book/ks3/units/<id>/); one with page.html is live and gets its
// own page, the rest are shown on the hub as "coming soon". Nothing here is a hand-kept list. The parts shared with the
// KS2 build (glossary folder, prerequisite rule, Start button, page writing, search index) are in book-build-lib.mjs.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { NAV } from '../src/pages.config.mjs';
import { STRANDS, YEARS, loadUnits, loadGlossary, buildUnitGraph, syllabusOrder } from '../src/book/ks3/load.mjs';
import { expandInline, addQuestionIds, renderUnlocks, renderWords, addHeadingIds, renderGlossaryPage } from './book-lib.mjs';
import { renderLivePrereqs, addStartButton, writeBookPages, writeSearchIndex } from './book-build-lib.mjs';
import { loadShell } from './page-shell.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BOOK = 'ks3';
const shell = loadShell(root);

const units = await loadUnits();
const graph = await buildUnitGraph(units);
const glossary = await loadGlossary();
const glossaryById = new Map(glossary.map((g) => [g.id, g]));
const live = units.filter((u) => u.status === 'live');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// The curriculum wording as a pupil or parent reads it: powers raised (a^2 as a-squared), "including" spelled out, and real signs.
const covers = (text) => esc(text.replace(/\bincl\./g, 'including'))
  .replace(/\^\(([^)]+)\)/g, '<sup>$1</sup>')
  .replace(/\^(\w+)/g, '<sup>$1</sup>')
  .replace(/&lt;=/g, '&le;').replace(/&gt;=/g, '&ge;');

function renderYear(year) {
  const inYear = units.filter((u) => u.year === year);
  const cards = [...inYear].sort((a, b) => (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1) || graph.get(a.id).layer - graph.get(b.id).layer || a.id.localeCompare(b.id)).map((u) => {
    const head = u.status === 'live' ? `<h3><a href="${u.id}.html">${esc(u.title)}</a></h3>` : `<h3>${esc(u.title)}</h3>`;
    const state = u.status === 'live' ? '' : '<span class="ks3-soon">Coming soon</span>';
    const tag = u.preview ? '<span class="ks3-tag">GCSE preview</span>' : '';
    return `<li class="ks3-card ${u.status}" data-unit="${u.id}" data-strand="${u.strand}">
          ${head}
          <p class="ks3-meta"><span class="ks3-strand">${esc(STRANDS[u.strand].short)}</span> ${tag} ${state}</p>
          <p class="ks3-blurb">${esc(u.blurb)}</p>
          <p class="ks3-covers"><span class="ks3-covers-label">Covers:</span> ${covers(u.covers)}</p>
        </li>`;
  }).join('\n        ');
  const done = inYear.filter((u) => u.status === 'live').length;
  return `<section class="ks3-year ks3-y${year}" aria-labelledby="year-${year}">
      <h2 id="year-${year}">Year ${year}</h2>
      <p class="ks3-count">${done} of ${inYear.length} units ready</p>
      <ul class="ks3-cards">
        ${cards}
      </ul>
    </section>`;
}

function renderHub() {
  return `<main class="book ks3" data-book-page="hub">
  <section class="ks3-hero">
    <h1>Maths for Years 7 to 9</h1>
    <p class="ks3-lead">A clear, interactive maths course for Key Stage 3, from the end of primary school to the start of GCSE.</p>
    <p class="ks3-note">Your progress stays on this device. Nothing is sent anywhere.</p>
  </section>
  <nav class="ks3-years" aria-label="Jump to a year">
    <ul>${YEARS.map((y) => `<li><a href="#year-${y}">Year ${y}</a></li>`).join('')}</ul>
  </nav>
  <section class="ks3-legend" aria-label="What the labels mean">
    <p><span class="ks3-key">Coming soon</span> units are being written. <span class="ks3-key ks3-key-tag">GCSE preview</span> units go beyond the Key Stage 3 programme and are optional.</p>
  </section>
  ${YEARS.map(renderYear).join('\n  ')}
</main>`;
}

// {nb:n + 3} keeps a short expression on one line: its spaces become non-breaking spaces (not inside {frac:...} and the like).
const keepTogether = (html) => html.replace(/\{nb:((?:[^{}]|\{[^}]*\})*)\}/g, (_, body) => `<span class="m">${body.split(/(\{[^}]*\})/).map((part) => (part.startsWith('{') ? part : part.replaceAll(' ', '&nbsp;'))).join('')}</span>`);

// Live units in teaching order, for the "Next unit" link.
const teachingOrder = syllabusOrder();
const nextLiveUnit = (u) => teachingOrder.slice(teachingOrder.indexOf(u.id) + 1).map((id) => live.find((x) => x.id === id)).find(Boolean);

const usage = new Map();

function renderUnit(u) {
  let html = readFileSync(u.pageFile, 'utf8').trimEnd();
  html = keepTogether(html);
  html = addQuestionIds(html, u.id)
    .replaceAll('{prereqs}', () => renderLivePrereqs(graph, u.id).replace('The "Last time" questions below are a quick check of that base.', 'The Warm-up questions below check that base.'))
    .replaceAll('{unlocks}', () => renderUnlocks(u.id, graph))
    .replaceAll('{words}', () => renderWords(u.id, graph, glossaryById));
  html = addHeadingIds(html);
  html = addStartButton(html, u.id, { book: BOOK, cls: 'ks3-start', label: 'Start the unit' });
  // The eyebrow names the unit's place in its year; the end of the page offers the hub and the next live unit.
  html = html.replace(/(<span class="eyebrow">[^<]*)(<\/span>)/, (_, start, end) => `${start} &middot; Unit ${u.number} of ${u.yearCount}${end}`);
  const next = nextLiveUnit(u);
  html = html.replace(/<\/main>\s*$/, () => `<section class="ks3-finish-wrap"><div class="wrap narrow"><aside class="ks3-finish" aria-labelledby="finish-title"><h2 id="finish-title">Finished?</h2><p data-ks3-finish-state aria-live="polite"></p><ul class="ks3-finish-links"><li><a href="index.html">Back to the KS3 hub</a></li>${next ? `<li><a href="${next.id}.html">Next unit: ${esc(next.title)}</a></li>` : ''}</ul></aside></div></section>
</main>`);
  html = expandInline(html, { glossaryById, usage, page: u.id });
  const leftover = html.match(/\{(frac|term|prereqs|unlocks|words|m|md|nb)[:}]/);
  if (leftover) throw new Error(`ks3 ${u.id}: unexpanded shorthand ${leftover[0]}`);
  return html;
}

// A private page that shows every tool on its own (not in the sitemap or search). The tools are tested here until a live unit uses them.
const renderToolsPage = () => readFileSync(join(root, `src/pages/courses/${BOOK}/tools.html`), 'utf8').trimEnd();

// The glossary page: every term, so the dotted links in a unit work without JavaScript.
function renderGlossary() {
  const strands = Object.fromEntries(Object.entries(STRANDS).map(([key, value]) => [key, { short: value.short }]));
  const { jump, groups, count } = renderGlossaryPage(glossary, usage, graph, strands);
  return `<main class="book ks3 ks3-adult-page" data-book-page="glossary">
<section class="hero book-hero ks3-unit-hero">
  <div class="wrap" style="grid-template-columns:1fr;">
    <div>
      <span class="eyebrow">Glossary</span>
      <h1>The language of KS3 maths</h1>
      <p class="lead">${count} words in plain English, each with an example and the units that teach it.</p>
    </div>
  </div>
</section>
<section>
  <div class="wrap narrow">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">KS3 Maths</a> <span aria-hidden="true">/</span> <span>Glossary</span></nav>
    <p class="g-jump" aria-label="Jump to letter">Jump to: ${jump}</p>
    <div class="glossary">
      ${expandInline(groups, { glossaryById, page: 'glossary' })}
    </div>
  </div>
</section>
</main>`;
}

const pageDefaults = {
  base: '../../',
  active: null,
  extraCss: ['css/book.css', 'css/ks3.css'],
  extraBootScripts: ['js/book-boot.js'],
  extraModuleScripts: ['js/book.mjs', 'js/book-search-ui.mjs', 'js/ks3.mjs'],
};

const pages = [
  {
    slug: `courses/${BOOK}/index`,
    canonicalPath: `courses/${BOOK}/`,
    title: 'KS3 Maths, Years 7 to 9 | Wright Maths Tuition',
    description: 'A free, clear and interactive maths course for Key Stage 3 (Years 7 to 9): worked examples with reasons, questions with clues, and tools to see the ideas.',
    content: renderHub(),
  },
  {
    slug: `courses/${BOOK}/tools`,
    robots: 'noindex, nofollow',
    isPrivate: true,
    title: 'KS3 tools preview | KS3 Maths | Wright Maths Tuition',
    description: 'Private page that shows the KS3 hands-on tools on their own. Not linked from anywhere.',
    content: renderToolsPage(),
  },
  ...live.map((u) => ({
    slug: `courses/${BOOK}/${u.id}`,
    title: `${u.title} | Year ${u.year} | KS3 Maths`,
    description: u.covers,
    content: renderUnit(u),
    unit: u,
  })),
  {
    slug: `courses/${BOOK}/glossary`,
    title: 'Glossary | KS3 Maths | Wright Maths Tuition',
    description: 'The words of Key Stage 3 maths in plain English, with an example for each.',
    content: renderGlossary(),
  },
];

const searchPages = writeBookPages({
  root, shell, nav: NAV, bookId: BOOK, pages, pageDefaults, unitKind: 'Unit', unitSub: (u) => `Year ${u.year}`,
});
writeSearchIndex({ root, bookId: BOOK, searchPages, glossary, strands: STRANDS, liveCount: live.length, totalCount: units.length, unitWord: 'units' });
