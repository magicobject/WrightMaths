#!/usr/bin/env node
// `npm run test:changed`: the tests the changed files need. The Stop hook (mediawright-ops/claude/hooks/stop-gate.mjs)
// runs this after a reply and passes the changed files in MW_CHANGED_FILES, one per line. The full suite (`npm test`,
// about 15 minutes) still runs before every push: see CLAUDE.md.
//   - only docs or Markdown changed: nothing to run
//   - only KS2 files changed: build, the KS2 unit tests and `playwright test ks2`
//   - anything else, or no list: the full suite
import { spawnSync } from 'node:child_process';

const files = (process.env.MW_CHANGED_FILES ?? '').split('\n').map((f) => f.trim().replace(/\\/g, '/')).filter(Boolean);
const isDoc = (f) => f.startsWith('docs/') || (f.endsWith('.md') && !f.startsWith('public/') && !f.startsWith('src/'));
const isKs2 = (f) => /^(src\/book\/ks2\/|scripts\/build-ks2\.mjs$|public\/css\/ks2\.css$|public\/js\/ks2\.mjs$|test\/ks2-|test-unit\/ks2)/.test(f);

const sh = (cmd) => {
  console.log(`> ${cmd}`);
  const r = spawnSync(cmd, { shell: true, stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const code = files.filter((f) => !isDoc(f));
if (files.length && code.length === 0) {
  console.log('test:changed: only docs changed, no tests to run.');
} else if (code.length && code.every(isKs2)) {
  console.log('test:changed: only KS2 files changed, running the KS2 tests.');
  sh('node scripts/build.mjs');
  sh('node --test test-unit/ks2.test.mjs');
  sh('npx playwright test ks2');
} else {
  console.log('test:changed: running the full suite.');
  sh('npm test');
}
