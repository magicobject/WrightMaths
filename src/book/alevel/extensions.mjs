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

  'integration-substitution': {
    deeper: `<p>Substitution is the chain rule run backwards. If {m:F'(x) = f(x)}, the chain rule gives {m:frac(d, dx) F(g(x)) = f(g(x)) g'(x)}, so {m:int() f(g(x)) g'(x) dx = F(g(x)) + c}. Writing {m:u = g(x)} and {m:du = g'(x) dx} is a way of keeping track of this. The symbol {m:frac(du, dx)} is a single name for a derivative, not a fraction, but the notation is designed so that treating it like a fraction gives the right result.</p>
<p>A good substitution turns an integral you cannot do into one you can. The area of a quarter of a circle of radius 1 is {m:int(0, 1) sqrt(1 - x^2) dx}. The substitution {m:x = sin theta} changes it into {m:int(0, frac(pi, 2)) cos^2 theta dtheta}, because {m:cos theta} is not negative between 0 and {m:frac(pi, 2)}. The double-angle formula finishes the job and gives {m:frac(pi, 4)}, a quarter of the area {m:pi} of the whole circle.</p>
<p>Take care when the new variable is not one-to-one on the range. With {m:u = x^2} and {m:x} running from -1 to 1, both limits become 1, so the substitution cannot be used over that whole range in one go. Split the range at 0 and substitute on each half.</p>`,
    next: {
      'differential-equations': 'separating the variables often leaves an integral that needs a substitution.',
    },
    further: [
      { name: 'Trigonometric substitutions', why: 'a substitution such as x = sin theta removes a square root of the form sqrt(1 - x^2).' },
    ],
    university: [
      { name: 'Multivariable calculus', why: 'changing variables in a double or triple integral, for example to polar coordinates, scales the area or volume by a factor found from the derivatives of the change.' },
      { name: 'Probability', why: 'the area under the curve of e to the power of minus x squared, over the whole number line, is found by squaring it and changing to polar coordinates, and it gives the constant in the normal distribution.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'when acceleration is given in terms of position, the chain rule gives {m:a = v frac(dv, dx)}, which swaps time for distance as the variable.' },
      { subject: 'Statistics', note: 'every normal distribution is changed into the standard one by the substitution {m:z = frac(x - mu, sigma)}.' },
    ],
    puzzle: {
      q: `Let {m:I = int(0, frac(pi, 2)) frac(sin x, sin x + cos x) dx}. Use the substitution {m:u = frac(pi, 2) - x} to write {m:I} as a second integral. Then add the two forms of {m:I} together to find its exact value.`,
      hint: `When {m:x = 0}, {m:u = frac(pi, 2)}, and when {m:x = frac(pi, 2)}, {m:u = 0}. Also {m:sin(frac(pi, 2) - u) = cos u}, and {m:du = -dx}.`,
      a: `With {m:u = frac(pi, 2) - x}, {m:sin x} becomes {m:cos u}, {m:cos x} becomes {m:sin u}, and the minus sign in {m:du = -dx} turns the limits the right way round. So {m:I = int(0, frac(pi, 2)) frac(cos u, sin u + cos u) du}.</p><p>Both forms of {m:I} are integrals over the same range, so they add to {m:2I = int(0, frac(pi, 2)) frac(sin x + cos x, sin x + cos x) dx = int(0, frac(pi, 2)) 1 dx = frac(pi, 2)}. Hence {m:I = frac(pi, 4)}.`,
    },
  },

  'integration-parts': {
    deeper: `<p>Integration by parts is the product rule run backwards. Integrating {m:frac(d, dx)(uv) = u frac(dv, dx) + v frac(du, dx)} gives {m:uv = int() u frac(dv, dx) dx + int() v frac(du, dx) dx}, which rearranges to the formula. Each use of the formula trades one integral for another, so it only helps when the new integral is easier.</p>
<p>Some integrals come back to themselves. After two rounds of parts, {m:int() e^x sin x dx} appears again on the right-hand side, and the equation is solved for it like an unknown, as in the puzzle below.</p>
<p>Repeated use of parts gives a pattern. For {m:I_n = int(0, infinity) x^n e^(-x) dx}, one use of parts gives {m:I_n = n I_(n-1)} for {m:n >= 1}, and {m:I_0 = 1}. So for every whole number {m:n} from 0 upwards, {m:I_n = n!}. Putting a number that is not whole in place of {m:n} gives a way to define a factorial for it, called the Gamma function.</p>`,
    further: [
      { name: 'Reduction formulae', why: 'a rule that steps an integral with a power n down to the same integral with power n - 1, found by parts.' },
    ],
    university: [
      { name: 'Fourier series', why: 'the sizes of the sine and cosine waves that build up a repeating function are integrals, and many need parts.' },
      { name: 'The Gamma function', why: 'extends the factorial to numbers that are not whole, using the integral described above.' },
    ],
    subjects: [
      { subject: 'Statistics', note: 'for a waiting-time model with density {m:lambda e^(-lambda x)}, the mean waiting time is found by parts and comes out as {m:frac(1, lambda)}.' },
      { subject: 'Physics', note: 'a sound or other vibration can be split into sine waves, and the amount of each is an integral that often needs parts.' },
    ],
    puzzle: {
      q: `Find {m:int() e^x sin x dx}. Use parts twice, then notice that the original integral reappears.`,
      hint: `Let {m:I = int() e^x sin x dx}. Take {m:u = sin x} and {m:frac(dv, dx) = e^x}, then do the same again with {m:cos x}. You should get an equation containing {m:I}.`,
      a: `First, {m:I = e^x sin x - int() e^x cos x dx}. Using parts again, {m:int() e^x cos x dx = e^x cos x + int() e^x sin x dx = e^x cos x + I}.</p><p>So {m:I = e^x sin x - e^x cos x - I}, which gives {m:2I = e^x(sin x - cos x)}. Therefore {m:I = frac(1, 2) e^x(sin x - cos x) + c}.</p><p>Check by differentiating: the product rule gives {m:frac(1, 2) e^x * 2 sin x}, which is {m:e^x sin x}.`,
    },
  },

  'integration-fractions': {
    deeper: `<p>Each term of a partial-fraction split that has a single straight-line bracket in its denominator integrates to a logarithm (a repeated bracket such as {m:(x - 1)^2} gives a power instead). For example {m:frac(1, x^2 - 1) = frac(1, 2)(frac(1, x - 1) - frac(1, x + 1))}, so {m:int() frac(1, x^2 - 1) dx = frac(1, 2) ln abs(frac(x - 1, x + 1)) + c}. The modulus matters: the curve has a vertical asymptote at each bracket, and the answer must be valid on either side of it.</p>
<p>Every polynomial with real coefficients can be written as a product of straight-line and quadratic factors. Because of this, every fraction of two polynomials can be split into pieces of a few standard kinds. The integral of such a fraction is always built from simpler fractions, logarithms and inverse tangents.</p>
<p>Splitting a fraction is also a way to add up a list. A sum in which each term is a difference of two pieces that also appear in neighbouring terms, as in the puzzle below, cancels almost everything.</p>`,
    further: [
      { name: 'Quadratic factors and inverse tangent', why: 'a denominator such as x squared plus 4 cannot be split into straight-line brackets, and it integrates to an inverse tangent.' },
    ],
    university: [
      { name: 'Laplace transforms', why: 'partial fractions are the usual way to turn a transformed answer back into a function of time.' },
      { name: 'Calculus', why: 'the result that every fraction of polynomials can be integrated using a few standard pieces is proved and used.' },
    ],
    subjects: [
      { subject: 'Chemistry', note: 'for a reaction in which two substances combine, and the rate depends on both amounts, finding the amount left after a given time can need partial fractions.' },
      { subject: 'Engineering', note: 'the response of an electrical circuit or a control system is often split into simple pieces with partial fractions.' },
    ],
    gcse: [
      { id: 'algebraic-fractions', why: 'combining fractions over a common denominator is the reverse of splitting them.' },
    ],
    puzzle: {
      q: `Write {m:frac(1, n(n + 2))} as a difference of two fractions. Use this to find the sum of the first {m:N} terms of {m:frac(1, 1*3) + frac(1, 2*4) + frac(1, 3*5) + frac(1, 4*6)}, continued in the same pattern, and say what happens to the sum as {m:N} gets very large.`,
      hint: `Look for {m:frac(1, n(n + 2)) = frac(1, 2)(frac(1, n) - frac(1, n + 2))}. Write out the first few terms and see which ones cancel.`,
      a: `The split is {m:frac(1, n(n + 2)) = frac(1, 2)(frac(1, n) - frac(1, n + 2))}, which you can check by putting the right-hand side over a common denominator.</p><p>Add the terms for {m:n = 1} to {m:N}. Each {m:frac(1, n + 2)} cancels the {m:frac(1, n)} two terms later, so only {m:1}, {m:frac(1, 2)}, {m:-frac(1, N + 1)} and {m:-frac(1, N + 2)} survive inside the brackets. The sum is {m:frac(1, 2)(1 + frac(1, 2) - frac(1, N + 1) - frac(1, N + 2))}.</p><p>As {m:N} gets very large, the last two fractions get close to 0 and the sum gets close to {m:frac(1, 2) * frac(3, 2) = frac(3, 4)}.`,
    },
  },

  'differential-equations': {
    deeper: `<p>A first-order equation with one starting condition has a solution through that starting point, but is it the only one? Usually yes, and a theorem at university says when. It can fail: {m:frac(dy, dx) = 2 sqrt(y)} with {m:y = 0} at {m:x = 0} has the solution {m:y = 0} and also the solution {m:y = x^2} for {m:x >= 0}. Check the second: its gradient is {m:2x}, and {m:2 sqrt(y) = 2x} for {m:x >= 0}.</p>
<p>Most differential equations cannot be solved with a formula at all. Numerical methods follow the gradient step by step instead, and computers use them for weather and flight simulations.</p>
<p>Solutions can also stop existing. The model {m:frac(dy, dx) = ky} gives steady exponential growth, but a model where the growth rate itself gets bigger as {m:y} grows, such as the one in the puzzle, can reach infinity at a finite value of {m:x}. The model of limited growth, {m:frac(dy, dx) = ky(1 - frac(y, M))}, does the opposite: for a start between 0 and {m:M}, the curve flattens out near {m:M}.</p>`,
    further: [
      { name: 'First-order linear equations', why: 'an equation such as dy/dx + 2y = x cannot be separated, and is solved with an integrating factor.' },
      { name: 'Second-order equations', why: 'equations with a second derivative describe springs and circuits, and have solutions made from sines, cosines and exponentials.' },
    ],
    university: [
      { name: 'Differential equations', why: 'existence and uniqueness theorems say when a starting condition gives exactly one solution, and later courses study equations that cannot be solved exactly.' },
      { name: 'Dynamical systems', why: 'the long-term behaviour of a model is studied directly from the equation, without solving it.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'radioactive decay follows {m:frac(dN, dt) = -lambda N}, and a cooling object follows a similar equation, as a good model for small temperature differences.' },
      { subject: 'Biology', note: 'population models that grow and then level off, such as the limited-growth equation above, are first-order differential equations.' },
      { subject: 'Economics', note: 'money earning interest that is added continuously grows according to {m:frac(dA, dt) = rA}.' },
    ],
    puzzle: {
      q: `A model says {m:frac(dy, dx) = y^2}, with {m:y = 1} when {m:x = 0}. Solve it for {m:y}. Then say what happens to {m:y} as {m:x} gets closer to 1 from below. How is this different from {m:frac(dy, dx) = y}?`,
      hint: `Separate the variables: {m:int() frac(1, y^2) dy = int() 1 dx}. Use the starting condition to find the constant.`,
      a: `Separating gives {m:-frac(1, y) = x + c}. When {m:x = 0}, {m:y = 1}, so {m:c = -1}, and {m:-frac(1, y) = x - 1}. Therefore {m:y = frac(1, 1 - x)}.</p><p>As {m:x} gets closer to 1 from below, {m:1 - x} gets close to 0 and {m:y} grows without limit. The solution is only valid for {m:x < 1}.</p><p>For {m:frac(dy, dx) = y} with the same start, {m:y = e^x}, which is finite for every {m:x}. In {m:frac(dy, dx) = y^2} the growth rate itself grows faster as {m:y} gets bigger, which is what makes the solution run away.`,
    },
  },

  'roots-change-of-sign': {
    deeper: `<p>The change-of-sign test rests on the idea that a continuous curve has no gaps, so it cannot get from below the axis to above it without crossing. This is the intermediate value theorem. It depends on the number line having no gaps. Among the rational numbers alone it fails: {m:f(x) = x^2 - 2} has {m:f(1) = -1} and {m:f(2) = 2}, but its only roots, {m:sqrt(2)} and {m:-sqrt(2)}, are not rational, so among the rational numbers there is no root between 1 and 2.</p>
<p>The halving method is slow but sure. Each step halves the interval, so ten steps shrink it to about a thousandth of its original width, because {m:2^10 = 1024}. Computers use the same idea in binary search, which finds an item in a sorted list by halving the list each time.</p>
<p>The test can mislead. A change of sign does not always mean a root, as the graph of {m:frac(1, x)} between -1 and 1 shows, and a root does not always give a change of sign, as the graph of {m:x^2} at 0 shows. Both are met in the lessons.</p>`,
    further: [
      { name: 'Linear interpolation', why: 'on some specifications, the new estimate is placed according to the sizes of the two function values, closer to the one nearer zero, not at the midpoint.' },
    ],
    university: [
      { name: 'Real analysis', why: 'the intermediate value theorem is proved from the definition of the real numbers, and the proof is where the idea of no gaps becomes exact.' },
      { name: 'Numerical analysis', why: 'how many correct digits each step of a method gains, and why a method can be fast but fail.' },
    ],
    subjects: [
      { subject: 'Computer science', note: 'binary search on a sorted list uses the same halving idea as the halving method for a root.' },
      { subject: 'Physics', note: 'an equation such as {m:x = cos x}, which has no formula for its solution, can be solved by a sign change and halving; its solution is about 0.739 (in radians).' },
    ],
    gcse: [
      { id: 'iteration', why: 'showing that a solution lies in an interval, by testing both ends, is the same test.' },
    ],
    puzzle: {
      q: `Start the halving method for {m:f(x) = x^2 - 2} on the interval from 1 to 2. Do three halvings and say which interval the root lies in. How many halvings are needed before the interval is narrower than 0.001?`,
      hint: `Test the midpoint each time and keep the half where the sign changes. The width after {m:n} halvings is {m:frac(1, 2^n)}.`,
      a: `{m:f(1) = -1} and {m:f(2) = 2}. The midpoint 1.5 gives {m:f(1.5) = 0.25}, which is positive, so the root is in 1 to 1.5. The midpoint 1.25 gives {m:f(1.25) = -0.4375}, negative, so the root is in 1.25 to 1.5. The midpoint 1.375 gives {m:f(1.375) = -0.109375}, negative, so the root is in 1.375 to 1.5.</p><p>After {m:n} halvings the width is {m:frac(1, 2^n)}. For {m:n = 9} it is {m:frac(1, 512)}, about 0.00195, which is too wide. For {m:n = 10} it is {m:frac(1, 1024)}, about 0.00098, which is narrower than 0.001. So 10 halvings are needed.`,
    },
  },

  iteration: {
    deeper: `<p>Newton&ndash;Raphson, applied to {m:f(x) = x^2 - k}, gives the rule {m:x_(n+1) = frac(1, 2)(x_n + frac(k, x_n))}: the new estimate is the average of {m:x_n} and {m:frac(k, x_n)}. If {m:x_n} is too small, {m:frac(k, x_n)} is too big, and the average sits between them. For {m:k = 2} and a start of 1, the first estimates are 1.5, then about 1.4167, then 1.41422, then 1.4142136 (each rounded). Near a root where the method works well, the number of correct digits roughly doubles with each step once the estimate is close.</p>
<p>A rule can fail to settle at all. The rule {m:x_(n+1) = r x_n(1 - x_n)}, started between 0 and 1, is a simple model of a population. For {m:r = 2} it settles to one value (from most starting values). For {m:r = 3.2} it ends up swinging between two values, about 0.513 and 0.799 (from most starting values). For some larger values of {m:r} it never repeats. This is the beginning of the study of chaos.</p>
<p>Calculators and computers need a way to find answers such as square roots, and a method of this kind is a natural choice. The rule above is often called the Babylonian method, and also Heron&rsquo;s method, after the Greek writer who described it. Clay tablets show that Babylonian scribes found square roots very accurately more than 3,500 years ago, though how they did it is debated.</p>`,
    further: [
      { name: 'Taylor series', why: 'the tangent line that Newton-Raphson uses is the first step of an approximation by a series of powers.' },
      { name: 'Numerical methods', why: 'further methods include numerical solution of differential equations and other rules for integrals and roots.' },
    ],
    university: [
      { name: 'Numerical analysis', why: 'the speed of a method is measured by how fast the error shrinks, and a condition on the gradient of the rule says when a fixed-point iteration settles if it starts close enough.' },
      { name: 'Dynamical systems', why: 'repeating a rule many times, and what happens in the long run, including chaos, is a whole subject.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'finding where a planet is on its orbit uses Kepler&rsquo;s equation, {m:M = E - e sin E}, which has no formula for {m:E} and is solved by iteration.' },
      { subject: 'Biology', note: 'population models that use the same rule year after year, such as the one above, can settle, swing or look random.' },
    ],
    gcse: [
      { id: 'iteration', why: 'repeating a rule to home in on a solution is the starting point.' },
    ],
    puzzle: {
      q: `Use Newton&ndash;Raphson on {m:f(x) = x^2 - 10} to show that {m:x_(n+1) = frac(1, 2)(x_n + frac(10, x_n))}. Starting with {m:x_0 = 3}, find {m:x_1} and {m:x_2} as exact fractions, and work out how close {m:x_2^2} is to 10.`,
      hint: `Newton&ndash;Raphson gives {m:x_(n+1) = x_n - frac(f(x_n), f'(x_n))}, with {m:f'(x) = 2x}. For the closeness, find {m:x_2^2 - 10} as a fraction.`,
      a: `With {m:f'(x) = 2x}, {m:x_(n+1) = x_n - frac(x_n^2 - 10, 2 x_n) = frac(x_n^2 + 10, 2 x_n) = frac(1, 2)(x_n + frac(10, x_n))}.</p><p>With {m:x_0 = 3}, {m:x_1 = frac(1, 2)(3 + frac(10, 3)) = frac(19, 6)}. Then {m:x_2 = frac(1, 2)(frac(19, 6) + frac(60, 19)) = frac(721, 228)}.</p><p>Squaring the numerator and the denominator of {m:frac(721, 228)} gives 519841 and 51984, and {m:10 * 51984 = 519840}. So {m:x_2^2 = 10 + frac(1, 51984)}. After only two steps, the square is within about 0.00002 of 10.`,
    },
  },

  'trapezium-rule': {
    deeper: `<p>The trapezium rule gives the exact area when the curve is a straight line, and an error that depends on the curvature otherwise. When the curve bends upwards the straight tops lie above it and the rule is too big; when it bends downwards the rule is too small. For a smooth curve, halving the width of each strip makes the error about four times smaller.</p>
<p>Surprisingly, for a smooth curve that repeats, integrated over a whole period, the rule can be far more accurate than this. Take {m:int(0, 2 pi) cos^2 x dx}, whose exact value is {m:pi}. The rule with 3 strips, or with 4, gives exactly {m:pi}. The reason is that the errors cancel when the strips are spread evenly round a full cycle.</p>
<p>The rule fits a straight line to each strip. Simpson&rsquo;s rule fits a parabola, which follows the curve more closely, and it needs the number of strips to be even.</p>`,
    further: [
      { name: 'Simpson&rsquo;s rule', why: 'fits small parabolas, and is exact for a cubic curve.' },
    ],
    university: [
      { name: 'Numerical analysis', why: 'the way the error shrinks as the strips narrow, and methods that combine estimates to cancel the main part of the error.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'from a table of measured speeds, the distance travelled is the area under the speed-time graph, estimated with trapezia.' },
      { subject: 'Geography', note: 'the area of a river&rsquo;s cross-section can be estimated from depths measured at equal spacing across the river.' },
      { subject: 'Computer science', note: 'software that finds an area under a curve with no formula often uses a rule of this kind, with many narrow strips.' },
    ],
    gcse: [
      { id: 'area-perimeter', why: 'the area of one trapezium is where the rule starts.' },
    ],
    puzzle: {
      q: `Use the trapezium rule with 4 strips to estimate {m:int(0, 2 pi) cos^2 x dx}, and compare it with the exact value {m:pi}. Then try 2 strips. What do you find?`,
      hint: `With 4 strips the width is {m:frac(pi, 2)}, and the values of {m:cos^2 x} are needed at {m:x = 0}, {m:frac(pi, 2)}, {m:pi}, {m:frac(3, 2) pi} and {m:2 pi}.`,
      a: `With 4 strips, {m:h = frac(pi, 2)}. The values of {m:cos^2 x} are 1, 0, 1, 0, 1. The rule gives {m:frac(pi, 4) * (1 + 1 + 2*1)}, which is {m:pi}, exactly right. (The two end values are 1 and 1, and the middle values 0, 1 and 0 add to 1.)</p><p>With 2 strips, {m:h = pi} and the values are 1, 1, 1, so the estimate is {m:frac(1, 2) * pi * (1 + 1 + 2*1) = 2 pi}, twice the true value. Too few strips cannot see the shape.</p><p>Why 4 strips work: {m:cos^2 x = frac(1, 2)(1 + cos 2x)}, and the rule gives the constant part exactly. With 3 strips or with 4, the values of {m:cos 2x} at the evenly spaced points add up to zero, so the wave part contributes nothing, as the exact integral of the wave over its whole cycle does.`,
    },
  },

  'vectors-3d': {
    deeper: `<p>Adding a third component changes little in the rules. Vectors add, scale and have a length found by Pythagoras twice, as {m:abs(vec(OP)) = sqrt(x^2 + y^2 + z^2)}. The same rules hold with four or more components, which cannot be drawn but can be calculated. A unit square has a diagonal of length {m:sqrt(2)}, a unit cube has a diagonal of length {m:sqrt(3)}, and in four dimensions the matching diagonal has length {m:sqrt(4) = 2}.</p>
<p>Something new happens in three dimensions. Two lines in a plane either meet or are parallel, but two lines in space can be neither. Such lines are called skew. For example, the line through {m:(0, 0, 0)} and {m:(1, 0, 0)} and the line through {m:(0, 0, 1)} and {m:(0, 1, 1)} never meet, because their {m:z}-values are always different, and they are not parallel, because their directions differ.</p>
<p>Three-dimensional space also has a handedness: a left glove does not fit a right hand. The vector product, met in Further Maths, follows a right-hand rule to decide which of two opposite directions it points in.</p>`,
    further: [
      { name: 'Scalar product', why: 'gives the angle between two vectors in space.' },
      { name: 'Vector product', why: 'gives a vector at right angles to two others, and the area of a parallelogram.' },
      { name: 'Lines and planes', why: 'vector equations describe lines and flat surfaces in space, and where they meet.' },
    ],
    university: [
      { name: 'Linear algebra', why: 'vectors with any number of components, and the matrices that act on them.' },
      { name: 'Geometry', why: 'the shapes of curved surfaces, and what straight and angle mean on them.' },
    ],
    subjects: [
      { subject: 'Computer graphics', note: 'every point in a 3D game or film is stored as three numbers, and movements are vector additions.' },
      { subject: 'Chemistry', note: 'the four hydrogen atoms of methane sit like four alternate corners of a cube, with the carbon atom at the centre, and the angle between two bonds is about 109.5 degrees.' },
      { subject: 'Physics', note: 'forces and velocities in space are added as three-component vectors.' },
    ],
    gcse: [
      { id: 'vectors', why: 'column vectors and vector journeys are the same ideas in two dimensions.' },
    ],
    puzzle: {
      q: `A cube has corners at {m:(0, 0, 0)} and {m:(1, 1, 1)} and the six others. One diagonal runs from {m:O(0, 0, 0)} to {m:(1, 1, 1)}, and another from {m:A(1, 0, 0)} to {m:(0, 1, 1)}. Show that they cross at the centre {m:C} of the cube, and find the acute angle between them.`,
      hint: `Find the midpoint of each diagonal. For the angle, look at the triangle {m:OCA}: find its three side lengths, then use the cosine rule for the angle at {m:C}.`,
      a: `The midpoint of the first diagonal is {m:(frac(1, 2), frac(1, 2), frac(1, 2))}, and so is the midpoint of the second. So the diagonals cross at {m:C(frac(1, 2), frac(1, 2), frac(1, 2))}.</p><p>In triangle {m:OCA}, {m:OC = sqrt(frac(1, 4) + frac(1, 4) + frac(1, 4)) = frac(sqrt(3), 2)}. By the same working {m:CA = frac(sqrt(3), 2)}, and {m:OA = 1}.</p><p>Let {m:theta} be the angle at {m:C}. The cosine rule gives {m:cos theta = frac(frac(3, 4) + frac(3, 4) - 1, 2 * frac(3, 4)) = frac(1, 3)}, so {m:theta} is about 70.5 degrees. This is the acute angle between the diagonals; the other angle between the lines is 109.5 degrees, the same as the bond angle in methane.`,
    },
  },
};
