---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 1
title: Introduction, Analysis of Algorithm Efficiency and Brute Force
syllabus: INTRODUCTION: What is an Algorithm?, Fundamentals of Algorithmic Problem Solving. FUNDAMENTALS OF THE ANALYSIS OF ALGORITHM EFFICIENCY: Analysis Framework, Asymptotic Notations and Basic Efficiency Classes, Mathematical Analysis of Non-recursive Algorithms, Mathematical Analysis of Recursive Algorithms. BRUTE FORCE APPROACHES: Selection Sort and Bubble Sort, Sequential Search and Brute Force String Matching. (Text: Anany Levitin, 3rd edition: 1.1, 1.2, 2.1 to 2.4, 3.1, 3.2)
---

# 1.1 What is an Algorithm?

An **algorithm** is a **sequence of unambiguous instructions for solving a problem**, that is, for obtaining a required output for any legitimate input in a **finite amount of time**.

:::fig The notion of an algorithm
type: flow
Problem | what has to be solved | cream
Algorithm | unambiguous, finite sequence of steps | blue
Computer | executes the algorithm on an input | green
Output | the required result, in finite time | lav
:::

**Properties (characteristics) of an algorithm:**

- **Input:** zero or more quantities are supplied; the **range of legal inputs** must be specified carefully.
- **Output:** at least one quantity is produced.
- **Definiteness:** each instruction is clear and unambiguous.
- **Finiteness:** it terminates after a finite number of steps for every legal input.
- **Effectiveness:** each instruction is basic enough to be carried out exactly.

Other points: the same algorithm can be represented in several ways; several algorithms may exist for the same problem; and they may be based on different ideas and run at **dramatically different speeds**.

## 1.1.1 Three algorithms for the greatest common divisor

**(a) Euclid's algorithm** uses gcd(m, n) = gcd(n, m mod n), repeated until the second number is 0.

```
ALGORITHM Euclid(m, n)
// Input: two non-negative integers, not both zero
// Output: greatest common divisor of m and n
while n ≠ 0 do
    r ← m mod n
    m ← n
    n ← r
return m
```

It stops because the new n (a remainder) is always smaller than the old n and never negative, so it must reach 0.

**(b) Consecutive integer checking:** let t = min(m, n). If t divides both m and n, return t; otherwise decrease t by 1 and repeat. It fails if one input is 0, which shows why the range of inputs must be stated.

**(c) Middle-school procedure:** find the prime factors of m and n, pick the common ones and multiply them. As stated, it is **not a proper algorithm**, because "find the prime factors" is not an unambiguous step unless a method (such as the **sieve of Eratosthenes**) is given.

:::note Example 1 (three methods for gcd(60, 24))
**Euclid:** gcd(60, 24) = gcd(24, 12) = gcd(12, 0) = **12** (2 divisions).
**Consecutive integer checking:** t = 24, 23, 22, …, 12: the first t that divides both is **12** (13 values tried).
**Middle school:** 60 = 2 × 2 × 3 × 5 and 24 = 2 × 2 × 2 × 3; common factors 2 × 2 × 3 = **12**.
For gcd(31415, 14142) Euclid needs only **10 divisions** (the answer is 1), while consecutive checking tries 14 142 values.
:::

# 1.2 Fundamentals of Algorithmic Problem Solving

Algorithms are **procedural solutions** to problems. Designing and analysing one follows this sequence of steps:

:::fig Algorithm design and analysis process
type: steps
cols: 4
Understand the problem | inputs, outputs, special cases | cream
Decide on | computational means; exact or approximate; design technique | blue
Design an algorithm | with suitable data structures | green
Prove correctness | if wrong, go back and redesign | pink
Analyse the algorithm | time, space, simplicity, generality | lav
Code the algorithm | efficient, tested program | grey
:::

1. **Understanding the problem:** read the description, do small examples by hand and note special cases. An input to an algorithm specifies an **instance** of the problem. A correct algorithm works for **all** legitimate instances, not just most of them.
2. **Ascertaining the capabilities of the computational device:** on a **random-access machine (RAM)**, instructions run one after another: **sequential algorithms**. Machines that perform operations concurrently use **parallel algorithms**.
3. **Choosing between exact and approximate problem solving:** an **approximation algorithm** is used when exact solution is impossible (square roots, non-linear equations, definite integrals) or too slow (some very hard problems).
4. **Algorithm design techniques:** general approaches applicable to many problems: brute force, decrease-and-conquer, divide-and-conquer, transform-and-conquer, space-time trade-offs, dynamic programming, greedy, backtracking, branch-and-bound.
5. **Designing the algorithm and data structures:** the choice of data structure strongly affects efficiency ("Algorithms + Data Structures = Programs").
6. **Methods of specifying an algorithm:** natural language (often ambiguous), **pseudocode** (the usual choice), or **flowcharts** (only for very simple algorithms).
7. **Proving correctness:** show that the required result is produced for every legitimate input in finite time, usually by **mathematical induction**. One counter-example is enough to prove an algorithm incorrect. For an approximation algorithm, we show that its error does not exceed a limit.
8. **Analysing the algorithm:** **time efficiency**, **space efficiency**, **simplicity** and **generality**.
9. **Coding the algorithm:** implement it correctly and efficiently (move invariant work out of loops, reuse common subexpressions) and test it.

"A good algorithm is the result of repeated effort and rework." We may also ask whether the algorithm is **optimal** (does any algorithm need fewer operations?) and whether the problem can be solved by an algorithm at all.

# 1.3 Analysis Framework

**Analysis of algorithms** investigates an algorithm's efficiency with respect to two resources:

- **Time efficiency (time complexity):** how fast the algorithm runs.
- **Space efficiency (space complexity):** the memory units required **in addition to** the space needed for its input and output.

## 1.3.1 Measuring an input's size

Almost all algorithms run longer on larger inputs, so efficiency is studied as a function of a parameter **n** giving the **input size**: the number of elements for sorting and searching; the matrix order (or total number of elements) for matrix problems; the number of vertices and edges for graphs; and, for problems on one number n such as primality testing, the **number of bits** b = ⌊log_{2} n⌋ + 1.

## 1.3.2 Units for measuring running time

Seconds depend on the computer, the compiler and the program, so instead we count the **basic operation**: the **most important operation, contributing the most to the total running time**, usually the most time-consuming operation in the **innermost loop**. If c_{op} is the time of one basic operation and C(n) the number of times it is executed, then

T(n) ≈ c_{op} C(n)

| Problem | Input size measure | Basic operation |
|---|---|---|
| Searching for a key in a list | Number of items n | Key comparison |
| Multiplication of two matrices | Matrix order n (or total elements) | Multiplication of two numbers |
| Checking whether n is prime | Number of bits of n | Division |
| Graph problem | Number of vertices and/or edges | Visiting a vertex or traversing an edge |

:::note Example 2 (effect of doubling the input)
If C(n) = ½n(n − 1), how much longer will the algorithm run when the input size is doubled?
C(n) = ½n² − ½n ≈ ½n², so T(2n)/T(n) ≈ c_{op} ½(2n)²/(c_{op} ½n²) = **4**. It runs about **four times** longer. The value of c_{op} cancels, and so does the constant ½: this is why the framework ignores multiplicative constants and concentrates on the **order of growth**.
:::

## 1.3.3 Orders of growth

| n | log_{2} n | n | n log_{2} n | n² | n³ | 2^{n} | n! |
|---|---|---|---|---|---|---|---|
| 10 | 3.3 | 10 | 33 | 10² | 10³ | 10³ | 3.6 × 10^{6} |
| 100 | 6.6 | 10² | 664 | 10⁴ | 10^{6} | 1.3 × 10^{30} | 9.3 × 10^{157} |
| 1000 | 10 | 10³ | 9966 | 10^{6} | 10^{9} | 1.1 × 10^{301} | very large |
| 10^{6} | 20 | 10^{6} | 2.0 × 10^{7} | 10^{12} | 10^{18} | – | – |

The logarithmic function grows slowest. The **exponential** 2^{n} and **factorial** n! grow so fast that algorithms needing that many operations are practical only for very small inputs.

## 1.3.4 Worst-case, best-case and average-case efficiencies

For many algorithms the running time depends not only on the size but also on the particular input. Consider sequential search:

```
ALGORITHM SequentialSearch(A[0..n-1], K)
// Output: index of the first element equal to K, or -1
i ← 0
while i < n and A[i] ≠ K do
    i ← i + 1
if i < n return i
else return -1
```

- **Worst case:** the input of size n for which the algorithm runs **longest**. No match, or the match is last: C_{worst}(n) = **n**. It guarantees an upper bound on the running time.
- **Best case:** the input for which it runs **fastest**. The first element is K: C_{best}(n) = **1**.
- **Average case:** the behaviour on a "typical" or random input, found from assumptions about the inputs. It is **not** the average of the best and worst cases.
- **Amortised efficiency:** the total time for a whole **sequence** of operations divided by their number; an expensive operation is balanced by many cheap ones.

**Average case of sequential search:** let p be the probability of a successful search, and let the first match be equally likely at each position (probability p/n each). Then

C_{avg}(n) = [1·p/n + 2·p/n + … + n·p/n] + n(1 − p) = **p(n + 1)/2 + n(1 − p)**

If p = 1 (always successful) it is (n + 1)/2, about half the list; if p = 0 it is n.

:::note Example 3 (average case of sequential search)
A list has 1000 elements and the probability of a successful search is 0.5. Find the average number of key comparisons.
C_{avg} = 0.5 × 1001/2 + 1000 × 0.5 = 250.25 + 500 = **750.25** comparisons.
:::

# 1.4 Asymptotic Notations

The order of growth of the basic operation count is the principal indicator of efficiency. Three notations are used to compare orders of growth. Here t(n) and g(n) are non-negative functions on the natural numbers: t(n) is usually the running time and g(n) a simple function to compare it with.

:::fig The three asymptotic notations (n0 is where the bound starts to hold)
type: draw
size: 460 112
arrow 14 20 146 20
arrow 14 20 14 102
pline 14 26 18 26.1 22 26.3 26 26.7 30 27.3 34 28.1 38 29 42 30.1 46 31.3 50 32.7 54 34.3 58 36.1 62 38 66 40.1 70 42.3 74 44.7 78 47.3 82 50 86 53 90 56 94 59.3 98 62.7 102 66.3 106 70 110 73.9 114 78 118 82.2 122 86.7 red
text 124 84.7 "c g(n)" left size=6.4
pline 14 42 18 43.8 22 45.3 26 46.3 30 46.6 34 46.2 38 45.3 42 44.2 46 43.1 50 42.3 54 42.3 58 43.1 62 44.7 66 47.1 70 49.9 74 52.9 78 55.6 82 57.8 86 59.4 90 60.3 94 60.7 98 60.7 102 60.8 106 61.1 110 62.2 114 64 118 66.7 122 70.2 navy
text 124 68.2 "t(n)" left size=6.4
line 96 20 96 61 cons
text 96 12 "n0" center size=6.4
text 148 12 "n" center size=6.4
text 74 4 "t(n) = O(g(n))" center bold size=7
arrow 169 20 301 20
arrow 169 20 169 102
pline 169 28 173 29.8 177 31.4 181 32.6 185 33.2 189 33.3 193 32.8 197 32.2 201 31.7 205 31.7 209 32.5 213 34.1 217 36.7 221 40.1 225 44.1 229 48.2 233 52.2 237 55.9 241 58.9 245 61.4 249 63.3 253 65.1 257 66.9 261 69.2 265 72.1 269 76 273 80.9 277 86.5 navy
text 279 84.5 "t(n)" left size=6.4
pline 169 40 173 40 177 40.1 181 40.3 185 40.6 189 40.9 193 41.3 197 41.7 201 42.3 205 42.9 209 43.5 213 44.3 217 45.1 221 45.9 225 46.9 229 47.9 233 49 237 50.2 241 51.4 245 52.7 249 54.1 253 55.5 257 57 261 58.6 265 60.3 269 62 273 63.8 277 65.7 red
text 279 63.7 "c g(n)" left size=6.4
line 229 20 229 48.2 cons
text 229 12 "n0" center size=6.4
text 303 12 "n" center size=6.4
text 229 4 "t(n) = Ω(g(n))" center bold size=7
arrow 324 20 456 20
arrow 324 20 324 102
pline 324 26 328 26.1 332 26.4 336 26.8 340 27.4 344 28.2 348 29.2 352 30.3 356 31.6 360 33.1 364 34.8 368 36.6 372 38.7 376 40.9 380 43.2 384 45.8 388 48.5 392 51.4 396 54.5 400 57.8 404 61.2 408 64.8 412 68.6 416 72.6 420 76.7 424 81 428 85.5 432 90.2 red
text 434 88.2 "c1 g(n)" left size=6.4
pline 324 37 328 38.5 332 39.7 336 40.5 340 40.5 344 40.1 348 39.3 352 38.5 356 38 360 38.2 364 39.2 368 41.1 372 43.5 376 46.3 380 49 384 51.3 388 53.1 392 54.2 396 54.8 400 55.3 404 55.8 408 56.9 412 58.8 416 61.5 420 64.9 424 68.8 428 72.9 432 76.7 navy
text 434 74.7 "t(n)" left size=6.4
pline 324 40 328 40 332 40.1 336 40.2 340 40.4 344 40.6 348 40.8 352 41.1 356 41.4 360 41.8 364 42.2 368 42.7 372 43.2 376 43.8 380 44.4 384 45 388 45.7 392 46.5 396 47.3 400 48.1 404 49 408 49.9 412 50.8 416 51.8 420 52.9 424 54 428 55.1 432 56.3 red
text 434 54.3 "c2 g(n)" left size=6.4
line 397 20 397 55.3 cons
text 397 12 "n0" center size=6.4
text 458 12 "n" center size=6.4
text 384 4 "t(n) = Θ(g(n))" center bold size=7
:::

## 1.4.1 Big-oh (O): upper bound

A function t(n) is in **O(g(n))** if t(n) is **bounded above** by some constant multiple of g(n) for all large n: there exist a positive constant **c** and a non-negative integer **n_{0}** such that

**t(n) ≤ c g(n) for all n ≥ n_{0}**

## 1.4.2 Big-omega (Ω): lower bound

t(n) is in **Ω(g(n))** if there exist a positive constant c and a non-negative integer n_{0} such that

**t(n) ≥ c g(n) for all n ≥ n_{0}**

## 1.4.3 Big-theta (Θ): tight bound

t(n) is in **Θ(g(n))** if there exist positive constants **c_{1}** and **c_{2}** and a non-negative integer n_{0} such that

**c_{2} g(n) ≤ t(n) ≤ c_{1} g(n) for all n ≥ n_{0}**

So Θ(g(n)) = O(g(n)) ∩ Ω(g(n)). For example n and 100n + 5 are in O(n²); n³ is in Ω(n²) but not in O(n²); and every quadratic an² + bn + c with a > 0 is in Θ(n²).

:::note Example 4 (proofs from the definitions)
**(a) 100n + 5 ∈ O(n²).** 100n + 5 ≤ 100n + n (for n ≥ 5) = 101n ≤ 101n². So c = **101**, n_{0} = **5**.
**(b) 10n² + 4n + 2 ∈ O(n²).** For n ≥ 5, 4n + 2 ≤ n², so 10n² + 4n + 2 ≤ 11n². So c = **11**, n_{0} = **5**.
**(c) 6·2^{n} + n² ∈ O(2^{n}).** For n ≥ 4, n² ≤ 2^{n}, so the sum is ≤ 7·2^{n}. So c = **7**, n_{0} = **4**.
**(d) n³ ∈ Ω(n²).** n³ ≥ n² for all n ≥ 0. So c = **1**, n_{0} = **0**.
**(e) ½n(n − 1) ∈ Θ(n²).** Upper: ½n² − ½n ≤ ½n² for n ≥ 0. Lower: ½n² − ½n ≥ ½n² − ½n·½n = ¼n² for n ≥ 2. So c_{2} = **¼**, c_{1} = **½**, n_{0} = **2**.
:::

## 1.4.4 A useful property

**Theorem:** if t_{1}(n) ∈ O(g_{1}(n)) and t_{2}(n) ∈ O(g_{2}(n)), then **t_{1}(n) + t_{2}(n) ∈ O(max{g_{1}(n), g_{2}(n)})**.

**Proof:** there are constants with t_{1}(n) ≤ c_{1}g_{1}(n) for n ≥ n_{1} and t_{2}(n) ≤ c_{2}g_{2}(n) for n ≥ n_{2}. Let c_{3} = max{c_{1}, c_{2}} and consider n ≥ max{n_{1}, n_{2}}, so that both hold. Adding,

t_{1}(n) + t_{2}(n) ≤ c_{1}g_{1}(n) + c_{2}g_{2}(n) ≤ c_{3}[g_{1}(n) + g_{2}(n)] ≤ **2c_{3} max{g_{1}(n), g_{2}(n)}**

So the definition of O holds with c = 2c_{3} and n_{0} = max{n_{1}, n_{2}}. (The same is true for Ω and Θ.)

**Meaning:** the overall efficiency of an algorithm made of consecutive parts is determined by the part with the **highest order of growth**. Example: check for equal elements by sorting, O(n²) or less, and then scanning, O(n): the total is in O(max{n², n}) = O(n²).

## 1.4.5 Using limits to compare orders of growth

Compute the limit of t(n)/g(n) as n → ∞:

| Limit | Meaning | Conclusion |
|---|---|---|
| 0 | t(n) grows slower than g(n) | t(n) ∈ O(g(n)) |
| c > 0 | Same order of growth | t(n) ∈ Θ(g(n)) |
| ∞ | t(n) grows faster than g(n) | t(n) ∈ Ω(g(n)) |

**L'Hôpital's rule** lim t(n)/g(n) = lim t′(n)/g′(n) and **Stirling's formula** n! ≈ √(2πn) (n/e)^{n} are helpful.

:::note Example 5 (comparing orders of growth with limits)
**(a) ½n(n − 1) and n²:** lim ½(n² − n)/n² = ½ lim (1 − 1/n) = **½ > 0**: same order, ½n(n − 1) ∈ **Θ(n²)**.
**(b) log_{2} n and √n:** by L'Hôpital, lim (log_{2} e)(1/n)/(1/(2√n)) = 2 log_{2} e · lim 1/√n = **0**: log_{2} n grows **slower** than √n.
**(c) n! and 2^{n}:** by Stirling, lim √(2πn) (n/e)^{n}/2^{n} = lim √(2πn) (n/2e)^{n} = **∞**: n! grows **faster**, n! ∈ Ω(2^{n}).
:::

## 1.4.6 Basic efficiency classes

| Class | Name | Typical example |
|---|---|---|
| 1 | Constant | Best case of sequential search |
| log n | Logarithmic | Binary search (problem size cut by a constant factor each time) |
| n | Linear | Sequential search, finding the maximum |
| n log n | Linearithmic | Merge sort, heapsort, average case of quicksort |
| n² | Quadratic | Selection sort, bubble sort (two nested loops) |
| n³ | Cubic | Matrix multiplication by definition, Floyd's algorithm |
| 2^{n} | Exponential | Generating all subsets of an n-element set |
| n! | Factorial | Generating all permutations of an n-element set |

# 1.5 Mathematical Analysis of Non-recursive Algorithms

**General plan:**

1. Decide on a parameter for the **input's size**.
2. Identify the algorithm's **basic operation** (in the innermost loop).
3. Check whether the number of times it is executed depends **only on the size**. If not, study the worst, average and best cases separately.
4. Set up a **sum** expressing the number of times the basic operation is executed.
5. Using summation formulas, find a **closed form** or at least its **order of growth**.

**Useful formulas:** Σ_{i=l..u} 1 = u − l + 1; Σ_{i=1..n} i = n(n + 1)/2 ≈ ½n²; Σ_{i=1..n} i² = n(n + 1)(2n + 1)/6 ≈ n³/3; Σ_{i=0..n} 2^{i} = 2^{n+1} − 1.

:::note Example 6 (largest element in a list)
```
ALGORITHM MaxElement(A[0..n-1])
maxval ← A[0]
for i ← 1 to n - 1 do
    if A[i] > maxval
        maxval ← A[i]
return maxval
```
Size: n. Basic operation: the **comparison** A[i] > maxval (executed on every repetition; the assignment is not). It is executed once for each i, for all inputs alike: C(n) = Σ_{i=1..n−1} 1 = **n − 1 ∈ Θ(n)**.
:::

:::note Example 7 (element uniqueness problem)
```
ALGORITHM UniqueElements(A[0..n-1])
// Returns true if all elements are distinct
for i ← 0 to n - 2 do
    for j ← i + 1 to n - 1 do
        if A[i] = A[j] return false
return true
```
Basic operation: the comparison A[i] = A[j]. The count depends on the input, so take the **worst case**: no equal elements, or the only equal pair is the last one compared.
C_{worst}(n) = Σ_{i=0..n−2} Σ_{j=i+1..n−1} 1 = Σ_{i=0..n−2} (n − 1 − i) = (n − 1) + (n − 2) + … + 1 = **n(n − 1)/2 ∈ Θ(n²)**.
:::

:::note Example 8 (matrix multiplication by definition)
```
ALGORITHM MatrixMultiplication(A[0..n-1, 0..n-1], B[0..n-1, 0..n-1])
for i ← 0 to n - 1 do
    for j ← 0 to n - 1 do
        C[i, j] ← 0
        for k ← 0 to n - 1 do
            C[i, j] ← C[i, j] + A[i, k] * B[k, j]
return C
```
Basic operation: **multiplication**, once for each triple (i, j, k): M(n) = Σ_{i} Σ_{j} Σ_{k} 1 = n·n·n = **n³ ∈ Θ(n³)**. There are also n³ additions, so the running time is T(n) ≈ (c_{m} + c_{a}) n³.
:::

:::note Example 9 (number of binary digits)
```
ALGORITHM Binary(n)
count ← 1
while n > 1 do
    count ← count + 1
    n ← ⌊n/2⌋
return count
```
The comparison n > 1 is executed once more than the loop body. Since n is about halved each time, the count is about log_{2} n; exactly, the comparison is executed **⌊log_{2} n⌋ + 1** times, which is also the number of bits. For n = 129: 129, 64, 32, 16, 8, 4, 2, 1 gives count = **8** = ⌊log_{2} 129⌋ + 1. Efficiency: **Θ(log n)**.
:::

# 1.6 Mathematical Analysis of Recursive Algorithms

**General plan:**

1. Decide on a parameter for the **input's size**.
2. Identify the **basic operation**.
3. Check whether its count can vary on different inputs of the same size (if so, treat the worst, average and best cases separately).
4. Set up a **recurrence relation** with an **initial condition** for the number of times the basic operation is executed.
5. **Solve the recurrence**, or at least find the order of growth of its solution.

The usual method is **backward substitution**: replace M(n − 1) by its expression in M(n − 2), and so on, until a pattern appears; then use the initial condition.

:::note Example 10 (factorial)
```
ALGORITHM F(n)
if n = 0 return 1
else return F(n - 1) * n
```
Basic operation: multiplication. To compute F(n) we need M(n − 1) multiplications for F(n − 1) and one more:
**M(n) = M(n − 1) + 1 for n > 0, M(0) = 0**
M(n) = M(n − 1) + 1 = [M(n − 2) + 1] + 1 = M(n − 2) + 2 = M(n − 3) + 3 = … = M(n − i) + i.
Put i = n: M(n) = M(0) + n = **n ∈ Θ(n)**.
:::

:::note Example 11 (Tower of Hanoi)
Move n disks from peg A to peg C using peg B, one disk at a time, never placing a larger disk on a smaller one.
```
ALGORITHM Hanoi(n, A, C, B)
if n = 1 move the disk from A to C
else
    Hanoi(n - 1, A, B, C)
    move the largest disk from A to C
    Hanoi(n - 1, B, C, A)
```
Basic operation: moving one disk. **M(n) = 2M(n − 1) + 1 for n > 1, M(1) = 1**
M(n) = 2[2M(n − 2) + 1] + 1 = 2²M(n − 2) + 2 + 1 = 2³M(n − 3) + 2² + 2 + 1 = … = 2^{i}M(n − i) + 2^{i} − 1.
Put i = n − 1: M(n) = 2^{n−1} + 2^{n−1} − 1 = **2^{n} − 1 ∈ Θ(2^{n})**.
For the 64 disks of the legend, at one move per second, this is about **584 billion years**. A short algorithm is not always a fast one.
:::

:::fig Recursion tree for the Tower of Hanoi with n = 3 (7 moves = 2³ − 1)
type: draw
size: 460 92
line 220.4 73.5 141.6 50.5 thin
line 125.2 43.5 92.8 24.5 thin
line 140.8 43.5 173.2 24.5 thin
line 237.6 73.5 316.4 50.5 thin
line 317.2 43.5 284.8 24.5 thin
line 332.8 43.5 365.2 24.5 thin
circle 85 20 9 fill=blue thin
text 85 17.5 "1" center bold size=7.2
circle 133 48 9 fill=blue thin
text 133 45.5 "2 " center bold size=7.2
circle 181 20 9 fill=blue thin
text 181 17.5 "1" center bold size=7.2
circle 229 76 9 fill=blue thin
text 229 73.5 "3" center bold size=7.2
circle 277 20 9 fill=blue thin
text 277 17.5 "1" center bold size=7.2
circle 325 48 9 fill=blue thin
text 325 45.5 "2" center bold size=7.2
circle 373 20 9 fill=blue thin
text 373 17.5 "1" center bold size=7.2
:::

:::note Example 12 (recursive count of binary digits)
```
ALGORITHM BinRec(n)
if n = 1 return 1
else return BinRec(⌊n/2⌋) + 1
```
Basic operation: addition. **A(n) = A(⌊n/2⌋) + 1 for n > 1, A(1) = 0**
Take n = 2^{k} (smoothness rule): A(2^{k}) = A(2^{k−1}) + 1 = A(2^{k−2}) + 2 = … = A(2^{0}) + k = k.
Since k = log_{2} n, A(n) = **log_{2} n ∈ Θ(log n)**.
:::

:::note Example 13 (solving recurrences by backward substitution)
**(a)** x(n) = x(n − 1) + 5, x(1) = 0: x(n) = x(n − i) + 5i; put i = n − 1: **5(n − 1)**.
**(b)** x(n) = 3x(n − 1), x(1) = 4: x(n) = 3^{i}x(n − i); put i = n − 1: **4·3^{n−1}**.
**(c)** x(n) = x(n − 1) + n, x(0) = 0: x(n) = 1 + 2 + … + n = **n(n + 1)/2**.
**(d)** x(n) = x(n/2) + n, x(1) = 1, n = 2^{k}: x = 1 + 2 + 4 + … + 2^{k} = 2^{k+1} − 1 = **2n − 1**.
**(e)** x(n) = x(n/3) + 1, x(1) = 1, n = 3^{k}: x = 1 + k = **log_{3} n + 1**.
:::

# 1.7 Brute Force: Selection Sort and Bubble Sort

**Brute force** is a **straightforward approach to solving a problem, usually based directly on the problem's statement and the definitions of the concepts involved** ("Just do it!"). It is applicable to a very wide variety of problems, gives reasonable algorithms for some (matrix multiplication, sorting, searching, string matching), is good enough for small instances, and serves as a yardstick for judging better algorithms.

## 1.7.1 Selection sort

Scan the whole list to find its **smallest** element and exchange it with the first element. Then scan from the second element to find the smallest of the last n − 1 elements and exchange it with the second, and so on. After n − 1 passes the list is sorted.

```
ALGORITHM SelectionSort(A[0..n-1])
for i ← 0 to n - 2 do
    min ← i
    for j ← i + 1 to n - 1 do
        if A[j] < A[min] min ← j
    swap A[i] and A[min]
```

:::note Example 14 (selection sort)
Sort 89, 45, 68, 90, 29, 34, 17. (The bar marks the sorted part.)
| Pass | Smallest | List after the exchange |
|---|---|---|
| 1 | 17 | 17 \| 45 68 90 29 34 89 |
| 2 | 29 | 17 29 \| 68 90 45 34 89 |
| 3 | 34 | 17 29 34 \| 90 45 68 89 |
| 4 | 45 | 17 29 34 45 \| 90 68 89 |
| 5 | 68 | 17 29 34 45 68 \| 90 89 |
| 6 | 89 | 17 29 34 45 68 89 \| 90 |
:::

**Analysis:** the basic operation is the key comparison A[j] < A[min]. Its count depends only on n:

C(n) = Σ_{i=0..n−2} Σ_{j=i+1..n−1} 1 = Σ_{i=0..n−2} (n − 1 − i) = **n(n − 1)/2 ∈ Θ(n²)**

for **every** input. The number of **swaps is only n − 1 ∈ Θ(n)**, which is its advantage over many other sorting algorithms when records are large. It sorts in place, but it is not stable.

## 1.7.2 Bubble sort

Compare **adjacent** elements and exchange them if they are out of order. After the first pass the largest element has "bubbled up" to the last position; the next pass bubbles up the second largest, and so on, for n − 1 passes.

```
ALGORITHM BubbleSort(A[0..n-1])
for i ← 0 to n - 2 do
    for j ← 0 to n - 2 - i do
        if A[j + 1] < A[j] swap A[j] and A[j + 1]
```

:::note Example 15 (bubble sort on the same list)
Sort 89, 45, 68, 90, 29, 34, 17.
Pass 1 step by step: 89 and 45 exchanged; 89 and 68 exchanged; 89 and 90 in order; 90 and 29 exchanged; 90 and 34 exchanged; 90 and 17 exchanged.
| Pass | List after the pass |
|---|---|
| 1 | 45 68 89 29 34 17 \| 90 |
| 2 | 45 68 29 34 17 \| 89 90 |
| 3 | 45 29 34 17 \| 68 89 90 |
| 4 | 29 34 17 \| 45 68 89 90 |
| 5 | 29 17 \| 34 45 68 89 90 |
| 6 | 17 \| 29 34 45 68 89 90 |
Comparisons: 6 + 5 + 4 + 3 + 2 + 1 = **21** = 7 × 6/2.
:::

**Analysis:** C(n) = Σ_{i=0..n−2} (n − 1 − i) = **n(n − 1)/2 ∈ Θ(n²)** for all inputs. The number of swaps depends on the input; in the worst case (decreasing order) it equals the number of comparisons, n(n − 1)/2 ∈ Θ(n²).

**Improvement:** if a pass makes **no exchanges**, the list is sorted and we can stop. This helps on some inputs (the best case becomes n − 1 comparisons), but the worst and average cases remain Θ(n²).

| Point | Selection sort | Bubble sort |
|---|---|---|
| Idea | Select the smallest and put it in place | Exchange adjacent out-of-order pairs |
| Comparisons | n(n − 1)/2 always | n(n − 1)/2 (basic version) |
| Swaps (worst case) | n − 1 | n(n − 1)/2 |
| Stable? | No | Yes |

# 1.8 Sequential Search and Brute-Force String Matching

## 1.8.1 Sequential search with a sentinel

Append the search key to the end of the list as a **sentinel**. The search must then succeed, so the check for the end of the list (i < n) can be dropped from the loop.

```
ALGORITHM SequentialSearch2(A[0..n], K)
A[n] ← K
i ← 0
while A[i] ≠ K do
    i ← i + 1
if i < n return i
else return -1
```

C_{worst}(n) = n + 1 and C_{best}(n) = 1: still linear, but each step does less work. If the list is **sorted**, the search can stop as soon as an element greater than or equal to the key is met.

## 1.8.2 Brute-force string matching

Given a **text** of n characters and a **pattern** of m characters (m ≤ n), find the leftmost position i such that the pattern matches t_{i} … t_{i+m−1}. Align the pattern with the start of the text and compare characters from left to right; on a mismatch, **shift the pattern one position to the right** and start again. The last possible position is n − m.

```
ALGORITHM BruteForceStringMatch(T[0..n-1], P[0..m-1])
for i ← 0 to n - m do
    j ← 0
    while j < m and P[j] = T[i + j] do
        j ← j + 1
    if j = m return i
return -1
```

:::note Example 16 (string matching)
Find the pattern NOT in the text NOBODY_NOTICED_HIM.
```
N O B O D Y _ N O T I C E D _ H I M
N O T                                 i = 0: 3 comparisons
  N O T                               i = 1: 1
    N O T                             i = 2: 1
      N O T                           i = 3: 1
        N O T                         i = 4: 1
          N O T                       i = 5: 1
            N O T                     i = 6: 1
              N O T                   i = 7: 3, match
```
The pattern is found at position **7** after 3 + 6 × 1 + 3 = **12** character comparisons.
:::

**Analysis:** the worst case makes all m comparisons at each of the n − m + 1 positions (for example pattern 001 in the text 000…0): C_{worst} = **m(n − m + 1) ∈ O(nm)**. For random natural-language texts most shifts happen after very few comparisons, and the average case is **Θ(n)**.

# Quick Revision

:::panel
- Algorithm: sequence of unambiguous instructions giving the required output for any legitimate input in finite time.
- Design process: understand → decide (device, exact/approximate, technique) → design → prove correctness → analyse → code.
- T(n) ≈ c_{op} C(n); the basic operation is in the innermost loop; order of growth matters, constants do not.
- O: t ≤ c g; Ω: t ≥ c g; Θ: c_{2} g ≤ t ≤ c_{1} g, for all n ≥ n_{0}. Sum rule: O(max{g_{1}, g_{2}}).
- Limit of t/g: 0 → slower; constant → same order; ∞ → faster.
- 1 < log n < n < n log n < n² < n³ < 2^{n} < n!.
- MaxElement n − 1; UniqueElements n(n − 1)/2; matrix multiplication n³; Binary ⌊log_{2} n⌋ + 1.
- Factorial M(n) = M(n − 1) + 1 = n; Hanoi M(n) = 2M(n − 1) + 1 = 2^{n} − 1; BinRec log_{2} n.
- Selection and bubble sort: n(n − 1)/2 comparisons; selection sort makes only n − 1 swaps.
- Sequential search: worst n, best 1, average p(n + 1)/2 + n(1 − p). String matching: worst m(n − m + 1).
:::

# 1.9 Important Exam Questions

:::panel
1. Define an algorithm and explain its properties. Write Euclid's algorithm and trace it for gcd(60, 24).
2. With a neat diagram, explain the algorithm design and analysis process.
3. Explain the analysis framework: input size, units of running time and orders of growth.
4. Explain worst-case, best-case and average-case efficiencies with sequential search as the example.
5. Define O, Ω and Θ with graphs and an example of each. Prove that ½n(n − 1) ∈ Θ(n²).
6. If t_{1}(n) ∈ O(g_{1}(n)) and t_{2}(n) ∈ O(g_{2}(n)), prove that t_{1}(n) + t_{2}(n) ∈ O(max{g_{1}(n), g_{2}(n)}).
7. Compare the orders of growth of (i) log_{2} n and √n, (ii) n! and 2^{n} using limits.
8. Give the general plan for analysing non-recursive algorithms. Apply it to element uniqueness and to matrix multiplication.
9. Give the general plan for analysing recursive algorithms. Set up and solve the recurrence for the Tower of Hanoi.
10. Write the selection sort algorithm, trace it for 89, 45, 68, 90, 29, 34, 17 and find its efficiency.
11. Write the bubble sort algorithm and analyse it. How can it be improved?
12. Write the brute-force string matching algorithm. Find the number of comparisons for NOT in NOBODY_NOTICED_HIM.
:::
