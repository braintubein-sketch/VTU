---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 2
title: Applications of Vector Calculus
syllabus: Backpropagation and automatic differentiation, gradients in a deep network, the gradient of quadratic cost, descending the gradient of cost, the gradient of mean squared error. (Texts: Deisenroth, Faisal and Ong, Mathematics for Machine Learning; Bubeck, Convex Optimization: Algorithms and Complexity) 
---

# 2.1 Gradients in a Deep Network

A **deep network** computes a function with many levels, one inside the other:

**y = f_{K}(f_{K−1}(… f_{2}(f_{1}(x)) …))**

Here x is the input (for example a picture), y the observation (for example a class label), and each layer f_{i} has its own parameters. The layer i is

**f_{i} = σ(A_{i−1} f_{i−1} + b_{i−1}), f_{0} = x**

- **A** is the matrix of **weights**, **b** the vector of **biases**.
- **σ** is the **activation function**, for example the sigmoid 1/(1 + e^{−z}), tanh or ReLU max(0, z). It is applied to each component.
- θ_{i} = {A_{i}, b_{i}} are the parameters of one layer.

:::fig A network with three layers of parameters: values go forward, gradients go backward
type: draw
size: 460 142
line 47.9 39.4 131.5 26.9 thin
line 47.9 41.8 131.5 54.3 thin
line 47.3 43.9 132.2 82.1 thin
line 46.4 45.4 133.1 110.4 thin
line 47.3 67.3 132.2 29.1 thin
line 47.9 69.4 131.5 56.9 thin
line 47.9 71.8 131.5 84.3 thin
line 47.3 73.9 132.2 112.1 thin
line 46.4 95.8 133.1 30.8 thin
line 47.3 97.3 132.2 59.1 thin
line 47.9 99.4 131.5 86.9 thin
line 47.9 101.8 131.5 114.3 thin
line 148 25.6 231.4 25.6 thin
line 147.7 27.9 231.8 53.1 thin
line 146.9 29.7 232.6 81.2 thin
line 145.9 31 233.6 109.8 thin
line 147.7 53.3 231.8 28.1 thin
line 148 55.6 231.4 55.6 thin
line 147.7 57.9 231.8 83.1 thin
line 146.9 59.7 232.6 111.2 thin
line 146.9 81.5 232.6 30 thin
line 147.7 83.3 231.8 58.1 thin
line 148 85.6 231.4 85.6 thin
line 147.7 87.9 231.8 113.1 thin
line 145.9 110.2 233.6 31.4 thin
line 146.9 111.5 232.6 60 thin
line 147.7 113.3 231.8 88.1 thin
line 148 115.6 231.4 115.6 thin
line 247.3 28.9 332.2 67.1 thin
line 247.9 56.8 331.5 69.3 thin
line 247.9 84.4 331.5 71.9 thin
line 247.3 112.3 332.2 74.1 thin
circle 40 40.6 8 thin fill=cream
text 40 37.8 "" center bold size=7.2
circle 40 70.6 8 thin fill=cream
text 40 67.8 "" center bold size=7.2
circle 40 100.6 8 thin fill=cream
text 40 97.8 "" center bold size=7.2
circle 140 25.6 8 thin fill=blue
text 140 22.8 "" center bold size=7.2
circle 140 55.6 8 thin fill=blue
text 140 52.8 "" center bold size=7.2
circle 140 85.6 8 thin fill=blue
text 140 82.8 "" center bold size=7.2
circle 140 115.6 8 thin fill=blue
text 140 112.8 "" center bold size=7.2
circle 240 25.6 8 thin fill=blue
text 240 22.8 "" center bold size=7.2
circle 240 55.6 8 thin fill=blue
text 240 52.8 "" center bold size=7.2
circle 240 85.6 8 thin fill=blue
text 240 82.8 "" center bold size=7.2
circle 240 115.6 8 thin fill=blue
text 240 112.8 "" center bold size=7.2
circle 340 70.6 8 thin fill=green
text 340 67.8 "" center bold size=7.2
text 40 130 "x = f_{0}" center bold size=7.6
text 140 130 "f_{1}" center bold size=7.6
text 240 130 "f_{2}" center bold size=7.6
text 340 130 "f_{3} = ŷ" center bold size=7.6
arrow 348 70.6 399.4 70.6 navy
poly 409 60.6 443 60.6 443 80.6 409 80.6 thin fill=pink
text 426 67.7 "L" center bold size=8
text 90 130 "A_{0}, b_{0}" center size=7
text 190 130 "A_{1}, b_{1}" center size=7
text 290 130 "A_{2}, b_{2}" center size=7
arrow 40 9.6 104 9.6 navy
text 109 7 "forward pass: values" left bold size=7.2
arrow 430 9.6 366 9.6 red
text 361 7 "backward pass: gradients" right bold size=7.2
:::

To **train** the network we minimize the **loss**, for example the squared loss

**L(θ) = |y − f_{K}(θ, x)|²**

For this we need the partial derivatives of L with respect to **all** parameters. The chain rule gives:

$$ ⟦frac ∂L // ∂θ_{K−1}⟧ = ⟦frac ∂L // ∂f_{K}⟧ ⟦frac ∂f_{K} // ∂θ_{K−1}⟧

$$ ⟦frac ∂L // ∂θ_{K−2}⟧ = ⟦frac ∂L // ∂f_{K}⟧ ⟦frac ∂f_{K} // ∂f_{K−1}⟧ ⟦frac ∂f_{K−1} // ∂θ_{K−2}⟧

$$ **⟦frac ∂L // ∂θ_{i}⟧ = ⟦frac ∂L // ∂f_{K}⟧ ⟦frac ∂f_{K} // ∂f_{K−1}⟧ … ⟦frac ∂f_{i+2} // ∂f_{i+1}⟧ ⟦frac ∂f_{i+1} // ∂θ_{i}⟧**

There are two kinds of factors: the derivative of the output of a layer with respect to its **input** (∂f_{i+1}/∂f_{i}), and with respect to its **parameters** (∂f_{i+1}/∂θ_{i}).

**The main point:** if the derivatives ∂L/∂θ_{i+1} are already known, most of the product can be **used again** for ∂L/∂θ_{i}. So the gradients are calculated from the last layer to the first one. This is **backpropagation**.

# 2.2 Backpropagation

**Backpropagation** is an efficient method to compute the gradient of a loss function with respect to the parameters of a network. It uses the chain rule from the output **backwards** to the input.

**Why is it needed?** An explicit formula for the derivative often becomes very long. For

f(x) = √(x² + e^{x²}) + cos(x² + e^{x²})

the chain rule gives

$$ ⟦frac df // dx⟧ = 2x ⟦frac 1 // 2√(x² + e^{x²})⟧ (1 + e^{x²}) − 2x sin(x² + e^{x²}) (1 + e^{x²})

The same part x² + e^{x²} occurs again and again. A computer would calculate it several times, and the gradient would be more expensive than the function itself. Backpropagation calculates each part once.

## 2.2.1 The algorithm

**Forward pass.** For the layers l = 1, 2, …, K calculate and store

**z^{(l)} = W^{(l)} a^{(l−1)} + b^{(l)}, a^{(l)} = σ(z^{(l)}), a^{(0)} = x**

and the loss L.

**Backward pass.** Use the **error signal** δ^{(l)} = ∂L/∂z^{(l)}. (∘ means: multiply component by component.)

1. Output layer: **δ^{(K)} = ∂L/∂a^{(K)} ∘ σ′(z^{(K)})**
2. Hidden layers, l = K − 1, …, 1: **δ^{(l)} = (W^{(l+1)})^{T} δ^{(l+1)} ∘ σ′(z^{(l)})**
3. Gradients: **∂L/∂W^{(l)} = δ^{(l)} (a^{(l−1)})^{T}, ∂L/∂b^{(l)} = δ^{(l)}**

**Update:** W^{(l)} ← W^{(l)} − α ∂L/∂W^{(l)}, b^{(l)} ← b^{(l)} − α ∂L/∂b^{(l)}, with the learning rate α.

| Activation | Formula | Derivative |
|---|---|---|
| Sigmoid | σ(z) = 1/(1 + e^{−z}) | σ(z)(1 − σ(z)) |
| tanh | (e^{z} − e^{−z})/(e^{z} + e^{−z}) | 1 − tanh² z |
| ReLU | max(0, z) | 1 for z > 0, 0 for z < 0 |

**Cost:** the backward pass costs about the same as the forward pass, independent of the number of parameters. With finite differences we would need one forward pass for **each** parameter.

**Problem:** the product of many factors σ′ ≤ 1/4 (sigmoid) becomes very small in deep networks. This is the **vanishing gradient** problem. ReLU, good starting values and skip connections help.

:::note Example 1 (One step of backpropagation)
**Question.** A network has 2 inputs, 2 hidden neurons and 1 output, all with the sigmoid function. Input x = (1, 0.5), target t = 1, loss L = (1/2)(o − t)², learning rate α = 0.5. Do one step of backpropagation with these weights:

$$ W^{(1)} = ⟦0.2 & 0.4; 0.5 & 0.3⟧, b^{(1)} = ⟦0.1; 0.1⟧, W^{(2)} = ⟦0.6 & 0.9⟧, b^{(2)} = 0.2

**Solution.** **Forward pass.**

z_{1} = 0.2 × 1 + 0.4 × 0.5 + 0.1 = 0.5, h_{1} = σ(0.5) = 0.6225

z_{2} = 0.5 × 1 + 0.3 × 0.5 + 0.1 = 0.75, h_{2} = σ(0.75) = 0.6792

z = 0.6 × 0.6225 + 0.9 × 0.6792 + 0.2 = 1.1847, o = σ(1.1847) = **0.7658**

L = (1/2)(0.7658 − 1)² = **0.02743**

**Backward pass.**

Output: δ = (o − t) o (1 − o) = −0.2342 × 0.7658 × 0.2342 = **−0.0420**

∂L/∂W^{(2)} = δ h^{T} = (−0.0261, −0.0285), ∂L/∂b^{(2)} = −0.0420

Hidden: δ_{1} = 0.6 × (−0.0420) × 0.6225 × 0.3775 = −0.00592

δ_{2} = 0.9 × (−0.0420) × 0.6792 × 0.3208 = −0.00824

$$ ∂L/∂W^{(1)} = ⟦−0.00592; −0.00824⟧ ⟦1 & 0.5⟧ = ⟦−0.00592 & −0.00296; −0.00824 & −0.00412⟧

**Update** with α = 0.5:

$$ W^{(2)} = ⟦0.6131 & 0.9143⟧, b^{(2)} = 0.2210, W^{(1)} = ⟦0.2030 & 0.4015; 0.5041 & 0.3021⟧, b^{(1)} = ⟦0.1030; 0.1041⟧

A new forward pass gives o = 0.7732 and L = **0.02572**. The loss is smaller than before.
:::

# 2.3 Automatic Differentiation

**Automatic differentiation (autodiff)** is a set of techniques that calculate the **exact** value of a derivative (up to rounding) by using **intermediate variables** and the chain rule. Every program is a sequence of elementary operations (+, −, ×, /, exp, sin, …), and their derivatives are known. Backpropagation is a special case of it.

**Three ways to get derivatives on a computer:**

| Method | Idea | Drawback |
|---|---|---|
| Symbolic differentiation | Transforms the formula, like a person | Very long formulas |
| Numerical differentiation | Finite differences | Rounding errors; one pass for each variable |
| **Automatic differentiation** | Chain rule on the steps of the program, with numbers | Needs memory for the intermediate values (reverse mode) |

**Forward and reverse mode.** For a chain x → a → b → y:

$$ ⟦frac dy // dx⟧ = ⟦frac dy // db⟧ ⟦frac db // da⟧ ⟦frac da // dx⟧

Matrix multiplication is associative, so we can choose the order:

- **Reverse mode:** ((dy/db)(db/da))(da/dx). The gradients go **backwards**, against the flow of the data.
- **Forward mode:** (dy/db)((db/da)(da/dx)). The gradients go **with** the data from left to right.

| | Forward mode | Reverse mode |
|---|---|---|
| Passes needed for f: R^{n} → R^{m} | n (one for each input) | m (one for each output) |
| Good for | Few inputs, many outputs | **Many inputs, one output** |
| Memory | Small | Must store all intermediate values |
| Example | Sensitivity to one parameter | **Training of neural networks** |

In a neural network the input has a very large dimension and the output is **one number**, the loss. So the reverse mode is much cheaper.

## 2.3.1 Computation graph and the general rule

The **computation graph** has a node for every variable. Let x_{1}, …, x_{d} be the inputs, x_{d+1}, …, x_{D−1} the intermediate variables and x_{D} the output. Each x_{i} = g_{i}(x_{Pa(i)}) is an elementary function of its **parents** Pa(i).

Start with ∂f/∂x_{D} = 1. Then go backwards:

$$ **⟦frac ∂f // ∂x_{i}⟧ = Σ ⟦frac ∂f // ∂x_{j}⟧ ⟦frac ∂x_{j} // ∂x_{i}⟧, sum over all children x_{j} of x_{i}**

:::note Example 2 (Automatic differentiation in reverse mode)
**Question.** For f(x) = √(x² + e^{x²}) + cos(x² + e^{x²}), draw the computation graph and find df/dx in reverse mode. Calculate the value at x = 1.

**Solution.** **Intermediate variables (forward):**

a = x², b = e^{a}, c = a + b, d = √c, e = cos c, f = d + e

**Derivatives of the single steps:** ∂a/∂x = 2x, ∂b/∂a = e^{a}, ∂c/∂a = ∂c/∂b = 1, ∂d/∂c = 1/(2√c), ∂e/∂c = −sin c, ∂f/∂d = ∂f/∂e = 1.

**Backwards from the output:**

∂f/∂c = (∂f/∂d)(∂d/∂c) + (∂f/∂e)(∂e/∂c) = **1/(2√c) − sin c**

∂f/∂b = (∂f/∂c)(∂c/∂b) = **∂f/∂c**

∂f/∂a = (∂f/∂b)(∂b/∂a) + (∂f/∂c)(∂c/∂a) = **(∂f/∂b) e^{a} + ∂f/∂c**

∂f/∂x = (∂f/∂a)(∂a/∂x) = **(∂f/∂a) 2x**

**Values at x = 1:** a = 1, b = 2.7183, c = 3.7183, d = 1.9283, e = −0.8383, f = **1.0900**.

∂f/∂c = 0.2593 + 0.5453 = 0.8045; ∂f/∂b = 0.8045

∂f/∂a = 0.8045 × 2.7183 + 0.8045 = 2.9915; **∂f/∂x = 2 × 2.9915 = 5.983**

Check with a finite difference (h = 10^{−6}): 5.98308. The calculation of the derivative is about as long as the calculation of f.
:::

:::fig Computation graph of f(x) = √(x^{2} + exp(x^{2})) + cos(x^{2} + exp(x^{2})) at x = 1
type: draw
size: 460 141
arrow 47 73.6 94.4 73.6 navy
arrow 119.7 79.3 169.8 103.7 navy
arrow 121 73.6 242.4 73.6 navy
arrow 193.7 103.9 243.8 79.5 navy
arrow 267.7 79.3 317.8 103.7 navy
arrow 267.7 67.9 317.8 43.5 navy
arrow 341.8 104.2 395.7 79.3 navy
arrow 341.8 43 395.7 67.9 navy
circle 34 73.6 13 thin fill=cream
text 34 70.8 "x" center bold size=9
circle 108 73.6 13 thin fill=blue
text 108 70.8 "a" center bold size=9
circle 182 109.6 13 thin fill=blue
text 182 106.8 "b" center bold size=9
circle 256 73.6 13 thin fill=blue
text 256 70.8 "c" center bold size=9
circle 330 109.6 13 thin fill=blue
text 330 106.8 "d" center bold size=9
circle 330 37.6 13 thin fill=blue
text 330 34.8 "e" center bold size=9
circle 408 73.6 13 thin fill=green
text 408 70.8 "f" center bold size=9
text 71 79 "(·)^{2}" center size=7.4
text 140 99 "exp" center size=7.4
text 182 64 "+" center bold size=9
text 225 100 "+" center bold size=9
text 288 101 "√" center size=9
text 288 45 "cos" center size=7.4
text 376 99 "+" center bold size=9
text 376 43 "+" center bold size=9
text 34 92 "1" center bold size=7.2
text 108 92 "1" center bold size=7.2
text 182 129 "2.718" center bold size=7.2
text 256 92 "3.718" center bold size=7.2
text 330 129 "1.928" center bold size=7.2
text 330 15 "−0.838" center bold size=7.2
text 408 92 "1.090" center bold size=7.2
text 34 50 "5.983" center red size=7.2
text 108 50 "2.992" center red size=7.2
text 182 87 "0.805" center red size=7.2
text 256 50 "0.805" center red size=7.2
text 330 87 "1" center red size=7.2
text 330 54 "1" center red size=7.2
text 408 50 "1" center red size=7.2
text 20 7 "Above the node: value (forward). Below the node (e: above): ∂f/∂node (backward)." left size=7
:::

:::note Example 3 (Two inputs: forward and reverse mode)
**Question.** For f(x_{1}, x_{2}) = x_{1}x_{2} + sin x_{1} find the gradient at (2, 3) in reverse mode. How many passes does each mode need?

**Solution.** v_{1} = x_{1}x_{2} = 6, v_{2} = sin x_{1} = 0.9093, f = v_{1} + v_{2} = 6.9093.

Reverse: ∂f/∂v_{1} = 1, ∂f/∂v_{2} = 1.

∂f/∂x_{1} = 1 × x_{2} + 1 × cos x_{1} = 3 − 0.4161 = **2.5839**

∂f/∂x_{2} = 1 × x_{1} = **2**

x_{1} has two children (v_{1} and v_{2}), so two terms are added. The reverse mode gives both derivatives in **one** backward pass. The forward mode needs **two** passes, one for x_{1} and one for x_{2}.
:::

# 2.4 The Gradient of a Quadratic Cost

Many cost functions are quadratic, and every smooth cost is almost quadratic near its minimum (Taylor series). Let

$$ **J(x) = ⟦frac 1 // 2⟧ x^{T}Ax − b^{T}x + c, A symmetric (n × n)**

**Gradient (column vector): ∇J(x) = Ax − b**. **Hessian: H = A**.

**Proof.** The gradient of x^{T}Ax is (A + A^{T})x = 2Ax for a symmetric A. With the factor 1/2 this is Ax. The gradient of b^{T}x is b, and that of the constant c is 0. The derivative of Ax − b is A.

**Results:**

1. A stationary point satisfies **Ax = b**. To minimize J and to solve the linear system Ax = b is the same problem (for a positive definite A).
2. If A is **positive definite** (all eigenvalues > 0), there is exactly one minimum, **x* = A^{−1}b**. The contours are ellipses.
3. If A has positive and negative eigenvalues, the stationary point is a **saddle point**.
4. If A is not symmetric, ∇J = (1/2)(A + A^{T})x − b.

:::note Example 4 (Quadratic cost)
**Question.** For J(x) = 2x_{1}² + x_{1}x_{2} + (3/2)x_{2}² − x_{1} − 2x_{2} write A and b, find the gradient and the minimum.

**Solution.** x^{T}Ax/2 = (1/2)(4x_{1}² + 2x_{1}x_{2} + 3x_{2}²). So

$$ A = ⟦4 & 1; 1 & 3⟧, b = ⟦1; 2⟧, ∇J = Ax − b = **⟦4x_{1} + x_{2} − 1; x_{1} + 3x_{2} − 2⟧**

Ax = b: det A = 11.

$$ x* = ⟦frac 1 // 11⟧ ⟦3 & −1; −1 & 4⟧ ⟦1; 2⟧ = **⟦1/11; 7/11⟧** = ⟦0.0909; 0.6364⟧

The eigenvalues of A are 2.38 and 4.62, both positive, so it is a **minimum**.
:::

# 2.5 Descending the Gradient of the Cost

The negative gradient is the direction in which the cost decreases fastest. So we go a small step in this direction, calculate the new gradient, and repeat. This is **gradient descent**:

**x_{k+1} = x_{k} − α ∇J(x_{k}), α > 0 is the step size (learning rate)**

**Algorithm:**

1. Choose a starting point x_{0}, a learning rate α and a tolerance ε.
2. Calculate g = ∇J(x_{k}). If |g| < ε, stop.
3. x_{k+1} = x_{k} − α g. Go to step 2.

**Why does J become smaller?** By the Taylor formula, J(x − αg) ≈ J(x) − α g^{T}g = J(x) − α|g|² < J(x) for a small α.

**Choice of the learning rate for a quadratic cost.** With the error e_{k} = x_{k} − x* we have e_{k+1} = (I − αA)e_{k}. Along an eigenvector with the eigenvalue λ the error is multiplied by 1 − αλ in each step. It goes to 0 if |1 − αλ| < 1 for all eigenvalues, so

**0 < α < 2/λ_{max}**. The best fixed value is **α = 2/(λ_{min} + λ_{max})**.

| Learning rate | Behaviour |
|---|---|
| Too small | Safe but very slow |
| Good | Fast decrease |
| A little too large | Zigzag (overshooting) around the minimum |
| Above 2/λ_{max} | The cost grows: **divergence** |

The ratio κ = λ_{max}/λ_{min} is the **condition number**. For a large κ the contours are long narrow ellipses, and gradient descent goes in a slow zigzag.

:::fig Gradient descent for a quadratic cost with four learning rates
type: draw
size: 460 202.2
pline 17.8 132.1 19.1 126.2 20.4 120.5 21.6 115 22.9 109.6 24.1 104.4 25.4 99.4 26.7 94.5 27.9 89.8 29.2 85.3 30.5 80.9 31.7 76.8 33.0 72.7 34.2 68.9 35.5 65.2 36.8 61.7 38.0 58.4 39.3 55.2 40.6 52.3 41.8 49.4 43.1 46.8 44.3 44.3 45.6 42 46.9 39.9 48.1 37.9 49.4 36.1 50.6 34.5 51.9 33.1 53.2 31.8 54.4 30.7 55.7 29.7 57.0 29 58.2 28.4 59.5 27.9 60.7 27.7 62.0 27.6 63.3 27.7 64.5 27.9 65.8 28.4 67.0 29 68.3 29.7 69.6 30.7 70.8 31.8 72.1 33.1 73.4 34.5 74.6 36.1 75.9 37.9 77.1 39.9 78.4 42 79.7 44.3 80.9 46.8 82.2 49.4 83.4 52.3 84.7 55.2 86.0 58.4 87.2 61.7 88.5 65.2 89.8 68.9 91.0 72.7 92.3 76.8 93.5 80.9 94.8 85.3 96.1 89.8 97.3 94.5 98.6 99.4 99.9 104.4 101.1 109.6 102.4 115 103.6 120.5 104.9 126.2 106.2 132.1 navy
line 14 27.6 110 27.6 thin
line 100.4 106.6 92.7 78.2 red
line 92.7 78.2 86.6 60 red
line 86.6 60 81.7 48.3 red
line 81.7 48.3 77.7 40.9 red
line 77.7 40.9 74.6 36.1 red
line 74.6 36.1 72.1 33 red
line 72.1 33 70.1 31.1 red
circle 100.4 106.6 1.5 thin fill=navy
circle 92.7 78.2 1.5 thin fill=navy
circle 86.6 60 1.5 thin fill=navy
circle 81.7 48.3 1.5 thin fill=navy
circle 77.7 40.9 1.5 thin fill=navy
circle 74.6 36.1 1.5 thin fill=navy
circle 72.1 33 1.5 thin fill=navy
circle 70.1 31.1 1.5 thin fill=navy
text 62 7 "α = 0.1: slow" center bold size=7
pline 129.8 132.1 131.1 126.2 132.4 120.5 133.6 115 134.9 109.6 136.1 104.4 137.4 99.4 138.7 94.5 139.9 89.8 141.2 85.3 142.5 80.9 143.7 76.8 145.0 72.7 146.2 68.9 147.5 65.2 148.8 61.7 150.0 58.4 151.3 55.2 152.6 52.3 153.8 49.4 155.1 46.8 156.3 44.3 157.6 42 158.9 39.9 160.1 37.9 161.4 36.1 162.6 34.5 163.9 33.1 165.2 31.8 166.4 30.7 167.7 29.7 169.0 29 170.2 28.4 171.5 27.9 172.7 27.7 174.0 27.6 175.3 27.7 176.5 27.9 177.8 28.4 179.0 29 180.3 29.7 181.6 30.7 182.8 31.8 184.1 33.1 185.4 34.5 186.6 36.1 187.9 37.9 189.1 39.9 190.4 42 191.7 44.3 192.9 46.8 194.2 49.4 195.4 52.3 196.7 55.2 198.0 58.4 199.2 61.7 200.5 65.2 201.8 68.9 203.0 72.7 204.3 76.8 205.5 80.9 206.8 85.3 208.1 89.8 209.3 94.5 210.6 99.4 211.9 104.4 213.1 109.6 214.4 115 215.6 120.5 216.9 126.2 218.2 132.1 navy
line 126 27.6 222 27.6 thin
line 212.4 106.6 181.7 30.8 red
line 181.7 30.8 175.5 27.7 red
line 175.5 27.7 174.3 27.6 red
line 174.3 27.6 174.1 27.6 red
line 174.1 27.6 174 27.6 red
circle 212.4 106.6 1.5 thin fill=navy
circle 181.7 30.8 1.5 thin fill=navy
circle 175.5 27.7 1.5 thin fill=navy
circle 174.3 27.6 1.5 thin fill=navy
circle 174.1 27.6 1.5 thin fill=navy
circle 174 27.6 1.5 thin fill=navy
text 174 7 "α = 0.4: fast" center bold size=7
pline 241.8 132.1 243.1 126.2 244.4 120.5 245.6 115 246.9 109.6 248.1 104.4 249.4 99.4 250.7 94.5 251.9 89.8 253.2 85.3 254.5 80.9 255.7 76.8 257.0 72.7 258.2 68.9 259.5 65.2 260.8 61.7 262.0 58.4 263.3 55.2 264.6 52.3 265.8 49.4 267.1 46.8 268.3 44.3 269.6 42 270.9 39.9 272.1 37.9 273.4 36.1 274.6 34.5 275.9 33.1 277.2 31.8 278.4 30.7 279.7 29.7 281.0 29 282.2 28.4 283.5 27.9 284.7 27.7 286.0 27.6 287.3 27.7 288.5 27.9 289.8 28.4 291.0 29 292.3 29.7 293.6 30.7 294.8 31.8 296.1 33.1 297.4 34.5 298.6 36.1 299.9 37.9 301.1 39.9 302.4 42 303.7 44.3 304.9 46.8 306.2 49.4 307.4 52.3 308.7 55.2 310.0 58.4 311.2 61.7 312.5 65.2 313.8 68.9 315.0 72.7 316.3 76.8 317.5 80.9 318.8 85.3 320.1 89.8 321.3 94.5 322.6 99.4 323.9 104.4 325.1 109.6 326.4 115 327.6 120.5 328.9 126.2 330.2 132.1 navy
line 238 27.6 334 27.6 thin
line 324.4 106.6 255.3 78.2 red
line 255.3 78.2 310.6 60 red
line 310.6 60 266.3 48.3 red
line 266.3 48.3 301.7 40.9 red
line 301.7 40.9 273.4 36.1 red
circle 324.4 106.6 1.5 thin fill=navy
circle 255.3 78.2 1.5 thin fill=navy
circle 310.6 60 1.5 thin fill=navy
circle 266.3 48.3 1.5 thin fill=navy
circle 301.7 40.9 1.5 thin fill=navy
circle 273.4 36.1 1.5 thin fill=navy
text 286 7 "α = 0.9: zigzag" center bold size=7
pline 353.8 132.1 355.1 126.2 356.4 120.5 357.6 115 358.9 109.6 360.1 104.4 361.4 99.4 362.7 94.5 363.9 89.8 365.2 85.3 366.5 80.9 367.7 76.8 369.0 72.7 370.2 68.9 371.5 65.2 372.8 61.7 374.0 58.4 375.3 55.2 376.6 52.3 377.8 49.4 379.1 46.8 380.3 44.3 381.6 42 382.9 39.9 384.1 37.9 385.4 36.1 386.6 34.5 387.9 33.1 389.2 31.8 390.4 30.7 391.7 29.7 393.0 29 394.2 28.4 395.5 27.9 396.7 27.7 398.0 27.6 399.3 27.7 400.5 27.9 401.8 28.4 403.0 29 404.3 29.7 405.6 30.7 406.8 31.8 408.1 33.1 409.4 34.5 410.6 36.1 411.9 37.9 413.1 39.9 414.4 42 415.7 44.3 416.9 46.8 418.2 49.4 419.4 52.3 420.7 55.2 422.0 58.4 423.2 61.7 424.5 65.2 425.8 68.9 427.0 72.7 428.3 76.8 429.5 80.9 430.8 85.3 432.1 89.8 433.3 94.5 434.6 99.4 435.9 104.4 437.1 109.6 438.4 115 439.6 120.5 440.9 126.2 442.2 132.1 navy
line 350 27.6 446 27.6 thin
line 429.7 81.4 362.5 95.1 red
line 362.5 95.1 437.7 112.2 red
line 437.7 112.2 353.5 133.8 red
line 353.5 133.8 447.8 160.8 red
line 447.8 160.8 342.2 194.7 red
circle 429.7 81.4 1.5 thin fill=navy
circle 362.5 95.1 1.5 thin fill=navy
circle 437.7 112.2 1.5 thin fill=navy
circle 353.5 133.8 1.5 thin fill=navy
circle 447.8 160.8 1.5 thin fill=navy
circle 342.2 194.7 1.5 thin fill=navy
text 398 7 "α = 1.06: divergence" center bold size=7
:::

:::note Example 5 (Gradient descent on a quadratic cost)
**Question.** Use three steps of gradient descent with α = 0.2 for the cost of the last example, starting from x_{0} = (0, 0). What is the largest possible learning rate?

**Solution.** ∇J = (4x_{1} + x_{2} − 1, x_{1} + 3x_{2} − 2).

| k | x_{k} | ∇J(x_{k}) | J(x_{k}) |
|---|---|---|---|
| 0 | (0, 0) | (−1, −2) | 0 |
| 1 | (0.2, 0.4) | (0.2, −0.6) | −0.6 |
| 2 | (0.16, 0.52) | (0.16, −0.28) | −0.66 |
| 3 | (0.128, 0.576) | (0.088, −0.144) | −0.6758 |

The points go to the minimum (0.0909, 0.6364). λ_{max} = 4.618, so **α < 2/4.618 = 0.433**.
:::

:::note Example 6 (Effect of the learning rate)
**Question.** Minimize J(w) = w² from w_{0} = 4 with α = 0.1, 0.4, 0.5, 1 and 1.1.

**Solution.** J′ = 2w, so w_{k+1} = (1 − 2α)w_{k}.

| α | Factor | w_{0} | w_{1} | w_{2} | w_{3} | Result |
|---|---|---|---|---|---|---|
| 0.1 | 0.8 | 4 | 3.2 | 2.56 | 2.048 | Slow |
| 0.4 | 0.2 | 4 | 0.8 | 0.16 | 0.032 | Fast |
| 0.5 | 0 | 4 | 0 | 0 | 0 | Minimum in one step |
| 1 | −1 | 4 | −4 | 4 | −4 | Goes to and fro |
| 1.1 | −1.2 | 4 | −4.8 | 5.76 | −6.912 | Diverges |

Here λ = J″ = 2, so 2/λ = 1 is the limit.
:::

# 2.6 The Gradient of the Mean Squared Error

Let there be n data points with the inputs x_{i} (rows of the n × d matrix X; a first column of 1s gives the constant term) and the outputs y_{i}. The linear model predicts ŷ = Xw. The **mean squared error** is

$$ **MSE(w) = ⟦frac 1 // n⟧ |Xw − y|^{2} = ⟦frac 1 // n⟧ Σ (ŷ_{i} − y_{i})^{2}**

**Gradient:**

$$ **∇MSE(w) = ⟦frac 2 // n⟧ X^{T}(Xw − y)**

**Proof.** |Xw − y|² = w^{T}X^{T}Xw − 2y^{T}Xw + y^{T}y. This is a quadratic cost with A = 2X^{T}X (symmetric). The gradients of the three terms are 2X^{T}Xw, −2X^{T}y and 0. Divide by n.

The **Hessian is (2/n)X^{T}X**. It is positive semidefinite: v^{T}X^{T}Xv = |Xv|² ≥ 0. So the MSE of a linear model is **convex**, and each stationary point is a global minimum.

**Two ways to the minimum:**

1. **Normal equations:** ∇MSE = 0 gives **X^{T}Xw = X^{T}y, w = (X^{T}X)^{−1}X^{T}y**.
2. **Gradient descent:** **w ← w − α(2/n)X^{T}(Xw − y)**. It is better for many features, because no matrix must be inverted.

For a straight line ŷ = w_{0} + w_{1}x:

∂MSE/∂w_{0} = (2/n) Σ (ŷ_{i} − y_{i}), ∂MSE/∂w_{1} = (2/n) Σ (ŷ_{i} − y_{i}) x_{i}

:::fig The mean squared error of a line through three points and its minimization
type: draw
size: 460 155
arrow 44 27.6 204 27.6 navy
arrow 44 27.6 44 139.6 navy
text 208 24 "x" left bold size=7.4
text 44 143 "y" center bold size=7.4
line 86 63.6 86 60.6 red
circle 86 63.6 2.8 thin fill=navy
line 128 81.6 128 87.6 red
circle 128 81.6 2.8 thin fill=navy
line 170 117.6 170 114.6 red
circle 170 117.6 2.8 thin fill=navy
pline 44.0 33.6 191.0 128.1 navy
text 124 107.8 "ŷ = 1/3 + 1.5x" right bold size=7.2
text 134 77.2 "error ŷ_{i} − y_{i}" left size=7
text 120 7 "(a) line and errors" center bold size=7.2
pline 326.0 101.6 326.1 101.8 326.4 101.9 326.8 101.9 327.4 101.9 328.0 101.8 328.8 101.7 329.6 101.5 330.6 101.2 331.6 100.9 332.7 100.5 333.9 100.1 335.1 99.7 336.4 99.2 337.6 98.6 338.9 98.1 340.2 97.5 341.4 96.9 342.6 96.3 343.8 95.8 344.9 95.2 345.9 94.6 346.8 94.1 347.7 93.5 348.4 93 349.0 92.6 349.5 92.1 349.9 91.8 350.2 91.4 350.3 91.2 350.3 91 350.1 90.8 349.8 90.7 349.4 90.7 348.9 90.7 348.3 90.8 347.5 90.9 346.6 91.1 345.7 91.4 344.6 91.7 343.5 92.1 342.4 92.5 341.1 92.9 339.9 93.4 338.6 94 337.3 94.5 336.1 95.1 334.8 95.7 333.6 96.3 332.5 96.8 331.4 97.4 330.4 98 329.4 98.5 328.6 99.1 327.8 99.6 327.2 100 326.7 100.5 326.3 100.8 326.1 101.2 326.0 101.4 326.0 101.6 thin
pline 311.0 108.2 311.3 108.6 311.9 108.8 312.8 108.9 314.0 108.8 315.5 108.6 317.2 108.3 319.1 107.9 321.3 107.3 323.6 106.6 326.1 105.7 328.7 104.8 331.4 103.8 334.2 102.7 337.0 101.5 339.9 100.3 342.7 99 345.5 97.7 348.2 96.4 350.8 95.1 353.2 93.8 355.5 92.5 357.6 91.3 359.5 90.1 361.1 89 362.5 88 363.7 87 364.5 86.2 365.1 85.4 365.3 84.8 365.3 84.4 365.0 84 364.3 83.8 363.4 83.7 362.2 83.8 360.8 84 359.1 84.3 357.1 84.7 355.0 85.3 352.7 86 350.2 86.9 347.6 87.8 344.9 88.8 342.1 89.9 339.2 91.1 336.4 92.3 333.5 93.6 330.8 94.9 328.1 96.2 325.5 97.5 323.0 98.8 320.7 100.1 318.7 101.3 316.8 102.5 315.1 103.6 313.7 104.6 312.6 105.6 311.8 106.4 311.2 107.2 310.9 107.8 311.0 108.2 thin
pline 294.3 115.6 294.9 116.1 295.9 116.5 297.4 116.6 299.3 116.5 301.6 116.2 304.4 115.7 307.5 114.9 310.9 114 314.7 112.8 318.7 111.5 322.9 110 327.3 108.4 331.8 106.6 336.4 104.7 341.0 102.7 345.5 100.7 350.0 98.6 354.4 96.5 358.5 94.4 362.5 92.3 366.2 90.2 369.5 88.2 372.6 86.3 375.2 84.5 377.5 82.8 379.3 81.3 380.7 80 381.6 78.8 382.0 77.8 381.9 77 381.4 76.5 380.4 76.1 378.9 76 377.0 76.1 374.6 76.4 371.9 76.9 368.8 77.7 365.3 78.6 361.6 79.8 357.6 81.1 353.4 82.6 349.0 84.2 344.5 86 339.9 87.9 335.3 89.9 330.7 91.9 326.3 94 321.9 96.1 317.7 98.2 313.8 100.3 310.1 102.4 306.7 104.4 303.7 106.3 301.0 108.1 298.8 109.8 297.0 111.3 295.6 112.6 294.7 113.8 294.3 114.8 294.3 115.6 thin
pline 277.4 123 278.2 123.8 279.6 124.3 281.6 124.5 284.3 124.3 287.5 123.9 291.3 123.2 295.6 122.1 300.4 120.8 305.6 119.2 311.2 117.4 317.0 115.3 323.1 113.1 329.4 110.6 335.7 108 342.1 105.2 348.4 102.4 354.6 99.5 360.6 96.5 366.4 93.6 371.9 90.7 377.0 87.8 381.7 85.1 385.9 82.4 389.6 79.9 392.7 77.6 395.2 75.5 397.1 73.7 398.3 72 398.9 70.7 398.9 69.6 398.1 68.8 396.7 68.3 394.7 68.1 392.0 68.3 388.8 68.7 384.9 69.4 380.6 70.5 375.8 71.8 370.6 73.4 365.1 75.2 359.2 77.3 353.2 79.5 346.9 82 340.6 84.6 334.2 87.4 327.9 90.2 321.7 93.1 315.6 96.1 309.8 99 304.4 101.9 299.3 104.8 294.6 107.5 290.4 110.2 286.7 112.7 283.6 115 281.1 117.1 279.2 118.9 277.9 120.6 277.3 121.9 277.4 123 thin
arrow 322.8 27.3 353.5 97.8 red
arrow 353.5 97.8 349.8 90.3 red
line 349.8 90.3 349.9 91.2 red
circle 322.8 27.3 1.7 thin fill=navy
circle 353.5 97.8 1.7 thin fill=navy
circle 349.8 90.3 1.7 thin fill=navy
circle 349.9 91.2 1.7 thin fill=navy
circle 338.1 96.3 2.6 thin fill=navy
text 342.1 123.7 "minimum" center bold size=7
text 328.8 21.7 "start (0, 0)" left size=7
text 360.5 97.2 "step 1" left size=7
text 365 7 "(b) contours of the MSE, gradient descent" center bold size=7.2
:::

:::note Example 7 (Line through three points)
**Question.** Fit a line ŷ = w_{0} + w_{1}x to the points (1, 2), (2, 3), (3, 5) (a) with the normal equations, (b) with two steps of gradient descent from w = (0, 0) with α = 0.1.

**Solution.**

$$ X = ⟦1 & 1; 1 & 2; 1 & 3⟧, y = ⟦2; 3; 5⟧, X^{T}X = ⟦3 & 6; 6 & 14⟧, X^{T}y = ⟦10; 23⟧

(a) 3w_{0} + 6w_{1} = 10, 6w_{0} + 14w_{1} = 23. So 2w_{1} = 3, **w_{1} = 1.5, w_{0} = 1/3**. The smallest MSE is 0.0556.

(b) Step 1: w = (0, 0), error Xw − y = (−2, −3, −5), MSE = 38/3 = 12.667.

$$ ∇MSE = ⟦frac 2 // 3⟧ ⟦−10; −23⟧ = ⟦−6.667; −15.333⟧, w = ⟦0; 0⟧ − 0.1 ⟦−6.667; −15.333⟧ = **⟦0.6667; 1.5333⟧**

Step 2: error = (0.2, 0.7333, 0.2667), MSE = 0.2163.

∇MSE = (0.8, 1.6444), so w = **(0.5867, 1.3689)**, MSE = 0.0671.

After two steps the error is already near the smallest value 0.0556.
:::

:::note Common mistakes in this module
- Calculating the gradients from the first layer to the last one. Backpropagation starts at the output.
- Forgetting the factor σ′(z) in the error signal.
- Forgetting to add the terms of all children of a node in the computation graph.
- Saying that automatic differentiation is the same as finite differences. It is exact up to rounding.
- Writing ∇(x^{T}Ax) = Ax. It is 2Ax for a symmetric A; the factor 1/2 in the cost removes the 2.
- Going in the direction +∇J. For a minimum the step is −α∇J.
- Forgetting the factor 2/n in the gradient of the MSE, or writing X(Xw − y) instead of X^{T}(Xw − y).
- Choosing a learning rate above 2/λ_{max}.
:::

# 2.7 Practice (with answers)

:::panel
1. Find σ′(0) for the sigmoid function. **Answer:** 1/4
2. How many passes does the forward mode need for f: R^{100} → R? **Answer:** 100 (the reverse mode needs 1)
3. Find ∇J for J = (1/2)x^{T}x. **Answer:** x
4. Find the largest learning rate for J = 5w². **Answer:** 2/10 = 0.2
5. J(w) = (w − 3)², w_{0} = 0, α = 0.25. Find w_{1}. **Answer:** 1.5
6. Write the Hessian of the MSE. **Answer:** (2/n)X^{T}X
7. What is the condition number of a matrix with the eigenvalues 2 and 50? **Answer:** 25
8. For f = (x + y)z at (1, 2, 4) find ∂f/∂x. **Answer:** 4
9. What is the error signal of an output neuron with o = 0.5, t = 1, sigmoid and L = (1/2)(o − t)²? **Answer:** −0.125
10. Which mode is used for training neural networks? **Answer:** Reverse mode
:::

# Quick Revision

:::panel
- Deep network: f_{i} = σ(A_{i−1}f_{i−1} + b_{i−1}); many functions inside each other.
- ∂L/∂θ_{i} = (∂L/∂f_{K}) … (∂f_{i+1}/∂θ_{i}); use the products again from the back.
- δ^{(l)} = (W^{(l+1)})^{T}δ^{(l+1)} ∘ σ′(z^{(l)}); ∂L/∂W^{(l)} = δ^{(l)}(a^{(l−1)})^{T}.
- Autodiff: elementary steps + chain rule. Reverse mode: many inputs, one output.
- Graph rule: ∂f/∂x_{i} = sum over the children of (∂f/∂x_{j})(∂x_{j}/∂x_{i}).
- Quadratic cost (1/2)x^{T}Ax − b^{T}x + c: gradient Ax − b, Hessian A, minimum Ax = b.
- Gradient descent: x ← x − α∇J; for quadratic costs 0 < α < 2/λ_{max}.
- MSE gradient: (2/n)X^{T}(Xw − y). Normal equations: X^{T}Xw = X^{T}y.
:::

# 2.8 Important Exam Questions

:::panel
1. Explain the gradients in a deep network. Write the partial derivatives of the loss with respect to the parameters of each layer.
2. Explain the backpropagation algorithm with its forward and backward pass.
3. Do one step of backpropagation for a given small network.
4. What is automatic differentiation? Compare it with symbolic and numerical differentiation.
5. Compare the forward mode and the reverse mode of automatic differentiation.
6. For f(x) = √(x² + e^{x²}) + cos(x² + e^{x²}) draw the computation graph and find df/dx by automatic differentiation.
7. Find the gradient and the Hessian of the quadratic cost (1/2)x^{T}Ax − b^{T}x + c. When has it a unique minimum?
8. Explain gradient descent. Show the effect of the learning rate with an example.
9. Show that gradient descent converges for a quadratic cost if 0 < α < 2/λ_{max}.
10. Derive the gradient of the mean squared error and the normal equations.
11. Fit a line to given points with gradient descent (two steps).
:::
