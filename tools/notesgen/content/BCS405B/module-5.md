---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 5
title: Graph Colouring
syllabus: Colouring – Chromatic number, Chromatic polynomial, Matchings, Coverings, Four colour problem and Five colour problem. Greedy colouring algorithm. (Text: Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science) 
---

# 5.1 Graph Colouring

**Proper colouring:** each vertex of a graph gets a colour so that **no two adjacent vertices have the same colour**. A graph with a proper colouring is a properly coloured graph. Self-loops are not allowed, and parallel edges can be replaced by one edge. We colour connected simple graphs.

The **chromatic number χ(G)** is the **smallest number of colours** of a proper colouring. A graph with χ(G) = k is **k-chromatic**.

| Graph | Chromatic number |
|---|---|
| Only isolated vertices (null graph) | 1 |
| At least one edge | at least 2 |
| Tree with two or more vertices | 2 |
| Bipartite graph with an edge, K_{m,n} | 2 |
| Cycle C_{n}, n even | 2 |
| Cycle C_{n}, n odd | 3 |
| Complete graph K_{n} | n |
| Wheel W_{n}, n even / n odd | 3 / 4 |
| Petersen graph | 3 |

If G contains K_{r} as a subgraph, then **χ(G) ≥ r**.

:::fig Proper colourings with the smallest number of colours (the numbers are the colours)
type: draw
size: 460 142.6
line 56.5 110.9 79.2 94.4 navy
line 83.7 81.7 75 55 navy
line 64.3 46.9 36.3 46.9 navy
line 25.2 54.5 16.5 81.2 navy
line 20.3 94 43 110.5 navy
circle 50 115.6 8 thin fill=blue
text 50 112.8 "1" center bold size=7.4
circle 86.1 89.3 8 thin fill=cream
text 86.1 86.5 "2" center bold size=7.4
circle 72.3 46.9 8 thin fill=blue
text 72.3 44.1 "1" center bold size=7.4
circle 27.7 46.9 8 thin fill=cream
text 27.7 44.1 "2" center bold size=7.4
circle 13.9 89.3 8 thin fill=green
text 13.9 86.5 "3" center bold size=7.4
text 50 7 "C_{5}: 3 colours" center bold size=7.2
line 125.7 103.6 163.7 93.8 navy
line 124.3 100.7 165.2 68.9 navy
line 125.7 79.6 163.7 89.4 navy
line 125.7 75.6 163.7 65.8 navy
line 124.3 54.5 165.2 86.3 navy
line 125.7 51.6 163.7 61.4 navy
circle 118 105.6 8 thin fill=blue
text 118 102.8 "1" center bold size=7.4
circle 118 77.6 8 thin fill=blue
text 118 74.8 "1" center bold size=7.4
circle 118 49.6 8 thin fill=blue
text 118 46.8 "1" center bold size=7.4
circle 172 91.6 8 thin fill=cream
text 172 88.8 "2" center bold size=7.4
circle 172 63.6 8 thin fill=cream
text 172 60.8 "2" center bold size=7.4
text 145 7 "bipartite: 2" center bold size=7.2
line 256.5 110.9 279.2 94.4 navy
line 283.7 81.7 275 55 navy
line 264.3 46.9 236.3 46.9 navy
line 225.2 54.5 216.5 81.2 navy
line 220.3 94 243 110.5 navy
line 250 107.6 250 86.2 navy
line 278.5 86.9 258.2 80.3 navy
line 267.6 53.3 255.1 70.6 navy
line 232.4 53.3 244.9 70.6 navy
line 221.5 86.9 241.8 80.3 navy
circle 250 115.6 8 thin fill=blue
text 250 112.8 "1" center bold size=7.4
circle 286.1 89.3 8 thin fill=cream
text 286.1 86.5 "2" center bold size=7.4
circle 272.3 46.9 8 thin fill=blue
text 272.3 44.1 "1" center bold size=7.4
circle 227.7 46.9 8 thin fill=cream
text 227.7 44.1 "2" center bold size=7.4
circle 213.9 89.3 8 thin fill=green
text 213.9 86.5 "3" center bold size=7.4
circle 250 77.6 8 thin fill=pink
text 250 74.8 "4" center bold size=7.4
text 250 7 "wheel W_{5}: 4" center bold size=7.2
line 385.7 125.5 421.4 99.5 navy
line 425.4 88.4 411.7 46.4 navy
line 402.4 39.1 358.2 39.1 navy
line 348.4 45.8 334.8 87.8 navy
line 338.1 99.2 373.9 125.1 navy
line 380 122.6 380 112.2 navy
line 420.9 92.9 411 89.7 navy
line 405.3 44.8 399.2 53.2 navy
line 354.7 44.8 360.8 53.2 navy
line 339.1 92.9 349 89.7 navy
line 382.2 97.9 392.3 66.6 navy
line 389 63.5 362.4 82.9 navy
line 363.2 87.3 396.2 87.3 navy
line 398.1 83.2 371.5 63.8 navy
line 367.5 66 377.7 97.4 navy
circle 380 129.6 7 thin fill=blue
text 380 126.8 "1" center bold size=7
circle 427.6 95.1 7 thin fill=cream
text 427.6 92.3 "2" center bold size=7
circle 409.4 39.1 7 thin fill=blue
text 409.4 36.3 "1" center bold size=7
circle 350.6 39.1 7 thin fill=cream
text 350.6 36.3 "2" center bold size=7
circle 332.4 95.1 7 thin fill=green
text 332.4 92.3 "3" center bold size=7
circle 380 104.6 7 thin fill=cream
text 380 101.8 "2" center bold size=7
circle 403.8 87.3 7 thin fill=blue
text 403.8 84.5 "1" center bold size=7
circle 394.7 59.4 7 thin fill=green
text 394.7 56.6 "3" center bold size=7
circle 365.3 59.4 7 thin fill=green
text 365.3 56.6 "3" center bold size=7
circle 356.2 87.3 7 thin fill=cream
text 356.2 84.5 "2" center bold size=7
text 380 7 "Petersen graph: 3" center bold size=7.2
:::

**Theorem 1.** Every tree with two or more vertices is **2-chromatic**.

**Proof.** Choose a vertex v as the root and colour it with the colour 1. Colour all vertices at an odd distance from v with 2, and all at an even distance with 1. There is exactly one path between two vertices, and along any path the colours alternate. So no two adjacent vertices have the same colour. One colour is not enough, because there is an edge.

**Theorem 2 (König).** A graph with at least one edge is 2-chromatic **if and only if it has no circuit of odd length**.

**Proof.** (⇐) Let G be connected with circuits of even length only. Take a spanning tree T and colour it with 2 colours as in theorem 1. Add the chords one by one. Each chord closes a circuit of even length, so its end vertices have different colours in T. So the colouring is proper for G. (⇒) An odd circuit needs 3 colours, so a 2-chromatic graph has none.

**Theorem 3.** If d_{max} is the largest degree in G, then **χ(G) ≤ 1 + d_{max}**.

**Brooks' theorem:** if G is connected and is neither a complete graph nor an odd circuit, then **χ(G) ≤ d_{max}**.

**Chromatic partition.** A proper colouring divides the vertices into disjoint sets, one for each colour. In such a set no two vertices are adjacent: it is an **independent set**. A largest independent set has β(G) vertices (**independence number**). As each colour can be used at most β times, **χ(G) ≥ n/β(G)**.

## 5.1.1 Greedy colouring algorithm

1. Put the vertices in some order v_{1}, v_{2}, …, v_{n} and number the colours 1, 2, 3, …
2. Give v_{1} the colour 1.
3. For each next vertex v_{i}: give it the **smallest colour that none of its coloured neighbours has**.

It is fast and never needs more than d_{max} + 1 colours: a vertex has at most d_{max} neighbours, so one of the first d_{max} + 1 colours is free. This also **proves theorem 3**. But the number of colours **depends on the order** of the vertices and may be larger than χ(G).

**Welsh–Powell method:** sort the vertices by **decreasing degree**. Give the colour 1 to the first vertex and then, going down the list, to each vertex that is not adjacent to a vertex with this colour. Do the same with colour 2 for the uncoloured vertices, and so on.

:::fig Greedy colouring of the same graph in two orders (the small numbers show the order)
type: draw
size: 460 124
line 56.5 93.3 103.1 48.3 navy
line 58.1 95.7 161.4 45.8 navy
line 103.5 93.3 56.9 48.3 navy
line 116.5 93.3 163.1 48.3 navy
line 161.9 95.7 58.6 45.8 navy
line 163.5 93.3 116.9 48.3 navy
circle 50 99.6 9 thin fill=blue
text 50 96.8 "1" center bold size=7.8
circle 110 99.6 9 thin fill=blue
text 110 96.8 "1" center bold size=7.8
circle 170 99.6 9 thin fill=blue
text 170 96.8 "1" center bold size=7.8
circle 50 41.6 9 thin fill=cream
text 50 38.8 "2" center bold size=7.8
circle 110 41.6 9 thin fill=cream
text 110 38.8 "2" center bold size=7.8
circle 170 41.6 9 thin fill=cream
text 170 38.8 "2" center bold size=7.8
text 110 7 "(a) order a_{1} a_{2} a_{3} b_{1} b_{2} b_{3}: 2 colours" center bold size=7.2
text 37 97 "a_{1}" right size=7.2
text 50 112 "1." center size=6.6
text 97 97 "a_{2}" right size=7.2
text 110 112 "2." center size=6.6
text 157 97 "a_{3}" right size=7.2
text 170 112 "3." center size=6.6
text 37 39 "b_{1}" right size=7.2
text 50 24 "4." center size=6.6
text 97 39 "b_{2}" right size=7.2
text 110 24 "5." center size=6.6
text 157 39 "b_{3}" right size=7.2
text 170 24 "6." center size=6.6
line 286.5 93.3 333.1 48.3 navy
line 288.1 95.7 391.4 45.8 navy
line 333.5 93.3 286.9 48.3 navy
line 346.5 93.3 393.1 48.3 navy
line 391.9 95.7 288.6 45.8 navy
line 393.5 93.3 346.9 48.3 navy
circle 280 99.6 9 thin fill=blue
text 280 96.8 "1" center bold size=7.8
circle 340 99.6 9 thin fill=cream
text 340 96.8 "2" center bold size=7.8
circle 400 99.6 9 thin fill=green
text 400 96.8 "3" center bold size=7.8
circle 280 41.6 9 thin fill=blue
text 280 38.8 "1" center bold size=7.8
circle 340 41.6 9 thin fill=cream
text 340 38.8 "2" center bold size=7.8
circle 400 41.6 9 thin fill=green
text 400 38.8 "3" center bold size=7.8
text 340 7 "(b) order a_{1} b_{1} a_{2} b_{2} a_{3} b_{3}: 3 colours" center bold size=7.2
text 267 97 "a_{1}" right size=7.2
text 280 112 "1." center size=6.6
text 327 97 "a_{2}" right size=7.2
text 340 112 "3." center size=6.6
text 387 97 "a_{3}" right size=7.2
text 400 112 "5." center size=6.6
text 267 39 "b_{1}" right size=7.2
text 280 24 "2." center size=6.6
text 327 39 "b_{2}" right size=7.2
text 340 24 "4." center size=6.6
text 387 39 "b_{3}" right size=7.2
text 400 24 "6." center size=6.6
:::

:::note Example 1 (The order matters)
**Question.** Colour the bipartite graph with the edges a_{1}b_{2}, a_{1}b_{3}, a_{2}b_{1}, a_{2}b_{3}, a_{3}b_{1}, a_{3}b_{2} greedily (a) in the order a_{1}, a_{2}, a_{3}, b_{1}, b_{2}, b_{3}, (b) in the order a_{1}, b_{1}, a_{2}, b_{2}, a_{3}, b_{3}.

**Solution.**

(a) a_{1}, a_{2}, a_{3} are not adjacent: all get the colour 1. Then each b has neighbours with the colour 1 only: colour 2. **2 colours**, the best possible.

(b) a_{1} → 1. b_{1} is not adjacent to a_{1} → 1. a_{2} is adjacent to b_{1} → 2. b_{2} is adjacent to a_{1} (1) but not to a_{2} → 2. a_{3} is adjacent to b_{1} (1) and b_{2} (2) → 3. b_{3} is adjacent to a_{1} (1) and a_{2} (2) → 3. **3 colours**.

So a bad order needs more colours than necessary.
:::

:::note Example 2 (Exam timetable)
**Question.** Seven subjects A–G have common students in the pairs AB, AC, AD, BC, BE, CD, CF, DF, EF, EG, FG. Find the smallest number of time slots.

**Solution.** Vertices: subjects; edges: pairs that cannot be at the same time. Degrees: A 3, B 3, C 4, D 3, E 3, F 4, G 2. Welsh–Powell order: C, F, A, B, D, E, G.

Colour 1: C; then F is adjacent to C, A to C, B to C, D to C: no; E is not adjacent to C: yes; G is adjacent to E: no. **Colour 1: C, E.**

Colour 2: F; A is not adjacent to F: yes; B is adjacent to A: no; D is adjacent to F: no; G is adjacent to F: no. **Colour 2: F, A.**

Colour 3: B; D is not adjacent to B: yes; G is not adjacent to B or D: yes. **Colour 3: B, D, G.**

Three slots: **{C, E}, {A, F}, {B, D, G}**. As A, B, C form a triangle, fewer than 3 are not possible.
:::

## 5.1.2 Applications of graph colouring

In all these problems a vertex is an object that needs something, an edge is a **conflict**, and a colour is a resource that two objects in conflict cannot share.

| Problem | Vertices | Edge between two vertices | Colours |
|---|---|---|---|
| Exam timetable | Subjects | They have a common student | Time slots |
| Register allocation in a compiler | Variables | They are needed at the same time | Registers |
| Mobile radio channels | Transmitters | They are close to each other | Frequencies |
| Storage of chemicals | Chemicals | They react with each other | Rooms |
| Map colouring | Countries | They have a common border | Colours |
| Sudoku | The 81 cells | Same row, column or block | The digits 1 to 9 |

:::note Example 3 (Registers in a compiler)
**Question.** In a part of a program the variables a, b, c, d, e, f are needed in these lines: a: 1–4, b: 2–5, c: 3–7, d: 5–8, e: 6–9, f: 8–10. How many registers are needed?

**Solution.** Two variables are in conflict if their intervals have a common line. a–b (2 to 4), a–c (3, 4), b–c (3 to 5), b–d (5), c–d (5 to 7), c–e (6, 7), d–e (6 to 8), d–f (8), e–f (8, 9).

Greedy colouring in the order of the first line: a → 1, b → 2, c → 3, d: neighbours b (2), c (3) → 1, e: neighbours c (3), d (1) → 2, f: neighbours d (1), e (2) → 3.

**3 registers** are enough: {a, d}, {b, e}, {c, f}. In line 3 the variables a, b, c are all needed, so 2 registers are not enough.
:::

# 5.2 Chromatic Polynomial

The **chromatic polynomial P_{n}(λ)** of a graph G with n vertices is the **number of ways to colour G properly with λ or fewer colours**. The names of the colours matter.

Choose i of the λ colours: there are C(λ, i) ways. Let c_{i} be the number of proper colourings with these i colours in which **every one of them is used**. Then

**P_{n}(λ) = c_{1} C(λ, 1) + c_{2} C(λ, 2) + … + c_{n} C(λ, n)**

Always **c_{n} = n!**, because then every vertex has its own colour. The **smallest positive integer λ with P(λ) > 0 is the chromatic number**.

| Graph | Chromatic polynomial |
|---|---|
| n isolated vertices | λ^{n} |
| Tree with n vertices | λ(λ − 1)^{n−1} |
| Complete graph K_{n} | λ(λ − 1)(λ − 2) … (λ − n + 1) |
| Circuit C_{n} | (λ − 1)^{n} + (−1)^{n}(λ − 1) |

**Theorem 4.** A graph with n vertices is a complete graph if and only if its chromatic polynomial is λ(λ − 1)(λ − 2) … (λ − n + 1). Reason: the first vertex has λ choices, the second λ − 1, the third λ − 2 and so on.

**Theorem 5.** A graph with n vertices is a tree if and only if P_{n}(λ) = λ(λ − 1)^{n−1}. Reason: the root has λ choices, and each other vertex must only differ from its parent: λ − 1 choices.

**Theorem 6 (decomposition).** Let a and b be two **non-adjacent** vertices of G. G′ is G with the additional edge ab. G″ is G with a and b fused to one vertex (parallel edges replaced by one). Then

**P(G, λ) = P(G′, λ) + P(G″, λ)**

**Proof.** The proper colourings of G are of two kinds: a and b have **different** colours (these are the proper colourings of G′), or a and b have the **same** colour (these are the proper colourings of G″).

In the other direction, for an **edge e** of G: **P(G, λ) = P(G − e, λ) − P(G/e, λ)**. Here G − e is without the edge e, and G/e is G with the ends of e fused.

**More properties:** the degree is n, the leading coefficient is 1, the constant term is 0, the signs alternate, and the coefficient of λ^{n−1} is **−(number of edges)**. If G consists of two components, P is the product of their polynomials.

:::fig The decomposition theorem: different colours at a and c, or the same colour
type: draw
size: 460 116.6
line 38 101.6 77.4 101.6 navy
line 86 93.6 86 60.2 navy
line 78 51.6 38.6 51.6 navy
line 30 59.6 30 93 navy
circle 30 101.6 8 thin fill=blue
text 30 98.8 "a" center bold size=7.4
circle 86 101.6 8 thin fill=blue
text 86 98.8 "b" center bold size=7.4
circle 86 51.6 8 thin fill=blue
text 86 48.8 "c" center bold size=7.4
circle 30 51.6 8 thin fill=blue
text 30 48.8 "d" center bold size=7.4
text 58 23 "C_{4}: a, c not adjacent" center bold size=7.2
text 118 74 "=" center bold size=13
line 164 101.6 203.4 101.6 navy
line 212 93.6 212 60.2 navy
line 204 51.6 164.6 51.6 navy
line 156 59.6 156 93 navy
line 162 96.3 205.6 57.3 red
circle 156 101.6 8 thin fill=green
text 156 98.8 "a" center bold size=7.4
circle 212 101.6 8 thin fill=green
text 212 98.8 "b" center bold size=7.4
circle 212 51.6 8 thin fill=green
text 212 48.8 "c" center bold size=7.4
circle 156 51.6 8 thin fill=green
text 156 48.8 "d" center bold size=7.4
text 184 23 "edge ac added" center bold size=7.2
text 246 74 "+" center bold size=13
line 298 97.6 331.4 80.9 navy
line 332 72.6 298.6 55.9 navy
circle 290 101.6 9 thin fill=pink
text 290 98.8 "b" center bold size=7
circle 340 76.6 9 thin fill=pink
text 340 73.8 "ac" center bold size=7
circle 290 51.6 9 thin fill=pink
text 290 48.8 "d" center bold size=7
text 318 23 "a and c fused" center bold size=7.2
text 58 7 "λ⁴ − 4λ³ + 6λ² − 3λ" center size=7.6
text 118 7 "=" center bold size=9
text 184 7 "λ(λ − 1)(λ − 2)²" center size=7.6
text 246 7 "+" center bold size=9
text 318 7 "λ(λ − 1)²" center size=7.6
:::

:::note Example 4 (Circuit with four vertices)
**Question.** Find the chromatic polynomial of C_{4} and the number of proper colourings with 3 colours.

**Solution.** Let C_{4} be a b c d a; a and c are not adjacent.

G′ = C_{4} with the edge ac: two triangles with a common edge. Colour a, b, c (triangle): λ(λ − 1)(λ − 2), then d differs from a and c: λ − 2. So P(G′) = λ(λ − 1)(λ − 2)².

G″ = a and c fused: the path b – (ac) – d, a tree with 3 vertices: λ(λ − 1)².

P(C_{4}) = λ(λ − 1)[(λ − 2)² + (λ − 1)] = **λ(λ − 1)(λ² − 3λ + 3)** = λ⁴ − 4λ³ + 6λ² − 3λ.

λ = 3: 3 × 2 × 3 = **18** ways. λ = 2: 2 × 1 × 1 = 2 > 0 and P(1) = 0, so **χ = 2**.

Check with the formula: (λ − 1)⁴ + (λ − 1) = 16 + 2 = 18 for λ = 3.
:::

:::note Example 5 (Find the polynomial and the chromatic number)
**Question.** G is the triangle a b c with the additional vertex d joined to b and c, and the vertex e joined to d only. Find P(λ), χ(G), and the number of colourings with 4 colours.

**Solution.** Colour in the order a, b, c, d, e. a: λ. b: λ − 1. c (joined to a and b): λ − 2. d is joined to b and c, which have different colours: λ − 2. e is joined to d: λ − 1.

**P(λ) = λ(λ − 1)²(λ − 2)²**

P(1) = P(2) = 0, P(3) = 3 × 4 × 1 = 12 > 0, so **χ = 3**. P(4) = 4 × 9 × 4 = **144**.
:::

:::note Example 6 (Chromatic polynomial of a circuit)
**Question.** Prove that the chromatic polynomial of the circuit C_{n} (n ≥ 3) is (λ − 1)^{n} + (−1)^{n}(λ − 1).

**Solution.** Use induction on n. For n = 3 the circuit is a triangle: λ(λ − 1)(λ − 2). The formula gives (λ − 1)³ − (λ − 1) = (λ − 1)[(λ − 1)² − 1] = (λ − 1)(λ² − 2λ) = λ(λ − 1)(λ − 2). It is true.

Let e be an edge of C_{n}, n > 3. C_{n} − e is a path, a tree with n vertices: λ(λ − 1)^{n−1}. If the ends of e are fused, we get C_{n−1}. So

P(C_{n}) = λ(λ − 1)^{n−1} − P(C_{n−1})

= λ(λ − 1)^{n−1} − (λ − 1)^{n−1} − (−1)^{n−1}(λ − 1)

= (λ − 1)^{n−1}(λ − 1) + (−1)^{n}(λ − 1)

= **(λ − 1)^{n} + (−1)^{n}(λ − 1)**
:::

# 5.3 Matchings

A **matching** in a graph is a set of edges in which **no two are adjacent** (they have no common vertex).

- **Maximal matching:** no edge of the graph can be added to it.
- **Maximum (largest maximal) matching:** it has the largest possible number of edges. This number is the **matching number**.
- **Perfect matching:** it covers **every vertex**. Then n is even and the matching has n/2 edges.
- **Complete matching** of V_{1} into V_{2} in a bipartite graph: every vertex of V_{1} is matched with a vertex of V_{2}.

:::fig Matchings (red lines): a maximal and a maximum matching, and the condition of Hall
type: draw
size: 460 125.6
line 27 99.6 48.4 99.6 navy
line 63 99.6 84.4 99.6 red
line 99 99.6 120.4 99.6 navy
circle 20 99.6 7 thin fill=blue
text 20 96.8 "1" center bold size=6.8
circle 56 99.6 7 thin fill=blue
text 56 96.8 "2" center bold size=6.8
circle 92 99.6 7 thin fill=blue
text 92 96.8 "3" center bold size=6.8
circle 128 99.6 7 thin fill=blue
text 128 96.8 "4" center bold size=6.8
text 74 79 "maximal, one edge" center size=7
line 27 47.6 48.4 47.6 red
line 63 47.6 84.4 47.6 navy
line 99 47.6 120.4 47.6 red
circle 20 47.6 7 thin fill=blue
text 20 44.8 "1" center bold size=6.8
circle 56 47.6 7 thin fill=blue
text 56 44.8 "2" center bold size=6.8
circle 92 47.6 7 thin fill=blue
text 92 44.8 "3" center bold size=6.8
circle 128 47.6 7 thin fill=blue
text 128 44.8 "4" center bold size=6.8
text 74 27 "maximum (perfect), two edges" center size=7
text 74 7 "(a) exchange along the path" center bold size=7.2
line 208 111.6 253.4 111.6 navy
line 207.4 108.5 254.1 88.9 red
line 207.4 88.7 254.1 108.3 red
line 207.4 62.7 254.1 82.3 navy
line 208 59.6 253.4 59.6 navy
line 207.4 56.5 254.1 36.9 red
line 207.4 36.7 254.1 56.3 red
circle 200 111.6 8 thin fill=blue
text 200 108.8 "" center bold size=6.8
circle 200 85.6 8 thin fill=blue
text 200 82.8 "" center bold size=6.8
circle 200 59.6 8 thin fill=blue
text 200 56.8 "" center bold size=6.8
circle 200 33.6 8 thin fill=blue
text 200 30.8 "" center bold size=6.8
circle 262 111.6 8 thin fill=cream
text 262 108.8 "" center bold size=6.8
circle 262 85.6 8 thin fill=cream
text 262 82.8 "" center bold size=6.8
circle 262 59.6 8 thin fill=cream
text 262 56.8 "" center bold size=6.8
circle 262 33.6 8 thin fill=cream
text 262 30.8 "" center bold size=6.8
text 200 109 "a_{1}" center bold size=6.8
text 200 83 "a_{2}" center bold size=6.8
text 200 57 "a_{3}" center bold size=6.8
text 200 31 "a_{4}" center bold size=6.8
text 262 109 "p_{1}" center bold size=6.8
text 262 83 "p_{2}" center bold size=6.8
text 262 57 "p_{3}" center bold size=6.8
text 262 31 "p_{4}" center bold size=6.8
text 231 7 "(b) complete matching" center bold size=7.2
line 348 111.6 393.4 111.6 navy
line 347.4 108.5 394.1 88.9 navy
line 347.4 88.7 394.1 108.3 navy
line 347.4 62.7 394.1 82.3 navy
line 347.4 36.7 394.1 56.3 navy
circle 340 111.6 8 thin fill=pink
text 340 108.8 "" center bold size=6.8
circle 340 85.6 8 thin fill=pink
text 340 82.8 "" center bold size=6.8
circle 340 59.6 8 thin fill=pink
text 340 56.8 "" center bold size=6.8
circle 340 33.6 8 thin fill=blue
text 340 30.8 "" center bold size=6.8
circle 402 111.6 8 thin fill=cream
text 402 108.8 "" center bold size=6.8
circle 402 85.6 8 thin fill=cream
text 402 82.8 "" center bold size=6.8
circle 402 59.6 8 thin fill=cream
text 402 56.8 "" center bold size=6.8
circle 402 33.6 8 thin fill=cream
text 402 30.8 "" center bold size=6.8
text 340 109 "a_{1}" center bold size=6.8
text 340 83 "a_{2}" center bold size=6.8
text 340 57 "a_{3}" center bold size=6.8
text 340 31 "a_{4}" center bold size=6.8
text 402 109 "p_{1}" center bold size=6.8
text 402 83 "p_{2}" center bold size=6.8
text 402 57 "p_{3}" center bold size=6.8
text 402 31 "p_{4}" center bold size=6.8
text 371 7 "(c) three pink, only two jobs" center bold size=7.2
:::

**Theorem 7 (Hall's marriage theorem).** In a bipartite graph, a complete matching of V_{1} into V_{2} exists **if and only if every subset of r vertices of V_{1} is together adjacent to r or more vertices of V_{2}**, for all r.

The condition is clearly necessary: r persons need r different jobs. Hall proved that it is also sufficient.

**Theorem 8 (simple sufficient condition).** A complete matching of V_{1} into V_{2} exists if there is a positive integer m such that **every vertex of V_{1} has the degree ≥ m and every vertex of V_{2} has the degree ≤ m**.

**Proof.** Take r vertices of V_{1}. At least m r edges are incident with them. Each vertex of V_{2} takes at most m of these edges. So these edges go to at least m r/m = r vertices of V_{2}. Hall's condition is satisfied.

**Deficiency.** δ(G) = the largest value of **r − q(r)**, where r vertices of V_{1} are together adjacent to q(r) vertices of V_{2}. The largest number of vertices of V_{1} that can be matched is **|V_{1}| − δ(G)**.

**Alternating and augmenting paths.** For a matching M, an **augmenting path** begins and ends at unmatched vertices, and its edges are alternately outside and inside M. If the edges on it are exchanged, the matching gets one edge more. **Berge's theorem:** a matching is maximum if and only if there is **no augmenting path**.

:::note Example 7 (Assign applicants to jobs)
**Question.** Four applicants can do these jobs: a_{1}: p_{1}, p_{2}; a_{2}: p_{1}; a_{3}: p_{2}, p_{3}, p_{4}; a_{4}: p_{3}. Is a complete matching possible? What if a_{3} can do only p_{2}?

**Solution.** a_{2} must take p_{1}. Then a_{1} takes p_{2}. a_{4} takes p_{3}, and a_{3} takes p_{4}. **Complete matching: a_{1}p_{2}, a_{2}p_{1}, a_{3}p_{4}, a_{4}p_{3}**.

If a_{3} can do only p_{2}: the three applicants {a_{1}, a_{2}, a_{3}} can together do only {p_{1}, p_{2}}. r = 3, q = 2, so Hall's condition fails. **Not possible.** The deficiency is 3 − 2 = 1, so at most 4 − 1 = **3** applicants get a job.
:::

:::note Example 8 (Make a matching larger)
**Question.** In the bipartite graph with the edges a_{1}b_{1}, a_{1}b_{2}, a_{2}b_{1}, a_{2}b_{3}, a_{3}b_{2}, a_{3}b_{3}, a_{4}b_{3}, a_{4}b_{4}, the matching M = {a_{1}b_{1}, a_{3}b_{3}} is given. Find a maximum matching with augmenting paths.

**Solution.**

Step 1: a_{4} and b_{4} are both unmatched, and a_{4}b_{4} is an edge. It is an augmenting path of length 1. Add it: M = {a_{1}b_{1}, a_{3}b_{3}, a_{4}b_{4}}.

Step 2: a_{2} is unmatched. Alternating path: a_{2} – b_{1} (not in M) – a_{1} (in M) – b_{2} (not in M). b_{2} is unmatched, so it is an augmenting path. Exchange the edges: remove a_{1}b_{1}, add a_{2}b_{1} and a_{1}b_{2}.

**M = {a_{1}b_{2}, a_{2}b_{1}, a_{3}b_{3}, a_{4}b_{4}}**. All the vertices are matched: a **perfect matching**, so it is a maximum matching.
:::

:::note Example 9 (Committees)
**Question.** Five senators s_{1}, …, s_{5} are members of three committees c_{1} = {s_{1}, s_{2}}, c_{2} = {s_{1}, s_{3}, s_{4}}, c_{3} = {s_{3}, s_{4}, s_{5}}. Each committee must send one member to a super-committee, and no senator may represent two committees. Is it possible?

**Solution.** V_{1} = committees, V_{2} = senators. Every committee has at least m = 2 members, and every senator is in at most 2 committees. By theorem 8 a complete matching exists. For example **c_{1}–s_{1}, c_{2}–s_{3}, c_{3}–s_{4}**.
:::

# 5.4 Coverings

A set g of **edges covers** a graph G if every vertex of G is incident with at least one edge of g. Such a set is an **edge covering** (covering subgraph). For example, a spanning tree and a Hamiltonian circuit are coverings.

- A covering exists if and only if G has **no isolated vertex**.
- A covering of a graph with n vertices has **at least ⌈n/2⌉ edges**.
- Every **pendant edge** is in every covering.
- **Minimal covering:** no edge can be removed from it. A minimal covering **contains no circuit**, and no path of three or more edges: each component is a **star**.
- The smallest number of edges of a covering is the **covering number** of G.

**Vertex covering:** a set of vertices such that every edge has at least one end in it. Its complement is an independent set, so **(smallest vertex covering) + (largest independent set) = n**.

**Theorem 9 (Gallai).** In a graph without isolated vertices: **matching number + edge covering number = n**.

**Theorem 10 (König).** In a **bipartite** graph, the size of a maximum matching is equal to the size of a **smallest vertex covering**.

:::fig Minimal edge coverings (red lines): every component is a star
type: draw
size: 460 124.6
line 59.7 107.5 84 89.8 red
line 88 78.7 78.7 50.1 navy
line 69.3 42.9 39.3 42.9 red
line 29.5 49.5 20.2 78.1 red
line 23.5 89.5 47.9 107.1 navy
circle 54 111.6 7 thin fill=blue
text 54 108.8 "1" center bold size=6.8
circle 90.1 85.3 7 thin fill=blue
text 90.1 82.5 "2" center bold size=6.8
circle 76.3 42.9 7 thin fill=blue
text 76.3 40.1 "3" center bold size=6.8
circle 31.7 42.9 7 thin fill=blue
text 31.7 40.1 "4" center bold size=6.8
circle 17.9 85.3 7 thin fill=blue
text 17.9 82.5 "5" center bold size=6.8
text 54 7 "C_{5}: 3 edges" center bold size=7.2
line 136.2 98.8 124 52.9 red
line 140.7 99.1 160.1 52.6 red
line 143.2 100.9 198.4 50.7 navy
line 182.8 100.9 127.6 50.7 navy
line 185.3 99.1 165.9 52.6 navy
line 189.8 98.8 202 52.9 red
circle 138 105.6 7 thin fill=blue
text 138 102.8 "a" center bold size=6.8
circle 188 105.6 7 thin fill=blue
text 188 102.8 "b" center bold size=6.8
circle 122 45.6 7 thin fill=green
text 122 42.8 "1" center bold size=6.8
circle 163 45.6 7 thin fill=green
text 163 42.8 "2" center bold size=6.8
circle 204 45.6 7 thin fill=green
text 204 42.8 "3" center bold size=6.8
text 163 7 "K_{2,3}: 3 edges" center bold size=7.2
line 272 80.6 272 102 red
line 279 73.6 300.4 73.6 red
line 272 66.6 272 45.2 red
line 265 73.6 243.6 73.6 red
circle 272 73.6 7 thin fill=cream
text 272 70.8 "0" center bold size=6.8
circle 272 109.6 7 thin fill=cream
text 272 106.8 "1" center bold size=6.8
circle 308 73.6 7 thin fill=cream
text 308 70.8 "2" center bold size=6.8
circle 272 37.6 7 thin fill=cream
text 272 34.8 "3" center bold size=6.8
circle 236 73.6 7 thin fill=cream
text 236 70.8 "4" center bold size=6.8
text 272 7 "K_{1,4}: 4 edges" center bold size=7.2
line 357 105.6 382.4 105.6 navy
line 397 105.6 422.4 105.6 navy
line 357 45.6 382.4 45.6 navy
line 397 45.6 422.4 45.6 navy
line 350 98.6 350 53.2 red
line 390 98.6 390 53.2 red
line 430 98.6 430 53.2 red
circle 350 105.6 7 thin fill=pink
text 350 102.8 "1" center bold size=6.8
circle 390 105.6 7 thin fill=pink
text 390 102.8 "2" center bold size=6.8
circle 430 105.6 7 thin fill=pink
text 430 102.8 "3" center bold size=6.8
circle 350 45.6 7 thin fill=pink
text 350 42.8 "4" center bold size=6.8
circle 390 45.6 7 thin fill=pink
text 390 42.8 "5" center bold size=6.8
circle 430 45.6 7 thin fill=pink
text 430 42.8 "6" center bold size=6.8
text 390 7 "perfect matching: 3 edges" center bold size=7.2
:::

**Use in switching functions.** In the simplification of a Boolean function, the minterms are vertices, and two minterms that differ in one variable are joined by an edge. A minimal covering gives a simplified expression.

:::note Example 10 (Covering and matching numbers)
**Question.** Find the matching number, the edge covering number, the independence number and the smallest vertex covering of (a) C_{5}, (b) K_{2,3}, (c) the star K_{1,4}.

**Solution.**

| Graph | n | Matching | Edge covering | Independence | Vertex covering |
|---|---|---|---|---|---|
| C_{5} | 5 | 2 | 3 | 2 | 3 |
| K_{2,3} | 5 | 2 | 3 | 3 | 2 |
| K_{1,4} | 5 | 1 | 4 | 4 | 1 |

In each row matching + edge covering = 5 and independence + vertex covering = 5. In the two bipartite graphs the matching number equals the vertex covering number (König). In C_{5} it does not (2 ≠ 3), because C_{5} is not bipartite.
:::

# 5.5 The Four and Five Colour Problem

**Map colouring.** Neighbouring countries on a map must get different colours. Two countries with only one common point may have the same colour. How many colours are enough for every map?

If we put a vertex in each country and join neighbours, we get the **dual graph**, which is planar. So the question is: how many colours are enough for the **vertices of every planar graph**?

**Four colour theorem:** **every planar graph can be properly coloured with four colours**. It was a conjecture from 1852. **Appel and Haken** proved it in **1976** with the help of a computer that checked a large number of cases. K_{4} is planar and needs 4 colours, so three are not enough.

**Theorem 11 (five colour theorem, Heawood 1890).** Every planar graph can be properly coloured with **five colours**.

**Proof** by induction on the number n of vertices. For n ≤ 5 it is clear. Assume that every planar graph with n − 1 vertices can be coloured with five colours. Let G be planar with n vertices. G has a vertex v with degree ≤ 5. Remove v. By the assumption G − v can be coloured with five colours. Now put v back.

**Case 1:** the neighbours of v have at most **four** different colours. Then a colour is free for v.

**Case 2:** v has five neighbours a, b, c, d, e (in this order around v) with the five different colours 1, 2, 3, 4, 5.

- Suppose that there is **no path** between a and c whose vertices have alternately the colours 1 and 3. Then start at a and exchange the colours 1 and 3 in the whole part that is connected with a by such paths. The colouring stays proper, a now has the colour 3, and c keeps 3. The colour 1 is free for v.
- Suppose that there **is** such a path between a and c. Together with v it forms a closed curve that separates b from d (and e). So there can be **no path** between b and d with the colours 2 and 4 alternately. Exchange the colours 2 and 4 in the part connected with b. Now b has the colour 4, and the colour 2 is free for v.

So G can be coloured with five colours.

:::fig The exchange of two colours in the five colour theorem, and a map that needs four colours
type: draw
size: 460 146
line 96 107.6 96 86.2 navy
line 124.5 86.9 104.2 80.3 navy
line 113.6 53.3 101.1 70.6 navy
line 78.4 53.3 90.9 70.6 navy
line 67.5 86.9 87.8 80.3 navy
circle 96 77.6 8 thin fill=white
text 96 74.8 "v" center bold size=7.4
circle 96 115.6 8 thin fill=blue
text 96 112.8 "1" center bold size=7.4
circle 132.1 89.3 8 thin fill=cream
text 132.1 86.5 "2" center bold size=7.4
circle 118.3 46.9 8 thin fill=green
text 118.3 44.1 "3" center bold size=7.4
circle 73.7 46.9 8 thin fill=pink
text 73.7 44.1 "4" center bold size=7.4
circle 59.9 89.3 8 thin fill=lav
text 59.9 86.5 "5" center bold size=7.4
line 104.8 118.4 131.2 126.8 red
line 147.2 123.2 168.8 104 red
line 174 88.4 168 60.8 red
line 156.5 50.7 127.9 47.8 red
circle 140 129.6 8 thin fill=green
text 140 126.8 "3" center bold size=7.4
circle 176 97.6 8 thin fill=blue
text 176 94.8 "1" center bold size=7.4
circle 166 51.6 8 thin fill=green
text 166 48.8 "3" center bold size=7.4
text 83 117 "a" center size=7.2
text 132.1 99.7 "b" center size=7.2
text 116.3 31.3 "c" center size=7.2
text 73.7 31.3 "d" center size=7.2
text 46.9 86.7 "e" center size=7.2
text 104 7 "(a) a chain 1–3–1–3 from a to c shuts in b" center bold size=7.2
line 357.3 116.3 384.1 96.8 navy
line 389.1 82.6 378.8 51.1 navy
line 366.9 42 333.7 42 navy
line 321.4 50.6 311.1 82.1 navy
line 315.4 96.5 342.2 116 navy
line 350 86.6 350 112 navy
line 358.6 80.4 382.7 88.2 navy
line 341.4 80.4 317.3 88.2 navy
line 355.3 70.3 370.2 49.8 navy
line 344.7 70.3 329.8 49.8 navy
circle 350 121.6 9 thin fill=blue
text 350 118.8 "1" center bold size=7.8
circle 391.8 91.2 9 thin fill=cream
text 391.8 88.4 "2" center bold size=7.8
circle 375.9 42 9 thin fill=blue
text 375.9 39.2 "1" center bold size=7.8
circle 324.1 42 9 thin fill=cream
text 324.1 39.2 "2" center bold size=7.8
circle 308.2 91.2 9 thin fill=green
text 308.2 88.4 "3" center bold size=7.8
circle 350 77.6 9 thin fill=pink
text 350 74.8 "4" center bold size=7.8
text 350 134 "A" center bold size=7.4
text 406.8 92.6 "B" center bold size=7.4
text 388.9 29.4 "E" center bold size=7.4
text 311.1 29.4 "F" center bold size=7.4
text 293.2 92.6 "D" center bold size=7.4
text 364 68 "C" center bold size=7.4
text 350 7 "(b) the map with six countries: 4 colours" center bold size=7.2
:::

:::note Example 11 (Colour a map)
**Question.** A map has six countries with the borders AB, AC, AD, BC, CD, BE, CE, DF, CF, EF. How many colours are needed?

**Solution.** The dual graph has the triangles ABC, ACD, BCE, CDF, CEF. So C is joined to all the others: A, B, D, E, F. The neighbours form the ring A B E F D A (AB, BE, EF, FD, DA), a circuit with **5** vertices (odd). An odd circuit needs 3 colours, and C needs a fourth one: it is the wheel W_{5}.

C → 4; A → 1, B → 2, E → 1, F → 2, D → 3. So **χ = 4**. All four colours of the four colour theorem are necessary here.
:::

:::note Common mistakes in this module
- Giving the same colour to two adjacent vertices, or colouring edges instead of vertices.
- Saying that the greedy method always gives the chromatic number.
- Writing χ(C_{n}) = 2 for odd n. It is 3.
- Forgetting that P(λ) counts the colourings with **at most** λ colours.
- Adding the fused graph and the graph with the new edge with a wrong sign. For a missing edge it is a sum, for an existing edge a difference.
- Mixing up maximal and maximum matching.
- Testing Hall's condition only for single vertices. It must hold for every subset.
- Saying that the four colour theorem is for all graphs. It is only for planar graphs.
:::

# 5.6 Practice (with answers)

:::panel
1. Find the chromatic number of K_{7}. **Answer:** 7
2. Find the chromatic number of the wheel W_{6}. **Answer:** 3
3. In how many ways can a tree with 4 vertices be coloured with 3 colours? **Answer:** 3 × 2³ = 24
4. In how many ways can a triangle be coloured with 5 colours? **Answer:** 60
5. Find P(λ) of C_{5} for λ = 3. **Answer:** 2⁵ − 2 = 30
6. How many edges has a perfect matching of K_{8}? **Answer:** 4
7. How many perfect matchings has K_{4}? **Answer:** 3
8. How many colours are needed for a Sudoku graph? **Answer:** 9
9. What is the smallest possible number of edges in a covering of a graph with 9 vertices? **Answer:** 5
10. A graph with 10 vertices has the matching number 4. Find the edge covering number. **Answer:** 6
11. Is there a planar graph that needs 5 colours? **Answer:** No (four colour theorem)
:::

# Quick Revision

:::panel
- Proper colouring: adjacent vertices have different colours. χ = smallest number.
- Trees and bipartite graphs: 2. Odd circuits: 3. K_{n}: n. χ ≤ 1 + d_{max}.
- Greedy: smallest free colour; the result depends on the order.
- P(λ): number of proper colourings with at most λ colours.
- Tree: λ(λ − 1)^{n−1}; K_{n}: λ(λ − 1) … (λ − n + 1); C_{n}: (λ − 1)^{n} + (−1)^{n}(λ − 1).
- P(G) = P(G + ab) + P(a and b fused), a and b not adjacent.
- Matching: no two edges have a common vertex. Hall: every r vertices have ≥ r neighbours.
- Maximum matching ⇔ no augmenting path.
- Edge covering: every vertex is covered; at least ⌈n/2⌉ edges. Matching + covering = n.
- Every planar graph: 5 colours (proof by exchanging two colours), 4 colours (Appel and Haken, 1976).
:::

# 5.7 Important Exam Questions

:::panel
1. Define proper colouring and chromatic number. Find the chromatic number of K_{n}, C_{n}, K_{m,n} and a tree.
2. Prove that a graph with at least one edge is 2-chromatic if and only if it has no circuit of odd length.
3. Prove that the chromatic number is at most 1 + d_{max}.
4. Explain the greedy colouring algorithm with an example.
5. Define the chromatic polynomial. Prove that a graph with n vertices is a tree if and only if its chromatic polynomial is λ(λ − 1)^{n−1}.
6. Show that the chromatic polynomial of K_{n} is λ(λ − 1)(λ − 2) … (λ − n + 1).
7. State and prove the decomposition theorem for chromatic polynomials. Find the chromatic polynomial of C_{4}.
8. Define matching, maximal matching, perfect matching and complete matching with examples.
9. State Hall's marriage theorem. Check whether a complete matching exists in a given bipartite graph.
10. Define a covering of a graph and write its properties.
11. State the four colour problem. State and prove the five colour theorem.
12. Show how a timetable problem is solved with graph colouring.
:::
