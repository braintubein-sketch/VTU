---
code: BCS301
subject: Mathematics for Computer Science
scheme: VTU 2022 Scheme
module: 1
title: Probability Distributions
syllabus: Probability distributions: review of basic probability theory; random variables (discrete and continuous), probability mass and density functions; mathematical expectation, mean and variance; binomial, Poisson and normal distributions: problems (derivations of mean and standard deviation for the binomial and Poisson distributions only), illustrative examples; exponential distribution. (Text: Walpole, Myers, Myers and Ye, Probability and Statistics for Engineers and Scientists; Ref: B. S. Grewal, Higher Engineering Mathematics)
---

# 1.1 Review of Basic Probability Theory

**Probability** measures how likely an event is to happen, on a scale from 0 (impossible) to 1 (certain). It is the foundation of statistics, machine learning, networking (packet loss), reliability, cryptography and queueing systems.

## 1.1.1 Basic terms

- **Random experiment:** an experiment whose outcome cannot be predicted with certainty, although all possible outcomes are known (tossing a coin, rolling a die, the number of requests reaching a server in a minute).
- **Sample space (S):** the set of all possible outcomes. Tossing two coins: S = {HH, HT, TH, TT}.
- **Event:** any subset of the sample space. "At least one head" = {HH, HT, TH}.
- **Mutually exclusive events:** cannot occur together (A ∩ B = ∅).
- **Exhaustive events:** together cover the whole sample space.
- **Equally likely events:** have the same chance of occurring.
- **Independent events:** the occurrence of one does not affect the probability of the other.

## 1.1.2 Definition and axioms

**Classical definition:** if an experiment has n equally likely, mutually exclusive and exhaustive outcomes, and m of them are favourable to event A, then **P(A) = m/n**.

**Axioms of probability:** (1) 0 ≤ P(A) ≤ 1; (2) P(S) = 1; (3) for mutually exclusive events, P(A ∪ B) = P(A) + P(B).

## 1.1.3 Important rules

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

# 1.2 Random Variables

A **random variable** X is a **real-valued function defined on the sample space**: it assigns a number to each outcome. For two coin tosses, X = number of heads gives X(HH) = 2, X(HT) = X(TH) = 1, X(TT) = 0.

- A **discrete random variable** takes a **finite or countably infinite** set of values (number of heads, number of defective chips, number of packets lost).
- A **continuous random variable** takes **any value in an interval** (time between requests, the height of a student, the voltage of a signal).

## 1.2.1 Probability mass function (discrete)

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

## 1.2.2 Probability density function (continuous)

For a continuous random variable, a function f(x) is the **probability density function (pdf)** if

**(i) f(x) ≥ 0, and (ii) ∫_{−∞}^{∞} f(x) dx = 1**, and then **P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx.**

For a continuous variable, the probability of any single value is zero: P(X = a) = 0, so P(a ≤ X ≤ b) = P(a < X < b). The cdf is F(x) = ∫_{−∞}^{x} f(t) dt, and f(x) = F′(x).

# 1.3 Mathematical Expectation, Mean and Variance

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

# 1.4 Binomial Distribution

Consider n **independent trials** (Bernoulli trials), each with only **two outcomes**, success (probability p) and failure (probability q = 1 − p), with p **constant** from trial to trial. The number of successes X follows the **binomial distribution**:

**P(X = x) = ^{n}C_{x} p^{x} q^{n − x},  x = 0, 1, 2, ..., n**

It is called binomial because the probabilities are the successive terms of the expansion (q + p)^{n}, which sum to 1. Parameters: n and p. Notation: X ~ B(n, p).

**Conditions:** a fixed number of trials n; each trial has two outcomes; trials are independent; p is the same for every trial. **Examples:** the number of defective items in a sample, the number of bits received in error out of n, the number of heads in n tosses.

## 1.4.1 Derivation of the mean and standard deviation

**Mean:**
μ = Σ_{x=0}^{n} x ^{n}C_{x} p^{x} q^{n−x}. Using x ^{n}C_{x} = n ^{n−1}C_{x−1}:
μ = np Σ_{x=1}^{n} ^{n−1}C_{x−1} p^{x−1} q^{n−x} = np (q + p)^{n−1} = **np**.

**Variance:** first find E[X(X − 1)]. Using x(x − 1) ^{n}C_{x} = n(n − 1) ^{n−2}C_{x−2}:
E[X(X − 1)] = n(n − 1)p^{2} Σ_{x=2}^{n} ^{n−2}C_{x−2} p^{x−2} q^{n−x} = n(n − 1)p^{2}(q + p)^{n−2} = n(n − 1)p^{2}.
E(X^{2}) = E[X(X − 1)] + E(X) = n(n − 1)p^{2} + np.
σ^{2} = E(X^{2}) − μ^{2} = n^{2}p^{2} − np^{2} + np − n^{2}p^{2} = np(1 − p) = **npq**.

**Mean = np, variance = npq, standard deviation = √(npq).** Since q < 1, the variance of a binomial distribution is always less than its mean.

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

# 1.5 Poisson Distribution

The **Poisson distribution** is the limiting case of the binomial distribution when **n is very large, p is very small and np = m remains finite**. It describes the number of **rare events** in a fixed interval of time or space:

**P(X = x) = e^{−m} m^{x}/x!,  x = 0, 1, 2, ...**

The single parameter m (often written λ) is the **mean number of occurrences** in the interval. **Examples:** number of calls to a call centre per minute, number of requests to a web server per second, number of typing errors per page, number of defects per metre of cable, number of accidents per day. The probabilities satisfy the **recurrence** P(x + 1) = [m/(x + 1)] P(x).

## 1.5.1 Poisson distribution as a limit of the binomial

In the binomial distribution put p = m/n and let n → ∞ with m fixed:
P(x) = [n(n − 1)...(n − x + 1)/x!] (m/n)^{x} (1 − m/n)^{n − x} = (m^{x}/x!) × [1 (1 − 1/n)(1 − 2/n)...(1 − (x − 1)/n)] × (1 − m/n)^{n} × (1 − m/n)^{−x}.
As n → ∞, the product in square brackets → 1, (1 − m/n)^{−x} → 1 and (1 − m/n)^{n} → e^{−m}. Hence **P(x) = e^{−m}m^{x}/x!**, the Poisson law. In practice the approximation is good when n ≥ 20 and p ≤ 0.05.

## 1.5.2 Derivation of the mean and standard deviation

**Mean:** μ = Σ_{x=0}^{∞} x e^{−m} m^{x}/x! = m e^{−m} Σ_{x=1}^{∞} m^{x−1}/(x − 1)! = m e^{−m} e^{m} = **m**.

**Variance:** E[X(X − 1)] = Σ x(x − 1) e^{−m} m^{x}/x! = m^{2} e^{−m} Σ_{x=2}^{∞} m^{x−2}/(x − 2)! = m^{2}.
E(X^{2}) = m^{2} + m, so σ^{2} = m^{2} + m − m^{2} = **m**.

**For the Poisson distribution, mean = variance = m and SD = √m.**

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

| Feature | Binomial | Poisson |
|---|---|---|
| Parameters | n, p | m |
| Values of X | 0, 1, ..., n (finite) | 0, 1, 2, ... (infinite) |
| Mean | np | m |
| Variance | npq (< mean) | m (= mean) |
| Used when | Fixed n, moderate p | Large n, small p, rare events in time/space |

# 1.6 Normal Distribution

The **normal (Gaussian) distribution** is the most important continuous distribution. A continuous random variable X is normal with mean μ and standard deviation σ if its pdf is

**f(x) = [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})],  −∞ < x < ∞**

Notation: X ~ N(μ, σ^{2}). It describes measurement errors, heights and weights, marks of large groups, noise in signals, and (by the central limit theorem, Module 4) sums and averages of many random effects.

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

## 1.6.1 The standard normal variate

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
P = 2 × 0.4750 = **0.95**. So 95% of a normal population lies within μ ± 1.96σ; this fact is used for 95% confidence limits in Module 3.
:::

# 1.7 Exponential Distribution

A continuous random variable X has an **exponential distribution** with parameter λ > 0 if

**f(x) = λ e^{−λx} for x ≥ 0, and 0 for x < 0.**

It models the **waiting time between events** that occur randomly at a constant average rate λ (a Poisson process): the time between arrivals of requests at a server, the lifetime of an electronic component, the time until the next failure.

- **cdf:** F(x) = P(X ≤ x) = 1 − e^{−λx}; so **P(X > x) = e^{−λx}**.
- **Mean = 1/λ**, **variance = 1/λ^{2}**, SD = 1/λ. (Mean: ∫_{0}^{∞} xλe^{−λx} dx = 1/λ; E(X^{2}) = 2/λ^{2}.)
- **Memoryless property:** P(X > s + t | X > s) = P(X > t). An item that has already lasted s hours is "as good as new": the remaining life has the same distribution. The exponential is the only continuous distribution with this property.

:::note Example 23 (component life)
The life of an electronic component is exponentially distributed with mean 1000 hours. Find the probability that a component lasts (a) more than 1200 hours (b) between 800 and 1200 hours. (c) If it has already worked 500 hours, what is the probability that it works at least 1200 hours more?
λ = 1/1000.
(a) P(X > 1200) = e^{−1.2} = **0.3012**.
(b) P(800 < X < 1200) = e^{−0.8} − e^{−1.2} = 0.4493 − 0.3012 = **0.1481**.
(c) By the memoryless property, P(X > 1700 | X > 500) = P(X > 1200) = **0.3012**.
:::

:::note Example 24 (time between requests)
Requests reach a server as a Poisson process at an average rate of 3 per minute. Find the mean time between requests and the probability that the next request arrives within 10 seconds.
The time T between requests is exponential with λ = 3 per minute, so the mean time = 1/3 minute = **20 seconds**.
P(T < 10 s) = P(T < 1/6 min) = 1 − e^{−3/6} = 1 − e^{−0.5} = **0.3935**.
:::

## 1.7.1 Practice problems (with answers)

:::panel
1. A die is thrown 5 times; "success" is an odd number. Find P(exactly 3 successes). Answer: 10/32 = 0.3125.
2. If X is Poisson with P(X = 1) = P(X = 2), find the mean and P(X = 0). Answer: m = 2; e^{−2} = 0.1353.
3. Find the mean and variance of a binomial distribution with n = 20 and p = 0.3. Answer: 6, 4.2.
4. For N(100, 15^{2}), find P(X > 130). Answer: z = 2; 0.0228.
5. Customers arrive at a counter at an average rate of 2 per minute (Poisson). Find the probability that the time to the next arrival exceeds 1 minute. Answer: e^{−2} = 0.1353.
6. f(x) = 2x for 0 < x < 1. Find the mean and variance. Answer: 2/3, 1/18.
:::

## 1.7.2 Summary of the distributions

| Distribution | pmf / pdf | Mean | Variance | Typical use |
|---|---|---|---|---|
| Binomial B(n, p) | ^{n}C_{x}p^{x}q^{n−x}, x = 0 to n | np | npq | Number of successes in n trials |
| Poisson (m) | e^{−m}m^{x}/x!, x = 0, 1, 2, ... | m | m | Rare events per unit time or space |
| Normal N(μ, σ^{2}) | [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})] | μ | σ^{2} | Measurements, errors, averages |
| Exponential (λ) | λe^{−λx}, x ≥ 0 | 1/λ | 1/λ^{2} | Waiting times, lifetimes |

# Quick Revision

:::panel
- P(A) = favourable/total; P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A|B) = P(A ∩ B)/P(B); Bayes' theorem.
- Random variable: a function on the sample space; discrete (pmf: p ≥ 0, Σp = 1) or continuous (pdf: f ≥ 0, ∫f = 1, P(a ≤ X ≤ b) = ∫_{a}^{b} f).
- E(X) = Σxp or ∫xf; V(X) = E(X^{2}) − [E(X)]^{2}; E(aX + b) = aE(X) + b; V(aX + b) = a^{2}V(X).
- Binomial: P(x) = ^{n}C_{x}p^{x}q^{n−x}; mean np, variance npq (derive with x ^{n}C_{x} = n ^{n−1}C_{x−1}).
- Poisson: P(x) = e^{−m}m^{x}/x!; mean = variance = m; limit of binomial with large n, small p, np = m; recurrence P(x + 1) = mP(x)/(x + 1).
- Normal: bell-shaped, symmetric; mean = median = mode; z = (x − μ)/σ; areas 0.3413 (z = 1), 0.4772 (z = 2), 0.4987 (z = 3); 68.27%, 95.45%, 99.73% within 1, 2, 3 σ.
- Exponential: f = λe^{−λx}; P(X > x) = e^{−λx}; mean 1/λ, variance 1/λ^{2}; memoryless.
:::

# 1.8 Important Exam Questions

:::panel
1. Define a random variable, discrete and continuous random variables, pmf, pdf and cdf with examples.
2. Define the mathematical expectation, mean and variance of a random variable and state their properties.
3. Problems on finding k in a pmf or pdf, and the probabilities, mean and variance (as in Examples 2 and 4).
4. Derive the mean and standard deviation of the binomial distribution.
5. Derive the mean and standard deviation of the Poisson distribution.
6. Problems on the binomial distribution (defective items, bits in error, coins) and fitting a binomial distribution.
7. Problems on the Poisson distribution and the Poisson approximation to the binomial.
8. State the properties of the normal distribution. Problems using the standard normal table.
9. Define the exponential distribution; find its mean and variance and explain the memoryless property, with a problem.
:::
