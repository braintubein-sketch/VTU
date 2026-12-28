---
code: BMATEC301
subject: Mathematics-III for EC Engineering
scheme: VTU 2022 Scheme
module: 3
title: Z-Transforms
syllabus: Definition, Z-transforms of basic sequences and standard functions. Properties: linearity, scaling, first and second shifting, multiplication by n. Initial and final value theorem. Inverse Z-transforms. Application to difference equations. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 3.1 Introduction and Definition

The **Laplace transform** is used for continuous signals and differential equations. In digital systems a signal is known only at separate instants: it is a **sequence** of numbers u_{0}, u_{1}, u_{2}, ... The **Z-transform** does the same work for sequences and difference equations. It is the main mathematical tool of digital signal processing and digital control.

**Definition.** If u_{n} is a sequence defined for n = 0, 1, 2, ... and u_{n} = 0 for n < 0, its Z-transform is

**Z(u_{n}) = U(z) = Σ u_{n} z^{−n} = u_{0} + u_{1}/z + u_{2}/z^{2} + u_{3}/z^{3} + ...,   n = 0 to ∞**

Here z is a real or complex number. The transform exists for the values of z for which the series converges. These values form the **region of convergence**, usually |z| > R.

The sequence u_{n} is the **inverse Z-transform** of U(z): **u_{n} = Z^{−1}[U(z)]**.

**The meaning of 1/z:** the coefficient of z^{−n} is the value at the instant n. So multiplication by 1/z means a **delay of one step**.

:::fig Three basic sequences, defined for n = 0, 1, 2, ...
type: draw
size: 460 101.6
arrow 22 33.6 142 33.6 navy
arrow 30 27.6 30 95.6 navy
text 140 22 "n" right size=7.2
line 30 33.6 30 73.6 navy
circle 30 73.6 1.7 thin fill=blue
text 30 20 "0" center size=6
line 45 33.6 45 73.6 navy
circle 45 73.6 1.7 thin fill=blue
text 45 20 "1" center size=6
line 60 33.6 60 73.6 navy
circle 60 73.6 1.7 thin fill=blue
text 60 20 "2" center size=6
line 75 33.6 75 73.6 navy
circle 75 73.6 1.7 thin fill=blue
text 75 20 "3" center size=6
line 90 33.6 90 73.6 navy
circle 90 73.6 1.7 thin fill=blue
text 90 20 "4" center size=6
line 105 33.6 105 73.6 navy
circle 105 73.6 1.7 thin fill=blue
text 105 20 "5" center size=6
line 120 33.6 120 73.6 navy
circle 120 73.6 1.7 thin fill=blue
text 120 20 "6" center size=6
text 80 7 "unit step: 1, 1, 1, ..." center bold size=7
arrow 172 33.6 292 33.6 navy
arrow 180 27.6 180 95.6 navy
text 290 22 "n" right size=7.2
line 180 33.6 180 81.6 navy
circle 180 81.6 1.7 thin fill=blue
text 180 20 "0" center size=6
line 195 33.6 195 67.2 navy
circle 195 67.2 1.7 thin fill=blue
text 195 20 "1" center size=6
line 210 33.6 210 57.1 navy
circle 210 57.1 1.7 thin fill=blue
text 210 20 "2" center size=6
line 225 33.6 225 50.1 navy
circle 225 50.1 1.7 thin fill=blue
text 225 20 "3" center size=6
line 240 33.6 240 45.1 navy
circle 240 45.1 1.7 thin fill=blue
text 240 20 "4" center size=6
line 255 33.6 255 41.7 navy
circle 255 41.7 1.7 thin fill=blue
text 255 20 "5" center size=6
line 270 33.6 270 39.2 navy
circle 270 39.2 1.7 thin fill=blue
text 270 20 "6" center size=6
text 230 7 "0.7 to the power n" center bold size=7
arrow 322 33.6 442 33.6 navy
arrow 330 27.6 330 95.6 navy
text 440 22 "n" right size=7.2
line 330 33.6 330 33.6 navy
circle 330 33.6 1.7 thin fill=blue
text 330 20 "0" center size=6
line 345 33.6 345 41.6 navy
circle 345 41.6 1.7 thin fill=blue
text 345 20 "1" center size=6
line 360 33.6 360 49.6 navy
circle 360 49.6 1.7 thin fill=blue
text 360 20 "2" center size=6
line 375 33.6 375 57.6 navy
circle 375 57.6 1.7 thin fill=blue
text 375 20 "3" center size=6
line 390 33.6 390 65.6 navy
circle 390 65.6 1.7 thin fill=blue
text 390 20 "4" center size=6
line 405 33.6 405 73.6 navy
circle 405 73.6 1.7 thin fill=blue
text 405 20 "5" center size=6
line 420 33.6 420 81.6 navy
circle 420 81.6 1.7 thin fill=blue
text 420 20 "6" center size=6
text 380 7 "ramp: 0, 1, 2, ..." center bold size=7
:::

:::note Example 1 (straight from the definition)
Find the Z-transforms of (a) the finite sequence {4, 0, −1, 2} (b) the unit impulse δ_{n} = 1 for n = 0 and 0 otherwise (c) the unit step u_{n} = 1 for n ≥ 0.
(a) U(z) = 4 + 0/z − 1/z^{2} + 2/z^{3} = **4 − 1/z^{2} + 2/z^{3}**.
(b) Only the first term is present: **Z(δ_{n}) = 1**.
(c) 1 + 1/z + 1/z^{2} + ... is a geometric series with the ratio 1/z. Its sum is 1/(1 − 1/z) = **z/(z − 1)**, |z| > 1.
:::

# 3.2 Z-Transforms of Standard Sequences

### Example 2: Z-Transforms of Standard Functions

**Question.** Define the Z-transform. Find the Z-transforms of a^{n}, n and n^{2}. Hence find Z(3^{n} + 4n + n^{2}).

**Solution.**

**Definition:** the Z-transform of u_{n}, defined for n = 0, 1, 2, ..., is **Z(u_{n}) = U(z) = Σ u_{n} z^{−n}**, summed from n = 0 to ∞.

**(i) Z(a^{n})**

Z(a^{n}) = Σ a^{n} z^{−n} = 1 + (a/z) + (a/z)^{2} + ... = 1/(1 − a/z), a geometric series, valid for |z| > |a|.

**Z(a^{n}) = z/(z − a)**.   With a = 1, **Z(1) = z/(z − 1)**.

**(ii) Recurrence formula**

Z(n^{p}) = Σ n^{p} z^{−n}. Now d/dz [Z(n^{p−1})] = Σ n^{p−1}(−n) z^{−n−1} = −(1/z) Σ n^{p} z^{−n}. Therefore

**Z(n^{p}) = −z d/dz [Z(n^{p−1})]**

**(iii) Z(n)**

Put p = 1: Z(n) = −z d/dz [z/(z − 1)] = −z [(z − 1) − z]/(z − 1)^{2} = **z/(z − 1)^{2}**

**(iv) Z(n^{2})**

Put p = 2: Z(n^{2}) = −z d/dz [z/(z − 1)^{2}] = −z [(z − 1)^{2} − 2z(z − 1)]/(z − 1)^{4}

= −z [(z − 1) − 2z]/(z − 1)^{3} = **z(z + 1)/(z − 1)^{3}**

**(v) The sum**

By the linearity property,

**Z(3^{n} + 4n + n^{2}) = z/(z − 3) + 4z/(z − 1)^{2} + z(z + 1)/(z − 1)^{3}**

With p = 3 the recurrence formula gives one more result: **Z(n^{3}) = z(z^{2} + 4z + 1)/(z − 1)^{4}**

### Example 3: Z-Transforms of cos nθ and sin nθ

**Question.** Find the Z-transforms of cos nθ and sin nθ. Hence find the Z-transforms of a^{n} cos nθ and cos(nπ/2).

**Solution.**

Z(a^{n}) = z/(z − a). Put a = e^{iθ}:

Z(e^{inθ}) = z/(z − e^{iθ})

Multiply the numerator and the denominator by (z − e^{−iθ}):

Z(e^{inθ}) = z(z − e^{−iθ})/[(z − e^{iθ})(z − e^{−iθ})]

The denominator is z^{2} − z(e^{iθ} + e^{−iθ}) + 1 = z^{2} − 2z cos θ + 1, and e^{−iθ} = cos θ − i sin θ. So

Z(cos nθ + i sin nθ) = [z(z − cos θ) + iz sin θ]/(z^{2} − 2z cos θ + 1)

Equate the real and imaginary parts:

**Z(cos nθ) = z(z − cos θ)/(z^{2} − 2z cos θ + 1)**

**Z(sin nθ) = z sin θ/(z^{2} − 2z cos θ + 1)**

**Z-transform of a^{n} cos nθ**

**Damping rule:** if Z(u_{n}) = U(z), then Z(a^{n} u_{n}) = U(z/a). Replace z by z/a:

Z(a^{n} cos nθ) = (z/a)(z/a − cos θ)/[(z/a)^{2} − 2(z/a) cos θ + 1]. Multiply above and below by a^{2}:

**Z(a^{n} cos nθ) = z(z − a cos θ)/(z^{2} − 2az cos θ + a^{2})**

**Z-transform of cos(nπ/2)**

Put θ = π/2, so cos θ = 0: **Z(cos(nπ/2)) = z^{2}/(z^{2} + 1)**

Check: cos(nπ/2) = 1, 0, −1, 0, 1, ... and 1 − 1/z^{2} + 1/z^{4} − ... = 1/(1 + 1/z^{2}) = z^{2}/(z^{2} + 1).

### Example 4: Z-Transforms of cosh nθ and sinh nθ

**Question.** Find the Z-transforms of cosh nθ and sinh nθ. Hence find the Z-transform of 2^{n} sinh nθ.

**Solution.**

**Z(cosh nθ)**

cosh nθ = (e^{nθ} + e^{−nθ})/2, and Z(e^{nθ}) = Z((e^{θ})^{n}) = z/(z − e^{θ}). So

Z(cosh nθ) = ½ [z/(z − e^{θ}) + z/(z − e^{−θ})]

= (z/2) [(z − e^{−θ} + z − e^{θ})/((z − e^{θ})(z − e^{−θ}))]

= (z/2) [(2z − (e^{θ} + e^{−θ}))/(z^{2} − z(e^{θ} + e^{−θ}) + 1)]

Since e^{θ} + e^{−θ} = 2 cosh θ,

**Z(cosh nθ) = z(z − cosh θ)/(z^{2} − 2z cosh θ + 1)**

**Z(sinh nθ)**

Z(sinh nθ) = ½ [z/(z − e^{θ}) − z/(z − e^{−θ})]

= (z/2) [(z − e^{−θ} − z + e^{θ})/(z^{2} − 2z cosh θ + 1)]

Since e^{θ} − e^{−θ} = 2 sinh θ,

**Z(sinh nθ) = z sinh θ/(z^{2} − 2z cosh θ + 1)**

**Z(2^{n} sinh nθ)**

By the damping rule Z(a^{n} u_{n}) = U(z/a), replace z by z/2:

Z(2^{n} sinh nθ) = (z/2) sinh θ/[z^{2}/4 − z cosh θ + 1]. Multiply above and below by 4:

**Z(2^{n} sinh nθ) = 2z sinh θ/(z^{2} − 4z cosh θ + 4)**

:::note Example 5 (sequences that lead to e and log)
Find the Z-transforms of (a) 1/n! (b) 1/(n + 1).
(a) Σ z^{−n}/n! = 1 + (1/z)/1! + (1/z)^{2}/2! + ... = **e^{1/z}**.
(b) Σ z^{−n}/(n + 1) = 1 + 1/(2z) + 1/(3z^{2}) + ... = z[1/z + 1/(2z^{2}) + 1/(3z^{3}) + ...]. Since −log(1 − t) = t + t^{2}/2 + t^{3}/3 + ..., the bracket is −log(1 − 1/z).
**Z[1/(n + 1)] = −z log(1 − 1/z) = z log[z/(z − 1)]**
:::

## 3.2.1 Table of Z-transforms

| u_{n} | U(z) |
|---|---|
| δ_{n} | 1 |
| 1 (unit step) | z/(z − 1) |
| k (constant) | kz/(z − 1) |
| a^{n} | z/(z − a) |
| (−1)^{n} | z/(z + 1) |
| e^{an} | z/(z − e^{a}) |
| n | z/(z − 1)^{2} |
| n^{2} | z(z + 1)/(z − 1)^{3} |
| n a^{n} | az/(z − a)^{2} |
| n^{2} a^{n} | az(z + a)/(z − a)^{3} |
| cos nθ | z(z − cos θ)/(z^{2} − 2z cos θ + 1) |
| sin nθ | z sin θ/(z^{2} − 2z cos θ + 1) |
| cosh nθ | z(z − cosh θ)/(z^{2} − 2z cosh θ + 1) |
| sinh nθ | z sinh θ/(z^{2} − 2z cosh θ + 1) |
| cos(nπ/2) | z^{2}/(z^{2} + 1) |
| sin(nπ/2) | z/(z^{2} + 1) |
| 1/n! | e^{1/z} |

# 3.3 Properties of the Z-Transform

Let Z(u_{n}) = U(z) and Z(v_{n}) = V(z).

## 3.3.1 Linearity

**Z(a u_{n} + b v_{n}) = a U(z) + b V(z)**

**Proof:** Σ (a u_{n} + b v_{n}) z^{−n} = a Σ u_{n}z^{−n} + b Σ v_{n}z^{−n}.

:::note Example 6 (linearity)
Find the Z-transforms of (a) (n + 1)^{2} (b) 2n + sin(nπ/4) + 1 (c) cos(nπ/2 + π/4).
(a) (n + 1)^{2} = n^{2} + 2n + 1. So Z = z(z + 1)/(z − 1)^{3} + 2z/(z − 1)^{2} + z/(z − 1) = [z^{2} + z + 2z^{2} − 2z + z^{3} − 2z^{2} + z]/(z − 1)^{3} = **z^{2}(z + 1)/(z − 1)^{3}**.
(b) With θ = π/4, sin θ = cos θ = 1/√2: **2z/(z − 1)^{2} + (z/√2)/(z^{2} − √2 z + 1) + z/(z − 1)**.
(c) cos(nπ/2 + π/4) = cos(nπ/2) cos(π/4) − sin(nπ/2) sin(π/4) = (1/√2)[cos(nπ/2) − sin(nπ/2)]. So Z = (1/√2)[z^{2}/(z^{2} + 1) − z/(z^{2} + 1)] = **z(z − 1)/[√2(z^{2} + 1)]**.
:::

## 3.3.2 Scaling (damping rule)

**If Z(u_{n}) = U(z), then Z(a^{n} u_{n}) = U(z/a)   and   Z(a^{−n} u_{n}) = U(az)**

**Proof:** Z(a^{n}u_{n}) = Σ a^{n}u_{n}z^{−n} = Σ u_{n}(z/a)^{−n} = U(z/a). In words: **replace z by z/a**.

:::note Example 7 (damping rule)
Find the Z-transforms of (a) n 3^{n} (b) 2^{n} n^{2} (c) e^{−an} n.
(a) Z(n) = z/(z − 1)^{2}. Replace z by z/3: (z/3)/(z/3 − 1)^{2} = **3z/(z − 3)^{2}**.
(b) Z(n^{2}) = z(z + 1)/(z − 1)^{3}. Replace z by z/2: (z/2)(z/2 + 1)/(z/2 − 1)^{3} = **2z(z + 2)/(z − 2)^{3}**.
(c) e^{−an} = (e^{−a})^{n}. Replace z by ze^{a} in Z(n): **ze^{a}/(ze^{a} − 1)^{2}**.
:::

## 3.3.3 First and second shifting rules

**Right shift (delay): Z(u_{n−k}) = z^{−k} U(z),   k > 0**

**Proof:** Z(u_{n−k}) = Σ u_{n−k} z^{−n}. The terms with n < k are 0. Put m = n − k: Σ u_{m} z^{−(m + k)} = z^{−k} U(z).

**Left shift (advance): Z(u_{n+k}) = z^{k}[U(z) − u_{0} − u_{1}/z − u_{2}/z^{2} − ... − u_{k−1}/z^{k−1}]**

**Proof:** Z(u_{n+k}) = Σ u_{n+k} z^{−n} = z^{k} Σ u_{n+k} z^{−(n+k)} = z^{k}[u_{k}/z^{k} + u_{k+1}/z^{k+1} + ...]. The bracket is U(z) without its first k terms.

The two cases that are used for difference equations are

**Z(u_{n+1}) = z[U(z) − u_{0}]**

**Z(u_{n+2}) = z^{2}[U(z) − u_{0} − u_{1}/z]**

:::fig Right shift: two zeros enter at the beginning, and nothing is lost
type: draw
size: 460 99.6
arrow 50 33.6 210 33.6 navy
arrow 60 27.6 60 93.6 navy
text 208 22 "n" right size=7.2
line 60 33.6 60 55.6 navy
circle 60 55.6 1.7 thin fill=blue
text 60 20 "0" center size=6
line 76 33.6 76 73.2 navy
circle 76 73.2 1.7 thin fill=blue
text 76 20 "1" center size=6
line 92 33.6 92 77.6 navy
circle 92 77.6 1.7 thin fill=blue
text 92 20 "2" center size=6
line 108 33.6 108 62.2 navy
circle 108 62.2 1.7 thin fill=blue
text 108 20 "3" center size=6
line 124 33.6 124 49 navy
circle 124 49 1.7 thin fill=blue
text 124 20 "4" center size=6
line 140 33.6 140 42.4 navy
circle 140 42.4 1.7 thin fill=blue
text 140 20 "5" center size=6
text 156 20 "6" center size=6
text 172 20 "7" center size=6
text 126 7 "the sequence u(n)" center bold size=7
arrow 270 33.6 430 33.6 navy
arrow 280 27.6 280 93.6 navy
text 428 22 "n" right size=7.2
text 280 20 "0" center size=6
text 296 20 "1" center size=6
line 312 33.6 312 55.6 red
circle 312 55.6 1.7 thin fill=pink
text 312 20 "2" center size=6
line 328 33.6 328 73.2 red
circle 328 73.2 1.7 thin fill=pink
text 328 20 "3" center size=6
line 344 33.6 344 77.6 red
circle 344 77.6 1.7 thin fill=pink
text 344 20 "4" center size=6
line 360 33.6 360 62.2 red
circle 360 62.2 1.7 thin fill=pink
text 360 20 "5" center size=6
line 376 33.6 376 49 red
circle 376 49 1.7 thin fill=pink
text 376 20 "6" center size=6
line 392 33.6 392 42.4 red
circle 392 42.4 1.7 thin fill=pink
text 392 20 "7" center size=6
text 346 7 "u(n − 2): delayed by 2 places" center bold size=7
:::

:::note Example 8 (shifting rules)
Find the Z-transforms of (a) the unit step that starts at n = 3 (b) 1/(n + 2)!
(a) Right shift with k = 3: z^{−3} × z/(z − 1) = **1/[z^{2}(z − 1)]**.
(b) Let u_{n} = 1/n!, so U(z) = e^{1/z}, u_{0} = 1 and u_{1} = 1. Left shift with k = 2: **Z[1/(n + 2)!] = z^{2}[e^{1/z} − 1 − 1/z]**.
:::

## 3.3.4 Multiplication by n

**If Z(u_{n}) = U(z), then Z(n u_{n}) = −z dU/dz**

**Proof:** dU/dz = Σ u_{n}(−n) z^{−n−1} = −(1/z) Σ n u_{n} z^{−n} = −(1/z) Z(n u_{n}).

:::note Example 9 (multiplication by n)
Find Z(n a^{n}) and Z(n sin(nπ/2)).
Z(a^{n}) = z/(z − a), and d/dz[z/(z − a)] = −a/(z − a)^{2}. So **Z(n a^{n}) = az/(z − a)^{2}**.
Z(sin(nπ/2)) = z/(z^{2} + 1), and its derivative is (1 − z^{2})/(z^{2} + 1)^{2}. So **Z(n sin(nπ/2)) = z(z^{2} − 1)/(z^{2} + 1)^{2}**.
:::

# 3.4 Initial and Final Value Theorems

These theorems give the first value and the last value of a sequence directly from U(z).

### Example 10: Initial value theorem

**Question.** State and prove the initial value theorem. Write how u_{1}, u_{2} and u_{3} are found from U(z).

**Solution.**

**Initial value theorem:** if Z(u_{n}) = U(z), then **u_{0} = lim U(z) as z → ∞**.

**Proof:** U(z) = u_{0} + u_{1}/z + u_{2}/z^{2} + u_{3}/z^{3} + ... As z → ∞ every term after the first tends to 0, so the limit is u_{0}. In the same way,

u_{1} = lim z[U(z) − u_{0}],   u_{2} = lim z^{2}[U(z) − u_{0} − u_{1}/z],   u_{3} = lim z^{3}[U(z) − u_{0} − u_{1}/z − u_{2}/z^{2}]

**Final value theorem:** lim u_{n} as n → ∞ is the limit of (z − 1)U(z) as z → 1.

**Proof of the final value theorem:** Z(u_{n+1} − u_{n}) = z[U(z) − u_{0}] − U(z) = (z − 1)U(z) − zu_{0}. Also Z(u_{n+1} − u_{n}) = Σ (u_{n+1} − u_{n}) z^{−n}. Let z → 1. The sum becomes (u_{1} − u_{0}) + (u_{2} − u_{1}) + ... = lim u_{n} − u_{0}. So lim (z − 1)U(z) − u_{0} = lim u_{n} − u_{0}, which proves the theorem. It is valid only when the sequence really has a finite limit.

### Example 11: First four values of a sequence

**Question.** If U(z) = (2z^{2} + 3z + 12)/(z − 1)^{4}, find u_{0}, u_{1}, u_{2} and u_{3}.

**Solution.**

Divide the numerator and the denominator by z^{4}:

U(z) = (1/z^{2}) (2 + 3/z + 12/z^{2})/(1 − 1/z)^{4}

**u_{0}** = lim U(z) = 0 × 2 = **0**

**u_{1}** = lim z U(z) = lim (1/z)(2 + 3/z + 12/z^{2})/(1 − 1/z)^{4} = **0**

**u_{2}** = lim z^{2} U(z) = lim (2 + 3/z + 12/z^{2})/(1 − 1/z)^{4} = **2**

**u_{3}** = lim z^{3}[U(z) − 2/z^{2}] = lim z [(2z^{4} + 3z^{3} + 12z^{2})/(z − 1)^{4} − 2]

(z − 1)^{4} = z^{4} − 4z^{3} + 6z^{2} − 4z + 1, so the bracket is (11z^{3} + 8z − 2)/(z − 1)^{4}

u_{3} = lim z(11z^{3} + 8z − 2)/(z − 1)^{4} = **11**

:::note Example 12 (final value)
U(z) = z/(z − 1) − z/(z − 0.5). Find the initial and the final value of u_{n}.
u_{0} = lim U(z) as z → ∞ = 1 − 1 = **0**.
(z − 1)U(z) = z − z(z − 1)/(z − 0.5). As z → 1 this tends to 1 − 0 = **1**, the final value.
Check: u_{n} = 1 − (0.5)^{n}, which begins at 0 and tends to 1.
:::

# 3.5 Inverse Z-Transform

## 3.5.1 Method of power series

Write U(z) as a series in powers of 1/z, by a known expansion or by long division. The coefficient of z^{−n} is u_{n}.

:::note Example 13 (known expansion)
Find the inverse Z-transform of log(1 + 1/z).
log(1 + t) = t − t^{2}/2 + t^{3}/3 − ... With t = 1/z, U(z) = 1/z − 1/(2z^{2}) + 1/(3z^{3}) − ...
**u_{0} = 0 and u_{n} = (−1)^{n+1}/n for n ≥ 1.**
:::

:::note Example 14 (long division)
Find the first four values of the sequence with U(z) = 10z/(z^{2} − 3z + 2).
Divide 10z by z^{2} − 3z + 2. The first term is 10/z, and the remainder is 30 − 20/z.
The next term is 30/z^{2}, and the remainder is 70/z − 60/z^{2}. The next term is 70/z^{3}, and so on.
U(z) = 0 + 10/z + 30/z^{2} + 70/z^{3} + ..., so **u_{0} = 0, u_{1} = 10, u_{2} = 30, u_{3} = 70**.
These values agree with u_{n} = 10(2^{n} − 1), which partial fractions give.
:::

## 3.5.2 Method of partial fractions

This is the usual method. In the table every transform has z in the numerator, so **resolve U(z)/z into partial fractions** and then multiply by z.

| Term in U(z) | Inverse |
|---|---|
| z/(z − 1) | 1 |
| z/(z − a) | a^{n} |
| z/(z + a) | (−a)^{n} |
| az/(z − a)^{2} | n a^{n} |
| z/(z − a)^{2} | n a^{n−1} |
| z^{2}/(z^{2} + a^{2}) | a^{n} cos(nπ/2) |
| az/(z^{2} + a^{2}) | a^{n} sin(nπ/2) |

:::note Example 15 (two different factors)
Find Z^{−1}[z/((z − 2)(z − 3))].
U(z)/z = 1/[(z − 2)(z − 3)] = 1/(z − 3) − 1/(z − 2). So U(z) = z/(z − 3) − z/(z − 2).
**u_{n} = 3^{n} − 2^{n}**
:::

:::note Example 16 (repeated factor)
Find Z^{−1}[(z^{2} + 2z)/(z − 3)^{2}].
U(z)/z = (z + 2)/(z − 3)^{2} = [(z − 3) + 5]/(z − 3)^{2} = 1/(z − 3) + 5/(z − 3)^{2}.
U(z) = z/(z − 3) + (5/3) × 3z/(z − 3)^{2}.
**u_{n} = 3^{n} + (5/3) n 3^{n} = 3^{n}(1 + 5n/3)**
:::

### Example 17: Inverse Z-Transform by Partial Fractions

**Question.** Find the inverse Z-transforms of (a) (3z^{2} + 2z)/[(5z − 1)(5z + 2)] and (b) (4z^{2} − 2z)/(z^{3} − 5z^{2} + 8z − 4).

**Solution.**

**Method:** resolve U(z)/z (not U(z)) into partial fractions, multiply by z, and use Z^{−1}[z/(z − a)] = a^{n} and Z^{−1}[az/(z − a)^{2}] = n a^{n}.

**(a)** U(z)/z = (3z + 2)/[(5z − 1)(5z + 2)] = A/(5z − 1) + B/(5z + 2)

3z + 2 = A(5z + 2) + B(5z − 1)

Put z = 1/5: 13/5 = 3A, so A = 13/15.   Put z = −2/5: 4/5 = −3B, so B = −4/15.

U(z) = (13/15) z/(5z − 1) − (4/15) z/(5z + 2) = (13/75) z/(z − 1/5) − (4/75) z/(z + 2/5)

**u_{n} = (13/75)(1/5)^{n} − (4/75)(−2/5)^{n}**

Check: u_{0} = 13/75 − 4/75 = 9/75 = 3/25, and the limit of U(z) as z → ∞ is 3/25.

**(b)** The denominator is z^{3} − 5z^{2} + 8z − 4 = (z − 1)(z − 2)^{2}

U(z)/z = (4z − 2)/[(z − 1)(z − 2)^{2}] = A/(z − 1) + B/(z − 2) + C/(z − 2)^{2}

4z − 2 = A(z − 2)^{2} + B(z − 1)(z − 2) + C(z − 1)

Put z = 1: A = 2.   Put z = 2: C = 6.   Compare z^{2}: A + B = 0, so B = −2.

U(z) = 2 z/(z − 1) − 2 z/(z − 2) + 3 × 2z/(z − 2)^{2}

**u_{n} = 2 − 2(2^{n}) + 3n(2^{n}) = 2 + (3n − 2) 2^{n}**

Check: u_{0} = 2 − 2 = 0, and U(z) → 0 as z → ∞.

:::note Example 18 (quadratic factor)
Find the inverse Z-transform of U(z) = (z^{2} + 6z)/(z^{2} + 4).
U(z) = z^{2}/(z^{2} + 2^{2}) + 3 × 2z/(z^{2} + 2^{2}).
**u_{n} = 2^{n}[cos(nπ/2) + 3 sin(nπ/2)]**
Check: u_{0} = 1 and u_{1} = 6. Long division gives U(z) = 1 + 6/z − 4/z^{2} − ..., and u_{2} = 4(−1) = −4.
:::

# 3.6 Application to Difference Equations

An equation that connects the values y_{n}, y_{n+1}, y_{n+2}, ... of an unknown sequence is a **difference equation**. Its order is the difference between the highest and the lowest suffix. A digital filter, a computer simulation and a loan account are all described by difference equations.

**Steps**

1. Take the Z-transform of both sides. Use Z(y_{n+1}) = z[Y − y_{0}] and Z(y_{n+2}) = z^{2}[Y − y_{0} − y_{1}/z].
2. Put in the given initial values and solve the algebraic equation for Y(z).
3. Resolve Y(z)/z into partial fractions.
4. Take the inverse Z-transform to get y_{n}.
5. Check y_{0}, y_{1} and y_{2}.

:::fig Steps for solving a difference equation
type: draw
size: 460 54.4
poly 23 7 101 7 101 35 23 35 thin fill=blue
text 62 22.8 "difference" center bold size=7
text 62 14.2 "equation" center bold size=7
poly 135 7 213 7 213 35 135 35 thin fill=cream
text 174 22.8 "algebraic" center bold size=7
text 174 14.2 "equation" center bold size=7
poly 247 7 325 7 325 35 247 35 thin fill=green
text 286 22.8 "Y(z) as partial" center bold size=7
text 286 14.2 "fractions" center bold size=7
poly 359 7 437 7 437 35 359 35 thin fill=pink
text 398 22.8 "sequence" center bold size=7
text 398 14.2 "y(n)" center bold size=7
arrow 101.5 21 134.5 21 navy
text 118 42.4 "Z-transform" center size=6.6
arrow 213.5 21 246.5 21 navy
text 230 42.4 "solve for Y(z)" center size=6.6
arrow 325.5 21 358.5 21 navy
text 342 42.4 "inverse" center size=6.6
:::

:::note Example 19 (first-order equation)
Solve y_{n+1} − 2y_{n} = 1 with y_{0} = 0.
z[Y − 0] − 2Y = z/(z − 1), so Y = z/[(z − 1)(z − 2)].
Y/z = 1/(z − 2) − 1/(z − 1).
**y_{n} = 2^{n} − 1**. Check: 0, 1, 3, 7, ... and y_{1} = 2(0) + 1 = 1.
:::

:::note Example 20 (homogeneous equation)
Solve y_{n+2} − 4y_{n+1} + 3y_{n} = 0 with y_{0} = 2 and y_{1} = 4.
z^{2}[Y − 2 − 4/z] − 4z[Y − 2] + 3Y = 0, so (z^{2} − 4z + 3)Y = 2z^{2} + 4z − 8z = 2z^{2} − 4z.
Y/z = (2z − 4)/[(z − 1)(z − 3)] = 1/(z − 1) + 1/(z − 3).
**y_{n} = 1 + 3^{n}**. Check: y_{0} = 2, y_{1} = 4, y_{2} = 10 = 4(4) − 3(2).
:::

### Example 21: Difference Equation, Distinct Roots

**Question.** Solve u_{n+2} − 5u_{n+1} + 6u_{n} = 2^{n} with u_{0} = 0 and u_{1} = 0, using Z-transforms.

**Solution.**

Take the Z-transform of both sides, with Z(u_{n}) = U(z):

z^{2}[U − u_{0} − u_{1}/z] − 5z[U − u_{0}] + 6U = z/(z − 2)

With u_{0} = u_{1} = 0, (z^{2} − 5z + 6)U = z/(z − 2)

Since z^{2} − 5z + 6 = (z − 2)(z − 3),

**U(z) = z/[(z − 2)^{2}(z − 3)]**

**Partial fractions**

U/z = 1/[(z − 2)^{2}(z − 3)] = A/(z − 2) + B/(z − 2)^{2} + C/(z − 3)

1 = A(z − 2)(z − 3) + B(z − 3) + C(z − 2)^{2}

- z = 2: 1 = −B, so B = −1
- z = 3: C = 1
- coefficient of z^{2}: A + C = 0, so A = −1

U(z) = −z/(z − 2) − z/(z − 2)^{2} + z/(z − 3)

**Inverse transform**

Z^{−1}[z/(z − a)] = a^{n}, and Z^{−1}[2z/(z − 2)^{2}] = n 2^{n}, so Z^{−1}[z/(z − 2)^{2}] = n 2^{n−1}

**u_{n} = 3^{n} − 2^{n} − n 2^{n−1}**

**Check:** u_{0} = 1 − 1 − 0 = 0 and u_{1} = 3 − 2 − 1 = 0, as given. u_{2} = 9 − 4 − 4 = 1, and the equation with n = 0 gives u_{2} = 2^{0} + 5(0) − 6(0) = 1.

### Example 22: Difference Equation, Repeated Root

**Question.** Solve y_{n+2} + 2y_{n+1} + y_{n} = n with y_{0} = 0 and y_{1} = 0, using Z-transforms.

**Solution.**

Take the Z-transform of both sides, with Z(y_{n}) = Y(z):

z^{2}[Y − y_{0} − y_{1}/z] + 2z[Y − y_{0}] + Y = z/(z − 1)^{2}

Since y_{0} = y_{1} = 0, (z^{2} + 2z + 1) Y = z/(z − 1)^{2}

**Y(z) = z/[(z − 1)^{2}(z + 1)^{2}]**

**Partial fractions**

Y/z = 1/[(z − 1)^{2}(z + 1)^{2}] = A/(z − 1) + B/(z − 1)^{2} + C/(z + 1) + D/(z + 1)^{2}

1 = A(z − 1)(z + 1)^{2} + B(z + 1)^{2} + C(z + 1)(z − 1)^{2} + D(z − 1)^{2}

- z = 1: 1 = 4B, so B = 1/4
- z = −1: 1 = 4D, so D = 1/4
- coefficient of z^{3}: A + C = 0
- z = 0: 1 = −A + B + C + D, so C − A = 1/2

Therefore C = 1/4 and A = −1/4.

Y(z) = ¼ [−z/(z − 1) + z/(z − 1)^{2} + z/(z + 1) + z/(z + 1)^{2}]

**Inverse transform**

Z^{−1}[z/(z − 1)] = 1,   Z^{−1}[z/(z − 1)^{2}] = n,   Z^{−1}[z/(z + 1)] = (−1)^{n}

Z^{−1}[az/(z − a)^{2}] = n a^{n} with a = −1 gives Z^{−1}[z/(z + 1)^{2}] = −n(−1)^{n}

y_{n} = ¼ [−1 + n + (−1)^{n} − n(−1)^{n}]

**y_{n} = ¼ (n − 1)[1 − (−1)^{n}]**

**Check:** y_{0} = 0, y_{1} = 0, y_{2} = 0, y_{3} = ¼(2)(2) = 1. From the equation with n = 1, y_{3} = 1 − 2y_{2} − y_{1} = 1.

### Example 23: Repeated root with an exponential on the right

**Question.** Solve y_{n+2} + 6y_{n+1} + 9y_{n} = 2^{n} with y_{0} = y_{1} = 0, using Z-transforms.

**Solution.** Taking Z-transforms, with y_{0} = y_{1} = 0,

(z^{2} + 6z + 9)Y = z/(z − 2), so **Y(z) = z/[(z − 2)(z + 3)^{2}]**

Y/z = 1/[(z − 2)(z + 3)^{2}] = A/(z − 2) + B/(z + 3) + C/(z + 3)^{2}

1 = A(z + 3)^{2} + B(z − 2)(z + 3) + C(z − 2)

- z = 2: 1 = 25A, so A = 1/25
- z = −3: 1 = −5C, so C = −1/5
- coefficient of z^{2}: A + B = 0, so B = −1/25

Y(z) = (1/25)[z/(z − 2) − z/(z + 3) − 5z/(z + 3)^{2}]

From Z(n a^{n}) = az/(z − a)^{2} with a = −3, Z^{−1}[z/(z + 3)^{2}] = −(n/3)(−3)^{n}

**y_{n} = (1/25)[2^{n} − (−3)^{n} + (5n/3)(−3)^{n}]**

**Check:** y_{0} = 0, y_{1} = (1/25)[2 + 3 − 5] = 0, y_{2} = (1/25)[4 − 9 + 30] = 1, and the equation with n = 0 gives y_{2} = 2^{0} = 1.

:::note Example 24 (complex roots)
Solve y_{n+2} + 4y_{n} = 0 with y_{0} = 0 and y_{1} = 2.
z^{2}[Y − 0 − 2/z] + 4Y = 0, so (z^{2} + 4)Y = 2z and Y = 2z/(z^{2} + 2^{2}).
**y_{n} = 2^{n} sin(nπ/2)**, that is 0, 2, 0, −8, 0, 32, ...
:::

### Example 25: Response of a digital filter

**Question.** A digital filter has the equation y_{n} = 0.5 y_{n−1} + x_{n}, with no stored value at the start. Find its transfer function and the output for a unit step input.

:::fig A first-order digital filter
type: draw
size: 460 90.6
text 58 73 "x(n)" right bold size=7.6
arrow 62 75.6 121 75.6 navy
circle 130 75.6 9 thin fill=cream
text 130 73 "+" center bold size=9
arrow 139 75.6 330 75.6 navy
text 336 73 "y(n)" left bold size=7.6
circle 280 75.6 1.6 thin fill=blue
line 280 75.6 280 27.6 navy
arrow 280 27.6 246 27.6 navy
poly 198 17.6 246 17.6 246 37.6 198 37.6 thin fill=blue
text 222 25.1 "delay" center bold size=7
arrow 197.5 27.6 176 27.6 navy
poly 141 17.6 175 17.6 175 37.6 141 37.6 thin fill=green
text 158 25.1 "× 0.5" center bold size=7
line 140.5 27.6 130 27.6 navy
arrow 130 27.6 130 66.1 navy
text 222 7 "gives y(n − 1)" center size=6.6
:::

**Solution.** By the right shift rule, Y = 0.5 z^{−1}Y + X, so Y(1 − 0.5/z) = X.

**Transfer function: H(z) = Y/X = z/(z − 0.5)**

For the unit step X = z/(z − 1), so Y = z^{2}/[(z − 1)(z − 0.5)]

Y/z = z/[(z − 1)(z − 0.5)] = 2/(z − 1) − 1/(z − 0.5)

**y_{n} = 2 − (0.5)^{n}**

The values are 1, 1.5, 1.75, 1.875, ... The final value theorem gives lim (z − 1)Y = 1/(1 − 0.5) = 2, the same limit.

:::fig Step response of the filter: 1, 1.5, 1.75, 1.875, ...
type: draw
size: 460 93
arrow 98 20.6 350 20.6 navy
arrow 110 14.6 110 86.6 navy
text 348 9 "n" right size=7.2
text 115 81 "y(n)" left size=7.2
line 110 72.6 340 72.6 hidden
text 346 70 "final value 2" left size=6.8
line 110 20.6 110 46.6 navy
circle 110 46.6 1.7 thin fill=blue
text 110 7 "0" center size=6.2
line 131 20.6 131 59.6 navy
circle 131 59.6 1.7 thin fill=blue
text 131 7 "1" center size=6.2
line 152 20.6 152 66.1 navy
circle 152 66.1 1.7 thin fill=blue
text 152 7 "2" center size=6.2
line 173 20.6 173 69.4 navy
circle 173 69.4 1.7 thin fill=blue
text 173 7 "3" center size=6.2
line 194 20.6 194 71 navy
circle 194 71 1.7 thin fill=blue
text 194 7 "4" center size=6.2
line 215 20.6 215 71.8 navy
circle 215 71.8 1.7 thin fill=blue
text 215 7 "5" center size=6.2
line 236 20.6 236 72.2 navy
circle 236 72.2 1.7 thin fill=blue
text 236 7 "6" center size=6.2
line 257 20.6 257 72.4 navy
circle 257 72.4 1.7 thin fill=blue
text 257 7 "7" center size=6.2
line 278 20.6 278 72.5 navy
circle 278 72.5 1.7 thin fill=blue
text 278 7 "8" center size=6.2
line 299 20.6 299 72.5 navy
circle 299 72.5 1.7 thin fill=blue
text 299 7 "9" center size=6.2
line 320 20.6 320 72.6 navy
circle 320 72.6 1.7 thin fill=blue
text 320 7 "10" center size=6.2
text 103 44 "1" right size=6.8
text 103 70 "2" right size=6.8
:::

:::note Common mistakes in this module
Resolving U(z) instead of U(z)/z into partial fractions. Then the factor z is missing in the terms.
Writing Z(y_{n+2}) = z^{2}Y and forgetting the initial values.
Taking the inverse of z/(z − a)^{2} as n a^{n}. It is n a^{n−1}, because Z(n a^{n}) = az/(z − a)^{2}.
Using the final value theorem when the sequence has no limit, for example for 2^{n}.
In the damping rule, replacing z by az instead of z/a for a^{n}u_{n}.
:::

# 3.7 Practice (with answers)

:::panel
1. **Find Z(5^{n}).** z/(z − 5).
2. **Find Z(3n − 4).** 3z/(z − 1)^{2} − 4z/(z − 1).
3. **Find Z(e^{−2n}).** z/(z − e^{−2}).
4. **Find Z(3^{n} cos(nπ/2)).** Replace z by z/3 in z^{2}/(z^{2} + 1): z^{2}/(z^{2} + 9).
5. **Find Z(n 4^{n}).** 4z/(z − 4)^{2}.
6. **Find u_{0} if U(z) = (3z^{2} + z)/(z^{2} − 5z + 6).** Limit as z → ∞ = 3.
7. **Find Z^{−1}[z/(z + 7)].** (−7)^{n}.
8. **Find Z^{−1}[3z/((z − 1)(z − 4))].** 4^{n} − 1.
9. **Solve y_{n+1} − 3y_{n} = 0 with y_{0} = 2.** Y = 2z/(z − 3), so y_{n} = 2(3^{n}).
10. **Find Z(u_{n+1}) if u_{n} = 2^{n}.** z[z/(z − 2) − 1] = 2z/(z − 2).
:::

# Quick Revision

:::panel
- U(z) = Σ u_{n} z^{−n}, n = 0 to ∞. The factor 1/z means a delay of one step.
- Z(1) = z/(z − 1), Z(a^{n}) = z/(z − a), Z(n) = z/(z − 1)^{2}, Z(n^{2}) = z(z + 1)/(z − 1)^{3}.
- Z(n^{p}) = −z d/dz Z(n^{p−1}).
- cos nθ: z(z − cos θ)/(z^{2} − 2z cos θ + 1). sin nθ: z sin θ/(z^{2} − 2z cos θ + 1).
- Damping: Z(a^{n}u_{n}) = U(z/a). Multiplication by n: −z dU/dz.
- Right shift: z^{−k}U(z). Left shift: Z(u_{n+1}) = z(U − u_{0}), Z(u_{n+2}) = z^{2}(U − u_{0} − u_{1}/z).
- Initial value: u_{0} = lim U(z) as z → ∞. Final value: lim (z − 1)U(z) as z → 1.
- Inverse: partial fractions of U(z)/z, then multiply by z.
- z/(z − a)^{2} gives n a^{n−1}.
- Difference equation: transform, put in y_{0} and y_{1}, solve for Y, partial fractions, inverse, check.
:::

# 3.8 Important Exam Questions

:::panel
1. Define the Z-transform. Find Z(a^{n}), Z(n) and Z(n^{2}).
2. Prove the recurrence formula Z(n^{p}) = −z d/dz Z(n^{p−1}).
3. Find the Z-transforms of cos nθ and sin nθ.
4. Find the Z-transforms of cosh nθ and sinh nθ.
5. Find the Z-transform of 2n + sin(nπ/4) + 1.
6. State and prove the damping rule and the shifting rules.
7. State and prove the initial value theorem and the final value theorem.
8. If U(z) = (2z^{2} + 3z + 12)/(z − 1)^{4}, find u_{0}, u_{1}, u_{2} and u_{3}.
9. Find the inverse Z-transform of (3z^{2} + 2z)/[(5z − 1)(5z + 2)].
10. Find the inverse Z-transform of (4z^{2} − 2z)/(z^{3} − 5z^{2} + 8z − 4).
11. Solve u_{n+2} − 5u_{n+1} + 6u_{n} = 2^{n} with u_{0} = u_{1} = 0.
12. Solve y_{n+2} + 2y_{n+1} + y_{n} = n with y_{0} = y_{1} = 0.
13. Solve y_{n+2} + 6y_{n+1} + 9y_{n} = 2^{n} with y_{0} = y_{1} = 0.
14. Find the transfer function and the step response of the digital filter y_{n} = 0.5 y_{n−1} + x_{n}.
:::
