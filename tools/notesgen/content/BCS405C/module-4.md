---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 4
title: Convex Optimization-2
syllabus: Unconstrained optimization: method of steepest ascent/descent, NR method, gradient descent, mini-batch gradient descent, stochastic gradient descent. (Texts: Deisenroth, Faisal and Ong, Mathematics for Machine Learning; Bubeck, Convex Optimization: Algorithms and Complexity) 
---

# 4.1 Unconstrained Optimization

In an **unconstrained** problem all values of x in R^{n} are allowed: **minimize f(x), x in R^{n}**.

Most methods have the same form. From the point x_{k} go a step of the length γ_{k} in a **search direction** d_{k}:

**x_{k+1} = x_{k} + γ_{k} d_{k}**

d is a **descent direction** if ∇f(x_{k}) · d < 0. Then f becomes smaller for a small enough step.

| Method | Direction d_{k} | Step size γ_{k} |
|---|---|---|
| Gradient descent | −∇f(x_{k}) | Fixed or by a rule |
| **Steepest descent** | −∇f(x_{k}) | Best value by line search |
| **Newton–Raphson** | −H^{−1}∇f(x_{k}) | 1 |
| Stochastic gradient descent | −(gradient of a part of the data) | Small, becomes smaller |

In this module ∇f is written as a column vector.

# 4.2 Method of Steepest Descent and Ascent

**Steepest descent** is gradient descent with the **best** step size in each step.

**Algorithm (minimum):**

1. Choose a starting point x_{0} and a tolerance ε. Put k = 0.
2. Calculate the gradient g_{k} = ∇f(x_{k}). If |g_{k}| < ε, stop.
3. **Line search:** find γ_{k} > 0 that makes the function of one variable **φ(γ) = f(x_{k} − γg_{k})** smallest (φ′(γ) = 0).
4. **x_{k+1} = x_{k} − γ_{k}g_{k}**. Put k = k + 1 and go to step 2.

**Steepest ascent (maximum):** go in the direction of the gradient, **x_{k+1} = x_{k} + γ_{k}g_{k}**, and make φ(γ) = f(x_{k} + γg_{k}) largest.

**Step size for a quadratic function.** For f = (1/2)x^{T}Ax − b^{T}x + c with a symmetric positive definite A:

$$ **γ_{k} = ⟦frac g_{k}^{T}g_{k} // g_{k}^{T}Ag_{k}⟧**

**Proof.** φ′(γ) = −g^{T}∇f(x − γg) = −g^{T}(A(x − γg) − b) = −g^{T}(g − γAg) = −g^{T}g + γg^{T}Ag. Put this equal to 0.

**Property: two following directions are perpendicular.** At the best point of the line, φ′(γ_{k}) = −g_{k+1}^{T}g_{k} = 0. So the path goes in a **zigzag with right angles**.

**Speed (linear convergence)** for a quadratic function with the condition number κ = λ_{max}/λ_{min}:

$$ f(x_{k+1}) − f(x*) ≤ (⟦frac κ − 1 // κ + 1⟧)^{2} (f(x_{k}) − f(x*))

For κ = 1 (circles) one step is enough. For a large κ (long ellipses) the factor is near 1 and the method is slow.

:::fig Steepest descent for f = x − y + 2x^{2} + 2xy + y^{2}, and for circular contours
type: draw
size: 460 183.3
pline 133.3 96.5 132.9 96.4 132.5 96.4 132.0 96.4 131.5 96.5 130.9 96.6 130.4 96.9 129.7 97.2 129.1 97.5 128.5 98 127.8 98.4 127.2 99 126.5 99.5 125.9 100.2 125.3 100.8 124.7 101.5 124.2 102.2 123.7 102.9 123.3 103.5 122.9 104.2 122.5 104.9 122.3 105.6 122.0 106.2 121.9 106.8 121.8 107.3 121.8 107.8 121.9 108.3 122.0 108.7 122.2 109 122.4 109.3 122.7 109.5 123.1 109.6 123.5 109.6 124.0 109.6 124.5 109.5 125.1 109.4 125.6 109.1 126.3 108.8 126.9 108.5 127.5 108 128.2 107.6 128.8 107 129.5 106.5 130.1 105.8 130.7 105.2 131.3 104.5 131.8 103.8 132.3 103.1 132.7 102.5 133.1 101.8 133.5 101.1 133.7 100.4 134.0 99.8 134.1 99.2 134.2 98.7 134.2 98.2 134.1 97.7 134.0 97.3 133.8 97 133.6 96.7 133.3 96.5 thin
pline 139.8 88.5 139.0 88.3 138.0 88.1 137.0 88.2 135.8 88.4 134.6 88.8 133.3 89.3 131.9 90 130.5 90.8 129.0 91.7 127.6 92.8 126.1 94 124.7 95.3 123.3 96.7 122.0 98.1 120.7 99.6 119.5 101.1 118.4 102.7 117.4 104.2 116.5 105.8 115.8 107.3 115.2 108.7 114.7 110.1 114.4 111.5 114.2 112.7 114.1 113.8 114.3 114.8 114.5 115.7 114.9 116.4 115.5 117 116.2 117.5 117.0 117.7 118.0 117.9 119.0 117.8 120.2 117.6 121.4 117.2 122.7 116.7 124.1 116 125.5 115.2 127.0 114.3 128.4 113.2 129.9 112 131.3 110.7 132.7 109.3 134.0 107.9 135.3 106.4 136.5 104.9 137.6 103.3 138.6 101.8 139.5 100.2 140.2 98.7 140.8 97.3 141.3 95.9 141.6 94.5 141.8 93.3 141.9 92.2 141.7 91.2 141.5 90.3 141.1 89.6 140.5 89 139.8 88.5 thin
pline 154.4 70.7 152.5 70 150.4 69.8 148.0 69.9 145.5 70.3 142.7 71.2 139.8 72.3 136.7 73.9 133.5 75.7 130.3 77.8 127.1 80.2 123.8 82.9 120.6 85.7 117.5 88.8 114.5 92 111.7 95.4 109.0 98.8 106.6 102.3 104.4 105.7 102.4 109.2 100.7 112.6 99.3 115.8 98.2 119 97.5 121.9 97.1 124.7 97.0 127.2 97.3 129.4 97.9 131.4 98.8 133.1 100.1 134.4 101.6 135.3 103.5 136 105.6 136.2 108.0 136.1 110.5 135.7 113.3 134.8 116.2 133.7 119.3 132.1 122.5 130.3 125.7 128.2 128.9 125.8 132.2 123.1 135.4 120.3 138.5 117.2 141.5 114 144.3 110.6 147.0 107.2 149.4 103.7 151.6 100.3 153.6 96.8 155.3 93.4 156.7 90.2 157.8 87 158.5 84.1 158.9 81.3 159.0 78.8 158.7 76.6 158.1 74.6 157.2 72.9 155.9 71.6 154.4 70.7 thin
pline 168.9 52.9 166.0 51.9 162.7 51.5 159.1 51.7 155.1 52.4 150.8 53.7 146.2 55.5 141.5 57.8 136.6 60.7 131.6 64 126.6 67.7 121.6 71.8 116.6 76.3 111.8 81 107.2 86 102.8 91.2 98.6 96.5 94.8 101.8 91.4 107.2 88.3 112.6 85.7 117.8 83.6 122.9 81.9 127.7 80.7 132.3 80.1 136.6 80.0 140.5 80.4 144 81.3 147 82.8 149.6 84.7 151.6 87.1 153.1 90.0 154.1 93.3 154.5 96.9 154.3 100.9 153.6 105.2 152.3 109.8 150.5 114.5 148.2 119.4 145.3 124.4 142 129.4 138.3 134.4 134.2 139.4 129.7 144.2 125 148.8 120 153.2 114.8 157.4 109.5 161.2 104.2 164.6 98.8 167.7 93.4 170.3 88.2 172.4 83.1 174.1 78.3 175.3 73.7 175.9 69.4 176.0 65.5 175.6 62 174.7 59 173.2 56.4 171.3 54.4 168.9 52.9 thin
pline 187.0 30.7 182.8 29.3 178.1 28.7 172.8 28.9 167.0 30 160.8 31.8 154.3 34.5 147.4 37.8 140.4 41.9 133.2 46.7 125.9 52.1 118.7 58 111.6 64.4 104.6 71.3 97.9 78.5 91.6 85.9 85.6 93.6 80.1 101.3 75.1 109.1 70.7 116.8 67.0 124.4 63.9 131.7 61.5 138.7 59.8 145.3 58.9 151.5 58.7 157.1 59.3 162.1 60.7 166.5 62.7 170.2 65.5 173.1 69.0 175.3 73.2 176.7 77.9 177.3 83.2 177.1 89.0 176 95.2 174.2 101.7 171.5 108.6 168.2 115.6 164.1 122.8 159.3 130.1 153.9 137.3 148 144.4 141.6 151.4 134.7 158.1 127.5 164.4 120.1 170.4 112.4 175.9 104.7 180.9 96.9 185.3 89.2 189.0 81.6 192.1 74.3 194.5 67.3 196.2 60.7 197.1 54.5 197.3 48.9 196.7 43.9 195.3 39.5 193.3 35.8 190.5 32.9 187.0 30.7 thin
arrow 190 32.5 128 79.5 red
arrow 128 79.5 140.4 88.9 red
arrow 140.4 88.9 128 98.3 red
line 128 98.3 130.5 100.2 red
circle 190 32.5 1.7 thin fill=navy
circle 128 79.5 1.7 thin fill=navy
circle 140.4 88.9 1.7 thin fill=navy
circle 128 98.3 1.7 thin fill=navy
circle 130.5 100.2 1.7 thin fill=navy
text 196 29.9 "x_{0}" left bold size=7.4
text 120 73.9 "x_{1}" right bold size=7.4
text 146.4 86.3 "x_{2}" left bold size=7.4
text 130 7 "(a) zigzag" center bold size=7.2
circle 370 81.6 14 thin
circle 370 81.6 28 thin
circle 370 81.6 42 thin
circle 370 81.6 54 thin
arrow 411.3 116.4 370 81.6 red
circle 411.3 116.4 1.7 thin fill=navy
circle 370 81.6 1.7 thin fill=navy
text 370 7 "(b) circles (κ = 1): one step" center bold size=7.2
:::

:::note Example 1 (Steepest descent)
**Question.** Minimize f(x, y) = x − y + 2x² + 2xy + y² by steepest descent from (0, 0).

**Solution.**

$$ ∇f = ⟦1 + 4x + 2y; −1 + 2x + 2y⟧, A = H = ⟦4 & 2; 2 & 2⟧

**Step 1.** g_{0} = (1, −1). On the line x = −γ, y = γ: φ(γ) = −2γ + 2γ² − 2γ² + γ² = γ² − 2γ. φ′ = 2γ − 2 = 0, **γ = 1**. x_{1} = (−1, 1), f = −1.

**Step 2.** g_{1} = (1 − 4 + 2, −1 − 2 + 2) = (−1, −1). x = −1 + γ, y = 1 + γ: φ(γ) = 5γ² − 2γ − 1. φ′ = 10γ − 2 = 0, **γ = 0.2**. x_{2} = (−0.8, 1.2), f = −1.2.

**Step 3.** g_{2} = (0.2, −0.2), γ = 1, x_{3} = (−1, 1.4), f = −1.24.

**Step 4.** g_{3} = (−0.2, −0.2), γ = 0.2, x_{4} = (−0.96, 1.44), f = −1.248.

The points go to the minimum **(−1, 1.5)** with f = −1.25. Check: 1 + 4x + 2y = 0 and −1 + 2x + 2y = 0 give x = −1, y = 1.5. Each direction is perpendicular to the one before: (1, −1) · (−1, −1) = 0.
:::

:::note Example 2 (Steepest ascent)
**Question.** Maximize f(x, y) = 4x + 6y − 2x² − 2xy − 2y² by steepest ascent from (1, 1).

**Solution.** ∇f = (4 − 4x − 2y, 6 − 2x − 4y).

| k | (x, y) | ∇f | γ | f |
|---|---|---|---|---|
| 0 | (1, 1) | (−2, 0) | 1/4 | 4 |
| 1 | (0.5, 1) | (0, 1) | 1/4 | 4.5 |
| 2 | (0.5, 1.25) | (−0.5, 0) | 1/4 | 4.625 |
| 3 | (0.375, 1.25) | (0, 0.25) | 1/4 | 4.6563 |
| 4 | (0.375, 1.3125) | (−0.125, 0) | 1/4 | 4.6641 |

First line search: x = 1 − 2γ, y = 1: φ(γ) = 4(1 − 2γ) + 6 − 2(1 − 2γ)² − 2(1 − 2γ) − 2 = 4 + 4γ − 8γ². φ′ = 4 − 16γ = 0, γ = 1/4.

The exact maximum is at ∇f = 0: **(1/3, 4/3), f = 14/3 = 4.667**. H has D_{1} = −4 < 0 and D_{2} = 12 > 0, so it is a maximum.
:::

## 4.2.1 Inexact line search

For a general function the best γ cannot be found exactly with a formula. Two practical ways:

1. **Search in one variable:** find the minimum of φ(γ) with the Fibonacci search or the three-point search (module 3).
2. **Backtracking line search (Armijo rule):** start with a large step, for example γ = 1. As long as f has not become small enough, divide the step by 2. "Small enough" means

**f(x − γg) ≤ f(x) − c γ |g|², for example c = 0.1**

The second way is cheap and is used most.

:::note Example 3 (Backtracking line search)
**Question.** f(x, y) = x² + 4y², x_{0} = (2, 1). Find the step size by backtracking from γ = 1 with c = 0.1 and the factor 1/2.

**Solution.** f(x_{0}) = 8, g = (4, 8), |g|² = 80.

| γ | x_{0} − γg | f | Limit 8 − 0.1γ × 80 | Accept? |
|---|---|---|---|---|
| 1 | (−2, −7) | 200 | 0 | No |
| 1/2 | (0, −3) | 36 | 4 | No |
| 1/4 | (1, −1) | 5 | 6 | **Yes** |

So γ = 1/4 and x_{1} = (1, −1). (The exact line search gives γ = 80/(2 × 16 + 8 × 64) = 0.147.)
:::

# 4.3 Newton–Raphson Method

Steepest descent uses only the slope. The **Newton–Raphson (NR) method** also uses the **curvature** (second derivatives).

**Idea.** Replace f near x_{k} by its second-order Taylor polynomial and go directly to the minimum of this parabola (or paraboloid).

**One variable:**

$$ **x_{k+1} = x_{k} − ⟦frac f′(x_{k}) // f″(x_{k})⟧**

**Several variables:**

**x_{k+1} = x_{k} − H(x_{k})^{−1} ∇f(x_{k})**

**Derivation.** f(x_{k} + δ) ≈ f(x_{k}) + ∇f(x_{k})^{T}δ + (1/2)δ^{T}Hδ. The gradient with respect to δ is ∇f(x_{k}) + Hδ. Put it equal to 0: Hδ = −∇f(x_{k}), so δ = −H^{−1}∇f(x_{k}).

This is the same as using Newton's method for roots on the equation ∇f(x) = 0.

**Algorithm:**

1. Choose x_{0} near the solution and a tolerance ε.
2. Calculate g = ∇f(x_{k}) and H = H(x_{k}). If |g| < ε, stop.
3. Solve the linear system **Hδ = −g** (do not invert H).
4. x_{k+1} = x_{k} + δ. Go to step 2.

**Advantages:**

- **Quadratic convergence** near the solution: the number of correct digits is about doubled in each step.
- A quadratic function is solved in **one step** from any starting point.
- No step size has to be chosen.

**Disadvantages:**

- All second derivatives are needed. H has n² entries, and solving the system takes about n³ operations. This is impossible for millions of parameters.
- If H is singular, the step does not exist.
- The method goes to **any** stationary point, also to a maximum or a saddle point, if H is not positive definite.
- Far from the solution it can diverge.

**Improvements:** a step size (damped Newton), H + μI instead of H (Levenberg–Marquardt), an approximation of H^{−1} from gradients (quasi-Newton, BFGS).

:::fig Newton's method: go to the minimum of the parabola
type: draw
size: 460 115
arrow 56 55.6 262 55.6 navy
text 266 52 "x" left bold size=7.4
pline 61.8 40.9 63.9 40 65.9 39.1 68.0 38.2 70.1 37.3 72.1 36.4 74.2 35.5 76.2 34.6 78.3 33.8 80.4 32.9 82.4 32.1 84.5 31.2 86.6 30.4 88.6 29.6 90.7 28.8 92.8 28 94.8 27.3 96.9 26.6 99.0 25.9 101.0 25.2 103.1 24.6 105.1 24 107.2 23.4 109.3 22.9 111.3 22.4 113.4 22 115.5 21.6 117.5 21.2 119.6 20.9 121.7 20.7 123.7 20.5 125.8 20.3 127.8 20.3 129.9 20.3 132.0 20.3 134.0 20.5 136.1 20.7 138.2 21 140.2 21.3 142.3 21.8 144.4 22.3 146.4 22.9 148.5 23.6 150.6 24.4 152.6 25.3 154.7 26.4 156.7 27.5 158.8 28.7 160.9 30 162.9 31.5 165.0 33 167.1 34.7 169.1 36.6 171.2 38.5 173.3 40.6 175.3 42.8 177.4 45.2 179.4 47.7 181.5 50.4 183.6 53.2 185.6 56.2 187.7 59.3 189.8 62.6 191.8 66.1 193.9 69.8 196.0 73.6 198.0 77.6 200.1 81.8 202.2 86.2 204.2 90.8 206.3 95.6 navy
pline 97.9 86 99.5 82.7 101.0 79.6 102.5 76.5 104.1 73.6 105.6 70.7 107.1 67.9 108.7 65.2 110.2 62.7 111.7 60.2 113.3 57.8 114.8 55.5 116.4 53.3 117.9 51.3 119.4 49.3 121.0 47.4 122.5 45.6 124.0 43.9 125.6 42.3 127.1 40.8 128.6 39.4 130.2 38.1 131.7 36.9 133.2 35.7 134.8 34.7 136.3 33.8 137.9 33 139.4 32.3 140.9 31.7 142.5 31.1 144.0 30.7 145.5 30.4 147.1 30.1 148.6 30 150.1 30 151.7 30 153.2 30.2 154.8 30.4 156.3 30.8 157.8 31.2 159.4 31.8 160.9 32.4 162.4 33.1 164.0 34 165.5 34.9 167.0 35.9 168.6 37.1 170.1 38.3 171.6 39.6 173.2 41.1 174.7 42.6 176.3 44.2 177.8 45.9 179.3 47.7 180.9 49.6 182.4 51.6 183.9 53.7 185.5 55.9 187.0 58.3 188.5 60.6 190.1 63.1 191.6 65.7 193.2 68.4 194.7 71.2 196.2 74.1 197.8 77.1 199.3 80.2 200.8 83.3 202.4 86.6 203.9 90 205.4 93.5 dash
circle 192 66.4 2.6 thin fill=navy
circle 150 29.9 2.8 thin fill=pink
circle 150 24.2 2.6 thin fill=navy
line 150 29.9 150 55.6 dash
text 192 73.8 "x_{0} = 3" right bold size=7.2
text 150 61 "x_{1} = 2.5" center bold size=7.2
text 112 7 "f(x)" center size=7.2
text 214 11 "parabola at x_{0}" left size=7.2
text 300 103 "1. Put a parabola through x_{k} with" left size=7.2
text 300 91 "  the same slope and curvature as f." left size=7.2
text 300 73 "2. Its lowest point is x_{k+1}." left size=7.2
text 300 55 "3. Repeat: 3, 2.5, 2.2917, 2.2515, 2.25" left size=7.2
:::

:::note Example 4 (Newton's method in one variable)
**Question.** Find the minimum of f(x) = x⁴ − 3x³ + 2 with Newton's method from x_{0} = 3.

**Solution.** f′ = 4x³ − 9x², f″ = 12x² − 18x.

| k | x_{k} | f′(x_{k}) | f″(x_{k}) |
|---|---|---|---|
| 0 | 3 | 27 | 54 |
| 1 | 2.5 | 6.25 | 30 |
| 2 | 2.2917 | 0.8753 | 21.771 |
| 3 | 2.2515 | 0.0296 | 20.303 |
| 4 | 2.2500 | 0.00004 | 20.250 |

x_{1} = 3 − 27/54 = 2.5, x_{2} = 2.5 − 6.25/30 = 2.2917, …

**Minimum at x = 2.25**, f = −6.543. Exact: f′ = x²(4x − 9) = 0, x = 9/4, and f″(9/4) > 0.
:::

:::note Example 5 (Newton's method for a quadratic function)
**Question.** Minimize f(x, y) = x − y + 2x² + 2xy + y² with Newton's method from (0, 0). Compare with steepest descent.

**Solution.**

$$ g = ⟦1; −1⟧, H = ⟦4 & 2; 2 & 2⟧, H^{−1} = ⟦frac 1 // 4⟧ ⟦2 & −2; −2 & 4⟧ = ⟦0.5 & −0.5; −0.5 & 1⟧

$$ x_{1} = ⟦0; 0⟧ − ⟦0.5 & −0.5; −0.5 & 1⟧ ⟦1; −1⟧ = **⟦−1; 1.5⟧**

∇f(−1, 1.5) = (0, 0), so the minimum f = −1.25 is found in **one step**. Steepest descent was only near it after four steps.
:::

:::note Example 6 (Newton's method in two variables)
**Question.** Do Newton steps for f(x, y) = x⁴ + y⁴ − 4xy from (1.5, 1.2).

**Solution.** g = (4x³ − 4y, 4y³ − 4x). At (1.5, 1.2): g = (8.7, 0.912).

$$ H = ⟦12x^{2} & −4; −4 & 12y^{2}⟧ = ⟦27 & −4; −4 & 17.28⟧, det H = 450.56

$$ δ = −⟦frac 1 // 450.56⟧ ⟦17.28 & 4; 4 & 27⟧ ⟦8.7; 0.912⟧ = ⟦−0.3418; −0.1319⟧

x_{1} = **(1.1582, 1.0681)**, x_{2} = (1.0234, 1.0111), x_{3} = (1.0006, 1.0003). The sequence goes to the minimum **(1, 1)**, f = −2.
:::

:::note Example 7 (When Newton's method goes wrong)
**Question.** What does Newton's method do for f(x) = x³ − 3x from (a) x_{0} = 2, (b) x_{0} = −2, (c) x_{0} = 0?

**Solution.** f′ = 3x² − 3, f″ = 6x. The minimum is at x = 1, the maximum at x = −1.

(a) x_{1} = 2 − 9/12 = 1.25, x_{2} = 1.25 − 1.6875/7.5 = 1.025, … → **1, the minimum**.

(b) x_{1} = −2 + 9/12 = −1.25, x_{2} = −1.025, … → **−1, the maximum**. Here f″ < 0, so the parabola opens downwards and the method goes to its highest point.

(c) f″(0) = 0: **the step does not exist**.

So always test f″ > 0 (or H positive definite) before a Newton step.
:::

## 4.3.1 Quasi-Newton methods

Quasi-Newton methods do not calculate H. They build a matrix B that approximates H^{−1} from the **changes of the gradient**. With s = x_{k+1} − x_{k} and y = g_{k+1} − g_{k} the new matrix must satisfy **B y = s** (secant condition). The best known method is **BFGS**. **L-BFGS** stores only the last few vectors s and y and can be used for many variables. The speed is between steepest descent and Newton.

## 4.3.2 Comparison

| | Steepest descent | Newton–Raphson |
|---|---|---|
| Uses | First derivatives | First and second derivatives |
| Cost of one step | Small (n) | Large (about n³) |
| Convergence | Linear | Quadratic near the solution |
| Path | Zigzag for long ellipses | Direct |
| Starting point | May be far away | Should be near |
| Use | Large problems, start of a search | Small problems, high accuracy |

# 4.4 Gradient Descent in Machine Learning

In machine learning the cost is an **average (or sum) over the training examples**:

$$ **J(w) = ⟦frac 1 // N⟧ Σ_{i} J_{i}(w), ∇J(w) = ⟦frac 1 // N⟧ Σ_{i} ∇J_{i}(w)**

J_{i} is the loss of the example i. The three variants of gradient descent differ in **how many examples** are used for one step.

## 4.4.1 Batch gradient descent

All N examples are used for each step: **w ← w − α ∇J(w)**.

- The gradient is exact and the path is smooth.
- With a good α it goes to the global minimum of a convex cost.
- **Disadvantages:** one step is very expensive for large N; all data must be available; it can stay in a bad local minimum or a flat region.

One pass through all the training data is an **epoch**. Batch gradient descent makes **one update in each epoch**.

## 4.4.2 Stochastic gradient descent (SGD)

Each step uses **one** example i, chosen at random: **w ← w − α ∇J_{i}(w)**.

**Why does it work?** If i is chosen with equal probability, the expected value of ∇J_{i}(w) is (1/N)Σ∇J_{i}(w) = ∇J(w). So the random gradient is an **unbiased estimate** of the true gradient: on average the step has the right direction.

- N updates in each epoch, so there is fast progress at the beginning.
- Little memory; new data can be used at once (**online learning**).
- The noise can help to leave shallow local minima and saddle points.
- **Disadvantage:** the path is noisy. With a fixed α it does not stop at the minimum but moves around it.

**Learning rate schedule.** For convergence α must become smaller (Robbins–Monro conditions): **Σα_{k} = ∞ and Σα_{k}² < ∞**. Example: α_{k} = α_{0}/(1 + k d) with a decay rate d. In practice α is often divided by 10 after some epochs.

## 4.4.3 Mini-batch gradient descent

Each step uses a small random group B of m examples (often m = 32 to 512):

$$ **w ← w − α ⟦frac 1 // m⟧ Σ_{i in B} ∇J_{i}(w)**

**Algorithm:**

1. Choose w, α and the batch size m.
2. In each epoch: **shuffle** the data and divide it into N/m mini-batches.
3. For each mini-batch calculate the average gradient and update w.
4. Repeat until the error on the validation data no longer becomes smaller.

- The variance of the gradient is smaller than in SGD (by the factor 1/m).
- Matrix operations on a GPU calculate a whole batch almost as fast as one example.
- It is the **standard method** for training deep networks. (It is often simply called SGD.)
- **Number of updates in one epoch = N/m.**

:::fig Typical paths of the three variants to the minimum
type: draw
size: 460 122.2
pline 95.0 77.6 94.9 78.6 94.6 79.6 94.1 80.6 93.5 81.5 92.7 82.4 91.7 83.3 90.6 84.1 89.4 84.8 88.0 85.4 86.5 86 84.9 86.4 83.2 86.8 81.5 87 79.8 87.2 78.0 87.2 76.2 87.2 74.5 87 72.8 86.8 71.1 86.4 69.5 86 68.0 85.4 66.6 84.8 65.4 84.1 64.3 83.3 63.3 82.4 62.5 81.5 61.9 80.6 61.4 79.6 61.1 78.6 61.0 77.6 61.1 76.6 61.4 75.6 61.9 74.6 62.5 73.7 63.3 72.8 64.3 71.9 65.4 71.1 66.6 70.4 68.0 69.8 69.5 69.2 71.1 68.8 72.8 68.4 74.5 68.2 76.2 68 78.0 68 79.8 68 81.5 68.2 83.2 68.4 84.9 68.8 86.5 69.2 88.0 69.8 89.4 70.4 90.6 71.1 91.7 71.9 92.7 72.8 93.5 73.7 94.1 74.6 94.6 75.6 94.9 76.6 95.0 77.6 thin
pline 111.9 77.6 111.8 79.6 111.2 81.6 110.3 83.6 109.0 85.4 107.4 87.2 105.5 88.9 103.2 90.5 100.7 91.9 98.0 93.2 95.0 94.3 91.8 95.2 88.5 96 85.1 96.5 81.5 96.8 78.0 96.9 74.5 96.8 70.9 96.5 67.5 96 64.2 95.2 61.0 94.3 58.0 93.2 55.3 91.9 52.8 90.5 50.5 88.9 48.6 87.2 47.0 85.4 45.7 83.6 44.8 81.6 44.2 79.6 44.1 77.6 44.2 75.6 44.8 73.6 45.7 71.6 47.0 69.8 48.6 68 50.5 66.3 52.8 64.7 55.3 63.3 58.0 62 61.0 60.9 64.2 60 67.5 59.2 70.9 58.7 74.5 58.4 78.0 58.3 81.5 58.4 85.1 58.7 88.5 59.2 91.8 60 95.0 60.9 98.0 62 100.7 63.3 103.2 64.7 105.5 66.3 107.4 68 109.0 69.8 110.3 71.6 111.2 73.6 111.8 75.6 111.9 77.6 thin
pline 129.5 77.6 129.2 80.7 128.3 83.7 127.0 86.6 125.0 89.5 122.6 92.2 119.6 94.8 116.3 97.2 112.4 99.3 108.3 101.3 103.7 102.9 98.9 104.3 93.9 105.4 88.7 106.2 83.4 106.7 78.0 106.9 72.6 106.7 67.3 106.2 62.1 105.4 57.1 104.3 52.3 102.9 47.7 101.3 43.6 99.3 39.7 97.2 36.4 94.8 33.4 92.2 31.0 89.5 29.0 86.6 27.7 83.7 26.8 80.7 26.5 77.6 26.8 74.5 27.7 71.5 29.0 68.6 31.0 65.7 33.4 63 36.4 60.4 39.7 58 43.6 55.9 47.7 53.9 52.3 52.3 57.1 50.9 62.1 49.8 67.3 49 72.6 48.5 78.0 48.3 83.4 48.5 88.7 49 93.9 49.8 98.9 50.9 103.7 52.3 108.3 53.9 112.4 55.9 116.3 58 119.6 60.4 122.6 63 125.0 65.7 127.0 68.6 128.3 71.5 129.2 74.5 129.5 77.6 thin
pline 145.9 77.6 145.5 81.6 144.4 85.6 142.6 89.5 140.0 93.3 136.8 96.9 132.9 100.3 128.4 103.4 123.4 106.3 117.9 108.8 111.9 111 105.6 112.9 99.0 114.3 92.1 115.3 85.1 116 78.0 116.2 70.9 116 63.9 115.3 57.0 114.3 50.4 112.9 44.1 111 38.1 108.8 32.6 106.3 27.6 103.4 23.1 100.3 19.2 96.9 16.0 93.3 13.4 89.5 11.6 85.6 10.5 81.6 10.1 77.6 10.5 73.6 11.6 69.6 13.4 65.7 16.0 61.9 19.2 58.3 23.1 54.9 27.6 51.8 32.6 48.9 38.1 46.4 44.1 44.2 50.4 42.3 57.0 40.9 63.9 39.9 70.9 39.2 78.0 39 85.1 39.2 92.1 39.9 99.0 40.9 105.6 42.3 111.9 44.2 117.9 46.4 123.4 48.9 128.4 51.8 132.9 54.9 136.8 58.3 140.0 61.9 142.6 65.7 144.4 69.6 145.5 73.6 145.9 77.6 thin
pline 22.8 109.5 39.4 84.6 51.0 79.1 59.1 77.9 64.7 77.7 68.7 77.6 71.5 77.6 73.5 77.6 74.8 77.6 75.8 77.6 red
circle 22.8 109.5 1.4 thin fill=navy
circle 39.4 84.6 1.4 thin fill=navy
circle 51 79.1 1.4 thin fill=navy
circle 59.1 77.9 1.4 thin fill=navy
circle 64.7 77.7 1.4 thin fill=navy
circle 68.7 77.6 1.4 thin fill=navy
circle 71.5 77.6 1.4 thin fill=navy
circle 73.5 77.6 1.4 thin fill=navy
circle 74.8 77.6 1.4 thin fill=navy
circle 75.8 77.6 1.4 thin fill=navy
text 78 7 "batch" center bold size=7.4
pline 245.0 77.6 244.9 78.6 244.6 79.6 244.1 80.6 243.5 81.5 242.7 82.4 241.7 83.3 240.6 84.1 239.4 84.8 238.0 85.4 236.5 86 234.9 86.4 233.2 86.8 231.5 87 229.8 87.2 228.0 87.2 226.2 87.2 224.5 87 222.8 86.8 221.1 86.4 219.5 86 218.0 85.4 216.6 84.8 215.4 84.1 214.3 83.3 213.3 82.4 212.5 81.5 211.9 80.6 211.4 79.6 211.1 78.6 211.0 77.6 211.1 76.6 211.4 75.6 211.9 74.6 212.5 73.7 213.3 72.8 214.3 71.9 215.4 71.1 216.6 70.4 218.0 69.8 219.5 69.2 221.1 68.8 222.8 68.4 224.5 68.2 226.2 68 228.0 68 229.8 68 231.5 68.2 233.2 68.4 234.9 68.8 236.5 69.2 238.0 69.8 239.4 70.4 240.6 71.1 241.7 71.9 242.7 72.8 243.5 73.7 244.1 74.6 244.6 75.6 244.9 76.6 245.0 77.6 thin
pline 261.9 77.6 261.8 79.6 261.2 81.6 260.3 83.6 259.0 85.4 257.4 87.2 255.5 88.9 253.2 90.5 250.7 91.9 248.0 93.2 245.0 94.3 241.8 95.2 238.5 96 235.1 96.5 231.5 96.8 228.0 96.9 224.5 96.8 220.9 96.5 217.5 96 214.2 95.2 211.0 94.3 208.0 93.2 205.3 91.9 202.8 90.5 200.5 88.9 198.6 87.2 197.0 85.4 195.7 83.6 194.8 81.6 194.2 79.6 194.1 77.6 194.2 75.6 194.8 73.6 195.7 71.6 197.0 69.8 198.6 68 200.5 66.3 202.8 64.7 205.3 63.3 208.0 62 211.0 60.9 214.2 60 217.5 59.2 220.9 58.7 224.5 58.4 228.0 58.3 231.5 58.4 235.1 58.7 238.5 59.2 241.8 60 245.0 60.9 248.0 62 250.7 63.3 253.2 64.7 255.5 66.3 257.4 68 259.0 69.8 260.3 71.6 261.2 73.6 261.8 75.6 261.9 77.6 thin
pline 279.5 77.6 279.2 80.7 278.3 83.7 277.0 86.6 275.0 89.5 272.6 92.2 269.6 94.8 266.3 97.2 262.4 99.3 258.3 101.3 253.7 102.9 248.9 104.3 243.9 105.4 238.7 106.2 233.4 106.7 228.0 106.9 222.6 106.7 217.3 106.2 212.1 105.4 207.1 104.3 202.3 102.9 197.7 101.3 193.6 99.3 189.7 97.2 186.4 94.8 183.4 92.2 181.0 89.5 179.0 86.6 177.7 83.7 176.8 80.7 176.5 77.6 176.8 74.5 177.7 71.5 179.0 68.6 181.0 65.7 183.4 63 186.4 60.4 189.7 58 193.6 55.9 197.7 53.9 202.3 52.3 207.1 50.9 212.1 49.8 217.3 49 222.6 48.5 228.0 48.3 233.4 48.5 238.7 49 243.9 49.8 248.9 50.9 253.7 52.3 258.3 53.9 262.4 55.9 266.3 58 269.6 60.4 272.6 63 275.0 65.7 277.0 68.6 278.3 71.5 279.2 74.5 279.5 77.6 thin
pline 295.9 77.6 295.5 81.6 294.4 85.6 292.6 89.5 290.0 93.3 286.8 96.9 282.9 100.3 278.4 103.4 273.4 106.3 267.9 108.8 261.9 111 255.6 112.9 249.0 114.3 242.1 115.3 235.1 116 228.0 116.2 220.9 116 213.9 115.3 207.0 114.3 200.4 112.9 194.1 111 188.1 108.8 182.6 106.3 177.6 103.4 173.1 100.3 169.2 96.9 166.0 93.3 163.4 89.5 161.6 85.6 160.5 81.6 160.1 77.6 160.5 73.6 161.6 69.6 163.4 65.7 166.0 61.9 169.2 58.3 173.1 54.9 177.6 51.8 182.6 48.9 188.1 46.4 194.1 44.2 200.4 42.3 207.0 40.9 213.9 39.9 220.9 39.2 228.0 39 235.1 39.2 242.1 39.9 249.0 40.9 255.6 42.3 261.9 44.2 267.9 46.4 273.4 48.9 278.4 51.8 282.9 54.9 286.8 58.3 290.0 61.9 292.6 65.7 294.4 69.6 295.5 73.6 295.9 77.6 thin
pline 172.8 109.5 187.1 92.2 199.0 85 204.7 80.7 205.6 84.1 211.0 82.6 212.6 85.6 217.4 80 224.7 75.6 224.9 73.9 222.6 79.1 226.4 78.7 224.4 75.6 227.5 78.6 red
circle 172.8 109.5 1.4 thin fill=navy
circle 187.1 92.2 1.4 thin fill=navy
circle 199 85 1.4 thin fill=navy
circle 204.7 80.7 1.4 thin fill=navy
circle 205.6 84.1 1.4 thin fill=navy
circle 211 82.6 1.4 thin fill=navy
circle 212.6 85.6 1.4 thin fill=navy
circle 217.4 80 1.4 thin fill=navy
circle 224.7 75.6 1.4 thin fill=navy
circle 224.9 73.9 1.4 thin fill=navy
circle 222.6 79.1 1.4 thin fill=navy
circle 226.4 78.7 1.4 thin fill=navy
circle 224.4 75.6 1.4 thin fill=navy
circle 227.5 78.6 1.4 thin fill=navy
text 228 7 "mini-batch" center bold size=7.4
pline 395.0 77.6 394.9 78.6 394.6 79.6 394.1 80.6 393.5 81.5 392.7 82.4 391.7 83.3 390.6 84.1 389.4 84.8 388.0 85.4 386.5 86 384.9 86.4 383.2 86.8 381.5 87 379.8 87.2 378.0 87.2 376.2 87.2 374.5 87 372.8 86.8 371.1 86.4 369.5 86 368.0 85.4 366.6 84.8 365.4 84.1 364.3 83.3 363.3 82.4 362.5 81.5 361.9 80.6 361.4 79.6 361.1 78.6 361.0 77.6 361.1 76.6 361.4 75.6 361.9 74.6 362.5 73.7 363.3 72.8 364.3 71.9 365.4 71.1 366.6 70.4 368.0 69.8 369.5 69.2 371.1 68.8 372.8 68.4 374.5 68.2 376.2 68 378.0 68 379.8 68 381.5 68.2 383.2 68.4 384.9 68.8 386.5 69.2 388.0 69.8 389.4 70.4 390.6 71.1 391.7 71.9 392.7 72.8 393.5 73.7 394.1 74.6 394.6 75.6 394.9 76.6 395.0 77.6 thin
pline 411.9 77.6 411.8 79.6 411.2 81.6 410.3 83.6 409.0 85.4 407.4 87.2 405.5 88.9 403.2 90.5 400.7 91.9 398.0 93.2 395.0 94.3 391.8 95.2 388.5 96 385.1 96.5 381.5 96.8 378.0 96.9 374.5 96.8 370.9 96.5 367.5 96 364.2 95.2 361.0 94.3 358.0 93.2 355.3 91.9 352.8 90.5 350.5 88.9 348.6 87.2 347.0 85.4 345.7 83.6 344.8 81.6 344.2 79.6 344.1 77.6 344.2 75.6 344.8 73.6 345.7 71.6 347.0 69.8 348.6 68 350.5 66.3 352.8 64.7 355.3 63.3 358.0 62 361.0 60.9 364.2 60 367.5 59.2 370.9 58.7 374.5 58.4 378.0 58.3 381.5 58.4 385.1 58.7 388.5 59.2 391.8 60 395.0 60.9 398.0 62 400.7 63.3 403.2 64.7 405.5 66.3 407.4 68 409.0 69.8 410.3 71.6 411.2 73.6 411.8 75.6 411.9 77.6 thin
pline 429.5 77.6 429.2 80.7 428.3 83.7 427.0 86.6 425.0 89.5 422.6 92.2 419.6 94.8 416.3 97.2 412.4 99.3 408.3 101.3 403.7 102.9 398.9 104.3 393.9 105.4 388.7 106.2 383.4 106.7 378.0 106.9 372.6 106.7 367.3 106.2 362.1 105.4 357.1 104.3 352.3 102.9 347.7 101.3 343.6 99.3 339.7 97.2 336.4 94.8 333.4 92.2 331.0 89.5 329.0 86.6 327.7 83.7 326.8 80.7 326.5 77.6 326.8 74.5 327.7 71.5 329.0 68.6 331.0 65.7 333.4 63 336.4 60.4 339.7 58 343.6 55.9 347.7 53.9 352.3 52.3 357.1 50.9 362.1 49.8 367.3 49 372.6 48.5 378.0 48.3 383.4 48.5 388.7 49 393.9 49.8 398.9 50.9 403.7 52.3 408.3 53.9 412.4 55.9 416.3 58 419.6 60.4 422.6 63 425.0 65.7 427.0 68.6 428.3 71.5 429.2 74.5 429.5 77.6 thin
pline 445.9 77.6 445.5 81.6 444.4 85.6 442.6 89.5 440.0 93.3 436.8 96.9 432.9 100.3 428.4 103.4 423.4 106.3 417.9 108.8 411.9 111 405.6 112.9 399.0 114.3 392.1 115.3 385.1 116 378.0 116.2 370.9 116 363.9 115.3 357.0 114.3 350.4 112.9 344.1 111 338.1 108.8 332.6 106.3 327.6 103.4 323.1 100.3 319.2 96.9 316.0 93.3 313.4 89.5 311.6 85.6 310.5 81.6 310.1 77.6 310.5 73.6 311.6 69.6 313.4 65.7 316.0 61.9 319.2 58.3 323.1 54.9 327.6 51.8 332.6 48.9 338.1 46.4 344.1 44.2 350.4 42.3 357.0 40.9 363.9 39.9 370.9 39.2 378.0 39 385.1 39.2 392.1 39.9 399.0 40.9 405.6 42.3 411.9 44.2 417.9 46.4 423.4 48.9 428.4 51.8 432.9 54.9 436.8 58.3 440.0 61.9 442.6 65.7 444.4 69.6 445.5 73.6 445.9 77.6 thin
pline 322.8 109.5 339.6 96.8 349.0 87.7 340.0 85.8 349.7 78.5 362.2 80.5 365.3 73.9 377.3 66.8 380.0 71.3 373.5 70.2 366.7 72.9 369.1 73.3 378.1 67.5 383.6 81.1 367.7 80.2 378.3 66.6 380.6 65.3 386.0 73.3 396.6 88.2 399.9 83.2 red
circle 322.8 109.5 1.4 thin fill=navy
circle 339.6 96.8 1.4 thin fill=navy
circle 349 87.7 1.4 thin fill=navy
circle 340 85.8 1.4 thin fill=navy
circle 349.7 78.5 1.4 thin fill=navy
circle 362.2 80.5 1.4 thin fill=navy
circle 365.3 73.9 1.4 thin fill=navy
circle 377.3 66.8 1.4 thin fill=navy
circle 380 71.3 1.4 thin fill=navy
circle 373.5 70.2 1.4 thin fill=navy
circle 366.7 72.9 1.4 thin fill=navy
circle 369.1 73.3 1.4 thin fill=navy
circle 378.1 67.5 1.4 thin fill=navy
circle 383.6 81.1 1.4 thin fill=navy
circle 367.7 80.2 1.4 thin fill=navy
circle 378.3 66.6 1.4 thin fill=navy
circle 380.6 65.3 1.4 thin fill=navy
circle 386 73.3 1.4 thin fill=navy
circle 396.6 88.2 1.4 thin fill=navy
circle 399.9 83.2 1.4 thin fill=navy
text 378 7 "stochastic (SGD)" center bold size=7.4
:::

| | Batch | Stochastic (SGD) | Mini-batch |
|---|---|---|---|
| Examples for one step | N (all) | 1 | m, for example 32 |
| Updates in one epoch | 1 | N | N/m |
| Path to the minimum | Smooth | Very noisy | A little noisy |
| Cost of one step | High | Very low | Low |
| Use of a GPU | Good, but needs much memory | Poor | **Very good** |
| Large data sets | Slow | Good | **Best** |

:::note Example 8 (Compare the three variants)
**Question.** Fit ŷ = wx to the points (1, 2), (2, 3), (3, 7), (4, 8) with the squared error, from w = 0 with α = 0.05. (a) Three steps of batch gradient descent. (b) One epoch of SGD in the given order. (c) Two epochs of mini-batch gradient descent with m = 2.

**Solution.** The gradient for one point is 2(wx_{i} − y_{i})x_{i}. Exact solution: w = Σx_{i}y_{i}/Σx_{i}² = 61/30 = 2.033, MSE = 0.4917.

(a) First gradient: (2/4)(−2 − 6 − 21 − 32) = −30.5, so w = 0 + 0.05 × 30.5 = 1.525.

| Step | w before | Gradient | w after | MSE after |
|---|---|---|---|---|
| 1 | 0 | −30.5 | 1.525 | 2.430 |
| 2 | 1.525 | −7.625 | 1.9063 | 0.6128 |
| 3 | 1.9063 | −1.9063 | **2.0016** | 0.4992 |

(b) Each point gives one step:

| Point | w before | Gradient | w after |
|---|---|---|---|
| (1, 2) | 0 | 2(0 − 2)1 = −4 | 0.2 |
| (2, 3) | 0.2 | 2(0.4 − 3)2 = −10.4 | 0.72 |
| (3, 7) | 0.72 | 2(2.16 − 7)3 = −29.04 | 2.172 |
| (4, 8) | 2.172 | 2(8.688 − 8)4 = 5.504 | **1.8968** |

(c) Batches: first two points, last two points.

| Epoch | Batch | w before | Gradient | w after |
|---|---|---|---|---|
| 1 | 1, 2 | 0 | −8 | 0.4 |
| 1 | 3, 4 | 0.4 | −43 | 2.55 |
| 2 | 1, 2 | 2.55 | 4.75 | 2.3125 |
| 2 | 3, 4 | 2.3125 | 4.8125 | **2.0719** |

After one pass through the data SGD is already at 1.897, batch gradient descent only at 1.525. But SGD jumps above and below the best value 2.033.
:::

:::note Example 9 (Number of updates)
**Question.** A training set has 50,000 examples. Find the number of updates in 10 epochs for batch gradient descent, SGD, and mini-batches of 100.

**Solution.** Batch: 1 × 10 = **10**. SGD: 50,000 × 10 = **500,000**. Mini-batch: (50,000/100) × 10 = **5,000**.
:::

## 4.4.4 Practical tips for the learning rate and the features

- **Scale the features** (mean 0, standard deviation 1). Then the contours are rounder, κ is smaller, and gradient descent is faster.
- Plot the cost against the number of steps (**learning curve**). If it grows or jumps, make α smaller. If it falls very slowly, make α larger.
- Try values such as 0.1, 0.01, 0.001.
- **Early stopping:** stop if the validation error grows.

:::fig Learning curves: choice of the learning rate and early stopping
type: draw
size: 460 145
arrow 50 29.6 230 29.6 navy
arrow 50 29.6 50 129.6 navy
text 234 26 "updates" left bold size=7.4
text 50 133 "cost J" center bold size=7.4
pline 50.0 118.5 52.5 114.7 55.0 111 57.5 107.6 60.0 104.2 62.5 101.1 65.0 98.1 67.5 95.2 70.0 92.4 72.5 89.8 75.0 87.3 77.5 84.9 80.0 82.6 82.5 80.5 85.0 78.4 87.5 76.4 90.0 74.5 92.5 72.7 95.0 71 97.5 69.3 100.0 67.8 102.5 66.3 105.0 64.8 107.5 63.5 110.0 62.2 112.5 60.9 115.0 59.7 117.5 58.6 120.0 57.5 122.5 56.5 125.0 55.5 127.5 54.6 130.0 53.7 132.5 52.8 135.0 52 137.5 51.2 140.0 50.5 142.5 49.8 145.0 49.1 147.5 48.4 150.0 47.8 152.5 47.2 155.0 46.7 157.5 46.1 160.0 45.6 162.5 45.1 165.0 44.7 167.5 44.2 170.0 43.8 172.5 43.4 175.0 43 177.5 42.6 180.0 42.3 182.5 41.9 185.0 41.6 187.5 41.3 190.0 41 192.5 40.7 195.0 40.5 197.5 40.2 200.0 40 202.5 39.7 205.0 39.5 207.5 39.3 210.0 39.1 212.5 38.9 215.0 38.7 navy
pline 50.0 115 52.5 114.3 55.0 113.6 57.5 112.9 60.0 112.2 62.5 111.5 65.0 110.9 67.5 110.2 70.0 109.6 72.5 108.9 75.0 108.3 77.5 107.6 80.0 107 82.5 106.4 85.0 105.8 87.5 105.1 90.0 104.5 92.5 103.9 95.0 103.3 97.5 102.7 100.0 102.1 102.5 101.5 105.0 101 107.5 100.4 110.0 99.8 112.5 99.2 115.0 98.7 117.5 98.1 120.0 97.6 122.5 97 125.0 96.5 127.5 95.9 130.0 95.4 132.5 94.9 135.0 94.3 137.5 93.8 140.0 93.3 142.5 92.8 145.0 92.3 147.5 91.8 150.0 91.3 152.5 90.8 155.0 90.3 157.5 89.8 160.0 89.3 162.5 88.8 165.0 88.3 167.5 87.9 170.0 87.4 172.5 86.9 175.0 86.5 177.5 86 180.0 85.6 182.5 85.1 185.0 84.7 187.5 84.2 190.0 83.8 192.5 83.3 195.0 82.9 197.5 82.5 200.0 82.1 202.5 81.6 205.0 81.2 207.5 80.8 210.0 80.4 212.5 80 215.0 79.6 dash
pline 50.0 82.4 65.0 67.7 80.0 92.4 95.0 73.5 110.0 102.5 125.0 79.3 140.0 112.5 155.0 85.1 170.0 122.5 185.0 90.9 red
text 206 42 "good α" right bold size=7.2
text 206 87 "α too small" center bold size=7.2
text 176 121 "α too large" left bold size=7.2
text 140 7 "(a) learning rate" center bold size=7.2
arrow 290 29.6 430 29.6 navy
arrow 290 29.6 290 129.6 navy
text 434 26 "epochs" left bold size=7.4
text 290 133 "error" center bold size=7.4
pline 290.0 112.3 292.0 108.1 294.0 104.1 296.0 100.3 298.0 96.7 300.0 93.3 302.0 90.1 304.0 87 306.0 84.1 308.0 81.4 310.0 78.8 312.0 76.4 314.0 74.1 316.0 71.9 318.0 69.8 320.0 67.8 322.0 66 324.0 64.2 326.0 62.5 328.0 61 330.0 59.5 332.0 58.1 334.0 56.7 336.0 55.5 338.0 54.3 340.0 53.1 342.0 52.1 344.0 51.1 346.0 50.1 348.0 49.2 350.0 48.3 352.0 47.5 354.0 46.7 356.0 46 358.0 45.3 360.0 44.7 362.0 44.1 364.0 43.5 366.0 42.9 368.0 42.4 370.0 41.9 372.0 41.4 374.0 41 376.0 40.6 378.0 40.2 380.0 39.8 382.0 39.4 384.0 39.1 386.0 38.8 388.0 38.5 390.0 38.2 392.0 37.9 394.0 37.7 396.0 37.4 398.0 37.2 400.0 37 402.0 36.8 404.0 36.6 406.0 36.4 408.0 36.2 410.0 36 412.0 35.9 414.0 35.7 416.0 35.6 navy
pline 290.0 117.6 292.0 112.8 294.0 108.4 296.0 104.3 298.0 100.4 300.0 96.8 302.0 93.5 304.0 90.3 306.0 87.4 308.0 84.7 310.0 82.2 312.0 79.8 314.0 77.6 316.0 75.5 318.0 73.6 320.0 71.8 322.0 70.2 324.0 68.6 326.0 67.2 328.0 65.8 330.0 64.6 332.0 63.4 334.0 62.3 336.0 61.3 338.0 60.4 340.0 59.6 342.0 58.9 344.0 58.2 346.0 57.6 348.0 57.1 350.0 56.7 352.0 56.3 354.0 55.9 356.0 55.7 358.0 55.5 360.0 55.3 362.0 55.2 364.0 55.1 366.0 55.1 368.0 55.1 370.0 55.2 372.0 55.3 374.0 55.4 376.0 55.6 378.0 55.9 380.0 56.1 382.0 56.4 384.0 56.8 386.0 57.1 388.0 57.5 390.0 58 392.0 58.4 394.0 58.9 396.0 59.4 398.0 60 400.0 60.6 402.0 61.2 404.0 61.8 406.0 62.5 408.0 63.2 410.0 63.9 412.0 64.6 414.0 65.4 416.0 66.2 red
line 349 29.6 349 117.6 dash
text 353 109 "stop here" left bold size=7.2
text 420 75 "validation" right size=7.2
text 420 42 "training" right size=7.2
text 360 7 "(b) early stopping" center bold size=7.2
:::

:::note Common mistakes in this module
- Using a fixed step size and calling it steepest descent. Steepest descent finds the best γ in each step.
- Going in the direction +g for a minimum. For a minimum subtract, for a maximum add.
- Calculating the gradient for all points once. It must be calculated again at each new point.
- Forgetting to invert H correctly: for 2 × 2 exchange the diagonal, change the signs of the others, divide by the determinant.
- Saying that Newton's method always finds a minimum. It finds a stationary point.
- Mixing up iteration and epoch. An epoch is one pass through all the data.
- Forgetting to divide by the batch size m.
- Not shuffling the data before each epoch.
:::

# 4.5 Practice (with answers)

:::panel
1. Do one steepest descent step for f = x² + y² from (3, 4). **Answer:** γ = 1/2, the minimum (0, 0) at once
2. Find γ for g = (1, 2) and A = diag(2, 1). **Answer:** 5/6
3. Do one Newton step for f = x² − 4x from x = 10. **Answer:** x = 2
4. Do one Newton step for f = x³ − 3x from x = 2. **Answer:** 2 − 9/12 = 1.25
5. N = 1000, m = 50. How many updates are in one epoch? **Answer:** 20
6. Which variant has N updates in one epoch? **Answer:** SGD
7. For κ = 9, by which factor does the error of f become smaller in one steepest descent step (at least)? **Answer:** (8/10)² = 0.64
8. What is the angle between two following steepest descent directions? **Answer:** 90°
9. Does α_{k} = 1/k satisfy the Robbins–Monro conditions? **Answer:** Yes
10. For which kind of function does Newton's method need one step? **Answer:** Quadratic
:::

# Quick Revision

:::panel
- General step: x_{k+1} = x_{k} + γ_{k}d_{k}.
- Steepest descent: d = −g, γ by line search; quadratic: γ = g^{T}g/(g^{T}Ag).
- Following directions are perpendicular: zigzag. Slow for a large condition number.
- Steepest ascent: x_{k+1} = x_{k} + γg for a maximum.
- Newton–Raphson: x_{k+1} = x_{k} − H^{−1}∇f; quadratic convergence; one step for quadratic functions.
- Batch: all N examples for one step. SGD: one random example. Mini-batch: m examples.
- Updates in one epoch: 1, N, N/m.
- SGD works because the expected value of ∇J_{i} is ∇J.
- Robbins–Monro: Σα_{k} = ∞, Σα_{k}² < ∞.
- Scale the features; watch the learning curve.
:::

# 4.6 Important Exam Questions

:::panel
1. Explain the method of steepest descent with its algorithm. Derive the step size for a quadratic function.
2. Minimize a given function of two variables by steepest descent (two or three steps).
3. Maximize a given function by the method of steepest ascent.
4. Explain the Newton–Raphson method for optimization. Write its advantages and disadvantages.
5. Find the minimum of a given function with the Newton–Raphson method.
6. Compare steepest descent and the Newton–Raphson method.
7. Explain batch gradient descent, stochastic gradient descent and mini-batch gradient descent.
8. Compare batch, stochastic and mini-batch gradient descent.
9. Why does stochastic gradient descent work? Explain the learning rate schedule.
10. Fit ŷ = wx to given points with batch gradient descent and with SGD.
11. Explain the choice of the learning rate and the batch size.
:::
