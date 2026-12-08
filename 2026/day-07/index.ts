import path from "path";
import fs from "fs";

let instructionMap = new Map<string, string>();

function find(key: string): string {
  let loc = instructionMap.get(key);
  if (!loc) {
    return key;
  }

  if (loc.startsWith("at")) {
    return loc.substring(3);
  } else if (loc.startsWith("between")) {
    const [_, first, second] = loc.match(/(\w+) and (\w+)/) ?? [];
    return midpoint(find(first), find(second));
  } else if (loc.startsWith("+") || loc.startsWith("-")) {
    return translate(loc.split(" ")[0], find(loc.split("from ")[1]));
  } else {
    throw new Error(`unknown instruction ${key} is ${loc}`);
  }
}

function midpoint(a: string, b: string): string {
  const [x1, y1] = a.split(",");
  const [x2, y2] = b.split(",");
  return (+x1 + +x2) / 2 + "," + (+y1 + +y2) / 2;
}

function translate(translation: string, coords: string): string {
  const [first, second] = translation.split(",");
  const [x, y] = coords.split(",");
  return (
    (first[0] === "+" ? +x + +first.substring(1) : +x - +first.substring(1)) +
    "," +
    (second[0] === "+" ? +y + +second.substring(1) : +y - +second.substring(1))
  );
}

function part1() {
  return find("SHOVEL");
}

function part2() {
  return find("GPFN");
}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );
  for (let line of input.trim().split("\n")) {
    const [key, location] = line.split(" is ");
    instructionMap.set(key, location);
  }
  console.log(part1());
  console.log(part2());
}

main(process.argv[2] || "input.txt");
