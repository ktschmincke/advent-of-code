package main

import (
	_ "embed"
	"fmt"
	"strconv"
	"strings"
)

//go:embed input-test.txt
var input string

func main() {
	part1()
	// part2()
}

func part1() {
	for line := range strings.SplitSeq(strings.TrimSpace(input), "\n") {
		spl := strings.Split(line, " ")
		goalLights := spl[0]
		goalLights = goalLights[1 : len(goalLights)-1]
		buttons := spl[1 : len(spl)-1]

		lightMap := make(map[int][]string)
		for i := range goalLights {
			for _, button := range buttons {
				for _, b := range strings.Split(button[1:len(button)-1], ",") {
					bInt, _ := strconv.Atoi(b)
					if i == bInt {
						lightMap[i] = append(lightMap[i], button)
					}
				}
			}
		}

		fmt.Println(lightMap)
	}
	fmt.Printf("Part 1: %v\n")
}

func part2() {
	fmt.Printf("Part 2: %v\n")
}
