---
code: 1BMATCS301
subject: Probability, Distributions and Statistics
scheme: VTU 2025 Scheme
module: 4
title: Joint Probability Distribution and Markov Chain
syllabus: Joint probability distribution for two discrete random variables, expectation, covariance and correlation. Markov chain: introduction to stochastic process, probability vectors, stochastic matrices, regular stochastic matrices, Markov chains, higher transition probabilities, stationary distribution of regular Markov chains. (Texts: Walpole, Myers, Myers and Ye, Probability and Statistics for Engineers and Scientists, 9th edition; Lipschutz and Lipson, Probability, Schaum’s outline series)
---

# 4.1 Joint Probability Distribution

Many problems involve **two random variables observed together**: the CPU load and the response time of a server, the marks in two subjects, the number of packets sent and the number lost. Their combined behaviour is described by a **joint probability distribution**.

## 4.1.1 Joint probability mass function

Let X take the values x_{1}, x_{2}, ..., x_{m} and Y take the values y_{1}, y_{2}, ..., y_{n}. The function

**J_{ij} = P(X = x_{i}, Y = y_{j})**

is the **joint probability function** (joint pmf) of X and Y if

**(i) J_{ij} ≥ 0 for all i, j, and (ii) Σ_{i} Σ_{j} J_{ij} = 1.**

It is written as a table with the values of X in the rows and those of Y in the columns:

| X \\ Y | y_{1} | y_{2} | ... | y_{n} | Sum = f(x_{i}) |
|---|---|---|---|---|---|
| x_{1} | J_{11} | J_{12} | ... | J_{1n} | f(x_{1}) |
| x_{2} | J_{21} | J_{22} | ... | J_{2n} | f(x_{2}) |
| ... | ... | ... | ... | ... | ... |
| x_{m} | J_{m1} | J_{m2} | ... | J_{mn} | f(x_{m}) |
| Sum = g(y_{j}) | g(y_{1}) | g(y_{2}) | ... | g(y_{n}) | 1 |

## 4.1.2 Marginal distributions

- The **marginal distribution of X** is obtained by adding each row: **f(x_{i}) = Σ_{j} J_{ij}**.
- The **marginal distribution of Y** is obtained by adding each column: **g(y_{j}) = Σ_{i} J_{ij}**.

They are written in the margins of the table, hence the name.

:::fig A joint distribution with its two marginal distributions
type: draw
size: 460 134.1
poly 125 80.1 175 80.1 175 103.1 125 103.1 thin fill=white
text 150 88.8 "1/8" center size=7.8
poly 177 80.1 227 80.1 227 103.1 177 103.1 thin fill=white
text 202 88.8 "1/4" center size=7.8
poly 229 80.1 279 80.1 279 103.1 229 103.1 thin fill=white
text 254 88.8 "1/8" center size=7.8
poly 281 80.1 331 80.1 331 103.1 281 103.1 thin fill=green
text 306 88.8 "1/2" center size=7.8
poly 125 55.1 175 55.1 175 78.1 125 78.1 thin fill=white
text 150 63.8 "1/4" center size=7.8
poly 177 55.1 227 55.1 227 78.1 177 78.1 thin fill=white
text 202 63.8 "1/8" center size=7.8
poly 229 55.1 279 55.1 279 78.1 229 78.1 thin fill=white
text 254 63.8 "1/8" center size=7.8
poly 281 55.1 331 55.1 331 78.1 281 78.1 thin fill=green
text 306 63.8 "1/2" center size=7.8
poly 125 30.1 175 30.1 175 53.1 125 53.1 thin fill=cream
text 150 38.8 "3/8" center size=7.8
poly 177 30.1 227 30.1 227 53.1 177 53.1 thin fill=cream
text 202 38.8 "3/8" center size=7.8
poly 229 30.1 279 30.1 279 53.1 229 53.1 thin fill=cream
text 254 38.8 "1/4" center size=7.8
poly 281 30.1 331 30.1 331 53.1 281 53.1 thin fill=grey
text 306 38.8 "1" center size=7.8
poly 125 105.1 175 105.1 175 128.1 125 128.1 thin fill=blue
text 150 113.9 "Y = −4" center size=7.4
poly 177 105.1 227 105.1 227 128.1 177 128.1 thin fill=blue
text 202 113.9 "Y = 2" center size=7.4
poly 229 105.1 279 105.1 279 128.1 229 128.1 thin fill=blue
text 254 113.9 "Y = 7" center size=7.4
poly 281 105.1 331 105.1 331 128.1 281 128.1 thin fill=blue
text 306 113.9 "f(x)" center size=7.4
poly 61 80.1 123 80.1 123 103.1 61 103.1 thin fill=blue
text 92 88.9 "X = 1" center size=7.4
poly 61 55.1 123 55.1 123 78.1 61 78.1 thin fill=blue
text 92 63.9 "X = 5" center size=7.4
poly 61 30.1 123 30.1 123 53.1 61 53.1 thin fill=blue
text 92 38.9 "g(y)" center size=7.4
text 338 87 "row sums:" left bold size=7.2
text 338 75 "marginal distribution of X" left size=7.2
text 338 42 "column sums:" left bold size=7.2
text 338 30 "marginal distribution of Y" left size=7.2
text 202 7 "each cell = P(X = x, Y = y); all cells together = 1" center size=7
:::

## 4.1.3 Conditional distributions

The **conditional probability distribution of X given Y = y_{j}** is obtained by dividing the column of y_{j} by its total:
**P(X = x_{i} | Y = y_{j}) = J_{ij}/g(y_{j})**, and similarly P(Y = y_{j} | X = x_{i}) = J_{ij}/f(x_{i}). Each conditional distribution is itself a probability distribution (its values add up to 1).

## 4.1.4 Independent random variables

X and Y are **independent** if **J_{ij} = f(x_{i}) g(y_{j}) for every pair (i, j)**: every entry equals the product of its row total and column total. If this fails for even one cell, X and Y are **dependent**.

## 4.1.5 Expectation, covariance and correlation

| Quantity | Formula |
|---|---|
| E(X), E(Y) | Σ x_{i} f(x_{i}), Σ y_{j} g(y_{j}) |
| E(XY) | Σ_{i} Σ_{j} x_{i} y_{j} J_{ij} |
| Variances | σ_{X}^{2} = E(X^{2}) − [E(X)]^{2}, σ_{Y}^{2} = E(Y^{2}) − [E(Y)]^{2} |
| Covariance | Cov(X, Y) = E(XY) − E(X)E(Y) |
| Correlation coefficient | ρ(X, Y) = Cov(X, Y)/(σ_{X} σ_{Y}) |

**Properties:**

- **Cov(X, X) = V(X)**; Cov(X, Y) = Cov(Y, X); Cov(aX + b, cY + d) = ac Cov(X, Y).
- **V(X ± Y) = V(X) + V(Y) ± 2 Cov(X, Y).**
- **−1 ≤ ρ ≤ 1.** ρ > 0 means X and Y tend to increase together; ρ < 0 means one tends to decrease as the other increases; ρ = ±1 means an exact linear relation.
- If X and Y are **independent**, then E(XY) = E(X)E(Y), so **Cov(X, Y) = 0 and ρ = 0**. The converse is not true: zero covariance does not imply independence (they may be related non-linearly).

**Proofs of two results:**

1. Cov(X, Y) is defined as E[(X − μ_{X})(Y − μ_{Y})]. Expanding: E[XY − μ_{Y}X − μ_{X}Y + μ_{X}μ_{Y}] = E(XY) − μ_{Y}μ_{X} − μ_{X}μ_{Y} + μ_{X}μ_{Y} = **E(XY) − E(X)E(Y)**.
2. V(X + Y) = E[(X + Y − μ_{X} − μ_{Y})^{2}] = E[(X − μ_{X})^{2}] + E[(Y − μ_{Y})^{2}] + 2E[(X − μ_{X})(Y − μ_{Y})] = **V(X) + V(Y) + 2Cov(X, Y)**. If X and Y are independent, Cov = 0 and V(X + Y) = V(X) + V(Y).

:::note Example 1 (marginals, covariance and correlation)
The joint distribution of X and Y is given below. Find the marginal distributions, E(X), E(Y), E(XY), Cov(X, Y), σ_{X}, σ_{Y} and ρ(X, Y). Are X and Y independent?

| X \\ Y | −4 | 2 | 7 | f(x) |
|---|---|---|---|---|
| 1 | 1/8 | 1/4 | 1/8 | 1/2 |
| 5 | 1/4 | 1/8 | 1/8 | 1/2 |
| g(y) | 3/8 | 3/8 | 1/4 | 1 |

E(X) = 1(1/2) + 5(1/2) = **3**. E(Y) = −4(3/8) + 2(3/8) + 7(1/4) = −12/8 + 6/8 + 14/8 = **1**.
E(XY) = (1)(−4)(1/8) + (1)(2)(1/4) + (1)(7)(1/8) + (5)(−4)(1/4) + (5)(2)(1/8) + (5)(7)(1/8) = (−4 + 4 + 7 − 40 + 10 + 35)/8 = 12/8 = **3/2**.
Cov(X, Y) = 3/2 − 3 × 1 = **−3/2**.
E(X^{2}) = 1(1/2) + 25(1/2) = 13 ⇒ σ_{X}^{2} = 13 − 9 = 4, **σ_{X} = 2**.
E(Y^{2}) = 16(3/8) + 4(3/8) + 49(1/4) = 79/4 ⇒ σ_{Y}^{2} = 79/4 − 1 = 75/4, **σ_{Y} = 4.3301**.
ρ = (−3/2)/(2 × 4.3301) = **−0.1732**.
Since Cov(X, Y) ≠ 0, X and Y are **not independent** (also, J(1, −4) = 1/8 but f(1)g(−4) = 3/16).
Check of the variance formula: V(X + Y) = V(X) + V(Y) + 2Cov = 4 + 75/4 − 3 = **79/4 = 19.75**. (Directly: X + Y takes the values −3, 3, 8, 1, 7, 12 with probabilities 1/8, 1/4, 1/8, 1/4, 1/8, 1/8; its mean is 4 and its mean square is 35.75, so the variance is 35.75 − 16 = 19.75.)
:::

:::note Example 2 (a conditional distribution)
For the distribution of Example 1, find the conditional distribution of X given Y = 2.
g(2) = 3/8. P(X = 1 | Y = 2) = (1/4)/(3/8) = **2/3**; P(X = 5 | Y = 2) = (1/8)/(3/8) = **1/3** (total 1).
:::

:::note Example 3 (drawing two balls)
A bag contains 2 white, 1 red and 3 black balls. Two balls are drawn at random without replacement. Let X be the number of white balls and Y the number of red balls drawn. Find the joint distribution of X and Y, the marginals and Cov(X, Y).
There are ^{6}C_{2} = 15 equally likely pairs. Counting the pairs for each (x, y):

| X \ Y | 0 | 1 | f(x) |
|---|---|---|---|
| 0 | 3/15 (two black) | 3/15 (red, black) | 6/15 = 2/5 |
| 1 | 6/15 (white, black) | 2/15 (white, red) | 8/15 |
| 2 | 1/15 (two white) | 0 | 1/15 |
| g(y) | 10/15 = 2/3 | 5/15 = 1/3 | 1 |

E(X) = 8/15 + 2/15 = **2/3**; E(Y) = **1/3**; E(XY) = 1 × 1 × 2/15 = **2/15**.
Cov(X, Y) = 2/15 − (2/3)(1/3) = 6/45 − 10/45 = **−4/45**. (V(X) = 16/45, V(Y) = 2/9, so ρ = −0.3162: drawing a red ball leaves less room for a white one.)
:::

:::note Example 4 (a joint pmf with an unknown constant)
The joint pmf of X and Y is J(x, y) = k(2x + y) for x = 0, 1, 2 and y = 0, 1, 2, 3. Find k, P(X = 2, Y = 1), P(X ≥ 1, Y ≤ 2) and the marginal distributions. Are X and Y independent?
Σ (2x + y) over all 12 cells = 4 × 2(0 + 1 + 2) + 3(0 + 1 + 2 + 3) = 24 + 18 = 42 ⇒ **k = 1/42**.
P(X = 2, Y = 1) = (4 + 1)/42 = **5/42**.
P(X ≥ 1, Y ≤ 2) = [(2 + 3 + 4) + (4 + 5 + 6)]/42 = 24/42 = **4/7**.
Marginal of X: f(0) = 6/42 = **1/7**, f(1) = 14/42 = **1/3**, f(2) = 22/42 = **11/21**.
Marginal of Y: g(0) = 6/42 = **1/7**, g(1) = 9/42 = **3/14**, g(2) = 12/42 = **2/7**, g(3) = 15/42 = **5/14**.
J(0, 0) = 0, but f(0)g(0) = 1/49 ≠ 0, so X and Y are **dependent**.
:::

:::note Example 5 (an independent pair)
Two fair coins are tossed. X = 1 if the first coin shows a head (else 0) and Y = 1 if the second coin shows a head (else 0). Show that X and Y are independent and that Cov(X, Y) = 0.
Every cell of the joint table is 1/4, and every marginal probability is 1/2, so J_{ij} = 1/4 = (1/2)(1/2) = f(x_{i})g(y_{j}) for all cells: **independent**.
E(X) = E(Y) = 1/2, E(XY) = 1 × 1 × 1/4 = 1/4 ⇒ Cov = 1/4 − 1/4 = **0**.
:::

# 4.2 Introduction to Stochastic Processes

A **stochastic (random) process** is a **family of random variables {X_{t}}, indexed by a parameter t** (usually time), that describes a system evolving randomly over time. The set of possible values of X_{t} is the **state space**.

- **Discrete-time** processes are observed at steps t = 0, 1, 2, ... (the weather each day, the state of a machine at each hour); **continuous-time** processes at all times t ≥ 0 (the number of jobs in a queue).
- The state space may be **discrete** (finite or countable) or **continuous**.
- Examples: the sequence of web pages a user visits, packets in a router's buffer, stock prices, the queue length at a server, words in a sentence (language models).

# 4.3 Probability Vectors and Stochastic Matrices

- A **probability vector** is a row vector v = (v_{1}, v_{2}, ..., v_{n}) whose entries are **non-negative and add up to 1**. Example: (1/4, 0, 1/2, 1/4). It describes the probabilities of being in each state.
- A **stochastic matrix** P is a **square matrix in which every row is a probability vector**: all entries are non-negative and each row sums to 1.

**How a matrix is written here:** row by row. For example P = [[0.8, 0.2], [0.4, 0.6]] has the first row 0.8, 0.2 and the second row 0.4, 0.6. In the answer book write it in the usual form with big brackets.

**Properties:** (1) If P is stochastic and v is a probability vector, then vP is also a probability vector. (2) **The product of two stochastic matrices is stochastic**; hence every power P^{n} is stochastic.

:::note Example 6 (identifying stochastic matrices)
Which of these are stochastic matrices? A = [[1/3, 2/3], [1/2, 1/2]], B = [[1/4, 3/4], [2/3, 1/2]], C = [[0, 1, 0], [1/2, 1/4, 1/4], [1/3, 0, 2/3]], D = [[1/2, 1/2], [−1/4, 5/4]].
A: rows sum to 1, entries ≥ 0: **stochastic**. B: second row sums to 7/6: **not stochastic**. C: rows sum to 1: **stochastic**. D: has a negative entry: **not stochastic**.
:::

## 4.3.1 Regular stochastic matrices and fixed points

A stochastic matrix P is **regular** if **some power P^{m} has all entries positive** (strictly greater than zero).

**Theorem:** if P is a regular stochastic matrix, then:

1. P has a **unique fixed probability vector** t, called the **stationary distribution**, satisfying **tP = t**, and the entries of t are all positive.
2. The powers P, P^{2}, P^{3}, ... approach the matrix T whose **every row is t**.
3. For any probability vector p, the sequence pP, pP^{2}, ... approaches t: **in the long run, the chain forgets its starting state**.

**Finding the fixed vector:** write t = (x, y, ...), solve the equations tP = t together with x + y + ... = 1.

:::note Example 7 (regular matrix and its fixed vector)
Show that P = [[0, 1], [1/2, 1/2]] is regular and find its unique fixed probability vector.
P^{2} = [[1/2, 1/2], [1/4, 3/4]] has all entries positive, so P is **regular**.
Let t = (x, y) with tP = t: from the first column, (1/2)y = x; with x + y = 1: x = 1/3, y = 2/3. **t = (1/3, 2/3)**.
:::

:::note Example 8 (a 3 × 3 regular matrix)
Show that A = [[0, 2/3, 1/3], [1/2, 0, 1/2], [1/2, 1/2, 0]] is regular and find its unique fixed probability vector.
A^{2} = [[1/2, 1/6, 1/3], [1/4, 7/12, 1/6], [1/4, 1/3, 5/12]] has all entries positive, so A is **regular**.
Let t = (x, y, z). tA = t gives: (1/2)y + (1/2)z = x, (2/3)x + (1/2)z = y, (1/3)x + (1/2)y = z, with x + y + z = 1.
From the first equation y + z = 2x, so x + 2x = 1 ⇒ x = 1/3 and y + z = 2/3. The third equation gives z = 1/9 + y/2, so y + 1/9 + y/2 = 2/3 ⇒ y = 10/27, z = 8/27.
**t = (1/3, 10/27, 8/27) = (9/27, 10/27, 8/27).**
:::

# 4.4 Markov Chains

A **Markov chain** is a discrete-time stochastic process X_{0}, X_{1}, X_{2}, ... with a finite (or countable) state space, which has the **Markov property**: **the probability of the next state depends only on the present state, not on the past history**:

P(X_{n+1} = j | X_{n} = i, X_{n−1}, ..., X_{0}) = P(X_{n+1} = j | X_{n} = i) = p_{ij}

The numbers p_{ij} are the **transition probabilities** (assumed constant over time: a **homogeneous** chain). They form the **transition matrix** P = (p_{ij}), which is a stochastic matrix: row i lists the probabilities of moving from state i to each state.

:::fig A two-state Markov chain (weather) and its transition matrix P
type: draw
size: 460 96
circle 80 38.6 24 thin fill=cream
text 80 33.4 "Sunny" center bold size=7.6
circle 210 38.6 24 thin fill=blue
text 210 33.4 "Rainy" center bold size=7.6
pline 107.1 49.6 112.5 51.3 117.9 52.9 123.3 54.2 128.8 55.2 134.2 56 139.6 56.4 145.0 56.6 150.4 56.4 155.8 56 161.2 55.2 166.7 54.2 172.1 52.9 177.5 51.3 navy
arrow 172.1 52.9 182.9 49.6 navy
text 145 59 "0.2" center size=7.6
pline 182.9 27.6 177.5 25.9 172.1 24.3 166.7 23 161.2 22 155.8 21.2 150.4 20.8 145.0 20.6 139.6 20.8 134.2 21.2 128.8 22 123.3 23 117.9 24.3 112.5 25.9 navy
arrow 117.9 24.3 107.1 27.6 navy
text 145 7 "0.4" center size=7.6
pline 87.1 63.2 88.4 64.5 89.5 66.1 90.3 67.8 90.8 69.7 91.0 71.6 90.8 73.5 90.3 75.4 89.5 77.1 88.4 78.7 87.1 80 85.5 81.1 83.8 81.9 81.9 82.4 80.0 82.6 78.1 82.4 76.2 81.9 74.5 81.1 72.9 80 71.6 78.7 70.5 77.1 69.7 75.4 69.2 73.5 69.0 71.6 69.2 69.7 69.7 67.8 70.5 66.1 71.6 64.5 navy
arrow 70.5 66.1 72.9 63.2 navy
text 80 84 "0.8" center size=7.6
pline 217.1 63.2 218.4 64.5 219.5 66.1 220.3 67.8 220.8 69.7 221.0 71.6 220.8 73.5 220.3 75.4 219.5 77.1 218.4 78.7 217.1 80 215.5 81.1 213.8 81.9 211.9 82.4 210.0 82.6 208.1 82.4 206.2 81.9 204.5 81.1 202.9 80 201.6 78.7 200.5 77.1 199.7 75.4 199.2 73.5 199.0 71.6 199.2 69.7 199.7 67.8 200.5 66.1 201.6 64.5 navy
arrow 200.5 66.1 202.9 63.2 navy
text 210 84 "0.6" center size=7.6
text 345 82 "today (row), tomorrow (column)" center size=7
poly 321 54.1 369 54.1 369 75.1 321 75.1 thin fill=blue
text 345 61.9 "Sunny" center size=7.6
poly 371 54.1 419 54.1 419 75.1 371 75.1 thin fill=blue
text 395 61.9 "Rainy" center size=7.6
poly 271 31.1 319 31.1 319 52.1 271 52.1 thin fill=blue
text 295 38.9 "Sunny" center size=7.6
poly 321 31.1 369 31.1 369 52.1 321 52.1 thin fill=white
text 345 38.9 "0.8" center size=7.6
poly 371 31.1 419 31.1 419 52.1 371 52.1 thin fill=white
text 395 38.9 "0.2" center size=7.6
poly 271 8.1 319 8.1 319 29.1 271 29.1 thin fill=blue
text 295 15.9 "Rainy" center size=7.6
poly 321 8.1 369 8.1 369 29.1 321 29.1 thin fill=white
text 345 15.9 "0.4" center size=7.6
poly 371 8.1 419 8.1 419 29.1 371 29.1 thin fill=white
text 395 15.9 "0.6" center size=7.6
:::

**Applications:** weather models, Google's **PageRank** (a random surfer moving between web pages), queueing and buffer models, speech recognition and text generation, reliability of machines, customer brand switching, board games such as snakes and ladders.

## 4.4.1 Higher transition probabilities

The **n-step transition probability** p_{ij}^{(n)} is the probability of moving from state i to state j in exactly n steps. **The n-step transition matrix is P^{n}** (the n-th power of P), because P(i → j in two steps) = Σ_{k} p_{ik} p_{kj} (Chapman-Kolmogorov equations).

If p^{(0)} is the **initial probability distribution** (a probability vector over the states), then the distribution after n steps is

**p^{(n)} = p^{(0)} P^{n}** (and p^{(n)} = p^{(n−1)} P).

:::note Example 9 (weather after two and three days)
For the weather chain in the figure, P = [[0.8, 0.2], [0.4, 0.6]] (states: sunny, rainy). Today is sunny. Find the probability that (a) it is rainy the day after tomorrow (b) it is sunny in three days. (c) What fraction of days are sunny in the long run?
(a) P^{2} = [[0.8 × 0.8 + 0.2 × 0.4, 0.8 × 0.2 + 0.2 × 0.6], [0.4 × 0.8 + 0.6 × 0.4, 0.4 × 0.2 + 0.6 × 0.6]] = [[0.72, 0.28], [0.56, 0.44]]. From sunny: P(rainy in 2 days) = **0.28**.
(b) P^{3} = P^{2} P: first row = (0.72 × 0.8 + 0.28 × 0.4, 0.72 × 0.2 + 0.28 × 0.6) = (0.688, 0.312). P(sunny in 3 days) = **0.688**.
(c) t = (x, y), tP = t: 0.8x + 0.4y = x ⇒ 0.4y = 0.2x ⇒ x = 2y; x + y = 1 ⇒ **t = (2/3, 1/3)**: about 66.7% of days are sunny in the long run.
:::

:::note Example 10 (two steps with an initial distribution)
A Markov chain with states 1, 2, 3 has P = [[1/2, 1/4, 1/4], [1/3, 1/3, 1/3], [0, 1/2, 1/2]] and initial distribution p^{(0)} = (1/2, 1/2, 0). Find P^{2}, p^{(1)} and p^{(2)}, and P(X_{2} = 1).
P^{2} = [[1/3, 1/3, 1/3], [5/18, 13/36, 13/36], [1/6, 5/12, 5/12]] (each entry is a row of P times a column of P; for example, row 1 × column 1 = 1/4 + 1/12 + 0 = 1/3).
p^{(1)} = p^{(0)}P = (1/4 + 1/6, 1/8 + 1/6, 1/8 + 1/6) = **(5/12, 7/24, 7/24)**.
p^{(2)} = p^{(0)}P^{2} = (1/6 + 5/36, 1/6 + 13/72, 1/6 + 13/72) = **(11/36, 25/72, 25/72)**, so P(X_{2} = 1) = **11/36**.
Check: each distribution adds up to 1.
:::

:::note Example 11 (study habits)
A student's study habits are as follows. If he studies one night, he is 70% sure not to study the next night. If he does not study one night, he is 60% sure not to study the next night either. In the long run, how often does he study?
States: S (studies), N (does not). P = [[0.3, 0.7], [0.4, 0.6]].
tP = t with t = (x, y): 0.3x + 0.4y = x ⇒ 0.4y = 0.7x; and x + y = 1 ⇒ x = 4/11, y = 7/11.
He studies **4/11 ≈ 36.4%** of the nights in the long run.
:::

:::note Example 12 (three boys throwing a ball)
Three boys A, B and C are throwing a ball to each other. A always throws to B, B always throws to C, and C is just as likely to throw to A as to B. If C was the first to throw, find the probabilities that after three throws A, B or C has the ball, and find the long-run proportions.
Transition matrix P:

| From \ To | A | B | C |
|---|---|---|---|
| A | 0 | 1 | 0 |
| B | 0 | 0 | 1 |
| C | 1/2 | 1/2 | 0 |

Initial distribution p^{(0)} = (0, 0, 1).
p^{(1)} = p^{(0)}P = (1/2, 1/2, 0); p^{(2)} = p^{(1)}P = (0, 1/2, 1/2); p^{(3)} = p^{(2)}P = (1/4, 1/4, 1/2).
After three throws: **A 1/4, B 1/4, C 1/2**.
Stationary vector t = (x, y, z): x = z/2, y = x + z/2, z = y, with x + y + z = 1 ⇒ **t = (1/5, 2/5, 2/5)**. (P is regular because P^{5} has all entries positive.)
:::

:::fig Transition diagrams of two Markov chains
type: draw
size: 460 143.4
circle 60 100 15 thin fill=blue
text 60 94.6 "A" center bold size=8.4
circle 180 100 15 thin fill=cream
text 180 94.6 "B" center bold size=8.4
circle 120 22 15 thin fill=pink
text 120 16.6 "C" center bold size=8.4
pline 80.0 100 85.0 100 90.0 100 95.0 100 100.0 100 105.0 100 110.0 100 115.0 100 120.0 100 125.0 100 130.0 100 135.0 100 140.0 100 145.0 100 150.0 100 155.0 100 navy
arrow 150 100 160 100 navy
text 120 102.4 "1" center size=7.4
pline 176.2 82.3 174.8 78.1 173.3 74.1 171.7 70.2 169.9 66.4 167.9 62.7 165.8 59.2 163.5 55.8 161.1 52.5 158.5 49.3 155.8 46.2 152.9 43.2 149.9 40.4 146.7 37.7 143.3 35.1 139.8 32.6 navy
arrow 143.3 35.1 136.2 30.3 navy
text 176 53.4 "1" center size=7.4
pline 123.8 39.7 125.2 43.9 126.7 47.9 128.3 51.8 130.1 55.6 132.1 59.3 134.2 62.8 136.5 66.2 138.9 69.5 141.5 72.7 144.2 75.8 147.1 78.8 150.1 81.6 153.3 84.3 156.7 86.9 160.2 89.4 navy
arrow 156.7 86.9 163.8 91.7 navy
text 131 69.4 "1/2" center size=7.4
pline 110.0 35 107.5 38.2 105.0 41.5 102.5 44.7 100.0 48 97.5 51.2 95.0 54.5 92.5 57.8 90.0 61 87.5 64.2 85.0 67.5 82.5 70.8 80.0 74 77.5 77.2 75.0 80.5 72.5 83.7 navy
arrow 75 80.5 70 87 navy
text 76 51.4 "1/2" center size=7.4
text 120 131.4 "Three boys and a ball" center bold size=7.4
circle 268 68 13 thin fill=pink
text 268 62.6 "0" center bold size=8.4
circle 318 68 13 thin fill=blue
text 318 62.6 "1" center bold size=8.4
circle 368 68 13 thin fill=blue
text 368 62.6 "2" center bold size=8.4
circle 418 68 13 thin fill=green
text 418 62.6 "3" center bold size=8.4
pline 326.3 78 328.4 80.2 330.5 82.1 332.6 83.9 334.7 85.3 336.8 86.5 338.8 87.3 340.9 87.8 343.0 88 345.1 87.8 347.2 87.3 349.2 86.5 351.3 85.3 353.4 83.9 355.5 82.1 357.6 80.2 navy
arrow 355.5 82.1 359.7 78 navy
text 343 90.4 "1/2" center size=7
pline 359.7 58 357.6 55.8 355.5 53.9 353.4 52.1 351.3 50.7 349.2 49.5 347.2 48.7 345.1 48.2 343.0 48 340.9 48.2 338.8 48.7 336.8 49.5 334.7 50.7 332.6 52.1 330.5 53.9 328.4 55.8 navy
arrow 330.5 53.9 326.3 58 navy
text 343 35.4 "1/2" center size=7
pline 309.7 78 307.6 80.2 305.5 82.1 303.4 83.9 301.3 85.3 299.2 86.5 297.2 87.3 295.1 87.8 293.0 88 290.9 87.8 288.8 87.3 286.8 86.5 284.7 85.3 282.6 83.9 280.5 82.1 278.4 80.2 navy
arrow 280.5 82.1 276.3 78 navy
text 293 90.4 "1/2" center size=7
pline 376.3 78 378.4 80.2 380.5 82.1 382.6 83.9 384.7 85.3 386.8 86.5 388.8 87.3 390.9 87.8 393.0 88 395.1 87.8 397.2 87.3 399.2 86.5 401.3 85.3 403.4 83.9 405.5 82.1 407.6 80.2 navy
arrow 405.5 82.1 409.7 78 navy
text 393 90.4 "1/2" center size=7
text 268 39.4 "stays" center italic size=6.8
text 418 39.4 "stays" center italic size=6.8
text 343 131.4 "Gambler with 0 to 3 rupees" center bold size=7.4
text 343 19.4 "0 and 3 are absorbing states" center size=7
:::

:::note Example 13 (train or car)
A man either drives his car or takes a train to work each day. He never goes two days in a row by train; but if he drives one day, the next day he is just as likely to drive again as to take the train. On the first day he tossed a fair die and drove to work if and only if a 6 appeared. Find (a) the probability that he takes the train on the third day (b) the probability that he drives in the long run.
States: T (train), D (drive). P = [[0, 1], [1/2, 1/2]]. Initial distribution (first day): p^{(0)} = (5/6, 1/6).
Second day: p^{(1)} = p^{(0)}P = (1/12, 11/12). Third day: p^{(2)} = p^{(1)}P = (11/24, 13/24).
(a) P(train on the third day) = **11/24**.
(b) P^{2} = [[1/2, 1/2], [1/4, 3/4]] is positive, so P is regular; its fixed vector is (1/3, 2/3) (Example 7). In the long run he drives **2/3 of the time**.
:::

# 4.5 Stationary Distribution of Regular Markov Chains

If the transition matrix P of a Markov chain is **regular**, the chain has a **unique stationary (steady-state) distribution** t with **tP = t**, and whatever the initial distribution, **p^{(n)} → t as n → ∞**. The entry t_{j} gives the **long-run fraction of time the chain spends in state j**.

**Steps to find the stationary distribution:**

1. Check that P is regular (some power has all entries positive; if P itself has all positive entries, it is regular).
2. Let t = (t_{1}, t_{2}, ..., t_{n}) and write the n equations of tP = t.
3. Replace one of them (they are dependent) by t_{1} + t_{2} + ... + t_{n} = 1 and solve.
4. Check: each t_{j} > 0 and Σ t_{j} = 1.

:::note Example 14 (brand switching)
Customers switch among three brands of mobile phones A, B, C each year with the probabilities below. Find the long-run market shares.

| From \ To | A | B | C |
|---|---|---|---|
| A | 0.7 | 0.2 | 0.1 |
| B | 0.1 | 0.8 | 0.1 |
| C | 0.2 | 0.2 | 0.6 |

All entries of P are positive, so P is regular. Let t = (x, y, z):
0.7x + 0.1y + 0.2z = x ⇒ −0.3x + 0.1y + 0.2z = 0; 0.2x + 0.8y + 0.2z = y ⇒ 0.2x − 0.2y + 0.2z = 0 ⇒ y = x + z; x + y + z = 1 ⇒ 2(x + z) = 1 ⇒ x + z = 1/2, y = 1/2.
From the first equation: −0.3x + 0.05 + 0.2(1/2 − x) = 0 ⇒ −0.5x + 0.15 = 0 ⇒ x = 0.3, z = 0.2.
Long-run shares: **A 30%, B 50%, C 20%**.
:::

:::note Example 15 (PageRank of three web pages)
Page A links to B and C, page B links only to C, and page C links only to A. A random surfer follows a link chosen uniformly at random from the current page. Find the long-run fraction of time spent on each page (its rank).
| From \ To | A | B | C |
|---|---|---|---|
| A | 0 | 1/2 | 1/2 |
| B | 0 | 0 | 1 |
| C | 1 | 0 | 0 |

P^{5} has all entries positive, so P is regular.
tP = t with t = (x, y, z): x = z, y = x/2, z = x/2 + y; with x + y + z = 1: x = 2/5, y = 1/5, z = 2/5.
**Ranks: A 0.4, C 0.4, B 0.2.** This is the idea behind Google's PageRank (which also adds a small probability of jumping to a random page).
:::

## 4.5.1 Classification of states

- State j is **accessible** from state i if p_{ij}^{(n)} > 0 for some n; states i and j **communicate** if each is accessible from the other.
- A chain is **irreducible** if every state communicates with every other state (it is a single communicating class). Every regular chain is irreducible.
- A state is **recurrent (persistent)** if the chain is certain to return to it, and **transient** if there is a positive probability of never returning.
- The **period** of a state is the greatest common divisor of the numbers of steps in which a return to it is possible. A state with period 1 is **aperiodic**; for example a two-state chain with P = [[0, 1], [1, 0]] has period 2 and is not regular.
- A state that is recurrent and aperiodic (with a finite mean return time) is **ergodic**. A finite chain that is irreducible and aperiodic is regular, so it has a unique stationary distribution.

# 4.6 Absorbing States

A state i is **absorbing** if **p_{ii} = 1**: once the chain enters it, it can never leave. A Markov chain is an **absorbing chain** if it has at least one absorbing state and **from every state it is possible to reach an absorbing state** (in one or more steps). The other states are **transient**.

An absorbing chain is **not regular** (the row of an absorbing state has zeros that stay zero in every power), so it has no positive stationary vector; instead, the chain is eventually absorbed with probability 1.

**Canonical form and fundamental matrix:** order the states so that the transient states come first: P = [[Q, R], [0, I]], where Q holds transitions among transient states, R from transient to absorbing states, and I is an identity matrix. Then:

- **N = (I − Q)^{−1}** is the **fundamental matrix**: N_{ij} is the expected number of visits to transient state j starting from transient state i.
- **t = N·1** (row sums of N) gives the **expected number of steps before absorption**.
- **B = NR** gives the **probabilities of absorption** in each absorbing state.

:::note Example 16 (gambler's ruin)
A player has ₹1 and bets ₹1 at a time, winning or losing with probability 1/2 each, and stops when he has ₹0 or ₹3. Identify the absorbing states and find the probability that he finally reaches ₹3, and the expected number of bets.
States 0, 1, 2, 3; p_{00} = p_{33} = 1, so **0 and 3 are absorbing**, and 1 and 2 are transient.
Transient states (1, 2): Q = [[0, 1/2], [1/2, 0]], R (to 0, 3) = [[1/2, 0], [0, 1/2]].
N = (I − Q)^{−1} = [[4/3, 2/3], [2/3, 4/3]]; B = NR = [[2/3, 1/3], [1/3, 2/3]]; t = N·1 = (2, 2).
Starting with ₹1: probability of reaching ₹3 = **1/3** (ruin probability 2/3), and the expected number of bets = **2**.
:::

:::note Example 17 (students passing or dropping out)
In a two-year course, each year a first-year student is promoted with probability 0.8, repeats with probability 0.1 and drops out with probability 0.1; a second-year student graduates with probability 0.85, repeats with probability 0.1 and drops out with probability 0.05. Find the probability that a new student finally graduates and the expected number of years spent in the course.
States: Y1, Y2 (transient), G, D (absorbing). Q = [[0.1, 0.8], [0, 0.1]], R = [[0, 0.1], [0.85, 0.05]] (columns G, D).
N = (I − Q)^{−1} = [[10/9, 80/81], [0, 10/9]].
B = NR: first row = (80/81 × 0.85, 10/9 × 0.1 + 80/81 × 0.05) = (68/81, 13/81).
A new student graduates with probability **68/81 ≈ 0.8395** (drops out with probability 0.1605).
Expected years = first row sum of N = 10/9 + 80/81 = **170/81 ≈ 2.10 years**.
:::

## 4.6.1 Markov chains in computer science

| Application | States | What the chain gives |
|---|---|---|
| PageRank (web search) | Web pages | Stationary distribution = importance (rank) of each page |
| Text prediction, autocomplete | Words or characters | Probability of the next word given the current one |
| Queueing in routers and servers | Number of packets or jobs waiting | Long-run buffer occupancy, delays, packet loss |
| Reliability and availability | Working, degraded, failed | Long-run availability of a system |
| Hidden Markov models | Hidden phonemes or tags | Speech recognition, part-of-speech tagging |
| Randomised algorithms (MCMC) | Configurations | Sampling from complex distributions |

**Steps for a Markov chain problem:** (1) identify the states and write the transition matrix P (each row sums to 1); (2) for probabilities after n steps, compute p^{(n)} = p^{(0)}P^{n}; (3) for long-run behaviour, check regularity and solve tP = t with Σt = 1; (4) for absorbing chains, use N = (I − Q)^{−1}.

:::note Common mistakes in this module
- Saying that X and Y are independent because Cov(X, Y) = 0. The converse is not true.
- Testing the independence in one cell only. Every cell must satisfy J_{ij} = f(x_{i})g(y_{j}).
- Solving Pt = t in place of tP = t. The vector t is a row and stands on the left.
- Forgetting the condition x + y + z = 1. The equations tP = t alone have infinitely many solutions.
- Writing the transition matrix with columns that add up to 1. Here the rows add up to 1.
- Starting with the wrong power: "on the third day" is two steps after the first day.
:::

# 4.7 Practice (with answers)

:::panel
1. If X and Y are independent with V(X) = 4 and V(Y) = 9, find V(2X − 3Y). Answer: 4(4) + 9(9) = 97.
2. Is (1/2, 1/3, 1/4) a probability vector? Answer: no (sum = 13/12).
3. Find the fixed probability vector of P = [[1/2, 1/2], [1/3, 2/3]]. Answer: (2/5, 3/5).
4. Is P = [[1, 0], [1/2, 1/2]] regular? Answer: no (state 1 is absorbing; the (1, 2) entry of every power is 0).
5. For P = [[0.8, 0.2], [0.4, 0.6]], find P(sunny tomorrow) if today is rainy. Answer: 0.4.
6. J(0, 0) = 0.1, J(0, 1) = 0.2, J(1, 0) = 0.3, J(1, 1) = 0.4. Find Cov(X, Y). Answer: 0.4 − 0.7 × 0.6 = −0.02.
7. E(X) = 2, E(Y) = 3, E(XY) = 7, σ_{X} = 1, σ_{Y} = 2. Find ρ. Answer: 1/2.
8. Find the long-run distribution for P = [[0.9, 0.1], [0.5, 0.5]]. Answer: (5/6, 1/6).
9. For the same P, find the probability of being in state 2 after two steps, if the chain starts in state 1. Answer: 0.9 × 0.1 + 0.1 × 0.5 = 0.14.
10. The gambler of Example 16 starts with ₹2. Find the probability that he reaches ₹3. Answer: 2/3.
:::

# Quick Revision

:::panel
- Joint pmf J_{ij} ≥ 0, ΣΣ J_{ij} = 1; marginals f(x_{i}) = row sums, g(y_{j}) = column sums.
- Independent ⇔ J_{ij} = f(x_{i})g(y_{j}) for every cell.
- E(XY) = ΣΣ x_{i}y_{j}J_{ij}; Cov = E(XY) − E(X)E(Y); ρ = Cov/(σ_{X}σ_{Y}), −1 ≤ ρ ≤ 1; independent ⇒ Cov = 0 (not conversely); V(X ± Y) = V(X) + V(Y) ± 2Cov.
- Stochastic process: family of random variables indexed by time; state space.
- Probability vector: entries ≥ 0, sum 1. Stochastic matrix: each row a probability vector; products and powers are stochastic.
- Regular: some power has all entries positive ⇒ unique fixed vector t (tP = t), P^{n} → rows equal to t.
- Markov property: next state depends only on the present state. Transition matrix P; n-step matrix P^{n}; p^{(n)} = p^{(0)}P^{n}.
- Stationary distribution: solve tP = t with Σt = 1; long-run fraction of time in each state.
- Absorbing state: p_{ii} = 1; absorbing chain; N = (I − Q)^{−1}, expected steps N·1, absorption probabilities NR.
:::

# 4.8 Important Exam Questions

:::panel
1. Define joint probability distribution, marginal distributions and independent random variables.
2. Define covariance and the correlation coefficient and state their properties.
3. Problems: given a joint distribution table, find the marginals, E(X), E(Y), E(XY), Cov(X, Y), σ_{X}, σ_{Y} and ρ, and test independence.
4. Problems with J(x, y) = k(...): find k and the probabilities.
5. Define a stochastic process, a probability vector, a stochastic matrix and a regular stochastic matrix, with examples.
6. Define a Markov chain and the transition matrix. Explain higher transition probabilities.
7. Find the unique fixed probability vector of a regular stochastic matrix.
8. Problems: three boys throwing a ball, study habits, weather and brand-switching chains: probabilities after n steps and long-run behaviour.
9. Define an absorbing state and an absorbing Markov chain, with an example.
:::
