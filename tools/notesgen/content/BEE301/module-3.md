---
code: BEE301
subject: Engineering Mathematics for EEE
scheme: VTU 2022 Scheme
module: 3
title: Fourier Series
syllabus: Periodic functions, Dirichlet's condition, conditions for a Fourier series expansion, Fourier series of functions with period 2π and with arbitrary period. Half-range Fourier series. Practical harmonic analysis. Application to variation of periodic current. Self-study: typical waveforms, complex form of Fourier series. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 3.1 Periodic Functions

A function f(x) is **periodic** if there is a positive number T such that

**f(x + T) = f(x) for every x.**

The smallest such number T is the **period** of f(x). The graph repeats itself after every interval of length T, so it is enough to know the function in one period.

| Function | Period |
|---|---|
| sin x, cos x, sec x, cosec x | 2π |
| tan x, cot x | π |
| sin nx, cos nx (n = 1, 2, 3, ...) | 2π/n |
| tan nx | π/n |
| sin(2πx/T), cos(2πx/T) | T |
| a constant | every number; it has no smallest period |

If f(x) and g(x) both have the period T, then af(x) + bg(x) also has the period T. This is why a sum of the terms cos nx and sin nx has the period 2π.

Electrical engineering is full of periodic signals: the supply voltage, the output of a rectifier or an inverter, the magnetising current of a transformer, the sweep voltage of an oscilloscope.

:::fig Four periodic waves of electrical engineering
type: draw
size: 460 181.6
arrow 8 135.6 218 135.6 navy
arrow 12 105.6 12 175.6 navy
pline 12.0 159.6 42.0 159.6 42.0 111.6 72.0 111.6 72.0 159.6 102.0 159.6 102.0 111.6 132.0 111.6 132.0 159.6 162.0 159.6 162.0 111.6 192.0 111.6 red
text 112 93 "(a) rectangular (square) wave" center bold size=7.2
text 16 169 "v" left size=6.8
text 216 124 "t" center size=6.8
arrow 242 121.6 452 121.6 navy
arrow 246 115.6 246 161.6 navy
pline 246.0 121.6 249.0 130.3 252.0 138.1 255.0 144.3 258.0 148.2 261.0 149.6 264.0 148.2 267.0 144.3 270.0 138.1 273.0 130.3 276.0 121.6 279.0 121.6 282.0 121.6 285.0 121.6 288.0 121.6 291.0 121.6 294.0 121.6 297.0 121.6 300.0 121.6 303.0 121.6 306.0 121.6 309.0 130.3 312.0 138.1 315.0 144.3 318.0 148.2 321.0 149.6 324.0 148.2 327.0 144.3 330.0 138.1 333.0 130.3 336.0 121.6 339.0 121.6 342.0 121.6 345.0 121.6 348.0 121.6 351.0 121.6 354.0 121.6 357.0 121.6 360.0 121.6 363.0 121.6 366.0 121.6 369.0 130.3 372.0 138.1 375.0 144.3 378.0 148.2 381.0 149.6 384.0 148.2 387.0 144.3 390.0 138.1 393.0 130.3 396.0 121.6 399.0 121.6 402.0 121.6 405.0 121.6 408.0 121.6 411.0 121.6 414.0 121.6 417.0 121.6 420.0 121.6 423.0 121.6 426.0 121.6 red
text 346 101 "(b) half-wave rectifier output" center bold size=7.2
text 250 155 "i" left size=6.8
text 450 110 "t" center size=6.8
arrow 8 27.6 218 27.6 navy
arrow 12 21.6 12 67.6 navy
pline 12.0 27.6 12.0 53.6 28.0 53.6 28.0 27.6 72.0 27.6 72.0 27.6 72.0 53.6 88.0 53.6 88.0 27.6 132.0 27.6 132.0 27.6 132.0 53.6 148.0 53.6 148.0 27.6 192.0 27.6 red
text 112 7 "(c) rectangular pulses" center bold size=7.2
text 16 61 "v" left size=6.8
text 216 16 "t" center size=6.8
arrow 242 27.6 452 27.6 navy
arrow 246 21.6 246 67.6 navy
pline 246.0 27.6 306.0 55.6 306.0 27.6 306.0 27.6 366.0 55.6 366.0 27.6 366.0 27.6 426.0 55.6 426.0 27.6 red
text 346 7 "(d) saw tooth wave" center bold size=7.2
text 250 61 "v" left size=6.8
text 450 16 "t" center size=6.8
:::

:::note Example 1 (finding the period)
Find the period of (a) sin 3x (b) cos(2πx/5) (c) tan 2x (d) sin x + sin(2x/3).
(a) 2π/3.
(b) Compare with cos(2πx/T): T = **5**.
(c) **π/2**.
(d) sin x has the period 2π and sin(2x/3) has the period 2π/(2/3) = 3π. The smallest common multiple of 2π and 3π is **6π**, which is the period of the sum.
:::

## 3.1.1 Results used again and again

For every whole number n:

| Result | Value |
|---|---|
| sin nπ, sin 2nπ | 0 |
| cos nπ | (−1)^{n} |
| cos 2nπ | 1 |
| cos(2n + 1)π/2 | 0 |
| sin(2n + 1)π/2 | (−1)^{n} |

**Bernoulli's rule** for the integral of a product, where u is a polynomial. Dashes mean derivatives of u, and v_{1}, v_{2}, v_{3}, ... are the repeated integrals of v:

**∫ uv dx = u v_{1} − u′ v_{2} + u″ v_{3} − u‴ v_{4} + ...**

The process stops when the derivative of u becomes zero.

**Two standard integrals:**

∫ e^{ax} cos bx dx = e^{ax}(a cos bx + b sin bx)/(a^{2} + b^{2})

∫ e^{ax} sin bx dx = e^{ax}(a sin bx − b cos bx)/(a^{2} + b^{2})

# 3.2 Fourier Series and Dirichlet's Conditions

The French mathematician **Joseph Fourier** showed that a periodic function can be written as a sum of sines and cosines. For the period 2π,

**f(x) = a_{0}/2 + Σ (a_{n} cos nx + b_{n} sin nx),   n = 1, 2, 3, ..., ∞**

This is the **Fourier series** of f(x). The numbers a_{0}, a_{n} and b_{n} are the **Fourier coefficients**.

- **a_{0}/2** is the average (mean) value of f(x) over one period. In a circuit it is the **direct current (d.c.) part**.
- **a_{1} cos x + b_{1} sin x** is the **first harmonic** or **fundamental**. It has the same period as f(x).
- **a_{n} cos nx + b_{n} sin nx** is the **n-th harmonic**. Its frequency is n times the fundamental frequency.

## 3.2.1 Dirichlet's conditions

A function f(x) can be expanded as a Fourier series in an interval of one period if

1. f(x) is periodic, single-valued and finite (bounded),
2. f(x) has only a **finite number of discontinuities** in one period,
3. f(x) has only a **finite number of maxima and minima** in one period.

**Convergence.** At a point where f(x) is continuous, the series converges to f(x). At a point c where f(x) jumps, the series converges to the **average of the two limits**:

**½[f(c − 0) + f(c + 0)]**

At the ends of the interval (−π, π) or (0, 2π) the same rule gives half the sum of the two end values. Dirichlet's conditions are **sufficient but not necessary**.

:::note Example 2 (testing Dirichlet's conditions)
Can these functions be expanded as Fourier series in the given interval? (a) tan x in (0, π) (b) sin(1/x) in (−π, π) (c) f(x) = −1 in (−π, 0) and 1 in (0, π).
(a) **No.** tan x becomes infinite at x = π/2, so it is not bounded.
(b) **No.** Near x = 0 the function sin(1/x) goes up and down infinitely many times, so it has infinitely many maxima and minima.
(c) **Yes.** It is bounded, it has one jump inside the interval and no trouble with maxima and minima. At x = 0 the series converges to ½(−1 + 1) = 0.
:::

## 3.2.2 Euler's formulas

The coefficients come from these integrals over an interval of length 2π, where m and n are positive whole numbers:

| Integral over (c, c + 2π) | m ≠ n | m = n |
|---|---|---|
| ∫ cos mx cos nx dx | 0 | π |
| ∫ sin mx sin nx dx | 0 | π |
| ∫ sin mx cos nx dx | 0 | 0 |
| ∫ cos nx dx, ∫ sin nx dx | 0 | 0 |

**Derivation**

**a_{0}:** integrate the series term by term from c to c + 2π. All sine and cosine terms give 0, so ∫ f(x) dx = (a_{0}/2)(2π) = πa_{0}.

**a_{n}:** multiply the series by cos nx and integrate. Only the term a_{n} cos^{2} nx remains, so ∫ f(x) cos nx dx = πa_{n}.

**b_{n}:** multiply the series by sin nx and integrate. Only the term b_{n} sin^{2} nx remains, so ∫ f(x) sin nx dx = πb_{n}.

These are **Euler's formulas**:

**a_{0} = (1/π) ∫_{c}^{c+2π} f(x) dx**

**a_{n} = (1/π) ∫_{c}^{c+2π} f(x) cos nx dx**

**b_{n} = (1/π) ∫_{c}^{c+2π} f(x) sin nx dx**

For the interval (0, 2π) take c = 0. For (−π, π) take c = −π.

# 3.3 Functions with Period 2π

## 3.3.1 Interval (0, 2π)

### Example 3: Fourier Series over (0, 2π)

**Question.** Obtain the Fourier series of f(x) = (π − x)/2 in 0 < x < 2π. Hence deduce that π/4 = 1 − 1/3 + 1/5 − 1/7 + ...

**Solution.**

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

:::note Example 4 (an exponential function)
Find the Fourier series of f(x) = e^{−x} in 0 < x < 2π, with f(x + 2π) = f(x).
a_{0} = (1/π) ∫_{0}^{2π} e^{−x} dx = (1/π)[−e^{−x}]_{0}^{2π} = (1 − e^{−2π})/π.
a_{n} = (1/π) ∫_{0}^{2π} e^{−x} cos nx dx = (1/π)[e^{−x}(−cos nx + n sin nx)/(1 + n^{2})]_{0}^{2π} = (1 − e^{−2π})/[π(1 + n^{2})].
b_{n} = (1/π) ∫_{0}^{2π} e^{−x} sin nx dx = (1/π)[e^{−x}(−sin nx − n cos nx)/(1 + n^{2})]_{0}^{2π} = n(1 − e^{−2π})/[π(1 + n^{2})].
**e^{−x} = [(1 − e^{−2π})/π] {1/2 + Σ (cos nx)/(1 + n^{2}) + Σ (n sin nx)/(1 + n^{2})}**
:::

:::note Example 5 (x² in the interval 0 to 2π)
Find the Fourier series of f(x) = x^{2} in 0 < x < 2π. Deduce the sum 1/1^{2} − 1/2^{2} + 1/3^{2} − ...
a_{0} = (1/π)[x^{3}/3]_{0}^{2π} = 8π^{2}/3.
a_{n} = (1/π)[x^{2}(sin nx)/n − 2x(−cos nx/n^{2}) + 2(−sin nx/n^{3})]_{0}^{2π} = (1/π)(4π/n^{2}) = 4/n^{2}.
b_{n} = (1/π)[x^{2}(−cos nx/n) − 2x(−sin nx/n^{2}) + 2(cos nx/n^{3})]_{0}^{2π} = (1/π)(−4π^{2}/n) = −4π/n. The last term gives 2/n^{3} − 2/n^{3} = 0.
**x^{2} = 4π^{2}/3 + 4 Σ (cos nx)/n^{2} − 4π Σ (sin nx)/n**
Put x = π: π^{2} = 4π^{2}/3 + 4[−1/1^{2} + 1/2^{2} − 1/3^{2} + ...], so **1/1^{2} − 1/2^{2} + 1/3^{2} − ... = π^{2}/12**.
:::

## 3.3.2 Interval (−π, π)

### Example 6: Fourier Series over (−π, π)

**Question.** Find the Fourier series of f(x) = x − x^{2} in −π < x < π. Hence deduce that π^{2}/12 = 1/1^{2} − 1/2^{2} + 1/3^{2} − 1/4^{2} + ...

**Solution.**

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

## 3.3.3 Even and odd functions

f(x) is **even** if f(−x) = f(x), and **odd** if f(−x) = −f(x). The graph of an even function is symmetrical about the y-axis, and the graph of an odd function is symmetrical about the origin.

:::fig Graphs of an even function and an odd function
type: draw
size: 460 103.6
arrow 20 27.6 200 27.6 navy
arrow 110 17.6 110 97.6 navy
text 198 16 "x" right size=7.2
pline 46.0 96.4 47.1 94.1 48.1 91.9 49.2 89.7 50.3 87.5 51.3 85.4 52.4 83.3 53.5 81.3 54.5 79.3 55.6 77.3 56.7 75.4 57.7 73.5 58.8 71.6 59.9 69.8 60.9 68 62.0 66.3 63.1 64.6 64.1 62.9 65.2 61.3 66.3 59.7 67.3 58.2 68.4 56.7 69.5 55.2 70.5 53.8 71.6 52.4 72.7 51 73.7 49.7 74.8 48.4 75.9 47.2 76.9 46 78.0 44.8 79.1 43.7 80.1 42.6 81.2 41.5 82.3 40.5 83.3 39.5 84.4 38.6 85.5 37.7 86.5 36.9 87.6 36 88.7 35.2 89.7 34.5 90.8 33.8 91.9 33.1 92.9 32.5 94.0 31.9 95.1 31.3 96.1 30.8 97.2 30.4 98.3 29.9 99.3 29.5 100.4 29.1 101.5 28.8 102.5 28.5 103.6 28.3 104.7 28.1 105.7 27.9 106.8 27.8 107.9 27.7 108.9 27.6 110.0 27.6 111.1 27.6 112.1 27.7 113.2 27.8 114.3 27.9 115.3 28.1 116.4 28.3 117.5 28.5 118.5 28.8 119.6 29.1 120.7 29.5 121.7 29.9 122.8 30.4 123.9 30.8 124.9 31.3 126.0 31.9 127.1 32.5 128.1 33.1 129.2 33.8 130.3 34.5 131.3 35.2 132.4 36 133.5 36.9 134.5 37.7 135.6 38.6 136.7 39.5 137.7 40.5 138.8 41.5 139.9 42.6 140.9 43.7 142.0 44.8 143.1 46 144.1 47.2 145.2 48.4 146.3 49.7 147.3 51 148.4 52.4 149.5 53.8 150.5 55.2 151.6 56.7 152.7 58.2 153.7 59.7 154.8 61.3 155.9 62.9 156.9 64.6 158.0 66.3 159.1 68 160.1 69.8 161.2 71.6 162.3 73.5 163.3 75.4 164.4 77.3 165.5 79.3 166.5 81.3 167.6 83.3 168.7 85.4 169.7 87.5 170.8 89.7 171.9 91.9 172.9 94.1 174.0 96.4 red
text 110 7 "even: same height at x and −x" center bold size=7
line 65 27.6 65 61.6 hidden
text 65 16 "−a" center size=6.8
line 155 27.6 155 61.6 hidden
text 155 16 "a" center size=6.8
arrow 250 57.6 430 57.6 navy
arrow 340 17.6 340 97.6 navy
text 428 46 "x" right size=7.2
pline 283.0 23.3 283.9 25 284.9 26.7 285.9 28.4 286.8 30 287.8 31.5 288.7 32.9 289.6 34.3 290.6 35.7 291.6 37 292.5 38.3 293.4 39.5 294.4 40.6 295.4 41.7 296.3 42.8 297.2 43.8 298.2 44.7 299.1 45.7 300.1 46.5 301.1 47.4 302.0 48.2 302.9 48.9 303.9 49.6 304.9 50.3 305.8 51 306.8 51.6 307.7 52.1 308.6 52.7 309.6 53.2 310.6 53.6 311.5 54.1 312.4 54.5 313.4 54.8 314.4 55.2 315.3 55.5 316.2 55.8 317.2 56.1 318.1 56.3 319.1 56.5 320.1 56.7 321.0 56.9 321.9 57.1 322.9 57.2 323.9 57.3 324.8 57.4 325.8 57.5 326.7 57.6 327.6 57.7 328.6 57.7 329.6 57.7 330.5 57.8 331.4 57.8 332.4 57.8 333.4 57.8 334.3 57.8 335.2 57.7 336.2 57.7 337.2 57.7 338.1 57.7 339.1 57.6 340.0 57.6 340.9 57.6 341.9 57.5 342.9 57.5 343.8 57.5 344.8 57.5 345.7 57.4 346.6 57.4 347.6 57.4 348.6 57.4 349.5 57.4 350.4 57.5 351.4 57.5 352.4 57.5 353.3 57.6 354.2 57.7 355.2 57.8 356.1 57.9 357.1 58 358.1 58.1 359.0 58.3 359.9 58.5 360.9 58.7 361.9 58.9 362.8 59.1 363.8 59.4 364.7 59.7 365.6 60 366.6 60.4 367.6 60.7 368.5 61.1 369.4 61.6 370.4 62 371.4 62.5 372.3 63.1 373.2 63.6 374.2 64.2 375.1 64.9 376.1 65.6 377.1 66.3 378.0 67 378.9 67.8 379.9 68.7 380.9 69.5 381.8 70.5 382.8 71.4 383.7 72.4 384.6 73.5 385.6 74.6 386.6 75.7 387.5 76.9 388.4 78.2 389.4 79.5 390.4 80.9 391.3 82.3 392.2 83.7 393.2 85.2 394.1 86.8 395.1 88.5 396.1 90.2 397.0 91.9 red
text 340 7 "odd: opposite heights at x and −x" center bold size=7
line 385 57.6 385 73.9 hidden
line 295 57.6 295 41.3 hidden
text 385 46 "a" center size=6.8
text 295 60 "−a" center size=6.8
:::

In the interval (−π, π) these properties save half of the work:

| f(x) in (−π, π) | a_{0} | a_{n} | b_{n} | Series |
|---|---|---|---|---|
| **Even** (x^{2}, \|x\|, cos x, \|sin x\|) | (2/π) ∫_{0}^{π} f(x) dx | (2/π) ∫_{0}^{π} f(x) cos nx dx | 0 | constant and cosines |
| **Odd** (x, x^{3}, sin x, square wave) | 0 | 0 | (2/π) ∫_{0}^{π} f(x) sin nx dx | sines only |

**Products:** even × even = even, odd × odd = even, even × odd = odd.

**Interval (0, 2π):** the test is f(2π − x) = f(x) for even and f(2π − x) = −f(x) for odd.

**A function defined in two parts:** if f(x) = φ(x) in (−π, 0) and ψ(x) in (0, π), it is even when φ(−x) = ψ(x), and odd when φ(−x) = −ψ(x).

### Example 7: Fourier Series of an Even Function

**Question.** Obtain the Fourier series of f(x) = |x| in −π ≤ x ≤ π, and draw its graph. Hence show that 1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8.

**Solution.**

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

:::note Example 8 (x² in the interval −π to π)
Obtain the Fourier series of f(x) = x^{2} in −π ≤ x ≤ π. Deduce the values of 1/1^{2} + 1/2^{2} + 1/3^{2} + ... and 1/1^{2} + 1/3^{2} + 1/5^{2} + ...
f(−x) = x^{2} = f(x), so f is even and b_{n} = 0.
a_{0} = (2/π) ∫_{0}^{π} x^{2} dx = 2π^{2}/3.
a_{n} = (2/π)[x^{2}(sin nx)/n + 2x(cos nx)/n^{2} − 2(sin nx)/n^{3}]_{0}^{π} = (2/π)(2π cos nπ/n^{2}) = 4(−1)^{n}/n^{2}.
**x^{2} = π^{2}/3 + 4 Σ (−1)^{n}(cos nx)/n^{2} = π^{2}/3 − 4[cos x/1^{2} − cos 2x/2^{2} + cos 3x/3^{2} − ...]**
At x = π, cos nπ = (−1)^{n}: π^{2} = π^{2}/3 + 4 Σ 1/n^{2}, so **Σ 1/n^{2} = π^{2}/6**.
At x = 0: 0 = π^{2}/3 − 4[1/1^{2} − 1/2^{2} + 1/3^{2} − ...], so 1/1^{2} − 1/2^{2} + 1/3^{2} − ... = π^{2}/12.
Add the two results and divide by 2: **1/1^{2} + 1/3^{2} + 1/5^{2} + ... = ½(π^{2}/6 + π^{2}/12) = π^{2}/8**.
:::

# 3.4 Fourier Series of Standard Waveforms

## 3.4.1 Periodic rectangular wave

### Example 9: Rectangular (square) wave

**Question.** Find the Fourier series of the periodic rectangular wave f(x) = −k for −π < x < 0 and f(x) = k for 0 < x < π, with f(x + 2π) = f(x).

**Solution.**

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

A square wave therefore contains only the **odd harmonics**, and their sizes fall as 1, 1/3, 1/5, ... The figure shows how the sum of a few terms comes near to the wave.

:::fig Sums of the first terms of the series approach the square wave of height 1
type: draw
size: 460 111.6
arrow 8 61.6 154 61.6 navy
arrow 74 23.6 74 105.6 navy
text 152 50 "x" right size=7.2
pline 12.0 35.6 74.0 35.6 74.0 87.6 136.0 87.6 136.0 35.6 hidden
pline 12.0 61.6 12.8 60.3 13.5 59 14.3 57.7 15.1 56.4 15.9 55.1 16.6 53.9 17.4 52.6 18.2 51.4 19.0 50.1 19.8 48.9 20.5 47.7 21.3 46.6 22.1 45.4 22.9 44.3 23.6 43.2 24.4 42.1 25.2 41.1 25.9 40.1 26.7 39.1 27.5 38.2 28.3 37.3 29.0 36.4 29.8 35.6 30.6 34.8 31.4 34.1 32.1 33.4 32.9 32.7 33.7 32.1 34.5 31.5 35.2 31 36.0 30.5 36.8 30.1 37.6 29.7 38.4 29.4 39.1 29.1 39.9 28.9 40.7 28.7 41.4 28.6 42.2 28.5 43.0 28.5 43.8 28.5 44.5 28.6 45.3 28.7 46.1 28.9 46.9 29.1 47.6 29.4 48.4 29.7 49.2 30.1 50.0 30.5 50.8 31 51.5 31.5 52.3 32.1 53.1 32.7 53.8 33.4 54.6 34.1 55.4 34.8 56.2 35.6 57.0 36.4 57.7 37.3 58.5 38.2 59.3 39.1 60.0 40.1 60.8 41.1 61.6 42.1 62.4 43.2 63.1 44.3 63.9 45.4 64.7 46.6 65.5 47.7 66.2 48.9 67.0 50.1 67.8 51.4 68.6 52.6 69.3 53.9 70.1 55.1 70.9 56.4 71.7 57.7 72.5 59 73.2 60.3 74.0 61.6 74.8 62.9 75.5 64.2 76.3 65.5 77.1 66.8 77.9 68.1 78.7 69.3 79.4 70.6 80.2 71.8 81.0 73.1 81.8 74.3 82.5 75.5 83.3 76.6 84.1 77.8 84.9 78.9 85.6 80 86.4 81.1 87.2 82.1 87.9 83.1 88.7 84.1 89.5 85 90.3 85.9 91.0 86.8 91.8 87.6 92.6 88.4 93.4 89.1 94.2 89.8 94.9 90.5 95.7 91.1 96.5 91.7 97.3 92.2 98.0 92.7 98.8 93.1 99.6 93.5 100.3 93.8 101.1 94.1 101.9 94.3 102.7 94.5 103.4 94.6 104.2 94.7 105.0 94.7 105.8 94.7 106.6 94.6 107.3 94.5 108.1 94.3 108.9 94.1 109.7 93.8 110.4 93.5 111.2 93.1 112.0 92.7 112.8 92.2 113.5 91.7 114.3 91.1 115.1 90.5 115.8 89.8 116.6 89.1 117.4 88.4 118.2 87.6 119.0 86.8 119.7 85.9 120.5 85 121.3 84.1 122.1 83.1 122.8 82.1 123.6 81.1 124.4 80 125.1 78.9 125.9 77.8 126.7 76.6 127.5 75.5 128.2 74.3 129.0 73.1 129.8 71.8 130.6 70.6 131.4 69.3 132.1 68.1 132.9 66.8 133.7 65.5 134.5 64.2 135.2 62.9 136.0 61.6 red
text 74 7 "1 term" center bold size=7.2
text 141 50 "π" center size=6.6
text 12 66 "−π" center size=6.6
arrow 162 61.6 308 61.6 navy
arrow 228 23.6 228 105.6 navy
text 306 50 "x" right size=7.2
pline 166.0 35.6 228.0 35.6 228.0 87.6 290.0 87.6 290.0 35.6 hidden
pline 166.0 61.6 166.8 57.7 167.6 53.9 168.3 50.2 169.1 46.7 169.9 43.5 170.7 40.6 171.4 38 172.2 35.8 173.0 34 173.8 32.6 174.5 31.6 175.3 31 176.1 30.7 176.8 30.8 177.6 31.1 178.4 31.6 179.2 32.4 179.9 33.2 180.7 34.1 181.5 35.1 182.3 36 183.1 36.8 183.8 37.5 184.6 38 185.4 38.4 186.2 38.6 186.9 38.7 187.7 38.5 188.5 38.2 189.2 37.8 190.0 37.2 190.8 36.6 191.6 35.9 192.3 35.3 193.1 34.6 193.9 34.1 194.7 33.6 195.4 33.2 196.2 33 197.0 32.9 197.8 33 198.6 33.2 199.3 33.6 200.1 34.1 200.9 34.6 201.7 35.3 202.4 35.9 203.2 36.6 204.0 37.2 204.8 37.8 205.5 38.2 206.3 38.5 207.1 38.7 207.8 38.6 208.6 38.4 209.4 38 210.2 37.5 210.9 36.8 211.7 36 212.5 35.1 213.3 34.1 214.1 33.2 214.8 32.4 215.6 31.6 216.4 31.1 217.2 30.8 217.9 30.7 218.7 31 219.5 31.6 220.2 32.6 221.0 34 221.8 35.8 222.6 38 223.3 40.6 224.1 43.5 224.9 46.7 225.7 50.2 226.4 53.9 227.2 57.7 228.0 61.6 228.8 65.5 229.5 69.3 230.3 73 231.1 76.5 231.9 79.7 232.7 82.6 233.4 85.2 234.2 87.4 235.0 89.2 235.8 90.6 236.5 91.6 237.3 92.2 238.1 92.5 238.9 92.4 239.6 92.1 240.4 91.6 241.2 90.8 241.9 90 242.7 89.1 243.5 88.1 244.3 87.2 245.0 86.4 245.8 85.7 246.6 85.2 247.4 84.8 248.2 84.6 248.9 84.5 249.7 84.7 250.5 85 251.2 85.4 252.0 86 252.8 86.6 253.6 87.3 254.3 87.9 255.1 88.6 255.9 89.1 256.7 89.6 257.4 90 258.2 90.2 259.0 90.3 259.8 90.2 260.6 90 261.3 89.6 262.1 89.1 262.9 88.6 263.7 87.9 264.4 87.3 265.2 86.6 266.0 86 266.8 85.4 267.5 85 268.3 84.7 269.1 84.5 269.9 84.6 270.6 84.8 271.4 85.2 272.2 85.7 272.9 86.4 273.7 87.2 274.5 88.1 275.3 89.1 276.1 90 276.8 90.8 277.6 91.6 278.4 92.1 279.1 92.4 279.9 92.5 280.7 92.2 281.5 91.6 282.2 90.6 283.0 89.2 283.8 87.4 284.6 85.2 285.4 82.6 286.1 79.7 286.9 76.5 287.7 73 288.4 69.3 289.2 65.5 290.0 61.6 red
text 228 7 "3 terms" center bold size=7.2
text 295 50 "π" center size=6.6
text 166 66 "−π" center size=6.6
arrow 316 61.6 462 61.6 navy
arrow 382 23.6 382 105.6 navy
text 460 50 "x" right size=7.2
pline 320.0 35.6 382.0 35.6 382.0 87.6 444.0 87.6 444.0 35.6 hidden
pline 320.0 61.6 320.8 49 321.6 38.9 322.3 32.8 323.1 30.9 323.9 32.3 324.6 35 325.4 37.3 326.2 38.2 327.0 37.4 327.8 35.8 328.5 34.4 329.3 33.8 330.1 34.3 330.9 35.5 331.6 36.6 332.4 37 333.2 36.6 333.9 35.7 334.7 34.8 335.5 34.4 336.3 34.8 337.1 35.6 337.8 36.3 338.6 36.6 339.4 36.3 340.1 35.6 340.9 35 341.7 34.7 342.5 34.9 343.2 35.6 344.0 36.2 344.8 36.5 345.6 36.2 346.4 35.6 347.1 35 347.9 34.8 348.7 35 349.4 35.6 350.2 36.2 351.0 36.4 351.8 36.2 352.6 35.6 353.3 35 354.1 34.8 354.9 35 355.6 35.6 356.4 36.2 357.2 36.5 358.0 36.2 358.8 35.6 359.5 34.9 360.3 34.7 361.1 35 361.9 35.6 362.6 36.3 363.4 36.6 364.2 36.3 364.9 35.6 365.7 34.8 366.5 34.4 367.3 34.8 368.1 35.7 368.8 36.6 369.6 37 370.4 36.6 371.1 35.5 371.9 34.3 372.7 33.8 373.5 34.4 374.2 35.8 375.0 37.4 375.8 38.2 376.6 37.3 377.4 35 378.1 32.3 378.9 30.9 379.7 32.8 380.4 38.9 381.2 49 382.0 61.6 382.8 74.2 383.6 84.3 384.3 90.4 385.1 92.3 385.9 90.9 386.6 88.2 387.4 85.9 388.2 85 389.0 85.8 389.8 87.4 390.5 88.8 391.3 89.4 392.1 88.9 392.9 87.7 393.6 86.6 394.4 86.2 395.2 86.6 395.9 87.5 396.7 88.4 397.5 88.8 398.3 88.4 399.1 87.6 399.8 86.9 400.6 86.6 401.4 86.9 402.2 87.6 402.9 88.2 403.7 88.5 404.5 88.3 405.2 87.6 406.0 87 406.8 86.7 407.6 87 408.3 87.6 409.1 88.2 409.9 88.4 410.7 88.2 411.4 87.6 412.2 87 413.0 86.8 413.8 87 414.6 87.6 415.3 88.2 416.1 88.4 416.9 88.2 417.7 87.6 418.4 87 419.2 86.7 420.0 87 420.8 87.6 421.5 88.3 422.3 88.5 423.1 88.2 423.9 87.6 424.6 86.9 425.4 86.6 426.2 86.9 426.9 87.6 427.7 88.4 428.5 88.8 429.3 88.4 430.1 87.5 430.8 86.6 431.6 86.2 432.4 86.6 433.1 87.7 433.9 88.9 434.7 89.4 435.5 88.8 436.2 87.4 437.0 85.8 437.8 85 438.6 85.9 439.4 88.2 440.1 90.9 440.9 92.3 441.7 90.4 442.4 84.3 443.2 74.2 444.0 61.6 red
text 382 7 "10 terms" center bold size=7.2
text 449 50 "π" center size=6.6
text 320 66 "−π" center size=6.6
:::

Near a jump the sum always shoots over by about 9% of the height of the jump, however many terms are taken. This is the **Gibbs phenomenon**. It is seen as ringing when a square pulse passes through a filter that cuts off the high harmonics.

## 3.4.2 Half-wave rectifier

A half-wave rectifier passes only the positive half of an alternating current.

:::fig Output current of a half-wave rectifier
type: draw
size: 460 77
arrow 40 18.6 440 18.6 navy
arrow 60 10.6 60 70.6 navy
text 438 7 "x" right size=7.2
text 65 65 "i" left size=7.2
pline 60.0 18.6 61.4 20.5 62.8 22.4 64.2 24.2 65.7 26.1 67.1 27.9 68.5 29.7 69.9 31.5 71.3 33.2 72.8 34.9 74.2 36.6 75.6 38.2 77.0 39.8 78.4 41.3 79.8 42.7 81.2 44.1 82.7 45.4 84.1 46.6 85.5 47.7 86.9 48.8 88.3 49.8 89.8 50.7 91.2 51.5 92.6 52.2 94.0 52.8 95.4 53.4 96.8 53.8 98.2 54.2 99.7 54.4 101.1 54.6 102.5 54.6 103.9 54.6 105.3 54.4 106.8 54.2 108.2 53.8 109.6 53.4 111.0 52.8 112.4 52.2 113.8 51.5 115.2 50.7 116.7 49.8 118.1 48.8 119.5 47.7 120.9 46.6 122.3 45.4 123.8 44.1 125.2 42.7 126.6 41.3 128.0 39.8 129.4 38.2 130.8 36.6 132.2 34.9 133.7 33.2 135.1 31.5 136.5 29.7 137.9 27.9 139.3 26.1 140.8 24.2 142.2 22.4 143.6 20.5 145.0 18.6 146.4 18.6 147.8 18.6 149.2 18.6 150.7 18.6 152.1 18.6 153.5 18.6 154.9 18.6 156.3 18.6 157.8 18.6 159.2 18.6 160.6 18.6 162.0 18.6 163.4 18.6 164.8 18.6 166.2 18.6 167.7 18.6 169.1 18.6 170.5 18.6 171.9 18.6 173.3 18.6 174.8 18.6 176.2 18.6 177.6 18.6 179.0 18.6 180.4 18.6 181.8 18.6 183.2 18.6 184.7 18.6 186.1 18.6 187.5 18.6 188.9 18.6 190.3 18.6 191.8 18.6 193.2 18.6 194.6 18.6 196.0 18.6 197.4 18.6 198.8 18.6 200.2 18.6 201.7 18.6 203.1 18.6 204.5 18.6 205.9 18.6 207.3 18.6 208.8 18.6 210.2 18.6 211.6 18.6 213.0 18.6 214.4 18.6 215.8 18.6 217.2 18.6 218.7 18.6 220.1 18.6 221.5 18.6 222.9 18.6 224.3 18.6 225.8 18.6 227.2 18.6 228.6 18.6 230.0 18.6 red
pline 230.0 18.6 231.4 20.5 232.8 22.4 234.2 24.2 235.7 26.1 237.1 27.9 238.5 29.7 239.9 31.5 241.3 33.2 242.8 34.9 244.2 36.6 245.6 38.2 247.0 39.8 248.4 41.3 249.8 42.7 251.2 44.1 252.7 45.4 254.1 46.6 255.5 47.7 256.9 48.8 258.3 49.8 259.8 50.7 261.2 51.5 262.6 52.2 264.0 52.8 265.4 53.4 266.8 53.8 268.2 54.2 269.7 54.4 271.1 54.6 272.5 54.6 273.9 54.6 275.3 54.4 276.8 54.2 278.2 53.8 279.6 53.4 281.0 52.8 282.4 52.2 283.8 51.5 285.2 50.7 286.7 49.8 288.1 48.8 289.5 47.7 290.9 46.6 292.3 45.4 293.8 44.1 295.2 42.7 296.6 41.3 298.0 39.8 299.4 38.2 300.8 36.6 302.2 34.9 303.7 33.2 305.1 31.5 306.5 29.7 307.9 27.9 309.3 26.1 310.8 24.2 312.2 22.4 313.6 20.5 315.0 18.6 316.4 18.6 317.8 18.6 319.2 18.6 320.7 18.6 322.1 18.6 323.5 18.6 324.9 18.6 326.3 18.6 327.8 18.6 329.2 18.6 330.6 18.6 332.0 18.6 333.4 18.6 334.8 18.6 336.2 18.6 337.7 18.6 339.1 18.6 340.5 18.6 341.9 18.6 343.3 18.6 344.8 18.6 346.2 18.6 347.6 18.6 349.0 18.6 350.4 18.6 351.8 18.6 353.2 18.6 354.7 18.6 356.1 18.6 357.5 18.6 358.9 18.6 360.3 18.6 361.8 18.6 363.2 18.6 364.6 18.6 366.0 18.6 367.4 18.6 368.8 18.6 370.2 18.6 371.7 18.6 373.1 18.6 374.5 18.6 375.9 18.6 377.3 18.6 378.8 18.6 380.2 18.6 381.6 18.6 383.0 18.6 384.4 18.6 385.8 18.6 387.2 18.6 388.7 18.6 390.1 18.6 391.5 18.6 392.9 18.6 394.3 18.6 395.8 18.6 397.2 18.6 398.6 18.6 400.0 18.6 red
line 145 16.6 145 20.6 thin
text 145 7 "π" center size=6.6
line 230 16.6 230 20.6 thin
text 230 7 "2π" center size=6.6
line 315 16.6 315 20.6 thin
text 315 7 "3π" center size=6.6
line 400 16.6 400 20.6 thin
text 400 7 "4π" center size=6.6
line 60 54.6 400 54.6 hidden
text 54 52 "I" right size=7.2
line 60 30.1 400 30.1 gold
text 404 27.5 "average I/π" left size=6.8
:::

### Example 10: Half-wave rectifier

**Question.** An alternating current after passing through a half-wave rectifier has the form i = I sin x for 0 ≤ x ≤ π and i = 0 for π ≤ x ≤ 2π, where I is the maximum current and the period is 2π. Express i as a Fourier series.

**Solution.**

a_{0} = (1/π) ∫_{0}^{π} I sin x dx = (I/π)[−cos x]_{0}^{π} = **2I/π**

a_{n} = (I/π) ∫_{0}^{π} sin x cos nx dx = (I/2π) ∫_{0}^{π} [sin(n + 1)x − sin(n − 1)x] dx

a_{n} = (I/2π)[−cos(n + 1)x/(n + 1) + cos(n − 1)x/(n − 1)]_{0}^{π},   n ≠ 1

Since cos(n + 1)π = cos(n − 1)π = (−1)^{n+1},

a_{n} = (I/2π)[1 + (−1)^{n}][1/(n + 1) − 1/(n − 1)] = **−I[1 + (−1)^{n}]/[π(n^{2} − 1)]**

So a_{n} = 0 when n is odd (n ≠ 1), and a_{n} = −2I/[π(n^{2} − 1)] when n is even.

**n = 1 separately:** a_{1} = (I/π) ∫_{0}^{π} sin x cos x dx = (I/2π) ∫_{0}^{π} sin 2x dx = **0**

b_{n} = (I/π) ∫_{0}^{π} sin x sin nx dx = (I/2π) ∫_{0}^{π} [cos(n − 1)x − cos(n + 1)x] dx = **0** for n ≠ 1

**n = 1 separately:** b_{1} = (I/π) ∫_{0}^{π} sin^{2} x dx = (I/π)(π/2) = **I/2**

**i = I/π + (I/2) sin x − (2I/π)[(cos 2x)/(1·3) + (cos 4x)/(3·5) + (cos 6x)/(5·7) + ...]**

The meter of the direct current reads the constant term I/π = 0.318 I. The other terms are the **ripple**, which a filter has to remove.

**Deduction:** at x = π/2, i = I. So 1 = 1/π + 1/2 − (2/π)[−1/(1·3) + 1/(3·5) − 1/(5·7) + ...], which gives

**1/(1·3) − 1/(3·5) + 1/(5·7) − ... = (π − 2)/4**

:::note Example 11 (full-wave rectifier)
Find the Fourier series of f(x) = |sin x| in (−π, π).
|sin x| is even, so b_{n} = 0, and |sin x| = sin x for 0 < x < π.
a_{0} = (2/π) ∫_{0}^{π} sin x dx = 4/π.
a_{n} = (2/π) ∫_{0}^{π} sin x cos nx dx = −2[1 + (−1)^{n}]/[π(n^{2} − 1)] for n ≠ 1, and a_{1} = 0. It is twice the value found for the half-wave rectifier.
**|sin x| = 2/π − (4/π)[(cos 2x)/(1·3) + (cos 4x)/(3·5) + (cos 6x)/(5·7) + ...]**
The mean value 2/π is twice that of the half-wave rectifier, and the lowest ripple frequency is doubled. So a full-wave rectifier is easier to filter.
At x = 0: **1/(1·3) + 1/(3·5) + 1/(5·7) + ... = 1/2**.
:::

# 3.5 Functions with an Arbitrary Period

Let f(x) have the period 2l. The substitution **θ = πx/l** changes the interval of length 2l into an interval of length 2π. The Fourier series becomes

**f(x) = a_{0}/2 + Σ a_{n} cos(nπx/l) + Σ b_{n} sin(nπx/l)**

**a_{0} = (1/l) ∫_{c}^{c+2l} f(x) dx**

**a_{n} = (1/l) ∫_{c}^{c+2l} f(x) cos(nπx/l) dx,   b_{n} = (1/l) ∫_{c}^{c+2l} f(x) sin(nπx/l) dx**

**First step in every problem:** put the length of the given interval equal to 2l and find l. For a time signal of period T, 2l = T and nπx/l becomes 2πnt/T = nωt.

For (−l, l) the rules for even and odd functions hold with π replaced by l. For (0, 2l) the test for an even function is f(2l − x) = f(x).

### Example 12: Fourier Series of Arbitrary Period (Triangular Wave)

**Question.** Obtain the Fourier series of f(x) = πx for 0 ≤ x ≤ 1 and f(x) = π(2 − x) for 1 ≤ x ≤ 2. Hence deduce that 1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8.

**Solution.**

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

:::note Example 13 (interval 0 to 3)
Find the Fourier series of f(x) = 2x − x^{2} in 0 < x < 3.
2l = 3, so l = 3/2 and nπx/l = 2nπx/3.
a_{0} = (2/3) ∫_{0}^{3} (2x − x^{2}) dx = (2/3)[x^{2} − x^{3}/3]_{0}^{3} = (2/3)(9 − 9) = 0.
With p = 2nπ/3, sin 3p = sin 2nπ = 0 and cos 3p = 1:
a_{n} = (2/3)[(2x − x^{2})(sin px)/p + (2 − 2x)(cos px)/p^{2} + 2(sin px)/p^{3}]_{0}^{3} = (2/3)(−4 − 2)/p^{2} = −4/p^{2} = −9/(n^{2}π^{2}).
b_{n} = (2/3)[−(2x − x^{2})(cos px)/p + (2 − 2x)(sin px)/p^{2} − 2(cos px)/p^{3}]_{0}^{3} = (2/3)(3/p) = 2/p = 3/(nπ).
**2x − x^{2} = −(9/π^{2}) Σ (1/n^{2}) cos(2nπx/3) + (3/π) Σ (1/n) sin(2nπx/3)**
:::

## 3.5.1 Saw tooth wave

### Example 14: Saw tooth (sweep) voltage

**Question.** The sweep voltage of an oscilloscope rises uniformly from 0 to V in the time T and then drops suddenly to 0: v(t) = Vt/T for 0 < t < T, with v(t + T) = v(t). Find its Fourier series.

**Solution.** 2l = T, so l = T/2 and nπt/l = nωt, where ω = 2π/T.

a_{0} = (2/T) ∫_{0}^{T} (Vt/T) dt = (2V/T^{2})(T^{2}/2) = **V**

a_{n} = (2V/T^{2}) ∫_{0}^{T} t cos nωt dt = (2V/T^{2})[t(sin nωt)/(nω) + (cos nωt)/(n^{2}ω^{2})]_{0}^{T} = **0**, since nωT = 2nπ

b_{n} = (2V/T^{2}) ∫_{0}^{T} t sin nωt dt = (2V/T^{2})[−t(cos nωt)/(nω) + (sin nωt)/(n^{2}ω^{2})]_{0}^{T} = (2V/T^{2})(−T/(nω)) = **−V/(nπ)**

**v(t) = V/2 − (V/π)[sin ωt + (sin 2ωt)/2 + (sin 3ωt)/3 + ...]**

The saw tooth wave has **all** the harmonics, with sizes that fall as 1/n. At the jump t = T the series gives ½(V + 0) = V/2.

## 3.5.2 Rectangular pulse

### Example 15: Train of rectangular pulses

**Question.** A radar sends rectangular pulses of height V and width d, repeated after every T seconds: v(t) = V for −d/2 < t < d/2 and v(t) = 0 in the rest of the period (−T/2, T/2). Find the Fourier series.

**Solution.** v(t) is even, so b_{n} = 0. Here l = T/2.

a_{0} = (2/l) ∫_{0}^{l} v dt = (4/T) ∫_{0}^{d/2} V dt = **2Vd/T**

a_{n} = (4/T) ∫_{0}^{d/2} V cos(2nπt/T) dt = (4V/T)(T/2nπ) sin(nπd/T) = **(2V/nπ) sin(nπd/T)**

**v(t) = Vd/T + (2V/π) Σ (1/n) sin(nπd/T) cos(2nπt/T)**

The ratio d/T is the **duty cycle**. When d/T = 1/5, a_{n} = 0 for n = 5, 10, 15, ...

:::fig Constant term and harmonics of a train of narrow rectangular pulses
type: draw
size: 460 100
arrow 46 21.6 432 21.6 navy
arrow 60 13.6 60 93.6 navy
text 430 10 "n" right size=7.2
text 65 88 "size of the harmonic" left size=7.2
line 60 21.6 60 51.6 navy
circle 60 51.6 1.7 thin fill=blue
text 60 7 "0" center size=6.4
line 79 21.6 79 77.7 navy
circle 79 77.7 1.7 thin fill=blue
text 79 7 "1" center size=6.4
line 98 21.6 98 67 navy
circle 98 67 1.7 thin fill=blue
text 98 7 "2" center size=6.4
line 117 21.6 117 51.9 navy
circle 117 51.9 1.7 thin fill=blue
text 117 7 "3" center size=6.4
line 136 21.6 136 35.6 navy
circle 136 35.6 1.7 thin fill=blue
text 136 7 "4" center size=6.4
circle 155 21.6 1.7 thin fill=white
text 155 7 "5" center size=6.4
line 174 21.6 174 31 navy
circle 174 31 1.7 thin fill=blue
text 174 7 "6" center size=6.4
line 193 21.6 193 34.6 navy
circle 193 34.6 1.7 thin fill=blue
text 193 7 "7" center size=6.4
line 212 21.6 212 33 navy
circle 212 33 1.7 thin fill=blue
text 212 7 "8" center size=6.4
line 231 21.6 231 27.8 navy
circle 231 27.8 1.7 thin fill=blue
text 231 7 "9" center size=6.4
circle 250 21.6 1.7 thin fill=white
text 250 7 "10" center size=6.4
line 269 21.6 269 26.7 navy
circle 269 26.7 1.7 thin fill=blue
text 269 7 "11" center size=6.4
line 288 21.6 288 29.2 navy
circle 288 29.2 1.7 thin fill=blue
text 288 7 "12" center size=6.4
line 307 21.6 307 28.6 navy
circle 307 28.6 1.7 thin fill=blue
text 307 7 "13" center size=6.4
line 326 21.6 326 25.6 navy
circle 326 25.6 1.7 thin fill=blue
text 326 7 "14" center size=6.4
circle 345 21.6 1.7 thin fill=white
text 345 7 "15" center size=6.4
line 364 21.6 364 25.1 navy
circle 364 25.1 1.7 thin fill=blue
text 364 7 "16" center size=6.4
line 383 21.6 383 26.9 navy
circle 383 26.9 1.7 thin fill=blue
text 383 7 "17" center size=6.4
line 402 21.6 402 26.6 navy
circle 402 26.6 1.7 thin fill=blue
text 402 7 "18" center size=6.4
text 250 71 "pulse of width T/5: the harmonics 5, 10, 15, ... are absent" center size=7
:::

:::note Example 16 (pulse in the interval −2 to 2)
Find the Fourier series of f(x) = 0 for −2 < x < −1, k for −1 < x < 1, and 0 for 1 < x < 2.
2l = 4, so l = 2. f is even, so b_{n} = 0.
a_{0} = (2/2) ∫_{0}^{1} k dx = k, and a_{n} = ∫_{0}^{1} k cos(nπx/2) dx = (2k/nπ) sin(nπ/2).
sin(nπ/2) = 0 for even n, and 1, −1, 1, −1, ... for n = 1, 3, 5, 7, ...
**f(x) = k/2 + (2k/π)[cos(πx/2) − (1/3)cos(3πx/2) + (1/5)cos(5πx/2) − ...]**
Check with the formula of the pulse train: V = k, T = 4, d = 2 give the same series.
:::

# 3.6 Half-Range Fourier Series

Sometimes f(x) is given only in **half a period, 0 < x < l**, and a series with only cosines or only sines is wanted. We then define the function in (−l, 0) ourselves:

- as an **even** function, which gives the **half-range cosine series**, or
- as an **odd** function, which gives the **half-range sine series**.

:::fig The half-range function (red) and the part that we add (blue)
type: draw
size: 460 111.6
arrow 19 33.6 215 33.6 navy
arrow 115 25.6 115 105.6 navy
text 213 22 "x" right size=7.2
pline 115.0 44.1 115.6 44.3 116.2 44.5 116.8 44.8 117.3 45 117.9 45.2 118.5 45.5 119.1 45.7 119.7 45.9 120.2 46.1 120.8 46.4 121.4 46.6 122.0 46.8 122.6 47 123.2 47.2 123.8 47.5 124.3 47.7 124.9 47.9 125.5 48.1 126.1 48.4 126.7 48.6 127.2 48.8 127.8 49 128.4 49.3 129.0 49.5 129.6 49.7 130.2 49.9 130.8 50.2 131.3 50.4 131.9 50.6 132.5 50.8 133.1 51.1 133.7 51.3 134.2 51.5 134.8 51.7 135.4 52 136.0 52.2 136.6 52.4 137.2 52.6 137.8 52.9 138.3 53.1 138.9 53.3 139.5 53.6 140.1 53.8 140.7 54 141.2 54.2 141.8 54.5 142.4 54.7 143.0 54.9 143.6 55.1 144.2 55.4 144.8 55.6 145.3 55.8 145.9 56 146.5 56.2 147.1 56.5 147.7 56.7 148.2 56.9 148.8 57.1 149.4 57.4 150.0 57.6 150.6 57.8 151.2 58.1 151.8 58.3 152.3 58.5 152.9 58.7 153.5 58.9 154.1 59.2 154.7 59.4 155.2 59.6 155.8 59.8 156.4 60.1 157.0 60.3 157.6 60.5 158.2 60.8 158.8 61 159.3 61.2 159.9 61.4 160.5 61.6 161.1 61.9 161.7 62.1 162.2 62.3 162.8 62.6 163.4 62.8 164.0 63 164.6 63.2 165.2 63.5 165.8 63.7 166.3 63.9 166.9 64.1 167.5 64.4 168.1 64.6 168.7 64.8 169.2 65 169.8 65.2 170.4 65.5 171.0 65.7 171.6 65.9 172.2 66.1 172.8 66.4 173.3 66.6 173.9 66.8 174.5 67.1 175.1 67.3 175.7 67.5 176.2 67.7 176.8 68 177.4 68.2 178.0 68.4 178.6 68.6 179.2 68.8 179.8 69.1 180.3 69.3 180.9 69.5 181.5 69.8 182.1 70 182.7 70.2 183.2 70.4 183.8 70.6 184.4 70.9 185.0 71.1 red
pline 45.0 71.1 45.6 70.9 46.2 70.6 46.8 70.4 47.3 70.2 47.9 70 48.5 69.8 49.1 69.5 49.7 69.3 50.2 69.1 50.8 68.8 51.4 68.6 52.0 68.4 52.6 68.2 53.2 68 53.8 67.7 54.3 67.5 54.9 67.3 55.5 67.1 56.1 66.8 56.7 66.6 57.2 66.4 57.8 66.1 58.4 65.9 59.0 65.7 59.6 65.5 60.2 65.2 60.8 65 61.3 64.8 61.9 64.6 62.5 64.4 63.1 64.1 63.7 63.9 64.2 63.7 64.8 63.5 65.4 63.2 66.0 63 66.6 62.8 67.2 62.6 67.8 62.3 68.3 62.1 68.9 61.9 69.5 61.6 70.1 61.4 70.7 61.2 71.2 61 71.8 60.8 72.4 60.5 73.0 60.3 73.6 60.1 74.2 59.8 74.8 59.6 75.3 59.4 75.9 59.2 76.5 58.9 77.1 58.7 77.7 58.5 78.2 58.3 78.8 58.1 79.4 57.8 80.0 57.6 80.6 57.4 81.2 57.1 81.8 56.9 82.3 56.7 82.9 56.5 83.5 56.2 84.1 56 84.7 55.8 85.2 55.6 85.8 55.4 86.4 55.1 87.0 54.9 87.6 54.7 88.2 54.4 88.8 54.2 89.3 54 89.9 53.8 90.5 53.6 91.1 53.3 91.7 53.1 92.2 52.9 92.8 52.6 93.4 52.4 94.0 52.2 94.6 52 95.2 51.7 95.8 51.5 96.3 51.3 96.9 51.1 97.5 50.8 98.1 50.6 98.7 50.4 99.2 50.2 99.8 49.9 100.4 49.7 101.0 49.5 101.6 49.3 102.2 49.1 102.8 48.8 103.3 48.6 103.9 48.4 104.5 48.1 105.1 47.9 105.7 47.7 106.2 47.5 106.8 47.2 107.4 47 108.0 46.8 108.6 46.6 109.2 46.4 109.8 46.1 110.3 45.9 110.9 45.7 111.5 45.5 112.1 45.2 112.7 45 113.2 44.8 113.8 44.6 114.4 44.3 115.0 44.1 blue
line 185 31.6 185 35.6 thin
text 185 22 "l" center size=6.6
line 45 31.6 45 35.6 thin
text 45 22 "−l" center size=6.6
text 115 7 "even extension: cosine series" center bold size=7.2
arrow 249 63.6 445 63.6 navy
arrow 345 21.6 345 105.6 navy
text 443 52 "x" right size=7.2
pline 345.0 74.1 345.6 74.3 346.2 74.6 346.8 74.8 347.3 75 347.9 75.2 348.5 75.5 349.1 75.7 349.7 75.9 350.2 76.1 350.8 76.4 351.4 76.6 352.0 76.8 352.6 77 353.2 77.2 353.8 77.5 354.3 77.7 354.9 77.9 355.5 78.1 356.1 78.4 356.7 78.6 357.2 78.8 357.8 79.1 358.4 79.3 359.0 79.5 359.6 79.7 360.2 79.9 360.8 80.2 361.3 80.4 361.9 80.6 362.5 80.8 363.1 81.1 363.7 81.3 364.2 81.5 364.8 81.8 365.4 82 366.0 82.2 366.6 82.4 367.2 82.6 367.8 82.9 368.3 83.1 368.9 83.3 369.5 83.6 370.1 83.8 370.7 84 371.2 84.2 371.8 84.4 372.4 84.7 373.0 84.9 373.6 85.1 374.2 85.4 374.8 85.6 375.3 85.8 375.9 86 376.5 86.3 377.1 86.5 377.7 86.7 378.2 86.9 378.8 87.1 379.4 87.4 380.0 87.6 380.6 87.8 381.2 88.1 381.8 88.3 382.3 88.5 382.9 88.7 383.5 88.9 384.1 89.2 384.7 89.4 385.2 89.6 385.8 89.8 386.4 90.1 387.0 90.3 387.6 90.5 388.2 90.8 388.8 91 389.3 91.2 389.9 91.4 390.5 91.6 391.1 91.9 391.7 92.1 392.2 92.3 392.8 92.6 393.4 92.8 394.0 93 394.6 93.2 395.2 93.4 395.8 93.7 396.3 93.9 396.9 94.1 397.5 94.4 398.1 94.6 398.7 94.8 399.2 95 399.8 95.3 400.4 95.5 401.0 95.7 401.6 95.9 402.2 96.1 402.8 96.4 403.3 96.6 403.9 96.8 404.5 97.1 405.1 97.3 405.7 97.5 406.2 97.7 406.8 97.9 407.4 98.2 408.0 98.4 408.6 98.6 409.2 98.8 409.8 99.1 410.3 99.3 410.9 99.5 411.5 99.8 412.1 100 412.7 100.2 413.2 100.4 413.8 100.6 414.4 100.9 415.0 101.1 red
pline 275.0 26.1 275.6 26.3 276.2 26.6 276.8 26.8 277.3 27 277.9 27.2 278.5 27.4 279.1 27.7 279.7 27.9 280.2 28.1 280.8 28.4 281.4 28.6 282.0 28.8 282.6 29 283.2 29.2 283.8 29.5 284.3 29.7 284.9 29.9 285.5 30.1 286.1 30.4 286.7 30.6 287.2 30.8 287.8 31.1 288.4 31.3 289.0 31.5 289.6 31.7 290.2 32 290.8 32.2 291.3 32.4 291.9 32.6 292.5 32.9 293.1 33.1 293.7 33.3 294.2 33.5 294.8 33.7 295.4 34 296.0 34.2 296.6 34.4 297.2 34.7 297.8 34.9 298.3 35.1 298.9 35.3 299.5 35.5 300.1 35.8 300.7 36 301.2 36.2 301.8 36.4 302.4 36.7 303.0 36.9 303.6 37.1 304.2 37.4 304.8 37.6 305.3 37.8 305.9 38 306.5 38.3 307.1 38.5 307.7 38.7 308.2 38.9 308.8 39.2 309.4 39.4 310.0 39.6 310.6 39.8 311.2 40.1 311.8 40.3 312.3 40.5 312.9 40.7 313.5 41 314.1 41.2 314.7 41.4 315.2 41.6 315.8 41.8 316.4 42.1 317.0 42.3 317.6 42.5 318.2 42.8 318.8 43 319.3 43.2 319.9 43.4 320.5 43.6 321.1 43.9 321.7 44.1 322.2 44.3 322.8 44.5 323.4 44.8 324.0 45 324.6 45.2 325.2 45.5 325.8 45.7 326.3 45.9 326.9 46.1 327.5 46.4 328.1 46.6 328.7 46.8 329.2 47 329.8 47.3 330.4 47.5 331.0 47.7 331.6 47.9 332.2 48.1 332.8 48.4 333.3 48.6 333.9 48.8 334.5 49.1 335.1 49.3 335.7 49.5 336.2 49.7 336.8 50 337.4 50.2 338.0 50.4 338.6 50.6 339.2 50.8 339.8 51.1 340.3 51.3 340.9 51.5 341.5 51.7 342.1 52 342.7 52.2 343.2 52.4 343.8 52.6 344.4 52.9 345.0 53.1 blue
line 415 61.6 415 65.6 thin
text 415 52 "l" center size=6.6
line 275 61.6 275 65.6 thin
text 275 52 "−l" center size=6.6
text 345 7 "odd extension: sine series" center bold size=7.2
text 168 77 "given f(x)" right size=6.8
:::

| Series in (0, l) | Coefficients |
|---|---|
| **Cosine:** f(x) = a_{0}/2 + Σ a_{n} cos(nπx/l) | a_{0} = (2/l) ∫_{0}^{l} f(x) dx,  a_{n} = (2/l) ∫_{0}^{l} f(x) cos(nπx/l) dx |
| **Sine:** f(x) = Σ b_{n} sin(nπx/l) | b_{n} = (2/l) ∫_{0}^{l} f(x) sin(nπx/l) dx |

For the interval (0, π) put l = π. Both series are equal to f(x) in (0, l). They differ outside this interval.

### Example 17: Half-Range Cosine and Sine Series

**Question.** (a) Expand f(x) = 2x − 1 as a half-range cosine series in 0 < x < 1. (b) Find the half-range sine series of f(x) = πx − x^{2} in 0 < x < π.

**Solution.**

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

:::note Example 18 (cosine series of a sine)
Expand f(x) = sin x as a half-range cosine series in 0 < x < π.
The even extension of sin x is |sin x|, so the series is the one of the full-wave rectifier:
**sin x = 2/π − (4/π)[(cos 2x)/(1·3) + (cos 4x)/(3·5) + (cos 6x)/(5·7) + ...],   0 < x < π**
:::

:::note Example 19 (both series of the same function)
Expand f(x) = x in 0 < x < 2 as (a) a half-range sine series (b) a half-range cosine series.
l = 2.
(a) b_{n} = ∫_{0}^{2} x sin(nπx/2) dx = [−x(2/nπ) cos(nπx/2) + (4/n^{2}π^{2}) sin(nπx/2)]_{0}^{2} = −(4/nπ) cos nπ = 4(−1)^{n+1}/(nπ).
**x = (4/π)[sin(πx/2) − (1/2) sin(2πx/2) + (1/3) sin(3πx/2) − ...]**
(b) a_{0} = ∫_{0}^{2} x dx = 2. a_{n} = ∫_{0}^{2} x cos(nπx/2) dx = [x(2/nπ) sin(nπx/2) + (4/n^{2}π^{2}) cos(nπx/2)]_{0}^{2} = 4[(−1)^{n} − 1]/(n^{2}π^{2}).
**x = 1 − (8/π^{2})[cos(πx/2)/1^{2} + cos(3πx/2)/3^{2} + cos(5πx/2)/5^{2} + ...]**
:::

:::note Example 20 (cosine series with a deduction)
Obtain the half-range cosine series of f(x) = (x − 1)^{2} in 0 < x < 1. Deduce the sum of 1/n^{2}.
l = 1. a_{0} = 2 ∫_{0}^{1} (x − 1)^{2} dx = 2/3.
a_{n} = 2[(x − 1)^{2}(sin nπx)/(nπ) + 2(x − 1)(cos nπx)/(n^{2}π^{2}) − 2(sin nπx)/(n^{3}π^{3})]_{0}^{1} = 2 × 2/(n^{2}π^{2}) = 4/(n^{2}π^{2}).
**(x − 1)^{2} = 1/3 + (4/π^{2}) Σ (cos nπx)/n^{2}**
Put x = 0: 1 = 1/3 + (4/π^{2}) Σ 1/n^{2}, so **Σ 1/n^{2} = π^{2}/6**, as before.
:::

## 3.6.1 Half-range expansions of a triangle

### Example 21: Triangle in (0, l)

**Question.** Find the two half-range expansions of the triangle f(x) = 2kx/l for 0 < x < l/2 and f(x) = 2k(l − x)/l for l/2 < x < l.

:::fig The triangle of height k on the interval (0, l)
type: draw
size: 460 92
arrow 110 22 370 22 navy
arrow 130 10 130 88 navy
line 130 22 230 72 red
line 230 72 330 22 red
line 230 22 230 72 hidden
line 130 72 230 72 hidden
text 122 69 "k" right size=8
text 122 10 "0" right size=8
text 230 9 "l/2" center size=8
text 330 9 "l" center size=8
text 366 9 "x" center size=8
text 137 82 "f(x)" left size=8
:::

**Solution. (a) Cosine series**

a_{0} = (2/l) × (area of the triangle) = (2/l)(kl/2) = **k**

a_{n} = (2/l)[(2k/l) ∫_{0}^{l/2} x cos(nπx/l) dx + (2k/l) ∫_{l/2}^{l} (l − x) cos(nπx/l) dx]

First integral: (l^{2}/2nπ) sin(nπ/2) + (l^{2}/n^{2}π^{2})[cos(nπ/2) − 1]

Second integral: −(l^{2}/2nπ) sin(nπ/2) − (l^{2}/n^{2}π^{2})[cos nπ − cos(nπ/2)]

Add them. The sine terms cancel:

a_{n} = **(4k/n^{2}π^{2})[2 cos(nπ/2) − cos nπ − 1]**

This is −16k/(n^{2}π^{2}) for n = 2, 6, 10, ... and 0 for all other n.

**f(x) = k/2 − (16k/π^{2})[(1/2^{2}) cos(2πx/l) + (1/6^{2}) cos(6πx/l) + (1/10^{2}) cos(10πx/l) + ...]**

**(b) Sine series**

In the same way the two integrals with sin(nπx/l) are

−(l^{2}/2nπ) cos(nπ/2) + (l^{2}/n^{2}π^{2}) sin(nπ/2)   and   (l^{2}/2nπ) cos(nπ/2) + (l^{2}/n^{2}π^{2}) sin(nπ/2)

b_{n} = (4k/l^{2}) × (2l^{2}/n^{2}π^{2}) sin(nπ/2) = **(8k/n^{2}π^{2}) sin(nπ/2)**

**f(x) = (8k/π^{2})[sin(πx/l)/1^{2} − sin(3πx/l)/3^{2} + sin(5πx/l)/5^{2} − ...]**

This is the starting shape of a string pulled aside at its middle point.

## 3.6.2 Complex form of the Fourier series

This is a self-study topic of the syllabus. Put cos nωx = (e^{inωx} + e^{−inωx})/2 and sin nωx = (e^{inωx} − e^{−inωx})/2i into the Fourier series, with ω = π/l for the period 2l. The cosine and sine terms join into exponential terms:

**f(x) = Σ c_{n} e^{inπx/l},   n = −∞ to ∞**

**c_{n} = (1/2l) ∫ f(x) e^{−inπx/l} dx,   over one period**

The two forms are connected by **c_{0} = a_{0}/2, c_{n} = (a_{n} − ib_{n})/2 and c_{−n} = (a_{n} + ib_{n})/2**. So |c_{n}| is half the amplitude of the n-th harmonic. The values |c_{n}| form the **line spectrum** of the wave.

### Example 22: Complex Fourier series of e^{−x}

**Question.** Find the complex form of the Fourier series of f(x) = e^{−x} in −1 ≤ x ≤ 1.

**Solution.** The period is 2l = 2, so l = 1.

c_{n} = ½ ∫_{−1}^{1} e^{−x} e^{−inπx} dx = ½ ∫_{−1}^{1} e^{−(1 + inπ)x} dx

= [e^{(1 + inπ)} − e^{−(1 + inπ)}]/[2(1 + inπ)]

Since e^{inπ} = e^{−inπ} = (−1)^{n}:

c_{n} = (−1)^{n}(e − e^{−1})/[2(1 + inπ)] = (−1)^{n} sinh 1/(1 + inπ)

Multiply above and below by (1 − inπ): **c_{n} = (−1)^{n}(1 − inπ) sinh 1/(1 + n^{2}π^{2})**

**e^{−x} = sinh 1 Σ (−1)^{n} [(1 − inπ)/(1 + n^{2}π^{2})] e^{inπx},   n = −∞ to ∞**

Check: c_{0} = sinh 1 = 1.1752. This is the mean value of e^{−x} in the interval, as it must be.

# 3.7 Practical Harmonic Analysis

In practice a function is often known only as a **table of measured values**, for example the current in a circuit read at equal intervals of time. The process of finding its constant term and harmonics from the table is **harmonic analysis**.

Let the period be divided into N equal parts, with the values y_{0}, y_{1}, ..., y_{N−1}. An integral divided by the length of the interval is a mean value, and the mean can be found from the table. This changes Euler's formulas into

**a_{0} = (2/N) Σy**

**a_{n} = (2/N) Σ y cos nθ,   b_{n} = (2/N) Σ y sin nθ**

- For the period 2π, θ = x. For the period 2l, **θ = πx/l**. For a time signal of period T, θ = 2πt/T.
- If the table repeats the first value at the end of the period, **leave out the last value**.
- The n-th harmonic a_{n} cos nθ + b_{n} sin nθ has the **amplitude c_{n} = √(a_{n}^{2} + b_{n}^{2})**. It can be written c_{n} sin(nθ + φ) with tan φ = a_{n}/b_{n}.
- With N = 6 only the angles 60°, 120°, ... appear, so the only cosines and sines are 0, ±½, ±1 and ±0.866.

### Example 23: Practical Harmonic Analysis

**Question.** The displacement y of a machine part is given below for the angle x. Find the constant term and the first two harmonics of the Fourier series of y.

| x° | 0 | 60 | 120 | 180 | 240 | 300 | 360 |
|---|---|---|---|---|---|---|---|
| y | 10 | 14 | 19 | 23 | 18 | 12 | 10 |

**Solution.**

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

### Example 24: Variation of a periodic current

**Question.** The table gives the variation of a periodic current A over a period T. Show that there is a constant part of 0.8 ampere in the current, and find the amplitude of the first harmonic.

| t (s) | 0 | T/6 | T/3 | T/2 | 2T/3 | 5T/6 | T |
|---|---|---|---|---|---|---|---|
| A (amp) | 2.1 | 1.4 | 1.1 | 1.2 | −0.8 | −0.2 | 2.1 |

**Solution.** The value at T repeats the value at 0, so N = 6. Put θ = 2πt/T. Then θ = 0°, 60°, 120°, 180°, 240°, 300°.

| t | θ | A | cos θ | A cos θ | sin θ | A sin θ |
|---|---|---|---|---|---|---|
| 0 | 0° | 2.1 | 1 | 2.1 | 0 | 0 |
| T/6 | 60° | 1.4 | 0.5 | 0.7 | 0.866 | 1.212 |
| T/3 | 120° | 1.1 | −0.5 | −0.55 | 0.866 | 0.953 |
| T/2 | 180° | 1.2 | −1 | −1.2 | 0 | 0 |
| 2T/3 | 240° | −0.8 | −0.5 | 0.4 | −0.866 | 0.693 |
| 5T/6 | 300° | −0.2 | 0.5 | −0.1 | −0.866 | 0.173 |
| **Sum** | | **4.8** | | **1.35** | | **3.031** |

a_{0} = (2/6)(4.8) = 1.6, so the constant (direct current) part is a_{0}/2 = **0.8 ampere**

a_{1} = (1/3)(1.35) = 0.45,   b_{1} = (1/3)(3.031) = 1.010

Amplitude of the first harmonic = √(0.45^{2} + 1.010^{2}) = **1.106 ampere**

**A = 0.8 + 0.45 cos(2πt/T) + 1.010 sin(2πt/T) + ...**

:::fig The periodic current and its first harmonic
type: draw
size: 460 107.4
arrow 36 41 434 41 navy
arrow 50 7 50 101 navy
text 432 29.4 "t" right size=7.2
text 55 95.4 "i (A)" left size=7.2
line 108.3 39 108.3 43 thin
text 108.3 28.4 "T/6" center size=6.6
line 166.7 39 166.7 43 thin
text 166.7 28.4 "T/3" center size=6.6
line 225 39 225 43 thin
text 225 28.4 "T/2" center size=6.6
line 283.3 39 283.3 43 thin
text 283.3 45.4 "2T/3" center size=6.6
line 341.7 39 341.7 43 thin
text 341.7 45.4 "5T/6" center size=6.6
line 400 39 400 43 thin
text 400 28.4 "T" center size=6.6
pline 50.0 67.2 52.9 68.3 55.8 69.4 58.8 70.5 61.7 71.5 64.6 72.4 67.5 73.3 70.4 74.2 73.3 75.1 76.2 75.9 79.2 76.6 82.1 77.3 85.0 77.9 87.9 78.5 90.8 79 93.8 79.5 96.7 79.9 99.6 80.2 102.5 80.5 105.4 80.7 108.3 80.9 111.2 81 114.2 81 117.1 81 120.0 80.9 122.9 80.7 125.8 80.5 128.8 80.2 131.7 79.9 134.6 79.5 137.5 79 140.4 78.5 143.3 77.9 146.2 77.3 149.2 76.6 152.1 75.8 155.0 75.1 157.9 74.2 160.8 73.3 163.8 72.4 166.7 71.5 169.6 70.4 172.5 69.4 175.4 68.3 178.3 67.2 181.2 66.1 184.2 65 187.1 63.8 190.0 62.6 192.9 61.4 195.8 60.2 198.8 59 201.7 57.8 204.6 56.6 207.5 55.4 210.4 54.2 213.3 53 216.2 51.8 219.2 50.6 222.1 49.5 225.0 48.4 227.9 47.3 230.8 46.2 233.8 45.1 236.7 44.1 239.6 43.2 242.5 42.3 245.4 41.4 248.3 40.5 251.2 39.7 254.2 39 257.1 38.3 260.0 37.7 262.9 37.1 265.8 36.6 268.8 36.1 271.7 35.7 274.6 35.4 277.5 35.1 280.4 34.9 283.3 34.7 286.2 34.6 289.2 34.6 292.1 34.6 295.0 34.7 297.9 34.9 300.8 35.1 303.8 35.4 306.7 35.7 309.6 36.1 312.5 36.6 315.4 37.1 318.3 37.7 321.2 38.3 324.2 39 327.1 39.8 330.0 40.5 332.9 41.4 335.8 42.3 338.8 43.2 341.7 44.1 344.6 45.2 347.5 46.2 350.4 47.3 353.3 48.4 356.2 49.5 359.2 50.6 362.1 51.8 365.0 53 367.9 54.2 370.8 55.4 373.8 56.6 376.7 57.8 379.6 59 382.5 60.2 385.4 61.4 388.3 62.6 391.2 63.8 394.2 65 397.1 66.1 400.0 67.2 red
line 50 57.8 400 57.8 gold
circle 50 85.1 2 thin fill=blue
circle 108.3 70.4 2 thin fill=blue
circle 166.7 64.1 2 thin fill=blue
circle 225 66.2 2 thin fill=blue
circle 283.3 24.2 2 thin fill=blue
circle 341.7 36.8 2 thin fill=blue
circle 400 85.1 2 thin fill=blue
text 404 55.2 "0.8 A" left size=6.8
text 205 86.4 "dots: table; red: constant term + first harmonic" center size=7
:::

### Example 25: A table whose period is not 2π

**Question.** Find the constant term and the first two harmonics of y from the table. The period is 6.

| x | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| y | 4 | 8 | 13 | 12 | 10 | 7 |

**Solution.** 2l = 6, so l = 3 and θ = πx/3. The angles are 0°, 60°, ..., 300°, and N = 6.

| x | θ | y | y cos θ | y sin θ | y cos 2θ | y sin 2θ |
|---|---|---|---|---|---|---|
| 0 | 0° | 4 | 4 | 0 | 4 | 0 |
| 1 | 60° | 8 | 4 | 6.928 | −4 | 6.928 |
| 2 | 120° | 13 | −6.5 | 11.258 | −6.5 | −11.258 |
| 3 | 180° | 12 | −12 | 0 | 12 | 0 |
| 4 | 240° | 10 | −5 | −8.660 | −5 | 8.660 |
| 5 | 300° | 7 | 3.5 | −6.062 | −3.5 | −6.062 |
| **Sum** | | **54** | **−12** | **3.464** | **−3** | **−1.732** |

a_{0} = 54/3 = 18,   a_{1} = −12/3 = −4,   b_{1} = 3.464/3 = 1.155

a_{2} = −3/3 = −1,   b_{2} = −1.732/3 = −0.577

**y = 9 − 4 cos(πx/3) + 1.155 sin(πx/3) − cos(2πx/3) − 0.577 sin(2πx/3) + ...**

**Check** at x = 0: 9 − 4 − 1 = 4, the given value.

:::note Common mistakes in this module
Forgetting that the constant term is a_{0}/2 and not a_{0}.
Using a formula with (n − 1) in the denominator for n = 1. Find a_{1} and b_{1} separately.
Taking b_{n} = 0 for a function that is even about x = 0 but is given in (0, 2π) in another form. Test f(2π − x) first.
Using l = 3 when the interval is (0, 3). The full interval is 2l, so l = 3/2. Only in a half-range problem is l = 3.
Counting the repeated last value of a table in harmonic analysis.
:::

# 3.8 Practice (with answers)

:::panel
1. **Find the period of cos 4x + sin 6x.** The periods are π/2 and π/3, so the sum has the period π.
2. **Find the Fourier series of f(x) = x in (−π, π).** 2[sin x − (sin 2x)/2 + (sin 3x)/3 − ...].
3. **To what value does the series of question 2 converge at x = π?** ½(π − π) = 0.
4. **Find a_{0} for f(x) = x sin x in (0, 2π).** a_{0} = (1/π)[−x cos x + sin x] from 0 to 2π = −2.
5. **f(x) = π + x in (−π, 0) and π − x in (0, π). Find the series.** Even function: π/2 + (4/π)[cos x + (cos 3x)/3^{2} + (cos 5x)/5^{2} + ...].
6. **Is f(x) = x(2π − x) even or odd in (0, 2π)?** f(2π − x) = f(x), so it is even and b_{n} = 0.
7. **Find the half-range sine series of f(x) = 1 in (0, π).** (4/π)[sin x + (sin 3x)/3 + (sin 5x)/5 + ...].
8. **A rectangular pulse train has a duty cycle of 1/4. Which harmonics are absent?** The 4th, 8th, 12th, ...
9. **For N = 12, Σy = 42. Find the constant term.** a_{0} = (2/12)(42) = 7, so the constant term is 3.5.
10. **a_{1} = 3 and b_{1} = −4. Find the amplitude of the first harmonic.** √(9 + 16) = 5.
:::

# Quick Revision

:::panel
- Periodic: f(x + T) = f(x). Period of sin nx and cos nx = 2π/n.
- Dirichlet: bounded and single-valued, finite number of discontinuities, finite number of maxima and minima.
- At a jump the series gives the average of the left and right limits.
- Period 2π: a_{0} = (1/π) ∫ f dx, a_{n} = (1/π) ∫ f cos nx dx, b_{n} = (1/π) ∫ f sin nx dx.
- Period 2l: replace π by l outside, and nx by nπx/l.
- Even: b_{n} = 0. Odd: a_{0} = a_{n} = 0. Use twice the integral over half the interval.
- Square wave: (4k/π)[sin x + (sin 3x)/3 + ...], odd harmonics only.
- Half-wave rectifier: I/π + (I/2) sin x − (2I/π)[(cos 2x)/3 + (cos 4x)/15 + ...].
- Saw tooth Vt/T: V/2 − (V/π)[sin ωt + (sin 2ωt)/2 + ...].
- Half-range in (0, l): multiply by 2/l and integrate from 0 to l. Cosine series = even extension, sine series = odd extension.
- Harmonic analysis: a_{0} = (2/N) Σy, a_{n} = (2/N) Σ y cos nθ, b_{n} = (2/N) Σ y sin nθ. Amplitude √(a_{n}^{2} + b_{n}^{2}).
- Σ 1/n^{2} = π^{2}/6, alternating π^{2}/12, odd terms only π^{2}/8.
:::

# 3.9 Important Exam Questions

:::panel
1. Define a periodic function and state Dirichlet's conditions for a Fourier series.
2. Obtain the Fourier series of f(x) = (π − x)/2 in 0 < x < 2π, and deduce the series for π/4.
3. Find the Fourier series of f(x) = x − x^{2} in −π < x < π, and deduce the series for π^{2}/12.
4. Obtain the Fourier series of f(x) = |x| in (−π, π), and deduce that 1/1^{2} + 1/3^{2} + 1/5^{2} + ... = π^{2}/8.
5. Expand f(x) = x^{2} in (−π, π), and deduce the sum of 1/n^{2}.
6. Find the Fourier series of the periodic rectangular wave.
7. Express the output of a half-wave rectifier as a Fourier series.
8. Find the Fourier series of the saw tooth wave v = Vt/T, 0 < t < T.
9. Find the Fourier series of a train of rectangular pulses of width d and period T.
10. Obtain the Fourier series of f(x) = πx in (0, 1) and π(2 − x) in (1, 2).
11. Find the Fourier series of f(x) = 2x − x^{2} in 0 < x < 3.
12. Find the half-range cosine series of 2x − 1 in (0, 1), and the half-range sine series of πx − x^{2} in (0, π).
13. Find the half-range expansions of a triangle in (0, l).
14. Find the constant term and the first two harmonics from a table of six values.
15. A table gives a periodic current over a period T. Find the direct current part and the amplitude of the first harmonic.
16. Write the complex form of the Fourier series. Find it for f(x) = e^{−x} in −1 ≤ x ≤ 1.
:::
