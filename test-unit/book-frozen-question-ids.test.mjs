// Saved progress, review dates and exam marks are keyed by question id, and ids are numbered in page order
// (topic-1, topic-2, ...). So an existing question must never move: new questions go after every old one.
// test-unit/fixtures/frozen-question-ids.json holds, for each page listed in it, the text of every question as it
// was on origin/main when the page was frozen, in order. To protect another page, add it to PAGES in the script
// that wrote the file (or add its entry by hand: the same plain-text rule below) and keep this test as it is.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const frozen = JSON.parse(readFileSync(join(root, 'test-unit', 'fixtures', 'frozen-question-ids.json'), 'utf8'));

const ENTITY = { minus: '-', times: '*', divide: '/', le: '<=', ge: '>=', lt: '<', gt: '>', ldquo: '"', rdquo: '"', rsquo: "'", nbsp: ' ', amp: '&', quot: '"', pound: 'GBP', hellip: '...', deg: 'deg', asymp: '~', sup2: '2' };
const plain = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/\{frac:([^}]*)\}/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&#?([a-z0-9]+);/gi, (_, name) => ENTITY[name] ?? '?').replace(/\s+/g, ' ').trim();
const questionTexts = (page) => {
  const html = readFileSync(join(root, 'src', 'pages', 'courses', 'gcse', `${page}.html`), 'utf8').replace(/\r\n/g, '\n');
  return html.split(/(?=<div class="q")/).filter((chunk) => chunk.startsWith('<div class="q"')).map((chunk) => plain(/<p class="qtext">([\s\S]*?)<\/p>/.exec(chunk)?.[1] ?? chunk.slice(0, 200)).slice(0, 140));
};

for (const [page, oldTexts] of Object.entries(frozen)) {
  test(`${page}: every question that existed keeps its number (new questions only come after them)`, () => {
    const now = questionTexts(page);
    assert.ok(now.length >= oldTexts.length, `${page} has lost questions`);
    oldTexts.forEach((text, index) => assert.equal(now[index], text, `${page}-${index + 1} has moved or changed`));
  });
}
