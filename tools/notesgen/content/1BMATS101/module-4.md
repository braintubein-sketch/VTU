---
code: 1BMATS101
subject: Calculus and Linear Algebra
scheme: VTU 2025 Scheme
module: 4
title: Vector Spaces
syllabus: Vector spaces: definition and examples, subspace: definition and examples. Linear combinations, linear span, linearly independent and dependent sets, basis and dimension, row space and column space of a matrix, coordinate vector, inner products and orthogonality. (Textbook 3: Seymour Lipschutz and Marc Lipson, Linear Algebra, Schaum's Outline Series: Ch. 4: 4.1-4.9 and 4.11)
---

# 4.1 Vector Spaces

## 4.1.1 Definition

Let K be a field of scalars (for us, the real numbers R). A non-empty set V is called a **vector space over K** if two operations are defined on it:

- **Vector addition:** for any u, v in V, the sum u + v is in V.
- **Scalar multiplication:** for any u in V and any scalar k in K, the product ku is in V.

and the following **axioms** hold for all u, v, w in V and all scalars a, b in K:

| Axiom | Statement |
|---|---|
| [A1] Associativity of addition | (u + v) + w = u + (v + w) |
| [A2] Zero vector | There is a vector 0 in V with u + 0 = u for every u |
| [A3] Negatives | For each u there is a vector −u in V with u + (−u) = 0 |
| [A4] Commutativity of addition | u + v = v + u |
| [M1] Distributivity over vector addition | k(u + v) = ku + kv |
| [M2] Distributivity over scalar addition | (a + b)u = au + bu |
| [M3] Associativity of scalar multiplication | (ab)u = a(bu) |
| [M4] Unit scalar | 1u = u |

The elements of V are called **vectors**, even when they are polynomials, matrices or functions. Consequences of the axioms: k0 = 0, 0u = 0, (−1)u = −u, and if ku = 0 then k = 0 or u = 0.

## 4.1.2 Examples of vector spaces

:::fig Standard examples of vector spaces
type: cards
cols: 3
Space of n-tuples | (a1, ..., an); componentwise operations | blue
Polynomial space | polynomials of degree at most n | cream
Matrix space | all m × n real matrices | pink
Function space F(X) | all real functions on a set X; (f + g)(x) = f(x) + g(x) | green
Space C[a, b] | continuous functions on [a, b] | lav
Zero space {0} | the vector space with only the zero vector | grey
:::

- **R^{n}:** the set of all n-tuples u = (a_{1}, a_{2}, ..., a_{n}) of real numbers, with u + v = (a_{1} + b_{1}, ..., a_{n} + b_{n}) and ku = (ka_{1}, ..., ka_{n}). The zero vector is (0, 0, ..., 0).
- **P_{n}(t):** all polynomials a_{0} + a_{1}t + ... + a_{n}t^{n} of degree at most n, with the usual addition of polynomials and multiplication by constants. The zero vector is the zero polynomial.
- **M_{m,n}:** all m × n matrices with matrix addition and scalar multiplication. The zero vector is the zero matrix.
- **F(X):** all functions from a set X to R, with (f + g)(x) = f(x) + g(x) and (kf)(x) = k f(x). The zero vector is the function that is 0 everywhere.

**Non-examples:**

- V = {(x, y) : x ≥ 0} with the usual operations is **not** a vector space: (1, 0) is in V but (−1)(1, 0) = (−1, 0) is not (closure under scalar multiplication fails).
- The set of polynomials of degree **exactly** n is **not** a vector space: (t^{n} + 1) + (−t^{n}) = 1 has degree 0, and there is no zero polynomial of degree n.

# 4.2 Subspaces

A non-empty subset W of a vector space V is a **subspace** of V if W is itself a vector space under the same operations of V.

**Subspace test.** W is a subspace of V if and only if:

1. The zero vector 0 belongs to W.
2. For every u, v in W, **u + v is in W** (closed under addition).
3. For every u in W and every scalar k, **ku is in W** (closed under scalar multiplication).

Conditions 2 and 3 can be combined: **au + bv ∈ W for all u, v ∈ W and all scalars a, b.**

:::fig Testing whether W is a subspace
type: flow
Contains 0? | if not, W is not a subspace | blue
Closed under addition? | u, v ∈ W gives u + v ∈ W | cream
Closed under scalars? | ku ∈ W for every k | green
Subspace | all three hold | pink
:::

:::note Example 1
Show that W = {(a, b, c) : a + b + c = 0} is a subspace of R^{3}.
(i) 0 = (0, 0, 0): 0 + 0 + 0 = 0, so 0 ∈ W.
(ii) If u = (a, b, c), v = (a', b', c') ∈ W, then a + b + c = 0 and a' + b' + c' = 0, so u + v = (a + a', b + b', c + c') has sum (a + b + c) + (a' + b' + c') = 0. Hence u + v ∈ W.
(iii) ku = (ka, kb, kc) has sum k(a + b + c) = 0, so ku ∈ W.
Hence W is a subspace (a plane through the origin).
:::

:::note Example 2 (not subspaces)
(a) W = {(a, b, c) : a + b + c = 1} is not a subspace: 0 + 0 + 0 ≠ 1, so 0 ∉ W.
(b) W = {(a, b, c) : a ≥ 0} is not a subspace: (1, 0, 0) ∈ W but (−1)(1, 0, 0) = (−1, 0, 0) ∉ W.
(c) W = {(a, b, c) : a^{2} = b^{2}} is not a subspace: (1, 1, 0) and (1, −1, 0) are in W, but their sum (2, 0, 0) has a^{2} = 4 ≠ 0 = b^{2}.
:::

:::note Example 3 (important subspaces)
(a) The **solution set of a homogeneous system** AX = 0 in n unknowns is a subspace of R^{n} (the **null space** of A): A0 = 0, and if AU = 0 and AV = 0 then A(aU + bV) = aAU + bAV = 0.
(b) The solution set of a non-homogeneous system AX = B (B ≠ 0) is **not** a subspace, since A0 = 0 ≠ B.
(c) The set of **symmetric** n × n matrices is a subspace of M_{n,n}: (A + B)^{T} = A + B and (kA)^{T} = kA when A^{T} = A and B^{T} = B.
(d) The **intersection** of two subspaces is a subspace; their **union** is in general not a subspace.
:::

:::note Example 4 (polynomial and matrix subspaces)
(a) W = {p ∈ P_{2}(t) : p(1) = 0} is a subspace of P_{2}(t): the zero polynomial has p(1) = 0, and if p(1) = q(1) = 0 then (ap + bq)(1) = 0.
Writing p = a + bt + ct^{2} with a + b + c = 0: p = b(t − 1) + c(t^{2} − 1), so W = span{t − 1, t^{2} − 1} and dim W = 2.
$$ (b) The 2 × 2 symmetric matrices ⟦a & b; b & c⟧ form a subspace of M_{2,2} with basis ⟦1 & 0; 0 & 0⟧, ⟦0 & 1; 1 & 0⟧, ⟦0 & 0; 0 & 1⟧, so its dimension is 3.
:::

**Theorem.** The intersection of two subspaces U and W of V is a subspace of V.
*Proof:* 0 ∈ U and 0 ∈ W, so 0 ∈ U ∩ W. If u, v ∈ U ∩ W, then au + bv ∈ U (U is a subspace) and au + bv ∈ W (W is a subspace), so au + bv ∈ U ∩ W.
(The union is usually not a subspace: the x-axis and the y-axis in R^{2} are subspaces, but (1, 0) + (0, 1) = (1, 1) lies on neither.)

# 4.3 Linear Combinations

A vector v in V is a **linear combination** of the vectors u_{1}, u_{2}, ..., u_{m} in V if there are scalars a_{1}, a_{2}, ..., a_{m} such that

**v = a_{1}u_{1} + a_{2}u_{2} + ... + a_{m}u_{m}**

To decide whether v is a linear combination, write this vector equation as a **system of linear equations** in the unknowns a_{i} and check whether it is consistent (Module 3).

:::note Example 5
Express v = (1, −2, 5) in R^{3} as a linear combination of u_{1} = (1, 1, 1), u_{2} = (1, 2, 3), u_{3} = (2, −1, 1).
Set v = xu_{1} + yu_{2} + zu_{3}: x + y + 2z = 1, x + 2y − z = −2, x + 3y + z = 5.
Eq.2 − Eq.1: y − 3z = −3;  Eq.3 − Eq.1: 2y − z = 4
From the first, y = 3z − 3; substituting, 2(3z − 3) − z = 4 ⇒ z = 2, y = 3, and x = 1 − 3 − 4 = −6.
**v = −6u_{1} + 3u_{2} + 2u_{3}.**   Check: (−6 + 3 + 4, −6 + 6 − 2, −6 + 9 + 2) = (1, −2, 5).
:::

:::note Example 6 (not a linear combination)
Is v = (2, −5, 3) a linear combination of u_{1} = (1, −3, 2), u_{2} = (2, −4, −1), u_{3} = (1, −5, 7)?
x + 2y + z = 2, −3x − 4y − 5z = −5, 2x − y + 7z = 3
Eq.2 + 3 Eq.1: 2y − 2z = 1 ⇒ y − z = 1/2;   Eq.3 − 2 Eq.1: −5y + 5z = −1 ⇒ y − z = 1/5
These contradict each other, so the system is inconsistent: **v is not a linear combination** of u_{1}, u_{2}, u_{3}.
:::

# 4.4 Linear Span

The **span** of a set S = {u_{1}, ..., u_{m}}, written **span(S)**, is the set of **all linear combinations** of the vectors of S. span(S) is always a **subspace** of V (the smallest subspace containing S). We say S **spans** (generates) V if span(S) = V, i.e. every vector of V is a linear combination of the vectors of S.

**Examples:**

- e_{1} = (1, 0, 0), e_{2} = (0, 1, 0), e_{3} = (0, 0, 1) span R^{3}: (a, b, c) = ae_{1} + be_{2} + ce_{3}.
- 1, t, t^{2} span P_{2}(t): every polynomial a + bt + ct^{2} is a combination of them.
- The span of a single non-zero vector in R^{3} is a **line** through the origin; the span of two non-parallel vectors is a **plane** through the origin.

:::note Example 7
Show that u_{1} = (1, 1, 1), u_{2} = (1, 1, 0), u_{3} = (1, 0, 0) span R^{3}.
We need scalars x, y, z with (a, b, c) = x(1, 1, 1) + y(1, 1, 0) + z(1, 0, 0), i.e.
x + y + z = a, x + y = b, x = c ⇒ x = c, y = b − c, z = a − b.
Since a solution exists for every (a, b, c): **(a, b, c) = c u_{1} + (b − c) u_{2} + (a − b) u_{3}**, so the vectors span R^{3}.
:::

# 4.5 Linear Dependence and Independence

Vectors v_{1}, v_{2}, ..., v_{m} are **linearly dependent** if there are scalars a_{1}, ..., a_{m}, **not all zero**, such that

**a_{1}v_{1} + a_{2}v_{2} + ... + a_{m}v_{m} = 0**

Otherwise (the only solution is a_{1} = ... = a_{m} = 0) they are **linearly independent**.

| Fact | Consequence |
|---|---|
| A set containing the zero vector | is always linearly dependent |
| Two vectors | are dependent if and only if one is a multiple of the other |
| More than n vectors in R^{n} | are always linearly dependent |
| n vectors in R^{n} | are independent if and only if the determinant of the matrix they form is non-zero |
| Vectors as rows of a matrix | are independent if and only if the rank equals the number of vectors |
| Non-zero rows of an echelon matrix | are linearly independent |

:::note Example 8
Determine whether u = (1, 1, 0), v = (1, 3, 2), w = (4, 9, 5) are linearly dependent. If so, find a relation.
$$ ⟦det 1 & 1 & 0; 1 & 3 & 2; 4 & 9 & 5⟧ = 1(15 − 18) − 1(5 − 8) + 0 = −3 + 3 = 0 ⇒ **dependent**.
Solve au + bv + cw = 0: a + b + 4c = 0, a + 3b + 9c = 0, 2b + 5c = 0.
b = −5c/2, a = −b − 4c = −3c/2. Taking c = −2: a = 3, b = 5.
**Relation: 3u + 5v − 2w = 0.**   Check: (3 + 5 − 8, 3 + 15 − 18, 0 + 10 − 10) = (0, 0, 0).
:::

:::note Example 9
Show that (1, 2, 1), (2, 1, 0), (1, −1, 2) are linearly independent.
$$ ⟦det 1 & 2 & 1; 2 & 1 & 0; 1 & −1 & 2⟧ = 1(2 − 0) − 2(4 − 0) + 1(−2 − 1) = 2 − 8 − 3 = −9 ≠ 0 ⇒ **independent**.
:::

# 4.6 Basis and Dimension

A set S = {u_{1}, ..., u_{n}} is a **basis** of V if (i) S is **linearly independent** and (ii) S **spans** V. Every basis of V has the **same number** of vectors; this number is the **dimension** of V, written **dim V**.

| Vector space | Standard basis | Dimension |
|---|---|---|
| R^{n} | e_{1} = (1, 0, ..., 0), ..., e_{n} = (0, ..., 0, 1) | n |
| P_{n}(t) | 1, t, t^{2}, ..., t^{n} | n + 1 |
| M_{2,2} | E_{11}, E_{12}, E_{21}, E_{22} (a single 1, rest 0) | 4 |
| M_{m,n} | the mn matrices E_{ij} | mn |
| {0} | empty set | 0 |

**Key theorems** (V of dimension n): any n + 1 or more vectors are dependent; any n linearly independent vectors form a basis; any n vectors that span V form a basis; any independent set can be extended to a basis; every subspace W has dim W ≤ n.

:::note Example 10
Show that {(1, 1, 1), (1, 2, 3), (2, −1, 1)} is a basis of R^{3}.
$$ ⟦det 1 & 1 & 1; 1 & 2 & 3; 2 & −1 & 1⟧ = 1(2 + 3) − 1(1 − 6) + 1(−1 − 4) = 5 + 5 − 5 = 5 ≠ 0
The three vectors are independent, and 3 independent vectors in the 3-dimensional space R^{3} form a **basis**.
:::

:::note Example 11
Find a basis and the dimension of W = {(a, b, c) : a + b + c = 0}.
a = −b − c, so (a, b, c) = (−b − c, b, c) = b(−1, 1, 0) + c(−1, 0, 1).
(−1, 1, 0) and (−1, 0, 1) span W and are not multiples of each other (independent).
**Basis {(−1, 1, 0), (−1, 0, 1)}, dim W = 2** (a plane through the origin).
:::

:::note Example 12
Find a basis and the dimension of the subspace of R^{4} spanned by u_{1} = (1, 2, −1, 3), u_{2} = (2, 4, 1, −2), u_{3} = (3, 6, 3, −7).
Rows of a matrix: R_{2} → R_{2} − 2R_{1}: (0, 0, 3, −8);  R_{3} → R_{3} − 3R_{1}: (0, 0, 6, −16)
R_{3} → R_{3} − 2R_{2}: (0, 0, 0, 0)
**Basis {(1, 2, −1, 3), (0, 0, 3, −8)}, dimension 2.**
:::

:::note Example 13 (dependence of polynomials)
Are p_{1} = 1 + t, p_{2} = t + t^{2}, p_{3} = 1 + 2t + t^{2} linearly dependent in P_{2}(t)?
p_{1} + p_{2} = 1 + 2t + t^{2} = p_{3}, so **p_{1} + p_{2} − p_{3} = 0**: they are **dependent** (and span only a 2-dimensional subspace).
:::

:::note Example 14 (extending to a basis)
Extend {(1, 1, 1), (1, 2, 3)} to a basis of R^{3}.
The two vectors are independent (not multiples). Try adding e_{1} = (1, 0, 0):
$$ ⟦det 1 & 1 & 1; 1 & 2 & 3; 1 & 0 & 0⟧ = 1(0 − 0) − 1(0 − 3) + 1(0 − 2) = 3 − 2 = 1 ≠ 0
So **{(1, 1, 1), (1, 2, 3), (1, 0, 0)} is a basis** of R^{3}.
:::

# 4.7 Row Space and Column Space of a Matrix

For an m × n matrix A:

- The **row space** of A is the subspace of R^{n} spanned by its rows.
- The **column space** of A is the subspace of R^{m} spanned by its columns.
- The **null space** of A is the set of solutions of AX = 0 (a subspace of R^{n}); its dimension is the **nullity** of A.

**Results:** row-equivalent matrices have the **same row space**; the non-zero rows of an echelon form of A are a **basis of the row space**; the columns of A in the positions of the **pivot columns** of its echelon form are a **basis of the column space**; and

**dim(row space) = dim(column space) = rank of A**,   **rank A + nullity A = n** (number of columns).

:::note Example 15
$$ Find bases of the row space and column space of A = ⟦1 & 2 & 0 & −1; 2 & 6 & −3 & −3; 3 & 10 & −6 & −5⟧, and the rank and nullity.
R_{2} → R_{2} − 2R_{1}: (0, 2, −3, −1);  R_{3} → R_{3} − 3R_{1}: (0, 4, −6, −2);  R_{3} → R_{3} − 2R_{2}: (0, 0, 0, 0)
Echelon form has pivots in columns 1 and 2. Rank = 2, nullity = 4 − 2 = 2.
**Row space basis:** (1, 2, 0, −1), (0, 2, −3, −1).
**Column space basis:** columns 1 and 2 of A: (1, 2, 3)^{T}, (2, 6, 10)^{T}.
:::

:::note Example 16 (null space)
$$ Find a basis of the null space of A = ⟦1 & 2 & 0 & −1; 2 & 6 & −3 & −3; 3 & 10 & −6 & −5⟧ (the matrix of Example 15).
Echelon form: x + 2y − w = 0 and 2y − 3z − w = 0 (unknowns x, y, z, w). Free variables z, w.
y = (3z + w)/2, x = −2y + w = −3z.
z = 2, w = 0: (−6, 3, 2, 0);  z = 0, w = 2: (0, 1, 0, 2)
**Null space basis: {(−6, 3, 2, 0), (0, 1, 0, 2)}, nullity 2.**  Rank 2 + nullity 2 = 4 columns.
Check: A(−6, 3, 2, 0)^{T} = (−6 + 6, −12 + 18 − 6, −18 + 30 − 12) = (0, 0, 0).
:::

# 4.8 Coordinate Vector

If S = {u_{1}, ..., u_{n}} is a basis of V, every vector v in V can be written **uniquely** as v = a_{1}u_{1} + ... + a_{n}u_{n}. The scalars form the **coordinate vector of v relative to S**:

**[v]_{S} = (a_{1}, a_{2}, ..., a_{n})**

The coordinates depend on the basis and on the **order** of its vectors. Relative to the standard basis of R^{n}, the coordinate vector of v is v itself.

:::note Example 17
Find the coordinate vector of v = (4, −3, 2) relative to the basis S = {(1, 1, 1), (1, 1, 0), (1, 0, 0)}.
From Example 7, (a, b, c) = c u_{1} + (b − c) u_{2} + (a − b) u_{3}, with a = 4, b = −3, c = 2:
**[v]_{S} = (2, −5, 7)**.   Check: 2(1, 1, 1) − 5(1, 1, 0) + 7(1, 0, 0) = (4, −3, 2).
:::

:::note Example 18 (polynomials)
Find the coordinate vector of p(t) = 2t^{2} − 5t + 6 relative to the basis {1, t − 1, (t − 1)^{2}} of P_{2}(t).
p = a + b(t − 1) + c(t − 1)^{2} = ct^{2} + (b − 2c)t + (a − b + c)
Comparing coefficients: c = 2; b − 2c = −5 ⇒ b = −1; a − b + c = 6 ⇒ a = 3.
**[p] = (3, −1, 2)**.   Check: p(1) = 2 − 5 + 6 = 3 = a.
:::

# 4.9 Inner Products and Orthogonality

## 4.9.1 Inner product

An **inner product** on a real vector space V assigns to each pair u, v a real number ⟨u, v⟩ such that, for all u, v, w and scalars a, b:

- **Linearity:** ⟨au + bv, w⟩ = a⟨u, w⟩ + b⟨v, w⟩
- **Symmetry:** ⟨u, v⟩ = ⟨v, u⟩
- **Positivity:** ⟨u, u⟩ ≥ 0, and ⟨u, u⟩ = 0 only when u = 0

| Space | Standard inner product |
|---|---|
| R^{n} | dot product u · v = a_{1}b_{1} + a_{2}b_{2} + ... + a_{n}b_{n} |
| C[a, b] (continuous functions) | ⟨f, g⟩ = ∫ f(t) g(t) dt from a to b |
| M_{m,n} | ⟨A, B⟩ = trace(B^{T}A) (sum of products of corresponding entries) |

From an inner product we define the **norm (length)** ‖v‖ = √⟨v, v⟩, a **unit vector** (‖v‖ = 1; v/‖v‖ normalises v), the **distance** d(u, v) = ‖u − v‖, and the **angle** θ between non-zero vectors by **cos θ = ⟨u, v⟩ / (‖u‖ ‖v‖)**. This is valid because of the **Cauchy-Schwarz inequality** |⟨u, v⟩| ≤ ‖u‖ ‖v‖.

:::note Example 19
For u = (1, 1, 0) and v = (1, 0, 1) in R^{3}, find ‖u‖, ‖v‖ and the angle between them.
u · v = 1 + 0 + 0 = 1,  ‖u‖ = ‖v‖ = √2
cos θ = 1/(√2 · √2) = 1/2 ⇒ **θ = 60°**
:::

:::note Example 20 (function space)
In C[0, 1] with ⟨f, g⟩ = ∫ f(t)g(t) dt from 0 to 1, find ⟨f, g⟩ and ‖f‖ for f(t) = t, g(t) = t^{2}.
⟨f, g⟩ = ∫ t^{3} dt = 1/4;   ‖f‖^{2} = ∫ t^{2} dt = 1/3 ⇒ ‖f‖ = 1/√3
:::

:::note Example 21 (a weighted inner product)
Show that ⟨u, v⟩ = 2x_{1}y_{1} + 3x_{2}y_{2}, for u = (x_{1}, x_{2}) and v = (y_{1}, y_{2}), is an inner product on R^{2}.
Linearity: ⟨au + bw, v⟩ = 2(ax_{1} + bz_{1})y_{1} + 3(ax_{2} + bz_{2})y_{2} = a⟨u, v⟩ + b⟨w, v⟩ (w = (z_{1}, z_{2})).
Symmetry: 2x_{1}y_{1} + 3x_{2}y_{2} = 2y_{1}x_{1} + 3y_{2}x_{2} = ⟨v, u⟩.
Positivity: ⟨u, u⟩ = 2x_{1}^{2} + 3x_{2}^{2} ≥ 0, and it is 0 only when x_{1} = x_{2} = 0.
Hence it is an inner product. (With it, ‖(1, 1)‖ = √5, not √2: the norm depends on the inner product.)
:::

:::note Example 22 (Cauchy-Schwarz and distance)
For u = (1, 2, 2) and v = (3, 0, 4), verify the Cauchy-Schwarz inequality and find d(u, v).
u · v = 3 + 0 + 8 = 11;  ‖u‖ = √(1 + 4 + 4) = 3;  ‖v‖ = √(9 + 0 + 16) = 5
|u · v| = 11 ≤ ‖u‖ ‖v‖ = 15, so the inequality holds.
d(u, v) = ‖u − v‖ = ‖(−2, 2, −2)‖ = √12 = **2√3**
:::

## 4.9.2 Orthogonality

Vectors u and v are **orthogonal** if **⟨u, v⟩ = 0**. A set of vectors is **orthogonal** if every pair of distinct vectors in it is orthogonal, and **orthonormal** if, in addition, every vector has norm 1.

- An orthogonal set of **non-zero** vectors is **linearly independent**.
- If S = {u_{1}, ..., u_{n}} is an **orthogonal basis**, the coordinates of v are found without solving equations: **v = Σ (⟨v, u_{i}⟩ / ⟨u_{i}, u_{i}⟩) u_{i}** (the Fourier coefficients).
- **Gram-Schmidt process:** turns any basis v_{1}, v_{2}, ... into an orthogonal basis: u_{1} = v_{1}, u_{2} = v_{2} − (⟨v_{2}, u_{1}⟩/⟨u_{1}, u_{1}⟩) u_{1}, and so on; dividing each by its norm gives an orthonormal basis.

:::note Example 23 (orthogonal basis and coordinates)
Show that S = {(1, 1, 1), (1, −2, 1), (1, 0, −1)} is an orthogonal basis of R^{3}, and write v = (1, 3, 5) in terms of S.
Dot products: (1)(1) + (1)(−2) + (1)(1) = 0;  1 + 0 − 1 = 0;  1 + 0 − 1 = 0 ⇒ orthogonal, hence independent, hence a basis.
a_{1} = v · u_{1}/u_{1} · u_{1} = (1 + 3 + 5)/3 = 3
a_{2} = v · u_{2}/u_{2} · u_{2} = (1 − 6 + 5)/6 = 0
a_{3} = v · u_{3}/u_{3} · u_{3} = (1 − 5)/2 = −2
**v = 3u_{1} + 0u_{2} − 2u_{3}**.   Check: 3(1, 1, 1) − 2(1, 0, −1) = (1, 3, 5).
:::

:::note Example 24 (Gram-Schmidt)
Apply Gram-Schmidt to v_{1} = (1, 1, 1), v_{2} = (0, 1, 1).
u_{1} = v_{1} = (1, 1, 1)
u_{2} = v_{2} − (v_{2} · u_{1}/u_{1} · u_{1}) u_{1} = (0, 1, 1) − (2/3)(1, 1, 1) = (−2/3, 1/3, 1/3); scale by 3: (−2, 1, 1)
Check: u_{1} · u_{2} = −2 + 1 + 1 = 0. Orthonormal basis: (1, 1, 1)/√3, (−2, 1, 1)/√6.
:::

:::note Example 25 (Gram-Schmidt with three vectors)
Find an orthonormal basis of R^{3} from v_{1} = (1, 1, 0), v_{2} = (1, 0, 1), v_{3} = (0, 1, 1).
u_{1} = v_{1} = (1, 1, 0)
u_{2} = v_{2} − (v_{2}·u_{1}/u_{1}·u_{1}) u_{1} = (1, 0, 1) − (1/2)(1, 1, 0) = (1/2, −1/2, 1); scale by 2: u_{2} = (1, −1, 2)
u_{3} = v_{3} − (v_{3}·u_{1}/u_{1}·u_{1}) u_{1} − (v_{3}·u_{2}/u_{2}·u_{2}) u_{2} = (0, 1, 1) − (1/2)(1, 1, 0) − (1/6)(1, −1, 2)
= (−1/2 − 1/6, 1 − 1/2 + 1/6, 1 − 1/3) = (−2/3, 2/3, 2/3); scale: u_{3} = (−1, 1, 1)
Check: u_{1}·u_{2} = 1 − 1 + 0 = 0, u_{1}·u_{3} = −1 + 1 + 0 = 0, u_{2}·u_{3} = −1 − 1 + 2 = 0.
**Orthonormal basis: (1, 1, 0)/√2, (1, −1, 2)/√6, (−1, 1, 1)/√3.**
:::

## 4.9.3 Practice problems (with answers)

:::panel
1. Is W = {(a, b, c) : a = 2b} a subspace of R^{3}? Answer: yes; basis {(2, 1, 0), (0, 0, 1)}, dim 2.
2. Is W = {(a, b) : ab = 0} a subspace of R^{2}? Answer: no; (1, 0) + (0, 1) = (1, 1) ∉ W.
3. Write (3, 7, −4) as a combination of (1, 2, 3), (2, 3, 7), (3, 5, 6). Answer: 2(1, 2, 3) − 4(2, 3, 7) + 3(3, 5, 6).
4. Are (1, 2, 3), (4, 5, 6), (7, 8, 9) independent? Answer: no; the determinant is 0 and (1, 2, 3) − 2(4, 5, 6) + (7, 8, 9) = 0.
5. Find the dimension of the space spanned by (1, 0, 1), (0, 1, 1), (1, 1, 2). Answer: 2.
6. Find the coordinates of (5, 6) relative to the basis {(1, 1), (1, −1)}. Answer: (11/2, −1/2).
7. Are (1, 2) and (2, −1) orthogonal? Normalise them. Answer: yes; (1, 2)/√5 and (2, −1)/√5.
:::

# Quick Revision

:::panel
- Vector space: closed under addition and scalar multiplication + 8 axioms (A1-A4, M1-M4). Examples: R^{n}, P_{n}(t), M_{m,n}, F(X), C[a, b].
- Subspace test: 0 ∈ W, closed under + and scalar multiplication (au + bv ∈ W). Null space of A is a subspace; solutions of AX = B (B ≠ 0) are not.
- Linear combination: v = Σ a_{i}u_{i}; decide by solving a linear system. Span(S) = all combinations; always a subspace.
- Dependent if Σ a_{i}v_{i} = 0 with some a_{i} ≠ 0. n vectors in R^{n} independent iff det ≠ 0; more than n vectors in R^{n} are dependent.
- Basis = independent + spanning. dim R^{n} = n, dim P_{n} = n + 1, dim M_{m,n} = mn.
- Row space basis: non-zero rows of echelon form. Column space basis: pivot columns of A. dim row space = dim column space = rank; rank + nullity = n.
- Coordinates [v]_{S}: unique coefficients relative to an ordered basis.
- Inner product: linear, symmetric, positive. ‖v‖ = √⟨v, v⟩; cos θ = ⟨u, v⟩/(‖u‖‖v‖). Orthogonal: ⟨u, v⟩ = 0. Orthogonal basis coefficients ⟨v, u_{i}⟩/⟨u_{i}, u_{i}⟩. Gram-Schmidt orthogonalises a basis.
:::

# 4.10 Important Exam Questions

:::panel
1. Define a vector space. Show that the set of all 2 × 2 real matrices is a vector space.
2. Define a subspace. Show that W = {(a, b, c) : a + b + c = 0} is a subspace of R^{3}. Is {(a, b, c) : a + b + c = 1} a subspace?
3. Show that the solution set of a homogeneous system AX = 0 is a subspace of R^{n}.
4. Express v = (1, −2, 5) as a linear combination of (1, 1, 1), (1, 2, 3), (2, −1, 1).
5. Show that (1, 1, 1), (1, 1, 0), (1, 0, 0) span R^{3}.
6. Determine whether (1, 1, 0), (1, 3, 2), (4, 9, 5) are linearly dependent; if so, find the relation.
7. Define basis and dimension. Show that {(1, 1, 1), (1, 2, 3), (2, −1, 1)} is a basis of R^{3}.
8. Find a basis and the dimension of the subspace spanned by (1, 2, −1, 3), (2, 4, 1, −2), (3, 6, 3, −7).
9. Find bases for the row space and column space of [rows (1, 2, 0, −1), (2, 6, −3, −3), (3, 10, −6, −5)].
10. Find the coordinate vector of (4, −3, 2) relative to the basis {(1, 1, 1), (1, 1, 0), (1, 0, 0)}.
11. Define an inner product and orthogonality. Show that {(1, 1, 1), (1, −2, 1), (1, 0, −1)} is an orthogonal basis and express (1, 3, 5) in terms of it.
12. Apply the Gram-Schmidt process to (1, 1, 1) and (0, 1, 1).
:::
