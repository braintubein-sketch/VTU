---
code: BEC402
subject: Principles of Communication Systems
scheme: VTU 2022 Scheme
module: 1
title: Random Variables and Processes
syllabus: Random variables and processes: introduction, probability, conditional probability, random variables. Statistical averages: function of a random variable, moments. Random processes, mean, correlation and covariance function: properties of the autocorrelation function, cross-correlation functions. Gaussian process: Gaussian distribution function. (Texts: 1. L. E. Frenzel, Principles of Electronic Communication Systems; 2. S. Haykin and M. Moher, Communication Systems)
---

# 1.1 Why Communication Needs Probability

A signal is **deterministic** if its value is known for every instant, for example 5 sin 100t. A signal is **random** if its value cannot be told exactly before it is observed. Communication deals mostly with random signals:

| Random signal | Why it is random |
|---|---|
| The message (speech, picture, data) | If the receiver knew it beforehand, there would be no need to send it |
| Noise | It comes from the random motion of a very large number of electrons |
| Interference | It comes from other users, whose messages are not known |
| Strength of a received radio signal | The path changes with weather, movement and reflections |

One value of such a signal cannot be predicted. But its **average behaviour** can be described very well: the mean, the average power, how fast it changes, and how often it goes above a certain level. Probability gives the rules for this.

| Step in this module | What it describes |
|---|---|
| Probability | How likely an event is |
| Random variable | A number that depends on chance |
| Statistical averages | Mean, power and spread of a random variable |
| Random process | A waveform that depends on chance |
| Gaussian process | The usual model of noise |

# 1.2 Probability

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

:::fig Events A and B in the sample space S
type: draw
size: 460 107
poly 105 7 355 7 355 101 105 101 thin fill=white
circle 200 53 36 thin fill=blue
circle 252 53 36 thin fill=cream
poly 226 28.1 228.3 30.7 230.3 33.5 232 36.5 233.4 39.6 234.5 42.8 235.3 46.2 235.8 49.6 236 53 235.8 56.4 235.3 59.8 234.5 63.2 233.4 66.4 232 69.5 230.3 72.5 228.3 75.3 226 77.9 226 77.9 223.7 75.3 221.7 72.5 220 69.5 218.6 66.4 217.5 63.2 216.7 59.8 216.2 56.4 216 53 216.2 49.6 216.7 46.2 217.5 42.8 218.6 39.6 220 36.5 221.7 33.5 223.7 30.7 226 28.1 thin fill=pink
text 183 52.4 "A" center bold size=9
text 269 52.4 "B" center bold size=9
text 226 52.4 "A ∩ B" center bold size=6.4
text 116 88.4 "S" center bold size=9
:::

The axioms can be checked on the figure. The shaded overlap A ∩ B belongs to both events. If P(A) and P(B) are simply added, the overlap is counted twice, so it must be subtracted once.

:::note Example 1 (Two dice)
**Question.** Two dice are thrown. A is the event "the sum is 8" and B is the event "the first die shows an even number". Find P(A), P(B), P(A ∩ B), P(A ∪ B) and P(A|B). Are A and B independent?

**Solution.** There are 6 × 6 = 36 equally likely outcomes.

A = {(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)}, so **P(A) = 5/36 = 0.139**

The first die is even in 18 outcomes, so **P(B) = 18/36 = 0.5**

Both occur for (2, 6), (4, 4) and (6, 2): **P(A ∩ B) = 3/36 = 0.0833**

P(A ∪ B) = 5/36 + 18/36 − 3/36 = 20/36 = **0.556**

P(A|B) = P(A ∩ B)/P(B) = (3/36)/(18/36) = **1/6 = 0.167**

P(A) P(B) = 5/72 = 0.0694, which is not equal to P(A ∩ B) = 0.0833. So the two events are **not independent**.
:::

## 1.2.1 Conditional probability and Bayes' rule

**Conditional probability**

The probability of B when it is known that A has occurred is

**P(B|A) = P(A ∩ B)/P(A)**, with P(A) ≠ 0

So the joint probability is P(A ∩ B) = P(B|A) P(A) = P(A|B) P(B). Equating the two forms gives **Bayes' rule**:

**P(B|A) = P(A|B) P(B)/P(A)**

**Statistical independence:** if knowing A tells nothing about B, then P(B|A) = P(B), and so **P(A ∩ B) = P(A) P(B)**.

## 1.2.2 Total probability

Let A_{1}, A_{2}, … A_{m} be mutually exclusive events that cover the whole sample space. An event B can occur together with any one of them. So

P(B) = P(A_{1} ∩ B) + P(A_{2} ∩ B) + … + P(A_{m} ∩ B)

**P(B) = Σ P(B|A_{i}) P(A_{i})**, i = 1 to m

Putting this in Bayes' rule,

**P(A_{i}|B) = P(B|A_{i}) P(A_{i})/Σ P(B|A_{k}) P(A_{k})**

- P(A_{i}) is called the **a priori** probability. It is known before the experiment.
- P(A_{i}|B) is the **a posteriori** probability. It is found after B has been observed.

A receiver works in this way. It knows how often each symbol is sent, observes the received signal, and then decides which symbol was most probably sent.

### Example 2: Binary symmetric channel

**Question.** In a binary symmetric channel symbol 0 is sent with probability 0.6, and each symbol is received wrongly with probability 0.1. Find the probability that a 0 was sent when a 0 is received, and the average probability of error.

**Solution.**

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

:::note Example 3 (Total probability: three suppliers)
**Question.** A factory buys 50% of its ICs from supplier A, 30% from B and 20% from C. The defective parts are 2%, 3% and 5%. One IC is picked at random. Find the probability that it is defective. If it is defective, find the probability that it came from C.

**Solution.** P(D) = 0.02 × 0.5 + 0.03 × 0.3 + 0.05 × 0.2 = 0.010 + 0.009 + 0.010 = **0.029**

P(C|D) = P(D|C) P(C)/P(D) = 0.010/0.029 = **0.345**

Supplier C sends only 20% of the parts but about 34% of the defective ones.
:::

# 1.3 Random Variables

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

## 1.3.1 Discrete random variable

For a discrete variable the probabilities of the separate values are listed. This list is the **probability mass function** P(X = x_{i}). The sum of all its values is 1. The CDF is a **staircase**: at each value x_{i} it jumps up by P(X = x_{i}).

:::fig Probability mass function and distribution function of the number of heads
type: draw
size: 460 115
arrow 50 19.6 200 19.6 thin
text 206 17 "x" left italic size=7
arrow 50 19.6 50 101.6 thin
text 56 98 "P(X = x)" left size=7.2
line 78 19.6 78 40.8 navy thick
circle 78 40.8 2.2 thin fill=blue
line 112 19.6 112 83.4 navy thick
circle 112 83.4 2.2 thin fill=blue
line 146 19.6 146 83.4 navy thick
circle 146 83.4 2.2 thin fill=blue
line 180 19.6 180 40.8 navy thick
circle 180 40.8 2.2 thin fill=blue
text 78 7 "0" center size=7.2
text 112 7 "1" center size=7.2
text 146 7 "2" center size=7.2
text 180 7 "3" center size=7.2
text 78 48 "1/8" center size=7.2
text 112 91 "3/8" center size=7.2
text 146 91 "3/8" center size=7.2
text 180 48 "1/8" center size=7.2
arrow 262 19.6 436 19.6 thin
text 440 17 "x" left italic size=7
arrow 290 19.6 290 105.6 thin
text 284 103 "FX(x)" right size=7.2
line 278 19.6 300 19.6 navy thick
line 300 28.8 334 28.8 navy thick
line 300 19.6 300 28.8 hidden
circle 300 28.8 2 thin fill=blue
line 334 56.6 368 56.6 navy thick
line 334 28.8 334 56.6 hidden
circle 334 56.6 2 thin fill=blue
line 368 84.4 402 84.4 navy thick
line 368 56.6 368 84.4 hidden
circle 368 84.4 2 thin fill=blue
line 402 93.6 426 93.6 navy thick
line 402 84.4 402 93.6 hidden
circle 402 93.6 2 thin fill=blue
text 300 7 "0" center size=7.2
text 334 7 "1" center size=7.2
text 368 7 "2" center size=7.2
text 402 7 "3" center size=7.2
text 286 26.5 "1/8" right size=6.6
text 322 63 "4/8" center size=7.2
text 385 73 "7/8" center size=7.2
text 415 100 "1" center size=7.2
:::

:::note Example 4 (Number of heads in three tosses)
**Question.** A coin is tossed three times and X is the number of heads. Find the probabilities, the CDF and P(X ≥ 2).

**Solution.** There are 8 equally likely outcomes. No head occurs once, one head 3 times, two heads 3 times and three heads once.

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X = x) | 1/8 | 3/8 | 3/8 | 1/8 |
| F_{X}(x) | 1/8 | 4/8 | 7/8 | 1 |

P(X ≥ 2) = 1 − F_{X}(1) = 1 − 4/8 = **0.5**
:::

### Example 5: Finding the constant of a PDF

**Question.** A random variable has f_{X}(x) = kx² for 0 ≤ x ≤ 3 and zero elsewhere. Find k, F_{X}(x) and P(1 < X ≤ 2).

**Solution.**

The total area must be 1: ∫_{0}^{3} kx² dx = k × 27/3 = 9k = 1, so **k = 1/9**.

F_{X}(x) = ∫_{0}^{x} (u²/9) du = **x³/27** for 0 ≤ x ≤ 3 (0 for x < 0, and 1 for x > 3)

P(1 < X ≤ 2) = F_{X}(2) − F_{X}(1) = 8/27 − 1/27 = 7/27 = **0.259**

:::note Example 6 (Exponential random variable)
**Question.** The time X in minutes between two calls has the density f_{X}(x) = 2e^{−2x} for x ≥ 0 and zero for x < 0. Show that it is a valid PDF. Find the CDF, P(X > 1) and P(X ≤ 0.5).

**Solution.** It is never negative, and its area is ∫_{0}^{∞} 2e^{−2x} dx = [−e^{−2x}]_{0}^{∞} = 1. So it is a **valid PDF**.

F_{X}(x) = ∫_{0}^{x} 2e^{−2u} du = **1 − e^{−2x}** for x ≥ 0

P(X > 1) = 1 − F_{X}(1) = e^{−2} = **0.135**

P(X ≤ 0.5) = 1 − e^{−1} = **0.632**
:::

## 1.3.2 Two random variables

**Two random variables**

The joint distribution function is F_{X,Y}(x, y) = P(X ≤ x, Y ≤ y), and the joint density is f_{X,Y}(x, y) = ∂²F_{X,Y}/∂x∂y.

- Marginal density: f_{X}(x) = ∫_{−∞}^{∞} f_{X,Y}(x, y) dy
- Conditional density: f_{Y}(y|x) = f_{X,Y}(x, y)/f_{X}(x)
- If X and Y are statistically independent, f_{X,Y}(x, y) = f_{X}(x) f_{Y}(y).

:::note Example 7 (Joint density)
**Question.** f_{X,Y}(x, y) = kxy for 0 ≤ x ≤ 2, 0 ≤ y ≤ 1 and zero elsewhere. Find k and the marginal densities. Are X and Y independent? Find P(X ≤ 1, Y ≤ 0.5).

**Solution.** The volume under the density is 1:

k ∫_{0}^{2} x dx ∫_{0}^{1} y dy = k × 2 × 0.5 = k = 1, so **k = 1**

f_{X}(x) = ∫_{0}^{1} xy dy = **x/2** for 0 ≤ x ≤ 2

f_{Y}(y) = ∫_{0}^{2} xy dx = **2y** for 0 ≤ y ≤ 1

f_{X}(x) f_{Y}(y) = (x/2)(2y) = xy, which is the joint density. So X and Y are **independent**.

P(X ≤ 1, Y ≤ 0.5) = ∫_{0}^{1} (x/2) dx × ∫_{0}^{0.5} 2y dy = 1/4 × 1/4 = **1/16**
:::

# 1.4 Statistical Averages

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

## 1.4.1 Mean and variance of a uniform random variable

f_{X}(x) = 1/(b − a)

μ_{X} = ∫_{a}^{b} x dx/(b − a) = (b² − a²)/[2(b − a)] = **(a + b)/2**

E[X²] = ∫_{a}^{b} x² dx/(b − a) = (b³ − a³)/[3(b − a)] = (a² + ab + b²)/3

σ_{X}² = (a² + ab + b²)/3 − (a + b)²/4 = **(b − a)²/12**

### Example 8: Linear function of a random variable

**Question.** X is uniform in (2, 10) and Y = 3X − 4. Find the mean and the variance of Y.

**Solution.**

μ_{X} = (2 + 10)/2 = 6 and σ_{X}² = (10 − 2)²/12 = 5.333

μ_{Y} = E[3X − 4] = 3 × 6 − 4 = **14**

σ_{Y}² = 3² × σ_{X}² = 9 × 5.333 = **48**. The constant −4 moves the mean but does not change the spread.

:::note Example 9 (Cosine of a random phase)
**Question.** Θ is uniform in (−π, π) and Y = cos Θ. Find the mean, the mean-square value and the variance of Y.

**Solution.** f_{Θ}(θ) = 1/(2π). The density of Y itself is not needed.

E[Y] = [1/(2π)] ∫_{−π}^{π} cos θ dθ = [1/(2π)][sin θ]_{−π}^{π} = **0**

E[Y²] = [1/(2π)] ∫_{−π}^{π} cos² θ dθ = [1/(2π)] ∫_{−π}^{π} ½(1 + cos 2θ) dθ = **1/2**

σ_{Y}² = 1/2 − 0 = **1/2**

This is the average power of a cosine wave of amplitude 1.
:::

:::note Example 10 (Binary voltage)
**Question.** A digital line is at 5 V with probability 0.25 and at 0 V with probability 0.75. Find the mean, the mean-square value, the variance and the standard deviation.

**Solution.** E[X] = 5 × 0.25 + 0 × 0.75 = **1.25 V**

E[X²] = 25 × 0.25 = **6.25 V²**

σ_{X}² = 6.25 − 1.25² = **4.69 V²**, and σ_{X} = **2.17 V**

In a 1 Ω resistor the total power is 6.25 W. Of this, 1.25² = 1.56 W is dc power and 4.69 W is ac power.
:::

### Example 11: Correlation coefficient

**Question.** Given E[X] = 2, E[Y] = 3, E[X²] = 8, E[Y²] = 13 and E[XY] = 7, find the covariance and the correlation coefficient.

**Solution.**

cov[XY] = 7 − 2 × 3 = 1; σ_{X}² = 8 − 4 = 4; σ_{Y}² = 13 − 9 = 4

ρ = 1/(2 × 2) = **0.25**: the variables are weakly correlated.

## 1.4.2 Sum of two random variables

Let Z = X + Y. Then

E[Z] = E[X] + E[Y]: the **means always add**.

σ_{Z}² = E[(X − μ_{X} + Y − μ_{Y})²] = E[(X − μ_{X})²] + E[(Y − μ_{Y})²] + 2E[(X − μ_{X})(Y − μ_{Y})]

**σ_{Z}² = σ_{X}² + σ_{Y}² + 2 cov[XY]**

If X and Y are uncorrelated, **the variances add**. This is why the powers of two independent noise sources are added, not their voltages.

:::note Example 12 (Variance of a sum and a difference)
**Question.** X and Y have variances 4 and 9 and a correlation coefficient of 0.5. Find the variance of X + Y and of X − Y. What is it if they are uncorrelated?

**Solution.** cov[XY] = ρσ_{X}σ_{Y} = 0.5 × 2 × 3 = 3

X + Y: 4 + 9 + 2 × 3 = **19**

X − Y: 4 + 9 − 2 × 3 = **7**

Uncorrelated: the covariance is zero, so both are **13**.
:::

# 1.5 Random Processes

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

### Example 13: Cosine wave of random amplitude

**Question.** X(t) = A cos 2πf_{c}t, where A is uniform in (0, 1). Find the mean, the autocorrelation and the autocovariance. Is the process stationary?

**Solution.**

For A uniform in (0, 1): E[A] = 1/2, E[A²] = 1/3.

μ_{X}(t) = E[A] cos 2πf_{c}t = **½ cos 2πf_{c}t**

R_{X}(t_{1}, t_{2}) = E[A²] cos 2πf_{c}t_{1} cos 2πf_{c}t_{2} = **(1/3) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2}**

C_{X}(t_{1}, t_{2}) = (1/3 − 1/4) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2} = (1/12) cos 2πf_{c}t_{1} cos 2πf_{c}t_{2}

The mean changes with time, so **the process is not stationary**.

:::note Example 14 (Random dc level)
**Question.** Each power supply of a batch gives a constant voltage X(t) = B, where B is uniform in (−1, 3) V. Is this process wide-sense stationary? Is it ergodic?

**Solution.** E[B] = (−1 + 3)/2 = 1 V, and the variance is (3 + 1)²/12 = 1.333 V².

Mean: μ_{X}(t) = **1 V** for every t.

R_{X}(t_{1}, t_{2}) = E[B × B] = E[B²] = 1.333 + 1² = **2.333 V²** for every t_{1} and t_{2}.

Both are constant, so the process is **wide-sense stationary**.

But each sample function is a flat line. Its time average is its own value of B, not 1 V. So the process is **not ergodic**.
:::

# 1.6 Autocorrelation Function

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

### Example 15: Mean and variance from the autocorrelation

**Question.** A stationary process has R_{X}(τ) = 25 + 4/(1 + 6τ²). Find the mean and the variance.

**Solution.**

As τ → ∞ the samples become unrelated and R_{X}(τ) → μ_{X}². So μ_{X}² = 25 and **μ_{X} = ±5**.

E[X²] = R_{X}(0) = 25 + 4 = 29, and σ_{X}² = 29 − 25 = **4**.

## 1.6.1 Random binary wave

A random binary wave models a stream of data. In each interval of T seconds the wave is at +A or −A with equal probability, and the intervals are independent. The starting time of the first pulse is random, and uniform in (0, T).

:::fig Random binary wave and its autocorrelation function
type: draw
size: 460 109
arrow 40 51.6 236 51.6 thin
text 240 49 "t" left italic size=7
arrow 50 9.6 50 97.6 thin
text 56 95 "x(t)" left italic size=7.2
pline 50.0 77.6 59.0 77.6 59.0 25.6 107.0 25.6 107.0 25.6 131.0 25.6 131.0 77.6 155.0 77.6 155.0 25.6 179.0 25.6 179.0 77.6 203.0 77.6 203.0 77.6 227.0 77.6 navy thick
text 44 75 "+A" right size=7.2
text 44 23 "−A" right size=7.2
dim 131 13.6 155 13.6 "T"
line 131 15.6 131 47.6 cons
line 155 15.6 155 25.6 cons
arrow 286 19.6 436 19.6 thin
text 440 17 "τ" left italic size=7.4
arrow 358 19.6 358 101.6 thin
text 364 97 "RX(τ)" left bold size=7.2
poly 306 19.6 358 81.6 410 19.6 thin fill=blue
text 352 81 "A²" right bold size=7.4
text 306 7 "−T" center size=7.2
text 410 7 "T" center size=7.2
text 358 7 "0" center size=7.2
:::

**Mean:** the levels +A and −A are equally likely, so E[X(t)] = 0.

**Autocorrelation:** take two samples τ seconds apart.

- If |τ| ≥ T, the two samples are always in **different** pulses. These are independent, so E[X(t + τ)X(t)] = 0.
- If |τ| < T, the samples are in the same pulse if no pulse edge lies between them. The edge is uniform in an interval T, so the probability of this is 1 − |τ|/T. In the same pulse the product is A². In different pulses the mean of the product is zero.

**R_{X}(τ) = A²(1 − |τ|/T)** for |τ| < T, and 0 for |τ| ≥ T

It is a **triangle** of height A² and base 2T. Faster data (small T) gives a narrower triangle.

:::note Example 16 (Random binary wave)
**Question.** A random binary wave has levels of ±5 V and a pulse duration of 1 ms. Find the average power and the autocorrelation for τ = 0.25 ms and 1.5 ms.

**Solution.** Average power = R_{X}(0) = 5² = **25 V²** (25 W in 1 Ω)

R_{X}(0.25 ms) = 25(1 − 0.25) = **18.75 V²**

R_{X}(1.5 ms) = **0**, because 1.5 ms is longer than one pulse.
:::

# 1.7 Cross-Correlation Functions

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

:::note Example 17 (Sum of two independent processes)
**Question.** X(t) and Y(t) are independent processes with zero mean. R_{X}(τ) = 8e^{−|τ|} and R_{Y}(τ) = 4 cos 2τ. Find R_{XY}(τ), and the autocorrelation and average power of Z(t) = X(t) + Y(t).

**Solution.** They are independent, so R_{XY}(τ) = μ_{X}μ_{Y} = **0**. In the same way R_{YX}(τ) = 0.

**R_{Z}(τ) = 8e^{−|τ|} + 4 cos 2τ**

Average power = R_{Z}(0) = 8 + 4 = **12**. The two powers add.
:::

# 1.8 Gaussian Process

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

## 1.8.1 Gaussian distribution function

The normalised distribution function is

Φ(x) = [1/√(2π)] ∫_{−∞}^{x} exp(−s²/2) ds

The integral has no simple formula, so tables are used. The area of the tail is the **Q-function**:

**Q(x) = [1/√(2π)] ∫_{x}^{∞} exp(−s²/2) ds = 1 − Φ(x)**, and Q(−x) = 1 − Q(x)

For any Gaussian variable, **P(Y > y) = Q[(y − μ_{Y})/σ_{Y}]**.

| x | 0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|
| Q(x) | 0.5 | 0.3085 | 0.1587 | 0.0668 | 0.0228 | 0.0062 | 0.0013 |

**How to use the table**

1. Write the event with "greater than". For example, P(Y ≤ y) = 1 − P(Y > y).
2. Change to the normalised value x = (y − μ_{Y})/σ_{Y}.
3. Read Q(x) from the table. If x is negative, use Q(−x) = 1 − Q(x).

| Range about the mean | Probability of being inside |
|---|---|
| μ ± σ | 1 − 2Q(1) = 68.3% |
| μ ± 2σ | 1 − 2Q(2) = 95.4% |
| μ ± 3σ | 1 − 2Q(3) = 99.7% |

### Example 18: Gaussian noise voltage

**Question.** A noise voltage is Gaussian with zero mean and a standard deviation of 2 V. Find the probability that it exceeds 3 V, and that its magnitude is below 4 V.

**Solution.**

(a) P(Y > 3) = Q[(3 − 0)/2] = Q(1.5) = **0.0668**

(b) P(|Y| < 4) = 1 − 2Q(4/2) = 1 − 2 × 0.0228 = **0.954**

So the noise voltage stays within ±2σ for about 95% of the time.

:::note Example 19 (Gaussian variable with a mean)
**Question.** Y is Gaussian with mean 5 and variance 4. Find P(Y > 8), P(Y < 1) and P(3 < Y < 9).

**Solution.** σ_{Y} = 2.

P(Y > 8) = Q[(8 − 5)/2] = Q(1.5) = **0.0668**

P(Y < 1) = 1 − Q[(1 − 5)/2] = 1 − Q(−2) = Q(2) = **0.0228**

P(3 < Y < 9) = 1 − P(Y < 3) − P(Y > 9) = 1 − Q(1) − Q(2) = 1 − 0.1587 − 0.0228 = **0.8185**
:::

:::note Example 20 (Error in a data receiver)
**Question.** A receiver gets 0 V for the bit 0 and 2 V for the bit 1. Gaussian noise of zero mean and standard deviation 0.4 V is added. The bit is taken as 1 if the voltage is above 1 V. Find the probability of error when a 0 is sent.

**Solution.** There is an error if the noise alone exceeds 1 V.

P(error) = Q(1/0.4) = Q(2.5) = **0.0062**, about 6 wrong bits in every 1000.

By symmetry the probability is the same when a 1 is sent. This is how Gaussian noise decides the error rate of digital systems.
:::

:::note Common mistakes in this module
- Adding P(A) and P(B) for events that can occur together. Subtract P(A ∩ B) once.
- Mixing up P(A|B) and P(B|A). The event after the bar is the one that is already known.
- Taking the value of the PDF as a probability. Only the **area** under the PDF is a probability, and the PDF itself can be more than 1.
- Writing σ² = E[X²] and forgetting to subtract the square of the mean.
- Writing var[3X − 4] = 3σ² − 4. It is 3²σ²: the constant has no effect and the factor is squared.
- Saying that uncorrelated variables are always independent. This is true only for Gaussian variables.
- Putting the variance in place of the standard deviation in Q[(y − μ)/σ].
:::

# 1.9 Practice (with answers)

:::panel
1. Two coins are tossed. Find the probability of two heads when it is known that at least one head has come. **Answer:** 1/3
2. A box has 4 red and 6 blue balls. Two are taken one after the other without putting the first back. Find the probability that both are red. **Answer:** 2/15 = 0.133
3. In a binary channel 1 is sent with probability 0.7. A 1 is received wrongly with probability 0.05 and a 0 with probability 0.1. Find P(1 received) and P(1 sent | 1 received). **Answer:** 0.695 and 0.957
4. f_{X}(x) = k(1 − x) for 0 ≤ x ≤ 1. Find k and P(X > 0.5). **Answer:** k = 2, P = 0.25
5. For the density in question 4, find the mean and the variance. **Answer:** 1/3 and 1/18
6. X has mean 4 and variance 3. Find the mean and the variance of 2X + 5, and E[X²]. **Answer:** 13, 12 and 19
7. A process has R_{X}(τ) = 16e^{−2|τ|} + 9. Find the mean (magnitude), the variance and the average power. **Answer:** 3, 16 and 25
8. X(t) = 10 cos(2πf_{c}t + Θ) with Θ uniform in (−π, π). Find the average power and R_{X}(τ) at one-eighth of a period. **Answer:** 50 and 35.4
9. Resistors have a mean of 1000 Ω and a standard deviation of 20 Ω, with a Gaussian distribution. What part of them lies outside 950 Ω to 1050 Ω? **Answer:** 2Q(2.5) = 1.24%
:::

# Quick Revision

:::panel
- Axioms: 0 ≤ P(A) ≤ 1, P(S) = 1, and P(A ∪ B) = P(A) + P(B) for mutually exclusive events.
- Conditional probability: P(B|A) = P(A ∩ B)/P(A). Bayes' rule: P(B|A) = P(A|B)P(B)/P(A).
- Total probability: P(B) = Σ P(B|A_{i})P(A_{i}). Independent events: P(A ∩ B) = P(A)P(B).
- CDF: F_{X}(x) = P(X ≤ x). PDF: f_{X}(x) = dF_{X}(x)/dx, with total area 1.
- Mean: E[X] = ∫x f_{X}(x) dx. Variance: σ² = E[X²] − μ². For Y = aX + b: μ_{Y} = aμ_{X} + b and σ_{Y}² = a²σ_{X}².
- Uniform in (a, b): mean (a + b)/2, variance (b − a)²/12.
- Covariance: E[XY] − μ_{X}μ_{Y}. Correlation coefficient: ρ = cov[XY]/(σ_{X}σ_{Y}).
- Wide-sense stationary: constant mean, and R_{X} depends only on τ.
- R_{X}(0) is the average power; R_{X}(τ) = R_{X}(−τ); |R_{X}(τ)| ≤ R_{X}(0).
- Cosine with random phase: R_{X}(τ) = (A²/2) cos 2πf_{c}τ. Random binary wave: a triangle of height A² and base 2T.
- Cross-correlation: R_{XY}(τ) = R_{YX}(−τ). Orthogonal processes: R_{XY}(τ) = 0.
- Gaussian: P(Y > y) = Q[(y − μ)/σ], with Q(1) = 0.1587, Q(2) = 0.0228 and Q(3) = 0.0013.
:::

# 1.10 Important Exam Questions

:::panel
1. State the axioms of probability. Define conditional probability and derive Bayes' rule.
2. Explain the binary symmetric channel and find the a posteriori probabilities for given data.
3. Define a random variable, the CDF and the PDF. State and prove the properties of the CDF and the PDF.
4. Define the mean, the variance and the moments of a random variable. Derive the mean and variance of a uniform random variable.
5. Define the correlation, the covariance and the correlation coefficient of two random variables.
6. What is a random process? Define its mean, autocorrelation and autocovariance functions. Distinguish strictly stationary and wide-sense stationary processes.
7. State and prove the properties of the autocorrelation function.
8. Find the autocorrelation function of a sinusoidal wave with random phase.
9. Define the cross-correlation functions and state their properties. Show that two quadrature-modulated processes are orthogonal at the same instant.
10. Define a Gaussian process and state its properties. Explain the Gaussian distribution function with a sketch.
:::
