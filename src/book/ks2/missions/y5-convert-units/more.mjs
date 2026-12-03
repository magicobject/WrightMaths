// "I want to know more" panel for Metric units and imperial (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder why metric units are so easy to change. Every step is a multiplication or a division by 10, 100 or 1000, the same as our number system. The metric system was first set up in France in the 1790s, and it was made this way on purpose.</p>`,
  next: {
    'y5-time-money': `you will solve money and measure problems, changing units on the way.`,
    'y6-convert-units': `you will change between more units, including decimals.`,
  },
  ks3: [
    { id: 'y7-units-measures', why: `you will link units of length, mass and capacity, and see how they fit together.` },
  ],
  everyday: [
    { where: `Sport`, note: `A 5 km run is the same distance as 5000 m. Runners and race signs use both.` },
    { where: `Cooking`, note: `A recipe might give 500 g, and a bag of flour might say 1.5 kg. A good cook switches between the two.` },
  ],
  puzzle: {
    q: `<p>Here is a handy fact: 1 litre of water weighs about 1 kilogram. A jug full of water weighs 2.35 kg. The empty jug weighs 850 g. About how many millilitres of water are in the jug?</p>`,
    hint: `<p>Use the same unit for both weights before you do any taking away.</p>`,
    a: `<p>Change both weights to grams: 2.35 kg is 2350 g. Then 2350 &minus; 850 = 1500 g, so there is about 1500 g of water. Since 1 litre of water weighs about 1000 g, 1 g of water takes up about 1 ml. So the jug holds about 1500 ml, which is 1.5 litres.</p>`,
  },
};
