// "I want to know more": the optional extension panel on an A-level topic page (it is titled "Beyond the specification").
// Plan: docs/extension-plan.md. Nothing in a panel is needed for the exam.
//
// One entry per topic id. The build (scripts/build-alevel.mjs) expands `{know-more}` on the topic's page from the
// entry, and fails on an unknown topic, a field the A-level profile does not allow, an unknown link target, or a page
// and entry that do not match. While the course is being written (ENFORCE_COVERAGE is false) a topic may have no panel;
// the final batch turns the flag on so that a live topic with no panel fails the build.
//
//   deeper:     HTML paragraphs, one level beyond the A-level specification. {term:...} shorthands work.
//   next:       { topicId: 'why it builds on this' } for A-level topics this one unlocks (checked against the topic graph).
//   further:    [{ name, why }] topics from Further Maths, as plain text (no links: that course is not in this book).
//   university: [{ name, why }] where it appears in a degree, as plain text.
//   subjects:   [{ subject, note }] where else it turns up. Every claim must be checkable.
//   puzzle:     { q, a } one thing to try, with a worked answer behind a button. Not question markup.
//   gcse:       optional [{ id, why }] back-links to the GCSE topics this builds on (the GCSE book is public, so these link).
//
// No links to other websites: panels stay inside wrightmaths.uk (Greg, 29 Nov 2026).
// Every panel goes through the maths accuracy gate (someone other than its author checks it).

export const ENFORCE_COVERAGE = false;

export const EXTENSIONS = {};
