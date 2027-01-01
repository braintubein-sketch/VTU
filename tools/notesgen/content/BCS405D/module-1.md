---
code: BCS405D
subject: Linear Algebra
scheme: VTU 2022 Scheme
module: 1
title: Vector Spaces
syllabus: Introduction, vector spaces, subspaces, linear combinations, linear spans, row space and column space of a matrix, linear dependence and independence, basis and dimension, coordinates. (Texts: Lay, Lay and McDonald, Linear Algebra and its Applications; Strang, Linear Algebra and its Applications) 
---

# 1.1 Vector Spaces

Vectors in the plane can be added and multiplied by numbers. Polynomials, matrices and functions can be added and multiplied by numbers too, and the same rules hold. A **vector space** is any set in which these rules hold. What we prove once for vector spaces is then true for all these examples.

**Definition.** Let K be a field of numbers (here mostly the real numbers R). A non-empty set V is a **vector space over K** if two operations are defined,

- **vector addition:** for u, v in V there is a sum u + v **in V** (closure),
- **scalar multiplication:** for k in K and u in V there is a product ku **in V** (closure),

and these eight axioms hold for all u, v, w in V and a, b in K:

| No. | Axiom |
|---|---|
| A1 | (u + v) + w = u + (v + w) |
| A2 | There is a zero vector 0 with u + 0 = u |
| A3 | For each u there is a vector −u with u + (−u) = 0 |
| A4 | u + v = v + u |
| M1 | a(u + v) = au + av |
| M2 | (a + b)u = au + bu |
| M3 | (ab)u = a(bu) |
| M4 | 1u = u |

**Examples of vector spaces:**

| Space | Elements | Zero vector |
|---|---|---|
| R^{n} | n-tuples (x_{1}, …, x_{n}) | (0, …, 0) |
| M_{m,n} | m × n matrices | Zero matrix |
| P_{n}(t) | Polynomials of degree at most n | Zero polynomial |
| F(X) | All real functions on a set X | The function f = 0 |

**Simple results:** 0u = 0, k0 = 0, (−k)u = −(ku), and ku = 0 only if k = 0 or u = 0.

**Proof of 0u = 0.** 0u = (0 + 0)u = 0u + 0u. Add −(0u) on both sides: 0 = 0u.

:::note Example 1 (An unusual vector space)
**Question.** Let V be the set of all positive real numbers with the operations x ⊕ y = xy and k ⊙ x = x^{k}. Show that V is a vector space over R.

**Solution.** **Closure:** xy > 0 and x^{k} > 0.

A1, A4: multiplication of numbers is associative and commutative.

A2: the "zero vector" is **1**, because x · 1 = x.

A3: the "negative" of x is **1/x**, because x · (1/x) = 1.

M1: k ⊙ (x ⊕ y) = (xy)^{k} = x^{k}y^{k} = (k ⊙ x) ⊕ (k ⊙ y).

M2: (a + b) ⊙ x = x^{a+b} = x^{a}x^{b} = (a ⊙ x) ⊕ (b ⊙ x).

M3: (ab) ⊙ x = x^{ab} = (x^{b})^{a} = a ⊙ (b ⊙ x). M4: 1 ⊙ x = x.

All axioms hold, so V is a **vector space**.
:::

:::note Example 2 (Not a vector space)
**Question.** Let V = R² with the usual addition and k(a, b) = (ka, b). Is it a vector space?

**Solution.** Test M2 with u = (1, 1): (1 + 1)u = (2, 1), but 1u + 1u = (1, 1) + (1, 1) = (2, 2). So M2 does not hold and V is **not** a vector space.
:::

# 1.2 Subspaces

A subset W of a vector space V is a **subspace** if W itself is a vector space with the same operations.

**Theorem (test for a subspace).** W is a subspace of V if and only if

1. the **zero vector** is in W,
2. u, v in W ⇒ **u + v** is in W,
3. u in W, k in K ⇒ **ku** is in W.

Conditions 2 and 3 together: au + bv is in W for all u, v in W and all a, b in K.

**Proof.** If W is a subspace, the three conditions hold because W is closed and has a zero vector. Now let the three conditions hold. Then W is closed. −u = (−1)u is in W by condition 3. All the other axioms are true for all vectors of V, so also for those of W.

**Examples:**

- {0} and V are always subspaces of V.
- The subspaces of R² are {0}, all **lines through the origin**, and R². For R³ add all **planes through the origin**.
- The solutions of a **homogeneous** system Ax = 0 form a subspace, the null space of A.

**Theorem.** The **intersection** U ∩ W of two subspaces is a subspace. The **union** is in general not.

**Proof.** 0 is in U and in W. Let u, v be in U ∩ W. Then au + bv is in U and in W, so in U ∩ W. For the union take the x-axis and the y-axis in R²: (1, 0) + (0, 1) = (1, 1) lies on neither of them.

**Sum of subspaces:** U + W = {u + w : u in U, w in W} is a subspace. If also U ∩ W = {0}, it is a **direct sum** U ⊕ W, and each vector of it can be written as u + w in only one way.

:::fig A subspace must contain the zero vector, all sums and all multiples
type: draw
size: 460 141
arrow 24 75.6 140 75.6 navy
arrow 80 27.6 80 125.6 navy
text 143 72 "x" left bold size=7.2
text 80 129 "y" center bold size=7.2
line 28 39.6 132 111.6 red
circle 80 75.6 2.4 thin fill=navy
text 136 111 "W" left bold size=7.6
arrow 80 75.6 106 93.6 navy
text 98 95 "u" center bold size=7.4
text 80 7 "(a) line through 0: subspace" center bold size=7.2
arrow 180 75.6 290 75.6 navy
arrow 230 27.6 230 125.6 navy
text 293 72 "x" left bold size=7.2
text 230 129 "y" center bold size=7.2
line 184 61.6 286 132.6 red
text 290 125 "W" left bold size=7.6
arrow 230 75.6 230 93.6 navy
text 224 81 "u" right bold size=7.4
arrow 230 75.6 230 111.6 green
text 224 111 "2u" right bold size=7.4
text 230 7 "(b) line not through 0: no subspace" center bold size=7.2
poly 340 51.6 424 39.6 450 91.6 366 103.6 thin fill=blue
circle 395 71.6 2.4 thin fill=navy
text 390 60 "0" center bold size=7.2
arrow 395 71.6 427 68.6 navy
text 429 59 "u" left bold size=7.6
arrow 395 71.6 381 89.6 navy
text 376 92 "v" left bold size=7.6
arrow 395 71.6 413 86.6 red
text 409 73 "u + v" left bold size=7.6
text 396 7 "(c) plane through 0 in R^{3}" center bold size=7.2
:::

:::note Example 3 (Test subsets)
**Question.** Which of these sets are subspaces? (a) W = {(x, y, z) : x + y + z = 0} in R³, (b) {(x, y) : x + 2y = 1} in R², (c) {(x, y) : xy ≥ 0} in R², (d) the symmetric n × n matrices, (e) the matrices with det A = 0 for n = 2.

**Solution.**

(a) 0 + 0 + 0 = 0. If u and v satisfy the equation, then the sum of the components of au + bv is a · 0 + b · 0 = 0. **Subspace.**

(b) (0, 0) does not satisfy it: 0 ≠ 1. **No subspace.**

(c) (2, 1) and (−1, −2) are in the set, but their sum (1, −1) has xy = −1 < 0. **No subspace.**

(d) (aA + bB)^{T} = aA^{T} + bB^{T} = aA + bB. **Subspace.**

(e) diag(1, 0) and diag(0, 1) have the determinant 0, but their sum is I with det I = 1. **No subspace.**
:::

# 1.3 Linear Combinations and Linear Spans

A vector v is a **linear combination** of u_{1}, …, u_{m} if there are scalars with

**v = a_{1}u_{1} + a_{2}u_{2} + … + a_{m}u_{m}**

To test this, write the vectors as **columns** of a matrix and solve the linear system. A solution exists ⇔ v is a linear combination.

The **linear span** of a set S is the set of **all** linear combinations of its vectors: **span(S) = L(S)**. If span(S) = V, S is a **spanning set** of V.

**Theorem.** span(S) is a subspace of V. It is the **smallest** subspace that contains S.

**Proof.** 0 = 0u_{1} is in span(S). The sum of two linear combinations and a multiple of one are linear combinations again. So span(S) is a subspace. If a subspace W contains S, it contains all linear combinations of S. So it contains span(S).

:::note Example 4 (Linear combination)
**Question.** Write v = (−1, 3, −4) as a linear combination of u_{1} = (1, 2, −1) and u_{2} = (3, 1, 2). Is w = (−1, 3, 0) also one?

**Solution.** v = au_{1} + bu_{2} gives a + 3b = −1, 2a + b = 3, −a + 2b = −4.

From the first two: a = 2, b = −1. Third: −2 − 2 = −4, true. So **v = 2u_{1} − u_{2}**.

For w the first two equations are the same, so a = 2, b = −1. Third: −4 ≠ 0. So w is **not** a linear combination of u_{1} and u_{2}.
:::

:::note Example 5 (Condition for the span)
**Question.** For which (a, b, c) is the vector in the span of (1, 2, 3), (0, 1, 2), (−1, 0, 1)? Do the three vectors span R³?

**Solution.** Write them as columns and reduce:

$$ ⟦1 & 0 & −1 && a; 2 & 1 & 0 && b; 3 & 2 & 1 && c⟧ → ⟦1 & 0 & −1 && a; 0 & 1 & 2 && b − 2a; 0 & 2 & 4 && c − 3a⟧ → ⟦1 & 0 & −1 && a; 0 & 1 & 2 && b − 2a; 0 & 0 & 0 && a − 2b + c⟧

There is a solution only if **a − 2b + c = 0**. So the span is a **plane** through the origin, and the vectors do **not** span R³.
:::

# 1.4 Row Space, Column Space and Null Space of a Matrix

Let A be an m × n matrix.

| Space | Definition | Subspace of |
|---|---|---|
| **Row space** rowsp(A) | Span of the rows | R^{n} |
| **Column space** colsp(A) | Span of the columns; all vectors Ax | R^{m} |
| **Null space** null(A) | All x with Ax = 0 | R^{n} |

**How to find a basis** (reduce A to echelon form U):

- Row space: the **non-zero rows of U**. (Row operations do not change the row space.)
- Column space: the columns **of A** (not of U) in which U has a pivot.
- Null space: one vector for each free variable.

**Theorem.** The row space and the column space have the same dimension. It is the **rank** of A. **rank(A) + dim null(A) = n.**

**Proof of the last line.** In the echelon form there are r pivot variables and n − r free variables. Each free variable gives one basis vector of the null space.

**System Ax = b:** it has a solution ⇔ b is in the column space ⇔ rank(A) = rank([A, b]).

:::note Example 6 (Bases of the three spaces)
**Question.** Find bases of the row space, the column space and the null space of A.

$$ A = ⟦1 & −2 & 0 & 3 & −1; 2 & −4 & 1 & 8 & 0; −1 & 2 & 1 & −1 & 3; 1 & −2 & 1 & 5 & 1⟧ → ⟦1 & −2 & 0 & 3 & −1; 0 & 0 & 1 & 2 & 2; 0 & 0 & 0 & 0 & 0; 0 & 0 & 0 & 0 & 0⟧

**Solution.** R_{2} − 2R_{1}, R_{3} + R_{1}, R_{4} − R_{1} all give the row (0, 0, 1, 2, 2). So two rows become 0. The pivots are in the columns 1 and 3, **rank 2**.

Row space: **(1, −2, 0, 3, −1), (0, 0, 1, 2, 2)**.

Column space: columns 1 and 3 of A: **(1, 2, −1, 1), (0, 1, 1, 1)**.

Null space: x_{1} = 2x_{2} − 3x_{4} + x_{5}, x_{3} = −2x_{4} − 2x_{5}. The free variables x_{2}, x_{4}, x_{5} give **(2, 1, 0, 0, 0), (−3, 0, −2, 1, 0), (1, 0, −2, 0, 1)**.

Check: 2 + 3 = 5 = number of columns.
:::

# 1.5 Linear Dependence and Independence

Vectors v_{1}, …, v_{m} are **linearly dependent** if there are scalars, **not all zero**, with

**a_{1}v_{1} + a_{2}v_{2} + … + a_{m}v_{m} = 0**

They are **linearly independent** if this is possible only with a_{1} = a_{2} = … = a_{m} = 0.

**Facts:**

- Vectors are dependent ⇔ one of them is a linear combination of the others.
- Two vectors are dependent ⇔ one is a multiple of the other.
- A set that contains the zero vector is dependent.
- More than n vectors in R^{n} are always dependent.
- n vectors in R^{n} are independent ⇔ the determinant of the matrix formed by them is **not 0**.
- The non-zero rows of an echelon matrix are independent.

**Proof of the first fact.** If v_{1} = c_{2}v_{2} + … + c_{m}v_{m}, then 1v_{1} − c_{2}v_{2} − … − c_{m}v_{m} = 0 with the coefficient 1 ≠ 0. If the sum is 0 and a_{k} ≠ 0, divide by a_{k} and solve for v_{k}.

:::fig Linear dependence and independence seen as arrows
type: draw
size: 460 121.6
arrow 50 41.6 138 90 navy
text 144 79 "v_{1}" left bold size=7.6
arrow 50 41.6 98 68 red
text 94 79 "v_{2}" right bold size=7.6
circle 50 41.6 2 thin fill=navy
line 30 30.6 50 41.6 dash
line 138 90 156 99.6 dash
text 94 7 "(a) dependent: same line" center bold size=7.2
arrow 196 41.6 282 51.9 navy
text 286 52.3 "v_{1}" left bold size=7.6
arrow 196 41.6 217.7 103.6 red
text 213.7 108 "v_{2}" right bold size=7.6
poly 196 41.6 282 51.9 303.7 113.9 217.7 103.6 dash
circle 196 41.6 2 thin fill=navy
text 246 7 "(b) independent: they span a plane" center bold size=7.2
poly 340 41.6 430 51.1 458 115.6 368 106.6 thin fill=blue
arrow 340 41.6 416 49.6 navy
text 416 39 "v_{1}" left bold size=7.6
arrow 340 41.6 364 97.6 navy
text 359 99 "v_{2}" right bold size=7.6
arrow 340 41.6 403.9 85.8 red
text 406.9 87.2 "v_{3}" left bold size=7.6
line 387.1 46.6 403.9 85.8 dash
line 356.8 80.8 403.9 85.8 dash
text 396 7 "(c) dependent: v_{3} in the plane" center bold size=7.2
:::

:::note Example 7 (Test for dependence)
**Question.** Are these vectors dependent? (a) (1, 2, 1), (1, 3, 2), (2, 1, −1); (b) 1 + t, t + t², 1 + t² in P_{2}(t); (c) the functions e^{t} and e^{2t}.

**Solution.**

(a) a + b + 2c = 0, 2a + 3b + c = 0, a + 2b − c = 0. R_{2} − 2R_{1}: b − 3c = 0; R_{3} − R_{1}: b − 3c = 0. So b = 3c, a = −5c. With c = 1: **−5v_{1} + 3v_{2} + v_{3} = 0. Dependent.**

(b) a(1 + t) + b(t + t²) + c(1 + t²) = 0: a + c = 0, a + b = 0, b + c = 0. So c = −a, b = −a, and b + c = −2a = 0. All are 0: **independent**.

(c) ae^{t} + be^{2t} = 0 for all t. t = 0: a + b = 0. Differentiate and put t = 0: a + 2b = 0. So b = 0, a = 0: **independent**.
:::

:::note Example 8 (A proof)
**Question.** Let u, v, w be linearly independent. Show that u + v, v + w, w + u are also independent.

**Solution.** Let a(u + v) + b(v + w) + c(w + u) = 0. Then (a + c)u + (a + b)v + (b + c)w = 0. Because u, v, w are independent, a + c = 0, a + b = 0, b + c = 0. As in the last example, a = b = c = 0. So the three vectors are **independent**.
:::

# 1.6 Basis and Dimension

A set S = {v_{1}, …, v_{n}} is a **basis** of V if

1. S is **linearly independent**, and
2. S **spans** V.

The same in other words: every vector of V can be written as a linear combination of the basis vectors **in exactly one way**.

**Proof.** If v = Σa_{i}v_{i} = Σb_{i}v_{i}, then Σ(a_{i} − b_{i})v_{i} = 0, and the independence gives a_{i} = b_{i}.

**Theorem.** All bases of V have the same number of vectors. This number is the **dimension** dim V.

**Idea of the proof.** If V is spanned by n vectors, any set of more than n vectors is dependent. So a basis with m vectors and one with n vectors give m ≤ n and n ≤ m.

| Space | Standard basis | Dimension |
|---|---|---|
| R^{n} | e_{1}, …, e_{n} | n |
| P_{n}(t) | 1, t, t², …, t^{n} | n + 1 |
| M_{m,n} | Matrices with one entry 1 and all others 0 | mn |
| {0} | Empty set | 0 |
| All polynomials P(t) | 1, t, t², … (infinitely many) | Infinite |

**Theorem.** Let dim V = n.

- Any n + 1 vectors are dependent.
- n independent vectors form a basis. n vectors that span V form a basis.
- Every independent set can be **extended** to a basis. Every spanning set contains a basis.
- For a subspace W: dim W ≤ n, and dim W = n only for W = V.

**Dimension of a sum: dim(U + W) = dim U + dim W − dim(U ∩ W)**

:::note Example 9 (Basis of R³)
**Question.** Show that (1, 1, 1), (1, 1, 0), (1, 0, 0) form a basis of R³.

**Solution.** Three vectors in a space of the dimension 3: it is enough to show independence.

$$ ⟦det 1 & 1 & 1; 1 & 1 & 0; 1 & 0 & 0⟧ = 1 × 0 − 1 × 0 + 1 × (0 − 1) = −1 ≠ 0

They are independent, so they are a **basis**.
:::

:::note Example 10 (Basis and dimension of a span)
**Question.** Find a basis and the dimension of the subspace W of R⁴ spanned by (1, 2, −1, 3), (2, 5, 0, 4), (1, 3, 1, 1), (3, 7, −1, 7). Extend the basis to a basis of R⁴.

**Solution.** Write the vectors as **rows** and reduce:

$$ ⟦1 & 2 & −1 & 3; 2 & 5 & 0 & 4; 1 & 3 & 1 & 1; 3 & 7 & −1 & 7⟧ → ⟦1 & 2 & −1 & 3; 0 & 1 & 2 & −2; 0 & 1 & 2 & −2; 0 & 1 & 2 & −2⟧ → ⟦1 & 2 & −1 & 3; 0 & 1 & 2 & −2; 0 & 0 & 0 & 0; 0 & 0 & 0 & 0⟧

Basis of W: **(1, 2, −1, 3), (0, 1, 2, −2); dim W = 2**.

Add the vectors (0, 0, 1, 0) and (0, 0, 0, 1). The four rows are in echelon form, so they are independent and form a basis of R⁴.
:::

:::note Example 11 (Dimension of a solution space)
**Question.** Find a basis and the dimension of the solution space of x + 2y + z + 3w = 0, 2x + 4y + 3z + 7w = 0, 3x + 6y + 4z + 10w = 0.

**Solution.**

$$ ⟦1 & 2 & 1 & 3; 2 & 4 & 3 & 7; 3 & 6 & 4 & 10⟧ → ⟦1 & 2 & 1 & 3; 0 & 0 & 1 & 1; 0 & 0 & 1 & 1⟧ → ⟦1 & 2 & 0 & 2; 0 & 0 & 1 & 1; 0 & 0 & 0 & 0⟧

x = −2y − 2w, z = −w. Free variables: y and w.

y = 1, w = 0: **(−2, 1, 0, 0)**. y = 0, w = 1: **(−2, 0, −1, 1)**. The **dimension is 2** = 4 − rank.
:::

:::note Example 12 (Sum and intersection)
**Question.** In R³ let U = {(x, y, z) : x + y + z = 0} and W = {(x, y, z) : x = y}. Find the dimensions of U, W, U ∩ W and U + W.

**Solution.** Each is given by one equation: **dim U = 2, dim W = 2**. U ∩ W: x = y and z = −2x, that is, all multiples of (1, 1, −2): **dimension 1**. dim(U + W) = 2 + 2 − 1 = **3**, so U + W = R³. It is not a direct sum, because U ∩ W ≠ {0}.
:::

# 1.7 Coordinates

Let S = {v_{1}, …, v_{n}} be an (ordered) basis of V. Each v in V can be written in one way as v = a_{1}v_{1} + … + a_{n}v_{n}. The numbers a_{1}, …, a_{n} are the **coordinates of v relative to S**:

**[v]_{S} = [a_{1}, a_{2}, …, a_{n}]**

With the coordinates, each n-dimensional vector space over R behaves like R^{n}: [u + v] = [u] + [v], [ku] = k[u]. We say V is **isomorphic** to R^{n}. So questions about polynomials or matrices can be solved with their coordinate vectors.

**Change of basis.** Let P be the matrix whose columns are the vectors of the basis S (written in the standard basis). Then **v = P[v]_{S}** and **[v]_{S} = P^{−1}v**.

:::fig One vector has different coordinates in different bases
type: draw
size: 460 148.8
line 44 25.6 44 134 dash
line 66 25.6 66 134 dash
line 88 25.6 88 134 dash
line 110 25.6 110 134 dash
line 132 25.6 132 134 dash
line 154 25.6 154 134 dash
line 176 25.6 176 134 dash
line 198 25.6 198 134 dash
line 35.2 41.6 206.8 41.6 dash
line 35.2 63.6 206.8 63.6 dash
line 35.2 85.6 206.8 85.6 dash
line 35.2 107.6 206.8 107.6 dash
line 35.2 129.6 206.8 129.6 dash
arrow 110 41.6 132 41.6 navy
text 115 32 "e_{1}" left bold size=7.6
arrow 110 41.6 110 63.6 navy
text 106 53 "e_{2}" right bold size=7.6
arrow 110 41.6 132 107.6 red
text 136 109 "v" left bold size=7.6
text 110 7 "standard basis: v = 1e_{1} + 3e_{2}, [1, 3]" center bold size=7.2
line 343.2 28.4 272.8 98.8 dash
line 316.8 28.4 387.2 98.8 dash
line 365.2 50.4 294.8 120.8 dash
line 294.8 50.4 365.2 120.8 dash
line 387.2 72.4 316.8 142.8 dash
line 272.8 72.4 343.2 142.8 dash
arrow 330 41.6 352 63.6 navy
text 352 48 "b_{1}" left bold size=7.6
arrow 330 41.6 308 63.6 navy
text 310 48 "b_{2}" right bold size=7.6
arrow 330 41.6 352 107.6 red
text 356 109 "v" left bold size=7.6
text 330 7 "basis b_{1} = (1, 1), b_{2} = (−1, 1): v = 2b_{1} + 1b_{2}, [2, 1]" center bold size=7.2
:::

:::note Example 13 (Coordinates in R³)
**Question.** Find the coordinates of v = (5, 3, 1) relative to the basis S = {(1, 1, 1), (1, 1, 0), (1, 0, 0)}.

**Solution.** a + b + c = 5, a + b = 3, a = 1. So a = 1, b = 2, c = 2. **[v]_{S} = [1, 2, 2]**.

Check: (1, 1, 1) + 2(1, 1, 0) + 2(1, 0, 0) = (5, 3, 1).
:::

:::note Example 14 (Coordinates of a polynomial)
**Question.** Find the coordinates of 2 + 3t + t² relative to the basis {1 + t, t + t², 1 + t²} of P_{2}(t).

**Solution.** a(1 + t) + b(t + t²) + c(1 + t²) = 2 + 3t + t² gives a + c = 2, a + b = 3, b + c = 1.

Add all: 2(a + b + c) = 6, so a + b + c = 3. Then b = 1, c = 0, a = 2. **Coordinates: [2, 1, 0]**.
:::

:::note Common mistakes in this module
- Forgetting to test that the zero vector is in W.
- Saying that the union of two subspaces is a subspace.
- Taking the pivot columns of the echelon form for the column space. Take the columns of the matrix A.
- Saying that vectors are independent because the sum with all coefficients 0 is 0. This is always true; it must be the only way.
- Saying that the dimension of P_{n}(t) is n. It is n + 1.
- Showing only independence when the number of vectors is not equal to the dimension.
- Exchanging the order of the coordinates. The order of the basis vectors counts.
:::

# 1.8 Practice (with answers)

:::panel
1. Is {(x, y) : y = x²} a subspace of R²? **Answer:** No ((1, 1) + (1, 1) = (2, 2) is not in it)
2. Is (3, 1) in the span of (1, 1) and (1, −1)? **Answer:** Yes, 2(1, 1) + 1(1, −1)
3. For which k are (1, 2) and (3, k) dependent? **Answer:** k = 6
4. Find the dimension of the space of 2 × 3 matrices. **Answer:** 6
5. Find the dimension of the symmetric 3 × 3 matrices. **Answer:** 6
6. A is 5 × 7 with rank 3. Find dim null(A). **Answer:** 4
7. U and W are planes through the origin in R³, U ≠ W. Find dim(U ∩ W). **Answer:** 1
8. Find the coordinates of (4, 2) relative to {(1, 1), (1, −1)}. **Answer:** [3, 1]
9. Are 1, t, t², 1 + t dependent? **Answer:** Yes
10. What is the zero vector of the space x ⊕ y = xy on the positive numbers? **Answer:** 1
:::

# Quick Revision

:::panel
- Vector space: closed under addition and scalar multiplication, 8 axioms.
- Subspace test: 0 in W; u + v in W; ku in W.
- Intersection of subspaces is a subspace, the union is not.
- Span: all linear combinations; the smallest subspace that contains the set.
- Row space: non-zero rows of the echelon form. Column space: pivot columns of A.
- rank(A) + dim null(A) = number of columns.
- Independent: the sum is 0 only with all coefficients 0. Square case: determinant ≠ 0.
- Basis: independent and spanning. Dimension: number of basis vectors.
- dim(U + W) = dim U + dim W − dim(U ∩ W).
- Coordinates: [v] = P^{−1}v, P with the basis vectors as columns.
:::

# 1.9 Important Exam Questions

:::panel
1. Define a vector space. Show that a given set with given operations is a vector space.
2. State and prove the test for a subspace. Which of the given sets are subspaces?
3. Show that the intersection of two subspaces is a subspace. Is the union a subspace?
4. Define linear combination and linear span. Show that the span of a set is a subspace.
5. Write a given vector as a linear combination of other given vectors.
6. Find bases of the row space, the column space and the null space of a given matrix.
7. Define linear dependence and independence. Test given vectors, polynomials or functions.
8. If u, v, w are independent, show that u + v, v + w, w + u are independent.
9. Define basis and dimension. Find a basis and the dimension of the subspace spanned by given vectors.
10. Find the dimension of the solution space of a homogeneous system.
11. Define the coordinates of a vector relative to a basis and find them for a given vector or polynomial.
:::
