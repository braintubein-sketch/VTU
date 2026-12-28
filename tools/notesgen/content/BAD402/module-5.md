---
code: BAD402
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 5
title: Uncertain Knowledge and Expert Systems
syllabus: Uncertain Knowledge and Reasoning: Quantifying Uncertainty: Acting under Uncertainty, Basic Probability Notation, Inference using Full Joint Distributions, Independence, Bayes' Rule and its use, Wumpus World Revisited. Expert Systems: Representing and using domain knowledge, ES shells, Explanation, knowledge acquisition. (Text book 1: Russell and Norvig: 13.1 to 13.6; Text book 2: Rich and Knight: Chapter 20)
---

# 5.1 Acting under Uncertainty

Agents must handle **uncertainty**. It comes from **partial observability**, from **nondeterminism**, or from both. A logical agent keeps a **belief state**, the set of all possible world states it might be in, and makes a plan for every possible case. This has drawbacks:

- the agent must consider every logically possible explanation, however unlikely, so the belief states become very large;
- a correct plan that handles every case can grow arbitrarily large;
- sometimes there is **no plan that is guaranteed** to reach the goal, and yet the agent must act.

**Example.** A student must catch a train at 6 p.m. Plan A60 is to leave home 60 minutes before. Will A60 get the student to the station in time? One cannot be certain: there may be traffic, an accident or a flat tyre. Plan A300 is almost sure to succeed, but it means a long wait. The **rational decision** depends on the **relative importance of the goals** and on the **likelihood** that they will be achieved.

## 5.1.1 Why logic fails in uncertain domains

Take a rule for medical diagnosis: *Fever ⇒ Flu*. It is wrong, because not all patients with fever have flu. To make it true we would have to add an almost unlimited list of causes: *Fever ⇒ Flu ∨ Typhoid ∨ Dengue*, and so on. The causal rule *Flu ⇒ Fever* is not right either. Logic fails for three reasons:

- **Laziness:** it is too much work to list the complete set of premises or conclusions, and too hard to use such rules.
- **Theoretical ignorance:** medical science has no complete theory for the domain.
- **Practical ignorance:** even if we know all the rules, we may be uncertain about a particular patient, because not all the necessary tests have been or can be run.

**Probability** summarizes the uncertainty that comes from our laziness and ignorance. The agent has a **degree of belief** between 0 and 1 in the sentences. A probability statement is made **with respect to a state of knowledge**, not with respect to the real world: the patient either has flu or does not.

## 5.1.2 Uncertainty and rational decisions

An agent must have **preferences** between the possible **outcomes** of the plans. **Utility theory** represents these preferences: every state has a degree of usefulness, or utility.

**Decision theory = probability theory + utility theory**

:::panel
**Principle of maximum expected utility (MEU).** An agent is rational if and only if it chooses the action that yields the **highest expected utility**, averaged over all the possible outcomes of the action.
:::

:::fig Decision theory combines beliefs and preferences
type: draw
size: 460 56.6
poly 14 20.6 126 20.6 126 50.6 14 50.6 thin fill=blue
text 70 37.3 "probability theory" center bold size=7.2
text 70 28.7 "(what may happen)" center bold size=7.2
poly 174 20.6 286 20.6 286 50.6 174 50.6 thin fill=cream
text 230 37.3 "utility theory" center bold size=7.2
text 230 28.7 "(what is wanted)" center bold size=7.2
poly 334 20.6 446 20.6 446 50.6 334 50.6 thin fill=green
text 390 37.3 "decision theory" center bold size=7.2
text 390 28.7 "(what to do)" center bold size=7.2
text 150 33 "+" center bold size=12
text 310 33 "=" center bold size=12
text 390 7 "maximum expected utility" center italic size=6.8
:::

```
function DT-AGENT(percept) returns an action
    persistent: belief_state, probabilistic beliefs about the current state
                action, the agent's action
    update belief_state based on action and percept
    calculate outcome probabilities for actions,
        given action descriptions and current belief_state
    select action with highest expected utility,
        given probabilities of outcomes and utility information
    return action
```

:::note Example 1 (maximum expected utility)
Catching the train has the utility 100, and missing it has the utility 0. Each 10 minutes of waiting costs 2 units. Plan A60: probability 0.70, average wait 10 minutes. Plan A90: probability 0.95, average wait 30 minutes. Plan A300: probability 0.999, average wait 240 minutes. Which plan is rational?
A60: 0.70 × 100 − 2 = **68**. A90: 0.95 × 100 − 6 = **89**. A300: 0.999 × 100 − 48 = **51.9**.
The rational agent chooses **A90**. The plan with the highest probability of success is not the best one.
:::

# 5.2 Basic Probability Notation

## 5.2.1 Sample space, events and random variables

- **Sample space Ω:** the set of all possible worlds. They are **mutually exclusive and exhaustive**. For two dice there are 36 worlds.
- **Probability model:** associates a number P(ω) with each possible world: **0 ≤ P(ω) ≤ 1** for every ω, and **Σ P(ω) = 1**.
- **Event (proposition):** a set of possible worlds. Its probability is the sum of the probabilities of the worlds in which it holds: **P(φ) = Σ P(ω), for all ω in φ**.
- **Unconditional or prior probability:** the degree of belief in the absence of any other information: P(flu) = 0.15.
- **Conditional or posterior probability:** the degree of belief given some **evidence**: P(flu | fever) = 0.59.

**Definition of conditional probability:** **P(a | b) = P(a ∧ b) / P(b)**, if P(b) > 0

**Product rule:** **P(a ∧ b) = P(a | b) P(b)**

:::note Example 2 (two dice)
Two fair dice are thrown. Find (a) P(sum = 8), (b) P(double or sum = 8) and (c) P(sum = 8 | the first die shows 5).
(a) (2,6), (3,5), (4,4), (5,3), (6,2): 5/36 = **0.139**.
(b) 6 doubles + 5 worlds with sum 8 − 1 world counted twice (4,4) = 10 worlds: 10/36 = **0.278**.
(c) P(sum = 8 and first = 5) / P(first = 5) = (1/36)/(6/36) = **1/6 = 0.167**.
:::

- **Random variable:** a variable in probability theory. Names begin with an uppercase letter: Weather, Total. Every random variable has a **domain**, the set of values it can take.
- A **Boolean** random variable has the domain {true, false}. We write *flu* for Flu = true and *¬flu* for Flu = false.
- **Discrete** variables have a finite or countable domain: Weather is one of {sunny, rain, cloudy, windy}. **Continuous** variables take real values.
- **Probability distribution:** the probabilities of all the possible values: **P**(Weather) = ⟨0.5, 0.2, 0.25, 0.05⟩.
- **Probability density function (pdf)** for continuous variables: for example Uniform(18, 26) for the temperature at noon; its density is 1/8 for each degree between 18 and 26.
- **Joint probability distribution:** the probabilities of all combinations of the values of a set of variables. **P**(Weather, Flu) is a 4 × 2 table.
- **Full joint probability distribution:** the joint distribution for **all** the random variables. It specifies the probability model completely.

## 5.2.2 Probability axioms and their reasonableness

- **P(¬a) = 1 − P(a)**
- **Inclusion-exclusion principle: P(a ∨ b) = P(a) + P(b) − P(a ∧ b)**

:::fig Inclusion-exclusion: the overlap must be subtracted once
type: draw
size: 460 125
poly 100 7 360 7 360 119 100 119 thin fill=white
poly 255 63 254.6 67.2 253.6 71.3 251.8 75.4 249.4 79.3 246.3 83 242.6 86.5 238.3 89.8 233.5 92.7 228.2 95.4 222.5 97.6 216.4 99.5 210.1 101 203.5 102.1 196.8 102.8 190 103 183.2 102.8 176.5 102.1 169.9 101 163.6 99.5 157.5 97.6 151.8 95.4 146.5 92.7 141.7 89.8 137.4 86.5 133.7 83 130.6 79.3 128.2 75.4 126.4 71.3 125.4 67.2 125 63 125.4 58.8 126.4 54.7 128.2 50.6 130.6 46.7 133.7 43 137.4 39.5 141.7 36.2 146.5 33.3 151.8 30.6 157.5 28.4 163.6 26.5 169.9 25 176.5 23.9 183.2 23.2 190 23 196.8 23.2 203.5 23.9 210.1 25 216.4 26.5 222.5 28.4 228.2 30.6 233.5 33.3 238.3 36.2 242.6 39.5 246.3 43 249.4 46.7 251.8 50.6 253.6 54.7 254.6 58.8 thin fill=blue
poly 335 63 334.6 67.2 333.6 71.3 331.8 75.4 329.4 79.3 326.3 83 322.6 86.5 318.3 89.8 313.5 92.7 308.2 95.4 302.5 97.6 296.4 99.5 290.1 101 283.5 102.1 276.8 102.8 270 103 263.2 102.8 256.5 102.1 249.9 101 243.6 99.5 237.5 97.6 231.8 95.4 226.5 92.7 221.7 89.8 217.4 86.5 213.7 83 210.6 79.3 208.2 75.4 206.4 71.3 205.4 67.2 205 63 205.4 58.8 206.4 54.7 208.2 50.6 210.6 46.7 213.7 43 217.4 39.5 221.7 36.2 226.5 33.3 231.8 30.6 237.5 28.4 243.6 26.5 249.9 25 256.5 23.9 263.2 23.2 270 23 276.8 23.2 283.5 23.9 290.1 25 296.4 26.5 302.5 28.4 308.2 30.6 313.5 33.3 318.3 36.2 322.6 39.5 326.3 43 329.4 46.7 331.8 50.6 333.6 54.7 334.6 58.8 thin fill=cream
poly 230.9 31.9 233.5 33.3 236 34.7 238.3 36.2 240.5 37.8 242.6 39.5 244.5 41.2 246.3 43 247.9 44.8 249.4 46.7 250.7 48.7 251.8 50.6 252.8 52.6 253.6 54.7 254.2 56.7 254.6 58.8 254.9 60.9 255 63 255 63 254.9 65.1 254.6 67.2 254.2 69.3 253.6 71.3 252.8 73.4 251.8 75.4 250.7 77.3 249.4 79.3 247.9 81.2 246.3 83 244.5 84.8 242.6 86.5 240.5 88.2 238.3 89.8 236 91.3 233.5 92.7 230.9 94.1 229.1 94.1 226.5 92.7 224 91.3 221.7 89.8 219.5 88.2 217.4 86.5 215.5 84.8 213.7 83 212.1 81.2 210.6 79.3 209.3 77.3 208.2 75.4 207.2 73.4 206.4 71.3 205.8 69.3 205.4 67.2 205.1 65.1 205 63 205 63 205.1 60.9 205.4 58.8 205.8 56.7 206.4 54.7 207.2 52.6 208.2 50.6 209.3 48.7 210.6 46.7 212.1 44.8 213.7 43 215.5 41.2 217.4 39.5 219.5 37.8 221.7 36.2 224 34.7 226.5 33.3 229.1 31.9 thin fill=green
text 158 60.4 "a" center bold size=9
text 302 60.4 "b" center bold size=9
text 230 60.4 "a and b" center bold size=7
text 110 108.4 "all possible worlds" left italic size=6.8
:::

The basic rules 0 ≤ P(ω) ≤ 1, Σ P(ω) = 1 and the inclusion-exclusion principle are called **Kolmogorov's axioms**.

**Why should an agent's beliefs obey these axioms?** De Finetti proved in 1931 (**the argument of the bets**): if agent 1 has a set of degrees of belief that violate the axioms, then there is a combination of bets by agent 2 that guarantees that agent 1 will **lose money every time**.

:::note Example 3 (check the beliefs)
An agent believes P(a) = 0.4, P(b) = 0.3 and P(a ∨ b) = 0.8. Is this rational?
P(a ∧ b) = 0.4 + 0.3 − 0.8 = **−0.1**. A probability cannot be negative, so the beliefs violate the axioms: **not rational**. The largest possible value of P(a ∨ b) is 0.7.
:::

# 5.3 Inference Using Full Joint Distributions

**Probabilistic inference** is the computation of posterior probabilities for query propositions, given observed evidence. The full joint distribution can be used as the "knowledge base" from which the answers to all questions may be derived.

We use a domain with three Boolean variables: **Fever, Cough and Flu**.

| | fever, cough | fever, ¬cough | ¬fever, cough | ¬fever, ¬cough |
|---|---|---|---|---|
| **flu** | 0.090 | 0.040 | 0.015 | 0.005 |
| **¬flu** | 0.030 | 0.060 | 0.105 | 0.655 |

The sum of all the entries is 1.

- **Marginalization (summing out):** **P(Y) = Σ P(Y, z)**, the sum over all the possible values z of the other variables Z.
- **Conditioning:** **P(Y) = Σ P(Y | z) P(z)**, from the product rule.
- **Normalization:** 1/P(evidence) is a constant for the distribution, which makes it add up to 1. It is written **α**.

:::fig Full joint distribution: P(flu | fever) uses only the columns with fever
type: draw
size: 460 103.5
text 170 91.5 "fever" center size=6.8
text 170 82.9 "cough" center size=6.8
text 240 91.5 "fever" center size=6.8
text 240 82.9 "no cough" center size=6.8
text 310 91.5 "no fever" center size=6.8
text 310 82.9 "cough" center size=6.8
text 380 91.5 "no fever" center size=6.8
text 380 82.9 "no cough" center size=6.8
text 126 57 "flu" right bold size=7.4
poly 135 46.6 205 46.6 205 72.6 135 72.6 thin fill=green
text 170 56.9 "0.090" center bold size=7.6
poly 205 46.6 275 46.6 275 72.6 205 72.6 thin fill=green
text 240 56.9 "0.040" center bold size=7.6
poly 275 46.6 345 46.6 345 72.6 275 72.6 thin fill=blue
text 310 56.9 "0.015" center bold size=7.6
poly 345 46.6 415 46.6 415 72.6 345 72.6 thin fill=blue
text 380 56.9 "0.005" center bold size=7.6
text 126 31 "no flu" right bold size=7.4
poly 135 20.6 205 20.6 205 46.6 135 46.6 thin fill=cream
text 170 30.9 "0.030" center bold size=7.6
poly 205 20.6 275 20.6 275 46.6 205 46.6 thin fill=cream
text 240 30.9 "0.060" center bold size=7.6
poly 275 20.6 345 20.6 345 46.6 275 46.6 thin fill=white
text 310 30.9 "0.105" center bold size=7.6
poly 345 20.6 415 20.6 415 46.6 345 46.6 thin fill=white
text 380 30.9 "0.655" center bold size=7.6
text 205 7 "fever: 0.130 + 0.090 = 0.22" center size=6.8
text 424 57 "P(flu)" left size=6.8
text 424 47 "= 0.15" left size=6.8
text 350 7 "P(flu | fever) = 0.13/0.22" center bold size=6.8
:::

:::note Example 4 (inference from the full joint distribution)
Find (a) P(flu), (b) P(fever ∨ cough), (c) P(flu | fever) and (d) **P**(Flu | fever) with normalization.
(a) 0.090 + 0.040 + 0.015 + 0.005 = **0.15**.
(b) 1 − P(¬fever ∧ ¬cough) = 1 − (0.005 + 0.655) = **0.34**.
(c) P(flu ∧ fever)/P(fever) = (0.090 + 0.040)/(0.090 + 0.040 + 0.030 + 0.060) = 0.13/0.22 = **0.591**.
(d) α ⟨0.13, 0.09⟩ = **⟨0.591, 0.409⟩**. We do not need to know P(fever): the constant α = 1/0.22 follows from the sum.
:::

**General inference procedure.** Let X be the query variable, E the evidence variables with the observed values e, and Y the remaining unobserved (**hidden**) variables:

**P(X | e) = α P(X, e) = α Σ P(X, e, y)**, the sum over all y

:::note Example 5 (query with two pieces of evidence)
Find **P**(Flu | fever, cough).
α ⟨0.090, 0.030⟩ = ⟨0.090/0.120, 0.030/0.120⟩ = **⟨0.75, 0.25⟩**. With the cough as additional evidence the belief in flu rises from 0.591 to 0.75.
:::

**Python program: inference by enumeration**

```
# joint probability of (Fever, Cough, Flu)
P = {(1, 1, 1): 0.090, (1, 1, 0): 0.030, (1, 0, 1): 0.040, (1, 0, 0): 0.060,
     (0, 1, 1): 0.015, (0, 1, 0): 0.105, (0, 0, 1): 0.005, (0, 0, 0): 0.655}
FEVER, COUGH, FLU = 0, 1, 2

def prob(event):                       # sum of the worlds where the event is true
    return sum(p for w, p in P.items() if event(w))

print("Total =", round(sum(P.values()), 3))
print("P(flu) =", round(prob(lambda w: w[FLU]), 3))
print("P(fever or cough) =", round(prob(lambda w: w[FEVER] or w[COUGH]), 3))
both = prob(lambda w: w[FLU] and w[FEVER])
print("P(flu | fever) =", round(both / prob(lambda w: w[FEVER]), 3))
a = [prob(lambda w: w[FLU] == v and w[FEVER] and w[COUGH]) for v in (1, 0)]
print("P(Flu | fever, cough) =", [round(x / sum(a), 3) for x in a])
```

**Output:**

```
Total = 1.0
P(flu) = 0.15
P(fever or cough) = 0.34
P(flu | fever) = 0.591
P(Flu | fever, cough) = [0.75, 0.25]
```

**Drawback:** for n Boolean variables the table has **2^{n}** entries, and it takes O(2^{n}) time to process it. For 10 variables there are 1024 entries, for 30 variables more than 10^{9}. So the full joint distribution is not a practical tool, but it is the theoretical foundation for better methods.

# 5.4 Independence

Two propositions a and b are **independent** (also marginal or absolute independence) if:

**P(a | b) = P(a)**, or **P(b | a) = P(b)**, or **P(a ∧ b) = P(a) P(b)**

The weather does not depend on a patient's flu: P(Fever, Cough, Flu, Weather) = P(Fever, Cough, Flu) P(Weather). A table with 2 × 2 × 2 × 4 = 32 entries is replaced by one table with 8 entries and one with 4 entries.

:::fig Independence splits a large table into smaller ones
type: draw
size: 460 97.6
poly 35 19.6 205 19.6 205 91.6 35 91.6 thin fill=white
poly 52 65.1 108 65.1 108 82.1 52 82.1 thin fill=blue
text 80 71.1 "Fever" center bold size=7
poly 132 65.1 188 65.1 188 82.1 132 82.1 thin fill=blue
text 160 71.1 "Cough" center bold size=7
poly 52 31.1 108 31.1 108 48.1 52 48.1 thin fill=blue
text 80 37.1 "Flu" center bold size=7
poly 132 31.1 188 31.1 188 48.1 132 48.1 thin fill=cream
text 160 37.1 "Weather" center bold size=7
text 120 7 "one table: 32 entries" center size=7
arrow 212 55.6 256 55.6 navy
text 234 61 "split" center italic size=6.8
poly 262 19.6 378 19.6 378 91.6 262 91.6 thin fill=white
poly 267 65.1 317 65.1 317 82.1 267 82.1 thin fill=blue
text 292 71.1 "Fever" center bold size=7
poly 323 65.1 373 65.1 373 82.1 323 82.1 thin fill=blue
text 348 71.1 "Cough" center bold size=7
poly 295 31.1 345 31.1 345 48.1 295 48.1 thin fill=blue
text 320 37.1 "Flu" center bold size=7
poly 395 19.6 455 19.6 455 91.6 395 91.6 thin fill=white
poly 400 47.1 450 47.1 450 64.1 400 64.1 thin fill=cream
text 425 53.1 "Weather" center bold size=7
text 320 7 "8 entries" center size=7
text 425 7 "4 entries" center size=7
text 386.5 53 "×" center bold size=9
:::

**Coin tosses:** the full joint distribution of n independent coin tosses has 2^{n} entries. With independence it is the product of **n** distributions with a single variable.

:::note Example 6 (independence)
(a) P(a) = 0.5, P(b) = 0.4, P(a ∧ b) = 0.2. Are a and b independent? (b) Are Fever and Flu independent in the table of section 5.3?
(a) P(a) P(b) = 0.5 × 0.4 = 0.2 = P(a ∧ b): **independent**.
(b) P(fever) P(flu) = 0.22 × 0.15 = 0.033, but P(fever ∧ flu) = 0.13: **not independent**.
:::

Complete independence is rare. Even in a small medical domain, dozens of variables are related.

# 5.5 Bayes' Rule and Its Use

From the product rule in its two forms, P(a ∧ b) = P(a | b) P(b) = P(b | a) P(a), we get **Bayes' rule**:

:::panel
**P(b | a) = P(a | b) P(b) / P(a)**

With background evidence e: P(Y | X, e) = P(X | Y, e) P(Y | e) / P(X | e)
:::

It is useful because we often perceive the **effect** of an unknown **cause** and want to find the cause:

**P(cause | effect) = P(effect | cause) P(cause) / P(effect)**

- **P(effect | cause)** is the **causal** direction. A doctor often knows it.
- **P(cause | effect)** is the **diagnostic** direction. It is needed for the diagnosis.

Causal knowledge is **more robust**. If there is a sudden epidemic of a disease, P(disease) goes up, and the diagnostic probability P(disease | symptom) changes also. The causal probability P(symptom | disease) is not affected, because it simply reflects the way the disease works.

:::note Example 7 (medical test)
A disease affects 1% of the people. A test is positive for 95% of the persons with the disease, and also for 4% of the healthy persons. A person tests positive. What is the probability that the person has the disease?
P(d) = 0.01, P(+ | d) = 0.95, P(+ | ¬d) = 0.04.
P(+) = 0.95 × 0.01 + 0.04 × 0.99 = 0.0095 + 0.0396 = 0.0491.
P(d | +) = 0.0095/0.0491 = **0.193**.
Only about 19%, although the test looks good. The disease is rare, so most of the positive results come from healthy persons.
:::

:::fig Example 7 with 10000 people
type: draw
size: 460 120
line 102 59.5 164 87.5 navy
line 102 59.5 164 31.5 navy
line 256 87.5 306 105.5 navy
line 256 87.5 306 75.5 navy
line 256 31.5 306 43.5 navy
line 256 31.5 306 15.5 navy
poly 10 46.5 102 46.5 102 72.5 10 72.5 thin fill=white
text 56 57 "10000 people" center bold size=7
poly 164 74.5 256 74.5 256 100.5 164 100.5 thin fill=pink
text 210 89.3 "100 with" center bold size=7
text 210 80.7 "the disease" center bold size=7
poly 164 18.5 256 18.5 256 44.5 164 44.5 thin fill=blue
text 210 29 "9900 healthy" center bold size=7
poly 307 97 393 97 393 114 307 114 thin fill=pink
text 350 103 "95 positive" center bold size=7
poly 307 69 393 69 393 86 307 86 thin fill=white
text 350 75 "5 negative" center bold size=7
poly 307 35 393 35 393 52 307 52 thin fill=pink
text 350 41 "396 positive" center bold size=7
poly 307 7 393 7 393 24 307 24 thin fill=white
text 350 13 "9504 negative" center bold size=7
text 126 78.9 "1%" center size=6.8
text 126 34.9 "99%" center size=6.8
text 277 100.9 "95%" center size=6.6
text 277 15.9 "96%" center size=6.6
text 277 40.9 "4%" center size=6.6
text 277 72.9 "5%" center size=6.6
text 402 60.9 "95/(95 + 396)" left bold size=6.8
text 402 50.9 "= 0.193" left bold size=6.8
:::

:::note Example 8 (three machines)
The machines M1, M2 and M3 make 50%, 30% and 20% of the bolts. Their defective rates are 2%, 3% and 5%. A bolt taken at random is defective. Find the probability that it came from each machine.
P(D) = 0.5 × 0.02 + 0.3 × 0.03 + 0.2 × 0.05 = 0.010 + 0.009 + 0.010 = **0.029**.
P(M1 | D) = 0.010/0.029 = **0.345**; P(M2 | D) = 0.009/0.029 = **0.310**; P(M3 | D) = 0.010/0.029 = **0.345**. The sum is 1.
:::

## 5.5.1 Combining evidence: conditional independence

What happens with two or more pieces of evidence? With n possible evidence variables there are 2^{n} combinations of observed values, for which we need conditional probabilities. We need a kind of independence.

Fever and Cough are not independent: a person with cough is more likely to have fever, because both may be caused by flu. But **given the cause**, they can be independent, because neither has a direct effect on the other.

**Conditional independence** of X and Y given Z: **P(X, Y | Z) = P(X | Z) P(Y | Z)**, or the same: **P(X | Y, Z) = P(X | Z)**

It allows probabilistic systems to **scale up**: for n symptoms that are all conditionally independent given the cause, the size of the representation grows as **O(n)** instead of O(2^{n}). Conditional independence is also much more common than absolute independence.

**Naive Bayes model:** a single cause directly influences a number of effects, all of which are conditionally independent, given the cause:

**P(Cause, Effect1, ..., Effectn) = P(Cause) Π P(Effecti | Cause)**

It is called "naive" because it is often used even when the effects are not really conditionally independent. In practice it often works surprisingly well, for example in **spam filters**.

:::fig Naive Bayes model: one cause and several effects
type: draw
size: 460 93
arrow 204 63 107.8 29.5 navy
arrow 221.4 63 189.6 29.5 navy
arrow 238.8 63 271.4 29.5 navy
arrow 256.2 63 353.1 29.5 navy
poly 136 18 135.7 19.4 134.8 20.8 133.3 22.2 131.2 23.5 128.6 24.7 125.5 25.8 121.9 26.7 118 27.5 113.8 28.2 109.3 28.6 104.7 28.9 100 29 95.3 28.9 90.7 28.6 86.2 28.2 82 27.5 78.1 26.7 74.5 25.8 71.4 24.7 68.8 23.5 66.7 22.2 65.2 20.8 64.3 19.4 64 18 64.3 16.6 65.2 15.2 66.7 13.8 68.8 12.5 71.4 11.3 74.5 10.2 78.1 9.3 82 8.5 86.2 7.8 90.7 7.4 95.3 7.1 100 7 104.7 7.1 109.3 7.4 113.8 7.8 118 8.5 121.9 9.3 125.5 10.2 128.6 11.3 131.2 12.5 133.3 13.8 134.8 15.2 135.7 16.6 thin fill=blue
text 100 15.5 "Fever" center bold size=7
poly 223 18 222.7 19.4 221.8 20.8 220.3 22.2 218.2 23.5 215.6 24.7 212.5 25.8 208.9 26.7 205 27.5 200.8 28.2 196.3 28.6 191.7 28.9 187 29 182.3 28.9 177.7 28.6 173.2 28.2 169 27.5 165.1 26.7 161.5 25.8 158.4 24.7 155.8 23.5 153.7 22.2 152.2 20.8 151.3 19.4 151 18 151.3 16.6 152.2 15.2 153.7 13.8 155.8 12.5 158.4 11.3 161.5 10.2 165.1 9.3 169 8.5 173.2 7.8 177.7 7.4 182.3 7.1 187 7 191.7 7.1 196.3 7.4 200.8 7.8 205 8.5 208.9 9.3 212.5 10.2 215.6 11.3 218.2 12.5 220.3 13.8 221.8 15.2 222.7 16.6 thin fill=blue
text 187 15.5 "Cough" center bold size=7
poly 310 18 309.7 19.4 308.8 20.8 307.3 22.2 305.2 23.5 302.6 24.7 299.5 25.8 295.9 26.7 292 27.5 287.8 28.2 283.3 28.6 278.7 28.9 274 29 269.3 28.9 264.7 28.6 260.2 28.2 256 27.5 252.1 26.7 248.5 25.8 245.4 24.7 242.8 23.5 240.7 22.2 239.2 20.8 238.3 19.4 238 18 238.3 16.6 239.2 15.2 240.7 13.8 242.8 12.5 245.4 11.3 248.5 10.2 252.1 9.3 256 8.5 260.2 7.8 264.7 7.4 269.3 7.1 274 7 278.7 7.1 283.3 7.4 287.8 7.8 292 8.5 295.9 9.3 299.5 10.2 302.6 11.3 305.2 12.5 307.3 13.8 308.8 15.2 309.7 16.6 thin fill=blue
text 274 15.5 "Headache" center bold size=7
poly 397 18 396.7 19.4 395.8 20.8 394.3 22.2 392.2 23.5 389.6 24.7 386.5 25.8 382.9 26.7 379 27.5 374.8 28.2 370.3 28.6 365.7 28.9 361 29 356.3 28.9 351.7 28.6 347.2 28.2 343 27.5 339.1 26.7 335.5 25.8 332.4 24.7 329.8 23.5 327.7 22.2 326.2 20.8 325.3 19.4 325 18 325.3 16.6 326.2 15.2 327.7 13.8 329.8 12.5 332.4 11.3 335.5 10.2 339.1 9.3 343 8.5 347.2 7.8 351.7 7.4 356.3 7.1 361 7 365.7 7.1 370.3 7.4 374.8 7.8 379 8.5 382.9 9.3 386.5 10.2 389.6 11.3 392.2 12.5 394.3 13.8 395.8 15.2 396.7 16.6 thin fill=blue
text 361 15.5 "Body pain" center bold size=7
poly 266 74 265.7 75.7 264.8 77.4 263.3 79 261.2 80.5 258.6 81.9 255.5 83.2 251.9 84.3 248 85.3 243.8 86 239.3 86.6 234.7 86.9 230 87 225.3 86.9 220.7 86.6 216.2 86 212 85.3 208.1 84.3 204.5 83.2 201.4 81.9 198.8 80.5 196.7 79 195.2 77.4 194.3 75.7 194 74 194.3 72.3 195.2 70.6 196.7 69 198.8 67.5 201.4 66.1 204.5 64.8 208.1 63.7 212 62.7 216.2 62 220.7 61.4 225.3 61.1 230 61 234.7 61.1 239.3 61.4 243.8 62 248 62.7 251.9 63.7 255.5 64.8 258.6 66.1 261.2 67.5 263.3 69 264.8 70.6 265.7 72.3 thin fill=pink
text 230 71.1 "Flu" center bold size=8
text 280 71.4 "cause" left italic size=7
text 410 15.4 "effects" left italic size=7
:::

:::note Example 9 (naive Bayes)
P(flu) = 0.1. P(fever | flu) = 0.9, P(fever | ¬flu) = 0.1, P(cough | flu) = 0.7, P(cough | ¬flu) = 0.2. A patient has fever and cough. Find the probability of flu.
flu: 0.1 × 0.9 × 0.7 = 0.063. ¬flu: 0.9 × 0.1 × 0.2 = 0.018.
P(flu | fever, cough) = 0.063/(0.063 + 0.018) = **0.778**.
:::

:::note Example 10 (two tests)
In Example 7 the person takes a second test, which is also positive. The two results are conditionally independent, given the health of the person. Find the new probability of the disease.
Disease: 0.01 × 0.95 × 0.95 = 0.009025. Healthy: 0.99 × 0.04 × 0.04 = 0.001584.
P(d | +, +) = 0.009025/(0.009025 + 0.001584) = **0.851**. A second positive test raises the probability from 0.19 to 0.85.
:::

# 5.6 The Wumpus World Revisited

A logical agent can be stuck: no square is **provably** safe, and it can only choose at random. A probabilistic agent can calculate **which square is the least dangerous**.

**Situation.** The agent has visited [1,1], [1,2] and [2,1]. There is a breeze in [1,2] and in [2,1], but not in [1,1]. Each of the three squares **[1,3], [2,2] and [3,1]** might contain a pit. Pure logical inference can say nothing about which one is safe.

:::fig Pit probabilities in the Wumpus world (p = 0.25)
type: draw
size: 460 150.6
text 120 7 "1" center size=6.8
text 96 30 "1" center size=6.8
poly 104 16.6 136 16.6 136 48.6 104 48.6 thin fill=green
text 120 30.2 "OK" center size=6.6
poly 104 48.6 136 48.6 136 80.6 104 80.6 thin fill=green
text 120 62.2 "breeze" center size=6.6
poly 104 80.6 136 80.6 136 112.6 104 112.6 thin fill=cream
text 120 94.2 "0.37" center bold size=6.6
poly 104 112.6 136 112.6 136 144.6 104 144.6 thin fill=grey
text 120 126.2 "other" center size=6.6
text 152 7 "2" center size=6.8
text 96 62 "2" center size=6.8
poly 136 16.6 168 16.6 168 48.6 136 48.6 thin fill=green
text 152 30.2 "breeze" center size=6.6
poly 136 48.6 168 48.6 168 80.6 136 80.6 thin fill=pink
text 152 62.2 "0.84" center bold size=6.6
poly 136 80.6 168 80.6 168 112.6 136 112.6 thin fill=grey
text 152 94.2 "other" center size=6.6
poly 136 112.6 168 112.6 168 144.6 136 144.6 thin fill=grey
text 152 126.2 "other" center size=6.6
text 184 7 "3" center size=6.8
text 96 94 "3" center size=6.8
poly 168 16.6 200 16.6 200 48.6 168 48.6 thin fill=cream
text 184 30.2 "0.37" center bold size=6.6
poly 168 48.6 200 48.6 200 80.6 168 80.6 thin fill=grey
text 184 62.2 "other" center size=6.6
poly 168 80.6 200 80.6 200 112.6 168 112.6 thin fill=grey
text 184 94.2 "other" center size=6.6
poly 168 112.6 200 112.6 200 144.6 168 144.6 thin fill=grey
text 184 126.2 "other" center size=6.6
text 216 7 "4" center size=6.8
text 96 126 "4" center size=6.8
poly 200 16.6 232 16.6 232 48.6 200 48.6 thin fill=grey
text 216 30.2 "other" center size=6.6
poly 200 48.6 232 48.6 232 80.6 200 80.6 thin fill=grey
text 216 62.2 "other" center size=6.6
poly 200 80.6 232 80.6 232 112.6 200 112.6 thin fill=grey
text 216 94.2 "other" center size=6.6
poly 200 112.6 232 112.6 232 144.6 200 144.6 thin fill=grey
text 216 126.2 "other" center size=6.6
poly 272 111.6 284 111.6 284 121.6 272 121.6 thin fill=green
text 290 114 "visited squares" left size=7
poly 272 93.6 284 93.6 284 103.6 272 103.6 thin fill=cream
text 290 96 "possible pit, less dangerous" left size=7
poly 272 75.6 284 75.6 284 85.6 272 85.6 thin fill=pink
text 290 78 "possible pit, very dangerous" left size=7
poly 272 57.6 284 57.6 284 67.6 272 67.6 thin fill=grey
text 290 60 "other unknown squares" left size=7
text 278 38 "numbers: probability of a pit" left italic size=7
:::

- **Variables:** P_{i,j} is true if [i,j] contains a pit. B_{i,j} is true if [i,j] is breezy.
- **Full joint distribution:** P(P_{1,1}, ..., P_{4,4}, B_{1,1}, B_{1,2}, B_{2,1}) = P(B's | P's) P(P's). The first factor is 1 if the breezes are adjacent to the pits, and 0 otherwise. The second factor is the prior probability of a pit configuration: each square contains a pit with the probability p, independent of the others. For n pits it is p^{n}(1 − p)^{16 − n}.
- **Evidence:** b = ¬b_{1,1} ∧ b_{1,2} ∧ b_{2,1} and known = ¬p_{1,1} ∧ ¬p_{1,2} ∧ ¬p_{2,1}.
- **Query:** P(P_{1,3} | known, b).

A direct summation over the 12 unknown squares needs 2^{12} = 4096 terms. The **key insight**: the observed breezes are **conditionally independent of the other variables**, given the known, the **frontier** and the query variables. The **frontier** squares are the ones adjacent to visited squares, here [2,2] and [3,1]. The remaining 10 unknown squares ("other") sum to 1 and disappear:

**P(P_{1,3} | known, b) = α' P(P_{1,3}) Σ P(b | known, P_{1,3}, frontier) P(frontier)**, the sum over the frontier

:::note Example 11 (which square is the safest?)
Each square contains a pit with the probability p = 0.25. Find the probability of a pit in [1,3], [3,1] and [2,2].
**[1,3] has a pit:** the breeze in [1,2] is explained. The breeze in [2,1] needs a pit in [2,2] or [3,1]. Three frontier models: both: 0.25 × 0.25 = 0.0625; only [2,2]: 0.25 × 0.75 = 0.1875; only [3,1]: 0.75 × 0.25 = 0.1875. Sum = 0.4375.
**[1,3] has no pit:** the breeze in [1,2] needs a pit in [2,2]. Two frontier models: 0.0625 + 0.1875 = 0.25.
P(P_{1,3} | known, b) = α' ⟨0.25 × 0.4375, 0.75 × 0.25⟩ = α' ⟨0.1094, 0.1875⟩ = **⟨0.37, 0.63⟩**.
By symmetry [3,1] also contains a pit with the probability **0.37**.
**[2,2]:** if it has a pit, both breezes are explained: 0.25 × 1 = 0.25. If not, both [1,3] and [3,1] must have pits: 0.75 × 0.0625 = 0.0469. P(P_{2,2} | known, b) = 0.25/0.2969 = **0.84**.
The agent should **avoid [2,2]** and go to [1,3] or [3,1].
:::

The logical agent did not know that [2,2] is much more dangerous. This shows that even a complicated problem can be formulated precisely in probability theory and solved with simple algorithms, if we use independence.

# 5.7 Expert Systems

An **expert system** is a program that solves problems which are normally solved by **human experts**. It needs a large amount of **domain-specific knowledge** and the methods to apply it. The system must also be able to communicate with its users: to **explain** its reasoning and to **acquire** new knowledge.

:::fig Architecture of an expert system
type: draw
size: 460 159
poly 87 7 397 7 397 153 87 153 thin fill=white
poly 103 60 177 60 177 100 103 100 thin fill=blue
text 140 81.7 "user" center bold size=7.2
text 140 73.1 "interface" center bold size=7.2
poly 193 113 303 113 303 135 193 135 thin fill=cream
text 248 121.4 "explanation facility" center bold size=7.2
poly 198 65 298 65 298 95 198 95 thin fill=pink
text 248 77.4 "inference engine" center bold size=7.2
poly 198 21 298 21 298 43 198 43 thin fill=cream
text 248 29.4 "working memory" center bold size=7.2
poly 312 60 392 60 392 100 312 100 thin fill=blue
text 352 81.7 "knowledge base" center bold size=7.2
text 352 73.1 "(rules, facts)" center bold size=7.2
poly 314 111 390 111 390 137 314 137 thin fill=cream
text 352 125.7 "knowledge" center bold size=7.2
text 352 117.1 "acquisition" center bold size=7.2
poly 9 67 59 67 59 93 9 93 thin fill=green
text 34 77.4 "user" center bold size=7.2
arrow 59.5 86 102 86 navy
arrow 102 74 59.5 74 navy
arrow 177.5 86 197 86 navy
arrow 197 74 177.5 74 navy
arrow 248 95.5 248 112 navy
arrow 242 64.5 242 43.5 navy
arrow 254 43.5 254 64.5 navy
arrow 311.5 80 298.5 80 navy
arrow 352 110.5 352 100.5 navy
pline 192.5 124 140 124 navy
arrow 140 124 140 100.5 navy
poly 412 114 456 114 456 134 412 134 thin fill=green
text 434 121.4 "expert" center bold size=7.2
arrow 411.5 124 390.5 124 navy
text 94 13.4 "expert system" left italic size=7
:::

**Main parts:**

- **Knowledge base:** the facts and rules of the domain.
- **Working memory (database):** the facts of the current case.
- **Inference engine:** applies the rules to the facts (forward or backward chaining).
- **Explanation facility:** answers "why" and "how" questions.
- **Knowledge acquisition facility:** helps the expert or the knowledge engineer to enter and correct rules.
- **User interface:** the dialogue with the user.

**Characteristics of a good problem domain:** the knowledge is narrow and well bounded; experts exist and agree; the task needs expertise and not only common sense; the solution takes an expert from minutes to a few hours; the benefit is high.

| Expert system | Domain |
|---|---|
| **DENDRAL** | Finds the structure of organic molecules |
| **MYCIN** | Diagnosis and treatment of blood infections |
| **PROSPECTOR** | Advice on mineral exploration |
| **XCON (R1)** | Configuration of computer systems |
| **INTERNIST** | Diagnosis in internal medicine |

# 5.8 Representing and Using Domain Knowledge

Expert systems are complex AI programs. The most widely used way of representing domain knowledge is a set of **production rules**, often coupled with a **frame system** that defines the objects that occur in the rules. The rules look like IF-THEN statements in a language close to English, but the internal form differs from system to system.

:::note Example 12 (rules in three styles)
**1. Diagnosis with certainty (as in MYCIN; the reasoning is backward from the goal).**
IF the engine does not start, AND the lights are dim, THEN there is suggestive evidence (0.8) that the battery is weak.
**2. Design (as in R1/XCON; the reasoning is forward).**
IF the most current active context is assigning a power supply, AND a cabinet has a free slot, AND a power supply of the right type is available, THEN put the power supply into the slot.
**3. Exploration (as in PROSPECTOR).**
IF there is mineral A in the rock, THEN (LS = 20, LN = 0.5) the zone is favourable. LS shows how much the belief rises if the evidence is present, and LN how much it falls if the evidence is absent.
:::

- **R1** uses rules with **no numeric certainty**: in its domain it is possible to say exactly what is to be done. It works **forward** from the order of the customer to a complete configuration.
- **MYCIN** reasons **backward** from the goal of finding the disease-causing organisms, and uses **certainty factors**.
- **PROSPECTOR** uses **Bayes-like** measures: LS (logical sufficiency) and LN (logical necessity).

## 5.8.1 Certainty factors

A **certainty factor CF** lies between **−1** (certainly false) and **+1** (certainly true). It is the difference of the measure of belief and the measure of disbelief: **CF = MB − MD**.

- **AND of premises:** CF(A ∧ B) = min(CF(A), CF(B)). **OR:** max.
- **Rule:** CF(conclusion) = CF(premises) × CF(rule), if CF(premises) is positive.

**Two rules with the same conclusion:**

| Case | Combined certainty factor |
|---|---|
| Both positive | CF1 + CF2 (1 − CF1) |
| Both negative | CF1 + CF2 (1 + CF1) |
| Different signs | (CF1 + CF2) divided by (1 − the smaller absolute value) |

:::note Example 13 (certainty factors)
(a) A rule has the CF 0.8 and two premises with the CFs 0.9 and 0.7. Find the CF of the conclusion. (b) Two rules support the same conclusion with 0.6 and 0.5. Combine them. A third rule gives 0.4. (c) Combine 0.8 and −0.3.
(a) min(0.9, 0.7) × 0.8 = 0.7 × 0.8 = **0.56**.
(b) 0.6 + 0.5 × 0.4 = **0.8**. Then 0.8 + 0.4 × 0.2 = **0.88**.
(c) (0.8 − 0.3)/(1 − 0.3) = 0.5/0.7 = **0.714**.
:::

# 5.9 Expert System Shells

At first each expert system was built from scratch, usually in Lisp. After several systems had been built, it became clear that they had a lot in common. They were constructed as a set of declarative representations (mostly rules) combined with an interpreter. It was possible to **separate the interpreter from the domain-specific knowledge** and so to create a system that could be used to construct new expert systems by adding new knowledge. Such interpreters are called **shells**.

**EMYCIN** (Empty MYCIN) was derived from MYCIN: MYCIN without its medical rules.

:::fig One shell can be used for many expert systems
type: draw
size: 460 117
poly 25 75 135 75 135 103 25 103 thin fill=blue
text 80 86.4 "MYCIN" center bold size=7.2
poly 34 15 126 15 126 39 34 39 thin fill=white
text 80 28.7 "remove the" center bold size=7.2
text 80 20.1 "medical rules" center bold size=7.2
poly 165 42 295 42 295 76 165 76 thin fill=cream
text 230 60.7 "EMYCIN: the shell" center bold size=7.2
text 230 52.1 "(interpreter, explanation)" center bold size=7.2
arrow 80 74.5 80 39.5 navy
pline 126.5 27 145 27 145 59 navy
arrow 145 59 164 59 navy
poly 338 83 450 83 450 111 338 111 thin fill=green
text 394 98.7 "+ rules for lungs:" center bold size=7.2
text 394 90.1 "PUFF" center bold size=7.2
arrow 296 68.5 337 97 navy
poly 338 45 450 45 450 73 338 73 thin fill=green
text 394 60.7 "+ rules for structures:" center bold size=7.2
text 394 52.1 "SACON" center bold size=7.2
arrow 296 59 337 59 navy
poly 338 7 450 7 450 35 338 35 thin fill=green
text 394 18.4 "+ your own rules" center bold size=7.2
arrow 296 49.5 337 21 navy
:::

- A shell offers much more flexibility in representing knowledge than MYCIN: rules, frames, truth maintenance systems and other reasoning mechanisms.
- The first shells were **stand-alone**. Real applications need **integration** with databases, with other programs and with existing systems, so shells must have an easy **interface** to other software.
- Examples: EMYCIN, OPS5, CLIPS, JESS, KEE.

| Point | Expert system | Shell |
|---|---|---|
| Knowledge base | Filled with domain knowledge | Empty |
| Inference engine | Included | Included |
| Use | Solves problems of one domain | Builds many expert systems |
| Example | MYCIN | EMYCIN |

# 5.10 Explanation

For an expert system to be useful, people must be able to **interact with it easily**. It must be able to:

1. **Explain its reasoning.** In many domains people will not accept the results unless they have been convinced of the accuracy of the reasoning process. This is particularly true in medicine: the doctor must accept final responsibility for a diagnosis.
2. **Acquire new knowledge** and modify old knowledge (section 5.11).

**TEIRESIAS** was the first program to support explanation and knowledge acquisition. It served as a **front end** for MYCIN. The user can ask two kinds of questions:

- **WHY** (why do you need this information?): the program shows the rule that it is trying to apply at the moment, and which goal it serves. It goes **up** the goal tree.
- **HOW** (how did you reach this conclusion?): the program shows the rules that led to the conclusion. It goes **down** the goal tree.

:::fig WHY goes up the goal tree, HOW goes down
type: draw
size: 460 126
arrow 230 100 230 73.5 navy
arrow 214 52 140 27.5 navy
arrow 246 52 320 27.5 navy
poly 165 101 295 101 295 120 165 120 thin fill=pink
text 230 108 "charge the battery" center bold size=7
poly 165 53 295 53 295 72 165 72 thin fill=blue
text 230 60 "battery is weak" center bold size=7
poly 65 7 195 7 195 26 65 26 thin fill=green
text 130 14 "engine does not start" center bold size=7
poly 265 7 395 7 395 26 265 26 thin fill=green
text 330 14 "lights are dim" center bold size=7
text 236 83.9 "R3" left bold size=7
text 230 35.9 "R1" center bold size=7
arrow 62 24.5 62 108.5 red
text 56 63.9 "WHY" right bold size=7.6
arrow 400 108.5 400 24.5 red
text 406 63.9 "HOW" left bold size=7.6
:::

:::note Example 14 (dialogue with explanation)
**System:** Are the lights dim?
**User:** WHY
**System:** It is important to find out if the battery is weak. The engine does not start (already known). IF the lights are also dim, THEN there is evidence (0.8) that the battery is weak [Rule R1].
**User:** Yes (0.9)
**System:** Charge the battery (0.65).
**User:** HOW
**System:** Rule R3 was used: the battery is weak (0.72). This was found with Rule R1 from the engine (1.0) and the lights (0.9).
:::

Two assumptions lie behind this technique: the rules are written at a level that the user understands, and a trace of the rules is a sufficient explanation. When these are not enough, the system needs deeper knowledge, for example **why the rule is true** and what **strategy** the program follows.

**Python program: a small expert system with certainty factors and a HOW explanation**

```
rules = {"R1": (["engine does not start", "lights are dim"], "battery is weak", 0.8),
         "R2": (["engine does not start", "lights are bright", "fuel gauge is at zero"],
                "tank is empty", 0.9),
         "R3": (["battery is weak"], "charge the battery", 0.9),
         "R4": (["tank is empty"], "fill the tank", 1.0)}
facts = {"engine does not start": 1.0, "lights are dim": 0.9}
why = {}                                        # how each conclusion was reached

def prove(goal):                                # backward chaining, returns the CF
    if goal in facts: return facts[goal]
    for name, (premises, conclusion, cf) in rules.items():
        if conclusion == goal:
            values = [prove(p) for p in premises]
            if min(values) > 0.2:
                facts[goal] = round(min(values) * cf, 3)
                why[goal] = (name, premises)
                return facts[goal]
    return 0

def how(goal, depth=0):                         # the explanation facility
    pad = "   " * depth
    if goal in why:
        name, premises = why[goal]
        print(pad + goal, "( CF", facts[goal], ") by rule", name, "because")
        for p in premises: how(p, depth + 1)
    else: print(pad + goal, "( CF", facts[goal], ") was told by the user")

for advice in ("charge the battery", "fill the tank"):
    print("Advice:", advice, "- CF =", prove(advice))
how("charge the battery")
```

**Output:**

```
Advice: charge the battery - CF = 0.648
Advice: fill the tank - CF = 0
charge the battery ( CF 0.648 ) by rule R3 because
   battery is weak ( CF 0.72 ) by rule R1 because
      engine does not start ( CF 1.0 ) was told by the user
      lights are dim ( CF 0.9 ) was told by the user
```

# 5.11 Knowledge Acquisition

How are expert systems built? Typically a **knowledge engineer** interviews a **domain expert** to find out the expert knowledge, which is then translated into rules. After the initial system is built, it must be **iteratively refined** until it reaches the performance of an expert. This process is **expensive and time-consuming**, so it is called the **knowledge acquisition bottleneck**.

:::fig Knowledge acquisition is repeated until the system works like an expert
type: draw
size: 460 75.4
poly 10 38 90 38 90 68 10 68 thin fill=green
text 50 54.7 "domain" center bold size=7.2
text 50 46.1 "expert" center bold size=7.2
poly 130 38 210 38 210 68 130 68 thin fill=cream
text 170 54.7 "knowledge" center bold size=7.2
text 170 46.1 "engineer" center bold size=7.2
poly 250 38 330 38 330 68 250 68 thin fill=blue
text 290 54.7 "knowledge" center bold size=7.2
text 290 46.1 "base" center bold size=7.2
poly 370 38 450 38 450 68 370 68 thin fill=pink
text 410 54.7 "test with" center bold size=7.2
text 410 46.1 "cases" center bold size=7.2
arrow 90.5 58 129.5 58 navy
arrow 129.5 48 90.5 48 navy
text 110 63.4 "answers" center size=6.4
text 110 36.4 "questions" center size=6.4
arrow 210.5 53 249.5 53 navy
text 230 58.4 "rules" center size=6.4
arrow 330.5 53 369.5 53 navy
pline 410 37.5 410 7 170 7 navy
arrow 170 7 170 37.5 navy
text 290 11.4 "errors: refine the rules" center italic size=6.8
:::

**Programs that interact with experts** to extract knowledge support these activities:

- entering knowledge;
- maintaining the **consistency** of the knowledge base;
- ensuring the **completeness** of the knowledge base.

They are most useful when they are restricted to a particular problem-solving paradigm:

- **MOLE** is a system for **heuristic classification** problems, such as diagnosis. It uses the **cover-and-differentiate** method: (1) generate candidate explanations that **cover** the symptoms; (2) **differentiate** among them. MOLE interviews the expert: it asks for the symptoms, for the explanations of each symptom, and for the knowledge that separates one explanation from another. Then it uses test cases to refine the knowledge base.
- **SALT** is a system for **design** tasks. It uses the **propose-and-revise** method: build a design piece by piece, check the constraints, and revise when a constraint is violated. SALT builds a **dependency network** and asks the expert for procedures, constraints and fixes. It has been used to design elevators.
- **META-DENDRAL** was the first program to **learn rules automatically** for an expert system. It built rules for mass spectrometry from training examples, by first proposing general rules and then refining them.

:::note Example 15 (cover and differentiate)
A car has the symptoms "the engine does not start" and "the lights are bright". Use the method of MOLE.
**Cover:** "does not start" can be explained by a weak battery, an empty tank or a faulty starter.
**Differentiate:** bright lights speak against a weak battery. The fuel gauge separates the other two: if it is at zero, the tank is empty; if not, the starter is faulty. The system asks the user for the fuel gauge.
:::

**Other ways to acquire knowledge:** learning from examples (decision trees), statistical learning from large data sets, and extraction from text.

| Advantages of expert systems | Limitations |
|---|---|
| The knowledge is permanent and can be copied | Work only in a narrow domain; **brittle** outside it |
| Consistent answers, available at all times | Lack of common sense and of self-knowledge |
| Explain their reasoning | Knowledge acquisition is slow and costly |
| Useful for training and in dangerous places | Difficult to validate and to keep up to date |

# 5.12 Programs from the Practical List

**(a) Tic-tac-toe with the minimax strategy.** X tries to reach the value +1 (X wins), O tries to reach −1 (O wins). The program plays both sides perfectly from a given position. The squares are numbered 1 to 9.

```
from functools import lru_cache
LINES = [(0,1,2), (3,4,5), (6,7,8), (0,3,6), (1,4,7), (2,5,8), (0,4,8), (2,4,6)]

def winner(b):
    for i, j, k in LINES:
        if b[i] != "." and b[i] == b[j] == b[k]: return b[i]

@lru_cache(None)
def minimax(b, player):                    # +1: X wins, -1: O wins, 0: draw
    w = winner(b)
    if w: return (1 if w == "X" else -1), None
    if "." not in b: return 0, None
    other = "O" if player == "X" else "X"
    results = [(minimax(b[:i] + player + b[i+1:], other)[0], i)
               for i in range(9) if b[i] == "."]
    best = max if player == "X" else min
    value = best(v for v, _ in results)
    return value, next(i for v, i in results if v == value)

b, player = "X...O...X", "O"
while not winner(b) and "." in b:
    value, move = minimax(b, player)
    b = b[:move] + player + b[move+1:]
    print(player, "plays square", move + 1, ":", b[:3], b[3:6], b[6:], " value", value)
    player = "O" if player == "X" else "X"
print("Winner:", winner(b) or "none (draw)")
print("Value of the empty board:", minimax("." * 9, "X")[0])
```

**Output:**

```
O plays square 2 : XO. .O. ..X  value 0
X plays square 8 : XO. .O. .XX  value 0
O plays square 7 : XO. .O. OXX  value 0
X plays square 3 : XOX .O. OXX  value 0
O plays square 6 : XOX .OO OXX  value 0
X plays square 4 : XOX XOO OXX  value 0
Winner: none (draw)
Value of the empty board: 0
```

With perfect play by both players tic-tac-toe is always a draw, so the value of the empty board is 0.

**(b) A small bot that answers questions typed in a box.** It counts the keywords that the question shares with each stored answer.

```
import re
answers = {("hi", "hello"): "Hello! Ask me about search, agents or logic.",
           ("bfs", "breadth"): "BFS expands the shallowest node first and uses a FIFO queue.",
           ("dfs", "depth"): "DFS expands the deepest node first and uses a stack.",
           ("astar", "heuristic"): "A* expands the node with the lowest f(n) = g(n) + h(n).",
           ("agent", "peas"): "An agent perceives with sensors and acts with actuators."}

def reply(text):
    words = set(re.findall(r"[a-z]+", text.lower()))
    score, best = max((len(words & set(k)), a) for k, a in answers.items())
    return best if score else "Sorry, I do not know that yet."

for question in ("Hello", "What is the breadth first search?",
                 "Which heuristic value is used?", "Who won the match?"):
    print("You:", question)
    print("Bot:", reply(question))
```

**Output:**

```
You: Hello
Bot: Hello! Ask me about search, agents or logic.
You: What is the breadth first search?
Bot: BFS expands the shallowest node first and uses a FIFO queue.
You: Which heuristic value is used?
Bot: A* expands the node with the lowest f(n) = g(n) + h(n).
You: Who won the match?
Bot: Sorry, I do not know that yet.
```

# 5.13 Practice (with answers)

:::panel
1. **Give the three reasons why logic fails in uncertain domains.** Laziness, theoretical ignorance, practical ignorance.
2. **What is decision theory?** Probability theory + utility theory.
3. **P(a) = 0.5, P(b) = 0.4, P(a ∧ b) = 0.1. Find P(a ∨ b) and P(a | b).** 0.8; 0.1/0.4 = 0.25.
4. **How many entries has the full joint distribution of 5 Boolean variables?** 2^{5} = 32.
5. **Normalize α ⟨0.06, 0.02⟩.** ⟨0.75, 0.25⟩.
6. **State Bayes' rule.** P(b | a) = P(a | b) P(b)/P(a).
7. **P(s | d) = 0.8, P(d) = 0.05, P(s) = 0.2. Find P(d | s).** 0.8 × 0.05/0.2 = 0.2.
8. **What is an expert system shell?** An expert system without domain knowledge, such as EMYCIN.
9. **Combine the certainty factors 0.5 and 0.4.** 0.5 + 0.4 × 0.5 = 0.7.
10. **Which question does a user ask to see how a conclusion was reached?** HOW.
:::

# Quick Revision

:::panel
- Uncertainty: laziness, theoretical ignorance, practical ignorance.
- MEU: choose the action with the highest expected utility.
- P(a | b) = P(a ∧ b)/P(b); P(a ∨ b) = P(a) + P(b) − P(a ∧ b).
- Full joint distribution: marginalize, condition, normalize; 2^{n} entries.
- Independence: P(a ∧ b) = P(a) P(b). Conditional independence: given the cause.
- Bayes: P(cause | effect) = P(effect | cause) P(cause)/P(effect).
- Naive Bayes: P(Cause) Π P(Effecti | Cause).
- Wumpus: the probability shows the safest square.
- Expert system: knowledge base, working memory, inference engine, explanation, acquisition, interface.
- CF: min for AND, × for a rule, CF1 + CF2(1 − CF1) to combine.
- Shell = expert system − knowledge. WHY goes up, HOW goes down.
- MOLE: cover-and-differentiate. SALT: propose-and-revise.
:::

# 5.14 Important Exam Questions

:::panel
1. Explain acting under uncertainty. Why does logic fail in medical diagnosis?
2. Explain rational decisions and the decision-theoretic agent.
3. Explain prior probability, conditional probability, random variables and probability distributions.
4. State the axioms of probability. Why should an agent obey them?
5. Explain inference using full joint distributions with an example.
6. Explain independence and conditional independence with examples.
7. State and prove Bayes' rule. Solve a problem on medical diagnosis.
8. Explain the naive Bayes model with an example.
9. Explain how probability is used in the Wumpus world.
10. What is an expert system? Explain its architecture with a diagram.
11. How is domain knowledge represented and used in expert systems? Explain certainty factors.
12. Explain expert system shells.
13. Explain explanation and knowledge acquisition in expert systems.
:::
