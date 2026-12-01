// A question that asks for the letters A and B in order must key them as "A=2,B=3" or "(2,3)", never as a bare
// comma list or "2 and 3": the answer checker reads a bare list without regard to order, so the order would
// not be checked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(import.meta.dirname, '..', 'src', 'pages', 'courses', 'a-level');

test('every A-level question that asks for labelled A and B has only labelled or bracketed keys', () => {
  const problems = [];
  let asking = 0;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
    const source = readFileSync(join(dir, file), 'utf8');
    for (const block of source.split(/(?=<div class="q")/).filter((b) => b.startsWith('<div class="q"'))) {
      const text = /<p class="qtext">([\s\S]*?)<\/p>/.exec(block)?.[1] ?? '';
      if (!/Type A and B in that order/.test(text)) continue;
      asking += 1;
      const keys = [/data-answers="([^"]*)"/.exec(block)?.[1] ?? '', ...[...block.matchAll(/data-if="([^"]*)"/g)].map((m) => m[1])].flatMap((a) => a.split(';'));
      for (const key of keys) if (!/^\s*(A\s*=|\()/.test(key)) problems.push(`${file}: "${key}" is a bare list`);
    }
  }
  assert.ok(asking >= 3, `found ${asking} questions asking for A and B`);
  assert.deepEqual(problems, []);
});
