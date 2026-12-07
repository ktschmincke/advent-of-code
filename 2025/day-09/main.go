package main

import (
	_ "embed"
	"fmt"
	"sort"
	"strconv"
	"strings"
)

// wrong answers:
// 4744175947 too high

//go:embed input-test.txt
var input string

var insideMap map[string]bool = make(map[string]bool)

func main() {
	// part1()
	part2()
}

func part1() {
	max := 0
	lines := strings.Split(strings.TrimSpace(input), "\n")
	for i := 0; i < len(lines); i++ {
		if len(lines[i]) == 0 {
			continue
		}

		split := strings.Split(lines[i], ",")
		x1, _ := strconv.Atoi(split[0])
		y1, _ := strconv.Atoi(split[1])
		for j := i + 1; j < len(lines); j++ {
			split = strings.Split(lines[j], ",")
			x2, _ := strconv.Atoi(split[0])
			y2, _ := strconv.Atoi(split[1])

			l := x2 - x1 - 1
			w := y2 - y1 - 1
			if l < 0 {
				l = -l
			}
			if w < 0 {
				w = -w
			}
			a := l * w
			if a > max {
				max = a
			}
		}
	}
	fmt.Printf("Part 1: %v\n", max)
}

func part2() {
	green := make(map[int]map[string]bool)
	red := strings.Split(strings.TrimSpace(input), "\n")
	for i := range red {
		split := strings.Split(red[i], ",")
		x1, _ := strconv.Atoi(split[0])
		y1, _ := strconv.Atoi(split[1])

		next := i + 1
		if next == len(red) {
			next = 0
		}
		split = strings.Split(red[next], ",")
		x2, _ := strconv.Atoi(split[0])
		y2, _ := strconv.Atoi(split[1])

		if x1 == x2 {
			lower := min(y1, y2)
			upper := max(y1, y2) + 1
			for j := lower; j < upper; j++ {
				coords := fmt.Sprintf("%v,%v", x1, j)
				if green[x1] == nil {
					green[x1] = make(map[string]bool)
				}
				green[x1][coords] = true
			}
		} else if y1 == y2 {
			lower := min(x1, x2)
			upper := max(x1, x2) + 1
			for j := lower; j < upper; j++ {
				coords := fmt.Sprintf("%v,%v", j, y1)
				if green[j] == nil {
					green[j] = make(map[string]bool)
				}
				green[j][coords] = true
			}
		}
	}

	allTiles := make(map[int][]string)
	for x, tiles := range green {
		for tile := range tiles {
			allTiles[x] = append(allTiles[x], tile)
		}
	}

	maxArea := 0
	for i := 0; i < len(red); i++ {
		split := strings.Split(red[i], ",")
		x1, _ := strconv.Atoi(split[0])
		y1, _ := strconv.Atoi(split[1])

		for j := i + 1; j < len(red); j++ {
			split = strings.Split(red[j], ",")
			x2, _ := strconv.Atoi(split[0])
			y2, _ := strconv.Atoi(split[1])

			x3 := x1
			y3 := y2
			x4 := x2
			y4 := y1

			if isInside(x3, y3, allTiles) && isInside(x4, y4, allTiles) {
				l := x2 - x1 - 1
				w := y2 - y1 - 1
				if l < 0 {
					l = -l
				}
				if w < 0 {
					w = -w
				}
				a := l * w
				fmt.Printf("%v,%v x %v,%v = %v\n", x1, y1, x2, y2, a)
				if a > maxArea {
					maxArea = a
				}
			}
		}
	}
	fmt.Printf("Part 2: %v\n", maxArea)
}

func isInside(x, y int, tiles map[int][]string) bool {
	if _, ok := insideMap[fmt.Sprintf("%v,%v", x, y)]; ok {
		return true
	}

	var hits []string
	for _, tile := range tiles[x] {
		tileX, tileY := parseTile(tile)
		if tileY <= y {
			hits = append(hits, fmt.Sprintf("%v,%v", tileX, tileY))
		}
	}

	sort.Slice(hits, func(i, j int) bool {
		splitI := strings.Split(hits[i], ",")
		yI, _ := strconv.Atoi(splitI[1])
		splitJ := strings.Split(hits[j], ",")
		yJ, _ := strconv.Atoi(splitJ[1])
		return yI < yJ
	})

	lastY := -1
	count := 0
	// cornersHit := 0
	for _, hit := range hits {
		_, hitY := parseTile(hit)

		// // if it hits an outside corner, count it multiple times
		// for _, tile := range tiles[hitX+1] {
		// 	_, tileY := parseTile(tile)
		// 	if tileY == hitY {
		// 		lastY = hitY
		// 		cornersHit++
		// 		continue
		// 	}
		// }
		if hitY == lastY+1 {
			lastY = hitY
			continue
		}

		lastY = hitY
		count++
	}

	// count += cornersHit / 2

	isInside := count > 0 && count%2 == 1
	if isInside {
		insideMap[fmt.Sprintf("%v,%v", x, y)] = true
	}
	return isInside
}

func parseTile(tile string) (int, int) {
	split := strings.Split(tile, ",")
	x, err := strconv.Atoi(split[0])
	if err != nil {
		panic(err)
	}

	y, err := strconv.Atoi(split[1])
	if err != nil {
		panic(err)
	}

	return x, y
}
