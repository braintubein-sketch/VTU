---
code: BEE301
subject: Engineering Mathematics for EEE
scheme: VTU 2022 Scheme
module: 5
title: Probability Distributions and Sampling Theory
syllabus: Probability distributions: review of basic probability theory, random variables (discrete and continuous), probability distribution function, cumulative distribution function, mathematical expectation, mean and variance, binomial, Poisson, exponential and normal distribution (without proofs for mean and SD), problems. Sampling theory: introduction to sampling distributions, standard error, Type I and Type II errors, Student's t-distribution, chi-square distribution as a test of goodness of fit. Self-study: test of hypothesis for means, single proportions only. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 5.1 Review of Basic Probability Theory

**Probability** measures how likely an event is to happen, on a scale from 0 (impossible) to 1 (certain). In electrical engineering it is used for the reliability of power systems, load forecasting, noise in signals and quality control.

## 5.1.1 Basic terms

- **Random experiment:** an experiment whose outcome cannot be predicted with certainty, although all possible outcomes are known (tossing a coin, rolling a die, the number of faults on a line in a year).
- **Sample space (S):** the set of all possible outcomes. Tossing two coins: S = {HH, HT, TH, TT}.
- **Event:** any subset of the sample space. "At least one head" = {HH, HT, TH}.
- **Mutually exclusive events:** cannot occur together (A ∩ B = ∅).
- **Exhaustive events:** together cover the whole sample space.
- **Equally likely events:** have the same chance of occurring.
- **Independent events:** the occurrence of one does not affect the probability of the other.

## 5.1.2 Definition and axioms

**Classical definition:** if an experiment has n equally likely, mutually exclusive and exhaustive outcomes, and m of them are favourable to event A, then **P(A) = m/n**.

**Axioms of probability:** (1) 0 ≤ P(A) ≤ 1; (2) P(S) = 1; (3) for mutually exclusive events, P(A ∪ B) = P(A) + P(B).

## 5.1.3 Important rules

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
Machines A, B and C produce 50%, 30% and 20% of the fuses in a factory, and 3%, 4% and 5% of their output respectively is defective. A fuse chosen at random is found defective. Find the probability that it was made by machine C.
By the theorem of total probability, P(D) = 0.5(0.03) + 0.3(0.04) + 0.2(0.05) = 0.015 + 0.012 + 0.010 = 0.037.
By Bayes' theorem, P(C | D) = 0.010/0.037 = **0.2703** (similarly P(A | D) = 0.4054 and P(B | D) = 0.3243; the three add up to 1).
:::

# 5.2 Random Variables

A **random variable** X is a **real-valued function defined on the sample space**: it assigns a number to each outcome. For two coin tosses, X = number of heads gives X(HH) = 2, X(HT) = X(TH) = 1, X(TT) = 0.

- A **discrete random variable** takes a **finite or countably infinite** set of values (number of heads, number of defective fuses, number of faults on a line).
- A **continuous random variable** takes **any value in an interval** (the life of a lamp, the resistance of a coil, the voltage of a signal).

## 5.2.1 Probability mass function (discrete)

If X takes values x_{1}, x_{2}, ..., x_{n} with probabilities p(x_{i}) = P(X = x_{i}), then p is the **probability mass function (pmf)** if

**(i) p(x_{i}) ≥ 0 for all i, and (ii) Σ p(x_{i}) = 1.**

The set of pairs (x_{i}, p(x_{i})) is the **probability distribution** of X. The **cumulative distribution function (cdf)** is F(x) = P(X ≤ x) = sum of p(x_{i}) over all x_{i} ≤ x.

:::note Example 3 (pmf and cdf)
Three fair coins are tossed and X is the number of heads. Write the pmf and the cdf of X.

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| p(x) | 1/8 | 3/8 | 3/8 | 1/8 |
| F(x) = P(X ≤ x) | 1/8 | 4/8 | 7/8 | 1 |

For example, P(X ≤ 1) = F(1) = 1/2, and P(X ≥ 2) = 1 − F(1) = 1/2.
:::

## 5.2.2 Probability density function (continuous)

For a continuous random variable, a function f(x) is the **probability density function (pdf)** if

**(i) f(x) ≥ 0, and (ii) ∫_{−∞}^{∞} f(x) dx = 1**, and then **P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx.**

For a continuous variable, the probability of any single value is zero: P(X = a) = 0, so P(a ≤ X ≤ b) = P(a < X < b). The cdf is F(x) = ∫_{−∞}^{x} f(t) dt, and f(x) = F′(x).

# 5.3 Mathematical Expectation, Mean and Variance

The **mathematical expectation (mean)** of X is its long-run average value:

| | Discrete | Continuous |
|---|---|---|
| Mean μ = E(X) | Σ x_{i} p(x_{i}) | ∫ x f(x) dx |
| E(X^{2}) | Σ x_{i}^{2} p(x_{i}) | ∫ x^{2} f(x) dx |
| Variance σ^{2} = V(X) | E(X^{2}) − [E(X)]^{2} | E(X^{2}) − [E(X)]^{2} |
| Standard deviation | σ = √V(X) | σ = √V(X) |

**Properties:** E(aX + b) = aE(X) + b; V(aX + b) = a^{2}V(X); E(X + Y) = E(X) + E(Y); and for independent X and Y, E(XY) = E(X)E(Y) and V(X + Y) = V(X) + V(Y).

:::note Example 4 (finding k for a pmf)
A random variable X has the distribution below. Find k, P(X < 6), P(X ≥ 6), P(0 < X < 5), the mean and the variance.

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| p(x) | 0 | k | 2k | 2k | 3k | k^{2} | 2k^{2} | 7k^{2} + k |

Σ p(x) = 1 ⇒ 10k^{2} + 9k − 1 = 0 ⇒ (10k − 1)(k + 1) = 0 ⇒ **k = 1/10** (k = −1 is rejected because probabilities cannot be negative).
P(X < 6) = k + 2k + 2k + 3k + k^{2} = 8k + k^{2} = 0.8 + 0.01 = **0.81**; P(X ≥ 6) = 1 − 0.81 = **0.19**; P(0 < X < 5) = 8k = **0.8**.
Mean = Σ x p(x) = 1(0.1) + 2(0.2) + 3(0.2) + 4(0.3) + 5(0.01) + 6(0.02) + 7(0.17) = **3.66**.
E(X^{2}) = 0.1 + 0.8 + 1.8 + 4.8 + 0.25 + 0.72 + 8.33 = 16.80; variance = 16.80 − 3.66^{2} = **3.4044**.
:::

:::note Example 5 (a fair die)
Find the mean and variance of the number shown when a fair die is thrown.
μ = (1 + 2 + 3 + 4 + 5 + 6)/6 = **3.5**; E(X^{2}) = 91/6; σ^{2} = 91/6 − 12.25 = **35/12 ≈ 2.9167**.
:::

:::note Example 6 (continuous random variable)
A continuous random variable has f(x) = kx^{2} for 0 ≤ x ≤ 3 and 0 elsewhere. Find k, P(1 ≤ X ≤ 2), the mean and the variance.
∫_{0}^{3} kx^{2} dx = 9k = 1 ⇒ **k = 1/9**.
P(1 ≤ X ≤ 2) = (1/9)[x^{3}/3]_{1}^{2} = (1/27)(8 − 1) = **7/27 ≈ 0.2593**.
Mean = ∫_{0}^{3} x(x^{2}/9) dx = 81/36 = **9/4 = 2.25**; E(X^{2}) = ∫_{0}^{3} x^{4}/9 dx = 243/45 = 27/5.
Variance = 27/5 − (9/4)^{2} = 27/5 − 81/16 = **27/80 = 0.3375**.
:::

:::note Example 7 (exponential-type density)
A continuous random variable has f(x) = ke^{−3x} for x > 0 and 0 elsewhere. Find k and P(0.5 ≤ X ≤ 1).
∫_{0}^{∞} ke^{−3x} dx = k/3 = 1 ⇒ **k = 3**.
P(0.5 ≤ X ≤ 1) = [−e^{−3x}]_{0.5}^{1} = e^{−1.5} − e^{−3} = 0.2231 − 0.0498 = **0.1733**.
:::

# 5.4 Binomial Distribution

Consider n **independent trials** (Bernoulli trials), each with only **two outcomes**, success (probability p) and failure (probability q = 1 − p), with p **constant** from trial to trial. The number of successes X follows the **binomial distribution**:

**P(X = x) = ^{n}C_{x} p^{x} q^{n − x},  x = 0, 1, 2, ..., n**

It is called binomial because the probabilities are the successive terms of the expansion (q + p)^{n}, which sum to 1. Parameters: n and p. Notation: X ~ B(n, p).

**Conditions:** a fixed number of trials n; each trial has two outcomes; trials are independent; p is the same for every trial. **Examples:** the number of defective items in a sample, the number of bits received in error out of n, the number of heads in n tosses.

**Mean = np, variance = npq, standard deviation = √(npq).** (The proof is not asked in this syllabus.) Since q < 1, the variance of a binomial distribution is always less than its mean.

:::fig Binomial probabilities: p = 0.1 is skewed, p = 0.5 is symmetrical
type: draw
size: 460 104
arrow 34 19.6 205 19.6 navy
arrow 40 15.6 40 97.6 navy
text 203 8 "x" right size=7.2
text 45 92 "P(x)" left size=7.2
line 50 19.6 50 84.2 navy
circle 50 84.2 1.8 thin fill=blue
text 50 7 "0" center size=6.4
line 67 19.6 67 77 navy
circle 67 77 1.8 thin fill=blue
text 67 7 "1" center size=6.4
line 84 19.6 84 41.9 navy
circle 84 41.9 1.8 thin fill=blue
text 84 7 "2" center size=6.4
line 101 19.6 101 24.6 navy
circle 101 24.6 1.8 thin fill=blue
text 101 7 "3" center size=6.4
line 118 19.6 118 20.3 navy
circle 118 20.3 1.8 thin fill=blue
text 118 7 "4" center size=6.4
line 135 19.6 135 19.7 navy
circle 135 19.7 1.8 thin fill=blue
text 135 7 "5" center size=6.4
line 152 19.6 152 19.6 navy
circle 152 19.6 1.8 thin fill=blue
text 152 7 "6" center size=6.4
line 169 19.6 169 19.6 navy
circle 169 19.6 1.8 thin fill=blue
text 169 7 "7" center size=6.4
line 186 19.6 186 19.6 navy
circle 186 19.6 1.8 thin fill=blue
text 186 7 "8" center size=6.4
text 132.5 83 "n = 8, p = 0.1" center bold size=7
arrow 249 19.6 420 19.6 navy
arrow 255 15.6 255 97.6 navy
text 418 8 "x" right size=7.2
text 260 92 "P(x)" left size=7.2
line 265 19.6 265 20.3 red
circle 265 20.3 1.8 thin fill=pink
text 265 7 "0" center size=6.4
line 282 19.6 282 25.5 red
circle 282 25.5 1.8 thin fill=pink
text 282 7 "1" center size=6.4
line 299 19.6 299 40.4 red
circle 299 40.4 1.8 thin fill=pink
text 299 7 "2" center size=6.4
line 316 19.6 316 61.2 red
circle 316 61.2 1.8 thin fill=pink
text 316 7 "3" center size=6.4
line 333 19.6 333 71.6 red
circle 333 71.6 1.8 thin fill=pink
text 333 7 "4" center size=6.4
line 350 19.6 350 61.2 red
circle 350 61.2 1.8 thin fill=pink
text 350 7 "5" center size=6.4
line 367 19.6 367 40.4 red
circle 367 40.4 1.8 thin fill=pink
text 367 7 "6" center size=6.4
line 384 19.6 384 25.5 red
circle 384 25.5 1.8 thin fill=pink
text 384 7 "7" center size=6.4
line 401 19.6 401 20.3 red
circle 401 20.3 1.8 thin fill=pink
text 401 7 "8" center size=6.4
text 347.5 83 "   n = 8, p = 0.5" center bold size=7
:::

:::note Example 8 (bits in error)
Each bit sent over a noisy channel is received in error with probability 0.1, independently. In a block of 10 bits, find the probability of (a) exactly 2 errors (b) at most 2 errors (c) the mean and standard deviation of the number of errors.
n = 10, p = 0.1, q = 0.9.
(a) P(2) = ^{10}C_{2} (0.1)^{2}(0.9)^{8} = 45 × 0.01 × 0.43047 = **0.1937**.
(b) P(0) = (0.9)^{10} = 0.3487; P(1) = 10(0.1)(0.9)^{9} = 0.3874. P(X ≤ 2) = 0.3487 + 0.3874 + 0.1937 = **0.9298**.
(c) Mean = np = **1**; SD = √(npq) = √0.9 = **0.9487**.
:::

:::note Example 9 (coins)
Six fair coins are tossed. Find the probability of getting at least 4 heads.
P(X ≥ 4) = [^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}](1/2)^{6} = (15 + 6 + 1)/64 = 22/64 = **11/32 ≈ 0.3438**.
:::

:::note Example 10 (at least one)
(a) 5% of the items made by a machine are defective. Find the probability that a sample of 10 items contains at least one defective item. (b) How many times must a die be thrown so that the probability of getting at least one six is more than 0.9?
(a) P(X ≥ 1) = 1 − P(0) = 1 − (0.95)^{10} = 1 − 0.5987 = **0.4013**.
(b) 1 − (5/6)^{n} > 0.9 ⇒ (5/6)^{n} < 0.1 ⇒ n > log 0.1/log(5/6) = 12.63, so **n = 13 throws**.
:::

:::note Example 11 (finding n and p)
The mean and variance of a binomial distribution are 4 and 3. Find n, p and P(X ≥ 1).
npq/np = q = 3/4 ⇒ p = 1/4; np = 4 ⇒ **n = 16**.
P(X ≥ 1) = 1 − (3/4)^{16} = 1 − 0.0100 = **0.9900**.
:::

:::note Example 12 (fitting a binomial distribution)
Four coins were tossed 100 times, and the number of heads was recorded: 0 heads 5 times, 1 head 29 times, 2 heads 36 times, 3 heads 25 times, 4 heads 5 times. Fit a binomial distribution.
Mean of the data = (0 × 5 + 1 × 29 + 2 × 36 + 3 × 25 + 4 × 5)/100 = 196/100 = 1.96 = np ⇒ p = 1.96/4 = 0.49, q = 0.51.
Expected frequencies 100 × ^{4}C_{x}(0.49)^{x}(0.51)^{4−x} for x = 0 to 4: **6.8, 26.0, 37.5, 24.0, 5.8**, close to the observed 5, 29, 36, 25, 5.
:::

# 5.5 Poisson Distribution

The **Poisson distribution** is the limiting case of the binomial distribution when **n is very large, p is very small and np = m remains finite**. It describes the number of **rare events** in a fixed interval of time or space:

**P(X = x) = e^{−m} m^{x}/x!,  x = 0, 1, 2, ...**

The single parameter m (often written λ) is the **mean number of occurrences** in the interval. **Examples:** number of defects per kilometre of cable, number of lightning strokes on a line per year, number of power failures per month, number of electrons emitted by a cathode in a short time. The probabilities satisfy the **recurrence** P(x + 1) = [m/(x + 1)] P(x).

## 5.5.1 Poisson distribution as a limit of the binomial

In the binomial distribution put p = m/n and let n → ∞ with m fixed:
P(x) = [n(n − 1)...(n − x + 1)/x!] (m/n)^{x} (1 − m/n)^{n − x} = (m^{x}/x!) × [1 (1 − 1/n)(1 − 2/n)...(1 − (x − 1)/n)] × (1 − m/n)^{n} × (1 − m/n)^{−x}.
As n → ∞, the product in square brackets → 1, (1 − m/n)^{−x} → 1 and (1 − m/n)^{n} → e^{−m}. Hence **P(x) = e^{−m}m^{x}/x!**, the Poisson law. In practice the approximation is good when n ≥ 20 and p ≤ 0.05.

**For the Poisson distribution, mean = variance = m and SD = √m.**

:::fig Poisson probabilities for the means 1 and 4
type: draw
size: 460 104
arrow 34 19.6 188 19.6 navy
arrow 40 15.6 40 97.6 navy
text 186 8 "x" right size=7.2
text 45 92 "P(x)" left size=7.2
line 50 19.6 50 74.8 navy
circle 50 74.8 1.8 thin fill=blue
text 50 7 "0" center size=6.4
line 67 19.6 67 74.8 navy
circle 67 74.8 1.8 thin fill=blue
text 67 7 "1" center size=6.4
line 84 19.6 84 47.2 navy
circle 84 47.2 1.8 thin fill=blue
text 84 7 "2" center size=6.4
line 101 19.6 101 28.8 navy
circle 101 28.8 1.8 thin fill=blue
text 101 7 "3" center size=6.4
line 118 19.6 118 21.9 navy
circle 118 21.9 1.8 thin fill=blue
text 118 7 "4" center size=6.4
line 135 19.6 135 20.1 navy
circle 135 20.1 1.8 thin fill=blue
text 135 7 "5" center size=6.4
line 152 19.6 152 19.7 navy
circle 152 19.7 1.8 thin fill=blue
text 152 7 "6" center size=6.4
line 169 19.6 169 19.6 navy
circle 169 19.6 1.8 thin fill=blue
text 169 7 "7" center size=6.4
text 124 83 "m = 1" center bold size=7
arrow 249 19.6 432 19.6 navy
arrow 255 15.6 255 97.6 navy
text 430 8 "x" right size=7.2
text 260 92 "P(x)" left size=7.2
line 265 19.6 265 23.8 red
circle 265 23.8 1.8 thin fill=pink
text 265 7 "0" center size=6.4
line 280 19.6 280 36.5 red
circle 280 36.5 1.8 thin fill=pink
text 280 7 "1" center size=6.4
line 295 19.6 295 53.3 red
circle 295 53.3 1.8 thin fill=pink
text 295 7 "2" center size=6.4
line 310 19.6 310 64.5 red
circle 310 64.5 1.8 thin fill=pink
text 310 7 "3" center size=6.4
line 325 19.6 325 64.5 red
circle 325 64.5 1.8 thin fill=pink
text 325 7 "4" center size=6.4
line 340 19.6 340 55.5 red
circle 340 55.5 1.8 thin fill=pink
text 340 7 "5" center size=6.4
line 355 19.6 355 43.6 red
circle 355 43.6 1.8 thin fill=pink
text 355 7 "6" center size=6.4
line 370 19.6 370 33.3 red
circle 370 33.3 1.8 thin fill=pink
text 370 7 "7" center size=6.4
line 385 19.6 385 26.4 red
circle 385 26.4 1.8 thin fill=pink
text 385 7 "8" center size=6.4
line 400 19.6 400 22.6 red
circle 400 22.6 1.8 thin fill=pink
text 400 7 "9" center size=6.4
line 415 19.6 415 20.8 red
circle 415 20.8 1.8 thin fill=pink
text 415 7 "10" center size=6.4
text 353.5 83 "      m = 4" center bold size=7
:::

:::note Example 13 (Poisson approximation to binomial)
2% of the insulators made in a factory are defective. Find the probability that a box of 100 insulators contains (a) no defective insulator (b) at most 2 defective insulators.
m = np = 100 × 0.02 = 2.
(a) P(0) = e^{−2} = **0.1353**.
(b) P(1) = 2e^{−2} = 0.2707, P(2) = (4/2)e^{−2} = 0.2707. P(X ≤ 2) = 0.1353 + 0.2707 + 0.2707 = **0.6767**.
:::

:::note Example 14 (finding the mean from a relation)
If X is a Poisson variate such that P(X = 2) = 9P(X = 4) + 90P(X = 6), find the mean of X.
e^{−m}m^{2}/2 = 9e^{−m}m^{4}/24 + 90e^{−m}m^{6}/720 ⇒ 1/2 = 3m^{2}/8 + m^{4}/8 ⇒ m^{4} + 3m^{2} − 4 = 0 ⇒ (m^{2} + 4)(m^{2} − 1) = 0.
Since m^{2} > 0, m^{2} = 1, so the mean **m = 1** (and the variance is also 1).
:::

:::note Example 15 (tripping of a circuit breaker)
A circuit breaker trips on average 3 times a month. Find the probability that in a given month it trips (a) exactly 5 times (b) at least once.
(a) P(5) = e^{−3} 3^{5}/5! = 0.04979 × 243/120 = **0.1008**.
(b) P(X ≥ 1) = 1 − P(0) = 1 − e^{−3} = 1 − 0.0498 = **0.9502**.
:::

### Example 16: Fitting a Poisson distribution to power failures

**Question.** The number of power failures a day in a town was noted for 100 days. Fit a Poisson distribution.

| Failures x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Days f | 24 | 30 | 28 | 12 | 6 |

**Solution.** Mean m = Σfx/Σf = (0 + 30 + 56 + 36 + 24)/100 = **1.46**, and e^{−1.46} = 0.2322.

Expected number of days = 100 e^{−1.46}(1.46)^{x}/x!. With the recurrence P(x + 1) = [m/(x + 1)]P(x):

| x | 0 | 1 | 2 | 3 | 4 or more |
|---|---|---|---|---|---|
| Expected days | 23.2 | 33.9 | 24.8 | 12.0 | 6.1 |

The last value is 100 minus the sum of the others. The expected values are close to the observed ones. The chi-square test at the end of this module checks how good the fit is.

| Feature | Binomial | Poisson |
|---|---|---|
| Parameters | n, p | m |
| Values of X | 0, 1, ..., n (finite) | 0, 1, 2, ... (infinite) |
| Mean | np | m |
| Variance | npq (< mean) | m (= mean) |
| Used when | Fixed n, moderate p | Large n, small p, rare events in time/space |

# 5.6 Exponential Distribution

A continuous random variable X has an **exponential distribution** with parameter λ > 0 if

**f(x) = λ e^{−λx} for x ≥ 0, and 0 for x < 0.**

It models the **waiting time between events** that occur randomly at a constant average rate λ (a Poisson process): the life of an electronic component, the time between two faults on a line, the time until the next failure of a machine.

- **cdf:** F(x) = P(X ≤ x) = 1 − e^{−λx}; so **P(X > x) = e^{−λx}**.
- **Mean = 1/λ**, **variance = 1/λ^{2}**, SD = 1/λ. (Mean: ∫_{0}^{∞} xλe^{−λx} dx = 1/λ; E(X^{2}) = 2/λ^{2}.)
- **Memoryless property:** P(X > s + t | X > s) = P(X > t). An item that has already lasted s hours is "as good as new": the remaining life has the same distribution. The exponential is the only continuous distribution with this property.

:::note Example 17 (component life)
The life of an electronic component is exponentially distributed with mean 1000 hours. Find the probability that a component lasts (a) more than 1200 hours (b) between 800 and 1200 hours. (c) If it has already worked 500 hours, what is the probability that it works at least 1200 hours more?
λ = 1/1000.
(a) P(X > 1200) = e^{−1.2} = **0.3012**.
(b) P(800 < X < 1200) = e^{−0.8} − e^{−1.2} = 0.4493 − 0.3012 = **0.1481**.
(c) By the memoryless property, P(X > 1700 | X > 500) = P(X > 1200) = **0.3012**.
:::

:::note Example 18 (time between faults)
The faults on a distribution line form a Poisson process with an average rate of 3 faults a year. Find the mean time between faults and the probability that the next fault comes within 2 months.
The time T between faults is exponential with λ = 3 per year, so the mean time = 1/3 year = **4 months**.
P(T < 2 months) = P(T < 1/6 year) = 1 − e^{−3/6} = 1 − e^{−0.5} = **0.3935**.
:::

### Example 19: Mean and variance of the exponential distribution

**Question.** Find the mean and the variance of the density f(x) = λe^{−λx}, x ≥ 0, by integration.

**Solution.** μ = ∫_{0}^{∞} xλe^{−λx} dx = [−xe^{−λx}]_{0}^{∞} + ∫_{0}^{∞} e^{−λx} dx = 0 + 1/λ = **1/λ**

E(X^{2}) = ∫_{0}^{∞} x^{2}λe^{−λx} dx = [−x^{2}e^{−λx}]_{0}^{∞} + 2∫_{0}^{∞} xe^{−λx} dx = 2/λ^{2}

σ^{2} = 2/λ^{2} − 1/λ^{2} = **1/λ^{2}**

# 5.7 Normal Distribution

The **normal (Gaussian) distribution** is the most important continuous distribution. A continuous random variable X is normal with mean μ and standard deviation σ if its pdf is

**f(x) = [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})],  −∞ < x < ∞**

Notation: X ~ N(μ, σ^{2}). It describes measurement errors, heights and weights, marks of large groups, noise in signals, and (by the central limit theorem) sums and averages of many random effects.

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
text 90 24 "68.27%" center bold size=6.4
text 80 62 "total area = 1" center size=6.2
:::

## 5.7.1 The standard normal variate

Every normal distribution is converted to the **standard normal distribution** N(0, 1) by the substitution **z = (x − μ)/σ**. Its pdf is φ(z) = (1/√(2π)) exp(−z^{2}/2). Probabilities are read from the **normal table**, which gives the area from 0 to z, often written Φ(z):

| z | 0.5 | 1.0 | 1.5 | 1.645 | 1.96 | 2.0 | 2.5 | 2.58 | 3.0 |
|---|---|---|---|---|---|---|---|---|---|
| Area 0 to z | 0.1915 | 0.3413 | 0.4332 | 0.4500 | 0.4750 | 0.4772 | 0.4938 | 0.4951 | 0.4987 |

Because of symmetry, the area from −z to 0 equals the area from 0 to z, and each half of the curve has area 0.5.

### Example 20: Resistors within the tolerance

**Question.** The resistances made by a machine are normally distributed with the mean 100 Ω and the SD 2 Ω. Resistors outside 97 Ω to 104 Ω are rejected. Find the percentage of rejected resistors.

**Solution.** z_{1} = (97 − 100)/2 = −1.5 and z_{2} = (104 − 100)/2 = 2

P(97 < X < 104) = P(−1.5 < Z < 2) = 0.4332 + 0.4772 = 0.9104

Rejected: 1 − 0.9104 = 0.0896 = **8.96%**

:::note Example 21 (life of bulbs)
In a test on 2000 electric bulbs, the life was found to be normally distributed with mean 2040 hours and SD 60 hours. Estimate the number of bulbs likely to burn for (a) more than 2150 hours (b) less than 1950 hours (c) between 1920 and 2160 hours.
(a) z = (2150 − 2040)/60 = 1.83; P(Z > 1.83) = 0.5 − 0.4664 = 0.0336; number = 2000 × 0.0336 ≈ **67 bulbs**.
(b) z = (1950 − 2040)/60 = −1.5; P(Z < −1.5) = 0.5 − 0.4332 = 0.0668; number ≈ **134 bulbs**.
(c) z = −2 and 2; P = 2 × 0.4772 = 0.9544; number ≈ **1909 bulbs**.
:::

:::note Example 22 (finding the mean and SD from percentages)
In a normal distribution, 31% of the items are under 45 and 8% are over 64. Find the mean and standard deviation.
Area between μ and 45 = 0.5 − 0.31 = 0.19 ⇒ z_{1} = −0.50 (from the table); area between μ and 64 = 0.5 − 0.08 = 0.42 ⇒ z_{2} = 1.40.
(45 − μ)/σ = −0.5 and (64 − μ)/σ = 1.4. Subtracting: 19/σ = 1.9 ⇒ **σ = 10**, and μ = 45 + 0.5 × 10 = **50**. (With exact z values, σ = 9.995 and μ = 49.96.)
:::

:::note Example 23 (the 95% rule)
Find P(−1.96 < Z < 1.96) for the standard normal variate.
P = 2 × 0.4750 = **0.95**. So 95% of a normal population lies within μ ± 1.96σ; this fact is used for the 95% confidence limits.
:::

# 5.8 Introduction to Sampling Theory

**Statistical inference** is the process of **drawing conclusions about a population from a sample** taken from it. Studying every member of a population (all the lamps a factory makes, every meter in a city) is usually impossible or too costly, so we study a sample and generalise, with a known risk of error.

## 5.8.1 Basic terms

| Term | Meaning | Example |
|---|---|---|
| **Population (universe)** | The entire group under study | All energy meters of a city |
| **Sample** | A part of the population actually examined | 400 meters selected at random |
| **Parameter** | A constant describing the population (usually unknown) | Population mean μ, SD σ, proportion P |
| **Statistic** | A quantity computed from the sample | Sample mean x̄, sample SD s, sample proportion p |
| **Random sampling** | Every member has an equal chance of being selected | Selecting serial numbers by lot |
| **Sample size n** | Number of items in the sample | **Large sample: n > 30**; small sample: n ≤ 30 |

**Two main problems of inference:** (1) **estimation** of unknown parameters (point estimates and **confidence intervals**); (2) **testing of hypotheses** (deciding whether a claim about the population is supported by the sample).

# 5.9 Sampling Distribution and Standard Error

If we draw all possible samples of size n from a population and compute a statistic (such as the mean) for each, the values form a distribution called the **sampling distribution** of that statistic.

The **standard deviation of the sampling distribution of a statistic** is called its **standard error (SE)**. It measures how much the statistic varies from sample to sample, and so how precise it is as an estimate.

| Statistic | Standard error |
|---|---|
| Sample mean x̄ | σ/√n (use s/√n if σ is unknown and n is large) |
| Number of successes in n trials | √(npq) |
| Sample proportion p | √(PQ/n), Q = 1 − P |
| Difference of two means x̄_{1} − x̄_{2} | √(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) |
| Difference of two proportions p_{1} − p_{2} | √(PQ(1/n_{1} + 1/n_{2})) |

**Uses of the standard error:** (1) to test hypotheses (the test statistic is z = difference/SE); (2) to find confidence limits for parameters; (3) to measure the reliability of a sample: the reciprocal of SE is called the **precision**. SE decreases as n increases: to halve the SE, the sample size must be quadrupled.

:::note Example 24 (a sampling distribution)
A population consists of the four numbers 2, 4, 6, 8. Consider all samples of size 2 drawn with replacement. Find the sampling distribution of the mean and verify that its mean is μ and its standard error is σ/√n.
μ = 5 and σ^{2} = (9 + 1 + 1 + 9)/4 = 5. There are 4^{2} = 16 samples; their means are distributed as:

| x̄ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Frequency | 1 | 2 | 3 | 4 | 3 | 2 | 1 |

Mean of the sample means = 80/16 = **5 = μ**. Variance of the sample means = 2.5 = σ^{2}/n = 5/2, so the **SE = √2.5 = 1.581 = σ/√n**.
(Without replacement, the 6 samples give means 3, 4, 5, 5, 6, 7 with variance 5/3 = (σ^{2}/n)(N − n)/(N − 1): the finite population correction.)
:::

For large samples, by the **central limit theorem**, most statistics are approximately **normally distributed**, so the standard normal table can be used.

:::fig A skewed population: the means become normal and lie closer together when n grows
type: draw
size: 460 111.6
arrow 89 19.6 385 19.6 navy
arrow 95 15.6 95 105.6 navy
text 383 8 "x" right size=7.2
pline 95.0 55.6 97.3 54.7 99.6 53.9 101.9 53.1 104.2 52.3 106.5 51.5 108.8 50.7 111.1 50 113.4 49.3 115.7 48.6 118.0 47.9 120.3 47.2 122.5 46.5 124.8 45.9 127.1 45.3 129.4 44.7 131.7 44.1 134.0 43.5 136.3 42.9 138.6 42.3 140.9 41.8 143.2 41.3 145.5 40.8 147.8 40.2 150.1 39.8 152.4 39.3 154.7 38.8 157.0 38.3 159.3 37.9 161.6 37.5 163.9 37 166.2 36.6 168.5 36.2 170.8 35.8 173.1 35.4 175.4 35.1 177.6 34.7 179.9 34.3 182.2 34 184.5 33.6 186.8 33.3 189.1 33 191.4 32.6 193.7 32.3 196.0 32 198.3 31.7 200.6 31.4 202.9 31.2 205.2 30.9 207.5 30.6 209.8 30.4 212.1 30.1 214.4 29.8 216.7 29.6 219.0 29.4 221.3 29.1 223.6 28.9 225.9 28.7 228.2 28.5 230.5 28.3 232.8 28 235.0 27.8 237.3 27.6 239.6 27.5 241.9 27.3 244.2 27.1 246.5 26.9 248.8 26.7 251.1 26.6 253.4 26.4 255.7 26.2 258.0 26.1 260.3 25.9 262.6 25.8 264.9 25.6 267.2 25.5 269.5 25.3 271.8 25.2 274.1 25.1 276.4 24.9 278.7 24.8 281.0 24.7 283.3 24.6 285.6 24.4 287.9 24.3 290.1 24.2 292.4 24.1 294.7 24 297.0 23.9 299.3 23.8 301.6 23.7 303.9 23.6 306.2 23.5 308.5 23.4 310.8 23.3 313.1 23.2 315.4 23.1 317.7 23.1 320.0 23 322.3 22.9 324.6 22.8 326.9 22.7 329.2 22.7 331.5 22.6 333.8 22.5 336.1 22.4 338.4 22.4 340.7 22.3 342.9 22.2 345.2 22.2 347.5 22.1 349.8 22.1 352.1 22 354.4 21.9 356.7 21.9 359.0 21.8 361.3 21.8 363.6 21.7 365.9 21.7 368.2 21.6 370.5 21.6 navy
pline 95.0 19.6 97.3 19.6 99.6 19.7 101.9 20 104.2 20.5 106.5 21.3 108.8 22.2 111.1 23.4 113.4 24.7 115.7 26.2 118.0 27.8 120.3 29.6 122.5 31.3 124.8 33.2 127.1 35 129.4 36.8 131.7 38.5 134.0 40.2 136.3 41.8 138.6 43.3 140.9 44.7 143.2 46 145.5 47.1 147.8 48.2 150.1 49.1 152.4 49.8 154.7 50.5 157.0 51 159.3 51.4 161.6 51.6 163.9 51.8 166.2 51.9 168.5 51.8 170.8 51.7 173.1 51.4 175.4 51.1 177.6 50.8 179.9 50.3 182.2 49.8 184.5 49.2 186.8 48.6 189.1 48 191.4 47.3 193.7 46.6 196.0 45.9 198.3 45.1 200.6 44.3 202.9 43.5 205.2 42.8 207.5 42 209.8 41.2 212.1 40.4 214.4 39.6 216.7 38.8 219.0 38.1 221.3 37.3 223.6 36.6 225.9 35.8 228.2 35.1 230.5 34.4 232.8 33.8 235.0 33.1 237.3 32.5 239.6 31.9 241.9 31.3 244.2 30.7 246.5 30.2 248.8 29.6 251.1 29.1 253.4 28.6 255.7 28.2 258.0 27.7 260.3 27.3 262.6 26.9 264.9 26.5 267.2 26.1 269.5 25.7 271.8 25.4 274.1 25.1 276.4 24.8 278.7 24.5 281.0 24.2 283.3 23.9 285.6 23.7 287.9 23.4 290.1 23.2 292.4 23 294.7 22.8 297.0 22.6 299.3 22.4 301.6 22.2 303.9 22.1 306.2 21.9 308.5 21.8 310.8 21.6 313.1 21.5 315.4 21.4 317.7 21.3 320.0 21.2 322.3 21.1 324.6 21 326.9 20.9 329.2 20.8 331.5 20.7 333.8 20.6 336.1 20.6 338.4 20.5 340.7 20.5 342.9 20.4 345.2 20.3 347.5 20.3 349.8 20.2 352.1 20.2 354.4 20.2 356.7 20.1 359.0 20.1 361.3 20.1 363.6 20 365.9 20 368.2 20 370.5 19.9 blue
pline 95.0 19.6 97.3 19.6 99.6 19.6 101.9 19.6 104.2 19.6 106.5 19.6 108.8 19.6 111.1 19.6 113.4 19.6 115.7 19.6 118.0 19.6 120.3 19.6 122.5 19.6 124.8 19.6 127.1 19.6 129.4 19.6 131.7 19.6 134.0 19.7 136.3 19.8 138.6 20 140.9 20.4 143.2 21 145.5 21.9 147.8 23.2 150.1 25.1 152.4 27.5 154.7 30.7 157.0 34.7 159.3 39.3 161.6 44.6 163.9 50.4 166.2 56.6 168.5 62.9 170.8 69.1 173.1 75 175.4 80.3 177.6 84.9 179.9 88.4 182.2 91 184.5 92.3 186.8 92.6 189.1 91.8 191.4 89.9 193.7 87.2 196.0 83.7 198.3 79.7 200.6 75.3 202.9 70.6 205.2 65.8 207.5 61 209.8 56.4 212.1 51.9 214.4 47.7 216.7 43.9 219.0 40.4 221.3 37.3 223.6 34.5 225.9 32 228.2 29.9 230.5 28.1 232.8 26.5 235.0 25.2 237.3 24.2 239.6 23.3 241.9 22.5 244.2 21.9 246.5 21.4 248.8 21 251.1 20.7 253.4 20.5 255.7 20.3 258.0 20.1 260.3 20 262.6 19.9 264.9 19.8 267.2 19.8 269.5 19.7 271.8 19.7 274.1 19.7 276.4 19.7 278.7 19.6 281.0 19.6 283.3 19.6 285.6 19.6 287.9 19.6 290.1 19.6 292.4 19.6 294.7 19.6 297.0 19.6 299.3 19.6 301.6 19.6 303.9 19.6 306.2 19.6 308.5 19.6 310.8 19.6 313.1 19.6 315.4 19.6 317.7 19.6 320.0 19.6 322.3 19.6 324.6 19.6 326.9 19.6 329.2 19.6 331.5 19.6 333.8 19.6 336.1 19.6 338.4 19.6 340.7 19.6 342.9 19.6 345.2 19.6 347.5 19.6 349.8 19.6 352.1 19.6 354.4 19.6 356.7 19.6 359.0 19.6 361.3 19.6 363.6 19.6 365.9 19.6 368.2 19.6 370.5 19.6 red
line 190 19.6 190 99.6 dash
text 190 7 "mean" center size=6.8
text 205.2 83 "means of samples with n = 25" left size=7
text 229.9 41 "means of samples with n = 4" left size=7
text 289.8 26 "population" left size=7
:::

# 5.10 Testing of Hypothesis, Type I and Type II Errors

## 5.10.1 Null and alternative hypotheses

A **statistical hypothesis** is an assumption about a population parameter, which may or may not be true.

- **Null hypothesis H_{0}:** the hypothesis of **no difference**, tested for possible rejection: "the coin is unbiased", "the new lamp lasts no longer than the old one", "μ = 50".
- **Alternative hypothesis H_{1}:** what we accept if H_{0} is rejected. It may be **two-sided** (μ ≠ 50) or **one-sided** (μ > 50 or μ < 50).

## 5.10.2 Errors in testing

| Decision | H_{0} true | H_{0} false |
|---|---|---|
| Accept H_{0} | Correct decision | **Type II error** (probability β) |
| Reject H_{0} | **Type I error** (probability α) | Correct decision (power = 1 − β) |

- **Type I error:** rejecting H_{0} when it is true (a producer's risk: rejecting a good lot). Its probability is the **level of significance α**.
- **Type II error:** accepting H_{0} when it is false (a consumer's risk: accepting a bad lot).
- For a fixed sample size, decreasing α increases β; both can be reduced only by increasing n.

:::note Example 25 (Type I error, Type II error and power)
To test H_{0}: μ = 50 against H_{1}: μ = 52, a sample of 36 items is taken from a population with σ = 6, and H_{0} is rejected if x̄ > 51.645. Find α, β and the power of the test.
SE = 6/√36 = 1. α = P(x̄ > 51.645 | μ = 50) = P(Z > 1.645) = **0.05**.
β = P(x̄ ≤ 51.645 | μ = 52) = P(Z ≤ −0.355) = **0.3613**; power = 1 − β = **0.6387**. A larger sample would reduce the SE and so reduce β.
:::

## 5.10.3 Level of significance, critical region and one- and two-tailed tests

- The **level of significance α** is the maximum probability of a Type I error that we are willing to accept; usually **5% (0.05)** or **1% (0.01)**.
- The **critical region (rejection region)** is the set of values of the test statistic for which H_{0} is rejected; its area is α. The boundary values are the **critical values**.
- In a **two-tailed test** (H_{1}: μ ≠ μ_{0}), the critical region is split between both tails (α/2 in each). In a **one-tailed test** (H_{1}: μ > μ_{0}, right-tailed; or μ < μ_{0}, left-tailed), it lies entirely in one tail.

| Level of significance | Two-tailed critical value \|z\| | One-tailed critical value |
|---|---|---|
| 5% (0.05) | 1.96 | 1.645 |
| 1% (0.01) | 2.58 | 2.33 |
| 0.27% | 3.00 | 2.78 |

:::fig Critical regions at the 5% level (shaded)
type: draw
size: 460 96
poly 19 20.6 19 20.8 19.6 20.9 20.1 20.9 20.7 20.9 21.2 20.9 21.8 21 22.3 21 22.9 21 23.4 21.1 24 21.1 24.5 21.2 25.1 21.2 25.6 21.3 26.2 21.3 26.7 21.4 27.3 21.5 27.8 21.5 28.4 21.6 28.9 21.7 29.5 21.8 30 21.9 30.6 22 31.1 22.1 31.7 22.2 32.2 22.3 32.8 22.5 33.3 22.6 33.9 22.7 34.4 22.9 35 23.1 35.5 23.2 36.1 23.4 36.7 23.6 37.2 23.8 37.8 24 38.3 24.3 38.9 24.5 39.4 24.8 40 25 40.5 25.3 41.1 25.6 41.6 25.9 42.2 26.3 42.7 26.6 43.3 27 43.8 27.3 44.4 27.7 44.9 28.1 45.5 28.5 46 29 46.6 29.5 47.1 29.9 47.7 30.4 48.2 30.9 48.8 31.5 49.3 32 49.9 32.6 50.4 33.2 51 33.8 51.5 34.4 52.1 35.1 52.1 20.6 thin fill=pink
line 15 20.6 155 20.6 navy
pline 17.0 20.8 18.1 20.8 19.3 20.9 20.4 20.9 21.5 21 22.7 21 23.8 21.1 24.9 21.2 26.1 21.3 27.2 21.5 28.3 21.6 29.5 21.8 30.6 22 31.7 22.2 32.9 22.5 34.0 22.8 35.1 23.1 36.3 23.5 37.4 23.9 38.5 24.4 39.7 24.9 40.8 25.5 41.9 26.1 43.1 26.8 44.2 27.6 45.3 28.4 46.5 29.4 47.6 30.3 48.7 31.4 49.9 32.6 51.0 33.8 52.1 35.1 53.3 36.5 54.4 38 55.5 39.5 56.7 41.1 57.8 42.8 58.9 44.6 60.1 46.3 61.2 48.2 62.3 50.1 63.5 52 64.6 53.9 65.7 55.8 66.9 57.7 68.0 59.6 69.1 61.5 70.3 63.3 71.4 65 72.5 66.7 73.7 68.3 74.8 69.8 75.9 71.1 77.1 72.4 78.2 73.5 79.3 74.4 80.5 75.2 81.6 75.8 82.7 76.2 83.9 76.5 85.0 76.6 86.1 76.5 87.3 76.2 88.4 75.8 89.5 75.2 90.7 74.4 91.8 73.5 92.9 72.4 94.1 71.1 95.2 69.8 96.3 68.3 97.5 66.7 98.6 65 99.7 63.3 100.9 61.5 102.0 59.6 103.1 57.7 104.3 55.8 105.4 53.9 106.5 52 107.7 50.1 108.8 48.2 109.9 46.3 111.1 44.6 112.2 42.8 113.3 41.1 114.5 39.5 115.6 38 116.7 36.5 117.9 35.1 119.0 33.8 120.1 32.6 121.3 31.4 122.4 30.3 123.5 29.4 124.7 28.4 125.8 27.6 126.9 26.8 128.1 26.1 129.2 25.5 130.3 24.9 131.5 24.4 132.6 23.9 133.7 23.5 134.9 23.1 136.0 22.8 137.1 22.5 138.3 22.2 139.4 22 140.5 21.8 141.7 21.6 142.8 21.5 143.9 21.3 145.1 21.2 146.2 21.1 147.3 21 148.5 21 149.6 20.9 150.7 20.9 151.9 20.8 153.0 20.8 red
text 85 84 "left-tailed" center bold size=7.2
text 85 36 "accept" center size=6.8
text 52.1 7 "−1.645" center size=6.6
text 32.1 30 "5%" center size=6.6
poly 174 20.6 174 20.8 174.4 20.9 174.9 20.9 175.3 20.9 175.8 20.9 176.2 20.9 176.7 21 177.1 21 177.6 21 178 21.1 178.5 21.1 178.9 21.1 179.4 21.2 179.8 21.2 180.3 21.2 180.7 21.3 181.1 21.3 181.6 21.4 182 21.4 182.5 21.5 182.9 21.6 183.4 21.6 183.8 21.7 184.3 21.8 184.7 21.8 185.2 21.9 185.6 22 186.1 22.1 186.5 22.2 187 22.3 187.4 22.4 187.8 22.5 188.3 22.6 188.7 22.7 189.2 22.8 189.6 22.9 190.1 23.1 190.5 23.2 191 23.4 191.4 23.5 191.9 23.7 192.3 23.9 192.8 24 193.2 24.2 193.7 24.4 194.1 24.6 194.5 24.8 195 25.1 195.4 25.3 195.9 25.5 196.3 25.8 196.8 26 197.2 26.3 197.7 26.6 198.1 26.9 198.6 27.1 199 27.5 199.5 27.8 199.9 28.1 200.4 28.5 200.8 28.8 200.8 20.6 thin fill=pink
poly 279.2 20.6 279.2 28.8 279.6 28.5 280.1 28.1 280.5 27.8 281 27.5 281.4 27.1 281.9 26.9 282.3 26.6 282.8 26.3 283.2 26 283.7 25.8 284.1 25.5 284.6 25.3 285 25.1 285.5 24.8 285.9 24.6 286.3 24.4 286.8 24.2 287.2 24 287.7 23.9 288.1 23.7 288.6 23.5 289 23.4 289.5 23.2 289.9 23.1 290.4 22.9 290.8 22.8 291.3 22.7 291.7 22.6 292.2 22.5 292.6 22.4 293 22.3 293.5 22.2 293.9 22.1 294.4 22 294.8 21.9 295.3 21.8 295.7 21.8 296.2 21.7 296.6 21.6 297.1 21.6 297.5 21.5 298 21.4 298.4 21.4 298.9 21.3 299.3 21.3 299.7 21.2 300.2 21.2 300.6 21.2 301.1 21.1 301.5 21.1 302 21.1 302.4 21 302.9 21 303.3 21 303.8 20.9 304.2 20.9 304.7 20.9 305.1 20.9 305.6 20.9 306 20.8 306 20.6 thin fill=pink
line 170 20.6 310 20.6 navy
pline 172.0 20.8 173.1 20.8 174.3 20.9 175.4 20.9 176.5 21 177.7 21 178.8 21.1 179.9 21.2 181.1 21.3 182.2 21.5 183.3 21.6 184.5 21.8 185.6 22 186.7 22.2 187.9 22.5 189.0 22.8 190.1 23.1 191.3 23.5 192.4 23.9 193.5 24.4 194.7 24.9 195.8 25.5 196.9 26.1 198.1 26.8 199.2 27.6 200.3 28.4 201.5 29.4 202.6 30.3 203.7 31.4 204.9 32.6 206.0 33.8 207.1 35.1 208.3 36.5 209.4 38 210.5 39.5 211.7 41.1 212.8 42.8 213.9 44.6 215.1 46.3 216.2 48.2 217.3 50.1 218.5 52 219.6 53.9 220.7 55.8 221.9 57.7 223.0 59.6 224.1 61.5 225.3 63.3 226.4 65 227.5 66.7 228.7 68.3 229.8 69.8 230.9 71.1 232.1 72.4 233.2 73.5 234.3 74.4 235.5 75.2 236.6 75.8 237.7 76.2 238.9 76.5 240.0 76.6 241.1 76.5 242.3 76.2 243.4 75.8 244.5 75.2 245.7 74.4 246.8 73.5 247.9 72.4 249.1 71.1 250.2 69.8 251.3 68.3 252.5 66.7 253.6 65 254.7 63.3 255.9 61.5 257.0 59.6 258.1 57.7 259.3 55.8 260.4 53.9 261.5 52 262.7 50.1 263.8 48.2 264.9 46.3 266.1 44.6 267.2 42.8 268.3 41.1 269.5 39.5 270.6 38 271.7 36.5 272.9 35.1 274.0 33.8 275.1 32.6 276.3 31.4 277.4 30.3 278.5 29.4 279.7 28.4 280.8 27.6 281.9 26.8 283.1 26.1 284.2 25.5 285.3 24.9 286.5 24.4 287.6 23.9 288.7 23.5 289.9 23.1 291.0 22.8 292.1 22.5 293.3 22.2 294.4 22 295.5 21.8 296.7 21.6 297.8 21.5 298.9 21.3 300.1 21.2 301.2 21.1 302.3 21 303.5 21 304.6 20.9 305.7 20.9 306.9 20.8 308.0 20.8 red
text 240 84 "two-tailed" center bold size=7.2
text 240 36 "accept" center size=6.8
text 200.8 7 "−1.96" center size=6.6
text 180.8 30 "2.5%" center size=6.6
text 279.2 7 "1.96" center size=6.6
text 299.2 30 "2.5%" center size=6.6
poly 427.9 20.6 427.9 35.1 428.5 34.4 429 33.8 429.6 33.2 430.1 32.6 430.7 32 431.2 31.5 431.8 30.9 432.3 30.4 432.9 29.9 433.4 29.5 434 29 434.5 28.5 435.1 28.1 435.6 27.7 436.2 27.3 436.7 27 437.3 26.6 437.8 26.3 438.4 25.9 438.9 25.6 439.5 25.3 440 25 440.6 24.8 441.1 24.5 441.7 24.3 442.2 24 442.8 23.8 443.3 23.6 443.9 23.4 444.4 23.2 445 23.1 445.6 22.9 446.1 22.7 446.7 22.6 447.2 22.5 447.8 22.3 448.3 22.2 448.9 22.1 449.4 22 450 21.9 450.5 21.8 451.1 21.7 451.6 21.6 452.2 21.5 452.7 21.5 453.3 21.4 453.8 21.3 454.4 21.3 454.9 21.2 455.5 21.2 456 21.1 456.6 21.1 457.1 21 457.7 21 458.2 21 458.8 20.9 459.3 20.9 459.9 20.9 460.4 20.9 461 20.8 461 20.6 thin fill=pink
line 325 20.6 465 20.6 navy
pline 327.0 20.8 328.1 20.8 329.3 20.9 330.4 20.9 331.5 21 332.7 21 333.8 21.1 334.9 21.2 336.1 21.3 337.2 21.5 338.3 21.6 339.5 21.8 340.6 22 341.7 22.2 342.9 22.5 344.0 22.8 345.1 23.1 346.3 23.5 347.4 23.9 348.5 24.4 349.7 24.9 350.8 25.5 351.9 26.1 353.1 26.8 354.2 27.6 355.3 28.4 356.5 29.4 357.6 30.3 358.7 31.4 359.9 32.6 361.0 33.8 362.1 35.1 363.3 36.5 364.4 38 365.5 39.5 366.7 41.1 367.8 42.8 368.9 44.6 370.1 46.3 371.2 48.2 372.3 50.1 373.5 52 374.6 53.9 375.7 55.8 376.9 57.7 378.0 59.6 379.1 61.5 380.3 63.3 381.4 65 382.5 66.7 383.7 68.3 384.8 69.8 385.9 71.1 387.1 72.4 388.2 73.5 389.3 74.4 390.5 75.2 391.6 75.8 392.7 76.2 393.9 76.5 395.0 76.6 396.1 76.5 397.3 76.2 398.4 75.8 399.5 75.2 400.7 74.4 401.8 73.5 402.9 72.4 404.1 71.1 405.2 69.8 406.3 68.3 407.5 66.7 408.6 65 409.7 63.3 410.9 61.5 412.0 59.6 413.1 57.7 414.3 55.8 415.4 53.9 416.5 52 417.7 50.1 418.8 48.2 419.9 46.3 421.1 44.6 422.2 42.8 423.3 41.1 424.5 39.5 425.6 38 426.7 36.5 427.9 35.1 429.0 33.8 430.1 32.6 431.3 31.4 432.4 30.3 433.5 29.4 434.7 28.4 435.8 27.6 436.9 26.8 438.1 26.1 439.2 25.5 440.3 24.9 441.5 24.4 442.6 23.9 443.7 23.5 444.9 23.1 446.0 22.8 447.1 22.5 448.3 22.2 449.4 22 450.5 21.8 451.7 21.6 452.8 21.5 453.9 21.3 455.1 21.2 456.2 21.1 457.3 21 458.5 21 459.6 20.9 460.7 20.9 461.9 20.8 463.0 20.8 red
text 395 84 "right-tailed" center bold size=7.2
text 395 36 "accept" center size=6.8
text 427.9 7 "1.645" center size=6.6
text 447.9 30 "5%" center size=6.6
:::

**One-tailed tests:** for H_{1}: μ > μ_{0} the whole 5% is in the right tail (reject if z > 1.645); for H_{1}: μ < μ_{0} it is in the left tail (reject if z < −1.645).

## 5.10.4 Procedure for a test of significance

1. Set up the **null hypothesis H_{0}** and the **alternative H_{1}** (decide whether the test is one- or two-tailed).
2. Choose the **level of significance α** (5% unless stated otherwise).
3. Compute the **test statistic** z = (statistic − parameter under H_{0})/SE.
4. Compare **|z|** with the **critical value** z_{α}.
5. **Conclusion:** if |z| > z_{α}, the difference is **significant**: reject H_{0}. If |z| ≤ z_{α}, the difference is **not significant** (could be due to sampling fluctuation): accept (do not reject) H_{0}.

For large samples, the rule of thumb is: |z| < 1.96 not significant at 5%; |z| > 2.58 highly significant (1%); |z| > 3 almost certainly significant.

## 5.10.5 Tests for a mean and for a proportion (large samples)

These are self-study topics of the syllabus.

**Single mean: z = (x̄ − μ)/(σ/√n).   Single proportion: z = (p − P)/√(PQ/n).**

:::note Example 26 (one-tailed test)
A manufacturer claims that the mean life of his bulbs is at least 1600 hours. A sample of 100 bulbs has a mean life of 1570 hours with SD 120 hours. Test the claim at the 5% level.
H_{0}: μ = 1600; H_{1}: μ < 1600 (left-tailed). SE = 120/√100 = 12.
z = (1570 − 1600)/12 = **−2.5**. The one-tailed critical value is −1.645; since −2.5 < −1.645, **reject H_{0}**: the claim is not supported.
:::

:::note Example 27 (top-quality articles)
Experience has shown that 20% of a manufactured product is of top quality. In one day's production of 400 articles, only 50 are of top quality. Show that either the day's production was not a representative sample or the hypothesis of 20% was wrong.
H_{0}: P = 0.2. np = 80, √(npq) = √(400 × 0.2 × 0.8) = 8.
z = (50 − 80)/8 = **−3.75**; |z| > 3, so the difference is **highly significant**: the sample is not representative or the 20% figure is wrong.
:::

# 5.11 Student's t Distribution

If x̄ and s are the mean and the (unbiased) SD of a random sample of size n from a **normal population** with mean μ, then

**t = (x̄ − μ)/(s/√n)**, with s^{2} = Σ(x − x̄)^{2}/(n − 1),

follows **Student's t distribution with ν = n − 1 degrees of freedom**. It was found by W. S. Gosset (1908), who published under the pen name "Student".

(Some textbooks use the sample SD with divisor n, written S; then the same statistic is t = (x̄ − μ)√(n − 1)/S. Both give the same value.)

**Properties of the t distribution:**

1. Like the normal curve, it is **bell-shaped and symmetric about t = 0**, and ranges from −∞ to ∞.
2. It has **heavier tails** than the normal curve (more probability far from 0), so its critical values are larger than 1.96.
3. Its shape depends on ν; **as ν → ∞ (ν > 30 in practice), it approaches the standard normal distribution**.
4. Mean 0; variance ν/(ν − 2) for ν > 2 (greater than 1).

:::fig The t-curve (red) is lower in the middle and has thicker tails than the normal curve (blue)
type: draw
size: 460 103.6
line 85 19.6 395 19.6 navy
pline 89.6 19.6 92.1 19.6 94.6 19.6 97.1 19.6 99.6 19.6 102.1 19.6 104.6 19.6 107.1 19.6 109.7 19.6 112.2 19.6 114.7 19.6 117.2 19.6 119.7 19.7 122.2 19.7 124.7 19.7 127.2 19.8 129.7 19.8 132.2 19.9 134.7 19.9 137.2 20 139.7 20.2 142.2 20.3 144.7 20.5 147.3 20.7 149.8 21 152.3 21.4 154.8 21.8 157.3 22.3 159.8 22.9 162.3 23.6 164.8 24.4 167.3 25.3 169.8 26.4 172.3 27.7 174.8 29.1 177.3 30.7 179.8 32.5 182.3 34.6 184.9 36.8 187.4 39.2 189.9 41.8 192.4 44.6 194.9 47.7 197.4 50.8 199.9 54.2 202.4 57.6 204.9 61.1 207.4 64.7 209.9 68.3 212.4 71.9 214.9 75.4 217.4 78.7 219.9 81.9 222.5 84.8 225.0 87.5 227.5 89.8 230.0 91.8 232.5 93.3 235.0 94.5 237.5 95.2 240.0 95.4 242.5 95.2 245.0 94.5 247.5 93.3 250.0 91.8 252.5 89.8 255.0 87.5 257.5 84.8 260.1 81.9 262.6 78.7 265.1 75.4 267.6 71.9 270.1 68.3 272.6 64.7 275.1 61.1 277.6 57.6 280.1 54.2 282.6 50.8 285.1 47.7 287.6 44.6 290.1 41.8 292.6 39.2 295.1 36.8 297.7 34.6 300.2 32.5 302.7 30.7 305.2 29.1 307.7 27.7 310.2 26.4 312.7 25.3 315.2 24.4 317.7 23.6 320.2 22.9 322.7 22.3 325.2 21.8 327.7 21.4 330.2 21 332.7 20.7 335.3 20.5 337.8 20.3 340.3 20.2 342.8 20 345.3 19.9 347.8 19.9 350.3 19.8 352.8 19.8 355.3 19.7 357.8 19.7 360.3 19.7 362.8 19.6 365.3 19.6 367.8 19.6 370.3 19.6 372.9 19.6 375.4 19.6 377.9 19.6 380.4 19.6 382.9 19.6 385.4 19.6 387.9 19.6 390.4 19.6 navy
pline 89.6 20.6 92.1 20.7 94.6 20.7 97.1 20.8 99.6 20.9 102.1 21 104.6 21 107.1 21.1 109.7 21.2 112.2 21.3 114.7 21.5 117.2 21.6 119.7 21.7 122.2 21.9 124.7 22.1 127.2 22.2 129.7 22.4 132.2 22.7 134.7 22.9 137.2 23.1 139.7 23.4 142.2 23.7 144.7 24.1 147.3 24.4 149.8 24.8 152.3 25.3 154.8 25.8 157.3 26.3 159.8 26.9 162.3 27.5 164.8 28.3 167.3 29 169.8 29.9 172.3 30.9 174.8 31.9 177.3 33.1 179.8 34.3 182.3 35.7 184.9 37.2 187.4 38.9 189.9 40.7 192.4 42.7 194.9 44.9 197.4 47.2 199.9 49.7 202.4 52.4 204.9 55.2 207.4 58.2 209.9 61.3 212.4 64.5 214.9 67.7 217.4 71 219.9 74.2 222.5 77.3 225.0 80.2 227.5 82.8 230.0 85.1 232.5 86.9 235.0 88.3 237.5 89.2 240.0 89.4 242.5 89.2 245.0 88.3 247.5 86.9 250.0 85.1 252.5 82.8 255.0 80.2 257.5 77.3 260.1 74.2 262.6 71 265.1 67.7 267.6 64.5 270.1 61.3 272.6 58.2 275.1 55.2 277.6 52.4 280.1 49.7 282.6 47.2 285.1 44.9 287.6 42.7 290.1 40.7 292.6 38.9 295.1 37.2 297.7 35.7 300.2 34.3 302.7 33.1 305.2 31.9 307.7 30.9 310.2 29.9 312.7 29 315.2 28.3 317.7 27.5 320.2 26.9 322.7 26.3 325.2 25.8 327.7 25.3 330.2 24.8 332.7 24.4 335.3 24.1 337.8 23.7 340.3 23.4 342.8 23.1 345.3 22.9 347.8 22.7 350.3 22.4 352.8 22.2 355.3 22.1 357.8 21.9 360.3 21.7 362.8 21.6 365.3 21.5 367.8 21.3 370.3 21.2 372.9 21.1 375.4 21 377.9 21 380.4 20.9 382.9 20.8 385.4 20.7 387.9 20.7 390.4 20.6 red
line 240 19.6 240 97.6 dash
text 240 7 "0" center size=6.8
text 275 79 "normal curve" left size=7
text 325 33 "t-curve, 3 degrees of freedom" left size=7
:::

**Critical values of t (two-tailed) at the 5% and 1% levels:**

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 15 | 20 | 30 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| t_{0.05} | 12.71 | 4.30 | 3.18 | 2.78 | 2.57 | 2.45 | 2.36 | 2.31 | 2.26 | 2.23 | 2.20 | 2.18 | 2.13 | 2.09 | 2.04 |
| t_{0.01} | 63.66 | 9.92 | 5.84 | 4.60 | 4.03 | 3.71 | 3.50 | 3.36 | 3.25 | 3.17 | 3.11 | 3.05 | 2.95 | 2.85 | 2.75 |

(For a one-tailed test at 5%, use the two-tailed value at 10%: for example 1.83 for ν = 9.)

## 5.11.1 Test of significance of a single mean (small sample)

H_{0}: μ = μ_{0}. Compute t = (x̄ − μ_{0})/(s/√n) and compare |t| with t_{α}(n − 1). If |t| > t_{α}, reject H_{0}.

## 5.11.2 Confidence limits for an unknown mean

When σ is unknown and the sample is small, the **95% confidence limits for μ** are

**x̄ ± t_{0.05}(n − 1) × s/√n**, and the 99% limits use t_{0.01}.

:::note Example 28 (heights: test and confidence limits)
Ten individuals chosen at random from a population have heights (inches) 63, 63, 66, 67, 68, 69, 70, 70, 71, 71. Test at the 5% level whether the mean height of the population is 66 inches, and find the 95% confidence limits for the mean.
x̄ = 678/10 = 67.8. Σ(x − x̄)^{2} = 81.6, so s^{2} = 81.6/9 = 9.067, **s = 3.011**.
H_{0}: μ = 66. t = (67.8 − 66)/(3.011/√10) = 1.8/0.9522 = **1.89**. For ν = 9, t_{0.05} = 2.26.
Since 1.89 < 2.26, **H_{0} is accepted**: the mean height may be 66 inches.
95% limits: 67.8 ± 2.262 × 0.9522 = 67.8 ± 2.154 = **65.65 to 69.95 inches** (66 lies inside, consistent with the test).
:::

:::note Example 29 (was the advertising campaign successful?)
The mean weekly sales of soap bars in stores was 146.3 bars per store. After an advertising campaign, the mean weekly sales in 22 stores increased to 153.7, with SD (divisor n) 17.2. Was the campaign successful?
H_{0}: μ = 146.3; H_{1}: μ > 146.3 (right-tailed). Using the divisor-n form: t = (x̄ − μ)√(n − 1)/S = (153.7 − 146.3)√21/17.2 = **1.97**.
One-tailed t_{0.05}(21) = 1.72. Since 1.97 > 1.72, **reject H_{0}**: the campaign was successful.
:::

### Example 30: Do the resistors have the marked value?

**Question.** Ten resistors marked 100 Ω were measured: 98, 101, 99, 102, 100, 97, 103, 99, 96, 100 Ω. Test at the 5% level whether the mean of the lot is 100 Ω, and find the 95% confidence limits.

**Solution.** x̄ = 995/10 = 99.5

Σ(x − x̄)^{2} = 2.25 + 2.25 + 0.25 + 6.25 + 0.25 + 6.25 + 12.25 + 0.25 + 12.25 + 0.25 = 42.5

s = √(42.5/9) = 2.173 and s/√n = 2.173/√10 = 0.687

H_{0}: μ = 100. t = (99.5 − 100)/0.687 = **−0.73**. For ν = 9, t_{0.05} = 2.26.

Since 0.73 < 2.26, **H_{0} is accepted**: the lot agrees with the marked value.

95% limits: 99.5 ± 2.26 × 0.687 = 99.5 ± 1.55 = **97.95 Ω to 101.05 Ω**

## 5.11.3 Difference of the means of two small samples

**t = (x̄_{1} − x̄_{2})/(s_{p}√(1/n_{1} + 1/n_{2})),   ν = n_{1} + n_{2} − 2**

**s_{p}^{2} = [Σ(x_{1} − x̄_{1})^{2} + Σ(x_{2} − x̄_{2})^{2}]/(n_{1} + n_{2} − 2)**

### Example 31: Breakdown voltage of two oils

**Question.** The breakdown voltages (kV) of two transformer oils were measured. Oil A: 42, 45, 44, 47, 46, 40. Oil B: 40, 38, 42, 39, 41. Is there a significant difference between the two means?

**Solution.** x̄_{A} = 264/6 = 44 and Σ(x − x̄_{A})^{2} = 4 + 1 + 0 + 9 + 4 + 16 = 34

x̄_{B} = 200/5 = 40 and Σ(x − x̄_{B})^{2} = 0 + 4 + 4 + 1 + 1 = 10

s_{p}^{2} = (34 + 10)/9 = 4.889, s_{p} = 2.211

SE = 2.211√(1/6 + 1/5) = 1.339

t = (44 − 40)/1.339 = **2.99**. For ν = 9, t_{0.05} = 2.26.

2.99 > 2.26, so the difference is **significant**: oil A is better.

# 5.12 Chi-Square Distribution

If x_{1}, ..., x_{n} is a random sample from a normal population with SD σ, then χ^{2} = Σ(x − x̄)^{2}/σ^{2} follows the **chi-square distribution with ν = n − 1 degrees of freedom**. More generally, the sum of squares of ν independent standard normal variables has a χ^{2} distribution with ν degrees of freedom.

**Properties:** χ^{2} takes only **non-negative** values (0 to ∞); the curve is **positively skewed**, becoming more symmetric as ν increases; **mean = ν, variance = 2ν**; for large ν it approaches the normal distribution.

**Critical values of χ^{2} at the 5% and 1% levels:**

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 9 |
|---|---|---|---|---|---|---|---|
| χ^{2}_{0.05} | 3.84 | 5.99 | 7.82 | 9.49 | 11.07 | 12.59 | 16.92 |
| χ^{2}_{0.01} | 6.63 | 9.21 | 11.34 | 13.28 | 15.09 | 16.81 | 21.67 |

:::fig Chi-square curve for 4 degrees of freedom with the critical region at 5%
type: draw
size: 460 107.6
poly 271.3 19.6 271.3 27.9 272.9 27.6 274.5 27.3 276 27 277.6 26.7 279.1 26.5 280.7 26.2 282.3 26 283.8 25.8 285.4 25.5 286.9 25.3 288.5 25.1 290.1 24.9 291.6 24.7 293.2 24.5 294.7 24.3 296.3 24.2 297.9 24 299.4 23.8 301 23.7 302.6 23.5 304.1 23.4 305.7 23.2 307.2 23.1 308.8 23 310.4 22.9 311.9 22.7 313.5 22.6 315 22.5 316.6 22.4 318.2 22.3 319.7 22.2 321.3 22.1 322.8 22 324.4 21.9 326 21.8 327.5 21.7 329.1 21.6 330.7 21.6 332.2 21.5 333.8 21.4 335.3 21.4 336.9 21.3 338.5 21.2 340 21.2 341.6 21.1 343.1 21 344.7 21 346.3 20.9 347.8 20.9 349.4 20.8 350.9 20.8 352.5 20.7 354.1 20.7 355.6 20.7 357.2 20.6 358.8 20.6 360.3 20.5 361.9 20.5 363.4 20.5 365 20.4 365 19.6 thin fill=pink
arrow 104 19.6 385 19.6 navy
arrow 110 15.6 110 101.6 navy
text 383 8 "chi-square" right size=7.2
pline 110.0 19.6 112.2 31.6 114.3 42 116.5 51.2 118.7 59.1 120.8 65.9 123.0 71.8 125.2 76.7 127.3 80.9 129.5 84.3 131.7 87 133.8 89.2 136.0 90.8 138.2 92 140.3 92.7 142.5 93.1 144.7 93.2 146.8 92.9 149.0 92.5 151.2 91.7 153.3 90.9 155.5 89.8 157.7 88.6 159.9 87.3 162.0 85.9 164.2 84.4 166.4 82.8 168.5 81.2 170.7 79.5 172.9 77.8 175.0 76.1 177.2 74.4 179.4 72.7 181.5 70.9 183.7 69.2 185.9 67.5 188.0 65.8 190.2 64.2 192.4 62.6 194.5 61 196.7 59.4 198.9 57.9 201.0 56.4 203.2 55 205.4 53.5 207.5 52.2 209.7 50.8 211.9 49.5 214.0 48.3 216.2 47.1 218.4 45.9 220.5 44.8 222.7 43.7 224.9 42.6 227.0 41.6 229.2 40.6 231.4 39.7 233.5 38.8 235.7 37.9 237.9 37.1 240.1 36.3 242.2 35.5 244.4 34.8 246.6 34.1 248.7 33.4 250.9 32.7 253.1 32.1 255.2 31.5 257.4 31 259.6 30.4 261.7 29.9 263.9 29.4 266.1 28.9 268.2 28.5 270.4 28 272.6 27.6 274.7 27.2 276.9 26.8 279.1 26.5 281.2 26.1 283.4 25.8 285.6 25.5 287.7 25.2 289.9 24.9 292.1 24.7 294.2 24.4 296.4 24.2 298.6 23.9 300.7 23.7 302.9 23.5 305.1 23.3 307.2 23.1 309.4 22.9 311.6 22.8 313.7 22.6 315.9 22.4 318.1 22.3 320.2 22.2 322.4 22 324.6 21.9 326.8 21.8 328.9 21.7 331.1 21.6 333.3 21.4 335.4 21.4 337.6 21.3 339.8 21.2 341.9 21.1 344.1 21 346.3 20.9 348.4 20.9 350.6 20.8 352.8 20.7 354.9 20.7 357.1 20.6 359.3 20.6 361.4 20.5 363.6 20.5 365.8 20.4 367.9 20.4 370.1 20.3 red
line 271.3 19.6 271.3 49.6 navy
text 271.3 7 "9.49" center size=6.8
text 162.7 41 "accept (95%)" center size=7
text 277.3 41 "reject (5%)" left size=7
:::

**Test for a population variance:** to test H_{0}: σ^{2} = σ_{0}^{2} from a small sample from a normal population, use χ^{2} = (n − 1)s^{2}/σ_{0}^{2} with ν = n − 1.

:::note Example 32 (variance of a process)
A sample of 10 resistors has variance s^{2} = 25 (ohm^{2}). The process is supposed to have variance 16. Is the variability higher than allowed?
χ^{2} = 9 × 25/16 = **14.06**; χ^{2}_{0.05}(9) = 16.92. Since 14.06 < 16.92, the variance is **not significantly higher**.
:::

## 5.12.1 Chi-square test of goodness of fit

The χ^{2} test checks **how well an observed frequency distribution agrees with the frequencies expected under a hypothesis** (a fair die, a Mendelian ratio, a binomial or Poisson model):

**χ^{2} = Σ (O_{i} − E_{i})^{2}/E_{i}**

where O_{i} are the observed and E_{i} the expected frequencies (ΣO = ΣE).

- **Degrees of freedom:** ν = (number of classes) − 1 − (number of parameters estimated from the data). For a binomial fit with p estimated, subtract one more; for a Poisson fit with m estimated, one more.
- **Decision:** if χ^{2} (calculated) < χ^{2}_{α}(ν), the fit is **good** (H_{0} accepted); otherwise the deviations are significant.
- **Conditions:** the observations are independent; the total frequency is reasonably large (N ≥ 50); **each expected frequency should be at least 5** (smaller classes are merged with neighbours, reducing ν); the constraints on the cell frequencies are linear.

:::note Example 33 (is the die fair?)
A die is thrown 60 times with the results: face 1: 15, 2: 6, 3: 4, 4: 7, 5: 11, 6: 17. Is the die unbiased?
H_{0}: the die is fair, so E = 10 for each face.
χ^{2} = [(15 − 10)^{2} + (6 − 10)^{2} + (4 − 10)^{2} + (7 − 10)^{2} + (11 − 10)^{2} + (17 − 10)^{2}]/10 = (25 + 16 + 36 + 9 + 1 + 49)/10 = **13.6**.
ν = 6 − 1 = 5, χ^{2}_{0.05} = 11.07. Since 13.6 > 11.07, **reject H_{0}**: the die is biased.
:::

:::note Example 34 (Mendel's peas)
In Mendel's experiment with peas, the observed frequencies of four classes were 315, 108, 101 and 32 (total 556). Theory predicts the ratio 9 : 3 : 3 : 1. Is the experiment in agreement with the theory?
Expected: 556 × 9/16 = 312.75, 556 × 3/16 = 104.25, 104.25, 556 × 1/16 = 34.75.
χ^{2} = 2.25^{2}/312.75 + 3.75^{2}/104.25 + 3.25^{2}/104.25 + 2.75^{2}/34.75 = 0.016 + 0.135 + 0.101 + 0.218 = **0.47**.
ν = 3, χ^{2}_{0.05} = 7.82. Since 0.47 < 7.82, the agreement is **very good**.
:::

### Example 35: Is the Poisson fit good?

**Question.** Test the goodness of fit of the Poisson distribution (m = 1.46) fitted to the power failures earlier in this module.

**Solution.** H_{0}: the number of failures a day follows the Poisson distribution.

| x | O | E | (O − E)^{2}/E |
|---|---|---|---|
| 0 | 24 | 23.2 | 0.028 |
| 1 | 30 | 33.9 | 0.449 |
| 2 | 28 | 24.8 | 0.413 |
| 3 | 12 | 12.0 | 0.000 |
| 4 or more | 6 | 6.1 | 0.002 |
| **Sum** | **100** | **100** | **0.892** |

ν = 5 classes − 1 − 1 = 3, because the mean m was found from the data. χ^{2}_{0.05}(3) = 7.82.

0.892 < 7.82, so the **fit is good**.

:::note Example 36 (line faults in the four seasons)
The numbers of faults on a transmission line in the four seasons of a year were 30, 41, 33 and 24. Are the faults equally distributed over the seasons?
Σ = 128, so E = 32 for each season.
χ^{2} = [(−2)^{2} + 9^{2} + 1^{2} + (−8)^{2}]/32 = 150/32 = **4.69**. ν = 3 and χ^{2}_{0.05} = 7.82.
4.69 < 7.82, so the faults **may be equally distributed**.
:::

:::note Common mistakes in this module
Taking P(X = a) for a continuous variable as f(a). It is zero. Only areas are probabilities.
Forgetting to reject a negative value of k in a probability distribution.
Using the parameter of the wrong interval in the Poisson distribution. The mean m must belong to the interval in the question.
Reading the normal table without a sketch. Mark the wanted area first.
Using z in place of t for a small sample when σ is not known.
Forgetting to subtract one more degree of freedom for each parameter found from the data in the chi-square test.
:::

# 5.13 Practice (with answers)

:::panel
1. **Two dice are thrown. Find the probability that the sum is 9.** 4/36 = 1/9.
2. **f(x) = 2x for 0 < x < 1. Find the mean and the variance.** 2/3 and 1/18.
3. **Find the mean and variance of a binomial distribution with n = 20 and p = 0.3.** 6 and 4.2.
4. **If X is Poisson with P(X = 1) = P(X = 2), find the mean and P(X = 0).** m = 2 and e^{−2} = 0.1353.
5. **The life of a lamp is exponential with the mean 1000 hours. Find P(X > 1000).** e^{−1} = 0.3679.
6. **For N(100, 15^{2}) find P(X > 130).** z = 2: 0.0228.
7. **Find the standard error of the mean for σ = 16 and n = 64.** 16/8 = 2.
8. **Find the probability of a Type I error at the 1% level.** 0.01.
9. **n = 16, x̄ = 103, s = 8. Test μ = 100 at 5%.** t = 1.5 < 2.13 (ν = 15): accept.
10. **A coin gives 60 heads in 100 throws. Test it with χ^{2}.** χ^{2} = 4 > 3.84: not fair at 5%.
:::

# Quick Revision

:::panel
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B), P(A | B) = P(A ∩ B)/P(B).
- pmf: p ≥ 0, Σp = 1. pdf: f ≥ 0, ∫f dx = 1, P(a ≤ X ≤ b) = ∫_{a}^{b} f dx. cdf: F(x) = P(X ≤ x).
- Mean μ = Σxp or ∫xf dx. Variance = E(X^{2}) − μ^{2}.
- Binomial: ^{n}C_{x}p^{x}q^{n−x}, mean np, variance npq.
- Poisson: e^{−m}m^{x}/x!, mean = variance = m = np.
- Exponential: λe^{−λx}, P(X > x) = e^{−λx}, mean = SD = 1/λ.
- Normal: z = (x − μ)/σ. Areas 0 to z: 0.3413 (1), 0.4772 (2), 0.4987 (3).
- Standard error of the mean = σ/√n, of a proportion = √(PQ/n).
- Type I error: a true H_{0} is rejected (α). Type II error: a false H_{0} is accepted (β).
- t = (x̄ − μ)/(s/√n), s^{2} = Σ(x − x̄)^{2}/(n − 1), ν = n − 1.
- χ^{2} = Σ(O − E)^{2}/E, ν = classes − 1 − number of parameters found from the data. Classes with E < 5 are joined.
:::

# 5.14 Important Exam Questions

:::panel
1. A random variable X has the values 0 to 7 with the probabilities 0, k, 2k, 2k, 3k, k^{2}, 2k^{2}, 7k^{2} + k. Find k, P(X < 6), P(X ≥ 6), the mean and the variance.
2. Find k so that f(x) = kx^{2}, 0 ≤ x ≤ 3, is a density. Find P(1 ≤ X ≤ 2), the mean and the variance.
3. Problems on the binomial distribution: defective items, bits in error, coins. Fit a binomial distribution to given data.
4. Problems on the Poisson distribution. Fit a Poisson distribution to given data.
5. Define the exponential distribution. Find its mean and variance, with a problem on the life of a component.
6. State the properties of the normal distribution. Problems with the standard normal table (life of bulbs, tolerance of resistors).
7. In a normal distribution 31% of the items are under 45 and 8% are over 64. Find the mean and the SD.
8. Explain: sampling distribution, standard error, null and alternative hypothesis, level of significance.
9. Explain Type I and Type II errors with an example.
10. Define Student's t-distribution and state its properties. Test whether ten measured values agree with a given mean.
11. Test the difference of the means of two small samples.
12. Explain the chi-square test of goodness of fit. Test whether a die is fair.
13. Fit a Poisson distribution to given data and test the goodness of fit.
:::
