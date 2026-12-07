import * as path from "path";
import * as fs from "fs";

type Coords = [number, number];

export function getTreeCoords(input: string): Coords[] {
  const treeCoords: Coords[] = [];
  for (let [i, row] of input.trim().split(/\n/).entries()) {
    for (let [j, cell] of row.split("").entries()) {
      if (cell === "#") {
        treeCoords.push([i, j]);
      }
    }
  }

  return treeCoords;
}

// determines whether a square exists based on
// its potential two points
function squareExists(squares: Coords[][], potential: Coords[]) {
  if (squares.length === 0) {
    return false;
  }

  let exists = false;
  for (let i = 0; i < squares.length && !exists; i++) {
    let matches = 0;
    for (let c of squares[i]) {
      if (c[0] === potential[0][0] && c[1] === potential[0][1]) {
        matches++;
      }

      if (c[0] === potential[1][0] && c[1] === potential[1][1]) {
        matches++;
      }
    }

    if (matches === 2) {
      exists = true;
    }
  }

  return exists;
}

function findGridAlignedSquares(treeCoords: Coords[]) {
  const squares: Coords[][] = [];
  treeCoords.forEach((corner1) => {
    // search for other trees in the current row
    let currRow = corner1[0];
    let currColumn = corner1[1];
    let currRowTrees = [...treeCoords].filter(
      (c) => c[0] === currRow && c[1] !== currColumn,
    );

    for (let corner2 of currRowTrees) {
      // for each tree in current row, check if the two trees form a square
      // if they check out, add to squares array
      if (squareExists(squares, [corner1, corner2])) {
        continue;
      }

      let squareSize = Math.abs(corner1[1] - corner2[1]);
      let corner3: Coords = [corner1[0] + squareSize, corner1[1]];
      let corner4: Coords = [corner2[0] + squareSize, corner2[1]];

      // console.log([corner1, corner2, corner3, corner4]);

      let hasCorner3 = !!treeCoords.find(
        (tree) => tree[0] === corner3[0] && tree[1] === corner3[1],
      );
      let hasCorner4 = !!treeCoords.find(
        (tree) => tree[0] === corner4[0] && tree[1] === corner4[1],
      );

      if (hasCorner3 && hasCorner4) {
        squares.push([corner1, corner2, corner3, corner4]);
      }
    }
  });

  return squares;
}

export function findRotatedSquares(treeCoords: Coords[]) {
  const squares: Coords[][] = [];
  treeCoords.forEach((corner1) => {
    const otherTrees = treeCoords.filter(
      (c) => c[1] > corner1[1] && c[0] >= corner1[0],
    );

    for (let corner2 of otherTrees) {
      // if (squareExists(squares, [corner1, corner2])) {
      //   continue;
      // }

      let rise = corner2[0] - corner1[0];
      let run = corner2[1] - corner1[1];
      // console.log({ rise, run });

      let corner3: Coords, corner4: Coords;
      if (corner1[0] === corner2[0]) {
        corner3 = [corner1[0] + run, corner1[1]];
        corner4 = [corner2[0] + run, corner2[1]];
      } else if (corner1[0] < corner2[0]) {
        corner3 = [corner1[0] + run, corner1[1] - rise];
        corner4 = [corner2[0] + run, corner2[1] - rise];
      } else {
        corner3 = [corner1[0] + run, corner1[1] + rise];
        corner4 = [corner2[0] + run, corner2[1] + rise];
      }

      let hasCorner3 = !!treeCoords.find(
        (tree) => tree[0] === corner3[0] && tree[1] === corner3[1],
      );
      let hasCorner4 = !!treeCoords.find(
        (tree) => tree[0] === corner4[0] && tree[1] === corner4[1],
      );

      // console.log([corner1, corner2, corner3, corner4]);

      if (hasCorner3 && hasCorner4) {
        squares.push([corner1, corner2, corner3, corner4]);
      }
    }
  });

  // console.log(squares);
  return squares;
}

export function countSquares(input: string) {
  const treeCoords = getTreeCoords(input);
  return findGridAlignedSquares(treeCoords).length;
}

export function countRotatedSquares(input: string) {
  const treeCoords = getTreeCoords(input);
  return findRotatedSquares(treeCoords).length;
}

function part1(input: string) {
  return countSquares(input);
}

function part2(input: string) {
  return countRotatedSquares(input);
}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );
  // console.log(part1(input));
  console.log(part2(input));
}

main(process.argv[2] || "input.txt");
