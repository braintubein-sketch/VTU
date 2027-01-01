---
code: 1BMATCS301
subject: Probability, Distributions and Statistics
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus of the 2025 scheme and from the kind of questions asked in VTU papers on the same topics. Every answer is written in full, with every step shown. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so read the full notes as well. Carry the statistical tables if your college allows them.
---

# Module 1: Modular Arithmetic

## Congruences and Remainders :: Define congruence modulo n and state its properties, with proofs of the product rule and the cancellation rule. Find (a) the remainder when 1! + 2! + 3! + … + 100! is divided by 12, (b) the last digit of 7^{2026}. Show that 2^{23} − 1 is divisible by 47. [8 marks]
@1 sec 1.2
@1 sec 1.2.1
@no 2
@drop **Divisibility tests

## Linear Congruences :: When does ax ≡ b (mod n) have a solution, and how many solutions are there? Solve (a) 14x ≡ 12 (mod 18), (b) 6x ≡ 5 (mod 9), (c) 19x ≡ 4 (mod 140). [8 marks]
@1 sec 1.3

## Chinese Remainder Theorem :: State and prove the remainder theorem for a system of congruences. Solve (a) x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7) and (b) x ≡ 5 (mod 6), x ≡ 4 (mod 11), x ≡ 3 (mod 17). [8 marks]
@1 sec 1.4
@no 12
@drop **If the moduli are not coprime
@drop - x ≡ 5 (mod 12)
@drop - x ≡ 1 (mod 4)
@drop **Use in computing

## Polynomial and Simultaneous Congruences :: (a) Solve x^{2} + 3x + 2 ≡ 0 (mod 15) and x^{2} + x + 7 ≡ 0 (mod 27). (b) Solve 7x + 3y ≡ 10 (mod 16), 2x + 5y ≡ 9 (mod 16). [8 marks]
**(a) Polynomial congruences**

@1 sec 1.5
@no 15

**(b) System of linear congruences**

@1 sec 1.7
@no 20
@sub  The congruences can also be solved by elimination. => 

## Linear Diophantine Equations :: State and prove the condition for the solvability of ax + by = c in integers. Find the general solution of 70x + 112y = 168. A customer spends ₹1000 on books at ₹172 and pens at ₹20. How many of each are bought? [8 marks]
@1 sec 1.6
@no 18
@drop :::fig The non-negative

## Fermat's Little Theorem and Wilson's Theorem :: State and prove Fermat's little theorem and Wilson's theorem. Find the remainder when (a) 3^{1000} is divided by 7, (b) 24^{1947} is divided by 17, (c) 14! is divided by 17. Show that 4(29)! + 5! is divisible by 31. [8 marks]
**Fermat's little theorem**

@1 sec 1.8
@no 22

**Wilson's theorem**

@1 sec 1.9

## Euler's Theorem :: Define Euler's phi function. State and prove Euler's theorem. Find the last three digits of 3^{402} and the remainder when 245^{1040} is divided by 18. Solve 35x ≡ 47 (mod 24). [8 marks]
@1 sec 1.10

## RSA Algorithm :: Explain the RSA algorithm and why it works. In an RSA system p = 5, q = 11 and e = 3: find the private key, encrypt M = 14 and decrypt the result. Encrypt the message STOP with the key (2537, 13). [8 marks]
@1 sec 1.11

# Module 2: Statistics

@q BMATEC301 5.1

@q BMATEC301 5.2

@q BMATEC301 5.3

@q BMATEC301 5.4

@q BMATEC301 5.5

@q BMATEC301 5.6

## Means and Correlation from Regression Lines :: The two regression lines are x − 2y + 12 = 0 and 25x − 32y + 102 = 0, and the variance of x is 16. Find the means of x and y, the coefficient of correlation and the standard deviation of y. [8 marks]

**Means**

Both lines pass through the point (x̄, ȳ). So

x̄ − 2ȳ = −12   and   25x̄ − 32ȳ = −102

From the first, x̄ = 2ȳ − 12. Put this in the second: 50ȳ − 300 − 32ȳ = −102, so 18ȳ = 198

**ȳ = 11   and   x̄ = 10**

**Coefficient of correlation**

Let the first line be y on x: y = x/2 + 6, so b_{yx} = 0.5

Let the second line be x on y: x = (32/25)y − 102/25, so b_{xy} = 1.28

r^{2} = b_{yx} b_{xy} = 0.5 × 1.28 = 0.64, which is less than 1, so the choice of the lines is right.

Both coefficients are positive, so **r = +0.8**

(With the opposite choice, b_{xy} = 2 and b_{yx} = 25/32, and the product 1.5625 is more than 1, which is impossible.)

**Standard deviation of y**

σ_{x} = √16 = 4, and b_{yx} = r σ_{y}/σ_{x}

σ_{y} = b_{yx} σ_{x}/r = (0.5 × 4)/0.8 = **2.5**

# Module 3: Probability Distributions

@q BCS301 1.1

@q BCS301 1.4

@q BCS301 1.2

@q BCS301 1.3

@q BCS301 1.5

## Poisson as a Limit of the Binomial, and Fitting :: Show that the Poisson distribution is the limit of the binomial distribution. Fit a Poisson distribution to the typing errors on 200 pages: 0 errors on 109 pages, 1 on 65, 2 on 22, 3 on 3 and 4 on 1 page. [7 marks]
@3 sec 3.5.1
@3 ex 17
@3 fig Probability functions

@q BCS301 1.6

# Module 4: Joint Probability Distribution and Markov Chain

@q BCS301 2.1

@q BCS301 2.2

@q BCS301 2.3

@q BCS301 2.4

@q BCS301 2.5

@q BCS301 2.6

@q BCS301 2.7

## Absorbing States :: Define a Markov chain, an absorbing state and an absorbing chain. A player has ₹1 and bets ₹1 at a time, winning or losing with probability 1/2 each, and stops with ₹0 or ₹3. Find the probability that he reaches ₹3, and the expected number of bets. [7 marks]
**Markov chain:** a process in which the next state depends only on the present state, not on the past. The probabilities of moving from state i to state j form the transition matrix P. Every row of P adds up to 1.

@4 sec 4.6
@no 17
@4 fig Transition diagrams of two

# Module 5: Statistical Inference

@q BCS301 3.1

@q BCS301 3.3

## Large Samples: Single Mean and Two Means :: (a) A sample of 900 members has a mean of 3.4 cm and SD 2.61 cm. Can the sample be regarded as drawn from a large population of mean 3.25 cm? Find the 95% and 99% confidence limits for the population mean. (b) In an intelligence test, 121 girls had a mean score of 75 with SD 8, and 81 boys had a mean score of 70 with SD 10. Test at the 1% level whether the difference of the means is significant, and find the 95% confidence limits for the difference. [8 marks]

**(a) Single mean**

**H_{0}:** the sample is from the population with mean μ = 3.25 cm. **H_{1}:** μ ≠ 3.25 (two-tailed).

n = 900 is large, so the sample SD is used for σ:

Standard error = σ/√n = 2.61/√900 = 2.61/30 = 0.087

**z = (x̄ − μ)/(σ/√n)** = (3.40 − 3.25)/0.087 = 0.15/0.087 = **1.72**

At the 5% level the critical value is 1.96. Since 1.72 < 1.96, the difference is not significant. **H_{0} is accepted: the sample may be regarded as drawn from this population.**

**Confidence limits for the population mean**

- **95% limits:** x̄ ± 1.96 SE = 3.4 ± 1.96 × 0.087 = 3.4 ± 0.1705 = **3.2295 and 3.5705 cm**
- **99% limits:** x̄ ± 2.58 SE = 3.4 ± 2.58 × 0.087 = 3.4 ± 0.2245 = **3.1755 and 3.6245 cm**

The claimed mean 3.25 cm lies inside both intervals, which agrees with the result of the test.

**(b) Difference of two means**

**H_{0}:** there is no difference between the mean scores, μ_{1} = μ_{2}. **H_{1}:** μ_{1} ≠ μ_{2} (two-tailed).

n_{1} = 121, x̄_{1} = 75, σ_{1} = 8;  n_{2} = 81, x̄_{2} = 70, σ_{2} = 10

**z = (x̄_{1} − x̄_{2})/√(σ_{1}^{2}/n_{1} + σ_{2}^{2}/n_{2})**

SE = √(64/121 + 100/81) = √(0.5289 + 1.2346) = √1.7635 = 1.328

z = (75 − 70)/1.328 = **3.77**

At the 1% level the critical value is 2.58. Since 3.77 > 2.58, the difference is highly significant and **H_{0} is rejected: the mean scores of girls and boys differ**, and the girls did better.

**95% confidence limits for μ_{1} − μ_{2}:** (x̄_{1} − x̄_{2}) ± 1.96 SE = 5 ± 1.96 × 1.328 = 5 ± 2.60 = **2.40 and 7.60**

Zero is not inside this interval, which agrees with the test.

@q BCS301 3.4

@q BCS301 4.6

@q BCS301 4.1

@q BCS301 4.2

@q BCS301 4.4
