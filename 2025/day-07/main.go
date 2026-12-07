package main

import (
	_ "embed"
	"fmt"
	"regexp"
	"strings"
)

//go:embed input-test.txt
var input string

func main() {
	part1()
	part2()
}

func part1() {
	lines := strings.Split(input, "\n")
	beamPos := make(map[int]bool)
	startRe := regexp.MustCompile("S")
	startIdx := startRe.FindStringIndex(lines[0])[0]
	beamPos[startIdx] = true
	count := 0
	for _, line := range lines {
		splitterRe := regexp.MustCompile(`\^`)
		splitters := splitterRe.FindAllStringIndex(line, -1)
		for _, splitterIdx := range splitters {
			if _, ok := beamPos[splitterIdx[0]]; ok {
				delete(beamPos, splitterIdx[0])
				beamPos[splitterIdx[0]-1] = true
				beamPos[splitterIdx[0]+1] = true
				count++
			}
		}
	}
	fmt.Printf("Part 1: %v\n", count)
}

func part2() {
	lines := strings.Split(input, "\n")
	qBeams := make(map[int]int)
	startRe := regexp.MustCompile("S")
	startIdx := startRe.FindStringIndex(lines[0])[0]
	qBeams[startIdx] = 1
	for _, line := range lines {
		for col, val := range qBeams {
			if line[col] == '^' {
				qBeams[col-1] = qBeams[col-1] + val
				qBeams[col+1] = qBeams[col+1] + val
				qBeams[col] = 0
			}
		}
	}

	count := 0
	for _, val := range qBeams {
		count += val
	}

	fmt.Printf("Part 2: %v\n", count)
}
