---
code: BCS405D
subject: Linear Algebra
scheme: VTU 2022 Scheme
module: 2
title: Linear Transformations
syllabus: Introduction, linear mappings, geometric linear transformation of R², kernel and image of a linear transformation, rank-nullity theorem, matrix representation of linear transformations, singular and non-singular linear transformations, invertible linear transformations. (Texts: Lay, Lay and McDonald, Linear Algebra and its Applications; Strang, Linear Algebra and its Applications) 
---

# 2.1 Linear Mappings

A **mapping** T: V → U gives to each vector v of V one vector T(v) of U. The mapping is **linear** (a **linear transformation**) if for all u, v in V and all scalars k

1. **T(u + v) = T(u) + T(v)**
2. **T(ku) = kT(u)**

Both together: **T(au + bv) = aT(u) + bT(v)**.

**Results:**

- **T(0) = 0.** (Put k = 0.) If T(0) ≠ 0, T is not linear.
- T(a_{1}v_{1} + … + a_{n}v_{n}) = a_{1}T(v_{1}) + … + a_{n}T(v_{n}).
- A linear mapping is fixed by the images of a **basis**.
- A mapping T: V → V is called a **linear operator** on V.

**Examples:**

| Mapping | Formula | Linear? |
|---|---|---|
| Matrix mapping R^{n} → R^{m} | T(x) = Ax | Yes |
| Zero mapping, identity | T(v) = 0, I(v) = v | Yes |
| Derivative on polynomials | D(f) = f′ | Yes |
| Integral | J(f) = ∫f dt from 0 to 1 | Yes |
| Translation | T(x, y) = (x + 1, y + 2) | No |
| Square | T(x) = x² | No |

:::note Example 1 (Test for linearity)
**Question.** Are these mappings linear? (a) T(x, y) = (x + y, x − 2y, 3x), (b) T(x, y) = (x + 1, y), (c) T(x, y) = xy.

**Solution.**

(a) Let u = (x_{1}, y_{1}), v = (x_{2}, y_{2}). T(au + bv) has the first component (ax_{1} + bx_{2}) + (ay_{1} + by_{2}) = a(x_{1} + y_{1}) + b(x_{2} + y_{2}). In the same way for the other two. So T(au + bv) = aT(u) + bT(v): **linear**.

(b) T(0, 0) = (1, 0) ≠ (0, 0): **not linear**.

(c) T(2(1, 1)) = T(2, 2) = 4, but 2T(1, 1) = 2: **not linear**.
:::

:::note Example 2 (Find T from the images of a basis)
**Question.** T: R² → R² is linear with T(1, 1) = (3, 1) and T(1, 2) = (5, 1). Find T(x, y).

**Solution.** (x, y) = a(1, 1) + b(1, 2): a + b = x, a + 2b = y. So b = y − x, a = 2x − y.

T(x, y) = (2x − y)(3, 1) + (y − x)(5, 1) = (6x − 3y + 5y − 5x, 2x − y + y − x)

**T(x, y) = (x + 2y, x)**. Check: T(1, 2) = (5, 1).
:::

# 2.2 Geometric Linear Transformations of R²

Each linear transformation of the plane is T(x) = Ax with a 2 × 2 matrix. **The columns of A are the images of e_{1} = (1, 0) and e_{2} = (0, 1).** So look where these two vectors go and write them as columns.

| Transformation | T(x, y) | Matrix (rows) |
|---|---|---|
| Reflection in the x-axis | (x, −y) | (1, 0), (0, −1) |
| Reflection in the y-axis | (−x, y) | (−1, 0), (0, 1) |
| Reflection in the line y = x | (y, x) | (0, 1), (1, 0) |
| Reflection in the origin | (−x, −y) | (−1, 0), (0, −1) |
| Scaling in x by k | (kx, y) | (k, 0), (0, 1) |
| Scaling in y by k | (x, ky) | (1, 0), (0, k) |
| Horizontal shear | (x + ky, y) | (1, k), (0, 1) |
| Vertical shear | (x, kx + y) | (1, 0), (k, 1) |
| Projection on the x-axis | (x, 0) | (1, 0), (0, 0) |
| Projection on the y-axis | (0, y) | (0, 0), (0, 1) |

**Rotation about the origin by the angle θ (anticlockwise):**

$$ **A = ⟦cos θ & −sin θ; sin θ & cos θ⟧**

**Proof.** e_{1} = (1, 0) goes to (cos θ, sin θ), and e_{2} = (0, 1) goes to (−sin θ, cos θ). These are the columns.

**Composition.** First T_{1} with the matrix A, then T_{2} with the matrix B: the result has the matrix **BA** (the first one stands on the right). The order matters.

**|det A|** is the factor by which areas are changed. Reflection: det = −1, rotation and shear: det = 1, projection: det = 0.

:::fig Geometric transformations of the plane (grey: before, yellow: after, red: projection)
type: draw
size: 460 246
arrow 44 172.6 110 172.6 navy
arrow 64 158.6 64 218.6 navy
text 113 169 "x" left bold size=7.2
text 64 222 "y" center bold size=7.2
poly 64 172.6 72.4 172.6 72.4 187 83.2 187 83.2 194.2 72.4 194.2 72.4 202.6 88 202.6 88 211 64 211 thin fill=grey
poly 64 172.6 72.4 172.6 72.4 187 83.2 187 83.2 194.2 72.4 194.2 72.4 202.6 88 202.6 88 211 64 211 thin fill=cream
text 64 147 "start" center bold size=7.2
arrow 138 172.6 224 172.6 navy
arrow 178 158.6 178 218.6 navy
text 227 169 "x" left bold size=7.2
text 178 222 "y" center bold size=7.2
poly 178 172.6 186.4 172.6 186.4 187 197.2 187 197.2 194.2 186.4 194.2 186.4 202.6 202 202.6 202 211 178 211 thin fill=grey
poly 178 172.6 169.6 172.6 169.6 187 158.8 187 158.8 194.2 169.6 194.2 169.6 202.6 154 202.6 154 211 178 211 thin fill=cream
text 178 147 "reflection in the y-axis" center bold size=7.2
arrow 276 172.6 360 172.6 navy
arrow 294 158.6 294 218.6 navy
text 363 169 "x" left bold size=7.2
text 294 222 "y" center bold size=7.2
poly 294 172.6 302.4 172.6 302.4 187 313.2 187 313.2 194.2 302.4 194.2 302.4 202.6 318 202.6 318 211 294 211 thin fill=grey
poly 294 172.6 302.4 172.6 316.8 187 327.6 187 334.8 194.2 324 194.2 332.4 202.6 348 202.6 356.4 211 332.4 211 thin fill=cream
text 294 147 "horizontal shear, k = 1" center bold size=7.2
arrow 374 172.6 448 172.6 navy
arrow 408 158.6 408 230.6 navy
text 451 169 "x" left bold size=7.2
text 408 234 "y" center bold size=7.2
poly 408 172.6 416.4 172.6 416.4 187 427.2 187 427.2 194.2 416.4 194.2 416.4 202.6 432 202.6 432 211 408 211 thin fill=grey
poly 408 172.6 415.3 176.8 408.1 189.3 417.4 194.7 413.8 200.9 404.5 195.5 400.3 202.8 413.8 210.6 409.6 217.9 388.8 205.9 thin fill=cream
text 408 147 "rotation by 30°" center bold size=7.2
arrow 44 36.6 120 36.6 navy
arrow 64 22.6 64 82.6 navy
text 123 33 "x" left bold size=7.2
text 64 86 "y" center bold size=7.2
poly 64 36.6 72.4 36.6 72.4 51 83.2 51 83.2 58.2 72.4 58.2 72.4 66.6 88 66.6 88 75 64 75 thin fill=grey
poly 64 36.6 79.1 36.6 79.1 51 98.6 51 98.6 58.2 79.1 58.2 79.1 66.6 107.2 66.6 107.2 75 64 75 thin fill=cream
text 64 11 "scaling in x by 1.8" center bold size=7.2
arrow 158 36.6 232 36.6 navy
arrow 178 22.6 178 82.6 navy
text 235 33 "x" left bold size=7.2
text 178 86 "y" center bold size=7.2
poly 178 36.6 186.4 36.6 186.4 51 197.2 51 197.2 58.2 186.4 58.2 186.4 66.6 202 66.6 202 75 178 75 thin fill=grey
poly 178 36.6 178 45 192.4 45 192.4 55.8 199.6 55.8 199.6 45 208 45 208 60.6 216.4 60.6 216.4 36.6 thin fill=cream
text 178 11 "reflection in y = x" center bold size=7.2
line 166 24.6 222 80.6 dash
arrow 270 60.6 338 60.6 navy
arrow 294 16.6 294 102.6 navy
text 341 57 "x" left bold size=7.2
text 294 106 "y" center bold size=7.2
poly 294 60.6 302.4 60.6 302.4 75 313.2 75 313.2 82.2 302.4 82.2 302.4 90.6 318 90.6 318 99 294 99 thin fill=grey
poly 294 60.6 302.4 60.6 302.4 46.2 313.2 46.2 313.2 39 302.4 39 302.4 30.6 318 30.6 318 22.2 294 22.2 thin fill=cream
text 294 7 "reflection in the x-axis" center bold size=7.2
arrow 384 36.6 454 36.6 navy
arrow 408 22.6 408 82.6 navy
text 457 33 "x" left bold size=7.2
text 408 86 "y" center bold size=7.2
poly 408 36.6 416.4 36.6 416.4 51 427.2 51 427.2 58.2 416.4 58.2 416.4 66.6 432 66.6 432 75 408 75 thin fill=grey
line 408 36.6 432 36.6 red
text 408 11 "projection on the x-axis" center bold size=7.2
:::

:::note Example 3 (Composition)
**Question.** Find the matrix of the transformation: first a reflection in the line y = x, then a rotation by 90° (anticlockwise). What is it geometrically? What happens in the other order?

**Solution.**

$$ F = ⟦0 & 1; 1 & 0⟧, R = ⟦0 & −1; 1 & 0⟧, RF = ⟦0 & −1; 1 & 0⟧ ⟦0 & 1; 1 & 0⟧ = **⟦−1 & 0; 0 & 1⟧**

It is the **reflection in the y-axis**.

$$ Other order: FR = ⟦0 & 1; 1 & 0⟧ ⟦0 & −1; 1 & 0⟧ = ⟦1 & 0; 0 & −1⟧

This is the reflection in the x-axis. So the order matters.
:::

:::note Example 4 (Rotation)
**Question.** Rotate the point (4, 2) about the origin by (a) 90°, (b) 45° anticlockwise.

**Solution.** (a) x′ = −2, y′ = 4: **(−2, 4)**.

(b) cos 45° = sin 45° = 1/√2. x′ = (4 − 2)/√2 = √2, y′ = (4 + 2)/√2 = 3√2: **(1.414, 4.243)**. The length √20 is the same before and after.
:::

## 2.2.1 Reflection in any line and projection on any line

Let the line be y = mx. It has the direction (1, m). Then

$$ Projection: ⟦frac 1 // 1 + m^{2}⟧ ⟦1 & m; m & m^{2}⟧, reflection: ⟦frac 1 // 1 + m^{2}⟧ ⟦1 − m^{2} & 2m; 2m & m^{2} − 1⟧

**Proof.** The projection of (x, y) on (1, m) is ((x + my)/(1 + m²))(1, m). This gives the first matrix S. In a reflection the projection is the middle between the point and its image, so the image is 2S(x, y) − (x, y): the second matrix is 2S − I.

:::note Example 5 (Reflection in the line y = 2x)
**Question.** Find the projection and the mirror image of the point (5, 0) for the line y = 2x.

**Solution.** m = 2, 1 + m² = 5.

$$ S = ⟦1/5 & 2/5; 2/5 & 4/5⟧, F = ⟦−3/5 & 4/5; 4/5 & 3/5⟧

Projection: S(5, 0) = **(1, 2)**. Mirror image: F(5, 0) = **(−3, 4)**.

Check: the middle of (5, 0) and (−3, 4) is (1, 2), and it lies on the line.
:::

# 2.3 Kernel and Image of a Linear Transformation

Let T: V → U be linear.

- **Kernel: Ker T = {v in V : T(v) = 0}**, all vectors that go to 0.
- **Image (range): Im T = {u in U : u = T(v) for some v in V}**, all values of T.

**Theorem.** Ker T is a subspace of V and Im T is a subspace of U.

**Proof.** T(0) = 0, so 0 is in both. Let u, v be in Ker T: T(au + bv) = aT(u) + bT(v) = 0, so au + bv is in Ker T. Let T(u) and T(v) be in Im T: aT(u) + bT(v) = T(au + bv) is in Im T.

**Theorem.** If v_{1}, …, v_{m} span V, then T(v_{1}), …, T(v_{m}) span Im T.

**For a matrix mapping T(x) = Ax:** Ker T = null space of A, Im T = column space of A.

- **rank(T) = dim Im T**
- **nullity(T) = dim Ker T**

# 2.4 Rank–Nullity Theorem

**Theorem.** Let V have a finite dimension and let T: V → U be linear. Then

**dim V = dim Ker T + dim Im T = nullity(T) + rank(T)**

**Meaning:** the dimensions of V that are not lost in the kernel appear in the image.

**Results:**

- T is **one-to-one (injective)** ⇔ Ker T = {0} ⇔ nullity 0.
- T is **onto (surjective)** ⇔ rank(T) = dim U.
- If dim V > dim U, T cannot be one-to-one. If dim V < dim U, T cannot be onto.

:::fig Kernel and image of a linear transformation T: V → U
type: draw
size: 460 141
poly 182 73.6 181.4 80.1 179.5 86.5 176.5 92.7 172.4 98.6 167.1 104 160.9 109 153.8 113.3 146 116.9 137.6 119.8 128.6 121.9 119.4 123.2 110 123.6 100.6 123.2 91.4 121.9 82.4 119.8 74 116.9 66.2 113.3 59.1 109 52.9 104 47.6 98.6 43.5 92.7 40.5 86.5 38.6 80.1 38 73.6 38.6 67.1 40.5 60.7 43.5 54.5 47.6 48.6 52.9 43.2 59.1 38.2 66.2 33.9 74 30.3 82.4 27.4 91.4 25.3 100.6 24 110 23.6 119.4 24 128.6 25.3 137.6 27.4 146 30.3 153.8 33.9 160.9 38.2 167.1 43.2 172.4 48.6 176.5 54.5 179.5 60.7 181.4 67.1 thin fill=grey
poly 148 61.6 147.7 64.5 146.8 67.3 145.3 70 143.2 72.6 140.6 75 137.5 77.2 133.9 79.1 130 80.7 125.8 81.9 121.3 82.9 116.7 83.4 112 83.6 107.3 83.4 102.7 82.9 98.2 81.9 94 80.7 90.1 79.1 86.5 77.2 83.4 75 80.8 72.6 78.7 70 77.2 67.3 76.3 64.5 76 61.6 76.3 58.7 77.2 55.9 78.7 53.2 80.8 50.6 83.4 48.2 86.5 46 90.1 44.1 94 42.5 98.2 41.3 102.7 40.3 107.3 39.8 112 39.6 116.7 39.8 121.3 40.3 125.8 41.3 130 42.5 133.9 44.1 137.5 46 140.6 48.2 143.2 50.6 145.3 53.2 146.8 55.9 147.7 58.7 thin fill=pink
poly 412 73.6 411.4 80.1 409.5 86.5 406.5 92.7 402.4 98.6 397.1 104 390.9 109 383.8 113.3 376 116.9 367.6 119.8 358.6 121.9 349.4 123.2 340 123.6 330.6 123.2 321.4 121.9 312.4 119.8 304 116.9 296.2 113.3 289.1 109 282.9 104 277.6 98.6 273.5 92.7 270.5 86.5 268.6 80.1 268 73.6 268.6 67.1 270.5 60.7 273.5 54.5 277.6 48.6 282.9 43.2 289.1 38.2 296.2 33.9 304 30.3 312.4 27.4 321.4 25.3 330.6 24 340 23.6 349.4 24 358.6 25.3 367.6 27.4 376 30.3 383.8 33.9 390.9 38.2 397.1 43.2 402.4 48.6 406.5 54.5 409.5 60.7 411.4 67.1 thin fill=grey
poly 388 67.6 387.6 71.8 386.4 75.9 384.3 79.8 381.6 83.6 378.1 87.1 373.9 90.2 369.2 93 364 95.3 358.4 97.2 352.4 98.5 346.3 99.3 340 99.6 333.7 99.3 327.6 98.5 321.6 97.2 316 95.3 310.8 93 306.1 90.2 301.9 87.1 298.4 83.6 295.7 79.8 293.6 75.9 292.4 71.8 292 67.6 292.4 63.4 293.6 59.3 295.7 55.4 298.4 51.6 301.9 48.1 306.1 45 310.8 42.2 316 39.9 321.6 38 327.6 36.7 333.7 35.9 340 35.6 346.3 35.9 352.4 36.7 358.4 38 364 39.9 369.2 42.2 373.9 45 378.1 48.1 381.6 51.6 384.3 55.4 386.4 59.3 387.6 63.4 thin fill=green
circle 340 55.6 2.6 thin fill=navy
text 110 129 "V" center bold size=8.4
text 340 129 "U" center bold size=8.4
text 106 59 "Ker T" center bold size=7.8
text 352 73 "Im T" center bold size=7.8
text 346 47 "0" left bold size=7.8
arrow 138 70.6 334 56.6 red
arrow 138 52.6 334 54.6 red
arrow 128 105.6 312 87.6 navy
text 122 105 "v" right bold size=7.8
text 316 92 "T(v)" left bold size=7.4
text 226 113 "T" center bold size=8.4
text 225 7 "dim V = dim Ker T + dim Im T" center bold size=8
:::

:::note Example 6 (Kernel, image, rank and nullity)
**Question.** For T: R³ → R³, T(x, y, z) = (x + 2y − z, y + z, x + y − 2z), find a basis and the dimension of the kernel and of the image. Verify the rank–nullity theorem.

**Solution.** **Kernel:** x + 2y − z = 0, y + z = 0, x + y − 2z = 0. So y = −z, x = z − 2y = 3z, and 3z − z − 2z = 0 is true. **Basis (3, −1, 1), nullity 1.**

**Image:** it is spanned by T(1, 0, 0) = (1, 0, 1), T(0, 1, 0) = (2, 1, 1), T(0, 0, 1) = (−1, 1, −2). Write them as rows and reduce:

$$ ⟦1 & 0 & 1; 2 & 1 & 1; −1 & 1 & −2⟧ → ⟦1 & 0 & 1; 0 & 1 & −1; 0 & 1 & −1⟧ → ⟦1 & 0 & 1; 0 & 1 & −1; 0 & 0 & 0⟧

**Basis (1, 0, 1), (0, 1, −1), rank 2.**

Check: 1 + 2 = 3 = dim R³.
:::

:::note Example 7 (A mapping from R⁴ to R³)
**Question.** Find the kernel and the rank of T(x, y, z, w) = (x − y + 2z + 3w, y − 4z + 3w, x − 2z + 6w).

**Solution.**

$$ ⟦1 & −1 & 2 & 3; 0 & 1 & −4 & 3; 1 & 0 & −2 & 6⟧ → ⟦1 & −1 & 2 & 3; 0 & 1 & −4 & 3; 0 & 1 & −4 & 3⟧ → ⟦1 & 0 & −2 & 6; 0 & 1 & −4 & 3; 0 & 0 & 0 & 0⟧

Rank 2. x = 2z − 6w, y = 4z − 3w. Basis of the kernel: **(2, 4, 1, 0), (−6, −3, 0, 1)**, nullity 2. Check: 2 + 2 = 4.
:::

:::note Example 8 (Find a mapping with a given image)
**Question.** Find a linear mapping T: R³ → R³ whose image is spanned by (1, 2, 3) and (4, 5, 6).

**Solution.** Choose T(e_{1}) = (1, 2, 3), T(e_{2}) = (4, 5, 6), T(e_{3}) = (0, 0, 0). Then

**T(x, y, z) = (x + 4y, 2x + 5y, 3x + 6y)**

Rank 2, and the kernel is spanned by e_{3}: 2 + 1 = 3.
:::

:::note Example 9 (A mapping on matrices)
**Question.** Let M be the space of 2 × 2 matrices and F(A) = BA, where B has the rows (1, 1), (2, 2). Find a basis of the kernel and the rank of F.

**Solution.** Let A have the rows (x, y), (z, w). Then

$$ BA = ⟦1 & 1; 2 & 2⟧ ⟦x & y; z & w⟧ = ⟦x + z & y + w; 2(x + z) & 2(y + w)⟧

F(A) = 0 ⇔ z = −x and w = −y. Two free variables:

$$ Basis of Ker F: **⟦1 & 0; −1 & 0⟧, ⟦0 & 1; 0 & −1⟧**, nullity 2

dim M = 4, so **rank F = 4 − 2 = 2**.
:::

# 2.5 Operations with Linear Transformations

Let F, G: V → U and H: U → W be linear and k a number.

| Operation | Definition | Matrix |
|---|---|---|
| Sum | (F + G)(v) = F(v) + G(v) | [F] + [G] |
| Multiple | (kF)(v) = k F(v) | k[F] |
| Composition (product) | (H ∘ F)(v) = H(F(v)) | [H][F] |
| Power (V = U) | F² = F ∘ F, F³ = F² ∘ F | [F]^{2}, [F]^{3} |

All these mappings are linear again. So the set of all linear mappings from V to U, called **Hom(V, U)**, is itself a vector space. Its dimension is **dim V × dim U**.

**H ∘ F is in general not F ∘ H.**

:::note Example 10 (Sum and composition)
**Question.** Let F(x, y) = (x + y, y) and G(x, y) = (2x, x − y). Find 2F − 3G, F ∘ G, G ∘ F and F².

**Solution.** **(2F − 3G)**(x, y) = (2x + 2y − 6x, 2y − 3x + 3y) = **(−4x + 2y, −3x + 5y)**

**(F ∘ G)**(x, y) = F(2x, x − y) = **(3x − y, x − y)**

**(G ∘ F)**(x, y) = G(x + y, y) = **(2x + 2y, x)**

**F²**(x, y) = F(x + y, y) = **(x + 2y, y)**

F ∘ G and G ∘ F are different.
:::

# 2.6 Matrix Representation of a Linear Transformation

Let T: V → U be linear, S = {v_{1}, …, v_{n}} a basis of V and S′ = {u_{1}, …, u_{m}} a basis of U.

**The matrix of T has the coordinates of T(v_{1}), …, T(v_{n}) relative to S′ as its columns.** It is an m × n matrix with

**[T(v)]_{S′} = [T] [v]_{S}**

**Steps:**

1. Calculate T(v_{j}) for each basis vector of V.
2. Write T(v_{j}) as a linear combination of the basis S′.
3. Write these coefficients as the **column** j.

For T: V → V with the same basis S on both sides we write [T]_{S}.

**Properties:** [T_{1} + T_{2}] = [T_{1}] + [T_{2}], [kT] = k[T], and [T_{2} ∘ T_{1}] = [T_{2}][T_{1}].

**Change of basis.** Let A be the matrix of T in the standard basis and P the matrix with the vectors of S as columns. Then

**[T]_{S} = P^{−1}AP**

A and B = P^{−1}AP are called **similar**. Similar matrices have the same determinant, rank, trace and eigenvalues.

**Proof.** v = P[v]_{S}. T(v) = Av = AP[v]_{S}. In the basis S: [T(v)]_{S} = P^{−1}AP[v]_{S}.

:::note Example 11 (Matrix relative to a new basis)
**Question.** Find the matrix of T(x, y) = (4x − 2y, x + y) relative to the basis S = {(1, 1), (2, 1)}.

**Solution.** T(1, 1) = (2, 2) = 2(1, 1) + 0(2, 1). T(2, 1) = (6, 3) = 0(1, 1) + 3(2, 1). The coefficients are the columns:

$$ [T]_{S} = **⟦2 & 0; 0 & 3⟧**

$$ With the formula: P^{−1}AP = ⟦−1 & 2; 1 & −1⟧ ⟦4 & −2; 1 & 1⟧ ⟦1 & 2; 1 & 1⟧ = ⟦2 & 0; 0 & 3⟧

In this basis T is very simple: it only stretches by 2 and by 3.
:::

:::note Example 12 (Two different bases)
**Question.** Find the matrix of T: R³ → R², T(x, y, z) = (2x − y + z, x + 3y − 2z) relative to the bases S = {(1, 1, 1), (1, 1, 0), (1, 0, 0)} and S′ = {(1, 1), (1, 2)}.

**Solution.** (p, q) = a(1, 1) + b(1, 2) gives b = q − p, a = 2p − q.

T(1, 1, 1) = (2, 2): a = 2, b = 0

T(1, 1, 0) = (1, 4): a = −2, b = 3

T(1, 0, 0) = (2, 1): a = 3, b = −1

$$ [T] = **⟦2 & −2 & 3; 0 & 3 & −1⟧**

Check with v = (1, 1, 1) + (1, 0, 0) = (2, 1, 1): coordinates [1, 0, 1]. [T][v] = [5, −1], that is 5(1, 1) − (1, 2) = (4, 3). Directly: T(2, 1, 1) = (4, 3).
:::

:::note Example 13 (Derivative as a matrix)
**Question.** Find the matrix, rank and nullity of D: P_{3}(t) → P_{3}(t), D(f) = f′, in the basis {1, t, t², t³}.

**Solution.** D(1) = 0, D(t) = 1, D(t²) = 2t, D(t³) = 3t².

$$ [D] = ⟦0 & 1 & 0 & 0; 0 & 0 & 2 & 0; 0 & 0 & 0 & 3; 0 & 0 & 0 & 0⟧

**Rank 3** (image: polynomials of degree ≤ 2), **nullity 1** (kernel: constants). 3 + 1 = 4 = dim P_{3}(t).
:::

# 2.7 Singular and Non-Singular Linear Transformations

T: V → U is

- **singular** if there is a vector **v ≠ 0 with T(v) = 0**,
- **non-singular** if only T(0) = 0, that is **Ker T = {0}**.

**Theorem.** T is non-singular ⇔ T is one-to-one ⇔ the image of every linearly independent set is linearly independent.

**Proof.** If T(u) = T(v), then T(u − v) = 0. For Ker T = {0} this gives u = v. Let v_{1}, …, v_{m} be independent and Σa_{i}T(v_{i}) = 0. Then T(Σa_{i}v_{i}) = 0, so Σa_{i}v_{i} = 0 and all a_{i} = 0.

**Matrix test for V = U:** T is non-singular ⇔ **det A ≠ 0**.

:::note Example 14 (Singular or not?)
**Question.** Is T non-singular? If not, find v ≠ 0 with T(v) = 0. (a) T(x, y) = (x − y, x − 2y), (b) T(x, y) = (2x − 4y, 3x − 6y), (c) T(x, y, z) = (x + z, x + y + 2z, y + z).

**Solution.** (a) x = y and x = 2y give x = y = 0: **non-singular**.

(b) Both equations say x = 2y: **singular**, v = (2, 1).

(c) x = −z, y = −z, and x + y + 2z = 0 is true: **singular**, v = (−1, −1, 1).
:::

# 2.8 Invertible Linear Transformations

T: V → U is **invertible** if there is a mapping T^{−1}: U → V with T^{−1}(T(v)) = v and T(T^{−1}(u)) = u. This is so exactly when T is **one-to-one and onto** (an **isomorphism**).

**Theorem.** If T is linear and invertible, T^{−1} is also linear.

**Proof.** Let u_{1} = T(v_{1}), u_{2} = T(v_{2}). Then au_{1} + bu_{2} = T(av_{1} + bv_{2}). So T^{−1}(au_{1} + bu_{2}) = av_{1} + bv_{2} = aT^{−1}(u_{1}) + bT^{−1}(u_{2}).

**Theorem.** Let **dim V = dim U** (finite). Then these statements are equivalent: T is invertible; T is non-singular; T is one-to-one; T is onto; the matrix of T has det ≠ 0. The matrix of T^{−1} is A^{−1}.

**Proof.** By the rank–nullity theorem, nullity 0 ⇔ rank = dim V = dim U ⇔ T is onto.

**Steps to find T^{−1}:** put T(x, y, z) = (a, b, c) and solve for x, y, z.

:::note Example 15 (Inverse of a transformation)
**Question.** Show that T(x, y, z) = (x + y, y + z, z + x) is invertible and find T^{−1}.

**Solution.** Kernel: y = −x, z = −y = x, z + x = 2x = 0. So x = y = z = 0: non-singular, and since T: R³ → R³, **invertible** (det A = 2).

Put x + y = a, y + z = b, z + x = c. Add: x + y + z = (a + b + c)/2. Subtract each equation from this:

z = (−a + b + c)/2, x = (a − b + c)/2, y = (a + b − c)/2

**T^{−1}(a, b, c) = ((a − b + c)/2, (a + b − c)/2, (−a + b + c)/2)**

Check: T(1, 2, 3) = (3, 5, 4). T^{−1}(3, 5, 4) = ((3 − 5 + 4)/2, (3 + 5 − 4)/2, (−3 + 5 + 4)/2) = (1, 2, 3).
:::

:::note Common mistakes in this module
- Saying that T(x, y) = (x + 1, y) is linear because it looks simple. Test T(0) = 0 first.
- Writing the images of the basis vectors as rows of the matrix. They are the columns.
- Multiplying in the wrong order for a composition. First A, then B gives BA.
- Exchanging the signs of sin θ in the rotation matrix.
- Finding the image basis from the equations of the kernel. Use the images of the basis vectors.
- Using dim U instead of dim V in the rank–nullity theorem.
- Writing T(v_{j}) itself as a column when the basis of U is not the standard basis. Find its coordinates first.
:::

# 2.9 Practice (with answers)

:::panel
1. Is T(x, y) = (x², y) linear? **Answer:** No
2. Find T(x, y) with T(1, 0) = (2, 3) and T(0, 1) = (−1, 4). **Answer:** (2x − y, 3x + 4y)
3. Write the matrix of the rotation by 180°. **Answer:** rows (−1, 0), (0, −1)
4. T: R⁵ → R³ is onto. Find the nullity. **Answer:** 2
5. T: R³ → R⁴ has nullity 1. Find the rank. **Answer:** 2
6. Find the kernel of T(x, y) = (x + y, 2x + 2y). **Answer:** all multiples of (1, −1)
7. By which factor does A with rows (3, 1), (0, 2) change areas? **Answer:** 6
8. Is T(x, y) = (x + y, x − y) invertible? **Answer:** Yes, T^{−1}(a, b) = ((a + b)/2, (a − b)/2)
9. Can a linear mapping R⁴ → R² be one-to-one? **Answer:** No
10. Find the nullity of D: P_{4}(t) → P_{4}(t), D(f) = f″. **Answer:** 2
:::

# Quick Revision

:::panel
- Linear: T(au + bv) = aT(u) + bT(v); then T(0) = 0.
- The columns of the matrix are the images of the basis vectors.
- Rotation: rows (cos θ, −sin θ), (sin θ, cos θ).
- Composition: first A, then B gives BA.
- Ker T: vectors that go to 0. Im T: all values. Both are subspaces.
- Rank–nullity: dim V = dim Ker T + dim Im T.
- One-to-one ⇔ Ker T = {0}; onto ⇔ rank = dim U.
- Change of basis: [T]_{S} = P^{−1}AP (similar matrices).
- Singular: some v ≠ 0 with T(v) = 0. Non-singular: Ker T = {0}.
- Equal dimensions: non-singular ⇔ invertible ⇔ det A ≠ 0.
:::

# 2.10 Important Exam Questions

:::panel
1. Define a linear transformation. Which of the given mappings are linear?
2. Find the linear transformation from the given images of a basis.
3. Write the matrices of the geometric transformations of R² (reflection, rotation, shear, projection).
4. Find the matrix of a composition of two geometric transformations.
5. Define kernel and image. Show that they are subspaces.
6. Find the kernel, the image, the rank and the nullity of a given transformation and verify the rank–nullity theorem.
7. Find a linear transformation with a given image (or kernel).
8. Explain the matrix representation of a linear transformation. Find the matrix relative to given bases.
9. Show that the matrices of T in two bases are similar.
10. Define singular and non-singular transformations. Test the given transformations.
11. Define an invertible linear transformation. Show that a given T is invertible and find T^{−1}.
:::
