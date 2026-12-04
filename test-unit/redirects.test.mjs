// The books moved from /books/ to /courses/ on 27 Nov 2026, then to mathscourses.uk on 4 Dec 2026.
// Old links and search results must keep working.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const rules = readFileSync(join(import.meta.dirname, '..', 'public', '_redirects'), 'utf8').trim().split(/\r?\n/); // Windows checkouts turn the file's line endings into CRLF

const NEW_HOME = 'https://mathscourses.uk';

test('every old /books, /courses and /teachers address sends a permanent redirect to mathscourses.uk', () => {
  for (const rule of [
    `/books ${NEW_HOME}/courses/ 301`,
    `/books/ ${NEW_HOME}/courses/ 301`,
    `/books/* ${NEW_HOME}/courses/:splat 301`,
    `/courses ${NEW_HOME}/courses/ 301`,
    `/courses/* ${NEW_HOME}/courses/:splat 301`,
    `/teachers ${NEW_HOME}/teachers.html 301`,
    `/teachers.html ${NEW_HOME}/teachers.html 301`,
  ]) assert.ok(rules.includes(rule), `missing: ${rule}`);
});
