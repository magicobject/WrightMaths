// "I want to know more" panel for SATs-style arithmetic practice (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder who first used the equals sign. Many books say it was a Welsh mathematician called Robert Recorde, a long time ago. He is said to have chosen two short parallel lines because no two things could be more alike. Before that, people often wrote out the word.</p>`,
  next: {
    'y6-sats-reasoning': `you will use your arithmetic inside longer word problems.`,
  },
  ks3: [
    { id: 'y7-written-methods', why: `you will make your written methods quicker and more reliable.` },
    { id: 'y7-rounding-estimating', why: `you will check answers by estimating.` },
  ],
  everyday: [
    { where: `Shopping`, note: `Working out the change from a bill is arithmetic that you do in your head.` },
    { where: `Calculators`, note: `A calculator is quick, but you still need to know roughly what the answer should be.` },
  ],
  puzzle: {
    q: `<p>Here is a number trick. Pick a three-digit number whose first and last digits are at least 2 apart, such as 832. Reverse its digits (238). Subtract the smaller number from the bigger. Then reverse your answer and add the two together. Try it with 832, then 541 and then 951. What do you notice?</p>`,
    hint: `<p>Take your time with each subtraction, and check each step. For the reversing step, write the digits of your answer backwards.</p>`,
    a: `<p>832 &minus; 238 = 594. Reverse 594 to get 495, and 594 + 495 = 1089.</p><p>541 &minus; 145 = 396. Reverse 396 to get 693, and 396 + 693 = 1089.</p><p>951 &minus; 159 = 792. Reverse 792 to get 297, and 792 + 297 = 1089.</p><p>All three end at 1089. The trick works for many numbers like these. It does not work if the first and last digits are the same, because then the subtraction gives 0. Mathematicians can use algebra to explain why it works, and you may meet that in secondary school.</p>`,
  },
};
