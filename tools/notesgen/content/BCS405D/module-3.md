---
code: BCS405D
subject: Linear Algebra
scheme: VTU 2022 Scheme
module: 3
title: Eigenvalues and Eigenvectors
syllabus: Introduction, polynomials of matrices, applications of Cayley-Hamilton theorem, eigen spaces of a linear transformation, characteristic and minimal polynomials of block matrices, Jordan canonical form. (Texts: Lay, Lay and McDonald, Linear Algebra and its Applications; Strang, Linear Algebra and its Applications) 
---

# 3.1 Eigenvalues and Eigenvectors

Let A be an n × n matrix. A number λ is an **eigenvalue** of A if there is a vector **v ≠ 0** with

**Av = λv**

v is an **eigenvector** for λ. The matrix only stretches v by the factor λ; the direction stays on the same line.

**How to find them.** Av = λv means (A − λI)v = 0. This homogeneous system has a solution v ≠ 0 only if the matrix is singular:

**det(A − λI) = 0 (characteristic equation)**

**Steps:**

1. Calculate the **characteristic polynomial** Δ(t) = det(tI − A).
2. Its roots are the eigenvalues.
3. For each λ solve (A − λI)v = 0. The solutions (without 0) are the eigenvectors.

**Short formulas:**

- n = 2: **Δ(t) = t² − tr(A) t + det(A)**
- n = 3: **Δ(t) = t³ − tr(A) t² + (A_{11} + A_{22} + A_{33}) t − det(A)**, where A_{ii} is the minor of the diagonal entry a_{ii}

**Properties:**

- Sum of the eigenvalues = trace of A. Product of the eigenvalues = det A.
- A is invertible ⇔ 0 is not an eigenvalue.
- The eigenvalues of a triangular matrix are its diagonal entries.
- If λ is an eigenvalue of A, then λ^{k} is one of A^{k}, 1/λ one of A^{−1}, and f(λ) one of f(A).
- Similar matrices have the same characteristic polynomial.
- Eigenvectors for **different** eigenvalues are linearly independent.

**Proof of the last but one.** det(tI − P^{−1}AP) = det(P^{−1}(tI − A)P) = det(P^{−1}) det(tI − A) det(P) = det(tI − A).

:::fig Eigenvectors stay on their line, other vectors change the direction (lengths not to scale)
type: draw
size: 460 141
arrow 48 73.6 158 73.6 navy
arrow 100 29.6 100 125.6 navy
text 161 70 "x" left bold size=7.2
text 100 129 "y" center bold size=7.2
arrow 100 73.6 130 103.6 red
text 134 104 "v_{1}" left bold size=7.6
arrow 100 73.6 70 88.6 green
text 74 89 "v_{2}" left bold size=7.6
arrow 100 73.6 100 103.6 navy
text 104 104 "w" left bold size=7.6
text 100 7 "before" center bold size=7.2
arrow 260 73.6 404 73.6 navy
arrow 330 29.6 330 125.6 navy
text 407 70 "x" left bold size=7.2
text 330 129 "y" center bold size=7.2
line 286 29.6 380 123.6 dash
line 396 40.6 264 106.6 dash
arrow 330 73.6 373 116.6 red
text 378 111 "Av_{1} = 5v_{1}" left bold size=7.6
arrow 330 73.6 364.4 56.4 green
text 367.4 62.8 "Av_{2} = −v_{2}" left bold size=7.6
arrow 330 73.6 364.4 99.4 navy
text 369.4 94.8 "Aw" left bold size=7.6
text 330 7 "after: v_{1} and v_{2} stay on their lines, w does not" center bold size=7.2
:::

:::note Example 1 (Eigenvalues and eigenvectors)
**Question.** Find the eigenvalues and eigenvectors of A.

$$ A = ⟦1 & 4; 2 & 3⟧

**Solution.** tr A = 4, det A = 3 − 8 = −5. Δ(t) = t² − 4t − 5 = (t − 5)(t + 1). Eigenvalues **5 and −1**.

$$ λ = 5: ⟦−4 & 4; 2 & −2⟧ ⟦x; y⟧ = ⟦0; 0⟧, x = y, **v_{1} = (1, 1)**

$$ λ = −1: ⟦2 & 4; 2 & 4⟧ ⟦x; y⟧ = ⟦0; 0⟧, x = −2y, **v_{2} = (−2, 1)**

Check: A(1, 1) = (5, 5) = 5(1, 1).
:::

:::note Example 2 (Eigenvalues of a transformation on polynomials)
**Question.** Find the eigenvalues and eigenvectors of T(f) = f + (t + 1)f′ on P_{2}(t).

**Solution.** T(1) = 1, T(t) = t + (t + 1) = 1 + 2t, T(t²) = t² + 2t(t + 1) = 2t + 3t². The columns are the coordinates in the basis 1, t, t²:

$$ A = ⟦1 & 1 & 0; 0 & 2 & 2; 0 & 0 & 3⟧

A is triangular: eigenvalues **1, 2, 3**.

λ = 1: (1, 0, 0), that is **f = 1**.

λ = 2: −x + y = 0, 2z = 0: (1, 1, 0), that is **f = 1 + t**.

λ = 3: −2x + y = 0, −y + 2z = 0: (1, 2, 1), that is **f = 1 + 2t + t² = (1 + t)²**.

Check: f = (1 + t)², f′ = 2(1 + t), T(f) = (1 + t)² + 2(1 + t)² = 3f.
:::

# 3.2 Polynomials of Matrices

For a polynomial f(t) = a_{n}t^{n} + … + a_{1}t + a_{0} and a square matrix A we define

**f(A) = a_{n}A^{n} + … + a_{1}A + a_{0}I**

The constant term is multiplied by the **identity matrix I**. A is called a **root** of f(t) if f(A) = 0 (the zero matrix).

**Rules** for polynomials f, g and a number k:

1. (f + g)(A) = f(A) + g(A)
2. (fg)(A) = f(A)g(A)
3. (kf)(A) = kf(A)
4. **f(A)g(A) = g(A)f(A)**: polynomials of the same matrix commute.

If Av = λv, then f(A)v = f(λ)v. For B = P^{−1}AP we have f(B) = P^{−1}f(A)P.

:::note Example 3 (Polynomial of a matrix)
**Question.** For the matrix A with the rows (1, 4), (2, 3) find f(A) for f(t) = 2t² − 3t + 5 and g(A) for g(t) = t² − 4t − 5.

**Solution.**

$$ A^{2} = ⟦1 & 4; 2 & 3⟧ ⟦1 & 4; 2 & 3⟧ = ⟦9 & 16; 8 & 17⟧

$$ f(A) = 2A^{2} − 3A + 5I = ⟦18 & 32; 16 & 34⟧ − ⟦3 & 12; 6 & 9⟧ + ⟦5 & 0; 0 & 5⟧ = **⟦20 & 20; 10 & 30⟧**

$$ g(A) = ⟦9 & 16; 8 & 17⟧ − ⟦4 & 16; 8 & 12⟧ − ⟦5 & 0; 0 & 5⟧ = **⟦0 & 0; 0 & 0⟧**

So A is a root of g(t), its characteristic polynomial. The next theorem says that this is always so.
:::

# 3.3 Cayley–Hamilton Theorem and Its Applications

**Theorem.** Every square matrix satisfies its own characteristic equation: **Δ(A) = 0**.

**Proof.** Let B(t) be the adjoint of tI − A. Its entries are polynomials of degree ≤ n − 1, so B(t) = B_{n−1}t^{n−1} + … + B_{1}t + B_{0} with constant matrices B_{i}. Because M · adj M = det(M) I,

(tI − A)B(t) = Δ(t)I, with Δ(t) = t^{n} + c_{n−1}t^{n−1} + … + c_{1}t + c_{0}

Compare the coefficients of the powers of t:

- t^{n}: B_{n−1} = I
- t^{n−1}: B_{n−2} − AB_{n−1} = c_{n−1}I, and so on
- t^{1}: B_{0} − AB_{1} = c_{1}I
- t^{0}: −AB_{0} = c_{0}I

Multiply these equations from the left by A^{n}, A^{n−1}, …, A, I and add them. On the left all terms cancel: 0. On the right: A^{n} + c_{n−1}A^{n−1} + … + c_{1}A + c_{0}I = Δ(A). So Δ(A) = 0.

**Applications:**

1. **Inverse of a matrix.** From A³ + c_{2}A² + c_{1}A + c_{0}I = 0, multiplied by A^{−1}: **A^{−1} = −(1/c_{0})(A² + c_{2}A + c_{1}I)**, if c_{0} ≠ 0.
2. **Higher powers:** A^{n} can be written with I, A, …, A^{n−1}.
3. **Polynomials of high degree:** divide f(t) by Δ(t): f(t) = q(t)Δ(t) + r(t). Then **f(A) = r(A)**.
4. Functions such as e^{At} for systems of differential equations.

:::note Example 4 (Verify the theorem, find the inverse and A⁴)
**Question.** Verify the Cayley–Hamilton theorem for A and use it to find A^{−1} and A⁴.

$$ A = ⟦2 & 1 & 0; 1 & 3 & 1; 0 & 1 & 2⟧

**Solution.** tr A = 7. Minors of the diagonal: (6 − 1) + (4 − 0) + (6 − 1) = 14. det A = 2(6 − 1) − 1(2 − 0) = 8.

**Δ(t) = t³ − 7t² + 14t − 8** = (t − 1)(t − 2)(t − 4)

$$ A^{2} = ⟦5 & 5 & 1; 5 & 11 & 5; 1 & 5 & 5⟧, A^{3} = ⟦15 & 21 & 7; 21 & 43 & 21; 7 & 21 & 15⟧

Check of A³ − 7A² + 14A − 8I: entry (1, 1): 15 − 35 + 28 − 8 = 0; (1, 2): 21 − 35 + 14 = 0; (1, 3): 7 − 7 + 0 = 0; (2, 2): 43 − 77 + 42 − 8 = 0. The others follow in the same way. **Verified.**

**Inverse:** 8I = A³ − 7A² + 14A, so A^{−1} = (1/8)(A² − 7A + 14I):

$$ A^{−1} = ⟦frac 1 // 8⟧ **⟦5 & −2 & 1; −2 & 4 & −2; 1 & −2 & 5⟧**

**Power:** A⁴ = 7A³ − 14A² + 8A:

$$ A^{4} = **⟦51 & 85 & 35; 85 & 171 & 85; 35 & 85 & 51⟧**
:::

:::note Example 5 (A high power)
**Question.** Find A⁸ for the 2 × 2 matrix A with the rows (1, 4), (2, 3).

**Solution.** Δ(t) = (t − 5)(t + 1). Write t⁸ = q(t)Δ(t) + at + b. Put in the eigenvalues:

t = 5: 5a + b = 5⁸ = 390625. t = −1: −a + b = 1.

Subtract: 6a = 390624, **a = 65104, b = 65105**.

$$ A^{8} = 65104 A + 65105 I = **⟦130209 & 260416; 130208 & 260417⟧**
:::

:::note Example 6 (Reduce a polynomial)
**Question.** For the same A find 2A⁴ − 8A³ − 9A² − 3A − 4I.

**Solution.** Divide by t² − 4t − 5:

2t⁴ − 8t³ − 9t² − 3t − 4 = 2t²(t² − 4t − 5) + (t² − 3t − 4) = (2t² + 1)(t² − 4t − 5) + (t + 1)

So the result is A + I:

$$ A + I = **⟦2 & 4; 2 & 4⟧**
:::

# 3.4 Eigenspaces of a Linear Transformation

Let T: V → V be linear. λ is an eigenvalue of T if T(v) = λv for some v ≠ 0. All vectors with T(v) = λv form the **eigenspace**

**E_{λ} = Ker(T − λI)**

**It is a subspace.** If T(u) = λu and T(v) = λv, then T(au + bv) = aλu + bλv = λ(au + bv).

The eigenvalues of T are those of its matrix in any basis.

| Name | Meaning |
|---|---|
| **Algebraic multiplicity** of λ | How often λ is a root of Δ(t) |
| **Geometric multiplicity** of λ | dim E_{λ} = number of independent eigenvectors |

**1 ≤ geometric multiplicity ≤ algebraic multiplicity.**

**T is diagonalizable** (there is a basis of eigenvectors) ⇔ the two multiplicities are equal for each eigenvalue. If all n eigenvalues are different, this is always so.

:::note Example 7 (Eigenspaces)
**Question.** Find the eigenvalues and a basis of each eigenspace of T(x, y, z) = (3x − y + z, 2y, x − y + 3z). Is T diagonalizable?

**Solution.**

$$ A = ⟦3 & −1 & 1; 0 & 2 & 0; 1 & −1 & 3⟧, Δ(t) = (t − 2)[(t − 3)^{2} − 1] = (t − 2)^{2}(t − 4)

**λ = 2:** all three equations become x − y + z = 0 (or 0 = 0). So y = x + z. Basis of E_{2}: **(1, 1, 0), (0, 1, 1)**, dimension 2.

**λ = 4:** −x − y + z = 0, −2y = 0, x − y − z = 0. So y = 0, z = x. Basis of E_{4}: **(1, 0, 1)**, dimension 1.

Algebraic and geometric multiplicities are 2 = 2 and 1 = 1. So T is **diagonalizable**, and in the basis of these eigenvectors its matrix is diag(2, 2, 4).
:::

:::note Example 8 (Not diagonalizable)
**Question.** Show that the matrix B with the rows (3, 1), (−1, 1) is not diagonalizable.

**Solution.** Δ(t) = t² − 4t + 4 = (t − 2)². Algebraic multiplicity 2.

(B − 2I)v = 0: x + y = 0. The eigenspace is spanned by (1, −1): geometric multiplicity 1 < 2. There are not enough eigenvectors, so B is **not diagonalizable**.
:::

# 3.5 Minimal Polynomial

The **minimal polynomial** m(t) of A is the polynomial of the **lowest degree** with the leading coefficient 1 for which **m(A) = 0**.

**Properties:**

1. m(t) divides every polynomial f(t) with f(A) = 0. So **m(t) divides Δ(t)**.
2. m(t) and Δ(t) have the **same roots** (the eigenvalues).
3. A is diagonalizable ⇔ m(t) has **no multiple roots**.

**Proof of 1.** Divide: f(t) = m(t)q(t) + r(t), where r = 0 or the degree of r is smaller than that of m. Put in A: 0 = r(A). If r were not 0, it would be a polynomial of lower degree with the root A. This contradicts the definition of m. So r = 0.

**Steps:** factor Δ(t); each factor must occur in m(t) at least once; test the possible products, starting with the lowest degree.

:::note Example 9 (Minimal polynomial)
**Question.** Find the minimal polynomial of the matrix A of T(x, y, z) = (3x − y + z, 2y, x − y + 3z).

**Solution.** Δ(t) = (t − 2)²(t − 4). Possible: (t − 2)(t − 4) or (t − 2)²(t − 4). Test the first:

$$ (A − 2I)(A − 4I) = ⟦1 & −1 & 1; 0 & 0 & 0; 1 & −1 & 1⟧ ⟦−1 & −1 & 1; 0 & −2 & 0; 1 & −1 & −1⟧ = ⟦0 & 0 & 0; 0 & 0 & 0; 0 & 0 & 0⟧

So **m(t) = (t − 2)(t − 4)**. It has no multiple roots, so A is diagonalizable.
:::

# 3.6 Characteristic and Minimal Polynomials of Block Matrices

**Block triangular matrix.** Let M have square blocks A_{1}, A_{2}, …, A_{r} on the diagonal and zeros below them (or above them).

**Δ_{M}(t) = Δ_{1}(t) Δ_{2}(t) … Δ_{r}(t)**

The characteristic polynomial is the product of those of the diagonal blocks. The blocks above the diagonal have no influence on it.

**Block diagonal matrix.** If all blocks outside the diagonal are 0, also

**m_{M}(t) = lcm(m_{1}(t), m_{2}(t), …, m_{r}(t))**

The minimal polynomial is the **least common multiple** of those of the blocks.

**Proof.** f(M) is block diagonal with the blocks f(A_{1}), …, f(A_{r}). So f(M) = 0 ⇔ f(A_{i}) = 0 for all i ⇔ each m_{i}(t) divides f(t). The polynomial of the lowest degree with this property is the lcm.

:::note Example 10 (Block diagonal matrix)
**Question.** Find the characteristic and the minimal polynomial of M.

$$ M = ⟦3 & 4 & 0 & 0 & 0; 0 & 3 & 0 & 0 & 0; 0 & 0 & 1 & 2 & 0; 0 & 0 & 3 & 2 & 0; 0 & 0 & 0 & 0 & 4⟧

**Solution.** M has three diagonal blocks:

$$ A_{1} = ⟦3 & 4; 0 & 3⟧, A_{2} = ⟦1 & 2; 3 & 2⟧, A_{3} = ⟦4⟧

Δ_{1} = (t − 3)². A_{1} − 3I ≠ 0, so m_{1} = (t − 3)².

Δ_{2} = t² − 3t − 4 = (t − 4)(t + 1) = m_{2}. Δ_{3} = m_{3} = t − 4.

**Δ_{M}(t) = (t − 3)²(t − 4)²(t + 1)**

**m_{M}(t) = lcm = (t − 3)²(t − 4)(t + 1)**
:::

:::note Example 11 (Block triangular matrix)
**Question.** Find the characteristic polynomial and the eigenvalues of N.

$$ N = ⟦1 & 2 & 1 & 0; 0 & 3 & 0 & 1; 0 & 0 & 2 & 1; 0 & 0 & 1 & 2⟧

**Solution.** The diagonal blocks have the rows (1, 2), (0, 3) and (2, 1), (1, 2).

Δ_{1} = (t − 1)(t − 3). Δ_{2} = t² − 4t + 3 = (t − 1)(t − 3).

**Δ_{N}(t) = (t − 1)²(t − 3)²**. Eigenvalues: **1, 1, 3, 3**.
:::

# 3.7 Jordan Canonical Form

Not every matrix is diagonalizable. But over the complex numbers every square matrix is similar to a matrix that is **almost** diagonal, its **Jordan canonical form**.

A **Jordan block** J(λ) has the eigenvalue λ on the diagonal, **1 directly above the diagonal** and 0 elsewhere:

$$ J_{1} = ⟦λ⟧, J_{2} = ⟦λ & 1; 0 & λ⟧, J_{3} = ⟦λ & 1 & 0; 0 & λ & 1; 0 & 0 & λ⟧

**Theorem.** Let Δ(t) = (t − λ_{1})^{n₁} … (t − λ_{r})^{n_{r}} and m(t) = (t − λ_{1})^{m₁} … (t − λ_{r})^{m_{r}}. Then A is similar to a block diagonal matrix J of Jordan blocks. For each λ_{i}:

1. The sizes of all blocks for λ_{i} add up to its **algebraic multiplicity** n_{i}.
2. The **largest** block for λ_{i} has the size m_{i} (exponent in the minimal polynomial).
3. The **number of blocks** for λ_{i} is its **geometric multiplicity** dim Ker(A − λ_{i}I).
4. J is unique, apart from the order of the blocks.

If all blocks have the size 1, J is a diagonal matrix.

**How to find P with P^{−1}AP = J.** For a block of the size 2 we need a **chain**: an eigenvector v_{1} and a **generalized eigenvector** v_{2} with

**(A − λI)v_{1} = 0, (A − λI)v_{2} = v_{1}**

v_{1}, v_{2} are columns of P, one after the other. For a block of the size 3 continue with (A − λI)v_{3} = v_{2}.

:::fig A Jordan matrix with four blocks and what it tells us
type: draw
size: 460 127
poly 40 121 154 121 154 7 40 7 thin
poly 40 121 78 121 78 83 40 83 thin fill=blue
text 49.5 108.9 "2" center bold size=8
text 68.5 108.9 "1" center size=8
text 68.5 89.9 "2" center bold size=8
poly 78 83 97 83 97 64 78 64 thin fill=blue
text 87.5 70.9 "2" center bold size=8
poly 97 64 135 64 135 26 97 26 thin fill=cream
text 106.5 51.9 "5" center bold size=8
text 125.5 51.9 "1" center size=8
text 125.5 32.9 "5" center bold size=8
poly 135 26 154 26 154 7 135 7 thin fill=cream
text 144.5 13.9 "5" center bold size=8
text 125 90.4 "0" center size=11
text 64 36.4 "0" center size=11
text 190 104.4 "Read from this matrix J:" left bold size=7.8
text 190 83.4 "λ = 2: blocks 2 + 1, λ = 5: blocks 2 + 1" left size=7.8
text 190 62.4 "Δ(t) = (t − 2)^{3}(t − 5)^{3}: sum of the sizes" left size=7.8
text 190 41.4 "m(t) = (t − 2)^{2}(t − 5)^{2}: largest block" left size=7.8
text 190 20.4 "dim E_{2} = 2, dim E_{5} = 2: number of blocks" left size=7.8
:::

:::note Example 12 (All possible Jordan forms)
**Question.** Find all possible Jordan forms of a matrix with Δ(t) = (t − 2)³(t − 5)² and m(t) = (t − 2)²(t − 5).

**Solution.** **λ = 2:** the sizes add up to 3 and the largest is 2. So the blocks are 2 and 1.

**λ = 5:** the sizes add up to 2 and the largest is 1. So the blocks are 1 and 1.

There is only **one** Jordan form (apart from the order):

$$ J = ⟦2 & 1 & 0 & 0 & 0; 0 & 2 & 0 & 0 & 0; 0 & 0 & 2 & 0 & 0; 0 & 0 & 0 & 5 & 0; 0 & 0 & 0 & 0 & 5⟧
:::

:::note Example 13 (Two possible forms)
**Question.** Let Δ(t) = (t − 2)⁴ and m(t) = (t − 2)². Which Jordan forms are possible? How can they be told apart?

**Solution.** The sizes add up to 4 and the largest is 2: **2 + 2** or **2 + 1 + 1**. The number of blocks is dim Ker(A − 2I) = 4 − rank(A − 2I). Rank 2 means two blocks (2 + 2), rank 1 means three blocks (2 + 1 + 1).
:::

:::note Example 14 (Jordan form and the matrix P)
**Question.** Find the Jordan form J of A and a matrix P with P^{−1}AP = J.

$$ A = ⟦3 & 1 & 0; −1 & 1 & 0; 1 & 1 & 2⟧, A − 2I = ⟦1 & 1 & 0; −1 & −1 & 0; 1 & 1 & 0⟧

**Solution.** Δ(t) = (t − 2)[(t − 3)(t − 1) + 1] = **(t − 2)³**.

A − 2I ≠ 0 and (A − 2I)² = 0, so **m(t) = (t − 2)²**: the largest block has the size 2. rank(A − 2I) = 1, so there are 3 − 1 = 2 blocks.

$$ J = **⟦2 & 1 & 0; 0 & 2 & 0; 0 & 0 & 2⟧**

**Chain:** choose v_{2} = (1, 0, 0). It is not in the kernel of A − 2I. v_{1} = (A − 2I)v_{2} = **(1, −1, 1)**.

Another eigenvector, independent of v_{1}: v_{3} = (0, 0, 1).

$$ P = ⟦v_{1} & v_{2} & v_{3}⟧ = **⟦1 & 1 & 0; −1 & 0 & 0; 1 & 0 & 1⟧**

Check AP = PJ: A v_{2} = (3, −1, 1) = v_{1} + 2v_{2}. This is the second column of PJ.
:::

:::note Example 15 (A Jordan block of the size 3)
**Question.** Find the Jordan form of A and a matrix P.

$$ A = ⟦1 & 1 & 1; 0 & 1 & 2; 0 & 0 & 1⟧, N = A − I = ⟦0 & 1 & 1; 0 & 0 & 2; 0 & 0 & 0⟧, N^{2} = ⟦0 & 0 & 2; 0 & 0 & 0; 0 & 0 & 0⟧

**Solution.** Δ(t) = (t − 1)³. N ≠ 0, N² ≠ 0, N³ = 0, so m(t) = (t − 1)³: **one block of the size 3**.

Chain: start with a vector that is not in the kernel of N²: v_{3} = (0, 0, 1). v_{2} = Nv_{3} = (1, 2, 0), v_{1} = Nv_{2} = (2, 0, 0).

$$ P = **⟦2 & 1 & 0; 0 & 2 & 0; 0 & 0 & 1⟧**, P^{−1}AP = J = **⟦1 & 1 & 0; 0 & 1 & 1; 0 & 0 & 1⟧**
:::

:::note Example 16 (Two different eigenvalues)
**Question.** Find the Jordan form of A and a matrix P.

$$ A = ⟦4 & 1 & −1; 0 & 3 & 1; 0 & 0 & 3⟧

**Solution.** Δ(t) = (t − 4)(t − 3)².

λ = 4: y − z = 0, −y + z = 0, −z = 0: v_{1} = (1, 0, 0).

λ = 3: x + y − z = 0, z = 0: only (−1, 1, 0). The geometric multiplicity is 1, so there is **one block of the size 2** for λ = 3. v_{2} = (−1, 1, 0).

Generalized eigenvector: (A − 3I)v_{3} = v_{2} gives x + y − z = −1 and z = 1. So x + y = 0. Choose v_{3} = (0, 0, 1).

$$ P = **⟦1 & −1 & 0; 0 & 1 & 0; 0 & 0 & 1⟧**, J = **⟦4 & 0 & 0; 0 & 3 & 1; 0 & 0 & 3⟧**
:::

**Use of the Jordan form:** powers of a matrix that is not diagonalizable, A^{k} = PJ^{k}P^{−1}, where for a block of the size 2

$$ ⟦λ & 1; 0 & λ⟧^{k} = ⟦λ^{k} & kλ^{k−1}; 0 & λ^{k}⟧

It also tells whether two matrices are similar: **A and B are similar ⇔ they have the same Jordan form** (apart from the order of the blocks). In engineering it is used to solve systems of differential equations with repeated eigenvalues.

:::note Common mistakes in this module
- Accepting v = 0 as an eigenvector. It is never one.
- Writing f(A) with the number a_{0} instead of a_{0}I.
- Putting A into det(tI − A) directly "to prove" the Cayley–Hamilton theorem. This is not a proof.
- Forgetting to test m(t) from the lowest degree.
- Using the lcm rule for a block triangular matrix. It holds only for block diagonal matrices.
- Saying that a matrix with a double eigenvalue is never diagonalizable. Compare the multiplicities.
- Writing the 1s of a Jordan block at different places. They stand directly above the diagonal inside one block.
- Writing the chain in the wrong order in P. First the eigenvector v_{1}, then v_{2}.
:::

# 3.8 Practice (with answers)

:::panel
1. Find the eigenvalues of the matrix with the rows (2, 1), (0, 3). **Answer:** 2 and 3
2. A has the eigenvalues 1, 2, 3. Find det A and tr A. **Answer:** 6 and 6
3. A has the eigenvalue 2. Find an eigenvalue of A² + 3A. **Answer:** 10
4. Δ(t) = t² − 5t + 6. Write A^{−1} with A and I. **Answer:** (5I − A)/6
5. A 2 × 2 matrix has Δ(t) = t² − 1. Find A^{10}. **Answer:** I
6. Find the minimal polynomial of 3I (n = 4). **Answer:** t − 3
7. Blocks with m_{1} = (t − 1)² and m_{2} = (t − 1)(t − 2). Find the minimal polynomial. **Answer:** (t − 1)²(t − 2)
8. Δ(t) = (t − 7)³, m(t) = (t − 7)³. How many Jordan blocks are there? **Answer:** 1
9. Δ(t) = (t − 4)³, dim E_{4} = 3. What is the Jordan form? **Answer:** 4I
10. Which Jordan blocks are possible for Δ = t³ and m = t²? **Answer:** 2 + 1
:::

# Quick Revision

:::panel
- Av = λv with v ≠ 0; det(A − λI) = 0.
- Sum of the eigenvalues = trace, product = determinant.
- f(A) = a_{n}A^{n} + … + a_{0}I; f(A)v = f(λ)v.
- Cayley–Hamilton: Δ(A) = 0. Gives A^{−1}, high powers, and f(A) = r(A).
- Eigenspace: Ker(T − λI). Geometric ≤ algebraic multiplicity.
- Diagonalizable ⇔ equal multiplicities ⇔ m(t) has no multiple roots.
- m(t) divides Δ(t); same roots.
- Block triangular: Δ is the product. Block diagonal: m is the lcm.
- Jordan form: sizes add up to the algebraic multiplicity; largest block = exponent in m(t); number of blocks = dim E_{λ}.
- Chain: (A − λI)v_{2} = v_{1}.
:::

# 3.9 Important Exam Questions

:::panel
1. Define eigenvalue and eigenvector. Find them for a given matrix.
2. Define a polynomial of a matrix. Find f(A) for given f(t) and A.
3. State and prove the Cayley–Hamilton theorem.
4. Verify the Cayley–Hamilton theorem for a given 3 × 3 matrix and find A^{−1} and A⁴.
5. Use the Cayley–Hamilton theorem to find a high power or a polynomial of a matrix.
6. Define eigenspace, algebraic and geometric multiplicity. Find bases of the eigenspaces of a given transformation.
7. Define the minimal polynomial. Show that it divides the characteristic polynomial. Find it for a given matrix.
8. Find the characteristic and the minimal polynomial of a given block matrix.
9. Explain the Jordan canonical form.
10. Find all possible Jordan forms for given characteristic and minimal polynomials.
11. Find the Jordan form J of a given matrix and P with P^{−1}AP = J.
:::
