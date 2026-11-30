# KS2 book backlog

Work top to bottom. Tick when merged. Plan: [ks2-plan.md](ks2-plan.md).

## Todo
2. [x] `docs/ks2-syllabus.md`: 115 missions with `needs`, checked by a second agent (30 Nov 2026).
3. [ ] Design (draft in `docs/ks2-design.md`; ux-designer review once a mission page exists): characters, year colours (WCAG AA computed), mission page mock at 320px and desktop, light/dark; ux-designer review.
4. [x] Engine: `scripts/build-ks2.mjs`, `src/book/ks2/load.mjs` (missions and glossary derived from folders), 115 mission folders, `public/css/ks2.css`, `wm-ks2-v1` progress (via `data-book-id`), public hub at `/courses/ks2/` with every mission as a placeholder, in sitemap, linked from Courses.
4a. [ ] Audio on/off switch in the header (with the first recorded mission, item 8). Pages are `data-audio="off"` until then.
5. [x] First tests: `test-unit/ks2.test.mjs` (graph, years, strands, glossary) and `test/ks2-book.spec.ts` (public, every mission shown, no third-party requests, axe light and dark, 320px), page list derived from folders. (A 4-worker local cap was tried and dropped: the full suite then outruns the Stop hook's 9-minute limit. Greg's call; see the PR.)
5b. [ ] With the first live mission: page minimums, MC rules and answer-in-solution as Node unit tests; axe in open states; build-once in `npm test`.
5a. [ ] Recordings review page for KS2 (noindex), listing every clip with its text.
6. [ ] Manipulatives core: counters, base-10 blocks, place-value chart, number line, fraction bar, bar model. Keyboard + screen-reader operable, each with a spec.
7. [ ] Tap/drag answer types and big number pad.
8. [ ] Pilot: Year 3 Number & place value (4–5 missions), audio recorded, maths check, tester + ux review.
9. [ ] Fix pilot findings; write `docs/ks2-authoring.md`.
10. [ ] Roll out Y3 remaining strands.
11. [ ] Y4 (incl. times-tables gym).
12. [ ] Y5.
13. [ ] Y6 incl. ratio, algebra, SATs-style arithmetic and reasoning practice.
14. [ ] Parent/teacher pages and noindex answer keys per year.
15. [ ] Stickers / map / gentle celebrations polish; reduced-motion check.
16. [ ] Link KS2 → GCSE base layer ("ready for secondary").

## Done
- [x] Greg's answers and A-level test lessons recorded in the plan (30 Nov 2026).
- [x] Plan and backlog drafted (30 Nov 2026).
