---
code: BCS405D
subject: Linear Algebra
scheme: VTU 2022 Scheme
module: 4
title: Inner Product Spaces
syllabus: Inner products, inner product spaces, length and orthogonality, orthogonal sets and bases, projections, Gram-Schmidt process, QR-factorization, least squares problem and least square error. (Texts: Lay, Lay and McDonald, Linear Algebra and its Applications; Strang, Linear Algebra and its Applications) 
---

# 4.1 Inner Products and Inner Product Spaces

In a vector space we can add vectors, but we cannot measure lengths and angles. For this we need an **inner product**.

**Definition.** Let V be a real vector space. An **inner product** gives to each pair u, v in V a real number ⟨u, v⟩, such that for all u, v, w in V and a, b in R

1. **Linear:** ⟨au + bv, w⟩ = a⟨u, w⟩ + b⟨v, w⟩
2. **Symmetric:** ⟨u, v⟩ = ⟨v, u⟩
3. **Positive definite:** ⟨u, u⟩ ≥ 0, and ⟨u, u⟩ = 0 only for u = 0

A vector space with an inner product is an **inner product space**. R^{n} with the dot product is called **Euclidean space**.

| Space | Usual inner product |
|---|---|
| R^{n} | u · v = u_{1}v_{1} + … + u_{n}v_{n} = u^{T}v |
| R^{n} with weights c_{i} > 0 | c_{1}u_{1}v_{1} + … + c_{n}u_{n}v_{n} |
| R^{n} with a positive definite matrix A | u^{T}Av |
| Continuous functions on [a, b] | ∫ f(t)g(t) dt from a to b |
| m × n matrices | tr(B^{T}A) = sum of the products of equal entries |

:::note Example 1 (Show that it is an inner product)
**Question.** Show that ⟨u, v⟩ = x_{1}y_{1} − x_{1}y_{2} − x_{2}y_{1} + 3x_{2}y_{2} is an inner product on R², where u = (x_{1}, x_{2}), v = (y_{1}, y_{2}).

**Solution.** Write it with a matrix:

$$ ⟨u, v⟩ = u^{T}Av, A = ⟦1 & −1; −1 & 3⟧

**Linear:** (au + bv)^{T}Aw = a u^{T}Aw + b v^{T}Aw.

**Symmetric:** A is symmetric, so u^{T}Av = v^{T}Au.

**Positive definite:** ⟨u, u⟩ = x_{1}² − 2x_{1}x_{2} + 3x_{2}² = (x_{1} − x_{2})² + 2x_{2}² ≥ 0. It is 0 only if x_{2} = 0 and x_{1} = x_{2}, so only for u = 0.

All three hold: it is an **inner product**.
:::

:::note Example 2 (Not an inner product)
**Question.** Is ⟨u, v⟩ = x_{1}y_{1} − x_{2}y_{2} an inner product on R²?

**Solution.** ⟨(0, 1), (0, 1)⟩ = −1 < 0. It is not positive definite: **no**.
:::

# 4.2 Length, Distance and Angle

- **Length (norm): ‖u‖ = √⟨u, u⟩**
- **Distance:** d(u, v) = ‖u − v‖
- **Unit vector** in the direction of u: u/‖u‖ (**normalizing**)
- **Angle:** cos θ = ⟨u, v⟩/(‖u‖ ‖v‖)
- **Orthogonal:** u ⟂ v ⇔ ⟨u, v⟩ = 0

**Cauchy–Schwarz inequality: |⟨u, v⟩| ≤ ‖u‖ ‖v‖**

**Proof.** For v = 0 both sides are 0. Let v ≠ 0. For every real t

0 ≤ ‖u − tv‖² = ‖u‖² − 2t⟨u, v⟩ + t²‖v‖²

Put t = ⟨u, v⟩/‖v‖²: 0 ≤ ‖u‖² − ⟨u, v⟩²/‖v‖². Multiply by ‖v‖² and take the root.

**Triangle inequality: ‖u + v‖ ≤ ‖u‖ + ‖v‖**

**Proof.** ‖u + v‖² = ‖u‖² + 2⟨u, v⟩ + ‖v‖² ≤ ‖u‖² + 2‖u‖ ‖v‖ + ‖v‖² = (‖u‖ + ‖v‖)².

**Pythagoras:** if u ⟂ v, then ‖u + v‖² = ‖u‖² + ‖v‖².

:::note Example 3 (Length and angle in R⁴)
**Question.** For u = (1, 2, 2, 4) and v = (2, −1, 2, 0) find ‖u‖, ‖v‖, the distance and the angle.

**Solution.** ‖u‖ = √(1 + 4 + 4 + 16) = **5**. ‖v‖ = √(4 + 1 + 4) = **3**.

u − v = (−1, 3, 0, 4): d = √26 = **5.099**.

u · v = 2 − 2 + 4 + 0 = 4. cos θ = 4/15, **θ = 74.5°**.
:::

:::note Example 4 (Functions)
**Question.** In the space of continuous functions on [0, 1] with ⟨f, g⟩ = ∫ f g dt from 0 to 1, let f = 3t − 1 and g = t. Find ⟨f, g⟩, ‖g‖ and a number k for which t and 3t − k are orthogonal.

**Solution.** ⟨f, g⟩ = ∫(3t² − t) dt = 1 − 1/2 = **1/2**. ‖g‖² = ∫t² dt = 1/3, **‖g‖ = 1/√3 = 0.577**.

⟨t, 3t − k⟩ = 1 − k/2 = 0, so **k = 2**.
:::

:::note Example 5 (Matrices)
**Question.** For ⟨A, B⟩ = tr(B^{T}A) find ⟨A, B⟩, ‖A‖, ‖B‖ and the angle between A and B.

$$ A = ⟦1 & 2; 3 & 4⟧, B = ⟦2 & 0; −1 & 1⟧

**Solution.** The sum of the products of equal entries: 2 + 0 − 3 + 4 = **3**.

‖A‖ = √(1 + 4 + 9 + 16) = **√30**, ‖B‖ = √(4 + 0 + 1 + 1) = **√6**.

cos θ = 3/√180 = 0.2236, **θ = 77.1°**.
:::

**Parallelogram law: ‖u + v‖² + ‖u − v‖² = 2‖u‖² + 2‖v‖²**

**Proof.** ‖u + v‖² = ‖u‖² + 2⟨u, v⟩ + ‖v‖² and ‖u − v‖² = ‖u‖² − 2⟨u, v⟩ + ‖v‖². Add the two lines. (Subtract them, and you get ⟨u, v⟩ = (‖u + v‖² − ‖u − v‖²)/4. So the lengths determine the inner product.)

# 4.3 Orthogonal Complement

Let W be a subspace of V. The **orthogonal complement** of W is

**W^{⟂} = {v in V : ⟨v, w⟩ = 0 for all w in W}**

- W^{⟂} is a subspace.
- dim W + dim W^{⟂} = dim V, and V = W ⊕ W^{⟂}.
- v is in W^{⟂} if it is orthogonal to the vectors of a **basis** of W.
- For a matrix A: **(rowsp A)^{⟂} = null(A)** and (colsp A)^{⟂} = null(A^{T}).

:::note Example 6 (Basis of the orthogonal complement)
**Question.** Let W be the subspace of R⁴ spanned by (1, 0, 1, 1) and (1, 2, 0, 1). Find a basis of W^{⟂}.

**Solution.** v = (x, y, z, w) must satisfy x + z + w = 0 and x + 2y + w = 0. Subtract: 2y − z = 0, so z = 2y and x = −2y − w.

y = 1, w = 0: **(−2, 1, 2, 0)**. y = 0, w = 1: **(−1, 0, 0, 1)**. dim W^{⟂} = 2.
:::

# 4.4 Orthogonal Sets and Bases

A set of non-zero vectors is **orthogonal** if each two of them are orthogonal. It is **orthonormal** if also each vector has the length 1:

**⟨u_{i}, u_{j}⟩ = 0 for i ≠ j, and = 1 for i = j**

**Theorem.** An orthogonal set of non-zero vectors is linearly independent.

**Proof.** Let c_{1}u_{1} + … + c_{m}u_{m} = 0. Take the inner product with u_{1}: c_{1}⟨u_{1}, u_{1}⟩ = 0, because all other products are 0. ⟨u_{1}, u_{1}⟩ ≠ 0, so c_{1} = 0. In the same way all other c_{i} = 0.

**Coordinates without a linear system.** If u_{1}, …, u_{n} is an orthogonal basis, then

$$ **v = c_{1}u_{1} + … + c_{n}u_{n} with c_{i} = ⟦frac ⟨v, u_{i}⟩ // ⟨u_{i}, u_{i}⟩⟧**

The c_{i} are called **Fourier coefficients**.

**Orthogonal matrix.** A square matrix Q with orthonormal columns: **Q^{T}Q = I, so Q^{−1} = Q^{T}**. It keeps lengths and angles: ‖Qx‖ = ‖x‖, because (Qx)^{T}(Qx) = x^{T}Q^{T}Qx = x^{T}x. Its determinant is 1 or −1.

:::note Example 7 (Orthogonal basis)
**Question.** Show that u_{1} = (1, 1, 1), u_{2} = (1, −2, 1), u_{3} = (1, 0, −1) form an orthogonal basis of R³. Write v = (4, 1, 2) in this basis.

**Solution.** u_{1} · u_{2} = 1 − 2 + 1 = 0, u_{1} · u_{3} = 1 − 1 = 0, u_{2} · u_{3} = 1 − 1 = 0. Three orthogonal vectors are independent, so they are a basis.

c_{1} = 7/3, c_{2} = (4 − 2 + 2)/6 = 2/3, c_{3} = (4 − 2)/2 = 1.

**v = (7/3)u_{1} + (2/3)u_{2} + u_{3}**. Check of the first component: 7/3 + 2/3 + 1 = 4.
:::

# 4.5 Projections

The **orthogonal projection** of v on the line of u (u ≠ 0) is the multiple cu for which v − cu is orthogonal to u:

$$ **proj(v, u) = ⟦frac ⟨v, u⟩ // ⟨u, u⟩⟧ u**

**Proof.** ⟨v − cu, u⟩ = 0 gives ⟨v, u⟩ = c⟨u, u⟩.

**Projection on a subspace W** with the **orthogonal** basis u_{1}, …, u_{m}:

$$ **proj(v, W) = ⟦frac ⟨v, u_{1}⟩ // ⟨u_{1}, u_{1}⟩⟧ u_{1} + … + ⟦frac ⟨v, u_{m}⟩ // ⟨u_{m}, u_{m}⟩⟧ u_{m}**

Then v = v′ + z, where v′ = proj(v, W) is in W and z = v − v′ is in W^{⟂}.

**Best approximation theorem.** v′ = proj(v, W) is the point of W that is **closest** to v.

**Proof.** Let w be any vector in W. v − w = (v − v′) + (v′ − w). The first part is orthogonal to W, the second is in W. By Pythagoras ‖v − w‖² = ‖v − v′‖² + ‖v′ − w‖² ≥ ‖v − v′‖².

:::fig Orthogonal projections
type: draw
size: 460 134
arrow 40 41.6 190 74.6 thin
text 193 71 "u" left bold size=7.8
arrow 40 41.6 136 119.6 navy
text 139 122 "v" left bold size=7.6
arrow 40 41.6 147.9 65.3 red
text 113.9 44.7 "proj(v, u)" center bold size=7.4
line 147.9 65.3 136 119.6 dash
text 151.9 94.7 "v − proj" left size=7.4
pline 140.1 63.6 138.4 71.4 146.2 73.2 thin
text 118 7 "(a) projection on a line" center bold size=7.2
poly 246 31.6 392 31.6 438 81.6 292 81.6 thin fill=blue
text 418 67 "W" center bold size=8
arrow 300 47.6 370 117.6 navy
text 374 120 "v" left bold size=7.6
arrow 300 47.6 370 57.6 red
text 338 41 "v′" center bold size=7.8
line 370 57.6 370 117.6 dash
text 375 107 "z = v − v′" left size=7.4
text 375 95 "(shortest distance)" left size=7.4
pline 362.0 56.6 362.0 64.6 370.0 65.6 thin
circle 300 47.6 2 thin fill=navy
text 340 7 "(b) projection on a subspace W" center bold size=7.2
:::

:::note Example 8 (Projection on a plane)
**Question.** Find the projection of v = (1, 2, 3) on the subspace W spanned by u_{1} = (2, 5, −1) and u_{2} = (−2, 1, 1), and the distance of v from W.

**Solution.** u_{1} · u_{2} = −4 + 5 − 1 = 0: an orthogonal basis.

v · u_{1} = 2 + 10 − 3 = 9, u_{1} · u_{1} = 30: c_{1} = 3/10. v · u_{2} = −2 + 2 + 3 = 3, u_{2} · u_{2} = 6: c_{2} = 1/2.

proj = (3/10)(2, 5, −1) + (1/2)(−2, 1, 1) = **(−2/5, 2, 1/5)**.

z = v − proj = (7/5, 0, 14/5). Distance = √(49 + 196)/5 = 7√5/5 = **3.13**.
:::

## 4.5.1 Projection matrix

Let the columns of A be a basis of W (independent, not necessarily orthogonal). The projection of b on W is **Sb** with the **projection matrix**

**S = A(A^{T}A)^{−1}A^{T}**

If the columns are orthonormal (A = Q), this is simply **S = QQ^{T}**.

**Properties:** S^{T} = S and **S² = S** (a second projection changes nothing). I − S is the projection on W^{⟂}.

**Proof of S² = S.** A(A^{T}A)^{−1}(A^{T}A)(A^{T}A)^{−1}A^{T} = A(A^{T}A)^{−1}A^{T}.

:::note Example 9 (Projection matrix)
**Question.** Find the matrix of the projection of R³ on the plane spanned by the orthonormal vectors u_{1} = (1, 2, 2)/3 and u_{2} = (2, 1, −2)/3. Project b = (1, 5, −1).

**Solution.** S = u_{1}u_{1}^{T} + u_{2}u_{2}^{T}:

$$ S = ⟦frac 1 // 9⟧ ⟦1 & 2 & 2; 2 & 4 & 4; 2 & 4 & 4⟧ + ⟦frac 1 // 9⟧ ⟦4 & 2 & −4; 2 & 1 & −2; −4 & −2 & 4⟧ = **⟦frac 1 // 9⟧ ⟦5 & 4 & −2; 4 & 5 & 2; −2 & 2 & 8⟧**

Sb = (5 + 20 + 2, 4 + 25 − 2, −2 + 10 − 8)/9 = **(3, 3, 0)**.
:::

# 4.6 Gram–Schmidt Process

It makes an **orthogonal basis** from any basis v_{1}, …, v_{n} of an inner product space.

**Algorithm.**

$$ w_{1} = v_{1}

$$ w_{2} = v_{2} − ⟦frac ⟨v_{2}, w_{1}⟩ // ⟨w_{1}, w_{1}⟩⟧ w_{1}

$$ w_{3} = v_{3} − ⟦frac ⟨v_{3}, w_{1}⟩ // ⟨w_{1}, w_{1}⟩⟧ w_{1} − ⟦frac ⟨v_{3}, w_{2}⟩ // ⟨w_{2}, w_{2}⟩⟧ w_{2}

and so on. At the end divide each w_{i} by its length: u_{i} = w_{i}/‖w_{i}‖ is an **orthonormal basis**.

**Idea:** from each new vector we take away its projection on the vectors already found. The rest is orthogonal to them. After each step span(w_{1}, …, w_{k}) = span(v_{1}, …, v_{k}).

**Practical tip:** multiply w_{k} by a number to remove fractions. The orthogonality does not change.

:::fig The idea of the Gram–Schmidt process
type: draw
size: 460 132
arrow 46 43.6 150 61.6 navy
text 152 51 "v_{1} = w_{1}" center bold size=7.6
arrow 46 43.6 108 117.6 navy
text 111 120 "v_{2}" left bold size=7.6
arrow 46 43.6 118.6 56.2 red
text 102.6 40.6 "projection" center size=7
line 118.6 56.2 108 117.6 dash
arrow 46 43.6 35.4 105 green
text 31.4 107.4 "w_{2}" right bold size=7.6
text 100 7 "step 1: w_{2} = v_{2} − projection on w_{1}" center bold size=7.2
poly 222 37.6 320 37.6 360 81.6 262 81.6 thin fill=blue
arrow 284 55.6 328 47.6 navy
text 331 40 "w_{1}" left bold size=7.6
arrow 284 55.6 304 75.6 navy
text 307 71 "w_{2}" left bold size=7.6
arrow 284 55.6 322 117.6 navy
text 326 119 "v_{3}" left bold size=7.6
arrow 284 55.6 322 63.6 red
line 322 63.6 322 117.6 dash
arrow 284 55.6 284 109.6 green
text 280 111 "w_{3}" right bold size=7.6
text 292 7 "step 2: take away both projections" center bold size=7.2
text 420 87 "divide by the" center size=7.4
text 420 74 "lengths: ortho-" center size=7.4
text 420 61 "normal basis" center size=7.4
text 420 48 "u_{1}, u_{2}, u_{3}" center size=7.4
arrow 372 69.6 386 69.6 navy
:::

:::note Example 10 (Gram–Schmidt in R³)
**Question.** Find an orthonormal basis of R³ from v_{1} = (1, 1, 0), v_{2} = (1, 0, 1), v_{3} = (0, 1, 1).

**Solution.** **w_{1}** = (1, 1, 0), w_{1} · w_{1} = 2.

v_{2} · w_{1} = 1: w_{2} = (1, 0, 1) − (1/2)(1, 1, 0) = (1/2, −1/2, 1). Multiply by 2: **w_{2} = (1, −1, 2)**, w_{2} · w_{2} = 6.

v_{3} · w_{1} = 1, v_{3} · w_{2} = −1 + 2 = 1:

w_{3} = (0, 1, 1) − (1/2)(1, 1, 0) − (1/6)(1, −1, 2) = (−2/3, 2/3, 2/3). Multiply by 3/2: **w_{3} = (−1, 1, 1)**.

Normalize: **u_{1} = (1, 1, 0)/√2, u_{2} = (1, −1, 2)/√6, u_{3} = (−1, 1, 1)/√3**

Check: w_{2} · w_{3} = −1 − 1 + 2 = 0.
:::

:::note Example 11 (Gram–Schmidt for polynomials)
**Question.** Apply the process to 1, t, t² with ⟨f, g⟩ = ∫ f g dt from 0 to 1.

**Solution.** **w_{1} = 1**, ⟨1, 1⟩ = 1.

⟨t, 1⟩ = 1/2: **w_{2} = t − 1/2**, ⟨w_{2}, w_{2}⟩ = ∫(t² − t + 1/4) dt = 1/3 − 1/2 + 1/4 = 1/12.

⟨t², 1⟩ = 1/3, ⟨t², w_{2}⟩ = 1/4 − 1/6 = 1/12:

w_{3} = t² − 1/3 − (t − 1/2) = **t² − t + 1/6**
:::

# 4.7 QR Factorization

**Theorem.** Each m × n matrix A with **independent columns** can be written as

**A = QR**

- **Q** (m × n) has orthonormal columns: the vectors from the Gram–Schmidt process.
- **R** (n × n) is upper triangular with positive diagonal entries: **R = Q^{T}A**.

**Proof.** Column k of A is in span(u_{1}, …, u_{k}), so a_{k} = r_{1k}u_{1} + … + r_{kk}u_{k} with r_{ik} = ⟨a_{k}, u_{i}⟩. This is A = QR, and R has zeros below the diagonal. Since Q^{T}Q = I, Q^{T}A = R.

**Uses:** least squares, linear systems (QRx = b gives Rx = Q^{T}b), numerical calculation of eigenvalues (QR algorithm).

:::note Example 12 (QR factorization)
**Question.** Find a QR factorization of A.

$$ A = ⟦1 & 4; 2 & 5; 2 & 2⟧

**Solution.** a_{1} = (1, 2, 2), ‖a_{1}‖ = 3: u_{1} = (1, 2, 2)/3.

a_{2} · u_{1} = (4 + 10 + 4)/3 = 6. w_{2} = (4, 5, 2) − 6 · (1, 2, 2)/3 = (4, 5, 2) − (2, 4, 4) = (2, 1, −2), ‖w_{2}‖ = 3: u_{2} = (2, 1, −2)/3.

$$ Q = ⟦frac 1 // 3⟧ ⟦1 & 2; 2 & 1; 2 & −2⟧, R = Q^{T}A = **⟦3 & 6; 0 & 3⟧**

Check of the entry (1, 2) of QR: (1/3)(1 × 6 + 2 × 3) = 4.
:::

:::note Example 13 (QR factorization of a square matrix)
**Question.** Find A = QR for the matrix A with the columns (1, 1, 0), (1, 0, 1), (0, 1, 1).

**Solution.** The Gram–Schmidt process for these vectors was done above: u_{1} = (1, 1, 0)/√2, u_{2} = (1, −1, 2)/√6, u_{3} = (−1, 1, 1)/√3.

r_{ik} = a_{k} · u_{i}: r_{11} = 2/√2 = √2, r_{12} = 1/√2, r_{13} = 1/√2, r_{22} = 3/√6, r_{23} = 1/√6, r_{33} = 2/√3.

$$ ⟦1 & 1 & 0; 1 & 0 & 1; 0 & 1 & 1⟧ = **⟦1/√2 & 1/√6 & −1/√3; 1/√2 & −1/√6 & 1/√3; 0 & 2/√6 & 1/√3⟧ ⟦√2 & 1/√2 & 1/√2; 0 & 3/√6 & 1/√6; 0 & 0 & 2/√3⟧**
:::

# 4.8 Least Squares Problem and Least Square Error

A system Ax = b with more equations than unknowns has mostly **no solution**. Then we look for the vector x_{0} for which Ax_{0} is as near as possible to b:

**‖b − Ax_{0}‖ ≤ ‖b − Ax‖ for all x**

x_{0} is a **least squares solution**. Ax_{0} is the projection of b on the column space of A. So b − Ax_{0} is orthogonal to all columns of A: A^{T}(b − Ax_{0}) = 0.

**Normal equations: A^{T}A x_{0} = A^{T}b**

- If the columns of A are independent, A^{T}A is invertible and **x_{0} = (A^{T}A)^{−1}A^{T}b** is the only solution.
- With A = QR: **Rx_{0} = Q^{T}b** (solve from below).
- **Least square error = ‖b − Ax_{0}‖.**

:::fig Least squares: the error vector is orthogonal to the column space
type: draw
size: 460 153.1
poly 20 33.6 150 33.6 196 79.6 66 79.6 thin fill=blue
text 174 67 "col A" center bold size=7.6
arrow 72 47.6 138 121.6 navy
text 142 124 "b" left bold size=7.6
arrow 72 47.6 138 59.6 red
line 138 59.6 138 121.6 dash
text 104 41 "Ax_{0}" center bold size=7.6
text 143 97 "b − Ax_{0}" left size=7.4
text 143 87 "(error)" left size=7.4
pline 130.0 58.2 130.0 66.6 138.0 67.6 thin
circle 72 47.6 2 thin fill=navy
text 108 9 "(a) Ax_{0} is the nearest point to b" center bold size=7.2
arrow 262 29.6 411 29.6 navy
arrow 262 29.6 262 137.7 navy
text 415 26 "x" left bold size=7.4
text 262 141.1 "y" center bold size=7.4
line 262 40.4 377.9 131.2 navy
circle 289.6 51.2 2.6 thin fill=red
line 289.6 51.2 289.6 62 red
circle 317.2 94.5 2.6 thin fill=red
line 317.2 94.5 317.2 83.6 red
circle 344.8 116.1 2.6 thin fill=red
line 344.8 116.1 344.8 105.3 red
circle 372.4 116.1 2.6 thin fill=red
line 372.4 116.1 372.4 126.9 red
text 289.6 20 "1" center size=6.6
text 317.2 20 "2" center size=6.6
text 344.8 20 "3" center size=6.6
text 372.4 20 "4" center size=6.6
text 381.9 131.6 "y = 0.5 + x" left bold size=7.4
text 340 7 "(b) least squares line of the example" center bold size=7.2
:::

:::note Example 14 (Least squares solution and error)
**Question.** Find the least squares solution of Ax = b and the least square error for the matrix A with the columns (1, 2, 2), (4, 5, 2) and b = (1, 5, −1). Solve it with the normal equations and with A = QR.

**Solution.** **Normal equations:**

$$ A^{T}A = ⟦9 & 18; 18 & 45⟧, A^{T}b = ⟦1 + 10 − 2; 4 + 25 − 2⟧ = ⟦9; 27⟧

x_{1} + 2x_{2} = 1 and 2x_{1} + 5x_{2} = 3. So x_{2} = 1, x_{1} = −1. **x_{0} = (−1, 1)**.

**With QR** (Q and R were found above): Q^{T}b = ((1 + 10 − 2)/3, (2 + 5 + 2)/3) = (3, 3).

3x_{2} = 3, x_{2} = 1. 3x_{1} + 6x_{2} = 3, x_{1} = −1. The same.

**Error:** Ax_{0} = (3, 3, 0). b − Ax_{0} = (−2, 2, −1). ‖b − Ax_{0}‖ = √9 = **3**.

Check: (−2, 2, −1) · (1, 2, 2) = 0 and (−2, 2, −1) · (4, 5, 2) = 0.
:::

:::note Example 15 (Least squares line)
**Question.** Fit the line y = a + bx to the points (1, 1), (2, 3), (3, 4), (4, 4). Find the least square error.

**Solution.**

$$ A = ⟦1 & 1; 1 & 2; 1 & 3; 1 & 4⟧, y = ⟦1; 3; 4; 4⟧, A^{T}A = ⟦4 & 10; 10 & 30⟧, A^{T}y = ⟦12; 35⟧

4a + 10b = 12, 10a + 30b = 35. Multiply the first by 3 and subtract the second: 2a = 1, a = 1/2. Then b = 1.

**y = 0.5 + x**. Values: 1.5, 2.5, 3.5, 4.5. Errors: −0.5, 0.5, 0.5, −0.5. ‖error‖ = √(4 × 0.25) = **1**.
:::

:::note Example 16 (Least squares parabola)
**Question.** Fit y = a + bx + cx² to the points (−2, 5), (−1, 1), (0, 0), (1, 1), (2, 3). Find the least square error.

**Solution.** The rows of A are (1, x, x²):

$$ A^{T}A = ⟦5 & 0 & 10; 0 & 10 & 0; 10 & 0 & 34⟧, A^{T}y = ⟦5 + 1 + 0 + 1 + 3; −10 − 1 + 0 + 1 + 6; 20 + 1 + 0 + 1 + 12⟧ = ⟦10; −4; 34⟧

10b = −4, **b = −0.4**. 5a + 10c = 10 and 10a + 34c = 34: subtract twice the first from the second: 14c = 14, **c = 1, a = 0**.

**y = x² − 0.4x**. Values: 4.8, 1.4, 0, 0.6, 3.2. Errors: 0.2, −0.4, 0, 0.4, −0.2. ‖error‖ = √0.4 = **0.632**.
:::

**Uses of least squares:** regression and curve fitting, machine learning (linear models), GPS positions from many satellites, signal and image processing.

:::note Common mistakes in this module
- Testing only linearity and symmetry for an inner product. Positive definite is needed too.
- Using the projection formula on W with a basis that is not orthogonal. First use Gram–Schmidt.
- Dividing by ‖u‖ instead of ‖u‖² in the projection formula.
- Subtracting the projections on v_{1}, v_{2} instead of on w_{1}, w_{2} in the Gram–Schmidt process.
- Calling a matrix orthogonal when its columns are orthogonal but do not have the length 1.
- Solving A^{T}Ax = b instead of A^{T}Ax = A^{T}b.
- Giving ‖b − Ax_{0}‖² as the least square error. Say clearly which one you give; the error is the length.
:::

# 4.9 Practice (with answers)

:::panel
1. Find ‖(2, 3, 6)‖. **Answer:** 7
2. For which k are (1, k, 2) and (3, 1, −4) orthogonal? **Answer:** k = 5
3. Find the angle between (1, 0) and (1, 1). **Answer:** 45°
4. Find the projection of (3, 4) on (1, 0). **Answer:** (3, 0)
5. Find the projection of (2, 2, 1) on (1, 1, 1). **Answer:** (5/3, 5/3, 5/3)
6. dim V = 7, dim W = 3. Find dim W^{⟂}. **Answer:** 4
7. Q is orthogonal and ‖x‖ = 5. Find ‖Qx‖. **Answer:** 5
8. Apply Gram–Schmidt to (1, 1), (1, 0). **Answer:** (1, 1), (1/2, −1/2)
9. Write the normal equations of Ax = b. **Answer:** A^{T}Ax = A^{T}b
10. Find the least squares solution of x = 1, x = 2, x = 6. **Answer:** x = 3 (the mean)
:::

# Quick Revision

:::panel
- Inner product: linear, symmetric, positive definite.
- ‖u‖ = √⟨u, u⟩; cos θ = ⟨u, v⟩/(‖u‖ ‖v‖).
- Cauchy–Schwarz: |⟨u, v⟩| ≤ ‖u‖ ‖v‖.
- (rowsp A)^{⟂} = null(A); dim W + dim W^{⟂} = dim V.
- Orthogonal vectors (not 0) are independent; c_{i} = ⟨v, u_{i}⟩/⟨u_{i}, u_{i}⟩.
- Orthogonal matrix: Q^{T}Q = I.
- Projection: (⟨v, u⟩/⟨u, u⟩)u; it is the nearest point of W.
- Gram–Schmidt: take away the projections on the vectors already found.
- A = QR, R = Q^{T}A upper triangular.
- Least squares: A^{T}Ax_{0} = A^{T}b or Rx_{0} = Q^{T}b; error ‖b − Ax_{0}‖.
:::

# 4.10 Important Exam Questions

:::panel
1. Define an inner product space. Show that a given expression is an inner product on R².
2. Find lengths, distance and angle for given vectors or functions.
3. State and prove the Cauchy–Schwarz inequality and the triangle inequality.
4. Define the orthogonal complement and find a basis of it for a given subspace.
5. Show that an orthogonal set of non-zero vectors is linearly independent. Write a vector in an orthogonal basis.
6. Find the orthogonal projection of a vector on a subspace and its distance from the subspace.
7. State and prove the best approximation theorem.
8. Explain the Gram–Schmidt process. Find an orthonormal basis from given vectors.
9. Apply the Gram–Schmidt process to the polynomials 1, t, t².
10. Explain the QR factorization and find it for a given matrix.
11. Derive the normal equations. Find the least squares solution and the least square error.
12. Fit a least squares line to given points.
:::
