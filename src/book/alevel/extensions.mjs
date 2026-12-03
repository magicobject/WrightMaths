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

export const EXTENSIONS = {
  // ---------- Year 1, batch 1 (the first 11 Year 1 topics, in topic-graph order) ----------

  'proof-methods': {
    deeper: `<p>Checking cases is not proof, and the best-known warning is a formula. {m:n^2+n+41} gives a prime for every whole number from {m:n=0} up to {m:n=39}: forty primes in a row. Then {m:n=40} gives {m:1681}, which is {m:41^2}. A pattern that holds forty times can still fail on the forty-first.</p>
<p>Exhaustion can still be a real proof when the list of cases is finite. The four colour theorem (any map can be coloured with four colours so that regions sharing a border differ) was proved in 1976 by reducing the problem to a large but finite list of cases and checking them by computer. Mathematicians argued for a while about whether a proof nobody can read in one sitting counts; most now accept it.</p>
<p>The words &ldquo;for all&rdquo; and &ldquo;there exists&rdquo; matter. To disprove a &ldquo;for all&rdquo; statement, one counterexample is enough. To prove a &ldquo;there exists&rdquo; statement, one example is enough. Mixing the two up is one of the commonest mistakes in proof.</p>`,
    next: {
      'proof-contradiction': 'assume the opposite of what you want, and show that it leads to something impossible. It uses the same logic of &ldquo;implies&rdquo; and &ldquo;if and only if&rdquo; that you have practised here.',
    },
    further: [
      { name: 'Proof by induction', why: 'proving a statement for every positive whole number, by showing it holds for the first one and passes from each number to the next.' },
    ],
    university: [
      { name: 'Introduction to proof and logic', why: 'the first-year course that makes &ldquo;for all&rdquo;, &ldquo;there exists&rdquo; and how to negate a statement precise.' },
    ],
    subjects: [
      { subject: 'Computer science', note: 'Showing that a program is correct uses the same moves: state what is true at the start, then show that every step keeps it true.' },
      { subject: 'Philosophy', note: 'Logic classes study valid arguments, and mistaking a statement for its converse is a classic fault there as well as in maths.' },
    ],
    puzzle: [
      {
        q: `<p>Show that the product of four consecutive whole numbers, plus 1, is always a perfect square. Try {m:1*2*3*4+1} first, then prove it for the numbers {m:n}, {m:n+1}, {m:n+2} and {m:n+3}.</p>`,
        hint: 'Multiply the outer pair together and the inner pair together, and compare what you get.',
        a: `Check: {m:1*2*3*4+1=25=5^2}. In general, {m:n(n+3)=n^2+3n} and {m:(n+1)(n+2)=n^2+3n+2}. Let {m:m=n^2+3n}. Then the product plus 1 is {m:m(m+2)+1=m^2+2m+1=(m+1)^2}, which is {m:(n^2+3n+1)^2}: a perfect square, for every whole number {m:n}.`,
      },
      {
        q: `<p>Using the {m:n^2+n+41} pattern above: why is the formula not prime when {m:n=41}, even without calculating it? Explain, and say why {m:n=40} is the smallest positive whole number that fails.</p>`,
        a: `When {m:n=41}, every term has a factor of 41: {m:41^2+41+41=41(41+1+1)=41*43}, so it is not prime. That explains why the formula must fail somewhere by {m:n=41}. The first failure is earlier: {m:40^2+40+41=1681=41*41}. For {m:n} from 1 to 39 the values are all prime (a calculator or a short program confirms this, and it is the case-by-case checking that exhaustion allows), so 40 is the smallest positive whole number that fails.`,
      },
    ],
  },

  'indices-surds': {
    deeper: `<p>The index laws are not arbitrary. Once you insist that {m:a^m*a^n=a^(m+n)} always works, the definitions are forced: {m:a^0} must be 1, {m:a^(-n)} must be {m:frac(1, a^n)}, and {m:a^(1/2)} must be a square root of {m:a}. The rules came first, and the meanings of zero, negative and fractional indices followed.</p>
<p>Surds can hide inside each other. For example {m:sqrt(3+2*sqrt(2))=1+sqrt(2)}, because {m:(1+sqrt(2))^2=3+2*sqrt(2)}. Not every nested root simplifies, but when it does you find it by squaring a guess of the form {m:a+b*sqrt(2)} and matching the two parts.</p>
<p>What would {m:2^(sqrt(2))} mean? You cannot multiply 2 by itself &ldquo;root two times&rdquo;. The usual answer is to take rational powers such as 2<sup>1.4</sup>, 2<sup>1.41</sup>, 2<sup>1.414</sup> that get closer and closer, and use the number they approach. That idea is made precise in university analysis.</p>`,
    gcse: [
      { id: 'indices', why: 'the index laws, now with fractional and negative powers.' },
      { id: 'surds', why: 'simplifying and rationalising, now with brackets and conjugates.' },
    ],
    next: {
      quadratics: 'the quadratic formula and completing the square produce surds, and you need to simplify them exactly.',
      'binomial-positive': 'expanding a bracket such as {m:(1+sqrt(2))^4} uses the index laws and surd arithmetic together.',
      'series-geometric': 'the terms {m:ar^(n-1)} are powers, and the sum formulas rely on the index laws.',
      'exponentials-logs': 'the log laws are the index laws read the other way round.',
      'differentiation-basics': 'writing roots and reciprocals as powers lets one rule handle them all.',
    },
    further: [
      { name: 'Complex numbers', why: 'a new number {m:i} with {m:i^2=-1} lets you take the square root of a negative number, in the same spirit as surds extend the whole numbers.' },
    ],
    university: [
      { name: 'Number systems', why: 'numbers of the form {m:a+b*sqrt(2)} with whole-number {m:a} and {m:b} can be added, subtracted and multiplied without leaving the set; with rational {m:a} and {m:b} you can divide as well, once you rationalise the denominator. Degrees in pure maths study this kind of structure.' },
      { name: 'Analysis', why: 'defines {m:a^x} for any real {m:x} carefully, and proves that the index laws still hold.' },
    ],
    subjects: [
      { subject: 'Paper sizes', note: 'A4, A3 and so on have sides in the ratio {m:sqrt(2)} to 1, so folding a sheet in half gives a smaller sheet of exactly the same shape.' },
      { subject: 'Music', note: 'In equal temperament each semitone multiplies the frequency by {m:2^(1/12)}, so twelve semitones double it: one octave.' },
      { subject: 'Computing', note: 'Computers store most irrational numbers, and many fractions, as rounded binary approximations. That is why 0.1 + 0.2 shows as 0.30000000000000004 in many programming languages.' },
    ],
    puzzle: [
      {
        q: `<p>Find whole numbers {m:a} and {m:b} so that {m:sqrt(17+12*sqrt(2))=a+b*sqrt(2)}.</p>`,
        hint: 'Square the right-hand side, then match the whole-number part and the {m:sqrt(2)} part.',
        a: `Squaring gives {m:(a+b*sqrt(2))^2=a^2+2b^2+2ab*sqrt(2)}. Matching parts: {m:a^2+2b^2=17} and {m:2ab=12}, so {m:ab=6}. Try the factor pairs of 6: {m:a=3,~b=2} gives {m:9+8=17}. So {m:sqrt(17+12*sqrt(2))=3+2*sqrt(2)}.`,
      },
      {
        q: `<p>Without a calculator, which is bigger: {m:sqrt(2)} or {m:root(3, 3)} (the cube root of 3)?</p>`,
        hint: 'Raise both to the same power so that neither has a root left.',
        a: `Raise both to the power 6, which is a multiple of both 2 and 3. {m:(sqrt(2))^6=2^3=8} and {m:(root(3, 3))^6=3^2=9}. Both numbers are positive, so the one with the larger sixth power is larger: {m:root(3, 3)} is bigger.`,
      },
    ],
  },

  quadratics: {
    deeper: `<p>If a quadratic {m:ax^2+bx+c=0} has roots {m:alpha} and {m:beta}, then {m:alpha+beta=-frac(b, a)} and {m:alpha*beta=frac(c, a)}. These come from comparing {m:ax^2+bx+c} with {m:a(x-alpha)(x-beta)}. They let you answer questions about the roots without finding them, and they stay true when the roots are not real (the discriminant is negative), as you will see with complex numbers.</p>
<p>Completing the square is where the quadratic formula comes from: do it on {m:ax^2+bx+c=0} with letters instead of numbers and the formula drops out. Historians think that clay tablets from Babylon nearly four thousand years old contain methods equivalent to solving quadratics, though not written with letters.</p>
<p>There are formulas for cubic and quartic equations, but they are long. For fifth-degree equations there is no formula using only {m:+}, {m:-}, {m:*}, division and roots that solves every one. This is the Abel&ndash;Ruffini theorem, from the early nineteenth century. Particular quintics can still be solved; it is the general formula that cannot exist.</p>`,
    gcse: [
      { id: 'quadratic-equations', why: 'factorising and the formula, which now get completing the square and the discriminant.' },
    ],
    next: {
      simultaneous: 'a line and a curve meet where a quadratic holds, and the discriminant counts the meeting points.',
      inequalities: 'the sign of a quadratic between and outside its roots decides the solution set.',
      polynomials: 'the factor theorem is the quadratic idea of &ldquo;root means factor&rdquo; for higher powers.',
      circles: 'a circle is a quadratic in two variables, and completing the square reads off its centre.',
      'trig-identities': 'many trig equations are quadratics in {m:sin x}, {m:cos x} or {m:tan x}.',
      'exponentials-logs': 'an equation such as {m:4^x-3*2^x+2=0} is a quadratic in {m:2^x}.',
    },
    further: [
      { name: 'Complex numbers', why: 'every quadratic with real coefficients has two roots once complex numbers are allowed, and when the discriminant is negative they are a conjugate pair.' },
      { name: 'Roots of polynomial equations', why: 'the sum and product of roots of a quadratic extend to cubics and quartics.' },
    ],
    university: [
      { name: 'Linear algebra', why: 'the eigenvalues of a 2 by 2 matrix are the roots of a quadratic, and the discriminant tells you what kind they are.' },
      { name: 'Galois theory', why: 'explains exactly why the general quintic has no formula, by studying the symmetries of the roots.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'The height of a thrown object, {m:h=ut-frac(1, 2)*g*t^2}, is a quadratic in time, so it reaches the same height on the way up and on the way down.' },
      { subject: 'Engineering', note: 'A satellite dish or torch reflector is a paraboloid: turn a parabola about its axis. Its quadratic shape sends rays parallel to its axis to one point.' },
      { subject: 'Economics', note: 'A simple model of profit against price is a quadratic, so the best price is at its maximum. Real markets are more complicated than the model.' },
    ],
    puzzle: {
      q: `<p>The roots of {m:x^2-5x+3=0} are {m:alpha} and {m:beta}. Without finding {m:alpha} or {m:beta}, find {m:alpha^2+beta^2}, and write down a quadratic equation whose roots are {m:alpha^2} and {m:beta^2}.</p>`,
      a: `The sum is {m:alpha+beta=5} and the product is {m:alpha*beta=3}. Then {m:alpha^2+beta^2=(alpha+beta)^2-2*alpha*beta=25-6=19}. The new roots have sum 19 and product {m:alpha^2*beta^2=(alpha*beta)^2=9}. A quadratic with sum of roots 19 and product 9 is {m:x^2-19x+9=0}.`,
    },
  },

  simultaneous: {
    deeper: `<p>Two lines meet at one point, never (they are parallel) or everywhere (they are the same line). A line and a parabola can meet twice, once (the line is a tangent) or not at all, and the discriminant tells you which. Two curves of degree two (conics, such as ellipses or parabolas turned at an angle) can meet in up to four points, but two parabolas of the form {m:y=ax^2+bx+c} meet at most twice.</p>
<p>Some pairs of equations look hard but are quadratics in disguise. If you are told {m:x+y} and {m:xy}, then {m:x} and {m:y} are the two roots of {m:t^2-(x+y)t+xy=0}. Equations that stay the same when {m:x} and {m:y} swap are called symmetric, and they often yield to this idea.</p>
<p>Elimination is the first step of a general method. Applied to three equations in three unknowns, or a hundred in a hundred, the same idea (subtract a multiple of one equation from another to remove an unknown) is what computers do, and it is called Gaussian elimination.</p>`,
    gcse: [
      { id: 'simultaneous-equations', why: 'elimination and substitution, now with a quadratic as one of the equations.' },
    ],
    further: [
      { name: 'Matrices', why: 'a system of linear equations can be written as one matrix equation, and the determinant says whether there is exactly one solution.' },
      { name: 'Vectors: lines and planes', why: 'three equations in three unknowns describe three planes, which can meet at a point, along a line, or not at all.' },
    ],
    university: [
      { name: 'Linear algebra', why: 'treats solving linear systems of any size, including when there is no solution or infinitely many, using Gaussian elimination and rank.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'A simple supply curve and demand curve meet at the equilibrium price: that is a pair of simultaneous equations.' },
      { subject: 'Chemistry', note: 'Balancing a complicated chemical equation can be done by writing one equation for each element and solving the unknown coefficients together.' },
      { subject: 'Computer graphics', note: 'Finding where a ray of light meets a surface is solving simultaneous equations, millions of times a second.' },
    ],
    puzzle: {
      q: `<p>Find every solution of {m:x^2+y^2=10} and {m:xy=3}.</p>`,
      hint: 'Look at {m:(x+y)^2} and {m:(x-y)^2}.',
      a: `{m:(x+y)^2=x^2+y^2+2xy=10+6=16}, so {m:x+y=4} or {m:x+y=-4}. With {m:xy=3}, {m:x} and {m:y} are the roots of {m:t^2-4t+3=0}, that is {m:t=1} and {m:t=3}, or of {m:t^2+4t+3=0}, that is {m:t=-1} and {m:t=-3}. The four solutions are {m:(1, 3)}, {m:(3, 1)}, {m:(-1, -3)} and {m:(-3, -1)}. Check {m:(1, 3)}: {m:1+9=10} and {m:1*3=3}.`,
    },
  },

  inequalities: {
    deeper: `<p>One of the most useful inequalities has a short proof. For positive numbers {m:a} and {m:b}, {m:frac(a+b, 2)>=sqrt(ab)}: the mean of two numbers is at least their geometric mean, with equality only when {m:a=b}. The proof starts from the fact that a square is never negative: {m:(sqrt(a)-sqrt(b))^2>=0}. It is called the AM&ndash;GM inequality, and it extends to any number of positive numbers.</p>
<p>It turns optimisation problems into inequalities. For {m:x>0}, {m:x+frac(1, x)>=2}, with equality at {m:x=1}, so you know the smallest value without calculus.</p>
<p>Solution sets can be several separate intervals joined with &ldquo;or&rdquo;. A good habit is to sketch the graph first: the inequality {m:f(x)>0} is the question &ldquo;where is the graph above the axis?&rdquo;.</p>`,
    gcse: [
      { id: 'inequalities', why: 'linear inequalities and shading regions; now with quadratics and interval notation.' },
    ],
    next: {
      modulus: '{m:abs(x-a)<d} says that {m:x} is within distance {m:d} of {m:a}; you solve it with the interval ideas from here.',
    },
    further: [
      { name: 'Complex numbers: loci and regions', why: 'inequalities such as |z - 2| &le; 3 describe a disc in the complex plane.' },
    ],
    university: [
      { name: 'Analysis', why: 'the exact definition of a limit is a statement made of inequalities, and much of the course is about estimating how big or small things can be.' },
      { name: 'Optimisation', why: 'a feasible region cut out by linear inequalities, and a function to make as large or small as possible on it, is a standard problem in operational research.' },
    ],
    subjects: [
      { subject: 'Engineering', note: 'A tolerance such as &ldquo;5.00 mm, give or take 0.02&rdquo; is the inequality |x - 5| &le; 0.02.' },
      { subject: 'Economics', note: 'A budget limit is an inequality, and the set of affordable choices is a region on a graph.' },
      { subject: 'Statistics', note: 'A confidence interval is a range of values written as an inequality, which is why interval notation matters there.' },
    ],
    puzzle: [
      {
        q: `<p>Show that for every positive {m:x}, {m:x+frac(4, x)>=4}. When does equality hold?</p>`,
        hint: 'Start from {m:(x-2)^2>=0}.',
        a: `{m:(x-2)^2>=0}, so {m:x^2-4x+4>=0}, so {m:x^2+4>=4x}. Dividing by {m:x}, which is positive, keeps the direction: {m:x+frac(4, x)>=4}. Equality needs {m:(x-2)^2=0}, so it holds only at {m:x=2}.`,
      },
      {
        q: `<p>Prove that {m:a^2+b^2+c^2>=ab+bc+ca} for all real numbers {m:a}, {m:b} and {m:c}.</p>`,
        hint: 'Think about {m:(a-b)^2}, {m:(b-c)^2} and {m:(c-a)^2}.',
        a: `Add the three squares: {m:(a-b)^2+(b-c)^2+(c-a)^2=2a^2+2b^2+2c^2-2ab-2bc-2ca}. Each square is at least 0, so the sum is at least 0, and dividing by 2 gives {m:a^2+b^2+c^2-ab-bc-ca>=0}. Equality needs all three squares to be 0, that is {m:a=b=c}.`,
      },
    ],
  },

  polynomials: {
    deeper: `<p>The factor theorem has a sharper cousin for whole-number coefficients. If a fraction {m:frac(p, q)} in lowest terms is a root of a<sub>n</sub>x<sup>n</sup> + ... + a<sub>0</sub> with whole-number coefficients, then {m:p} divides a<sub>0</sub> and {m:q} divides a<sub>n</sub>. That gives a short list of candidates to test, instead of guessing. It does not say that any of them works.</p>
<p>A polynomial of degree {m:n} has at most {m:n} real roots. If complex numbers are allowed, it has exactly {m:n}, counting repeated roots as many times as they repeat; this is called the fundamental theorem of algebra, and it is a theorem you meet at university. It explains why a cubic with real coefficients always has at least one real root: the other two roots can only be real, or a complex pair.</p>
<p>Polynomials are determined by few facts. Through any {m:n+1} points with different {m:x}-values there is exactly one polynomial of degree at most {m:n}, so a quadratic is fixed by three points.</p>`,
    gcse: [
      { id: 'quadratic-equations', why: 'factorising a quadratic, which the factor theorem extends to any degree.' },
    ],
    next: {
      'graphs-polynomials': 'roots and factors tell you exactly where a polynomial graph crosses or touches the axis.',
      'algebraic-fractions': 'dividing one polynomial by another, with a remainder, is how an improper algebraic fraction is split up.',
    },
    further: [
      { name: 'Roots of polynomials', why: 'the sums and products of the roots of a cubic or quartic in terms of its coefficients, a step beyond the quadratic case.' },
      { name: 'Complex numbers', why: 'a polynomial with real coefficients has its non-real roots in conjugate pairs.' },
    ],
    university: [
      { name: 'Abstract algebra', why: 'polynomial division works like long division of whole numbers, and the same ideas are used to study polynomials over many number systems.' },
      { name: 'Numerical analysis', why: 'fitting a polynomial through given data points, and understanding how good the fit is.' },
    ],
    subjects: [
      { subject: 'Computer science', note: 'Error-correcting codes of the Reed&ndash;Solomon type, used in QR codes and on discs, are built from polynomials over a finite set of numbers.' },
      { subject: 'Design and engineering', note: 'B&eacute;zier curves, which are polynomial curves (often cubic), draw smooth shapes in fonts and vector graphics.' },
      { subject: 'Physics', note: 'Complicated functions are often replaced by a polynomial close to them near a chosen point, which is the idea behind Taylor series.' },
    ],
    puzzle: [
      {
        q: `<p>A polynomial {m:p(x)} leaves remainder 3 when divided by {m:(x-1)} and remainder 5 when divided by {m:(x-2)}. What is the remainder when it is divided by {m:(x-1)(x-2)}?</p>`,
        hint: 'The remainder on dividing by a quadratic has the form {m:ax+b}.',
        a: `Write {m:p(x)=(x-1)(x-2)q(x)+ax+b}. The remainder theorem gives {m:p(1)=3} and {m:p(2)=5}. Putting in {m:x=1} and {m:x=2} makes the first part vanish: {m:a+b=3} and {m:2a+b=5}. So {m:a=2} and {m:b=1}, and the remainder is {m:2x+1}.`,
      },
      {
        q: `<p>Use the idea about {m:frac(p, q)} above to list the possible rational roots of {m:2x^3-3x^2-3x+2=0}, then find all its roots.</p>`,
        a: `{m:p} divides 2 and {m:q} divides 2, so the candidates are &plusmn;1, &plusmn;2 and &plusmn;{m:frac(1, 2)}. Testing: {m:x=2} gives {m:16-12-6+2=0}. So {m:(x-2)} is a factor, and dividing gives {m:2x^2+x-1=(2x-1)(x+1)}. The roots are {m:x=2}, {m:x=frac(1, 2)} and {m:x=-1}.`,
      },
    ],
  },

  'graphs-polynomials': {
    deeper: `<p>A polynomial of degree {m:n} has at most {m:n-1} turning points. A cubic has at most two, a quartic at most three. When a root is repeated an odd number of times the graph crosses the axis there (flattening out if it is repeated three times or more, as in {m:(x-1)^3}); repeated an even number of times, as in {m:(x-1)^2}, it touches the axis and turns back.</p>
<p>Because a polynomial has no breaks or jumps, a cubic that goes from below the axis to above it must cross it somewhere. This idea, called the intermediate value theorem, is what you use to prove a root exists even before you can find it.</p>
<p>Reciprocal graphs hide a subtle shape. The graph of {m:y=x+frac(1, x)} has the line {m:x=0} as a vertical asymptote and, for large {m:x}, comes closer and closer to the line {m:y=x}: an oblique asymptote. Sketching graphs of fractions with these features is a skill in Further Mathematics.</p>`,
    gcse: [
      { id: 'functions-graphs', why: 'sketching and reading cubic and reciprocal graphs, now with roots and factors in a systematic method.' },
    ],
    next: {
      'graph-transformations': 'once you can sketch a polynomial, a translation or stretch moves the sketch rather than starting again.',
    },
    further: [
      { name: 'Rational functions', why: 'sketching {m:frac(f(x), g(x))} with vertical, horizontal and oblique asymptotes.' },
      { name: 'Roots of polynomials', why: 'what the sums and products of roots say about the sketch.' },
    ],
    university: [
      { name: 'Analysis', why: 'proves the intermediate value theorem, and studies what &ldquo;no breaks&rdquo; (continuity) means exactly.' },
      { name: 'Algebraic geometry', why: 'the study of curves and surfaces defined by polynomial equations, which begins from sketches like these.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'Textbook cost models often use a cubic total cost curve, which gives the familiar U-shaped average cost.' },
      { subject: 'Engineering', note: 'The sag of a simple loaded beam is described by a polynomial in the distance along it; for a beam fixed at one end with a load on the other, it is a cubic.' },
      { subject: 'Physics', note: 'Inverse-square laws, such as the brightness of a light or the pull of gravity, give reciprocal-type graphs.' },
    ],
    puzzle: {
      q: `<p>For which values of {m:k} does {m:x^3-3x+k=0} have three different real roots? Use the identities {m:x^3-3x+2=(x-1)^2(x+2)} and {m:x^3-3x-2=(x+1)^2(x-2)} to sketch {m:y=x^3-3x}.</p>`,
      hint: 'Where does {m:y=x^3-3x} touch the lines {m:y=-2} and {m:y=2}?',
      a: `From the first identity, {m:x^3-3x=-2} has a double root at {m:x=1}, so the graph touches {m:y=-2} there and stays above it nearby, so the graph has a local minimum point {m:(1, -2)}. From the second, it touches {m:y=2} at {m:x=-1}, a local maximum point {m:(-1, 2)}. The equation {m:x^3-3x+k=0} says {m:x^3-3x=-k}, so we need the horizontal line {m:y=-k} to cut the curve three times. That happens when {m:-2<-k<2}, that is {m:-2<k<2}. At {m:k=2} or {m:k=-2} two of the roots coincide.`,
    },
  },

  'graph-transformations': {
    deeper: `<p>The order of transformations matters. To sketch {m:y=f(2x+4)}, notice that {m:2x+4=2(x+2)}: stretch {m:y=f(x)} horizontally by scale factor {m:frac(1, 2)} to get {m:f(2x)}, then translate by 2 to the left. The order matters because the size of the translation changes: translate first and you need 4 to the left and then stretch by scale factor {m:frac(1, 2)}; stretch first and you need only 2 to the left. Translating by 2 and then stretching gives {m:f(2x+2)}, which is a different graph.</p>
<p>Some functions are even, with {m:f(-x)=f(x)}: the graph reflects onto itself in the {m:y}-axis. Others are odd, with {m:f(-x)=-f(x)}: the graph looks the same turned by half a turn about the origin. Every function can be split into an even part and an odd part, {m:frac(f(x)+f(-x), 2)} and {m:frac(f(x)-f(-x), 2)}, which is the starting point of Fourier analysis.</p>
<p>Transformations explain why all parabolas are the same shape. Every curve {m:y=ax^2+bx+c} is {m:y=x^2} stretched, reflected if {m:a} is negative, and moved; and parabolas of different sizes are similar (enlargements of each other). The same is not true of ellipses: a long thin one and a nearly round one are not similar, so they are different shapes, not simply different sizes.</p>`,
    gcse: [
      { id: 'functions-graphs', why: 'the first look at moving graphs, now written with function notation.' },
    ],
    next: {
      functions: 'a transformation of a graph is a composite function, and reflecting in {m:y=x} gives the inverse function.',
      'differentiation-basics': 'translating a curve slides its gradient with it, and stretching scales the gradients.',
    },
    further: [
      { name: 'Matrices and transformations', why: 'stretches, reflections and rotations of the plane can each be written as a matrix.' },
      { name: 'Complex numbers', why: 'multiplying by a complex number stretches and rotates the plane at once.' },
    ],
    university: [
      { name: 'Fourier analysis', why: 'builds complicated waves from stretched and shifted copies of sine curves, and splits functions into even and odd parts.' },
      { name: 'Group theory', why: 'studies the symmetries of shapes and functions, such as reflections and half turns.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'Amplitude, frequency and phase of a wave are a stretch up, a stretch across and a translation of a sine graph.' },
      { subject: 'Music technology', note: 'Changing the volume of a sound scales its wave graph vertically; changing the pitch scales it horizontally.' },
      { subject: 'Computer graphics', note: 'Moving, scaling and flipping a sprite on screen are translations, stretches and reflections of its coordinates.' },
    ],
    puzzle: [
      {
        q: `<p>Describe a sequence of transformations that takes {m:y=x^2} to {m:y=2x^2-8x+5}.</p>`,
        hint: 'Complete the square first.',
        a: `{m:2x^2-8x+5=2(x-2)^2-3}. Start with {m:y=x^2}, stretch vertically with scale factor 2 to get {m:y=2x^2}, then translate by 2 to the right and 3 down: {m:y=2(x-2)^2-3}.`,
      },
      {
        q: `<p>Write {m:f(x)=(x+1)^3} as the sum of an even function and an odd function.</p>`,
        a: `{m:f(x)=x^3+3x^2+3x+1} and {m:f(-x)=-x^3+3x^2-3x+1}. The even part is {m:frac(f(x)+f(-x), 2)=3x^2+1} and the odd part is {m:frac(f(x)-f(-x), 2)=x^3+3x}. Adding them gives {m:f(x)} again.`,
      },
    ],
  },

  'straight-lines': {
    deeper: `<p>For a line {m:ax+by+c=0} the distance from a point {m:(x_0, y_0)} to the line is {m:frac(abs(a*x_0+b*y_0+c), sqrt(a^2+b^2))}. It comes from finding the foot of the perpendicular, and it is quicker than doing that by hand each time.</p>
<p>Two lines with gradients {m:m_1} and {m:m_2} are perpendicular exactly when {m:m_1*m_2=-1}, as long as neither is vertical. A vertical line has no gradient, which is one reason the general form {m:ax+by+c=0} is useful.</p>
<p>When data is roughly a straight line, which line is &ldquo;best&rdquo;? A standard choice is the line that makes the sum of the squares of the vertical gaps as small as possible, called the least-squares line. This is the idea behind the regression line you meet in Statistics.</p>`,
    gcse: [
      { id: 'coordinates-graphs', why: 'gradient and {m:y=mx+c}, now with general form and perpendicular bisectors.' },
    ],
    next: {
      simultaneous: 'two lines meet where their equations are solved together.',
      inequalities: 'a line splits the plane in two, and one side is an inequality.',
      circles: 'a tangent to a circle is perpendicular to the radius, so its gradient comes from the negative reciprocal.',
      'exp-modelling': 'taking logarithms turns {m:y=ab^x} into a straight line, so you can read the model from a gradient and an intercept.',
      'differentiation-applications': 'a tangent is a straight line whose gradient comes from calculus.',
    },
    further: [
      { name: 'Vector equations of lines and planes', why: 'lines in three dimensions have no single gradient, so they are written as a point plus a multiple of a direction; the shortest distance from a point to a line or plane is also covered.' },
    ],
    university: [
      { name: 'Linear algebra', why: 'lines and planes are the solutions of linear equations, and the subject extends this to any number of dimensions.' },
      { name: 'Statistics', why: 'least-squares regression, and how to say how well a line fits.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'On a distance&ndash;time graph for steady motion, the gradient is the speed and the intercept is the starting position.' },
      { subject: 'Economics', note: 'A simple cost model has a fixed cost (the intercept) plus a cost per item (the gradient).' },
      { subject: 'Geography', note: 'Road signs give slope as a percentage, which is a gradient written as a hundredth: a gradient of 0.1 is a 10% slope.' },
    ],
    puzzle: [
      {
        q: `<p>The triangle has corners {m:A(0, 0)}, {m:B(6, 0)} and {m:C(2, 4)}. Find the point equally far from all three corners, and the distance.</p>`,
        hint: 'It lies on the perpendicular bisector of each side. You need only two of them.',
        a: `The perpendicular bisector of {m:AB} is {m:x=3}. {m:AC} has midpoint {m:(1, 2)} and gradient 2, so its bisector has gradient {m:-frac(1, 2)}: {m:y-2=-frac(1, 2)(x-1)}. At {m:x=3} this gives {m:y=1}. So the point is {m:(3, 1)}. Check with {m:BC}: its midpoint is {m:(4, 2)}, gradient {m:-1}, so its bisector is {m:y=x-2}, which passes through {m:(3, 1)}. The distance to {m:A} is {m:sqrt(9+1)=sqrt(10)}, and to {m:B} and {m:C} it is also {m:sqrt(10)}.`,
      },
      {
        q: `<p>Find the shortest distance from the origin to the line {m:3x+4y=10}, and the point of the line where it is reached.</p>`,
        a: `The shortest distance is along the perpendicular. The line has gradient {m:-frac(3, 4)}, so the perpendicular through the origin has gradient {m:frac(4, 3)}: {m:y=frac(4, 3)x}. Substituting into {m:3x+4y=10} gives {m:3x+frac(16, 3)x=10}, so {m:frac(25, 3)x=10}, {m:x=frac(6, 5)} and {m:y=frac(8, 5)}. The distance is {m:sqrt(frac(36, 25)+frac(64, 25))=2}. The formula gives the same: {m:frac(10, sqrt(9+16))=2}.`,
      },
    ],
  },

  circles: {
    deeper: `<p>The tangent to {m:x^2+y^2=r^2} at the point {m:(x_1, y_1)} on it has the neat equation {m:x*x_1+y*y_1=r^2}. It follows from the fact that the tangent is perpendicular to the radius.</p>
<p>If two circles meet at two points, subtracting one equation from the other cancels the {m:x^2} and {m:y^2} terms and leaves a straight line: the line through the two meeting points. That is why you can find where circles meet by treating the difference as a line.</p>
<p>A circle can also be described as a locus. The points {m:P} with {m:PA=k*PB} (where {m:k} is a positive number other than 1) form a circle, known as a circle of Apollonius, after the ancient Greek geometer. When {m:k=1} the locus is a straight line instead: the perpendicular bisector of {m:AB}.</p>`,
    gcse: [
      { id: 'circles', why: 'arcs, sectors and the circle as a shape, which now has an equation.' },
      { id: 'circle-theorems', why: 'the tangent&ndash;radius and angle-in-a-semicircle facts, used here to find centres.' },
    ],
    next: {
      parametric: 'a circle is the simplest parametric curve, {m:x=r*cos(t)} and {m:y=r*sin(t)}, and eliminating {m:t} gives back the equation of the circle.',
    },
    further: [
      { name: 'Polar coordinates', why: 'a circle centred on the origin is the simplest polar curve, {m:r=a}, and circles through the origin have equations such as {m:r=2a*cos(theta)}.' },
      { name: 'Complex numbers: loci', why: '|z - a| = r is a circle in the complex plane, and the same distance idea gives lines and other regions.' },
    ],
    university: [
      { name: 'Conic sections', why: 'the circle is one of a family of curves (ellipse, parabola, hyperbola) cut from a cone; degrees study them with the same coordinate methods.' },
      { name: 'Differential geometry', why: 'curvature measures how fast a curve bends; a circle has the same curvature at every point, and the circle that best fits a curve at a point is used to define it.' },
    ],
    subjects: [
      { subject: 'GPS and navigation', note: 'A receiver that knows its distance from a satellite lies on a sphere around it; with several satellites the position is where the spheres meet, the three-dimensional version of finding where circles intersect. (In practice a fourth satellite is used too, to correct the receiver\'s clock.)' },
      { subject: 'Physics', note: 'An object moving at constant speed in a circle of radius {m:r} stays on {m:x^2+y^2=r^2}, and its velocity is along the tangent.' },
    ],
    puzzle: {
      q: `<p>Points {m:A(0, 0)} and {m:B(3, 0)} are given. Show that the points {m:P(x, y)} with {m:PA=2*PB} lie on a circle, and find its centre and radius.</p>`,
      hint: 'Square both sides first, to get rid of the square roots.',
      a: `{m:PA^2=x^2+y^2} and {m:PB^2=(x-3)^2+y^2}. Then {m:PA=2*PB} means {m:x^2+y^2=4((x-3)^2+y^2)=4x^2-24x+36+4y^2}. Rearranging, {m:3x^2+3y^2-24x+36=0}, so {m:x^2+y^2-8x+12=0}. Completing the square, {m:(x-4)^2+y^2=4}. The centre is {m:(4, 0)} and the radius is 2. Check at {m:(6, 0)}: {m:PA=6} and {m:PB=3}, and at {m:(2, 0)}: {m:PA=2} and {m:PB=1}.`,
    },
  },

  'binomial-positive': {
    deeper: `<p>Putting {m:x=1} in {m:(1+x)^n} shows that the numbers in row {m:n} of Pascal's triangle add up to {m:2^n}. Putting {m:x=-1} (for {m:n>=1}) shows that the numbers with alternating signs add up to 0. Small substitutions give big results.</p>
<p>The coefficient nCr counts the ways to choose {m:r} things from {m:n}. When you expand (1 + x)(1 + x) ... (1 + x), each bracket gives either 1 or {m:x}, and the {m:x^r} terms come from choosing {m:r} of the {m:n} brackets to give {m:x}. That is why binomial coefficients appear in counting, and in probability.</p>
<p>The triangle was written about by Pascal in the seventeenth century, but historians have found it in earlier Chinese, Indian and Persian sources, so many people discovered it. If you colour its odd numbers, a pattern of triangles within triangles (the Sierpi&#324;ski triangle) appears.</p>`,
    gcse: [
      { id: 'algebra-basics', why: 'expanding a double bracket, which is the {m:n=2} case.' },
    ],
    next: {
      'binomial-general': 'removing the &ldquo;whole number&rdquo; condition on {m:n} gives an infinite series, which is valid only when {m:x} is small enough ({m:abs(x)<1}).',
    },
    further: [
      { name: 'Complex numbers and de Moivre\'s theorem', why: 'expanding {m:(cos(theta)+i*sin(theta))^n} with the binomial theorem gives formulas for {m:cos(3theta)}, {m:cos(4theta)} and so on.' },
      { name: 'Proof by induction', why: 'a standard way to prove the binomial theorem for every whole number {m:n}.' },
    ],
    university: [
      { name: 'Combinatorics', why: 'counting arrangements and choices, with generating functions built from polynomials like these.' },
      { name: 'Probability', why: 'the probability of exactly {m:r} successes in {m:n} independent trials with success chance {m:p} is nCr &times; {m:p^r*(1-p)^(n-r)}, a term of {m:(p+(1-p))^n}.' },
    ],
    subjects: [
      { subject: 'Statistics', note: 'The binomial distribution, in A-level Statistics, is built from these coefficients.' },
      { subject: 'Computer science', note: 'The number of shortest routes along a grid, moving only right or up, is a binomial coefficient: a route is a choice of which steps go up.' },
      { subject: 'Genetics', note: 'In a simple model, the chance that exactly {m:r} of {m:n} offspring show a trait uses the same coefficients.' },
    ],
    puzzle: [
      {
        q: `<p>Why do the digits of {m:11^4=14641} match row 4 of Pascal's triangle, and why does {m:11^5} not look like row 5 (1, 5, 10, 10, 5, 1)? Find {m:11^5} from the triangle.</p>`,
        hint: 'Write 11 as {m:10+1}.',
        a: `{m:11^n=(10+1)^n}, so the terms are the row {m:n} coefficients times powers of 10. For {m:n=4}: {m:1*10^4+4*10^3+6*10^2+4*10+1=14641}, and each coefficient is a single digit. For {m:n=5}, {m:1*10^5+5*10^4+10*10^3+10*10^2+5*10+1} has coefficients of 10, which carry into the next place. Adding up gives {m:161051}.`,
      },
      {
        q: `<p>Find the sum of the numbers in row 10 of Pascal's triangle (10C0 up to 10C10), and the sum when the signs alternate, 10C0 - 10C1 + 10C2 - ... + 10C10.</p>`,
        hint: 'Put a convenient value of {m:x} into {m:(1+x)^10}.',
        a: `With {m:x=1}, {m:(1+x)^10=2^10=1024}, and the expansion is the sum of the row, so it is 1024. With {m:x=-1}, {m:(1+x)^10=0}, and the expansion is the alternating sum, so it is 0.`,
      },
    ],
  },
};
