---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 1
title: Introduction to Graphs
syllabus: Introduction – Basic definition, Application of graphs, finite, infinite and bipartite graphs, Incidence and Degree, Isolated vertex, pendant vertex and Null graph. Paths and circuits – Isomorphism, sub-graphs, walks, paths and circuits, connected graphs, disconnected graphs and components. (Text: Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science) 
---

# 1.1 What Is a Graph?

Many problems are about **objects and the connections between them**: cities and roads, computers and cables, people and friendships, courses and timetables. A graph keeps only this information and forgets everything else.

A **graph G = (V, E)** has

- a nonempty set **V** of objects v_{1}, v_{2}, …, called **vertices** (points, nodes), and
- a set **E** of **edges** e_{1}, e_{2}, …, where each edge e_{k} joins an **unordered pair** (v_{i}, v_{j}) of vertices. v_{i} and v_{j} are the **end vertices** of e_{k}.

In a drawing, the lengths, the shape of the lines and the positions of the points have **no meaning**. Only the question "who is joined to whom" matters. The crossing of two lines is not a vertex.

| Term | Meaning |
|---|---|
| **Self-loop** | An edge whose two end vertices are the same |
| **Parallel edges** | Two or more edges with the same pair of end vertices |
| **Simple graph** | A graph without self-loops and without parallel edges |
| **Multigraph** | A graph in which parallel edges are allowed |
| **Order of G** | The number of vertices, n |
| **Size of G** | The number of edges, e |

:::fig Vertices and edges: parallel edges, a self-loop, and two drawings of the same graph
type: draw
size: 460 133.1
line 49 113.6 130.4 113.6 navy
line 140 104.6 140 45.2 navy
line 131 35.6 49.6 35.6 navy
line 47.1 108.1 132.4 41.5 navy
circle 40 113.6 9 thin fill=blue
text 40 110.8 "v_{1}" center bold size=6.8
circle 140 113.6 9 thin fill=blue
text 140 110.8 "v_{2}" center bold size=6.8
circle 140 35.6 9 thin fill=blue
text 140 32.8 "v_{3}" center bold size=6.8
circle 40 35.6 9 thin fill=blue
text 40 32.8 "v_{4}" center bold size=6.8
circle 196 74.6 9 thin fill=blue
text 196 71.8 "v_{5}" center bold size=6.8
pline 43.1 103.8 43.6 101.9 44.0 99.9 44.5 98 44.9 96.1 45.2 94.1 45.6 92.2 45.9 90.2 46.1 88.3 46.4 86.3 46.6 84.4 46.7 82.4 46.8 80.4 46.9 78.5 47.0 76.6 47.0 74.6 47.0 72.6 46.9 70.7 46.8 68.8 46.7 66.8 46.6 64.8 46.4 62.9 46.1 60.9 45.9 59 45.6 57.1 45.2 55.1 44.9 53.1 44.5 51.2 44.0 49.3 43.6 47.3 43.1 45.4 navy
pline 36.9 103.8 36.4 101.9 36.0 99.9 35.5 98 35.1 96.1 34.8 94.1 34.4 92.2 34.1 90.2 33.9 88.3 33.6 86.3 33.4 84.4 33.3 82.4 33.2 80.4 33.1 78.5 33.0 76.6 33.0 74.6 33.0 72.6 33.1 70.7 33.2 68.8 33.3 66.8 33.4 64.8 33.6 62.9 33.9 60.9 34.1 59 34.4 57.1 34.8 55.1 35.1 53.1 35.5 51.2 36.0 49.3 36.4 47.3 36.9 45.4 navy
pline 148.4 114 149.5 113.5 150.6 113.2 151.8 113.1 153.0 113.2 154.2 113.5 155.3 114 156.3 114.7 157.2 115.5 157.9 116.5 158.4 117.6 158.7 118.7 158.8 119.9 158.8 121.1 158.5 122.3 158.0 123.4 157.3 124.4 156.5 125.3 155.5 126 154.4 126.6 153.3 126.9 152.1 127.1 150.9 127 149.7 126.7 148.6 126.3 147.6 125.6 146.7 124.8 145.9 123.8 145.4 122.8 145.0 121.6 144.9 120.4 navy
text 90 117 "e_{1}" center size=7
text 148 72 "e_{2}" left size=7
text 90 27 "e_{3}" center size=7
text 23 72 "e_{4}" right size=7
text 57 72 "e_{5}" left size=7
text 163 121 "e_{6}" left size=7
text 99 81 "e_{7}" left size=7
text 110 7 "(a) e_{4}, e_{5} parallel; e_{6} a self-loop; v_{5} isolated" center bold size=7.2
line 267 105.6 312.4 105.6 navy
line 320 98.6 320 53.2 navy
line 313 45.6 267.6 45.6 navy
line 260 52.6 260 98 navy
circle 260 105.6 7 thin fill=cream
text 260 102.8 "1" center bold size=6.8
circle 320 105.6 7 thin fill=cream
text 320 102.8 "2" center bold size=6.8
circle 320 45.6 7 thin fill=cream
text 320 42.8 "3" center bold size=6.8
circle 260 45.6 7 thin fill=cream
text 260 42.8 "4" center bold size=6.8
line 379.9 100.7 429.6 51 navy
line 435 52.6 435 98 navy
line 430.1 100.7 380.4 51 navy
line 375 52.6 375 98 navy
circle 375 105.6 7 thin fill=cream
text 375 102.8 "1" center bold size=6.8
circle 435 45.6 7 thin fill=cream
text 435 42.8 "2" center bold size=6.8
circle 435 105.6 7 thin fill=cream
text 435 102.8 "3" center bold size=6.8
circle 375 45.6 7 thin fill=cream
text 375 42.8 "4" center bold size=6.8
text 347 73 "=" center bold size=12
text 347 7 "(b) one graph in two drawings" center bold size=7.2
:::

## 1.1.1 The Königsberg bridges

The subject began in **1736**, when **Leonhard Euler** solved the puzzle of the seven bridges of Königsberg. The river makes four land areas, joined by seven bridges. **Can a person start at any land area, cross each bridge exactly once and come back?**

Euler drew a vertex for each land area and an edge for each bridge. Each visit to a land area uses two bridges, one to enter and one to leave. So every vertex would need an **even** number of edges. Here all four vertices have an odd number (3, 3, 3, 5). So the walk is **impossible**.

:::fig The seven bridges of Königsberg and the graph of Euler
type: draw
size: 460 134.6
poly 10 39.6 214 39.6 214 109.6 10 109.6 thin fill=blue
poly 37 59.6 115 59.6 115 89.6 37 89.6 thin fill=cream
text 76 71.4 "A" center bold size=9
poly 156 59.6 214 59.6 214 89.6 156 89.6 thin fill=cream
text 188 72 "D" center bold size=9
text 112 117 "C (north bank)" center bold size=7.6
text 112 27 "B (south bank)" center bold size=7.6
poly 54 87.6 62 87.6 62 111.6 54 111.6 thin fill=grey
poly 90 87.6 98 87.6 98 111.6 90 111.6 thin fill=grey
poly 54 37.6 62 37.6 62 61.6 54 61.6 thin fill=grey
poly 90 37.6 98 37.6 98 61.6 90 61.6 thin fill=grey
poly 113 70.6 158 70.6 158 78.6 113 78.6 thin fill=grey
poly 184 87.6 192 87.6 192 111.6 184 111.6 thin fill=grey
poly 184 37.6 192 37.6 192 61.6 184 61.6 thin fill=grey
text 112 7 "(a) four land areas, seven bridges" center bold size=7.2
pline 295.2 82.3 296.3 83.7 297.4 85.2 298.6 86.6 299.7 88 300.9 89.3 302.1 90.7 303.3 92 304.5 93.3 305.8 94.6 307.1 95.8 308.4 97.1 309.7 98.3 311.0 99.4 312.3 100.6 313.7 101.7 315.1 102.9 316.5 103.9 317.9 105 319.4 106.1 320.8 107.1 322.3 108.1 323.8 109 325.3 110 326.8 110.9 328.4 111.8 330.0 112.7 331.6 113.6 333.2 114.4 334.8 115.2 336.5 116 navy
pline 298.5 78.2 300.2 79 301.8 79.8 303.4 80.6 305.0 81.5 306.6 82.4 308.2 83.3 309.7 84.2 311.2 85.2 312.7 86.1 314.2 87.1 315.6 88.1 317.1 89.2 318.5 90.3 319.9 91.3 321.3 92.5 322.7 93.6 324.0 94.8 325.3 95.9 326.6 97.1 327.9 98.4 329.2 99.6 330.5 100.9 331.7 102.2 332.9 103.5 334.1 104.9 335.3 106.2 336.4 107.6 337.6 109 338.7 110.5 339.8 111.9 navy
pline 298.5 71 300.2 70.2 301.8 69.4 303.4 68.6 305.0 67.7 306.6 66.8 308.2 65.9 309.7 65 311.2 64 312.7 63.1 314.2 62.1 315.6 61.1 317.1 60 318.5 58.9 319.9 57.9 321.3 56.7 322.7 55.6 324.0 54.4 325.3 53.3 326.6 52.1 327.9 50.8 329.2 49.6 330.5 48.3 331.7 47 332.9 45.7 334.1 44.3 335.3 43 336.4 41.6 337.6 40.2 338.7 38.7 339.8 37.3 navy
pline 295.2 66.9 296.3 65.5 297.4 64 298.6 62.6 299.7 61.2 300.9 59.9 302.1 58.5 303.3 57.2 304.5 55.9 305.8 54.6 307.1 53.4 308.4 52.1 309.7 50.9 311.0 49.8 312.3 48.6 313.7 47.5 315.1 46.3 316.5 45.3 317.9 44.2 319.4 43.1 320.8 42.1 322.3 41.1 323.8 40.2 325.3 39.2 326.8 38.3 328.4 37.4 330.0 36.5 331.6 35.6 333.2 34.8 334.8 34 336.5 33.2 navy
line 299 74.6 402.4 74.6 navy
line 352.5 114.6 404 80 navy
line 352.5 34.6 404 69.2 navy
circle 345 119.6 9 thin fill=blue
text 345 116.8 "C" center bold size=7.6
circle 290 74.6 9 thin fill=blue
text 290 71.8 "A" center bold size=7.6
circle 412 74.6 9 thin fill=blue
text 412 71.8 "D" center bold size=7.6
circle 345 29.6 9 thin fill=blue
text 345 26.8 "B" center bold size=7.6
text 360 119 "degree 3" left size=7
text 360 25 "degree 3" left size=7
text 274 72 "5" right bold size=7.4
text 426 72 "3" left bold size=7.4
text 345 7 "(b) the graph: all degrees are odd" center bold size=7.2
:::

## 1.1.2 Applications of graphs

| Problem | Vertices | Edges |
|---|---|---|
| **Utilities problem:** three houses, each joined to water, gas and electricity without crossings | Houses and utilities | Pipes and cables |
| **Electrical networks** | Junctions | Elements (resistors, sources) |
| **Seating problem:** people at a round table with new neighbours each day | People | Possible neighbours |
| **Computer networks** | Computers, routers | Links |
| **Maps and navigation** | Crossings | Roads with lengths |
| **Social networks** | People | Friendships |
| **World Wide Web** | Pages | Links (directed) |
| **Timetables and register allocation** | Exams, variables | Conflicts (graph colouring) |
| **Chemistry** | Atoms | Bonds |

:::note Example 1 (The seating problem)
**Question.** Nine members of a club meet each day for lunch at a round table. They want to sit so that every member has different neighbours at each lunch. For how many days can this continue?

**Solution.** Draw a vertex for each member and an edge for each possible pair of neighbours. This is the complete graph with 9 vertices, and it has 9 × 8/2 = 36 edges. One seating is a closed path through all 9 vertices, and it uses 9 edges. Different days must use different edges. So there are at most 36/9 = **4 days**. For an odd number n ≥ 3 of people, exactly **(n − 1)/2** such arrangements exist, so 4 days are really possible.
:::

## 1.1.3 Finite and infinite graphs

A graph with a finite number of vertices **and** a finite number of edges is a **finite graph**; otherwise it is an **infinite graph**. An endless square grid of streets is an infinite graph. In this subject "graph" means a finite graph.

# 1.2 Incidence and Degree

If the vertex v_{i} is an end vertex of the edge e_{j}, then v_{i} and e_{j} are **incident** with each other. Two vertices that are joined by an edge are **adjacent**. Two edges that are not parallel are **adjacent** if they have a common vertex.

The **degree** d(v) of a vertex v is the number of edges that are incident with v, where a **self-loop is counted twice**.

- **Isolated vertex:** degree 0.
- **Pendant vertex** (end vertex): degree 1.
- **Null graph:** a graph without edges. All its vertices are isolated. A graph must have at least one vertex.
- Two adjacent edges whose common vertex has the degree 2 are **in series**.
- **Regular graph:** all vertices have the same degree r (r-regular graph). A 3-regular graph is called **cubic**.
- **Degree sequence:** the degrees of all the vertices, written in order.

:::fig The degree of a vertex (a self-loop counts twice) and regular graphs
type: draw
size: 460 129
line 48 105.6 103.4 105.6 navy
line 112 97.6 112 48.2 navy
line 104 39.6 48.6 39.6 navy
line 40 47.6 40 97 navy
line 120 105.6 171.4 105.6 navy
line 45.9 100.2 105.7 45.4 navy
circle 40 105.6 8 thin fill=blue
text 40 102.8 "a" center bold size=7.4
circle 112 105.6 8 thin fill=blue
text 112 102.8 "b" center bold size=7.4
circle 112 39.6 8 thin fill=blue
text 112 36.8 "c" center bold size=7.4
circle 40 39.6 8 thin fill=blue
text 40 36.8 "d" center bold size=7.4
circle 180 105.6 8 thin fill=cream
text 180 102.8 "e" center bold size=7.4
circle 180 39.6 8 thin fill=pink
text 180 36.8 "f" center bold size=7.4
pline 32.6 40.7 31.6 41.4 30.5 41.9 29.3 42.1 28.1 42.2 26.9 42.1 25.7 41.7 24.7 41.2 23.7 40.5 22.8 39.6 22.2 38.6 21.7 37.5 21.4 36.3 21.3 35.1 21.4 33.9 21.7 32.8 22.3 31.7 23.0 30.7 23.8 29.8 24.8 29.1 25.9 28.6 27.1 28.3 28.3 28.2 29.5 28.3 30.6 28.6 31.7 29.1 32.7 29.8 33.6 30.7 34.3 31.6 34.8 32.7 35.2 33.9 navy
text 28 111 "3" right bold size=7
text 112 117 "3" center bold size=7
text 124 31 "3" left bold size=7
text 50 25 "4" left bold size=7
text 192 103 "1 (pendant)" left size=7
text 192 37 "0 (isolated)" left size=7
text 125 7 "(a) sum of the degrees 14 = 2 × 7 edges" center bold size=7.2
line 306.1 101.1 321.1 92.4 navy
line 327.7 81.6 327.7 64.2 navy
line 321.7 53.1 306.6 44.4 navy
line 293.9 44.1 278.9 52.8 navy
line 272.3 63.6 272.3 81 navy
line 278.3 92.1 293.4 100.8 navy
circle 300 104.6 7 thin fill=green
text 300 101.8 "1" center bold size=6.8
circle 327.7 88.6 7 thin fill=green
text 327.7 85.8 "2" center bold size=6.8
circle 327.7 56.6 7 thin fill=green
text 327.7 53.8 "3" center bold size=6.8
circle 300 40.6 7 thin fill=green
text 300 37.8 "4" center bold size=6.8
circle 272.3 56.6 7 thin fill=green
text 272.3 53.8 "5" center bold size=6.8
circle 272.3 88.6 7 thin fill=green
text 272.3 85.8 "6" center bold size=6.8
text 300 7 "(b) 2-regular" center bold size=7.2
line 411.1 101.1 426.1 92.4 navy
line 432.7 81.6 432.7 64.2 navy
line 426.7 53.1 411.6 44.4 navy
line 398.9 44.1 383.9 52.8 navy
line 377.3 63.6 377.3 81 navy
line 383.3 92.1 398.4 100.8 navy
line 405 97.6 405 48.2 navy
line 426.7 85.1 383.9 60.4 navy
line 426.7 60.1 383.9 84.8 navy
circle 405 104.6 7 thin fill=green
text 405 101.8 "1" center bold size=6.8
circle 432.7 88.6 7 thin fill=green
text 432.7 85.8 "2" center bold size=6.8
circle 432.7 56.6 7 thin fill=green
text 432.7 53.8 "3" center bold size=6.8
circle 405 40.6 7 thin fill=green
text 405 37.8 "4" center bold size=6.8
circle 377.3 56.6 7 thin fill=green
text 377.3 53.8 "5" center bold size=6.8
circle 377.3 88.6 7 thin fill=green
text 377.3 85.8 "6" center bold size=6.8
text 405 7 "(c) 3-regular (cubic)" center bold size=7.2
:::

## 1.2.1 The handshaking theorem

**Theorem 1.** The sum of the degrees of all the vertices is twice the number of edges:

**Σ d(v_{i}) = 2e**

**Proof.** Every edge has two ends, and each end adds 1 to the degree of a vertex (a self-loop adds 2 to one vertex). So each edge adds 2 to the sum.

**Theorem 2.** The number of vertices of **odd degree** in a graph is always **even**.

**Proof.** Divide the sum into two parts: Σ d(v) over the vertices of even degree + Σ d(v) over the vertices of odd degree = 2e. The right side and the first part are even. So the second part is even. It is a sum of odd numbers, and such a sum is even only if the number of terms is even.

**Theorem 3.** A simple graph with n vertices has at most **n(n − 1)/2** edges, and each degree is at most n − 1.

**Proof.** There are no self-loops and no parallel edges, so a vertex can be joined at most once with each of the n − 1 other vertices: d(v) ≤ n − 1. So 2e = Σ d(v) ≤ n(n − 1), and e ≤ n(n − 1)/2.

**Theorem 4.** A simple graph with n ≥ 2 vertices has at least two vertices of the same degree.

**Proof.** The possible degrees are 0, 1, …, n − 1. A vertex of degree 0 (joined to nobody) and a vertex of degree n − 1 (joined to everybody) cannot both be present. So at most n − 1 different values are left for n vertices, and by the pigeonhole principle two vertices have the same degree.

:::note Example 2 (Number of vertices and edges)
**Question.** (a) A graph has 15 edges, 3 vertices of degree 4, and all the others have the degree 3. Find the number of vertices. (b) Can a simple graph have 7 vertices, each of degree 3? (c) How many edges has an r-regular graph with n vertices?

**Solution.**

(a) 3 × 4 + 3(n − 3) = 2 × 15 = 30. 3(n − 3) = 18, so n − 3 = 6 and **n = 9**.

(b) The sum would be 7 × 3 = 21, which is odd. **Not possible.** (There would be 7 vertices of odd degree.)

(c) The sum of the degrees is nr = 2e, so **e = nr/2**.
:::

:::note Example 3 (Is there such a graph?)
**Question.** Is there a simple graph with the degrees (a) 2, 2, 3, 4, 5, 5; (b) 3, 3, 3, 3; (c) 1, 1, 3, 3; (d) 2, 3, 3, 4, 4, 5?

**Solution.**

(a) The sum is 21, odd. **No.**

(b) The sum is 12, so e = 6. The complete graph with 4 vertices has these degrees. **Yes.**

(c) n = 4, so a vertex of degree 3 is joined to all the others. Two such vertices give every other vertex at least the degree 2. But two vertices have the degree 1. **No.**

(d) The sum is 21, odd. **No.**
:::

# 1.3 Special Graphs

| Graph | Meaning | Vertices | Edges |
|---|---|---|---|
| **Complete graph K_{n}** | Simple graph with an edge between each pair of vertices | n | n(n − 1)/2 |
| **Cycle C_{n}** (n ≥ 3) | The vertices form one closed ring | n | n |
| **Path P_{n}** | The vertices form one line | n | n − 1 |
| **Wheel W_{n}** | The ring C_{n} and one centre that is joined to all | n + 1 | 2n |
| **Hypercube Q_{n}** | Vertices are the n-bit strings; an edge if they differ in one bit | 2^{n} | n 2^{n−1} |
| **Complete bipartite graph K_{m,n}** | Each of m vertices is joined to each of n vertices | m + n | mn |

:::fig Special graphs: complete graph, cycle, wheel, cube and complete bipartite graph
type: draw
size: 460 115
line 51.7 97.5 70.3 84 navy
line 48.2 94.9 62.5 50.9 navy
line 43.8 94.9 29.5 50.9 navy
line 40.3 97.5 21.7 84 navy
line 74.3 72.8 67.2 50.9 navy
line 70.8 75.4 33.3 48.2 navy
line 69.4 79.5 23.2 79.5 navy
line 57.8 43.7 34.8 43.7 navy
line 59.1 47.8 21.7 75 navy
line 25 50.4 17.9 72.3 navy
circle 46 101.6 7 thin fill=blue
text 46 98.8 "1" center bold size=6.8
circle 76.4 79.5 7 thin fill=blue
text 76.4 76.7 "2" center bold size=6.8
circle 64.8 43.7 7 thin fill=blue
text 64.8 40.9 "3" center bold size=6.8
circle 27.2 43.7 7 thin fill=blue
text 27.2 40.9 "4" center bold size=6.8
circle 15.6 79.5 7 thin fill=blue
text 15.6 76.7 "5" center bold size=6.8
text 46 7 "K_{5}: 10 edges" center bold size=7.2
line 142.1 98.1 157.1 89.4 navy
line 163.7 78.6 163.7 61.2 navy
line 157.7 50.1 142.6 41.4 navy
line 129.9 41.1 114.9 49.8 navy
line 108.3 60.6 108.3 78 navy
line 114.3 89.1 129.4 97.8 navy
circle 136 101.6 7 thin fill=green
text 136 98.8 "1" center bold size=6.8
circle 163.7 85.6 7 thin fill=green
text 163.7 82.8 "2" center bold size=6.8
circle 163.7 53.6 7 thin fill=green
text 163.7 50.8 "3" center bold size=6.8
circle 136 37.6 7 thin fill=green
text 136 34.8 "4" center bold size=6.8
circle 108.3 53.6 7 thin fill=green
text 108.3 50.8 "5" center bold size=6.8
circle 108.3 85.6 7 thin fill=green
text 108.3 82.8 "6" center bold size=6.8
text 136 7 "C_{6}: 6 edges" center bold size=7.2
line 231.7 97.5 250.3 84 navy
line 254.3 72.8 247.2 50.9 navy
line 237.8 43.7 214.8 43.7 navy
line 205 50.4 197.9 72.3 navy
line 201.2 83.6 219.9 97.1 navy
line 226 94.6 226 77.2 navy
line 249.8 77.3 233.2 71.9 navy
line 240.7 49.4 230.5 63.5 navy
line 211.3 49.4 221.5 63.5 navy
line 202.2 77.3 218.8 71.9 navy
circle 226 101.6 7 thin fill=cream
text 226 98.8 "1" center bold size=6.8
circle 256.4 79.5 7 thin fill=cream
text 256.4 76.7 "2" center bold size=6.8
circle 244.8 43.7 7 thin fill=cream
text 244.8 40.9 "3" center bold size=6.8
circle 207.2 43.7 7 thin fill=cream
text 207.2 40.9 "4" center bold size=6.8
circle 195.6 79.5 7 thin fill=cream
text 195.6 76.7 "5" center bold size=6.8
circle 226 69.6 7 thin fill=cream
text 226 66.8 "6" center bold size=6.8
text 226 7 "W_{5}: 10 edges" center bold size=7.2
line 291.4 43.6 320 43.6 navy
line 288 47 288 75.6 navy
line 290.3 46.1 301.3 58.6 navy
line 324 47 324 75.6 navy
line 326.3 46.1 337.3 58.6 navy
line 291.4 79.6 320 79.6 navy
line 290.3 82.1 301.3 94.6 navy
line 326.3 82.1 337.3 94.6 navy
line 307.4 61.6 336 61.6 navy
line 304 65 304 93.6 navy
line 340 65 340 93.6 navy
line 307.4 97.6 336 97.6 navy
circle 288 43.6 3.4 thin fill=pink
text 288 40.8 "" center bold size=6.8
circle 324 43.6 3.4 thin fill=pink
text 324 40.8 "" center bold size=6.8
circle 288 79.6 3.4 thin fill=pink
text 288 76.8 "" center bold size=6.8
circle 324 79.6 3.4 thin fill=pink
text 324 76.8 "" center bold size=6.8
circle 304 61.6 3.4 thin fill=pink
text 304 58.8 "" center bold size=6.8
circle 340 61.6 3.4 thin fill=pink
text 340 58.8 "" center bold size=6.8
circle 304 97.6 3.4 thin fill=pink
text 304 94.8 "" center bold size=6.8
circle 340 97.6 3.4 thin fill=pink
text 340 94.8 "" center bold size=6.8
text 284 33 "000" center size=6
text 348 103 "111" center size=6
text 314 7 "Q_{3}: 12 edges" center bold size=7.2
line 395 95.6 426.4 95.6 navy
line 394.1 92.2 427.4 73.3 navy
line 392.6 90.4 429 49.3 navy
line 394.1 73 427.4 91.9 navy
line 395 69.6 426.4 69.6 navy
line 394.1 66.2 427.4 47.3 navy
line 392.6 48.8 429 89.9 navy
line 394.1 47 427.4 65.9 navy
line 395 43.6 426.4 43.6 navy
circle 388 95.6 7 thin fill=blue
text 388 92.8 "1" center bold size=6.8
circle 388 69.6 7 thin fill=blue
text 388 66.8 "2" center bold size=6.8
circle 388 43.6 7 thin fill=blue
text 388 40.8 "3" center bold size=6.8
circle 434 95.6 7 thin fill=green
text 434 92.8 "4" center bold size=6.8
circle 434 69.6 7 thin fill=green
text 434 66.8 "5" center bold size=6.8
circle 434 43.6 7 thin fill=green
text 434 40.8 "6" center bold size=6.8
text 411 7 "K_{3,3}: 9 edges" center bold size=7.2
:::

## 1.3.1 Bipartite graphs

A graph G is **bipartite** if V can be divided into two disjoint nonempty sets **V_{1} and V_{2}** so that **every edge joins a vertex of V_{1} with a vertex of V_{2}**. If each vertex of V_{1} is joined to each vertex of V_{2} (by one edge), it is the **complete bipartite graph K_{m,n}**.

**Theorem.** A graph is bipartite if and only if it has **no circuit of odd length**.

**Proof.** (⇒) A circuit goes from V_{1} to V_{2} and back again and again. To come back to the start it needs an even number of edges. (⇐) Let G be connected without odd circuits. Choose a vertex v. Put the vertices at an even distance from v into V_{1} and those at an odd distance into V_{2}. If two vertices of the same set were joined, this edge and the two shortest paths to v would contain an odd circuit. This is not possible. So every edge joins V_{1} with V_{2}. If G is not connected, do this in each component.

**Test by colouring:** colour a vertex red, its neighbours blue, their neighbours red and so on. If two neighbours never get the same colour, the graph is bipartite.

:::note Example 4 (Bipartite or not?)
**Question.** (a) Which of C_{5}, C_{6}, K_{4}, Q_{3} are bipartite? (b) Show that a simple bipartite graph with n vertices has at most n²/4 edges. (c) K_{r,s} has 72 edges and 17 vertices. Find r and s.

**Solution.**

(a) C_{5} is an odd circuit: **no**. C_{6}: colours alternate: **yes**. K_{4} contains a triangle: **no**. Q_{3}: put the strings with an even number of 1s in V_{1} and the others in V_{2}. An edge changes one bit, so it always joins V_{1} with V_{2}: **yes**.

(b) With p and n − p vertices in the two sets, e ≤ p(n − p) = n²/4 − (n/2 − p)² ≤ **n²/4**.

(c) r + s = 17, rs = 72: **r = 9, s = 8**.
:::

# 1.4 Isomorphism

Two graphs G and G′ are **isomorphic** (G ≅ G′) if there is a **one-to-one correspondence** between their vertices and between their edges such that the **incidence is preserved**: if e joins u and v in G, the edge e′ joins u′ and v′ in G′. Isomorphic graphs are the same graph with other names or another drawing.

**Isomorphic graphs must have:**

1. the same number of vertices,
2. the same number of edges,
3. the same number of vertices of each degree (the same degree sequence),
4. the same number of circuits of each length, and the same neighbourhood relations.

These conditions are **necessary but not sufficient**. To prove an isomorphism, write the correspondence of the vertices and check every edge. To disprove it, find one property that is different.

:::fig Isomorphic graphs, and two graphs with the same degrees that are not isomorphic
type: draw
size: 460 142.3
line 30 113.1 30 80.7 navy
line 36 115.6 73.6 78 navy
line 37.6 117.8 121.9 75.7 navy
line 74 115.6 36.4 78 navy
line 80 113.1 80 80.7 navy
line 86 115.6 123.6 78 navy
line 122.4 117.8 38.1 75.7 navy
line 124 115.6 86.4 78 navy
line 130 113.1 130 80.7 navy
circle 30 121.6 8.5 thin fill=blue
text 30 118.8 "u_{1}" center bold size=6.8
circle 80 121.6 8.5 thin fill=blue
text 80 118.8 "u_{2}" center bold size=6.8
circle 130 121.6 8.5 thin fill=blue
text 130 118.8 "u_{3}" center bold size=6.8
circle 30 71.6 8.5 thin fill=green
text 30 68.8 "u_{4}" center bold size=6.8
circle 80 71.6 8.5 thin fill=green
text 80 68.8 "u_{5}" center bold size=6.8
circle 130 71.6 8.5 thin fill=green
text 130 68.8 "u_{6}" center bold size=6.8
line 206.5 127.8 224.9 127.8 navy
line 238.2 120.4 247.4 104.5 navy
line 247.8 89.2 238.6 73.3 navy
line 225.5 65.4 207.1 65.4 navy
line 193.8 72.8 184.6 88.7 navy
line 184.2 104 193.4 119.9 navy
line 202.2 120.4 229.4 73.3 navy
line 229.8 120.4 202.6 73.3 navy
line 243.5 96.6 189.1 96.6 navy
circle 198 127.8 8.5 thin fill=blue
text 198 125 "v_{1}" center bold size=6.8
circle 234 127.8 8.5 thin fill=green
text 234 125 "v_{2}" center bold size=6.8
circle 252 96.6 8.5 thin fill=blue
text 252 93.8 "v_{3}" center bold size=6.8
circle 234 65.4 8.5 thin fill=green
text 234 62.6 "v_{4}" center bold size=6.8
circle 198 65.4 8.5 thin fill=blue
text 198 62.6 "v_{5}" center bold size=6.8
circle 180 96.6 8.5 thin fill=green
text 180 93.8 "v_{6}" center bold size=6.8
text 150 45 "(a) isomorphic: both are K_{3,3}" center bold size=7.2
line 323.3 101.9 303.2 114.9 navy
line 323.3 93.3 303.2 80.3 navy
line 338 97.6 355.4 97.6 navy
line 372 97.6 389.4 97.6 navy
line 406 97.6 423.4 97.6 navy
circle 330 97.6 8 thin fill=pink
text 330 94.8 "x" center bold size=6.8
circle 296 119.6 8 thin fill=cream
text 296 116.8 "1" center bold size=6.8
circle 296 75.6 8 thin fill=cream
text 296 72.8 "2" center bold size=6.8
circle 364 97.6 8 thin fill=white
text 364 94.8 "3" center bold size=6.8
circle 398 97.6 8 thin fill=white
text 398 94.8 "4" center bold size=6.8
circle 432 97.6 8 thin fill=white
text 432 94.8 "5" center bold size=6.8
line 364 41.6 364 49 navy
line 356 33.6 338.6 33.6 navy
line 322 33.6 304.6 33.6 navy
line 372 33.6 389.4 33.6 navy
line 406 33.6 423.4 33.6 navy
circle 364 33.6 8 thin fill=pink
text 364 30.8 "y" center bold size=6.8
circle 364 57.6 8 thin fill=cream
text 364 54.8 "1" center bold size=6.8
circle 330 33.6 8 thin fill=white
text 330 30.8 "2" center bold size=6.8
circle 296 33.6 8 thin fill=white
text 296 30.8 "3" center bold size=6.8
circle 398 33.6 8 thin fill=white
text 398 30.8 "4" center bold size=6.8
circle 432 33.6 8 thin fill=white
text 432 30.8 "5" center bold size=6.8
text 364 7 "(b) not isomorphic: pendant neighbours 2 and 1" center bold size=7.2
:::

:::note Example 5 (Show that two graphs are isomorphic)
**Question.** Show that the two graphs in part (a) of the figure are isomorphic.

**Solution.** Both have 6 vertices and 9 edges, and every vertex has the degree 3. In the first graph the edges join {u_{1}, u_{2}, u_{3}} with {u_{4}, u_{5}, u_{6}}. In the second graph the neighbours of v_{1} are v_{2}, v_{4}, v_{6}, so the sets are {v_{1}, v_{3}, v_{5}} and {v_{2}, v_{4}, v_{6}}.

Correspondence: **u_{1} ↔ v_{1}, u_{2} ↔ v_{3}, u_{3} ↔ v_{5}, u_{4} ↔ v_{2}, u_{5} ↔ v_{4}, u_{6} ↔ v_{6}**.

In the first graph each of u_{1}, u_{2}, u_{3} is joined to each of u_{4}, u_{5}, u_{6}. In the second graph v_{1}, v_{3}, v_{5} are each joined to v_{2}, v_{4}, v_{6} (ring edges and diagonals). All 9 edges correspond. So the graphs are **isomorphic**: both are K_{3,3}.
:::

:::note Example 6 (Show that two graphs are not isomorphic)
**Question.** The two graphs in part (b) of the figure have the same degree sequence. Show that they are not isomorphic.

**Solution.** Both have 6 vertices, 5 edges and the degrees 3, 2, 2, 1, 1, 1. In each graph there is exactly one vertex of degree 3: x in the first, y in the second. An isomorphism must send x to y.

x has **two** pendant neighbours. y has only **one** pendant neighbour. So the incidence cannot be preserved, and the graphs are **not isomorphic**.
:::

# 1.5 Subgraphs

A graph g is a **subgraph** of G (g ⊂ G) if all the vertices and all the edges of g are in G, and each edge of g has the same end vertices as in G.

- Every graph is a subgraph of itself. A subgraph of a subgraph of G is a subgraph of G.
- A single vertex is a subgraph. A single edge with its end vertices is a subgraph.
- **Spanning subgraph:** it contains **all the vertices** of G.
- **Induced subgraph:** some vertices of G, with **all** the edges of G between them.
- **Edge-disjoint subgraphs** have no edge in common. **Vertex-disjoint subgraphs** have no vertex in common (and so no edge).

:::note Example 7 (Counting subgraphs)
**Question.** (a) How many spanning subgraphs has a graph with e edges? (b) How many subgraphs of K_{4} are triangles? (c) How many different simple graphs are there with the vertices 1, 2, 3, 4 (labelled)?

**Solution.** (a) Each edge is taken or left: **2^{e}**. (b) Choose 3 of the 4 vertices: C(4, 3) = **4**. (c) They are the spanning subgraphs of K_{4}: 2^{6} = **64**.
:::

# 1.6 Walks, Paths and Circuits

A **walk** is a finite alternating sequence of vertices and edges, beginning and ending with vertices, in which each edge is incident with the vertex before it and the vertex after it, and **no edge appears more than once**. A vertex may appear more than once. The first and the last vertex are the **terminal vertices**.

| Term | Edge repeated? | Vertex repeated? | Terminal vertices |
|---|---|---|---|
| **Open walk** | No | Allowed | Different |
| **Closed walk** | No | Allowed | The same |
| **Path** | No | No | Different |
| **Circuit** (cycle) | No | No, only start = end | The same |

- The **length** of a path or a circuit is the number of its edges.
- A self-loop is a circuit of length 1. Two parallel edges form a circuit of length 2.
- In a path, the terminal vertices have the degree 1 and the others the degree 2. In a circuit every vertex has the degree 2.
- Some books allow a repeated edge in a walk and call a walk without a repeated edge a **trail**. Use the definition of your textbook.

:::fig Walks, paths and circuits in a graph with the edges 1 to 8
type: draw
size: 460 119
line 49 60 140.4 60 navy
line 143 65.6 102.5 98 navy
line 95 95 95 25.6 navy
line 102 21.6 142.5 54 navy
line 47 54.4 87.5 22 navy
line 158.2 63.7 231.2 96.1 navy
line 240 91 240 29.6 navy
line 231.8 23.7 158.8 56.1 navy
circle 40 60 9 thin fill=blue
text 40 57.2 "a" center bold size=7.8
circle 150 60 9 thin fill=blue
text 150 57.2 "b" center bold size=7.8
circle 95 104 9 thin fill=blue
text 95 101.2 "c" center bold size=7.8
circle 95 16 9 thin fill=blue
text 95 13.2 "d" center bold size=7.8
circle 240 100 9 thin fill=blue
text 240 97.2 "e" center bold size=7.8
circle 240 20 9 thin fill=blue
text 240 17.2 "f" center bold size=7.8
text 82 63.4 "1" center bold size=7.4
text 128 85.4 "2" center bold size=7.4
text 89 79.4 "3" center bold size=7.4
text 128 29.4 "4" center bold size=7.4
text 62 29.4 "5" center bold size=7.4
text 192 85.4 "6" center bold size=7.4
text 247 57.4 "7" center bold size=7.4
text 192 29.4 "8" center bold size=7.4
text 290 93.4 "path:" left bold size=7.4
text 346 93.4 "a 1 b 2 c 3 d" left size=7.4
text 290 71.4 "circuit:" left bold size=7.4
text 346 71.4 "b 2 c 3 d 4 b" left size=7.4
text 290 49.4 "open walk:" left bold size=7.4
text 346 49.4 "a 1 b 2 c 3 d 4 b 6 e" left size=7.4
text 290 27.4 "closed walk:" left bold size=7.4
text 346 27.4 "b 2 c 3 d 4 b 6 e 7 f 8 b" left size=7.4
:::

:::note Example 8 (Name the sequences)
**Question.** In the graph of the figure, what are these sequences: (a) a 1 b 2 c 3 d 4 b 6 e, (b) a 1 b 2 c 3 d, (c) b 2 c 3 d 4 b, (d) a 1 b 6 e 7 f 8 b, (e) b 2 c 3 d 4 b 6 e 7 f 8 b?

**Solution.**

(a) No edge is repeated but the vertex b occurs twice, and the ends are different: an **open walk**, not a path.

(b) No vertex is repeated: a **path** of length 3.

(c) Closed, only b is repeated as start and end: a **circuit** of length 3.

(d) b is repeated and the ends are different: an **open walk**.

(e) It starts and ends at b and also passes b in the middle: a **closed walk**, but not a circuit.
:::

# 1.7 Connected Graphs and Components

A graph is **connected** if there is **at least one path between every pair** of vertices. Otherwise it is **disconnected**. A disconnected graph consists of two or more connected subgraphs, its **components**. A null graph with more than one vertex is disconnected.

:::fig A disconnected graph with its components, and a connected graph
type: draw
size: 460 107.6
poly 14 25.6 96 25.6 96 101.6 14 101.6 dash
poly 108 25.6 142 25.6 142 101.6 108 101.6 dash
poly 154 47.6 182 47.6 182 79.6 154 79.6 dash
line 37 85.6 72.4 85.6 navy
line 76.5 79.5 58.8 48.2 navy
line 51.5 47.7 33.8 79 navy
line 125 78.6 125 49.2 navy
circle 30 85.6 7 thin fill=blue
text 30 82.8 "1" center bold size=6.8
circle 80 85.6 7 thin fill=blue
text 80 82.8 "2" center bold size=6.8
circle 55 41.6 7 thin fill=blue
text 55 38.8 "3" center bold size=6.8
circle 125 85.6 7 thin fill=green
text 125 82.8 "4" center bold size=6.8
circle 125 41.6 7 thin fill=green
text 125 38.8 "5" center bold size=6.8
circle 168 63.6 7 thin fill=cream
text 168 60.8 "6" center bold size=6.8
text 98 7 "(a) disconnected: three components" center bold size=7.2
line 247 85.6 282.4 85.6 navy
line 286.5 79.5 268.8 48.2 navy
line 261.5 47.7 243.8 79 navy
line 350 78.6 350 49.2 navy
line 297 85.6 342.4 85.6 thick
line 356.6 83.2 402.9 66.2 thick
circle 240 85.6 7 thin fill=blue
text 240 82.8 "1" center bold size=6.8
circle 290 85.6 7 thin fill=blue
text 290 82.8 "2" center bold size=6.8
circle 265 41.6 7 thin fill=blue
text 265 38.8 "3" center bold size=6.8
circle 350 85.6 7 thin fill=green
text 350 82.8 "4" center bold size=6.8
circle 350 41.6 7 thin fill=green
text 350 38.8 "5" center bold size=6.8
circle 410 63.6 7 thin fill=cream
text 410 60.8 "6" center bold size=6.8
text 325 7 "(b) two more edges make it connected" center bold size=7.2
:::

**Theorem 1.** A graph G is disconnected if and only if V can be divided into two nonempty disjoint sets V_{1} and V_{2} such that **no edge** has one end in V_{1} and the other in V_{2}.

**Proof.** If such a partition exists, there can be no path from a vertex of V_{1} to a vertex of V_{2}: one of its edges would have its ends in both sets. So G is disconnected. Conversely, let G be disconnected and a a vertex. Let V_{1} be the set of all the vertices that are joined to a by paths. As G is disconnected, V_{1} is not all of V. The remaining vertices form V_{2}. No vertex of V_{1} is joined to a vertex of V_{2}.

**Theorem 2.** If a graph has **exactly two vertices of odd degree**, there is a path between them.

**Proof.** Let v_{1} and v_{2} be these vertices. The component that contains v_{1} is itself a graph, so its number of odd vertices is even. So v_{2} must be in the same component. Hence there is a path between them.

**Theorem 3.** A **simple graph with n vertices and k components** has at most

**(n − k)(n − k + 1)/2 edges**

**Proof.** Let the components have n_{1}, n_{2}, …, n_{k} vertices, n_{1} + n_{2} + … + n_{k} = n, n_{i} ≥ 1. The component i has at most n_{i}(n_{i} − 1)/2 edges. So

e ≤ (1/2) Σ n_{i}(n_{i} − 1) = (1/2)(Σ n_{i}^{2}) − n/2

Now Σ (n_{i} − 1) = n − k. Square both sides: Σ (n_{i} − 1)^{2} + (nonnegative cross terms) = n² − 2nk + k². So Σ n_{i}^{2} − 2n + k ≤ n² − 2nk + k², that is Σ n_{i}^{2} ≤ n² − (k − 1)(2n − k). Then

e ≤ (1/2)[n² − (k − 1)(2n − k)] − n/2 = **(1/2)(n − k)(n − k + 1)**

**Result:** a simple graph with n vertices and **more than (n − 1)(n − 2)/2 edges is connected** (put k = 2).

:::note Example 9 (Edges and components)
**Question.** (a) Find the largest number of edges of a simple graph with 10 vertices and 3 components. (b) A simple graph has 8 vertices and 22 edges. Must it be connected? (c) Show that a connected graph with n vertices has at least n − 1 edges.

**Solution.**

(a) (10 − 3)(10 − 3 + 1)/2 = 7 × 8/2 = **28**.

(b) (n − 1)(n − 2)/2 = 7 × 6/2 = 21 < 22. **Yes**, it must be connected.

(c) Start with the n vertices without edges: n components. Each new edge can join two components to one, so it lowers the number of components by at most 1. To come from n components to 1 we need at least **n − 1** edges.
:::

:::note Example 10 (Minimum degree)
**Question.** Prove that a simple graph with n vertices in which every vertex has the degree at least (n − 1)/2 is connected.

**Solution.** Suppose that G is disconnected. Then the smallest component has at most n/2 vertices. A vertex in it can be joined only to the other vertices of its component, so its degree is at most n/2 − 1 < (n − 1)/2. This contradicts the condition. So G is **connected**.
:::

:::note Common mistakes in this module
- Counting a self-loop only once in the degree. It adds 2.
- Taking a crossing of two lines in the drawing as a vertex.
- Writing "the same degree sequence, so isomorphic". It is only a necessary condition.
- Saying that every walk is a path. A walk may repeat vertices, a path may not.
- Forgetting that the sum of the degrees is 2e and not e.
- Calling C_{n} bipartite for odd n.
- Confusing K_{n} (n vertices) with K_{m,n} (m + n vertices).
- Using the formula for the largest number of edges for graphs with parallel edges. It is only for simple graphs.
:::

# 1.8 Practice (with answers)

:::panel
1. How many edges has K_{8}? **Answer:** 28
2. How many edges has K_{4,7}? **Answer:** 28
3. A graph has the degrees 1, 2, 2, 3, 4. How many edges has it? **Answer:** 6
4. Can a graph have exactly three vertices of odd degree? **Answer:** No
5. How many vertices and edges has Q_{4}? **Answer:** 16 and 32
6. A 4-regular graph has 12 edges. How many vertices has it? **Answer:** 6
7. How many circuits of length 3 has K_{5}? **Answer:** C(5, 3) = 10
8. Find the largest number of edges of a simple disconnected graph with 6 vertices. **Answer:** 10
9. Is the wheel W_{4} bipartite? **Answer:** No, it contains triangles
10. How many edges must be removed from K_{5} to get C_{5}? **Answer:** 5
:::

# Quick Revision

:::panel
- Graph: vertices and edges. Simple: no self-loop, no parallel edges.
- Σ d(v) = 2e; the number of odd vertices is even.
- Simple graph: e ≤ n(n − 1)/2. Regular graph: e = nr/2.
- Isolated: degree 0. Pendant: degree 1. Null graph: no edges.
- K_{n}: n(n − 1)/2 edges; K_{m,n}: mn edges; Q_{n}: n 2^{n−1} edges.
- Bipartite ⇔ no odd circuit.
- Isomorphic: same incidence; write the correspondence or find a different property.
- Walk: no edge repeated. Path: no vertex repeated. Circuit: closed path.
- Connected: a path between each pair of vertices.
- k components: e ≤ (n − k)(n − k + 1)/2; more than (n − 1)(n − 2)/2 edges ⇒ connected.
:::

# 1.9 Important Exam Questions

:::panel
1. Define a graph, a simple graph, a multigraph, a null graph, an isolated vertex and a pendant vertex, with examples.
2. Explain the Königsberg bridge problem and how it is written as a graph.
3. Write any four applications of graphs in computer science and engineering.
4. State and prove the handshaking theorem. Prove that the number of vertices of odd degree is even.
5. Show that a simple graph with n vertices has at most n(n − 1)/2 edges.
6. Define complete graph, regular graph and bipartite graph with examples. Show that a bipartite graph has no odd circuit.
7. Define isomorphism. Check whether two given graphs are isomorphic.
8. Define walk, path and circuit with an example.
9. Define connected and disconnected graphs and components. Prove that a graph is disconnected if and only if its vertex set can be divided into two sets with no edge between them.
10. Prove that if a graph has exactly two vertices of odd degree, there is a path joining them.
11. Prove that a simple graph with n vertices and k components has at most (n − k)(n − k + 1)/2 edges.
12. Show that in a simple graph with at least two vertices, two vertices have the same degree.
:::
