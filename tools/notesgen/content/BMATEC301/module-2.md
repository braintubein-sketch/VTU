---
code: BMATEC301
subject: Mathematics-III for EC Engineering
scheme: VTU 2022 Scheme
module: 2
title: Infinite Fourier Transforms, DFT and FFT
syllabus: Infinite Fourier transforms, Fourier cosine and sine transforms, inverse Fourier transforms, inverse Fourier cosine and sine transforms, discrete Fourier transform (DFT), fast Fourier transform (FFT). (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 2.1 From Fourier Series to the Fourier Transform

A Fourier series represents a **periodic** function. A single pulse or a decaying signal is **not periodic**. We can treat such a function as one with an infinitely large period. The harmonics then come closer and closer together, and in the limit the sum becomes an integral. The result is the **Fourier integral**:

f(x) = (1/2π) ∫_{−∞}^{∞} [∫_{−∞}^{∞} f(t) e^{iut} dt] e^{−iux} du

The inner integral is a function of u only. It is called the Fourier transform of f.

## 2.1.1 Definitions

**Infinite (complex) Fourier transform** of f(x):

**F[f(x)] = F(u) = ∫_{−∞}^{∞} f(x) e^{iux} dx**

**Inverse Fourier transform** (inversion formula):

**f(x) = (1/2π) ∫_{−∞}^{∞} F(u) e^{−iux} du**

The variable u is the **frequency** variable. F(u) tells how much of each frequency is present in f(x), and it is called the **spectrum** of the signal.

Conditions: f(x) satisfies Dirichlet's conditions in every finite interval, and ∫_{−∞}^{∞} |f(x)| dx is finite.

Some books write e^{−iux} in the transform and e^{iux} in the inverse, or put 1/√(2π) before both integrals. The method is the same. State your definition first and then use it throughout.

## 2.1.2 Useful facts

- e^{iθ} = cos θ + i sin θ,   cos θ = (e^{iθ} + e^{−iθ})/2,   sin θ = (e^{iθ} − e^{−iθ})/(2i)
- |x| ≤ a means −a ≤ x ≤ a. |x| > a means x < −a or x > a.
- If f(x) is **even**, F(u) = 2 ∫_{0}^{∞} f(x) cos ux dx. If f(x) is **odd**, F(u) = 2i ∫_{0}^{∞} f(x) sin ux dx.
- ∫_{−∞}^{∞} e^{−t²} dt = √π and ∫_{0}^{∞} e^{−t²} dt = √π/2

## 2.1.3 Properties of the Fourier transform

Let F[f(x)] = F(u) and F[g(x)] = G(u).

| Property | Statement |
|---|---|
| **Linearity** | F[a f(x) + b g(x)] = a F(u) + b G(u) |
| **Change of scale** | F[f(ax)] = (1/a) F(u/a), a > 0 |
| **Shifting in x** | F[f(x − a)] = e^{iua} F(u) |
| **Shifting in u** | F[e^{iax} f(x)] = F(u + a) |
| **Modulation** | F[f(x) cos ax] = ½[F(u + a) + F(u − a)] |

**Proof of the change of scale property.** F[f(ax)] = ∫_{−∞}^{∞} f(ax) e^{iux} dx. Put ax = t, so dx = dt/a. The integral becomes (1/a) ∫_{−∞}^{∞} f(t) e^{i(u/a)t} dt = (1/a) F(u/a).

**Proof of the shifting property.** F[f(x − a)] = ∫_{−∞}^{∞} f(x − a) e^{iux} dx. Put x − a = t: ∫_{−∞}^{∞} f(t) e^{iu(t + a)} dt = e^{iua} F(u).

**Proof of the modulation property.** Write cos ax = (e^{iax} + e^{−iax})/2. Then

F[f(x) cos ax] = ½ ∫_{−∞}^{∞} f(x) e^{i(u + a)x} dx + ½ ∫_{−∞}^{∞} f(x) e^{i(u − a)x} dx = **½[F(u + a) + F(u − a)]**

This property is the basis of **amplitude modulation (AM)**: multiplying a signal by a carrier cos ax moves its spectrum to the frequencies around a and −a.

# 2.2 Problems on the Complex Fourier Transform

### Example 1: Fourier Transform of a Rectangular Pulse

**Question.** Find the Fourier transform of f(x) = 1 for |x| < a and f(x) = 0 for |x| > a. Hence evaluate the integral of (sin x)/x from 0 to ∞.

**Solution.**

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

The function (sin au)/u is the spectrum of a rectangular pulse. **A narrow pulse (small a) has a wide spectrum, and a wide pulse has a narrow spectrum.** This is why a fast digital link needs a large bandwidth.

### Example 2: Fourier Transform of 1 − x²

**Question.** Find the Fourier transform of f(x) = 1 − x^{2} for |x| ≤ 1 and f(x) = 0 for |x| > 1. Hence evaluate the integral from 0 to ∞ of [(x cos x − sin x)/x^{3}] cos(x/2) dx.

**Solution.**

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

### Example 3: Two-sided exponential function

**Question.** Find the Fourier transform of f(x) = e^{−a|x|}, a > 0. Hence evaluate ∫_{0}^{∞} (cos mx)/(a^{2} + x^{2}) dx.

**Solution.** f(−x) = f(x), so f is even, and |x| = x for x > 0.

F(u) = 2 ∫_{0}^{∞} e^{−ax} cos ux dx = 2[e^{−ax}(−a cos ux + u sin ux)/(a^{2} + u^{2})]_{0}^{∞}

**F(u) = 2a/(a^{2} + u^{2})**

:::fig A two-sided exponential function and its Fourier transform
type: draw
size: 460 105
arrow 12 32.6 214 32.6 navy
arrow 112 24.6 112 98.6 navy
text 212 21 "x" right size=7.2
text 117 93 "f(x)" left size=7.2
pline 16.0 33.6 17.2 33.6 18.4 33.7 19.6 33.7 20.8 33.8 22.0 33.8 23.2 33.9 24.3 33.9 25.5 34 26.7 34.1 27.9 34.2 29.1 34.2 30.3 34.3 31.5 34.4 32.7 34.5 33.9 34.6 35.1 34.7 36.3 34.8 37.5 34.9 38.7 35 39.9 35.2 41.0 35.3 42.2 35.4 43.4 35.6 44.6 35.7 45.8 35.9 47.0 36.1 48.2 36.2 49.4 36.4 50.6 36.6 51.8 36.8 53.0 37 54.2 37.3 55.4 37.5 56.5 37.8 57.7 38 58.9 38.3 60.1 38.6 61.3 38.9 62.5 39.2 63.7 39.6 64.9 39.9 66.1 40.3 67.3 40.7 68.5 41.1 69.7 41.5 70.9 42 72.0 42.4 73.2 42.9 74.4 43.5 75.6 44 76.8 44.6 78.0 45.2 79.2 45.9 80.4 46.5 81.6 47.2 82.8 48 84.0 48.8 85.2 49.6 86.4 50.5 87.6 51.4 88.7 52.3 89.9 53.3 91.1 54.4 92.3 55.5 93.5 56.7 94.7 57.9 95.9 59.2 97.1 60.5 98.3 62 99.5 63.5 100.7 65 101.9 66.7 103.1 68.4 104.2 70.2 105.4 72.2 106.6 74.2 107.8 76.3 109.0 78.5 110.2 80.9 111.4 83.3 112.6 83.3 113.8 80.9 115.0 78.5 116.2 76.3 117.4 74.2 118.6 72.2 119.8 70.2 120.9 68.4 122.1 66.7 123.3 65 124.5 63.5 125.7 62 126.9 60.5 128.1 59.2 129.3 57.9 130.5 56.7 131.7 55.5 132.9 54.4 134.1 53.3 135.3 52.3 136.4 51.4 137.6 50.5 138.8 49.6 140.0 48.8 141.2 48 142.4 47.2 143.6 46.5 144.8 45.9 146.0 45.2 147.2 44.6 148.4 44 149.6 43.5 150.8 42.9 152.0 42.4 153.1 42 154.3 41.5 155.5 41.1 156.7 40.7 157.9 40.3 159.1 39.9 160.3 39.6 161.5 39.2 162.7 38.9 163.9 38.6 165.1 38.3 166.3 38 167.5 37.8 168.6 37.5 169.8 37.3 171.0 37 172.2 36.8 173.4 36.6 174.6 36.4 175.8 36.2 177.0 36.1 178.2 35.9 179.4 35.7 180.6 35.6 181.8 35.4 183.0 35.3 184.1 35.2 185.3 35 186.5 34.9 187.7 34.8 188.9 34.7 190.1 34.6 191.3 34.5 192.5 34.4 193.7 34.3 194.9 34.2 196.1 34.2 197.3 34.1 198.5 34 199.7 33.9 200.8 33.9 202.0 33.8 203.2 33.8 204.4 33.7 205.6 33.7 206.8 33.6 208.0 33.6 red
text 112 7 "function of x: decays on both sides" center bold size=7
text 104 82 "1" right size=6.8
arrow 246 32.6 448 32.6 navy
arrow 346 24.6 346 98.6 navy
text 446 21 "u" right size=7.2
text 351 93 "F(u)" left size=7.2
pline 250.0 34 251.6 34.1 253.2 34.1 254.8 34.2 256.4 34.2 258.0 34.3 259.6 34.3 261.2 34.4 262.8 34.5 264.4 34.5 266.0 34.6 267.6 34.7 269.2 34.8 270.8 34.9 272.4 34.9 274.0 35 275.6 35.2 277.2 35.3 278.8 35.4 280.4 35.5 282.0 35.7 283.6 35.8 285.2 36 286.8 36.1 288.4 36.3 290.0 36.5 291.6 36.7 293.2 37 294.8 37.2 296.4 37.5 298.0 37.8 299.6 38.1 301.2 38.5 302.8 38.9 304.4 39.3 306.0 39.8 307.6 40.3 309.2 40.9 310.8 41.5 312.4 42.2 314.0 43 315.6 43.9 317.2 44.9 318.8 46 320.4 47.2 322.0 48.6 323.6 50.2 325.2 51.9 326.8 53.9 328.4 56.1 330.0 58.6 331.6 61.3 333.2 64.3 334.8 67.5 336.4 70.8 338.0 74.2 339.6 77.4 341.2 80.3 342.8 82.6 344.4 84.1 346.0 84.6 347.6 84.1 349.2 82.6 350.8 80.3 352.4 77.4 354.0 74.2 355.6 70.8 357.2 67.5 358.8 64.3 360.4 61.3 362.0 58.6 363.6 56.1 365.2 53.9 366.8 51.9 368.4 50.2 370.0 48.6 371.6 47.2 373.2 46 374.8 44.9 376.4 43.9 378.0 43 379.6 42.2 381.2 41.5 382.8 40.9 384.4 40.3 386.0 39.8 387.6 39.3 389.2 38.9 390.8 38.5 392.4 38.1 394.0 37.8 395.6 37.5 397.2 37.2 398.8 37 400.4 36.7 402.0 36.5 403.6 36.3 405.2 36.1 406.8 36 408.4 35.8 410.0 35.7 411.6 35.5 413.2 35.4 414.8 35.3 416.4 35.2 418.0 35 419.6 34.9 421.2 34.9 422.8 34.8 424.4 34.7 426.0 34.6 427.6 34.5 429.2 34.5 430.8 34.4 432.4 34.3 434.0 34.3 435.6 34.2 437.2 34.2 438.8 34.1 440.4 34.1 442.0 34 red
text 346 7 "its transform: a function of the frequency u" center bold size=7
text 338 82 "2" right size=6.8
:::

By the inversion formula, and because F(u) is even,

e^{−a|x|} = (1/2π) ∫_{−∞}^{∞} [2a/(a^{2} + u^{2})] e^{−iux} du = (2a/π) ∫_{0}^{∞} (cos ux)/(a^{2} + u^{2}) du

Put x = m, m > 0, and write x for u: **∫_{0}^{∞} (cos mx)/(a^{2} + x^{2}) dx = (π/2a) e^{−am}**

### Example 4: Triangular pulse

**Question.** Find the Fourier transform of f(x) = 1 − |x| for |x| ≤ 1 and f(x) = 0 for |x| > 1. Hence show that ∫_{0}^{∞} (sin^{2} t)/t^{2} dt = π/2.

**Solution.** f is even, so

F(u) = 2 ∫_{0}^{1} (1 − x) cos ux dx = 2[(1 − x)(sin ux)/u − (cos ux)/u^{2}]_{0}^{1}

= 2[−(cos u)/u^{2} + 1/u^{2}] = **2(1 − cos u)/u^{2}**

Since 1 − cos u = 2 sin^{2}(u/2), we can write F(u) = 4 sin^{2}(u/2)/u^{2}.

:::fig The triangular pulse and its Fourier transform
type: draw
size: 460 91
arrow 12 18.6 192 18.6 navy
arrow 100 10.6 100 84.6 navy
text 190 7 "x" right size=7.2
text 105 79 "f(x)" left size=7.2
pline 40.0 18.6 100.0 72.6 160.0 18.6 red
line 40 16.6 40 20.6 thin
text 40 7 "−1" center size=6.6
line 160 16.6 160 20.6 thin
text 160 7 "1" center size=6.6
text 93 72 "1" right size=6.8
arrow 230 18.6 452 18.6 navy
arrow 340 10.6 340 84.6 navy
text 450 7 "u" right size=7.2
text 345 79 "F(u)" left size=7.2
pline 238.2 18.8 239.2 18.7 240.2 18.7 241.2 18.7 242.2 18.6 243.3 18.6 244.3 18.6 245.3 18.6 246.3 18.6 247.3 18.6 248.3 18.7 249.4 18.8 250.4 18.8 251.4 18.9 252.4 19 253.4 19.1 254.5 19.2 255.5 19.4 256.5 19.5 257.5 19.6 258.5 19.8 259.5 19.9 260.6 20.1 261.6 20.3 262.6 20.4 263.6 20.5 264.6 20.7 265.7 20.8 266.7 20.9 267.7 21 268.7 21.1 269.7 21.1 270.7 21.1 271.8 21.1 272.8 21.1 273.8 21.1 274.8 21 275.8 21 276.9 20.9 277.9 20.7 278.9 20.6 279.9 20.4 280.9 20.2 282.0 20.1 283.0 19.9 284.0 19.7 285.0 19.5 286.0 19.3 287.0 19.1 288.1 18.9 289.1 18.8 290.1 18.7 291.1 18.6 292.1 18.6 293.2 18.6 294.2 18.7 295.2 18.8 296.2 19 297.2 19.3 298.2 19.7 299.3 20.1 300.3 20.6 301.3 21.2 302.3 21.9 303.3 22.7 304.4 23.6 305.4 24.6 306.4 25.7 307.4 26.9 308.4 28.2 309.4 29.5 310.5 31 311.5 32.6 312.5 34.2 313.5 35.9 314.5 37.6 315.6 39.5 316.6 41.3 317.6 43.2 318.6 45.2 319.6 47.1 320.7 49.1 321.7 51 322.7 52.9 323.7 54.8 324.7 56.7 325.7 58.5 326.8 60.3 327.8 61.9 328.8 63.5 329.8 65 330.8 66.4 331.9 67.6 332.9 68.8 333.9 69.8 334.9 70.6 335.9 71.3 336.9 71.9 338.0 72.3 339.0 72.5 340.0 72.6 341.0 72.5 342.0 72.3 343.1 71.9 344.1 71.3 345.1 70.6 346.1 69.8 347.1 68.8 348.1 67.6 349.2 66.4 350.2 65 351.2 63.5 352.2 61.9 353.2 60.3 354.3 58.5 355.3 56.7 356.3 54.8 357.3 52.9 358.3 51 359.3 49.1 360.4 47.1 361.4 45.2 362.4 43.2 363.4 41.3 364.4 39.5 365.5 37.6 366.5 35.9 367.5 34.2 368.5 32.6 369.5 31 370.6 29.5 371.6 28.2 372.6 26.9 373.6 25.7 374.6 24.6 375.6 23.6 376.7 22.7 377.7 21.9 378.7 21.2 379.7 20.6 380.7 20.1 381.8 19.7 382.8 19.3 383.8 19 384.8 18.8 385.8 18.7 386.8 18.6 387.9 18.6 388.9 18.6 389.9 18.7 390.9 18.8 391.9 18.9 393.0 19.1 394.0 19.3 395.0 19.5 396.0 19.7 397.0 19.9 398.0 20.1 399.1 20.2 400.1 20.4 401.1 20.6 402.1 20.7 403.1 20.9 404.2 21 405.2 21 406.2 21.1 407.2 21.1 408.2 21.1 409.3 21.1 410.3 21.1 411.3 21.1 412.3 21 413.3 20.9 414.3 20.8 415.4 20.7 416.4 20.5 417.4 20.4 418.4 20.3 419.4 20.1 420.5 19.9 421.5 19.8 422.5 19.6 423.5 19.5 424.5 19.4 425.5 19.2 426.6 19.1 427.6 19 428.6 18.9 429.6 18.8 430.6 18.8 431.7 18.7 432.7 18.6 433.7 18.6 434.7 18.6 435.7 18.6 436.7 18.6 437.8 18.6 438.8 18.7 439.8 18.7 440.8 18.7 441.8 18.8 red
line 387.8 16.6 387.8 20.6 thin
text 387.8 7 "2π" center size=6.6
line 292.2 16.6 292.2 20.6 thin
text 292.2 7 "−2π" center size=6.6
line 435.5 16.6 435.5 20.6 thin
text 435.5 7 "4π" center size=6.6
line 244.5 16.6 244.5 20.6 thin
text 244.5 7 "−4π" center size=6.6
:::

**Deduction.** By the inversion formula at x = 0, f(0) = (1/2π) ∫_{−∞}^{∞} F(u) du = 1. F(u) is even, so

(1/π) ∫_{0}^{∞} [4 sin^{2}(u/2)/u^{2}] du = 1

Put u = 2t, du = 2 dt: (1/π) ∫_{0}^{∞} [4 sin^{2} t/(4t^{2})] 2 dt = 1, so

**∫_{0}^{∞} (sin^{2} t)/t^{2} dt = π/2**

### Example 5: Self-Reciprocal Function

**Question.** Find the Fourier transform of f(x) = e^{−a²x²}, a > 0. Hence show that e^{−x²/2} is self-reciprocal under the Fourier transform.

**Solution.**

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

## 2.2.1 Inverse Fourier transform

:::note Example 6 (inverse of an exponential)
Find the inverse Fourier transform of F(u) = e^{−|u|}.
f(x) = (1/2π) ∫_{−∞}^{∞} e^{−|u|} e^{−iux} du. The function e^{−|u|} is even, so only the cosine part remains:
f(x) = (1/π) ∫_{0}^{∞} e^{−u} cos ux du = (1/π)[e^{−u}(−cos ux + x sin ux)/(1 + x^{2})]_{0}^{∞}
**f(x) = 1/[π(1 + x^{2})]**
:::

:::note Example 7 (using the properties)
If F[e^{−|x|}] = 2/(1 + u^{2}), find the transforms of (a) e^{−3|x|} (b) e^{−|x − 2|} (c) e^{−|x|} cos 5x.
(a) Change of scale with a = 3: (1/3) × 2/(1 + u^{2}/9) = **6/(9 + u^{2})**. It agrees with 2a/(a^{2} + u^{2}).
(b) Shifting with a = 2: **2e^{2iu}/(1 + u^{2})**.
(c) Modulation with a = 5: **1/[1 + (u + 5)^{2}] + 1/[1 + (u − 5)^{2}]**.
:::

# 2.3 Fourier Cosine and Sine Transforms

When f(x) is defined only for x > 0, we use the cosine or the sine transform. They come from the even and the odd extension of f(x).

| | Transform | Inverse transform |
|---|---|---|
| **Cosine** | F_{c}(u) = ∫_{0}^{∞} f(x) cos ux dx | f(x) = (2/π) ∫_{0}^{∞} F_{c}(u) cos ux du |
| **Sine** | F_{s}(u) = ∫_{0}^{∞} f(x) sin ux dx | f(x) = (2/π) ∫_{0}^{∞} F_{s}(u) sin ux du |

**Properties:** both transforms are linear, and F_{c}[f(ax)] = (1/a)F_{c}(u/a), F_{s}[f(ax)] = (1/a)F_{s}(u/a). The **modulation rules** are

- F_{s}[f(x) cos ax] = ½[F_{s}(u + a) + F_{s}(u − a)]
- F_{s}[f(x) sin ax] = ½[F_{c}(u − a) − F_{c}(u + a)]
- F_{c}[f(x) cos ax] = ½[F_{c}(u + a) + F_{c}(u − a)]
- F_{c}[f(x) sin ax] = ½[F_{s}(u + a) − F_{s}(u − a)]

### Example 8: Function defined in parts

**Question.** Find the Fourier cosine and sine transforms of f(x) = x for 0 < x < 1, f(x) = 2 − x for 1 < x < 2, and f(x) = 0 for x > 2.

**Solution.**

F_{c}(u) = ∫_{0}^{1} x cos ux dx + ∫_{1}^{2} (2 − x) cos ux dx

= [x(sin ux)/u + (cos ux)/u^{2}]_{0}^{1} + [(2 − x)(sin ux)/u − (cos ux)/u^{2}]_{1}^{2}

= (sin u)/u + (cos u)/u^{2} − 1/u^{2} − (cos 2u)/u^{2} − (sin u)/u + (cos u)/u^{2}

**F_{c}(u) = (2 cos u − cos 2u − 1)/u^{2}**

F_{s}(u) = ∫_{0}^{1} x sin ux dx + ∫_{1}^{2} (2 − x) sin ux dx

= [−x(cos ux)/u + (sin ux)/u^{2}]_{0}^{1} + [−(2 − x)(cos ux)/u − (sin ux)/u^{2}]_{1}^{2}

= −(cos u)/u + (sin u)/u^{2} − (sin 2u)/u^{2} + (cos u)/u + (sin u)/u^{2}

**F_{s}(u) = (2 sin u − sin 2u)/u^{2}**

### Example 9: Fourier Sine and Cosine Transforms of an Exponential

**Question.** Find the Fourier cosine and sine transforms of f(x) = e^{−ax}, a > 0, x > 0. Hence evaluate the integrals from 0 to ∞ of (cos mx)/(a^{2} + x^{2}) dx and (x sin mx)/(a^{2} + x^{2}) dx.

**Solution.**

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

:::fig Fourier cosine and sine transforms of the function with a = 1
type: draw
size: 460 86.6
arrow 56 18.6 220 18.6 navy
arrow 70 10.6 70 80.6 navy
text 218 7 "u" right size=7.2
pline 70.0 64.6 71.1 64.5 72.2 64.1 73.3 63.6 74.4 62.8 75.5 61.9 76.6 60.8 77.7 59.6 78.8 58.3 79.9 56.9 81.0 55.4 82.1 53.9 83.2 52.4 84.3 50.9 85.4 49.5 86.5 48 87.6 46.6 88.7 45.3 89.8 44 90.9 42.8 92.0 41.6 93.1 40.5 94.2 39.4 95.3 38.4 96.4 37.5 97.5 36.6 98.6 35.7 99.7 34.9 100.8 34.1 101.9 33.4 103.0 32.8 104.1 32.1 105.2 31.5 106.3 31 107.4 30.4 108.5 29.9 109.6 29.4 110.7 29 111.8 28.6 112.9 28.2 114.0 27.8 115.1 27.4 116.2 27.1 117.3 26.8 118.4 26.5 119.5 26.2 120.6 25.9 121.7 25.7 122.8 25.4 123.9 25.2 125.0 24.9 126.1 24.7 127.2 24.5 128.3 24.3 129.4 24.1 130.5 24 131.6 23.8 132.7 23.6 133.8 23.5 134.9 23.3 136.0 23.2 137.1 23.1 138.2 22.9 139.3 22.8 140.4 22.7 141.5 22.6 142.6 22.5 143.7 22.4 144.8 22.3 145.9 22.2 147.0 22.1 148.1 22 149.2 21.9 150.3 21.8 151.4 21.7 152.5 21.7 153.6 21.6 154.7 21.5 155.8 21.4 156.9 21.4 158.0 21.3 159.1 21.2 160.2 21.2 161.3 21.1 162.4 21.1 163.5 21 164.6 21 165.7 20.9 166.8 20.9 167.9 20.8 169.0 20.8 170.1 20.7 171.2 20.7 172.3 20.6 173.4 20.6 174.5 20.6 175.6 20.5 176.7 20.5 177.8 20.4 178.9 20.4 180.0 20.4 181.1 20.3 182.2 20.3 183.3 20.3 184.4 20.2 185.5 20.2 186.6 20.2 187.7 20.2 188.8 20.1 189.9 20.1 191.0 20.1 192.1 20 193.2 20 194.3 20 195.4 20 196.5 20 197.6 19.9 198.7 19.9 199.8 19.9 200.9 19.9 202.0 19.8 red
text 150 60 "cosine transform" center bold size=7
text 62 62 "1" right size=6.8
arrow 276 18.6 440 18.6 navy
arrow 290 10.6 290 80.6 navy
text 438 7 "u" right size=7.2
pline 290.0 18.6 291.1 20.9 292.2 23.2 293.3 25.3 294.4 27.4 295.5 29.4 296.6 31.3 297.7 32.9 298.8 34.5 299.9 35.8 301.0 37 302.1 38 303.2 38.9 304.3 39.6 305.4 40.2 306.5 40.7 307.6 41 308.7 41.3 309.8 41.5 310.9 41.6 312.0 41.6 313.1 41.6 314.2 41.5 315.3 41.4 316.4 41.2 317.5 41 318.6 40.8 319.7 40.6 320.8 40.4 321.9 40.1 323.0 39.8 324.1 39.6 325.2 39.3 326.3 39 327.4 38.7 328.5 38.4 329.6 38.1 330.7 37.8 331.8 37.6 332.9 37.3 334.0 37 335.1 36.7 336.2 36.5 337.3 36.2 338.4 35.9 339.5 35.7 340.6 35.4 341.7 35.2 342.8 34.9 343.9 34.7 345.0 34.5 346.1 34.2 347.2 34 348.3 33.8 349.4 33.6 350.5 33.4 351.6 33.2 352.7 33 353.8 32.8 354.9 32.6 356.0 32.4 357.1 32.2 358.2 32 359.3 31.9 360.4 31.7 361.5 31.5 362.6 31.4 363.7 31.2 364.8 31.1 365.9 30.9 367.0 30.8 368.1 30.6 369.2 30.5 370.3 30.3 371.4 30.2 372.5 30.1 373.6 29.9 374.7 29.8 375.8 29.7 376.9 29.5 378.0 29.4 379.1 29.3 380.2 29.2 381.3 29.1 382.4 29 383.5 28.9 384.6 28.7 385.7 28.6 386.8 28.5 387.9 28.4 389.0 28.3 390.1 28.2 391.2 28.1 392.3 28.1 393.4 28 394.5 27.9 395.6 27.8 396.7 27.7 397.8 27.6 398.9 27.5 400.0 27.4 401.1 27.4 402.2 27.3 403.3 27.2 404.4 27.1 405.5 27.1 406.6 27 407.7 26.9 408.8 26.8 409.9 26.8 411.0 26.7 412.1 26.6 413.2 26.6 414.3 26.5 415.4 26.4 416.5 26.4 417.6 26.3 418.7 26.2 419.8 26.2 420.9 26.1 422.0 26.1 red
text 370 60 "sine transform" center bold size=7
line 312 16.6 312 20.6 thin
text 312 7 "1" center size=6.6
line 312 18.6 312 41.6 hidden
line 290 41.6 312 41.6 hidden
text 284 39 "½" right size=7
:::

### Example 10: Sine Transform with a Parameter

**Question.** (a) Find the Fourier sine transform of e^{−|x|} and hence show that the integral from 0 to ∞ of (x sin mx)/(1 + x^{2}) dx is (π/2) e^{−m}, m > 0. (b) Find the Fourier sine transform of e^{−ax}/x, a > 0.

**Solution.**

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

:::note Example 11 (cosine transform of a Gaussian function)
Find the Fourier cosine transform of f(x) = e^{−x²}.
Let I(u) = ∫_{0}^{∞} e^{−x²} cos ux dx. Differentiate with respect to u: dI/du = −∫_{0}^{∞} x e^{−x²} sin ux dx.
Integrate by parts, with ∫ x e^{−x²} dx = −½e^{−x²}: dI/du = [½e^{−x²} sin ux]_{0}^{∞} − (u/2) ∫_{0}^{∞} e^{−x²} cos ux dx = −(u/2) I.
So dI/I = −(u/2) du, and log I = −u^{2}/4 + log c, that is I = c e^{−u²/4}.
At u = 0, I = ∫_{0}^{∞} e^{−x²} dx = √π/2, so c = √π/2.
**F_{c}(u) = (√π/2) e^{−u²/4}**
:::

:::note Example 12 (x times an exponential)
Find the Fourier sine and cosine transforms of f(x) = x e^{−ax}, a > 0.
We know ∫_{0}^{∞} e^{−ax} cos ux dx = a/(a^{2} + u^{2}) and ∫_{0}^{∞} e^{−ax} sin ux dx = u/(a^{2} + u^{2}).
Differentiate the first with respect to u: −∫_{0}^{∞} x e^{−ax} sin ux dx = −2au/(a^{2} + u^{2})^{2}. So **F_{s}(u) = 2au/(a^{2} + u^{2})^{2}**.
Differentiate the second with respect to u: ∫_{0}^{∞} x e^{−ax} cos ux dx = [(a^{2} + u^{2}) − 2u^{2}]/(a^{2} + u^{2})^{2}. So **F_{c}(u) = (a^{2} − u^{2})/(a^{2} + u^{2})^{2}**.
:::

## 2.3.1 Inverse cosine and sine transforms

:::note Example 13 (inverse sine transform)
Find the function whose Fourier sine transform is (a) e^{−au} (b) e^{−au}/u, a > 0.
(a) f(x) = (2/π) ∫_{0}^{∞} e^{−au} sin ux du = **(2/π) x/(a^{2} + x^{2})**.
(b) f(x) = (2/π) ∫_{0}^{∞} (e^{−au}/u) sin ux du. Differentiate with respect to x: df/dx = (2/π) ∫_{0}^{∞} e^{−au} cos ux du = (2/π) a/(a^{2} + x^{2}).
Integrate: f(x) = (2/π) tan^{−1}(x/a) + c. Since f(0) = 0, c = 0 and **f(x) = (2/π) tan^{−1}(x/a)**.
:::

## 2.3.2 Integral equations

An equation in which the unknown function is inside an integral is an **integral equation**. If the integral is a cosine or a sine transform, the inverse transform gives the unknown function.

### Example 14: Integral Equation

**Question.** Solve the integral equation: the integral from 0 to ∞ of f(θ) cos αθ dθ equals 1 − α for 0 ≤ α ≤ 1, and 0 for α > 1. Hence evaluate the integral of (sin^{2} t)/t^{2} from 0 to ∞.

**Solution.**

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

:::note Example 15 (sine integral equation)
Solve ∫_{0}^{∞} f(x) sin ux dx = 1 for 0 ≤ u < 1, 2 for 1 ≤ u < 2, and 0 for u ≥ 2.
The left side is F_{s}(u). By the inverse sine transform f(x) = (2/π) ∫_{0}^{∞} F_{s}(u) sin ux du:
f(x) = (2/π)[∫_{0}^{1} sin ux du + 2 ∫_{1}^{2} sin ux du]
= (2/π)[(1 − cos x)/x + 2(cos x − cos 2x)/x]
**f(x) = (2/πx)(1 + cos x − 2 cos 2x)**
:::

## 2.3.3 Table of transforms

| f(x) | Transform |
|---|---|
| 1 for \|x\| < a, else 0 | F(u) = 2(sin au)/u |
| 1 − x^{2} for \|x\| ≤ 1, else 0 | F(u) = 4(sin u − u cos u)/u^{3} |
| 1 − \|x\| for \|x\| ≤ 1, else 0 | F(u) = 2(1 − cos u)/u^{2} |
| e^{−a\|x\|} | F(u) = 2a/(a^{2} + u^{2}) |
| e^{−a²x²} | F(u) = (√π/a) e^{−u²/4a²} |
| e^{−ax}, x > 0 | F_{c}(u) = a/(a^{2} + u^{2}),  F_{s}(u) = u/(a^{2} + u^{2}) |
| 1 for 0 < x < a, else 0 | F_{c}(u) = (sin au)/u,  F_{s}(u) = (1 − cos au)/u |
| e^{−ax}/x, x > 0 | F_{s}(u) = tan^{−1}(u/a) |

# 2.4 Discrete Fourier Transform (DFT)

A computer cannot store a function f(x) for every x, and it cannot integrate from −∞ to ∞. It works with a finite list of **N samples** x(0), x(1), ..., x(N − 1), taken at equal intervals. The integral becomes a finite sum. This is the **discrete Fourier transform**.

:::fig N = 8 samples in time give N = 8 values in frequency
type: draw
size: 460 93
arrow 22 20.6 226 20.6 navy
arrow 30 14.6 30 86.6 navy
text 224 9 "n" right size=7.2
text 35 81 "x(n)" left size=7.2
pline 30.0 53.3 31.5 54.8 32.9 56.3 34.4 57.7 35.9 59 37.3 60.3 38.8 61.5 40.3 62.5 41.7 63.5 43.2 64.4 44.7 65.2 46.1 65.9 47.6 66.5 49.1 66.9 50.5 67.3 52.0 67.6 53.5 67.7 54.9 67.8 56.4 67.8 57.9 67.6 59.3 67.4 60.8 67.2 62.3 66.8 63.7 66.4 65.2 66 66.7 65.4 68.1 64.9 69.6 64.3 71.1 63.7 72.5 63.1 74.0 62.4 75.5 61.8 76.9 61.2 78.4 60.6 79.9 60 81.3 59.4 82.8 58.8 84.3 58.3 85.7 57.8 87.2 57.3 88.7 56.9 90.1 56.5 91.6 56.2 93.1 55.9 94.5 55.6 96.0 55.4 97.5 55.2 98.9 55 100.4 54.9 101.9 54.8 103.3 54.7 104.8 54.6 106.3 54.5 107.7 54.4 109.2 54.3 110.7 54.2 112.1 54.1 113.6 53.9 115.1 53.7 116.5 53.5 118.0 53.3 119.5 53 120.9 52.6 122.4 52.2 123.9 51.8 125.3 51.2 126.8 50.7 128.3 50 129.7 49.3 131.2 48.5 132.7 47.7 134.1 46.8 135.6 45.9 137.1 44.9 138.5 43.9 140.0 42.8 141.5 41.7 142.9 40.6 144.4 39.5 145.9 38.3 147.3 37.2 148.8 36 150.3 34.9 151.7 33.8 153.2 32.7 154.7 31.7 156.1 30.7 157.6 29.8 159.1 28.9 160.5 28.2 162.0 27.5 163.5 26.9 164.9 26.4 166.4 26 167.9 25.8 169.3 25.6 170.8 25.6 172.3 25.6 173.7 25.9 175.2 26.2 176.7 26.6 178.1 27.2 179.6 27.9 181.1 28.7 182.5 29.7 184.0 30.7 185.5 31.8 186.9 33 188.4 34.4 189.9 35.7 191.3 37.2 192.8 38.7 194.3 40.3 195.7 41.9 197.2 43.5 198.7 45.2 200.1 46.8 201.6 48.5 203.1 50.1 204.5 51.7 206.0 53.3 hidden
line 30 20.6 30 53.3 navy
circle 30 53.3 1.7 thin fill=blue
text 30 7 "0" center size=6.4
line 52 20.6 52 67.6 navy
circle 52 67.6 1.7 thin fill=blue
text 52 7 "1" center size=6.4
line 74 20.6 74 62.4 navy
circle 74 62.4 1.7 thin fill=blue
text 74 7 "2" center size=6.4
line 96 20.6 96 55.4 navy
circle 96 55.4 1.7 thin fill=blue
text 96 7 "3" center size=6.4
line 118 20.6 118 53.3 navy
circle 118 53.3 1.7 thin fill=blue
text 118 7 "4" center size=6.4
line 140 20.6 140 42.8 navy
circle 140 42.8 1.7 thin fill=blue
text 140 7 "5" center size=6.4
line 162 20.6 162 27.5 navy
circle 162 27.5 1.7 thin fill=blue
text 162 7 "6" center size=6.4
line 184 20.6 184 30.7 navy
circle 184 30.7 1.7 thin fill=blue
text 184 7 "7" center size=6.4
arrow 260 20.6 452 20.6 navy
arrow 268 14.6 268 86.6 navy
text 450 9 "k" right size=7.2
text 273 81 "|X(k)|" left size=7.2
line 268 20.6 268 65.2 red
circle 268 65.2 1.7 thin fill=pink
text 268 7 "0" center size=6.4
line 289 20.6 289 34.3 red
circle 289 34.3 1.7 thin fill=pink
text 289 7 "1" center size=6.4
line 310 20.6 310 26.4 red
circle 310 26.4 1.7 thin fill=pink
text 310 7 "2" center size=6.4
line 331 20.6 331 20.6 red
circle 331 20.6 1.7 thin fill=pink
text 331 7 "3" center size=6.4
line 352 20.6 352 20.6 red
circle 352 20.6 1.7 thin fill=pink
text 352 7 "4" center size=6.4
line 373 20.6 373 20.6 red
circle 373 20.6 1.7 thin fill=pink
text 373 7 "5" center size=6.4
line 394 20.6 394 26.4 red
circle 394 26.4 1.7 thin fill=pink
text 394 7 "6" center size=6.4
line 415 20.6 415 34.3 red
circle 415 34.3 1.7 thin fill=pink
text 415 7 "7" center size=6.4
arrow 230 46.6 254 46.6 navy
text 242 50 "DFT" center bold size=7
:::

## 2.4.1 Definition

**DFT: X(k) = Σ x(n) e^{−2πikn/N},   n = 0 to N − 1,   for k = 0, 1, 2, ..., N − 1**

**Inverse DFT: x(n) = (1/N) Σ X(k) e^{2πikn/N},   k = 0 to N − 1,   for n = 0, 1, 2, ..., N − 1**

Write **W_{N} = e^{−2πi/N} = cos(2π/N) − i sin(2π/N)**. This is the **twiddle factor**. Then

**X(k) = Σ x(n) W_{N}^{kn}   and   x(n) = (1/N) Σ X(k) W_{N}^{−kn}**

**Meaning of k:** if the samples are taken at the rate f_{s} samples per second, X(k) belongs to the frequency **k f_{s}/N**. X(0) is the sum of all samples, so X(0)/N is the mean value.

## 2.4.2 Properties of the twiddle factor

:::fig Powers of W lie on the unit circle, equally spaced and clockwise
type: draw
size: 460 115
circle 120 57.6 40 thin
line 66 57.6 174 57.6 thin
line 120 9.6 120 105.6 thin
circle 160 57.6 2.4 thin fill=pink
text 170 60 "1" left size=6.6
circle 120 17.6 2.4 thin fill=pink
text 125 7 "−i" left size=6.6
circle 80 57.6 2.4 thin fill=pink
text 70 60 "−1" right size=6.6
circle 120 97.6 2.4 thin fill=pink
text 125 103 "i" left size=6.6
text 28 95 "N = 4" center bold size=7.4
circle 340 57.6 40 thin
line 286 57.6 394 57.6 thin
line 340 9.6 340 105.6 thin
circle 380 57.6 2.4 thin fill=pink
text 390 60 "k = 0" left size=6.6
circle 368.3 29.3 2.4 thin fill=pink
text 372.5 21.1 "k = 1" left size=6.6
circle 340 17.6 2.4 thin fill=pink
text 345 7 "k = 2" left size=6.6
circle 311.7 29.3 2.4 thin fill=pink
text 307.5 21.1 "k = 3" right size=6.6
circle 300 57.6 2.4 thin fill=pink
text 290 60 "k = 4" right size=6.6
circle 311.7 85.9 2.4 thin fill=pink
text 307.5 88.9 "k = 5" right size=6.6
circle 340 97.6 2.4 thin fill=pink
text 345 103 "k = 6" left size=6.6
circle 368.3 85.9 2.4 thin fill=pink
text 372.5 88.9 "k = 7" left size=6.6
text 248 95 "N = 8" center bold size=7.4
:::

- W_{N}^{0} = W_{N}^{N} = 1, and W_{N}^{k + N} = W_{N}^{k} (it is **periodic**)
- W_{N}^{N/2} = −1, so W_{N}^{k + N/2} = −W_{N}^{k} (**symmetry**)
- W_{N}^{2} = W_{N/2}

For N = 4 the powers are 1, −i, −1, i. For N = 8 they are 1, (1 − i)/√2, −i, −(1 + i)/√2, −1, −(1 − i)/√2, i, (1 + i)/√2.

## 2.4.3 Matrix form

The N equations of the DFT can be written **X = W x**, where the element in row k and column n of the matrix is W_{N}^{kn}. For N = 4:

| Row | n = 0 | n = 1 | n = 2 | n = 3 |
|---|---|---|---|---|
| **k = 0** | 1 | 1 | 1 | 1 |
| **k = 1** | 1 | −i | −1 | i |
| **k = 2** | 1 | −1 | 1 | −1 |
| **k = 3** | 1 | i | −1 | −i |

For the inverse DFT, change i to −i in the matrix and divide the result by N.

## 2.4.4 Properties of the DFT

| Property | Statement |
|---|---|
| **Linearity** | DFT of a x(n) + b y(n) = a X(k) + b Y(k) |
| **Periodicity** | X(k + N) = X(k) |
| **Conjugate symmetry** | If x(n) is real, X(N − k) is the complex conjugate of X(k) |
| **Parseval's relation** | Σ \|x(n)\|^{2} = (1/N) Σ \|X(k)\|^{2} |

The conjugate symmetry saves half of the work for a real signal.

:::note Example 16 (four-point DFT)
Find the DFT of x(n) = {2, 1, 0, 3}.
N = 4 and the powers of W are 1, −i, −1, i.
X(0) = 2 + 1 + 0 + 3 = 6.
X(1) = 2 + 1(−i) + 0(−1) + 3(i) = 2 + 2i.
X(2) = 2 + 1(−1) + 0(1) + 3(−1) = −2.
X(3) = 2 + 1(i) + 0(−1) + 3(−i) = 2 − 2i. It is the conjugate of X(1), as it must be.
**X(k) = {6, 2 + 2i, −2, 2 − 2i}**
:::

:::note Example 17 (inverse DFT)
Find the inverse DFT of X(k) = {6, 2 + 2i, −2, 2 − 2i}.
x(n) = (1/4) Σ X(k) W^{−kn}, and the powers of W^{−1} are 1, i, −1, −i.
x(0) = ¼[6 + (2 + 2i) − 2 + (2 − 2i)] = ¼(8) = 2.
x(1) = ¼[6 + i(2 + 2i) + 2 − i(2 − 2i)] = ¼[6 + 2i − 2 + 2 − 2i − 2] = ¼(4) = 1.
x(2) = ¼[6 − (2 + 2i) − 2 − (2 − 2i)] = ¼(0) = 0.
x(3) = ¼[6 − i(2 + 2i) + 2 + i(2 − 2i)] = ¼[6 − 2i + 2 + 2 + 2i + 2] = ¼(12) = 3.
**x(n) = {2, 1, 0, 3}**, the signal of the last example.
:::

:::note Example 18 (three simple signals)
Find the 4-point DFT of (a) {1, 0, 0, 0} (b) {1, 1, 1, 1} (c) {1, −1, 1, −1}.
(a) Only the first column of the matrix is used: **{1, 1, 1, 1}**. An impulse contains all frequencies equally.
(b) **{4, 0, 0, 0}**. A constant signal contains only the frequency 0.
(c) **{0, 0, 4, 0}**. The fastest possible change gives only k = N/2 = 2.
:::

:::note Example 19 (frequency of a DFT value)
A signal is sampled at 8000 samples per second, and N = 256 samples are used. Which frequency belongs to X(k)? At which k does a tone of 1000 Hz appear?
Spacing = f_{s}/N = 8000/256 = **31.25 Hz**, so X(k) belongs to 31.25 k Hz.
For 1000 Hz, k = 1000/31.25 = **32**. For a real signal the conjugate value appears at k = 256 − 32 = 224.
:::

# 2.5 Fast Fourier Transform (FFT)

The direct DFT needs N products for each of the N values of k, that is **N^{2} complex multiplications**. The **fast Fourier transform** gives exactly the same result with only **(N/2) log_{2} N** multiplications. J. W. Cooley and J. W. Tukey made the method popular in 1965. It works best when **N is a power of 2**.

| N | DFT: N^{2} | FFT: (N/2) log_{2} N | How many times less |
|---|---|---|---|
| 4 | 16 | 4 | 4 |
| 8 | 64 | 12 | 5.3 |
| 16 | 256 | 32 | 8 |
| 64 | 4 096 | 192 | 21.3 |
| 1024 | 1 048 576 | 5 120 | 204.8 |

## 2.5.1 The idea: divide the samples into two halves

Split the N samples into the even-numbered and the odd-numbered ones:

X(k) = Σ x(2r) W_{N}^{2rk} + Σ x(2r + 1) W_{N}^{(2r + 1)k},   r = 0 to N/2 − 1

Since W_{N}^{2} = W_{N/2},

X(k) = Σ x(2r) W_{N/2}^{rk} + W_{N}^{k} Σ x(2r + 1) W_{N/2}^{rk}

The two sums are DFTs of N/2 points. Call them **G(k)** (even samples) and **H(k)** (odd samples). They have the period N/2, and W_{N}^{k + N/2} = −W_{N}^{k}. So

**X(k) = G(k) + W_{N}^{k} H(k)**

**X(k + N/2) = G(k) − W_{N}^{k} H(k),   k = 0, 1, ..., N/2 − 1**

One product gives two results. This step is the **butterfly**.

:::fig The butterfly: the basic step of the FFT
type: draw
size: 460 69
text 116 57 "a" right bold size=8.4
text 116 17 "b" right bold size=8.4
arrow 122 59.6 300 59.6 navy
arrow 122 19.6 170 19.6 navy
arrow 190 19.6 300 19.6 navy
poly 170 12.6 190 12.6 190 26.6 170 26.6 thin fill=cream
text 180 17.1 "W" center bold size=7
arrow 206 19.6 298 57.6 navy
arrow 150 59.6 298 21.6 navy
text 286 7 "−1" center size=7
text 306 57 "a + Wb" left bold size=8.4
text 306 17 "a − Wb" left bold size=8.4
:::

Each half is divided again in the same way, until only two-point DFTs remain. A two-point DFT is simply {a + b, a − b}. For N = 2^{m} there are m = log_{2} N stages with N/2 butterflies in each stage. This is the **radix-2 decimation-in-time (DIT) FFT**.

## 2.5.2 Bit reversal

After all the divisions the input samples are no longer in the natural order. Write the position in binary and read it backwards to find which sample goes there. For N = 8:

| Position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Binary | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
| Reversed | 000 | 100 | 010 | 110 | 001 | 101 | 011 | 111 |
| **Sample** | **x(0)** | **x(4)** | **x(2)** | **x(6)** | **x(1)** | **x(5)** | **x(3)** | **x(7)** |

### Example 20: Four-point DFT and FFT

**Question.** Find the 4-point DFT of x(n) = {1, 2, 3, 4} by the matrix method. Verify it with the radix-2 fast Fourier transform.

**Solution.**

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

**FFT (decimation in time).** The FFT gives the same result with fewer operations: (N/2) log_{2} N complex multiplications in place of N^{2}. The input is split into even and odd terms: x(0), x(2) and x(1), x(3).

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

### Example 21: Eight-point FFT

**Question.** Find the DFT of x(n) = {1, 1, 1, 1, 0, 0, 0, 0} by the FFT.

**Solution. Step 1: divide.** Even samples x(0), x(2), x(4), x(6) = {1, 1, 0, 0}. Odd samples x(1), x(3), x(5), x(7) = {1, 1, 0, 0}.

**Step 2: four-point DFTs.** With the powers 1, −i, −1, i:

G(k) = {1 + 1, 1 − i, 1 − 1, 1 + i} = **{2, 1 − i, 0, 1 + i}**, and H(k) is the same.

**Step 3: twiddle factors.** W^{0} = 1, W^{1} = 0.7071 − 0.7071i, W^{2} = −i, W^{3} = −0.7071 − 0.7071i

| k | G(k) | W^{k} H(k) | X(k) = G + W^{k}H | X(k + 4) = G − W^{k}H |
|---|---|---|---|---|
| 0 | 2 | 2 | X(0) = **4** | X(4) = **0** |
| 1 | 1 − i | −1.414i | X(1) = **1 − 2.414i** | X(5) = **1 + 0.414i** |
| 2 | 0 | 0 | X(2) = **0** | X(6) = **0** |
| 3 | 1 + i | −1.414i | X(3) = **1 − 0.414i** | X(7) = **1 + 2.414i** |

:::fig Eight-point decimation-in-time FFT of {1, 1, 1, 1, 0, 0, 0, 0}
type: draw
size: 460 192.5
text 52 166.5 "x(0) = 1" right size=7
text 52 144.5 "x(4) = 0" right size=7
text 52 122.5 "x(2) = 1" right size=7
text 52 100.5 "x(6) = 0" right size=7
text 52 78.5 "x(1) = 1" right size=7
text 52 56.5 "x(5) = 0" right size=7
text 52 34.5 "x(3) = 1" right size=7
text 52 12.5 "x(7) = 0" right size=7
line 58 169.1 146 169.1 thin
line 58 147.1 146 147.1 thin
line 58 169.1 146 147.1 thin
line 58 147.1 146 169.1 thin
line 58 125.1 146 125.1 thin
line 58 103.1 146 103.1 thin
line 58 125.1 146 103.1 thin
line 58 103.1 146 125.1 thin
line 58 81.1 146 81.1 thin
line 58 59.1 146 59.1 thin
line 58 81.1 146 59.1 thin
line 58 59.1 146 81.1 thin
line 58 37.1 146 37.1 thin
line 58 15.1 146 15.1 thin
line 58 37.1 146 15.1 thin
line 58 15.1 146 37.1 thin
line 172 169.1 248 169.1 thin
line 172 125.1 248 125.1 thin
line 172 169.1 248 125.1 thin
line 172 125.1 248 169.1 thin
line 172 147.1 248 147.1 thin
line 172 103.1 248 103.1 thin
line 172 147.1 248 103.1 thin
line 172 103.1 248 147.1 thin
text 175 95 "× (−i)" left size=5.8
line 172 81.1 248 81.1 thin
line 172 37.1 248 37.1 thin
line 172 81.1 248 37.1 thin
line 172 37.1 248 81.1 thin
line 172 59.1 248 59.1 thin
line 172 15.1 248 15.1 thin
line 172 59.1 248 15.1 thin
line 172 15.1 248 59.1 thin
text 175 7 "× (−i)" left size=5.8
line 274 169.1 372 169.1 thin
line 274 81.1 372 81.1 thin
line 274 169.1 372 81.1 thin
line 274 81.1 372 169.1 thin
line 274 147.1 372 147.1 thin
line 274 59.1 372 59.1 thin
line 274 147.1 372 59.1 thin
line 274 59.1 372 147.1 thin
text 277 51 "× W" left size=5.8
line 274 125.1 372 125.1 thin
line 274 37.1 372 37.1 thin
line 274 125.1 372 37.1 thin
line 274 37.1 372 125.1 thin
text 277 29 "× W²" left size=5.8
line 274 103.1 372 103.1 thin
line 274 15.1 372 15.1 thin
line 274 103.1 372 15.1 thin
line 274 15.1 372 103.1 thin
text 277 7 "× W³" left size=5.8
poly 147 163.6 171 163.6 171 174.6 147 174.6 thin fill=cream
text 159 166.7 "1" center size=6.6
poly 249 163.6 273 163.6 273 174.6 249 174.6 thin fill=green
text 261 166.7 "2" center size=6.6
poly 147 141.6 171 141.6 171 152.6 147 152.6 thin fill=cream
text 159 144.7 "1" center size=6.6
poly 249 141.6 273 141.6 273 152.6 249 152.6 thin fill=green
text 261 144.7 "1−i" center size=6.6
poly 147 119.6 171 119.6 171 130.6 147 130.6 thin fill=cream
text 159 122.7 "1" center size=6.6
poly 249 119.6 273 119.6 273 130.6 249 130.6 thin fill=green
text 261 122.7 "0" center size=6.6
poly 147 97.6 171 97.6 171 108.6 147 108.6 thin fill=cream
text 159 100.7 "1" center size=6.6
poly 249 97.6 273 97.6 273 108.6 249 108.6 thin fill=green
text 261 100.7 "1+i" center size=6.6
poly 147 75.6 171 75.6 171 86.6 147 86.6 thin fill=cream
text 159 78.7 "1" center size=6.6
poly 249 75.6 273 75.6 273 86.6 249 86.6 thin fill=green
text 261 78.7 "2" center size=6.6
poly 147 53.6 171 53.6 171 64.6 147 64.6 thin fill=cream
text 159 56.7 "1" center size=6.6
poly 249 53.6 273 53.6 273 64.6 249 64.6 thin fill=green
text 261 56.7 "1−i" center size=6.6
poly 147 31.6 171 31.6 171 42.6 147 42.6 thin fill=cream
text 159 34.7 "1" center size=6.6
poly 249 31.6 273 31.6 273 42.6 249 42.6 thin fill=green
text 261 34.7 "0" center size=6.6
poly 147 9.6 171 9.6 171 20.6 147 20.6 thin fill=cream
text 159 12.7 "1" center size=6.6
poly 249 9.6 273 9.6 273 20.6 249 20.6 thin fill=green
text 261 12.7 "1+i" center size=6.6
circle 372 169.1 1.6 thin fill=blue
text 377 166.5 "X(0) = 4" left size=7
circle 372 147.1 1.6 thin fill=blue
text 377 144.5 "X(1) = 1 − 2.414i" left size=7
circle 372 125.1 1.6 thin fill=blue
text 377 122.5 "X(2) = 0" left size=7
circle 372 103.1 1.6 thin fill=blue
text 377 100.5 "X(3) = 1 − 0.414i" left size=7
circle 372 81.1 1.6 thin fill=blue
text 377 78.5 "X(4) = 0" left size=7
circle 372 59.1 1.6 thin fill=blue
text 377 56.5 "X(5) = 1 + 0.414i" left size=7
circle 372 37.1 1.6 thin fill=blue
text 377 34.5 "X(6) = 0" left size=7
circle 372 15.1 1.6 thin fill=blue
text 377 12.5 "X(7) = 1 + 2.414i" left size=7
text 102 180.5 "stage 1" center bold size=7
text 215 180.5 "stage 2" center bold size=7
text 320 180.5 "stage 3" center bold size=7
:::

**Check:** X(7) is the conjugate of X(1), and X(5) is the conjugate of X(3). By Parseval's relation Σ|x(n)|^{2} = 4, and (1/8)(16 + 2 × 6.828 + 2 × 1.172) = 32/8 = 4.

## 2.5.3 Inverse FFT

The same FFT program also gives the inverse DFT:

**x(n) = (1/N) × conjugate of { FFT of the conjugate of X(k) }**

## 2.5.4 Uses of the FFT

- **Spectrum analysers** and digital oscilloscopes show the frequencies in a signal.
- **OFDM** in Wi-Fi, 4G and 5G: the inverse FFT makes the transmitted signal, and the FFT recovers the data.
- **Compression** of sound and pictures (MP3, JPEG use closely related transforms).
- Fast filtering, radar, speech recognition, and testing of machines by their vibration.

:::note Common mistakes in this module
Mixing two definitions: if the transform has e^{iux} and no constant, the inverse has e^{−iux} and 1/2π.
Forgetting the factor 2/π in the inverse cosine and sine transforms.
Writing the DFT matrix with i and −i exchanged. For the DFT, W_{4} = −i. For the inverse DFT it is +i.
Forgetting to divide by N in the inverse DFT.
Giving the FFT the samples in natural order. They must be in bit-reversed order for decimation in time.
:::

# 2.6 Practice (with answers)

:::panel
1. **Find the Fourier transform of f(x) = 1 for |x| < 3 and 0 otherwise.** 2(sin 3u)/u.
2. **Find F[e^{−5|x|}].** 10/(25 + u^{2}).
3. **Find the Fourier sine transform of e^{−4x}, x > 0.** u/(16 + u^{2}).
4. **Find the Fourier cosine transform of 2e^{−5x} + 5e^{−2x}.** 10/(25 + u^{2}) + 10/(4 + u^{2}).
5. **Find f(x) if its cosine transform is e^{−u}.** (2/π) × 1/(1 + x^{2}).
6. **Find the sine transform of f(x) = 1 for 0 < x < 2 and 0 for x > 2.** (1 − cos 2u)/u.
7. **Find the DFT of {1, 0, −1, 2}.** {2, 2 + 2i, −2, 2 − 2i}.
8. **Find the DFT of {1, −1}.** {0, 2}.
9. **How many complex multiplications does a 32-point FFT need?** (32/2) × 5 = 80, in place of 1024.
10. **Give the bit-reversed order for N = 4.** x(0), x(2), x(1), x(3).
:::

# Quick Revision

:::panel
- F(u) = ∫ f(x) e^{iux} dx from −∞ to ∞. Inverse: f(x) = (1/2π) ∫ F(u) e^{−iux} du.
- F_{c}(u) = ∫ f cos ux dx, F_{s}(u) = ∫ f sin ux dx from 0 to ∞. Inverse: the factor 2/π.
- Pulse of half-width a: 2(sin au)/u. Hence ∫ (sin x)/x dx from 0 to ∞ = π/2.
- e^{−a|x|}: 2a/(a^{2} + u^{2}). e^{−ax}: F_{c} = a/(a^{2} + u^{2}), F_{s} = u/(a^{2} + u^{2}).
- e^{−x²/2} is self-reciprocal.
- Shifting: e^{iua}F(u). Scale: (1/a)F(u/a). Modulation: ½[F(u + a) + F(u − a)].
- Integral equation: recognise F_{c} or F_{s}, then use the inverse formula.
- DFT: X(k) = Σ x(n) W^{kn}, W = e^{−2πi/N}. Inverse: conjugate powers and 1/N.
- N = 4: rows 1 1 1 1; 1 −i −1 i; 1 −1 1 −1; 1 i −1 −i.
- FFT: X(k) = G(k) + W^{k}H(k), X(k + N/2) = G(k) − W^{k}H(k). (N/2) log_{2} N multiplications in place of N^{2}.
- Decimation in time: input in bit-reversed order, output in natural order.
:::

# 2.7 Important Exam Questions

:::panel
1. Define the infinite Fourier transform and its inverse. State the linearity, shifting and modulation properties.
2. Find the Fourier transform of f(x) = 1 for |x| < a, 0 for |x| > a, and evaluate the integral of (sin x)/x from 0 to ∞.
3. Find the Fourier transform of f(x) = 1 − x^{2} for |x| ≤ 1, 0 for |x| > 1, and evaluate the related integral.
4. Find the Fourier transform of f(x) = 1 − |x| for |x| ≤ 1, 0 for |x| > 1, and deduce the integral of (sin^{2} t)/t^{2}.
5. Find the Fourier transform of e^{−a|x|}, a > 0.
6. Show that e^{−x²/2} is self-reciprocal under the Fourier transform.
7. Find the Fourier sine and cosine transforms of e^{−ax}, and evaluate the related integrals.
8. Find the Fourier sine transform of e^{−ax}/x, a > 0.
9. Find the Fourier cosine and sine transforms of f(x) = x in (0, 1), 2 − x in (1, 2), 0 for x > 2.
10. Find the Fourier cosine transform of e^{−x²}.
11. Solve the integral equation ∫ f(θ) cos αθ dθ = 1 − α for 0 ≤ α ≤ 1, 0 for α > 1, and deduce the integral of (sin^{2} t)/t^{2}.
12. Find the inverse Fourier sine transform of e^{−au}/u.
13. Define the DFT and the inverse DFT. Find the 4-point DFT of a given sequence.
14. Derive the butterfly equations of the radix-2 decimation-in-time FFT. Compare the number of multiplications with the DFT.
15. Find the 8-point DFT of {1, 1, 1, 1, 0, 0, 0, 0} by the FFT.
:::
