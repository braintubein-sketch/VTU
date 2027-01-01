---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 3
title: Trees
syllabus: Trees – properties, pendant vertex, Distance and centres in a tree – Rooted and binary trees, counting trees, spanning trees. Connectivity Graphs: Vertex Connectivity, Edge Connectivity, Cut set and Cut Vertices, Fundamental circuits. (Text: Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science) 
---

# 3.1 Trees and Their Properties

A **tree** is a **connected graph without any circuit**. So a tree is always a simple graph: a self-loop and two parallel edges are circuits. A graph without circuits whose components are trees is a **forest**. Family trees, folders on a disk, river systems, decision trees and the sorting of mail are examples.

:::fig A tree, a forest, and a graph that is not a tree
type: draw
size: 460 107.2
line 23.6 61.6 45.8 61.6 navy
line 53.6 61.6 75.8 61.6 navy
line 83.6 61.6 105.8 61.6 navy
line 50 65.2 50 93.4 navy
line 80 58 80 31.8 navy
line 82.5 64.2 107.1 90.5 navy
line 113.1 63.4 134.4 75.5 navy
line 113.1 59.8 134.4 47.7 navy
line 46.6 96.5 28 90.8 navy
circle 20 61.6 3.6 thin fill=blue
text 20 58.8 "" center bold size=6.8
circle 50 61.6 3.6 thin fill=blue
text 50 58.8 "" center bold size=6.8
circle 80 61.6 3.6 thin fill=blue
text 80 58.8 "" center bold size=6.8
circle 110 61.6 3.6 thin fill=blue
text 110 58.8 "" center bold size=6.8
circle 50 97.6 3.6 thin fill=blue
text 50 94.8 "" center bold size=6.8
circle 80 27.6 3.6 thin fill=blue
text 80 24.8 "" center bold size=6.8
circle 110 93.6 3.6 thin fill=blue
text 110 90.8 "" center bold size=6.8
circle 138 77.6 3.6 thin fill=blue
text 138 74.8 "" center bold size=6.8
circle 138 45.6 3.6 thin fill=blue
text 138 42.8 "" center bold size=6.8
circle 24 89.6 3.6 thin fill=blue
text 24 86.8 "" center bold size=6.8
text 80 7 "(a) tree: 10 vertices, 9 edges" center bold size=7.2
line 192.5 95 212.1 74.6 navy
line 212.5 69 192.9 48.6 navy
line 217.5 74.2 237.1 94.6 navy
line 262 55.2 262 87.4 navy
line 290 88 290 55.8 navy
circle 190 97.6 3.6 thin fill=green
text 190 94.8 "" center bold size=6.8
circle 215 71.6 3.6 thin fill=green
text 215 68.8 "" center bold size=6.8
circle 190 45.6 3.6 thin fill=green
text 190 42.8 "" center bold size=6.8
circle 240 97.6 3.6 thin fill=green
text 240 94.8 "" center bold size=6.8
circle 262 51.6 3.6 thin fill=green
text 262 48.8 "" center bold size=6.8
circle 262 91.6 3.6 thin fill=green
text 262 88.8 "" center bold size=6.8
circle 290 91.6 3.6 thin fill=green
text 290 88.8 "" center bold size=6.8
circle 290 51.6 3.6 thin fill=green
text 290 48.8 "" center bold size=6.8
text 240 7 "(b) forest: three trees" center bold size=7.2
line 353.6 93.6 389.8 93.6 navy
line 394 90 394 51.8 navy
line 390.4 47.6 354.2 47.6 navy
line 350 51.2 350 89.4 navy
line 397 91.6 422.5 74 navy
circle 350 93.6 3.6 thin fill=pink
text 350 90.8 "" center bold size=6.8
circle 394 93.6 3.6 thin fill=pink
text 394 90.8 "" center bold size=6.8
circle 394 47.6 3.6 thin fill=pink
text 394 44.8 "" center bold size=6.8
circle 350 47.6 3.6 thin fill=pink
text 350 44.8 "" center bold size=6.8
circle 426 71.6 3.6 thin fill=pink
text 426 68.8 "" center bold size=6.8
text 388 7 "(c) no tree: it has a circuit" center bold size=7.2
:::

**Theorem 1.** There is **one and only one path** between every pair of vertices in a tree T.

**Proof.** T is connected, so there is at least one path between any two vertices a and b. If there were two different paths, their union would contain a circuit, and T would not be a tree.

**Theorem 2.** If in a graph G there is one and only one path between every pair of vertices, G is a tree.

**Proof.** There is a path between every pair, so G is connected. A circuit (with two or more vertices) would give two paths between some pair a, b. So G has no circuit and is a tree.

**Theorem 3.** A tree with **n vertices has n − 1 edges**.

**Proof** by induction on n. For n = 1, 2, 3 it is true. Assume that it is true for all trees with fewer than n vertices. Take a tree T with n vertices and an edge e_{k} with the ends v_{i} and v_{j}. By theorem 1 there is no other path between them, so T − e_{k} is disconnected and has exactly two components. Both are trees, with n_{1} and n_{2} vertices, n_{1} + n_{2} = n. By the hypothesis they have n_{1} − 1 and n_{2} − 1 edges. So T has (n_{1} − 1) + (n_{2} − 1) + 1 = **n − 1** edges.

**Theorem 4.** Any **connected graph with n vertices and n − 1 edges** is a tree.

**Proof.** If G had a circuit, we could remove an edge of the circuit and G would stay connected. Repeat this until there is no circuit. The result is a tree with n vertices and fewer than n − 1 edges. This contradicts theorem 3.

**Theorem 5.** A graph is a tree if and only if it is **minimally connected** (connected, but the removal of any one edge disconnects it).

**Theorem 6.** A graph with n vertices, n − 1 edges and **no circuit** is connected (so it is a tree).

**Five equivalent definitions.** A graph G with n vertices is a tree if:

1. G is connected and has no circuit, or
2. G is connected and has n − 1 edges, or
3. G has no circuit and has n − 1 edges, or
4. there is exactly one path between every pair of vertices, or
5. G is minimally connected.

# 3.2 Pendant Vertices, Distance and Centres

## 3.2.1 Pendant vertices

**Theorem 7.** In any tree with two or more vertices there are **at least two pendant vertices**.

**Proof.** The sum of the degrees is 2(n − 1) = 2n − 2. No vertex has the degree 0, because a tree is connected. If all vertices had the degree ≥ 2, the sum would be ≥ 2n. If exactly one had the degree 1, the sum would be ≥ 1 + 2(n − 1) = 2n − 1. Both are greater than 2n − 2. So at least two vertices have the degree 1.

:::note Example 1 (Count the pendant vertices)
**Question.** A tree has 4 vertices of degree 2, 1 vertex of degree 3, 2 vertices of degree 4 and 1 vertex of degree 5. All the others are pendant. Find the number of pendant vertices.

**Solution.** Let p be the number. n = p + 8, e = n − 1 = p + 7.

Sum of the degrees: p + 4 × 2 + 1 × 3 + 2 × 4 + 1 × 5 = p + 24 = 2(p + 7) = 2p + 14.

So **p = 10**.
:::

## 3.2.2 Distance, eccentricity and centre

In a connected graph, the **distance d(u, v)** is the length (number of edges) of the **shortest path** between u and v. In a tree there is only one path. The distance is a **metric**:

1. d(u, v) ≥ 0, and d(u, v) = 0 if and only if u = v;
2. d(u, v) = d(v, u);
3. d(u, v) ≤ d(u, w) + d(w, v) (triangle inequality).

- **Eccentricity E(v):** the distance from v to the vertex **farthest** from v.
- **Centre:** a vertex with the **smallest** eccentricity.
- **Radius:** the eccentricity of a centre. **Diameter:** the largest eccentricity = the length of the longest path.

**Theorem 8.** Every tree has **either one or two centres**. Two centres are adjacent.

**Proof.** The vertex farthest from any vertex v is always a pendant vertex. Delete **all** the pendant vertices. What is left is again a tree, and the eccentricity of every remaining vertex is **smaller by exactly 1**. So the centres stay the centres. Repeat this until one vertex (one centre) or one edge (two centres) is left.

:::fig The centres of a tree: eccentricities and the deletion of pendant vertices
type: draw
size: 460 130.6
line 33 73.6 62.4 73.6 navy
line 81 73.6 110.4 73.6 navy
line 129 73.6 158.4 73.6 navy
line 177 73.6 206.4 73.6 navy
line 225 73.6 254.4 73.6 navy
line 120 82.6 120 106 navy
line 168 82.6 168 106 navy
circle 24 73.6 9 thin fill=white
text 24 70.8 "a" center bold size=7.8
circle 72 73.6 9 thin fill=white
text 72 70.8 "b" center bold size=7.8
circle 120 73.6 9 thin fill=pink
text 120 70.8 "c" center bold size=7.8
circle 168 73.6 9 thin fill=pink
text 168 70.8 "d" center bold size=7.8
circle 216 73.6 9 thin fill=white
text 216 70.8 "e" center bold size=7.8
circle 264 73.6 9 thin fill=white
text 264 70.8 "f" center bold size=7.8
circle 120 115.6 9 thin fill=white
text 120 112.8 "g" center bold size=7.8
circle 168 115.6 9 thin fill=white
text 168 112.8 "h" center bold size=7.8
text 24 53 "5" center bold size=7.4
text 72 53 "4" center bold size=7.4
text 120 53 "3" center bold size=7.4
text 168 53 "3" center bold size=7.4
text 216 53 "4" center bold size=7.4
text 264 53 "5" center bold size=7.4
text 104 113 "4" center bold size=7.4
text 184 113 "4" center bold size=7.4
text 144 35 "numbers: eccentricity; c and d are the centres" center size=7.2
line 328 97.6 345.4 97.6 navy
line 362 97.6 379.4 97.6 navy
line 396 97.6 413.4 97.6 navy
circle 320 97.6 8 thin fill=white
text 320 94.8 "b" center bold size=7.4
circle 354 97.6 8 thin fill=pink
text 354 94.8 "c" center bold size=7.4
circle 388 97.6 8 thin fill=pink
text 388 94.8 "d" center bold size=7.4
circle 422 97.6 8 thin fill=white
text 422 94.8 "e" center bold size=7.4
text 371 75 "after the first deletion" center size=7
line 362 51.6 379.4 51.6 navy
circle 354 51.6 8 thin fill=pink
text 354 48.8 "c" center bold size=7.4
circle 388 51.6 8 thin fill=pink
text 388 48.8 "d" center bold size=7.4
text 371 29 "after the second deletion" center size=7
text 144 7 "(a) the tree" center bold size=7.2
text 371 7 "(b) delete all pendant vertices" center bold size=7.2
:::

:::note Example 2 (Find the centre)
**Question.** Find the eccentricities, the centre, the radius and the diameter of the tree with the edges ab, bc, cd, de, ef, cg, dh.

**Solution.** The longest path is a b c d e f with 5 edges.

| Vertex | a | b | c | d | e | f | g | h |
|---|---|---|---|---|---|---|---|---|
| Eccentricity | 5 | 4 | 3 | 3 | 4 | 5 | 4 | 4 |

The smallest value is 3: there are **two centres, c and d**. **Radius 3, diameter 5**.

Check by deletion: the pendant vertices a, f, g, h are removed: b c d e is left. Then b and e are removed: the edge **cd** is left.
:::

In a tree, the diameter is 2 × radius if there is one centre, and 2 × radius − 1 if there are two centres.

# 3.3 Rooted and Binary Trees

A tree in which one vertex, the **root**, is different from the others is a **rooted tree**. The root is usually drawn at the top. The **level** of a vertex is its distance from the root. The **height** is the largest level.

A **binary tree** is a rooted tree in which **exactly one vertex (the root) has the degree 2** and each of the other vertices has the degree **1 or 3**. So each vertex has either two children or none. It is used for binary search, for coding and for decisions with two results.

**Properties of a binary tree with n vertices:**

1. **n is always odd.** Exactly one vertex has an even degree; the n − 1 others have odd degrees, and their number must be even.
2. The number of **pendant vertices** is **p = (n + 1)/2**. Proof: p vertices have the degree 1, one the degree 2, n − p − 1 the degree 3. The sum is p + 2 + 3(n − p − 1) = 2(n − 1), so p = (n + 1)/2. The number of internal vertices is p − 1.
3. At level k there are at most **2^{k}** vertices, so n ≤ 2^{0} + 2^{1} + … + 2^{h} = 2^{h+1} − 1.
4. **Smallest height: ⌈log_{2}(n + 1) − 1⌉**. **Largest height: (n − 1)/2**.

**Path length of a tree:** the sum of the distances from the root to all pendant vertices. If the pendant vertices have weights w_{j} and levels l_{j}, the **weighted path length is Σ w_{j} l_{j}**. The tree with the smallest value gives the best code (Huffman): join the two smallest weights again and again.

:::fig A binary tree with its levels, and the best tree for five weights
type: draw
size: 460 130.6
line 105.6 113.2 64.9 90.3 navy
line 114.4 113.2 155.1 90.3 navy
line 56.5 84.1 36 63.6 navy
line 63.5 84.1 84 63.6 navy
line 156.5 84.1 136 63.6 navy
line 163.5 84.1 184 63.6 navy
line 29.8 55.1 20.5 36.6 navy
line 34.2 55.1 43.5 36.6 navy
line 85.8 55.1 76.5 36.6 navy
line 90.2 55.1 99.5 36.6 navy
line 129.8 55.1 120.5 36.6 navy
line 134.2 55.1 143.5 36.6 navy
circle 110 115.6 5 thin fill=pink
text 110 112.8 "" center bold size=6.8
circle 60 87.6 5 thin fill=blue
text 60 84.8 "" center bold size=6.8
circle 160 87.6 5 thin fill=blue
text 160 84.8 "" center bold size=6.8
circle 32 59.6 5 thin fill=blue
text 32 56.8 "" center bold size=6.8
circle 88 59.6 5 thin fill=blue
text 88 56.8 "" center bold size=6.8
circle 132 59.6 5 thin fill=blue
text 132 56.8 "" center bold size=6.8
circle 188 59.6 5 thin fill=green
text 188 56.8 "" center bold size=6.8
circle 18 31.6 5 thin fill=green
text 18 28.8 "" center bold size=6.8
circle 46 31.6 5 thin fill=green
text 46 28.8 "" center bold size=6.8
circle 74 31.6 5 thin fill=green
text 74 28.8 "" center bold size=6.8
circle 102 31.6 5 thin fill=green
text 102 28.8 "" center bold size=6.8
circle 118 31.6 5 thin fill=green
text 118 28.8 "" center bold size=6.8
circle 146 31.6 5 thin fill=green
text 146 28.8 "" center bold size=6.8
text 120 115 "root, level 0" left size=7
text 204 85 "level 1" left size=7
text 204 57 "level 2" left size=7
text 204 29 "level 3" left size=7
text 110 7 "(a) 13 vertices, 7 pendant (green), height 3" center bold size=7.2
line 323 110 307.5 97.6 navy
line 337 110 352.5 97.6 navy
line 353 86 337.5 73.6 navy
line 367 86 382.5 73.6 navy
line 383 62 367.5 49.6 navy
line 397 62 412.5 49.6 navy
line 413.9 37 404.5 26.7 navy
line 426.1 37 435.5 26.7 navy
circle 330 115.6 9 thin fill=white
text 330 112.8 "" center bold size=6.2
circle 300 91.6 9 thin fill=green
text 300 88.8 "" center bold size=6.2
circle 360 91.6 9 thin fill=white
text 360 88.8 "" center bold size=6.2
circle 330 67.6 9 thin fill=green
text 330 64.8 "" center bold size=6.2
circle 390 67.6 9 thin fill=white
text 390 64.8 "" center bold size=6.2
circle 360 43.6 9 thin fill=green
text 360 40.8 "" center bold size=6.2
circle 420 43.6 9 thin fill=white
text 420 40.8 "" center bold size=6.2
circle 398 19.6 9 thin fill=green
text 398 16.8 "" center bold size=6.2
circle 442 19.6 9 thin fill=green
text 442 16.8 "" center bold size=6.2
text 330 113 "1" center bold size=6.2
text 300 89 "0.5" center bold size=6.2
text 360 89 "0.5" center bold size=6.2
text 330 65 "0.2" center bold size=6.2
text 390 65 "0.3" center bold size=6.2
text 360 41 "0.12" center bold size=6.2
text 420 41 "0.18" center bold size=6.2
text 398 17 "0.1" center bold size=6.2
text 442 17 "0.08" center bold size=6.2
text 300 31 "(b) smallest weighted" center bold size=7.2
text 300 21 "path length 1.98" center bold size=7.2
:::

:::note Example 3 (Binary tree)
**Question.** A binary tree has 13 vertices. Find the number of pendant vertices and of internal vertices, and the smallest and the largest height.

**Solution.** p = (13 + 1)/2 = **7** pendant vertices, and 13 − 7 = **6** internal vertices.

Smallest height: ⌈log_{2} 14 − 1⌉ = ⌈2.807⌉ = **3**. Largest height: (13 − 1)/2 = **6**.
:::

:::note Example 4 (Smallest weighted path length)
**Question.** Find the smallest weighted path length of a binary tree with the pendant weights 0.5, 0.12, 0.2, 0.1, 0.08.

**Solution.** Join the two smallest weights again and again:

0.08 + 0.1 = 0.18; then 0.12 + 0.18 = 0.3; then 0.2 + 0.3 = 0.5; then 0.5 + 0.5 = 1.

Levels: 0.5 → 1, 0.2 → 2, 0.12 → 3, 0.1 → 4, 0.08 → 4.

Σ w l = 0.5 × 1 + 0.2 × 2 + 0.12 × 3 + 0.1 × 4 + 0.08 × 4 = 0.5 + 0.4 + 0.36 + 0.4 + 0.32 = **1.98**.
:::

# 3.4 Counting Trees

In **labelled** trees the vertices have different names, and the names matter. In **unlabelled** trees only the shape counts.

**Cayley's theorem (1889).** The number of labelled trees with n vertices is **n^{n−2}** (n ≥ 2).

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Labelled trees | 1 | 1 | 3 | 16 | 125 | 1296 | 16807 |
| Unlabelled trees | 1 | 1 | 1 | 2 | 3 | 6 | 11 |

Cayley counted trees for the hydrocarbons **C_{k}H_{2k+2}**: the carbon atoms have the degree 4 and the hydrogen atoms the degree 1. A molecule has n = 3k + 2 atoms and e = (4k + 2k + 2)/2 = 3k + 1 = n − 1 bonds, so it is a tree.

**Proof with Prüfer sequences.** Let T have the labels 1, 2, …, n.

1. Remove the pendant vertex with the **smallest** label and write down its **neighbour**.
2. Repeat this until only two vertices are left.

This gives a sequence of **n − 2** numbers, each from 1 to n. Conversely, each such sequence gives back exactly one tree: take the smallest label that is **not in the remaining sequence**, join it with the first number of the sequence, delete both, and go on; at the end join the last two labels. So trees and sequences correspond one to one, and there are **n^{n−2}** sequences.

:::note Example 5 (Prüfer sequence)
**Question.** (a) Find the Prüfer sequence of the tree with the edges 1–4, 2–4, 3–5, 4–5, 5–6. (b) Find the tree with the sequence (2, 2, 5).

**Solution.**

(a) Smallest pendant vertex 1, neighbour 4. Then 2, neighbour 4. Then 3, neighbour 5. Then 4 (now pendant), neighbour 5. The vertices 5 and 6 are left. Sequence: **(4, 4, 5, 5)**.

(b) n = 3 + 2 = 5, labels 1, 2, 3, 4, 5. Smallest label not in (2, 2, 5) is 1: edge 1–2. Left: labels 2, 3, 4, 5 and (2, 5): the smallest label not in it is 3: edge 3–2. Left: labels 2, 4, 5 and (5): the smallest is 2: edge 2–5. Left: 4, 5: edge 4–5. Tree: **1–2, 3–2, 2–5, 4–5**.
:::

# 3.5 Spanning Trees and Fundamental Circuits

A **spanning tree** T of a connected graph G is a subgraph of G that is a tree and contains **all the vertices** of G. It is also called a skeleton of G.

**Theorem 9.** **Every connected graph has at least one spanning tree.**

**Proof.** If G has no circuit, it is its own spanning tree. If G has a circuit, delete an edge of this circuit; G stays connected. Repeat this until no circuit is left. The result is connected, has no circuit and contains all the vertices.

- An edge of T is a **branch**. An edge of G that is not in T is a **chord** (tie, link).
- For a connected graph with n vertices and e edges, any spanning tree has **n − 1 branches** and **e − n + 1 chords**.
- **Rank r = n − k** and **nullity (circuit rank) μ = e − n + k**, where k is the number of components. So r + μ = e. For a connected graph, r = number of branches and μ = number of chords.

**Fundamental circuit.** If a **chord** is added to a spanning tree T, exactly **one circuit** is formed. It is a **fundamental circuit** of G with respect to T. There are **e − n + 1** fundamental circuits, one for each chord. Another spanning tree gives another set of fundamental circuits.

:::fig A spanning tree, its chords and the fundamental circuits
type: draw
size: 460 129.6
line 47.4 96.3 76.4 111.6 thick
line 91.1 111.9 120.1 96.6 thick
line 86.5 108 108.9 41 thick
line 81.5 108 59.1 41 thick
circle 40.3 92.6 8 thin fill=blue
text 40.3 89.8 "1" center bold size=7.4
circle 84 115.6 8 thin fill=blue
text 84 112.8 "2" center bold size=7.4
circle 127.7 92.6 8 thin fill=blue
text 127.7 89.8 "3" center bold size=7.4
circle 111.6 32.8 8 thin fill=blue
text 111.6 30 "4" center bold size=7.4
circle 56.4 32.8 8 thin fill=blue
text 56.4 30 "5" center bold size=7.4
line 125.6 84.9 113.8 41.1 dash
line 103.6 32.8 65 32.8 dash
line 54.3 40.5 42.5 84.3 dash
circle 40.3 92.6 8 thin fill=blue
text 40.3 89.8 "1" center bold size=7.4
circle 84 115.6 8 thin fill=blue
text 84 112.8 "2" center bold size=7.4
circle 127.7 92.6 8 thin fill=blue
text 127.7 89.8 "3" center bold size=7.4
circle 111.6 32.8 8 thin fill=blue
text 111.6 30 "4" center bold size=7.4
circle 56.4 32.8 8 thin fill=blue
text 56.4 30 "5" center bold size=7.4
text 58.9 107.7 "a" center bold size=7.4
text 109.1 107.7 "b" center bold size=7.4
text 126.4 58.3 "c" center bold size=7.4
text 84 23.2 "d" center bold size=7.4
text 41.6 58.3 "e" center bold size=7.4
text 103.5 73.5 "f" center bold size=7.4
text 64.5 73.5 "g" center bold size=7.4
text 84 7 "(a) tree thick, chords dashed" center bold size=7.2
line 228.2 102.3 247.6 92.1 thick
line 224.2 99 240 51.6 thick
circle 222 105.6 7 thin fill=green
text 222 102.8 "2" center bold size=6.8
circle 254.3 88.6 7 thin fill=green
text 254.3 85.8 "3" center bold size=6.8
circle 242.4 44.4 7 thin fill=green
text 242.4 41.6 "4" center bold size=6.8
line 252.5 81.8 244.4 51.7 dash
circle 222 105.6 7 thin fill=green
text 222 102.8 "2" center bold size=6.8
circle 254.3 88.6 7 thin fill=green
text 254.3 85.8 "3" center bold size=6.8
circle 242.4 44.4 7 thin fill=green
text 242.4 41.6 "4" center bold size=6.8
text 222 19 "chord c" center bold size=7.2
line 319.2 99 335 51.6 thick
line 314.8 99 299 51.6 thick
circle 317 105.6 7 thin fill=green
text 317 102.8 "2" center bold size=6.8
circle 337.4 44.4 7 thin fill=green
text 337.4 41.6 "4" center bold size=6.8
circle 296.6 44.4 7 thin fill=green
text 296.6 41.6 "5" center bold size=6.8
line 330.4 44.4 304.2 44.4 dash
circle 317 105.6 7 thin fill=green
text 317 102.8 "2" center bold size=6.8
circle 337.4 44.4 7 thin fill=green
text 337.4 41.6 "4" center bold size=6.8
circle 296.6 44.4 7 thin fill=green
text 296.6 41.6 "5" center bold size=6.8
text 317 19 "chord d" center bold size=7.2
line 385.9 91.9 405.3 102.1 thick
line 409.8 99 394 51.6 thick
circle 379.7 88.6 7 thin fill=green
text 379.7 85.8 "1" center bold size=6.8
circle 412 105.6 7 thin fill=green
text 412 102.8 "2" center bold size=6.8
circle 391.6 44.4 7 thin fill=green
text 391.6 41.6 "5" center bold size=6.8
line 389.8 51.2 381.7 81.3 dash
circle 379.7 88.6 7 thin fill=green
text 379.7 85.8 "1" center bold size=6.8
circle 412 105.6 7 thin fill=green
text 412 102.8 "2" center bold size=6.8
circle 391.6 44.4 7 thin fill=green
text 391.6 41.6 "5" center bold size=6.8
text 412 19 "chord e" center bold size=7.2
text 317 7 "(b) the three fundamental circuits" center bold size=7.2
:::

:::note Example 6 (Branches, chords and fundamental circuits)
**Question.** G has the vertices 1, 2, 3, 4, 5 and the edges a = 12, b = 23, c = 34, d = 45, e = 51, f = 24, g = 25. Take the spanning tree T = {a, b, f, g}. Find the rank, the nullity and the fundamental circuits.

**Solution.** n = 5, number of edges = 7, k = 1. Rank = **4**, nullity = 7 − 5 + 1 = **3**. T has the edges 12, 23, 24, 25: connected, 4 edges: a spanning tree (a star). Chords: c, d, e.

Chord c = 34: circuit **{c, b, f}** (2 3 4 2).

Chord d = 45: circuit **{d, f, g}** (2 4 5 2).

Chord e = 51: circuit **{e, a, g}** (1 2 5 1).
:::

## 3.5.1 Shortest spanning tree

In a weighted connected graph, the spanning tree with the **smallest sum of weights** is the **shortest (minimum) spanning tree**. It is used to plan cables, roads and pipes.

**Kruskal's algorithm:** (1) sort the edges by weight; (2) take the next smallest edge if it makes **no circuit** with the chosen edges; (3) stop when n − 1 edges are chosen.

**Prim's algorithm:** start with any vertex; always add the smallest edge that joins the tree with a **new** vertex.

:::note Example 7 (Kruskal)
**Question.** Find a shortest spanning tree of the graph with the edges AB 4, AC 2, BC 5, BD 10, CD 8, CE 3, DE 7, DF 6, EF 9.

**Solution.**

| Edge | Weight | Decision |
|---|---|---|
| AC | 2 | Take |
| CE | 3 | Take |
| AB | 4 | Take |
| BC | 5 | Leave (circuit A B C) |
| DF | 6 | Take |
| DE | 7 | Take: now 5 edges for 6 vertices, stop |

Shortest spanning tree: **AC, CE, AB, DF, DE** with the weight 2 + 3 + 4 + 6 + 7 = **22**.
:::

:::fig The shortest spanning tree by the method of Kruskal
type: draw
size: 460 118
line 37.7 64.2 91.8 96.7 thick
line 37.7 55 91.8 22.5 thick
line 100 92.6 100 27.2 navy
line 109 101.6 210.4 101.6 navy
line 107.4 22.8 212.1 96.1 navy
line 109 17.6 210.4 17.6 thick
line 220 92.6 220 27.2 thick
line 227.7 97 281.8 64.5 thick
line 227.7 22.2 281.8 54.7 navy
circle 30 59.6 9 thin fill=blue
text 30 56.8 "A" center bold size=7.8
circle 100 101.6 9 thin fill=blue
text 100 98.8 "B" center bold size=7.8
circle 100 17.6 9 thin fill=blue
text 100 14.8 "C" center bold size=7.8
circle 220 101.6 9 thin fill=blue
text 220 98.8 "D" center bold size=7.8
circle 220 17.6 9 thin fill=blue
text 220 14.8 "E" center bold size=7.8
circle 290 59.6 9 thin fill=blue
text 290 56.8 "F" center bold size=7.8
text 60.9 84.9 "4" center bold size=7.4
text 60.9 29.1 "2" center bold size=7.4
text 107 57 "5" center bold size=7.4
text 160 106 "10" center bold size=7.4
text 156 62.7 "8" center bold size=7.4
text 160 7 "3" center bold size=7.4
text 212 57 "7" center bold size=7.4
text 259.1 84.9 "6" center bold size=7.4
text 259.1 29.1 "9" center bold size=7.4
text 330 79 "thick: the tree" left size=7.4
text 330 65 "2 + 3 + 4 + 6 + 7 = 22" left bold size=7.4
text 330 51 "order: AC, CE, AB, DF, DE" left size=7.4
:::

# 3.6 Cut-Sets

In a connected graph G, a **cut-set** is a set of edges whose removal **disconnects** G, while the removal of **no proper subset** of it does so. So a cut-set is a **minimal** set of this kind. Its removal leaves exactly **two** components, and the rank goes down by 1.

- In a tree every edge is a cut-set.
- All edges at a vertex v form a cut-set if v is not a cut-vertex.
- A single edge that is a cut-set is a **bridge**.

**Properties:**

1. Every cut-set in a connected graph G contains **at least one branch of every spanning tree** of G.
2. A minimal set of edges that contains at least one branch of every spanning tree is a cut-set.
3. **Every circuit has an even number of edges in common with every cut-set.**

**Proof of 3.** Let the cut-set S divide the vertices into V_{1} and V_{2}. Follow a circuit Γ from a vertex in V_{1}. Each time it uses an edge of S, it changes the side. It ends where it began, so the number of changes is even.

**Fundamental cut-set.** With respect to a spanning tree T, a cut-set that contains **exactly one branch** of T is a fundamental cut-set. There are **n − 1** of them, one for each branch.

:::note Example 8 (Cut-sets)
**Question.** For the graph of the last example on fundamental circuits (T = {a, b, f, g}), find the fundamental cut-sets, and check property 3 with the circuit {c, b, f}.

**Solution.** Removing one branch divides T into two parts. The cut-set has this branch and all chords between the two parts.

a = 12: parts {1} and {2, 3, 4, 5}: cut-set **{a, e}**.

b = 23: parts {3} and the others: **{b, c}**.

f = 24: part {4}: **{f, c, d}**.

g = 25: part {5}: **{g, d, e}**.

The circuit {c, b, f} has with these cut-sets 0, 2, 2 and 0 common edges: always **even**.
:::

# 3.7 Vertex and Edge Connectivity

- **Edge connectivity λ(G):** the smallest number of **edges** whose removal disconnects G (the size of the smallest cut-set).
- **Vertex connectivity κ(G):** the smallest number of **vertices** whose removal disconnects G (or leaves a single vertex).
- A vertex whose removal disconnects a connected graph is a **cut-vertex** (articulation point). A connected graph with a cut-vertex (κ = 1) is **separable**.

:::fig Vertex connectivity and edge connectivity of three graphs
type: draw
size: 460 114.6
line 24.6 72.8 45 95.9 navy
line 24.6 62.4 45 39.3 navy
line 50 94.6 50 41.2 navy
line 27 67.6 80.4 67.6 navy
line 55.2 96.9 82.3 72.7 navy
line 55.2 38.3 82.3 62.5 navy
line 126 94.6 126 41.2 navy
line 130.6 96.4 151 73.3 navy
line 130.6 38.8 151 61.9 navy
line 120.8 96.9 93.7 72.7 navy
line 120.8 38.3 93.7 62.5 navy
line 149 67.6 95.6 67.6 navy
circle 20 67.6 7 thin fill=blue
text 20 64.8 "1" center bold size=6.8
circle 50 101.6 7 thin fill=blue
text 50 98.8 "2" center bold size=6.8
circle 50 33.6 7 thin fill=blue
text 50 30.8 "3" center bold size=6.8
circle 88 67.6 7 thin fill=pink
text 88 64.8 "c" center bold size=6.8
circle 126 101.6 7 thin fill=blue
text 126 98.8 "4" center bold size=6.8
circle 126 33.6 7 thin fill=blue
text 126 30.8 "5" center bold size=6.8
circle 156 67.6 7 thin fill=blue
text 156 64.8 "6" center bold size=6.8
text 88 7 "(a) cut-vertex c: κ = 1, λ = 3" center bold size=7.2
line 196 88.6 196 47.2 navy
line 201.5 43.9 226 62.9 navy
line 201.5 91.3 226 72.3 navy
line 281.5 71.9 306 90.9 navy
line 312 88.6 312 47.2 navy
line 281.5 63.3 306 44.3 navy
line 239 67.6 268.4 67.6 red
circle 196 95.6 7 thin fill=green
text 196 92.8 "1" center bold size=6.8
circle 196 39.6 7 thin fill=green
text 196 36.8 "2" center bold size=6.8
circle 232 67.6 7 thin fill=green
text 232 64.8 "3" center bold size=6.8
circle 276 67.6 7 thin fill=green
text 276 64.8 "4" center bold size=6.8
circle 312 95.6 7 thin fill=green
text 312 92.8 "5" center bold size=6.8
circle 312 39.6 7 thin fill=green
text 312 36.8 "6" center bold size=6.8
text 254 73 "bridge" center size=7
text 254 7 "(b) a bridge: κ = λ = 1" center bold size=7.2
line 362.5 101.6 418.9 101.6 navy
line 362.1 99.5 419.3 79.9 navy
line 361.4 97.9 420.1 57.6 navy
line 360.5 96.9 421.1 34.7 navy
line 362.1 79.7 419.3 99.3 navy
line 362.5 77.6 418.9 77.6 navy
line 362.1 75.5 419.3 55.9 navy
line 361.4 73.9 420.1 33.6 navy
line 361.4 57.3 420.1 97.6 navy
line 362.1 55.7 419.3 75.3 navy
line 362.5 53.6 418.9 53.6 navy
line 362.1 51.5 419.3 31.9 navy
line 360.5 34.3 421.1 96.5 navy
line 361.4 33.3 420.1 73.6 navy
line 362.1 31.7 419.3 51.3 navy
line 362.5 29.6 418.9 29.6 navy
circle 356 101.6 6.5 thin fill=blue
text 356 98.8 "1" center bold size=6.8
circle 356 77.6 6.5 thin fill=blue
text 356 74.8 "2" center bold size=6.8
circle 356 53.6 6.5 thin fill=blue
text 356 50.8 "3" center bold size=6.8
circle 356 29.6 6.5 thin fill=blue
text 356 26.8 "4" center bold size=6.8
circle 426 101.6 6.5 thin fill=green
text 426 98.8 "5" center bold size=6.8
circle 426 77.6 6.5 thin fill=green
text 426 74.8 "6" center bold size=6.8
circle 426 53.6 6.5 thin fill=green
text 426 50.8 "7" center bold size=6.8
circle 426 29.6 6.5 thin fill=green
text 426 26.8 "8" center bold size=6.8
text 391 7 "(c) K_{4,4}: κ = λ = 4" center bold size=7.2
:::

**Theorem 10.** The edge connectivity is not larger than the smallest degree: **λ ≤ δ**. Proof: remove all edges at a vertex of the smallest degree; this vertex is then separated.

**Theorem 11.** **κ ≤ λ**. Proof idea: if λ edges separate G, then removing one suitable end vertex of each of them separates G as well.

**Theorem 12.** For a connected simple graph with n vertices and e edges:

**κ ≤ λ ≤ δ ≤ 2e/n**

Proof of the last part: the sum of the degrees is 2e, so the average degree is 2e/n, and the smallest degree is not larger than the average. The largest possible connectivity is ⌊2e/n⌋.

**Theorem 13.** A vertex v of a connected graph is a cut-vertex if and only if there are two vertices x, y such that **every path between x and y passes through v**.

**Menger's theorem:** the smallest number of vertices that separate two non-adjacent vertices x and y is equal to the largest number of **vertex-disjoint paths** between x and y.

| Graph | κ | λ | δ |
|---|---|---|---|
| Tree (n ≥ 3) | 1 | 1 | 1 |
| Cycle C_{n} | 2 | 2 | 2 |
| Complete graph K_{n} | n − 1 | n − 1 | n − 1 |
| K_{m,n}, m ≤ n | m | m | m |
| Wheel W_{n} | 3 | 3 | 3 |
| Cube Q_{3} | 3 | 3 | 3 |

:::note Example 9 (Best network)
**Question.** (a) Eight computers are to be joined with 16 cables so that the network stays connected after as many failures as possible. What is the best edge connectivity? (b) Two copies of K_{4} have one common vertex. Find κ, λ and δ.

**Solution.**

(a) 2e/n = 32/8 = 4. So λ is at most **4**: then any 3 cables may fail. It is possible: for example K_{4,4} has 8 vertices, 16 edges and κ = λ = 4.

(b) The common vertex is a cut-vertex: **κ = 1**. The other vertices have the degree 3, and the common one has the degree 6. To separate the two parts by edges, at least 3 edges must be removed: **λ = 3, δ = 3**. So κ < λ is possible.
:::

:::note Common mistakes in this module
- Writing that a tree with n vertices has n edges. It has n − 1.
- Thinking that every graph with n − 1 edges is a tree. It must also be connected or have no circuit.
- Finding the centre from the degrees. Use the eccentricity or delete the pendant vertices.
- Using a cut-set that is not minimal.
- Mixing up branch and chord, or rank and nullity.
- Adding two chords at the same time for a fundamental circuit. Each has exactly one chord.
- Saying that κ and λ are always equal. In general κ ≤ λ ≤ δ.
- Counting unlabelled trees with n^{n−2}. Cayley's formula is for labelled trees.
:::

# 3.8 Practice (with answers)

:::panel
1. How many edges has a tree with 25 vertices? **Answer:** 24
2. A forest has 20 vertices and 4 components. How many edges has it? **Answer:** 16
3. How many labelled trees are there with 5 vertices? **Answer:** 125
4. A binary tree has 20 pendant vertices. How many vertices has it? **Answer:** 39
5. A connected graph has 10 vertices and 17 edges. How many chords has a spanning tree? **Answer:** 8
6. Find the rank of a graph with 12 vertices and 3 components. **Answer:** 9
7. How many spanning trees has C_{6}? **Answer:** 6
8. How many spanning trees has K_{4}? **Answer:** 16
9. Find the edge connectivity of K_{3,5}. **Answer:** 3
10. How many centres has the path P_{7}? **Answer:** 1 (the middle vertex)
:::

# Quick Revision

:::panel
- Tree: connected, no circuit; n − 1 edges; one path between each pair; at least two pendant vertices.
- Centre: smallest eccentricity; one or two centres (adjacent). Delete pendant vertices to find it.
- Binary tree: n odd, p = (n + 1)/2, height from ⌈log_{2}(n + 1) − 1⌉ to (n − 1)/2.
- Labelled trees: n^{n−2}. Prüfer sequence has n − 2 numbers.
- Spanning tree: n − 1 branches, e − n + 1 chords. Rank n − k, nullity e − n + k.
- Chord + tree = one fundamental circuit. Branch → one fundamental cut-set.
- Kruskal: smallest edge that makes no circuit. Prim: grow one tree.
- Cut-set: minimal set of edges that disconnects. Common edges with a circuit: even.
- κ ≤ λ ≤ δ ≤ 2e/n. Cut-vertex: κ = 1, separable graph.
:::

# 3.9 Important Exam Questions

:::panel
1. Define a tree. Prove that a tree with n vertices has n − 1 edges.
2. Prove that a graph is a tree if and only if there is one and only one path between every pair of vertices.
3. Prove that a connected graph with n vertices and n − 1 edges is a tree.
4. Prove that every tree with two or more vertices has at least two pendant vertices.
5. Define distance, eccentricity, radius, diameter and centre. Prove that every tree has one or two centres.
6. Define a binary tree. Prove that the number of vertices is odd and that the number of pendant vertices is (n + 1)/2.
7. State Cayley's theorem. Explain the Prüfer sequence with an example.
8. Define a spanning tree. Prove that every connected graph has at least one spanning tree.
9. Define rank, nullity, branch, chord and fundamental circuit. Find the fundamental circuits of a given graph.
10. Find the shortest spanning tree of a given weighted graph with Kruskal's algorithm.
11. Define a cut-set. Prove that every circuit has an even number of edges in common with any cut-set.
12. Define vertex connectivity and edge connectivity. Prove that the vertex connectivity is not larger than the edge connectivity, and that the edge connectivity is not larger than the smallest degree.
13. Define a cut-vertex and a separable graph with examples.
:::
