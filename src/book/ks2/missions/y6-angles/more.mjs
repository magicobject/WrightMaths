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
    { where: `Floor tiles`, note: `Square tiles can cover a floor with no gaps, and so can hexagonal tiles, because their angles fit together around a point.` },
    { where: `Honeycomb`, note: `A honeycomb is made of six-sided cells that fit together with no gaps.` },
  ],
  puzzle: {
    q: `<p>Shapes fit together around a point with no gaps if their angles add up to 360&deg;. Do three regular pentagons fit around a point with no gap? And do two squares and three equilateral triangles fit?</p>`,
    hint: `<p>Find one angle of a regular pentagon first. All five angles are the same. Then add up the angles that meet at the point.</p>`,
    a: `<p>A pentagon is made of 3 triangles, so its angles add up to 3 &times; 180 = 540&deg;. A regular pentagon has 5 equal angles, so each is 540 &divide; 5 = 108&deg;. Three of them make 3 &times; 108 = 324&deg;. That is less than 360&deg;, so there is a gap of 36&deg;. Four would be too many, because 4 &times; 108 = 432&deg;. So regular pentagons do not fit around a point on their own.</p><p>Two squares and three equilateral triangles: 2 &times; 90 + 3 &times; 60 = 180 + 180 = 360&deg;. They fit exactly.</p>`,
  },
};
