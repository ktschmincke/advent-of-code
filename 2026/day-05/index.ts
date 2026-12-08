import path from "path";
import fs from "fs";

function append(base: number, operand: number): number {
  if (base === 0) {
    return operand;
  } else {
    return +("" + base + operand);
  }
}

function replace(base: number, from: number, to: number): number {
  return +base.toString().replaceAll(from.toString(), to.toString());
}

function bksp(base: number): number {
  if (base < 10) {
    return 0;
  }

  return +base.toString().substring(0, base.toString().length - 1);
}

function parse(base: number, instruction: string): number {
  let result = 0;
  if (instruction[0] === "*") {
    result = base * +instruction.substring(1);
  } else if (instruction[0] === "/") {
    result = Math.floor(base / +instruction.substring(1));
  } else if (instruction === "oct") {
    result = +base.toString(8);
  } else if (instruction === "bksp") {
    result = bksp(base);
  } else if (/->/.test(instruction)) {
    const [from, to] = instruction.split("->");
    result = replace(base, +from, +to);
  } else if (/^\d+$/.test(instruction)) {
    result = append(base, +instruction);
  } else {
    throw new Error("unknown instruction " + instruction);
  }

  return result;
}

function part1(instructions: string[]) {
  let results = new Set<number>();
  for (let i of instructions) {
    let x = parse(0, i);
    results.add(x);
    for (let i2 of instructions) {
      let y = parse(parse(0, i), i2);
      results.add(y);
      for (let i3 of instructions) {
        let result = parse(0, i);
        result = parse(result, i2);
        result = parse(result, i3);
        results.add(result);
      }
    }
  }

  return [...results].reduce((sum, curr) => curr + sum, 0);
}

function part2(instructions: string[]) {
  const queue = [0];
  const seen = new Set<number>([0]);
  while (queue.length > 0) {
    let n = queue.shift() as number;
    for (let instr of instructions) {
      let result = parse(n, instr);
      if (!seen.has(result) && result <= 9999) {
        queue.push(result);
        seen.add(result);
      }
    }
  }

  return [...seen].reduce((sum, curr) => curr + sum, 0);
}

function main(filename: string) {
  const input = fs.readFileSync(
    path.join(import.meta.dirname, filename),
    "utf8",
  );
  const instructions = (input.match(/\[(.+?)\]/g) ?? []).map((i) =>
    i.substring(1, i.length - 1),
  );
  console.log(part1(instructions));
  console.log(part2(instructions));
}

main(process.argv[2] || "input.txt");
