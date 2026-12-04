// Pure helpers for building the Further Pure book (public/courses/further-pure/). No file I/O here, so
// test-unit/further.test.mjs can exercise every function directly. The build itself is scripts/build-further.mjs.

/**
 * The checks on the topic list that buildGraph does not make (it checks ids, prerequisites and cycles).
 * Throws on the first problem, naming the topic.
 * @param {{ id: string, strand: string, part: number, flip: string, boards?: string[] }[]} topics
 * @param {{ strands: Record<string, unknown>, parts: Record<string, unknown>, boards: Record<string, unknown> }} vocabulary
 */
export function validateFurtherTopics(topics, { strands, parts, boards }) {
  for (const topic of topics) {
    if (!(topic.strand in strands)) throw new Error(`further topics: "${topic.id}" has unknown strand "${topic.strand}"`);
    if (!(String(topic.part) in parts)) throw new Error(`further topics: "${topic.id}" has part ${topic.part}, which is not one of ${Object.keys(parts).join(', ')}`);
    if (!topic.flip) throw new Error(`further topics: "${topic.id}" has no flip line`);
    const topicBoards = topic.boards ?? [];
    if (topic.part === 3 && topicBoards.length === 0) throw new Error(`further topics: Part 3 topic "${topic.id}" needs boards`);
    if (topic.part !== 3 && topicBoards.length > 0) throw new Error(`further topics: "${topic.id}" is not in Part 3, so it has no boards`);
    for (const board of topicBoards) {
      if (!(board in boards)) throw new Error(`further topics: "${topic.id}" names unknown board "${board}"`);
    }
  }
}

/**
 * A page file with no topic is almost always a misspelt id, and the build would silently skip it.
 * @param {string[]} pageIds file names without `.html`
 * @param {Iterable<string>} topicIds
 * @param {Iterable<string>} otherPageIds pages that are not topics (the hub and the like)
 */
export function checkEveryPageHasATopic(pageIds, topicIds, otherPageIds = []) {
  const known = new Set([...topicIds, ...otherPageIds]);
  const orphan = pageIds.find((id) => !known.has(id));
  if (orphan) throw new Error(`further pages: "${orphan}.html" has no topic in src/book/further/topics.mjs`);
}

/**
 * How a prerequisite in another book is looked up: `al:<id>` against the A-level topic list. The link is only given
 * when the A-level page is live, so a "needs" line never points at a page that does not exist.
 * @param {{ id: string, title: string }[]} alevelTopics
 * @param {(id: string) => boolean} isAlevelPageLive
 */
export function makeExternalResolver(alevelTopics, isAlevelPageLive) {
  const titles = new Map(alevelTopics.map((topic) => [topic.id, topic.title]));
  return (book, id) => {
    if (book !== 'al' || !titles.has(id)) return undefined;
    return { title: titles.get(id), bookLabel: 'A-level', ...(isAlevelPageLive(id) ? { href: `../a-level/${id}.html` } : {}) };
  };
}

/**
 * A plain list of one part's topics for the hub (it works without the pyramid and without JavaScript).
 * @param {number} part
 * @param {Map<string, { id: string, title: string, part: number, strand: string, strandName: string, status: string }>} graph
 */
export function renderPartList(part, graph) {
  const items = [...graph.values()].filter((topic) => topic.part === part).map((topic) => {
    const chip = `<span class="chip chip-${topic.strand}">${topic.strandName}</span>`;
    return topic.status === 'live'
      ? `<li><a href="${topic.id}.html">${topic.title}</a> ${chip}</li>`
      : `<li>${topic.title} ${chip} <span class="soon">coming soon</span></li>`;
  }).join('\n        ');
  return `<ul class="year-list" aria-label="Part ${part} topics">\n        ${items}\n      </ul>`;
}
