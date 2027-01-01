---
code: 1BMATCS301
subject: Probability, Distributions and Statistics
scheme: VTU 2025 Scheme
module: 3
title: Probability Distributions
syllabus: Review of basic probability theory. Random variables (discrete and continuous), probability mass and density functions. Mathematical expectation: mean and variance. Binomial, Poisson and normal distributions – problems (derivations for mean and standard deviation for binomial and Poisson distributions only). (Texts: Walpole, Myers, Myers and Ye, Probability and Statistics for Engineers and Scientists, 9th edition; Spiegel and Stephens, Statistics, Schaum’s outline series)
---

# 3.1 Review of Basic Probability Theory

**Probability** measures how likely an event is to happen, on a scale from 0 (impossible) to 1 (certain). It is the foundation of statistics, machine learning, networking (packet loss), reliability, cryptography and queueing systems.

## 3.1.1 Basic terms

- **Random experiment:** an experiment whose outcome cannot be predicted with certainty, although all possible outcomes are known (tossing a coin, rolling a die, the number of requests reaching a server in a minute).
- **Sample space (S):** the set of all possible outcomes. Tossing two coins: S = {HH, HT, TH, TT}.
- **Event:** any subset of the sample space. "At least one head" = {HH, HT, TH}.
- **Mutually exclusive events:** cannot occur together (A ∩ B = ∅).
- **Exhaustive events:** together cover the whole sample space.
- **Equally likely events:** have the same chance of occurring.
- **Independent events:** the occurrence of one does not affect the probability of the other.

## 3.1.2 Definition and axioms

**Classical definition:** if an experiment has n equally likely, mutually exclusive and exhaustive outcomes, and m of them are favourable to event A, then **P(A) = m/n**.

**Axioms of probability:** (1) 0 ≤ P(A) ≤ 1; (2) P(S) = 1; (3) for mutually exclusive events, P(A ∪ B) = P(A) + P(B).

## 3.1.3 Important rules

| Rule | Formula |
|---|---|
| Complement | P(A′) = 1 − P(A) |
| Addition theorem | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Conditional probability | P(A \| B) = P(A ∩ B)/P(B), P(B) > 0 |
| Multiplication theorem | P(A ∩ B) = P(A) P(B \| A) |
| Independent events | P(A ∩ B) = P(A) P(B) |
| Total probability | P(A) = Σ P(B_{i}) P(A \| B_{i}) |
| Bayes' theorem | P(B_{i} \| A) = P(B_{i}) P(A \| B_{i}) / Σ P(B_{j}) P(A \| B_{j}) |

:::note Example 1 (review)
A card is drawn from a well-shuffled pack of 52 cards. Find the probability that it is a king or a heart.
P(king) = 4/52, P(heart) = 13/52, P(king of hearts) = 1/52.
P(king ∪ heart) = 4/52 + 13/52 − 1/52 = 16/52 = **4/13 ≈ 0.3077**.
:::

:::note Example 2 (Bayes' theorem: which machine?)
Machines A, B and C produce 50%, 30% and 20% of the chips in a factory, and 3%, 4% and 5% of their output respectively is defective. A chip chosen at random is found defective. Find the probability that it was made by machine C.
By the theorem of total probability, P(D) = 0.5(0.03) + 0.3(0.04) + 0.2(0.05) = 0.015 + 0.012 + 0.010 = 0.037.
By Bayes' theorem, P(C | D) = 0.010/0.037 = **0.2703** (similarly P(A | D) = 0.4054 and P(B | D) = 0.3243; the three add up to 1).
:::

:::note Example 3 (Bayes' theorem: a spam filter)
40% of the e-mails reaching a mailbox are spam. The word "offer" appears in 60% of spam mails and in 5% of genuine mails. A new mail contains "offer". Find the probability that it is spam.
P(spam | offer) = (0.4 × 0.6)/(0.4 × 0.6 + 0.6 × 0.05) = 0.24/0.27 = **0.8889**. (This is the idea behind naive Bayes spam filters.)
:::

# 3.2 Random Variables

A **random variable** X is a **real-valued function defined on the sample space**: it assigns a number to each outcome. For two coin tosses, X = number of heads gives X(HH) = 2, X(HT) = X(TH) = 1, X(TT) = 0.

- A **discrete random variable** takes a **finite or countably infinite** set of values (number of heads, number of defective chips, number of packets lost).
- A **continuous random variable** takes **any value in an interval** (time between requests, the height of a student, the voltage of a signal).

## 3.2.1 Probability mass function (discrete)

If X takes values x_{1}, x_{2}, ..., x_{n} with probabilities p(x_{i}) = P(X = x_{i}), then p is the **probability mass function (pmf)** if

**(i) p(x_{i}) ≥ 0 for all i, and (ii) Σ p(x_{i}) = 1.**

The set of pairs (x_{i}, p(x_{i})) is the **probability distribution** of X. The **cumulative distribution function (cdf)** is F(x) = P(X ≤ x) = sum of p(x_{i}) over all x_{i} ≤ x.

:::note Example 4 (pmf and cdf)
Three fair coins are tossed and X is the number of heads. Write the pmf and the cdf of X.

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| p(x) | 1/8 | 3/8 | 3/8 | 1/8 |
| F(x) = P(X ≤ x) | 1/8 | 4/8 | 7/8 | 1 |

For example, P(X ≤ 1) = F(1) = 1/2, and P(X ≥ 2) = 1 − F(1) = 1/2.
:::

## 3.2.2 Probability density function (continuous)

For a continuous random variable, a function f(x) is the **probability density function (pdf)** if

**(i) f(x) ≥ 0, and (ii) ∫_{−∞}^{∞} f(x) dx = 1**, and then **P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx.**

For a continuous variable, the probability of any single value is zero: P(X = a) = 0, so P(a ≤ X ≤ b) = P(a < X < b). The cdf is F(x) = ∫_{−∞}^{x} f(t) dt, and f(x) = F′(x).

:::fig Density function and distribution function of a continuous random variable
type: draw
size: 460 145.6
arrow 20 31.6 200 31.6 navy
arrow 30 23.6 30 139.6 navy
pline 30.0 31.6 33.8 40.4 37.5 48.7 41.2 56.6 45.0 64 48.8 71 52.5 77.5 56.2 83.6 60.0 89.2 63.8 94.4 67.5 99.1 71.2 103.4 75.0 107.2 78.8 110.6 82.5 113.5 86.2 116 90.0 118 93.8 119.6 97.5 120.7 101.2 121.4 105.0 121.6 108.8 121.4 112.5 120.7 116.2 119.6 120.0 118 123.8 116 127.5 113.5 131.2 110.6 135.0 107.2 138.8 103.4 142.5 99.1 146.2 94.4 150.0 89.2 153.8 83.6 157.5 77.5 161.2 71 165.0 64 168.8 56.6 172.5 48.7 176.2 40.4 180.0 31.6 navy
poly 69 31.6 69 100.9 71.8 104 74.7 106.9 77.5 109.5 80.4 111.9 83.2 114 86.1 115.9 89 117.5 91.8 118.8 94.7 119.9 97.5 120.7 100.3 121.3 103.2 121.5 106 121.6 108.9 121.4 111.8 120.9 114.6 120.1 117.4 119.1 120.3 117.9 123.2 116.3 126 114.5 126 31.6 thin fill=cream
text 69 17 "a" center size=7.4
text 126 17 "b" center size=7.4
text 97.5 59 "area =" center size=7
text 97.5 48 "P(a < X < b)" center size=7
text 112 7 "density f(x): total area 1" center bold size=7.2
arrow 252 31.6 436 31.6 navy
arrow 262 23.6 262 139.6 navy
line 262 121.6 430 121.6 hidden
text 256 116.5 "1" right size=7
pline 262.0 31.6 265.8 31.8 269.5 32.3 273.2 33 277.0 34.1 280.8 35.5 284.5 37.1 288.2 38.9 292.0 41 295.8 43.2 299.5 45.7 303.2 48.3 307.0 51 310.8 53.9 314.5 57 318.2 60.1 322.0 63.3 325.8 66.6 329.5 69.9 333.2 73.2 337.0 76.6 340.8 80 344.5 83.3 348.2 86.6 352.0 89.9 355.8 93.1 359.5 96.2 363.2 99.3 367.0 102.2 370.8 104.9 374.5 107.5 378.2 110 382.0 112.2 385.8 114.3 389.5 116.1 393.2 117.7 397.0 119.1 400.8 120.2 404.5 120.9 408.2 121.4 412.0 121.6 430.0 121.6 red
text 344 7 "distribution function F(x): goes from 0 to 1" center bold size=7.2
:::

# 3.3 Mathematical Expectation, Mean and Variance

The **mathematical expectation (mean)** of X is its long-run average value:

| | Discrete | Continuous |
|---|---|---|
| Mean μ = E(X) | Σ x_{i} p(x_{i}) | ∫ x f(x) dx |
| E(X^{2}) | Σ x_{i}^{2} p(x_{i}) | ∫ x^{2} f(x) dx |
| Variance σ^{2} = V(X) | E(X^{2}) − [E(X)]^{2} | E(X^{2}) − [E(X)]^{2} |
| Standard deviation | σ = √V(X) | σ = √V(X) |

**Properties:** E(aX + b) = aE(X) + b; V(aX + b) = a^{2}V(X); E(X + Y) = E(X) + E(Y); and for independent X and Y, E(XY) = E(X)E(Y) and V(X + Y) = V(X) + V(Y).

:::note Example 5 (finding k for a pmf)
A random variable X has the distribution below. Find k, P(X < 6), P(X ≥ 6), P(0 < X < 5), the mean and the variance.

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| p(x) | 0 | k | 2k | 2k | 3k | k^{2} | 2k^{2} | 7k^{2} + k |

Σ p(x) = 1 ⇒ 10k^{2} + 9k − 1 = 0 ⇒ (10k − 1)(k + 1) = 0 ⇒ **k = 1/10** (k = −1 is rejected because probabilities cannot be negative).
P(X < 6) = k + 2k + 2k + 3k + k^{2} = 8k + k^{2} = 0.8 + 0.01 = **0.81**; P(X ≥ 6) = 1 − 0.81 = **0.19**; P(0 < X < 5) = 8k = **0.8**.
Mean = Σ x p(x) = 1(0.1) + 2(0.2) + 3(0.2) + 4(0.3) + 5(0.01) + 6(0.02) + 7(0.17) = **3.66**.
E(X^{2}) = 0.1 + 0.8 + 1.8 + 4.8 + 0.25 + 0.72 + 8.33 = 16.80; variance = 16.80 − 3.66^{2} = **3.4044**.
:::

:::note Example 6 (a fair die)
Find the mean and variance of the number shown when a fair die is thrown.
μ = (1 + 2 + 3 + 4 + 5 + 6)/6 = **3.5**; E(X^{2}) = 91/6; σ^{2} = 91/6 − 12.25 = **35/12 ≈ 2.9167**.
:::

:::note Example 7 (continuous random variable)
A continuous random variable has f(x) = kx^{2} for 0 ≤ x ≤ 3 and 0 elsewhere. Find k, P(1 ≤ X ≤ 2), the mean and the variance.
∫_{0}^{3} kx^{2} dx = 9k = 1 ⇒ **k = 1/9**.
P(1 ≤ X ≤ 2) = (1/9)[x^{3}/3]_{1}^{2} = (1/27)(8 − 1) = **7/27 ≈ 0.2593**.
Mean = ∫_{0}^{3} x(x^{2}/9) dx = 81/36 = **9/4 = 2.25**; E(X^{2}) = ∫_{0}^{3} x^{4}/9 dx = 243/45 = 27/5.
Variance = 27/5 − (9/4)^{2} = 27/5 − 81/16 = **27/80 = 0.3375**.
:::

:::note Example 8 (exponential-type density)
A continuous random variable has f(x) = ke^{−3x} for x > 0 and 0 elsewhere. Find k and P(0.5 ≤ X ≤ 1).
∫_{0}^{∞} ke^{−3x} dx = k/3 = 1 ⇒ **k = 3**.
P(0.5 ≤ X ≤ 1) = [−e^{−3x}]_{0.5}^{1} = e^{−1.5} − e^{−3} = 0.2231 − 0.0498 = **0.1733**.
:::

# 3.4 Binomial Distribution

Consider n **independent trials** (Bernoulli trials), each with only **two outcomes**, success (probability p) and failure (probability q = 1 − p), with p **constant** from trial to trial. The number of successes X follows the **binomial distribution**:

**P(X = x) = ^{n}C_{x} p^{x} q^{n − x},  x = 0, 1, 2, ..., n**

It is called binomial because the probabilities are the successive terms of the expansion (q + p)^{n}, which sum to 1. Parameters: n and p. Notation: X ~ B(n, p).

**Conditions:** a fixed number of trials n; each trial has two outcomes; trials are independent; p is the same for every trial. **Examples:** the number of defective items in a sample, the number of bits received in error out of n, the number of heads in n tosses.

## 3.4.1 Derivation of the mean and standard deviation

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

:::note Example 9 (bits in error)
Each bit sent over a noisy channel is received in error with probability 0.1, independently. In a block of 10 bits, find the probability of (a) exactly 2 errors (b) at most 2 errors (c) the mean and standard deviation of the number of errors.
n = 10, p = 0.1, q = 0.9.
(a) P(2) = ^{10}C_{2} (0.1)^{2}(0.9)^{8} = 45 × 0.01 × 0.43047 = **0.1937**.
(b) P(0) = (0.9)^{10} = 0.3487; P(1) = 10(0.1)(0.9)^{9} = 0.3874. P(X ≤ 2) = 0.3487 + 0.3874 + 0.1937 = **0.9298**.
(c) Mean = np = **1**; SD = √(npq) = √0.9 = **0.9487**.
:::

:::note Example 10 (coins)
Six fair coins are tossed. Find the probability of getting at least 4 heads.
P(X ≥ 4) = [^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}](1/2)^{6} = (15 + 6 + 1)/64 = 22/64 = **11/32 ≈ 0.3438**.
:::

:::note Example 11 (at least one)
(a) 5% of the items made by a machine are defective. Find the probability that a sample of 10 items contains at least one defective item. (b) How many times must a die be thrown so that the probability of getting at least one six is more than 0.9?
(a) P(X ≥ 1) = 1 − P(0) = 1 − (0.95)^{10} = 1 − 0.5987 = **0.4013**.
(b) 1 − (5/6)^{n} > 0.9 ⇒ (5/6)^{n} < 0.1 ⇒ n > log 0.1/log(5/6) = 12.63, so **n = 13 throws**.
:::

:::note Example 12 (finding n and p)
The mean and variance of a binomial distribution are 4 and 3. Find n, p and P(X ≥ 1).
npq/np = q = 3/4 ⇒ p = 1/4; np = 4 ⇒ **n = 16**.
P(X ≥ 1) = 1 − (3/4)^{16} = 1 − 0.0100 = **0.9900**.
:::

:::note Example 13 (fitting a binomial distribution)
Four coins were tossed 100 times, and the number of heads was recorded: 0 heads 5 times, 1 head 29 times, 2 heads 36 times, 3 heads 25 times, 4 heads 5 times. Fit a binomial distribution.
Mean of the data = (0 × 5 + 1 × 29 + 2 × 36 + 3 × 25 + 4 × 5)/100 = 196/100 = 1.96 = np ⇒ p = 1.96/4 = 0.49, q = 0.51.
Expected frequencies 100 × ^{4}C_{x}(0.49)^{x}(0.51)^{4−x} for x = 0 to 4: **6.8, 26.0, 37.5, 24.0, 5.8**, close to the observed 5, 29, 36, 25, 5.
:::

# 3.5 Poisson Distribution

The **Poisson distribution** is the limiting case of the binomial distribution when **n is very large, p is very small and np = m remains finite**. It describes the number of **rare events** in a fixed interval of time or space:

**P(X = x) = e^{−m} m^{x}/x!,  x = 0, 1, 2, ...**

The single parameter m (often written λ) is the **mean number of occurrences** in the interval. **Examples:** number of calls to a call centre per minute, number of requests to a web server per second, number of typing errors per page, number of defects per metre of cable, number of accidents per day. The probabilities satisfy the **recurrence** P(x + 1) = [m/(x + 1)] P(x).

## 3.5.1 Poisson distribution as a limit of the binomial

In the binomial distribution put p = m/n and let n → ∞ with m fixed:
P(x) = [n(n − 1)...(n − x + 1)/x!] (m/n)^{x} (1 − m/n)^{n − x} = (m^{x}/x!) × [1 (1 − 1/n)(1 − 2/n)...(1 − (x − 1)/n)] × (1 − m/n)^{n} × (1 − m/n)^{−x}.
As n → ∞, the product in square brackets → 1, (1 − m/n)^{−x} → 1 and (1 − m/n)^{n} → e^{−m}. Hence **P(x) = e^{−m}m^{x}/x!**, the Poisson law. In practice the approximation is good when n ≥ 20 and p ≤ 0.05.

## 3.5.2 Derivation of the mean and standard deviation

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

:::note Example 14 (Poisson approximation to binomial)
2% of the chips produced by a machine are defective. Find the probability that a box of 100 chips contains (a) no defective chip (b) at most 2 defective chips.
m = np = 100 × 0.02 = 2.
(a) P(0) = e^{−2} = **0.1353**.
(b) P(1) = 2e^{−2} = 0.2707, P(2) = (4/2)e^{−2} = 0.2707. P(X ≤ 2) = 0.1353 + 0.2707 + 0.2707 = **0.6767**.
:::

:::note Example 15 (requests to a server)
A web server receives on average 3 requests per minute. Find the probability that in a given minute it receives (a) exactly 5 requests (b) at least one request.
(a) P(5) = e^{−3} 3^{5}/5! = 0.04979 × 243/120 = **0.1008**.
(b) P(X ≥ 1) = 1 − P(0) = 1 − e^{−3} = 1 − 0.0498 = **0.9502**.
:::

:::note Example 16 (finding the mean from a relation)
If X is a Poisson variate such that P(X = 2) = 9P(X = 4) + 90P(X = 6), find the mean of X.
e^{−m}m^{2}/2 = 9e^{−m}m^{4}/24 + 90e^{−m}m^{6}/720 ⇒ 1/2 = 3m^{2}/8 + m^{4}/8 ⇒ m^{4} + 3m^{2} − 4 = 0 ⇒ (m^{2} + 4)(m^{2} − 1) = 0.
Since m^{2} > 0, m^{2} = 1, so the mean **m = 1** (and the variance is also 1).
:::

:::note Example 17 (fitting a Poisson distribution)
The number of typing errors on 200 pages of a report was: 0 errors on 109 pages, 1 error on 65, 2 errors on 22, 3 errors on 3 and 4 errors on 1 page. Fit a Poisson distribution.
Mean m = (0 × 109 + 1 × 65 + 2 × 22 + 3 × 3 + 4 × 1)/200 = 122/200 = 0.61.
Expected frequencies 200 × e^{−0.61}(0.61)^{x}/x! for x = 0 to 4: **108.7, 66.3, 20.2, 4.1, 0.6**, very close to the observed 109, 65, 22, 3, 1 (e^{−0.61} = 0.5434).
:::

:::fig Probability functions of a binomial and a Poisson distribution
type: draw
size: 460 143
line 20 31.6 215 31.6 navy
poly 25.5 31.6 39.5 31.6 39.5 32 25.5 32 thin fill=blue
text 32.5 19 "0" center size=6.6
poly 42.5 31.6 56.5 31.6 56.5 35.2 42.5 35.2 thin fill=blue
text 49.5 19 "1" center size=6.6
poly 59.5 31.6 73.5 31.6 73.5 47.8 59.5 47.8 thin fill=blue
text 66.5 19 "2" center size=6.6
poly 76.5 31.6 90.5 31.6 90.5 74.7 76.5 74.7 thin fill=blue
text 83.5 19 "3" center size=6.6
poly 93.5 31.6 107.5 31.6 107.5 107.1 93.5 107.1 thin fill=blue
text 100.5 19 "4" center size=6.6
poly 110.5 31.6 124.5 31.6 124.5 122.2 110.5 122.2 thin fill=blue
text 117.5 19 "5" center size=6.6
poly 127.5 31.6 141.5 31.6 141.5 107.1 127.5 107.1 thin fill=blue
text 134.5 19 "6" center size=6.6
poly 144.5 31.6 158.5 31.6 158.5 74.7 144.5 74.7 thin fill=blue
text 151.5 19 "7" center size=6.6
poly 161.5 31.6 175.5 31.6 175.5 47.8 161.5 47.8 thin fill=blue
text 168.5 19 "8" center size=6.6
poly 178.5 31.6 192.5 31.6 192.5 35.2 178.5 35.2 thin fill=blue
text 185.5 19 "9" center size=6.6
poly 195.5 31.6 209.5 31.6 209.5 32 195.5 32 thin fill=blue
text 202.5 19 "10" center size=6.6
text 117 131 "Binomial, n = 10, p = 0.5" center bold size=7.4
text 117 7 "mean np = 5, variance npq = 2.5" center size=7
line 244 31.6 439 31.6 navy
poly 249.5 31.6 263.5 31.6 263.5 49.9 249.5 49.9 thin fill=cream
text 256.5 19 "0" center size=6.6
poly 266.5 31.6 280.5 31.6 280.5 86.6 266.5 86.6 thin fill=cream
text 273.5 19 "1" center size=6.6
poly 283.5 31.6 297.5 31.6 297.5 114 283.5 114 thin fill=cream
text 290.5 19 "2" center size=6.6
poly 300.5 31.6 314.5 31.6 314.5 114 300.5 114 thin fill=cream
text 307.5 19 "3" center size=6.6
poly 317.5 31.6 331.5 31.6 331.5 93.4 317.5 93.4 thin fill=cream
text 324.5 19 "4" center size=6.6
poly 334.5 31.6 348.5 31.6 348.5 68.7 334.5 68.7 thin fill=cream
text 341.5 19 "5" center size=6.6
poly 351.5 31.6 365.5 31.6 365.5 50.2 351.5 50.2 thin fill=cream
text 358.5 19 "6" center size=6.6
poly 368.5 31.6 382.5 31.6 382.5 39.6 368.5 39.6 thin fill=cream
text 375.5 19 "7" center size=6.6
poly 385.5 31.6 399.5 31.6 399.5 34.6 385.5 34.6 thin fill=cream
text 392.5 19 "8" center size=6.6
poly 402.5 31.6 416.5 31.6 416.5 32.6 402.5 32.6 thin fill=cream
text 409.5 19 "9" center size=6.6
poly 419.5 31.6 433.5 31.6 433.5 31.9 419.5 31.9 thin fill=cream
text 426.5 19 "10" center size=6.6
text 341 131 "Poisson, m = 3" center bold size=7.4
text 341 7 "mean = variance = 3" center size=7
:::

| Feature | Binomial | Poisson |
|---|---|---|
| Parameters | n, p | m |
| Values of X | 0, 1, ..., n (finite) | 0, 1, 2, ... (infinite) |
| Mean | np | m |
| Variance | npq (< mean) | m (= mean) |
| Used when | Fixed n, moderate p | Large n, small p, rare events in time/space |

# 3.6 Normal Distribution

The **normal (Gaussian) distribution** is the most important continuous distribution. A continuous random variable X is normal with mean μ and standard deviation σ if its pdf is

**f(x) = [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})],  −∞ < x < ∞**

Notation: X ~ N(μ, σ^{2}). It describes measurement errors, heights and weights, marks of large groups, noise in signals, and (by the central limit theorem, Module 5) sums and averages of many random effects.

**Properties of the normal curve:**

1. It is **bell-shaped** and **symmetric** about x = μ.
2. **Mean = median = mode = μ**.
3. The maximum ordinate is at x = μ, equal to 1/(σ√(2π)).
4. The curve approaches the x-axis asymptotically on both sides; the total area under it is 1.
5. The points of inflection are at x = μ ± σ.
6. **About 68.27% of the area lies within μ ± σ, 95.45% within μ ± 2σ and 99.73% within μ ± 3σ.**

:::fig The normal curve: about 68% of the area lies within μ ± σ, 95% within μ ± 2σ and 99.7% within μ ± 3σ
type: draw
size: 160 70
line 6 10 154 10 thin
pline 10.0 10.1 12.0 10.1 14.0 10.2 16.0 10.3 18.0 10.4 20.0 10.5 22.0 10.7 24.0 10.9 26.0 11.1 28.0 11.5 30.0 11.9 32.0 12.5 34.0 13.1 36.0 13.9 38.0 14.8 40.0 15.9 42.0 17.2 44.0 18.7 46.0 20.3 48.0 22.2 50.0 24.2 52.0 26.5 54.0 28.9 56.0 31.4 58.0 34.0 60.0 36.6 62.0 39.3 64.0 41.9 66.0 44.3 68.0 46.7 70.0 48.7 72.0 50.5 74.0 52.0 76.0 53.0 78.0 53.7 80.0 53.9 82.0 53.7 84.0 53.0 86.0 52.0 88.0 50.5 90.0 48.7 92.0 46.7 94.0 44.3 96.0 41.9 98.0 39.3 100.0 36.6 102.0 34.0 104.0 31.4 106.0 28.9 108.0 26.5 110.0 24.2 112.0 22.2 114.0 20.3 116.0 18.7 118.0 17.2 120.0 15.9 122.0 14.8 124.0 13.9 126.0 13.1 128.0 12.5 130.0 11.9 132.0 11.5 134.0 11.1 136.0 10.9 138.0 10.7 140.0 10.5 142.0 10.4 144.0 10.3 146.0 10.2 148.0 10.1 150.0 10.1 red
line 80 10 80 54 center
line 60 10 60 37 hidden
line 100 10 100 37 hidden
line 40 10 40 17.5 hidden
line 120 10 120 17.5 hidden
text 80 4 "μ" center bold size=7
text 60 4 "μ − σ" center size=6.4
text 100 4 "μ + σ" center size=6.4
text 40 4 "μ − 2σ" center size=6.4
text 120 4 "μ + 2σ" center size=6.4
text 80 24 "68.27%" center bold size=6.4
text 80 62 "total area = 1" center size=6.2
:::

## 3.6.1 The standard normal variate

Every normal distribution is converted to the **standard normal distribution** N(0, 1) by the substitution **z = (x − μ)/σ**. Its pdf is φ(z) = (1/√(2π)) exp(−z^{2}/2). Probabilities are read from the **normal table**, which gives the area from 0 to z, often written Φ(z):

| z | 0.5 | 1.0 | 1.5 | 1.645 | 1.96 | 2.0 | 2.5 | 2.58 | 3.0 |
|---|---|---|---|---|---|---|---|---|---|
| Area 0 to z | 0.1915 | 0.3413 | 0.4332 | 0.4500 | 0.4750 | 0.4772 | 0.4938 | 0.4951 | 0.4987 |

Because of symmetry, the area from −z to 0 equals the area from 0 to z, and each half of the curve has area 0.5.

:::note Example 18 (marks)
The marks of a large class are normally distributed with mean 60 and SD 10. Find the percentage of students who scored (a) between 50 and 75 (b) above 80.
(a) z_{1} = (50 − 60)/10 = −1, z_{2} = (75 − 60)/10 = 1.5. P = Φ(1) + Φ(1.5) = 0.3413 + 0.4332 = 0.7745: **77.45%**.
(b) z = (80 − 60)/10 = 2. P(Z > 2) = 0.5 − 0.4772 = 0.0228: **2.28%**.
:::

:::note Example 19 (life of bulbs)
In a test on 2000 electric bulbs, the life was found to be normally distributed with mean 2040 hours and SD 60 hours. Estimate the number of bulbs likely to burn for (a) more than 2150 hours (b) less than 1950 hours (c) between 1920 and 2160 hours.
(a) z = (2150 − 2040)/60 = 1.83; P(Z > 1.83) = 0.5 − 0.4664 = 0.0336; number = 2000 × 0.0336 ≈ **67 bulbs**.
(b) z = (1950 − 2040)/60 = −1.5; P(Z < −1.5) = 0.5 − 0.4332 = 0.0668; number ≈ **134 bulbs**.
(c) z = −2 and 2; P = 2 × 0.4772 = 0.9544; number ≈ **1909 bulbs**.
:::

:::note Example 20 (number of students)
The heights of 1000 students are normally distributed with mean 165 cm and SD 5 cm. How many students are taller than 175 cm?
z = (175 − 165)/5 = 2; P(Z > 2) = 0.0228; number = 1000 × 0.0228 = **22.8 ≈ 23 students**.
:::

:::note Example 21 (finding the mean and SD from percentages)
In a normal distribution, 31% of the items are under 45 and 8% are over 64. Find the mean and standard deviation.
Area between μ and 45 = 0.5 − 0.31 = 0.19 ⇒ z_{1} = −0.50 (from the table); area between μ and 64 = 0.5 − 0.08 = 0.42 ⇒ z_{2} = 1.40.
(45 − μ)/σ = −0.5 and (64 − μ)/σ = 1.4. Subtracting: 19/σ = 1.9 ⇒ **σ = 10**, and μ = 45 + 0.5 × 10 = **50**. (With exact z values, σ = 9.995 and μ = 49.96.)
:::

:::note Example 22 (the 95% rule)
Find P(−1.96 < Z < 1.96) for the standard normal variate.
P = 2 × 0.4750 = **0.95**. So 95% of a normal population lies within μ ± 1.96σ; this fact is used for 95% confidence limits in Module 5.
:::

## 3.6.2 Summary of the distributions

| Distribution | pmf / pdf | Mean | Variance | Typical use |
|---|---|---|---|---|
| Binomial B(n, p) | ^{n}C_{x}p^{x}q^{n−x}, x = 0 to n | np | npq | Number of successes in n trials |
| Poisson (m) | e^{−m}m^{x}/x!, x = 0, 1, 2, ... | m | m | Rare events per unit time or space |
| Normal N(μ, σ^{2}) | [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})] | μ | σ^{2} | Measurements, errors, averages |

:::note Common mistakes in this module
- Using the binomial distribution when the trials are not independent, or p changes.
- Forgetting the term P(0) in "at least one": P(X ≥ 1) = 1 − P(0).
- Taking the SD in place of the variance. The variance of the binomial distribution is npq, the SD is √(npq).
- Using the Poisson distribution with m = p. It is m = np.
- Adding areas on both sides of the mean when z_{1} and z_{2} have the same sign. Then the areas are subtracted.
- Keeping the value k = −1 in a pmf. Probabilities cannot be negative.
- Forgetting to multiply the probability by N when a number of students or items is asked.
:::

# 3.7 Practice (with answers)

:::panel
1. A die is thrown 5 times; "success" is an odd number. Find P(exactly 3 successes). Answer: 10/32 = 0.3125.
2. If X is Poisson with P(X = 1) = P(X = 2), find the mean and P(X = 0). Answer: m = 2; e^{−2} = 0.1353.
3. Find the mean and variance of a binomial distribution with n = 20 and p = 0.3. Answer: 6, 4.2.
4. For N(100, 15^{2}), find P(X > 130). Answer: z = 2; 0.0228.
5. Messages arrive at an average rate of 2 per minute (Poisson). Find the probability of no message in one minute. Answer: e^{−2} = 0.1353.
6. f(x) = 2x for 0 < x < 1. Find the mean and variance. Answer: 2/3, 1/18.
7. The mean of a binomial distribution is 6 and the SD is √2. Find n and p. Answer: q = 1/3, p = 2/3, n = 9.
8. 3% of the bulbs of a factory are defective. Find the probability of exactly 5 defective bulbs in a sample of 100. Answer: m = 3; e^{−3}3^{5}/5! = 0.1008.
9. p(x) = k(x + 1) for x = 0, 1, 2, 3. Find k and the mean. Answer: 1/10, 2.
10. X is normal with mean 12 and SD 4. Find P(X ≥ 20) and P(0 ≤ X ≤ 12). Answer: 0.0228, 0.4987.
11. f(x) = k/(1 + x^{2}) for all real x. Find k. Answer: 1/π.
12. In a normal distribution 7% of the items are under 35 and 89% are under 63. Find the mean and the SD. Answer: z = −1.48 and 1.23; SD 10.33, mean 50.3.
:::

# Quick Revision

:::panel
- P(A) = favourable/total; P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A|B) = P(A ∩ B)/P(B); Bayes' theorem.
- Random variable: a function on the sample space; discrete (pmf: p ≥ 0, Σp = 1) or continuous (pdf: f ≥ 0, ∫f = 1, P(a ≤ X ≤ b) = ∫_{a}^{b} f).
- E(X) = Σxp or ∫xf; V(X) = E(X^{2}) − [E(X)]^{2}; E(aX + b) = aE(X) + b; V(aX + b) = a^{2}V(X).
- Binomial: P(x) = ^{n}C_{x}p^{x}q^{n−x}; mean np, variance npq (derive with x ^{n}C_{x} = n ^{n−1}C_{x−1}).
- Poisson: P(x) = e^{−m}m^{x}/x!; mean = variance = m; limit of binomial with large n, small p, np = m; recurrence P(x + 1) = mP(x)/(x + 1).
- Normal: bell-shaped, symmetric; mean = median = mode; z = (x − μ)/σ; areas 0.3413 (z = 1), 0.4772 (z = 2), 0.4987 (z = 3); 68.27%, 95.45%, 99.73% within 1, 2, 3 σ.
:::

# 3.8 Important Exam Questions

:::panel
1. Define a random variable, discrete and continuous random variables, pmf, pdf and cdf with examples.
2. Define the mathematical expectation, mean and variance of a random variable and state their properties.
3. Problems on finding k in a pmf or pdf, and the probabilities, mean and variance.
4. Derive the mean and standard deviation of the binomial distribution.
5. Derive the mean and standard deviation of the Poisson distribution.
6. Problems on the binomial distribution (defective items, bits in error, coins) and fitting a binomial distribution.
7. Problems on the Poisson distribution and the Poisson approximation to the binomial.
8. State the properties of the normal distribution. Problems using the standard normal table.
:::
