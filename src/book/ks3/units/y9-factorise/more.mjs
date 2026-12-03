// "I want to know more" panel for Factorising (docs/extension-plan.md). Optional; nothing here is needed to pass the unit.
export const MORE = {
  deeper: `<p>A picture shows why {nb:x&sup2; + 5x = x(x + 5)}. Draw a rectangle that is x units high and x + 5 units wide. Cut it into a square, x by x, and a rectangle, x by 5. The areas are {nb:x&sup2;} and {nb:5x}, and together they make the whole rectangle. Factorising finds the sides of a rectangle when you know its area.</p>
<p>A product written as brackets can also tell you when it equals zero. If two numbers multiply to make 0, at least one of them must be 0. So {nb:x(x + 5) = 0} means that x = 0 or x + 5 = 0, which gives x = 0 or x = &minus;5. At GCSE this is how many equations with x&sup2; in them are solved, and it is the reason factorising is so useful.</p>`,
  next: {
    'y9-ready-gcse': `a check across the base layer, with links to every GCSE topic it leads into.`,
  },
  gcse: [
    { id: 'quadratic-equations', why: `factorising is a main way to solve equations with an x&sup2; term.` },
    { id: 'algebraic-fractions', why: `cancelling common factors in the numerator and the denominator of a fraction made of expressions.` },
  ],
  subjects: [
    { subject: `Science`, note: `A formula such as {nb:s = ut + &frac12;at&sup2;} can be tidied by taking out a common letter, which makes it easier to see how the variables work together.` },
    { subject: `Design and technology`, note: `Finding the dimensions of a box, tile or shelf from its area uses the same idea of splitting an area into side lengths.` },
    { subject: `Computing`, note: `A program that has to do the same calculation on many items runs faster when a common factor is taken out once instead of repeated.` },
  ],
  puzzle: {
    q: `Factorise fully {nb:12x&sup2;y + 18xy&sup2;}, where each term has two letters. Then expand your answer to check it.`,
    hint: `Find the highest common factor of 12 and 18 first. Then ask which letters appear in both terms and how many of each.`,
    a: `Both numbers divide by 6. Both terms contain x and y, and each term has at least one of each. So the highest common factor is {nb:6xy}. Dividing {nb:12x&sup2;y} by {nb:6xy} gives {nb:2x}, and dividing {nb:18xy&sup2;} by {nb:6xy} gives {nb:3y}. The answer is {nb:6xy(2x + 3y)}. Check: {nb:6xy &times; 2x = 12x&sup2;y} and {nb:6xy &times; 3y = 18xy&sup2;}.`,
  },
};
