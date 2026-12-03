// "I want to know more" panel for Volume of cuboids (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder how much water a cube can hold. A cube with sides of 10 cm holds exactly 1 litre. That is how a shape you can measure with a ruler is linked to the litres on a drinks bottle.</p>`,
  ks3: [
    { id: 'y8-volume-prisms', why: `you will find the volume of prisms, not only boxes.` },
    { id: 'y8-area-volume-units', why: `you will change between units such as cm&sup3; and m&sup3;.` },
  ],
  everyday: [
    { where: `Fish tanks`, note: `The volume of a tank tells you how much water it holds.` },
    { where: `Delivery vans`, note: `Drivers pack boxes so that the volume of the van is used well.` },
  ],
  puzzle: {
    q: `<p>A cube has sides of 3 cm. What is its volume? Now make a bigger cube by doubling every side, so its sides are 6 cm. How many times bigger is the volume of the new cube? Is it 2 times bigger?</p>`,
    hint: `<p>Work out both volumes. Then ask how many times the small volume fits into the big one. Think about length, width and height. How many of them did you double?</p>`,
    a: `<p>The small cube has a volume of 3 &times; 3 &times; 3 = 27 cm&sup3;. The big cube has a volume of 6 &times; 6 &times; 6 = 216 cm&sup3;. Now 216 &divide; 27 = 8, so the volume is 8 times bigger, not 2 times bigger.</p><p>You doubled the length, the width and the height. That is 3 doublings, and 2 &times; 2 &times; 2 = 8. In fact, 8 small cubes fit together to make the big one.</p>`,
  },
};
