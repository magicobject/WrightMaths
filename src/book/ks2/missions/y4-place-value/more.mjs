// "I want to know more" panel for Thousands (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder why our numbers go up in tens. Many people think it is because we have ten fingers. Clocks use 12 and 60, which shows that people have counted in other ways too.</p>`,
  next: {
    'y4-roman': `you will see how a number system without place value works.`,
    'y4-rounding': `you will use the places to decide whether to round up or down.`,
    'y4-column-add-sub': `you will line up the places to add and take away.`,
    'y5-place-value': `the same places carry on to bigger numbers.`,
  },
  ks3: [
    { id: 'y7-place-value-decimals', why: `the places carry on to the right of the ones, with tenths and hundredths.` },
  ],
  everyday: [
    { where: `Cars`, note: `A car's mileage counter shows a number with thousands, hundreds, tens and ones.` },
    { where: `Sport`, note: `A race of 1500 metres is a number with a thousands place, and each digit is worth a different amount.` },
  ],
  puzzle: {
    q: `<p>A 4-digit number has four different digits. What is the smallest it could be? What is the biggest?</p>`,
    hint: `<p>Start with the thousands place. A 4-digit number cannot start with 0. Then work along, always choosing the smallest (or the biggest) digit you have not used yet.</p>`,
    a: `<p>The smallest is 1023 and the biggest is 9876. For the smallest, the thousands digit must be 1, because it cannot be 0. Then 0 is the smallest digit left for the hundreds, then 2 for the tens and 3 for the ones. For the biggest, take 9, then 8, then 7, then 6.</p>`,
  },
};
