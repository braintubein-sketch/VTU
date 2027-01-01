---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 3
title: Convex Optimization-1
syllabus: Local and global optima, convex sets and functions, separating hyperplanes, application of Hessian matrix in optimization, optimization using gradient descent, sequential search: 3-point search and Fibonacci search. (Texts: Deisenroth, Faisal and Ong, Mathematics for Machine Learning; Bubeck, Convex Optimization: Algorithms and Complexity) 
---

# 3.1 Optimization Problems

**Optimization** means: find the values of the variables for which a function becomes as small (or as large) as possible. The general problem is

**minimize f(x) subject to x in C**

- x = (x_{1}, …, x_{n}) are the **decision variables**.
- f is the **objective function** (cost, loss, error).
- C is the **feasible set**. If C = R^{n}, the problem is **unconstrained**.
- To maximize f is the same as to minimize −f.

| Kind of problem | Example |
|---|---|
| Unconstrained | Train a neural network: minimize the loss |
| Constrained | Largest area for a given length of fence |
| Convex | Least squares, logistic regression |
| Non-convex | Training of deep networks |

## 3.1.1 Local and global optima

- x* is a **global minimum** if f(x*) ≤ f(x) for **all** x in C.
- x* is a **local minimum** if f(x*) ≤ f(x) for all x in C **near** x*.
- For a maximum the sign is ≥. "Optimum" means minimum or maximum.

Every global minimum is also a local minimum, but not the other way round.

**First-order condition (necessary).** If f is differentiable and x* is a local optimum inside C, then **∇f(x*) = 0**. A point with ∇f = 0 is called a **stationary (critical) point**.

**Proof.** If ∇f(x*) ≠ 0, a small step in the direction −∇f makes f smaller and a small step in the direction +∇f makes f larger. So x* cannot be a local optimum.

**Second-order condition in one variable.** Let f′(x*) = 0.

| f″(x*) | Kind of point |
|---|---|
| > 0 | Local minimum |
| < 0 | Local maximum |
| = 0 | No decision; look at the sign of f′ on both sides |

:::fig Local and global optima of f(x) = 3x^{4} − 4x^{3} − 12x^{2} + 5
type: draw
size: 460 142.5
arrow 26 59.1 300 59.1 navy
arrow 150 9.1 150 127.1 navy
text 304 55.5 "x" left bold size=7.4
text 150 130.5 "f(x)" center bold size=7.4
pline 48.1 109 50.6 102.9 53.1 97.2 55.6 92.1 58.1 87.5 60.6 83.3 63.1 79.5 65.6 76.1 68.0 73.1 70.5 70.5 73.0 68.2 75.5 66.2 78.0 64.5 80.5 63.1 83.0 61.9 85.5 61 88.0 60.3 90.5 59.7 93.0 59.4 95.5 59.2 98.0 59.1 100.5 59.2 103.0 59.3 105.5 59.6 108.0 59.9 110.5 60.3 113.0 60.8 115.5 61.3 118.0 61.8 120.5 62.4 123.0 62.9 125.5 63.4 128.0 64 130.4 64.5 132.9 64.9 135.4 65.3 137.9 65.7 140.4 66 142.9 66.3 145.4 66.5 147.9 66.6 150.4 66.6 152.9 66.5 155.4 66.4 157.9 66.2 160.4 65.8 162.9 65.4 165.4 64.9 167.9 64.3 170.4 63.6 172.9 62.8 175.4 61.9 177.9 60.9 180.4 59.8 182.9 58.6 185.4 57.4 187.9 56 190.4 54.6 192.8 53.1 195.3 51.5 197.8 49.9 200.3 48.2 202.8 46.5 205.3 44.8 207.8 43 210.3 41.2 212.8 39.3 215.3 37.5 217.8 35.7 220.3 33.9 222.8 32.1 225.3 30.4 227.8 28.8 230.3 27.2 232.8 25.7 235.3 24.3 237.8 23 240.3 21.8 242.8 20.8 245.3 20 247.8 19.3 250.3 18.9 252.8 18.6 255.2 18.6 257.7 18.9 260.2 19.4 262.7 20.3 265.2 21.4 267.7 22.9 270.2 24.8 272.7 27.1 275.2 29.8 277.7 32.9 280.2 36.4 282.7 40.5 285.2 45.1 287.7 50.2 290.2 55.9 292.7 62.2 295.2 69.1 297.7 76.7 navy
circle 98 59.1 2.6 thin fill=navy
text 98 47.5 "local minimum (−1, 0)" center bold size=7
circle 150 66.6 2.6 thin fill=navy
text 156 74 "local maximum (0, 5)" left bold size=7
circle 254 18.6 2.6 thin fill=navy
text 254 7 "global minimum (2, −27)" center bold size=7
line 84 59.1 112 59.1 red
line 136 66.6 164 66.6 red
line 240 18.6 268 18.6 red
text 332 94.5 "At each optimum inside" left size=7.2
text 332 81.5 "the region the tangent" left size=7.2
text 332 68.5 "is horizontal: f′ = 0." left size=7.2
:::

:::note Example 1 (Local and global optima)
**Question.** Find all local optima of f(x) = 3x⁴ − 4x³ − 12x² + 5. Which one is global? What is the largest value for −2 ≤ x ≤ 3?

**Solution.** f′ = 12x³ − 12x² − 24x = 12x(x − 2)(x + 1) = 0 gives x = −1, 0, 2. f″ = 36x² − 24x − 24.

| x | f″(x) | f(x) | Kind |
|---|---|---|---|
| −1 | 36 | 0 | Local minimum |
| 0 | −24 | 5 | Local maximum |
| 2 | 72 | −27 | Local minimum, **global minimum** |

For −2 ≤ x ≤ 3 also check the ends: f(−2) = 37, f(3) = 32. So the largest value is **37 at x = −2**. Without limits there is no global maximum, because f → ∞.
:::

# 3.2 Convex Sets

A set C is **convex** if the whole line segment between any two of its points lies in C:

**x, y in C and 0 ≤ θ ≤ 1 ⇒ θx + (1 − θ)y is in C**

| Convex | Not convex |
|---|---|
| Line, plane, half-space a^{T}x ≤ b | Circle line (only the boundary) |
| Ball \|x − c\| ≤ r, ellipse with its inside | Ring, star, crescent |
| Triangle, rectangle, polyhedron | Union of two separate balls |
| R^{n}, a single point, the empty set | Integers |

**Properties:**

1. The **intersection** of convex sets is convex. The union need not be.
2. The image of a convex set under a linear mapping is convex.
3. The sum of two convex sets, C + D = {x + y}, is convex.

**Proof of 1.** Let x and y be in C ∩ D. Both are in C, so the segment is in C. Both are in D, so the segment is in D. So it is in C ∩ D.

The **convex hull** of a set S is the smallest convex set that contains S. For points in the plane it has the form of a rubber band around them.

:::fig Convex sets and sets that are not convex
type: draw
size: 460 119.6
pline 106.0 90.6 104.9 93.3 103.4 95.9 101.4 98.2 99.0 100.4 96.3 102.2 93.1 103.8 89.7 105.2 86.0 106.2 82.0 106.9 77.9 107.3 73.5 107.3 69.1 107.1 64.6 106.5 60.2 105.6 55.7 104.3 51.4 102.8 47.2 101.1 43.1 99 39.3 96.7 35.8 94.3 32.6 91.6 29.7 88.8 27.2 85.8 25.1 82.8 23.5 79.7 22.2 76.6 21.5 73.5 21.2 70.4 21.3 67.5 22.0 64.6 23.1 61.9 24.6 59.3 26.6 57 29.0 54.8 31.7 53 34.9 51.4 38.3 50 42.0 49 46.0 48.3 50.1 47.9 54.5 47.9 58.9 48.1 63.4 48.7 67.8 49.6 72.3 50.9 76.6 52.4 80.8 54.1 84.9 56.2 88.7 58.5 92.2 60.9 95.4 63.6 98.3 66.4 100.8 69.4 102.9 72.4 104.5 75.5 105.8 78.6 106.5 81.7 106.8 84.8 106.7 87.7 106.0 90.6 navy
line 34 69.6 94 87.6 red
circle 34 69.6 2.4 thin fill=navy
circle 94 87.6 2.4 thin fill=navy
text 64 25 "(a) convex: ellipse" center bold size=7.2
poly 150 47.6 210 47.6 226 85.6 188 111.6 142 89.6 thin fill=blue
line 156 85.6 208 57.6 red
circle 156 85.6 2.4 thin fill=navy
circle 208 57.6 2.4 thin fill=navy
text 184 25 "(b) convex: polygon" center bold size=7.2
poly 320.4 107.3 317.1 109.3 313.5 111 309.8 112.2 306 113.1 302.1 113.5 298.2 113.6 294.3 113.2 290.5 112.3 286.8 111.1 283.2 109.5 279.9 107.5 276.8 105.1 273.9 102.4 271.4 99.4 269.2 96.2 267.3 92.8 265.9 89.1 264.8 85.4 264.2 81.5 264 77.6 264.2 73.7 264.8 69.8 265.9 66.1 267.3 62.4 269.2 59 271.4 55.8 273.9 52.8 276.8 50.1 279.9 47.7 283.2 45.7 286.8 44.1 290.5 42.9 294.3 42 298.2 41.6 302.1 41.7 306 42.1 309.8 43 313.5 44.2 317.1 45.9 320.4 47.9 320.4 47.9 317.8 47.7 315.3 47.6 312.7 47.8 310.1 48.2 307.6 48.8 305.2 49.6 302.8 50.6 300.6 51.9 298.4 53.3 296.4 54.9 294.5 56.6 292.8 58.6 291.3 60.6 289.9 62.8 288.7 65.1 287.8 67.5 287 70 286.4 72.5 286.1 75 286 77.6 286.1 80.2 286.4 82.7 287 85.2 287.8 87.7 288.7 90.1 289.9 92.4 291.3 94.6 292.8 96.6 294.5 98.6 296.4 100.3 298.4 101.9 300.6 103.3 302.8 104.6 305.2 105.6 307.6 106.4 310.1 107 312.7 107.4 315.3 107.6 317.8 107.5 320.4 107.3 thin fill=cream
line 310 109.6 310 45.6 red
circle 310 109.6 2.4 thin fill=navy
circle 310 45.6 2.4 thin fill=navy
text 300 25 "(c) not convex: crescent" center bold size=7.2
circle 390 91.6 18 thin fill=cream
circle 424 55.6 18 thin fill=cream
line 384 97.6 430 49.6 red
circle 384 97.6 2.4 thin fill=navy
circle 430 49.6 2.4 thin fill=navy
text 408 25 "(d) not convex: union" center bold size=7.2
text 235 7 "Convex: every segment between two points of the set stays inside the set." center size=7.2
:::

:::note Example 2 (Prove that a set is convex)
**Question.** Show that (a) the half-space {x : a^{T}x ≤ b}, (b) the ball {x : |x| ≤ r} is convex.

**Solution.** Let x, y be in the set, 0 ≤ θ ≤ 1, z = θx + (1 − θ)y.

(a) a^{T}z = θa^{T}x + (1 − θ)a^{T}y ≤ θb + (1 − θ)b = b. So z is in the set.

(b) |z| ≤ θ|x| + (1 − θ)|y| ≤ θr + (1 − θ)r = r (triangle inequality). So z is in the set.
:::

# 3.3 Convex Functions

A function f on a convex set is **convex** if for all x, y and 0 ≤ θ ≤ 1

**f(θx + (1 − θ)y) ≤ θf(x) + (1 − θ)f(y)**

In words: the **chord** (straight line between two points of the graph) lies on or above the graph. f is **strictly convex** if "<" holds for x ≠ y and 0 < θ < 1. f is **concave** if −f is convex.

**Three tests for convexity:**

| Test | Condition for all x, y |
|---|---|
| Definition | The chord lies above the graph |
| First order | f(y) ≥ f(x) + ∇f(x)(y − x): the graph lies above each **tangent** |
| Second order | The Hessian H(x) is **positive semidefinite**; for one variable f″(x) ≥ 0 |

**Examples of convex functions:** ax + b, x², e^{x}, |x|, −log x (x > 0), x log x (x > 0), every norm, x^{T}Ax with a positive semidefinite A.

**Operations that keep convexity:** the sum of convex functions; a convex function times a positive number; the maximum of convex functions; f(Ax + b) for a convex f.

**Jensen's inequality:** for a convex f, **f(E[X]) ≤ E[f(X)]**.

:::fig Convex function: the chord is above the graph, the tangent below it
type: draw
size: 460 146
arrow 20 26.6 130 26.6 navy
arrow 20 26.6 20 130.6 navy
text 134 23 "x" left bold size=7.4
text 20 134 "" center bold size=7.4
pline 28.4 77.1 29.8 74.4 31.3 71.8 32.7 69.3 34.2 66.9 35.6 64.5 37.0 62.3 38.5 60.1 39.9 58 41.4 56 42.8 54.1 44.2 52.3 45.7 50.5 47.1 48.9 48.6 47.3 50.0 45.8 51.4 44.4 52.9 43.1 54.3 41.9 55.8 40.7 57.2 39.7 58.6 38.7 60.1 37.8 61.5 37 63.0 36.3 64.4 35.7 65.8 35.2 67.3 34.7 68.7 34.4 70.2 34.1 71.6 33.9 73.0 33.8 74.5 33.8 75.9 33.9 77.4 34 78.8 34.3 80.2 34.6 81.7 35 83.1 35.5 84.6 36.1 86.0 36.8 87.4 37.6 88.9 38.4 90.3 39.3 91.8 40.4 93.2 41.5 94.6 42.7 96.1 44 97.5 45.3 99.0 46.8 100.4 48.3 101.8 49.9 103.3 51.7 104.7 53.5 106.2 55.3 107.6 57.3 109.0 59.4 110.5 61.5 111.9 63.8 113.4 66.1 114.8 68.5 116.2 71 117.7 73.5 119.1 76.2 120.6 79 122.0 81.8 123.4 84.7 124.9 87.7 126.3 90.8 127.8 94 129.2 97.3 navy
line 38 60.8 122 81.8 red
circle 38 60.8 2.2 thin fill=navy
circle 122 81.8 2.2 thin fill=navy
text 34 65.2 "x" center bold size=7.2
text 130 80.2 "y" left bold size=7.2
text 74 102 "chord above" center bold size=7
text 78 7 "(a) definition" center bold size=7.2
arrow 162 26.6 272 26.6 navy
arrow 162 26.6 162 130.6 navy
text 276 23 "x" left bold size=7.4
text 162 134 "" center bold size=7.4
pline 170.4 77.1 171.8 74.4 173.3 71.8 174.7 69.3 176.2 66.9 177.6 64.5 179.0 62.3 180.5 60.1 181.9 58 183.4 56 184.8 54.1 186.2 52.3 187.7 50.5 189.1 48.9 190.6 47.3 192.0 45.8 193.4 44.4 194.9 43.1 196.3 41.9 197.8 40.7 199.2 39.7 200.6 38.7 202.1 37.8 203.5 37 205.0 36.3 206.4 35.7 207.8 35.2 209.3 34.7 210.7 34.4 212.2 34.1 213.6 33.9 215.0 33.8 216.5 33.8 217.9 33.9 219.4 34 220.8 34.3 222.2 34.6 223.7 35 225.1 35.5 226.6 36.1 228.0 36.8 229.4 37.6 230.9 38.4 232.3 39.3 233.8 40.4 235.2 41.5 236.6 42.7 238.1 44 239.5 45.3 241.0 46.8 242.4 48.3 243.8 49.9 245.3 51.7 246.7 53.5 248.2 55.3 249.6 57.3 251.0 59.4 252.5 61.5 253.9 63.8 255.4 66.1 256.8 68.5 258.2 71 259.7 73.5 261.1 76.2 262.6 79 264.0 81.8 265.4 84.7 266.9 87.7 268.3 90.8 269.8 94 271.2 97.3 navy
pline 213.6 21.9 271.2 73.8 red
circle 237.6 43.5 2.4 thin fill=navy
text 226 110 "tangent below" center bold size=7
text 220 7 "(b) first-order test" center bold size=7.2
arrow 304 26.6 424 26.6 navy
arrow 304 26.6 304 130.6 navy
text 428 23 "x" left bold size=7.4
text 304 134 "" center bold size=7.4
pline 312.4 57.9 313.9 55.8 315.4 53.7 316.9 51.7 318.4 49.7 319.9 47.8 321.5 46 323.0 44.4 324.5 42.9 326.0 41.6 327.5 40.5 329.0 39.6 330.5 39 332.0 38.6 333.5 38.5 335.0 38.6 336.5 39 338.0 39.7 339.6 40.6 341.1 41.8 342.6 43.2 344.1 44.9 345.6 46.8 347.1 48.9 348.6 51.2 350.1 53.7 351.6 56.3 353.1 59 354.6 61.8 356.1 64.6 357.7 67.5 359.2 70.4 360.7 73.3 362.2 76.2 363.7 78.9 365.2 81.6 366.7 84.1 368.2 86.5 369.7 88.7 371.2 90.6 372.7 92.4 374.3 94 375.8 95.3 377.3 96.3 378.8 97.1 380.3 97.6 381.8 97.9 383.3 97.9 384.8 97.6 386.3 97.1 387.8 96.3 389.3 95.3 390.8 94.1 392.4 92.7 393.9 91.2 395.4 89.4 396.9 87.6 398.4 85.6 399.9 83.6 401.4 81.5 402.9 79.4 404.4 77.4 405.9 75.3 407.4 73.3 408.9 71.5 410.5 69.7 412.0 68.1 413.5 66.6 415.0 65.4 416.5 64.3 418.0 63.5 navy
line 355.6 63.6 413.2 66.9 red
circle 355.6 63.6 2.2 thin fill=navy
circle 413.2 66.9 2.2 thin fill=navy
text 330 110 "chord partly" center bold size=7
text 330 99 "below" center bold size=7
text 366 7 "(c) not convex" center bold size=7.2
:::

## 3.3.1 Why convexity is so useful

**Theorem.** For a convex function on a convex set every local minimum is a **global minimum**.

**Proof.** Let x* be a local minimum and suppose there is a y with f(y) < f(x*). For a small θ > 0 the point z = θy + (1 − θ)x* is near x*. By convexity f(z) ≤ θf(y) + (1 − θ)f(x*) < f(x*). So near x* there is a point with a smaller value. This contradicts the local minimum.

Further results: if f is differentiable and convex, **∇f(x*) = 0 is sufficient** for a global minimum. A strictly convex function has **at most one** minimum point.

:::note Example 3 (Use the definition)
**Question.** Show with the definition that f(x) = x² is convex.

**Solution.** θx² + (1 − θ)y² − (θx + (1 − θ)y)²

= θ(1 − θ)x² + θ(1 − θ)y² − 2θ(1 − θ)xy

= **θ(1 − θ)(x − y)² ≥ 0**

So the chord is never below the graph, and f is convex. For x ≠ y and 0 < θ < 1 it is > 0, so f is even strictly convex.
:::

:::note Example 4 (Use the second derivative)
**Question.** Are these functions convex? (a) e^{x}, (b) x log x for x > 0, (c) x³, (d) −log x.

**Solution.** (a) f″ = e^{x} > 0: **convex**. (b) f′ = log x + 1, f″ = 1/x > 0: **convex**. (c) f″ = 6x is negative for x < 0: **not convex** on R (convex only for x ≥ 0). (d) f″ = 1/x² > 0: **convex**.
:::

# 3.4 Separating Hyperplanes

A **hyperplane** in R^{n} is the set {x : **a^{T}x = b**} with a ≠ 0. In the plane it is a line, in space a plane. The vector a is perpendicular to it (**normal vector**). It divides the space into two half-spaces, a^{T}x ≤ b and a^{T}x ≥ b.

**Separating hyperplane theorem.** If C and D are convex sets without a common point, there is a hyperplane with

**a^{T}x ≤ b for all x in C and a^{T}x ≥ b for all x in D**

**Idea of the proof** (both sets closed, one of them bounded). Take the two nearest points c in C and d in D. Their distance is positive. Put a = d − c and let the hyperplane go through the midpoint (c + d)/2. Suppose a point of D lies on the side of c. Because D is convex, the segment from d to this point is in D. On it there are points nearer to c than d. This contradicts the choice of d.

So for the nearest points: **a = d − c, b = (|d|² − |c|²)/2**.

**Supporting hyperplane theorem.** Through each boundary point x_{0} of a convex set goes a hyperplane that has the whole set on one side: a^{T}x ≤ a^{T}x_{0} for all x in C.

**Uses:**

- **Support vector machine (SVM):** finds the hyperplane that separates two classes of points with the largest margin.
- Theory of duality in convex optimization.
- Test whether two convex sets meet.

If the sets are **not convex**, a separating hyperplane need not exist (example: a disc inside a ring).

:::fig Separating hyperplanes
type: draw
size: 460 138.6
circle 62 47.6 17 thin fill=blue
circle 130 98.6 34 thin fill=cream
line 56 112.2 123.2 22.7 red
line 75.6 57.8 102.8 78.2 dash
circle 75.6 57.8 2.2 thin fill=navy
circle 102.8 78.2 2.2 thin fill=navy
text 59.5 45 "C" center bold size=8
text 136.8 101.1 "D" center bold size=8
text 72.6 61.2 "c" center bold size=7
text 107.8 70.6 "d" center bold size=7
text 128.2 26.3 "4x + 3y = 10" left bold size=7.2
text 100 7 "(a) disjoint convex sets" center bold size=7.2
circle 232 81.6 38 thin fill=cream
circle 232 81.6 24 thin fill=white
circle 232 81.6 11 thin fill=blue
text 232 79 "C" center bold size=7.4
text 232 110 "D" center bold size=7.4
text 232 7 "(b) D not convex: no line" center bold size=7.2
circle 330 105.6 3 thin fill=blue
circle 342 119.6 3 thin fill=blue
circle 322 87.6 3 thin fill=blue
circle 350 97.6 3 thin fill=blue
circle 338 77.6 3 thin fill=blue
poly 399 68.6 405 68.6 405 74.6 399 74.6 thin fill=pink
poly 411 52.6 417 52.6 417 58.6 411 58.6 thin fill=pink
poly 389 42.6 395 42.6 395 48.6 389 48.6 thin fill=pink
poly 423 78.6 429 78.6 429 84.6 423 84.6 thin fill=pink
poly 407 34.6 413 34.6 413 40.6 407 40.6 thin fill=pink
line 330 25.6 424 123.6 red
text 378 7 "(c) SVM: two classes of points" center bold size=7.2
:::

:::note Example 5 (Separating hyperplane)
**Question.** Find a separating line for the discs C: x² + y² ≤ 1 and D: (x − 4)² + (y − 3)² ≤ 4.

**Solution.** The distance of the centres (0, 0) and (4, 3) is 5. The sum of the radii is 3 < 5, so the discs have no common point.

The unit vector from centre to centre is (0.8, 0.6). Nearest points: c = (0.8, 0.6) and d = (4, 3) − 2(0.8, 0.6) = (2.4, 1.8).

Normal vector a = d − c = (1.6, 1.2). b = (|d|² − |c|²)/2 = (9 − 1)/2 = 4.

Line: 1.6x + 1.2y = 4, or **4x + 3y = 10**.

Check: on C the largest value of 4x + 3y is 5 ≤ 10. On D the smallest value is 25 − 5 × 2 = 15 ≥ 10. The line separates the discs.
:::

# 3.5 Application of the Hessian Matrix in Optimization

Near a stationary point x* the Taylor formula gives f(x* + δ) ≈ f(x*) + (1/2)δ^{T}Hδ. So the sign of δ^{T}Hδ decides the kind of the point.

| Hessian H(x*) | Eigenvalues | Stationary point |
|---|---|---|
| Positive definite | All > 0 | **Local minimum** |
| Negative definite | All < 0 | **Local maximum** |
| Indefinite | Positive and negative | **Saddle point** |
| Semidefinite | Some = 0 | No decision |

**Test with leading principal minors (Sylvester).** Let D_{k} be the determinant of the upper left k × k part of H.

- All D_{k} > 0: positive definite.
- D_{1} < 0, D_{2} > 0, D_{3} < 0, … (signs change, start with minus): negative definite.

**For two variables:** D = f_{xx}f_{yy} − f_{xy}²

- D > 0 and f_{xx} > 0: minimum; D > 0 and f_{xx} < 0: maximum
- D < 0: saddle point; D = 0: no decision

**Steps to find the optima:** 1. Solve ∇f = 0. 2. Find H. 3. Test H at each stationary point. 4. If H is positive semidefinite **everywhere**, f is convex and the minimum is global.

:::fig The Hessian decides the kind of a stationary point
type: draw
size: 460 122.4
pline 30.6 85.4 32.0 82.3 33.4 79.5 34.8 77.1 36.2 75.1 37.6 73.5 39.0 72.3 40.5 71.4 41.9 70.9 43.3 70.8 44.7 71 46.1 71.6 47.5 72.6 48.9 74 50.3 75.8 51.7 77.9 53.1 80.4 54.5 83.3 56.0 86.6 57.4 90.2 58.8 94.2 60.2 98.6 61.6 103.3 63.0 108.5 64.4 114 navy
pline 30.6 85.4 33.3 81.1 36.0 77.1 38.7 73.6 41.4 70.4 44.1 67.5 46.8 65.1 49.6 63 52.3 61.3 55.0 60 57.7 59.1 60.4 58.5 63.1 58.3 65.8 58.5 68.5 59.1 71.2 60 73.9 61.3 76.6 63 79.3 65.1 82.1 67.5 84.8 70.4 87.5 73.6 90.2 77.1 92.9 81.1 95.6 85.4 navy
pline 41.4 70.4 42.8 67.2 44.2 64.5 45.7 62.1 47.1 60.1 48.5 58.5 49.9 57.2 51.3 56.4 52.7 55.9 54.1 55.7 55.5 56 56.9 56.6 58.3 57.6 59.7 59 61.1 60.8 62.6 62.9 64.0 65.4 65.4 68.3 66.8 71.5 68.2 75.2 69.6 79.2 71.0 83.6 72.4 88.3 73.8 93.4 75.2 99 navy
pline 36.2 75.1 38.9 70.8 41.6 66.9 44.4 63.3 47.1 60.1 49.8 57.3 52.5 54.8 55.2 52.8 57.9 51.1 60.6 49.8 63.3 48.8 66.0 48.3 68.7 48.1 71.4 48.3 74.1 48.8 76.9 49.8 79.6 51.1 82.3 52.8 85.0 54.8 87.7 57.3 90.4 60.1 93.1 63.3 95.8 66.9 98.5 70.8 101.2 75.1 navy
pline 52.3 61.3 53.7 58.2 55.1 55.5 56.5 53.1 57.9 51.1 59.3 49.5 60.7 48.2 62.1 47.3 63.5 46.8 64.9 46.7 66.4 47 67.8 47.6 69.2 48.6 70.6 50 72.0 51.7 73.4 53.9 74.8 56.4 76.2 59.3 77.6 62.5 79.0 66.1 80.4 70.2 81.8 74.5 83.2 79.3 84.7 84.4 86.1 89.9 navy
pline 41.9 70.9 44.6 66.6 47.3 62.6 50.0 59 52.7 55.9 55.4 53 58.1 50.6 60.8 48.5 63.5 46.8 66.2 45.5 68.9 44.6 71.7 44 74.4 43.8 77.1 44 79.8 44.6 82.5 45.5 85.2 46.8 87.9 48.5 90.6 50.6 93.3 53 96.0 55.9 98.7 59 101.4 62.6 104.2 66.6 106.9 70.9 navy
pline 63.1 58.3 64.5 55.2 65.9 52.5 67.3 50.1 68.7 48.1 70.1 46.5 71.5 45.2 73.0 44.3 74.4 43.8 75.8 43.7 77.2 44 78.6 44.6 80.0 45.6 81.4 47 82.8 48.7 84.2 50.9 85.6 53.4 87.0 56.3 88.5 59.5 89.9 63.1 91.3 67.2 92.7 71.5 94.1 76.3 95.5 81.4 96.9 86.9 navy
pline 47.5 72.6 50.2 68.3 52.9 64.4 55.6 60.8 58.3 57.6 61.0 54.8 63.8 52.4 66.5 50.3 69.2 48.6 71.9 47.3 74.6 46.4 77.3 45.8 80.0 45.6 82.7 45.8 85.4 46.4 88.1 47.3 90.8 48.6 93.5 50.3 96.2 52.4 99.0 54.8 101.7 57.6 104.4 60.8 107.1 64.4 109.8 68.3 112.5 72.6 navy
pline 73.9 61.3 75.3 58.2 76.8 55.5 78.2 53.1 79.6 51.1 81.0 49.5 82.4 48.2 83.8 47.3 85.2 46.8 86.6 46.7 88.0 47 89.4 47.6 90.8 48.6 92.2 50 93.6 51.7 95.1 53.9 96.5 56.4 97.9 59.3 99.3 62.5 100.7 66.1 102.1 70.2 103.5 74.5 104.9 79.3 106.3 84.4 107.7 89.9 navy
pline 53.1 80.4 55.8 76.1 58.5 72.1 61.3 68.6 64.0 65.4 66.7 62.6 69.4 60.1 72.1 58.1 74.8 56.4 77.5 55.1 80.2 54.1 82.9 53.6 85.6 53.4 88.3 53.6 91.0 54.1 93.8 55.1 96.5 56.4 99.2 58.1 101.9 60.1 104.6 62.6 107.3 65.4 110.0 68.6 112.7 72.1 115.4 76.1 118.1 80.4 navy
pline 84.8 70.4 86.2 67.2 87.6 64.5 89.0 62.1 90.4 60.1 91.8 58.5 93.2 57.2 94.6 56.4 96.0 55.9 97.4 55.7 98.9 56 100.3 56.6 101.7 57.6 103.1 59 104.5 60.8 105.9 62.9 107.3 65.4 108.7 68.3 110.1 71.5 111.5 75.2 112.9 79.2 114.3 83.6 115.8 88.3 117.2 93.4 118.6 99 navy
pline 58.8 94.2 61.5 89.9 64.2 85.9 66.9 82.4 69.6 79.2 72.3 76.4 75.0 73.9 77.7 71.8 80.4 70.2 83.1 68.8 85.8 67.9 88.6 67.3 91.3 67.2 94.0 67.3 96.7 67.9 99.4 68.8 102.1 70.2 104.8 71.8 107.5 73.9 110.2 76.4 112.9 79.2 115.6 82.4 118.3 85.9 121.1 89.9 123.8 94.2 navy
pline 95.6 85.4 97.0 82.3 98.4 79.5 99.8 77.1 101.2 75.1 102.6 73.5 104.0 72.3 105.5 71.4 106.9 70.9 108.3 70.8 109.7 71 111.1 71.6 112.5 72.6 113.9 74 115.3 75.8 116.7 77.9 118.1 80.4 119.5 83.3 121.0 86.6 122.4 90.2 123.8 94.2 125.2 98.6 126.6 103.3 128.0 108.5 129.4 114 navy
pline 64.4 114 67.1 109.7 69.8 105.7 72.5 102.2 75.2 99 77.9 96.1 80.7 93.7 83.4 91.6 86.1 89.9 88.8 88.6 91.5 87.7 94.2 87.1 96.9 86.9 99.6 87.1 102.3 87.7 105.0 88.6 107.7 89.9 110.4 91.6 113.2 93.7 115.9 96.1 118.6 99 121.3 102.1 124.0 105.7 126.7 109.7 129.4 114 navy
circle 80 45.6 2.8 thin fill=pink
text 80 7 "H positive definite: minimum" center bold size=7.2
pline 180.6 45.2 182.0 50.7 183.4 55.9 184.8 60.6 186.2 65 187.6 69 189.1 72.6 190.5 75.9 191.9 78.8 193.3 81.3 194.7 83.4 196.1 85.2 197.5 86.6 198.9 87.6 200.3 88.2 201.7 88.4 203.1 88.3 204.5 87.8 205.9 86.9 207.4 85.7 208.8 84.1 210.2 82.1 211.6 79.7 213.0 76.9 214.4 73.8 navy
pline 180.6 45.2 183.3 49.5 186.0 53.5 188.7 57 191.4 60.2 194.1 63.1 196.8 65.5 199.6 67.6 202.3 69.3 205.0 70.6 207.7 71.5 210.4 72.1 213.1 72.3 215.8 72.1 218.5 71.5 221.2 70.6 223.9 69.3 226.6 67.6 229.3 65.5 232.1 63.1 234.8 60.2 237.5 57.1 240.2 53.5 242.9 49.5 245.6 45.2 navy
pline 191.4 60.2 192.8 65.8 194.2 70.9 195.7 75.6 197.1 80 198.5 84 199.9 87.7 201.3 90.9 202.7 93.8 204.1 96.3 205.5 98.4 206.9 100.2 208.3 101.6 209.7 102.6 211.2 103.2 212.6 103.5 214.0 103.3 215.4 102.8 216.8 102 218.2 100.7 219.6 99.1 221.0 97.1 222.4 94.7 223.8 92 225.2 88.8 navy
pline 186.2 65 188.9 69.3 191.6 73.3 194.4 76.8 197.1 80 199.8 82.8 202.5 85.3 205.2 87.4 207.9 89 210.6 90.4 213.3 91.3 216.0 91.9 218.7 92 221.4 91.9 224.1 91.3 226.9 90.4 229.6 89 232.3 87.4 235.0 85.3 237.7 82.8 240.4 80 243.1 76.8 245.8 73.3 248.5 69.3 251.2 65 navy
pline 202.3 69.3 203.7 74.8 205.1 79.9 206.5 84.7 207.9 89 209.3 93.1 210.7 96.7 212.1 99.9 213.5 102.8 214.9 105.3 216.3 107.5 217.8 109.2 219.2 110.6 220.6 111.6 222.0 112.2 223.4 112.5 224.8 112.4 226.2 111.9 227.6 111 229.0 109.7 230.4 108.1 231.8 106.1 233.2 103.7 234.7 101 236.1 97.9 navy
pline 191.9 78.8 194.6 83.1 197.3 87.1 200.0 90.6 202.7 93.8 205.4 96.6 208.1 99.1 210.8 101.1 213.5 102.8 216.2 104.1 219.0 105.1 221.7 105.6 224.4 105.8 227.1 105.6 229.8 105.1 232.5 104.1 235.2 102.8 237.9 101.1 240.6 99.1 243.3 96.6 246.0 93.8 248.7 90.6 251.4 87.1 254.2 83.1 256.9 78.8 navy
pline 213.1 72.3 214.5 77.8 215.9 82.9 217.3 87.7 218.7 92 220.1 96.1 221.6 99.7 223.0 102.9 224.4 105.8 225.8 108.3 227.2 110.5 228.6 112.2 230.0 113.6 231.4 114.6 232.8 115.2 234.2 115.5 235.6 115.4 237.0 114.9 238.4 114 239.9 112.7 241.3 111.1 242.7 109.1 244.1 106.7 245.5 104 246.9 100.9 navy
pline 197.5 86.6 200.2 90.9 202.9 94.8 205.6 98.4 208.3 101.6 211.0 104.4 213.8 106.8 216.5 108.9 219.2 110.6 221.9 111.9 224.6 112.8 227.3 113.4 230.0 113.6 232.7 113.4 235.4 112.8 238.1 111.9 240.8 110.6 243.5 108.9 246.2 106.8 249.0 104.4 251.7 101.6 254.4 98.4 257.1 94.8 259.8 90.9 262.5 86.6 navy
pline 223.9 69.3 225.3 74.8 226.8 79.9 228.2 84.7 229.6 89 231.0 93.1 232.4 96.7 233.8 99.9 235.2 102.8 236.6 105.3 238.0 107.5 239.4 109.2 240.8 110.6 242.2 111.6 243.7 112.2 245.1 112.5 246.5 112.4 247.9 111.9 249.3 111 250.7 109.7 252.1 108.1 253.5 106.1 254.9 103.7 256.3 101 257.7 97.9 navy
pline 203.1 88.3 205.8 92.6 208.5 96.6 211.3 100.2 214.0 103.3 216.7 106.2 219.4 108.6 222.1 110.7 224.8 112.4 227.5 113.7 230.2 114.6 232.9 115.2 235.6 115.4 238.3 115.2 241.0 114.6 243.8 113.7 246.5 112.4 249.2 110.7 251.9 108.6 254.6 106.2 257.3 103.3 260.0 100.2 262.7 96.6 265.4 92.6 268.1 88.3 navy
pline 234.8 60.2 236.2 65.8 237.6 70.9 239.0 75.6 240.4 80 241.8 84 243.2 87.7 244.6 90.9 246.0 93.8 247.4 96.3 248.8 98.4 250.3 100.2 251.7 101.6 253.1 102.6 254.5 103.2 255.9 103.5 257.3 103.3 258.7 102.8 260.1 102 261.5 100.7 262.9 99.1 264.3 97.1 265.8 94.7 267.2 92 268.6 88.8 navy
pline 208.8 84.1 211.5 88.4 214.2 92.3 216.9 95.9 219.6 99.1 222.3 101.9 225.0 104.4 227.7 106.4 230.4 108.1 233.1 109.4 235.9 110.4 238.6 110.9 241.3 111.1 244.0 110.9 246.7 110.4 249.4 109.4 252.1 108.1 254.8 106.4 257.5 104.4 260.2 101.9 262.9 99.1 265.6 95.9 268.3 92.3 271.1 88.4 273.8 84.1 navy
pline 245.6 45.2 247.0 50.7 248.4 55.9 249.8 60.6 251.2 65 252.6 69 254.1 72.6 255.5 75.9 256.9 78.8 258.3 81.3 259.7 83.4 261.1 85.2 262.5 86.6 263.9 87.6 265.3 88.2 266.7 88.4 268.1 88.3 269.5 87.8 270.9 86.9 272.4 85.7 273.8 84.1 275.2 82.1 276.6 79.7 278.0 76.9 279.4 73.8 navy
pline 214.4 73.8 217.1 78.1 219.8 82.1 222.5 85.6 225.2 88.8 227.9 91.7 230.7 94.1 233.4 96.2 236.1 97.9 238.8 99.2 241.5 100.1 244.2 100.7 246.9 100.9 249.6 100.7 252.3 100.1 255.0 99.2 257.7 97.9 260.4 96.2 263.1 94.1 265.9 91.7 268.6 88.8 271.3 85.6 274.0 82.1 276.7 78.1 279.4 73.8 navy
circle 230 113.6 2.8 thin fill=pink
text 230 7 "H negative definite: maximum" center bold size=7.2
pline 332.6 63.3 334.0 69.6 335.4 75.5 336.8 80.9 338.2 85.9 339.6 90.4 341.1 94.5 342.5 98.2 343.9 101.4 345.3 104.1 346.7 106.4 348.1 108.3 349.5 109.7 350.9 110.7 352.3 111.2 353.7 111.3 355.1 110.9 356.5 110.1 357.9 108.8 359.4 107.1 360.8 105 362.2 102.4 363.6 99.3 365.0 95.8 366.4 91.9 navy
pline 332.6 63.3 335.3 58.2 338.0 53.5 340.7 49.3 343.4 45.5 346.1 42.1 348.9 39.2 351.6 36.8 354.3 34.8 357.0 33.2 359.7 32.1 362.4 31.4 365.1 31.2 367.8 31.4 370.5 32.1 373.2 33.2 375.9 34.8 378.6 36.8 381.4 39.2 384.1 42.1 386.8 45.5 389.5 49.3 392.2 53.5 394.9 58.2 397.6 63.3 navy
pline 343.4 45.5 344.8 51.8 346.2 57.7 347.7 63.1 349.1 68.1 350.5 72.6 351.9 76.7 353.3 80.3 354.7 83.5 356.1 86.3 357.5 88.6 358.9 90.5 360.3 91.9 361.7 92.8 363.1 93.4 364.6 93.4 366.0 93.1 367.4 92.3 368.8 91 370.2 89.3 371.6 87.1 373.0 84.5 374.4 81.5 375.8 78 377.2 74.1 navy
pline 338.2 85.9 340.9 80.8 343.7 76.1 346.4 71.9 349.1 68.1 351.8 64.7 354.5 61.8 357.2 59.4 359.9 57.4 362.6 55.8 365.3 54.7 368.0 54 370.7 53.8 373.4 54 376.2 54.7 378.9 55.8 381.6 57.4 384.3 59.4 387.0 61.8 389.7 64.7 392.4 68.1 395.1 71.9 397.8 76.1 400.5 80.8 403.2 85.9 navy
pline 354.3 34.8 355.7 41.1 357.1 47 358.5 52.4 359.9 57.4 361.3 61.9 362.7 66 364.1 69.6 365.5 72.8 366.9 75.6 368.4 77.9 369.8 79.8 371.2 81.2 372.6 82.1 374.0 82.7 375.4 82.7 376.8 82.4 378.2 81.6 379.6 80.3 381.0 78.6 382.4 76.4 383.8 73.8 385.2 70.8 386.7 67.3 388.1 63.4 navy
pline 343.9 101.4 346.6 96.2 349.3 91.6 352.0 87.3 354.7 83.5 357.4 80.2 360.1 77.3 362.8 74.8 365.5 72.8 368.2 71.3 370.9 70.2 373.7 69.5 376.4 69.3 379.1 69.5 381.8 70.2 384.5 71.3 387.2 72.8 389.9 74.8 392.6 77.3 395.3 80.2 398.0 83.5 400.7 87.3 403.4 91.6 406.2 96.2 408.9 101.4 navy
pline 365.1 31.2 366.5 37.5 367.9 43.4 369.3 48.8 370.7 53.8 372.1 58.3 373.6 62.4 375.0 66.1 376.4 69.3 377.8 72 379.2 74.3 380.6 76.2 382.0 77.6 383.4 78.6 384.8 79.1 386.2 79.2 387.6 78.8 389.0 78 390.4 76.7 391.9 75 393.3 72.9 394.7 70.3 396.1 67.2 397.5 63.7 398.9 59.8 navy
pline 349.5 109.7 352.2 104.6 354.9 99.9 357.6 95.7 360.3 91.9 363.0 88.5 365.8 85.6 368.5 83.2 371.2 81.2 373.9 79.6 376.6 78.5 379.3 77.8 382.0 77.6 384.7 77.8 387.4 78.5 390.1 79.6 392.8 81.2 395.5 83.2 398.2 85.6 401.0 88.5 403.7 91.9 406.4 95.7 409.1 99.9 411.8 104.6 414.5 109.7 navy
pline 375.9 34.8 377.3 41.1 378.8 47 380.2 52.4 381.6 57.4 383.0 61.9 384.4 66 385.8 69.6 387.2 72.8 388.6 75.6 390.0 77.9 391.4 79.8 392.8 81.2 394.2 82.1 395.6 82.7 397.1 82.7 398.5 82.4 399.9 81.6 401.3 80.3 402.7 78.6 404.1 76.4 405.5 73.8 406.9 70.8 408.3 67.3 409.7 63.4 navy
pline 355.1 110.9 357.8 105.8 360.6 101.1 363.3 96.9 366.0 93.1 368.7 89.7 371.4 86.8 374.1 84.4 376.8 82.4 379.5 80.8 382.2 79.7 384.9 79 387.6 78.8 390.3 79 393.1 79.7 395.8 80.8 398.5 82.4 401.2 84.4 403.9 86.8 406.6 89.7 409.3 93.1 412.0 96.9 414.7 101.1 417.4 105.8 420.1 110.9 navy
pline 386.8 45.5 388.2 51.8 389.6 57.7 391.0 63.1 392.4 68.1 393.8 72.6 395.2 76.7 396.6 80.3 398.0 83.5 399.4 86.3 400.9 88.6 402.3 90.5 403.7 91.9 405.1 92.8 406.5 93.4 407.9 93.4 409.3 93.1 410.7 92.3 412.1 91 413.5 89.3 414.9 87.1 416.3 84.5 417.8 81.5 419.2 78 420.6 74.1 navy
pline 360.8 105 363.5 99.8 366.2 95.2 368.9 90.9 371.6 87.1 374.3 83.8 377.0 80.9 379.7 78.4 382.4 76.4 385.1 74.9 387.8 73.8 390.6 73.1 393.3 72.9 396.0 73.1 398.7 73.8 401.4 74.9 404.1 76.4 406.8 78.4 409.5 80.9 412.2 83.8 414.9 87.1 417.6 90.9 420.3 95.2 423.1 99.8 425.8 105 navy
pline 397.6 63.3 399.0 69.6 400.4 75.5 401.8 80.9 403.2 85.9 404.6 90.4 406.1 94.5 407.5 98.2 408.9 101.4 410.3 104.1 411.7 106.4 413.1 108.3 414.5 109.7 415.9 110.7 417.3 111.2 418.7 111.3 420.1 110.9 421.5 110.1 422.9 108.8 424.4 107.1 425.8 105 427.2 102.4 428.6 99.3 430.0 95.8 431.4 91.9 navy
pline 366.4 91.9 369.1 86.8 371.8 82.1 374.5 77.9 377.2 74.1 379.9 70.7 382.6 67.8 385.4 65.4 388.1 63.4 390.8 61.8 393.5 60.7 396.2 60 398.9 59.8 401.6 60 404.3 60.7 407.0 61.8 409.7 63.4 412.4 65.4 415.1 67.8 417.9 70.7 420.6 74.1 423.3 77.9 426.0 82.1 428.7 86.8 431.4 91.9 navy
circle 382 77.6 2.8 thin fill=pink
text 382 7 "H indefinite: saddle point" center bold size=7.2
:::

:::note Example 6 (Two variables)
**Question.** Find and classify the stationary points of f(x, y) = x³ + y³ − 3x − 12y + 20.

**Solution.** f_{x} = 3x² − 3 = 0: x = ±1. f_{y} = 3y² − 12 = 0: y = ±2.

$$ H = ⟦6x & 0; 0 & 6y⟧, D = 36xy

| Point | D | f_{xx} | Kind | f |
|---|---|---|---|---|
| (1, 2) | 72 | 6 | **Local minimum** | 2 |
| (1, −2) | −72 | 6 | Saddle point | 34 |
| (−1, 2) | −72 | −6 | Saddle point | 6 |
| (−1, −2) | 72 | −6 | **Local maximum** | 38 |
:::

:::note Example 7 (Three variables)
**Question.** Find the optimum of f = x² + y² + z² − xy + yz + x − 2z.

**Solution.** ∇f = 0: 2x − y + 1 = 0, −x + 2y + z = 0, y + 2z − 2 = 0.

From the first and third equation x = (y − 1)/2 and z = (2 − y)/2. In the second: −(y − 1)/2 + 2y + (2 − y)/2 = 0, so y + 3/2 = 0, **y = −3/2, x = −5/4, z = 7/4**.

$$ H = ⟦2 & −1 & 0; −1 & 2 & 1; 0 & 1 & 2⟧, D_{1} = 2, D_{2} = 3, D_{3} = 4

All are positive, so H is positive definite: **minimum**, f = −19/8. H is the same everywhere, so f is convex and the minimum is **global**.
:::

:::note Example 8 (Convexity with the Hessian)
**Question.** Show that f(x, y) = 2x² + 3y² − 2xy + x is convex and find its minimum.

**Solution.**

$$ H = ⟦4 & −2; −2 & 6⟧, D_{1} = 4 > 0, D_{2} = 24 − 4 = 20 > 0

H is positive definite for all (x, y), so f is **strictly convex**.

4x − 2y + 1 = 0 and −2x + 6y = 0 give x = 3y, 10y = −1: y = −0.1, x = −0.3. **Global minimum at (−0.3, −0.1)**, f = −0.15.
:::

# 3.6 Optimization Using Gradient Descent

If ∇f = 0 cannot be solved by hand, we go step by step downhill:

**x_{k+1} = x_{k} − γ_{k} (∇f(x_{k}))^{T}, γ_{k} > 0 is the step size**

For a small enough step size f(x_{0}) ≥ f(x_{1}) ≥ f(x_{2}) ≥ …, and the sequence goes to a local minimum. **For a convex function this is a global minimum.**

- **Fixed step size:** simple. For a function whose gradient changes at most with the factor L (Lipschitz constant, largest eigenvalue of H) the choice γ = 1/L is safe.
- **Line search:** choose in each step the γ that makes f(x_{k} − γg) smallest (steepest descent, module 4).
- **Adaptive rule:** if f has become larger, undo the step and make γ smaller. If f has become smaller, try a slightly larger γ.
- **Stop** if |∇f| < ε, or if x or f hardly changes, or after a maximum number of steps.

**Rate for convex functions with γ = 1/L:** f(x_{k}) − f(x*) ≤ L|x_{0} − x*|²/(2k). To make the error ten times smaller we need about ten times more steps.

:::note Example 9 (Gradient descent in two variables)
**Question.** Minimize f(x, y) = (x − 3)² + 4(y + 1)² by gradient descent from (0, 0) with γ = 0.1. Do four steps.

**Solution.** ∇f = (2(x − 3), 8(y + 1)).

| k | (x, y) | ∇f | f |
|---|---|---|---|
| 0 | (0, 0) | (−6, 8) | 13 |
| 1 | (0.6, −0.8) | (−4.8, 1.6) | 5.92 |
| 2 | (1.08, −0.96) | (−3.84, 0.32) | 3.6928 |
| 3 | (1.464, −0.992) | (−3.072, 0.064) | 2.3596 |
| 4 | (1.7712, −0.9984) | (−2.4576, 0.0128) | 1.5100 |

The error of x is multiplied by 1 − 0.1 × 2 = 0.8 in each step, that of y by 1 − 0.1 × 8 = 0.2. The sequence goes to the minimum **(3, −1)**. The eigenvalues of H are 2 and 8, so the step size must be below 2/8 = 0.25.
:::

# 3.7 Sequential Search Methods

These methods find the optimum of a function of **one variable** in an interval [a, b] **without derivatives**. They only compare values of the function. Each new test point is chosen with the results of the earlier ones, so they are called **sequential**. In each step a part of the interval is thrown away.

**Condition: f must be unimodal** on [a, b]: it has only one optimum there. For a minimum, f first decreases and then increases.

**Basic rule (minimum), for x_{1} < x_{2} inside [a, b]:**

- f(x_{1}) < f(x_{2}): the minimum is in **[a, x_{2}]**.
- f(x_{1}) > f(x_{2}): the minimum is in **[x_{1}, b]**.
- f(x_{1}) = f(x_{2}): the minimum is in [x_{1}, x_{2}].

For a **maximum** exchange < and >. The length of the last interval is the **interval of uncertainty**.

## 3.7.1 Three-point interval search

In each step the interval is divided into **four equal parts** by three points, and **half** of the interval is kept.

**Algorithm (minimum):**

1. Let L = b − a. Take x_{1} = a + L/4, x_{2} = a + L/2, x_{3} = a + 3L/4 and calculate f at the three points.
2. Find the point with the smallest value and keep the quarter on both sides of it:
  x_{1} best: new interval [a, x_{2}]; x_{2} best: [x_{1}, x_{3}]; x_{3} best: [x_{2}, b].
3. The best point is the **middle** of the new interval, so its value is already known. Only **two** new values are needed.
4. Repeat until the length is at most the wanted tolerance.

**After n steps the length is L/2^{n}**, with 2n + 1 values of the function.

:::fig Three-point interval search for the minimum of x^{2} + 54/x in [1, 9]
type: draw
size: 460 110
line 30 91.6 406 91.6 navy
line 30 85.6 30 97.6 navy
line 406 85.6 406 97.6 navy
text 30 77 "1" center size=6.8
text 406 77 "9" center size=6.8
line 30 91.6 218 91.6 red
circle 124 91.6 3.2 thin fill=pink
text 124 77 "3" center size=6.8
circle 218 91.6 3.2 thin fill=blue
text 218 77 "5" center size=6.8
circle 312 91.6 3.2 thin fill=blue
text 312 77 "7" center size=6.8
text 124 98 "x_{1}" center size=7
text 218 98 "x_{2}" center size=7
text 312 98 "x_{3}" center size=7
line 30 57.6 218 57.6 navy
line 30 51.6 30 63.6 navy
line 218 51.6 218 63.6 navy
text 30 43 "1" center size=6.8
text 218 43 "5" center size=6.8
line 77 57.6 171 57.6 red
circle 77 57.6 3.2 thin fill=blue
text 77 43 "2" center size=6.8
circle 124 57.6 3.2 thin fill=pink
text 124 43 "3" center size=6.8
circle 171 57.6 3.2 thin fill=blue
text 171 43 "4" center size=6.8
text 77 64 "x_{1}" center size=7
text 124 64 "x_{2}" center size=7
text 171 64 "x_{3}" center size=7
line 77 23.6 171 23.6 navy
line 77 17.6 77 29.6 navy
line 171 17.6 171 29.6 navy
text 77 9 "2" center size=6.8
text 171 9 "4" center size=6.8
line 100.5 23.6 147.5 23.6 red
circle 100.5 23.6 3.2 thin fill=blue
text 100.5 9 "2.5" center size=6.8
circle 124 23.6 3.2 thin fill=pink
text 124 9 "3" center size=6.8
circle 147.5 23.6 3.2 thin fill=blue
text 147.5 9 "3.5" center size=6.8
text 100.5 30 "x_{1}" center size=7
text 124 30 "x_{2}" center size=7
text 147.5 30 "x_{3}" center size=7
text 260 53 "Red: the half that is kept." left size=7.2
text 260 19 "Pink: the best point. It is the middle" left size=7.2
text 260 7 "of the next interval." left size=7.2
:::

:::note Example 10 (Three-point interval search)
**Question.** Find the minimum of f(x) = x² + 54/x in [1, 9] with the three-point interval search until the length is 1.

**Solution.**

| Step | Interval | x_{1}, f | x_{2}, f | x_{3}, f | Best |
|---|---|---|---|---|---|
| 1 | [1, 9] | 3, **27** | 5, 35.8 | 7, 56.71 | x_{1} |
| 2 | [1, 5] | 2, 31 | 3, **27** | 4, 29.5 | x_{2} |
| 3 | [2, 4] | 2.5, 27.85 | 3, **27** | 3.5, 27.68 | x_{2} |

The last interval is [2.5, 3.5] with the length 8/2³ = 1. **The minimum is near x = 3, f = 27.**

Check: f′ = 2x − 54/x² = 0 gives x³ = 27, x = 3. The function was calculated 2 × 3 + 1 = 7 times.
:::

## 3.7.2 Fibonacci search

The **Fibonacci numbers** are F_{0} = F_{1} = 1, F_{n} = F_{n−1} + F_{n−2}:

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F_{n} | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 |

The number n of values of the function is **fixed before** the search. Then the Fibonacci search gives the smallest possible last interval.

**Algorithm (minimum) for [a, b], L = b − a:**

1. Choose n, so that L/F_{n} is at most the wanted length.
2. First two points: **x_{1} = a + (F_{n−2}/F_{n})L, x_{2} = a + (F_{n−1}/F_{n})L**. They have the same distance from the two ends.
3. Compare. f(x_{1}) < f(x_{2}): new interval [a, x_{2}]. f(x_{1}) > f(x_{2}): new interval [x_{1}, b].
4. One old point lies inside the new interval. The new point is its mirror image: **x_{new} = a + b − x_{old}** with the new a and b. So only **one** new value is needed.
5. Stop after n values. The last two points are the same (the middle). Put the last one a little to the side (by a small ε) to decide which half remains.

**Length after k values: L_{k} = (F_{n−k+1}/F_{n})L. After n values: L/F_{n}.**

:::fig Fibonacci search for the minimum of x^{2} − 6x + 2 in [0, 8] with n = 5
type: draw
size: 460 126.6
line 40 114.6 392 114.6 navy
line 40 108.6 40 120.6 navy
line 392 108.6 392 120.6 navy
text 40 100 "0" center size=6.8
text 392 100 "8" center size=6.8
line 40 114.6 260 114.6 red
circle 172 114.6 3.2 thin fill=cream
text 172 100 "3" center size=6.8
circle 260 114.6 3.2 thin fill=cream
text 260 100 "5" center size=6.8
text 20 112 "k = 2" center bold size=7
line 40 83.6 260 83.6 navy
line 40 77.6 40 89.6 navy
line 260 77.6 260 89.6 navy
text 40 69 "0" center size=6.8
text 260 69 "5" center size=6.8
line 128 83.6 260 83.6 red
circle 128 83.6 3.2 thin fill=cream
text 128 69 "2" center size=6.8
circle 172 83.6 3.2 thin fill=blue
text 172 69 "3" center size=6.8
text 20 81 "k = 3" center bold size=7
line 128 52.6 260 52.6 navy
line 128 46.6 128 58.6 navy
line 260 46.6 260 58.6 navy
text 128 38 "2" center size=6.8
text 260 38 "5" center size=6.8
line 128 52.6 216 52.6 red
circle 172 52.6 3.2 thin fill=blue
text 172 38 "3" center size=6.8
circle 216 52.6 3.2 thin fill=cream
text 216 38 "4" center size=6.8
text 20 50 "k = 4" center bold size=7
line 128 21.6 216 21.6 navy
line 128 15.6 128 27.6 navy
line 216 15.6 216 27.6 navy
text 128 7 "2" center size=6.8
text 216 7 "4" center size=6.8
circle 172 21.6 3.2 thin fill=cream
text 172 7 "3" center size=6.8
text 20 19 "k = 5" center bold size=7
text 300 81 "Yellow: new point" left size=7.2
text 300 68 "Blue: old point, used again" left size=7.2
text 300 50 "Lengths: 8, 5, 3, 2, 1" left bold size=7.2
text 300 37 "(Fibonacci numbers)" left size=7.2
:::

:::note Example 11 (Fibonacci search for a minimum)
**Question.** Minimize f(x) = x² − 6x + 2 in [0, 8] with the Fibonacci search, n = 5.

**Solution.** F_{5} = 8, F_{4} = 5, F_{3} = 3. L = 8. x_{1} = 0 + (3/8) × 8 = 3, x_{2} = (5/8) × 8 = 5.

| k | Interval | x_{1} | f(x_{1}) | x_{2} | f(x_{2}) | Keep |
|---|---|---|---|---|---|---|
| 2 | [0, 8] | 3 | −7 | 5 | −3 | [0, 5] |
| 3 | [0, 5] | 2 | −6 | 3 | −7 | [2, 5] |
| 4 | [2, 5] | 3 | −7 | 4 | −6 | [2, 4] |
| 5 | [2, 4] | 3 | −7 | 3 | −7 | Half of it |

New points: 0 + 5 − 3 = 2, then 2 + 5 − 3 = 4, then 2 + 4 − 3 = 3 (the middle).

Last step with ε: f(3 + ε) = −7 + ε² > f(3), so the interval is [2, 3 + ε]. Its length is about L/F_{5} = 8/8 = 1. **The minimum is near x = 3, f = −7** (exact: f′ = 2x − 6 = 0, x = 3).
:::

:::note Example 12 (Fibonacci search for a maximum)
**Question.** Maximize f(x) = x(6 − x) + 1 in [0, 8] with n = 6.

**Solution.** F_{6} = 13, F_{5} = 8, F_{4} = 5. x_{1} = (5/13) × 8 = 3.077, x_{2} = (8/13) × 8 = 4.923. For a maximum keep the side with the **larger** value.

| k | Interval | x_{1} | f(x_{1}) | x_{2} | f(x_{2}) | Keep |
|---|---|---|---|---|---|---|
| 2 | [0, 8] | 3.077 | 9.994 | 4.923 | 6.302 | [0, 4.923] |
| 3 | [0, 4.923] | 1.846 | 8.669 | 3.077 | 9.994 | [1.846, 4.923] |
| 4 | [1.846, 4.923] | 3.077 | 9.994 | 3.692 | 9.521 | [1.846, 3.692] |
| 5 | [1.846, 3.692] | 2.462 | 9.710 | 3.077 | 9.994 | [2.462, 3.692] |

The sixth point falls on the middle, 3.077. The last length is 8/13 = 0.615. **Maximum near x = 3.08, f = 9.994** (exact: x = 3, f = 10).
:::

## 3.7.3 Comparison of the search methods

| | Three-point search | Fibonacci search |
|---|---|---|
| New values in each step | 2 | 1 |
| Interval kept in each step | 1/2 | About 0.618 |
| Length after 9 values, L = 1 | 1/2⁴ = 0.0625 | 1/F_{9} = 1/55 = 0.018 |
| Number of steps known before | Not needed | **Must be fixed** |
| Advantage | Very simple | Fewest values of the function |

The ratio F_{n−1}/F_{n} goes to 0.618, the **golden ratio**. If this ratio is used in all steps, n need not be fixed. This is the **golden section search**.

:::note Common mistakes in this module
- Saying that ∇f = 0 always gives a minimum. It can be a maximum or a saddle point.
- Forgetting the end points of the interval when the global optimum is asked.
- Saying that the union of convex sets is convex. Only the intersection always is.
- Testing D > 0 and forgetting the sign of f_{xx}.
- Using a sequential search for a function that is not unimodal.
- Keeping the wrong part of the interval. For a minimum keep the part around the smaller value.
- Mixing up the numbering F_{0} = F_{1} = 1. With n = 5 the first points use 3/8 and 5/8.
- Calculating both points again in each Fibonacci step. One old point is used again.
:::

# 3.8 Practice (with answers)

:::panel
1. Is {(x, y) : x² + y² ≥ 1} convex? **Answer:** No
2. Is f(x) = |x| convex? **Answer:** Yes
3. Classify the point (0, 0) for f = x² − y². **Answer:** Saddle point
4. Find the minimum of x² + y² − 4x + 6y. **Answer:** (2, −3), f = −13
5. For which a is ax² + y² strictly convex? **Answer:** a > 0
6. Find the signs of D_{1}, D_{2}, D_{3} for a negative definite matrix. **Answer:** −, +, −
7. Find the first two points of a Fibonacci search in [0, 1] with n = 4. **Answer:** 0.4 and 0.6
8. Find n for a Fibonacci search in an interval of length 10 so that the last length is at most 0.2. **Answer:** n = 9 (F_{9} = 55 ≥ 50)
9. How many steps of the three-point search reduce the length 16 to 1? **Answer:** 4
10. Find the separating line between the points (0, 0) and (2, 0) in the middle. **Answer:** x = 1
:::

# Quick Revision

:::panel
- Local minimum: smallest value near the point; global minimum: smallest value of all.
- Necessary condition: ∇f = 0. The Hessian decides: positive definite minimum, negative definite maximum, indefinite saddle.
- Two variables: D = f_{xx}f_{yy} − f_{xy}².
- Convex set: the segment between any two points stays in the set.
- Convex function: f(θx + (1 − θ)y) ≤ θf(x) + (1 − θ)f(y); tangent below; H positive semidefinite.
- Convex function: each local minimum is global.
- Separating hyperplane: a^{T}x ≤ b on C, a^{T}x ≥ b on D for disjoint convex sets.
- Gradient descent: x_{k+1} = x_{k} − γ∇f(x_{k}).
- Three-point search: quarters; the interval is halved with two new values in each step.
- Fibonacci search: x_{1} = a + (F_{n−2}/F_{n})L, x_{2} = a + (F_{n−1}/F_{n})L; last length L/F_{n}.
:::

# 3.9 Important Exam Questions

:::panel
1. Define local and global optima. State the first-order and second-order conditions.
2. Define a convex set. Prove that the intersection of two convex sets is convex.
3. Define a convex function. Explain the tests for convexity with examples.
4. Prove that every local minimum of a convex function is a global minimum.
5. State and explain the separating hyperplane theorem. Write its use in machine learning.
6. Explain how the Hessian matrix is used to classify stationary points.
7. Find and classify the stationary points of a given function of two or three variables.
8. Explain optimization using gradient descent and do some steps for a given function.
9. Explain the three-point interval search and use it for a given function.
10. Explain the Fibonacci search and use it for a given function and a given n.
11. Compare the three-point search and the Fibonacci search.
:::
