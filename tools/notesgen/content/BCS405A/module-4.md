---
code: BCS405A
subject: Discrete Mathematical Structures
scheme: VTU 2022 Scheme
module: 4
title: The Principle of Inclusion and Exclusion
syllabus: The Principle of Inclusion and Exclusion, Generalizations of the Principle, Derangements – Nothing is in its Right Place, Rook Polynomials. Recurrence Relations: First Order Linear Recurrence Relation, The Second Order Linear Homogeneous Recurrence Relation with Constant Coefficients. (Text: Ralph P. Grimaldi, Discrete and Combinatorial Mathematics, 5th edition) 
---

# 4.1 The Principle of Inclusion and Exclusion

## 4.1.1 The idea

If we want the size of A ∪ B and add |A| and |B|, the elements of A ∩ B are counted **twice**. So we subtract them once:

- **|A ∪ B| = |A| + |B| − |A ∩ B|**
- **|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|**

:::fig Three sets: the numbers of the example with the subjects C, Java and Python
type: draw
size: 460 157
poly 90 7 370 7 370 151 90 151 thin fill=white
text 100 136.4 "S: 100 students" left bold size=7
circle 200 93 42 navy
circle 252 93 42 red
circle 226 51 42 green
text 178 100.4 "23" center bold size=8
text 274 100.4 "20" center bold size=8
text 226 24.4 "18" center bold size=8
text 226 104.4 "10" center bold size=8
text 196 62.4 "7" center bold size=8
text 256 62.4 "5" center bold size=8
text 226 74.4 "5" center bold size=8
text 146 120.4 "C: 45" right bold size=7.4
text 306 120.4 "Java: 40" left bold size=7.4
text 274 26.4 "Python: 35" left bold size=7.4
text 330 68.4 "none: 12" left bold size=7.4
:::

## 4.1.2 The principle

Let S be a set with **|S| = N**, and let c_{1}, c_{2}, …, c_{t} be conditions that the elements of S may satisfy.

- **N(c_{i})** = number of elements that satisfy c_{i} (and perhaps others too)
- **N(c_{i}c_{j})** = number of elements that satisfy both c_{i} and c_{j}
- **N̄** = N(c̄_{1}c̄_{2} … c̄_{t}) = number of elements that satisfy **none** of the conditions

**Theorem.**

**N̄ = N − Σ N(c_{i}) + Σ N(c_{i}c_{j}) − Σ N(c_{i}c_{j}c_{k}) + … + (−1)^{t} N(c_{1}c_{2} … c_{t})**

With the short names S_{0} = N, S_{1} = Σ N(c_{i}), S_{2} = Σ N(c_{i}c_{j}), …, S_{k} = the sum over all choices of k conditions:

**N̄ = S_{0} − S_{1} + S_{2} − S_{3} + … + (−1)^{t} S_{t}**

S_{k} has **C(t, k)** terms. The number of elements that satisfy **at least one** condition is **N − N̄ = S_{1} − S_{2} + S_{3} − …**

**Proof.** We show that each element x of S is counted the same number of times on both sides.

- If x satisfies **none** of the conditions, it is counted once in N̄ and once in N, and in no other sum. Both sides count 1.
- If x satisfies **exactly r** of the conditions, 1 ≤ r ≤ t, it is not counted in N̄. On the right it is counted once in N, r = C(r, 1) times in S_{1}, C(r, 2) times in S_{2}, …, C(r, r) times in S_{r}. The total is

1 − C(r, 1) + C(r, 2) − … + (−1)^{r} C(r, r) = (1 − 1)^{r} = **0**, by the binomial theorem.

So both sides are equal.

:::note Example 1 (Numbers not divisible by 2, 3 or 5)
**Question.** How many integers n with 1 ≤ n ≤ 100 are not divisible by 2, 3 or 5?

**Solution.** S = {1, …, 100}, N = 100. c_{1}: divisible by 2, c_{2}: divisible by 3, c_{3}: divisible by 5.

N(c_{1}) = ⌊100/2⌋ = 50, N(c_{2}) = ⌊100/3⌋ = 33, N(c_{3}) = ⌊100/5⌋ = 20. S_{1} = 103.

N(c_{1}c_{2}) = ⌊100/6⌋ = 16, N(c_{1}c_{3}) = ⌊100/10⌋ = 10, N(c_{2}c_{3}) = ⌊100/15⌋ = 6. S_{2} = 32.

N(c_{1}c_{2}c_{3}) = ⌊100/30⌋ = 3. S_{3} = 3.

N̄ = 100 − 103 + 32 − 3 = **26**
:::

:::note Example 2 (Students and subjects)
**Question.** In a class of 100 students, 45 take C, 40 take Java, 35 take Python, 15 take C and Java, 12 take C and Python, 10 take Java and Python, and 5 take all three. How many take (a) none of the three, (b) only C, (c) exactly two?

**Solution.**

(a) N̄ = 100 − (45 + 40 + 35) + (15 + 12 + 10) − 5 = 100 − 120 + 37 − 5 = **12**.

(b) Only C = 45 − 15 − 12 + 5 = **23**.

(c) (15 − 5) + (12 − 5) + (10 − 5) = 10 + 7 + 5 = **22**.
:::

:::note Example 3 (Integer solutions with an upper limit)
**Question.** Find the number of solutions of x_{1} + x_{2} + x_{3} + x_{4} = 18 in integers with 0 ≤ x_{i} ≤ 7.

**Solution.** S = all nonnegative solutions: N = C(4 + 18 − 1, 18) = C(21, 18) = 1330. c_{i}: x_{i} ≥ 8.

N(c_{1}): put x_{1} = y + 8; the sum is 10: C(13, 10) = 286. S_{1} = 4 × 286 = 1144.

N(c_{1}c_{2}): the sum is 2: C(5, 2) = 10. S_{2} = 6 × 10 = 60. Three variables ≥ 8 need 24 > 18, so S_{3} = S_{4} = 0.

N̄ = 1330 − 1144 + 60 = **246**
:::

:::note Example 4 (Permutations without some patterns)
**Question.** In how many arrangements of the 26 letters of the alphabet does none of the patterns CAR, DOG, PUN, BYTE occur?

**Solution.** N = 26!. Take a pattern as one symbol.

N(CAR): 23 letters + 1 symbol = 24!. The same for DOG and PUN. N(BYTE) = 22 + 1 = 23!. S_{1} = 3(24!) + 23!.

Two patterns of three letters: 26 − 6 + 2 = 22!: three such pairs. One of three letters and BYTE: 26 − 7 + 2 = 21!: three pairs. S_{2} = 3(22!) + 3(21!).

CAR, DOG, PUN: 26 − 9 + 3 = 20!. Two of three letters and BYTE: 26 − 10 + 3 = 19!: three choices. S_{3} = 20! + 3(19!). All four: 26 − 13 + 4 = 17!.

N̄ = **26! − [3(24!) + 23!] + [3(22!) + 3(21!)] − [20! + 3(19!)] + 17!**
:::

**Two known results that come from the principle:**

- **Number of onto functions** from m to n elements: Σ (−1)^{i} C(n, i)(n − i)^{m}, with c_{i}: "b_{i} is not in the range".
- **Euler's phi function** φ(n) = number of integers from 1 to n that are relatively prime to n: **φ(n) = n (1 − 1/p_{1})(1 − 1/p_{2}) … (1 − 1/p_{t})**, where p_{1}, …, p_{t} are the prime factors of n. Example: φ(360) = 360 × 1/2 × 2/3 × 4/5 = **96**.

# 4.2 Generalizations of the Principle

Let **E_{m}** be the number of elements that satisfy **exactly m** of the t conditions, and **L_{m}** the number that satisfy **at least m**.

**E_{m} = S_{m} − C(m + 1, 1) S_{m+1} + C(m + 2, 2) S_{m+2} − … + (−1)^{t−m} C(t, t − m) S_{t}**

**L_{m} = S_{m} − C(m, m − 1) S_{m+1} + C(m + 1, m − 1) S_{m+2} − … + (−1)^{t−m} C(t − 1, m − 1) S_{t}**

For three conditions: E_{1} = S_{1} − 2S_{2} + 3S_{3}, E_{2} = S_{2} − 3S_{3}, E_{3} = S_{3}, L_{1} = S_{1} − S_{2} + S_{3}, L_{2} = S_{2} − 2S_{3}. Also **L_{m} = E_{m} + E_{m+1} + … + E_{t}**, and E_{0} = N̄.

:::note Example 5 (Exactly and at least)
**Question.** In how many arrangements of the letters of CORRESPONDENTS are there (a) no pairs of consecutive identical letters, (b) exactly two pairs, (c) at least three pairs?

**Solution.** The word has 14 letters: O, R, E, S, N two times each, and C, P, D, T. So N = 14!/(2!)^{5}. Conditions: c_{1}: OO together, c_{2}: RR, c_{3}: EE, c_{4}: SS, c_{5}: NN.

If k pairs are together, there are 14 − k symbols, with 5 − k letters still two times: each term is (14 − k)!/(2!)^{5−k}. So S_{k} = C(5, k)(14 − k)!/2^{5−k}:

S_{0} = 14!/32 = 2,724,321,600; S_{1} = 5 × 13!/16 = 1,945,944,000; S_{2} = 10 × 12!/8 = 598,752,000; S_{3} = 10 × 11!/4 = 99,792,000; S_{4} = 5 × 10!/2 = 9,072,000; S_{5} = 9! = 362,880.

(a) E_{0} = S_{0} − S_{1} + S_{2} − S_{3} + S_{4} − S_{5} = **1,286,046,720**

(b) E_{2} = S_{2} − 3S_{3} + 6S_{4} − 10S_{5} = **350,179,200**

(c) L_{3} = S_{3} − 3S_{4} + 6S_{5} = **74,753,280**
:::

:::note Example 6 (Three subjects again)
**Question.** For the 100 students of the earlier example find, with the formulas, the number who take exactly one subject, exactly two and at least two.

**Solution.** S_{1} = 120, S_{2} = 37, S_{3} = 5.

E_{1} = 120 − 2 × 37 + 3 × 5 = **61**. E_{2} = 37 − 3 × 5 = **22**. L_{2} = 37 − 2 × 5 = **27**.

Check: 12 + 61 + 22 + 5 = 100.
:::

# 4.3 Derangements: Nothing Is in Its Right Place

A **derangement** of 1, 2, …, n is an arrangement in which **no number is in its natural place**: 1 is not first, 2 is not second, and so on. The number of derangements is **d_{n}**.

**Formula.** Let c_{i} be "i is in the place i". Then N = n! and S_{k} = C(n, k)(n − k)! = n!/k!. So

**d_{n} = n! [1 − 1/1! + 1/2! − 1/3! + … + (−1)^{n}/n!]**

As e^{−1} = 1 − 1/1! + 1/2! − …, for n ≥ 7 the value is very close to **n!/e ≈ 0.36788 n!**; in fact d_{n} is the integer nearest to n!/e for every n ≥ 1.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| d_{n} | 0 | 1 | 2 | 9 | 44 | 265 | 1854 | 14833 |

Recursive form: **d_{n} = (n − 1)(d_{n−1} + d_{n−2})**, also d_{n} = n d_{n−1} + (−1)^{n}. The derangements of 1, 2, 3 are 231 and 312.

:::fig The six arrangements of 1, 2, 3: two of them are derangements
type: draw
size: 460 94.4
text 20 82.4 "place" left size=7
text 20 60.4 "number" left size=7
text 80 80.4 "1" center size=6.6
poly 72 56 88 56 88 74 72 74 thin fill=green
text 80 62.1 "1" center bold size=8
text 97 80.4 "2" center size=6.6
poly 89 56 105 56 105 74 89 74 thin fill=green
text 97 62.1 "2" center bold size=8
text 114 80.4 "3" center size=6.6
poly 106 56 122 56 122 74 106 74 thin fill=green
text 114 62.1 "3" center bold size=8
text 97 40.4 "3 in place" center size=6.8
text 146 80.4 "1" center size=6.6
poly 138 56 154 56 154 74 138 74 thin fill=green
text 146 62.1 "1" center bold size=8
text 163 80.4 "2" center size=6.6
poly 155 56 171 56 171 74 155 74 thin fill=white
text 163 62.1 "3" center bold size=8
text 180 80.4 "3" center size=6.6
poly 172 56 188 56 188 74 172 74 thin fill=white
text 180 62.1 "2" center bold size=8
text 163 40.4 "1 in place" center size=6.8
text 212 80.4 "1" center size=6.6
poly 204 56 220 56 220 74 204 74 thin fill=white
text 212 62.1 "2" center bold size=8
text 229 80.4 "2" center size=6.6
poly 221 56 237 56 237 74 221 74 thin fill=white
text 229 62.1 "1" center bold size=8
text 246 80.4 "3" center size=6.6
poly 238 56 254 56 254 74 238 74 thin fill=green
text 246 62.1 "3" center bold size=8
text 229 40.4 "1 in place" center size=6.8
text 278 80.4 "1" center size=6.6
poly 270 56 286 56 286 74 270 74 thin fill=pink
text 278 62.1 "2" center bold size=8
text 295 80.4 "2" center size=6.6
poly 287 56 303 56 303 74 287 74 thin fill=pink
text 295 62.1 "3" center bold size=8
text 312 80.4 "3" center size=6.6
poly 304 56 320 56 320 74 304 74 thin fill=pink
text 312 62.1 "1" center bold size=8
text 295 40.4 "derangement" center bold size=6.8
text 344 80.4 "1" center size=6.6
poly 336 56 352 56 352 74 336 74 thin fill=pink
text 344 62.1 "3" center bold size=8
text 361 80.4 "2" center size=6.6
poly 353 56 369 56 369 74 353 74 thin fill=pink
text 361 62.1 "1" center bold size=8
text 378 80.4 "3" center size=6.6
poly 370 56 386 56 386 74 370 74 thin fill=pink
text 378 62.1 "2" center bold size=8
text 361 40.4 "derangement" center bold size=6.8
text 410 80.4 "1" center size=6.6
poly 402 56 418 56 418 74 402 74 thin fill=white
text 410 62.1 "3" center bold size=8
text 427 80.4 "2" center size=6.6
poly 419 56 435 56 435 74 419 74 thin fill=green
text 427 62.1 "2" center bold size=8
text 444 80.4 "3" center size=6.6
poly 436 56 452 56 452 74 436 74 thin fill=white
text 444 62.1 "1" center bold size=8
text 427 40.4 "1 in place" center size=6.8
poly 144 7 156 7 156 19 144 19 thin fill=green
text 160 10.4 "in its own place" left size=7
poly 254 7 266 7 266 19 254 19 thin fill=pink
text 270 10.4 "derangement: d_{3} = 2" left size=7
:::

:::note Example 7 (Hats and letters)
**Question.** Ten letters are put at random into 10 addressed envelopes. (a) In how many ways is no letter in its right envelope? (b) In how many ways is at least one letter right? (c) In how many ways are exactly 4 right? (d) Find the probability of (a).

**Solution.**

(a) d_{10} = 10! × [1 − 1 + 1/2! − 1/3! + … + 1/10!] = **1,334,961**.

(b) 10! − d_{10} = 3,628,800 − 1,334,961 = **2,293,839**.

(c) Choose the 4 right ones; the other 6 are deranged: C(10, 4) × d_{6} = 210 × 265 = **55,650**.

(d) 1,334,961/3,628,800 = **0.3679** ≈ 1/e.
:::

:::note Example 8 (Two groups)
**Question.** In how many ways can the integers 1, 2, 3, …, 10 be arranged in a line so that (a) no even number is in its natural place, (b) the first five places hold 1 to 5 in some order but no number is in its own place?

**Solution.**

(a) Only the five even numbers have a condition. N̄ = 10! − C(5, 1)9! + C(5, 2)8! − C(5, 3)7! + C(5, 4)6! − C(5, 5)5! = 3,628,800 − 1,814,400 + 403,200 − 50,400 + 3,600 − 120 = **2,170,680**.

(b) The first five and the last five are deranged separately: d_{5} × d_{5} = 44 × 44 = **1936**.
:::

# 4.4 Rook Polynomials

A **rook** in chess attacks along its row and its column. Take a board C of some squares (chessboard with forbidden squares). **r_{k}(C)** is the number of ways to put **k rooks** on the squares of C so that **no two attack each other** (no two in the same row or column).

- **r_{0} = 1** and **r_{1} = number of squares**.
- The **rook polynomial** is **r(C, x) = 1 + r_{1}x + r_{2}x^{2} + … + r_{n}x^{n}**.

**Two rules to find it:**

1. **Disjoint parts.** If C is made of parts C_{1} and C_{2} that have **no row and no column in common**, then **r(C, x) = r(C_{1}, x) · r(C_{2}, x)**.
2. **Expansion.** Choose a square (∗) of C. Let C_{s} be C **without the row and the column** of (∗), and C_{e} be C **without the square** (∗) only. Then **r(C, x) = x r(C_{s}, x) + r(C_{e}, x)**.

**Common boards:** one square: 1 + x; two squares in one row or column: 1 + 2x; two squares on a diagonal: (1 + x)^{2} = 1 + 2x + x^{2}; an L of three squares: 1 + 3x + x^{2}; a full 2 × 2 board: **1 + 4x + 2x^{2}**; a full 3 × 3 board: **1 + 9x + 18x^{2} + 6x^{3}**.

For a full n × n board: **r_{k} = C(n, k)^{2} k!**

:::fig Rooks on a board, a board of two disjoint parts, and the expansion at a square
type: draw
size: 460 98.6
poly 20 70.6 38 70.6 38 88.6 20 88.6 thin fill=cream
text 29 76.7 "R" center bold size=8
poly 38 70.6 56 70.6 56 88.6 38 88.6 thin fill=cream
poly 56 70.6 74 70.6 74 88.6 56 88.6 thin fill=cream
poly 20 52.6 38 52.6 38 70.6 20 70.6 thin fill=cream
poly 38 52.6 56 52.6 56 70.6 38 70.6 thin fill=cream
poly 56 52.6 74 52.6 74 70.6 56 70.6 thin fill=cream
text 65 58.7 "R" center bold size=8
poly 20 34.6 38 34.6 38 52.6 20 52.6 thin fill=cream
poly 38 34.6 56 34.6 56 52.6 38 52.6 thin fill=cream
text 47 40.7 "R" center bold size=8
poly 56 34.6 74 34.6 74 52.6 56 52.6 thin fill=cream
text 47 16 "(a) 3 rooks that do" center size=6.8
text 47 7 "not attack each other" center size=6.8
poly 98 74.6 116 74.6 116 92.6 98 92.6 thin fill=blue
poly 116 74.6 134 74.6 134 92.6 116 92.6 thin fill=blue
poly 134 74.6 152 74.6 152 92.6 134 92.6 thin fill=white
poly 152 74.6 170 74.6 170 92.6 152 92.6 thin fill=white
poly 98 56.6 116 56.6 116 74.6 98 74.6 thin fill=blue
poly 116 56.6 134 56.6 134 74.6 116 74.6 thin fill=blue
poly 134 56.6 152 56.6 152 74.6 134 74.6 thin fill=white
poly 152 56.6 170 56.6 170 74.6 152 74.6 thin fill=white
poly 98 38.6 116 38.6 116 56.6 98 56.6 thin fill=white
poly 116 38.6 134 38.6 134 56.6 116 56.6 thin fill=white
poly 134 38.6 152 38.6 152 56.6 134 56.6 thin fill=white
poly 152 38.6 170 38.6 170 56.6 152 56.6 thin fill=white
poly 98 20.6 116 20.6 116 38.6 98 38.6 thin fill=white
poly 116 20.6 134 20.6 134 38.6 116 38.6 thin fill=white
poly 134 20.6 152 20.6 152 38.6 134 38.6 thin fill=white
poly 152 20.6 170 20.6 170 38.6 152 38.6 thin fill=white
poly 134 38.6 152 38.6 152 56.6 134 56.6 thin fill=green
poly 152 38.6 170 38.6 170 56.6 152 56.6 thin fill=green
poly 152 20.6 170 20.6 170 38.6 152 38.6 thin fill=green
text 134 7 "(b) two disjoint parts" center size=6.8
poly 196 70.6 214 70.6 214 88.6 196 88.6 thin fill=blue
text 205 76.7 "∗" center bold size=8
poly 214 70.6 232 70.6 232 88.6 214 88.6 thin fill=blue
poly 232 70.6 250 70.6 250 88.6 232 88.6 thin fill=white
poly 196 52.6 214 52.6 214 70.6 196 70.6 thin fill=white
poly 214 52.6 232 52.6 232 70.6 214 70.6 thin fill=blue
poly 232 52.6 250 52.6 250 70.6 232 70.6 thin fill=blue
poly 196 34.6 214 34.6 214 52.6 196 52.6 thin fill=blue
poly 214 34.6 232 34.6 232 52.6 214 52.6 thin fill=white
poly 232 34.6 250 34.6 250 52.6 232 52.6 thin fill=blue
text 223 16 "(c) board C" center size=6.8
text 265 59 "= x ·" center bold size=8
poly 284 70.6 302 70.6 302 88.6 284 88.6 thin fill=white
poly 302 70.6 320 70.6 320 88.6 302 88.6 thin fill=white
poly 320 70.6 338 70.6 338 88.6 320 88.6 thin fill=white
poly 284 52.6 302 52.6 302 70.6 284 70.6 thin fill=white
poly 302 52.6 320 52.6 320 70.6 302 70.6 thin fill=pink
poly 320 52.6 338 52.6 338 70.6 320 70.6 thin fill=pink
poly 284 34.6 302 34.6 302 52.6 284 52.6 thin fill=white
poly 302 34.6 320 34.6 320 52.6 302 52.6 thin fill=white
poly 320 34.6 338 34.6 338 52.6 320 52.6 thin fill=pink
line 284 79.6 338 79.6 red
line 293 88.6 293 34.6 red
text 311 16 "C_{s}: without row" center size=6.8
text 311 7 "and column of ∗" center size=6.8
text 354 59 "+" center bold size=10
poly 370 70.6 388 70.6 388 88.6 370 88.6 thin fill=white
poly 388 70.6 406 70.6 406 88.6 388 88.6 thin fill=lav
poly 406 70.6 424 70.6 424 88.6 406 88.6 thin fill=white
poly 370 52.6 388 52.6 388 70.6 370 70.6 thin fill=white
poly 388 52.6 406 52.6 406 70.6 388 70.6 thin fill=lav
poly 406 52.6 424 52.6 424 70.6 406 70.6 thin fill=lav
poly 370 34.6 388 34.6 388 52.6 370 52.6 thin fill=lav
poly 388 34.6 406 34.6 406 52.6 388 52.6 thin fill=white
poly 406 34.6 424 34.6 424 52.6 406 52.6 thin fill=lav
text 397 16 "C_{e}: without" center size=6.8
text 397 7 "the square ∗" center size=6.8
:::

:::note Example 9 (A board of two parts)
**Question.** Find the rook polynomial of the board in part (b) of the figure: a full 2 × 2 board in the rows 1, 2 and the columns 1, 2, and an L of three squares in the rows 3, 4 and the columns 3, 4.

**Solution.** The parts have no common row or column. The 2 × 2 board: r_{1} = 4, r_{2} = 2, so 1 + 4x + 2x^{2}. The L: r_{1} = 3, and only one pair of squares does not attack: 1 + 3x + x^{2}.

r(C, x) = (1 + 4x + 2x^{2})(1 + 3x + x^{2})

= **1 + 7x + 15x^{2} + 10x^{3} + 2x^{4}**
:::

:::note Example 10 (The expansion formula)
**Question.** Find the rook polynomial of the board with the squares (1, 1), (1, 2), (2, 2), (2, 3), (3, 1), (3, 3) (row, column).

**Solution.** Take (∗) = (1, 1).

C_{s}: remove the row 1 and the column 1. The squares (2, 2), (2, 3), (3, 3) are left. They form an L: 1 + 3x + x^{2}.

C_{e}: remove only (1, 1). The squares (1, 2), (2, 2), (2, 3), (3, 3), (3, 1) form a chain. Each square attacks only its neighbours in the chain. r_{1} = 5, r_{2} = C(5, 2) − 4 = 6, r_{3} = 1 (the squares 1, 3, 5 of the chain). So 1 + 5x + 6x^{2} + x^{3}.

r(C, x) = x(1 + 3x + x^{2}) + (1 + 5x + 6x^{2} + x^{3}) = **1 + 6x + 9x^{2} + 2x^{3}**
:::

## 4.4.1 Arrangements with forbidden positions

We must give n different things to n different places, and some pairs are **forbidden**. Draw a board and **shade the forbidden squares**; let their board be C with the rook numbers r_{k}. Then S_{k} = r_{k}(n − k)!, and the number of allowed arrangements is

**N̄ = n! − r_{1}(n − 1)! + r_{2}(n − 2)! − r_{3}(n − 3)! + … + (−1)^{n} r_{n} 0!**

If m things are given to n places with m < n, the term (n − k)! is replaced by P(n − k, m − k) = (n − k)!/(n − m)!.

:::note Example 11 (Seats at a wedding)
**Question.** Four people P_{1}, P_{2}, P_{3}, P_{4} must sit at five tables T_{1}, …, T_{5}, one at each table. P_{1} will not sit at T_{1} or T_{2}; P_{2} not at T_{2}; P_{3} not at T_{3} or T_{4}; P_{4} not at T_{4} or T_{5}. In how many ways can they be seated?

**Solution.** The forbidden squares are (1, 1), (1, 2), (2, 2) and (3, 3), (3, 4), (4, 4), (4, 5). The two parts have no common row or column.

First part, an L: 1 + 3x + x^{2}. Second part, a chain of four squares: r_{1} = 4, r_{2} = C(4, 2) − 3 = 3: 1 + 4x + 3x^{2}.

r(C, x) = (1 + 3x + x^{2})(1 + 4x + 3x^{2}) = 1 + 7x + 16x^{2} + 13x^{3} + 3x^{4}

With m = 4 and n = 5, the terms are (5 − k)!/1!:

N̄ = 5! − 7 × 4! + 16 × 3! − 13 × 2! + 3 × 1! = 120 − 168 + 96 − 26 + 3 = **25**
:::

:::fig The board of the seating example: the rooks are put on the forbidden squares
type: draw
size: 460 113.4
poly 80 73 102 73 102 95 80 95 thin fill=pink
poly 102 73 124 73 124 95 102 95 thin fill=pink
poly 124 73 146 73 146 95 124 95 thin fill=white
poly 146 73 168 73 168 95 146 95 thin fill=white
poly 168 73 190 73 190 95 168 95 thin fill=white
poly 80 51 102 51 102 73 80 73 thin fill=white
poly 102 51 124 51 124 73 102 73 thin fill=pink
poly 124 51 146 51 146 73 124 73 thin fill=white
poly 146 51 168 51 168 73 146 73 thin fill=white
poly 168 51 190 51 190 73 168 73 thin fill=white
poly 80 29 102 29 102 51 80 51 thin fill=white
poly 102 29 124 29 124 51 102 51 thin fill=white
poly 124 29 146 29 146 51 124 51 thin fill=pink
poly 146 29 168 29 168 51 146 51 thin fill=pink
poly 168 29 190 29 190 51 168 51 thin fill=white
poly 80 7 102 7 102 29 80 29 thin fill=white
poly 102 7 124 7 124 29 102 29 thin fill=white
poly 124 7 146 7 146 29 124 29 thin fill=white
poly 146 7 168 7 168 29 146 29 thin fill=pink
poly 168 7 190 7 190 29 168 29 thin fill=pink
text 91 101.4 "T_{1}" center bold size=7.4
text 113 101.4 "T_{2}" center bold size=7.4
text 135 101.4 "T_{3}" center bold size=7.4
text 157 101.4 "T_{4}" center bold size=7.4
text 179 101.4 "T_{5}" center bold size=7.4
text 72 81.4 "P_{1}" right bold size=7.4
text 72 59.4 "P_{2}" right bold size=7.4
text 72 37.4 "P_{3}" right bold size=7.4
text 72 15.4 "P_{4}" right bold size=7.4
poly 231 72 245 72 245 86 231 86 thin fill=pink
text 250 76.4 "forbidden" left size=7.2
poly 231 50 245 50 245 64 231 64 thin fill=white
text 250 54.4 "allowed" left size=7.2
text 232 28.4 "5! - 7(4!) + 16(3!) - 13(2!) + 3(1!) = 25" left bold size=7.4
text 232 14.4 "ways to seat the four people" left size=7.2
:::

# 4.5 Recurrence Relations: First Order

A **recurrence relation** gives a term of a sequence with the help of earlier terms. With enough **initial values** it fixes the whole sequence.

## 4.5.1 Homogeneous relation

**a_{n+1} = d a_{n}, n ≥ 0**, with the constant d and a_{0} = A, is the **first-order linear homogeneous recurrence relation with a constant coefficient**. Its unique solution is

**a_{n} = A d^{n}, n ≥ 0**

(a_{1} = dA, a_{2} = d^{2}A, a_{3} = d^{3}A, …: a geometric progression.)

## 4.5.2 Nonhomogeneous relation

**a_{n} = c a_{n−1} + f(n), n ≥ 1.** Put the relation in itself again and again:

**a_{n} = c^{n} a_{0} + c^{n−1}f(1) + c^{n−2}f(2) + … + c f(n − 1) + f(n)**

For f(n) = a constant b: if c = 1, a_{n} = a_{0} + nb; if c ≠ 1, a_{n} = c^{n}a_{0} + b(c^{n} − 1)/(c − 1).

:::note Example 12 (Homogeneous)
**Question.** Solve (a) a_{n} = 7a_{n−1}, n ≥ 1, a_{2} = 98; (b) 4a_{n} − 5a_{n−1} = 0, a_{0} = 1; (c) a_{n}/a_{n−1} = d with a_{3} = 153/49 and a_{5} = 1377/2401.

**Solution.**

(a) a_{n} = a_{0} 7^{n}. a_{2} = 49a_{0} = 98, so a_{0} = 2. **a_{n} = 2 × 7^{n}**.

(b) a_{n} = (5/4)a_{n−1}, so **a_{n} = (5/4)^{n}**.

(c) a_{5}/a_{3} = d^{2} = (1377/2401)(49/153) = 9/49, so **d = ±3/7**. a_{0} = a_{3}/d^{3}: for d = 3/7, a_{0} = (153/49)(343/27) = 119/3, and for d = −3/7, a_{0} = −119/3.
:::

:::note Example 13 (Compound interest)
**Question.** Rs 1,00,000 is deposited at 6% per year, compounded monthly. Find a recurrence relation and the amount after one year. After how many months is the money doubled?

**Solution.** The monthly rate is 0.5%. Let p_{n} be the amount after n months. p_{n+1} = p_{n} + 0.005p_{n} = **1.005 p_{n}**, p_{0} = 1,00,000. So p_{n} = 1,00,000 × (1.005)^{n}.

p_{12} = 1,00,000 × 1.061678 = **Rs 1,06,167.78**.

Doubled: (1.005)^{n} ≥ 2 gives n ≥ ln 2/ln 1.005 = 138.98, so after **139 months**.
:::

:::note Example 14 (Nonhomogeneous)
**Question.** Solve (a) a_{n} = a_{n−1} + 3n^{2}, a_{0} = 7; (b) a_{n} = 2a_{n−1} + 1, a_{1} = 1 (the Towers of Hanoi); (c) a_{n} = 3a_{n−1} + 5 × 3^{n}, a_{0} = 2.

**Solution.**

(a) a_{n} = 7 + 3(1^{2} + 2^{2} + … + n^{2}) = **7 + n(n + 1)(2n + 1)/2**.

(b) From a_{1} = 1 we get a_{0} = 0. a_{n} = 2^{n} × 0 + (2^{n} − 1)/(2 − 1) = **2^{n} − 1**. For 10 disks: 1023 moves.

(c) a_{n} = 3^{n} × 2 + Σ 3^{n−i} × 5 × 3^{i} (i = 1 to n) = 2 × 3^{n} + 5n × 3^{n} = **(2 + 5n) 3^{n}**.
:::

:::note Example 15 (Bubble sort)
**Question.** The bubble sort compares neighbours and moves the smallest element to the top in the first pass. Find a recurrence relation for the number a_{n} of comparisons for n elements and solve it.

**Solution.** The first pass needs n − 1 comparisons, and then n − 1 elements are left: **a_{n} = a_{n−1} + (n − 1)**, a_{1} = 0.

a_{n} = 1 + 2 + … + (n − 1) = **n(n − 1)/2**. So the time is O(n^{2}).
:::

# 4.6 Second-Order Linear Homogeneous Recurrence Relations

The relation

**C_{0} a_{n} + C_{1} a_{n−1} + C_{2} a_{n−2} = 0, n ≥ 2**

with real constants C_{0} ≠ 0, C_{2} ≠ 0 is a **second-order linear homogeneous recurrence relation with constant coefficients**. Put a_{n} = c r^{n}. This gives the **characteristic equation**

**C_{0} r^{2} + C_{1} r + C_{2} = 0**

| Case | Roots | General solution |
|---|---|---|
| **A** | Real and different, r_{1} ≠ r_{2} | a_{n} = A r_{1}^{n} + B r_{2}^{n} |
| **B** | Complex: r(cos θ ± i sin θ) | a_{n} = r^{n}(A cos nθ + B sin nθ) |
| **C** | Real and equal, r_{1} = r_{2} = r | a_{n} = (A + Bn) r^{n} |

A and B are found from the two initial values. For p ± iq: r = √(p^{2} + q^{2}) and tan θ = q/p.

:::fig Solving a second-order homogeneous recurrence relation
type: draw
size: 460 151.6
poly 115 125.6 345 125.6 345 145.6 115 145.6 thin fill=cream
text 230 132.9 "C_{0} a_{n} + C_{1} a_{n-1} + C_{2} a_{n-2} = 0" center bold size=7.6
arrow 230 125.6 230 113.6 navy
poly 115 93.6 345 93.6 345 113.6 115 113.6 thin fill=blue
text 230 100.9 "characteristic equation: C_{0} r^{2} + C_{1} r + C_{2} = 0" center size=7.6
arrow 170 93.6 78 75.6 navy
poly 7 54.6 149 54.6 149 74.6 7 74.6 thin fill=white
text 78 62.1 "r_{1}, r_{2} real, different" center size=7
arrow 78 54.6 78 42.6 navy
poly 7 21.6 149 21.6 149 41.6 7 41.6 thin fill=green
text 78 28.9 "A r_{1}^{n} + B r_{2}^{n}" center bold size=7.6
arrow 230 93.6 230 75.6 navy
poly 159 54.6 301 54.6 301 74.6 159 74.6 thin fill=white
text 230 62.1 "r, r equal" center size=7
arrow 230 54.6 230 42.6 navy
poly 159 21.6 301 21.6 301 41.6 159 41.6 thin fill=pink
text 230 28.9 "(A + Bn) r^{n}" center bold size=7.6
arrow 290 93.6 382 75.6 navy
poly 311 54.6 453 54.6 453 74.6 311 74.6 thin fill=white
text 382 62.1 "complex: r(cos θ ± i sin θ)" center size=7
arrow 382 54.6 382 42.6 navy
poly 311 21.6 453 21.6 453 41.6 311 41.6 thin fill=lav
text 382 28.9 "r^{n}(A cos nθ + B sin nθ)" center bold size=7.6
text 230 7 "find A and B from the two initial values" center size=7.2
:::

:::note Example 16 (Case A: different real roots)
**Question.** Solve a_{n} + a_{n−1} − 6a_{n−2} = 0, n ≥ 2, a_{0} = −1, a_{1} = 8.

**Solution.** r^{2} + r − 6 = 0, (r − 2)(r + 3) = 0, r = 2, −3.

a_{n} = A(2^{n}) + B(−3)^{n}. a_{0} = A + B = −1, a_{1} = 2A − 3B = 8. So A = 1, B = −2.

**a_{n} = 2^{n} − 2(−3)^{n}**. Check: a_{2} = 4 − 18 = −14 and −a_{1} + 6a_{0} = −8 − 6 = −14.
:::

:::note Example 17 (The Fibonacci numbers)
**Question.** Solve F_{n+2} = F_{n+1} + F_{n}, F_{0} = 0, F_{1} = 1.

**Solution.** r^{2} − r − 1 = 0, r = (1 ± √5)/2.

F_{n} = A[(1 + √5)/2]^{n} + B[(1 − √5)/2]^{n}. F_{0} = A + B = 0 and F_{1} = 1 give A = 1/√5, B = −1/√5.

**F_{n} = (1/√5){[(1 + √5)/2]^{n} − [(1 − √5)/2]^{n}}**. This is Binet's formula.
:::

:::note Example 18 (Case B: complex roots)
**Question.** Solve a_{n} = 2(a_{n−1} − a_{n−2}), n ≥ 2, a_{0} = 1, a_{1} = 2.

**Solution.** r^{2} − 2r + 2 = 0, r = 1 ± i. Modulus √2, θ = π/4.

a_{n} = (√2)^{n}[A cos(nπ/4) + B sin(nπ/4)]. a_{0} = A = 1. a_{1} = √2[1/√2 + B/√2] = 1 + B = 2, so B = 1.

**a_{n} = (√2)^{n}[cos(nπ/4) + sin(nπ/4)]**. Check: a_{2} = 2(0 + 1) = 2 and 2(2 − 1) = 2.
:::

:::note Example 19 (Case C: equal roots)
**Question.** Solve a_{n+2} = 4a_{n+1} − 4a_{n}, n ≥ 0, a_{0} = 1, a_{1} = 3.

**Solution.** r^{2} − 4r + 4 = 0, r = 2, 2. a_{n} = (A + Bn)2^{n}. a_{0} = A = 1. a_{1} = 2(1 + B) = 3, so B = 1/2.

**a_{n} = 2^{n} + n 2^{n−1}**. Check: a_{2} = 4 + 4 = 8 and 4 × 3 − 4 × 1 = 8.
:::

:::note Example 20 (Binary strings without 00)
**Question.** Let a_{n} be the number of binary strings of length n with no two consecutive 0s. Find a recurrence relation and a_{6}.

**Solution.** A string that ends in 1 has any good string of length n − 1 before the 1: a_{n−1} ways. A string that ends in 0 must end in 10, with any good string of length n − 2 before it: a_{n−2} ways.

**a_{n} = a_{n−1} + a_{n−2}**, a_{1} = 2 (0 and 1), a_{2} = 3 (01, 10, 11). So a_{3} = 5, a_{4} = 8, a_{5} = 13, **a_{6} = 21**. In general a_{n} = F_{n+2}.
:::

:::note Common mistakes in this module
- Using the wrong sign in the inclusion–exclusion sum. The signs alternate, beginning with + for N.
- Forgetting that S_{k} is a sum of C(t, k) terms.
- Mixing up "exactly m" (E_{m}) and "at least m" (L_{m}).
- Taking x_{i} ≥ 7 as the condition when x_{i} ≤ 7 is allowed. The condition is x_{i} ≥ 8.
- Shading the allowed squares instead of the forbidden squares in a rook problem.
- Multiplying rook polynomials of parts that share a row or a column.
- Writing A r^{n} + B r^{n} for equal roots. It must be (A + Bn) r^{n}.
- Finding the constants before the general solution is complete.
:::

# 4.7 Practice (with answers)

:::panel
1. Find the number of integers from 1 to 1000 that are divisible by 3 or 5. **Answer:** 333 + 200 − 66 = 467
2. Find φ(100). **Answer:** 40
3. Write S_{1} − S_{2} + S_{3} for three sets in words. **Answer:** The number of elements in at least one set
4. Find d_{5}. **Answer:** 44
5. In how many arrangements of 1, 2, 3, 4, 5 is exactly one number in its place? **Answer:** 5 × d_{4} = 45
6. Write the rook polynomial of two squares in one row. **Answer:** 1 + 2x
7. Find r_{2} of a full 3 × 3 board. **Answer:** 18
8. Solve a_{n} = 5a_{n−1}, a_{0} = 3. **Answer:** a_{n} = 3 × 5^{n}
9. Solve a_{n} = 5a_{n−1} − 6a_{n−2}, a_{0} = 1, a_{1} = 0. **Answer:** a_{n} = 3 × 2^{n} − 2 × 3^{n}
10. Write the general solution for the characteristic roots 3, 3. **Answer:** (A + Bn) 3^{n}
:::

# Quick Revision

:::panel
- N̄ = S_{0} − S_{1} + S_{2} − S_{3} + …
- E_{m} = S_{m} − C(m + 1, 1)S_{m+1} + C(m + 2, 2)S_{m+2} − …
- L_{m} = S_{m} − C(m, m − 1)S_{m+1} + C(m + 1, m − 1)S_{m+2} − …
- d_{n} = n![1 − 1/1! + 1/2! − … + (−1)^{n}/n!] ≈ n!/e; 0, 1, 2, 9, 44, 265, 1854.
- φ(n) = n Π(1 − 1/p).
- r(C, x) = r(C_{1}, x) r(C_{2}, x) for disjoint parts; r(C, x) = x r(C_{s}, x) + r(C_{e}, x).
- Forbidden positions: n! − r_{1}(n − 1)! + r_{2}(n − 2)! − …
- a_{n} = d a_{n−1}: a_{n} = a_{0} d^{n}.
- Second order: different roots A r_{1}^{n} + B r_{2}^{n}; equal roots (A + Bn)r^{n}; complex roots r^{n}(A cos nθ + B sin nθ).
:::

# 4.8 Important Exam Questions

:::panel
1. State and prove the principle of inclusion and exclusion.
2. Find the number of integers from 1 to 300 that are (a) divisible by at least one of 5, 6, 8, (b) divisible by none of them.
3. In how many ways can the 26 letters be arranged so that none of the patterns CAR, DOG, PUN, BYTE occurs?
4. In how many arrangements of the letters of CORRESPONDENTS are there exactly two pairs of consecutive identical letters? At least three pairs?
5. Define a derangement. Derive the formula of d_{n} and find d_{5}, d_{6} and d_{7}.
6. Seven books are given to seven students for reading. They are collected and given again. In how many ways does no student get the same book twice?
7. Define a rook polynomial. Find the rook polynomial of the 3 × 3 board with the expansion formula.
8. Five teachers T_{1} to T_{5} must teach five classes with some forbidden pairs. Explain with an example how the rook polynomial gives the number of ways.
9. Solve a_{n} = n a_{n−1}, n ≥ 1, a_{0} = 1.
10. The number of bacteria is 1000 and increases by 250% every two hours. Find the number after one day with a recurrence relation.
11. Solve a_{n} − 6a_{n−1} + 9a_{n−2} = 0, a_{0} = 5, a_{1} = 12.
12. Solve 2a_{n} = 7a_{n−1} − 3a_{n−2}, a_{0} = 2, a_{1} = 5.
13. Solve D_{n} = bD_{n−1} − b^{2}D_{n−2}, n ≥ 3, D_{1} = b, D_{2} = 0, b > 0.
14. Solve the Fibonacci relation F_{n+2} = F_{n+1} + F_{n}, F_{0} = 0, F_{1} = 1.
:::
