---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 5
title: Limitations of Algorithmic Power and Coping with Them
syllabus: LIMITATIONS OF ALGORITHMIC POWER: Decision Trees, P, NP, and NP-Complete Problems. COPING WITH LIMITATIONS OF ALGORITHMIC POWER: Backtracking (n-Queens problem, Subset-sum problem), Branch-and-Bound (Knapsack problem), Approximation algorithms for NP-Hard problems (Knapsack problem). (Text: Anany Levitin, 3rd edition: 11.2, 11.3, 12.1, 12.2, 12.3)
---

# 5.1 Limitations of Algorithmic Power

The power of algorithms is not unlimited:

- Some problems **cannot be solved by any algorithm** (for example the halting problem).
- Some can be solved algorithmically, but **not in polynomial time**.
- Even when a problem can be solved in polynomial time, there are usually **lower bounds** on the efficiency of its algorithms.

A **lower bound** is an estimate of the **minimum amount of work** needed to solve a problem. If an algorithm's efficiency matches the lower bound (same efficiency class), the bound is **tight** and the algorithm is optimal up to a constant factor.

| Problem | Lower bound | Is it tight? |
|---|---|---|
| Sorting (by comparisons) | Ω(n log n) | Yes (merge sort, heapsort) |
| Searching in a sorted array | Ω(log n) | Yes (binary search) |
| Element uniqueness | Ω(n log n) | Yes |
| Multiplication of n-digit integers | Ω(n) | Not known |
| Multiplication of n × n matrices | Ω(n²) | Not known |

# 5.2 Decision Trees

Many important algorithms, especially for **sorting and searching**, work by **comparing items of their input**. Their performance can be studied with a device called a **decision tree**:

- Each **internal node** represents a **key comparison**, such as k < k′.
- The **left subtree** contains the information about subsequent comparisons if the answer is **yes**, and the **right subtree** if it is **no**.
- Each **leaf** represents a possible **outcome** of the algorithm. The number of leaves can be greater than the number of outcomes, but it must be **at least as large**.
- The algorithm's work on a particular input is a **path from the root to a leaf**; the number of comparisons equals the **length of the path**. So the number of comparisons in the **worst case equals the height** of the tree.

**Central idea:** a tree with a given number of leaves must be tall enough to have that many leaves. For any binary tree with **l** leaves and height **h**,

**h ≥ ⌈log_{2} l⌉**

because a binary tree of height h has at most 2^{h} leaves. This is the **information-theoretic lower bound**.

## 5.2.1 Decision trees for sorting

A sorting algorithm must be able to produce every permutation of the list's indices as an outcome, so the tree has at least **n!** leaves. Hence for **any** comparison-based sorting algorithm

**C_{worst}(n) ≥ ⌈log_{2} n!⌉**

Using Stirling's formula, ⌈log_{2} n!⌉ ≈ log_{2}[√(2πn)(n/e)^{n}] = n log_{2} n − n log_{2} e + ½ log_{2} n + ½ log_{2} 2π ≈ **n log_{2} n**. So about n log_{2} n comparisons are necessary in the worst case to sort an arbitrary n-element list. Merge sort makes about this number, so the bound is **tight**.

:::fig Decision tree for sorting a, b, c by insertion sort (6 leaves = 3!)
type: draw
size: 460 122
line 230 101 125 85 thin
text 166.5 93 "yes" center size=6.4
line 230 101 335 85 thin
text 291.5 93 "no" center size=6.4
line 125 71 65 53 thin
text 84 62 "yes" center size=6.4
line 125 71 170 53 thin
text 156.5 62 "no" center size=6.4
line 335 71 290 53 thin
text 301.5 62 "yes" center size=6.4
line 335 71 395 53 thin
text 374 62 "no" center size=6.4
line 170 39 135 19 thin
text 141.5 29 "yes" center size=6.4
line 170 39 205 19 thin
text 196.5 29 "no" center size=6.4
line 395 39 360 19 thin
text 366.5 29 "yes" center size=6.4
line 395 39 430 19 thin
text 421.5 29 "no" center size=6.4
poly 207 101 253 101 253 115 207 115 fill=cream thin
text 230 105.5 "a < b?" center bold size=7
poly 102 71 148 71 148 85 102 85 fill=cream thin
text 125 75.5 "b < c?" center bold size=7
poly 312 71 358 71 358 85 312 85 fill=cream thin
text 335 75.5 "a < c?" center bold size=7
poly 42 39 88 39 88 53 42 53 fill=green thin
text 65 43.5 "a<b<c" center bold size=7
poly 147 39 193 39 193 53 147 53 fill=cream thin
text 170 43.5 "a < c?" center bold size=7
poly 267 39 313 39 313 53 267 53 fill=green thin
text 290 43.5 "b<a<c" center bold size=7
poly 372 39 418 39 418 53 372 53 fill=cream thin
text 395 43.5 "b < c?" center bold size=7
poly 112 5 158 5 158 19 112 19 fill=green thin
text 135 9.6 "a<c<b" center bold size=7
poly 182 5 228 5 228 19 182 19 fill=green thin
text 205 9.6 "c<a<b" center bold size=7
poly 337 5 383 5 383 19 337 19 fill=green thin
text 360 9.6 "b<c<a" center bold size=7
poly 407 5 453 5 453 19 407 19 fill=green thin
text 430 9.6 "c<b<a" center bold size=7
:::

:::note Example 1 (decision tree of three-element insertion sort)
Use the tree above to find the worst-case and average-case number of comparisons for sorting three elements.
There are 3! = 6 leaves, so h ≥ ⌈log_{2} 6⌉ = **3**. The tree's height is 3, so the worst case is **3** comparisons, which is optimal.
**Average case:** the average depth of the leaves, assuming all 6 orders are equally likely: (2 + 3 + 3 + 2 + 3 + 3)/6 = 16/6 ≈ **2.67**.
:::

:::note Example 2 (minimum comparisons for small n)
⌈log_{2} 4!⌉ = ⌈log_{2} 24⌉ = ⌈4.58⌉ = **5**; ⌈log_{2} 5!⌉ = ⌈log_{2} 120⌉ = ⌈6.91⌉ = **7**. So no comparison-based algorithm can sort 4 elements with fewer than 5 comparisons, or 5 elements with fewer than 7, in the worst case.
:::

The lower bound on the **average** number of comparisons is C_{avg}(n) ≥ log_{2} n!, also about n log_{2} n.

## 5.2.2 Decision trees for searching a sorted array

**Binary search with three-way comparisons** (<, =, >) can be described by a ternary decision tree. For an array of n elements there are **2n + 1** outcomes: n successful searches and n + 1 intervals for unsuccessful ones. So C_{worst}(n) ≥ ⌈log_{3}(2n + 1)⌉. Binary search needs ⌊log_{2} n⌋ + 1 = **⌈log_{2}(n + 1)⌉** comparisons, which is larger than this bound.

A better bound comes from a **binary decision tree**, in which the internal nodes are the n three-way comparisons (which also stand for the successful searches), and the leaves are only the **n + 1** unsuccessful searches. Then

**C_{worst}(n) ≥ ⌈log_{2}(n + 1)⌉**

which binary search achieves exactly: it is **optimal** in the worst case.

:::note Example 3 (searching in a four-element array)
For n = 4: the ternary bound gives ⌈log_{3} 9⌉ = **2**, but the binary-tree bound gives ⌈log_{2} 5⌉ = **3**, equal to the number of comparisons ⌊log_{2} 4⌋ + 1 = 3 made by binary search in the worst case.
:::

# 5.3 P, NP and NP-Complete Problems

An algorithm solves a problem in **polynomial time** if its worst-case time efficiency belongs to **O(p(n))**, where p(n) is a polynomial of the problem's input size n. Problems that can be solved in polynomial time are called **tractable**; those that cannot are **intractable**. (Polynomials are used because larger powers rarely occur in practice, the sum and composition of polynomials are polynomials, and the class does not depend on the model of computation.)

A **decision problem** is a problem with a **yes/no** answer. Many optimisation problems have decision versions: "Is there a tour of length at most m?"

## 5.3.1 Class P

**Class P** is the class of **decision problems that can be solved in polynomial time by (deterministic) algorithms**. It is called **polynomial**. Examples: is there a path between two vertices? Is an array sorted? Is a given graph connected? Is there a spanning tree of weight at most m? Is a number prime (Agrawal, Kayal and Saxena, 2002)?

**Undecidable problems:** some decision problems cannot be solved by **any** algorithm. The famous example, given by **Alan Turing** in 1936, is the **halting problem**: given a computer program and an input to it, determine whether the program will halt on that input or continue working on it indefinitely.

:::note Example 4 (proof that the halting problem is undecidable)
Assume that A is an algorithm that solves it: A(P, I) = 1 if program P halts on input I, and 0 if it does not. Consider a program P as an input to itself and use the output A(P, P) to construct a program Q:
Q(P) **halts** if A(P, P) = 0 (P does not halt on input P); Q(P) **does not halt** if A(P, P) = 1 (P halts on input P).
Now substitute Q for P: Q(Q) halts if A(Q, Q) = 0, that is, if Q does **not** halt on input Q; and Q(Q) does not halt if Q **does** halt on input Q. This is a **contradiction** in both cases, so such an algorithm A cannot exist.
:::

**Decidable but seemingly hard problems** (no polynomial-time algorithm is known, and none has been proved impossible): Hamiltonian circuit, travelling salesman, knapsack, partition, bin packing, graph colouring, integer linear programming.

## 5.3.2 Class NP

For all these problems, a **proposed solution can be checked easily**. A **non-deterministic algorithm** is a two-stage procedure that takes an instance I of a decision problem and does the following:

1. **Non-deterministic ("guessing") stage:** an arbitrary string S is generated that can be thought of as a **candidate solution** to I.
2. **Deterministic ("verification") stage:** a deterministic algorithm takes both I and S as its input and outputs yes if S represents a solution to I (otherwise it returns no or does not halt).

It is **non-deterministic polynomial** if the verification stage works in polynomial time.

**Class NP** is the class of **decision problems that can be solved by non-deterministic polynomial algorithms**. It includes all the hard problems listed above.

Every problem in P is also in NP: ignore the guess and solve the problem directly in the verification stage. So **P ⊆ NP**. Whether **P = NP** is the most important open question of theoretical computer science. If P = NP, every one of the hard problems above could be solved in polynomial time. Most computer scientists believe that P ≠ NP.

## 5.3.3 NP-complete problems

An **NP-complete problem** is a problem in NP that is **as difficult as any other problem in this class**, because any other problem in NP can be reduced to it in polynomial time.

**Polynomial reducibility:** a decision problem D_{1} is **polynomially reducible** to a decision problem D_{2} if there is a function t that transforms instances of D_{1} into instances of D_{2} such that

1. t maps all **yes** instances of D_{1} to yes instances of D_{2}, and all **no** instances to no instances; and
2. t is computable by a **polynomial-time** algorithm.

Then if D_{2} can be solved in polynomial time, so can D_{1}.

**Definition:** a decision problem D is **NP-complete** if (1) it belongs to **class NP**, and (2) **every problem in NP is polynomially reducible to D**.

:::fig Relationship between the classes P, NP and NP-complete (assuming P ≠ NP)
type: draw
size: 460 104
ellipse 230 52 150 48 navy
circle 150 46 30 fill=green thin
circle 305 46 32 fill=pink thin
text 230 84 "NP" center bold size=9
text 150 48 "P" center bold size=9
text 150 37 "connectivity" center size=6.2
text 305 50 "NP-complete" center bold size=7
text 305 39 "CNF-SAT, TSP" center size=6.2
text 305 31 "knapsack" center size=6.2
:::

**The first NP-complete problem:** Stephen Cook (1971) and, independently, Leonid Levin proved that **CNF-satisfiability** is NP-complete: given a boolean expression in conjunctive normal form, such as (x_{1} ∨ x̄_{2} ∨ x̄_{3}) ∧ (x̄_{1} ∨ x_{2}) ∧ (x̄_{1} ∨ x̄_{2} ∨ x̄_{3}), can we assign true or false to its variables to make the whole expression true? (Here x_{1} = true, x_{2} = true, x_{3} = false works.)

**How to show that a problem is NP-complete:**

1. Show that it is in **NP**: a candidate solution can be verified in polynomial time.
2. Show that a **known NP-complete problem** can be transformed to it in polynomial time. Then, by transitivity, every problem in NP is reducible to it.

:::note Example 5 (Hamiltonian circuit reduces to the TSP)
Show that the decision version of the TSP is NP-complete, given that the Hamiltonian circuit problem is.
**In NP:** given a list of cities, we can check in linear time that it visits each city once and that its length is at most m.
**Reduction:** given a graph G with n vertices, build a complete weighted graph G′: assign weight **1** to each edge of G and weight **2** to each pair of vertices not adjacent in G. This takes O(n²) time. Ask: does G′ have a tour of length **at most m = n**?
If G has a Hamiltonian circuit, the same circuit in G′ has length n: the answer is yes. If G′ has a tour of length at most n, then, as it has n edges of weight at least 1, all of them have weight 1; so they are edges of G and form a Hamiltonian circuit. Yes instances map to yes and no instances to no. Hence the decision TSP is **NP-complete**.
:::

If a deterministic polynomial-time algorithm were found for **just one** NP-complete problem, then **every** problem in NP could be solved in polynomial time, so P = NP.

**NP-hard problems** are at least as hard as NP-complete ones (every problem in NP reduces to them), but they need not be in NP or be decision problems: for example the **optimisation versions** of the TSP and the knapsack problem.

| Problem in P | Similar NP-complete problem |
|---|---|
| Eulerian circuit (each edge once) | Hamiltonian circuit (each vertex once) |
| Shortest path | Longest simple path |
| 2-colouring of a graph | 3-colouring of a graph |
| 2-CNF satisfiability | 3-CNF satisfiability |
| Minimum spanning tree | Travelling salesman (decision version) |

| Class | Meaning |
|---|---|
| P | Decision problems solvable in polynomial time |
| NP | Solutions verifiable in polynomial time |
| NP-complete | In NP, and every NP problem reduces to it |
| NP-hard | Every NP problem reduces to it; not necessarily in NP |

# 5.4 Coping with the Limitations

For difficult combinatorial problems there are three ways to cope:

:::fig Approaches to difficult combinatorial problems
type: cards
cols: 3
Backtracking | exact; builds candidates one component at a time in depth-first order and abandons hopeless ones; mostly non-optimisation problems | cream
Branch-and-bound | exact; optimisation problems; computes a bound for each node, usually best-first | blue
Approximation algorithms | fast, but give only an approximate solution to optimisation problems | green
:::

Backtracking and branch-and-bound improve on exhaustive search: they generate candidate solutions **one component at a time** and evaluate the partly constructed solutions. If no potential values of the remaining components can lead to a solution, those components are **not generated at all**. Both build a **state-space tree** whose nodes reflect the choices made for a solution's components. In the worst case they are still exponential.

# 5.5 Backtracking

The processing is a **depth-first** construction of the state-space tree:

- The **root** represents the initial state before the search begins. Nodes on level 1 represent the choices for the first component, those on level 2 the choices for the second, and so on.
- A node is **promising** if it corresponds to a partly constructed solution that may still lead to a complete solution; otherwise it is **non-promising**.
- If the current node is promising, its child is generated by adding the first remaining legitimate option for the next component.
- If the node is non-promising, the algorithm **backtracks** to its parent to consider the next option there; if there is none, it backtracks one more level up.
- When a complete solution is reached, the algorithm stops (if one solution is enough) or continues searching.

```
ALGORITHM Backtrack(X[1..i])
// X[1..i] holds the first i promising components of a solution
if X[1..i] is a solution write X[1..i]
else
    for each element x in S(i+1) consistent with X[1..i] and the constraints do
        X[i + 1] ← x
        Backtrack(X[1..i + 1])
```

## 5.5.1 n-Queens problem

Place **n queens on an n × n chessboard so that no two queens attack each other**: no two may be in the same **row**, the same **column** or on the same **diagonal**.

For n = 1 the solution is trivial; for **n = 2 and n = 3 there is no solution**. Since each queen must be in its own row, we only need to assign a **column** for each queen. Queens in rows i and k with columns x_{i} and x_{k} attack each other if **x_{i} = x_{k}** (same column) or **\|x_{i} − x_{k}\| = \|i − k\|** (same diagonal).

:::fig State-space tree of the 4-queens problem up to the first solution (nodes numbered in the order generated)
type: draw
size: 460 166
line 205 147 110 129 thin
line 205 147 300 129 thin
line 110 115 60 95 thin
line 110 115 160 95 thin
line 160 81 160 55 thin
line 300 115 300 95 thin
line 300 81 300 61 thin
line 300 47 300 27 thin
poly 169 147 241 147 241 161 169 161 fill=grey thin
text 205 151.7 "0: empty board" center bold size=6.6
poly 74 115 146 115 146 129 74 129 fill=blue thin
text 110 119.7 "1: row 1, col 1" center bold size=6.6
poly 264 115 336 115 336 129 264 129 fill=blue thin
text 300 119.7 "5: row 1, col 2" center bold size=6.6
poly 24 81 96 81 96 95 24 95 fill=pink thin
text 60 85.7 "2: row 2, col 3" center bold size=6.6
text 60 73 "dead end: no column for row 3" center size=6.2
poly 124 81 196 81 196 95 124 95 fill=blue thin
text 160 85.7 "3: row 2, col 4" center bold size=6.6
poly 124 41 196 41 196 55 124 55 fill=pink thin
text 160 45.7 "4: row 3, col 2" center bold size=6.6
text 160 33 "dead end: no column for row 4" center size=6.2
poly 264 81 336 81 336 95 264 95 fill=blue thin
text 300 85.7 "6: row 2, col 4" center bold size=6.6
poly 264 47 336 47 336 61 264 61 fill=blue thin
text 300 51.7 "7: row 3, col 1" center bold size=6.6
poly 264 13 336 13 336 27 264 27 fill=green thin
text 300 17.7 "8: row 4, col 3" center bold size=6.6
text 300 5 "solution (2, 4, 1, 3)" center size=6.2
poly 380 111 397 111 397 128 380 128 fill=white thin
poly 397 111 414 111 414 128 397 128 fill=green thin
text 405.5 116 "Q" center bold size=9
poly 414 111 431 111 431 128 414 128 fill=white thin
poly 431 111 448 111 448 128 431 128 fill=grey thin
poly 380 94 397 94 397 111 380 111 fill=grey thin
poly 397 94 414 94 414 111 397 111 fill=white thin
poly 414 94 431 94 431 111 414 111 fill=grey thin
poly 431 94 448 94 448 111 431 111 fill=green thin
text 439.5 99 "Q" center bold size=9
poly 380 77 397 77 397 94 380 94 fill=green thin
text 388.5 82 "Q" center bold size=9
poly 397 77 414 77 414 94 397 94 fill=grey thin
poly 414 77 431 77 431 94 414 94 fill=white thin
poly 431 77 448 77 448 94 431 94 fill=grey thin
poly 380 60 397 60 397 77 380 77 fill=grey thin
poly 397 60 414 60 414 77 397 77 fill=white thin
poly 414 60 431 60 431 77 414 77 fill=green thin
text 422.5 65 "Q" center bold size=9
poly 431 60 448 60 448 77 431 77 fill=white thin
text 414 134 "first solution" center bold size=6.8
:::

:::note Example 6 (the four-queens problem)
Solve the 4-queens problem by backtracking.
1. Queen 1 at (1, 1). Queen 2: columns 1 and 2 are attacked; place it at (2, 3).
2. Queen 3: all four columns are attacked: **dead end**. Backtrack and move queen 2 to (2, 4).
3. Queen 3 at (3, 2). Queen 4: no column is free: **dead end**. Backtrack all the way to queen 1 and move it to (1, 2).
4. Queen 2 at (2, 4); queen 3 at (3, 1); queen 4 at **(4, 3)**: a solution.
Solution: columns **(2, 4, 1, 3)**. The board's symmetry (mirror image) gives the only other solution, **(3, 1, 4, 2)**.
:::

**Size of the search:** the number of ways of placing 4 queens on 16 squares is ¹⁶C₄ = 1820; with one queen per row, 4⁴ = 256; with different columns too, 4! = 24. For n = 8 these numbers are 4 426 165 368, 16 777 216 and 40 320, while backtracking generates only about 2000 nodes to find **all 92 solutions**. A single solution can be constructed in linear time for every n ≥ 4.

## 5.5.2 Subset-sum problem

Find a subset of a given set A = {a_{1}, …, a_{n}} of n **positive integers** whose sum is equal to a given positive integer **d**. For example, for A = {1, 2, 5, 6, 8} and d = 9 there are two solutions, **{1, 2, 6} and {1, 8}**. Some instances have no solution.

**Method:** sort the elements in **increasing order**: a_{1} < a_{2} < … < a_{n}. The state-space tree is a binary tree: the root represents no decision; its left and right children represent the inclusion and exclusion of a_{1}; the next level a_{2}; and so on. Record the sum **s** of the chosen numbers in each node on level i.

- If **s = d**, we have a solution (stop, or backtrack to look for others).
- If s ≠ d, the node is **non-promising** if either holds:

**s + a_{i+1} > d** (the sum s is too large)

**s + (a_{i+1} + a_{i+2} + … + a_{n}) < d** (the sum s is too small)

:::note Example 7 (subset sum by backtracking)
Apply backtracking to A = **{3, 5, 6, 7}** and d = **15**.
- With 3: s = 3; with 5: s = 8; with 6: s = 14: 14 + 7 > 15, too large: backtrack.
- Without 6: s = 8; with 7: s = 15 = d: **solution {3, 5, 7}**. Without 7: s = 8 < 15: no.
- With 3, without 5: s = 3; with 6: s = 9: 9 + 7 > 15: no. Without 6: 3 + 7 < 15: no.
- Without 3: s = 0; with 5: s = 5; with 6: s = 11: 11 + 7 > 15: no. Without 6: 5 + 7 < 15: no. Without 3 and 5: 0 + 6 + 7 = 13 < 15: no.
The only solution is **{3, 5, 7}**. The tree has 15 nodes, against 31 in the complete binary tree.
:::

:::fig State-space tree for the subset-sum instance {3, 5, 6, 7}, d = 15 (numbers in nodes are the sums so far)
type: draw
size: 460 190
line 235 171.5 135 150.5 thin
text 181 159 "with 3" right size=6.2
line 235 171.5 355 150.5 thin
text 299 159 "w/o 3" left size=6.2
line 135 137.5 75 114.5 thin
text 101 124 "with 5" right size=6.2
line 135 137.5 195 114.5 thin
text 169 124 "w/o 5" left size=6.2
line 355 137.5 315 114.5 thin
text 331 124 "with 5" right size=6.2
line 355 137.5 410 114.5 thin
text 386.5 124 "w/o 5" left size=6.2
line 75 101.5 35 76.5 thin
text 51 87 "with 6" right size=6.2
line 75 101.5 100 76.5 thin
text 91.5 87 "w/o 6" left size=6.2
line 195 101.5 165 76.5 thin
text 176 87 "with 6" right size=6.2
line 195 101.5 225 76.5 thin
text 214 87 "w/o 6" left size=6.2
line 315 101.5 290 76.5 thin
text 298.5 87 "with 6" right size=6.2
line 315 101.5 350 76.5 thin
text 336.5 87 "w/o 6" left size=6.2
line 100 63.5 75 36.5 thin
text 83.5 48 "with 7" right size=6.2
line 100 63.5 130 36.5 thin
text 119 48 "w/o 7" left size=6.2
poly 224 171.5 246 171.5 246 184.5 224 184.5 fill=blue thin
text 235 175.4 "0" center bold size=7.4
poly 124 137.5 146 137.5 146 150.5 124 150.5 fill=blue thin
text 135 141.4 "3" center bold size=7.4
poly 344 137.5 366 137.5 366 150.5 344 150.5 fill=blue thin
text 355 141.4 "0" center bold size=7.4
poly 64 101.5 86 101.5 86 114.5 64 114.5 fill=blue thin
text 75 105.4 "8" center bold size=7.4
poly 184 101.5 206 101.5 206 114.5 184 114.5 fill=blue thin
text 195 105.4 "3" center bold size=7.4
poly 304 101.5 326 101.5 326 114.5 304 114.5 fill=blue thin
text 315 105.4 "5" center bold size=7.4
poly 399 101.5 421 101.5 421 114.5 399 114.5 fill=pink thin
text 410 105.4 "0" center bold size=7.4
text 410 93.5 "0+6+7 < 15" center size=6.2
poly 24 63.5 46 63.5 46 76.5 24 76.5 fill=pink thin
text 35 67.4 "14" center bold size=7.4
text 35 55.5 "14+7 > 15" center size=6.2
poly 89 63.5 111 63.5 111 76.5 89 76.5 fill=blue thin
text 100 67.4 "8" center bold size=7.4
poly 154 63.5 176 63.5 176 76.5 154 76.5 fill=pink thin
text 165 67.4 "9" center bold size=7.4
text 165 55.5 "9+7 > 15" center size=6.2
poly 214 63.5 236 63.5 236 76.5 214 76.5 fill=pink thin
text 225 67.4 "3" center bold size=7.4
text 225 55.5 "3+7 < 15" center size=6.2
poly 279 63.5 301 63.5 301 76.5 279 76.5 fill=pink thin
text 290 67.4 "11" center bold size=7.4
text 290 55.5 "11+7 > 15" center size=6.2
poly 339 63.5 361 63.5 361 76.5 339 76.5 fill=pink thin
text 350 67.4 "5" center bold size=7.4
text 350 55.5 "5+7 < 15" center size=6.2
poly 64 23.5 86 23.5 86 36.5 64 36.5 fill=green thin
text 75 27.4 "15" center bold size=7.4
text 75 15.5 "solution" center size=6.2
poly 119 23.5 141 23.5 141 36.5 119 36.5 fill=pink thin
text 130 27.4 "8" center bold size=7.4
text 130 15.5 "8 < 15" center size=6.2
:::

**General remarks:** backtracking is applied to difficult combinatorial problems for which no efficient exact algorithms are known. It gives hope of solving some instances of non-trivial size in acceptable time, but in the worst case it may generate all candidates. Its efficiency can be improved by exploiting **symmetry** (n-queens), **preassigning** values to some components, and **presorting** (subset sum). Other examples: Hamiltonian circuit, graph colouring, Sudoku.

# 5.6 Branch-and-Bound

Branch-and-bound strengthens backtracking for **optimisation problems**, which seek to minimise or maximise an **objective function** (tour length, value of items) subject to constraints. A **feasible solution** satisfies all the constraints; an **optimal solution** is a feasible solution with the best value of the objective function.

Compared with backtracking it needs **two additional items**:

1. a way to provide, for every node of the state-space tree, a **bound on the best value of the objective function** on any solution that can be obtained by adding further components to the partial solution represented by the node (a **lower bound** for minimisation, an **upper bound** for maximisation);
2. the **value of the best solution seen so far**.

A search path is **terminated** at the current node for any one of these three reasons:

- the value of the node's bound is **not better** than the value of the best solution seen so far;
- the node represents **no feasible solutions**, because the constraints are already violated;
- the subset of feasible solutions represented by the node consists of a **single point** (no further choices can be made): compare its value with the best so far and update it if it is better.

Usually nodes are generated in **best-first** order: expand the most promising live node, the one with the best bound (**best-first branch-and-bound**).

## 5.6.1 Knapsack problem

Order the items by **value-to-weight ratio** in decreasing order: v_{1}/w_{1} ≥ v_{2}/w_{2} ≥ … ≥ v_{n}/w_{n}. In the binary state-space tree, each node on level i represents all the subsets that include a particular selection of the first i items; a left branch includes the next item, a right branch excludes it. Record the total weight **w** and total value **v** in the node, with the upper bound

**ub = v + (W − w)(v_{i+1}/w_{i+1})**

that is, the value already selected plus the remaining capacity times the best per-unit payoff among the remaining items.

:::note Example 8 (knapsack by branch-and-bound)
W = 10.
| Item | Weight | Value | Value/weight |
|---|---|---|---|
| 1 | 4 | 40 | 10 |
| 2 | 7 | 42 | 6 |
| 3 | 5 | 25 | 5 |
| 4 | 3 | 12 | 4 |
**Node 0** (nothing selected): ub = 0 + 10 × 10 = **100**.
**Node 1** (with item 1): w = 4, v = 40, ub = 40 + 6 × 6 = **76**. **Node 2** (without 1): w = 0, v = 0, ub = 0 + 10 × 6 = **60**. Node 1 has the larger bound: branch from it.
**Node 3** (with 2): w = 11 > 10: **not feasible**. **Node 4** (without 2): w = 4, v = 40, ub = 40 + 6 × 5 = **70**. Branch from node 4 (70 > 60).
**Node 5** (with 3): w = 9, v = 65, ub = 65 + 1 × 4 = **69**. **Node 6** (without 3): w = 4, v = 40, ub = 40 + 6 × 4 = **64**. Branch from node 5.
**Node 7** (with 4): w = 12: **not feasible**. **Node 8** (without 4): w = 9, v = **65**, no items left: a complete solution of value 65.
Nodes 2 (ub 60) and 6 (ub 64) have bounds **smaller than 65**, so they cannot lead to a better solution. Optimal: **items {1, 3}**, weight 9, value **65**.
:::

Since every node of this tree represents a subset of the items, we can also update the best value seen so far after generating **each** node, not only at the leaves. For example, node 5 already represents a feasible subset of value 65, so nodes 2 and 6 could be eliminated without generating node 8.

**Strengths and weaknesses:** a good bounding function should be easy to compute but not too simplistic, or it will fail to prune many branches. It is impossible to predict in advance which instances will be solvable in a realistic amount of time. Other uses: the assignment problem and the TSP.

:::fig Branch-and-bound tree for the knapsack example (W = 10)
type: draw
size: 460 206
line 235 176 150 160 thin
text 188.5 166 "with 1" right size=6.2
line 235 176 330 160 thin
text 286.5 166 "w/o 1" left size=6.2
line 150 132 80 116 thin
text 111 122 "with 2" right size=6.2
line 150 132 210 116 thin
text 184 122 "w/o 2" left size=6.2
line 210 88 150 72 thin
text 176 78 "with 3" right size=6.2
line 210 88 290 72 thin
text 254 78 "w/o 3" left size=6.2
line 150 44 85 30 thin
text 113.5 35 "with 4" right size=6.2
line 150 44 215 30 thin
text 186.5 35 "w/o 4" left size=6.2
poly 207 176 263 176 263 204 207 204 fill=blue thin
text 235 195.8 "node 0" center bold size=6.4
text 235 187.8 "w=0, v=0" center size=6.4
text 235 179.8 "ub=100" center size=6.4
poly 122 132 178 132 178 160 122 160 fill=blue thin
text 150 151.8 "node 1" center bold size=6.4
text 150 143.8 "w=4, v=40" center size=6.4
text 150 135.8 "ub=76" center size=6.4
poly 302 132 358 132 358 160 302 160 fill=grey thin
text 330 151.8 "node 2" center bold size=6.4
text 330 143.8 "w=0, v=0" center size=6.4
text 330 135.8 "ub=60" center size=6.4
text 330 124 "inferior to node 8" center size=6.2
poly 52 88 108 88 108 116 52 116 fill=pink thin
text 80 103.8 "node 3" center bold size=6.4
text 80 95.8 "w=11" center size=6.4
text 80 80 "not feasible" center size=6.2
poly 182 88 238 88 238 116 182 116 fill=blue thin
text 210 107.8 "node 4" center bold size=6.4
text 210 99.8 "w=4, v=40" center size=6.4
text 210 91.8 "ub=70" center size=6.4
poly 122 44 178 44 178 72 122 72 fill=blue thin
text 150 63.8 "node 5" center bold size=6.4
text 150 55.8 "w=9, v=65" center size=6.4
text 150 47.8 "ub=69" center size=6.4
poly 262 44 318 44 318 72 262 72 fill=grey thin
text 290 63.8 "node 6" center bold size=6.4
text 290 55.8 "w=4, v=40" center size=6.4
text 290 47.8 "ub=64" center size=6.4
text 290 36 "inferior to node 8" center size=6.2
poly 57 2 113 2 113 30 57 30 fill=pink thin
text 85 17.8 "node 7" center bold size=6.4
text 85 9.8 "w=12" center size=6.4
poly 187 2 243 2 243 30 187 30 fill=green thin
text 215 21.8 "node 8" center bold size=6.4
text 215 13.8 "w=9, v=65" center size=6.4
text 215 5.8 "value=65" center size=6.4
text 50 14 "not feasible" right size=6.2
text 250 14 "optimal solution" left size=6.6
:::

| Point | Backtracking | Branch-and-bound |
|---|---|---|
| Problems | Mostly non-optimisation | Optimisation only |
| Order of generating nodes | Depth-first | Usually best-first |
| Pruning | Constraint violated | Constraint violated, or the bound is not better than the best so far |
| Bound needed? | No | Yes |
| Memory | Small (current path) | Larger (all live nodes) |
| Examples | n-queens, subset sum, Hamiltonian circuit | Knapsack, assignment, TSP |

# 5.7 Approximation Algorithms for NP-Hard Problems

The optimisation versions of difficult combinatorial problems are **NP-hard**. Instead of an exact solution, we may accept a **good approximate solution found by a fast algorithm**, especially as real data are often inaccurate anyway. Most such algorithms are greedy, based on a **heuristic**: a common-sense rule drawn from experience rather than from a mathematically proved assertion.

**Accuracy ratio:** let s_{a} be an approximate solution and s* an exact one, with objective function f.

- Minimisation: **r(s_{a}) = f(s_{a})/f(s*)**. Maximisation: **r(s_{a}) = f(s*)/f(s_{a})**.
- So r(s_{a}) ≥ 1 always; the closer it is to 1, the better the solution.

A polynomial-time algorithm is a **c-approximation algorithm** (c ≥ 1) if r(s_{a}) ≤ c for **every** instance. The smallest such c is its **performance ratio R_{A}**. If no finite c exists, R_{A} = ∞.

## 5.7.1 Greedy algorithms for the knapsack problem

**Greedy algorithm for the discrete (0/1) knapsack problem:**

1. Compute the value-to-weight ratios r_{i} = v_{i}/w_{i}.
2. Sort the items in **non-increasing** order of the ratios (ties broken arbitrarily).
3. Repeat until no item is left: if the current item **fits** into the knapsack, place it there; otherwise go to the next item.

:::note Example 9 (greedy algorithm for the discrete knapsack)
W = 10. Items sorted by ratio: item 1 (w = 4, v = 40, ratio 10), item 2 (7, 42, 6), item 3 (5, 25, 5), item 4 (3, 12, 4).
Take item 1 (weight 4); item 2 does not fit (4 + 7 = 11); take item 3 (weight 9); item 4 does not fit (12). Solution **{1, 3}**, value **65**, which Example 8 shows to be **optimal**: r = 1.
:::

Does greedy always give an optimal solution? **No** (otherwise P would equal NP).

:::note Example 10 (greedy can be very bad)
Two items: item 1 has w = 1, v = 2 (ratio 2); item 2 has w = W, v = W (ratio 1); capacity W > 2.
Greedy takes item 1 first, and then item 2 does not fit: value **2**. The optimal solution is item 2, value **W**. The accuracy ratio is r = **W/2**, which can be made as large as we like, so **R_{A} = ∞** for this greedy algorithm. For W = 100: 2 against 100, r = 50.
:::

**Enhanced greedy algorithm:** choose the **better of two alternatives**: the greedy solution, or the **single most valuable item that fits**. Its performance ratio is **2**: it is never worse than half the optimal value.

**Greedy algorithm for the continuous (fractional) knapsack problem:** any **fraction** of an item may be taken. Sort by ratio; if the current item fits in its entirety, take it; otherwise take its **largest fraction that fits** and stop.

:::note Example 11 (fractional knapsack)
For the same items and W = 10: take all of item 1 (weight 4, value 40), then 6/7 of item 2 (weight 6, value 6/7 × 42 = 36). Total value = **76**.
:::

This greedy algorithm **always yields an optimal solution** to the continuous problem, since items are used in order of their efficiency in using the knapsack's capacity. Its value (76) is also an **upper bound** for the discrete problem with the same data (65).

## 5.7.2 Approximation schemes

For the discrete knapsack problem there are **polynomial-time approximation schemes (PTAS)**: families of algorithms that give solutions with any predefined accuracy level: **f(s*)/f(s_{a}^{(k)}) ≤ 1 + 1/k** for any instance of size n, where k is an integer parameter, 0 ≤ k < n.

**Sahni's scheme (S. Sahni, 1975):** generate all subsets of **k items or fewer**; for each one that fits into the knapsack, add the remaining items greedily, in non-increasing order of their value-to-weight ratios. The subset of the highest value obtained is the output.

:::note Example 12 (Sahni's scheme with k = 2)
W = 10. Item 1: w = 4, v = 40; item 2: w = 7, v = 42; item 3: w = 5, v = 25; item 4: w = 1, v = 4 (ratios 10, 6, 5, 4).
| Starting subset | Added greedily | Value |
|---|---|---|
| ∅ | 1, 3, 4 | **69** |
| {1} | 3, 4 | 69 |
| {2} | 4 | 46 |
| {3} | 1, 4 | 69 |
| {4} | 1, 3 | 69 |
| {1, 2} | not feasible | – |
| {1, 3} | 4 | 69 |
| {1, 4} | 3 | 69 |
| {2, 3} | not feasible | – |
| {2, 4} | none | 46 |
| {3, 4} | 1 | 69 |
The solution is **{1, 3, 4}** with value **69**, which is optimal for this instance. For k = 2 the scheme guarantees f(s*)/f(s_{a}) ≤ 1 + ½ = 1.5 in every case.
:::

**Efficiency:** the number of starting subsets is Σ_{j=0..k} n(n − 1)…(n − j + 1)/j! ≤ (k + 1)n^{k}, and each needs O(n) time, so the scheme is **O(kn^{k+1})**: polynomial in n but exponential in k. **Fully polynomial schemes**, polynomial in both n and k, were found by Ibarra and Kim (1975).

:::panel
**Practice (with answers):**
1. What is the minimum number of comparisons needed in the worst case to sort 6 elements by comparisons? Answer: ⌈log_{2} 720⌉ = 10.
2. How many solutions do the 1-, 2-, 3-, 4- and 5-queens problems have? Answer: 1, 0, 0, 2 and 10.
3. In subset sum with {1, 2, 5, 6, 8} and d = 9, is the node s = 8 (from 1 + 2 + 5) promising? Answer: no; 8 + 6 > 9.
4. In Example 8, what would ub be at the root if W were 12? Answer: 12 × 10 = 120.
5. If a polynomial-time algorithm is found for the partition problem, what follows? Answer: P = NP, because partition is NP-complete.
:::

# Quick Revision

:::panel
- Decision tree: internal node = comparison, leaf = outcome, worst case = height ≥ ⌈log_{2} l⌉.
- Sorting: at least ⌈log_{2} n!⌉ ≈ n log_{2} n comparisons. Searching a sorted array: at least ⌈log_{2}(n + 1)⌉: binary search is optimal.
- P: solvable in polynomial time. NP: verifiable in polynomial time (guess + verify). P ⊆ NP; P = NP? is open.
- NP-complete: in NP, and every NP problem reduces to it; first: CNF-satisfiability (Cook, 1971). Halting problem: undecidable.
- Backtracking: depth-first state-space tree; promising and non-promising nodes. 4-queens: (2, 4, 1, 3), (3, 1, 4, 2).
- Subset sum: prune if s + a_{i+1} > d or s + (sum of the rest) < d.
- Branch-and-bound: bound + best solution so far. Knapsack: ub = v + (W − w)(v_{i+1}/w_{i+1}).
- Approximation: accuracy ratio, performance ratio R_{A}. Discrete greedy knapsack R_{A} = ∞; enhanced greedy 2; continuous greedy optimal; Sahni's scheme 1 + 1/k.
:::

# 5.8 Important Exam Questions

:::panel
1. What is a decision tree? Draw the decision tree for sorting three elements by insertion sort and derive the lower bound ⌈log_{2} n!⌉.
2. Show with decision trees that binary search is optimal for searching a sorted array.
3. Define the classes P and NP, polynomial reducibility and NP-complete problems, with examples.
4. Show that the halting problem is undecidable.
5. Show that the decision version of the TSP is NP-complete, given that the Hamiltonian circuit problem is.
6. Explain backtracking with the state-space tree of the 4-queens problem.
7. Apply backtracking to the subset-sum instance A = {3, 5, 6, 7}, d = 15.
8. Explain branch-and-bound. How does it differ from backtracking?
9. Solve by branch-and-bound: W = 10, weights 4, 7, 5, 3 and values 40, 42, 25, 12.
10. Define accuracy ratio and performance ratio. Explain the greedy algorithms for the discrete and continuous knapsack problems.
11. Explain Sahni's approximation scheme for the knapsack problem with an example.
:::
