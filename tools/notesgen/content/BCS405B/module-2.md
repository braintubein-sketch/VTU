---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 2
title: Eulerian and Hamiltonian Graphs
syllabus: Euler graphs, Operations on graphs, Hamiltonian paths and circuits, Travelling salesman problem. Directed graphs – types of digraphs, Digraphs and binary relation. (Text: Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science) 
---

# 2.1 Euler Graphs

If a closed walk in a graph contains **every edge exactly once**, it is an **Euler line**, and the graph is an **Euler graph**. An Euler line may pass a vertex many times. We assume that an Euler graph has no isolated vertices, so it is **connected**.

**Theorem (Euler, 1736).** A connected graph G is an Euler graph **if and only if every vertex of G has an even degree**.

**Proof.** (⇒) Let G have an Euler line. Follow this closed walk. Each time it meets a vertex v, it goes in by one edge and goes out by another one. For the first vertex, the first and the last edge make the pair. All edges are used exactly once, so the edges at each vertex are divided into pairs: every degree is even.

(⇐) Let every degree be even. Start at any vertex v and walk along unused edges as long as possible. As each degree is even, we can leave every vertex that we enter, so the walk can stop only at v. This gives a closed walk h. If h contains all edges, it is the Euler line. If not, take h away. In the rest h′ all degrees are still even. As G is connected, h′ touches h at some vertex a. Start at a and make a closed walk in h′. Put it into h at the vertex a. This gives a longer closed walk. Repeat this until all edges are used.

**Open Euler line (unicursal graph).** An open walk that contains every edge exactly once is an **open Euler line**. A connected graph is **unicursal** if and only if it has **exactly two vertices of odd degree**. The walk begins at one of them and ends at the other.

**Theorem.** In a connected graph with exactly **2k odd vertices** (k ≥ 1), there are **k edge-disjoint subgraphs** that together contain all the edges, and each is a unicursal graph. So the figure can be drawn with k strokes of the pen.

**Proof.** Join the odd vertices in pairs by k new edges. Now each degree is even, and the new graph has an Euler line. Remove the k new edges (no two have a common vertex). The Euler line falls into k open walks.

:::fig Euler line with the order of its edges, an open Euler line, and a graph that needs two strokes
type: draw
size: 460 133.6
line 82.7 117.3 113.8 108.1 navy
line 122.6 97.6 125.4 56.2 navy
line 118.6 44.7 83 30.7 navy
line 67.6 30.5 32 44.5 navy
line 24.6 55.6 27.4 97 navy
line 35.7 107.9 66.8 117.1 navy
line 79.6 113.1 121 54.6 navy
line 118 47.6 32.6 47.6 navy
line 28.6 54.1 70 112.6 navy
circle 75 119.6 8 thin fill=blue
text 75 116.8 "a" center bold size=7.4
circle 122 105.6 8 thin fill=blue
text 122 102.8 "b" center bold size=7.4
circle 126 47.6 8 thin fill=blue
text 126 44.8 "c" center bold size=7.4
circle 75 27.6 8 thin fill=blue
text 75 24.8 "d" center bold size=7.4
circle 24 47.6 8 thin fill=blue
text 24 44.8 "e" center bold size=7.4
circle 28 105.6 8 thin fill=blue
text 28 102.8 "f" center bold size=7.4
text 100.5 116.7 "1" center bold size=6.8
text 131 74.5 "2" center bold size=6.8
text 103.1 28.5 "3" center bold size=6.8
text 46.9 28.5 "4" center bold size=6.8
text 19 74.5 "5" center bold size=6.8
text 49.5 116.7 "6" center bold size=6.8
text 95.6 77.5 "7" center bold size=6.8
text 75 51 "8" center bold size=6.8
text 54.4 77.5 "9" center bold size=6.8
text 75 7 "(a) Euler graph: all degrees even" center bold size=7.2
line 198 35.6 251.4 35.6 navy
line 260 43.6 260 77 navy
line 252 85.6 198.6 85.6 navy
line 190 77.6 190 44.2 navy
line 196.5 40.2 253 80.6 navy
line 253.5 40.2 197 80.6 navy
line 254.3 91.2 231.2 113.6 navy
line 195.7 91.2 218.8 113.6 navy
circle 190 35.6 8 thin fill=cream
text 190 32.8 "1" center bold size=7.4
circle 260 35.6 8 thin fill=cream
text 260 32.8 "2" center bold size=7.4
circle 260 85.6 8 thin fill=cream
text 260 82.8 "3" center bold size=7.4
circle 190 85.6 8 thin fill=cream
text 190 82.8 "4" center bold size=7.4
circle 225 119.6 8 thin fill=cream
text 225 116.8 "5" center bold size=7.4
text 225 7 "(b) unicursal: odd at 1 and 2" center bold size=7.2
line 358 107.6 411.4 107.6 navy
line 420 99.6 420 46.2 navy
line 412 37.6 358.6 37.6 navy
line 350 45.6 350 99 navy
line 355.7 101.9 413.9 43.7 navy
line 414.3 101.9 356.1 43.7 red
circle 350 107.6 8 thin fill=green
text 350 104.8 "1" center bold size=7.4
circle 420 107.6 8 thin fill=green
text 420 104.8 "2" center bold size=7.4
circle 420 37.6 8 thin fill=green
text 420 34.8 "3" center bold size=7.4
circle 350 37.6 8 thin fill=green
text 350 34.8 "4" center bold size=7.4
text 385 7 "(c) four odd vertices: 2 strokes" center bold size=7.2
:::

**Theorem.** A connected graph is an Euler graph if and only if it can be **decomposed into edge-disjoint circuits**.

**Proof.** If G is a union of edge-disjoint circuits, each circuit adds 2 to the degree of its vertices, so every degree is even. Conversely, let G be an Euler graph. From a vertex v_{1} walk on. Every vertex has at least the degree 2, so the walk must come back to an earlier vertex. This gives a circuit. Remove it. In the rest all the degrees are even. Repeat this until no edges are left.

## 2.1.1 Fleury's algorithm

It finds an Euler line in a connected graph with all degrees even:

1. Start at any vertex (at an odd vertex if there are two odd vertices).
2. Go along any unused edge, but take a **bridge** of the remaining graph only if there is no other choice. (A bridge is an edge whose removal disconnects the graph.)
3. Remove the edge that was used. Repeat step 2 until no edge is left.

:::note Example 1 (Which graphs have an Euler line?)
**Question.** For which values of n (and m) do K_{n}, C_{n}, W_{n}, Q_{n}, K_{m,n} have an Euler line? Which K_{m,n} are unicursal?

**Solution.**

| Graph | Degrees | Euler graph |
|---|---|---|
| K_{n} | n − 1 | n odd (n ≥ 3) |
| C_{n} | 2 | always |
| W_{n} | 3 on the ring, n at the centre | never |
| Q_{n} | n | n even |
| K_{m,n} | n for m vertices, m for n vertices | m and n both even |

Unicursal: exactly two odd vertices. So **K_{2,n} with n odd** (two vertices have the odd degree n, the others 2) and K_{1,1}.
:::

:::note Example 2 (Find an Euler line)
**Question.** A graph has the vertices a, b, c, d, e, f and the edges ab, bc, ca, cd, de, ec, ef, fa, ae. Is it an Euler graph? Is it unicursal? Write the walk.

**Solution.** Degrees: a: ab, ca, fa, ae = 4; b: 2; c: bc, ca, cd, ec = 4; d: 2; e: de, ec, ef, ae = 4; f: 2. All are even and the graph is connected: it is an **Euler graph**.

An Euler line: **a b c d e f a c e a**. It uses ab, bc, cd, de, ef, fa, ac, ce, ea: all 9 edges, each once.
:::

:::note Example 3 (The bridges again)
**Question.** In the Königsberg graph the degrees are 3, 3, 3, 5. (a) How many strokes are needed to draw it? (b) Which bridges must be added for a closed walk?

**Solution.**

(a) There are 2k = 4 odd vertices, so k = **2** strokes.

(b) Join the odd vertices in pairs with **two new bridges**, for example one between the first two land areas and one between the other two. Then all degrees are even. With **one** new bridge there are two odd vertices, and an open Euler line is possible.
:::

# 2.2 Operations on Graphs

Let G_{1} = (V_{1}, E_{1}) and G_{2} = (V_{2}, E_{2}).

| Operation | Result |
|---|---|
| **Union** G_{1} ∪ G_{2} | Vertices V_{1} ∪ V_{2}, edges E_{1} ∪ E_{2} |
| **Intersection** G_{1} ∩ G_{2} | Only the common vertices and the common edges |
| **Ring sum** G_{1} ⊕ G_{2} | Vertices V_{1} ∪ V_{2}; the edges that are in G_{1} **or** in G_{2}, but **not in both** |
| **Decomposition** | G is decomposed into g_{1} and g_{2} if g_{1} ∪ g_{2} = G and g_{1} ∩ g_{2} is a null graph (each edge is in exactly one of them) |
| **Deletion of a vertex** G − v | v and **all the edges** incident with v are removed |
| **Deletion of an edge** G − e | Only the edge is removed; its end vertices stay |
| **Fusion** of a and b | a and b become one vertex; every edge that was incident with a or b is now incident with the new vertex |
| **Complement** G̅ | The same vertices; two vertices are joined if and only if they are **not** joined in G |

- All three operations ∪, ∩, ⊕ are commutative.
- If the graphs are edge-disjoint, then G_{1} ⊕ G_{2} = G_{1} ∪ G_{2}, and G_{1} ∩ G_{2} is a null graph. G ⊕ G is a null graph.
- If g is a subgraph of G, then G ⊕ g = **G − g**, the **complement of g in G**.
- A simple graph with n vertices and e edges: its complement has **n(n − 1)/2 − e** edges. A graph that is isomorphic to its complement is **self-complementary**.

:::fig Union, intersection and ring sum of two graphs (the common edges are ac and cd)
type: draw
size: 460 88.2
line 48.6 75.6 70.8 75.6 navy
line 78 69 78 38.8 navy
line 71.4 31.6 49.2 31.6 navy
line 42 38.2 42 68.4 navy
line 46.2 70.5 73.4 37.2 navy
circle 42 75.6 6.6 thin fill=blue
text 42 72.8 "a" center bold size=6.8
circle 78 75.6 6.6 thin fill=blue
text 78 72.8 "b" center bold size=6.8
circle 78 31.6 6.6 thin fill=blue
text 78 28.8 "c" center bold size=6.8
circle 42 31.6 6.6 thin fill=blue
text 42 28.8 "d" center bold size=6.8
text 54 7 "G_{1}" center bold size=7.2
line 136.2 70.5 163.4 37.2 navy
line 161.4 31.6 139.2 31.6 navy
line 127.3 36.3 115.1 48.5 navy
line 114.7 58.3 126.9 70.5 navy
circle 132 75.6 6.6 thin fill=green
text 132 72.8 "a" center bold size=6.8
circle 168 31.6 6.6 thin fill=green
text 168 28.8 "c" center bold size=6.8
circle 132 31.6 6.6 thin fill=green
text 132 28.8 "d" center bold size=6.8
circle 110 53.6 6.6 thin fill=green
text 110 50.8 "e" center bold size=6.8
text 144 7 "G_{2}" center bold size=7.2
line 228.6 75.6 250.8 75.6 navy
line 258 69 258 38.8 navy
line 251.4 31.6 229.2 31.6 navy
line 222 38.2 222 68.4 navy
line 226.2 70.5 253.4 37.2 navy
line 217.3 36.3 205.1 48.5 navy
line 204.7 58.3 216.9 70.5 navy
circle 222 75.6 6.6 thin fill=cream
text 222 72.8 "a" center bold size=6.8
circle 258 75.6 6.6 thin fill=cream
text 258 72.8 "b" center bold size=6.8
circle 258 31.6 6.6 thin fill=cream
text 258 28.8 "c" center bold size=6.8
circle 222 31.6 6.6 thin fill=cream
text 222 28.8 "d" center bold size=6.8
circle 200 53.6 6.6 thin fill=cream
text 200 50.8 "e" center bold size=6.8
text 234 7 "G_{1} ∪ G_{2}" center bold size=7.2
line 316.2 70.5 343.4 37.2 navy
line 341.4 31.6 319.2 31.6 navy
circle 312 75.6 6.6 thin fill=pink
text 312 72.8 "a" center bold size=6.8
circle 348 31.6 6.6 thin fill=pink
text 348 28.8 "c" center bold size=6.8
circle 312 31.6 6.6 thin fill=pink
text 312 28.8 "d" center bold size=6.8
text 324 7 "G_{1} ∩ G_{2}" center bold size=7.2
line 408.6 75.6 430.8 75.6 navy
line 438 69 438 38.8 navy
line 402 38.2 402 68.4 navy
line 397.3 36.3 385.1 48.5 navy
line 384.7 58.3 396.9 70.5 navy
circle 402 75.6 6.6 thin fill=lav
text 402 72.8 "a" center bold size=6.8
circle 438 75.6 6.6 thin fill=lav
text 438 72.8 "b" center bold size=6.8
circle 438 31.6 6.6 thin fill=lav
text 438 28.8 "c" center bold size=6.8
circle 402 31.6 6.6 thin fill=lav
text 402 28.8 "d" center bold size=6.8
circle 380 53.6 6.6 thin fill=lav
text 380 50.8 "e" center bold size=6.8
text 414 7 "G_{1} ⊕ G_{2}" center bold size=7.2
:::

:::note Example 4 (Union, intersection, ring sum)
**Question.** G_{1} has the vertices a, b, c, d and the edges ab, bc, cd, da, ac. G_{2} has the vertices a, c, d, e and the edges ac, cd, de, ea. Find the union, the intersection and the ring sum.

**Solution.**

**G_{1} ∪ G_{2}:** vertices a, b, c, d, e; edges ab, bc, cd, da, ac, de, ea.

**G_{1} ∩ G_{2}:** vertices a, c, d; edges cd, ac.

**G_{1} ⊕ G_{2}:** vertices a, b, c, d, e; edges ab, bc, da, de, ea.
:::

:::note Example 5 (Self-complementary graphs)
**Question.** Show that a self-complementary graph has 4k or 4k + 1 vertices. Show that C_{5} is self-complementary.

**Solution.** G and its complement have the same number of edges and together n(n − 1)/2. So e = n(n − 1)/4, and 4 divides n(n − 1). One of n and n − 1 is odd, so 4 divides n or n − 1: **n = 4k or n = 4k + 1**.

C_{5} with the vertices 1, 2, 3, 4, 5: the complement has the edges 13, 35, 52, 24, 41. This is the circuit 1 3 5 2 4 1, again a C_{5}. So **C_{5} is self-complementary**.
:::

# 2.3 Hamiltonian Paths and Circuits

A **Hamiltonian circuit** is a circuit that passes through **every vertex exactly once** (and comes back to the start). If one edge is removed from it, a **Hamiltonian path** is left. A graph with a Hamiltonian circuit is a **Hamiltonian graph**. The name comes from **W. R. Hamilton** (1859) and his puzzle on the 20 corners of a dodecahedron.

- A Hamiltonian circuit in a graph with n vertices has exactly **n edges**, and a Hamiltonian path has **n − 1 edges**.
- Not every connected graph has a Hamiltonian circuit. Self-loops and parallel edges do not help.
- **No simple test** (necessary and sufficient) is known, unlike for Euler graphs.

**Theorem (Dirac, 1952).** A simple graph with n ≥ 3 vertices in which **every vertex has the degree at least n/2** has a Hamiltonian circuit.

**Theorem (Ore, 1960).** If **d(u) + d(v) ≥ n** for every pair of vertices u, v that are not adjacent (n ≥ 3), the graph has a Hamiltonian circuit.

These conditions are **sufficient but not necessary**: C_{6} is Hamiltonian, although each degree is 2 < 3.

**Theorem.** In a complete graph with n vertices, n odd and n ≥ 3, there are **(n − 1)/2 edge-disjoint Hamiltonian circuits**.

**Proof.** K_{n} has n(n − 1)/2 edges and each Hamiltonian circuit has n edges, so there are at most (n − 1)/2. They can be found like this: put the vertex 1 in the centre of a circle and the vertices 2, 3, …, n on the circle. Draw the zigzag circuit 1 2 3 n 4 (n − 1) … 1. Turn the zigzag by 360°/(n − 1), 2 × 360°/(n − 1), … Each turn gives a new circuit that has no edge in common with the earlier ones, in all (n − 1)/2 circuits.

**Number of different Hamiltonian circuits in K_{n}: (n − 1)!/2.**

**Useful necessary conditions:**

1. Every vertex has the degree at least 2. At a vertex of degree 2 both edges must be used.
2. If k vertices are removed from a Hamiltonian graph, at most k components are left.
3. A bipartite graph can be Hamiltonian only if |V_{1}| = |V_{2}|. K_{m,n} is Hamiltonian if and only if **m = n ≥ 2**.

:::fig Hamiltonian circuits and a Hamiltonian path (thick lines; the second circuit in (b) is red)
type: draw
size: 460 135.6
line 35 37.6 74.4 37.6 thick
line 26 46.6 26 86 navy
line 32.6 43.7 42.9 53.1 thick
line 84 46.6 84 86 thick
line 90.6 43.7 100.9 53.1 navy
line 35 95.6 74.4 95.6 thick
line 32.6 101.7 42.9 111.1 thick
line 90.6 101.7 100.9 111.1 navy
line 59 59.6 98.4 59.6 thick
line 50 68.6 50 108 navy
line 108 68.6 108 108 thick
line 59 117.6 98.4 117.6 thick
circle 26 37.6 9 thin fill=blue
text 26 34.8 "000" center bold size=6
circle 84 37.6 9 thin fill=blue
text 84 34.8 "001" center bold size=6
circle 26 95.6 9 thin fill=blue
text 26 92.8 "010" center bold size=6
circle 84 95.6 9 thin fill=blue
text 84 92.8 "011" center bold size=6
circle 50 59.6 9 thin fill=blue
text 50 56.8 "100" center bold size=6
circle 108 59.6 9 thin fill=blue
text 108 56.8 "101" center bold size=6
circle 50 117.6 9 thin fill=blue
text 50 114.8 "110" center bold size=6
circle 108 117.6 9 thin fill=blue
text 108 114.8 "111" center bold size=6
text 66 7 "(a) cube: a Hamiltonian circuit" center bold size=7.2
line 228.5 116.9 256.9 96.3 thick
line 261.4 83.6 250.5 50.2 thick
line 239.9 42 204.7 42 thick
line 193.7 49.6 182.8 83 thick
line 186.6 95.9 215 116.5 thick
line 224.5 114 245.2 50.2 red
line 241.4 46.7 187.1 86.1 red
line 188.2 91.2 255.2 91.2 red
line 257.4 86.5 203.1 47.1 red
line 198.6 49.6 219.3 113.4 red
circle 222 121.6 8 thin fill=cream
text 222 118.8 "1" center bold size=7.4
circle 263.8 91.2 8 thin fill=cream
text 263.8 88.4 "2" center bold size=7.4
circle 247.9 42 8 thin fill=cream
text 247.9 39.2 "3" center bold size=7.4
circle 196.1 42 8 thin fill=cream
text 196.1 39.2 "4" center bold size=7.4
circle 180.2 91.2 8 thin fill=cream
text 180.2 88.4 "5" center bold size=7.4
text 222 7 "(b) K_{5}: two edge-disjoint circuits" center bold size=7.2
line 347.4 98 332.8 55.7 thick
line 353.7 98.5 376 55.2 thick
line 356.5 100.9 423 52.6 navy
line 403.5 100.9 337 52.6 navy
line 406.3 98.5 384 55.2 thick
line 412.6 98 427.2 55.7 thick
circle 350 105.6 8 thin fill=blue
text 350 102.8 "a" center bold size=7.4
circle 410 105.6 8 thin fill=blue
text 410 102.8 "b" center bold size=7.4
circle 330 47.6 8 thin fill=green
text 330 44.8 "1" center bold size=7.4
circle 380 47.6 8 thin fill=green
text 380 44.8 "2" center bold size=7.4
circle 430 47.6 8 thin fill=green
text 430 44.8 "3" center bold size=7.4
text 382 7 "(c) K_{2,3}: only a path" center bold size=7.2
:::

:::note Example 6 (Hamiltonian or not?)
**Question.** (a) Show that Q_{3} (the cube) is Hamiltonian. (b) Show that K_{2,3} has a Hamiltonian path but no Hamiltonian circuit. (c) A simple graph has 8 vertices of degree 4. Is it Hamiltonian?

**Solution.**

(a) 000 → 001 → 011 → 010 → 110 → 111 → 101 → 100 → 000. Each step changes one bit and all 8 vertices occur once. So it is **Hamiltonian** (this is a Gray code).

(b) Let the sets be {a, b} and {1, 2, 3}. The path 1 a 2 b 3 contains all vertices: a **Hamiltonian path**. A circuit must go from one set to the other and back, so it would need the same number of vertices in both sets; 2 ≠ 3: **no circuit**.

(c) n/2 = 4 and each degree is 4 ≥ 4. By Dirac's theorem the graph **is Hamiltonian**.
:::

:::note Example 7 (Euler and Hamilton compared)
**Question.** Give an example of a graph that is (a) both Eulerian and Hamiltonian, (b) Eulerian but not Hamiltonian, (c) Hamiltonian but not Eulerian, (d) neither.

**Solution.**

(a) **C_{5}** or K_{5}: all degrees even and a circuit through all vertices.

(b) **Two triangles with one common vertex:** the degrees are 2, 2, 2, 2, 4, but the common vertex would have to be passed twice.

(c) **K_{4}:** all degrees are 3, but 1 2 3 4 1 is a Hamiltonian circuit.

(d) **K_{2,3}** (two vertices of degree 3; see the last example), or any tree with more than one edge.
:::

| Point | Euler line | Hamiltonian circuit |
|---|---|---|
| Passes exactly once through | every **edge** | every **vertex** |
| Test | All degrees even (easy) | No simple test is known |
| Number of edges used | e | n |
| Algorithm | Fleury, fast | Search, slow (NP-complete) |
| Typical use | Street sweeping, drawing in one stroke | Visiting all cities, board drilling |

# 2.4 The Travelling Salesman Problem

A salesman must visit n cities, each **exactly once**, and return to the first city. The distances are known. **Which route is the shortest?** In graph language: find a **Hamiltonian circuit of the smallest total weight** in a complete weighted graph.

- There are **(n − 1)!/2** different routes: 12 for n = 5, 181,440 for n = 10, about 6.1 × 10^{16} for n = 20. So trying all routes is possible only for small n.
- No fast algorithm is known that always finds the best route (the problem is NP-hard).
- **Approximate methods** give a good route quickly.

**Nearest neighbour method:** start at any city. Go always to the **nearest city that was not visited**. From the last city go back to the start. Try every start and take the best route.

:::note Example 8 (Five cities)
**Question.** Find a route with the nearest neighbour method from A, and the best route, for these distances.

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **A** | – | 7 | 6 | 10 | 13 |
| **B** | 7 | – | 7 | 10 | 10 |
| **C** | 6 | 7 | – | 5 | 9 |
| **D** | 10 | 10 | 5 | – | 6 |
| **E** | 13 | 10 | 9 | 6 | – |

**Solution.** **Nearest neighbour from A:** A → C (6) → D (5) → E (6) → B (10) → A (7). Total = 6 + 5 + 6 + 10 + 7 = **34**.

**All routes:** there are 4!/2 = 12 routes. Their lengths are:

| Route | Length | Route | Length |
|---|---|---|---|
| A B C D E A | 38 | A C B D E A | 42 |
| A B C E D A | 39 | A C B E D A | 39 |
| A B D C E A | 44 | A C D B E A | 44 |
| A B D E C A | 38 | A C E B D A | 45 |
| A B E C D A | 41 | A D B C E A | 49 |
| A B E D C A | **34** | A D C B E A | 45 |

The best route is **A B E D C A with the length 34**. It is the route of the nearest neighbour method in the other direction. Here the method found the best route, but this is **not always so**.
:::

:::fig Travelling salesman problem: the route A C D E B A (thick) has the length 34
type: draw
size: 460 130.3
line 117.3 110 153.6 83.6 thick
line 158.6 69.4 144.7 26.7 thick
line 132.7 17.6 87.9 17.6 thick
line 75.5 26.2 61.6 68.9 thick
line 65.9 83.3 102.2 109.7 thick
circle 110 115.3 9 thin fill=blue
text 110 112.5 "A" center bold size=7.8
circle 161.4 78 9 thin fill=blue
text 161.4 75.2 "B" center bold size=7.8
circle 141.7 17.6 9 thin fill=blue
text 141.7 14.8 "E" center bold size=7.8
circle 78.3 17.6 9 thin fill=blue
text 78.3 14.8 "D" center bold size=7.8
circle 58.6 78 9 thin fill=blue
text 58.6 75.2 "C" center bold size=7.8
line 112.8 106.7 138.8 26.7 dash
line 107.2 106.7 81.2 26.7 dash
line 154.1 72.7 86 23.3 dash
line 152.4 78 68.2 78 dash
line 134.5 22.9 66.4 72.3 dash
circle 110 115.3 9 thin fill=blue
text 110 112.5 "A" center bold size=7.8
circle 161.4 78 9 thin fill=blue
text 161.4 75.2 "B" center bold size=7.8
circle 141.7 17.6 9 thin fill=blue
text 141.7 14.8 "E" center bold size=7.8
circle 78.3 17.6 9 thin fill=blue
text 78.3 14.8 "D" center bold size=7.8
circle 58.6 78 9 thin fill=blue
text 58.6 75.2 "C" center bold size=7.8
text 140.4 100.5 "7" center bold size=7.4
text 159.2 42.7 "10" center bold size=7.4
text 110 7 "6" center bold size=7.4
text 60.8 42.7 "5" center bold size=7.4
text 79.6 100.5 "6" center bold size=7.4
text 116.7 69.5 "13" center size=6.6
text 103.3 69.5 "10" center size=6.6
text 134.6 63.3 "10" center size=6.6
text 110 81.4 "7" center size=6.6
text 80 52.4 "9" center size=6.6
text 220 102.7 "Start at A" left bold size=7.4
text 290 102.7 "nearest city: C (6)" left size=7.4
text 220 84.7 "From C" left bold size=7.4
text 290 84.7 "nearest: D (5)" left size=7.4
text 220 66.7 "From D" left bold size=7.4
text 290 66.7 "nearest: E (6)" left size=7.4
text 220 48.7 "From E" left bold size=7.4
text 290 48.7 "only B is left (10)" left size=7.4
text 220 30.7 "From B" left bold size=7.4
text 290 30.7 "back to A (7)" left size=7.4
text 220 8.7 "Total: 6 + 5 + 6 + 10 + 7 = 34" left bold size=7.8
:::

# 2.5 Directed Graphs

A **directed graph (digraph)** G = (V, E) has vertices and **directed edges**: each edge goes from an **initial vertex** v_{i} to a **terminal vertex** v_{j}. One-way streets, flow charts, links between web pages and electrical networks with current directions are digraphs.

- **Out-degree d^{+}(v):** the number of edges that go **out of** v.
- **In-degree d^{−}(v):** the number of edges that come **into** v. A self-loop adds 1 to each.
- **Σ d^{+}(v) = Σ d^{−}(v) = e**, because each edge has one initial and one terminal vertex.
- A vertex with d^{−} = 0 is a **source**, and one with d^{+} = 0 is a **sink**. d^{+} = d^{−} = 0: isolated.

Two digraphs are **isomorphic** if the undirected graphs are isomorphic **and the directions agree**.

## 2.5.1 Types of digraphs

| Type | Meaning |
|---|---|
| **Simple digraph** | No self-loops and no parallel edges (two edges with the same direction between the same vertices) |
| **Asymmetric digraph** | At most one directed edge between each pair of vertices; self-loops are allowed |
| **Symmetric digraph** | For each edge (a, b) there is also the edge (b, a) |
| **Complete symmetric digraph** | Simple; exactly one edge from each vertex to every other vertex: n(n − 1) edges |
| **Complete asymmetric digraph (tournament)** | Exactly one edge between each pair of vertices: n(n − 1)/2 edges |
| **Balanced (isograph)** | d^{+}(v) = d^{−}(v) at every vertex |
| **Regular digraph** | Balanced, and all vertices have the same in- and out-degree |

:::fig Types of digraphs: in the balanced digraph the in-degree equals the out-degree at every vertex
type: draw
size: 460 94.6
circle 24 81.6 7 thin fill=blue
text 24 78.8 "1" center bold size=6.8
circle 80 81.6 7 thin fill=blue
text 80 78.8 "2" center bold size=6.8
circle 80 29.6 7 thin fill=blue
text 80 26.8 "3" center bold size=6.8
circle 24 29.6 7 thin fill=blue
text 24 26.8 "4" center bold size=6.8
arrow 31 81.6 72.4 81.6 navy
arrow 80 74.6 80 37.2 navy
arrow 29.1 76.8 74.4 34.8 navy
arrow 31 29.6 72.4 29.6 navy
text 52 7 "asymmetric" center bold size=7.2
circle 138 81.6 7 thin fill=green
text 138 78.8 "1" center bold size=6.8
circle 194 81.6 7 thin fill=green
text 194 78.8 "2" center bold size=6.8
circle 194 29.6 7 thin fill=green
text 194 26.8 "3" center bold size=6.8
circle 138 29.6 7 thin fill=green
text 138 26.8 "4" center bold size=6.8
pline 145.0 83.4 146.4 83.6 147.8 83.9 149.2 84.2 150.6 84.4 152.0 84.6 153.4 84.8 154.8 85 156.2 85.1 157.6 85.2 159.0 85.4 160.4 85.4 161.8 85.5 163.2 85.6 164.6 85.6 166.0 85.6 167.4 85.6 168.8 85.6 170.2 85.5 171.6 85.4 173.0 85.4 174.4 85.2 175.8 85.1 177.2 85 178.6 84.8 180.0 84.6 181.4 84.4 182.8 84.2 184.2 83.9 navy
arrow 181.4 84.4 185.6 83.6 navy
pline 187.0 79.8 185.6 79.6 184.2 79.3 182.8 79 181.4 78.8 180.0 78.6 178.6 78.4 177.2 78.2 175.8 78.1 174.4 78 173.0 77.8 171.6 77.8 170.2 77.7 168.8 77.6 167.4 77.6 166.0 77.6 164.6 77.6 163.2 77.6 161.8 77.7 160.4 77.8 159.0 77.8 157.6 78 156.2 78.1 154.8 78.2 153.4 78.4 152.0 78.6 150.6 78.8 149.2 79 147.8 79.3 navy
arrow 150.6 78.8 146.4 79.6 navy
pline 196.0 73.8 196.3 72.5 196.6 71.2 196.8 69.9 197.0 68.6 197.2 67.3 197.4 66 197.5 64.7 197.6 63.4 197.8 62.1 197.8 60.8 197.9 59.5 198.0 58.2 198.0 56.9 198.0 55.6 198.0 54.3 198.0 53 197.9 51.7 197.8 50.4 197.8 49.1 197.6 47.8 197.5 46.5 197.4 45.2 197.2 43.9 197.0 42.6 196.8 41.3 196.6 40 196.3 38.7 navy
arrow 196.8 41.3 196 37.4 navy
pline 192.0 37.4 191.7 38.7 191.4 40 191.2 41.3 191.0 42.6 190.8 43.9 190.6 45.2 190.5 46.5 190.4 47.8 190.2 49.1 190.2 50.4 190.1 51.7 190.0 53 190.0 54.3 190.0 55.6 190.0 56.9 190.0 58.2 190.1 59.5 190.2 60.8 190.2 62.1 190.4 63.4 190.5 64.7 190.6 66 190.8 67.3 191.0 68.6 191.2 69.9 191.4 71.2 191.7 72.5 navy
arrow 191.2 69.9 192 73.8 navy
pline 187.0 27.8 185.6 27.6 184.2 27.3 182.8 27 181.4 26.8 180.0 26.6 178.6 26.4 177.2 26.2 175.8 26.1 174.4 26 173.0 25.8 171.6 25.8 170.2 25.7 168.8 25.6 167.4 25.6 166.0 25.6 164.6 25.6 163.2 25.6 161.8 25.7 160.4 25.8 159.0 25.8 157.6 26 156.2 26.1 154.8 26.2 153.4 26.4 152.0 26.6 150.6 26.8 149.2 27 147.8 27.3 navy
arrow 150.6 26.8 146.4 27.6 navy
pline 145.0 31.4 146.4 31.6 147.8 31.9 149.2 32.2 150.6 32.4 152.0 32.6 153.4 32.8 154.8 33 156.2 33.1 157.6 33.2 159.0 33.4 160.4 33.4 161.8 33.5 163.2 33.6 164.6 33.6 166.0 33.6 167.4 33.6 168.8 33.6 170.2 33.5 171.6 33.4 173.0 33.4 174.4 33.2 175.8 33.1 177.2 33 178.6 32.8 180.0 32.6 181.4 32.4 182.8 32.2 184.2 31.9 navy
arrow 181.4 32.4 185.6 31.6 navy
text 166 7 "symmetric" center bold size=7.2
circle 252 81.6 7 thin fill=cream
text 252 78.8 "1" center bold size=6.8
circle 308 81.6 7 thin fill=cream
text 308 78.8 "2" center bold size=6.8
circle 308 29.6 7 thin fill=cream
text 308 26.8 "3" center bold size=6.8
circle 252 29.6 7 thin fill=cream
text 252 26.8 "4" center bold size=6.8
arrow 259 81.6 300.4 81.6 navy
arrow 308 74.6 308 37.2 navy
arrow 301 29.6 259.6 29.6 navy
arrow 252 74.6 252 37.2 navy
arrow 257.1 76.8 302.4 34.8 navy
arrow 257.1 34.4 302.4 76.4 navy
text 280 7 "tournament" center bold size=7.2
circle 366 81.6 7 thin fill=pink
text 366 78.8 "1" center bold size=6.8
circle 422 81.6 7 thin fill=pink
text 422 78.8 "2" center bold size=6.8
circle 422 29.6 7 thin fill=pink
text 422 26.8 "3" center bold size=6.8
circle 366 29.6 7 thin fill=pink
text 366 26.8 "4" center bold size=6.8
arrow 373 81.6 414.4 81.6 navy
arrow 422 74.6 422 37.2 navy
arrow 415 29.6 373.6 29.6 navy
arrow 366 36.6 366 74 navy
text 394 7 "balanced" center bold size=7.2
:::

## 2.5.2 Connectedness

- **Directed walk, path, circuit:** all the edges have the direction of travel. A **semipath** ignores the directions.
- **Strongly connected:** there is a directed path from **every vertex to every other** vertex.
- **Weakly connected:** the undirected graph is connected, but the digraph is not strongly connected.
- A maximal strongly connected part is a **strong component (fragment)**. If each of them is shrunk to one vertex, we get the **condensation** of G. It has no directed circuit.

**Euler digraph.** A closed directed walk that contains every edge exactly once is a directed Euler line.

**Theorem.** A connected digraph is an Euler digraph **if and only if it is balanced: d^{+}(v) = d^{−}(v) for every vertex**.

**Proof.** (⇒) Follow the directed Euler line. At each passage through a vertex v it uses one incoming edge and one outgoing edge, and each edge is used exactly once. So d^{+}(v) = d^{−}(v). (⇐) Let G be balanced. Start at any vertex v and walk along unused edges in their direction. Whenever we enter a vertex other than v, there is an unused outgoing edge, so the walk can stop only at v. If some edges are left, they again form a balanced digraph. As G is connected, one of them leaves a vertex of the walk. Make a second closed walk from there and put it into the first one. Repeat this until all the edges are used.

:::note Example 9 (Degrees and connectedness)
**Question.** A digraph has the vertices 1, 2, 3, 4, 5 and the edges (1, 2), (2, 3), (3, 1), (3, 4), (4, 5), (5, 4). Find the in- and out-degrees. Is it strongly connected? Find the strong components. Is it an Euler digraph?

**Solution.**

| Vertex | 1 | 2 | 3 | 4 | 5 | Sum |
|---|---|---|---|---|---|---|
| Out-degree | 1 | 1 | 2 | 1 | 1 | 6 |
| In-degree | 1 | 1 | 1 | 2 | 1 | 6 |

From 4 we can reach only 5 and 4, not 1. So it is **not strongly connected**, but weakly connected. Strong components: **{1, 2, 3} and {4, 5}**. d^{+}(3) ≠ d^{−}(3), so it is **not** an Euler digraph. With the additional edge (4, 3) it would be balanced and strongly connected.
:::

:::note Example 10 (The teleprinter problem)
**Question.** Find a circular sequence of 0s and 1s, as long as possible, in which no group of 3 consecutive bits occurs twice.

**Solution.** There are 2³ = 8 groups of 3 bits, so the length is at most 8. Draw a digraph with the 4 vertices 00, 01, 10, 11 (all groups of 2 bits). From each vertex ab draw two edges: the edge ab0 to the vertex b0, and the edge ab1 to the vertex b1. Each vertex has the in-degree 2 and the out-degree 2, and the digraph is connected. So it has a directed Euler line with all 8 edges:

000, 001, 011, 111, 110, 101, 010, 100

The first bits of these edges give the sequence **0 0 0 1 1 1 0 1** (written on a circle). All 8 groups occur exactly once. In general, groups of r bits give a sequence of length 2^{r}.
:::

:::fig The digraph of the teleprinter problem: a directed Euler line gives the sequence
type: draw
size: 460 128.6
circle 50 67.6 11 thin fill=blue
text 50 64.8 "00" center bold size=7.8
circle 130 111.6 11 thin fill=blue
text 130 108.8 "01" center bold size=7.8
circle 130 23.6 11 thin fill=blue
text 130 20.8 "10" center bold size=7.8
circle 210 67.6 11 thin fill=blue
text 210 64.8 "11" center bold size=7.8
arrow 59.6 72.9 119.8 106 navy
arrow 139.6 106.3 199.8 73.2 navy
arrow 200.4 62.3 140.2 29.2 navy
arrow 120.4 28.9 60.2 62 navy
pline 132.6 100.6 133.1 98.4 133.5 96.2 133.8 94 134.2 91.8 134.5 89.6 134.8 87.4 135.0 85.2 135.3 83 135.5 80.8 135.6 78.6 135.8 76.4 135.9 74.2 135.9 72 136.0 69.8 136.0 67.6 136.0 65.4 135.9 63.2 135.9 61 135.8 58.8 135.6 56.6 135.5 54.4 135.3 52.2 135.0 50 134.8 47.8 134.5 45.6 134.2 43.4 133.8 41.2 133.5 39 navy
arrow 134.2 43.4 133.1 36.8 navy
pline 127.4 34.6 126.9 36.8 126.5 39 126.2 41.2 125.8 43.4 125.5 45.6 125.2 47.8 125.0 50 124.7 52.2 124.5 54.4 124.4 56.6 124.2 58.8 124.1 61 124.1 63.2 124.0 65.4 124.0 67.6 124.0 69.8 124.1 72 124.1 74.2 124.2 76.4 124.4 78.6 124.5 80.8 124.7 83 125.0 85.2 125.2 87.4 125.5 89.6 125.8 91.8 126.2 94 126.5 96.2 navy
arrow 125.8 91.8 126.9 98.4 navy
pline 40.5 71.3 39.7 72.2 38.9 73.1 37.9 73.7 36.8 74.2 35.6 74.5 34.4 74.6 33.2 74.5 32.0 74.1 30.9 73.6 30.0 72.9 29.1 72.1 28.4 71.1 27.9 70 27.6 68.8 27.5 67.6 27.6 66.4 27.9 65.2 28.4 64.1 29.1 63.1 30.0 62.3 30.9 61.6 32.0 61.1 33.2 60.7 34.4 60.6 35.6 60.7 36.8 61 37.9 61.5 38.9 62.1 39.7 63 navy
arrow 38.9 62.1 40.5 63.9 navy
pline 219.5 63.9 220.3 63 221.1 62.1 222.1 61.5 223.2 61 224.4 60.7 225.6 60.6 226.8 60.7 228.0 61.1 229.1 61.6 230.0 62.3 230.9 63.1 231.6 64.1 232.1 65.2 232.4 66.4 232.5 67.6 232.4 68.8 232.1 70 231.6 71.1 230.9 72.1 230.0 72.9 229.1 73.6 228.0 74.1 226.8 74.5 225.6 74.6 224.4 74.5 223.2 74.2 222.1 73.7 221.1 73.1 220.3 72.2 navy
arrow 221.1 73.1 219.5 71.3 navy
text 20 83 "000" center size=7
text 82 96 "001" right size=7
text 178 96 "011" left size=7
text 240 83 "111" center size=7
text 178 34 "110" left size=7
text 82 34 "100" right size=7
text 146 65 "010" left size=7
text 114 65 "101" right size=7
circle 360 67.6 36 dash
circle 360 103.6 8 thin fill=cream
text 360 101 "0" center bold size=7.8
circle 385.5 93.1 8 thin fill=cream
text 385.5 90.5 "0" center bold size=7.8
circle 396 67.6 8 thin fill=cream
text 396 65 "0" center bold size=7.8
circle 385.5 42.1 8 thin fill=cream
text 385.5 39.5 "1" center bold size=7.8
circle 360 31.6 8 thin fill=cream
text 360 29 "1" center bold size=7.8
circle 334.5 42.1 8 thin fill=cream
text 334.5 39.5 "1" center bold size=7.8
circle 324 67.6 8 thin fill=cream
text 324 65 "0" center bold size=7.8
circle 334.5 93.1 8 thin fill=cream
text 334.5 90.5 "1" center bold size=7.8
text 360 71 "read" center size=7
text 360 61 "clockwise" center size=7
text 360 7 "the sequence 0 0 0 1 1 1 0 1" center bold size=7.2
:::

# 2.6 Digraphs and Binary Relations

A **binary relation R** on a set X = {x_{1}, x_{2}, …, x_{n}} can be drawn as a digraph: the vertices are the elements of X, and there is an edge from x_{i} to x_{j} **if and only if x_{i} R x_{j}**. So every binary relation on a finite set gives a digraph without parallel edges, and every digraph without parallel edges defines a binary relation.

| Property of the relation | In the digraph | In the adjacency matrix |
|---|---|---|
| **Reflexive** (x R x for all x) | A self-loop at every vertex | All diagonal entries are 1 |
| **Symmetric** (x R y ⇒ y R x) | A symmetric digraph | The matrix is symmetric |
| **Antisymmetric** | Never two opposite edges between different vertices | x_{ij} and x_{ji} are not both 1 for i ≠ j |
| **Transitive** (x R y, y R z ⇒ x R z) | For each directed path of two edges there is also the direct edge | Where X² has a nonzero entry, X has a 1 |
| **Equivalence** | Each component is a complete symmetric digraph with self-loops | Blocks of 1s along the diagonal (after sorting) |

**Relation matrix:** the n × n matrix with the entry 1 in the place (i, j) if x_{i} R x_{j}, and 0 otherwise. It is the **adjacency matrix** of the digraph.

:::note Example 11 (A relation as a digraph)
**Question.** On X = {3, 4, 7, 5, 8} define x R y by "x is greater than y". Draw the digraph, write the matrix, and give its properties. What does the relation "x ≡ y (mod 2)" give on the same set?

**Solution.** "Greater than": the edges go from the larger to the smaller number: 4→3, 5→3, 5→4, 7→3, 7→4, 7→5, 8→3, 8→4, 8→5, 8→7: 10 edges.

| > | 3 | 4 | 5 | 7 | 8 |
|---|---|---|---|---|---|
| **3** | 0 | 0 | 0 | 0 | 0 |
| **4** | 1 | 0 | 0 | 0 | 0 |
| **5** | 1 | 1 | 0 | 0 | 0 |
| **7** | 1 | 1 | 1 | 0 | 0 |
| **8** | 1 | 1 | 1 | 1 | 0 |

It is **transitive and antisymmetric**, not reflexive, not symmetric. There is exactly one edge between each pair, so the digraph is a **complete asymmetric digraph**.

"x ≡ y (mod 2)" is an **equivalence relation**. Its digraph has two components: {3, 5, 7} and {4, 8}. Each is a complete symmetric digraph with a self-loop at each vertex.
:::

:::note Common mistakes in this module
- Mixing up Euler (every edge once) and Hamilton (every vertex once).
- Testing only the degrees for an Euler line. The graph must also be connected.
- Concluding "not Hamiltonian" because Dirac's condition fails. It is only a sufficient condition.
- Removing the end vertices when an edge is deleted. Only the edge goes.
- Keeping common edges in the ring sum. They are left out.
- Believing that the nearest neighbour method always gives the shortest route.
- Forgetting the way back to the first city in the travelling salesman problem.
- Calling a weakly connected digraph strongly connected.
:::

# 2.7 Practice (with answers)

:::panel
1. Is K_{7} an Euler graph? **Answer:** Yes, each degree is 6
2. How many strokes are needed to draw K_{4}? **Answer:** 2 (four odd vertices)
3. How many edges has a Hamiltonian circuit in K_{12}? **Answer:** 12
4. How many edge-disjoint Hamiltonian circuits has K_{11}? **Answer:** 5
5. How many different Hamiltonian circuits has K_{6}? **Answer:** 5!/2 = 60
6. A simple graph has 9 vertices and 15 edges. How many edges has its complement? **Answer:** 21
7. What is the ring sum of a graph with itself? **Answer:** A null graph
8. How many edges has a complete symmetric digraph with 6 vertices? **Answer:** 30
9. How many edges has a tournament with 6 vertices? **Answer:** 15
10. When is a connected digraph an Euler digraph? **Answer:** When the in-degree equals the out-degree at each vertex
:::

# Quick Revision

:::panel
- Euler graph ⇔ connected and all degrees even. Unicursal ⇔ exactly two odd vertices.
- 2k odd vertices: k strokes. Euler graph = union of edge-disjoint circuits.
- Union, intersection, ring sum (edges in exactly one), deletion, fusion, complement.
- Hamiltonian circuit: all n vertices once, n edges.
- Dirac: each degree ≥ n/2. Ore: d(u) + d(v) ≥ n for non-adjacent u, v.
- K_{n}, n odd: (n − 1)/2 edge-disjoint Hamiltonian circuits; all circuits: (n − 1)!/2.
- Travelling salesman: Hamiltonian circuit of smallest weight; nearest neighbour is approximate.
- Digraph: Σ d^{+} = Σ d^{−} = e. Balanced: d^{+} = d^{−}.
- Strongly connected: directed paths both ways between all vertices.
- Euler digraph ⇔ connected and balanced.
- Relation ⇔ digraph: reflexive = self-loops, symmetric = pairs of edges.
:::

# 2.8 Important Exam Questions

:::panel
1. Define an Euler graph. Prove that a connected graph is an Euler graph if and only if all its vertices have even degree.
2. Prove that a connected graph with exactly 2k odd vertices can be divided into k edge-disjoint unicursal subgraphs.
3. Prove that a connected graph is an Euler graph if and only if it can be decomposed into circuits.
4. Explain union, intersection, ring sum, decomposition, deletion and fusion with examples.
5. Define Hamiltonian path and circuit. Prove that in a complete graph with n vertices (n odd, n ≥ 3) there are (n − 1)/2 edge-disjoint Hamiltonian circuits.
6. State Dirac's theorem and Ore's theorem. Show with an example that the condition is not necessary.
7. Give examples of graphs that are (a) Eulerian and Hamiltonian, (b) Eulerian but not Hamiltonian, (c) Hamiltonian but not Eulerian, (d) neither.
8. Explain the travelling salesman problem. Find a route with the nearest neighbour method for five given cities.
9. Define a digraph, in-degree and out-degree. Show that the sum of the in-degrees equals the sum of the out-degrees.
10. Explain the types of digraphs with examples.
11. Define strongly and weakly connected digraphs with examples.
12. Explain the relation between digraphs and binary relations. How are reflexive, symmetric and transitive relations seen in a digraph?
13. Prove that a connected digraph is an Euler digraph if and only if it is balanced.
:::
