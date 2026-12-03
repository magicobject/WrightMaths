// "I want to know more" panel for Missing angles (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder why the angles of a triangle always add up to 180&deg;. Here is a way to see it. Draw a triangle on paper and tear off its three corners. Put the corners side by side with their points together. They make a straight line, and a straight line is 180&deg;.</p>`,
  next: {
    'y6-sats-reasoning': `you will join angles to other ideas in longer problems.`,
  },
  ks3: [
    { id: 'y7-angles-basic', why: `you will give reasons for the angles you find.` },
    { id: 'y7-polygons', why: `you will find the angles in polygons of any size.` },
  ],
  everyday: [
    { where: `Floor tiles`, note: `Square tiles can cover a floor with no gaps, and so can tiles with six equal sides, because their corners fit together around a point to make 360&deg;.` },
    { where: `Honeycomb`, note: `A honeycomb is made of six-sided cells that fit together with no gaps.` },
  ],
  puzzle: {
    q: `<p>Shapes fit together around a point with no gaps if their angles add up to 360&deg;. A regular octagon has 8 equal angles. Can two regular octagons and one square fit around a point? And do two squares and three equilateral triangles fit?</p>`,
    hint: `<p>An octagon can be cut into 6 triangles from one corner. Use that to find all its angles, then share them between 8 corners.</p>`,
    a: `<p>An octagon is made of 6 triangles, so its angles add up to 6 &times; 180 = 1080&deg;. Each angle of a regular octagon is 1080 &divide; 8 = 135&deg;. Two octagons and a square make 135 + 135 + 90 = 360&deg;. They fit exactly, and you can see this pattern on some floor tiles.</p><p>Two squares and three equilateral triangles: 2 &times; 90 + 3 &times; 60 = 180 + 180 = 360&deg;. They fit exactly too.</p>`,
  },
};
