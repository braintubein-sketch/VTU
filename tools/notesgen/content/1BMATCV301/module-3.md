---
code: 1BMATCV301
subject: Probability and Statistics
scheme: VTU 2025 Scheme
module: 3
title: Probability Distributions
syllabus: Discrete distributions: Binomial, Geometric, and Poisson - definitions, mean, and variance. Continuous distributions: Uniform, exponential, and normal - definitions, mean, and variance and related problems. (Texts: S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics; B. S. Grewal, Higher Engineering Mathematics; S. Ross, A First Course in Probability)
---

# 3.1 Theoretical Distributions

A **frequency distribution** comes from observed data. A **probability distribution** (theoretical distribution) comes from a mathematical law. If the conditions of the law are true in practice, we can find probabilities without many experiments.

| Discrete distributions | Continuous distributions |
|---|---|
| **Binomial:** number of successes in n trials | **Uniform:** all values of an interval equally likely |
| **Geometric:** number of trials up to the first success | **Exponential:** waiting time up to the next event |
| **Poisson:** number of rare events in a given time or space | **Normal:** sums and averages of many small effects |

**Bernoulli trial:** a trial with only two results, success (probability p) and failure (probability q = 1 − p). The binomial and the geometric distribution are built on independent Bernoulli trials with the same p.

# 3.2 Binomial Distribution

If n independent Bernoulli trials are made, the probability of exactly x successes is

**P(X = x) = ^{n}C_{x} p^{x} q^{n−x},   x = 0, 1, 2, ..., n**

**Why:** one given order of x successes and n − x failures has the probability p^{x}q^{n−x}, and there are ^{n}C_{x} such orders. The probabilities are the terms of the expansion of (q + p)^{n}, so their sum is 1.

**Conditions:** the number n of trials is fixed, each trial has two results, the trials are independent, and p is the same in every trial.

**Recurrence relation:** P(x + 1) = [(n − x)/(x + 1)] × (p/q) × P(x)

## 3.2.1 Mean and variance

**Mean:** μ = Σ x ^{n}C_{x} p^{x}q^{n−x}. We use x ^{n}C_{x} = n ^{n−1}C_{x−1}.

μ = np Σ ^{n−1}C_{x−1} p^{x−1}q^{n−x} = np(q + p)^{n−1} = **np**

**Variance:** We use x(x − 1) ^{n}C_{x} = n(n − 1) ^{n−2}C_{x−2}.

E[X(X − 1)] = n(n − 1)p^{2} Σ ^{n−2}C_{x−2} p^{x−2}q^{n−x} = n(n − 1)p^{2}(q + p)^{n−2} = n(n − 1)p^{2}

E(X^{2}) = E[X(X − 1)] + E(X) = n(n − 1)p^{2} + np

σ^{2} = E(X^{2}) − μ^{2} = n^{2}p^{2} − np^{2} + np − n^{2}p^{2} = np(1 − p) = **npq**

**Mean = np, variance = npq, SD = √(npq).** As q < 1, the variance is always less than the mean.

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

### Example 1: Testing concrete cubes

**Question.** The probability that a cube fails in a test is 0.1. Eight cubes are tested. Find the probability that (a) none fails, (b) exactly one fails, (c) at most two fail, (d) at least one fails. Find also the mean and the SD of the number of failures.

**Solution.** n = 8, p = 0.1, q = 0.9, and P(x) = ^{8}C_{x}(0.1)^{x}(0.9)^{8−x}

(a) P(0) = 0.9^{8} = **0.4305**

(b) P(1) = 8 × 0.1 × 0.9^{7} = 0.8 × 0.4783 = **0.3826**

(c) P(2) = 28 × 0.01 × 0.9^{6} = 0.28 × 0.5314 = 0.1488

P(X ≤ 2) = 0.4305 + 0.3826 + 0.1488 = **0.9619**

(d) P(X ≥ 1) = 1 − P(0) = 1 − 0.4305 = **0.5695**

Mean = np = **0.8** and SD = √(npq) = √0.72 = **0.849**

:::note Example 2 (number of families)
Out of 800 families with 4 children each, how many are expected to have (a) two boys and two girls, (b) at least one boy? Boys and girls are equally likely.
n = 4, p = 1/2. (a) P(2) = 6/16 = 3/8, so the number is 800 × 3/8 = **300**.
(b) P(X ≥ 1) = 1 − 1/16 = 15/16, so the number is 800 × 15/16 = **750**.
:::

:::note Example 3 (finding n and p)
The mean and variance of a binomial distribution are 4 and 3. Find n, p and P(X ≥ 1).
npq/np = q = 3/4 ⇒ p = 1/4; np = 4 ⇒ **n = 16**.
P(X ≥ 1) = 1 − (3/4)^{16} = 1 − 0.0100 = **0.9900**.
:::

:::note Example 4 (how many tests?)
A test finds a hidden defect with the probability 0.1. How many independent tests are needed to find it with a probability of more than 0.95?
1 − 0.9^{n} > 0.95, so 0.9^{n} < 0.05 and n > log 0.05/log 0.9 = 28.4. **At least 29 tests** are needed.
:::

:::note Example 5 (fitting a binomial distribution)
Four coins were tossed 100 times, and the number of heads was recorded: 0 heads 5 times, 1 head 29 times, 2 heads 36 times, 3 heads 25 times, 4 heads 5 times. Fit a binomial distribution.
Mean of the data = (0 × 5 + 1 × 29 + 2 × 36 + 3 × 25 + 4 × 5)/100 = 196/100 = 1.96 = np ⇒ p = 1.96/4 = 0.49, q = 0.51.
Expected frequencies 100 × ^{4}C_{x}(0.49)^{x}(0.51)^{4−x} for x = 0 to 4: **6.8, 26.0, 37.5, 24.0, 5.8**, close to the observed 5, 29, 36, 25, 5.
:::

# 3.3 Geometric Distribution

Independent Bernoulli trials are repeated **until the first success**. Let X be the number of the trial on which the first success comes. Then the first x − 1 trials are failures, and

**P(X = x) = q^{x−1} p,   x = 1, 2, 3, ...**

The sum is p(1 + q + q^{2} + ...) = p/(1 − q) = 1. The probabilities form a geometric series, which gives the name.

**Useful result: P(X > n) = q^{n}**, because the first n trials must all be failures.

## 3.3.1 Mean and variance

We use the series 1 + 2q + 3q^{2} + ... = 1/(1 − q)^{2} and 1×2 + 2×3q + 3×4q^{2} + ... = 2/(1 − q)^{3}. They come from 1 + q + q^{2} + ... = 1/(1 − q) by differentiating once and twice.

**Mean:** μ = Σ x q^{x−1} p = p(1 + 2q + 3q^{2} + ...) = p/(1 − q)^{2} = p/p^{2} = **1/p**

**Variance:** E[X(X + 1)] = p Σ x(x + 1)q^{x−1} = p × 2/(1 − q)^{3} = 2/p^{2}

E(X^{2}) = 2/p^{2} − 1/p, so σ^{2} = 2/p^{2} − 1/p − 1/p^{2} = (1 − p)/p^{2} = **q/p^{2}**

**Mean = 1/p, variance = q/p^{2}, SD = √q/p.**

**No memory:** P(X > m + n | X > m) = q^{m+n}/q^{m} = q^{n} = P(X > n). Earlier failures do not change the chances of the next trials.

**Note:** some books count only the failures Y = X − 1 before the first success. Then P(Y = y) = q^{y}p for y = 0, 1, 2, ..., the mean is q/p, and the variance is the same, q/p^{2}.

### Example 6: Drilling for water

**Question.** A bore well finds water with the probability 0.2, independently of the other wells. Find the probability that (a) water is found for the first time in the third well, (b) more than five wells are needed, (c) water is found within four wells. Find the mean and the SD of the number of wells.

**Solution.** p = 0.2 and q = 0.8.

(a) P(X = 3) = q^{2}p = 0.64 × 0.2 = **0.128**

(b) P(X > 5) = q^{5} = 0.8^{5} = **0.3277**

(c) P(X ≤ 4) = 1 − q^{4} = 1 − 0.4096 = **0.5904**

Mean = 1/p = **5 wells**. SD = √0.8/0.2 = **4.47 wells**

:::note Example 7 (return period of a flood)
A flood of a given size happens in a year with the probability 0.02, independently of other years. Find the mean time up to the first flood, and the probability that there is none in the next 10 years.
The number X of the year of the first flood is geometric with p = 0.02.
Mean = 1/0.02 = **50 years**. This mean is called the **return period** T = 1/p.
P(X > 10) = 0.98^{10} = **0.8171**
The probability of a flood within 50 years is 1 − 0.98^{50} = 0.636, not 1. A "50-year flood" can come earlier or later.
:::

# 3.4 Poisson Distribution

X has a **Poisson distribution** with the parameter m > 0 if

**P(X = x) = e^{−m} m^{x}/x!,   x = 0, 1, 2, ...**

The sum of all the probabilities is e^{−m}(1 + m + m^{2}/2! + ...) = e^{−m} e^{m} = 1.

It gives the number of **rare events** in a fixed time, length, area or volume, if they happen independently and at a constant mean rate. Examples: vehicles arriving in a minute, accidents in a month, floods in ten years, cracks in a kilometre of road, bad rivets in a girder.

If the rate is λ per unit of time, then for the time t use **m = λt**.

**Recurrence relation:** P(x + 1) = [m/(x + 1)] P(x)

## 3.4.1 Poisson distribution as a limit of the binomial distribution

Let n → ∞ and p → 0 so that np = m stays fixed. Put p = m/n in the binomial law:

P(x) = [n(n − 1)...(n − x + 1)/x!] (m/n)^{x} (1 − m/n)^{n−x}

= (m^{x}/x!) × [1 × (1 − 1/n)(1 − 2/n)...(1 − (x − 1)/n)] × (1 − m/n)^{n} × (1 − m/n)^{−x}

When n → ∞: the square bracket → 1, (1 − m/n)^{−x} → 1 and (1 − m/n)^{n} → e^{−m}. Hence

**P(x) = e^{−m} m^{x}/x!**

In practice the Poisson law is a good approximation for n ≥ 20 and p ≤ 0.05.

## 3.4.2 Mean and variance

**Mean:** μ = Σ x e^{−m}m^{x}/x! = m e^{−m} Σ m^{x−1}/(x − 1)! = m e^{−m} e^{m} = **m**

**Variance:** E[X(X − 1)] = Σ x(x − 1) e^{−m}m^{x}/x! = m^{2}e^{−m} Σ m^{x−2}/(x − 2)! = m^{2}

E(X^{2}) = m^{2} + m, so σ^{2} = m^{2} + m − m^{2} = **m**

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

### Example 8: Vehicles at a toll gate

**Question.** Vehicles arrive at a toll gate at the mean rate of 4 per minute. Find the probability that (a) no vehicle arrives in a minute, (b) at most two arrive in a minute, (c) more than four arrive in a minute, (d) none arrives in 30 seconds.

**Solution.** For one minute m = 4 and e^{−4} = 0.0183.

| x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| P(x) | 0.0183 | 0.0733 | 0.1465 | 0.1954 | 0.1954 |

(a) P(0) = **0.0183**

(b) P(X ≤ 2) = 0.0183 + 0.0733 + 0.1465 = **0.2381**

(c) P(X > 4) = 1 − (0.0183 + 0.0733 + 0.1465 + 0.1954 + 0.1954) = 1 − 0.6288 = **0.3712**

(d) For half a minute m = 4 × 0.5 = 2. P(0) = e^{−2} = **0.1353**

:::note Example 9 (bad bolts)
1% of the bolts of a make are bad. A box has 200 bolts. Find the probability that it has (a) no bad bolt, (b) at most three bad bolts.
n is large and p is small, so we use the Poisson law with m = np = 200 × 0.01 = 2.
(a) P(0) = e^{−2} = **0.1353** (the binomial law gives 0.1340).
(b) P(X ≤ 3) = e^{−2}(1 + 2 + 2 + 4/3) = 0.1353 × 6.3333 = **0.8571**.
:::

:::note Example 10 (floods in a decade)
A river overflows 1.5 times in ten years on the average. Find the probability of (a) no overflow, (b) two or more overflows in the next ten years.
(a) P(0) = e^{−1.5} = **0.2231**. (b) P(1) = 1.5 × 0.2231 = 0.3347, so P(X ≥ 2) = 1 − 0.2231 − 0.3347 = **0.4422**.
:::

:::note Example 11 (finding the mean from a relation)
If X is a Poisson variate such that P(X = 2) = 9P(X = 4) + 90P(X = 6), find the mean of X.
e^{−m}m^{2}/2 = 9e^{−m}m^{4}/24 + 90e^{−m}m^{6}/720 ⇒ 1/2 = 3m^{2}/8 + m^{4}/8 ⇒ m^{4} + 3m^{2} − 4 = 0 ⇒ (m^{2} + 4)(m^{2} − 1) = 0.
Since m^{2} > 0, m^{2} = 1, so the mean **m = 1** (and the variance is also 1).
:::

:::note Example 12 (fitting a Poisson distribution)
The number of typing errors on 200 pages of a report was: 0 errors on 109 pages, 1 error on 65, 2 errors on 22, 3 errors on 3 and 4 errors on 1 page. Fit a Poisson distribution.
Mean m = (0 × 109 + 1 × 65 + 2 × 22 + 3 × 3 + 4 × 1)/200 = 122/200 = 0.61.
Expected frequencies 200 × e^{−0.61}(0.61)^{x}/x! for x = 0 to 4: **108.7, 66.3, 20.2, 4.1, 0.6**, very close to the observed 109, 65, 22, 3, 1 (e^{−0.61} = 0.5434).
:::

## 3.4.3 Comparison of the discrete distributions

| Feature | Binomial | Geometric | Poisson |
|---|---|---|---|
| Question | How many successes in n trials? | Which trial gives the first success? | How many events in a given time or space? |
| Parameters | n, p | p | m |
| Values | 0, 1, ..., n | 1, 2, 3, ... | 0, 1, 2, ... |
| Mean | np | 1/p | m |
| Variance | npq (less than the mean) | q/p^{2} | m (equal to the mean) |

# 3.5 Uniform Distribution

X is **uniform** (rectangular) on the interval [a, b] if its density is constant there:

**f(x) = 1/(b − a) for a ≤ x ≤ b, and f(x) = 0 elsewhere**

**cdf:** F(x) = (x − a)/(b − a) for a ≤ x ≤ b. So the probability of a part of the interval is **(length of the part)/(length of the whole interval)**.

:::fig Density and distribution function of the uniform distribution
type: draw
size: 460 98
poly 90 19.6 190 19.6 190 69.6 90 69.6 thin fill=blue
arrow 54 19.6 225 19.6 navy
arrow 60 15.6 60 91.6 navy
text 223 8 "x" right size=7.2
text 65 86 "f(x)" left size=7.2
text 90 7 "a" center size=7
text 190 7 "b" center size=7
line 60 69.6 90 69.6 dash
text 56 64 "1/(b − a)" right size=6.8
arrow 269 19.6 440 19.6 navy
arrow 275 15.6 275 91.6 navy
text 438 8 "x" right size=7.2
text 280 86 "F(x)" left size=7.2
pline 275.0 19.6 305.0 19.6 405.0 75.6 433.0 75.6 red
text 305 7 "a" center size=7
text 405 7 "b" center size=7
line 275 75.6 405 75.6 dash
text 271 70 "1" right size=6.8
line 405 19.6 405 75.6 dash
:::

## 3.5.1 Mean and variance

**Mean:** μ = ∫_{a}^{b} x/(b − a) dx = (b^{2} − a^{2})/[2(b − a)] = **(a + b)/2**

E(X^{2}) = ∫_{a}^{b} x^{2}/(b − a) dx = (b^{3} − a^{3})/[3(b − a)] = (a^{2} + ab + b^{2})/3

**Variance:** σ^{2} = (a^{2} + ab + b^{2})/3 − (a + b)^{2}/4 = (a^{2} − 2ab + b^{2})/12 = **(b − a)^{2}/12**

:::note Example 13 (waiting for a bus)
Buses leave a stop every 15 minutes. A passenger comes at a random time. Find the probability that they wait (a) less than 5 minutes, (b) more than 10 minutes. Find the mean and the SD of the waiting time.
The waiting time X is uniform on [0, 15], with f(x) = 1/15.
(a) P(X < 5) = 5/15 = **1/3**. (b) P(X > 10) = 5/15 = **1/3**.
Mean = 15/2 = **7.5 minutes**. Variance = 225/12 = 18.75, so the SD = **4.33 minutes**.
:::

:::note Example 14 (finding the interval)
X is uniform with the mean 6 and the variance 16/3. Find the interval and P(4 < X < 7).
(a + b)/2 = 6 gives a + b = 12. (b − a)^{2}/12 = 16/3 gives (b − a)^{2} = 64, so b − a = 8.
Hence **a = 2 and b = 10**. P(4 < X < 7) = 3/8 = **0.375**.
:::

# 3.6 Exponential Distribution

X has an **exponential distribution** with the parameter λ > 0 if

**f(x) = λe^{−λx} for x ≥ 0, and f(x) = 0 for x < 0**

Its **cdf** is F(x) = ∫_{0}^{x} λe^{−λt} dt = 1 − e^{−λx}. So

**P(X > x) = e^{−λx}   and   P(a < X < b) = e^{−λa} − e^{−λb}**

**Link with the Poisson distribution:** if events happen at the rate λ (Poisson), then the time between two events is exponential with the same λ. Reason: "the waiting time is more than x" means "no event in the time x", and this has the probability e^{−λx}.

**Uses:** time gap between vehicles, time between accidents or floods, life of electronic parts.

## 3.6.1 Mean and variance

**Mean:** μ = ∫_{0}^{∞} xλe^{−λx} dx. By parts this is [−xe^{−λx}]_{0}^{∞} + ∫_{0}^{∞} e^{−λx} dx = 0 + 1/λ = **1/λ**

E(X^{2}) = ∫_{0}^{∞} x^{2}λe^{−λx} dx = [−x^{2}e^{−λx}]_{0}^{∞} + 2∫_{0}^{∞} xe^{−λx} dx = 0 + (2/λ)(1/λ) = 2/λ^{2}

**Variance:** σ^{2} = 2/λ^{2} − 1/λ^{2} = **1/λ^{2}**

**For the exponential distribution, mean = SD = 1/λ.**

**No memory:** P(X > s + t | X > s) = e^{−λ(s+t)}/e^{−λs} = e^{−λt} = P(X > t).

:::fig Exponential density of the gaps between vehicles (λ = 0.2 per second)
type: draw
size: 460 107
poly 222 18.6 222 33.1 224.6 32.6 227.1 32.1 229.7 31.6 232.3 31.2 234.8 30.7 237.4 30.3 240 29.8 242.5 29.4 245.1 29.1 247.7 28.7 250.2 28.3 252.8 28 255.4 27.6 257.9 27.3 260.5 27 263.1 26.7 265.6 26.4 268.2 26.1 270.8 25.8 273.3 25.6 275.9 25.3 278.5 25.1 281 24.9 283.6 24.6 286.2 24.4 288.7 24.2 291.3 24 293.9 23.8 296.4 23.6 299 23.4 301.6 23.3 304.1 23.1 306.7 22.9 309.3 22.8 311.8 22.6 314.4 22.5 317 22.3 319.5 22.2 322.1 22.1 324.7 22 327.2 21.8 329.8 21.7 332.4 21.6 334.9 21.5 337.5 21.4 340.1 21.3 342.6 21.2 345.2 21.1 347.8 21 350.3 20.9 352.9 20.8 355.5 20.8 358 20.7 360.6 20.6 363.2 20.5 365.7 20.5 368.3 20.4 370.9 20.3 373.4 20.3 376 20.2 376 18.6 thin fill=pink
arrow 104 18.6 395 18.6 navy
arrow 110 14.6 110 100.6 navy
text 393 7 "x (seconds)" right size=7.2
text 115 95 "f(x)" left size=7.2
pline 110.0 90.6 112.2 88.4 114.4 86.2 116.7 84.1 118.9 82 121.1 80.1 123.3 78.1 125.5 76.3 127.7 74.5 129.9 72.7 132.2 71.1 134.4 69.4 136.6 67.8 138.8 66.3 141.0 64.8 143.2 63.4 145.5 62 147.7 60.6 149.9 59.3 152.1 58 154.3 56.8 156.6 55.6 158.8 54.5 161.0 53.4 163.2 52.3 165.4 51.2 167.6 50.2 169.9 49.2 172.1 48.3 174.3 47.3 176.5 46.4 178.7 45.6 180.9 44.7 183.1 43.9 185.4 43.1 187.6 42.4 189.8 41.6 192.0 40.9 194.2 40.2 196.4 39.5 198.7 38.9 200.9 38.3 203.1 37.6 205.3 37 207.5 36.5 209.8 35.9 212.0 35.4 214.2 34.9 216.4 34.3 218.6 33.9 220.8 33.4 223.0 32.9 225.3 32.5 227.5 32 229.7 31.6 231.9 31.2 234.1 30.8 236.4 30.4 238.6 30.1 240.8 29.7 243.0 29.4 245.2 29 247.4 28.7 249.7 28.4 251.9 28.1 254.1 27.8 256.3 27.5 258.5 27.2 260.7 27 263.0 26.7 265.2 26.4 267.4 26.2 269.6 26 271.8 25.7 274.0 25.5 276.2 25.3 278.5 25.1 280.7 24.9 282.9 24.7 285.1 24.5 287.3 24.3 289.5 24.1 291.8 24 294.0 23.8 296.2 23.6 298.4 23.5 300.6 23.3 302.9 23.2 305.1 23 307.3 22.9 309.5 22.8 311.7 22.6 313.9 22.5 316.1 22.4 318.4 22.3 320.6 22.2 322.8 22 325.0 21.9 327.2 21.8 329.5 21.7 331.7 21.6 333.9 21.5 336.1 21.4 338.3 21.4 340.5 21.3 342.8 21.2 345.0 21.1 347.2 21 349.4 21 351.6 20.9 353.8 20.8 356.0 20.7 358.3 20.7 360.5 20.6 362.7 20.5 364.9 20.5 367.1 20.4 369.3 20.4 371.6 20.3 373.8 20.3 376.0 20.2 red
line 152 16.6 152 20.6 thin
text 152 7 "3" center size=6.6
line 180 16.6 180 20.6 thin
text 180 7 "5" center size=6.6
line 222 16.6 222 20.6 thin
text 222 7 "8" center size=6.6
line 320 16.6 320 20.6 thin
text 320 7 "15" center size=6.6
line 180 18.6 180 45.1 dash
text 184 46.5 "mean 1/λ = 5" left size=7
text 258.4 46 "P(X > 8) = 0.2019" left bold size=7
:::

### Example 15: Gaps between vehicles

**Question.** The time gap between vehicles on a road is exponential with the mean 5 seconds. A person needs a gap of more than 8 seconds to cross the road. Find the probability that a gap is (a) enough for crossing, (b) less than 3 seconds, (c) between 3 and 8 seconds. (d) How many vehicles pass in an hour on the average?

**Solution.** Mean 1/λ = 5, so λ = 1/5 = 0.2 per second.

(a) P(X > 8) = e^{−0.2×8} = e^{−1.6} = **0.2019**

(b) P(X < 3) = 1 − e^{−0.6} = 1 − 0.5488 = **0.4512**

(c) P(3 < X < 8) = e^{−0.6} − e^{−1.6} = 0.5488 − 0.2019 = **0.3469**

(d) 3600/5 = **720 vehicles per hour**

:::note Example 16 (time between accidents)
The time between accidents at a site is exponential with the mean 10 days. Find the probability that (a) the next accident comes within 5 days, (b) there is none for 20 days. (c) There was no accident in the last 15 days. Find the probability that there is none in the next 10 days.
λ = 0.1 per day. (a) 1 − e^{−0.5} = **0.3935**. (b) e^{−2} = **0.1353**.
(c) The distribution has no memory, so the answer is P(X > 10) = e^{−1} = **0.3679**.
:::

# 3.7 Normal Distribution

X is **normal** with the mean μ and the standard deviation σ if

**f(x) = [1/(σ√(2π))] exp[−(x − μ)^{2}/(2σ^{2})],   −∞ < x < ∞**

We write X ~ N(μ, σ^{2}). Errors of measurement, strengths of materials, heights of people and averages of large samples follow this law closely.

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

## 3.7.1 Mean and variance

Put z = (x − μ)/σ, that is x = μ + σz and dx = σ dz. Let φ(z) = [1/√(2π)] exp(−z^{2}/2). We know that ∫φ(z) dz = 1 over (−∞, ∞).

**Mean:** E(X) = ∫(μ + σz)φ(z) dz = μ × 1 + σ × 0 = **μ**. The second integral is zero, because zφ(z) is an odd function.

**Variance:** E[(X − μ)^{2}] = σ^{2}∫z^{2}φ(z) dz. As φ′(z) = −zφ(z), integration by parts gives ∫z × zφ(z) dz = [−zφ(z)] + ∫φ(z) dz = 0 + 1. So the variance is **σ^{2}**.

## 3.7.2 The standard normal variate

**z = (x − μ)/σ** has the mean 0 and the SD 1. It changes every normal distribution to **N(0, 1)**, so one table is enough. **Here A(z) is the area under the curve from 0 to z.**

| z | 0.5 | 1.0 | 1.28 | 1.5 | 1.6 | 1.645 | 1.67 | 1.96 | 2.0 | 2.33 | 2.58 | 3.0 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A(z) | 0.1915 | 0.3413 | 0.3997 | 0.4332 | 0.4452 | 0.4500 | 0.4525 | 0.4750 | 0.4772 | 0.4901 | 0.4951 | 0.4987 |

| Wanted | Rule (a and b positive) |
|---|---|
| P(Z > a) | 0.5 − A(a) |
| P(Z < a) | 0.5 + A(a) |
| P(Z < −a) | 0.5 − A(a) |
| P(−a < Z < b) | A(a) + A(b) |
| P(a < Z < b) | A(b) − A(a) |

**Always draw a small sketch and shade the wanted area.**

### Example 17: Strength of concrete

**Question.** The strength of concrete cubes is normal with the mean 38 N/mm^{2} and the SD 5 N/mm^{2}. Find (a) the probability that a cube has a strength below 30, (b) the number of such cubes out of 500, (c) the probability that the strength is between 33 and 48.

**Solution.** z = (x − 38)/5

(a) For x = 30: z = −8/5 = −1.6

P(X < 30) = P(Z < −1.6) = 0.5 − A(1.6) = 0.5 − 0.4452 = **0.0548**

(b) 500 × 0.0548 = 27.4, that is about **27 cubes**

(c) For x = 33: z = −1. For x = 48: z = 2.

P(33 < X < 48) = A(1) + A(2) = 0.3413 + 0.4772 = **0.8185**

:::fig The wanted areas under the normal curve of the cube strengths
type: draw
size: 460 108
poly 19.6 28.6 19.6 28.9 20.4 28.9 21.2 28.9 22 29 22.8 29 23.6 29 24.4 29.1 25.2 29.1 25.9 29.2 26.7 29.2 27.5 29.3 28.3 29.3 29.1 29.4 29.9 29.4 30.7 29.5 31.5 29.6 32.3 29.7 33.1 29.8 33.9 29.9 34.7 30 35.5 30.1 36.3 30.2 37.1 30.3 37.8 30.5 38.6 30.6 39.4 30.8 40.2 30.9 41 31.1 41.8 31.3 42.6 31.5 43.4 31.7 44.2 31.9 45 32.1 45.8 32.4 46.6 32.6 47.4 32.9 48.2 33.2 49 33.5 49.7 33.8 50.5 34.2 51.3 34.5 52.1 34.9 52.9 35.3 53.7 35.7 54.5 36.1 55.3 36.6 56.1 37 56.9 37.5 57.7 38 58.5 38.6 59.3 39.1 60.1 39.7 60.9 40.3 61.6 40.9 62.4 41.5 63.2 42.2 64 42.9 64.8 43.6 65.6 44.3 66.4 45.1 67.2 45.8 67.2 28.6 thin fill=pink
line 14 28.6 210 28.6 navy
pline 16.8 28.8 18.4 28.8 20.0 28.9 21.6 28.9 23.1 29 24.7 29.1 26.3 29.2 27.9 29.3 29.5 29.4 31.1 29.6 32.7 29.7 34.3 29.9 35.8 30.1 37.4 30.4 39.0 30.7 40.6 31 42.2 31.4 43.8 31.8 45.4 32.3 46.9 32.8 48.5 33.4 50.1 34 51.7 34.7 53.3 35.5 54.9 36.3 56.5 37.3 58.1 38.3 59.6 39.4 61.2 40.6 62.8 41.9 64.4 43.2 66.0 44.7 67.6 46.2 69.2 47.8 70.7 49.5 72.3 51.3 73.9 53.2 75.5 55.1 77.1 57.1 78.7 59.1 80.3 61.2 81.9 63.3 83.4 65.5 85.0 67.6 86.6 69.7 88.2 71.8 89.8 73.9 91.4 75.9 93.0 77.8 94.5 79.7 96.1 81.4 97.7 83 99.3 84.5 100.9 85.9 102.5 87.1 104.1 88.2 105.7 89 107.2 89.7 108.8 90.2 110.4 90.5 112.0 90.6 113.6 90.5 115.2 90.2 116.8 89.7 118.3 89 119.9 88.2 121.5 87.1 123.1 85.9 124.7 84.5 126.3 83 127.9 81.4 129.5 79.7 131.0 77.8 132.6 75.9 134.2 73.9 135.8 71.8 137.4 69.7 139.0 67.6 140.6 65.5 142.1 63.3 143.7 61.2 145.3 59.1 146.9 57.1 148.5 55.1 150.1 53.2 151.7 51.3 153.3 49.5 154.8 47.8 156.4 46.2 158.0 44.7 159.6 43.2 161.2 41.9 162.8 40.6 164.4 39.4 165.9 38.3 167.5 37.3 169.1 36.3 170.7 35.5 172.3 34.7 173.9 34 175.5 33.4 177.1 32.8 178.6 32.3 180.2 31.8 181.8 31.4 183.4 31 185.0 30.7 186.6 30.4 188.2 30.1 189.7 29.9 191.3 29.7 192.9 29.6 194.5 29.4 196.1 29.3 197.7 29.2 199.3 29.1 200.9 29 202.4 28.9 204.0 28.9 205.6 28.8 207.2 28.8 red
line 112 28.6 112 90.6 dash
text 112 16 "38" center size=6.8
text 112 96 "P(X < 30) = 0.0548" center bold size=7.2
text 67.2 16 "30" center size=6.8
text 67.2 7 "z = −1.6" center size=6.4
text 112 7 "z = 0" center size=6.4
poly 304 28.6 304 66.2 305.4 68.1 306.8 70 308.2 71.8 309.6 73.6 311 75.4 312.4 77.1 313.8 78.8 315.2 80.4 316.6 81.9 318 83.3 319.4 84.6 320.8 85.8 322.2 86.9 323.6 87.9 325 88.7 326.4 89.4 327.8 89.9 329.2 90.3 330.6 90.5 332 90.6 333.4 90.5 334.8 90.3 336.2 89.9 337.6 89.4 339 88.7 340.4 87.9 341.8 86.9 343.2 85.8 344.6 84.6 346 83.3 347.4 81.9 348.8 80.4 350.2 78.8 351.6 77.1 353 75.4 354.4 73.6 355.8 71.8 357.2 70 358.6 68.1 360 66.2 361.4 64.3 362.8 62.5 364.2 60.6 365.6 58.8 367 57 368.4 55.2 369.8 53.5 371.2 51.9 372.6 50.3 374 48.7 375.4 47.3 376.8 45.8 378.2 44.5 379.6 43.2 381 42 382.4 40.9 383.8 39.8 385.2 38.8 386.6 37.9 388 37 388 28.6 thin fill=pink
line 234 28.6 430 28.6 navy
pline 236.8 28.8 238.4 28.8 240.0 28.9 241.6 28.9 243.1 29 244.7 29.1 246.3 29.2 247.9 29.3 249.5 29.4 251.1 29.6 252.7 29.7 254.3 29.9 255.8 30.1 257.4 30.4 259.0 30.7 260.6 31 262.2 31.4 263.8 31.8 265.4 32.3 266.9 32.8 268.5 33.4 270.1 34 271.7 34.7 273.3 35.5 274.9 36.3 276.5 37.3 278.1 38.3 279.6 39.4 281.2 40.6 282.8 41.9 284.4 43.2 286.0 44.7 287.6 46.2 289.2 47.8 290.7 49.5 292.3 51.3 293.9 53.2 295.5 55.1 297.1 57.1 298.7 59.1 300.3 61.2 301.9 63.3 303.4 65.5 305.0 67.6 306.6 69.7 308.2 71.8 309.8 73.9 311.4 75.9 313.0 77.8 314.5 79.7 316.1 81.4 317.7 83 319.3 84.5 320.9 85.9 322.5 87.1 324.1 88.2 325.7 89 327.2 89.7 328.8 90.2 330.4 90.5 332.0 90.6 333.6 90.5 335.2 90.2 336.8 89.7 338.3 89 339.9 88.2 341.5 87.1 343.1 85.9 344.7 84.5 346.3 83 347.9 81.4 349.5 79.7 351.0 77.8 352.6 75.9 354.2 73.9 355.8 71.8 357.4 69.7 359.0 67.6 360.6 65.5 362.1 63.3 363.7 61.2 365.3 59.1 366.9 57.1 368.5 55.1 370.1 53.2 371.7 51.3 373.3 49.5 374.8 47.8 376.4 46.2 378.0 44.7 379.6 43.2 381.2 41.9 382.8 40.6 384.4 39.4 385.9 38.3 387.5 37.3 389.1 36.3 390.7 35.5 392.3 34.7 393.9 34 395.5 33.4 397.1 32.8 398.6 32.3 400.2 31.8 401.8 31.4 403.4 31 405.0 30.7 406.6 30.4 408.2 30.1 409.7 29.9 411.3 29.7 412.9 29.6 414.5 29.4 416.1 29.3 417.7 29.2 419.3 29.1 420.9 29 422.4 28.9 424.0 28.9 425.6 28.8 427.2 28.8 red
line 332 28.6 332 90.6 dash
text 332 16 "38" center size=6.8
text 332 96 "P(33 < X < 48) = 0.8185" center bold size=7.2
text 304 16 "33" center size=6.8
text 304 7 "z = −1" center size=6.4
text 388 16 "48" center size=6.8
text 388 7 "z = 2" center size=6.4
text 332 7 "z = 0" center size=6.4
:::

### Example 18: Characteristic strength and target mean strength

**Question.** The characteristic strength f_{ck} is the value below which not more than 5% of the results are expected to fall. (a) Show that f_{ck} = μ − 1.65σ. (b) Find the mean strength for which a mix of the grade M30 must be designed, if σ = 5 N/mm^{2}.

**Solution.** (a) Let P(X < f_{ck}) = 0.05. The area between f_{ck} and μ is 0.5 − 0.05 = 0.45.

From the table A(1.645) = 0.45. The value lies to the left of the mean, so z = −1.645, or −1.65 in practice.

(f_{ck} − μ)/σ = −1.65, so **f_{ck} = μ − 1.65σ**

(b) μ = f_{ck} + 1.65σ = 30 + 1.65 × 5 = **38.25 N/mm^{2}**

A better quality control gives a smaller σ, so a lower mean strength is enough, and cement is saved.

:::note Example 19 (annual rainfall)
The annual rainfall of a place is normal with the mean 900 mm and the SD 120 mm. Find (a) the probability of more than 1100 mm in a year, (b) the rainfall that is exceeded in 90% of the years.
(a) z = 200/120 = 1.67. P(Z > 1.67) = 0.5 − 0.4525 = **0.0475** (about once in 21 years).
(b) The area to the right is 0.9, so the value is left of the mean and the area between is 0.4. A(1.28) = 0.4 gives z = −1.28.
x = 900 − 1.28 × 120 = **746 mm**. This is the 90% dependable rainfall.
:::

:::note Example 20 (finding the mean and SD from percentages)
In a normal distribution, 31% of the items are under 45 and 8% are over 64. Find the mean and standard deviation.
Area between μ and 45 = 0.5 − 0.31 = 0.19 ⇒ z_{1} = −0.50 (from the table); area between μ and 64 = 0.5 − 0.08 = 0.42 ⇒ z_{2} = 1.40.
(45 − μ)/σ = −0.5 and (64 − μ)/σ = 1.4. Subtracting: 19/σ = 1.9 ⇒ **σ = 10**, and μ = 45 + 0.5 × 10 = **50**. (With exact z values, σ = 9.995 and μ = 49.96.)
:::

:::note Example 21 (rejected rods)
Rods have a mean diameter of 20 mm and an SD of 0.05 mm (normal). Rods outside 20 ± 0.1 mm are rejected. Find the percentage rejected.
z = ±0.1/0.05 = ±2. P(−2 < Z < 2) = 2 × 0.4772 = 0.9544. So 1 − 0.9544 = 0.0456: about **4.6%** are rejected.
:::

# 3.8 Which Distribution to Use?

| Situation | Distribution | Mean | Variance |
|---|---|---|---|
| Fixed number n of trials, count the successes | **Binomial** (n, p) | np | npq |
| Trials until the first success | **Geometric** (p) | 1/p | q/p^{2} |
| Rare events in a time, length or area | **Poisson** (m) | m | m |
| Value anywhere in [a, b], no value preferred | **Uniform** [a, b] | (a + b)/2 | (b − a)^{2}/12 |
| Time or distance up to the next random event | **Exponential** (λ) | 1/λ | 1/λ^{2} |
| Measurement, strength, sum of many effects | **Normal** (μ, σ^{2}) | μ | σ^{2} |

:::note Common mistakes in this module
Using P(X ≥ 1) = 1 − P(1). The right form is 1 − P(0).
Not changing m when the time changes. For t units use m = λt.
Taking λ = mean in the exponential distribution. The mean is 1/λ.
Using σ^{2} in place of σ in z = (x − μ)/σ.
Forgetting the sign of z when the value is below the mean.
Reading a table that gives the area from −∞ as if it gave the area from 0.
:::

# 3.9 Practice (with answers)

:::panel
1. **A binomial distribution has n = 6 and p = 1/3. Find the mean and the variance.** 2 and 4/3.
2. **A coin is tossed 5 times. Find the probability of 3 heads.** 10/32 = 0.3125.
3. **A die is thrown until a six comes. Find the mean number of throws and P(X = 3).** 6 and (25/36)(1/6) = 0.1157.
4. **For a Poisson variable P(1) = P(2). Find m.** m = m^{2}/2, so m = 2.
5. **A road has 3 cracks per km on the average. Find P(none in 1 km).** e^{−3} = 0.0498.
6. **X is uniform on [2, 8]. Find the mean, the variance and P(X > 5).** 5, 3 and 0.5.
7. **X is exponential with the mean 4. Find P(X > 4).** e^{−1} = 0.3679.
8. **X ~ N(50, 100). Find P(40 < X < 60).** 2 × 0.3413 = 0.6826.
9. **X ~ N(20, 4). Which value is exceeded with the probability 0.5?** The mean, 20.
10. **Mean 5 and variance 6 for a binomial distribution: possible?** No. The variance npq is always less than the mean.
:::

# Quick Revision

:::panel
- Binomial: ^{n}C_{x}p^{x}q^{n−x}, mean np, variance npq.
- Geometric: q^{x−1}p, mean 1/p, variance q/p^{2}, P(X > n) = q^{n}. Return period T = 1/p.
- Poisson: e^{−m}m^{x}/x!, mean = variance = m. Limit of the binomial with np = m.
- Uniform: 1/(b − a), mean (a + b)/2, variance (b − a)^{2}/12.
- Exponential: λe^{−λx}, P(X > x) = e^{−λx}, mean = SD = 1/λ, no memory.
- Normal: z = (x − μ)/σ, areas 0.3413 (z = 1), 0.4772 (z = 2), 0.4987 (z = 3).
- 95% of the area lies within ±1.96, 99% within ±2.58.
- Characteristic strength: f_{ck} = μ − 1.65σ.
:::

# 3.10 Important Exam Questions

:::panel
1. Derive the mean and the variance of the binomial distribution.
2. Define the geometric distribution. Find its mean and variance.
3. Obtain the Poisson distribution as a limit of the binomial distribution.
4. Derive the mean and the variance of the Poisson distribution.
5. Find the mean and the variance of the uniform distribution.
6. Find the mean and the variance of the exponential distribution, and show that it has no memory.
7. State the properties of the normal curve. Find its mean and variance.
8. The probability of a bad item is given. Find P(none), P(exactly one) and P(at least one).
9. The mean and the variance of a binomial distribution are given. Find n and p.
10. Fit a binomial (or Poisson) distribution to given data.
11. Vehicles arrive at a mean rate. Find the probabilities of given numbers of arrivals.
12. The mean gap between vehicles is given. Find the probabilities of given gaps.
13. The mean and the SD of cube strengths are given. Find the number of cubes in a given range.
14. Two percentages of a normal distribution are given. Find the mean and the SD.
:::
