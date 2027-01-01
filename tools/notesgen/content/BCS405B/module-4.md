---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 4
title: Planar Graphs
syllabus: Planar graphs, Kuratowski’s theorem (proof not required), Different representations of planar graphs, Euler’s theorem, Geometric dual. Graph Representations: Matrix representation of graphs – Adjacency matrix, Incidence Matrix, Circuit Matrix, Path Matrix. (Text: Narsingh Deo, Graph Theory with Applications to Engineering and Computer Science) 
---

# 4.1 Planar Graphs

A graph G is **planar** if it can be drawn in the plane so that **no two edges cross** (they meet only at vertices). Such a drawing is a **plane representation (embedding)** of G. A graph that cannot be drawn without crossings is **nonplanar**.

A drawing with crossings does not prove that a graph is nonplanar. Perhaps another drawing has none: K_{4} can be drawn with two crossing diagonals or without a crossing. Planarity matters for printed circuits, chips, road plans and the utilities problem.

:::fig A planar graph in two drawings, and the problem of the three houses
type: draw
size: 460 124.6
line 31 101.6 76.4 101.6 navy
line 84 94.6 84 49.2 navy
line 77 41.6 31.6 41.6 navy
line 24 48.6 24 94 navy
line 28.9 96.7 78.6 47 navy
line 79.1 96.7 29.4 47 navy
circle 24 101.6 7 thin fill=blue
text 24 98.8 "1" center bold size=6.8
circle 84 101.6 7 thin fill=blue
text 84 98.8 "2" center bold size=6.8
circle 84 41.6 7 thin fill=blue
text 84 38.8 "3" center bold size=6.8
circle 24 41.6 7 thin fill=blue
text 24 38.8 "4" center bold size=6.8
text 54 7 "K_{4} with a crossing" center bold size=7.2
line 163.5 105.5 194.2 52.2 navy
line 191 45.6 129.6 45.6 navy
line 125.5 51.7 156.2 105 navy
line 160 104.6 160 75.2 navy
line 191.9 49.1 166.6 63.8 navy
line 128.1 49.1 153.4 63.8 navy
circle 160 111.6 7 thin fill=green
text 160 108.8 "1" center bold size=6.8
circle 198 45.6 7 thin fill=green
text 198 42.8 "2" center bold size=6.8
circle 122 45.6 7 thin fill=green
text 122 42.8 "3" center bold size=6.8
circle 160 67.6 7 thin fill=green
text 160 64.8 "4" center bold size=6.8
text 160 7 "K_{4} without a crossing" center bold size=7.2
line 270 96.6 270 50.6 navy
line 270 96.6 340 50.6 navy
line 270 96.6 410 50.6 navy
line 340 96.6 270 50.6 navy
line 340 96.6 340 50.6 navy
line 340 96.6 410 50.6 navy
line 410 96.6 270 50.6 navy
line 410 96.6 340 50.6 navy
line 410 96.6 410 50.6 navy
poly 243 96.6 297 96.6 297 114.6 243 114.6 thin fill=blue
text 270 103.1 "house A" center bold size=7
poly 313 96.6 367 96.6 367 114.6 313 114.6 thin fill=blue
text 340 103.1 "house B" center bold size=7
poly 383 96.6 437 96.6 437 114.6 383 114.6 thin fill=blue
text 410 103.1 "house C" center bold size=7
poly 243 32.6 297 32.6 297 50.6 243 50.6 thin fill=cream
text 270 39.1 "water" center bold size=7
poly 313 32.6 367 32.6 367 50.6 313 50.6 thin fill=cream
text 340 39.1 "gas" center bold size=7
poly 383 32.6 437 32.6 437 50.6 383 50.6 thin fill=cream
text 410 39.1 "electricity" center bold size=7
text 340 7 "the utilities problem: K_{3,3}, not planar" center bold size=7.2
:::

## 4.1.1 Kuratowski's two graphs

- **First graph: K_{5}**, the complete graph with 5 vertices: 10 edges.
- **Second graph: K_{3,3}**, the complete bipartite graph: 6 vertices, 9 edges.

**Theorem 1.** K_{5} is nonplanar.

**Proof.** Draw the circuit 1 2 3 4 5 1 as a pentagon. It divides the plane into an inside and an outside. Draw the edge 1–3 inside (the other case is similar). Then 2–4 and 2–5 would cross 1–3 inside, so they must go outside. Now 3–5 cannot be outside, because it would cross 2–4. So 3–5 is inside; it meets 1–3 only at the vertex 3. The last edge 1–4 crosses 3–5 inside and 2–5 outside. So it cannot be drawn.

**Theorem 2.** K_{3,3} is nonplanar.

**Proof.** Let the two sets be {a, b, c} and {1, 2, 3}. The edges a1, 1b, b2, 2c, c3, 3a form a hexagon. Three edges are left: a2, b3 and c1. They are the three long diagonals of the hexagon, and any two of them cross if they are on the same side. So at most one of them can be drawn inside and at most one outside. The third has no place.

**Common properties of the two graphs:**

1. Both are regular graphs.
2. Both are nonplanar.
3. The removal of **one edge or one vertex** makes each of them planar.
4. K_{5} is the nonplanar graph with the **smallest number of vertices**, and K_{3,3} the one with the **smallest number of edges**. So both are the simplest nonplanar graphs.

:::fig The two graphs of Kuratowski, and a graph with additional vertices of degree 2
type: draw
size: 460 128.6
line 59.7 111.5 85.9 92.4 navy
line 89.9 81.3 79.9 50.5 navy
line 70.5 43.2 38.1 43.2 navy
line 28.3 49.9 18.3 80.7 navy
line 21.6 92.1 47.9 111.1 navy
line 56.2 108.9 75.2 50.5 navy
line 51.8 108.9 32.8 50.5 navy
line 86.4 83.8 36.6 47.7 navy
line 85 88 23.6 88 navy
line 71.8 47.4 22.1 83.5 navy
circle 54 115.6 7 thin fill=blue
text 54 112.8 "1" center bold size=6.8
circle 92 88 7 thin fill=blue
text 92 85.2 "2" center bold size=6.8
circle 77.5 43.2 7 thin fill=blue
text 77.5 40.4 "3" center bold size=6.8
circle 30.5 43.2 7 thin fill=blue
text 30.5 40.4 "4" center bold size=6.8
circle 16 88 7 thin fill=blue
text 16 85.2 "5" center bold size=6.8
text 54 7 "K_{5}: 5 vertices, 10 edges" center bold size=7.2
line 170.1 112.1 192.1 99.4 navy
line 198.6 88.6 198.6 63.2 navy
line 192.6 52.1 170.6 39.4 navy
line 157.9 39.1 135.9 51.8 navy
line 129.4 62.6 129.4 88 navy
line 135.4 99.1 157.4 111.8 navy
line 164 108.6 164 43.2 navy
line 192.6 92.1 135.9 59.4 navy
line 192.6 59.1 135.9 91.8 navy
circle 164 115.6 7 thin fill=blue
text 164 112.8 "1" center bold size=6.8
circle 198.6 95.6 7 thin fill=green
text 198.6 92.8 "2" center bold size=6.8
circle 198.6 55.6 7 thin fill=blue
text 198.6 52.8 "3" center bold size=6.8
circle 164 35.6 7 thin fill=green
text 164 32.8 "4" center bold size=6.8
circle 129.4 55.6 7 thin fill=blue
text 129.4 52.8 "5" center bold size=6.8
circle 129.4 95.6 7 thin fill=green
text 129.4 92.8 "6" center bold size=6.8
text 164 7 "K_{3,3}: 6 vertices, 9 edges" center bold size=7.2
pline 312.4 87.5 313.1 86.1 314.0 84.4 315.1 82.4 316.3 80.2 317.6 77.7 319.0 75.2 320.3 72.5 321.5 69.8 322.5 67.1 323.3 64.5 323.8 61.9 324.0 59.6 323.9 57.3 323.6 54.9 323.1 52.5 322.5 50.1 321.7 47.6 320.7 45.2 319.6 42.9 318.4 40.7 317.0 38.6 315.4 36.8 313.8 35.1 312.0 33.6 310.0 32.3 307.6 31.1 305.1 30 302.3 29 299.3 28.2 296.3 27.5 293.3 27 290.3 26.6 287.4 26.5 284.7 26.6 282.2 27 280.0 27.6 278.0 28.6 276.1 30.2 274.3 32.1 272.6 34.3 271.1 36.7 269.6 39.3 268.2 41.8 267.0 44.3 265.9 46.7 264.8 48.7 264.0 50.5 263.2 51.7 red
pline 282.0 109.6 280.7 110 279.1 110.6 277.2 111.3 275.1 112.2 272.8 113.1 270.4 114 267.9 114.8 265.3 115.5 262.8 115.9 260.4 116.2 258.1 116.1 256.0 115.6 253.9 114.8 251.8 113.7 249.6 112.3 247.4 110.7 245.2 108.9 243.1 107 241.1 104.9 239.3 102.7 237.6 100.5 236.1 98.2 234.9 95.9 234.0 93.6 233.4 91.2 232.9 88.6 232.7 85.8 232.6 82.9 232.8 79.9 233.1 76.8 233.5 73.9 234.1 71 234.9 68.3 235.8 65.8 236.8 63.5 238.0 61.6 239.4 60 241.3 58.6 243.4 57.3 245.8 56.3 248.3 55.4 250.8 54.7 253.4 54 255.9 53.5 258.2 53 260.2 52.5 261.9 52.1 263.2 51.7 red
line 287.7 105.5 306.3 92 navy
line 310.3 80.8 303.2 58.9 navy
line 293.8 51.7 270.8 51.7 navy
line 261 58.4 253.9 80.3 navy
line 257.2 91.6 275.9 105.1 navy
line 284.2 102.9 298.5 58.9 navy
line 295.1 55.8 257.7 83 navy
circle 282 109.6 7 thin fill=cream
text 282 106.8 "1" center bold size=6.8
circle 312.4 87.5 7 thin fill=cream
text 312.4 84.7 "2" center bold size=6.8
circle 300.8 51.7 7 thin fill=cream
text 300.8 48.9 "3" center bold size=6.8
circle 263.2 51.7 7 thin fill=cream
text 263.2 48.9 "4" center bold size=6.8
circle 251.6 87.5 7 thin fill=cream
text 251.6 84.7 "5" center bold size=6.8
text 280 7 "K_{5} without the edge 25: planar" center bold size=7.2
line 405.2 107.8 428.6 90.8 navy
line 432.3 80.6 423.3 53.1 navy
line 414.8 46.5 385.8 46.5 navy
line 376.9 52.6 367.9 80.1 navy
line 370.9 90.5 394.3 107.5 navy
line 402 105.5 419 53.1 navy
line 398 105.5 381 53.1 navy
line 429.1 83 384.5 50.6 navy
line 427.8 86.7 372.8 86.7 navy
line 416 50.2 371.4 82.6 navy
circle 400 111.6 6.4 thin fill=pink
text 400 108.8 "1" center bold size=6.4
circle 434.2 86.7 6.4 thin fill=pink
text 434.2 83.9 "2" center bold size=6.4
circle 421.2 46.5 6.4 thin fill=pink
text 421.2 43.7 "3" center bold size=6.4
circle 378.8 46.5 6.4 thin fill=pink
text 378.8 43.7 "4" center bold size=6.4
circle 365.8 86.7 6.4 thin fill=pink
text 365.8 83.9 "5" center bold size=6.4
circle 417.1 99.2 2.6 thin fill=navy
circle 400 46.5 2.6 thin fill=navy
circle 389.4 79 2.6 thin fill=navy
text 400 7 "homeomorphic to K_{5}" center bold size=7.2
:::

## 4.1.2 Kuratowski's theorem

Two graphs are **homeomorphic** if one can be obtained from the other by putting new vertices of degree 2 into edges, or by removing such vertices (merging edges in series). This does not change the planarity.

**Theorem 3 (Kuratowski, 1930; without proof).** A graph is planar **if and only if it does not contain a subgraph that is homeomorphic to K_{5} or to K_{3,3}**.

**How to show that a graph is nonplanar:** find in G five vertices that are pairwise joined by paths without common inner vertices (K_{5}), or two sets of three vertices that are joined in this way (K_{3,3}).

:::note Example 1 (The Petersen graph)
**Question.** Show that the Petersen graph is nonplanar.

**Solution.** The Petersen graph has 10 vertices and 15 edges, and each vertex has the degree 3. Outer circuit: 1 2 3 4 5; spokes: 1–6, 2–7, 3–8, 4–9, 5–10; inner star: 6–8, 8–10, 10–7, 7–9, 9–6.

Take the sets **{1, 7, 8}** and **{2, 6, 10}**. We look for nine paths without common inner vertices:

1–2 is an edge. 1–6 is an edge. 1 to 10: the path 1–5–10.

7–2 is an edge. 7–10 is an edge. 7 to 6: the path 7–9–6.

8–6 is an edge. 8–10 is an edge. 8 to 2: the path 8–3–2.

The inner vertices 5, 9, 3 are all different. So the graph contains a subgraph that is homeomorphic to K_{3,3}, and by Kuratowski's theorem it is **nonplanar**.
:::

:::fig The Petersen graph contains a graph that is homeomorphic to K_{3,3}
type: draw
size: 460 151.6
line 102.5 132.9 144.2 102.6 thick
line 148.7 89.9 132.7 40.9 thick
line 122.1 32.7 70.5 32.7 navy
line 59.4 40.3 43.5 89.3 navy
line 47.3 102.2 89 132.5 thick
line 96 129.6 96 116.2 thick
line 143.6 95.1 130.8 90.9 thick
line 125.4 39.1 117.5 50 thick
line 66.6 39.1 74.5 50 navy
line 48.4 95.1 61.2 90.9 thick
line 98.5 100 109.8 65.1 thick
line 106 61.6 76.3 83.2 thick
line 77.4 88.3 114 88.3 thick
line 116.2 83.6 86.5 62 thick
line 82 64.6 93.3 99.4 thick
circle 96 137.6 8 thin fill=blue
text 96 134.8 "1" center bold size=7
circle 151.2 97.5 8 thin fill=green
text 151.2 94.7 "2" center bold size=7
circle 130.1 32.7 8 thin fill=white
text 130.1 29.9 "3" center bold size=7
circle 61.9 32.7 8 thin fill=white
text 61.9 29.9 "4" center bold size=7
circle 40.8 97.5 8 thin fill=white
text 40.8 94.7 "5" center bold size=7
circle 96 107.6 8 thin fill=green
text 96 104.8 "6" center bold size=7
circle 122.6 88.3 8 thin fill=blue
text 122.6 85.5 "7" center bold size=7
circle 112.5 56.9 8 thin fill=blue
text 112.5 54.1 "8" center bold size=7
circle 79.5 56.9 8 thin fill=white
text 79.5 54.1 "9" center bold size=7
circle 69.4 88.3 8 thin fill=green
text 69.4 85.5 "10" center bold size=7
text 96 7 "(a) the Petersen graph" center bold size=7.2
line 270 115.1 270 48.7 navy
line 275.4 117.1 334.2 46.6 navy
line 277.3 119.2 402.2 44.3 navy
line 334.6 117.1 275.8 46.6 navy
line 340 115.1 340 48.7 navy
line 345.4 117.1 404.2 46.6 navy
line 402.7 119.2 277.8 44.3 navy
line 404.6 117.1 345.8 46.6 navy
line 410 115.1 410 48.7 navy
circle 270 123.6 8.5 thin fill=blue
text 270 120.8 "1" center bold size=7
circle 340 123.6 8.5 thin fill=blue
text 340 120.8 "7" center bold size=7
circle 410 123.6 8.5 thin fill=blue
text 410 120.8 "8" center bold size=7
circle 270 39.6 8.5 thin fill=green
text 270 36.8 "2" center bold size=7
circle 340 39.6 8.5 thin fill=green
text 340 36.8 "6" center bold size=7
circle 410 39.6 8.5 thin fill=green
text 410 36.8 "10" center bold size=7
circle 305 102.6 6 thin fill=white
text 305 100 "5" center bold size=6.4
circle 340 98.4 6 thin fill=white
text 340 95.8 "9" center bold size=6.4
circle 375 102.6 6 thin fill=white
text 375 100 "3" center bold size=6.4
text 340 7 "(b) the same edges, drawn as K_{3,3}" center bold size=7.2
:::

## 4.1.3 Different representations of a planar graph

- **Straight lines (Fáry's theorem):** every simple planar graph can be drawn so that all edges are straight line segments.
- A plane representation divides the plane into **regions** (faces, windows, meshes). A region is described by the edges on its boundary. One region is unlimited: the **infinite (outer) region**.
- **Embedding on a sphere:** a graph can be drawn on a sphere without crossings if and only if it is planar. Use the **stereographic projection**: put the sphere on the plane and project from the north pole.
- On a sphere all regions are alike. By turning the sphere before the projection, **any region can be made the infinite region**.

# 4.2 Euler's Formula

**Theorem 4 (Euler, 1752).** A connected planar graph with n vertices and e edges has in every plane representation

**f = e − n + 2 regions**, that is **n − e + f = 2**

**Proof** by induction on the number of edges. For e = 0 the connected graph has n = 1 and f = 1, and 1 − 0 + 1 = 2. Assume that the formula is true for all connected plane graphs with e − 1 edges. Let G have e edges.

**Case 1: G is a tree.** Then e = n − 1 and there is only one region, so n − e + f = n − (n − 1) + 1 = 2.

**Case 2: G contains a circuit.** Remove one edge of a circuit. G stays connected. This edge separates two different regions, and they become one region. The new graph has n vertices, e − 1 edges and f − 1 regions. By the assumption n − (e − 1) + (f − 1) = 2. So n − e + f = 2.

:::fig The formula of Euler: vertices − edges + regions
type: draw
size: 460 125.6
line 26 113.6 93.4 113.6 navy
line 100 107.6 100 44.2 navy
line 94 37.6 26.6 37.6 navy
line 20 43.6 20 107 navy
line 48 91.6 71.4 91.6 navy
line 78 85.6 78 66.2 navy
line 72 59.6 48.6 59.6 navy
line 42 65.6 42 85 navy
line 24.2 109.4 37.3 96.3 navy
line 95.8 109.4 82.7 96.3 navy
line 95.8 41.8 82.7 54.9 navy
line 24.2 41.8 37.3 54.9 navy
circle 20 113.6 6 thin fill=blue
text 20 110.8 "" center bold size=6.8
circle 100 113.6 6 thin fill=blue
text 100 110.8 "" center bold size=6.8
circle 100 37.6 6 thin fill=blue
text 100 34.8 "" center bold size=6.8
circle 20 37.6 6 thin fill=blue
text 20 34.8 "" center bold size=6.8
circle 42 91.6 6 thin fill=blue
text 42 88.8 "" center bold size=6.8
circle 78 91.6 6 thin fill=blue
text 78 88.8 "" center bold size=6.8
circle 78 59.6 6 thin fill=blue
text 78 56.8 "" center bold size=6.8
circle 42 59.6 6 thin fill=blue
text 42 56.8 "" center bold size=6.8
text 60 73 "F_{1}" center bold size=7.4
text 60 100 "F_{2}" center bold size=7.4
text 89 73 "F_{3}" center bold size=7.4
text 60 45 "F_{4}" center bold size=7.4
text 31 73 "F_{5}" center bold size=7.4
text 124 73 "F_{6}" center bold size=7.4
text 66 7 "8 − 12 + 6 = 2" center bold size=7.2
line 190 99.6 190 72.2 navy
line 185.5 61.7 165 43.9 navy
line 194.5 61.7 215 43.9 navy
line 194.8 69.2 222.7 89.7 navy
line 185.2 69.2 157.3 89.7 navy
circle 190 105.6 6 thin fill=green
text 190 102.8 "" center bold size=6.8
circle 190 65.6 6 thin fill=green
text 190 62.8 "" center bold size=6.8
circle 160 39.6 6 thin fill=green
text 160 36.8 "" center bold size=6.8
circle 220 39.6 6 thin fill=green
text 220 36.8 "" center bold size=6.8
circle 228 93.6 6 thin fill=green
text 228 90.8 "" center bold size=6.8
circle 152 93.6 6 thin fill=green
text 152 90.8 "" center bold size=6.8
text 190 7 "tree: 6 − 5 + 1 = 2" center bold size=7.2
line 296 101.6 323.4 101.6 navy
line 327.3 96.2 313 67.5 navy
line 307.3 67 293 95.7 navy
circle 290 101.6 6 thin fill=cream
text 290 98.8 "" center bold size=6.8
circle 330 101.6 6 thin fill=cream
text 330 98.8 "" center bold size=6.8
circle 310 61.6 6 thin fill=cream
text 310 58.8 "" center bold size=6.8
line 378 105.6 413.4 105.6 navy
line 420 99.6 420 64.2 navy
line 414 57.6 378.6 57.6 navy
line 372 63.6 372 99 navy
line 376.2 101.4 415.3 62.3 navy
circle 372 105.6 6 thin fill=cream
text 372 102.8 "" center bold size=6.8
circle 420 105.6 6 thin fill=cream
text 420 102.8 "" center bold size=6.8
circle 420 57.6 6 thin fill=cream
text 420 54.8 "" center bold size=6.8
circle 372 57.6 6 thin fill=cream
text 372 54.8 "" center bold size=6.8
text 310 85 "1" center bold size=7
text 405 89 "2" center bold size=7
text 386 69 "3" center bold size=7
text 350 37 "4 (outside)" center bold size=7
text 356 7 "k = 2: 7 − 8 + 4 = 3 = k + 1" center bold size=7.2
:::

For a planar graph with **k components**: **n − e + f = k + 1**.

**Theorem 5.** In a **simple** connected planar graph with e > 2 (so n ≥ 3):

**e ≥ (3/2) f** and **e ≤ 3n − 6**

**Proof.** Each region is bounded by at least three edges, and each edge belongs to at most two regions. So 2e ≥ 3f. Put f = e − n + 2 into it: 2e ≥ 3(e − n + 2), so e ≤ 3n − 6.

**If G has no triangle**, each region has at least four edges, so 2e ≥ 4f and **e ≤ 2n − 4**.

**Theorem 6.** Every simple planar graph has a vertex of degree **at most 5**.

**Proof.** If all degrees were at least 6, then 2e ≥ 6n, so e ≥ 3n > 3n − 6. This contradicts theorem 5.

These conditions are **necessary, not sufficient**: K_{3,3} satisfies e ≤ 3n − 6 (9 ≤ 12), but it is not planar.

:::note Example 2 (K_{5} and K_{3,3} with Euler's formula)
**Question.** Use Euler's formula to prove that K_{5} and K_{3,3} are nonplanar.

**Solution.** **K_{5}:** n = 5, e = 10. 3n − 6 = 9 < 10. So e ≤ 3n − 6 is not satisfied: **nonplanar**.

**K_{3,3}:** n = 6, e = 9. It is bipartite, so it has no triangle, and each region would need at least 4 edges. 2n − 4 = 8 < 9: **nonplanar**.
:::

:::note Example 3 (Number of regions)
**Question.** (a) A connected planar graph has 9 vertices with the degrees 2, 2, 2, 3, 3, 3, 4, 4, 5. Find the number of edges and regions. (b) A connected planar 3-regular graph has 12 regions. Find n and e. (c) Show that a simple connected planar graph with 8 vertices and 13 edges cannot be bipartite.

**Solution.**

(a) 2e = 28, e = **14**. f = e − n + 2 = 14 − 9 + 2 = **7**.

(b) 2e = 3n, so n = 2e/3. n − e + 12 = 2 gives e − 2e/3 = 10, so **e = 30 and n = 20**. (This is the graph of the dodecahedron.)

(c) A bipartite graph has no triangle, so e ≤ 2n − 4 = 12. But e = 13 > 12. So it is **not bipartite**.
:::

# 4.3 Detection of Planarity

To test a graph G, first simplify it. These steps do not change the planarity:

1. If G is disconnected, test each component. If G is separable, test each block alone.
2. Remove all **self-loops**.
3. Remove **parallel edges**: keep one edge between each pair of vertices.
4. Remove vertices of degree 2: **merge edges in series**.
5. Repeat the steps 3 and 4 as long as possible.

**Theorem 7.** The reduced graph H of a nonseparable connected graph is

- a **single edge**, or
- a **complete graph with four vertices**, or
- a nonseparable simple graph with **n ≥ 5 and e ≥ 7**.

In the first two cases G is planar. In the third case test **e ≤ 3n − 6**. If it is not satisfied, G is nonplanar. If it is satisfied, look for K_{5} and K_{3,3} (Kuratowski) or try to draw the graph.

:::fig Detection of planarity: the graph is reduced step by step
type: draw
size: 460 130.3
line 24.2 81.2 39.4 101.5 navy
line 51 107.6 76.4 107.6 navy
line 88.2 102 103.4 81.7 navy
line 103.8 70 88.6 49.7 navy
line 77 43.6 51.6 43.6 navy
line 39.8 49.2 24.6 69.5 navy
line 27 75.6 100.4 75.6 navy
circle 20 75.6 7 thin fill=blue
text 20 72.8 "1" center bold size=6.8
circle 44 107.6 7 thin fill=blue
text 44 104.8 "2" center bold size=6.8
circle 84 107.6 7 thin fill=blue
text 84 104.8 "3" center bold size=6.8
circle 108 75.6 7 thin fill=blue
text 108 72.8 "4" center bold size=6.8
circle 84 43.6 7 thin fill=blue
text 84 40.8 "5" center bold size=6.8
circle 44 43.6 7 thin fill=blue
text 44 40.8 "6" center bold size=6.8
pline 28.8 77 31.0 77.4 33.2 77.6 35.4 77.9 37.6 78.2 39.8 78.4 42.0 78.6 44.2 78.8 46.4 79 48.6 79.1 50.8 79.2 53.0 79.4 55.2 79.4 57.4 79.5 59.6 79.6 61.8 79.6 64.0 79.6 66.2 79.6 68.4 79.6 70.6 79.5 72.8 79.4 75.0 79.4 77.2 79.2 79.4 79.1 81.6 79 83.8 78.8 86.0 78.6 88.2 78.4 90.4 78.2 92.6 77.9 94.8 77.6 97.0 77.4 99.2 77 navy
pline 90.1 110.3 91.3 110.4 92.4 110.6 93.6 111.1 94.6 111.8 95.4 112.6 96.2 113.6 96.7 114.7 97.1 115.8 97.2 117 97.1 118.2 96.9 119.4 96.4 120.5 95.8 121.5 95.0 122.4 94.0 123.2 92.9 123.7 91.8 124.1 90.6 124.3 89.4 124.2 88.2 124 87.1 123.5 86.0 122.9 85.1 122.1 84.4 121.2 83.8 120.1 83.4 118.9 83.2 117.8 83.3 116.5 83.5 115.4 83.9 114.2 navy
text 64 7 "the given graph" center bold size=7.2
arrow 122 75.6 140 75.6 red
line 158.2 81.2 173.4 101.5 navy
line 185 107.6 210.4 107.6 navy
line 222.2 102 237.4 81.7 navy
line 237.8 70 222.6 49.7 navy
line 211 43.6 185.6 43.6 navy
line 173.8 49.2 158.6 69.5 navy
line 161 75.6 234.4 75.6 navy
circle 154 75.6 7 thin fill=green
text 154 72.8 "1" center bold size=6.8
circle 178 107.6 7 thin fill=green
text 178 104.8 "2" center bold size=6.8
circle 218 107.6 7 thin fill=green
text 218 104.8 "3" center bold size=6.8
circle 242 75.6 7 thin fill=green
text 242 72.8 "4" center bold size=6.8
circle 218 43.6 7 thin fill=green
text 218 40.8 "5" center bold size=6.8
circle 178 43.6 7 thin fill=green
text 178 40.8 "6" center bold size=6.8
text 198 7 "no loop, no parallel edge" center bold size=7.2
arrow 256 75.6 274 75.6 red
line 297 75.6 352.4 75.6 navy
circle 290 75.6 7 thin fill=cream
text 290 72.8 "1" center bold size=6.8
circle 360 75.6 7 thin fill=cream
text 360 72.8 "4" center bold size=6.8
pline 297.0 78.5 298.8 79.1 300.5 79.7 302.2 80.2 304.0 80.7 305.8 81.2 307.5 81.6 309.2 82 311.0 82.3 312.8 82.6 314.5 82.9 316.2 83.1 318.0 83.3 319.7 83.4 321.5 83.5 323.2 83.6 325.0 83.6 326.8 83.6 328.5 83.5 330.2 83.4 332.0 83.3 333.8 83.1 335.5 82.9 337.2 82.6 339.0 82.3 340.8 82 342.5 81.6 344.2 81.2 346.0 80.7 347.8 80.2 349.5 79.7 351.2 79.1 353.0 78.5 navy
pline 297.0 72.7 298.8 72.1 300.5 71.5 302.2 71 304.0 70.5 305.8 70 307.5 69.6 309.2 69.2 311.0 68.9 312.8 68.6 314.5 68.3 316.2 68.1 318.0 67.9 319.7 67.8 321.5 67.7 323.2 67.6 325.0 67.6 326.8 67.6 328.5 67.7 330.2 67.8 332.0 67.9 333.8 68.1 335.5 68.3 337.2 68.6 339.0 68.9 340.8 69.2 342.5 69.6 344.2 70 346.0 70.5 347.8 71 349.5 71.5 351.2 72.1 353.0 72.7 navy
text 325 7 "series edges merged" center bold size=7.2
arrow 374 75.6 390 75.6 red
line 411 75.6 434.4 75.6 navy
circle 404 75.6 7 thin fill=pink
text 404 72.8 "1" center bold size=6.8
circle 442 75.6 7 thin fill=pink
text 442 72.8 "4" center bold size=6.8
text 422 7 "one edge: planar" center bold size=7.2
:::

:::note Example 4 (Elementary reduction)
**Question.** A graph has the vertices 1, …, 6 and the edges 12, 23, 34, 45, 56, 61, 14, 14 (parallel), 33 (self-loop). Is it planar?

**Solution.** Remove the self-loop 33. Of the parallel edges 14, 14 keep one. Merge in series: the vertices 2 and 3 have the degree 2, so 12, 23, 34 become one edge 14. In the same way 45, 56, 61 become an edge 14. Now there are three parallel edges 14. Keep one. A **single edge** is left, so the graph is **planar**.
:::

# 4.4 Geometric Dual

Take a plane representation of G with the regions F_{1}, F_{2}, …, F_{f}.

**Construction of the dual G*:**

1. Put a point p_{i} in each region F_{i}.
2. If two regions F_{i} and F_{j} have a **common edge**, join p_{i} and p_{j} by a line that crosses this edge exactly once. Two common edges give two parallel lines.
3. For an edge that lies **in only one region** (a pendant edge or a bridge), draw a **self-loop** at p_{i} that crosses this edge.

:::fig Construction of the geometric dual: one vertex in each region, one line across each edge
type: draw
size: 460 156.9
line 69 111.1 138.4 111.1 navy
line 144 106.1 144 36.7 navy
line 139 31.1 69.6 31.1 navy
line 64 36.1 64 105.5 navy
line 67.5 34.6 140 107.1 navy
line 149 111.1 178.4 111.1 navy
circle 64 111.1 5 thin fill=blue
text 64 108.3 "" center bold size=6.8
circle 144 111.1 5 thin fill=blue
text 144 108.3 "" center bold size=6.8
circle 144 31.1 5 thin fill=blue
text 144 28.3 "" center bold size=6.8
circle 64 31.1 5 thin fill=blue
text 64 28.3 "" center bold size=6.8
circle 184 111.1 5 thin fill=blue
text 184 108.3 "" center bold size=6.8
pline 92.0 85.1 93.3 83.7 95.1 81.7 97.3 79.4 99.7 76.8 102.3 74 105.0 71.1 107.7 68.2 110.3 65.4 112.7 62.8 114.9 60.5 116.7 58.5 118.0 57.1 red
pline 118.0 57.1 119.9 57.2 122.2 57.3 124.8 57.4 127.6 57.5 130.8 57.6 134.2 57.7 138.0 57.9 141.9 58.1 146.1 58.3 150.5 58.5 155.2 58.8 160.0 59.1 165.4 59.5 171.6 59.9 178.4 60.5 185.6 61 193.1 61.6 200.6 62.2 208.0 62.8 215.0 63.4 221.5 63.9 227.3 64.4 232.2 64.8 236.0 65.1 red
pline 118.0 57.1 118.1 55.2 118.0 52.7 117.9 49.7 117.8 46.3 117.7 42.6 117.6 38.9 117.7 35 118.0 31.2 118.5 27.7 119.3 24.4 120.5 21.5 122.0 19.1 123.9 17.1 126.2 15.2 128.7 13.6 131.6 12.1 134.6 10.7 137.9 9.6 141.3 8.7 144.9 7.9 148.6 7.4 152.3 7.1 156.2 7 160.0 7.1 164.0 7.5 168.4 8.1 173.1 9 178.0 10.1 183.0 11.4 188.0 12.9 193.0 14.5 197.8 16.4 202.4 18.3 206.7 20.5 210.6 22.7 214.0 25.1 217.0 27.8 219.8 31 222.3 34.5 224.5 38.3 226.5 42.2 228.4 46.2 230.0 50.2 231.5 53.9 232.8 57.4 234.0 60.5 235.0 63.1 236.0 65.1 red
pline 92.0 85.1 92.5 87 92.9 89.5 93.4 92.5 93.9 95.9 94.4 99.6 95.1 103.3 96.0 107.2 97.0 111 98.3 114.5 99.9 117.8 101.8 120.7 104.0 123.1 106.6 125.1 109.5 126.8 112.8 128.3 116.3 129.7 120.0 130.9 124.0 131.9 128.1 132.7 132.4 133.4 136.7 134 141.1 134.4 145.6 134.8 150.0 135.1 154.6 135.3 159.6 135.4 164.8 135.3 170.1 135.2 175.6 134.9 181.1 134.5 186.6 133.9 191.9 133.2 196.9 132.4 201.7 131.5 206.1 130.4 210.0 129.1 213.5 127.7 216.9 126.1 220.0 124.3 222.8 122.4 225.5 120.3 227.9 118.1 230.1 115.8 232.1 113.4 233.9 110.9 235.4 108.4 236.8 105.8 238.0 103.1 238.9 100.2 239.4 97 239.6 93.6 239.5 89.9 239.2 86.2 238.8 82.5 238.2 78.8 237.6 75.4 237.1 72.2 236.6 69.4 236.2 67 236.0 65.1 red
pline 92.0 85.1 89.6 85.3 86.3 85.4 82.5 85.5 78.1 85.5 73.5 85.7 68.6 85.9 63.7 86.2 59.0 86.7 54.5 87.3 50.4 88.3 46.8 89.5 44.0 91.1 41.7 93.1 39.5 95.5 37.5 98.4 35.8 101.5 34.3 104.8 33.1 108.2 32.3 111.7 31.8 115.2 31.7 118.5 32.0 121.7 32.8 124.6 34.0 127.1 35.7 129.4 37.7 131.6 40.1 133.6 42.8 135.6 46.0 137.5 49.5 139.2 53.5 140.9 57.9 142.4 62.7 143.7 68.0 145 73.7 146.1 80.0 147.1 87.1 148 95.2 148.8 104.1 149.4 113.7 150 123.7 150.4 134.0 150.7 144.3 150.9 154.5 150.9 164.4 150.7 173.7 150.4 182.3 149.8 190.0 149.1 197.1 148.2 204.0 147.3 210.7 146.2 217.1 145 223.2 143.7 228.9 142.1 234.1 140.3 238.9 138.3 243.1 136 246.7 133.4 249.7 130.4 252.0 127.1 253.3 123.1 253.7 118.4 253.1 113 251.9 107.1 250.1 101 247.9 94.7 245.5 88.6 243.0 82.7 240.7 77.2 238.6 72.3 237.0 68.2 236.0 65.1 red
pline 236.0 65.1 233.5 66.2 230.2 67.5 226.4 69.1 222.0 70.9 217.3 72.8 212.4 74.9 207.5 77 202.5 79.1 197.8 81.2 193.3 83.3 189.4 85.3 186.0 87.1 183.0 88.8 180.2 90.6 177.5 92.3 175.0 94 172.7 95.7 170.6 97.3 168.7 99 167.0 100.7 165.6 102.3 164.4 103.9 163.6 105.5 163.0 107.1 162.8 108.8 163.0 110.5 163.5 112.3 164.3 114.2 165.3 116.1 166.6 117.9 168.0 119.5 169.5 121.1 171.1 122.5 172.8 123.6 174.4 124.5 176.0 125.1 177.6 125.5 179.2 125.8 180.9 126 182.7 126 184.6 125.8 186.6 125.5 188.6 124.9 190.7 124 192.9 122.8 195.2 121.3 197.5 119.4 200.0 117.1 202.7 114.1 205.7 110.4 209.0 106 212.4 101.1 216.0 95.9 219.5 90.6 222.9 85.3 226.2 80.2 229.2 75.5 231.9 71.3 234.2 67.8 236.0 65.1 red
circle 92 85.1 7 thin fill=pink
text 92 82.5 "p_{1}" center bold size=6.4
circle 118 57.1 7 thin fill=pink
text 118 54.5 "p_{2}" center bold size=6.4
circle 236 65.1 7 thin fill=pink
text 236 62.5 "p_{3}" center bold size=6.4
text 300 116.5 "Blue vertices: the graph G" left bold size=7.4
text 300 104.5 "n = 5, e = 6, f = 3" left size=7.4
text 300 82.5 "Pink vertices: the dual" left bold size=7.4
text 300 70.5 "3 vertices, 6 edges, 5 regions" left size=7.4
text 300 48.5 "The pendant edge of G gives" left size=7.4
text 300 37.5 "a self-loop at p_{3}" left size=7.4
:::

**Properties:**

| In G | In G* |
|---|---|
| Edge | Edge (one to one): e* = e |
| Region | Vertex: n* = f |
| Vertex | Region: f* = n |
| Self-loop | Pendant edge |
| Pendant edge | Self-loop |
| Edges in series | Parallel edges |
| Degree of a region (number of its edges) | Degree of the vertex |
| Circuit | Cut-set |
| Rank r, nullity μ | r* = μ, μ* = r |

- G* is also planar, and the dual of G* is G (if G is connected).
- Different plane representations of the same graph can have **non-isomorphic** duals. All duals of a graph are 2-isomorphic.
- **Theorem 8. A graph has a dual if and only if it is planar.**
- A graph that is isomorphic to its dual is **self-dual**. Then n = f, so e = 2n − 2. Example: **K_{4}** (n = 4, e = 6, f = 4) and all wheels.

:::note Example 5 (Find the dual)
**Question.** (a) Find n*, e*, f* of the dual of a connected plane graph with 6 vertices and 10 edges. (b) What is the dual of the circuit C_{n}? (c) Show that K_{4} is self-dual.

**Solution.**

(a) f = 10 − 6 + 2 = 6. So **n* = 6, e* = 10, f* = 6**.

(b) C_{n} has two regions, inside and outside, with n common edges. The dual has **two vertices joined by n parallel edges**.

(c) K_{4} has 4 regions, and each two of them have exactly one common edge. So the dual has 4 vertices, and each two are joined by exactly one edge: again **K_{4}**.
:::

# 4.5 Matrix Representation of Graphs

A computer needs a graph in the form of numbers. We use this graph in the examples below: the vertices v_{1}, …, v_{5} and the edges

a = v_{1}v_{2}, b = v_{2}v_{3}, c = v_{1}v_{3}, d = v_{3}v_{4}, e = v_{2}v_{4}, f = v_{4}v_{5}

:::fig The graph that is used for the matrices
type: draw
size: 460 124
line 42.2 67.2 105.2 103.5 navy
line 114 99 114 26.6 navy
line 42.2 57.8 105.2 21.5 navy
line 122.2 21.2 185.2 57.5 navy
line 122.2 103.8 185.2 67.5 navy
line 203.5 62.5 253.9 62.5 navy
circle 34 62.5 9.5 thin fill=blue
text 34 59.7 "v_{1}" center bold size=7.6
circle 114 108.5 9.5 thin fill=blue
text 114 105.7 "v_{2}" center bold size=7.6
circle 114 16.5 9.5 thin fill=blue
text 114 13.7 "v_{3}" center bold size=7.6
circle 194 62.5 9.5 thin fill=blue
text 194 59.7 "v_{4}" center bold size=7.6
circle 264 62.5 9.5 thin fill=blue
text 264 59.7 "v_{5}" center bold size=7.6
text 70 89.8 "a" center bold size=7.8
text 121 59.9 "b" center bold size=7.8
text 70 30 "c" center bold size=7.8
text 158 30 "d" center bold size=7.8
text 158 89.8 "e" center bold size=7.8
text 229 67.9 "f" center bold size=7.8
text 296 93.9 "Circuits:" left bold size=7.4
text 364 93.9 "abc, bde, acde" left size=7.4
text 296 75.9 "Spanning tree:" left bold size=7.4
text 364 75.9 "a, b, d, f (for example)" left size=7.4
text 296 57.9 "Rank:" left bold size=7.4
text 364 57.9 "5 − 1 = 4" left size=7.4
text 296 39.9 "Nullity:" left bold size=7.4
text 364 39.9 "6 − 5 + 1 = 2" left size=7.4
:::

## 4.5.1 Incidence matrix

For a graph with n vertices, e edges and no self-loops, the **incidence matrix A(G)** is an n × e matrix. The rows are the vertices, the columns the edges:

**a_{ij} = 1 if the edge e_{j} is incident with the vertex v_{i}, and 0 otherwise**

| A | a | b | c | d | e | f |
|---|---|---|---|---|---|---|
| **v_{1}** | 1 | 0 | 1 | 0 | 0 | 0 |
| **v_{2}** | 1 | 1 | 0 | 0 | 1 | 0 |
| **v_{3}** | 0 | 1 | 1 | 1 | 0 | 0 |
| **v_{4}** | 0 | 0 | 0 | 1 | 1 | 1 |
| **v_{5}** | 0 | 0 | 0 | 0 | 0 | 1 |

**Properties:**

1. Every edge has two end vertices, so each **column has exactly two 1s**.
2. The number of 1s in a row is the **degree** of the vertex.
3. A row with only 0s is an **isolated vertex**.
4. **Parallel edges** give identical columns.
5. If G is disconnected, A can be written in blocks A(g_{1}), A(g_{2}), … on the diagonal.
6. Two graphs are isomorphic if and only if their incidence matrices differ only by the order of rows and columns.

**Theorem 9.** The rank of the incidence matrix (modulo 2) of a **connected graph with n vertices is n − 1**.

**Proof.** In each column there are two 1s, so the sum of all rows modulo 2 is the zero row. So the rank is at most n − 1. Now let the sum of some m rows be zero, 1 ≤ m ≤ n − 1. Then no edge has exactly one end in these m vertices, so these vertices are not joined with the others. This is impossible in a connected graph. So any n − 1 rows are independent, and the rank is n − 1.

With k components the rank is n − k. If one row is removed, we get the **reduced incidence matrix A_{f}** with n − 1 rows. The missing vertex is the **reference vertex**. The n − 1 columns of a **spanning tree** form a nonsingular submatrix of it.

## 4.5.2 Adjacency matrix

The **adjacency matrix X(G)** of a graph without parallel edges is an n × n matrix:

**x_{ij} = 1 if there is an edge between v_{i} and v_{j}, and 0 otherwise**

| X | v_{1} | v_{2} | v_{3} | v_{4} | v_{5} |
|---|---|---|---|---|---|
| **v_{1}** | 0 | 1 | 1 | 0 | 0 |
| **v_{2}** | 1 | 0 | 1 | 1 | 0 |
| **v_{3}** | 1 | 1 | 0 | 1 | 0 |
| **v_{4}** | 0 | 1 | 1 | 0 | 1 |
| **v_{5}** | 0 | 0 | 0 | 1 | 0 |

**Properties:**

1. X is **symmetric**. The diagonal is 0 if there are no self-loops; a 1 on the diagonal is a self-loop.
2. Without self-loops the sum of a row is the degree of the vertex.
3. The entry (i, j) of **X^{r}** is the number of different edge sequences of r edges between v_{i} and v_{j}.
4. In X² the diagonal entry (i, i) is the degree of v_{i} (no self-loops). In X³ the diagonal entry is twice the number of triangles through v_{i}, so the number of triangles is **trace(X³)/6**.
5. G is **connected** if and only if **Y = X + X² + … + X^{n−1}** has no zero entry outside the diagonal.
6. G is disconnected if and only if X can be written in diagonal blocks.

For a digraph, x_{ij} = 1 if there is an edge **from v_{i} to v_{j}**. Then the row sum is the out-degree and the column sum the in-degree, and X need not be symmetric.

:::note Example 6 (Powers of the adjacency matrix)
**Question.** For the graph above find X². How many edge sequences of length 2 join v_{2} and v_{3}? How many triangles has the graph?

**Solution.**

| X² | v_{1} | v_{2} | v_{3} | v_{4} | v_{5} |
|---|---|---|---|---|---|
| **v_{1}** | 2 | 1 | 1 | 2 | 0 |
| **v_{2}** | 1 | 3 | 2 | 1 | 1 |
| **v_{3}** | 1 | 2 | 3 | 1 | 1 |
| **v_{4}** | 2 | 1 | 1 | 3 | 0 |
| **v_{5}** | 0 | 1 | 1 | 0 | 1 |

The diagonal shows the degrees 2, 3, 3, 3, 1. Between v_{2} and v_{3} there are **2** sequences: through v_{1} (a, c) and through v_{4} (e, d).

The diagonal of X³ is 2, 4, 4, 2, 0. The sum is 12, so there are 12/6 = **2 triangles**: v_{1}v_{2}v_{3} and v_{2}v_{3}v_{4}.
:::

## 4.5.3 Circuit matrix

Let G have q different circuits and e edges. The **circuit matrix B(G)** is a q × e matrix:

**b_{ij} = 1 if the circuit i contains the edge e_{j}, and 0 otherwise**

The graph above has three circuits: {a, b, c}, {b, d, e} and {a, c, d, e}.

| B | a | b | c | d | e | f |
|---|---|---|---|---|---|---|
| **Circuit 1** | 1 | 1 | 1 | 0 | 0 | 0 |
| **Circuit 2** | 0 | 1 | 0 | 1 | 1 | 0 |
| **Circuit 3** | 1 | 0 | 1 | 1 | 1 | 0 |

1. A column of 0s belongs to an edge that is in **no circuit** (here f).
2. The number of 1s in a row is the **length** of the circuit.
3. Row 3 is the ring sum (sum modulo 2) of the rows 1 and 2.
4. **Theorem 10.** If the columns of A and B are in the same order, **A · B^{T} = B · A^{T} = 0 (mod 2)**. Reason: a vertex v and a circuit have either no common edge or exactly two.
5. The rank of B is **e − n + 1** for a connected graph. The submatrix of the fundamental circuits, **B_{f} = [I | B_{t}]**, has this number of rows.

Here the rank is 6 − 5 + 1 = **2**: two fundamental circuits.

## 4.5.4 Path matrix

The **path matrix P(x, y)** is defined for **two given vertices** x and y. Its rows are the different paths between x and y:

**p_{ij} = 1 if the edge e_{j} lies in the path i, and 0 otherwise**

For x = v_{1} and y = v_{5} in the graph above, the paths are {a, e, f}, {c, d, f}, {a, b, d, f} and {c, b, e, f}:

| P(v_{1}, v_{5}) | a | b | c | d | e | f |
|---|---|---|---|---|---|---|
| **Path 1** | 1 | 0 | 0 | 0 | 1 | 1 |
| **Path 2** | 0 | 0 | 1 | 1 | 0 | 1 |
| **Path 3** | 1 | 1 | 0 | 1 | 0 | 1 |
| **Path 4** | 0 | 1 | 1 | 0 | 1 | 1 |

1. A column of **0s** is an edge that is in no path between x and y.
2. A column of **1s** is an edge that is in **every** path (here f).
3. There is no row of 0s.
4. The ring sum of any two rows is a circuit or a union of edge-disjoint circuits.
5. **Theorem 11.** A · P^{T}(x, y) = M (mod 2), where M has 1s in the two rows x and y and 0s in all the other rows.

:::note Common mistakes in this module
- Calling a graph nonplanar because one drawing has crossings.
- Forgetting the infinite region when the regions are counted.
- Using e ≤ 3n − 6 to prove that a graph is planar. It can only prove that it is not planar.
- Using e ≤ 2n − 4 for a graph with triangles.
- Forgetting the self-loop in the dual for a pendant edge or a bridge.
- Drawing only one dual edge when two regions have several common edges.
- Mixing up the incidence matrix (vertices × edges) and the adjacency matrix (vertices × vertices).
- Forgetting that the sums are modulo 2 in the theorems on A, B and P.
:::

# 4.6 Practice (with answers)

:::panel
1. A connected planar graph has 10 vertices and 15 edges. How many regions has it? **Answer:** 7
2. Is a simple graph with 7 vertices and 16 edges planar? **Answer:** No, 3n − 6 = 15
3. What is the largest number of edges of a simple planar graph with 9 vertices? **Answer:** 21
4. A plane graph with 3 components has 12 vertices and 14 edges. Find f. **Answer:** f = e − n + k + 1 = 6
5. How many edges must be removed from K_{5} to make it planar? **Answer:** 1
6. A self-dual graph has 7 vertices. How many edges has it? **Answer:** 12
7. Find the rank of the incidence matrix of a connected graph with 11 vertices. **Answer:** 10
8. What does a column of 1s in a path matrix mean? **Answer:** The edge is in every path between x and y
9. How many 1s has the adjacency matrix of a simple graph with 9 edges? **Answer:** 18
10. What is the dual of a tree with 4 edges? **Answer:** One vertex with 4 self-loops
:::

# Quick Revision

:::panel
- Planar: can be drawn without crossings. K_{5} and K_{3,3} are not planar.
- Kuratowski: planar ⇔ no subgraph homeomorphic to K_{5} or K_{3,3}.
- Euler: n − e + f = 2 (connected); with k components n − e + f = k + 1.
- Simple planar: e ≤ 3n − 6; without triangles e ≤ 2n − 4; some degree ≤ 5.
- Planarity test: remove loops and parallel edges, merge series edges.
- Dual: a vertex in each region, an edge across each edge. n* = f, e* = e, f* = n.
- Self-dual: e = 2n − 2. A graph has a dual ⇔ it is planar.
- Incidence matrix: n × e, two 1s in each column, rank n − 1.
- Adjacency matrix: n × n, symmetric; X^{r} counts edge sequences of r edges.
- Circuit matrix: rank e − n + 1; A B^{T} = 0 (mod 2).
- Path matrix P(x, y): the rows are the paths between x and y.
:::

# 4.7 Important Exam Questions

:::panel
1. Define a planar graph. Show that K_{5} and K_{3,3} are nonplanar.
2. Write the common properties of Kuratowski's two graphs. State Kuratowski's theorem.
3. State and prove Euler's formula for a connected planar graph.
4. Prove that in a simple connected planar graph with n vertices and e edges (e > 2), e ≤ 3n − 6. Is the converse true?
5. Show that every simple planar graph has a vertex of degree at most 5.
6. Explain the steps for the detection of planarity with an example.
7. Explain the construction of the geometric dual with an example. Write the relations between a graph and its dual.
8. Define a self-dual graph. Show that a self-dual graph with n vertices has 2n − 2 edges.
9. Define the incidence matrix and write its properties. Prove that its rank is n − 1 for a connected graph.
10. Define the adjacency matrix with an example and write its properties.
11. Define the circuit matrix. Prove that A · B^{T} = 0 (mod 2).
12. Define the path matrix and write the path matrix for two given vertices.
:::
