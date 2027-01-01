---
code: BCS405A
subject: Discrete Mathematical Structures
scheme: VTU 2022 Scheme
module: 2
title: Properties of the Integers
syllabus: Mathematical Induction, The Well Ordering Principle – Mathematical Induction, Recursive Definitions. Fundamental Principles of Counting: The Rules of Sum and Product, Permutations, Combinations – The Binomial Theorem, Combinations with Repetition. (Text: Ralph P. Grimaldi, Discrete and Combinatorial Mathematics, 5th edition) 
---

# 2.1 The Well-Ordering Principle and Mathematical Induction

## 2.1.1 The principles

**Well-ordering principle.** Every **nonempty** subset of the set of positive integers Z^{+} has a **smallest element**. The positive real numbers do not have this property: between 0 and any positive number there is always a smaller one.

**Principle of mathematical induction.** Let S(n) be an open statement about the positive integer n. If

1. **Basis step:** S(1) is true, and
2. **Inductive step:** whenever S(k) is true for some arbitrary k ≥ 1, then S(k + 1) is also true,

then **S(n) is true for all n ∈ Z^{+}**.

:::fig Mathematical induction works like a row of dominoes
type: draw
size: 460 121
line 20 25.6 440 25.6 navy
poly 66.7 31.8 70 25.6 115.9 50 112.6 56.2 thin fill=pink
poly 93.5 31 98 25.6 137.8 59 133.3 64.4 thin fill=pink
poly 120.3 29.7 126 25.6 156.6 67.7 150.9 71.8 thin fill=pink
poly 147.4 28 154 25.6 171.8 74.5 165.2 76.9 thin fill=pink
poly 175 25.6 182 25.6 182 77.6 175 77.6 thin fill=blue
poly 203 25.6 210 25.6 210 77.6 203 77.6 thin fill=blue
poly 231 25.6 238 25.6 238 77.6 231 77.6 thin fill=blue
poly 259 25.6 266 25.6 266 77.6 259 77.6 thin fill=blue
poly 287 25.6 294 25.6 294 77.6 287 77.6 thin fill=blue
poly 315 25.6 322 25.6 322 77.6 315 77.6 thin fill=blue
poly 343 25.6 350 25.6 350 77.6 343 77.6 thin fill=blue
arrow 30 93.6 56 63.6 red
text 12 109 "basis step: S(1)" left bold size=7.2
text 12 99 "the first one falls" left size=6.8
arrow 214 93.6 234 93.6 red
text 226 109 "inductive step: S(k) gives S(k + 1)" center bold size=7.2
text 226 99 "each one hits the next one" center size=6.8
text 376 45 ". . ." left bold size=9
text 232 7 "so all of them fall: S(n) is true for every n" center bold size=7.2
:::

**Why does it work?** Suppose that S(n) fails for some n. By the well-ordering principle there is a smallest number s for which S(s) is false. As S(1) is true, s > 1, and S(s − 1) is true. But then the inductive step says that S(s) is true. This is a contradiction.

The basis may be another number: if S(n_{0}) is true and S(k) gives S(k + 1) for all k ≥ n_{0}, then S(n) is true for all **n ≥ n_{0}**. The assumption "S(k) is true" is the **inductive hypothesis**.

**Steps to write in the exam:** (1) write S(n); (2) check S(1) or S(n_{0}); (3) write the hypothesis S(k); (4) write what must be proved, S(k + 1); (5) prove it with S(k); (6) write the conclusion "by the principle of mathematical induction".

## 2.1.2 Sums

:::note Example 1 (Sum of the squares)
**Question.** Prove by induction that 1^{2} + 2^{2} + 3^{2} + … + n^{2} = n(n + 1)(2n + 1)/6 for all n ≥ 1.

**Solution.** **Basis:** n = 1: left = 1, right = 1 × 2 × 3/6 = 1. True.

**Hypothesis:** 1^{2} + 2^{2} + … + k^{2} = k(k + 1)(2k + 1)/6.

**Inductive step:** add (k + 1)^{2} to both sides:

1^{2} + … + k^{2} + (k + 1)^{2} = k(k + 1)(2k + 1)/6 + (k + 1)^{2}

= (k + 1)[k(2k + 1) + 6(k + 1)]/6

= (k + 1)(2k^{2} + 7k + 6)/6

= **(k + 1)(k + 2)(2k + 3)/6**

This is S(k + 1). So the formula is true for all n ≥ 1.
:::

:::note Example 2 (Sum of products)
**Question.** Prove that 1·3 + 2·4 + 3·5 + … + n(n + 2) = n(n + 1)(2n + 7)/6.

**Solution.** **Basis:** n = 1: 1·3 = 3 and 1 × 2 × 9/6 = 3. True.

**Hypothesis:** 1·3 + 2·4 + … + k(k + 2) = k(k + 1)(2k + 7)/6.

**Inductive step:** add (k + 1)(k + 3):

k(k + 1)(2k + 7)/6 + (k + 1)(k + 3) = (k + 1)[2k^{2} + 7k + 6k + 18]/6

= (k + 1)(2k^{2} + 13k + 18)/6 = **(k + 1)(k + 2)(2k + 9)/6**

With n = k + 1, the formula gives (k + 1)(k + 2)(2(k + 1) + 7)/6, which is the same. Hence proved.
:::

## 2.1.3 Inequalities and divisibility

:::note Example 3 (An inequality that starts at 6)
**Question.** Prove that 4n < n^{2} − 7 for all positive integers n ≥ 6.

**Solution.** **Basis:** n = 6: 24 < 36 − 7 = 29. True. (For n = 5: 20 < 18 is false.)

**Hypothesis:** 4k < k^{2} − 7 for some k ≥ 6.

**Inductive step:** 4(k + 1) = 4k + 4 < (k^{2} − 7) + 4.

As k ≥ 6, we have 2k + 1 ≥ 13 > 4. So 4(k + 1) < k^{2} − 7 + (2k + 1) = (k + 1)^{2} − 7.

This is S(k + 1). So the inequality holds for all **n ≥ 6**.
:::

:::note Example 4 (Factorial and power)
**Question.** Prove that 2^{n} < n! for all n ≥ 4.

**Solution.** **Basis:** n = 4: 16 < 24. True.

**Hypothesis:** 2^{k} < k! for some k ≥ 4.

**Inductive step:** 2^{k+1} = 2 × 2^{k} < 2 × k! < (k + 1) × k! = **(k + 1)!**, because k + 1 > 2. Hence proved.
:::

:::note Example 5 (Divisibility)
**Question.** Prove that 5 divides n^{5} − n for all n ≥ 1, and that 3 divides 7^{n} − 4^{n}.

**Solution (a).** **Basis:** 1 − 1 = 0, and 5 divides 0. **Hypothesis:** k^{5} − k = 5m. **Inductive step:**

(k + 1)^{5} − (k + 1) = k^{5} + 5k^{4} + 10k^{3} + 10k^{2} + 5k + 1 − k − 1

= (k^{5} − k) + 5(k^{4} + 2k^{3} + 2k^{2} + k) = 5m + 5(…), which is **divisible by 5**.

**Solution (b).** **Basis:** 7 − 4 = 3. **Hypothesis:** 7^{k} − 4^{k} = 3m. **Inductive step:**

7^{k+1} − 4^{k+1} = 7 × 7^{k} − 4 × 4^{k} = 7(7^{k} − 4^{k}) + 3 × 4^{k} = 3(7m + 4^{k}), which is **divisible by 3**.
:::

## 2.1.4 The alternative form (strong induction)

Sometimes S(k) alone is not enough to prove S(k + 1). Then we assume **all** the earlier statements.

Let S(n_{0}), S(n_{0} + 1), …, S(n_{1}) be true. If the truth of S(n_{0}), S(n_{0} + 1), …, S(k) for some k ≥ n_{1} always gives S(k + 1), then S(n) is true for all n ≥ n_{0}.

:::note Example 6 (Sums of 3s and 8s)
**Question.** Prove that every integer n ≥ 14 can be written as a sum of 3s and/or 8s.

**Solution.** **Basis:** 14 = 3 + 3 + 8; 15 = 3 + 3 + 3 + 3 + 3; 16 = 8 + 8. So S(14), S(15), S(16) are true.

**Hypothesis:** S(14), S(15), …, S(k) are true for some k ≥ 16.

**Inductive step:** k + 1 = (k − 2) + 3, and 14 ≤ k − 2 ≤ k. By the hypothesis k − 2 is a sum of 3s and 8s. One more 3 gives **k + 1**. Hence proved by the alternative form of induction.
:::

# 2.2 Recursive Definitions

A sequence can be given by an **explicit formula**, such as b_{n} = 2n, or by a **recursive definition**: a **base** with the first term(s), and a **rule** that gives the later terms from the earlier ones. Example: b_{0} = 0, b_{n+1} = b_{n} + 2.

**Well-known recursive definitions:**

| Name | Definition | First terms |
|---|---|---|
| **Factorial** | 0! = 1, (n + 1)! = (n + 1) n! | 1, 1, 2, 6, 24, 120 |
| **Fibonacci numbers** | F_{0} = 0, F_{1} = 1, F_{n} = F_{n−1} + F_{n−2} for n ≥ 2 | 0, 1, 1, 2, 3, 5, 8, 13, 21 |
| **Lucas numbers** | L_{0} = 2, L_{1} = 1, L_{n} = L_{n−1} + L_{n−2} for n ≥ 2 | 2, 1, 3, 4, 7, 11, 18, 29 |
| **Ackermann's numbers** | A_{0,n} = n + 1; A_{m,0} = A_{m−1,1} for m > 0; A_{m,n} = A_{m−1,p} with p = A_{m,n−1} for m, n > 0 | A_{1,n} = n + 2, A_{2,n} = 2n + 3 |

:::note Example 7 (Recursive to explicit, and back)
**Question.** (a) Find an explicit formula for a_{1} = 4, a_{n} = a_{n−1} + n for n ≥ 2. (b) Find a recursive definition of c_{n} = 5n, d_{n} = n^{2} and e_{n} = 3^{n} for n ≥ 1.

**Solution (a).** a_{2} = a_{1} + 2, a_{3} = a_{2} + 3, …, a_{n} = a_{n−1} + n. Add all these:

a_{n} = a_{1} + 2 + 3 + … + n = 4 + [n(n + 1)/2 − 1] = **3 + n(n + 1)/2**

Check: a_{3} = 3 + 6 = 9 and 4 + 2 + 3 = 9.

**Solution (b).**

c_{1} = 5, **c_{n+1} = c_{n} + 5**.

d_{1} = 1, and (n + 1)^{2} = n^{2} + 2n + 1, so **d_{n+1} = d_{n} + 2n + 1**.

e_{1} = 3, **e_{n+1} = 3 e_{n}**.
:::

:::note Example 8 (Fibonacci and Lucas numbers)
**Question.** Prove that L_{n} = F_{n−1} + F_{n+1} for all n ≥ 1.

**Solution.** **Basis:** n = 1: L_{1} = 1 and F_{0} + F_{2} = 0 + 1 = 1. n = 2: L_{2} = 3 and F_{1} + F_{3} = 1 + 2 = 3. True.

**Hypothesis:** the result is true for n = 1, 2, …, k − 1, k, where k ≥ 2.

**Inductive step:** L_{k+1} = L_{k} + L_{k−1}

= (F_{k−1} + F_{k+1}) + (F_{k−2} + F_{k})

= (F_{k−1} + F_{k−2}) + (F_{k+1} + F_{k})

= **F_{k} + F_{k+2}**

This is the result for n = k + 1. Hence proved by the alternative form of induction.
:::

:::note Example 9 (Sum of the squares of the Fibonacci numbers)
**Question.** Prove that F_{0}^{2} + F_{1}^{2} + … + F_{n}^{2} = F_{n} F_{n+1}.

**Solution.** **Basis:** n = 0: 0 = 0 × 1. True. **Hypothesis:** the sum up to k is F_{k} F_{k+1}.

**Inductive step:** the sum up to k + 1 = F_{k} F_{k+1} + F_{k+1}^{2} = F_{k+1}(F_{k} + F_{k+1}) = **F_{k+1} F_{k+2}**. Hence proved.
:::

**Recursively defined sets.** A set can be defined in the same way. Example: (1) 1 ∈ X; (2) if a ∈ X, then a + 2 ∈ X; nothing else is in X. Then X is the set of all positive odd integers.

# 2.3 Fundamental Principles of Counting

## 2.3.1 The rules of sum and product

**Rule of sum.** If a first task can be done in **m** ways and a second task in **n** ways, and **both cannot be done at the same time**, then one of them can be done in **m + n** ways.

**Rule of product.** If a procedure has two stages, the first with **m** outcomes and, for each of these, the second with **n** outcomes, then the whole procedure can be done in **m × n** ways.

:::fig The rule of product as a tree: one of two letters, then one of three digits
type: draw
size: 460 159.9
circle 40 74.5 15 thin fill=white
text 40 71.7 "start" center bold size=6.8
arrow 54.3 79.2 135.2 105.6 navy
circle 150 110.5 10 thin fill=blue
text 150 107.7 "A" center bold size=7.2
arrow 159.8 112.4 259.6 131.5 navy
circle 270 133.5 8.5 thin fill=cream
text 270 130.7 "1" center bold size=7.2
text 320 130.9 "A1" left bold size=7.6
arrow 160 110.5 259.4 110.5 navy
circle 270 110.5 8.5 thin fill=cream
text 270 107.7 "2" center bold size=7.2
text 320 107.9 "A2" left bold size=7.6
arrow 159.8 108.6 259.6 89.5 navy
circle 270 87.5 8.5 thin fill=cream
text 270 84.7 "3" center bold size=7.2
text 320 84.9 "A3" left bold size=7.6
arrow 54.3 69.8 135.2 43.4 navy
circle 150 38.5 10 thin fill=blue
text 150 35.7 "B" center bold size=7.2
arrow 159.8 40.4 259.6 59.5 navy
circle 270 61.5 8.5 thin fill=cream
text 270 58.7 "1" center bold size=7.2
text 320 58.9 "B1" left bold size=7.6
arrow 160 38.5 259.4 38.5 navy
circle 270 38.5 8.5 thin fill=cream
text 270 35.7 "2" center bold size=7.2
text 320 35.9 "B2" left bold size=7.6
arrow 159.8 36.6 259.6 17.5 navy
circle 270 15.5 8.5 thin fill=cream
text 270 12.7 "3" center bold size=7.2
text 320 12.9 "B3" left bold size=7.6
text 150 139.9 "2 ways" center size=7.2
text 270 147.9 "3 ways" center size=7.2
text 360 73.9 "2 × 3 = 6" left bold size=8.4
text 360 61.9 "different codes" left size=7.2
:::

:::note Example 10 (Codes)
**Question.** A code has two different letters of the English alphabet followed by three digits. (a) How many codes are possible? (b) How many have only vowels and even digits? (c) How many codes have either 1 letter and 4 digits or 2 letters and 3 digits, with repetition allowed?

**Solution.**

(a) 26 × 25 × 10 × 10 × 10 = **650,000**.

(b) Vowels: 5 × 4. Even digits 0, 2, 4, 6, 8: 5 × 5 × 5. Total = 20 × 125 = **2,500**.

(c) 26 × 10^{4} + 26^{2} × 10^{3} = 260,000 + 676,000 = **936,000** (rule of sum and rule of product).
:::

## 2.3.2 Permutations

A **permutation** is an **arrangement** of objects; the **order matters**.

- Number of arrangements of r objects out of n different ones: **P(n, r) = n!/(n − r)!**
- All n objects: **n!**
- With repetition allowed: **n^{r}**
- n objects, of which n_{1} are alike, n_{2} are alike, …, n_{r} are alike: **n!/(n_{1}! n_{2}! … n_{r}!)**
- **Circular** arrangements of n different objects: **(n − 1)!**

:::note Example 11 (Letters of a word)
**Question.** Consider the arrangements of all the letters of SUCCESS. (a) How many are there? (b) How many have the two Cs together? (c) How many have no two Ss together?

**Solution.** SUCCESS has 7 letters: 3 S, 2 C, 1 U, 1 E.

(a) 7!/(3! 2!) = 5040/12 = **420**.

(b) Take CC as one letter: 6 letters with 3 S: 6!/3! = **120**.

(c) First arrange U, C, C, E: 4!/2! = 12 ways. They make 5 gaps (between the letters and at both ends). Choose 3 gaps for the Ss: C(5, 3) = 10. Total = 12 × 10 = **120**.
:::

:::note Example 12 (Numbers from given digits)
**Question.** How many positive integers n can be formed with the digits 3, 4, 4, 5, 5, 6, 7 if n must be larger than 5,000,000?

**Solution.** n uses all seven digits, and the first digit must be 5, 6 or 7.

First digit 5: the others are 3, 4, 4, 5, 6, 7: 6!/2! = 360.

First digit 6: the others are 3, 4, 4, 5, 5, 7: 6!/(2! 2!) = 180.

First digit 7: the others are 3, 4, 4, 5, 5, 6: 6!/(2! 2!) = 180.

Total = 360 + 180 + 180 = **720**.
:::

:::note Example 13 (Seats at a round table)
**Question.** Six people A, B, C, D, E, F sit at a round table. (a) In how many ways? (b) In how many ways if A, B, C are women, D, E, F are men, and men and women sit alternately?

**Solution.** Arrangements that differ only by a rotation are the same.

(a) (6 − 1)! = 5! = **120**.

(b) Put A on a seat. The seats of the men are then fixed: 3! ways for the men and 2! ways for the other two women: 6 × 2 = **12**.
:::

:::fig Round tables: a rotation does not give a new arrangement
type: draw
size: 460 112.1
circle 75 63.6 20 thin fill=cream
circle 75 97.6 8.5 thin fill=blue
text 75 94.8 "A" center bold size=7.2
circle 104.4 80.6 8.5 thin fill=blue
text 104.4 77.8 "B" center bold size=7.2
circle 104.4 46.6 8.5 thin fill=blue
text 104.4 43.8 "C" center bold size=7.2
circle 75 29.6 8.5 thin fill=blue
text 75 26.8 "D" center bold size=7.2
circle 45.6 46.6 8.5 thin fill=blue
text 45.6 43.8 "E" center bold size=7.2
circle 45.6 80.6 8.5 thin fill=blue
text 45.6 77.8 "F" center bold size=7.2
text 75 7 "arrangement ABCDEF" center size=7
circle 215 63.6 20 thin fill=cream
circle 215 97.6 8.5 thin fill=blue
text 215 94.8 "F" center bold size=7.2
circle 244.4 80.6 8.5 thin fill=blue
text 244.4 77.8 "A" center bold size=7.2
circle 244.4 46.6 8.5 thin fill=blue
text 244.4 43.8 "B" center bold size=7.2
circle 215 29.6 8.5 thin fill=blue
text 215 26.8 "C" center bold size=7.2
circle 185.6 46.6 8.5 thin fill=blue
text 185.6 43.8 "D" center bold size=7.2
circle 185.6 80.6 8.5 thin fill=blue
text 185.6 77.8 "E" center bold size=7.2
text 215 7 "the same, turned by one seat" center size=7
circle 365 63.6 20 thin fill=cream
circle 365 97.6 8.5 thin fill=blue
text 365 94.8 "A" center bold size=7.2
circle 394.4 80.6 8.5 thin fill=pink
text 394.4 77.8 "D" center bold size=7.2
circle 394.4 46.6 8.5 thin fill=blue
text 394.4 43.8 "B" center bold size=7.2
circle 365 29.6 8.5 thin fill=pink
text 365 26.8 "E" center bold size=7.2
circle 335.6 46.6 8.5 thin fill=blue
text 335.6 43.8 "C" center bold size=7.2
circle 335.6 80.6 8.5 thin fill=pink
text 335.6 77.8 "F" center bold size=7.2
text 365 7 "women and men alternately" center size=7
text 145 61 "=" center bold size=13
:::

## 2.3.3 Combinations

A **combination** is a **selection**; the **order does not matter**.

**C(n, r) = n!/(r! (n − r)!)**, and P(n, r) = r! × C(n, r), C(n, r) = C(n, n − r), C(n, 0) = C(n, n) = 1.

| Question to ask | Use |
|---|---|
| Does the order matter? | Permutation |
| Does the order not matter? | Combination |
| "And" between two stages | Multiply |
| "Or" between separate cases | Add |
| "At least one" | Total − none |

:::note Example 14 (A question paper)
**Question.** A student must answer 7 of 10 questions. In how many ways can it be done (a) without a condition, (b) if 3 must be from the first five and 4 from the last five, (c) if at least 3 must be from the first five?

**Solution.**

(a) C(10, 7) = **120**.

(b) C(5, 3) × C(5, 4) = 10 × 5 = **50**.

(c) 3, 4 or 5 from the first five: C(5, 3)C(5, 4) + C(5, 4)C(5, 3) + C(5, 5)C(5, 2) = 50 + 50 + 10 = **110**.
:::

:::note Example 15 (A committee)
**Question.** A committee of 12 is to be selected from 10 men and 10 women. In how many ways if (a) there are 6 men and 6 women, (b) there is an even number of women, (c) there are more women than men?

**Solution.**

(a) C(10, 6) × C(10, 6) = 210 × 210 = **44,100**.

(b) The number of women can be 2, 4, 6, 8, 10: C(10, 10)C(10, 2) + C(10, 8)C(10, 4) + C(10, 6)C(10, 6) + C(10, 4)C(10, 8) + C(10, 2)C(10, 10) = 45 + 9450 + 44100 + 9450 + 45 = **63,090**.

(c) Women 7, 8, 9, 10: C(10, 7)C(10, 5) + C(10, 8)C(10, 4) + C(10, 9)C(10, 3) + C(10, 10)C(10, 2) = 30240 + 9450 + 1200 + 45 = **40,935**.
:::

## 2.3.4 The binomial and the multinomial theorem

**Binomial theorem.** For a positive integer n,

**(x + y)^{n} = Σ C(n, k) x^{k} y^{n−k}, k = 0 to n**

The numbers C(n, k) are the **binomial coefficients**. Putting x = y = 1 gives **C(n, 0) + C(n, 1) + … + C(n, n) = 2^{n}**. Putting x = −1, y = 1 gives C(n, 0) − C(n, 1) + C(n, 2) − … = 0.

**Multinomial theorem.** The coefficient of x_{1}^{a} x_{2}^{b} x_{3}^{c} … in (x_{1} + x_{2} + … + x_{t})^{n} is **n!/(a! b! c! …)**, where a + b + c + … = n.

:::fig Pascal's triangle: each number is the sum of the two numbers above it
type: draw
size: 460 135
text 26 119.4 "n = 0" left size=7
poly 235 115 265 115 265 129 235 129 thin fill=white
text 250 119.3 "1" center size=7.6
text 26 101.4 "n = 1" left size=7
poly 215 97 245 97 245 111 215 111 thin fill=white
text 230 101.3 "1" center size=7.6
poly 255 97 285 97 285 111 255 111 thin fill=white
text 270 101.3 "1" center size=7.6
text 26 83.4 "n = 2" left size=7
poly 195 79 225 79 225 93 195 93 thin fill=white
text 210 83.3 "1" center size=7.6
poly 235 79 265 79 265 93 235 93 thin fill=white
text 250 83.3 "2" center size=7.6
poly 275 79 305 79 305 93 275 93 thin fill=white
text 290 83.3 "1" center size=7.6
text 26 65.4 "n = 3" left size=7
poly 175 61 205 61 205 75 175 75 thin fill=white
text 190 65.3 "1" center size=7.6
poly 215 61 245 61 245 75 215 75 thin fill=white
text 230 65.3 "3" center size=7.6
poly 255 61 285 61 285 75 255 75 thin fill=white
text 270 65.3 "3" center size=7.6
poly 295 61 325 61 325 75 295 75 thin fill=white
text 310 65.3 "1" center size=7.6
text 26 47.4 "n = 4" left size=7
poly 155 43 185 43 185 57 155 57 thin fill=white
text 170 47.3 "1" center size=7.6
poly 195 43 225 43 225 57 195 57 thin fill=pink
text 210 47.3 "4" center bold size=7.6
poly 235 43 265 43 265 57 235 57 thin fill=pink
text 250 47.3 "6" center bold size=7.6
poly 275 43 305 43 305 57 275 57 thin fill=white
text 290 47.3 "4" center size=7.6
poly 315 43 345 43 345 57 315 57 thin fill=white
text 330 47.3 "1" center size=7.6
text 26 29.4 "n = 5" left size=7
poly 135 25 165 25 165 39 135 39 thin fill=white
text 150 29.3 "1" center size=7.6
poly 175 25 205 25 205 39 175 39 thin fill=white
text 190 29.3 "5" center size=7.6
poly 215 25 245 25 245 39 215 39 thin fill=green
text 230 29.3 "10" center bold size=7.6
poly 255 25 285 25 285 39 255 39 thin fill=white
text 270 29.3 "10" center size=7.6
poly 295 25 325 25 325 39 295 39 thin fill=white
text 310 29.3 "5" center size=7.6
poly 335 25 365 25 365 39 335 39 thin fill=white
text 350 29.3 "1" center size=7.6
text 26 11.4 "n = 6" left size=7
poly 115 7 145 7 145 21 115 21 thin fill=white
text 130 11.3 "1" center size=7.6
poly 155 7 185 7 185 21 155 21 thin fill=white
text 170 11.3 "6" center size=7.6
poly 195 7 225 7 225 21 195 21 thin fill=white
text 210 11.3 "15" center size=7.6
poly 235 7 265 7 265 21 235 21 thin fill=white
text 250 11.3 "20" center size=7.6
poly 275 7 305 7 305 21 275 21 thin fill=white
text 290 11.3 "15" center size=7.6
poly 315 7 345 7 345 21 315 21 thin fill=white
text 330 11.3 "6" center size=7.6
poly 355 7 385 7 385 21 355 21 thin fill=white
text 370 11.3 "1" center size=7.6
arrow 224 43 231 39.4 red
arrow 246 43 239 39.4 red
text 376 83.4 "4 + 6 = 10" left bold size=8
text 376 71.4 "C(4, 1) + C(4, 2) = C(5, 2)" left size=6.6
:::

:::note Example 16 (Coefficients)
**Question.** Find the coefficient of (a) x^{9} y^{3} in (2x − 3y)^{12}, (b) x^{5} y^{2} in (x + y)^{7}, (c) a^{2} b^{3} c^{2} d^{5} in (a + 2b − 3c + 2d + 5)^{16}.

**Solution.**

(a) C(12, 9) × 2^{9} × (−3)^{3} = 220 × 512 × (−27) = **−3,041,280**.

(b) C(7, 5) = **21**.

(c) The powers 2 + 3 + 2 + 5 = 12, so the constant 5 has the power 16 − 12 = 4. The coefficient is

[16!/(2! 3! 2! 5! 4!)] × 1^{2} × 2^{3} × (−3)^{2} × 2^{5} × 5^{4}

= 302,702,400 × 8 × 9 × 32 × 625 = **435,891,456,000,000** (about 4.36 × 10^{14}).
:::

:::note Example 17 (Term without x)
**Question.** Find the constant term in (3x^{2} − 2/x)^{15}.

**Solution.** The general term is C(15, k) (3x^{2})^{k} (−2/x)^{15−k}. The power of x is 2k − (15 − k) = 3k − 15 = 0, so k = 5.

Constant term = C(15, 5) × 3^{5} × (−2)^{10} = 3003 × 243 × 1024 = **747,242,496**.
:::

## 2.3.5 Combinations with repetition

We select r objects from n different kinds, **with repetition**; the order does not matter. Write r crosses for the objects and n − 1 bars to separate the kinds. Every arrangement of r crosses and n − 1 bars is one selection. So the number is

**C(n + r − 1, r)**

:::fig Crosses and bars: every arrangement is one selection with repetition
type: draw
size: 460 95
text 40 83 "7 crosses and 3 bars" left bold size=7.2
text 230 83 "solution of x_{1} + x_{2} + x_{3} + x_{4} = 7" left bold size=7.2
line 40 59.6 48 67.6 navy
line 40 67.6 48 59.6 navy
line 54 59.6 62 67.6 navy
line 54 67.6 62 59.6 navy
line 73 54.6 73 72.6 red
line 82 59.6 90 67.6 navy
line 82 67.6 90 59.6 navy
line 96 59.6 104 67.6 navy
line 96 67.6 104 59.6 navy
line 110 59.6 118 67.6 navy
line 110 67.6 118 59.6 navy
line 129 54.6 129 72.6 red
line 143 54.6 143 72.6 red
line 152 59.6 160 67.6 navy
line 152 67.6 160 59.6 navy
line 166 59.6 174 67.6 navy
line 166 67.6 174 59.6 navy
text 230 61 "x_{1} = 2, x_{2} = 3, x_{3} = 0, x_{4} = 2" left size=7.4
line 40 33.6 48 41.6 navy
line 40 41.6 48 33.6 navy
line 59 28.6 59 46.6 red
line 68 33.6 76 41.6 navy
line 68 41.6 76 33.6 navy
line 87 28.6 87 46.6 red
line 96 33.6 104 41.6 navy
line 96 41.6 104 33.6 navy
line 110 33.6 118 41.6 navy
line 110 41.6 118 33.6 navy
line 124 33.6 132 41.6 navy
line 124 41.6 132 33.6 navy
line 138 33.6 146 41.6 navy
line 138 41.6 146 33.6 navy
line 157 28.6 157 46.6 red
line 166 33.6 174 41.6 navy
line 166 41.6 174 33.6 navy
text 230 35 "x_{1} = 1, x_{2} = 1, x_{3} = 4, x_{4} = 1" left size=7.4
text 228 7 "number of solutions = C(10, 7) = C(4 + 7 - 1, 7) = 120" center bold size=7.4
:::

**Three forms of the same question:**

1. The number of ways to select r objects from n kinds with repetition.
2. The number of ways to put r **identical** objects into n **different** boxes.
3. The number of nonnegative integer solutions of **x_{1} + x_{2} + … + x_{n} = r**.

:::note Example 18 (Distributing identical objects)
**Question.** In how many ways can 10 identical marbles be given to 6 different boxes? In how many ways if no box may be empty?

**Solution.** n = 6, r = 10: C(6 + 10 − 1, 10) = C(15, 10) = **3003**.

If no box is empty, put one marble in each box first. The other 4 are free: C(6 + 4 − 1, 4) = C(9, 4) = **126**.
:::

:::note Example 19 (Integer solutions)
**Question.** Find the number of integer solutions of x_{1} + x_{2} + x_{3} + x_{4} = 32 when (a) x_{i} ≥ 0, (b) x_{i} > 0, (c) x_{1}, x_{2} ≥ 5 and x_{3}, x_{4} ≥ 7. (d) How many nonnegative solutions has x_{1} + x_{2} + x_{3} + x_{4} < 10?

**Solution.**

(a) C(4 + 32 − 1, 32) = C(35, 3) = **6545**.

(b) Put y_{i} = x_{i} − 1 ≥ 0: the sum is 28. C(4 + 28 − 1, 28) = C(31, 3) = **4495**.

(c) Take away 5 + 5 + 7 + 7 = 24: the sum is 8. C(4 + 8 − 1, 8) = C(11, 3) = **165**.

(d) Add a new variable x_{5} ≥ 0 for the rest: x_{1} + … + x_{5} = 9. C(5 + 9 − 1, 9) = C(13, 4) = **715**.
:::

:::note Example 20 (Messages with spaces)
**Question.** A message has 12 different symbols. 45 blank spaces are also sent between the symbols, with at least 3 spaces between each two consecutive symbols. In how many ways can the message be sent?

**Solution.** The symbols can be arranged in 12! ways. They have 11 gaps. 3 spaces in each gap use 33 spaces. The other 45 − 33 = 12 spaces are put freely in 11 gaps: C(11 + 12 − 1, 12) = C(22, 12) = 646,646.

Total = **12! × 646,646** ≈ 3.097 × 10^{14}.
:::

:::note Common mistakes in this module
- Leaving out the basis step, or checking n = 1 when the statement starts at another number.
- Assuming S(k + 1) in the proof of S(k + 1). Start from S(k).
- Using permutations when the order does not matter.
- Adding when the stages follow one another ("and"). Then multiply.
- Forgetting that equal letters do not give new arrangements: divide by the factorials.
- Using C(n, r) for identical objects with repetition. The formula is C(n + r − 1, r).
- Forgetting the numbers inside the bracket, such as 2 and −3, in the coefficient of a binomial.
- Counting circular arrangements with n! instead of (n − 1)!.
:::

# 2.4 Practice (with answers)

:::panel
1. Find the number of arrangements of the letters of MISSISSIPPI. **Answer:** 11!/(4! 4! 2!) = 34,650
2. Find F_{10} and L_{6}. **Answer:** 55 and 18
3. How many bit strings have the length 8? **Answer:** 256
4. How many bit strings of length 8 have exactly three 1s? **Answer:** C(8, 3) = 56
5. Find the coefficient of x^{2}y^{2}z^{3} in (x + y + z)^{7}. **Answer:** 210
6. In how many ways can 7 people sit at a round table? **Answer:** 720
7. In how many ways can we buy 12 fruits of 4 kinds? **Answer:** C(15, 12) = 455
8. Find the number of positive integer solutions of x + y + z = 10. **Answer:** C(9, 2) = 36
9. Give a recursive definition of a_{n} = 2n + 3, n ≥ 0. **Answer:** a_{0} = 3, a_{n+1} = a_{n} + 2
10. How many diagonals has a convex polygon with 10 sides? **Answer:** C(10, 2) − 10 = 35
:::

# Quick Revision

:::panel
- Well-ordering: every nonempty set of positive integers has a smallest element.
- Induction: basis + S(k) ⇒ S(k + 1). Strong form: all earlier statements are assumed.
- Fibonacci: 0, 1, 1, 2, 3, 5, 8, …; Lucas: 2, 1, 3, 4, 7, 11, …; L_{n} = F_{n−1} + F_{n+1}.
- Rule of sum: separate cases. Rule of product: stages.
- P(n, r) = n!/(n − r)!; alike objects: n!/(n_{1}! n_{2}! …); circle: (n − 1)!.
- C(n, r) = n!/(r!(n − r)!).
- (x + y)^{n} = Σ C(n, k) x^{k} y^{n−k}; the sum of the coefficients is 2^{n}.
- Multinomial coefficient: n!/(n_{1}! … n_{t}!).
- Repetition: C(n + r − 1, r) = number of solutions of x_{1} + … + x_{n} = r, x_{i} ≥ 0.
- If x_{i} ≥ c, take c away first.
:::

# 2.5 Important Exam Questions

:::panel
1. State the well-ordering principle and the principle of mathematical induction.
2. Prove by induction: 1^{2} + 3^{2} + 5^{2} + … + (2n − 1)^{2} = n(2n − 1)(2n + 1)/3.
3. Prove by induction: 1·2 + 2·3 + 3·4 + … + n(n + 1) = n(n + 1)(n + 2)/3.
4. Prove that 4n < n^{2} − 7 for all n ≥ 6.
5. Prove that every integer n ≥ 24 can be written as a sum of 5s and/or 7s.
6. For the Fibonacci numbers show that F_{0} + F_{1} + … + F_{n} = F_{n+2} − 1.
7. Find an explicit formula for a_{1} = 7, a_{n} = 2a_{n−1} + 1.
8. How many arrangements are there of the letters of SOCIOLOGICAL? In how many are all the vowels together?
9. How many positive integers larger than 5,000,000 can be formed with the digits 3, 4, 4, 5, 5, 6, 7?
10. A woman has 11 close relatives and wants to invite 5 of them. In how many ways if two of them will not come together?
11. State the binomial theorem. Find the coefficient of x^{9}y^{3} in (2x − 3y)^{12}.
12. State the multinomial theorem. Find the coefficient of xyz^{2} in (2x − y − z)^{4}.
13. In how many ways can 10 identical pencils be given to 5 children if each child gets at least one?
14. Find the number of nonnegative integer solutions of x_{1} + x_{2} + x_{3} + x_{4} + x_{5} = 30 with x_{2} ≥ 2 and x_{3} ≥ 4.
:::
