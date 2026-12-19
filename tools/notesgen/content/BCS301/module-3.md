---
code: BCS301
subject: Mathematics for Computer Science
scheme: VTU 2022 Scheme
module: 3
title: Statistical Inference 1 (Large Samples)
syllabus: Introduction, sampling distribution, standard error, testing of hypothesis, levels of significance, tests of significance, confidence limits, simple sampling of attributes, test of significance for large samples, comparison of large samples. (Text: Walpole, Myers, Myers and Ye; Ref: B. S. Grewal, Higher Engineering Mathematics; S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics)
---

# 3.1 Introduction

**Statistical inference** is the process of **drawing conclusions about a population from a sample** taken from it. Studying every member of a population (all the chips a factory makes, every user of an app) is usually impossible or too costly, so we study a sample and generalise, with a known risk of error.

## 3.1.1 Basic terms

| Term | Meaning | Example |
|---|---|---|
| **Population (universe)** | The entire group under study | All CSE students in Karnataka |
| **Sample** | A part of the population actually examined | 400 students selected at random |
| **Parameter** | A constant describing the population (usually unknown) | Population mean μ, SD σ, proportion P |
| **Statistic** | A quantity computed from the sample | Sample mean x̄, sample SD s, sample proportion p |
| **Random sampling** | Every member has an equal chance of being selected | Selecting roll numbers by a random-number generator |
| **Sample size n** | Number of items in the sample | **Large sample: n > 30**; small sample: n ≤ 30 |

**Two main problems of inference:** (1) **estimation** of unknown parameters (point estimates and **confidence intervals**); (2) **testing of hypotheses** (deciding whether a claim about the population is supported by the sample).

# 3.2 Sampling Distribution and Standard Error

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

For large samples, by the **central limit theorem** (Module 4), most statistics are approximately **normally distributed**, so the standard normal table can be used.

# 3.3 Testing of Hypothesis

## 3.3.1 Null and alternative hypotheses

A **statistical hypothesis** is an assumption about a population parameter, which may or may not be true.

- **Null hypothesis H_{0}:** the hypothesis of **no difference**, tested for possible rejection: "the coin is unbiased", "the new algorithm is no faster than the old one", "μ = 50".
- **Alternative hypothesis H_{1}:** what we accept if H_{0} is rejected. It may be **two-sided** (μ ≠ 50) or **one-sided** (μ > 50 or μ < 50).

## 3.3.2 Errors in testing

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

## 3.3.3 Level of significance, critical region and one- and two-tailed tests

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

## 3.3.4 Procedure for a test of significance

1. Set up the **null hypothesis H_{0}** and the **alternative H_{1}** (decide whether the test is one- or two-tailed).
2. Choose the **level of significance α** (5% unless stated otherwise).
3. Compute the **test statistic** z = (statistic − parameter under H_{0})/SE.
4. Compare **|z|** with the **critical value** z_{α}.
5. **Conclusion:** if |z| > z_{α}, the difference is **significant**: reject H_{0}. If |z| ≤ z_{α}, the difference is **not significant** (could be due to sampling fluctuation): accept (do not reject) H_{0}.

For large samples, the rule of thumb is: |z| < 1.96 not significant at 5%; |z| > 2.58 highly significant (1%); |z| > 3 almost certainly significant.

## 3.3.5 The p-value

The **p-value** is the probability, assuming H_{0} is true, of obtaining a test statistic at least as extreme as the one observed. **Reject H_{0} if the p-value is less than α.** For a two-tailed z-test, p = 2P(Z > |z|). For example, z = 1.6 gives p = 0.1096 (> 0.05: not significant), z = 2.53 gives p = 0.0114 (significant at 5%, not at 1%) and z = 5.16 gives p ≈ 2.5 × 10^{−7} (highly significant). Statistical software reports p-values instead of comparing with tables.

# 3.4 Confidence Limits

A **confidence interval** is a range of values that contains the unknown parameter with a stated probability (the **confidence level**). For a large sample, a statistic t with standard error SE gives

**95% confidence limits: t ± 1.96 SE;  99% confidence limits: t ± 2.58 SE;  99.73% limits: t ± 3 SE.**

The interpretation of a 95% interval: if we took many samples and computed the interval each time, about 95% of the intervals would contain the true parameter.

## 3.4.1 Point and interval estimates; properties of good estimators

A **point estimate** is a single value of a statistic used to estimate a parameter (x̄ = 3.4 estimates μ). An **interval estimate** gives a range (confidence interval) together with the confidence level, which also shows how precise the estimate is.

A good estimator t of a parameter θ should be:

- **Unbiased:** E(t) = θ (on average it gives the true value). x̄ is unbiased for μ; for σ^{2}, the divisor n − 1 gives the unbiased estimate s^{2} = Σ(x − x̄)^{2}/(n − 1).
- **Consistent:** t gets closer to θ as n increases (its SE → 0).
- **Efficient:** among unbiased estimators, it has the smallest variance (the sample mean is more efficient than the sample median for normal data).
- **Sufficient:** it uses all the information in the sample about θ.

**Confidence limits for the difference of two means** (large samples): (x̄_{1} − x̄_{2}) ± 1.96 √(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) at 95%. For the samples of Example 14 below (means 68.0 and 67.5, SE 0.0968), the 95% limits for μ_{2} − μ_{1} are 0.5 ± 0.19, that is **0.31 to 0.69 inches**; since 0 is outside the interval, the means differ significantly, which agrees with the test.

# 3.5 Simple Sampling of Attributes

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

# 3.6 Test of Significance for Large Samples: Single Mean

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

# 3.7 Comparison of Large Samples

## 3.7.1 Difference of two means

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

**Difference of two standard deviations:** for large samples, the SE of the difference s_{1} − s_{2} is √(σ_{1}^{2}/(2n_{1}) + σ_{2}^{2}/(2n_{2})), with s_{1}, s_{2} used in place of σ_{1}, σ_{2} when they are unknown; z = (s_{1} − s_{2})/SE.

:::note Example 17 (difference of standard deviations)
The SDs of two samples of sizes 1000 and 800 are 2.58 and 2.50. Can the populations be regarded as having the same SD?
SE = √(2.58^{2}/2000 + 2.50^{2}/1600) = √(0.003328 + 0.003906) = 0.0851.
z = (2.58 − 2.50)/0.0851 = **0.94 < 1.96**: not significant; the population SDs **may be equal**.
:::

## 3.7.2 Difference of two proportions

To test whether two sample proportions p_{1} = x_{1}/n_{1} and p_{2} = x_{2}/n_{2} differ significantly, the common population proportion is estimated by pooling: **P = (x_{1} + x_{2})/(n_{1} + n_{2})**, Q = 1 − P, and

**z = (p_{1} − p_{2})/√(PQ(1/n_{1} + 1/n_{2}))**

:::note Example 18 (two machines)
Machine A produced 16 defective articles in a batch of 500; machine B produced 3 defectives in a batch of 100. Is there a significant difference in their performance?
p_{1} = 16/500 = 0.032, p_{2} = 3/100 = 0.030. Pooled P = 19/600 = 0.0317, Q = 0.9683.
SE = √(0.0317 × 0.9683 × (1/500 + 1/100)) = √(0.0317 × 0.9683 × 0.012) = 0.0192.
z = (0.032 − 0.030)/0.0192 = **0.10**: not significant. There is **no significant difference** between the machines.
:::

:::note Example 19 (A/B test of two web page designs)
A website shows design A to 2000 visitors, of whom 300 sign up, and design B to another 2000 visitors, of whom 360 sign up. Is design B significantly better?
p_{1} = 0.15, p_{2} = 0.18; pooled P = 660/4000 = 0.165, Q = 0.835.
SE = √(0.165 × 0.835 × (1/2000 + 1/2000)) = 0.01174. z = (0.18 − 0.15)/0.01174 = **2.56**.
At the 5% level (1.96, two-tailed), the difference is **significant**: design B is better. At the 1% level (2.58) it is just short of significance. (Companies run such A/B tests constantly to choose web designs.)
:::

:::note Example 20 (smokers at two universities)
In a sample of 400 students of one university, 80 were smokers; in a sample of 600 students of another, 90 were smokers. Do the universities differ significantly in the proportion of smokers?
p_{1} = 0.20, p_{2} = 0.15; pooled P = 170/1000 = 0.17, Q = 0.83.
SE = √(0.17 × 0.83 × (1/400 + 1/600)) = 0.02425; z = 0.05/0.02425 = **2.06**.
Significant at 5% (2.06 > 1.96) but **not at 1%** (2.06 < 2.58).
:::

## 3.7.3 Sample size for a desired precision

To estimate a proportion within a margin E with 95% confidence, we need 1.96√(PQ/n) ≤ E, that is **n ≥ 1.96^{2} PQ/E^{2}**. When nothing is known about P, use P = 0.5 (which makes PQ largest).

:::note Example 21 (how many to survey?)
How many students must be surveyed to estimate the proportion who use a particular app within ±3% with 95% confidence?
n ≥ (1.96)^{2} × 0.25/(0.03)^{2} = 3.8416 × 0.25/0.0009 = 1067.1, so at least **1068 students**.
:::

## 3.7.4 Summary of large-sample tests

| Test | H_{0} | Test statistic z |
|---|---|---|
| Number of successes | Probability = P | (x − nP)/√(nPQ) |
| Proportion | Proportion = P | (p − P)/√(PQ/n) |
| Single mean | μ = μ_{0} | (x̄ − μ_{0})/(σ/√n) |
| Two means | μ_{1} = μ_{2} | (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2}) |
| Two proportions | P_{1} = P_{2} | (p_{1} − p_{2})/√(PQ(1/n_{1} + 1/n_{2})), P pooled |
| Two SDs | σ_{1} = σ_{2} | (s_{1} − s_{2})/√(s_{1}^{2}/(2n_{1}) + s_{2}^{2}/(2n_{2})) |

## 3.7.5 Practice problems (with answers)

:::panel
1. A coin is tossed 256 times and gives 132 heads. Is it unbiased? Answer: z = 0.5; not significant: unbiased.
2. In a sample of 600 men from a city, 325 are smokers; in another city, 200 of 500. Do the proportions differ significantly? Answer: p_{1} = 0.542, p_{2} = 0.4, z ≈ 4.7: significant.
3. Find the 99% confidence limits for the mean of a population if a sample of 400 has mean 40 and SD 8. Answer: 40 ± 2.58 × 0.4 = 38.97 to 41.03.
4. The SE of the mean of a sample of 64 from a population with SD 16 is? Answer: 2.
5. What is the probability of a Type I error at the 1% level? Answer: 0.01.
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
:::

# 3.8 Important Exam Questions

:::panel
1. Define population, sample, parameter, statistic, sampling distribution and standard error. Give the standard errors of common statistics.
2. Explain the null and alternative hypotheses, Type I and Type II errors, level of significance and critical region.
3. Explain one-tailed and two-tailed tests and the procedure for testing a hypothesis.
4. Explain confidence limits for large samples.
5. Problems on the sampling of attributes: tests for the number and proportion of successes (coins, dice, defective items, opinion polls).
6. Problems on the test of significance of a single mean and confidence limits for the mean.
7. Problems on the difference of two means and of two proportions.
:::
