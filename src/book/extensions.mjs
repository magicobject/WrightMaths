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
  ratio: {
    deeper: `<p>A ratio compares two quantities of the same kind, so the units cancel. A ratio of 3 : 5 says the parts are 3/8 and 5/8 of the whole. Two ratios are the same when you can scale one into the other, which is why 3 : 5 and 6 : 10 describe the same recipe.</p>
<p>Some ratios are special. A sheet of A4 paper is 297 mm by 210 mm, and the longer side to the shorter side is about 1.414 : 1. That number is &radic;2 (an {term:irrational} number). It makes the sheet's shape survive a fold: cut an A4 sheet in half and the two halves, A5 sheets, have the same shape as the original.</p>
<p>Ratios of lengths also tell you about areas and volumes. If every length is multiplied by k, every area is multiplied by k&sup2; and every volume by k&sup3;. Doubling the lengths of a box makes its surface 4 times bigger and it holds 8 times as much.</p>`,
    next: {
      trigonometry: 'sine, cosine and tangent are ratios of the sides of a right-angled triangle.',
      'direct-inverse-proportion': 'in direct proportion, two quantities always stay in the same ratio.',
      similarity: 'similar shapes have all their lengths in the same ratio.',
      'compound-measures': 'speed and density compare one quantity with a different one, so they are ratios with units.',
      bearings: 'scale drawings of bearings use a ratio of lengths.',
    },
    also: [
      { id: 'sine-cosine-rules', why: 'the sine rule says the sides of a triangle are in the same ratio as the sines of the angles opposite them.' },
      { id: 'transformations', why: 'the scale factor of an enlargement is a ratio of lengths.' },
    ],
    alevel: [
      { id: 'series-geometric', why: 'a geometric sequence multiplies by the same number each time; that number is called the common ratio.' },
      { id: 'straight-lines', why: 'the gradient of a line is the ratio of the change in y to the change in x.' },
    ],
    subjects: [
      { subject: 'Chemistry', note: 'Water is H&#8322;O: two hydrogen atoms for every oxygen atom, a ratio of 2 : 1.' },
      { subject: 'Geography', note: 'On a 1 : 25 000 map, 1 cm stands for 25 000 cm on the ground, which is 250 m.' },
      { subject: 'Design', note: 'Paper sizes A3, A4 and A5 are all the same shape because the sides are in the ratio 1 : &radic;2.' },
    ],
    puzzle: {
      q: 'A4 paper is 297 mm by 210 mm. Cut it in half across its longer side to make A5. What are the sides of the A5 sheet, and is its longer side to shorter side ratio the same as A4 (to 2 decimal places)?',
      a: 'The longer side of A4 is cut in half, so A5 is 210 mm by 148.5 mm. For A4: 297 &divide; 210 = 1.414... For A5: 210 &divide; 148.5 = 1.414... Both are 1.41 to 2 decimal places. The same shape, as the ratio 1 : &radic;2 promises.',
    },
  },

  'rearranging-formulae': {
    deeper: `<p>A formula is a relationship, not a recipe that only works one way. V = IR can be rearranged to I = V/R or R = V/I, and all three say the same thing. Making a different letter the subject is choosing which question you want the formula to answer.</p>
<p>Rearranging means undoing the steps in the reverse order. If x is multiplied by 3 and then 5 is added, you subtract 5 and then divide by 3. This is exactly how to find an inverse function. On a graph, the inverse is the reflection of the original in the line y = x.</p>
<p>Be careful when you cancel. From ab = ac you may only conclude b = c if a is not zero. From x&sup2; = 9 you get x = 3 or x = &minus;3, because both square to 9.</p>`,
    next: {
      trigonometry: 'to find a side or an angle you rearrange a ratio such as sin &theta; = opposite &divide; hypotenuse.',
      'compound-measures': 'speed = distance &divide; time is rearranged to find a distance or a time.',
      iteration: 'an iterative formula starts as an equation rearranged to give x in terms of x.',
    },
    also: [
      { id: 'circles', why: 'finding a radius from a circumference or an area means rearranging C = 2&pi;r or A = &pi;r&sup2;.' },
      { id: 'simultaneous-equations', why: 'the substitution method makes one letter the subject first.' },
    ],
    alevel: [
      { id: 'functions', why: 'finding the inverse of a function is rearranging y = f(x) to make x the subject.' },
      { id: 'exponentials-logs', why: 'a logarithm lets you rearrange an equation like 2<sup>x</sup> = 10 to get x on its own.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Ohm\'s law V = IR gives I = V/R and R = V/I: one relationship, three questions.' },
      { subject: 'Chemistry', note: 'Density = mass &divide; volume is rearranged to find the mass or the volume of a sample.' },
      { subject: 'Money', note: 'Simple interest is I = PRT/100. Rearrange it to find the rate R from the interest you earned.' },
    ],
    puzzle: {
      q: 'The formula F = 9C/5 + 32 changes degrees Celsius (C) to degrees Fahrenheit (F). Is there a temperature that is the same number in both?',
      a: 'Put F = C: C = 9C/5 + 32. Subtract 9C/5 from both sides: C &minus; 9C/5 = 32, so &minus;4C/5 = 32. Multiply by 5 and divide by &minus;4: C = &minus;40. Check: 9 &times; (&minus;40)/5 + 32 = &minus;72 + 32 = &minus;40. So &minus;40 degrees is the same in both scales.',
    },
  },

  'simultaneous-equations': {
    deeper: `<p>Each linear equation in x and y is a straight line on a graph, and solving two equations at once means finding where the lines cross. Two lines usually cross once. But they can be parallel and never meet (no solution), or be the same line written two ways (infinitely many solutions).</p>
<p>The method still works when one equation is a curve. A line and a circle (or most lines and a parabola) can meet twice, touch once, or miss completely. Substituting usually gives a quadratic equation, where the discriminant of the quadratic decides how many points there are.</p>
<p>Three unknowns need three equations, and ten need ten. Computers solve very large sets of equations with the same idea you use: eliminate one letter at a time.</p>`,
    next: {},
    also: [
      { id: 'coordinates-graphs', why: 'the solution is the point where the two lines cross on a graph.' },
      { id: 'functions-graphs', why: 'where a line crosses a curve means solving a linear and a quadratic equation together.' },
    ],
    alevel: [
      { id: 'simultaneous', why: 'the same ideas, with a line and a curve and with more unknowns.' },
      { id: 'straight-lines', why: 'finding where two lines meet is solving their equations together.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'In a simple model, the price where supply equals demand is found by solving the two equations together.' },
      { subject: 'Business', note: 'The break-even point is where the cost line crosses the income line.' },
      { subject: 'Chemistry', note: 'Balancing a chemical equation can be done by writing one equation for each element and solving them together.' },
    ],
    puzzle: {
      q: 'Where do the lines y = 2x + 1 and 2y = 4x + 6 cross?',
      a: 'Put y = 2x + 1 into the second equation: 2(2x + 1) = 4x + 6, so 4x + 2 = 4x + 6, which gives 2 = 6. That is never true, so there is no solution. Rearranging the second line gives y = 2x + 3. Both lines have gradient 2 but cut the y-axis at different points, so they are parallel and never cross.',
    },
  },

  'quadratic-equations': {
    deeper: `<p>The quadratic formula comes from completing the square on ax&sup2; + bx + c = 0. The part under the square root, b&sup2; &minus; 4ac, is the {term:discriminant}. If it is positive there are two solutions, if it is zero there is one, and if it is negative there are none among the ordinary (real) numbers.</p>
<p>Mathematicians do not leave it there. They introduced a number i with i&sup2; = &minus;1, and then every quadratic equation has a solution. Numbers like this are called complex numbers, and they are used in electronics and engineering.</p>
<p>The solutions are linked to the numbers in the equation. If x&sup2; + bx + c = 0 has solutions p and q, then p + q = &minus;b and p &times; q = c. Equations with x&sup3; or x&sup4; have formulas too, but they are much longer. For equations with x&#8309; in them, it has been proved that no single formula using only +, &minus;, &times;, &divide; and roots can solve every one.</p>`,
    next: {
      inequalities: 'a quadratic inequality is solved by first finding where the curve crosses the x-axis.',
      'algebraic-fractions': 'factorising quadratics is what lets you cancel and simplify.',
      'functions-graphs': 'the solutions of a quadratic equation are where its parabola crosses the x-axis.',
    },
    also: [
      { id: 'simultaneous-equations', why: 'substituting a line into a curve gives a quadratic equation to solve.' },
      { id: 'iteration', why: 'a quadratic can be rearranged into an iterative formula that homes in on a solution.' },
    ],
    alevel: [
      { id: 'quadratics', why: 'the discriminant, and sketching and solving quadratics in more detail.' },
      { id: 'polynomials', why: 'the factor theorem does for x&sup3; and beyond what factorising does for x&sup2;.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'The height of a ball thrown upwards is a quadratic in the time, so when it lands is found by solving a quadratic equation.' },
      { subject: 'Business', note: 'If the number sold falls steadily as the price rises, then income = price &times; number sold is a quadratic in the price.' },
      { subject: 'Engineering', note: 'Many satellite dishes have a parabolic cross-section: the same shape as the graph of a quadratic.' },
    ],
    puzzle: {
      q: 'Can two real numbers add up to 10 and multiply to give 30?',
      a: 'Call the numbers x and 10 &minus; x. Their product is x(10 &minus; x) = 30, so x&sup2; &minus; 10x + 30 = 0. The discriminant is (&minus;10)&sup2; &minus; 4 &times; 1 &times; 30 = 100 &minus; 120 = &minus;20, which is negative, so there are no real solutions. Check another way: the biggest product of two numbers adding to 10 is 5 &times; 5 = 25, so 30 is out of reach.',
    },
  },

  trigonometry: {
    deeper: `<p>Sine, cosine and tangent work for any angle, not only the angles in right-angled triangles. Draw a circle of radius 1 centred on the origin and turn through an angle &theta; from the positive x-axis. The point you reach has coordinates (cos &theta;, sin &theta;). Pythagoras on that triangle gives cos&sup2;&theta; + sin&sup2;&theta; = 1.</p>
<p>The tangent is the ratio of the other two: tan &theta; = sin &theta; &divide; cos &theta;. Plot sin &theta; against &theta; and you get a smooth wave that repeats every 360 degrees.</p>
<p>Mathematicians often measure angles in radians instead of degrees. A full turn is 2&pi; radians, so 180 degrees is &pi; radians.</p>`,
    next: {
      bearings: 'a bearing is an angle, and right-angled triangles turn it into distances east and north.',
      'sine-cosine-rules': 'the same ideas, extended to triangles that have no right angle.',
    },
    also: [
      { id: 'surds', why: 'exact values such as sin 60&deg; = &radic;3 &divide; 2 contain surds.' },
    ],
    alevel: [
      { id: 'trig-graphs', why: 'the graphs of sin, cos and tan for any angle, and exact values.' },
      { id: 'trig-identities', why: 'sin&sup2;&theta; + cos&sup2;&theta; = 1 and the other identities.' },
      { id: 'radians', why: 'measuring angles in radians makes arc lengths and sector areas simple.' },
    ],
    subjects: [
      { subject: 'Geography', note: 'Surveyors find the height of a hill or a building by measuring an angle of elevation and a distance along the ground.' },
      { subject: 'Physics', note: 'A force F pulling at angle &theta; to the ground has a sideways part F cos &theta; and an upward part F sin &theta;.' },
      { subject: 'Music', note: 'A pure tone, such as the sound of a tuning fork, has the shape of a sine wave.' },
    ],
    puzzle: {
      q: 'Without a calculator, sin 30&deg; = 1/2. What is cos 60&deg;, and why?',
      a: 'cos 60&deg; = 1/2 as well. Take a right-angled triangle with angles 30&deg;, 60&deg; and 90&deg;. The side opposite the 30&deg; angle is the side next to (adjacent to) the 60&deg; angle. So sin 30&deg; = opposite &divide; hypotenuse and cos 60&deg; = adjacent &divide; hypotenuse use the same two sides. In general sin x = cos(90&deg; &minus; x).',
    },
  },

  'percentage-change': {
    deeper: `<p>Percentage changes do not simply undo each other. Increase 100 by 20% and you get 120. Decrease 120 by 20% and you get 96, not 100. That is because the multipliers 1.2 and 0.8 are multiplied together: 1.2 &times; 0.8 = 0.96, a fall of 4%.</p>
<p>Be careful with the words. If an interest rate rises from 2% to 3%, it has gone up by 1 percentage point, but the rate itself has gone up by 50%. News stories mix these up.</p>
<p>When money grows by a fixed percentage each year, the time it takes to double is roughly 72 divided by the rate. At 6% a year, 72 &divide; 6 = 12 years (the true figure is about 11.9 years). It gives a good estimate for rates of roughly 4% to 10%.</p>`,
    next: {},
    also: [
      { id: 'sequences', why: 'repeated percentage changes make a geometric sequence.' },
      { id: 'functions-graphs', why: 'repeated multiplying by the same number gives an exponential graph.' },
    ],
    alevel: [
      { id: 'exponentials-logs', why: 'logarithms answer "how many years until it doubles?" exactly.' },
      { id: 'exp-modelling', why: 'growth and decay by a fixed percentage are modelled with exponentials.' },
      { id: 'series-geometric', why: 'regular savings with compound interest add up to a geometric series.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'Inflation is a percentage change in prices. If prices rise 3% a year for 10 years, they rise by about 34% in total, not 30%.' },
      { subject: 'Physics', note: 'A radioactive substance loses half of its atoms in each half-life: a percentage fall of 50% each time.' },
      { subject: 'Money', note: 'Savings and loans use compound interest, which is repeated percentage change.' },
    ],
    puzzle: {
      q: 'A price goes up by 50%. What percentage decrease takes it back to where it started?',
      a: 'An increase of 50% is a multiplier of 1.5. To undo it you multiply by 1 &divide; 1.5 = 2/3, which is a decrease of 1/3, about 33.3%. Check with &pound;60: &pound;60 &times; 1.5 = &pound;90, and a fall of one third of &pound;90 is &pound;30, giving &pound;60 again. A 50% fall would give only &pound;45.',
    },
  },

  'area-perimeter': {
    deeper: `<p>The same perimeter can enclose very different areas. A rectangle with perimeter 20 cm could be 1 by 9 (area 9 cm&sup2;) or 5 by 5 (area 25 cm&sup2;). Of all rectangles with a given perimeter the square has the largest area. Of all shapes with a given perimeter, the circle has the largest area.</p>
<p>When every length is multiplied by k, the perimeter is multiplied by k and the area by k&sup2;, but the volume by k&sup3;. So bigger objects have less surface compared with their volume. This is why a small cell has a lot of surface for its size, and a large animal has much less.</p>
<p>You can find the area of any triangle from its three sides alone. Let s be half the perimeter. Then the area is &radic;(s(s &minus; a)(s &minus; b)(s &minus; c)). This is called Heron's formula. For the 3, 4, 5 triangle, s = 6 and the area is &radic;(6 &times; 3 &times; 2 &times; 1) = 6.</p>`,
    next: {
      circles: 'the circumference and area of a circle are the perimeter and area of a curved shape.',
      'sine-cosine-rules': 'the area of any triangle is &frac12;ab sin C.',
      solids: 'surface area is the total area of the faces, and the volume of a prism is the cross-section area times the length.',
    },
    also: [
      { id: 'similarity', why: 'areas of similar shapes are in the ratio of the squares of their lengths.' },
      { id: 'compound-measures', why: 'pressure = force &divide; area.' },
      { id: 'quadratic-equations', why: 'a problem that gives an area with an unknown side often leads to a quadratic equation.' },
    ],
    alevel: [
      { id: 'definite-integrals', why: 'integration finds the area under a curve, which the formulae for straight-sided shapes cannot do.' },
      { id: 'trapezium-rule', why: 'it estimates an area by cutting it into trapeziums, using the trapezium area formula.' },
      { id: 'radians', why: 'with angles in radians, the area of a sector is (1/2)r&sup2;&theta;.' },
    ],
    subjects: [
      { subject: 'Geography', note: 'Large areas of land are measured in hectares. One hectare is 10 000 m&sup2;, a square 100 m by 100 m.' },
      { subject: 'DIY', note: 'To buy paint or floor tiles you work out the area to cover, and then add a little for waste.' },
      { subject: 'Biology', note: 'Cells and small animals have a large surface area compared with their volume, so they gain and lose heat and materials quickly.' },
    ],
    puzzle: {
      q: 'A rectangle has a perimeter of 20 cm and whole-number sides. Which has the biggest area? Could a circle with a circumference of 20 cm beat it?',
      a: 'The sides add to 10, so the choices are 1 by 9 (area 9), 2 by 8 (16), 3 by 7 (21), 4 by 6 (24) and 5 by 5 (25). The square wins with 25 cm&sup2;. A circle with circumference 20 cm has radius 20 &divide; (2&pi;) = 3.18... cm, and area &pi; &times; 3.18...&sup2; = 100 &divide; &pi; = 31.8 cm&sup2; (1 dp), which beats the square.',
    },
  },

  indices: {
    deeper: `<p>Indices do not have to be whole numbers. The rules force the meaning. Since 9<sup>1/2</sup> &times; 9<sup>1/2</sup> = 9<sup>1</sup> = 9, 9<sup>1/2</sup> must be 3, the square root. In the same way a<sup>0</sup> = 1 and a<sup>&minus;n</sup> = 1 &divide; a<sup>n</sup>, because they keep the laws working.</p>
<p>What if the power is the unknown? To solve 2<sup>x</sup> = 10, you need the power that 2 must be raised to in order to give 10. It is a bit more than 3, because 2<sup>3</sup> = 8 and 2<sup>4</sup> = 16. The answer is about 3.32, and the tool that finds it is called a logarithm.</p>
<p>Powers grow very fast. Each time the power goes up by 1, 2<sup>n</sup> doubles. This is called exponential growth, and it soon beats any amount of steady adding.</p>`,
    next: {},
    also: [
      { id: 'surds', why: 'a square root can be written as a power: &radic;2 = 2<sup>1/2</sup>.' },
      { id: 'percentage-change', why: 'a repeated percentage change is a multiplier to a power, such as 1.05<sup>n</sup>.' },
      { id: 'functions-graphs', why: 'graphs of y = 2<sup>x</sup> are exponential graphs.' },
    ],
    alevel: [
      { id: 'indices-surds', why: 'the laws of indices with fractional and negative powers, and surds.' },
      { id: 'exponentials-logs', why: 'logarithms are the inverse of powers, and they solve equations such as 2<sup>x</sup> = 10.' },
      { id: 'exp-modelling', why: 'real growth and decay are modelled with powers.' },
    ],
    subjects: [
      { subject: 'Computing', note: 'Computers count in twos, so memory sizes are powers of 2: 2<sup>10</sup> = 1024.' },
      { subject: 'Physics', note: 'Light travels at about 3 &times; 10<sup>8</sup> metres per second, written in standard form.' },
      { subject: 'Chemistry', note: 'On the pH scale, each step of 1 means a factor of 10 in the concentration of hydrogen ions.' },
    ],
    puzzle: {
      q: 'A sheet of paper is 0.1 mm thick. If you could fold it in half 42 times, about how thick would the stack be? The Moon is about 384 000 km away.',
      a: 'After 42 folds there are 2<sup>42</sup> layers, which is 4 398 046 511 104. Multiply by 0.1 mm to get about 4.4 &times; 10<sup>11</sup> mm. That is 4.4 &times; 10<sup>8</sup> m, or about 440 000 km, which is further than the Moon. (In real life, an ordinary sheet is very hard to fold more than 7 or 8 times.)',
    },
  },

  'coordinates-graphs': {
    deeper: `<p>Coordinates turn geometry into algebra. A line is a rule linking x and y, and a point is a pair of numbers. Cartesian coordinates are named after the mathematician Ren&eacute; Descartes, who helped to bring this idea into mathematics in the 1600s.</p>
<p>The idea reaches further than the flat page. Add a third number, z, for height and you can name any point in space. Or give a point by its distance from the origin and the angle to turn through. These are polar coordinates, and a bearing with a distance is very similar, except that bearings are measured clockwise from north.</p>
<p>Coordinates let you measure with algebra. The distance between (x&#8321;, y&#8321;) and (x&#8322;, y&#8322;) is &radic;((x&#8322; &minus; x&#8321;)&sup2; + (y&#8322; &minus; y&#8321;)&sup2;), which is Pythagoras. The midpoint is the mean of the x-values and the mean of the y-values.</p>`,
    next: {
      inequalities: 'the solutions of an inequality in x and y are shown as a shaded region on the graph.',
      'direct-inverse-proportion': 'direct proportion is a straight-line graph through the origin.',
      transformations: 'a transformation moves every point, and coordinates let you say exactly where each one goes.',
      vectors: 'a column vector is the change in the x and y coordinates from one point to another.',
      'functions-graphs': 'curves are plotted from a table of values in the same way as lines.',
    },
    also: [
      { id: 'simultaneous-equations', why: 'the answer to two equations is the point where two lines cross.' },
      { id: 'compound-measures', why: 'in a distance-time graph the gradient is the speed.' },
    ],
    alevel: [
      { id: 'straight-lines', why: 'equations of lines, parallel and perpendicular lines, and the distance between two points.' },
      { id: 'circles', why: 'the equation of a circle is made from the distance formula.' },
      { id: 'parametric', why: 'x and y are both given in terms of a third letter, such as t.' },
      { id: 'vectors-2d', why: 'vectors describe movements between points using the coordinates.' },
    ],
    subjects: [
      { subject: 'Geography', note: 'A map grid reference gives two numbers: along the corridor (the easting) first, then up the stairs (the northing).' },
      { subject: 'Computing', note: 'Every pixel on a screen has coordinates. Many systems put (0, 0) in the upper left corner, with y going down.' },
      { subject: 'Physics', note: 'In a distance-time graph, the steeper the line the faster the object is moving.' },
    ],
    puzzle: {
      q: 'A line goes through (0, 3) and (6, 0). At what point does it cross the line y = x?',
      a: 'The gradient is (0 &minus; 3) &divide; (6 &minus; 0) = &minus;1/2 and the y-intercept is 3, so the line is y = &minus;x/2 + 3. Where it meets y = x: x = &minus;x/2 + 3, so 3x/2 = 3 and x = 2. Then y = 2 as well, so the lines cross at (2, 2). Check in the first line: &minus;2/2 + 3 = 2.',
    },
  },

  'probability-basics': {
    deeper: `<p>Probability grew out of questions about games of chance. In 1654 Blaise Pascal and Pierre de Fermat exchanged letters about how to share the prize fairly when a game was stopped early, and their ideas helped to start the subject.</p>
<p>The more times you repeat an experiment, the closer the relative frequency usually gets to the theoretical probability. This is called the law of large numbers. It does not mean the past evens out the future: a fair coin that has landed heads five times in a row still has a probability of 1/2 of heads next time. Believing otherwise is the gambler's fallacy.</p>
<p>It is often easier to find the chance that something does not happen. The probabilities of all the outcomes add up to 1, so P(at least one) = 1 &minus; P(none). Every answer also depends on the model: the sample space and whether the outcomes are equally likely.</p>`,
    next: {
      'conditional-probability': 'how the chance of one event changes once you know another has happened.',
    },
    also: [],
    alevel: [
      { id: 'binomial-positive', why: 'the number of ways of choosing r things from n, used to count outcomes, also gives the coefficients in a binomial expansion.' },
    ],
    subjects: [
      { subject: 'Biology', note: 'If both parents carry one copy of a recessive gene, each child has a 1/4 chance of inheriting two copies.' },
      { subject: 'Insurance', note: 'Insurers use the probability of events such as accidents or floods, from past records, to set prices.' },
      { subject: 'Games', note: 'With two dice, a total of 7 is the most likely, with 6 of the 36 outcomes, a probability of 1/6.' },
    ],
    puzzle: {
      q: 'How many people must be in a room before it is more likely than not that two of them share a birthday? (Ignore 29 February and assume every day is equally likely.) Guess first!',
      a: 'The answer is 23. Find the chance that all the birthdays are different: 365/365 &times; 364/365 &times; 363/365 and so on, down to 343/365 for the 23rd person. That multiplies to about 0.493. So the chance that at least two share a birthday is 1 &minus; 0.493 = 0.507, a little over a half. With 22 people it is about 0.476, so 23 is the first number that works.',
    },
  },

  'sine-cosine-rules': {
    deeper: `<p>The {term:sine-rule|sine rule} hides a circle. Draw the circle through all three corners of any triangle. Then a &divide; sin A, b &divide; sin B and c &divide; sin C all equal the diameter of that circle. For example, if a side of 10 cm is opposite an angle of 30&deg;, the diameter is 10 &divide; sin 30&deg; = 20 cm.</p>
<p>The {term:cosine-rule|cosine rule} is Pythagoras with a correction. In c&sup2; = a&sup2; + b&sup2; &minus; 2ab cos C, the last term vanishes when C = 90&deg;, because cos 90&deg; = 0, and you are back to a&sup2; + b&sup2;. If C is obtuse, cos C is negative, so c&sup2; is bigger than a&sup2; + b&sup2;. If C is acute, c&sup2; is smaller. So the rule tells you what kind of angle a triangle has before you find it.</p>
<p>Surveyors use both rules together. Measure one baseline carefully, then measure angles to a far-off point from each end. The rules give every other length without walking there. This method is called triangulation.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'trig-triangles', why: 'the rules again, with the area formula &frac12;ab sin C, and proofs of why they work.' },
      { id: 'radians', why: 'angles measured in a new unit, so that arcs and sectors become simple.' },
    ],
    subjects: [
      { subject: 'Geography', note: 'Surveyors have long mapped land by triangulation, measuring angles from known points.' },
      { subject: 'Physics', note: 'The size of the resultant of two forces that are not at right angles to each other can be found with the cosine rule.' },
      { subject: 'Navigation', note: 'A ship that has sailed two legs at different bearings can find its distance from the start using the cosine rule.' },
    ],
    puzzle: {
      q: 'A triangle has sides 7 cm, 8 cm and 9 cm. Find its largest angle. Then use the sine rule to find the diameter of the circle that passes through all three corners.',
      a: 'The largest angle is opposite the longest side, 9 cm. cos C = (7&sup2; + 8&sup2; &minus; 9&sup2;) &divide; (2 &times; 7 &times; 8) = 32 &divide; 112 = 2/7, so C = 73.4&deg; (1 dp). The diameter is 9 &divide; sin 73.4&deg; = 9.39 cm (3 sf). Check with another side: 7 &divide; sin A should give the same, where cos A = (64 + 81 &minus; 49) &divide; (2 &times; 8 &times; 9) = 2/3, so A = 48.2&deg; and 7 &divide; sin 48.2&deg; = 9.39 cm.',
    },
  },

  solids: {
    deeper: `<p>A cone holds exactly one third of the volume of the cylinder with the same base and height. A pyramid holds one third of the prism with the same base and height. Why one third? A proof needs the idea of adding up very many thin slices, which is what calculus does at A level.</p>
<p>The sphere formulas are V = 4/3 &pi;r&sup3; and surface area 4&pi;r&sup2;. The surface area is exactly four times the area of the sphere's biggest flat circle. Archimedes, an ancient Greek mathematician, is traditionally credited with first working out how a sphere compares with the cylinder that fits snugly around it. His result is the puzzle below.</p>
<p>Scaling is the big idea. Make a solid k times longer in every direction and its lengths grow by k, its areas by k&sup2; and its volumes by k&sup3;. That is why a mouse and an elephant cannot be scaled copies of each other: the elephant's weight grows faster than the strength of its bones.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'definite-integrals', why: 'integration adds up thin slices, which is how the volume formulae are proved.' },
      { id: 'vectors-3d', why: 'points and lines in 3D space, with distances found by using Pythagoras twice.' },
    ],
    subjects: [
      { subject: 'Biology', note: 'Small cells have a large surface area compared with their volume, which helps them take in what they need.' },
      { subject: 'Chemistry', note: 'Powder reacts faster than a lump of the same mass because far more of its surface is exposed.' },
      { subject: 'Physics', note: 'Of all shapes with the same volume, the sphere has the smallest surface area. This is one reason why soap bubbles are round.' },
    ],
    puzzle: {
      q: 'A sphere of radius 3 cm fits snugly inside a cylinder, touching the curved side, the lid and the base. What fraction of the cylinder is filled by the sphere?',
      a: 'The cylinder has radius 3 cm and height 6 cm, so its volume is &pi; &times; 3&sup2; &times; 6 = 54&pi; cm&sup3;. The sphere is 4/3 &times; &pi; &times; 3&sup3; = 36&pi; cm&sup3;. The fraction is 36&pi; &divide; 54&pi; = 2/3. The &pi; cancels, and the answer is 2/3 whatever the radius.',
    },
  },

  'circle-theorems': {
    deeper: `<p>Most circle theorems come from one fact about isosceles triangles. Two radii of a circle are equal, so the triangle they make is isosceles. Use that on a few triangles inside a circle and you can prove the {term:angle-at-centre|angle at the centre} theorem. The {term:angle-in-semicircle|angle in a semicircle} and the angles in the same segment follow from it. The angle in a semicircle theorem is traditionally credited to Thales, an ancient Greek mathematician.</p>
<p>Several theorems also work backwards. If a quadrilateral has opposite angles adding to 180&deg;, a circle can be drawn through all four corners. Any triangle has such a circle, but four points chosen at random usually do not.</p>
<p>The same angle appears all along an arc. Choose any two points A and B. On one side of AB, the points that see AB at a fixed angle form an arc of a circle through A and B.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'circles', why: 'the equation of a circle, and why a tangent is at right angles to the radius.' },
      { id: 'proof-methods', why: 'writing a chain of reasons that leaves no gaps, as you do in circle theorem proofs.' },
    ],
    subjects: [
      { subject: 'Sport', note: 'The angle at which a footballer sees the two goalposts is the same at every point on one arc of a circle through the posts.' },
      { subject: 'Engineering', note: 'To find the centre of a round object, place a set square with its right angle on the edge. The points where its sides cross the edge are the ends of a diameter.' },
      { subject: 'Navigation', note: 'Sailors have used the angle between two landmarks as a danger angle. Keep the angle the same and the ship follows a circular arc.' },
    ],
    puzzle: {
      q: 'You have a ruler, a pencil and a set square (it has a right angle), and a circle drawn on paper with its centre not marked. How can you find the centre?',
      a: 'Put the corner of the set square on the circle, and mark the two points where its sides cross the circle again. The angle in a semicircle is 90&deg;, so the line joining those two points is a diameter. Draw it. Move the set square to a different place on the circle and draw a second diameter. The two diameters cross at the centre.',
    },
  },

  bounds: {
    deeper: `<p>A measurement is really an interval. A length given as 12 cm to the nearest cm could be anywhere from 11.5 cm up to, but not including, 12.5 cm. So a measurement is not one number, and a calculation using it is not one number either.</p>
<p>Errors can pile up or cancel, so you must be careful which bound you use. The largest possible sum uses the upper bounds of both. The smallest possible difference a &minus; b uses the lower bound of a and the upper bound of b. The same care applies when dividing.</p>
<p>Subtracting two nearly equal measurements can wipe out most of what you know. Two lengths of 10.0 m and 9.9 m, each to the nearest 0.1 m, have a difference of 0.1 m, but the true difference could be anywhere from almost 0 m to almost 0.2 m. Computers store most decimals only approximately, so scientists have to watch out for this in their programs.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'roots-change-of-sign', why: 'showing that an equation has a solution in a small interval.' },
      { id: 'trapezium-rule', why: 'an estimate of an area, where you judge whether it is too big or too small.' },
    ],
    subjects: [
      { subject: 'Science', note: 'Every experimental result has an uncertainty, which is the same idea as bounds.' },
      { subject: 'Engineering', note: 'A part is made to a tolerance: it passes if its size is between two limits.' },
      { subject: 'Sport', note: 'Races are timed to a hundredth of a second, so a time is only as accurate as the measuring system allows.' },
    ],
    puzzle: {
      q: 'A rectangle is measured as 8 cm by 5 cm, each to the nearest cm. Find the greatest and the least possible perimeter and area.',
      a: 'The length is between 7.5 cm and 8.5 cm, and the width between 4.5 cm and 5.5 cm. Greatest perimeter: 2 &times; (8.5 + 5.5) = 28 cm. Least perimeter: 2 &times; (7.5 + 4.5) = 24 cm. Greatest area: 8.5 &times; 5.5 = 46.75 cm&sup2;. Least area: 7.5 &times; 4.5 = 33.75 cm&sup2;. So the area from the rounded measurements, 40 cm&sup2;, could be out by more than 6 cm&sup2; in either direction.',
    },
  },

  'algebraic-fractions': {
    deeper: `<p>{term:algebraic-fraction|Algebraic fractions} follow the same rules as number fractions: find a {term:common-denominator|common denominator} to add, and cancel common factors to simplify. The one new trap is that you can only cancel a factor that multiplies everything above and below, not a term that is added.</p>
<p>Cancelling has a hidden cost. (x&sup2; &minus; 1) &divide; (x &minus; 1) simplifies to x + 1, but only when x is not 1, because you may never divide by zero. The graph of the original is the line y = x + 1 with a single point missing, a hole at x = 1.</p>
<p>Adding is easy, but you can also go backwards. 1/(x &minus; 1) &minus; 1/(x + 1) = 2/(x&sup2; &minus; 1). Splitting a fraction into simpler pieces like this, called partial fractions, is a useful trick at A level.</p>`,
    next: {},
    also: [
      { id: 'functions-graphs', why: 'the graph of y = 1/x is an algebraic fraction drawn, with a curve that never touches the axes.' },
    ],
    alevel: [
      { id: 'algebraic-fractions', why: 'the same skills with harder fractions, and splitting a fraction into partial fractions.' },
      { id: 'integration-fractions', why: 'partial fractions make some fractions possible to integrate.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'When two resistors are joined side by side, the total resistance R satisfies 1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub>.' },
      { subject: 'Physics', note: 'A simple lens obeys 1/u + 1/v = 1/f, a sum of three fractions linking distances and focal length.' },
      { subject: 'Everyday maths', note: 'If one tap fills a bath in a minutes and another in b minutes, together they fill 1/a + 1/b of the bath each minute.' },
    ],
    puzzle: {
      q: 'Tap A fills a tank in x minutes. Tap B is slower and takes 3 minutes longer. Together they fill it in 2 minutes. Find x.',
      a: 'In one minute the taps fill 1/x and 1/(x + 3) of the tank, and together they fill 1/2. So 1/x + 1/(x + 3) = 1/2. Multiply by 2x(x + 3): 2(x + 3) + 2x = x(x + 3), which gives 4x + 6 = x&sup2; + 3x, so x&sup2; &minus; x &minus; 6 = 0, or (x &minus; 3)(x + 2) = 0. A time cannot be negative, so x = 3: tap A takes 3 minutes and tap B takes 6. Check: 1/3 + 1/6 = 1/2.',
    },
  },

  iteration: {
    deeper: `<p>An {term:iterative-formula|iterative formula} feeds each answer back in to get the next. Whether it settles down depends on the graph. Draw y = g(x) and the line y = x. Where they cross is the value the iteration is looking for. If the curve is less steep than the line there (its gradient is between &minus;1 and 1), the steps close in on it. If it is steeper, they move away.</p>
<p>A famous example finds a square root. To approach &radic;2, start with a guess x and replace it by the average of x and 2 &divide; x. It is often called the Babylonian method, and it homes in remarkably fast: the number of correct digits roughly doubles with each step.</p>
<p>A close relative, the Newton-Raphson method (the square-root trick above is a special case of it), uses the gradient of a curve to improve a guess. Iteration can also behave wildly. For some simple formulae, such as models of animal populations, the values never settle but jump about unpredictably.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'iteration', why: 'when iterations work, how fast they work, and the Newton-Raphson method.' },
      { id: 'roots-change-of-sign', why: 'proving a solution lies in an interval before you start iterating.' },
    ],
    subjects: [
      { subject: 'Computing', note: 'Many numerical methods, such as finding roots, repeat a step until the answer stops changing in the digits you care about.' },
      { subject: 'Biology', note: 'Population models often work year by year: this year\'s population is calculated from last year\'s, which is iteration.' },
      { subject: 'Finance', note: 'A loan balance is updated every month: add the interest, take off the payment, and repeat.' },
    ],
    puzzle: {
      q: 'Start with x<sub>0</sub> = 1 and use x<sub>n+1</sub> = (x<sub>n</sub> + 2 &divide; x<sub>n</sub>) &divide; 2. Work out x<sub>1</sub>, x<sub>2</sub> and x<sub>3</sub>, and compare with &radic;2 = 1.41421356...',
      a: 'x<sub>1</sub> = (1 + 2) &divide; 2 = 1.5. x<sub>2</sub> = (1.5 + 2 &divide; 1.5) &divide; 2 = 17/12 = 1.41667 (5 dp). x<sub>3</sub> = (17/12 + 24/17) &divide; 2 = 577/408 = 1.414216 (6 dp). The true value is 1.414214 (6 dp), so after only three steps x<sub>3</sub> is within 0.000003 of &radic;2, and the first five decimal places (1.41421) already match.',
    },
  },

  'functions-graphs': {
    deeper: `<p>A graph is a picture of a rule. The same few moves change many graphs in the same way: f(x) + a slides the graph up, f(x + a) slides it sideways, and &minus;f(x) flips it over the x-axis. Learn these moves once and they work for every curve.</p>
<p>The shape of a graph tells you about its equation. A cubic always crosses the x-axis at least once, but may cross it three times. A graph that is a mirror image of itself in the y-axis, such as y = x&sup2;, is called even. One that looks the same after a half turn about the origin, such as y = x&sup3;, is called odd.</p>
<p>Calculus asks one more question: how steep is a curve at one exact point? The answer is the gradient of the tangent there, found at A level by differentiating. It connects the shape of a curve to its equation.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'functions', why: 'domain, range, inverse and composite functions, written with proper notation.' },
      { id: 'graph-transformations', why: 'stretches as well as slides and flips, shown on any graph.' },
      { id: 'graphs-polynomials', why: 'sketching cubics and quartics from their factors, and graphs of reciprocals.' },
      { id: 'differentiation-basics', why: 'the exact gradient of a curve at any point.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Ignoring air resistance, the path of a thrown ball is a parabola, the graph of a quadratic.' },
      { subject: 'Biology', note: 'A population with plenty of food can grow exponentially, and its graph curves steeply upwards.' },
      { subject: 'Economics', note: 'Supply and demand are drawn as curves, and the price where they cross is the point where the market balances.' },
    ],
    puzzle: {
      q: 'The curve y = x&sup2; + k and the line y = 2x touch at exactly one point. Find k and the point where they touch.',
      a: 'Where they meet, x&sup2; + k = 2x, so x&sup2; &minus; 2x + k = 0. Touching at one point means one solution, so the discriminant is zero: (&minus;2)&sup2; &minus; 4 &times; 1 &times; k = 4 &minus; 4k = 0, so k = 1. Then x&sup2; &minus; 2x + 1 = (x &minus; 1)&sup2; = 0, so x = 1 and y = 2. They touch at (1, 2). Check: 1&sup2; + 1 = 2 and 2 &times; 1 = 2.',
    },
  },

  'histograms-cumulative-frequency': {
    deeper: `<p>In a {term:histogram|histogram} it is the area of a bar, not its height, that shows the frequency. Frequency density is frequency &divide; class width, so a wide class is not made to look more important than a narrow one.</p>
<p>A cumulative frequency graph gives an estimate of the median and quartiles. It assumes the values in each class are spread evenly, which is rarely exactly true. So an answer read from the graph is an estimate, and you should say so.</p>
<p>Now imagine a histogram with more and more data and narrower and narrower bars. The tops of the bars start to look like a smooth curve, and the total area under it stays equal to the total frequency. Probabilities for measurements such as height are found from areas like this. That idea is behind the normal distribution, which you meet at A level.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'definite-integrals', why: 'area under a curve is found by adding up thin strips, much like the bars of a histogram.' },
    ],
    subjects: [
      { subject: 'Health', note: 'Child growth charts use percentile lines, which come from cumulative frequency in a large group of children.' },
      { subject: 'Geography', note: 'A population pyramid is a histogram of ages, laid on its side and split into male and female.' },
      { subject: 'Economics', note: 'Incomes usually have a long tail of high earners, so the mean is above the median.' },
    ],
    puzzle: {
      q: 'A histogram has three bars. For 0 &lt; x &le; 10 the frequency density is 2. For 10 &lt; x &le; 30 the frequency density is 1.5. For 30 &lt; x &le; 60 the frequency density is 0.5. Find the total frequency, and estimate how many values are 20 or less.',
      a: 'Frequency = frequency density &times; class width. The three classes have 2 &times; 10 = 20, 1.5 &times; 20 = 30 and 0.5 &times; 30 = 15 values, so the total is 65. For the number 20 or less, take all 20 from the first class, plus half of the second class, because 10 to 20 is half of its width: 1.5 &times; 10 = 15. The estimate is 20 + 15 = 35.',
    },
  },

  'conditional-probability': {
    deeper: `<p>The rule behind the tree diagram is P(A given B) = P(A and B) &divide; P(B). The order matters: P(A given B) is usually not the same as P(B given A). Most people mix these up without noticing.</p>
<p>Here is a famous example. A disease affects 1 person in 100. A test is correct 95% of the time, whether or not you have the disease. You test positive. What is the chance you have it? Many people say 95%, but it is only about 16%. In 2000 people, 20 are ill and 19 of them test positive. Of the 1980 healthy people, 5% (99 people) also test positive. So 19 of the 118 positive tests are for ill people, which is about 16%. A {term:frequency-tree|frequency tree} makes it clear.</p>
<p>Turning P(positive given ill) into P(ill given positive) is called Bayes' theorem, named after Thomas Bayes, an 18th-century minister and mathematician.</p>`,
    next: {},
    also: [],
    alevel: [
      { id: 'binomial-positive', why: 'the chance of exactly r successes in n repeated trials uses the numbers from a binomial expansion.' },
    ],
    subjects: [
      { subject: 'Medicine', note: 'Doctors must think about how common a condition is, as well as how accurate a test is, before they interpret a positive result.' },
      { subject: 'Computing', note: 'Some email spam filters use Bayes\' theorem: how likely is a message to be spam, given the words in it?' },
      { subject: 'Law', note: 'The prosecutor\'s fallacy is mixing up P(evidence given innocent) with P(innocent given evidence).' },
    ],
    puzzle: {
      q: 'A school has 1000 students. 40 of them play in the orchestra, and 30 of those 40 are in Year 10 or below. Of the 960 who do not play in the orchestra, 480 are in Year 10 or below. A student chosen at random is in Year 10 or below. What is the probability that they play in the orchestra?',
      a: 'Count the students in Year 10 or below: 30 + 480 = 510. Of those, 30 play in the orchestra, so the probability is 30 &divide; 510 = 1/17, which is about 0.059. Notice that P(Year 10 or below given orchestra) = 30/40 = 0.75 is a very different number. P(A given B) and P(B given A) are not the same.',
    },
  },

  averages: {
    deeper: `<p>The {term:mean|mean}, {term:median|median} and {term:mode|mode} answer different questions, and they can disagree. Think of the data as equal weights on a ruler: the mean is where the ruler balances. The median is the middle value, which hardly cares how extreme the biggest values are. In maths terms, the median is the value with the smallest total distance to all the data, and the mean is the one with the smallest total of squared distances.</p>
<p>That is why one huge {term:outlier|outlier} moves the mean a lot and the median very little. Imagine five salaries of &pound;30 000 and one of &pound;300 000. The mean is &pound;75 000, but the median is &pound;30 000. Neither is wrong, but each tells a different story, so ask which story you want.</p>
<p>An average does not say how spread out the data is. Two classes can both have a mean of 60% but one has everyone near 60% and the other has pupils at 20% and 100%. At A level, a number called the standard deviation measures spread.</p>`,
    next: {
      'histograms-cumulative-frequency': 'these charts show the whole spread of the data, not only the middle.',
    },
    also: [],
    alevel: [],
    subjects: [
      { subject: 'Sport', note: 'A cricketer\'s batting average is their total runs divided by the number of times they were out, not the number of innings.' },
      { subject: 'Geography', note: 'Climate figures are usually given as averages over many years, so one wet or dry year does not distort them.' },
      { subject: 'Economics', note: 'Reports of average income can mean the mean or the median, and the two can be very different.' },
    ],
    puzzle: {
      q: 'Five whole numbers have a mean of 6, a median of 5 and a mode of 4. Find a set of five that works, then find how many different sets there are.',
      a: 'Put them in order: a, b, c, d, e. The median is the middle one, so c = 5. The total is 5 &times; 6 = 30. For 4 to be the mode, it must appear at least twice, so a = b = 4. That leaves d + e = 30 &minus; 4 &minus; 4 &minus; 5 = 17. d and e are at least 5. But d cannot be 5, because then 5 would appear twice and tie with 4 as the mode. So d is at least 6. Also d and e cannot be equal, because 17 is odd, so d is less than e. The sets are 4, 4, 5, 6, 11 and 4, 4, 5, 7, 10 and 4, 4, 5, 8, 9. There are exactly 3.',
    },
  },
};
