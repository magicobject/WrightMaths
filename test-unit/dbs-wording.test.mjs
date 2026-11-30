// Greg, 1 Dec 2026: the books do not mention his DBS check themselves; they point to the Safeguarding page, which does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

test('no book page (courses) mentions the DBS check; parents pages link to Safeguarding instead', () => {
  const pages = [...filesUnder('src/pages/courses'), ...filesUnder('src/book')].filter((f) => /\.(html|mjs)$/.test(f));
  const mentions = pages.filter((f) => /\bDBS\b/i.test(readFileSync(f, 'utf8')));
  assert.deepEqual(mentions, []);
  for (const f of ['src/pages/courses/gcse/parents.html', 'src/pages/courses/ks2/parents.html']) {
    assert.match(readFileSync(f, 'utf8'), /href="\.\.\/\.\.\/safeguarding\.html"/, f);
  }
});
