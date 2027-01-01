---
code: BCS405B
subject: Graph Theory
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with proofs, diagrams, algorithms and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Introduction to Graphs

## Basic Definitions :: Define a graph, a self-loop, parallel edges, a simple graph, a multigraph, a null graph, an isolated vertex and a pendant vertex, with a diagram. [8 marks]

@1 sec 1.1

@1 from - **Isolated vertex:** .. - **Null graph:**

## The Königsberg Bridge Problem :: Explain the problem of the seven bridges of Königsberg and its solution with a graph. [6 marks]

@1 sec 1.1.1

## Applications of Graphs :: Explain the applications of graphs. Nine members of a club sit at a round table each day, always with different neighbours. For how many days can this continue? [8 marks]

@1 sec 1.1.2

**The seating problem**

@1 ex 1 skip 1

@no 1

## Handshaking Theorem :: Prove that the sum of the degrees is twice the number of edges, and that the number of vertices of odd degree is even. A graph has 15 edges, 3 vertices of degree 4, and all the others have the degree 3. Find the number of vertices. [8 marks]

@1 from **Theorem 1.** The sum of the degrees .. **Proof.** Divide the sum

**The given graph.** 3 × 4 + 3(n − 3) = 2 × 15 = 30. So 3(n − 3) = 18, n − 3 = 6 and **n = 9**.

## Degree Sequences :: Is there a simple graph with the degrees (a) 2, 2, 3, 4, 5, 5; (b) 3, 3, 3, 3; (c) 1, 1, 3, 3; (d) 2, 3, 3, 4, 4, 5? [6 marks]

@1 ex 3 skip 1

## Degrees in a Simple Graph :: Prove that a simple graph with n vertices has at most n(n − 1)/2 edges. Show that in a simple graph with two or more vertices, two vertices have the same degree. [7 marks]

@1 from **Theorem 3.** A simple graph with n .. **Proof.** The possible degrees

## Special Graphs :: Define complete graph, cycle, wheel, hypercube and complete bipartite graph. Draw them and write their numbers of vertices and edges. [8 marks]

@1 sec 1.3

## Bipartite Graphs :: Define a bipartite graph. Prove that a graph is bipartite if and only if it has no circuit of odd length. Which of C_{5}, C_{6}, K_{4}, Q_{3} are bipartite? [8 marks]

@1 sec 1.3.1

**The given graphs**

@1 ex 4 skip 3 take 2

@no 4

## Isomorphism :: Define the isomorphism of graphs. Write the necessary conditions. Show that the two graphs in part (a) of the figure are isomorphic and those in part (b) are not. [10 marks]

@1 sec 1.4

**Part (a)**

@1 ex 5 skip 1

**Part (b)**

@1 ex 6 skip 1

@no 5

@no 6

## Subgraphs :: Define a subgraph, a spanning subgraph and an induced subgraph. (a) How many spanning subgraphs has a graph with e edges? (b) How many triangles has K_{4}? (c) How many simple graphs are there with four labelled vertices? [6 marks]

@1 sec 1.5

**The given questions**

@1 ex 7 skip 1

@no 7

## Walks, Paths and Circuits :: Define walk, path and circuit. In the graph of the figure, name the sequences (a) a 1 b 2 c 3 d 4 b 6 e, (b) a 1 b 2 c 3 d, (c) b 2 c 3 d 4 b, (d) a 1 b 6 e 7 f 8 b, (e) b 2 c 3 d 4 b 6 e 7 f 8 b. [8 marks]

@1 sec 1.6

**The given sequences**

@1 ex 8 skip 1

@no 8

## Connected Graphs and Components :: Define connected and disconnected graphs and components. Prove that a graph is disconnected if and only if V can be divided into two sets with no edge between them. Prove that two vertices of odd degree are joined by a path if they are the only ones. [10 marks]

@1 from A graph is **connected** .. **Proof.** Let v_{1} and v_{2} be

## Largest Number of Edges with k Components :: Prove that a simple graph with n vertices and k components has at most (n − k)(n − k + 1)/2 edges. Find this number for n = 10 and k = 3. Must a simple graph with 8 vertices and 22 edges be connected? [10 marks]

@1 from **Theorem 3.** A **simple graph .. **Result:**

**The given numbers**

(a) (10 − 3)(10 − 3 + 1)/2 = 7 × 8/2 = **28**.

(b) (n − 1)(n − 2)/2 = 7 × 6/2 = 21 < 22. **Yes**, it must be connected.

## Smallest Number of Edges and Smallest Degree :: (a) Show that a connected graph with n vertices has at least n − 1 edges. (b) Prove that a simple graph with n vertices in which every degree is at least (n − 1)/2 is connected. [6 marks]

**(a)** Start with the n vertices without edges: n components. Each new edge can join two components to one, so it lowers the number of components by at most 1. To come from n components to 1 we need at least **n − 1** edges.

**(b)**

@1 ex 10 skip 1

# Module 2: Eulerian and Hamiltonian Graphs

## Euler Graphs :: Define an Euler line and an Euler graph. Prove that a connected graph is an Euler graph if and only if every vertex has an even degree. [10 marks]

@2 from If a closed walk in a graph .. (⇐) Let every degree be even.

## Open Euler Lines and Unicursal Graphs :: Define a unicursal graph. Prove that a connected graph with exactly 2k odd vertices can be divided into k edge-disjoint unicursal subgraphs. [8 marks]

@2 from **Open Euler line .. **Proof.** Join the odd

@2 fig Euler line with

## Decomposition into Circuits :: Prove that a connected graph is an Euler graph if and only if it can be decomposed into edge-disjoint circuits. [6 marks]

@2 from **Theorem.** A connected graph is an Euler graph if .. **Proof.** If G is a union

## Fleury's Algorithm :: Explain Fleury's algorithm. Find an Euler line in the graph with the edges ab, bc, ca, cd, de, ec, ef, fa, ae. [7 marks]

@2 sec 2.1.1

**The given graph**

@2 ex 2 skip 1

@no 1

@no 2

@no 3

## Euler Lines in Special Graphs :: For which values of n and m do K_{n}, C_{n}, W_{n}, Q_{n} and K_{m,n} have an Euler line? Which K_{m,n} are unicursal? [7 marks]

A connected graph has an Euler line if and only if all its degrees are even. It is unicursal if exactly two degrees are odd.

@2 ex 1 skip 3

## Operations on Graphs :: Explain the operations on graphs: union, intersection, ring sum, decomposition, deletion, fusion and complement. G_{1} has the edges ab, bc, cd, da, ac and G_{2} the edges ac, cd, de, ea. Find the union, intersection and ring sum. [10 marks]

@2 sec 2.2

**The given graphs**

@2 ex 4 skip 1

@no 4

@no 5

## Self-Complementary Graphs :: What is a self-complementary graph? Show that it has 4k or 4k + 1 vertices. Show that C_{5} is self-complementary. [6 marks]

In the **complement** of a simple graph G, two vertices are joined if and only if they are not joined in G. G is **self-complementary** if it is isomorphic to its complement.

@2 ex 5 skip 1

## Hamiltonian Circuits in Complete Graphs :: Define Hamiltonian path and circuit. Prove that in a complete graph with n vertices, n odd and n ≥ 3, there are (n − 1)/2 edge-disjoint Hamiltonian circuits. [8 marks]

@2 from A **Hamiltonian circuit** is .. - **No simple test**

@2 from **Theorem.** In a complete graph .. **Number of different

@2 fig Hamiltonian circuits and

## Dirac's and Ore's Theorems :: State the theorems of Dirac and Ore. Show that the conditions are not necessary. (a) Show that the cube Q_{3} is Hamiltonian. (b) Show that K_{2,3} has a Hamiltonian path but no Hamiltonian circuit. (c) A simple graph has 8 vertices of degree 4. Is it Hamiltonian? [8 marks]

@2 from **Theorem (Dirac, 1952).** .. These conditions are **sufficient

@2 from **Useful necessary conditions:** .. 3. A bipartite graph

**The given questions**

@2 ex 6 skip 1

## Euler and Hamilton Compared :: Compare an Euler line and a Hamiltonian circuit. Give an example of a graph that is (a) both Eulerian and Hamiltonian, (b) only Eulerian, (c) only Hamiltonian, (d) neither. [8 marks]

@2 table | Passes exactly once

**Examples**

@2 ex 7 skip 1

@sub ; see the last example => , but 2 ≠ 3 vertices in the two sets

## Travelling Salesman Problem :: Explain the travelling salesman problem. Find a route with the nearest neighbour method from A for five cities with the distances AB 7, AC 6, AD 10, AE 13, BC 7, BD 10, BE 10, CD 5, CE 9, DE 6. Is it the best route? [10 marks]

@2 sec 2.4

**The given cities**

**Nearest neighbour from A:** A → C (6) → D (5) → E (6) → B (10) → A (7). Total = 6 + 5 + 6 + 10 + 7 = **34**.

@2 table | A B C D E A

**All 12 routes** are in the table. The smallest length is 34 (the same route in the other direction), so it is the **best route**. In general the method does not always find the best route.

@no 8

## Digraphs and Their Types :: Define a digraph, in-degree and out-degree. Show that the sum of the in-degrees equals the sum of the out-degrees. Explain the types of digraphs, with diagrams. [8 marks]

@2 sec 2.5

@2 sec 2.5.1

## Connected Digraphs and Euler Digraphs :: Define strongly and weakly connected digraphs. Prove that a connected digraph is an Euler digraph if and only if it is balanced. A digraph has the edges (1, 2), (2, 3), (3, 1), (3, 4), (4, 5), (5, 4). Find the degrees and the strong components. [10 marks]

@2 sec 2.5.2

@drop :::fig

**The given digraph**

@2 ex 9 skip 1

@no 9

@no 10

## The Teleprinter Problem :: Find a circular sequence of 0s and 1s, as long as possible, in which no group of three consecutive bits occurs twice. [6 marks]

@2 ex 10 skip 1

@2 fig The digraph of

## Digraphs and Binary Relations :: Explain the relation between digraphs and binary relations. Draw conclusions for x R y if x is greater than y on the set {3, 4, 5, 7, 8}, and for x ≡ y (mod 2) on the same set. [10 marks]

@2 sec 2.6

**The given relations**

@2 ex 11 skip 1

@no 11

@drop :::note Common mistakes

# Module 3: Trees

## Trees and the Number of Edges :: Define a tree and a forest. Prove that a tree with n vertices has n − 1 edges. [8 marks]

@3 from A **tree** is a **connected .. A **tree** is a

@3 fig A tree, a forest

**Lemma.** There is exactly one path between every pair of vertices in a tree, because two different paths would form a circuit.

@3 from **Theorem 3.** .. **Proof** by induction on n.

@sub By theorem 1 => By the lemma

@sub **Theorem 3.** => **Theorem.**

## Trees and Unique Paths :: Prove that a graph G is a tree if and only if there is one and only one path between every pair of vertices. [6 marks]

@3 from **Theorem 1.** .. **Proof.** There is a path between every

## Connected Graphs with n − 1 Edges :: Prove that a connected graph with n vertices and n − 1 edges is a tree. Write five equivalent definitions of a tree. [7 marks]

@3 from **Theorem 4.** .. 5. G is minimally

@sub This contradicts theorem 3. => But a tree with n vertices has n − 1 edges: a contradiction.

## Pendant Vertices in a Tree :: Prove that a tree with two or more vertices has at least two pendant vertices. A tree has 4 vertices of degree 2, 1 of degree 3, 2 of degree 4 and 1 of degree 5. Find the number of pendant vertices. [7 marks]

@3 sec 3.2.1

**The given tree**

@3 ex 1 skip 1

@no 1

## Distance and Centres in a Tree :: Define distance, eccentricity, centre, radius and diameter. Prove that every tree has one or two centres. Find the centre of the tree with the edges ab, bc, cd, de, ef, cg, dh. [10 marks]

@3 sec 3.2.2

**The given tree**

@3 ex 2 skip 1

@no 2

## Rooted and Binary Trees :: Define rooted and binary trees. Prove that the number of vertices n of a binary tree is odd and that it has (n + 1)/2 pendant vertices. Find the pendant vertices and the smallest and largest height for n = 13. [8 marks]

@3 sec 3.3

**The given tree**

@3 ex 3 skip 1

@no 3

@no 4

## Weighted Path Length :: What is the weighted path length of a binary tree? Find its smallest value for the pendant weights 0.5, 0.12, 0.2, 0.1, 0.08. [6 marks]

If the pendant vertices have the weights w_{j} and the levels l_{j}, the weighted path length is **Σ w_{j} l_{j}**.

@3 ex 4 skip 1

## Counting Trees and Cayley's Theorem :: State Cayley's theorem and prove it with Prüfer sequences. (a) Find the Prüfer sequence of the tree with the edges 1–4, 2–4, 3–5, 4–5, 5–6. (b) Find the tree with the sequence (2, 2, 5). [10 marks]

@3 sec 3.4

**The given trees**

@3 ex 5 skip 1

@no 5

## Spanning Trees :: Define a spanning tree, a branch and a chord. Prove that every connected graph has at least one spanning tree. Define rank and nullity. [7 marks]

@3 from A **spanning tree** T of .. - **Rank r

## Fundamental Circuits :: What is a fundamental circuit? G has the edges a = 12, b = 23, c = 34, d = 45, e = 51, f = 24, g = 25. For the spanning tree T = {a, b, f, g}, find the rank, the nullity and the fundamental circuits. [7 marks]

@3 from **Fundamental circuit.** .. **Fundamental circuit

@3 fig A spanning tree, its

**The given graph**

@3 ex 6 skip 1

## Kruskal's and Prim's Algorithms :: Explain the algorithms of Kruskal and Prim. Find a shortest spanning tree of the graph with the edges AB 4, AC 2, BC 5, BD 10, CD 8, CE 3, DE 7, DF 6, EF 9. [8 marks]

@3 sec 3.5.1

**The given graph**

@3 ex 7 skip 1

@no 7

## Cut-Sets :: Define a cut-set and a fundamental cut-set. Prove that every circuit has an even number of edges in common with every cut-set. Find the fundamental cut-sets of the graph with the edges a = 12, b = 23, c = 34, d = 45, e = 51, f = 24, g = 25 for the spanning tree {a, b, f, g}. [10 marks]

@3 sec 3.6

**The given graph**

@3 ex 8 skip 1

@no 8

## Vertex and Edge Connectivity :: Define vertex connectivity, edge connectivity, cut-vertex and separable graph. Show that κ ≤ λ ≤ δ ≤ 2e/n. [10 marks]

@3 sec 3.7

@no 9

@drop :::note Common mistakes

## Connectivity of Networks :: (a) Eight computers are to be joined with 16 cables. What is the best possible edge connectivity? (b) Two copies of K_{4} have one common vertex. Find κ, λ and δ. [6 marks]

For a connected simple graph **κ ≤ λ ≤ δ ≤ 2e/n**.

@3 ex 9 skip 1

# Module 4: Planar Graphs and Graph Representations

## Planar Graphs, K_{5} and K_{3,3} :: Define a planar graph. Show that K_{5} and K_{3,3} are nonplanar. [10 marks]

@4 sec 4.1

@4 from **Theorem 1.** .. **Proof.** Let the two sets

## Kuratowski's Theorem :: Write the common properties of Kuratowski's two graphs. What are homeomorphic graphs? State Kuratowski's theorem. [7 marks]

**The two graphs** are K_{5} (5 vertices, 10 edges) and K_{3,3} (6 vertices, 9 edges).

@4 from **Common properties .. 4. K_{5} is

@4 fig The two graphs of

@4 from Two graphs are **homeomorphic** .. **How to show

## The Petersen Graph :: Show that the Petersen graph is nonplanar. [7 marks]

@4 ex 1 skip 1

@4 fig The Petersen graph

## Representations of a Planar Graph :: Explain the different representations of a planar graph. [6 marks]

@4 sec 4.1.3

## Euler's Formula :: State and prove Euler's formula for a connected planar graph. [8 marks]

@4 from **Theorem 4 (Euler .. **Case 2:

@4 fig The formula of Euler

@4 from For a planar graph with **k .. For a planar graph with

## Inequalities for Planar Graphs :: Prove that a simple connected planar graph with more than two edges has e ≤ 3n − 6, and e ≤ 2n − 4 if it has no triangle. Show that it has a vertex of degree at most 5. Use this to show that K_{5} and K_{3,3} are nonplanar. [10 marks]

@4 from **Theorem 5.** .. These conditions are **necessary

**The given graphs**

@4 ex 2 skip 1

@sub **Solution.** **K => **K

## Problems on Euler's Formula :: (a) A connected planar graph has 9 vertices with the degrees 2, 2, 2, 3, 3, 3, 4, 4, 5. Find the edges and regions. (b) A connected planar 3-regular graph has 12 regions. Find n and e. (c) Show that a simple connected planar graph with 8 vertices and 13 edges cannot be bipartite. [7 marks]

@4 ex 3 skip 1

## Detection of Planarity :: Explain the steps for the detection of planarity. Is the graph with the edges 12, 23, 34, 45, 56, 61, 14, 14, 33 planar? [8 marks]

@4 sec 4.3

**The given graph**

@4 ex 4 skip 1

@no 4

## Geometric Dual :: Explain the construction of the geometric dual, with a diagram. Write the relations between a graph and its dual. [10 marks]

@4 sec 4.4

@no 5

## Problems on the Dual :: (a) Find n*, e*, f* of the dual of a connected plane graph with 6 vertices and 10 edges. (b) What is the dual of C_{n}? (c) Show that K_{4} is self-dual. (d) Show that a self-dual graph with n vertices has 2n − 2 edges. [7 marks]

@4 ex 5 skip 1

(d) For a self-dual graph the number of vertices of the dual equals n, so f = n. Euler's formula n − e + n = 2 gives **e = 2n − 2**.

## Incidence Matrix :: Define the incidence matrix and write its properties. Prove that its rank is n − 1 for a connected graph with n vertices. [10 marks]

We use the graph with the edges a = v_{1}v_{2}, b = v_{2}v_{3}, c = v_{1}v_{3}, d = v_{3}v_{4}, e = v_{2}v_{4}, f = v_{4}v_{5}.

@4 fig The graph that is used

@4 sec 4.5.1

## Adjacency Matrix :: Define the adjacency matrix and write its properties. For the graph with the edges v_{1}v_{2}, v_{2}v_{3}, v_{1}v_{3}, v_{3}v_{4}, v_{2}v_{4}, v_{4}v_{5} find X and X². How many triangles has the graph? [10 marks]

@4 sec 4.5.2

**The given graph**

@4 ex 6 skip 1

@no 6

## Circuit Matrix :: Define the circuit matrix and write its properties. Find it for the graph with the edges a = v_{1}v_{2}, b = v_{2}v_{3}, c = v_{1}v_{3}, d = v_{3}v_{4}, e = v_{2}v_{4}, f = v_{4}v_{5}. Show that A · B^{T} = 0 (mod 2). [8 marks]

@4 sec 4.5.3

@sub The graph above => The given graph

## Path Matrix :: Define the path matrix and write its properties. Find P(v_{1}, v_{5}) for the graph with the edges a = v_{1}v_{2}, b = v_{2}v_{3}, c = v_{1}v_{3}, d = v_{3}v_{4}, e = v_{2}v_{4}, f = v_{4}v_{5}. [7 marks]

@4 sec 4.5.4

@sub in the graph above => in the given graph

@drop :::note Common mistakes

# Module 5: Graph Colouring

## Chromatic Number :: Define proper colouring and chromatic number. Write the chromatic numbers of a tree, K_{n}, C_{n}, K_{m,n} and the wheel, with diagrams. [8 marks]

@5 from **Proper colouring:** .. If G contains K

@5 fig Proper colourings

## Two-Chromatic Graphs :: Prove that every tree with two or more vertices is 2-chromatic, and that a graph with at least one edge is 2-chromatic if and only if it has no circuit of odd length. [8 marks]

@5 from **Theorem 1.** .. **Proof.** (⇐) Let G be

## Greedy Colouring Algorithm :: Explain the greedy colouring algorithm. Prove that χ(G) ≤ 1 + d_{max}. Show with an example that the result depends on the order of the vertices. [10 marks]

@5 sec 5.1.1

@sub **proves theorem 3** => **proves that χ(G) ≤ 1 + d_{max}**

**Example.** The graph with the edges a_{1}b_{2}, a_{1}b_{3}, a_{2}b_{1}, a_{2}b_{3}, a_{3}b_{1}, a_{3}b_{2} in two orders: (a) a_{1}, a_{2}, a_{3}, b_{1}, b_{2}, b_{3}; (b) a_{1}, b_{1}, a_{2}, b_{2}, a_{3}, b_{3}.

@5 ex 1 skip 3

@no 1

@no 2

## Exam Timetable :: Seven subjects A to G have common students in the pairs AB, AC, AD, BC, BE, CD, CF, DF, EF, EG, FG. Find the smallest number of time slots with graph colouring. [7 marks]

@5 ex 2 skip 1

## Applications of Graph Colouring :: Write the applications of graph colouring. The variables a to f of a program are needed in the lines a: 1–4, b: 2–5, c: 3–7, d: 5–8, e: 6–9, f: 8–10. How many registers are needed? [8 marks]

@5 sec 5.1.2

**The given program**

@5 ex 3 skip 1

@no 3

## Chromatic Polynomial :: Define the chromatic polynomial. Prove that the chromatic polynomial of K_{n} is λ(λ − 1)(λ − 2) … (λ − n + 1) and that of a tree with n vertices is λ(λ − 1)^{n−1}. [8 marks]

@5 from The **chromatic polynomial P .. Always **c_{n}

**Complete graph K_{n}.** Every two vertices are adjacent, so all the colours are different. The first vertex has λ choices, the second λ − 1, the third λ − 2, …, the last λ − n + 1. So P_{n}(λ) = **λ(λ − 1)(λ − 2) … (λ − n + 1)**.

**Tree.** Colour the root first: λ choices. Go outwards from the root. Each of the other n − 1 vertices is adjacent to exactly one coloured vertex, its parent: λ − 1 choices. So P_{n}(λ) = **λ(λ − 1)^{n−1}**.

**Conversely**, a polynomial of this form for a tree gives n − 1 edges (the coefficient of λ^{n−1} is −(n − 1)) and only one factor λ, so the graph is connected. A connected graph with n − 1 edges is a tree.

## Decomposition Theorem :: State and prove the decomposition theorem for chromatic polynomials. Find the chromatic polynomial of C_{4} and the number of its proper colourings with three colours. [8 marks]

@5 from **Theorem 6 (decomposition).** .. In the other direction

@5 fig The decomposition theorem

**The circuit C_{4}**

@5 ex 4 skip 1

## Polynomial of a Given Graph :: G is the triangle a b c with the vertex d joined to b and c, and the vertex e joined to d only. Find the chromatic polynomial, the chromatic number and the number of colourings with four colours. [6 marks]

@5 ex 5 skip 1

## Chromatic Polynomial of a Circuit :: Prove that the chromatic polynomial of the circuit C_{n} (n ≥ 3) is (λ − 1)^{n} + (−1)^{n}(λ − 1). [7 marks]

For an edge e of a graph G: P(G) = P(G − e) − P(G with the ends of e fused).

@5 ex 6 skip 1

## Matchings :: Define matching, maximal matching, maximum matching, perfect matching and complete matching, with a diagram. What is an augmenting path? State Berge's theorem. [7 marks]

@5 from A **matching** in a graph .. - **Complete matching**

@5 fig Matchings (red

@5 from **Alternating and augmenting .. **Alternating and

## Hall's Marriage Theorem :: State Hall's theorem. Four applicants can do these jobs: a_{1}: p_{1}, p_{2}; a_{2}: p_{1}; a_{3}: p_{2}, p_{3}, p_{4}; a_{4}: p_{3}. Is a complete matching possible? What if a_{3} can do only p_{2}? [8 marks]

@5 from **Theorem 7 (Hall .. **Deficiency.**

**The given applicants**

@5 ex 7 skip 1

## Maximum Matching with Augmenting Paths :: In the bipartite graph with the edges a_{1}b_{1}, a_{1}b_{2}, a_{2}b_{1}, a_{2}b_{3}, a_{3}b_{2}, a_{3}b_{3}, a_{4}b_{3}, a_{4}b_{4}, the matching M = {a_{1}b_{1}, a_{3}b_{3}} is given. Find a maximum matching. [6 marks]

An **augmenting path** begins and ends at unmatched vertices, and its edges are alternately outside and inside M. If the edges on it are exchanged, the matching gets one edge more.

@5 ex 8 skip 1

## Coverings :: Define an edge covering and write its properties. Find the matching number, the edge covering number, the independence number and the smallest vertex covering of C_{5}, K_{2,3} and K_{1,4}. [8 marks]

@5 sec 5.4

**The given graphs**

@5 ex 10 skip 3

@no 10

## Five Colour Theorem :: Explain the four colour problem. State and prove the five colour theorem. [10 marks]

@5 sec 5.5

@no 11

@drop :::note Common mistakes

## Colouring a Map :: A map has six countries with the borders AB, AC, AD, BC, CD, BE, CE, DF, CF, EF. How many colours are needed? [5 marks]

@5 ex 11 skip 1
