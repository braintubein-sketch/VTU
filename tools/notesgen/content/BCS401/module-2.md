---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 2
title: Exhaustive Search, Decrease-and-Conquer, Divide-and-Conquer
syllabus: BRUTE FORCE APPROACHES (contd.): Exhaustive Search (Travelling Salesman problem and Knapsack Problem). DECREASE-AND-CONQUER: Insertion Sort, Topological Sorting. DIVIDE AND CONQUER: Merge Sort, Quick Sort, Binary Tree Traversals, Multiplication of Large Integers and Strassen's Matrix Multiplication. (Text: Anany Levitin, 3rd edition: 3.4, 4.1, 4.2, 5.1 to 5.4)
---

# 2.1 Exhaustive Search

Many problems ask for an element with a special property in a domain that grows **exponentially** (or faster) with the instance size: permutations, combinations or subsets. **Exhaustive search** is simply the **brute-force approach to combinatorial problems**: generate each element of the problem's domain, select those that satisfy all the constraints, and find the desired one (for example the one that optimises the **objective function**).

## 2.1.1 Travelling salesman problem (TSP)

Find the **shortest tour** through a given set of n cities that visits each city **exactly once** before returning to the starting city. With cities as vertices and distances as edge weights, this is the problem of finding the **shortest Hamiltonian circuit** of the graph.

**Exhaustive search:** fix the starting city, generate all the **(n − 1)!** permutations of the other n − 1 cities, compute each tour's length and choose the shortest. Since every tour appears in both directions, only **½(n − 1)!** different tours need be considered, which is still far too many except for very small n.

:::fig Graph for the travelling salesman example
type: draw
size: 460 104
line 174 88 286 88 thin
text 230 91.7 "2" center size=6.8
line 172.9 83.6 287.1 20.4 thin
text 207.4 70.2 "5" center size=6.8
line 165 79 165 25 thin
text 158 49.7 "7" center size=6.8
line 295 79 295 25 thin
text 302 49.7 "8" center size=6.8
line 287.1 83.6 172.9 20.4 thin
text 252.6 70.2 "3" center size=6.8
line 286 16 174 16 thin
text 230 7.7 "1" center size=6.8
circle 165 88 9 fill=blue thin
text 165 85.5 "a" center bold size=7.2
circle 295 88 9 fill=blue thin
text 295 85.5 "b" center bold size=7.2
circle 295 16 9 fill=blue thin
text 295 13.5 "c" center bold size=7.2
circle 165 16 9 fill=blue thin
text 165 13.5 "d" center bold size=7.2
:::

:::note Example 1 (TSP by exhaustive search)
Solve the TSP for the graph above, starting at a.
| Tour | Length | |
|---|---|---|
| a → b → c → d → a | 2 + 8 + 1 + 7 = 18 | |
| a → b → d → c → a | 2 + 3 + 1 + 5 = 11 | **optimal** |
| a → c → b → d → a | 5 + 8 + 3 + 7 = 23 | |
| a → c → d → b → a | 5 + 1 + 3 + 2 = 11 | **optimal** |
| a → d → b → c → a | 7 + 3 + 8 + 5 = 23 | |
| a → d → c → b → a | 7 + 1 + 8 + 2 = 18 | |
There are 3! = 6 tours (3 pairs that differ only in direction). The shortest tour is **a → b → d → c → a** (or its reverse), of length **11**.
:::

## 2.1.2 Knapsack problem

Given n items of known weights w_{1}, …, w_{n} and values v_{1}, …, v_{n} and a knapsack of capacity W, find the **most valuable subset of the items that fits into the knapsack**.

**Exhaustive search:** generate all **2^{n}** subsets, compute each subset's total weight to identify the feasible ones (weight ≤ W), and choose the feasible subset with the largest value. The efficiency is **Ω(2^{n})**.

:::note Example 2 (knapsack by exhaustive search)
Capacity W = 10. Item 1: w = 7, v = 42; item 2: w = 3, v = 12; item 3: w = 4, v = 40; item 4: w = 5, v = 25.
| Subset | Weight | Value | Subset | Weight | Value |
|---|---|---|---|---|---|
| none | 0 | 0 | {2, 3} | 7 | 52 |
| {1} | 7 | 42 | {2, 4} | 8 | 37 |
| {2} | 3 | 12 | **{3, 4}** | **9** | **65** |
| {3} | 4 | 40 | {1, 2, 3} | 14 | not feasible |
| {4} | 5 | 25 | {1, 2, 4} | 15 | not feasible |
| {1, 2} | 10 | 54 | {1, 3, 4} | 16 | not feasible |
| {1, 3} | 11 | not feasible | {2, 3, 4} | 12 | not feasible |
| {1, 4} | 12 | not feasible | {1, 2, 3, 4} | 19 | not feasible |
The optimal solution is **{3, 4}** with weight 9 and value **65**.
:::

Both problems are examples of **NP-hard** problems: no polynomial-time algorithm is known for any of them. Backtracking and branch-and-bound (Module 5) can solve some, not all, larger instances. For a few problems, such as shortest paths and minimum spanning trees, much better algorithms than exhaustive search exist (Module 4).

# 2.2 Decrease-and-Conquer

**Decrease-and-conquer** exploits the relationship between a solution to a given instance of a problem and a solution to a **smaller instance of the same problem**. It can be used top-down (recursively) or bottom-up (iteratively, the **incremental approach**).

| Variation | Reduction in size | Examples |
|---|---|---|
| Decrease by a constant (usually 1) | n → n − 1 | Insertion sort, topological sorting; a^{n} = a^{n−1} · a |
| Decrease by a constant factor (usually 2) | n → n/2 | Binary search, fake-coin problem; a^{n} = (a^{n/2})² |
| Variable size decrease | Varies from step to step | Euclid's algorithm, searching in a binary search tree |

## 2.2.1 Insertion sort

Assume that the smaller problem of sorting A[0..n−2] has been solved. To sort A[0..n−1], find an appropriate position for A[n − 1] among the sorted elements and **insert** it there: scan the sorted part **from right to left** until the first element smaller than or equal to A[n − 1] is found, moving larger elements one place to the right. The idea is recursive, but the algorithm is best written iteratively (bottom-up).

```
ALGORITHM InsertionSort(A[0..n-1])
for i ← 1 to n - 1 do
    v ← A[i]
    j ← i - 1
    while j ≥ 0 and A[j] > v do
        A[j + 1] ← A[j]
        j ← j - 1
    A[j + 1] ← v
```

:::note Example 3 (insertion sort)
Sort 89, 45, 68, 90, 29, 34, 17. (The bar separates the sorted part from the rest.)
| i | Inserted | List after the insertion |
|---|---|---|
| start | – | 89 \| 45 68 90 29 34 17 |
| 1 | 45 | 45 89 \| 68 90 29 34 17 |
| 2 | 68 | 45 68 89 \| 90 29 34 17 |
| 3 | 90 | 45 68 89 90 \| 29 34 17 |
| 4 | 29 | 29 45 68 89 90 \| 34 17 |
| 5 | 34 | 29 34 45 68 89 90 \| 17 |
| 6 | 17 | 17 29 34 45 68 89 90 |
Key comparisons used: 1 + 2 + 1 + 4 + 5 + 6 = **19** (the worst case for n = 7 would be 21).
:::

**Analysis** (basic operation: the key comparison A[j] > v):

- **Worst case** (strictly decreasing array): v is compared with every element before it: C_{worst}(n) = Σ_{i=1..n−1} i = **n(n − 1)/2 ∈ Θ(n²)**.
- **Best case** (already sorted array): one comparison per element: C_{best}(n) = **n − 1 ∈ Θ(n)**. So insertion sort is excellent for **almost-sorted** files, and is used to finish off small subarrays in quicksort.
- **Average case** (random array): about half as many comparisons as the worst case: C_{avg}(n) ≈ **n²/4 ∈ Θ(n²)**.

It is **in-place** and **stable**, and it is the best of the three elementary sorting algorithms (selection, bubble, insertion). Its extension, shellsort, handles larger files.

## 2.2.2 Topological sorting

A **directed graph (digraph)** has edges with directions. A digraph with no directed cycles is called a **dag** (directed acyclic graph). In **topological sorting** we list the vertices in an order such that **for every edge, the vertex where the edge starts is listed before the vertex where it ends**.

A solution exists **if and only if the digraph is a dag**, and there may be several solutions. Uses: course prerequisites, scheduling of jobs in a project, order of compilation, instruction scheduling, formula evaluation in spreadsheets and linking.

:::fig Course prerequisite digraph: C1 and C2 before C3; C3 before C4 and C5; C4 before C5
type: draw
size: 460 84
arrow 138.6 65.2 201.4 44.8 thin
arrow 138.6 18.8 201.4 39.2 thin
arrow 218.6 44.8 281.4 65.2 thin
arrow 218.6 39.2 281.4 18.8 thin
arrow 290 59 290 25 thin
circle 130 68 9 fill=green thin
text 130 65.5 "C1" center bold size=7.2
circle 130 16 9 fill=green thin
text 130 13.5 "C2" center bold size=7.2
circle 210 42 9 fill=green thin
text 210 39.5 "C3" center bold size=7.2
circle 290 68 9 fill=green thin
text 290 65.5 "C4" center bold size=7.2
circle 290 16 9 fill=green thin
text 290 13.5 "C5" center bold size=7.2
:::

**Method 1: DFS-based algorithm.** Perform a depth-first search and note the order in which vertices become **dead ends**, that is, are **popped off** the traversal stack. **Reversing** this order gives a topological order, provided no back edge has been met (a back edge means a cycle, so no solution).

**Why it works:** when a vertex v is popped, no vertex u with an edge from u to v can be among the vertices popped before v; otherwise (u, v) would be a back edge. So u comes after v in the popping order, and before v in the reversed order.

:::note Example 4 (DFS method)
Topologically sort the course digraph above, starting the DFS at C1.
Vertices are pushed in the order C1, C3, C4, C5; then C5 is a dead end. Popping order: C5, C4, C3, C1; then DFS restarts at C2, which is popped last.
Popping order: C5, C4, C3, C1, C2. Reversed: **C2 → C1 → C3 → C4 → C5**.
:::

**Method 2: source-removal algorithm** (a direct decrease-by-one technique). Repeatedly find a **source** (a vertex with **no incoming edges**) and delete it together with all its outgoing edges. The order of deletion is a solution. If at some step no source exists, the graph has a cycle and the problem has no solution.

:::note Example 5 (source removal)
Apply source removal to the same digraph.
| Step | Sources available | Vertex deleted | Edges removed |
|---|---|---|---|
| 1 | C1, C2 | C1 | C1→C3 |
| 2 | C2 | C2 | C2→C3 |
| 3 | C3 | C3 | C3→C4, C3→C5 |
| 4 | C4 | C4 | C4→C5 |
| 5 | C5 | C5 | – |
Order: **C1 → C2 → C3 → C4 → C5**. It differs from Example 4: both are correct.
:::

:::note Example 6 (a larger digraph)
Edges: a→b, a→c, b→e, b→g, c→f, d→a, d→b, d→c, d→f, d→g, g→e, g→f. Find a topological order by both methods.
**DFS from a** (ties alphabetical): popping order e, f, g, b, c, a, d. Reversed: **d, a, c, b, g, f, e**.
**Source removal:** d; then a; then b and c are sources, delete b, c; then g; then e and f. Order: **d, a, b, c, g, e, f**.
Check any edge, for example g→f: g comes before f in both orders.
:::

Both methods take **Θ(\|V\| + \|E\|)** time with adjacency lists.

# 2.3 Divide-and-Conquer

Divide-and-conquer is probably the best-known general design technique:

1. **Divide** the problem into several subproblems of the same type, ideally of about equal size.
2. **Conquer:** solve the subproblems (usually recursively).
3. **Combine** their solutions, if necessary, to get a solution to the original problem.

**General divide-and-conquer recurrence:** if an instance of size n is divided into subproblems of size n/b, with **a** of them needing to be solved (a ≥ 1, b > 1), then

**T(n) = aT(n/b) + f(n)**

where f(n) is the time spent on dividing the problem and combining the solutions.

**Master theorem:** if f(n) ∈ Θ(n^{d}) with d ≥ 0, then

| Condition | Order of growth of T(n) |
|---|---|
| a < b^{d} | Θ(n^{d}) |
| a = b^{d} | Θ(n^{d} log n) |
| a > b^{d} | Θ(n^{p}) with p = log_{b} a |

:::note Example 7 (using the master theorem)
**(a)** T(n) = 2T(n/2) + n: a = 2, b = 2, d = 1; a = b^{d}: **Θ(n log n)** (merge sort).
**(b)** T(n) = 2T(n/2) + 1: d = 0; 2 > 1: **Θ(n)** (sum of n numbers by halving, tree traversal).
**(c)** T(n) = T(n/2) + 1: a = 1, d = 0; 1 = 1: **Θ(log n)** (binary search).
**(d)** T(n) = 4T(n/2) + n: 4 > 2: p = log_{2} 4 = 2: **Θ(n²)**.
**(e)** T(n) = 4T(n/2) + n²: 4 = 4: **Θ(n² log n)**. **(f)** T(n) = 4T(n/2) + n³: 4 < 8: **Θ(n³)**.
:::

# 2.4 Merge Sort

Divide the array A[0..n−1] into two **halves**, sort each half recursively, and **merge** the two sorted halves into a single sorted array.

```
ALGORITHM Mergesort(A[0..n-1])
if n > 1
    copy A[0..⌊n/2⌋-1] to B[0..⌊n/2⌋-1]
    copy A[⌊n/2⌋..n-1] to C[0..⌈n/2⌉-1]
    Mergesort(B)
    Mergesort(C)
    Merge(B, C, A)

ALGORITHM Merge(B[0..p-1], C[0..q-1], A[0..p+q-1])
i ← 0; j ← 0; k ← 0
while i < p and j < q do
    if B[i] ≤ C[j]
        A[k] ← B[i]; i ← i + 1
    else
        A[k] ← C[j]; j ← j + 1
    k ← k + 1
if i = p
    copy C[j..q-1] to A[k..p+q-1]
else
    copy B[i..p-1] to A[k..p+q-1]
```

**Merging:** two pointers point to the first elements of the arrays being merged. The smaller of the two elements is added to the new array and its pointer is advanced. When one array is exhausted, the rest of the other is copied.

:::fig Merge sort: splitting down to single elements, then merging back
type: draw
size: 460 150
poly 180 136 195 136 195 148 180 148 fill=blue thin
text 187.5 139.5 "8" center size=7
poly 195 136 210 136 210 148 195 148 fill=blue thin
text 202.5 139.5 "3" center size=7
poly 210 136 225 136 225 148 210 148 fill=blue thin
text 217.5 139.5 "2" center size=7
poly 225 136 240 136 240 148 225 148 fill=blue thin
text 232.5 139.5 "9" center size=7
poly 240 136 255 136 255 148 240 148 fill=blue thin
text 247.5 139.5 "7" center size=7
poly 255 136 270 136 270 148 255 148 fill=blue thin
text 262.5 139.5 "1" center size=7
poly 270 136 285 136 285 148 270 148 fill=blue thin
text 277.5 139.5 "5" center size=7
poly 285 136 300 136 300 148 285 148 fill=blue thin
text 292.5 139.5 "4" center size=7
poly 120 114 135 114 135 126 120 126 fill=blue thin
text 127.5 117.5 "8" center size=7
poly 135 114 150 114 150 126 135 126 fill=blue thin
text 142.5 117.5 "3" center size=7
poly 150 114 165 114 165 126 150 126 fill=blue thin
text 157.5 117.5 "2" center size=7
poly 165 114 180 114 180 126 165 126 fill=blue thin
text 172.5 117.5 "9" center size=7
poly 300 114 315 114 315 126 300 126 fill=blue thin
text 307.5 117.5 "7" center size=7
poly 315 114 330 114 330 126 315 126 fill=blue thin
text 322.5 117.5 "1" center size=7
poly 330 114 345 114 345 126 330 126 fill=blue thin
text 337.5 117.5 "5" center size=7
poly 345 114 360 114 360 126 345 126 fill=blue thin
text 352.5 117.5 "4" center size=7
poly 90 92 105 92 105 104 90 104 fill=blue thin
text 97.5 95.5 "8" center size=7
poly 105 92 120 92 120 104 105 104 fill=blue thin
text 112.5 95.5 "3" center size=7
poly 180 92 195 92 195 104 180 104 fill=blue thin
text 187.5 95.5 "2" center size=7
poly 195 92 210 92 210 104 195 104 fill=blue thin
text 202.5 95.5 "9" center size=7
poly 270 92 285 92 285 104 270 104 fill=blue thin
text 277.5 95.5 "7" center size=7
poly 285 92 300 92 300 104 285 104 fill=blue thin
text 292.5 95.5 "1" center size=7
poly 360 92 375 92 375 104 360 104 fill=blue thin
text 367.5 95.5 "5" center size=7
poly 375 92 390 92 390 104 375 104 fill=blue thin
text 382.5 95.5 "4" center size=7
poly 75 70 90 70 90 82 75 82 fill=grey thin
text 82.5 73.5 "8" center size=7
poly 120 70 135 70 135 82 120 82 fill=grey thin
text 127.5 73.5 "3" center size=7
poly 165 70 180 70 180 82 165 82 fill=grey thin
text 172.5 73.5 "2" center size=7
poly 210 70 225 70 225 82 210 82 fill=grey thin
text 217.5 73.5 "9" center size=7
poly 255 70 270 70 270 82 255 82 fill=grey thin
text 262.5 73.5 "7" center size=7
poly 300 70 315 70 315 82 300 82 fill=grey thin
text 307.5 73.5 "1" center size=7
poly 345 70 360 70 360 82 345 82 fill=grey thin
text 352.5 73.5 "5" center size=7
poly 390 70 405 70 405 82 390 82 fill=grey thin
text 397.5 73.5 "4" center size=7
poly 90 48 105 48 105 60 90 60 fill=green thin
text 97.5 51.5 "3" center size=7
poly 105 48 120 48 120 60 105 60 fill=green thin
text 112.5 51.5 "8" center size=7
poly 180 48 195 48 195 60 180 60 fill=green thin
text 187.5 51.5 "2" center size=7
poly 195 48 210 48 210 60 195 60 fill=green thin
text 202.5 51.5 "9" center size=7
poly 270 48 285 48 285 60 270 60 fill=green thin
text 277.5 51.5 "1" center size=7
poly 285 48 300 48 300 60 285 60 fill=green thin
text 292.5 51.5 "7" center size=7
poly 360 48 375 48 375 60 360 60 fill=green thin
text 367.5 51.5 "4" center size=7
poly 375 48 390 48 390 60 375 60 fill=green thin
text 382.5 51.5 "5" center size=7
poly 120 26 135 26 135 38 120 38 fill=green thin
text 127.5 29.5 "2" center size=7
poly 135 26 150 26 150 38 135 38 fill=green thin
text 142.5 29.5 "3" center size=7
poly 150 26 165 26 165 38 150 38 fill=green thin
text 157.5 29.5 "8" center size=7
poly 165 26 180 26 180 38 165 38 fill=green thin
text 172.5 29.5 "9" center size=7
poly 300 26 315 26 315 38 300 38 fill=green thin
text 307.5 29.5 "1" center size=7
poly 315 26 330 26 330 38 315 38 fill=green thin
text 322.5 29.5 "4" center size=7
poly 330 26 345 26 345 38 330 38 fill=green thin
text 337.5 29.5 "5" center size=7
poly 345 26 360 26 360 38 345 38 fill=green thin
text 352.5 29.5 "7" center size=7
poly 180 4 195 4 195 16 180 16 fill=cream thin
text 187.5 7.5 "1" center size=7
poly 195 4 210 4 210 16 195 16 fill=cream thin
text 202.5 7.5 "2" center size=7
poly 210 4 225 4 225 16 210 16 fill=cream thin
text 217.5 7.5 "3" center size=7
poly 225 4 240 4 240 16 225 16 fill=cream thin
text 232.5 7.5 "4" center size=7
poly 240 4 255 4 255 16 240 16 fill=cream thin
text 247.5 7.5 "5" center size=7
poly 255 4 270 4 270 16 255 16 fill=cream thin
text 262.5 7.5 "7" center size=7
poly 270 4 285 4 285 16 270 16 fill=cream thin
text 277.5 7.5 "8" center size=7
poly 285 4 300 4 300 16 285 16 fill=cream thin
text 292.5 7.5 "9" center size=7
arrow 240 136 150 126
arrow 240 136 330 126
arrow 150 114 105 104
arrow 150 114 195 104
arrow 330 114 285 104
arrow 330 114 375 104
arrow 105 92 82.5 82
arrow 105 92 127.5 82
arrow 195 92 172.5 82
arrow 195 92 217.5 82
arrow 285 92 262.5 82
arrow 285 92 307.5 82
arrow 375 92 352.5 82
arrow 375 92 397.5 82
arrow 82.5 70 105 60
arrow 127.5 70 105 60
arrow 172.5 70 195 60
arrow 217.5 70 195 60
arrow 262.5 70 285 60
arrow 307.5 70 285 60
arrow 352.5 70 375 60
arrow 397.5 70 375 60
arrow 105 48 150 38
arrow 195 48 150 38
arrow 285 48 330 38
arrow 375 48 330 38
arrow 150 26 240 16
arrow 330 26 240 16
text 38 114 "split" center italic size=7
text 38 34 "merge" center italic size=7
:::

:::note Example 8 (merge sort)
Sort 8, 3, 2, 9, 7, 1, 5, 4 (see the figure).
Pairs: (3, 8), (2, 9), (1, 7), (4, 5). Fours: (2, 3, 8, 9) and (1, 4, 5, 7). Final merge: 1 < 2; 2 < 4; 3 < 4; 4 < 8; 5 < 8; 7 < 8; then copy 8, 9: **1, 2, 3, 4, 5, 7, 8, 9**.
Key comparisons: 4 (pairs) + 3 + 3 (fours) + 6 (final merge) = **16**; the worst case for n = 8 is 8 × 3 − 8 + 1 = 17.
:::

**Analysis:** for n a power of 2, C(n) = 2C(n/2) + C_{merge}(n) for n > 1, C(1) = 0. In the worst case neither half is exhausted before the other has only one element left, so C_{merge}(n) = n − 1:

C_{worst}(n) = 2C_{worst}(n/2) + n − 1, giving **C_{worst}(n) = n log_{2} n − n + 1 ∈ Θ(n log n)**

By the master theorem (a = 2, b = 2, d = 1) the order is Θ(n log n) in **all** cases. The number of comparisons is very close to the theoretical minimum for comparison-based sorting.

**Advantage:** guaranteed Θ(n log n), and it is **stable**. **Disadvantage:** it needs a **linear amount of extra storage** (in-place merging is possible but complicated). It can also be implemented bottom-up, and by dividing into more than two parts (multiway merge sort) for sorting files on disk.

# 2.5 Quick Sort

Quicksort (C. A. R. Hoare) divides the input according to the elements' **values** rather than their positions. A **partition** rearranges the array so that all elements to the left of some position **s** are ≤ A[s] and all elements to its right are ≥ A[s]. Then A[s] is in its **final position**, and the two subarrays are sorted independently. All the work is in the division stage; there is nothing to combine.

```
ALGORITHM Quicksort(A[l..r])
if l < r
    s ← HoarePartition(A[l..r])
    Quicksort(A[l..s-1])
    Quicksort(A[s+1..r])

ALGORITHM HoarePartition(A[l..r])
// The first element is the pivot
p ← A[l]
i ← l; j ← r + 1
repeat
    repeat i ← i + 1 until A[i] ≥ p
    repeat j ← j - 1 until A[j] ≤ p
    swap(A[i], A[j])
until i ≥ j
swap(A[i], A[j])     // undo the last swap when i ≥ j
swap(A[l], A[j])     // put the pivot in its place
return j
```

The **left-to-right scan** (i) skips elements smaller than the pivot and stops at one ≥ p; the **right-to-left scan** (j) skips elements larger than the pivot and stops at one ≤ p. If the indices have not crossed (i < j), exchange A[i] and A[j] and continue. If they have crossed (i > j) or met (i = j), exchange the pivot with A[j]; the split position is s = j.

:::note Example 9 (quicksort with the first element as pivot)
Sort 5, 3, 1, 9, 8, 2, 4, 7.
| Step | Array | Remarks |
|---|---|---|
| Pivot 5 | 5 3 1 9 8 2 4 7 | i stops at 9, j stops at 4: exchange |
| | 5 3 1 4 8 2 9 7 | i stops at 8, j stops at 2: exchange |
| | 5 3 1 4 2 8 9 7 | i at 8, j at 2: crossed; exchange pivot and 2 |
| s = 4 | 2 3 1 4 **5** 8 9 7 | 5 is in its final place |
| Left: pivot 2 | 2 3 1 4 | exchange 3 and 1: 2 1 3 4; crossed; exchange 2 and 1 |
| s = 1 | 1 **2** 3 4 | then the subarray 3, 4: pivot 3, already in place |
| Right: pivot 8 | 8 9 7 | exchange 9 and 7: 8 7 9; crossed; exchange 8 and 7 |
| s = 6 | 7 **8** 9 | single elements remain |
Sorted array: **1, 2, 3, 4, 5, 7, 8, 9**.
:::

:::fig Recursion tree of quicksort calls (l..r and split position s)
type: draw
size: 460 96
line 230 72 130 58 thin
line 230 72 330 58 thin
line 130 38 70 24 thin
line 130 38 180 24 thin
line 330 38 290 24 thin
line 330 38 390 24 thin
poly 199 72 261 72 261 92 199 92 fill=cream thin
text 230 83.8 "l=0, r=7" center bold size=6.6
text 230 75.6 "s=4" center size=6.6
poly 99 38 161 38 161 58 99 58 fill=cream thin
text 130 49.8 "l=0, r=3" center bold size=6.6
text 130 41.6 "s=1" center size=6.6
poly 299 38 361 38 361 58 299 58 fill=cream thin
text 330 49.8 "l=5, r=7" center bold size=6.6
text 330 41.6 "s=6" center size=6.6
poly 39 4 101 4 101 24 39 24 fill=grey thin
text 70 15.8 "l=0, r=0" center bold size=6.6
text 70 7.6 "single element" center size=6.6
poly 149 4 211 4 211 24 149 24 fill=cream thin
text 180 15.8 "l=2, r=3" center bold size=6.6
text 180 7.6 "s=2" center size=6.6
poly 259 4 321 4 321 24 259 24 fill=grey thin
text 290 15.8 "l=5, r=5" center bold size=6.6
text 290 7.6 "single element" center size=6.6
poly 359 4 421 4 421 24 359 24 fill=grey thin
text 390 15.8 "l=7, r=7" center bold size=6.6
text 390 7.6 "single element" center size=6.6
:::

:::note Example 10 (first partition of another array)
Partition 40, 20, 70, 14, 60, 61, 97, 30 with pivot 40.
i stops at 70 (index 2) and j stops at 30 (index 7): exchange: 40, 20, 30, 14, 60, 61, 97, 70. Then i stops at 60 (index 4) and j stops at 14 (index 3): crossed. Exchange the pivot with A[3]: **14, 20, 30, 40, 60, 61, 97, 70**, split position s = **3**. Continuing on both sides gives 14, 20, 30, 40, 60, 61, 70, 97.
:::

**Analysis** (key comparisons; a partition makes n + 1 comparisons if the scans cross and n if they meet):

- **Best case:** every split is in the **middle**: C_{best}(n) = 2C_{best}(n/2) + n, so C_{best}(n) = **n log_{2} n ∈ Θ(n log n)**.
- **Worst case:** every split is **skewed to the extreme** (one subarray empty), which happens for an **already sorted** array with the first element as pivot: C_{worst}(n) = (n + 1) + n + … + 3 = (n + 1)(n + 2)/2 − 3 ∈ **Θ(n²)**.
- **Average case** (random array; each split position equally likely): C_{avg}(n) ≈ 2n ln n ≈ **1.39 n log_{2} n ∈ Θ(n log n)**. So on average it makes only about 39% more comparisons than in the best case, and its innermost loop is so efficient that it usually runs faster than merge sort and heapsort.

**Improvements:** better pivot selection (**random element**, or **median-of-three**: the median of the leftmost, rightmost and middle elements); switching to insertion sort on small subarrays (5 to 15 elements); and three-way partitioning. Together these cut the running time by 20 to 30%.

**Weaknesses:** it is not stable, needs a stack for the subarrays, and has a Θ(n²) worst case.

| Point | Merge sort | Quicksort |
|---|---|---|
| Division | By position (middle) | By value (pivot) |
| Main work | Combining (merge) | Dividing (partition) |
| Worst case | Θ(n log n) | Θ(n²) |
| Average case | Θ(n log n) | Θ(n log n), faster in practice |
| Extra space | Θ(n) | Stack only: Θ(log n) if the smaller part is sorted first |
| Stable? | Yes | No |

# 2.6 Binary Tree Traversals

A **binary tree** T is a finite set of nodes that is either **empty** or consists of a **root** and two disjoint binary trees T_{L} and T_{R}, the left and right subtrees. The definition itself divides a tree into two smaller trees of the same type, so many problems on binary trees are solved by divide-and-conquer.

**Height** (length of the longest path from the root to a leaf; the height of an empty tree is taken as −1):

```
ALGORITHM Height(T)
if T = ∅ return -1
else return max{Height(T_left), Height(T_right)} + 1
```

**Analysis:** let n(T) be the number of nodes. The number of additions satisfies A(n(T)) = A(n(T_{L})) + A(n(T_{R})) + 1, A(0) = 0. The most frequent operation is checking whether a tree is empty. Replace each empty subtree by a special **external node**; a tree with n **internal** nodes always has **x = n + 1** external nodes. (Proof: every node except the root is a child of an internal node, so 2n + 1 = n + x.) So the checks number C(n) = n + x = **2n + 1** and the additions A(n) = **n**: Θ(n).

**The three classic traversals** differ only in when the root is visited:

- **Preorder:** root, left subtree, right subtree.
- **Inorder:** left subtree, root, right subtree. (For a binary search tree this gives the keys in sorted order.)
- **Postorder:** left subtree, right subtree, root.

:::fig Binary tree used for the traversals
type: draw
size: 460 102
line 250.9 84.1 215.1 66.9 thin
line 198.9 59.1 163.1 41.9 thin
line 161.5 31.8 174.5 19.2 thin
line 213.5 56.8 226.5 44.2 thin
line 267.1 84.1 302.9 66.9 thin
line 304.5 56.8 291.5 44.2 thin
circle 155 38 9 fill=blue thin
text 155 35.5 "d" center bold size=7.2
circle 181 13 9 fill=blue thin
text 181 10.5 "g" center bold size=7.2
circle 207 63 9 fill=blue thin
text 207 60.5 "b" center bold size=7.2
circle 233 38 9 fill=blue thin
text 233 35.5 "e" center bold size=7.2
circle 259 88 9 fill=blue thin
text 259 85.5 "a" center bold size=7.2
circle 285 38 9 fill=blue thin
text 285 35.5 "f" center bold size=7.2
circle 311 63 9 fill=blue thin
text 311 60.5 "c" center bold size=7.2
:::

:::note Example 11 (traversals)
For the tree above (g is the right child of d; c has only a left child f):
Preorder: **a, b, d, g, e, c, f**. Inorder: **d, g, b, e, a, f, c**. Postorder: **g, d, e, b, f, c, a**. Height = **3**.
:::

:::note Example 12 (reconstructing a tree)
Construct the binary tree whose preorder is A B D E C F G and inorder is D B E A F C G, and find its postorder.
A is the root (first in preorder). In the inorder, D B E is the left subtree and F C G the right one. For the left part, the preorder B D E gives root B with children D and E; for the right part, C F G gives root C with children F and G.
Postorder: **D, E, B, F, G, C, A**.
:::

:::fig Tree reconstructed from its preorder and inorder sequences
type: draw
size: 460 76
line 222.8 58.3 185.2 41.7 thin
line 170.3 32 156.7 20 thin
line 183.7 32 197.3 20 thin
line 239.2 58.3 276.8 41.7 thin
line 278.3 32 264.7 20 thin
line 291.7 32 305.3 20 thin
circle 150 14 9 fill=green thin
text 150 11.5 "D" center bold size=7.2
circle 177 38 9 fill=green thin
text 177 35.5 "B" center bold size=7.2
circle 204 14 9 fill=green thin
text 204 11.5 "E" center bold size=7.2
circle 231 62 9 fill=green thin
text 231 59.5 "A" center bold size=7.2
circle 258 14 9 fill=green thin
text 258 11.5 "F" center bold size=7.2
circle 285 38 9 fill=green thin
text 285 35.5 "C" center bold size=7.2
circle 312 14 9 fill=green thin
text 312 11.5 "G" center bold size=7.2
:::

# 2.7 Multiplication of Large Integers

Modern **cryptology** needs arithmetic on integers over 100 decimal digits long, which do not fit in one computer word. The pen-and-pencil method for two n-digit integers needs **n²** digit multiplications. Divide-and-conquer needs fewer (A. Karatsuba, 1960).

**Two-digit numbers:** for a = a_{1}a_{0} and b = b_{1}b_{0}, c = a × b = c_{2}10² + c_{1}10 + c_{0}, where

- c_{2} = a_{1} × b_{1} (product of the first digits)
- c_{0} = a_{0} × b_{0} (product of the second digits)
- c_{1} = (a_{1} + a_{0}) × (b_{1} + b_{0}) − (c_{2} + c_{0})

Only **three** multiplications are needed instead of four. For **n-digit numbers** (n even), divide each number in the middle: a = a_{1}10^{n/2} + a_{0}, b = b_{1}10^{n/2} + b_{0}. Then **c = c_{2}10^{n} + c_{1}10^{n/2} + c_{0}** with the same formulas, applied recursively.

:::note Example 13 (two-digit numbers: 23 × 14)
c_{2} = 2 × 1 = 2; c_{0} = 3 × 4 = 12; c_{1} = (2 + 3)(1 + 4) − (2 + 12) = 25 − 14 = 11.
23 × 14 = 2 × 100 + 11 × 10 + 12 = **322**.
:::

:::note Example 14 (four-digit numbers: 2101 × 1130)
a_{1} = 21, a_{0} = 01, b_{1} = 11, b_{0} = 30.
c_{2} = 21 × 11 = **231**; c_{0} = 01 × 30 = **30**; (a_{1} + a_{0})(b_{1} + b_{0}) = 22 × 41 = 902; c_{1} = 902 − (231 + 30) = **641**.
The two-digit products are found in the same way: 21 × 11: c_{2} = 2, c_{0} = 1, c_{1} = 3 × 2 − 3 = 3, giving 231; 22 × 41: c_{2} = 8, c_{0} = 2, c_{1} = 4 × 5 − 10 = 10, giving 800 + 100 + 2 = 902.
c = 231 × 10⁴ + 641 × 10² + 30 = 2 310 000 + 64 100 + 30 = **2 374 130**.
:::

**Analysis:** multiplying n-digit numbers requires three multiplications of n/2-digit numbers: **M(n) = 3M(n/2) for n > 1, M(1) = 1**. For n = 2^{k}, M(2^{k}) = 3M(2^{k−1}) = 3²M(2^{k−2}) = … = 3^{k}. Since k = log_{2} n,

M(n) = 3^{log₂ n} = **n^{log₂ 3} ≈ n^{1.585}**

much less than n². For n = 1024 digits: 3^{10} = 59 049 digit multiplications instead of 1 048 576. In practice the method overtakes the ordinary one only for numbers of several hundred digits, because of the extra additions.

# 2.8 Strassen's Matrix Multiplication

V. Strassen (1969) showed that the product of two **2 × 2** matrices can be found with **seven** multiplications instead of the eight required by the definition:

- m_{1} = (a_{00} + a_{11})(b_{00} + b_{11})
- m_{2} = (a_{10} + a_{11}) b_{00}
- m_{3} = a_{00}(b_{01} − b_{11})
- m_{4} = a_{11}(b_{10} − b_{00})
- m_{5} = (a_{00} + a_{01}) b_{11}
- m_{6} = (a_{10} − a_{00})(b_{00} + b_{01})
- m_{7} = (a_{01} − a_{11})(b_{10} + b_{11})

| Element of C = AB | Formula |
|---|---|
| c_{00} | m_{1} + m_{4} − m_{5} + m_{7} |
| c_{01} | m_{3} + m_{5} |
| c_{10} | m_{2} + m_{4} |
| c_{11} | m_{1} + m_{3} − m_{2} + m_{6} |

For **n × n** matrices (n a power of 2; pad with rows and columns of zeros if not), divide A, B and C into four n/2 × n/2 **submatrices** and treat them as numbers in the formulas; the seven products are computed recursively. It uses 7 multiplications and 18 additions/subtractions, against 8 multiplications and 4 additions for the brute-force method.

:::note Example 15 (Strassen's method)
Multiply A = [1 2; 3 4] and B = [5 6; 7 8] (rows separated by semicolons).
m_{1} = (1 + 4)(5 + 8) = 65; m_{2} = (3 + 4)5 = 35; m_{3} = 1(6 − 8) = −2; m_{4} = 4(7 − 5) = 8; m_{5} = (1 + 2)8 = 24; m_{6} = (3 − 1)(5 + 6) = 22; m_{7} = (2 − 4)(7 + 8) = −30.
c_{00} = 65 + 8 − 24 − 30 = **19**; c_{01} = −2 + 24 = **22**; c_{10} = 35 + 8 = **43**; c_{11} = 65 − 2 − 35 + 22 = **50**.
C = [19 22; 43 50]. Check directly: 1 × 5 + 2 × 7 = 19 and 3 × 6 + 4 × 8 = 50.
:::

:::note Example 16 (another pair)
Multiply A = [2 3; 4 1] and B = [5 2; 1 6].
m_{1} = 3 × 11 = 33; m_{2} = 5 × 5 = 25; m_{3} = 2(−4) = −8; m_{4} = 1(−4) = −4; m_{5} = 5 × 6 = 30; m_{6} = 2 × 7 = 14; m_{7} = 2 × 7 = 14.
C = [33 − 4 − 30 + 14, −8 + 30; 25 − 4, 33 − 8 − 25 + 14] = **[13 22; 21 14]**.
:::

**Analysis:** **M(n) = 7M(n/2) for n > 1, M(1) = 1**, so M(n) = 7^{k} = 7^{log₂ n} = **n^{log₂ 7} ≈ n^{2.807}**, smaller than n³. Counting additions, A(n) = 7A(n/2) + 18(n/2)², which by the master theorem (7 > 2²) is also Θ(n^{2.807}). For n = 1024, 7^{10} ≈ 2.8 × 10^{8} multiplications are needed instead of 1.07 × 10^{9}: about 3.8 times fewer.

# Quick Revision

:::panel
- Exhaustive search: TSP ½(n − 1)! tours; knapsack 2^{n} subsets.
- Decrease-and-conquer: by a constant, by a constant factor, variable size.
- Insertion sort: worst n(n − 1)/2, best n − 1, average n²/4; stable, in-place.
- Topological sorting (dag only): reverse of the DFS popping order, or repeatedly remove a source.
- Master theorem for T(n) = aT(n/b) + Θ(n^{d}): compare a with b^{d}.
- Merge sort: n log_{2} n − n + 1 comparisons in the worst case; extra array needed.
- Quicksort: best n log_{2} n; average 1.39 n log_{2} n; worst Θ(n²) on sorted input; use median-of-three or a random pivot.
- Traversals: preorder (root first), inorder (root in the middle), postorder (root last). External nodes x = n + 1.
- Large integers: 3 multiplications of half size, n^{1.585}. Strassen: 7 multiplications, n^{2.807}.
:::

# 2.9 Important Exam Questions

:::panel
1. What is exhaustive search? Solve the TSP and the knapsack instances given above by exhaustive search.
2. Explain decrease-and-conquer and its three variations with examples.
3. Write the insertion sort algorithm, trace it for 89, 45, 68, 90, 29, 34, 17 and derive its best-, worst- and average-case efficiencies.
4. What is topological sorting? Explain the DFS-based and source-removal methods with an example.
5. State the master theorem and use it to solve T(n) = 2T(n/2) + n and T(n) = 4T(n/2) + n².
6. Write the merge sort algorithm. Trace it for 8, 3, 2, 9, 7, 1, 5, 4 and derive its efficiency.
7. Write the quicksort algorithm with Hoare's partition. Trace it for 5, 3, 1, 9, 8, 2, 4, 7.
8. Derive the best- and worst-case efficiencies of quicksort. How can its performance be improved?
9. Explain the preorder, inorder and postorder traversals. Construct the binary tree for the preorder and inorder of Example 12.
10. Explain the divide-and-conquer method for multiplying large integers and compute 2101 × 1130.
11. Explain Strassen's matrix multiplication, apply it to [1 2; 3 4] and [5 6; 7 8] and derive its efficiency.
:::
