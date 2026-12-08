import path from "path";
import fs from "fs";

function getAtPos(idx: number, seed: string): string {
  let i = idx;
  while (i > seed.length) {
    let step = Math.ceil((Math.sqrt(1 + 8 * (i - seed.length)) - 1) / 2);
    let stepLength = seed.length + (step * (step + 1)) / 2;
    i = stepLength - i + step;
  }

  return seed[i - 1];
}

function generate(seed: string, start: number, len: number): string {
  let pw = "";
  for (let i = start; i < start + len; i++) {
    pw += getAtPos(i, seed);
  }

  return pw;
}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );

  let [_, seed, start, len] =
    input.match(/Seed: (\w+)\nPassword start: (\d+)\nPassword length: (\d+)/) ??
    [];

  let startPos = +start;

  // part1
  let pw = generate(seed, startPos, +len);
  console.log(pw);

  // part 2
  startPos += 100000000000000;
  pw = generate(seed, startPos, +len);
  console.log(pw);
}

main(process.argv[2] || "input.txt");
