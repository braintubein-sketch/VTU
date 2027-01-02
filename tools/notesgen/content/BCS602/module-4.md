---
code: BCS602
subject: Machine Learning
scheme: VTU 2022 Scheme
module: 4
title: Bayesian Learning and Artificial Neural Networks
syllabus: Bayesian Learning: Introduction to Probability-based Learning, Fundamentals of Bayes Theorem, Classification Using Bayes Model, Naïve Bayes Algorithm for Continuous Attributes. Artificial Neural Networks: Introduction, Biological Neurons, Artificial Neurons, Perceptron and Learning Theory, Types of Artificial Neural Networks, Popular Applications of Artificial Neural Networks, Advantages and Disadvantages of ANN, Challenges of ANN. (Textbook: S. Sridhar and M. Vijayalakshmi, Machine Learning, Oxford University Press, chapter 8 (8.1 to 8.4) and chapter 10 (10.1 to 10.5, 10.9 to 10.11)) 
---

# 4.1 Introduction to Probability-based Learning

**Bayesian learning** uses **probabilities** to make decisions. It combines **prior knowledge** (what we believed before) with the **observed data**. It does not only give a class, it also says how sure the answer is.

- **Probabilistic model:** the result is a probability distribution. The same input can lead to different outputs with certain probabilities. Uncertainty is part of the model.
- **Deterministic model:** the same input always gives exactly the same output, without any randomness.

**Good sides of Bayesian learning:** every training example changes the probability a little, so one wrong example does not destroy a hypothesis. Prior knowledge can be used. Predictions come with a probability. **Weak sides:** many probabilities must be known or estimated, and the exact calculation can be expensive.

# 4.2 Fundamentals of Bayes Theorem

**Three basic probabilities:**

- **Prior probability P(h):** the probability of the hypothesis h **before** we see any data. Example: 1% of all people have a certain disease.
- **Likelihood P(E | h):** the probability of the evidence E **if h is true**. Example: 95% of the ill people have a positive test.
- **Posterior probability P(h | E):** the probability of h **after** we have seen the evidence. Example: how probable is the disease if the test is positive?

**Bayes theorem:**

$$ **P(h | E) = ⟦frac P(E | h) · P(h) // P(E)⟧        posterior = ⟦frac likelihood · prior // evidence⟧**

**Derivation.** P(h and E) can be written in two ways: P(E | h) · P(h) = P(h | E) · P(E). Divide by P(E).

**P(E)** is the total probability of the evidence: P(E) = Σ P(E | h_{i}) · P(h_{i}) over all hypotheses.

:::fig Bayes theorem in words
type: draw
size: 450 90
poly 14 47 118 47 118 81 14 81 thin fill=blue
text 66 65.6 "Prior P(h)" center bold size=7.4
text 66 57 "before the data" center bold size=7.4
text 128 61.4 "x" center bold size=9
poly 140 47 252 47 252 81 140 81 thin fill=cream
text 196 65.6 "Likelihood P(E | h)" center bold size=7.4
text 196 57 "fits the data?" center bold size=7.4
text 266 61.4 ":" center bold size=10
poly 277 47 347 47 347 81 277 81 thin fill=grey
text 312 65.6 "Evidence" center bold size=7.4
text 312 57 "P(E)" center bold size=7.4
arrow 196 46 196 30 navy
poly 111 8 281 8 281 28 111 28 thin fill=green
text 196 15.3 "Posterior P(h | E): after the data" center bold size=7.6
:::

**MAP hypothesis (maximum a posteriori).** The most probable hypothesis after seeing the data. P(E) is the same for all hypotheses, so it can be left out:

$$ **h_{MAP} = arg max P(h | E) = arg max P(E | h) · P(h)**

**ML hypothesis (maximum likelihood).** If all hypotheses have the same prior, only the likelihood counts:

$$ **h_{ML} = arg max P(E | h)**

:::note Example 1 (Bayes theorem, MAP and ML)
**Question.** 1% of the people have a disease. The test is positive for 95% of the ill people and for 4% of the healthy people. A person has a positive test. Find the probability of the disease, h_{MAP} and h_{ML}.

**Solution.** P(ill) = 0.01, P(healthy) = 0.99, P(+ | ill) = 0.95, P(+ | healthy) = 0.04.

- P(+ | ill) · P(ill) = 0.95 · 0.01 = 0.0095
- P(+ | healthy) · P(healthy) = 0.04 · 0.99 = 0.0396
- P(+) = 0.0095 + 0.0396 = 0.0491

P(ill | +) = 0.0095/0.0491 = **0.193**, P(healthy | +) = **0.807**.

**h_{MAP} = healthy**, because 0.0396 > 0.0095. **h_{ML} = ill**, because 0.95 > 0.04. The two answers are different, because the disease is rare: the prior is important.
:::

# 4.3 Classification Using the Bayes Model

## 4.3.1 Naïve Bayes algorithm

An object has the attributes x₁, x₂, …, x_{n}. We want the most probable class c. The full likelihood P(x₁, x₂, …, x_{n} | c) needs a huge number of examples. The **naïve** assumption makes it easy: **inside a class the attributes are independent of each other**. Then

$$ **c_{NB} = arg max P(c) · P(x_{1} | c) · P(x_{2} | c) · … · P(x_{n} | c)**

The assumption is often not true, but the classification is usually still good, because only the **largest** value matters.

**Algorithm:**

1. Calculate the prior P(c) of each class.
2. Make a **frequency table** and a **likelihood table** for each attribute.
3. For a new object multiply the prior and the likelihoods for each class.
4. Take the class with the largest product (MAP). Divide by the sum to get probabilities.

:::fig The independence assumption of naïve Bayes
type: draw
size: 450 114
circle 225 92 17 fill=cream
text 225 89.4 "class c" center bold size=7.4
circle 85 26 14 fill=blue
text 85 23.4 "x_{1}" center bold size=7.6
arrow 206.8 76 94.8 41 navy
circle 175 26 14 fill=blue
text 175 23.4 "x_{2}" center bold size=7.6
arrow 218.5 76 178.5 41 navy
circle 265 26 14 fill=blue
text 265 23.4 "x_{3}" center bold size=7.6
arrow 230.2 76 262.2 41 navy
circle 365 26 14 fill=blue
text 365 23.4 "x_{n}" center bold size=7.6
arrow 243.2 76 355.2 41 navy
text 315 23.4 ". . ." center bold size=9
text 300 97.4 "The attributes depend only on the class," left size=7
text 300 86.4 "not on each other." left size=7
:::

:::note Example 2 (Naïve Bayes with categorical attributes)
**Question.** Use the job offer data of Module 3 (10 students). Predict the result for a student with CGPA ≥ 9, Interactive = Yes, Practical knowledge = Average, Communication = Good.

**Solution.** Priors: P(Yes) = 7/10, P(No) = 3/10. Likelihood table:

| Attribute | Value | Yes (7) | No (3) |
|---|---|---|---|
| **CGPA** | ≥ 9 | **3/7** | **1/3** |
| | ≥ 8 | 4/7 | 0/3 |
| | < 8 | 0/7 | 2/3 |
| **Interactive** | Yes | **5/7** | **1/3** |
| | No | 2/7 | 2/3 |
| **Practical** | Very good | 2/7 | 0/3 |
| | Good | 4/7 | 1/3 |
| | Average | **1/7** | **2/3** |
| **Communication** | Good | **4/7** | **1/3** |
| | Moderate | 3/7 | 0/3 |
| | Poor | 0/7 | 2/3 |

- Yes: 7/10 · 3/7 · 5/7 · 1/7 · 4/7 = **0.01749**
- No: 3/10 · 1/3 · 1/3 · 2/3 · 1/3 = **0.00741**

The product for Yes is larger. **Prediction: job offer = Yes.** Probability: 0.01749/(0.01749 + 0.00741) = **70%**.
:::

**The zero probability problem.** In the table P(≥ 8 | No) = 0/3 = 0. One zero makes the whole product zero, although this case may only be missing in our small data set. **Laplace correction (smoothing):** add 1 to every count.

$$ **P(x | c) = ⟦frac count(x and c) + 1 // count(c) + number of values of the attribute⟧**

Example: P(≥ 8 | No) = (0 + 1)/(3 + 3) = **1/6**. P(≥ 9 | No) = (1 + 1)/(3 + 3) = 2/6.

## 4.3.2 Brute force Bayes algorithm

1. For **each** hypothesis h of the space calculate the posterior P(h | T) = P(T | h) · P(h)/P(T) for the training data T.
2. Output the hypothesis with the largest posterior, h_{MAP}.

It is simple and exact, but possible only for a small hypothesis space. If all hypotheses are equally probable before and the data have no errors, every **consistent** hypothesis is a MAP hypothesis with the probability 1/(size of the version space).

## 4.3.3 Bayes optimal classifier

The MAP hypothesis is the best single hypothesis. But the best **classification** uses **all** hypotheses, weighted with their posterior probabilities:

$$ **c = arg max Σ P(c | h_{i}) · P(h_{i} | T)**

No other method with the same information is better on average. It is expensive if there are many hypotheses.

:::note Example 3 (Bayes optimal classifier)
**Question.** Three hypotheses have the posterior probabilities 0.4, 0.3 and 0.3. For a new object h₁ says "yes", h₂ and h₃ say "no". What is the answer of h_{MAP} and of the Bayes optimal classifier?

**Solution.** h_{MAP} = h₁, so it says **yes**. Optimal: P(yes) = 0.4, P(no) = 0.3 + 0.3 = 0.6. So the optimal answer is **no**.
:::

## 4.3.4 Gibbs algorithm

A cheap replacement for the Bayes optimal classifier: choose **one** hypothesis at random, with the posterior probabilities as chances, and use it for the new object. On average, and with correct priors, its error is at most **twice** the error of the Bayes optimal classifier.

# 4.4 Naïve Bayes Algorithm for Continuous Attributes

An attribute such as CGPA = 8.5 may not occur in the training data at all. Two solutions:

1. **Discretisation:** make classes such as "≥ 9", "≥ 8", "< 8" and use the normal algorithm.
2. **Gaussian naïve Bayes:** assume that the values of each class follow a **normal distribution**. Estimate the mean μ and the standard deviation σ of each class and use the density instead of the likelihood:

$$ **P(x | c) = ⟦frac 1 // σ_{c}√(2π)⟧ exp( −⟦frac (x − μ_{c})² // 2σ_{c}²⟧ )**

:::fig Normal densities of the two classes at CGPA = 8.5
type: draw
size: 450 112
line 40 28 376 28 navy
line 40 26 40 30 navy
text 40 15.4 "5" center size=6.6
line 88 26 88 30 navy
text 88 15.4 "6" center size=6.6
line 136 26 136 30 navy
text 136 15.4 "7" center size=6.6
line 184 26 184 30 navy
text 184 15.4 "8" center size=6.6
line 232 26 232 30 navy
text 232 15.4 "9" center size=6.6
line 280 26 280 30 navy
text 280 15.4 "10" center size=6.6
line 328 26 328 30 navy
text 328 15.4 "11" center size=6.6
line 376 26 376 30 navy
text 376 15.4 "12" center size=6.6
pline 131.2 28.3 133.6 28.4 135.9 28.6 138.3 28.8 140.7 29.0 143.0 29.2 145.4 29.6 147.8 30.0 150.2 30.5 152.5 31.1 154.9 31.8 157.3 32.7 159.6 33.7 162.0 34.9 164.4 36.3 166.7 37.8 169.1 39.6 171.5 41.7 173.9 43.9 176.2 46.5 178.6 49.2 181.0 52.2 183.3 55.4 185.7 58.8 188.1 62.4 190.4 66.1 192.8 69.9 195.2 73.8 197.5 77.7 199.9 81.5 202.3 85.2 204.7 88.7 207.0 92.0 209.4 94.9 211.8 97.5 214.1 99.7 216.5 101.4 218.9 102.6 221.2 103.3 223.6 103.5 226.0 103.1 228.4 102.1 230.7 100.7 233.1 98.8 235.5 96.4 237.8 93.6 240.2 90.5 242.6 87.1 244.9 83.5 247.3 79.8 249.7 75.9 252.1 72.0 254.4 68.2 256.8 64.4 259.2 60.7 261.5 57.2 263.9 53.9 266.3 50.8 268.6 47.9 271.0 45.3 273.4 42.9 275.7 40.7 278.1 38.8 280.5 37.1 282.9 35.6 285.2 34.3 287.6 33.2 290.0 32.3 292.3 31.5 294.7 30.8 297.1 30.2 299.4 29.8 301.8 29.4 304.2 29.1 306.6 28.9 308.9 28.7 311.3 28.5 313.7 28.4 316.0 28.3 318.4 28.2 green
pline 40.0 28.4 43.9 28.5 47.8 28.6 51.7 28.7 55.6 28.9 59.4 29.1 63.3 29.4 67.2 29.7 71.1 30.1 75.0 30.6 78.9 31.1 82.8 31.7 86.7 32.4 90.6 33.2 94.4 34.2 98.3 35.2 102.2 36.3 106.1 37.6 110.0 39.0 113.9 40.5 117.8 42.2 121.7 43.9 125.5 45.8 129.4 47.7 133.3 49.8 137.2 51.8 141.1 53.9 145.0 56.0 148.9 58.1 152.8 60.1 156.7 62.1 160.5 63.9 164.4 65.6 168.3 67.1 172.2 68.4 176.1 69.5 180.0 70.4 183.9 71.0 187.8 71.3 191.7 71.4 195.5 71.1 199.4 70.6 203.3 69.9 207.2 68.9 211.1 67.6 215.0 66.2 218.9 64.5 222.8 62.7 226.7 60.8 230.5 58.8 234.4 56.7 238.3 54.6 242.2 52.5 246.1 50.5 250.0 48.4 253.9 46.5 257.8 44.6 261.7 42.8 265.5 41.1 269.4 39.5 273.3 38.1 277.2 36.8 281.1 35.6 285.0 34.5 288.9 33.5 292.8 32.7 296.6 32.0 300.5 31.3 304.4 30.8 308.3 30.3 312.2 29.9 316.1 29.5 320.0 29.2 323.9 29.0 327.8 28.8 331.6 28.6 335.5 28.5 339.4 28.4 343.3 28.3 347.2 28.2 red
line 208 28 208 93.2 dash
circle 208 93.2 2.6 thin fill=blue
circle 208 68.6 2.6 thin fill=blue
text 202 93.6 "0.593" right bold size=7
text 213 48 "0.369" left bold size=7
text 256 81.4 "class Yes" left bold size=7.4
text 131.2 51.4 "class No" right bold size=7.4
text 208 6.4 "8.5" center bold size=6.8
text 396 25.4 "CGPA" left size=7.2
:::

**Other forms:** **Bernoulli** naïve Bayes for yes/no attributes (word occurs or not), **multinomial** naïve Bayes for counts (how often a word occurs in a text).

:::note Example 4 (Gaussian naïve Bayes)
**Question.** Predict the job offer for a student with CGPA = 8.5 and Interactive = Yes.

| No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **CGPA** | 9.5 | 8.2 | 9.3 | 7.6 | 8.4 | 9.1 | 7.5 | 9.6 | 8.6 | 8.3 |
| **Interactive** | Yes | No | No | No | Yes | Yes | Yes | No | Yes | Yes |
| **Job offer** | Yes | Yes | No | No | Yes | Yes | No | Yes | Yes | Yes |

**Solution.** **Priors:** P(Yes) = 7/10, P(No) = 3/10.

**CGPA, class Yes:** 9.5, 8.2, 8.4, 9.1, 9.6, 8.6, 8.3. Mean = 61.7/7 = **8.814**. Sum of squared deviations = 2.0286, σ = √(2.0286/6) = **0.581**.

**CGPA, class No:** 9.3, 7.6, 7.5. Mean = 24.4/3 = **8.133**. Sum of squared deviations = 2.0467, σ = √(2.0467/2) = **1.012**.

**Densities for 8.5:**

- Yes: 1/(0.581 · 2.507) · exp(−(8.5 − 8.814)²/(2 · 0.338)) = 0.686 · 0.864 = **0.593**
- No: 1/(1.012 · 2.507) · exp(−(8.5 − 8.133)²/(2 · 1.023)) = 0.394 · 0.936 = **0.369**

**Interactive = Yes:** P(Yes | Yes) = 5/7, P(Yes | No) = 1/3.

**Products:** Yes: 0.7 · 0.593 · 5/7 = **0.296**. No: 0.3 · 0.369 · 1/3 = **0.037**.

**Prediction: job offer = Yes**, with the probability 0.296/(0.296 + 0.037) = **89%**. (If σ is calculated with N instead of N − 1, the numbers change a little, but the class is the same.)
:::

| Advantages of naïve Bayes | Disadvantages |
|---|---|
| Very fast; one pass through the data | Attributes are assumed to be independent |
| Works with little training data | Zero probabilities need smoothing |
| Good for texts (spam filter) | The probabilities themselves are often not exact |

# 4.5 Artificial Neural Networks: Introduction

An **artificial neural network (ANN)** is a computing system that copies, in a very simple way, how the brain works. It consists of many simple units (**neurons**) that are joined by **weighted connections**. It **learns** by changing the weights.

# 4.6 Biological Neurons

The human brain has about 86 billion neurons. Each one is connected to thousands of others.

:::fig A biological neuron
type: draw
size: 450 126
circle 120 62 26 fill=cream
circle 120 62 8 fill=pink
text 120 77.4 "soma" center bold size=7
text 120 41.4 "nucleus" center size=6.6
line 98 77 62 100 navy
line 62 100 44 109 navy
line 62 100 44 93 navy
line 94 62 50 62 navy
line 50 62 32 71 navy
line 50 62 32 55 navy
line 98 47 62 24 navy
line 62 24 44 33 navy
line 62 24 44 17 navy
text 40 116.4 "dendrites (input)" center bold size=7.2
line 146 62 300 62 navy
poly 164 57.5 188 57.5 188 66.5 164 66.5 thin fill=blue
poly 198 57.5 222 57.5 222 66.5 198 66.5 thin fill=blue
poly 232 57.5 256 57.5 256 66.5 232 66.5 thin fill=blue
poly 266 57.5 290 57.5 290 66.5 266 66.5 thin fill=blue
text 226 75.4 "axon (output)" center bold size=7.2
line 300 62 332 84 navy
circle 335 84 3.2 fill=green
line 300 62 332 62 navy
circle 335 62 3.2 fill=green
line 300 62 332 40 navy
circle 335 40 3.2 fill=green
text 346 91.4 "synapses" left bold size=7.2
text 346 79.4 "contact with the" left size=7
text 346 69.4 "next neuron" left size=7
arrow 160 48 250 48 red
text 205 35.4 "direction of the signal" center italic size=7
:::

- **Dendrites:** the input lines. They receive signals from other neurons.
- **Soma (cell body):** adds the signals.
- **Axon:** the output line. It carries a signal away if the sum is larger than a limit: the neuron **fires**.
- **Synapse:** the contact between an axon and the next dendrite. It can be strong or weak. Learning changes this strength.

| Biological neuron | Artificial neuron |
|---|---|
| Dendrite | Input |
| Synapse | Weight |
| Soma | Node with summation |
| Limit for firing | Threshold, activation function |
| Axon | Output |

# 4.7 Artificial Neurons

**Model of McCulloch and Pitts (1943).** The neuron adds the weighted inputs. If the sum reaches the threshold θ, the output is 1, otherwise 0.

:::fig Model of an artificial neuron
type: draw
size: 450 130
circle 60 102 12 fill=blue
text 60 99.4 "x_{1}" center bold size=7.6
arrow 72 102 184 70.8 navy
text 118 92.2 "w_{1}" center bold size=7.4
circle 60 70 12 fill=blue
text 60 67.4 "x_{2}" center bold size=7.6
arrow 72 70 184 63.8 navy
text 118 72.4 "w_{2}" center bold size=7.4
circle 60 22 12 fill=blue
text 60 19.4 "x_{n}" center bold size=7.6
arrow 72 22 184 53.2 navy
text 118 27.6 "w_{n}" center bold size=7.4
text 60 44.4 ". . ." center bold size=9
circle 206 62 22 fill=cream
text 206 59.4 "Σ" center bold size=11
arrow 206 112 206 85 navy
text 212 103.4 "bias b" left bold size=7.2
arrow 228 62 276 62 navy
text 252 67.4 "net" center bold size=7.4
poly 276 44 328 44 328 80 276 80 thin fill=green
text 302 59.1 "f(net)" center bold size=8
arrow 328 62 372 62 navy
text 378 59.4 "output y" left bold size=7.6
text 302 89.4 "activation" center size=7.2
text 206 23.4 "weighted sum" center size=7.2
text 60 119.4 "inputs" center size=7.2
:::

**Two steps:**

$$ **net = Σ w_{i}x_{i} + b        y = f(net)**

- **x_{i}** inputs, **w_{i}** weights (positive weight: excites, negative weight: inhibits), **b** bias. The bias moves the limit: b = −θ.
- **f** is the **activation function**.

## 4.7.1 Activation functions

The activation function turns the sum into the output. It brings **non-linearity** into the network. Without it, many layers would be no better than one layer.

:::fig Graphs of important activation functions
type: draw
size: 450 110
line 16 48 104 48 navy
line 60 16 60 92 navy
pline 18.4 48.0 19.1 48.0 19.8 48.0 20.5 48.0 21.2 48.0 21.9 48.0 22.6 48.0 23.3 48.0 23.9 48.0 24.6 48.0 25.3 48.0 26.0 48.0 26.7 48.0 27.4 48.0 28.1 48.0 28.8 48.0 29.5 48.0 30.2 48.0 30.9 48.0 31.6 48.0 32.3 48.0 33.0 48.0 33.7 48.0 34.3 48.0 35.0 48.0 35.7 48.0 36.4 48.0 37.1 48.0 37.8 48.0 38.5 48.0 39.2 48.0 39.9 48.0 40.6 48.0 41.3 48.0 42.0 48.0 42.7 48.0 43.4 48.0 44.1 48.0 44.7 48.0 45.4 48.0 46.1 48.0 46.8 48.0 47.5 48.0 48.2 48.0 48.9 48.0 49.6 48.0 50.3 48.0 51.0 48.0 51.7 48.0 52.4 48.0 53.1 48.0 53.8 48.0 54.5 48.0 55.1 48.0 55.8 48.0 56.5 48.0 57.2 48.0 57.9 48.0 58.6 48.0 59.3 48.0 60.0 78.0 60.7 78.0 61.4 78.0 62.1 78.0 62.8 78.0 63.5 78.0 64.2 78.0 64.9 78.0 65.5 78.0 66.2 78.0 66.9 78.0 67.6 78.0 68.3 78.0 69.0 78.0 69.7 78.0 70.4 78.0 71.1 78.0 71.8 78.0 72.5 78.0 73.2 78.0 73.9 78.0 74.6 78.0 75.3 78.0 75.9 78.0 76.6 78.0 77.3 78.0 78.0 78.0 78.7 78.0 79.4 78.0 80.1 78.0 80.8 78.0 81.5 78.0 82.2 78.0 82.9 78.0 83.6 78.0 84.3 78.0 85.0 78.0 85.7 78.0 86.3 78.0 87.0 78.0 87.7 78.0 88.4 78.0 89.1 78.0 89.8 78.0 90.5 78.0 91.2 78.0 91.9 78.0 92.6 78.0 93.3 78.0 94.0 78.0 94.7 78.0 95.4 78.0 96.1 78.0 96.7 78.0 97.4 78.0 98.1 78.0 98.8 78.0 99.5 78.0 100.2 78.0 100.9 78.0 101.6 78.0 red
text 60 99.4 "binary step" center bold size=7.2
line 57 78 63 78 navy
text 55 77.4 "1" right size=6.4
line 126 48 214 48 navy
line 170 16 170 92 navy
pline 128.4 48.1 129.1 48.1 129.8 48.1 130.5 48.1 131.2 48.1 131.9 48.2 132.6 48.2 133.3 48.2 133.9 48.2 134.6 48.2 135.3 48.3 136.0 48.3 136.7 48.3 137.4 48.3 138.1 48.4 138.8 48.4 139.5 48.4 140.2 48.5 140.9 48.5 141.6 48.6 142.3 48.6 143.0 48.7 143.7 48.8 144.3 48.9 145.0 48.9 145.7 49.0 146.4 49.1 147.1 49.2 147.8 49.4 148.5 49.5 149.2 49.6 149.9 49.8 150.6 49.9 151.3 50.1 152.0 50.3 152.7 50.5 153.4 50.8 154.1 51.0 154.7 51.3 155.4 51.6 156.1 51.9 156.8 52.2 157.5 52.6 158.2 53.0 158.9 53.4 159.6 53.8 160.3 54.3 161.0 54.7 161.7 55.2 162.4 55.8 163.1 56.3 163.8 56.9 164.5 57.5 165.1 58.2 165.8 58.8 166.5 59.5 167.2 60.2 167.9 60.9 168.6 61.6 169.3 62.3 170.0 63.0 170.7 63.7 171.4 64.4 172.1 65.1 172.8 65.8 173.5 66.5 174.2 67.2 174.9 67.8 175.5 68.5 176.2 69.1 176.9 69.7 177.6 70.2 178.3 70.8 179.0 71.3 179.7 71.7 180.4 72.2 181.1 72.6 181.8 73.0 182.5 73.4 183.2 73.8 183.9 74.1 184.6 74.4 185.3 74.7 185.9 75.0 186.6 75.2 187.3 75.5 188.0 75.7 188.7 75.9 189.4 76.1 190.1 76.2 190.8 76.4 191.5 76.5 192.2 76.6 192.9 76.8 193.6 76.9 194.3 77.0 195.0 77.1 195.7 77.1 196.3 77.2 197.0 77.3 197.7 77.4 198.4 77.4 199.1 77.5 199.8 77.5 200.5 77.6 201.2 77.6 201.9 77.6 202.6 77.7 203.3 77.7 204.0 77.7 204.7 77.7 205.4 77.8 206.1 77.8 206.7 77.8 207.4 77.8 208.1 77.8 208.8 77.9 209.5 77.9 210.2 77.9 210.9 77.9 211.6 77.9 red
text 170 99.4 "sigmoid" center bold size=7.2
line 167 78 173 78 navy
text 165 77.4 "1" right size=6.4
line 236 48 324 48 navy
line 280 16 280 92 navy
pline 238.4 18.1 239.1 18.1 239.8 18.1 240.5 18.1 241.2 18.1 241.9 18.1 242.6 18.1 243.3 18.2 243.9 18.2 244.6 18.2 245.3 18.2 246.0 18.2 246.7 18.3 247.4 18.3 248.1 18.3 248.8 18.4 249.5 18.4 250.2 18.5 250.9 18.5 251.6 18.6 252.3 18.7 253.0 18.7 253.7 18.8 254.3 18.9 255.0 19.0 255.7 19.1 256.4 19.3 257.1 19.4 257.8 19.6 258.5 19.8 259.2 20.0 259.9 20.2 260.6 20.5 261.3 20.7 262.0 21.0 262.7 21.4 263.4 21.8 264.1 22.2 264.7 22.6 265.4 23.1 266.1 23.7 266.8 24.3 267.5 25.0 268.2 25.7 268.9 26.5 269.6 27.3 270.3 28.3 271.0 29.3 271.7 30.3 272.4 31.5 273.1 32.7 273.8 34.0 274.5 35.3 275.1 36.7 275.8 38.2 276.5 39.8 277.2 41.4 277.9 43.0 278.6 44.6 279.3 46.3 280.0 48.0 280.7 49.7 281.4 51.4 282.1 53.0 282.8 54.6 283.5 56.2 284.2 57.8 284.9 59.3 285.5 60.7 286.2 62.0 286.9 63.3 287.6 64.5 288.3 65.7 289.0 66.7 289.7 67.7 290.4 68.7 291.1 69.5 291.8 70.3 292.5 71.0 293.2 71.7 293.9 72.3 294.6 72.9 295.3 73.4 295.9 73.8 296.6 74.2 297.3 74.6 298.0 75.0 298.7 75.3 299.4 75.5 300.1 75.8 300.8 76.0 301.5 76.2 302.2 76.4 302.9 76.6 303.6 76.7 304.3 76.9 305.0 77.0 305.7 77.1 306.3 77.2 307.0 77.3 307.7 77.3 308.4 77.4 309.1 77.5 309.8 77.5 310.5 77.6 311.2 77.6 311.9 77.7 312.6 77.7 313.3 77.7 314.0 77.8 314.7 77.8 315.4 77.8 316.1 77.8 316.7 77.8 317.4 77.9 318.1 77.9 318.8 77.9 319.5 77.9 320.2 77.9 320.9 77.9 321.6 77.9 red
text 280 99.4 "tanh" center bold size=7.2
line 277 78 283 78 navy
text 275 77.4 "1" right size=6.4
line 277 18 283 18 navy
text 286 15.4 "−1" left size=6.4
line 346 48 434 48 navy
line 390 16 390 92 navy
pline 348.4 48.0 349.1 48.0 349.8 48.0 350.5 48.0 351.2 48.0 351.9 48.0 352.6 48.0 353.3 48.0 353.9 48.0 354.6 48.0 355.3 48.0 356.0 48.0 356.7 48.0 357.4 48.0 358.1 48.0 358.8 48.0 359.5 48.0 360.2 48.0 360.9 48.0 361.6 48.0 362.3 48.0 363.0 48.0 363.7 48.0 364.3 48.0 365.0 48.0 365.7 48.0 366.4 48.0 367.1 48.0 367.8 48.0 368.5 48.0 369.2 48.0 369.9 48.0 370.6 48.0 371.3 48.0 372.0 48.0 372.7 48.0 373.4 48.0 374.1 48.0 374.7 48.0 375.4 48.0 376.1 48.0 376.8 48.0 377.5 48.0 378.2 48.0 378.9 48.0 379.6 48.0 380.3 48.0 381.0 48.0 381.7 48.0 382.4 48.0 383.1 48.0 383.8 48.0 384.5 48.0 385.1 48.0 385.8 48.0 386.5 48.0 387.2 48.0 387.9 48.0 388.6 48.0 389.3 48.0 390.0 48.0 390.7 48.6 391.4 49.3 392.1 49.9 392.8 50.6 393.5 51.2 394.2 51.9 394.9 52.6 395.5 53.2 396.2 53.9 396.9 54.5 397.6 55.1 398.3 55.8 399.0 56.5 399.7 57.1 400.4 57.8 401.1 58.4 401.8 59.1 402.5 59.7 403.2 60.3 403.9 61.0 404.6 61.6 405.3 62.3 405.9 63.0 406.6 63.6 407.3 64.2 408.0 64.9 408.7 65.6 409.4 66.2 410.1 66.8 410.8 67.5 411.5 68.2 412.2 68.8 412.9 69.5 413.6 70.1 414.3 70.8 415.0 71.4 415.7 72.1 416.3 72.7 417.0 73.4 417.7 74.0 418.4 74.7 419.1 75.3 419.8 76.0 420.5 76.6 421.2 77.2 421.9 77.9 422.6 78.5 423.3 79.2 424.0 79.8 424.7 80.5 425.4 81.2 426.1 81.8 426.7 82.4 427.4 83.1 428.1 83.8 428.8 84.4 429.5 85.0 430.2 85.7 430.9 86.4 431.6 87.0 red
text 390 99.4 "ReLU" center bold size=7.2
:::

| Function | Formula | Range | Use |
|---|---|---|---|
| **Identity (linear)** | f(x) = x | all numbers | Output for regression |
| **Binary step** | 1 if x ≥ θ, else 0 | 0, 1 | Simple perceptron |
| **Bipolar step** | 1 if x ≥ θ, else −1 | −1, 1 | Perceptron with targets ±1 |
| **Sigmoid** | 1/(1 + e^{−x}) | 0 to 1 | Output as a probability |
| **Tanh** | (e^{x} − e^{−x})/(e^{x} + e^{−x}) | −1 to 1 | Hidden layers; centre is 0 |
| **ReLU** | max(0, x) | 0 to ∞ | Hidden layers of deep networks; fast |
| **Leaky ReLU** | x if x > 0, else 0.01x | all numbers | Neurons do not "die" for x < 0 |
| **Softmax** | exp(x_{i})/Σ exp(x_{j}) | 0 to 1, sum 1 | Output for several classes |

**Derivative of the sigmoid:** f'(x) = f(x)(1 − f(x)). For very large or very small x it is nearly 0: learning becomes slow (**vanishing gradient**). ReLU avoids this for x > 0.

:::note Example 5 (Output of a neuron)
**Question.** x = (0.8, 0.6, 0.4), w = (0.1, 0.3, −0.2), b = 0.35. Find the output with (a) the binary sigmoid, (b) tanh, (c) ReLU.

**Solution.** net = 0.35 + 0.08 + 0.18 − 0.08 = **0.53**.

(a) 1/(1 + e^{−0.53}) = **0.629**. (b) tanh 0.53 = **0.485**. (c) max(0, 0.53) = **0.53**.
:::

:::note Example 6 (Softmax)
**Question.** The output sums of three classes are 2, 1 and 0. Find the softmax values.

**Solution.** e² = 7.389, e¹ = 2.718, e⁰ = 1, sum 11.107. Outputs: **0.665, 0.245, 0.090**. Their sum is 1, and class 1 is predicted.
:::

# 4.8 Perceptron and Learning Theory

The **perceptron** (Frank Rosenblatt, 1958) is the first neural network that **learns**. It has one layer of weights and a step function. It separates two classes by a straight line (in general: a hyperplane).

**Learning algorithm:**

1. Set the weights and the threshold to small start values. Choose the learning rate α (between 0 and 1).
2. For each training example calculate the output y = step(Σw_{i}x_{i} ≥ θ).
3. Error **e = t − y**, where t is the target.
4. Change the weights: **w_{i} ← w_{i} + α · e · x_{i}**.
5. One pass through all examples is an **epoch**. Repeat until an epoch has no error.

:::note Example 7 (Perceptron learns AND)
**Question.** Train a perceptron for the AND function with w₁ = 0.2, w₂ = 0.6, θ = 0.5, α = 0.2.

**Solution.** Output 1 if w₁x₁ + w₂x₂ ≥ 0.5.

| Epoch | x₁ | x₂ | t | net | y | e | w₁ | w₂ |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0.2 | 0.6 |
| 1 | 0 | 1 | 0 | 0.6 | 1 | −1 | 0.2 | **0.4** |
| 1 | 1 | 0 | 0 | 0.2 | 0 | 0 | 0.2 | 0.4 |
| 1 | 1 | 1 | 1 | 0.6 | 1 | 0 | 0.2 | 0.4 |
| 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0.2 | 0.4 |
| 2 | 0 | 1 | 0 | 0.4 | 0 | 0 | 0.2 | 0.4 |
| 2 | 1 | 0 | 0 | 0.2 | 0 | 0 | 0.2 | 0.4 |
| 2 | 1 | 1 | 1 | 0.6 | 1 | 0 | 0.2 | 0.4 |

Change in epoch 1, second row: w₂ = 0.6 + 0.2 · (−1) · 1 = 0.4. Epoch 2 has no error. **Final weights: w₁ = 0.2, w₂ = 0.4.**
:::

**Perceptron convergence theorem:** if the classes are **linearly separable**, the algorithm finds a solution in a finite number of steps.

**The XOR problem.** For XOR the outputs are 0, 1, 1, 0. No straight line can separate the two classes, so a single perceptron cannot learn XOR. A network with a **hidden layer** can: XOR = (x₁ OR x₂) AND NOT (x₁ AND x₂).

:::fig Filled circles have the output 1. One line separates AND and OR; XOR needs two lines
type: draw
size: 450 126
arrow 30 28 122 28 navy
arrow 30 28 30 112 navy
text 126 24.4 "x_{1}" left bold size=7.4
text 30 115.4 "x_{2}" center bold size=7.4
circle 40 38 4.2 fill=white
circle 40 94 4.2 fill=white
circle 102 38 4.2 fill=white
circle 102 94 4.2 fill=green
line 58 104 118 50 red
text 74 7.4 "(a) AND" center bold size=7.2
arrow 175 28 267 28 navy
arrow 175 28 175 112 navy
text 271 24.4 "x_{1}" left bold size=7.4
text 175 115.4 "x_{2}" center bold size=7.4
circle 185 38 4.2 fill=white
circle 185 94 4.2 fill=green
circle 247 38 4.2 fill=green
circle 247 94 4.2 fill=green
line 173 78 227 30 red
text 219 7.4 "(b) OR" center bold size=7.2
arrow 320 28 412 28 navy
arrow 320 28 320 112 navy
text 416 24.4 "x_{1}" left bold size=7.4
text 320 115.4 "x_{2}" center bold size=7.4
circle 330 38 4.2 fill=white
circle 330 94 4.2 fill=green
circle 392 38 4.2 fill=green
circle 392 94 4.2 fill=white
line 318 78 372 30 dash
line 348 106 410 50 dash
text 364 7.4 "(c) XOR" center bold size=7.2
:::

## 4.8.1 Delta rule and gradient descent

For data that are not separable the perceptron rule never stops. The **delta rule** (Widrow-Hoff, LMS) uses the **linear output** y = Σw_{i}x_{i} and makes the squared error as small as possible:

$$ **E = ⟦frac 1 // 2⟧ Σ (t − y)²        Δw_{i} = −α ⟦frac ∂E // ∂w_{i}⟧ = α Σ (t − y) x_{i}**

**Gradient descent:** the error is a surface over the weights. The gradient shows the direction of the steepest increase, so we go a small step in the **opposite** direction, again and again, until we reach a minimum. If α is too small, learning is slow. If it is too large, we jump over the minimum.

:::fig Gradient descent
type: draw
size: 450 138
arrow 60 22 250 22 navy
arrow 60 22 60 126 navy
text 254 18.4 "weight w" left bold size=7.4
text 60 129.4 "error E" center bold size=7.4
pline 63.0 112.9 65.5 108.2 68.0 103.6 70.5 99.2 72.9 94.9 75.4 90.7 77.9 86.7 80.4 82.8 82.9 79.1 85.4 75.5 87.9 72.0 90.3 68.7 92.8 65.5 95.3 62.4 97.8 59.5 100.3 56.7 102.8 54.0 105.3 51.5 107.7 49.1 110.2 46.9 112.7 44.8 115.2 42.8 117.7 40.9 120.2 39.2 122.7 37.7 125.1 36.3 127.6 35.0 130.1 33.8 132.6 32.8 135.1 31.9 137.6 31.1 140.1 30.5 142.5 30.1 145.0 29.7 147.5 29.5 150.0 29.4 152.5 29.5 155.0 29.7 157.5 30.1 159.9 30.5 162.4 31.1 164.9 31.9 167.4 32.8 169.9 33.8 172.4 35.0 174.9 36.3 177.3 37.7 179.8 39.2 182.3 40.9 184.8 42.8 187.3 44.8 189.8 46.9 192.3 49.1 194.7 51.5 197.2 54.0 199.7 56.7 202.2 59.5 204.7 62.4 207.2 65.5 209.7 68.7 212.1 72.0 214.6 75.5 217.1 79.1 219.6 82.8 222.1 86.7 224.6 90.7 227.1 94.9 229.5 99.2 232.0 103.6 234.5 108.2 237.0 112.9 navy
circle 78 86.6 2.4 thin fill=pink
circle 106.3 50.4 2.4 thin fill=pink
circle 123.5 37.2 2.4 thin fill=pink
circle 133.9 32.3 2.4 thin fill=pink
circle 140.3 30.5 2.4 thin fill=pink
circle 144.1 29.8 2.4 thin fill=pink
arrow 78 86.6 106.3 50.4 red
arrow 106.3 50.4 123.5 37.2 red
arrow 123.5 37.2 133.9 32.3 red
line 150 22 150 29.4 dash
text 150 11.4 "minimum" center bold size=7
text 86 87 "start" left size=7
text 290 93.4 "Each step goes downhill:" left size=7.2
text 290 77.4 "new w = w - α · slope" left bold size=7.6
text 290 59.4 "Near the minimum the slope is small," left size=7.2
text 290 47.4 "so the steps become small." left size=7.2
:::

| Point | Perceptron rule | Delta rule |
|---|---|---|
| Error is calculated from | the output of the step function | the linear sum before the step |
| Converges | only if the data are linearly separable | always towards the smallest squared error (small α) |
| End | after finitely many steps | comes nearer and nearer |

# 4.9 Types of Artificial Neural Networks

**1. Feed-forward network.** The signals go only forward, from the input layer to the output layer. No loops, no memory. The simplest form has one layer of weights. Use: simple classification, pictures.

**2. Fully connected network.** Every neuron of a layer is connected to **every** neuron of the next layer.

**3. Multi-layer perceptron (MLP).** Input layer, one or more **hidden layers**, output layer. Signals go forward, errors go **backward (backpropagation)**. It can learn non-linear borders such as XOR.

**4. Feedback (recurrent) network.** Some outputs go back to earlier neurons. So the network has a **memory** and can work with sequences: text, speech, time series.

:::fig Types of neural networks
type: draw
size: 450 132
line 24 92 64 79 thin
line 24 92 64 53 thin
line 24 66 64 79 thin
line 24 66 64 53 thin
line 24 40 64 79 thin
line 24 40 64 53 thin
circle 24 92 6.5 fill=blue
circle 24 66 6.5 fill=blue
circle 24 40 6.5 fill=blue
circle 64 79 6.5 fill=green
circle 64 53 6.5 fill=green
line 118 79 154 92 thin
line 118 79 154 66 thin
line 118 79 154 40 thin
line 118 53 154 92 thin
line 118 53 154 66 thin
line 118 53 154 40 thin
line 154 92 190 92 thin
line 154 92 190 66 thin
line 154 92 190 40 thin
line 154 66 190 92 thin
line 154 66 190 66 thin
line 154 66 190 40 thin
line 154 40 190 92 thin
line 154 40 190 66 thin
line 154 40 190 40 thin
line 190 92 226 66 thin
line 190 66 226 66 thin
line 190 40 226 66 thin
circle 118 79 6.5 fill=blue
circle 118 53 6.5 fill=blue
circle 154 92 6.5 fill=cream
circle 154 66 6.5 fill=cream
circle 154 40 6.5 fill=cream
circle 190 92 6.5 fill=cream
circle 190 66 6.5 fill=cream
circle 190 40 6.5 fill=cream
circle 226 66 6.5 fill=green
line 290 80 336 94 thin
line 290 80 336 66 thin
line 290 80 336 38 thin
line 290 52 336 94 thin
line 290 52 336 66 thin
line 290 52 336 38 thin
line 336 94 382 80 thin
line 336 94 382 52 thin
line 336 66 382 80 thin
line 336 66 382 52 thin
line 336 38 382 80 thin
line 336 38 382 52 thin
circle 290 80 6.5 fill=blue
circle 290 52 6.5 fill=blue
circle 336 94 6.5 fill=cream
circle 336 66 6.5 fill=cream
circle 336 38 6.5 fill=cream
circle 382 80 6.5 fill=green
circle 382 52 6.5 fill=green
text 44 7.4 "(a) single layer" center bold size=7.2
text 172 7.4 "(b) multi-layer perceptron" center bold size=7.2
text 336 7.4 "(c) feedback network" center bold size=7.2
text 118 109.4 "input" center size=6.8
text 172 109.4 "hidden" center size=6.8
text 226 109.4 "output" center size=6.8
pline 388.0 80.0 404.0 80.0 404.0 122.0 336.0 122.0 336.0 102.0 red
arrow 336 108 336 101 red
text 410 101.4 "feedback" left bold size=7
:::

| Point | Feed-forward | Feedback (recurrent) |
|---|---|---|
| Direction | Only forward | Loops are present |
| Memory | No | Yes |
| Training | Easier | Harder |
| Use | Pictures, tables | Speech, translation, forecasts |

## 4.9.1 Learning in a multi-layer perceptron: backpropagation

1. **Forward phase:** calculate all outputs layer by layer with the sigmoid function.
2. **Error at the output:** δ = o(1 − o)(t − o).
3. **Backward phase:** error of a hidden neuron j: δ_{j} = o_{j}(1 − o_{j}) · Σ δ_{k}w_{jk}.
4. **Update:** w_{ij} ← w_{ij} + α · δ_{j} · o_{i}, and bias θ_{j} ← θ_{j} + α · δ_{j}.
5. Repeat until the error is small.

:::fig Network of the example with its weights
type: draw
size: 450 126
line 70 96 200 96 thin
text 134 100.4 "0.2" center bold size=7.2
line 70 96 200 32 thin
text 112 81.4 "−0.3" center bold size=7.2
line 70 32 200 96 thin
text 112 41.4 "0.4" center bold size=7.2
line 70 32 200 32 thin
text 134 22.4 "0.1" center bold size=7.2
line 200 96 330 64 thin
text 268 87.4 "0.5" center bold size=7.2
line 200 32 330 64 thin
text 268 35.4 "−0.2" center bold size=7.2
circle 70 96 13 fill=blue
text 70 93.4 "1" center bold size=8
circle 70 32 13 fill=blue
text 70 29.4 "2" center bold size=8
circle 200 96 13 fill=cream
text 200 93.4 "3" center bold size=8
circle 200 32 13 fill=cream
text 200 29.4 "4" center bold size=8
circle 330 64 13 fill=green
text 330 61.4 "5" center bold size=8
text 50 93.4 "x_{1} = 1" right size=7.4
text 50 29.4 "x_{2} = 0" right size=7.4
arrow 343 64 372 64 navy
text 378 61.4 "o_{5} (target 1)" left size=7.4
text 200 114.4 "bias 0.1" center size=7
text 200 8.4 "bias −0.1" center size=7
text 330 82.4 "bias 0.2" center size=7
:::

:::note Example 8 (One step of backpropagation)
**Question.** In the network above the inputs are x₁ = 1, x₂ = 0, the target is 1 and α = 0.5. Weights: w₁₃ = 0.2, w₂₃ = 0.4, w₁₄ = −0.3, w₂₄ = 0.1, w₃₅ = 0.5, w₄₅ = −0.2. Biases: θ₃ = 0.1, θ₄ = −0.1, θ₅ = 0.2. Do one learning step.

**Solution.** **Forward:**

- net₃ = 0.2 + 0 + 0.1 = 0.3, o₃ = **0.574**
- net₄ = −0.3 + 0 − 0.1 = −0.4, o₄ = **0.401**
- net₅ = 0.574 · 0.5 − 0.401 · 0.2 + 0.2 = 0.407, o₅ = **0.600**. Error = 1 − 0.600 = 0.400.

**Backward:**

- δ₅ = 0.600 · 0.400 · 0.400 = **0.0959**
- δ₃ = 0.574 · 0.426 · 0.0959 · 0.5 = **0.0117**
- δ₄ = 0.401 · 0.599 · 0.0959 · (−0.2) = **−0.0046**

**New weights:** w₃₅ = 0.5 + 0.5 · 0.0959 · 0.574 = **0.528**, w₄₅ = −0.2 + 0.5 · 0.0959 · 0.401 = **−0.181**, w₁₃ = 0.2 + 0.5 · 0.0117 · 1 = **0.206**, w₁₄ = −0.3 − 0.0023 = **−0.302**. w₂₃ and w₂₄ do not change, because x₂ = 0. Biases: θ₃ = 0.106, θ₄ = −0.102, θ₅ = 0.248.

With the new weights the output is **0.618**. It is nearer to the target 1.
:::

# 4.10 Popular Applications of Artificial Neural Networks

| Field | Application |
|---|---|
| **Pictures** | Face recognition, reading of handwriting, medical pictures |
| **Speech and language** | Speech to text, translation, chat programs |
| **Forecasts** | Weather, demand of electricity, sales |
| **Banks** | Fraud detection, credit risk |
| **Vehicles and robots** | Self-driving cars, control of robot arms |
| **Industry** | Quality control, early warning before a machine fails |
| **Signals** | Noise reduction, recognition of sonar and radar signals |
| **Medicine** | Detection of tumours, heart signals (ECG) |

# 4.11 Advantages, Disadvantages and Challenges of ANN

| Advantages | Disadvantages |
|---|---|
| Learns complicated non-linear relations | Needs much training data |
| Works with noisy and incomplete data | Long training, strong hardware (GPU) |
| Many units work in parallel | **Black box:** hard to explain a decision |
| Knowledge is spread over the network: a few broken units do little harm | No fixed rule for the number of layers and neurons |
| Can go on learning with new data | Danger of overfitting |

**Challenges:**

1. **Training takes long** and needs much computing power.
2. **Much good data** is needed, and its preparation is a lot of work.
3. **Choosing the structure:** layers, neurons, activation function, learning rate. Usually by trial and error.
4. **Overfitting.** Help: more data, early stopping, dropout, regularisation.
5. **Local minima and vanishing gradients** make the training slow or stop it at a weak solution.
6. **Explanation:** in medicine and banking people want to know the reason for a decision.

:::note Common mistakes in this module
- Mixing up P(h | E) and P(E | h). The first is the posterior, the second the likelihood.
- Forgetting the prior P(c) in naïve Bayes.
- Leaving a zero probability in the product instead of using the Laplace correction.
- Using the value of the normal density without the factor 1/(σ√(2π)).
- Saying that a density must be smaller than 1. Only probabilities must be.
- Changing the weights when the error is 0.
- Saying that a single perceptron can learn XOR.
- Forgetting the minus sign: gradient descent goes against the gradient.
- Calling the input layer a hidden layer.
:::

# 4.12 Practice (with answers)

:::panel
1. P(A) = 0.3, P(B | A) = 0.5, P(B) = 0.25. Find P(A | B). **Answer:** 0.6
2. 60% of the mails are spam. "Free" occurs in 30% of the spam and 5% of the other mails. P(spam | free)? **Answer:** 0.18/0.20 = 0.9
3. Count 0 of 5 for an attribute with 3 values. Laplace estimate? **Answer:** 1/8
4. Posteriors 0.5, 0.3, 0.2 with the answers no, yes, yes. Bayes optimal answer? **Answer:** a tie, 0.5 and 0.5
5. Value of the standard normal density at x = μ for σ = 1? **Answer:** 0.399
6. net = 0. Sigmoid and tanh? **Answer:** 0.5 and 0
7. Inputs (1, 1), weights (0.4, 0.3), θ = 0.8. Output of the step neuron? **Answer:** 0
8. w = 0.5, α = 0.1, t = 1, y = 0, x = 1. New w? **Answer:** 0.6
9. Give weights and a threshold for OR. **Answer:** w₁ = w₂ = 1, θ = 1
10. f(x) = 0.8 for a sigmoid. Derivative? **Answer:** 0.16
:::

# Quick Revision

:::panel
- Bayes: P(h | E) = P(E | h)P(h)/P(E). Posterior = likelihood · prior/evidence.
- h_{MAP}: largest P(E | h)P(h). h_{ML}: largest P(E | h), same if the priors are equal.
- Naïve Bayes: P(c)·ΠP(x_{i} | c), attributes independent inside a class.
- Laplace: (count + 1)/(class count + number of values).
- Bayes optimal: all hypotheses vote with their posteriors. Gibbs: one random hypothesis.
- Gaussian naïve Bayes: mean and standard deviation of each class, normal density.
- Neuron: net = Σw_{i}x_{i} + b, y = f(net). Dendrite = input, synapse = weight, axon = output.
- Activation: step, sigmoid, tanh, ReLU, leaky ReLU, softmax.
- Perceptron rule: w ← w + α(t − y)x; converges for linearly separable data; not for XOR.
- Delta rule: gradient descent on the squared error.
- Types: feed-forward, fully connected, multi-layer perceptron, feedback.
- Backpropagation: δ = o(1 − o)(t − o) at the output, backward to the hidden layer.
:::

# 4.13 Important Exam Questions

:::panel
1. Define prior, likelihood and posterior probability. State and derive Bayes theorem.
2. Explain h_{MAP} and h_{ML} with an example.
3. Explain the naïve Bayes algorithm. Classify a new object with given data.
4. What is the zero probability problem? Explain the Laplace correction.
5. Explain brute force Bayes, the Bayes optimal classifier and the Gibbs algorithm.
6. Explain naïve Bayes for continuous attributes and predict the class for given data.
7. Explain the structure of a biological neuron and compare it with an artificial neuron.
8. Explain the model of an artificial neuron with a diagram.
9. Define activation function. Explain the types of activation functions.
10. Explain the perceptron learning algorithm and train a perceptron for AND.
11. Explain the XOR problem and how it is solved.
12. Explain the delta rule and gradient descent.
13. Explain the types of artificial neural networks with diagrams.
14. Explain learning in a multi-layer perceptron with backpropagation.
15. List applications, advantages, disadvantages and challenges of neural networks.
:::
