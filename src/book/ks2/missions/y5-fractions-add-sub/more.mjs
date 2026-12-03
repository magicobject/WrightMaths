// "I want to know more" panel for Add and subtract fractions (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder how you can add fractions when the pieces are different sizes. You cannot count a half and a quarter together until you cut them into pieces of the same size. Cut the half into two quarters and then you can count them.</p>`,
  next: {
    'y6-fractions-add-sub': `you will add and take away fractions when neither denominator goes into the other.`,
  },
  ks3: [
    { id: 'y7-fractions-calc', why: `you will add fractions with any denominators, and work with mixed numbers too.` },
  ],
  everyday: [
    { where: `Music`, note: `A semibreve is a whole bar. A minim is {frac:1/2} of it and a crotchet is {frac:1/4} of it. A minim and two crotchets add up to {frac:1/2} + {frac:1/4} + {frac:1/4} = 1 whole bar.` },
    { where: `Cooking`, note: `If a recipe needs {frac:1/2} cup of milk and then {frac:1/4} cup more, you need {frac:3/4} cup in all.` },
  ],
  puzzle: {
    q: `<p>Add the fractions {frac:1/4}, {frac:3/4}, {frac:5/4}, {frac:7/4}, and keep going with the next in the list. After each one, write down the running total, so the first is {frac:1/4} and the second is {frac:1/4} + {frac:3/4}. Write each total as a mixed number if it is more than 1. What will the running total be after you have added five fractions? What about ten?</p>`,
    hint: `<p>Write every running total as a fraction with a denominator of 4. Then look at the numerators and see what kind of numbers they are.</p>`,
    a: `<p>The running totals are {frac:1/4}, then 1, then 2 and {frac:1/4}, then 4. In quarters they are {frac:1/4}, {frac:4/4}, {frac:9/4} and {frac:16/4}. The numerators 1, 4, 9 and 16 are the square numbers. The pattern carries on, so after five fractions the numerator is 25 and the total is {frac:25/4}, which is 6 and {frac:1/4}. After ten fractions the numerator is 100, so the total is {frac:100/4}, which is 25.</p>`,
  },
};
