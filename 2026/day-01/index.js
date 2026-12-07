const path = require("path");
const fs = require("fs");

function part1(input) {
  let map = new Map();
  for (let id of input.split(/\n/)) {
    if (id.trim().length === 0) {
      continue;
    }

    if (map.has(id)) {
      map.set(id, map.get(id) + 1);
    } else {
      map.set(id, 1);
    }
  }

  return [...map.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map((d) => d[0])
    .reduce((product, id) => product * +id, 1);
}

function part2(input) {
  // TODO
}

function main(filename) {
  const input = fs.readFileSync(path.join(__dirname, filename), "utf8");
  console.log(part1(input));
  console.log(part2(input));
}

main(process.argv[2] || "input.txt");
