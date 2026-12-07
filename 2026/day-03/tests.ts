import {
  getTreeCoords,
  findRotatedSquares,
  countSquares,
  countRotatedSquares,
} from "./index.ts";
import assert from "assert";

const testGridsP1 = new Map();
testGridsP1.set(
  `
#...#
.....
.....
.....
#...#
`,
  1,
);

testGridsP1.set(
  `
.#..#
.....
.....
.#..#
.....
`,
  1,
);

testGridsP1.set(
  `
.....
.....
.##..
.##..
.....
`,
  1,
);

testGridsP1.set(
  `
#.###
.##.#
##.##
.#.#.
.##.#
`,
  1,
);

testGridsP1.set(
  `
#..#
.##.
.##.
#..#
`,
  2,
);

testGridsP1.set(
  `
#...#
.....
..#.#
.....
#.#.#
`,
  2,
);

testGridsP1.set(
  `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`,
  2,
);

testGridsP1.set(
  `
.##..
.##.#
.....
#.##.
..##.
`,
  2,
);

testGridsP1.set(
  `
#.#.#
.....
#.#.#
.....
#.#.#
`,
  5,
);

testGridsP1.set(
  `
#####
#####
#####
#####
#####
`,
  30,
);

const testGridsP2 = new Map();

testGridsP2.set(
  `
#...#
.....
.....
.....
#...#
`,
  1,
);

testGridsP2.set(
  `
.#...
....#
.....
#....
...#.
`,
  1,
);

testGridsP2.set(
  `
..#..
.....
#...#
.....
..#..
`,
  1,
);

testGridsP2.set(
  `
....#..
.......
#......
.......
......#
.......
..#....
`,
  1,
);

testGridsP2.set(
  `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`,
  6,
);

testGridsP2.set(
  `
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
  6,
);

testGridsP2.set(
  `
#.###
.##.#
##.##
.#.#.
.##.#
`,
  5,
);

testGridsP2.set(
  `
#######
#######
#######
#######
#######
#######
#######
`,
  196,
);

// countRotatedSquares(`
// #..#..#
// .......
// .......
// #..#..#
// .......
// .......
// #..#..#
// `);
testGridsP2.forEach((expected, grid) => {
  const actual = countRotatedSquares(grid);
  if (actual === expected) {
    console.log("test passed");
  } else {
    console.log(
      `${grid}This grid has ${expected} squares but we counted ${actual}`,
    );
  }
});

// const firstGrid = testGrids.keys().next().value;
// const treeCoords = getTreeCoords(firstGrid);
// const squares = findSquares(treeCoords);
// console.log(firstGrid);
// console.log(treeCoords);
// console.log(squares.length);

// const testGrid = `
// .#...
// ....#
// .....
// #....
// ...#.
// `;
// const treeCoords = getTreeCoords(testGrid.trim());
// const squares = findRotatedSquares(treeCoords);
// console.log(testGrid, squares);
