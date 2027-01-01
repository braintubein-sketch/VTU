---
code: BCS405C
subject: Optimization Technique
scheme: VTU 2022 Scheme
module: 5
title: Advanced Optimization
syllabus: Momentum-based gradient descent methods: Adagrad, RMSprop and Adam. Non-convex optimization: convergence to critical points, saddle-point methods. (Texts: Deisenroth, Faisal and Ong, Mathematics for Machine Learning; Bubeck, Convex Optimization: Algorithms and Complexity) 
---

# 5.1 Why Plain Gradient Descent Is Not Enough

Plain (stochastic) gradient descent has problems with the cost functions of deep networks:

1. **Ravines:** the surface is steep in one direction and flat in the other. The path goes in a zigzag in the steep direction and makes little progress in the flat one.
2. **One learning rate for all parameters.** Features that occur rarely would need larger steps than frequent ones.
3. **Plateaus and saddle points:** the gradient is almost 0 and the method becomes very slow.
4. **Noise** of the mini-batch gradients.
5. The learning rate must be chosen and reduced by hand.

There are two main ideas to improve it:

- **Momentum:** use an average of the earlier gradients for the **direction**.
- **Adaptive learning rates:** give each parameter its own **step size** (Adagrad, RMSprop). **Adam** uses both ideas.

In the formulas g_{t} = ∇J(w_{t}) is the gradient (of a mini-batch) in the step t. Squares, roots and divisions of vectors are done **for each component**.

# 5.2 Momentum-Based Gradient Descent

Think of a heavy ball that rolls down a surface. It collects speed in the direction in which it goes again and again. Small bumps do not stop it.

**v_{t} = βv_{t−1} − αg_{t}, w_{t+1} = w_{t} + v_{t}, v_{0} = 0**

- **v** is the **velocity**, a sum of all earlier gradients in which older ones count less.
- **β** (0 ≤ β < 1) is the **momentum coefficient**, usually **0.9**. β = 0 is plain gradient descent.

**The velocity as a sum:** v_{t} = −α(g_{t} + βg_{t−1} + β²g_{t−2} + …)

**Effect:**

- If the gradients have the **same** direction, the steps become larger. For a constant gradient g the velocity goes to **−αg/(1 − β)**. For β = 0.9 this is **10 times** the plain step.
- If the gradients **change their sign** (zigzag), they cancel each other. The path becomes smoother.
- The ball can roll through small local minima and flat regions.
- **Disadvantage:** it can roll past the minimum (overshooting) and come back. There is one more parameter β.

**Proof of the limit.** For a constant g: v = −αg(1 + β + β² + …) = −αg/(1 − β) (geometric series).

## 5.2.1 Nesterov accelerated gradient (NAG)

Ordinary momentum calculates the gradient at the present point. **Nesterov momentum** first looks ahead to the place where the velocity will bring it, and calculates the gradient **there**:

**v_{t} = βv_{t−1} − α∇J(w_{t} + βv_{t−1}), w_{t+1} = w_{t} + v_{t}**

So it can brake **before** the slope goes up again. For smooth convex functions the error after t steps is of the order 1/t² instead of 1/t for plain gradient descent.

:::fig Twelve steps for J = x^{2} + 10y^{2}: momentum reduces the zigzag
type: draw
size: 460 126
pline 29.6 75.6 227.6 75.6 thin
pline 51.7 67.4 53.8 67.2 55.9 67 58.0 66.9 60.2 66.8 62.4 66.8 64.5 66.8 66.7 66.9 68.8 67 70.9 67.2 72.9 67.5 74.9 67.8 76.8 68.1 78.6 68.5 80.3 68.9 81.8 69.4 83.3 69.9 84.6 70.5 85.8 71 86.9 71.6 87.8 72.3 88.5 72.9 89.1 73.6 89.5 74.2 89.8 74.9 89.9 75.6 89.8 76.3 89.5 77 89.1 77.6 88.5 78.3 87.8 78.9 86.9 79.6 85.8 80.2 84.6 80.7 83.3 81.3 81.8 81.8 80.3 82.3 78.6 82.7 76.8 83.1 74.9 83.4 72.9 83.7 70.9 84 68.8 84.2 66.7 84.3 64.5 84.4 62.4 84.4 60.2 84.4 58.0 84.3 55.9 84.2 53.8 84 51.7 83.8 thin
pline 39.0 57.3 43.6 56.8 48.3 56.4 53.1 56.1 57.9 55.9 62.8 55.9 67.6 56 72.5 56.2 77.2 56.5 81.9 56.9 86.4 57.5 90.8 58.1 95.0 58.9 99.0 59.7 102.8 60.7 106.4 61.7 109.6 62.9 112.6 64.1 115.3 65.4 117.7 66.7 119.7 68.1 121.4 69.6 122.7 71 123.6 72.5 124.2 74.1 124.4 75.6 124.2 77.1 123.6 78.7 122.7 80.2 121.4 81.6 119.7 83.1 117.7 84.5 115.3 85.8 112.6 87.1 109.6 88.3 106.4 89.5 102.8 90.5 99.0 91.5 95.0 92.3 90.8 93.1 86.4 93.7 81.9 94.3 77.2 94.7 72.5 95 67.6 95.2 62.8 95.3 57.9 95.3 53.1 95.1 48.3 94.8 43.6 94.4 39.0 93.9 thin
pline 24.5 45.7 32.0 44.8 39.7 44.2 47.5 43.7 55.4 43.5 63.3 43.4 71.2 43.5 79.1 43.9 86.8 44.4 94.4 45.1 101.9 46 109.0 47 115.9 48.3 122.5 49.7 128.7 51.3 134.5 53 139.8 54.8 144.7 56.8 149.1 58.9 152.9 61.1 156.2 63.4 158.9 65.7 161.1 68.1 162.6 70.6 163.5 73.1 163.8 75.6 163.5 78.1 162.6 80.6 161.1 83.1 158.9 85.5 156.2 87.8 152.9 90.1 149.1 92.3 144.7 94.4 139.8 96.4 134.5 98.2 128.7 99.9 122.5 101.5 115.9 102.9 109.0 104.2 101.9 105.2 94.4 106.1 86.8 106.8 79.1 107.3 71.2 107.7 63.3 107.8 55.4 107.7 47.5 107.5 39.7 107 32.0 106.4 24.5 105.5 thin
pline 32.5 34 42.8 33.4 53.2 33.1 63.7 33 74.2 33.2 84.6 33.6 94.8 34.3 104.9 35.2 114.7 36.4 124.2 37.8 133.3 39.5 142.0 41.3 150.2 43.4 157.8 45.7 164.9 48.1 171.4 50.7 177.2 53.5 182.2 56.4 186.6 59.4 190.2 62.5 193.0 65.7 195.1 69 196.3 72.3 196.7 75.6 196.3 78.9 195.1 82.2 193.0 85.5 190.2 88.7 186.6 91.8 182.2 94.8 177.2 97.7 171.4 100.5 164.9 103.1 157.8 105.5 150.2 107.8 142.0 109.9 133.3 111.7 124.2 113.4 114.7 114.8 104.9 116 94.8 116.9 84.6 117.6 74.2 118 63.7 118.2 53.2 118.1 42.8 117.8 32.5 117.2 thin
line 206 111.6 180.1 46.8 red
line 180.1 46.8 158.8 98.6 red
line 158.8 98.6 141.4 57.2 red
line 141.4 57.2 127.1 90.3 red
line 127.1 90.3 115.4 63.8 red
line 115.4 63.8 105.8 85 red
line 105.8 85 97.9 68.1 red
line 97.9 68.1 91.4 81.6 red
line 91.4 81.6 86.1 70.8 red
line 86.1 70.8 81.8 79.5 red
line 81.8 79.5 78.2 72.5 red
line 78.2 72.5 75.3 78.1 red
circle 206 111.6 1.6 thin fill=navy
circle 180.1 46.8 1.6 thin fill=navy
circle 158.8 98.6 1.6 thin fill=navy
circle 141.4 57.2 1.6 thin fill=navy
circle 127.1 90.3 1.6 thin fill=navy
circle 115.4 63.8 1.6 thin fill=navy
circle 105.8 85 1.6 thin fill=navy
circle 97.9 68.1 1.6 thin fill=navy
circle 91.4 81.6 1.6 thin fill=navy
circle 86.1 70.8 1.6 thin fill=navy
circle 81.8 79.5 1.6 thin fill=navy
circle 78.2 72.5 1.6 thin fill=navy
circle 75.3 78.1 1.6 thin fill=navy
text 210 114 "start" left bold size=7
text 62 65 "min" center size=6.8
text 134 7 "(a) plain gradient descent, α = 0.09" center bold size=7.2
pline 253.6 75.6 451.6 75.6 thin
pline 275.7 67.4 277.8 67.2 279.9 67 282.0 66.9 284.2 66.8 286.4 66.8 288.5 66.8 290.7 66.9 292.8 67 294.9 67.2 296.9 67.5 298.9 67.8 300.8 68.1 302.6 68.5 304.3 68.9 305.8 69.4 307.3 69.9 308.6 70.5 309.8 71 310.9 71.6 311.8 72.3 312.5 72.9 313.1 73.6 313.5 74.2 313.8 74.9 313.9 75.6 313.8 76.3 313.5 77 313.1 77.6 312.5 78.3 311.8 78.9 310.9 79.6 309.8 80.2 308.6 80.7 307.3 81.3 305.8 81.8 304.3 82.3 302.6 82.7 300.8 83.1 298.9 83.4 296.9 83.7 294.9 84 292.8 84.2 290.7 84.3 288.5 84.4 286.4 84.4 284.2 84.4 282.0 84.3 279.9 84.2 277.8 84 275.7 83.8 thin
pline 263.0 57.3 267.6 56.8 272.3 56.4 277.1 56.1 281.9 55.9 286.8 55.9 291.6 56 296.5 56.2 301.2 56.5 305.9 56.9 310.4 57.5 314.8 58.1 319.0 58.9 323.0 59.7 326.8 60.7 330.4 61.7 333.6 62.9 336.6 64.1 339.3 65.4 341.7 66.7 343.7 68.1 345.4 69.6 346.7 71 347.6 72.5 348.2 74.1 348.4 75.6 348.2 77.1 347.6 78.7 346.7 80.2 345.4 81.6 343.7 83.1 341.7 84.5 339.3 85.8 336.6 87.1 333.6 88.3 330.4 89.5 326.8 90.5 323.0 91.5 319.0 92.3 314.8 93.1 310.4 93.7 305.9 94.3 301.2 94.7 296.5 95 291.6 95.2 286.8 95.3 281.9 95.3 277.1 95.1 272.3 94.8 267.6 94.4 263.0 93.9 thin
pline 248.5 45.7 256.0 44.8 263.7 44.2 271.5 43.7 279.4 43.5 287.3 43.4 295.2 43.5 303.1 43.9 310.8 44.4 318.4 45.1 325.9 46 333.0 47 339.9 48.3 346.5 49.7 352.7 51.3 358.5 53 363.8 54.8 368.7 56.8 373.1 58.9 376.9 61.1 380.2 63.4 382.9 65.7 385.1 68.1 386.6 70.6 387.5 73.1 387.8 75.6 387.5 78.1 386.6 80.6 385.1 83.1 382.9 85.5 380.2 87.8 376.9 90.1 373.1 92.3 368.7 94.4 363.8 96.4 358.5 98.2 352.7 99.9 346.5 101.5 339.9 102.9 333.0 104.2 325.9 105.2 318.4 106.1 310.8 106.8 303.1 107.3 295.2 107.7 287.3 107.8 279.4 107.7 271.5 107.5 263.7 107 256.0 106.4 248.5 105.5 thin
pline 256.5 34 266.8 33.4 277.2 33.1 287.7 33 298.2 33.2 308.6 33.6 318.8 34.3 328.9 35.2 338.7 36.4 348.2 37.8 357.3 39.5 366.0 41.3 374.2 43.4 381.8 45.7 388.9 48.1 395.4 50.7 401.2 53.5 406.2 56.4 410.6 59.4 414.2 62.5 417.0 65.7 419.1 69 420.3 72.3 420.7 75.6 420.3 78.9 419.1 82.2 417.0 85.5 414.2 88.7 410.6 91.8 406.2 94.8 401.2 97.7 395.4 100.5 388.9 103.1 381.8 105.5 374.2 107.8 366.0 109.9 357.3 111.7 348.2 113.4 338.7 114.8 328.9 116 318.8 116.9 308.6 117.6 298.2 118 287.7 118.2 277.2 118.1 266.8 117.8 256.5 117.2 thin
line 430 111.6 421.4 90 red
line 421.4 90 408.5 69.5 red
line 408.5 69.5 394.1 61.9 red
line 394.1 61.9 379.6 65.9 red
line 379.6 65.9 366.1 74 red
line 366.1 74 353.8 79.4 red
line 353.8 79.4 343 80.1 red
line 343 80.1 333.7 77.8 red
line 333.7 77.8 325.6 75.2 red
line 325.6 75.2 318.9 74 red
line 318.9 74 313.2 74.3 red
line 313.2 74.3 308.4 75.2 red
circle 430 111.6 1.6 thin fill=navy
circle 421.4 90 1.6 thin fill=navy
circle 408.5 69.5 1.6 thin fill=navy
circle 394.1 61.9 1.6 thin fill=navy
circle 379.6 65.9 1.6 thin fill=navy
circle 366.1 74 1.6 thin fill=navy
circle 353.8 79.4 1.6 thin fill=navy
circle 343 80.1 1.6 thin fill=navy
circle 333.7 77.8 1.6 thin fill=navy
circle 325.6 75.2 1.6 thin fill=navy
circle 318.9 74 1.6 thin fill=navy
circle 313.2 74.3 1.6 thin fill=navy
circle 308.4 75.2 1.6 thin fill=navy
text 434 114 "start" left bold size=7
text 286 65 "min" center size=6.8
text 358 7 "(b) momentum, α = 0.03, β = 0.55" center bold size=7.2
:::

:::note Example 1 (Momentum and Nesterov)
**Question.** Minimize J(w) = w² from w = 4 with α = 0.1. Do four steps of (a) plain gradient descent, (b) momentum with β = 0.9, (c) Nesterov momentum with β = 0.9.

**Solution.** ∇J = 2w.

(a) w ← 0.8w: 4, 3.2, 2.56, 2.048, **1.638**.

(b)

| t | w | g = 2w | v = 0.9v − 0.1g | New w |
|---|---|---|---|---|
| 1 | 4 | 8 | −0.8 | 3.2 |
| 2 | 3.2 | 6.4 | −0.72 − 0.64 = −1.36 | 1.84 |
| 3 | 1.84 | 3.68 | −1.224 − 0.368 = −1.592 | 0.248 |
| 4 | 0.248 | 0.496 | −1.4328 − 0.0496 = −1.4824 | **−1.234** |

(c)

| t | Look-ahead point w + 0.9v | g there | v | New w |
|---|---|---|---|---|
| 1 | 4 | 8 | −0.8 | 3.2 |
| 2 | 3.2 − 0.72 = 2.48 | 4.96 | −1.216 | 1.984 |
| 3 | 1.984 − 1.0944 = 0.8896 | 1.7792 | −1.2723 | 0.7117 |
| 4 | 0.7117 − 1.1451 = −0.4334 | −0.8668 | −1.0584 | **−0.347** |

Momentum is much faster than plain gradient descent but goes past the minimum w = 0. Nesterov momentum goes less far past it.
:::

# 5.3 Adagrad

**Adagrad** (adaptive gradient) gives each parameter its own learning rate. Parameters with large gradients so far get small steps. Parameters with small or rare gradients get large steps.

$$ **G_{t} = G_{t−1} + g_{t}^{2}, w_{t+1} = w_{t} − ⟦frac α // √(G_{t}) + ε⟧ g_{t}**

- **G** is the sum of the squares of all earlier gradients, one number for each parameter. G_{0} = 0.
- **ε** (about 10^{−8}) prevents a division by 0.
- A usual start value is α = 0.01.

**Advantages:** no manual change of the learning rate; very good for **sparse data** (for example rare words in text).

**Disadvantage:** G only **grows**. So the step sizes become smaller and smaller, and the learning can stop before the minimum is reached.

:::note Example 2 (Adagrad)
**Question.** Do three steps of Adagrad for J(w) = w² from w = 4 with α = 1. (Leave out ε.)

**Solution.**

| t | w | g = 2w | G | Step g/√G | New w |
|---|---|---|---|---|---|
| 1 | 4 | 8 | 64 | 8/8 = 1 | 3 |
| 2 | 3 | 6 | 64 + 36 = 100 | 6/10 = 0.6 | 2.4 |
| 3 | 2.4 | 4.8 | 100 + 23.04 = 123.04 | 4.8/11.09 = 0.4327 | **1.967** |

The steps 1, 0.6, 0.4327 become smaller because G grows.
:::

# 5.4 RMSprop

**RMSprop** (root mean square propagation) repairs the weak point of Adagrad. Instead of the sum it uses a **moving average** of the squares, which forgets old gradients:

$$ **S_{t} = ρS_{t−1} + (1 − ρ)g_{t}^{2}, w_{t+1} = w_{t} − ⟦frac α // √(S_{t}) + ε⟧ g_{t}**

Usual values: **ρ = 0.9, α = 0.001**.

- √S is the **root mean square** of the last gradients (about the last 1/(1 − ρ) = 10).
- S can become **smaller** again, so the learning does not stop.
- It works well for non-convex problems and for recurrent networks.

:::note Example 3 (RMSprop)
**Question.** Do three steps of RMSprop for J(w) = w² from w = 4 with α = 0.5, ρ = 0.9, S_{0} = 0.

**Solution.**

| t | w | g | S = 0.9S + 0.1g² | Step 0.5g/√S | New w |
|---|---|---|---|---|---|
| 1 | 4 | 8 | 6.4 | 4/2.530 = 1.581 | 2.419 |
| 2 | 2.419 | 4.838 | 5.76 + 2.340 = 8.100 | 2.419/2.846 = 0.850 | 1.569 |
| 3 | 1.569 | 3.138 | 7.290 + 0.985 = 8.275 | 1.569/2.877 = 0.545 | **1.024** |

The first step is large because S starts at 0 and is too small in the beginning. Adam corrects this.
:::

# 5.5 Adam

**Adam** (adaptive moment estimation) puts momentum and RMSprop together. It keeps two moving averages:

1. First moment (mean of the gradients, like momentum): **m_{t} = β_{1}m_{t−1} + (1 − β_{1})g_{t}**
2. Second moment (mean of the squares, like RMSprop): **v_{t} = β_{2}v_{t−1} + (1 − β_{2})g_{t}²**
3. **Bias correction:** **m′_{t} = m_{t}/(1 − β_{1}^{t}), v′_{t} = v_{t}/(1 − β_{2}^{t})**, where β^{t} is the t-th power (books write a hat instead of the prime)
4. Update:

$$ **w_{t+1} = w_{t} − α ⟦frac m′_{t} // √(v′_{t}) + ε⟧**

Usual values: **α = 0.001, β_{1} = 0.9, β_{2} = 0.999, ε = 10^{−8}**. Start: m_{0} = v_{0} = 0.

**Why bias correction?** m and v start at 0, so they are too small in the first steps. Example: m_{1} = 0.1g_{1}. Divided by 1 − 0.9 = 0.1 it is g_{1} again. For large t the correction goes to 1.

**Proof.** v_{t} = (1 − β_{2})Σ_{i} β_{2}^{t−i}g_{i}². If the expected value of g² is constant, E[v_{t}] = E[g²](1 − β_{2})(1 + β_{2} + … + β_{2}^{t−1}) = E[g²](1 − β_{2}^{t}). So divide by 1 − β_{2}^{t}.

**Advantages:** fast; works with the standard values for many problems; little memory (two more numbers for each parameter); good for noisy and sparse gradients. **The size of a step is about α or less**, whatever the scale of the gradient.

**Disadvantages:** for some problems it does not converge or finds solutions that work less well on new data than SGD with momentum. Variants: AMSGrad (uses the largest v so far), AdamW (separate weight decay).

:::fig Adam = momentum + RMSprop + bias correction
type: draw
size: 460 127
poly 20 50.6 112 50.6 112 76.6 20 76.6 thin fill=cream
text 66 60.7 "gradient g_{t}" center bold size=8
arrow 112 69.6 150 93.6 navy
arrow 112 57.6 150 33.6 navy
poly 151 80.6 281 80.6 281 110.6 151 110.6 thin fill=blue
text 216 97.2 "mean of g: m_{t}" center size=7.4
text 216 88.6 "β_{1} = 0.9" center size=7.4
poly 151 16.6 281 16.6 281 46.6 151 46.6 thin fill=pink
text 216 33.2 "mean of g^{2}: v_{t}" center size=7.4
text 216 24.6 "β_{2} = 0.999" center size=7.4
arrow 282 95.6 306 95.6 navy
arrow 282 31.6 306 31.6 navy
poly 307 82.6 393 82.6 393 108.6 307 108.6 thin fill=white
text 350 92.9 "÷ (1 − β_{1}^{t})" center size=7.4
poly 307 18.6 393 18.6 393 44.6 307 44.6 thin fill=white
text 350 28.9 "÷ (1 − β_{2}^{t})" center size=7.4
arrow 394 91.6 412 75.6 navy
arrow 394 35.6 412 51.6 navy
poly 410 51.6 450 51.6 450 75.6 410 75.6 thin fill=green
text 430 60.9 "step" center bold size=7.6
text 216 115 "momentum: direction" center bold size=7
text 216 7 "RMSprop: size of the step" center bold size=7
text 350 115 "bias correction" center bold size=7
text 458 7 "new w = w − α m/√v" right bold size=7
:::

:::note Example 4 (Adam)
**Question.** Do two steps of Adam for J(w) = w² from w = 4 with α = 0.5, β_{1} = 0.9, β_{2} = 0.999.

**Solution.** **Step 1.** g = 8.

m = 0.1 × 8 = 0.8, m′ = 0.8/0.1 = 8

v = 0.001 × 64 = 0.064, v′ = 0.064/0.001 = 64

w = 4 − 0.5 × 8/√64 = **3.5**

**Step 2.** g = 7.

m = 0.9 × 0.8 + 0.1 × 7 = 1.42, m′ = 1.42/(1 − 0.81) = 7.4737

v = 0.999 × 0.064 + 0.001 × 49 = 0.112936, v′ = 0.112936/(1 − 0.998001) = 56.496

w = 3.5 − 0.5 × 7.4737/7.5164 = 3.5 − 0.4972 = **3.0028**

(The third step gives 2.5111.) The first step is exactly α, in the direction of −g.
:::

:::note Example 5 (Two parameters with different slopes)
**Question.** J(x, y) = x² + 10y² from (4, 1). Compare the first step of plain gradient descent (α = 0.09) with Adam (α = 0.5).

**Solution.** g = (2x, 20y) = (8, 20).

Plain: (4, 1) − 0.09(8, 20) = **(3.28, −0.8)**. In y the step goes far past the minimum y = 0. The next points are (2.69, 0.64), (2.21, −0.51), …: a zigzag in y.

Adam: m′/√v′ = (8/8, 20/20) = (1, 1). So (4, 1) − 0.5(1, 1) = **(3.5, 0.5)**. Both parameters make a step of the **same size**, although their gradients are 8 and 20.
:::

## 5.5.1 Comparison of the methods

| Method | Idea | Update | Extra memory |
|---|---|---|---|
| SGD | Gradient only | w − αg | None |
| Momentum | Average direction | v = βv − αg; w + v | v |
| Nesterov | Gradient at the look-ahead point | Like momentum | v |
| Adagrad | Divide by the root of the **sum** of g² | w − αg/√G | G |
| RMSprop | Divide by the root of the **moving average** of g² | w − αg/√S | S |
| **Adam** | Momentum + RMSprop + bias correction | w − αm′/√v′ | m and v |

**Which one?** Adam is a good first choice. SGD with momentum and a good learning rate schedule often gives the best final result for image networks. Adagrad is good for sparse features.

# 5.6 Non-Convex Optimization

The cost of a neural network is **not convex**. It has many local minima, maxima, saddle points and flat regions.

| | Convex problem | Non-convex problem |
|---|---|---|
| Stationary point | Always a global minimum | Minimum, maximum or saddle point |
| Result of gradient descent | Global minimum | Depends on the **starting point** |
| Guarantee | f(x_{k}) → f(x*) | Only ∇f(x_{k}) → 0 |
| Finding the global minimum | Possible in reasonable time | Very hard in general |

## 5.6.1 Convergence to critical points

Let f be **L-smooth**: the gradient changes at most with the factor L, |∇f(x) − ∇f(y)| ≤ L|x − y|. Let f be bounded below by f*.

**Theorem.** For gradient descent with the step size 1/L, after N steps

$$ **min_{k<N} |∇f(x_{k})|^{2} ≤ ⟦frac 2L (f(x_{0}) − f*) // N⟧**

So the gradient becomes as small as we like: the method goes to **critical points**. Nothing is said about the kind of the critical point.

**Proof.** For an L-smooth function f(y) ≤ f(x) + ∇f(x)·(y − x) + (L/2)|y − x|².

Put y = x_{k+1} = x_{k} − (1/L)∇f(x_{k}):

f(x_{k+1}) ≤ f(x_{k}) − (1/L)|∇f(x_{k})|² + (1/(2L))|∇f(x_{k})|² = **f(x_{k}) − (1/(2L))|∇f(x_{k})|²**

So |∇f(x_{k})|² ≤ 2L(f(x_{k}) − f(x_{k+1})). Add this for k = 0, …, N − 1. On the right almost all terms cancel: Σ|∇f(x_{k})|² ≤ 2L(f(x_{0}) − f(x_{N})) ≤ 2L(f(x_{0}) − f*). The smallest of N numbers is at most their average, so divide by N.

**Result:** to get |∇f| ≤ ε, about **1/ε²** steps are enough. For SGD the order is 1/ε⁴.

A point with |∇f| ≤ ε is called an **ε-critical (first-order stationary) point**.

:::note Example 6 (Number of steps)
**Question.** f is 4-smooth, f(x_{0}) − f* = 2. How many steps of gradient descent guarantee a point with |∇f| ≤ 0.1?

**Solution.** 2L(f(x_{0}) − f*)/N ≤ ε²: 2 × 4 × 2/N ≤ 0.01, so **N ≥ 1600**.
:::

## 5.6.2 Saddle points

At a **saddle point** ∇f = 0, but the Hessian has a **negative** and a positive eigenvalue: f goes up in one direction and down in another.

**Why are saddle points important?** For n variables the Hessian has n eigenvalues. At a local minimum **all** of them must be positive. If the signs were random, the probability of this would be only about 2^{−n}. So in high dimensions most critical points are saddle points, and not local minima. Near them the gradient is very small, and gradient descent becomes slow.

A **strict saddle** has at least one eigenvalue < 0. So there is a direction in which f decreases, the **eigenvector of the negative eigenvalue**.

:::note Example 7 (Gradient descent near a saddle point)
**Question.** Find the critical points of f(x, y) = x⁴/4 − x²/2 + y²/2. What does gradient descent with γ = 0.1 do from (0, 1) and from (0.001, 1)?

**Solution.** ∇f = (x³ − x, y) = 0: x = 0, 1, −1 and y = 0.

$$ H = ⟦3x^{2} − 1 & 0; 0 & 1⟧

(0, 0): eigenvalues −1 and 1: **saddle point**, f = 0. (1, 0) and (−1, 0): eigenvalues 2 and 1: **minima**, f = −1/4.

| Step | From (0, 1) | From (0.001, 1) |
|---|---|---|
| 10 | (0, 0.3487) | (0.0026, 0.3487) |
| 20 | (0, 0.1216) | (0.0067, 0.1216) |
| 40 | (0, 0.0148) | (0.0452, 0.0148) |
| 60 | (0, 0.0018) | (0.2929, 0.0018) |
| 80 | (0, 0.0002) | (0.9192, 0.0002) |
| 100 | (0, 0.0000) | **(0.9989, 0.0000)** |

From (0, 1) the method goes to the **saddle point**, because the x-part of the gradient is always 0. A very small change of the starting point is enough to leave it. But about 40 steps are lost near the saddle.
:::

:::fig Gradient descent near a saddle point of f = x^{4}/4 − x^{2}/2 + y^{2}/2
type: draw
size: 460 124.8
pline 43.5 48.1 44.9 54.4 46.3 57.5 47.7 59.7 49.1 61.3 50.5 62.5 51.9 63.4 53.3 64.1 54.7 64.6 56.1 64.9 57.5 65 58.9 65 60.2 64.8 61.6 64.5 63.0 64.1 64.4 63.5 65.8 62.8 67.2 61.9 68.6 60.9 70.0 59.7 71.4 58.2 72.8 56.5 74.2 54.2 75.6 50.9 76.1 49.2 thin
pline 183.9 49.2 185.3 53.3 186.7 55.8 188.1 57.7 189.5 59.2 190.9 60.5 192.3 61.6 193.7 62.5 195.1 63.3 196.5 63.9 197.9 64.4 199.3 64.7 200.7 64.9 202.1 65 203.5 64.9 204.9 64.7 206.3 64.3 207.7 63.7 209.1 62.8 210.4 61.7 211.8 60.2 213.2 58.3 214.6 55.6 216.0 51.2 216.5 48.1 thin
pline 43.5 42.7 44.9 36.4 46.3 33.3 47.7 31.1 49.1 29.5 50.5 28.3 51.9 27.4 53.3 26.7 54.7 26.2 56.1 25.9 57.5 25.8 58.9 25.8 60.2 26 61.6 26.3 63.0 26.7 64.4 27.3 65.8 28 67.2 28.9 68.6 29.9 70.0 31.1 71.4 32.6 72.8 34.3 74.2 36.6 75.6 39.9 76.1 41.6 thin
pline 183.9 41.6 185.3 37.5 186.7 35 188.1 33.1 189.5 31.6 190.9 30.3 192.3 29.2 193.7 28.3 195.1 27.5 196.5 26.9 197.9 26.4 199.3 26.1 200.7 25.9 202.1 25.8 203.5 25.9 204.9 26.1 206.3 26.5 207.7 27.1 209.1 28 210.4 29.1 211.8 30.6 213.2 32.5 214.6 35.2 216.0 39.6 216.5 42.7 thin
pline 34.2 49.1 35.6 58.1 37.0 62.6 38.4 65.8 39.8 68.4 41.2 70.5 42.6 72.3 44.0 73.7 45.4 75 46.8 76 48.2 76.9 49.6 77.6 51.0 78.1 52.3 78.6 53.7 78.9 55.1 79.2 56.5 79.3 57.9 79.4 59.3 79.3 60.7 79.2 62.1 79 63.5 78.7 64.9 78.4 66.3 78 67.7 77.5 69.1 77 70.5 76.4 71.9 75.7 73.3 75 74.7 74.2 76.1 73.4 77.5 72.5 78.8 71.5 80.2 70.5 81.6 69.4 83.0 68.2 84.4 66.9 85.8 65.5 87.2 64.1 88.6 62.5 90.0 60.7 91.4 58.7 92.8 56.4 94.2 53.4 95.6 48.4 95.6 48.4 thin
pline 164.4 48.4 165.8 53.4 167.2 56.4 168.6 58.7 170.0 60.7 171.4 62.5 172.8 64.1 174.2 65.5 175.6 66.9 177.0 68.2 178.4 69.4 179.8 70.5 181.2 71.5 182.5 72.5 183.9 73.4 185.3 74.2 186.7 75 188.1 75.7 189.5 76.4 190.9 77 192.3 77.5 193.7 78 195.1 78.4 196.5 78.7 197.9 79 199.3 79.2 200.7 79.3 202.1 79.4 203.5 79.3 204.9 79.2 206.3 78.9 207.7 78.6 209.1 78.1 210.4 77.6 211.8 76.9 213.2 76 214.6 75 216.0 73.7 217.4 72.3 218.8 70.5 220.2 68.4 221.6 65.8 223.0 62.6 224.4 58.1 225.8 49.1 225.8 49.1 thin
pline 34.2 41.7 35.6 32.7 37.0 28.2 38.4 25 39.8 22.4 41.2 20.3 42.6 18.5 44.0 17.1 45.4 15.8 46.8 14.8 48.2 13.9 49.6 13.2 51.0 12.7 52.3 12.2 53.7 11.9 55.1 11.6 56.5 11.5 57.9 11.4 59.3 11.5 60.7 11.6 62.1 11.8 63.5 12.1 64.9 12.4 66.3 12.8 67.7 13.3 69.1 13.8 70.5 14.4 71.9 15.1 73.3 15.8 74.7 16.6 76.1 17.4 77.5 18.3 78.8 19.3 80.2 20.3 81.6 21.4 83.0 22.6 84.4 23.9 85.8 25.3 87.2 26.7 88.6 28.3 90.0 30.1 91.4 32.1 92.8 34.4 94.2 37.4 95.6 42.4 95.6 42.4 thin
pline 164.4 42.4 165.8 37.4 167.2 34.4 168.6 32.1 170.0 30.1 171.4 28.3 172.8 26.7 174.2 25.3 175.6 23.9 177.0 22.6 178.4 21.4 179.8 20.3 181.2 19.3 182.5 18.3 183.9 17.4 185.3 16.6 186.7 15.8 188.1 15.1 189.5 14.4 190.9 13.8 192.3 13.3 193.7 12.8 195.1 12.4 196.5 12.1 197.9 11.8 199.3 11.6 200.7 11.5 202.1 11.4 203.5 11.5 204.9 11.6 206.3 11.9 207.7 12.2 209.1 12.7 210.4 13.2 211.8 13.9 213.2 14.8 214.6 15.8 216.0 17.1 217.4 18.5 218.8 20.3 220.2 22.4 221.6 25 223.0 28.2 224.4 32.7 225.8 41.7 225.8 41.7 thin
pline 28.6 53.6 30.0 61.7 31.4 66.7 32.8 70.4 34.2 73.4 35.6 75.9 37.0 78 38.4 79.8 39.8 81.4 41.2 82.8 42.6 84 44.0 85 45.4 85.9 46.8 86.7 48.2 87.3 49.6 87.9 51.0 88.3 52.3 88.7 53.7 88.9 55.1 89.1 56.5 89.2 57.9 89.2 59.3 89.2 60.7 89.1 62.1 89 63.5 88.8 64.9 88.5 66.3 88.2 67.7 87.8 69.1 87.4 70.5 87 71.9 86.5 73.3 86 74.7 85.4 76.1 84.8 77.5 84.2 78.8 83.5 80.2 82.8 81.6 82 83.0 81.3 84.4 80.5 85.8 79.7 87.2 78.8 88.6 78 90.0 77.1 91.4 76.2 92.8 75.2 94.2 74.3 95.6 73.3 97.0 72.3 98.4 71.3 99.8 70.3 101.2 69.2 102.6 68.2 104.0 67.1 105.4 66 106.8 64.9 108.1 63.8 109.5 62.7 110.9 61.5 112.3 60.4 113.7 59.2 115.1 58.1 116.5 56.9 117.9 55.7 119.3 54.6 120.7 53.4 122.1 52.2 123.5 51 124.9 49.8 126.3 48.6 127.7 47.4 129.1 46.2 130.5 45.8 131.9 47 133.3 48.2 134.7 49.4 136.0 50.6 137.4 51.8 138.8 53 140.2 54.2 141.6 55.3 143.0 56.5 144.4 57.7 145.8 58.8 147.2 60 148.6 61.1 150.0 62.3 151.4 63.4 152.8 64.5 154.2 65.6 155.6 66.7 157.0 67.8 158.4 68.9 159.8 69.9 161.2 70.9 162.6 72 163.9 73 165.3 73.9 166.7 74.9 168.1 75.8 169.5 76.8 170.9 77.7 172.3 78.5 173.7 79.4 175.1 80.2 176.5 81 177.9 81.8 179.3 82.5 180.7 83.3 182.1 83.9 183.5 84.6 184.9 85.2 186.3 85.8 187.7 86.3 189.1 86.8 190.4 87.3 191.8 87.7 193.2 88.1 194.6 88.4 196.0 88.7 197.4 88.9 198.8 89.1 200.2 89.2 201.6 89.2 203.0 89.2 204.4 89.1 205.8 89 207.2 88.7 208.6 88.4 210.0 88 211.4 87.5 212.8 86.9 214.2 86.2 215.6 85.3 217.0 84.4 218.3 83.2 219.7 81.9 221.1 80.4 222.5 78.6 223.9 76.6 225.3 74.3 226.7 71.4 228.1 68 229.5 63.6 230.9 57 231.4 53.6 thin
pline 28.6 37.2 30.0 29.1 31.4 24.1 32.8 20.4 34.2 17.4 35.6 14.9 37.0 12.8 38.4 11 39.8 9.4 41.2 8 42.1 7.2 thin
pline 78.4 7.1 79.8 7.8 81.2 8.5 82.6 9.3 84.0 10 85.4 10.9 86.8 11.7 88.2 12.5 89.5 13.4 90.9 14.3 92.3 15.3 93.7 16.2 95.1 17.2 96.5 18.2 97.9 19.2 99.3 20.2 100.7 21.2 102.1 22.3 103.5 23.4 104.9 24.4 106.3 25.5 107.7 26.6 109.1 27.8 110.5 28.9 111.9 30 113.3 31.2 114.7 32.3 116.0 33.5 117.4 34.7 118.8 35.8 120.2 37 121.6 38.2 123.0 39.4 124.4 40.6 125.8 41.8 127.2 43 128.6 44.2 130.0 45.4 131.4 44.2 132.8 43 134.2 41.8 135.6 40.6 137.0 39.4 138.4 38.2 139.8 37 141.2 35.8 142.6 34.7 143.9 33.5 145.3 32.3 146.7 31.2 148.1 30 149.5 28.9 150.9 27.8 152.3 26.6 153.7 25.5 155.1 24.4 156.5 23.4 157.9 22.3 159.3 21.2 160.7 20.2 162.1 19.2 163.5 18.2 164.9 17.2 166.3 16.2 167.7 15.3 169.1 14.3 170.5 13.4 171.8 12.5 173.2 11.7 174.6 10.9 176.0 10 177.4 9.3 178.8 8.5 180.2 7.8 181.6 7.1 181.6 7.1 thin
pline 217.9 7.2 219.3 8.4 220.7 9.9 222.1 11.5 223.5 13.5 224.9 15.7 226.3 18.4 227.6 21.6 229.0 25.6 230.4 31.2 231.4 37.2 thin
pline 23.1 52.3 24.4 62.9 25.8 68.8 27.2 73.3 28.6 76.9 30.0 79.9 31.4 82.5 32.8 84.7 34.2 86.7 35.6 88.4 37.0 90 38.4 91.3 39.8 92.5 41.2 93.6 42.6 94.5 44.0 95.3 45.4 96 46.8 96.7 48.2 97.2 49.6 97.6 51.0 98 52.3 98.3 53.7 98.5 55.1 98.6 56.5 98.7 57.9 98.7 59.3 98.7 60.7 98.6 62.1 98.5 63.5 98.3 64.9 98.1 66.3 97.9 67.7 97.6 69.1 97.3 70.5 96.9 71.9 96.5 73.3 96.1 74.7 95.6 76.1 95.1 77.5 94.6 78.8 94.1 80.2 93.6 81.6 93 83.0 92.4 84.4 91.8 85.8 91.2 87.2 90.6 88.6 89.9 90.0 89.3 91.4 88.6 92.8 88 94.2 87.3 95.6 86.6 97.0 86 98.4 85.3 99.8 84.6 101.2 84 102.6 83.3 104.0 82.7 105.4 82.1 106.8 81.5 108.1 80.9 109.5 80.3 110.9 79.8 112.3 79.3 113.7 78.8 115.1 78.3 116.5 77.9 117.9 77.5 119.3 77.1 120.7 76.8 122.1 76.5 123.5 76.3 124.9 76.1 126.3 75.9 127.7 75.8 129.1 75.8 130.5 75.8 131.9 75.8 133.3 75.9 134.7 76 136.0 76.2 137.4 76.4 138.8 76.7 140.2 77 141.6 77.4 143.0 77.7 144.4 78.2 145.8 78.6 147.2 79.1 148.6 79.6 150.0 80.2 151.4 80.7 152.8 81.3 154.2 81.9 155.6 82.5 157.0 83.1 158.4 83.8 159.8 84.4 161.2 85.1 162.6 85.7 163.9 86.4 165.3 87.1 166.7 87.7 168.1 88.4 169.5 89.1 170.9 89.7 172.3 90.4 173.7 91 175.1 91.6 176.5 92.2 177.9 92.8 179.3 93.4 180.7 93.9 182.1 94.5 183.5 95 184.9 95.5 186.3 95.9 187.7 96.4 189.1 96.8 190.4 97.1 191.8 97.5 193.2 97.8 194.6 98.1 196.0 98.3 197.4 98.5 198.8 98.6 200.2 98.7 201.6 98.7 203.0 98.7 204.4 98.7 205.8 98.5 207.2 98.3 208.6 98.1 210.0 97.7 211.4 97.3 212.8 96.8 214.2 96.3 215.6 95.6 217.0 94.8 218.3 93.9 219.7 92.9 221.1 91.7 222.5 90.4 223.9 89 225.3 87.3 226.7 85.4 228.1 83.3 229.5 80.8 230.9 77.9 232.3 74.6 233.7 70.4 235.1 65.1 236.5 57 236.9 52.3 thin
pline 23.1 38.5 24.4 27.9 25.8 22 27.2 17.5 28.6 13.9 30.0 10.9 31.4 8.3 31.9 7.5 thin
pline 101.6 7 103.0 7.7 104.4 8.3 105.8 8.9 107.2 9.5 108.6 10.1 110.0 10.6 111.4 11.2 112.8 11.7 114.2 12.2 115.6 12.6 117.0 13.1 118.4 13.4 119.8 13.8 121.2 14.1 122.6 14.4 124.0 14.6 125.3 14.8 126.7 14.9 128.1 15 129.5 15 130.9 15 132.3 15 133.7 14.9 135.1 14.7 136.5 14.5 137.9 14.3 139.3 14 140.7 13.7 142.1 13.3 143.5 12.9 144.9 12.5 146.3 12 147.7 11.5 149.1 11 150.5 10.5 151.9 9.9 153.2 9.3 154.6 8.7 156.0 8.1 157.4 7.5 158.4 7 thin
pline 228.1 7.5 229.5 10 230.9 12.9 232.3 16.2 233.7 20.4 235.1 25.7 236.5 33.8 236.9 38.5 thin
pline 18.4 66.6 19.8 73 21.2 78 22.6 82 24.0 85.5 25.4 88.5 26.8 91.1 28.2 93.4 29.6 95.5 31.0 97.3 32.4 99 33.7 100.5 35.1 101.9 36.5 103.1 37.9 104.2 39.3 105.1 40.7 106 42.1 106.8 43.5 107.5 44.9 108.1 46.3 108.6 47.7 109 49.1 109.4 50.5 109.7 51.9 110 53.3 110.2 54.7 110.3 56.1 110.4 57.5 110.4 58.9 110.4 60.2 110.4 61.6 110.3 63.0 110.2 64.4 110 65.8 109.8 67.2 109.6 68.6 109.3 70.0 109 71.4 108.7 72.8 108.4 74.2 108 75.6 107.6 77.0 107.2 78.4 106.8 79.8 106.4 81.2 106 82.6 105.5 84.0 105 85.4 104.6 86.8 104.1 88.2 103.6 89.5 103.1 90.9 102.6 92.3 102.1 93.7 101.6 95.1 101.1 96.5 100.6 97.9 100.1 99.3 99.6 100.7 99.2 102.1 98.7 103.5 98.2 104.9 97.8 106.3 97.4 107.7 97 109.1 96.6 110.5 96.2 111.9 95.8 113.3 95.5 114.7 95.2 116.0 94.9 117.4 94.6 118.8 94.4 120.2 94.1 121.6 94 123.0 93.8 124.4 93.7 125.8 93.6 127.2 93.5 128.6 93.4 130.0 93.4 131.4 93.4 132.8 93.5 134.2 93.6 135.6 93.7 137.0 93.8 138.4 94 139.8 94.1 141.2 94.4 142.6 94.6 143.9 94.9 145.3 95.2 146.7 95.5 148.1 95.8 149.5 96.2 150.9 96.6 152.3 97 153.7 97.4 155.1 97.8 156.5 98.2 157.9 98.7 159.3 99.2 160.7 99.6 162.1 100.1 163.5 100.6 164.9 101.1 166.3 101.6 167.7 102.1 169.1 102.6 170.5 103.1 171.8 103.6 173.2 104.1 174.6 104.6 176.0 105 177.4 105.5 178.8 106 180.2 106.4 181.6 106.8 183.0 107.2 184.4 107.6 185.8 108 187.2 108.4 188.6 108.7 190.0 109 191.4 109.3 192.8 109.6 194.2 109.8 195.6 110 197.0 110.2 198.4 110.3 199.8 110.4 201.1 110.4 202.5 110.4 203.9 110.4 205.3 110.3 206.7 110.2 208.1 110 209.5 109.7 210.9 109.4 212.3 109 213.7 108.6 215.1 108.1 216.5 107.5 217.9 106.8 219.3 106 220.7 105.1 222.1 104.2 223.5 103.1 224.9 101.9 226.3 100.5 227.6 99 229.0 97.3 230.4 95.5 231.8 93.4 233.2 91.1 234.6 88.5 236.0 85.5 237.4 82 238.8 78 240.2 73 241.6 66.6 241.6 66.6 thin
pline 18.4 24.2 19.8 17.8 21.2 12.8 22.6 8.8 23.1 7.6 thin
pline 236.9 7.6 238.3 11.4 239.7 16 241.1 21.8 241.6 24.2 thin
pline 18.4 90 19.8 93.4 21.2 96.4 22.6 99.1 24.0 101.5 25.4 103.6 26.8 105.6 28.2 107.4 29.6 109 31.0 110.5 32.4 111.8 33.7 113 34.2 113.4 thin
pline 95.1 113.5 96.5 113.1 97.9 112.7 99.3 112.3 100.7 111.9 102.1 111.6 103.5 111.2 104.9 110.8 106.3 110.5 107.7 110.2 109.1 109.9 110.5 109.6 111.9 109.3 113.3 109 114.7 108.8 116.0 108.5 117.4 108.3 118.8 108.1 120.2 108 121.6 107.8 123.0 107.7 124.4 107.6 125.8 107.5 127.2 107.4 128.6 107.4 130.0 107.4 131.4 107.4 132.8 107.4 134.2 107.5 135.6 107.6 137.0 107.7 138.4 107.8 139.8 108 141.2 108.1 142.6 108.3 143.9 108.5 145.3 108.8 146.7 109 148.1 109.3 149.5 109.6 150.9 109.9 152.3 110.2 153.7 110.5 155.1 110.8 156.5 111.2 157.9 111.6 159.3 111.9 160.7 112.3 162.1 112.7 163.5 113.1 164.9 113.5 164.9 113.5 thin
pline 225.8 113.4 227.2 112.2 228.6 110.9 230.0 109.5 231.4 107.9 232.8 106.2 234.2 104.3 235.6 102.2 236.9 99.9 238.3 97.3 239.7 94.4 241.1 91.1 241.6 90 thin
pline 130.0 107.4 130.0 101.2 130.0 95.6 130.0 90.6 130.0 86.1 130.0 82 130.0 78.3 130.0 75.1 130.0 72.1 130.0 69.4 130.0 67 130.0 64.9 130.0 62.9 130.0 61.2 130.0 59.6 130.0 58.2 130.0 56.9 130.0 55.7 130.0 54.7 130.0 53.8 130.0 52.9 130.0 52.2 130.0 51.5 130.0 50.9 130.0 50.3 130.0 49.9 130.0 49.4 130.0 49 130.0 48.6 130.0 48.3 130.0 48 130.0 47.8 130.0 47.5 130.0 47.3 130.0 47.1 130.0 47 130.0 46.8 130.0 46.7 130.0 46.5 130.0 46.4 130.0 46.3 130.0 46.2 130.0 46.1 130.0 46.1 130.0 46 130.0 45.9 130.0 45.9 130.0 45.8 130.0 45.8 130.0 45.8 130.0 45.7 130.0 45.7 130.0 45.7 130.0 45.6 130.0 45.6 130.0 45.6 130.0 45.6 130.0 45.6 130.0 45.5 130.0 45.5 130.0 45.5 green
pline 132.2 107.4 132.4 101.2 132.6 95.6 132.9 90.6 133.2 86.1 133.5 82 133.8 78.3 134.2 75.1 134.6 72.1 135.1 69.4 135.6 67 136.1 64.9 136.8 62.9 137.4 61.2 138.2 59.6 139.0 58.2 139.8 56.9 140.8 55.7 141.9 54.7 143.0 53.8 144.3 52.9 145.7 52.2 147.2 51.5 148.8 50.9 150.5 50.3 152.4 49.9 154.4 49.4 156.6 49 158.9 48.6 161.3 48.3 163.8 48 166.5 47.8 169.2 47.5 172.0 47.3 174.7 47.1 177.5 47 180.2 46.8 182.7 46.7 185.2 46.5 187.5 46.4 189.5 46.3 191.4 46.2 193.1 46.1 194.6 46.1 195.8 46 196.9 45.9 197.8 45.9 198.6 45.8 199.2 45.8 199.7 45.8 200.2 45.7 200.5 45.7 200.8 45.7 201.0 45.6 201.2 45.6 201.4 45.6 201.5 45.6 201.6 45.6 201.7 45.5 201.7 45.5 201.8 45.5 201.8 45.5 201.9 45.5 201.9 45.5 201.9 45.5 201.9 45.5 201.9 45.5 202.0 45.5 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 202.0 45.4 red
circle 130 45.4 2.8 thin fill=pink
text 130 33.8 "saddle" center bold size=7
circle 202 45.4 2.8 thin fill=navy
text 202 33.8 "minimum" center bold size=7
circle 58 45.4 2.8 thin fill=navy
text 58 33.8 "minimum" center bold size=7
text 128 112.8 "start" right bold size=7
text 290 94.8 "Black: start exactly above the saddle:" left size=7.2
text 290 82.8 "the path ends in the saddle point." left size=7.2
text 290 62.8 "Red: start a little to the right:" left size=7.2
text 290 50.8 "slow near the saddle, then" left size=7.2
text 290 38.8 "down to the minimum." left size=7.2
:::

# 5.7 Saddle-Point Methods

## 5.7.1 Methods to escape from saddle points

1. **Random start and noise.** From a random starting point, gradient descent almost never ends in a strict saddle. The noise of SGD moves the point away from it.
2. **Perturbed gradient descent:** if |∇f| is small, add a small random vector: **x ← x + ξ**, then continue. If f has not become smaller after some steps, the point is (almost) a local minimum. It finds a minimum in about as many steps as plain gradient descent needs for a critical point (up to a logarithmic factor).
3. **Momentum and adaptive methods** (Adam, RMSprop) go faster through the flat region.
4. **Use of negative curvature:** find the eigenvector v of the smallest eigenvalue λ of H. If λ < 0, go in the direction ±v.
5. **Second-order methods:** plain Newton is **attracted** by saddle points. **Saddle-free Newton** uses |H| (the absolute values of the eigenvalues): x ← x − |H|^{−1}∇f. **Cubic regularization** and **trust-region** methods also leave saddle points.

A point with a small gradient and no clearly negative eigenvalue of H is a **second-order stationary point**. This is the aim of these methods.

:::note Example 8 (Newton and saddle-free Newton)
**Question.** f(x, y) = x² − y² at the point (1, 0.5). Compare one step of Newton, gradient descent (γ = 0.25) and saddle-free Newton.

**Solution.** ∇f = (2, −1), H = diag(2, −2), |H| = diag(2, 2).

Newton: (1, 0.5) − (2/2, −1/(−2)) = (1, 0.5) − (1, 0.5) = **(0, 0)**, the saddle point.

Gradient descent: (1, 0.5) − 0.25(2, −1) = **(0.5, 0.75)**: away from the saddle in y.

Saddle-free Newton: (1, 0.5) − (2/2, −1/2) = **(0, 1)**: away from the saddle in y and with a larger step.
:::

## 5.7.2 Saddle-point (min–max) problems

In some problems a saddle point is **wanted**: one variable should make f small and the other one should make it large.

**min_{x} max_{y} f(x, y)**

(x*, y*) is a **saddle point of the problem** if f(x*, y) ≤ f(x*, y*) ≤ f(x, y*) for all x, y.

Examples: the **Lagrange function** of a constrained problem, zero-sum games, **generative adversarial networks (GAN)**, training with disturbed examples.

**Gradient descent–ascent (GDA):** x ← x − η∇_{x}f, y ← y + η∇_{y}f, both at the same time.

**Extragradient method:** first make a trial step, then use the gradients **at the trial point**:

1. Trial point: u = x − η∇_{x}f(x, y), v = y + η∇_{y}f(x, y)
2. Real step: x ← x − η∇_{x}f(u, v), y ← y + η∇_{y}f(u, v)

For functions that are convex in x and concave in y the average of the points goes to a saddle point with an error of the order 1/N.

:::note Example 9 (GDA and extragradient)
**Question.** For f(x, y) = xy the saddle point is (0, 0). Do steps of GDA and of the extragradient method from (1, 1) with η = 0.5.

**Solution.** ∇_{x}f = y, ∇_{y}f = x.

**GDA:** x ← x − 0.5y, y ← y + 0.5x: (1, 1) → (0.5, 1.5) → (−0.25, 1.75) → (−1.125, 1.625). The distance from (0, 0) is 1.414, 1.581, 1.768, 1.976: it **grows** in each step by the factor √(1 + η²) = 1.118. GDA diverges.

**Extragradient:** trial point (0.5, 1.5); new point (1 − 0.5 × 1.5, 1 + 0.5 × 0.5) = (0.25, 1.25). Then (−0.4375, 1.0625), (−0.859, 0.578). The distance is 1.414, 1.275, 1.149, 1.036: it becomes smaller by the factor √(1 − η² + η⁴) = 0.901. The method **converges**.
:::

:::fig The min–max problem f(x, y) = xy with the step size 0.5
type: draw
size: 460 147
arrow 44 77.6 176 77.6 navy
arrow 110 23.6 110 133.6 navy
text 180 74 "x" left bold size=7.4
text 114 135 "y" left bold size=7.4
arrow 133 100.6 121.5 112.1 red
arrow 121.5 112.1 104.2 117.8 red
arrow 104.2 117.8 84.1 115 red
arrow 84.1 115 65.4 102 red
arrow 65.4 102 53.2 79.8 red
arrow 53.2 79.8 52.1 51.4 red
circle 133 100.6 1.6 thin fill=navy
circle 121.5 112.1 1.6 thin fill=navy
circle 104.2 117.8 1.6 thin fill=navy
circle 84.1 115 1.6 thin fill=navy
circle 65.4 102 1.6 thin fill=navy
circle 53.2 79.8 1.6 thin fill=navy
circle 52.1 51.4 1.6 thin fill=navy
text 139 102 "start (1, 1)" left size=7
text 110 7 "(a) gradient descent–ascent: diverges" center bold size=7.2
arrow 274 77.6 406 77.6 navy
arrow 340 23.6 340 133.6 navy
text 410 74 "x" left bold size=7.4
text 344 135 "y" left bold size=7.4
arrow 363 100.6 345.8 106.4 red
arrow 345.8 106.4 329.9 102 red
arrow 329.9 102 320.2 90.9 red
arrow 320.2 90.9 318.5 77.7 red
arrow 318.5 77.7 323.9 66.9 red
arrow 323.9 66.9 333.2 61.5 red
arrow 333.2 61.5 343 62.2 red
arrow 343 62.2 349.9 67.5 red
arrow 349.9 67.5 352.5 75 red
circle 363 100.6 1.6 thin fill=navy
circle 345.8 106.4 1.6 thin fill=navy
circle 329.9 102 1.6 thin fill=navy
circle 320.2 90.9 1.6 thin fill=navy
circle 318.5 77.7 1.6 thin fill=navy
circle 323.9 66.9 1.6 thin fill=navy
circle 333.2 61.5 1.6 thin fill=navy
circle 343 62.2 1.6 thin fill=navy
circle 349.9 67.5 1.6 thin fill=navy
circle 352.5 75 1.6 thin fill=navy
text 369 102 "start (1, 1)" left size=7
text 340 7 "(b) extragradient: converges" center bold size=7.2
:::

:::note Common mistakes in this module
- Writing v = βv + αg together with w ← w + v. The signs must fit: v = βv − αg, w ← w + v.
- Using the sum of the gradients in Adagrad instead of the sum of their **squares**.
- Saying that RMSprop uses a sum. It uses a moving average, so it can forget.
- Forgetting the bias correction in the first steps of Adam, or using the wrong power t.
- Exchanging m and v in the update of Adam. The step is m′ divided by √v′.
- Saying that gradient descent finds the global minimum of a non-convex function. It finds a critical point.
- Saying that ∇f = 0 means a minimum. Test the Hessian.
- Saying that Newton's method escapes from saddle points. Plain Newton goes to them.
:::

# 5.8 Practice (with answers)

:::panel
1. With β = 0.9 and a constant gradient, how much larger is the final step than a plain one? **Answer:** 10 times
2. Adagrad with α = 0.1: the gradients are 3 and 4. Find the second step size. **Answer:** 0.1 × 4/5 = 0.08
3. What is the size of the first step of Adam with α = 0.001? **Answer:** 0.001
4. Find m′_{1} for g_{1} = 5, β_{1} = 0.9. **Answer:** 5
5. About how many of the last gradients count in RMSprop with ρ = 0.99? **Answer:** 100
6. Classify (0, 0) for f = x² + y² − 4xy. **Answer:** Saddle point (D = 4 − 16 < 0)
7. A function is 1-smooth and f(x_{0}) − f* = 1. How many steps guarantee |∇f| ≤ 0.1? **Answer:** 200
8. Which method uses the gradient at the look-ahead point? **Answer:** Nesterov accelerated gradient
9. Which method is good for sparse data because of its sum of squares? **Answer:** Adagrad
10. What is the saddle point of f(x, y) = (x − 1)² − (y − 2)² for min over x and max over y? **Answer:** (1, 2)
:::

# Quick Revision

:::panel
- Momentum: v = βv − αg, w ← w + v, β = 0.9. Effective step α/(1 − β).
- Nesterov: gradient at w + βv.
- Adagrad: G = G + g², step αg/(√G + ε). Good for sparse data; steps become too small.
- RMSprop: S = ρS + (1 − ρ)g², step αg/(√S + ε).
- Adam: m and v, bias correction with 1 − β^{t}, step αm′/(√v′ + ε).
- Standard values of Adam: 0.001, 0.9, 0.999, 10^{−8}.
- Non-convex: GD guarantees min |∇f|² ≤ 2L(f(x_{0}) − f*)/N.
- Saddle point: ∇f = 0 and eigenvalues of both signs; most critical points in high dimensions.
- Escape: noise, perturbed gradient descent, momentum, negative curvature, saddle-free Newton.
- Min–max problems: GDA can diverge for f = xy; the extragradient method converges.
:::

# 5.9 Important Exam Questions

:::panel
1. Explain momentum-based gradient descent. Why does it reduce the zigzag?
2. Explain the Nesterov accelerated gradient and compare it with momentum.
3. Explain the Adagrad algorithm with its advantages and disadvantages.
4. Explain RMSprop. How does it improve Adagrad?
5. Explain the Adam algorithm with bias correction.
6. Do two steps of Adam (or Adagrad, RMSprop) for a given function.
7. Compare SGD, momentum, Adagrad, RMSprop and Adam.
8. What is non-convex optimization? Compare it with convex optimization.
9. Show that gradient descent converges to critical points for an L-smooth function.
10. What is a saddle point? Why are saddle points a problem in high dimensions?
11. Explain the methods to escape from saddle points.
12. Explain min–max problems, gradient descent–ascent and the extragradient method.
:::
