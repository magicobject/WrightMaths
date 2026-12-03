// "I want to know more" panel for this unit (plan: docs/extension-plan.md).
export const MORE = {
  deeper: `<p>An {term:equation|equation} is like a balance. Whatever you do to one side, you do to the other, and it stays balanced. That is why {term:inverse-operation|inverse operations} work.</p>
<p>An equation can have one solution, no solution or many. The equation {nb:x + 1 = x + 2} has no solution, because no number is both 1 less and 2 less than the same number. The equation {nb:x + x = 2x} is true for every number.</p>
<p>The word "algebra" comes from the Arabic word al-jabr, in the title of a book written in the ninth century by the scholar al-Khwarizmi. Many historians think the word was used for moving a term from one side of an equation to the other.</p>`,
  next: {
    'y8-equations-both-sides': 'it solves equations with letters on both sides.',
    'y8-sequences-nth': 'solving an equation tells you which term of a sequence has a given value.',
    'y8-straight-line-graphs': 'solving an equation tells you where a graph reaches a certain value.',
    'y7-polygons': 'an unknown angle can be found by writing an equation and solving it.',
  },
  gcse: [
    { id: 'solving-equations', why: 'GCSE solves equations with brackets, fractions and letters on both sides.' },
  ],
  subjects: [
    { subject: 'Money', note: 'Working out how many weeks you need to save for something is an equation to solve.' },
    { subject: 'Science', note: 'A formula such as speed = distance &divide; time can be used to find an unknown time or distance.' },
    { subject: 'Games', note: 'Working out how many more points you need to reach a target is a one-step or two-step equation.' },
  ],
  puzzle: {
    q: `<p>Ravi says: "I think of a number, double it, add 6 and halve the answer. I get 2 more than my number." Try some numbers. Can you find Ravi's number?</p>`,
    hint: 'Call his number n. Write the steps in order, then say what the result is.',
    a: `No number works. Doubling n gives 2n. Adding 6 gives {nb:2n + 6}. Halving gives {nb:n + 3}. The result is always 3 more than n, never 2 more. Solving {nb:n + 3 = n + 2} would need {nb:3 = 2}, which is false, so there is no solution.`,
  },
};
