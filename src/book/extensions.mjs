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

  'place-value': {
    deeper: `<p>Our number system has ten {term:digit|digits}, 0 to 9, and each place is worth ten times the place to its right. That is called base 10. The zero is what makes it work: it holds a place open, so that 305 and 35 are different numbers.</p>
<p>Nothing special happens at ten. Computers count in base 2 (binary), where the places are worth 1, 2, 4, 8, 16 and so on, and the only digits are 0 and 1. The number 13 is 8 + 4 + 1, so in binary it is 1101.</p>
<p>The ancient Babylonians counted in base 60, and many people think that is why we still have 60 seconds in a minute and 60 minutes in an hour.</p>`,
    next: {
      'four-operations': 'column addition, subtraction and multiplication work place by place, carrying and exchanging between places.',
      bounds: 'a number rounded to a given place could have started anywhere in a range, and the place tells you how wide the range is.',
    },
    also: [
      { id: 'fractions', why: 'tenths, hundredths and thousandths are the places after the decimal point, and each one is a fraction.' },
      { id: 'indices', why: 'the places are worth 1, 10, 100, 1000 and so on, which are powers of 10.' },
    ],
    alevel: [
      { id: 'exponentials-logs', why: 'the number of digits in a whole number n is the whole-number part of log<sub>10</sub> n, plus 1.' },
      { id: 'indices-surds', why: 'the laws of powers you meet there are the rules behind multiplying by 10, 100 and 1000.' },
    ],
    subjects: [
      { subject: 'Computing', note: 'Everything stored on a computer is a long string of binary digits.' },
      { subject: 'Science', note: 'The metric prefixes are places: kilo means 1000 times as much, and milli means one thousandth.' },
      { subject: 'Time', note: 'Hours, minutes and seconds count in 60s, not 10s, so adding times needs a different carry.' },
    ],
    puzzle: {
      q: 'Write 25 in binary, using only the digits 0 and 1 and places worth 1, 2, 4, 8, 16.',
      a: 'Take the biggest place that fits: 16 (25 &minus; 16 = 9). Then 8 (9 &minus; 8 = 1). Then 1. So 25 = 16 + 8 + 1, which is one 16, one 8, no 4, no 2 and one 1: 11001.',
    },
  },

  'four-operations': {
    deeper: `<p>The four operations come in pairs that undo each other: adding and subtracting, multiplying and dividing. Multiplying is repeated adding (4 &times; 3 is 3 + 3 + 3 + 3), and dividing can be seen as repeated subtracting.</p>
<p>Adding and multiplying do not care about order: 3 + 5 = 5 + 3 and 3 &times; 5 = 5 &times; 3. Subtracting and dividing do: 5 &minus; 3 is not 3 &minus; 5. Multiplying also spreads over adding, which is why 7 &times; 13 = 7 &times; 10 + 7 &times; 3 = 70 + 21 = 91. This one idea is behind column multiplication and expanding brackets.</p>
<p>You cannot divide by zero. 6 &divide; 0 would need a number that gives 6 when multiplied by 0, and anything multiplied by 0 gives 0.</p>`,
    next: {
      'negative-numbers': 'subtracting a bigger number from a smaller one takes you below zero.',
      'order-of-operations': 'a calculation that mixes several operations needs an agreed order.',
      'factors-multiples': 'factors come from multiplying and dividing, and multiples from the times tables.',
      'shapes-angles': 'angles on a straight line add to 180 degrees, and you subtract to find the missing one.',
      fractions: 'a fraction is a division, and working with fractions uses all four operations.',
      'area-perimeter': 'perimeter adds up lengths, and area multiplies them.',
      averages: 'the mean adds up the values and then divides.',
      bounds: 'the bounds of a sum, difference, product or quotient each need a different pairing of upper and lower bounds.',
    },
    also: [
      { id: 'indices', why: 'a power is repeated multiplying, written in a shorter way.' },
    ],
    alevel: [
      { id: 'polynomials', why: 'long division of whole numbers becomes long division of polynomials, with the same steps.' },
    ],
    subjects: [
      { subject: 'Money', note: 'Change from a 20 pound note for something costing 13.45 pounds is a subtraction: 20 &minus; 13.45 = 6.55.' },
      { subject: 'Science', note: 'Speed is distance divided by time, so 150 kilometres in 3 hours is 150 &divide; 3 = 50 kilometres per hour.' },
      { subject: 'Computing', note: 'Most programming languages write the four operations as +, -, * and /.' },
    ],
    puzzle: {
      q: 'Work out 99 &times; 17 in your head.',
      a: '99 is 100 &minus; 1, so 99 &times; 17 is 100 &times; 17 &minus; 1 &times; 17 = 1700 &minus; 17 = 1683. Multiplying spreads over subtracting in the same way as over adding.',
    },
  },

  'negative-numbers': {
    deeper: `<p>Why is a negative times a negative a positive? Look at a pattern. 3 &times; (&minus;2) = &minus;6, 2 &times; (&minus;2) = &minus;4, 1 &times; (&minus;2) = &minus;2, 0 &times; (&minus;2) = 0. Each answer goes up by 2 as the first number goes down by 1. Keep the pattern going and (&minus;1) &times; (&minus;2) has to be 2.</p>
<p>The size of a negative number, ignoring the sign, is its distance from zero on the {term:number-line|number line}. That is why &minus;5 and 5 are both 5 steps from zero.</p>
<p>No number on the number line squares to give a negative, because a positive times a positive and a negative times a negative are both positive. Mathematicians made up a new number, called i, with i&sup2; = &minus;1. It sounds like a game, but engineers use these numbers to work with electrical signals.</p>`,
    next: {
      'algebra-basics': 'letters can stand for negative numbers as well as positive ones.',
      'solving-equations': 'many answers are negative, and you add and subtract negatives while solving.',
      sequences: 'a sequence can count down through zero into the negatives.',
      'coordinates-graphs': 'the axes carry on below zero, which gives four quadrants.',
    },
    also: [
      { id: 'vectors', why: 'a vector with a negative part points left or down instead of right or up.' },
      { id: 'inequalities', why: 'multiplying or dividing both sides by a negative number turns the inequality sign round.' },
    ],
    alevel: [
      { id: 'modulus', why: 'the modulus function gives the size of a number ignoring its sign, which is its distance from zero.' },
    ],
    subjects: [
      { subject: 'Geography', note: 'Height is measured from sea level, so land below sea level, as in parts of the Netherlands, has a negative height.' },
      { subject: 'Science', note: 'Water freezes at 0 degrees Celsius, and temperatures below that are negative.' },
      { subject: 'Physics', note: 'A velocity of &minus;3 metres per second means moving at 3 metres per second in the opposite direction to the one chosen as positive.' },
    ],
    puzzle: {
      q: 'Use the pattern to work out (&minus;2) &times; (&minus;3). Start with 2 &times; (&minus;3), then 1 &times; (&minus;3), then 0 &times; (&minus;3), and keep going.',
      a: '2 &times; (&minus;3) = &minus;6, 1 &times; (&minus;3) = &minus;3, 0 &times; (&minus;3) = 0. The answers go up by 3 each time, so (&minus;1) &times; (&minus;3) = 3 and (&minus;2) &times; (&minus;3) = 6.',
    },
  },

  'order-of-operations': {
    deeper: `<p>The order in {term:bidmas|BIDMAS} is not a law of nature. It is an agreement, so that everyone reads 2 + 3 &times; 4 the same way. It suits algebra: 2 + 3x means 2 plus three lots of x, and we want it to mean the same when x is 4.</p>
<p>Multiplying and dividing share a level, and so do adding and subtracting. Work along from left to right: 12 &divide; 3 &times; 2 is 4 &times; 2 = 8, not 12 &divide; 6 = 2.</p>
<p>There is a way to write calculations that needs no brackets and no order rules. In reverse Polish notation the operation comes after the numbers, so 2 3 4 &times; + means 2 + 3 &times; 4. Read it with a stack: put 2, 3 and 4 down, multiply the last two to get 12, then add 2 to get 14. Some calculators were built to work this way.</p>`,
    next: {
      'algebra-basics': 'the same rules hold when letters stand for numbers, so 3x + 2 means multiply first, then add.',
      indices: 'powers are done straight after brackets, so 2 &times; 3&sup2; is 2 &times; 9 = 18, not 6&sup2;.',
    },
    also: [
      { id: 'rearranging-formulae', why: 'to undo a formula you reverse the order in which its operations were done.' },
    ],
    alevel: [
      { id: 'functions', why: 'a composite function does one function after another, and the order matters.' },
    ],
    subjects: [
      { subject: 'Computing', note: 'Spreadsheets and programming languages follow the same order. Typing =2+3*4 into a spreadsheet gives 14.' },
      { subject: 'Physics', note: 'The formula for kinetic energy is &frac12; &times; m &times; v&sup2;. The speed v is squared first, and only then multiplied by the rest.' },
      { subject: 'Calculators', note: 'A basic calculator that works out each operation as you press the key gives 20 for 2 + 3 &times; 4. A scientific calculator follows the order and gives 14.' },
    ],
    puzzle: {
      q: 'Put two pairs of brackets into 2 + 3 &times; 4 + 5 so that it equals 45.',
      a: 'Try (2 + 3) &times; (4 + 5). Brackets first: 5 &times; 9 = 45. Without the brackets the answer is only 2 + 12 + 5 = 19.',
    },
  },

  'factors-multiples': {
    deeper: `<p>Every whole number above 1 is either a {term:prime-number|prime} or a product of primes, and the primes are the same however you split it up (apart from their order). For example 360 = 2&sup3; &times; 3&sup2; &times; 5 whichever {term:factor-tree|factor tree} you draw. This is why 1 is not counted as a prime: if it were, then 6 = 2 &times; 3 = 1 &times; 2 &times; 3 = 1 &times; 1 &times; 2 &times; 3 and the factorisation would no longer be unique.</p>
<p>There are infinitely many primes. Euclid, in ancient Greece, showed why. Suppose you had a complete list of primes. Multiply them all together and add 1. Dividing that number by any prime on the list leaves a remainder of 1, so none of them is a factor. The new number is either a new prime or has a prime factor that was not on the list. Either way the list was not complete.</p>
<p>For two numbers, HCF &times; LCM = the two numbers multiplied together. Check with 12 and 18: HCF = 6 and LCM = 36, and 6 &times; 36 = 216 = 12 &times; 18.</p>`,
    next: {
      'squares-roots': 'a square number is one where every prime in its factorisation comes in pairs.',
      fractions: 'simplifying means cancelling a common factor, and adding fractions needs a common multiple.',
      surds: 'simplifying a surd means pulling out a square factor, as in &radic;12 = 2&radic;3.',
    },
    also: [
      { id: 'indices', why: 'prime factorisations are written with powers, like 360 = 2&sup3; &times; 3&sup2; &times; 5.' },
      { id: 'ratio', why: 'simplifying a ratio means dividing by a common factor.' },
      { id: 'algebraic-fractions', why: 'you cancel common factors in the same way, with letters as well as numbers.' },
    ],
    alevel: [
      { id: 'polynomials', why: 'the factor theorem finds the factors of a polynomial, much as you find the factors of a number.' },
      { id: 'proof-methods', why: 'proofs about primes, such as Euclid&rsquo;s, are classic examples of proof.' },
    ],
    subjects: [
      { subject: 'Engineering', note: 'Two meshing gears with 12 and 18 teeth line up the same two teeth again after 36 teeth have passed, which is the LCM. The small gear has turned 3 times and the large one 2 times.' },
      { subject: 'Computing', note: 'Some of the codes that protect online payments rely on the fact that multiplying two huge primes is easy, but finding the primes again from the answer is extremely hard.' },
      { subject: 'Biology', note: 'Some North American cicadas (the periodical ones) stay underground for 13 or 17 years, both primes. One idea is that this makes it harder for predators on shorter cycles to match up with them.' },
    ],
    puzzle: {
      q: 'Which numbers below 100 have exactly three factors?',
      a: 'Factors usually come in pairs, so an odd number of factors means a square number. A square has three factors only if its square root is prime: 2&sup2; = 4 (1, 2, 4), 3&sup2; = 9 (1, 3, 9), 5&sup2; = 25 and 7&sup2; = 49. The next prime, 11, gives 121, which is over 100. So the answers are 4, 9, 25 and 49.',
    },
  },

  'squares-roots': {
    deeper: `<p>Square numbers are what you get by adding odd numbers from 1: 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16. Each new odd number is an L-shaped border that turns one square of dots into the next, bigger one.</p>
<p>Most square roots are not whole numbers, and some, such as &radic;2, cannot be written as a fraction at all. Ancient Greek mathematicians proved this. The decimal for &radic;2 goes on for ever without repeating, so we say it is an {term:irrational|irrational} number.</p>
<p>You can home in on a square root without a calculator. To improve a guess g for &radic;n, work out the mean of g and n &divide; g. Start with g = 1.5 for &radic;2: the mean of 1.5 and 2 &divide; 1.5 (about 1.3333) is about 1.4167. Do it again and you get about 1.4142, which is correct to 4 decimal places.</p>`,
    next: {
      pythagoras: 'the theorem adds two squares, then takes a square root to get the length.',
      'quadratic-equations': 'x&sup2; = 9 has two answers, 3 and &minus;3, and square roots undo the squaring.',
      indices: 'squares and cubes are the first powers, and roots are how you undo powers.',
      surds: 'a root that is not a whole number is left with a root sign, so the answer stays exact.',
      circles: 'the area of a circle is &pi;r&sup2;, so finding a radius from an area needs a square root.',
    },
    also: [
      { id: 'similarity', why: 'if lengths are scaled by k, areas are scaled by k&sup2;.' },
      { id: 'rearranging-formulae', why: 'making r the subject of A = &pi;r&sup2; takes a square root.' },
    ],
    alevel: [
      { id: 'indices-surds', why: 'roots become powers with fractions, so &radic;x = x to the power one half.' },
      { id: 'quadratics', why: 'the quadratic formula and completing the square both use a square root.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Many things get weaker with the square of the distance. Look at a small lamp from twice as far away and it looks a quarter as bright.' },
      { subject: 'Design', note: 'The sides of A4 paper are in the ratio 1 to &radic;2. Fold it in half and you get A5, which is exactly the same shape.' },
      { subject: 'Building', note: 'If a square garden has an area of 50 square metres, each side is &radic;50 metres, about 7.07 metres.' },
    ],
    puzzle: {
      q: 'Add the first ten odd numbers, 1 + 3 + 5 + &hellip; + 19, without adding them one by one.',
      a: 'The first n odd numbers add up to n&sup2;. For ten of them that is 10&sup2; = 100. As a check, 1 + 19 = 20, 3 + 17 = 20, and so on: five pairs of 20 make 100.',
    },
  },

  'shapes-angles': {
    deeper: `<p>The angles of a triangle add up to 180 degrees on a flat surface. On a curved one they do not. Start at the North Pole, go straight down to the equator, turn 90 degrees, go a quarter of the way round the equator, then turn 90 degrees and go straight back up to the pole. That triangle has three right angles, so its angles add up to 270 degrees.</p>
<p>For a polygon with n sides, draw lines from one corner to all the other corners. This cuts it into n &minus; 2 triangles, so the {term:interior-angle|interior angles} add up to (n &minus; 2) &times; 180 degrees. The {term:exterior-angle|exterior angles} of any polygon without dents always add up to 360 degrees, whatever the number of sides.</p>
<p>Degrees are not the only way to measure angles. Mathematicians often use radians, where a half turn, 180 degrees, is &pi; radians.</p>`,
    next: {
      pythagoras: 'Pythagoras links the three sides of a right-angled triangle.',
      'area-perimeter': 'to use an area formula you must know what shape you have and which sides meet at right angles.',
      similarity: 'similar shapes have equal angles and sides in the same ratio.',
      'constructions-loci': 'drawing exact angles and shapes with a ruler and compasses.',
      bearings: 'a bearing is an angle measured clockwise from north.',
      'circle-theorems': 'the angle facts from this topic are used to prove the circle theorems.',
    },
    also: [
      { id: 'trigonometry', why: 'in a right-angled triangle, the sides and an angle are linked by sine, cosine and tangent.' },
      { id: 'transformations', why: 'a rotation turns a shape through an angle about a point.' },
    ],
    alevel: [
      { id: 'radians', why: 'angles measured in radians make the formulae for arcs and sectors much simpler.' },
      { id: 'trig-triangles', why: 'the sine rule and the cosine rule work with the angles of any triangle.' },
    ],
    subjects: [
      { subject: 'Biology', note: 'The cells of a honeycomb are hexagons. Each corner of a regular hexagon is 120 degrees, so three of them fit round a point with no gaps (3 &times; 120 = 360).' },
      { subject: 'Physics', note: 'When light bounces off a flat mirror, the angle it comes in at equals the angle it leaves at.' },
      { subject: 'Geography', note: 'Flight paths look curved on a flat map because the Earth is a sphere, where the rules for triangles are different.' },
    ],
    puzzle: {
      q: 'Only three regular polygons can cover a flat surface on their own with no gaps. Which three?',
      a: 'The corners that meet at a point must add up to exactly 360 degrees, so the interior angle must divide into 360. Triangle: 60, and 6 fit. Square: 90, and 4 fit. Pentagon: 108, and 360 &divide; 108 is not a whole number. Hexagon: 120, and 3 fit. A polygon with more than 6 sides has an angle between 120 and 180 degrees (not including those), and 360 divided by that is between 2 and 3, so it never fits exactly. The three are the equilateral triangle, the square and the regular hexagon.',
    },
  },

  'algebra-basics': {
    deeper: `<p>A letter in algebra can do different jobs. In 2x + 1 = 7 it is an {term:unknown}: one value you want to find. In y = 2x + 1 it is a variable, because it can take many values and y changes with it. In a formula such as A = l &times; w it stands for a quantity. The rules for working with letters are the same in every case, because a letter stands for a number that has not been chosen yet.</p>
<p>Algebra lets you show that something is true for every number at once. Take any two odd numbers. Write them as 2a + 1 and 2b + 1. Their sum is 2a + 2b + 2 = 2(a + b + 1), which is a multiple of 2. So the sum of two odd numbers is always even, and no amount of trying examples could prove that.</p>
<p>The word &ldquo;algebra&rdquo; comes from al-jabr, a word in the title of a book written in Baghdad around the year 820 by the mathematician al-Khwarizmi. The word &ldquo;algorithm&rdquo; also comes from his name (in its Latin form).</p>`,
    next: {
      'solving-equations': 'an equation says that two expressions are equal, and you use algebra to find the unknown.',
      sequences: 'the nth term of a sequence is an algebraic expression.',
      'coordinates-graphs': 'an equation such as y = 2x + 1 describes a whole line of points.',
    },
    also: [
      { id: 'indices', why: 'x&sup2; means x &times; x, and the same laws of powers work with letters.' },
      { id: 'algebraic-fractions', why: 'the rules for fractions work when the numbers are replaced by letters.' },
      { id: 'functions-graphs', why: 'a function is a rule written with a letter, and its graph shows all its values at once.' },
    ],
    alevel: [
      { id: 'proof-methods', why: 'algebra is the language used to prove that something is true for every number.' },
      { id: 'polynomials', why: 'expressions with powers of x added together, such as x&sup3; + 2x &minus; 5, are studied in their own right.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Formulae such as F = ma (force is mass times acceleration) are algebra: the letters stand for quantities that can be measured.' },
      { subject: 'Computing', note: 'A variable in a program is a named place holding a value, and programs use algebra-style expressions to work with it.' },
      { subject: 'Spreadsheets', note: 'A formula such as =B2*C2 uses cell names as the letters, and works for any numbers you type in.' },
    ],
    puzzle: {
      q: 'Think of a number. Add 3, multiply by 2, subtract 6, then halve it. Whatever number you started with, what do you end up with? Use algebra to show why.',
      a: 'Call the starting number x. Add 3: x + 3. Multiply by 2: 2x + 6. Subtract 6: 2x. Halve it: x. You always get back the number you started with.',
    },
  },

  'solving-equations': {
    deeper: `<p>Think of an equation as a pair of scales in balance. Whatever you do to one side, you must do to the other. A linear equation, with x but no x&sup2;, usually has exactly one solution. But not always. x + 1 = x has no solution, since no number is equal to itself plus 1. And 2x = x + x is true for every value of x.</p>
<p>The more powers of x there are, the more solutions there can be. A quadratic can have up to two, and there is a formula that solves any of them. Equations with x&sup3; also have a formula, found in Italy in the 1500s, but it is long and hard to use. In the 1800s it was proved that the general equation with an x<sup>5</sup> term has no formula that uses only adding, subtracting, multiplying, dividing and roots. Some particular ones, such as x<sup>5</sup> = 32, are easy.</p>
<p>That does not mean they cannot be solved. When you cannot find an answer exactly you can home in on it: guess, improve the guess and repeat. Computers do this to solve equations that no formula can.</p>`,
    next: {
      'rearranging-formulae': 'changing the subject of a formula is solving an equation with letters instead of numbers.',
      'simultaneous-equations': 'with two unknowns you need two equations, and you remove one unknown to get an equation you can solve.',
      'quadratic-equations': 'equations with an x&sup2; term, usually with two solutions.',
      inequalities: 'solved the same way as equations, except that you turn the sign round when you multiply or divide by a negative number.',
      iteration: 'when no method gives the exact answer, repeating a calculation takes you closer and closer to it.',
    },
    also: [
      { id: 'functions-graphs', why: 'the solutions of an equation are where graphs cross each other or cross the x-axis.' },
    ],
    alevel: [
      { id: 'quadratics', why: 'solving quadratics in full, and finding when they have no real solutions.' },
      { id: 'roots-change-of-sign', why: 'if a graph goes from below the x-axis to above it, there must be a solution in between.' },
      { id: 'differential-equations', why: 'the unknown is a whole function instead of a number.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'In v = u + at (final speed from start speed, acceleration and time), finding the time needed to reach a given speed is solving a linear equation.' },
      { subject: 'Economics', note: 'A business breaks even when cost equals income. If it costs 100 pounds plus 5 pounds per item, and each item sells for 15 pounds, then 100 + 5n = 15n gives n = 10 items.' },
      { subject: 'Science', note: 'To convert from Fahrenheit to Celsius or back you use a linear formula, and rearranging it is solving an equation.' },
    ],
    puzzle: {
      q: 'The formula F = 9C &divide; 5 + 32 changes a temperature in Celsius (C) to Fahrenheit (F). At what temperature do the two scales show the same number?',
      a: 'The two numbers are equal, so replace F with C: C = 9C &divide; 5 + 32. Take 9C &divide; 5 from both sides: C &minus; 9C &divide; 5 = 32, which is &minus;4C &divide; 5 = 32. Multiply by 5: &minus;4C = 160, so C = &minus;40. Check: 9 &times; (&minus;40) &divide; 5 + 32 = &minus;72 + 32 = &minus;40. Both scales read &minus;40.',
    },
  },

  percentages: {
    deeper: `<p>&ldquo;Per cent&rdquo; comes from the Latin per centum, which means &ldquo;by the hundred&rdquo;. So 35% is 35 out of every 100, and it can go past 100%: 200% is double.</p>
<p>Take care with percentage points. If a savings rate goes from 2% to 3%, it has gone up by 1 percentage point, but it has risen by 50% of its old value, since 1 is half of 2. It is easy to mix these two up.</p>
<p>Percentages do not undo each other the way you might expect. Raise 100 by 50% and you get 150. Take 50% off 150 and you get 75, not 100, because the 50% is now of a bigger number. This is the reason for the {term:multiplier|multiplier}: increasing by 50% multiplies by 1.5, and undoing it means dividing by 1.5.</p>`,
    next: {
      'percentage-change': 'increases and decreases use a multiplier, such as 1.2 for a rise of 20%.',
    },
    also: [
      { id: 'probability-basics', why: 'a chance can be given as a fraction, a decimal or a percentage, for example a 25% chance is 1 in 4.' },
      { id: 'ratio', why: 'a ratio can be turned into percentages by working out each part as a fraction of the whole.' },
      { id: 'indices', why: 'a repeated percentage change, such as compound interest, multiplies by the same number again and again, which gives a power.' },
    ],
    alevel: [
      { id: 'exp-modelling', why: 'growth of the same percentage in every period, such as a savings account, is exponential growth.' },
      { id: 'exponentials-logs', why: 'logarithms tell you how many periods it takes to reach a given amount.' },
    ],
    subjects: [
      { subject: 'Money', note: 'Sale prices, interest rates and tips are all percentages.' },
      { subject: 'Economics', note: 'Inflation is the percentage change in prices over a period, usually a year.' },
      { subject: 'Geography', note: 'About 71% of the Earth&rsquo;s surface is covered by water.' },
    ],
    puzzle: {
      q: 'A shop raises a price by 20%, then has a sale with 20% off the new price. Is the final price the same as the original?',
      a: 'No. Take an original price of 100 pounds. After the rise it is 100 &times; 1.2 = 120 pounds. After 20% off it is 120 &times; 0.8 = 96 pounds. The final price is 4% lower. It works for any starting price, because 1.2 &times; 0.8 = 0.96.',
    },
  },
};
