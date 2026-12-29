---
code: BEE301
subject: Engineering Mathematics for EEE
scheme: VTU 2022 Scheme
module: 1
title: Ordinary Differential Equations of Higher Order
syllabus: Importance of higher-order ordinary differential equations in electrical and electronics engineering applications. Higher-order linear ODEs with constant coefficients: inverse differential operator, problems. Linear differential equations with variable coefficients: Cauchy's and Legendre's differential equations, problems. Application of linear differential equations to L-C circuit and L-C-R circuit. Self-study: method of undetermined coefficients and method of variation of parameters. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 1.1 Linear Differential Equations with Constant Coefficients

Many laws of electrical engineering are differential equations of the second order: the current in an L-C-R circuit, the swing of the rotor of a synchronous machine, the pointer of a moving-coil instrument, the response of a control system. This module gives the methods to solve them.

A **linear** differential equation contains y and its derivatives only in the first degree, and never multiplied together. The general equation of order n with constant coefficients is

a_{0} d^{n}y/dx^{n} + a_{1} d^{n−1}y/dx^{n−1} + ... + a_{n−1} dy/dx + a_{n}y = X

Here a_{0}, a_{1}, ..., a_{n} are constants and X is a function of x only. If X = 0 the equation is **homogeneous**. Otherwise it is **non-homogeneous**.

**The operator D.** Write D = d/dx, D^{2} = d^{2}/dx^{2}, and so on. The equation becomes

**f(D) y = X,   where f(D) = a_{0}D^{n} + a_{1}D^{n−1} + ... + a_{n}**

The operator D can be added, multiplied and factorised like an ordinary number, for example D^{2} − 5D + 6 = (D − 2)(D − 3).

**Complete solution = complementary function (CF) + particular integral (PI)**

- The **complementary function** y_{c} is the general solution of f(D)y = 0. It contains n arbitrary constants.
- The **particular integral** y_{p} is any one solution of f(D)y = X. It contains no arbitrary constant.

# 1.2 Complementary Function

Put y = e^{mx} in f(D)y = 0. Since D e^{mx} = m e^{mx}, we get f(m) e^{mx} = 0, so **f(m) = 0**. This is the **auxiliary equation**. Its roots give the complementary function.

:::fig Shape of the solution for the three kinds of roots (negative real parts)
type: draw
size: 460 106
arrow 16 59.6 144 59.6 navy
arrow 22 25.6 22 99.6 navy
text 142 48 "x" right size=7.2
text 27 94 "y" left size=7.2
pline 22.0 83.6 22.8 84.4 23.6 85 24.4 85.6 25.2 86.1 26.0 86.5 26.8 86.9 27.6 87.2 28.4 87.4 29.2 87.6 30.0 87.7 30.8 87.8 31.6 87.8 32.4 87.9 33.2 87.8 34.0 87.8 34.8 87.7 35.6 87.5 36.4 87.4 37.2 87.2 38.0 87 38.8 86.8 39.6 86.6 40.4 86.3 41.2 86.1 42.0 85.8 42.8 85.5 43.6 85.2 44.4 84.9 45.2 84.6 46.0 84.3 46.8 84 47.6 83.6 48.4 83.3 49.2 83 50.0 82.6 50.7 82.3 51.5 81.9 52.3 81.6 53.1 81.2 53.9 80.9 54.7 80.5 55.5 80.2 56.3 79.9 57.1 79.5 57.9 79.2 58.7 78.8 59.5 78.5 60.3 78.2 61.1 77.9 61.9 77.5 62.7 77.2 63.5 76.9 64.3 76.6 65.1 76.3 65.9 75.9 66.7 75.6 67.5 75.3 68.3 75 69.1 74.8 69.9 74.5 70.7 74.2 71.5 73.9 72.3 73.6 73.1 73.4 73.9 73.1 74.7 72.8 75.5 72.6 76.3 72.3 77.1 72.1 77.9 71.8 78.7 71.6 79.5 71.3 80.3 71.1 81.1 70.9 81.9 70.6 82.7 70.4 83.5 70.2 84.3 70 85.1 69.8 85.9 69.6 86.7 69.4 87.5 69.2 88.3 69 89.1 68.8 89.9 68.6 90.7 68.4 91.5 68.2 92.3 68 93.1 67.9 93.9 67.7 94.7 67.5 95.5 67.4 96.3 67.2 97.1 67.1 97.9 66.9 98.7 66.7 99.5 66.6 100.3 66.5 101.1 66.3 101.9 66.2 102.7 66 103.5 65.9 104.3 65.8 105.1 65.6 105.9 65.5 106.6 65.4 107.4 65.3 108.2 65.1 109.0 65 109.8 64.9 110.6 64.8 111.4 64.7 112.2 64.6 113.0 64.5 113.8 64.4 114.6 64.3 115.4 64.2 116.2 64.1 117.0 64 117.8 63.9 118.6 63.8 119.4 63.7 120.2 63.6 121.0 63.5 121.8 63.5 122.6 63.4 123.4 63.3 124.2 63.2 125.0 63.1 125.8 63.1 126.6 63 127.4 62.9 128.2 62.9 129.0 62.8 129.8 62.7 130.6 62.7 131.4 62.6 132.2 62.5 133.0 62.5 133.8 62.4 red
text 80 17 "real, different" center bold size=7.2
text 80 7 "no oscillation" center size=6.8
arrow 168 59.6 296 59.6 navy
arrow 174 25.6 174 99.6 navy
text 294 48 "x" right size=7.2
text 179 94 "y" left size=7.2
pline 174.0 89.6 174.8 89.6 175.6 89.5 176.4 89.4 177.2 89.2 178.0 89 178.8 88.8 179.6 88.5 180.4 88.2 181.2 87.9 182.0 87.5 182.8 87.1 183.6 86.7 184.4 86.3 185.2 85.9 186.0 85.5 186.8 85.1 187.6 84.6 188.4 84.1 189.2 83.7 190.0 83.2 190.8 82.7 191.6 82.3 192.4 81.8 193.2 81.3 194.0 80.8 194.8 80.4 195.6 79.9 196.4 79.4 197.2 79 198.0 78.5 198.8 78.1 199.6 77.6 200.4 77.2 201.2 76.7 201.9 76.3 202.7 75.9 203.5 75.4 204.3 75 205.1 74.6 205.9 74.2 206.7 73.8 207.5 73.4 208.3 73.1 209.1 72.7 209.9 72.3 210.7 72 211.5 71.6 212.3 71.3 213.1 70.9 213.9 70.6 214.7 70.3 215.5 70 216.3 69.7 217.1 69.4 217.9 69.1 218.7 68.8 219.5 68.5 220.3 68.3 221.1 68 221.9 67.7 222.7 67.5 223.5 67.2 224.3 67 225.1 66.8 225.9 66.6 226.7 66.3 227.5 66.1 228.3 65.9 229.1 65.7 229.9 65.5 230.7 65.3 231.5 65.2 232.3 65 233.1 64.8 233.9 64.6 234.7 64.5 235.5 64.3 236.3 64.2 237.1 64 237.9 63.9 238.7 63.7 239.5 63.6 240.3 63.5 241.1 63.3 241.9 63.2 242.7 63.1 243.5 63 244.3 62.9 245.1 62.8 245.9 62.6 246.7 62.5 247.5 62.4 248.3 62.3 249.1 62.3 249.9 62.2 250.7 62.1 251.5 62 252.3 61.9 253.1 61.8 253.9 61.8 254.7 61.7 255.5 61.6 256.3 61.5 257.1 61.5 257.9 61.4 258.6 61.3 259.4 61.3 260.2 61.2 261.0 61.2 261.8 61.1 262.6 61.1 263.4 61 264.2 61 265.0 60.9 265.8 60.9 266.6 60.8 267.4 60.8 268.2 60.7 269.0 60.7 269.8 60.7 270.6 60.6 271.4 60.6 272.2 60.6 273.0 60.5 273.8 60.5 274.6 60.5 275.4 60.4 276.2 60.4 277.0 60.4 277.8 60.3 278.6 60.3 279.4 60.3 280.2 60.3 281.0 60.2 281.8 60.2 282.6 60.2 283.4 60.2 284.2 60.2 285.0 60.1 285.8 60.1 red
text 232 17 "real, equal" center bold size=7.2
text 232 7 "just no oscillation" center size=6.8
arrow 320 59.6 448 59.6 navy
arrow 326 25.6 326 99.6 navy
text 446 48 "x" right size=7.2
text 331 94 "y" left size=7.2
pline 326.0 89.6 326.8 89 327.6 88.1 328.4 87 329.2 85.5 330.0 83.9 330.8 82 331.6 79.9 332.4 77.6 333.2 75.2 334.0 72.7 334.8 70.2 335.6 67.5 336.4 64.9 337.2 62.3 338.0 59.7 338.8 57.2 339.6 54.8 340.4 52.5 341.2 50.3 342.0 48.3 342.8 46.5 343.6 44.9 344.4 43.5 345.2 42.3 346.0 41.3 346.8 40.5 347.6 40 348.4 39.7 349.2 39.6 350.0 39.8 350.8 40.1 351.6 40.7 352.4 41.5 353.2 42.4 353.9 43.5 354.7 44.7 355.5 46.1 356.3 47.6 357.1 49.2 357.9 50.8 358.7 52.5 359.5 54.2 360.3 56 361.1 57.7 361.9 59.4 362.7 61 363.5 62.6 364.3 64.2 365.1 65.6 365.9 66.9 366.7 68.1 367.5 69.2 368.3 70.2 369.1 71 369.9 71.6 370.7 72.1 371.5 72.5 372.3 72.7 373.1 72.8 373.9 72.7 374.7 72.5 375.5 72.1 376.3 71.6 377.1 71 377.9 70.3 378.7 69.5 379.5 68.6 380.3 67.6 381.1 66.6 381.9 65.5 382.7 64.4 383.5 63.2 384.3 62.1 385.1 61 385.9 59.8 386.7 58.7 387.5 57.7 388.3 56.7 389.1 55.7 389.9 54.8 390.7 54 391.5 53.3 392.3 52.7 393.1 52.1 393.9 51.7 394.7 51.3 395.5 51.1 396.3 51 397.1 50.9 397.9 51 398.7 51.1 399.5 51.3 400.3 51.6 401.1 52 401.9 52.5 402.7 53 403.5 53.6 404.3 54.3 405.1 54.9 405.9 55.6 406.7 56.4 407.5 57.1 408.3 57.9 409.1 58.6 409.9 59.4 410.6 60.1 411.4 60.8 412.2 61.5 413.0 62.1 413.8 62.7 414.6 63.2 415.4 63.7 416.2 64.1 417.0 64.5 417.8 64.8 418.6 65 419.4 65.2 420.2 65.3 421.0 65.3 421.8 65.3 422.6 65.2 423.4 65.1 424.2 64.9 425.0 64.6 425.8 64.3 426.6 64 427.4 63.6 428.2 63.2 429.0 62.7 429.8 62.2 430.6 61.8 431.4 61.3 432.2 60.8 433.0 60.3 433.8 59.8 434.6 59.3 435.4 58.8 436.2 58.4 437.0 58 437.8 57.6 red
text 384 17 "complex pair" center bold size=7.2
text 384 7 "decaying oscillation" center size=6.8
:::

If a complex pair α ± iβ is repeated, the part of the solution is e^{αx}[(c_{1} + c_{2}x) cos βx + (c_{3} + c_{4}x) sin βx].

### Example 1: Homogeneous Equations of Higher Order

**Question.** Solve (a) y''' − 2y'' + 4y' − 8y = 0 and (b) (4D^{4} − 8D^{3} − 7D^{2} + 11D + 6) y = 0.

**Solution.**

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

:::note Example 2 (repeated complex roots)
Solve (D^{4} + 8D^{2} + 16) y = 0.
Auxiliary equation: m^{4} + 8m^{2} + 16 = (m^{2} + 4)^{2} = 0, so m = ±2i, ±2i.
**y = (c_{1} + c_{2}x) cos 2x + (c_{3} + c_{4}x) sin 2x**
:::

:::note Example 3 (cube roots of unity)
Solve y''' − y = 0.
m^{3} − 1 = (m − 1)(m^{2} + m + 1) = 0, so m = 1 and m = (−1 ± i√3)/2.
**y = c_{1}e^{x} + e^{−x/2}[c_{2} cos(√3 x/2) + c_{3} sin(√3 x/2)]**
:::

:::note Example 4 (with initial conditions)
Solve y'' + 4y' + 13y = 0, given y = 2 and y' = −1 at x = 0.
m^{2} + 4m + 13 = 0, so m = −2 ± 3i and y = e^{−2x}(c_{1} cos 3x + c_{2} sin 3x).
y(0) = 2 gives c_{1} = 2.
y' = −2e^{−2x}(c_{1} cos 3x + c_{2} sin 3x) + e^{−2x}(−3c_{1} sin 3x + 3c_{2} cos 3x). At x = 0: −2c_{1} + 3c_{2} = −1, so c_{2} = 1.
**y = e^{−2x}(2 cos 3x + sin 3x)**
:::

# 1.3 Inverse Differential Operator and Particular Integral

If f(D)y = X, we write **y_{p} = [1/f(D)] X**. The symbol 1/f(D) is the **inverse differential operator**: it undoes the work of f(D).

- [1/D] X = ∫ X dx
- [1/(D − a)] X = e^{ax} ∫ X e^{−ax} dx

**Proof of the second result:** let y = [1/(D − a)]X, so dy/dx − ay = X. This is a linear equation of the first order with the integrating factor e^{−ax}. So y e^{−ax} = ∫ X e^{−ax} dx.

## 1.3.1 Rules for the particular integral

| X | Rule | If the denominator becomes 0 |
|---|---|---|
| **e^{ax}** | Put D = a: e^{ax}/f(a) | x e^{ax}/f′(a). If this is also 0: x^{2}e^{ax}/f″(a) |
| **sin(ax + b), cos(ax + b)** | Put D^{2} = −a^{2} | x × [1/f′(D)] sin(ax + b) |
| **x^{m}** (polynomial) | Write [f(D)]^{−1} as a series in powers of D, up to D^{m} | take D, or a power of D, as a common factor and integrate |
| **e^{ax}V** | e^{ax} [1/f(D + a)] V | — |
| **xV** | x [1/f(D)]V − [f′(D)/{f(D)}^{2}] V | — |

**Useful changes:** a constant k = k e^{0x}, cosh ax = (e^{ax} + e^{−ax})/2, sinh ax = (e^{ax} − e^{−ax})/2, a^{x} = e^{x log a}, sin^{2} x = (1 − cos 2x)/2, cos^{2} x = (1 + cos 2x)/2.

**Series:** (1 + t)^{−1} = 1 − t + t^{2} − ... and (1 − t)^{−1} = 1 + t + t^{2} + ...

## 1.3.2 Exponential function on the right side

:::note Example 5 (three exponentials)
Solve (D^{2} − 5D + 6) y = e^{4x} + e^{2x} + 3.
(m − 2)(m − 3) = 0, so y_{c} = c_{1}e^{2x} + c_{2}e^{3x}.
e^{4x}: put D = 4: e^{4x}/(16 − 20 + 6) = e^{4x}/2.
e^{2x}: D = 2 gives 4 − 10 + 6 = 0. So use x/f′(D): x e^{2x}/(2D − 5) = x e^{2x}/(4 − 5) = −x e^{2x}.
3 = 3e^{0x}: put D = 0: 3/6 = 1/2.
**y = c_{1}e^{2x} + c_{2}e^{3x} + e^{4x}/2 − x e^{2x} + 1/2**
:::

:::note Example 6 (cosh and a power of 2)
Solve (D^{2} − 9) y = cosh 3x + 2^{x}.
m = ±3 and y_{c} = c_{1}e^{3x} + c_{2}e^{−3x}.
cosh 3x = ½(e^{3x} + e^{−3x}). Both D = 3 and D = −3 make D^{2} − 9 = 0, so use x/(2D):
½[x e^{3x}/6 + x e^{−3x}/(−6)] = (x/12)(e^{3x} − e^{−3x}) = (x/6) sinh 3x.
2^{x} = e^{x log 2}. Put D = log 2: 2^{x}/[(log 2)^{2} − 9].
**y = c_{1}e^{3x} + c_{2}e^{−3x} + (x/6) sinh 3x + 2^{x}/[(log 2)^{2} − 9]**
:::

## 1.3.3 Sine or cosine on the right side

### Example 7: Particular Integral: Exponential and Sine

**Question.** Solve (D^{3} + 2D^{2} + D) y = e^{2x} + sin 2x.

**Solution.**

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

:::note Example 8 (the case where the rule fails)
Solve (D^{2} + 4) y = sin 2x.
m = ±2i and y_{c} = c_{1} cos 2x + c_{2} sin 2x.
D^{2} = −4 makes D^{2} + 4 = 0. So y_{p} = x × [1/(2D)] sin 2x = (x/2) ∫ sin 2x dx = −(x/4) cos 2x.
**y = c_{1} cos 2x + c_{2} sin 2x − (x/4) cos 2x**
The factor x shows that the amplitude grows. In a circuit or a machine this is **resonance**.
:::

:::note Example 9 (square of a cosine)
Solve (D^{2} + 9) y = cos^{2} x.
y_{c} = c_{1} cos 3x + c_{2} sin 3x, and cos^{2} x = 1/2 + (cos 2x)/2.
For 1/2 put D = 0: 1/18. For cos 2x put D^{2} = −4: (cos 2x)/(2 × 5) = (cos 2x)/10.
**y = c_{1} cos 3x + c_{2} sin 3x + 1/18 + (cos 2x)/10**
:::

## 1.3.4 Polynomial on the right side

### Example 10: Particular Integral: Polynomial

**Question.** Solve y'' + 3y' + 2y = 1 + 3x + x^{2}.

**Solution.**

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

:::note Example 11 (D is a factor)
Find the particular integral of (D^{2} + D) y = x^{2}.
y_{p} = [1/(D(1 + D))] x^{2} = (1/D)(1 − D + D^{2} − ...) x^{2} = (1/D)(x^{2} − 2x + 2).
1/D means integration: **y_{p} = x^{3}/3 − x^{2} + 2x**
Check: y'' + y' = (2x − 2) + (x^{2} − 2x + 2) = x^{2}.
:::

## 1.3.5 Products with an exponential or with x

:::note Example 12 (exponential times cosine)
Solve (D^{2} − 4D + 3) y = e^{x} cos 2x.
(m − 1)(m − 3) = 0, so y_{c} = c_{1}e^{x} + c_{2}e^{3x}.
Take e^{x} outside and replace D by D + 1: (D + 1)^{2} − 4(D + 1) + 3 = D^{2} − 2D.
y_{p} = e^{x} [1/(D^{2} − 2D)] cos 2x. Put D^{2} = −4: = e^{x} [1/(−4 − 2D)] cos 2x = −(e^{x}/2) [1/(D + 2)] cos 2x.
Multiply above and below by D − 2: −(e^{x}/2)(D − 2) cos 2x/(D^{2} − 4) = −(e^{x}/2)(−2 sin 2x − 2 cos 2x)/(−8).
**y = c_{1}e^{x} + c_{2}e^{3x} − (e^{x}/8)(sin 2x + cos 2x)**
:::

:::note Example 13 (exponential times a polynomial)
Solve (D − 2)^{2} y = x^{2} e^{2x}.
y_{c} = (c_{1} + c_{2}x)e^{2x}.
y_{p} = e^{2x} [1/(D + 2 − 2)^{2}] x^{2} = e^{2x} (1/D^{2}) x^{2}. Integrate twice: x^{3}/3, then x^{4}/12.
**y = (c_{1} + c_{2}x)e^{2x} + (x^{4}/12)e^{2x}**
:::

:::note Example 14 (x times a sine)
Find the particular integral of (D^{2} + 4) y = x sin x.
Rule for xV with V = sin x, f(D) = D^{2} + 4, f′(D) = 2D:
y_{p} = x (sin x)/(D^{2} + 4) − 2D (sin x)/(D^{2} + 4)^{2}. Put D^{2} = −1: (x sin x)/3 − (2 cos x)/9.
**y_{p} = (3x sin x − 2 cos x)/9**
:::

## 1.3.6 When no rule fits: variation of parameters

For X = tan x, sec x or cosec x none of the rules above can be used. Then the constants of the complementary function are replaced by functions of x. It is a self-study topic of the syllabus.

### Example 15: Method of Variation of Parameters

**Question.** Solve y'' + y = tan x by the method of variation of parameters.

**Solution.**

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

## 1.3.7 Method of undetermined coefficients

This is a second way to find the particular integral (a self-study topic of the syllabus). We **guess the form** of y_{p} with unknown constants, put it into the equation and compare the coefficients.

| Right side X | Trial solution y_{p} |
|---|---|
| k e^{ax} | A e^{ax} |
| k sin ax or k cos ax | A cos ax + B sin ax |
| polynomial of degree 2 | Ax^{2} + Bx + C |
| k e^{ax} sin bx or k e^{ax} cos bx | e^{ax}(A cos bx + B sin bx) |

**Rule for failure:** if a term of the trial solution is already present in the complementary function, multiply the trial solution by x (by x^{2} for a double root).

### Example 16: Undetermined coefficients with a polynomial

**Question.** Solve y'' + 3y' + 2y = 12x^{2} by the method of undetermined coefficients.

**Solution.** m^{2} + 3m + 2 = 0 gives m = −1, −2, so y_{c} = c_{1}e^{−x} + c_{2}e^{−2x}.

**Trial solution:** y_{p} = Ax^{2} + Bx + C. Then y_{p}' = 2Ax + B and y_{p}'' = 2A.

2A + 3(2Ax + B) + 2(Ax^{2} + Bx + C) = 12x^{2}

- Coefficient of x^{2}: 2A = 12, so A = 6
- Coefficient of x: 6A + 2B = 0, so B = −18
- Constant term: 2A + 3B + 2C = 0, so 12 − 54 + 2C = 0 and C = 21

**y = c_{1}e^{−x} + c_{2}e^{−2x} + 6x^{2} − 18x + 21**

:::note Example 17 (the trial solution is in the CF)
Solve y'' − 5y' + 6y = e^{2x}.
y_{c} = c_{1}e^{2x} + c_{2}e^{3x}. The term e^{2x} is already present, so take y_{p} = Axe^{2x}.
y_{p}' = A(1 + 2x)e^{2x} and y_{p}'' = A(4 + 4x)e^{2x}.
A[(4 + 4x) − 5(1 + 2x) + 6x]e^{2x} = −Ae^{2x} = e^{2x}, so A = −1.
**y = c_{1}e^{2x} + c_{2}e^{3x} − xe^{2x}**
:::

# 1.4 Equations with Variable Coefficients

When the coefficients are functions of x, there is no general method. Two important types can be changed into equations with constant coefficients by a substitution.

:::fig Method for Cauchy's and Legendre's equations
type: draw
size: 460 66.4
poly 14 23 118 23 118 51 14 51 thin fill=blue
text 66 38.8 "variable coefficients" center bold size=7
text 66 30.2 "in x" center bold size=7
poly 178 23 282 23 282 51 178 51 thin fill=cream
text 230 38.8 "constant coefficients" center bold size=7
text 230 30.2 "in t" center bold size=7
poly 342 23 446 23 446 51 342 51 thin fill=green
text 394 38.8 "solution y in" center bold size=7
text 394 30.2 "terms of t" center bold size=7
arrow 118.5 37 177.5 37 navy
text 148 54.4 "put t = log x" center size=6.8
arrow 282.5 37 341.5 37 navy
text 312 54.4 "CF + PI" center size=6.8
line 394 22.5 394 7 navy
line 394 7 66 7 navy
arrow 66 7 66 22.5 navy
text 230 13.4 "put back t = log x: the solution y in terms of x" center size=6.8
:::

## 1.4.1 Cauchy's equation

**a_{0} x^{n} d^{n}y/dx^{n} + a_{1} x^{n−1} d^{n−1}y/dx^{n−1} + ... + a_{n}y = X**

In every term the power of x equals the order of the derivative. Put **t = log x, x = e^{t}**, and D = d/dt.

**Proof of the rules**

dy/dx = (dy/dt)(dt/dx) = (1/x) dy/dt, so **x dy/dx = Dy**

d^{2}y/dx^{2} = −(1/x^{2}) dy/dt + (1/x) (d^{2}y/dt^{2})(1/x), so **x^{2} d^{2}y/dx^{2} = D^{2}y − Dy = D(D − 1)y**

In the same way **x^{3} d^{3}y/dx^{3} = D(D − 1)(D − 2)y**

### Example 18: Cauchy's Differential Equation

**Question.** Write the method for Cauchy's linear differential equation. Solve (a) x^{2}y'' + xy' + 9y = 16 cos(log x) and (b) x^{2}y'' − 3xy' + 4y = 1 + x^{2}.

**Solution.**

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

:::note Example 19 (sine of a logarithm)
Solve x^{2}y'' − xy' + 2y = x sin(log x).
With t = log x: [D(D − 1) − D + 2]y = e^{t} sin t, so (D^{2} − 2D + 2)y = e^{t} sin t.
m = 1 ± i, so y_{c} = e^{t}(c_{1} cos t + c_{2} sin t).
y_{p} = e^{t} [1/((D + 1)^{2} − 2(D + 1) + 2)] sin t = e^{t} [1/(D^{2} + 1)] sin t. The rule fails, so this is e^{t} × (t/2) ∫ sin t dt = −(t/2) e^{t} cos t.
**y = x[c_{1} cos(log x) + c_{2} sin(log x)] − (x/2) log x cos(log x)**
:::

:::note Example 20 (third order)
Solve x^{3}y''' + 3x^{2}y'' + xy' − 8y = 7x.
D(D − 1)(D − 2) + 3D(D − 1) + D − 8 = D^{3} − 3D^{2} + 2D + 3D^{2} − 3D + D − 8 = D^{3} − 8.
So (D^{3} − 8)y = 7e^{t}. m^{3} = 8 gives m = 2 and m = −1 ± i√3.
y_{p} = 7e^{t}/(1 − 8) = −e^{t}.
**y = c_{1}x^{2} + (1/x)[c_{2} cos(√3 log x) + c_{3} sin(√3 log x)] − x**
:::

## 1.4.2 Legendre's equation

**a_{0}(ax + b)^{n} d^{n}y/dx^{n} + a_{1}(ax + b)^{n−1} d^{n−1}y/dx^{n−1} + ... + a_{n}y = X**

Put **t = log(ax + b), ax + b = e^{t}**, and D = d/dt. Then

- (ax + b) dy/dx = aDy
- (ax + b)^{2} d^{2}y/dx^{2} = a^{2}D(D − 1)y
- (ax + b)^{3} d^{3}y/dx^{3} = a^{3}D(D − 1)(D − 2)y

Cauchy's equation is the special case a = 1, b = 0.

### Example 21: Legendre's Differential Equation

**Question.** Solve (1 + x)^{2}y'' + (1 + x)y' + y = sin[2 log(1 + x)].

**Solution.**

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

### Example 22: Legendre's equation with a = 2

**Question.** Solve (2x + 1)^{2}y'' − 2(2x + 1)y' − 12y = 8x.

**Solution.** Put t = log(2x + 1). Then (2x + 1)y' = 2Dy and (2x + 1)^{2}y'' = 4D(D − 1)y. Also x = (e^{t} − 1)/2, so 8x = 4(e^{t} − 1).

[4D(D − 1) − 4D − 12]y = 4(e^{t} − 1). Divide by 4:

**(D^{2} − 2D − 3)y = e^{t} − 1**

m^{2} − 2m − 3 = (m − 3)(m + 1) = 0, so y_{c} = c_{1}e^{3t} + c_{2}e^{−t}

y_{p} = e^{t}/(1 − 2 − 3) − 1/(−3) = −e^{t}/4 + 1/3

**y = c_{1}(2x + 1)^{3} + c_{2}/(2x + 1) − (2x + 1)/4 + 1/3**

# 1.5 Application to L-C and L-C-R Circuits

| Element | Voltage drop in terms of the current i | In terms of the charge q |
|---|---|---|
| Inductance L (henry) | L di/dt | L d^{2}q/dt^{2} |
| Resistance R (ohm) | R i | R dq/dt |
| Capacitance C (farad) | (1/C) ∫ i dt | q/C |

The current is **i = dq/dt**. By **Kirchhoff's voltage law** the sum of the voltage drops equals the applied e.m.f.:

**L d^{2}q/dt^{2} + R dq/dt + q/C = E(t)**

**L-C circuit (R = 0): L d^{2}q/dt^{2} + q/C = E(t)**

## 1.5.1 L-C circuit

With E = 0 and p^{2} = 1/LC the equation is (D^{2} + p^{2})q = 0, and q = c_{1} cos pt + c_{2} sin pt. The charge oscillates for ever with the **natural frequency p/2π = 1/(2π√(LC))** hertz.

### Example 23: L-C circuit with an alternating e.m.f.

**Question.** An inductance of 1 H and a capacitance of 0.0025 F are in series with an e.m.f. of 60 sin 10t volt. Initially the charge and the current are zero. Find the charge and the current at any time t.

**Solution.** 1/C = 400, so q'' + 400q = 60 sin 10t, that is (D^{2} + 400)q = 60 sin 10t.

m = ±20i and q_{c} = c_{1} cos 20t + c_{2} sin 20t

q_{p} = 60 sin 10t/(−100 + 400) = 0.2 sin 10t

q = c_{1} cos 20t + c_{2} sin 20t + 0.2 sin 10t

At t = 0, q = 0: c_{1} = 0. At t = 0, i = 20c_{2} + 2 = 0: c_{2} = −0.1.

**q = 0.2 sin 10t − 0.1 sin 20t coulomb**

**i = dq/dt = 2(cos 10t − cos 20t) ampere**

:::fig An L-C circuit with an alternating e.m.f. and its charge
type: draw
size: 460 110
line 40 87.6 72 87.6 navy
pline 72.0 87.6 72.3 89.8 73.3 91.7 74.9 93.3 76.8 94.3 79.0 94.6 81.2 94.3 83.1 93.3 84.7 91.7 85.7 89.8 86.0 87.6 86.3 89.8 87.3 91.7 88.9 93.3 90.8 94.3 93.0 94.6 95.2 94.3 97.1 93.3 98.7 91.7 99.7 89.8 100.0 87.6 100.3 89.8 101.3 91.7 102.9 93.3 104.8 94.3 107.0 94.6 109.2 94.3 111.1 93.3 112.7 91.7 113.7 89.8 114.0 87.6 114.3 89.8 115.3 91.7 116.9 93.3 118.8 94.3 121.0 94.6 123.2 94.3 125.1 93.3 126.7 91.7 127.7 89.8 128.0 87.6 navy
text 100 98 "L" center bold size=8
line 128 87.6 168 87.6 navy
line 168 87.6 168 61.6 navy
line 154 61.6 182 61.6 navy
line 154 54.6 182 54.6 navy
line 168 54.6 168 25.6 navy
line 168 25.6 40 25.6 navy
line 40 25.6 40 43.6 navy
circle 40 56.6 13 thin fill=green
text 40 54 "E" center bold size=8
line 40 69.6 40 87.6 navy
text 188 55 "C" left bold size=8
arrow 238 59.6 442 59.6 navy
arrow 246 17.6 246 101.6 navy
text 440 48 "t" right size=7.2
text 251 96 "q" left size=7.2
pline 246.0 59.6 246.9 59.6 247.8 59.6 248.7 59.7 249.6 59.8 250.4 60 251.3 60.3 252.2 60.7 253.1 61.2 254.0 61.8 254.9 62.6 255.8 63.5 256.7 64.6 257.6 65.7 258.4 67.1 259.3 68.5 260.2 70.1 261.1 71.7 262.0 73.4 262.9 75.2 263.8 77.1 264.7 78.9 265.6 80.8 266.4 82.6 267.3 84.4 268.2 86 269.1 87.6 270.0 89 270.9 90.3 271.8 91.4 272.7 92.2 273.6 92.9 274.4 93.2 275.3 93.4 276.2 93.2 277.1 92.8 278.0 92.1 278.9 91.1 279.8 89.8 280.7 88.3 281.6 86.4 282.4 84.4 283.3 82 284.2 79.5 285.1 76.8 286.0 73.9 286.9 70.8 287.8 67.7 288.7 64.4 289.6 61.2 290.4 57.9 291.3 54.6 292.2 51.3 293.1 48.2 294.0 45.2 294.9 42.3 295.8 39.5 296.7 37 297.6 34.7 298.5 32.7 299.3 30.8 300.2 29.3 301.1 28 302.0 27.1 302.9 26.4 303.8 26 304.7 25.8 305.6 26 306.5 26.4 307.3 27 308.2 27.9 309.1 29 310.0 30.3 310.9 31.7 311.8 33.3 312.7 34.9 313.6 36.7 314.5 38.5 315.3 40.4 316.2 42.2 317.1 44.1 318.0 45.8 318.9 47.6 319.8 49.2 320.7 50.8 321.6 52.2 322.5 53.5 323.3 54.7 324.2 55.7 325.1 56.6 326.0 57.4 326.9 58 327.8 58.5 328.7 58.9 329.6 59.2 330.5 59.4 331.3 59.5 332.2 59.6 333.1 59.6 334.0 59.6 334.9 59.6 335.8 59.6 336.7 59.7 337.6 59.8 338.5 60 339.3 60.3 340.2 60.7 341.1 61.2 342.0 61.9 342.9 62.7 343.8 63.6 344.7 64.6 345.6 65.8 346.5 67.1 347.3 68.6 348.2 70.1 349.1 71.8 350.0 73.5 350.9 75.3 351.8 77.2 352.7 79 353.6 80.9 354.5 82.7 355.3 84.4 356.2 86.1 357.1 87.7 358.0 89.1 358.9 90.3 359.8 91.4 360.7 92.3 361.6 92.9 362.5 93.3 363.3 93.4 364.2 93.2 365.1 92.8 366.0 92.1 366.9 91 367.8 89.8 368.7 88.2 369.6 86.3 370.5 84.3 371.3 81.9 372.2 79.4 373.1 76.6 374.0 73.7 374.9 70.7 375.8 67.5 376.7 64.3 377.6 61 378.5 57.7 379.4 54.4 380.2 51.2 381.1 48 382.0 45 382.9 42.1 383.8 39.4 384.7 36.9 385.6 34.6 386.5 32.6 387.4 30.8 388.2 29.2 389.1 28 390.0 27 390.9 26.3 391.8 25.9 392.7 25.8 393.6 26 394.5 26.4 395.4 27.1 396.2 28 397.1 29 398.0 30.3 398.9 31.8 399.8 33.3 400.7 35 401.6 36.8 402.5 38.6 403.4 40.5 404.2 42.3 405.1 44.2 406.0 45.9 406.9 47.7 407.8 49.3 408.7 50.9 409.6 52.3 410.5 53.6 411.4 54.8 412.2 55.8 413.1 56.7 414.0 57.4 414.9 58.1 415.8 58.6 416.7 58.9 417.6 59.2 418.5 59.4 419.4 59.5 420.2 59.6 421.1 59.6 422.0 59.6 422.9 59.6 423.8 59.6 red
text 340 7 "q = 0.2 sin 10t − 0.1 sin 20t" center size=7
:::

### Example 24: Resonance in an L-C circuit

**Question.** In the circuit of the last example the e.m.f. is changed to 40 sin 20t. Find the charge.

**Solution.** (D^{2} + 400)q = 40 sin 20t. Now D^{2} = −400 makes the denominator 0, so

q_{p} = 40 × t × [1/(2D)] sin 20t = 20t(−cos 20t/20) = −t cos 20t

q = c_{1} cos 20t + c_{2} sin 20t − t cos 20t. At t = 0, q = 0 gives c_{1} = 0, and i = 20c_{2} − 1 = 0 gives c_{2} = 1/20.

**q = (1/20) sin 20t − t cos 20t,   i = 20t sin 20t**

:::fig Resonance: the frequency of the e.m.f. equals the natural frequency
type: draw
size: 460 117.4
arrow 50 57 410 57 navy
arrow 60 7 60 111 navy
text 408 45.4 "t" right size=7.2
text 65 105.4 "q" left size=7.2
pline 60.0 57 60.7 57 61.3 57 62.0 57 62.6 57 63.3 57 63.9 57 64.6 57.1 65.2 57.1 65.9 57.1 66.6 57.2 67.2 57.3 67.9 57.3 68.5 57.4 69.2 57.5 69.8 57.6 70.5 57.7 71.2 57.9 71.8 58 72.5 58.1 73.1 58.3 73.8 58.4 74.4 58.6 75.1 58.8 75.7 58.9 76.4 59.1 77.1 59.3 77.7 59.4 78.4 59.6 79.0 59.8 79.7 59.9 80.3 60.1 81.0 60.2 81.6 60.3 82.3 60.4 83.0 60.5 83.6 60.6 84.3 60.6 84.9 60.6 85.6 60.6 86.2 60.6 86.9 60.5 87.6 60.4 88.2 60.3 88.9 60.2 89.5 60 90.2 59.8 90.8 59.6 91.5 59.4 92.1 59.1 92.8 58.8 93.5 58.4 94.1 58.1 94.8 57.7 95.4 57.3 96.1 56.9 96.7 56.5 97.4 56.1 98.0 55.6 98.7 55.2 99.4 54.7 100.0 54.3 100.7 53.8 101.3 53.4 102.0 52.9 102.6 52.5 103.3 52.1 104.0 51.7 104.6 51.4 105.3 51.1 105.9 50.8 106.6 50.5 107.2 50.3 107.9 50.1 108.5 49.9 109.2 49.8 109.9 49.8 110.5 49.8 111.2 49.8 111.8 49.9 112.5 50.1 113.1 50.3 113.8 50.5 114.4 50.8 115.1 51.1 115.8 51.5 116.4 52 117.1 52.5 117.7 53 118.4 53.5 119.0 54.1 119.7 54.8 120.4 55.4 121.0 56.1 121.7 56.8 122.3 57.6 123.0 58.3 123.6 59.1 124.3 59.8 124.9 60.5 125.6 61.3 126.3 62 126.9 62.7 127.6 63.4 128.2 64 128.9 64.6 129.5 65.2 130.2 65.7 130.8 66.2 131.5 66.6 132.2 67 132.8 67.3 133.5 67.5 134.1 67.7 134.8 67.8 135.4 67.8 136.1 67.8 136.8 67.7 137.4 67.5 138.1 67.2 138.7 66.9 139.4 66.5 140.0 66 140.7 65.4 141.3 64.8 142.0 64.2 142.7 63.4 143.3 62.6 144.0 61.8 144.6 60.9 145.3 60 145.9 59 146.6 58 147.2 57 147.9 55.9 148.6 54.9 149.2 53.9 149.9 52.8 150.5 51.8 151.2 50.8 151.8 49.8 152.5 48.9 153.2 48 153.8 47.1 154.5 46.4 155.1 45.6 155.8 44.9 156.4 44.4 157.1 43.8 157.7 43.4 158.4 43.1 159.1 42.8 159.7 42.6 160.4 42.6 161.0 42.6 161.7 42.7 162.3 42.9 163.0 43.2 163.6 43.7 164.3 44.2 165.0 44.8 165.6 45.5 166.3 46.2 166.9 47.1 167.6 48.1 168.2 49.1 168.9 50.1 169.6 51.3 170.2 52.5 170.9 53.7 171.5 55 172.2 56.3 172.8 57.6 173.5 58.9 174.1 60.3 174.8 61.6 175.5 62.9 176.1 64.2 176.8 65.5 177.4 66.7 178.1 67.8 178.7 68.9 179.4 70 180.0 70.9 180.7 71.8 181.4 72.6 182.0 73.3 182.7 73.8 183.3 74.3 184.0 74.7 184.6 74.9 185.3 75 186.0 75.1 186.6 74.9 187.3 74.7 187.9 74.3 188.6 73.9 189.2 73.3 189.9 72.5 190.5 71.7 191.2 70.8 191.9 69.8 192.5 68.6 193.2 67.4 193.8 66.1 194.5 64.7 195.1 63.3 195.8 61.8 196.4 60.2 197.1 58.6 197.8 57 198.4 55.4 199.1 53.8 199.7 52.1 200.4 50.5 201.0 48.9 201.7 47.4 202.4 45.9 203.0 44.5 203.7 43.1 204.3 41.9 205.0 40.7 205.6 39.6 206.3 38.6 206.9 37.7 207.6 37 208.3 36.4 208.9 35.9 209.6 35.6 210.2 35.4 210.9 35.3 211.5 35.4 212.2 35.7 212.8 36 213.5 36.6 214.2 37.2 214.8 38 215.5 39 216.1 40.1 216.8 41.3 217.4 42.6 218.1 44 218.8 45.5 219.4 47.1 220.1 48.8 220.7 50.6 221.4 52.4 222.0 54.3 222.7 56.2 223.3 58.1 224.0 60 224.7 61.9 225.3 63.8 226.0 65.7 226.6 67.6 227.3 69.3 227.9 71 228.6 72.6 229.2 74.2 229.9 75.6 230.6 76.9 231.2 78.1 231.9 79.2 232.5 80.1 233.2 80.8 233.8 81.4 234.5 81.9 235.2 82.2 235.8 82.3 236.5 82.2 237.1 82 237.8 81.6 238.4 81.1 239.1 80.3 239.7 79.4 240.4 78.4 241.1 77.2 241.7 75.8 242.4 74.3 243.0 72.7 243.7 71 244.3 69.2 245.0 67.2 245.6 65.2 246.3 63.1 247.0 61 247.6 58.8 248.3 56.6 248.9 54.4 249.6 52.2 250.2 50 250.9 47.8 251.6 45.7 252.2 43.6 252.9 41.6 253.5 39.7 254.2 37.9 254.8 36.3 255.5 34.7 256.1 33.3 256.8 32 257.5 30.9 258.1 30 258.8 29.3 259.4 28.7 260.1 28.3 260.7 28.1 261.4 28.1 262.0 28.3 262.7 28.7 263.4 29.3 264.0 30.1 264.7 31 265.3 32.2 266.0 33.5 266.6 35 267.3 36.6 268.0 38.4 268.6 40.3 269.3 42.4 269.9 44.5 270.6 46.8 271.2 49.1 271.9 51.5 272.5 54 273.2 56.5 273.9 59 274.5 61.5 275.2 64 275.8 66.5 276.5 68.9 277.1 71.3 277.8 73.6 278.4 75.7 279.1 77.8 279.8 79.7 280.4 81.5 281.1 83.2 281.7 84.6 282.4 85.9 283.0 87 283.7 88 284.4 88.7 285.0 89.2 285.7 89.4 286.3 89.5 287.0 89.4 287.6 89 288.3 88.4 288.9 87.6 289.6 86.6 290.3 85.4 290.9 83.9 291.6 82.3 292.2 80.6 292.9 78.6 293.5 76.5 294.2 74.2 294.8 71.8 295.5 69.3 296.2 66.8 296.8 64.1 297.5 61.3 298.1 58.6 298.8 55.8 299.4 52.9 300.1 50.1 300.8 47.4 301.4 44.6 302.1 42 302.7 39.4 303.4 37 304.0 34.6 304.7 32.4 305.3 30.4 306.0 28.5 306.7 26.8 307.3 25.3 308.0 24 308.6 22.9 309.3 22 309.9 21.4 310.6 21 311.2 20.9 311.9 21 312.6 21.3 313.2 21.9 313.9 22.7 314.5 23.7 315.2 25 315.8 26.5 316.5 28.3 317.2 30.2 317.8 32.3 318.5 34.6 319.1 37 319.8 39.6 320.4 42.3 321.1 45.2 321.7 48.1 322.4 51.1 323.1 54.2 323.7 57.3 324.4 60.4 325.0 63.5 325.7 66.6 326.3 69.6 327.0 72.6 327.6 75.4 328.3 78.2 329.0 80.8 329.6 83.3 330.3 85.6 330.9 87.7 331.6 89.7 332.2 91.4 332.9 92.9 333.6 94.2 334.2 95.2 334.9 96 335.5 96.5 336.2 96.7 336.8 96.7 337.5 96.4 338.1 95.9 338.8 95 339.5 94 340.1 92.6 340.8 91.1 341.4 89.2 342.1 87.2 342.7 85 343.4 82.5 344.0 79.9 344.7 77.1 345.4 74.1 346.0 71 346.7 67.9 347.3 64.6 348.0 61.2 348.6 57.9 349.3 54.5 350.0 51 350.6 47.7 351.3 44.3 351.9 41.1 352.6 37.9 353.2 34.9 353.9 31.9 354.5 29.2 355.2 26.6 355.9 24.2 356.5 22 357.2 20 357.8 18.3 358.5 16.9 359.1 15.7 359.8 14.7 360.4 14.1 361.1 13.7 361.8 13.7 362.4 13.9 363.1 14.4 363.7 15.2 364.4 16.3 365.0 17.6 365.7 19.3 366.4 21.2 367.0 23.3 367.7 25.7 368.3 28.3 369.0 31.1 369.6 34.1 370.3 37.3 370.9 40.6 371.6 44 372.3 47.5 372.9 51.2 373.6 54.8 374.2 58.5 374.9 62.2 375.5 65.9 376.2 69.5 376.8 73.1 377.5 76.6 378.2 79.9 378.8 83.2 379.5 86.2 380.1 89.1 380.8 91.7 381.4 94.2 382.1 96.4 382.8 98.3 383.4 100 384.1 101.4 384.7 102.5 385.4 103.3 386.0 103.8 386.7 104 387.3 103.8 388.0 103.4 red
pline 60.0 57 388.0 104.2 hidden
pline 60.0 57 388.0 9.9 hidden
text 120 94.4 "the amplitude grows with t" left size=7
:::

The frequency of the e.m.f. is equal to the natural frequency. The amplitude increases with time. This is **resonance**, which is used for tuning a radio. In a real circuit the resistance limits the growth.

## 1.5.2 L-C-R circuit

The auxiliary equation of the discharge (E = 0) is Lm^{2} + Rm + 1/C = 0, with m = [−R ± √(R^{2} − 4L/C)]/(2L).

| Condition | Name | Charge |
|---|---|---|
| R^{2} > 4L/C | **Over-damped** | dies out slowly, no oscillation |
| R^{2} = 4L/C | **Critically damped** | returns to zero fastest without oscillation |
| R^{2} < 4L/C | **Under-damped** | oscillates with decreasing amplitude |

:::fig Discharge of a capacitor in an L-C-R circuit
type: draw
size: 460 109.4
arrow 70 39 410 39 navy
arrow 80 23 80 103 navy
text 408 27.4 "t" right size=7.2
text 85 97.4 "q" left size=7.2
pline 80.0 93 81.2 92.9 82.3 92.6 83.5 92.2 84.7 91.6 85.8 90.9 87.0 90 88.2 88.9 89.3 87.7 90.5 86.4 91.7 84.9 92.9 83.3 94.0 81.6 95.2 79.8 96.4 77.9 97.5 75.9 98.7 73.8 99.9 71.6 101.0 69.4 102.2 67.1 103.4 64.8 104.5 62.4 105.7 60 106.9 57.6 108.0 55.2 109.2 52.7 110.4 50.3 111.5 47.8 112.7 45.4 113.9 43 115.1 40.6 116.2 38.3 117.4 36 118.6 33.8 119.7 31.6 120.9 29.5 122.1 27.5 123.2 25.5 124.4 23.7 125.6 21.9 126.7 20.2 127.9 18.5 129.1 17 130.2 15.6 131.4 14.3 132.6 13.1 133.7 12 134.9 11 136.1 10.1 137.3 9.3 138.4 8.7 139.6 8.1 140.8 7.7 141.9 7.4 143.1 7.1 144.3 7 145.4 7 146.6 7.1 147.8 7.3 148.9 7.6 150.1 8 151.3 8.5 152.4 9.1 153.6 9.7 154.8 10.5 155.9 11.3 157.1 12.2 158.3 13.2 159.5 14.2 160.6 15.3 161.8 16.5 163.0 17.7 164.1 18.9 165.3 20.2 166.5 21.6 167.6 22.9 168.8 24.3 170.0 25.7 171.1 27.2 172.3 28.6 173.5 30.1 174.6 31.5 175.8 33 177.0 34.4 178.2 35.8 179.3 37.2 180.5 38.6 181.7 40 182.8 41.3 184.0 42.6 185.2 43.9 186.3 45.1 187.5 46.3 188.7 47.5 189.8 48.6 191.0 49.6 192.2 50.6 193.3 51.5 194.5 52.4 195.7 53.2 196.8 53.9 198.0 54.6 199.2 55.3 200.4 55.8 201.5 56.3 202.7 56.7 203.9 57.1 205.0 57.4 206.2 57.6 207.4 57.8 208.5 57.9 209.7 57.9 210.9 57.9 212.0 57.8 213.2 57.7 214.4 57.5 215.5 57.2 216.7 56.9 217.9 56.6 219.0 56.1 220.2 55.7 221.4 55.2 222.6 54.6 223.7 54 224.9 53.4 226.1 52.7 227.2 52 228.4 51.3 229.6 50.6 230.7 49.8 231.9 49 233.1 48.2 234.2 47.3 235.4 46.5 236.6 45.6 237.7 44.8 238.9 43.9 240.1 43.1 241.2 42.2 242.4 41.4 243.6 40.5 244.8 39.7 245.9 38.9 247.1 38.1 248.3 37.3 249.4 36.5 250.6 35.8 251.8 35.1 252.9 34.4 254.1 33.7 255.3 33.1 256.4 32.5 257.6 31.9 258.8 31.4 259.9 30.9 261.1 30.4 262.3 30 263.4 29.6 264.6 29.2 265.8 28.9 267.0 28.6 268.1 28.4 269.3 28.2 270.5 28 271.6 27.9 272.8 27.8 274.0 27.8 275.1 27.8 276.3 27.8 277.5 27.9 278.6 28 279.8 28.1 281.0 28.3 282.1 28.5 283.3 28.7 284.5 29 285.6 29.2 286.8 29.6 288.0 29.9 289.2 30.3 290.3 30.6 291.5 31 292.7 31.5 293.8 31.9 295.0 32.4 296.2 32.8 297.3 33.3 298.5 33.8 299.7 34.3 300.8 34.8 302.0 35.3 303.2 35.8 304.3 36.3 305.5 36.8 306.7 37.3 307.9 37.8 309.0 38.3 310.2 38.8 311.4 39.3 312.5 39.8 313.7 40.2 314.9 40.7 316.0 41.1 317.2 41.5 318.4 41.9 319.5 42.3 320.7 42.7 321.9 43 323.0 43.3 324.2 43.7 325.4 43.9 326.5 44.2 327.7 44.5 328.9 44.7 330.1 44.9 331.2 45.1 332.4 45.2 333.6 45.3 334.7 45.4 335.9 45.5 337.1 45.6 338.2 45.6 339.4 45.6 340.6 45.6 341.7 45.6 342.9 45.6 344.1 45.5 345.2 45.4 346.4 45.3 347.6 45.2 348.7 45 349.9 44.9 351.1 44.7 352.3 44.5 353.4 44.3 354.6 44.1 355.8 43.8 356.9 43.6 358.1 43.4 359.3 43.1 360.4 42.8 361.6 42.5 362.8 42.3 363.9 42 365.1 41.7 366.3 41.4 367.4 41.1 368.6 40.8 369.8 40.5 370.9 40.2 372.1 39.9 373.3 39.6 374.5 39.3 375.6 39 376.8 38.7 378.0 38.4 379.1 38.2 380.3 37.9 381.5 37.6 382.6 37.4 383.8 37.2 red
pline 80.0 93 81.2 92.9 82.3 92.7 83.5 92.3 84.7 91.8 85.8 91.2 87.0 90.5 88.2 89.7 89.3 88.9 90.5 88 91.7 87 92.9 86 94.0 85 95.2 83.9 96.4 82.8 97.5 81.7 98.7 80.6 99.9 79.5 101.0 78.4 102.2 77.3 103.4 76.1 104.5 75 105.7 73.9 106.9 72.8 108.0 71.8 109.2 70.7 110.4 69.7 111.5 68.6 112.7 67.6 113.9 66.7 115.1 65.7 116.2 64.8 117.4 63.8 118.6 63 119.7 62.1 120.9 61.2 122.1 60.4 123.2 59.6 124.4 58.8 125.6 58.1 126.7 57.4 127.9 56.6 129.1 56 130.2 55.3 131.4 54.7 132.6 54 133.7 53.4 134.9 52.9 136.1 52.3 137.3 51.8 138.4 51.2 139.6 50.7 140.8 50.2 141.9 49.8 143.1 49.3 144.3 48.9 145.4 48.5 146.6 48.1 147.8 47.7 148.9 47.3 150.1 47 151.3 46.6 152.4 46.3 153.6 46 154.8 45.7 155.9 45.4 157.1 45.1 158.3 44.9 159.5 44.6 160.6 44.4 161.8 44.1 163.0 43.9 164.1 43.7 165.3 43.5 166.5 43.3 167.6 43.1 168.8 42.9 170.0 42.7 171.1 42.6 172.3 42.4 173.5 42.2 174.6 42.1 175.8 42 177.0 41.8 178.2 41.7 179.3 41.6 180.5 41.4 181.7 41.3 182.8 41.2 184.0 41.1 185.2 41 186.3 40.9 187.5 40.8 188.7 40.8 189.8 40.7 191.0 40.6 192.2 40.5 193.3 40.5 194.5 40.4 195.7 40.3 196.8 40.3 198.0 40.2 199.2 40.1 200.4 40.1 201.5 40 202.7 40 203.9 39.9 205.0 39.9 206.2 39.9 207.4 39.8 208.5 39.8 209.7 39.7 210.9 39.7 212.0 39.7 213.2 39.6 214.4 39.6 215.5 39.6 216.7 39.6 217.9 39.5 219.0 39.5 220.2 39.5 221.4 39.5 222.6 39.4 223.7 39.4 224.9 39.4 226.1 39.4 227.2 39.4 228.4 39.3 229.6 39.3 230.7 39.3 231.9 39.3 233.1 39.3 234.2 39.3 235.4 39.2 236.6 39.2 237.7 39.2 238.9 39.2 240.1 39.2 241.2 39.2 242.4 39.2 243.6 39.2 244.8 39.2 245.9 39.2 247.1 39.2 248.3 39.1 249.4 39.1 250.6 39.1 251.8 39.1 252.9 39.1 254.1 39.1 255.3 39.1 256.4 39.1 257.6 39.1 258.8 39.1 259.9 39.1 261.1 39.1 262.3 39.1 263.4 39.1 264.6 39.1 265.8 39.1 267.0 39.1 268.1 39.1 269.3 39.1 270.5 39.1 271.6 39.1 272.8 39 274.0 39 275.1 39 276.3 39 277.5 39 278.6 39 279.8 39 281.0 39 282.1 39 283.3 39 284.5 39 285.6 39 286.8 39 288.0 39 289.2 39 290.3 39 291.5 39 292.7 39 293.8 39 295.0 39 296.2 39 297.3 39 298.5 39 299.7 39 300.8 39 302.0 39 303.2 39 304.3 39 305.5 39 306.7 39 307.9 39 309.0 39 310.2 39 311.4 39 312.5 39 313.7 39 314.9 39 316.0 39 317.2 39 318.4 39 319.5 39 320.7 39 321.9 39 323.0 39 324.2 39 325.4 39 326.5 39 327.7 39 328.9 39 330.1 39 331.2 39 332.4 39 333.6 39 334.7 39 335.9 39 337.1 39 338.2 39 339.4 39 340.6 39 341.7 39 342.9 39 344.1 39 345.2 39 346.4 39 347.6 39 348.7 39 349.9 39 351.1 39 352.3 39 353.4 39 354.6 39 355.8 39 356.9 39 358.1 39 359.3 39 360.4 39 361.6 39 362.8 39 363.9 39 365.1 39 366.3 39 367.4 39 368.6 39 369.8 39 370.9 39 372.1 39 373.3 39 374.5 39 375.6 39 376.8 39 378.0 39 379.1 39 380.3 39 381.5 39 382.6 39 383.8 39 navy
pline 80.0 93 81.2 92.9 82.3 92.7 83.5 92.4 84.7 92 85.8 91.5 87.0 91 88.2 90.4 89.3 89.8 90.5 89.1 91.7 88.4 92.9 87.7 94.0 87 95.2 86.2 96.4 85.5 97.5 84.7 98.7 84 99.9 83.2 101.0 82.4 102.2 81.7 103.4 81 104.5 80.2 105.7 79.5 106.9 78.8 108.0 78.1 109.2 77.3 110.4 76.7 111.5 76 112.7 75.3 113.9 74.6 115.1 74 116.2 73.3 117.4 72.7 118.6 72.1 119.7 71.5 120.9 70.9 122.1 70.3 123.2 69.7 124.4 69.1 125.6 68.6 126.7 68 127.9 67.5 129.1 67 130.2 66.4 131.4 65.9 132.6 65.4 133.7 64.9 134.9 64.4 136.1 64 137.3 63.5 138.4 63 139.6 62.6 140.8 62.2 141.9 61.7 143.1 61.3 144.3 60.9 145.4 60.5 146.6 60.1 147.8 59.7 148.9 59.3 150.1 58.9 151.3 58.5 152.4 58.2 153.6 57.8 154.8 57.5 155.9 57.1 157.1 56.8 158.3 56.5 159.5 56.1 160.6 55.8 161.8 55.5 163.0 55.2 164.1 54.9 165.3 54.6 166.5 54.3 167.6 54 168.8 53.7 170.0 53.5 171.1 53.2 172.3 52.9 173.5 52.7 174.6 52.4 175.8 52.2 177.0 51.9 178.2 51.7 179.3 51.4 180.5 51.2 181.7 51 182.8 50.8 184.0 50.5 185.2 50.3 186.3 50.1 187.5 49.9 188.7 49.7 189.8 49.5 191.0 49.3 192.2 49.1 193.3 48.9 194.5 48.7 195.7 48.6 196.8 48.4 198.0 48.2 199.2 48 200.4 47.9 201.5 47.7 202.7 47.5 203.9 47.4 205.0 47.2 206.2 47.1 207.4 46.9 208.5 46.8 209.7 46.6 210.9 46.5 212.0 46.3 213.2 46.2 214.4 46.1 215.5 45.9 216.7 45.8 217.9 45.7 219.0 45.6 220.2 45.4 221.4 45.3 222.6 45.2 223.7 45.1 224.9 45 226.1 44.9 227.2 44.7 228.4 44.6 229.6 44.5 230.7 44.4 231.9 44.3 233.1 44.2 234.2 44.1 235.4 44 236.6 43.9 237.7 43.8 238.9 43.8 240.1 43.7 241.2 43.6 242.4 43.5 243.6 43.4 244.8 43.3 245.9 43.2 247.1 43.2 248.3 43.1 249.4 43 250.6 42.9 251.8 42.9 252.9 42.8 254.1 42.7 255.3 42.7 256.4 42.6 257.6 42.5 258.8 42.5 259.9 42.4 261.1 42.3 262.3 42.3 263.4 42.2 264.6 42.1 265.8 42.1 267.0 42 268.1 42 269.3 41.9 270.5 41.9 271.6 41.8 272.8 41.8 274.0 41.7 275.1 41.7 276.3 41.6 277.5 41.6 278.6 41.5 279.8 41.5 281.0 41.4 282.1 41.4 283.3 41.3 284.5 41.3 285.6 41.2 286.8 41.2 288.0 41.2 289.2 41.1 290.3 41.1 291.5 41 292.7 41 293.8 41 295.0 40.9 296.2 40.9 297.3 40.9 298.5 40.8 299.7 40.8 300.8 40.8 302.0 40.7 303.2 40.7 304.3 40.7 305.5 40.6 306.7 40.6 307.9 40.6 309.0 40.5 310.2 40.5 311.4 40.5 312.5 40.5 313.7 40.4 314.9 40.4 316.0 40.4 317.2 40.3 318.4 40.3 319.5 40.3 320.7 40.3 321.9 40.2 323.0 40.2 324.2 40.2 325.4 40.2 326.5 40.2 327.7 40.1 328.9 40.1 330.1 40.1 331.2 40.1 332.4 40.1 333.6 40 334.7 40 335.9 40 337.1 40 338.2 40 339.4 39.9 340.6 39.9 341.7 39.9 342.9 39.9 344.1 39.9 345.2 39.9 346.4 39.8 347.6 39.8 348.7 39.8 349.9 39.8 351.1 39.8 352.3 39.8 353.4 39.8 354.6 39.7 355.8 39.7 356.9 39.7 358.1 39.7 359.3 39.7 360.4 39.7 361.6 39.7 362.8 39.6 363.9 39.6 365.1 39.6 366.3 39.6 367.4 39.6 368.6 39.6 369.8 39.6 370.9 39.6 372.1 39.6 373.3 39.5 374.5 39.5 375.6 39.5 376.8 39.5 378.0 39.5 379.1 39.5 380.3 39.5 381.5 39.5 382.6 39.5 383.8 39.5 gold
text 74 90.4 "q0" right size=7
text 225 86.4 "red: under-damped, oscillates" left size=7
text 225 76.4 "blue: critically damped" left size=7
text 225 66.4 "yellow: over-damped" left size=7
:::

### Example 25: L-C-R circuit with a constant e.m.f.

**Question.** An L-C-R series circuit has L = 1 H, R = 6 Ω, C = 0.04 F and a constant e.m.f. of 100 V. The charge and the current are zero at t = 0. Find the charge and the current at any time t.

**Solution.**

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

:::note Example 26 (discharge with critical damping)
A capacitor of 0.04 F with a charge of 2 C is discharged through L = 1 H and R = 10 Ω. Find q and i if i = 0 at t = 0.
q'' + 10q' + 25q = 0. Here R^{2} = 100 = 4L/C, so the damping is critical, and m = −5, −5.
q = (c_{1} + c_{2}t)e^{−5t}. q(0) = 2 gives c_{1} = 2. i(0) = c_{2} − 5c_{1} = 0 gives c_{2} = 10.
**q = 2(1 + 5t)e^{−5t} coulomb,   i = −50t e^{−5t} ampere**
The minus sign shows that the capacitor is losing its charge.
:::

### Example 27: Steady state with an alternating e.m.f.

**Question.** An L-C-R circuit has L = 1 H, R = 4 Ω and C = 1/13 F. The e.m.f. is 145 cos 2t volt. Find the steady-state charge and current.

**Solution.** (D^{2} + 4D + 13)q = 145 cos 2t

m = −2 ± 3i, so q_{c} = e^{−2t}(c_{1} cos 3t + c_{2} sin 3t). It tends to 0 as t increases: it is the **transient** part.

q_{p} = 145 [1/(D^{2} + 4D + 13)] cos 2t. Put D^{2} = −4: = 145 [1/(4D + 9)] cos 2t

= 145 (9 − 4D) cos 2t/(81 − 16D^{2}) = 145 (9 cos 2t + 8 sin 2t)/(81 + 64)

**Steady-state charge: q = 9 cos 2t + 8 sin 2t coulomb**

**Steady-state current: i = 16 cos 2t − 18 sin 2t ampere**, with the amplitude √(256 + 324) = 24.08 A

:::note Common mistakes in this module
Writing c_{1}e^{mx} + c_{2}e^{mx} for equal roots. It must be (c_{1} + c_{2}x)e^{mx}.
Putting D = a for sin ax. For sine and cosine put D^{2} = −a^{2}, and never replace a single D.
Writing x^{2}y'' = D^{2}y in Cauchy's equation. It is D(D − 1)y.
Forgetting the factors a and a^{2} in Legendre's equation.
Forgetting to change the right side into t, and to change the answer back into x.
Applying the initial conditions to the complementary function only. They hold for the complete solution.
:::

# 1.6 Practice (with answers)

:::panel
1. **Solve y'' + 7y' + 6y = 0.** m = −1, −6: y = c_{1}e^{−x} + c_{2}e^{−6x}.
2. **Solve (D^{2} − 6D + 9)y = 0.** y = (c_{1} + c_{2}x)e^{3x}.
3. **Find the PI of (D^{2} + 9)y = cos x.** (cos x)/8.
4. **Find the PI of (D^{2} + 5D + 6)y = e^{2x}.** e^{2x}/(4 + 10 + 6) = e^{2x}/20.
5. **Find the PI of (D^{2} + 9)y = sin 3x.** −(x/6) cos 3x.
6. **Find the PI of (D − 3)^{2}y = e^{3x}.** (x^{2}/2)e^{3x}.
7. **Solve x^{2}y'' − 3xy' + 3y = 0.** (D − 1)(D − 3)y = 0: y = c_{1}x + c_{2}x^{3}.
8. **Which substitution changes (3x + 2)^{2}y'' + ... into constant coefficients?** t = log(3x + 2), with (3x + 2)^{2}y'' = 9D(D − 1)y.
9. **Find the natural angular frequency of an L-C circuit with L = 1 H and C = 0.25 F.** p = 1/√(LC) = 1/0.5 = 2 rad/s.
10. **Find R for critical damping if L = 2 H and C = 0.02 F.** R = √(4L/C) = √400 = 20 Ω.
:::

# Quick Revision

:::panel
- f(D)y = X. Complete solution = CF + PI.
- Roots: different: c_{1}e^{m₁x} + c_{2}e^{m₂x}. Equal: (c_{1} + c_{2}x)e^{mx}. Complex: e^{αx}(c_{1} cos βx + c_{2} sin βx).
- e^{ax}: put D = a. sin ax, cos ax: put D^{2} = −a^{2}. Failure: multiply by x and divide by f′(D).
- Polynomial: expand [f(D)]^{−1} in powers of D.
- e^{ax}V: take e^{ax} outside and replace D by D + a.
- xV: x [1/f(D)]V − [f′(D)/{f(D)}^{2}]V.
- Undetermined coefficients: guess the form of the PI, put it into the equation, compare the coefficients.
- Cauchy: t = log x, xy' = Dy, x^{2}y'' = D(D − 1)y, x^{3}y''' = D(D − 1)(D − 2)y.
- Legendre: t = log(ax + b), (ax + b)y' = aDy, (ax + b)^{2}y'' = a^{2}D(D − 1)y.
- L-C-R circuit: L q'' + R q' + q/C = E, i = dq/dt.
- Natural angular frequency 1/√(LC). Critical damping: R^{2} = 4L/C. Resonance: ω = 1/√(LC) in an L-C circuit.
:::

# 1.7 Important Exam Questions

:::panel
1. Solve y''' − 2y'' + 4y' − 8y = 0.
2. Solve (4D^{4} − 8D^{3} − 7D^{2} + 11D + 6)y = 0.
3. Solve (D^{2} − 5D + 6)y = e^{4x} + e^{2x} + 3.
4. Solve (D^{3} + 2D^{2} + D)y = e^{2x} + sin 2x.
5. Solve y'' + 3y' + 2y = 1 + 3x + x^{2}.
6. Solve (D^{2} − 4D + 3)y = e^{x} cos 2x.
7. Solve (D^{2} + 4)y = sin 2x, and explain the failure of the rule.
8. Solve x^{2}y'' + xy' + 9y = 16 cos(log x).
9. Solve x^{2}y'' − 3xy' + 4y = 1 + x^{2}.
10. Solve x^{3}y''' + 3x^{2}y'' + xy' − 8y = 7x.
11. Solve (1 + x)^{2}y'' + (1 + x)y' + y = sin[2 log(1 + x)].
12. Solve (2x + 1)^{2}y'' − 2(2x + 1)y' − 12y = 8x.
13. Form the differential equation of an L-C-R circuit. Find the charge for L = 1 H, R = 6 Ω, C = 0.04 F and E = 100 V, if q = i = 0 at t = 0.
14. Solve y'' + 3y' + 2y = 12x^{2} by the method of undetermined coefficients.
15. Solve y'' + y = tan x by the method of variation of parameters.
16. Find the charge in an L-C circuit with the e.m.f. E sin ωt, and explain resonance.
:::
