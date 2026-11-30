#!/usr/bin/env node
// Builds the KS2 book (public/courses/ks2/) from src/book/ks2/. scripts/build.mjs runs this at the end.
// Plan: docs/ks2-plan.md. Every mission is a folder (src/book/ks2/missions/<id>/); one with page.html is live and
// gets its own page, the rest are shown on the hub as "coming soon". Nothing here is a hand-kept list.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { NAV } from '../src/pages.config.mjs';
import { STRANDS, YEARS, loadMissions, loadGlossary, graphForLivePrereqs } from '../src/book/ks2/load.mjs';
import { buildGraph, expandInline, addQuestionIds, renderPrereqs, renderUnlocks, renderWords, addHeadingIds, plainText, extractKey } from './book-lib.mjs';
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
  <nav class="ks2-years ks2-adults" aria-label="For grown-ups">
    <ul><li><a href="parents.html">For parents and carers</a></li><li><a href="teachers.html">For teachers</a></li></ul>
  </nav>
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

// ---------- pages for grown-ups: parents, teachers and the answer keys ----------

const questionCountOf = (m) => (readFileSync(m.pageFile, 'utf8').match(/<div class="q"/g) ?? []).length;

// One table per year, generated from the mission data, so it can never disagree with the hub or the pages.
function renderCoverageTables() {
  return YEARS.map((year) => {
    const rows = missions.filter((m) => m.year === year)
      .sort((a, b) => Object.keys(STRANDS).indexOf(a.strand) - Object.keys(STRANDS).indexOf(b.strand) || a.title.localeCompare(b.title))
      .map((m) => {
        const isLive = m.status === 'live';
        const title = isLive ? `<a href="${m.id}.html">${esc(m.title)}</a>` : `${esc(m.title)} (coming soon)`;
        return `<tr data-mission="${m.id}"><th scope="row">${title}</th><td>${esc(STRANDS[m.strand].short)}</td><td>${esc(m.covers)}</td><td>${isLive ? questionCountOf(m) : '–'}</td></tr>`;
      }).join('');
    return `<h3 id="coverage-y${year}">Year ${year}</h3>
    <div class="qtable-wide" tabindex="0" role="region" aria-label="Year ${year} missions (scroll sideways if it does not fit)"><table class="key-table"><caption>Year ${year} missions and what they cover</caption><thead><tr><th scope="col">Mission</th><th scope="col">Strand</th><th scope="col">Covers</th><th scope="col">Questions</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join('\n    ');
}

const renderKeyLinks = () => `<ul class="ks2-key-links">${YEARS.map((y) => `<li><a href="key/y${y}.html">Year ${y} answer key</a></li>`).join('')}</ul>`;

function renderGrownUpPage(file) {
  return readFileSync(join(root, `src/pages/courses/${BOOK}/${file}.html`), 'utf8').trimEnd()
    .replaceAll('{coverage-tables}', () => renderCoverageTables())
    .replaceAll('{key-links}', () => renderKeyLinks())
    .replaceAll('{live-count}', () => String(live.length))
    .replaceAll('{mission-count}', () => String(missions.length));
}

// A printable answer key for one year: every question of every live mission, in page order, with the answer
// (the first typed answer, or the right multiple-choice option) and the worked solution. Never in the sitemap or search.
function renderYearKey(year) {
  const yearMissions = live.filter((m) => m.year === year);
  const sections = yearMissions.map((m) => {
    const rows = extractKey(readFileSync(m.pageFile, 'utf8')).map((r) => {
      const also = r.also.length ? ` <span class="muted">(also accept: ${esc(r.also.join(', '))})</span>` : '';
      const working = r.working ? `<div class="key-working"><b>Working:</b> ${esc(r.working)}</div>` : '';
      const question = r.text + (r.figure ? ` [Figure: ${r.figure}]` : '');
      return `<tr id="${m.id}-q${r.n}"><th scope="row">${r.n}</th><td>${esc(question)}</td><td><b>${esc(r.answer)}</b>${also}${working}</td></tr>`;
    }).join('\n');
    return `<section class="ks2-key-mission" data-key-mission="${m.id}">
    <h2 id="${m.id}">${esc(m.title)}</h2>
    <p><a href="../${m.id}.html">Open the mission</a></p>
    <div class="qtable-wide" tabindex="0" role="region" aria-label="Answers for ${esc(m.title)} (scroll sideways if it does not fit)">
    <table class="key-table">
      <caption>Answers for ${esc(m.title)}</caption>
      <thead><tr><th scope="col">No.</th><th scope="col">Question</th><th scope="col">Answer</th></tr></thead>
      <tbody>
${rows}
      </tbody>
    </table>
    </div>
  </section>`;
  }).join('\n  ');
  const total = yearMissions.reduce((n, m) => n + questionCountOf(m), 0);
  return `<main class="book ks2 ks2-y${year}" data-book-page="key" data-audio="off">
<section class="hero book-hero">
  <div class="wrap" style="grid-template-columns:1fr;">
    <div>
      <span class="eyebrow">Teacher answer key</span>
      <h1>Year ${year}: answers</h1>
      <p class="lead">${total} questions in ${yearMissions.length} missions. Question numbers match the mission pages. Use your browser's Print for a copy.</p>
      <div class="hero-actions">
        <a class="btn btn-ghost" href="../teachers.html">Back to the teacher page</a>
      </div>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
  <nav aria-label="Missions in this key"><ul class="ks2-key-jump">${yearMissions.map((m) => `<li><a href="#${m.id}">${esc(m.title)}</a></li>`).join('')}</ul></nav>
  </div>
</section>
  ${sections}
</main>`;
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
  {
    slug: `courses/${BOOK}/parents`,
    title: 'For parents and carers | KS2 Maths Missions | Wright Maths Tuition',
    description: 'How the KS2 maths missions work, how to help your child without giving the answers, and what is kept on your device.',
    content: renderGrownUpPage('parents'),
  },
  {
    slug: `courses/${BOOK}/teachers`,
    title: 'For teachers | KS2 Maths Missions | Wright Maths Tuition',
    description: 'Using the KS2 maths missions in a classroom: what each mission covers, big-screen use, SATs practice and printable answer keys.',
    content: renderGrownUpPage('teachers'),
  },
  ...YEARS.map((year) => ({
    slug: `courses/${BOOK}/key/y${year}`,
    base: '../../../',
    robots: 'noindex, nofollow', // the answers stay out of search results
    isKey: true,
    title: `Year ${year} teacher answer key | KS2 Maths Missions | Wright Maths Tuition`,
    description: `Answers and worked solutions for every question in the Year ${year} missions.`,
    content: renderYearKey(year),
  })),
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
  if (!page.isKey) searchPages.push({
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
