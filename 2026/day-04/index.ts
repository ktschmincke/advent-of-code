import path from "path";
import fs from "fs";

function check(chunks: string[], chunkSize: number): boolean {
  let matches = true;
  for (let i = 0; i < chunkSize && matches; i++) {
    let uniqueChars = new Set(
      chunks.map((chunk) => chunk[i]).filter((c) => !!c && c !== "?"),
    );
    if (uniqueChars.size > 1) {
      matches = false;
    }
  }

  return matches;
}

function part1(input: string) {
  let total = 0;
  for (let line of input.trim().split("\n")) {
    let count = 1;
    for (count; count < line.length; count++) {
      const chunks = line.match(new RegExp(`.{1,${count}}`, "g")) || [];
      if (check(chunks, count)) {
        break;
      }
    }

    console.log(`${line} is ${count}`);

    total += count;
  }

  return total;
}

function part2(input: string) {
  let count = 1;
  let barcode = input.split("\n").join("");
  for (count; count < barcode.length; count++) {
    const chunks = barcode.match(new RegExp(`.{1,${count}}`, "g")) || [];
    if (check(chunks, count)) {
      break;
    }
  }

  return count;
}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );
  console.log(part1(input));
  console.log(part2(input));
}

main(process.argv[2] || "input.txt");
