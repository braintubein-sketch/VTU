---
code: 1BMATS101
subject: Calculus and Linear Algebra
scheme: VTU 2025 Scheme
module: 3
title: System of Linear Equations, Eigenvalues and Eigenvectors
syllabus: Elementary row transformation of a matrix, echelon form, rank of a matrix. Consistency and solution of system of linear equations: Gauss elimination method, Gauss-Jordan method. Applications: traffic flow. Eigenvalues and eigenvectors, diagonalization of the matrix, modal matrix. (Textbook 1: Grewal Ch. 2: 2.7-2.16, Ch. 28: 28.6-28.7; Textbook 2: Kreyszig Ch. 7)
---

# 3.1 Elementary Row Transformations

A system of linear equations is handled through its **matrix**. Three **elementary row operations** (transformations) can be applied to a matrix without changing the solution set of the system it represents:

| Operation | Notation | Example |
|---|---|---|
| Interchange two rows | R_{i} ↔ R_{j} | R_{1} ↔ R_{2} |
| Multiply a row by a non-zero constant k | R_{i} → k R_{i} | R_{2} → (1/2) R_{2} |
| Add a multiple of one row to another | R_{i} → R_{i} + k R_{j} | R_{3} → R_{3} − 3R_{1} |

Two matrices are **row equivalent** (A ~ B) if one can be obtained from the other by elementary row operations. Row-equivalent matrices have the **same rank**, and row-equivalent augmented matrices represent systems with the **same solutions**.

# 3.2 Echelon Form and Rank of a Matrix

## 3.2.1 Row echelon form

A matrix is in **row echelon form** if:

- All **zero rows** (if any) are at the bottom.
- The first non-zero entry of each non-zero row (the **leading entry** or **pivot**) lies to the **right** of the leading entry of the row above it.
- All entries **below** a leading entry are zero.

If, in addition, every leading entry is 1 and it is the **only** non-zero entry in its column, the matrix is in **reduced row echelon form** (used in the Gauss-Jordan method).

## 3.2.2 Rank of a matrix

The **rank** of a matrix A, written ρ(A) or r(A), is the **maximum number of linearly independent rows** (equivalently columns). Equivalently, it is the order of the largest non-zero minor of A. In practice: **reduce A to echelon form; the rank is the number of non-zero rows.**

Properties: ρ(A) ≤ min(m, n) for an m × n matrix; ρ(A) = ρ(A^{T}); a square matrix of order n is non-singular if and only if ρ(A) = n; the rank of the null matrix is 0.

:::note Example 1
$$ Find the rank of A = ⟦1 & 2 & 3 & 2; 2 & 3 & 5 & 1; 1 & 3 & 4 & 5⟧.
R_{2} → R_{2} − 2R_{1}: (0, −1, −1, −3);   R_{3} → R_{3} − R_{1}: (0, 1, 1, 3)
R_{3} → R_{3} + R_{2}: (0, 0, 0, 0)
Echelon form has 2 non-zero rows ⇒ **ρ(A) = 2**.
$$ ⟦1 & 2 & 3 & 2; 2 & 3 & 5 & 1; 1 & 3 & 4 & 5⟧ ~ ⟦1 & 2 & 3 & 2; 0 & −1 & −1 & −3; 0 & 1 & 1 & 3⟧ ~ ⟦1 & 2 & 3 & 2; 0 & −1 & −1 & −3; 0 & 0 & 0 & 0⟧
:::

:::note Example 2
$$ Find the rank of A = ⟦2 & 3 & −1 & −1; 1 & −1 & −2 & −4; 3 & 1 & 3 & −2; 6 & 3 & 0 & −7⟧.
R_{1} ↔ R_{2}: rows (1, −1, −2, −4), (2, 3, −1, −1), (3, 1, 3, −2), (6, 3, 0, −7)
R_{2} → R_{2} − 2R_{1}: (0, 5, 3, 7);   R_{3} → R_{3} − 3R_{1}: (0, 4, 9, 10);   R_{4} → R_{4} − 6R_{1}: (0, 9, 12, 17)
R_{4} → R_{4} − R_{2} − R_{3}: (0, 0, 0, 0)
R_{3} → 5R_{3} − 4R_{2}: (0, 0, 33, 22)
Echelon form has 3 non-zero rows ⇒ **ρ(A) = 3**.
:::

:::note Example 3 (rank with a parameter)
$$ For what value of k is the rank of A = ⟦1 & 1 & 1; 1 & 2 & 3; 2 & 3 & k⟧ equal to 2?
R_{2} → R_{2} − R_{1}: (0, 1, 2);  R_{3} → R_{3} − 2R_{1}: (0, 1, k − 2);  R_{3} → R_{3} − R_{2}: (0, 0, k − 4)
The third row is zero only when k = 4. So **ρ(A) = 2 if k = 4**, and ρ(A) = 3 otherwise.
:::

# 3.3 Consistency of a System of Linear Equations

A system of m equations in n unknowns can be written as **AX = B**, where A is the coefficient matrix, X the column of unknowns and B the column of constants. The **augmented matrix** is [A : B]. The system is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Rouché-Capelli test (rank test):**

| Condition | Nature of solution |
|---|---|
| ρ(A) ≠ ρ([A : B]) | **Inconsistent**: no solution |
| ρ(A) = ρ([A : B]) = n (number of unknowns) | **Consistent, unique solution** |
| ρ(A) = ρ([A : B]) = r < n | **Consistent, infinitely many solutions**, with (n − r) free parameters |

For a **homogeneous** system AX = 0 (always consistent, since X = 0 is a solution): if ρ(A) = n there is only the **trivial solution** X = 0; if ρ(A) < n there are infinitely many **non-trivial solutions**.

:::fig Deciding the nature of solutions of AX = B
type: flow
Form [A : B] | augmented matrix | blue
Reduce to echelon form | elementary row operations | cream
Compare ranks | rank of A and of [A : B] | green
Decide | none / unique / infinitely many | pink
Solve | back substitution | lav
:::

:::note Example 4 (values for which a system is consistent)
Find a and b for which x + 2y + 3z = 6, x + 3y + 5z = 9, 2x + 5y + az = b has (i) no solution, (ii) a unique solution, (iii) infinitely many solutions.
$$ [A : B] = ⟦1 & 2 & 3 && 6; 1 & 3 & 5 && 9; 2 & 5 & a && b⟧
R_{2} → R_{2} − R_{1}: (0, 1, 2 | 3);   R_{3} → R_{3} − 2R_{1}: (0, 1, a − 6 | b − 12)
R_{3} → R_{3} − R_{2}: (0, 0, a − 8 | b − 15)
(i) No solution: a = 8 and b ≠ 15 (then ρ(A) = 2, ρ([A : B]) = 3).
(ii) Unique solution: a ≠ 8 (then ρ(A) = ρ([A : B]) = 3), for any b.
(iii) Infinitely many solutions: a = 8 and b = 15 (ρ(A) = ρ([A : B]) = 2 < 3).
:::

:::note Example 5 (homogeneous systems)
(a) Solve x + 2y + 3z = 0, 3x + 4y + 4z = 0, 7x + 10y + 12z = 0.
|A| = 1(48 − 40) − 2(36 − 28) + 3(30 − 28) = 8 − 16 + 6 = −2 ≠ 0 ⇒ ρ(A) = 3 = n ⇒ only the **trivial solution** x = y = z = 0.
(b) Solve x + 2y − z = 0, 2x + y + z = 0, x − y + 2z = 0.
R_{2} → R_{2} − 2R_{1}: (0, −3, 3);  R_{3} → R_{3} − R_{1}: (0, −3, 3);  R_{3} → R_{3} − R_{2}: (0, 0, 0)
ρ(A) = 2 < 3 ⇒ non-trivial solutions with 1 free parameter. From −3y + 3z = 0: y = z; then x = −2y + z = −z.
**Solution: (x, y, z) = k(−1, 1, 1)**, k any real number. Check in equation 3: −1 − 1 + 2 = 0.
:::

:::note Example 6 (infinitely many solutions)
Test for consistency and solve: x + y + z = 6, x + 2y + 3z = 14, x + 4y + 7z = 30.
R_{2} → R_{2} − R_{1}: (0, 1, 2 : 8);  R_{3} → R_{3} − R_{1}: (0, 3, 6 : 24);  R_{3} → R_{3} − 3R_{2}: (0, 0, 0 : 0)
ρ(A) = ρ([A : B]) = 2 < 3 ⇒ consistent with infinitely many solutions (one free parameter).
Let z = k: y = 8 − 2k, x = 6 − y − z = k − 2.
**Solution: (x, y, z) = (k − 2, 8 − 2k, k)**.  Check in equation 3: (k − 2) + 4(8 − 2k) + 7k = 30.
:::

:::note Example 7 (no solution)
Show that x + y + z = 1, x + 2y + 3z = 2, 2x + 3y + 4z = 4 is inconsistent.
R_{3} → R_{3} − R_{1} − R_{2}: (0, 0, 0 : 1), i.e. 0 = 1.
ρ(A) = 2 but ρ([A : B]) = 3 ⇒ **inconsistent**, no solution.
:::

# 3.4 Gauss Elimination Method

In the **Gauss elimination method**, the augmented matrix [A : B] is reduced to an **upper triangular (echelon) form** using elementary row operations, and the unknowns are found by **back substitution**, starting from the last equation.

:::note Example 8
Solve by Gauss elimination: 2x + y + 4z = 12, 4x + 11y − z = 33, 8x − 3y + 2z = 20.
$$ [A : B] = ⟦2 & 1 & 4 && 12; 4 & 11 & −1 && 33; 8 & −3 & 2 && 20⟧
R_{2} → R_{2} − 2R_{1}: (0, 9, −9 | 9);   R_{3} → R_{3} − 4R_{1}: (0, −7, −14 | −28)
R_{3} → R_{3} + (7/9)R_{2}: (0, 0, −21 | −21)
Back substitution: −21z = −21 ⇒ z = 1;  9y − 9z = 9 ⇒ y = 2;  2x + y + 4z = 12 ⇒ 2x = 6 ⇒ x = 3
**Solution: x = 3, y = 2, z = 1.**   Check in equation 3: 24 − 6 + 2 = 20.
:::

:::note Example 9
Solve by Gauss elimination: x + y + z = 6, x − y + 2z = 5, 3x + y + z = 8.
R_{2} → R_{2} − R_{1}: (0, −2, 1 | −1);   R_{3} → R_{3} − 3R_{1}: (0, −2, −2 | −10)
R_{3} → R_{3} − R_{2}: (0, 0, −3 | −9) ⇒ z = 3
−2y + z = −1 ⇒ y = 2;   x + y + z = 6 ⇒ x = 1
**Solution: x = 1, y = 2, z = 3.**   ρ(A) = ρ([A : B]) = 3 = n, so the solution is unique.
:::

# 3.5 Gauss-Jordan Method

The **Gauss-Jordan method** continues the elimination until the coefficient matrix becomes the **identity matrix** (reduced row echelon form): zeros are created **both below and above** each pivot, and each pivot is made 1. The solution can then be read off directly; no back substitution is needed. Gauss-Jordan is also used to find the **inverse** of a matrix: [A | I] is reduced to [I | A^{−1}].

:::note Example 10
Solve by the Gauss-Jordan method: x + y + z = 9, 2x + y − z = 0, 2x + 5y + 7z = 52.
$$ [A : B] = ⟦1 & 1 & 1 && 9; 2 & 1 & −1 && 0; 2 & 5 & 7 && 52⟧
R_{2} → R_{2} − 2R_{1}: (0, −1, −3 | −18);   R_{3} → R_{3} − 2R_{1}: (0, 3, 5 | 34)
R_{2} → −R_{2}: (0, 1, 3 | 18)
R_{1} → R_{1} − R_{2}: (1, 0, −2 | −9);   R_{3} → R_{3} − 3R_{2}: (0, 0, −4 | −20)
R_{3} → R_{3}/(−4): (0, 0, 1 | 5)
R_{1} → R_{1} + 2R_{3}: (1, 0, 0 | 1);   R_{2} → R_{2} − 3R_{3}: (0, 1, 0 | 3)
[I | X] ⇒ **x = 1, y = 3, z = 5.**
$$ ⟦1 & 1 & 1 && 9; 2 & 1 & −1 && 0; 2 & 5 & 7 && 52⟧ ~ ⟦1 & 1 & 1 && 9; 0 & −1 & −3 && −18; 0 & 3 & 5 && 34⟧ ~ ⟦1 & 0 & −2 && −9; 0 & 1 & 3 && 18; 0 & 0 & −4 && −20⟧ ~ ⟦1 & 0 & 0 && 1; 0 & 1 & 0 && 3; 0 & 0 & 1 && 5⟧
:::

:::note Example 11 (inverse by Gauss-Jordan)
$$ Find the inverse of A = ⟦1 & 2 & 0; 0 & 1 & 0; 2 & 0 & 1⟧ by the Gauss-Jordan method.
$$ Start with [A : I] = ⟦1 & 2 & 0 && 1 & 0 & 0; 0 & 1 & 0 && 0 & 1 & 0; 2 & 0 & 1 && 0 & 0 & 1⟧
R_{3} → R_{3} − 2R_{1}: (0, −4, 1 : −2, 0, 1)
R_{3} → R_{3} + 4R_{2}: (0, 0, 1 : −2, 4, 1)
R_{1} → R_{1} − 2R_{2}: (1, 0, 0 : 1, −2, 0)
$$ Now [I : A^{−1}], so **A^{−1} = ⟦1 & −2 & 0; 0 & 1 & 0; −2 & 4 & 1⟧**.
Check: first row of A times the columns of A^{−1}: (1)(1) + (2)(0) + 0 = 1, (1)(−2) + (2)(1) + 0 = 0, 0 + 0 + 0 = 0.
:::

| Feature | Gauss elimination | Gauss-Jordan |
|---|---|---|
| Final form of A | Upper triangular (echelon) | Identity (reduced echelon) |
| Zeros created | Below the pivots only | Below and above the pivots |
| Finding the unknowns | Back substitution | Read directly |
| Operations needed | Fewer (about n^{3}/3) | More (about n^{3}/2) |
| Extra use | Rank, consistency | Inverse of a matrix |

# 3.6 Application: Traffic Flow

In a network of one-way streets, the traffic at each intersection (node) must satisfy **conservation of flow**: **the number of vehicles entering an intersection equals the number leaving it** (per hour). This gives one linear equation per intersection, and the system is solved by Gauss elimination.

**Example 12.** Four one-way streets form a loop through intersections A → B → C → D → A, with unknown flows x_{1} (A to B), x_{2} (B to C), x_{3} (C to D) and x_{4} (D to A) vehicles per hour. The external flows are: at A, 500 enter and 300 leave; at B, 200 enter and 400 leave; at C, 300 enter and 200 leave; at D, 300 enter and 400 leave.

:::fig Traffic network for Example 12 (flows in vehicles per hour)
type: steps
cols: 4
Intersection A | in: x4 + 500; out: x1 + 300 | blue
Intersection B | in: x1 + 200; out: x2 + 400 | cream
Intersection C | in: x2 + 300; out: x3 + 200 | green
Intersection D | in: x3 + 300; out: x4 + 400 | pink
:::

:::note Solution
A: x_{4} + 500 = x_{1} + 300 ⇒ x_{1} − x_{4} = 200
B: x_{1} + 200 = x_{2} + 400 ⇒ x_{1} − x_{2} = 200
C: x_{2} + 300 = x_{3} + 200 ⇒ x_{2} − x_{3} = −100
D: x_{3} + 300 = x_{4} + 400 ⇒ x_{3} − x_{4} = 100
Row-reducing the augmented matrix, the first equation equals the sum of the other three, so ρ(A) = ρ([A : B]) = 3 < 4: infinitely many solutions with one free variable.
Let x_{4} = t. Then x_{1} = 200 + t, x_{2} = x_{1} − 200 = t, x_{3} = x_{2} + 100 = 100 + t.
**General solution: (x_{1}, x_{2}, x_{3}, x_{4}) = (200 + t, t, 100 + t, t), t ≥ 0.**
Interpretation: flows cannot be negative, so t ≥ 0. If the street D → A is closed for repairs (t = 0), the flows must be x_{1} = 200, x_{2} = 0, x_{3} = 100. Total external inflow (1300) equals total outflow (1300), which is why the system is consistent.
:::

:::note Example 13 (a three-way loop)
Three one-way streets form a loop A → B → C → A with flows x_{1} (A to B), x_{2} (B to C), x_{3} (C to A). At A, 300 vehicles/hour enter and 100 leave; at B, 100 enter and 250 leave; at C, 200 enter and 250 leave. Find the flows.
A: x_{3} + 300 = x_{1} + 100 ⇒ x_{1} − x_{3} = 200
B: x_{1} + 100 = x_{2} + 250 ⇒ x_{1} − x_{2} = 150
C: x_{2} + 200 = x_{3} + 250 ⇒ x_{2} − x_{3} = 50
The third equation is (first) − (second): rank 2 < 3, one free parameter. Let x_{3} = t ≥ 0.
**x_{1} = 200 + t, x_{2} = 50 + t, x_{3} = t.** The smallest possible flows (t = 0) are x_{1} = 200, x_{2} = 50, x_{3} = 0.
The same method (a linear equation at every node) is used for **electrical circuits** (Kirchhoff's current law) and for pipe networks.
:::

# 3.7 Eigenvalues and Eigenvectors

## 3.7.1 Definitions

Let A be a square matrix of order n. A number λ is an **eigenvalue** (characteristic root) of A if there is a **non-zero** column vector X such that

**AX = λX**

X is then called an **eigenvector** (characteristic vector) corresponding to λ. Geometrically, A only **stretches or shrinks** X by the factor λ without changing its direction (it may reverse it if λ < 0).

AX = λX ⇔ (A − λI)X = 0. This homogeneous system has a non-zero solution only if

**|A − λI| = 0**   (the **characteristic equation**)

The determinant |A − λI| is a polynomial of degree n in λ (the **characteristic polynomial**), whose roots are the eigenvalues. For a 3 × 3 matrix the characteristic equation is

**λ^{3} − (trace A) λ^{2} + (sum of the principal minors of order 2) λ − |A| = 0**

:::fig Steps to find eigenvalues and eigenvectors
type: flow
Form A − λI | subtract λ on the diagonal | blue
Solve det(A − λI) = 0 | roots are the eigenvalues | cream
For each λ | solve (A − λI)X = 0 | green
Eigenvector | any non-zero solution X | pink
:::

## 3.7.2 Properties of eigenvalues

| Property | Statement |
|---|---|
| Sum | Sum of eigenvalues = trace of A (sum of diagonal elements) |
| Product | Product of eigenvalues = det A; so A is singular if and only if 0 is an eigenvalue |
| Triangular / diagonal matrix | Eigenvalues are the diagonal elements |
| Transpose | A and A^{T} have the same eigenvalues |
| Inverse | If λ is an eigenvalue of A, then 1/λ is an eigenvalue of A^{−1} (same eigenvector) |
| Powers and multiples | λ^{k} is an eigenvalue of A^{k}; kλ is an eigenvalue of kA |
| Symmetric matrix | Eigenvalues are real; eigenvectors for distinct eigenvalues are orthogonal |
| Distinct eigenvalues | Eigenvectors corresponding to distinct eigenvalues are linearly independent |

**Example:** if the eigenvalues of A are 2, 3, 4, then trace A = 9, |A| = 24, the eigenvalues of A^{−1} are 1/2, 1/3, 1/4, those of A^{2} are 4, 9, 16 and those of 3A are 6, 9, 12.

:::note Example 14
$$ Find the eigenvalues and eigenvectors of A = ⟦2 & 2; 1 & 3⟧.
|A − λI| = (2 − λ)(3 − λ) − 2 = λ^{2} − 5λ + 4 = 0 ⇒ (λ − 1)(λ − 4) = 0 ⇒ **λ = 1, 4**
$$ λ = 1: (A − I)X = 0 ⇒ ⟦1 & 2; 1 & 2⟧X = 0 ⇒ x + 2y = 0 ⇒ X_{1} = (2, −1)^{T}
$$ λ = 4: (A − 4I)X = 0 ⇒ ⟦−2 & 2; 1 & −1⟧X = 0 ⇒ x = y ⇒ X_{2} = (1, 1)^{T}
Check: sum 1 + 4 = 5 = trace; product 1 × 4 = 4 = |A| = 6 − 2.
:::

:::note Example 15
$$ Find the eigenvalues and eigenvectors of A = ⟦8 & −6 & 2; −6 & 7 & −4; 2 & −4 & 3⟧.
trace A = 18; principal minors: (7)(3) − 16 = 5, (8)(3) − 4 = 20, (8)(7) − 36 = 20, sum = 45; |A| = 0.
Characteristic equation: λ^{3} − 18λ^{2} + 45λ − 0 = 0 ⇒ λ(λ − 3)(λ − 15) = 0 ⇒ **λ = 0, 3, 15**
λ = 0: solve 8x − 6y + 2z = 0, −6x + 7y − 4z = 0 ⇒ by cross-multiplication x : y : z = (24 − 14) : (−12 + 32) : (56 − 36) = 10 : 20 : 20 ⇒ X_{1} = (1, 2, 2)^{T}
$$ λ = 3: A − 3I = ⟦5 & −6 & 2; −6 & 4 & −4; 2 & −4 & 0⟧; rows 1 and 3 give x : y : z = (0 + 8) : (4 − 0) : (−20 + 12) = 8 : 4 : −8 ⇒ X_{2} = (2, 1, −2)^{T}
$$ λ = 15: A − 15I = ⟦−7 & −6 & 2; −6 & −8 & −4; 2 & −4 & −12⟧; rows 1 and 2 give x : y : z = (24 + 16) : (−12 − 28) : (56 − 36) = 40 : −40 : 20 ⇒ X_{3} = (2, −2, 1)^{T}
Check: A X_{2} = (16 − 6 − 4, −12 + 7 + 8, 4 − 4 − 6) = (6, 3, −6) = 3X_{2}.
:::

:::note Example 16
$$ Find the eigenvalues of A = ⟦2 & 0 & 1; 0 & 2 & 0; 1 & 0 & 2⟧.
|A − λI| = (2 − λ)[(2 − λ)^{2} − 1] = (2 − λ)(1 − λ)(3 − λ) = 0 ⇒ **λ = 1, 2, 3**
Eigenvectors: λ = 1: (1, 0, −1)^{T};  λ = 2: (0, 1, 0)^{T};  λ = 3: (1, 0, 1)^{T}.
:::

# 3.8 Diagonalization of a Matrix

## 3.8.1 Modal matrix and diagonalization

A square matrix A of order n is **diagonalizable** if there is a non-singular matrix P such that **P^{−1}AP = D**, a diagonal matrix. This is possible **if and only if A has n linearly independent eigenvectors** (always true when the n eigenvalues are distinct, and for every real symmetric matrix).

- The matrix **P whose columns are the eigenvectors** of A is called the **modal matrix**.
- **D = diag(λ_{1}, λ_{2}, ..., λ_{n})** is the **spectral matrix**, with the eigenvalues in the same order as the eigenvectors in P.
- A^{2} = PD^{2}P^{−1}, and in general **A^{k} = PD^{k}P^{−1}**, which makes high powers of A easy to compute (D^{k} just raises each diagonal entry to the power k).
- For a **symmetric** matrix, the normalised eigenvectors form an **orthogonal** matrix N, so N^{−1} = N^{T} and N^{T}AN = D (orthogonal transformation).

:::note Example 17
$$ Diagonalize A = ⟦2 & 2; 1 & 3⟧ and find A^{n}.
From Example 14: λ = 1, 4 with X_{1} = (2, −1)^{T}, X_{2} = (1, 1)^{T}.
$$ Modal matrix P = ⟦2 & 1; −1 & 1⟧, |P| = 2 + 1 = 3, P^{−1} = (1/3)⟦1 & −1; 1 & 2⟧
P^{−1}AP = D = diag(1, 4)
$$ A^{n} = P D^{n} P^{−1} = ⟦2 & 4^{n}; −1 & 4^{n}⟧ · (1/3)⟦1 & −1; 1 & 2⟧
$$ **A^{n} = (1/3) ⟦2 + 4^{n} & −2 + 2·4^{n}; −1 + 4^{n} & 1 + 2·4^{n}⟧**
$$ Check n = 1: (1/3)⟦6 & 6; 3 & 9⟧ = ⟦2 & 2; 1 & 3⟧ = A.
:::

:::note Example 18 (symmetric matrix)
$$ Diagonalize A = ⟦8 & −6 & 2; −6 & 7 & −4; 2 & −4 & 3⟧ by an orthogonal transformation.
From Example 15: λ = 0, 3, 15 with X_{1} = (1, 2, 2), X_{2} = (2, 1, −2), X_{3} = (2, −2, 1).
These are mutually orthogonal: X_{1}·X_{2} = 2 + 2 − 4 = 0, X_{1}·X_{3} = 2 − 4 + 2 = 0, X_{2}·X_{3} = 4 − 2 − 2 = 0.
$$ Each has length 3, so the normalised modal matrix is N = (1/3)⟦1 & 2 & 2; 2 & 1 & −2; 2 & −2 & 1⟧ (columns X_{1}/3, X_{2}/3, X_{3}/3).
N is orthogonal (N^{−1} = N^{T}), and **N^{T}AN = diag(0, 3, 15)**.
:::

:::note Example 19 (repeated eigenvalue, still diagonalizable)
$$ Find the eigenvalues and eigenvectors of A = ⟦2 & 1 & 1; 1 & 2 & 1; 0 & 0 & 1⟧ and decide whether A is diagonalizable.
|A − λI| = (1 − λ)[(2 − λ)^{2} − 1] = (1 − λ)(1 − λ)(3 − λ) ⇒ **λ = 1, 1, 3**
$$ λ = 1: A − I = ⟦1 & 1 & 1; 1 & 1 & 1; 0 & 0 & 0⟧ ⇒ x + y + z = 0: two independent eigenvectors (1, −1, 0) and (1, 0, −1).
$$ λ = 3: A − 3I = ⟦−1 & 1 & 1; 1 & −1 & 1; 0 & 0 & −2⟧ ⇒ z = 0, x = y ⇒ (1, 1, 0).
$$ Three independent eigenvectors exist, so A **is diagonalizable**: P = ⟦1 & 1 & 1; −1 & 0 & 1; 0 & −1 & 0⟧, P^{−1}AP = diag(1, 1, 3).
:::

:::note Example 20 (not diagonalizable)
$$ Show that A = ⟦1 & 1; 0 & 1⟧ is not diagonalizable.
$$ A is triangular, so λ = 1, 1. A − I = ⟦0 & 1; 0 & 0⟧ ⇒ y = 0, so every eigenvector is a multiple of (1, 0).
Only **one** independent eigenvector exists for a 2 × 2 matrix, so A is **not diagonalizable**.
:::

:::note Example 21 (symmetric 3 × 3 matrix)
$$ Find the eigenvalues and eigenvectors of A = ⟦1 & 1 & 3; 1 & 5 & 1; 3 & 1 & 1⟧ and diagonalize it by an orthogonal transformation.
trace A = 7; principal minors: (5 − 1) + (1 − 9) + (5 − 1) = 4 − 8 + 4 = 0; |A| = 1(5 − 1) − 1(1 − 3) + 3(1 − 15) = −36
Characteristic equation: λ^{3} − 7λ^{2} + 0λ + 36 = 0. λ = −2 satisfies it (−8 − 28 + 36 = 0); dividing, λ^{2} − 9λ + 18 = 0 ⇒ λ = 3, 6.
**Eigenvalues: −2, 3, 6.**
$$ λ = −2: A + 2I = ⟦3 & 1 & 3; 1 & 7 & 1; 3 & 1 & 3⟧ ⇒ cross-multiplying rows 1 and 2: (1 − 21, 3 − 3, 21 − 1) ∝ (−1, 0, 1)
$$ λ = 3: A − 3I = ⟦−2 & 1 & 3; 1 & 2 & 1; 3 & 1 & −2⟧ ⇒ rows 1 and 2: (1 − 6, 3 + 2, −4 − 1) ∝ (1, −1, 1)
$$ λ = 6: A − 6I = ⟦−5 & 1 & 3; 1 & −1 & 1; 3 & 1 & −5⟧ ⇒ rows 1 and 2: (1 + 3, 3 + 5, 5 − 1) ∝ (1, 2, 1)
Check: A(1, 2, 1)^{T} = (6, 12, 6)^{T} = 6(1, 2, 1)^{T}. The eigenvectors are mutually orthogonal (A is symmetric).
$$ Normalising: N = ⟦−1/√2 & 1/√3 & 1/√6; 0 & −1/√3 & 2/√6; 1/√2 & 1/√3 & 1/√6⟧, and **N^{T}AN = diag(−2, 3, 6)**.
:::

## 3.8.2 Practice problems (with answers)

:::panel
1. Find the rank of the matrix with the rows (1, 2, 3), (2, 4, 6), (3, 6, 9). Answer: 1.
2. Test for consistency and solve: x + y + z = 3, x + 2y + 3z = 4, x + 4y + 9z = 6. Answer: unique solution x = 2, y = 1, z = 0.
3. Solve by Gauss elimination: x + y + z = 6, 2x + 3y − z = 5, 3x − y + 2z = 7. Answer: x = 1, y = 2, z = 3.
4. Find the eigenvalues of the matrix with the rows (3, 1), (1, 3). Answer: 2 and 4, with eigenvectors (1, −1) and (1, 1).
5. Let A have the rows (1, 2), (3, 2). Find the eigenvalues of A^{−1} and A^{2}. Answer: A has λ = −1, 4; A^{−1}: −1, 1/4; A^{2}: 1, 16.
6. Show that the eigenvalues of a triangular matrix are its diagonal elements.
:::

# Quick Revision

:::panel
- Elementary row operations: R_{i} ↔ R_{j}, R_{i} → kR_{i} (k ≠ 0), R_{i} → R_{i} + kR_{j}; they preserve rank and solutions.
- Echelon form: zero rows at the bottom, each leading entry to the right of the one above, zeros below pivots. Rank = number of non-zero rows in echelon form.
- AX = B: ρ(A) ≠ ρ([A : B]) ⇒ no solution; ρ(A) = ρ([A : B]) = n ⇒ unique; = r < n ⇒ infinitely many (n − r free parameters). AX = 0: non-trivial solutions iff ρ(A) < n.
- Gauss elimination: reduce to upper triangular, back substitute. Gauss-Jordan: reduce to identity, read the answer; also gives A^{−1}.
- Traffic flow: inflow = outflow at every intersection; free parameters describe possible flows; flows must be ≥ 0.
- Eigen: AX = λX, X ≠ 0; |A − λI| = 0. 3 × 3: λ^{3} − (trace)λ^{2} + (sum of principal minors)λ − |A| = 0.
- Properties: Σλ = trace, Πλ = |A|; triangular ⇒ diagonal entries; A^{−1} ⇒ 1/λ; A^{k} ⇒ λ^{k}; symmetric ⇒ real λ, orthogonal eigenvectors.
- Diagonalization: P (modal matrix, eigenvector columns), P^{−1}AP = D; A^{k} = PD^{k}P^{−1}; symmetric: N^{T}AN = D with orthonormal N.
:::

# 3.9 Important Exam Questions

:::panel
1. Define rank of a matrix. Find the rank of the matrix with the rows (2, 3, −1, −1), (1, −1, −2, −4), (3, 1, 3, −2), (6, 3, 0, −7) by reducing it to echelon form.
2. State the conditions for consistency of AX = B. Find a, b for which x + 2y + 3z = 6, x + 3y + 5z = 9, 2x + 5y + az = b has no solution, a unique solution, infinitely many solutions.
3. Solve by Gauss elimination: 2x + y + 4z = 12, 4x + 11y − z = 33, 8x − 3y + 2z = 20.
4. Solve by the Gauss-Jordan method: x + y + z = 9, 2x + y − z = 0, 2x + 5y + 7z = 52.
5. Compare the Gauss elimination and Gauss-Jordan methods.
6. Set up and solve the equations for a traffic network using conservation of flow at each intersection.
7. Define eigenvalues and eigenvectors. State their properties.
8. Find the eigenvalues and eigenvectors of the matrix with the rows (8, −6, 2), (−6, 7, −4), (2, −4, 3).
9. Diagonalize the matrix A with the rows (2, 2), (1, 3) and hence find A^{n}.
10. Reduce the matrix with the rows (8, −6, 2), (−6, 7, −4), (2, −4, 3) to diagonal form using an orthogonal transformation.
11. If the eigenvalues of A are 2, 3, 4, find the eigenvalues of A^{−1}, A^{2} and 3A, and the trace and determinant of A.
:::
