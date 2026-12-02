// Guards added by the independent review of the GCSE book (December 2026):
//  - fractions are numerator and denominator, never "top" and "bottom" (Greg's rule);
//  - a check question must not repeat the worked example above it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GLOSSARY } from '../src/book/glossary.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = join(root, 'src', 'pages', 'courses', 'gcse');
const pageFiles = readdirSync(pagesDir).filter((f) => f.endsWith('.html'));
const readPage = (file) => readFileSync(join(pagesDir, file), 'utf8');

// Column vectors really are written with a top and a bottom number, so these stay.
const TOP_BOTTOM_ALLOWED_PAGES = new Set(['vectors.html', 'transformations.html']);
const TOP_BOTTOM_ALLOWED_GLOSSARY_IDS = new Set(['column-vector', 'translation', 'vector']);

const TOP_BOTTOM_OF_A_FRACTION = /\b(top|bottom) (number|of the fraction|of a fraction)\b|top-heavy|\bon (the )?(top|bottom) of (the|a) fraction\b/i;

test('GCSE pages say numerator and denominator, not top and bottom number', () => {
  const found = [];
  for (const file of pageFiles) {
    if (TOP_BOTTOM_ALLOWED_PAGES.has(file)) continue;
    for (const [lineIndex, line] of readPage(file).split('\n').entries()) {
      const match = TOP_BOTTOM_OF_A_FRACTION.exec(line);
      if (match) found.push(`${file}:${lineIndex + 1}: ${match[0]}`);
    }
  }
  assert.deepEqual(found, []);
});

test('the glossary and term pictures say numerator and denominator, not top and bottom number', () => {
  const found = [];
  for (const entry of GLOSSARY) {
    if (TOP_BOTTOM_ALLOWED_GLOSSARY_IDS.has(entry.id)) continue;
    const text = JSON.stringify([entry.def, entry.example, entry.watch, entry.flip]);
    const match = TOP_BOTTOM_OF_A_FRACTION.exec(text);
    if (match) found.push(`${entry.id}: ${match[0]}`);
  }
  for (const sourceFile of ['term-figures.mjs', 'extensions.mjs', 'topics.mjs']) {
    const match = TOP_BOTTOM_OF_A_FRACTION.exec(readFileSync(join(root, 'src', 'book', sourceFile), 'utf8'));
    if (match) found.push(`${sourceFile}: ${match[0]}`);
  }
  assert.deepEqual(found, []);
});

test('top-heavy fraction survives only as a search name for improper fractions', () => {
  const improper = GLOSSARY.find((entry) => entry.id === 'improper-fraction');
  assert.ok(JSON.stringify(improper.aka).includes('top-heavy'));
  assert.ok(!/top-heavy/.test(improper.def));
});

// The words, numbers and unknowns of a sentence, with the markup and shorthands taken out:
// "Simplify {frac:12/18} fully." -> ["simplify", "12/18", "fully"].
function wordsOf(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{frac:([^}]+)\}/g, ' $1 ')
    .replace(/&minus;/g, ' minus ')
    .replace(/&times;/g, ' times ')
    .replace(/&divide;/g, ' divide ')
    .replace(/\+/g, ' plus ')
    .replace(/=/g, ' equals ')
    .replace(/&sup2;/g, '^2')
    .replace(/&[a-z0-9#]+;/g, ' ')
    .toLowerCase()
    .match(/[a-z0-9?^\/.]*[a-z0-9?^\/]/g) ?? [];
}

function firstSentence(html) {
  const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return plain.split(/(?<=[.?!])\s/)[0];
}

// Worked examples that are not the faded "now you finish it" ones, with the problem line each starts with.
function workedProblemLines(html) {
  const lines = [];
  for (const block of html.matchAll(/<div class="worked">\s*<h3>([^<]*)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
    lines.push({ heading: block[1], problem: firstSentence(block[2]) });
  }
  return lines;
}


const hasMathToken = (words) => words.some((word) => /[0-9?]/.test(word));
const sameWords = (a, b) => a.length === b.length && a.every((word, index) => word === b[index]);
const allWordsIn = (shorter, longer) => shorter.every((word) => longer.includes(word));

// A check question "repeats" a worked example when its first sentence is the worked example's problem line
// ("exact"), or when one sentence holds every word of the other, so adding "fully" or "Give your answer as
// a fraction" does not make it a new question ("contained").
function repeatedProblems(html, matches) {
  const repeats = [];
  const workedLines = workedProblemLines(html).map((line) => ({ ...line, words: wordsOf(line.problem) }));
  for (const question of html.matchAll(/<div class="q"[^>]*>\s*<p class="qtext"[^>]*>([\s\S]*?)<\/p>/g)) {
    const questionSentence = firstSentence(question[1]);
    const questionWords = wordsOf(questionSentence);
    for (const worked of workedLines) {
      const [shorter, longer] = worked.words.length <= questionWords.length ? [worked.words, questionWords] : [questionWords, worked.words];
      if (shorter.length >= 3 && hasMathToken(shorter) && matches(shorter, longer)) {
        repeats.push(`"${questionSentence.slice(0, 60)}" repeats the worked example "${worked.problem.slice(0, 50)}"`);
      }
    }
  }
  return repeats;
}

// Pages that still have a check question whose first sentence is a worked example's problem line, word for
// word, with how many. The review that found this fixed fractions.html only; every other page here needs its
// check questions changed to a different problem of the same kind (not the worked numbers again). The count
// may only go down: lower it, or remove the page, as each is fixed.
const REPEATS_STILL_TO_FIX = {
  'algebra-basics.html': 3,
  'algebraic-fractions.html': 7,
  'area-perimeter.html': 2,
  'averages.html': 1,
  'bearings.html': 2,
  'bounds.html': 4,
  'circles.html': 3,
  'compound-measures.html': 2,
  'conditional-probability.html': 2,
  'constructions-loci.html': 1,
  'direct-inverse-proportion.html': 3,
  'four-operations.html': 4,
  'indices.html': 2,
  'negative-numbers.html': 3,
  'order-of-operations.html': 1,
  'percentages.html': 1,
  'place-value.html': 1,
  'quadratic-equations.html': 1,
  'ratio.html': 1,
  'shapes-angles.html': 1,
  'surds.html': 1,
  'trigonometry.html': 2,
};

test('no page gets more check questions that repeat a worked example, and the known ones only go down', () => {
  const tooMany = [];
  for (const file of pageFiles) {
    const count = repeatedProblems(readPage(file), sameWords).length;
    const allowed = REPEATS_STILL_TO_FIX[file] ?? 0;
    if (count > allowed) tooMany.push(`${file}: ${count} repeats (allowed ${allowed})`);
    if (count < allowed) tooMany.push(`${file}: only ${count} repeats now, so lower its allowance from ${allowed}`);
  }
  assert.deepEqual(tooMany, []);
});

test('fractions.html check questions no longer copy their worked examples, even with extra words added', () => {
  const html = readPage('fractions.html');
  assert.ok(html.includes('<p class="qtext">Fill the gap: {frac:3/4} = {frac:?/20}.'));
  assert.ok(html.includes('<p class="qtext">Simplify {frac:18/24} fully.'));
  assert.deepEqual(repeatedProblems(html, sameWords), []);
  assert.deepEqual(repeatedProblems(html, allWordsIn), []);
});
