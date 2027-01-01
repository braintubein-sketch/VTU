---
code: 1BMATCS301
subject: Probability, Distributions and Statistics
scheme: VTU 2025 Scheme
module: 1
title: Modular Arithmetic
syllabus: Introduction of modular arithmetic and its applications in computer science and engineering. Introduction to congruences, linear congruences, the remainder theorem, solving polynomials, linear Diophantine equation, system of linear congruences, Euler’s theorem, Wilson’s theorem and Fermat’s little theorem. Applications of congruences: RSA algorithm. (Text: Thomas Koshy, Elementary Number Theory with Applications, 2nd edition)
---

# 1.1 Modular Arithmetic and its Applications

**Modular arithmetic** is the arithmetic of **remainders**. A clock is the simplest example: 5 hours after 9 o'clock it is 2 o'clock, because 9 + 5 = 14 and 14 leaves the remainder 2 when it is divided by 12.

**Division algorithm:** if a is an integer and n a positive integer, there are unique integers q (quotient) and r (remainder) with

**a = qn + r, 0 ≤ r < n**

We write **a mod n = r**. The remainder is never negative: −23 = (−5) × 5 + 2, so −23 mod 5 = 2.

:::fig Arithmetic modulo 12 on a clock, and the residue classes modulo 5
type: draw
size: 460 172
circle 95 87.6 62 thin fill=blue
text 95 132.5 "0" center size=8.4
line 95 149.6 95 145.6 thin
text 120 125.8 "1" center size=8.4
line 126 141.3 124 137.8 thin
text 138.3 107.5 "2" center bold size=8.4
line 148.7 118.6 145.2 116.6 thin
text 145 82.5 "3" center size=8.4
line 157 87.6 153 87.6 thin
text 138.3 57.5 "4" center size=8.4
line 148.7 56.6 145.2 58.6 thin
text 120 39.2 "5" center size=8.4
line 126 33.9 124 37.4 thin
text 95 32.5 "6" center size=8.4
line 95 25.6 95 29.6 thin
text 70 39.2 "7" center size=8.4
line 64 33.9 66 37.4 thin
text 51.7 57.5 "8" center size=8.4
line 41.3 56.6 44.8 58.6 thin
text 45 82.5 "9" center bold size=8.4
line 33 87.6 37 87.6 thin
text 51.7 107.5 "10" center size=8.4
line 41.3 118.6 44.8 116.6 thin
text 70 125.8 "11" center size=8.4
line 64 141.3 66 137.8 thin
pline 59.0 87.6 59.1 90.7 59.5 93.9 60.2 96.9 61.2 99.9 62.4 102.8 63.8 105.6 65.5 108.2 67.4 110.7 69.5 113.1 71.9 115.2 74.4 117.1 77.0 118.8 79.8 120.2 82.7 121.4 85.7 122.4 88.7 123.1 91.9 123.5 95.0 123.6 98.1 123.5 101.3 123.1 104.3 122.4 107.3 121.4 110.2 120.2 113.0 118.8 115.6 117.1 118.1 115.2 120.5 113.1 122.6 110.7 124.5 108.2 red
arrow 122.6 110.7 126.2 105.6 red
text 95 83 "+ 5 hours" center bold size=7.2
text 95 7 "9 + 5 = 14, remainder 2 (mod 12)" center size=7
poly 210 135.6 254 135.6 254 155.6 210 155.6 thin fill=blue
text 232 142.9 "-10" center size=7.6
poly 256 135.6 300 135.6 300 155.6 256 155.6 thin fill=cream
text 278 142.9 "-9" center size=7.6
poly 302 135.6 346 135.6 346 155.6 302 155.6 thin fill=pink
text 324 142.9 "-8" center size=7.6
poly 348 135.6 392 135.6 392 155.6 348 155.6 thin fill=green
text 370 142.9 "-7" center size=7.6
poly 394 135.6 438 135.6 438 155.6 394 155.6 thin fill=lav
text 416 142.9 "-6" center size=7.6
poly 210 113.6 254 113.6 254 133.6 210 133.6 thin fill=blue
text 232 120.9 "-5" center size=7.6
poly 256 113.6 300 113.6 300 133.6 256 133.6 thin fill=cream
text 278 120.9 "-4" center size=7.6
poly 302 113.6 346 113.6 346 133.6 302 133.6 thin fill=pink
text 324 120.9 "-3" center size=7.6
poly 348 113.6 392 113.6 392 133.6 348 133.6 thin fill=green
text 370 120.9 "-2" center size=7.6
poly 394 113.6 438 113.6 438 133.6 394 133.6 thin fill=lav
text 416 120.9 "-1" center size=7.6
poly 210 91.6 254 91.6 254 111.6 210 111.6 thin fill=blue
text 232 98.9 "0" center size=7.6
poly 256 91.6 300 91.6 300 111.6 256 111.6 thin fill=cream
text 278 98.9 "1" center size=7.6
poly 302 91.6 346 91.6 346 111.6 302 111.6 thin fill=pink
text 324 98.9 "2" center size=7.6
poly 348 91.6 392 91.6 392 111.6 348 111.6 thin fill=green
text 370 98.9 "3" center size=7.6
poly 394 91.6 438 91.6 438 111.6 394 111.6 thin fill=lav
text 416 98.9 "4" center size=7.6
poly 210 69.6 254 69.6 254 89.6 210 89.6 thin fill=blue
text 232 76.9 "5" center size=7.6
poly 256 69.6 300 69.6 300 89.6 256 89.6 thin fill=cream
text 278 76.9 "6" center size=7.6
poly 302 69.6 346 69.6 346 89.6 302 89.6 thin fill=pink
text 324 76.9 "7" center size=7.6
poly 348 69.6 392 69.6 392 89.6 348 89.6 thin fill=green
text 370 76.9 "8" center size=7.6
poly 394 69.6 438 69.6 438 89.6 394 89.6 thin fill=lav
text 416 76.9 "9" center size=7.6
poly 210 47.6 254 47.6 254 67.6 210 67.6 thin fill=blue
text 232 54.9 "10" center size=7.6
poly 256 47.6 300 47.6 300 67.6 256 67.6 thin fill=cream
text 278 54.9 "11" center size=7.6
poly 302 47.6 346 47.6 346 67.6 302 67.6 thin fill=pink
text 324 54.9 "12" center size=7.6
poly 348 47.6 392 47.6 392 67.6 348 67.6 thin fill=green
text 370 54.9 "13" center size=7.6
poly 394 47.6 438 47.6 438 67.6 394 67.6 thin fill=lav
text 416 54.9 "14" center size=7.6
text 232 160 "class 0" center bold size=6.8
text 278 160 "class 1" center bold size=6.8
text 324 160 "class 2" center bold size=6.8
text 370 160 "class 3" center bold size=6.8
text 416 160 "class 4" center bold size=6.8
text 324 31 "Numbers in one column are congruent modulo 5" center size=7
:::

**Divisibility:** b divides a (written b | a) if a = bk for some integer k. **gcd(a, b)** is the greatest common divisor. If gcd(a, b) = 1, the numbers are **relatively prime (coprime)**.

**Euclidean algorithm:** gcd(a, b) = gcd(b, a mod b). Repeat until the remainder is 0. The last non-zero remainder is the gcd. Working backwards gives integers x and y with **ax + by = gcd(a, b)**.

## 1.1.1 Applications in computer science and engineering

| Application | How the modulus is used |
|---|---|
| Hash tables | A key k is stored at address k mod m, where m is the size of the table |
| Cryptography | RSA and Diffie–Hellman compute powers modulo a large number |
| Random numbers | x_{k+1} = (a x_{k} + c) mod m gives a pseudo-random sequence |
| Error detection | Check digits of ISBN, bar codes and card numbers; checksums; parity (mod 2) |
| Computer arithmetic | An n-bit register works modulo 2^{n} (overflow) |
| Circular queue | rear = (rear + 1) mod size |
| Calendar | The day of the week repeats modulo 7 |

:::note Example 1 (Hash address, check digit and random numbers)
**Question.** (a) Find the address of the key 45210 in a hash table of size 97. (b) The first 12 digits of an ISBN-13 are 978813175980. The digits are multiplied by 1, 3, 1, 3, … and the total with the check digit must be ≡ 0 (mod 10). Find the check digit. (c) Write the first five numbers after the seed 7 of x_{k+1} = (5x_{k} + 3) mod 16.
**Solution.**
(a) 45210 = 466 × 97 + 8. Address = **8**.
(b) Sum = 9 + 21 + 8 + 24 + 1 + 9 + 1 + 21 + 5 + 27 + 8 + 0 = 134. 134 mod 10 = 4, so the check digit is 10 − 4 = **6**.
(c) 5(7) + 3 = 38 ≡ 6; then 33 ≡ 1; 8; 43 ≡ 11; 58 ≡ 10. Sequence: **6, 1, 8, 11, 10**.
:::

# 1.2 Congruences

Let n be a positive integer. **a is congruent to b modulo n** if n divides a − b:

**a ≡ b (mod n) ⇔ n | (a − b) ⇔ a = b + kn for some integer k**

Also: a ≡ b (mod n) **if and only if** a and b leave the same remainder when divided by n. Examples: 38 ≡ 14 (mod 12), because 38 − 14 = 24. −3 ≡ 4 (mod 7).

## 1.2.1 Properties of congruences

1. **Reflexive:** a ≡ a. **Symmetric:** a ≡ b gives b ≡ a. **Transitive:** a ≡ b and b ≡ c give a ≡ c. So congruence is an **equivalence relation**.
2. If a ≡ b and c ≡ d (mod n), then **a + c ≡ b + d**, **a − c ≡ b − d** and **ac ≡ bd** (mod n).
3. If a ≡ b (mod n), then **a^{k} ≡ b^{k}** (mod n) for every positive integer k.
4. **Cancellation:** if ac ≡ bc (mod n) and gcd(c, n) = d, then **a ≡ b (mod n/d)**. So c can be cancelled without any change only if gcd(c, n) = 1.
5. If a ≡ b (mod m) and a ≡ b (mod n) with gcd(m, n) = 1, then a ≡ b (mod mn).

**Proof of ac ≡ bd:** let a = b + kn and c = d + ln. Then ac = bd + n(bl + dk + kln), so n divides ac − bd. Property 3 follows when this is repeated.

**Proof of cancellation:** n | c(a − b), so n/d divides (c/d)(a − b). As n/d and c/d are coprime, n/d divides a − b.

**Residue classes:** all the integers with the same remainder r modulo n form the class [r]. There are n classes: [0], [1], …, [n − 1]. A set with one number from each class is a **complete residue system**. Example modulo 5: {0, 1, 2, 3, 4} or {−2, −1, 0, 1, 2}.

:::note Example 2 (Remainder of a product)
**Question.** Find the remainder when 175 × 113 × 53 is divided by 11.
**Solution.** 175 ≡ 10 ≡ −1, 113 ≡ 3, 53 ≡ 9 ≡ −2 (mod 11).
Product ≡ (−1)(3)(−2) = 6. The remainder is **6**.
:::

:::note Example 3 (Sum of factorials)
**Question.** Find the remainder when 1! + 2! + 3! + … + 100! is divided by 12.
**Solution.** 4! = 24 ≡ 0 (mod 12). Every later factorial contains 4!, so it is also ≡ 0.
The sum ≡ 1! + 2! + 3! = 1 + 2 + 6 = **9**.
:::

:::note Example 4 (Last digit)
**Question.** Find the last digit of 7^{2026}.
**Solution.** The last digit is the remainder modulo 10. 7^{2} = 49 ≡ −1, so 7^{4} ≡ 1 (mod 10).
2026 = 4 × 506 + 2. So 7^{2026} ≡ (1)^{506} × 7^{2} ≡ 49 ≡ 9. The last digit is **9**.
:::

:::note Example 5 (Divisibility of a large number)
**Question.** Show that 2^{23} − 1 is divisible by 47.
**Solution.** 2^{6} = 64 ≡ 17. 2^{12} ≡ 17^{2} = 289 ≡ 7 (289 − 282). 2^{18} ≡ 7 × 17 = 119 ≡ 25.
2^{23} = 2^{18} × 2^{5} ≡ 25 × 32 = 800 = 17 × 47 + 1 ≡ 1.
So 2^{23} − 1 ≡ 0 (mod 47). **Proved.**
:::

**Divisibility tests:** 10 ≡ 1 (mod 9), so a number is congruent to the **sum of its digits** modulo 9. 10 ≡ −1 (mod 11), so modulo 11 the digits are added with alternate signs, starting from the units digit. Example: 7361946 has the digit sum 36, so it is divisible by 9.

## 1.2.2 Powers by repeated squaring

To find a^{k} mod n, write k in binary. Square again and again, and multiply the powers that are needed. A computer needs only about 2 log_{2} k multiplications.

:::note Example 6 (Repeated squaring)
**Question.** Find 3^{37} mod 50.
**Solution.** 37 = 32 + 4 + 1.

| Power | 3^{1} | 3^{2} | 3^{4} | 3^{8} | 3^{16} | 3^{32} |
|---|---|---|---|---|---|---|
| mod 50 | 3 | 9 | 31 | 11 | 21 | 41 |

3^{37} ≡ 41 × 31 × 3 = 3813 ≡ **13** (mod 50).
:::

# 1.3 Linear Congruences

A congruence **ax ≡ b (mod n)** with an unknown integer x is a **linear congruence**. Two solutions that are congruent modulo n are counted as one.

**Theorem:** let d = gcd(a, n).

1. If d does **not** divide b, there is **no solution**.
2. If d divides b, there are exactly **d incongruent solutions** modulo n: x_{0}, x_{0} + n/d, x_{0} + 2n/d, …, x_{0} + (d − 1)n/d.

**Reason:** ax ≡ b (mod n) means ax − ny = b for some y. The left side is always a multiple of d, so d must divide b. When d | b, divide by d: (a/d)x ≡ b/d (mod n/d). Now gcd(a/d, n/d) = 1, so there is one solution modulo n/d. It gives d solutions modulo n.

:::fig Solving the linear congruence ax ≡ b (mod n)
type: draw
size: 460 108
poly 10 60 114 60 114 96 10 96 thin fill=blue
text 62 79.7 "ax ≡ b (mod n)" center size=7.2
text 62 71.1 "find d = gcd(a, n)" center size=7.2
arrow 114 78 150 78 navy
poly 150 78 194 102 238 78 194 54 thin fill=cream
text 194 72.9 "d divides b?" center bold size=6.8
arrow 194 54 194 34 navy
text 199 39.4 "no" left size=7
poly 148 13 240 13 240 33 148 33 thin fill=pink
text 194 20.4 "no solution" center size=7.2
arrow 238 78 278 78 navy
text 257 79.9 "yes" center size=7
poly 278 60 402 60 402 96 278 96 thin fill=cream
text 340 79.7 "divide by d: one root x" center size=7.2
text 340 71.1 "modulo n/d" center size=7.2
arrow 340 60 340 42 navy
poly 247 7 433 7 433 41 247 41 thin fill=green
text 340 25.7 "d roots modulo n:" center size=7.2
text 340 17.1 "x, x + n/d, x + 2n/d, …" center size=7.2
:::

**Inverse:** if gcd(a, n) = 1, the solution of ax ≡ 1 (mod n) is the **multiplicative inverse a^{−1}** of a modulo n. Then ax ≡ b has the solution **x ≡ a^{−1}b (mod n)**.

:::note Example 7 (d solutions)
**Question.** Solve 14x ≡ 12 (mod 18).
**Solution.** d = gcd(14, 18) = 2, and 2 | 12. So there are 2 solutions.
Divide by 2: 7x ≡ 6 (mod 9). The inverse of 7 is 4, because 28 ≡ 1 (mod 9).
x ≡ 24 ≡ 6 (mod 9). Solutions modulo 18: x ≡ **6, 15**.
Check: 14 × 6 = 84 = 4 × 18 + 12. ✓
:::

:::note Example 8 (How many solutions?)
**Question.** Find all the solutions of (a) 6x ≡ 15 (mod 21), (b) 6x ≡ 5 (mod 9).
**Solution.** (a) d = gcd(6, 21) = 3 and 3 | 15. Divide: 2x ≡ 5 ≡ 12 (mod 7), so x ≡ 6 (mod 7). Solutions: x ≡ **6, 13, 20** (mod 21).
(b) d = gcd(6, 9) = 3, but 3 does not divide 5. **No solution.**
:::

:::note Example 9 (Inverse by the Euclidean algorithm)
**Question.** Find the inverse of 19 modulo 140. Hence solve 19x ≡ 4 (mod 140).
**Solution.** 140 = 7 × 19 + 7; 19 = 2 × 7 + 5; 7 = 5 + 2; 5 = 2 × 2 + 1.
Backwards: 1 = 5 − 2 × 2 = 5 − 2(7 − 5) = 3 × 5 − 2 × 7 = 3(19 − 2 × 7) − 2 × 7 = 3 × 19 − 8 × 7
= 3 × 19 − 8(140 − 7 × 19) = **59** × 19 − 8 × 140.
So 19^{−1} ≡ **59** (mod 140).
x ≡ 59 × 4 = 236 ≡ **96** (mod 140). Check: 19 × 96 = 1824 = 13 × 140 + 4. ✓
:::

# 1.4 The Remainder Theorem (Chinese Remainder Theorem)

**Theorem:** let n_{1}, n_{2}, …, n_{k} be positive integers that are **relatively prime in pairs**. Then the system

**x ≡ a_{1} (mod n_{1}), x ≡ a_{2} (mod n_{2}), …, x ≡ a_{k} (mod n_{k})**

has a solution, and it is **unique modulo N = n_{1}n_{2} … n_{k}**.

**Construction (proof):** let N_{i} = N/n_{i}. As gcd(N_{i}, n_{i}) = 1, there is an inverse y_{i} with N_{i}y_{i} ≡ 1 (mod n_{i}). Put

**x = a_{1}N_{1}y_{1} + a_{2}N_{2}y_{2} + … + a_{k}N_{k}y_{k}**

Modulo n_{1} all the terms except the first are 0, because N_{2}, N_{3}, … contain n_{1}. The first term is a_{1} × 1. So x ≡ a_{1} (mod n_{1}), and the same is true for the others.

**Unique:** if x and z are both solutions, each n_{i} divides x − z. They are coprime in pairs, so N divides x − z. Hence x ≡ z (mod N).

:::fig The remainder theorem: each term is right for its own modulus and 0 for the others
type: draw
size: 460 142
poly 10 112 106 112 106 136 10 136 thin fill=blue
text 58 121.3 "x ≡ 2 (mod 3)" center size=7.4
arrow 106 124 136 124 navy
poly 137 112 263 112 263 136 137 136 thin fill=blue
text 200 121.4 "105/3 = 35, inverse 2" center size=7.2
arrow 263 124 293 124 navy
poly 294 112 386 112 386 136 294 136 thin fill=blue
text 340 121.4 "2 × 35 × 2 = 140" center size=7.2
poly 10 76 106 76 106 100 10 100 thin fill=cream
text 58 85.3 "x ≡ 3 (mod 5)" center size=7.4
arrow 106 88 136 88 navy
poly 137 76 263 76 263 100 137 100 thin fill=cream
text 200 85.4 "105/5 = 21, inverse 1" center size=7.2
arrow 263 88 293 88 navy
poly 294 76 386 76 386 100 294 100 thin fill=cream
text 340 85.4 "3 × 21 × 1 = 63" center size=7.2
poly 10 40 106 40 106 64 10 64 thin fill=pink
text 58 49.3 "x ≡ 2 (mod 7)" center size=7.4
arrow 106 52 136 52 navy
poly 137 40 263 40 263 64 137 64 thin fill=pink
text 200 49.4 "105/7 = 15, inverse 1" center size=7.2
arrow 263 52 293 52 navy
poly 294 40 386 40 386 64 294 64 thin fill=pink
text 340 49.4 "2 × 15 × 1 = 30" center size=7.2
line 386 124 408 124 navy
line 386 88 408 88 navy
line 386 52 408 52 navy
line 408 124 408 18 navy
arrow 408 18 346 18 navy
poly 134 7 346 7 346 29 134 29 thin fill=green
text 240 15.3 "sum 233 ≡ 23 (mod 105)" center size=7.6
:::

:::note Example 10 (Sun Tzu's problem)
**Question.** Find the least positive integer that leaves the remainders 2, 3, 2 when it is divided by 3, 5, 7.
**Solution.** N = 105.

| a_{i} | n_{i} | N_{i} | N_{i} mod n_{i} | y_{i} | a_{i}N_{i}y_{i} |
|---|---|---|---|---|---|
| 2 | 3 | 35 | 2 | 2 | 140 |
| 3 | 5 | 21 | 1 | 1 | 63 |
| 2 | 7 | 15 | 1 | 1 | 30 |

x = 140 + 63 + 30 = 233 ≡ 233 − 210 = **23** (mod 105).
Check: 23 = 7 × 3 + 2 = 4 × 5 + 3 = 3 × 7 + 2. ✓
:::

:::note Example 11 (Larger moduli)
**Question.** Solve x ≡ 5 (mod 6), x ≡ 4 (mod 11), x ≡ 3 (mod 17).
**Solution.** N = 6 × 11 × 17 = 1122. N_{1} = 187, N_{2} = 102, N_{3} = 66.
187 ≡ 1 (mod 6): y_{1} = 1. 102 ≡ 3 (mod 11): y_{2} = 4. 66 ≡ 15 (mod 17): y_{3} = 8 (15 × 8 = 120 = 7 × 17 + 1).
x = 5(187)(1) + 4(102)(4) + 3(66)(8) = 935 + 1632 + 1584 = 4151.
4151 − 3 × 1122 = 785. So x ≡ **785** (mod 1122).
:::

:::note Example 12 (Students in rows)
**Question.** When the students of a class stand in rows of 3, one is left over. In rows of 4, two are left over, and in rows of 5, three are left over. Find the least number of students, by substitution.
**Solution.** x ≡ 1 (mod 3), x ≡ 2 (mod 4), x ≡ 3 (mod 5).
From the first, x = 3s + 1. In the second: 3s + 1 ≡ 2, so 3s ≡ 1 and s ≡ 3 (mod 4). s = 4t + 3 gives x = 12t + 10.
In the third: 12t + 10 ≡ 3 (mod 5), so 2t ≡ 3 ≡ 8 and t ≡ 4 (mod 5). x = 12(5u + 4) + 10 = 60u + 58.
The least number is **58**. (In every case 2 students are missing: x ≡ −2 (mod 60).)
:::

**If the moduli are not coprime:** the system x ≡ a (mod m), x ≡ b (mod n) has a solution **only if gcd(m, n) divides a − b**. The solution is then unique modulo lcm(m, n).

- x ≡ 5 (mod 12), x ≡ 17 (mod 18): gcd = 6 divides 12. Solution: x ≡ 17 (mod 36).
- x ≡ 1 (mod 4), x ≡ 2 (mod 6): gcd = 2 does not divide 1. No solution.

**Use in computing:** a large number can be stored as its remainders by several small moduli. Addition and multiplication can then be done on the small numbers in parallel. RSA decryption with this theorem is about four times faster.

# 1.5 Solving Polynomial Congruences

A **polynomial congruence** is f(x) ≡ 0 (mod n), where f(x) has integer coefficients. If a ≡ b (mod n), then f(a) ≡ f(b), so it is enough to test one number from each residue class.

1. **Small modulus:** try x = 0, 1, …, n − 1.
2. **Composite modulus n = n_{1}n_{2} (coprime):** solve f(x) ≡ 0 for each factor. Then join each pair of roots by the remainder theorem. The number of solutions is the **product** of the numbers of solutions.
3. **Prime power p^{k}:** start with a root modulo p and **lift** it to p^{2}, p^{3}, …: put x = r + p^{j}t and find t.

If p is a prime, a polynomial of degree m has **at most m roots** modulo p (Lagrange), when p does not divide the leading coefficient.

:::note Example 13 (Composite modulus)
**Question.** Solve x^{2} + 3x + 2 ≡ 0 (mod 15).
**Solution.** f(x) = (x + 1)(x + 2).
Modulo 3: x ≡ 2, 1. Modulo 5: x ≡ 4, 3.
Join the roots: (2, 4) gives 14; (2, 3) gives 8; (1, 4) gives 4; (1, 3) gives 13.
Solutions: x ≡ **4, 8, 13, 14** (mod 15). A quadratic can have more than two roots if the modulus is not prime.
:::

:::note Example 14 (Prime power)
**Question.** Solve f(x) = x^{2} + x + 7 ≡ 0 (mod 27).
**Solution.** **Modulo 3:** f(0) = 7 ≡ 1, f(1) = 9 ≡ 0, f(2) = 13 ≡ 1. So x ≡ 1 (mod 3).
**Modulo 9:** test x = 1, 4, 7: f(1) = 9, f(4) = 27, f(7) = 63. All are ≡ 0 (mod 9).
**Modulo 27:** lift each root: x = 1 + 9t, 4 + 9t, 7 + 9t.
f(1) = 9, f(10) = 117 ≡ 9, f(19) = 387 ≡ 9: no root.
f(4) = 27 ≡ 0, f(13) = 189 ≡ 0, f(22) = 513 ≡ 0: three roots.
f(7) = 63 ≡ 9, f(16) = 279 ≡ 9, f(25) = 657 ≡ 9: no root.
Solutions: x ≡ **4, 13, 22** (mod 27).
:::

:::note Example 15 (No solution)
**Question.** Solve x^{3} + 5x + 1 ≡ 0 (mod 27).
**Solution.** A root modulo 27 is also a root modulo 3. f(0) = 1, f(1) = 7 ≡ 1, f(2) = 19 ≡ 1 (mod 3).
There is no root modulo 3, so there is **no solution** modulo 27.
:::

# 1.6 Linear Diophantine Equations

An equation that is to be solved in **integers** is called a **Diophantine equation** (after Diophantus of Alexandria). The linear equation in two unknowns is

**ax + by = c**

**Theorem:** let d = gcd(a, b). The equation has a solution **if and only if d divides c**. If (x_{0}, y_{0}) is one solution, all the solutions are

**x = x_{0} + (b/d)t, y = y_{0} − (a/d)t, where t is any integer**

**Proof:** if (x, y) is a solution, d divides ax + by = c. In the other direction, let c = dk. The Euclidean algorithm gives ar + bs = d, so a(rk) + b(sk) = c: a solution. If (x, y) is another solution, a(x − x_{0}) = b(y_{0} − y). Divide by d: as a/d and b/d are coprime, b/d divides x − x_{0}. So x − x_{0} = (b/d)t and y_{0} − y = (a/d)t.

**Link with congruences:** ax + by = c is the same as ax ≡ c (mod b).

:::note Example 16 (General solution)
**Question.** Find the general solution of 70x + 112y = 168.
**Solution.** 112 = 70 + 42; 70 = 42 + 28; 42 = 28 + 14; 28 = 2 × 14. So d = 14, and 168 = 14 × 12.
14 = 42 − 28 = 42 − (70 − 42) = 2 × 42 − 70 = 2(112 − 70) − 70 = 2 × 112 − 3 × 70.
Multiply by 12: 70(−36) + 112(24) = 168. So x_{0} = −36, y_{0} = 24.
b/d = 8 and a/d = 5: **x = −36 + 8t, y = 24 − 5t**.
For t = 5: x = 4, y = −1. Check: 280 − 112 = 168. ✓
:::

:::note Example 17 (Positive solutions)
**Question.** A customer spends ₹1000 on books at ₹172 and pens at ₹20. How many of each are bought?
**Solution.** 172x + 20y = 1000. 172 = 8 × 20 + 12; 20 = 12 + 8; 12 = 8 + 4. d = 4 divides 1000.
4 = 12 − 8 = 2 × 12 − 20 = 2(172 − 8 × 20) − 20 = 2 × 172 − 17 × 20.
Multiply by 250: x_{0} = 500, y_{0} = −4250. General solution: x = 500 + 5t, y = −4250 − 43t.
x > 0 gives t > −100; y > 0 gives t < −98.8. So t = −99: x = 5, y = 7.
**5 books and 7 pens.** Check: 860 + 140 = 1000. ✓
:::

:::note Example 18 (Several solutions, or none)
**Question.** (a) In how many ways can exactly ₹500 be spent on chocolates at ₹20 and ₹35? (b) Is 24x + 18y = 1000 solvable in integers?
**Solution.** (a) 20x + 35y = 500, that is 4x + 7y = 100. One solution is x = 25, y = 0. General solution: x = 25 − 7t, y = 4t. Non-negative for t = 0, 1, 2, 3.
(x, y) = (25, 0), (18, 4), (11, 8), (4, 12): **4 ways**.
(b) gcd(24, 18) = 6 does not divide 1000. **No solution.**
:::

:::fig The non-negative integer solutions are the marked points of the line
type: draw
size: 460 153.6
arrow 50 21.6 420 21.6 navy
arrow 62 11.6 62 147.6 navy
text 424 16 "x" left size=7.6
text 54 141 "y" center size=7.6
line 128 21.6 128 18.6 thin
text 128 7 "5" center size=6.8
line 194 21.6 194 18.6 thin
text 194 7 "10" center size=6.8
line 260 21.6 260 18.6 thin
text 260 7 "15" center size=6.8
line 326 21.6 326 18.6 thin
text 326 7 "20" center size=6.8
line 392 21.6 392 18.6 thin
text 392 7 "25" center size=6.8
line 62 61.6 59 61.6 thin
text 56 56.5 "5" right size=6.8
line 62 101.6 59 101.6 thin
text 56 96.5 "10" right size=6.8
pline 62.0 135.9 392.0 21.6 red
circle 114.8 117.6 3 thin fill=gold
text 121.8 120 "(4, 12)" left bold size=7.2
circle 207.2 85.6 3 thin fill=gold
text 214.2 88 "(11, 8)" left bold size=7.2
circle 299.6 53.6 3 thin fill=gold
text 306.6 56 "(18, 4)" left bold size=7.2
circle 392 21.6 3 thin fill=gold
text 390 28 "(25, 0)" left bold size=7.2
text 300 121 "4x + 7y = 100" center bold size=8
text 300 108 "x goes up by 7, y goes down by 4" center size=7
:::

# 1.7 Systems of Linear Congruences

For two unknowns we have

**ax + by ≡ e (mod n), cx + dy ≡ f (mod n)**

Let **Δ = ad − bc**. If **gcd(Δ, n) = 1**, the system has a **unique solution** modulo n:

**x ≡ Δ^{−1}(de − bf), y ≡ Δ^{−1}(af − ce) (mod n)**

This is Cramer's rule with the inverse of Δ in place of 1/Δ. The congruences can also be solved by elimination.

:::note Example 19 (Cramer's rule)
**Question.** Solve 7x + 3y ≡ 10 (mod 16), 2x + 5y ≡ 9 (mod 16).
**Solution.** Δ = 7 × 5 − 3 × 2 = 29 ≡ 13. gcd(13, 16) = 1, so there is a unique solution.
13 × 5 = 65 ≡ 1, so Δ^{−1} = 5.
x ≡ 5(5 × 10 − 3 × 9) = 5 × 23 = 115 ≡ **3**.
y ≡ 5(7 × 9 − 2 × 10) = 5 × 43 = 215 ≡ **7**.
Check: 21 + 21 = 42 ≡ 10 and 6 + 35 = 41 ≡ 9. ✓
:::

:::note Example 20 (Elimination)
**Question.** Solve 2x + 6y ≡ 1 (mod 7), 4x + 3y ≡ 2 (mod 7).
**Solution.** Double the first: 4x + 12y ≡ 2. Subtract the second: 9y ≡ 0, so 2y ≡ 0 and y ≡ 0.
Then 2x ≡ 1 ≡ 8, so x ≡ 4. Solution: **x ≡ 4, y ≡ 0** (mod 7).
:::

# 1.8 Fermat's Little Theorem

**Theorem:** if p is a prime and p does not divide a, then

**a^{p−1} ≡ 1 (mod p)**

**Proof:** take the numbers a, 2a, 3a, …, (p − 1)a. None of them is divisible by p. No two are congruent: ia ≡ ja gives i ≡ j, because a can be cancelled. So their remainders are 1, 2, …, p − 1 in some order. Multiply all of them:

a × 2a × 3a × … × (p − 1)a ≡ 1 × 2 × 3 × … × (p − 1) (mod p)

a^{p−1}(p − 1)! ≡ (p − 1)! (mod p)

p does not divide (p − 1)!, so it can be cancelled: **a^{p−1} ≡ 1 (mod p)**.

:::fig Multiplication by 3 only changes the order of 1, 2, …, 6 modulo 7
type: draw
size: 460 87
poly 130 59 170 59 170 81 130 81 thin fill=blue
text 150 67.1 "1" center size=8
poly 130 7 170 7 170 29 130 29 thin fill=green
text 150 15.1 "3" center size=8
arrow 150 59 150 29 navy
poly 178 59 218 59 218 81 178 81 thin fill=blue
text 198 67.1 "2" center size=8
poly 178 7 218 7 218 29 178 29 thin fill=green
text 198 15.1 "6" center size=8
arrow 198 59 198 29 navy
poly 226 59 266 59 266 81 226 81 thin fill=blue
text 246 67.1 "3" center size=8
poly 226 7 266 7 266 29 226 29 thin fill=green
text 246 15.1 "2" center size=8
arrow 246 59 246 29 navy
poly 274 59 314 59 314 81 274 81 thin fill=blue
text 294 67.1 "4" center size=8
poly 274 7 314 7 314 29 274 29 thin fill=green
text 294 15.1 "5" center size=8
arrow 294 59 294 29 navy
poly 322 59 362 59 362 81 322 81 thin fill=blue
text 342 67.1 "5" center size=8
poly 322 7 362 7 362 29 322 29 thin fill=green
text 342 15.1 "1" center size=8
arrow 342 59 342 29 navy
poly 370 59 410 59 410 81 370 81 thin fill=blue
text 390 67.1 "6" center size=8
poly 370 7 410 7 410 29 370 29 thin fill=green
text 390 15.1 "4" center size=8
arrow 390 59 390 29 navy
text 118 64.9 "a" right bold size=7.6
text 118 12.9 "3a mod 7" right bold size=7.6
text 118 38.4 "times 3" right size=7
:::

**Results from it:**

- **a^{p} ≡ a (mod p)** for every integer a.
- The inverse of a modulo p is **a^{p−2}**. So ax ≡ b (mod p) has the solution x ≡ a^{p−2}b.
- **Primality test:** if a^{n−1} is not ≡ 1 (mod n), then n is certainly composite. The converse is false: 2^{340} ≡ 1 (mod 341), but 341 = 11 × 31. Such a number is called a **pseudoprime**.

:::note Example 21 (Large powers)
**Question.** Find the remainder when (a) 3^{1000} is divided by 7, (b) 24^{1947} is divided by 17.
**Solution.** (a) 3^{6} ≡ 1 (mod 7). 1000 = 6 × 166 + 4. So 3^{1000} ≡ 3^{4} = 81 ≡ **4**.
(b) 24 ≡ 7 (mod 17), and 7^{16} ≡ 1. 1947 = 16 × 121 + 11. So 24^{1947} ≡ 7^{11}.
7^{2} = 49 ≡ −2; 7^{4} ≡ 4; 7^{8} ≡ 16 ≡ −1. 7^{11} = 7^{8} × 7^{2} × 7 ≡ (−1)(−2)(7) = **14**.
:::

:::note Example 22 (Linear congruence by Fermat's theorem)
**Question.** Solve 12x ≡ 6 (mod 7).
**Solution.** 12 ≡ 5, so 5x ≡ 6 (mod 7). The inverse of 5 is 5^{7−2} = 5^{5}.
5^{2} = 25 ≡ 4, 5^{4} ≡ 16 ≡ 2, 5^{5} ≡ 10 ≡ 3.
x ≡ 3 × 6 = 18 ≡ **4** (mod 7). Check: 12 × 4 = 48 = 6 × 7 + 6. ✓
:::

# 1.9 Wilson's Theorem

**Theorem:** if p is a prime, then

**(p − 1)! ≡ −1 (mod p)**

**Proof:** for p = 2 and p = 3 it is clear. Let p > 3. Each of the numbers 1, 2, …, p − 1 has an inverse modulo p in the same list. A number is its own inverse only if a^{2} ≡ 1, that is p | (a − 1)(a + 1), so a = 1 or a = p − 1. The other numbers 2, 3, …, p − 2 form (p − 3)/2 pairs, and the product of each pair is ≡ 1. Hence

(p − 1)! ≡ 1 × (1 × 1 × … × 1) × (p − 1) ≡ p − 1 ≡ **−1 (mod p)**

:::fig Wilson’s theorem for p = 11: every number except 1 and 10 has a partner
type: draw
size: 460 119.6
poly 25 46.6 55 46.6 55 68.6 25 68.6 thin fill=grey
text 40 54.7 "1" center size=8
poly 67 46.6 97 46.6 97 68.6 67 68.6 thin fill=blue
text 82 54.7 "2" center size=8
poly 109 46.6 139 46.6 139 68.6 109 68.6 thin fill=cream
text 124 54.7 "3" center size=8
poly 151 46.6 181 46.6 181 68.6 151 68.6 thin fill=cream
text 166 54.7 "4" center size=8
poly 193 46.6 223 46.6 223 68.6 193 68.6 thin fill=pink
text 208 54.7 "5" center size=8
poly 235 46.6 265 46.6 265 68.6 235 68.6 thin fill=blue
text 250 54.7 "6" center size=8
poly 277 46.6 307 46.6 307 68.6 277 68.6 thin fill=green
text 292 54.7 "7" center size=8
poly 319 46.6 349 46.6 349 68.6 319 68.6 thin fill=green
text 334 54.7 "8" center size=8
poly 361 46.6 391 46.6 391 68.6 361 68.6 thin fill=pink
text 376 54.7 "9" center size=8
poly 403 46.6 433 46.6 433 68.6 403 68.6 thin fill=grey
text 418 54.7 "10" center size=8
pline 82.0 69.6 82.5 74.2 83.8 78.7 86.1 83.2 89.3 87.5 93.3 91.6 98.0 95.5 103.6 99 109.8 102.3 116.6 105.2 124.0 107.7 131.8 109.8 140.0 111.4 148.5 112.6 157.2 113.4 166.0 113.6 174.8 113.4 183.5 112.6 192.0 111.4 200.2 109.8 208.0 107.7 215.4 105.2 222.2 102.3 228.4 99 234.0 95.5 238.7 91.6 242.7 87.5 245.9 83.2 248.2 78.7 249.5 74.2 250.0 69.6 navy
pline 124.0 69.6 124.1 71.1 124.5 72.5 125.0 73.9 125.8 75.3 126.8 76.6 128.0 77.8 129.4 79 130.9 80 132.7 80.9 134.5 81.7 136.5 82.4 138.5 82.9 140.6 83.3 142.8 83.5 145.0 83.6 147.2 83.5 149.4 83.3 151.5 82.9 153.5 82.4 155.5 81.7 157.3 80.9 159.1 80 160.6 79 162.0 77.8 163.2 76.6 164.2 75.3 165.0 73.9 165.5 72.5 165.9 71.1 166.0 69.6 navy
pline 208.0 69.6 208.5 74.2 209.8 78.7 212.1 83.2 215.3 87.5 219.3 91.6 224.0 95.5 229.6 99 235.8 102.3 242.6 105.2 250.0 107.7 257.8 109.8 266.0 111.4 274.5 112.6 283.2 113.4 292.0 113.6 300.8 113.4 309.5 112.6 318.0 111.4 326.2 109.8 334.0 107.7 341.4 105.2 348.2 102.3 354.4 99 360.0 95.5 364.7 91.6 368.7 87.5 371.9 83.2 374.2 78.7 375.5 74.2 376.0 69.6 navy
pline 292.0 69.6 292.1 71.1 292.5 72.5 293.0 73.9 293.8 75.3 294.8 76.6 296.0 77.8 297.4 79 298.9 80 300.7 80.9 302.5 81.7 304.5 82.4 306.5 82.9 308.6 83.3 310.8 83.5 313.0 83.6 315.2 83.5 317.4 83.3 319.5 82.9 321.5 82.4 323.5 81.7 325.3 80.9 327.1 80 328.6 79 330.0 77.8 331.2 76.6 332.2 75.3 333.0 73.9 333.5 72.5 333.9 71.1 334.0 69.6 navy
text 225 25 "2 × 6 ≡ 3 × 4 ≡ 5 × 9 ≡ 7 × 8 ≡ 1 (mod 11)" center size=7.6
text 225 7 "10! ≡ 1 × 1 × 1 × 1 × 1 × 10 ≡ −1 (mod 11)" center bold size=7.6
:::

**Converse:** if (n − 1)! ≡ −1 (mod n) and n > 1, then n is a prime. (If n were composite, a divisor d of n with 1 < d < n would divide (n − 1)! and also (n − 1)! + 1, so d would divide 1.) So the theorem is a **test for primes**, but it is too slow in practice, because of the large factorial.

:::note Example 23 (Remainder of a factorial)
**Question.** Find the remainder when 14! is divided by 17.
**Solution.** 17 is prime: 16! ≡ −1 (mod 17). 16! = 16 × 15 × 14! ≡ (−1)(−2) × 14! = 2 × 14!.
So 2 × 14! ≡ −1 ≡ 16, and 14! ≡ **8** (mod 17).
:::

:::note Example 24 (Divisibility)
**Question.** Show that 4(29)! + 5! is divisible by 31.
**Solution.** 30! ≡ −1 (mod 31), and 30! = 30 × 29! ≡ (−1) × 29!. So 29! ≡ 1.
4(29)! + 5! ≡ 4 + 120 = 124 = 4 × 31 ≡ 0 (mod 31). **Proved.**
:::

# 1.10 Euler's Theorem

**Euler's phi function φ(n)** is the number of positive integers not greater than n that are relatively prime to n. Example: φ(12) = 4, because only 1, 5, 7, 11 are coprime to 12.

- If p is a prime, **φ(p) = p − 1** and **φ(p^{k}) = p^{k} − p^{k−1}**.
- If gcd(m, n) = 1, **φ(mn) = φ(m)φ(n)**.
- If n has the prime factors p_{1}, p_{2}, …, p_{r}: **φ(n) = n(1 − 1/p_{1})(1 − 1/p_{2}) … (1 − 1/p_{r})**.

**Theorem:** if gcd(a, n) = 1, then

**a^{φ(n)} ≡ 1 (mod n)**

**Proof:** let r_{1}, r_{2}, …, r_{k} be the k = φ(n) positive integers less than n that are coprime to n. Then ar_{1}, ar_{2}, …, ar_{k} are also coprime to n, and no two of them are congruent. So they are ≡ r_{1}, r_{2}, …, r_{k} in some order. Multiply all: a^{k} r_{1}r_{2} … r_{k} ≡ r_{1}r_{2} … r_{k} (mod n). The product is coprime to n and can be cancelled, so a^{k} ≡ 1.

If n = p is a prime, φ(p) = p − 1 and we get **Fermat's theorem**. So Euler's theorem is its generalization.

:::note Example 25 (The phi function)
**Question.** Find φ(360) and φ(1000).
**Solution.** 360 = 2^{3} × 3^{2} × 5: φ = 360 × (1/2) × (2/3) × (4/5) = **96**.
1000 = 2^{3} × 5^{3}: φ = 1000 × (1/2) × (4/5) = **400**.
:::

:::note Example 26 (Powers with a composite modulus)
**Question.** Find (a) the last three digits of 3^{402}, (b) the remainder when 245^{1040} is divided by 18.
**Solution.** (a) φ(1000) = 400 and gcd(3, 1000) = 1, so 3^{400} ≡ 1. 3^{402} ≡ 3^{2} = 9. The last three digits are **009**.
(b) 245 = 13 × 18 + 11 ≡ 11. φ(18) = 18 × (1/2) × (2/3) = 6. 1040 = 6 × 173 + 2. So 245^{1040} ≡ 11^{2} = 121 ≡ **13**.
:::

:::note Example 27 (Linear congruence by Euler's theorem)
**Question.** Solve 35x ≡ 47 (mod 24).
**Solution.** 11x ≡ 23 (mod 24). gcd(11, 24) = 1, and φ(24) = 8. So 11^{−1} ≡ 11^{7}.
11^{2} = 121 ≡ 1, so 11^{7} ≡ 11. x ≡ 11 × 23 = 253 ≡ **13** (mod 24).
:::

| Point | Fermat | Euler | Wilson |
|---|---|---|---|
| Statement | a^{p−1} ≡ 1 (mod p) | a^{φ(n)} ≡ 1 (mod n) | (p − 1)! ≡ −1 (mod p) |
| Modulus | Prime p | Any n > 1 | Prime p |
| Condition | p does not divide a | gcd(a, n) = 1 | None |
| Converse | False (pseudoprimes) | – | True |
| Used for | Powers, inverses | Powers, RSA | Factorials |

# 1.11 Application of Congruences: the RSA Algorithm

**RSA** was published by Rivest, Shamir and Adleman in 1978. It is a **public-key cryptosystem**: everybody knows the key for encryption, but only the receiver has the key for decryption.

**Key generation**

1. Choose two large primes p and q.
2. Find **n = pq** and **φ(n) = (p − 1)(q − 1)**.
3. Choose e with 1 < e < φ(n) and **gcd(e, φ(n)) = 1**.
4. Find d with **ed ≡ 1 (mod φ(n))**.
5. The **public key** is (e, n). The **private key** is (d, n).

**Encryption:** C ≡ M^{e} (mod n), where 0 ≤ M < n. **Decryption:** M ≡ C^{d} (mod n).

:::fig RSA: everybody can encrypt, only the receiver can decrypt
type: draw
size: 460 149.6
poly 14 93.6 210 93.6 210 143.6 14 143.6 thin fill=lav
text 112 128 "Receiver makes the keys" center bold size=7.2
text 112 115 "n = pq, ed ≡ 1 (mod φ(n))" center size=7.2
text 112 102 "public (e, n)  private (d, n)" center size=7.2
poly 10 19.6 86 19.6 86 53.6 10 53.6 thin fill=blue
text 48 33.9 "message M" center size=7.4
arrow 86 36.6 114 36.6 navy
poly 114 19.6 194 19.6 194 53.6 114 53.6 thin fill=cream
arrow 194 36.6 250 36.6 navy
text 222 39 "C" center bold size=7.6
poly 250 19.6 334 19.6 334 53.6 250 53.6 thin fill=cream
arrow 334 36.6 362 36.6 navy
poly 364 19.6 440 19.6 440 53.6 364 53.6 thin fill=green
text 402 33.9 "message M" center size=7.4
arrow 154 93.6 154 53.6 navy
text 152 37 "C ≡ M" center size=7.4
text 168 41 "e" left size=5.4
text 154 25 "(mod n)" center size=7.4
text 290 37 "M ≡ C" center size=7.4
text 305.5 41 "d" left size=5.4
text 292 25 "(mod n)" center size=7.4
text 160 74 "public key" left size=7
line 210 118.6 292 118.6 navy
arrow 292 118.6 292 53.6 navy
text 298 86 "private key, secret" left size=7
text 154 7 "sender" center italic size=7
text 292 7 "receiver" center italic size=7
:::

**Why it works:** ed = 1 + kφ(n) for some integer k. So C^{d} ≡ M^{ed} = M × (M^{φ(n)})^{k} ≡ M (mod n) by Euler's theorem, if gcd(M, n) = 1. If p divides M, both sides are ≡ 0 modulo p, and Fermat's theorem gives the result modulo q. The remainder theorem joins the two. So it is true for every M.

**Why it is safe:** to find d, an attacker needs φ(n), and for this the factors p and q of n. No fast method is known for factorizing a number of 600 digits.

:::note Example 28 (RSA with small primes)
**Question.** In an RSA system p = 5, q = 11 and e = 3. Find the private key. Encrypt M = 14 and decrypt the result.
**Solution.** n = 55, φ(n) = 4 × 10 = 40. gcd(3, 40) = 1.
3d ≡ 1 (mod 40): 3 × 27 = 81 = 2 × 40 + 1, so **d = 27**. Public key (3, 55), private key (27, 55).
**Encryption:** 14^{2} = 196 ≡ 31; 14^{3} ≡ 31 × 14 = 434 ≡ 49. **C = 49**.
**Decryption:** 27 = 16 + 8 + 2 + 1. 49^{2} ≡ 36, 49^{4} ≡ 31, 49^{8} ≡ 26, 49^{16} ≡ 16.
49^{27} ≡ 16 × 26 × 36 × 49. 16 × 26 = 416 ≡ 31; 31 × 36 = 1116 ≡ 16; 16 × 49 = 784 ≡ **14** = M. ✓
:::

:::note Example 29 (Encrypting a word)
**Question.** Encrypt the message STOP with RSA, using the key (n, e) = (2537, 13), where p = 43 and q = 59.
**Solution.** gcd(13, 42 × 58) = gcd(13, 2436) = 1. With A = 00, B = 01, …, Z = 25: S = 18, T = 19, O = 14, P = 15.
Blocks: M_{1} = 1819, M_{2} = 1415. 13 = 8 + 4 + 1.

| Power | M | M^{2} | M^{4} | M^{8} | M^{13} = M^{8} × M^{4} × M |
|---|---|---|---|---|---|
| M_{1} mod 2537 | 1819 | 513 | 1858 | 1844 | 2081 |
| M_{2} mod 2537 | 1415 | 532 | 1417 | 1122 | 2182 |

The encrypted message is **2081 2182**.
For decryption: 13d ≡ 1 (mod 2436) gives d = 937 (13 × 937 = 12181 = 5 × 2436 + 1). Then 2081^{937} ≡ 1819 and 2182^{937} ≡ 1415.
:::

## 1.11.1 Python program

The built-in function pow(a, k, n) uses repeated squaring.

```
from math import gcd

def inverse(a, n):                      # extended Euclidean algorithm
    r0, r1, t0, t1 = n, a % n, 0, 1
    while r1:
        q = r0 // r1
        r0, r1, t0, t1 = r1, r0 - q * r1, t1, t0 - q * t1
    return t0 % n

def congruence(a, b, n):                # all solutions of ax = b (mod n)
    d = gcd(a, n)
    if b % d: return []
    x = inverse(a // d, n // d) * (b // d) % (n // d)
    return [x + k * (n // d) for k in range(d)]

def crt(rem, mod):                      # Chinese remainder theorem
    N, x = 1, 0
    for n in mod: N *= n
    for a, n in zip(rem, mod): x += a * (N // n) * inverse(N // n, n)
    return x % N

print("14x = 12 (mod 18):", congruence(14, 12, 18))
print("CRT:", crt([2, 3, 2], [3, 5, 7]))

p, q, e = 43, 59, 13                    # RSA
n, phi = p * q, (p - 1) * (q - 1)
d = inverse(e, phi)
cipher = [pow(m, e, n) for m in (1819, 1415)]
print("d =", d, " cipher:", cipher)
print("decrypted:", [pow(c, d, n) for c in cipher])
```

**Output:**

```
14x = 12 (mod 18): [6, 15]
CRT: 23
d = 937  cipher: [2081, 2182]
decrypted: [1819, 1415]
```

:::note Common mistakes in this module
- Cancelling a common factor without changing the modulus. 14x ≡ 12 (mod 18) becomes 7x ≡ 6 (mod 9).
- Giving only one solution of ax ≡ b (mod n). There are d = gcd(a, n) solutions.
- Using a negative remainder as the final answer. Add n to it.
- Using the remainder theorem when the moduli are not coprime in pairs.
- Using Fermat's theorem when the modulus is not a prime. Use Euler's theorem then.
- Forgetting the condition gcd(a, n) = 1 in Euler's theorem.
- Writing (p − 1)! ≡ 1 in Wilson's theorem. It is −1, that is p − 1.
- Finding d modulo n in RSA. It is the inverse of e modulo φ(n).
- In the general solution of ax + by = c, adding both terms. One has + and the other −.
:::

# 1.12 Practice (with answers)

:::panel
1. Find the remainder when 2^{50} is divided by 7. **Answer:** 4
2. Find the remainder when 1234 × 567 is divided by 9. **Answer:** 0
3. Solve 9x ≡ 12 (mod 15). **Answer:** x ≡ 3, 8, 13
4. Find the inverse of 17 modulo 43. **Answer:** 38
5. Solve x ≡ 3 (mod 7), x ≡ 5 (mod 8), x ≡ 7 (mod 9). **Answer:** x ≡ 493 (mod 504)
6. Find the general solution of 12x + 18y = 30. **Answer:** x = 1 + 3t, y = 1 − 2t
7. Solve x^{2} + x + 1 ≡ 0 (mod 7). **Answer:** x ≡ 2, 4
8. Solve x^{3} + 4x ≡ 0 (mod 35). **Answer:** x ≡ 0, 14, 21
9. Solve 3x + 4y ≡ 5, 2x + 5y ≡ 7 (mod 13). **Answer:** x ≡ 7, y ≡ 9
10. Find the remainder when 7^{121} is divided by 13. **Answer:** 7
11. Find the remainder when 16! is divided by 19. **Answer:** 9
12. Find φ(540) and the last two digits of 13^{1603}. **Answer:** 144; 97
13. In RSA, p = 11, q = 13 and e = 7. Find d, and encrypt M = 9. **Answer:** d = 103, C = 48
14. Encrypt the word CODE with the key (2537, 13). **Answer:** 2020 0743
:::

# Quick Revision

:::panel
- a ≡ b (mod n) means n | (a − b). Congruences can be added, multiplied and raised to powers.
- ac ≡ bc (mod n) gives a ≡ b (mod n/d), d = gcd(c, n).
- ax ≡ b (mod n): no solution if d does not divide b; otherwise d solutions, n/d apart.
- Remainder theorem: x = Σ a_{i}N_{i}y_{i} (mod N), with N_{i} = N/n_{i} and N_{i}y_{i} ≡ 1 (mod n_{i}).
- Polynomial congruence: solve for each prime power, then join the roots.
- ax + by = c: solvable if d | c. x = x_{0} + (b/d)t, y = y_{0} − (a/d)t.
- Two congruences in x and y: unique solution if gcd(Δ, n) = 1.
- Fermat: a^{p−1} ≡ 1 (mod p). Euler: a^{φ(n)} ≡ 1 (mod n). Wilson: (p − 1)! ≡ −1 (mod p).
- φ(n) = n Π(1 − 1/p). φ(pq) = (p − 1)(q − 1).
- RSA: n = pq, ed ≡ 1 (mod φ(n)), C = M^{e} mod n, M = C^{d} mod n.
:::

# 1.13 Important Exam Questions

:::panel
1. Define congruence. State and prove the properties of congruences.
2. Find the remainder (last digit) of large powers, products and sums of factorials.
3. When does ax ≡ b (mod n) have solutions? Solve linear congruences.
4. State and prove the (Chinese) remainder theorem. Solve a system of congruences with it.
5. Solve polynomial congruences modulo a composite number and modulo a prime power.
6. Explain when a linear Diophantine equation is solvable. Find its general and positive solutions.
7. Solve a system of two linear congruences in two unknowns.
8. State and prove Fermat's little theorem. Find remainders with it.
9. State and prove Wilson's theorem. Find the remainder of a factorial.
10. Define Euler's phi function. State and prove Euler's theorem.
11. Explain the RSA algorithm. Encrypt and decrypt a message.
:::
