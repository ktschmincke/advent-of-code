package main

import (
	_ "embed"
	"fmt"
	"math"
	"sort"
	"strconv"
	"strings"
)

//go:embed input.txt
var input string

func main() {
	part1()
	// part2()
}

type JunctionBox struct {
	x           float64
	y           float64
	z           float64
	connectedTo []string
	circuitId   int
}

func (b JunctionBox) String() string {
	return fmt.Sprintf("%v,%v,%v", b.x, b.y, b.z)
}

func part1() {
	lines := strings.Split(strings.TrimSpace(input), "\n")
	circuits := make(map[int][]string)
	junctionBoxes := make(map[int]JunctionBox)
	for i, line := range lines {
		points := strings.Split(line, ",")
		x, _ := strconv.ParseFloat(points[0], 64)
		y, _ := strconv.ParseFloat(points[1], 64)
		z, _ := strconv.ParseFloat(points[2], 64)

		newBox := JunctionBox{
			connectedTo: []string{},
			circuitId:   i,
			x:           x,
			y:           y,
			z:           z,
		}

		circuits[i] = []string{newBox.String()}
		junctionBoxes[i] = newBox
	}

	for i := range 1000 {
		ib1, b1, ib2, b2 := closestPair(junctionBoxes)
		b1.connectedTo = append(b1.connectedTo, b2.String())
		b2.connectedTo = append(b2.connectedTo, b1.String())
		if b1.circuitId == b2.circuitId {
			continue
		}
		newCircuitId := (i + 1) * 1000000000
		circuits[newCircuitId] = append(circuits[b1.circuitId], circuits[b2.circuitId]...)
		delete(circuits, b1.circuitId)
		delete(circuits, b2.circuitId)
		newB1 := b1
		newB1.circuitId = newCircuitId
		newB2 := b2
		newB2.circuitId = newCircuitId
		junctionBoxes[ib1] = newB1
		junctionBoxes[ib2] = newB2
	}

	var circuitLengths []int
	for _, v := range circuits {
		circuitLengths = append(circuitLengths, len(v))
	}

	sort.Slice(circuitLengths, func(i, j int) bool {
		return circuitLengths[i] > circuitLengths[j]
	})

	fmt.Printf("Part 1: %v\n", circuitLengths[0]*circuitLengths[1]*circuitLengths[2])
}

func part2() {
	fmt.Printf("Part 2: %v\n")
}

func getDistance(b1, b2 JunctionBox) float64 {
	return math.Sqrt(math.Pow(b1.x-b2.x, 2) + math.Pow(b1.y-b2.y, 2) + math.Pow(b1.z-b2.z, 2))
}

func closestPair(boxes map[int]JunctionBox) (int, JunctionBox, int, JunctionBox) {
	var left JunctionBox
	var right JunctionBox
	var ileft int
	var iright int
	minDistance := math.MaxFloat64
	for i := 0; i < len(boxes); i++ {
		for j := i + 1; j < len(boxes); j++ {
			// skip if already connected
			if arePointsConnected(boxes[i], boxes[j]) {
				continue
			}

			distance := getDistance(boxes[i], boxes[j])
			if distance < minDistance {
				minDistance = distance
				left = boxes[i]
				ileft = i
				right = boxes[j]
				iright = j
			}
		}
	}

	return ileft, left, iright, right
}

func arePointsConnected(b1, b2 JunctionBox) bool {
	for _, box := range b1.connectedTo {
		if box == b2.String() {
			return true
		}
	}

	return false
}
