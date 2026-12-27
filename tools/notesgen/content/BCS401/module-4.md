---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 4
title: Dynamic Programming and the Greedy Method
syllabus: DYNAMIC PROGRAMMING: Three basic examples, The Knapsack Problem and Memory Functions, Warshall's and Floyd's Algorithms. THE GREEDY METHOD: Prim's Algorithm, Kruskal's Algorithm, Dijkstra's Algorithm, Huffman Trees and Codes. (Text: Anany Levitin, 3rd edition: 8.1, 8.2, 8.4, 9.1 to 9.4)
---

# 4.1 Dynamic Programming

**Dynamic programming (DP)** was invented by the U.S. mathematician **Richard Bellman** in the 1950s as a general method for optimising multistage decision processes ("programming" here means planning).

It is a technique for solving problems with **overlapping subproblems**, which typically arise from a **recurrence** relating a solution to a given problem to solutions of its smaller subproblems. Rather than solving overlapping subproblems again and again, DP **solves each smaller subproblem only once and records the result in a table**, from which a solution to the original problem is obtained.

**Principle of optimality:** an optimal solution to any instance of an optimisation problem is composed of **optimal solutions to its subinstances**.

**Steps in designing a DP algorithm:** (1) define the subproblems; (2) derive a recurrence with initial conditions; (3) fill a table in an order that makes the needed values available (bottom-up); (4) **trace back** through the table to find the composition of an optimal solution.

| Point | Divide-and-conquer | Dynamic programming |
|---|---|---|
| Subproblems | Independent, non-overlapping | Overlapping |
| Repeated work | May solve the same subproblem many times | Solves each subproblem once |
| Direction | Top-down (recursive) | Usually bottom-up (table) |
| Extra space | Recursion stack | Table |
| Examples | Merge sort, quicksort | Knapsack, Warshall, Floyd |

# 4.2 Three Basic Examples

## 4.2.1 Coin-row problem

There is a row of n coins with positive values c_{1}, c_{2}, …, c_{n}, not necessarily distinct. Pick up the **maximum amount of money** so that **no two adjacent coins** are picked up.

Let F(n) be the maximum amount from the first n coins. The allowed selections either include the last coin (then the best is c_{n} + F(n − 2)) or do not (the best is F(n − 1)). So

**F(n) = max{c_{n} + F(n − 2), F(n − 1)} for n > 1; F(0) = 0, F(1) = c_{1}**

```
ALGORITHM CoinRow(C[1..n])
F[0] ← 0; F[1] ← C[1]
for i ← 2 to n do
    F[i] ← max(C[i] + F[i - 2], F[i - 1])
return F[n]
```

:::note Example 1 (coin row)
Solve the coin-row problem for the coins **5, 1, 2, 10, 6, 2**.
| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| c_{i} | – | 5 | 1 | 2 | 10 | 6 | 2 |
| F(i) | 0 | 5 | 5 | 7 | 15 | 15 | **17** |
F(2) = max{1 + 0, 5} = 5; F(3) = max{2 + 5, 5} = 7; F(4) = max{10 + 5, 7} = 15; F(5) = max{6 + 7, 15} = 15; F(6) = max{2 + 15, 15} = 17.
**Trace back:** F(6) came from c_{6} + F(4): take c_{6} = 2; F(4) came from c_{4} + F(2): take c_{4} = 10; F(2) = F(1): take c_{1} = 5. Coins **{c_{1}, c_{4}, c_{6}}**: 5 + 10 + 2 = **17**.
:::

Time **Θ(n)**, space **Θ(n)**, far better than exhaustive search over subsets or direct recursion (exponential).

## 4.2.2 Change-making problem

Give change for amount n using the **minimum number of coins** of denominations d_{1} < d_{2} < … < d_{m}, with d_{1} = 1 and unlimited coins of each. Let F(n) be the minimum number of coins. The last coin added is some d_{j} ≤ n, so

**F(n) = min over j with n ≥ d_{j} of {F(n − d_{j})} + 1 for n > 0; F(0) = 0**

```
ALGORITHM ChangeMaking(D[1..m], n)
F[0] ← 0
for i ← 1 to n do
    temp ← ∞; j ← 1
    while j ≤ m and i ≥ D[j] do
        temp ← min(F[i - D[j]], temp)
        j ← j + 1
    F[i] ← temp + 1
return F[n]
```

:::note Example 2 (change making)
Amount n = 6, denominations **1, 3 and 4**.
| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| F(n) | 0 | 1 | 2 | 1 | 1 | 2 | **2** |
F(3) = min{F(2), F(0)} + 1 = 1; F(4) = min{F(3), F(1), F(0)} + 1 = 1; F(5) = min{F(4), F(2), F(1)} + 1 = 2; F(6) = min{F(5), F(3), F(2)} + 1 = min{2, 1, 2} + 1 = 2.
The minimum for F(6) came from d = 3, twice: two coins of **3**. (The greedy choice 4 + 1 + 1 uses three coins, so greedy is not optimal here.)
:::

Time **O(nm)**, space **Θ(n)**.

## 4.2.3 Coin-collecting problem

Coins are placed in cells of an **n × m board**, at most one per cell. A robot in the upper-left cell must collect as many coins as possible and bring them to the bottom-right cell, moving at each step **one cell right or one cell down**. Let F(i, j) be the largest number of coins it can bring to cell (i, j), and c_{ij} = 1 if there is a coin in the cell and 0 otherwise:

**F(i, j) = max{F(i − 1, j), F(i, j − 1)} + c_{ij} for 1 ≤ i ≤ n, 1 ≤ j ≤ m**

with F(0, j) = 0 and F(i, 0) = 0.

:::note Example 3 (coin collecting)
Coins are at (1,5), (2,2), (2,4), (3,4), (3,6), (4,3), (4,6), (5,1), (5,5) on a 5 × 6 board. The table F(i, j) is filled row by row:
| i \\ j | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 1 | 2 | 2 | 2 |
| 3 | 0 | 1 | 1 | 3 | 3 | 4 |
| 4 | 0 | 1 | 2 | 3 | 3 | 5 |
| 5 | 1 | 1 | 2 | 3 | 4 | **5** |
The robot can collect at most **5 coins**. Tracing back from (5, 6): it came from above, (4, 6), (3, 6), then left along row 3 to (3, 4), up to (2, 4), left to (2, 2), and up or left to (1, 1). Coins collected: (2,2), (2,4), (3,4), (3,6), (4,6).
:::

Time and space are both **Θ(nm)**; the path is found in Θ(n + m).

# 4.3 The Knapsack Problem and Memory Functions

## 4.3.1 The bottom-up algorithm

Given n items of integer weights w_{1}, …, w_{n} and values v_{1}, …, v_{n} and a knapsack of integer capacity W. Let **F(i, j)** be the value of an optimal solution using the **first i items** and capacity **j**. The subsets either do not include item i (best value F(i − 1, j)) or include it (best value v_{i} + F(i − 1, j − w_{i})). So

- **F(i, j) = max{F(i − 1, j), v_{i} + F(i − 1, j − w_{i})}** if j − w_{i} ≥ 0
- **F(i, j) = F(i − 1, j)** if j − w_{i} < 0

with F(0, j) = 0 for j ≥ 0 and F(i, 0) = 0 for i ≥ 0. The goal is **F(n, W)**.

:::note Example 4 (0/1 knapsack by dynamic programming)
Capacity W = 5. Item 1: w = 2, v = 12; item 2: w = 1, v = 10; item 3: w = 3, v = 20; item 4: w = 2, v = 15.
| i | Item | j = 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|
| 0 | – | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | w = 2, v = 12 | 0 | 0 | 12 | 12 | 12 | 12 |
| 2 | w = 1, v = 10 | 0 | 10 | 12 | 22 | 22 | 22 |
| 3 | w = 3, v = 20 | 0 | 10 | 12 | 22 | 30 | 32 |
| 4 | w = 2, v = 15 | 0 | 10 | 15 | 25 | 30 | **37** |
Sample entries: F(3, 5) = max{F(2, 5), 20 + F(2, 2)} = max{22, 20 + 12} = 32; F(4, 5) = max{F(3, 5), 15 + F(3, 3)} = max{32, 15 + 22} = 37.
**Trace back:** F(4, 5) = 37 ≠ F(3, 5) = 32: **item 4 is in**, capacity left 3. F(3, 3) = F(2, 3) = 22: item 3 is out. F(2, 3) = 22 ≠ F(1, 3) = 12: **item 2 is in**, left 2. F(1, 2) = 12 ≠ F(0, 2) = 0: **item 1 is in**.
Optimal subset **{1, 2, 4}**, weight 5, value **37**.
:::

:::note Example 5 (a five-item knapsack)
W = 6; weights 3, 2, 1, 4, 5; values 25, 20, 15, 40, 50.
| i | j = 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 25 | 25 | 25 | 25 |
| 2 | 0 | 0 | 20 | 25 | 25 | 45 | 45 |
| 3 | 0 | 15 | 20 | 35 | 40 | 45 | 60 |
| 4 | 0 | 15 | 20 | 35 | 40 | 55 | 60 |
| 5 | 0 | 15 | 20 | 35 | 40 | 55 | **65** |
F(5, 6) = max{60, 50 + F(4, 1)} = max{60, 50 + 15} = 65: item 5 is in, capacity left 1; F(4, 1) = F(3, 1) = 15 ≠ F(2, 1) = 0: item 3 is in. Optimal subset **{3, 5}**, value **65**.
:::

**Efficiency:** time and space are both **Θ(nW)**; the composition of an optimal solution is found in O(n). (This is not polynomial in the input size, because W needs only about log_{2} W bits: such algorithms are called **pseudo-polynomial**.)

## 4.3.2 Memory functions

The top-down recursive solution solves common subproblems more than once; the bottom-up one solves some subproblems that are **never needed**. The **memory function** method combines the strengths of both: it solves **only the necessary subproblems, and each only once**. It works top-down but maintains a table: all entries are initialised with a special **"null" value (−1)**, and a value is computed (recursively) only if the entry is still null; otherwise it is just taken from the table.

```
ALGORITHM MFKnapsack(i, j)
// Global: Weights[1..n], Values[1..n], and table F[0..n, 0..W]
// whose entries are -1 except for row 0 and column 0 (zeros)
if F[i, j] < 0
    if j < Weights[i]
        value ← MFKnapsack(i - 1, j)
    else
        value ← max(MFKnapsack(i - 1, j),
                    Values[i] + MFKnapsack(i - 1, j - Weights[i]))
    F[i, j] ← value
return F[i, j]
```

:::note Example 6 (memory function on the instance of Example 4)
Only the entries needed for F(4, 5) are computed ("–" = never computed):
| i | j = 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 12 | 12 | 12 | 12 |
| 2 | 0 | – | 12 | 22 | – | 22 |
| 3 | 0 | – | – | 22 | – | 32 |
| 4 | 0 | – | – | – | – | **37** |
Just **11 of the 20** non-trivial values are computed. The gain is only a constant factor: the efficiency class stays Θ(nW).
:::

# 4.4 Warshall's and Floyd's Algorithms

:::fig Digraphs for Warshall (left) and Floyd (right) examples
type: draw
size: 460 104
arrow 84 86 146 86 thin
arrow 155 77 155 31 thin
arrow 148 27.6 82 80.4 thin
arrow 146 22 84 22 thin
circle 75 86 9 fill=blue thin
text 75 83.5 "a" center bold size=7.2
circle 155 86 9 fill=blue thin
text 155 83.5 "b" center bold size=7.2
circle 75 22 9 fill=blue thin
text 75 19.5 "c" center bold size=7.2
circle 155 22 9 fill=blue thin
text 155 19.5 "d" center bold size=7.2
arrow 295 77 295 31 thin
text 289 51.7 "3" center size=6.8
arrow 376 86 304 86 thin
text 340 89.7 "2" center size=6.8
arrow 302.3 27.2 377.7 80.8 thin
text 318.5 43.8 "7" center size=6.8
arrow 304 22 376 22 thin
text 340 13.7 "1" center size=6.8
arrow 377.7 27.2 302.3 80.8 thin
text 361.5 43.8 "6" center size=6.8
circle 295 86 9 fill=green thin
text 295 83.5 "a" center bold size=7.2
circle 385 86 9 fill=green thin
text 385 83.5 "b" center bold size=7.2
circle 295 22 9 fill=green thin
text 295 19.5 "c" center bold size=7.2
circle 385 22 9 fill=green thin
text 385 19.5 "d" center bold size=7.2
:::

## 4.4.1 Warshall's algorithm (transitive closure)

The **transitive closure** of a directed graph with n vertices is the n × n boolean matrix T in which t_{ij} = 1 if there is a **non-trivial path** (of positive length) from vertex i to vertex j, and 0 otherwise.

Warshall's algorithm constructs it through a series of matrices **R^{(0)}, R^{(1)}, …, R^{(n)}**. Element r_{ij} of R^{(k)} is 1 if and only if there is a path from i to j with **each intermediate vertex numbered not higher than k**. R^{(0)} is the adjacency matrix; R^{(n)} is the transitive closure. Such a path either does not use vertex k, or goes i → k → j:

**r_{ij}^{(k)} = r_{ij}^{(k−1)} or (r_{ik}^{(k−1)} and r_{kj}^{(k−1)})**

**Rule for hand working:** if r_{ij} is 1 it remains 1. If it is 0, change it to 1 only if the element in its **row i and column k** and the element in its **column j and row k** are both 1.

```
ALGORITHM Warshall(A[1..n, 1..n])
R(0) ← A
for k ← 1 to n do
    for i ← 1 to n do
        for j ← 1 to n do
            R(k)[i, j] ← R(k-1)[i, j] or (R(k-1)[i, k] and R(k-1)[k, j])
return R(n)
```

:::note Example 7 (Warshall's algorithm)
Find the transitive closure of the digraph with edges a→b, b→d, d→a, d→c (left digraph above).
| | R^{(0)}: a b c d | R^{(1)}: a b c d | R^{(2)}: a b c d | R^{(3)}: a b c d | R^{(4)}: a b c d |
|---|---|---|---|---|---|
| a | 0 1 0 0 | 0 1 0 0 | 0 1 0 **1** | 0 1 0 1 | **1** 1 **1** 1 |
| b | 0 0 0 1 | 0 0 0 1 | 0 0 0 1 | 0 0 0 1 | **1 1 1** 1 |
| c | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 | 0 0 0 0 |
| d | 1 0 1 0 | 1 **1** 1 0 | 1 1 1 **1** | 1 1 1 1 | 1 1 1 1 |
New 1s are in bold. Through a: d→a→b. Through b: a→b→d, d→b→d. Through c: none (row c is all zeros). Through d: a and b can now reach a, b, c.
:::

**Efficiency:** time **Θ(n³)**; space: the matrices can be written over one another. It is an example of dynamic programming.

## 4.4.2 Floyd's algorithm (all-pairs shortest paths)

Given a weighted connected graph (directed or undirected), the **all-pairs shortest-paths problem** asks for the distances (lengths of the shortest paths) from each vertex to all others, recorded in the **distance matrix D**. Floyd's algorithm works for graphs with weights of either sign **provided there is no cycle of negative length**.

It computes matrices **D^{(0)}, …, D^{(n)}**: element d_{ij} of D^{(k)} is the length of the shortest path from i to j with intermediate vertices numbered not higher than k. D^{(0)} is the weight matrix (∞ where there is no edge, 0 on the diagonal).

**d_{ij}^{(k)} = min{d_{ij}^{(k−1)}, d_{ik}^{(k−1)} + d_{kj}^{(k−1)}} for k ≥ 1; d_{ij}^{(0)} = w_{ij}**

```
ALGORITHM Floyd(W[1..n, 1..n])
D ← W
for k ← 1 to n do
    for i ← 1 to n do
        for j ← 1 to n do
            D[i, j] ← min(D[i, j], D[i, k] + D[k, j])
return D
```

:::note Example 8 (Floyd's algorithm)
Find the distance matrix for the digraph with edges a→c 3, b→a 2, c→b 7, c→d 1, d→a 6 (right digraph above).
| | D^{(0)}: a, b, c, d | D^{(1)}: via a | D^{(2)}: via b | D^{(3)}: via c | D^{(4)}: via d |
|---|---|---|---|---|---|
| a | 0, ∞, 3, ∞ | 0, ∞, 3, ∞ | 0, ∞, 3, ∞ | 0, **10**, 3, **4** | 0, 10, 3, 4 |
| b | 2, 0, ∞, ∞ | 2, 0, **5**, ∞ | 2, 0, 5, ∞ | 2, 0, 5, **6** | 2, 0, 5, 6 |
| c | ∞, 7, 0, 1 | ∞, 7, 0, 1 | **9**, 7, 0, 1 | 9, 7, 0, 1 | **7**, 7, 0, 1 |
| d | 6, ∞, ∞, 0 | 6, ∞, **9**, 0 | 6, ∞, 9, 0 | 6, **16**, 9, 0 | 6, 16, 9, 0 |
Updated values are in bold. For example, in D^{(4)}, c to a: min{9, d(c, d) + d(d, a)} = min{9, 1 + 6} = **7**.
:::

**Efficiency:** **Θ(n³)** time, Θ(n²) space.

# 4.5 The Greedy Method

The **greedy approach** constructs a solution to an optimisation problem through a **sequence of steps**, each expanding a partially constructed solution, until a complete solution is reached. On each step the choice made must be:

- **Feasible:** it satisfies the problem's constraints.
- **Locally optimal:** it is the best local choice among all feasible choices available on that step.
- **Irrevocable:** once made, it cannot be changed on subsequent steps.

We hope that a sequence of locally optimal choices will yield a **globally optimal** solution. For some problems it does (minimum spanning trees, shortest paths, Huffman codes); for others greedy gives only an approximation (0/1 knapsack, TSP).

| Point | Greedy method | Dynamic programming |
|---|---|---|
| Choices | One locally optimal choice at each step | Considers all choices through the recurrence |
| Reconsidering | Never | Effectively compares all alternatives |
| Optimality | Must be proved; not always optimal | Always optimal if the principle of optimality holds |
| Cost | Usually fast, little memory | Slower, needs a table |

## 4.5.1 Minimum spanning tree (MST)

A **spanning tree** of an undirected connected graph is its connected acyclic subgraph (a tree) that contains **all the vertices** of the graph. The **weight** of a tree is the sum of the weights of its edges. A **minimum spanning tree** of a weighted connected graph is its spanning tree of the **smallest weight**. Applications: designing networks (roads, cables, pipelines) with the least total length, cluster analysis, and approximate solutions of the TSP.

# 4.6 Prim's Algorithm

Prim's algorithm (R. C. Prim, 1957) constructs an MST through a sequence of **expanding subtrees**. The initial subtree is a single vertex. On each iteration, attach to the current tree the **nearest vertex not in the tree**: the vertex connected to a tree vertex by an edge of the smallest weight. Stop after n − 1 iterations.

```
ALGORITHM Prim(G)
// Input: a weighted connected graph G = ⟨V, E⟩
V_T ← {v0}; E_T ← ∅
for i ← 1 to |V| - 1 do
    find a minimum-weight edge e* = (v*, u*) among all edges (v, u)
        such that v is in V_T and u is in V - V_T
    V_T ← V_T ∪ {u*}
    E_T ← E_T ∪ {e*}
return E_T
```

Each vertex not in the tree carries **two labels**: the name of the **nearest tree vertex** and the **weight** of that edge (∞ if there is none). When u* joins the tree, update the labels of the remaining vertices that are connected to u* by an edge shorter than their current label.

:::fig Weighted graph and its minimum spanning tree (weight 15)
type: draw
size: 460 128
line 37.3 75.3 77.7 104.7 thin
text 54 92.6 "3" center size=6.8
line 38 65.9 112 28.1 thin
text 72.3 39.4 "6" center size=6.8
line 39 70.2 111 71.8 thin
text 74.9 73.7 "5" center size=6.8
line 94 110 146 110 thin
text 120 113.7 "1" center size=6.8
line 91.1 103.4 113.9 78.6 thin
text 106.9 92.8 "4" center size=6.8
line 162 104.4 198 75.6 thin
text 183.7 92.4 "6" center size=6.8
line 148.9 103.4 126.1 78.6 thin
text 141.9 84.6 "4" center size=6.8
line 197.1 65.7 127.9 28.3 thin
text 165.4 39.4 "8" center size=6.8
line 196 70.2 129 71.8 thin
text 162.6 73.7 "5" center size=6.8
line 120 33 120 63 thin
text 125 45.7 "2" center size=6.8
circle 30 70 9 fill=blue thin
text 30 67.5 "a" center bold size=7.2
circle 85 110 9 fill=blue thin
text 85 107.5 "b" center bold size=7.2
circle 155 110 9 fill=blue thin
text 155 107.5 "c" center bold size=7.2
circle 205 70 9 fill=blue thin
text 205 67.5 "d" center bold size=7.2
circle 120 24 9 fill=blue thin
text 120 21.5 "e" center bold size=7.2
circle 120 72 9 fill=blue thin
text 120 69.5 "f" center bold size=7.2
line 267.3 75.3 307.7 104.7 navy
text 284 92.6 "3" center size=6.8
line 324 110 376 110 navy
text 350 113.7 "1" center size=6.8
line 321.1 103.4 343.9 78.6 navy
text 336.9 92.8 "4" center size=6.8
line 426 70.2 359 71.8 navy
text 392.6 73.7 "5" center size=6.8
line 350 33 350 63 navy
text 355 45.7 "2" center size=6.8
circle 260 70 9 fill=green thin
text 260 67.5 "a" center bold size=7.2
circle 315 110 9 fill=green thin
text 315 107.5 "b" center bold size=7.2
circle 385 110 9 fill=green thin
text 385 107.5 "c" center bold size=7.2
circle 435 70 9 fill=green thin
text 435 67.5 "d" center bold size=7.2
circle 350 24 9 fill=green thin
text 350 21.5 "e" center bold size=7.2
circle 350 72 9 fill=green thin
text 350 69.5 "f" center bold size=7.2
text 120 2 "given graph" center size=6.6
text 350 2 "minimum spanning tree" center size=6.6
:::

:::note Example 9 (Prim's algorithm)
Find an MST of the graph above, starting from a. Edges: ab 3, ae 6, af 5, bc 1, bf 4, cd 6, cf 4, de 8, df 5, ef 2.
| Tree vertex added | Remaining vertices (nearest tree vertex, distance) | Chosen |
|---|---|---|
| a(–, –) | **b(a, 3)**, c(–, ∞), d(–, ∞), e(a, 6), f(a, 5) | ab = 3 |
| b(a, 3) | **c(b, 1)**, d(–, ∞), e(a, 6), f(b, 4) | bc = 1 |
| c(b, 1) | d(c, 6), e(a, 6), **f(b, 4)** | bf = 4 |
| f(b, 4) | d(f, 5), **e(f, 2)** | ef = 2 |
| e(f, 2) | **d(f, 5)** | df = 5 |
MST edges: ab, bc, bf, ef, df; weight = 3 + 1 + 4 + 2 + 5 = **15**.
:::

**Correctness (by induction):** suppose the tree T_{i−1} is part of some MST T, but adding the minimum edge e = (v, u) gives a tree not contained in T. Add e to T: a cycle is formed, which must contain another edge e′ = (v′, u′) joining a tree vertex to a non-tree vertex. Delete e′: we get another spanning tree whose weight is not more than that of T, since the weight of e is ≤ that of e′. So it is also an MST and contains T_{i}. Hence Prim's algorithm always yields an MST.

**Efficiency:** with a weight matrix and an unordered array as the priority queue, **Θ(\|V\|²)**. With adjacency lists and a **min-heap**, **O(\|E\| log \|V\|)**.

# 4.7 Kruskal's Algorithm

Kruskal's algorithm (Joseph Kruskal, 1956) looks at an MST as an **acyclic subgraph with \|V\| − 1 edges** for which the sum of the edge weights is the smallest. **Sort the edges in non-decreasing order of weight**. Starting with the empty subgraph, scan the list, adding the next edge if it **does not create a cycle**, and skipping it otherwise.

```
ALGORITHM Kruskal(G)
sort E in non-decreasing order of the edge weights
E_T ← ∅; ecounter ← 0; k ← 0
while ecounter < |V| - 1 do
    k ← k + 1
    if E_T ∪ {e_k} is acyclic
        E_T ← E_T ∪ {e_k}; ecounter ← ecounter + 1
return E_T
```

:::note Example 10 (Kruskal's algorithm)
Apply Kruskal's algorithm to the same graph.
Sorted edges: bc 1, ef 2, ab 3, bf 4, cf 4, af 5, df 5, ae 6, cd 6, de 8.
| Edge | Weight | Decision | Connected components after it |
|---|---|---|---|
| bc | 1 | accept | {b, c}, a, d, e, f |
| ef | 2 | accept | {b, c}, {e, f}, a, d |
| ab | 3 | accept | {a, b, c}, {e, f}, d |
| bf | 4 | accept | {a, b, c, e, f}, d |
| cf | 4 | reject (cycle b, c, f) | no change |
| af | 5 | reject (cycle a, b, f) | no change |
| df | 5 | accept | {a, b, c, d, e, f} |
Five edges have been accepted, so stop. Weight = 1 + 2 + 3 + 4 + 5 = **15**, the same as Prim's.
:::

**Checking for cycles:** a new edge (u, v) creates a cycle if and only if u and v are already in the **same connected component**. This is done efficiently with **disjoint subsets** and **union-find** operations:

- **makeset(x)** creates a one-element set {x}; **find(x)** returns the subset containing x; **union(x, y)** joins the two subsets.
- **Quick find:** each element stores its subset's representative: find is Θ(1); a sequence of n − 1 unions (union by size) is O(n log n).
- **Quick union:** each subset is a rooted tree; union is Θ(1) and find is O(log n) (with union by size or rank); path compression makes it even faster.

**Efficiency:** with an efficient union-find, the time is dominated by sorting the edges: **O(\|E\| log \|E\|)**.

| Point | Prim | Kruskal |
|---|---|---|
| Grows | One tree, vertex by vertex | A forest, edge by edge |
| Intermediate stage | Always connected | May be disconnected |
| Key structure | Priority queue | Sorted edges, union-find |
| Good for | Dense graphs | Sparse graphs |

# 4.8 Dijkstra's Algorithm

The **single-source shortest-paths problem:** for a given vertex called the **source** in a weighted connected graph, find the shortest paths to **all other vertices**. Dijkstra's algorithm applies to directed and undirected graphs with **non-negative weights only**.

It finds the shortest paths in order of the vertices' **distance from the source**. Each vertex has two labels: the numeric label **d** (length of the shortest path found so far) and the name of the **previous vertex** on that path. On each step, choose the fringe vertex **u*** with the smallest d value and move it to the tree. Then for each remaining vertex u connected to u* by an edge of weight w(u*, u) such that **d_{u*} + w(u*, u) < d_{u}**, update the labels of u to u* and d_{u*} + w(u*, u).

```
ALGORITHM Dijkstra(G, s)
for every vertex v in V do
    d[v] ← ∞; p[v] ← null
d[s] ← 0; V_T ← ∅
for i ← 0 to |V| - 1 do
    u* ← vertex in V - V_T with the smallest d
    V_T ← V_T ∪ {u*}
    for every vertex u in V - V_T adjacent to u* do
        if d[u*] + w(u*, u) < d[u]
            d[u] ← d[u*] + w(u*, u); p[u] ← u*
```

:::fig Graph for Dijkstra (source a) and its shortest-path tree
type: draw
size: 460 96
line 32.5 50.9 72.5 77.1 thin
text 49.2 66.7 "3" center size=6.8
line 32.7 41.3 72.3 16.7 thin
text 49.3 21.6 "7" center size=6.8
line 89 82 141 82 thin
text 115 85.7 "4" center size=6.8
line 80 73 80 21 thin
text 74 44.7 "2" center size=6.8
line 143.6 75.6 86.4 18.4 thin
text 110.8 48.9 "5" center size=6.8
line 157.5 77.1 197.5 50.9 thin
text 180.8 66.7 "6" center size=6.8
line 88.7 14.4 196.3 43.6 thin
text 144.1 20.9 "4" center size=6.8
circle 25 46 9 fill=blue thin
text 25 43.5 "a" center bold size=7.2
circle 80 82 9 fill=blue thin
text 80 79.5 "b" center bold size=7.2
circle 150 82 9 fill=blue thin
text 150 79.5 "c" center bold size=7.2
circle 80 12 9 fill=blue thin
text 80 9.5 "d" center bold size=7.2
circle 205 46 9 fill=blue thin
text 205 43.5 "e" center bold size=7.2
line 262.5 50.9 302.5 77.1 navy
text 279.2 66.7 "3" center size=6.8
line 319 82 371 82 navy
text 345 85.7 "4" center size=6.8
line 310 73 310 21 navy
text 304 44.7 "2" center size=6.8
line 318.7 14.4 426.3 43.6 navy
text 374.1 20.9 "4" center size=6.8
circle 255 46 9 fill=green thin
text 255 43.5 "a" center bold size=7.2
circle 310 82 9 fill=green thin
text 310 79.5 "b" center bold size=7.2
circle 380 82 9 fill=green thin
text 380 79.5 "c" center bold size=7.2
circle 310 12 9 fill=green thin
text 310 9.5 "d" center bold size=7.2
circle 435 46 9 fill=green thin
text 435 43.5 "e" center bold size=7.2
text 255 60 "0" center bold size=7
text 310 94 "3" center bold size=7
text 380 94 "7" center bold size=7
text 294 9 "5" center bold size=7
text 435 60 "9" center bold size=7
:::

:::note Example 11 (Dijkstra's algorithm)
Find the shortest paths from a. Edges: ab 3, ad 7, bc 4, bd 2, cd 5, ce 6, de 4.
| Tree vertex | Remaining vertices (previous vertex, d) |
|---|---|
| a(–, 0) | **b(a, 3)**, c(–, ∞), d(a, 7), e(–, ∞) |
| b(a, 3) | c(b, 3 + 4 = 7), **d(b, 3 + 2 = 5)**, e(–, ∞) |
| d(b, 5) | **c(b, 7)**, e(d, 5 + 4 = 9) |
| c(b, 7) | **e(d, 9)** |
| e(d, 9) | – |
Following the previous-vertex labels backwards: a to b: **a–b, 3**; a to d: **a–b–d, 5**; a to c: **a–b–c, 7**; a to e: **a–b–d–e, 9**.
:::

**Efficiency:** like Prim's: **Θ(\|V\|²)** with a weight matrix and an unordered array; **O(\|E\| log \|V\|)** with adjacency lists and a min-heap.

**Difference from Prim's algorithm:** Dijkstra compares **path lengths** (d_{u*} + w), so edge weights are added, while Prim compares the **edge weights** as given. It fails with negative weights because a vertex's distance is final once it joins the tree.

# 4.9 Huffman Trees and Codes

To encode a text made of symbols from an n-symbol alphabet, assign a sequence of bits, a **codeword**, to each symbol.

- **Fixed-length encoding:** all codewords have the same length, m ≥ log_{2} n bits (for example ASCII).
- **Variable-length encoding:** codewords of different lengths; frequent symbols get shorter codewords (as in Morse code). To know where each codeword ends, use a **prefix-free (prefix) code**: **no codeword is a prefix of another**. Decoding simply scans the bits until a codeword is complete.

In a binary tree whose leaves are the symbols, label left edges 0 and right edges 1. The codeword of a symbol is the sequence of labels on the path from the root to its leaf; since no leaf lies on the path to another leaf, the code is prefix-free.

**Huffman's algorithm** (David Huffman, 1952):

1. Initialise n one-node trees labelled with the symbols, and record the **frequency** of each symbol as the tree's **weight**.
2. Find the **two trees with the smallest weights**. Make them the left and right subtrees of a new tree, whose weight is the sum of their weights. Repeat until a **single tree** is obtained.

This is a greedy algorithm. The tree is a **Huffman tree** and defines a **Huffman code**.

:::note Example 12 (Huffman code)
Construct a Huffman code for: A 0.35, B 0.1, C 0.2, D 0.2, _ 0.15.
**Merging:** B 0.1 + _ 0.15 = 0.25; C 0.2 + D 0.2 = 0.4; 0.25 + A 0.35 = 0.6; 0.4 + 0.6 = 1.0.
| Symbol | A | B | C | D | _ |
|---|---|---|---|---|---|
| Frequency | 0.35 | 0.1 | 0.2 | 0.2 | 0.15 |
| Codeword | 11 | 100 | 00 | 01 | 101 |
**DAD** is encoded as 01 11 01 = **011101**; **10011011011101** is decoded as 100 11 01 101 11 01 = **BAD_AD**.
**Average length** = 2 × 0.35 + 3 × 0.1 + 2 × 0.2 + 2 × 0.2 + 3 × 0.15 = **2.25 bits per symbol**. A fixed-length code needs 3 bits, so the **compression ratio** is (3 − 2.25)/3 × 100% = **25%**.
:::

:::fig Huffman tree (left edge = 0, right edge = 1)
type: draw
size: 460 112
line 230 92 150 74 thin
text 185 83 "0" center bold size=7
line 230 92 310 74 thin
text 275 83 "1" center bold size=7
line 150 62 110 40 thin
text 125 51 "0" center bold size=7
line 150 62 190 40 thin
text 175 51 "1" center bold size=7
line 310 62 262 46 thin
text 281 54 "0" center bold size=7
line 310 62 358 46 thin
text 339 54 "1" center bold size=7
line 262 34 226 16 thin
text 239 25 "0" center bold size=7
line 262 34 298 16 thin
text 285 25 "1" center bold size=7
poly 216 91.5 244 91.5 244 104.5 216 104.5 fill=cream thin
text 230 95.5 "1.0" center bold size=7
poly 136 61.5 164 61.5 164 74.5 136 74.5 fill=cream thin
text 150 65.5 "0.4" center bold size=7
poly 296 61.5 324 61.5 324 74.5 296 74.5 fill=cream thin
text 310 65.5 "0.6" center bold size=7
poly 90 27.5 130 27.5 130 40.5 90 40.5 fill=green thin
text 110 31.6 "C 0.2" center bold size=7
poly 170 27.5 210 27.5 210 40.5 170 40.5 fill=green thin
text 190 31.6 "D 0.2" center bold size=7
poly 248 33.5 276 33.5 276 46.5 248 46.5 fill=cream thin
text 262 37.5 "0.25" center bold size=7
poly 338 33.5 378 33.5 378 46.5 338 46.5 fill=green thin
text 358 37.5 "A 0.35" center bold size=7
poly 206 3.5 246 3.5 246 16.5 206 16.5 fill=green thin
text 226 7.6 "B 0.1" center bold size=7
poly 278 3.5 318 3.5 318 16.5 278 16.5 fill=green thin
text 298 7.6 "_ 0.15" center bold size=7
:::

:::note Example 13 (Huffman code from counts)
Characters with frequencies (in thousands): a 45, b 13, c 12, d 16, e 9, f 5.
Merging: f 5 + e 9 = 14; c 12 + b 13 = 25; 14 + d 16 = 30; 25 + 30 = 55; a 45 + 55 = 100.
Codes: **a 0, c 100, b 101, f 1100, e 1101, d 111**.
Total bits = 45 × 1 + 13 × 3 + 12 × 3 + 16 × 3 + 9 × 4 + 5 × 4 = **224 thousand**, against 300 thousand with a 3-bit fixed-length code: a saving of about **25%**.
:::

Huffman's encoding is **optimal** among prefix codes for given symbol frequencies (when symbols are independent). The coding table must be sent with the encoded text; **dynamic Huffman encoding** updates the tree as the text is read, and Lempel–Ziv codes assign codewords to strings of symbols. Huffman trees are also used for the minimum weighted path length in decision making.

# Quick Revision

:::panel
- DP: overlapping subproblems, recurrence, table, principle of optimality, trace back.
- Coin row: F(n) = max{c_{n} + F(n − 2), F(n − 1)}. Change making: F(n) = min{F(n − d_{j})} + 1. Coin collecting: F(i, j) = max{F(i − 1, j), F(i, j − 1)} + c_{ij}.
- Knapsack: F(i, j) = max{F(i − 1, j), v_{i} + F(i − 1, j − w_{i})}: Θ(nW). Memory functions: top-down with a table; only needed entries.
- Warshall: r_{ij} or (r_{ik} and r_{kj}). Floyd: min{d_{ij}, d_{ik} + d_{kj}}. Both Θ(n³).
- Greedy: feasible, locally optimal, irrevocable.
- Prim: add the nearest vertex. Kruskal: add the shortest edge that makes no cycle (union-find).
- Dijkstra: smallest d next; update if d_{u*} + w < d_{u}; non-negative weights only.
- Huffman: merge the two smallest weights; left 0, right 1; optimal prefix code.
:::

# 4.10 Important Exam Questions

:::panel
1. What is dynamic programming? Compare it with divide-and-conquer and with the greedy method.
2. Write the DP recurrence for the coin-row problem and solve it for 5, 1, 2, 10, 6, 2.
3. Solve the change-making problem for n = 6 with denominations 1, 3, 4.
4. Solve the knapsack instance W = 5, weights 2, 1, 3, 2, values 12, 10, 20, 15 by dynamic programming.
5. What are memory functions? Write the MFKnapsack algorithm.
6. Explain Warshall's algorithm and find the transitive closure of a given digraph.
7. Explain Floyd's algorithm and apply it to the digraph of Example 8.
8. Write Prim's algorithm, apply it to a given graph and prove its correctness.
9. Write Kruskal's algorithm and explain how cycles are detected with union-find.
10. Write Dijkstra's algorithm and find the shortest paths from a in the graph of Example 11.
11. Construct a Huffman tree and code for A 0.35, B 0.1, C 0.2, D 0.2, _ 0.15. Encode DAD, decode 10011011011101 and find the compression ratio.
:::
