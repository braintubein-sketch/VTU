---
code: BCS301
subject: Mathematics for Computer Science
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with every step shown. The same paper is written by CSE, ISE, AI and ML, AI and DS and Data Science students (BCS301, BAD301, BAI301, BDS301). SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so read the full notes as well. Carry the statistical tables if your college allows them.
---

# Module 1: Probability Distributions

## Probability Mass Function :: Define a probability mass function. A random variable X has the distribution x: 0, 1, 2, 3, 4, 5, 6, 7 with p(x): 0, k, 2k, 2k, 3k, k^{2}, 2k^{2}, 7k^{2} + k. Find k, P(X < 6), P(X ≥ 6), P(0 < X < 5), the mean and the variance. [7 marks]

If a discrete random variable X takes the values x_{1}, x_{2}, ..., then p(x_{i}) = P(X = x_{i}) is its **probability mass function (pmf)** when **p(x_{i}) ≥ 0 for every i** and **Σ p(x_{i}) = 1**.

**To find k:** the probabilities must add up to 1:

0 + k + 2k + 2k + 3k + k^{2} + 2k^{2} + 7k^{2} + k = 1 ⇒ 10k^{2} + 9k − 1 = 0 ⇒ (10k − 1)(k + 1) = 0.

k = −1 is rejected, because a probability cannot be negative. So **k = 1/10**, and the distribution is:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| p(x) | 0 | 0.1 | 0.2 | 0.2 | 0.3 | 0.01 | 0.02 | 0.17 |

**Probabilities**

- P(X < 6) = 0 + 0.1 + 0.2 + 0.2 + 0.3 + 0.01 = **0.81**
- P(X ≥ 6) = 1 − P(X < 6) = 1 − 0.81 = **0.19**
- P(0 < X < 5) = 0.1 + 0.2 + 0.2 + 0.3 = **0.8**

**Mean** μ = Σ x p(x) = 1(0.1) + 2(0.2) + 3(0.2) + 4(0.3) + 5(0.01) + 6(0.02) + 7(0.17) = **3.66**

**Variance:** E(X^{2}) = Σ x^{2} p(x) = 0.1 + 0.8 + 1.8 + 4.8 + 0.25 + 0.72 + 8.33 = 16.80

σ^{2} = E(X^{2}) − μ^{2} = 16.80 − (3.66)^{2} = 16.80 − 13.3956 = **3.4044**

## Binomial Distribution: Mean and SD :: Derive the mean and the standard deviation of the binomial distribution. [7 marks]

In n independent trials, let p be the probability of success in each trial and q = 1 − p. The number of successes X has the pmf

**P(X = x) = ^{n}C_{x} p^{x} q^{n − x},  x = 0, 1, 2, ..., n.**

**Mean**

μ = E(X) = Σ_{x=0}^{n} x ^{n}C_{x} p^{x} q^{n−x}

The term x = 0 is zero, and x ^{n}C_{x} = n ^{n−1}C_{x−1}. So

μ = Σ_{x=1}^{n} n ^{n−1}C_{x−1} p^{x} q^{n−x} = np Σ_{x=1}^{n} ^{n−1}C_{x−1} p^{x−1} q^{(n−1)−(x−1)}

The sum is the binomial expansion of (q + p)^{n−1}, and q + p = 1. Hence **μ = np**.

**Variance**

First find E[X(X − 1)] with x(x − 1) ^{n}C_{x} = n(n − 1) ^{n−2}C_{x−2}:

E[X(X − 1)] = n(n − 1)p^{2} Σ_{x=2}^{n} ^{n−2}C_{x−2} p^{x−2} q^{n−x} = n(n − 1)p^{2}(q + p)^{n−2} = n(n − 1)p^{2}

E(X^{2}) = E[X(X − 1)] + E(X) = n(n − 1)p^{2} + np

σ^{2} = E(X^{2}) − μ^{2} = n^{2}p^{2} − np^{2} + np − n^{2}p^{2} = np − np^{2} = np(1 − p) = **npq**

**Standard deviation** σ = **√(npq)**

**Result:** mean = np, variance = npq, SD = √(npq). Since q < 1, the variance is always less than the mean.

## Poisson Distribution: Mean and Variance :: Derive the mean and the variance of the Poisson distribution. [7 marks]

The Poisson distribution is the limit of the binomial distribution when n is very large, p is very small and np = m stays finite. Its pmf is

**P(X = x) = e^{−m} m^{x}/x!,  x = 0, 1, 2, ...  (m > 0)**

**Mean**

μ = E(X) = Σ_{x=0}^{∞} x e^{−m} m^{x}/x!

The term x = 0 is zero, and x/x! = 1/(x − 1)!. So

μ = e^{−m} Σ_{x=1}^{∞} m^{x}/(x − 1)! = m e^{−m} Σ_{x=1}^{∞} m^{x−1}/(x − 1)!

The sum is 1 + m + m^{2}/2! + ... = e^{m}. Hence μ = m e^{−m} e^{m} = **m**.

**Variance**

E[X(X − 1)] = Σ_{x=0}^{∞} x(x − 1) e^{−m} m^{x}/x!

The terms x = 0 and x = 1 are zero, and x(x − 1)/x! = 1/(x − 2)!. So

E[X(X − 1)] = m^{2} e^{−m} Σ_{x=2}^{∞} m^{x−2}/(x − 2)! = m^{2} e^{−m} e^{m} = m^{2}

E(X^{2}) = E[X(X − 1)] + E(X) = m^{2} + m

σ^{2} = E(X^{2}) − μ^{2} = m^{2} + m − m^{2} = **m**

**Result:** for a Poisson distribution **mean = variance = m**, and the standard deviation is √m.

## Probability Density Function :: A continuous random variable has the density f(x) = kx^{2} for 0 ≤ x ≤ 3 and 0 elsewhere. Find k, P(1 ≤ X ≤ 2), P(X ≤ 1), P(X > 1), the mean and the variance. [6 marks]

A function f(x) is a **probability density function** if f(x) ≥ 0 and ∫_{−∞}^{∞} f(x) dx = 1.

**To find k:** ∫_{0}^{3} kx^{2} dx = k[x^{3}/3]_{0}^{3} = 9k = 1 ⇒ **k = 1/9**. So f(x) = x^{2}/9 for 0 ≤ x ≤ 3.

**Probabilities**

- P(1 ≤ X ≤ 2) = ∫_{1}^{2} (x^{2}/9) dx = (1/27)[x^{3}]_{1}^{2} = (8 − 1)/27 = **7/27 = 0.2593**
- P(X ≤ 1) = ∫_{0}^{1} (x^{2}/9) dx = **1/27 = 0.0370**
- P(X > 1) = 1 − P(X ≤ 1) = 1 − 1/27 = **26/27 = 0.9630**

**Mean** μ = ∫_{0}^{3} x f(x) dx = (1/9) ∫_{0}^{3} x^{3} dx = (1/9)(81/4) = **9/4 = 2.25**

**Variance:** E(X^{2}) = (1/9) ∫_{0}^{3} x^{4} dx = (1/9)(243/5) = 27/5

σ^{2} = E(X^{2}) − μ^{2} = 27/5 − 81/16 = (432 − 405)/80 = **27/80 = 0.3375**

## Binomial and Poisson Problems :: (a) Out of 800 families with 4 children each, how many would you expect to have (i) 2 boys and 2 girls (ii) at least one boy (iii) no girl? Assume that boys and girls are equally likely. (b) The chance that a driver has an accident in a year is 0.003. Out of 1000 drivers, find the probability of (i) no accident (ii) more than 2 accidents. [8 marks]

**(a) Binomial distribution.** Let X be the number of boys. n = 4, p = q = 1/2, so P(x) = ^{4}C_{x} (1/2)^{4} = ^{4}C_{x}/16.

- (i) P(2 boys) = 6/16. Expected families = 800 × 6/16 = **300**
- (ii) P(at least one boy) = 1 − P(0) = 1 − 1/16 = 15/16. Expected families = 800 × 15/16 = **750**
- (iii) No girl means 4 boys: P(4) = 1/16. Expected families = 800 × 1/16 = **50**

**(b) Poisson distribution.** n = 1000 is large and p = 0.003 is small, so use the Poisson distribution with m = np = 1000 × 0.003 = 3:

P(x) = e^{−3} 3^{x}/x!, with e^{−3} = 0.0498

- (i) P(0) = e^{−3} = **0.0498**
- (ii) P(1) = 3e^{−3} = 0.1494 and P(2) = (9/2)e^{−3} = 0.2240

P(X > 2) = 1 − [P(0) + P(1) + P(2)] = 1 − (0.0498 + 0.1494 + 0.2240) = 1 − 0.4232 = **0.5768**

## Normal Distribution :: The marks of 1000 students are normally distributed with mean 65 and standard deviation 8. Find how many students scored (i) less than 57 (ii) more than 77 (iii) between 57 and 73. Given A(1) = 0.3413 and A(1.5) = 0.4332. [6 marks]

Let X be the marks: μ = 65, σ = 8. The standard normal variate is **z = (x − μ)/σ = (x − 65)/8**, and A(z) is the area under the standard normal curve from 0 to z.

**(i) Less than 57:** z = (57 − 65)/8 = −1

P(X < 57) = P(z < −1) = P(z > 1) = 0.5 − A(1) = 0.5 − 0.3413 = 0.1587

Number of students = 1000 × 0.1587 ≈ **159**

**(ii) More than 77:** z = (77 − 65)/8 = 1.5

P(X > 77) = P(z > 1.5) = 0.5 − A(1.5) = 0.5 − 0.4332 = 0.0668

Number of students = 1000 × 0.0668 ≈ **67**

**(iii) Between 57 and 73:** z_{1} = −1 and z_{2} = (73 − 65)/8 = 1

P(57 < X < 73) = P(−1 < z < 1) = 2A(1) = 2(0.3413) = 0.6826

Number of students = 1000 × 0.6826 ≈ **683**

@1 fig The normal curve

## Exponential Distribution :: Find the mean and variance of the exponential distribution. If the length of a telephone call is exponential with mean 5 minutes, find the probability that a call lasts (i) less than 5 minutes (ii) between 5 and 10 minutes (iii) more than 5 minutes. [7 marks]

The exponential density is **f(x) = αe^{−αx} for x > 0** (and 0 otherwise), with α > 0.

**Mean** μ = ∫_{0}^{∞} x αe^{−αx} dx. Integrating by parts:

μ = α[x(e^{−αx}/(−α)) − e^{−αx}/α^{2}]_{0}^{∞} = α[0 − (0 − 1/α^{2})] = **1/α**

**Variance:** E(X^{2}) = α ∫_{0}^{∞} x^{2}e^{−αx} dx = α(2/α^{3}) = 2/α^{2}

σ^{2} = E(X^{2}) − μ^{2} = 2/α^{2} − 1/α^{2} = **1/α^{2}** (so mean = SD = 1/α)

**Telephone call:** mean = 1/α = 5 ⇒ α = 1/5, and f(x) = (1/5)e^{−x/5}.

(i) P(X < 5) = ∫_{0}^{5} (1/5)e^{−x/5} dx = [−e^{−x/5}]_{0}^{5} = 1 − e^{−1} = 1 − 0.3679 = **0.6321**

(ii) P(5 < X < 10) = [−e^{−x/5}]_{5}^{10} = e^{−1} − e^{−2} = 0.3679 − 0.1353 = **0.2325**

(iii) P(X > 5) = e^{−1} = **0.3679**

# Module 2: Joint Probability Distribution and Markov Chains

## Joint Distribution, Covariance and Correlation :: The joint distribution of X and Y is given by P(1, −4) = 1/8, P(1, 2) = 1/4, P(1, 7) = 1/8, P(5, −4) = 1/4, P(5, 2) = 1/8, P(5, 7) = 1/8. Find the marginal distributions, E(X), E(Y), E(XY), the covariance and the correlation of X and Y. Are they independent? [7 marks]

Adding each row gives the marginal distribution of X, and adding each column gives that of Y:

| X \\ Y | −4 | 2 | 7 | f(x) |
|---|---|---|---|---|
| 1 | 1/8 | 1/4 | 1/8 | 1/2 |
| 5 | 1/4 | 1/8 | 1/8 | 1/2 |
| g(y) | 3/8 | 3/8 | 1/4 | 1 |

E(X) = Σ x f(x) = 1(1/2) + 5(1/2) = **3**

E(Y) = Σ y g(y) = −4(3/8) + 2(3/8) + 7(1/4) = (−12 + 6 + 14)/8 = **1**

E(XY) = ΣΣ xy J = (1)(−4)(1/8) + (1)(2)(1/4) + (1)(7)(1/8) + (5)(−4)(1/4) + (5)(2)(1/8) + (5)(7)(1/8) = (−4 + 4 + 7 − 40 + 10 + 35)/8 = 12/8 = **3/2**

**Cov(X, Y)** = E(XY) − E(X)E(Y) = 3/2 − (3)(1) = **−3/2**

E(X^{2}) = 1(1/2) + 25(1/2) = 13 ⇒ σ_{X}^{2} = 13 − 9 = 4 ⇒ σ_{X} = 2

E(Y^{2}) = 16(3/8) + 4(3/8) + 49(1/4) = 79/4 ⇒ σ_{Y}^{2} = 79/4 − 1 = 75/4 ⇒ σ_{Y} = 4.3301

**Correlation** ρ = Cov(X, Y)/(σ_{X}σ_{Y}) = −1.5/(2 × 4.3301) = **−0.1732**

Since Cov(X, Y) ≠ 0, X and Y are **not independent**. (Also P(1, −4) = 1/8, but f(1)g(−4) = 3/16.)

## Joint Probability Function with a Constant k :: The joint probability function of X and Y is f(x, y) = k(2x + y) for x = 0, 1, 2 and y = 0, 1, 2, 3. Find k, P(X = 2, Y = 1), P(X ≥ 1, Y ≤ 2) and the marginal distributions. Show that X and Y are dependent. [7 marks]

Write the values of k(2x + y) in a table:

| X \\ Y | 0 | 1 | 2 | 3 | f(x) |
|---|---|---|---|---|---|
| 0 | 0 | k | 2k | 3k | 6k |
| 1 | 2k | 3k | 4k | 5k | 14k |
| 2 | 4k | 5k | 6k | 7k | 22k |
| g(y) | 6k | 9k | 12k | 15k | 42k |

**To find k:** the total probability is 1 ⇒ 42k = 1 ⇒ **k = 1/42**

**P(X = 2, Y = 1)** = 5k = **5/42**

**P(X ≥ 1, Y ≤ 2)** = (2k + 3k + 4k) + (4k + 5k + 6k) = 24k = 24/42 = **4/7**

**Marginal distribution of X**

| x | 0 | 1 | 2 |
|---|---|---|---|
| f(x) | 6/42 = 1/7 | 14/42 = 1/3 | 22/42 = 11/21 |

**Marginal distribution of Y**

| y | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| g(y) | 6/42 = 1/7 | 9/42 = 3/14 | 12/42 = 2/7 | 15/42 = 5/14 |

**Dependence:** X and Y are independent only if f(x, y) = f(x)g(y) for every cell. Here f(0, 0) = 0, but f(0)g(0) = (1/7)(1/7) = 1/49 ≠ 0. Hence X and Y are **dependent**.

## Joint Distribution from Coin Tosses :: A fair coin is tossed three times. X = 1 or 0 according as the first toss is a head or a tail, and Y is the number of heads. Find the joint distribution of X and Y, the marginal distributions, Cov(X, Y) and ρ(X, Y). [7 marks]

The 8 equally likely outcomes, with the values of X and Y:

| Outcome | HHH | HHT | HTH | HTT | THH | THT | TTH | TTT |
|---|---|---|---|---|---|---|---|---|
| X | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| Y | 3 | 2 | 2 | 1 | 2 | 1 | 1 | 0 |

**Joint distribution** (each outcome has probability 1/8):

| X \\ Y | 0 | 1 | 2 | 3 | f(x) |
|---|---|---|---|---|---|
| 0 | 1/8 | 2/8 | 1/8 | 0 | 1/2 |
| 1 | 0 | 1/8 | 2/8 | 1/8 | 1/2 |
| g(y) | 1/8 | 3/8 | 3/8 | 1/8 | 1 |

The last column is the marginal distribution of X and the last row is that of Y.

E(X) = 0(1/2) + 1(1/2) = **1/2**

E(Y) = 0(1/8) + 1(3/8) + 2(3/8) + 3(1/8) = 12/8 = **3/2**

E(XY) = (1)(1)(1/8) + (1)(2)(2/8) + (1)(3)(1/8) = 8/8 = **1**

**Cov(X, Y)** = E(XY) − E(X)E(Y) = 1 − (1/2)(3/2) = **1/4**

E(X^{2}) = 1/2 ⇒ σ_{X}^{2} = 1/2 − 1/4 = 1/4 ⇒ σ_{X} = 1/2

E(Y^{2}) = 0 + 1(3/8) + 4(3/8) + 9(1/8) = 24/8 = 3 ⇒ σ_{Y}^{2} = 3 − 9/4 = 3/4 ⇒ σ_{Y} = √3/2

**ρ(X, Y)** = (1/4)/[(1/2)(√3/2)] = 1/√3 = **0.5774**

X and Y are positively correlated, so they are dependent.

## Stochastic Matrix and Fixed Probability Vector :: Define probability vector, stochastic matrix, regular stochastic matrix and fixed probability vector. Show that A = [[0, 2/3, 1/3], [1/2, 0, 1/2], [1/2, 1/2, 0]] is regular and find its unique fixed probability vector. [7 marks]

- **Probability vector:** a vector whose entries are non-negative and add up to 1, such as (1/4, 0, 3/4).
- **Stochastic matrix:** a square matrix in which every row is a probability vector.
- **Regular stochastic matrix:** a stochastic matrix P for which some power P^{m} has all entries positive.
- **Fixed probability vector** of P: a probability vector t with tP = t. A regular matrix has exactly one.

**A is regular:** the first row of A is (0, 2/3, 1/3), the second (1/2, 0, 1/2) and the third (1/2, 1/2, 0). Multiplying A by itself:

| A^{2} | column 1 | column 2 | column 3 |
|---|---|---|---|
| row 1 | 1/2 | 1/6 | 1/3 |
| row 2 | 1/4 | 7/12 | 1/6 |
| row 3 | 1/4 | 1/3 | 5/12 |

All entries of A^{2} are positive, so **A is regular**.

**Fixed vector:** let t = (x, y, z) with x + y + z = 1 and tA = t. Then

(1/2)y + (1/2)z = x ... (1)

(2/3)x + (1/2)z = y ... (2)

(1/3)x + (1/2)y = z ... (3)

From (1), y + z = 2x. With x + y + z = 1 this gives 3x = 1 ⇒ x = 1/3 and y + z = 2/3.

From (3), z = 1/9 + y/2. Then y + 1/9 + y/2 = 2/3 ⇒ (3/2)y = 5/9 ⇒ y = 10/27, and z = 2/3 − 10/27 = 8/27.

**t = (1/3, 10/27, 8/27) = (9/27, 10/27, 8/27)**. Check with (2): (2/3)(1/3) + (1/2)(8/27) = 6/27 + 4/27 = 10/27 = y.

## Markov Chain: Three Boys and a Ball :: Three boys A, B and C are throwing a ball to each other. A always throws to B, B always throws to C, but C is just as likely to throw to B as to A. If C was the first person to throw the ball, find the probability that after three throws (i) A has the ball (ii) B has the ball (iii) C has the ball. Who has the ball most often in the long run? [7 marks]

The state is the boy who has the ball: A, B or C. The **transition matrix** (rows: who throws; columns: who receives) is

| P | A | B | C |
|---|---|---|---|
| A | 0 | 1 | 0 |
| B | 0 | 0 | 1 |
| C | 1/2 | 1/2 | 0 |

C throws first, so the initial vector is p^{(0)} = (0, 0, 1). Using p^{(n)} = p^{(n−1)}P:

p^{(1)} = (0, 0, 1)P = (1/2, 1/2, 0)

p^{(2)} = (1/2, 1/2, 0)P = (0, 1/2, 1/2)

p^{(3)} = (0, 1/2, 1/2)P = (1/4, 1/4, 1/2)

After three throws: **(i) P(A) = 1/4  (ii) P(B) = 1/4  (iii) P(C) = 1/2**

**Long run:** P^{5} has all its entries positive, so P is regular and has a unique fixed vector t = (x, y, z) with tP = t:

x = z/2,  y = x + z/2,  z = y,  and x + y + z = 1

y = z and x = z/2 ⇒ z/2 + z + z = 1 ⇒ z = 2/5. So **t = (1/5, 2/5, 2/5)**.

In the long run A has the ball 20% of the time, and **B and C have it most often, 40% each**.

## Markov Chain: Salesman in Three Cities :: A salesman's area has three cities A, B and C. He never sells in the same city on two successive days. If he sells in A, the next day he sells in B. If he sells in B or C, the next day he is twice as likely to sell in A as in the other city. How often does he sell in each city in the long run? [7 marks]

**Transition matrix.** The state is the city of the day.

- From A he always goes to B: (0, 1, 0).
- From B he goes to A or C, and A is twice as likely as C: the probabilities are 2/3 and 1/3, so the row is (2/3, 0, 1/3).
- From C he goes to A or B, and A is twice as likely as B: the row is (2/3, 1/3, 0).

| P | A | B | C |
|---|---|---|---|
| A | 0 | 1 | 0 |
| B | 2/3 | 0 | 1/3 |
| C | 2/3 | 1/3 | 0 |

**P is regular:** P^{5} has all its entries positive (first row 26/81, 49/81, 2/27). So there is a unique fixed probability vector t = (x, y, z) that gives the long-run proportions.

**Solving tP = t with x + y + z = 1:**

(2/3)y + (2/3)z = x ... (1)

x + (1/3)z = y ... (2)

(1/3)y = z ... (3)

From (3), y = 3z. Put this in (1): x = (2/3)(3z + z) = 8z/3.

x + y + z = 1 ⇒ 8z/3 + 3z + z = 20z/3 = 1 ⇒ z = 3/20.

Then y = 9/20 and x = 8/20 = 2/5. Check with (2): 8/20 + 1/20 = 9/20 = y.

**t = (2/5, 9/20, 3/20)**

In the long run he sells in **A 40%, in B 45% and in C 15%** of the days.

## Markov Chain: Gambler's Luck :: A gambler's luck follows a pattern. If he wins a game, the probability of winning the next is 0.6. If he loses a game, the probability of losing the next is 0.7. There is an even chance that he wins the first game. Find the probability that he wins (i) the second game (ii) the third game (iii) in the long run. [6 marks]

The states are W (win) and L (lose). After a win: win 0.6, lose 0.4. After a loss: win 0.3, lose 0.7.

| P | W | L |
|---|---|---|
| W | 0.6 | 0.4 |
| L | 0.3 | 0.7 |

There is an even chance for the first game, so p^{(1)} = (0.5, 0.5).

**(i) Second game:** p^{(2)} = p^{(1)}P = (0.5 × 0.6 + 0.5 × 0.3, 0.5 × 0.4 + 0.5 × 0.7) = (0.45, 0.55)

P(wins the second game) = **0.45**

**(ii) Third game:** p^{(3)} = p^{(2)}P = (0.45 × 0.6 + 0.55 × 0.3, 0.45 × 0.4 + 0.55 × 0.7) = (0.435, 0.565)

P(wins the third game) = **0.435**

**(iii) Long run:** all entries of P are positive, so P is regular. Let t = (x, y) with tP = t and x + y = 1:

0.6x + 0.3y = x ⇒ 0.3y = 0.4x ⇒ y = 4x/3

x + 4x/3 = 1 ⇒ x = 3/7, y = 4/7

In the long run he wins **3/7 = 42.86%** of the games.

# Module 3: Statistical Inference 1

## Basic Terms of Hypothesis Testing :: Explain the terms: null hypothesis, alternative hypothesis, Type I and Type II errors, level of significance, critical region, standard error, and one-tailed and two-tailed tests. [7 marks]

- **Null hypothesis (H_{0}):** the hypothesis of no difference, which is tested for possible rejection. Example: "the coin is unbiased", H_{0}: P = 1/2.
- **Alternative hypothesis (H_{1}):** the statement accepted if H_{0} is rejected. It can be two-sided (μ ≠ μ_{0}) or one-sided (μ > μ_{0} or μ < μ_{0}).
- **Type I error:** rejecting H_{0} when it is true. Its probability is α.
- **Type II error:** accepting H_{0} when it is false. Its probability is β.

@3 table | Decision

- **Level of significance (α):** the largest probability of a Type I error that we are ready to accept, usually 5% or 1%.
- **Critical region:** the set of values of the test statistic for which H_{0} is rejected. Its area under the curve is α.
- **Standard error (SE):** the standard deviation of the sampling distribution of a statistic. For the sample mean SE = σ/√n, and for a proportion SE = √(PQ/n).
- **Two-tailed test:** H_{1} is two-sided, and the critical region is divided equally between both tails. **One-tailed test:** H_{1} is one-sided, and the whole critical region is in one tail.

| Level | Two-tailed critical value of z | One-tailed critical value of z |
|---|---|---|
| 5% | 1.96 | 1.645 |
| 1% | 2.58 | 2.33 |

@3 fig Two-tailed test

## Test for the Number of Successes :: (a) A coin is tossed 1000 times and a head turns up 540 times. Test at the 5% level whether the coin is unbiased. (b) A die is thrown 9000 times and a throw of 3 or 4 is observed 3240 times. Is the die unbiased? [6 marks]

**(a) H_{0}:** the coin is unbiased, p = 1/2, q = 1/2. **H_{1}:** p ≠ 1/2 (two-tailed).

n = 1000, expected number of heads np = 500, standard error √(npq) = √250 = 15.81

z = (x − np)/√(npq) = (540 − 500)/15.81 = **2.53**

At the 5% level the critical value is 1.96. Since 2.53 > 1.96, the difference is significant and **H_{0} is rejected: the coin is biased** at the 5% level. (At the 1% level, 2.53 < 2.58, so H_{0} would be accepted.)

**(b) H_{0}:** the die is unbiased, so p = P(3 or 4) = 2/6 = 1/3 and q = 2/3.

n = 9000, np = 3000, √(npq) = √(9000 × 1/3 × 2/3) = √2000 = 44.72

z = (3240 − 3000)/44.72 = 240/44.72 = **5.37**

Since 5.37 > 2.58 (it is even greater than 3), the difference is highly significant. **H_{0} is rejected: the die is biased.**

## Test for a Single Proportion :: In a random sample of 1000 people from a state, 540 are rice eaters and the rest are wheat eaters. Can we assume that rice and wheat are equally popular at the 1% level of significance? Find the 95% confidence limits for the proportion of rice eaters. [7 marks]

**H_{0}:** rice and wheat are equally popular, P = 0.5, Q = 0.5. **H_{1}:** P ≠ 0.5 (two-tailed).

Sample proportion p = 540/1000 = 0.54

Standard error = √(PQ/n) = √(0.5 × 0.5/1000) = √0.00025 = 0.0158

**z = (p − P)/SE** = (0.54 − 0.50)/0.0158 = **2.53**

The critical value at the 1% level is 2.58. Since |z| = 2.53 < 2.58, the difference is not significant and **H_{0} is accepted: rice and wheat are equally popular at the 1% level**.

(At the 5% level the critical value is 1.96. Since 2.53 > 1.96, H_{0} would be rejected there, so always write the level that you used.)

**95% confidence limits for the proportion of rice eaters**

The limits are p ± 1.96√(pq/n), with p = 0.54 and q = 0.46:

√(pq/n) = √(0.54 × 0.46/1000) = √0.0002484 = 0.01576

0.54 ± 1.96 × 0.01576 = 0.54 ± 0.0309 = **0.509 and 0.571**

So between 50.9% and 57.1% of the people of the state are rice eaters, with 95% confidence.

## Test for the Difference of Two Proportions :: (a) In a sample of 400 students of one university 80 were smokers, and in a sample of 600 students of another 90 were smokers. Is the difference of the proportions significant? (b) A machine produced 16 defective articles in a batch of 500. After it was overhauled it produced 3 defectives in a batch of 100. Has the machine improved? [8 marks]

For two sample proportions p_{1} and p_{2}, under H_{0}: P_{1} = P_{2},

**z = (p_{1} − p_{2})/√(PQ(1/n_{1} + 1/n_{2}))**, where P = (x_{1} + x_{2})/(n_{1} + n_{2}) and Q = 1 − P.

**(a) H_{0}:** the two universities have the same proportion of smokers.

p_{1} = 80/400 = 0.20, p_{2} = 90/600 = 0.15

P = (80 + 90)/(400 + 600) = 0.17, Q = 0.83

SE = √(0.17 × 0.83 × (1/400 + 1/600)) = √(0.1411 × 0.004167) = 0.02425

z = (0.20 − 0.15)/0.02425 = **2.06**

Since 2.06 > 1.96, the difference is **significant at the 5% level**. Since 2.06 < 2.58, it is **not significant at the 1% level**.

**(b) H_{0}:** the machine has not improved, P_{1} = P_{2}. **H_{1}:** P_{1} > P_{2} (one-tailed, critical value 1.645 at 5%).

p_{1} = 16/500 = 0.032, p_{2} = 3/100 = 0.030

P = (16 + 3)/(500 + 100) = 19/600 = 0.0317, Q = 0.9683

SE = √(0.0317 × 0.9683 × (1/500 + 1/100)) = √(0.0307 × 0.012) = 0.0192

z = (0.032 − 0.030)/0.0192 = **0.10**

Since 0.10 < 1.645, the difference is not significant. H_{0} is accepted: **the machine has not improved** after the overhaul.

## Test for a Single Mean (Large Sample) :: A sample of 900 members has a mean of 3.4 cm and SD 2.61 cm. Can the sample be regarded as drawn from a large population of mean 3.25 cm? Find the 95% and 99% confidence limits for the population mean. [6 marks]

**H_{0}:** the sample is from the population with mean μ = 3.25 cm. **H_{1}:** μ ≠ 3.25 (two-tailed).

n = 900 is large, so the sample SD is used for σ:

Standard error = σ/√n = 2.61/√900 = 2.61/30 = 0.087

**z = (x̄ − μ)/(σ/√n)** = (3.40 − 3.25)/0.087 = 0.15/0.087 = **1.72**

At the 5% level the critical value is 1.96. Since 1.72 < 1.96, the difference is not significant. **H_{0} is accepted: the sample may be regarded as drawn from this population.**

**Confidence limits for the population mean**

- **95% limits:** x̄ ± 1.96 SE = 3.4 ± 1.96 × 0.087 = 3.4 ± 0.1705 = **3.2295 and 3.5705 cm**
- **99% limits:** x̄ ± 2.58 SE = 3.4 ± 2.58 × 0.087 = 3.4 ± 0.2245 = **3.1755 and 3.6245 cm**

The claimed mean 3.25 cm lies inside both intervals, which agrees with the result of the test.

## Test for the Difference of Two Means (Large Samples) :: In an intelligence test, 121 girls had a mean score of 75 with SD 8, and 81 boys had a mean score of 70 with SD 10. Test at the 1% level whether the difference of the means is significant, and find the 95% confidence limits for the difference. [6 marks]

**H_{0}:** there is no difference between the mean scores, μ_{1} = μ_{2}. **H_{1}:** μ_{1} ≠ μ_{2} (two-tailed).

n_{1} = 121, x̄_{1} = 75, σ_{1} = 8;  n_{2} = 81, x̄_{2} = 70, σ_{2} = 10

**z = (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2})**

SE = √(64/121 + 100/81) = √(0.5289 + 1.2346) = √1.7635 = 1.328

z = (75 − 70)/1.328 = **3.77**

At the 1% level the critical value is 2.58. Since 3.77 > 2.58, the difference is highly significant and **H_{0} is rejected: the mean scores of girls and boys differ**, and the girls did better.

**95% confidence limits for μ_{1} − μ_{2}:** (x̄_{1} − x̄_{2}) ± 1.96 SE = 5 ± 1.96 × 1.328 = 5 ± 2.60 = **2.40 and 7.60**

Zero is not inside this interval, which agrees with the test.

## Procedure and One-Tailed Test :: Write the procedure for testing a hypothesis. A manufacturer claims that at least 95% of the equipment supplied to a factory conforms to the specifications. A check of 200 pieces shows that 18 are faulty. Test the claim at the 5% level. [7 marks]

**Procedure for a test of significance**

1. Set up the **null hypothesis H_{0}** and the **alternative hypothesis H_{1}**, and decide whether the test is one-tailed or two-tailed.
2. Choose the **level of significance α** (usually 5% or 1%).
3. Compute the **test statistic** z = (statistic − its expected value under H_{0})/standard error.
4. Find the **critical value** z_{α} from the table.
5. **Conclude:** if |z| ≤ z_{α}, the difference is not significant and H_{0} is accepted. If |z| > z_{α}, the difference is significant and H_{0} is rejected.

**Problem**

**H_{0}:** the claim is true, P = 0.95 and Q = 0.05. **H_{1}:** P < 0.95 (left-tailed test).

Pieces that conform = 200 − 18 = 182, so p = 182/200 = 0.91

Standard error = √(PQ/n) = √(0.95 × 0.05/200) = √0.0002375 = 0.0154

z = (p − P)/SE = (0.91 − 0.95)/0.0154 = **−2.60**

For a one-tailed test at the 5% level the critical value is 1.645. Since |z| = 2.60 > 1.645, **H_{0} is rejected: the manufacturer's claim is not supported** at the 5% level.

# Module 4: Statistical Inference 2

## Student's t-Test for a Single Mean :: A random sample of 10 boys had the IQs 70, 120, 110, 101, 88, 83, 95, 98, 107, 100. Do these data support the assumption of a population mean IQ of 100? Find the 95% confidence limits for the mean IQ. Given t_{0.05} = 2.262 for 9 degrees of freedom. [7 marks]

The sample is small (n = 10) and σ is not known, so Student's t-test is used.

**H_{0}:** the population mean IQ is μ = 100. **H_{1}:** μ ≠ 100.

x̄ = Σx/n = 972/10 = **97.2**

| x | 70 | 120 | 110 | 101 | 88 | 83 | 95 | 98 | 107 | 100 |
|---|---|---|---|---|---|---|---|---|---|---|
| x − x̄ | −27.2 | 22.8 | 12.8 | 3.8 | −9.2 | −14.2 | −2.2 | 0.8 | 9.8 | 2.8 |
| (x − x̄)^{2} | 739.84 | 519.84 | 163.84 | 14.44 | 84.64 | 201.64 | 4.84 | 0.64 | 96.04 | 7.84 |

Σ(x − x̄)^{2} = 1833.60

s^{2} = Σ(x − x̄)^{2}/(n − 1) = 1833.6/9 = 203.73 ⇒ s = 14.27

Standard error = s/√n = 14.27/√10 = 4.514

**t = (x̄ − μ)/(s/√n)** = (97.2 − 100)/4.514 = **−0.62**

Degrees of freedom ν = n − 1 = 9, t_{0.05} = 2.262. Since |t| = 0.62 < 2.262, the difference is not significant. **H_{0} is accepted: the data support a mean IQ of 100.**

**95% confidence limits:** x̄ ± t_{0.05}(s/√n) = 97.2 ± 2.262 × 4.514 = 97.2 ± 10.21 = **86.99 and 107.41**

## Student's t-Test for Two Means :: Two horses A and B were timed (in seconds) on a track. Horse A: 28, 30, 32, 33, 33, 29, 34. Horse B: 29, 30, 30, 24, 27, 29. Test whether the two horses have the same running capacity. Given t_{0.05} = 2.2 for 11 degrees of freedom. [7 marks]

**H_{0}:** the two horses have the same running capacity, μ_{1} = μ_{2}. **H_{1}:** μ_{1} ≠ μ_{2}.

x̄_{1} = 219/7 = 31.29,  x̄_{2} = 169/6 = 28.17

| Horse A: x_{1} | 28 | 30 | 32 | 33 | 33 | 29 | 34 | Sum |
|---|---|---|---|---|---|---|---|---|
| (x_{1} − x̄_{1})^{2} | 10.80 | 1.65 | 0.51 | 2.94 | 2.94 | 5.22 | 7.37 | 31.43 |

| Horse B: x_{2} | 29 | 30 | 30 | 24 | 27 | 29 | Sum |
|---|---|---|---|---|---|---|---|
| (x_{2} − x̄_{2})^{2} | 0.69 | 3.36 | 3.36 | 17.36 | 1.36 | 0.69 | 26.83 |

**Pooled variance:** s^{2} = (31.43 + 26.83)/(n_{1} + n_{2} − 2) = 58.26/11 = 5.297 ⇒ s = 2.301

**Test statistic:** t = (x̄_{1} − x̄_{2})/(s√(1/n_{1} + 1/n_{2}))

s√(1/7 + 1/6) = 2.301 × 0.5563 = 1.281

t = (31.29 − 28.17)/1.281 = **2.44**

Degrees of freedom ν = 7 + 6 − 2 = 11, t_{0.05} = 2.2. Since 2.44 > 2.2, the difference is significant. **H_{0} is rejected: the horses do not have the same running capacity.** Horse B has the smaller mean time, so it is the faster one.

## Paired t-Test :: Ten students were given a test, then a month of coaching, and then a second test. Marks in test 1: 24, 18, 21, 19, 22, 16, 20, 17, 23, 20. Marks in test 2: 26, 20, 20, 22, 24, 19, 21, 18, 24, 22. Do the marks show that the students gained from the coaching? Given t_{0.05} = 1.83 for 9 degrees of freedom (one-tailed). [7 marks]

The same students were tested twice, so the samples are not independent and the **paired t-test** is used on the differences d = (test 2) − (test 1).

**H_{0}:** the coaching has no effect, the mean difference is 0. **H_{1}:** the mean difference is positive (one-tailed).

| Student | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Sum |
|---|---|---|---|---|---|---|---|---|---|---|---|
| d | 2 | 2 | −1 | 3 | 2 | 3 | 1 | 1 | 1 | 2 | 16 |
| d^{2} | 4 | 4 | 1 | 9 | 4 | 9 | 1 | 1 | 1 | 4 | 38 |

Mean difference d̄ = 16/10 = **1.6**

Σ(d − d̄)^{2} = Σd^{2} − n d̄^{2} = 38 − 10(1.6)^{2} = 38 − 25.6 = 12.4

s^{2} = 12.4/9 = 1.378 ⇒ s = 1.174

**t = d̄/(s/√n)** = 1.6/(1.174/√10) = 1.6/0.3712 = **4.31**

Degrees of freedom ν = n − 1 = 9, t_{0.05} = 1.83. Since 4.31 > 1.83, the difference is highly significant. **H_{0} is rejected: the students gained from the coaching.**

## Chi-Square Test of Goodness of Fit :: (a) The number of accidents on the seven days of a week was 14, 16, 8, 12, 11, 9, 14. Are the accidents uniformly distributed over the week? (b) Theory predicts that beans of four types occur in the ratio 9 : 3 : 3 : 1. In an experiment with 1600 beans the numbers were 882, 313, 287 and 118. Does the experiment support the theory? Given χ^{2}_{0.05} = 12.59 for 6 and 7.82 for 3 degrees of freedom. [8 marks]

The chi-square statistic for goodness of fit is **χ^{2} = Σ(O − E)^{2}/E**, with ν = (number of classes) − 1.

**(a) H_{0}:** the accidents are uniformly distributed. The total is 84, so E = 84/7 = 12 for each day.

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Sum |
|---|---|---|---|---|---|---|---|---|
| O | 14 | 16 | 8 | 12 | 11 | 9 | 14 | 84 |
| E | 12 | 12 | 12 | 12 | 12 | 12 | 12 | 84 |
| (O − E)^{2} | 4 | 16 | 16 | 0 | 1 | 9 | 4 | 50 |

χ^{2} = 50/12 = **4.17**, ν = 7 − 1 = 6. Since 4.17 < 12.59, **H_{0} is accepted: the accidents are uniformly distributed over the week.**

**(b) H_{0}:** the beans occur in the ratio 9 : 3 : 3 : 1. The sum of the ratio is 16 and the total is 1600.

| Type | O | E | (O − E)^{2} | (O − E)^{2}/E |
|---|---|---|---|---|
| A | 882 | 1600 × 9/16 = 900 | 324 | 0.360 |
| B | 313 | 1600 × 3/16 = 300 | 169 | 0.563 |
| C | 287 | 1600 × 3/16 = 300 | 169 | 0.563 |
| D | 118 | 1600 × 1/16 = 100 | 324 | 3.240 |
| Sum | 1600 | 1600 | | 4.727 |

χ^{2} = **4.73**, ν = 4 − 1 = 3. Since 4.73 < 7.82, **H_{0} is accepted: the experiment supports the theory.**

## Fitting a Poisson Distribution :: Fit a Poisson distribution to the following data and test the goodness of fit at the 5% level. x: 0, 1, 2, 3, 4 with frequency f: 122, 60, 15, 2, 1. Given e^{−0.5} = 0.6065 and χ^{2}_{0.05} = 3.84 for 1 degree of freedom. [8 marks]

**H_{0}:** the data follow a Poisson distribution.

**Mean of the data:** N = Σf = 122 + 60 + 15 + 2 + 1 = 200

m = Σfx/N = (0 + 60 + 30 + 6 + 4)/200 = 100/200 = **0.5**

**Fitted distribution:** the expected frequency is E(x) = N P(x) = 200 e^{−0.5}(0.5)^{x}/x!

- E(0) = 200 × 0.6065 = 121.3
- E(1) = 121.3 × 0.5/1 = 60.65
- E(2) = 60.65 × 0.5/2 = 15.16
- E(3) = 15.16 × 0.5/3 = 2.53
- E(4) = 2.53 × 0.5/4 = 0.32

So the theoretical frequencies are **121, 61, 15, 3, 0** (total 200).

**Test of goodness of fit:** the expected frequencies of the last classes are less than 5, so the classes x = 2, 3, 4 are combined. The last expected value is 200 − 121.31 − 60.65 = 18.04.

| x | O | E | (O − E)^{2}/E |
|---|---|---|---|
| 0 | 122 | 121.31 | 0.0039 |
| 1 | 60 | 60.65 | 0.0070 |
| 2 or more | 18 | 18.04 | 0.0001 |
| Sum | 200 | 200 | 0.0110 |

**χ^{2} = 0.011**

Degrees of freedom: 3 classes, less 1 for the total and less 1 because m was found from the data: ν = 3 − 2 = 1.

Since 0.011 < 3.84, **H_{0} is accepted: the Poisson distribution is a very good fit.**

## Central Limit Theorem and t Distribution :: State the central limit theorem. A population has mean 60 and standard deviation 10. If a random sample of size 64 is drawn, find the probability that the sample mean lies between 58 and 62. Write the properties of Student's t distribution. Given A(1.6) = 0.4452. [6 marks]

**Central limit theorem:** if x̄ is the mean of a random sample of size n from any population with mean μ and finite standard deviation σ, then for large n the distribution of

**z = (x̄ − μ)/(σ/√n)** approaches the standard normal distribution N(0, 1).

It holds whatever the shape of the population is. In practice n ≥ 30 is large enough.

**Problem:** μ = 60, σ = 10, n = 64. Standard error = σ/√n = 10/8 = 1.25.

z_{1} = (58 − 60)/1.25 = −1.6 and z_{2} = (62 − 60)/1.25 = 1.6

P(58 < x̄ < 62) = P(−1.6 < z < 1.6) = 2A(1.6) = 2 × 0.4452 = **0.8904**

**Properties of Student's t distribution**

1. The curve is bell-shaped and symmetric about t = 0, and t goes from −∞ to ∞.
2. Its mean is 0 and its variance ν/(ν − 2) (for ν > 2) is greater than 1.
3. It has a lower peak and heavier tails than the normal curve.
4. Its shape depends only on the degrees of freedom ν = n − 1.
5. As ν becomes large (above 30), it approaches the standard normal distribution.

## F-Test for Two Variances :: Two independent samples gave these values. Sample 1: 20, 16, 26, 27, 23, 22, 18, 24, 25, 19. Sample 2: 27, 33, 42, 35, 32, 34, 38, 28, 41, 43, 30, 37. Test at the 5% level whether the two populations have the same variance. Given F_{0.05}(11, 9) = 3.10. [7 marks]

**H_{0}:** the population variances are equal, σ_{1}^{2} = σ_{2}^{2}. **H_{1}:** they are not equal.

n_{1} = 10, x̄_{1} = 220/10 = **22**;  n_{2} = 12, x̄_{2} = 420/12 = **35**

| Sample 1: x | 20 | 16 | 26 | 27 | 23 | 22 | 18 | 24 | 25 | 19 | Sum |
|---|---|---|---|---|---|---|---|---|---|---|---|
| (x − 22)^{2} | 4 | 36 | 16 | 25 | 1 | 0 | 16 | 4 | 9 | 9 | 120 |

| Sample 2: y | 27 | 33 | 42 | 35 | 32 | 34 | 38 | 28 | 41 | 43 | 30 | 37 | Sum |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (y − 35)^{2} | 64 | 4 | 49 | 0 | 9 | 1 | 9 | 49 | 36 | 64 | 25 | 4 | 314 |

**Estimates of the variances**

s_{1}^{2} = 120/(10 − 1) = 13.33

s_{2}^{2} = 314/(12 − 1) = 28.55

**F = (larger variance)/(smaller variance)** = 28.55/13.33 = **2.14**

The larger variance is from sample 2, so the degrees of freedom are (n_{2} − 1, n_{1} − 1) = (11, 9), and F_{0.05}(11, 9) = 3.10.

Since 2.14 < 3.10, the difference is not significant. **H_{0} is accepted: the two populations may have the same variance.**

# Module 5: Design of Experiments and ANOVA

## Principles of Experimental Design :: Explain the three basic principles of experimental design. Compare the completely randomised, randomised block and Latin square designs. State the assumptions of ANOVA. [10 marks]

An **experimental design** is a plan for allotting treatments to experimental units so that valid conclusions can be drawn with the least cost.

**Basic principles (R. A. Fisher)**

@5 fig The three principles

1. **Randomisation:** the treatments are allotted to the units at random, by lottery or random numbers. It removes personal bias and spreads the effect of unknown factors evenly, so that the statistical tests are valid.
2. **Replication:** each treatment is repeated on several units. It gives an estimate of the experimental error, and it makes the comparison more precise, because the standard error of a treatment mean with r replications is σ/√r.
3. **Local control (blocking):** the units are grouped into homogeneous blocks and the treatments are compared inside each block. The difference between blocks is taken out of the error, which makes the design more efficient.

**Comparison of the designs**

@5 table | Feature | CRD

**Assumptions of ANOVA**

- Each group is a random sample from a **normal** population.
- All the populations have the **same variance**.
- The observations are **independent** of each other.
- The effects of the treatments, blocks and error are **additive**.

**Basic idea of ANOVA:** the total variation is divided into the variation between the treatments and the variation within the treatments (error). The ratio F = (mean square between treatments)/(mean square of error) is compared with the table value of F. A large F shows that the treatment means are not equal.

## One-Way ANOVA (Equal Groups) :: Fifteen students were divided at random into three groups and taught by methods A, B and C. Their marks were A: 8, 10, 7, 14, 11; B: 7, 5, 10, 9, 9; C: 12, 9, 13, 12, 14. Carry out a one-way analysis of variance and test at the 5% level whether the methods differ. Given F_{0.05}(2, 12) = 3.89. [10 marks]

**H_{0}:** the three methods have the same mean marks, μ_{A} = μ_{B} = μ_{C}. **H_{1}:** at least two means differ.

**Step 1: totals.** There are k = 3 methods and N = 15 observations.

| Method | Marks | Total T | T^{2}/5 | Sum of squares of the marks |
|---|---|---|---|---|
| A | 8, 10, 7, 14, 11 | 50 | 500 | 64 + 100 + 49 + 196 + 121 = 530 |
| B | 7, 5, 10, 9, 9 | 40 | 320 | 49 + 25 + 100 + 81 + 81 = 336 |
| C | 12, 9, 13, 12, 14 | 60 | 720 | 144 + 81 + 169 + 144 + 196 = 734 |
| Sum | | G = 150 | 1540 | Σx^{2} = 1600 |

**Step 2: correction factor.** CF = G^{2}/N = 150^{2}/15 = **1500**

**Step 3: total sum of squares.** TSS = Σx^{2} − CF = 1600 − 1500 = **100**

**Step 4: sum of squares between the methods.** SST = Σ(T^{2}/n) − CF = 1540 − 1500 = **40**

**Step 5: sum of squares within the methods (error).** SSE = TSS − SST = 100 − 40 = **60**

**Step 6: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio |
|---|---|---|---|---|
| Between methods | 40 | k − 1 = 2 | 40/2 = 20 | 20/5 = **4.0** |
| Within methods (error) | 60 | N − k = 12 | 60/12 = 5 | |
| Total | 100 | N − 1 = 14 | | |

**Step 7: conclusion.** F = 4.0 is greater than F_{0.05}(2, 12) = 3.89, so the difference is significant and **H_{0} is rejected: the teaching methods differ significantly** at the 5% level.

The means are A = 10, B = 8 and C = 12, so method C gives the best result.

## One-Way ANOVA (Unequal Groups, Coding) :: Three varieties of wheat were sown in 12 plots and the yields (in kg) were A: 14, 16, 18; B: 14, 13, 15, 22; C: 18, 16, 19, 19, 20. Test whether there is a significant difference between the varieties, by the coding method. Given F_{0.05}(2, 9) = 4.26. [10 marks]

**H_{0}:** there is no difference between the mean yields of the three varieties. **H_{1}:** the mean yields differ.

**Step 1: coding.** Subtracting the same number from all observations does not change any sum of squares. Subtract 16 from every yield:

| Variety | Coded values x | n | Total T | T^{2}/n | Σx^{2} |
|---|---|---|---|---|---|
| A | −2, 0, 2 | 3 | 0 | 0 | 4 + 0 + 4 = 8 |
| B | −2, −3, −1, 6 | 4 | 0 | 0 | 4 + 9 + 1 + 36 = 50 |
| C | 2, 0, 3, 3, 4 | 5 | 12 | 28.8 | 4 + 0 + 9 + 9 + 16 = 38 |
| Sum | | N = 12 | G = 12 | 28.8 | 96 |

**Step 2: correction factor.** CF = G^{2}/N = 144/12 = **12**

**Step 3: total sum of squares.** TSS = Σx^{2} − CF = 96 − 12 = **84**

**Step 4: between varieties.** SST = Σ(T^{2}/n) − CF = 28.8 − 12 = **16.8**

**Step 5: within varieties (error).** SSE = TSS − SST = 84 − 16.8 = **67.2**

**Step 6: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio |
|---|---|---|---|---|
| Between varieties | 16.8 | 3 − 1 = 2 | 8.4 | 8.4/7.467 = **1.125** |
| Within varieties (error) | 67.2 | 12 − 3 = 9 | 7.467 | |
| Total | 84 | 12 − 1 = 11 | | |

**Step 7: conclusion.** F = 1.125 is less than F_{0.05}(2, 9) = 4.26, so the difference is not significant. **H_{0} is accepted: there is no significant difference between the three varieties of wheat.**

## Two-Way ANOVA: Varieties and Blocks :: Three varieties of rice A, B and C were grown in four blocks and gave the yields A: 45, 49, 42, 52; B: 51, 52, 49, 55; C: 41, 45, 41, 46 in blocks 1 to 4. Carry out a two-way analysis of variance. Given F_{0.05}(2, 6) = 5.14 and F_{0.05}(3, 6) = 4.76. [10 marks]

**H_{0}:** (i) there is no difference between the varieties, and (ii) there is no difference between the blocks.

**Step 1: coding.** Subtract 45 from every yield:

| Variety | Block 1 | Block 2 | Block 3 | Block 4 | Row total |
|---|---|---|---|---|---|
| A | 0 | 4 | −3 | 7 | 8 |
| B | 6 | 7 | 4 | 10 | 27 |
| C | −4 | 0 | −4 | 1 | −7 |
| Column total | 2 | 11 | −3 | 18 | G = 28 |

**Step 2: correction factor.** N = 12, CF = G^{2}/N = 28^{2}/12 = 784/12 = **65.33**

**Step 3: total sum of squares**

Σx^{2} = (0 + 16 + 9 + 49) + (36 + 49 + 16 + 100) + (16 + 0 + 16 + 1) = 74 + 201 + 33 = 308

TSS = 308 − 65.33 = **242.67**

**Step 4: between varieties (rows)**

SSR = (8^{2} + 27^{2} + (−7)^{2})/4 − CF = (64 + 729 + 49)/4 − 65.33 = 210.5 − 65.33 = **145.17**

**Step 5: between blocks (columns)**

SSC = (2^{2} + 11^{2} + (−3)^{2} + 18^{2})/3 − CF = (4 + 121 + 9 + 324)/3 − 65.33 = 152.67 − 65.33 = **87.33**

**Step 6: error.** SSE = TSS − SSR − SSC = 242.67 − 145.17 − 87.33 = **10.17**

**Step 7: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio | Table value |
|---|---|---|---|---|---|
| Varieties (rows) | 145.17 | 3 − 1 = 2 | 72.58 | 72.58/1.694 = **42.84** | 5.14 |
| Blocks (columns) | 87.33 | 4 − 1 = 3 | 29.11 | 29.11/1.694 = **17.18** | 4.76 |
| Error | 10.17 | 2 × 3 = 6 | 1.694 | | |
| Total | 242.67 | 11 | | | |

**Step 8: conclusion.** Both F ratios are greater than the table values, so both hypotheses are rejected. **The varieties differ significantly, and so do the blocks.** Variety B gives the highest yield.

## Two-Way ANOVA: Doctors and Treatments :: Three doctors each treated patients with four treatments for the same disease. The number of days to recover was: Doctor 1: 10, 14, 13, 18; Doctor 2: 12, 17, 15, 20; Doctor 3: 9, 12, 11, 16 for treatments 1 to 4. Test whether there is a significant difference (i) between the doctors (ii) between the treatments. Given F_{0.05}(2, 6) = 5.14 and F_{0.05}(3, 6) = 4.76. [10 marks]

**H_{0}:** (i) the doctors do not differ, and (ii) the treatments do not differ.

**Step 1: coding.** Subtract 14 from every value:

| Doctor | T1 | T2 | T3 | T4 | Row total |
|---|---|---|---|---|---|
| D1 | −4 | 0 | −1 | 4 | −1 |
| D2 | −2 | 3 | 1 | 6 | 8 |
| D3 | −5 | −2 | −3 | 2 | −8 |
| Column total | −11 | 1 | −3 | 12 | G = −1 |

**Step 2: correction factor.** CF = G^{2}/N = 1/12 = **0.083**

**Step 3: total sum of squares**

Σx^{2} = (16 + 0 + 1 + 16) + (4 + 9 + 1 + 36) + (25 + 4 + 9 + 4) = 33 + 50 + 42 = 125

TSS = 125 − 0.083 = **124.92**

**Step 4: between doctors (rows)**

SSR = ((−1)^{2} + 8^{2} + (−8)^{2})/4 − CF = 129/4 − 0.083 = 32.25 − 0.083 = **32.17**

**Step 5: between treatments (columns)**

SSC = ((−11)^{2} + 1^{2} + (−3)^{2} + 12^{2})/3 − CF = 275/3 − 0.083 = 91.67 − 0.083 = **91.58**

**Step 6: error.** SSE = 124.92 − 32.17 − 91.58 = **1.17**

**Step 7: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio | Table value |
|---|---|---|---|---|---|
| Doctors (rows) | 32.17 | 2 | 16.08 | 16.08/0.194 = **82.7** | 5.14 |
| Treatments (columns) | 91.58 | 3 | 30.53 | 30.53/0.194 = **157** | 4.76 |
| Error | 1.17 | 6 | 0.194 | | |
| Total | 124.92 | 11 | | | |

**Step 8: conclusion.** Both F ratios are much greater than the table values, so both hypotheses are rejected. **There is a significant difference between the doctors and between the treatments.** Doctor 3 and treatment 1 have the shortest recovery times.

## Latin Square Design (4 × 4) :: Four fertilisers A, B, C, D were tried in a 4 × 4 Latin square. The yields were Row 1: A 12, B 9, C 10, D 14; Row 2: B 11, C 7, D 13, A 14; Row 3: C 8, D 15, A 11, B 10; Row 4: D 13, A 12, B 12, C 9. Analyse the data and test whether the fertilisers differ. Given F_{0.05}(3, 6) = 4.76. [10 marks]

**H_{0}:** there is no difference between the rows, between the columns and between the fertilisers.

**Step 1: row and column totals**

| | C1 | C2 | C3 | C4 | Row total |
|---|---|---|---|---|---|
| R1 | A 12 | B 9 | C 10 | D 14 | 45 |
| R2 | B 11 | C 7 | D 13 | A 14 | 45 |
| R3 | C 8 | D 15 | A 11 | B 10 | 44 |
| R4 | D 13 | A 12 | B 12 | C 9 | 46 |
| Column total | 44 | 43 | 46 | 47 | G = 180 |

**Fertiliser totals:** A = 12 + 14 + 11 + 12 = 49;  B = 9 + 11 + 10 + 12 = 42;  C = 10 + 7 + 8 + 9 = 34;  D = 14 + 13 + 15 + 13 = 55

**Step 2: correction factor.** CF = G^{2}/N = 180^{2}/16 = **2025**

**Step 3: sums of squares**

Σx^{2} = 521 + 535 + 510 + 538 = 2104, so TSS = 2104 − 2025 = **79**

Rows: SSR = (45^{2} + 45^{2} + 44^{2} + 46^{2})/4 − 2025 = 2025.5 − 2025 = **0.5**

Columns: SSC = (44^{2} + 43^{2} + 46^{2} + 47^{2})/4 − 2025 = 2027.5 − 2025 = **2.5**

Fertilisers: SST = (49^{2} + 42^{2} + 34^{2} + 55^{2})/4 − 2025 = 2086.5 − 2025 = **61.5**

Error: SSE = 79 − 0.5 − 2.5 − 61.5 = **14.5**

**Step 4: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio |
|---|---|---|---|---|
| Rows | 0.5 | 3 | 0.167 | 0.07 |
| Columns | 2.5 | 3 | 0.833 | 0.34 |
| Fertilisers | 61.5 | 3 | 20.5 | 20.5/2.417 = **8.48** |
| Error | 14.5 | (4 − 1)(4 − 2) = 6 | 2.417 | |
| Total | 79 | 15 | | |

**Step 5: conclusion.** For the fertilisers F = 8.48 > 4.76, so H_{0} is rejected: **the fertilisers differ significantly**, and D gives the highest yield. For the rows and columns F is less than 4.76, so they do not differ significantly.

## Latin Square Design (5 × 5) :: The yields of five varieties A to E in a 5 × 5 Latin square were Row 1: A 25, B 28, C 23, D 31, E 26; Row 2: B 29, C 22, D 30, E 27, A 24; Row 3: C 24, D 32, E 25, A 26, B 27; Row 4: D 33, E 28, A 23, B 30, C 22; Row 5: E 27, A 25, B 28, C 21, D 34. Analyse the data. Given F_{0.05}(4, 12) = 3.26. [10 marks]

**H_{0}:** the rows, the columns and the varieties do not differ.

**Step 1: coding.** Subtract 25 from every yield:

| | C1 | C2 | C3 | C4 | C5 | Row total |
|---|---|---|---|---|---|---|
| R1 | A 0 | B 3 | C −2 | D 6 | E 1 | 8 |
| R2 | B 4 | C −3 | D 5 | E 2 | A −1 | 7 |
| R3 | C −1 | D 7 | E 0 | A 1 | B 2 | 9 |
| R4 | D 8 | E 3 | A −2 | B 5 | C −3 | 11 |
| R5 | E 2 | A 0 | B 3 | C −4 | D 9 | 10 |
| Column total | 13 | 10 | 4 | 10 | 8 | G = 45 |

**Variety totals:** A = 0 − 1 + 1 − 2 + 0 = −2;  B = 3 + 4 + 2 + 5 + 3 = 17;  C = −2 − 3 − 1 − 3 − 4 = −13;  D = 6 + 5 + 7 + 8 + 9 = 35;  E = 1 + 2 + 0 + 3 + 2 = 8

**Step 2: correction factor.** CF = G^{2}/N = 45^{2}/25 = **81**

**Step 3: sums of squares**

Σx^{2} = 50 + 55 + 55 + 111 + 110 = 381, so TSS = 381 − 81 = **300**

Rows: SSR = (64 + 49 + 81 + 121 + 100)/5 − 81 = 83 − 81 = **2**

Columns: SSC = (169 + 100 + 16 + 100 + 64)/5 − 81 = 89.8 − 81 = **8.8**

Varieties: SST = (4 + 289 + 169 + 1225 + 64)/5 − 81 = 350.2 − 81 = **269.2**

Error: SSE = 300 − 2 − 8.8 − 269.2 = **20**

**Step 4: ANOVA table**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F ratio |
|---|---|---|---|---|
| Rows | 2 | 4 | 0.5 | 0.5/1.667 = 0.30 |
| Columns | 8.8 | 4 | 2.2 | 2.2/1.667 = 1.32 |
| Varieties | 269.2 | 4 | 67.3 | 67.3/1.667 = **40.4** |
| Error | 20 | (5 − 1)(5 − 2) = 12 | 1.667 | |
| Total | 300 | 24 | | |

**Step 5: conclusion.** For the varieties F = 40.4 > 3.26, so **the varieties differ significantly**, and D gives the highest yield. The rows and the columns do not differ significantly, because their F ratios are less than 3.26.
