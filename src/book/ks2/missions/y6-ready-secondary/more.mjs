// "I want to know more" panel for Ready for secondary (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder what maths will feel like in secondary school. You will still add, take away, multiply and divide. But letters will do more and more of the work, and you will start to explain why things are true, as well as finding answers. That is the part many people enjoy most.</p>`,
  ks3: [
    { id: 'y7-ready', why: `you can check what you already know before Year 7 starts.` },
    { id: 'y7-powers-roots', why: `you will meet square numbers, cube numbers and their roots in more detail.` },
  ],
  everyday: [
    { where: `Cooking`, note: `Changing a recipe for more people uses ratio, fractions and measures together.` },
    { where: `Sport`, note: `League tables, times and averages all use the maths you have practised.` },
  ],
  puzzle: {
    q: `<p>Add up odd numbers, starting from 1. First 1, then 1 + 3, then 1 + 3 + 5, then 1 + 3 + 5 + 7. Work out each total. What do you notice? What do you think you would get if you added the first 10 odd numbers?</p>`,
    hint: `<p>Write each total in a row. Do you know a name for these numbers? Try drawing the totals as squares of dots.</p>`,
    a: `<p>The totals are 1, 4, 9 and 16. These are the square numbers: 1 &times; 1, 2 &times; 2, 3 &times; 3 and 4 &times; 4.</p><p>Each new odd number adds an L-shaped layer of dots around a square, which makes the next bigger square. So the first 10 odd numbers add up to 10 &times; 10 = 100.</p>`,
  },
};
