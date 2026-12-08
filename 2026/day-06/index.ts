import path from "path";
import fs from "fs";

class Grid {
  nodes: GridNode[] = [];

  constructor() {}
}

class GridNode {
  connectedNodes: GridNode[] = [];

  constructor() {}
}

function part1(input: string) {}

function part2(input: string) {
  // TODO
}

function buildGrid(input: string) {}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );
  console.log(part1(input));
  console.log(part2(input));
}

main(process.argv[2] || "input.txt");
