package main

import (
	_ "embed"
	"fmt"
	"math"
	"strings"
)

//go:embed input.txt
var input string
var deviceMap map[string][]string
var visited map[string]int = make(map[string]int)

func main() {
	// part1()
	part2()
}

func part1() {
	deviceMap = make(map[string][]string)
	for line := range strings.SplitSeq(strings.TrimSpace(input), "\n") {
		parts := strings.Split(line, ":")
		device := parts[0]
		outputs := strings.Split(strings.TrimSpace(parts[1]), " ")
		deviceMap[device] = outputs
	}

	fmt.Printf("Part 1: %v\n", traverse("you"))
}

func part2() {
	deviceMap = make(map[string][]string)
	for line := range strings.SplitSeq(strings.TrimSpace(input), "\n") {
		parts := strings.Split(line, ":")
		device := parts[0]
		outputs := strings.Split(strings.TrimSpace(parts[1]), " ")
		deviceMap[device] = outputs
	}

	fmt.Printf("Part 2: %v\n", traverseStr("svr", "svr"))
}

func traverse(in string) int {
	if in == "out" {
		return 1
	}

	paths := 0
	for _, out := range deviceMap[in] {
		paths += traverse(out)
	}

	return paths
}

func traverseStr(in string, path string) int {
	if c, ok := visited[in]; ok {
		return c
	}

	if in == "out" {
		if strings.Contains(path, "dac") && strings.Contains(path, "fft") {
			updateVisited(path)
			return 1
		} else {
			return 0
		}
	}

	count := 0
	for _, out := range deviceMap[in] {
		count += traverseStr(out, path+" "+out)
	}

	return count
}

func updateVisited(path string) {
	var indexes []int
	for i, part := range strings.Split(path, " ") {
		if part == "dac" || part == "fft" {
			indexes = append(indexes, i)
		}
	}

	min := math.MaxInt
	for _, idx := range indexes {
		if idx < min {
			min = idx
		}
	}

	parts := strings.Split(strings.TrimSpace(path), " ")
	visited[parts[min-1]] += 1
}
