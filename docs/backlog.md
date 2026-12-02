# Backlog (written 30 Nov 2026)

Everything still to do, in the order I would do it. "PR" numbers are `magicobject/WrightMaths`. Items marked **Greg** need a decision or a merge from Greg. Where something has a plan document, the plan is the detail and this is only the list.

## 0. In flight

| What | State |
|---|---|
| "A-level Year 2 review fixes" (two stages) | From the independent whole-Year-2 review. Stage 1 (parametric area lesson, hub copy, prerequisite test) and stage 2 (descriptions, three more mixed questions, "Practise it with" links, guide labels, docs). |
| Test-suite pressure and layout-spec conflicts | Investigated: see [test-suite-investigation.md](test-suite-investigation.md). Fixes proposed in section 5 below. |

## 1. A-level Pure, Year 2: complete (47 topics in all, all live)

All 26 Year 2 topics, the eight Mixed problems pages (each question names the topics it uses) and the Proofs index are live, and the whole-Year-2 review has been done. The status and the batches are in [alevel-pure-y2-plan.md](alevel-pure-y2-plan.md).

Next programme item: **challenge and extension material on the topic pages**, which gives students who finish early something harder than the exam-style section.

### Known gaps in finished Year 2 pages (small follow-up PRs, not blockers)

- Corrections applied after the last independent look and **not independently re-checked**: #152's exam wheel change (14 m, answer 6 or 18); #154, #155, #156 final fixes; #148's second round; #135, #136, #137, #138 first-round fixes. Worth one sweep by a fresh reviewer per page when there is capacity.
- **Board claims rest on the syllabus doc, not the booklets.** The AQA and Edexcel formula booklets could not be downloaded in any session (URLs return HTML or 404). Every `[Given]` claim for those two boards is inferred from the specification's "formulae to learn" lists. Someone should open both booklets by hand and check: sum formulae, tan kx, sec/cosec/cot, quotient rule, Newton-Raphson, addition formulae, trapezium rule, sec² kx. Record the answers in `docs/alevel-pure-syllabus.md` section 5.
- `parametric`: the lesson 4 text says to draw the direction arrow, but no figure has arrowheads. Add them to `parametric-sketch` (and the points, circle and wheel figures).
- `differentiation-rules`: figure marks were dropped so automatic label placement could succeed (flat tangent on the sec figure, asymptotes drawn only in their upper part). Check by eye.
- New figure styles that no `ux-designer` has seen: mapping diagrams, the function-machine chain, number-line validity pictures in binomial-general, cobweb-out with an asymptote, hatched strip figures, the 3D cuboid and pyramid.
- **Step-through figure not built.** The Year 2 plan describes one optional step-through control per figure; the figures are static.
- **Mixed pages have no teacher answer keys** (the topic pages have `key/` pages for teachers; the eight Mixed pages do not).
- **The "mixed-area twice per topic" rule is untested.** The plan says each topic's exam-style section uses mixed-area questions at least twice, but no test counts them across all 26 topics.
- Rendered-page checks nobody has done: screen-reader reading of `{m:...}` ellipses, forced colours on the new figures, 200% zoom on the calculator sheet.

## 2. Decisions waiting for Greg

1. **Calculator has no e^x key.** Pages now say "use your own calculator's e^x key". Add an `eˣ` (and `e`) key to the on-page scientific calculator? (Small engine change.)
2. **Typed labels.** The checker accepts `S_5=1060` when `S_10` was asked only if the question text uses that name; otherwise it now rejects. Is the current rule right, or must the label always match the question exactly?
3. **Faded examples and the "no repeated number" rule.** The tests stop practice and exam keys repeating a worked example. Should faded-example blanks follow the same rule? (Currently only partly enforced.)
4. **Phone calculator sheet** covers the answer box while open. Accept, or move the icon into the Check row on phones (bigger change)?
5. **Ellipse in `parametric`** is labelled Extra (no board names it). Keep?
6. **Lesson 8 in `modulus`** (two moduli, squaring) is OCR-only. It is labelled "Extra for AQA and Edexcel". Keep?
7. **`gate` as a required status check on `main`.** Pre-authorised (it only tightens security), not yet done. One setting; do at the end of Year 2.

## 3. Answer checker (`public/js/book-answer.mjs`)

Open items listed in the body of #153:

- **D4** (pre-existing): a unit the question mentions is not told apart from the unit it asks for, so `150 hours` is accepted for "Change 2.5 hours into minutes".
- **D5**: in exact mode a function argument with letters is compared by value, so `14cos(3x+4x)` is accepted for `14cos(7x)`. Comparing arguments as written would also reject `ln(-4+x)` for `ln(x-4)`; needs a careful design.
- `R=05` is read as `R=5` in value mode.
- Two `exp-modelling` time questions (keys 5.49 and 24.8) reject an invented unit, which is correct, but should say the unit is not needed.
- Value mode does not use `sameAlgebra`: `(1-x)^2` for `(x-1)^2` works in exact mode only.
- `5/6π` is read as `5π/6`; documented, not ambiguous in any current key.
- A third independent review of the whole checker was **not** done (two were). Consider one regression sweep after the next large change.
- `e^x`, `ln|x|` typing: students must type `ln|x|`; `ln(abs(x))` is not accepted.

## 4. Further Pure Maths (an online course; plan merged as #143)

Decisions already made (Greg, 29 Nov): called "Further Pure Maths"; an online course, not a book; public topic by topic; Part 3 (the extensions) is built, and each extension page says which boards need it; no print edition; Part 1 is the AS core; extension order does not matter; notation sinh⁻¹.

Work, from `docs/further-pure-plan.md` (14 batches, 62 topics):

1. **Engine first** (architect review before building): prerequisites that point into the A-level graph (`al:<id>`); a complex-number answer mode (a + bi in any order, (r, θ) pairs); a matrix answer grid (reuse the typed-gap code); `mat()` and `det()` maths markup; `argand()`, `polar()` and `transform()` figures on `plane()`; static isometric 3D figures for lines and planes; no matrix or complex modes in the on-page calculator.
2. **Pilot topics:** `complex-arithmetic`, `matrices-arithmetic`, `induction`.
3. `src/book/further/topics.mjs` with all topics planned, the build checks, a hub page like the A-level one (hidden preview mechanism, listed topic by topic), `data-audio="off"` etc.
4. Then batches 2 to 14 in dependency order.
5. Several Further Year 1 topics need A-level Year 2 topics (compound angles, series, 3D vectors): these are now live, so the plan's "move them earlier" note is done.
6. Open verification items in `docs/further-pure-syllabus.md` (the ◇ marks): the Edexcel formula booklet, OCR's AS/A split, MEI's AS spec and some garbled MEI codes, AQA D11 modulus bars, AQA discrete group-theory code split, whether Edexcel Issue 4 is the newest.
7. MEI is withdrawing its Further Pure with Technology paper (last exam summer 2028): decide whether to cover it.

## 5. Test suite and repo hygiene (from the investigation)

Detail and numbers in [test-suite-investigation.md](test-suite-investigation.md). Proposed order:

1. **Stop the shared-list conflicts**: derive `FIGURES_CHECKED`, `ALEVEL_TOPICS` and the live flag from the topic data instead of hand-edited lists (one PR; removes about 90 % of the merge conflicts).
2. **Stop running the full suite in the Stop hook for every dirty worktree** and in every agent, or make it run once per branch tip.
3. **Make `npm test` build once, not twice.**
4. **Fix the two heaviest tests** (`alevel-modulus` brute-force tests) and the glossary axe checks.
5. **Cap Playwright workers** and add a "quick" and a "full" script.
6. Flaky under load, to be hardened: `alevel-calculator.spec.ts:210` (phone sheet), `book.spec.ts` internal-link crawl (timeout 3 min), axe timeouts, the `config.webServer` 90 s start-up.
7. The hand-kept `?m=` cache-bust numbers in `book.mjs` and `book-blanks.mjs` conflict whenever two PRs touch the engine; make the token automatic (a build hash).
8. Clean up the merged agent worktrees under `.claude/worktrees` (about 40 folders) and the stale local branches; `.claude/worktrees` is large and every folder holds its own `node_modules`.
9. `secret-guard` blocks commands containing globs such as `test-unit/*.test.mjs` or some `sed`/`python` strings: it has cost several retries. Tighten its matching so only real secret-file names trip it (Greg's call: it is a safety hook).
10. `tsc --noEmit` reports errors in older specs (TS7016, TS2307: `.mjs` imports without declarations). Add a `.d.mts` shim or `allowJs` so typecheck is useful.

## 6. Other plans that exist but have not been started

- `docs/gcse-extension-plan.md` — the GCSE "I want to know more" panels: pilot done (#144, three pages); the rest of the pages still to do, and the panels' link rule (stay inside wrightmaths.uk) is in (#158).
- `docs/gcse-lesson-plans-plan.md` — teacher lesson plans.
- `docs/university-bridge-plan.md` and `docs/entrance-exam-bridge-plan.md` — bridge courses above A-level (Year 2 and Further Pure are the prerequisite).
- `docs/print-edition.md` — GCSE print edition; A-level and Further Pure have no print edition by decision.
- Proofread passes for the GCSE book (`gcse-proofread-2026-11-26.md`, `proofread-gcse-2026-11-25.md`).
- A hub-level "where am I" tracker for students (progress is kept in `wm-a-level-v1`; nothing shows overall progress across Year 1, Year 2 and Further).

## 7. Housekeeping

- Memory notes: the "draft PRs until gate passes" rule is recorded; record the new learnings (see `docs/alevel-book-authoring.md` and the Year 2 brief): hints never give answers, no practice number repeats a worked example, escape `<` `>` in `data-*`, value mode for keys with `ln`/`sin`/`e^`, the calculator is one floating icon.
- The agents' common brief lives only in a scratch folder (`y2brief.txt`). Move it into `docs/` so a future session can use it. It already holds about 40 lessons from review rounds.
- Review process: roughly every topic needed two independent review rounds, and the second round still found real errors (wrong claims, repeated numbers, wrong keys). Budget for it; the first-draft agents reach their turn limit before reporting, so ask for the report earlier.

## GCSE: check questions that repeat a worked example (found 2 Dec 2026)

The independent review found that fractions.html checked students on the same numbers as its worked examples. That page is fixed, and so are four-operations, indices, negative-numbers, order-of-operations, percentages, place-value, quadratic-equations, ratio, surds and trigonometry (batch B, 2 Dec 2026; their new questions need recordings). The pages in the table below have check questions whose first sentence is a worked example's problem line, word for word. Each needs a different problem of the same kind (new numbers, key, slips and recordings). `test-unit/book-review-fixes.test.mjs` holds the counts in `REPEATS_STILL_TO_FIX`; they may only go down, so lower each as it is fixed.

| Page | Repeats |
|---|---|
| algebra-basics | 3 |
| algebraic-fractions | 7 |
| area-perimeter | 2 |
| averages | 1 |
| bearings | 2 |
| bounds | 4 |
| circles | 3 |
| compound-measures | 2 |
| conditional-probability | 2 |
| constructions-loci | 1 |
| direct-inverse-proportion | 3 |
| shapes-angles | 1 |
