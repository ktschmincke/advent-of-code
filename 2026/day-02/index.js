const path = require("path");
const fs = require("fs");

const waypoints = ["r", "o", "y", "g", "b", "v"];

function waypointDistance(start, end) {
  let startIdx = waypoints.indexOf(start);
  let endIdx = waypoints.indexOf(end);
  let distance = -1;

  if (endIdx > startIdx) {
    distance = endIdx - startIdx;
  } else {
    distance = waypoints.length - startIdx + endIdx;
  }

  return distance;
}

function part1(input) {
  let distance = 0;
  let currWaypoint = "r";

  for (let c of input.split("").filter((c) => c.trim().length > 0)) {
    distance += waypointDistance(currWaypoint, c);
    currWaypoint = c;
  }

  return distance;
}

function part2(input) {
  let distance = 0;
  let arr = input.split("").filter((c) => c.trim().length > 0);
  let origLength = arr.length;
  let curr = "r";
  for (let i = 0; i < origLength; i++) {
    let maxSteps = 0;
    let nextChar = "";
    let available = new Set(arr);
    // console.log(
    //   `Available waypoints: ${[...available].map((n) => `${n} (distance ${waypointDistance(curr, n)})`).join(", ")}`,
    // );

    available.forEach((n) => {
      let steps = waypointDistance(curr, n);
      if (steps > maxSteps) {
        maxSteps = steps;
        nextChar = n;
      }
    });

    // console.log(`Choosing waypoint ${nextChar} (distance ${maxSteps})`);

    distance += maxSteps;
    arr.splice(arr.indexOf(nextChar), 1);
    // console.log("Remaining in program: " + arr.join(""));
    // console.log();
    curr = nextChar;
  }

  return distance;
}

function main(filename) {
  const input = fs.readFileSync(path.join(__dirname, filename), "utf8");
  console.log(part1(input));
  console.log(part2(input));
}

main(process.argv[2] || "input.txt");
