---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 1
title: Vector Calculus
syllabus: Functions of several variables, differentiation and partial differentials, gradients of vector-valued functions, gradients of matrices, useful identities for computing gradients, linearization and multivariate Taylor series. (Texts: Deisenroth, Faisal and Ong, Mathematics for Machine Learning; Bubeck, Convex Optimization: Algorithms and Complexity) 
---

# 1.1 Functions of Several Variables

In machine learning a model has many numbers that can be changed, its **parameters**. The error of the model is a function of all these numbers. To make the error small we must know how it changes when the parameters change. This is the work of **vector calculus**.

A **function of several variables** f: R^{n} → R gives one real number for each vector x = (x_{1}, x_{2}, …, x_{n}).

| Kind of function | Example | Name of the derivative |
|---|---|---|
| f: R → R | f(x) = x² | Derivative f′(x), a number |
| f: R^{n} → R (scalar field) | Error of a model with n parameters | **Gradient**, 1 × n |
| f: R^{n} → R^{m} (vector field) | A layer of a neural network | **Jacobian**, m × n |
| f: R^{m×n} → R^{p×q} | A = product of matrices | Tensor (an array with four indices) |

- **Graph:** for n = 2 the points (x, y, f(x, y)) form a surface.
- **Level curve (contour line):** all points with f(x, y) = c. On a map, a contour line joins the places of the same height.
- **Limit and continuity:** f is continuous at a if f(x) → f(a) for **every** way in which x goes to a.

:::fig The function f(x, y) = x^{2} + y^{2}: graph and level curves
type: draw
size: 460 149
pline 124.0 43.1 125.2 44.3 125.9 45.4 126.3 46.5 126.2 47.5 125.7 48.5 124.8 49.4 123.5 50.2 121.8 50.9 119.8 51.4 117.5 51.8 114.9 52.1 112.1 52.3 109.1 52.3 105.9 52.1 102.7 51.8 99.4 51.4 96.1 50.9 92.8 50.2 89.7 49.4 86.8 48.5 84.0 47.5 81.6 46.5 79.4 45.4 77.5 44.3 76.0 43.1 74.8 41.9 74.1 40.8 73.7 39.7 73.8 38.7 74.3 37.7 75.2 36.8 76.5 36 78.2 35.3 80.2 34.8 82.5 34.4 85.1 34.1 87.9 33.9 90.9 33.9 94.1 34.1 97.3 34.4 100.6 34.8 103.9 35.3 107.2 36 110.3 36.8 113.2 37.7 116.0 38.7 118.4 39.7 120.6 40.8 122.5 41.9 124.0 43.1 navy
pline 134.0 52.6 135.6 54.2 136.7 55.8 137.1 57.4 137.0 58.9 136.3 60.2 135.1 61.5 133.2 62.6 130.9 63.6 128.0 64.4 124.8 65 121.1 65.4 117.1 65.6 112.8 65.6 108.4 65.4 103.8 65 99.1 64.4 94.4 63.6 89.9 62.6 85.5 61.5 81.3 60.2 77.4 58.9 73.9 57.4 70.8 55.8 68.1 54.2 66.0 52.6 64.4 51 63.3 49.4 62.9 47.8 63.0 46.3 63.7 45 64.9 43.7 66.8 42.6 69.1 41.6 72.0 40.8 75.2 40.2 78.9 39.8 82.9 39.6 87.2 39.6 91.6 39.8 96.2 40.2 100.9 40.8 105.6 41.6 110.1 42.6 114.5 43.7 118.7 45 122.6 46.3 126.1 47.8 129.2 49.4 131.9 51 134.0 52.6 navy
pline 141.6 62.1 143.6 64.1 144.9 66.1 145.5 68 145.3 69.8 144.5 71.5 142.9 73 140.7 74.4 137.8 75.5 134.4 76.5 130.3 77.2 125.8 77.7 120.9 78 115.7 78 110.2 77.7 104.6 77.2 98.9 76.5 93.2 75.5 87.6 74.4 82.2 73 77.1 71.5 72.4 69.8 68.0 68 64.2 66.1 61.0 64.1 58.4 62.1 56.4 60.1 55.1 58.1 54.5 56.2 54.7 54.4 55.5 52.7 57.1 51.2 59.3 49.8 62.2 48.7 65.6 47.7 69.7 47 74.2 46.5 79.1 46.2 84.3 46.2 89.8 46.5 95.4 47 101.1 47.7 106.8 48.7 112.4 49.8 117.8 51.2 122.9 52.7 127.6 54.4 132.0 56.2 135.8 58.1 139.0 60.1 141.6 62.1 navy
pline 148.1 71.6 150.4 73.9 151.8 76.2 152.5 78.4 152.4 80.5 151.4 82.4 149.6 84.2 147.0 85.8 143.7 87.1 139.7 88.2 135.0 89.1 129.8 89.7 124.2 89.9 118.2 89.9 111.8 89.7 105.3 89.1 98.7 88.2 92.1 87.1 85.7 85.8 79.5 84.2 73.6 82.4 68.1 80.5 63.1 78.4 58.7 76.2 55.0 73.9 51.9 71.6 49.6 69.3 48.2 67 47.5 64.8 47.6 62.7 48.6 60.8 50.4 59 53.0 57.4 56.3 56.1 60.3 55 65.0 54.1 70.2 53.5 75.8 53.3 81.8 53.3 88.2 53.5 94.7 54.1 101.3 55 107.9 56.1 114.3 57.4 120.5 59 126.4 60.8 131.9 62.7 136.9 64.8 141.3 67 145.0 69.3 148.1 71.6 navy
pline 154.8 83 157.4 85.6 159.1 88.2 159.9 90.7 159.7 93.1 158.6 95.3 156.5 97.3 153.6 99.2 149.8 100.7 145.2 102 139.9 102.9 134.0 103.6 127.6 103.9 120.7 103.9 113.5 103.6 106.1 102.9 98.5 102 91.0 100.7 83.7 99.2 76.6 97.3 69.9 95.3 63.6 93.1 57.9 90.7 52.9 88.2 48.6 85.6 45.2 83 42.6 80.4 40.9 77.8 40.1 75.3 40.3 72.9 41.4 70.7 43.5 68.7 46.4 66.8 50.2 65.3 54.8 64 60.1 63.1 66.0 62.4 72.4 62.1 79.3 62.1 86.5 62.4 93.9 63.1 101.5 64 109.0 65.3 116.3 66.8 123.4 68.7 130.1 70.7 136.4 72.9 142.1 75.3 147.1 77.8 151.4 80.4 154.8 83 navy
pline 45.2 83 47.9 78.2 50.7 73.6 53.4 69.3 56.2 65.2 58.9 61.4 61.6 57.8 64.4 54.5 67.1 51.4 69.9 48.5 72.6 45.9 75.3 43.6 78.1 41.5 80.8 39.6 83.6 38 86.3 36.7 89.0 35.6 91.8 34.7 94.5 34.1 97.3 33.7 100.0 33.6 102.7 33.7 105.5 34.1 108.2 34.7 111.0 35.6 113.7 36.7 116.4 38 119.2 39.6 121.9 41.5 124.7 43.6 127.4 45.9 130.1 48.5 132.9 51.4 135.6 54.5 138.4 57.8 141.1 61.4 143.8 65.2 146.6 69.3 149.3 73.6 152.1 78.2 154.8 83 thin
pline 44.1 68.2 46.9 64.1 49.7 60.3 52.5 56.7 55.3 53.3 58.1 50.3 60.9 47.4 63.7 44.8 66.5 42.5 69.3 40.4 72.1 38.5 74.9 36.9 77.7 35.6 80.5 34.5 83.2 33.6 86.0 33 88.8 32.6 91.6 32.5 94.4 32.6 97.2 33 100.0 33.6 102.8 34.5 105.6 35.6 108.4 36.9 111.2 38.5 114.0 40.4 116.8 42.5 119.5 44.8 122.3 47.4 125.1 50.3 127.9 53.4 130.7 56.7 133.5 60.3 136.3 64.1 139.1 68.2 141.9 72.5 144.7 77.1 147.5 81.9 150.3 86.9 153.1 92.2 155.9 97.8 thin
pline 75.8 62 77.0 58.3 78.2 54.7 79.4 51.5 80.7 48.4 81.9 45.7 83.1 43.1 84.3 40.8 85.5 38.8 86.7 37 87.9 35.5 89.1 34.2 90.3 33.1 91.5 32.3 92.7 31.8 94.0 31.4 95.2 31.4 96.4 31.6 97.6 32 98.8 32.7 100.0 33.6 101.2 34.8 102.4 36.2 103.6 37.9 104.8 39.8 106.0 41.9 107.3 44.3 108.5 47 109.7 49.9 110.9 53 112.1 56.4 113.3 60.1 114.5 63.9 115.7 68.1 116.9 72.5 118.1 77.1 119.3 82 120.6 87.1 121.8 92.5 123.0 98.1 124.2 103.9 thin
pline 121.7 68.2 120.6 64.1 119.5 60.3 118.4 56.7 117.3 53.3 116.2 50.3 115.2 47.4 114.1 44.8 113.0 42.5 111.9 40.4 110.8 38.5 109.7 36.9 108.7 35.6 107.6 34.5 106.5 33.6 105.4 33 104.3 32.6 103.2 32.5 102.2 32.6 101.1 33 100.0 33.6 98.9 34.5 97.8 35.6 96.8 36.9 95.7 38.5 94.6 40.4 93.5 42.5 92.4 44.8 91.3 47.4 90.3 50.3 89.2 53.4 88.1 56.7 87.0 60.3 85.9 64.1 84.8 68.2 83.8 72.5 82.7 77.1 81.6 81.9 80.5 86.9 79.4 92.2 78.3 97.8 thin
arrow 100 33.6 178 33.6 navy
arrow 100 33.6 134 63.1 navy
arrow 100 33.6 100 133.6 navy
text 183 31 "x" left bold size=7.4
text 138 64 "y" left bold size=7.4
text 100 137 "z = f(x, y)" center bold size=7.4
text 105 7 "(a) graph: a surface" center bold size=7.2
circle 320 79.6 20.2 thin
circle 320 79.6 28.5 thin
circle 320 79.6 34.9 thin
circle 320 79.6 40.3 thin
circle 320 79.6 46 thin
arrow 262 79.6 384 79.6 navy
arrow 320 23.6 320 137.6 navy
text 388 76 "x" left bold size=7.4
text 326 137 "y" left bold size=7.4
text 374 109 "c = 0.5, 1, 1.5, 2, 2.6" left size=7
text 374 97 "(from inside to outside)" left size=7
text 322 7 "(b) level curves f(x, y) = c" center bold size=7.2
:::

:::note Example 1 (Level curves and a limit)
**Question.** (a) Describe the level curves of f(x, y) = x² + 4y². (b) Show that g(x, y) = xy/(x² + y²) has no limit at (0, 0).

**Solution.**

(a) x² + 4y² = c with c > 0 is an **ellipse** with the half axes √c and √c/2. For c = 0 it is the point (0, 0), the minimum. For c < 0 there is no point.

(b) Along the line y = mx: g = m x²/(x² + m² x²) = **m/(1 + m²)**. The value depends on m: 0 for m = 0 and 1/2 for m = 1. Different ways give different values, so there is **no limit**.
:::

# 1.2 Differentiation of Functions of One Variable

**Difference quotient.** The slope of the secant through two points of the graph is

$$ ⟦frac δy // δx⟧ = ⟦frac f(x + δx) − f(x) // δx⟧

**Derivative.** In the limit the secant becomes the tangent:

$$ f′(x) = ⟦frac df // dx⟧ = lim_{h→0} ⟦frac f(x + h) − f(x) // h⟧

The derivative points in the direction in which f **increases**.

| Rule | Formula |
|---|---|
| Sum | (f + g)′ = f′ + g′ |
| Product | (f g)′ = f′ g + f g′ |
| Quotient | (f/g)′ = (f′ g − f g′)/g² |
| Chain | (g(f(x)))′ = g′(f(x)) f′(x) |

## 1.2.1 Taylor series in one variable

The **Taylor polynomial** of degree n of f at x_{0} is

$$ T_{n}(x) = f(x_{0}) + f′(x_{0})(x − x_{0}) + ⟦frac f″(x_{0}) // 2!⟧ (x − x_{0})^{2} + … + ⟦frac f^{(n)}(x_{0}) // n!⟧ (x − x_{0})^{n}

With infinitely many terms it is the **Taylor series**; for x_{0} = 0 it is the **Maclaurin series**. A Taylor polynomial is a good approximation near x_{0}. A polynomial of degree n is equal to its own T_{n}.

:::note Example 2 (Taylor polynomials)
**Question.** (a) Find the Taylor polynomial of degree 4 of f(x) = x⁴ at x_{0} = 1. (b) Find the Maclaurin series of e^{x} sin x up to x³.

**Solution.**

(a) f = x⁴, f′ = 4x³, f″ = 12x², f‴ = 24x, f⁗ = 24. At x = 1 they are 1, 4, 12, 24, 24.

T_{4}(x) = **1 + 4(x − 1) + 6(x − 1)² + 4(x − 1)³ + (x − 1)⁴**

If this is multiplied out, we get x⁴ again.

(b) e^{x} = 1 + x + x²/2 + x³/6 + …, sin x = x − x³/6 + …

e^{x} sin x = x + x² + (1/2 − 1/6)x³ + … = **x + x² + x³/3 + …**
:::

# 1.3 Partial Differentiation and Gradients

The **partial derivative** of f: R^{n} → R with respect to x_{i} is the derivative when **only x_{i} changes** and all the other variables are kept constant:

$$ ⟦frac ∂f // ∂x_{1}⟧ = lim_{h→0} ⟦frac f(x_{1} + h, x_{2}, …, x_{n}) − f(x) // h⟧

The partial derivatives are collected in a **row vector**, the **gradient** of f:

$$ **∇_{x}f = grad f = ⟦frac df // dx⟧ = ⟦∂f/∂x_{1} & ∂f/∂x_{2} & … & ∂f/∂x_{n}⟧**

It is a 1 × n matrix. With this rule the chain rule is simply a product of matrices. (Many books on optimization write the gradient as a column. We do this from module 2 on, where it is subtracted from the column vector x.)

**Meaning of the gradient:**

- It points in the direction of the **steepest increase** of f. −∇f is the direction of the steepest decrease.
- Its length is the **largest rate of change** at this point.
- It is **perpendicular to the level curve** through the point.
- **Directional derivative** in the direction of a unit vector u: **D_{u} f = ∇f · u = |∇f| cos θ**.

**Proof of the first point.** D_{u} f = |∇f| cos θ, where θ is the angle between ∇f and u. It is largest for cos θ = 1, that is, if u has the direction of ∇f. It is smallest, −|∇f|, for the opposite direction.

:::fig The gradient is perpendicular to the level curve and points uphill
type: draw
size: 460 128.7
pline 181.5 52.9 181.3 54.5 180.8 56.1 180.0 57.6 178.8 59.1 177.3 60.6 175.5 61.9 173.4 63.1 171.1 64.3 168.5 65.3 165.8 66.2 162.8 66.9 159.7 67.5 156.5 67.9 153.3 68.1 150.0 68.2 146.7 68.1 143.5 67.9 140.3 67.5 137.2 66.9 134.2 66.2 131.5 65.3 128.9 64.3 126.6 63.1 124.5 61.9 122.7 60.6 121.2 59.1 120.0 57.6 119.2 56.1 118.7 54.5 118.5 52.9 118.7 51.3 119.2 49.7 120.0 48.2 121.2 46.7 122.7 45.3 124.5 43.9 126.6 42.7 128.9 41.5 131.5 40.5 134.2 39.6 137.2 38.9 140.3 38.3 143.5 37.9 146.7 37.7 150.0 37.6 153.3 37.7 156.5 37.9 159.7 38.3 162.8 38.9 165.8 39.6 168.5 40.5 171.1 41.5 173.4 42.7 175.5 43.9 177.3 45.3 178.8 46.7 180.0 48.2 180.8 49.7 181.3 51.3 181.5 52.9 thin
pline 202.5 52.9 202.2 55.6 201.4 58.2 199.9 60.8 198.0 63.3 195.5 65.7 192.5 67.9 189.0 70 185.1 71.9 180.9 73.5 176.2 75 171.4 76.2 166.2 77.2 160.9 77.8 155.5 78.3 150.0 78.4 144.5 78.3 139.1 77.8 133.8 77.2 128.6 76.2 123.8 75 119.1 73.5 114.9 71.9 111.0 70 107.5 67.9 104.5 65.7 102.0 63.3 100.1 60.8 98.6 58.2 97.8 55.6 97.5 52.9 97.8 50.2 98.6 47.6 100.1 45 102.0 42.5 104.5 40.2 107.5 37.9 111.0 35.8 114.9 33.9 119.1 32.3 123.7 30.8 128.6 29.6 133.8 28.6 139.1 28 144.5 27.5 150.0 27.4 155.5 27.5 160.9 28 166.2 28.6 171.4 29.6 176.2 30.8 180.9 32.3 185.1 33.9 189.0 35.8 192.5 37.9 195.5 40.2 198.0 42.5 199.9 45 201.4 47.6 202.2 50.2 202.5 52.9 thin
pline 223.5 52.9 223.1 56.6 221.9 60.3 219.9 63.9 217.1 67.4 213.7 70.7 209.5 73.9 204.6 76.8 199.2 79.4 193.2 81.8 186.8 83.8 179.9 85.5 172.7 86.9 165.3 87.8 157.7 88.4 150.0 88.6 142.3 88.4 134.7 87.8 127.3 86.9 120.1 85.5 113.3 83.8 106.8 81.8 100.8 79.4 95.4 76.8 90.5 73.9 86.3 70.7 82.9 67.4 80.1 63.9 78.1 60.3 76.9 56.6 76.5 52.9 76.9 49.2 78.1 45.5 80.1 41.9 82.9 38.4 86.3 35.1 90.5 31.9 95.4 29 100.8 26.4 106.8 24 113.2 22 120.1 20.3 127.3 18.9 134.7 18 142.3 17.4 150.0 17.2 157.7 17.4 165.3 18 172.7 18.9 179.9 20.3 186.8 22 193.2 24 199.2 26.4 204.6 29 209.5 31.9 213.7 35.1 217.1 38.4 219.9 41.9 221.9 45.5 223.1 49.2 223.5 52.9 thin
pline 244.5 52.9 244.0 57.7 242.4 62.4 239.9 67.1 236.3 71.6 231.8 75.9 226.5 79.9 220.2 83.6 213.2 87 205.5 90 197.2 92.7 188.4 94.8 179.2 96.6 169.6 97.8 159.9 98.5 150.0 98.8 140.1 98.5 130.4 97.8 120.8 96.6 111.6 94.8 102.8 92.7 94.5 90 86.8 87 79.8 83.6 73.5 79.9 68.2 75.9 63.7 71.6 60.1 67.1 57.6 62.4 56.0 57.7 55.5 52.9 56.0 48.1 57.6 43.4 60.1 38.7 63.7 34.2 68.2 30 73.5 25.9 79.8 22.2 86.8 18.8 94.5 15.8 102.7 13.1 111.6 11 120.8 9.2 130.4 8 140.1 7.3 150.0 7 159.9 7.3 169.6 8 179.2 9.2 188.4 11 197.2 13.1 205.5 15.8 213.2 18.8 220.2 22.2 226.5 25.9 231.8 30 236.3 34.2 239.9 38.7 242.4 43.4 244.0 48.1 244.5 52.9 thin
line 241 57.8 166.5 96.7 dash
arrow 203.8 77.2 224.1 116.3 red
arrow 203.8 77.2 187.1 45.3 green
circle 203.8 77.2 2.6 thin fill=navy
arrow 203.8 77.2 241.4 91 navy
text 229.1 116.7 "∇f: steepest increase" left bold size=7.2
text 245.4 86.4 "u: D_{u}f = |∇f| cos θ" left size=7
text 185.1 35.7 "−∇f: steepest decrease" center size=7
text 162.5 100.1 "tangent of the level curve" right size=7
circle 150 52.9 2 thin fill=navy
text 145 50.3 "minimum" right size=6.6
:::

:::note Example 3 (Gradient and directional derivative)
**Question.** For f(x, y) = x³y + 2xy² find the gradient, its value at (1, 2), and the directional derivative there in the direction of the vector (3, 4). In which direction does f decrease fastest?

**Solution.** ∂f/∂x = 3x²y + 2y², ∂f/∂y = x³ + 4xy.

$$ ∇f = ⟦3x^{2}y + 2y^{2} & x^{3} + 4xy⟧, **∇f(1, 2) = ⟦14 & 9⟧**

Unit vector: u = (3, 4)/5. D_{u} f = (14 × 3 + 9 × 4)/5 = 78/5 = **15.6**.

f decreases fastest in the direction **−(14, 9)**. The rate is −√(14² + 9²) = −√277 = −16.64.
:::

## 1.3.1 Rules of partial differentiation

For functions f and g of a vector x:

- **Product rule:** ∂(f g)/∂x = (∂f/∂x) g + f (∂g/∂x)
- **Sum rule:** ∂(f + g)/∂x = ∂f/∂x + ∂g/∂x
- **Chain rule:** ∂(g(f(x)))/∂x = (∂g/∂f)(∂f/∂x)

The factors are now vectors and matrices, so the **order matters**.

## 1.3.2 Chain rule for several variables

Let f depend on x_{1} and x_{2}, and both depend on t. Then

$$ **⟦frac df // dt⟧ = ⟦∂f/∂x_{1} & ∂f/∂x_{2}⟧ ⟦∂x_{1}/∂t; ∂x_{2}/∂t⟧ = ⟦frac ∂f // ∂x_{1}⟧ ⟦frac ∂x_{1} // ∂t⟧ + ⟦frac ∂f // ∂x_{2}⟧ ⟦frac ∂x_{2} // ∂t⟧**

If x_{1} and x_{2} depend on **two** variables s and t, the gradient is a product of two matrices:

$$ ⟦frac df // d(s, t)⟧ = ⟦∂f/∂x_{1} & ∂f/∂x_{2}⟧ ⟦∂x_{1}/∂s & ∂x_{1}/∂t; ∂x_{2}/∂s & ∂x_{2}/∂t⟧

:::note Example 4 (Chain rule)
**Question.** (a) f = x² + 3y, x = cos t, y = sin t. Find df/dt. (b) f = x²y, x = s + t, y = s − t. Find ∂f/∂s and ∂f/∂t at s = 2, t = 1.

**Solution.**

(a) df/dt = 2x · (−sin t) + 3 · cos t = −2 sin t cos t + 3 cos t = **cos t (3 − 2 sin t)**.

(b) ∂f/∂x = 2xy, ∂f/∂y = x². At s = 2, t = 1: x = 3, y = 1, so ∂f/∂x = 6, ∂f/∂y = 9.

$$ ⟦6 & 9⟧ ⟦1 & 1; 1 & −1⟧ = ⟦15 & −3⟧

**∂f/∂s = 15, ∂f/∂t = −3**.
:::

## 1.3.3 Testing a gradient by numbers

A programmed gradient can be tested with **finite differences**: change one variable by a small h (about 10^{−4}) and compare (f(x + h) − f(x − h))/(2h) with the formula. If the relative difference is above 10^{−6}, the program is probably wrong. This is called **gradient checking**.

# 1.4 Gradients of Vector-Valued Functions

A vector-valued function f: R^{n} → R^{m} has m component functions: f(x) = (f_{1}(x), …, f_{m}(x))^{T}. Each component has a gradient, a row vector. Written below each other they form the **Jacobian matrix**, the collection of all first-order partial derivatives:

$$ **J = ∇_{x}f = ⟦frac df // dx⟧ = ⟦∂f_{1}/∂x_{1} & ∂f_{1}/∂x_{2} & … & ∂f_{1}/∂x_{n}; … & … & … & …; ∂f_{m}/∂x_{1} & ∂f_{m}/∂x_{2} & … & ∂f_{m}/∂x_{n}⟧, J(i, j) = ∂f_{i}/∂x_{j}**

It is an **m × n matrix**: one **row for each component** of f and one **column for each variable**.

**Use of the Jacobian:**

1. In the chain rule: for h(x) = g(f(x)), **dh/dx = (dg/df)(df/dx)** is a product of Jacobians. The dimensions must fit: (p × m)(m × n) = p × n.
2. For m = n, **|det J|** tells by which factor a small area or volume is changed by the mapping. This is used for a change of variables in integrals and in probability.
3. It gives the best linear approximation: f(x + δ) ≈ f(x) + J δ.

:::fig The Jacobian is the best linear description of a mapping near a point
type: draw
size: 460 150
line 40 35.6 40 107.6 navy
line 40 35.6 112 35.6 navy
line 58 35.6 58 107.6 navy
line 40 53.6 112 53.6 navy
line 76 35.6 76 107.6 navy
line 40 71.6 112 71.6 navy
line 94 35.6 94 107.6 navy
line 40 89.6 112 89.6 navy
line 112 35.6 112 107.6 navy
line 40 107.6 112 107.6 navy
poly 40 35.6 58 35.6 58 53.6 40 53.6 thin fill=cream
pline 278.0 29.6 278.5 31.5 279.1 33.4 279.6 35.3 280.2 37.2 280.7 39.1 281.2 41 281.8 42.9 282.3 44.8 282.9 46.7 283.4 48.6 283.9 50.5 284.5 52.4 285.0 54.3 285.6 56.2 286.1 58.1 286.6 60 287.2 61.9 287.7 63.8 288.3 65.7 288.8 67.6 289.3 69.5 289.9 71.4 290.4 73.3 291.0 75.2 291.5 77.1 292.0 79 292.6 80.9 293.1 82.8 293.7 84.7 294.2 86.6 294.7 88.5 295.3 90.4 295.8 92.3 296.4 94.2 296.9 96.1 297.4 98 298.0 99.9 298.5 101.8 299.1 103.7 299.6 105.6 navy
pline 278.0 29.6 280.2 30.2 282.4 30.8 284.6 31.5 286.8 32.1 289.0 32.8 291.2 33.5 293.4 34.2 295.6 35 297.8 35.7 300.0 36.5 302.2 37.3 304.4 38.1 306.6 38.9 308.8 39.8 311.0 40.6 313.2 41.5 315.4 42.4 317.6 43.3 319.8 44.2 322.0 45.2 324.2 46.2 326.4 47.2 328.6 48.2 330.8 49.2 333.0 50.2 335.2 51.3 337.4 52.4 339.6 53.5 341.8 54.6 344.0 55.7 346.2 56.8 348.4 58 350.6 59.2 352.8 60.4 355.0 61.6 357.2 62.9 359.4 64.1 361.6 65.4 363.8 66.7 366.0 68 navy
pline 300.0 36.5 300.7 38.4 301.5 40.3 302.2 42.2 303.0 44.1 303.7 46 304.4 47.9 305.2 49.8 305.9 51.7 306.6 53.6 307.4 55.5 308.1 57.4 308.9 59.3 309.6 61.2 310.3 63.1 311.1 65 311.8 66.9 312.5 68.8 313.3 70.7 314.0 72.6 314.8 74.5 315.5 76.4 316.2 78.3 317.0 80.2 317.7 82.1 318.4 84 319.2 85.9 319.9 87.8 320.7 89.7 321.4 91.6 322.1 93.5 322.9 95.4 323.6 97.3 324.4 99.2 325.1 101.1 325.8 103 326.6 104.9 327.3 106.8 328.0 108.7 328.8 110.6 329.5 112.5 navy
pline 283.4 48.6 285.8 49.2 288.2 49.8 290.6 50.5 293.0 51.1 295.4 51.8 297.8 52.5 300.2 53.2 302.6 54 305.0 54.7 307.4 55.5 309.8 56.3 312.2 57.1 314.6 57.9 317.0 58.8 319.4 59.6 321.8 60.5 324.2 61.4 326.6 62.3 329.0 63.2 331.4 64.2 333.8 65.2 336.2 66.2 338.6 67.2 341.0 68.2 343.3 69.2 345.7 70.3 348.1 71.4 350.5 72.5 352.9 73.6 355.3 74.7 357.7 75.8 360.1 77 362.5 78.2 364.9 79.4 367.3 80.6 369.7 81.9 372.1 83.1 374.5 84.4 376.9 85.7 379.3 87 navy
pline 322.0 45.2 322.9 47.1 323.9 49 324.8 50.9 325.7 52.8 326.7 54.7 327.6 56.6 328.6 58.5 329.5 60.4 330.4 62.3 331.4 64.2 332.3 66.1 333.2 68 334.2 69.9 335.1 71.8 336.0 73.7 337.0 75.6 337.9 77.5 338.8 79.4 339.8 81.3 340.7 83.2 341.7 85.1 342.6 87 343.5 88.9 344.5 90.8 345.4 92.7 346.3 94.6 347.3 96.5 348.2 98.4 349.1 100.3 350.1 102.2 351.0 104.1 352.0 106 352.9 107.9 353.8 109.8 354.8 111.7 355.7 113.6 356.6 115.5 357.6 117.4 358.5 119.3 359.4 121.2 navy
pline 288.8 67.6 291.4 68.2 294.0 68.8 296.6 69.5 299.2 70.1 301.8 70.8 304.4 71.5 307.0 72.2 309.6 73 312.2 73.7 314.8 74.5 317.4 75.3 320.0 76.1 322.5 76.9 325.1 77.8 327.7 78.6 330.3 79.5 332.9 80.4 335.5 81.3 338.1 82.2 340.7 83.2 343.3 84.2 345.9 85.2 348.5 86.2 351.1 87.2 353.7 88.2 356.3 89.3 358.9 90.4 361.5 91.5 364.1 92.6 366.7 93.7 369.3 94.8 371.9 96 374.5 97.2 377.1 98.4 379.7 99.6 382.3 100.9 384.9 102.1 387.4 103.4 390.0 104.7 392.6 106 navy
pline 344.0 55.7 345.1 57.6 346.3 59.5 347.4 61.4 348.5 63.3 349.7 65.2 350.8 67.1 351.9 69 353.1 70.9 354.2 72.8 355.3 74.7 356.5 76.6 357.6 78.5 358.7 80.4 359.9 82.3 361.0 84.2 362.1 86.1 363.3 88 364.4 89.9 365.5 91.8 366.7 93.7 367.8 95.6 368.9 97.5 370.1 99.4 371.2 101.3 372.4 103.2 373.5 105.1 374.6 107 375.8 108.9 376.9 110.8 378.0 112.7 379.2 114.6 380.3 116.5 381.4 118.4 382.6 120.3 383.7 122.2 384.8 124.1 386.0 126 387.1 127.9 388.2 129.8 389.4 131.7 navy
pline 294.2 86.6 297.0 87.2 299.8 87.8 302.6 88.5 305.4 89.1 308.2 89.8 311.0 90.5 313.8 91.2 316.6 92 319.3 92.7 322.1 93.5 324.9 94.3 327.7 95.1 330.5 95.9 333.3 96.8 336.1 97.6 338.9 98.5 341.7 99.4 344.5 100.3 347.3 101.2 350.1 102.2 352.9 103.2 355.7 104.2 358.5 105.2 361.3 106.2 364.1 107.2 366.8 108.3 369.6 109.4 372.4 110.5 375.2 111.6 378.0 112.7 380.8 113.8 383.6 115 386.4 116.2 389.2 117.4 392.0 118.6 394.8 119.9 397.6 121.1 400.4 122.4 403.2 123.7 406.0 125 navy
pline 366.0 68 367.3 69.9 368.7 71.8 370.0 73.7 371.3 75.6 372.7 77.5 374.0 79.4 375.3 81.3 376.7 83.2 378.0 85.1 379.3 87 380.7 88.9 382.0 90.8 383.3 92.7 384.6 94.6 386.0 96.5 387.3 98.4 388.6 100.3 390.0 102.2 391.3 104.1 392.6 106 394.0 107.9 395.3 109.8 396.6 111.7 398.0 113.6 399.3 115.5 400.6 117.4 402.0 119.3 403.3 121.2 404.6 123.1 406.0 125 407.3 126.9 408.6 128.8 410.0 130.7 411.3 132.6 412.6 134.5 414.0 136.4 415.3 138.3 416.6 140.2 417.9 142.1 419.3 144 navy
pline 299.6 105.6 302.6 106.2 305.6 106.8 308.6 107.5 311.6 108.1 314.6 108.8 317.6 109.5 320.5 110.2 323.5 111 326.5 111.7 329.5 112.5 332.5 113.3 335.5 114.1 338.5 114.9 341.5 115.8 344.5 116.6 347.5 117.5 350.5 118.4 353.5 119.3 356.4 120.2 359.4 121.2 362.4 122.2 365.4 123.2 368.4 124.2 371.4 125.2 374.4 126.2 377.4 127.3 380.4 128.4 383.4 129.5 386.4 130.6 389.4 131.7 392.4 132.8 395.3 134 398.3 135.2 401.3 136.4 404.3 137.6 407.3 138.9 410.3 140.1 413.3 141.4 416.3 142.7 419.3 144 navy
poly 278 29.6 300 36.5 307.4 55.5 283.4 48.6 thin fill=cream
arrow 132 71.6 254 71.6 red
text 193 79 "f: R^{2} → R^{2}" center bold size=8
text 193 59 "Jacobian J" center size=7.4
text 49 42 "A" center bold size=7.4
text 292.2 40 "B" center bold size=7.4
text 76 15 "small square with the area A" center bold size=7.2
text 345 7 "image with the area B ≈ |det J| A" center bold size=7.2
:::

:::note Example 5 (Jacobian)
**Question.** Find the Jacobian of (a) f(x, y) = (x²y, 5x + sin y) at (1, 0); (b) g(x, y) = (x² + y², 2xy), and its determinant.

**Solution.**

$$ (a) J = ⟦2xy & x^{2}; 5 & cos y⟧, J(1, 0) = **⟦0 & 1; 5 & 1⟧**

$$ (b) J = ⟦2x & 2y; 2y & 2x⟧, det J = 4x^{2} − 4y^{2} = **4(x − y)(x + y)**
:::

:::note Example 6 (Gradient of f(x) = Ax)
**Question.** Let f(x) = Ax with an m × n matrix A. Show that df/dx = A.

**Solution.** The component i is f_{i}(x) = Σ_{j} A_{ij} x_{j}. So ∂f_{i}/∂x_{j} = A_{ij}. This is the entry (i, j) of the Jacobian. So **df/dx = A**, an m × n matrix.
:::

:::note Example 7 (Gradient of the least-squares loss)
**Question.** For a linear model y = Φθ with Φ: N × D, the loss is L(e) = |e|² with the error e(θ) = y − Φθ. Find dL/dθ with the chain rule. Calculate it for three points with Φ rows (1, 1), (1, 2), (1, 3), y = (2, 3, 5), θ = (0, 1).

**Solution.** dL/dθ = (dL/de)(de/dθ). L = e^{T}e gives dL/de = 2e^{T} (1 × N). de/dθ = −Φ (N × D). So

**dL/dθ = −2e^{T}Φ = −2(y^{T} − θ^{T}Φ^{T})Φ**, a 1 × D vector

Numbers: Φθ = (1, 2, 3), e = (1, 1, 2), L = 1 + 1 + 4 = 6.

$$ dL/dθ = −2 ⟦1 & 1 & 2⟧ ⟦1 & 1; 1 & 2; 1 & 3⟧ = −2 ⟦4 & 9⟧ = **⟦−8 & −18⟧**
:::

# 1.5 Gradients of Matrices

The derivative of an m × n matrix A with respect to a p × q matrix B has the entries **∂A_{ij}/∂B_{kl}**. There are m n p q of them: it is a **tensor of the size (m × n) × (p × q)**.

Two ways to work with it:

1. Work with the four indices: J_{ijkl} = ∂A_{ij}/∂B_{kl}.
2. **Flatten (reshape) the matrices** into long vectors with mn and pq entries. Then the derivative is an ordinary mn × pq Jacobian matrix.

| Derivative | Size |
|---|---|
| Scalar with respect to a vector x (n) | 1 × n |
| Vector f (m) with respect to a vector x (n) | m × n |
| Scalar with respect to a matrix A (m × n) | m × n (the shape of A) |
| Vector f (m) with respect to a matrix A (m × n) | m × (m × n) |
| Matrix (p × p) with respect to a matrix (m × n) | (p × p) × (m × n) |

:::fig The gradient of a matrix with respect to a vector: a tensor, or a flattened matrix
type: draw
size: 460 137
poly 24 99.6 39 99.6 39 84.6 24 84.6 thin fill=blue
poly 39 99.6 54 99.6 54 84.6 39 84.6 thin fill=blue
poly 24 84.6 39 84.6 39 69.6 24 69.6 thin fill=blue
poly 39 84.6 54 84.6 54 69.6 39 69.6 thin fill=blue
poly 24 69.6 39 69.6 39 54.6 24 54.6 thin fill=blue
poly 39 69.6 54 69.6 54 54.6 39 54.6 thin fill=blue
poly 24 54.6 39 54.6 39 39.6 24 39.6 thin fill=blue
poly 39 54.6 54 54.6 54 39.6 39 39.6 thin fill=blue
text 39 105 "A (4 × 2)" center bold size=7.4
poly 80 91.6 95 91.6 95 76.6 80 76.6 thin fill=cream
poly 80 76.6 95 76.6 95 61.6 80 61.6 thin fill=cream
poly 80 61.6 95 61.6 95 46.6 80 46.6 thin fill=cream
text 87.5 97 "x (3 × 1)" center bold size=7.4
arrow 108 69.6 142 69.6 navy
poly 180 113.6 195 113.6 195 98.6 180 98.6 thin fill=pink
poly 195 113.6 210 113.6 210 98.6 195 98.6 thin fill=pink
poly 180 98.6 195 98.6 195 83.6 180 83.6 thin fill=pink
poly 195 98.6 210 98.6 210 83.6 195 83.6 thin fill=pink
poly 180 83.6 195 83.6 195 68.6 180 68.6 thin fill=pink
poly 195 83.6 210 83.6 210 68.6 195 68.6 thin fill=pink
poly 180 68.6 195 68.6 195 53.6 180 53.6 thin fill=pink
poly 195 68.6 210 68.6 210 53.6 195 53.6 thin fill=pink
poly 167 102.6 182 102.6 182 87.6 167 87.6 thin fill=green
poly 182 102.6 197 102.6 197 87.6 182 87.6 thin fill=green
poly 167 87.6 182 87.6 182 72.6 167 72.6 thin fill=green
poly 182 87.6 197 87.6 197 72.6 182 72.6 thin fill=green
poly 167 72.6 182 72.6 182 57.6 167 57.6 thin fill=green
poly 182 72.6 197 72.6 197 57.6 182 57.6 thin fill=green
poly 167 57.6 182 57.6 182 42.6 167 42.6 thin fill=green
poly 182 57.6 197 57.6 197 42.6 182 42.6 thin fill=green
poly 154 91.6 169 91.6 169 76.6 154 76.6 thin fill=cream
poly 169 91.6 184 91.6 184 76.6 169 76.6 thin fill=cream
poly 154 76.6 169 76.6 169 61.6 154 61.6 thin fill=cream
poly 169 76.6 184 76.6 184 61.6 169 61.6 thin fill=cream
poly 154 61.6 169 61.6 169 46.6 154 46.6 thin fill=cream
poly 169 61.6 184 61.6 184 46.6 169 46.6 thin fill=cream
poly 154 46.6 169 46.6 169 31.6 154 31.6 thin fill=cream
poly 169 46.6 184 46.6 184 31.6 169 31.6 thin fill=cream
text 193 125 "dA/dx: (4 × 2) × 3 tensor" center bold size=7.4
arrow 224 69.6 262 69.6 navy
text 243 77 "flatten" center size=7
poly 286 115.6 298 115.6 298 103.6 286 103.6 thin fill=lav
poly 298 115.6 310 115.6 310 103.6 298 103.6 thin fill=lav
poly 310 115.6 322 115.6 322 103.6 310 103.6 thin fill=lav
poly 286 103.6 298 103.6 298 91.6 286 91.6 thin fill=lav
poly 298 103.6 310 103.6 310 91.6 298 91.6 thin fill=lav
poly 310 103.6 322 103.6 322 91.6 310 91.6 thin fill=lav
poly 286 91.6 298 91.6 298 79.6 286 79.6 thin fill=lav
poly 298 91.6 310 91.6 310 79.6 298 79.6 thin fill=lav
poly 310 91.6 322 91.6 322 79.6 310 79.6 thin fill=lav
poly 286 79.6 298 79.6 298 67.6 286 67.6 thin fill=lav
poly 298 79.6 310 79.6 310 67.6 298 67.6 thin fill=lav
poly 310 79.6 322 79.6 322 67.6 310 67.6 thin fill=lav
poly 286 67.6 298 67.6 298 55.6 286 55.6 thin fill=lav
poly 298 67.6 310 67.6 310 55.6 298 55.6 thin fill=lav
poly 310 67.6 322 67.6 322 55.6 310 55.6 thin fill=lav
poly 286 55.6 298 55.6 298 43.6 286 43.6 thin fill=lav
poly 298 55.6 310 55.6 310 43.6 298 43.6 thin fill=lav
poly 310 55.6 322 55.6 322 43.6 310 43.6 thin fill=lav
poly 286 43.6 298 43.6 298 31.6 286 31.6 thin fill=lav
poly 298 43.6 310 43.6 310 31.6 298 31.6 thin fill=lav
poly 310 43.6 322 43.6 322 31.6 310 31.6 thin fill=lav
poly 286 31.6 298 31.6 298 19.6 286 19.6 thin fill=lav
poly 298 31.6 310 31.6 310 19.6 298 19.6 thin fill=lav
poly 310 31.6 322 31.6 322 19.6 310 19.6 thin fill=lav
text 304 7 "8 × 3 matrix" center bold size=7.4
text 345 81 "1. Write A as a vector" left size=7.2
text 345 67 "  with 4 × 2 = 8 entries." left size=7.2
text 345 49 "2. The derivative is an" left size=7.2
text 345 35 "  ordinary Jacobian." left size=7.2
:::

:::note Example 8 (Derivative of a vector with respect to a matrix)
**Question.** Let f = Ax, f in R^{m}, A an m × n matrix. Find df/dA.

**Solution.** The result has the size m × (m × n). f_{i} = Σ_{j} A_{ij} x_{j} contains only the row i of A. So

∂f_{i}/∂A_{iq} = x_{q}, and ∂f_{i}/∂A_{kq} = 0 for k ≠ i

The derivative of f_{i} with respect to the row i of A is **x^{T}** (1 × n), and with respect to all the other rows it is **0^{T}**.

$$ For m = n = 2: ∂f_{1}/∂A = ⟦x_{1} & x_{2}; 0 & 0⟧, ∂f_{2}/∂A = ⟦0 & 0; x_{1} & x_{2}⟧
:::

:::note Example 9 (Derivative of a matrix with respect to a matrix)
**Question.** Let R be an M × N matrix and K = R^{T}R. Find dK/dR.

**Solution.** K is N × N, so the size is (N × N) × (M × N). With the columns r_{1}, …, r_{N} of R the entry is K_{pq} = r_{p}^{T} r_{q} = Σ_{m} R_{mp} R_{mq}. By the product rule **∂K_{pq}/∂R_{ij}** is

- R_{iq} if j = p and p ≠ q,
- R_{ip} if j = q and p ≠ q,
- 2R_{iq} if j = p and p = q,
- 0 otherwise.
:::

# 1.6 Useful Identities for Computing Gradients

Here x, a, b are column vectors, A, B, X matrices, and the gradient is a row vector.

| Function | Gradient |
|---|---|
| a^{T}x or x^{T}a | a^{T} |
| Ax (with respect to x) | A |
| x^{T}x | 2x^{T} |
| x^{T}Bx | x^{T}(B + B^{T}) |
| x^{T}Bx, B symmetric | 2x^{T}B |
| (x − As)^{T} W (x − As), W symmetric, with respect to s | −2(x − As)^{T} W A |
| a^{T}Xb (with respect to the matrix X) | a b^{T} |
| a^{T}X^{−1}b (with respect to X) | −(X^{−1})^{T} a b^{T} (X^{−1})^{T} |
| det f(X) | det(f(X)) tr(f(X)^{−1} ∂f(X)/∂X) |
| tr f(X) | tr(∂f(X)/∂X) |
| f(X)^{T} | (∂f(X)/∂X)^{T} |
| f(X)^{−1} | −f(X)^{−1} (∂f(X)/∂X) f(X)^{−1} |

:::note Example 10 (Prove an identity)
**Question.** Prove that the gradient of x^{T}Bx is x^{T}(B + B^{T}). Calculate it for the matrix B below and x = (1, 2).

$$ B = ⟦2 & 1; 3 & 4⟧

**Solution.** f = Σ_{i} Σ_{j} x_{i} B_{ij} x_{j}. The variable x_{k} occurs with i = k and with j = k. By the product rule

∂f/∂x_{k} = Σ_{j} B_{kj} x_{j} + Σ_{i} x_{i} B_{ik} = (Bx)_{k} + (x^{T}B)_{k}

As a row vector: x^{T}B^{T} + x^{T}B = **x^{T}(B + B^{T})**.

$$ ⟦1 & 2⟧ ⟦4 & 4; 4 & 8⟧ = **⟦12 & 20⟧**

Check: f = 2x_{1}² + 4x_{1}x_{2} + 4x_{2}². ∂f/∂x_{1} = 4x_{1} + 4x_{2} = 12, ∂f/∂x_{2} = 4x_{1} + 8x_{2} = 20.
:::

# 1.7 Higher-Order Derivatives

- ∂²f/∂x² is the second partial derivative with respect to x.
- ∂²f/∂y∂x = ∂/∂y (∂f/∂x): first with respect to x, then y.

If f is twice continuously differentiable, the order does not matter: **∂²f/∂x∂y = ∂²f/∂y∂x** (Schwarz's theorem).

The **Hessian** of f: R^{n} → R is the n × n matrix of all second-order partial derivatives. For n = 2:

$$ **H = ∇^{2}f = ⟦∂²f/∂x² & ∂²f/∂x∂y; ∂²f/∂y∂x & ∂²f/∂y²⟧**

It is **symmetric**. It measures the **curvature** of f near a point. The Hessian is the Jacobian of the gradient.

:::note Example 11 (Hessian)
**Question.** Find the Hessian of f(x, y) = x³ + 2xy² + e^{xy} at (1, 0).

**Solution.** f_{x} = 3x² + 2y² + y e^{xy}, f_{y} = 4xy + x e^{xy}.

f_{xx} = 6x + y² e^{xy}, f_{xy} = 4y + e^{xy} + xy e^{xy}, f_{yy} = 4x + x² e^{xy}.

$$ H(1, 0) = **⟦6 & 1; 1 & 5⟧**
:::

# 1.8 Linearization and Multivariate Taylor Series

**Linearization.** Near a point x_{0} a differentiable function is almost a plane:

**f(x) ≈ f(x_{0}) + ∇f(x_{0}) (x − x_{0})**

This is the **tangent plane**. It is accurate near x_{0} and becomes worse far away.

**Multivariate Taylor series.** Let δ = x − x_{0}. The Taylor series of a smooth function f: R^{n} → R at x_{0} is

f(x) = Σ_{k} (D^{k} f(x_{0})/k!) δ^{k}, k = 0, 1, 2, …

where D^{k}f(x_{0}) is the k-th derivative of f at x_{0}. The first terms are

$$ **f(x) ≈ f(x_{0}) + ∇f(x_{0}) δ + ⟦frac 1 // 2⟧ δ^{T} H(x_{0}) δ**

| Term | Meaning | Object |
|---|---|---|
| k = 0 | Value f(x_{0}) | Number |
| k = 1 | ∇f(x_{0}) δ | Row vector times column vector |
| k = 2 | (1/2) δ^{T}H δ | Matrix |
| k = 3 | (1/6) Σ D^{3}f [i, j, k] δ_{i} δ_{j} δ_{k} | n × n × n tensor |

For two variables, with δ_{1} = x − a and δ_{2} = y − b:

f(x, y) = f(a, b) + [δ_{1} f_{x} + δ_{2} f_{y}] + (1/2!)[δ_{1}² f_{xx} + 2δ_{1}δ_{2} f_{xy} + δ_{2}² f_{yy}] + (1/3!)[δ_{1}³ f_{xxx} + 3δ_{1}²δ_{2} f_{xxy} + 3δ_{1}δ_{2}² f_{xyy} + δ_{2}³ f_{yyy}] + …

:::fig Linearization and second-order Taylor polynomial of a function at x_{0}
type: draw
size: 460 172.1
arrow 20 64.3 300 64.3 navy
arrow 150 16.3 150 128.3 navy
text 304 60.7 "x" left bold size=7.4
text 150 131.7 "f(x)" center bold size=7.4
pline 27.6 48.9 31.3 44 35.0 39.4 38.7 35.1 42.4 31.1 46.1 27.6 49.7 24.4 53.4 21.7 57.1 19.6 60.8 17.9 64.5 16.8 68.2 16.3 71.9 16.3 75.6 16.9 79.3 18 83.0 19.7 86.7 22 90.4 24.7 94.0 27.9 97.7 31.5 101.4 35.5 105.1 39.8 108.8 44.4 112.5 49.3 116.2 54.3 119.9 59.5 123.6 64.7 127.3 69.9 131.0 75 134.7 80.1 138.3 84.9 142.0 89.5 145.7 93.8 149.4 97.7 153.1 101.3 156.8 104.4 160.5 107 164.2 109.2 167.9 110.8 171.6 111.8 175.3 112.3 178.9 112.3 182.6 111.7 186.3 110.5 190.0 108.7 193.7 106.5 197.4 103.7 201.1 100.5 204.8 96.9 208.5 92.9 212.2 88.5 215.9 83.9 219.6 79 223.2 73.9 226.9 68.8 230.6 63.6 234.3 58.4 238.0 53.2 241.7 48.2 245.4 43.4 249.1 38.8 252.8 34.6 256.5 30.6 260.2 27.1 263.9 24 267.5 21.4 271.2 19.3 274.9 17.7 278.6 16.7 282.3 16.2 286.0 16.3 navy
pline 82.0 7 178.9 141.7 red
pline 87.1 7.2 89.0 10.4 90.8 13.5 92.7 16.7 94.6 19.8 96.4 22.9 98.3 25.9 100.2 29 102.1 32 103.9 35 105.8 37.9 107.7 40.8 109.5 43.7 111.4 46.6 113.3 49.5 115.2 52.3 117.0 55.1 118.9 57.8 120.8 60.6 122.6 63.3 124.5 66 126.4 68.6 128.2 71.3 130.1 73.9 132.0 76.4 133.8 79 135.7 81.5 137.6 84 139.5 86.5 141.3 88.9 143.2 91.4 145.1 93.7 146.9 96.1 148.8 98.5 150.7 100.8 152.6 103 154.4 105.3 156.3 107.5 158.2 109.7 160.0 111.9 161.9 114.1 163.8 116.2 165.6 118.3 167.5 120.3 169.4 122.4 171.2 124.4 173.1 126.4 175.0 128.4 176.9 130.3 178.7 132.2 180.6 134.1 182.5 135.9 184.3 137.8 186.2 139.6 188.1 141.3 189.9 143.1 191.8 144.8 193.7 146.5 195.6 148.2 197.4 149.8 199.3 151.4 201.2 153 203.0 154.6 204.9 156.1 206.8 157.6 208.7 159.1 210.5 160.5 212.4 162 214.3 163.4 216.1 164.7 218.0 166.1 dash
circle 129.6 73.2 2.6 thin fill=navy
text 123.6 77.6 "x_{0}" right bold size=7.4
line 318 104.3 340 104.3 navy
text 346 101.7 "f(x)" left size=7.2
line 318 86.3 340 86.3 red
text 346 83.7 "first order: tangent line" left size=7.2
line 318 68.3 340 68.3 dash
text 346 65.7 "second order: parabola" left size=7.2
text 318 43.7 "Near x_{0} both are good." left size=7.2
text 318 30.7 "The parabola is good" left size=7.2
text 318 17.7 "for a longer distance." left size=7.2
:::

:::note Example 12 (Linearization)
**Question.** Use a linearization to estimate √(3.02² + 3.97²).

**Solution.** f(x, y) = √(x² + y²), x_{0} = (3, 4), f(3, 4) = 5.

f_{x} = x/√(x² + y²) = 3/5, f_{y} = y/√(x² + y²) = 4/5. δ = (0.02, −0.03).

f ≈ 5 + 0.6 × 0.02 + 0.8 × (−0.03) = 5 + 0.012 − 0.024 = **4.988**. (The true value is 4.98812.)
:::

:::note Example 13 (Taylor series of a polynomial)
**Question.** Expand f(x, y) = x²y + 3y − 2 in powers of x − 1 and y + 2.

**Solution.** At (1, −2): f = −2 − 6 − 2 = −10.

f_{x} = 2xy = −4, f_{y} = x² + 3 = 4.

f_{xx} = 2y = −4, f_{xy} = 2x = 2, f_{yy} = 0.

f_{xxx} = 0, f_{xxy} = 2, f_{xyy} = 0, f_{yyy} = 0. All higher derivatives are 0.

f = −10 + [−4(x − 1) + 4(y + 2)] + (1/2)[−4(x − 1)² + 4(x − 1)(y + 2)] + (1/6)[3 × 2(x − 1)²(y + 2)]

**f(x, y) = −10 − 4(x − 1) + 4(y + 2) − 2(x − 1)² + 2(x − 1)(y + 2) + (x − 1)²(y + 2)**

The series is exact, because f is a polynomial.
:::

:::note Example 14 (Maclaurin series in two variables)
**Question.** Expand e^{x} log(1 + y) in powers of x and y up to the terms of the third degree.

**Solution.** The values at (0, 0) are: f = 0, f_{x} = 0, f_{y} = 1; f_{xx} = 0, f_{xy} = 1, f_{yy} = −1; f_{xxx} = 0, f_{xxy} = 1, f_{xyy} = −1, f_{yyy} = 2.

f ≈ y + (1/2)(2xy − y²) + (1/6)(3x²y − 3xy² + 2y³)

**e^{x} log(1 + y) ≈ y + xy − y²/2 + x²y/2 − xy²/2 + y³/3**
:::

:::note Common mistakes in this module
- Differentiating all variables at the same time in a partial derivative. The others are constants.
- Using a vector that is not a unit vector for the directional derivative. Divide by its length first.
- Changing the order of the factors in the chain rule. Matrix products cannot be exchanged.
- Writing the Jacobian with the variables in the rows. The rows are the components, the columns the variables.
- Writing 2x^{T}B for a matrix B that is not symmetric. The general form is x^{T}(B + B^{T}).
- Forgetting the factor 1/2! in the second-order term, or the factor 2 in front of f_{xy}.
- Using a linearization far away from x_{0}.
:::

# 1.9 Practice (with answers)

:::panel
1. Find ∇f for f = x² + 3xy at (1, 2). **Answer:** (8, 3)
2. Find the largest rate of change of f = x² + y² at (3, 4). **Answer:** 10
3. What is the size of the Jacobian of f: R⁴ → R³? **Answer:** 3 × 4
4. Find the gradient of x^{T}x at x = (1, −2, 2). **Answer:** (2, −4, 4)
5. Find the Jacobian determinant of x = r cos θ, y = r sin θ. **Answer:** r
6. What is the size of df/dA for f = Ax with A: 3 × 5? **Answer:** 3 × (3 × 5)
7. Find f_{xy} for f = x²y³. **Answer:** 6xy²
8. Find the linearization of f = xy at (1, 1). **Answer:** x + y − 1
9. How many different second partial derivatives has a smooth function of 3 variables? **Answer:** 6
10. Find the Maclaurin polynomial of degree 2 of cos x cos y. **Answer:** 1 − x²/2 − y²/2
:::

# Quick Revision

:::panel
- Gradient of f: R^{n} → R: the row vector of the partial derivatives; direction of the steepest increase.
- Directional derivative: ∇f · u with a unit vector u.
- Chain rule: dh/dx = (dg/df)(df/dx), a product of Jacobians.
- Jacobian: m × n, entry ∂f_{i}/∂x_{j}. For f = Ax it is A.
- Derivative of a matrix by a matrix: a tensor with the entries ∂A_{ij}/∂B_{kl}; flatten it to a matrix.
- ∂(x^{T}Bx)/∂x = x^{T}(B + B^{T}); ∂(a^{T}x)/∂x = a^{T}; ∂(a^{T}Xb)/∂X = a b^{T}.
- Least squares: dL/dθ = −2(y − Φθ)^{T}Φ.
- Hessian: symmetric matrix of the second partial derivatives.
- Linearization: f(x_{0}) + ∇f(x_{0})(x − x_{0}).
- Taylor: f(x_{0}) + ∇f δ + (1/2)δ^{T}Hδ + …
:::

# 1.10 Important Exam Questions

:::panel
1. Define partial derivative and gradient. Show that the gradient points in the direction of the steepest increase.
2. Find the gradient and the directional derivative of a given function at a given point.
3. State the chain rule for functions of several variables and apply it to a given function.
4. Define the Jacobian matrix. Find the Jacobian of a given vector-valued function.
5. Find the gradient of f(x) = Ax with respect to x and with respect to A.
6. Find the gradient of the least-squares loss of a linear model with the chain rule.
7. Explain the gradient of a matrix with respect to a matrix. Find dK/dR for K = R^{T}R.
8. Write the useful identities for computing gradients. Prove that the gradient of x^{T}Bx is x^{T}(B + B^{T}).
9. Define the Hessian matrix and find it for a given function.
10. Explain linearization and the multivariate Taylor series.
11. Expand a given function of two variables as a Taylor series about a given point.
12. Expand e^{x} log(1 + y) in powers of x and y up to the terms of the third degree.
:::
