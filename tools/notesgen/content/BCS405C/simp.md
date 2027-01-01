---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with proofs, diagrams, algorithms and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Vector Calculus

## Functions of several variables :: What is a function of several variables? Explain level curves and limits. Describe the level curves of x² + 4y² and show that xy/(x² + y²) has no limit at (0, 0). [7 marks]

@1 sec 1.1

**Examples**

@1 ex 1 skip 1

@no 1

## Taylor polynomials in one variable :: Define the derivative and the Taylor polynomial of a function of one variable. Find the Taylor polynomial of degree 4 of x⁴ at 1 and the Maclaurin series of e^{x} sin x up to x³. [7 marks]

@1 sec 1.2

@1 sec 1.2.1

**Solution of the two problems**

@1 ex 2 skip 1

@no 2

## Partial derivatives and the gradient :: Define partial derivative, gradient and directional derivative. Show that the gradient points in the direction of the steepest increase. [8 marks]

@1 sec 1.3

@no 3

## Gradient and directional derivative :: For f(x, y) = x³y + 2xy² find the gradient at (1, 2), the directional derivative in the direction of (3, 4), and the direction of the fastest decrease. [6 marks]

**Formulas.** ∇f = (∂f/∂x, ∂f/∂y) and D_{u} f = ∇f · u with a unit vector u. f decreases fastest in the direction −∇f.

@1 ex 3 skip 1

## Chain rule :: State the chain rule for functions of several variables. Find df/dt for f = x² + 3y, x = cos t, y = sin t, and the partial derivatives of f = x²y, x = s + t, y = s − t at s = 2, t = 1. [8 marks]

@1 sec 1.3.1

@1 sec 1.3.2

**Solution of the two problems**

@1 ex 4 skip 1

@no 4

## Jacobian matrix :: Define the Jacobian matrix of a vector-valued function and write its uses. Find the Jacobian of (x²y, 5x + sin y) at (1, 0) and of (x² + y², 2xy). [8 marks]

@1 sec 1.4

**Solution of the problems**

@1 ex 5 skip 1

@no 5

@no 6

@no 7

## Gradient of Ax and of the least-squares loss :: Show that the gradient of f(x) = Ax is A. Find the gradient of the least-squares loss of a linear model with the chain rule. [8 marks]

**Gradient of Ax**

@1 ex 6 skip 1

**Least-squares loss**

@1 ex 7

## Gradients of matrices :: Explain the gradient of a matrix with respect to a vector or a matrix. What does flattening mean? [7 marks]

@1 sec 1.5

@no 8

@no 9

## Derivative of Ax with respect to A :: Find the derivative of f = Ax with respect to the matrix A. [6 marks]

@1 ex 8 skip 1

## Derivative of a matrix product :: Let R be an M × N matrix and K = R^{T}R. Find dK/dR. [6 marks]

The derivative of a matrix with respect to a matrix has one entry for each pair of entries: ∂K_{pq}/∂R_{ij}.

@1 ex 9 skip 1

## Identities for computing gradients :: Write the useful identities for computing gradients. [6 marks]

@1 sec 1.6

@no 10

## Gradient of a quadratic form :: Prove that the gradient of x^{T}Bx is x^{T}(B + B^{T}). Calculate it for a 2 × 2 matrix. [7 marks]

@1 ex 10

## Hessian matrix :: Define higher-order partial derivatives and the Hessian matrix. Find the Hessian of x³ + 2xy² + e^{xy} at (1, 0). [6 marks]

@1 sec 1.7

**Example**

@1 ex 11 skip 1

@no 11

## Linearization and multivariate Taylor series :: Explain linearization and the multivariate Taylor series. Estimate √(3.02² + 3.97²) with a linearization. [8 marks]

@1 sec 1.8

**Estimate of √(3.02² + 3.97²)**

@1 ex 12 skip 1

@no 12

@no 13

@no 14

@drop :::note Common mistakes

## Taylor series in two variables :: (a) Expand x²y + 3y − 2 in powers of x − 1 and y + 2. (b) Expand e^{x} log(1 + y) in powers of x and y up to the terms of the third degree. [10 marks]

Use Taylor's formula for two variables with δ_{1} = x − a and δ_{2} = y − b.

**(a)**

@1 ex 13 skip 1

**(b)**

@1 ex 14 skip 1

# Module 2: Applications of Vector Calculus

## Gradients in a deep network :: Explain the gradients in a deep network. Write the partial derivatives of the loss with respect to the parameters of each layer. [8 marks]

@2 sec 2.1

## Backpropagation algorithm :: Explain the backpropagation algorithm with its forward pass and backward pass. [10 marks]

@2 sec 2.2

@2 sec 2.2.1

@no 1

## One step of backpropagation :: Do one step of backpropagation for a network with 2 inputs, 2 hidden neurons and 1 output (sigmoid). [10 marks]

@2 ex 1

## Automatic differentiation :: What is automatic differentiation? Compare it with symbolic and numerical differentiation. Compare the forward and the reverse mode. [8 marks]

@2 sec 2.3

## Computation graph :: Explain the computation graph and the general rule of automatic differentiation. Find the gradient of f = x_{1}x_{2} + sin x_{1} at (2, 3). [7 marks]

@2 sec 2.3.1

@drop :::fig Computation graph

**Example: f = x_{1}x_{2} + sin x_{1} at (2, 3)**

@2 ex 3 skip 1

@no 2

@no 3

## Automatic differentiation of a given function :: For f(x) = √(x² + e^{x²}) + cos(x² + e^{x²}) draw the computation graph and find df/dx by automatic differentiation. [10 marks]

@2 ex 2 skip 1

@2 fig Computation graph

## Gradient of a quadratic cost :: Find the gradient and the Hessian of the quadratic cost J(x) = (1/2)x^{T}Ax − b^{T}x + c. When does it have exactly one minimum? [7 marks]

@2 sec 2.4

@no 4

## Minimum of a quadratic cost :: For J(x) = 2x_{1}² + x_{1}x_{2} + (3/2)x_{2}² − x_{1} − 2x_{2} write A and b, find the gradient and the minimum. [6 marks]

@2 ex 4 skip 1

## Gradient descent and the learning rate :: Explain gradient descent. How is the learning rate chosen? Show that it converges for a quadratic cost if 0 < α < 2/λ_{max}. [9 marks]

@2 sec 2.5

@no 5

@no 6

## Steps of gradient descent :: Do three steps of gradient descent with α = 0.2 for J(x) = 2x_{1}² + x_{1}x_{2} + (3/2)x_{2}² − x_{1} − 2x_{2} from (0, 0). What is the largest possible learning rate? [7 marks]

@2 ex 5 skip 1

## Effect of the learning rate :: Minimize J(w) = w² from w = 4 with the learning rates 0.1, 0.4, 0.5, 1 and 1.1. What do you see? [6 marks]

@2 ex 6 skip 1

@2 fig Gradient descent for a quadratic

## Gradient of the mean squared error :: Derive the gradient of the mean squared error of a linear model and the normal equations. [8 marks]

@2 sec 2.6

@no 7

@drop :::note Common mistakes

## Fit a line to three points :: Fit a line to the points (1, 2), (2, 3), (3, 5) with the normal equations and with two steps of gradient descent (α = 0.1). [9 marks]

@2 ex 7 skip 1

# Module 3: Convex Optimization-1

## Local and global optima :: Define local and global optima. State the first-order and the second-order condition. [7 marks]

@3 sec 3.1

@3 sec 3.1.1

@no 1

## Optima of a function of one variable :: Find all local optima of f(x) = 3x⁴ − 4x³ − 12x² + 5. Which one is global? Find the largest value for −2 ≤ x ≤ 3. [6 marks]

@3 ex 1 skip 1

## Convex sets :: Define a convex set with examples. Prove that the intersection of two convex sets is convex, and that a half-space and a ball are convex. [8 marks]

@3 sec 3.2

**Half-space and ball are convex**

@3 ex 2 skip 1

@no 2

## Convex functions :: Define a convex function. Explain the three tests for convexity and the operations that keep convexity. [8 marks]

@3 sec 3.3

## Test functions for convexity :: (a) Show with the definition that x² is convex. (b) Are e^{x}, x log x, x³ and −log x convex? [6 marks]

**(a)**

@3 ex 3 skip 1

**(b)**

@3 ex 4 skip 1

## Local minimum of a convex function :: Prove that every local minimum of a convex function is a global minimum. Why is convexity useful? [6 marks]

A function f is **convex** if f(θx + (1 − θ)y) ≤ θf(x) + (1 − θ)f(y) for all x, y and 0 ≤ θ ≤ 1.

@3 sec 3.3.1

@no 3

@no 4

## Separating hyperplanes :: State and explain the separating hyperplane theorem. Write its uses. Find a separating line for the discs x² + y² ≤ 1 and (x − 4)² + (y − 3)² ≤ 4. [9 marks]

@3 sec 3.4

**Separating line for the two discs**

@3 ex 5 skip 1

@no 5

## Hessian matrix in optimization :: Explain how the Hessian matrix is used to find the kind of a stationary point. [7 marks]

@3 sec 3.5

@no 6

@no 7

@no 8

## Stationary points of a function of two variables :: Find and classify the stationary points of f(x, y) = x³ + y³ − 3x − 12y + 20. [6 marks]

With D = f_{xx}f_{yy} − f_{xy}²: D > 0 and f_{xx} > 0 is a minimum, D > 0 and f_{xx} < 0 a maximum, D < 0 a saddle point.

@3 ex 6 skip 1

## Optimum with the Hessian :: (a) Find the optimum of f = x² + y² + z² − xy + yz + x − 2z. (b) Show that 2x² + 3y² − 2xy + x is convex and find its minimum. [8 marks]

**(a)**

@3 ex 7 skip 1

**(b)**

@3 ex 8 skip 1

## Optimization using gradient descent :: Explain optimization using gradient descent. Do four steps for f = (x − 3)² + 4(y + 1)² from (0, 0) with the step size 0.1. [9 marks]

@3 sec 3.6

**Four steps for f = (x − 3)² + 4(y + 1)²**

@3 ex 9 skip 1

@no 9

## Three-point interval search :: Explain the three-point interval search. Find the minimum of x² + 54/x in [1, 9]. [9 marks]

@3 sec 3.7

@3 sec 3.7.1

**Minimum of x² + 54/x in [1, 9]**

@3 ex 10 skip 1

@no 10

## Fibonacci search :: Explain the Fibonacci search method. Minimize x² − 6x + 2 in [0, 8] with n = 5. [10 marks]

@3 sec 3.7.2

**Minimum of x² − 6x + 2 in [0, 8]**

@3 ex 11 skip 1

@no 11

@no 12

## Maximum with the Fibonacci search :: Maximize x(6 − x) + 1 in [0, 8] with the Fibonacci search, n = 6. [7 marks]

The first two points are x_{1} = a + (F_{n−2}/F_{n})L and x_{2} = a + (F_{n−1}/F_{n})L with the Fibonacci numbers 1, 1, 2, 3, 5, 8, 13. Each new point is a + b − (old point).

@3 ex 12 skip 1

## Compare the search methods :: Compare the three-point interval search and the Fibonacci search. [5 marks]

Both methods find the optimum of a **unimodal** function of one variable without derivatives.

@3 sec 3.7.3

@drop :::note Common mistakes

# Module 4: Convex Optimization-2

## Unconstrained optimization :: What is unconstrained optimization? Explain the general form of the methods and the descent direction. [5 marks]

@4 sec 4.1

A method **stops** if the gradient is almost 0, if x or f hardly changes, or after a maximum number of steps.

## Method of steepest descent :: Explain the method of steepest descent (ascent) with its algorithm. Derive the step size for a quadratic function. [10 marks]

@4 sec 4.2

@no 1

@no 2

## Steepest descent: solved problem :: Minimize f(x, y) = x − y + 2x² + 2xy + y² by steepest descent from (0, 0). [9 marks]

@4 ex 1 skip 1

## Steepest ascent: solved problem :: Maximize f(x, y) = 4x + 6y − 2x² − 2xy − 2y² by steepest ascent from (1, 1). [8 marks]

In each step go in the direction of the gradient, x_{k+1} = x_{k} + γg, with the γ that makes f largest on this line.

@4 ex 2 skip 1

## Line search :: Explain exact and inexact line search. Use the backtracking line search for f = x² + 4y² at (2, 1). [7 marks]

**Exact line search:** choose the γ for which φ(γ) = f(x − γg) is smallest, from φ′(γ) = 0.

@4 sec 4.2.1

**Example: f = x² + 4y², x_{0} = (2, 1), c = 0.1, factor 1/2**

@4 ex 3 skip 1

@no 3

## Newton–Raphson method :: Derive the Newton–Raphson method for optimization and write its algorithm, advantages and disadvantages. [10 marks]

@4 sec 4.3

@no 4

@no 5

@no 6

@no 7

## Newton–Raphson in one variable :: Find the minimum of x⁴ − 3x³ + 2 with the Newton–Raphson method from x = 3. [6 marks]

Formula: x_{k+1} = x_{k} − f′(x_{k})/f″(x_{k}).

@4 ex 4 skip 1

## Newton–Raphson in two variables :: (a) Minimize x − y + 2x² + 2xy + y² with Newton's method from (0, 0). (b) Do Newton steps for x⁴ + y⁴ − 4xy from (1.5, 1.2). [9 marks]

Formula: x_{k+1} = x_{k} − H^{−1}∇f(x_{k}).

**(a)**

@4 ex 5 skip 1

**(b)**

@4 ex 6 skip 1

## When Newton's method fails :: What does Newton's method do for x³ − 3x from 2, −2 and 0? What are quasi-Newton methods? [6 marks]

@4 ex 7 skip 1

**Quasi-Newton methods**

@4 sec 4.3.1

## Steepest descent and Newton–Raphson compared :: Compare the method of steepest descent and the Newton–Raphson method. [5 marks]

@4 sec 4.3.2

**Result:** start with steepest descent far from the solution and use Newton's method near it.

## Batch and stochastic gradient descent :: Explain batch gradient descent and stochastic gradient descent. Why does SGD work? Explain the learning rate schedule. [9 marks]

@4 sec 4.4

@4 sec 4.4.1

@4 sec 4.4.2

## Mini-batch gradient descent :: Explain mini-batch gradient descent. Compare batch, stochastic and mini-batch gradient descent. [8 marks]

@4 sec 4.4.3

**Number of updates: an example**

@4 ex 9

@no 8

@no 9

## The three variants: solved problem :: Fit ŷ = wx to (1, 2), (2, 3), (3, 7), (4, 8) with batch gradient descent, SGD and mini-batch gradient descent (α = 0.05, start w = 0). [10 marks]

@4 ex 8 skip 1

## Practical tips for gradient descent :: How are the learning rate and the features prepared for gradient descent? Explain learning curves and early stopping. [5 marks]

@4 sec 4.4.4

@drop :::note Common mistakes

# Module 5: Advanced Optimization

## Problems of plain gradient descent :: Write the problems of plain gradient descent in deep learning and the two main ideas to improve it. [6 marks]

@5 sec 5.1

## Momentum-based gradient descent :: Explain momentum-based gradient descent. Why does it reduce the zigzag? What is its limit for a constant gradient? [8 marks]

@5 sec 5.2

@5 fig Twelve steps

## Nesterov accelerated gradient :: Explain the Nesterov accelerated gradient. Compare plain gradient descent, momentum and Nesterov for J(w) = w² from w = 4 (α = 0.1, β = 0.9). [9 marks]

@5 sec 5.2.1

@drop :::fig Twelve steps

**Comparison for J(w) = w²**

@5 ex 1 skip 1

@no 1

## Adagrad :: Explain the Adagrad algorithm with its advantages and disadvantage. Do three steps for J(w) = w² from w = 4 with α = 1. [8 marks]

@5 sec 5.3

**Three steps for J(w) = w²**

@5 ex 2 skip 1

@no 2

## RMSprop :: Explain RMSprop. How does it improve Adagrad? Do three steps for J(w) = w² from w = 4 with α = 0.5, ρ = 0.9. [8 marks]

@5 sec 5.4

**Three steps for J(w) = w²**

@5 ex 3 skip 1

@no 3

## Adam :: Explain the Adam algorithm. Why is the bias correction needed? [9 marks]

@5 sec 5.5

@no 4

@no 5

## Adam: solved problem :: (a) Do two steps of Adam for J(w) = w² from w = 4 with α = 0.5, β_{1} = 0.9, β_{2} = 0.999. (b) Compare the first step of plain gradient descent (α = 0.09) and Adam (α = 0.5) for x² + 10y² from (4, 1). [8 marks]

**(a)**

@5 ex 4 skip 1

**(b)**

@5 ex 5 skip 1

## Comparison of the optimizers :: Compare SGD, momentum, Nesterov, Adagrad, RMSprop and Adam. [7 marks]

In the table g is the gradient, α the learning rate.

@5 sec 5.5.1

## Non-convex optimization :: What is non-convex optimization? Compare it with convex optimization. [5 marks]

@5 sec 5.6

**What can be reached:** gradient descent goes to a critical point. Different starting points can give different results, so the training is often repeated, and noise (SGD) and momentum are used.

## Convergence to critical points :: Show that gradient descent converges to critical points for an L-smooth function. How many steps guarantee |∇f| ≤ 0.1 for L = 4 and f(x_{0}) − f* = 2? [9 marks]

@5 sec 5.6.1

**Number of steps**

@5 ex 6 skip 1

@no 6

## Saddle points :: What is a saddle point? Why are saddle points important in high dimensions? Show the path of gradient descent near the saddle point of x⁴/4 − x²/2 + y²/2. [9 marks]

@5 sec 5.6.2

**Example**

@5 ex 7 skip 1

@no 7

## Methods to escape from saddle points :: Explain the methods to escape from saddle points. Compare Newton, gradient descent and saddle-free Newton for x² − y² at (1, 0.5). [8 marks]

@5 sec 5.7.1

**Comparison at (1, 0.5)**

@5 ex 8 skip 1

@no 8

## Min–max problems :: Explain min–max (saddle-point) problems, gradient descent–ascent and the extragradient method with the example f(x, y) = xy. [8 marks]

@5 sec 5.7.2

**Example f(x, y) = xy**

@5 ex 9 skip 1

@no 9

@drop :::note Common mistakes
