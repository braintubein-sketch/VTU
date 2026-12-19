---
code: BCS301
subject: Mathematics for Computer Science
scheme: VTU 2022 Scheme
module: 4
title: Statistical Inference 2 (Small Samples)
syllabus: Sampling variables, central limit theorem and confidence limits for an unknown mean. Test of significance for the means of two small samples, Student's t distribution, chi-square distribution as a test of goodness of fit, F distribution. (Text: Walpole, Myers, Myers and Ye; Ref: B. S. Grewal, Higher Engineering Mathematics; S. C. Gupta and V. K. Kapoor)
---

# 4.1 Sampling Variables and Degrees of Freedom

When a sample is drawn at random from a population, each observation x_{1}, x_{2}, ..., x_{n} is itself a random variable (it would change if a different sample were drawn). These are the **sampling variables**. Statistics computed from them, such as x̄ = (x_{1} + ... + x_{n})/n and s^{2}, are also random variables with their own sampling distributions.

- **Unbiased estimate of the population variance:** s^{2} = Σ(x − x̄)^{2}/(n − 1). Dividing by n − 1 (not n) makes E(s^{2}) = σ^{2}.
- **Degrees of freedom (ν):** the number of independent values that can vary freely. Once x̄ is fixed, only n − 1 of the deviations x − x̄ are free (their sum is zero), so s^{2} has **ν = n − 1** degrees of freedom. In general, ν = number of observations − number of constraints (parameters estimated).

**Why divide by n − 1?** Σ(x − x̄)^{2} = Σ(x − μ)^{2} − n(x̄ − μ)^{2}. Taking expectations: E[Σ(x − μ)^{2}] = nσ^{2} and E[n(x̄ − μ)^{2}] = n(σ^{2}/n) = σ^{2}, so E[Σ(x − x̄)^{2}] = (n − 1)σ^{2}. Hence E[Σ(x − x̄)^{2}/(n − 1)] = σ^{2}: s^{2} is **unbiased**, while the divisor n would underestimate σ^{2}.

**Large and small samples:** the tests of Module 3 assume n > 30, so that s ≈ σ and the statistic is nearly normal. For **small samples (n ≤ 30)** these approximations fail, and **exact sampling distributions** are used: **Student's t, chi-square (χ^{2}) and F**. They assume the parent population is normal.

# 4.2 The Central Limit Theorem

**Central limit theorem (CLT):** if x̄ is the mean of a random sample of size n from **any population** with mean μ and finite standard deviation σ, then as n increases, the distribution of x̄ approaches the **normal distribution with mean μ and standard deviation σ/√n**:

**z = (x̄ − μ)/(σ/√n) → N(0, 1) as n → ∞.**

- It holds whatever the shape of the parent population (skewed, discrete, uniform...). In practice the approximation is good for **n ≥ 30**.
- If the parent population is itself normal, x̄ is exactly normal for every n.
- The CLT is the reason the normal distribution is so widely used, and it justifies the large-sample z-tests of Module 3. It also explains why averages (of response times, measurements, survey answers) behave normally.

:::note Example 1 (using the CLT)
The time to process a request on a server has mean 50 ms and SD 12 ms (its distribution is skewed). Find the probability that the mean of 36 requests exceeds 53 ms.
By the CLT, x̄ is approximately N(50, (12/√36)^{2}) = N(50, 2^{2}).
z = (53 − 50)/2 = 1.5; P(x̄ > 53) = 0.5 − 0.4332 = **0.0668**.
:::

:::note Example 2 (probability for a sample mean)
A population has mean 75 and variance 25. A random sample of 100 is taken. Find the probability that the sample mean lies between 74 and 76.
SE = 5/√100 = 0.5. z = (74 − 75)/0.5 = −2 and (76 − 75)/0.5 = 2. P = 2 × 0.4772 = **0.9544**.
:::

# 4.3 Student's t Distribution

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

## 4.3.1 Test of significance of a single mean (small sample)

H_{0}: μ = μ_{0}. Compute t = (x̄ − μ_{0})/(s/√n) and compare |t| with t_{α}(n − 1). If |t| > t_{α}, reject H_{0}.

## 4.3.2 Confidence limits for an unknown mean

When σ is unknown and the sample is small, the **95% confidence limits for μ** are

**x̄ ± t_{0.05}(n − 1) × s/√n**, and the 99% limits use t_{0.01}.

:::note Example 3 (heights: test and confidence limits)
Ten individuals chosen at random from a population have heights (inches) 63, 63, 66, 67, 68, 69, 70, 70, 71, 71. Test at the 5% level whether the mean height of the population is 66 inches, and find the 95% confidence limits for the mean.
x̄ = 678/10 = 67.8. Σ(x − x̄)^{2} = 81.6, so s^{2} = 81.6/9 = 9.067, **s = 3.011**.
H_{0}: μ = 66. t = (67.8 − 66)/(3.011/√10) = 1.8/0.9522 = **1.89**. For ν = 9, t_{0.05} = 2.26.
Since 1.89 < 2.26, **H_{0} is accepted**: the mean height may be 66 inches.
95% limits: 67.8 ± 2.262 × 0.9522 = 67.8 ± 2.154 = **65.65 to 69.95 inches** (66 lies inside, consistent with the test).
:::

:::note Example 4 (washers)
A machine is set to produce washers of mean thickness 0.50 mm. A sample of 10 washers has mean thickness 0.53 mm and SD (divisor n − 1) 0.0316 mm. Is the machine working properly?
t = (0.53 − 0.50)/(0.0316/√10) = 0.03/0.01 = **3.0** > t_{0.05}(9) = 2.26: **significant**. The machine needs adjustment.
:::

:::note Example 5 (IQs of ten boys)
A random sample of 10 boys had IQs 70, 120, 110, 101, 88, 83, 95, 98, 107, 100. Do these data support the assumption of a population mean IQ of 100? Find the 95% confidence limits for the mean IQ.
x̄ = 972/10 = 97.2; Σ(x − x̄)^{2} = 1833.6; s = √(1833.6/9) = 14.27.
t = (97.2 − 100)/(14.27/√10) = −2.8/4.514 = **−0.62**; |t| < 2.26 (ν = 9): **accept** H_{0}; the data support a mean IQ of 100.
95% limits: 97.2 ± 2.262 × 4.514 = **86.99 to 107.41**.
:::

:::note Example 6 (nine values)
A sample of nine values is 45, 47, 50, 52, 48, 47, 49, 53, 51. Does the mean differ significantly from 47.5?
x̄ = 442/9 = 49.11; Σ(x − x̄)^{2} = 54.89; s = √(54.89/8) = 2.619.
t = (49.11 − 47.5)/(2.619/3) = **1.85** < t_{0.05}(8) = 2.31: **not significant**.
:::

:::note Example 7 (was the advertising campaign successful?)
The mean weekly sales of soap bars in stores was 146.3 bars per store. After an advertising campaign, the mean weekly sales in 22 stores increased to 153.7, with SD (divisor n) 17.2. Was the campaign successful?
H_{0}: μ = 146.3; H_{1}: μ > 146.3 (right-tailed). Using the divisor-n form: t = (x̄ − μ)√(n − 1)/S = (153.7 − 146.3)√21/17.2 = **1.97**.
One-tailed t_{0.05}(21) = 1.72. Since 1.97 > 1.72, **reject H_{0}**: the campaign was successful.
:::

# 4.4 Test of Significance for the Means of Two Small Samples

To test whether two independent small samples (sizes n_{1}, n_{2}; means x̄_{1}, x̄_{2}) come from normal populations with the **same mean** (and an equal, unknown variance):

**t = (x̄_{1} − x̄_{2})/(s_{p} √(1/n_{1} + 1/n_{2}))**, with **ν = n_{1} + n_{2} − 2**,

where the **pooled variance** is **s_{p}^{2} = [Σ(x_{1} − x̄_{1})^{2} + Σ(x_{2} − x̄_{2})^{2}]/(n_{1} + n_{2} − 2)**.

:::note Example 8 (two sorting programs)
The running times (ms) of two sorting programs on similar inputs were: A: 12, 15, 11, 14, 13, 16; B: 10, 12, 11, 9, 13, 10, 11. Is there a significant difference between their mean running times?
n_{1} = 6, x̄_{1} = 81/6 = 13.5, Σ(x_{1} − x̄_{1})^{2} = 17.5. n_{2} = 7, x̄_{2} = 76/7 = 10.857, Σ(x_{2} − x̄_{2})^{2} = 10.857.
s_{p}^{2} = (17.5 + 10.857)/11 = 2.578, s_{p} = 1.606. SE = 1.606√(1/6 + 1/7) = 0.8933.
t = (13.5 − 10.857)/0.8933 = **2.96**; ν = 11, t_{0.05} = 2.20.
Since 2.96 > 2.20, the difference is **significant**: program B is faster.
:::

:::note Example 9 (two horses)
Two horses A and B were timed (seconds) on a track. A: 28, 30, 32, 33, 33, 29, 34; B: 29, 30, 30, 24, 27, 29. Test whether the two horses have the same running capacity.
x̄_{A} = 219/7 = 31.29, SS_{A} = 31.43; x̄_{B} = 169/6 = 28.17, SS_{B} = 26.83.
s_{p}^{2} = (31.43 + 26.83)/11 = 5.297; SE = √(5.297(1/7 + 1/6)) = 1.281.
t = (31.29 − 28.17)/1.281 = **2.44** > t_{0.05}(11) = 2.20: **significant**; the horses differ (B is faster).
:::

:::note Example 10 (two makes of bulbs)
A sample of 8 bulbs of make A had mean life 1234 hours (s = 36), and 10 bulbs of make B had mean life 1036 hours (s = 40). Is the difference significant?
s_{p}^{2} = (7 × 36^{2} + 9 × 40^{2})/16 = (9072 + 14 400)/16 = 1467; SE = √(1467(1/8 + 1/10)) = 18.17.
t = (1234 − 1036)/18.17 = **10.9** > t_{0.05}(16) = 2.12: **highly significant**; make A lasts longer.
:::

**Confidence limits for the difference of two means (small samples):** (x̄_{1} − x̄_{2}) ± t_{0.05}(n_{1} + n_{2} − 2) × s_{p}√(1/n_{1} + 1/n_{2}). For the two horses, the 95% limits for μ_{A} − μ_{B} are 3.12 ± 2.201 × 1.281 = **0.30 to 5.94 seconds**; zero is outside the interval, which agrees with the significant t-test. (For the ten IQs, the 99% limits use t_{0.01}(9) = 3.25: 97.2 ± 3.25 × 4.514 = **82.53 to 111.87**.)

## 4.4.1 Paired t-test

When the two samples are **paired** (the same items measured twice, such as before and after a change), work with the differences d = x − y: t = d̄/(s_{d}/√n) with ν = n − 1, where s_{d} is the SD of the differences.

:::note Example 11 (old and new compiler)
Six programs were timed (seconds) with an old and a new compiler: old 12.1, 10.4, 15.2, 9.8, 11.5, 13.0; new 11.3, 10.1, 14.0, 9.9, 10.6, 12.1. Does the new compiler give significantly faster programs?
d = old − new: 0.8, 0.3, 1.2, −0.1, 0.9, 0.9. d̄ = 0.667, s_{d} = 0.4761.
t = 0.667/(0.4761/√6) = **3.43** > t_{0.05}(5) = 2.57: **significant**; the new compiler is faster.
:::

:::note Example 12 (comparing two machine-learning models)
Two models were evaluated on the same five datasets, with accuracies (%) A: 82, 85, 78, 90, 88 and B: 80, 84, 75, 88, 85. Is model A significantly more accurate?
d = A − B: 2, 1, 3, 2, 3; d̄ = 2.2; s_{d} = √(2.8/4) = 0.8367.
t = 2.2/(0.8367/√5) = **5.88** > t_{0.05}(4) = 2.78: **significant**; model A is better. (Using a paired test is essential here: the datasets differ in difficulty, and pairing removes that variation.)
:::

# 4.5 Chi-Square Distribution

If x_{1}, ..., x_{n} is a random sample from a normal population with SD σ, then χ^{2} = Σ(x − x̄)^{2}/σ^{2} follows the **chi-square distribution with ν = n − 1 degrees of freedom**. More generally, the sum of squares of ν independent standard normal variables has a χ^{2} distribution with ν degrees of freedom.

**Properties:** χ^{2} takes only **non-negative** values (0 to ∞); the curve is **positively skewed**, becoming more symmetric as ν increases; **mean = ν, variance = 2ν**; for large ν it approaches the normal distribution.

**Critical values of χ^{2} at the 5% and 1% levels:**

| ν | 1 | 2 | 3 | 4 | 5 | 6 | 9 |
|---|---|---|---|---|---|---|---|
| χ^{2}_{0.05} | 3.84 | 5.99 | 7.82 | 9.49 | 11.07 | 12.59 | 16.92 |
| χ^{2}_{0.01} | 6.63 | 9.21 | 11.34 | 13.28 | 15.09 | 16.81 | 21.67 |

**Test for a population variance:** to test H_{0}: σ^{2} = σ_{0}^{2} from a small sample from a normal population, use χ^{2} = (n − 1)s^{2}/σ_{0}^{2} with ν = n − 1.

:::note Example 13 (variance of a process)
A sample of 10 resistors has variance s^{2} = 25 (ohm^{2}). The process is supposed to have variance 16. Is the variability higher than allowed?
χ^{2} = 9 × 25/16 = **14.06**; χ^{2}_{0.05}(9) = 16.92. Since 14.06 < 16.92, the variance is **not significantly higher**.
:::

## 4.5.1 Chi-square test of goodness of fit

The χ^{2} test checks **how well an observed frequency distribution agrees with the frequencies expected under a hypothesis** (a fair die, a Mendelian ratio, a binomial or Poisson model):

**χ^{2} = Σ (O_{i} − E_{i})^{2}/E_{i}**

where O_{i} are the observed and E_{i} the expected frequencies (ΣO = ΣE).

- **Degrees of freedom:** ν = (number of classes) − 1 − (number of parameters estimated from the data). For a binomial fit with p estimated, subtract one more; for a Poisson fit with m estimated, one more.
- **Decision:** if χ^{2} (calculated) < χ^{2}_{α}(ν), the fit is **good** (H_{0} accepted); otherwise the deviations are significant.
- **Conditions:** the observations are independent; the total frequency is reasonably large (N ≥ 50); **each expected frequency should be at least 5** (smaller classes are merged with neighbours, reducing ν); the constraints on the cell frequencies are linear.

:::note Example 14 (is the die fair?)
A die is thrown 60 times with the results: face 1: 15, 2: 6, 3: 4, 4: 7, 5: 11, 6: 17. Is the die unbiased?
H_{0}: the die is fair, so E = 10 for each face.
χ^{2} = [(15 − 10)^{2} + (6 − 10)^{2} + (4 − 10)^{2} + (7 − 10)^{2} + (11 − 10)^{2} + (17 − 10)^{2}]/10 = (25 + 16 + 36 + 9 + 1 + 49)/10 = **13.6**.
ν = 6 − 1 = 5, χ^{2}_{0.05} = 11.07. Since 13.6 > 11.07, **reject H_{0}**: the die is biased.
:::

:::note Example 15 (Mendel's peas)
In Mendel's experiment with peas, the observed frequencies of four classes were 315, 108, 101 and 32 (total 556). Theory predicts the ratio 9 : 3 : 3 : 1. Is the experiment in agreement with the theory?
Expected: 556 × 9/16 = 312.75, 556 × 3/16 = 104.25, 104.25, 556 × 1/16 = 34.75.
χ^{2} = 2.25^{2}/312.75 + 3.75^{2}/104.25 + 3.25^{2}/104.25 + 2.75^{2}/34.75 = 0.016 + 0.135 + 0.101 + 0.218 = **0.47**.
ν = 3, χ^{2}_{0.05} = 7.82. Since 0.47 < 7.82, the agreement is **very good**.
:::

:::note Example 16 (are accidents uniform over the week?)
The numbers of accidents on the seven days of a week were 14, 16, 8, 12, 11, 9 and 14 (total 84). Test whether accidents are uniformly distributed over the week.
E = 84/7 = 12 each. χ^{2} = (4 + 16 + 16 + 0 + 1 + 9 + 4)/12 = 50/12 = **4.17**.
ν = 6, χ^{2}_{0.05} = 12.59. Since 4.17 < 12.59, the accidents **may be uniformly distributed**.
:::

:::note Example 17 (goodness of fit of a Poisson distribution)
Test the goodness of fit of the Poisson distribution fitted in Module 1 to the typing errors on 200 pages (observed 109, 65, 22, 3, 1 for 0, 1, 2, 3, 4 errors; m = 0.61).
Expected frequencies: 108.67, 66.29, 20.22, 4.11, 0.63. The last classes have expected frequencies below 5, so classes 2, 3 and 4 are merged: observed 26, expected 25.04.
χ^{2} = (109 − 108.67)^{2}/108.67 + (65 − 66.29)^{2}/66.29 + (26 − 25.04)^{2}/25.04 = 0.001 + 0.025 + 0.037 = **0.063**.
ν = 3 classes − 1 − 1 (m estimated) = 1; χ^{2}_{0.05} = 3.84. The Poisson fit is **very good**.
:::

## 4.5.2 Chi-square test of independence (contingency tables)

When items are classified by **two attributes** in an r × c table, the χ^{2} test checks whether the attributes are **independent**. The expected frequency of each cell is **E = (row total × column total)/grand total**, and χ^{2} = Σ(O − E)^{2}/E with **ν = (r − 1)(c − 1)**.

:::note Example 18 (preference for online classes)
A survey of 200 students gave: male: prefer online 60, prefer offline 40; female: prefer online 45, prefer offline 55. Is the preference independent of gender?
Row totals 100, 100; column totals 105, 95; N = 200. Expected: 100 × 105/200 = 52.5 for the online column and 47.5 for the offline column in each row.
χ^{2} = 7.5^{2}/52.5 + 7.5^{2}/47.5 + 7.5^{2}/52.5 + 7.5^{2}/47.5 = 2 × (1.0714 + 1.1842) = **4.51**.
ν = (2 − 1)(2 − 1) = 1; χ^{2}_{0.05} = 3.84. Since 4.51 > 3.84, **reject independence**: preference depends on gender (at the 5% level).
:::

:::note Example 19 (beans in four groups)
Theory predicts that beans fall into four groups A, B, C, D in the ratio 9 : 3 : 3 : 1. In an experiment with 1600 beans, the numbers were 882, 313, 287 and 118. Do the results support the theory?
Expected: 900, 300, 300, 100. χ^{2} = 18^{2}/900 + 13^{2}/300 + 13^{2}/300 + 18^{2}/100 = 0.360 + 0.563 + 0.563 + 3.240 = **4.73**.
ν = 3; χ^{2}_{0.05} = 7.82. Since 4.73 < 7.82, the results **support** the theory.
:::

**Steps of the χ^{2} goodness-of-fit test:** (1) state H_{0} (the data follow the given distribution or ratio); (2) compute the expected frequencies E from H_{0} (fitting parameters if needed); (3) merge classes with E < 5; (4) compute χ^{2} = Σ(O − E)^{2}/E; (5) find ν = classes − 1 − parameters estimated; (6) compare with χ^{2}_{α}(ν): accept H_{0} if smaller.

**Where these tests are used in computer science:** t-tests compare the running times of two algorithms or the accuracies of two machine-learning models over several runs; paired tests compare two systems on the same benchmark inputs; χ^{2} tests check whether a random-number generator produces uniform digits, or whether a feature is related to a class label (feature selection); F-tests and ANOVA compare several configurations at once.

:::note Example 20 (testing a random-number generator)
A random-number generator produced 200 digits with the frequencies 18, 19, 23, 21, 16, 25, 22, 20, 21, 15 for the digits 0 to 9. Are the digits uniformly distributed?
E = 20 for each digit. χ^{2} = (4 + 1 + 9 + 1 + 16 + 25 + 4 + 0 + 1 + 25)/20 = 86/20 = **4.3**.
ν = 9; χ^{2}_{0.05} = 16.92. Since 4.3 < 16.92, the generator passes this test of uniformity.
:::

# 4.6 F Distribution

If two independent random samples of sizes n_{1} and n_{2} are taken from normal populations with the **same variance**, the ratio of their unbiased variance estimates

**F = s_{1}^{2}/s_{2}^{2}** (the larger estimate in the numerator),

follows **Snedecor's F distribution with (ν_{1}, ν_{2}) = (n_{1} − 1, n_{2} − 1) degrees of freedom**.

**Properties:** F takes values from 0 to ∞; the curve is **positively skewed**; its shape depends on both ν_{1} and ν_{2}; F(ν_{1}, ν_{2}) and F(ν_{2}, ν_{1}) are related by F_{1−α}(ν_{1}, ν_{2}) = 1/F_{α}(ν_{2}, ν_{1}); and t^{2} with ν degrees of freedom has an F(1, ν) distribution.

**F test for the equality of two population variances:** H_{0}: σ_{1}^{2} = σ_{2}^{2}. Compute F with the larger variance on top; if F < F_{0.05}(ν_{1}, ν_{2}), accept H_{0}. (This is also used to check the equal-variance assumption before the two-sample t-test, and it is the basis of ANOVA in Module 5.)

**Some 5% points of F (ν_{1} for the numerator, ν_{2} for the denominator):**

| (ν_{1}, ν_{2}) | (4, 5) | (5, 4) | (5, 6) | (6, 5) | (6, 8) | (8, 6) | (7, 9) | (9, 7) | (10, 8) |
|---|---|---|---|---|---|---|---|---|---|
| F_{0.05} | 5.19 | 6.26 | 4.39 | 4.95 | 3.58 | 4.15 | 3.29 | 3.68 | 3.35 |

:::note Example 21 (equality of variances)
Two random samples of sizes 9 and 7 give sums of squares of deviations from their means of 160 and 91. Can they be regarded as drawn from normal populations with the same variance?
s_{1}^{2} = 160/8 = 20.0; s_{2}^{2} = 91/6 = 15.17.
F = 20.0/15.17 = **1.32**; ν = (8, 6), F_{0.05} = 4.15. Since 1.32 < 4.15, **H_{0} is accepted**: the variances may be equal.
:::

:::note Example 22 (F-test before a t-test)
For the two horses of Example 9, test whether the variances can be regarded as equal (an assumption of the pooled t-test).
s_{A}^{2} = 31.43/6 = 5.238 (ν = 6); s_{B}^{2} = 26.83/5 = 5.367 (ν = 5).
F = 5.367/5.238 = **1.02** (larger on top, ν = (5, 6)); F_{0.05}(5, 6) = 4.39. The variances **may be equal**, so the pooled t-test was justified.
:::

:::note Example 23 (testing a fitted binomial distribution)
Test the goodness of fit of the binomial distribution fitted in Module 1 (observed 5, 29, 36, 25, 5; expected 6.77, 26.00, 37.47, 24.00, 5.76).
χ^{2} = 1.77^{2}/6.77 + 3^{2}/26.00 + 1.47^{2}/37.47 + 1^{2}/24.00 + 0.76^{2}/5.76 = 0.463 + 0.346 + 0.058 + 0.042 + 0.100 = **1.01**.
ν = 5 − 1 − 1 (p estimated) = 3; χ^{2}_{0.05} = 7.82. The binomial fit is **good**.
:::

## 4.6.1 Which test to use?

| Situation | Test | Statistic |
|---|---|---|
| Mean of a large sample (n > 30) | z-test | (x̄ − μ)/(σ/√n) |
| Mean of a small sample, σ unknown | t-test | (x̄ − μ)/(s/√n), ν = n − 1 |
| Two small independent samples | Two-sample t-test | pooled s_{p}, ν = n_{1} + n_{2} − 2 |
| Same items measured twice | Paired t-test | d̄/(s_{d}/√n), ν = n − 1 |
| Observed vs expected frequencies | χ^{2} goodness of fit | Σ(O − E)^{2}/E |
| Two variances | F-test | s_{1}^{2}/s_{2}^{2} |
| Several means | ANOVA (Module 5) | F = between-group/within-group variance |

## 4.6.2 Comparison of the sampling distributions

| Distribution | Statistic | Degrees of freedom | Range | Used for |
|---|---|---|---|---|
| Normal (z) | (x̄ − μ)/(σ/√n) | none | −∞ to ∞ | Large samples, known σ |
| Student's t | (x̄ − μ)/(s/√n) | n − 1 (or n_{1} + n_{2} − 2) | −∞ to ∞ | Small-sample means |
| Chi-square | Σ(O − E)^{2}/E | classes − 1 − parameters | 0 to ∞ | Goodness of fit, variance |
| F | s_{1}^{2}/s_{2}^{2} | (n_{1} − 1, n_{2} − 1) | 0 to ∞ | Comparing variances, ANOVA |

## 4.6.3 Practice problems (with answers)

:::panel
1. A sample of 16 items has mean 103 and s = 8. Test μ = 100 at 5%. Answer: t = 1.5 < 2.13 (ν = 15): accept.
2. Find the 95% confidence limits for μ from n = 9, x̄ = 20, s = 3. Answer: 20 ± 2.306 × 1 = 17.69 to 22.31.
3. A coin tossed 100 times gives 60 heads. Use χ^{2} to test fairness. Answer: χ^{2} = 4 > 3.84: biased at 5%.
4. Two samples of sizes 11 and 9 have s^{2} = 36 and 24. Test the equality of variances. Answer: F = 1.5 < F(10, 8) = 3.35: accept.
5. What are the mean and variance of a χ^{2} distribution with 8 degrees of freedom? Answer: 8 and 16.
6. Two samples of sizes 5 and 7 have sums of squares of deviations 24 and 36. Find the pooled variance and ν. Answer: s_{p}^{2} = 60/10 = 6; ν = 10.
7. In 100 tosses of a coin there are 45 heads. Test fairness with χ^{2}. Answer: χ^{2} = 1.0 < 3.84: fair.
8. How many degrees of freedom does a 3 × 4 contingency table have? Answer: (3 − 1)(4 − 1) = 6.
9. With F = 2.5 and ν = (6, 8), are the variances equal at 5%? Answer: yes, since 2.5 < 3.58.

**Common mistakes:** using z instead of t for small samples; forgetting that ν = n − 1 (or n_{1} + n_{2} − 2); not merging classes with expected frequencies below 5; subtracting the estimated parameters from ν in goodness-of-fit tests; putting the smaller variance in the numerator of F; using an unpaired test on paired data.
:::

# Quick Revision

:::panel
- Sampling variables; unbiased s^{2} = Σ(x − x̄)^{2}/(n − 1); degrees of freedom ν = observations − constraints.
- CLT: x̄ from any population is approximately N(μ, σ^{2}/n) for large n.
- t = (x̄ − μ)/(s/√n), ν = n − 1: symmetric, heavier tails than normal, → normal as ν grows; t_{0.05}(9) = 2.26.
- Confidence limits for an unknown mean: x̄ ± t_{0.05}(n − 1) s/√n.
- Two small samples: t = (x̄_{1} − x̄_{2})/(s_{p}√(1/n_{1} + 1/n_{2})), s_{p}^{2} = (SS_{1} + SS_{2})/(n_{1} + n_{2} − 2), ν = n_{1} + n_{2} − 2. Paired: t = d̄/(s_{d}/√n).
- χ^{2} = Σ(O − E)^{2}/E; ν = classes − 1 − parameters; merge classes with E < 5; mean ν, variance 2ν; χ^{2}_{0.05}: 3.84 (1), 5.99 (2), 7.82 (3), 9.49 (4), 11.07 (5).
- F = s_{1}^{2}/s_{2}^{2} (larger on top), ν = (n_{1} − 1, n_{2} − 1); tests equality of variances; basis of ANOVA.
:::

# 4.7 Important Exam Questions

:::panel
1. State the central limit theorem and explain its importance, with an example.
2. Define Student's t distribution and state its properties. Explain the t-test for a single mean and confidence limits for an unknown mean.
3. Explain the t-test for the difference of means of two small samples.
4. Define the chi-square distribution and state its properties and the conditions for the χ^{2} test.
5. Explain the χ^{2} test of goodness of fit. Problems: dice, Mendelian ratios, uniform distribution, fitted binomial or Poisson distributions.
6. Define the F distribution and explain the F-test for the equality of variances.
7. Numerical problems on t-tests (single mean, two means, paired), χ^{2} goodness of fit and F-tests.
:::
