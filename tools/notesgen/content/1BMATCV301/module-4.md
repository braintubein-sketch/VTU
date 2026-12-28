---
code: 1BMATCV301
subject: Probability and Statistics
scheme: VTU 2025 Scheme
module: 4
title: Sampling and Estimation
syllabus: Sampling theory: population, sample, parameter, statistic, random sampling, bias, standard error. Sampling distributions and central limit theorem. Point estimation and interval estimation. Confidence intervals for mean and proportion. Hypothesis testing: null and alternative hypotheses, type I and II errors, one- and two-tailed tests. Basic tests for mean and proportion for large sample. Student's t-distribution, chi-square test for goodness of fit. (Texts: S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics; B. S. Grewal, Higher Engineering Mathematics)
---

# 4.1 Sampling Theory

We cannot crush every cube of concrete to know the strength of a building. We test a few cubes and draw a conclusion about all the concrete. This step from the part to the whole is called **statistical inference**.

| Term | Meaning | Example |
|---|---|---|
| **Population** | All the items under study | All the concrete placed in a building |
| **Sample** | The items really tested | 30 cubes |
| **Parameter** | A constant of the population, usually unknown | Mean μ, SD σ, proportion P |
| **Statistic** | A number found from the sample | Mean x̄, SD s, proportion p |
| **Sample size n** | Number of items in the sample | Large: n > 30. Small: n ≤ 30 |

## 4.1.1 Random sampling

In **simple random sampling** every item has the same chance of being chosen, for example by a lottery or by random numbers. The choice can be made **with replacement** (an item can come again) or **without replacement**.

| Other method | How the sample is taken |
|---|---|
| **Systematic** | Every k-th item, for example every 20th truck of concrete |
| **Stratified** | The population is divided into groups (strata), and a random sample is taken from each |
| **Cluster** | Some groups are chosen at random, and all their items are tested |

## 4.1.2 Bias

**Bias** is an error that always acts in the same direction. It does not become smaller when n is increased.

- **Selection bias:** only good-looking bricks are tested.
- **Non-response bias:** only some of the people answer a survey.
- **Measurement bias:** the testing machine reads 2% too high.

A statistic t is an **unbiased estimator** of the parameter θ if **E(t) = θ**. Otherwise bias = E(t) − θ.

# 4.2 Sampling Distribution and Standard Error

Take all possible samples of the size n and find a statistic, such as the mean, for each. The distribution of these values is the **sampling distribution** of the statistic.

**The standard error (SE) is the standard deviation of the sampling distribution.** A small SE means a precise estimate.

| Statistic | Standard error |
|---|---|
| Mean x̄ | σ/√n (for large n, s/√n if σ is not known) |
| Proportion p | √(PQ/n), where Q = 1 − P |
| Number of successes | √(nPQ) |

**Proof for the mean.** x̄ = (x_{1} + x_{2} + ... + x_{n})/n, where each x_{i} has the mean μ and the variance σ^{2}, and they are independent.

E(x̄) = (μ + μ + ... + μ)/n = μ, so **x̄ is unbiased**.

V(x̄) = (σ^{2} + σ^{2} + ... + σ^{2})/n^{2} = nσ^{2}/n^{2} = σ^{2}/n, so **SE = σ/√n**.

**To halve the SE we need four times as many tests.**

If the sample is taken without replacement from a small population of N items, multiply the SE by √[(N − n)/(N − 1)] (finite population correction).

### Example 1: All samples of size two

**Question.** A population has the four values 3, 6, 9, 12. Take all samples of size 2 with replacement. Find the sampling distribution of the mean. Verify that its mean is μ and its variance is σ^{2}/n.

**Solution.** μ = 30/4 = 7.5

σ^{2} = (4.5^{2} + 1.5^{2} + 1.5^{2} + 4.5^{2})/4 = 45/4 = 11.25

There are 4 × 4 = 16 samples. Their means are:

| Mean x̄ | 3 | 4.5 | 6 | 7.5 | 9 | 10.5 | 12 | Total |
|---|---|---|---|---|---|---|---|---|
| Frequency f | 1 | 2 | 3 | 4 | 3 | 2 | 1 | 16 |
| f x̄ | 3 | 9 | 18 | 30 | 27 | 21 | 12 | 120 |

Mean of the sample means = 120/16 = **7.5 = μ**

Variance of the sample means = [2(1 × 4.5^{2} + 2 × 3^{2} + 3 × 1.5^{2})]/16 = 90/16 = **5.625**

σ^{2}/n = 11.25/2 = **5.625**, so the two agree. SE = √5.625 = 2.372.

:::fig The means of the samples lie closer to 7.5 than the values of the population
type: draw
size: 460 99
arrow 42 19.6 180 19.6 navy
arrow 50 15.6 50 83.6 navy
text 178 8 "" right size=7.2
line 77 19.6 77 53.6 navy
circle 77 53.6 1.7 thin fill=blue
text 77 7 "3" center size=6.6
line 104 19.6 104 53.6 navy
circle 104 53.6 1.7 thin fill=blue
text 104 7 "6" center size=6.6
line 131 19.6 131 53.6 navy
circle 131 53.6 1.7 thin fill=blue
text 131 7 "9" center size=6.6
line 158 19.6 158 53.6 navy
circle 158 53.6 1.7 thin fill=blue
text 158 7 "12" center size=6.6
text 112 87 "population, variance 11.25" center bold size=7
arrow 262 19.6 404 19.6 navy
arrow 270 15.6 270 83.6 navy
text 402 8 "" right size=7.2
line 297 19.6 297 32.6 red
circle 297 32.6 1.7 thin fill=pink
text 297 7 "3" center size=6.2
text 300 32 "1" left size=6
line 310.5 19.6 310.5 45.6 red
circle 310.5 45.6 1.7 thin fill=pink
text 310.5 7 "4.5" center size=6.2
text 313.5 45 "2" left size=6
line 324 19.6 324 58.6 red
circle 324 58.6 1.7 thin fill=pink
text 324 7 "6" center size=6.2
text 327 58 "3" left size=6
line 337.5 19.6 337.5 71.6 red
circle 337.5 71.6 1.7 thin fill=pink
text 337.5 7 "7.5" center size=6.2
text 340.5 71 "4" left size=6
line 351 19.6 351 58.6 red
circle 351 58.6 1.7 thin fill=pink
text 351 7 "9" center size=6.2
text 354 58 "3" left size=6
line 364.5 19.6 364.5 45.6 red
circle 364.5 45.6 1.7 thin fill=pink
text 364.5 7 "10.5" center size=6.2
text 367.5 45 "2" left size=6
line 378 19.6 378 32.6 red
circle 378 32.6 1.7 thin fill=pink
text 378 7 "12" center size=6.2
text 381 32 "1" left size=6
text 338 87 "means of 16 samples, variance 5.625" center bold size=7
:::

**Without replacement** there are six samples, with the means 4.5, 6, 7.5, 7.5, 9, 10.5. Their variance is 3.75 = 5.625 × (4 − 2)/(4 − 1).

# 4.3 The Central Limit Theorem

**If samples of size n are taken from any population with the mean μ and a finite SD σ, then for large n the sample mean x̄ is nearly normal with the mean μ and the SD σ/√n.**

**z = (x̄ − μ)/(σ/√n) is nearly N(0, 1)**

- The population itself need not be normal. In practice **n ≥ 30** is enough.
- If the population is normal, x̄ is exactly normal for every n.
- The **sum** of n values is also nearly normal, with the mean nμ and the SD σ√n.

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

:::note Example 2 (weight of cement bags)
The weight of cement bags has the mean 50 kg and the SD 0.6 kg. 36 bags are weighed. Find the probability that their mean weight is (a) below 49.8 kg, (b) between 49.8 and 50.2 kg.
SE = 0.6/√36 = 0.1. (a) z = −0.2/0.1 = −2. P(Z < −2) = 0.5 − 0.4772 = **0.0228**.
(b) P(−2 < Z < 2) = 2 × 0.4772 = **0.9544**.
:::

:::note Example 3 (total weight)
Concrete blocks have the mean weight 9 kg and the SD 1.5 kg. A hoist can lift 375 kg. Find the probability that 40 blocks are too heavy for it.
The total has the mean 40 × 9 = 360 kg and the SD 1.5√40 = 9.49 kg.
z = (375 − 360)/9.49 = 1.58. P(Z > 1.58) = 0.5 − 0.4429 = **0.0571**.
:::

# 4.4 Estimation

| Point estimate | Interval estimate |
|---|---|
| One value for the parameter | A range that contains the parameter with a stated confidence |
| x̄ = 28.9 N/mm^{2} estimates μ | 27.9 to 29.9 N/mm^{2} with 95% confidence |
| Does not show how precise it is | The width shows the precision |

## 4.4.1 Properties of a good estimator

- **Unbiased:** E(t) = θ.
- **Consistent:** t comes closer to θ when n grows.
- **Efficient:** it has the smallest variance among the unbiased estimators.
- **Sufficient:** it uses all the information of the sample about θ.

## 4.4.2 Why the variance is divided by n − 1

Σ(x − x̄)^{2} = Σ(x − μ)^{2} − n(x̄ − μ)^{2}

Taking the expectation: E[Σ(x − x̄)^{2}] = nσ^{2} − n(σ^{2}/n) = (n − 1)σ^{2}

So **s^{2} = Σ(x − x̄)^{2}/(n − 1) is an unbiased estimate of σ^{2}**. If we divide by n, the result is too small on the average. The number n − 1 is called the **degrees of freedom ν**: only n − 1 of the deviations are free, because their sum is zero.

## 4.4.3 Confidence intervals

For a large sample P(−1.96 < z < 1.96) = 0.95. Solving z = (x̄ − μ)/SE for μ gives:

| Confidence | Interval for the mean μ | Interval for the proportion P |
|---|---|---|
| 95% | x̄ ± 1.96 σ/√n | p ± 1.96√(pq/n) |
| 99% | x̄ ± 2.58 σ/√n | p ± 2.58√(pq/n) |
| 99.73% | x̄ ± 3 σ/√n | p ± 3√(pq/n) |

**Meaning:** if we repeat the sampling many times and find the interval each time, about 95% of the intervals contain μ. A higher confidence needs a wider interval.

:::fig Intervals of 12 samples: about 95% of such intervals contain the true mean
type: draw
size: 460 129.6
line 110 58.9 392 58.9 dash
text 400 53.3 "true mean" left size=7
line 124 23.5 124 82.3 navy
line 121 23.5 127 23.5 navy
line 121 82.3 127 82.3 navy
circle 124 52.9 1.8 thin fill=blue
line 147 40 147 98.8 navy
line 144 40 150 40 navy
line 144 98.8 150 98.8 navy
circle 147 69.4 1.8 thin fill=blue
line 170 13 170 71.8 navy
line 167 13 173 13 navy
line 167 71.8 173 71.8 navy
circle 170 42.4 1.8 thin fill=blue
line 193 32.5 193 91.3 navy
line 190 32.5 196 32.5 navy
line 190 91.3 196 91.3 navy
circle 193 61.9 1.8 thin fill=blue
line 216 49 216 107.8 navy
line 213 49 219 49 navy
line 213 107.8 219 107.8 navy
circle 216 78.4 1.8 thin fill=blue
line 239 20.5 239 79.3 navy
line 236 20.5 242 20.5 navy
line 236 79.3 242 79.3 navy
circle 239 49.9 1.8 thin fill=blue
line 262 64.8 262 123.6 red
line 259 64.8 265 64.8 red
line 259 123.6 265 123.6 red
circle 262 94.1 1.8 thin fill=pink
line 285 31 285 89.8 navy
line 282 31 288 31 navy
line 282 89.8 288 89.8 navy
circle 285 60.4 1.8 thin fill=blue
line 308 7 308 65.8 navy
line 305 7 311 7 navy
line 305 65.8 311 65.8 navy
circle 308 36.4 1.8 thin fill=blue
line 331 43 331 101.8 navy
line 328 43 334 43 navy
line 328 101.8 334 101.8 navy
circle 331 72.4 1.8 thin fill=blue
line 354 26.5 354 85.3 navy
line 351 26.5 357 26.5 navy
line 351 85.3 357 85.3 navy
circle 354 55.9 1.8 thin fill=blue
line 377 37 377 95.8 navy
line 374 37 380 37 navy
line 374 95.8 380 95.8 navy
circle 377 66.4 1.8 thin fill=blue
text 270 112.3 "misses the mean" left size=6.8
:::

### Example 4: Confidence limits for the strength of concrete

**Question.** 64 cubes have the mean strength 28.9 N/mm^{2} and the SD 4 N/mm^{2}. Find the 95% and 99% confidence limits for the mean strength of the concrete.

**Solution.** SE = s/√n = 4/√64 = 0.5

95%: 28.9 ± 1.96 × 0.5 = 28.9 ± 0.98, that is **27.92 to 29.88 N/mm^{2}**

99%: 28.9 ± 2.58 × 0.5 = 28.9 ± 1.29, that is **27.61 to 30.19 N/mm^{2}**

:::note Example 5 (proportion of workers with helmets)
In a survey 240 of 600 workers were wearing helmets. Find the 95% confidence limits for the proportion.
p = 240/600 = 0.4 and SE = √(0.4 × 0.6/600) = 0.02.
0.4 ± 1.96 × 0.02 = 0.4 ± 0.0392: from **36.1% to 43.9%**.
:::

## 4.4.4 Sample size

If the error must not be more than E (95% confidence): **n = (1.96σ/E)^{2} for a mean** and **n = 1.96^{2}pq/E^{2} for a proportion**. If p is not known, use p = 0.5, which gives the largest n.

:::note Example 6 (how many tests are needed?)
(a) The SD of the cube strength is 5 N/mm^{2}. How many cubes are needed to find the mean strength within ±1 N/mm^{2}? (b) How many people must be asked to find a proportion within ±5%? Use 95% confidence.
(a) n = (1.96 × 5/1)^{2} = 96.04, so **97 cubes**.
(b) n = 1.96^{2} × 0.25/0.05^{2} = 384.2, so **385 people**.
:::

# 4.5 Testing of Hypothesis

A **statistical hypothesis** is a statement about a population that can be tested with a sample.

- **Null hypothesis H_{0}:** the statement of no difference, for example μ = 30.
- **Alternative hypothesis H_{1}:** the statement that we accept if H_{0} is rejected: μ ≠ 30, μ < 30 or μ > 30.

## 4.5.1 The two errors

| Decision | H_{0} is true | H_{0} is false |
|---|---|---|
| Accept H_{0} | Right decision | **Type II error** (probability β) |
| Reject H_{0} | **Type I error** (probability α) | Right decision (power 1 − β) |

**Example:** H_{0}: the concrete is good. A type I error rejects good concrete (loss of the contractor). A type II error accepts bad concrete (danger for the user).

For a fixed n, a smaller α gives a larger β. Both become smaller only when n is increased.

## 4.5.2 Level of significance and critical region

**Level of significance α:** the greatest probability of a type I error that we allow, usually 5% or 1%. **Critical region:** the values of the test statistic for which H_{0} is rejected. Its area is α.

| Test | H_{1} | Critical region | 5% | 1% |
|---|---|---|---|---|
| **Two-tailed** | μ ≠ μ_{0} | Both tails, α/2 in each | ±1.96 | ±2.58 |
| **Right-tailed** | μ > μ_{0} | Right tail | 1.645 | 2.33 |
| **Left-tailed** | μ < μ_{0} | Left tail | −1.645 | −2.33 |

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

Use a **one-tailed** test only if the question asks about one direction: "at least", "not more than", "has it improved?".

## 4.5.3 Steps of a test

1. Write **H_{0}** and **H_{1}**. Decide between one and two tails.
2. Choose the **level of significance** (5% if nothing is given).
3. Find the **standard error** and the **test statistic**.
4. Compare it with the **critical value** of the table.
5. **Conclusion:** if the calculated value is greater, reject H_{0} (significant). If not, accept H_{0} (not significant).

:::note Example 7 (both errors in numbers)
To test H_{0}: μ = 30 against H_{1}: μ = 28 N/mm^{2}, 36 cubes are crushed. σ = 4.8 N/mm^{2}. H_{0} is rejected if x̄ < 28.684. Find α, β and the power.
SE = 4.8/√36 = 0.8. α = P(x̄ < 28.684 when μ = 30) = P(Z < −1.645) = **0.05**.
β = P(x̄ > 28.684 when μ = 28) = P(Z > 0.855) = **0.196**. Power = 1 − β = **0.804**.
:::

# 4.6 Large Sample Tests (n > 30)

## 4.6.1 Test for a mean

**z = (x̄ − μ)/(σ/√n)**, with s in place of σ if σ is not known.

### Example 8: Does the concrete have the specified mean strength?

**Question.** A supplier states that the mean strength of the concrete is 30 N/mm^{2}. A sample of 64 cubes has the mean 28.9 N/mm^{2} and the SD 4 N/mm^{2}. Test the statement at the 5% and the 1% level.

**Solution.** H_{0}: μ = 30. H_{1}: μ ≠ 30 (two-tailed).

SE = 4/√64 = 0.5

z = (28.9 − 30)/0.5 = **−2.2**, so |z| = 2.2

At 5%: 2.2 > 1.96, so **H_{0} is rejected**. The difference is significant.

At 1%: 2.2 < 2.58, so **H_{0} is accepted**.

The confidence limits say the same: 30 lies outside the 95% limits (27.92 to 29.88), but inside the 99% limits (27.61 to 30.19).

:::note Example 9 (life of bulbs, one-tailed)
A manufacturer claims that the mean life of his bulbs is at least 1600 hours. A sample of 100 bulbs has a mean life of 1570 hours with SD 120 hours. Test the claim at the 5% level.
H_{0}: μ = 1600; H_{1}: μ < 1600 (left-tailed). SE = 120/√100 = 12.
z = (1570 − 1600)/12 = **−2.5**. The one-tailed critical value is −1.645; since −2.5 < −1.645, **reject H_{0}**: the claim is not supported.
:::

## 4.6.2 Test for a proportion

**z = (p − P)/√(PQ/n)**. With the number of successes x it is z = (x − nP)/√(nPQ).

### Example 10: Overloaded trucks

**Question.** An officer states that not more than 15% of the trucks on a road are overloaded. In a sample of 300 trucks 54 are overloaded. Test the statement at the 5% level. Find the 95% confidence limits for the proportion.

**Solution.** H_{0}: P = 0.15. H_{1}: P > 0.15 (right-tailed).

p = 54/300 = 0.18 and SE = √(0.15 × 0.85/300) = 0.0206

z = (0.18 − 0.15)/0.0206 = **1.46**

The critical value is 1.645. As 1.46 < 1.645, **H_{0} is accepted**: the sample does not disprove the statement.

Confidence limits: √(0.18 × 0.82/300) = 0.0222 and 0.18 ± 1.96 × 0.0222 = 0.18 ± 0.0435: **13.7% to 22.3%**

:::note Example 11 (is the coin fair?)
A coin is tossed 400 times and turns up heads 216 times. Test at the 5% level whether the coin is unbiased.
H_{0}: the coin is unbiased (P = 1/2); H_{1}: P ≠ 1/2 (two-tailed).
n = 400, np = 200, √(npq) = √(400 × 1/2 × 1/2) = 10.
z = (216 − 200)/10 = **1.6**. Since |z| = 1.6 < 1.96, the difference is **not significant**: the coin may be regarded as **unbiased**.
:::

:::note Example 12 (at least 95% good)
A manufacturer claims that at least 95% of the equipment he supplies conforms to specifications. An examination of 200 pieces revealed 18 faulty. Test his claim at the 5% level.
H_{0}: P = 0.95 (conforming); H_{1}: P < 0.95 (left-tailed). p = 182/200 = 0.91; SE = √(0.95 × 0.05/200) = 0.01541.
z = (0.91 − 0.95)/0.01541 = **−2.60 < −1.645**: **reject** the claim; the proportion conforming is significantly less than 95%.
:::

# 4.7 Student's t-Distribution (Small Samples)

For n ≤ 30 the sample SD s can be far from σ, so z cannot be used. If the population is normal, then

**t = (x̄ − μ)/(s/√n), with s^{2} = Σ(x − x̄)^{2}/(n − 1)**

follows the **t-distribution with ν = n − 1 degrees of freedom**. W. S. Gosset published it in 1908 under the name "Student".

- The curve is symmetrical about 0 and bell-shaped, like the normal curve.
- It is lower in the middle and has thicker tails, so the critical values are larger than 1.96.
- Its shape depends on ν. For ν > 30 it is nearly normal.
- Mean 0, variance ν/(ν − 2) for ν > 2.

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

**95% confidence limits for μ: x̄ ± t_{0.05} × s/√n**

### Example 13: Yield strength of steel bars

**Question.** Eight steel bars have the yield strengths 512, 505, 498, 520, 507, 496, 515 and 511 N/mm^{2}. Does the mean differ from 500 N/mm^{2} at the 5% level? Find the 95% confidence limits.

**Solution.** H_{0}: μ = 500. H_{1}: μ ≠ 500. Σx = 4064, so x̄ = 4064/8 = 508.

| x | 512 | 505 | 498 | 520 | 507 | 496 | 515 | 511 | Sum |
|---|---|---|---|---|---|---|---|---|---|
| x − x̄ | 4 | −3 | −10 | 12 | −1 | −12 | 7 | 3 | 0 |
| (x − x̄)^{2} | 16 | 9 | 100 | 144 | 1 | 144 | 49 | 9 | 472 |

s = √(472/7) = 8.211 and SE = 8.211/√8 = 2.903

t = (508 − 500)/2.903 = **2.76**

For ν = 7, t_{0.05} = 2.36. As 2.76 > 2.36, **H_{0} is rejected**: the mean differs from 500.

95% limits: 508 ± 2.365 × 2.903 = 508 ± 6.87: **501.1 to 514.9 N/mm^{2}**

:::note Example 14 (cores from a wall)
Nine cores cut from a wall have the strengths 24, 27, 25, 28, 23, 29, 30, 22, 26 N/mm^{2}. Is the mean strength 28 N/mm^{2}?
x̄ = 234/9 = 26 and Σ(x − x̄)^{2} = 60, so s = √(60/8) = 2.739 and SE = 2.739/3 = 0.913.
t = (26 − 28)/0.913 = **−2.19**. For ν = 8, t_{0.05} = 2.31.
|t| = 2.19 < 2.31, so **H_{0} is accepted**: the difference is not significant at 5%.
:::

:::note Example 15 (heights: test and confidence limits)
Ten individuals chosen at random from a population have heights (inches) 63, 63, 66, 67, 68, 69, 70, 70, 71, 71. Test at the 5% level whether the mean height of the population is 66 inches, and find the 95% confidence limits for the mean.
x̄ = 678/10 = 67.8. Σ(x − x̄)^{2} = 81.6, so s^{2} = 81.6/9 = 9.067, **s = 3.011**.
H_{0}: μ = 66. t = (67.8 − 66)/(3.011/√10) = 1.8/0.9522 = **1.89**. For ν = 9, t_{0.05} = 2.26.
Since 1.89 < 2.26, **H_{0} is accepted**: the mean height may be 66 inches.
95% limits: 67.8 ± 2.262 × 0.9522 = 67.8 ± 2.154 = **65.65 to 69.95 inches** (66 lies inside, consistent with the test).
:::

# 4.8 Chi-Square Test of Goodness of Fit

This test tells whether **observed frequencies O agree with expected frequencies E** that come from a theory.

**χ^{2} = Σ (O − E)^{2}/E**

- χ^{2} = 0 means perfect agreement. A large value means poor agreement.
- **Degrees of freedom:** ν = number of classes − 1 − number of parameters estimated from the data.
- **If χ^{2} (calculated) < χ^{2} (table), the fit is good** and H_{0} is accepted.

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| χ^{2} at 5% | 3.84 | 5.99 | 7.82 | 9.49 | 11.07 | 12.59 | 14.07 | 15.51 | 16.92 | 18.31 |
| χ^{2} at 1% | 6.63 | 9.21 | 11.34 | 13.28 | 15.09 | 16.81 | 18.48 | 20.09 | 21.67 | 23.21 |

**Conditions:** the observations are independent, the total N is at least 50, and **each E is at least 5**. Smaller classes are joined with their neighbours. ΣO = ΣE.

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

### Example 16: Accidents at five junctions

**Question.** In a year 28, 22, 17, 24 and 34 accidents were recorded at five junctions. Are the accidents equally distributed? Use the 5% level.

**Solution.** H_{0}: the accidents are equally distributed. The total is 125, so E = 125/5 = 25 for each.

| Junction | 1 | 2 | 3 | 4 | 5 | Sum |
|---|---|---|---|---|---|---|
| O | 28 | 22 | 17 | 24 | 34 | 125 |
| E | 25 | 25 | 25 | 25 | 25 | 125 |
| (O − E)^{2} | 9 | 9 | 64 | 1 | 81 | 164 |

χ^{2} = 164/25 = **6.56**

ν = 5 − 1 = 4 and the table value is 9.49. As 6.56 < 9.49, **H_{0} is accepted**: the differences can be due to chance.

:::note Example 17 (is the die fair?)
A die is thrown 60 times with the results: face 1: 15, 2: 6, 3: 4, 4: 7, 5: 11, 6: 17. Is the die unbiased?
H_{0}: the die is fair, so E = 10 for each face.
χ^{2} = [(15 − 10)^{2} + (6 − 10)^{2} + (4 − 10)^{2} + (7 − 10)^{2} + (11 − 10)^{2} + (17 − 10)^{2}]/10 = (25 + 16 + 36 + 9 + 1 + 49)/10 = **13.6**.
ν = 6 − 1 = 5, χ^{2}_{0.05} = 11.07. Since 13.6 > 11.07, **reject H_{0}**: the die is biased.
:::

:::note Example 18 (causes of defects)
In old records the defects of buildings are due to water, cracks, paint and fittings in the ratio 45 : 30 : 15 : 10. In 100 new cases the numbers are 48, 30, 14 and 8. Do they agree with the old records?
E = 45, 30, 15, 10. χ^{2} = 9/45 + 0/30 + 1/15 + 4/10 = 0.2 + 0 + 0.067 + 0.4 = **0.667**.
ν = 3, table value 7.82. As 0.667 < 7.82, the agreement is **good**.
:::

### Example 19: Is the traffic flow a Poisson distribution?

**Question.** The number of vehicles that arrived in each of 200 intervals of 10 seconds is given. Fit a Poisson distribution and test the goodness of fit at the 5% level.

| Vehicles x | 0 | 1 | 2 | 3 | 4 | 5 | Total |
|---|---|---|---|---|---|---|---|
| Intervals f | 52 | 67 | 48 | 20 | 8 | 5 | 200 |

**Solution.** Mean m = Σfx/Σf = (0 + 67 + 96 + 60 + 32 + 25)/200 = 280/200 = **1.4**

E(x) = 200 e^{−1.4}(1.4)^{x}/x!, with e^{−1.4} = 0.2466. The last class is "4 or more".

| x | 0 | 1 | 2 | 3 | 4 or more | Sum |
|---|---|---|---|---|---|---|
| O | 52 | 67 | 48 | 20 | 13 | 200 |
| E | 49.3 | 69.0 | 48.3 | 22.6 | 10.8 | 200 |
| (O − E)^{2}/E | 0.148 | 0.058 | 0.002 | 0.299 | 0.448 | 0.955 |

χ^{2} = **0.96**. One parameter (m) was estimated from the data, so ν = 5 − 1 − 1 = 3.

The table value is 7.82. As 0.96 < 7.82, the **Poisson distribution is a good fit**.

# 4.9 Which Test to Use?

| Question | Test | Assumptions |
|---|---|---|
| Is the mean equal to μ_{0}? n > 30 | z = (x̄ − μ_{0})/(s/√n) | Random sample, large n |
| Is the mean equal to μ_{0}? n ≤ 30, σ not known | t = (x̄ − μ_{0})/(s/√n), ν = n − 1 | Random sample, normal population |
| Is the proportion equal to P_{0}? | z = (p − P_{0})/√(P_{0}Q_{0}/n) | nP and nQ not too small (at least 5) |
| Do the frequencies agree with a theory? | χ^{2} = Σ(O − E)^{2}/E | Independent data, every E at least 5 |

**Limits of a test:** "accepted" does not mean "proved". It only means that the sample does not contradict H_{0}. With a very large sample even a small difference, of no practical importance, becomes significant.

:::note Common mistakes in this module
Using σ in place of σ/√n in the test for a mean.
Using z for a small sample when σ is not known. Use t.
Taking ν = n for the t-test. The right value is n − 1.
Using 1.96 for a one-tailed test at 5%. The right value is 1.645.
Using percentages in the χ^{2} formula. Only frequencies (counts) are allowed.
Not joining the classes with E less than 5.
Not writing the conclusion in words.
:::

# 4.10 Practice (with answers)

:::panel
1. **σ = 12 and n = 144. Find the SE of the mean.** 12/12 = 1.
2. **σ = 20 and SE = 5. Find n.** (20/5)^{2} = 16.
3. **How does the SE change if n becomes four times as large?** It becomes one half.
4. **x̄ = 40 and SE = 0.5. Find the 95% confidence limits.** 40 ± 0.98: 39.02 to 40.98.
5. **P = 0.5 and n = 100. Find the SE of the proportion.** √(0.25/100) = 0.05.
6. **A coin shows 58 heads in 100 throws. Is it fair at 5%?** z = 0.08/0.05 = 1.6 < 1.96: yes.
7. **z = 2.5 in a two-tailed test. Is it significant at 5% and at 1%?** At 5% yes, at 1% no (2.58).
8. **n = 10 and t = 2.5. Is it significant at 5%?** ν = 9 and 2.5 > 2.26: yes.
9. **A die is tested with χ^{2}. Find ν and the 5% value.** ν = 5 and 11.07.
10. **A good lot is rejected. Which error is it?** Type I error.
:::

# Quick Revision

:::panel
- Parameter: population. Statistic: sample. SE = SD of the sampling distribution.
- SE of the mean: σ/√n. SE of the proportion: √(PQ/n).
- Central limit theorem: for n ≥ 30, x̄ is nearly normal for any population.
- s^{2} with n − 1 is an unbiased estimate of σ^{2}.
- 95%: ±1.96 SE. 99%: ±2.58 SE. One-tailed 5%: 1.645.
- Type I: reject a true H_{0} (α). Type II: accept a false H_{0} (β).
- Small sample: t = (x̄ − μ)/(s/√n), ν = n − 1.
- χ^{2} = Σ(O − E)^{2}/E, ν = classes − 1 − estimated parameters, E ≥ 5.
:::

# 4.11 Important Exam Questions

:::panel
1. Define population, sample, parameter, statistic, bias and standard error.
2. Show that the sample mean is unbiased and that its variance is σ^{2}/n.
3. Find the sampling distribution of the mean for a small population and verify the SE.
4. State the central limit theorem. Use it to find a probability for a sample mean.
5. Explain point and interval estimation. State the properties of a good estimator.
6. Find the 95% and 99% confidence limits for a mean and for a proportion.
7. Explain null and alternative hypothesis, type I and type II errors, and level of significance.
8. Explain one-tailed and two-tailed tests with figures.
9. The mean and the SD of a large sample are given. Test a stated population mean.
10. The number of successes in n trials is given. Test a stated proportion.
11. State the properties of the t-distribution. Test the mean of a small sample.
12. Explain the chi-square test of goodness of fit and its conditions.
13. Test whether given frequencies are uniform, or agree with a given ratio.
14. Fit a Poisson distribution and test the goodness of fit.
:::
