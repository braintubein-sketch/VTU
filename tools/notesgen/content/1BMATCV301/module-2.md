---
code: 1BMATCV301
subject: Probability and Statistics
scheme: VTU 2025 Scheme
module: 2
title: Probability and Random Variables
syllabus: Review on sample space, events, axioms of probability, conditional probability, independence of events, total probability theorem, and Bayes theorem. Random variables, discrete and continuous types, probability mass function, probability density function, cumulative distribution function. Expectation and variance. Joint distributions for two discrete variables. (Texts: S. Ross, A First Course in Probability; S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics)
---

# 2.1 Sample Space, Events and Axioms

**Probability** measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). Civil engineers use it for floods, traffic, strength of materials, safety and time of completion of a project.

## 2.1.1 Basic terms

- **Random experiment:** an experiment whose result cannot be predicted with certainty, although all the possible results are known. Example: testing a cube and noting pass (P) or fail (F).
- **Sample space S:** the set of all possible outcomes. For two cubes S = {PP, PF, FP, FF}.
- **Event:** a subset of the sample space. "At least one cube passes" = {PP, PF, FP}.
- **Complement A′:** the event that A does not happen.
- **Mutually exclusive events:** they cannot happen together, A ∩ B = ∅.
- **Exhaustive events:** together they cover the whole sample space.
- **Equally likely events:** no event is favoured over another.

| In words | In symbols |
|---|---|
| A or B or both happen | A ∪ B |
| Both A and B happen | A ∩ B |
| A does not happen | A′ |
| Only A happens | A ∩ B′ |
| Neither A nor B happens | A′ ∩ B′ = (A ∪ B)′ |

## 2.1.2 Definitions of probability

- **Classical:** if there are n equally likely outcomes and m of them are favourable to A, then P(A) = m/n.
- **Statistical (relative frequency):** if A happens m times in n trials, P(A) is the limit of m/n when n becomes very large.
- **Axiomatic:** P is a function on the events with the following axioms.

**Axiom 1:** P(A) ≥ 0 for every event A.

**Axiom 2:** P(S) = 1.

**Axiom 3:** if A_{1}, A_{2}, ... are mutually exclusive, then P(A_{1} ∪ A_{2} ∪ ...) = P(A_{1}) + P(A_{2}) + ...

## 2.1.3 Theorems that follow from the axioms

**1. P(A′) = 1 − P(A).** A and A′ are mutually exclusive and A ∪ A′ = S. So P(A) + P(A′) = P(S) = 1.

**2. P(∅) = 0.** Put A = S in the first result.

**3. Addition theorem: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).**

**Proof.** A ∪ B is the union of the mutually exclusive events A and A′ ∩ B. So P(A ∪ B) = P(A) + P(A′ ∩ B).

B is the union of the mutually exclusive events A ∩ B and A′ ∩ B. So P(A′ ∩ B) = P(B) − P(A ∩ B).

Put this in the first line, and the theorem follows.

**For three events:** P(A ∪ B ∪ C) = P(A) + P(B) + P(C) − P(A ∩ B) − P(B ∩ C) − P(C ∩ A) + P(A ∩ B ∩ C).

:::note Example 1 (addition theorem)
Out of 40 houses in a street 12 have wall cracks, 10 have roof leaks and 4 have both. A house is chosen at random. Find the probability that it has (a) at least one of the two defects, (b) none.
(a) P(A ∪ B) = 12/40 + 10/40 − 4/40 = 18/40 = **0.45**
(b) P(A′ ∩ B′) = 1 − 0.45 = **0.55**
:::

:::note Example 2 (choosing a sample)
A lot has 10 bricks, of which 3 are under-burnt. Two bricks are taken at random. Find the probability that both are good, and that exactly one is under-burnt.
Two bricks can be chosen in ^{10}C_{2} = 45 ways.
Both good: ^{7}C_{2}/45 = 21/45 = **7/15**. Exactly one under-burnt: 3 × 7/45 = 21/45 = **7/15**.
(Both under-burnt: 3/45 = 1/15. The three probabilities add up to 1.)
:::

# 2.2 Conditional Probability and Independence

The probability of A when it is known that B has happened is the **conditional probability** of A given B:

**P(A | B) = P(A ∩ B)/P(B),   P(B) > 0**

The event B becomes the new, smaller sample space.

**Multiplication theorem: P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B)**

For three events: P(A ∩ B ∩ C) = P(A) P(B | A) P(C | A ∩ B).

## 2.2.1 Independent events

A and B are **independent** if one does not change the probability of the other: P(A | B) = P(A). Then

**P(A ∩ B) = P(A) P(B)**

**Three events** are mutually independent if this product rule holds for every pair and also P(A ∩ B ∩ C) = P(A) P(B) P(C).

**If A and B are independent, then A′ and B′ are also independent.**

**Proof.** P(A′ ∩ B′) = 1 − P(A ∪ B) = 1 − P(A) − P(B) + P(A)P(B) = [1 − P(A)][1 − P(B)] = P(A′) P(B′).

| Mutually exclusive | Independent |
|---|---|
| They cannot happen together | One does not affect the other |
| P(A ∩ B) = 0 | P(A ∩ B) = P(A) P(B) |
| If one happens, the other is impossible | They can happen together |

Two events with non-zero probabilities cannot be both mutually exclusive and independent.

:::note Example 3 (conditional probability)
Of the 40 houses of the first example, one with wall cracks is chosen. Find the probability that its roof also leaks. Are the two defects independent?
P(leak | crack) = P(both)/P(crack) = (4/40)/(12/40) = **1/3**.
P(leak) = 10/40 = 1/4, which is not equal to 1/3. The defects are **not independent**: a house with cracks is more likely to leak.
:::

:::note Example 4 (two pumps)
A pumping station has two pumps that work independently with the probabilities 0.9 and 0.8. Find the probability that (a) at least one works, (b) exactly one works.
(a) Both fail with the probability 0.1 × 0.2 = 0.02. So at least one works: 1 − 0.02 = **0.98**
(b) 0.9 × 0.2 + 0.1 × 0.8 = 0.18 + 0.08 = **0.26**
:::

:::note Example 5 (risk of a flood)
A culvert is designed for the 50-year flood: in each year the design flood is exceeded with the probability 1/50, independently of the other years. Find the risk that it is exceeded at least once during a life of 25 years.
In one year it is not exceeded with the probability 1 − 0.02 = 0.98.
In 25 years: 0.98^{25} = 0.6035. Risk = 1 − 0.6035 = **0.3965**, about 40%.
In general, for the return period T and the life n: **risk = 1 − (1 − 1/T)^{n}**.
:::

# 2.3 Total Probability and Bayes' Theorem

Let B_{1}, B_{2}, ..., B_{n} be mutually exclusive and exhaustive events with P(B_{i}) > 0. They divide S into parts. Let A be any event.

:::fig The events B1 to B4 divide S; A is cut into the parts A ∩ B1, ..., A ∩ B4
type: draw
size: 460 97
poly 75 7 141 7 141 91 75 91 thin fill=blue
text 85 76.4 "B1" left bold size=8
poly 141 7 199 7 199 91 141 91 thin fill=cream
text 151 76.4 "B2" left bold size=8
poly 199 7 273 7 273 91 199 91 thin fill=green
text 209 76.4 "B3" left bold size=8
poly 273 7 335 7 335 91 273 91 thin fill=pink
text 283 76.4 "B4" left bold size=8
pline 305.0 43 304.5 45.6 302.8 48.2 300.1 50.7 296.4 53.2 291.6 55.5 285.9 57.7 279.3 59.7 271.9 61.6 263.8 63.2 255.0 64.7 245.7 65.8 235.9 66.8 225.8 67.5 215.5 67.9 205.0 68 194.5 67.9 184.2 67.5 174.1 66.8 164.3 65.8 155.0 64.7 146.2 63.2 138.1 61.6 130.7 59.7 124.1 57.7 118.4 55.5 113.6 53.2 109.9 50.7 107.2 48.2 105.5 45.6 105.0 43 105.5 40.4 107.2 37.8 109.9 35.3 113.6 32.8 118.4 30.5 124.1 28.3 130.7 26.3 138.1 24.4 146.2 22.8 155.0 21.3 164.3 20.2 174.1 19.2 184.2 18.5 194.5 18.1 205.0 18 215.5 18.1 225.8 18.5 235.9 19.2 245.7 20.2 255.0 21.3 263.8 22.8 271.9 24.4 279.3 26.3 285.9 28.3 291.6 30.5 296.4 32.8 300.1 35.3 302.8 37.8 304.5 40.4 305.0 43 red
text 205 37.4 "A" center bold size=9
text 345 76.4 "S" left bold size=9
:::

## 2.3.1 Theorem of total probability

**P(A) = Σ P(B_{i}) P(A | B_{i})**

**Proof.** A = (A ∩ B_{1}) ∪ (A ∩ B_{2}) ∪ ... ∪ (A ∩ B_{n}), and these parts are mutually exclusive. So P(A) = Σ P(A ∩ B_{i}). By the multiplication theorem P(A ∩ B_{i}) = P(B_{i}) P(A | B_{i}).

## 2.3.2 Bayes' theorem

**P(B_{i} | A) = P(B_{i}) P(A | B_{i}) / Σ_{j} P(B_{j}) P(A | B_{j})**

**Proof.** P(B_{i} | A) = P(A ∩ B_{i})/P(A). The numerator is P(B_{i}) P(A | B_{i}) by the multiplication theorem, and the denominator is given by the theorem of total probability.

- P(B_{i}) is the **prior** probability, known before the experiment.
- P(B_{i} | A) is the **posterior** probability. It is corrected after A was observed.
- In words: the theorem goes back from the effect A to the cause B_{i}.

### Example 6: Which plant supplied the concrete?

**Question.** Three plants P, Q and R supply 50%, 30% and 20% of the concrete for a project. 2%, 3% and 5% of their batches are below the required strength. (a) Find the probability that a batch is weak. (b) A batch is found weak. Find the probability that it came from each plant.

**Solution.** Let W be the event that the batch is weak.

:::fig Tree diagram of the weak batches (W)
type: draw
size: 460 103
line 70 52 161 88 navy
circle 170 88 9 fill=blue
text 170 82.8 "P" center bold size=8
text 116 74.4 "0.5" center size=7.2
line 179 88 284 88 red
text 290 82.8 "W" left bold size=8
text 230 90.9 "0.02" center size=7.2
text 308 82.8 "0.5 × 0.02 = 0.010" left size=7.4
line 70 52 161 52 navy
circle 170 52 9 fill=blue
text 170 46.8 "Q" center bold size=8
text 116 56.4 "0.3" center size=7.2
line 179 52 284 52 red
text 290 46.8 "W" left bold size=8
text 230 54.9 "0.03" center size=7.2
text 308 46.8 "0.3 × 0.03 = 0.009" left size=7.4
line 70 52 161 16 navy
circle 170 16 9 fill=blue
text 170 10.8 "R" center bold size=8
text 116 22.4 "0.2" center size=7.2
line 179 16 284 16 red
text 290 10.8 "W" left bold size=8
text 230 18.9 "0.05" center size=7.2
text 308 10.8 "0.2 × 0.05 = 0.010" left size=7.4
circle 70 52 3 fill=white
:::

| Plant | P(B_{i}) | P(W given B_{i}) | Product | P(B_{i} given W) |
|---|---|---|---|---|
| P | 0.5 | 0.02 | 0.010 | 0.010/0.029 = 0.345 |
| Q | 0.3 | 0.03 | 0.009 | 0.009/0.029 = 0.310 |
| R | 0.2 | 0.05 | 0.010 | 0.010/0.029 = 0.345 |
| **Total** | **1** | | **0.029** | **1** |

(a) By the theorem of total probability P(W) = **0.029**

(b) By Bayes' theorem the probabilities are **0.345, 0.310 and 0.345**.

Plant R gives only 20% of the concrete, but it is as likely to be the source of the weak batch as plant P.

:::note Example 7 (a warning system)
A landslide happens in 1% of the days of heavy rain. A warning system gives an alarm with the probability 0.95 if there is a landslide, and with the probability 0.04 if there is none. An alarm is given. Find the probability of a landslide.
P(alarm) = 0.01 × 0.95 + 0.99 × 0.04 = 0.0095 + 0.0396 = 0.0491
P(landslide | alarm) = 0.0095/0.0491 = **0.193**
Most alarms are false, because landslides are rare. Still the probability has gone up from 1% to 19%.
:::

:::note Example 8 (rain and delay)
The probability of rain on a day is 0.3. The work is delayed with the probability 0.7 if it rains and 0.2 if it does not rain. The work was delayed. Find the probability that it rained.
P(delay) = 0.3 × 0.7 + 0.7 × 0.2 = 0.21 + 0.14 = 0.35, and P(rain | delay) = 0.21/0.35 = **0.6**
:::

# 2.4 Random Variables

A **random variable** X is a function that gives a real number to every outcome of a random experiment. Two cubes are tested and X = number of cubes that pass: X(PP) = 2, X(PF) = X(FP) = 1, X(FF) = 0.

| Discrete random variable | Continuous random variable |
|---|---|
| Takes separate values (finite or countable) | Takes every value of an interval |
| Usually from counting | Usually from measuring |
| Number of vehicles, number of floods | Strength, rainfall, waiting time |
| Probability mass function p(x) | Probability density function f(x) |
| P(X = a) can be more than 0 | P(X = a) = 0 for every a |

## 2.4.1 Probability mass function (pmf)

p(x_{i}) = P(X = x_{i}) is a **probability mass function** if

**(i) p(x_{i}) ≥ 0   and   (ii) Σ p(x_{i}) = 1**

The table of the values with their probabilities is the **probability distribution** of X.

## 2.4.2 Probability density function (pdf)

f(x) is a **probability density function** if

**(i) f(x) ≥ 0   and   (ii) ∫_{−∞}^{∞} f(x) dx = 1**

Then the probability is the **area** under the curve: **P(a ≤ X ≤ b) = ∫_{a}^{b} f(x) dx**. It makes no difference whether the ends a and b are included.

## 2.4.3 Cumulative distribution function (cdf)

**F(x) = P(X ≤ x)**

| Discrete | Continuous |
|---|---|
| F(x) = Σ p(x_{i}) over all x_{i} ≤ x | F(x) = ∫_{−∞}^{x} f(t) dt |
| A step function; the jump at x_{i} is p(x_{i}) | A continuous curve; f(x) = F′(x) |

**Properties:** 0 ≤ F(x) ≤ 1. F never decreases. F(−∞) = 0 and F(∞) = 1. **P(a < X ≤ b) = F(b) − F(a)**.

:::fig The pmf and the cdf of the number of cracks in a slab
type: draw
size: 460 112
arrow 34 19.6 180 19.6 navy
arrow 40 15.6 40 101.6 navy
text 178 8 "x" right size=7.2
text 45 96 "p(x)" left size=7.2
line 54 19.6 54 57.6 navy
circle 54 57.6 2.1 thin fill=blue
text 54 7 "0" center size=6.8
text 54 62 "0.20" center size=6.4
line 80 19.6 80 86.1 navy
circle 80 86.1 2.1 thin fill=blue
text 80 7 "1" center size=6.8
text 80 90.5 "0.35" center size=6.4
line 106 19.6 106 67.1 navy
circle 106 67.1 2.1 thin fill=blue
text 106 7 "2" center size=6.8
text 106 71.5 "0.25" center size=6.4
line 132 19.6 132 48.1 navy
circle 132 48.1 2.1 thin fill=blue
text 132 7 "3" center size=6.8
text 132 52.5 "0.15" center size=6.4
line 158 19.6 158 29.1 navy
circle 158 29.1 2.1 thin fill=blue
text 158 7 "4" center size=6.8
text 158 33.5 "0.05" center size=6.4
arrow 249 19.6 425 19.6 navy
arrow 255 15.6 255 105.6 navy
text 423 8 "x" right size=7.2
text 260 100 "F(x)" left size=7.2
line 269 19.6 269 33.2 dash
line 269 33.2 295 33.2 red
circle 269 33.2 1.8 thin fill=pink
text 269 7 "0" center size=6.8
text 282 34.1 "0.20" center size=6.4
line 295 33.2 295 57 dash
line 295 57 321 57 red
circle 295 57 1.8 thin fill=pink
text 295 7 "1" center size=6.8
text 308 57.9 "0.55" center size=6.4
line 321 57 321 74 dash
line 321 74 347 74 red
circle 321 74 1.8 thin fill=pink
text 321 7 "2" center size=6.8
text 334 74.9 "0.80" center size=6.4
line 347 74 347 84.2 dash
line 347 84.2 373 84.2 red
circle 347 84.2 1.8 thin fill=pink
text 347 7 "3" center size=6.8
text 360 85.1 "0.95" center size=6.4
line 373 84.2 373 87.6 dash
line 373 87.6 406.8 87.6 red
circle 373 87.6 1.8 thin fill=pink
text 373 7 "4" center size=6.8
text 386 88.5 "1.00" center size=6.4
:::

### Example 9: Number of cracks in a slab

**Question.** The number X of cracks in a slab has the distribution below. Find F(x), P(X ≥ 2), P(1 ≤ X ≤ 3), the mean, the variance and the SD.

| x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| p(x) | 0.20 | 0.35 | 0.25 | 0.15 | 0.05 |

**Solution.**

| x | 0 | 1 | 2 | 3 | 4 | Sum |
|---|---|---|---|---|---|---|
| p(x) | 0.20 | 0.35 | 0.25 | 0.15 | 0.05 | **1** |
| F(x) | 0.20 | 0.55 | 0.80 | 0.95 | 1.00 | |
| x p(x) | 0 | 0.35 | 0.50 | 0.45 | 0.20 | **1.50** |
| x^{2} p(x) | 0 | 0.35 | 1.00 | 1.35 | 0.80 | **3.50** |

P(X ≥ 2) = 1 − F(1) = 1 − 0.55 = **0.45**

P(1 ≤ X ≤ 3) = F(3) − F(0) = 0.95 − 0.20 = **0.75**

Mean μ = Σx p(x) = **1.5 cracks**

Variance σ^{2} = Σx^{2}p(x) − μ^{2} = 3.5 − 2.25 = **1.25**, and σ = √1.25 = **1.118**

:::note Example 10 (finding k for a pmf)
A random variable X has the distribution below. Find k, P(X < 6), P(X ≥ 6), P(0 < X < 5), the mean and the variance.

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| p(x) | 0 | k | 2k | 2k | 3k | k^{2} | 2k^{2} | 7k^{2} + k |

Σ p(x) = 1 ⇒ 10k^{2} + 9k − 1 = 0 ⇒ (10k − 1)(k + 1) = 0 ⇒ **k = 1/10** (k = −1 is rejected because probabilities cannot be negative).
P(X < 6) = k + 2k + 2k + 3k + k^{2} = 8k + k^{2} = 0.8 + 0.01 = **0.81**; P(X ≥ 6) = 1 − 0.81 = **0.19**; P(0 < X < 5) = 8k = **0.8**.
Mean = Σ x p(x) = 1(0.1) + 2(0.2) + 3(0.2) + 4(0.3) + 5(0.01) + 6(0.02) + 7(0.17) = **3.66**.
E(X^{2}) = 0.1 + 0.8 + 1.8 + 4.8 + 0.25 + 0.72 + 8.33 = 16.80; variance = 16.80 − 3.66^{2} = **3.4044**.
:::

:::note Example 11 (odd numbers)
P(X = x) = k(2x + 1) for x = 0, 1, 2, 3, 4. Find k, P(X ≤ 2), the mean and the variance.
k(1 + 3 + 5 + 7 + 9) = 25k = 1, so **k = 1/25**. P(X ≤ 2) = (1 + 3 + 5)/25 = **9/25**.
Mean = (0 + 3 + 10 + 21 + 36)/25 = 70/25 = **2.8**
E(X^{2}) = (0 + 3 + 20 + 63 + 144)/25 = 230/25 = 9.2, so the variance is 9.2 − 7.84 = **1.36**.
:::

# 2.5 Expectation and Variance

The **expectation** E(X) is the mean value of X in the long run.

| | Discrete | Continuous |
|---|---|---|
| Mean μ = E(X) | Σ x p(x) | ∫ x f(x) dx |
| E(X^{2}) | Σ x^{2} p(x) | ∫ x^{2} f(x) dx |
| Variance σ^{2} = V(X) | Σ (x − μ)^{2} p(x) | ∫ (x − μ)^{2} f(x) dx |

**Short form: V(X) = E(X^{2}) − [E(X)]^{2}**

**Proof.** V(X) = E[(X − μ)^{2}] = E(X^{2} − 2μX + μ^{2}) = E(X^{2}) − 2μE(X) + μ^{2} = E(X^{2}) − 2μ^{2} + μ^{2} = E(X^{2}) − μ^{2}.

**Properties**

- E(c) = c and V(c) = 0 for a constant c.
- **E(aX + b) = aE(X) + b.**   **V(aX + b) = a^{2} V(X).**
- E(X + Y) = E(X) + E(Y) for all X and Y.
- If X and Y are independent: E(XY) = E(X)E(Y) and V(X ± Y) = V(X) + V(Y).

**Proof of V(aX + b) = a^{2}V(X).** The mean of aX + b is aμ + b. So V(aX + b) = E[(aX + b − aμ − b)^{2}] = a^{2}E[(X − μ)^{2}] = a^{2}V(X).

:::note Example 12 (continuous random variable)
A continuous random variable has f(x) = kx^{2} for 0 ≤ x ≤ 3 and 0 elsewhere. Find k, P(1 ≤ X ≤ 2), the mean and the variance.
∫_{0}^{3} kx^{2} dx = 9k = 1 ⇒ **k = 1/9**.
P(1 ≤ X ≤ 2) = (1/9)[x^{3}/3]_{1}^{2} = (1/27)(8 − 1) = **7/27 ≈ 0.2593**.
Mean = ∫_{0}^{3} x(x^{2}/9) dx = 81/36 = **9/4 = 2.25**; E(X^{2}) = ∫_{0}^{3} x^{4}/9 dx = 243/45 = 27/5.
Variance = 27/5 − (9/4)^{2} = 27/5 − 81/16 = **27/80 = 0.3375**.
:::

### Example 13: A continuous random variable with its cdf

**Question.** The time X (in hours) for repairing a machine has the density f(x) = kx(2 − x) for 0 ≤ x ≤ 2 and 0 elsewhere. Find k, F(x), P(0.5 ≤ X ≤ 1), the mean and the variance.

**Solution.** ∫_{0}^{2} k(2x − x^{2}) dx = k[x^{2} − x^{3}/3]_{0}^{2} = k(4 − 8/3) = 4k/3 = 1, so **k = 3/4**

For 0 ≤ x ≤ 2: F(x) = (3/4)(x^{2} − x^{3}/3) = **x^{2}(3 − x)/4**. F(x) = 0 for x < 0 and F(x) = 1 for x > 2.

P(0.5 ≤ X ≤ 1) = F(1) − F(0.5) = 2/4 − (0.25 × 2.5)/4 = 0.5 − 0.15625 = **0.34375**

Mean = (3/4)∫_{0}^{2} (2x^{2} − x^{3}) dx = (3/4)(16/3 − 4) = (3/4)(4/3) = **1 hour**

E(X^{2}) = (3/4)∫_{0}^{2} (2x^{3} − x^{4}) dx = (3/4)(8 − 32/5) = (3/4)(8/5) = 6/5

Variance = 6/5 − 1 = **1/5**, and σ = 0.447 hour

:::fig The probability P(0.5 ≤ X ≤ 1) is the shaded area under the density curve
type: draw
size: 460 107
poly 175 18.6 175 68.1 175.9 68.6 176.8 69.2 177.8 69.7 178.7 70.2 179.6 70.7 180.5 71.2 181.4 71.7 182.3 72.2 183.2 72.7 184.2 73.1 185.1 73.6 186 74 186.9 74.5 187.8 74.9 188.8 75.3 189.7 75.7 190.6 76.1 191.5 76.5 192.4 76.9 193.3 77.3 194.2 77.6 195.2 78 196.1 78.3 197 78.7 197.9 79 198.8 79.3 199.8 79.6 200.7 79.9 201.6 80.2 202.5 80.5 203.4 80.7 204.3 81 205.2 81.3 206.2 81.5 207.1 81.7 208 82 208.9 82.2 209.8 82.4 210.8 82.6 211.7 82.8 212.6 82.9 213.5 83.1 214.4 83.3 215.3 83.4 216.2 83.6 217.2 83.7 218.1 83.8 219 83.9 219.9 84 220.8 84.1 221.8 84.2 222.7 84.3 223.6 84.4 224.5 84.4 225.4 84.5 226.3 84.5 227.2 84.6 228.2 84.6 229.1 84.6 230 84.6 230 18.6 thin fill=pink
arrow 112 18.6 380 18.6 navy
arrow 120 14.6 120 100.6 navy
text 378 7 "x" right size=7.2
text 125 95 "f(x)" left size=7.2
pline 120.0 18.6 121.8 20.8 123.7 22.9 125.5 25 127.3 27.1 129.2 29.1 131.0 31.1 132.8 33.1 134.7 35 136.5 36.9 138.3 38.8 140.2 40.6 142.0 42.4 143.8 44.1 145.7 45.8 147.5 47.5 149.3 49.1 151.2 50.7 153.0 52.3 154.8 53.8 156.7 55.3 158.5 56.7 160.3 58.1 162.2 59.5 164.0 60.8 165.8 62.1 167.7 63.4 169.5 64.6 171.3 65.8 173.2 67 175.0 68.1 176.8 69.2 178.7 70.2 180.5 71.2 182.3 72.2 184.2 73.1 186.0 74 187.8 74.9 189.7 75.7 191.5 76.5 193.3 77.3 195.2 78 197.0 78.7 198.8 79.3 200.7 79.9 202.5 80.5 204.3 81 206.2 81.5 208.0 82 209.8 82.4 211.7 82.8 213.5 83.1 215.3 83.4 217.2 83.7 219.0 83.9 220.8 84.1 222.7 84.3 224.5 84.4 226.3 84.5 228.2 84.6 230.0 84.6 231.8 84.6 233.7 84.5 235.5 84.4 237.3 84.3 239.2 84.1 241.0 83.9 242.8 83.7 244.7 83.4 246.5 83.1 248.3 82.8 250.2 82.4 252.0 82 253.8 81.5 255.7 81 257.5 80.5 259.3 79.9 261.2 79.3 263.0 78.7 264.8 78 266.7 77.3 268.5 76.5 270.3 75.7 272.2 74.9 274.0 74 275.8 73.1 277.7 72.2 279.5 71.2 281.3 70.2 283.2 69.2 285.0 68.1 286.8 67 288.7 65.8 290.5 64.6 292.3 63.4 294.2 62.1 296.0 60.8 297.8 59.5 299.7 58.1 301.5 56.7 303.3 55.3 305.2 53.8 307.0 52.3 308.8 50.7 310.7 49.1 312.5 47.5 314.3 45.8 316.2 44.1 318.0 42.4 319.8 40.6 321.7 38.8 323.5 36.9 325.3 35 327.2 33.1 329.0 31.1 330.8 29.1 332.7 27.1 334.5 25 336.3 22.9 338.2 20.8 340.0 18.6 red
line 175 16.6 175 20.6 thin
text 175 7 "0.5" center size=6.6
line 230 16.6 230 20.6 thin
text 230 7 "1" center size=6.6
line 340 16.6 340 20.6 thin
text 340 7 "2" center size=6.6
text 204.7 40 "area" center size=7
text 204.7 30 "0.344" center bold size=7
text 298.2 74 "f(x) = 0.75 x(2 − x)" left size=7.2
:::

:::note Example 14 (from the cdf to the pdf)
A load X (in kN) has F(x) = x^{2}/16 for 0 ≤ x ≤ 4. Find the density, P(1 ≤ X ≤ 3), the median, the mean and the variance.
f(x) = F′(x) = **x/8** for 0 ≤ x ≤ 4. P(1 ≤ X ≤ 3) = 9/16 − 1/16 = **1/2**.
Median: x^{2}/16 = 1/2, so x = √8 = **2.83 kN**.
Mean = ∫_{0}^{4} x^{2}/8 dx = 64/24 = **8/3 kN**. E(X^{2}) = ∫_{0}^{4} x^{3}/8 dx = 256/32 = 8. Variance = 8 − 64/9 = **8/9**.
:::

:::note Example 15 (expected profit)
A contractor gains 8 lakh rupees with the probability 0.6, gains 2 lakh with the probability 0.3 and loses 10 lakh with the probability 0.1. Find the expected gain and its SD.
E(X) = 8(0.6) + 2(0.3) − 10(0.1) = 4.8 + 0.6 − 1.0 = **4.4 lakh rupees**
E(X^{2}) = 64(0.6) + 4(0.3) + 100(0.1) = 38.4 + 1.2 + 10 = 49.6
V(X) = 49.6 − 19.36 = 30.24, and σ = **5.5 lakh rupees**. The large SD shows the risk of the contract.
:::

# 2.6 Joint Distribution of Two Discrete Variables

Often two random variables are observed together: the number of cars and the number of trucks in a minute, or the number of bad welds and bad bolts in a joint.

Let X take the values x_{1}, x_{2}, ..., x_{m} and Y take the values y_{1}, y_{2}, ..., y_{n}. The function

**J_{ij} = P(X = x_{i}, Y = y_{j})**

is the **joint probability function** (joint pmf) of X and Y if

**(i) J_{ij} ≥ 0 for all i, j, and (ii) Σ_{i} Σ_{j} J_{ij} = 1.**

It is written as a table with the values of X in the rows and those of Y in the columns:

| X \\ Y | y_{1} | y_{2} | ... | y_{n} | Sum = f(x_{i}) |
|---|---|---|---|---|---|
| x_{1} | J_{11} | J_{12} | ... | J_{1n} | f(x_{1}) |
| x_{2} | J_{21} | J_{22} | ... | J_{2n} | f(x_{2}) |
| ... | ... | ... | ... | ... | ... |
| x_{m} | J_{m1} | J_{m2} | ... | J_{mn} | f(x_{m}) |
| Sum = g(y_{j}) | g(y_{1}) | g(y_{2}) | ... | g(y_{n}) | 1 |

## 2.6.1 Marginal and conditional distributions

- The **marginal distribution of X** is obtained by adding each row: **f(x_{i}) = Σ_{j} J_{ij}**.
- The **marginal distribution of Y** is obtained by adding each column: **g(y_{j}) = Σ_{i} J_{ij}**.

They are written in the margins of the table, hence the name.

The **conditional probability distribution of X given Y = y_{j}** is obtained by dividing the column of y_{j} by its total:
**P(X = x_{i} | Y = y_{j}) = J_{ij}/g(y_{j})**, and similarly P(Y = y_{j} | X = x_{i}) = J_{ij}/f(x_{i}). Each conditional distribution is itself a probability distribution (its values add up to 1).

## 2.6.2 Independent random variables

X and Y are **independent** if **J_{ij} = f(x_{i}) g(y_{j}) for every pair (i, j)**: every entry equals the product of its row total and column total. If this fails for even one cell, X and Y are **dependent**.

## 2.6.3 Expectation, covariance and correlation

| Quantity | Formula |
|---|---|
| E(X), E(Y) | Σ x_{i} f(x_{i}), Σ y_{j} g(y_{j}) |
| E(XY) | Σ_{i} Σ_{j} x_{i} y_{j} J_{ij} |
| Variances | σ_{X}^{2} = E(X^{2}) − [E(X)]^{2}, σ_{Y}^{2} = E(Y^{2}) − [E(Y)]^{2} |
| Covariance | Cov(X, Y) = E(XY) − E(X)E(Y) |
| Correlation coefficient | ρ(X, Y) = Cov(X, Y)/(σ_{X} σ_{Y}) |

**Properties:**

- **Cov(X, X) = V(X)**; Cov(X, Y) = Cov(Y, X); Cov(aX + b, cY + d) = ac Cov(X, Y).
- **V(X ± Y) = V(X) + V(Y) ± 2 Cov(X, Y).**
- **−1 ≤ ρ ≤ 1.** ρ > 0 means X and Y tend to increase together; ρ < 0 means one tends to decrease as the other increases; ρ = ±1 means an exact linear relation.
- If X and Y are **independent**, then E(XY) = E(X)E(Y), so **Cov(X, Y) = 0 and ρ = 0**. The converse is not true: zero covariance does not imply independence (they may be related non-linearly).

**Proof of Cov(X, Y) = E(XY) − E(X)E(Y).** Cov(X, Y) = E[(X − μ_{X})(Y − μ_{Y})] = E(XY) − μ_{Y}E(X) − μ_{X}E(Y) + μ_{X}μ_{Y} = E(XY) − μ_{X}μ_{Y}.

### Example 16: Bad welds and bad bolts

**Question.** X = number of bad welds and Y = number of bad bolts in a steel joint have the joint distribution below. Find the marginal distributions, P(X = Y), P(X + Y ≥ 3), the conditional distribution of X given Y = 2, the covariance and the correlation coefficient. Are X and Y independent?

| X \\ Y | 0 | 1 | 2 |
|---|---|---|---|
| 0 | 0.15 | 0.10 | 0.05 |
| 1 | 0.10 | 0.20 | 0.10 |
| 2 | 0.05 | 0.10 | 0.15 |

**Solution.** The row totals give f(x) and the column totals give g(y).

| Value | 0 | 1 | 2 | Sum |
|---|---|---|---|---|
| f(x) | 0.30 | 0.40 | 0.30 | 1 |
| g(y) | 0.30 | 0.40 | 0.30 | 1 |

P(X = Y) = 0.15 + 0.20 + 0.15 = **0.5**

P(X + Y ≥ 3) = J(1, 2) + J(2, 1) + J(2, 2) = 0.10 + 0.10 + 0.15 = **0.35**

**X given Y = 2:** divide the last column by g(2) = 0.30: 0.05/0.30 = **1/6**, 0.10/0.30 = **1/3**, 0.15/0.30 = **1/2**.

E(X) = 0.4 + 0.6 = **1** and E(Y) = **1**

E(XY) = 1×1×0.20 + 1×2×0.10 + 2×1×0.10 + 2×2×0.15 = 0.2 + 0.2 + 0.2 + 0.6 = **1.2**

**Cov(X, Y) = 1.2 − 1 × 1 = 0.2**

E(X^{2}) = 0.4 + 4 × 0.3 = 1.6, so V(X) = 0.6. In the same way V(Y) = 0.6.

**ρ = 0.2/√(0.6 × 0.6) = 0.333**

J(0, 0) = 0.15, but f(0)g(0) = 0.09. So X and Y are **not independent**. A joint with bad welds is more likely to have bad bolts.

:::note Example 17 (marginals, covariance and correlation)
The joint distribution of X and Y is given below. Find the marginal distributions, E(X), E(Y), E(XY), Cov(X, Y), σ_{X}, σ_{Y} and ρ(X, Y). Are X and Y independent?

| X \\ Y | −4 | 2 | 7 | f(x) |
|---|---|---|---|---|
| 1 | 1/8 | 1/4 | 1/8 | 1/2 |
| 5 | 1/4 | 1/8 | 1/8 | 1/2 |
| g(y) | 3/8 | 3/8 | 1/4 | 1 |

E(X) = 1(1/2) + 5(1/2) = **3**. E(Y) = −4(3/8) + 2(3/8) + 7(1/4) = −12/8 + 6/8 + 14/8 = **1**.
E(XY) = (1)(−4)(1/8) + (1)(2)(1/4) + (1)(7)(1/8) + (5)(−4)(1/4) + (5)(2)(1/8) + (5)(7)(1/8) = (−4 + 4 + 7 − 40 + 10 + 35)/8 = 12/8 = **3/2**.
Cov(X, Y) = 3/2 − 3 × 1 = **−3/2**.
E(X^{2}) = 1(1/2) + 25(1/2) = 13 ⇒ σ_{X}^{2} = 13 − 9 = 4, **σ_{X} = 2**.
E(Y^{2}) = 16(3/8) + 4(3/8) + 49(1/4) = 79/4 ⇒ σ_{Y}^{2} = 79/4 − 1 = 75/4, **σ_{Y} = 4.3301**.
ρ = (−3/2)/(2 × 4.3301) = **−0.1732**.
Since Cov(X, Y) ≠ 0, X and Y are **not independent** (also, J(1, −4) = 1/8 but f(1)g(−4) = 3/16).
Check of the variance formula: V(X + Y) = V(X) + V(Y) + 2Cov = 4 + 75/4 − 3 = **79/4 = 19.75**. (Directly: X + Y takes the values −3, 3, 8, 1, 7, 12 with probabilities 1/8, 1/4, 1/8, 1/4, 1/8, 1/8; its mean is 4 and its mean square is 35.75, so the variance is 35.75 − 16 = 19.75.)
:::

:::note Example 18 (drawing two balls)
A bag contains 2 white, 1 red and 3 black balls. Two balls are drawn at random without replacement. Let X be the number of white balls and Y the number of red balls drawn. Find the joint distribution of X and Y, the marginals and Cov(X, Y).
There are ^{6}C_{2} = 15 equally likely pairs. Counting the pairs for each (x, y):

| X \ Y | 0 | 1 | f(x) |
|---|---|---|---|
| 0 | 3/15 (two black) | 3/15 (red, black) | 6/15 = 2/5 |
| 1 | 6/15 (white, black) | 2/15 (white, red) | 8/15 |
| 2 | 1/15 (two white) | 0 | 1/15 |
| g(y) | 10/15 = 2/3 | 5/15 = 1/3 | 1 |

E(X) = 8/15 + 2/15 = **2/3**; E(Y) = **1/3**; E(XY) = 1 × 1 × 2/15 = **2/15**.
Cov(X, Y) = 2/15 − (2/3)(1/3) = 6/45 − 10/45 = **−4/45**. (V(X) = 16/45, V(Y) = 2/9, so ρ = −0.3162: drawing a red ball leaves less room for a white one.)
:::

:::note Example 19 (a joint pmf with an unknown constant)
The joint pmf of X and Y is J(x, y) = k(2x + y) for x = 0, 1, 2 and y = 0, 1, 2, 3. Find k, P(X = 2, Y = 1), P(X ≥ 1, Y ≤ 2) and the marginal distributions. Are X and Y independent?
Σ (2x + y) over all 12 cells = 4 × 2(0 + 1 + 2) + 3(0 + 1 + 2 + 3) = 24 + 18 = 42 ⇒ **k = 1/42**.
P(X = 2, Y = 1) = (4 + 1)/42 = **5/42**.
P(X ≥ 1, Y ≤ 2) = [(2 + 3 + 4) + (4 + 5 + 6)]/42 = 24/42 = **4/7**.
Marginal of X: f(0) = 6/42 = **1/7**, f(1) = 14/42 = **1/3**, f(2) = 22/42 = **11/21**.
Marginal of Y: g(0) = 6/42 = **1/7**, g(1) = 9/42 = **3/14**, g(2) = 12/42 = **2/7**, g(3) = 15/42 = **5/14**.
J(0, 0) = 0, but f(0)g(0) = 1/49 ≠ 0, so X and Y are **dependent**.
:::

:::note Common mistakes in this module
Adding P(A) and P(B) without taking away P(A ∩ B).
Mixing up P(A | B) and P(B | A). Bayes' theorem connects them.
Saying "mutually exclusive" for "independent".
Forgetting to check Σp = 1 or ∫f dx = 1 before using a distribution.
Writing V(aX + b) = aV(X) + b. The right result is a^{2}V(X).
Checking only one cell for independence and saying "independent". All cells must agree.
:::

# 2.7 Practice (with answers)

:::panel
1. **P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. Find P(A ∪ B) and P(A | B).** 0.7 and 0.5. A and B are independent.
2. **Two dice are thrown. Find the probability that the sum is 9.** 4/36 = 1/9.
3. **P(A) = 0.3 and P(B) = 0.6 are independent. Find P(A′ ∩ B′).** 0.7 × 0.4 = 0.28.
4. **A dam is designed for the 100-year flood. Find the risk in 50 years.** 1 − 0.99^{50} = 0.395.
5. **p(x) = x/10 for x = 1, 2, 3, 4. Find the mean.** (1 + 4 + 9 + 16)/10 = 3.
6. **f(x) = 2x for 0 ≤ x ≤ 1. Find the mean and the variance.** 2/3 and 1/18.
7. **E(X) = 5, V(X) = 4. Find the mean and the variance of 3X − 2.** 13 and 36.
8. **F(x) = 1 − e^{−2x} for x ≥ 0. Find f(x).** 2e^{−2x}.
9. **E(X) = 2, E(Y) = 3, E(XY) = 7. Find the covariance.** 7 − 6 = 1.
10. **V(X) = 4, V(Y) = 9, Cov = 3. Find ρ and V(X + Y).** 3/6 = 0.5 and 4 + 9 + 6 = 19.
:::

# Quick Revision

:::panel
- P(A′) = 1 − P(A). P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- P(A | B) = P(A ∩ B)/P(B). Independent: P(A ∩ B) = P(A)P(B).
- Total probability: P(A) = ΣP(B_{i})P(A | B_{i}). Bayes: P(B_{i} | A) = P(B_{i})P(A | B_{i})/P(A).
- pmf: p ≥ 0, Σp = 1. pdf: f ≥ 0, ∫f dx = 1. P(a ≤ X ≤ b) = area.
- F(x) = P(X ≤ x), f = F′.
- μ = E(X), σ^{2} = E(X^{2}) − μ^{2}. E(aX + b) = aE(X) + b, V(aX + b) = a^{2}V(X).
- Joint: marginals are the row and column totals. Independent: every J_{ij} = f(x_{i})g(y_{j}).
- Cov = E(XY) − E(X)E(Y). ρ = Cov/(σ_{X}σ_{Y}).
- Flood risk in n years: 1 − (1 − 1/T)^{n}.
:::

# 2.8 Important Exam Questions

:::panel
1. State the axioms of probability and prove the addition theorem for two events.
2. Define conditional probability and independent events. Prove that A′ and B′ are independent if A and B are independent.
3. State and prove the theorem of total probability.
4. State and prove Bayes' theorem.
5. Three plants (machines) supply given shares with given defect rates. Find from which one a defective item came.
6. Define random variable, pmf, pdf and cdf with examples.
7. Find k, the mean and the variance of a discrete distribution with an unknown constant.
8. Find k, a probability, the mean and the variance for a given density function.
9. The cdf is given. Find the pdf, the median and the mean.
10. Prove that V(X) = E(X^{2}) − [E(X)]^{2} and V(aX + b) = a^{2}V(X).
11. For a joint distribution find the marginals, the covariance and the correlation, and test the independence.
12. Find the joint distribution of two variables for balls drawn from a bag.
13. The joint function k(2x + y) is given. Find k and the marginal distributions.
:::
