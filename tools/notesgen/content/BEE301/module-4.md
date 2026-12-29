---
code: BEE301
subject: Engineering Mathematics for EEE
scheme: VTU 2022 Scheme
module: 4
title: Fourier Transforms and Z-Transforms
syllabus: Infinite Fourier transforms: definition, Fourier sine and cosine transforms. Inverse Fourier transforms, inverse Fourier cosine and sine transforms, problems. Z-transforms: definition, standard z-transforms, damping and shifting rules, problems. Inverse z-transform and applications to solve difference equations. Self-study: convolution theorems of Fourier and z-transforms. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 4.1 From Fourier Series to the Fourier Transform

A Fourier series represents a **periodic** function. A single pulse or a decaying signal is **not periodic**. We can treat such a function as one with an infinitely large period. The harmonics then come closer and closer together, and in the limit the sum becomes an integral. The result is the **Fourier integral**:

f(x) = (1/2π) ∫_{−∞}^{∞} [∫_{−∞}^{∞} f(t) e^{iut} dt] e^{−iux} du

The inner integral is a function of u only. It is called the Fourier transform of f.

## 4.1.1 Definitions

**Infinite (complex) Fourier transform** of f(x):

**F[f(x)] = F(u) = ∫_{−∞}^{∞} f(x) e^{iux} dx**

**Inverse Fourier transform** (inversion formula):

**f(x) = (1/2π) ∫_{−∞}^{∞} F(u) e^{−iux} du**

The variable u is the **frequency** variable. F(u) tells how much of each frequency is present in f(x), and it is called the **spectrum** of the signal.

Conditions: f(x) satisfies Dirichlet's conditions in every finite interval, and ∫_{−∞}^{∞} |f(x)| dx is finite.

Some books write e^{−iux} in the transform and e^{iux} in the inverse, or put 1/√(2π) before both integrals. The method is the same. State your definition first and then use it throughout.

## 4.1.2 Useful facts

- e^{iθ} = cos θ + i sin θ,   cos θ = (e^{iθ} + e^{−iθ})/2,   sin θ = (e^{iθ} − e^{−iθ})/(2i)
- |x| ≤ a means −a ≤ x ≤ a. |x| > a means x < −a or x > a.
- If f(x) is **even**, F(u) = 2 ∫_{0}^{∞} f(x) cos ux dx. If f(x) is **odd**, F(u) = 2i ∫_{0}^{∞} f(x) sin ux dx.
- ∫_{−∞}^{∞} e^{−t²} dt = √π and ∫_{0}^{∞} e^{−t²} dt = √π/2

## 4.1.3 Properties of the Fourier transform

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

# 4.2 Problems on the Complex Fourier Transform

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

## 4.2.1 Inverse Fourier transform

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

# 4.3 Fourier Cosine and Sine Transforms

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

## 4.3.1 Inverse cosine and sine transforms

:::note Example 13 (inverse sine transform)
Find the function whose Fourier sine transform is (a) e^{−au} (b) e^{−au}/u, a > 0.
(a) f(x) = (2/π) ∫_{0}^{∞} e^{−au} sin ux du = **(2/π) x/(a^{2} + x^{2})**.
(b) f(x) = (2/π) ∫_{0}^{∞} (e^{−au}/u) sin ux du. Differentiate with respect to x: df/dx = (2/π) ∫_{0}^{∞} e^{−au} cos ux du = (2/π) a/(a^{2} + x^{2}).
Integrate: f(x) = (2/π) tan^{−1}(x/a) + c. Since f(0) = 0, c = 0 and **f(x) = (2/π) tan^{−1}(x/a)**.
:::

## 4.3.2 Integral equations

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

## 4.3.3 Table of transforms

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

## 4.3.4 Convolution theorem for Fourier transforms

This is a self-study topic of the syllabus. The **convolution** of f(x) and g(x) is

**f * g = ∫_{−∞}^{∞} f(t) g(x − t) dt**

**Theorem.** If F[f(x)] = F(u) and F[g(x)] = G(u), then **F[f * g] = F(u) G(u)**.

**Proof.** F[f * g] = ∫_{−∞}^{∞} [∫_{−∞}^{∞} f(t) g(x − t) dt] e^{iux} dx. Change the order of integration:

= ∫_{−∞}^{∞} f(t) [∫_{−∞}^{∞} g(x − t) e^{iux} dx] dt

By the shifting property the inner integral is e^{iut} G(u). So F[f * g] = G(u) ∫_{−∞}^{∞} f(t) e^{iut} dt = **F(u) G(u)**.

:::note Example 16 (inverse transform by convolution)
Find the inverse Fourier transform of 4/(1 + u^{2})^{2}.
F[e^{−|x|}] = 2/(1 + u^{2}). The given function is the square of this, so f(x) = e^{−|x|} * e^{−|x|} = ∫_{−∞}^{∞} e^{−|t|} e^{−|x − t|} dt.
For x > 0 divide the range at 0 and at x. The three parts are ∫_{−∞}^{0} e^{2t − x} dt = ½e^{−x}, ∫_{0}^{x} e^{−x} dt = xe^{−x} and ∫_{x}^{∞} e^{x − 2t} dt = ½e^{−x}.
Their sum is (1 + x)e^{−x}. The result is an even function, so **f(x) = (1 + |x|)e^{−|x|}**.
:::

# 4.4 Z-Transforms: Introduction and Definition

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

:::note Example 17 (straight from the definition)
Find the Z-transforms of (a) the finite sequence {4, 0, −1, 2} (b) the unit impulse δ_{n} = 1 for n = 0 and 0 otherwise (c) the unit step u_{n} = 1 for n ≥ 0.
(a) U(z) = 4 + 0/z − 1/z^{2} + 2/z^{3} = **4 − 1/z^{2} + 2/z^{3}**.
(b) Only the first term is present: **Z(δ_{n}) = 1**.
(c) 1 + 1/z + 1/z^{2} + ... is a geometric series with the ratio 1/z. Its sum is 1/(1 − 1/z) = **z/(z − 1)**, |z| > 1.
:::

# 4.5 Z-Transforms of Standard Sequences

### Example 18: Z-Transforms of Standard Functions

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

### Example 19: Z-Transforms of cos nθ and sin nθ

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

### Example 20: Z-Transforms of cosh nθ and sinh nθ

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

:::note Example 21 (sequences that lead to e and log)
Find the Z-transforms of (a) 1/n! (b) 1/(n + 1).
(a) Σ z^{−n}/n! = 1 + (1/z)/1! + (1/z)^{2}/2! + ... = **e^{1/z}**.
(b) Σ z^{−n}/(n + 1) = 1 + 1/(2z) + 1/(3z^{2}) + ... = z[1/z + 1/(2z^{2}) + 1/(3z^{3}) + ...]. Since −log(1 − t) = t + t^{2}/2 + t^{3}/3 + ..., the bracket is −log(1 − 1/z).
**Z[1/(n + 1)] = −z log(1 − 1/z) = z log[z/(z − 1)]**
:::

## 4.5.1 Table of Z-transforms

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

# 4.6 Properties of the Z-Transform

Let Z(u_{n}) = U(z) and Z(v_{n}) = V(z).

## 4.6.1 Linearity

**Z(a u_{n} + b v_{n}) = a U(z) + b V(z)**

**Proof:** Σ (a u_{n} + b v_{n}) z^{−n} = a Σ u_{n}z^{−n} + b Σ v_{n}z^{−n}.

:::note Example 22 (linearity)
Find the Z-transforms of (a) (n + 1)^{2} (b) 2n + sin(nπ/4) + 1 (c) cos(nπ/2 + π/4).
(a) (n + 1)^{2} = n^{2} + 2n + 1. So Z = z(z + 1)/(z − 1)^{3} + 2z/(z − 1)^{2} + z/(z − 1) = [z^{2} + z + 2z^{2} − 2z + z^{3} − 2z^{2} + z]/(z − 1)^{3} = **z^{2}(z + 1)/(z − 1)^{3}**.
(b) With θ = π/4, sin θ = cos θ = 1/√2: **2z/(z − 1)^{2} + (z/√2)/(z^{2} − √2 z + 1) + z/(z − 1)**.
(c) cos(nπ/2 + π/4) = cos(nπ/2) cos(π/4) − sin(nπ/2) sin(π/4) = (1/√2)[cos(nπ/2) − sin(nπ/2)]. So Z = (1/√2)[z^{2}/(z^{2} + 1) − z/(z^{2} + 1)] = **z(z − 1)/[√2(z^{2} + 1)]**.
:::

## 4.6.2 Scaling (damping rule)

**If Z(u_{n}) = U(z), then Z(a^{n} u_{n}) = U(z/a)   and   Z(a^{−n} u_{n}) = U(az)**

**Proof:** Z(a^{n}u_{n}) = Σ a^{n}u_{n}z^{−n} = Σ u_{n}(z/a)^{−n} = U(z/a). In words: **replace z by z/a**.

:::note Example 23 (damping rule)
Find the Z-transforms of (a) n 3^{n} (b) 2^{n} n^{2} (c) e^{−an} n.
(a) Z(n) = z/(z − 1)^{2}. Replace z by z/3: (z/3)/(z/3 − 1)^{2} = **3z/(z − 3)^{2}**.
(b) Z(n^{2}) = z(z + 1)/(z − 1)^{3}. Replace z by z/2: (z/2)(z/2 + 1)/(z/2 − 1)^{3} = **2z(z + 2)/(z − 2)^{3}**.
(c) e^{−an} = (e^{−a})^{n}. Replace z by ze^{a} in Z(n): **ze^{a}/(ze^{a} − 1)^{2}**.
:::

## 4.6.3 First and second shifting rules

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

:::note Example 24 (shifting rules)
Find the Z-transforms of (a) the unit step that starts at n = 3 (b) 1/(n + 2)!
(a) Right shift with k = 3: z^{−3} × z/(z − 1) = **1/[z^{2}(z − 1)]**.
(b) Let u_{n} = 1/n!, so U(z) = e^{1/z}, u_{0} = 1 and u_{1} = 1. Left shift with k = 2: **Z[1/(n + 2)!] = z^{2}[e^{1/z} − 1 − 1/z]**.
:::

## 4.6.4 Multiplication by n

**If Z(u_{n}) = U(z), then Z(n u_{n}) = −z dU/dz**

**Proof:** dU/dz = Σ u_{n}(−n) z^{−n−1} = −(1/z) Σ n u_{n} z^{−n} = −(1/z) Z(n u_{n}).

:::note Example 25 (multiplication by n)
Find Z(n a^{n}) and Z(n sin(nπ/2)).
Z(a^{n}) = z/(z − a), and d/dz[z/(z − a)] = −a/(z − a)^{2}. So **Z(n a^{n}) = az/(z − a)^{2}**.
Z(sin(nπ/2)) = z/(z^{2} + 1), and its derivative is (1 − z^{2})/(z^{2} + 1)^{2}. So **Z(n sin(nπ/2)) = z(z^{2} − 1)/(z^{2} + 1)^{2}**.
:::

# 4.7 Initial and Final Value Theorems

These theorems give the first value and the last value of a sequence directly from U(z).

### Example 26: Initial value theorem

**Question.** State and prove the initial value theorem. Write how u_{1}, u_{2} and u_{3} are found from U(z).

**Solution.**

**Initial value theorem:** if Z(u_{n}) = U(z), then **u_{0} = lim U(z) as z → ∞**.

**Proof:** U(z) = u_{0} + u_{1}/z + u_{2}/z^{2} + u_{3}/z^{3} + ... As z → ∞ every term after the first tends to 0, so the limit is u_{0}. In the same way,

u_{1} = lim z[U(z) − u_{0}],   u_{2} = lim z^{2}[U(z) − u_{0} − u_{1}/z],   u_{3} = lim z^{3}[U(z) − u_{0} − u_{1}/z − u_{2}/z^{2}]

**Final value theorem:** lim u_{n} as n → ∞ is the limit of (z − 1)U(z) as z → 1.

**Proof of the final value theorem:** Z(u_{n+1} − u_{n}) = z[U(z) − u_{0}] − U(z) = (z − 1)U(z) − zu_{0}. Also Z(u_{n+1} − u_{n}) = Σ (u_{n+1} − u_{n}) z^{−n}. Let z → 1. The sum becomes (u_{1} − u_{0}) + (u_{2} − u_{1}) + ... = lim u_{n} − u_{0}. So lim (z − 1)U(z) − u_{0} = lim u_{n} − u_{0}, which proves the theorem. It is valid only when the sequence really has a finite limit.

### Example 27: First four values of a sequence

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

:::note Example 28 (final value)
U(z) = z/(z − 1) − z/(z − 0.5). Find the initial and the final value of u_{n}.
u_{0} = lim U(z) as z → ∞ = 1 − 1 = **0**.
(z − 1)U(z) = z − z(z − 1)/(z − 0.5). As z → 1 this tends to 1 − 0 = **1**, the final value.
Check: u_{n} = 1 − (0.5)^{n}, which begins at 0 and tends to 1.
:::

# 4.8 Inverse Z-Transform

## 4.8.1 Method of power series

Write U(z) as a series in powers of 1/z, by a known expansion or by long division. The coefficient of z^{−n} is u_{n}.

:::note Example 29 (known expansion)
Find the inverse Z-transform of log(1 + 1/z).
log(1 + t) = t − t^{2}/2 + t^{3}/3 − ... With t = 1/z, U(z) = 1/z − 1/(2z^{2}) + 1/(3z^{3}) − ...
**u_{0} = 0 and u_{n} = (−1)^{n+1}/n for n ≥ 1.**
:::

:::note Example 30 (long division)
Find the first four values of the sequence with U(z) = 10z/(z^{2} − 3z + 2).
Divide 10z by z^{2} − 3z + 2. The first term is 10/z, and the remainder is 30 − 20/z.
The next term is 30/z^{2}, and the remainder is 70/z − 60/z^{2}. The next term is 70/z^{3}, and so on.
U(z) = 0 + 10/z + 30/z^{2} + 70/z^{3} + ..., so **u_{0} = 0, u_{1} = 10, u_{2} = 30, u_{3} = 70**.
These values agree with u_{n} = 10(2^{n} − 1), which partial fractions give.
:::

## 4.8.2 Method of partial fractions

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

:::note Example 31 (two different factors)
Find Z^{−1}[z/((z − 2)(z − 3))].
U(z)/z = 1/[(z − 2)(z − 3)] = 1/(z − 3) − 1/(z − 2). So U(z) = z/(z − 3) − z/(z − 2).
**u_{n} = 3^{n} − 2^{n}**
:::

:::note Example 32 (repeated factor)
Find Z^{−1}[(z^{2} + 2z)/(z − 3)^{2}].
U(z)/z = (z + 2)/(z − 3)^{2} = [(z − 3) + 5]/(z − 3)^{2} = 1/(z − 3) + 5/(z − 3)^{2}.
U(z) = z/(z − 3) + (5/3) × 3z/(z − 3)^{2}.
**u_{n} = 3^{n} + (5/3) n 3^{n} = 3^{n}(1 + 5n/3)**
:::

### Example 33: Inverse Z-Transform by Partial Fractions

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

:::note Example 34 (quadratic factor)
Find the inverse Z-transform of U(z) = (z^{2} + 6z)/(z^{2} + 4).
U(z) = z^{2}/(z^{2} + 2^{2}) + 3 × 2z/(z^{2} + 2^{2}).
**u_{n} = 2^{n}[cos(nπ/2) + 3 sin(nπ/2)]**
Check: u_{0} = 1 and u_{1} = 6. Long division gives U(z) = 1 + 6/z − 4/z^{2} − ..., and u_{2} = 4(−1) = −4.
:::

# 4.9 Application to Difference Equations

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

:::note Example 35 (first-order equation)
Solve y_{n+1} − 2y_{n} = 1 with y_{0} = 0.
z[Y − 0] − 2Y = z/(z − 1), so Y = z/[(z − 1)(z − 2)].
Y/z = 1/(z − 2) − 1/(z − 1).
**y_{n} = 2^{n} − 1**. Check: 0, 1, 3, 7, ... and y_{1} = 2(0) + 1 = 1.
:::

:::note Example 36 (homogeneous equation)
Solve y_{n+2} − 4y_{n+1} + 3y_{n} = 0 with y_{0} = 2 and y_{1} = 4.
z^{2}[Y − 2 − 4/z] − 4z[Y − 2] + 3Y = 0, so (z^{2} − 4z + 3)Y = 2z^{2} + 4z − 8z = 2z^{2} − 4z.
Y/z = (2z − 4)/[(z − 1)(z − 3)] = 1/(z − 1) + 1/(z − 3).
**y_{n} = 1 + 3^{n}**. Check: y_{0} = 2, y_{1} = 4, y_{2} = 10 = 4(4) − 3(2).
:::

### Example 37: Difference Equation, Distinct Roots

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

### Example 38: Difference Equation, Repeated Root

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

### Example 39: Repeated root with an exponential on the right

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

:::note Example 40 (complex roots)
Solve y_{n+2} + 4y_{n} = 0 with y_{0} = 0 and y_{1} = 2.
z^{2}[Y − 0 − 2/z] + 4Y = 0, so (z^{2} + 4)Y = 2z and Y = 2z/(z^{2} + 2^{2}).
**y_{n} = 2^{n} sin(nπ/2)**, that is 0, 2, 0, −8, 0, 32, ...
:::

### Example 41: Response of a digital filter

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

## 4.9.1 Convolution theorem for Z-transforms

This too is a self-study topic. The convolution of two sequences is u_{n} * v_{n} = Σ u_{m} v_{n−m}, m = 0 to n.

**Theorem.** If Z(u_{n}) = U(z) and Z(v_{n}) = V(z), then **Z(u_{n} * v_{n}) = U(z) V(z)**, so **Z^{−1}[U(z)V(z)] = Σ_{m=0}^{n} u_{m} v_{n−m}**.

**Proof.** U(z)V(z) = (u_{0} + u_{1}/z + u_{2}/z^{2} + ...)(v_{0} + v_{1}/z + v_{2}/z^{2} + ...). In the product the coefficient of z^{−n} is u_{0}v_{n} + u_{1}v_{n−1} + ... + u_{n}v_{0}, and this is u_{n} * v_{n}.

:::note Example 42 (inverse Z-transform by convolution)
Find Z^{−1}[z^{2}/((z − 2)(z − 3))].
Take U = z/(z − 2) and V = z/(z − 3), so u_{n} = 2^{n} and v_{n} = 3^{n}.
u_{n} * v_{n} = Σ 2^{m} 3^{n−m} = 3^{n} Σ (2/3)^{m}, m = 0 to n. This is a geometric series: 3^{n} × [1 − (2/3)^{n+1}]/(1/3).
**u_{n} = 3^{n+1} − 2^{n+1}**. Check: n = 0 gives 1, and U(z) → 1 as z → ∞.
:::

:::note Common mistakes in this module
Mixing two definitions of the Fourier transform. State one definition and use its own inverse.
Forgetting the factor 1/2π in the inverse transform, or 2/π in the inverse sine and cosine transforms.
Resolving U(z) instead of U(z)/z into partial fractions. Then the factor z is missing in the terms.
Writing Z(y_{n+2}) = z^{2}Y and forgetting the initial values.
In the damping rule, replacing z by az instead of z/a for a^{n}u_{n}.
:::

# 4.10 Practice (with answers)

:::panel
1. **Find the Fourier transform of f(x) = 1 for |x| < 3 and 0 otherwise.** 2(sin 3u)/u.
2. **Find F[e^{−5|x|}].** 10/(25 + u^{2}).
3. **Find the Fourier sine transform of e^{−4x}, x > 0.** u/(16 + u^{2}).
4. **Find the Fourier cosine transform of 2e^{−5x} + 5e^{−2x}.** 10/(25 + u^{2}) + 10/(4 + u^{2}).
5. **Find f(x) if its cosine transform is e^{−u}.** (2/π) × 1/(1 + x^{2}).
6. **Find Z(3n − 4).** 3z/(z − 1)^{2} − 4z/(z − 1).
7. **Find Z(n 4^{n}).** 4z/(z − 4)^{2}.
8. **Find Z^{−1}[z/(z + 7)].** (−7)^{n}.
9. **Find Z^{−1}[3z/((z − 1)(z − 4))].** 4^{n} − 1.
10. **Solve y_{n+1} − 3y_{n} = 0 with y_{0} = 2.** Y = 2z/(z − 3), so y_{n} = 2(3^{n}).
:::

# Quick Revision

:::panel
- F(u) = ∫ f(x) e^{iux} dx from −∞ to ∞. Inverse: f(x) = (1/2π) ∫ F(u) e^{−iux} du.
- F_{c}(u) = ∫ f cos ux dx, F_{s}(u) = ∫ f sin ux dx from 0 to ∞. Inverse: the factor 2/π.
- Pulse of half-width a: 2(sin au)/u. Hence ∫ (sin x)/x dx from 0 to ∞ = π/2.
- e^{−a|x|}: 2a/(a^{2} + u^{2}). e^{−ax}: F_{c} = a/(a^{2} + u^{2}), F_{s} = u/(a^{2} + u^{2}).
- e^{−x²/2} is self-reciprocal. Convolution: F[f * g] = F(u)G(u).
- U(z) = Σ u_{n} z^{−n}, n = 0 to ∞. The factor 1/z means a delay of one step.
- Z(1) = z/(z − 1), Z(a^{n}) = z/(z − a), Z(n) = z/(z − 1)^{2}, Z(n^{2}) = z(z + 1)/(z − 1)^{3}.
- cos nθ: z(z − cos θ)/(z^{2} − 2z cos θ + 1). sin nθ: z sin θ/(z^{2} − 2z cos θ + 1).
- Damping: Z(a^{n}u_{n}) = U(z/a). Left shift: Z(u_{n+1}) = z(U − u_{0}), Z(u_{n+2}) = z^{2}(U − u_{0} − u_{1}/z).
- Initial value: u_{0} = lim U(z) as z → ∞. Final value: lim (z − 1)U(z) as z → 1.
- Inverse: partial fractions of U(z)/z, then multiply by z.
- Difference equation: transform, put in y_{0} and y_{1}, solve for Y, partial fractions, inverse, check.
:::

# 4.11 Important Exam Questions

:::panel
1. Define the infinite Fourier transform and its inverse. State the linearity, shifting and modulation properties.
2. Find the Fourier transform of f(x) = 1 for |x| < a, 0 for |x| > a, and evaluate the integral of (sin x)/x from 0 to ∞.
3. Find the Fourier transform of f(x) = 1 − x^{2} for |x| ≤ 1, 0 for |x| > 1, and evaluate the related integral.
4. Find the Fourier transform of e^{−a|x|}, a > 0.
5. Show that e^{−x²/2} is self-reciprocal under the Fourier transform.
6. Find the Fourier sine and cosine transforms of e^{−ax}, and evaluate the related integrals.
7. Find the Fourier cosine and sine transforms of f(x) = x in (0, 1), 2 − x in (1, 2), 0 for x > 2.
8. Solve the integral equation ∫ f(θ) cos αθ dθ = 1 − α for 0 ≤ α ≤ 1, 0 for α > 1.
9. State and prove the convolution theorem for Fourier transforms.
10. Define the Z-transform. Find Z(a^{n}), Z(n) and Z(n^{2}).
11. Find the Z-transforms of cos nθ and sin nθ.
12. State and prove the damping rule and the shifting rules.
13. If U(z) = (2z^{2} + 3z + 12)/(z − 1)^{4}, find u_{0}, u_{1}, u_{2} and u_{3}.
14. Find the inverse Z-transform of (4z^{2} − 2z)/(z^{3} − 5z^{2} + 8z − 4).
15. Solve u_{n+2} − 5u_{n+1} + 6u_{n} = 2^{n} with u_{0} = u_{1} = 0.
16. Solve y_{n+2} + 6y_{n+1} + 9y_{n} = 2^{n} with y_{0} = y_{1} = 0.
:::
