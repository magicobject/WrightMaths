// "I want to know more": the optional extension panel on a GCSE topic page.
// Plan: docs/gcse-extension-plan.md. Nothing in a panel is needed for the exam.
//
// One entry per topic id. The build (scripts/build.mjs) expands `{know-more}` on the
// topic's page from this entry, and fails on an unknown topic, a missing `next` reason
// for any topic this one unlocks, an unknown link target, or a page and entry that
// do not match (an entry with no `{know-more}` on the page, or the other way round).
//
//   deeper:   HTML paragraphs, one level beyond GCSE. {term:...} shorthands work.
//   next:     { topicId: 'why it builds on this' } for EVERY GCSE topic this one unlocks
//             (unlocks are derived from src/book/topics.mjs, so this is checked, not trusted).
//   also:     other GCSE topics, further on, that use it: [{ id, why }].
//   alevel:   A-level topics it leads to: [{ id, why }]. The A-level book is still a hidden
//             preview, so these are named but not linked until it is public.
//   subjects: where else it turns up: [{ subject, note }]. Every claim must be checkable.
//   puzzle:   { q, a } one optional thing to try, with a worked answer behind a button.
//
// No links to other websites: panels stay inside wrightmaths.uk (Greg, 29 Nov 2026).
// Every panel goes through the maths accuracy gate (someone other than its author checks it).

export const EXTENSIONS = {
  pythagoras: {
    deeper: `<p>Pythagoras works in three dimensions. The longest straight line inside a box measuring a by b by c is &radic;(a&sup2; + b&sup2; + c&sup2;): the theorem used twice.</p>
<p>It also gives the distance between two points on a grid. Mark every point exactly r from the origin and you draw a circle, so that circle's equation is x&sup2; + y&sup2; = r&sup2;.</p>
<p>There are infinitely many {term:pythagorean-triple|Pythagorean triples}, but no positive whole numbers fit a&sup3; + b&sup3; = c&sup3;, or any whole-number power above 2. That is Fermat's Last Theorem: it took more than 350 years to prove, until Andrew Wiles finished the proof in 1994.</p>`,
    next: {
      trigonometry: 'the same right-angled triangles, with the angles brought in.',
      solids: 'the slant height of a cone comes from a right-angled triangle inside it.',
    },
    also: [
      { id: 'sine-cosine-rules', why: 'the cosine rule is Pythagoras for any triangle; at 90 degrees its extra term is zero.' },
      { id: 'vectors', why: 'the length of a vector is found with Pythagoras.' },
    ],
    alevel: [
      { id: 'circles', why: 'the equation of a circle with any centre comes from the distance between two points.' },
      { id: 'trig-identities', why: 'sin²θ + cos²θ = 1 is Pythagoras in the unit circle (radius 1).' },
      { id: 'vectors-3d', why: 'distances in space use Pythagoras in three dimensions.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Two forces at right angles, for example 3 newtons and 4 newtons, combine into one force of 5 newtons.' },
      { subject: 'Building', note: 'Builders mark out 3, 4 and 5 lengths (or 60, 80 and 100 centimetres) to check that a corner is square.' },
      { subject: 'Geography', note: 'Walk 3 kilometres east and then 4 kilometres north, and on a map you are 5 kilometres from where you started.' },
    ],
    puzzle: {
      q: 'A box is 3 cm by 4 cm by 12 cm. How long is the longest straight stick that fits inside it?',
      a: 'Across the floor: 3&sup2; + 4&sup2; = 25, so the floor diagonal is 5 cm. Then up to the far top corner: 5&sup2; + 12&sup2; = 25 + 144 = 169, and &radic;169 = 13. The stick can be 13 cm long. In one step: &radic;(3&sup2; + 4&sup2; + 12&sup2;) = &radic;169 = 13.',
    },
  },

  fractions: {
    deeper: `<p>Every fraction is a decimal that either stops or repeats for ever. 1/4 = 0.25 stops; 1/3 = 0.333... and 1/7 = 0.142857142857... repeat. A fraction in its simplest form gives a stopping decimal exactly when its denominator has no prime factors except 2 and 5.</p>
<p>Some numbers cannot be written as a fraction at all. &radic;2 and &pi; are like this: their decimals go on for ever without repeating. They are called {term:irrational} numbers.</p>
<p>Between any two different fractions there is always another one: their mean is halfway between them. So there is no "next" fraction after 1/2, unlike the whole numbers, where 3 comes straight after 2.</p>
<p>The ancient Egyptians wrote fractions as sums of different unit fractions (fractions with a numerator of 1). For example, 3/4 = 1/2 + 1/4.</p>`,
    next: {
      percentages: 'a percentage is a fraction out of 100.',
      ratio: 'each part of a ratio is a fraction of the whole.',
      'rearranging-formulae': 'many formulae have fractions in them, and the same rules apply.',
      'probability-basics': 'probabilities can be written as fractions from 0 to 1, and you add and multiply them.',
      'algebraic-fractions': 'the same rules, with letters as well as numbers.',
    },
    also: [],
    alevel: [
      { id: 'algebraic-fractions', why: 'partial fractions run adding fractions backwards, splitting one fraction into simpler ones.' },
      { id: 'integration-fractions', why: 'splitting a fraction this way is what lets you integrate it.' },
    ],
    subjects: [
      { subject: 'Music', note: 'A note an octave higher vibrates twice as fast, a ratio of 2 to 1. In a perfect fifth the two notes vibrate in the ratio 3 to 2 (almost exactly, on a piano).' },
      { subject: 'Cooking', note: 'Scaling a recipe for 4 people up to 6 means multiplying every amount by 6/4, which is 3/2.' },
      { subject: 'Physics', note: 'The lens formula, 1/f = 1/u + 1/v, adds two fractions (f is the focal length, u the distance to the object, v the distance to the image).' },
    ],
    puzzle: {
      q: 'Find a fraction that is bigger than 1/3 and smaller than 1/2.',
      a: 'One answer is their mean. 1/3 + 1/2 = 2/6 + 3/6 = 5/6, and half of 5/6 is 5/12. So 5/12 works. There are infinitely many others: 2/5 = 0.4 works too.',
    },
  },

  sequences: {
    deeper: `<p>In a linear sequence you add the same amount each time. In a quadratic sequence the differences change, but the differences between the differences (the second differences) stay the same. In a geometric sequence you multiply by the same number each time: 3, 6, 12, 24, ...</p>
<p>In the Fibonacci sequence each term is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, 21, ... Divide each term by the one before it and the answers get closer and closer to the golden ratio, (1 + &radic;5) &divide; 2, about 1.618.</p>
<p>Adding up the terms of a sequence gives a series. A story told about the mathematician Carl Friedrich Gauss as a schoolboy is that he added 1 + 2 + 3 + ... + 100 in moments by pairing the numbers: 1 + 100, 2 + 99 and so on make 50 pairs of 101, which is 5050. Some series even go on for ever and still have a total: 1/2 + 1/4 + 1/8 + ... gets as close to 1 as you like.</p>`,
    next: {},
    also: [
      { id: 'percentage-change', why: 'each year is the year before times the same multiplier, so the values make a geometric sequence.' },
      { id: 'iteration', why: 'a sequence of better and better answers (when it works), each made from the one before.' },
    ],
    alevel: [
      { id: 'sequences', why: 'each term made from the one before (recurrence relations).' },
      { id: 'series-arithmetic', why: 'a formula for the total of a linear sequence: Gauss’s pairing trick, for any length.' },
      { id: 'series-geometric', why: 'adding up geometric sequences, including ones that go on for ever.' },
    ],
    subjects: [
      { subject: 'Money', note: 'Savings earning compound interest grow as a geometric sequence.' },
      { subject: 'Biology', note: 'In ideal conditions, bacteria that split in two every 20 minutes give 1, 2, 4, 8, ... cells: a geometric sequence.' },
      { subject: 'Nature', note: 'The numbers of spirals in sunflower heads and pine cones are often Fibonacci numbers.' },
    ],
    puzzle: {
      q: 'What comes next: 2, 6, 12, 20, 30, ...?',
      a: 'The differences are 4, 6, 8, 10, so the next difference is 12 and the next term is 42. The nth term is n(n + 1): 1 &times; 2, 2 &times; 3, 3 &times; 4, and so on, so the 6th term is 6 &times; 7 = 42.',
    },
  },
};
