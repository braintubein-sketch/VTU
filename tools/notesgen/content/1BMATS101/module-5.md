---
code: 1BMATS101
subject: Calculus and Linear Algebra
scheme: VTU 2025 Scheme
module: 5
title: Linear Transformation
syllabus: Definition and examples, algebra of linear transformations, matrix of a linear transformation. Singular, non-singular linear transformations and invertible linear transformations. Rank and nullity of linear transformations, Rank-Nullity theorem. (Textbook 3: Lipschutz and Lipson, Linear Algebra, Schaum's Outline Series: Ch. 5: 5.3-5.7, Ch. 6: 6.1-6.2)
---

# 5.1 Linear Transformations: Definition and Examples

## 5.1.1 Definition

Let V and U be vector spaces over the same field K. A mapping **F : V → U** is called a **linear transformation** (linear mapping, or linear operator when U = V) if, for all vectors v, w in V and every scalar k:

1. **F(v + w) = F(v) + F(w)**   (additivity)
2. **F(kv) = k F(v)**   (homogeneity)

The two conditions can be combined into one: **F(av + bw) = aF(v) + bF(w)** for all scalars a, b. A linear transformation "preserves" the vector-space operations: it maps sums to sums and multiples to multiples.

**Immediate consequences:** F(0) = 0 (put k = 0 in condition 2), and F(−v) = −F(v). So if F(0) ≠ 0, F cannot be linear: this is a quick test.

:::fig A linear transformation preserves addition and scalar multiplication
type: flow
Vectors v, w in V | domain | blue
Combine first | av + bw | cream
Apply F | F(av + bw) | green
Equals | aF(v) + bF(w) in U | pink
:::

## 5.1.2 Standard examples

| Mapping | Rule | Linear? |
|---|---|---|
| Matrix mapping | F_{A}(X) = AX, for an m × n matrix A (R^{n} → R^{m}) | Yes: A(aX + bY) = aAX + bAY |
| Projection | F(x, y, z) = (x, y, 0) | Yes |
| Rotation by θ in R^{2} | F(x, y) = (x cos θ − y sin θ, x sin θ + y cos θ) | Yes |
| Derivative | D(f) = df/dt on polynomials | Yes: D(af + bg) = aD(f) + bD(g) |
| Integral | J(f) = ∫ f(t) dt from 0 to 1 (P_{n}(t) → R) | Yes |
| Zero / identity | 0(v) = 0;  I(v) = v | Yes |
| Translation | F(x, y) = (x + 1, y) | **No**: F(0, 0) = (1, 0) ≠ 0 |
| Squaring | G(x, y) = (x^{2}, y) | **No**: G(2(1, 0)) = (4, 0) ≠ 2G(1, 0) = (2, 0) |

:::note Example 1
Show that F : R^{2} → R^{2}, F(x, y) = (x + y, x) is linear.
Let v = (a, b), w = (a', b'). Then v + w = (a + a', b + b') and
F(v + w) = (a + a' + b + b', a + a') = (a + b, a) + (a' + b', a') = F(v) + F(w).
For a scalar k: F(kv) = F(ka, kb) = (ka + kb, ka) = k(a + b, a) = kF(v).
Both conditions hold, so **F is linear**.
:::

:::note Example 2
Show that F(x, y, z) = (x + y + z, 2x − 3y + 4z) is linear by writing it as a matrix mapping.
$$ F(x, y, z) = ⟦1 & 1 & 1; 2 & −3 & 4⟧ (x, y, z)^{T}, i.e. F(X) = AX with A = ⟦1 & 1 & 1; 2 & −3 & 4⟧.
Every matrix mapping is linear, so **F is linear**.
:::

:::note Example 3 (not linear)
Show that F(x, y) = (x + 1, y + 2) and G(x, y) = (xy, x) are not linear.
F(0, 0) = (1, 2) ≠ (0, 0), so F is not linear.
G(1, 1) + G(1, 1) = (1, 1) + (1, 1) = (2, 2) but G(2, 2) = (4, 2) ≠ (2, 2), so G is not additive: not linear.
:::

## 5.1.3 A linear map is fixed by its values on a basis

If {v_{1}, ..., v_{n}} is a basis of V and u_{1}, ..., u_{n} are any vectors in U, there is a **unique** linear map F with F(v_{i}) = u_{i}. To find it, write a general vector as a combination of the basis and use linearity.

:::note Example 4
Find the linear map F : R^{2} → R^{2} with F(1, 2) = (2, 3) and F(0, 1) = (1, 4).
Write (a, b) = x(1, 2) + y(0, 1) ⇒ x = a, y = b − 2a.
F(a, b) = aF(1, 2) + (b − 2a)F(0, 1) = a(2, 3) + (b − 2a)(1, 4) = **(b, 4b − 5a)**
Check: F(1, 2) = (2, 8 − 5) = (2, 3) and F(0, 1) = (1, 4).
:::

:::note Example 5 (a map on R^{3} from its values on a basis)
Find the linear map F : R^{3} → R^{2} with F(1, 1, 1) = (1, 0), F(1, 1, 0) = (2, −1), F(1, 0, 0) = (4, 3).
(a, b, c) = c(1, 1, 1) + (b − c)(1, 1, 0) + (a − b)(1, 0, 0) (Module 4).
F(a, b, c) = c(1, 0) + (b − c)(2, −1) + (a − b)(4, 3) = **(4a − 2b − c, 3a − 4b + c)**
Check: F(1, 1, 1) = (4 − 2 − 1, 3 − 4 + 1) = (1, 0); F(1, 1, 0) = (2, −1); F(1, 0, 0) = (4, 3).
:::

:::note Example 6 (trace and transpose)
Show that the trace map tr : M_{n,n} → R and the transpose map T : M_{m,n} → M_{n,m}, T(A) = A^{T}, are linear.
tr(aA + bB) = Σ (a a_{ii} + b b_{ii}) = a tr(A) + b tr(B).
(aA + bB)^{T} = aA^{T} + bB^{T}, i.e. T(aA + bB) = aT(A) + bT(B).
Similarly, J(f) = ∫ f(t) dt from 0 to 1 is linear: ∫(af + bg) = a∫f + b∫g.
:::

# 5.2 Kernel and Image of a Linear Transformation

For a linear map F : V → U:

- The **kernel** (null space) of F is **Ker F = {v ∈ V : F(v) = 0}**. It is a subspace of V.
- The **image** (range) of F is **Im F = {F(v) : v ∈ V}**. It is a subspace of U.
- If v_{1}, ..., v_{n} span V, then F(v_{1}), ..., F(v_{n}) span Im F.
- For a matrix mapping F(X) = AX: **Im F = column space of A** and **Ker F = solution space of AX = 0**.

:::fig Kernel and image of F : V → U
type: hub
lefttitle: Domain V
righttitle: Codomain U
left: Ker F (vectors sent to 0), Other vectors of V
center: Linear map F | F(av + bw) = aF(v) + bF(w) | cream
right: Zero vector 0, Im F (all outputs)
:::

## 5.2.1 Basic theorems (with proofs)

**Theorem 1.** If F is linear, then F(0) = 0.
*Proof:* F(0) = F(0 + 0) = F(0) + F(0). Adding −F(0) to both sides gives F(0) = 0.

**Theorem 2.** Ker F is a subspace of V.
*Proof:* 0 ∈ Ker F since F(0) = 0. If v, w ∈ Ker F and a, b are scalars, then F(av + bw) = aF(v) + bF(w) = a0 + b0 = 0, so av + bw ∈ Ker F.

**Theorem 3.** Im F is a subspace of U.
*Proof:* 0 = F(0) ∈ Im F. If u = F(v) and u' = F(w) are in Im F, then au + bu' = aF(v) + bF(w) = F(av + bw) ∈ Im F.

**Theorem 4.** F is one-to-one if and only if Ker F = {0}.
*Proof:* If F is one-to-one and F(v) = 0 = F(0), then v = 0, so Ker F = {0}. Conversely, if Ker F = {0} and F(v) = F(w), then F(v − w) = F(v) − F(w) = 0, so v − w ∈ Ker F, i.e. v − w = 0 and v = w.

:::note Example 7 (projection)
Find the kernel and image of the projection F : R^{3} → R^{3}, F(x, y, z) = (x, y, 0).
Ker F: (x, y, 0) = (0, 0, 0) ⇒ x = y = 0, z any ⇒ **Ker F = the z-axis = span{(0, 0, 1)}**, dimension 1.
Im F = {(x, y, 0)} = **the xy-plane = span{(1, 0, 0), (0, 1, 0)}**, dimension 2.   (1 + 2 = 3 = dim R^{3}.)
:::

:::note Example 8 (matrix mapping)
$$ Find the kernel and image of F(X) = AX with A = ⟦1 & 2; 2 & 4⟧.
Ker F: x + 2y = 0 (the second equation is twice the first) ⇒ **Ker F = span{(−2, 1)}**, nullity 1.
Im F = column space = span{(1, 2), (2, 4)} = **span{(1, 2)}**, rank 1.
:::

:::note Example 9 (a 2 × 3 matrix mapping)
$$ Find bases of the kernel and image of F(X) = AX, A = ⟦1 & 2 & 3; 2 & 4 & 6⟧ (F : R^{3} → R^{2}).
Row 2 = 2 × row 1, so rank A = 1. Image = column space = **span{(1, 2)}**, dimension 1.
Kernel: x + 2y + 3z = 0 ⇒ x = −2y − 3z ⇒ (x, y, z) = y(−2, 1, 0) + z(−3, 0, 1).
**Ker F = span{(−2, 1, 0), (−3, 0, 1)}**, nullity 2. Check: rank + nullity = 1 + 2 = 3.
:::

# 5.3 Algebra of Linear Transformations

Linear maps can be added, multiplied by scalars and composed, and the results are again linear:

| Operation | Definition | Result |
|---|---|---|
| Sum | (F + G)(v) = F(v) + G(v) | linear map V → U |
| Scalar multiple | (kF)(v) = k F(v) | linear map V → U |
| Composition | (G ∘ F)(v) = G(F(v)), for F : V → U and G : U → W | linear map V → W |

The set **Hom(V, U)** of all linear maps from V to U is itself a **vector space** under sum and scalar multiple; if dim V = m and dim U = n, then dim Hom(V, U) = mn. Composition obeys G ∘ (F + F') = G ∘ F + G ∘ F', (G + G') ∘ F = G ∘ F + G' ∘ F and k(G ∘ F) = (kG) ∘ F = G ∘ (kF). Composition is **not commutative** in general.

:::note Example 10
Let F, G : R^{3} → R^{2} be F(x, y, z) = (2x, y + z) and G(x, y, z) = (x − z, y). Find F + G and 3F − 2G.
(F + G)(x, y, z) = (2x + x − z, y + z + y) = **(3x − z, 2y + z)**
(3F − 2G)(x, y, z) = (6x − 2x + 2z, 3y + 3z − 2y) = **(4x + 2z, y + 3z)**
:::

:::note Example 11 (composition)
Let F : R^{3} → R^{2}, F(x, y, z) = (y, x + z) and G : R^{2} → R^{2}, G(s, t) = (2s, t − s). Find G ∘ F. Is F ∘ G defined?
(G ∘ F)(x, y, z) = G(y, x + z) = (2y, x + z − y) = **(2y, x − y + z)**
F ∘ G is **not defined**: G produces vectors in R^{2}, but F needs inputs from R^{3}.
:::

:::note Example 12 (composition is not commutative)
Let F(x, y) = (x + y, y) and G(x, y) = (2x, x − y) on R^{2}. Find G ∘ F and F ∘ G, and their matrices.
(G ∘ F)(x, y) = G(x + y, y) = (2x + 2y, (x + y) − y) = (2x + 2y, x)
(F ∘ G)(x, y) = F(2x, x − y) = (2x + x − y, x − y) = (3x − y, x − y)
$$ G ∘ F ≠ F ∘ G. In matrix form, [F] = ⟦1 & 1; 0 & 1⟧, [G] = ⟦2 & 0; 1 & −1⟧ and
$$ [G][F] = ⟦2 & 2; 1 & 0⟧ = [G ∘ F],   [F][G] = ⟦3 & −1; 1 & −1⟧ = [F ∘ G].
:::

# 5.4 Matrix of a Linear Transformation

## 5.4.1 Matrix relative to bases

Let T : V → V be a linear operator and S = {u_{1}, ..., u_{n}} a basis of V. Write each image T(u_{j}) as a combination of the basis vectors. The **matrix of T relative to S**, written **[T]_{S}**, is the matrix whose **j-th column is the coordinate vector [T(u_{j})]_{S}**. It satisfies

**[T]_{S} [v]_{S} = [T(v)]_{S}**   for every v in V

so applying T is the same as multiplying coordinate vectors by the matrix. Relative to the **standard basis** of R^{n}, the matrix of T is simply the matrix whose columns are T(e_{1}), ..., T(e_{n}). Under composition, matrices multiply: **[G ∘ F] = [G][F]**.

:::fig Steps to find the matrix of T relative to a basis S
type: flow
Apply T to each basis vector | T(u1), ..., T(un) | blue
Find coordinates | write each T(uj) in terms of S | cream
Place as columns | j-th column = [T(uj)] in S | green
Result | the matrix of T relative to S | pink
:::

| Transformation of R^{2} | Matrix (standard basis) |
|---|---|
| Rotation by θ anticlockwise | rows (cos θ, −sin θ), (sin θ, cos θ) |
| Reflection in the x-axis | rows (1, 0), (0, −1) |
| Reflection in the line y = x | rows (0, 1), (1, 0) |
| Scaling by factors a, b | rows (a, 0), (0, b) |
| Projection onto the x-axis | rows (1, 0), (0, 0) |

:::note Example 13 (standard basis)
Find the matrix of T(x, y, z) = (x + 2y, 3y − z, x + z) relative to the standard basis of R^{3}.
T(e_{1}) = T(1, 0, 0) = (1, 0, 1);  T(e_{2}) = (2, 3, 0);  T(e_{3}) = (0, −1, 1)
$$ These are the columns: **[T] = ⟦1 & 2 & 0; 0 & 3 & −1; 1 & 0 & 1⟧**.
:::

:::note Example 14 (another basis)
Let T(x, y) = (2x + 3y, 4x − 5y). Find the matrix of T relative to S = {u_{1} = (1, 2), u_{2} = (2, 5)}.
Coordinates of a general vector: (a, b) = x(1, 2) + y(2, 5) ⇒ x + 2y = a, 2x + 5y = b ⇒ y = b − 2a, x = 5a − 2b.
T(u_{1}) = (2 + 6, 4 − 10) = (8, −6) ⇒ coordinates (5·8 − 2·(−6), −6 − 2·8) = (52, −22)
T(u_{2}) = (4 + 15, 8 − 25) = (19, −17) ⇒ coordinates (95 + 34, −17 − 38) = (129, −55)
$$ **[T]_{S} = ⟦52 & 129; −22 & −55⟧**
$$ Check with the standard matrix A = ⟦2 & 3; 4 & −5⟧ and P = ⟦1 & 2; 2 & 5⟧ (columns u_{1}, u_{2}): P^{−1}AP = ⟦5 & −2; −2 & 1⟧⟦8 & 19; −6 & −17⟧ = ⟦52 & 129; −22 & −55⟧. Both matrices have trace −3 and determinant −22, as similar matrices must.
:::

:::note Example 15 (another basis)
Find the matrix of T(x, y) = (4x − 2y, 2x + y) relative to S = {(1, 1), (−1, 0)}.
Coordinates: (a, b) = x(1, 1) + y(−1, 0) ⇒ x = b, y = b − a.
T(1, 1) = (2, 3) ⇒ coordinates (3, 3 − 2) = (3, 1)
T(−1, 0) = (−4, −2) ⇒ coordinates (−2, −2 + 4) = (−2, 2)
$$ **[T]_{S} = ⟦3 & −2; 1 & 2⟧**.  Standard matrix ⟦4 & −2; 2 & 1⟧: both have trace 5 and determinant 8.
:::

:::note Example 16 (derivative operator)
Find the matrix of the derivative D : P_{2}(t) → P_{2}(t), D(p) = p', relative to the basis {1, t, t^{2}}.
D(1) = 0 = 0·1 + 0·t + 0·t^{2};  D(t) = 1 = 1·1 + 0·t + 0·t^{2};  D(t^{2}) = 2t = 0·1 + 2·t + 0·t^{2}
$$ **[D] = ⟦0 & 1 & 0; 0 & 0 & 2; 0 & 0 & 0⟧**.  Check: for p = 3 + 4t + 5t^{2}, [D](3, 4, 5)^{T} = (4, 10, 0)^{T}, i.e. p' = 4 + 10t.
:::

## 5.4.2 Change of basis and similar matrices

Let S = {u_{1}, ..., u_{n}} be a basis of R^{n} and let **P** be the matrix whose **columns are u_{1}, ..., u_{n}** (the change-of-basis or transition matrix from the standard basis to S). Then:

- **[v] = P [v]_{S}**: standard coordinates from S-coordinates (and [v]_{S} = P^{−1}[v]).
- **[T]_{S} = P^{−1} A P**, where A is the standard matrix of T.
- Matrices related by B = P^{−1}AP are called **similar**. Similar matrices represent the **same** linear operator in different bases, so they have the **same determinant, trace, rank and eigenvalues**.

:::fig From S-coordinates to the image of v in S-coordinates
type: flow
[v] in S | S-coordinates | blue
Multiply by P | standard coordinates of v | cream
Multiply by A | standard coordinates of T(v) | green
Multiply by the inverse of P | S-coordinates of T(v) | pink
:::

:::note Example 17 (using P)
For T(x, y) = (4x − 2y, 2x + y) and S = {(1, 1), (−1, 0)}, verify [T]_{S} = P^{−1}AP and [T]_{S}[v]_{S} = [T(v)]_{S} for v = (5, 3).
$$ P = ⟦1 & −1; 1 & 0⟧, |P| = 1, P^{−1} = ⟦0 & 1; −1 & 1⟧;  A = ⟦4 & −2; 2 & 1⟧
$$ AP = ⟦2 & −4; 3 & −2⟧;  P^{−1}AP = ⟦0 & 1; −1 & 1⟧⟦2 & −4; 3 & −2⟧ = ⟦3 & −2; 1 & 2⟧ = [T]_{S} (as found in Example 15).
[v]_{S}: (5, 3) = x(1, 1) + y(−1, 0) ⇒ x = 3, y = −2, so [v]_{S} = (3, −2).
$$ [T]_{S}[v]_{S} = ⟦3 & −2; 1 & 2⟧(3, −2)^{T} = (13, −1)^{T}.
Directly: T(5, 3) = (14, 13) = 13(1, 1) − 1(−1, 0), so [T(v)]_{S} = (13, −1). Both agree.
:::

:::fig Linear transformations of the plane and what they do to a shape
type: cards
cols: 5
Rotation | turns every vector by angle θ; lengths unchanged | blue
Reflection | mirror image in a line | cream
Scaling | stretches by a along x, b along y | green
Projection | flattens onto a line; singular | pink
Shear | slides layers: (x, y) to (x + ky, y) | lav
:::

:::note Example 18 (rotation)
Find the image of (3, 4) under a rotation of 90° anticlockwise, and the inverse of the rotation.
$$ θ = 90°: matrix ⟦cos 90° & −sin 90°; sin 90° & cos 90°⟧ = ⟦0 & −1; 1 & 0⟧
$$ Image: ⟦0 & −1; 1 & 0⟧(3, 4)^{T} = **(−4, 3)** (length 5 is unchanged).
$$ The inverse is the rotation by −90°: ⟦0 & 1; −1 & 0⟧, and ⟦0 & 1; −1 & 0⟧⟦0 & −1; 1 & 0⟧ = I.
:::

:::note Example 19 (composite transformations in graphics)
In computer graphics a figure is rotated by 90° anticlockwise and then reflected in the x-axis. Find the single matrix that does both, and describe it.
$$ Rotation R = ⟦0 & −1; 1 & 0⟧, reflection M = ⟦1 & 0; 0 & −1⟧. "First R, then M" is M ∘ R, with matrix
$$ MR = ⟦1 & 0; 0 & −1⟧⟦0 & −1; 1 & 0⟧ = ⟦0 & −1; −1 & 0⟧, so (x, y) ↦ (−y, −x): a **reflection in the line y = −x**.
$$ Doing them in the other order gives RM = ⟦0 & 1; 1 & 0⟧, the reflection in y = x: order matters.
:::

# 5.5 Singular, Non-singular and Invertible Linear Transformations

- F : V → U is **singular** if some **non-zero** vector v has F(v) = 0 (that is, Ker F ≠ {0}).
- F is **non-singular** if the only vector mapped to 0 is 0 itself (**Ker F = {0}**).
- F is **one-to-one** (injective) if and only if it is non-singular; a non-singular map sends linearly independent sets to linearly independent sets.
- F is **invertible** if there is a map F^{−1} : U → V with F^{−1} ∘ F = I and F ∘ F^{−1} = I. The inverse of a linear map is linear.
- **If dim V = dim U (for example a linear operator on V), then: F is non-singular ⇔ F is one-to-one ⇔ F is onto ⇔ F is invertible** (an isomorphism). For a matrix mapping this means det A ≠ 0.

:::note Example 20 (non-singular and its inverse)
Show that F(x, y) = (x − y, x − 2y) is non-singular and find F^{−1}.
Ker F: x − y = 0 and x − 2y = 0 ⇒ x = y = 0. Ker F = {0}, so F is non-singular, hence invertible (R^{2} → R^{2}).
Let F(x, y) = (s, t): x − y = s, x − 2y = t ⇒ y = s − t, x = 2s − t.
**F^{−1}(s, t) = (2s − t, s − t)**.   Check: F(2s − t, s − t) = (2s − t − s + t, 2s − t − 2s + 2t) = (s, t).
:::

:::note Example 21 (singular)
Show that G(x, y) = (2x − 4y, 3x − 6y) is singular.
G(x, y) = 0 ⇒ 2x − 4y = 0 and 3x − 6y = 0 ⇒ x = 2y. For example G(2, 1) = (0, 0) with (2, 1) ≠ 0.
$$ So Ker G ≠ {0}: **G is singular** and has no inverse. (⟦det 2 & −4; 3 & −6⟧ = −12 + 12 = 0.)
:::

:::note Example 22 (singular operator on R^{3})
Show that T(x, y, z) = (x + y, y + z, x − z) is singular and find its kernel.
T = 0 ⇒ x + y = 0, y + z = 0, x − z = 0 ⇒ x = −y, z = −y (the third equation then holds).
**Ker T = span{(1, −1, 1)}** ≠ {0}, so T is singular. Check: T(1, −1, 1) = (0, 0, 0). Rank = 3 − 1 = 2.
:::

:::note Example 23 (invertible operator on R^{3})
Show that T(x, y, z) = (x, x + y, x + y + z) is invertible and find T^{−1}.
T(x, y, z) = 0 ⇒ x = 0, then y = 0, then z = 0. Ker T = {0}, so T is non-singular, hence invertible.
Let T(x, y, z) = (a, b, c): x = a, x + y = b ⇒ y = b − a, x + y + z = c ⇒ z = c − b.
**T^{−1}(a, b, c) = (a, b − a, c − b)**.   Check: T(a, b − a, c − b) = (a, a + b − a, a + b − a + c − b) = (a, b, c).
:::

:::note Example 24 (isomorphism)
Show that T : P_{2}(t) → R^{3}, T(a + bt + ct^{2}) = (a, b, c) is an isomorphism.
T is linear (it maps sums of polynomials to sums of coefficient vectors and multiples to multiples).
Ker T = {0 polynomial}, so T is non-singular; dim P_{2}(t) = 3 = dim R^{3}, so T is also onto and invertible.
Hence **P_{2}(t) and R^{3} are isomorphic**: polynomials of degree ≤ 2 behave exactly like vectors in R^{3}.
:::

# 5.6 Rank and Nullity; Rank-Nullity Theorem

For a linear map F : V → U:

- **Rank of F** = dim(Im F)
- **Nullity of F** = dim(Ker F)

**Rank-Nullity Theorem.** If V is finite-dimensional and F : V → U is linear, then

**dim V = dim(Ker F) + dim(Im F) = nullity(F) + rank(F)**

For a matrix mapping F(X) = AX with A of size m × n, this is **rank(A) + nullity(A) = n** (the number of columns), the same result as in Module 4. The theorem means that every dimension "lost" in the kernel is missing from the image.

:::note Example 25
Let F : R^{4} → R^{3}, F(x, y, s, t) = (x − y + s + t, x + 2s − t, x + y + 3s − 3t). Find a basis and the dimension of (a) the image of F and (b) the kernel of F, and verify the Rank-Nullity theorem.
(a) The images of the standard basis are F(e_{1}) = (1, 1, 1), F(e_{2}) = (−1, 0, 1), F(e_{3}) = (1, 2, 3), F(e_{4}) = (1, −1, −3). They span Im F.
Row-reduce them: R_{2} + R_{1}: (0, 1, 2);  R_{3} − R_{1}: (0, 1, 2);  R_{4} − R_{1}: (0, −2, −4); then R_{3} − R_{2} = 0, R_{4} + 2R_{2} = 0.
**Basis of Im F: {(1, 1, 1), (0, 1, 2)}, rank F = 2.**
(b) Solve F = 0: x − y + s + t = 0, x + 2s − t = 0, x + y + 3s − 3t = 0.
Reducing: x − y + s + t = 0, y + s − 2t = 0 (the third equation becomes 0 = 0). Free variables s, t.
y = −s + 2t, x = y − s − t = −2s + t.
s = 1, t = 0: (−2, −1, 1, 0);  s = 0, t = 1: (1, 2, 0, 1).
**Basis of Ker F: {(−2, −1, 1, 0), (1, 2, 0, 1)}, nullity F = 2.**
Verification: rank + nullity = 2 + 2 = 4 = dim R^{4}.
:::

:::note Example 26
Find the rank and nullity of T : R^{3} → R^{3}, T(x, y, z) = (x + 2y − z, y + z, x + y − 2z).
$$ Matrix A = ⟦1 & 2 & −1; 0 & 1 & 1; 1 & 1 & −2⟧. R_{3} − R_{1}: (0, −1, −1); R_{3} + R_{2}: (0, 0, 0). Rank = 2.
By the Rank-Nullity theorem, nullity = 3 − 2 = 1.
Kernel: y + z = 0, x + 2y − z = 0 ⇒ y = −z, x = 3z ⇒ **Ker T = span{(3, −1, 1)}**.
Check: T(3, −1, 1) = (3 − 2 − 1, −1 + 1, 3 − 1 − 2) = (0, 0, 0).
:::

## 5.6.1 Proof of the Rank-Nullity theorem

Let dim V = n and dim(Ker F) = r. Choose a basis {w_{1}, ..., w_{r}} of Ker F and extend it to a basis {w_{1}, ..., w_{r}, v_{1}, ..., v_{n−r}} of V. We show that **B = {F(v_{1}), ..., F(v_{n−r})} is a basis of Im F**; then dim(Im F) = n − r and the theorem follows.

- **B spans Im F.** Any u ∈ Im F is u = F(v) for some v = a_{1}w_{1} + ... + a_{r}w_{r} + b_{1}v_{1} + ... + b_{n−r}v_{n−r}. Since F(w_{i}) = 0, u = F(v) = b_{1}F(v_{1}) + ... + b_{n−r}F(v_{n−r}).
- **B is linearly independent.** Suppose c_{1}F(v_{1}) + ... + c_{n−r}F(v_{n−r}) = 0. Then F(c_{1}v_{1} + ... + c_{n−r}v_{n−r}) = 0, so c_{1}v_{1} + ... + c_{n−r}v_{n−r} ∈ Ker F and equals some d_{1}w_{1} + ... + d_{r}w_{r}. Then c_{1}v_{1} + ... + c_{n−r}v_{n−r} − d_{1}w_{1} − ... − d_{r}w_{r} = 0, and since the w's and v's form a basis of V, all c_{j} (and d_{i}) are 0.

Hence **dim V = n = r + (n − r) = nullity(F) + rank(F).**

:::note Example 27 (derivative operator)
Verify the Rank-Nullity theorem for D : P_{3}(t) → P_{3}(t), D(p) = p'.
Ker D = constant polynomials = span{1}: nullity 1.
Im D = {b + 2ct + 3dt^{2}} = all polynomials of degree ≤ 2 = span{1, t, t^{2}}: rank 3.
nullity + rank = 1 + 3 = 4 = dim P_{3}(t).
:::

:::note Example 28 (what Rank-Nullity rules out)
(a) Can a linear map F : R^{3} → R^{2} be one-to-one?  rank F ≤ dim R^{2} = 2, so nullity = 3 − rank ≥ 1: Ker F ≠ {0}. **No.**
(b) Can a linear map G : R^{2} → R^{3} be onto?  rank G = 2 − nullity ≤ 2 < 3 = dim R^{3}. **No.**
(c) A linear operator on R^{4} has a 1-dimensional kernel. Its image has dimension 4 − 1 = **3**, so it is neither one-to-one nor onto.
:::

| Situation (F : V → U) | Consequence of Rank-Nullity |
|---|---|
| dim V > dim U | F cannot be one-to-one (kernel is non-zero) |
| dim V < dim U | F cannot be onto |
| dim V = dim U | one-to-one ⇔ onto ⇔ invertible |
| Matrix A of size m × n | rank A + nullity A = n; AX = 0 has non-trivial solutions iff rank A < n |

## 5.6.2 Practice problems (with answers)

:::panel
1. Is F(x, y) = (2x − y, x) linear? Answer: yes (its matrix has the rows (2, −1), (1, 0)).
2. Is F(x, y, z) = (x, y, 1) linear? Answer: no, F(0, 0, 0) ≠ 0.
3. Find the matrix of T(x, y) = (3x − y, x + 2y) relative to the standard basis. Answer: the matrix with the rows (3, −1), (1, 2).
4. Find the linear map F : R^{2} → R^{2} with F(1, 0) = (1, 1) and F(1, 1) = (2, 0). Answer: F(a, b) = (a + b, a − b).
5. Find the inverse of T(x, y) = (2x + y, 3x + 2y). Answer: T^{−1}(s, t) = (2s − t, −3s + 2t).
6. A linear map F : R^{5} → R^{3} is onto. Find its nullity. Answer: rank 3, so nullity = 5 − 3 = 2.
:::

# Quick Revision

:::panel
- F : V → U is linear if F(av + bw) = aF(v) + bF(w). Then F(0) = 0; if F(0) ≠ 0, F is not linear.
- Examples: matrix maps AX, projections, rotations, derivative, integral. Non-examples: translations, squares, products of variables.
- A linear map is fixed by the images of a basis: write v in the basis and apply linearity.
- Ker F = {v : F(v) = 0} ⊂ V and Im F ⊂ U are subspaces. For AX: image = column space, kernel = null space.
- Algebra: F + G, kF, G ∘ F are linear; Hom(V, U) is a vector space of dimension mn; composition is not commutative; [G ∘ F] = [G][F].
- Matrix of T relative to S: columns are [T(u_{j})]_{S}; [T][v] = [T(v)]. Standard basis: columns T(e_{j}). Change of basis: [T]_{S} = P^{−1}AP (same trace and determinant).
- Non-singular: Ker F = {0} ⇔ one-to-one. If dim V = dim U: non-singular ⇔ onto ⇔ invertible (det ≠ 0 for matrices).
- Rank F = dim Im F, nullity F = dim Ker F. Rank-Nullity: dim V = rank + nullity.
:::

# 5.7 Important Exam Questions

:::panel
1. Define a linear transformation. Show that F(x, y) = (x + y, x) is linear and F(x, y) = (x + 1, y + 2) is not.
2. Find the linear map F : R^{2} → R^{2} with F(1, 2) = (2, 3) and F(0, 1) = (1, 4).
3. Define kernel and image of a linear map and show that they are subspaces.
4. If F(x, y, z) = (2x, y + z) and G(x, y, z) = (x − z, y), find F + G and 3F − 2G.
5. Define the composition of linear maps. Find G ∘ F for F(x, y, z) = (y, x + z) and G(s, t) = (2s, t − s).
6. Find the matrix of T(x, y) = (2x + 3y, 4x − 5y) relative to the basis {(1, 2), (2, 5)}.
7. Find the matrix of the derivative operator on P_{2}(t) relative to the basis {1, t, t^{2}}.
8. Define singular and non-singular linear maps. Show that F(x, y) = (x − y, x − 2y) is non-singular and find F^{−1}.
9. State and prove the Rank-Nullity theorem (statement and illustration expected).
10. For F(x, y, s, t) = (x − y + s + t, x + 2s − t, x + y + 3s − 3t), find bases of Im F and Ker F and verify the Rank-Nullity theorem.
:::
