#!/usr/bin/env node
// `npm run test:changed`: the tests the changed files need. The Stop hook (mediawright-ops/claude/hooks/stop-gate.mjs)
// runs this after a reply and passes the changed files in MW_CHANGED_FILES, one per line. The full suite (`npm test`,
// about 15 minutes) still runs before every push: see CLAUDE.md.
//   - only docs or Markdown changed: nothing to run
//   - only KS2 files changed: build, the KS2 unit tests and `playwright test ks2`
//   - only KS3 files changed: build, the KS3 unit tests and `playwright test ks3`
//   - only A-level topic pages (or their specs) changed: build, unit tests, those topics' specs and the shared A-level specs
//   - only GCSE book pages changed: build, unit tests and the GCSE book specs
//   - anything else, or no list: the full suite
// Only one run at a time per checkout family: a lock in the shared .git folder makes a second run wait (two runs
// on one port killed each other, and two runs at once overload the laptop).
import { spawnSync, execSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const gitCommonDir = execSync('git rev-parse --git-common-dir', { encoding: 'utf8' }).trim();
const lockDir = join(gitCommonDir, 'wm-test-lock');
const staleLockMs = 45 * 60_000;
const waitStartMs = Date.now();
for (;;) {
  try { mkdirSync(lockDir); break; } catch {
    if (existsSync(lockDir) && Date.now() - statSync(lockDir).mtimeMs > staleLockMs) { rmSync(lockDir, { recursive: true, force: true }); continue; }
    if (Date.now() - waitStartMs > 30 * 60_000) { console.error('test:changed: another test run held the lock for 30 minutes.'); process.exit(1); }
    if (Date.now() - waitStartMs < 1000) console.log('test:changed: another test run is going; waiting for it to finish.');
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5000);
  }
}
const releaseLock = () => rmSync(lockDir, { recursive: true, force: true });
process.on('exit', releaseLock);
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => process.exit(130));

const files = (process.env.MW_CHANGED_FILES ?? '').split('\n').map((f) => f.trim().replace(/\\/g, '/')).filter(Boolean);
const isDoc = (f) => f.startsWith('docs/') || (f.endsWith('.md') && !f.startsWith('public/') && !f.startsWith('src/'));
const isKs2 = (f) => /^(src\/book\/ks2\/|scripts\/build-ks2\.mjs$|public\/css\/ks2\.css$|public\/js\/ks2\.mjs$|test\/ks2-|test-unit\/ks2)/.test(f);
const isKs3 = (f) => /^(src\/book\/ks3\/|src\/pages\/courses\/ks3\/|scripts\/build-ks3\.mjs$|public\/css\/ks3\.css$|public\/js\/ks3\.mjs$|test\/ks3-|test-unit\/ks3)/.test(f);

const sh = (cmd) => {
  console.log(`> ${cmd}`);
  if (cmd === 'node scripts/build.mjs') process.env.WM_ALREADY_BUILT = '1'; // the Playwright server then skips its own build
  const r = spawnSync(cmd, { shell: true, stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const alevelTopicOf = (f) => f.match(/^(?:src\/pages\/courses\/a-level\/|test\/alevel-)([a-z0-9-]+)\.(?:html|spec\.ts)$/)?.[1];
const sharedAlevelSpecs = ['alevel-book', 'alevel-structure', 'alevel-layout', 'alevel-language', 'alevel-mc', 'alevel-key', 'alevel-math-fit'];
const isGcsePage = (f) => /^src\/pages\/courses\/gcse\/[a-z0-9-]+\.html$/.test(f);

const code = files.filter((f) => !isDoc(f));
if (files.length && code.length === 0) {
  console.log('test:changed: only docs changed, no tests to run.');
} else if (code.length && code.every(isKs2)) {
  console.log('test:changed: only KS2 files changed, running the KS2 tests.');
  sh('node scripts/build.mjs');
  sh('node --test test-unit/ks2.test.mjs');
  sh('npx playwright test ks2');
} else if (code.length && code.every(isKs3)) {
  console.log('test:changed: only KS3 files changed, running the KS3 tests.');
  sh('node scripts/build.mjs');
  sh('node --test test-unit/ks3.test.mjs');
  sh('npx playwright test ks3');
} else if (code.length && code.every((f) => alevelTopicOf(f))) {
  const topicSpecs = [...new Set(code.map(alevelTopicOf))]
    .map((topic) => `alevel-${topic}`)
    .filter((spec) => existsSync(`test/${spec}.spec.ts`));
  const specs = [...new Set([...topicSpecs, ...sharedAlevelSpecs])];
  console.log(`test:changed: only A-level topic pages changed, running ${specs.join(', ')}.`);
  sh('node scripts/build.mjs');
  sh('node --test test-unit/*.test.mjs');
  sh(`npx playwright test ${specs.map((spec) => `test/${spec}.spec.ts`).join(' ')}`);
} else if (code.length && code.every(isGcsePage)) {
  console.log('test:changed: only GCSE book pages changed, running the GCSE book specs.');
  sh('node scripts/build.mjs');
  sh('node --test test-unit/*.test.mjs');
  sh('npx playwright test test/book.spec.ts test/book-search.spec.ts');
} else {
  console.log('test:changed: running the full suite.');
  sh('npm test');
}
