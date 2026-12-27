---
code: BMATEC301
subject: Mathematics-III for EC Engineering
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with every step shown. The same paper is written by the ECE, Biomedical and allied branches. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so solve a few more problems of each type as well.
---

# Module 1: Fourier Series and Practical Harmonic Analysis

## Fourier Series over (0, 2π) :: Obtain the Fourier series of f(x) = (π − x)/2 in 0 < x < 2π. Hence deduce that π/4 = 1 − 1/3 + 1/5 − 1/7 + ... [7 marks]

The Fourier series of f(x) of period 2π is

**f(x) = a_{0}/2 + Σ a_{n} cos nx + Σ b_{n} sin nx**,   n = 1, 2, 3, ...

**Step 1: a_{0}**

a_{0} = (1/π) ∫_{0}^{2π} f(x) dx = (1/2π) ∫_{0}^{2π} (π − x) dx = (1/2π) [πx − x^{2}/2]_{0}^{2π} = (1/2π)(2π^{2} − 2π^{2}) = **0**

**Step 2: a_{n}**

a_{n} = (1/π) ∫_{0}^{2π} f(x) cos nx dx = (1/2π) ∫_{0}^{2π} (π − x) cos nx dx

By Bernoulli's rule, a_{n} = (1/2π) [(π − x)(sin nx)/n − (−1)(−cos nx/n^{2})]_{0}^{2π}

Since sin 2nπ = sin 0 = 0 and cos 2nπ = cos 0 = 1,

a_{n} = (1/2π) × (−1/n^{2})(1 − 1) = **0**

**Step 3: b_{n}**

b_{n} = (1/2π) ∫_{0}^{2π} (π − x) sin nx dx = (1/2π) [(π − x)(−cos nx/n) − (−1)(−sin nx/n^{2})]_{0}^{2π}

b_{n} = (1/2π) × (−1/n) [(−π)(1) − (π)(1)] = (1/2π)(2π/n) = **1/n**

**Fourier series**

**(π − x)/2 = Σ (sin nx)/n = sin x + (sin 2x)/2 + (sin 3x)/3 + (sin 4x)/4 + ...**

**Deduction**

Put x = π/2, a point where f is continuous. The left side is (π − π/2)/2 = π/4. On the right sin(π/2) = 1, sin π = 0, sin(3π/2) = −1, sin 2π = 0, sin(5π/2) = 1, and so on. Therefore

**π/4 = 1 − 1/3 + 1/5 − 1/7 + ...**

## Fourier Series over (−π, π) :: Find the Fourier series of f(x) = x − x^{2} in −π < x < π. Hence deduce that π^{2}/12 = 1/1^{2} − 1/2^{2} + 1/3^{2} − 1/4^{2} + ... [8 marks]

f(x) = a_{0}/2 + Σ a_{n} cos nx + Σ b_{n} sin nx. Here x is an odd function and x^{2} is an even function, which makes the integrals short.

**Step 1: a_{0}**

a_{0} = (1/π) ∫_{−π}^{π} (x − x^{2}) dx. The integral of x is 0, because x is odd. So

a_{0} = −(2/π) ∫_{0}^{π} x^{2} dx = −(2/π)(π^{3}/3) = **−2π^{2}/3**

**Step 2: a_{n}**

x cos nx is odd, so its integral is 0. x^{2} cos nx is even. So

a_{n} = −(2/π) ∫_{0}^{π} x^{2} cos nx dx = −(2/π) [x^{2}(sin nx)/n − 2x(−cos nx/n^{2}) + 2(−sin nx/n^{3})]_{0}^{π}

Using sin nπ = 0 and cos nπ = (−1)^{n},

a_{n} = −(2/π) × 2π(−1)^{n}/n^{2} = **−4(−1)^{n}/n^{2}** = 4(−1)^{n+1}/n^{2}

**Step 3: b_{n}**

x^{2} sin nx is odd, so its integral is 0. x sin nx is even. So

b_{n} = (2/π) ∫_{0}^{π} x sin nx dx = (2/π) [x(−cos nx/n) − (1)(−sin nx/n^{2})]_{0}^{π} = (2/π)(−π(−1)^{n}/n) = **2(−1)^{n+1}/n**

**Fourier series**

**x − x^{2} = −π^{2}/3 + 4 [cos x/1^{2} − cos 2x/2^{2} + cos 3x/3^{2} − ...] + 2 [sin x − (sin 2x)/2 + (sin 3x)/3 − ...]**

**Deduction**

Put x = 0. The left side is 0, every sine term is 0 and every cosine is 1:

0 = −π^{2}/3 + 4 [1/1^{2} − 1/2^{2} + 1/3^{2} − 1/4^{2} + ...]

**1/1^{2} − 1/2^{2} + 1/3^{2} − 1/4^{2} + ... = π^{2}/12**

## Fourier Series of an Even Function :: Obtain the Fourier series of f(x) = |x| in −π ≤ x ≤ π, and draw its graph. Hence show that 1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8. [7 marks]

f(−x) = |−x| = |x| = f(x), so f(x) is an **even function**. Hence b_{n} = 0 and only the constant and the cosine terms are present. For x > 0, |x| = x.

:::fig f(x) = |x| repeated with period 2π
type: draw
size: 460 112
arrow 20 25 445 25 navy
arrow 230 12 230 104 navy
line 70 25 150 85 red
line 150 85 230 25 red
line 230 25 310 85 red
line 310 85 390 25 red
line 310 25 310 85 hidden
line 150 25 150 85 hidden
text 150 12 "−π" center size=8
text 310 12 "π" center size=8
text 70 12 "−2π" center size=8
text 390 12 "2π" center size=8
text 238 12 "0" center size=8
text 442 12 "x" center size=8
text 222 96 "f(x)" right size=8
text 322 86 "π" left size=8
:::

a_{0} = (2/π) ∫_{0}^{π} x dx = (2/π)(π^{2}/2) = **π**

a_{n} = (2/π) ∫_{0}^{π} x cos nx dx = (2/π) [x(sin nx)/n − (1)(−cos nx/n^{2})]_{0}^{π}

a_{n} = (2/π) [cos nπ − 1]/n^{2} = **2[(−1)^{n} − 1]/(πn^{2})**

So a_{n} = 0 when n is even, and a_{n} = −4/(πn^{2}) when n is odd.

**|x| = π/2 − (4/π) [cos x/1^{2} + cos 3x/3^{2} + cos 5x/5^{2} + ...]**

**Deduction**

Put x = 0. Then |x| = 0 and every cosine is 1:

0 = π/2 − (4/π) [1/1^{2} + 1/3^{2} + 1/5^{2} + ...]

**1/1^{2} + 1/3^{2} + 1/5^{2} + ... = (π/2)(π/4) = π^{2}/8**

## Dirichlet's Conditions and the Square Wave :: Define a periodic function and state Dirichlet's conditions. Find the Fourier series of the periodic rectangular wave f(x) = −k for −π < x < 0 and f(x) = k for 0 < x < π, with f(x + 2π) = f(x). [7 marks]

**Periodic function**

A function f(x) is **periodic** if f(x + T) = f(x) for every x, where T is a positive constant. The smallest such T is the **period**. Example: sin x has the period 2π.

**Dirichlet's conditions**

f(x) can be expanded as a Fourier series in an interval of one period if

1. f(x) is periodic, single-valued and finite (bounded),
2. f(x) has only a finite number of discontinuities in one period,
3. f(x) has only a finite number of maxima and minima in one period.

At a point of continuity the series converges to f(x). At a jump it converges to the average of the left and right limits.

**Rectangular wave**

:::fig Rectangular (square) wave of period 2π and height k
type: draw
size: 460 116
arrow 20 58 445 58 navy
arrow 230 8 230 110 navy
line 70 92 150 92 red
line 150 92 150 24 red
line 150 24 230 24 red
line 230 24 230 92 red
line 230 92 310 92 red
line 310 92 310 24 red
line 310 24 390 24 red
line 390 24 390 92 red
text 150 97 "−π" center size=8
text 318 46 "π" left size=8
text 398 46 "2π" left size=8
text 442 45 "x" center size=8
text 222 90 "k" right size=8
text 238 21 "−k" left size=8
text 238 103 "f(x)" left size=8
:::

f(−x) = −f(x), so f(x) is an **odd function**. Therefore a_{0} = 0 and a_{n} = 0.

b_{n} = (2/π) ∫_{0}^{π} k sin nx dx = (2k/π) [−cos nx/n]_{0}^{π} = **(2k/nπ) [1 − (−1)^{n}]**

b_{n} = 0 when n is even and b_{n} = 4k/(nπ) when n is odd.

**f(x) = (4k/π) [sin x + (sin 3x)/3 + (sin 5x)/5 + ...]**

At x = π/2, f = k gives 1 − 1/3 + 1/5 − ... = π/4, which checks the result.

## Fourier Series of Arbitrary Period (Triangular Wave) :: Obtain the Fourier series of f(x) = πx for 0 ≤ x ≤ 1 and f(x) = π(2 − x) for 1 ≤ x ≤ 2. Hence deduce that 1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8. [7 marks]

The interval is (0, 2), so the period is 2l = 2 and **l = 1**.

f(x) = a_{0}/2 + Σ a_{n} cos nπx + Σ b_{n} sin nπx

Also f(2 − x) = π(2 − x) for 0 ≤ x ≤ 1, which is the value of f at 2 − x. So **f(2l − x) = f(x)**: f is even in (0, 2l). Hence b_{n} = 0, and the other integrals are twice the integrals over (0, 1).

:::fig Triangular wave of period 2 and height π
type: draw
size: 460 104
arrow 40 22 445 22 navy
arrow 80 10 80 100 navy
line 80 22 160 82 red
line 160 82 240 22 red
line 240 22 320 82 red
line 320 82 400 22 red
line 160 22 160 82 hidden
line 80 82 160 82 hidden
text 74 10 "0" right size=8
text 160 9 "1" center size=8
text 240 9 "2" center size=8
text 320 9 "3" center size=8
text 400 9 "4" center size=8
text 442 9 "x" center size=8
text 73 79 "π" right size=8
text 88 94 "f(x)" left size=8
:::

a_{0} = (2/l) ∫_{0}^{l} f(x) dx = 2 ∫_{0}^{1} πx dx = 2π(1/2) = **π**

a_{n} = 2 ∫_{0}^{1} πx cos nπx dx = 2π [x (sin nπx)/(nπ) + (cos nπx)/(n^{2}π^{2})]_{0}^{1}

a_{n} = 2π [(cos nπ − 1)/(n^{2}π^{2})] = **2[(−1)^{n} − 1]/(n^{2}π)**

a_{n} = 0 for even n and a_{n} = −4/(n^{2}π) for odd n.

**f(x) = π/2 − (4/π) [cos πx/1^{2} + cos 3πx/3^{2} + cos 5πx/5^{2} + ...]**

**Deduction**

Put x = 0. Then f(0) = 0 and all the cosines are 1:

0 = π/2 − (4/π)[1/1^{2} + 1/3^{2} + 1/5^{2} + ...], so **1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8**

## Half-Range Cosine and Sine Series :: (a) Expand f(x) = 2x − 1 as a half-range cosine series in 0 < x < 1. (b) Find the half-range sine series of f(x) = πx − x^{2} in 0 < x < π. [8 marks]

**(a) Half-range cosine series, l = 1**

f(x) = a_{0}/2 + Σ a_{n} cos nπx, with a_{n} = (2/l) ∫_{0}^{l} f(x) cos(nπx/l) dx

a_{0} = 2 ∫_{0}^{1} (2x − 1) dx = 2 [x^{2} − x]_{0}^{1} = **0**

a_{n} = 2 ∫_{0}^{1} (2x − 1) cos nπx dx = 2 [(2x − 1)(sin nπx)/(nπ) + 2 (cos nπx)/(n^{2}π^{2})]_{0}^{1}

a_{n} = **4[(−1)^{n} − 1]/(n^{2}π^{2})**: zero for even n, and −8/(n^{2}π^{2}) for odd n.

**2x − 1 = −(8/π^{2}) [cos πx/1^{2} + cos 3πx/3^{2} + cos 5πx/5^{2} + ...]**

**(b) Half-range sine series, l = π**

f(x) = Σ b_{n} sin nx, with b_{n} = (2/π) ∫_{0}^{π} f(x) sin nx dx

b_{n} = (2/π) ∫_{0}^{π} (πx − x^{2}) sin nx dx

= (2/π) [(πx − x^{2})(−cos nx/n) − (π − 2x)(−sin nx/n^{2}) + (−2)(cos nx/n^{3})]_{0}^{π}

The first term is 0 at both limits, because πx − x^{2} = 0 at x = 0 and x = π. The second is 0 because sin nπ = sin 0 = 0. So

b_{n} = (2/π)(−2/n^{3})[cos nπ − 1] = **4[1 − (−1)^{n}]/(πn^{3})**: zero for even n, and 8/(πn^{3}) for odd n.

**πx − x^{2} = (8/π) [sin x/1^{3} + sin 3x/3^{3} + sin 5x/5^{3} + ...]**

## Practical Harmonic Analysis :: The displacement y of a machine part is given below for the angle x. Find the constant term and the first two harmonics of the Fourier series of y. [8 marks]
| x° | 0 | 60 | 120 | 180 | 240 | 300 | 360 |
|---|---|---|---|---|---|---|---|
| y | 10 | 14 | 19 | 23 | 18 | 12 | 10 |

The value at 360° repeats the value at 0°, so it is left out. There are **N = 6** values.

y = a_{0}/2 + (a_{1} cos x + b_{1} sin x) + (a_{2} cos 2x + b_{2} sin 2x) + ...

**a_{0} = (2/N) Σy,   a_{n} = (2/N) Σ y cos nx,   b_{n} = (2/N) Σ y sin nx**

| x° | y | cos x | y cos x | sin x | y sin x | cos 2x | y cos 2x | sin 2x | y sin 2x |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 10 | 1 | 10 | 0 | 0 | 1 | 10 | 0 | 0 |
| 60 | 14 | 0.5 | 7 | 0.866 | 12.12 | −0.5 | −7 | 0.866 | 12.12 |
| 120 | 19 | −0.5 | −9.5 | 0.866 | 16.45 | −0.5 | −9.5 | −0.866 | −16.45 |
| 180 | 23 | −1 | −23 | 0 | 0 | 1 | 23 | 0 | 0 |
| 240 | 18 | −0.5 | −9 | −0.866 | −15.59 | −0.5 | −9 | 0.866 | 15.59 |
| 300 | 12 | 0.5 | 6 | −0.866 | −10.39 | −0.5 | −6 | −0.866 | −10.39 |
| **Sum** | **96** | | **−18.5** | | **2.59** | | **1.5** | | **0.87** |

a_{0} = (2/6)(96) = 32, so the **constant term is a_{0}/2 = 16**

a_{1} = (1/3)(−18.5) = **−6.17**,   b_{1} = (1/3)(2.59) = **0.86**

a_{2} = (1/3)(1.5) = **0.5**,   b_{2} = (1/3)(0.87) = **0.29**

**First harmonic:** −6.17 cos x + 0.86 sin x, with amplitude √(6.17^{2} + 0.86^{2}) = 6.23

**Second harmonic:** 0.5 cos 2x + 0.29 sin 2x, with amplitude √(0.5^{2} + 0.29^{2}) = 0.58

**y = 16 − 6.17 cos x + 0.86 sin x + 0.5 cos 2x + 0.29 sin 2x + ...**

# Module 2: Infinite Fourier Transforms

## Fourier Transform of 1 − x² :: Find the Fourier transform of f(x) = 1 − x^{2} for |x| ≤ 1 and f(x) = 0 for |x| > 1. Hence evaluate the integral from 0 to ∞ of [(x cos x − sin x)/x^{3}] cos(x/2) dx. [8 marks]

The Fourier transform is **F(u) = ∫_{−∞}^{∞} f(x) e^{iux} dx**. Here

F(u) = ∫_{−1}^{1} (1 − x^{2}) e^{iux} dx = ∫_{−1}^{1} (1 − x^{2})(cos ux + i sin ux) dx

(1 − x^{2}) sin ux is odd, so its integral is 0, and (1 − x^{2}) cos ux is even. So

F(u) = 2 ∫_{0}^{1} (1 − x^{2}) cos ux dx = 2 [(1 − x^{2})(sin ux)/u − (−2x)(−cos ux/u^{2}) + (−2)(−sin ux/u^{3})]_{0}^{1}

At x = 1 this gives −2 (cos u)/u^{2} + 2 (sin u)/u^{3}. At x = 0 every term is 0. Therefore

**F(u) = 4 (sin u − u cos u)/u^{3}**

**Evaluation of the integral**

By the inversion formula, f(x) = (1/2π) ∫_{−∞}^{∞} F(u) e^{−iux} du. F(u) is even, so

f(x) = (1/π) ∫_{0}^{∞} F(u) cos ux du = (4/π) ∫_{0}^{∞} [(sin u − u cos u)/u^{3}] cos ux du

Put x = 1/2. Then f(1/2) = 1 − 1/4 = 3/4:

(4/π) ∫_{0}^{∞} [(sin u − u cos u)/u^{3}] cos(u/2) du = 3/4

∫_{0}^{∞} [(sin u − u cos u)/u^{3}] cos(u/2) du = 3π/16

Change the sign, and write x for u:

**∫_{0}^{∞} [(x cos x − sin x)/x^{3}] cos(x/2) dx = −3π/16**

## Fourier Transform of a Rectangular Pulse :: Find the Fourier transform of f(x) = 1 for |x| < a and f(x) = 0 for |x| > a. Hence evaluate the integral of (sin x)/x from 0 to ∞. [6 marks]

:::fig The rectangular pulse and its transform, which is 2a at u = 0 and first becomes zero at u = π/a
type: draw
size: 460 100
arrow 20 25 200 25 navy
arrow 110 12 110 95 navy
line 65 25 65 70 red
line 65 70 155 70 red
line 155 70 155 25 red
text 65 12 "−a" center size=8
text 155 12 "a" center size=8
text 118 76 "1" left size=8
text 196 12 "x" center size=8
text 104 90 "f(x)" right size=8
arrow 250 35 450 35 navy
arrow 350 8 350 95 navy
line 350 85 358 83 red
line 358 83 366 76 red
line 366 76 374 65 red
line 374 65 382 52 red
line 382 52 390 41 red
line 390 41 395 35 red
line 395 35 404 28 red
line 404 28 414 25 red
line 414 25 424 28 red
line 424 28 436 35 red
line 350 85 342 83 red
line 342 83 334 76 red
line 334 76 326 65 red
line 326 65 318 52 red
line 318 52 310 41 red
line 310 41 305 35 red
line 305 35 296 28 red
line 296 28 286 25 red
line 286 25 276 28 red
line 276 28 264 35 red
text 359 88 "2a" left size=8
text 397 41 "π/a" left size=8
text 446 22 "u" center size=8
text 343 91 "F(u)" right size=8
:::

F(u) = ∫_{−∞}^{∞} f(x) e^{iux} dx = ∫_{−a}^{a} e^{iux} dx = [e^{iux}/(iu)]_{−a}^{a} = (e^{iau} − e^{−iau})/(iu)

Since e^{iθ} − e^{−iθ} = 2i sin θ,

**F(u) = 2 (sin au)/u for u ≠ 0**, and F(0) = 2a.

**Evaluation of the integral**

By the inversion formula f(x) = (1/2π) ∫_{−∞}^{∞} F(u) e^{−iux} du, so at x = 0

f(0) = (1/2π) ∫_{−∞}^{∞} 2 (sin au)/u du = 1

(sin au)/u is an even function of u, so (2/π) ∫_{0}^{∞} (sin au)/u du = 1. Put a = 1:

**∫_{0}^{∞} (sin x)/x dx = π/2**

## Fourier Sine and Cosine Transforms of an Exponential :: Find the Fourier cosine and sine transforms of f(x) = e^{−ax}, a > 0, x > 0. Hence evaluate the integrals from 0 to ∞ of (cos mx)/(a^{2} + x^{2}) dx and (x sin mx)/(a^{2} + x^{2}) dx. [7 marks]

**Cosine transform:** F_{c}(u) = ∫_{0}^{∞} f(x) cos ux dx.   **Sine transform:** F_{s}(u) = ∫_{0}^{∞} f(x) sin ux dx.

Use ∫ e^{−ax} cos ux dx = e^{−ax}(−a cos ux + u sin ux)/(a^{2} + u^{2}) and ∫ e^{−ax} sin ux dx = e^{−ax}(−a sin ux − u cos ux)/(a^{2} + u^{2}).

F_{c}(u) = [e^{−ax}(−a cos ux + u sin ux)/(a^{2} + u^{2})]_{0}^{∞} = 0 − (−a)/(a^{2} + u^{2}) = **a/(a^{2} + u^{2})**

F_{s}(u) = [e^{−ax}(−a sin ux − u cos ux)/(a^{2} + u^{2})]_{0}^{∞} = 0 − (−u)/(a^{2} + u^{2}) = **u/(a^{2} + u^{2})**

**Evaluation of the integrals**

**Inverse cosine transform:** f(x) = (2/π) ∫_{0}^{∞} F_{c}(u) cos ux du

e^{−ax} = (2/π) ∫_{0}^{∞} [a/(a^{2} + u^{2})] cos ux du, so ∫_{0}^{∞} (cos ux)/(a^{2} + u^{2}) du = (π/2a) e^{−ax}

Write m for x, and then x for u:

**∫_{0}^{∞} (cos mx)/(a^{2} + x^{2}) dx = (π/2a) e^{−am}**

**Inverse sine transform:** f(x) = (2/π) ∫_{0}^{∞} F_{s}(u) sin ux du

e^{−ax} = (2/π) ∫_{0}^{∞} [u/(a^{2} + u^{2})] sin ux du, and in the same way

**∫_{0}^{∞} (x sin mx)/(a^{2} + x^{2}) dx = (π/2) e^{−am}**,   m > 0

## Sine Transform with a Parameter :: (a) Find the Fourier sine transform of e^{−|x|} and hence show that the integral from 0 to ∞ of (x sin mx)/(1 + x^{2}) dx is (π/2) e^{−m}, m > 0. (b) Find the Fourier sine transform of e^{−ax}/x, a > 0. [7 marks]

**(a) Sine transform of e^{−|x|}**

For x > 0, |x| = x, so F_{s}(u) = ∫_{0}^{∞} e^{−x} sin ux dx

= [e^{−x}(−sin ux − u cos ux)/(1 + u^{2})]_{0}^{∞} = **u/(1 + u^{2})**

By the inverse sine transform, f(x) = (2/π) ∫_{0}^{∞} F_{s}(u) sin ux du:

e^{−x} = (2/π) ∫_{0}^{∞} [u/(1 + u^{2})] sin ux du

∫_{0}^{∞} (u sin ux)/(1 + u^{2}) du = (π/2) e^{−x}

Put x = m, and change the variable u to x:

**∫_{0}^{∞} (x sin mx)/(1 + x^{2}) dx = (π/2) e^{−m}**,   m > 0

**(b) Sine transform of e^{−ax}/x**

F_{s}(u) = ∫_{0}^{∞} (e^{−ax}/x) sin ux dx

Differentiate with respect to u under the integral sign:

dF_{s}/du = ∫_{0}^{∞} (e^{−ax}/x)(x cos ux) dx = ∫_{0}^{∞} e^{−ax} cos ux dx = a/(a^{2} + u^{2})

Integrate with respect to u: F_{s}(u) = tan^{−1}(u/a) + c

When u = 0, F_{s}(0) = 0, because sin 0 = 0. So c = 0 and

**F_{s}(u) = tan^{−1}(u/a)**

## Self-Reciprocal Function :: Find the Fourier transform of f(x) = e^{−a²x²}, a > 0. Hence show that e^{−x²/2} is self-reciprocal under the Fourier transform. [7 marks]

F(u) = ∫_{−∞}^{∞} e^{−a²x²} e^{iux} dx = ∫_{−∞}^{∞} e^{−(a²x² − iux)} dx

**Complete the square:** a^{2}x^{2} − iux = (ax − iu/2a)^{2} − (iu/2a)^{2} = (ax − iu/2a)^{2} + u^{2}/(4a^{2})

F(u) = e^{−u²/4a²} ∫_{−∞}^{∞} e^{−(ax − iu/2a)²} dx

Put t = ax − iu/2a, so that dx = dt/a. The limits remain −∞ to ∞:

F(u) = (e^{−u²/4a²}/a) ∫_{−∞}^{∞} e^{−t²} dt, and ∫_{−∞}^{∞} e^{−t²} dt = √π

**F(u) = (√π/a) e^{−u²/4a²}**

**Self-reciprocal property**

A function is **self-reciprocal** if its transform is the same function of u, except for a constant factor.

Put a^{2} = 1/2, that is a = 1/√2. Then f(x) = e^{−x²/2}, and 4a^{2} = 2:

F(u) = √π × √2 × e^{−u²/2} = **√(2π) e^{−u²/2}**

This is a constant times the same function of u. With the symmetric definition F(u) = (1/√(2π)) ∫_{−∞}^{∞} f(x) e^{iux} dx the constant is exactly 1. **So e^{−x²/2} is self-reciprocal.**

## Integral Equation :: Solve the integral equation: the integral from 0 to ∞ of f(θ) cos αθ dθ equals 1 − α for 0 ≤ α ≤ 1, and 0 for α > 1. Hence evaluate the integral of (sin^{2} t)/t^{2} from 0 to ∞. [7 marks]

The left side is the Fourier cosine transform of f(θ). So

F_{c}(α) = ∫_{0}^{∞} f(θ) cos αθ dθ = 1 − α for 0 ≤ α ≤ 1, and 0 for α > 1

**Solution of the equation**

By the inverse cosine transform,

f(θ) = (2/π) ∫_{0}^{∞} F_{c}(α) cos αθ dα = (2/π) ∫_{0}^{1} (1 − α) cos αθ dα

= (2/π) [(1 − α)(sin αθ)/θ − (−1)(−cos αθ/θ^{2})]_{0}^{1}

= (2/π) [0 − (cos θ)/θ^{2} − 0 + 1/θ^{2}]

**f(θ) = 2(1 − cos θ)/(πθ^{2})**

**Evaluation of the integral**

Put this f(θ) back in the given equation:

(2/π) ∫_{0}^{∞} [(1 − cos θ)/θ^{2}] cos αθ dθ = 1 − α,   0 ≤ α ≤ 1

Let α = 0: ∫_{0}^{∞} (1 − cos θ)/θ^{2} dθ = π/2

But 1 − cos θ = 2 sin^{2}(θ/2). So ∫_{0}^{∞} 2 sin^{2}(θ/2)/θ^{2} dθ = π/2

Put θ/2 = t, so θ = 2t and dθ = 2 dt: ∫_{0}^{∞} [2 sin^{2} t/(4t^{2})] 2 dt = π/2

**∫_{0}^{∞} (sin^{2} t)/t^{2} dt = π/2**

## Discrete Fourier Transform and FFT :: Define the discrete Fourier transform (DFT) and its inverse. Find the 4-point DFT of x(n) = {1, 2, 3, 4}. Verify it with the radix-2 fast Fourier transform (FFT). [8 marks]

**DFT:** X(k) = Σ x(n) W_{N}^{nk}, with n from 0 to N − 1 and k = 0, 1, ..., N − 1, where **W_{N} = e^{−2πi/N}**.

**Inverse DFT:** x(n) = (1/N) Σ X(k) W_{N}^{−nk}, with k from 0 to N − 1.

**DFT by the matrix**

For N = 4, W = e^{−iπ/2} = −i, so W^{0} = 1, W^{1} = −i, W^{2} = −1, W^{3} = i. The rows of the matrix are W^{nk}:

| k | n = 0 | n = 1 | n = 2 | n = 3 | X(k) with x = 1, 2, 3, 4 |
|---|---|---|---|---|---|
| 0 | 1 | 1 | 1 | 1 | 1 + 2 + 3 + 4 = **10** |
| 1 | 1 | −i | −1 | i | 1 − 2i − 3 + 4i = **−2 + 2i** |
| 2 | 1 | −1 | 1 | −1 | 1 − 2 + 3 − 4 = **−2** |
| 3 | 1 | i | −1 | −i | 1 + 2i − 3 − 4i = **−2 − 2i** |

**FFT (decimation in time)**

The FFT gives the same result with fewer operations: (N/2) log_{2} N complex multiplications in place of N^{2}. The input is split into even and odd terms: x(0), x(2) and x(1), x(3).

:::fig Four-point decimation-in-time FFT for x(n) = {1, 2, 3, 4}
type: draw
size: 460 150
text 42 122 "x(0) = 1" right size=8
text 42 90 "x(2) = 3" right size=8
text 42 52 "x(1) = 2" right size=8
text 42 20 "x(3) = 4" right size=8
arrow 50 125 185 125 navy
arrow 50 93 185 93 navy
arrow 50 125 183 95 navy
arrow 50 93 183 123 navy
arrow 50 55 185 55 navy
arrow 50 23 185 23 navy
arrow 50 55 183 25 navy
arrow 50 23 183 53 navy
text 150 82 "−1" center size=8
text 150 12 "−1" center size=8
text 192 130 "4" left bold size=8
text 192 98 "−2" left bold size=8
text 192 60 "6" left bold size=8
text 192 28 "−2" left bold size=8
arrow 212 125 372 125 red
arrow 212 93 372 93 red
arrow 212 55 372 55 red
arrow 212 23 372 23 red
arrow 212 125 370 57 red
arrow 212 93 370 25 red
arrow 212 55 370 123 red
arrow 212 23 370 91 red
text 232 43 "× 1" center size=8
text 236 11 "× (−i)" center size=8
text 340 44 "−1" center size=8
text 340 12 "−1" center size=8
text 380 122 "X(0) = 10" left size=8
text 380 90 "X(1) = −2 + 2i" left size=8
text 380 52 "X(2) = −2" left size=8
text 380 20 "X(3) = −2 − 2i" left size=8
:::

**Stage 1:** x(0) + x(2) = 4, x(0) − x(2) = −2, x(1) + x(3) = 6, x(1) − x(3) = −2

**Stage 2:** X(0) = 4 + 6 = 10,   X(2) = 4 − 6 = −2

X(1) = −2 + (−i)(−2) = −2 + 2i,   X(3) = −2 − (−i)(−2) = −2 − 2i

**X(k) = {10, −2 + 2i, −2, −2 − 2i}**, the same as before.

# Module 3: Z-Transforms

## Z-Transforms of Standard Functions :: Define the Z-transform. Find the Z-transforms of a^{n}, n and n^{2}. Hence find Z(3^{n} + 4n + n^{2}). [7 marks]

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

## Z-Transforms of cos nθ and sin nθ :: Find the Z-transforms of cos nθ and sin nθ. Hence find the Z-transforms of a^{n} cos nθ and cos(nπ/2). [7 marks]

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

## Z-Transforms of cosh nθ and sinh nθ :: Find the Z-transforms of cosh nθ and sinh nθ. Hence find the Z-transform of 2^{n} sinh nθ. [7 marks]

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

## Shifting Rules and the Initial Value Theorem :: State and prove the initial value theorem. State the shifting rules. If U(z) = (2z^{2} + 3z + 12)/(z − 1)^{4}, find u_{0}, u_{1}, u_{2} and u_{3}. [8 marks]

**Initial value theorem:** if Z(u_{n}) = U(z), then **u_{0} = lim U(z) as z → ∞**.

**Proof:** U(z) = u_{0} + u_{1}/z + u_{2}/z^{2} + u_{3}/z^{3} + ... As z → ∞ every term after the first tends to 0, so the limit is u_{0}. In the same way,

u_{1} = lim z[U(z) − u_{0}],   u_{2} = lim z^{2}[U(z) − u_{0} − u_{1}/z],   u_{3} = lim z^{3}[U(z) − u_{0} − u_{1}/z − u_{2}/z^{2}]

**Final value theorem:** lim u_{n} as n → ∞ is the limit of (z − 1)U(z) as z → 1.

**Shifting rules**

- **Right shift:** Z(u_{n−k}) = z^{−k} U(z), k > 0
- **Left shift:** Z(u_{n+1}) = z[U(z) − u_{0}] and Z(u_{n+2}) = z^{2}[U(z) − u_{0} − u_{1}/z]

**Problem**

Divide the numerator and the denominator by z^{4}:

U(z) = (1/z^{2}) (2 + 3/z + 12/z^{2})/(1 − 1/z)^{4}

**u_{0}** = lim U(z) = 0 × 2 = **0**

**u_{1}** = lim z U(z) = lim (1/z)(2 + 3/z + 12/z^{2})/(1 − 1/z)^{4} = **0**

**u_{2}** = lim z^{2} U(z) = lim (2 + 3/z + 12/z^{2})/(1 − 1/z)^{4} = **2**

**u_{3}** = lim z^{3}[U(z) − 2/z^{2}] = lim z [(2z^{4} + 3z^{3} + 12z^{2})/(z − 1)^{4} − 2]

(z − 1)^{4} = z^{4} − 4z^{3} + 6z^{2} − 4z + 1, so the bracket is (11z^{3} + 8z − 2)/(z − 1)^{4}

u_{3} = lim z(11z^{3} + 8z − 2)/(z − 1)^{4} = **11**

## Inverse Z-Transform by Partial Fractions :: Find the inverse Z-transforms of (a) (3z^{2} + 2z)/[(5z − 1)(5z + 2)] and (b) (4z^{2} − 2z)/(z^{3} − 5z^{2} + 8z − 4). [8 marks]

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

## Difference Equation, Repeated Root :: Solve y_{n+2} + 2y_{n+1} + y_{n} = n with y_{0} = 0 and y_{1} = 0, using Z-transforms. [8 marks]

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

## Difference Equation, Distinct Roots :: Solve u_{n+2} − 5u_{n+1} + 6u_{n} = 2^{n} with u_{0} = 0 and u_{1} = 0, using Z-transforms. [8 marks]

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

# Module 4: Ordinary Differential Equations of Higher Order

## Homogeneous Equations of Higher Order :: Solve (a) y''' − 2y'' + 4y' − 8y = 0 and (b) (4D^{4} − 8D^{3} − 7D^{2} + 11D + 6) y = 0. [7 marks]

**Rules for the complementary function**

| Roots of the auxiliary equation | Part of the solution |
|---|---|
| Real and different: m_{1}, m_{2} | c_{1}e^{m₁x} + c_{2}e^{m₂x} |
| Real and equal: m, m | (c_{1} + c_{2}x)e^{mx} |
| Complex: α ± iβ | e^{αx}(c_{1} cos βx + c_{2} sin βx) |

**(a)** The equation is (D^{3} − 2D^{2} + 4D − 8) y = 0, with D = d/dx.

**Auxiliary equation:** m^{3} − 2m^{2} + 4m − 8 = 0

m^{2}(m − 2) + 4(m − 2) = 0, so (m − 2)(m^{2} + 4) = 0

m = 2, and m = ±2i

**y = c_{1}e^{2x} + c_{2} cos 2x + c_{3} sin 2x**

**(b)** **Auxiliary equation:** 4m^{4} − 8m^{3} − 7m^{2} + 11m + 6 = 0

**By inspection,** m = −1: 4 + 8 − 7 − 11 + 6 = 0, so m = −1 is a root. m = 2: 64 − 64 − 28 + 22 + 6 = 0, so m = 2 is a root.

Synthetic division:

| | 4 | −8 | −7 | 11 | 6 |
|---|---|---|---|---|---|
| m = −1 | | −4 | 12 | −5 | −6 |
| | 4 | −12 | 5 | 6 | **0** |
| m = 2 | | 8 | −8 | −6 | |
| | 4 | −4 | −3 | **0** | |

The remaining factor is 4m^{2} − 4m − 3 = 0, that is (2m − 3)(2m + 1) = 0, so m = 3/2 and m = −1/2.

The four roots −1, 2, 3/2 and −1/2 are real and different.

**y = c_{1}e^{−x} + c_{2}e^{2x} + c_{3}e^{3x/2} + c_{4}e^{−x/2}**

## Particular Integral: Exponential and Sine :: Solve (D^{3} + 2D^{2} + D) y = e^{2x} + sin 2x. [7 marks]

The solution is y = complementary function (y_{c}) + particular integral (y_{p}).

**Complementary function**

**Auxiliary equation:** m^{3} + 2m^{2} + m = 0, so m(m + 1)^{2} = 0 and m = 0, −1, −1

y_{c} = c_{1} + (c_{2} + c_{3}x)e^{−x}

**Particular integral**

y_{p} = [1/(D^{3} + 2D^{2} + D)] e^{2x} + [1/(D^{3} + 2D^{2} + D)] sin 2x = P_{1} + P_{2}

**P_{1}:** for e^{ax} put D = a = 2: P_{1} = e^{2x}/(8 + 8 + 2) = **e^{2x}/18**

**P_{2}:** for sin ax put D^{2} = −a^{2} = −4:

D^{3} + 2D^{2} + D = D(−4) + 2(−4) + D = −3D − 8

P_{2} = −sin 2x/(3D + 8). Multiply above and below by (3D − 8):

P_{2} = −(3D − 8) sin 2x/(9D^{2} − 64) = −(3D − 8) sin 2x/(−36 − 64)

= (3D − 8) sin 2x/100 = (6 cos 2x − 8 sin 2x)/100 = **(3 cos 2x − 4 sin 2x)/50**

**Complete solution**

**y = c_{1} + (c_{2} + c_{3}x)e^{−x} + e^{2x}/18 + (3 cos 2x − 4 sin 2x)/50**

## Particular Integral: Polynomial :: Solve y'' + 3y' + 2y = 1 + 3x + x^{2}. [6 marks]

In operator form, (D^{2} + 3D + 2) y = 1 + 3x + x^{2}

**Complementary function**

m^{2} + 3m + 2 = 0, so (m + 1)(m + 2) = 0 and m = −1, −2

y_{c} = c_{1}e^{−x} + c_{2}e^{−2x}

**Particular integral**

y_{p} = [1/(D^{2} + 3D + 2)](x^{2} + 3x + 1) = ½ [1 + (3D + D^{2})/2]^{−1} (x^{2} + 3x + 1)

Expand by (1 + t)^{−1} = 1 − t + t^{2} − ..., keeping powers up to D^{2} only, because the third derivative of x^{2} is 0:

[1 + (3D + D^{2})/2]^{−1} = 1 − (3D + D^{2})/2 + 9D^{2}/4 = 1 − 3D/2 + 7D^{2}/4

Now D(x^{2} + 3x + 1) = 2x + 3 and D^{2}(x^{2} + 3x + 1) = 2. So

y_{p} = ½ [x^{2} + 3x + 1 − (3/2)(2x + 3) + (7/4)(2)]

= ½ [x^{2} + 3x + 1 − 3x − 9/2 + 7/2] = ½ [x^{2} + 0] = **x^{2}/2**

**Check:** y = x^{2}/2 gives y'' + 3y' + 2y = 1 + 3x + x^{2}, the right side.

**Complete solution**

**y = c_{1}e^{−x} + c_{2}e^{−2x} + x^{2}/2**

## Method of Variation of Parameters :: Solve y'' + y = tan x by the method of variation of parameters. [7 marks]

**Complementary function**

m^{2} + 1 = 0, so m = ±i and y_{c} = c_{1} cos x + c_{2} sin x

**Variation of parameters**

Let the solution be **y = A cos x + B sin x**, where A and B are functions of x.

Take y_{1} = cos x, y_{2} = sin x and φ(x) = tan x.

**Wronskian:** W = y_{1}y_{2}' − y_{2}y_{1}' = cos x (cos x) − sin x (−sin x) = cos^{2} x + sin^{2} x = 1

**A' = −y_{2}φ/W   and   B' = y_{1}φ/W**

**Finding A**

A' = −sin x tan x = −sin^{2} x/cos x = −(1 − cos^{2} x)/cos x = −sec x + cos x

A = ∫(−sec x + cos x) dx = −log(sec x + tan x) + sin x + k_{1}

**Finding B**

B' = cos x tan x = sin x

B = ∫ sin x dx = −cos x + k_{2}

**Complete solution**

y = [−log(sec x + tan x) + sin x + k_{1}] cos x + [−cos x + k_{2}] sin x

The terms sin x cos x and −cos x sin x cancel:

**y = k_{1} cos x + k_{2} sin x − cos x log(sec x + tan x)**

## Cauchy's Differential Equation :: Write the method for Cauchy's linear differential equation. Solve (a) x^{2}y'' + xy' + 9y = 16 cos(log x) and (b) x^{2}y'' − 3xy' + 4y = 1 + x^{2}. [8 marks]

**Method**

The equation a_{0}x^{2}y'' + a_{1}xy' + a_{2}y = φ(x) has variable coefficients. Put **t = log x, that is x = e^{t}**. With D = d/dt,

**xy' = Dy   and   x^{2}y'' = D(D − 1)y**

The equation then has constant coefficients.

**(a)** [D(D − 1) + D + 9] y = 16 cos t, so (D^{2} + 9) y = 16 cos t

m^{2} + 9 = 0, m = ±3i, and y_{c} = c_{1} cos 3t + c_{2} sin 3t

y_{p} = 16 cos t/(D^{2} + 9). Put D^{2} = −1: y_{p} = 16 cos t/8 = 2 cos t

With t = log x,

**y = c_{1} cos(3 log x) + c_{2} sin(3 log x) + 2 cos(log x)**

**(b)** [D(D − 1) − 3D + 4] y = 1 + e^{2t}, so (D^{2} − 4D + 4) y = 1 + e^{2t}

(m − 2)^{2} = 0, m = 2, 2, and y_{c} = (c_{1} + c_{2}t)e^{2t}

**For the term 1** (that is e^{0t}) put D = 0: 1/4

**For the term e^{2t}** put D = 2: the denominator (D − 2)^{2} becomes 0. So multiply by t and differentiate the denominator, twice:

e^{2t}/(D − 2)^{2} = t e^{2t}/[2(D − 2)] = t^{2}e^{2t}/2

y = (c_{1} + c_{2}t)e^{2t} + 1/4 + t^{2}e^{2t}/2. Put t = log x and e^{2t} = x^{2}:

**y = (c_{1} + c_{2} log x) x^{2} + 1/4 + (x^{2}/2)(log x)^{2}**

## Legendre's Differential Equation :: Solve (1 + x)^{2}y'' + (1 + x)y' + y = sin[2 log(1 + x)]. [7 marks]

This is **Legendre's linear equation**, of the form (ax + b)^{2}y'' + k_{1}(ax + b)y' + k_{2}y = φ(x), with a = 1 and b = 1.

**Substitution**

Put **t = log(1 + x), that is 1 + x = e^{t}**. With D = d/dt, the general rules are

(ax + b)y' = aDy   and   (ax + b)^{2}y'' = a^{2}D(D − 1)y

Here a = 1, so (1 + x)y' = Dy and (1 + x)^{2}y'' = D(D − 1)y.

The equation becomes [D(D − 1) + D + 1] y = sin 2t

**(D^{2} + 1) y = sin 2t**

**Complementary function**

m^{2} + 1 = 0, so m = ±i and y_{c} = c_{1} cos t + c_{2} sin t

**Particular integral**

y_{p} = sin 2t/(D^{2} + 1). Put D^{2} = −2^{2} = −4:

y_{p} = sin 2t/(−4 + 1) = −(1/3) sin 2t

**Complete solution**

y = c_{1} cos t + c_{2} sin t − (1/3) sin 2t. With t = log(1 + x),

**y = c_{1} cos[log(1 + x)] + c_{2} sin[log(1 + x)] − (1/3) sin[2 log(1 + x)]**

## Application to L-C-R and L-C Circuits :: (a) An L-C-R series circuit has L = 1 H, R = 6 Ω, C = 0.04 F and a constant e.m.f. of 100 V. The charge and the current are zero at t = 0. Find the charge and the current at any time t. (b) Write the equation of an L-C circuit with e.m.f. E sin ωt, and find q when ω^{2} is not equal to 1/LC. [8 marks]

:::fig L-C-R series circuit
type: draw
size: 460 112
line 110 90 170 90 navy
poly 170 82 215 82 215 98 170 98 fill=cream
text 192 87 "L = 1 H" center size=7.5
line 215 90 250 90 navy
poly 250 82 295 82 295 98 250 98 fill=blue
text 272 87 "R = 6 Ω" center size=7.5
line 295 90 350 90 navy
line 350 90 350 60 navy
line 334 60 366 60 navy
line 334 52 366 52 navy
line 350 52 350 18 navy
line 350 18 110 18 navy
line 110 18 110 40 navy
circle 110 54 14 fill=green
text 110 51 "E" center bold size=8
line 110 68 110 90 navy
text 373 53 "C = 0.04 F" left size=7.5
text 90 51 "100 V" right size=7.5
arrow 130 100 158 100 red
text 144 104 "i" center size=8
:::

**(a) L-C-R circuit**

By Kirchhoff's voltage law, L di/dt + Ri + q/C = E, and i = dq/dt. So

L d^{2}q/dt^{2} + R dq/dt + q/C = E, that is **q'' + 6q' + 25q = 100**, since 1/C = 25

m^{2} + 6m + 25 = 0, so m = [−6 ± √(36 − 100)]/2 = −3 ± 4i

q_{c} = e^{−3t}(c_{1} cos 4t + c_{2} sin 4t),   q_{p} = 100/25 = 4

q = 4 + e^{−3t}(c_{1} cos 4t + c_{2} sin 4t)

At t = 0, q = 0: c_{1} = −4.   At t = 0, i = q' = −3c_{1} + 4c_{2} = 0: c_{2} = −3.

**q = 4 − e^{−3t}(4 cos 4t + 3 sin 4t) coulomb**

i = dq/dt = e^{−3t}[3(4 cos 4t + 3 sin 4t) + 16 sin 4t − 12 cos 4t]

**i = 25 e^{−3t} sin 4t ampere**

As t increases the current dies out, and the charge settles at CE = 4 C.

**(b) L-C circuit**

L q'' + q/C = E sin ωt. Divide by L and write p^{2} = 1/LC: (D^{2} + p^{2}) q = (E/L) sin ωt

q_{c} = c_{1} cos pt + c_{2} sin pt,   q_{p} = (E/L) sin ωt/(p^{2} − ω^{2})

**q = c_{1} cos pt + c_{2} sin pt + E sin ωt/[L(p^{2} − ω^{2})]**

When ω = p the denominator is zero and the oscillations grow with time: this is **resonance**.

# Module 5: Curve Fitting, Correlation and Regression

## Fitting a Straight Line :: Explain the principle of least squares. Fit a straight line y = a + bx to the data below, and estimate y when x = 6. [7 marks]
| x | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| y | 3 | 5 | 6 | 9 | 12 |

**Principle of least squares**

Let (x_{1}, y_{1}), ..., (x_{n}, y_{n}) be the given points and y = f(x) the curve to be fitted. The **residual** at a point is y_{i} − f(x_{i}). The curve of best fit is the one for which the **sum of the squares of the residuals, S = Σ[y_{i} − f(x_{i})]^{2}, is the least**.

For y = a + bx, S = Σ(y − a − bx)^{2}. For a minimum, ∂S/∂a = 0 and ∂S/∂b = 0. These give the **normal equations**:

**Σy = na + bΣx   and   Σxy = aΣx + bΣx^{2}**

**Table**

| x | y | xy | x^{2} |
|---|---|---|---|
| 1 | 3 | 3 | 1 |
| 2 | 5 | 10 | 4 |
| 3 | 6 | 18 | 9 |
| 4 | 9 | 36 | 16 |
| 5 | 12 | 60 | 25 |
| **15** | **35** | **127** | **55** |

**Solution**

Here n = 5. The normal equations are

5a + 15b = 35   and   15a + 55b = 127

Multiply the first by 3: 15a + 45b = 105. Subtract from the second: 10b = 22, so **b = 2.2**

5a = 35 − 33 = 2, so **a = 0.4**

**The line of best fit is y = 0.4 + 2.2x**

When x = 6, y = 0.4 + 13.2 = **13.6**

## Fitting a Parabola :: Fit a second-degree parabola y = a + bx + cx^{2} to the data below by the method of least squares. [8 marks]
| x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| y | 2 | 3 | 7 | 12 | 20 |

The **normal equations** for y = a + bx + cx^{2} are

Σy = na + bΣx + cΣx^{2}

Σxy = aΣx + bΣx^{2} + cΣx^{3}

Σx^{2}y = aΣx^{2} + bΣx^{3} + cΣx^{4}

| x | y | x^{2} | x^{3} | x^{4} | xy | x^{2}y |
|---|---|---|---|---|---|---|
| 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| 1 | 3 | 1 | 1 | 1 | 3 | 3 |
| 2 | 7 | 4 | 8 | 16 | 14 | 28 |
| 3 | 12 | 9 | 27 | 81 | 36 | 108 |
| 4 | 20 | 16 | 64 | 256 | 80 | 320 |
| **10** | **44** | **30** | **100** | **354** | **133** | **459** |

With n = 5 the equations are

5a + 10b + 30c = 44   ... (1)

10a + 30b + 100c = 133   ... (2)

30a + 100b + 354c = 459   ... (3)

(2) − 2 × (1): 10b + 40c = 45   ... (4)

(3) − 6 × (1): 40b + 174c = 195   ... (5)

(5) − 4 × (4): 14c = 15, so **c = 1.0714**

From (4): b = (45 − 42.857)/10 = **0.2143**

From (1): a = (44 − 2.143 − 32.143)/5 = **1.9429**

**y = 1.943 + 0.214x + 1.071x^{2}**

**Check:** at x = 4, y = 1.943 + 0.857 + 17.143 = 19.94, close to the given value 20.

## Fitting a Power Curve :: Fit a curve of the form y = ax^{b} to the data below by the method of least squares. [8 marks]
| x | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| y | 1.5 | 4.2 | 7.9 | 11.8 | 16.6 |

Take natural logarithms on both sides of y = ax^{b}:

log y = log a + b log x

Put **Y = log y, X = log x and A = log a**. The curve becomes the straight line **Y = A + bX**, with the normal equations

ΣY = nA + bΣX   and   ΣXY = AΣX + bΣX^{2}

| x | y | X = log x | Y = log y | XY | X^{2} |
|---|---|---|---|---|---|
| 1 | 1.5 | 0 | 0.4055 | 0 | 0 |
| 2 | 4.2 | 0.6931 | 1.4351 | 0.9947 | 0.4805 |
| 3 | 7.9 | 1.0986 | 2.0669 | 2.2707 | 1.2069 |
| 4 | 11.8 | 1.3863 | 2.4681 | 3.4215 | 1.9218 |
| 5 | 16.6 | 1.6094 | 2.8094 | 4.5216 | 2.5903 |
| **Sum** | | **4.7875** | **9.1849** | **11.2085** | **6.1995** |

The normal equations are

5A + 4.7875b = 9.1849   and   4.7875A + 6.1995b = 11.2085

b = (nΣXY − ΣXΣY)/(nΣX^{2} − (ΣX)^{2}) = (56.0425 − 43.9727)/(30.9975 − 22.9202) = 12.0698/8.0773 = **1.494**

A = (9.1849 − 4.7875 × 1.494)/5 = (9.1849 − 7.1525)/5 = 0.4065

a = e^{A} = e^{0.4065} = **1.50**

**The curve of best fit is y = 1.50 x^{1.494}**

**Check:** at x = 4, y = 1.50 × 4^{1.494} = 1.50 × 7.93 = 11.9, close to 11.8.

## Coefficient of Correlation and Lines of Regression :: Define correlation and regression. Find the coefficient of correlation and the two lines of regression for the data below. Estimate y when x = 7. [8 marks]
| x | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| y | 5 | 7 | 9 | 8 | 11 |

**Correlation** is the relation between two variables in which a change in one goes with a change in the other. Its strength is measured by the **coefficient of correlation r**, which lies between −1 and 1. **Regression** is the average relation between the variables, and it is used to estimate one from the other.

x̄ = 30/5 = 6 and ȳ = 40/5 = 8. Let X = x − x̄ and Y = y − ȳ.

| x | y | X | Y | X^{2} | Y^{2} | XY |
|---|---|---|---|---|---|---|
| 2 | 5 | −4 | −3 | 16 | 9 | 12 |
| 4 | 7 | −2 | −1 | 4 | 1 | 2 |
| 6 | 9 | 0 | 1 | 0 | 1 | 0 |
| 8 | 8 | 2 | 0 | 4 | 0 | 0 |
| 10 | 11 | 4 | 3 | 16 | 9 | 12 |
| **30** | **40** | **0** | **0** | **40** | **20** | **26** |

**Coefficient of correlation**

**r = ΣXY/√(ΣX^{2} ΣY^{2})** = 26/√(40 × 20) = 26/28.284 = **0.919**

There is a high positive correlation between x and y.

**Lines of regression**

**Regression coefficients:** b_{yx} = ΣXY/ΣX^{2} = 26/40 = 0.65 and b_{xy} = ΣXY/ΣY^{2} = 26/20 = 1.3

**y on x:** y − ȳ = b_{yx}(x − x̄): y − 8 = 0.65(x − 6), so **y = 0.65x + 4.1**

**x on y:** x − x̄ = b_{xy}(y − ȳ): x − 6 = 1.3(y − 8), so **x = 1.3y − 4.4**

**Check:** r = √(b_{yx} b_{xy}) = √(0.65 × 1.3) = √0.845 = 0.919

**Estimate:** when x = 7, y = 0.65 × 7 + 4.1 = **8.65**

## Rank Correlation :: Define rank correlation. The marks of eight students in Mathematics and Physics are given below. Find the coefficient of rank correlation and comment on it. [7 marks]
| Student | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Mathematics | 62 | 75 | 48 | 90 | 55 | 81 | 40 | 68 |
| Physics | 58 | 84 | 60 | 76 | 52 | 70 | 45 | 66 |

**Rank correlation** is the correlation between the ranks (positions) of the items in two orders of merit, and not between their actual values. It is useful for qualities that can be ranked but not measured, such as beauty or honesty.

**Spearman's formula: ρ = 1 − 6Σd^{2}/[n(n^{2} − 1)]**, where d is the difference of the two ranks of an item and n is the number of items.

Give rank 1 to the highest mark in each subject.

| Student | Maths | Physics | Rank R_{1} | Rank R_{2} | d = R_{1} − R_{2} | d^{2} |
|---|---|---|---|---|---|---|
| A | 62 | 58 | 5 | 6 | −1 | 1 |
| B | 75 | 84 | 3 | 1 | 2 | 4 |
| C | 48 | 60 | 7 | 5 | 2 | 4 |
| D | 90 | 76 | 1 | 2 | −1 | 1 |
| E | 55 | 52 | 6 | 7 | −1 | 1 |
| F | 81 | 70 | 2 | 3 | −1 | 1 |
| G | 40 | 45 | 8 | 8 | 0 | 0 |
| H | 68 | 66 | 4 | 4 | 0 | 0 |
| **Sum** | | | | | **0** | **12** |

ρ = 1 − (6 × 12)/[8(64 − 1)] = 1 − 72/504 = 1 − 0.143 = **0.857**

**Comment:** ρ is positive and close to 1. So a student who is good in Mathematics is generally good in Physics also.

**Equal ranks:** if m items have the same value, each gets the average of the ranks they would occupy, and (m^{3} − m)/12 is added to Σd^{2} for every such group.

## Angle between the Regression Lines :: Show that if θ is the angle between the two lines of regression, then tan θ = [(1 − r^{2})/r] × [σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2})]. Explain the cases r = 0 and r = ±1. [7 marks]

**Slopes of the two lines**

**y on x:** y − ȳ = r(σ_{y}/σ_{x})(x − x̄), with slope m_{1} = r σ_{y}/σ_{x}

**x on y:** x − x̄ = r(σ_{x}/σ_{y})(y − ȳ), that is y − ȳ = (σ_{y}/(r σ_{x}))(x − x̄), with slope m_{2} = σ_{y}/(r σ_{x})

**Proof**

tan θ = (m_{2} − m_{1})/(1 + m_{1}m_{2})

m_{2} − m_{1} = (σ_{y}/σ_{x})(1/r − r) = (σ_{y}/σ_{x})(1 − r^{2})/r

m_{1}m_{2} = (r σ_{y}/σ_{x}) × σ_{y}/(r σ_{x}) = σ_{y}^{2}/σ_{x}^{2}

1 + m_{1}m_{2} = (σ_{x}^{2} + σ_{y}^{2})/σ_{x}^{2}

tan θ = (σ_{y}/σ_{x}) × [(1 − r^{2})/r] × σ_{x}^{2}/(σ_{x}^{2} + σ_{y}^{2})

**tan θ = [(1 − r^{2})/r] × [σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2})]**

**Meaning of the special cases**

- **r = 0:** tan θ = ∞, so θ = 90°. The lines are perpendicular (y = ȳ and x = x̄). The variables are not correlated, and neither can be estimated from the other.
- **r = ±1:** tan θ = 0, so θ = 0. The two lines coincide. The correlation is perfect, and each variable gives the other exactly.
- For the values in between, the smaller the angle, the stronger the correlation.

**Example**

If σ_{x} = σ_{y} and r = 0.5, then tan θ = (0.75/0.5) × (1/2) = 0.75, so θ = 36.87°.

## Means and Correlation from Regression Lines :: The two regression lines are x − 2y + 12 = 0 and 25x − 32y + 102 = 0, and the variance of x is 16. Find the means of x and y, the coefficient of correlation, the standard deviation of y and the standard error of estimate of y. [8 marks]

**Means**

Both lines pass through the point (x̄, ȳ). So

x̄ − 2ȳ = −12   and   25x̄ − 32ȳ = −102

From the first, x̄ = 2ȳ − 12. Put this in the second: 50ȳ − 300 − 32ȳ = −102, so 18ȳ = 198

**ȳ = 11   and   x̄ = 10**

**Coefficient of correlation**

Let the first line be y on x: y = x/2 + 6, so b_{yx} = 0.5

Let the second line be x on y: x = (32/25)y − 102/25, so b_{xy} = 1.28

r^{2} = b_{yx} b_{xy} = 0.5 × 1.28 = 0.64, which is less than 1, so the choice of the lines is right.

Both coefficients are positive, so **r = +0.8**

(With the opposite choice, b_{xy} = 2 and b_{yx} = 25/32, and the product 1.5625 is more than 1, which is impossible.)

**Standard deviation of y**

σ_{x} = √16 = 4, and b_{yx} = r σ_{y}/σ_{x}

σ_{y} = b_{yx} σ_{x}/r = (0.5 × 4)/0.8 = **2.5**

**Standard error of estimate of y**

It measures the average scatter of the observed values of y about the line of regression of y on x:

S_{y} = σ_{y} √(1 − r^{2}) = 2.5 × √(1 − 0.64) = 2.5 × 0.6 = **1.5**
