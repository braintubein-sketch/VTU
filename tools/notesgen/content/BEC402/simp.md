---
code: BEC402
subject: Principles of Communication Systems
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Principles of Communication Systems, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the derivation step by step, the circuit or block diagram and a worked problem where one is usually asked. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other numbers.
---

# Module 1: Random Variables and Processes

## Probability and Conditional Probability :: State the axioms of probability. Explain conditional probability, Bayes' rule and statistical independence. In a binary symmetric channel symbol 0 is sent with probability 0.6 and each symbol is received wrongly with probability 0.1. Find the probability that a 0 was sent when a 0 is received. [10 marks]

**Random experiment and sample space**

An experiment is **random** if its outcome cannot be predicted exactly before it is carried out. The set of all possible outcomes is the **sample space S**. An **event** A is a set of outcomes, that is, a part of S.

**Relative frequency:** if the experiment is repeated n times and the event A occurs n_{A} times, then P(A) = lim (n_{A}/n) as n → ∞.

**Axioms of probability**

1. 0 ≤ P(A) ≤ 1.
2. P(S) = 1: some outcome must occur.
3. If A and B are mutually exclusive, P(A ∪ B) = P(A) + P(B).

**Results that follow from the axioms**

- P(not A) = 1 − P(A).
- For any two events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- If A_{1}, A_{2}, … A_{m} are mutually exclusive and cover the whole of S, P(A_{1}) + P(A_{2}) + … + P(A_{m}) = 1.

**Conditional probability**

The probability of B when it is known that A has occurred is

**P(B|A) = P(A ∩ B)/P(A)**, with P(A) ≠ 0

So the joint probability is P(A ∩ B) = P(B|A) P(A) = P(A|B) P(B). Equating the two forms gives **Bayes' rule**:

**P(B|A) = P(A|B) P(B)/P(A)**

**Statistical independence:** if knowing A tells nothing about B, then P(B|A) = P(B), and so **P(A ∩ B) = P(A) P(B)**.

**Problem: binary symmetric channel**

Let A_{0}, A_{1} be the events "0 sent" and "1 sent", and B_{0}, B_{1} the events "0 received" and "1 received".

:::fig Binary symmetric channel
type: draw
size: 460 102
arrow 130 84.6 328 84.6 navy
arrow 130 18.6 328 18.6 navy
arrow 130 82.6 328 21.6 red
arrow 130 20.6 328 81.6 red
dot 130 84.6
dot 130 18.6
dot 330 84.6
dot 330 18.6
text 122 82 "0 sent, P = 0.6" right size=7.2
text 122 16 "1 sent, P = 0.4" right size=7.2
text 338 82 "0 received" left size=7.2
text 338 16 "1 received" left size=7.2
text 230 90 "0.9" center bold size=7.4
text 230 7 "0.9" center bold size=7.4
text 170 75 "0.1" left bold size=7.4
text 170 24 "0.1" left bold size=7.4
:::

P(A_{0}) = 0.6, P(A_{1}) = 0.4, P(B_{1}|A_{0}) = P(B_{0}|A_{1}) = 0.1, P(B_{0}|A_{0}) = P(B_{1}|A_{1}) = 0.9

P(B_{0}) = P(B_{0}|A_{0})P(A_{0}) + P(B_{0}|A_{1})P(A_{1}) = 0.9 × 0.6 + 0.1 × 0.4 = 0.58

P(B_{1}) = 1 − 0.58 = 0.42

By Bayes' rule,

**P(A_{0}|B_{0}) = 0.9 × 0.6/0.58 = 0.931**

P(A_{1}|B_{1}) = 0.9 × 0.4/0.42 = **0.857**

The average probability of error is 0.1 × 0.6 + 0.1 × 0.4 = **0.1**.

## Random Variables, CDF and PDF :: What is a random variable? Define the cumulative distribution function and the probability density function and state their properties. A random variable has f_{X}(x) = kx² for 0 ≤ x ≤ 3 and zero elsewhere. Find k, F_{X}(x) and P(1 < X ≤ 2). [10 marks]

A **random variable** is a function that gives a real number to every outcome of a random experiment. If s is an outcome, X(s) is the number given to it.

- **Discrete** random variable: takes only certain separate values, for example the number shown by a die.
- **Continuous** random variable: takes any value in a range, for example a noise voltage.

**Cumulative distribution function (CDF)**

**F_{X}(x) = P(X ≤ x)**

1. 0 ≤ F_{X}(x) ≤ 1, because it is a probability.
2. F_{X}(−∞) = 0 and F_{X}(∞) = 1.
3. F_{X}(x) never decreases: F_{X}(x_{1}) ≤ F_{X}(x_{2}) if x_{1} < x_{2}.
4. P(x_{1} < X ≤ x_{2}) = F_{X}(x_{2}) − F_{X}(x_{1}).

**Probability density function (PDF)**

**f_{X}(x) = dF_{X}(x)/dx**

1. f_{X}(x) ≥ 0, because F_{X}(x) never decreases.
2. The total area is one: ∫_{−∞}^{∞} f_{X}(x) dx = 1.
3. F_{X}(x) = ∫_{−∞}^{x} f_{X}(u) du.
4. P(x_{1} < X ≤ x_{2}) = ∫_{x1}^{x2} f_{X}(x) dx, the area under the PDF between the two values.

**Example: uniform random variable**

f_{X}(x) = 1/(b − a) for a ≤ x ≤ b, and zero elsewhere. Then F_{X}(x) = (x − a)/(b − a) inside the interval.

:::fig Density and distribution function of a uniform random variable
type: draw
size: 460 113
poly 80.0 28 80.0 81.8 158.0 81.8 158.0 28 thin fill=blue
arrow 50 28 208 28 navy
arrow 50 28 50 106 navy
pline 80.0 28 80.0 81.8 158.0 81.8 158.0 28 navy thick
text 80 18.4 "a" center size=7
text 158 18.4 "b" center size=7
text 119 87.2 "1/(b − a)" center size=7
text 119 52.3 "area = 1" center size=7
text 206 18 "x" right size=7.4
text 55 101 "fX(x)" left size=7.4
text 125 7 "density" center bold size=7.5
arrow 270 28 428 28 navy
arrow 270 28 270 106 navy
pline 270.0 28 300.0 28 378.0 81.8 420.0 81.8 navy thick
pline 378.0 28 378.0 81.8 hidden
pline 270.0 81.8 378.0 81.8 hidden
text 300 18.4 "a" center size=7
text 378 18.4 "b" center size=7
text 264 79.2 "1" right size=7
text 426 18 "x" right size=7.4
text 275 101 "FX(x)" left size=7.4
text 345 7 "distribution function" center bold size=7.5
:::

**Two random variables**

The joint distribution function is F_{X,Y}(x, y) = P(X ≤ x, Y ≤ y), and the joint density is f_{X,Y}(x, y) = ∂²F_{X,Y}/∂x∂y.

- Marginal density: f_{X}(x) = ∫_{−∞}^{∞} f_{X,Y}(x, y) dy
- Conditional density: f_{Y}(y|x) = f_{X,Y}(x, y)/f_{X}(x)
- If X and Y are statistically independent, f_{X,Y}(x, y) = f_{X}(x) f_{Y}(y).

**Problem**

The total area must be 1: ∫_{0}^{3} kx² dx = k × 27/3 = 9k = 1, so **k = 1/9**.

F_{X}(x) = ∫_{0}^{x} (u²/9) du = **x³/27** for 0 ≤ x ≤ 3 (0 for x < 0, and 1 for x > 3)

P(1 < X ≤ 2) = F_{X}(2) − F_{X}(1) = 8/27 − 1/27 = 7/27 = **0.259**

## Statistical Averages and Moments :: Define the mean, the variance and the moments of a random variable, and the correlation and covariance of two random variables. Find the mean and variance of a uniform random variable in the interval (a, b). If X is uniform in (2, 10) and Y = 3X − 4, find the mean and variance of Y. [10 marks]

**Mean (expected value)**

**μ_{X} = E[X] = ∫_{−∞}^{∞} x f_{X}(x) dx**

It is the centre of gravity of the area under the PDF. For a discrete variable E[X] = Σ x_{i} P(x_{i}).

**Function of a random variable**

If Y = g(X), the mean of Y is found directly from the density of X:

**E[Y] = E[g(X)] = ∫_{−∞}^{∞} g(x) f_{X}(x) dx**

**Moments**

- nth moment: E[X^{n}] = ∫_{−∞}^{∞} x^{n} f_{X}(x) dx. With n = 1 it is the mean, and with n = 2 the **mean-square value**.
- nth central moment: E[(X − μ_{X})^{n}]. With n = 2 it is the **variance**.

**Variance**

σ_{X}² = E[(X − μ_{X})²] = E[X²] − 2μ_{X}E[X] + μ_{X}²

**σ_{X}² = E[X²] − μ_{X}²**

Its square root σ_{X} is the **standard deviation**. It measures how widely the values spread about the mean. For a noise voltage of zero mean, the variance is the average power in a 1 Ω resistor.

**Joint moments of X and Y**

| Quantity | Definition |
|---|---|
| Correlation | E[XY] = ∫∫ xy f_{X,Y}(x, y) dx dy |
| Covariance | cov[XY] = E[(X − μ_{X})(Y − μ_{Y})] = E[XY] − μ_{X}μ_{Y} |
| Correlation coefficient | ρ = cov[XY]/(σ_{X}σ_{Y}), between −1 and +1 |

- X and Y are **uncorrelated** if cov[XY] = 0.
- X and Y are **orthogonal** if E[XY] = 0.
- Independent variables are always uncorrelated, but uncorrelated variables need not be independent.

**Uniform random variable in (a, b)**

f_{X}(x) = 1/(b − a)

μ_{X} = ∫_{a}^{b} x dx/(b − a) = (b² − a²)/[2(b − a)] = **(a + b)/2**

E[X²] = ∫_{a}^{b} x² dx/(b − a) = (b³ − a³)/[3(b − a)] = (a² + ab + b²)/3

σ_{X}² = (a² + ab + b²)/3 − (a + b)²/4 = **(b − a)²/12**

**Problem**

μ_{X} = (2 + 10)/2 = 6 and σ_{X}² = (10 − 2)²/12 = 5.333

μ_{Y} = E[3X − 4] = 3 × 6 − 4 = **14**

σ_{Y}² = 3² × σ_{X}² = 9 × 5.333 = **48**. The constant −4 moves the mean but does not change the spread.

**Problem on two variables**

Given E[X] = 2, E[Y] = 3, E[X²] = 8, E[Y²] = 13 and E[XY] = 7, find the correlation coefficient.

cov[XY] = 7 − 2 × 3 = 1; σ_{X}² = 8 − 4 = 4; σ_{Y}² = 13 − 9 = 4

ρ = 1/(2 × 2) = **0.25**: the variables are weakly correlated.

## Random Processes: Mean, Correlation and Covariance :: What is a random process? How does it differ from a random variable? Define its mean, autocorrelation and covariance functions. When is it wide-sense stationary? Test X(t) = A cos 2πf_{c}t, where A is uniform in (0, 1). [10 marks]

A **random process** X(t) is a collection of time functions, one for every outcome of a random experiment, together with a probability rule. Each time function x_{j}(t) is a **sample function**, and the whole collection is the **ensemble**.

:::fig Ensemble of sample functions of a random process
type: draw
size: 460 180
arrow 110 137.6 390 137.6 thin
text 395 135 "t" left italic size=7
pline 110.0 140.9 111.3 142.2 112.6 143.4 113.9 144.3 115.2 145 116.5 145.6 117.9 145.9 119.2 146.2 120.5 146.4 121.8 146.6 123.1 146.8 124.4 147.1 125.7 147.5 127.0 148 128.3 148.6 129.7 149.2 131.0 149.9 132.3 150.6 133.6 151.2 134.9 151.6 136.2 151.8 137.5 151.8 138.8 151.4 140.1 150.6 141.4 149.4 142.8 147.9 144.1 146 145.4 143.8 146.7 141.4 148.0 138.9 149.3 136.4 150.6 134 151.9 131.7 153.2 129.8 154.5 128.3 155.8 127.4 157.2 126.9 158.5 127 159.8 127.7 161.1 129 162.4 130.7 163.7 132.8 165.0 135.3 166.3 137.9 167.6 140.6 168.9 143.3 170.3 145.8 171.6 148.1 172.9 150 174.2 151.6 175.5 152.7 176.8 153.4 178.1 153.7 179.4 153.6 180.7 153.1 182.1 152.5 183.4 151.6 184.7 150.6 186.0 149.6 187.3 148.7 188.6 147.9 189.9 147.1 191.2 146.6 192.5 146.2 193.8 146 195.2 145.8 196.5 145.8 197.8 145.8 199.1 145.7 200.4 145.6 201.7 145.3 203.0 144.8 204.3 144.2 205.6 143.3 206.9 142.3 208.2 141 209.6 139.6 210.9 138.1 212.2 136.6 213.5 135 214.8 133.6 216.1 132.2 217.4 131 218.7 130 220.0 129.1 221.3 128.5 222.7 128.2 224.0 128 225.3 128 226.6 128.1 227.9 128.2 229.2 128.5 230.5 128.7 231.8 128.8 233.1 128.9 234.4 129 235.8 128.9 237.1 128.9 238.4 128.7 239.7 128.6 241.0 128.6 242.3 128.6 243.6 128.8 244.9 129.2 246.2 129.8 247.6 130.6 248.9 131.7 250.2 132.9 251.5 134.4 252.8 135.9 254.1 137.6 255.4 139.2 256.7 140.7 258.0 142 259.3 143 260.6 143.7 262.0 144 263.3 143.8 264.6 143.1 265.9 142 267.2 140.4 268.5 138.3 269.8 135.9 271.1 133.3 272.4 130.5 273.8 127.7 275.1 124.9 276.4 122.3 277.7 120 279.0 118.1 280.3 116.6 281.6 115.5 282.9 115 284.2 114.9 285.5 115.4 286.9 116.2 288.2 117.5 289.5 119 290.8 120.7 292.1 122.5 293.4 124.4 294.7 126.2 296.0 127.9 297.3 129.5 298.6 130.9 299.9 132.1 301.3 133.1 302.6 134 303.9 134.7 305.2 135.3 306.5 135.8 307.8 136.4 309.1 136.9 310.4 137.6 311.7 138.3 313.1 139.2 314.4 140.1 315.7 141.2 317.0 142.4 318.3 143.6 319.6 144.8 320.9 146 322.2 147.1 323.5 148.1 324.8 148.9 326.1 149.6 327.5 150 328.8 150.2 330.1 150.2 331.4 150.1 332.7 149.7 334.0 149.3 335.3 148.7 336.6 148.1 337.9 147.5 339.2 146.9 340.6 146.4 341.9 145.9 343.2 145.5 344.5 145.3 345.8 145 347.1 144.9 348.4 144.7 349.7 144.6 351.0 144.4 352.4 144.1 353.7 143.8 355.0 143.3 356.3 142.7 357.6 142 358.9 141.2 360.2 140.3 361.5 139.5 362.8 138.7 364.1 138 365.4 137.5 366.8 137.2 368.1 137.3 369.4 137.6 370.7 138.3 372.0 139.4 navy
text 100 135 "x1(t)" right size=7.2
text 100 126 "outcome 1" right italic size=6.4
arrow 110 87.6 390 87.6 thin
text 395 85 "t" left italic size=7
pline 110.0 95.8 111.3 93.9 112.6 91.8 113.9 89.5 115.2 87.1 116.5 84.6 117.9 82 119.2 79.3 120.5 76.7 121.8 74.2 123.1 71.7 124.4 69.5 125.7 67.4 127.0 65.6 128.3 64.1 129.7 62.9 131.0 62 132.3 61.6 133.6 61.5 134.9 61.8 136.2 62.5 137.5 63.6 138.8 65.1 140.1 66.9 141.4 69 142.8 71.4 144.1 74 145.4 76.7 146.7 79.6 148.0 82.6 149.3 85.5 150.6 88.5 151.9 91.3 153.2 94 154.5 96.5 155.8 98.8 157.2 100.8 158.5 102.6 159.8 104 161.1 105.2 162.4 106 163.7 106.6 165.0 106.8 166.3 106.8 167.6 106.4 168.9 105.9 170.3 105.2 171.6 104.3 172.9 103.3 174.2 102.1 175.5 100.9 176.8 99.7 178.1 98.5 179.4 97.3 180.7 96.2 182.1 95.1 183.4 94.1 184.7 93.2 186.0 92.4 187.3 91.6 188.6 91 189.9 90.4 191.2 89.8 192.5 89.3 193.8 88.8 195.2 88.3 196.5 87.8 197.8 87.2 199.1 86.6 200.4 85.9 201.7 85.1 203.0 84.2 204.3 83.3 205.6 82.2 206.9 81.1 208.2 79.9 209.6 78.6 210.9 77.4 212.2 76.1 213.5 74.9 214.8 73.8 216.1 72.7 217.4 71.8 218.7 71.1 220.0 70.6 221.3 70.3 222.7 70.2 224.0 70.4 225.3 70.9 226.6 71.7 227.9 72.7 229.2 74.1 230.5 75.7 231.8 77.5 233.1 79.5 234.4 81.7 235.8 84 237.1 86.4 238.4 88.9 239.7 91.3 241.0 93.7 242.3 96 243.6 98.1 244.9 100 246.2 101.7 247.6 103.1 248.9 104.2 250.2 104.9 251.5 105.4 252.8 105.5 254.1 105.2 255.4 104.6 256.7 103.8 258.0 102.6 259.3 101.2 260.6 99.6 262.0 97.8 263.3 95.9 264.6 93.9 265.9 91.9 267.2 89.9 268.5 88 269.8 86.2 271.1 84.5 272.4 83 273.8 81.8 275.1 80.8 276.4 80 277.7 79.5 279.0 79.3 280.3 79.3 281.6 79.5 282.9 80 284.2 80.6 285.5 81.4 286.9 82.3 288.2 83.3 289.5 84.3 290.8 85.4 292.1 86.4 293.4 87.4 294.7 88.2 296.0 89 297.3 89.5 298.6 90 299.9 90.3 301.3 90.4 302.6 90.3 303.9 90 305.2 89.7 306.5 89.2 307.8 88.5 309.1 87.9 310.4 87.1 311.7 86.4 313.1 85.7 314.4 85 315.7 84.4 317.0 83.9 318.3 83.5 319.6 83.2 320.9 83.2 322.2 83.2 323.5 83.5 324.8 83.9 326.1 84.4 327.5 85.1 328.8 85.9 330.1 86.7 331.4 87.7 332.7 88.6 334.0 89.5 335.3 90.4 336.6 91.2 337.9 91.9 339.2 92.5 340.6 92.9 341.9 93.1 343.2 93.2 344.5 93 345.8 92.6 347.1 92.1 348.4 91.3 349.7 90.4 351.0 89.3 352.4 88.2 353.7 86.9 355.0 85.6 356.3 84.3 357.6 83 358.9 81.7 360.2 80.6 361.5 79.7 362.8 78.9 364.1 78.3 365.4 78 366.8 77.9 368.1 78.1 369.4 78.5 370.7 79.3 372.0 80.2 navy
text 100 85 "x2(t)" right size=7.2
text 100 76 "outcome 2" right italic size=6.4
arrow 110 37.6 390 37.6 thin
text 395 35 "t" left italic size=7
pline 110.0 33.3 111.3 33.5 112.6 33.4 113.9 33.2 115.2 32.8 116.5 32.3 117.9 31.9 119.2 31.5 120.5 31.3 121.8 31.3 123.1 31.5 124.4 32 125.7 32.8 127.0 33.8 128.3 35.1 129.7 36.4 131.0 37.9 132.3 39.4 133.6 40.9 134.9 42.2 136.2 43.4 137.5 44.4 138.8 45.1 140.1 45.6 141.4 46 142.8 46.2 144.1 46.3 145.4 46.3 146.7 46.4 148.0 46.5 149.3 46.8 150.6 47.2 151.9 47.7 153.2 48.5 154.5 49.4 155.8 50.4 157.2 51.4 158.5 52.3 159.8 53.2 161.1 53.8 162.4 54.1 163.7 54 165.0 53.6 166.3 52.7 167.6 51.5 168.9 49.9 170.3 48 171.6 46 172.9 43.9 174.2 41.8 175.5 39.9 176.8 38.3 178.1 37.1 179.4 36.4 180.7 36.1 182.1 36.4 183.4 37.2 184.7 38.4 186.0 39.9 187.3 41.6 188.6 43.3 189.9 44.9 191.2 46.2 192.5 47 193.8 47.3 195.2 47 196.5 45.9 197.8 44.1 199.1 41.7 200.4 38.7 201.7 35.2 203.0 31.5 204.3 27.7 205.6 24 206.9 20.7 208.2 17.9 209.6 15.9 210.9 14.7 212.2 14.4 213.5 15.2 214.8 16.9 216.1 19.6 217.4 23 218.7 27 220.0 31.5 221.3 36.1 222.7 40.6 224.0 44.9 225.3 48.6 226.6 51.7 227.9 53.9 229.2 55.2 230.5 55.4 231.8 54.7 233.1 53.1 234.4 50.7 235.8 47.7 237.1 44.2 238.4 40.4 239.7 36.7 241.0 33.1 242.3 29.8 243.6 27.1 244.9 25 246.2 23.7 247.6 23.1 248.9 23.2 250.2 24.1 251.5 25.6 252.8 27.6 254.1 29.9 255.4 32.5 256.7 35.2 258.0 37.7 259.3 40.1 260.6 42.1 262.0 43.7 263.3 44.8 264.6 45.4 265.9 45.5 267.2 45.1 268.5 44.2 269.8 42.9 271.1 41.3 272.4 39.3 273.8 37.2 275.1 34.9 276.4 32.6 277.7 30.2 279.0 27.9 280.3 25.8 281.6 23.7 282.9 21.9 284.2 20.3 285.5 18.9 286.9 17.9 288.2 17.1 289.5 16.7 290.8 16.7 292.1 17.1 293.4 17.9 294.7 19.1 296.0 20.7 297.3 22.7 298.6 25.1 299.9 27.7 301.3 30.5 302.6 33.4 303.9 36.3 305.2 39.2 306.5 41.8 307.8 44.1 309.1 46 310.4 47.4 311.7 48.2 313.1 48.5 314.4 48.2 315.7 47.4 317.0 46 318.3 44.4 319.6 42.4 320.9 40.4 322.2 38.4 323.5 36.5 324.8 35.1 326.1 34.1 327.5 33.6 328.8 33.8 330.1 34.7 331.4 36.2 332.7 38.3 334.0 40.9 335.3 43.9 336.6 47.1 337.9 50.4 339.2 53.5 340.6 56.3 341.9 58.6 343.2 60.4 344.5 61.4 345.8 61.6 347.1 61 348.4 59.6 349.7 57.5 351.0 54.8 352.4 51.6 353.7 48.2 355.0 44.6 356.3 41 357.6 37.7 358.9 34.8 360.2 32.4 361.5 30.6 362.8 29.5 364.1 29.1 365.4 29.4 366.8 30.3 368.1 31.6 369.4 33.4 370.7 35.4 372.0 37.5 navy
text 100 35 "xn(t)" right size=7.2
text 100 26 "outcome n" right italic size=6.4
line 190 17.6 190 162.6 red hidden
line 290 17.6 290 162.6 red hidden
text 190 7 "t1" center bold size=7.4
text 290 7 "t2" center bold size=7.4
text 190 168 "X(t1)" center bold size=7.4
text 290 168 "X(t2)" center bold size=7.4
:::

| Random variable | Random process |
|---|---|
| Each outcome gives a number | Each outcome gives a function of time |
| Described by f_{X}(x) | Described by f_{X(t)}(x), which can change with time |
| Example: the noise voltage at one instant | Example: the noise voltage observed as a waveform |

If the process is observed at a fixed time t_{1}, the values x_{1}(t_{1}), x_{2}(t_{1}), … form a **random variable** X(t_{1}).

**Mean**

**μ_{X}(t) = E[X(t)] = ∫_{−∞}^{∞} x f_{X(t)}(x) dx**

**Autocorrelation function**

**R_{X}(t_{1}, t_{2}) = E[X(t_{1})X(t_{2})]**

It is the mean of the product of two samples of the same process.

**Autocovariance function**

**C_{X}(t_{1}, t_{2}) = E[(X(t_{1}) − μ_{X}(t_{1}))(X(t_{2}) − μ_{X}(t_{2}))] = R_{X}(t_{1}, t_{2}) − μ_{X}(t_{1})μ_{X}(t_{2})**

**Stationary process**

- **Strictly stationary:** all the joint distribution functions stay the same when the time origin is shifted.
- **Wide-sense (weakly) stationary:** only two conditions are needed:

1. the mean is a constant: μ_{X}(t) = μ_{X};
2. the autocorrelation depends only on the time difference τ = t_{1} − t_{2}: R_{X}(t_{1}, t_{2}) = R_{X}(τ).

For such a process C_{X}(τ) = R_{X}(τ) − μ_{X}².

**Ergodic process:** averages over time of one sample function are equal to the ensemble averages. Then one long record is enough to measure the mean and the autocorrelation.

**Problem**

For A uniform in (0, 1): E[A] = 1/2, E[A²] = 1/3.

μ_{X}(t) = E[A] cos 2πf_{c}t = **½ cos 2πf_{c}t**

R_{X}(t_{1}, t_{2}) = E[A²] cos 2πf_{c}t_{1} cos 2πf_{c}t_{2} = **(1/3) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2}**

C_{X}(t_{1}, t_{2}) = (1/3 − 1/4) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2} = (1/12) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2}

The mean changes with time, so **the process is not stationary**.

## Properties of the Autocorrelation Function :: State and prove the properties of the autocorrelation function of a stationary process. Find the autocorrelation function of X(t) = A cos(2πf_{c}t + Θ), where Θ is uniform in (−π, π). [10 marks]

For a wide-sense stationary process **R_{X}(τ) = E[X(t + τ)X(t)]** for all t.

**Property 1: the value at τ = 0 is the mean-square value**

Put τ = 0: **R_{X}(0) = E[X²(t)]**. It is the average power of the process in a 1 Ω resistor.

**Property 2: it is an even function of τ**

R_{X}(−τ) = E[X(t − τ)X(t)]. Put t − τ = u, so that t = u + τ:

R_{X}(−τ) = E[X(u)X(u + τ)] = **R_{X}(τ)**

**Property 3: the maximum value is at τ = 0**

The mean of a square cannot be negative:

E[(X(t + τ) ± X(t))²] ≥ 0

E[X²(t + τ)] ± 2E[X(t + τ)X(t)] + E[X²(t)] ≥ 0

2R_{X}(0) ± 2R_{X}(τ) ≥ 0

So −R_{X}(0) ≤ R_{X}(τ) ≤ R_{X}(0), that is, **|R_{X}(τ)| ≤ R_{X}(0)**.

**Physical meaning**

R_{X}(τ) shows how closely two samples taken τ seconds apart are related. If the process changes rapidly, R_{X}(τ) falls quickly from its maximum. If it changes slowly, R_{X}(τ) falls slowly.

:::fig Autocorrelation function of slowly and rapidly changing processes
type: draw
size: 460 117
arrow 90 19.6 380 19.6 thin
text 388 17 "τ" left italic size=7.4
arrow 230 19.6 230 107.6 thin
text 236 105 "RX(τ)" left bold size=7.4
pline 100.0 27 101.6 27.4 103.2 27.8 104.9 28.3 106.5 28.8 108.1 29.3 109.8 29.8 111.4 30.4 113.0 30.9 114.6 31.5 116.2 32.1 117.9 32.7 119.5 33.4 121.1 34 122.8 34.7 124.4 35.4 126.0 36.2 127.6 36.9 129.2 37.7 130.9 38.5 132.5 39.3 134.1 40.2 135.8 41.1 137.4 41.9 139.0 42.8 140.6 43.8 142.2 44.7 143.9 45.7 145.5 46.7 147.1 47.7 148.8 48.7 150.4 49.7 152.0 50.7 153.6 51.8 155.2 52.9 156.9 53.9 158.5 55 160.1 56.1 161.8 57.3 163.4 58.4 165.0 59.5 166.6 60.6 168.2 61.7 169.9 62.9 171.5 64 173.1 65.1 174.8 66.2 176.4 67.3 178.0 68.4 179.6 69.5 181.2 70.6 182.9 71.7 184.5 72.7 186.1 73.8 187.8 74.8 189.4 75.8 191.0 76.8 192.6 77.7 194.2 78.6 195.9 79.5 197.5 80.4 199.1 81.3 200.8 82.1 202.4 82.8 204.0 83.6 205.6 84.3 207.2 84.9 208.9 85.6 210.5 86.1 212.1 86.7 213.8 87.2 215.4 87.6 217.0 88 218.6 88.4 220.2 88.7 221.9 89 223.5 89.2 225.1 89.4 226.8 89.5 228.4 89.6 230.0 89.6 231.6 89.6 233.2 89.5 234.9 89.4 236.5 89.2 238.1 89 239.8 88.7 241.4 88.4 243.0 88 244.6 87.6 246.2 87.2 247.9 86.7 249.5 86.1 251.1 85.6 252.8 84.9 254.4 84.3 256.0 83.6 257.6 82.8 259.2 82.1 260.9 81.3 262.5 80.4 264.1 79.5 265.8 78.6 267.4 77.7 269.0 76.8 270.6 75.8 272.2 74.8 273.9 73.8 275.5 72.7 277.1 71.7 278.8 70.6 280.4 69.5 282.0 68.4 283.6 67.3 285.2 66.2 286.9 65.1 288.5 64 290.1 62.9 291.8 61.7 293.4 60.6 295.0 59.5 296.6 58.4 298.2 57.3 299.9 56.1 301.5 55 303.1 53.9 304.8 52.9 306.4 51.8 308.0 50.7 309.6 49.7 311.2 48.7 312.9 47.7 314.5 46.7 316.1 45.7 317.8 44.7 319.4 43.8 321.0 42.8 322.6 41.9 324.2 41.1 325.9 40.2 327.5 39.3 329.1 38.5 330.8 37.7 332.4 36.9 334.0 36.2 335.6 35.4 337.2 34.7 338.9 34 340.5 33.4 342.1 32.7 343.8 32.1 345.4 31.5 347.0 30.9 348.6 30.4 350.2 29.8 351.9 29.3 353.5 28.8 355.1 28.3 356.8 27.8 358.4 27.4 360.0 27 navy thick
pline 100.0 19.6 101.3 19.6 102.6 19.6 103.9 19.6 105.2 19.6 106.5 19.6 107.8 19.6 109.1 19.6 110.4 19.6 111.7 19.6 113.0 19.6 114.3 19.6 115.6 19.6 116.9 19.6 118.2 19.6 119.5 19.6 120.8 19.6 122.1 19.6 123.4 19.6 124.7 19.6 126.0 19.6 127.3 19.6 128.6 19.6 129.9 19.6 131.2 19.6 132.5 19.6 133.8 19.6 135.1 19.6 136.4 19.6 137.7 19.6 139.0 19.6 140.3 19.6 141.6 19.6 142.9 19.6 144.2 19.6 145.5 19.6 146.8 19.6 148.1 19.6 149.4 19.6 150.7 19.6 152.0 19.6 153.3 19.6 154.6 19.6 155.9 19.6 157.2 19.6 158.5 19.6 159.8 19.6 161.1 19.6 162.4 19.6 163.7 19.6 165.0 19.6 166.3 19.6 167.6 19.7 168.9 19.7 170.2 19.7 171.5 19.8 172.8 19.8 174.1 19.9 175.4 19.9 176.7 20 178.0 20.2 179.3 20.3 180.6 20.5 181.9 20.7 183.2 21 184.5 21.3 185.8 21.7 187.1 22.2 188.4 22.8 189.7 23.4 191.0 24.2 192.3 25.1 193.6 26.1 194.9 27.3 196.2 28.7 197.5 30.2 198.8 31.9 200.1 33.7 201.4 35.8 202.7 38 204.0 40.5 205.3 43.1 206.6 45.9 207.9 48.8 209.2 51.9 210.5 55 211.8 58.3 213.1 61.6 214.4 64.9 215.7 68.1 217.0 71.3 218.3 74.4 219.6 77.3 220.9 80 222.2 82.4 223.5 84.5 224.8 86.3 226.1 87.7 227.4 88.8 228.7 89.4 230.0 89.6 231.3 89.4 232.6 88.8 233.9 87.7 235.2 86.3 236.5 84.5 237.8 82.4 239.1 80 240.4 77.3 241.7 74.4 243.0 71.3 244.3 68.1 245.6 64.9 246.9 61.6 248.2 58.3 249.5 55 250.8 51.9 252.1 48.8 253.4 45.9 254.7 43.1 256.0 40.5 257.3 38 258.6 35.8 259.9 33.7 261.2 31.9 262.5 30.2 263.8 28.7 265.1 27.3 266.4 26.1 267.7 25.1 269.0 24.2 270.3 23.4 271.6 22.8 272.9 22.2 274.2 21.7 275.5 21.3 276.8 21 278.1 20.7 279.4 20.5 280.7 20.3 282.0 20.2 283.3 20 284.6 19.9 285.9 19.9 287.2 19.8 288.5 19.8 289.8 19.7 291.1 19.7 292.4 19.7 293.7 19.6 295.0 19.6 296.3 19.6 297.6 19.6 298.9 19.6 300.2 19.6 301.5 19.6 302.8 19.6 304.1 19.6 305.4 19.6 306.7 19.6 308.0 19.6 309.3 19.6 310.6 19.6 311.9 19.6 313.2 19.6 314.5 19.6 315.8 19.6 317.1 19.6 318.4 19.6 319.7 19.6 321.0 19.6 322.3 19.6 323.6 19.6 324.9 19.6 326.2 19.6 327.5 19.6 328.8 19.6 330.1 19.6 331.4 19.6 332.7 19.6 334.0 19.6 335.3 19.6 336.6 19.6 337.9 19.6 339.2 19.6 340.5 19.6 341.8 19.6 343.1 19.6 344.4 19.6 345.7 19.6 347.0 19.6 348.3 19.6 349.6 19.6 350.9 19.6 352.2 19.6 353.5 19.6 354.8 19.6 356.1 19.6 357.4 19.6 358.7 19.6 360.0 19.6 red thick
text 224 90 "RX(0)" right size=7.2
text 300 63 "slowly changing process" left size=7.2
line 298 65.6 281 61.6 thin
text 150 79 "rapidly changing process" right size=7.2
line 152 79.6 209 58.6 thin
text 230 7 "0" center size=7.2
:::

**Sinusoidal wave with random phase**

f_{Θ}(θ) = 1/(2π) for −π ≤ θ ≤ π

R_{X}(τ) = E[A cos(2πf_{c}t + 2πf_{c}τ + Θ) × A cos(2πf_{c}t + Θ)]

Using cos a cos b = ½[cos(a + b) + cos(a − b)],

R_{X}(τ) = (A²/2) E[cos(4πf_{c}t + 2πf_{c}τ + 2Θ)] + (A²/2) cos 2πf_{c}τ

The first term is the mean of a cosine over two complete cycles of Θ, so it is zero.

**R_{X}(τ) = (A²/2) cos 2πf_{c}τ**

- It is periodic with the same frequency f_{c} as the wave, but the phase is lost.
- R_{X}(0) = A²/2, which is the average power of a sine wave of amplitude A.
- The mean is E[X(t)] = 0, so the process is wide-sense stationary.

**Problem**

R_{X}(τ) = 25 + 4/(1 + 6τ²). Find the mean and the variance.

As τ → ∞ the samples become unrelated and R_{X}(τ) → μ_{X}². So μ_{X}² = 25 and **μ_{X} = ±5**.

E[X²] = R_{X}(0) = 25 + 4 = 29, and σ_{X}² = 29 − 25 = **4**.

## Cross-Correlation Functions :: Define the cross-correlation functions of two random processes and state their properties. X(t) is a stationary process. Find the cross-correlation of X_{1}(t) = X(t) cos(2πf_{c}t + Θ) and X_{2}(t) = X(t) sin(2πf_{c}t + Θ), where Θ is uniform in (0, 2π) and independent of X(t). [8 marks]

Consider two random processes X(t) and Y(t). Their two cross-correlation functions are

**R_{XY}(t, u) = E[X(t)Y(u)]** and **R_{YX}(t, u) = E[Y(t)X(u)]**

The four correlation functions are written together as the **correlation matrix**, with R_{X}(t, u) and R_{Y}(t, u) on the main diagonal and R_{XY}(t, u) and R_{YX}(t, u) off the diagonal.

If each process is wide-sense stationary and the cross-correlation depends only on τ = t − u, the processes are **jointly stationary** and R_{XY}(t, u) = R_{XY}(τ).

**Properties**

1. The cross-correlation function is in general **not even** and does **not** have its maximum at τ = 0.
2. It has a symmetry relation: **R_{XY}(τ) = R_{YX}(−τ)**, because E[X(t)Y(t − τ)] = E[Y(u)X(u + τ)] with u = t − τ.
3. |R_{XY}(τ)| ≤ √[R_{X}(0)R_{Y}(0)].
4. If the processes are **independent**, R_{XY}(τ) = μ_{X}μ_{Y}.
5. If R_{XY}(τ) = 0 for all τ, the processes are **orthogonal**.

**Sum of two processes:** if Z(t) = X(t) + Y(t), then R_{Z}(τ) = R_{X}(τ) + R_{Y}(τ) + R_{XY}(τ) + R_{YX}(τ). When X and Y are orthogonal the powers simply add.

**Quadrature-modulated processes**

:::fig Generation of two quadrature-modulated processes
type: draw
size: 460 109
text 70 52.4 "X(t)" right bold size=7.6
line 76 55 130 55 navy
dot 130 55
line 130 55 130 95 navy
line 130 55 130 15 navy
arrow 130 95 202 95 navy
arrow 130 15 202 15 navy
circle 210 95 8 thin fill=white
text 210 92.7 "×" center bold size=10
circle 210 15 8 thin fill=white
text 210 12.7 "×" center bold size=10
arrow 218 95 300 95 navy
arrow 218 15 300 15 navy
text 306 92.4 "X1(t) = X(t) cos(2πfct + Θ)" left bold size=7.4
text 306 12.4 "X2(t) = X(t) sin(2πfct + Θ)" left bold size=7.4
poly 173 45 247 45 247 65 173 65 thin fill=cream
text 210 52.4 "oscillator" center size=7.2
arrow 210 65 210 86.5 navy
arrow 210 45 210 23.5 navy
text 216 73.4 "cos" left size=7.2
text 216 31.4 "sin (90° shift)" left size=7.2
:::

R_{12}(τ) = E[X_{1}(t)X_{2}(t − τ)]

= E[X(t)X(t − τ)] × E[cos(2πf_{c}t + Θ) sin(2πf_{c}t − 2πf_{c}τ + Θ)], because Θ is independent of X(t)

Using cos a sin b = ½[sin(a + b) − sin(a − b)],

= R_{X}(τ) × ½ E[sin(4πf_{c}t − 2πf_{c}τ + 2Θ) − sin 2πf_{c}τ]

The mean of the first sine over Θ is zero. So

**R_{12}(τ) = −½ R_{X}(τ) sin 2πf_{c}τ**

At τ = 0, sin 0 = 0 and R_{12}(0) = 0. So samples of X_{1}(t) and X_{2}(t) taken **at the same instant are orthogonal**. This is why two messages can be sent on one carrier frequency with carriers 90° apart.

## Gaussian Process and Distribution Function :: Define a Gaussian process and state its properties. Explain the Gaussian distribution function and the Q-function. A noise voltage is Gaussian with zero mean and standard deviation 2 V. Find the probability that it exceeds 3 V, and that its magnitude is below 4 V. [10 marks]

**Definition**

Let a random process X(t) be multiplied by any function g(t) and integrated over an interval 0 to T:

Y = ∫_{0}^{T} g(t)X(t) dt

If the random variable Y has a Gaussian distribution for **every** g(t) that gives a finite mean-square value, X(t) is a **Gaussian process**.

**Gaussian (normal) density**

**f_{Y}(y) = [1/(σ_{Y}√(2π))] exp[−(y − μ_{Y})²/(2σ_{Y}²)]**

The curve is bell shaped, symmetrical about the mean μ_{Y}, and its width depends on σ_{Y}. When μ_{Y} = 0 and σ_{Y} = 1 it is called the **normalised** Gaussian density.

:::fig Normalised Gaussian density, and the tail area Q(x)
type: draw
size: 460 115
poly 101.4 28 101.4 65.9 103.8 69.6 106.1 73.3 108.5 76.9 110.8 80.2 113.2 83.1 115.6 85.6 117.9 87.7 120.3 89.2 122.6 90.1 125.0 90.4 127.4 90.1 129.7 89.2 132.1 87.7 134.4 85.6 136.8 83.1 139.2 80.2 141.5 76.9 143.9 73.3 146.2 69.6 148.6 65.9 148.6 28 thin fill=blue
arrow 40 28 218 28 navy
arrow 40 28 40 108 navy
pline 40.0 28.1 42.8 28.1 45.7 28.2 48.5 28.3 51.3 28.5 54.2 28.7 57.0 29 59.8 29.4 62.7 29.9 65.5 30.6 68.3 31.5 71.2 32.6 74.0 34.1 76.8 35.8 79.7 37.9 82.5 40.4 85.3 43.2 88.2 46.5 91.0 50.1 93.8 54.1 96.7 58.4 99.5 62.9 102.3 67.4 105.2 71.9 108.0 76.2 110.8 80.2 113.7 83.6 116.5 86.5 119.3 88.7 122.2 90 125.0 90.4 127.8 90 130.7 88.7 133.5 86.5 136.3 83.6 139.2 80.2 142.0 76.2 144.8 71.9 147.7 67.4 150.5 62.9 153.3 58.4 156.2 54.1 159.0 50.1 161.8 46.5 164.7 43.2 167.5 40.4 170.3 37.9 173.2 35.8 176.0 34.1 178.8 32.6 181.7 31.5 184.5 30.6 187.3 29.9 190.2 29.4 193.0 29 195.8 28.7 198.7 28.5 201.5 28.3 204.3 28.2 207.2 28.1 210.0 28.1 navy thick
text 101.4 18.4 "−1" center size=7
text 125 18.4 "0" center size=7
text 148.6 18.4 "1" center size=7
text 125 52 "68.3%" center size=7
text 77.8 18.4 "−2" center size=7
text 172.2 18.4 "2" center size=7
text 216 18 "y" right size=7.4
text 45 103 "fY(y)" left size=7.4
text 125 7 "mean 0, variance 1" center bold size=7.5
poly 371.0 28 371.0 62.1 373.9 57.5 376.9 53.1 379.8 49 382.8 45.4 385.7 42.1 388.7 39.3 391.6 36.9 394.6 34.9 397.5 33.3 400.5 31.9 403.4 30.9 406.4 30.1 409.3 29.5 412.3 29.1 415.2 28.7 418.2 28.5 421.1 28.3 424.1 28.2 427.0 28.1 430.0 28.1 430.0 28 thin fill=pink
arrow 260 28 438 28 navy
arrow 260 28 260 108 navy
pline 260.0 28.1 262.8 28.1 265.7 28.2 268.5 28.3 271.3 28.5 274.2 28.7 277.0 29 279.8 29.4 282.7 29.9 285.5 30.6 288.3 31.5 291.2 32.6 294.0 34.1 296.8 35.8 299.7 37.9 302.5 40.4 305.3 43.2 308.2 46.5 311.0 50.1 313.8 54.1 316.7 58.4 319.5 62.9 322.3 67.4 325.2 71.9 328.0 76.2 330.8 80.2 333.7 83.6 336.5 86.5 339.3 88.7 342.2 90 345.0 90.4 347.8 90 350.7 88.7 353.5 86.5 356.3 83.6 359.2 80.2 362.0 76.2 364.8 71.9 367.7 67.4 370.5 62.9 373.3 58.4 376.2 54.1 379.0 50.1 381.8 46.5 384.7 43.2 387.5 40.4 390.3 37.9 393.2 35.8 396.0 34.1 398.8 32.6 401.7 31.5 404.5 30.6 407.3 29.9 410.2 29.4 413.0 29 415.8 28.7 418.7 28.5 421.5 28.3 424.3 28.2 427.2 28.1 430.0 28.1 navy thick
text 371 18.4 "x" center size=7
text 396.6 53.3 "area = Q(x)" left size=7
text 335.6 47.3 "area = Φ(x)" center size=7
text 436 18 "y" right size=7.4
text 345 7 "tail probability" center bold size=7.5
:::

**Why it is important**

The **central limit theorem** says that the sum of a large number of independent random variables, each making only a small contribution, tends to a Gaussian distribution. Thermal noise is caused by the random motion of a very large number of electrons, so it is modelled as a Gaussian process.

**Properties**

1. If a Gaussian process is applied to a stable **linear filter**, the output is also Gaussian.
2. Samples X(t_{1}), X(t_{2}), … X(t_{n}) of a Gaussian process are **jointly Gaussian** for any n. They are completely described by their means and covariances.
3. If a Gaussian process is wide-sense stationary, it is also strictly stationary.
4. If the samples are **uncorrelated**, they are also **statistically independent**.

**Gaussian distribution function**

The normalised distribution function is

Φ(x) = [1/√(2π)] ∫_{−∞}^{x} exp(−s²/2) ds

The integral has no simple formula, so tables are used. The area of the tail is the **Q-function**:

**Q(x) = [1/√(2π)] ∫_{x}^{∞} exp(−s²/2) ds = 1 − Φ(x)**, and Q(−x) = 1 − Q(x)

For any Gaussian variable, **P(Y > y) = Q[(y − μ_{Y})/σ_{Y}]**.

| x | 0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|
| Q(x) | 0.5 | 0.3085 | 0.1587 | 0.0668 | 0.0228 | 0.0062 | 0.0013 |

**Problem**

(a) P(Y > 3) = Q[(3 − 0)/2] = Q(1.5) = **0.0668**

(b) P(|Y| < 4) = 1 − 2Q(4/2) = 1 − 2 × 0.0228 = **0.954**

So the noise voltage stays within ±2σ for about 95% of the time.

# Module 2: Amplitude Modulation and Circuits

## AM Concepts and Modulation Index :: What is modulation and why is it needed? Derive the expression for an AM wave and draw its waveforms. Define the modulation index and percentage of modulation. What happens when m is more than 1? An oscilloscope shows an AM wave with a largest peak-to-peak value of 60 mV and a smallest of 20 mV. Find m, V_{c} and V_{m}. [10 marks]

**Modulation** is the process of changing one property of a high-frequency carrier in step with the information signal. It is needed because:

- an antenna must be about a quarter wavelength long, so low audio frequencies would need an antenna many kilometres long;
- without it, all the stations would occupy the same audio band and interfere with each other;
- it allows several signals to share one medium (multiplexing).

In **amplitude modulation (AM)** the amplitude of the carrier changes in step with the message. Its frequency and phase stay constant.

**Expression for the AM wave**

Carrier: v_{c} = V_{c} sin 2πf_{c}t

Modulating signal: v_{m} = V_{m} sin 2πf_{m}t, with f_{m} much smaller than f_{c}

The message rides on the carrier peak, so the instantaneous value of the **envelope** is

v_{1} = V_{c} + v_{m} = V_{c} + V_{m} sin 2πf_{m}t

The AM wave is a carrier with this amplitude:

v_{2} = v_{1} sin 2πf_{c}t = (V_{c} + V_{m} sin 2πf_{m}t) sin 2πf_{c}t

**v_{AM} = V_{c}(1 + m sin 2πf_{m}t) sin 2πf_{c}t**, where m = V_{m}/V_{c}

:::fig Modulating signal, carrier and AM wave
type: draw
size: 460 203.4
arrow 110 175.4 420 175.4 thin
text 425 172.8 "t" left italic size=7
arrow 110 157.4 110 197.4 thin
pline 110.0 175.4 112.2 177 114.5 178.5 116.8 180 119.0 181.5 121.2 182.9 123.5 184.2 125.8 185.4 128.0 186.5 130.2 187.5 132.5 188.4 134.8 189.1 137.0 189.7 139.2 190.1 141.5 190.3 143.8 190.4 146.0 190.3 148.2 190.1 150.5 189.7 152.8 189.1 155.0 188.4 157.2 187.5 159.5 186.5 161.8 185.4 164.0 184.2 166.2 182.9 168.5 181.5 170.8 180 173.0 178.5 175.2 177 177.5 175.4 179.8 173.8 182.0 172.3 184.2 170.8 186.5 169.3 188.8 167.9 191.0 166.6 193.2 165.4 195.5 164.3 197.8 163.3 200.0 162.4 202.2 161.7 204.5 161.1 206.8 160.7 209.0 160.5 211.2 160.4 213.5 160.5 215.8 160.7 218.0 161.1 220.2 161.7 222.5 162.4 224.8 163.3 227.0 164.3 229.2 165.4 231.5 166.6 233.8 167.9 236.0 169.3 238.2 170.8 240.5 172.3 242.8 173.8 245.0 175.4 247.2 177 249.5 178.5 251.8 180 254.0 181.5 256.2 182.9 258.5 184.2 260.8 185.4 263.0 186.5 265.2 187.5 267.5 188.4 269.8 189.1 272.0 189.7 274.2 190.1 276.5 190.3 278.8 190.4 281.0 190.3 283.2 190.1 285.5 189.7 287.8 189.1 290.0 188.4 292.2 187.5 294.5 186.5 296.8 185.4 299.0 184.2 301.2 182.9 303.5 181.5 305.8 180 308.0 178.5 310.2 177 312.5 175.4 314.8 173.8 317.0 172.3 319.2 170.8 321.5 169.3 323.8 167.9 326.0 166.6 328.2 165.4 330.5 164.3 332.8 163.3 335.0 162.4 337.2 161.7 339.5 161.1 341.8 160.7 344.0 160.5 346.2 160.4 348.5 160.5 350.8 160.7 353.0 161.1 355.2 161.7 357.5 162.4 359.8 163.3 362.0 164.3 364.2 165.4 366.5 166.6 368.8 167.9 371.0 169.3 373.2 170.8 375.5 172.3 377.8 173.8 380.0 175.4 red thick
text 100 172.8 "modulating signal" right size=7.2
line 352 190.4 398 190.4 cons
arrow 394 175.4 394 190.4 navy
text 399 180.8 "Vm" left bold size=7.4
arrow 110 120.4 420 120.4 thin
text 425 117.8 "t" left italic size=7
arrow 110 100.4 110 144.4 thin
pline 110.0 120.4 110.6 125.3 111.2 129.8 111.8 133.3 112.5 135.6 113.1 136.4 113.7 135.6 114.3 133.3 114.9 129.8 115.5 125.3 116.1 120.4 116.8 115.5 117.4 111 118.0 107.5 118.6 105.2 119.2 104.4 119.8 105.2 120.4 107.5 121.0 111 121.7 115.5 122.3 120.4 122.9 125.3 123.5 129.8 124.1 133.3 124.7 135.6 125.3 136.4 126.0 135.6 126.6 133.3 127.2 129.8 127.8 125.3 128.4 120.4 129.0 115.5 129.6 111 130.2 107.5 130.9 105.2 131.5 104.4 132.1 105.2 132.7 107.5 133.3 111 133.9 115.5 134.5 120.4 135.2 125.3 135.8 129.8 136.4 133.3 137.0 135.6 137.6 136.4 138.2 135.6 138.8 133.3 139.5 129.8 140.1 125.3 140.7 120.4 141.3 115.5 141.9 111 142.5 107.5 143.1 105.2 143.8 104.4 144.4 105.2 145.0 107.5 145.6 111 146.2 115.5 146.8 120.4 147.4 125.3 148.0 129.8 148.7 133.3 149.3 135.6 149.9 136.4 150.5 135.6 151.1 133.3 151.7 129.8 152.3 125.3 153.0 120.4 153.6 115.5 154.2 111 154.8 107.5 155.4 105.2 156.0 104.4 156.6 105.2 157.2 107.5 157.9 111 158.5 115.5 159.1 120.4 159.7 125.3 160.3 129.8 160.9 133.3 161.5 135.6 162.2 136.4 162.8 135.6 163.4 133.3 164.0 129.8 164.6 125.3 165.2 120.4 165.8 115.5 166.5 111 167.1 107.5 167.7 105.2 168.3 104.4 168.9 105.2 169.5 107.5 170.1 111 170.8 115.5 171.4 120.4 172.0 125.3 172.6 129.8 173.2 133.3 173.8 135.6 174.4 136.4 175.0 135.6 175.7 133.3 176.3 129.8 176.9 125.3 177.5 120.4 178.1 115.5 178.7 111 179.3 107.5 180.0 105.2 180.6 104.4 181.2 105.2 181.8 107.5 182.4 111 183.0 115.5 183.6 120.4 184.2 125.3 184.9 129.8 185.5 133.3 186.1 135.6 186.7 136.4 187.3 135.6 187.9 133.3 188.5 129.8 189.2 125.3 189.8 120.4 190.4 115.5 191.0 111 191.6 107.5 192.2 105.2 192.8 104.4 193.5 105.2 194.1 107.5 194.7 111 195.3 115.5 195.9 120.4 196.5 125.3 197.1 129.8 197.8 133.3 198.4 135.6 199.0 136.4 199.6 135.6 200.2 133.3 200.8 129.8 201.4 125.3 202.0 120.4 202.7 115.5 203.3 111 203.9 107.5 204.5 105.2 205.1 104.4 205.7 105.2 206.3 107.5 207.0 111 207.6 115.5 208.2 120.4 208.8 125.3 209.4 129.8 210.0 133.3 210.6 135.6 211.2 136.4 211.9 135.6 212.5 133.3 213.1 129.8 213.7 125.3 214.3 120.4 214.9 115.5 215.5 111 216.2 107.5 216.8 105.2 217.4 104.4 218.0 105.2 218.6 107.5 219.2 111 219.8 115.5 220.5 120.4 221.1 125.3 221.7 129.8 222.3 133.3 222.9 135.6 223.5 136.4 224.1 135.6 224.8 133.3 225.4 129.8 226.0 125.3 226.6 120.4 227.2 115.5 227.8 111 228.4 107.5 229.0 105.2 229.7 104.4 230.3 105.2 230.9 107.5 231.5 111 232.1 115.5 232.7 120.4 233.3 125.3 234.0 129.8 234.6 133.3 235.2 135.6 235.8 136.4 236.4 135.6 237.0 133.3 237.6 129.8 238.2 125.3 238.9 120.4 239.5 115.5 240.1 111 240.7 107.5 241.3 105.2 241.9 104.4 242.5 105.2 243.2 107.5 243.8 111 244.4 115.5 245.0 120.4 245.6 125.3 246.2 129.8 246.8 133.3 247.5 135.6 248.1 136.4 248.7 135.6 249.3 133.3 249.9 129.8 250.5 125.3 251.1 120.4 251.8 115.5 252.4 111 253.0 107.5 253.6 105.2 254.2 104.4 254.8 105.2 255.4 107.5 256.0 111 256.7 115.5 257.3 120.4 257.9 125.3 258.5 129.8 259.1 133.3 259.7 135.6 260.3 136.4 261.0 135.6 261.6 133.3 262.2 129.8 262.8 125.3 263.4 120.4 264.0 115.5 264.6 111 265.2 107.5 265.9 105.2 266.5 104.4 267.1 105.2 267.7 107.5 268.3 111 268.9 115.5 269.5 120.4 270.2 125.3 270.8 129.8 271.4 133.3 272.0 135.6 272.6 136.4 273.2 135.6 273.8 133.3 274.5 129.8 275.1 125.3 275.7 120.4 276.3 115.5 276.9 111 277.5 107.5 278.1 105.2 278.8 104.4 279.4 105.2 280.0 107.5 280.6 111 281.2 115.5 281.8 120.4 282.4 125.3 283.0 129.8 283.7 133.3 284.3 135.6 284.9 136.4 285.5 135.6 286.1 133.3 286.7 129.8 287.3 125.3 288.0 120.4 288.6 115.5 289.2 111 289.8 107.5 290.4 105.2 291.0 104.4 291.6 105.2 292.2 107.5 292.9 111 293.5 115.5 294.1 120.4 294.7 125.3 295.3 129.8 295.9 133.3 296.5 135.6 297.2 136.4 297.8 135.6 298.4 133.3 299.0 129.8 299.6 125.3 300.2 120.4 300.8 115.5 301.5 111 302.1 107.5 302.7 105.2 303.3 104.4 303.9 105.2 304.5 107.5 305.1 111 305.8 115.5 306.4 120.4 307.0 125.3 307.6 129.8 308.2 133.3 308.8 135.6 309.4 136.4 310.0 135.6 310.7 133.3 311.3 129.8 311.9 125.3 312.5 120.4 313.1 115.5 313.7 111 314.3 107.5 315.0 105.2 315.6 104.4 316.2 105.2 316.8 107.5 317.4 111 318.0 115.5 318.6 120.4 319.2 125.3 319.9 129.8 320.5 133.3 321.1 135.6 321.7 136.4 322.3 135.6 322.9 133.3 323.5 129.8 324.2 125.3 324.8 120.4 325.4 115.5 326.0 111 326.6 107.5 327.2 105.2 327.8 104.4 328.5 105.2 329.1 107.5 329.7 111 330.3 115.5 330.9 120.4 331.5 125.3 332.1 129.8 332.8 133.3 333.4 135.6 334.0 136.4 334.6 135.6 335.2 133.3 335.8 129.8 336.4 125.3 337.0 120.4 337.7 115.5 338.3 111 338.9 107.5 339.5 105.2 340.1 104.4 340.7 105.2 341.3 107.5 342.0 111 342.6 115.5 343.2 120.4 343.8 125.3 344.4 129.8 345.0 133.3 345.6 135.6 346.2 136.4 346.9 135.6 347.5 133.3 348.1 129.8 348.7 125.3 349.3 120.4 349.9 115.5 350.5 111 351.2 107.5 351.8 105.2 352.4 104.4 353.0 105.2 353.6 107.5 354.2 111 354.8 115.5 355.5 120.4 356.1 125.3 356.7 129.8 357.3 133.3 357.9 135.6 358.5 136.4 359.1 135.6 359.8 133.3 360.4 129.8 361.0 125.3 361.6 120.4 362.2 115.5 362.8 111 363.4 107.5 364.0 105.2 364.7 104.4 365.3 105.2 365.9 107.5 366.5 111 367.1 115.5 367.7 120.4 368.3 125.3 369.0 129.8 369.6 133.3 370.2 135.6 370.8 136.4 371.4 135.6 372.0 133.3 372.6 129.8 373.2 125.3 373.9 120.4 374.5 115.5 375.1 111 375.7 107.5 376.3 105.2 376.9 104.4 377.5 105.2 378.2 107.5 378.8 111 379.4 115.5 380.0 120.4 navy
text 100 117.8 "carrier" right size=7.2
line 376 136.4 398 136.4 cons
arrow 394 120.4 394 136.4 navy
text 399 126.8 "Vc" left bold size=7.4
arrow 110 45.4 420 45.4 thin
text 425 42.8 "t" left italic size=7
arrow 110 7.4 110 89.4 thin
pline 110.0 45.4 110.5 52 111.1 58.4 111.6 63.9 112.2 68.1 112.7 70.7 113.2 71.5 113.8 70.2 114.3 66.9 114.9 62 115.4 55.6 115.9 48.2 116.5 40.5 117.0 32.9 117.6 26.1 118.1 20.7 118.6 17 119.2 15.4 119.7 16.2 120.3 19.1 120.8 24.2 121.3 31 121.9 39.1 122.4 47.8 123.0 56.5 123.5 64.5 124.0 71.2 124.6 76 125.1 78.5 125.7 78.5 126.2 76 126.7 71.1 127.3 64.2 127.8 55.7 128.4 46.3 128.9 36.7 129.4 27.6 130.0 19.8 130.5 13.9 131.1 10.3 131.6 9.3 132.1 11.1 132.7 15.6 133.2 22.4 133.8 31 134.3 40.8 134.8 51 135.4 60.9 135.9 69.6 136.5 76.6 137.0 81.3 137.5 83.2 138.1 82.2 138.6 78.5 139.2 72.2 139.7 63.8 140.2 54 140.8 43.5 141.3 33.1 141.9 23.6 142.4 15.8 142.9 10.3 143.5 7.4 144.0 7.4 144.6 10.3 145.1 15.8 145.6 23.6 146.2 33.1 146.7 43.5 147.3 54 147.8 63.8 148.3 72.2 148.9 78.5 149.4 82.2 150.0 83.2 150.5 81.3 151.0 76.6 151.6 69.6 152.1 60.9 152.7 51 153.2 40.8 153.7 31 154.3 22.4 154.8 15.6 155.4 11.1 155.9 9.3 156.4 10.3 157.0 13.9 157.5 19.8 158.1 27.6 158.6 36.7 159.1 46.3 159.7 55.7 160.2 64.2 160.8 71.1 161.3 76 161.8 78.5 162.4 78.5 162.9 76 163.5 71.2 164.0 64.5 164.5 56.5 165.1 47.8 165.6 39.1 166.2 31 166.7 24.2 167.2 19.1 167.8 16.2 168.3 15.4 168.9 17 169.4 20.7 169.9 26.1 170.5 32.9 171.0 40.5 171.6 48.2 172.1 55.6 172.6 62 173.2 66.9 173.7 70.2 174.3 71.5 174.8 70.7 175.3 68.1 175.9 63.9 176.4 58.4 177.0 52 177.5 45.4 178.0 38.9 178.6 33.2 179.1 28.5 179.7 25.2 180.2 23.6 180.7 23.6 181.3 25.3 181.8 28.5 182.4 32.8 182.9 37.9 183.4 43.4 184.0 48.9 184.5 53.9 185.1 58.1 185.6 61.2 186.1 63 186.7 63.4 187.2 62.5 187.8 60.3 188.3 57.1 188.8 53.1 189.4 48.7 189.9 44.2 190.5 39.9 191.0 36.3 191.5 33.4 192.1 31.6 192.6 30.8 193.2 31.2 193.7 32.6 194.2 34.9 194.8 38 195.3 41.4 195.9 45.1 196.4 48.6 196.9 51.8 197.5 54.4 198.0 56.2 198.6 57.2 199.1 57.2 199.6 56.4 200.2 54.8 200.7 52.5 201.3 49.8 201.8 46.8 202.3 43.8 202.9 41 203.4 38.6 204.0 36.7 204.5 35.6 205.0 35.2 205.6 35.6 206.1 36.7 206.7 38.4 207.2 40.7 207.7 43.2 208.3 45.9 208.8 48.5 209.4 50.9 209.9 52.8 210.4 54.2 211.0 54.9 211.5 54.9 212.1 54.2 212.6 52.8 213.1 50.9 213.7 48.5 214.2 45.9 214.8 43.2 215.3 40.7 215.8 38.4 216.4 36.7 216.9 35.6 217.5 35.2 218.0 35.6 218.5 36.7 219.1 38.6 219.6 41 220.2 43.8 220.7 46.8 221.2 49.8 221.8 52.5 222.3 54.8 222.9 56.4 223.4 57.2 223.9 57.2 224.5 56.2 225.0 54.4 225.6 51.8 226.1 48.6 226.6 45.1 227.2 41.4 227.7 38 228.3 34.9 228.8 32.6 229.3 31.2 229.9 30.8 230.4 31.6 231.0 33.4 231.5 36.3 232.0 39.9 232.6 44.2 233.1 48.7 233.7 53.1 234.2 57.1 234.7 60.3 235.3 62.5 235.8 63.4 236.4 63 236.9 61.2 237.4 58.1 238.0 53.9 238.5 48.9 239.1 43.4 239.6 37.9 240.1 32.8 240.7 28.5 241.2 25.3 241.8 23.6 242.3 23.6 242.8 25.2 243.4 28.5 243.9 33.2 244.5 38.9 245.0 45.4 245.5 52 246.1 58.4 246.6 63.9 247.2 68.1 247.7 70.7 248.2 71.5 248.8 70.2 249.3 66.9 249.9 62 250.4 55.6 250.9 48.2 251.5 40.5 252.0 32.9 252.6 26.1 253.1 20.7 253.6 17 254.2 15.4 254.7 16.2 255.3 19.1 255.8 24.2 256.3 31 256.9 39.1 257.4 47.8 258.0 56.5 258.5 64.5 259.0 71.2 259.6 76 260.1 78.5 260.7 78.5 261.2 76 261.7 71.1 262.3 64.2 262.8 55.7 263.4 46.3 263.9 36.7 264.4 27.6 265.0 19.8 265.5 13.9 266.1 10.3 266.6 9.3 267.1 11.1 267.7 15.6 268.2 22.4 268.8 31 269.3 40.8 269.8 51 270.4 60.9 270.9 69.6 271.5 76.6 272.0 81.3 272.5 83.2 273.1 82.2 273.6 78.5 274.2 72.2 274.7 63.8 275.2 54 275.8 43.5 276.3 33.1 276.9 23.6 277.4 15.8 277.9 10.3 278.5 7.4 279.0 7.4 279.6 10.3 280.1 15.8 280.6 23.6 281.2 33.1 281.7 43.5 282.3 54 282.8 63.8 283.3 72.2 283.9 78.5 284.4 82.2 285.0 83.2 285.5 81.3 286.0 76.6 286.6 69.6 287.1 60.9 287.7 51 288.2 40.8 288.7 31 289.3 22.4 289.8 15.6 290.4 11.1 290.9 9.3 291.4 10.3 292.0 13.9 292.5 19.8 293.1 27.6 293.6 36.7 294.1 46.3 294.7 55.7 295.2 64.2 295.8 71.1 296.3 76 296.8 78.5 297.4 78.5 297.9 76 298.5 71.2 299.0 64.5 299.5 56.5 300.1 47.8 300.6 39.1 301.2 31 301.7 24.2 302.2 19.1 302.8 16.2 303.3 15.4 303.9 17 304.4 20.7 304.9 26.1 305.5 32.9 306.0 40.5 306.6 48.2 307.1 55.6 307.6 62 308.2 66.9 308.7 70.2 309.3 71.5 309.8 70.7 310.3 68.1 310.9 63.9 311.4 58.4 312.0 52 312.5 45.4 313.0 38.9 313.6 33.2 314.1 28.5 314.7 25.2 315.2 23.6 315.7 23.6 316.3 25.3 316.8 28.5 317.4 32.8 317.9 37.9 318.4 43.4 319.0 48.9 319.5 53.9 320.1 58.1 320.6 61.2 321.1 63 321.7 63.4 322.2 62.5 322.8 60.3 323.3 57.1 323.8 53.1 324.4 48.7 324.9 44.2 325.5 39.9 326.0 36.3 326.5 33.4 327.1 31.6 327.6 30.8 328.2 31.2 328.7 32.6 329.2 34.9 329.8 38 330.3 41.4 330.9 45.1 331.4 48.6 331.9 51.8 332.5 54.4 333.0 56.2 333.6 57.2 334.1 57.2 334.6 56.4 335.2 54.8 335.7 52.5 336.3 49.8 336.8 46.8 337.3 43.8 337.9 41 338.4 38.6 339.0 36.7 339.5 35.6 340.0 35.2 340.6 35.6 341.1 36.7 341.7 38.4 342.2 40.7 342.7 43.2 343.3 45.9 343.8 48.5 344.4 50.9 344.9 52.8 345.4 54.2 346.0 54.9 346.5 54.9 347.1 54.2 347.6 52.8 348.1 50.9 348.7 48.5 349.2 45.9 349.8 43.2 350.3 40.7 350.8 38.4 351.4 36.7 351.9 35.6 352.5 35.2 353.0 35.6 353.5 36.7 354.1 38.6 354.6 41 355.2 43.8 355.7 46.8 356.2 49.8 356.8 52.5 357.3 54.8 357.9 56.4 358.4 57.2 358.9 57.2 359.5 56.2 360.0 54.4 360.6 51.8 361.1 48.6 361.6 45.1 362.2 41.4 362.7 38 363.3 34.9 363.8 32.6 364.3 31.2 364.9 30.8 365.4 31.6 366.0 33.4 366.5 36.3 367.0 39.9 367.6 44.2 368.1 48.7 368.7 53.1 369.2 57.1 369.7 60.3 370.3 62.5 370.8 63.4 371.4 63 371.9 61.2 372.4 58.1 373.0 53.9 373.5 48.9 374.1 43.4 374.6 37.9 375.1 32.8 375.7 28.5 376.2 25.3 376.8 23.6 377.3 23.6 377.8 25.2 378.4 28.5 378.9 33.2 379.5 38.9 380.0 45.4 navy
pline 110.0 69.4 112.2 70.9 114.5 72.4 116.8 73.8 119.0 75.3 121.2 76.6 123.5 77.9 125.8 79 128.0 80.1 130.2 81 132.5 81.9 134.8 82.6 137.0 83.1 139.2 83.5 141.5 83.7 143.8 83.8 146.0 83.7 148.2 83.5 150.5 83.1 152.8 82.6 155.0 81.9 157.2 81 159.5 80.1 161.8 79 164.0 77.9 166.2 76.6 168.5 75.3 170.8 73.8 173.0 72.4 175.2 70.9 177.5 69.4 179.8 67.9 182.0 66.4 184.2 65 186.5 63.5 188.8 62.2 191.0 60.9 193.2 59.8 195.5 58.7 197.8 57.8 200.0 56.9 202.2 56.2 204.5 55.7 206.8 55.3 209.0 55.1 211.2 55 213.5 55.1 215.8 55.3 218.0 55.7 220.2 56.2 222.5 56.9 224.8 57.8 227.0 58.7 229.2 59.8 231.5 60.9 233.8 62.2 236.0 63.5 238.2 65 240.5 66.4 242.8 67.9 245.0 69.4 247.2 70.9 249.5 72.4 251.8 73.8 254.0 75.3 256.2 76.6 258.5 77.9 260.8 79 263.0 80.1 265.2 81 267.5 81.9 269.8 82.6 272.0 83.1 274.2 83.5 276.5 83.7 278.8 83.8 281.0 83.7 283.2 83.5 285.5 83.1 287.8 82.6 290.0 81.9 292.2 81 294.5 80.1 296.8 79 299.0 77.9 301.2 76.6 303.5 75.3 305.8 73.8 308.0 72.4 310.2 70.9 312.5 69.4 314.8 67.9 317.0 66.4 319.2 65 321.5 63.5 323.8 62.2 326.0 60.9 328.2 59.8 330.5 58.7 332.8 57.8 335.0 56.9 337.2 56.2 339.5 55.7 341.8 55.3 344.0 55.1 346.2 55 348.5 55.1 350.8 55.3 353.0 55.7 355.2 56.2 357.5 56.9 359.8 57.8 362.0 58.7 364.2 59.8 366.5 60.9 368.8 62.2 371.0 63.5 373.2 65 375.5 66.4 377.8 67.9 380.0 69.4 red
pline 110.0 21.4 112.2 19.9 114.5 18.4 116.8 17 119.0 15.5 121.2 14.2 123.5 12.9 125.8 11.8 128.0 10.7 130.2 9.8 132.5 8.9 134.8 8.2 137.0 7.7 139.2 7.3 141.5 7.1 143.8 7 146.0 7.1 148.2 7.3 150.5 7.7 152.8 8.2 155.0 8.9 157.2 9.8 159.5 10.7 161.8 11.8 164.0 12.9 166.2 14.2 168.5 15.5 170.8 17 173.0 18.4 175.2 19.9 177.5 21.4 179.8 22.9 182.0 24.4 184.2 25.8 186.5 27.3 188.8 28.6 191.0 29.9 193.2 31 195.5 32.1 197.8 33 200.0 33.9 202.2 34.6 204.5 35.1 206.8 35.5 209.0 35.7 211.2 35.8 213.5 35.7 215.8 35.5 218.0 35.1 220.2 34.6 222.5 33.9 224.8 33 227.0 32.1 229.2 31 231.5 29.9 233.8 28.6 236.0 27.3 238.2 25.8 240.5 24.4 242.8 22.9 245.0 21.4 247.2 19.9 249.5 18.4 251.8 17 254.0 15.5 256.2 14.2 258.5 12.9 260.8 11.8 263.0 10.7 265.2 9.8 267.5 8.9 269.8 8.2 272.0 7.7 274.2 7.3 276.5 7.1 278.8 7 281.0 7.1 283.2 7.3 285.5 7.7 287.8 8.2 290.0 8.9 292.2 9.8 294.5 10.7 296.8 11.8 299.0 12.9 301.2 14.2 303.5 15.5 305.8 17 308.0 18.4 310.2 19.9 312.5 21.4 314.8 22.9 317.0 24.4 319.2 25.8 321.5 27.3 323.8 28.6 326.0 29.9 328.2 31 330.5 32.1 332.8 33 335.0 33.9 337.2 34.6 339.5 35.1 341.8 35.5 344.0 35.7 346.2 35.8 348.5 35.7 350.8 35.5 353.0 35.1 355.2 34.6 357.5 33.9 359.8 33 362.0 32.1 364.2 31 366.5 29.9 368.8 28.6 371.0 27.3 373.2 25.8 375.5 24.4 377.8 22.9 380.0 21.4 red
text 100 42.8 "AM wave" right size=7.2
text 300 90.8 "envelope" left italic size=7
line 298 91.4 286 83.4 thin
text 148 88.8 "Vmax" center size=7.2
text 214 60.8 "Vmin" center size=7.2
:::

**Modulation index and percentage of modulation**

**m = V_{m}/V_{c}**

m × 100 is the **percentage of modulation**. For undistorted AM, m must lie between 0 and 1.

From the waveform, V_{max} = V_{c} + V_{m} and V_{min} = V_{c} − V_{m}. So

V_{m} = (V_{max} − V_{min})/2, V_{c} = (V_{max} + V_{min})/2, and

**m = (V_{max} − V_{min})/(V_{max} + V_{min})**

:::fig AM waves for different values of the modulation index
type: draw
size: 460 130
arrow 20 71.6 142 71.6 thin
text 147 69 "" left italic size=7
pline 20.0 71.6 20.3 77.9 20.6 83.8 20.9 88.8 21.2 92.4 21.4 94.3 21.7 94.1 22.0 92 22.3 88 22.6 82.4 22.9 75.6 23.2 68.3 23.5 61.2 23.8 54.7 24.1 49.6 24.3 46.4 24.6 45.3 24.9 46.6 25.2 50.1 25.5 55.6 25.8 62.7 26.1 70.7 26.4 78.9 26.7 86.7 26.9 93.2 27.2 97.9 27.5 100.4 27.8 100.3 28.1 97.7 28.4 92.7 28.7 85.8 29.0 77.5 29.3 68.6 29.6 59.9 29.8 52.1 30.1 46 30.4 42.1 30.7 40.7 31.0 42.1 31.3 46.2 31.6 52.4 31.9 60.5 32.2 69.5 32.4 78.8 32.7 87.5 33.0 94.7 33.3 100 33.6 102.8 33.9 102.8 34.2 100 34.5 94.7 34.8 87.5 35.1 78.8 35.3 69.5 35.6 60.5 35.9 52.4 36.2 46.2 36.5 42.1 36.8 40.7 37.1 42.1 37.4 46 37.7 52.1 37.9 59.9 38.2 68.6 38.5 77.5 38.8 85.8 39.1 92.7 39.4 97.7 39.7 100.3 40.0 100.4 40.3 97.9 40.6 93.2 40.8 86.7 41.1 78.9 41.4 70.7 41.7 62.7 42.0 55.6 42.3 50.1 42.6 46.6 42.9 45.3 43.2 46.4 43.4 49.6 43.7 54.7 44.0 61.2 44.3 68.3 44.6 75.6 44.9 82.4 45.2 88 45.5 92 45.8 94.1 46.1 94.3 46.3 92.4 46.6 88.8 46.9 83.8 47.2 77.9 47.5 71.6 47.8 65.5 48.1 60.2 48.4 56.1 48.7 53.4 48.9 52.4 49.2 53.1 49.5 55.4 49.8 59 50.1 63.6 50.4 68.7 50.7 73.9 51.0 78.7 51.3 82.7 51.6 85.5 51.8 87.1 52.1 87.3 52.4 86.1 52.7 83.7 53.0 80.3 53.3 76.3 53.6 72.1 53.9 67.9 54.2 64.3 54.4 61.4 54.7 59.4 55.0 58.6 55.3 59 55.6 60.4 55.9 62.8 56.2 65.8 56.5 69.2 56.8 72.8 57.1 76.1 57.3 79 57.6 81.1 57.9 82.4 58.2 82.7 58.5 82.1 58.8 80.5 59.1 78.2 59.4 75.4 59.7 72.3 59.9 69.2 60.2 66.3 60.5 63.8 60.8 62.1 61.1 61.2 61.4 61.2 61.7 62.1 62.0 63.8 62.3 66.3 62.6 69.2 62.8 72.3 63.1 75.4 63.4 78.2 63.7 80.5 64.0 82.1 64.3 82.7 64.6 82.4 64.9 81.1 65.2 79 65.4 76.1 65.7 72.8 66.0 69.2 66.3 65.8 66.6 62.8 66.9 60.4 67.2 59 67.5 58.6 67.8 59.4 68.1 61.4 68.3 64.3 68.6 67.9 68.9 72.1 69.2 76.3 69.5 80.3 69.8 83.7 70.1 86.1 70.4 87.3 70.7 87.1 70.9 85.5 71.2 82.7 71.5 78.7 71.8 73.9 72.1 68.7 72.4 63.6 72.7 59 73.0 55.4 73.3 53.1 73.6 52.4 73.8 53.4 74.1 56.1 74.4 60.2 74.7 65.5 75.0 71.6 75.3 77.9 75.6 83.8 75.9 88.8 76.2 92.4 76.4 94.3 76.7 94.1 77.0 92 77.3 88 77.6 82.4 77.9 75.6 78.2 68.3 78.5 61.2 78.8 54.7 79.1 49.6 79.3 46.4 79.6 45.3 79.9 46.6 80.2 50.1 80.5 55.6 80.8 62.7 81.1 70.7 81.4 78.9 81.7 86.7 81.9 93.2 82.2 97.9 82.5 100.4 82.8 100.3 83.1 97.7 83.4 92.7 83.7 85.8 84.0 77.5 84.3 68.6 84.6 59.9 84.8 52.1 85.1 46 85.4 42.1 85.7 40.7 86.0 42.1 86.3 46.2 86.6 52.4 86.9 60.5 87.2 69.5 87.4 78.8 87.7 87.5 88.0 94.7 88.3 100 88.6 102.8 88.9 102.8 89.2 100 89.5 94.7 89.8 87.5 90.1 78.8 90.3 69.5 90.6 60.5 90.9 52.4 91.2 46.2 91.5 42.1 91.8 40.7 92.1 42.1 92.4 46 92.7 52.1 92.9 59.9 93.2 68.6 93.5 77.5 93.8 85.8 94.1 92.7 94.4 97.7 94.7 100.3 95.0 100.4 95.3 97.9 95.6 93.2 95.8 86.7 96.1 78.9 96.4 70.7 96.7 62.7 97.0 55.6 97.3 50.1 97.6 46.6 97.9 45.3 98.2 46.4 98.4 49.6 98.7 54.7 99.0 61.2 99.3 68.3 99.6 75.6 99.9 82.4 100.2 88 100.5 92 100.8 94.1 101.1 94.3 101.3 92.4 101.6 88.8 101.9 83.8 102.2 77.9 102.5 71.6 102.8 65.5 103.1 60.2 103.4 56.1 103.7 53.4 103.9 52.4 104.2 53.1 104.5 55.4 104.8 59 105.1 63.6 105.4 68.7 105.7 73.9 106.0 78.7 106.3 82.7 106.6 85.5 106.8 87.1 107.1 87.3 107.4 86.1 107.7 83.7 108.0 80.3 108.3 76.3 108.6 72.1 108.9 67.9 109.2 64.3 109.4 61.4 109.7 59.4 110.0 58.6 110.3 59 110.6 60.4 110.9 62.8 111.2 65.8 111.5 69.2 111.8 72.8 112.1 76.1 112.3 79 112.6 81.1 112.9 82.4 113.2 82.7 113.5 82.1 113.8 80.5 114.1 78.2 114.4 75.4 114.7 72.3 114.9 69.2 115.2 66.3 115.5 63.8 115.8 62.1 116.1 61.2 116.4 61.2 116.7 62.1 117.0 63.8 117.3 66.3 117.6 69.2 117.8 72.3 118.1 75.4 118.4 78.2 118.7 80.5 119.0 82.1 119.3 82.7 119.6 82.4 119.9 81.1 120.2 79 120.4 76.1 120.7 72.8 121.0 69.2 121.3 65.8 121.6 62.8 121.9 60.4 122.2 59 122.5 58.6 122.8 59.4 123.1 61.4 123.3 64.3 123.6 67.9 123.9 72.1 124.2 76.3 124.5 80.3 124.8 83.7 125.1 86.1 125.4 87.3 125.7 87.1 125.9 85.5 126.2 82.7 126.5 78.7 126.8 73.9 127.1 68.7 127.4 63.6 127.7 59 128.0 55.4 128.3 53.1 128.6 52.4 128.8 53.4 129.1 56.1 129.4 60.2 129.7 65.5 130.0 71.6 navy
pline 20.0 92.6 21.1 93.9 22.2 95.2 23.3 96.5 24.4 97.7 25.5 98.8 26.6 99.8 27.7 100.7 28.8 101.5 29.9 102.1 31.0 102.6 32.1 102.9 33.2 103.1 34.3 103.1 35.4 102.9 36.5 102.6 37.6 102.1 38.7 101.5 39.8 100.7 40.9 99.8 42.0 98.8 43.1 97.7 44.2 96.5 45.3 95.2 46.4 93.9 47.5 92.6 48.6 91.3 49.7 90 50.8 88.7 51.9 87.5 53.0 86.4 54.1 85.4 55.2 84.5 56.3 83.7 57.4 83.1 58.5 82.6 59.6 82.3 60.7 82.1 61.8 82.1 62.9 82.3 64.0 82.6 65.1 83.1 66.2 83.7 67.3 84.5 68.4 85.4 69.5 86.4 70.6 87.5 71.7 88.7 72.8 90 73.9 91.3 75.0 92.6 76.1 93.9 77.2 95.2 78.3 96.5 79.4 97.7 80.5 98.8 81.6 99.8 82.7 100.7 83.8 101.5 84.9 102.1 86.0 102.6 87.1 102.9 88.2 103.1 89.3 103.1 90.4 102.9 91.5 102.6 92.6 102.1 93.7 101.5 94.8 100.7 95.9 99.8 97.0 98.8 98.1 97.7 99.2 96.5 100.3 95.2 101.4 93.9 102.5 92.6 103.6 91.3 104.7 90 105.8 88.7 106.9 87.5 108.0 86.4 109.1 85.4 110.2 84.5 111.3 83.7 112.4 83.1 113.5 82.6 114.6 82.3 115.7 82.1 116.8 82.1 117.9 82.3 119.0 82.6 120.1 83.1 121.2 83.7 122.3 84.5 123.4 85.4 124.5 86.4 125.6 87.5 126.7 88.7 127.8 90 128.9 91.3 130.0 92.6 red
pline 20.0 50.6 21.1 49.3 22.2 48 23.3 46.7 24.4 45.5 25.5 44.4 26.6 43.4 27.7 42.5 28.8 41.7 29.9 41.1 31.0 40.6 32.1 40.3 33.2 40.1 34.3 40.1 35.4 40.3 36.5 40.6 37.6 41.1 38.7 41.7 39.8 42.5 40.9 43.4 42.0 44.4 43.1 45.5 44.2 46.7 45.3 48 46.4 49.3 47.5 50.6 48.6 51.9 49.7 53.2 50.8 54.5 51.9 55.7 53.0 56.8 54.1 57.8 55.2 58.7 56.3 59.5 57.4 60.1 58.5 60.6 59.6 60.9 60.7 61.1 61.8 61.1 62.9 60.9 64.0 60.6 65.1 60.1 66.2 59.5 67.3 58.7 68.4 57.8 69.5 56.8 70.6 55.7 71.7 54.5 72.8 53.2 73.9 51.9 75.0 50.6 76.1 49.3 77.2 48 78.3 46.7 79.4 45.5 80.5 44.4 81.6 43.4 82.7 42.5 83.8 41.7 84.9 41.1 86.0 40.6 87.1 40.3 88.2 40.1 89.3 40.1 90.4 40.3 91.5 40.6 92.6 41.1 93.7 41.7 94.8 42.5 95.9 43.4 97.0 44.4 98.1 45.5 99.2 46.7 100.3 48 101.4 49.3 102.5 50.6 103.6 51.9 104.7 53.2 105.8 54.5 106.9 55.7 108.0 56.8 109.1 57.8 110.2 58.7 111.3 59.5 112.4 60.1 113.5 60.6 114.6 60.9 115.7 61.1 116.8 61.1 117.9 60.9 119.0 60.6 120.1 60.1 121.2 59.5 122.3 58.7 123.4 57.8 124.5 56.8 125.6 55.7 126.7 54.5 127.8 53.2 128.9 51.9 130.0 50.6 red
text 75 7 "m = 0.5" center bold size=7.4
arrow 170 71.6 292 71.6 thin
text 297 69 "" left italic size=7
pline 170.0 71.6 170.3 78 170.6 84.2 170.9 89.6 171.2 93.7 171.4 96 171.7 96.2 172.0 94.1 172.3 89.9 172.6 83.7 172.9 76.2 173.2 67.8 173.5 59.5 173.8 51.8 174.1 45.6 174.3 41.6 174.6 40 174.9 41.3 175.2 45.4 175.5 52 175.8 60.6 176.1 70.5 176.4 80.7 176.7 90.5 176.9 98.9 177.2 105 177.5 108.3 177.8 108.3 178.1 105.1 178.4 98.8 178.7 90 179.0 79.3 179.3 67.7 179.6 56.3 179.8 46 180.1 37.9 180.4 32.7 180.7 30.9 181.0 32.6 181.3 37.9 181.6 46.2 181.9 56.8 182.2 68.8 182.4 81.2 182.7 92.7 183.0 102.4 183.3 109.5 183.6 113.1 183.9 113.1 184.2 109.5 184.5 102.4 184.8 92.7 185.1 81.2 185.3 68.8 185.6 56.8 185.9 46.2 186.2 37.9 186.5 32.6 186.8 30.9 187.1 32.7 187.4 37.9 187.7 46 187.9 56.3 188.2 67.7 188.5 79.3 188.8 90 189.1 98.8 189.4 105.1 189.7 108.3 190.0 108.3 190.3 105 190.6 98.9 190.8 90.5 191.1 80.7 191.4 70.5 191.7 60.6 192.0 52 192.3 45.4 192.6 41.3 192.9 40 193.2 41.6 193.4 45.6 193.7 51.8 194.0 59.5 194.3 67.8 194.6 76.2 194.9 83.7 195.2 89.9 195.5 94.1 195.8 96.2 196.1 96 196.3 93.7 196.6 89.6 196.9 84.2 197.2 78 197.5 71.6 197.8 65.6 198.1 60.6 198.4 56.9 198.7 54.7 198.9 54.1 199.2 55.1 199.5 57.5 199.8 60.9 200.1 65 200.4 69.3 200.7 73.4 201.0 77 201.3 79.7 201.6 81.5 201.8 82.3 202.1 82 202.4 80.8 202.7 79 203.0 76.7 203.3 74.2 203.6 71.8 203.9 69.8 204.2 68.1 204.4 67 204.7 66.5 205.0 66.5 205.3 67 205.6 67.9 205.9 68.9 206.2 70 206.5 71 206.8 71.9 207.1 72.5 207.3 72.9 207.6 73.1 207.9 73 208.2 72.9 208.5 72.6 208.8 72.3 209.1 72 209.4 71.8 209.7 71.6 209.9 71.5 210.2 71.5 210.5 71.5 210.8 71.6 211.1 71.6 211.4 71.6 211.7 71.6 212.0 71.5 212.3 71.5 212.6 71.5 212.8 71.6 213.1 71.8 213.4 72 213.7 72.3 214.0 72.6 214.3 72.9 214.6 73 214.9 73.1 215.2 72.9 215.4 72.5 215.7 71.9 216.0 71 216.3 70 216.6 68.9 216.9 67.9 217.2 67 217.5 66.5 217.8 66.5 218.1 67 218.3 68.1 218.6 69.8 218.9 71.8 219.2 74.2 219.5 76.7 219.8 79 220.1 80.8 220.4 82 220.7 82.3 220.9 81.5 221.2 79.7 221.5 77 221.8 73.4 222.1 69.3 222.4 65 222.7 60.9 223.0 57.5 223.3 55.1 223.6 54.1 223.8 54.7 224.1 56.9 224.4 60.6 224.7 65.6 225.0 71.6 225.3 78 225.6 84.2 225.9 89.6 226.2 93.7 226.4 96 226.7 96.2 227.0 94.1 227.3 89.9 227.6 83.7 227.9 76.2 228.2 67.8 228.5 59.5 228.8 51.8 229.1 45.6 229.3 41.6 229.6 40 229.9 41.3 230.2 45.4 230.5 52 230.8 60.6 231.1 70.5 231.4 80.7 231.7 90.5 231.9 98.9 232.2 105 232.5 108.3 232.8 108.3 233.1 105.1 233.4 98.8 233.7 90 234.0 79.3 234.3 67.7 234.6 56.3 234.8 46 235.1 37.9 235.4 32.7 235.7 30.9 236.0 32.6 236.3 37.9 236.6 46.2 236.9 56.8 237.2 68.8 237.4 81.2 237.7 92.7 238.0 102.4 238.3 109.5 238.6 113.1 238.9 113.1 239.2 109.5 239.5 102.4 239.8 92.7 240.1 81.2 240.3 68.8 240.6 56.8 240.9 46.2 241.2 37.9 241.5 32.6 241.8 30.9 242.1 32.7 242.4 37.9 242.7 46 242.9 56.3 243.2 67.7 243.5 79.3 243.8 90 244.1 98.8 244.4 105.1 244.7 108.3 245.0 108.3 245.3 105 245.6 98.9 245.8 90.5 246.1 80.7 246.4 70.5 246.7 60.6 247.0 52 247.3 45.4 247.6 41.3 247.9 40 248.2 41.6 248.4 45.6 248.7 51.8 249.0 59.5 249.3 67.8 249.6 76.2 249.9 83.7 250.2 89.9 250.5 94.1 250.8 96.2 251.1 96 251.3 93.7 251.6 89.6 251.9 84.2 252.2 78 252.5 71.6 252.8 65.6 253.1 60.6 253.4 56.9 253.7 54.7 253.9 54.1 254.2 55.1 254.5 57.5 254.8 60.9 255.1 65 255.4 69.3 255.7 73.4 256.0 77 256.3 79.7 256.6 81.5 256.8 82.3 257.1 82 257.4 80.8 257.7 79 258.0 76.7 258.3 74.2 258.6 71.8 258.9 69.8 259.2 68.1 259.4 67 259.7 66.5 260.0 66.5 260.3 67 260.6 67.9 260.9 68.9 261.2 70 261.5 71 261.8 71.9 262.1 72.5 262.3 72.9 262.6 73.1 262.9 73 263.2 72.9 263.5 72.6 263.8 72.3 264.1 72 264.4 71.8 264.7 71.6 264.9 71.5 265.2 71.5 265.5 71.5 265.8 71.6 266.1 71.6 266.4 71.6 266.7 71.6 267.0 71.5 267.3 71.5 267.6 71.5 267.8 71.6 268.1 71.8 268.4 72 268.7 72.3 269.0 72.6 269.3 72.9 269.6 73 269.9 73.1 270.2 72.9 270.4 72.5 270.7 71.9 271.0 71 271.3 70 271.6 68.9 271.9 67.9 272.2 67 272.5 66.5 272.8 66.5 273.1 67 273.3 68.1 273.6 69.8 273.9 71.8 274.2 74.2 274.5 76.7 274.8 79 275.1 80.8 275.4 82 275.7 82.3 275.9 81.5 276.2 79.7 276.5 77 276.8 73.4 277.1 69.3 277.4 65 277.7 60.9 278.0 57.5 278.3 55.1 278.6 54.1 278.8 54.7 279.1 56.9 279.4 60.6 279.7 65.6 280.0 71.6 navy
pline 170.0 92.6 171.1 95.2 172.2 97.8 173.3 100.3 174.4 102.7 175.5 104.9 176.6 107 177.7 108.8 178.8 110.3 179.9 111.6 181.0 112.6 182.1 113.2 183.2 113.6 184.3 113.6 185.4 113.2 186.5 112.6 187.6 111.6 188.7 110.3 189.8 108.8 190.9 107 192.0 104.9 193.1 102.7 194.2 100.3 195.3 97.8 196.4 95.2 197.5 92.6 198.6 90 199.7 87.4 200.8 84.9 201.9 82.5 203.0 80.3 204.1 78.2 205.2 76.4 206.3 74.9 207.4 73.6 208.5 72.6 209.6 72 210.7 71.6 211.8 71.6 212.9 72 214.0 72.6 215.1 73.6 216.2 74.9 217.3 76.4 218.4 78.2 219.5 80.3 220.6 82.5 221.7 84.9 222.8 87.4 223.9 90 225.0 92.6 226.1 95.2 227.2 97.8 228.3 100.3 229.4 102.7 230.5 104.9 231.6 107 232.7 108.8 233.8 110.3 234.9 111.6 236.0 112.6 237.1 113.2 238.2 113.6 239.3 113.6 240.4 113.2 241.5 112.6 242.6 111.6 243.7 110.3 244.8 108.8 245.9 107 247.0 104.9 248.1 102.7 249.2 100.3 250.3 97.8 251.4 95.2 252.5 92.6 253.6 90 254.7 87.4 255.8 84.9 256.9 82.5 258.0 80.3 259.1 78.2 260.2 76.4 261.3 74.9 262.4 73.6 263.5 72.6 264.6 72 265.7 71.6 266.8 71.6 267.9 72 269.0 72.6 270.1 73.6 271.2 74.9 272.3 76.4 273.4 78.2 274.5 80.3 275.6 82.5 276.7 84.9 277.8 87.4 278.9 90 280.0 92.6 red
pline 170.0 50.6 171.1 48 172.2 45.4 173.3 42.9 174.4 40.5 175.5 38.3 176.6 36.2 177.7 34.4 178.8 32.9 179.9 31.6 181.0 30.6 182.1 30 183.2 29.6 184.3 29.6 185.4 30 186.5 30.6 187.6 31.6 188.7 32.9 189.8 34.4 190.9 36.2 192.0 38.3 193.1 40.5 194.2 42.9 195.3 45.4 196.4 48 197.5 50.6 198.6 53.2 199.7 55.8 200.8 58.3 201.9 60.7 203.0 62.9 204.1 65 205.2 66.8 206.3 68.3 207.4 69.6 208.5 70.6 209.6 71.2 210.7 71.6 211.8 71.6 212.9 71.2 214.0 70.6 215.1 69.6 216.2 68.3 217.3 66.8 218.4 65 219.5 62.9 220.6 60.7 221.7 58.3 222.8 55.8 223.9 53.2 225.0 50.6 226.1 48 227.2 45.4 228.3 42.9 229.4 40.5 230.5 38.3 231.6 36.2 232.7 34.4 233.8 32.9 234.9 31.6 236.0 30.6 237.1 30 238.2 29.6 239.3 29.6 240.4 30 241.5 30.6 242.6 31.6 243.7 32.9 244.8 34.4 245.9 36.2 247.0 38.3 248.1 40.5 249.2 42.9 250.3 45.4 251.4 48 252.5 50.6 253.6 53.2 254.7 55.8 255.8 58.3 256.9 60.7 258.0 62.9 259.1 65 260.2 66.8 261.3 68.3 262.4 69.6 263.5 70.6 264.6 71.2 265.7 71.6 266.8 71.6 267.9 71.2 269.0 70.6 270.1 69.6 271.2 68.3 272.3 66.8 273.4 65 274.5 62.9 275.6 60.7 276.7 58.3 277.8 55.8 278.9 53.2 280.0 50.6 red
text 225 7 "m = 1 (100%)" center bold size=7.4
arrow 320 71.6 442 71.6 thin
text 447 69 "" left italic size=7
pline 320.0 71.6 320.3 78.1 320.6 84.5 320.9 90.4 321.2 95 321.4 97.7 321.7 98.2 322.0 96.2 322.3 91.8 322.6 85.1 322.9 76.7 323.2 67.4 323.5 57.8 323.8 48.9 324.1 41.6 324.3 36.7 324.6 34.7 324.9 36.1 325.2 40.7 325.5 48.4 325.8 58.5 326.1 70.2 326.4 82.6 326.7 94.4 326.9 104.5 327.2 112.1 327.5 116.2 327.8 116.4 328.1 112.6 328.4 105 328.7 94.1 329.0 81 329.3 66.8 329.6 52.7 329.8 40 330.1 29.9 330.4 23.3 330.7 21 331.0 23.1 331.3 29.6 331.6 39.9 331.9 53.2 332.2 68.2 332.4 83.6 332.7 98 333.0 110.1 333.3 118.9 333.6 123.5 333.9 123.5 334.2 118.9 334.5 110.1 334.8 98 335.1 83.6 335.3 68.2 335.6 53.2 335.9 39.9 336.2 29.6 336.5 23.1 336.8 21 337.1 23.3 337.4 29.9 337.7 40 337.9 52.7 338.2 66.8 338.5 81 338.8 94.1 339.1 105 339.4 112.6 339.7 116.4 340.0 116.2 340.3 112.1 340.6 104.5 340.8 94.4 341.1 82.6 341.4 70.2 341.7 58.5 342.0 48.4 342.3 40.7 342.6 36.1 342.9 34.7 343.2 36.7 343.4 41.6 343.7 48.9 344.0 57.8 344.3 67.4 344.6 76.7 344.9 85.1 345.2 91.8 345.5 96.2 345.8 98.2 346.1 97.7 346.3 95 346.6 90.4 346.9 84.5 347.2 78.1 347.5 71.6 347.8 65.7 348.1 61 348.4 57.7 348.7 56 348.9 55.8 349.2 57.1 349.5 59.6 349.8 62.8 350.1 66.3 350.4 69.8 350.7 72.9 351.0 75.3 351.3 76.8 351.6 77.5 351.8 77.4 352.1 76.7 352.4 75.6 352.7 74.3 353.0 73.1 353.3 72.1 353.6 71.6 353.9 71.6 354.2 71.6 354.4 71.6 354.7 71.6 355.0 71.6 355.3 71.6 355.6 71.6 355.9 71.6 356.2 71.6 356.5 71.6 356.8 71.6 357.1 71.6 357.3 71.6 357.6 71.6 357.9 71.6 358.2 71.6 358.5 71.6 358.8 71.6 359.1 71.6 359.4 71.6 359.7 71.6 359.9 71.6 360.2 71.6 360.5 71.6 360.8 71.6 361.1 71.6 361.4 71.6 361.7 71.6 362.0 71.6 362.3 71.6 362.6 71.6 362.8 71.6 363.1 71.6 363.4 71.6 363.7 71.6 364.0 71.6 364.3 71.6 364.6 71.6 364.9 71.6 365.2 71.6 365.4 71.6 365.7 71.6 366.0 71.6 366.3 71.6 366.6 71.6 366.9 71.6 367.2 71.6 367.5 71.6 367.8 71.6 368.1 71.6 368.3 71.6 368.6 71.6 368.9 71.6 369.2 72.1 369.5 73.1 369.8 74.3 370.1 75.6 370.4 76.7 370.7 77.4 370.9 77.5 371.2 76.8 371.5 75.3 371.8 72.9 372.1 69.8 372.4 66.3 372.7 62.8 373.0 59.6 373.3 57.1 373.6 55.8 373.8 56 374.1 57.7 374.4 61 374.7 65.7 375.0 71.6 375.3 78.1 375.6 84.5 375.9 90.4 376.2 95 376.4 97.7 376.7 98.2 377.0 96.2 377.3 91.8 377.6 85.1 377.9 76.7 378.2 67.4 378.5 57.8 378.8 48.9 379.1 41.6 379.3 36.7 379.6 34.7 379.9 36.1 380.2 40.7 380.5 48.4 380.8 58.5 381.1 70.2 381.4 82.6 381.7 94.4 381.9 104.5 382.2 112.1 382.5 116.2 382.8 116.4 383.1 112.6 383.4 105 383.7 94.1 384.0 81 384.3 66.8 384.6 52.7 384.8 40 385.1 29.9 385.4 23.3 385.7 21 386.0 23.1 386.3 29.6 386.6 39.9 386.9 53.2 387.2 68.2 387.4 83.6 387.7 98 388.0 110.1 388.3 118.9 388.6 123.5 388.9 123.5 389.2 118.9 389.5 110.1 389.8 98 390.1 83.6 390.3 68.2 390.6 53.2 390.9 39.9 391.2 29.6 391.5 23.1 391.8 21 392.1 23.3 392.4 29.9 392.7 40 392.9 52.7 393.2 66.8 393.5 81 393.8 94.1 394.1 105 394.4 112.6 394.7 116.4 395.0 116.2 395.3 112.1 395.6 104.5 395.8 94.4 396.1 82.6 396.4 70.2 396.7 58.5 397.0 48.4 397.3 40.7 397.6 36.1 397.9 34.7 398.2 36.7 398.4 41.6 398.7 48.9 399.0 57.8 399.3 67.4 399.6 76.7 399.9 85.1 400.2 91.8 400.5 96.2 400.8 98.2 401.1 97.7 401.3 95 401.6 90.4 401.9 84.5 402.2 78.1 402.5 71.6 402.8 65.7 403.1 61 403.4 57.7 403.7 56 403.9 55.8 404.2 57.1 404.5 59.6 404.8 62.8 405.1 66.3 405.4 69.8 405.7 72.9 406.0 75.3 406.3 76.8 406.6 77.5 406.8 77.4 407.1 76.7 407.4 75.6 407.7 74.3 408.0 73.1 408.3 72.1 408.6 71.6 408.9 71.6 409.2 71.6 409.4 71.6 409.7 71.6 410.0 71.6 410.3 71.6 410.6 71.6 410.9 71.6 411.2 71.6 411.5 71.6 411.8 71.6 412.1 71.6 412.3 71.6 412.6 71.6 412.9 71.6 413.2 71.6 413.5 71.6 413.8 71.6 414.1 71.6 414.4 71.6 414.7 71.6 414.9 71.6 415.2 71.6 415.5 71.6 415.8 71.6 416.1 71.6 416.4 71.6 416.7 71.6 417.0 71.6 417.3 71.6 417.6 71.6 417.8 71.6 418.1 71.6 418.4 71.6 418.7 71.6 419.0 71.6 419.3 71.6 419.6 71.6 419.9 71.6 420.2 71.6 420.4 71.6 420.7 71.6 421.0 71.6 421.3 71.6 421.6 71.6 421.9 71.6 422.2 71.6 422.5 71.6 422.8 71.6 423.1 71.6 423.3 71.6 423.6 71.6 423.9 71.6 424.2 72.1 424.5 73.1 424.8 74.3 425.1 75.6 425.4 76.7 425.7 77.4 425.9 77.5 426.2 76.8 426.5 75.3 426.8 72.9 427.1 69.8 427.4 66.3 427.7 62.8 428.0 59.6 428.3 57.1 428.6 55.8 428.8 56 429.1 57.7 429.4 61 429.7 65.7 430.0 71.6 navy
pline 320.0 92.6 321.1 96.5 322.2 100.4 323.3 104.2 324.4 107.8 325.5 111.1 326.6 114.2 327.7 116.9 328.8 119.2 329.9 121.1 331.0 122.6 332.1 123.5 333.2 124 334.3 124 335.4 123.5 336.5 122.6 337.6 121.1 338.7 119.2 339.8 116.9 340.9 114.2 342.0 111.1 343.1 107.8 344.2 104.2 345.3 100.4 346.4 96.5 347.5 92.6 348.6 88.7 349.7 84.8 350.8 81 351.9 77.4 353.0 74.1 354.1 71.6 355.2 71.6 356.3 71.6 357.4 71.6 358.5 71.6 359.6 71.6 360.7 71.6 361.8 71.6 362.9 71.6 364.0 71.6 365.1 71.6 366.2 71.6 367.3 71.6 368.4 71.6 369.5 74.1 370.6 77.4 371.7 81 372.8 84.8 373.9 88.7 375.0 92.6 376.1 96.5 377.2 100.4 378.3 104.2 379.4 107.8 380.5 111.1 381.6 114.2 382.7 116.9 383.8 119.2 384.9 121.1 386.0 122.6 387.1 123.5 388.2 124 389.3 124 390.4 123.5 391.5 122.6 392.6 121.1 393.7 119.2 394.8 116.9 395.9 114.2 397.0 111.1 398.1 107.8 399.2 104.2 400.3 100.4 401.4 96.5 402.5 92.6 403.6 88.7 404.7 84.8 405.8 81 406.9 77.4 408.0 74.1 409.1 71.6 410.2 71.6 411.3 71.6 412.4 71.6 413.5 71.6 414.6 71.6 415.7 71.6 416.8 71.6 417.9 71.6 419.0 71.6 420.1 71.6 421.2 71.6 422.3 71.6 423.4 71.6 424.5 74.1 425.6 77.4 426.7 81 427.8 84.8 428.9 88.7 430.0 92.6 red
pline 320.0 50.6 321.1 46.7 322.2 42.8 323.3 39 324.4 35.4 325.5 32.1 326.6 29 327.7 26.3 328.8 24 329.9 22.1 331.0 20.6 332.1 19.7 333.2 19.2 334.3 19.2 335.4 19.7 336.5 20.6 337.6 22.1 338.7 24 339.8 26.3 340.9 29 342.0 32.1 343.1 35.4 344.2 39 345.3 42.8 346.4 46.7 347.5 50.6 348.6 54.5 349.7 58.4 350.8 62.2 351.9 65.8 353.0 69.1 354.1 71.6 355.2 71.6 356.3 71.6 357.4 71.6 358.5 71.6 359.6 71.6 360.7 71.6 361.8 71.6 362.9 71.6 364.0 71.6 365.1 71.6 366.2 71.6 367.3 71.6 368.4 71.6 369.5 69.1 370.6 65.8 371.7 62.2 372.8 58.4 373.9 54.5 375.0 50.6 376.1 46.7 377.2 42.8 378.3 39 379.4 35.4 380.5 32.1 381.6 29 382.7 26.3 383.8 24 384.9 22.1 386.0 20.6 387.1 19.7 388.2 19.2 389.3 19.2 390.4 19.7 391.5 20.6 392.6 22.1 393.7 24 394.8 26.3 395.9 29 397.0 32.1 398.1 35.4 399.2 39 400.3 42.8 401.4 46.7 402.5 50.6 403.6 54.5 404.7 58.4 405.8 62.2 406.9 65.8 408.0 69.1 409.1 71.6 410.2 71.6 411.3 71.6 412.4 71.6 413.5 71.6 414.6 71.6 415.7 71.6 416.8 71.6 417.9 71.6 419.0 71.6 420.1 71.6 421.2 71.6 422.3 71.6 423.4 71.6 424.5 69.1 425.6 65.8 426.7 62.2 427.8 58.4 428.9 54.5 430.0 50.6 red
text 375 7 "m = 1.5 (overmodulated)" center bold size=7.4
:::

| Value of m | Result |
|---|---|
| m < 1 | Undermodulation: the envelope has the shape of the message, no distortion |
| m = 1 | 100% modulation: the envelope just touches zero; the message power is the greatest |
| m > 1 | **Overmodulation:** the carrier is cut off for part of the cycle, the envelope is clipped and the received signal is distorted; extra sidebands (splatter) interfere with nearby channels |

**Problem**

The peak values are half of the peak-to-peak values: V_{max} = 30 mV, V_{min} = 10 mV.

m = (30 − 10)/(30 + 10) = **0.5, or 50%**

V_{c} = (30 + 10)/2 = **20 mV**; V_{m} = (30 − 10)/2 = **10 mV**

## Sidebands and AM Power :: Show that an AM wave contains a carrier and two sidebands. Draw its spectrum and find the bandwidth. Derive the total power P_{T} = P_{c}(1 + m²/2) and the current relation. A 400 W carrier is modulated to a depth of 70%. Find the sideband power and the total power. [10 marks]

**Sidebands**

v_{AM} = V_{c} sin 2πf_{c}t + V_{m} sin 2πf_{m}t sin 2πf_{c}t

Using sin A sin B = ½[cos(A − B) − cos(A + B)],

**v_{AM} = V_{c} sin 2πf_{c}t + (V_{m}/2) cos 2π(f_{c} − f_{m})t − (V_{m}/2) cos 2π(f_{c} + f_{m})t**

The three terms are the **carrier**, the **lower sideband** f_{LSB} = f_{c} − f_{m} and the **upper sideband** f_{USB} = f_{c} + f_{m}. Each sideband has an amplitude V_{m}/2 = mV_{c}/2.

:::fig Spectrum of an AM wave: single tone (left) and a band of audio (right)
type: draw
size: 460 109.4
arrow 30 29 210 29 thin
text 214 26.4 "f" left italic size=7
arrow 120 29 120 95 navy thick
text 120 97.4 "Vc" center size=7.2
arrow 75 29 75 57 navy thick
text 75 59.4 "mVc/2" center size=7.2
arrow 165 29 165 57 navy thick
text 165 59.4 "mVc/2" center size=7.2
text 120 17.4 "fc" center size=7.2
text 75 17.4 "fc − fm" center size=7.2
text 165 17.4 "fc + fm" center size=7.2
dim 75 7 165 7 "BW = 2fm"
arrow 250 29 430 29 thin
text 434 26.4 "f" left italic size=7
arrow 340 29 340 95 navy thick
text 340 97.4 "carrier" center size=7.2
poly 290 29 290 47 334 61 334 29 thin fill=blue
poly 346 29 346 61 390 47 390 29 thin fill=blue
text 311 36.4 "LSB" center bold size=7
text 369 36.4 "USB" center bold size=7
text 340 17.4 "fc" center size=7.2
dim 290 7 390 7 "2fm(max)"
:::

**Bandwidth = f_{USB} − f_{LSB} = 2f_{m}**, twice the highest modulating frequency.

**Example:** a 980 kHz carrier with audio up to 5 kHz has sidebands up to 985 kHz and down to 975 kHz, so the bandwidth is 10 kHz.

**AM power**

The RMS values are V_{c}/√2 for the carrier and mV_{c}/(2√2) for each sideband. In an antenna of resistance R,

P_{c} = (V_{c}/√2)²/R = V_{c}²/2R

P_{LSB} = P_{USB} = [mV_{c}/(2√2)]²/R = m²V_{c}²/8R = **P_{c}m²/4**

P_{T} = P_{c} + P_{LSB} + P_{USB} = P_{c} + P_{c}m²/4 + P_{c}m²/4

**P_{T} = P_{c}(1 + m²/2)**

**Current relation**

P_{T} = I_{T}²R and P_{c} = I_{c}²R, so I_{T}²/I_{c}² = 1 + m²/2

**I_{T} = I_{c}√(1 + m²/2)**, and **m = √{2[(I_{T}/I_{c})² − 1]}**

| m | P_{T}/P_{c} | Share of the power in the sidebands |
|---|---|---|
| 0 | 1 | 0 |
| 0.5 | 1.125 | 11.1% |
| 0.7 | 1.245 | 19.7% |
| 1.0 | 1.5 | 33.3% |

The carrier holds at least two-thirds of the power but carries no information. This is the main drawback of AM.

**Problem 1**

Each sideband: P_{c}m²/4 = 400 × 0.49/4 = **49 W**

Both sidebands: **98 W**

P_{T} = 400 + 98 = **498 W**

**Problem 2:** the antenna current is 8 A without modulation and 9 A with modulation. Find m.

m = √{2[(9/8)² − 1]} = √(2 × 0.2656) = **0.729, or 72.9%**

## Single Sideband Modulation :: Explain DSB-SC and single sideband (SSB) modulation with waveforms and spectra. List the advantages, disadvantages and uses of SSB. Find the percentage of power saved by SSB when m = 1 and when m = 0.5. An SSB transmitter gives 120 V peak to peak across a 50 Ω antenna. Find the PEP. [10 marks]

In AM at least two-thirds of the power is in the carrier, which has no information. The two sidebands carry the **same** information, so one of them is enough.

**DSB-SC (double sideband suppressed carrier)**

The carrier is removed by a **balanced modulator** and only the two sidebands are sent. The signal is

v = V_{m} sin 2πf_{m}t × sin 2πf_{c}t = (V_{m}/2)[cos 2π(f_{c} − f_{m})t − cos 2π(f_{c} + f_{m})t]

The phase of the wave reverses each time the message crosses zero. The bandwidth is still 2f_{m}.

**SSB (single sideband)**

One sideband is also removed, normally by a sharp filter after the balanced modulator. With a single tone the SSB signal is a sine wave of constant amplitude at f_{c} + f_{m} or f_{c} − f_{m}. **The bandwidth is only f_{m}**, half that of AM.

:::fig Waveforms and spectra of AM, DSB-SC and SSB for a single tone
type: draw
size: 460 168.4
arrow 20 119 142 119 thin
text 147 116.4 "" left italic size=7
pline 20.0 119 20.3 125 20.6 130.9 20.9 136 21.2 139.8 21.4 141.9 21.7 142 22.0 140 22.3 136 22.6 130.3 22.9 123.3 23.2 115.5 23.5 107.8 23.8 100.7 24.1 95 24.3 91.3 24.6 89.9 24.9 91.2 25.2 95 25.5 101 25.8 108.9 26.1 118 26.4 127.4 26.7 136.3 26.9 143.9 27.2 149.4 27.5 152.4 27.8 152.5 28.1 149.5 28.4 143.8 28.7 135.7 29.0 126 29.3 115.5 29.6 105.1 29.8 95.8 30.1 88.5 30.4 83.7 30.7 82.1 31.0 83.7 31.3 88.5 31.6 96 31.9 105.6 32.2 116.5 32.4 127.7 32.7 138.1 33.0 146.9 33.3 153.3 33.6 156.6 33.9 156.6 34.2 153.3 34.5 146.9 34.8 138.1 35.1 127.7 35.3 116.5 35.6 105.6 35.9 96 36.2 88.5 36.5 83.7 36.8 82.1 37.1 83.7 37.4 88.5 37.7 95.8 37.9 105.1 38.2 115.5 38.5 126 38.8 135.7 39.1 143.8 39.4 149.5 39.7 152.5 40.0 152.4 40.3 149.4 40.6 143.9 40.8 136.3 41.1 127.4 41.4 118 41.7 108.9 42.0 101 42.3 95 42.6 91.2 42.9 89.9 43.2 91.3 43.4 95 43.7 100.7 44.0 107.8 44.3 115.5 44.6 123.3 44.9 130.3 45.2 136 45.5 140 45.8 142 46.1 141.9 46.3 139.8 46.6 136 46.9 130.9 47.2 125 47.5 119 47.8 113.3 48.1 108.5 48.4 104.8 48.7 102.6 48.9 102 49.2 102.9 49.5 105.2 49.8 108.5 50.1 112.4 50.4 116.7 50.7 120.8 51.0 124.4 51.3 127.3 51.6 129.2 51.8 130.1 52.1 129.9 52.4 128.8 52.7 126.9 53.0 124.5 53.3 121.9 53.6 119.3 53.9 116.9 54.2 115 54.4 113.6 54.7 112.8 55.0 112.7 55.3 113.1 55.6 114 55.9 115.2 56.2 116.7 56.5 118.1 56.8 119.4 57.1 120.6 57.3 121.4 57.6 121.9 57.9 122.2 58.2 122.1 58.5 121.7 58.8 121.2 59.1 120.6 59.4 119.9 59.7 119.2 59.9 118.5 60.2 117.9 60.5 117.5 60.8 117.2 61.1 117 61.4 117 61.7 117.2 62.0 117.5 62.3 117.9 62.6 118.5 62.8 119.2 63.1 119.9 63.4 120.6 63.7 121.2 64.0 121.7 64.3 122.1 64.6 122.2 64.9 121.9 65.2 121.4 65.4 120.6 65.7 119.4 66.0 118.1 66.3 116.7 66.6 115.2 66.9 114 67.2 113.1 67.5 112.7 67.8 112.8 68.1 113.6 68.3 115 68.6 116.9 68.9 119.3 69.2 121.9 69.5 124.5 69.8 126.9 70.1 128.8 70.4 129.9 70.7 130.1 70.9 129.2 71.2 127.3 71.5 124.4 71.8 120.8 72.1 116.7 72.4 112.4 72.7 108.5 73.0 105.2 73.3 102.9 73.6 102 73.8 102.6 74.1 104.8 74.4 108.5 74.7 113.3 75.0 119 75.3 125 75.6 130.9 75.9 136 76.2 139.8 76.4 141.9 76.7 142 77.0 140 77.3 136 77.6 130.3 77.9 123.3 78.2 115.5 78.5 107.8 78.8 100.7 79.1 95 79.3 91.3 79.6 89.9 79.9 91.2 80.2 95 80.5 101 80.8 108.9 81.1 118 81.4 127.4 81.7 136.3 81.9 143.9 82.2 149.4 82.5 152.4 82.8 152.5 83.1 149.5 83.4 143.8 83.7 135.7 84.0 126 84.3 115.5 84.6 105.1 84.8 95.8 85.1 88.5 85.4 83.7 85.7 82.1 86.0 83.7 86.3 88.5 86.6 96 86.9 105.6 87.2 116.5 87.4 127.7 87.7 138.1 88.0 146.9 88.3 153.3 88.6 156.6 88.9 156.6 89.2 153.3 89.5 146.9 89.8 138.1 90.1 127.7 90.3 116.5 90.6 105.6 90.9 96 91.2 88.5 91.5 83.7 91.8 82.1 92.1 83.7 92.4 88.5 92.7 95.8 92.9 105.1 93.2 115.5 93.5 126 93.8 135.7 94.1 143.8 94.4 149.5 94.7 152.5 95.0 152.4 95.3 149.4 95.6 143.9 95.8 136.3 96.1 127.4 96.4 118 96.7 108.9 97.0 101 97.3 95 97.6 91.2 97.9 89.9 98.2 91.3 98.4 95 98.7 100.7 99.0 107.8 99.3 115.5 99.6 123.3 99.9 130.3 100.2 136 100.5 140 100.8 142 101.1 141.9 101.3 139.8 101.6 136 101.9 130.9 102.2 125 102.5 119 102.8 113.3 103.1 108.5 103.4 104.8 103.7 102.6 103.9 102 104.2 102.9 104.5 105.2 104.8 108.5 105.1 112.4 105.4 116.7 105.7 120.8 106.0 124.4 106.3 127.3 106.6 129.2 106.8 130.1 107.1 129.9 107.4 128.8 107.7 126.9 108.0 124.5 108.3 121.9 108.6 119.3 108.9 116.9 109.2 115 109.4 113.6 109.7 112.8 110.0 112.7 110.3 113.1 110.6 114 110.9 115.2 111.2 116.7 111.5 118.1 111.8 119.4 112.1 120.6 112.3 121.4 112.6 121.9 112.9 122.2 113.2 122.1 113.5 121.7 113.8 121.2 114.1 120.6 114.4 119.9 114.7 119.2 114.9 118.5 115.2 117.9 115.5 117.5 115.8 117.2 116.1 117 116.4 117 116.7 117.2 117.0 117.5 117.3 117.9 117.6 118.5 117.8 119.2 118.1 119.9 118.4 120.6 118.7 121.2 119.0 121.7 119.3 122.1 119.6 122.2 119.9 121.9 120.2 121.4 120.4 120.6 120.7 119.4 121.0 118.1 121.3 116.7 121.6 115.2 121.9 114 122.2 113.1 122.5 112.7 122.8 112.8 123.1 113.6 123.3 115 123.6 116.9 123.9 119.3 124.2 121.9 124.5 124.5 124.8 126.9 125.1 128.8 125.4 129.9 125.7 130.1 125.9 129.2 126.2 127.3 126.5 124.4 126.8 120.8 127.1 116.7 127.4 112.4 127.7 108.5 128.0 105.2 128.3 102.9 128.6 102 128.8 102.6 129.1 104.8 129.4 108.5 129.7 113.3 130.0 119 navy
text 75 156.4 "AM" center bold size=7.6
arrow 170 119 292 119 thin
text 297 116.4 "" left italic size=7
pline 170.0 119 170.3 119.3 170.6 120 170.9 121 171.2 122.2 171.4 123.3 171.7 124 172.0 124.2 172.3 123.7 172.6 122.4 172.9 120.4 173.2 117.8 173.5 114.8 173.8 111.8 174.1 109.1 174.3 107 174.6 105.9 174.9 106 175.2 107.3 175.5 110 175.8 113.8 176.1 118.4 176.4 123.5 176.7 128.6 176.9 133 177.2 136.5 177.5 138.6 177.8 138.9 178.1 137.4 178.4 134.2 178.7 129.4 179.0 123.4 179.3 116.8 179.6 110.1 179.8 104 180.1 99.1 180.4 95.8 180.7 94.6 181.0 95.5 181.3 98.6 181.6 103.5 181.9 110 182.2 117.3 182.4 124.9 182.7 132 183.0 138.1 183.3 142.4 183.6 144.7 183.9 144.7 184.2 142.4 184.5 138.1 184.8 132 185.1 124.9 185.3 117.3 185.6 110 185.9 103.5 186.2 98.6 186.5 95.5 186.8 94.6 187.1 95.8 187.4 99.1 187.7 104 187.9 110.1 188.2 116.8 188.5 123.4 188.8 129.4 189.1 134.2 189.4 137.4 189.7 138.9 190.0 138.6 190.3 136.5 190.6 133 190.8 128.6 191.1 123.5 191.4 118.4 191.7 113.8 192.0 110 192.3 107.3 192.6 106 192.9 105.9 193.2 107 193.4 109.1 193.7 111.8 194.0 114.8 194.3 117.8 194.6 120.4 194.9 122.4 195.2 123.7 195.5 124.2 195.8 124 196.1 123.3 196.3 122.2 196.6 121 196.9 120 197.2 119.3 197.5 119 197.8 119.3 198.1 120 198.4 121 198.7 122.2 198.9 123.3 199.2 124 199.5 124.2 199.8 123.7 200.1 122.4 200.4 120.4 200.7 117.8 201.0 114.8 201.3 111.8 201.6 109.1 201.8 107 202.1 105.9 202.4 106 202.7 107.3 203.0 110 203.3 113.8 203.6 118.4 203.9 123.5 204.2 128.6 204.4 133 204.7 136.5 205.0 138.6 205.3 138.9 205.6 137.4 205.9 134.2 206.2 129.4 206.5 123.4 206.8 116.8 207.1 110.1 207.3 104 207.6 99.1 207.9 95.8 208.2 94.6 208.5 95.5 208.8 98.6 209.1 103.5 209.4 110 209.7 117.3 209.9 124.9 210.2 132 210.5 138.1 210.8 142.4 211.1 144.7 211.4 144.7 211.7 142.4 212.0 138.1 212.3 132 212.6 124.9 212.8 117.3 213.1 110 213.4 103.5 213.7 98.6 214.0 95.5 214.3 94.6 214.6 95.8 214.9 99.1 215.2 104 215.4 110.1 215.7 116.8 216.0 123.4 216.3 129.4 216.6 134.2 216.9 137.4 217.2 138.9 217.5 138.6 217.8 136.5 218.1 133 218.3 128.6 218.6 123.5 218.9 118.4 219.2 113.8 219.5 110 219.8 107.3 220.1 106 220.4 105.9 220.7 107 220.9 109.1 221.2 111.8 221.5 114.8 221.8 117.8 222.1 120.4 222.4 122.4 222.7 123.7 223.0 124.2 223.3 124 223.6 123.3 223.8 122.2 224.1 121 224.4 120 224.7 119.3 225.0 119 225.3 119.3 225.6 120 225.9 121 226.2 122.2 226.4 123.3 226.7 124 227.0 124.2 227.3 123.7 227.6 122.4 227.9 120.4 228.2 117.8 228.5 114.8 228.8 111.8 229.1 109.1 229.3 107 229.6 105.9 229.9 106 230.2 107.3 230.5 110 230.8 113.8 231.1 118.4 231.4 123.5 231.7 128.6 231.9 133 232.2 136.5 232.5 138.6 232.8 138.9 233.1 137.4 233.4 134.2 233.7 129.4 234.0 123.4 234.3 116.8 234.6 110.1 234.8 104 235.1 99.1 235.4 95.8 235.7 94.6 236.0 95.5 236.3 98.6 236.6 103.5 236.9 110 237.2 117.3 237.4 124.9 237.7 132 238.0 138.1 238.3 142.4 238.6 144.7 238.9 144.7 239.2 142.4 239.5 138.1 239.8 132 240.1 124.9 240.3 117.3 240.6 110 240.9 103.5 241.2 98.6 241.5 95.5 241.8 94.6 242.1 95.8 242.4 99.1 242.7 104 242.9 110.1 243.2 116.8 243.5 123.4 243.8 129.4 244.1 134.2 244.4 137.4 244.7 138.9 245.0 138.6 245.3 136.5 245.6 133 245.8 128.6 246.1 123.5 246.4 118.4 246.7 113.8 247.0 110 247.3 107.3 247.6 106 247.9 105.9 248.2 107 248.4 109.1 248.7 111.8 249.0 114.8 249.3 117.8 249.6 120.4 249.9 122.4 250.2 123.7 250.5 124.2 250.8 124 251.1 123.3 251.3 122.2 251.6 121 251.9 120 252.2 119.3 252.5 119 252.8 119.3 253.1 120 253.4 121 253.7 122.2 253.9 123.3 254.2 124 254.5 124.2 254.8 123.7 255.1 122.4 255.4 120.4 255.7 117.8 256.0 114.8 256.3 111.8 256.6 109.1 256.8 107 257.1 105.9 257.4 106 257.7 107.3 258.0 110 258.3 113.8 258.6 118.4 258.9 123.5 259.2 128.6 259.4 133 259.7 136.5 260.0 138.6 260.3 138.9 260.6 137.4 260.9 134.2 261.2 129.4 261.5 123.4 261.8 116.8 262.1 110.1 262.3 104 262.6 99.1 262.9 95.8 263.2 94.6 263.5 95.5 263.8 98.6 264.1 103.5 264.4 110 264.7 117.3 264.9 124.9 265.2 132 265.5 138.1 265.8 142.4 266.1 144.7 266.4 144.7 266.7 142.4 267.0 138.1 267.3 132 267.6 124.9 267.8 117.3 268.1 110 268.4 103.5 268.7 98.6 269.0 95.5 269.3 94.6 269.6 95.8 269.9 99.1 270.2 104 270.4 110.1 270.7 116.8 271.0 123.4 271.3 129.4 271.6 134.2 271.9 137.4 272.2 138.9 272.5 138.6 272.8 136.5 273.1 133 273.3 128.6 273.6 123.5 273.9 118.4 274.2 113.8 274.5 110 274.8 107.3 275.1 106 275.4 105.9 275.7 107 275.9 109.1 276.2 111.8 276.5 114.8 276.8 117.8 277.1 120.4 277.4 122.4 277.7 123.7 278.0 124.2 278.3 124 278.6 123.3 278.8 122.2 279.1 121 279.4 120 279.7 119.3 280.0 119 navy
text 225 156.4 "DSB-SC" center bold size=7.6
arrow 320 119 442 119 thin
text 447 116.4 "" left italic size=7
pline 320.0 119 320.3 124.8 320.6 130.1 320.9 134.1 321.2 136.4 321.4 136.9 321.7 135.5 322.0 132.2 322.3 127.6 322.6 122 322.9 116 323.2 110.4 323.5 105.8 323.8 102.5 324.1 101.1 324.3 101.6 324.6 103.9 324.9 107.9 325.2 113.2 325.5 119 325.8 124.8 326.1 130.1 326.4 134.1 326.7 136.4 326.9 136.9 327.2 135.5 327.5 132.2 327.8 127.6 328.1 122 328.4 116 328.7 110.4 329.0 105.8 329.3 102.5 329.6 101.1 329.8 101.6 330.1 103.9 330.4 107.9 330.7 113.2 331.0 119 331.3 124.8 331.6 130.1 331.9 134.1 332.2 136.4 332.4 136.9 332.7 135.5 333.0 132.2 333.3 127.6 333.6 122 333.9 116 334.2 110.4 334.5 105.8 334.8 102.5 335.1 101.1 335.3 101.6 335.6 103.9 335.9 107.9 336.2 113.2 336.5 119 336.8 124.8 337.1 130.1 337.4 134.1 337.7 136.4 337.9 136.9 338.2 135.5 338.5 132.2 338.8 127.6 339.1 122 339.4 116 339.7 110.4 340.0 105.8 340.3 102.5 340.6 101.1 340.8 101.6 341.1 103.9 341.4 107.9 341.7 113.2 342.0 119 342.3 124.8 342.6 130.1 342.9 134.1 343.2 136.4 343.4 136.9 343.7 135.5 344.0 132.2 344.3 127.6 344.6 122 344.9 116 345.2 110.4 345.5 105.8 345.8 102.5 346.1 101.1 346.3 101.6 346.6 103.9 346.9 107.9 347.2 113.2 347.5 119 347.8 124.8 348.1 130.1 348.4 134.1 348.7 136.4 348.9 136.9 349.2 135.5 349.5 132.2 349.8 127.6 350.1 122 350.4 116 350.7 110.4 351.0 105.8 351.3 102.5 351.6 101.1 351.8 101.6 352.1 103.9 352.4 107.9 352.7 113.2 353.0 119 353.3 124.8 353.6 130.1 353.9 134.1 354.2 136.4 354.4 136.9 354.7 135.5 355.0 132.2 355.3 127.6 355.6 122 355.9 116 356.2 110.4 356.5 105.8 356.8 102.5 357.1 101.1 357.3 101.6 357.6 103.9 357.9 107.9 358.2 113.2 358.5 119 358.8 124.8 359.1 130.1 359.4 134.1 359.7 136.4 359.9 136.9 360.2 135.5 360.5 132.2 360.8 127.6 361.1 122 361.4 116 361.7 110.4 362.0 105.8 362.3 102.5 362.6 101.1 362.8 101.6 363.1 103.9 363.4 107.9 363.7 113.2 364.0 119 364.3 124.8 364.6 130.1 364.9 134.1 365.2 136.4 365.4 136.9 365.7 135.5 366.0 132.2 366.3 127.6 366.6 122 366.9 116 367.2 110.4 367.5 105.8 367.8 102.5 368.1 101.1 368.3 101.6 368.6 103.9 368.9 107.9 369.2 113.2 369.5 119 369.8 124.8 370.1 130.1 370.4 134.1 370.7 136.4 370.9 136.9 371.2 135.5 371.5 132.2 371.8 127.6 372.1 122 372.4 116 372.7 110.4 373.0 105.8 373.3 102.5 373.6 101.1 373.8 101.6 374.1 103.9 374.4 107.9 374.7 113.2 375.0 119 375.3 124.8 375.6 130.1 375.9 134.1 376.2 136.4 376.4 136.9 376.7 135.5 377.0 132.2 377.3 127.6 377.6 122 377.9 116 378.2 110.4 378.5 105.8 378.8 102.5 379.1 101.1 379.3 101.6 379.6 103.9 379.9 107.9 380.2 113.2 380.5 119 380.8 124.8 381.1 130.1 381.4 134.1 381.7 136.4 381.9 136.9 382.2 135.5 382.5 132.2 382.8 127.6 383.1 122 383.4 116 383.7 110.4 384.0 105.8 384.3 102.5 384.6 101.1 384.8 101.6 385.1 103.9 385.4 107.9 385.7 113.2 386.0 119 386.3 124.8 386.6 130.1 386.9 134.1 387.2 136.4 387.4 136.9 387.7 135.5 388.0 132.2 388.3 127.6 388.6 122 388.9 116 389.2 110.4 389.5 105.8 389.8 102.5 390.1 101.1 390.3 101.6 390.6 103.9 390.9 107.9 391.2 113.2 391.5 119 391.8 124.8 392.1 130.1 392.4 134.1 392.7 136.4 392.9 136.9 393.2 135.5 393.5 132.2 393.8 127.6 394.1 122 394.4 116 394.7 110.4 395.0 105.8 395.3 102.5 395.6 101.1 395.8 101.6 396.1 103.9 396.4 107.9 396.7 113.2 397.0 119 397.3 124.8 397.6 130.1 397.9 134.1 398.2 136.4 398.4 136.9 398.7 135.5 399.0 132.2 399.3 127.6 399.6 122 399.9 116 400.2 110.4 400.5 105.8 400.8 102.5 401.1 101.1 401.3 101.6 401.6 103.9 401.9 107.9 402.2 113.2 402.5 119 402.8 124.8 403.1 130.1 403.4 134.1 403.7 136.4 403.9 136.9 404.2 135.5 404.5 132.2 404.8 127.6 405.1 122 405.4 116 405.7 110.4 406.0 105.8 406.3 102.5 406.6 101.1 406.8 101.6 407.1 103.9 407.4 107.9 407.7 113.2 408.0 119 408.3 124.8 408.6 130.1 408.9 134.1 409.2 136.4 409.4 136.9 409.7 135.5 410.0 132.2 410.3 127.6 410.6 122 410.9 116 411.2 110.4 411.5 105.8 411.8 102.5 412.1 101.1 412.3 101.6 412.6 103.9 412.9 107.9 413.2 113.2 413.5 119 413.8 124.8 414.1 130.1 414.4 134.1 414.7 136.4 414.9 136.9 415.2 135.5 415.5 132.2 415.8 127.6 416.1 122 416.4 116 416.7 110.4 417.0 105.8 417.3 102.5 417.6 101.1 417.8 101.6 418.1 103.9 418.4 107.9 418.7 113.2 419.0 119 419.3 124.8 419.6 130.1 419.9 134.1 420.2 136.4 420.4 136.9 420.7 135.5 421.0 132.2 421.3 127.6 421.6 122 421.9 116 422.2 110.4 422.5 105.8 422.8 102.5 423.1 101.1 423.3 101.6 423.6 103.9 423.9 107.9 424.2 113.2 424.5 119 424.8 124.8 425.1 130.1 425.4 134.1 425.7 136.4 425.9 136.9 426.2 135.5 426.5 132.2 426.8 127.6 427.1 122 427.4 116 427.7 110.4 428.0 105.8 428.3 102.5 428.6 101.1 428.8 101.6 429.1 103.9 429.4 107.9 429.7 113.2 430.0 119 navy
text 375 156.4 "SSB" center bold size=7.6
pline 170.0 119 171.1 122.3 172.2 125.5 173.3 128.6 174.4 131.5 175.5 134.3 176.6 136.8 177.7 139 178.8 141 179.9 142.5 181.0 143.7 182.1 144.5 183.2 144.9 184.3 144.9 185.4 144.5 186.5 143.7 187.6 142.5 188.7 141 189.8 139 190.9 136.8 192.0 134.3 193.1 131.5 194.2 128.6 195.3 125.5 196.4 122.3 197.5 119 198.6 115.7 199.7 112.5 200.8 109.4 201.9 106.5 203.0 103.7 204.1 101.2 205.2 99 206.3 97 207.4 95.5 208.5 94.3 209.6 93.5 210.7 93.1 211.8 93.1 212.9 93.5 214.0 94.3 215.1 95.5 216.2 97 217.3 99 218.4 101.2 219.5 103.7 220.6 106.5 221.7 109.4 222.8 112.5 223.9 115.7 225.0 119 226.1 122.3 227.2 125.5 228.3 128.6 229.4 131.5 230.5 134.3 231.6 136.8 232.7 139 233.8 141 234.9 142.5 236.0 143.7 237.1 144.5 238.2 144.9 239.3 144.9 240.4 144.5 241.5 143.7 242.6 142.5 243.7 141 244.8 139 245.9 136.8 247.0 134.3 248.1 131.5 249.2 128.6 250.3 125.5 251.4 122.3 252.5 119 253.6 115.7 254.7 112.5 255.8 109.4 256.9 106.5 258.0 103.7 259.1 101.2 260.2 99 261.3 97 262.4 95.5 263.5 94.3 264.6 93.5 265.7 93.1 266.8 93.1 267.9 93.5 269.0 94.3 270.1 95.5 271.2 97 272.3 99 273.4 101.2 274.5 103.7 275.6 106.5 276.7 109.4 277.8 112.5 278.9 115.7 280.0 119 red
pline 170.0 119 171.1 115.7 172.2 112.5 173.3 109.4 174.4 106.5 175.5 103.7 176.6 101.2 177.7 99 178.8 97 179.9 95.5 181.0 94.3 182.1 93.5 183.2 93.1 184.3 93.1 185.4 93.5 186.5 94.3 187.6 95.5 188.7 97 189.8 99 190.9 101.2 192.0 103.7 193.1 106.5 194.2 109.4 195.3 112.5 196.4 115.7 197.5 119 198.6 122.3 199.7 125.5 200.8 128.6 201.9 131.5 203.0 134.3 204.1 136.8 205.2 139 206.3 141 207.4 142.5 208.5 143.7 209.6 144.5 210.7 144.9 211.8 144.9 212.9 144.5 214.0 143.7 215.1 142.5 216.2 141 217.3 139 218.4 136.8 219.5 134.3 220.6 131.5 221.7 128.6 222.8 125.5 223.9 122.3 225.0 119 226.1 115.7 227.2 112.5 228.3 109.4 229.4 106.5 230.5 103.7 231.6 101.2 232.7 99 233.8 97 234.9 95.5 236.0 94.3 237.1 93.5 238.2 93.1 239.3 93.1 240.4 93.5 241.5 94.3 242.6 95.5 243.7 97 244.8 99 245.9 101.2 247.0 103.7 248.1 106.5 249.2 109.4 250.3 112.5 251.4 115.7 252.5 119 253.6 122.3 254.7 125.5 255.8 128.6 256.9 131.5 258.0 134.3 259.1 136.8 260.2 139 261.3 141 262.4 142.5 263.5 143.7 264.6 144.5 265.7 144.9 266.8 144.9 267.9 144.5 269.0 143.7 270.1 142.5 271.2 141 272.3 139 273.4 136.8 274.5 134.3 275.6 131.5 276.7 128.6 277.8 125.5 278.9 122.3 280.0 119 red
arrow 20 29 138 29 thin
text 79 17.4 "fc" center size=7.2
arrow 170 29 288 29 thin
text 229 17.4 "fc" center size=7.2
arrow 320 29 438 29 thin
text 379 17.4 "fc" center size=7.2
arrow 79 29 79 75 navy thick
arrow 51 29 51 49 navy thick
arrow 107 29 107 49 navy thick
line 229 29 229 69 hidden
text 229 72.4 "no carrier" center size=6.6
arrow 201 29 201 49 navy thick
arrow 257 29 257 49 navy thick
line 379 29 379 69 hidden
arrow 407 29 407 49 navy thick
text 407 17.4 "fc + fm" center size=7.2
dim 51 7 107 7 "2fm"
dim 201 7 257 7 "2fm"
dim 379 7 407 7 "fm"
:::

**Advantages of SSB**

1. It needs only **half the bandwidth**, so twice as many signals fit into a band.
2. All the power goes into the one sideband, so the signal is stronger and reaches farther for the same transmitter.
3. The receiver has half the bandwidth, so it picks up **less noise**.
4. It suffers **less selective fading**, because there is no carrier or second sideband to get out of phase.
5. No signal is sent when there is no speech, so the transmitter runs cooler and can be smaller.

**Disadvantages**

- The receiver has to put the carrier back with a local oscillator of accurate frequency. If this is wrong, the pitch of the speech changes. A low-level **pilot carrier** is sometimes sent to correct it.
- The transmitter and receiver are more complex and costly.

**Uses:** two-way radio (marine, military, amateur), and telephone systems with frequency division multiplexing. In **vestigial sideband (VSB)** one full sideband and a part of the other are sent; analog television used it for the picture signal.

**Power saved by SSB**

AM power = P_{c}(1 + m²/2); SSB power = P_{c}m²/4

Saving = [1 + m²/4]/[1 + m²/2]

- m = 1: 1.25/1.5 = **83.3%**
- m = 0.5: 1.0625/1.125 = **94.4%**

**Peak envelope power (PEP)**

The power of an SSB transmitter is stated as the PEP, the greatest power on speech peaks: **PEP = V_{rms}²/R**.

V_{p} = 120/2 = 60 V, V_{rms} = 60/√2 = 42.43 V

PEP = 42.43²/50 = **36 W**

The average power of speech is only one-quarter to one-third of this, about 9 to 12 W.

## Diode and Transistor Modulators :: Explain how a nonlinear device produces AM. With circuit diagrams and waveforms, explain the diode modulator and the transistor modulator. [8 marks]

**Principle: square-law device**

Adding the carrier and the message in a linear circuit gives only their sum, not AM. If the sum is applied to a **nonlinear device**, AM is produced. The current of a diode at small voltages is nearly

i = av + bv²

With v = V_{c} sin ω_{c}t + V_{m} sin ω_{m}t, the squared term contains the product 2bV_{c}V_{m} sin ω_{c}t sin ω_{m}t. A tuned circuit at f_{c} keeps only the terms near the carrier:

i = aV_{c} sin ω_{c}t + 2bV_{c}V_{m} sin ω_{m}t sin ω_{c}t

**i = aV_{c}[1 + (2b/a)V_{m} sin ω_{m}t] sin ω_{c}t**

This is an AM wave with m = 2bV_{m}/a. The other terms (dc, f_{m}, 2f_{m} and 2f_{c}) are far from f_{c} and the tuned circuit rejects them.

**1. Diode modulator**

:::fig Diode modulator and its waveforms
type: draw
size: 460 214
circle 50 193.6 2 fill=white
text 45 191 "message" right size=7.2
circle 50 153.6 2 fill=white
text 45 151 "carrier" right size=7.2
pline 52 193.6 80 193.6
pline 102 193.6 130 193.6
poly 80 189.6 102 189.6 102 197.6 80 197.6 thin fill=cream
text 91 201 "R1" center size=7.2
pline 52 153.6 80 153.6
pline 102 153.6 130 153.6
poly 80 149.6 102 149.6 102 157.6 80 157.6 thin fill=cream
text 91 161 "R2" center size=7.2
line 130 193.6 130 153.6 navy
pline 130 153.6 130 144.6
pline 130 122.6 130 113.6
poly 126 144.6 126 122.6 134 122.6 134 144.6 thin fill=cream
text 121 131 "R3" right size=7.2
pline 130 193.6 170 193.6
poly 170 188.6 170 198.6 180 193.6 navy fill=pink
pline 180 188.6 180 198.6 thick
pline 180 193.6 220 193.6
text 175 202 "D1" center bold size=7.2
line 220 193.6 350 193.6 navy
pline 240 193.6 240 167.6 240 167.6 242.2 167.1 243.8 165.8 244.4 164.1 243.8 162.4 242.2 161.1 240 160.6 240 160.6 242.2 160.1 243.8 158.8 244.4 157.1 243.8 155.4 242.2 154.1 240 153.6 240 153.6 242.2 153.1 243.8 151.8 244.4 150.1 243.8 148.4 242.2 147.1 240 146.6 240 146.6 242.2 146.1 243.8 144.8 244.4 143.1 243.8 141.4 242.2 140.1 240 139.6 240 113.6
text 226 151 "L" right size=7.2
pline 290 193.6 290 155.6
pline 290 151.6 290 113.6
pline 282 155.6 298 155.6 thick
pline 282 151.6 298 151.6 thick
text 277 151 "C" right size=7.2
circle 350 193.6 2 fill=white
text 355 191 "AM output" left size=7.2
line 130 113.6 350 113.6 navy
circle 350 113.6 2 fill=white
line 123 113.6 137 113.6 navy
line 125.5 110.6 134.5 110.6 navy
line 128 107.6 132 107.6 navy
dot 130 193.6
dot 130 153.6
dot 240 193.6
dot 290 193.6
dot 240 113.6
dot 290 113.6
dot 130 113.6
arrow 30 43.6 152 43.6 thin
text 157 41 "" left italic size=7
pline 30.0 43.6 30.4 47.7 30.8 51.4 31.3 54.3 31.7 56.2 32.1 56.9 32.5 56.4 33.0 54.7 33.4 52.2 33.8 49.2 34.2 46 34.7 43.2 35.1 40.9 35.5 39.7 35.9 39.6 36.3 40.7 36.8 42.9 37.2 46 37.6 49.8 38.0 53.7 38.5 57.5 38.9 60.7 39.3 62.9 39.7 64.1 40.2 63.9 40.6 62.6 41.0 60.2 41.4 57.1 41.8 53.6 42.3 50.2 42.7 47.2 43.1 44.9 43.5 43.8 44.0 43.8 44.4 44.9 44.8 47.2 45.2 50.2 45.7 53.6 46.1 57.1 46.5 60.2 46.9 62.6 47.3 63.9 47.8 64.1 48.2 62.9 48.6 60.7 49.0 57.5 49.5 53.7 49.9 49.8 50.3 46 50.7 42.9 51.2 40.7 51.6 39.6 52.0 39.7 52.4 40.9 52.8 43.2 53.3 46 53.7 49.2 54.1 52.2 54.5 54.7 55.0 56.4 55.4 56.9 55.8 56.2 56.2 54.3 56.7 51.4 57.1 47.7 57.5 43.6 57.9 39.5 58.3 35.8 58.8 32.9 59.2 31 59.6 30.3 60.0 30.8 60.5 32.5 60.9 35 61.3 38 61.7 41.2 62.2 44 62.6 46.3 63.0 47.5 63.4 47.6 63.8 46.5 64.3 44.3 64.7 41.2 65.1 37.4 65.5 33.5 66.0 29.7 66.4 26.5 66.8 24.3 67.2 23.1 67.7 23.3 68.1 24.6 68.5 27 68.9 30.1 69.3 33.6 69.8 37 70.2 40 70.6 42.3 71.0 43.4 71.5 43.4 71.9 42.3 72.3 40 72.7 37 73.2 33.6 73.6 30.1 74.0 27 74.4 24.6 74.8 23.3 75.3 23.1 75.7 24.3 76.1 26.5 76.5 29.7 77.0 33.5 77.4 37.4 77.8 41.2 78.2 44.3 78.7 46.5 79.1 47.6 79.5 47.5 79.9 46.3 80.3 44 80.8 41.2 81.2 38 81.6 35 82.0 32.5 82.5 30.8 82.9 30.3 83.3 31 83.7 32.9 84.2 35.8 84.6 39.5 85.0 43.6 85.4 47.7 85.8 51.4 86.3 54.3 86.7 56.2 87.1 56.9 87.5 56.4 88.0 54.7 88.4 52.2 88.8 49.2 89.2 46 89.7 43.2 90.1 40.9 90.5 39.7 90.9 39.6 91.3 40.7 91.8 42.9 92.2 46 92.6 49.8 93.0 53.7 93.5 57.5 93.9 60.7 94.3 62.9 94.7 64.1 95.2 63.9 95.6 62.6 96.0 60.2 96.4 57.1 96.8 53.6 97.3 50.2 97.7 47.2 98.1 44.9 98.5 43.8 99.0 43.8 99.4 44.9 99.8 47.2 100.2 50.2 100.7 53.6 101.1 57.1 101.5 60.2 101.9 62.6 102.3 63.9 102.8 64.1 103.2 62.9 103.6 60.7 104.0 57.5 104.5 53.7 104.9 49.8 105.3 46 105.7 42.9 106.2 40.7 106.6 39.6 107.0 39.7 107.4 40.9 107.8 43.2 108.3 46 108.7 49.2 109.1 52.2 109.5 54.7 110.0 56.4 110.4 56.9 110.8 56.2 111.2 54.3 111.7 51.4 112.1 47.7 112.5 43.6 112.9 39.5 113.3 35.8 113.8 32.9 114.2 31 114.6 30.3 115.0 30.8 115.5 32.5 115.9 35 116.3 38 116.7 41.2 117.2 44 117.6 46.3 118.0 47.5 118.4 47.6 118.8 46.5 119.3 44.3 119.7 41.2 120.1 37.4 120.5 33.5 121.0 29.7 121.4 26.5 121.8 24.3 122.2 23.1 122.7 23.3 123.1 24.6 123.5 27 123.9 30.1 124.3 33.6 124.8 37 125.2 40 125.6 42.3 126.0 43.4 126.5 43.4 126.9 42.3 127.3 40 127.7 37 128.2 33.6 128.6 30.1 129.0 27 129.4 24.6 129.8 23.3 130.3 23.1 130.7 24.3 131.1 26.5 131.5 29.7 132.0 33.5 132.4 37.4 132.8 41.2 133.2 44.3 133.7 46.5 134.1 47.6 134.5 47.5 134.9 46.3 135.3 44 135.8 41.2 136.2 38 136.6 35 137.0 32.5 137.5 30.8 137.9 30.3 138.3 31 138.7 32.9 139.2 35.8 139.6 39.5 140.0 43.6 navy
text 85 7 "(a) sum of the two signals" center size=7.2
arrow 170 35.6 292 35.6 thin
text 297 33 "" left italic size=7
pline 170.0 35.6 170.4 43.3 170.7 50.7 171.1 57.1 171.5 62 171.8 64.7 172.2 65 172.6 62.6 172.9 57.8 173.3 50.9 173.7 42.3 174.0 35.6 174.4 35.6 174.8 35.6 175.1 35.6 175.5 35.6 175.9 35.6 176.2 35.6 176.6 35.6 177.0 35.6 177.3 35.6 177.7 35.6 178.1 42 178.4 52.9 178.8 62.4 179.2 69.8 179.5 74.4 179.9 75.6 180.3 73.4 180.6 68 181.0 59.6 181.4 49.1 181.7 37.3 182.1 35.6 182.5 35.6 182.8 35.6 183.2 35.6 183.6 35.6 183.9 35.6 184.3 35.6 184.7 35.6 185.0 35.6 185.4 35.6 185.8 37.3 186.1 49.1 186.5 59.6 186.9 68 187.2 73.4 187.6 75.6 188.0 74.4 188.3 69.8 188.7 62.4 189.1 52.9 189.4 42 189.8 35.6 190.2 35.6 190.5 35.6 190.9 35.6 191.3 35.6 191.6 35.6 192.0 35.6 192.4 35.6 192.7 35.6 193.1 35.6 193.5 35.6 193.8 42.3 194.2 50.9 194.6 57.8 194.9 62.6 195.3 65 195.7 64.7 196.0 62 196.4 57.1 196.8 50.7 197.1 43.3 197.5 35.6 197.9 35.6 198.2 35.6 198.6 35.6 199.0 35.6 199.3 35.6 199.7 35.6 200.1 35.6 200.4 35.6 200.8 35.6 201.2 35.6 201.5 37.2 201.9 42.4 202.3 46.7 202.6 49.9 203.0 51.6 203.4 51.9 203.7 50.8 204.1 48.5 204.5 45.3 204.8 41.5 205.2 37.4 205.6 35.6 205.9 35.6 206.3 35.6 206.7 35.6 207.0 35.6 207.4 35.6 207.8 35.6 208.1 35.6 208.5 35.6 208.9 35.6 209.2 35.6 209.6 38.3 210.0 41.1 210.3 43.4 210.7 45 211.1 45.9 211.4 45.9 211.8 45 212.2 43.4 212.5 41.1 212.9 38.3 213.3 35.6 213.6 35.6 214.0 35.6 214.4 35.6 214.7 35.6 215.1 35.6 215.5 35.6 215.8 35.6 216.2 35.6 216.6 35.6 216.9 35.6 217.3 37.4 217.7 41.5 218.0 45.3 218.4 48.5 218.8 50.8 219.1 51.9 219.5 51.6 219.9 49.9 220.2 46.7 220.6 42.4 221.0 37.2 221.3 35.6 221.7 35.6 222.1 35.6 222.4 35.6 222.8 35.6 223.2 35.6 223.5 35.6 223.9 35.6 224.3 35.6 224.6 35.6 225.0 35.6 225.4 43.3 225.7 50.7 226.1 57.1 226.5 62 226.8 64.7 227.2 65 227.6 62.6 227.9 57.8 228.3 50.9 228.7 42.3 229.0 35.6 229.4 35.6 229.8 35.6 230.1 35.6 230.5 35.6 230.9 35.6 231.2 35.6 231.6 35.6 232.0 35.6 232.3 35.6 232.7 35.6 233.1 42 233.4 52.9 233.8 62.4 234.2 69.8 234.5 74.4 234.9 75.6 235.3 73.4 235.6 68 236.0 59.6 236.4 49.1 236.7 37.3 237.1 35.6 237.5 35.6 237.8 35.6 238.2 35.6 238.6 35.6 238.9 35.6 239.3 35.6 239.7 35.6 240.0 35.6 240.4 35.6 240.8 37.3 241.1 49.1 241.5 59.6 241.9 68 242.2 73.4 242.6 75.6 243.0 74.4 243.3 69.8 243.7 62.4 244.1 52.9 244.4 42 244.8 35.6 245.2 35.6 245.5 35.6 245.9 35.6 246.3 35.6 246.6 35.6 247.0 35.6 247.4 35.6 247.7 35.6 248.1 35.6 248.5 35.6 248.8 42.3 249.2 50.9 249.6 57.8 249.9 62.6 250.3 65 250.7 64.7 251.0 62 251.4 57.1 251.8 50.7 252.1 43.3 252.5 35.6 252.9 35.6 253.2 35.6 253.6 35.6 254.0 35.6 254.3 35.6 254.7 35.6 255.1 35.6 255.4 35.6 255.8 35.6 256.2 35.6 256.5 37.2 256.9 42.4 257.3 46.7 257.6 49.9 258.0 51.6 258.4 51.9 258.7 50.8 259.1 48.5 259.5 45.3 259.8 41.5 260.2 37.4 260.6 35.6 260.9 35.6 261.3 35.6 261.7 35.6 262.0 35.6 262.4 35.6 262.8 35.6 263.1 35.6 263.5 35.6 263.9 35.6 264.2 35.6 264.6 38.3 265.0 41.1 265.3 43.4 265.7 45 266.1 45.9 266.4 45.9 266.8 45 267.2 43.4 267.5 41.1 267.9 38.3 268.3 35.6 268.6 35.6 269.0 35.6 269.4 35.6 269.7 35.6 270.1 35.6 270.5 35.6 270.8 35.6 271.2 35.6 271.6 35.6 271.9 35.6 272.3 37.4 272.7 41.5 273.0 45.3 273.4 48.5 273.8 50.8 274.1 51.9 274.5 51.6 274.9 49.9 275.2 46.7 275.6 42.4 276.0 37.2 276.3 35.6 276.7 35.6 277.1 35.6 277.4 35.6 277.8 35.6 278.2 35.6 278.5 35.6 278.9 35.6 279.3 35.6 279.6 35.6 280.0 35.6 navy
text 225 7 "(b) diode current pulses" center size=7.2
arrow 310 43.6 432 43.6 thin
text 437 41 "" left italic size=7
pline 310.0 43.6 310.4 47.7 310.7 51.7 311.1 55.2 311.5 57.8 311.8 59.3 312.2 59.4 312.6 58.2 312.9 55.6 313.3 51.8 313.7 47.2 314.0 42.1 314.4 37 314.8 32.2 315.1 28.3 315.5 25.6 315.9 24.4 316.2 24.8 316.6 26.9 317.0 30.5 317.3 35.4 317.7 41 318.1 47.1 318.4 52.9 318.8 58 319.2 62 319.5 64.5 319.9 65.2 320.3 64 320.6 61 321.0 56.5 321.4 50.9 321.7 44.5 322.1 38.1 322.5 32 322.8 27 323.2 23.3 323.6 21.4 323.9 21.4 324.3 23.3 324.7 27 325.0 32 325.4 38.1 325.8 44.5 326.1 50.9 326.5 56.5 326.9 61 327.2 64 327.6 65.2 328.0 64.5 328.3 62 328.7 58 329.1 52.9 329.4 47.1 329.8 41 330.2 35.4 330.5 30.5 330.9 26.9 331.3 24.8 331.6 24.4 332.0 25.6 332.4 28.3 332.7 32.2 333.1 37 333.5 42.1 333.8 47.2 334.2 51.8 334.6 55.6 334.9 58.2 335.3 59.4 335.7 59.3 336.0 57.8 336.4 55.2 336.8 51.7 337.1 47.7 337.5 43.6 337.9 39.7 338.2 36.2 338.6 33.6 339.0 32 339.3 31.4 339.7 31.9 340.1 33.3 340.4 35.6 340.8 38.3 341.2 41.4 341.5 44.5 341.9 47.3 342.3 49.6 342.6 51.3 343.0 52.2 343.4 52.4 343.7 51.8 344.1 50.6 344.5 48.8 344.8 46.8 345.2 44.5 345.6 42.4 345.9 40.4 346.3 38.9 346.7 37.8 347.0 37.2 347.4 37.2 347.8 37.7 348.1 38.7 348.5 40.1 348.9 41.7 349.2 43.4 349.6 45 350.0 46.5 350.3 47.8 350.7 48.7 351.1 49.1 351.4 49.1 351.8 48.7 352.2 47.8 352.5 46.5 352.9 45 353.3 43.4 353.6 41.7 354.0 40.1 354.4 38.7 354.7 37.7 355.1 37.2 355.5 37.2 355.8 37.8 356.2 38.9 356.6 40.4 356.9 42.4 357.3 44.5 357.7 46.8 358.0 48.8 358.4 50.6 358.8 51.8 359.1 52.4 359.5 52.2 359.9 51.3 360.2 49.6 360.6 47.3 361.0 44.5 361.3 41.4 361.7 38.3 362.1 35.6 362.4 33.3 362.8 31.9 363.2 31.4 363.5 32 363.9 33.6 364.3 36.2 364.6 39.7 365.0 43.6 365.4 47.7 365.7 51.7 366.1 55.2 366.5 57.8 366.8 59.3 367.2 59.4 367.6 58.2 367.9 55.6 368.3 51.8 368.7 47.2 369.0 42.1 369.4 37 369.8 32.2 370.1 28.3 370.5 25.6 370.9 24.4 371.2 24.8 371.6 26.9 372.0 30.5 372.3 35.4 372.7 41 373.1 47.1 373.4 52.9 373.8 58 374.2 62 374.5 64.5 374.9 65.2 375.3 64 375.6 61 376.0 56.5 376.4 50.9 376.7 44.5 377.1 38.1 377.5 32 377.8 27 378.2 23.3 378.6 21.4 378.9 21.4 379.3 23.3 379.7 27 380.0 32 380.4 38.1 380.8 44.5 381.1 50.9 381.5 56.5 381.9 61 382.2 64 382.6 65.2 383.0 64.5 383.3 62 383.7 58 384.1 52.9 384.4 47.1 384.8 41 385.2 35.4 385.5 30.5 385.9 26.9 386.3 24.8 386.6 24.4 387.0 25.6 387.4 28.3 387.7 32.2 388.1 37 388.5 42.1 388.8 47.2 389.2 51.8 389.6 55.6 389.9 58.2 390.3 59.4 390.7 59.3 391.0 57.8 391.4 55.2 391.8 51.7 392.1 47.7 392.5 43.6 392.9 39.7 393.2 36.2 393.6 33.6 394.0 32 394.3 31.4 394.7 31.9 395.1 33.3 395.4 35.6 395.8 38.3 396.2 41.4 396.5 44.5 396.9 47.3 397.3 49.6 397.6 51.3 398.0 52.2 398.4 52.4 398.7 51.8 399.1 50.6 399.5 48.8 399.8 46.8 400.2 44.5 400.6 42.4 400.9 40.4 401.3 38.9 401.7 37.8 402.0 37.2 402.4 37.2 402.8 37.7 403.1 38.7 403.5 40.1 403.9 41.7 404.2 43.4 404.6 45 405.0 46.5 405.3 47.8 405.7 48.7 406.1 49.1 406.4 49.1 406.8 48.7 407.2 47.8 407.5 46.5 407.9 45 408.3 43.4 408.6 41.7 409.0 40.1 409.4 38.7 409.7 37.7 410.1 37.2 410.5 37.2 410.8 37.8 411.2 38.9 411.6 40.4 411.9 42.4 412.3 44.5 412.7 46.8 413.0 48.8 413.4 50.6 413.8 51.8 414.1 52.4 414.5 52.2 414.9 51.3 415.2 49.6 415.6 47.3 416.0 44.5 416.3 41.4 416.7 38.3 417.1 35.6 417.4 33.3 417.8 31.9 418.2 31.4 418.5 32 418.9 33.6 419.3 36.2 419.6 39.7 420.0 43.6 navy
text 365 7 "(c) voltage across LC: AM" center size=7.2
:::

- R_{1} and R_{2} form a **resistive mixing network** that adds the message and the carrier linearly across R_{3}.
- The **diode** conducts only on the positive half-cycles of the sum. The output is a train of positive half-cycle pulses whose height follows the message.
- The **parallel LC circuit** is tuned to f_{c}. Each pulse gives it energy, and it oscillates and fills in the missing negative half-cycles (flywheel effect). The result is an AM wave.
- The Q of the tuned circuit must be high enough to remove the harmonics but low enough to pass the sidebands.

The circuit is simple but gives **no gain**, so it is used only at low levels.

**2. Transistor modulator**

:::fig Transistor modulator
type: draw
size: 460 154.4
circle 50 83 2 fill=white
text 45 80.4 "message" right size=7.2
circle 50 43 2 fill=white
text 45 40.4 "carrier" right size=7.2
pline 52 83 80 83
pline 102 83 130 83
poly 80 79 102 79 102 87 80 87 thin fill=cream
text 91 90.4 "R1" center size=7.2
pline 52 43 80 43
pline 102 43 130 43
poly 80 39 102 39 102 47 80 47 thin fill=cream
text 91 50.4 "R2" center size=7.2
line 130 83 130 43 navy
dot 130 63
line 130 63 202 63 navy
pline 170 63 170 49
pline 170 27 170 13
poly 166 49 166 27 174 27 174 49 thin fill=cream
text 180 35.4 "R3" left size=7.2
dot 170 63
circle 220 63 12 thin fill=blue
line 202 63 216 63 navy
line 216 56 216 70 thick
line 216 66 226 72 navy
line 226 72 226 81 navy
arrow 216 60 226 54 navy
line 226 54 226 45 navy
text 236 60.4 "Q1" left bold size=7.2
line 226 45 226 13 navy
line 170 13 226 13 navy
line 191 13 205 13 navy
line 193.5 10 202.5 10 navy
line 196 7 200 7 navy
pline 226 89 226 96 226 96 224 96.4 222.5 97.6 221.9 99.2 222.5 100.9 224 102.1 226 102.5 226 102.5 224 102.9 222.5 104.1 221.9 105.8 222.5 107.4 224 108.6 226 109 226 109 224 109.4 222.5 110.6 221.9 112.2 222.5 113.9 224 115.1 226 115.5 226 115.5 224 115.9 222.5 117.1 221.9 118.8 222.5 120.4 224 121.6 226 122 226 129
text 216 106.4 "L" right size=7.2
line 226 81 226 89 navy
line 226 89 262 89 navy
line 226 129 262 129 navy
pline 262 89 262 107
pline 262 111 262 129
pline 270 107 254 107 thick
pline 270 111 254 111 thick
text 275 106.4 "C" left size=7.2
dot 226 89
dot 226 129
line 226 129 226 139 navy
text 226 142.4 "+VCC" center bold size=7.4
line 262 89 300 89 navy
pline 300 89 323 89
pline 327 89 350 89
pline 323 81 323 97 thick
pline 327 81 327 97 thick
text 325 98.4 "CC" center size=7.2
circle 352 89 2 fill=white
text 357 86.4 "AM output" left size=7.2
dot 262 89
:::

- The message and the carrier are mixed by R_{1} and R_{2} and applied to the base.
- The **emitter–base junction acts as the diode**: it is biased so that it conducts only when the input exceeds about 0.7 V, on part of each positive half-cycle.
- The collector current flows in pulses whose size follows the message. They are larger than in the diode modulator because the **transistor amplifies**.
- The **tuned circuit in the collector** restores the sine wave, and a clean AM signal appears at the output.

| Point | Diode modulator | Transistor modulator |
|---|---|---|
| Nonlinear element | Diode | Emitter–base junction |
| Gain | None (loss) | Has gain |
| Supply | Not needed | Needed |
| Power level | Low | Low |

Both are **low-level modulators**: the AM wave has to be raised to the output power by linear amplifiers.

## Collector Modulator and Diode Detector :: Explain high-level AM with a collector modulator. The final amplifier takes 5 A from a 24 V supply and is 75% efficient. Find the modulating power for 100% modulation and the output power. With circuit and waveforms, explain the diode detector and the choice of its RC time constant. [10 marks]

**Collector modulator (high-level modulation)**

In **high-level modulation** the message varies the supply voltage and power of the final class C amplifier of the transmitter.

:::fig Collector modulator (high-level AM)
type: draw
size: 460 158.4
circle 40 59 2 fill=white
text 35 56.4 "carrier" right size=7.2
pline 42 59 74 59
pline 78 59 110 59
pline 74 51 74 67 thick
pline 78 51 78 67 thick
text 76 68.4 "CB" center size=7.2
pline 110 59 110 47
pline 110 25 110 13
poly 106 47 106 25 114 25 114 47 thin fill=cream
text 120 33.4 "R1" left size=7.2
dot 110 59
line 110 59 132 59 navy
circle 150 59 12 thin fill=blue
line 132 59 146 59 navy
line 146 52 146 66 thick
line 146 62 156 68 navy
line 156 68 156 77 navy
arrow 146 56 156 50 navy
line 156 50 156 41 navy
text 166 52.4 "Q1, class C" left bold size=7.2
line 156 41 156 13 navy
line 110 13 156 13 navy
line 126 13 140 13 navy
line 128.5 10 137.5 10 navy
line 131 7 135 7 navy
line 156 77 156 85 navy
pline 156 85 156 92 156 92 154 92.4 152.5 93.6 151.9 95.2 152.5 96.9 154 98.1 156 98.5 156 98.5 154 98.9 152.5 100.1 151.9 101.8 152.5 103.4 154 104.6 156 105 156 105 154 105.4 152.5 106.6 151.9 108.2 152.5 109.9 154 111.1 156 111.5 156 111.5 154 111.9 152.5 113.1 151.9 114.8 152.5 116.4 154 117.6 156 118 156 125
text 146 102.4 "L" right size=7.2
line 156 85 190 85 navy
line 156 125 190 125 navy
pline 190 85 190 103
pline 190 107 190 125
pline 198 103 182 103 thick
pline 198 107 182 107 thick
text 203 102.4 "C" left size=7.2
dot 156 85
dot 156 125
dot 190 85
pline 190 85 213 85
pline 217 85 240 85
pline 213 77 213 93 thick
pline 217 77 217 93 thick
text 215 94.4 "CC" center size=7.2
circle 242 85 2 fill=white
text 247 82.4 "to antenna" left size=7.2
line 156 125 156 139 navy
line 156 139 320 139 navy
pline 320 139 320 129 320 129 323.1 128.3 325.4 126.5 326.2 124 325.4 121.5 323.1 119.7 320 119 320 119 323.1 118.3 325.4 116.5 326.2 114 325.4 111.5 323.1 109.7 320 109 320 109 323.1 108.3 325.4 106.5 326.2 104 325.4 101.5 323.1 99.7 320 99 320 99 323.1 98.3 325.4 96.5 326.2 94 325.4 91.5 323.1 89.7 320 89 320 79
line 325.8 87 325.8 131 thin
line 328.2 87 328.2 131 thin
pline 334 139 334 129 334 129 330.9 128.3 328.6 126.5 327.8 124 328.6 121.5 330.9 119.7 334 119 334 119 330.9 118.3 328.6 116.5 327.8 114 328.6 111.5 330.9 109.7 334 109 334 109 330.9 108.3 328.6 106.5 327.8 104 328.6 101.5 330.9 99.7 334 99 334 99 330.9 98.3 328.6 96.5 327.8 94 328.6 91.5 330.9 89.7 334 89 334 79
text 327 146.4 "modulation transformer T1" center size=7.2
line 320 79 320 55 navy
text 320 46.4 "+VCC" center bold size=7.4
line 334 139 372 139 navy
line 334 79 372 79 navy
line 372 139 372 125 navy
line 372 79 372 93 navy
poly 364 93 428 93 428 125 364 125 thin fill=cream
text 396 110.7 "modulating" center size=7.2
text 396 102.1 "amplifier" center size=7.2
arrow 396 63 396 93 navy
text 396 54.4 "message" center size=7.2
:::

- The carrier drives the base of the final amplifier, which works in **class C**: collector current flows only for a small part of each carrier cycle. The tuned circuit restores the full sine wave.
- The secondary of the **modulation transformer** is in series with the collector supply V_{CC}.
- With no message the collector gets V_{CC} and the output is a steady carrier.
- On the positive half-cycle of the message, the secondary voltage adds to V_{CC}, the current pulses are larger and the output rises. On the negative half-cycle it subtracts and the output falls.
- For 100% modulation the peak of the message at the secondary equals V_{CC}. The collector voltage then swings between **0 and 2V_{CC}**.

**Advantage:** the amplifiers stay in efficient class C. **Disadvantage:** the modulating amplifier has to supply a large audio power: for 100% modulation it is **half of the dc input power** of the final amplifier.

**Problem**

DC input: P_{i} = V_{CC}I_{C} = 24 × 5 = 120 W

Modulating power for 100%: P_{m} = P_{i}/2 = **60 W**

Carrier output: 0.75 × 120 = 90 W; sidebands: 0.75 × 60 = 45 W

Total output = 90 + 45 = **135 W**

Check: P_{c}(1 + 1²/2) = 90 × 1.5 = 135 W

**Diode detector (envelope detector)**

It recovers the message from the AM wave.

:::fig Diode detector and the voltage across C1
type: draw
size: 460 120
circle 26 98.6 2 fill=white
circle 26 28.6 2 fill=white
text 26 106 "AM input" center size=7.2
line 28 98.6 52 98.6 navy
line 28 28.6 52 28.6 navy
pline 52 28.6 52 41.6 52 41.6 55.4 42.3 58 44.4 58.9 47.1 58 49.8 55.4 51.9 52 52.6 52 52.6 55.4 53.3 58 55.4 58.9 58.1 58 60.8 55.4 62.9 52 63.6 52 63.6 55.4 64.3 58 66.4 58.9 69.1 58 71.8 55.4 73.9 52 74.6 52 74.6 55.4 75.3 58 77.4 58.9 80.1 58 82.8 55.4 84.9 52 85.6 52 98.6
line 60.8 40.6 60.8 86.6 thin
line 63.2 40.6 63.2 86.6 thin
pline 72 28.6 72 41.6 72 41.6 68.6 42.3 66 44.4 65.1 47.1 66 49.8 68.6 51.9 72 52.6 72 52.6 68.6 53.3 66 55.4 65.1 58.1 66 60.8 68.6 62.9 72 63.6 72 63.6 68.6 64.3 66 66.4 65.1 69.1 66 71.8 68.6 73.9 72 74.6 72 74.6 68.6 75.3 66 77.4 65.1 80.1 66 82.8 68.6 84.9 72 85.6 72 98.6
pline 72 98.6 96 98.6
poly 96 93.6 96 103.6 106 98.6 navy fill=pink
pline 106 93.6 106 103.6 thick
pline 106 98.6 130 98.6
text 101 107 "D1" center bold size=7.2
line 72 28.6 226 28.6 navy
pline 130 98.6 130 65.6
pline 130 61.6 130 28.6
pline 122 65.6 138 65.6 thick
pline 122 61.6 138 61.6 thick
text 143 61 "C1" left size=7.2
pline 166 98.6 166 74.6
pline 166 52.6 166 28.6
poly 162 74.6 162 52.6 170 52.6 170 74.6 thin fill=cream
text 175 61 "R1" left size=7.2
line 130 98.6 176 98.6 navy
pline 176 98.6 199 98.6
pline 203 98.6 226 98.6
pline 199 90.6 199 106.6 thick
pline 203 90.6 203 106.6 thick
text 201 108 "C2" center size=7.2
circle 228 98.6 2 fill=white
circle 228 28.6 2 fill=white
text 228 106 "message" center size=7.2
dot 130 98.6
dot 166 98.6
dot 130 28.6
dot 166 28.6
line 103 28.6 117 28.6 navy
line 105.5 25.6 114.5 25.6 navy
line 108 22.6 112 22.6 navy
arrow 275 34.6 435 34.6 thin
text 440 32 "t" left italic size=7
arrow 275 34.6 275 100.6 thin
pline 275.0 34.6 275.3 43.3 275.7 51.6 276.0 59 276.4 64.9 276.7 69.1 277.1 71.1 277.4 70.7 277.8 68 278.1 63 278.5 56.1 278.8 47.6 279.2 38.1 279.5 34.6 279.9 34.6 280.2 34.6 280.6 34.6 280.9 34.6 281.3 34.6 281.6 34.6 282.0 34.6 282.3 34.6 282.6 34.6 283.0 34.6 283.3 34.6 283.7 37.9 284.0 48.9 284.4 59.2 284.7 68 285.1 74.8 285.4 79.1 285.8 80.6 286.1 79 286.5 74.6 286.8 67.5 287.2 58.2 287.5 47.2 287.9 35.3 288.2 34.6 288.6 34.6 288.9 34.6 289.3 34.6 289.6 34.6 289.9 34.6 290.3 34.6 290.6 34.6 291.0 34.6 291.3 34.6 291.7 34.6 292.0 34.6 292.4 42.2 292.7 54.7 293.1 65.9 293.4 75.2 293.8 82 294.1 85.7 294.5 86.1 294.8 83.2 295.2 77.1 295.5 68.3 295.9 57.3 296.2 44.7 296.6 34.6 296.9 34.6 297.2 34.6 297.6 34.6 297.9 34.6 298.3 34.6 298.6 34.6 299.0 34.6 299.3 34.6 299.7 34.6 300.0 34.6 300.4 34.6 300.7 34.6 301.1 46.3 301.4 58.8 301.8 69.7 302.1 78.3 302.5 84.1 302.8 86.7 303.2 85.9 303.5 81.8 303.9 74.7 304.2 65 304.5 53.5 304.9 40.7 305.2 34.6 305.6 34.6 305.9 34.6 306.3 34.6 306.6 34.6 307.0 34.6 307.3 34.6 307.7 34.6 308.0 34.6 308.4 34.6 308.7 34.6 309.1 34.6 309.4 36.8 309.8 48.9 310.1 60 310.5 69.4 310.8 76.4 311.2 80.6 311.5 81.8 311.8 80 312.2 75.3 312.5 68.1 312.9 58.8 313.2 48.1 313.6 36.6 313.9 34.6 314.3 34.6 314.6 34.6 315.0 34.6 315.3 34.6 315.7 34.6 316.0 34.6 316.4 34.6 316.7 34.6 317.1 34.6 317.4 34.6 317.8 34.6 318.1 39.4 318.5 49.3 318.8 58 319.1 65 319.5 70 319.8 72.5 320.2 72.7 320.5 70.3 320.9 65.8 321.2 59.3 321.6 51.4 321.9 42.6 322.3 34.6 322.6 34.6 323.0 34.6 323.3 34.6 323.7 34.6 324.0 34.6 324.4 34.6 324.7 34.6 325.1 34.6 325.4 34.6 325.8 34.6 326.1 34.6 326.4 34.6 326.8 40.4 327.1 47.5 327.5 53.6 327.8 58.3 328.2 61.4 328.5 62.7 328.9 62.1 329.2 59.8 329.6 56 329.9 50.9 330.3 44.9 330.6 38.5 331.0 34.6 331.3 34.6 331.7 34.6 332.0 34.6 332.4 34.6 332.7 34.6 333.1 34.6 333.4 34.6 333.7 34.6 334.1 34.6 334.4 34.6 334.8 34.6 335.1 34.9 335.5 40.2 335.8 45 336.2 49 336.5 51.9 336.9 53.7 337.2 54.2 337.6 53.5 337.9 51.6 338.3 48.6 338.6 44.9 339.0 40.5 339.3 36 339.7 34.6 340.0 34.6 340.4 34.6 340.7 34.6 341.0 34.6 341.4 34.6 341.7 34.6 342.1 34.6 342.4 34.6 342.8 34.6 343.1 34.6 343.5 34.6 343.8 36 344.2 40 344.5 43.5 344.9 46.4 345.2 48.6 345.6 49.8 345.9 50.1 346.3 49.3 346.6 47.7 347.0 45.2 347.3 42.1 347.7 38.5 348.0 34.6 348.3 34.6 348.7 34.6 349.0 34.6 349.4 34.6 349.7 34.6 350.1 34.6 350.4 34.6 350.8 34.6 351.1 34.6 351.5 34.6 351.8 34.6 352.2 34.6 352.5 37.2 352.9 41.2 353.2 44.8 353.6 47.8 353.9 50 354.3 51.3 354.6 51.5 355.0 50.6 355.3 48.6 355.6 45.7 356.0 42.1 356.3 37.8 356.7 34.6 357.0 34.6 357.4 34.6 357.7 34.6 358.1 34.6 358.4 34.6 358.8 34.6 359.1 34.6 359.5 34.6 359.8 34.6 360.2 34.6 360.5 34.6 360.9 34.6 361.2 39.7 361.6 45 361.9 49.8 362.3 53.7 362.6 56.5 362.9 57.9 363.3 57.9 363.6 56.3 364.0 53.2 364.3 48.9 364.7 43.4 365.0 37.3 365.4 34.6 365.7 34.6 366.1 34.6 366.4 34.6 366.8 34.6 367.1 34.6 367.5 34.6 367.8 34.6 368.2 34.6 368.5 34.6 368.9 34.6 369.2 34.6 369.6 36.4 369.9 44.2 370.2 51.6 370.6 58 370.9 63.1 371.3 66.4 371.6 67.8 372.0 67 372.3 64 372.7 59.1 373.0 52.5 373.4 44.5 373.7 35.7 374.1 34.6 374.4 34.6 374.8 34.6 375.1 34.6 375.5 34.6 375.8 34.6 376.2 34.6 376.5 34.6 376.9 34.6 377.2 34.6 377.5 34.6 377.9 34.6 378.2 40.1 378.6 50.3 378.9 59.6 379.3 67.5 379.6 73.4 380.0 76.9 380.3 77.7 380.7 75.6 381.0 70.9 381.4 63.7 381.7 54.6 382.1 44 382.4 34.6 382.8 34.6 383.1 34.6 383.5 34.6 383.8 34.6 384.2 34.6 384.5 34.6 384.8 34.6 385.2 34.6 385.5 34.6 385.9 34.6 386.2 34.6 386.6 34.6 386.9 44.8 387.3 56.7 387.6 67.2 388.0 75.8 388.3 81.7 388.7 84.7 389.0 84.4 389.4 80.9 389.7 74.4 390.1 65.2 390.4 54 390.8 41.5 391.1 34.6 391.5 34.6 391.8 34.6 392.1 34.6 392.5 34.6 392.8 34.6 393.2 34.6 393.5 34.6 393.9 34.6 394.2 34.6 394.6 34.6 394.9 34.6 395.3 36.2 395.6 49.4 396.0 61.6 396.3 72.1 396.7 80.2 397.0 85.4 397.4 87.3 397.7 85.8 398.1 80.9 398.4 73.1 398.8 62.9 399.1 50.8 399.4 37.7 399.8 34.6 400.1 34.6 400.5 34.6 400.8 34.6 401.2 34.6 401.5 34.6 401.9 34.6 402.2 34.6 402.6 34.6 402.9 34.6 403.3 34.6 403.6 34.6 404.0 39.9 404.3 52.3 404.7 63.5 405.0 72.8 405.4 79.5 405.7 83.3 406.1 83.9 406.4 81.3 406.7 75.8 407.1 67.7 407.4 57.5 407.8 46 408.1 34.6 408.5 34.6 408.8 34.6 409.2 34.6 409.5 34.6 409.9 34.6 410.2 34.6 410.6 34.6 410.9 34.6 411.3 34.6 411.6 34.6 412.0 34.6 412.3 34.6 412.7 42.4 413.0 52.8 413.4 61.8 413.7 69 414.0 73.8 414.4 76 414.7 75.6 415.1 72.5 415.4 67.1 415.8 59.6 416.1 50.8 416.5 41.1 416.8 34.6 417.2 34.6 417.5 34.6 417.9 34.6 418.2 34.6 418.6 34.6 418.9 34.6 419.3 34.6 419.6 34.6 420.0 34.6 420.3 34.6 420.7 34.6 421.0 34.6 thin
pline 275.0 34.6 275.5 46.7 276.0 57.6 276.5 65.9 276.9 70.6 277.4 70.7 277.9 68.8 278.4 67 278.9 65.3 279.4 63.7 279.9 62.2 280.4 60.8 280.8 59.4 281.3 58.1 281.8 56.9 282.3 55.7 282.8 54.6 283.3 53.5 283.8 52.6 284.2 55.2 284.7 68 285.2 76.9 285.7 80.5 286.2 78.9 286.7 76.6 287.2 74.4 287.7 72.3 288.1 70.4 288.6 68.5 289.1 66.7 289.6 65 290.1 63.4 290.6 61.9 291.1 60.5 291.5 59.1 292.0 57.9 292.5 56.6 293.0 63.8 293.5 76.8 294.0 84.6 294.5 86.1 295.0 83.4 295.4 80.9 295.9 78.4 296.4 76.1 296.9 74 297.4 71.9 297.9 69.9 298.4 68.1 298.8 66.3 299.3 64.7 299.8 63.1 300.3 61.6 300.8 60.2 301.3 58.9 301.8 69.7 302.3 81 302.7 86.4 303.2 85.5 303.7 82.8 304.2 80.3 304.7 77.9 305.2 75.7 305.7 73.5 306.1 71.5 306.6 69.5 307.1 67.7 307.6 66 308.1 64.3 308.6 62.8 309.1 61.3 309.6 59.9 310.0 58.6 310.5 71 311.0 79.2 311.5 81.8 312.0 79.7 312.5 77.3 313.0 75.1 313.4 73 313.9 71 314.4 69.1 314.9 67.3 315.4 65.6 315.9 63.9 316.4 62.4 316.9 60.9 317.3 59.6 317.8 58.3 318.3 57 318.8 58 319.3 67.3 319.8 72.2 320.3 72.4 320.7 70.4 321.2 68.5 321.7 66.8 322.2 65.1 322.7 63.5 323.2 62 323.7 60.5 324.2 59.2 324.6 57.9 325.1 56.7 325.6 55.5 326.1 54.4 326.6 53.4 327.1 52.4 327.6 54.7 328.0 60.4 328.5 62.7 329.0 61.7 329.5 60.3 330.0 59 330.5 57.7 331.0 56.5 331.5 55.3 331.9 54.2 332.4 53.2 332.9 52.2 333.4 51.3 333.9 50.4 334.4 49.6 334.9 48.8 335.3 48.1 335.8 47.4 336.3 50.3 336.8 53.5 337.3 54.2 337.8 53.2 338.3 52.2 338.8 51.3 339.2 50.4 339.7 49.6 340.2 48.8 340.7 48.1 341.2 47.4 341.7 46.7 342.2 46.1 342.6 45.5 343.1 44.9 343.6 44.4 344.1 43.8 344.6 44.1 345.1 47.8 345.6 49.8 346.1 49.9 346.5 49.1 347.0 48.3 347.5 47.6 348.0 46.9 348.5 46.3 349.0 45.7 349.5 45.1 349.9 44.5 350.4 44 350.9 43.5 351.4 43.1 351.9 42.6 352.4 42.2 352.9 41.8 353.4 46.1 353.8 49.6 354.3 51.4 354.8 51.1 355.3 50.2 355.8 49.4 356.3 48.6 356.8 47.9 357.2 47.2 357.7 46.5 358.2 45.9 358.7 45.3 359.2 44.8 359.7 44.2 360.2 43.7 360.7 43.3 361.1 42.8 361.6 46 362.1 52.3 362.6 56.5 363.1 58.1 363.6 57.1 364.1 55.9 364.5 54.8 365.0 53.8 365.5 52.8 366.0 51.8 366.5 50.9 367.0 50.1 367.5 49.3 368.0 48.5 368.4 47.8 368.9 47.1 369.4 46.4 369.9 45.8 370.4 54.3 370.9 62.2 371.4 66.8 371.8 67.5 372.3 65.8 372.8 64.2 373.3 62.6 373.8 61.2 374.3 59.8 374.8 58.5 375.3 57.2 375.7 56 376.2 54.9 376.7 53.8 377.2 52.8 377.7 51.9 378.2 51 378.7 52.2 379.1 64.6 379.6 73.4 380.1 77.5 380.6 76.5 381.1 74.3 381.6 72.3 382.1 70.3 382.6 68.4 383.0 66.6 383.5 65 384.0 63.4 384.5 61.9 385.0 60.4 385.5 59.1 386.0 57.8 386.4 56.6 386.9 55.4 387.4 61.1 387.9 74.3 388.4 82.6 388.9 84.9 389.4 82.5 389.9 80 390.3 77.6 390.8 75.4 391.3 73.2 391.8 71.2 392.3 69.3 392.8 67.5 393.3 65.8 393.7 64.1 394.2 62.6 394.7 61.1 395.2 59.7 395.7 58.4 396.2 68.2 396.7 80.2 397.2 86.6 397.6 86.3 398.1 83.6 398.6 81.1 399.1 78.6 399.6 76.3 400.1 74.1 400.6 72.1 401.0 70.1 401.5 68.2 402.0 66.5 402.5 64.8 403.0 63.2 403.5 61.7 404.0 60.3 404.5 59 404.9 71.1 405.4 80.5 405.9 84 406.4 82.1 406.9 79.6 407.4 77.2 407.9 75 408.3 72.9 408.8 70.9 409.3 69 409.8 67.2 410.3 65.5 410.8 63.9 411.3 62.3 411.8 60.9 412.2 59.5 412.7 58.2 413.2 58.4 413.7 69 414.2 75 414.7 75.9 415.2 73.7 415.6 71.7 416.1 69.7 416.6 67.9 417.1 66.2 417.6 64.5 418.1 62.9 418.6 61.5 419.1 60 419.5 58.7 420.0 57.5 420.5 56.3 421.0 55.1 red thick
text 350 16 "output follows the peaks" center size=7.2
text 350 7 "(small ripple at fc)" center size=7.2
:::

- The diode conducts on the positive half-cycles and charges C_{1} quickly to the peak of the carrier.
- Between the peaks the diode is off and C_{1} discharges slowly through R_{1}. So the voltage across C_{1} follows the **envelope**, with a small ripple at f_{c}.
- C_{2} blocks the dc part (which comes from the carrier) and passes the message to the audio amplifier. The dc part is used for automatic gain control.

**Choice of the time constant R_{1}C_{1}**

- Too small: C_{1} discharges too much between carrier peaks and the ripple is large.
- Too large: the voltage cannot follow a falling envelope. This is **diagonal distortion**.

**1/f_{c} ≪ R_{1}C_{1} ≤ √(1 − m²)/(2πf_{m}m)**

**Example:** m = 0.6, f_{m} = 5 kHz, R_{1} = 10 kΩ. Largest C_{1} = 0.8/(0.6 × 2π × 5000 × 10⁴) = 4.24 × 10^{−9} F = **4.24 nF**.

## Lattice (Balanced) Modulator :: What is a balanced modulator? With a neat circuit diagram, explain the operation of the lattice modulator and show that the carrier is suppressed. [8 marks]

A **balanced modulator** produces a double sideband suppressed carrier (DSB-SC) signal. Its output has the sum and difference frequencies f_{c} + f_{m} and f_{c} − f_{m}, but the carrier is cancelled (balanced out). It is the first step in generating SSB.

The **lattice modulator**, or diode ring modulator, has two transformers T_{1} and T_{2} with centre-tapped windings and four matched diodes connected as a bridge.

:::fig Lattice modulator
type: draw
size: 460 147
circle 40 125.6 2 fill=white
circle 40 65.6 2 fill=white
text 34 93 "message" right size=7.2
line 42 125.6 66 125.6 navy
line 42 65.6 66 65.6 navy
pline 66 65.6 66 73.6 66 73.6 69.4 74.3 72 76.4 72.9 79.1 72 81.8 69.4 83.9 66 84.6 66 84.6 69.4 85.3 72 87.4 72.9 90.1 72 92.8 69.4 94.9 66 95.6 66 95.6 69.4 96.3 72 98.4 72.9 101.1 72 103.8 69.4 105.9 66 106.6 66 106.6 69.4 107.3 72 109.4 72.9 112.1 72 114.8 69.4 116.9 66 117.6 66 125.6
line 74.8 75.6 74.8 115.6 thin
line 77.2 75.6 77.2 115.6 thin
pline 86 65.6 86 73.6 86 73.6 82.6 74.3 80 76.4 79.1 79.1 80 81.8 82.6 83.9 86 84.6 86 84.6 82.6 85.3 80 87.4 79.1 90.1 80 92.8 82.6 94.9 86 95.6 86 95.6 82.6 96.3 80 98.4 79.1 101.1 80 103.8 82.6 105.9 86 106.6 86 106.6 82.6 107.3 80 109.4 79.1 112.1 80 114.8 82.6 116.9 86 117.6 86 125.6
text 76 135 "T1" center bold size=7.4
line 86 125.6 150 125.6 navy
line 86 65.6 150 65.6 navy
pline 150 125.6 220 125.6
poly 220 120.6 220 130.6 230 125.6 navy fill=pink
pline 230 120.6 230 130.6 thick
pline 230 125.6 300 125.6
text 225 134 "D1" center bold size=7.2
pline 150 65.6 220 65.6
poly 220 60.6 220 70.6 230 65.6 navy fill=pink
pline 230 60.6 230 70.6 thick
pline 230 65.6 300 65.6
text 225 52 "D2" center bold size=7.2
pline 300 125.6 271.6 114.3
poly 269.8 118.9 273.5 109.6 262.4 110.5 navy fill=pink
pline 260.5 115.2 264.2 105.9 thick
pline 262.4 110.5 150 65.6
text 271.5 98.7 "D3" center bold size=7.2
pline 300 65.6 271.6 76.9
poly 273.5 81.6 269.8 72.3 262.4 80.7 navy fill=pink
pline 264.2 85.3 260.5 76 thick
pline 262.4 80.7 150 125.6
text 271.5 87.3 "D4" center bold size=7.2
dot 150 125.6
dot 150 65.6
dot 300 125.6
dot 300 65.6
line 300 125.6 364 125.6 navy
line 300 65.6 364 65.6 navy
pline 364 65.6 364 73.6 364 73.6 367.4 74.3 370 76.4 370.9 79.1 370 81.8 367.4 83.9 364 84.6 364 84.6 367.4 85.3 370 87.4 370.9 90.1 370 92.8 367.4 94.9 364 95.6 364 95.6 367.4 96.3 370 98.4 370.9 101.1 370 103.8 367.4 105.9 364 106.6 364 106.6 367.4 107.3 370 109.4 370.9 112.1 370 114.8 367.4 116.9 364 117.6 364 125.6
line 372.8 75.6 372.8 115.6 thin
line 375.2 75.6 375.2 115.6 thin
pline 384 65.6 384 73.6 384 73.6 380.6 74.3 378 76.4 377.1 79.1 378 81.8 380.6 83.9 384 84.6 384 84.6 380.6 85.3 378 87.4 377.1 90.1 378 92.8 380.6 94.9 384 95.6 384 95.6 380.6 96.3 378 98.4 377.1 101.1 378 103.8 380.6 105.9 384 106.6 384 106.6 380.6 107.3 378 109.4 377.1 112.1 378 114.8 380.6 116.9 384 117.6 384 125.6
text 374 135 "T2" center bold size=7.4
line 384 125.6 408 125.6 navy
line 384 65.6 408 65.6 navy
circle 410 125.6 2 fill=white
circle 410 65.6 2 fill=white
text 416 98 "DSB-SC" left size=7.2
text 416 89 "output" left size=7.2
line 86 95.6 116 95.6 navy
line 116 95.6 116 27.6 navy
line 364 95.6 334 95.6 navy
line 334 95.6 334 27.6 navy
line 116 27.6 214 27.6 navy
line 236 27.6 334 27.6 navy
circle 225 27.6 11 thin fill=cream
pline 218.0 27.6 218.7 28.8 219.4 30 220.1 30.8 220.8 31.4 221.5 31.6 222.2 31.4 222.9 30.8 223.6 30 224.3 28.8 225.0 27.6 225.7 26.4 226.4 25.2 227.1 24.4 227.8 23.8 228.5 23.6 229.2 23.8 229.9 24.4 230.6 25.2 231.3 26.4 232.0 27.6 navy
dot 86 95.6
dot 364 95.6
text 225 7 "carrier oscillator" center size=7.2
:::

The message is applied to the primary of T_{1}. The carrier is applied between the centre taps of T_{1} and T_{2}. The output is taken from the secondary of T_{2}. The carrier is much larger than the message (about 6 to 8 times), so **the carrier alone switches the diodes on and off**.

**Carrier only (no message)**

- On one half-cycle D_{1} and D_{2} conduct. The carrier current divides equally in the two halves of the T_{2} primary and flows in **opposite directions**. The magnetic fields cancel, so nothing is induced in the secondary.
- On the other half-cycle D_{3} and D_{4} conduct and the currents cancel in the same way. So **the carrier is suppressed**.

**With the message applied**

- When **D_{1} and D_{2} are on**, they connect the secondary of T_{1} straight to the primary of T_{2}. The message goes to the output with its own polarity.
- When **D_{3} and D_{4} are on**, the connections are crossed over. The message goes to the output with its **polarity reversed**.

So the message is multiplied by +1 and −1 alternately at the carrier frequency.

:::fig Waveforms of the lattice modulator
type: draw
size: 460 143
arrow 110 122 400 122 thin
text 405 119.4 "t" left italic size=7
pline 110.0 122 112.2 123.6 114.5 125.1 116.8 126.6 119.0 128.1 121.2 129.5 123.5 130.8 125.8 132 128.0 133.1 130.2 134.1 132.5 135 134.8 135.7 137.0 136.3 139.2 136.7 141.5 136.9 143.8 137 146.0 136.9 148.2 136.7 150.5 136.3 152.8 135.7 155.0 135 157.2 134.1 159.5 133.1 161.8 132 164.0 130.8 166.2 129.5 168.5 128.1 170.8 126.6 173.0 125.1 175.2 123.6 177.5 122 179.8 120.4 182.0 118.9 184.2 117.4 186.5 115.9 188.8 114.5 191.0 113.2 193.2 112 195.5 110.9 197.8 109.9 200.0 109 202.2 108.3 204.5 107.7 206.8 107.3 209.0 107.1 211.2 107 213.5 107.1 215.8 107.3 218.0 107.7 220.2 108.3 222.5 109 224.8 109.9 227.0 110.9 229.2 112 231.5 113.2 233.8 114.5 236.0 115.9 238.2 117.4 240.5 118.9 242.8 120.4 245.0 122 247.2 123.6 249.5 125.1 251.8 126.6 254.0 128.1 256.2 129.5 258.5 130.8 260.8 132 263.0 133.1 265.2 134.1 267.5 135 269.8 135.7 272.0 136.3 274.2 136.7 276.5 136.9 278.8 137 281.0 136.9 283.2 136.7 285.5 136.3 287.8 135.7 290.0 135 292.2 134.1 294.5 133.1 296.8 132 299.0 130.8 301.2 129.5 303.5 128.1 305.8 126.6 308.0 125.1 310.2 123.6 312.5 122 314.8 120.4 317.0 118.9 319.2 117.4 321.5 115.9 323.8 114.5 326.0 113.2 328.2 112 330.5 110.9 332.8 109.9 335.0 109 337.2 108.3 339.5 107.7 341.8 107.3 344.0 107.1 346.2 107 348.5 107.1 350.8 107.3 353.0 107.7 355.2 108.3 357.5 109 359.8 109.9 362.0 110.9 364.2 112 366.5 113.2 368.8 114.5 371.0 115.9 373.2 117.4 375.5 118.9 377.8 120.4 380.0 122 red thick
text 100 119.4 "message" right size=7.2
arrow 110 77 400 77 thin
text 405 74.4 "t" left italic size=7
pline 110.0 90 110.3 90 110.6 90 110.8 90 111.1 90 111.4 90 111.7 90 112.0 90 112.2 90 112.5 90 112.8 90 113.1 90 113.4 90 113.7 90 113.9 90 114.2 90 114.5 90 114.8 90 115.1 90 115.3 90 115.6 90 115.9 90 116.2 90 116.5 90 116.8 90 117.0 90 117.3 90 117.6 90 117.9 90 118.2 90 118.4 90 118.7 90 119.0 90 119.3 90 119.6 90 119.8 90 120.1 90 120.4 90 120.7 90 121.0 90 121.2 90 121.5 64 121.8 64 122.1 64 122.4 64 122.7 64 122.9 64 123.2 64 123.5 64 123.8 64 124.1 64 124.3 64 124.6 64 124.9 64 125.2 64 125.5 64 125.8 64 126.0 64 126.3 64 126.6 64 126.9 64 127.2 64 127.4 64 127.7 64 128.0 64 128.3 64 128.6 64 128.8 64 129.1 64 129.4 64 129.7 64 130.0 64 130.2 64 130.5 64 130.8 64 131.1 64 131.4 64 131.7 64 131.9 64 132.2 64 132.5 64 132.8 90 133.1 90 133.3 90 133.6 90 133.9 90 134.2 90 134.5 90 134.8 90 135.0 90 135.3 90 135.6 90 135.9 90 136.2 90 136.4 90 136.7 90 137.0 90 137.3 90 137.6 90 137.8 90 138.1 90 138.4 90 138.7 90 139.0 90 139.2 90 139.5 90 139.8 90 140.1 90 140.4 90 140.7 90 140.9 90 141.2 90 141.5 90 141.8 90 142.1 90 142.3 90 142.6 90 142.9 90 143.2 90 143.5 90 143.8 90 144.0 64 144.3 64 144.6 64 144.9 64 145.2 64 145.4 64 145.7 64 146.0 64 146.3 64 146.6 64 146.8 64 147.1 64 147.4 64 147.7 64 148.0 64 148.2 64 148.5 64 148.8 64 149.1 64 149.4 64 149.7 64 149.9 64 150.2 64 150.5 64 150.8 64 151.1 64 151.3 64 151.6 64 151.9 64 152.2 64 152.5 64 152.8 64 153.0 64 153.3 64 153.6 64 153.9 64 154.2 64 154.4 64 154.7 64 155.0 64 155.3 90 155.6 90 155.8 90 156.1 90 156.4 90 156.7 90 157.0 90 157.2 90 157.5 90 157.8 90 158.1 90 158.4 90 158.7 90 158.9 90 159.2 90 159.5 90 159.8 90 160.1 90 160.3 90 160.6 90 160.9 90 161.2 90 161.5 90 161.8 90 162.0 90 162.3 90 162.6 90 162.9 90 163.2 90 163.4 90 163.7 90 164.0 90 164.3 90 164.6 90 164.8 90 165.1 90 165.4 90 165.7 90 166.0 90 166.2 90 166.5 64 166.8 64 167.1 64 167.4 64 167.7 64 167.9 64 168.2 64 168.5 64 168.8 64 169.1 64 169.3 64 169.6 64 169.9 64 170.2 64 170.5 64 170.8 64 171.0 64 171.3 64 171.6 64 171.9 64 172.2 64 172.4 64 172.7 64 173.0 64 173.3 64 173.6 64 173.8 64 174.1 64 174.4 64 174.7 64 175.0 64 175.2 64 175.5 64 175.8 64 176.1 64 176.4 64 176.7 64 176.9 64 177.2 64 177.5 64 177.8 90 178.1 90 178.3 90 178.6 90 178.9 90 179.2 90 179.5 90 179.8 90 180.0 90 180.3 90 180.6 90 180.9 90 181.2 90 181.4 90 181.7 90 182.0 90 182.3 90 182.6 90 182.8 90 183.1 90 183.4 90 183.7 90 184.0 90 184.2 90 184.5 90 184.8 90 185.1 90 185.4 90 185.7 90 185.9 90 186.2 90 186.5 90 186.8 90 187.1 90 187.3 90 187.6 90 187.9 90 188.2 90 188.5 90 188.8 90 189.0 64 189.3 64 189.6 64 189.9 64 190.2 64 190.4 64 190.7 64 191.0 64 191.3 64 191.6 64 191.8 64 192.1 64 192.4 64 192.7 64 193.0 64 193.2 64 193.5 64 193.8 64 194.1 64 194.4 64 194.7 64 194.9 64 195.2 64 195.5 64 195.8 64 196.1 64 196.3 64 196.6 64 196.9 64 197.2 64 197.5 64 197.8 64 198.0 64 198.3 64 198.6 64 198.9 64 199.2 64 199.4 64 199.7 64 200.0 64 200.3 90 200.6 90 200.8 90 201.1 90 201.4 90 201.7 90 202.0 90 202.2 90 202.5 90 202.8 90 203.1 90 203.4 90 203.7 90 203.9 90 204.2 90 204.5 90 204.8 90 205.1 90 205.3 90 205.6 90 205.9 90 206.2 90 206.5 90 206.8 90 207.0 90 207.3 90 207.6 90 207.9 90 208.2 90 208.4 90 208.7 90 209.0 90 209.3 90 209.6 90 209.8 90 210.1 90 210.4 90 210.7 90 211.0 90 211.2 90 211.5 64 211.8 64 212.1 64 212.4 64 212.7 64 212.9 64 213.2 64 213.5 64 213.8 64 214.1 64 214.3 64 214.6 64 214.9 64 215.2 64 215.5 64 215.8 64 216.0 64 216.3 64 216.6 64 216.9 64 217.2 64 217.4 64 217.7 64 218.0 64 218.3 64 218.6 64 218.8 64 219.1 64 219.4 64 219.7 64 220.0 64 220.2 64 220.5 64 220.8 64 221.1 64 221.4 64 221.7 64 221.9 64 222.2 64 222.5 64 222.8 90 223.1 90 223.3 90 223.6 90 223.9 90 224.2 90 224.5 90 224.8 90 225.0 90 225.3 90 225.6 90 225.9 90 226.2 90 226.4 90 226.7 90 227.0 90 227.3 90 227.6 90 227.8 90 228.1 90 228.4 90 228.7 90 229.0 90 229.2 90 229.5 90 229.8 90 230.1 90 230.4 90 230.7 90 230.9 90 231.2 90 231.5 90 231.8 90 232.1 90 232.3 90 232.6 90 232.9 90 233.2 90 233.5 90 233.8 90 234.0 64 234.3 64 234.6 64 234.9 64 235.2 64 235.4 64 235.7 64 236.0 64 236.3 64 236.6 64 236.8 64 237.1 64 237.4 64 237.7 64 238.0 64 238.2 64 238.5 64 238.8 64 239.1 64 239.4 64 239.7 64 239.9 64 240.2 64 240.5 64 240.8 64 241.1 64 241.3 64 241.6 64 241.9 64 242.2 64 242.5 64 242.8 64 243.0 64 243.3 64 243.6 64 243.9 64 244.2 64 244.4 64 244.7 64 245.0 64 245.3 90 245.6 90 245.8 90 246.1 90 246.4 90 246.7 90 247.0 90 247.2 90 247.5 90 247.8 90 248.1 90 248.4 90 248.7 90 248.9 90 249.2 90 249.5 90 249.8 90 250.1 90 250.3 90 250.6 90 250.9 90 251.2 90 251.5 90 251.8 90 252.0 90 252.3 90 252.6 90 252.9 90 253.2 90 253.4 90 253.7 90 254.0 90 254.3 90 254.6 90 254.8 90 255.1 90 255.4 90 255.7 90 256.0 90 256.2 90 256.5 64 256.8 64 257.1 64 257.4 64 257.7 64 257.9 64 258.2 64 258.5 64 258.8 64 259.1 64 259.3 64 259.6 64 259.9 64 260.2 64 260.5 64 260.8 64 261.0 64 261.3 64 261.6 64 261.9 64 262.2 64 262.4 64 262.7 64 263.0 64 263.3 64 263.6 64 263.8 64 264.1 64 264.4 64 264.7 64 265.0 64 265.2 64 265.5 64 265.8 64 266.1 64 266.4 64 266.7 64 266.9 64 267.2 64 267.5 64 267.8 90 268.1 90 268.3 90 268.6 90 268.9 90 269.2 90 269.5 90 269.8 90 270.0 90 270.3 90 270.6 90 270.9 90 271.2 90 271.4 90 271.7 90 272.0 90 272.3 90 272.6 90 272.8 90 273.1 90 273.4 90 273.7 90 274.0 90 274.2 90 274.5 90 274.8 90 275.1 90 275.4 90 275.7 90 275.9 90 276.2 90 276.5 90 276.8 90 277.1 90 277.3 90 277.6 90 277.9 90 278.2 90 278.5 90 278.8 90 279.0 64 279.3 64 279.6 64 279.9 64 280.2 64 280.4 64 280.7 64 281.0 64 281.3 64 281.6 64 281.8 64 282.1 64 282.4 64 282.7 64 283.0 64 283.2 64 283.5 64 283.8 64 284.1 64 284.4 64 284.7 64 284.9 64 285.2 64 285.5 64 285.8 64 286.1 64 286.3 64 286.6 64 286.9 64 287.2 64 287.5 64 287.8 64 288.0 64 288.3 64 288.6 64 288.9 64 289.2 64 289.4 64 289.7 64 290.0 64 290.3 90 290.6 90 290.8 90 291.1 90 291.4 90 291.7 90 292.0 90 292.2 90 292.5 90 292.8 90 293.1 90 293.4 90 293.7 90 293.9 90 294.2 90 294.5 90 294.8 90 295.1 90 295.3 90 295.6 90 295.9 90 296.2 90 296.5 90 296.8 90 297.0 90 297.3 90 297.6 90 297.9 90 298.2 90 298.4 90 298.7 90 299.0 90 299.3 90 299.6 90 299.8 90 300.1 90 300.4 90 300.7 90 301.0 90 301.2 64 301.5 64 301.8 64 302.1 64 302.4 64 302.7 64 302.9 64 303.2 64 303.5 64 303.8 64 304.1 64 304.3 64 304.6 64 304.9 64 305.2 64 305.5 64 305.8 64 306.0 64 306.3 64 306.6 64 306.9 64 307.2 64 307.4 64 307.7 64 308.0 64 308.3 64 308.6 64 308.8 64 309.1 64 309.4 64 309.7 64 310.0 64 310.2 64 310.5 64 310.8 64 311.1 64 311.4 64 311.7 64 311.9 64 312.2 64 312.5 64 312.8 90 313.1 90 313.3 90 313.6 90 313.9 90 314.2 90 314.5 90 314.8 90 315.0 90 315.3 90 315.6 90 315.9 90 316.2 90 316.4 90 316.7 90 317.0 90 317.3 90 317.6 90 317.8 90 318.1 90 318.4 90 318.7 90 319.0 90 319.2 90 319.5 90 319.8 90 320.1 90 320.4 90 320.7 90 320.9 90 321.2 90 321.5 90 321.8 90 322.1 90 322.3 90 322.6 90 322.9 90 323.2 90 323.5 90 323.8 90 324.0 64 324.3 64 324.6 64 324.9 64 325.2 64 325.4 64 325.7 64 326.0 64 326.3 64 326.6 64 326.8 64 327.1 64 327.4 64 327.7 64 328.0 64 328.2 64 328.5 64 328.8 64 329.1 64 329.4 64 329.7 64 329.9 64 330.2 64 330.5 64 330.8 64 331.1 64 331.3 64 331.6 64 331.9 64 332.2 64 332.5 64 332.8 64 333.0 64 333.3 64 333.6 64 333.9 64 334.2 64 334.4 64 334.7 64 335.0 64 335.3 90 335.6 90 335.8 90 336.1 90 336.4 90 336.7 90 337.0 90 337.2 90 337.5 90 337.8 90 338.1 90 338.4 90 338.7 90 338.9 90 339.2 90 339.5 90 339.8 90 340.1 90 340.3 90 340.6 90 340.9 90 341.2 90 341.5 90 341.8 90 342.0 90 342.3 90 342.6 90 342.9 90 343.2 90 343.4 90 343.7 90 344.0 90 344.3 90 344.6 90 344.8 90 345.1 90 345.4 90 345.7 90 346.0 90 346.2 64 346.5 64 346.8 64 347.1 64 347.4 64 347.7 64 347.9 64 348.2 64 348.5 64 348.8 64 349.1 64 349.3 64 349.6 64 349.9 64 350.2 64 350.5 64 350.8 64 351.0 64 351.3 64 351.6 64 351.9 64 352.2 64 352.4 64 352.7 64 353.0 64 353.3 64 353.6 64 353.8 64 354.1 64 354.4 64 354.7 64 355.0 64 355.2 64 355.5 64 355.8 64 356.1 64 356.4 64 356.7 64 356.9 64 357.2 64 357.5 64 357.8 90 358.1 90 358.3 90 358.6 90 358.9 90 359.2 90 359.5 90 359.8 90 360.0 90 360.3 90 360.6 90 360.9 90 361.2 90 361.4 90 361.7 90 362.0 90 362.3 90 362.6 90 362.8 90 363.1 90 363.4 90 363.7 90 364.0 90 364.2 90 364.5 90 364.8 90 365.1 90 365.4 90 365.7 90 365.9 90 366.2 90 366.5 90 366.8 90 367.1 90 367.3 90 367.6 90 367.9 90 368.2 90 368.5 90 368.8 90 369.0 64 369.3 64 369.6 64 369.9 64 370.2 64 370.4 64 370.7 64 371.0 64 371.3 64 371.6 64 371.8 64 372.1 64 372.4 64 372.7 64 373.0 64 373.2 64 373.5 64 373.8 64 374.1 64 374.4 64 374.7 64 374.9 64 375.2 64 375.5 64 375.8 64 376.1 64 376.3 64 376.6 64 376.9 64 377.2 64 377.5 64 377.8 64 378.0 64 378.3 64 378.6 64 378.9 64 379.2 64 379.4 64 379.7 64 380.0 64 navy
text 100 74.4 "carrier switching" right size=7.2
arrow 110 27 400 27 thin
text 405 24.4 "t" left italic size=7
pline 110.0 27 110.3 27.3 110.6 27.5 110.8 27.8 111.1 28 111.4 28.3 111.7 28.6 112.0 28.8 112.2 29.1 112.5 29.4 112.8 29.6 113.1 29.9 113.4 30.1 113.7 30.4 113.9 30.6 114.2 30.9 114.5 31.2 114.8 31.4 115.1 31.7 115.3 31.9 115.6 32.2 115.9 32.4 116.2 32.7 116.5 32.9 116.8 33.2 117.0 33.4 117.3 33.7 117.6 33.9 117.9 34.2 118.2 34.4 118.4 34.7 118.7 34.9 119.0 35.1 119.3 35.4 119.6 35.6 119.8 35.8 120.1 36.1 120.4 36.3 120.7 36.5 121.0 36.8 121.2 37 121.5 16.8 121.8 16.6 122.1 16.3 122.4 16.1 122.7 15.9 122.9 15.7 123.2 15.5 123.5 15.2 123.8 15 124.1 14.8 124.3 14.6 124.6 14.4 124.9 14.2 125.2 14 125.5 13.8 125.8 13.6 126.0 13.4 126.3 13.2 126.6 13 126.9 12.9 127.2 12.7 127.4 12.5 127.7 12.3 128.0 12.1 128.3 12 128.6 11.8 128.8 11.6 129.1 11.5 129.4 11.3 129.7 11.1 130.0 11 130.2 10.8 130.5 10.7 130.8 10.5 131.1 10.4 131.4 10.2 131.7 10.1 131.9 9.9 132.2 9.8 132.5 9.7 132.8 44.4 133.1 44.6 133.3 44.7 133.6 44.8 133.9 44.9 134.2 45.1 134.5 45.2 134.8 45.3 135.0 45.4 135.3 45.5 135.6 45.6 135.9 45.7 136.2 45.8 136.4 45.9 136.7 45.9 137.0 46 137.3 46.1 137.6 46.2 137.8 46.2 138.1 46.3 138.4 46.4 138.7 46.4 139.0 46.5 139.2 46.6 139.5 46.6 139.8 46.7 140.1 46.7 140.4 46.8 140.7 46.8 140.9 46.8 141.2 46.9 141.5 46.9 141.8 46.9 142.1 46.9 142.3 47 142.6 47 142.9 47 143.2 47 143.5 47 143.8 47 144.0 7 144.3 7 144.6 7 144.9 7 145.2 7 145.4 7.1 145.7 7.1 146.0 7.1 146.3 7.1 146.6 7.2 146.8 7.2 147.1 7.2 147.4 7.3 147.7 7.3 148.0 7.4 148.2 7.4 148.5 7.5 148.8 7.6 149.1 7.6 149.4 7.7 149.7 7.8 149.9 7.8 150.2 7.9 150.5 8 150.8 8.1 151.1 8.1 151.3 8.2 151.6 8.3 151.9 8.4 152.2 8.5 152.5 8.6 152.8 8.7 153.0 8.8 153.3 8.9 153.6 9.1 153.9 9.2 154.2 9.3 154.4 9.4 154.7 9.6 155.0 9.7 155.3 44.2 155.6 44.1 155.8 43.9 156.1 43.8 156.4 43.6 156.7 43.5 157.0 43.3 157.2 43.2 157.5 43 157.8 42.9 158.1 42.7 158.4 42.5 158.7 42.4 158.9 42.2 159.2 42 159.5 41.9 159.8 41.7 160.1 41.5 160.3 41.3 160.6 41.1 160.9 41 161.2 40.8 161.5 40.6 161.8 40.4 162.0 40.2 162.3 40 162.6 39.8 162.9 39.6 163.2 39.4 163.4 39.2 163.7 39 164.0 38.8 164.3 38.5 164.6 38.3 164.8 38.1 165.1 37.9 165.4 37.7 165.7 37.4 166.0 37.2 166.2 37 166.5 17.2 166.8 17.5 167.1 17.7 167.4 17.9 167.7 18.2 167.9 18.4 168.2 18.6 168.5 18.9 168.8 19.1 169.1 19.3 169.3 19.6 169.6 19.8 169.9 20.1 170.2 20.3 170.5 20.6 170.8 20.8 171.0 21.1 171.3 21.3 171.6 21.6 171.9 21.8 172.2 22.1 172.4 22.3 172.7 22.6 173.0 22.8 173.3 23.1 173.6 23.4 173.8 23.6 174.1 23.9 174.4 24.1 174.7 24.4 175.0 24.6 175.2 24.9 175.5 25.2 175.8 25.4 176.1 25.7 176.4 26 176.7 26.2 176.9 26.5 177.2 26.7 177.5 27 177.8 26.7 178.1 26.5 178.3 26.2 178.6 26 178.9 25.7 179.2 25.4 179.5 25.2 179.8 24.9 180.0 24.6 180.3 24.4 180.6 24.1 180.9 23.9 181.2 23.6 181.4 23.4 181.7 23.1 182.0 22.8 182.3 22.6 182.6 22.3 182.8 22.1 183.1 21.8 183.4 21.6 183.7 21.3 184.0 21.1 184.2 20.8 184.5 20.6 184.8 20.3 185.1 20.1 185.4 19.8 185.7 19.6 185.9 19.3 186.2 19.1 186.5 18.9 186.8 18.6 187.1 18.4 187.3 18.2 187.6 17.9 187.9 17.7 188.2 17.5 188.5 17.2 188.8 17 189.0 37.2 189.3 37.4 189.6 37.7 189.9 37.9 190.2 38.1 190.4 38.3 190.7 38.5 191.0 38.8 191.3 39 191.6 39.2 191.8 39.4 192.1 39.6 192.4 39.8 192.7 40 193.0 40.2 193.2 40.4 193.5 40.6 193.8 40.8 194.1 41 194.4 41.1 194.7 41.3 194.9 41.5 195.2 41.7 195.5 41.9 195.8 42 196.1 42.2 196.3 42.4 196.6 42.5 196.9 42.7 197.2 42.9 197.5 43 197.8 43.2 198.0 43.3 198.3 43.5 198.6 43.6 198.9 43.8 199.2 43.9 199.4 44.1 199.7 44.2 200.0 44.3 200.3 9.6 200.6 9.4 200.8 9.3 201.1 9.2 201.4 9.1 201.7 8.9 202.0 8.8 202.2 8.7 202.5 8.6 202.8 8.5 203.1 8.4 203.4 8.3 203.7 8.2 203.9 8.1 204.2 8.1 204.5 8 204.8 7.9 205.1 7.8 205.3 7.8 205.6 7.7 205.9 7.6 206.2 7.6 206.5 7.5 206.8 7.4 207.0 7.4 207.3 7.3 207.6 7.3 207.9 7.2 208.2 7.2 208.4 7.2 208.7 7.1 209.0 7.1 209.3 7.1 209.6 7.1 209.8 7 210.1 7 210.4 7 210.7 7 211.0 7 211.2 7 211.5 47 211.8 47 212.1 47 212.4 47 212.7 47 212.9 46.9 213.2 46.9 213.5 46.9 213.8 46.9 214.1 46.8 214.3 46.8 214.6 46.8 214.9 46.7 215.2 46.7 215.5 46.6 215.8 46.6 216.0 46.5 216.3 46.4 216.6 46.4 216.9 46.3 217.2 46.2 217.4 46.2 217.7 46.1 218.0 46 218.3 45.9 218.6 45.9 218.8 45.8 219.1 45.7 219.4 45.6 219.7 45.5 220.0 45.4 220.2 45.3 220.5 45.2 220.8 45.1 221.1 44.9 221.4 44.8 221.7 44.7 221.9 44.6 222.2 44.4 222.5 44.3 222.8 9.8 223.1 9.9 223.3 10.1 223.6 10.2 223.9 10.4 224.2 10.5 224.5 10.7 224.8 10.8 225.0 11 225.3 11.1 225.6 11.3 225.9 11.5 226.2 11.6 226.4 11.8 226.7 12 227.0 12.1 227.3 12.3 227.6 12.5 227.8 12.7 228.1 12.9 228.4 13 228.7 13.2 229.0 13.4 229.2 13.6 229.5 13.8 229.8 14 230.1 14.2 230.4 14.4 230.7 14.6 230.9 14.8 231.2 15 231.5 15.2 231.8 15.5 232.1 15.7 232.3 15.9 232.6 16.1 232.9 16.3 233.2 16.6 233.5 16.8 233.8 17 234.0 36.8 234.3 36.5 234.6 36.3 234.9 36.1 235.2 35.8 235.4 35.6 235.7 35.4 236.0 35.1 236.3 34.9 236.6 34.7 236.8 34.4 237.1 34.2 237.4 33.9 237.7 33.7 238.0 33.4 238.2 33.2 238.5 32.9 238.8 32.7 239.1 32.4 239.4 32.2 239.7 31.9 239.9 31.7 240.2 31.4 240.5 31.2 240.8 30.9 241.1 30.6 241.3 30.4 241.6 30.1 241.9 29.9 242.2 29.6 242.5 29.4 242.8 29.1 243.0 28.8 243.3 28.6 243.6 28.3 243.9 28 244.2 27.8 244.4 27.5 244.7 27.3 245.0 27 245.3 27.3 245.6 27.5 245.8 27.8 246.1 28 246.4 28.3 246.7 28.6 247.0 28.8 247.2 29.1 247.5 29.4 247.8 29.6 248.1 29.9 248.4 30.1 248.7 30.4 248.9 30.6 249.2 30.9 249.5 31.2 249.8 31.4 250.1 31.7 250.3 31.9 250.6 32.2 250.9 32.4 251.2 32.7 251.5 32.9 251.8 33.2 252.0 33.4 252.3 33.7 252.6 33.9 252.9 34.2 253.2 34.4 253.4 34.7 253.7 34.9 254.0 35.1 254.3 35.4 254.6 35.6 254.8 35.8 255.1 36.1 255.4 36.3 255.7 36.5 256.0 36.8 256.2 37 256.5 16.8 256.8 16.6 257.1 16.3 257.4 16.1 257.7 15.9 257.9 15.7 258.2 15.5 258.5 15.2 258.8 15 259.1 14.8 259.3 14.6 259.6 14.4 259.9 14.2 260.2 14 260.5 13.8 260.8 13.6 261.0 13.4 261.3 13.2 261.6 13 261.9 12.9 262.2 12.7 262.4 12.5 262.7 12.3 263.0 12.1 263.3 12 263.6 11.8 263.8 11.6 264.1 11.5 264.4 11.3 264.7 11.1 265.0 11 265.2 10.8 265.5 10.7 265.8 10.5 266.1 10.4 266.4 10.2 266.7 10.1 266.9 9.9 267.2 9.8 267.5 9.7 267.8 44.4 268.1 44.6 268.3 44.7 268.6 44.8 268.9 44.9 269.2 45.1 269.5 45.2 269.8 45.3 270.0 45.4 270.3 45.5 270.6 45.6 270.9 45.7 271.2 45.8 271.4 45.9 271.7 45.9 272.0 46 272.3 46.1 272.6 46.2 272.8 46.2 273.1 46.3 273.4 46.4 273.7 46.4 274.0 46.5 274.2 46.6 274.5 46.6 274.8 46.7 275.1 46.7 275.4 46.8 275.7 46.8 275.9 46.8 276.2 46.9 276.5 46.9 276.8 46.9 277.1 46.9 277.3 47 277.6 47 277.9 47 278.2 47 278.5 47 278.8 47 279.0 7 279.3 7 279.6 7 279.9 7 280.2 7 280.4 7.1 280.7 7.1 281.0 7.1 281.3 7.1 281.6 7.2 281.8 7.2 282.1 7.2 282.4 7.3 282.7 7.3 283.0 7.4 283.2 7.4 283.5 7.5 283.8 7.6 284.1 7.6 284.4 7.7 284.7 7.8 284.9 7.8 285.2 7.9 285.5 8 285.8 8.1 286.1 8.1 286.3 8.2 286.6 8.3 286.9 8.4 287.2 8.5 287.5 8.6 287.8 8.7 288.0 8.8 288.3 8.9 288.6 9.1 288.9 9.2 289.2 9.3 289.4 9.4 289.7 9.6 290.0 9.7 290.3 44.2 290.6 44.1 290.8 43.9 291.1 43.8 291.4 43.6 291.7 43.5 292.0 43.3 292.2 43.2 292.5 43 292.8 42.9 293.1 42.7 293.4 42.5 293.7 42.4 293.9 42.2 294.2 42 294.5 41.9 294.8 41.7 295.1 41.5 295.3 41.3 295.6 41.1 295.9 41 296.2 40.8 296.5 40.6 296.8 40.4 297.0 40.2 297.3 40 297.6 39.8 297.9 39.6 298.2 39.4 298.4 39.2 298.7 39 299.0 38.8 299.3 38.5 299.6 38.3 299.8 38.1 300.1 37.9 300.4 37.7 300.7 37.4 301.0 37.2 301.2 17 301.5 17.2 301.8 17.5 302.1 17.7 302.4 17.9 302.7 18.2 302.9 18.4 303.2 18.6 303.5 18.9 303.8 19.1 304.1 19.3 304.3 19.6 304.6 19.8 304.9 20.1 305.2 20.3 305.5 20.6 305.8 20.8 306.0 21.1 306.3 21.3 306.6 21.6 306.9 21.8 307.2 22.1 307.4 22.3 307.7 22.6 308.0 22.8 308.3 23.1 308.6 23.4 308.8 23.6 309.1 23.9 309.4 24.1 309.7 24.4 310.0 24.6 310.2 24.9 310.5 25.2 310.8 25.4 311.1 25.7 311.4 26 311.7 26.2 311.9 26.5 312.2 26.7 312.5 27 312.8 26.7 313.1 26.5 313.3 26.2 313.6 26 313.9 25.7 314.2 25.4 314.5 25.2 314.8 24.9 315.0 24.6 315.3 24.4 315.6 24.1 315.9 23.9 316.2 23.6 316.4 23.4 316.7 23.1 317.0 22.8 317.3 22.6 317.6 22.3 317.8 22.1 318.1 21.8 318.4 21.6 318.7 21.3 319.0 21.1 319.2 20.8 319.5 20.6 319.8 20.3 320.1 20.1 320.4 19.8 320.7 19.6 320.9 19.3 321.2 19.1 321.5 18.9 321.8 18.6 322.1 18.4 322.3 18.2 322.6 17.9 322.9 17.7 323.2 17.5 323.5 17.2 323.8 17 324.0 37.2 324.3 37.4 324.6 37.7 324.9 37.9 325.2 38.1 325.4 38.3 325.7 38.5 326.0 38.8 326.3 39 326.6 39.2 326.8 39.4 327.1 39.6 327.4 39.8 327.7 40 328.0 40.2 328.2 40.4 328.5 40.6 328.8 40.8 329.1 41 329.4 41.1 329.7 41.3 329.9 41.5 330.2 41.7 330.5 41.9 330.8 42 331.1 42.2 331.3 42.4 331.6 42.5 331.9 42.7 332.2 42.9 332.5 43 332.8 43.2 333.0 43.3 333.3 43.5 333.6 43.6 333.9 43.8 334.2 43.9 334.4 44.1 334.7 44.2 335.0 44.3 335.3 9.6 335.6 9.4 335.8 9.3 336.1 9.2 336.4 9.1 336.7 8.9 337.0 8.8 337.2 8.7 337.5 8.6 337.8 8.5 338.1 8.4 338.4 8.3 338.7 8.2 338.9 8.1 339.2 8.1 339.5 8 339.8 7.9 340.1 7.8 340.3 7.8 340.6 7.7 340.9 7.6 341.2 7.6 341.5 7.5 341.8 7.4 342.0 7.4 342.3 7.3 342.6 7.3 342.9 7.2 343.2 7.2 343.4 7.2 343.7 7.1 344.0 7.1 344.3 7.1 344.6 7.1 344.8 7 345.1 7 345.4 7 345.7 7 346.0 7 346.2 47 346.5 47 346.8 47 347.1 47 347.4 47 347.7 47 347.9 46.9 348.2 46.9 348.5 46.9 348.8 46.9 349.1 46.8 349.3 46.8 349.6 46.8 349.9 46.7 350.2 46.7 350.5 46.6 350.8 46.6 351.0 46.5 351.3 46.4 351.6 46.4 351.9 46.3 352.2 46.2 352.4 46.2 352.7 46.1 353.0 46 353.3 45.9 353.6 45.9 353.8 45.8 354.1 45.7 354.4 45.6 354.7 45.5 355.0 45.4 355.2 45.3 355.5 45.2 355.8 45.1 356.1 44.9 356.4 44.8 356.7 44.7 356.9 44.6 357.2 44.4 357.5 44.3 357.8 9.8 358.1 9.9 358.3 10.1 358.6 10.2 358.9 10.4 359.2 10.5 359.5 10.7 359.8 10.8 360.0 11 360.3 11.1 360.6 11.3 360.9 11.5 361.2 11.6 361.4 11.8 361.7 12 362.0 12.1 362.3 12.3 362.6 12.5 362.8 12.7 363.1 12.9 363.4 13 363.7 13.2 364.0 13.4 364.2 13.6 364.5 13.8 364.8 14 365.1 14.2 365.4 14.4 365.7 14.6 365.9 14.8 366.2 15 366.5 15.2 366.8 15.5 367.1 15.7 367.3 15.9 367.6 16.1 367.9 16.3 368.2 16.6 368.5 16.8 368.8 17 369.0 36.8 369.3 36.5 369.6 36.3 369.9 36.1 370.2 35.8 370.4 35.6 370.7 35.4 371.0 35.1 371.3 34.9 371.6 34.7 371.8 34.4 372.1 34.2 372.4 33.9 372.7 33.7 373.0 33.4 373.2 33.2 373.5 32.9 373.8 32.7 374.1 32.4 374.4 32.2 374.7 31.9 374.9 31.7 375.2 31.4 375.5 31.2 375.8 30.9 376.1 30.6 376.3 30.4 376.6 30.1 376.9 29.9 377.2 29.6 377.5 29.4 377.8 29.1 378.0 28.8 378.3 28.6 378.6 28.3 378.9 28 379.2 27.8 379.4 27.5 379.7 27.3 380.0 27 navy
pline 110.0 27 112.7 29.5 115.4 32 118.1 34.4 120.8 36.6 123.5 38.8 126.2 40.7 128.9 42.4 131.6 43.9 134.3 45.1 137.0 46 139.7 46.6 142.4 47 145.1 47 147.8 46.6 150.5 46 153.2 45.1 155.9 43.9 158.6 42.4 161.3 40.7 164.0 38.8 166.7 36.6 169.4 34.4 172.1 32 174.8 29.5 177.5 27 180.2 24.5 182.9 22 185.6 19.6 188.3 17.4 191.0 15.2 193.7 13.3 196.4 11.6 199.1 10.1 201.8 8.9 204.5 8 207.2 7.4 209.9 7 212.6 7 215.3 7.4 218.0 8 220.7 8.9 223.4 10.1 226.1 11.6 228.8 13.3 231.5 15.2 234.2 17.4 236.9 19.6 239.6 22 242.3 24.5 245.0 27 247.7 29.5 250.4 32 253.1 34.4 255.8 36.6 258.5 38.8 261.2 40.7 263.9 42.4 266.6 43.9 269.3 45.1 272.0 46 274.7 46.6 277.4 47 280.1 47 282.8 46.6 285.5 46 288.2 45.1 290.9 43.9 293.6 42.4 296.3 40.7 299.0 38.8 301.7 36.6 304.4 34.4 307.1 32 309.8 29.5 312.5 27 315.2 24.5 317.9 22 320.6 19.6 323.3 17.4 326.0 15.2 328.7 13.3 331.4 11.6 334.1 10.1 336.8 8.9 339.5 8 342.2 7.4 344.9 7 347.6 7 350.3 7.4 353.0 8 355.7 8.9 358.4 10.1 361.1 11.6 363.8 13.3 366.5 15.2 369.2 17.4 371.9 19.6 374.6 22 377.3 24.5 380.0 27 red
pline 110.0 27 112.7 24.5 115.4 22 118.1 19.6 120.8 17.4 123.5 15.2 126.2 13.3 128.9 11.6 131.6 10.1 134.3 8.9 137.0 8 139.7 7.4 142.4 7 145.1 7 147.8 7.4 150.5 8 153.2 8.9 155.9 10.1 158.6 11.6 161.3 13.3 164.0 15.2 166.7 17.4 169.4 19.6 172.1 22 174.8 24.5 177.5 27 180.2 29.5 182.9 32 185.6 34.4 188.3 36.6 191.0 38.8 193.7 40.7 196.4 42.4 199.1 43.9 201.8 45.1 204.5 46 207.2 46.6 209.9 47 212.6 47 215.3 46.6 218.0 46 220.7 45.1 223.4 43.9 226.1 42.4 228.8 40.7 231.5 38.8 234.2 36.6 236.9 34.4 239.6 32 242.3 29.5 245.0 27 247.7 24.5 250.4 22 253.1 19.6 255.8 17.4 258.5 15.2 261.2 13.3 263.9 11.6 266.6 10.1 269.3 8.9 272.0 8 274.7 7.4 277.4 7 280.1 7 282.8 7.4 285.5 8 288.2 8.9 290.9 10.1 293.6 11.6 296.3 13.3 299.0 15.2 301.7 17.4 304.4 19.6 307.1 22 309.8 24.5 312.5 27 315.2 29.5 317.9 32 320.6 34.4 323.3 36.6 326.0 38.8 328.7 40.7 331.4 42.4 334.1 43.9 336.8 45.1 339.5 46 342.2 46.6 344.9 47 347.6 47 350.3 46.6 353.0 46 355.7 45.1 358.4 43.9 361.1 42.4 363.8 40.7 366.5 38.8 369.2 36.6 371.9 34.4 374.6 32 377.3 29.5 380.0 27 red
text 100 24.4 "output of T2" right size=7.2
:::

**Mathematical proof**

A square wave of ±1 at f_{c} is (4/π)[sin ω_{c}t + (1/3) sin 3ω_{c}t + …]. So

v_{o} = V_{m} sin ω_{m}t × (4/π)[sin ω_{c}t + (1/3) sin 3ω_{c}t + …]

Keeping the terms near f_{c} with a tuned circuit,

**v_{o} = (2V_{m}/π)[cos(ω_{c} − ω_{m})t − cos(ω_{c} + ω_{m})t]**

Only the two sidebands are present; there is no term at f_{c}.

**Practical points**

- The diodes must be matched and the transformers accurately centre tapped. A carrier suppression of about 40 dB or more is then possible.
- Schottky diodes are used at high frequencies. The circuit is available as a ready-made module.

## Frequency Division Multiplexing :: What is frequency division multiplexing? With neat block diagrams, explain the FDM transmitter-multiplexer and the receiver-demultiplexer. Twenty voice channels of 4 kHz are multiplexed with guard bands of 500 Hz. Find the bandwidth. [8 marks]

**Multiplexing** is the sending of two or more signals over one communication channel at the same time. In **frequency division multiplexing (FDM)** the bandwidth of the channel is divided into smaller bands and each signal gets its own band. All the signals are sent **at the same time but at different frequencies**.

**Transmitter-multiplexer**

:::fig FDM transmitter-multiplexer
type: draw
size: 460 160.6
text 28 140 "signal 1" center size=7.2
arrow 50 142.6 84 142.6 navy
poly 84 130.6 156 130.6 156 154.6 84 154.6 thin fill=blue
text 120 140 "modulator 1" center size=7.2
arrow 156 142.6 216 107.6 navy
text 120 117 "subcarrier fSC1" center size=7.2
arrow 120 124.1 120 130.2 thin
text 28 95 "signal 2" center size=7.2
arrow 50 97.6 84 97.6 navy
poly 84 85.6 156 85.6 156 109.6 84 109.6 thin fill=blue
text 120 95 "modulator 2" center size=7.2
arrow 156 97.6 216 92.6 navy
text 120 72 "subcarrier fSC2" center size=7.2
arrow 120 79.1 120 85.2 thin
text 28 30 "signal n" center size=7.2
arrow 50 32.6 84 32.6 navy
poly 84 20.6 156 20.6 156 44.6 84 44.6 thin fill=blue
text 120 30 "modulator n" center size=7.2
arrow 156 32.6 216 74.6 navy
text 120 7 "subcarrier fSCn" center size=7.2
arrow 120 14.1 120 20.2 thin
dot 28 70.6
dot 28 62.6
dot 28 54.6
dot 120 64.6
dot 120 58.6
dot 120 52.6
poly 216 63.6 268 63.6 268 119.6 216 119.6 thin fill=cream
text 242 93.3 "linear" center size=7.2
text 242 84.7 "mixer" center size=7.2
arrow 268 91.6 318 91.6 navy
poly 318 74.6 386 74.6 386 108.6 318 108.6 thin fill=pink
text 352 93.3 "RF modulator," center size=7.2
text 352 84.7 "transmitter" center size=7.2
text 292 106 "composite" center size=6.8
text 292 98 "baseband" center size=6.8
line 386 91.6 414 91.6 navy
line 414 91.6 414 102.6 navy
line 414 102.6 414 124.6 navy
line 414 116.6 406 126.6 navy
line 414 116.6 422 126.6 navy
line 406 126.6 422 126.6 navy
text 352 58 "main carrier fc" center size=7.2
arrow 352 65.6 352 74.6 thin
:::

- Each signal modulates its own **subcarrier** f_{SC1}, f_{SC2}, … f_{SCn}. The modulators can be AM, SSB, FM or PM.
- The modulated subcarriers are added in a **linear mixer** (summing circuit). No new frequencies must be produced here.
- The sum is the **composite baseband signal**. It can be sent over a cable directly, or it can modulate a radio transmitter.

**Spectrum**

:::fig Spectrum of an FDM signal
type: draw
size: 460 80
arrow 40 18.6 410 18.6 thin
text 414 16 "f" left italic size=7
poly 60 18.6 66 56.6 110 56.6 116 18.6 thin fill=blue
text 88 32 "channel 1" center bold size=7
text 88 7 "fSC1" center size=7.2
poly 130 18.6 136 56.6 180 56.6 186 18.6 thin fill=cream
text 158 32 "channel 2" center bold size=7
text 158 7 "fSC2" center size=7.2
poly 200 18.6 206 56.6 250 56.6 256 18.6 thin fill=green
text 228 32 "channel 3" center bold size=7
text 228 7 "fSC3" center size=7.2
poly 320 18.6 326 56.6 370 56.6 376 18.6 thin fill=pink
text 348 32 "channel n" center bold size=7
text 348 7 "fSCn" center size=7.2
dot 278 34.6
dot 288 34.6
dot 298 34.6
text 123 68 "guard band" center size=7.2
arrow 123 66.6 123 30.6 red
:::

The subcarriers are spaced so that the bands do not overlap. A small unused **guard band** between them makes it easy to separate them.

**Receiver-demultiplexer**

:::fig FDM receiver-demultiplexer
type: draw
size: 460 149
line 44 80 44 102 navy
line 44 94 36 104 navy
line 44 94 52 104 navy
line 36 104 52 104 navy
arrow 44 80 72 80 navy
poly 72 62 148 62 148 98 72 98 thin fill=cream
text 110 81.7 "receiver and" center size=7.2
text 110 73.1 "main demodulator" center size=7.2
line 148 80 182 80 navy
line 182 130 182 20 navy
dot 182 80
line 182 130 192 130 navy
arrow 192 130 206 130 navy
poly 206 117 270 117 270 143 206 143 thin fill=blue
text 238 131.7 "BPF 1" center size=7.2
text 238 123.1 "fSC1" center size=7.2
arrow 270 130 296 130 navy
poly 296 118 372 118 372 142 296 142 thin fill=green
text 334 127.4 "demodulator 1" center size=7.2
arrow 372 130 400 130 navy
text 404 127.4 "signal 1" left size=7.2
line 182 80 192 80 navy
arrow 192 80 206 80 navy
poly 206 67 270 67 270 93 206 93 thin fill=blue
text 238 81.7 "BPF 2" center size=7.2
text 238 73.1 "fSC2" center size=7.2
arrow 270 80 296 80 navy
poly 296 68 372 68 372 92 296 92 thin fill=green
text 334 77.4 "demodulator 2" center size=7.2
arrow 372 80 400 80 navy
text 404 77.4 "signal 2" left size=7.2
line 182 20 192 20 navy
arrow 192 20 206 20 navy
poly 206 7 270 7 270 33 206 33 thin fill=blue
text 238 21.7 "BPF n" center size=7.2
text 238 13.1 "fSCn" center size=7.2
arrow 270 20 296 20 navy
poly 296 8 372 8 372 32 296 32 thin fill=green
text 334 17.4 "demodulator n" center size=7.2
arrow 372 20 400 20 navy
text 404 17.4 "signal n" left size=7.2
dot 238 56
dot 238 50
dot 238 44
dot 334 56
dot 334 50
dot 334 44
:::

- The receiver demodulates the main carrier and recovers the composite baseband signal.
- **Band-pass filters**, each centred on one subcarrier, separate the channels.
- A **demodulator** in each channel recovers the original signal, and a low-pass filter removes the subcarrier.

**Uses:** cable television (each 6 MHz channel has its own carrier), telephone carrier systems, telemetry, and FM stereo broadcasting.

**Advantages:** all users transmit continuously and no synchronisation is needed. **Disadvantages:** many filters are needed, and any nonlinearity causes **crosstalk** between the channels.

**Problem**

20 channels need 20 × 4 = 80 kHz. The 19 guard bands need 19 × 0.5 = 9.5 kHz.

**Total bandwidth = 80 + 9.5 = 89.5 kHz**

# Module 3: Frequency Modulation and Receivers

## Principles of FM and PM :: Explain the principles of frequency modulation and phase modulation with waveforms, and compare them. How is FM obtained from a phase modulator? An FM transmitter at 96.3 MHz has a sensitivity of 25 kHz/V. The message is a 4 kHz tone of 2 V peak. Find the deviation, the carrier swing and the modulation index. [8 marks]

In **angle modulation** the amplitude of the carrier stays constant and its frequency or phase angle changes with the message.

**Frequency modulation (FM)**

The carrier **frequency** changes in proportion to the **amplitude** of the modulating signal.

- When the message is zero, the carrier is at its **centre (resting) frequency** f_{c}.
- When the message goes positive, the frequency rises; when it goes negative, the frequency falls (or the other way round).
- The largest change from f_{c} is the **frequency deviation** f_{d}. It depends only on the **amplitude** of the message: f_{d} = kV_{m}.
- The number of times per second that the frequency swings up and down (the **deviation rate**) is the message frequency f_{m}.

**v_{FM} = V_{c} sin(2πf_{c}t + m_{f} sin 2πf_{m}t)**, with m_{f} = f_{d}/f_{m}

**Phase modulation (PM)**

The **phase shift** of the carrier changes in proportion to the amplitude of the message:

**v_{PM} = V_{c} sin(2πf_{c}t + kV_{m} sin 2πf_{m}t)**

A changing phase shift also changes the frequency. The frequency deviation is greatest where the message is changing fastest, that is, at its zero crossings. When the message is steady, there is no frequency deviation in PM.

:::fig Modulating signal, FM wave and PM wave
type: draw
size: 460 148
arrow 110 126 400 126 thin
text 405 123.4 "t" left italic size=7
pline 110.0 126 112.2 127.7 114.5 129.3 116.8 130.9 119.0 132.5 121.2 134 123.5 135.4 125.8 136.7 128.0 137.9 130.2 138.9 132.5 139.9 134.8 140.6 137.0 141.2 139.2 141.7 141.5 141.9 143.8 142 146.0 141.9 148.2 141.7 150.5 141.2 152.8 140.6 155.0 139.9 157.2 138.9 159.5 137.9 161.8 136.7 164.0 135.4 166.2 134 168.5 132.5 170.8 130.9 173.0 129.3 175.2 127.7 177.5 126 179.8 124.3 182.0 122.7 184.2 121.1 186.5 119.5 188.8 118 191.0 116.6 193.2 115.3 195.5 114.1 197.8 113.1 200.0 112.1 202.2 111.4 204.5 110.8 206.8 110.3 209.0 110.1 211.2 110 213.5 110.1 215.8 110.3 218.0 110.8 220.2 111.4 222.5 112.1 224.8 113.1 227.0 114.1 229.2 115.3 231.5 116.6 233.8 118 236.0 119.5 238.2 121.1 240.5 122.7 242.8 124.3 245.0 126 247.2 127.7 249.5 129.3 251.8 130.9 254.0 132.5 256.2 134 258.5 135.4 260.8 136.7 263.0 137.9 265.2 138.9 267.5 139.9 269.8 140.6 272.0 141.2 274.2 141.7 276.5 141.9 278.8 142 281.0 141.9 283.2 141.7 285.5 141.2 287.8 140.6 290.0 139.9 292.2 138.9 294.5 137.9 296.8 136.7 299.0 135.4 301.2 134 303.5 132.5 305.8 130.9 308.0 129.3 310.2 127.7 312.5 126 314.8 124.3 317.0 122.7 319.2 121.1 321.5 119.5 323.8 118 326.0 116.6 328.2 115.3 330.5 114.1 332.8 113.1 335.0 112.1 337.2 111.4 339.5 110.8 341.8 110.3 344.0 110.1 346.2 110 348.5 110.1 350.8 110.3 353.0 110.8 355.2 111.4 357.5 112.1 359.8 113.1 362.0 114.1 364.2 115.3 366.5 116.6 368.8 118 371.0 119.5 373.2 121.1 375.5 122.7 377.8 124.3 380.0 126 red thick
text 100 123.4 "modulating signal" right size=7.2
arrow 110 76 400 76 thin
text 405 73.4 "t" left italic size=7
pline 110.0 90.1 110.5 91.3 111.0 91.9 111.6 92 112.1 91.5 112.6 90.4 113.1 88.7 113.6 86.5 114.2 83.8 114.7 80.8 115.2 77.5 115.7 74.1 116.2 70.8 116.8 67.6 117.3 64.8 117.8 62.6 118.3 60.9 118.8 60.1 119.3 60.1 119.9 61 120.4 62.7 120.9 65.2 121.4 68.4 121.9 72.1 122.5 76 123.0 80 123.5 83.7 124.0 87 124.5 89.6 125.1 91.3 125.6 92 126.1 91.5 126.6 90 127.1 87.4 127.7 84 128.2 79.9 128.7 75.5 129.2 71.1 129.7 67.1 130.2 63.8 130.8 61.4 131.3 60.1 131.8 60.2 132.3 61.6 132.8 64.1 133.4 67.7 133.9 72 134.4 76.7 134.9 81.3 135.4 85.5 136.0 88.9 136.5 91.1 137.0 92 137.5 91.4 138.0 89.5 138.6 86.3 139.1 82.2 139.6 77.5 140.1 72.6 140.6 68.1 141.2 64.3 141.7 61.5 142.2 60.1 142.7 60.2 143.2 61.8 143.8 64.7 144.3 68.6 144.8 73.3 145.3 78.2 145.8 82.8 146.3 86.9 146.9 89.9 147.4 91.6 147.9 91.9 148.4 90.8 148.9 88.2 149.5 84.6 150.0 80.2 150.5 75.4 151.0 70.7 151.5 66.5 152.1 63.1 152.6 60.9 153.1 60 153.6 60.5 154.1 62.3 154.7 65.3 155.2 69.1 155.7 73.5 156.2 78.1 156.7 82.5 157.2 86.3 157.8 89.3 158.3 91.2 158.8 92 159.3 91.5 159.8 89.9 160.4 87.2 160.9 83.8 161.4 79.8 161.9 75.6 162.4 71.4 163.0 67.6 163.5 64.4 164.0 62 164.5 60.5 165.0 60 165.6 60.5 166.1 61.9 166.6 64.2 167.1 67.1 167.6 70.5 168.2 74.1 168.7 77.8 169.2 81.4 169.7 84.7 170.2 87.4 170.8 89.6 171.3 91.1 171.8 91.9 172.3 91.9 172.8 91.3 173.3 90 173.9 88.1 174.4 85.7 174.9 83.1 175.4 80.1 175.9 77.1 176.5 74.1 177.0 71.2 177.5 68.5 178.0 66.1 178.5 64 179.1 62.4 179.6 61.2 180.1 60.4 180.6 60 181.1 60.1 181.7 60.6 182.2 61.4 182.7 62.6 183.2 64.1 183.7 65.7 184.2 67.6 184.8 69.6 185.3 71.7 185.8 73.8 186.3 75.9 186.8 78 187.4 80 187.9 81.9 188.4 83.6 188.9 85.2 189.4 86.7 190.0 88 190.5 89.1 191.0 90 191.5 90.7 192.0 91.3 192.6 91.7 193.1 91.9 193.6 92 194.1 91.9 194.6 91.7 195.2 91.4 195.7 90.9 196.2 90.4 196.7 89.7 197.2 89 197.8 88.2 198.3 87.4 198.8 86.5 199.3 85.5 199.8 84.6 200.3 83.6 200.9 82.6 201.4 81.5 201.9 80.5 202.4 79.5 202.9 78.4 203.5 77.4 204.0 76.4 204.5 75.4 205.0 74.4 205.5 73.5 206.1 72.5 206.6 71.6 207.1 70.7 207.6 69.9 208.1 69.1 208.7 68.2 209.2 67.5 209.7 66.7 210.2 66 210.7 65.3 211.2 64.7 211.8 64.1 212.3 63.5 212.8 63 213.3 62.5 213.8 62 214.4 61.6 214.9 61.2 215.4 60.9 215.9 60.6 216.4 60.4 217.0 60.2 217.5 60.1 218.0 60 218.5 60 219.0 60.1 219.6 60.2 220.1 60.4 220.6 60.6 221.1 61 221.6 61.4 222.2 61.9 222.7 62.5 223.2 63.2 223.7 63.9 224.2 64.8 224.8 65.7 225.3 66.7 225.8 67.8 226.3 69 226.8 70.3 227.3 71.6 227.9 73 228.4 74.5 228.9 76 229.4 77.5 229.9 79.1 230.5 80.7 231.0 82.2 231.5 83.7 232.0 85.2 232.5 86.6 233.1 87.9 233.6 89.1 234.1 90.1 234.6 90.9 235.1 91.5 235.7 91.9 236.2 92 236.7 91.8 237.2 91.4 237.7 90.7 238.2 89.6 238.8 88.3 239.3 86.6 239.8 84.7 240.3 82.6 240.8 80.3 241.4 77.8 241.9 75.2 242.4 72.6 242.9 70 243.4 67.6 244.0 65.4 244.5 63.4 245.0 61.9 245.5 60.7 246.0 60.1 246.6 60 247.1 60.5 247.6 61.6 248.1 63.3 248.6 65.5 249.2 68.2 249.7 71.2 250.2 74.5 250.7 77.9 251.2 81.2 251.8 84.4 252.3 87.2 252.8 89.4 253.3 91.1 253.8 91.9 254.3 91.9 254.9 91 255.4 89.3 255.9 86.8 256.4 83.6 256.9 79.9 257.5 76 258.0 72 258.5 68.3 259.0 65 259.5 62.4 260.1 60.7 260.6 60 261.1 60.5 261.6 62 262.1 64.6 262.7 68 263.2 72.1 263.7 76.5 264.2 80.9 264.7 84.9 265.2 88.2 265.8 90.6 266.3 91.9 266.8 91.8 267.3 90.4 267.8 87.9 268.4 84.3 268.9 80 269.4 75.3 269.9 70.7 270.4 66.5 271.0 63.1 271.5 60.9 272.0 60 272.5 60.6 273.0 62.5 273.6 65.7 274.1 69.8 274.6 74.5 275.1 79.4 275.6 83.9 276.2 87.7 276.7 90.5 277.2 91.9 277.7 91.8 278.2 90.2 278.8 87.3 279.3 83.4 279.8 78.7 280.3 73.8 280.8 69.2 281.3 65.1 281.9 62.1 282.4 60.4 282.9 60.1 283.4 61.2 283.9 63.8 284.5 67.4 285.0 71.8 285.5 76.6 286.0 81.3 286.5 85.5 287.1 88.9 287.6 91.1 288.1 92 288.6 91.5 289.1 89.7 289.7 86.7 290.2 82.9 290.7 78.5 291.2 73.9 291.7 69.5 292.2 65.7 292.8 62.7 293.3 60.8 293.8 60 294.3 60.5 294.8 62.1 295.4 64.8 295.9 68.2 296.4 72.2 296.9 76.4 297.4 80.6 298.0 84.4 298.5 87.6 299.0 90 299.5 91.5 300.0 92 300.6 91.5 301.1 90.1 301.6 87.8 302.1 84.9 302.6 81.5 303.2 77.9 303.7 74.2 304.2 70.6 304.7 67.3 305.2 64.6 305.8 62.4 306.3 60.9 306.8 60.1 307.3 60.1 307.8 60.7 308.3 62 308.9 63.9 309.4 66.3 309.9 68.9 310.4 71.9 310.9 74.9 311.5 77.9 312.0 80.8 312.5 83.5 313.0 85.9 313.5 88 314.1 89.6 314.6 90.8 315.1 91.6 315.6 92 316.1 91.9 316.7 91.4 317.2 90.6 317.7 89.4 318.2 87.9 318.7 86.3 319.2 84.4 319.8 82.4 320.3 80.3 320.8 78.2 321.3 76.1 321.8 74 322.4 72 322.9 70.1 323.4 68.4 323.9 66.8 324.4 65.3 325.0 64 325.5 62.9 326.0 62 326.5 61.3 327.0 60.7 327.6 60.3 328.1 60.1 328.6 60 329.1 60.1 329.6 60.3 330.2 60.6 330.7 61.1 331.2 61.6 331.7 62.3 332.2 63 332.8 63.8 333.3 64.6 333.8 65.5 334.3 66.5 334.8 67.4 335.3 68.4 335.9 69.4 336.4 70.5 336.9 71.5 337.4 72.5 337.9 73.6 338.5 74.6 339.0 75.6 339.5 76.6 340.0 77.6 340.5 78.5 341.1 79.5 341.6 80.4 342.1 81.3 342.6 82.1 343.1 82.9 343.7 83.8 344.2 84.5 344.7 85.3 345.2 86 345.7 86.7 346.2 87.3 346.8 87.9 347.3 88.5 347.8 89 348.3 89.5 348.8 90 349.4 90.4 349.9 90.8 350.4 91.1 350.9 91.4 351.4 91.6 352.0 91.8 352.5 91.9 353.0 92 353.5 92 354.0 91.9 354.6 91.8 355.1 91.6 355.6 91.4 356.1 91 356.6 90.6 357.2 90.1 357.7 89.5 358.2 88.8 358.7 88.1 359.2 87.2 359.8 86.3 360.3 85.3 360.8 84.2 361.3 83 361.8 81.7 362.3 80.4 362.9 79 363.4 77.5 363.9 76 364.4 74.5 364.9 72.9 365.5 71.3 366.0 69.8 366.5 68.3 367.0 66.8 367.5 65.4 368.1 64.1 368.6 62.9 369.1 61.9 369.6 61.1 370.1 60.5 370.7 60.1 371.2 60 371.7 60.2 372.2 60.6 372.7 61.3 373.2 62.4 373.8 63.7 374.3 65.4 374.8 67.3 375.3 69.4 375.8 71.7 376.4 74.2 376.9 76.8 377.4 79.4 377.9 82 378.4 84.4 379.0 86.6 379.5 88.6 380.0 90.1 navy
text 100 73.4 "FM" right bold size=7.6
arrow 110 23 400 23 thin
text 405 20.4 "t" left italic size=7
pline 110.0 23 110.5 27.8 111.0 32.2 111.6 35.7 112.1 38.1 112.6 39 113.1 38.4 113.6 36.4 114.2 33.2 114.7 29.1 115.2 24.4 115.7 19.5 116.2 15 116.8 11.3 117.3 8.6 117.8 7.2 118.3 7.2 118.8 8.6 119.3 11.2 119.9 14.8 120.4 19.2 120.9 23.8 121.4 28.3 121.9 32.4 122.5 35.7 123.0 37.9 123.5 38.9 124.0 38.7 124.5 37.2 125.1 34.6 125.6 31.2 126.1 27.2 126.6 22.9 127.1 18.6 127.7 14.7 128.2 11.4 128.7 8.9 129.2 7.4 129.7 7 130.2 7.6 130.8 9.2 131.3 11.7 131.8 14.8 132.3 18.4 132.8 22.2 133.4 26.1 133.9 29.7 134.4 32.9 134.9 35.5 135.4 37.5 136.0 38.6 136.5 39 137.0 38.6 137.5 37.4 138.0 35.6 138.6 33.2 139.1 30.4 139.6 27.3 140.1 24.1 140.6 20.9 141.2 17.8 141.7 15 142.2 12.5 142.7 10.4 143.2 8.8 143.8 7.7 144.3 7.1 144.8 7 145.3 7.4 145.8 8.3 146.3 9.5 146.9 11.1 147.4 13 147.9 15.1 148.4 17.4 148.9 19.7 149.5 22.1 150.0 24.4 150.5 26.7 151.0 28.8 151.5 30.8 152.1 32.7 152.6 34.3 153.1 35.6 153.6 36.8 154.1 37.7 154.7 38.3 155.2 38.8 155.7 39 156.2 39 156.7 38.8 157.2 38.4 157.8 37.8 158.3 37.1 158.8 36.3 159.3 35.3 159.8 34.3 160.4 33.2 160.9 32 161.4 30.8 161.9 29.5 162.4 28.2 163.0 26.9 163.5 25.6 164.0 24.4 164.5 23.1 165.0 21.9 165.6 20.7 166.1 19.5 166.6 18.4 167.1 17.3 167.6 16.3 168.2 15.3 168.7 14.4 169.2 13.6 169.7 12.7 170.2 12 170.8 11.3 171.3 10.6 171.8 10 172.3 9.5 172.8 9 173.3 8.6 173.9 8.2 174.4 7.9 174.9 7.6 175.4 7.4 175.9 7.2 176.5 7.1 177.0 7 177.5 7 178.0 7 178.5 7.1 179.1 7.2 179.6 7.4 180.1 7.6 180.6 7.9 181.1 8.2 181.7 8.6 182.2 9 182.7 9.5 183.2 10 183.7 10.6 184.2 11.3 184.8 12 185.3 12.7 185.8 13.6 186.3 14.4 186.8 15.3 187.4 16.3 187.9 17.3 188.4 18.4 188.9 19.5 189.4 20.7 190.0 21.9 190.5 23.1 191.0 24.4 191.5 25.6 192.0 26.9 192.6 28.2 193.1 29.5 193.6 30.8 194.1 32 194.6 33.2 195.2 34.3 195.7 35.3 196.2 36.3 196.7 37.1 197.2 37.8 197.8 38.4 198.3 38.8 198.8 39 199.3 39 199.8 38.8 200.3 38.3 200.9 37.7 201.4 36.8 201.9 35.6 202.4 34.3 202.9 32.7 203.5 30.8 204.0 28.8 204.5 26.7 205.0 24.4 205.5 22.1 206.1 19.7 206.6 17.4 207.1 15.1 207.6 13 208.1 11.1 208.7 9.5 209.2 8.3 209.7 7.4 210.2 7 210.7 7.1 211.2 7.7 211.8 8.8 212.3 10.4 212.8 12.5 213.3 15 213.8 17.8 214.4 20.9 214.9 24.1 215.4 27.3 215.9 30.4 216.4 33.2 217.0 35.6 217.5 37.4 218.0 38.6 218.5 39 219.0 38.6 219.6 37.5 220.1 35.5 220.6 32.9 221.1 29.7 221.6 26.1 222.2 22.2 222.7 18.4 223.2 14.8 223.7 11.7 224.2 9.2 224.8 7.6 225.3 7 225.8 7.4 226.3 8.9 226.8 11.4 227.3 14.7 227.9 18.6 228.4 22.9 228.9 27.2 229.4 31.2 229.9 34.6 230.5 37.2 231.0 38.7 231.5 38.9 232.0 37.9 232.5 35.7 233.1 32.4 233.6 28.3 234.1 23.8 234.6 19.2 235.1 14.8 235.7 11.2 236.2 8.6 236.7 7.2 237.2 7.2 237.7 8.6 238.2 11.3 238.8 15 239.3 19.5 239.8 24.4 240.3 29.1 240.8 33.2 241.4 36.4 241.9 38.4 242.4 39 242.9 38.1 243.4 35.7 244.0 32.2 244.5 27.8 245.0 23 245.5 18.2 246.0 13.8 246.6 10.3 247.1 7.9 247.6 7 248.1 7.6 248.6 9.6 249.2 12.8 249.7 16.9 250.2 21.6 250.7 26.5 251.2 31 251.8 34.7 252.3 37.4 252.8 38.8 253.3 38.8 253.8 37.4 254.3 34.8 254.9 31.2 255.4 26.8 255.9 22.2 256.4 17.7 256.9 13.6 257.5 10.3 258.0 8.1 258.5 7.1 259.0 7.3 259.5 8.8 260.1 11.4 260.6 14.8 261.1 18.8 261.6 23.1 262.1 27.4 262.7 31.3 263.2 34.6 263.7 37.1 264.2 38.6 264.7 39 265.2 38.4 265.8 36.8 266.3 34.3 266.8 31.2 267.3 27.6 267.8 23.8 268.4 19.9 268.9 16.3 269.4 13.1 269.9 10.5 270.4 8.5 271.0 7.4 271.5 7 272.0 7.4 272.5 8.6 273.0 10.4 273.6 12.8 274.1 15.6 274.6 18.7 275.1 21.9 275.6 25.1 276.2 28.2 276.7 31 277.2 33.5 277.7 35.6 278.2 37.2 278.8 38.3 279.3 38.9 279.8 39 280.3 38.6 280.8 37.7 281.3 36.5 281.9 34.9 282.4 33 282.9 30.9 283.4 28.6 283.9 26.3 284.5 23.9 285.0 21.6 285.5 19.3 286.0 17.2 286.5 15.2 287.1 13.3 287.6 11.7 288.1 10.4 288.6 9.2 289.1 8.3 289.7 7.7 290.2 7.2 290.7 7 291.2 7 291.7 7.2 292.2 7.6 292.8 8.2 293.3 8.9 293.8 9.7 294.3 10.7 294.8 11.7 295.4 12.8 295.9 14 296.4 15.2 296.9 16.5 297.4 17.8 298.0 19.1 298.5 20.4 299.0 21.6 299.5 22.9 300.0 24.1 300.6 25.3 301.1 26.5 301.6 27.6 302.1 28.7 302.6 29.7 303.2 30.7 303.7 31.6 304.2 32.4 304.7 33.3 305.2 34 305.8 34.7 306.3 35.4 306.8 36 307.3 36.5 307.8 37 308.3 37.4 308.9 37.8 309.4 38.1 309.9 38.4 310.4 38.6 310.9 38.8 311.5 38.9 312.0 39 312.5 39 313.0 39 313.5 38.9 314.1 38.8 314.6 38.6 315.1 38.4 315.6 38.1 316.1 37.8 316.7 37.4 317.2 37 317.7 36.5 318.2 36 318.7 35.4 319.2 34.7 319.8 34 320.3 33.3 320.8 32.4 321.3 31.6 321.8 30.7 322.4 29.7 322.9 28.7 323.4 27.6 323.9 26.5 324.4 25.3 325.0 24.1 325.5 22.9 326.0 21.6 326.5 20.4 327.0 19.1 327.6 17.8 328.1 16.5 328.6 15.2 329.1 14 329.6 12.8 330.2 11.7 330.7 10.7 331.2 9.7 331.7 8.9 332.2 8.2 332.8 7.6 333.3 7.2 333.8 7 334.3 7 334.8 7.2 335.3 7.7 335.9 8.3 336.4 9.2 336.9 10.4 337.4 11.7 337.9 13.3 338.5 15.2 339.0 17.2 339.5 19.3 340.0 21.6 340.5 23.9 341.1 26.3 341.6 28.6 342.1 30.9 342.6 33 343.1 34.9 343.7 36.5 344.2 37.7 344.7 38.6 345.2 39 345.7 38.9 346.2 38.3 346.8 37.2 347.3 35.6 347.8 33.5 348.3 31 348.8 28.2 349.4 25.1 349.9 21.9 350.4 18.7 350.9 15.6 351.4 12.8 352.0 10.4 352.5 8.6 353.0 7.4 353.5 7 354.0 7.4 354.6 8.5 355.1 10.5 355.6 13.1 356.1 16.3 356.6 19.9 357.2 23.8 357.7 27.6 358.2 31.2 358.7 34.3 359.2 36.8 359.8 38.4 360.3 39 360.8 38.6 361.3 37.1 361.8 34.6 362.3 31.3 362.9 27.4 363.4 23.1 363.9 18.8 364.4 14.8 364.9 11.4 365.5 8.8 366.0 7.3 366.5 7.1 367.0 8.1 367.5 10.3 368.1 13.6 368.6 17.7 369.1 22.2 369.6 26.8 370.1 31.2 370.7 34.8 371.2 37.4 371.7 38.8 372.2 38.8 372.7 37.4 373.2 34.7 373.8 31 374.3 26.5 374.8 21.6 375.3 16.9 375.8 12.8 376.4 9.6 376.9 7.6 377.4 7 377.9 7.9 378.4 10.3 379.0 13.8 379.5 18.2 380.0 23 navy
text 100 20.4 "PM" right bold size=7.6
text 144 95.4 "highest frequency" center size=6.6
text 211 95.4 "lowest" center size=6.6
text 178 42.4 "lowest" center size=6.6
text 245 42.4 "highest frequency" center size=6.6
:::

**FM from a phase modulator (indirect FM)**

In PM the frequency deviation is proportional to both the amplitude **and** the frequency of the message: f_{d} = kV_{m}f_{m}. To get true FM, the message is first passed through a **low-pass network whose output falls as 1/f_{m}** (an integrator). The two effects cancel and the deviation depends only on the amplitude. The carrier can then come from a stable crystal oscillator.

| Point | FM | PM |
|---|---|---|
| Quantity changed by the message | Frequency | Phase |
| Deviation depends on | Amplitude of the message | Amplitude and frequency of the message |
| Greatest deviation occurs at | Peaks of the message | Zero crossings of the message |
| Modulation index | f_{d}/f_{m}, falls as f_{m} rises | kV_{m}, does not depend on f_{m} |
| Circuit | Changes the oscillator frequency | Phase shifter after a crystal oscillator |

**Problem**

f_{d} = 25 × 2 = **50 kHz**

The frequency moves between 96.3 + 0.05 = 96.35 MHz and 96.3 − 0.05 = 96.25 MHz.

Carrier swing = 2f_{d} = **100 kHz**

m_{f} = f_{d}/f_{m} = 50/4 = **12.5**

## Modulation Index and Sidebands of FM :: Define the modulation index and deviation ratio of FM. Explain the sidebands using Bessel functions. How is the bandwidth found from the Bessel table and by Carson's rule? Find the bandwidth by both methods if the deviation is 15 kHz and f_{m} is 5 kHz. [10 marks]

**Modulation index**

**m_{f} = f_{d}/f_{m}**

When f_{d} and f_{m} are the greatest values allowed in a system, the ratio is called the **deviation ratio**. In FM broadcasting f_{d} = 75 kHz and f_{m} = 15 kHz, so the deviation ratio is 5.

**Percentage of modulation** in FM = (actual deviation/maximum allowed deviation) × 100.

**Sidebands**

In AM one tone gives one pair of sidebands. In FM one tone gives, in theory, an **infinite number of pairs** at f_{c} ± f_{m}, f_{c} ± 2f_{m}, f_{c} ± 3f_{m} and so on. Expanding the FM equation with Bessel functions:

v_{FM} = V_{c}{J_{0} sin ω_{c}t + J_{1}[sin(ω_{c} + ω_{m})t − sin(ω_{c} − ω_{m})t] + J_{2}[sin(ω_{c} + 2ω_{m})t + sin(ω_{c} − 2ω_{m})t] + J_{3}[sin(ω_{c} + 3ω_{m})t − sin(ω_{c} − 3ω_{m})t] + …}

J_{0} is the amplitude of the carrier and J_{1}, J_{2}, … those of the sideband pairs, for an unmodulated carrier of 1. They depend only on m_{f}.

| m_{f} | J_{0} | J_{1} | J_{2} | J_{3} | J_{4} | J_{5} | J_{6} | J_{7} | J_{8} |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 1.00 | – | – | – | – | – | – | – | – |
| 0.25 | 0.98 | 0.12 | – | – | – | – | – | – | – |
| 0.5 | 0.94 | 0.24 | 0.03 | – | – | – | – | – | – |
| 1.0 | 0.77 | 0.44 | 0.11 | 0.02 | – | – | – | – | – |
| 2.0 | 0.22 | 0.58 | 0.35 | 0.13 | 0.03 | – | – | – | – |
| 3.0 | −0.26 | 0.34 | 0.49 | 0.31 | 0.13 | 0.04 | 0.01 | – | – |
| 4.0 | −0.40 | −0.07 | 0.36 | 0.43 | 0.28 | 0.13 | 0.05 | 0.02 | – |
| 5.0 | −0.18 | −0.33 | 0.05 | 0.36 | 0.39 | 0.26 | 0.13 | 0.05 | 0.02 |

Sidebands smaller than about 1% are left out. The others are the **significant sidebands**.

- As m_{f} rises, the number of significant sidebands and the bandwidth increase.
- The total power stays constant, because the amplitude of the wave is constant. The power only moves between the carrier and the sidebands.
- At m_{f} = 2.4, 5.5, … the carrier is zero (J_{0} = 0).
- In **narrowband FM** the index is small (less than about π/2) and the bandwidth is close to that of AM.

**Bandwidth**

- **From the Bessel table: BW = 2f_{m}N**, where N is the number of significant sideband pairs.
- **Carson's rule: BW = 2(f_{d(max)} + f_{m(max)})**. It counts only the sidebands that hold about 98% of the power, so it gives a smaller value.

**Problem**

m_{f} = 15/5 = 3. From the table N = 6 (J_{1} to J_{6}).

Bessel table: BW = 2 × 5 × 6 = **60 kHz**

Carson's rule: BW = 2(15 + 5) = **40 kHz**

:::fig Spectrum of the FM wave for mf = 3 (amplitudes without sign)
type: draw
size: 460 116.9
arrow 40 49 420 49 thin
text 424 46.4 "f" left italic size=7
arrow 100 49 100 53.7 navy thick
text 100 56.1 "0.04" center size=7.2
arrow 126 49 126 63.5 navy thick
text 126 65.9 "0.13" center size=7.2
arrow 152 49 152 83 navy thick
text 152 85.4 "0.31" center size=7.2
arrow 178 49 178 102.5 navy thick
text 178 104.9 "0.49" center size=7.2
arrow 204 49 204 86.3 navy thick
text 204 88.7 "0.34" center size=7.2
arrow 230 49 230 77.6 red thick
text 230 80 "0.26" center size=7.2
arrow 256 49 256 86.3 navy thick
text 256 88.7 "0.34" center size=7.2
arrow 282 49 282 102.5 navy thick
text 282 104.9 "0.49" center size=7.2
arrow 308 49 308 83 navy thick
text 308 85.4 "0.31" center size=7.2
arrow 334 49 334 63.5 navy thick
text 334 65.9 "0.13" center size=7.2
arrow 360 49 360 53.7 navy thick
text 360 56.1 "0.04" center size=7.2
line 74 49 74 51 navy thick
text 74 56.4 "0.01" center size=7.2
line 386 49 386 51 navy thick
text 386 56.4 "0.01" center size=7.2
text 230 37.4 "fc" center size=7.2
text 74 37.4 "−30" center size=6.6
text 100 37.4 "−25" center size=6.6
text 126 37.4 "−20" center size=6.6
text 152 37.4 "−15" center size=6.6
text 178 37.4 "−10" center size=6.6
text 204 37.4 "−5" center size=6.6
text 256 37.4 "+5" center size=6.6
text 282 37.4 "+10" center size=6.6
text 308 37.4 "+15" center size=6.6
text 334 37.4 "+20" center size=6.6
text 360 37.4 "+25" center size=6.6
text 386 37.4 "+30" center size=6.6
text 400 37.4 "kHz" left size=6.6
dim 126 25 334 25 "Carson 40 kHz"
dim 74 7 386 7 "Bessel table 60 kHz"
:::

## Noise Suppression and FM versus AM :: Explain how FM suppresses noise. Explain the capture effect, pre-emphasis and de-emphasis. The input S/N of an FM receiver is 4, f_{m} is 3 kHz and the maximum deviation is 15 kHz. Find the output S/N. Compare FM with AM. [10 marks]

**Limiting**

Noise is mainly made of short voltage spikes that add to the signal and change its **amplitude**. In FM the information is in the frequency, not in the amplitude. So the receiver passes the signal through **limiter** stages that clip it to a constant amplitude. The spikes are removed and the message is not disturbed.

**Noise that remains**

Noise also shifts the **phase** of the carrier a little, and this gives a small unwanted frequency deviation. The greatest phase shift is

φ = sin⁻¹(N/S) radians, and the deviation it causes is **δ = φf_{m}**

The output ratio is S/N = (maximum deviation of the signal)/δ. The greater the allowed deviation, the better the noise performance.

**Problem**

φ = sin⁻¹(1/4) = 14.48° = 0.2527 rad

δ = 0.2527 × 3000 = 758 Hz

S/N at the output = 15 000/758 = **19.8**. The ratio has improved from 4 to 19.8, about 5 times.

**Capture effect**

If two FM signals of the same frequency reach the receiver, the stronger one **captures** the limiter and the weaker one is suppressed. It happens when one signal is only slightly stronger (a ratio of about 1 dB or more). In AM both stations would be heard together.

**Pre-emphasis and de-emphasis**

The noise deviation δ rises with f_{m}, and high audio frequencies are weak in speech and music. So the high notes suffer most from noise.

:::fig Pre-emphasis and de-emphasis circuits and their response
type: draw
size: 460 129
circle 20 85.6 2 fill=white
line 22 85.6 36 85.6 navy
pline 36 85.6 50 85.6
pline 72 85.6 86 85.6
poly 50 81.6 72 81.6 72 89.6 50 89.6 thin fill=cream
line 36 85.6 36 107.6 navy
pline 36 107.6 59 107.6
pline 63 107.6 86 107.6
pline 59 99.6 59 115.6 thick
pline 63 99.6 63 115.6 thick
text 61 117 "C" center size=7.2
line 86 107.6 86 85.6 navy
text 61 71 "R" center size=7.2
dot 36 85.6
dot 86 85.6
line 86 85.6 116 85.6 navy
pline 100 85.6 100 66.6
pline 100 44.6 100 25.6
poly 96 66.6 96 44.6 104 44.6 104 66.6 thin fill=cream
text 92 53 "R2" right size=7.2
circle 118 85.6 2 fill=white
line 22 25.6 116 25.6 navy
circle 20 25.6 2 fill=white
circle 118 25.6 2 fill=white
dot 100 85.6
dot 100 25.6
text 68 7 "pre-emphasis" center bold size=7.4
circle 160 85.6 2 fill=white
pline 162 85.6 183 85.6
pline 205 85.6 226 85.6
poly 183 81.6 205 81.6 205 89.6 183 89.6 thin fill=cream
text 194 93 "R" center size=7.2
pline 226 85.6 226 57.6
pline 226 53.6 226 25.6
pline 218 57.6 234 57.6 thick
pline 218 53.6 234 53.6 thick
text 239 53 "C" left size=7.2
line 226 85.6 250 85.6 navy
circle 252 85.6 2 fill=white
line 162 25.6 250 25.6 navy
circle 160 25.6 2 fill=white
circle 252 25.6 2 fill=white
dot 226 85.6
dot 226 25.6
text 206 7 "de-emphasis" center bold size=7.4
arrow 300 25.6 438 25.6 navy
arrow 300 25.6 300 113.6 navy
pline 300.0 65.6 352.0 65.6 421.3 99.4 navy thick
pline 300.0 65.6 352.0 65.6 421.3 31.8 red thick
pline 300.0 65.6 430.0 65.6 hidden
text 383 91.1 "pre" right size=7
text 383 35.9 "de" right size=7
text 430 69 "overall" right size=7
text 352 14 "2122 Hz" center size=7
text 436 15.6 "f" right size=7.4
text 305 108.6 "gain" left size=7.4
line 352 23.6 352 65.6 hidden
:::

- **Pre-emphasis:** a high-pass network in the transmitter boosts the frequencies above f_{co} = 1/(2πRC) before modulation. With the standard time constant of 75 μs, f_{co} = **2122 Hz**. The boost is 6 dB per octave.
- **De-emphasis:** a low-pass network of the same time constant in the receiver brings the high frequencies back to normal. It also cuts down the high-frequency noise added on the way.
- The overall response is flat, and the S/N ratio at high frequencies is improved.

**FM versus AM**

| Point | FM | AM |
|---|---|---|
| Amplitude of the wave | Constant | Changes with the message |
| Noise immunity | Very good, because of limiters | Poor |
| Interference | Capture effect rejects the weaker station | Both stations are heard |
| Transmitter efficiency | High: class C amplifiers at all stages | Low-level AM needs linear amplifiers |
| Power in the carrier | Can be turned into sideband power | At least two-thirds wasted in the carrier |
| Bandwidth | Large, 2f_{m}N | Small, 2f_{m} |
| Circuits | More complex | Simple and cheap |
| Range | Line of sight at VHF and above | Long distances in the medium and short wave bands |

## Voltage-Controlled Oscillators :: What is a voltage-controlled oscillator? Explain the generation of FM with a varactor VCO and with an IC VCO. For an IC VCO, R_{1} = 10 kΩ, C_{1} = 1 nF, V_{CC} = 12 V and V_{C} = 10.5 V. Find the frequency, and the deviation when V_{C} changes by ±0.2 V. [8 marks]

A **voltage-controlled oscillator (VCO)** is an oscillator whose output frequency is controlled by an external voltage. If the message is used as this control voltage, the output is an FM wave. This is the **direct** method of generating FM.

**1. Varactor VCO (used at high frequencies)**

A **varactor** is a reverse-biased p–n junction diode used as a voltage-variable capacitor. The depletion layer is the dielectric. When the reverse bias increases, the layer becomes wider and the **capacitance decreases**: C_{V} ∝ 1/√V for an ordinary junction at large bias.

:::fig Varactor voltage-controlled oscillator
type: draw
size: 460 149.4
poly 16 41 76 41 76 75 16 75 thin fill=cream
text 46 59.7 "oscillator" center size=7.2
text 46 51.1 "transistor" center size=7.2
line 46 75 46 93 navy
line 46 93 170 93 navy
line 46 41 46 13 navy
line 46 13 310 13 navy
pline 100 13 100 39 100 39 97.8 39.5 96.2 40.8 95.6 42.5 96.2 44.2 97.8 45.5 100 46 100 46 97.8 46.5 96.2 47.8 95.6 49.5 96.2 51.2 97.8 52.5 100 53 100 53 97.8 53.5 96.2 54.8 95.6 56.5 96.2 58.2 97.8 59.5 100 60 100 60 97.8 60.5 96.2 61.8 95.6 63.5 96.2 65.2 97.8 66.5 100 67 100 93
text 115 50.4 "L1" left size=7.2
pline 140 93 140 55
pline 140 51 140 13
pline 132 55 148 55 thick
pline 132 51 148 51 thick
text 153 50.4 "C1" left size=7.2
pline 170 93 193 93
pline 197 93 220 93
pline 193 85 193 101 thick
pline 197 85 197 101 thick
text 195 102.4 "C2" center size=7.2
pline 220 13 220 48
poly 225 48 215 48 220 58 navy fill=pink
pline 225 58 215 58 thick
pline 220 58 220 93
text 230 44.4 "D1" left bold size=7.2
text 230 35.4 "(varactor)" left size=6.6
pline 220 93 251 93 251 93 251.5 95.2 252.8 96.8 254.5 97.4 256.2 96.8 257.5 95.2 258 93 258 93 258.5 95.2 259.8 96.8 261.5 97.4 263.2 96.8 264.5 95.2 265 93 265 93 265.5 95.2 266.8 96.8 268.5 97.4 270.2 96.8 271.5 95.2 272 93 272 93 272.5 95.2 273.8 96.8 275.5 97.4 277.2 96.8 278.5 95.2 279 93 310 93
text 265 100.4 "RFC" center size=7.2
dot 100 93
dot 140 93
dot 220 93
dot 310 93
dot 100 13
dot 140 13
dot 220 13
pline 310 133 310 124
pline 310 102 310 93
poly 306 124 306 102 314 102 314 124 thin fill=cream
text 301 110.4 "R1" right size=7.2
text 310 137.4 "+VCC" center bold size=7.4
pline 310 93 310 64
pline 310 42 310 13
poly 306 64 306 42 314 42 314 64 thin fill=cream
text 301 50.4 "R2" right size=7.2
pline 310 93 341 93
pline 345 93 376 93
pline 341 85 341 101 thick
pline 345 85 345 101 thick
text 343 102.4 "C3" center size=7.2
circle 378 93 2 fill=white
text 383 90.4 "message" left size=7.2
line 173 13 187 13 navy
line 175.5 10 184.5 10 navy
line 178 7 182 7 navy
:::

- L_{1} and C_{1} form the tuned circuit of the oscillator. The varactor D_{1} is connected across it through the coupling capacitor C_{2}, which blocks dc.
- R_{1} and R_{2} set a fixed **reverse bias**, which fixes the centre frequency.
- The message comes through C_{3} and the RF choke, and adds to the bias. The choke keeps the RF out of the audio source.
- When the message goes positive, the reverse bias rises, C_{V} falls and the frequency **rises**. When it goes negative, C_{V} rises and the frequency falls.

**f_{o} = 1/[2π√(L_{1}(C_{1} + C_{V}))]**

**Example:** L_{1} = 12.67 μH, C_{1} = 40 pF and C_{V} = 40 pF give f_{o} = 5 MHz. When C_{V} changes to 38 pF, f_{o} = 5.064 MHz, and when it changes to 42 pF, f_{o} = 4.939 MHz.

The frequency of an LC oscillator drifts with temperature and supply voltage. So an automatic frequency control circuit or a phase-locked loop is added when a stable centre frequency is needed.

**2. IC VCO (used below about 1 MHz)**

:::fig IC voltage-controlled oscillator
type: draw
size: 460 145
text 64 133 "+VCC" center bold size=7.4
pline 64 129.6 64 118.6
pline 64 96.6 64 85.6
poly 60 118.6 60 96.6 68 96.6 68 118.6 thin fill=cream
text 73 105 "R1" left size=7.2
poly 36 53.6 132 53.6 132 85.6 36 85.6 thin fill=blue
text 84 71.3 "current" center size=7.2
text 84 62.7 "sources" center size=7.2
circle 20 19.6 2 fill=white
text 20 7 "message" center size=7.2
pline 22 19.6 40 19.6
pline 44 19.6 62 19.6
pline 40 11.6 40 27.6 thick
pline 44 11.6 44 27.6 thick
line 62 19.6 84 19.6 navy
dot 84 19.6
arrow 84 19.6 84 53.6 navy
text 90 33 "VC" left bold size=7.4
line 132 69.6 176 69.6 navy
dot 176 69.6
pline 176 69.6 176 46.6
pline 176 42.6 176 19.6
pline 168 46.6 184 46.6 thick
pline 168 42.6 184 42.6 thick
text 163 42 "C1" right size=7.2
line 169 19.6 183 19.6 navy
line 171.5 16.6 180.5 16.6 navy
line 174 13.6 178 13.6 navy
arrow 176 69.6 216 69.6 navy
poly 216 53.6 288 53.6 288 85.6 216 85.6 thin fill=cream
text 252 71.3 "Schmitt" center size=7.2
text 252 62.7 "trigger" center size=7.2
line 288 69.6 316 69.6 navy
dot 302 69.6
arrow 316 69.6 330 69.6 navy
poly 330 56.6 382 56.6 382 82.6 330 82.6 thin fill=green
text 356 67 "buffer" center size=7.2
arrow 382 69.6 398 69.6 navy
text 402 67 "square wave" left size=6.8
line 302 69.6 302 109.6 navy
line 302 109.6 110 109.6 navy
arrow 110 109.6 110 86 navy
text 206 114 "switches between charging and discharging" center size=6.6
line 200 69.6 200 33.6 navy
dot 200 69.6
arrow 200 33.6 330 33.6 navy
poly 330 20.6 382 20.6 382 46.6 330 46.6 thin fill=green
text 356 31 "buffer" center size=7.2
arrow 382 33.6 398 33.6 navy
text 402 31 "triangular" left size=6.8
text 402 22 "wave" left size=6.8
:::

- R_{1} and the control voltage V_{C} set the current of the **current sources**, which charge and discharge C_{1} at a constant rate. The voltage across C_{1} is a **triangular wave**.
- The **Schmitt trigger** changes its state at an upper and a lower level and switches between charging and discharging. Its output is a **square wave**.
- The message is added to V_{C} through a capacitor. It changes the current and so the frequency.

**f_{o} = 2(V_{CC} − V_{C})/(R_{1}C_{1}V_{CC})**

**Problem**

R_{1}C_{1}V_{CC} = 10⁴ × 10^{−9} × 12 = 1.2 × 10^{−4}

f_{o} = 2 × (12 − 10.5)/(1.2 × 10^{−4}) = **25 kHz**

V_{C} = 10.3 V: f = 2 × 1.7/(1.2 × 10^{−4}) = 28.33 kHz

V_{C} = 10.7 V: f = 2 × 1.3/(1.2 × 10^{−4}) = 21.67 kHz

**Deviation = ±3.33 kHz**

## FM Demodulators: Slope Detector and Phase-Locked Loop :: With circuit and response curve, explain the slope detector. With a block diagram, explain the phase-locked loop as an FM demodulator. Define lock range and capture range. The VCO of a PLL has a sensitivity of 20 kHz/V. Find the output if the deviation is ±50 kHz. [10 marks]

An FM demodulator (discriminator) changes frequency variations back into voltage variations.

**1. Slope detector**

:::fig Slope detector circuit and its response curve
type: draw
size: 460 130.6
circle 24 109.6 2 fill=white
circle 24 39.6 2 fill=white
text 24 118 "FM input" center size=7.2
line 26 109.6 46 109.6 navy
line 26 39.6 46 39.6 navy
pline 46 39.6 46 52.6 46 52.6 49.4 53.3 52 55.4 52.9 58.1 52 60.8 49.4 62.9 46 63.6 46 63.6 49.4 64.3 52 66.4 52.9 69.1 52 71.8 49.4 73.9 46 74.6 46 74.6 49.4 75.3 52 77.4 52.9 80.1 52 82.8 49.4 84.9 46 85.6 46 85.6 49.4 86.3 52 88.4 52.9 91.1 52 93.8 49.4 95.9 46 96.6 46 109.6
text 34 72 "L1" right size=7.2
line 54.8 51.6 54.8 97.6 thin
line 57.2 51.6 57.2 97.6 thin
pline 66 39.6 66 52.6 66 52.6 62.6 53.3 60 55.4 59.1 58.1 60 60.8 62.6 62.9 66 63.6 66 63.6 62.6 64.3 60 66.4 59.1 69.1 60 71.8 62.6 73.9 66 74.6 66 74.6 62.6 75.3 60 77.4 59.1 80.1 60 82.8 62.6 84.9 66 85.6 66 85.6 62.6 86.3 60 88.4 59.1 91.1 60 93.8 62.6 95.9 66 96.6 66 109.6
text 74 72 "L2" left size=7.2
line 66 109.6 104 109.6 navy
pline 104 109.6 104 76.6
pline 104 72.6 104 39.6
pline 96 76.6 112 76.6 thick
pline 96 72.6 112 72.6 thick
text 117 72 "C1" left size=7.2
pline 104 109.6 122 109.6
poly 122 104.6 122 114.6 132 109.6 navy fill=pink
pline 132 104.6 132 114.6 thick
pline 132 109.6 150 109.6
text 127 118 "D1" center bold size=7.2
pline 150 109.6 150 76.6
pline 150 72.6 150 39.6
pline 142 76.6 158 76.6 thick
pline 142 72.6 158 72.6 thick
text 163 72 "C2" left size=7.2
pline 186 109.6 186 85.6
pline 186 63.6 186 39.6
poly 182 85.6 182 63.6 190 63.6 190 85.6 thin fill=cream
text 195 72 "R1" left size=7.2
line 150 109.6 216 109.6 navy
line 66 39.6 216 39.6 navy
circle 218 109.6 2 fill=white
circle 218 39.6 2 fill=white
text 218 118 "output" center size=7.2
dot 104 109.6
dot 150 109.6
dot 186 109.6
dot 104 39.6
dot 150 39.6
dot 186 39.6
line 121 39.6 135 39.6 navy
line 123.5 36.6 132.5 36.6 navy
line 126 33.6 130 33.6 navy
arrow 280 39.6 428 39.6 navy
arrow 280 39.6 280 123.6 navy
pline 280.0 53.3 282.3 53.6 284.7 54 287.0 54.4 289.3 54.8 291.7 55.2 294.0 55.6 296.3 56.1 298.7 56.6 301.0 57.1 303.3 57.7 305.7 58.3 308.0 58.9 310.3 59.6 312.7 60.3 315.0 61.1 317.3 61.9 319.7 62.8 322.0 63.8 324.3 64.8 326.7 65.9 329.0 67.1 331.3 68.5 333.7 69.9 336.0 71.4 338.3 73.2 340.7 75 343.0 77 345.3 79.3 347.7 81.7 350.0 84.3 352.3 87 354.7 90 357.0 93 359.3 96.1 361.7 99.1 364.0 101.7 366.3 103.8 368.7 105.2 371.0 105.7 373.3 105.2 375.7 103.8 378.0 101.7 380.3 99.1 382.7 96.1 385.0 93 387.3 90 389.7 87 392.0 84.3 394.3 81.7 396.7 79.3 399.0 77 401.3 75 403.7 73.2 406.0 71.4 408.3 69.9 410.7 68.5 413.0 67.1 415.3 65.9 417.7 64.8 420.0 63.8 navy thick
pline 348.2 39.6 348.2 82.3 hidden
pline 339.5 39.6 339.5 74.1 hidden
pline 357.0 39.6 357.0 93 hidden
pline 280.0 82.3 348.2 82.3 hidden
dot 348.2 82.3
text 348.2 79.7 "" left bold size=7.5
text 348.2 30 "fc" center size=7
text 371 111.1 "resonance fr" center size=7
text 426 29.6 "f" right size=7.4
text 285 118.6 "output" left size=7.4
arrow 348.2 19.6 336 19.6 red
arrow 348.2 19.6 360.5 19.6 red
text 348 7 "deviation" center size=6.8
:::

- L_{1} and L_{2}C_{1} form a transformer with a **tuned secondary**. The FM signal is applied to L_{1}.
- L_{2}C_{1} is tuned a little **away from** the centre frequency f_{c}, so that f_{c} falls in the middle of the sloping side of the response curve.
- When the frequency rises, the point moves up the slope and the output of the tuned circuit increases. When the frequency falls, the output decreases. So **FM is changed into AM**.
- D_{1}, C_{2} and R_{1} form a **diode detector** that recovers the envelope, which is the original message.

**Drawbacks:** the side of the curve is not a straight line, so the output is distorted unless the deviation is small. The circuit also responds to amplitude changes, so noise is not rejected unless a limiter comes before it.

**2. Phase-locked loop (PLL)**

:::fig Phase-locked loop as an FM demodulator
type: draw
size: 460 100
text 42 75.4 "FM input" center size=7.2
arrow 66 78 96 78 navy
poly 96 62 172 62 172 94 96 94 thin fill=blue
text 134 79.7 "phase" center size=7.2
text 134 71.1 "detector" center size=7.2
arrow 172 78 216 78 navy
poly 216 62 292 62 292 94 216 94 thin fill=cream
text 254 79.7 "low-pass" center size=7.2
text 254 71.1 "filter" center size=7.2
line 292 78 350 78 navy
arrow 350 78 386 78 navy
text 390 79.4 "demodulated" left size=7.2
text 390 70.4 "output" left size=7.2
dot 340 78
line 340 78 340 22 navy
arrow 340 22 292.4 22 navy
poly 216 7 292 7 292 37 216 37 thin fill=pink
text 254 19.4 "VCO" center size=7.2
line 216 22 134 22 navy
arrow 134 22 134 61.6 navy
text 316 85.4 "error voltage" center size=6.8
text 174 27.4 "VCO signal" center size=6.8
:::

A PLL has three parts:

- a **phase detector**, which is a mixer that compares the input with the VCO signal and gives an output that depends on the phase (or frequency) difference;
- a **low-pass filter**, which smooths this output into the **error (control) voltage**;
- a **voltage-controlled oscillator (VCO)**, whose frequency is set by the error voltage.

**Working**

1. With no input the VCO runs at its **free-running frequency** f_{o}.
2. When an input near f_{o} is applied, the phase detector gives an error voltage that moves the VCO towards the input frequency.
3. The two frequencies become equal and the loop is **locked**. Only a phase difference is left, just enough to give the error voltage that is needed.
4. If the input frequency changes, the error voltage changes so that the VCO follows it (**tracking**).

**As an FM demodulator:** the VCO frequency follows the deviation of the FM signal. To do this, its control voltage must be a copy of the message that produced the FM. So the **error voltage is the demodulated output**.

- **Lock range:** the band of frequencies over which a PLL that is already locked can follow the input.
- **Capture range:** the band of frequencies over which an unlocked PLL can become locked. It is narrower than the lock range. Because of it, the PLL acts like a band-pass filter and rejects noise.

**Problem**

The VCO must move by ±50 kHz, so the output voltage is ±50/20 = **±2.5 V** (5 V peak to peak).

| Point | Slope detector | PLL |
|---|---|---|
| Linearity | Poor | Very good |
| Noise rejection | Poor | Very good |
| Tuned circuit | Needed | Not needed; available as an IC |

## Superheterodyne Receiver :: With a neat block diagram, explain the superheterodyne receiver. What is image frequency? A receiver with an IF of 455 kHz is tuned to 1100 kHz. Find the local oscillator frequency and the image frequency. [10 marks]

A **superheterodyne receiver** changes every incoming signal to one fixed lower frequency, the **intermediate frequency (IF)**. Most of the gain and selectivity are obtained at the IF.

:::fig Superheterodyne receiver
type: draw
size: 460 146
line 26 99.6 26 121.6 navy
line 26 113.6 18 123.6 navy
line 26 113.6 34 123.6 navy
line 18 123.6 34 123.6 navy
line 26 99.6 26 93.6 navy
arrow 26 93.6 48 93.6 navy
poly 48 78.6 108 78.6 108 108.6 48 108.6 thin fill=blue
text 78 95.4 "RF" center size=7
text 78 86.8 "amplifier" center size=7
poly 130 78.6 182 78.6 182 108.6 130 108.6 thin fill=cream
text 156 91.1 "mixer" center size=7
arrow 108 93.6 130 93.6 navy
poly 204 78.6 268 78.6 268 108.6 204 108.6 thin fill=blue
text 236 95.4 "IF" center size=7
text 236 86.8 "amplifiers" center size=7
arrow 182 93.6 204 93.6 navy
poly 288 78.6 348 78.6 348 108.6 288 108.6 thin fill=green
text 318 91.1 "demodulator" center size=7
arrow 268 93.6 288 93.6 navy
poly 364 78.6 424 78.6 424 108.6 364 108.6 thin fill=blue
text 394 95.4 "audio" center size=7
text 394 86.8 "amplifier" center size=7
arrow 348 93.6 364 93.6 navy
poly 124 23.6 188 23.6 188 51.6 124 51.6 thin fill=pink
text 156 39.3 "local" center size=7.2
text 156 30.7 "oscillator" center size=7.2
arrow 156 51.6 156 78.2 navy
text 162 62 "fo" left bold size=7.4
text 119 100 "fs" center bold size=7.4
text 193 100 "fIF" center bold size=7.4
line 424 93.6 438 93.6 navy
poly 438 87.6 438 99.6 446 107.6 446 79.6 thin fill=grey
line 318 108.6 318 129.6 navy
line 318 129.6 78 129.6 navy
arrow 236 129.6 236 109 navy
arrow 78 129.6 78 109 navy
dot 236 129.6
text 276 134 "AGC voltage" center size=7.2
line 78 78.6 78 17.6 hidden
line 78 17.6 156 17.6 hidden
line 156 17.6 156 23.6 hidden
text 116 7 "tuned together" center size=6.8
:::

**Function of each block**

- **RF amplifier:** amplifies the weak antenna signal and gives some selectivity. It rejects the image frequency, and it keeps the local oscillator signal from reaching the antenna. It must have low noise.
- **Mixer:** combines the signal f_{s} with the local oscillator signal f_{o} and gives f_{o}, f_{s}, f_{o} + f_{s} and f_{o} − f_{s}. A tuned circuit selects the difference: **f_{IF} = f_{o} − f_{s}**.
- **Local oscillator:** gives a sine wave that is tuned together with the RF amplifier, so that the difference is always the IF. It is usually a frequency synthesizer.
- **IF amplifiers:** two or more tuned stages at the fixed IF. They give **most of the gain and the selectivity**, with crystal, ceramic or SAW filters. For FM the last stages are limiters.
- **Demodulator (detector):** recovers the message: a diode detector for AM, a discriminator or PLL for FM, a product detector for SSB.
- **Audio amplifier and speaker:** raise the message to the power needed.
- **Automatic gain control (AGC):** a dc voltage from the detector, proportional to the signal strength, reduces the gain of the IF and RF stages when the signal is strong. So the volume stays nearly constant.

**Advantages:** the fixed IF stages are easy to design for high gain, good selectivity and a constant bandwidth at all stations, and they are stable.

**Image frequency**

With f_{o} above f_{s}, another signal at f_{o} + f_{IF} also gives the IF when it mixes with f_{o}. It is the **image frequency**:

**f_{i} = f_{s} + 2f_{IF}**

If it reaches the mixer it is heard together with the wanted station. It must be removed **before the mixer** by the tuned circuits of the RF stage. A high IF puts the image farther away and makes it easier to reject, but a low IF gives better selectivity. A **double-conversion** receiver uses both: a high first IF to reject the image and a low second IF for selectivity.

**Problem**

f_{o} = f_{s} + f_{IF} = 1100 + 455 = **1555 kHz**

f_{i} = f_{s} + 2f_{IF} = 1100 + 910 = **2010 kHz**

Check: 2010 − 1555 = 455 kHz, so the image also produces the IF.

## Mixing Principles and JFET Mixer :: Explain the principle of frequency conversion (mixing). With a circuit diagram, explain the JFET mixer. A JFET mixer has I_{DSS} = 8 mA, V_{P} = −4 V, a local oscillator of 1 V peak and a signal of 10 mV peak. The drain tuned circuit has a resistance of 20 kΩ at resonance. Find the IF output voltage. [8 marks]

**Frequency conversion** is the process of moving a signal to a higher or lower frequency while keeping all the information on it. It is done by a **mixer** (converter).

**Mixing principle**

A mixer works like an amplitude modulator: it **multiplies** the signal by the local oscillator voltage.

sin 2πf_{s}t × sin 2πf_{o}t = ½[cos 2π(f_{o} − f_{s})t − cos 2π(f_{o} + f_{s})t]

:::fig Mixer: two inputs and the frequencies at the output
type: draw
size: 460 83.6
text 52 47 "signal fs" right size=7.2
arrow 56 49.6 92 49.6 navy
circle 104 49.6 11 thin fill=white
text 104 47.3 "×" center bold size=10
arrow 104 17.6 104 38.2 navy
text 104 7 "local oscillator fo" center size=7.2
line 115 49.6 140 49.6 navy
arrow 115 49.6 150 49.6 navy
poly 151 34.6 209 34.6 209 64.6 151 64.6 thin fill=cream
text 180 51.3 "filter tuned" center size=7.2
text 180 42.7 "to fIF" center size=7.2
arrow 209 49.6 232 49.6 navy
text 237 47 "fIF" left bold size=7.6
arrow 270 19.6 436 19.6 thin
text 440 17 "f" left italic size=7
arrow 300 19.6 300 55.6 red thick
text 300 8 "fo − fs" center size=6.8
arrow 340 19.6 340 63.6 navy thick
text 340 8 "fs" center size=6.8
arrow 372 19.6 372 77.6 navy thick
text 372 8 "fo" center size=6.8
arrow 414 19.6 414 55.6 navy thick
text 414 8 "fo + fs" center size=6.8
pline 280.0 21.6 288.0 23.6 292.0 61.6 308.0 61.6 312.0 23.6 320.0 21.6 red
text 300 67 "selected" center size=6.8
:::

- The output contains f_{s}, f_{o}, **f_{o} + f_{s}** and **f_{o} − f_{s}**.
- A tuned circuit selects one of them. Receivers generally use the difference (down conversion) and transmitters often the sum (up conversion).
- If the input is modulated, all its sidebands are moved together. So the AM or FM on the input also appears on the IF.
- Any device with a nonlinear characteristic can be a mixer: a diode, a bipolar transistor or a FET.

**JFET mixer**

:::fig JFET mixer
type: draw
size: 460 162.4
circle 40 73 2 fill=white
text 35 70.4 "signal fs" right size=7.2
pline 42 73 74 73
pline 78 73 110 73
pline 74 65 74 81 thick
pline 78 65 78 81 thick
text 76 82.4 "C1" center size=7.2
pline 110 73 110 54
pline 110 32 110 13
poly 106 54 106 32 114 32 114 54 thin fill=cream
text 120 40.4 "RG" left size=7.2
dot 110 73
dot 110 13
line 110 73 160 73 navy
circle 182 73 13 thin fill=blue
line 179 64 179 82 thick
arrow 160 73 178 73 navy
line 179 79 188 79 navy
line 188 79 188 93 navy
line 179 67 188 67 navy
line 188 67 188 53 navy
text 200 70.4 "Q1" left bold size=7.2
line 188 93 188 101 navy
pline 188 101 188 107 188 107 186 107.4 184.5 108.6 183.9 110.2 184.5 111.9 186 113.1 188 113.5 188 113.5 186 113.9 184.5 115.1 183.9 116.8 184.5 118.4 186 119.6 188 120 188 120 186 120.4 184.5 121.6 183.9 123.2 184.5 124.9 186 126.1 188 126.5 188 126.5 186 126.9 184.5 128.1 183.9 129.8 184.5 131.4 186 132.6 188 133 188 139
text 178 117.4 "L" right size=7.2
line 188 101 224 101 navy
line 188 139 224 139 navy
pline 224 101 224 118
pline 224 122 224 139
pline 232 118 216 118 thick
pline 232 122 216 122 thick
text 237 117.4 "C" left size=7.2
dot 188 101
dot 188 139
dot 224 101
line 188 139 188 147 navy
text 188 150.4 "+VDD" center bold size=7.4
pline 224 101 255 101
pline 259 101 290 101
pline 255 93 255 109 thick
pline 259 93 259 109 thick
text 257 110.4 "C3" center size=7.2
circle 292 101 2 fill=white
text 297 98.4 "IF output fo − fs" left size=7.2
line 188 53 188 43 navy
dot 188 43
pline 188 43 188 39
pline 188 17 188 13
poly 184 39 184 17 192 17 192 39 thin fill=cream
text 197 25.4 "RS" left size=7.2
line 110 13 188 13 navy
line 143 13 157 13 navy
line 145.5 10 154.5 10 navy
line 148 7 152 7 navy
pline 188 43 237 43
pline 241 43 290 43
pline 237 35 237 51 thick
pline 241 35 241 51 thick
text 239 52.4 "C2" center size=7.2
circle 292 43 2 fill=white
text 297 40.4 "local oscillator fo" left size=7.2
text 262 118.4 "tuned to the IF" left size=6.8
:::

- The received signal f_{s} goes to the **gate** and the local oscillator f_{o} to the **source** through a capacitor. The effective gate–source voltage contains both.
- R_{S} biases the FET in the curved part of its characteristic.
- The **square-law** transfer characteristic of the FET multiplies the two signals. The drain current contains f_{s}, f_{o}, their sum and their difference.
- The **drain circuit is tuned to the IF**. It passes f_{o} − f_{s} and rejects the others.

**Analysis**

I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²

The two signals act in series between the gate and the source. The squared term contains 2V_{s}V_{o} sin ω_{s}t sin ω_{o}t, multiplied by I_{DSS}/V_{P}². The amplitude of the difference-frequency current is

**I_{IF} = I_{DSS}V_{s}V_{o}/V_{P}²**

I_{IF}/V_{s} is the **conversion transconductance** g_{c}.

**Why a FET is preferred:** its characteristic is very nearly a square law, so fewer unwanted products are formed than in a bipolar transistor. It also gives gain, has low noise and a high input resistance. A **dual-gate MOSFET** is also common, with the signal on one gate and the oscillator on the other.

**Problem**

g_{c} = I_{DSS}V_{o}/V_{P}² = 8 × 10^{−3} × 1/16 = 0.5 mS

I_{IF} = 0.5 × 10^{−3} × 10 × 10^{−3} = 5 μA

V_{IF} = 5 × 10^{−6} × 20 × 10³ = **0.1 V peak**, a conversion gain of 0.1/0.01 = **10 (20 dB)**

# Module 4: Digital Representation of Analog Signals

## Why Digitize? The Sampling Process :: Why are analog sources digitized? State and prove the sampling theorem for a band-limited signal. What is aliasing? Find the Nyquist rate and Nyquist interval of g(t) = 3 cos 200πt + 5 sin 600πt + 10 cos 1200πt. [10 marks]

**Why digitize analog sources?**

- Digital signals are less affected by noise. **Regenerative repeaters** remove the noise instead of amplifying it.
- Different sources (speech, video, data) can be sent in one common format and multiplexed easily.
- Error-control coding, encryption and data compression can be used.
- Digital circuits are cheap, reliable and flexible.

The price is a larger bandwidth and the need for synchronisation. Three steps are needed: **sampling, quantizing and encoding**.

**Sampling theorem**

1. A signal with no frequency components above W hertz is completely described by its samples taken at uniform intervals of not more than **1/(2W) seconds**.
2. The signal can be completely recovered from these samples, taken at a rate of **2W samples per second or more**, by an ideal low-pass filter.

2W is the **Nyquist rate** and 1/(2W) is the **Nyquist interval**.

**Proof**

Let g(t) be sampled every T_{s} seconds, with f_{s} = 1/T_{s}. The ideal sampled signal is a train of impulses weighted by the samples:

g_{δ}(t) = Σ g(nT_{s}) δ(t − nT_{s}) = g(t) × Σ δ(t − nT_{s})

The spectrum of the impulse train is f_{s} Σ δ(f − mf_{s}). Multiplication in time is convolution in frequency, so

**G_{δ}(f) = f_{s} Σ G(f − mf_{s})**, m = 0, ±1, ±2, …

Sampling therefore repeats the spectrum G(f) at every multiple of f_{s}.

:::fig Spectrum of the message and of the sampled signal
type: draw
size: 460 214
text 60 202 "(a) message G(f)" left bold size=7.2
arrow 60 163.6 425 163.6 thin
text 429 161 "f" left italic size=7
poly 196 163.6 230 197.6 264 163.6 thin fill=blue
text 196 152 "−W" center size=7.2
text 264 152 "W" center size=7.2
text 230 152 "0" center size=7.2
text 60 137 "(b) fs > 2W: the copies are separate" left bold size=7.2
arrow 60 93.6 425 93.6 thin
text 429 91 "f" left italic size=7
poly 86 93.6 120 127.6 154 93.6 thin fill=cream
poly 196 93.6 230 127.6 264 93.6 thin fill=blue
poly 306 93.6 340 127.6 374 93.6 thin fill=cream
text 230 82 "0" center size=7.2
text 120 82 "−fs" center size=7.2
text 340 82 "fs" center size=7.2
text 264 82 "W" center size=7.2
pline 188.0 93.6 188.0 130.6 272.0 130.6 272.0 93.6 red hidden
text 278 126 "recovery filter" left size=6.8
text 60 63 "(c) fs < 2W: the copies overlap (aliasing)" left bold size=7.2
arrow 60 18.6 425 18.6 thin
text 429 16 "f" left italic size=7
poly 88 18.6 122 52.6 156 18.6 navy
poly 142 18.6 176 52.6 210 18.6 navy
poly 196 18.6 230 52.6 264 18.6 navy fill=blue
poly 250 18.6 284 52.6 318 18.6 navy
poly 304 18.6 338 52.6 372 18.6 navy
poly 142 18.6 149 25.6 156 18.6 thin fill=pink
poly 196 18.6 203 25.6 210 18.6 thin fill=pink
poly 250 18.6 257 25.6 264 18.6 thin fill=pink
poly 304 18.6 311 25.6 318 18.6 thin fill=pink
text 230 7 "0" center size=7.2
text 284 7 "fs" center size=7.2
text 176 7 "−fs" center size=7.2
:::

If f_{s} ≥ 2W the copies do not overlap. A low-pass filter then selects the copy around f = 0. For f_{s} = 2W,

G(f) = (1/2W) G_{δ}(f), for −W < f < W

G_{δ}(f) can also be written directly from the samples as Σ g(n/2W) exp(−jπnf/W). Putting this in the inverse Fourier transform of G(f) and integrating from −W to W gives the **interpolation formula**

**g(t) = Σ g(n/2W) sinc(2Wt − n)**, n = −∞ to ∞

So g(t) is found for every value of t from its samples alone, and the theorem is proved.

**Aliasing**

If f_{s} < 2W the copies overlap. A high-frequency component then appears as a **lower frequency** in the recovered signal, and it cannot be removed afterwards. For example, a 600 Hz tone sampled at 1000 Hz appears as 1000 − 600 = 400 Hz.

To prevent it: (i) a **low-pass anti-aliasing filter** removes the unimportant components above W before sampling, and (ii) the signal is sampled at a rate **slightly higher than 2W**, so that the recovery filter can have a gradual cut-off.

**Problem**

The frequencies are 200π/2π = 100 Hz, 600π/2π = 300 Hz and 1200π/2π = 600 Hz. The highest is W = 600 Hz.

**Nyquist rate = 2W = 1200 samples per second**

**Nyquist interval = 1/1200 = 0.833 ms**

## Pulse Amplitude Modulation :: What is PAM? Explain the generation of flat-top PAM by a sample-and-hold operation and derive its spectrum. What is the aperture effect and how is it corrected? For speech of 3.4 kHz sampled at 8 kHz, find the loss at 3.4 kHz when the pulse duration is T = 0.1T_{s} and when T = T_{s}. [10 marks]

In **pulse amplitude modulation (PAM)** the amplitudes of regularly spaced pulses change in proportion to the sample values of the message.

**Flat-top PAM: sample and hold**

Two operations are done:

1. **Instantaneous sampling** of m(t) every T_{s} seconds, where f_{s} is chosen by the sampling theorem.
2. **Lengthening (holding)** each sample to a constant duration T.

The samples are lengthened because very short pulses would need a very large bandwidth.

:::fig Sample-and-hold circuit and flat-top PAM wave
type: draw
size: 460 111.4
circle 24 73 2 fill=white
text 24 81.4 "m(t)" center size=7.2
pline 26 73 52 73
pline 70 73 96 73
pline 52 73 69 81 thick
circle 52 73 1.6 fill=white
circle 70 73 1.6 fill=white
text 60 99.4 "sampling" center size=7.2
text 60 90.4 "switch" center size=7.2
pline 140 73 140 54
pline 140 36 140 17
pline 140 54 148 37 thick
circle 140 54 1.6 fill=white
circle 140 36 1.6 fill=white
text 150 42.4 "discharge" left size=6.8
text 150 34.4 "switch" left size=6.8
pline 96 73 96 47
pline 96 43 96 17
pline 88 47 104 47 thick
pline 88 43 104 43 thick
text 109 42.4 "C" left size=7.2
line 96 73 190 73 navy
line 26 17 190 17 navy
circle 24 17 2 fill=white
circle 192 73 2 fill=white
circle 192 17 2 fill=white
text 192 81.4 "s(t)" center size=7.2
dot 96 73
dot 140 73
dot 96 17
dot 140 17
line 59 17 73 17 navy
line 61.5 14 70.5 14 navy
line 64 11 68 11 navy
arrow 240 21 430 21 thin
text 435 18.4 "t" left italic size=7
arrow 240 21 240 95 thin
poly 240 21 240 65.3 248.8 65.3 248.8 21 thin fill=blue
poly 259.6 21 259.6 85.1 268.4 85.1 268.4 21 thin fill=blue
poly 279.1 21 279.1 74.1 287.9 74.1 287.9 21 thin fill=blue
poly 298.7 21 298.7 61.5 307.5 61.5 307.5 21 thin fill=blue
poly 318.2 21 318.2 59.4 327 59.4 327 21 thin fill=blue
poly 337.8 21 337.8 44.3 346.6 44.3 346.6 21 thin fill=blue
poly 357.3 21 357.3 33.1 366.1 33.1 366.1 21 thin fill=blue
poly 376.9 21 376.9 53.7 385.7 53.7 385.7 21 thin fill=blue
poly 396.4 21 396.4 75.6 405.2 75.6 405.2 21 thin fill=blue
pline 240.0 65.3 241.8 68 243.5 70.6 245.3 73.1 247.0 75.5 248.8 77.7 250.6 79.6 252.3 81.3 254.1 82.7 255.8 83.8 257.6 84.6 259.4 85.1 261.1 85.3 262.9 85.2 264.6 84.8 266.4 84.1 268.2 83.2 269.9 82.1 271.7 80.8 273.4 79.3 275.2 77.8 277.0 76.1 278.7 74.4 280.5 72.8 282.2 71.1 284.0 69.6 285.8 68.1 287.5 66.7 289.3 65.5 291.0 64.4 292.8 63.5 294.6 62.7 296.3 62.1 298.1 61.6 299.8 61.3 301.6 61 303.4 60.9 305.1 60.8 306.9 60.7 308.6 60.7 310.4 60.6 312.2 60.5 313.9 60.3 315.7 60 317.4 59.6 319.2 59 321.0 58.3 322.7 57.5 324.5 56.4 326.2 55.2 328.0 53.8 329.8 52.3 331.5 50.7 333.3 49 335.0 47.2 336.8 45.3 338.6 43.5 340.3 41.7 342.1 40 343.8 38.3 345.6 36.9 347.4 35.6 349.1 34.5 350.9 33.7 352.6 33.1 354.4 32.9 356.2 32.9 357.9 33.3 359.7 34 361.4 35 363.2 36.2 365.0 37.8 366.7 39.7 368.5 41.7 370.2 44 372.0 46.4 373.8 49 375.5 51.6 377.3 54.3 379.0 57 380.8 59.6 382.6 62.1 384.3 64.6 386.1 66.8 387.8 68.9 389.6 70.7 391.4 72.4 393.1 73.7 394.9 74.8 396.6 75.7 398.4 76.3 400.2 76.7 401.9 76.9 403.7 76.8 405.4 76.6 407.2 76.2 409.0 75.7 410.7 75.1 412.5 74.5 414.2 73.8 416.0 73.1 red
text 300 92.4 "m(t)" left italic size=7.2
dim 259.6 7 279.1 7 "Ts"
dim 318.2 7 327 7 "T"
:::

**Spectrum**

Let h(t) be a rectangular pulse of unit height and duration T. The PAM wave is

s(t) = Σ m(nT_{s}) h(t − nT_{s})

This is the convolution of the ideal sampled signal m_{δ}(t) with h(t): s(t) = m_{δ}(t) * h(t). So in the frequency domain S(f) = M_{δ}(f)H(f), and

**S(f) = f_{s} Σ M(f − kf_{s}) H(f)**

where H(f) = T sinc(fT) exp(−jπfT).

**Aperture effect**

If the PAM wave is passed through a low-pass filter of bandwidth W, the output spectrum is M(f)H(f), not M(f). The factor sinc(fT) reduces the high frequencies of the message, and the phase factor gives a delay of T/2. This distortion, caused by the finite pulse duration, is the **aperture effect**.

:::fig Aperture effect: sinc factor for T = Ts, and the equalizer response
type: draw
size: 460 108
arrow 90 17 368 17 navy
arrow 90 17 90 101 navy
pline 90.0 61.7 95.1 61.7 100.3 61.6 105.4 61.4 110.6 61.2 115.7 61 120.9 60.7 126.0 60.3 131.1 59.8 136.3 59.4 141.4 58.8 146.6 58.2 151.7 57.6 156.9 56.9 162.0 56.2 167.1 55.4 172.3 54.5 177.4 53.7 182.6 52.8 187.7 51.8 192.9 50.8 198.0 49.8 203.1 48.8 208.3 47.7 213.4 46.6 218.6 45.5 223.7 44.3 228.9 43.1 234.0 42 239.1 40.8 244.3 39.6 249.4 38.3 254.6 37.1 259.7 35.9 264.9 34.7 270.0 33.4 275.1 32.2 280.3 31 285.4 29.8 290.6 28.6 295.7 27.5 300.9 26.3 306.0 25.2 311.1 24 316.3 23 321.4 21.9 326.6 20.8 331.7 19.8 336.9 18.9 342.0 17.9 347.1 17 navy thick
pline 90.0 61.7 94.3 61.7 98.6 61.8 102.9 61.9 107.1 62 111.4 62.2 115.7 62.4 120.0 62.7 124.3 63 128.6 63.4 132.9 63.8 137.1 64.3 141.4 64.8 145.7 65.4 150.0 66 154.3 66.7 158.6 67.4 162.9 68.2 167.1 69.1 171.4 70 175.7 71.1 180.0 72.2 184.3 73.4 188.6 74.7 192.9 76.1 197.1 77.6 201.4 79.2 205.7 81 210.0 82.9 214.3 85 218.6 87.2 red thick
pline 199.3 17 199.3 78.7 hidden
pline 90.0 61.7 360.0 61.7 hidden
dot 199.3 49.5
text 207.3 51.9 "0.728" left bold size=7.5
text 84 59.1 "1" right size=7
text 199.3 7.4 "3.4 kHz" center size=7
text 347.1 7.4 "1" center size=7
text 227.7 81.2 "equalizer 1/sinc(fT)" left size=7
text 288.3 34.5 "sinc(fT)" left size=7
text 366 7 "f/fs" right size=7.4
text 95 96 "magnitude" left size=7.4
:::

**Correction:** an **equalizer** after the recovery filter raises the high frequencies. Its magnitude response is

**1/|H(f)| = 1/[T sinc(fT)] = πf/sin(πfT)**

If the duty ratio T/T_{s} is less than about 0.1, the loss is below 0.5% and the equalizer can be left out.

**Problem**

T_{s} = 1/8000 = 125 μs

(a) T = 12.5 μs: πfT = π × 3400 × 12.5 × 10^{−6} = 0.1335

sinc(fT) = sin 0.1335/0.1335 = 0.997: a loss of only **0.3% (0.026 dB)**

(b) T = 125 μs: πfT = 1.335

sinc(fT) = sin 1.335/1.335 = 0.728: a loss of **27% (2.75 dB)**, so an equalizer is needed

## Time-Division Multiplexing :: With a neat block diagram, explain a PAM time-division multiplexing system. Why is synchronisation needed? Ten signals of 5 kHz bandwidth and one synchronising pulse are multiplexed. The sampling rate is 12 kHz and the pulses are 2 μs wide. Find the gap between pulses and the minimum bandwidth. [8 marks]

A PAM pulse occupies the channel only for a small part of the sampling interval. The free time between two samples can be used by samples of other signals. In **time-division multiplexing (TDM)** several signals share one channel by being sent **one after another in different time slots**.

:::fig Time-division multiplexing system
type: draw
size: 460 145.6
text 30 127 "input 1" right size=6.8
arrow 33 129.6 46 129.6 navy
poly 46 119.6 78 119.6 78 139.6 46 139.6 thin fill=blue
text 62 127 "LPF" center size=7.2
line 78 129.6 92 129.6 navy
circle 94 129.6 2 fill=white
circle 366 129.6 2 fill=white
arrow 368 129.6 386 129.6 navy
poly 386 119.6 418 119.6 418 139.6 386 139.6 thin fill=blue
text 402 127 "LPF" center size=7.2
arrow 418 129.6 428 129.6 navy
text 430 127 "out 1" left size=6.8
text 30 95 "input 2" right size=6.8
arrow 33 97.6 46 97.6 navy
poly 46 87.6 78 87.6 78 107.6 46 107.6 thin fill=blue
text 62 95 "LPF" center size=7.2
line 78 97.6 92 97.6 navy
circle 94 97.6 2 fill=white
circle 366 97.6 2 fill=white
arrow 368 97.6 386 97.6 navy
poly 386 87.6 418 87.6 418 107.6 386 107.6 thin fill=blue
text 402 95 "LPF" center size=7.2
arrow 418 97.6 428 97.6 navy
text 430 95 "out 2" left size=6.8
text 30 27 "input N" right size=6.8
arrow 33 29.6 46 29.6 navy
poly 46 19.6 78 19.6 78 39.6 46 39.6 thin fill=blue
text 62 27 "LPF" center size=7.2
line 78 29.6 92 29.6 navy
circle 94 29.6 2 fill=white
circle 366 29.6 2 fill=white
arrow 368 29.6 386 29.6 navy
poly 386 19.6 418 19.6 418 39.6 386 39.6 thin fill=blue
text 402 27 "LPF" center size=7.2
arrow 418 29.6 428 29.6 navy
text 430 27 "out N" left size=6.8
dot 62 69.6
dot 62 63.6
dot 62 57.6
dot 402 69.6
dot 402 63.6
dot 402 57.6
line 114 79.6 96 97.6 thick
circle 114 79.6 2.4 fill=white
arrow 114 79.6 142 79.6 navy
text 108 57 "commutator" center size=6.8
poly 142 64.6 202 64.6 202 94.6 142 94.6 thin fill=cream
text 172 81.4 "pulse" center size=7
text 172 72.8 "modulator" center size=7
poly 212 64.6 248 64.6 248 94.6 212 94.6 thin fill=grey
text 230 77.1 "channel" center size=7
arrow 202 79.6 212 79.6 navy
poly 258 64.6 318 64.6 318 94.6 258 94.6 thin fill=cream
text 288 81.4 "pulse" center size=7
text 288 72.8 "demodulator" center size=7
arrow 248 79.6 258 79.6 navy
line 318 79.6 346 79.6 navy
circle 346 79.6 2.4 fill=white
line 346 79.6 364 97.6 thick
text 350 57 "decommutator" center size=6.8
text 114 7 "timing pulses" center size=6.8
arrow 114 15.6 114 53.6 thin
text 346 7 "timing pulses" center size=6.8
arrow 346 15.6 346 53.6 thin
line 148 9.6 310 9.6 hidden
text 230 15 "synchronised" center size=6.8
:::

**Working**

- Each input is first limited in frequency by a **low-pass (anti-aliasing) filter**.
- The **commutator** is an electronic switch that takes one sample from each of the N inputs in turn, at the rate f_{s} (a little more than 2W). It also **interleaves** these N samples within one sampling interval T_{s}. One full set is called a **frame**.
- The **pulse modulator** changes the multiplexed signal into a form suitable for the channel.
- At the receiver the **pulse demodulator** does the opposite operation.
- The **decommutator** works in step with the commutator and gives each sample to its own low-pass **reconstruction filter**, which recovers the message.

**Bandwidth:** N samples have to be sent in the time T_{s} of one sample, so TDM increases the bandwidth N times.

**Synchronisation:** the commutator and the decommutator must turn at the same speed and start at the same position. Otherwise the samples go to the wrong receivers. So a **synchronising pulse** (or code) is added in every frame, and the receiver uses it to find the start of the frame.

**Problem**

One frame T_{s} = 1/12 000 = 83.33 μs

It holds 10 + 1 = 11 pulses, so each time slot is 83.33/11 = 7.58 μs.

**Gap between pulses = 7.58 − 2 = 5.58 μs**

Number of pulses per second = 11 × 12 000 = 132 000

**Minimum bandwidth = ½ × 132 000 = 66 kHz**, because a channel of bandwidth B can carry at most 2B independent pulses per second

At the Nyquist rate of 10 kHz the frame is 100 μs, the slot is 9.09 μs and the gap is 7.09 μs.

| Point | TDM | FDM |
|---|---|---|
| What is shared | Time | Bandwidth |
| Signals are sent | One after another, each using the full bandwidth | At the same time, each in its own band |
| Needs | Synchronisation | Many band-pass filters and guard bands |
| Crosstalk | Small | Caused by nonlinearity |

## Pulse Position Modulation :: What is pulse position modulation? Explain, with waveforms, the generation and the detection of PPM waves. Compare PAM, PDM and PPM. [10 marks]

In **pulse-time modulation** the amplitude of the pulses stays constant and their timing carries the message.

- **Pulse-duration modulation (PDM or PWM):** the samples change the **duration** of the pulses. Long pulses use much power without carrying extra information.
- **Pulse-position modulation (PPM):** the samples change the **position** of a pulse of constant width and amplitude, measured from its unmodulated position. PPM needs less power than PDM.

The PPM wave is

**s(t) = Σ g(t − nT_{s} − k_{p}m(nT_{s}))**

where g(t) is a standard pulse and k_{p} is the sensitivity of the modulator. The pulses must not overlap, so **k_{p}|m(t)|_{max} < T_{s}/2**.

:::fig Message, PAM, PDM and PPM waves
type: draw
size: 460 189
line 110 13 110 183 cons
line 140 13 140 183 cons
line 170 13 170 183 cons
line 200 13 200 183 cons
line 230 13 230 183 cons
line 260 13 260 183 cons
line 290 13 290 183 cons
line 320 13 320 183 cons
line 350 13 350 183 cons
line 380 13 380 183 cons
arrow 110 143 400 143 thin
text 405 140.4 "t" left italic size=7
pline 110.0 164.5 112.2 165.6 114.5 166.7 116.8 167.7 119.0 168.7 121.2 169.7 123.5 170.5 125.8 171.3 128.0 172 130.2 172.6 132.5 173.2 134.8 173.6 137.0 173.9 139.2 174.1 141.5 174.2 143.8 174.2 146.0 174.1 148.2 173.9 150.5 173.7 152.8 173.3 155.0 172.9 157.2 172.4 159.5 171.8 161.8 171.2 164.0 170.6 166.2 169.9 168.5 169.2 170.8 168.5 173.0 167.9 175.2 167.2 177.5 166.6 179.8 166 182.0 165.4 184.2 164.9 186.5 164.4 188.8 164 191.0 163.6 193.2 163.3 195.5 163 197.8 162.8 200.0 162.7 202.2 162.5 204.5 162.4 206.8 162.4 209.0 162.3 211.2 162.3 213.5 162.3 215.8 162.3 218.0 162.3 220.2 162.2 222.5 162.1 224.8 162 227.0 161.9 229.2 161.7 231.5 161.5 233.8 161.2 236.0 160.9 238.2 160.5 240.5 160 242.8 159.5 245.0 158.9 247.2 158.3 249.5 157.7 251.8 157 254.0 156.3 256.2 155.6 258.5 154.8 260.8 154.1 263.0 153.3 265.2 152.6 267.5 151.9 269.8 151.3 272.0 150.7 274.2 150.2 276.5 149.7 278.8 149.3 281.0 149.1 283.2 148.9 285.5 148.8 287.8 148.8 290.0 148.9 292.2 149.1 294.5 149.4 296.8 149.9 299.0 150.4 301.2 151 303.5 151.8 305.8 152.6 308.0 153.4 310.2 154.4 312.5 155.4 314.8 156.4 317.0 157.4 319.2 158.5 321.5 159.6 323.8 160.7 326.0 161.7 328.2 162.8 330.5 163.8 332.8 164.7 335.0 165.6 337.2 166.4 339.5 167.2 341.8 167.8 344.0 168.4 346.2 168.9 348.5 169.3 350.8 169.6 353.0 169.9 355.2 170 357.5 170.1 359.8 170.1 362.0 170.1 364.2 170 366.5 169.8 368.8 169.6 371.0 169.4 373.2 169.1 375.5 168.9 377.8 168.6 380.0 168.3 red thick
text 100 155.4 "message m(t)" right size=7.2
arrow 110 103 400 103 thin
text 405 100.4 "t" left italic size=7
poly 110 103 110 122 117.5 122 117.5 103 thin fill=blue
poly 140 103 140 130.5 147.5 130.5 147.5 103 thin fill=blue
poly 170 103 170 125.7 177.5 125.7 177.5 103 thin fill=blue
poly 200 103 200 120.3 207.5 120.3 207.5 103 thin fill=blue
poly 230 103 230 119.4 237.5 119.4 237.5 103 thin fill=blue
poly 260 103 260 113 267.5 113 267.5 103 thin fill=blue
poly 290 103 290 108.2 297.5 108.2 297.5 103 thin fill=blue
poly 320 103 320 117 327.5 117 327.5 103 thin fill=blue
poly 350 103 350 126.4 357.5 126.4 357.5 103 thin fill=blue
text 100 108.4 "PAM" right bold size=7.4
arrow 110 61 400 61 thin
text 405 58.4 "t" left italic size=7
pline 110.0 61 110.0 81 125.6 81 125.6 61 140.0 61 140.0 81 162.0 81 162.0 61 170.0 61 170.0 81 188.4 81 188.4 61 200.0 61 200.0 81 214.4 81 214.4 61 230.0 61 230.0 81 243.7 81 243.7 61 260.0 61 260.0 81 268.8 81 268.8 61 290.0 61 290.0 81 295.2 81 295.2 61 320.0 61 320.0 81 331.9 81 331.9 61 350.0 61 350.0 81 368.9 81 368.9 61 380.0 61 navy thick
text 100 66.4 "PDM" right bold size=7.4
arrow 110 19 400 19 thin
text 405 16.4 "t" left italic size=7
pline 110.0 19 125.6 19 125.6 39 129.0 39 129.0 19 162.0 19 162.0 39 165.4 39 165.4 19 188.4 19 188.4 39 191.8 39 191.8 19 214.4 19 214.4 39 217.8 39 217.8 19 243.7 19 243.7 39 247.1 39 247.1 19 268.8 19 268.8 39 272.2 39 272.2 19 295.2 19 295.2 39 298.6 39 298.6 19 331.9 19 331.9 39 335.3 39 335.3 19 368.9 19 368.9 39 372.3 39 372.3 19 380.0 19 navy thick
text 100 24.4 "PPM" right bold size=7.4
dim 110 7 140 7 "Ts"
:::

**Generation of PPM**

:::fig Generation of PPM
type: draw
size: 460 84
text 22 60.4 "m(t)" center bold size=7.4
arrow 34 63 50 63 navy
poly 50 48 114 48 114 78 50 78 thin fill=blue
text 82 64.7 "sample" center size=7.2
text 82 56.1 "and hold" center size=7.2
arrow 114 63 140 63 navy
circle 149 63 9 thin fill=white
text 149 60.7 "+" center bold size=10
arrow 158 63 184 63 navy
poly 184 48 260 48 260 78 184 78 thin fill=cream
text 222 64.7 "threshold" center size=7.2
text 222 56.1 "detector" center size=7.2
arrow 260 63 296 63 navy
text 278 68.4 "PDM" center bold size=7
poly 296 48 380 48 380 78 296 78 thin fill=green
text 338 64.7 "monostable" center size=7.2
text 338 56.1 "multivibrator" center size=7.2
arrow 380 63 408 63 navy
text 412 60.4 "PPM" left bold size=7.4
poly 107 7 191 7 191 31 107 31 thin fill=pink
text 149 16.4 "sawtooth generator" center size=7.2
arrow 149 31 149 53.6 navy
:::

1. The message m(t) is sampled and held, giving a **staircase** wave.
2. A **sawtooth** wave of period T_{s} is added to the staircase.
3. The sum goes to a **threshold detector (comparator)**. It gives a pulse as long as the sum is above the threshold. The length of this pulse depends on the sample, so the output is a **PDM** wave.
4. The edge of each PDM pulse that moves with the message triggers a **monostable multivibrator**. It gives a short pulse of fixed width and amplitude. The position of this pulse follows the sample: this is the **PPM** wave.

**Detection of PPM**

:::fig Detection of PPM
type: draw
size: 460 66.6
text 24 43 "PPM" center bold size=7.4
arrow 38 45.6 54 45.6 navy
poly 54 30.6 118 30.6 118 60.6 54 60.6 thin fill=blue
text 86 47.4 "PPM to PDM" center size=7
text 86 38.8 "(flip-flop)" center size=7
poly 144 30.6 204 30.6 204 60.6 144 60.6 thin fill=cream
text 174 43.1 "integrator" center size=7
arrow 118 45.6 144 45.6 navy
poly 228 30.6 288 30.6 288 60.6 228 60.6 thin fill=cream
text 258 43.1 "sampler" center size=7
arrow 204 45.6 228 45.6 navy
poly 314 30.6 374 30.6 374 60.6 314 60.6 thin fill=green
text 344 47.4 "low-pass" center size=7
text 344 38.8 "filter" center size=7
arrow 288 45.6 314 45.6 navy
text 130 52 "PDM" center bold size=7
text 301 52 "PAM" center bold size=7
arrow 374 45.6 400 45.6 navy
text 404 43 "m(t)" left bold size=7.4
text 86 7 "timing pulses" center size=7.2
arrow 86 14.6 86 30.2 thin
text 258 7 "just before reset" center size=7.2
arrow 258 14.6 258 30.2 thin
:::

1. The received PPM wave is changed into a **PDM** wave: a flip-flop is set by a timing pulse at the start of each interval and reset by the PPM pulse.
2. The PDM wave is **integrated** for a limited time. The voltage reached is proportional to the area, and so to the duration, of each pulse.
3. The integrator output is **sampled** at a uniform rate just before it is reset. This gives a **PAM** wave.
4. A **low-pass filter** recovers the message from the PAM wave.

**Noise in PPM:** the information is in the position of the edges. If the pulses were perfectly rectangular, additive noise would have no effect. Real pulses have a finite rise time, so noise shifts the instant at which the edge crosses the threshold. A larger bandwidth gives steeper edges and less noise.

| Point | PAM | PDM | PPM |
|---|---|---|---|
| Changed by the message | Amplitude | Duration | Position |
| Amplitude and width | Width constant | Amplitude constant | Both constant |
| Transmitted power | Changes | Changes with the width | Constant |
| Noise immunity | Low | High | High |
| Synchronisation with the transmitter | Not needed for detection | Not needed | Needed |

## The Quantization Process :: What is quantization? Explain midtread and midrise quantizers. Derive the output signal-to-quantization noise ratio of a uniform quantizer and show that it increases by 6 dB for each added bit. A sinusoid of 5 V peak needs a ratio of at least 40 dB. Find the number of bits, the step size and the noise power. [10 marks]

**Quantization** is the process of changing the sample amplitude m(nT_{s}) into one of a finite set of allowed amplitudes. The amplitude range is divided into **L levels**. Every sample that falls in one interval is replaced by the level of that interval. The spacing of the levels is the **step size Δ**.

A quantizer is **uniform** if all the steps are equal, and nonuniform otherwise. There are two types of uniform quantizer:

- **Midtread:** the origin lies in the middle of a tread of the staircase, so a very small input gives zero output.
- **Midrise:** the origin lies in the middle of a rising part, so the output is never zero; it is ±Δ/2 for a small input.

:::fig Midtread and midrise quantizers, and the quantization error
type: draw
size: 460 139
arrow 30 75.6 134 75.6 thin
arrow 80 23.6 80 129.6 thin
text 136 65 "input" right size=6.8
text 84 127 "output" left size=6.8
line 36 31.6 124 119.6 hidden
pline 41.5 42.6 52.5 42.6 52.5 53.6 63.5 53.6 63.5 64.6 74.5 64.6 74.5 75.6 85.5 75.6 85.5 86.6 96.5 86.6 96.5 97.6 107.5 97.6 107.5 108.6 118.5 108.6 navy thick
text 80 7 "midtread" center bold size=7.4
arrow 170 75.6 274 75.6 thin
arrow 220 23.6 220 129.6 thin
text 276 65 "input" right size=6.8
text 224 127 "output" left size=6.8
line 176 31.6 264 119.6 hidden
pline 176.0 37.1 187.0 37.1 187.0 48.1 198.0 48.1 198.0 59.1 209.0 59.1 209.0 70.1 220.0 70.1 220.0 81.1 231.0 81.1 231.0 92.1 242.0 92.1 242.0 103.1 253.0 103.1 253.0 114.1 264.0 114.1 navy thick
text 220 7 "midrise" center bold size=7.4
arrow 300 75.6 440 75.6 thin
text 446 73 "m" left italic size=7
arrow 310 39.6 310 117.6 thin
text 306 119 "error q" left size=7
pline 316.0 59.6 340.0 91.6 340.0 59.6 364.0 91.6 364.0 59.6 388.0 91.6 388.0 59.6 412.0 91.6 412.0 59.6 436.0 91.6 red thick
text 304 89 "Δ/2" right size=6.8
text 304 57 "−Δ/2" right size=6.8
line 310 91.6 436 91.6 cons
line 310 59.6 436 59.6 cons
dim 340 45.6 364 45.6 "Δ"
text 376 7 "error" center bold size=7.4
:::

**Quantization noise**

The quantization error q = m − v is the difference between the input and output samples. For a uniform quantizer −Δ/2 ≤ q ≤ Δ/2.

If Δ is small, q can be treated as a **uniform random variable** with zero mean and density f_{Q}(q) = 1/Δ. Its variance (noise power) is

σ_{Q}² = ∫_{−Δ/2}^{Δ/2} q² (1/Δ) dq = (1/Δ)[q³/3]_{−Δ/2}^{Δ/2}

**σ_{Q}² = Δ²/12**

**Signal-to-quantization noise ratio**

For a message in the range −m_{max} to m_{max}, Δ = 2m_{max}/L. With R bits per sample, L = 2^{R}. So

Δ = 2m_{max}/2^{R}, and σ_{Q}² = (1/3) m_{max}² 2^{−2R}

If P is the average power of the message,

**(SNR)_{O} = P/σ_{Q}² = (3P/m_{max}²) 2^{2R}**

It increases exponentially with the number of bits R, and so with the bandwidth.

**Sinusoidal message:** with amplitude A_{m} = m_{max}, P = A_{m}²/2 and

(SNR)_{O} = (3/2) 2^{2R}

**10 log_{10}(SNR)_{O} = 1.8 + 6R dB**

Each extra bit adds **6 dB**.

| L | R (bits) | SNR (dB) |
|---|---|---|
| 32 | 5 | 31.8 |
| 64 | 6 | 37.8 |
| 128 | 7 | 43.8 |
| 256 | 8 | 49.8 |

**Problem**

1.8 + 6R ≥ 40 gives R ≥ 6.37, so **R = 7 bits** and L = 128 levels (the ratio is then about 43.8 dB).

Δ = 2 × 5/128 = **78.1 mV**

σ_{Q}² = Δ²/12 = (0.0781)²/12 = **5.09 × 10^{−4} V²**

## Pulse Code Modulation :: With a neat block diagram, explain the elements of a PCM system: sampling, quantization, encoding, regeneration, decoding, filtering and multiplexing. Find the bit rate of one voice channel sampled at 8 kHz with 8 bits, and of a 24-channel system with one framing bit per frame. [10 marks]

In **pulse code modulation (PCM)** the message is represented by a sequence of coded pulses. The signal is made discrete in both time and amplitude.

:::fig Elements of a PCM system
type: draw
size: 460 179.4
text 20 143.4 "m(t)" center bold size=7.4
arrow 32 146 48 146 navy
poly 48 131 108 131 108 161 48 161 thin fill=blue
text 78 147.8 "low-pass" center size=7
text 78 139.2 "filter" center size=7
poly 132 131 188 131 188 161 132 161 thin fill=cream
text 160 143.5 "sampler" center size=7
arrow 108 146 132 146 navy
poly 212 131 272 131 272 161 212 161 thin fill=cream
text 242 143.5 "quantizer" center size=7
arrow 188 146 212 146 navy
poly 296 131 352 131 352 161 296 161 thin fill=green
text 324 143.5 "encoder" center size=7
arrow 272 146 296 146 navy
arrow 352 146 384 146 navy
text 388 147.4 "PCM" left bold size=7.4
text 388 138.4 "signal" left size=7.2
text 200 167.4 "(a) transmitter" center bold size=7.4
arrow 48 86 72 86 navy
poly 74 71 146 71 146 101 74 101 thin fill=pink
text 110 87.8 "regenerative" center size=7
text 110 79.2 "repeater" center size=7
poly 190 71 262 71 262 101 190 101 thin fill=pink
text 226 87.8 "regenerative" center size=7
text 226 79.2 "repeater" center size=7
arrow 146 86 190 86 navy
arrow 262 86 300 86 navy
dot 310 86
dot 318 86
dot 326 86
arrow 336 86 384 86 navy
text 388 83.4 "to receiver" left size=7.2
text 200 107.4 "(b) transmission path" center bold size=7.4
text 44 83.4 "line" right size=7.2
arrow 28 22 40 22 navy
poly 40 7 116 7 116 37 40 37 thin fill=pink
text 78 23.8 "regeneration" center size=7
text 78 15.2 "circuit" center size=7
poly 140 7 196 7 196 37 140 37 thin fill=green
text 168 19.5 "decoder" center size=7
arrow 116 22 140 22 navy
poly 220 7 292 7 292 37 220 37 thin fill=blue
text 256 23.8 "reconstruction" center size=7
text 256 15.2 "filter" center size=7
arrow 196 22 220 22 navy
arrow 292 22 330 22 navy
text 334 19.4 "destination" left size=7.2
text 200 43.4 "(c) receiver" center bold size=7.4
:::

**Transmitter**

- **Low-pass filter:** removes the frequencies above W, to prevent aliasing.
- **Sampling:** narrow pulses sample the message at a rate greater than 2W. For telephone speech W is about 3.4 kHz and f_{s} = 8 kHz.
- **Quantization:** each sample is rounded to the nearest of L levels. For speech a **nonuniform quantizer** is used, with small steps for weak signals and large steps for loud ones. It is the same as passing the signal through a **compressor** followed by a uniform quantizer. The receiver has an **expander**; the two together are called a **compander**.
- **Encoding:** each quantized level is changed into a binary **code word** of R bits, where L = 2^{R}. Binary symbols are used because they are easy to regenerate and resist noise well. A **line code** then gives the electrical shape of the bits.

**Compression laws** (m and v are normalised input and output)

- μ-law (North America, Japan): |v| = log(1 + μ|m|)/log(1 + μ), with μ = 255
- A-law (Europe, India): |v| = A|m|/(1 + log A) for 0 ≤ |m| ≤ 1/A, and (1 + log(A|m|))/(1 + log A) for 1/A ≤ |m| ≤ 1, with A = 87.6

**Transmission path: regeneration**

The greatest advantage of PCM is that distortion and noise do not add up along the path. **Regenerative repeaters** placed along the line do three things:

:::fig Regenerative repeater
type: draw
size: 460 87.4
arrow 8 61 48 61 navy
text 24 75.4 "distorted" center size=7.2
text 24 67.4 "pulses" center size=7.2
poly 48 46 124 46 124 76 48 76 thin fill=blue
text 86 62.8 "amplifier and" center size=7
text 86 54.2 "equalizer" center size=7
poly 194 46 278 46 278 76 194 76 thin fill=green
text 236 62.8 "decision-making" center size=7
text 236 54.2 "device" center size=7
arrow 124 61 194 61 navy
line 278 61 330 61 navy
arrow 300 61 372 61 navy
text 376 62.4 "regenerated" left size=7.2
text 376 53.4 "pulses" left size=7.2
dot 156 61
line 156 61 156 19 navy
arrow 156 19 192 19 navy
poly 192 7 280 7 280 31 192 31 thin fill=cream
text 236 16.4 "timing circuit" center size=7.2
arrow 236 31 236 45.6 navy
:::

1. **Equalization:** shapes the received pulses to correct the distortion of the line.
2. **Timing:** recovers a clock from the pulses, so that they are sampled where the S/N ratio is greatest.
3. **Decision making:** compares each sample with a threshold, decides between 1 and 0, and sends a new clean pulse.

**Receiver**

- **Regeneration:** the pulses are cleaned and reshaped once more.
- **Decoding:** the bits are grouped into code words, and each word gives a pulse whose amplitude is the sum of the weights of its bits (a quantized PAM signal). The expander follows.
- **Filtering:** a low-pass filter of cut-off W recovers the message.

**Multiplexing:** several PCM sources can be interleaved in time. As the number of sources grows, the time slot and pulses of each become shorter, so there is a limit to the number. The transmitter and receiver must be **synchronised**, usually by a framing bit or word in each frame.

**Problem**

One channel: 8000 × 8 = **64 kb/s**

24 channels: one frame has 24 × 8 + 1 = 193 bits and lasts 1/8000 s = 125 μs

Bit rate = 193 × 8000 = **1.544 Mb/s**, and each bit lasts 1/(1.544 × 10⁶) = 0.648 μs

This is the T1 carrier system.

## Line Codes and Differential Encoding :: Explain the unipolar NRZ, polar NRZ, unipolar RZ, bipolar RZ and Manchester line codes. Draw them for the data 1 0 1 1 0 0 1 0. Explain differential encoding for the same data with reference bit 1. [8 marks]

A **line code** is the electrical form in which a binary sequence is sent over the channel. It decides the bandwidth, the dc content and how easily the clock can be recovered.

:::fig Line codes for the data 1 0 1 1 0 0 1 0
type: draw
size: 460 232.4
line 120 7 120 215 cons
line 154 7 154 215 cons
line 188 7 188 215 cons
line 222 7 222 215 cons
line 256 7 256 215 cons
line 290 7 290 215 cons
line 324 7 324 215 cons
line 358 7 358 215 cons
line 392 7 392 215 cons
text 137 220.4 "1" center bold size=8
text 171 220.4 "0" center bold size=8
text 205 220.4 "1" center bold size=8
text 239 220.4 "1" center bold size=8
text 273 220.4 "0" center bold size=8
text 307 220.4 "0" center bold size=8
text 341 220.4 "1" center bold size=8
text 375 220.4 "0" center bold size=8
text 112 220.4 "data" right bold size=7.4
arrow 120 191 402 191 thin
pline 120.0 205 137.0 205 137.0 205 154.0 205 154.0 191 171.0 191 171.0 191 188.0 191 188.0 205 205.0 205 205.0 205 222.0 205 222.0 205 239.0 205 239.0 205 256.0 205 256.0 191 273.0 191 273.0 191 290.0 191 290.0 191 307.0 191 307.0 191 324.0 191 324.0 205 341.0 205 341.0 205 358.0 205 358.0 191 375.0 191 375.0 191 392.0 191 navy thick
text 112 191.4 "unipolar NRZ" right size=7.2
arrow 120 151 402 151 thin
pline 120.0 162 137.0 162 137.0 162 154.0 162 154.0 140 171.0 140 171.0 140 188.0 140 188.0 162 205.0 162 205.0 162 222.0 162 222.0 162 239.0 162 239.0 162 256.0 162 256.0 140 273.0 140 273.0 140 290.0 140 290.0 140 307.0 140 307.0 140 324.0 140 324.0 162 341.0 162 341.0 162 358.0 162 358.0 140 375.0 140 375.0 140 392.0 140 navy thick
text 112 151.4 "polar NRZ" right size=7.2
arrow 120 109 402 109 thin
pline 120.0 123 137.0 123 137.0 109 154.0 109 154.0 109 171.0 109 171.0 109 188.0 109 188.0 123 205.0 123 205.0 109 222.0 109 222.0 123 239.0 123 239.0 109 256.0 109 256.0 109 273.0 109 273.0 109 290.0 109 290.0 109 307.0 109 307.0 109 324.0 109 324.0 123 341.0 123 341.0 109 358.0 109 358.0 109 375.0 109 375.0 109 392.0 109 navy thick
text 112 109.4 "unipolar RZ" right size=7.2
arrow 120 69 402 69 thin
pline 120.0 80 137.0 80 137.0 69 154.0 69 154.0 69 171.0 69 171.0 69 188.0 69 188.0 58 205.0 58 205.0 69 222.0 69 222.0 80 239.0 80 239.0 69 256.0 69 256.0 69 273.0 69 273.0 69 290.0 69 290.0 69 307.0 69 307.0 69 324.0 69 324.0 58 341.0 58 341.0 69 358.0 69 358.0 69 375.0 69 375.0 69 392.0 69 navy thick
text 112 69.4 "bipolar RZ (AMI)" right size=7.2
arrow 120 25 402 25 thin
pline 120.0 36 137.0 36 137.0 14 154.0 14 154.0 14 171.0 14 171.0 36 188.0 36 188.0 36 205.0 36 205.0 14 222.0 14 222.0 36 239.0 36 239.0 14 256.0 14 256.0 14 273.0 14 273.0 36 290.0 36 290.0 14 307.0 14 307.0 36 324.0 36 324.0 36 341.0 36 341.0 14 358.0 14 358.0 14 375.0 14 375.0 36 392.0 36 navy thick
text 112 25.4 "Manchester" right size=7.2
:::

| Line code | Symbol 1 | Symbol 0 | Remarks |
|---|---|---|---|
| Unipolar NRZ (on–off) | +A for the whole bit | 0 | Simple; has a dc component that wastes power |
| Polar NRZ | +A | −A | Easy to generate; large power near zero frequency |
| Unipolar RZ | +A for half the bit, then 0 | 0 | Has a spectral line at 1/T_{b} that helps to recover the clock; needs 3 dB more power than polar RZ for the same error rate |
| Bipolar RZ (AMI) | +A and −A alternately, for half the bit | 0 | No dc component; low power at low frequencies; an error can be noticed when the alternation is broken |
| Split-phase (Manchester) | +A in the first half, −A in the second | −A in the first half, +A in the second | No dc component for any data; always has a transition in the middle; needs about twice the bandwidth |

**Requirements of a good line code**

- small bandwidth and no dc component
- enough transitions for clock recovery, even in long runs of 1s or 0s
- some error-detecting ability and good noise immunity

**Differential encoding**

The information is put in the **transitions** of the signal, not in its level. The rule is:

- a **0** in the input is shown by a **change** of level;
- a **1** in the input is shown by **no change**.

One reference bit is needed at the start.

| Input b_{k} | – | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|
| Encoded d_{k} | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

**Decoding:** the receiver compares two neighbouring bits. If they are the same, the input was 1; if they are different, it was 0. From 1 1 0 0 0 1 0 0 1 we get 1 0 1 1 0 0 1 0, the original data.

**Advantage:** if the whole signal is inverted in the channel, the transitions do not change. So the data is still decoded correctly.

# Module 5: Baseband Transmission and Noise

## Baseband Transmission and Intersymbol Interference :: What is baseband transmission? With a block diagram of a baseband binary data system, derive the expression for intersymbol interference (ISI). How can it be reduced? [8 marks]

**Baseband transmission** is the sending of digital data directly as pulses over a low-pass channel, such as a cable, without a sine-wave carrier.

Two things cause bit errors in such a system: **channel noise** and **intersymbol interference (ISI)**. ISI appears because the channel is **dispersive**: its bandwidth is limited, so each pulse spreads in time and overlaps the neighbouring bits.

:::fig Baseband binary data transmission system
type: draw
size: 460 100
text 18 51 "bk" center bold size=7.4
arrow 26 53.6 38 53.6 navy
poly 38 38.6 94 38.6 94 68.6 38 68.6 thin fill=blue
text 66 55.5 "pulse-ampl." center size=6.8
text 66 46.9 "modulator" center size=6.8
poly 112 38.6 168 38.6 168 68.6 112 68.6 thin fill=blue
text 140 55.5 "transmit" center size=6.8
text 140 46.9 "filter g(t)" center size=6.8
arrow 94 53.6 112 53.6 navy
poly 186 38.6 242 38.6 242 68.6 186 68.6 thin fill=grey
text 214 55.5 "channel" center size=6.8
text 214 46.9 "h(t)" center size=6.8
arrow 168 53.6 186 53.6 navy
text 103 60 "ak" center size=7.2
text 177 60 "x(t)" center size=7.2
arrow 242 53.6 262 53.6 navy
circle 270 53.6 8 thin fill=white
text 270 51.3 "+" center bold size=10
arrow 270 17.6 270 45.2 navy
text 270 7 "noise w(t)" center size=7.2
arrow 278 53.6 296 53.6 navy
poly 296 38.6 352 38.6 352 68.6 296 68.6 thin fill=green
text 324 55.5 "receive" center size=6.8
text 324 46.9 "filter c(t)" center size=6.8
line 352 53.6 366 53.6 navy
text 360 60 "y(t)" center size=7.2
pline 366 53.6 373 53.6
pline 385 53.6 392 53.6
pline 373 53.6 384 61.6 thick
circle 373 53.6 1.6 fill=white
circle 385 53.6 1.6 fill=white
text 379 37 "t = iTb" center size=6.8
arrow 392 53.6 400 53.6 navy
poly 400 38.6 448 38.6 448 68.6 400 68.6 thin fill=cream
text 424 55.5 "decision" center size=6.8
text 424 46.9 "device" center size=6.8
arrow 424 17.6 424 38.2 navy
text 424 7 "threshold" center size=7.2
arrow 424 68.6 424 85.6 navy
text 424 88 "bit 1 or 0" center size=7.2
:::

**Derivation**

The binary data b_{k} of bit duration T_{b} is changed into a sequence of amplitudes:

a_{k} = +1 if b_{k} is 1, and a_{k} = −1 if b_{k} is 0

The transmit filter of impulse response g(t) gives

x(t) = Σ a_{k} g(t − kT_{b})

This passes through the channel h(t), noise w(t) is added, and the receive filter c(t) follows. The output is

y(t) = μ Σ a_{k} p(t − kT_{b}) + n(t)

Here μp(t) = g(t) * h(t) * c(t) is the overall pulse, scaled so that **p(0) = 1**, and n(t) is the noise after the receive filter.

The output is sampled at t_{i} = iT_{b}:

y(t_{i}) = μ Σ a_{k} p[(i − k)T_{b}] + n(t_{i})

Separating the term k = i,

**y(t_{i}) = μa_{i} + μ Σ_{k≠i} a_{k} p[(i − k)T_{b}] + n(t_{i})**

| Term | Meaning |
|---|---|
| μa_{i} | The wanted bit |
| μ Σ_{k≠i} a_{k} p[(i − k)T_{b}] | Effect of all the other bits on this bit: the **ISI** |
| n(t_{i}) | Noise sample |

Without ISI and noise, y(t_{i}) = μa_{i} and the bit is decided correctly.

:::fig Spread pulses overlap at the sampling instants
type: draw
size: 460 101
arrow 60 23.6 410 23.6 thin
text 414 21 "t" left italic size=7
pline 60.0 23.8 63.4 23.9 66.8 24 70.2 24.2 73.6 24.5 77.0 24.9 80.4 25.4 83.8 26.1 87.2 27.1 90.6 28.3 94.0 29.8 97.4 31.7 100.8 34 104.2 36.8 107.6 40 111.0 43.6 114.4 47.6 117.8 52 121.2 56.5 124.6 61.2 128.0 65.9 131.4 70.3 134.8 74.4 138.2 77.9 141.6 80.6 145.0 82.5 148.4 83.5 151.8 83.5 155.2 83.1 158.6 82.2 162.0 81 165.4 79.4 168.8 77.4 172.2 75.2 175.6 72.6 179.0 69.9 182.4 67 185.8 64 189.2 61 192.6 57.9 196.0 54.9 199.4 51.9 202.8 49 206.2 46.3 209.6 43.7 213.0 41.3 216.4 39 219.8 37 223.2 35.1 226.6 33.5 230.0 32 233.4 30.7 236.8 29.5 240.2 28.5 243.6 27.6 247.0 26.9 250.4 26.3 253.8 25.8 257.2 25.3 260.6 25 264.0 24.7 267.4 24.5 270.8 24.3 274.2 24.1 277.6 24 281.0 23.9 284.4 23.8 287.8 23.8 291.2 23.7 294.6 23.7 298.0 23.7 301.4 23.7 304.8 23.6 308.2 23.6 311.6 23.6 315.0 23.6 318.4 23.6 321.8 23.6 325.2 23.6 328.6 23.6 332.0 23.6 335.4 23.6 338.8 23.6 342.2 23.6 345.6 23.6 349.0 23.6 352.4 23.6 355.8 23.6 359.2 23.6 362.6 23.6 366.0 23.6 369.4 23.6 372.8 23.6 376.2 23.6 379.6 23.6 383.0 23.6 386.4 23.6 389.8 23.6 393.2 23.6 396.6 23.6 400.0 23.6 navy thick
pline 60.0 23.6 63.4 23.6 66.8 23.6 70.2 23.6 73.6 23.6 77.0 23.6 80.4 23.6 83.8 23.6 87.2 23.6 90.6 23.6 94.0 23.6 97.4 23.6 100.8 23.6 104.2 23.6 107.6 23.6 111.0 23.6 114.4 23.6 117.8 23.6 121.2 23.7 124.6 23.7 128.0 23.7 131.4 23.8 134.8 23.9 138.2 24.1 141.6 24.3 145.0 24.6 148.4 25.1 151.8 25.7 155.2 26.5 158.6 27.5 162.0 28.9 165.4 30.6 168.8 32.6 172.2 35.1 175.6 38 179.0 41.4 182.4 45.2 185.8 49.4 189.2 53.8 192.6 58.5 196.0 63.2 199.4 67.8 202.8 72.1 206.2 75.9 209.6 79.1 213.0 81.5 216.4 83 219.8 83.6 223.2 83.4 226.6 82.8 230.0 81.8 233.4 80.4 236.8 78.6 240.2 76.5 243.6 74.1 247.0 71.5 250.4 68.7 253.8 65.8 257.2 62.8 260.6 59.7 264.0 56.7 267.4 53.6 270.8 50.7 274.2 47.9 277.6 45.2 281.0 42.7 284.4 40.3 287.8 38.2 291.2 36.2 294.6 34.4 298.0 32.8 301.4 31.4 304.8 30.2 308.2 29.1 311.6 28.1 315.0 27.3 318.4 26.6 321.8 26.1 325.2 25.6 328.6 25.2 332.0 24.9 335.4 24.6 338.8 24.4 342.2 24.2 345.6 24.1 349.0 24 352.4 23.9 355.8 23.8 359.2 23.8 362.6 23.7 366.0 23.7 369.4 23.7 372.8 23.6 376.2 23.6 379.6 23.6 383.0 23.6 386.4 23.6 389.8 23.6 393.2 23.6 396.6 23.6 400.0 23.6 red thick
pline 60.0 23.6 63.4 23.6 66.8 23.6 70.2 23.6 73.6 23.6 77.0 23.6 80.4 23.6 83.8 23.6 87.2 23.6 90.6 23.6 94.0 23.6 97.4 23.6 100.8 23.6 104.2 23.6 107.6 23.6 111.0 23.6 114.4 23.6 117.8 23.6 121.2 23.6 124.6 23.6 128.0 23.6 131.4 23.6 134.8 23.6 138.2 23.6 141.6 23.6 145.0 23.6 148.4 23.6 151.8 23.6 155.2 23.6 158.6 23.6 162.0 23.6 165.4 23.6 168.8 23.6 172.2 23.6 175.6 23.6 179.0 23.6 182.4 23.6 185.8 23.6 189.2 23.6 192.6 23.7 196.0 23.7 199.4 23.8 202.8 23.8 206.2 24 209.6 24.2 213.0 24.4 216.4 24.8 219.8 25.3 223.2 26 226.6 26.9 230.0 28 233.4 29.5 236.8 31.4 240.2 33.6 243.6 36.3 247.0 39.4 250.4 42.9 253.8 46.9 257.2 51.2 260.6 55.7 264.0 60.4 267.4 65.1 270.8 69.6 274.2 73.7 277.6 77.3 281.0 80.2 284.4 82.3 287.8 83.4 291.2 83.6 294.6 83.2 298.0 82.4 301.4 81.2 304.8 79.7 308.2 77.8 311.6 75.6 315.0 73.1 318.4 70.4 321.8 67.6 325.2 64.6 328.6 61.5 332.0 58.5 335.4 55.4 338.8 52.4 342.2 49.5 345.6 46.8 349.0 44.2 352.4 41.7 355.8 39.4 359.2 37.3 362.6 35.4 366.0 33.7 369.4 32.2 372.8 30.9 376.2 29.7 379.6 28.7 383.0 27.8 386.4 27 389.8 26.4 393.2 25.9 396.6 25.4 400.0 25 thick
line 150 17.6 150 91.6 hidden
text 150 7 "(i − 1)Tb" center size=7.2
line 220 17.6 220 91.6 hidden
text 220 7 "iTb" center size=7.2
line 290 17.6 290 91.6 hidden
text 290 7 "(i + 1)Tb" center size=7.2
dot 220 36.9
dot 220 25.3
dot 220 83.6
text 226 89 "wanted sample" left size=7.2
text 338 71 "ISI from the neighbours" left size=7.2
arrow 336 72.6 224 40.6 thin
:::

**Example:** p(0) = 1, p(T_{b}) = 0.2 and p(−T_{b}) = −0.1. In the worst case the neighbours reduce the wanted sample by 0.2 + 0.1 = 0.3. So the sample is only 0.7μ in place of μ, and less noise is enough to cause an error.

**How to reduce ISI**

- Choose the transmit and receive filters so that the overall pulse p(t) satisfies **Nyquist's criterion**: zero at all the other sampling instants.
- Use an **equalizer** at the receiver to correct the channel.
- Use a channel with more bandwidth, or a lower bit rate.

## Nyquist Criterion for Distortionless Transmission :: State and derive the Nyquist criterion for distortionless baseband transmission. Explain the ideal Nyquist channel and the raised cosine spectrum. Data is sent at 56 kb/s. Find the bandwidth for roll-off factors 0.25, 0.5, 0.75 and 1. [10 marks]

**Criterion in the time domain**

There is no ISI if the overall pulse is zero at the sampling instants of all the other bits:

**p(iT_{b} − kT_{b}) = 1 for i = k, and 0 for i ≠ k**

Then y(t_{i}) = μa_{i} when there is no noise.

**Criterion in the frequency domain**

Sampling p(t) every T_{b} seconds repeats its spectrum at multiples of the bit rate R_{b} = 1/T_{b}:

P_{δ}(f) = R_{b} Σ P(f − nR_{b}), n = −∞ to ∞

The sampled pulse is also an impulse train whose weights are the samples:

P_{δ}(f) = ∫_{−∞}^{∞} Σ p(mT_{b}) δ(t − mT_{b}) exp(−j2πft) dt

If the time-domain condition holds, only the term m = 0 remains, with p(0) = 1. So P_{δ}(f) = 1, and

**Σ P(f − nR_{b}) = T_{b}**

**Statement:** the function P(f) removes ISI for samples taken at intervals T_{b} if the sum of all its copies, shifted by multiples of R_{b}, is a constant.

**Ideal Nyquist channel**

The simplest solution is a rectangular P(f):

P(f) = 1/(2W) for −W < f < W, and 0 for |f| > W, with **W = R_{b}/2**

Its pulse is **p(t) = sinc(2Wt)**, which is zero at t = ±T_{b}, ±2T_{b}, …

R_{b} = 2W is the **Nyquist rate**, and W is the **Nyquist bandwidth**: the least bandwidth that can carry R_{b} bits per second without ISI.

Two practical difficulties:

1. The filter needs a flat response with a vertical cut-off at ±W, which cannot be built.
2. p(t) falls only as 1/|t|. So a small error in the sampling time gives large ISI.

**Raised cosine spectrum**

P(f) has a flat part and a roll-off part of cosine shape:

- P(f) = 1/(2W) for 0 ≤ |f| < f_{1}
- P(f) = [1/(4W)]{1 − sin[π(|f| − W)/(2W − 2f_{1})]} for f_{1} ≤ |f| < 2W − f_{1}
- P(f) = 0 for |f| ≥ 2W − f_{1}

The **roll-off factor** is α = 1 − f_{1}/W, between 0 and 1.

:::fig Raised cosine spectrum and its pulse for roll-off factors 0, 0.5 and 1
type: draw
size: 460 110.6
arrow 20 18.6 208 18.6 thin
arrow 110 18.6 110 104.6 thin
pline 20.0 18.6 21.1 18.6 22.3 18.6 23.4 18.6 24.5 18.6 25.6 18.6 26.8 18.6 27.9 18.6 29.0 18.6 30.1 18.6 31.2 18.6 32.4 18.6 33.5 18.6 34.6 18.6 35.8 18.6 36.9 18.6 38.0 18.6 39.1 18.6 40.2 18.6 41.4 18.6 42.5 18.6 43.6 18.6 44.8 18.6 45.9 18.6 47.0 18.6 48.1 18.6 49.2 18.6 50.4 18.9 51.5 19.5 52.6 20.3 53.7 21.3 54.9 22.6 56.0 24.2 57.1 25.9 58.2 27.9 59.4 30.1 60.5 32.4 61.6 34.9 62.8 37.6 63.9 40.4 65.0 43.3 66.1 46.2 67.2 49.3 68.4 52.4 69.5 55.4 70.6 58.5 71.8 61.6 72.9 64.5 74.0 67.5 75.1 70.3 76.2 73 77.4 75.5 78.5 77.9 79.6 80.2 80.8 82.2 81.9 84 83.0 85.6 84.1 87 85.2 88.1 86.4 89 87.5 89.6 88.6 89.9 89.8 90 90.9 90 92.0 90 93.1 90 94.2 90 95.4 90 96.5 90 97.6 90 98.8 90 99.9 90 101.0 90 102.1 90 103.2 90 104.4 90 105.5 90 106.6 90 107.8 90 108.9 90 110.0 90 111.1 90 112.2 90 113.4 90 114.5 90 115.6 90 116.8 90 117.9 90 119.0 90 120.1 90 121.3 90 122.4 90 123.5 90 124.6 90 125.7 90 126.9 90 128.0 90 129.1 90 130.2 90 131.4 89.9 132.5 89.6 133.6 89 134.8 88.1 135.9 87 137.0 85.6 138.1 84 139.2 82.2 140.4 80.2 141.5 77.9 142.6 75.5 143.8 73 144.9 70.3 146.0 67.5 147.1 64.5 148.2 61.6 149.4 58.5 150.5 55.4 151.6 52.4 152.8 49.3 153.9 46.2 155.0 43.3 156.1 40.4 157.2 37.6 158.4 34.9 159.5 32.4 160.6 30.1 161.8 27.9 162.9 25.9 164.0 24.2 165.1 22.6 166.2 21.3 167.4 20.3 168.5 19.5 169.6 18.9 170.7 18.6 171.9 18.6 173.0 18.6 174.1 18.6 175.2 18.6 176.4 18.6 177.5 18.6 178.6 18.6 179.8 18.6 180.9 18.6 182.0 18.6 183.1 18.6 184.3 18.6 185.4 18.6 186.5 18.6 187.6 18.6 188.7 18.6 189.9 18.6 191.0 18.6 192.1 18.6 193.2 18.6 194.4 18.6 195.5 18.6 196.6 18.6 197.8 18.6 198.9 18.6 200.0 18.6 red thick
pline 20.0 18.6 21.1 18.6 22.3 18.6 23.4 18.6 24.5 18.6 25.6 18.6 26.8 18.6 27.9 18.6 29.0 18.6 30.1 18.7 31.2 18.8 32.4 19.1 33.5 19.3 34.6 19.7 35.8 20.1 36.9 20.6 38.0 21.1 39.1 21.7 40.2 22.4 41.4 23.1 42.5 23.9 43.6 24.7 44.8 25.6 45.9 26.5 47.0 27.5 48.1 28.6 49.2 29.7 50.4 30.8 51.5 32 52.6 33.2 53.7 34.5 54.9 35.8 56.0 37.1 57.1 38.5 58.2 39.9 59.4 41.3 60.5 42.7 61.6 44.2 62.8 45.7 63.9 47.2 65.0 48.7 66.1 50.3 67.2 51.8 68.4 53.3 69.5 54.9 70.6 56.4 71.8 58 72.9 59.5 74.0 61 75.1 62.5 76.2 64 77.4 65.5 78.5 66.9 79.6 68.4 80.8 69.8 81.9 71.1 83.0 72.5 84.1 73.8 85.2 75.1 86.4 76.3 87.5 77.5 88.6 78.7 89.8 79.8 90.9 80.8 92.0 81.8 93.1 82.8 94.2 83.7 95.4 84.5 96.5 85.3 97.6 86.1 98.8 86.7 99.9 87.4 101.0 87.9 102.1 88.4 103.2 88.8 104.4 89.2 105.5 89.5 106.6 89.7 107.8 89.9 108.9 90 110.0 90 111.1 90 112.2 89.9 113.4 89.7 114.5 89.5 115.6 89.2 116.8 88.8 117.9 88.4 119.0 87.9 120.1 87.4 121.3 86.7 122.4 86.1 123.5 85.3 124.6 84.5 125.7 83.7 126.9 82.8 128.0 81.8 129.1 80.8 130.2 79.8 131.4 78.7 132.5 77.5 133.6 76.3 134.8 75.1 135.9 73.8 137.0 72.5 138.1 71.1 139.2 69.8 140.4 68.4 141.5 66.9 142.6 65.5 143.8 64 144.9 62.5 146.0 61 147.1 59.5 148.2 58 149.4 56.4 150.5 54.9 151.6 53.3 152.8 51.8 153.9 50.3 155.0 48.7 156.1 47.2 157.2 45.7 158.4 44.2 159.5 42.7 160.6 41.3 161.8 39.9 162.9 38.5 164.0 37.1 165.1 35.8 166.2 34.5 167.4 33.2 168.5 32 169.6 30.8 170.7 29.7 171.9 28.6 173.0 27.5 174.1 26.5 175.2 25.6 176.4 24.7 177.5 23.9 178.6 23.1 179.8 22.4 180.9 21.7 182.0 21.1 183.1 20.6 184.3 20.1 185.4 19.7 186.5 19.3 187.6 19.1 188.7 18.8 189.9 18.7 191.0 18.6 192.1 18.6 193.2 18.6 194.4 18.6 195.5 18.6 196.6 18.6 197.8 18.6 198.9 18.6 200.0 18.6 thick
pline 69.1 18.6 69.1 90 150.9 90 150.9 18.6 navy
text 28.2 7 "−2W" center size=7.2
text 69.1 7 "−W" center size=7.2
text 110 7 "0" center size=7.2
text 150.9 7 "W" center size=7.2
text 191.8 7 "2W" center size=7.2
text 115 97.4 "2W·P(f)" left bold size=7.2
text 154.9 80.3 "α = 0" left size=6.8
text 176.3 41.7 "α = 1" left size=6.8
line 175.5 42.9 166.5 40.7 thin
text 165.2 60.3 "α = 0.5" left size=6.8
line 164.4 61.5 155 48.6 thin
arrow 250 27.6 438 27.6 thin
arrow 340 8.6 340 104.6 thin
pline 250.0 22.7 251.1 23.1 252.2 23.7 253.4 24.3 254.5 25 255.6 25.7 256.8 26.5 257.9 27.4 259.0 28.3 260.1 29.1 261.2 30 262.4 30.9 263.5 31.7 264.6 32.5 265.8 33.3 266.9 34 268.0 34.5 269.1 35 270.2 35.4 271.4 35.6 272.5 35.7 273.6 35.7 274.8 35.6 275.9 35.3 277.0 34.8 278.1 34.3 279.2 33.6 280.4 32.7 281.5 31.8 282.6 30.7 283.8 29.5 284.9 28.3 286.0 27 287.1 25.6 288.2 24.2 289.4 22.9 290.5 21.5 291.6 20.2 292.8 18.9 293.9 17.8 295.0 16.7 296.1 15.8 297.2 15 298.4 14.4 299.5 14 300.6 13.9 301.8 13.9 302.9 14.2 304.0 14.7 305.1 15.5 306.2 16.5 307.4 17.9 308.5 19.4 309.6 21.3 310.8 23.4 311.9 25.7 313.0 28.3 314.1 31 315.2 34 316.4 37.1 317.5 40.4 318.6 43.8 319.8 47.3 320.9 50.8 322.0 54.4 323.1 58 324.2 61.5 325.4 65 326.5 68.4 327.6 71.6 328.8 74.7 329.9 77.6 331.0 80.2 332.1 82.7 333.2 84.8 334.4 86.7 335.5 88.2 336.6 89.4 337.8 90.3 338.9 90.8 340.0 91 341.1 90.8 342.2 90.3 343.4 89.4 344.5 88.2 345.6 86.7 346.8 84.8 347.9 82.7 349.0 80.2 350.1 77.6 351.2 74.7 352.4 71.6 353.5 68.4 354.6 65 355.8 61.5 356.9 58 358.0 54.4 359.1 50.8 360.2 47.3 361.4 43.8 362.5 40.4 363.6 37.1 364.8 34 365.9 31 367.0 28.3 368.1 25.7 369.2 23.4 370.4 21.3 371.5 19.4 372.6 17.9 373.8 16.5 374.9 15.5 376.0 14.7 377.1 14.2 378.2 13.9 379.4 13.9 380.5 14 381.6 14.4 382.8 15 383.9 15.8 385.0 16.7 386.1 17.8 387.2 18.9 388.4 20.2 389.5 21.5 390.6 22.9 391.8 24.2 392.9 25.6 394.0 27 395.1 28.3 396.2 29.5 397.4 30.7 398.5 31.8 399.6 32.7 400.8 33.6 401.9 34.3 403.0 34.8 404.1 35.3 405.2 35.6 406.4 35.7 407.5 35.7 408.6 35.6 409.8 35.4 410.9 35 412.0 34.5 413.1 34 414.2 33.3 415.4 32.5 416.5 31.7 417.6 30.9 418.8 30 419.9 29.1 421.0 28.3 422.1 27.4 423.2 26.5 424.4 25.7 425.5 25 426.6 24.3 427.8 23.7 428.9 23.1 430.0 22.7 navy
pline 250.0 27.8 251.1 27.8 252.2 27.8 253.4 27.7 254.5 27.7 255.6 27.6 256.8 27.6 257.9 27.6 259.0 27.6 260.1 27.6 261.2 27.7 262.4 27.7 263.5 27.8 264.6 27.9 265.8 28 266.9 28.1 268.0 28.2 269.1 28.4 270.2 28.5 271.4 28.6 272.5 28.8 273.6 28.9 274.8 29 275.9 29.1 277.0 29.1 278.1 29.1 279.2 29 280.4 28.9 281.5 28.7 282.6 28.5 283.8 28.2 284.9 27.8 286.0 27.4 287.1 26.9 288.2 26.3 289.4 25.7 290.5 25.1 291.6 24.4 292.8 23.7 293.9 22.9 295.0 22.2 296.1 21.5 297.2 20.9 298.4 20.3 299.5 19.8 300.6 19.5 301.8 19.2 302.9 19.1 304.0 19.2 305.1 19.5 306.2 20 307.4 20.7 308.5 21.7 309.6 22.9 310.8 24.4 311.9 26.1 313.0 28.1 314.1 30.4 315.2 32.8 316.4 35.6 317.5 38.5 318.6 41.6 319.8 44.9 320.9 48.3 322.0 51.8 323.1 55.3 324.2 58.9 325.4 62.5 326.5 66.1 327.6 69.5 328.8 72.8 329.9 76 331.0 78.9 332.1 81.6 333.2 84 334.4 86.1 335.5 87.8 336.6 89.2 337.8 90.2 338.9 90.8 340.0 91 341.1 90.8 342.2 90.2 343.4 89.2 344.5 87.8 345.6 86.1 346.8 84 347.9 81.6 349.0 78.9 350.1 76 351.2 72.8 352.4 69.5 353.5 66.1 354.6 62.5 355.8 58.9 356.9 55.3 358.0 51.8 359.1 48.3 360.2 44.9 361.4 41.6 362.5 38.5 363.6 35.6 364.8 32.8 365.9 30.4 367.0 28.1 368.1 26.1 369.2 24.4 370.4 22.9 371.5 21.7 372.6 20.7 373.8 20 374.9 19.5 376.0 19.2 377.1 19.1 378.2 19.2 379.4 19.5 380.5 19.8 381.6 20.3 382.8 20.9 383.9 21.5 385.0 22.2 386.1 22.9 387.2 23.7 388.4 24.4 389.5 25.1 390.6 25.7 391.8 26.3 392.9 26.9 394.0 27.4 395.1 27.8 396.2 28.2 397.4 28.5 398.5 28.7 399.6 28.9 400.8 29 401.9 29.1 403.0 29.1 404.1 29.1 405.2 29 406.4 28.9 407.5 28.8 408.6 28.6 409.8 28.5 410.9 28.4 412.0 28.2 413.1 28.1 414.2 28 415.4 27.9 416.5 27.8 417.6 27.7 418.8 27.7 419.9 27.6 421.0 27.6 422.1 27.6 423.2 27.6 424.4 27.6 425.5 27.7 426.6 27.7 427.8 27.8 428.9 27.8 430.0 27.8 red
pline 250.0 27.5 251.1 27.5 252.2 27.5 253.4 27.5 254.5 27.6 255.6 27.6 256.8 27.6 257.9 27.6 259.0 27.6 260.1 27.7 261.2 27.7 262.4 27.7 263.5 27.7 264.6 27.7 265.8 27.7 266.9 27.7 268.0 27.7 269.1 27.7 270.2 27.7 271.4 27.6 272.5 27.6 273.6 27.5 274.8 27.5 275.9 27.5 277.0 27.4 278.1 27.4 279.2 27.4 280.4 27.4 281.5 27.4 282.6 27.4 283.8 27.5 284.9 27.6 286.0 27.7 287.1 27.8 288.2 27.9 289.4 27.9 290.5 28 291.6 28.1 292.8 28.1 293.9 28.1 295.0 28.1 296.1 28 297.2 27.9 298.4 27.7 299.5 27.5 300.6 27.3 301.8 27 302.9 26.7 304.0 26.5 305.1 26.2 306.2 26 307.4 25.9 308.5 25.9 309.6 26.1 310.8 26.5 311.9 27 313.0 27.8 314.1 28.9 315.2 30.3 316.4 31.9 317.5 33.9 318.6 36.2 319.8 38.9 320.9 41.8 322.0 45 323.1 48.4 324.2 52.1 325.4 55.9 326.5 59.8 327.6 63.7 328.8 67.6 329.9 71.4 331.0 75.1 332.1 78.5 333.2 81.6 334.4 84.3 335.5 86.7 336.6 88.5 337.8 89.9 338.9 90.7 340.0 91 341.1 90.7 342.2 89.9 343.4 88.5 344.5 86.7 345.6 84.3 346.8 81.6 347.9 78.5 349.0 75.1 350.1 71.4 351.2 67.6 352.4 63.7 353.5 59.8 354.6 55.9 355.8 52.1 356.9 48.4 358.0 45 359.1 41.8 360.2 38.9 361.4 36.2 362.5 33.9 363.6 31.9 364.8 30.3 365.9 28.9 367.0 27.8 368.1 27 369.2 26.5 370.4 26.1 371.5 25.9 372.6 25.9 373.8 26 374.9 26.2 376.0 26.5 377.1 26.7 378.2 27 379.4 27.3 380.5 27.5 381.6 27.7 382.8 27.9 383.9 28 385.0 28.1 386.1 28.1 387.2 28.1 388.4 28.1 389.5 28 390.6 27.9 391.8 27.9 392.9 27.8 394.0 27.7 395.1 27.6 396.2 27.5 397.4 27.4 398.5 27.4 399.6 27.4 400.8 27.4 401.9 27.4 403.0 27.4 404.1 27.5 405.2 27.5 406.4 27.5 407.5 27.6 408.6 27.6 409.8 27.7 410.9 27.7 412.0 27.7 413.1 27.7 414.2 27.7 415.4 27.7 416.5 27.7 417.6 27.7 418.8 27.7 419.9 27.7 421.0 27.6 422.1 27.6 423.2 27.6 424.4 27.6 425.5 27.6 426.6 27.5 427.8 27.5 428.9 27.5 430.0 27.5 thick
text 346 98.4 "p(t)" left bold size=7.2
text 258.2 16 "−3" center size=6.6
text 285.5 16 "−2" center size=6.6
text 312.7 16 "−1" center size=6.6
text 367.3 16 "1" center size=6.6
text 394.5 16 "2" center size=6.6
text 421.8 16 "3" center size=6.6
text 440 16 "t/Tb" center size=6.8
dot 258.2 27.6
dot 285.5 27.6
dot 312.7 27.6
dot 367.3 27.6
dot 394.5 27.6
dot 421.8 27.6
:::

The transmission bandwidth is

**B_{T} = 2W − f_{1} = W(1 + α)**

The time response is

**p(t) = sinc(2Wt) × cos(2παWt)/(1 − 16α²W²t²)**

The first factor gives the zero crossings at the sampling instants. The second makes the tails fall as 1/|t|³, so timing errors matter much less. α = 0 is the ideal Nyquist channel; α = 1 (full-cosine roll-off) needs twice the bandwidth but has the smallest tails.

**Problem**

W = R_{b}/2 = 28 kHz and B_{T} = 28(1 + α) kHz

| α | 0.25 | 0.5 | 0.75 | 1 |
|---|---|---|---|---|
| B_{T} (kHz) | **35** | **42** | **49** | **56** |

## Eye Pattern :: What is an eye pattern? How is it obtained? Draw an interpretation of the eye pattern and explain the information it gives. [7 marks]

The **eye pattern** is a display used to study the combined effect of intersymbol interference and noise on a baseband data system in working condition.

**How it is obtained**

- The received signal y(t), after the receive filter, is applied to the **vertical** plates of an oscilloscope.
- A sawtooth (time base) at the symbol rate 1/T is applied to the **horizontal** plates, so that all the symbols are drawn on top of each other.
- The picture for binary data looks like a human eye. The inner region is the **eye opening**.

It can also be plotted by a computer: the received wave is cut into pieces of one or two symbol intervals and the pieces are drawn over each other.

:::fig Eye patterns: binary data without ISI, with ISI, and 4-level data
type: draw
size: 460 112.9
pline 20.0 39.6 22.4 41.3 24.8 43.1 27.2 45.1 29.6 47.1 32.0 49.2 34.4 51.5 36.8 53.8 39.2 56.2 41.6 58.7 44.0 61.2 46.4 63.7 48.8 66.3 51.2 68.9 53.6 71.4 56.0 74 58.4 76.5 60.8 79 63.2 81.4 65.6 83.7 68.0 85.9 70.4 88.1 72.8 90.1 75.2 92.1 77.6 93.9 80.0 95.6 82.4 97.2 84.8 98.6 87.2 99.9 89.6 101.1 92.0 102.2 94.4 103.1 96.8 103.9 99.2 104.5 101.6 105 104.0 105.4 106.4 105.6 108.8 105.8 111.2 105.8 113.6 105.6 116.0 105.4 118.4 105 120.8 104.5 123.2 103.8 125.6 103 128.0 102.1 130.4 101.1 132.8 99.9 135.2 98.6 137.6 97.2 140.0 95.6 thin
pline 20.0 39.6 22.4 39.7 24.8 39.8 27.2 39.9 29.6 39.9 32.0 39.9 34.4 39.8 36.8 39.8 39.2 39.8 41.6 39.7 44.0 39.7 46.4 39.6 48.8 39.6 51.2 39.6 53.6 39.6 56.0 39.6 58.4 39.6 60.8 39.7 63.2 39.7 65.6 39.7 68.0 39.8 70.4 39.8 72.8 39.8 75.2 39.8 77.6 39.7 80.0 39.6 82.4 39.5 84.8 39.3 87.2 39 89.6 38.8 92.0 38.4 94.4 38.1 96.8 37.7 99.2 37.2 101.6 36.8 104.0 36.3 106.4 35.8 108.8 35.4 111.2 35 113.6 34.6 116.0 34.3 118.4 34.1 120.8 34.1 123.2 34.1 125.6 34.3 128.0 34.7 130.4 35.3 132.8 36 135.2 37 137.6 38.2 140.0 39.6 thin
pline 20.0 39.6 22.4 38.1 24.8 36.9 27.2 35.9 29.6 35.1 32.0 34.4 34.4 34 36.8 33.8 39.2 33.7 41.6 33.8 44.0 34 46.4 34.3 48.8 34.7 51.2 35.1 53.6 35.6 56.0 36.1 58.4 36.7 60.8 37.2 63.2 37.7 65.6 38.2 68.0 38.6 70.4 38.9 72.8 39.2 75.2 39.4 77.6 39.6 80.0 39.6 82.4 39.6 84.8 39.4 87.2 39.2 89.6 38.9 92.0 38.6 94.4 38.2 96.8 37.7 99.2 37.2 101.6 36.7 104.0 36.1 106.4 35.6 108.8 35.1 111.2 34.7 113.6 34.3 116.0 34 118.4 33.8 120.8 33.7 123.2 33.8 125.6 34 128.0 34.4 130.4 35.1 132.8 35.9 135.2 36.9 137.6 38.1 140.0 39.6 thin
pline 20.0 95.6 22.4 95.4 24.8 94.8 27.2 93.7 29.6 92.3 32.0 90.4 34.4 88.2 36.8 85.7 39.2 82.9 41.6 79.8 44.0 76.5 46.4 73.1 48.8 69.6 51.2 66.1 53.6 62.6 56.0 59.2 58.4 55.9 60.8 52.8 63.2 49.9 65.6 47.3 68.0 45.1 70.4 43.2 72.8 41.6 75.2 40.5 77.6 39.8 80.0 39.6 82.4 39.8 84.8 40.4 87.2 41.5 89.6 43 92.0 44.9 94.4 47.1 96.8 49.7 99.2 52.5 101.6 55.6 104.0 58.9 106.4 62.3 108.8 65.8 111.2 69.3 113.6 72.8 116.0 76.2 118.4 79.5 120.8 82.6 123.2 85.4 125.6 88 128.0 90.3 130.4 92.1 132.8 93.6 135.2 94.7 137.6 95.4 140.0 95.6 thin
pline 20.0 39.6 22.4 39.9 24.8 40.6 27.2 41.7 29.6 43.2 32.0 45.1 34.4 47.2 36.8 49.7 39.2 52.5 41.6 55.5 44.0 58.7 46.4 62 48.8 65.4 51.2 68.9 53.6 72.4 56.0 75.7 58.4 79 60.8 82.1 63.2 85 65.6 87.6 68.0 89.9 70.4 91.9 72.8 93.4 75.2 94.6 77.6 95.3 80.0 95.6 82.4 95.4 84.8 94.8 87.2 93.8 89.6 92.3 92.0 90.4 94.4 88.2 96.8 85.6 99.2 82.8 101.6 79.7 104.0 76.3 106.4 72.9 108.8 69.4 111.2 65.8 113.6 62.3 116.0 58.8 118.4 55.5 120.8 52.4 123.2 49.5 125.6 47 128.0 44.7 130.4 42.9 132.8 41.4 135.2 40.4 137.6 39.8 140.0 39.6 thin
pline 20.0 95.6 22.4 95.6 24.8 95.8 27.2 96 29.6 96.3 32.0 96.6 34.4 97.1 36.8 97.5 39.2 98 41.6 98.6 44.0 99.1 46.4 99.6 48.8 100.1 51.2 100.5 53.6 100.8 56.0 101.1 58.4 101.2 60.8 101.3 63.2 101.2 65.6 100.9 68.0 100.5 70.4 99.9 72.8 99.1 75.2 98.1 77.6 96.9 80.0 95.6 82.4 94.1 84.8 92.4 87.2 90.5 89.6 88.5 92.0 86.3 94.4 84 96.8 81.6 99.2 79.1 101.6 76.5 104.0 73.9 106.4 71.3 108.8 68.6 111.2 65.9 113.6 63.3 116.0 60.7 118.4 58.1 120.8 55.6 123.2 53.2 125.6 51 128.0 48.8 130.4 46.7 132.8 44.7 135.2 42.9 137.6 41.2 140.0 39.6 thin
pline 20.0 39.6 22.4 38.1 24.8 36.7 27.2 35.5 29.6 34.4 32.0 33.4 34.4 32.6 36.8 31.8 39.2 31.2 41.6 30.7 44.0 30.4 46.4 30.1 48.8 30 51.2 30 53.6 30.1 56.0 30.4 58.4 30.7 60.8 31.2 63.2 31.8 65.6 32.5 68.0 33.4 70.4 34.3 72.8 35.5 75.2 36.7 77.6 38.1 80.0 39.6 82.4 41.2 84.8 43 87.2 44.9 89.6 46.9 92.0 49.1 94.4 51.3 96.8 53.7 99.2 56.1 101.6 58.6 104.0 61.1 106.4 63.7 108.8 66.4 111.2 69 113.6 71.7 116.0 74.3 118.4 76.9 120.8 79.4 123.2 81.8 125.6 84.2 128.0 86.4 130.4 88.6 132.8 90.6 135.2 92.4 137.6 94.1 140.0 95.6 thin
pline 20.0 39.6 22.4 39.7 24.8 40.2 27.2 41 29.6 42.2 32.0 43.7 34.4 45.5 36.8 47.6 39.2 49.9 41.6 52.4 44.0 55.2 46.4 58.1 48.8 61.1 51.2 64.2 53.6 67.3 56.0 70.4 58.4 73.6 60.8 76.6 63.2 79.6 65.6 82.4 68.0 85.1 70.4 87.6 72.8 89.9 75.2 92 77.6 93.9 80.0 95.6 82.4 97.1 84.8 98.3 87.2 99.3 89.6 100.1 92.0 100.7 94.4 101.1 96.8 101.4 99.2 101.5 101.6 101.4 104.0 101.3 106.4 101 108.8 100.7 111.2 100.3 113.6 99.8 116.0 99.4 118.4 98.9 120.8 98.4 123.2 97.9 125.6 97.5 128.0 97.1 130.4 96.7 132.8 96.4 135.2 96.1 137.6 95.8 140.0 95.6 thin
pline 20.0 95.6 22.4 96.9 24.8 98 27.2 99 29.6 99.8 32.0 100.4 34.4 100.8 36.8 101.1 39.2 101.3 41.6 101.3 44.0 101.3 46.4 101.1 48.8 100.8 51.2 100.5 53.6 100.1 56.0 99.7 58.4 99.2 60.8 98.7 63.2 98.3 65.6 97.8 68.0 97.3 70.4 96.9 72.8 96.5 75.2 96.2 77.6 95.9 80.0 95.6 82.4 95.4 84.8 95.2 87.2 95.1 89.6 95 92.0 94.9 94.4 94.9 96.8 94.9 99.2 95 101.6 95 104.0 95.1 106.4 95.2 108.8 95.3 111.2 95.4 113.6 95.5 116.0 95.5 118.4 95.6 120.8 95.7 123.2 95.7 125.6 95.7 128.0 95.8 130.4 95.7 132.8 95.7 135.2 95.7 137.6 95.7 140.0 95.6 thin
pline 20.0 95.6 22.4 94 24.8 92.1 27.2 90.1 29.6 87.8 32.0 85.4 34.4 82.7 36.8 79.9 39.2 77 41.6 73.9 44.0 70.8 46.4 67.7 48.8 64.5 51.2 61.3 53.6 58.3 56.0 55.3 58.4 52.5 60.8 49.9 63.2 47.5 65.6 45.3 68.0 43.5 70.4 42 72.8 40.8 75.2 40 77.6 39.6 80.0 39.6 82.4 40 84.8 40.8 87.2 42 89.6 43.5 92.0 45.5 94.4 47.7 96.8 50.3 99.2 53.1 101.6 56.2 104.0 59.4 106.4 62.8 108.8 66.2 111.2 69.7 113.6 73.1 116.0 76.5 118.4 79.7 120.8 82.8 123.2 85.6 125.6 88.1 128.0 90.3 130.4 92.2 132.8 93.7 135.2 94.7 137.6 95.4 140.0 95.6 thin
pline 20.0 39.6 22.4 39.8 24.8 40.4 27.2 41.4 29.6 42.9 32.0 44.7 34.4 46.9 36.8 49.5 39.2 52.3 41.6 55.4 44.0 58.6 46.4 62.1 48.8 65.6 51.2 69.1 53.6 72.6 56.0 76 58.4 79.3 60.8 82.4 63.2 85.3 65.6 87.9 68.0 90.2 70.4 92.1 72.8 93.6 75.2 94.7 77.6 95.4 80.0 95.6 82.4 95.4 84.8 94.7 87.2 93.6 89.6 92.1 92.0 90.2 94.4 88 96.8 85.4 99.2 82.6 101.6 79.5 104.0 76.2 106.4 72.8 108.8 69.3 111.2 65.8 113.6 62.3 116.0 58.9 118.4 55.6 120.8 52.5 123.2 49.7 125.6 47.2 128.0 44.9 130.4 43 132.8 41.6 135.2 40.5 137.6 39.8 140.0 39.6 thin
pline 20.0 39.6 22.4 41.4 24.8 43.4 27.2 45.5 29.6 47.9 32.0 50.4 34.4 53 36.8 55.8 39.2 58.8 41.6 61.8 44.0 64.9 46.4 68 48.8 71.1 51.2 74.2 53.6 77.2 56.0 80.2 58.4 82.9 60.8 85.5 63.2 87.9 65.6 90 68.0 91.8 70.4 93.3 72.8 94.4 75.2 95.2 77.6 95.6 80.0 95.6 82.4 95.2 84.8 94.4 87.2 93.2 89.6 91.6 92.0 89.7 94.4 87.5 96.8 84.9 99.2 82.1 101.6 79.1 104.0 75.9 106.4 72.6 108.8 69.2 111.2 65.8 113.6 62.4 116.0 59.1 118.4 55.9 120.8 52.9 123.2 50.1 125.6 47.6 128.0 45.4 130.4 43.5 132.8 42 135.2 40.8 137.6 40 140.0 39.6 thin
pline 20.0 39.6 22.4 40 24.8 40.7 27.2 41.9 29.6 43.4 32.0 45.3 34.4 47.5 36.8 50 39.2 52.8 41.6 55.9 44.0 59.1 46.4 62.5 48.8 65.9 51.2 69.4 53.6 72.9 56.0 76.2 58.4 79.5 60.8 82.6 63.2 85.4 65.6 88 68.0 90.2 70.4 92.1 72.8 93.6 75.2 94.7 77.6 95.4 80.0 95.6 82.4 95.4 84.8 94.7 87.2 93.7 89.6 92.2 92.0 90.3 94.4 88.1 96.8 85.5 99.2 82.7 101.6 79.7 104.0 76.4 106.4 73.1 108.8 69.6 111.2 66.1 113.6 62.7 116.0 59.3 118.4 56.1 120.8 53 123.2 50.2 125.6 47.7 128.0 45.4 130.4 43.5 132.8 41.9 135.2 40.8 137.6 40 140.0 39.6 thin
pline 20.0 95.6 22.4 95.6 24.8 95.3 27.2 94.6 29.6 93.5 32.0 92.1 34.4 90.3 36.8 88.2 39.2 85.9 41.6 83.3 44.0 80.6 46.4 77.6 48.8 74.6 51.2 71.5 53.6 68.3 56.0 65.1 58.4 62 60.8 58.9 63.2 55.9 65.6 53 68.0 50.3 70.4 47.7 72.8 45.4 75.2 43.2 77.6 41.3 80.0 39.6 82.4 38.1 84.8 36.9 87.2 35.9 89.6 35.1 92.0 34.5 94.4 34.1 96.8 33.9 99.2 33.8 101.6 33.9 104.0 34.1 106.4 34.5 108.8 34.9 111.2 35.4 113.6 35.9 116.0 36.4 118.4 37 120.8 37.5 123.2 38 125.6 38.5 128.0 38.8 130.4 39.2 132.8 39.4 135.2 39.6 137.6 39.6 140.0 39.6 thin
pline 20.0 95.6 22.4 95.5 24.8 95 27.2 94.1 29.6 93 32.0 91.5 34.4 89.7 36.8 87.6 39.2 85.3 41.6 82.8 44.0 80 46.4 77.2 48.8 74.2 51.2 71.1 53.6 67.9 56.0 64.8 58.4 61.7 60.8 58.7 63.2 55.7 65.6 52.9 68.0 50.2 70.4 47.7 72.8 45.3 75.2 43.2 77.6 41.3 80.0 39.6 82.4 38.1 84.8 36.9 87.2 35.9 89.6 35 92.0 34.4 94.4 34 96.8 33.7 99.2 33.6 101.6 33.7 104.0 33.8 106.4 34.1 108.8 34.4 111.2 34.8 113.6 35.3 116.0 35.8 118.4 36.3 120.8 36.7 123.2 37.2 125.6 37.7 128.0 38.1 130.4 38.5 132.8 38.8 135.2 39.1 137.6 39.4 140.0 39.6 thin
pline 20.0 39.6 22.4 37.9 24.8 36.4 27.2 35.1 29.6 33.9 32.0 32.9 34.4 32.1 36.8 31.3 39.2 30.8 41.6 30.3 44.0 30 46.4 29.8 48.8 29.6 51.2 29.6 53.6 29.8 56.0 30 58.4 30.3 60.8 30.8 63.2 31.4 65.6 32.1 68.0 32.9 70.4 33.9 72.8 35.1 75.2 36.4 77.6 37.9 80.0 39.6 82.4 41.4 84.8 43.5 87.2 45.7 89.6 48 92.0 50.6 94.4 53.2 96.8 56 99.2 58.9 101.6 61.9 104.0 64.9 106.4 68 108.8 71 111.2 74 113.6 77 116.0 79.8 118.4 82.5 120.8 85.1 123.2 87.4 125.6 89.5 128.0 91.3 130.4 92.8 132.8 94 135.2 94.9 137.6 95.4 140.0 95.6 thin
pline 20.0 39.6 22.4 39.6 24.8 39.7 27.2 39.7 29.6 39.8 32.0 39.8 34.4 39.9 36.8 39.9 39.2 40 41.6 40 44.0 40 46.4 40.1 48.8 40.1 51.2 40.1 53.6 40.1 56.0 40.1 58.4 40.1 60.8 40 63.2 40 65.6 39.9 68.0 39.9 70.4 39.8 72.8 39.8 75.2 39.7 77.6 39.7 80.0 39.6 82.4 39.5 84.8 39.5 87.2 39.4 89.6 39.4 92.0 39.4 94.4 39.4 96.8 39.4 99.2 39.4 101.6 39.4 104.0 39.4 106.4 39.5 108.8 39.6 111.2 39.6 113.6 39.7 116.0 39.8 118.4 39.8 120.8 39.9 123.2 40 125.6 40 128.0 40 130.4 40 132.8 40 135.2 39.9 137.6 39.8 140.0 39.6 thin
pline 20.0 95.6 22.4 93.7 24.8 91.7 27.2 89.5 29.6 87.1 32.0 84.6 34.4 81.9 36.8 79.1 39.2 76.2 41.6 73.2 44.0 70.1 46.4 67.1 48.8 64 51.2 61 53.6 58.1 56.0 55.2 58.4 52.5 60.8 50 63.2 47.7 65.6 45.7 68.0 43.9 70.4 42.4 72.8 41.2 75.2 40.3 77.6 39.8 80.0 39.6 82.4 39.8 84.8 40.3 87.2 41.1 89.6 42.3 92.0 43.8 94.4 45.6 96.8 47.6 99.2 49.9 101.6 52.4 104.0 55 106.4 57.9 108.8 60.8 111.2 63.8 113.6 66.9 116.0 69.9 118.4 73 120.8 76 123.2 78.9 125.6 81.7 128.0 84.4 130.4 87 132.8 89.4 135.2 91.6 137.6 93.7 140.0 95.6 thin
pline 20.0 39.6 22.4 41.2 24.8 43 27.2 44.9 29.6 46.9 32.0 49 34.4 51.3 36.8 53.6 39.2 56 41.6 58.5 44.0 61 46.4 63.6 48.8 66.2 51.2 68.8 53.6 71.4 56.0 74 58.4 76.5 60.8 79 63.2 81.5 65.6 83.8 68.0 86.1 70.4 88.2 72.8 90.2 75.2 92.2 77.6 93.9 80.0 95.6 82.4 97.1 84.8 98.5 87.2 99.8 89.6 100.9 92.0 101.9 94.4 102.7 96.8 103.5 99.2 104.1 101.6 104.6 104.0 105 106.4 105.2 108.8 105.4 111.2 105.4 113.6 105.3 116.0 105.1 118.4 104.8 120.8 104.4 123.2 103.8 125.6 103.1 128.0 102.2 130.4 101.2 132.8 100.1 135.2 98.8 137.6 97.3 140.0 95.6 thin
pline 20.0 95.6 22.4 97.3 24.8 98.9 27.2 100.2 29.6 101.4 32.0 102.5 34.4 103.3 36.8 104 39.2 104.6 41.6 105 44.0 105.3 46.4 105.5 48.8 105.5 51.2 105.4 53.6 105.2 56.0 104.9 58.4 104.5 60.8 104 63.2 103.4 65.6 102.6 68.0 101.7 70.4 100.8 72.8 99.6 75.2 98.4 77.6 97.1 80.0 95.6 82.4 94 84.8 92.3 87.2 90.4 89.6 88.4 92.0 86.4 94.4 84.2 96.8 81.9 99.2 79.5 101.6 77 104.0 74.4 106.4 71.8 108.8 69.2 111.2 66.5 113.6 63.9 116.0 61.2 118.4 58.6 120.8 56.1 123.2 53.6 125.6 51.2 128.0 48.9 130.4 46.7 132.8 44.7 135.2 42.9 137.6 41.1 140.0 39.6 thin
pline 20.0 95.6 22.4 95.4 24.8 94.7 27.2 93.7 29.6 92.2 32.0 90.3 34.4 88.1 36.8 85.6 39.2 82.8 41.6 79.7 44.0 76.5 46.4 73.1 48.8 69.7 51.2 66.2 53.6 62.8 56.0 59.4 58.4 56.2 60.8 53.1 63.2 50.3 65.6 47.7 68.0 45.5 70.4 43.5 72.8 42 75.2 40.8 77.6 40 80.0 39.6 82.4 39.6 84.8 40 87.2 40.8 89.6 42 92.0 43.5 94.4 45.4 96.8 47.5 99.2 49.9 101.6 52.5 104.0 55.3 106.4 58.3 108.8 61.3 111.2 64.5 113.6 67.6 116.0 70.8 118.4 73.9 120.8 77 123.2 79.9 125.6 82.7 128.0 85.3 130.4 87.8 132.8 90.1 135.2 92.1 137.6 94 140.0 95.6 thin
pline 20.0 95.6 22.4 95.4 24.8 94.7 27.2 93.6 29.6 92.1 32.0 90.2 34.4 87.9 36.8 85.3 39.2 82.5 41.6 79.3 44.0 76 46.4 72.6 48.8 69.1 51.2 65.5 53.6 62 56.0 58.6 58.4 55.3 60.8 52.2 63.2 49.4 65.6 46.9 68.0 44.6 70.4 42.8 72.8 41.4 75.2 40.3 77.6 39.7 80.0 39.6 82.4 39.9 84.8 40.6 87.2 41.8 89.6 43.3 92.0 45.3 94.4 47.6 96.8 50.2 99.2 53 101.6 56.1 104.0 59.4 106.4 62.7 108.8 66.2 111.2 69.6 113.6 73.1 116.0 76.4 118.4 79.6 120.8 82.6 123.2 85.3 125.6 87.8 128.0 90 130.4 91.9 132.8 93.4 135.2 94.5 137.6 95.3 140.0 95.6 thin
pline 20.0 95.6 22.4 95.5 24.8 95.1 27.2 94.2 29.6 93.1 32.0 91.5 34.4 89.7 36.8 87.5 39.2 85.2 41.6 82.6 44.0 79.8 46.4 76.9 48.8 73.9 51.2 70.8 53.6 67.7 56.0 64.7 58.4 61.6 60.8 58.6 63.2 55.7 65.6 53 68.0 50.3 70.4 47.9 72.8 45.5 75.2 43.4 77.6 41.4 80.0 39.6 82.4 38 84.8 36.5 87.2 35.2 89.6 34.1 92.0 33.1 94.4 32.3 96.8 31.6 99.2 31 101.6 30.6 104.0 30.2 106.4 30 108.8 29.9 111.2 29.8 113.6 29.9 116.0 30.1 118.4 30.4 120.8 30.9 123.2 31.4 125.6 32.1 128.0 33 130.4 34 132.8 35.1 135.2 36.4 137.6 37.9 140.0 39.6 thin
pline 20.0 95.6 22.4 95.5 24.8 95 27.2 94.3 29.6 93.1 32.0 91.7 34.4 89.9 36.8 87.9 39.2 85.6 41.6 83.1 44.0 80.4 46.4 77.5 48.8 74.5 51.2 71.4 53.6 68.3 56.0 65.1 58.4 62 60.8 58.9 63.2 56 65.6 53.1 68.0 50.4 70.4 47.8 72.8 45.4 75.2 43.3 77.6 41.3 80.0 39.6 82.4 38.1 84.8 36.8 87.2 35.8 89.6 35 92.0 34.4 94.4 34 96.8 33.8 99.2 33.7 101.6 33.8 104.0 34 106.4 34.4 108.8 34.8 111.2 35.3 113.6 35.8 116.0 36.3 118.4 36.9 120.8 37.4 123.2 37.9 125.6 38.4 128.0 38.8 130.4 39.1 132.8 39.4 135.2 39.5 137.6 39.6 140.0 39.6 thin
pline 20.0 95.6 22.4 95.4 24.8 94.9 27.2 94 29.6 92.8 32.0 91.3 34.4 89.4 36.8 87.3 39.2 85 41.6 82.4 44.0 79.7 46.4 76.8 48.8 73.8 51.2 70.7 53.6 67.6 56.0 64.5 58.4 61.4 60.8 58.4 63.2 55.5 65.6 52.7 68.0 50 70.4 47.5 72.8 45.2 75.2 43.2 77.6 41.3 80.0 39.6 82.4 38.2 84.8 36.9 87.2 35.9 89.6 35.1 92.0 34.5 94.4 34 96.8 33.8 99.2 33.7 101.6 33.7 104.0 33.8 106.4 34.1 108.8 34.4 111.2 34.8 113.6 35.2 116.0 35.7 118.4 36.2 120.8 36.7 123.2 37.1 125.6 37.6 128.0 38 130.4 38.4 132.8 38.8 135.2 39.1 137.6 39.4 140.0 39.6 thin
pline 20.0 39.6 22.4 40 24.8 40.8 27.2 41.9 29.6 43.5 32.0 45.4 34.4 47.6 36.8 50.2 39.2 53 41.6 56 44.0 59.2 46.4 62.5 48.8 65.9 51.2 69.4 53.6 72.8 56.0 76.2 58.4 79.4 60.8 82.5 63.2 85.3 65.6 87.8 68.0 90.1 70.4 92 72.8 93.5 75.2 94.6 77.6 95.3 80.0 95.6 82.4 95.4 84.8 94.8 87.2 93.8 89.6 92.3 92.0 90.5 94.4 88.3 96.8 85.8 99.2 82.9 101.6 79.9 104.0 76.6 106.4 73.2 108.8 69.7 111.2 66.2 113.6 62.7 116.0 59.2 118.4 55.9 120.8 52.8 123.2 50 125.6 47.4 128.0 45.1 130.4 43.2 132.8 41.6 135.2 40.5 137.6 39.8 140.0 39.6 thin
text 80 7 "binary, no ISI" center bold size=7.4
pline 170.0 100.7 172.4 101.2 174.8 101.6 177.2 102.1 179.6 102.6 182.0 103.1 184.4 103.6 186.8 104.1 189.2 104.6 191.6 105 194.0 105.4 196.4 105.8 198.8 106.1 201.2 106.3 203.6 106.4 206.0 106.5 208.4 106.5 210.8 106.3 213.2 106.1 215.6 105.7 218.0 105.2 220.4 104.6 222.8 103.8 225.2 102.9 227.6 101.9 230.0 100.7 232.4 99.4 234.8 98 237.2 96.5 239.6 94.8 242.0 93.1 244.4 91.3 246.8 89.3 249.2 87.4 251.6 85.3 254.0 83.2 256.4 81.1 258.8 79 261.2 76.8 263.6 74.7 266.0 72.5 268.4 70.4 270.8 68.3 273.2 66.2 275.6 64.1 278.0 62.1 280.4 60.1 282.8 58.2 285.2 56.3 287.6 54.5 290.0 52.7 thin
pline 170.0 82.5 172.4 82.4 174.8 82.1 177.2 81.6 179.6 80.8 182.0 79.8 184.4 78.7 186.8 77.3 189.2 75.8 191.6 74.2 194.0 72.5 196.4 70.7 198.8 68.9 201.2 67.1 203.6 65.2 206.0 63.5 208.4 61.7 210.8 60.1 213.2 58.6 215.6 57.3 218.0 56.1 220.4 55 222.8 54.1 225.2 53.5 227.6 53 230.0 52.7 232.4 52.6 234.8 52.8 237.2 53.1 239.6 53.5 242.0 54.2 244.4 55 246.8 56 249.2 57.1 251.6 58.3 254.0 59.7 256.4 61.1 258.8 62.6 261.2 64.1 263.6 65.7 266.0 67.4 268.4 69 270.8 70.6 273.2 72.2 275.6 73.8 278.0 75.4 280.4 76.9 282.8 78.4 285.2 79.8 287.6 81.2 290.0 82.5 thin
pline 170.0 100.7 172.4 99.7 174.8 98.5 177.2 97.1 179.6 95.5 182.0 93.7 184.4 91.7 186.8 89.6 189.2 87.3 191.6 84.9 194.0 82.4 196.4 79.8 198.8 77.2 201.2 74.5 203.6 71.9 206.0 69.3 208.4 66.9 210.8 64.5 213.2 62.3 215.6 60.2 218.0 58.3 220.4 56.7 222.8 55.3 225.2 54.2 227.6 53.3 230.0 52.7 232.4 52.4 234.8 52.4 237.2 52.7 239.6 53.2 242.0 54 244.4 55 246.8 56.3 249.2 57.7 251.6 59.4 254.0 61.1 256.4 63 258.8 64.9 261.2 66.9 263.6 68.9 266.0 70.8 268.4 72.7 270.8 74.5 273.2 76.2 275.6 77.7 278.0 79.1 280.4 80.2 282.8 81.1 285.2 81.8 287.6 82.3 290.0 82.5 thin
pline 170.0 82.5 172.4 82.8 174.8 82.9 177.2 82.8 179.6 82.5 182.0 82 184.4 81.3 186.8 80.4 189.2 79.4 191.6 78.2 194.0 76.9 196.4 75.5 198.8 74 201.2 72.5 203.6 70.8 206.0 69.2 208.4 67.5 210.8 65.8 213.2 64.1 215.6 62.4 218.0 60.7 220.4 59.1 222.8 57.5 225.2 55.8 227.6 54.3 230.0 52.7 232.4 51.2 234.8 49.7 237.2 48.3 239.6 46.8 242.0 45.4 244.4 44.1 246.8 42.8 249.2 41.5 251.6 40.3 254.0 39.1 256.4 37.9 258.8 36.9 261.2 35.9 263.6 35 266.0 34.2 268.4 33.5 270.8 33 273.2 32.6 275.6 32.3 278.0 32.2 280.4 32.3 282.8 32.5 285.2 33 287.6 33.6 290.0 34.5 thin
pline 170.0 52.7 172.4 51.5 174.8 50.4 177.2 49.3 179.6 48.3 182.0 47.3 184.4 46.4 186.8 45.5 189.2 44.7 191.6 43.9 194.0 43.1 196.4 42.4 198.8 41.7 201.2 41 203.6 40.3 206.0 39.7 208.4 39.1 210.8 38.5 213.2 37.9 215.6 37.3 218.0 36.8 220.4 36.2 222.8 35.8 225.2 35.3 227.6 34.9 230.0 34.5 232.4 34.1 234.8 33.8 237.2 33.6 239.6 33.4 242.0 33.2 244.4 33.1 246.8 33 249.2 33 251.6 33 254.0 33 256.4 33.1 258.8 33.2 261.2 33.4 263.6 33.6 266.0 33.7 268.4 33.9 270.8 34.1 273.2 34.2 275.6 34.4 278.0 34.5 280.4 34.6 282.8 34.6 285.2 34.6 287.6 34.6 290.0 34.5 thin
pline 170.0 100.7 172.4 100.9 174.8 101.1 177.2 101.3 179.6 101.4 182.0 101.6 184.4 101.7 186.8 101.7 189.2 101.8 191.6 101.8 194.0 101.8 196.4 101.8 198.8 101.8 201.2 101.8 203.6 101.7 206.0 101.6 208.4 101.6 210.8 101.5 213.2 101.4 215.6 101.3 218.0 101.2 220.4 101.1 222.8 101 225.2 100.9 227.6 100.8 230.0 100.7 232.4 100.6 234.8 100.6 237.2 100.5 239.6 100.4 242.0 100.3 244.4 100.3 246.8 100.2 249.2 100.2 251.6 100.1 254.0 100.1 256.4 100 258.8 100 261.2 99.9 263.6 99.9 266.0 99.9 268.4 99.9 270.8 99.9 273.2 99.9 275.6 99.9 278.0 100 280.4 100.1 282.8 100.2 285.2 100.3 287.6 100.5 290.0 100.7 thin
pline 170.0 82.5 172.4 82.3 174.8 81.9 177.2 81.3 179.6 80.5 182.0 79.5 184.4 78.2 186.8 76.9 189.2 75.3 191.6 73.7 194.0 72 196.4 70.2 198.8 68.4 201.2 66.5 203.6 64.7 206.0 63 208.4 61.3 210.8 59.7 213.2 58.3 215.6 56.9 218.0 55.8 220.4 54.8 222.8 54 225.2 53.4 227.6 52.9 230.0 52.7 232.4 52.7 234.8 52.9 237.2 53.2 239.6 53.7 242.0 54.4 244.4 55.3 246.8 56.2 249.2 57.3 251.6 58.6 254.0 59.9 256.4 61.2 258.8 62.7 261.2 64.2 263.6 65.7 266.0 67.3 268.4 68.8 270.8 70.4 273.2 72 275.6 73.5 278.0 75.1 280.4 76.6 282.8 78.1 285.2 79.6 287.6 81 290.0 82.5 thin
pline 170.0 82.5 172.4 83.9 174.8 85.2 177.2 86.6 179.6 87.9 182.0 89.2 184.4 90.5 186.8 91.8 189.2 93.1 191.6 94.3 194.0 95.5 196.4 96.6 198.8 97.7 201.2 98.7 203.6 99.6 206.0 100.5 208.4 101.2 210.8 101.8 213.2 102.3 215.6 102.6 218.0 102.8 220.4 102.8 222.8 102.6 225.2 102.2 227.6 101.5 230.0 100.7 232.4 99.7 234.8 98.4 237.2 97 239.6 95.3 242.0 93.5 244.4 91.4 246.8 89.2 249.2 86.9 251.6 84.5 254.0 81.9 256.4 79.3 258.8 76.7 261.2 74 263.6 71.4 266.0 68.9 268.4 66.4 270.8 64.1 273.2 61.9 275.6 59.9 278.0 58.1 280.4 56.5 282.8 55.1 285.2 54.1 287.6 53.3 290.0 52.7 thin
pline 170.0 100.7 172.4 101.1 174.8 101.6 177.2 102.1 179.6 102.5 182.0 103 184.4 103.5 186.8 104 189.2 104.5 191.6 105 194.0 105.5 196.4 105.9 198.8 106.2 201.2 106.5 203.6 106.7 206.0 106.8 208.4 106.9 210.8 106.8 213.2 106.5 215.6 106.2 218.0 105.7 220.4 105 222.8 104.2 225.2 103.2 227.6 102 230.0 100.7 232.4 99.2 234.8 97.6 237.2 95.8 239.6 93.9 242.0 91.8 244.4 89.6 246.8 87.4 249.2 85 251.6 82.6 254.0 80.1 256.4 77.6 258.8 75.1 261.2 72.7 263.6 70.3 266.0 67.9 268.4 65.7 270.8 63.6 273.2 61.6 275.6 59.7 278.0 58.1 280.4 56.6 282.8 55.3 285.2 54.2 287.6 53.4 290.0 52.7 thin
pline 170.0 82.5 172.4 83.8 174.8 85.1 177.2 86.2 179.6 87.3 182.0 88.3 184.4 89.2 186.8 90.1 189.2 90.8 191.6 91.6 194.0 92.3 196.4 92.9 198.8 93.5 201.2 94.1 203.6 94.7 206.0 95.2 208.4 95.7 210.8 96.3 213.2 96.8 215.6 97.3 218.0 97.9 220.4 98.4 222.8 99 225.2 99.6 227.6 100.1 230.0 100.7 232.4 101.3 234.8 101.9 237.2 102.4 239.6 103 242.0 103.5 244.4 104.1 246.8 104.5 249.2 105 251.6 105.4 254.0 105.8 256.4 106.1 258.8 106.3 261.2 106.5 263.6 106.5 266.0 106.5 268.4 106.4 270.8 106.3 273.2 106 275.6 105.6 278.0 105.1 280.4 104.4 282.8 103.7 285.2 102.8 287.6 101.8 290.0 100.7 thin
pline 170.0 52.7 172.4 52.4 174.8 52.2 177.2 52.3 179.6 52.6 182.0 53.1 184.4 53.8 186.8 54.7 189.2 55.7 191.6 56.8 194.0 58.1 196.4 59.5 198.8 61 201.2 62.5 203.6 64.1 206.0 65.8 208.4 67.5 210.8 69.2 213.2 70.9 215.6 72.6 218.0 74.3 220.4 76 222.8 77.7 225.2 79.3 227.6 80.9 230.0 82.5 232.4 84 234.8 85.5 237.2 87 239.6 88.4 242.0 89.8 244.4 91.2 246.8 92.5 249.2 93.8 251.6 95 254.0 96.1 256.4 97.2 258.8 98.2 261.2 99.1 263.6 99.9 266.0 100.7 268.4 101.3 270.8 101.8 273.2 102.2 275.6 102.5 278.0 102.6 280.4 102.5 282.8 102.3 285.2 101.9 287.6 101.4 290.0 100.7 thin
pline 170.0 52.7 172.4 50.9 174.8 49.1 177.2 47.4 179.6 45.7 182.0 44.1 184.4 42.6 186.8 41.2 189.2 39.8 191.6 38.6 194.0 37.4 196.4 36.3 198.8 35.3 201.2 34.4 203.6 33.6 206.0 32.9 208.4 32.3 210.8 31.9 213.2 31.7 215.6 31.5 218.0 31.6 220.4 31.8 222.8 32.2 225.2 32.8 227.6 33.5 230.0 34.5 232.4 35.6 234.8 36.9 237.2 38.4 239.6 40.1 242.0 42 244.4 44 246.8 46.1 249.2 48.4 251.6 50.7 254.0 53.2 256.4 55.7 258.8 58.2 261.2 60.7 263.6 63.2 266.0 65.7 268.4 68.1 270.8 70.4 273.2 72.5 275.6 74.5 278.0 76.4 280.4 78 282.8 79.5 285.2 80.7 287.6 81.7 290.0 82.5 thin
pline 170.0 100.7 172.4 100.6 174.8 100.6 177.2 100.5 179.6 100.4 182.0 100.4 184.4 100.4 186.8 100.4 189.2 100.4 191.6 100.4 194.0 100.5 196.4 100.5 198.8 100.6 201.2 100.6 203.6 100.6 206.0 100.7 208.4 100.7 210.8 100.7 213.2 100.8 215.6 100.8 218.0 100.8 220.4 100.8 222.8 100.8 225.2 100.8 227.6 100.7 230.0 100.7 232.4 100.7 234.8 100.7 237.2 100.6 239.6 100.6 242.0 100.6 244.4 100.6 246.8 100.6 249.2 100.5 251.6 100.5 254.0 100.5 256.4 100.5 258.8 100.5 261.2 100.6 263.6 100.6 266.0 100.6 268.4 100.6 270.8 100.6 273.2 100.7 275.6 100.7 278.0 100.7 280.4 100.7 282.8 100.7 285.2 100.7 287.6 100.7 290.0 100.7 thin
pline 170.0 82.5 172.4 82.5 174.8 82.4 177.2 82.1 179.6 81.6 182.0 80.9 184.4 80.1 186.8 79.1 189.2 77.9 191.6 76.7 194.0 75.3 196.4 73.9 198.8 72.3 201.2 70.8 203.6 69.2 206.0 67.6 208.4 65.9 210.8 64.3 213.2 62.7 215.6 61.1 218.0 59.6 220.4 58.1 222.8 56.7 225.2 55.3 227.6 54 230.0 52.7 232.4 51.5 234.8 50.4 237.2 49.3 239.6 48.3 242.0 47.3 244.4 46.4 246.8 45.5 249.2 44.7 251.6 43.8 254.0 43.1 256.4 42.3 258.8 41.6 261.2 40.9 263.6 40.3 266.0 39.6 268.4 39 270.8 38.4 273.2 37.8 275.6 37.3 278.0 36.7 280.4 36.2 282.8 35.7 285.2 35.3 287.6 34.9 290.0 34.5 thin
pline 170.0 34.5 172.4 36 174.8 37.6 177.2 39.4 179.6 41.3 182.0 43.4 184.4 45.5 186.8 47.8 189.2 50.2 191.6 52.6 194.0 55.1 196.4 57.6 198.8 60.1 201.2 62.6 203.6 65 206.0 67.3 208.4 69.6 210.8 71.7 213.2 73.7 215.6 75.6 218.0 77.2 220.4 78.7 222.8 80 225.2 81 227.6 81.9 230.0 82.5 232.4 82.9 234.8 83 237.2 82.9 239.6 82.7 242.0 82.2 244.4 81.5 246.8 80.6 249.2 79.6 251.6 78.5 254.0 77.2 256.4 75.8 258.8 74.3 261.2 72.7 263.6 71 266.0 69.3 268.4 67.6 270.8 65.9 273.2 64.2 275.6 62.5 278.0 60.8 280.4 59.1 282.8 57.4 285.2 55.8 287.6 54.3 290.0 52.7 thin
pline 170.0 34.5 172.4 35.9 174.8 37.4 177.2 39.1 179.6 41 182.0 43 184.4 45.2 186.8 47.5 189.2 49.8 191.6 52.3 194.0 54.8 196.4 57.3 198.8 59.8 201.2 62.3 203.6 64.8 206.0 67.1 208.4 69.4 210.8 71.6 213.2 73.6 215.6 75.5 218.0 77.2 220.4 78.7 222.8 79.9 225.2 81 227.6 81.9 230.0 82.5 232.4 82.9 234.8 83 237.2 83 239.6 82.7 242.0 82.2 244.4 81.5 246.8 80.7 249.2 79.6 251.6 78.5 254.0 77.1 256.4 75.7 258.8 74.2 261.2 72.5 263.6 70.9 266.0 69.2 268.4 67.4 270.8 65.6 273.2 63.9 275.6 62.2 278.0 60.5 280.4 58.8 282.8 57.2 285.2 55.6 287.6 54.1 290.0 52.7 thin
pline 170.0 34.5 172.4 33.9 174.8 33.3 177.2 32.8 179.6 32.2 182.0 31.7 184.4 31.2 186.8 30.7 189.2 30.2 191.6 29.8 194.0 29.4 196.4 29.1 198.8 28.9 201.2 28.7 203.6 28.6 206.0 28.6 208.4 28.7 210.8 28.9 213.2 29.2 215.6 29.6 218.0 30.1 220.4 30.7 222.8 31.5 225.2 32.4 227.6 33.4 230.0 34.5 232.4 35.7 234.8 37.1 237.2 38.5 239.6 40.1 242.0 41.8 244.4 43.6 246.8 45.5 249.2 47.4 251.6 49.4 254.0 51.5 256.4 53.6 258.8 55.8 261.2 58 263.6 60.2 266.0 62.5 268.4 64.7 270.8 66.9 273.2 69 275.6 71.1 278.0 73.2 280.4 75.2 282.8 77.2 285.2 79 287.6 80.8 290.0 82.5 thin
pline 170.0 100.7 172.4 100.8 174.8 101 177.2 101.1 179.6 101.4 182.0 101.7 184.4 102 186.8 102.4 189.2 102.8 191.6 103.2 194.0 103.6 196.4 104 198.8 104.4 201.2 104.7 203.6 105 206.0 105.2 208.4 105.4 210.8 105.4 213.2 105.3 215.6 105.1 218.0 104.8 220.4 104.3 222.8 103.7 225.2 102.9 227.6 101.9 230.0 100.7 232.4 99.4 234.8 97.9 237.2 96.2 239.6 94.3 242.0 92.3 244.4 90.1 246.8 87.9 249.2 85.5 251.6 83 254.0 80.5 256.4 77.9 258.8 75.3 261.2 72.8 263.6 70.2 266.0 67.8 268.4 65.5 270.8 63.2 273.2 61.2 275.6 59.3 278.0 57.6 280.4 56.1 282.8 54.9 285.2 53.9 287.6 53.2 290.0 52.7 thin
pline 170.0 34.5 172.4 35.8 174.8 37.2 177.2 38.7 179.6 40.3 182.0 42.1 184.4 43.9 186.8 45.8 189.2 47.8 191.6 49.8 194.0 51.9 196.4 54 198.8 56.2 201.2 58.3 203.6 60.5 206.0 62.7 208.4 64.8 210.8 66.9 213.2 69 215.6 71.1 218.0 73.1 220.4 75.1 222.8 77 225.2 78.9 227.6 80.7 230.0 82.5 232.4 84.2 234.8 85.9 237.2 87.5 239.6 89 242.0 90.6 244.4 92 246.8 93.4 249.2 94.7 251.6 96 254.0 97.2 256.4 98.3 258.8 99.3 261.2 100.3 263.6 101.1 266.0 101.8 268.4 102.5 270.8 102.9 273.2 103.3 275.6 103.4 278.0 103.4 280.4 103.3 282.8 102.9 285.2 102.4 287.6 101.7 290.0 100.7 thin
pline 170.0 34.5 172.4 34.6 174.8 34.6 177.2 34.7 179.6 34.7 182.0 34.8 184.4 34.8 186.8 34.9 189.2 34.9 191.6 34.9 194.0 35 196.4 35 198.8 35.1 201.2 35.1 203.6 35.1 206.0 35.2 208.4 35.2 210.8 35.2 213.2 35.2 215.6 35.2 218.0 35.1 220.4 35.1 222.8 35 225.2 34.8 227.6 34.7 230.0 34.5 232.4 34.3 234.8 34 237.2 33.7 239.6 33.4 242.0 33 244.4 32.7 246.8 32.3 249.2 31.9 251.6 31.5 254.0 31.2 256.4 30.8 258.8 30.5 261.2 30.3 263.6 30.1 266.0 30 268.4 29.9 270.8 29.9 273.2 30.1 275.6 30.3 278.0 30.7 280.4 31.2 282.8 31.8 285.2 32.6 287.6 33.5 290.0 34.5 thin
pline 170.0 34.5 172.4 34.1 174.8 33.6 177.2 33.2 179.6 32.8 182.0 32.3 184.4 31.8 186.8 31.4 189.2 30.9 191.6 30.5 194.0 30.1 196.4 29.7 198.8 29.4 201.2 29.1 203.6 28.9 206.0 28.8 208.4 28.8 210.8 28.8 213.2 29 215.6 29.3 218.0 29.8 220.4 30.4 222.8 31.2 225.2 32.1 227.6 33.2 230.0 34.5 232.4 35.9 234.8 37.5 237.2 39.3 239.6 41.2 242.0 43.3 244.4 45.5 246.8 47.8 249.2 50.2 251.6 52.7 254.0 55.2 256.4 57.8 258.8 60.3 261.2 62.9 263.6 65.4 266.0 67.8 268.4 70.1 270.8 72.3 273.2 74.3 275.6 76.2 278.0 77.8 280.4 79.3 282.8 80.4 285.2 81.4 287.6 82.1 290.0 82.5 thin
pline 170.0 34.5 172.4 35.6 174.8 36.9 177.2 38.3 179.6 40 182.0 41.8 184.4 43.8 186.8 45.9 189.2 48.2 191.6 50.6 194.0 53.1 196.4 55.6 198.8 58.2 201.2 60.8 203.6 63.4 206.0 65.9 208.4 68.4 210.8 70.7 213.2 72.9 215.6 75 218.0 76.8 220.4 78.5 222.8 79.9 225.2 81 227.6 81.9 230.0 82.5 232.4 82.8 234.8 82.8 237.2 82.6 239.6 82.1 242.0 81.3 244.4 80.2 246.8 79 249.2 77.5 251.6 75.9 254.0 74.1 256.4 72.3 258.8 70.3 261.2 68.3 263.6 66.3 266.0 64.3 268.4 62.4 270.8 60.6 273.2 58.9 275.6 57.4 278.0 56 280.4 54.9 282.8 54 285.2 53.3 287.6 52.9 290.0 52.7 thin
pline 170.0 52.7 172.4 52.6 174.8 52.8 177.2 53.1 179.6 53.5 182.0 54.2 184.4 55 186.8 56 189.2 57.1 191.6 58.3 194.0 59.7 196.4 61.1 198.8 62.6 201.2 64.1 203.6 65.7 206.0 67.3 208.4 69 210.8 70.6 213.2 72.2 215.6 73.8 218.0 75.4 220.4 76.9 222.8 78.4 225.2 79.8 227.6 81.2 230.0 82.5 232.4 83.7 234.8 84.9 237.2 86 239.6 87.1 242.0 88 244.4 89 246.8 89.8 249.2 90.7 251.6 91.4 254.0 92.2 256.4 92.8 258.8 93.5 261.2 94.1 263.6 94.7 266.0 95.3 268.4 95.9 270.8 96.4 273.2 96.9 275.6 97.5 278.0 98 280.4 98.6 282.8 99.1 285.2 99.6 287.6 100.2 290.0 100.7 thin
pline 170.0 34.5 172.4 34.3 174.8 34.1 177.2 33.8 179.6 33.5 182.0 33.1 184.4 32.7 186.8 32.3 189.2 31.9 191.6 31.5 194.0 31.1 196.4 30.7 198.8 30.3 201.2 30 203.6 29.7 206.0 29.5 208.4 29.4 210.8 29.4 213.2 29.5 215.6 29.8 218.0 30.1 220.4 30.7 222.8 31.4 225.2 32.2 227.6 33.3 230.0 34.5 232.4 35.9 234.8 37.4 237.2 39.1 239.6 41 242.0 43.1 244.4 45.2 246.8 47.5 249.2 49.9 251.6 52.3 254.0 54.8 256.4 57.3 258.8 59.9 261.2 62.4 263.6 64.8 266.0 67.2 268.4 69.5 270.8 71.7 273.2 73.7 275.6 75.6 278.0 77.2 280.4 78.7 282.8 80 285.2 81.1 287.6 81.9 290.0 82.5 thin
pline 170.0 100.7 172.4 101.2 174.8 101.8 177.2 102.3 179.6 102.8 182.0 103.3 184.4 103.9 186.8 104.4 189.2 104.8 191.6 105.3 194.0 105.7 196.4 106 198.8 106.3 201.2 106.6 203.6 106.7 206.0 106.8 208.4 106.8 210.8 106.7 213.2 106.4 215.6 106.1 218.0 105.5 220.4 104.9 222.8 104.1 225.2 103.1 227.6 102 230.0 100.7 232.4 99.3 234.8 97.7 237.2 95.9 239.6 94 242.0 92 244.4 89.8 246.8 87.5 249.2 85.2 251.6 82.7 254.0 80.2 256.4 77.7 258.8 75.2 261.2 72.6 263.6 70.2 266.0 67.8 268.4 65.5 270.8 63.3 273.2 61.2 275.6 59.3 278.0 57.7 280.4 56.2 282.8 55 285.2 54 287.6 53.2 290.0 52.7 thin
pline 170.0 52.7 172.4 52.2 174.8 52 177.2 51.9 179.6 52.1 182.0 52.6 184.4 53.2 186.8 54.1 189.2 55.1 191.6 56.3 194.0 57.6 196.4 59.1 198.8 60.7 201.2 62.3 203.6 64 206.0 65.8 208.4 67.6 210.8 69.4 213.2 71.2 215.6 73 218.0 74.7 220.4 76.4 222.8 78 225.2 79.6 227.6 81.1 230.0 82.5 232.4 83.8 234.8 85.1 237.2 86.3 239.6 87.4 242.0 88.4 244.4 89.3 246.8 90.2 249.2 91 251.6 91.8 254.0 92.5 256.4 93.2 258.8 93.8 261.2 94.4 263.6 95 266.0 95.5 268.4 96.1 270.8 96.6 273.2 97.1 275.6 97.6 278.0 98.1 280.4 98.6 282.8 99.1 285.2 99.6 287.6 100.2 290.0 100.7 thin
text 230 7 "binary, with ISI" center bold size=7.4
pline 320.0 57.6 322.4 58.3 324.8 58.9 327.2 59.4 329.6 59.9 332.0 60.3 334.4 60.6 336.8 60.8 339.2 61 341.6 61.1 344.0 61.2 346.4 61.2 348.8 61.2 351.2 61.2 353.6 61.2 356.0 61.1 358.4 61 360.8 60.8 363.2 60.7 365.6 60.4 368.0 60.1 370.4 59.8 372.8 59.4 375.2 58.9 377.6 58.3 380.0 57.6 382.4 56.8 384.8 56 387.2 55 389.6 54 392.0 52.8 394.4 51.6 396.8 50.3 399.2 48.9 401.6 47.5 404.0 46.1 406.4 44.6 408.8 43.2 411.2 41.8 413.6 40.5 416.0 39.2 418.4 38.1 420.8 37.1 423.2 36.3 425.6 35.7 428.0 35.4 430.4 35.3 432.8 35.4 435.2 35.8 437.6 36.6 440.0 37.6 thin
pline 320.0 77.6 322.4 76.7 324.8 75.6 327.2 74.3 329.6 73 332.0 71.5 334.4 69.9 336.8 68.3 339.2 66.5 341.6 64.7 344.0 62.8 346.4 60.9 348.8 58.9 351.2 57 353.6 55 356.0 53.1 358.4 51.2 360.8 49.3 363.2 47.6 365.6 45.9 368.0 44.2 370.4 42.7 372.8 41.3 375.2 39.9 377.6 38.7 380.0 37.6 382.4 36.6 384.8 35.7 387.2 35 389.6 34.3 392.0 33.7 394.4 33.3 396.8 32.9 399.2 32.7 401.6 32.5 404.0 32.5 406.4 32.5 408.8 32.6 411.2 32.7 413.6 32.9 416.0 33.2 418.4 33.5 420.8 33.8 423.2 34.2 425.6 34.7 428.0 35.1 430.4 35.6 432.8 36.1 435.2 36.6 437.6 37.1 440.0 37.6 thin
pline 320.0 37.6 322.4 37.7 324.8 37.8 327.2 38.2 329.6 38.6 332.0 39.1 334.4 39.8 336.8 40.5 339.2 41.3 341.6 42.2 344.0 43.2 346.4 44.2 348.8 45.2 351.2 46.3 353.6 47.4 356.0 48.5 358.4 49.6 360.8 50.6 363.2 51.7 365.6 52.7 368.0 53.6 370.4 54.5 372.8 55.4 375.2 56.2 377.6 56.9 380.0 57.6 382.4 58.2 384.8 58.8 387.2 59.3 389.6 59.7 392.0 60.1 394.4 60.4 396.8 60.6 399.2 60.8 401.6 61 404.0 61.1 406.4 61.2 408.8 61.2 411.2 61.2 413.6 61.1 416.0 61 418.4 60.8 420.8 60.7 423.2 60.4 425.6 60.2 428.0 59.8 430.4 59.5 432.8 59.1 435.2 58.6 437.6 58.1 440.0 57.6 thin
pline 320.0 57.6 322.4 56.1 324.8 54.6 327.2 53.2 329.6 52 332.0 50.8 334.4 49.7 336.8 48.7 339.2 47.7 341.6 46.8 344.0 46 346.4 45.2 348.8 44.5 351.2 43.8 353.6 43.1 356.0 42.5 358.4 41.9 360.8 41.3 363.2 40.8 365.6 40.2 368.0 39.7 370.4 39.2 372.8 38.8 375.2 38.4 377.6 38 380.0 37.6 382.4 37.3 384.8 37 387.2 36.7 389.6 36.5 392.0 36.3 394.4 36.1 396.8 36 399.2 35.9 401.6 35.8 404.0 35.8 406.4 35.8 408.8 35.9 411.2 35.9 413.6 36 416.0 36.1 418.4 36.3 420.8 36.4 423.2 36.6 425.6 36.7 428.0 36.9 430.4 37 432.8 37.2 435.2 37.3 437.6 37.5 440.0 37.6 thin
pline 320.0 37.6 322.4 38.9 324.8 40.5 327.2 42.2 329.6 44.2 332.0 46.5 334.4 48.9 336.8 51.4 339.2 54.2 341.6 57.1 344.0 60.1 346.4 63.1 348.8 66.2 351.2 69.4 353.6 72.5 356.0 75.6 358.4 78.6 360.8 81.5 363.2 84.3 365.6 86.9 368.0 89.3 370.4 91.4 372.8 93.4 375.2 95.1 377.6 96.5 380.0 97.6 382.4 98.4 384.8 99 387.2 99.3 389.6 99.3 392.0 99.1 394.4 98.6 396.8 97.9 399.2 96.9 401.6 95.8 404.0 94.6 406.4 93.3 408.8 91.8 411.2 90.3 413.6 88.8 416.0 87.3 418.4 85.8 420.8 84.4 423.2 83 425.6 81.8 428.0 80.7 430.4 79.8 432.8 79 435.2 78.3 437.6 77.9 440.0 77.6 thin
pline 320.0 77.6 322.4 75.7 324.8 73.8 327.2 71.8 329.6 69.8 332.0 67.8 334.4 65.7 336.8 63.6 339.2 61.5 341.6 59.4 344.0 57.3 346.4 55.2 348.8 53.1 351.2 51.1 353.6 49.2 356.0 47.4 358.4 45.6 360.8 44 363.2 42.6 365.6 41.3 368.0 40.1 370.4 39.2 372.8 38.5 375.2 38 377.6 37.7 380.0 37.6 382.4 37.8 384.8 38.2 387.2 38.8 389.6 39.7 392.0 40.7 394.4 42 396.8 43.5 399.2 45.1 401.6 46.9 404.0 48.8 406.4 50.8 408.8 52.9 411.2 55.1 413.6 57.3 416.0 59.5 418.4 61.7 420.8 63.8 423.2 65.9 425.6 67.9 428.0 69.8 430.4 71.7 432.8 73.3 435.2 74.9 437.6 76.3 440.0 77.6 thin
pline 320.0 37.6 322.4 37.7 324.8 38.1 327.2 38.8 329.6 39.7 332.0 40.9 334.4 42.3 336.8 44 339.2 45.9 341.6 47.9 344.0 50.1 346.4 52.3 348.8 54.7 351.2 57.1 353.6 59.5 356.0 61.9 358.4 64.2 360.8 66.4 363.2 68.5 365.6 70.4 368.0 72.2 370.4 73.7 372.8 75.1 375.2 76.2 377.6 77 380.0 77.6 382.4 77.9 384.8 78 387.2 77.8 389.6 77.4 392.0 76.8 394.4 76 396.8 75 399.2 73.8 401.6 72.5 404.0 71.1 406.4 69.7 408.8 68.2 411.2 66.6 413.6 65.2 416.0 63.7 418.4 62.4 420.8 61.1 423.2 60 425.6 59.1 428.0 58.3 430.4 57.8 432.8 57.4 435.2 57.2 437.6 57.3 440.0 57.6 thin
pline 320.0 97.6 322.4 97 324.8 96.4 327.2 95.8 329.6 95.2 332.0 94.5 334.4 93.9 336.8 93.2 339.2 92.5 341.6 91.8 344.0 91.1 346.4 90.4 348.8 89.7 351.2 88.9 353.6 88.2 356.0 87.3 358.4 86.5 360.8 85.7 363.2 84.8 365.6 83.9 368.0 82.9 370.4 81.9 372.8 80.9 375.2 79.8 377.6 78.7 380.0 77.6 382.4 76.4 384.8 75.2 387.2 74 389.6 72.8 392.0 71.5 394.4 70.3 396.8 69 399.2 67.7 401.6 66.5 404.0 65.2 406.4 64 408.8 62.9 411.2 61.8 413.6 60.8 416.0 59.9 418.4 59 420.8 58.3 423.2 57.7 425.6 57.2 428.0 56.9 430.4 56.7 432.8 56.7 435.2 56.8 437.6 57.1 440.0 57.6 thin
pline 320.0 57.6 322.4 58.7 324.8 59.8 327.2 61 329.6 62.2 332.0 63.4 334.4 64.6 336.8 65.9 339.2 67.2 341.6 68.4 344.0 69.7 346.4 70.9 348.8 72.1 351.2 73.3 353.6 74.4 356.0 75.4 358.4 76.3 360.8 77.2 363.2 77.8 365.6 78.4 368.0 78.7 370.4 78.9 372.8 78.9 375.2 78.7 377.6 78.2 380.0 77.6 382.4 76.7 384.8 75.6 387.2 74.3 389.6 72.8 392.0 71.1 394.4 69.1 396.8 67.1 399.2 64.8 401.6 62.5 404.0 60.1 406.4 57.6 408.8 55.1 411.2 52.6 413.6 50.2 416.0 47.9 418.4 45.7 420.8 43.7 423.2 41.9 425.6 40.3 428.0 39 430.4 38.1 432.8 37.4 435.2 37.1 437.6 37.2 440.0 37.6 thin
pline 320.0 57.6 322.4 57.2 324.8 57 327.2 57.1 329.6 57.4 332.0 57.8 334.4 58.5 336.8 59.3 339.2 60.2 341.6 61.3 344.0 62.5 346.4 63.8 348.8 65.1 351.2 66.5 353.6 67.8 356.0 69.2 358.4 70.5 360.8 71.7 363.2 72.9 365.6 73.9 368.0 74.9 370.4 75.7 372.8 76.4 375.2 76.9 377.6 77.3 380.0 77.6 382.4 77.7 384.8 77.7 387.2 77.6 389.6 77.3 392.0 76.9 394.4 76.4 396.8 75.8 399.2 75.1 401.6 74.3 404.0 73.5 406.4 72.6 408.8 71.7 411.2 70.8 413.6 69.8 416.0 68.7 418.4 67.7 420.8 66.7 423.2 65.6 425.6 64.5 428.0 63.4 430.4 62.3 432.8 61.2 435.2 60 437.6 58.8 440.0 57.6 thin
pline 320.0 97.6 322.4 97.7 324.8 97.6 327.2 97.4 329.6 97.1 332.0 96.7 334.4 96.2 336.8 95.6 339.2 94.9 341.6 94.1 344.0 93.3 346.4 92.4 348.8 91.5 351.2 90.5 353.6 89.6 356.0 88.5 358.4 87.5 360.8 86.5 363.2 85.4 365.6 84.3 368.0 83.2 370.4 82.1 372.8 81 375.2 79.9 377.6 78.8 380.0 77.6 382.4 76.4 384.8 75.3 387.2 74.1 389.6 72.8 392.0 71.6 394.4 70.4 396.8 69.1 399.2 67.9 401.6 66.7 404.0 65.5 406.4 64.3 408.8 63.1 411.2 62 413.6 61 416.0 60 418.4 59.2 420.8 58.4 423.2 57.7 425.6 57.2 428.0 56.9 430.4 56.7 432.8 56.6 435.2 56.8 437.6 57.1 440.0 57.6 thin
pline 320.0 77.6 322.4 77 324.8 76.4 327.2 76 329.6 75.7 332.0 75.4 334.4 75.2 336.8 75.2 339.2 75.1 341.6 75.2 344.0 75.2 346.4 75.3 348.8 75.5 351.2 75.6 353.6 75.8 356.0 76 358.4 76.2 360.8 76.4 363.2 76.6 365.6 76.7 368.0 76.9 370.4 77.1 372.8 77.2 375.2 77.3 377.6 77.5 380.0 77.6 382.4 77.7 384.8 77.8 387.2 78 389.6 78.1 392.0 78.2 394.4 78.3 396.8 78.4 399.2 78.5 401.6 78.6 404.0 78.7 406.4 78.8 408.8 78.9 411.2 79 413.6 79.1 416.0 79.1 418.4 79.1 420.8 79.1 423.2 79.1 425.6 79 428.0 78.9 430.4 78.7 432.8 78.5 435.2 78.2 437.6 77.9 440.0 77.6 thin
pline 320.0 97.6 322.4 98 324.8 98.1 327.2 98.1 329.6 98 332.0 97.6 334.4 97.2 336.8 96.5 339.2 95.8 341.6 94.9 344.0 93.9 346.4 92.8 348.8 91.6 351.2 90.4 353.6 89.1 356.0 87.9 358.4 86.6 360.8 85.3 363.2 84.1 365.6 82.9 368.0 81.8 370.4 80.7 372.8 79.8 375.2 78.9 377.6 78.2 380.0 77.6 382.4 77.1 384.8 76.8 387.2 76.5 389.6 76.4 392.0 76.4 394.4 76.6 396.8 76.8 399.2 77.1 401.6 77.5 404.0 77.9 406.4 78.4 408.8 78.8 411.2 79.3 413.6 79.8 416.0 80.2 418.4 80.5 420.8 80.8 423.2 80.9 425.6 81 428.0 80.8 430.4 80.6 432.8 80.1 435.2 79.5 437.6 78.6 440.0 77.6 thin
pline 320.0 97.6 322.4 98.5 324.8 99.1 327.2 99.5 329.6 99.7 332.0 99.6 334.4 99.3 336.8 98.8 339.2 98.1 341.6 97.2 344.0 96.2 346.4 95 348.8 93.7 351.2 92.4 353.6 91 356.0 89.5 358.4 88.1 360.8 86.6 363.2 85.2 365.6 83.8 368.0 82.5 370.4 81.3 372.8 80.2 375.2 79.2 377.6 78.4 380.0 77.6 382.4 77 384.8 76.5 387.2 76.1 389.6 75.9 392.0 75.8 394.4 75.8 396.8 75.9 399.2 76 401.6 76.3 404.0 76.6 406.4 76.9 408.8 77.3 411.2 77.7 413.6 78 416.0 78.4 418.4 78.7 420.8 78.9 423.2 79.1 425.6 79.2 428.0 79.2 430.4 79.1 432.8 78.9 435.2 78.6 437.6 78.2 440.0 77.6 thin
pline 320.0 57.6 322.4 57.4 324.8 57.2 327.2 57 329.6 56.7 332.0 56.5 334.4 56.2 336.8 55.9 339.2 55.6 341.6 55.3 344.0 55 346.4 54.7 348.8 54.4 351.2 54.1 353.6 53.9 356.0 53.7 358.4 53.6 360.8 53.6 363.2 53.7 365.6 53.9 368.0 54.2 370.4 54.6 372.8 55.1 375.2 55.8 377.6 56.6 380.0 57.6 382.4 58.7 384.8 60 387.2 61.3 389.6 62.9 392.0 64.5 394.4 66.2 396.8 68.1 399.2 70 401.6 72 404.0 74.1 406.4 76.1 408.8 78.2 411.2 80.3 413.6 82.3 416.0 84.3 418.4 86.2 420.8 88 423.2 89.7 425.6 91.3 428.0 92.8 430.4 94.1 432.8 95.2 435.2 96.2 437.6 97 440.0 97.6 thin
pline 320.0 97.6 322.4 97.5 324.8 97.5 327.2 97.6 329.6 97.7 332.0 97.8 334.4 98 336.8 98.2 339.2 98.4 341.6 98.6 344.0 98.8 346.4 99 348.8 99.2 351.2 99.4 353.6 99.5 356.0 99.6 358.4 99.6 360.8 99.6 363.2 99.5 365.6 99.4 368.0 99.3 370.4 99 372.8 98.8 375.2 98.4 377.6 98 380.0 97.6 382.4 97.1 384.8 96.6 387.2 96 389.6 95.4 392.0 94.7 394.4 94 396.8 93.3 399.2 92.6 401.6 91.8 404.0 91 406.4 90.3 408.8 89.4 411.2 88.6 413.6 87.8 416.0 86.9 418.4 86.1 420.8 85.2 423.2 84.3 425.6 83.4 428.0 82.5 430.4 81.5 432.8 80.6 435.2 79.6 437.6 78.6 440.0 77.6 thin
pline 320.0 77.6 322.4 77.1 324.8 76.6 327.2 76.1 329.6 75.7 332.0 75.4 334.4 75.1 336.8 74.8 339.2 74.6 341.6 74.4 344.0 74.2 346.4 74.1 348.8 74 351.2 74 353.6 74 356.0 74.1 358.4 74.2 360.8 74.3 363.2 74.5 365.6 74.8 368.0 75.1 370.4 75.5 372.8 75.9 375.2 76.4 377.6 77 380.0 77.6 382.4 78.3 384.8 79 387.2 79.8 389.6 80.7 392.0 81.6 394.4 82.6 396.8 83.6 399.2 84.6 401.6 85.7 404.0 86.7 406.4 87.8 408.8 88.9 411.2 89.9 413.6 91 416.0 91.9 418.4 92.9 420.8 93.8 423.2 94.6 425.6 95.3 428.0 95.9 430.4 96.5 432.8 96.9 435.2 97.2 437.6 97.5 440.0 97.6 thin
pline 320.0 37.6 322.4 37.9 324.8 38.5 327.2 39.3 329.6 40.4 332.0 41.8 334.4 43.3 336.8 45.1 339.2 47.1 341.6 49.3 344.0 51.6 346.4 54 348.8 56.4 351.2 58.9 353.6 61.4 356.0 63.8 358.4 66.1 360.8 68.3 363.2 70.4 365.6 72.2 368.0 73.8 370.4 75.2 372.8 76.2 375.2 77 377.6 77.5 380.0 77.6 382.4 77.4 384.8 76.9 387.2 76 389.6 74.8 392.0 73.4 394.4 71.7 396.8 69.7 399.2 67.5 401.6 65.1 404.0 62.6 406.4 60.1 408.8 57.4 411.2 54.8 413.6 52.2 416.0 49.6 418.4 47.3 420.8 45 423.2 43 425.6 41.3 428.0 39.8 430.4 38.7 432.8 37.8 435.2 37.4 437.6 37.3 440.0 37.6 thin
pline 320.0 97.6 322.4 96.3 324.8 94.9 327.2 93.4 329.6 91.8 332.0 90.1 334.4 88.4 336.8 86.5 339.2 84.6 341.6 82.7 344.0 80.7 346.4 78.7 348.8 76.6 351.2 74.6 353.6 72.6 356.0 70.7 358.4 68.8 360.8 67 363.2 65.3 365.6 63.8 368.0 62.3 370.4 61 372.8 59.9 375.2 59 377.6 58.2 380.0 57.6 382.4 57.2 384.8 57 387.2 57 389.6 57.1 392.0 57.4 394.4 57.9 396.8 58.6 399.2 59.3 401.6 60.2 404.0 61.2 406.4 62.3 408.8 63.5 411.2 64.7 413.6 65.9 416.0 67.1 418.4 68.4 420.8 69.6 423.2 70.8 425.6 72 428.0 73.1 430.4 74.1 432.8 75.1 435.2 76 437.6 76.9 440.0 77.6 thin
pline 320.0 77.6 322.4 78.1 324.8 78.7 327.2 79.4 329.6 80.2 332.0 81.1 334.4 82.1 336.8 83.1 339.2 84.1 341.6 85.2 344.0 86.4 346.4 87.5 348.8 88.6 351.2 89.7 353.6 90.7 356.0 91.7 358.4 92.7 360.8 93.6 363.2 94.4 365.6 95.1 368.0 95.8 370.4 96.3 372.8 96.8 375.2 97.2 377.6 97.4 380.0 97.6 382.4 97.7 384.8 97.7 387.2 97.6 389.6 97.4 392.0 97.1 394.4 96.8 396.8 96.3 399.2 95.8 401.6 95.3 404.0 94.6 406.4 93.9 408.8 93.2 411.2 92.4 413.6 91.5 416.0 90.5 418.4 89.5 420.8 88.5 423.2 87.3 425.6 86.1 428.0 84.9 430.4 83.6 432.8 82.2 435.2 80.7 437.6 79.2 440.0 77.6 thin
pline 320.0 37.6 322.4 37.6 324.8 37.7 327.2 37.7 329.6 37.7 332.0 37.7 334.4 37.8 336.8 37.8 339.2 37.8 341.6 37.8 344.0 37.8 346.4 37.8 348.8 37.8 351.2 37.8 353.6 37.8 356.0 37.8 358.4 37.9 360.8 37.9 363.2 37.9 365.6 37.9 368.0 37.9 370.4 37.9 372.8 37.8 375.2 37.8 377.6 37.7 380.0 37.6 382.4 37.5 384.8 37.3 387.2 37.1 389.6 36.9 392.0 36.7 394.4 36.4 396.8 36.1 399.2 35.8 401.6 35.5 404.0 35.2 406.4 34.8 408.8 34.5 411.2 34.3 413.6 34 416.0 33.8 418.4 33.7 420.8 33.7 423.2 33.7 425.6 33.9 428.0 34.1 430.4 34.5 432.8 35.1 435.2 35.8 437.6 36.6 440.0 37.6 thin
pline 320.0 57.6 322.4 58.7 324.8 60.1 327.2 61.6 329.6 63.2 332.0 65 334.4 66.9 336.8 68.9 339.2 71 341.6 73.2 344.0 75.4 346.4 77.7 348.8 79.9 351.2 82.1 353.6 84.3 356.0 86.4 358.4 88.3 360.8 90.1 363.2 91.8 365.6 93.3 368.0 94.6 370.4 95.7 372.8 96.5 375.2 97.1 377.6 97.5 380.0 97.6 382.4 97.5 384.8 97.1 387.2 96.4 389.6 95.5 392.0 94.4 394.4 93.1 396.8 91.6 399.2 90 401.6 88.1 404.0 86.2 406.4 84.1 408.8 82 411.2 79.8 413.6 77.6 416.0 75.4 418.4 73.2 420.8 71 423.2 68.9 425.6 66.9 428.0 65 430.4 63.3 432.8 61.6 435.2 60.1 437.6 58.8 440.0 57.6 thin
pline 320.0 57.6 322.4 58.2 324.8 58.8 327.2 59.6 329.6 60.4 332.0 61.4 334.4 62.3 336.8 63.4 339.2 64.4 341.6 65.5 344.0 66.7 346.4 67.8 348.8 68.9 351.2 70 353.6 71.1 356.0 72.1 358.4 73.1 360.8 74 363.2 74.8 365.6 75.6 368.0 76.2 370.4 76.7 372.8 77.1 375.2 77.4 377.6 77.6 380.0 77.6 382.4 77.5 384.8 77.3 387.2 77 389.6 76.5 392.0 76 394.4 75.3 396.8 74.5 399.2 73.7 401.6 72.8 404.0 71.8 406.4 70.8 408.8 69.7 411.2 68.6 413.6 67.5 416.0 66.4 418.4 65.3 420.8 64.2 423.2 63.2 425.6 62.2 428.0 61.3 430.4 60.4 432.8 59.6 435.2 58.9 437.6 58.2 440.0 57.6 thin
pline 320.0 37.6 322.4 38.5 324.8 39.6 327.2 40.8 329.6 42.2 332.0 43.8 334.4 45.6 336.8 47.5 339.2 49.5 341.6 51.6 344.0 53.8 346.4 56 348.8 58.3 351.2 60.6 353.6 62.8 356.0 65 358.4 67.1 360.8 69 363.2 70.9 365.6 72.5 368.0 74 370.4 75.2 372.8 76.2 375.2 76.9 377.6 77.4 380.0 77.6 382.4 77.5 384.8 77.1 387.2 76.5 389.6 75.6 392.0 74.4 394.4 73 396.8 71.4 399.2 69.6 401.6 67.6 404.0 65.4 406.4 63.2 408.8 60.9 411.2 58.5 413.6 56.1 416.0 53.8 418.4 51.4 420.8 49.2 423.2 47.1 425.6 45.2 428.0 43.4 430.4 41.8 432.8 40.4 435.2 39.2 437.6 38.3 440.0 37.6 thin
pline 320.0 77.6 322.4 77.9 324.8 77.9 327.2 77.7 329.6 77.3 332.0 76.7 334.4 75.9 336.8 74.9 339.2 73.7 341.6 72.4 344.0 71 346.4 69.6 348.8 68.1 351.2 66.5 353.6 65 356.0 63.6 358.4 62.2 360.8 60.9 363.2 59.8 365.6 58.8 368.0 58.1 370.4 57.5 372.8 57.2 375.2 57.1 377.6 57.2 380.0 57.6 382.4 58.2 384.8 59.1 387.2 60.3 389.6 61.6 392.0 63.2 394.4 65 396.8 66.9 399.2 69 401.6 71.2 404.0 73.4 406.4 75.8 408.8 78.1 411.2 80.5 413.6 82.7 416.0 85 418.4 87.1 420.8 89.1 423.2 90.9 425.6 92.5 428.0 94 430.4 95.2 432.8 96.1 435.2 96.9 437.6 97.4 440.0 97.6 thin
pline 320.0 97.6 322.4 97.6 324.8 97.6 327.2 97.6 329.6 97.6 332.0 97.7 334.4 97.8 336.8 98 339.2 98.1 341.6 98.3 344.0 98.5 346.4 98.7 348.8 98.8 351.2 99 353.6 99.2 356.0 99.3 358.4 99.4 360.8 99.4 363.2 99.4 365.6 99.4 368.0 99.3 370.4 99.1 372.8 98.8 375.2 98.5 377.6 98.1 380.0 97.6 382.4 97 384.8 96.4 387.2 95.6 389.6 94.8 392.0 93.9 394.4 93 396.8 91.9 399.2 90.9 401.6 89.8 404.0 88.6 406.4 87.5 408.8 86.3 411.2 85.2 413.6 84.1 416.0 83 418.4 82 420.8 81 423.2 80.2 425.6 79.4 428.0 78.8 430.4 78.3 432.8 77.9 435.2 77.6 437.6 77.5 440.0 77.6 thin
pline 320.0 77.6 322.4 77.1 324.8 76.5 327.2 75.8 329.6 75.1 332.0 74.4 334.4 73.6 336.8 72.7 339.2 71.9 341.6 70.9 344.0 70 346.4 69 348.8 68 351.2 67.1 353.6 66.1 356.0 65.1 358.4 64.1 360.8 63.2 363.2 62.3 365.6 61.4 368.0 60.6 370.4 59.9 372.8 59.2 375.2 58.6 377.6 58 380.0 57.6 382.4 57.2 384.8 57 387.2 56.8 389.6 56.6 392.0 56.6 394.4 56.6 396.8 56.7 399.2 56.8 401.6 57 404.0 57.2 406.4 57.5 408.8 57.7 411.2 58 413.6 58.2 416.0 58.4 418.4 58.6 420.8 58.8 423.2 58.9 425.6 58.9 428.0 58.9 430.4 58.8 432.8 58.6 435.2 58.3 437.6 58 440.0 57.6 thin
pline 320.0 77.6 322.4 76.3 324.8 74.9 327.2 73.2 329.6 71.4 332.0 69.5 334.4 67.4 336.8 65.2 339.2 62.9 341.6 60.5 344.0 58.1 346.4 55.7 348.8 53.4 351.2 51 353.6 48.8 356.0 46.7 358.4 44.7 360.8 42.9 363.2 41.3 365.6 40 368.0 38.8 370.4 38 372.8 37.4 375.2 37.2 377.6 37.2 380.0 37.6 382.4 38.3 384.8 39.3 387.2 40.5 389.6 42.1 392.0 43.9 394.4 46 396.8 48.4 399.2 50.9 401.6 53.6 404.0 56.5 406.4 59.4 408.8 62.5 411.2 65.6 413.6 68.8 416.0 71.9 418.4 75.1 420.8 78.1 423.2 81.1 425.6 83.9 428.0 86.6 430.4 89.2 432.8 91.6 435.2 93.8 437.6 95.8 440.0 97.6 thin
pline 320.0 77.6 322.4 77.6 324.8 77.6 327.2 77.5 329.6 77.5 332.0 77.5 334.4 77.5 336.8 77.5 339.2 77.5 341.6 77.5 344.0 77.4 346.4 77.4 348.8 77.4 351.2 77.4 353.6 77.4 356.0 77.5 358.4 77.5 360.8 77.5 363.2 77.5 365.6 77.5 368.0 77.5 370.4 77.5 372.8 77.6 375.2 77.6 377.6 77.6 380.0 77.6 382.4 77.6 384.8 77.6 387.2 77.6 389.6 77.6 392.0 77.6 394.4 77.6 396.8 77.5 399.2 77.5 401.6 77.5 404.0 77.4 406.4 77.4 408.8 77.4 411.2 77.3 413.6 77.3 416.0 77.3 418.4 77.3 420.8 77.2 423.2 77.2 425.6 77.2 428.0 77.3 430.4 77.3 432.8 77.4 435.2 77.4 437.6 77.5 440.0 77.6 thin
pline 320.0 57.6 322.4 57.8 324.8 58.2 327.2 59 329.6 59.9 332.0 61.2 334.4 62.7 336.8 64.3 339.2 66.2 341.6 68.2 344.0 70.3 346.4 72.5 348.8 74.8 351.2 77.1 353.6 79.5 356.0 81.7 358.4 84 360.8 86.1 363.2 88.1 365.6 90 368.0 91.8 370.4 93.3 372.8 94.7 375.2 95.9 377.6 96.8 380.0 97.6 382.4 98.2 384.8 98.5 387.2 98.7 389.6 98.7 392.0 98.4 394.4 98.1 396.8 97.5 399.2 96.9 401.6 96.1 404.0 95.2 406.4 94.3 408.8 93.2 411.2 92.1 413.6 91 416.0 89.8 418.4 88.6 420.8 87.4 423.2 86.1 425.6 84.9 428.0 83.7 430.4 82.5 432.8 81.2 435.2 80 437.6 78.8 440.0 77.6 thin
pline 320.0 97.6 322.4 96.5 324.8 95.2 327.2 93.9 329.6 92.6 332.0 91.2 334.4 89.7 336.8 88.2 339.2 86.6 341.6 84.9 344.0 83.3 346.4 81.6 348.8 79.9 351.2 78.2 353.6 76.4 356.0 74.7 358.4 72.9 360.8 71.2 363.2 69.4 365.6 67.7 368.0 66 370.4 64.2 372.8 62.6 375.2 60.9 377.6 59.2 380.0 57.6 382.4 56 384.8 54.4 387.2 52.9 389.6 51.4 392.0 49.9 394.4 48.4 396.8 47.1 399.2 45.7 401.6 44.4 404.0 43.2 406.4 42 408.8 40.9 411.2 39.9 413.6 39 416.0 38.2 418.4 37.5 420.8 36.9 423.2 36.4 425.6 36.1 428.0 36 430.4 35.9 432.8 36.1 435.2 36.4 437.6 36.9 440.0 37.6 thin
pline 320.0 77.6 322.4 77.4 324.8 77.2 327.2 77 329.6 76.8 332.0 76.6 334.4 76.5 336.8 76.3 339.2 76.2 341.6 76.1 344.0 76 346.4 75.9 348.8 75.8 351.2 75.7 353.6 75.7 356.0 75.7 358.4 75.7 360.8 75.7 363.2 75.8 365.6 75.9 368.0 76 370.4 76.3 372.8 76.5 375.2 76.8 377.6 77.2 380.0 77.6 382.4 78.1 384.8 78.6 387.2 79.2 389.6 79.9 392.0 80.6 394.4 81.3 396.8 82.1 399.2 83 401.6 83.8 404.0 84.7 406.4 85.7 408.8 86.6 411.2 87.6 413.6 88.5 416.0 89.5 418.4 90.4 420.8 91.4 423.2 92.3 425.6 93.1 428.0 94 430.4 94.8 432.8 95.6 435.2 96.3 437.6 97 440.0 97.6 thin
pline 320.0 37.6 322.4 38.3 324.8 39.1 327.2 39.9 329.6 40.8 332.0 41.7 334.4 42.6 336.8 43.6 339.2 44.7 341.6 45.7 344.0 46.8 346.4 47.9 348.8 49 351.2 50.1 353.6 51.1 356.0 52.1 358.4 53.1 360.8 54 363.2 54.8 365.6 55.6 368.0 56.2 370.4 56.7 372.8 57.2 375.2 57.4 377.6 57.6 380.0 57.6 382.4 57.5 384.8 57.2 387.2 56.8 389.6 56.3 392.0 55.6 394.4 54.9 396.8 54 399.2 53.1 401.6 52 404.0 50.9 406.4 49.8 408.8 48.6 411.2 47.4 413.6 46.2 416.0 45.1 418.4 43.9 420.8 42.9 423.2 41.8 425.6 40.9 428.0 40.1 430.4 39.3 432.8 38.7 435.2 38.2 437.6 37.8 440.0 37.6 thin
pline 320.0 57.6 322.4 58.4 324.8 59.3 327.2 60.5 329.6 61.8 332.0 63.2 334.4 64.8 336.8 66.6 339.2 68.4 341.6 70.4 344.0 72.4 346.4 74.5 348.8 76.6 351.2 78.7 353.6 80.8 356.0 82.9 358.4 84.9 360.8 86.8 363.2 88.7 365.6 90.4 368.0 92 370.4 93.4 372.8 94.7 375.2 95.8 377.6 96.8 380.0 97.6 382.4 98.2 384.8 98.7 387.2 99 389.6 99.1 392.0 99.1 394.4 98.9 396.8 98.6 399.2 98.1 401.6 97.6 404.0 96.9 406.4 96.1 408.8 95.3 411.2 94.3 413.6 93.3 416.0 92.2 418.4 91 420.8 89.8 423.2 88.5 425.6 87.2 428.0 85.7 430.4 84.3 432.8 82.7 435.2 81.1 437.6 79.4 440.0 77.6 thin
pline 320.0 37.6 322.4 38.9 324.8 40.4 327.2 42.3 329.6 44.5 332.0 47 334.4 49.7 336.8 52.7 339.2 55.8 341.6 59.1 344.0 62.5 346.4 66 348.8 69.5 351.2 73 353.6 76.4 356.0 79.7 358.4 82.9 360.8 85.8 363.2 88.5 365.6 90.9 368.0 93 370.4 94.7 372.8 96.1 375.2 97 377.6 97.5 380.0 97.6 382.4 97.3 384.8 96.5 387.2 95.3 389.6 93.8 392.0 91.8 394.4 89.6 396.8 87 399.2 84.1 401.6 81 404.0 77.8 406.4 74.4 408.8 70.9 411.2 67.3 413.6 63.8 416.0 60.4 418.4 57 420.8 53.8 423.2 50.8 425.6 48 428.0 45.5 430.4 43.3 432.8 41.4 435.2 39.8 437.6 38.5 440.0 37.6 thin
pline 320.0 97.6 322.4 98 324.8 98.2 327.2 98.1 329.6 97.8 332.0 97.3 334.4 96.6 336.8 95.7 339.2 94.7 341.6 93.6 344.0 92.3 346.4 91 348.8 89.6 351.2 88.2 353.6 86.8 356.0 85.5 358.4 84.1 360.8 82.9 363.2 81.7 365.6 80.7 368.0 79.8 370.4 79 372.8 78.4 375.2 78 377.6 77.7 380.0 77.6 382.4 77.7 384.8 77.9 387.2 78.3 389.6 78.8 392.0 79.4 394.4 80.2 396.8 81.1 399.2 82.1 401.6 83.2 404.0 84.3 406.4 85.5 408.8 86.7 411.2 87.9 413.6 89.1 416.0 90.2 418.4 91.3 420.8 92.4 423.2 93.4 425.6 94.3 428.0 95.1 430.4 95.8 432.8 96.4 435.2 96.9 437.6 97.3 440.0 97.6 thin
text 380 7 "4 levels: three eyes" center bold size=7.4
:::

**Information from the eye pattern**

:::fig Interpretation of the eye pattern
type: draw
size: 460 145.4
pline 120.0 72 123.3 75 126.7 77.3 130.0 79.3 133.3 81.1 136.7 82.9 140.0 84.5 143.3 86.1 146.7 87.6 150.0 89 153.3 90.4 156.7 91.7 160.0 92.9 163.3 94.1 166.7 95.2 170.0 96.3 173.3 97.2 176.7 98.2 180.0 99 183.3 99.8 186.7 100.5 190.0 101.2 193.3 101.8 196.7 102.3 200.0 102.7 203.3 103.1 206.7 103.4 210.0 103.7 213.3 103.9 216.7 104 220.0 104 223.3 104 226.7 103.9 230.0 103.7 233.3 103.4 236.7 103.1 240.0 102.7 243.3 102.3 246.7 101.8 250.0 101.2 253.3 100.5 256.7 99.8 260.0 99 263.3 98.2 266.7 97.2 270.0 96.3 273.3 95.2 276.7 94.1 280.0 92.9 283.3 91.7 286.7 90.4 290.0 89 293.3 87.6 296.7 86.1 300.0 84.5 303.3 82.9 306.7 81.1 310.0 79.3 313.3 77.3 316.7 75 320.0 72 navy thick
pline 120.0 72 123.3 69 126.7 66.7 130.0 64.7 133.3 62.9 136.7 61.1 140.0 59.5 143.3 57.9 146.7 56.4 150.0 55 153.3 53.6 156.7 52.3 160.0 51.1 163.3 49.9 166.7 48.8 170.0 47.7 173.3 46.8 176.7 45.8 180.0 45 183.3 44.2 186.7 43.5 190.0 42.8 193.3 42.2 196.7 41.7 200.0 41.3 203.3 40.9 206.7 40.6 210.0 40.3 213.3 40.1 216.7 40 220.0 40 223.3 40 226.7 40.1 230.0 40.3 233.3 40.6 236.7 40.9 240.0 41.3 243.3 41.7 246.7 42.2 250.0 42.8 253.3 43.5 256.7 44.2 260.0 45 263.3 45.8 266.7 46.8 270.0 47.7 273.3 48.8 276.7 49.9 280.0 51.1 283.3 52.3 286.7 53.6 290.0 55 293.3 56.4 296.7 57.9 300.0 59.5 303.3 61.1 306.7 62.9 310.0 64.7 313.3 66.7 316.7 69 320.0 72 navy thick
pline 120.0 72 123.3 76.3 126.7 79.6 130.0 82.4 133.3 85.1 136.7 87.6 140.0 90 143.3 92.2 146.7 94.4 150.0 96.5 153.3 98.4 156.7 100.3 160.0 102.1 163.3 103.8 166.7 105.4 170.0 106.9 173.3 108.3 176.7 109.6 180.0 110.8 183.3 112 186.7 113 190.0 113.9 193.3 114.8 196.7 115.5 200.0 116.2 203.3 116.7 206.7 117.2 210.0 117.5 213.3 117.8 216.7 117.9 220.0 118 223.3 117.9 226.7 117.8 230.0 117.5 233.3 117.2 236.7 116.7 240.0 116.2 243.3 115.5 246.7 114.8 250.0 113.9 253.3 113 256.7 112 260.0 110.8 263.3 109.6 266.7 108.3 270.0 106.9 273.3 105.4 276.7 103.8 280.0 102.1 283.3 100.3 286.7 98.4 290.0 96.5 293.3 94.4 296.7 92.2 300.0 90 303.3 87.6 306.7 85.1 310.0 82.4 313.3 79.6 316.7 76.3 320.0 72 navy thick
pline 120.0 72 123.3 67.7 126.7 64.4 130.0 61.6 133.3 58.9 136.7 56.4 140.0 54 143.3 51.8 146.7 49.6 150.0 47.5 153.3 45.6 156.7 43.7 160.0 41.9 163.3 40.2 166.7 38.6 170.0 37.1 173.3 35.7 176.7 34.4 180.0 33.2 183.3 32 186.7 31 190.0 30.1 193.3 29.2 196.7 28.5 200.0 27.8 203.3 27.3 206.7 26.8 210.0 26.5 213.3 26.2 216.7 26.1 220.0 26 223.3 26.1 226.7 26.2 230.0 26.5 233.3 26.8 236.7 27.3 240.0 27.8 243.3 28.5 246.7 29.2 250.0 30.1 253.3 31 256.7 32 260.0 33.2 263.3 34.4 266.7 35.7 270.0 37.1 273.3 38.6 276.7 40.2 280.0 41.9 283.3 43.7 286.7 45.6 290.0 47.5 293.3 49.6 296.7 51.8 300.0 54 303.3 56.4 306.7 58.9 310.0 61.6 313.3 64.4 316.7 67.7 320.0 72 navy thick
pline 100.0 87 120.0 72 100.0 57 navy thick
pline 340.0 87 320.0 72 340.0 57 navy thick
line 220 19 220 129 red hidden
text 220 133.4 "best sampling time" center bold size=7.2
arrow 220 72 220 103.4 red
arrow 220 72 220 40.6 red
text 226 76.4 "margin" left size=7
text 226 67.4 "over noise" left size=7
line 100 72 345 72 thin
dim 121 7 319 7 "time interval for sampling"
text 350 112.4 "distortion at the" left size=7
text 350 103.4 "sampling time" left size=7
arrow 348 110 224 110 thin
text 18 116.4 "slope: sensitivity" left size=7
text 18 107.4 "to timing error" left size=7
arrow 82 110 140 94 thin
text 350 46.4 "zero crossings:" left size=7
text 350 37.4 "spread = jitter" left size=7
arrow 348 50 322 70 thin
:::

1. **Best sampling time:** the instant at which the eye is open the widest vertically.
2. **Width of the eye opening:** the time interval over which the signal can be sampled without error from ISI.
3. **Height of the eye opening** at the sampling time: the **margin over noise**. The larger it is, the more noise the system can bear.
4. **Slope of the sides:** the **sensitivity to timing error**. If the eye closes quickly as the sampling time moves, the system is sensitive to timing errors.
5. **Thickness of the lines at the sampling instant:** the amount of signal distortion (ISI).
6. **Spread of the zero crossings:** the timing jitter, which matters when the clock is recovered from the zero crossings.

**Closed eye:** when ISI is severe, the upper traces cross the lower ones and the eye is completely closed. Errors then cannot be avoided even without noise, and an equalizer is needed.

**M-ary systems:** for M amplitude levels the pattern has **M − 1 eye openings**, one above the other. In a linear system with random data they are all identical. For example, 4-level data shows three eyes.

**Use:** it is a quick way to check a data link, set the equalizer and choose the sampling instant, without stopping the transmission.

## Baseband M-ary PAM Transmission :: Explain baseband M-ary PAM transmission with the waveform of a quaternary system. Compare it with binary PAM. Data at 19.2 kb/s has to be sent over a channel of 4.8 kHz with a roll-off factor of 0.5. Find the number of levels needed. [8 marks]

In a **binary** PAM system each pulse has one of two amplitudes and carries one bit. In an **M-ary PAM** system each pulse has one of **M amplitude levels** and carries log_{2}M bits.

**Symbol duration: T = T_{b} log_{2}M**

The symbol rate 1/T is measured in **bauds**. One baud equals log_{2}M bits per second.

**Quaternary system (M = 4)**

The bits are taken two at a time (dibits). Each dibit is given one of four levels. **Gray coding** is used, so that neighbouring levels differ in only one bit.

| Dibit | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| Amplitude | −3 | −1 | +1 | +3 |

:::fig Output of a quaternary system for the data 00 10 01 11 10 00
type: draw
size: 460 121.4
arrow 110 59 392 59 thin
text 396 56.4 "t" left italic size=7
line 110 20 385 20 cons
text 104 17.4 "−3" right size=7
line 110 46 385 46 cons
text 104 43.4 "−1" right size=7
line 110 72 385 72 cons
text 104 69.4 "+1" right size=7
line 110 98 385 98 cons
text 104 95.4 "+3" right size=7
pline 110.0 20 155.0 20 155.0 98 200.0 98 200.0 46 245.0 46 245.0 72 290.0 72 290.0 98 335.0 98 335.0 20 380.0 20 navy thick
text 132.5 109.4 "00" center bold size=7.8
text 177.5 109.4 "10" center bold size=7.8
text 222.5 109.4 "01" center bold size=7.8
text 267.5 109.4 "11" center bold size=7.8
text 312.5 109.4 "10" center bold size=7.8
text 357.5 109.4 "00" center bold size=7.8
dim 110 7 155 7 "T = 2Tb"
:::

**Working**

- The transmitter forms a pulse of the chosen amplitude for each group of log_{2}M bits. It passes through the transmit filter, the channel and the receive filter, as in the binary system.
- The receiver samples the output once every T seconds. It compares the sample with **M − 1 thresholds** (slicing levels) placed halfway between the amplitudes, and decides which symbol was sent.
- The filters are designed for zero ISI, exactly as in the binary case, with T in place of T_{b}.

**Comparison with binary PAM**

| Point | Binary PAM | M-ary PAM |
|---|---|---|
| Bits per symbol | 1 | log_{2}M |
| Data rate in a fixed bandwidth | R_{b} | R_{b} log_{2}M |
| Bandwidth for a fixed data rate | B | B/log_{2}M |
| Thresholds | 1 | M − 1 |
| Power for the same error rate | P | About P × M²/log_{2}M |
| Equipment | Simple | More complex |

So M-ary PAM saves **bandwidth** at the cost of **more power**. It is used when the bandwidth is limited, for example on telephone lines.

**Problem**

The symbol rate is 19 200/log_{2}M. The bandwidth needed is

B_{T} = ½ × (19 200/log_{2}M) × (1 + 0.5) = 14 400/log_{2}M

This must not be more than 4800 Hz: log_{2}M ≥ 14 400/4800 = 3

**M = 2³ = 8 levels**

The power must rise by about 8²/3 = 21.3 times (13.3 dB) for the same error rate as binary PAM.

## Signal-to-Noise Ratio, External and Internal Noise :: Define the signal-to-noise ratio. Explain the types of external noise and thermal noise. Find the thermal noise voltage of a 2.2 kΩ resistor at 27 °C in a bandwidth of 200 kHz, and the S/N ratio if the signal is 20 μV. [10 marks]

**Noise** is any unwanted electrical energy that mixes with the signal. It limits the weakest signal that a receiver can use.

**Signal-to-noise ratio**

S/N compares the strength of the signal with that of the noise:

S/N = V_{s}/V_{n} (voltages) or S/N = P_{s}/P_{n} (powers)

**In decibels: 20 log_{10}(V_{s}/V_{n}) or 10 log_{10}(P_{s}/P_{n})**

A high ratio means that the signal is easy to recover.

:::fig Types of noise in a receiver
type: draw
size: 460 121
poly 202 95 258 95 258 115 202 115 thin fill=cream
text 230 102.3 "noise" center bold size=7.6
line 230 95 230 87 navy
line 110 87 350 87 navy
arrow 110 87 110 79 navy
poly 75 59 145 59 145 79 75 79 thin fill=blue
text 110 66.3 "external" center bold size=7.4
line 110 59 110 51 navy
arrow 350 87 350 79 navy
poly 315 59 385 59 385 79 315 79 thin fill=pink
text 350 66.3 "internal" center bold size=7.4
line 350 59 350 51 navy
line 40 51 180 51 navy
arrow 40 51 40 39 navy
poly 8 7 72 7 72 39 8 39 thin fill=blue
text 40 20.6 "industrial" center size=6.8
arrow 110 51 110 39 navy
poly 78 7 142 7 142 39 78 39 thin fill=blue
text 110 20.6 "atmospheric" center size=6.8
arrow 180 51 180 39 navy
poly 148 7 212 7 212 39 148 39 thin fill=blue
text 180 24.9 "extra-" center size=6.8
text 180 16.3 "terrestrial" center size=6.8
line 280 51 422 51 navy
arrow 280 51 280 39 navy
poly 248 7 312 7 312 39 248 39 thin fill=pink
text 280 20.6 "thermal" center size=6.8
arrow 350 51 350 39 navy
poly 318 7 382 7 382 39 318 39 thin fill=pink
text 350 29.2 "semiconductor:" center size=6.8
text 350 20.6 "shot, transit" center size=6.8
text 350 12 "time, flicker" center size=6.8
arrow 422 51 422 39 navy
poly 390 7 454 7 454 39 390 39 thin fill=pink
text 422 24.9 "inter-" center size=6.8
text 422 16.3 "modulation" center size=6.8
:::

**External noise**

It comes from sources outside the receiver.

1. **Industrial (man-made) noise:** from motors, generators, car ignition systems, switches and fluorescent lamps. It is strong in cities and factories.
2. **Atmospheric noise (static):** from natural electrical discharges, mainly lightning. Its amplitude falls as the frequency rises, so it is small above about 30 MHz.
3. **Extraterrestrial noise:** *solar noise* from the sun, which becomes very strong in periods of sunspot activity (a cycle of about 11 years), and *cosmic noise* from the stars. It is important between about 10 MHz and 1.5 GHz.

**Internal noise**

It is produced by the parts of the receiver itself: resistors, diodes, transistors and integrated circuits. It is always present, even without an input.

**Thermal (Johnson or white) noise**

The free electrons in a resistor move at random because of heat. This random movement is a tiny random current that gives a noise voltage. It has all frequencies in equal amounts, so it is called **white noise**. The open-circuit RMS voltage is

**V_{n} = √(4kTBR)**

where k = 1.38 × 10^{−23} J/K, T is the absolute temperature in kelvin (°C + 273), B is the bandwidth in Hz and R the resistance in Ω.

The greatest noise power that can be delivered to a matched load is **P_{n} = kTB**. It does not depend on R.

**To reduce it:** use the smallest bandwidth that passes the signal, small resistances, and cool the first amplifier.

**Problem**

T = 27 + 273 = 300 K

V_{n} = √(4 × 1.38 × 10^{−23} × 300 × 200 × 10³ × 2200) = √(7.286 × 10^{−12})

**V_{n} = 2.70 μV**

P_{n} = kTB = 1.38 × 10^{−23} × 300 × 2 × 10⁵ = 8.28 × 10^{−16} W

S/N = 20/2.70 = 7.41, or 20 log_{10} 7.41 = **17.4 dB**

## Semiconductor Noise and Expressing Noise Levels :: Explain the types of semiconductor noise. Define noise factor, noise figure, noise temperature and SINAD. The S/N power ratio is 50 at the input of an amplifier and 20 at the output. Find the noise factor, noise figure and noise temperature. [8 marks]

**Semiconductor noise**

Diodes and transistors produce noise of their own, in addition to thermal noise.

**1. Shot noise**

The current in a device is not smooth: the charge carriers cross the junction one by one, at random times. The RMS noise current is

**I_{n} = √(2qIB)**

where q = 1.6 × 10^{−19} C, I is the dc current and B the bandwidth. For I = 2 mA and B = 1 MHz, I_{n} = √(6.4 × 10^{−16}) = 25.3 nA. Shot noise is also white; it is reduced by using a small bias current.

**2. Transit-time noise**

Carriers take a certain time to pass from the input to the output of a transistor. When this time is comparable with the period of the signal, some of the carriers diffuse back, and noise is produced. It grows quickly near the upper cut-off frequency of the device.

**3. Flicker (1/f or excess) noise**

It is caused by random changes of resistance in semiconductors and resistors. It increases as the frequency falls and is important below about 1 kHz.

:::fig Noise in a transistor at different frequencies
type: draw
size: 460 106
arrow 90 17 378 17 navy
arrow 90 17 90 99 navy
pline 97.0 89.8 98.4 79.9 99.8 72.9 101.2 67.6 102.6 63.5 104.0 60.2 105.4 57.5 106.8 55.2 108.2 53.3 109.6 51.7 111.0 50.3 112.4 49.1 113.8 48 115.2 47 116.6 46.1 118.0 45.4 119.4 44.7 120.8 44 122.2 43.4 123.6 42.9 125.0 42.4 126.4 42 127.8 41.5 129.2 41.1 130.6 40.8 132.0 40.4 133.4 40.1 134.8 39.8 136.2 39.5 137.6 39.3 139.0 39 140.4 38.8 141.8 38.6 143.2 38.4 144.6 38.2 146.0 38 147.4 37.8 148.8 37.6 150.2 37.5 151.6 37.3 153.0 37.1 154.4 37 155.8 36.9 157.2 36.7 158.6 36.6 160.0 36.5 161.4 36.4 162.8 36.3 164.2 36.2 165.6 36 167.0 35.8 169.8 35.7 172.6 35.7 175.4 35.6 178.2 35.6 181.0 35.5 183.8 35.4 186.6 35.4 189.4 35.3 192.2 35.3 195.0 35.2 197.8 35.1 200.6 35.1 203.4 35 206.2 34.9 209.0 34.9 211.8 34.8 214.6 34.8 217.4 34.7 220.2 34.6 223.0 34.6 225.8 34.6 228.6 34.6 231.4 34.6 234.2 34.6 237.0 34.6 239.8 34.6 242.6 34.6 245.4 34.6 248.2 34.6 251.0 34.6 253.8 34.6 256.6 34.6 259.4 34.6 262.2 34.6 265.0 34.6 267.8 34.6 270.6 34.6 273.4 34.6 276.2 34.6 279.0 34.6 281.8 34.6 284.6 34.6 287.4 34.6 290.2 34.6 291.6 34.6 294.4 34.7 297.2 34.9 300.0 35.3 302.8 35.9 305.6 36.6 308.4 37.5 311.2 38.5 314.0 39.7 316.8 41.1 319.6 42.6 322.4 44.3 325.2 46.1 328.0 48.1 330.8 50.3 333.6 52.6 336.4 55.1 339.2 57.7 342.0 60.5 344.8 63.5 347.6 66.6 350.4 69.9 353.2 73.4 356.0 77 358.8 80.8 361.6 84.7 navy thick
pline 160.0 17 160.0 72.5 hidden
pline 291.6 17 291.6 72.5 hidden
text 136.2 71.4 "flicker" center size=7
text 136.2 61.8 "(1/f) noise" center size=7
text 225.8 49.2 "thermal and shot noise" center size=7
text 308.8 83.2 "transit-time noise" center size=7
text 376 7 "frequency" right size=7.4
text 95 94 "noise figure" left size=7.4
:::

**Expressing noise levels**

**Noise factor** is the ratio of the S/N power ratio at the input to that at the output:

**F = (S/N)_{input}/(S/N)_{output}**

It shows how much noise the circuit itself adds. For a perfect circuit F = 1; for a real circuit F > 1.

**Noise figure** is the noise factor in decibels: **NF = 10 log_{10}F**

**Noise temperature** is the temperature of a resistor that would give the same noise as the circuit adds: **T_{N} = 290(F − 1)** kelvin. It is convenient for very low-noise amplifiers, for example in satellite receivers.

**SINAD** compares the total output with the noise and distortion:

**SINAD = 20 log_{10}[(S + N + D)/(N + D)]**

S, N and D are the voltages of the signal, noise and distortion. It is used to state the sensitivity of communication receivers, for example the input needed for 12 dB SINAD.

**Problem**

F = 50/20 = **2.5**

NF = 10 log_{10} 2.5 = **3.98 dB**

T_{N} = 290(2.5 − 1) = **435 K**

## Noise in Cascade Stages :: Derive Friis' formula for the noise factor of amplifiers in cascade. Three stages have power gains 8, 12 and 20 and noise factors 2, 4 and 6. Find the total noise factor, noise figure and noise temperature. What happens if the first two stages are interchanged? [9 marks]

A receiver has several stages in cascade. Each stage amplifies the noise that reaches it and adds noise of its own. The noise from the first stage is amplified by all the later stages, so the first stage matters most.

:::fig Amplifiers in cascade
type: draw
size: 460 72.6
text 30 50 "source" center size=7.2
text 30 40 "Ni = kT0B" center size=6.8
arrow 56 48.6 92 48.6 navy
poly 92 30.6 168 30.6 168 66.6 92 66.6 thin fill=green
text 130 50.4 "stage 1" center size=7
text 130 41.8 "A1 = 8, F1 = 2" center size=7
poly 200 30.6 276 30.6 276 66.6 200 66.6 thin fill=blue
text 238 50.4 "stage 2" center size=7
text 238 41.8 "A2 = 12, F2 = 4" center size=7
arrow 168 48.6 200 48.6 navy
poly 308 30.6 384 30.6 384 66.6 308 66.6 thin fill=blue
text 346 50.4 "stage 3" center size=7
text 346 41.8 "A3 = 20, F3 = 6" center size=7
arrow 276 48.6 308 48.6 navy
arrow 384 48.6 414 48.6 navy
text 418 46 "output" left size=7.2
text 184 54 "N1" center size=7.2
text 292 54 "N2" center size=7.2
text 130 16 "low noise, high gain" center size=7.2
text 130 7 "stage first" center size=7.2
arrow 130 22.6 130 30.2 red
:::

**Derivation**

Let the source give a noise power N_{i} = kT_{0}B. Stage n has a power gain A_{n} and a noise factor F_{n}.

For one stage of gain A and signal input S, the noise factor is F = (S/N_{i})/(AS/N_{o}), so the output noise is N_{o} = FAN_{i}. Of this, AN_{i} is the amplified source noise. The noise added by the stage itself is therefore N_{o} − AN_{i} = **(F − 1)AN_{i}**.

Output noise of stage 1: N_{1} = F_{1}A_{1}N_{i}

Output noise of stage 2: N_{2} = A_{2}N_{1} + (F_{2} − 1)A_{2}N_{i} = F_{1}A_{1}A_{2}N_{i} + (F_{2} − 1)A_{2}N_{i}

The noise factor of the two stages together is N_{2} divided by the amplified source noise A_{1}A_{2}N_{i}:

F_{12} = F_{1} + (F_{2} − 1)/A_{1}

Continuing in the same way for more stages gives **Friis' formula**:

**F = F_{1} + (F_{2} − 1)/A_{1} + (F_{3} − 1)/(A_{1}A_{2}) + … + (F_{n} − 1)/(A_{1}A_{2} … A_{n−1})**

The gains and noise factors must be used as **ratios, not in dB**.

**What the formula shows**

- The contribution of the second and later stages is divided by the gain before them.
- So the total noise is decided almost completely by the **first stage**. It should have a **low noise factor and a high gain**. This is why a low-noise amplifier (LNA) is placed at the antenna of a receiver.

**Problem**

F = 2 + (4 − 1)/8 + (6 − 1)/(8 × 12) = 2 + 0.375 + 0.052 = **2.427**

NF = 10 log_{10} 2.427 = **3.85 dB**, and T_{N} = 290(2.427 − 1) = **414 K**

**First two stages interchanged**

F = 4 + (2 − 1)/12 + (6 − 1)/(12 × 8) = 4 + 0.083 + 0.052 = **4.135**, and NF = **6.17 dB**

The total gain is the same (8 × 12 × 20 = 1920), but the noise figure is worse by 2.3 dB. The stage with the lowest noise must come first.
