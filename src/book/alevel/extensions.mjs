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
  'trig-triangles': {
    deeper: `<p>The sine rule hides a third length. For any triangle, {m:frac(a, sin A)} is equal to {m:2R}, where {m:R} is the radius of the circle through all three corners (the circumcircle). The ratio in the sine rule is the width of that circle.</p>
<p>The cosine rule is Pythagoras with a correction. When the angle is {m:90deg}, {m:cos C = 0} and the correction vanishes. Otherwise the {m:-2ab cos C} term makes the third side shorter or longer, depending on the angle.</p>
<p>These rules are for flat triangles. On a sphere, such as the Earth&rsquo;s surface, the angles of a triangle add up to more than {m:180deg}, so different rules are needed. This matters for long flights and ship routes.</p>`,
    next: {
      'trig-graphs': 'sine and cosine, met here for angles up to 180 degrees, are extended to any angle and drawn as graphs.',
    },
    further: [
      { name: 'Vector (cross) product', why: 'the area of a triangle comes out as half the size of a cross product of two of its sides.' },
    ],
    university: [
      { name: 'Geometry', why: 'triangles on a sphere and on other curved surfaces, where the angle sum is not 180 degrees.' },
    ],
    subjects: [
      { subject: 'Geography and surveying', note: 'triangulation finds a distance you cannot measure directly: measure one baseline and two angles, then use the sine rule.' },
      { subject: 'Physics', note: 'the size of the resultant of two forces at an angle can be found with the cosine rule.' },
    ],
    gcse: [
      { id: 'bearings', why: 'bearings set up many of the triangles you solve with these rules.' },
    ],
    puzzle: {
      q: `A triangle has sides {m:a = 13}, {m:b = 14} and {m:c = 15}. Find the cosine of the angle {m:A} opposite the side of length 13. Then find the area of the triangle, and the radius {m:R} of its circumcircle.`,
      hint: `Use the cosine rule for the angle, then {m:sin A = sqrt(1 - cos^2 A)}. For {m:R}, use {m:frac(a, sin A) = 2R}.`,
      a: `The cosine rule gives {m:cos A = frac(14^2 + 15^2 - 13^2, 2*14*15) = frac(252, 420) = frac(3, 5)}.</p><p>So {m:sin A = frac(4, 5)}, because the angle is acute and {m:(frac(3, 5))^2 + (frac(4, 5))^2 = 1}. The area is {m:frac(1, 2)*14*15*frac(4, 5) = 84}.</p><p>The sine rule gives {m:2R = frac(13, frac(4, 5)) = frac(65, 4)}, so {m:R = frac(65, 8) = 8.125}.`,
    },
  },

  'trig-graphs': {
    deeper: `<p>Sine and cosine are defined for every angle by the unit circle: for an angle {m:theta}, the point on the circle has coordinates {m:(cos theta, sin theta)}. The graphs are the height and the width of that point as it goes round. That is why they repeat every {m:360deg}.</p>
<p>The cosine graph is the sine graph moved {m:90deg} to the left, so {m:cos x = sin(x + 90deg)}. They are one shape in two positions.</p>
<p>Many exact values need more than the standard triangles. For example {m:sin 18deg = frac(sqrt(5) - 1, 4)}, a value linked to the regular pentagon.</p>
<p>Repeating waves can be built by adding sine waves of different frequencies. For a well-behaved repeating curve this is a Fourier series, and it is how sound and images are analysed and compressed.</p>`,
    next: {
      'graph-transformations': 'stretching and shifting a sine wave is a transformation, used to fit a wave to data such as tides.',
      'trig-identities': 'the unit-circle picture gives the identity {m:sin^2 x + cos^2 x = 1}.',
      radians: 'measuring angles by arc length makes these graphs fit the calculus of Year 2.',
    },
    further: [
      { name: 'Hyperbolic functions', why: 'cosh and sinh are built from exponentials and satisfy an identity that echoes sin squared plus cos squared equals one.' },
      { name: 'Complex numbers', why: 'sine and cosine appear together as the two parts of one complex number on the unit circle.' },
    ],
    university: [
      { name: 'Fourier analysis', why: 'breaks a signal into sine waves, the basis of audio and image compression.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'simple harmonic motion, such as a mass on a spring, has a displacement-time graph that is a sine or cosine wave.' },
      { subject: 'Music and sound', note: 'a pure note is a sine wave; its frequency sets the pitch and its amplitude sets the loudness.' },
    ],
    gcse: [
      { id: 'trigonometry', why: 'the first sine, cosine and tangent graphs are drawn there from the same ratios.' },
    ],
    puzzle: {
      q: `How many solutions has {m:sin(x deg) = frac(x, 100)} for {m:x >= 0}? Do not solve it exactly: use a sketch, and think about the gradients near {m:x = 0} and the values at {m:x = 90} and {m:x = 100}.`,
      hint: `Sketch the wave and the straight line {m:y = frac(x, 100)} on one pair of axes. The line reaches {m:y = 1} at {m:x = 100}.`,
      a: `There are two solutions. One is {m:x = 0}. Near the origin the wave climbs faster than the line: it rises by about 0.01745 for each degree and the line by 0.01, so the wave is above the line for small positive {m:x}. At {m:x = 90} the wave is 1 and the line is 0.9, so the wave is still above. At {m:x = 100} the wave is about 0.985 and the line is 1, so the line has overtaken it. The graphs cross once between 90 and 100, at about {m:x = 98.8}. After that the line is above 1, which the wave never reaches, so there are no more crossings.`,
    },
  },

  'trig-identities': {
    deeper: `<p>An identity is true for every angle, so one angle that fails disproves it. Passing a few angles does not prove one, but it is a quick check before you spend time on a proof. Angles such as {m:0deg}, {m:45deg} and {m:90deg} are the easiest to test.</p>
<p>The identity {m:sin^2 x + cos^2 x = 1} is Pythagoras on the unit circle: the point {m:(cos x, sin x)} is always one unit from the origin. Divide it by {m:cos^2 x} and you get {m:1 + tan^2 x = sec^2 x}, a second identity at no extra cost.</p>
<p>All of these identities can be gathered into one. Euler&rsquo;s formula, {m:e^(ix) = cos x + i sin x}, where {m:i} is the square root of {m:-1}, gives the addition and double-angle formulae by multiplying powers of {m:e}.</p>`,
    next: {
      parametric: 'the identity turns {m:x = cos t, y = sin t} into the equation of a circle, {m:x^2 + y^2 = 1}.',
      'trig-reciprocal-inverse': 'dividing the identity by {m:cos^2 x} gives {m:1 + tan^2 x = sec^2 x}, and a similar step gives one for cosec.',
    },
    further: [
      { name: 'Complex numbers and de Moivre\'s theorem', why: 'Euler\'s formula gives multiple-angle identities, such as the one for cos 3x.' },
    ],
    university: [
      { name: 'Complex analysis', why: 'sine, cosine and the exponential are treated as one family of functions.' },
    ],
    subjects: [
      { subject: 'Computer graphics', note: 'rotating a point about the origin uses sine and cosine, and the identity is why the distance from the origin does not change.' },
      { subject: 'Physics', note: 'a point moving steadily round a circle has coordinates that are a cosine and a sine of time, so its distance from the centre stays constant.' },
    ],
    puzzle: {
      q: `Show that {m:sin^6 x + cos^6 x + 3 sin^2 x cos^2 x} has the same value for every {m:x}, and find that value.`,
      hint: `Write {m:a = sin^2 x} and {m:b = cos^2 x}, so {m:a + b = 1}. Expand {m:(a + b)^3}.`,
      a: `With {m:a = sin^2 x} and {m:b = cos^2 x} the expression is {m:a^3 + b^3 + 3ab}. Now {m:(a + b)^3 = a^3 + b^3 + 3ab(a + b)}. Since {m:a + b = 1}, this says {m:1 = a^3 + b^3 + 3ab}. So the expression equals 1 for every {m:x}.`,
    },
  },

  'exponentials-logs': {
    deeper: `<p>The number {m:e} is about 2.71828. It can be found as the value that {m:(1 + frac(1, n))^n} gets closer to as {m:n} grows: interest added in smaller and smaller steps settles down to a limit instead of growing without end. It is irrational, and a proof was found in the 1700s.</p>
<p>Logarithms turn multiplication into addition: {m:log(ab) = log a + log b}. They are usually credited to John Napier in the early 1600s, and for several centuries afterwards, with tables and then slide rules, they were used to do long multiplications by hand.</p>
<p>The base {m:e} is special because the graph of {m:y = e^x} has gradient equal to its own height at every point. You will meet this in Year 2.</p>
<p>The change-of-base rule {m:log_a b = frac(ln b, ln a)} means that one logarithm button is enough to find a logarithm to any base.</p>`,
    next: {
      'exp-modelling': 'growth and decay by a fixed percentage are exponentials, and logs are how you solve for the time.',
      'differentiation-standard': '{m:e^x} differentiates to itself and {m:ln x} to {m:frac(1, x)}, which is why {m:e} is the natural base.',
    },
    further: [
      { name: 'Hyperbolic functions', why: 'cosh x and sinh x are built from e to the x and e to the minus x.' },
      { name: 'Complex numbers', why: 'raising e to an imaginary power gives sine and cosine, so exponentials and trigonometry are linked.' },
    ],
    university: [
      { name: 'Analysis', why: 'e to the x is defined by the infinite sum 1 + x + x squared over 2 factorial + x cubed over 3 factorial + and so on.' },
      { name: 'Information theory', why: 'the number of bits needed to label N equally likely options is about the logarithm to base 2 of N (rounded up to a whole number).' },
    ],
    subjects: [
      { subject: 'Chemistry', note: 'pH is minus the logarithm to base 10 of the hydrogen-ion concentration, so each step of 1 in pH is a factor of 10.' },
      { subject: 'Physics', note: 'the decibel scale is logarithmic: 10 more decibels means 10 times the sound intensity.' },
      { subject: 'Computer science', note: 'a binary search of a sorted list of N items needs about log base 2 of N steps.' },
    ],
    gcse: [
      { id: 'indices', why: 'the laws of indices are where the laws of logarithms come from.' },
    ],
    puzzle: {
      q: `How many digits does {m:2^100} have, and what are its first four digits? Use {m:log_10 2 = 0.30102999566} (to 11 decimal places) and a calculator, and do not expand the power.`,
      hint: `The number of digits of {m:N} is the whole-number part of {m:log_10 N}, plus 1. The leading digits come from the fractional part.`,
      a: `{m:log_10(2^100) = 100*log_10 2 = 30.102999566}. The whole-number part is 30, so the number has 31 digits. The fractional part, 0.102999566, gives the leading digits: {m:10^0.102999566} is about 1.2677, so the first four digits are 1267. (With only 5 decimal places of {m:log_10 2} you could be sure of the first two digits, 12, but not four.) A computer confirms that 2 to the power 100 begins 1267650600 and has 31 digits.`,
    },
  },

  'exp-modelling': {
    deeper: `<p>A model of exponential growth cannot go on for ever: no population can double for ever in a finite space. A more realistic model is logistic growth, where the growth rate shrinks as the population nears a limit {m:M}, so the curve is S-shaped. Its rate of change is {m:frac(dP, dt) = kP(1 - frac(P, M))}. It looks exponential at first and then levels off.</p>
<p>The time to double has a neat form. If a quantity grows as {m:e^(kt)}, it doubles when {m:kt = ln 2}, so the doubling time is {m:frac(ln 2, k)}. For a small percentage growth rate this gives the rule of thumb that doubling takes about 70 divided by the percentage, in years.</p>
<p>A straight line on a graph of {m:ln y} against {m:t} means exponential growth. A straight line on {m:ln y} against {m:ln x} means a power law, {m:y = ax^n}.</p>`,
    next: {
      'differential-equations': 'the model {m:frac(dP, dt) = kP} is solved there, instead of being assumed.',
    },
    further: [
      { name: 'Differential equations', why: 'second-order equations model springs and oscillations, where growth and wave behaviour combine.' },
    ],
    university: [
      { name: 'Mathematical biology', why: 'population models such as logistic growth, and models of how diseases spread.' },
      { name: 'Differential equations', why: 'how models of change are built, solved and tested against data.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'radioactive decay follows an exponential law, which is why each isotope has a half-life.' },
      { subject: 'Chemistry', note: 'the concentration in a first-order reaction decays exponentially.' },
      { subject: 'Finance', note: 'compound interest at a fixed rate is exponential growth.' },
    ],
    puzzle: {
      q: `A population grows by 3% a year. Find the exact time, in years, for it to double, and compare it with the rule of thumb {m:frac(70, 3)}. In which whole year does it first pass double its starting size?`,
      hint: `The population after {m:t} years is {m:P_0 * 1.03^t}. Set this equal to {m:2 P_0} and take logarithms.`,
      a: `Solve {m:1.03^t = 2}. Taking logarithms, {m:t = frac(ln 2, ln 1.03) = 23.45} years to 2 decimal places. The rule of thumb gives {m:frac(70, 3) = 23.33}, which is close. After 23 years the population is {m:1.03^23 = 1.974} times the start, which is under double. After 24 years it is {m:1.03^24 = 2.033} times the start. So it first passes double during the 24th year.`,
    },
  },

  'differentiation-basics': {
    deeper: `<p>The gradient at a point is a limit: the value the gradient of a chord gets closer to as the chord shrinks. Not every curve has one. The graph of {m:y = abs(x)} has a sharp corner at the origin. The chords on the right of it have gradient 1 and those on the left have gradient {m:-1}, so there is no single limit and no gradient there.</p>
<p>A curve can be continuous, with no break, and still have no gradient anywhere. In the 1800s Karl Weierstrass published such a function, which was a shock to mathematicians who had expected smooth curves to be the norm.</p>
<p>Calculus was developed in the later 1600s by Isaac Newton and Gottfried Leibniz, and historians generally agree they worked independently. The notation {m:frac(dy, dx)} comes from Leibniz.</p>
<p>For {m:y = x^n} with {m:n} a positive whole number, first principles uses the binomial expansion: {m:(x + h)^n = x^n + n x^(n-1) h} plus further terms, and every further term has a factor {m:h^2}. That is why the limit is {m:n x^(n-1)}.</p>`,
    next: {
      'differentiation-applications': 'the gradient is used to find tangents, normals and the points where a curve turns.',
      'differentiation-standard': 'the same limit gives the gradient of {m:sin x}, {m:e^x} and {m:ln x}.',
      'integration-basics': 'integration is the reverse of this process.',
    },
    further: [
      { name: 'Maclaurin series', why: 'a function can be rebuilt from its derivatives at one point, by adding terms of increasing power.' },
    ],
    university: [
      { name: 'Real analysis', why: 'the limit is defined with complete care, using epsilon and delta, so that statements about gradients can be proved.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'velocity is the gradient of a displacement-time graph, and acceleration is the gradient of a velocity-time graph.' },
      { subject: 'Economics', note: 'marginal cost, the extra cost of one more item, is the gradient of the cost curve.' },
    ],
    puzzle: {
      q: `Use first principles to find the gradient of {m:f(x) = frac(1, x)} at the point where {m:x = 2}.`,
      hint: `Write the gradient of the chord as {m:frac(f(2 + h) - f(2), h)}, combine the fractions in the numerator, then let {m:h} get closer to 0.`,
      a: `The chord gradient is {m:frac(frac(1, 2 + h) - frac(1, 2), h)}. Over a common denominator, {m:frac(1, 2 + h) - frac(1, 2) = frac(2 - (2 + h), 2(2 + h)) = frac(-h, 2(2 + h))}.</p><p>Dividing by {m:h} gives {m:frac(-1, 2(2 + h))}. As {m:h} gets closer to 0 this gets closer to {m:frac(-1, 4)}. The gradient at {m:x = 2} is {m:-frac(1, 4)}. It is negative because the curve is falling there.`,
    },
  },

  'differentiation-applications': {
    deeper: `<p>The second-derivative test can fail. If {m:f'(x) = 0} and {m:f''(x) = 0}, the test says nothing. For {m:y = x^4} at the origin, {m:f''(0) = 0}, yet the point is a minimum. For {m:y = x^3} at the origin, {m:f''(0) = 0} and it is a point of inflection. In that case, check the sign of the gradient on each side of the point.</p>
<p>A stationary point is a local maximum or minimum, not always the largest or smallest value overall. On a limited range the greatest value can be at an end of the range, where the gradient is not zero.</p>
<p>The tangent is the best straight-line approximation to a curve near a point. Over a very small step, the curve and its tangent are almost the same, which is the idea behind approximating with a few terms of a series.</p>`,
    next: {
      'differentiation-standard': 'the same ideas of tangents, normals and turning points work for trigonometric, exponential and logarithmic curves.',
      'trapezium-rule': 'whether the trapezium rule over- or under-estimates depends on the curve bending up or down, which the second derivative tells you.',
    },
    further: [
      { name: 'Maclaurin series', why: 'the tangent line is the first approximation, and terms from higher derivatives make it closer.' },
    ],
    university: [
      { name: 'Multivariable calculus', why: 'the tangent line becomes a tangent plane, and a stationary point of a surface can also be a saddle.' },
      { name: 'Optimisation', why: 'finding the best design or plan under limits, using the same idea of a zero gradient.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'profit is greatest where the extra revenue from one more item equals its extra cost.' },
      { subject: 'Physics', note: 'the greatest height of a thrown ball is where its vertical velocity, the gradient of height against time, is zero.' },
      { subject: 'Engineering', note: 'a container can be designed to use as little material as possible for a given volume.' },
    ],
    puzzle: {
      q: `A closed cylindrical can must hold a fixed volume {m:V}. Show that its surface area is smallest when its height equals its diameter. For {m:V = 330} cubic centimetres, find the radius and height to 1 decimal place.`,
      hint: `Use {m:V = pi r^2 h} to write {m:h} in terms of {m:r}, then write the surface area {m:S = 2 pi r^2 + 2 pi r h} in terms of {m:r} only.`,
      a: `Since {m:h = frac(V, pi r^2)}, the surface area is {m:S = 2 pi r^2 + frac(2V, r)}. Then {m:frac(dS, dr) = 4 pi r - frac(2V, r^2)}. Setting this to 0 gives {m:r^3 = frac(V, 2 pi)}.</p><p>Then {m:h = frac(V, pi r^2) = frac(2 pi r^3, pi r^2) = 2r}, so the height is twice the radius, which is the diameter. The second derivative is {m:frac(d^2S, dr^2) = 4 pi + frac(4V, r^3)}, which is positive, so this is a minimum.</p><p>For {m:V = 330}, {m:r = root(3, frac(330, 2 pi)) = 3.7} cm and {m:h = 7.5} cm, to 1 decimal place.`,
    },
  },

  'integration-basics': {
    deeper: `<p>The rule {m:int() x^n dx = frac(x^(n+1), n+1) + c} fails for {m:n = -1}, because it would divide by zero. The function that integrates to {m:frac(1, x)} is the natural logarithm, met in Integrating standard functions.</p>
<p>Not every function has an integral you can write with the functions you know. The curve {m:y = e^(-x^2)}, the shape of the normal distribution used in statistics, is a famous case: it is a good, smooth function, but its integral cannot be written with polynomials, exponentials, logarithms or trigonometric functions. Numerical methods are used to find areas under it.</p>
<p>The {m:+ c} is a whole family of curves, all with the same gradient at each value of {m:x}, one for each vertical shift. Extra information about one point on the curve picks out one member of the family.</p>`,
    next: {
      'definite-integrals': 'putting limits on an integral removes the {m:c} and gives an area.',
      'integration-standard': 'the same reverse process, with trigonometric, exponential and logarithmic functions.',
    },
    further: [
      { name: 'Reduction formulae', why: 'a repeated integral of a pattern such as x to the n times e to the x is found by building a rule that steps down one power at a time.' },
    ],
    university: [
      { name: 'Real analysis', why: 'integration is defined carefully as a limit of sums, and the link between integrating and differentiating is proved.' },
      { name: 'Differential equations', why: 'solving one often means integrating, with a constant fixed by what is known at a starting point.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'velocity is found by integrating acceleration, and the constant is the starting velocity.' },
      { subject: 'Economics', note: 'total cost comes from integrating marginal cost, and the constant is the fixed cost.' },
    ],
    puzzle: {
      q: `Anna integrates {m:(x + 1)^2} by expanding it first, and gets {m:frac(x^3, 3) + x^2 + x + c}. Ben thinks of the answer as {m:frac((x + 1)^3, 3) + d}. Check that Ben&rsquo;s answer has the right gradient, and find how {m:c} and {m:d} are related.`,
      hint: `Expand {m:(x + 1)^3} and divide by 3. Then compare with Anna&rsquo;s answer.`,
      a: `Expanding, {m:(x + 1)^3 = x^3 + 3x^2 + 3x + 1}, so Ben&rsquo;s answer is {m:frac(x^3, 3) + x^2 + x + frac(1, 3) + d}. Differentiating gives {m:x^2 + 2x + 1 = (x + 1)^2}, so it has the right gradient.</p><p>The two answers agree when {m:c = d + frac(1, 3)}. Both are correct: they are two members of the same family, a vertical shift apart, because each constant is arbitrary until a point on the curve is given.`,
    },
  },

  'definite-integrals': {
    deeper: `<p>A definite integral counts area above the axis as positive and area below it as negative. So {m:int(0, 2*pi) sin x dx = 0}: the two halves of one wave cancel. To find the total area between a curve and the axis, split the integral where the curve crosses the axis.</p>
<p>The idea of finding an area by adding up many thin strips is very old. Archimedes, in the 200s BC, found the area of a parabolic segment by exhausting it with triangles, nearly two thousand years before calculus was developed. His result: a segment of a parabola, cut off by a chord, has area four thirds of the triangle with the chord as its base and its apex at the point where the tangent is parallel to the chord. This is stated for parabolas only, not for other curves.</p>
<p>The link between area and reverse differentiation, the fundamental theorem of calculus, is what makes this method work: the rate at which the area grows as the right-hand limit moves is the height of the curve.</p>`,
    next: {
      'area-between-curves': 'the area between two curves is one integral minus another.',
      'integration-standard': 'the same method of limits works once you can integrate more functions.',
      parametric: 'an area under a curve given by a parameter is found by changing the variable in a definite integral.',
      'trapezium-rule': 'when a curve cannot be integrated, strips of straight-edged trapezia give an estimate of the same area.',
    },
    further: [
      { name: 'Volumes of revolution', why: 'spinning a curve about an axis makes a solid, and its volume is found with a definite integral.' },
      { name: 'Improper integrals', why: 'an integral with an infinite limit can still have a finite value.' },
    ],
    university: [
      { name: 'Real analysis', why: 'the Riemann integral defines area as a limit of sums, and later courses extend it to wider kinds of function.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'the area under a velocity-time graph is the distance travelled, and the area under a force-distance graph is the work done.' },
      { subject: 'Statistics', note: 'for a continuous random variable, the probability of a range is the area under its density curve over that range.' },
    ],
    puzzle: {
      q: `The curve {m:y = x^2} and the straight line {m:y = x} meet at {m:(0, 0)} and {m:(1, 1)}. Find the area of the region between them. Then find the area of the triangle with corners at those two points and at the point {m:(frac(1, 2), frac(1, 4))} on the curve, and compare the two areas.`,
      hint: `The line is above the curve between 0 and 1, so integrate {m:x - x^2}. For the triangle, the vertical gap between the line and the curve at {m:x = frac(1, 2)} is a good base.`,
      a: `The area is {m:int(0, 1) (x - x^2) dx = frac(1, 2) - frac(1, 3) = frac(1, 6)}.</p><p>At {m:x = frac(1, 2)} the line is at height {m:frac(1, 2)} and the curve at {m:frac(1, 4)}, a vertical gap of {m:frac(1, 4)}. Use that gap as a base. The corners of the triangle are spread over a horizontal width of 1, so the triangle has area {m:frac(1, 2)*frac(1, 4)*1 = frac(1, 8)}.</p><p>The segment is {m:frac(frac(1, 6), frac(1, 8)) = frac(4, 3)} times the triangle, as Archimedes found. The gradient of {m:y = x^2} at {m:x = frac(1, 2)} is 1, which is the gradient of the chord, so this is the point his rule uses.`,
    },
  },

  'vectors-2d': {
    deeper: `<p>A vector does not need coordinates or arrows. Mathematicians call anything a vector if you can add two of them and scale one by a number, and the usual rules hold. Arrows in a plane, forces, velocities and even polynomials all fit.</p>
<p>A position vector depends on where you place the origin, but the vector between two points does not. That is why {m:vec(AB) = b - a} works wherever the origin is.</p>
<p>The scalar (dot) product, met in Further Maths, multiplies two vectors to give a number: the size of one vector, times the size of the other, times the cosine of the angle {m:theta} between them. It is 0 when the vectors are at right angles. For example, for the vectors with components 3, 4 and -4, 3, multiply the matching components and add: {m:3*(-4) + 4*3 = 0}, so they are at right angles.</p>`,
    next: {
      'vectors-3d': 'the same ideas with one more component, so a vector can describe a position in space.',
    },
    further: [
      { name: 'Scalar (dot) product', why: 'gives the angle between two vectors and a test for perpendicular lines.' },
      { name: 'Vector product and equations of planes', why: 'extends vectors to describing flat surfaces in three dimensions.' },
    ],
    university: [
      { name: 'Linear algebra', why: 'vectors with any number of components, and the matrices that transform them, are the central objects of the subject.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'forces and velocities add as vectors, so the resultant of two forces is found by adding them.' },
      { subject: 'Navigation', note: 'a boat steering across a current moves along the sum of its own velocity and the current&rsquo;s.' },
      { subject: 'Computer graphics', note: 'positions, movements and directions on a screen are stored as vectors.' },
    ],
    gcse: [
      { id: 'vectors', why: 'column vectors, vector journeys and vector proofs begin there.' },
    ],
    puzzle: {
      q: `{m:A}, {m:B}, {m:C} and {m:D} are the corners of any four-sided shape, with position vectors {m:a}, {m:b}, {m:c} and {m:d}. {m:P}, {m:Q}, {m:R} and {m:S} are the midpoints of {m:AB}, {m:BC}, {m:CD} and {m:DA}. Prove that {m:PQRS} is a parallelogram.`,
      hint: `Write the position vector of each midpoint, for example {m:p = frac(1, 2)(a + b)}. Then find {m:vec(PQ)} and {m:vec(SR)}.`,
      a: `The midpoints have position vectors {m:p = frac(1, 2)(a + b)}, {m:q = frac(1, 2)(b + c)}, {m:r = frac(1, 2)(c + d)} and {m:s = frac(1, 2)(d + a)}.</p><p>Then {m:vec(PQ) = q - p = frac(1, 2)(c - a)} and {m:vec(SR) = r - s = frac(1, 2)(c - a)}. These are equal, so {m:PQ} and {m:SR} are parallel and the same length. A four-sided shape with one pair of opposite sides equal and parallel is a parallelogram. The proof never used the shape of {m:ABCD}, so it holds for any four-sided shape, even one with an angle bigger than 180 degrees.`,
    },
  },

  // Year 2, topics 10-18
  radians: {
    deeper: `<p>A radian is the angle at which the arc is exactly as long as the radius, so an angle in radians is arc length divided by radius: a ratio of two lengths. That is why radians have no unit to carry around, and why {m:s = r theta} and {m:A = frac(1, 2)r^2 theta} are so clean. Degrees are a human choice (360 is easy to divide), while radians come from the circle itself.</p>
<p>The calculus is only tidy in radians. The rule {m:frac(d, dx)(sin x) = cos x} holds when {m:x} is in radians. In degrees the derivative of {m:sin x} picks up an awkward factor of {m:frac(pi, 180)}, which is a sign that degrees are the wrong unit for calculus.</p>
<p>For a small angle in radians, {m:sin theta} and {m:tan theta} are both close to {m:theta}. For {m:theta = 0.1}, {m:sin theta} is about 0.0998, which agrees with 0.1 to three decimal places. This is the small-angle approximation, used for pendulums and for measuring tiny angles in astronomy.</p>`,
    next: {
      'differentiation-standard': 'the derivatives of sine and cosine take their simple form only because the angle is measured in radians.',
    },
    further: [
      { name: 'Complex numbers and Euler&rsquo;s formula', why: 'sine and cosine of a radian angle appear as the two parts of one complex exponential.' },
      { name: 'Maclaurin series', why: 'sine and cosine can be written as endless sums of powers of the angle, valid when it is in radians.' },
    ],
    university: [
      { name: 'Analysis', why: 'sine and cosine are often defined by power series, so the angle is in radians from the start.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'angular speed is measured in radians per second, and a point at distance {m:r} from the centre moves at speed {m:r omega}.' },
      { subject: 'Engineering', note: 'the speed of a rotating shaft or wheel is given as an angle per unit time, with radians giving simple formulae.' },
      { subject: 'Astronomy', note: 'very small angles between stars are tiny numbers of radians, so the small-angle approximation turns a distance and an angle into a size.' },
    ],
    gcse: [
      { id: 'circles', why: 'arc lengths and sector areas begin there, using degrees.' },
    ],
    puzzle: {
      q: `A sector of a circle has radius {m:r} and angle {m:theta} radians. Its perimeter (the arc and the two straight edges) is fixed at {m:P}. Show that the area is largest when the arc length equals {m:2r}. What is the angle then, and what is the largest area in terms of {m:P}?`,
      hint: `The perimeter is {m:P = 2r + r theta}. Write the area {m:frac(1, 2)r^2 theta} using {m:r} only, and find its greatest value.`,
      a: `From {m:P = 2r + r theta} we get {m:r theta = P - 2r}. The area is {m:frac(1, 2)r^2 theta = frac(1, 2)r(P - 2r) = frac(1, 2)(P r - 2r^2)}.</p><p>This is a quadratic in {m:r} with a negative {m:r^2} coefficient, so it has a greatest value, at {m:r = frac(P, 4)}. Then the arc is {m:r theta = P - 2r = frac(P, 2) = 2r}, as required. The angle is {m:theta = 2} radians, which is about {m:115deg}. The largest area is {m:frac(1, 2)*frac(P, 4)*frac(P, 2) = frac(P^2, 16)}.`,
    },
  },

  'trig-reciprocal-inverse': {
    deeper: `<p>The &ldquo;co&rdquo; in cosine, cosecant and cotangent is usually explained as short for &ldquo;complement&rdquo;: the cosine of an angle is the sine of its complement, {m:cos x = sin(90deg - x)}. The same pattern links tangent with cotangent and secant with cosecant.</p>
<p>The inverse functions only exist because their domains are restricted. Sine is not one-to-one, so {m:arcsin} is defined to return an angle between {m:-90deg} and {m:90deg}. Other angles with the same sine exist, but the restriction picks one agreed answer. Calculators follow this agreement, which is why they return one value for an equation that has many solutions.</p>
<p>For any {m:x} from {m:-1} to {m:1}, {m:arcsin x + arccos x = 90deg}. This holds because the angle whose sine is {m:x} and the angle whose cosine is {m:x} are complements of each other.</p>`,
    next: {
      'trig-compound': 'the addition formulae let you add, combine and compare angles, including inverse-function angles as in the puzzle below.',
    },
    further: [
      { name: 'Hyperbolic functions', why: 'cosh and sinh have inverses and reciprocals, with identities that mirror the ones in this topic.' },
    ],
    university: [
      { name: 'Complex analysis', why: 'inverse trigonometric functions of complex numbers have many values, so a choice like the restriction used here has to be made again.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'the angle at which a ramp, a ladder or a light ray sits is found by an inverse function, such as {m:arctan} of a ratio of lengths.' },
      { subject: 'Surveying and navigation', note: 'inverse functions turn measured lengths into bearings and angles of elevation.' },
      { subject: 'Computing', note: 'programming languages have a function that returns the angle of a point from its two coordinates, built on the inverse tangent.' },
    ],
    gcse: [
      { id: 'trigonometry', why: 'using the inverse of sine, cosine or tangent to find an angle begins there.' },
    ],
    puzzle: {
      q: `Find the exact value of {m:arctan(frac(1, 2)) + arctan(frac(1, 3))}, in radians.`,
      hint: `Let the two angles be {m:A} and {m:B}. You know {m:tan A} and {m:tan B}. The formula for {m:tan(A + B)} is in the next topic, or you can look it up.`,
      a: `Let {m:A = arctan(frac(1, 2))} and {m:B = arctan(frac(1, 3))}. Then {m:tan(A + B) = frac(tan A + tan B, 1 - tan A tan B) = frac(frac(1, 2) + frac(1, 3), 1 - frac(1, 6)) = frac(frac(5, 6), frac(5, 6)) = 1}.</p><p>Both angles are between 0 and {m:frac(pi, 4)}, so the sum is between 0 and {m:frac(pi, 2)}. The only angle in that range with tangent 1 is {m:frac(pi, 4)}, so the sum is {m:frac(pi, 4)}.`,
    },
  },

  'trig-compound': {
    deeper: `<p>The addition formulae say what happens when you turn by one angle and then by another. Turning through {m:A} and then through {m:B} is the same as turning through {m:A + B}. The formulae for {m:cos(A + B)} and {m:sin(A + B)} give the coordinates of the point you reach, worked out from the two separate turns.</p>
<p>With complex numbers (Further Maths), both formulae come from one line: {m:(cos A + i sin A)(cos B + i sin B) = cos(A + B) + i sin(A + B)}. Multiply out the left side and compare real and imaginary parts.</p>
<p>Two sound waves of nearly equal frequency, added together, give {m:sin a + sin b = 2 sin(frac(a + b, 2)) cos(frac(a - b, 2))}. The first factor is a wave at the average frequency, and the second changes slowly, which is heard as a pulsing loudness called beats.</p>
<p>Ancient astronomers such as Ptolemy built tables of chord lengths for astronomy, and the results they used are usually described as equivalent to the sine of a sum or difference.</p>`,
    next: {
      'differentiation-standard': 'the derivative of {m:sin x} is found from the addition formula for {m:sin(x + h)}, with {m:h} getting small.',
    },
    further: [
      { name: 'Complex numbers and de Moivre&rsquo;s theorem', why: 'a power of a complex number on the unit circle gives multiple-angle formulae in one step.' },
    ],
    university: [
      { name: 'Fourier analysis', why: 'products and sums of sine waves are rewritten using these formulae, so a signal can be split into pure frequencies.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'two waves of the same frequency but different phase add to one wave of the same frequency, with a new amplitude and phase. That is the R-form.' },
      { subject: 'Music', note: 'tuning two strings or tuning forks of nearly equal pitch gives beats, which fade as the pitches match.' },
      { subject: 'Electronics', note: 'an alternating current is a sine wave, and adding signals with different phases uses the R-form.' },
    ],
    gcse: [
      { id: 'trigonometry', why: 'the ratios used here for sums of angles are first met for single angles there.' },
    ],
    puzzle: {
      q: `Find the exact values of {m:tan 15deg} and {m:tan 75deg}. Show that their product is 1, and explain why that has to be true.`,
      hint: `Write {m:15deg = 45deg - 30deg} and {m:75deg = 45deg + 30deg}, then use the addition formula for {m:tan}. Remember {m:tan 30deg = frac(1, sqrt(3))}.`,
      a: `{m:tan 15deg = tan(45deg - 30deg) = frac(1 - frac(1, sqrt(3)), 1 + frac(1, sqrt(3))) = frac(sqrt(3) - 1, sqrt(3) + 1)}. Multiplying the numerator and the denominator by {m:sqrt(3) - 1} gives {m:frac((sqrt(3) - 1)^2, 2) = frac(4 - 2 sqrt(3), 2) = 2 - sqrt(3)}.</p><p>In the same way, {m:tan 75deg = frac(1 + frac(1, sqrt(3)), 1 - frac(1, sqrt(3))) = 2 + sqrt(3)}.</p><p>The product is {m:(2 - sqrt(3))(2 + sqrt(3)) = 4 - 3 = 1}. This has to happen because {m:75deg = 90deg - 15deg}, and {m:tan(90deg - x) = frac(1, tan x)}.`,
    },
  },

  'differentiation-standard': {
    deeper: `<p>The number {m:e} is the base for which {m:frac(d, dx)(a^x) = a^x}: the gradient of the curve equals its height at every point. For any other base, {m:frac(d, dx)(a^x) = a^x ln a}, so the extra factor {m:ln a} is exactly 1 when {m:a = e}. That is the reason {m:e} appears in so many models.</p>
<p>The number {m:e} also arises from compound interest. If interest is added {m:n} times a year, one pound grows to {m:(1 + frac(1, n))^n} after a year. As {m:n} gets larger this settles towards {m:e}, which is about 2.718. Jacob Bernoulli is usually credited with first studying this limit in the late 1600s.</p>
<p>The derivative of {m:sin x} needs the fact that {m:frac(sin h, h)} gets close to 1 as {m:h} gets small. That is true only when {m:h} is in radians, which is the real reason the derivative is so simple in that unit.</p>
<p>The derivative of {m:ln x} is {m:frac(1, x)}. That is the one power of {m:x} that the power rule can never produce when you differentiate, which is why it is also the one power that the power rule cannot integrate.</p>`,
    next: {
      'differentiation-rules': 'the chain, product and quotient rules combine these standard derivatives to handle almost any function you will meet.',
      'integration-standard': 'reversing these derivatives gives the integrals of {m:e^x}, {m:frac(1, x)}, {m:sin x} and {m:cos x}.',
      iteration: 'Newton-Raphson uses a derivative to improve each guess for a root.',
    },
    further: [
      { name: 'Maclaurin series', why: 'e to the x, sine and cosine are written as sums of powers, and differentiating the sum term by term gives the derivative.' },
      { name: 'Hyperbolic functions', why: 'cosh and sinh differentiate into each other, much as sine and cosine do, without a minus sign.' },
    ],
    university: [
      { name: 'Differential equations', why: 'the fact that {m:e^(kx)} differentiates to a multiple of itself is the start of solving many equations.' },
    ],
    subjects: [
      { subject: 'Finance', note: 'continuous compound interest grows at a rate proportional to the balance, which is the exponential pattern whose gradient is a multiple of its height.' },
      { subject: 'Physics', note: 'radioactive decay removes atoms at a rate proportional to the number present, so the amount follows an exponential curve.' },
      { subject: 'Biology', note: 'a population with plenty of food grows at a rate proportional to its size, for a while at least.' },
    ],
    puzzle: {
      q: `Which is larger, {m:e^pi} or {m:pi^e}? Do not use a calculator.`,
      hint: `Compare {m:ln(x^(frac(1, x))) = frac(ln x, x)}. Differentiate {m:frac(ln x, x)} with the quotient rule (next topic) and find where it is zero. Use the sign of the gradient to see which side is larger.`,
      a: `Let {m:f(x) = frac(ln x, x)}. By the quotient rule {m:f'(x) = frac(1 - ln x, x^2)}. This is positive for {m:x < e} and negative for {m:x > e}, so {m:f} increases up to {m:x = e} and then decreases. So {m:f(e)} is the greatest value of {m:f} for {m:x > 0}, and it is greater than {m:f(pi)}, because {m:pi} is not {m:e}.</p><p>So {m:frac(ln e, e) > frac(ln pi, pi)}, which is {m:frac(1, e) > frac(ln pi, pi)}. Multiplying both sides by {m:e pi} gives {m:pi > e ln pi}, that is {m:ln(e^pi) > ln(pi^e)}. Since {m:ln} is increasing, {m:e^pi > pi^e}. A calculator confirms this: they are about 23.1 and 22.5.`,
    },
  },

  'differentiation-rules': {
    deeper: `<p>The chain rule says that rates multiply. If a car travels twice as fast as a bicycle, and the bicycle travels four times as fast as a walker, then the car travels eight times as fast as the walker. In symbols {m:frac(dy, dx) = frac(dy, du)*frac(du, dx)}. It is no accident that Leibniz&rsquo;s notation looks like fractions being cancelled: the notation was chosen to make such steps natural.</p>
<p>The product rule comes from thinking about small changes. If {m:u} changes by a small amount {m:Delta u} and {m:v} by {m:Delta v}, then {m:uv} changes by {m:u Delta v + v Delta u + Delta u Delta v}. The last piece is tiny compared with the others, and it disappears in the limit.</p>
<p>Differentiating a product several times gives binomial coefficients. For example, {m:(uv)'' = u''v + 2u'v' + u v''}. The pattern continues for any number of derivatives (Leibniz&rsquo;s rule), with the same numbers as Pascal&rsquo;s triangle.</p>`,
    next: {
      'differentiation-implicit-param': 'a term in {m:y} is differentiated with the chain rule, because {m:y} depends on {m:x}.',
      'curve-sketching': 'to find the second derivative of a function, you apply these rules twice.',
      'integration-substitution': 'substitution is the chain rule run backwards.',
      'integration-parts': 'integration by parts is the product rule run backwards.',
    },
    further: [
      { name: 'Higher derivatives and Maclaurin series', why: 'repeated use of the product and chain rules builds the coefficients of a series.' },
    ],
    university: [
      { name: 'Multivariable calculus', why: 'the chain rule extends to functions of several variables, where it combines several rates at once.' },
      { name: 'Machine learning', why: 'training a neural network applies the chain rule through many layers, in a method called backpropagation.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'revenue is price times quantity, and both can change with output, so the product rule gives the marginal revenue.' },
      { subject: 'Physics', note: 'if a speed depends on position and position depends on time, the chain rule connects the rates of change.' },
      { subject: 'Computing', note: 'automatic differentiation in software applies the chain rule to compute gradients without algebra.' },
    ],
    puzzle: {
      q: `Find the tenth derivative of {m:x^2 e^x}. Look for a pattern after the first few derivatives rather than differentiating ten times.`,
      hint: `Differentiate {m:p(x) e^x}, where {m:p} is a polynomial, and see what happens to the polynomial each time.`,
      a: `By the product rule, {m:frac(d, dx)(p e^x) = (p + p') e^x}. So each derivative replaces the polynomial {m:p} by {m:p + p'}. Starting with {m:p = x^2}: after one derivative {m:x^2 + 2x}, after two {m:x^2 + 4x + 2}, after three {m:x^2 + 6x + 6}, and each time the coefficient of {m:x} goes up by 2 and the constant term increases by the previous coefficient of {m:x}.</p><p>After {m:n} derivatives the polynomial is {m:x^2 + 2n x + n(n - 1)}. This fits the three values above, and applying {m:p + p'} to it gives {m:x^2 + 2(n + 1)x + n(n - 1) + 2n = x^2 + 2(n + 1)x + (n + 1)n}, which has the same form with {m:n + 1}. So the pattern holds for every {m:n}. For {m:n = 10} the tenth derivative is {m:(x^2 + 20x + 90) e^x}.`,
    },
  },

  'differentiation-implicit-param': {
    deeper: `<p>A curve given by an equation in {m:x} and {m:y} does not have to be the graph of a function. The circle {m:x^2 + y^2 = 1} has two values of {m:y} for most values of {m:x}. Implicit differentiation works anyway, because near any one point the curve looks like the graph of a function. It does break down at a point where the tangent is vertical: there {m:frac(dy, dx)} does not exist, though {m:frac(dx, dy)} is 0.</p>
<p>A parametric curve records where a point is at each moment, so it also carries a direction of travel and a speed. The cycloid is the path of a point on the rim of a wheel rolling along a straight line, and it can be written as {m:x = t - sin t}, {m:y = 1 - cos t} for a wheel of radius 1. The point stops for an instant on the ground at the end of each arch, and the path there has a sharp point called a cusp.</p>
<p>Drawing programs and fonts store many of their curves in parametric form, with {m:x} and {m:y} each given by a formula in a parameter. Parametric form lets one curve loop back across itself, which a single formula {m:y = f(x)} cannot do.</p>`,
    further: [
      { name: 'Polar coordinates', why: 'another way of describing a curve, with the distance and angle from the origin.' },
      { name: 'Arc length and surface area', why: 'a parametric curve can have its length found by integrating its speed.' },
    ],
    university: [
      { name: 'Multivariable calculus', why: 'a curve defined by an equation is locally the graph of a function wherever the equation can be solved for one variable, and the implicit function theorem says exactly when this is guaranteed: roughly, where the gradient of the equation is not zero in the direction of that variable.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'a projectile has {m:x} and {m:y} both given as functions of time, and removing the time gives the shape of its path.' },
      { subject: 'Computer graphics', note: 'curves in fonts and drawing programs (Bezier curves) are parametric, so a curve can be moved and scaled by changing a few points.' },
      { subject: 'Engineering', note: 'the cycloid is the curve on which a rolling wheel&rsquo;s rim moves, and it appears in the design of gear teeth and rolling mechanisms.' },
    ],
    puzzle: {
      q: `For the cycloid {m:x = t - sin t}, {m:y = 1 - cos t}, show that {m:frac(dy, dx) = cot(frac(t, 2))} for {m:0 < t < 2 pi}. Find the gradient when {m:t = frac(2 pi, 3)}, and the point where the tangent is horizontal. What happens to the gradient as {m:t} gets close to 0 from above?`,
      hint: `Find {m:frac(dx, dt)} and {m:frac(dy, dt)}. Then use the double-angle formulae {m:sin t = 2 sin(frac(t, 2)) cos(frac(t, 2))} and {m:1 - cos t = 2 sin^2(frac(t, 2))}.`,
      a: `{m:frac(dx, dt) = 1 - cos t} and {m:frac(dy, dt) = sin t}, so {m:frac(dy, dx) = frac(sin t, 1 - cos t) = frac(2 sin(frac(t, 2)) cos(frac(t, 2)), 2 sin^2(frac(t, 2))) = cot(frac(t, 2))}. This is allowed because {m:sin(frac(t, 2))} is not 0 for {m:0 < t < 2 pi}.</p><p>When {m:t = frac(2 pi, 3)}, {m:frac(t, 2) = frac(pi, 3)} and the gradient is {m:cot(frac(pi, 3)) = frac(1, sqrt(3))}.</p><p>The gradient is 0 when {m:cot(frac(t, 2)) = 0}, so {m:frac(t, 2) = frac(pi, 2)}, which gives {m:t = pi}. The point is {m:(pi, 2)}, the top of the arch.</p><p>As {m:t} gets close to 0 from above, {m:frac(t, 2)} gets close to 0 and {m:cot(frac(t, 2))} grows without limit. The curve leaves the ground going almost straight up, which is the cusp.`,
    },
  },

  'curve-sketching': {
    deeper: `<p>A function is convex when a straight line (a chord) between any two points on its graph never goes below the graph. For a function that can be differentiated twice this is the same as {m:f''(x) >= 0} everywhere. A convex curve also lies above every one of its tangents, which is a useful way to get inequalities.</p>
<p>A point of inflection is where a curve crosses its own tangent, going from convex to concave or the other way. Having {m:f''(x) = 0} is not enough on its own: {m:x^4} has second derivative 0 at the origin and is convex on both sides, so there is no inflection there.</p>
<p>For a convex function, a point where the gradient is zero is the lowest point of the whole graph, not only a local minimum. This is one reason convex functions matter in optimisation: no search can get stuck in a hollow that is not the lowest.</p>`,
    further: [
      { name: 'Jensen&rsquo;s inequality', why: 'for a convex function, the average of the values of the function is at least the function of the average, and, applied to a suitable convex function, it gives the arithmetic mean-geometric mean inequality.' },
    ],
    university: [
      { name: 'Optimisation and convex analysis', why: 'convex functions are the ones for which a minimum can be found reliably, and they underlie many methods in economics and in machine learning.' },
    ],
    subjects: [
      { subject: 'Biology', note: 'in the logistic model of population growth, the curve has a point of inflection when the population is half of its limit, where it is growing fastest.' },
      { subject: 'Economics', note: 'a concave curve shows diminishing returns: each extra unit of effort gives less extra reward than the one before.' },
      { subject: 'Engineering', note: 'railway and road designers join a straight section to a bend using curves whose bend changes gradually, so the sideways force on passengers builds up smoothly.' },
    ],
    puzzle: {
      q: `Use the convexity of {m:e^x} to show that {m:e^x >= 1 + x} for every real {m:x}. Then put {m:x = frac(1, n)} to show that {m:(1 + frac(1, n))^n <= e} for every positive whole number {m:n}.`,
      hint: `Find the tangent to {m:y = e^x} at {m:x = 0}. What does convexity say about the curve and its tangents?`,
      a: `The second derivative of {m:e^x} is {m:e^x}, which is positive for every {m:x}, so the curve is convex and lies on or above each of its tangents. At {m:x = 0} the gradient is {m:e^0 = 1} and the point is {m:(0, 1)}, so the tangent is {m:y = 1 + x}. Therefore {m:e^x >= 1 + x} for every {m:x}.</p><p>Put {m:x = frac(1, n)}: {m:e^(frac(1, n)) >= 1 + frac(1, n)}. Both sides are positive, so raising both to the power {m:n} keeps the inequality: {m:e >= (1 + frac(1, n))^n}. This shows that the compound-interest amounts from the topic on differentiating standard functions never go above {m:e}.`,
    },
  },

  'area-between-curves': {
    deeper: `<p>Defining area as the limit of a sum is the idea behind the integral. In the 1800s mathematicians, among them Riemann, made this precise, and it showed that the area under a curve exists for a larger family of functions than the ones with a neat formula. Later work (Lebesgue&rsquo;s integral, studied at university) widened the family again.</p>
<p>Archimedes is known to have found the area of a segment of a parabola, the region between a parabola and a chord, using a method of exhaustion with no calculus. His result was that the area is {m:frac(4, 3)} of the area of the triangle with the chord as its base and its third corner at the point of the parabola where the tangent is parallel to the chord. Integration now gets the same answer in a few lines.</p>
<p>The area between two curves is the integral of the difference, {m:int(a, b) (f(x) - g(x)) dx}, and this only works as a single integral where one curve stays above the other. Where they cross, the integral gives a signed total in which the pieces partly cancel, so the area has to be split at the crossing points.</p>`,
    further: [
      { name: 'Volumes of revolution', why: 'spinning an area around an axis gives a solid, and its volume is found by a similar sum.' },
    ],
    university: [
      { name: 'Real analysis', why: 'asks exactly which functions have an area, and defines the Riemann and Lebesgue integrals.' },
      { name: 'Probability', why: 'the probability that a quantity lies in a range is the area under its probability density curve over that range.' },
    ],
    subjects: [
      { subject: 'Economics', note: 'consumer surplus is the area between the demand curve and the price line, a measure of how much more buyers would have paid.' },
      { subject: 'Medicine', note: 'the total exposure to a drug is measured by the area under the graph of its concentration in the blood against time.' },
      { subject: 'Physics', note: 'the work done by a force is the area under its force-distance graph, and the net work between two forces is the area between their curves.' },
    ],
    puzzle: {
      q: `Let {m:a < b}. The chord joining the points on {m:y = x^2} with {m:x = a} and {m:x = b} is a straight line. Show that the area between the chord and the parabola is {m:frac((b - a)^3, 6)}. Use it to find the area between the parabola and the chord from {m:x = -1} to {m:x = 3}.`,
      hint: `The line minus the parabola is a quadratic that is 0 at {m:x = a} and {m:x = b}, with a negative {m:x^2} coefficient. So it equals {m:-(x - a)(x - b)}.`,
      a: `On the chord the height of the line above the parabola is zero at {m:x = a} and {m:x = b}, and the difference is a quadratic with {m:x^2} coefficient {m:-1}. So the difference is {m:-(x - a)(x - b) = (x - a)(b - x)}, which is positive between {m:a} and {m:b}.</p><p>To integrate, shift to {m:u = x - a}, so that {m:b - x = (b - a) - u}. With {m:w = b - a} the area is {m:int(0, w) u(w - u) du}, which is {m:frac(w^3, 2) - frac(w^3, 3) = frac(w^3, 6)} when the antiderivative {m:frac(w u^2, 2) - frac(u^3, 3)} is evaluated from 0 to {m:w}.</p><p>For {m:a = -1} and {m:b = 3}, {m:b - a = 4}, so the area is {m:frac(4^3, 6) = frac(64, 6) = frac(32, 3)}.`,
    },
  },

  'integration-standard': {
    deeper: `<p>The power rule {m:int() x^n dx = frac(x^(n+1), n + 1)} fails for {m:n = -1}, because it would divide by 0. The integral of {m:frac(1, x)} is a new function, {m:ln x}. Some books define {m:ln x} as the area under {m:frac(1, t)} from {m:t = 1} to {m:t = x}, and then show that it has all the usual properties of a logarithm. The link between the area under {m:frac(1, x)} and logarithms was noticed in the 1600s, with Gregoire de Saint-Vincent usually credited with an early form of it.</p>
<p>The integral of {m:frac(1, x)} for a negative {m:x} is written {m:ln abs(x)}, because the logarithm itself is only defined for positive numbers. The modulus makes the formula work on both sides of 0.</p>
<p>Not every function that you can write down has an integral you can write using the standard functions. The curve {m:e^(-x^2)}, which is the shape of the bell curve in statistics, is a famous case: its antiderivative is not a combination of the functions on this page. The area under it still exists, and it is found numerically or by special methods.</p>`,
    next: {
      'integration-substitution': 'many integrals become one of these standard ones after a change of variable.',
      'integration-parts': 'a product of a power and an exponential or trigonometric function is split so that the integral reduces to a standard one.',
      'integration-fractions': 'splitting a fraction into partial fractions leaves terms of the form {m:frac(1, x - a)}, each of which integrates to a logarithm.',
    },
    further: [
      { name: 'Hyperbolic functions', why: 'standard integrals that involve square roots of {m:x^2 + 1} or {m:x^2 - 1} are written with inverse hyperbolic functions.' },
      { name: 'Reduction formulae', why: 'a family of integrals, such as powers of sine, is related by a formula that lowers the power step by step.' },
    ],
    university: [
      { name: 'Special functions', why: 'the error function, defined as an integral of {m:e^(-x^2)}, is a function that has no simpler name and is built into software.' },
    ],
    subjects: [
      { subject: 'Statistics', note: 'areas under the normal distribution curve have no formula in standard functions, so they are found from tables or software.' },
      { subject: 'Physics', note: 'a charging or discharging capacitor follows an exponential in time, and the charge that has flowed is an integral of the current.' },
      { subject: 'Chemistry', note: 'in a first-order reaction the rate is proportional to the amount present, and integrating gives an exponential decay.' },
    ],
    puzzle: {
      q: `Draw the curve {m:y = frac(1, x)} for {m:x} from 1 to {m:n + 1}, and add rectangles of width 1 whose left-hand top corner touches the curve. Use their areas to show that {m:sum(k=1, n) frac(1, k) > ln(n + 1)}. Why does this mean the sum can be made larger than any number?`,
      hint: `The rectangle from {m:x = k} to {m:x = k + 1} has height {m:frac(1, k)}, and the curve is below it. Compare with {m:int(1, n + 1) frac(1, x) dx}.`,
      a: `The rectangle from {m:x = k} to {m:x = k + 1} has area {m:frac(1, k)}. The curve {m:y = frac(1, x)} is falling, so on that strip it is at or below the top of the rectangle, and the area under it on that strip is smaller than {m:frac(1, k)}.</p><p>Adding the strips for {m:k = 1} to {m:n}, the sum of the rectangles is greater than the area under the curve from 1 to {m:n + 1}. That area is {m:int(1, n + 1) frac(1, x) dx = ln(n + 1) - ln 1 = ln(n + 1)}. So {m:sum(k=1, n) frac(1, k) > ln(n + 1)}.</p><p>The logarithm grows without limit: {m:ln(n + 1)} is greater than any number {m:M} once {m:n + 1 > e^M}. So the sum is greater than {m:M} for large enough {m:n}, however big {m:M} is. For {m:M = 10} this bound needs {m:n} about 22 000, though the sum in fact reaches 10 earlier, at about 12 400 terms. It grows very slowly, but it never stops.`,
    },
  },

};
