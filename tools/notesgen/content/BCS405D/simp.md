---
code: BCS405D
subject: Linear Algebra
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with proofs, diagrams and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Vector Spaces

## Vector space :: Define a vector space and write its axioms. Give examples. Prove that 0u = 0. [7 marks]

@1 sec 1.1

@no 1

@no 2

## Show that a set is a vector space :: (a) Show that the positive real numbers with x ⊕ y = xy and k ⊙ x = x^{k} form a vector space. (b) Is R² with the usual addition and k(a, b) = (ka, b) a vector space? [8 marks]

**(a)**

@1 ex 1 skip 1

**(b)**

@1 ex 2 skip 1

## Subspaces :: State and prove the test for a subspace. Show that the intersection of two subspaces is a subspace, but the union is in general not. [8 marks]

@1 sec 1.2

@no 3

## Test subsets :: Which of these are subspaces? (a) x + y + z = 0 in R³, (b) x + 2y = 1 in R², (c) xy ≥ 0 in R², (d) symmetric matrices, (e) 2 × 2 matrices with det A = 0. [7 marks]

A subset W is a subspace if it contains 0, all sums u + v and all multiples ku.

@1 ex 3 skip 1

## Linear combination and linear span :: Define linear combination and linear span. Show that span(S) is the smallest subspace that contains S. [6 marks]

@1 sec 1.3

@no 4

@no 5

## Linear combinations: solved problems :: (a) Write (−1, 3, −4) as a linear combination of (1, 2, −1) and (3, 1, 2). Is (−1, 3, 0) also one? (b) For which (a, b, c) is the vector in the span of (1, 2, 3), (0, 1, 2), (−1, 0, 1)? [8 marks]

**(a)**

@1 ex 4 skip 1

**(b)**

@1 ex 5 skip 1

@sub v = au_{1} => Let v = (−1, 3, −4), w = (−1, 3, 0), u_{1} = (1, 2, −1), u_{2} = (3, 1, 2). v = au_{1}

## Row space, column space and null space :: Define the row space, the column space and the null space of a matrix. How are their bases found? How are their dimensions related? [7 marks]

@1 sec 1.4

@no 6

## Bases of the three spaces :: Find bases of the row space, the column space and the null space of the matrix A with the rows (1, −2, 0, 3, −1), (2, −4, 1, 8, 0), (−1, 2, 1, −1, 3), (1, −2, 1, 5, 1). [8 marks]

@1 ex 6 skip 1

## Linear dependence and independence :: Define linearly dependent and independent vectors. Write the main facts and prove that vectors are dependent if and only if one of them is a linear combination of the others. [7 marks]

@1 sec 1.5

@no 7

@no 8

## Test for linear dependence :: Are these dependent? (a) (1, 2, 1), (1, 3, 2), (2, 1, −1); (b) 1 + t, t + t², 1 + t²; (c) e^{t}, e^{2t}. (d) If u, v, w are independent, show that u + v, v + w, w + u are independent. [9 marks]

@1 ex 7 skip 1

**(d)**

@1 ex 8 skip 1

@sub As in the last example, => From the first two c = −a and b = −a, and the third gives −2a = 0. So

## Basis and dimension :: Define basis and dimension. Show that each vector can be written with a basis in exactly one way. Write the main theorems on the dimension. [8 marks]

@1 sec 1.6

@no 9

@no 10

@no 11

@no 12

## Basis of a subspace :: (a) Show that (1, 1, 1), (1, 1, 0), (1, 0, 0) form a basis of R³. (b) Find a basis and the dimension of the subspace of R⁴ spanned by (1, 2, −1, 3), (2, 5, 0, 4), (1, 3, 1, 1), (3, 7, −1, 7) and extend it to a basis of R⁴. [9 marks]

**(a)**

@1 ex 9 skip 1

**(b)**

@1 ex 10 skip 1

## Dimension of a solution space, of a sum and of an intersection :: (a) Find a basis and the dimension of the solution space of x + 2y + z + 3w = 0, 2x + 4y + 3z + 7w = 0, 3x + 6y + 4z + 10w = 0. (b) U: x + y + z = 0 and W: x = y in R³. Find the dimensions of U, W, U ∩ W, U + W. [8 marks]

**(a)**

@1 ex 11 skip 1

**(b)**

@1 ex 12 skip 1

## Coordinates :: Define the coordinates of a vector relative to a basis. Find the coordinates of (a) (5, 3, 1) relative to (1, 1, 1), (1, 1, 0), (1, 0, 0), (b) 2 + 3t + t² relative to 1 + t, t + t², 1 + t². [8 marks]

@1 sec 1.7

**(a)**

@1 ex 13 skip 1

**(b)**

@1 ex 14 skip 1

@no 13

@no 14

@drop :::note Common mistakes

# Module 2: Linear Transformations

## Linear transformation :: Define a linear transformation with examples. Are these linear? (a) T(x, y) = (x + y, x − 2y, 3x), (b) T(x, y) = (x + 1, y), (c) T(x, y) = xy. [7 marks]

@2 sec 2.1

**The three mappings**

@2 ex 1 skip 1

@no 1

@no 2

## Find T from the images of a basis :: T: R² → R² is linear with T(1, 1) = (3, 1) and T(1, 2) = (5, 1). Find T(x, y). [5 marks]

A linear mapping is fixed by the images of a basis: write (x, y) with the basis and use T(au + bv) = aT(u) + bT(v).

@2 ex 2 skip 1

## Geometric transformations of the plane :: Write the matrices of the geometric linear transformations of R²: reflections, scaling, shear, projections and rotation. [9 marks]

@2 sec 2.2

@no 3

@no 4

## Composition and rotation :: (a) Find the matrix for: first a reflection in y = x, then a rotation by 90°. What is it? What happens in the other order? (b) Rotate (4, 2) by 90° and by 45°. [7 marks]

If first A and then B is used, the matrix is BA.

**(a)**

@2 ex 3 skip 1

**(b)**

@2 ex 4 skip 1

## Reflection in a line y = mx :: Derive the matrices of the projection on and the reflection in the line y = mx. Use them for the point (5, 0) and the line y = 2x. [7 marks]

@2 sec 2.2.1

**Point (5, 0), line y = 2x**

@2 ex 5 skip 1

@no 5

## Kernel and image :: Define the kernel and the image of a linear transformation and show that they are subspaces. State the rank–nullity theorem and its results. [8 marks]

@2 sec 2.3

**Rank–nullity theorem**

@2 sec 2.4

@no 6

@no 7

@no 8

@no 9

## Kernel, image, rank and nullity: R³ → R³ :: Find bases and dimensions of the kernel and the image of T(x, y, z) = (x + 2y − z, y + z, x + y − 2z). Verify the rank–nullity theorem. [8 marks]

@2 ex 6 skip 1

## Kernel and rank: more problems :: (a) Find the kernel and the rank of T(x, y, z, w) = (x − y + 2z + 3w, y − 4z + 3w, x − 2z + 6w). (b) Find a linear mapping R³ → R³ whose image is spanned by (1, 2, 3) and (4, 5, 6). (c) Find the kernel and the rank of F(A) = BA on the 2 × 2 matrices, B with the rows (1, 1), (2, 2). [10 marks]

**(a)**

@2 ex 7 skip 1

**(b)**

@2 ex 8 skip 1

**(c)**

@2 ex 9 skip 1

## Operations with linear transformations :: Explain sum, multiple, composition and power of linear transformations. For F(x, y) = (x + y, y) and G(x, y) = (2x, x − y) find 2F − 3G, F ∘ G, G ∘ F and F². [7 marks]

@2 sec 2.5

**Solution for F and G**

@2 ex 10 skip 1

@no 10

## Matrix representation :: Explain the matrix representation of a linear transformation. Show that the matrices of T in two bases are similar. [8 marks]

@2 sec 2.6

@no 11

@no 12

@no 13

## Matrix relative to given bases :: (a) Find the matrix of T(x, y) = (4x − 2y, x + y) relative to {(1, 1), (2, 1)}. (b) Find the matrix of T(x, y, z) = (2x − y + z, x + 3y − 2z) relative to {(1, 1, 1), (1, 1, 0), (1, 0, 0)} and {(1, 1), (1, 2)}. [9 marks]

**(a)**

@2 ex 11 skip 1

**(b)**

@2 ex 12 skip 1

## Derivative as a matrix :: Find the matrix, the rank and the nullity of D(f) = f′ on P_{3}(t) in the basis {1, t, t², t³}. [5 marks]

The columns are the coordinates of the images of the basis vectors.

@2 ex 13 skip 1

## Singular and non-singular transformations :: Define singular and non-singular transformations. Show that T is non-singular if and only if it is one-to-one. Test (a) T(x, y) = (x − y, x − 2y), (b) T(x, y) = (2x − 4y, 3x − 6y), (c) T(x, y, z) = (x + z, x + y + 2z, y + z). [8 marks]

@2 sec 2.7

**The three mappings**

@2 ex 14 skip 1

@no 14

## Invertible transformations :: Define an invertible linear transformation and show that its inverse is linear. Show that T(x, y, z) = (x + y, y + z, z + x) is invertible and find T^{−1}. [9 marks]

@2 sec 2.8

**T(x, y, z) = (x + y, y + z, z + x)**

@2 ex 15 skip 1

@no 15

@drop :::note Common mistakes

# Module 3: Eigenvalues and Eigenvectors

## Eigenvalues and eigenvectors :: Define eigenvalue and eigenvector. How are they found? Write their properties. Find them for the matrix with the rows (1, 4), (2, 3). [9 marks]

@3 sec 3.1

**Example**

@3 ex 1 skip 1

@no 1

@no 2

## Eigenvalues of a transformation on polynomials :: Find the eigenvalues and eigenvectors of T(f) = f + (t + 1)f′ on P_{2}(t). [7 marks]

@3 ex 2 skip 1

## Polynomials of matrices :: Define a polynomial of a matrix and write the rules. For A with the rows (1, 4), (2, 3) find 2A² − 3A + 5I and A² − 4A − 5I. [7 marks]

@3 sec 3.2

**Example: f(t) = 2t² − 3t + 5, g(t) = t² − 4t − 5**

@3 ex 3 skip 1

@sub The next theorem says => The Cayley–Hamilton theorem says

@no 3

## Cayley–Hamilton theorem :: State and prove the Cayley–Hamilton theorem. Write its applications. [9 marks]

@3 sec 3.3

@no 4

@no 5

@no 6

## Verify the theorem, find the inverse and A⁴ :: Verify the Cayley–Hamilton theorem for the matrix A with the rows (2, 1, 0), (1, 3, 1), (0, 1, 2). Find A^{−1} and A⁴ with it. [10 marks]

@3 ex 4 skip 1

## High powers with the theorem :: For A with the rows (1, 4), (2, 3) find (a) A⁸, (b) 2A⁴ − 8A³ − 9A² − 3A − 4I. [8 marks]

If Δ(A) = 0 and f(t) = q(t)Δ(t) + r(t), then f(A) = r(A).

**(a)**

@3 ex 5 skip 1

**(b)**

@3 ex 6 skip 1

## Eigenspaces :: Define eigenspace, algebraic and geometric multiplicity. When is a transformation diagonalizable? [6 marks]

@3 sec 3.4

@no 7

@no 8

## Eigenspaces: solved problems :: (a) Find the eigenvalues and bases of the eigenspaces of T(x, y, z) = (3x − y + z, 2y, x − y + 3z). Is T diagonalizable? (b) Show that the matrix with the rows (3, 1), (−1, 1) is not diagonalizable. [9 marks]

**(a)**

@3 ex 7 skip 1

**(b)**

@3 ex 8 skip 1

## Minimal polynomial :: Define the minimal polynomial and show that it divides the characteristic polynomial. Find it for the matrix with the rows (3, −1, 1), (0, 2, 0), (1, −1, 3). [8 marks]

@3 sec 3.5

**Example**

@3 ex 9 skip 1

@no 9

## Block matrices :: Explain the characteristic and the minimal polynomial of block triangular and block diagonal matrices. [6 marks]

@3 sec 3.6

@no 10

@no 11

## Polynomials of a block diagonal matrix :: Find the characteristic and the minimal polynomial of the matrix M with the diagonal blocks (3, 4; 0, 3), (1, 2; 3, 2) and (4). [8 marks]

@3 ex 10 skip 1

## Jordan canonical form :: Explain the Jordan canonical form. How are the sizes and the number of the blocks found? How is the matrix P found? [9 marks]

@3 sec 3.7

@no 12

@no 13

@no 14

@no 15

@no 16

@drop :::note Common mistakes

## Possible Jordan forms :: Find all possible Jordan forms for (a) Δ(t) = (t − 2)³(t − 5)², m(t) = (t − 2)²(t − 5), (b) Δ(t) = (t − 2)⁴, m(t) = (t − 2)². [7 marks]

The sizes of the blocks for λ add up to the exponent in Δ(t). The largest block has the exponent of m(t) as its size.

**(a)**

@3 ex 12 skip 1

**(b)**

@3 ex 13 skip 1

## Jordan form J and the matrix P :: Find the Jordan form J and P with P^{−1}AP = J for the matrix A with the rows (3, 1, 0), (−1, 1, 0), (1, 1, 2). [9 marks]

@3 ex 14 skip 1

## Jordan form: more problems :: Find J and P for the matrix with the rows (a) (1, 1, 1), (0, 1, 2), (0, 0, 1); (b) (4, 1, −1), (0, 3, 1), (0, 0, 3). [10 marks]

**(a)**

@3 ex 15 skip 1

**(b)**

@3 ex 16 skip 1

# Module 4: Inner Product Spaces

## Inner product space :: Define an inner product and an inner product space with examples. (a) Show that x_{1}y_{1} − x_{1}y_{2} − x_{2}y_{1} + 3x_{2}y_{2} is an inner product on R². (b) Is x_{1}y_{1} − x_{2}y_{2} one? [9 marks]

@4 sec 4.1

**(a)**

@4 ex 1 skip 1

**(b)**

@4 ex 2 skip 1

@no 1

@no 2

## Cauchy–Schwarz and triangle inequality :: Define length, distance and angle. State and prove the Cauchy–Schwarz inequality, the triangle inequality and the parallelogram law. [9 marks]

@4 sec 4.2

@no 3

@no 4

@no 5

## Length and angle: solved problems :: (a) For u = (1, 2, 2, 4), v = (2, −1, 2, 0) find the lengths, the distance and the angle. (b) For ⟨f, g⟩ = ∫ f g dt from 0 to 1, f = 3t − 1, g = t, find ⟨f, g⟩, ‖g‖ and k for which t and 3t − k are orthogonal. (c) For ⟨A, B⟩ = tr(B^{T}A) find the angle between A with the rows (1, 2), (3, 4) and B with the rows (2, 0), (−1, 1). [9 marks]

**(a)**

@4 ex 3 skip 1

**(b)**

@4 ex 4 skip 1

**(c)**

@4 ex 5 skip 1

## Orthogonal complement :: Define the orthogonal complement and write its properties. Find a basis of W^{⟂} for W spanned by (1, 0, 1, 1) and (1, 2, 0, 1) in R⁴. [7 marks]

@4 sec 4.3

**Example**

@4 ex 6 skip 1

@no 6

## Orthogonal sets and bases :: Show that an orthogonal set of non-zero vectors is linearly independent. What is an orthogonal matrix? Show that (1, 1, 1), (1, −2, 1), (1, 0, −1) is an orthogonal basis and write (4, 1, 2) in it. [9 marks]

@4 sec 4.4

**Example**

@4 ex 7 skip 1

@no 7

## Projections :: Define the orthogonal projection on a line and on a subspace. State and prove the best approximation theorem. [8 marks]

@4 sec 4.5

@no 8

## Projection on a plane :: Find the projection of (1, 2, 3) on the subspace spanned by (2, 5, −1) and (−2, 1, 1), and the distance from it. [6 marks]

@4 ex 8 skip 1

@sub u_{1} · u_{2} = −4 => Let u_{1} = (2, 5, −1), u_{2} = (−2, 1, 1), v = (1, 2, 3). u_{1} · u_{2} = −4

## Projection matrix :: Explain the projection matrix and its properties. Find it for the plane spanned by (1, 2, 2)/3 and (2, 1, −2)/3 and project (1, 5, −1). [7 marks]

@4 sec 4.5.1

**Example**

@4 ex 9 skip 1

@no 9

## Gram–Schmidt process :: Explain the Gram–Schmidt process. Find an orthonormal basis of R³ from (1, 1, 0), (1, 0, 1), (0, 1, 1). [10 marks]

@4 sec 4.6

**Example**

@4 ex 10 skip 1

@no 10

@no 11

## Gram–Schmidt process for polynomials :: Apply the Gram–Schmidt process to 1, t, t² with ⟨f, g⟩ = ∫ f g dt from 0 to 1. [7 marks]

The rule is w_{k} = v_{k} − (projections of v_{k} on the vectors w already found).

@4 ex 11 skip 1

## QR factorization :: Explain the QR factorization. Find it for the matrix with the columns (1, 2, 2) and (4, 5, 2). [8 marks]

@4 sec 4.7

**Example**

@4 ex 12 skip 1

@no 12

@no 13

## QR factorization of a 3 × 3 matrix :: Find the QR factorization of the matrix with the columns (1, 1, 0), (1, 0, 1), (0, 1, 1). [7 marks]

@4 ex 13 skip 1

@sub The Gram–Schmidt process for these vectors was done above: => The Gram–Schmidt process for these vectors gives

## Least squares problem :: What is a least squares solution? Derive the normal equations. What is the least square error? [7 marks]

@4 sec 4.8

@no 14

@no 15

@no 16

@drop :::note Common mistakes

## Least squares solution and error :: Find the least squares solution of Ax = b and the error for A with the columns (1, 2, 2), (4, 5, 2) and b = (1, 5, −1), with the normal equations and with A = QR. [9 marks]

$$ A = ⟦1 & 4; 2 & 5; 2 & 2⟧, Q = ⟦frac 1 // 3⟧ ⟦1 & 2; 2 & 1; 2 & −2⟧, R = ⟦3 & 6; 0 & 3⟧

@4 ex 14 skip 1

@sub (Q and R were found above): => (Gram–Schmidt for the columns gives Q and R):

## Least squares line and parabola :: (a) Fit a line to (1, 1), (2, 3), (3, 4), (4, 4). (b) Fit a parabola to (−2, 5), (−1, 1), (0, 0), (1, 1), (2, 3). Find the least square errors. [10 marks]

**(a)**

@4 ex 15 skip 1

**(b)**

@4 ex 16 skip 1

# Module 5: Optimization Techniques in Linear Algebra

## Diagonalization :: When is a matrix diagonalizable? Prove the theorem. Diagonalize the matrix with the rows (3, −1, 1), (0, 2, 0), (1, −1, 3) and find A⁵. [10 marks]

@5 sec 5.1

**Example**

@5 ex 1 skip 1

@sub In module 3 we found λ = 2 with => Δ(t) = (t − 2)[(t − 3)² − 1] = (t − 2)²(t − 4). From (A − λI)v = 0 we get λ = 2 with

@no 1

## Real symmetric matrices :: State the spectral theorem. Prove that eigenvectors of a symmetric matrix for different eigenvalues are orthogonal. Write the steps of the orthogonal diagonalization. [7 marks]

@5 sec 5.2

@no 2

@no 3

## Orthogonal diagonalization: solved problems :: Diagonalize orthogonally (a) the matrix with the rows (6, −2), (−2, 3), (b) the matrix with the rows (3, 1, 1), (1, 3, 1), (1, 1, 3). [10 marks]

**(a)**

@5 ex 2 skip 1

**(b)**

@5 ex 3 skip 1

## Quadratic forms :: Define a quadratic form and its matrix. State the principal axes theorem. Explain the classification of quadratic forms. [9 marks]

@5 sec 5.3

@no 4

@no 5

## Reduce a quadratic form :: Remove the mixed term of Q = 6x² − 4xy + 3y² with an orthogonal transformation. Classify Q. Which curve is Q = 14? [7 marks]

@5 ex 4 skip 1

@sub (see the example of orthogonal diagonalization). => with the unit eigenvectors (2, −1)/√5 and (1, 2)/√5, because t² − 9t + 14 = (t − 7)(t − 2).

## Classify quadratic forms :: Write the matrices and classify: (a) x² + 5y² + 6z² + 4xy − 2xz, (b) x² + 4xy + y², (c) −2x² + 2xy − 3y², (d) x² − 2xy + y². [7 marks]

@5 ex 5 skip 1

## Hessian matrix :: Define the Hessian matrix. How does it show the kind of a critical point? Find and classify the critical points of x³ + y³ − 3xy. [9 marks]

@5 sec 5.4

**Example**

@5 ex 6 skip 1

@no 6

## Method of steepest descent :: Explain the method of steepest descent with its algorithm. Derive the step size for a quadratic function and write the properties. [8 marks]

@5 sec 5.5

@drop :::fig Path of steepest

@no 7

## Steepest descent: solved problem :: Minimize x² + xy + y² − 3x by steepest descent from (0, 0). Do four steps and compare with the exact minimum. [8 marks]

@5 ex 7 skip 1

@5 fig Path of steepest

## Singular value decomposition :: State and explain the singular value decomposition. Write the steps, its meaning and its uses. [10 marks]

@5 sec 5.6

@no 8

@no 9

## SVD of a 2 × 2 matrix :: Find the SVD of the matrix with the rows (4, 0), (3, 5) and its best approximation of rank 1. [9 marks]

@5 ex 8 skip 1

## SVD of a 3 × 2 matrix :: Find the SVD of the matrix with the rows (1, 1), (1, 1), (1, −1). [8 marks]

@5 ex 9 skip 1

## Dimensionality reduction and PCA :: What is dimensionality reduction? Explain principal component analysis with its algorithm. Why are the eigenvectors of the covariance matrix used? [10 marks]

@5 sec 5.7

@no 10

@drop :::note Common mistakes

## PCA: solved problem :: Find the principal components of (1, 2), (2, 1), (3, 4), (4, 3), (5, 5). Reduce the data to one dimension. How much of the variance is kept? [9 marks]

@5 ex 10 skip 1
