// "I want to know more" panel for Problem-solving projects (docs/extension-plan.md). Optional; nothing here is needed to pass the unit.
export const MORE = {
  deeper: `<p>A pattern that fits the first few cases can still break. Place some points around a circle and join every pair with a straight line, so that no three lines cross at the same point. Count the regions the lines cut the circle into. With 1, 2, 3, 4 and 5 points the counts are 1, 2, 4, 8 and 16, which looks like doubling each time. With 6 points the count is 31, not 32. The pattern was a coincidence for small cases.</p>
<p>This is why mathematicians separate a <em>conjecture</em> from a <em>proof</em>. Looking for patterns is how new ideas start, and testing them is how you find out whether they hold. A proof is what is left when an idea has been shown to work for every case.</p>`,
  subjects: [
    { subject: 'Science', note: 'A scientist looks for a pattern in results, writes a rule, then tests it with a new experiment. A rule that fails a careful test has to change.' },
    { subject: 'Computing', note: 'Testing a program on many inputs can find faults, but a program that passes every test might still fail on an input nobody tried. This is the same lesson as one counter-example.' },
    { subject: 'Design and technology', note: 'A designer builds a model, such as a formula for the cost of a product, and checks it against real prices. If it stops fitting for large amounts, the model needs to change.' },
  ],
  next: {
    'y9-ready-gcse': 'a short check of the whole of Years 7 to 9 shows which topics to look at again before the GCSE book.',
  },
  puzzle: {
    q: 'Choose a two-digit number whose digits are different, such as 52. Reverse its digits to make 25, then take the smaller number away from the larger one. Try this with several more numbers. What do you notice about your answers? Use the letters a and b for the tens digit and the units digit to explain why it happens. Which answers are possible? (Reversing 90 gives 09, which counts as 9.)',
    hint: 'A number with tens digit a and units digit b is worth {nb:10a + b}. Write the reversed number the same way, then subtract.',
    a: 'Every answer is a multiple of 9. For example {nb:52 &minus; 25 = 27}, {nb:83 &minus; 38 = 45} and {nb:71 &minus; 17 = 54}. If a is bigger than b, the number is {nb:10a + b} and the reversed number is {nb:10b + a}. The difference is {nb:(10a + b) &minus; (10b + a) = 9a &minus; 9b = 9(a &minus; b)}. So the answer is 9 times the difference between the digits. That difference can be any whole number from 1 to 9, so the possible answers are 9, 18, 27, 36, 45, 54, 63, 72 and 81. The letters show this works for every such number, which examples alone cannot do.',
  },
};
