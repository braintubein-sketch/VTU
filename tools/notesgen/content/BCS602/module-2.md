---
code: BCS602
subject: Machine Learning
scheme: VTU 2022 Scheme
module: 2
title: Understanding Data – 2 and Basic Learning Theory
syllabus: Understanding Data – 2: Bivariate Data and Multivariate Data, Multivariate Statistics, Essential Mathematics for Multivariate Data, Feature Engineering and Dimensionality Reduction Techniques. Basic Learning Theory: Design of Learning System, Introduction to Concept of Learning, Modelling in Machine Learning. (Textbook: S. Sridhar and M. Vijayalakshmi, Machine Learning, Oxford University Press, chapter 2 (2.6 to 2.8, 2.10) and chapter 3 (3.3, 3.4, 3.6)) 
---

# 2.1 Bivariate Data

**Bivariate data** have **two variables**, for example temperature and sale of sweaters. The aim of the analysis is the **relation** between them: do they change together? One variable is often the cause (independent variable, x) and the other the result (dependent variable, y).

**Pictures:** a **scatter plot** draws one point for each pair (x, y). It shows the direction and the strength of the relation, the form (line or curve) and outliers. A **line graph** joins the points and is used for values over time.

:::fig Scatter plots show the direction and the form of a relation
type: draw
size: 450 104
arrow 14 24 102 24 navy
arrow 14 24 14 94 navy
text 106 20.4 "" left bold size=7.4
text 14 97.4 "" center bold size=7.4
circle 22.8 39.8 1.9 thin fill=blue
circle 27.8 46.1 1.9 thin fill=blue
circle 32.9 47.5 1.9 thin fill=blue
circle 37.9 43.6 1.9 thin fill=blue
circle 42.9 47.4 1.9 thin fill=blue
circle 47.9 57.5 1.9 thin fill=blue
circle 53 49.6 1.9 thin fill=blue
circle 58 62.7 1.9 thin fill=blue
circle 63 65.3 1.9 thin fill=blue
circle 68.1 64.1 1.9 thin fill=blue
circle 73.1 65 1.9 thin fill=blue
circle 78.1 67.6 1.9 thin fill=blue
circle 83.1 70.3 1.9 thin fill=blue
circle 88.2 75.5 1.9 thin fill=blue
circle 93.2 79.2 1.9 thin fill=blue
text 58 7.4 "(a) positive" center bold size=7.2
arrow 124 24 212 24 navy
arrow 124 24 124 94 navy
text 216 20.4 "" left bold size=7.4
text 124 97.4 "" center bold size=7.4
circle 132.8 79.8 1.9 thin fill=pink
circle 137.8 82.4 1.9 thin fill=pink
circle 142.9 76.9 1.9 thin fill=pink
circle 147.9 71.9 1.9 thin fill=pink
circle 152.9 73.5 1.9 thin fill=pink
circle 157.9 61 1.9 thin fill=pink
circle 163 57.4 1.9 thin fill=pink
circle 168 60.1 1.9 thin fill=pink
circle 173 50.1 1.9 thin fill=pink
circle 178.1 47.1 1.9 thin fill=pink
circle 183.1 50.1 1.9 thin fill=pink
circle 188.1 46.6 1.9 thin fill=pink
circle 193.1 49.2 1.9 thin fill=pink
circle 198.2 42.8 1.9 thin fill=pink
circle 203.2 38.4 1.9 thin fill=pink
text 168 7.4 "(b) negative" center bold size=7.2
arrow 234 24 322 24 navy
arrow 234 24 234 94 navy
text 326 20.4 "" left bold size=7.4
text 234 97.4 "" center bold size=7.4
circle 242.8 58.9 1.9 thin fill=grey
circle 247.8 48.4 1.9 thin fill=grey
circle 252.9 38.4 1.9 thin fill=grey
circle 257.9 46 1.9 thin fill=grey
circle 262.9 67.1 1.9 thin fill=grey
circle 267.9 46.4 1.9 thin fill=grey
circle 273 53.5 1.9 thin fill=grey
circle 278 38.1 1.9 thin fill=grey
circle 283 72.9 1.9 thin fill=grey
circle 288.1 44.4 1.9 thin fill=grey
circle 293.1 49.2 1.9 thin fill=grey
circle 298.1 75 1.9 thin fill=grey
circle 303.1 59.4 1.9 thin fill=grey
circle 308.2 73.6 1.9 thin fill=grey
circle 313.2 64.9 1.9 thin fill=grey
text 278 7.4 "(c) no relation" center bold size=7.2
arrow 344 24 432 24 navy
arrow 344 24 344 94 navy
text 436 20.4 "" left bold size=7.4
text 344 97.4 "" center bold size=7.4
circle 352.8 71.7 1.9 thin fill=green
circle 357.8 58.1 1.9 thin fill=green
circle 362.9 52.8 1.9 thin fill=green
circle 367.9 46 1.9 thin fill=green
circle 372.9 43.1 1.9 thin fill=green
circle 377.9 36.3 1.9 thin fill=green
circle 383 35.5 1.9 thin fill=green
circle 388 31.5 1.9 thin fill=green
circle 393 34.2 1.9 thin fill=green
circle 398.1 36 1.9 thin fill=green
circle 403.1 38.6 1.9 thin fill=green
circle 408.1 47.9 1.9 thin fill=green
circle 413.1 51.8 1.9 thin fill=green
circle 418.2 63.6 1.9 thin fill=green
circle 423.2 70.8 1.9 thin fill=green
text 388 7.4 "(d) curve: r near 0" center bold size=7.2
:::

**Covariance** measures how two variables change together.

$$ **cov(X, Y) = ⟦frac Σ(x − mean x)(y − mean y) // N⟧**

- Positive: both rise together. Negative: one rises, the other falls. Near zero: no linear relation.
- For a **sample** divide by N − 1. The value depends on the units, so it is hard to compare.

**Correlation** (Pearson) removes the units. It is always between −1 and +1.

$$ **r = ⟦frac cov(X, Y) // σ_{x} σ_{y}⟧ = ⟦frac Σ(x − mean x)(y − mean y) // √(Σ(x − mean x)² · Σ(y − mean y)²)⟧**

- r = +1: perfect rising line; r = −1: perfect falling line; r = 0: no **linear** relation (a curve is still possible).
- Correlation is **not** causation: ice cream sales and drowning accidents rise together, because both depend on hot weather.

:::note Example 1 (Covariance and correlation)
**Question.** Find the covariance and the correlation of X = {1, 2, 3, 4, 5} and Y = {1, 4, 9, 16, 25}.

**Solution.** Mean x = 3, mean y = 55/5 = 11.

| x | y | x − 3 | y − 11 | product | (x − 3)² | (y − 11)² |
|---|---|---|---|---|---|---|
| 1 | 1 | −2 | −10 | 20 | 4 | 100 |
| 2 | 4 | −1 | −7 | 7 | 1 | 49 |
| 3 | 9 | 0 | −2 | 0 | 0 | 4 |
| 4 | 16 | 1 | 5 | 5 | 1 | 25 |
| 5 | 25 | 2 | 14 | 28 | 4 | 196 |
| **Sum** | | | | **60** | **10** | **374** |

cov = 60/5 = **12** (sample: 60/4 = 15).

r = 60/√(10 · 374) = 60/61.16 = **0.981**: a very strong positive relation, although the true curve is y = x².
:::

# 2.2 Multivariate Data and Statistics

**Multivariate data** have **three or more variables**. Most real data in machine learning are of this kind: each row is an object, each column is a feature. The methods are extensions of the bivariate ones: regression, principal component analysis, path analysis and others.

- **Mean vector:** the means of all features, written as one vector.
- **Covariance matrix:** the entry in row i and column j is the covariance of feature i with feature j. On the diagonal stand the variances. The matrix is **symmetric**.

:::note Example 2 (Mean vector and covariance matrix)
**Question.** Three objects with three features: (4, 2, 3), (6, 4, 3), (8, 6, 9). Find the mean vector and the sample covariance matrix.

**Solution.** Mean vector = (18/3, 12/3, 15/3) = **(6, 4, 5)**.

Deviations: (−2, −2, −2), (0, 0, −2), (2, 2, 4). Divide by N − 1 = 2.

- var(1) = (4 + 0 + 4)/2 = 4, var(2) = 4, var(3) = (4 + 4 + 16)/2 = 12
- cov(1, 2) = (4 + 0 + 4)/2 = 4, cov(1, 3) = (4 + 0 + 8)/2 = 6, cov(2, 3) = 6

$$ **C = ⟦4 & 4 & 6; 4 & 4 & 6; 6 & 6 & 12⟧**
:::

**Pictures for many variables:**

- **Heatmap:** a matrix drawn with colours. Dark cells stand for large values. It is used for a correlation matrix: groups of related features are seen at once.
- **Pair plot** (scatter matrix): a grid with one scatter plot for each pair of features. On the diagonal stands the histogram of each feature.

:::fig Heatmap and pair plot
type: draw
size: 450 124
poly 57 87 91 87 91 109 57 109 thin fill=pink
text 74 95.4 "1" center bold size=7.2
poly 91 87 125 87 125 109 91 109 thin fill=pink
text 108 95.4 "0.8" center bold size=7.2
poly 125 87 159 87 159 109 125 109 thin fill=cream
text 142 95.4 "0.3" center bold size=7.2
poly 159 87 193 87 193 109 159 109 thin fill=blue
text 176 95.4 "−0.6" center bold size=7.2
text 54 95.4 "Marks" right size=7
text 74 111.4 "Marks" center size=6.6
poly 57 65 91 65 91 87 57 87 thin fill=pink
text 74 73.4 "0.8" center bold size=7.2
poly 91 65 125 65 125 87 91 87 thin fill=pink
text 108 73.4 "1" center bold size=7.2
poly 125 65 159 65 159 87 125 87 thin fill=cream
text 142 73.4 "0.2" center bold size=7.2
poly 159 65 193 65 193 87 159 87 thin fill=blue
text 176 73.4 "−0.5" center bold size=7.2
text 54 73.4 "Attend." right size=7
text 108 111.4 "Attend." center size=6.6
poly 57 43 91 43 91 65 57 65 thin fill=cream
text 74 51.4 "0.3" center bold size=7.2
poly 91 43 125 43 125 65 91 65 thin fill=cream
text 108 51.4 "0.2" center bold size=7.2
poly 125 43 159 43 159 65 125 65 thin fill=pink
text 142 51.4 "1" center bold size=7.2
poly 159 43 193 43 193 65 159 65 thin fill=white
text 176 51.4 "−0.1" center bold size=7.2
text 54 51.4 "Sleep" right size=7
text 142 111.4 "Sleep" center size=6.6
poly 57 21 91 21 91 43 57 43 thin fill=blue
text 74 29.4 "−0.6" center bold size=7.2
poly 91 21 125 21 125 43 91 43 thin fill=blue
text 108 29.4 "−0.5" center bold size=7.2
poly 125 21 159 21 159 43 125 43 thin fill=white
text 142 29.4 "−0.1" center bold size=7.2
poly 159 21 193 21 193 43 159 43 thin fill=pink
text 176 29.4 "1" center bold size=7.2
text 54 29.4 "Games" right size=7
text 176 111.4 "Games" center size=6.6
text 122 5.4 "(a) heatmap of a correlation matrix" center bold size=7.2
poly 262 86 312 86 312 114 262 114 thin fill=white
poly 267 86 275 86 275 92 267 92 thin fill=green
poly 275 86 283 86 283 100 275 100 thin fill=green
poly 283 86 291 86 291 108 283 108 thin fill=green
poly 291 86 299 86 299 101 291 101 thin fill=green
poly 299 86 307 86 307 93 299 93 thin fill=green
poly 316 86 366 86 366 114 316 114 thin fill=white
circle 320 108 1.3 thin fill=blue
circle 325.2 106.4 1.3 thin fill=blue
circle 330.5 104.8 1.3 thin fill=blue
circle 335.8 99.8 1.3 thin fill=blue
circle 341 99.6 1.3 thin fill=blue
circle 346.2 96.6 1.3 thin fill=blue
circle 351.5 95.7 1.3 thin fill=blue
circle 356.8 92 1.3 thin fill=blue
circle 362 95.4 1.3 thin fill=blue
poly 370 86 420 86 420 114 370 114 thin fill=white
circle 374 97.6 1.3 thin fill=blue
circle 379.2 100.5 1.3 thin fill=blue
circle 384.5 98.4 1.3 thin fill=blue
circle 389.8 102.1 1.3 thin fill=blue
circle 395 101 1.3 thin fill=blue
circle 400.2 98 1.3 thin fill=blue
circle 405.5 102.4 1.3 thin fill=blue
circle 410.8 103.2 1.3 thin fill=blue
circle 416 103.2 1.3 thin fill=blue
poly 262 55 312 55 312 83 262 83 thin fill=white
circle 266 76.8 1.3 thin fill=blue
circle 271.2 72.4 1.3 thin fill=blue
circle 276.5 70.9 1.3 thin fill=blue
circle 281.8 73.4 1.3 thin fill=blue
circle 287 69.3 1.3 thin fill=blue
circle 292.2 65.2 1.3 thin fill=blue
circle 297.5 67.6 1.3 thin fill=blue
circle 302.8 64.3 1.3 thin fill=blue
circle 308 62 1.3 thin fill=blue
poly 316 55 366 55 366 83 316 83 thin fill=white
poly 321 55 329 55 329 61 321 61 thin fill=green
poly 329 55 337 55 337 69 329 69 thin fill=green
poly 337 55 345 55 345 77 337 77 thin fill=green
poly 345 55 353 55 353 70 345 70 thin fill=green
poly 353 55 361 55 361 62 353 62 thin fill=green
poly 370 55 420 55 420 83 370 83 thin fill=white
circle 374 60.9 1.3 thin fill=blue
circle 379.2 62.9 1.3 thin fill=blue
circle 384.5 63.7 1.3 thin fill=blue
circle 389.8 64.4 1.3 thin fill=blue
circle 395 71.3 1.3 thin fill=blue
circle 400.2 70.7 1.3 thin fill=blue
circle 405.5 73 1.3 thin fill=blue
circle 410.8 73.5 1.3 thin fill=blue
circle 416 77.9 1.3 thin fill=blue
poly 262 24 312 24 312 52 262 52 thin fill=white
circle 266 34.4 1.3 thin fill=blue
circle 271.2 36.7 1.3 thin fill=blue
circle 276.5 34.8 1.3 thin fill=blue
circle 281.8 35.6 1.3 thin fill=blue
circle 287 40.8 1.3 thin fill=blue
circle 292.2 39.1 1.3 thin fill=blue
circle 297.5 37.9 1.3 thin fill=blue
circle 302.8 38.7 1.3 thin fill=blue
circle 308 41 1.3 thin fill=blue
poly 316 24 366 24 366 52 316 52 thin fill=white
circle 320 29.7 1.3 thin fill=blue
circle 325.2 33 1.3 thin fill=blue
circle 330.5 35.4 1.3 thin fill=blue
circle 335.8 35.3 1.3 thin fill=blue
circle 341 38.1 1.3 thin fill=blue
circle 346.2 41.4 1.3 thin fill=blue
circle 351.5 44.2 1.3 thin fill=blue
circle 356.8 41.5 1.3 thin fill=blue
circle 362 48 1.3 thin fill=blue
poly 370 24 420 24 420 52 370 52 thin fill=white
poly 375 24 383 24 383 30 375 30 thin fill=green
poly 383 24 391 24 391 38 383 38 thin fill=green
poly 391 24 399 24 399 46 391 46 thin fill=green
poly 399 24 407 24 407 39 399 39 thin fill=green
poly 407 24 415 24 415 31 407 31 thin fill=green
text 341 5.4 "(b) pair plot of three features" center bold size=7.2
:::

# 2.3 Essential Mathematics for Multivariate Data

## 2.3.1 Linear systems and Gaussian elimination

A linear system **Ax = y** has a unique solution if A is square and its determinant is not zero: then x = A^{−1}y. It has no solution if the equations contradict each other, and infinitely many if some of them depend on the others.

**Gaussian elimination:**

1. Write the augmented matrix [A | y].
2. Use the first pivot to make the numbers below it zero. Go on with the next pivot until the matrix has triangle form.
3. Solve from the last equation upwards (**back substitution**).

**Allowed row operations:** swap two rows, multiply a row by a number other than 0, add a multiple of one row to another.

:::note Example 3 (Gaussian elimination)
**Question.** Solve 2x₁ + 4x₂ = 50 and 4x₁ + 3x₂ = 65.

**Solution.**

$$ ⟦2 & 4 && 50; 4 & 3 && 65⟧ → R₁/2 → ⟦1 & 2 && 25; 4 & 3 && 65⟧ → R₂ − 4R₁ → ⟦1 & 2 && 25; 0 & −5 && −35⟧

From row 2: x₂ = **7**. From row 1: x₁ = 25 − 2·7 = **11**. Check: 2·11 + 4·7 = 50 and 4·11 + 3·7 = 65.
:::

## 2.3.2 Matrix decomposition

**Eigenvalues and eigenvectors.** A vector v ≠ 0 with **Av = λv** keeps its direction when A acts on it. λ is the eigenvalue. We find the eigenvalues from det(A − λI) = 0.

**Eigen decomposition.** If the eigenvectors are the columns of Q and the eigenvalues stand on the diagonal of Λ, then **A = QΛQ^{−1}**. For a symmetric matrix with orthonormal eigenvectors: **A = QΛQ^{T}**. This is the basis of PCA.

:::note Example 4 (Eigen decomposition)
**Question.** Decompose the matrix with the rows (2, 1) and (1, 2).

**Solution.** (2 − λ)² − 1 = 0, so λ₁ = 3 and λ₂ = 1. Eigenvectors: (1, 1)/√2 for 3 and (1, −1)/√2 for 1.

$$ ⟦2 & 1; 1 & 2⟧ = ⟦frac 1 // 2⟧ ⟦1 & 1; 1 & −1⟧ ⟦3 & 0; 0 & 1⟧ ⟦1 & 1; 1 & −1⟧
:::

**LU decomposition: A = LU**, where L is a lower and U an upper triangular matrix. It stores the steps of the elimination. Then Ax = y is solved in two easy steps: Lz = y and Ux = z. This is fast when many right-hand sides have to be solved.

:::note Example 5 (LU decomposition)
**Question.** Find L and U of the matrix with the rows (1, 2, 4), (3, 8, 14), (2, 6, 13).

**Solution.** R₂ − **3**R₁ = (0, 2, 2). R₃ − **2**R₁ = (0, 2, 5). R₃ − **1**R₂ = (0, 0, 3). The bold multipliers go into L.

$$ L = ⟦1 & 0 & 0; 3 & 1 & 0; 2 & 1 & 1⟧        U = ⟦1 & 2 & 4; 0 & 2 & 2; 0 & 0 & 3⟧

Check of the last row of LU: 2·(1, 2, 4) + (0, 2, 2) + (0, 0, 3) = (2, 6, 13).
:::

## 2.3.3 Probability distributions

A **random variable** X gives a number to each outcome of a random experiment. Its **probability distribution** tells how probable each value is. For a **discrete** variable it is a table or a formula P(X = x). For a **continuous** variable it is a **density** f(x), and probabilities are areas under the curve.

:::fig Continuous distributions (top) and discrete distributions (bottom)
type: draw
size: 450 130
pline 14.8 76.2 16.3 76.3 17.7 76.4 19.2 76.6 20.7 76.7 22.1 76.9 23.6 77.2 25.0 77.5 26.5 77.9 28.0 78.4 29.4 78.9 30.9 79.6 32.4 80.4 33.8 81.3 35.3 82.3 36.7 83.5 38.2 84.8 39.7 86.3 41.1 88.0 42.6 89.7 44.1 91.6 45.5 93.6 47.0 95.7 48.4 97.9 49.9 100.1 51.4 102.3 52.8 104.5 54.3 106.6 55.8 108.6 57.2 110.4 58.7 112.0 60.1 113.4 61.6 114.5 63.1 115.3 64.5 115.8 66.0 116.0 67.5 115.8 68.9 115.3 70.4 114.5 71.9 113.4 73.3 112.0 74.8 110.4 76.2 108.6 77.7 106.6 79.2 104.5 80.6 102.3 82.1 100.1 83.6 97.9 85.0 95.7 86.5 93.6 87.9 91.6 89.4 89.7 90.9 88.0 92.3 86.3 93.8 84.8 95.3 83.5 96.7 82.3 98.2 81.3 99.6 80.4 101.1 79.6 102.6 78.9 104.0 78.4 105.5 77.9 107.0 77.5 108.4 77.2 109.9 76.9 111.3 76.7 112.8 76.6 114.3 76.4 115.7 76.3 117.2 76.2 navy
line 8 76 124 76 navy
text 66 65.4 "μ" center size=7
text 66 119.4 "normal" center bold size=7.2
line 66 76 66 116 dash
line 160 76 290 76 navy
line 190 76 190 100 navy
line 190 100 260 100 navy
line 260 100 260 76 navy
text 190 65.4 "a" center size=7
text 260 65.4 "b" center size=7
text 225 119.4 "uniform" center bold size=7.2
line 320 76 440 76 navy
line 326 76 326 116 thin
pline 326.0 114.0 327.6 111.8 329.1 109.7 330.7 107.7 332.2 105.9 333.8 104.2 335.4 102.5 336.9 101.0 338.5 99.5 340.0 98.1 341.6 96.9 343.2 95.6 344.7 94.5 346.3 93.4 347.8 92.4 349.4 91.4 351.0 90.5 352.5 89.7 354.1 88.9 355.6 88.2 357.2 87.4 358.8 86.8 360.3 86.2 361.9 85.6 363.4 85.0 365.0 84.5 366.6 84.0 368.1 83.5 369.7 83.1 371.2 82.7 372.8 82.3 374.4 81.9 375.9 81.6 377.5 81.2 379.0 80.9 380.6 80.7 382.2 80.4 383.7 80.1 385.3 79.9 386.8 79.7 388.4 79.4 390.0 79.2 391.5 79.1 393.1 78.9 394.6 78.7 396.2 78.6 397.8 78.4 399.3 78.3 400.9 78.1 402.4 78.0 404.0 77.9 405.6 77.8 407.1 77.7 408.7 77.6 410.2 77.5 411.8 77.4 413.4 77.3 414.9 77.2 416.5 77.2 418.0 77.1 419.6 77.0 421.2 77.0 422.7 76.9 424.3 76.9 425.8 76.8 427.4 76.8 429.0 76.7 430.5 76.7 432.1 76.6 433.6 76.6 435.2 76.6 navy
text 380 119.4 "exponential" center bold size=7.2
line 20 18 112 18 navy
line 46 18 46 42 navy
circle 46 42 1.8 thin fill=blue
line 86 18 86 34 navy
circle 86 34 1.8 thin fill=blue
text 46 7.4 "0" center size=6.6
text 86 7.4 "1" center size=6.6
text 70 53.4 "Bernoulli" center bold size=7.2
line 160 18 290 18 navy
line 170 18 170 18.8 green
circle 170 18.8 1.8 thin fill=green
text 170 7.4 "0" center size=6.6
line 186 18 186 23.5 green
circle 186 23.5 1.8 thin fill=green
text 186 7.4 "1" center size=6.6
line 202 18 202 34.4 green
circle 202 34.4 1.8 thin fill=green
text 202 7.4 "2" center size=6.6
line 218 18 218 45.3 green
circle 218 45.3 1.8 thin fill=green
text 218 7.4 "3" center size=6.6
line 234 18 234 45.3 green
circle 234 45.3 1.8 thin fill=green
text 234 7.4 "4" center size=6.6
line 250 18 250 34.4 green
circle 250 34.4 1.8 thin fill=green
text 250 7.4 "5" center size=6.6
line 266 18 266 23.5 green
circle 266 23.5 1.8 thin fill=green
text 266 7.4 "6" center size=6.6
line 282 18 282 18.8 green
circle 282 18.8 1.8 thin fill=green
text 282 7.4 "7" center size=6.6
text 226 51.4 "binomial" center bold size=7.2
line 320 18 440 18 navy
line 328 18 328 31.5 red
circle 328 31.5 1.8 thin fill=pink
text 328 7.4 "0" center size=6.6
line 343 18 343 45.1 red
circle 343 45.1 1.8 thin fill=pink
text 343 7.4 "1" center size=6.6
line 358 18 358 45.1 red
circle 358 45.1 1.8 thin fill=pink
text 358 7.4 "2" center size=6.6
line 373 18 373 36 red
circle 373 36 1.8 thin fill=pink
text 373 7.4 "3" center size=6.6
line 388 18 388 27 red
circle 388 27 1.8 thin fill=pink
text 388 7.4 "4" center size=6.6
line 403 18 403 21.6 red
circle 403 21.6 1.8 thin fill=pink
text 403 7.4 "5" center size=6.6
line 418 18 418 19.2 red
circle 418 19.2 1.8 thin fill=pink
text 418 7.4 "6" center size=6.6
line 433 18 433 18.3 red
circle 433 18.3 1.8 thin fill=pink
text 433 7.4 "7" center size=6.6
text 392 51.4 "Poisson" center bold size=7.2
:::

| Distribution | Kind | Formula | Mean | Variance | Use |
|---|---|---|---|---|---|
| **Normal** | Continuous | f(x) = (1/(σ√(2π))) · exp(−(x − μ)²/(2σ²)) | μ | σ² | Heights, marks, errors |
| **Uniform** | Continuous | f(x) = 1/(b − a) for a ≤ x ≤ b | (a + b)/2 | (b − a)²/12 | Every value is equally likely |
| **Exponential** | Continuous | f(x) = λ exp(−λx), x ≥ 0 | 1/λ | 1/λ² | Time until the next event |
| **Bernoulli** | Discrete | P(1) = p, P(0) = 1 − p | p | p(1 − p) | One trial, yes or no |
| **Binomial** | Discrete | P(k) = ^{n}C_{k} p^{k}(1 − p)^{n − k} | np | np(1 − p) | Number of successes in n trials |
| **Poisson** | Discrete | P(k) = e^{−λ}λ^{k}/k! | λ | λ | Number of events in a fixed time |

:::note Example 6 (Discrete and continuous probabilities)
**Question.** (a) A coin is thrown 5 times. Find P(3 heads). (b) On average 2 mails arrive per minute. Find P(no mail in one minute). (c) Marks are normal with μ = 60 and σ = 10. What share of the students has between 50 and 70?

**Solution.** (a) Binomial: 10 · (1/2)⁵ = **0.3125**. (b) Poisson with λ = 2: e^{−2} = **0.135**. (c) The limits are μ − σ and μ + σ, so about **68%**.
:::

## 2.3.4 Density estimation

We have a sample and want to know the density p(x) from which it comes.

**1. Parametric methods.** We assume a form, for example a normal density, and estimate its parameters.

**Maximum likelihood estimation (MLE).** The **likelihood** L(θ) = p(x₁|θ) · p(x₂|θ) · … · p(x_{N}|θ) tells how well the parameter θ explains the data. MLE takes the θ with the largest likelihood. In practice we maximise **log L**, because a sum is easier than a product. For the normal density the result is

$$ **μ = ⟦frac Σx // N⟧        σ² = ⟦frac Σ(x − μ)² // N⟧**

:::note Example 7 (MLE for a normal density)
**Question.** Find the MLE of μ and σ² for the sample 4, 5, 5, 6, 10.

**Solution.** μ = 30/5 = **6**. Squares of the deviations: 4, 1, 1, 0, 16. So σ² = 22/5 = **4.4**. Note: MLE divides by N, not by N − 1.
:::

**Gaussian mixture model (GMM) and EM algorithm.** Real data often have several peaks. Then the density is a **weighted sum of several normal densities**. We do not know which point belongs to which component: this is a **hidden variable**. The **EM algorithm** solves the problem by repetition:

1. Start with a guess for the means, variances and weights.
2. **E-step (expectation):** calculate for each point the probability that it belongs to each component.
3. **M-step (maximisation):** calculate new means, variances and weights, where each point counts with these probabilities.
4. Repeat steps 2 and 3 until the values hardly change.

**2. Non-parametric methods.** No form is assumed. The density near x is estimated from the points near x: **p(x) = k/(N · V)**, where k of the N points lie in a region with the volume V.

- **Parzen window:** fix the window size V and count k.
- **k-nearest neighbour (KNN) estimation:** fix k and make the window so large that it holds k points.

:::fig Two non-parametric estimates at x = 3
type: draw
size: 450 76
line 30 30 210 30 navy
line 30 28 30 32 navy
text 30 17.4 "0" center size=6.6
line 48 28 48 32 navy
text 48 17.4 "1" center size=6.6
line 66 28 66 32 navy
text 66 17.4 "2" center size=6.6
line 84 28 84 32 navy
text 84 17.4 "3" center size=6.6
line 102 28 102 32 navy
text 102 17.4 "4" center size=6.6
line 120 28 120 32 navy
text 120 17.4 "5" center size=6.6
line 138 28 138 32 navy
text 138 17.4 "6" center size=6.6
line 156 28 156 32 navy
text 156 17.4 "7" center size=6.6
line 174 28 174 32 navy
text 174 17.4 "8" center size=6.6
line 192 28 192 32 navy
text 192 17.4 "9" center size=6.6
line 210 28 210 32 navy
text 210 17.4 "10" center size=6.6
poly 57 34 111 34 111 58 57 58 thin fill=cream
circle 48 40 2.6 thin fill=pink
circle 66 40 2.6 thin fill=pink
circle 102 40 2.6 thin fill=pink
circle 120 40 2.6 thin fill=pink
circle 192 40 2.6 thin fill=pink
text 84 47.4 "h = 3" center size=7
text 84 63.4 "k = 2 points" center bold size=7
text 120 3.4 "(a) Parzen: fixed window" center bold size=7.2
line 250 30 430 30 navy
line 250 28 250 32 navy
text 250 17.4 "0" center size=6.6
line 268 28 268 32 navy
text 268 17.4 "1" center size=6.6
line 286 28 286 32 navy
text 286 17.4 "2" center size=6.6
line 304 28 304 32 navy
text 304 17.4 "3" center size=6.6
line 322 28 322 32 navy
text 322 17.4 "4" center size=6.6
line 340 28 340 32 navy
text 340 17.4 "5" center size=6.6
line 358 28 358 32 navy
text 358 17.4 "6" center size=6.6
line 376 28 376 32 navy
text 376 17.4 "7" center size=6.6
line 394 28 394 32 navy
text 394 17.4 "8" center size=6.6
line 412 28 412 32 navy
text 412 17.4 "9" center size=6.6
line 430 28 430 32 navy
text 430 17.4 "10" center size=6.6
poly 268 34 340 34 340 58 268 58 thin fill=green
circle 268 40 2.6 thin fill=pink
circle 286 40 2.6 thin fill=pink
circle 322 40 2.6 thin fill=pink
circle 340 40 2.6 thin fill=pink
circle 412 40 2.6 thin fill=pink
text 304 47.4 "k = 4 points" center bold size=7
text 304 63.4 "window grows until k fit in" center size=7
text 340 3.4 "(b) KNN: fixed number k" center bold size=7.2
:::

:::note Example 8 (Parzen window)
**Question.** Estimate the density at x = 3 from the points 1, 2, 4, 5, 9 with a window of the width h = 3.

**Solution.** The window goes from 1.5 to 4.5 and contains 2 and 4, so k = 2. p(3) = 2/(5 · 3) = **0.133**.
:::

# 2.4 Feature Engineering and Dimensionality Reduction

**Feature engineering** chooses or builds the best set of features (attributes) for the model. It has two parts:

- **Feature selection:** take a subset of the existing features.
- **Feature extraction (transformation):** make a few new features out of all old ones, for example with PCA.

**Why reduce the number of features?**

1. **Curse of dimensionality:** with many features the data are thinly spread, and much more data are needed.
2. Less memory and less time.
3. Simpler models with less overfitting.
4. Pictures in two or three dimensions become possible.

**A feature can be removed if it is**

- **irrelevant:** it does not help the prediction (roll number for the marks), or
- **redundant:** it says the same as another feature (age and year of birth).

## 2.4.1 Feature selection

| Method | Start | Step | Stop |
|---|---|---|---|
| **Stepwise forward selection** | Empty set | Add the best of the remaining features | No feature improves the result |
| **Stepwise backward elimination** | All features | Remove the worst feature | Removing makes the result worse |
| **Combined method** | Any | Add the best and remove the worst in each step | No change |

**Kinds of methods:** a **filter** rates each feature by a statistical measure (correlation, information gain). A **wrapper** trains the model with different subsets and takes the best one: slower, but better for this model. With d features there are 2^{d} subsets, so trying all is possible only for small d.

## 2.4.2 Principal Component Analysis (PCA)

**Idea.** PCA turns correlated features into a smaller set of **uncorrelated** features, the **principal components**. The first component points in the direction of the **largest variance**. The second one is perpendicular to it and has the largest remaining variance, and so on.

:::fig PCA turns the axes and keeps the direction with the largest variance
type: draw
size: 450 134
arrow 40 24 190 24 navy
arrow 40 24 40 120 navy
text 194 20.4 "x_{1}" left bold size=7.4
text 40 123.4 "x_{2}" center bold size=7.4
circle 71 36.2 1.8 thin fill=blue
circle 75 46.5 1.8 thin fill=blue
circle 77 44.6 1.8 thin fill=blue
circle 85.6 44.5 1.8 thin fill=blue
circle 91.3 47.4 1.8 thin fill=blue
circle 89.5 55 1.8 thin fill=blue
circle 92.9 58.9 1.8 thin fill=blue
circle 94.7 68.1 1.8 thin fill=blue
circle 99.5 64.7 1.8 thin fill=blue
circle 109.1 63.5 1.8 thin fill=blue
circle 102.7 74 1.8 thin fill=blue
circle 114.9 67.9 1.8 thin fill=blue
circle 119 76.7 1.8 thin fill=blue
circle 119 80.7 1.8 thin fill=blue
circle 121.4 81 1.8 thin fill=blue
circle 133.4 75.7 1.8 thin fill=blue
circle 130.2 91.9 1.8 thin fill=blue
circle 135 88.6 1.8 thin fill=blue
circle 138.3 93.2 1.8 thin fill=blue
circle 149.6 89.6 1.8 thin fill=blue
circle 149.7 99.2 1.8 thin fill=blue
circle 151.2 103.8 1.8 thin fill=blue
arrow 112 70 163.2 105 red
arrow 112 70 97.3 91.5 green
text 168.2 104.4 "first component" left bold size=7.2
text 93.3 94.9 "second component" center bold size=7.2
text 112 3.4 "(a) data with two features" center bold size=7.2
line 296 60 436 60 navy
circle 305.2 60 1.9 thin fill=pink
circle 315.6 60 1.9 thin fill=pink
circle 316.3 60 1.9 thin fill=pink
circle 324.5 60 1.9 thin fill=pink
circle 331.7 60 1.9 thin fill=pink
circle 334.9 60 1.9 thin fill=pink
circle 340.7 60 1.9 thin fill=pink
circle 348.3 60 1.9 thin fill=pink
circle 350.7 60 1.9 thin fill=pink
circle 359.1 60 1.9 thin fill=pink
circle 359.8 60 1.9 thin fill=pink
circle 367.4 60 1.9 thin fill=pink
circle 377 60 1.9 thin fill=pink
circle 379.6 60 1.9 thin fill=pink
circle 382.1 60 1.9 thin fill=pink
circle 390 60 1.9 thin fill=pink
circle 397.5 60 1.9 thin fill=pink
circle 399.9 60 1.9 thin fill=pink
circle 406 60 1.9 thin fill=pink
circle 414.5 60 1.9 thin fill=pink
circle 420.7 60 1.9 thin fill=pink
circle 425.2 60 1.9 thin fill=pink
text 366 71.4 "one new feature y_{1}" center bold size=7.2
text 366 41.4 "most of the variance is kept" center size=7
text 366 3.4 "(b) after PCA" center bold size=7.2
arrow 236 60 284 60 navy
:::

**Algorithm:**

1. Write the data as vectors x and find the **mean vector m**.
2. Subtract the mean from every vector: x − m.
3. Find the **covariance matrix C**.
4. Find the **eigenvalues and eigenvectors** of C.
5. Sort the eigenvectors by their eigenvalues, largest first. Take the first k as the rows of the **transformation matrix A**.
6. Transform: **y = A(x − m)**.
7. The original data come back with **x = A^{T}y + m**. This is exact if all components with an eigenvalue other than zero are kept.

**How many components?** Use a **scree plot** (eigenvalues in order) and stop at the bend, or keep so many that 90% to 95% of the variance remains.

$$ **share of component i = ⟦frac λ_{i} // λ_{1} + λ_{2} + … + λ_{n}⟧**

:::note Example 9 (PCA for two points)
**Question.** Apply PCA to the points (2, 6) and (1, 7) and show that PCA works.

**Solution.** **Step 1.** Mean vector m = (1.5, 6.5).

**Step 2.** x₁ − m = (0.5, −0.5), x₂ − m = (−0.5, 0.5).

**Step 3.** Covariance matrix with N − 1 = 1:

$$ C = ⟦0.25 & −0.25; −0.25 & 0.25⟧ + ⟦0.25 & −0.25; −0.25 & 0.25⟧ = ⟦0.5 & −0.5; −0.5 & 0.5⟧

**Step 4.** det(C − λI) = (0.5 − λ)² − 0.25 = λ² − λ = 0, so **λ₁ = 1** and **λ₂ = 0**.

For λ₁ = 1: −0.5a − 0.5b = 0, so b = −a. Unit vector **e₁ = (1/√2, −1/√2)**. For λ₂ = 0: a = b, **e₂ = (1/√2, 1/√2)**.

**Step 5.** All the variance (100%) lies in the first component, so A = e₁ as a row.

**Step 6.** y₁ = (0.5 + 0.5)/√2 = **0.707** and y₂ = (−0.5 − 0.5)/√2 = **−0.707**. Two numbers per point have become one.

**Step 7 (PCA works).** x = e₁ · y + m:

- first point: 0.707 · (0.707, −0.707) + (1.5, 6.5) = (0.5, −0.5) + (1.5, 6.5) = **(2, 6)**
- second point: −0.707 · (0.707, −0.707) + (1.5, 6.5) = **(1, 7)**

The original points come back without any loss. (With division by N = 2 the eigenvalues are 0.5 and 0; the eigenvectors and all further results stay the same.)
:::

:::note Example 10 (PCA for six points)
**Question.** Reduce (2, 1), (3, 5), (4, 3), (5, 6), (6, 7), (7, 8) to one dimension.

**Solution.** Mean vector: (27/6, 30/6) = (4.5, 5).

Σ(x − 4.5)² = 17.5, Σ(y − 5)² = 34, Σ(x − 4.5)(y − 5) = 22. Divide by 5:

$$ C = ⟦3.5 & 4.4; 4.4 & 6.8⟧

λ² − 10.3λ + (3.5 · 6.8 − 4.4²) = λ² − 10.3λ + 4.44 = 0, so λ₁ = **9.849** and λ₂ = **0.451**.

Eigenvector for λ₁: (3.5 − 9.849)a + 4.4b = 0, so b = 1.443a. Unit vector e₁ = **(0.570, 0.822)**.

Share of the variance: 9.849/10.3 = **95.6%**. So one component is enough.

New values y = 0.570(x − 4.5) + 0.822(y − 5): **−4.71, −0.85, −1.93, 1.11, 2.50, 3.89**.
:::

**Advantages:** removes correlation and noise, reduces memory and time, allows pictures. **Limits:** only linear relations, the new features have no clear meaning, the data must be scaled first, labels are not used.

## 2.4.3 Linear Discriminant Analysis (LDA)

LDA also finds a new direction, but it **uses the class labels**. It looks for the direction in which the classes are **best separated**: the class means are far apart, and the points of one class lie close together.

$$ **J(w) = ⟦frac w^{T} S_{B} w // w^{T} S_{W} w⟧**

- **S_{B}**: scatter **between** the classes, (m₁ − m₂)(m₁ − m₂)^{T} for two classes.
- **S_{W}**: scatter **within** the classes, the sum of (x − m_{i})(x − m_{i})^{T} over all points and both classes.
- **Best direction for two classes: w = S_{W}^{−1}(m₁ − m₂).**

:::fig LDA: direction w and the limit that separates the two classes
type: draw
size: 450 150
arrow 150 26 282.3 26 navy
arrow 150 26 150 143.6 navy
text 286.3 22.4 "x_{1}" left bold size=7.4
text 150 147 "x_{2}" center bold size=7.4
circle 192 36.5 2.4 thin fill=blue
circle 171 68 2.4 thin fill=blue
circle 171 57.5 2.4 thin fill=blue
circle 181.5 89 2.4 thin fill=blue
circle 192 68 2.4 thin fill=blue
circle 244.5 131 2.4 thin fill=pink
circle 213 110 2.4 thin fill=pink
circle 244.5 78.5 2.4 thin fill=pink
circle 234 99.5 2.4 thin fill=pink
circle 255 110 2.4 thin fill=pink
line 234.2 27.7 186.4 139.8 dash
text 188.4 142.2 "limit" center size=7
arrow 300 40 342.3 58.1 green
text 330 35.4 "w = (0.920, 0.393)" left bold size=7.2
text 146 77.4 "class 1" right bold size=7.2
text 290 101.4 "class 2" left bold size=7.2
:::

:::note Example 11 (LDA for two classes)
**Question.** Class 1: (4, 1), (2, 4), (2, 3), (3, 6), (4, 4). Class 2: (9, 10), (6, 8), (9, 5), (8, 7), (10, 8). Find the LDA direction.

**Solution.** Means: m₁ = (3, 3.6), m₂ = (8.4, 7.6).

$$ S_{W} = ⟦4 & −2; −2 & 13.2⟧ + ⟦9.2 & −0.2; −0.2 & 13.2⟧ = ⟦13.2 & −2.2; −2.2 & 26.4⟧

det S_{W} = 13.2 · 26.4 − 2.2² = 343.64. With m₂ − m₁ = (5.4, 4):

w = (26.4 · 5.4 + 2.2 · 4, 2.2 · 5.4 + 13.2 · 4)/343.64 = (0.440, 0.188). Unit vector: **(0.920, 0.393)**.

Projected values of class 1: 4.07, 3.41, 3.02, 5.12, 5.25. Class 2: 12.21, 8.66, 10.25, 10.11, 12.34. The classes do not overlap. The middle of the projected means, 7.44, is a good limit.
:::

| Point | PCA | LDA |
|---|---|---|
| Learning | Unsupervised, no labels | Supervised, needs labels |
| Aim | Largest variance | Best separation of the classes |
| Number of new features | Up to the number of features | At most (number of classes − 1) |
| Matrix | Covariance matrix | S_{W}^{−1}S_{B} |

## 2.4.4 Singular Value Decomposition (SVD)

Every matrix A (also if it is not square) can be written as **A = USV^{T}**:

- **U:** orthonormal eigenvectors of **AA^{T}** (columns)
- **V:** orthonormal eigenvectors of **A^{T}A** (columns)
- **S:** diagonal matrix with the **singular values** σ = √λ, largest first

If only the first k singular values are kept, we get the best approximation with the rank k. Uses: compression of pictures, search in documents, recommendation, and a stable way to calculate PCA.

:::note Example 12 (SVD)
**Question.** Find the SVD of the matrix A with the rows (3, 0) and (4, 5).

**Solution.** A^{T}A has the rows (25, 20) and (20, 25). Eigenvalues: 45 and 5. Singular values: σ₁ = √45 = **6.708**, σ₂ = √5 = **2.236**.

Eigenvectors: v₁ = (1, 1)/√2, v₂ = (1, −1)/√2. Then u = Av/σ:

u₁ = (3, 9)/(√2 · √45) = **(1, 3)/√10**, u₂ = (3, −1)/(√2 · √5) = **(3, −1)/√10**.

$$ A = ⟦frac 1 // √10⟧ ⟦1 & 3; 3 & −1⟧ ⟦√45 & 0; 0 & √5⟧ ⟦1 & 1; 1 & −1⟧ ⟦frac 1 // √2⟧
:::

# 2.5 Basic Learning Theory: Design of a Learning System

Before a learning program is written, some choices must be made. They are shown with a program that learns to play **chess** (or checkers).

:::fig Steps in the design of a learning system
type: draw
size: 450 48
poly 8 11 84 11 84 41 8 41 thin fill=blue
text 46 27.7 "Training" center bold size=7.3
text 46 19.1 "experience" center bold size=7.3
arrow 84 26 98 26 navy
poly 98 11 174 11 174 41 98 41 thin fill=cream
text 136 27.7 "Target" center bold size=7.3
text 136 19.1 "function" center bold size=7.3
arrow 174 26 188 26 navy
poly 188 11 264 11 264 41 188 41 thin fill=green
text 226 23.4 "Representation" center bold size=7.3
arrow 264 26 278 26 navy
poly 278 11 354 11 354 41 278 41 thin fill=pink
text 316 27.7 "Learning" center bold size=7.3
text 316 19.1 "algorithm" center bold size=7.3
arrow 354 26 368 26 navy
poly 368 11 444 11 444 41 368 41 thin fill=grey
text 406 27.7 "Final" center bold size=7.3
text 406 19.1 "design" center bold size=7.3
:::

**Step 1: Choose the training experience.**

- **Direct or indirect feedback:** direct = for each board the right move is given. Indirect = only the moves of a whole game and its end (won, lost) are known. Then it is hard to say which move was good or bad: the **credit assignment** problem.
- **Who chooses the examples?** A teacher, the learner itself, or both together. In self-play no teacher is needed.
- **Are the examples typical?** The training boards should be like the boards of the real games. Otherwise the program is weak in the real test.

**Step 2: Choose the target function.** What should be learned? **ChooseMove: B → M** gives the best move for a board, but it is hard to learn. Easier is **V: B → R**, which gives a **score** to each board b:

- V(b) = 100 if b is a final board that is won, −100 if it is lost, 0 if it is a draw
- otherwise V(b) = V(b'), where b' is the best final board that can be reached from b with best play

The program plays the move that leads to the board with the highest score.

**Step 3: Choose the representation of the target function.** For example a linear function of board features:

$$ **V^(b) = w_{0} + w_{1}x_{1} + w_{2}x_{2} + … + w_{n}x_{n}**

with x₁ = number of own pieces, x₂ = number of pieces of the opponent, x₃ = own kings, and so on.

**Step 4: Choose an algorithm for the weights.** The training value of a board is estimated from the board after the next own move: **V_{train}(b) = V^(Successor(b))**. The **LMS rule** (least mean squares) corrects every weight a little:

$$ **w_{i} ← w_{i} + η · (V_{train}(b) − V^(b)) · x_{i}**

η is a small number, the **learning rate**. If the value is too low, the weights of the active features go up. If the error is 0, nothing changes.

:::note Example 13 (One step of the LMS rule)
**Question.** w₀ = 1, w₁ = 2, w₂ = −1, x₁ = 3, x₂ = 2, V_{train} = 9, η = 0.05. Find the new weights.

**Solution.** V^ = 1 + 2·3 − 1·2 = 5, error = 9 − 5 = 4, η · error = 0.2.

w₀ = 1 + 0.2 = **1.2**, w₁ = 2 + 0.2·3 = **2.6**, w₂ = −1 + 0.2·2 = **−0.6**.

New value: 1.2 + 7.8 − 1.2 = **7.8**. It is nearer to 9.
:::

**Final design: four modules that work in a cycle.**

:::fig Final design of the learning system
type: draw
size: 450 126
poly 170 98 280 98 280 122 170 122 thin fill=blue
text 225 107.3 "Experiment generator" center bold size=7.6
poly 322 52 418 52 418 76 322 76 thin fill=cream
text 370 61.3 "Performance system" center bold size=7.4
poly 177 6 273 6 273 30 177 30 thin fill=green
text 225 15.3 "Critic" center bold size=7.6
poly 32 52 128 52 128 76 32 76 thin fill=pink
text 80 61.3 "Generalizer" center bold size=7.6
arrow 280 106 352 76 navy
arrow 352 52 273 22 navy
arrow 177 22 98 52 navy
arrow 98 76 170 106 navy
text 330 97.4 "new problem (start board)" left size=7
text 330 25.4 "moves of the game" left size=7
text 120 25.4 "training examples" right size=7
text 120 97.4 "learned function V^" right size=7
:::

- **Performance system:** plays the game with the learned function; output: the moves of the game.
- **Critic:** takes the game and makes training examples (board, V_{train}).
- **Generalizer:** learns a new function from the examples.
- **Experiment generator:** makes a new problem (a start board) that helps the learning.

# 2.6 Introduction to Concept Learning

**Concept learning** finds the general description of a class from positive and negative examples. It learns a **yes/no function** c(x). Example: the concept "a day on which the person enjoys the sport".

**Representation of a hypothesis.** A hypothesis h is a list of conditions, one for each attribute:

- a **value**, for example "Warm": only this value is accepted,
- **?** : every value is accepted,
- **∅** : no value is accepted.

Example: ⟨Sunny, ?, ?, Strong, ?, ?⟩ says: the person enjoys the sport on sunny days with strong wind.

- **Most general hypothesis:** ⟨?, ?, ?, ?, ?, ?⟩, always yes. **Most specific hypothesis:** ⟨∅, ∅, ∅, ∅, ∅, ∅⟩, always no.

**Hypothesis space.** All hypotheses that can be written. Learning is a **search** in this space for the hypothesis that fits the examples.

:::note Example 14 (Size of the spaces)
**Question.** Sky has 3 values, the other five attributes (Temp, Humidity, Wind, Water, Forecast) have 2 values each. How many instances and hypotheses are there?

**Solution.** Instances: 3 · 2⁵ = **96**. Written forms with ? and ∅: 5 · 4⁵ = **5120**. All forms with an ∅ mean the same (always no), so there are 1 + 4 · 3⁵ = **973** different hypotheses.
:::

**General-to-specific order.** h₁ is **more general** than h₂ if every instance that satisfies h₂ also satisfies h₁. ⟨Sunny, ?, ?⟩ is more general than ⟨Sunny, Warm, ?⟩.

- **Generalisation** (specific to general): replace a value by ? when a positive example does not fit.
- **Specialisation** (general to specific): replace a ? by a value when a negative example is accepted wrongly.

**Inductive learning hypothesis:** a hypothesis that fits a large number of training examples well will also fit new examples well.

## 2.6.1 Find-S algorithm

It finds the **most specific** hypothesis that fits all positive examples.

1. Start with h = ⟨∅, ∅, …, ∅⟩.
2. For each **positive** example: for each attribute, if the value does not agree with h, replace it by the next more general condition (first the value itself, then ?).
3. **Negative** examples are ignored.
4. Output h.

**Training data (Enjoy Sport):**

| Day | Sky | Temp | Humidity | Wind | Water | Forecast | Enjoy |
|---|---|---|---|---|---|---|---|
| 1 | Sunny | Warm | Normal | Strong | Warm | Same | Yes |
| 2 | Sunny | Warm | High | Strong | Warm | Same | Yes |
| 3 | Rainy | Cold | High | Strong | Warm | Change | No |
| 4 | Sunny | Warm | High | Strong | Cool | Change | Yes |

:::note Example 15 (Find-S)
**Question.** Apply Find-S to the table.

**Solution.**

- h₀ = ⟨∅, ∅, ∅, ∅, ∅, ∅⟩
- Day 1 (yes): h₁ = ⟨Sunny, Warm, Normal, Strong, Warm, Same⟩
- Day 2 (yes): Humidity is different. h₂ = ⟨Sunny, Warm, ?, Strong, Warm, Same⟩
- Day 3 (no): ignored. h₃ = h₂
- Day 4 (yes): Water and Forecast are different. **h₄ = ⟨Sunny, Warm, ?, Strong, ?, ?⟩**
:::

**Limits of Find-S:** it gives only one hypothesis and does not say whether others also fit. It ignores negative examples, so it does not notice wrong data. It is not clear why the most specific hypothesis should be the best.

## 2.6.2 Version space and candidate elimination

A hypothesis is **consistent** if it gives the right answer for every training example. The **version space** is the set of **all** hypotheses that are consistent with the training data.

**List-Then-Eliminate:** write down all hypotheses and delete every one that is wrong for an example. Correct, but possible only for very small spaces.

**Candidate elimination** describes the version space only by its two borders:

- **S:** the most specific consistent hypotheses
- **G:** the most general consistent hypotheses

**Algorithm:** start with G = {⟨?, …, ?⟩} and S = {⟨∅, …, ∅⟩}. For each example d:

- **d is positive:** remove from G every hypothesis that rejects d. Generalise S as little as possible until it accepts d.
- **d is negative:** remove from S every hypothesis that accepts d. Specialise every member of G that accepts d as little as possible, so that it rejects d. Keep only members that are more general than S.

:::note Example 16 (Candidate elimination)
**Question.** Apply the candidate elimination algorithm to the table of Enjoy Sport.

**Solution.** S₀ = {⟨∅, ∅, ∅, ∅, ∅, ∅⟩}, G₀ = {⟨?, ?, ?, ?, ?, ?⟩}

**Day 1, yes:** S₁ = {⟨Sunny, Warm, Normal, Strong, Warm, Same⟩}, G₁ = G₀

**Day 2, yes:** S₂ = {⟨Sunny, Warm, ?, Strong, Warm, Same⟩}, G₂ = G₀

**Day 3, no** (Rainy, Cold, High, Strong, Warm, Change): S₃ = S₂. G₂ accepts the day, so it must be specialised. Only values of S₂ that differ from the day can be used: Sunny, Warm (Temp) and Same.

G₃ = {⟨Sunny, ?, ?, ?, ?, ?⟩, ⟨?, Warm, ?, ?, ?, ?⟩, ⟨?, ?, ?, ?, ?, Same⟩}

Wind = Strong and Water = Warm cannot be used, because they also accept the day. Humidity has already a ? in S₂.

**Day 4, yes** (Sunny, Warm, High, Strong, Cool, Change): S₄ = {⟨Sunny, Warm, ?, Strong, ?, ?⟩}. The member with Same rejects this day, so it is removed from G.

**G₄ = {⟨Sunny, ?, ?, ?, ?, ?⟩, ⟨?, Warm, ?, ?, ?, ?⟩}**

Between S₄ and G₄ lie three more hypotheses. The version space has **6** members; they are shown in the figure.
:::

:::fig Version space of Enjoy Sport: six hypotheses between S and G
type: draw
size: 450 118
poly 130 10 320 10 320 26 130 26 thin fill=green
text 225 15.5 "S: ⟨Sunny, Warm, ?, Strong, ?, ?⟩" center size=7
poly 18 52 146 52 146 68 18 68 thin fill=white
text 82 57.5 "⟨Sunny, ?, ?, Strong, ?, ?⟩" center size=7
poly 161 52 289 52 289 68 161 68 thin fill=white
text 225 57.5 "⟨Sunny, Warm, ?, ?, ?, ?⟩" center size=7
poly 304 52 432 52 432 68 304 68 thin fill=white
text 368 57.5 "⟨?, Warm, ?, Strong, ?, ?⟩" center size=7
poly 76 96 204 96 204 112 76 112 thin fill=blue
text 140 101.5 "⟨Sunny, ?, ?, ?, ?, ?⟩" center size=7
poly 246 96 374 96 374 112 246 112 thin fill=blue
text 310 101.5 "⟨?, Warm, ?, ?, ?, ?⟩" center size=7
text 66 101.4 "G:" right bold size=8
line 180 26 96 52 navy
line 225 26 225 52 navy
line 270 26 354 52 navy
line 90 68 130 96 navy
line 215 68 160 96 navy
line 235 68 292 96 navy
line 360 68 322 96 navy
text 440 101.4 "general" right italic size=7
text 440 15.4 "specific" right italic size=7
:::

**Use for new days:** if all members say yes (enough: S accepts), the answer is sure: yes. If all members of G reject, the answer is sure: no. Otherwise the members vote. A good next question for the teacher is a day that half of the members accept.

:::note Example 17 (Candidate elimination that ends with one hypothesis)
**Question.** Learn the concept "good phone".

| No. | Camera | Battery | Price | Colour | Good |
|---|---|---|---|---|---|
| 1 | Good | Long | Low | Black | Yes |
| 2 | Good | Long | High | White | Yes |
| 3 | Poor | Long | Low | Black | No |
| 4 | Good | Short | Low | White | No |

**Solution.**

- No. 1: S = {⟨Good, Long, Low, Black⟩}, G = {⟨?, ?, ?, ?⟩}
- No. 2: S = {⟨Good, Long, ?, ?⟩}, G = {⟨?, ?, ?, ?⟩}
- No. 3 (no): Battery Long also fits this phone, only Camera helps: G = {⟨Good, ?, ?, ?⟩}
- No. 4 (no): ⟨Good, ?, ?, ?⟩ accepts it, so add Battery: G = {⟨Good, Long, ?, ?⟩}

Now **S = G = ⟨Good, Long, ?, ?⟩**. The algorithm has **converged**: a good phone has a good camera and a long battery life.
:::

**Limits:** the data must be free of errors (one wrong label can make the version space empty), and the concept must be in the hypothesis space. "Sunny **or** Cloudy" cannot be written with these lists.

# 2.7 Modelling in Machine Learning

**Modelling** means: train a model with an algorithm, choose its parameters and check how well it works with new data.

- **Parameters** are learned from the data, for example the weights.
- **Hyperparameters** are chosen by the user, for example k in k-NN.

**Model selection** chooses the best of several models. **Model evaluation** measures how good the chosen model is with unseen data. For both we need data that were not used for training.

## 2.7.1 Resampling methods

:::fig Resampling methods
type: draw
size: 450 112
poly 14 84 126 84 126 100 14 100 thin fill=blue
text 70 89.4 "training 70%" center size=7.2
poly 126 84 174 84 174 100 126 100 thin fill=pink
text 150 89.4 "test 30%" center size=7.2
text 94 71.4 "(a) holdout" center bold size=7.2
poly 240 93 284 93 284 107 240 107 thin fill=pink
text 262 97.6 "test" center size=6.8
poly 284 93 328 93 328 107 284 107 thin fill=blue
text 306 97.6 "train" center size=6.8
poly 328 93 372 93 372 107 328 107 thin fill=blue
text 350 97.6 "train" center size=6.8
poly 372 93 416 93 416 107 372 107 thin fill=blue
text 394 97.6 "train" center size=6.8
text 444 97.4 "E_{1}" right size=7
poly 240 75 284 75 284 89 240 89 thin fill=blue
text 262 79.6 "train" center size=6.8
poly 284 75 328 75 328 89 284 89 thin fill=pink
text 306 79.6 "test" center size=6.8
poly 328 75 372 75 372 89 328 89 thin fill=blue
text 350 79.6 "train" center size=6.8
poly 372 75 416 75 416 89 372 89 thin fill=blue
text 394 79.6 "train" center size=6.8
text 444 79.4 "E_{2}" right size=7
poly 240 57 284 57 284 71 240 71 thin fill=blue
text 262 61.6 "train" center size=6.8
poly 284 57 328 57 328 71 284 71 thin fill=blue
text 306 61.6 "train" center size=6.8
poly 328 57 372 57 372 71 328 71 thin fill=pink
text 350 61.6 "test" center size=6.8
poly 372 57 416 57 416 71 372 71 thin fill=blue
text 394 61.6 "train" center size=6.8
text 444 61.4 "E_{3}" right size=7
poly 240 39 284 39 284 53 240 53 thin fill=blue
text 262 43.6 "train" center size=6.8
poly 284 39 328 39 328 53 284 53 thin fill=blue
text 306 43.6 "train" center size=6.8
poly 328 39 372 39 372 53 328 53 thin fill=blue
text 350 43.6 "train" center size=6.8
poly 372 39 416 39 416 53 372 53 thin fill=pink
text 394 43.6 "test" center size=6.8
text 444 43.4 "E_{4}" right size=7
text 330 25.4 "(b) 4-fold cross-validation: error = mean of E_{1} to E_{4}" center bold size=7.2
poly 13 51 31 51 31 61 13 61 thin fill=pink
poly 31 51 49 51 49 61 31 61 thin fill=blue
poly 49 51 67 51 67 61 49 61 thin fill=blue
poly 67 51 85 51 85 61 67 61 thin fill=blue
poly 85 51 103 51 103 61 85 61 thin fill=blue
poly 103 51 121 51 121 61 103 61 thin fill=blue
poly 121 51 139 51 139 61 121 61 thin fill=blue
poly 139 51 157 51 157 61 139 61 thin fill=blue
poly 13 39 31 39 31 49 13 49 thin fill=blue
poly 31 39 49 39 49 49 31 49 thin fill=pink
poly 49 39 67 39 67 49 49 49 thin fill=blue
poly 67 39 85 39 85 49 67 49 thin fill=blue
poly 85 39 103 39 103 49 85 49 thin fill=blue
poly 103 39 121 39 121 49 103 49 thin fill=blue
poly 121 39 139 39 139 49 121 49 thin fill=blue
poly 139 39 157 39 157 49 139 49 thin fill=blue
poly 13 27 31 27 31 37 13 37 thin fill=blue
poly 31 27 49 27 49 37 31 37 thin fill=blue
poly 49 27 67 27 67 37 49 37 thin fill=pink
poly 67 27 85 27 85 37 67 37 thin fill=blue
poly 85 27 103 27 103 37 85 37 thin fill=blue
poly 103 27 121 27 121 37 103 37 thin fill=blue
poly 121 27 139 27 139 37 121 37 thin fill=blue
poly 139 27 157 27 157 37 139 37 thin fill=blue
text 86 13.4 "(c) leave-one-out" center bold size=7.2
:::

| Method | How it works | Remark |
|---|---|---|
| **Holdout** | Split once, for example 70% training and 30% test | Fast; result depends on the split |
| **Random subsampling** | Repeat the holdout several times and take the mean | Better; some records may never be tested |
| **k-fold cross-validation** | Divide into k parts. Each part is the test set once, the others train. Result = mean of k values | Usual: k = 5 or 10 |
| **Stratified k-fold** | Each part has the same share of the classes as the whole data | Good for unequal classes |
| **Leave-one-out (LOOCV)** | k = N: one record is the test set | Nearly no bias, but N trainings |

## 2.7.2 Measures for a classifier

The **confusion matrix** compares the true class with the predicted class.

:::fig Confusion matrix for two classes
type: draw
size: 450 104
poly 152 61 248 61 248 87 152 87 thin fill=green
text 200 75.7 "TP" center bold size=7.2
text 200 67.1 "true positive" center bold size=7.2
poly 248 61 344 61 344 87 248 87 thin fill=pink
text 296 75.7 "FN" center bold size=7.2
text 296 67.1 "false negative" center bold size=7.2
poly 152 35 248 35 248 61 152 61 thin fill=pink
text 200 49.7 "FP" center bold size=7.2
text 200 41.1 "false positive" center bold size=7.2
poly 248 35 344 35 344 61 248 61 thin fill=green
text 296 49.7 "TN" center bold size=7.2
text 296 41.1 "true negative" center bold size=7.2
text 200 91.4 "predicted: yes" center size=7.2
text 296 91.4 "predicted: no" center size=7.2
text 146 71.4 "really: yes" right size=7.2
text 146 45.4 "really: no" right size=7.2
:::

| Measure | Formula | Meaning |
|---|---|---|
| **Accuracy** | (TP + TN)/(all) | Share of right answers |
| **Error rate** | 1 − accuracy | Share of wrong answers |
| **Precision** | TP/(TP + FP) | How many of the predicted positives are right? |
| **Recall (sensitivity)** | TP/(TP + FN) | How many of the real positives are found? |
| **Specificity** | TN/(TN + FP) | How many of the real negatives are found? |
| **F1 score** | 2 · precision · recall/(precision + recall) | One number for both |

:::note Example 18 (Confusion matrix)
**Question.** A test for a disease gives TP = 45, FN = 5, FP = 10, TN = 40. Find all measures.

**Solution.** Accuracy = 85/100 = **0.85**, error rate = **0.15**. Precision = 45/55 = **0.818**. Recall = 45/50 = **0.90**. Specificity = 40/50 = **0.80**. F1 = 2 · 0.818 · 0.9/(0.818 + 0.9) = **0.857**.

For a disease the recall is most important: a missed patient (FN) is worse than a false alarm (FP).
:::

**ROC curve and AUC.** A classifier often gives a score, and a limit decides between yes and no. The **ROC curve** draws the true positive rate (recall) against the false positive rate (1 − specificity) for all limits. A good curve goes near the corner at the top left. The **area under the curve (AUC)** is 1 for a perfect classifier and 0.5 for guessing.

:::fig ROC curve of the example
type: draw
size: 450 146
poly 170 24 170 56 170 88 202 88 202 120 234 120 266 120 266 24 thin fill=cream
arrow 170 24 282 24 navy
arrow 170 24 170 132 navy
pline 170.0 24.0 170.0 56.0 170.0 88.0 202.0 88.0 202.0 120.0 234.0 120.0 266.0 120.0 red
circle 170 24 2.2 thin fill=pink
circle 170 56 2.2 thin fill=pink
circle 170 88 2.2 thin fill=pink
circle 202 88 2.2 thin fill=pink
circle 202 120 2.2 thin fill=pink
circle 234 120 2.2 thin fill=pink
circle 266 120 2.2 thin fill=pink
line 170 24 266 120 dash
text 286 20.4 "false positive rate" left bold size=7
text 170 136.4 "true positive rate" center bold size=7
text 235.3 40.6 "AUC = 0.889" center bold size=7.2
text 274 79.4 "dashed line: guessing, AUC = 0.5" left size=7
text 202 12.4 "1/3" center size=6.4
text 165 53.4 "1/3" right size=6.4
text 234 12.4 "2/3" center size=6.4
text 165 85.4 "2/3" right size=6.4
text 266 12.4 "1" center size=6.4
text 165 117.4 "1" right size=6.4
:::

:::note Example 19 (ROC curve and AUC)
**Question.** Six records are sorted by their score, highest first. Their true classes are P, P, N, P, N, N. Draw the ROC curve and find the AUC.

**Solution.** Start at (0, 0). Every P goes up by 1/3, every N goes to the right by 1/3: (0, 1/3), (0, 2/3), (1/3, 2/3), (1/3, 1), (2/3, 1), (1, 1).

Area = 1/3 · 2/3 + 2/3 · 1 = 2/9 + 6/9 = **8/9 = 0.889**.
:::

**Measures for regression:** mean absolute error (MAE), mean squared error (MSE), root mean squared error (RMSE) and R². They are used in Module 3.

## 2.7.3 Scoring methods

More complex models always fit the training data better. Scores give a penalty for complexity; the **smallest** score wins (k parameters, N records, L likelihood):

- **AIC** = 2k − 2 ln L
- **BIC** = k ln N − 2 ln L (stronger penalty for large N)
- **Minimum description length (MDL):** choose the model h for which L(h) + L(D|h) is smallest: bits for the model plus bits for the data that the model does not explain. It is a form of **Occam's razor**: of two equally good models take the simpler one.

:::note Common mistakes in this module
- Saying that correlation 0 means "no relation". It means no linear relation.
- Forgetting to subtract the mean before PCA.
- Taking eigenvectors that are not of length 1.
- Sorting the eigenvalues in the wrong order. The largest one is the first component.
- Mixing up PCA and LDA. LDA needs class labels.
- Changing h in Find-S for a negative example. Find-S ignores it.
- Specialising G with a value that also fits the negative example.
- Keeping members in G that are not more general than S.
- Testing the model with the training data.
- Using only the accuracy for very unequal classes. A model that always says "healthy" can have 99%.
:::

# 2.8 Practice (with answers)

:::panel
1. Find the population covariance of x = 1, 2, 3 and y = 2, 4, 6. **Answer:** 4/3
2. What is the correlation of these data? **Answer:** 1
3. The eigenvalues of a covariance matrix are 6, 3 and 1. Which share has the first component? **Answer:** 60%
4. Find the eigenvalues of the matrix with the rows (4, 1) and (1, 4). **Answer:** 5 and 3
5. A matrix A^{T}A has the eigenvalues 16 and 9. Singular values of A? **Answer:** 4 and 3
6. Four attributes with 2 values each: how many semantically different hypotheses are there? **Answer:** 1 + 3⁴ = 82
7. Find-S: positive examples (Red, Round, Small) and (Red, Oval, Small). Result? **Answer:** ⟨Red, ?, Small⟩
8. TP = 30, FP = 10, FN = 20, TN = 40. Precision and recall? **Answer:** 0.75 and 0.60
9. How many trainings needs LOOCV with 50 records? **Answer:** 50
10. V_{train} = 20, V^ = 15, η = 0.1, x₁ = 4, w₁ = 0.5. New w₁? **Answer:** 2.5
11. A window of width 2 contains 3 of 10 points. Parzen estimate? **Answer:** 0.15
:::

# Quick Revision

:::panel
- Covariance: direction of the relation. Correlation r = cov/(σ_{x}σ_{y}), from −1 to +1.
- Mean vector and covariance matrix describe multivariate data; heatmap and pair plot show them.
- Decompositions: A = QΛQ^{−1}, A = LU, A = USV^{T}.
- Distributions: normal, uniform, exponential (continuous); Bernoulli, binomial, Poisson (discrete).
- MLE: parameter with the largest likelihood. EM: E-step and M-step for hidden variables.
- p(x) = k/(N·V): Parzen window fixes V, KNN fixes k.
- Forward selection adds features, backward elimination removes them.
- PCA: mean, centre, covariance, eigenvectors, y = A(x − m), x = A^{T}y + m.
- LDA: w = S_{W}^{−1}(m₁ − m₂), uses labels.
- Design of a learning system: experience, target function, representation, algorithm (LMS).
- Find-S: most specific hypothesis, positive examples only.
- Candidate elimination: positive example generalises S, negative example specialises G.
- Validation: holdout, k-fold, stratified, leave-one-out. Measures: accuracy, precision, recall, F1, ROC, AUC.
:::

# 2.9 Important Exam Questions

:::panel
1. Explain bivariate analysis. Find the covariance and the correlation of given data.
2. What is multivariate data? Explain the mean vector, the covariance matrix, the heatmap and the pair plot.
3. Solve a linear system with Gaussian elimination. Explain LU and eigen decomposition.
4. Explain continuous and discrete probability distributions.
5. Explain density estimation: maximum likelihood, Gaussian mixture with EM, Parzen window and KNN.
6. What is feature engineering? Explain forward selection and backward elimination.
7. Explain the PCA algorithm. Apply PCA to given points and show that PCA works.
8. Explain LDA. Compare PCA and LDA.
9. Explain singular value decomposition and find the SVD of a given matrix.
10. Design a learning system for a chess game with all steps and the final design.
11. Explain concept learning, hypothesis representation and hypothesis space.
12. Explain the Find-S algorithm with an example and its limits.
13. Define version space. Apply the candidate elimination algorithm to given data.
14. Explain the resampling methods: holdout, k-fold, stratified k-fold, leave-one-out.
15. Explain the confusion matrix, precision, recall, F1 score, ROC curve and AUC with an example.
:::
