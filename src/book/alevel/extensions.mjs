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

  'proof-contradiction': {
    deeper: `<p>A proof by contradiction does not build the answer. It shows that the opposite cannot be true, so it can prove that something exists or is impossible without saying how to find it.</p>
<p>The proof that there are infinitely many primes is more than two thousand years old and is credited to Euclid. Multiply any list of primes together and add 1. The result leaves remainder 1 when divided by each prime in the list, so it has a prime factor that is not on the list. Be careful about what this shows. The new number is not always prime itself: {m:2*3*5*7*11*13 + 1 = 30031 = 59*509}. What is guaranteed is a new prime factor.</p>
<p>The same method as for {m:sqrt(2)} shows that {m:sqrt(n)} is irrational whenever the whole number {m:n} is not a perfect square. A contradiction proof only works if the assumption you start from is exactly the opposite of the claim, so take care when you write the opposite.</p>`,
    further: [
      { name: 'Proof by induction', why: 'a different method for statements about every whole number, and a good partner for contradiction in number theory.' },
    ],
    university: [
      { name: 'Number theory', why: 'many results about primes and whole numbers are first proved by contradiction.' },
      { name: 'Logic and set theory', why: 'the rules for negating a statement, which this method depends on, are studied carefully.' },
    ],
    subjects: [
      { subject: 'Computer science', note: 'Alan Turing used an argument of this kind to show that no single program can decide, for every program, whether it will ever stop.' },
      { subject: 'Philosophy', note: 'arguments that assume a claim and show it leads to an absurd conclusion go back to ancient Greek thinkers.' },
    ],
    puzzle: {
      q: `Prove that {m:log_2 3} is irrational. (Here {m:log_2 3} is the number {m:x} for which {m:2^x = 3}.)`,
      hint: `Assume {m:log_2 3 = frac(p, q)} for positive whole numbers {m:p} and {m:q}. Write that as a power, then raise both sides to the power {m:q}. Look at whether each side is odd or even.`,
      a: `Assume {m:log_2 3 = frac(p, q)}, where {m:p} and {m:q} are positive whole numbers. This means {m:2^(p/q) = 3}.</p><p>Raise both sides to the power {m:q}: {m:2^p = 3^q}.</p><p>The left side is even, because {m:p >= 1}. The right side is a product of 3s, so it is odd. A number cannot be both even and odd, so the assumption is false. Therefore {m:log_2 3} is irrational.`,
    },
  },

  functions: {
    deeper: `<p>A function is three things together: a rule, a set of allowed inputs (the domain) and a set the outputs belong to. Change the domain and you can change the function, even when the rule is the same. That is why {m:f(x) = x^2} has no inverse on all the real numbers, but does have one on {m:x >= 0}.</p>
<p>Composing functions is not commutative: {m:fg} and {m:gf} are usually different. It is associative, so {m:f(gh)} and {m:(fg)h} are the same function. For that reason a long chain of functions needs no brackets to say which pair is done first.</p>
<p>A function has an inverse exactly when it is one-to-one and every member of the set of outputs is actually reached. The graph of the inverse is the reflection in {m:y = x}. Where the graph of {m:y = f(x)} meets the line {m:y = x}, the input is unchanged by {m:f}. Such a point is a fixed point, and the same idea returns when you meet iteration.</p>`,
    next: {
      modulus: 'the modulus function is a function with a corner, and its domain and range need the care you learn here.',
      parametric: 'a parametric curve is a pair of functions of one input, the parameter.',
      sequences: 'a sequence is a function whose domain is the positive whole numbers.',
      'trig-reciprocal-inverse': 'the inverse trigonometric functions exist only after the domain is restricted.',
      'roots-change-of-sign': 'the change-of-sign test needs a function that is continuous, with no jump or break.',
    },
    further: [
      { name: 'Hyperbolic functions', why: 'new functions built from the exponential function, with their own inverses and identities.' },
    ],
    university: [
      { name: 'Analysis', why: 'what it means for a function to be continuous, or to have a limit, is defined precisely.' },
      { name: 'Abstract algebra', why: 'invertible functions under composition give one of the first examples of a group.' },
    ],
    subjects: [
      { subject: 'Computer science', note: 'a function in a program takes an input and returns an output, and chains of them are composed in the same way.' },
      { subject: 'Economics', note: 'a demand function gives the quantity bought at each price, and its inverse gives the price that produces a given demand.' },
    ],
    gcse: [
      { id: 'functions-graphs', why: 'function notation, composite functions and inverse functions begin there.' },
    ],
    puzzle: {
      q: `A function is self-inverse if {m:f(f(x)) = x} for every {m:x}. Find all the linear functions {m:f(x) = ax + b} that are self-inverse.`,
      hint: `Work out {m:f(f(x))}, collect the terms in {m:x} and the constant terms, and compare them with {m:x}.`,
      a: `{m:f(f(x)) = a(ax + b) + b = a^2 x + ab + b}. For this to equal {m:x} for every {m:x}, you need {m:a^2 = 1} and {m:ab + b = 0}.</p><p>If {m:a = 1}, the second condition gives {m:b = 0}, so {m:f(x) = x}. If {m:a = -1}, the second condition holds for every {m:b}, so {m:f(x) = b - x} is self-inverse for any {m:b}. The graph of each is a line of gradient {m:-1}, which is symmetric about the line {m:y = x}.`,
    },
  },

  modulus: {
    deeper: `<p>The modulus is best thought of as distance. {m:abs(x - a)} is the distance between {m:x} and {m:a} on the number line, so {m:abs(x - 3) < 2} says &ldquo;within 2 of 3&rdquo;. Many modulus problems become easy to see once you draw the number line.</p>
<p>Two rules are worth knowing. First, {m:abs(a*b) = abs(a)*abs(b)}. Second, the triangle inequality: {m:abs(a + b) <= abs(a) + abs(b)}. The two sides are equal when {m:a} and {m:b} have the same sign (or one of them is 0), and the left side is smaller otherwise. For example, {m:abs(3 + (-5)) = 2}, which is less than {m:3 + 5 = 8}.</p>
<p>Take care with square roots: {m:sqrt(x^2) = abs(x)}, not {m:x}. For {m:x = -4}, the square root of 16 is 4. At university, the exact definition of a limit uses a statement of the form &ldquo;the distance between two numbers is less than a small positive number&rdquo;, which is a modulus inequality.</p>`,
    further: [
      { name: 'Complex numbers', why: 'the modulus of a complex number is its distance from zero in a plane, so the same word and idea carry over.' },
    ],
    university: [
      { name: 'Analysis', why: 'limits and continuity are defined with inequalities of the form distance less than a small number.' },
      { name: 'Metric spaces', why: 'distance is defined on any set that follows the same rules as the modulus, including the triangle inequality.' },
    ],
    subjects: [
      { subject: 'Engineering', note: 'a part is acceptable if its length is within a tolerance of the target, which is a modulus inequality.' },
      { subject: 'Science practicals', note: 'the size of an error is the distance between a measured value and the true one, whichever side it falls on.' },
    ],
    gcse: [
      { id: 'bounds', why: 'a measurement given as 5 plus or minus 0.5 is a statement about distance from 5.' },
    ],
    puzzle: {
      q: `Solve {m:abs(x - 1) + abs(x - 4) = 3}. Then solve {m:abs(x - 1) + abs(x - 4) = 5}. Think of {m:x} as a point on the number line.`,
      hint: `{m:abs(x - 1)} is the distance from {m:x} to 1, and {m:abs(x - 4)} is the distance from {m:x} to 4. The points 1 and 4 are 3 apart.`,
      a: `The two distances add up to the distance from 1 to 4 (which is 3) exactly when {m:x} is between 1 and 4, including the ends. So the first equation is true for every {m:x} with {m:1 <= x <= 4}. It has infinitely many solutions.</p><p>For the sum to be 5, the point must be outside that gap. To the right of 4: {m:(x - 1) + (x - 4) = 5} gives {m:x = 5}. To the left of 1: {m:(1 - x) + (4 - x) = 5} gives {m:x = 0}. Check: {m:abs(5 - 1) + abs(5 - 4) = 4 + 1 = 5}. So {m:x = 0} or {m:x = 5}.`,
    },
  },

  'algebraic-fractions': {
    deeper: `<p>Polynomials behave like whole numbers. You can divide one by another and get a quotient and a remainder, and you can ask for their highest common factor. Partial fractions are the algebraic counterpart of writing {m:frac(7, 12)} as {m:frac(1, 3) + frac(1, 4)}: a fraction split into simpler pieces with simpler denominators.</p>
<p>The splitting has a use beyond integration. For example {m:frac(1, n(n + 1)) = frac(1, n) - frac(1, n + 1)}. When you add these up for {m:n = 1, 2, 3} and so on, nearly every term cancels with its neighbour. This is a telescoping sum, and it turns a long calculation into a short one.</p>
<p>Be careful with cancelling. {m:frac(x^2 - 1, x - 1)} simplifies to {m:x + 1}, but only for {m:x != 1}: the original expression is not defined at {m:x = 1}, and the simplified one is. A graph shows this as a single missing point.</p>`,
    next: {
      'binomial-general': 'a fraction with two different brackets in its denominator is split into partial fractions so that each piece can be expanded as a series.',
      'integration-fractions': 'each partial fraction can be integrated separately, often giving logarithms.',
    },
    further: [
      { name: 'Method of differences', why: 'telescoping sums, as in the puzzle below, are used to add up long series in closed form.' },
    ],
    university: [
      { name: 'Abstract algebra', why: 'the division of polynomials with a remainder is studied as a property of a whole class of algebraic structures.' },
      { name: 'Differential equations', why: 'partial fractions are often used to invert Laplace transforms.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'two resistors in parallel combine as {m:frac(1, R) = frac(1, R_1) + frac(1, R_2)}, an algebraic fraction sum.' },
      { subject: 'Optics', note: 'the thin lens equation adds the reciprocals of two distances in the same way.' },
    ],
    gcse: [
      { id: 'algebraic-fractions', why: 'adding, simplifying and solving with algebraic fractions begins there.' },
    ],
    puzzle: {
      q: `Show that {m:frac(1, n(n + 1)) = frac(1, n) - frac(1, n + 1)}. Then find {m:frac(1, 1*2) + frac(1, 2*3) + frac(1, 3*4) + "..." + frac(1, N(N + 1))} in terms of {m:N}.`,
      hint: `Put the right side over the common denominator {m:n(n + 1)}. Then write out the first few terms of the sum using the split form and see what cancels.`,
      a: `{m:frac(1, n) - frac(1, n + 1) = frac((n + 1) - n, n(n + 1)) = frac(1, n(n + 1))}, as required.</p><p>So the sum is {m:(frac(1, 1) - frac(1, 2)) + (frac(1, 2) - frac(1, 3)) + "..." + (frac(1, N) - frac(1, N + 1))}. Each {m:-frac(1, k)} cancels the {m:+frac(1, k)} that follows it, leaving {m:1 - frac(1, N + 1) = frac(N, N + 1)}.</p><p>Check with {m:N = 3}: {m:frac(1, 2) + frac(1, 6) + frac(1, 12) = frac(9, 12) = frac(3, 4)}, and {m:frac(3, 4)} is {m:frac(N, N + 1)} for {m:N = 3}. As {m:N} grows, the total gets closer to 1.`,
    },
  },

  parametric: {
    deeper: `<p>Some curves are not the graph of a function, because they loop back on themselves or go up and down at the same {m:x}. A circle is one. A parameter lets you describe such a curve as a path: a point moving as {m:t} changes, with an {m:x} and a {m:y} each given by a function of {m:t}.</p>
<p>The same curve can have many sets of parametric equations. They differ in how fast the point moves along the curve and in which way it goes. So the equations tell you more than the shape: they describe a particular journey along it.</p>
<p>A famous example is the cycloid, the path of a point on the rim of a wheel of radius 1 rolling along a straight line. It is given by {m:x = t - sin t}, {m:y = 1 - cos t}, where {m:t} is the angle the wheel has turned through, in radians. It has no simple equation of the form {m:y = f(x)}, yet the parametric form is short.</p>
<p>Drawing programs often use Bezier curves, which are given by polynomial parametric equations. A curve with four control points has cubic equations. Animations in games move objects along curves in a similar way.</p>`,
    next: {
      'differentiation-implicit-param': 'the gradient of a parametric curve is found by dividing the rate of change of {m:y} by the rate of change of {m:x}, without eliminating the parameter.',
    },
    further: [
      { name: 'Polar coordinates', why: 'another way to describe a curve by a distance and an angle, with its own equations and areas.' },
    ],
    university: [
      { name: 'Vector calculus', why: 'a curve in space is a vector that depends on a parameter, and its derivative is the velocity.' },
      { name: 'Differential geometry', why: 'the length and curvature of a path are defined from its parametric equations.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'when air resistance is ignored, a projectile has {m:x} proportional to time and {m:y} a quadratic in time, so its path is a parabola.' },
      { subject: 'Computer graphics', note: 'curves in fonts, logos and animation paths are stored as parametric equations with a few control points.' },
    ],
    puzzle: {
      q: `A point on the rim of a wheel of radius 1 has position {m:x = t - sin t}, {m:y = 1 - cos t} for {m:t >= 0}. Find the values of {m:t} between 0 and {m:4*pi} (including the ends) at which the point touches the {m:x}-axis, and find the {m:x}-coordinate each time. What does the answer tell you about the wheel?`,
      hint: `The point is on the {m:x}-axis when {m:y = 0}. Solve {m:cos t = 1}.`,
      a: `{m:y = 0} means {m:cos t = 1}, so {m:t = 0}, {m:2*pi} or {m:4*pi}. At those values {m:sin t = 0}, so {m:x = t}, which gives {m:x = 0}, {m:2*pi} and {m:4*pi}.</p><p>The touching points are {m:2*pi} apart. That is the circumference of a wheel of radius 1: each time the wheel turns once, it moves forward by one circumference, and the rim point touches the ground again. The highest point is at {m:t = pi}, where {m:y = 2}, the diameter of the wheel.`,
    },
  },

  sequences: {
    deeper: `<p>A sequence is a function with the positive whole numbers as its domain. A recurrence relation gives each term from the one before, so the whole sequence depends on the rule and the starting value.</p>
<p>If a sequence settles towards a limit {m:L}, then {m:L} must be a fixed point of the rule: for {m:u_(n+1) = f(u_n)}, it satisfies {m:L = f(L)}. This turns &ldquo;where does it end up?&rdquo; into an equation, and you can solve it without calculating many terms. It does not tell you whether the sequence really does settle, so you also need to check.</p>
<p>Simple rules can behave in surprising ways. The rule {m:u_(n+1) = r*u_n*(1 - u_n)} is used as a model of a population. For some values of {m:r} the terms settle to one value, for others they swing between two or more values, and for some they never settle into a pattern. The Collatz rule (halve an even number, triple an odd number and add 1) is a recurrence that, as far as is known, nobody has proved always reaches 1.</p>`,
    next: {
      'series-arithmetic': 'a sequence with a constant difference between terms, and the sum of its terms.',
      'series-geometric': 'a sequence with a constant ratio, whose sum may settle to a limit.',
      iteration: 'a recurrence used on purpose to home in on the solution of an equation.',
    },
    further: [
      { name: 'Proof by induction', why: 'a standard way to prove a formula for the nth term of a sequence defined by a recurrence.' },
      { name: 'Second-order recurrence relations', why: 'each term depends on the two before it, as in the Fibonacci sequence.' },
    ],
    university: [
      { name: 'Analysis', why: 'what it means for a sequence to converge is defined exactly, and results are proved from that definition.' },
      { name: 'Dynamical systems', why: 'repeating a rule many times, and what happens in the long run, is the central question.' },
    ],
    subjects: [
      { subject: 'Biology', note: 'population models give next year&rsquo;s number from this year&rsquo;s, as a recurrence relation. Real populations are more complicated than the model.' },
      { subject: 'Computer science', note: 'a recursive function that calls itself is a recurrence relation in code.' },
    ],
    gcse: [
      { id: 'sequences', why: 'term-to-term and position-to-term rules begin there.' },
    ],
    puzzle: {
      q: `A sequence is defined by {m:u_1 = 1} and {m:u_(n+1) = frac(u_n, 2) + frac(1, u_n)}. Find {m:u_2}, {m:u_3} and {m:u_4} as fractions. If the terms settle to a positive limit {m:L}, find {m:L}.`,
      hint: `For the limit, replace both {m:u_(n+1)} and {m:u_n} by {m:L} and solve the equation.`,
      a: `{m:u_2 = frac(1, 2) + 1 = frac(3, 2)}. {m:u_3 = frac(3, 4) + frac(2, 3) = frac(17, 12)}. {m:u_4 = frac(17, 24) + frac(12, 17) = frac(577, 408)}.</p><p>If the terms settle to {m:L}, then {m:L = frac(L, 2) + frac(1, L)}. Multiply by {m:2L}: {m:2L^2 = L^2 + 2}, so {m:L^2 = 2}, and the positive solution is {m:L = sqrt(2)}.</p><p>The terms agree: {m:frac(577, 408)} is about 1.41422, which is very close to {m:sqrt(2) = 1.41421"..."}. This rule is the Newton-Raphson method applied to {m:x^2 - 2 = 0}, which you meet in the iteration topic.`,
    },
  },

  'series-arithmetic': {
    deeper: `<p>A story often told about the young Gauss is that he added the whole numbers from 1 to 100 at speed by pairing the first with the last, the second with the second last, and so on, getting 50 pairs that each make 101. That is the idea behind the formula. In words, the sum is the number of terms times the average of the first and last terms.</p>
<p>Arithmetic sums are linked to shapes. The sum of the first {m:n} odd numbers is {m:n^2}, so squares can be built by adding odd-shaped layers. Triangular numbers, 1, 3, 6, 10 and so on, are the sums {m:1 + 2 + 3 + "..." + n}.</p>
<p>A surprising pattern appears when you add up cubes: {m:1^3 + 2^3 + 3^3 + "..." + n^3 = (1 + 2 + 3 + "..." + n)^2}. For {m:n = 4}, {m:1 + 8 + 27 + 64 = 100 = 10^2}. This is true for every {m:n}, and it can be proved by induction.</p>`,
    further: [
      { name: 'Sums of squares and cubes', why: 'formulae for adding the squares and the cubes of the first n whole numbers extend the idea of adding the numbers themselves.' },
      { name: 'Method of differences', why: 'a method for adding series where each term can be written as a difference of two similar expressions.' },
    ],
    university: [
      { name: 'Number theory', why: 'questions about which numbers are sums of consecutive whole numbers depend on the factors of the number.' },
      { name: 'Analysis', why: 'adding up infinitely many terms needs a careful definition of when the sum exists.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'an object that starts from rest and has a steady acceleration travels distances in successive equal times in the ratio 1 : 3 : 5 : 7, so the distances form an arithmetic sequence.' },
      { subject: 'Computer science', note: 'a loop that does 1 step, then 2, then 3, up to {m:n}, does about {m:frac(n^2, 2)} steps in total, which is why such loops are slow for large {m:n}.' },
    ],
    gcse: [
      { id: 'sequences', why: 'linear sequences and their nth term begin there.' },
    ],
    puzzle: {
      q: `In how many ways can 45 be written as the sum of two or more consecutive positive whole numbers? For example, {m:22 + 23 = 45}. Use the sum formula to set up an equation, then list every way.`,
      hint: `If the sum has {m:n} terms and the first is {m:a}, then {m:frac(n, 2)(2a + n - 1) = 45}. Multiply by 2 and think about the factor pairs of 90.`,
      a: `The sum formula gives {m:n(2a + n - 1) = 90}, with {m:n >= 2} and {m:a >= 1}. The factor pairs of 90 are 1 and 90, 2 and 45, 3 and 30, 5 and 18, 6 and 15, 9 and 10. Since {m:a >= 1}, the factor {m:2a + n - 1} is bigger than {m:n}, so {m:n} is the smaller number in each pair. The pair with {m:n = 1} is a single term, which does not count.</p><p>{m:n = 2}: {m:2a + 1 = 45}, so {m:a = 22} (22 + 23). {m:n = 3}: {m:2a + 2 = 30}, so {m:a = 14} (14, 15, 16). {m:n = 5}: {m:2a + 4 = 18}, so {m:a = 7} (7 to 11). {m:n = 6}: {m:2a + 5 = 15}, so {m:a = 5} (5 to 10). {m:n = 9}: {m:2a + 8 = 10}, so {m:a = 1} (1 to 9).</p><p>So there are 5 ways. This matches a known result: the number of ways, including the single term 45, is the number of odd factors of 45, which are 1, 3, 5, 9, 15 and 45.`,
    },
  },

  'series-geometric': {
    deeper: `<p>The idea that infinitely many positive pieces can add up to a finite total puzzled people for a very long time. A puzzle attributed to the Greek thinker Zeno asks how anyone can cross a room, since they must first cover half the distance, then half of what is left, and so on. The distances form the geometric series {m:frac(1, 2) + frac(1, 4) + frac(1, 8) + "..."}, which has sum 1.</p>
<p>A geometric series with first term other than 0 only settles to a total when {m:abs(r) < 1}. For other series, the terms getting smaller is not enough. The harmonic series {m:1 + frac(1, 2) + frac(1, 3) + frac(1, 4) + "..."} has terms that shrink to 0, yet its sum grows without limit, very slowly: it takes more than 12 000 terms to pass 10.</p>
<p>The same idea gives {m:0.999"..." = 1}. Written as a geometric series, {m:0.9 + 0.09 + 0.009 + "..."} has {m:a = 0.9} and {m:r = 0.1}, so its sum is {m:frac(0.9, 1 - 0.1) = 1}. The two ways of writing the number are different names for the same number.</p>`,
    further: [
      { name: 'Maclaurin series', why: 'functions such as the exponential and sine functions written as infinite series of powers of x.' },
    ],
    university: [
      { name: 'Analysis', why: 'the exact meaning of an infinite sum is built on limits, and series are tested for convergence.' },
      { name: 'Probability', why: 'the chance that the first success comes on the nth try is a geometric sequence, and the total of all chances is 1.' },
    ],
    subjects: [
      { subject: 'Finance', note: 'a loan or savings plan with regular payments and a fixed interest rate is a geometric series.' },
      { subject: 'Computer science', note: 'in binary, the number with all ones after the point is {m:frac(1, 2) + frac(1, 4) + frac(1, 8) + "..."}, which also equals 1.' },
    ],
    gcse: [
      { id: 'percentage-change', why: 'repeated percentage change and compound interest are geometric sequences.' },
    ],
    puzzle: {
      q: `A ball is dropped from a height of 10 m. Each time it hits the ground it bounces back up to {m:frac(3, 5)} of the height it fell from. Ignoring air resistance and treating the ball as a point, find the total distance it travels before it comes to rest.`,
      hint: `The ball falls 10 m first. After that it travels up and then down by the same distance each time. The first bounce height is 6 m.`,
      a: `The bounce heights are 6, 3.6, 2.16 and so on. This is geometric with {m:a = 6} and {m:r = frac(3, 5)}. Its sum to infinity is {m:frac(6, 1 - frac(3, 5)) = 15}.</p><p>Each bounce height is travelled twice, up and then down, so the distance after the first fall is {m:2*15 = 30}. Add the first fall of 10 m: the total is 40 m.</p><p>The model has infinitely many bounces in a finite distance. A real ball stops after a limited number of bounces, but the total of 40 m is a good description of the idealised motion.`,
    },
  },

  'binomial-general': {
    deeper: `<p>The expansion of {m:(1 + x)^n} for any number {m:n} is credited to Newton. When {m:n} is a positive whole number, the series stops, and you have the finite expansion from Year 1. For any other {m:n} it goes on for ever, and it is guaranteed to give the right value when {m:abs(x) < 1}. At the ends of that range the answer depends on {m:n}.</p>
<p>For example, taking {m:n = -1} gives {m:frac(1, 1 + x) = 1 - x + x^2 - x^3 + "..."}. This is a geometric series with first term 1 and common ratio {m:-x}, so it has a sum only when {m:abs(x) < 1}. That is where the condition comes from in this case.</p>
<p>The expansion is a way to approximate awkward expressions by polynomials when {m:x} is small. In the theory of relativity, the factor {m:(1 - frac(v^2, c^2))^(-1/2)} is close to {m:1 + frac(v^2, 2c^2)} at speeds {m:v} much smaller than the speed of light {m:c}. Multiplying by {m:mc^2} gives {m:mc^2 + frac(1, 2)mv^2}, which contains the familiar formula for kinetic energy.</p>`,
    further: [
      { name: 'Maclaurin series', why: 'a general method for writing functions as infinite series of powers, of which the binomial series is one case.' },
    ],
    university: [
      { name: 'Analysis', why: 'the range of x for which a power series gives the right value, its radius of convergence, is studied carefully.' },
      { name: 'Combinatorics', why: 'sequences of numbers can be packed into the coefficients of a series, called a generating function.' },
    ],
    subjects: [
      { subject: 'Physics', note: 'the approximation above shows that the relativistic formula for energy agrees with {m:frac(1, 2)mv^2} at everyday speeds.' },
      { subject: 'Engineering', note: 'formulae with a root or a reciprocal are approximated by the first few terms when a quantity is small, which makes them easier to work with.' },
    ],
    puzzle: {
      q: `The expansion of {m:(1 + x)^(1/2)} is {m:1 + frac(1, 2)x - frac(1, 8)x^2 + "..."} for {m:abs(x) < 1}. Write {m:sqrt(2)} as {m:frac(3, 2)(1 - frac(1, 9))^(1/2)} and use the first three terms of the expansion to estimate it. Why is this better than putting {m:x = 1} in the expansion of {m:sqrt(1 + x)}?`,
      hint: `Use {m:x = -frac(1, 9)}. The value {m:x = 1} is on the edge of the allowed range, {m:abs(x) < 1}.`,
      a: `With {m:x = -frac(1, 9)}: {m:1 - frac(1, 18) - frac(1, 8)*frac(1, 81) = 1 - frac(1, 18) - frac(1, 648) = frac(611, 648)}. Multiplying by {m:frac(3, 2)}: {m:sqrt(2)} is about {m:frac(611, 432) = 1.4144} to 4 decimal places. The true value is 1.4142 to 4 decimal places.</p><p>The condition {m:abs(x) < 1} does not include {m:x = 1}, so the expansion is not guaranteed to work there. (For this particular series it does in fact settle on {m:sqrt(2)} at {m:x = 1}, but very slowly, because the terms shrink slowly.) A small {m:x} such as {m:-frac(1, 9)} makes each term much smaller than the last, so only a few terms are needed.`,
    },
  },
};
