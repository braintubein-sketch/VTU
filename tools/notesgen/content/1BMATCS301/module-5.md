---
code: 1BMATCS301
subject: Probability, Distributions and Statistics
scheme: VTU 2025 Scheme
module: 5
title: Statistical Inference
syllabus: Sampling distribution, standard error. Levels of significance. Testing of hypothesis. Test of significance. Confidence limits, simple sampling of attributes. Sampling variables, central limit theorem and confidence limits for unknown mean. Test of significance for large samples (mean, proportion). Comparison of large samples (mean, proportion). Test of significance for means of two small samples, Student’s t distribution, and chi-square distribution as a test of goodness of fit. (Texts: Walpole, Myers, Myers and Ye, Probability and Statistics for Engineers and Scientists, 9th edition; Spiegel and Stephens, Statistics, Schaum’s outline series)
---

# 5.1 Statistical Inference

**Statistical inference** is the process of **drawing conclusions about a population from a sample** taken from it. Studying every member of a population (all the chips a factory makes, every user of an app) is usually impossible or too costly, so we study a sample and generalise, with a known risk of error.

## 5.1.1 Basic terms

| Term | Meaning | Example |
|---|---|---|
| **Population (universe)** | The entire group under study | All CSE students in Karnataka |
| **Sample** | A part of the population actually examined | 400 students selected at random |
| **Parameter** | A constant describing the population (usually unknown) | Population mean μ, SD σ, proportion P |
| **Statistic** | A quantity computed from the sample | Sample mean x̄, sample SD s, sample proportion p |
| **Random sampling** | Every member has an equal chance of being selected | Selecting roll numbers by a random-number generator |
| **Sample size n** | Number of items in the sample | **Large sample: n > 30**; small sample: n ≤ 30 |

**Two main problems of inference:** (1) **estimation** of unknown parameters (point estimates and **confidence intervals**); (2) **testing of hypotheses** (deciding whether a claim about the population is supported by the sample).

# 5.2 Sampling Distribution and Standard Error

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

:::note Example 1 (a sampling distribution)
A population consists of the four numbers 2, 4, 6, 8. Consider all samples of size 2 drawn with replacement. Find the sampling distribution of the mean and verify that its mean is μ and its standard error is σ/√n.
μ = 5 and σ^{2} = (9 + 1 + 1 + 9)/4 = 5. There are 4^{2} = 16 samples; their means are distributed as:

| x̄ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Frequency | 1 | 2 | 3 | 4 | 3 | 2 | 1 |

Mean of the sample means = 80/16 = **5 = μ**. Variance of the sample means = 2.5 = σ^{2}/n = 5/2, so the **SE = √2.5 = 1.581 = σ/√n**.
(Without replacement, the 6 samples give means 3, 4, 5, 5, 6, 7 with variance 5/3 = (σ^{2}/n)(N − n)/(N − 1): the finite population correction.)
:::

:::fig The sampling distribution of the mean is narrower and bell-shaped
type: draw
size: 460 137
line 26 33.6 130 33.6 navy
poly 31.5 33.6 52.5 33.6 52.5 73.6 31.5 73.6 thin fill=blue
text 42 21 "2" center size=6.6
poly 55.5 33.6 76.5 33.6 76.5 73.6 55.5 73.6 thin fill=blue
text 66 21 "4" center size=6.6
poly 79.5 33.6 100.5 33.6 100.5 73.6 79.5 73.6 thin fill=blue
text 90 21 "6" center size=6.6
poly 103.5 33.6 124.5 33.6 124.5 73.6 103.5 73.6 thin fill=blue
text 114 21 "8" center size=6.6
text 78 125 "Population: 2, 4, 6, 8" center bold size=7.4
text 78 7 "mean 5, SD 2.236" center size=7
arrow 150 61.6 206 61.6 navy
text 178 75 "16 samples" center size=7
text 178 65 "of size 2" center size=7
line 222 33.6 426 33.6 navy
poly 227.5 33.6 252.5 33.6 252.5 53.6 227.5 53.6 thin fill=cream
text 240 21 "2" center size=6.6
poly 255.5 33.6 280.5 33.6 280.5 73.6 255.5 73.6 thin fill=cream
text 268 21 "3" center size=6.6
poly 283.5 33.6 308.5 33.6 308.5 93.6 283.5 93.6 thin fill=cream
text 296 21 "4" center size=6.6
poly 311.5 33.6 336.5 33.6 336.5 113.6 311.5 113.6 thin fill=cream
text 324 21 "5" center size=6.6
poly 339.5 33.6 364.5 33.6 364.5 93.6 339.5 93.6 thin fill=cream
text 352 21 "6" center size=6.6
poly 367.5 33.6 392.5 33.6 392.5 73.6 367.5 73.6 thin fill=cream
text 380 21 "7" center size=6.6
poly 395.5 33.6 420.5 33.6 420.5 53.6 395.5 53.6 thin fill=cream
text 408 21 "8" center size=6.6
text 324 125 "Means of the samples" center bold size=7.4
text 324 7 "mean 5, SD 2.236/√2 = 1.581 (standard error)" center size=7
:::

For large samples, by the **central limit theorem** (section 5.9), most statistics are approximately **normally distributed**, so the standard normal table can be used.

# 5.3 Testing of Hypothesis

## 5.3.1 Null and alternative hypotheses

A **statistical hypothesis** is an assumption about a population parameter, which may or may not be true.

- **Null hypothesis H_{0}:** the hypothesis of **no difference**, tested for possible rejection: "the coin is unbiased", "the new algorithm is no faster than the old one", "μ = 50".
- **Alternative hypothesis H_{1}:** what we accept if H_{0} is rejected. It may be **two-sided** (μ ≠ 50) or **one-sided** (μ > 50 or μ < 50).

## 5.3.2 Errors in testing

| Decision | H_{0} true | H_{0} false |
|---|---|---|
| Accept H_{0} | Correct decision | **Type II error** (probability β) |
| Reject H_{0} | **Type I error** (probability α) | Correct decision (power = 1 − β) |

- **Type I error:** rejecting H_{0} when it is true (a producer's risk: rejecting a good lot). Its probability is the **level of significance α**.
- **Type II error:** accepting H_{0} when it is false (a consumer's risk: accepting a bad lot).
- For a fixed sample size, decreasing α increases β; both can be reduced only by increasing n.

:::note Example 2 (Type I error, Type II error and power)
To test H_{0}: μ = 50 against H_{1}: μ = 52, a sample of 36 items is taken from a population with σ = 6, and H_{0} is rejected if x̄ > 51.645. Find α, β and the power of the test.
SE = 6/√36 = 1. α = P(x̄ > 51.645 | μ = 50) = P(Z > 1.645) = **0.05**.
β = P(x̄ ≤ 51.645 | μ = 52) = P(Z ≤ −0.355) = **0.3613**; power = 1 − β = **0.6387**. A larger sample would reduce the SE and so reduce β.
:::

## 5.3.3 Level of significance, critical region and one- and two-tailed tests

- The **level of significance α** is the maximum probability of a Type I error that we are willing to accept; usually **5% (0.05)** or **1% (0.01)**.
- The **critical region (rejection region)** is the set of values of the test statistic for which H_{0} is rejected; its area is α. The boundary values are the **critical values**.
- In a **two-tailed test** (H_{1}: μ ≠ μ_{0}), the critical region is split between both tails (α/2 in each). In a **one-tailed test** (H_{1}: μ > μ_{0}, right-tailed; or μ < μ_{0}, left-tailed), it lies entirely in one tail.

| Level of significance | Two-tailed critical value \|z\| | One-tailed critical value |
|---|---|---|
| 5% (0.05) | 1.96 | 1.645 |
| 1% (0.01) | 2.58 | 2.33 |
| 0.27% | 3.00 | 2.78 |

:::fig Two-tailed test at the 5% level: the shaded tails (area 0.025 each) are the critical region
type: draw
size: 160 66
line 6 10 154 10 thin
pline 10.0 10.1 12.0 10.1 14.0 10.2 16.0 10.3 18.0 10.4 20.0 10.5 22.0 10.7 24.0 10.9 26.0 11.1 28.0 11.5 30.0 11.9 32.0 12.5 34.0 13.1 36.0 13.9 38.0 14.8 40.0 15.9 42.0 17.2 44.0 18.7 46.0 20.3 48.0 22.2 50.0 24.2 52.0 26.5 54.0 28.9 56.0 31.4 58.0 34.0 60.0 36.6 62.0 39.3 64.0 41.9 66.0 44.3 68.0 46.7 70.0 48.7 72.0 50.5 74.0 52.0 76.0 53.0 78.0 53.7 80.0 53.9 82.0 53.7 84.0 53.0 86.0 52.0 88.0 50.5 90.0 48.7 92.0 46.7 94.0 44.3 96.0 41.9 98.0 39.3 100.0 36.6 102.0 34.0 104.0 31.4 106.0 28.9 108.0 26.5 110.0 24.2 112.0 22.2 114.0 20.3 116.0 18.7 118.0 17.2 120.0 15.9 122.0 14.8 124.0 13.9 126.0 13.1 128.0 12.5 130.0 11.9 132.0 11.5 134.0 11.1 136.0 10.9 138.0 10.7 140.0 10.5 142.0 10.4 144.0 10.3 146.0 10.2 148.0 10.1 150.0 10.1 navy
line 40.8 10 40.8 16.4 red
line 119.2 10 119.2 16.4 red
hatch 10 10 40.8 10 40.8 16.4 30 11.9 10 10.1
hatch 119.2 10 150 10 150 10.1 130 11.9 119.2 16.4
text 40.8 4 "z = −1.96" center size=6.2
text 119.2 4 "z = 1.96" center size=6.2
text 80 30 "acceptance region (0.95)" center bold size=6.2
text 22 20 "reject H0" center size=6
text 138 20 "reject H0" center size=6
:::

**One-tailed tests:** for H_{1}: μ > μ_{0} the whole 5% is in the right tail (reject if z > 1.645); for H_{1}: μ < μ_{0} it is in the left tail (reject if z < −1.645).

## 5.3.4 Procedure for a test of significance

1. Set up the **null hypothesis H_{0}** and the **alternative H_{1}** (decide whether the test is one- or two-tailed).
2. Choose the **level of significance α** (5% unless stated otherwise).
3. Compute the **test statistic** z = (statistic − parameter under H_{0})/SE.
4. Compare **|z|** with the **critical value** z_{α}.
5. **Conclusion:** if |z| > z_{α}, the difference is **significant**: reject H_{0}. If |z| ≤ z_{α}, the difference is **not significant** (could be due to sampling fluctuation): accept (do not reject) H_{0}.

For large samples, the rule of thumb is: |z| < 1.96 not significant at 5%; |z| > 2.58 highly significant (1%); |z| > 3 almost certainly significant.

## 5.3.5 The p-value

The **p-value** is the probability, assuming H_{0} is true, of obtaining a test statistic at least as extreme as the one observed. **Reject H_{0} if the p-value is less than α.** For a two-tailed z-test, p = 2P(Z > |z|). For example, z = 1.6 gives p = 0.1096 (> 0.05: not significant), z = 2.53 gives p = 0.0114 (significant at 5%, not at 1%) and z = 5.16 gives p ≈ 2.5 × 10^{−7} (highly significant). Statistical software reports p-values instead of comparing with tables.

# 5.4 Confidence Limits

A **confidence interval** is a range of values that contains the unknown parameter with a stated probability (the **confidence level**). For a large sample, a statistic t with standard error SE gives

**95% confidence limits: t ± 1.96 SE;  99% confidence limits: t ± 2.58 SE;  99.73% limits: t ± 3 SE.**

The interpretation of a 95% interval: if we took many samples and computed the interval each time, about 95% of the intervals would contain the true parameter.

## 5.4.1 Point and interval estimates; properties of good estimators

A **point estimate** is a single value of a statistic used to estimate a parameter (x̄ = 3.4 estimates μ). An **interval estimate** gives a range (confidence interval) together with the confidence level, which also shows how precise the estimate is.

A good estimator t of a parameter θ should be:

- **Unbiased:** E(t) = θ (on average it gives the true value). x̄ is unbiased for μ; for σ^{2}, the divisor n − 1 gives the unbiased estimate s^{2} = Σ(x − x̄)^{2}/(n − 1).
- **Consistent:** t gets closer to θ as n increases (its SE → 0).
- **Efficient:** among unbiased estimators, it has the smallest variance (the sample mean is more efficient than the sample median for normal data).
- **Sufficient:** it uses all the information in the sample about θ.

**Confidence limits for the difference of two means** (large samples): (x̄_{1} − x̄_{2}) ± 1.96 √(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) at 95%. For the samples of Example 14 below (means 68.0 and 67.5, SE 0.0968), the 95% limits for μ_{2} − μ_{1} are 0.5 ± 0.19, that is **0.31 to 0.69 inches**; since 0 is outside the interval, the means differ significantly, which agrees with the test.

# 5.5 Simple Sampling of Attributes

An **attribute** is a qualitative characteristic that an item either **has or does not have** (defective or good, spam or not, a rice eater or not). **Simple sampling** assumes that each item is drawn independently with the same probability P of having the attribute, so the number of successes X in a sample of n is binomial.

**Test for the number of successes:** mean np, SE √(npq): **z = (x − np)/√(npq)**.

**Test for the proportion of successes:** sample proportion p = x/n, mean P, SE √(PQ/n): **z = (p − P)/√(PQ/n)**.

**Confidence limits for the population proportion:** p ± 1.96√(pq/n) (95%), p ± 2.58√(pq/n) (99%), using the sample proportion when P is unknown.

:::note Example 3 (is the coin fair?)
A coin is tossed 400 times and turns up heads 216 times. Test at the 5% level whether the coin is unbiased.
H_{0}: the coin is unbiased (P = 1/2); H_{1}: P ≠ 1/2 (two-tailed).
n = 400, np = 200, √(npq) = √(400 × 1/2 × 1/2) = 10.
z = (216 − 200)/10 = **1.6**. Since |z| = 1.6 < 1.96, the difference is **not significant**: the coin may be regarded as **unbiased**.
:::

:::note Example 4 (births)
In a hospital, 480 female and 520 male babies were born in a week. Do these figures confirm the hypothesis that males and females are born in equal numbers?
H_{0}: P(male) = 1/2. n = 1000, np = 500, √(npq) = √250 = 15.81.
z = (520 − 500)/15.81 = **1.26 < 1.96**: not significant. The figures are **consistent** with equal numbers of male and female births.
:::

:::note Example 5 (top-quality articles)
Experience has shown that 20% of a manufactured product is of top quality. In one day's production of 400 articles, only 50 are of top quality. Show that either the day's production was not a representative sample or the hypothesis of 20% was wrong.
H_{0}: P = 0.2. np = 80, √(npq) = √(400 × 0.2 × 0.8) = 8.
z = (50 − 80)/8 = **−3.75**; |z| > 3, so the difference is **highly significant**: the sample is not representative or the 20% figure is wrong.
:::

:::note Example 6 (is the die biased?)
A die is thrown 9000 times and a 3 or a 4 is obtained 3220 times. Is the die biased?
H_{0}: the die is unbiased, so P(3 or 4) = 1/3. n = 9000, np = 3000, √(npq) = √(9000 × 1/3 × 2/3) = √2000 = 44.72.
z = (3220 − 3000)/44.72 = **4.92 > 3**: highly significant. The die is **almost certainly biased**.
:::

:::note Example 7 (a one-tailed claim)
A manufacturer claims that at least 95% of the equipment he supplies conforms to specifications. An examination of 200 pieces revealed 18 faulty. Test his claim at the 5% level.
H_{0}: P = 0.95 (conforming); H_{1}: P < 0.95 (left-tailed). p = 182/200 = 0.91; SE = √(0.95 × 0.05/200) = 0.01541.
z = (0.91 − 0.95)/0.01541 = **−2.60 < −1.645**: **reject** the claim; the proportion conforming is significantly less than 95%.
:::

:::note Example 8 (proportion of rice eaters)
In a random sample of 1000 people from a state, 540 are rice eaters and the rest wheat eaters. Can we conclude that rice and wheat are equally popular? Also find the 95% confidence limits for the proportion of rice eaters.
H_{0}: P = 0.5. p = 540/1000 = 0.54; SE = √(PQ/n) = √(0.25/1000) = 0.0158.
z = (0.54 − 0.50)/0.0158 = **2.53**. At 5%: 2.53 > 1.96, so **reject H_{0}** (rice is more popular). At 1%: 2.53 < 2.58, so H_{0} **would be accepted**: the conclusion depends on the level chosen.
95% limits: 0.54 ± 1.96√(0.54 × 0.46/1000) = 0.54 ± 0.0309 = **(0.509, 0.571)**.
:::

:::note Example 9 (limits for a proportion)
In a random sample of 500 apples from a large consignment, 65 were found bad. Estimate the proportion of bad apples in the consignment and assign limits within which it probably lies.
p = 65/500 = 0.13; SE = √(0.13 × 0.87/500) = 0.01504.
Probable (99.73%) limits: p ± 3SE = 0.13 ± 0.0451 = **0.085 to 0.175**: between **8.5% and 17.5%** of the apples are bad.
:::

:::note Example 10 (a claim about users)
An app company claims that 25% of its users use dark mode. In a survey of 1000 users, 280 used dark mode. Test the claim.
H_{0}: P = 0.25. SE = √(0.25 × 0.75/1000) = 0.01369. z = (0.28 − 0.25)/0.01369 = **2.19** (p-value 0.0285).
At 5% (1.96): **reject** the claim (the proportion is higher). At 1% (2.58): the claim cannot be rejected.
:::

# 5.6 Test of Significance for Large Samples: Single Mean

To test whether a large sample of size n with mean x̄ could have come from a population with mean μ (and SD σ):

**z = (x̄ − μ)/(σ/√n)**

If σ is unknown, the sample SD s is used in its place (valid for large n). **Confidence limits for μ:** x̄ ± 1.96 σ/√n (95%), x̄ ± 2.58 σ/√n (99%).

:::note Example 11 (single mean)
A sample of 900 members has a mean of 3.4 cm and SD 2.61 cm. Is the sample from a large population of mean 3.25 cm? Find the 95% confidence limits for the population mean.
H_{0}: μ = 3.25. SE = 2.61/√900 = 2.61/30 = 0.087.
z = (3.40 − 3.25)/0.087 = **1.72 < 1.96**: not significant. The sample **may be regarded as drawn** from this population.
95% limits for μ: 3.4 ± 1.96 × 0.087 = **3.229 to 3.571 cm**.
:::

:::note Example 12 (one-tailed test)
A manufacturer claims that the mean life of his bulbs is at least 1600 hours. A sample of 100 bulbs has a mean life of 1570 hours with SD 120 hours. Test the claim at the 5% level.
H_{0}: μ = 1600; H_{1}: μ < 1600 (left-tailed). SE = 120/√100 = 12.
z = (1570 − 1600)/12 = **−2.5**. The one-tailed critical value is −1.645; since −2.5 < −1.645, **reject H_{0}**: the claim is not supported.
:::

:::note Example 13 (mean IQ)
The mean IQ of a sample of 1600 children was 99. Is it likely that this was a random sample from a population with mean IQ 100 and SD 15?
H_{0}: μ = 100. SE = 15/√1600 = 0.375. z = (99 − 100)/0.375 = **−2.67**.
|z| = 2.67 > 2.58, so the difference is **significant even at the 1% level**: the sample is unlikely to be a random sample from this population.
:::

# 5.7 Comparison of Large Samples

## 5.7.1 Difference of two means

For two independent large samples (sizes n_{1}, n_{2}; means x̄_{1}, x̄_{2}), to test whether they come from populations with the same mean:

**z = (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2})**

If both samples come from the same population with SD σ, the SE is σ√(1/n_{1} + 1/n_{2}). If the σ's are unknown, the sample SDs s_{1}, s_{2} are used.

:::note Example 14 (difference of means)
The means of two large samples of 1000 and 2000 members are 67.5 and 68.0 inches. Can they be regarded as drawn from the same population of SD 2.5 inches?
H_{0}: μ_{1} = μ_{2}. SE = 2.5√(1/1000 + 1/2000) = 2.5 × 0.03873 = 0.0968.
z = (68.0 − 67.5)/0.0968 = **5.16 > 3**: highly significant. The samples **cannot** be regarded as drawn from the same population.
:::

:::note Example 15 (a test at the 1% level)
The average marks of 32 boys is 72 with SD 8, and that of 36 girls is 70 with SD 6. Test at the 1% level whether the boys perform better than the girls.
H_{0}: μ_{1} = μ_{2}; H_{1}: μ_{1} > μ_{2} (right-tailed). SE = √(64/32 + 36/36) = √3 = 1.732.
z = (72 − 70)/1.732 = **1.15 < 2.33**: not significant; the data do **not** show that boys perform better.
:::

:::note Example 16 (boys and girls)
In an intelligence test, 121 girls had mean score 75 with SD 8, and 81 boys had mean score 70 with SD 10. Is the difference between the means significant?
H_{0}: μ_{1} = μ_{2}. SE = √(8^{2}/121 + 10^{2}/81) = √(0.5289 + 1.2346) = 1.328.
z = (75 − 70)/1.328 = **3.77 > 2.58**: the difference is **highly significant**.
:::

## 5.7.2 Difference of two proportions

To test whether two sample proportions p_{1} = x_{1}/n_{1} and p_{2} = x_{2}/n_{2} differ significantly, the common population proportion is estimated by pooling: **P = (x_{1} + x_{2})/(n_{1} + n_{2})**, Q = 1 − P, and

**z = (p_{1} − p_{2})/√(PQ(1/n_{1} + 1/n_{2}))**

:::note Example 17 (two machines)
Machine A produced 16 defective articles in a batch of 500; machine B produced 3 defectives in a batch of 100. Is there a significant difference in their performance?
p_{1} = 16/500 = 0.032, p_{2} = 3/100 = 0.030. Pooled P = 19/600 = 0.0317, Q = 0.9683.
SE = √(0.0317 × 0.9683 × (1/500 + 1/100)) = √(0.0317 × 0.9683 × 0.012) = 0.0192.
z = (0.032 − 0.030)/0.0192 = **0.10**: not significant. There is **no significant difference** between the machines.
:::

:::note Example 18 (A/B test of two web page designs)
A website shows design A to 2000 visitors, of whom 300 sign up, and design B to another 2000 visitors, of whom 360 sign up. Is design B significantly better?
p_{1} = 0.15, p_{2} = 0.18; pooled P = 660/4000 = 0.165, Q = 0.835.
SE = √(0.165 × 0.835 × (1/2000 + 1/2000)) = 0.01174. z = (0.18 − 0.15)/0.01174 = **2.56**.
At the 5% level (1.96, two-tailed), the difference is **significant**: design B is better. At the 1% level (2.58) it is just short of significance. (Companies run such A/B tests constantly to choose web designs.)
:::

:::note Example 19 (smokers at two universities)
In a sample of 400 students of one university, 80 were smokers; in a sample of 600 students of another, 90 were smokers. Do the universities differ significantly in the proportion of smokers?
p_{1} = 0.20, p_{2} = 0.15; pooled P = 170/1000 = 0.17, Q = 0.83.
SE = √(0.17 × 0.83 × (1/400 + 1/600)) = 0.02425; z = 0.05/0.02425 = **2.06**.
Significant at 5% (2.06 > 1.96) but **not at 1%** (2.06 < 2.58).
:::

## 5.7.3 Sample size for a desired precision

To estimate a proportion within a margin E with 95% confidence, we need 1.96√(PQ/n) ≤ E, that is **n ≥ 1.96^{2} PQ/E^{2}**. When nothing is known about P, use P = 0.5 (which makes PQ largest).

:::note Example 20 (how many to survey?)
How many students must be surveyed to estimate the proportion who use a particular app within ±3% with 95% confidence?
n ≥ (1.96)^{2} × 0.25/(0.03)^{2} = 3.8416 × 0.25/0.0009 = 1067.1, so at least **1068 students**.
:::

## 5.7.4 Summary of large-sample tests

| Test | H_{0} | Test statistic z |
|---|---|---|
| Number of successes | Probability = P | (x − nP)/√(nPQ) |
| Proportion | Proportion = P | (p − P)/√(PQ/n) |
| Single mean | μ = μ_{0} | (x̄ − μ_{0})/(σ/√n) |
| Two means | μ_{1} = μ_{2} | (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) |
| Two proportions | P_{1} = P_{2} | (p_{1} − p_{2})/√(PQ(1/n_{1} + 1/n_{2})), P pooled |

# 5.8 Sampling Variables and Degrees of Freedom

When a sample is drawn at random from a population, each observation x_{1}, x_{2}, ..., x_{n} is itself a random variable (it would change if a different sample were drawn). These are the **sampling variables**. Statistics computed from them, such as x̄ = (x_{1} + ... + x_{n})/n and s^{2}, are also random variables with their own sampling distributions.

- **Unbiased estimate of the population variance:** s^{2} = Σ(x − x̄)^{2}/(n − 1). Dividing by n − 1 (not n) makes E(s^{2}) = σ^{2}.
- **Degrees of freedom (ν):** the number of independent values that can vary freely. Once x̄ is fixed, only n − 1 of the deviations x − x̄ are free (their sum is zero), so s^{2} has **ν = n − 1** degrees of freedom. In general, ν = number of observations − number of constraints (parameters estimated).

**Why divide by n − 1?** Σ(x − x̄)^{2} = Σ(x − μ)^{2} − n(x̄ − μ)^{2}. Taking expectations: E[Σ(x − μ)^{2}] = nσ^{2} and E[n(x̄ − μ)^{2}] = n(σ^{2}/n) = σ^{2}, so E[Σ(x − x̄)^{2}] = (n − 1)σ^{2}. Hence E[Σ(x − x̄)^{2}/(n − 1)] = σ^{2}: s^{2} is **unbiased**, while the divisor n would underestimate σ^{2}.

**Large and small samples:** the large-sample tests assume n > 30, so that s ≈ σ and the statistic is nearly normal. For **small samples (n ≤ 30)** these approximations fail, and **exact sampling distributions** are used: **Student's t** and **chi-square (χ^{2})**. They assume that the parent population is normal.

# 5.9 The Central Limit Theorem

**Central limit theorem (CLT):** if x̄ is the mean of a random sample of size n from **any population** with mean μ and finite standard deviation σ, then as n increases, the distribution of x̄ approaches the **normal distribution with mean μ and standard deviation σ/√n**:

**z = (x̄ − μ)/(σ/√n) → N(0, 1) as n → ∞.**

- It holds whatever the shape of the parent population (skewed, discrete, uniform...). In practice the approximation is good for **n ≥ 30**.
- If the parent population is itself normal, x̄ is exactly normal for every n.
- The CLT is the reason the normal distribution is so widely used, and it justifies the large-sample z-tests. It also explains why averages (of response times, measurements, survey answers) behave normally.

:::note Example 21 (using the CLT)
The time to process a request on a server has mean 50 ms and SD 12 ms (its distribution is skewed). Find the probability that the mean of 36 requests exceeds 53 ms.
By the CLT, x̄ is approximately N(50, (12/√36)^{2}) = N(50, 2^{2}).
z = (53 − 50)/2 = 1.5; P(x̄ > 53) = 0.5 − 0.4332 = **0.0668**.
:::

:::note Example 22 (probability for a sample mean)
A population has mean 75 and variance 25. A random sample of 100 is taken. Find the probability that the sample mean lies between 74 and 76.
SE = 5/√100 = 0.5. z = (74 − 75)/0.5 = −2 and (76 − 75)/0.5 = 2. P = 2 × 0.4772 = **0.9544**.
:::

# 5.10 Student's t Distribution

If x̄ and s are the mean and the (unbiased) SD of a random sample of size n from a **normal population** with mean μ, then

**t = (x̄ − μ)/(s/√n)**, with s^{2} = Σ(x − x̄)^{2}/(n − 1),

follows **Student's t distribution with ν = n − 1 degrees of freedom**. It was found by W. S. Gosset (1908), who published under the pen name "Student".

(Some textbooks use the sample SD with divisor n, written S; then the same statistic is t = (x̄ − μ)√(n − 1)/S. Both give the same value.)

**Properties of the t distribution:**

1. Like the normal curve, it is **bell-shaped and symmetric about t = 0**, and ranges from −∞ to ∞.
2. It has **heavier tails** than the normal curve (more probability far from 0), so its critical values are larger than 1.96.
3. Its shape depends on ν; **as ν → ∞ (ν > 30 in practice), it approaches the standard normal distribution**.
4. Mean 0; variance ν/(ν − 2) for ν > 2 (greater than 1).

:::fig The t distribution (3 degrees of freedom, red) compared with the standard normal curve (blue): t has a lower peak and heavier tails
type: draw
size: 160 62
line 6 8 154 8 thin
pline 12.0 8.0 15.4 8.0 18.8 8.1 22.2 8.1 25.6 8.3 29.0 8.5 32.4 8.9 35.8 9.5 39.2 10.5 42.6 11.9 46.0 13.9 49.4 16.7 52.8 20.2 56.2 24.5 59.6 29.4 63.0 34.6 66.4 39.9 69.8 44.7 73.2 48.5 76.6 51.0 80.0 51.9 83.4 51.0 86.8 48.5 90.2 44.7 93.6 39.9 97.0 34.6 100.4 29.4 103.8 24.5 107.2 20.2 110.6 16.7 114.0 13.9 117.4 11.9 120.8 10.5 124.2 9.5 127.6 8.9 131.0 8.5 134.4 8.3 137.8 8.1 141.2 8.1 144.6 8.0 148.0 8.0 blue
pline 12.0 9.0 15.4 9.2 18.8 9.4 22.2 9.7 25.6 10.1 29.0 10.5 32.4 11.1 35.8 11.8 39.2 12.7 42.6 13.9 46.0 15.4 49.4 17.3 52.8 19.8 56.2 22.8 59.6 26.5 63.0 30.7 66.4 35.5 69.8 40.2 73.2 44.4 76.6 47.4 80.0 48.4 83.4 47.4 86.8 44.4 90.2 40.2 93.6 35.5 97.0 30.7 100.4 26.5 103.8 22.8 107.2 19.8 110.6 17.3 114.0 15.4 117.4 13.9 120.8 12.7 124.2 11.8 127.6 11.1 131.0 10.5 134.4 10.1 137.8 9.7 141.2 9.4 144.6 9.2 148.0 9.0 red
line 80 8 80 52 center
text 80 3 "0" center size=6.2
text 112 44 "normal" size=6.2
text 120 22 "t (ν = 3)" size=6.2
:::

**Critical values of t (two-tailed) at the 5% and 1% levels:**

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 15 | 20 | 30 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| t_{0.05} | 12.71 | 4.30 | 3.18 | 2.78 | 2.57 | 2.45 | 2.36 | 2.31 | 2.26 | 2.23 | 2.20 | 2.18 | 2.13 | 2.09 | 2.04 |
| t_{0.01} | 63.66 | 9.92 | 5.84 | 4.60 | 4.03 | 3.71 | 3.50 | 3.36 | 3.25 | 3.17 | 3.11 | 3.05 | 2.95 | 2.85 | 2.75 |

(For a one-tailed test at 5%, use the two-tailed value at 10%: for example 1.83 for ν = 9.)

## 5.10.1 Test of significance of a single mean (small sample)

H_{0}: μ = μ_{0}. Compute t = (x̄ − μ_{0})/(s/√n) and compare |t| with t_{α}(n − 1). If |t| > t_{α}, reject H_{0}.

## 5.10.2 Confidence limits for an unknown mean

When σ is unknown and the sample is small, the **95% confidence limits for μ** are

**x̄ ± t_{0.05}(n − 1) × s/√n**, and the 99% limits use t_{0.01}.

:::note Example 23 (heights: test and confidence limits)
Ten individuals chosen at random from a population have heights (inches) 63, 63, 66, 67, 68, 69, 70, 70, 71, 71. Test at the 5% level whether the mean height of the population is 66 inches, and find the 95% confidence limits for the mean.
x̄ = 678/10 = 67.8. Σ(x − x̄)^{2} = 81.6, so s^{2} = 81.6/9 = 9.067, **s = 3.011**.
H_{0}: μ = 66. t = (67.8 − 66)/(3.011/√10) = 1.8/0.9522 = **1.89**. For ν = 9, t_{0.05} = 2.26.
Since 1.89 < 2.26, **H_{0} is accepted**: the mean height may be 66 inches.
95% limits: 67.8 ± 2.262 × 0.9522 = 67.8 ± 2.154 = **65.65 to 69.95 inches** (66 lies inside, consistent with the test).
:::

:::note Example 24 (washers)
A machine is set to produce washers of mean thickness 0.50 mm. A sample of 10 washers has mean thickness 0.53 mm and SD (divisor n − 1) 0.0316 mm. Is the machine working properly?
t = (0.53 − 0.50)/(0.0316/√10) = 0.03/0.01 = **3.0** > t_{0.05}(9) = 2.26: **significant**. The machine needs adjustment.
:::

:::note Example 25 (IQs of ten boys)
A random sample of 10 boys had IQs 70, 120, 110, 101, 88, 83, 95, 98, 107, 100. Do these data support the assumption of a population mean IQ of 100? Find the 95% confidence limits for the mean IQ.
x̄ = 972/10 = 97.2; Σ(x − x̄)^{2} = 1833.6; s = √(1833.6/9) = 14.27.
t = (97.2 − 100)/(14.27/√10) = −2.8/4.514 = **−0.62**; |t| < 2.26 (ν = 9): **accept** H_{0}; the data support a mean IQ of 100.
95% limits: 97.2 ± 2.262 × 4.514 = **86.99 to 107.41**.
:::

:::note Example 26 (nine values)
A sample of nine values is 45, 47, 50, 52, 48, 47, 49, 53, 51. Does the mean differ significantly from 47.5?
x̄ = 442/9 = 49.11; Σ(x − x̄)^{2} = 54.89; s = √(54.89/8) = 2.619.
t = (49.11 − 47.5)/(2.619/3) = **1.85** < t_{0.05}(8) = 2.31: **not significant**.
:::

:::note Example 27 (was the advertising campaign successful?)
The mean weekly sales of soap bars in stores was 146.3 bars per store. After an advertising campaign, the mean weekly sales in 22 stores increased to 153.7, with SD (divisor n) 17.2. Was the campaign successful?
H_{0}: μ = 146.3; H_{1}: μ > 146.3 (right-tailed). Using the divisor-n form: t = (x̄ − μ)√(n − 1)/S = (153.7 − 146.3)√21/17.2 = **1.97**.
One-tailed t_{0.05}(21) = 1.72. Since 1.97 > 1.72, **reject H_{0}**: the campaign was successful.
:::

# 5.11 Test of Significance for the Means of Two Small Samples

To test whether two independent small samples (sizes n_{1}, n_{2}; means x̄_{1}, x̄_{2}) come from normal populations with the **same mean** (and an equal, unknown variance):

**t = (x̄_{1} − x̄_{2})/(s_{p} √(1/n_{1} + 1/n_{2}))**, with **ν = n_{1} + n_{2} − 2**,

where the **pooled variance** is **s_{p}^{2} = [Σ(x_{1} − x̄_{1})^{2} + Σ(x_{2} − x̄_{2})^{2}]/(n_{1} + n_{2} − 2)**.

:::note Example 28 (two sorting programs)
The running times (ms) of two sorting programs on similar inputs were: A: 12, 15, 11, 14, 13, 16; B: 10, 12, 11, 9, 13, 10, 11. Is there a significant difference between their mean running times?
n_{1} = 6, x̄_{1} = 81/6 = 13.5, Σ(x_{1} − x̄_{1})^{2} = 17.5. n_{2} = 7, x̄_{2} = 76/7 = 10.857, Σ(x_{2} − x̄_{2})^{2} = 10.857.
s_{p}^{2} = (17.5 + 10.857)/11 = 2.578, s_{p} = 1.606. SE = 1.606√(1/6 + 1/7) = 0.8933.
t = (13.5 − 10.857)/0.8933 = **2.96**; ν = 11, t_{0.05} = 2.20.
Since 2.96 > 2.20, the difference is **significant**: program B is faster.
:::

:::note Example 29 (two horses)
Two horses A and B were timed (seconds) on a track. A: 28, 30, 32, 33, 33, 29, 34; B: 29, 30, 30, 24, 27, 29. Test whether the two horses have the same running capacity.
x̄_{A} = 219/7 = 31.29, SS_{A} = 31.43; x̄_{B} = 169/6 = 28.17, SS_{B} = 26.83.
s_{p}^{2} = (31.43 + 26.83)/11 = 5.297; SE = √(5.297(1/7 + 1/6)) = 1.281.
t = (31.29 − 28.17)/1.281 = **2.44** > t_{0.05}(11) = 2.20: **significant**; the horses differ (B is faster).
:::

:::note Example 30 (two makes of bulbs)
A sample of 8 bulbs of make A had mean life 1234 hours (s = 36), and 10 bulbs of make B had mean life 1036 hours (s = 40). Is the difference significant?
s_{p}^{2} = (7 × 36^{2} + 9 × 40^{2})/16 = (9072 + 14 400)/16 = 1467; SE = √(1467(1/8 + 1/10)) = 18.17.
t = (1234 − 1036)/18.17 = **10.9** > t_{0.05}(16) = 2.12: **highly significant**; make A lasts longer.
:::

**Confidence limits for the difference of two means (small samples):** (x̄_{1} − x̄_{2}) ± t_{0.05}(n_{1} + n_{2} − 2) × s_{p}√(1/n_{1} + 1/n_{2}). For the two horses, the 95% limits for μ_{A} − μ_{B} are 3.12 ± 2.201 × 1.281 = **0.30 to 5.94 seconds**; zero is outside the interval, which agrees with the significant t-test. (For the ten IQs, the 99% limits use t_{0.01}(9) = 3.25: 97.2 ± 3.25 × 4.514 = **82.53 to 111.87**.)

## 5.11.1 Paired t-test

When the two samples are **paired** (the same items measured twice, such as before and after a change), work with the differences d = x − y: t = d̄/(s_{d}/√n) with ν = n − 1, where s_{d} is the SD of the differences.

:::note Example 31 (old and new compiler)
Six programs were timed (seconds) with an old and a new compiler: old 12.1, 10.4, 15.2, 9.8, 11.5, 13.0; new 11.3, 10.1, 14.0, 9.9, 10.6, 12.1. Does the new compiler give significantly faster programs?
d = old − new: 0.8, 0.3, 1.2, −0.1, 0.9, 0.9. d̄ = 0.667, s_{d} = 0.4761.
t = 0.667/(0.4761/√6) = **3.43** > t_{0.05}(5) = 2.57: **significant**; the new compiler is faster.
:::

:::note Example 32 (comparing two machine-learning models)
Two models were evaluated on the same five datasets, with accuracies (%) A: 82, 85, 78, 90, 88 and B: 80, 84, 75, 88, 85. Is model A significantly more accurate?
d = A − B: 2, 1, 3, 2, 3; d̄ = 2.2; s_{d} = √(2.8/4) = 0.8367.
t = 2.2/(0.8367/√5) = **5.88** > t_{0.05}(4) = 2.78: **significant**; model A is better. (Using a paired test is essential here: the datasets differ in difficulty, and pairing removes that variation.)
:::

# 5.12 Chi-Square Distribution

If x_{1}, ..., x_{n} is a random sample from a normal population with SD σ, then χ^{2} = Σ(x − x̄)^{2}/σ^{2} follows the **chi-square distribution with ν = n − 1 degrees of freedom**. More generally, the sum of squares of ν independent standard normal variables has a χ^{2} distribution with ν degrees of freedom.

**Properties:** χ^{2} takes only **non-negative** values (0 to ∞); the curve is **positively skewed**, becoming more symmetric as ν increases; **mean = ν, variance = 2ν**; for large ν it approaches the normal distribution.

**Critical values of χ^{2} at the 5% and 1% levels:**

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 9 |
|---|---|---|---|---|---|---|---|
| χ^{2}_{0.05} | 3.84 | 5.99 | 7.82 | 9.49 | 11.07 | 12.59 | 16.92 |
| χ^{2}_{0.01} | 6.63 | 9.21 | 11.34 | 13.28 | 15.09 | 16.81 | 21.67 |

## 5.12.1 Chi-square test of goodness of fit

The χ^{2} test checks **how well an observed frequency distribution agrees with the frequencies expected under a hypothesis** (a fair die, a Mendelian ratio, a binomial or Poisson model):

**χ^{2} = Σ (O_{i} − E_{i})^{2}/E_{i}**

where O_{i} are the observed and E_{i} the expected frequencies (ΣO = ΣE).

- **Degrees of freedom:** ν = (number of classes) − 1 − (number of parameters estimated from the data). For a binomial fit with p estimated, subtract one more; for a Poisson fit with m estimated, one more.
- **Decision:** if χ^{2} (calculated) < χ^{2}_{α}(ν), the fit is **good** (H_{0} accepted); otherwise the deviations are significant.
- **Conditions:** the observations are independent; the total frequency is reasonably large (N ≥ 50); **each expected frequency should be at least 5** (smaller classes are merged with neighbours, reducing ν); the constraints on the cell frequencies are linear.

:::fig The chi-square test at the 5% level: large values lead to rejection
type: draw
size: 460 126.6
arrow 30 22.6 430 22.6 navy
arrow 40 14.6 40 120.6 navy
poly 250.3 22.6 250.3 32.7 258.3 31.2 266.3 30 274.3 28.9 282.2 28 290.2 27.2 298.2 26.5 306.2 25.9 314.2 25.4 322.2 25 330.1 24.6 338.1 24.3 346.1 24 354.1 23.8 362.1 23.6 370 23.4 378 23.3 386 23.2 394 23.1 401.9 23 409.9 23 409.9 22.6 thin fill=pink
pline 40.0 22.6 43.8 28.2 47.6 36.9 51.4 46.4 55.2 55.8 59.0 64.5 62.8 72.5 66.6 79.5 70.4 85.5 74.2 90.5 78.0 94.6 81.8 97.7 85.6 100 89.4 101.6 93.2 102.5 97.0 102.8 100.8 102.5 104.6 101.8 108.4 100.7 112.2 99.2 116.0 97.5 119.8 95.5 123.6 93.3 127.4 91 131.2 88.6 135.0 86.1 138.8 83.5 142.6 80.9 146.4 78.3 150.2 75.7 154.0 73.2 157.8 70.7 161.6 68.2 165.4 65.8 169.2 63.5 173.0 61.3 176.8 59.1 180.6 57 184.4 55 188.2 53.1 192.0 51.3 195.8 49.5 199.6 47.8 203.4 46.3 207.2 44.8 211.0 43.3 214.8 42 218.6 40.7 222.4 39.5 226.2 38.4 230.0 37.3 233.8 36.3 237.6 35.4 241.4 34.5 245.2 33.7 249.0 32.9 252.8 32.2 256.6 31.5 260.4 30.9 264.2 30.3 268.0 29.7 271.8 29.2 275.6 28.7 279.4 28.3 283.2 27.9 287.0 27.5 290.8 27.1 294.6 26.8 298.4 26.5 302.2 26.2 306.0 25.9 309.8 25.7 313.6 25.4 317.4 25.2 321.2 25 325.0 24.8 328.8 24.7 332.6 24.5 336.4 24.3 340.2 24.2 344.0 24.1 347.8 24 351.6 23.9 355.4 23.8 359.2 23.7 363.0 23.6 366.8 23.5 370.6 23.4 374.4 23.4 378.2 23.3 382.0 23.3 385.8 23.2 389.6 23.2 393.4 23.1 397.2 23.1 401.0 23 404.8 23 408.6 23 412.4 22.9 navy
line 250.3 22.6 250.3 56.6 red
text 250.3 7 "11.07" center bold size=7.2
text 119.8 36 "H0 is accepted" center size=7.2
text 254.7 60 "critical region, area 0.05" left size=7
text 157.8 96 "chi-square curve, 5 degrees of freedom" left bold size=7.2
text 424 8 "value of χ²" right size=7
:::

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

:::note Example 35 (are accidents uniform over the week?)
The numbers of accidents on the seven days of a week were 14, 16, 8, 12, 11, 9 and 14 (total 84). Test whether accidents are uniformly distributed over the week.
E = 84/7 = 12 each. χ^{2} = (4 + 16 + 16 + 0 + 1 + 9 + 4)/12 = 50/12 = **4.17**.
ν = 6, χ^{2}_{0.05} = 12.59. Since 4.17 < 12.59, the accidents **may be uniformly distributed**.
:::

:::note Example 36 (goodness of fit of a Poisson distribution)
Test the goodness of fit of the Poisson distribution fitted to the typing errors on 200 pages (observed 109, 65, 22, 3, 1 for 0, 1, 2, 3, 4 errors; m = 0.61).
Expected frequencies: 108.67, 66.29, 20.22, 4.11, 0.63. The last classes have expected frequencies below 5, so classes 2, 3 and 4 are merged: observed 26, expected 25.04.
χ^{2} = (109 − 108.67)^{2}/108.67 + (65 − 66.29)^{2}/66.29 + (26 − 25.04)^{2}/25.04 = 0.001 + 0.025 + 0.037 = **0.063**.
ν = 3 classes − 1 − 1 (m estimated) = 1; χ^{2}_{0.05} = 3.84. The Poisson fit is **very good**.
:::

:::note Example 37 (beans in four groups)
Theory predicts that beans fall into four groups A, B, C, D in the ratio 9 : 3 : 3 : 1. In an experiment with 1600 beans, the numbers were 882, 313, 287 and 118. Do the results support the theory?
Expected: 900, 300, 300, 100. χ^{2} = 18^{2}/900 + 13^{2}/300 + 13^{2}/300 + 18^{2}/100 = 0.360 + 0.563 + 0.563 + 3.240 = **4.73**.
ν = 3; χ^{2}_{0.05} = 7.82. Since 4.73 < 7.82, the results **support** the theory.
:::

:::note Example 38 (testing a fitted binomial distribution)
Test the goodness of fit of the binomial distribution fitted to a set of data (observed 5, 29, 36, 25, 5; expected 6.77, 26.00, 37.47, 24.00, 5.76).
χ^{2} = 1.77^{2}/6.77 + 3^{2}/26.00 + 1.47^{2}/37.47 + 1^{2}/24.00 + 0.76^{2}/5.76 = 0.463 + 0.346 + 0.058 + 0.042 + 0.100 = **1.01**.
ν = 5 − 1 − 1 (p estimated) = 3; χ^{2}_{0.05} = 7.82. The binomial fit is **good**.
:::

**Steps of the χ^{2} goodness-of-fit test:** (1) state H_{0} (the data follow the given distribution or ratio); (2) compute the expected frequencies E from H_{0} (fitting parameters if needed); (3) merge classes with E < 5; (4) compute χ^{2} = Σ(O − E)^{2}/E; (5) find ν = classes − 1 − parameters estimated; (6) compare with χ^{2}_{α}(ν): accept H_{0} if smaller.

**Where these tests are used in computer science:** t-tests compare the running times of two algorithms or the accuracies of two machine-learning models over several runs; paired tests compare two systems on the same benchmark inputs; χ^{2} tests check whether a random-number generator produces uniform digits.

:::note Example 39 (testing a random-number generator)
A random-number generator produced 200 digits with the frequencies 18, 19, 23, 21, 16, 25, 22, 20, 21, 15 for the digits 0 to 9. Are the digits uniformly distributed?
E = 20 for each digit. χ^{2} = (4 + 1 + 9 + 1 + 16 + 25 + 4 + 0 + 1 + 25)/20 = 86/20 = **4.3**.
ν = 9; χ^{2}_{0.05} = 16.92. Since 4.3 < 16.92, the generator passes this test of uniformity.
:::

# 5.13 Which test to use?

| Situation | Test | Statistic |
|---|---|---|
| Mean of a large sample (n > 30) | z-test | (x̄ − μ)/(σ/√n) |
| Mean of a small sample, σ unknown | t-test | (x̄ − μ)/(s/√n), ν = n − 1 |
| Two small independent samples | Two-sample t-test | pooled s_{p}, ν = n_{1} + n_{2} − 2 |
| Same items measured twice | Paired t-test | d̄/(s_{d}/√n), ν = n − 1 |
| Observed vs expected frequencies | χ^{2} goodness of fit | Σ(O − E)^{2}/E |
| Two large samples | z-test | (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) |
| Proportion, large sample | z-test | (p − P)/√(PQ/n) |

:::note Common mistakes in this module
- Using z instead of t for small samples.
- Forgetting that ν = n − 1, or n_{1} + n_{2} − 2 for two samples.
- Comparing with 1.96 in a one-tailed test. The 5% value is then 1.645.
- Using p in place of P in the standard error of a test for a proportion.
- Not merging the classes with expected frequencies below 5.
- Forgetting to subtract the estimated parameters from ν in a goodness-of-fit test.
- Using an unpaired test for paired data.
- Saying that H_{0} is proved. It is only not rejected.
:::

# 5.14 Practice (with answers)

:::panel
1. A coin is tossed 256 times and gives 132 heads. Is it unbiased? Answer: z = 0.5; not significant: unbiased.
2. In a sample of 600 men from a city, 325 are smokers; in another city, 200 of 500. Do the proportions differ significantly? Answer: p_{1} = 0.542, p_{2} = 0.4, z ≈ 4.7: significant.
3. Find the 99% confidence limits for the mean of a population if a sample of 400 has mean 40 and SD 8. Answer: 40 ± 2.58 × 0.4 = 38.97 to 41.03.
4. The SE of the mean of a sample of 64 from a population with SD 16 is? Answer: 2.
5. What is the probability of a Type I error at the 1% level? Answer: 0.01.
6. A sample of 16 items has mean 103 and s = 8. Test μ = 100 at 5%. Answer: t = 1.5 < 2.13 (ν = 15): accept.
7. Find the 95% confidence limits for μ from n = 9, x̄ = 20, s = 3. Answer: 20 ± 2.306 × 1 = 17.69 to 22.31.
8. A coin tossed 100 times gives 60 heads. Use χ^{2} to test fairness. Answer: χ^{2} = 4 > 3.84: biased at 5%.
9. Two samples of sizes 5 and 7 have sums of squares of deviations 24 and 36. Find the pooled variance and ν. Answer: s_{p}^{2} = 60/10 = 6; ν = 10.
10. In 100 tosses of a coin there are 45 heads. Test fairness with χ^{2}. Answer: χ^{2} = 1.0 < 3.84: fair.
:::

# Quick Revision

:::panel
- Population, sample, parameter (μ, σ, P), statistic (x̄, s, p); large sample n > 30.
- Sampling distribution; standard error = SD of a statistic: σ/√n, √(npq), √(PQ/n), √(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}), √(PQ(1/n_{1} + 1/n_{2})).
- H_{0} (no difference) vs H_{1} (one- or two-sided). Type I error α (reject true H_{0}); Type II error β (accept false H_{0}); power 1 − β.
- Critical values: two-tailed 1.96 (5%), 2.58 (1%); one-tailed 1.645 (5%), 2.33 (1%).
- Procedure: H_{0}, H_{1}, α, z = (statistic − parameter)/SE, compare |z| with the critical value, conclude.
- Confidence limits: statistic ± 1.96 SE (95%), ± 2.58 SE (99%), ± 3 SE (99.73%).
- Attributes: z = (x − np)/√(npq) or (p − P)/√(PQ/n). Mean: z = (x̄ − μ)/(σ/√n). Two means: z = (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}). Two proportions: pooled P.
- Sample size for a proportion: n ≥ 1.96^{2}PQ/E^{2}.
- Sampling variables; unbiased s^{2} = Σ(x − x̄)^{2}/(n − 1); degrees of freedom ν = observations − constraints.
- CLT: x̄ from any population is approximately N(μ, σ^{2}/n) for large n.
- t = (x̄ − μ)/(s/√n), ν = n − 1: symmetric, heavier tails than normal, → normal as ν grows; t_{0.05}(9) = 2.26.
- Confidence limits for an unknown mean: x̄ ± t_{0.05}(n − 1) s/√n.
- Two small samples: t = (x̄_{1} − x̄_{2})/(s_{p}√(1/n_{1} + 1/n_{2})), s_{p}^{2} = (SS_{1} + SS_{2})/(n_{1} + n_{2} − 2), ν = n_{1} + n_{2} − 2. Paired: t = d̄/(s_{d}/√n).
- χ^{2} = Σ(O − E)^{2}/E; ν = classes − 1 − parameters; merge classes with E < 5; mean ν, variance 2ν; χ^{2}_{0.05}: 3.84 (1), 5.99 (2), 7.82 (3), 9.49 (4), 11.07 (5).
:::

# 5.15 Important Exam Questions

:::panel
1. Define population, sample, parameter, statistic, sampling distribution and standard error. Give the standard errors of common statistics.
2. Explain the null and alternative hypotheses, Type I and Type II errors, level of significance and critical region.
3. Explain one-tailed and two-tailed tests and the procedure for testing a hypothesis.
4. Explain confidence limits for large samples.
5. Problems on the sampling of attributes: tests for the number and proportion of successes (coins, dice, defective items, opinion polls).
6. Problems on the test of significance of a single mean and confidence limits for the mean.
7. Problems on the difference of two means and of two proportions.
8. State the central limit theorem and explain its importance, with an example.
9. Define Student's t distribution and state its properties. Explain the t-test for a single mean and confidence limits for an unknown mean.
10. Explain the t-test for the difference of means of two small samples.
11. Define the chi-square distribution and state its properties and the conditions for the χ^{2} test.
12. Explain the χ^{2} test of goodness of fit. Problems: dice, Mendelian ratios, uniform distribution, fitted binomial or Poisson distributions.
13. Numerical problems on t-tests (single mean, two means, paired) and χ^{2} goodness of fit.
:::
