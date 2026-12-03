// "I want to know more" panel for Square and cube numbers (docs/extension-plan.md). Optional; nothing here is needed to pass the mission.
export const MORE = {
  wonder: `<p>I wonder how fast squares and cubes grow. Make a square with sides of 2 and then with sides of 4. The side is 2 times as long, but the square holds 4 times as many small squares. Do the same with cubes, and the bigger cube holds 8 times as many small cubes.</p>`,
  ks3: [
    { id: 'y7-powers-roots', why: `you will meet square roots and bigger powers.` },
  ],
  everyday: [
    { where: `Games`, note: `A chess board is 8 squares by 8 squares, so it has 8&sup2; squares in all.` },
    { where: `Dice`, note: `A dice is a cube. A cube with sides of 2 cm is made from 2&sup3; small cubes that are 1 cm on each side.` },
    { where: `Floors`, note: `A square floor with 5 tiles along each side needs 5&sup2; tiles.` },
  ],
  puzzle: [
    {
      q: `<p>Find two different square numbers that add up to 65. There are two ways to do it.</p>`,
      hint: `<p>Write out the square numbers up to 64. Then look for two of them that add up to 65. Which squares are too big to use?</p>`,
      a: `<p>The two ways are 1 + 64 and 16 + 49. The square numbers up to 64 are 1, 4, 9, 16, 25, 36, 49 and 64. Taking each in turn and asking what is needed to reach 65 gives 65 &minus; 1 = 64 and 65 &minus; 16 = 49, and both of those are squares. In symbols, 1&sup2; + 8&sup2; = 65 and 4&sup2; + 7&sup2; = 65.</p>`,
    },
    {
      q: `<p>A big cube is built from 27 small cubes, 3 along each edge. The outside of the big cube is painted red, then it is taken apart. How many of the small cubes have exactly one red face?</p>`,
      hint: `<p>Sort the 27 small cubes by where they sit in the big cube: the corners, the middles of the edges, the middles of the faces, and the one in the centre. Which group shows exactly one face?</p>`,
      a: `<p>There are 6 of them. Each big face is a 3 by 3 square of small faces. The middle small cube of each big face has only one painted face, and the big cube has 6 faces. The 8 corner cubes have 3 red faces and the 12 edge cubes have 2. The one in the centre has none. As a check, 6 + 8 + 12 + 1 = 27.</p>`,
    },
  ],
};
