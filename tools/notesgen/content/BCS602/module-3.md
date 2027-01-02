---
code: BCS602
subject: Machine Learning
scheme: VTU 2022 Scheme
module: 3
title: Similarity-based Learning, Regression and Decision Trees
syllabus: Similarity-based Learning: Nearest-Neighbor Learning, Weighted K-Nearest-Neighbor Algorithm, Nearest Centroid Classifier, Locally Weighted Regression (LWR). Regression Analysis: Introduction to Regression, Introduction to Linear Regression, Multiple Linear Regression, Polynomial Regression, Logistic Regression. Decision Tree Learning: Introduction to Decision Tree Learning Model, Decision Tree Induction Algorithms. (Textbook: S. Sridhar and M. Vijayalakshmi, Machine Learning, Oxford University Press, chapter 4 (4.2 to 4.5), chapter 5 (5.1 to 5.3, 5.5 to 5.7), chapter 6 (6.1, 6.2)) 
---

# 3.1 Introduction to Similarity-based Learning

**Idea.** Things that look alike usually belong together. To classify a new object we look for the **most similar** known objects and give it the same class. A new patient has the same symptoms as five old patients with flu, so flu is likely.

Similarity-based learning is also called **instance-based learning** or **lazy learning**: the program only **stores** the training data. It does the real work when a new object arrives.

| Point | Instance-based (lazy) learning | Model-based (eager) learning |
|---|---|---|
| Training | Only stores the data | Builds a general model |
| Classification of a new object | Slow: compares with all stored objects | Fast: uses the model |
| Memory | All training data must be kept | Only the model is kept |
| Kind of model | Local: a new decision for each query | Global: one model for all queries |
| Examples | k-NN, weighted k-NN, nearest centroid, locally weighted regression | Decision tree, neural network, linear regression |

**Similarity is measured by a distance.** A small distance means high similarity. For numbers the **Euclidean distance** is usual:

$$ **d(p, q) = √( (p_{1} − q_{1})² + (p_{2} − q_{2})² + … + (p_{n} − q_{n})² )**

# 3.2 Nearest-Neighbor Learning (k-NN)

The **k-nearest-neighbor** algorithm finds the k training objects that are nearest to the test object. For **classification** the majority class of these neighbors wins. For **regression** the mean of their values is the answer.

:::fig k-NN: the nearest objects decide the class of t
type: draw
size: 450 146
arrow 40 22 230 22 navy
arrow 40 22 40 134 navy
text 234 18.4 "x_{1}" left bold size=7.4
text 40 137.4 "x_{2}" center bold size=7.4
pline 162.0 78.0 161.8 81.6 161.3 85.1 160.3 88.5 159.1 91.8 157.4 95.0 155.5 98.0 153.3 100.8 150.8 103.3 148.0 105.5 145.0 107.4 141.8 109.1 138.5 110.3 135.1 111.3 131.6 111.8 128.0 112.0 124.4 111.8 120.9 111.3 117.5 110.3 114.2 109.1 111.0 107.4 108.0 105.5 105.2 103.3 102.7 100.8 100.5 98.0 98.6 95.0 96.9 91.8 95.7 88.5 94.7 85.1 94.2 81.6 94.0 78.0 94.2 74.4 94.7 70.9 95.7 67.5 96.9 64.2 98.6 61.0 100.5 58.0 102.7 55.2 105.2 52.7 108.0 50.5 111.0 48.6 114.2 46.9 117.5 45.7 120.9 44.7 124.4 44.2 128.0 44.0 131.6 44.2 135.1 44.7 138.5 45.7 141.8 46.9 145.0 48.6 148.0 50.5 150.8 52.7 153.3 55.2 155.5 58.0 157.4 61.0 159.1 64.2 160.3 67.5 161.3 70.9 161.8 74.4 162.0 78.0 thin
pline 181.0 78.0 180.7 83.5 179.8 89.0 178.4 94.4 176.4 99.6 173.9 104.5 170.9 109.2 167.4 113.5 163.5 117.4 159.2 120.9 154.5 123.9 149.6 126.4 144.4 128.4 139.0 129.8 133.5 130.7 128.0 131.0 122.5 130.7 117.0 129.8 111.6 128.4 106.4 126.4 101.5 123.9 96.8 120.9 92.5 117.4 88.6 113.5 85.1 109.2 82.1 104.5 79.6 99.6 77.6 94.4 76.2 89.0 75.3 83.5 75.0 78.0 75.3 72.5 76.2 67.0 77.6 61.6 79.6 56.4 82.1 51.5 85.1 46.8 88.6 42.5 92.5 38.6 96.8 35.1 101.5 32.1 106.4 29.6 111.6 27.6 117.0 26.2 122.5 25.3 128.0 25.0 133.5 25.3 139.0 26.2 144.4 27.6 149.6 29.6 154.5 32.1 159.2 35.1 163.5 38.6 167.4 42.5 170.9 46.8 173.9 51.5 176.4 56.4 178.4 61.6 179.8 67.0 180.7 72.5 181.0 78.0 dash
circle 66 52 2.8 thin fill=blue
circle 84 40 2.8 thin fill=blue
circle 76 76 2.8 thin fill=blue
circle 104 58 2.8 thin fill=blue
circle 98 88 2.8 thin fill=blue
circle 60 92 2.8 thin fill=blue
poly 147.4 93.4 152.6 93.4 152.6 98.6 147.4 98.6 thin fill=pink
poly 175.4 111.4 180.6 111.4 180.6 116.6 175.4 116.6 thin fill=pink
poly 185.4 87.4 190.6 87.4 190.6 92.6 185.4 92.6 thin fill=pink
poly 137.4 115.4 142.6 115.4 142.6 120.6 137.4 120.6 thin fill=pink
poly 197.4 103.4 202.6 103.4 202.6 108.6 197.4 108.6 thin fill=pink
poly 169.4 71.4 174.6 71.4 174.6 76.6 169.4 76.6 thin fill=pink
poly 159.4 53.4 164.6 53.4 164.6 58.6 159.4 58.6 thin fill=pink
poly 123.6 74.5 132.4 74.5 128 82.4 thin fill=green
text 128 65.4 "t" center bold size=7.4
text 256 115.4 "circles: class A" left size=7.4
circle 248 118 2.8 thin fill=blue
text 256 99.4 "squares: class B" left size=7.4
poly 245.4 99.4 250.6 99.4 250.6 104.6 245.4 104.6 thin fill=pink
text 256 83.4 "triangle: test object t" left size=7.4
poly 244.6 83.3 251.4 83.3 248 89.4 thin fill=green
text 244 57.4 "inner ring: k = 3, class A wins" left size=7.4
text 244 43.4 "outer ring: k = 7, class B wins" left size=7.4
:::

**Algorithm.** Input: training data T, test object t, number k.

1. Calculate the distance from t to every object of T. (For categorical attributes: 0 if the values are equal, 1 if not.)
2. Sort the distances, smallest first.
3. Take the first k objects.
4. The class that occurs most often among them is the class of t.

:::note Example 1 (k-NN with k = 3)
**Question.** Classify the student (CGPA 6.1, assessment 40, projects submitted 5) with k = 3.

| No. | CGPA | Assessment | Projects | Result |
|---|---|---|---|---|
| 1 | 9.2 | 85 | 8 | Pass |
| 2 | 8 | 80 | 7 | Pass |
| 3 | 8.5 | 81 | 8 | Pass |
| 4 | 6 | 45 | 5 | Fail |
| 5 | 6.5 | 50 | 4 | Fail |
| 6 | 8.2 | 72 | 7 | Pass |
| 7 | 5.8 | 38 | 5 | Fail |
| 8 | 8.9 | 91 | 9 | Pass |

**Solution.** Example for No. 4: √((6 − 6.1)² + (45 − 40)² + (5 − 5)²) = √25.01 = 5.001.

| No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Distance** | 45.21 | 40.09 | 41.18 | **5.001** | **10.06** | 32.13 | **2.022** | 51.23 |
| **Class** | Pass | Pass | Pass | Fail | Fail | Pass | Fail | Pass |

The three nearest are No. 7, 4 and 5. All three are Fail. **Prediction: Fail.**
:::

**How to choose k?**

- **k too small** (k = 1): one noisy point decides. Overfitting.
- **k too large:** far points of other classes get a vote. Underfitting. With k = N always the largest class wins.
- Take an **odd k** for two classes to avoid a tie. Test several values with cross-validation. A first guess is √N.

**Scale the features.** In the example the assessment (38 to 91) has much more influence than the CGPA (5.8 to 9.2). Normalise all features to the range 0 to 1 first, if they are equally important.

| Advantages of k-NN | Disadvantages of k-NN |
|---|---|
| Simple, no training time | Slow for every query, needs all data in memory |
| New data can be added at any time | Sensitive to the scale, to noise and to useless features |
| Works with many classes and curved borders | Weak with very many features (curse of dimensionality) |

# 3.3 Weighted k-Nearest-Neighbor Algorithm

In simple k-NN all k neighbors have the same vote. It is better if a **near neighbor counts more** than a far one. The weight is the **inverse distance**.

**Algorithm:**

1. Calculate the distances and take the k nearest objects.
2. Weight of each: **w = 1/d**. (If d = 0, the object is identical: take its class at once. Some books use 1/d².)
3. **Normalise:** divide each weight by the sum of the k weights.
4. Add the normalised weights of each class. The class with the largest sum wins.

:::note Example 2 (Weighted k-NN)
**Question.** Use the same table. Classify the student (7.6, 60, 8) with weighted k-NN and k = 3.

**Solution.** Example: No. 5: √((6.5 − 7.6)² + (50 − 60)² + (4 − 8)²) = √117.21 = 10.826.

| No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Distance** | 25.05 | 20.03 | 21.02 | **15.38** | **10.83** | **12.06** | 22.28 | 31.04 |

The three nearest:

| No. | Class | d | 1/d | Normalised weight |
|---|---|---|---|---|
| 5 | Fail | 10.826 | 0.0924 | 0.384 |
| 6 | Pass | 12.057 | 0.0829 | 0.345 |
| 4 | Fail | 15.381 | 0.0650 | 0.271 |
| **Sum** | | | **0.2403** | **1** |

Fail: 0.384 + 0.271 = **0.655**. Pass: **0.345**. **Prediction: Fail.**
:::

# 3.4 Nearest Centroid Classifier

The **nearest centroid classifier** (also nearest mean classifier) stores only one point for each class: the **centroid**, which is the mean of all its training objects.

1. Calculate the mean vector (centroid) of each class.
2. Calculate the distance from the test object to each centroid.
3. Give the class of the nearest centroid.

:::fig Nearest centroid classifier
type: draw
size: 450 148
arrow 60 24 204 24 navy
arrow 60 24 60 141 navy
text 208 20.4 "x_{1}" left bold size=7.4
text 60 144.4 "x_{2}" center bold size=7.4
text 90 13.4 "2" center size=6.4
text 120 13.4 "4" center size=6.4
text 150 13.4 "6" center size=6.4
text 180 13.4 "8" center size=6.4
text 55 51.4 "2" right size=6.4
text 55 81.4 "4" right size=6.4
text 55 111.4 "6" right size=6.4
circle 105 39 2.6 thin fill=blue
circle 135 54 2.6 thin fill=blue
circle 120 69 2.6 thin fill=blue
poly 147.4 126.4 152.6 126.4 152.6 131.6 147.4 131.6 thin fill=pink
poly 177.4 96.4 182.6 96.4 182.6 101.6 177.4 101.6 thin fill=pink
line 150 99 120 54 dash
line 150 99 165 114 red
circle 120 54 4 fill=cream
circle 165 114 4 fill=cream
poly 146 95.8 154 95.8 150 103 thin fill=green
text 113 52.4 "(4, 2)" right size=7
text 172 114.4 "(7, 6)" left size=7
text 144 100.4 "test (6, 5)" right size=7
text 140 70.4 "3.606" left size=7
circle 248 104 4 fill=cream
text 258 101.4 "centroid (B: also the object (7, 6))" left size=7.2
text 244 83.4 "distance to centroid A: 3.606" left size=7.2
text 244 67.4 "distance to centroid B: 1.414" left size=7.2
text 244 51.4 "nearest centroid: class B" left bold size=7.2
:::

:::note Example 3 (Nearest centroid)
**Question.** Class A: (3, 1), (5, 2), (4, 3). Class B: (7, 6), (6, 7), (8, 5). Classify (6, 5).

**Solution.** Centroid of A = (12/3, 6/3) = **(4, 2)**. Centroid of B = (21/3, 18/3) = **(7, 6)**.

d(A) = √(2² + 3²) = 3.606, d(B) = √(1² + 1²) = 1.414. **Prediction: class B.**
:::

It is very fast and needs little memory, but it is weak if a class has two groups or a long, curved form.

# 3.5 Locally Weighted Regression (LWR)

**Linear regression** fits **one** line to all data. If the data follow a curve, one line is bad. **Locally weighted regression** fits a **new small line for each query point**. Near data get large weights, far data get nearly none. It is the combination of k-NN and linear regression. It is **lazy** and **non-parametric**.

:::fig Locally weighted regression: near points have large weights
type: draw
size: 450 152
arrow 50 30 220 30 navy
arrow 50 30 50 142.8 navy
text 224 26.4 "x" left bold size=7.4
text 50 146.2 "y" center bold size=7.4
text 84 19.4 "1" center size=6.4
text 118 19.4 "2" center size=6.4
text 152 19.4 "3" center size=6.4
text 186 19.4 "4" center size=6.4
text 45 51.4 "2" right size=6.4
text 45 75.4 "4" right size=6.4
text 45 99.4 "6" right size=6.4
text 45 123.4 "8" right size=6.4
line 67 36 199.6 129.6 dash
line 131.6 76.3 199.6 135.3 red
circle 84 54 2.6 thin fill=blue
circle 118 66 2.6 thin fill=blue
circle 152 90 2.6 thin fill=blue
circle 186 126 2.6 thin fill=blue
poly 165.4 105.9 172.6 105.9 169 112.4 thin fill=green
line 169 30 169 108.8 thin
text 169 19.4 "3.5" center bold size=6.4
pline 60.2 30.2 62.4 30.2 64.7 30.2 66.9 30.3 69.1 30.4 71.4 30.4 73.6 30.5 75.8 30.6 78.1 30.7 80.3 30.9 82.5 31.0 84.8 31.2 87.0 31.4 89.2 31.7 91.5 32.0 93.7 32.3 95.9 32.6 98.2 33.0 100.4 33.5 102.7 33.9 104.9 34.5 107.1 35.0 109.4 35.7 111.6 36.3 113.8 37.1 116.1 37.9 118.3 38.7 120.5 39.6 122.8 40.5 125.0 41.4 127.2 42.4 129.5 43.4 131.7 44.5 133.9 45.5 136.2 46.6 138.4 47.6 140.6 48.6 142.9 49.6 145.1 50.6 147.3 51.6 149.6 52.4 151.8 53.2 154.0 54.0 156.3 54.6 158.5 55.2 160.7 55.6 163.0 56.0 165.2 56.2 167.4 56.4 169.7 56.4 171.9 56.3 174.1 56.1 176.4 55.8 178.6 55.4 180.9 54.8 183.1 54.2 185.3 53.5 187.6 52.7 189.8 51.9 192.0 51.0 194.3 50.0 196.5 49.0 198.7 48.0 201.0 47.0 203.2 45.9 205.4 44.9 207.7 43.8 209.9 42.8 212.1 41.8 214.4 40.8 216.6 39.9 blue
line 262 118 284 118 dash
text 290 115.4 "ordinary line: y = 2x - 0.5" left size=7.2
line 262 102 284 102 red
text 290 99.4 "local line for x = 3.5" left size=7.2
line 262 86 284 86 blue
text 290 83.4 "weight w (bell around the query)" left size=7.2
poly 269.4 66.1 276.6 66.1 273 72.6 thin fill=green
text 290 67.4 "prediction y(3.5) = 6.56" left bold size=7.2
:::

**Weight of the training point x_{i} for the query x** (Gaussian kernel):

$$ **w_{i} = exp( −⟦frac (x_{i} − x)² // 2τ²⟧ )**

τ (tau) is the **bandwidth**. Small τ: only very near points count, the curve becomes restless. Large τ: nearly the same as ordinary linear regression.

**Algorithm for a query x:**

1. Choose τ and calculate all weights w_{i}.
2. Find the line h(x) = β₀ + β₁x for which **Σ w_{i}(y_{i} − β₀ − β₁x_{i})²** is smallest. In matrix form: **β = (X^{T}WX)^{−1}X^{T}Wy**, where W is the diagonal matrix of the weights.
3. The prediction is h(x). For the next query start again at step 1.

:::note Example 4 (Locally weighted regression)
**Question.** Data (x, y): (1, 2), (2, 3), (3, 5), (4, 8). Predict y for x = 3.5 with τ = 1.

**Solution.** Weights: w₁ = exp(−2.5²/2) = 0.044, w₂ = exp(−1.5²/2) = 0.325, w₃ = w₄ = exp(−0.5²/2) = 0.882.

Sums: Σw = 2.134, Σwx = 6.871, Σwx² = 23.405, Σwy = 12.534, Σwxy = 43.513.

Normal equations: 2.134β₀ + 6.871β₁ = 12.534 and 6.871β₀ + 23.405β₁ = 43.513.

Solution: β₁ = 2.462, β₀ = −2.052. So y(3.5) = −2.052 + 2.462 · 3.5 = **6.56**.

For comparison: the ordinary line for all data is y = 2x − 0.5, with the slope 2. Near x = 3.5 the data rise faster, and LWR finds the larger slope 2.46.
:::

| Point | Linear regression | Locally weighted regression |
|---|---|---|
| Model | One line for all data | A new line for each query |
| Parameters | Fixed; data can be thrown away | Non-parametric; data must be kept |
| Weights | All points count the same | Near points count more |
| Data | Linear relation | Also curved relations |
| Cost of a prediction | Very small | High: a new fit each time |

# 3.6 Introduction to Regression

**Regression** is supervised learning with a **number** as output. It finds the relation between one **dependent variable** y (target) and one or more **independent variables** x (predictors). Examples: price of a house from its area, sales from advertising, marks from hours of study.

**Two purposes:** prediction (and forecasting), and finding out which variable has an influence and how strong it is.

**Regression and correlation.** Correlation only says how strong a linear relation is, and it is symmetric. Regression gives an equation, and x and y have different roles. Regression alone does not prove a **cause**.

**Linear and non-linear relations:** in a linear relation y changes by the same amount for each step of x. Otherwise the curve is non-linear, for example y = ax² or y = x/(ax + b). Some curves can be changed to a line: y = a·e^{bx} becomes ln y = ln a + bx.

**Types of regression:**

:::fig Types of regression
type: draw
size: 450 118
poly 180 96 270 96 270 116 180 116 thin fill=grey
text 225 103.2 "Regression" center bold size=7.8
line 225 96 225 88 navy
line 58 88 392 88 navy
line 58 88 58 80 navy
poly 10 58 106 58 106 80 10 80 thin fill=blue
text 58 66.3 "Linear" center bold size=7.5
poly 10 23 106 23 106 53 10 53 thin fill=white
text 58 39.7 "one predictor:" center size=7.2
text 58 31.1 "line" center size=7.2
line 58 58 58 53 navy
line 169 88 169 80 navy
poly 121 58 217 58 217 80 121 80 thin fill=green
text 169 66.3 "Multiple linear" center bold size=7.5
poly 121 23 217 23 217 53 121 53 thin fill=white
text 169 39.7 "several predictors:" center size=7.2
text 169 31.1 "plane" center size=7.2
line 169 58 169 53 navy
line 281 88 281 80 navy
poly 233 58 329 58 329 80 233 80 thin fill=cream
text 281 66.3 "Polynomial" center bold size=7.5
poly 233 23 329 23 329 53 233 53 thin fill=white
text 281 39.7 "powers of x:" center size=7.2
text 281 31.1 "curve" center size=7.2
line 281 58 281 53 navy
line 392 88 392 80 navy
poly 344 58 440 58 440 80 344 80 thin fill=pink
text 392 66.3 "Logistic" center bold size=7.5
poly 344 23 440 23 440 53 344 53 thin fill=white
text 392 39.7 "output is a class" center size=7.2
text 392 31.1 "(0 or 1)" center size=7.2
line 392 58 392 53 navy
:::

**Limits of regression:** outliers pull the line, a linear model needs a linear relation, missing values must be handled, and the predictors should not be strongly correlated with each other (**multicollinearity**).

# 3.7 Linear Regression

The model is the line **y = a₀ + a₁x + e**. a₀ is the **intercept**, a₁ is the **slope**, e is the **error** (residual), the vertical distance between the point and the line.

**Method of ordinary least squares (OLS).** Choose a₀ and a₁ so that the sum of the squared errors **E = Σ(y_{i} − a₀ − a₁x_{i})²** is smallest. Why squares? Errors with plus and minus cannot cancel, and large errors count more.

:::fig Regression line and errors
type: draw
size: 450 152
arrow 70 26 267.2 26 navy
arrow 70 26 70 143 navy
text 271.2 22.4 "x (hours)" left bold size=7.4
text 70 146.4 "y (score)" center bold size=7.4
text 104 15.4 "1" center size=6.4
text 138 15.4 "2" center size=6.4
text 172 15.4 "3" center size=6.4
text 206 15.4 "4" center size=6.4
text 240 15.4 "5" center size=6.4
text 65 49.2 "3" right size=6.4
text 65 75 "6" right size=6.4
text 65 100.8 "9" right size=6.4
text 65 126.6 "12" right size=6.4
line 70 29.4 257 133.5 green
line 104 51.8 104 48.4 red
line 138 69 138 67.3 red
line 172 77.6 172 86.2 red
line 206 103.4 206 105.1 red
line 240 129.2 240 124 red
circle 104 51.8 2.6 thin fill=blue
circle 138 69 2.6 thin fill=blue
circle 172 77.6 2.6 thin fill=blue
circle 206 103.4 2.6 thin fill=blue
circle 240 129.2 2.6 thin fill=blue
text 290 117.4 "regression line y = 0.4 + 2.2x" left bold size=7.4
text 290 67.4 "Red: errors e = y - predicted y." left size=7.2
text 290 53.4 "Their sum of squares is smallest" left size=7.2
text 290 41.4 "for this line." left size=7.2
:::

**Derivation.** At the minimum both partial derivatives are zero:

- ∂E/∂a₀ = −2Σ(y − a₀ − a₁x) = 0, so Σy = N·a₀ + a₁Σx
- ∂E/∂a₁ = −2Σx(y − a₀ − a₁x) = 0, so Σxy = a₀Σx + a₁Σx²

These are the **normal equations**. Their solution is

$$ **a_{1} = ⟦frac mean(xy) − mean(x) · mean(y) // mean(x²) − (mean(x))²⟧        a_{0} = mean(y) − a_{1} · mean(x)**

**Assumptions:** linear relation, independent errors, errors with the mean 0 and constant variance, errors normally distributed.

:::note Example 5 (Linear regression)
**Question.** Hours of study x and score y: (1, 3), (2, 5), (3, 6), (4, 9), (5, 12). Find the regression line and predict the score for 6 hours.

**Solution.**

| x | y | xy | x² |
|---|---|---|---|
| 1 | 3 | 3 | 1 |
| 2 | 5 | 10 | 4 |
| 3 | 6 | 18 | 9 |
| 4 | 9 | 36 | 16 |
| 5 | 12 | 60 | 25 |
| **Mean: 3** | **7** | **25.4** | **11** |

a₁ = (25.4 − 3 · 7)/(11 − 9) = 4.4/2 = **2.2**. a₀ = 7 − 2.2 · 3 = **0.4**.

**y = 0.4 + 2.2x.** For x = 6: y = 0.4 + 13.2 = **13.6**.
:::

**Matrix form.** With a column of ones in X: **a = (X^{T}X)^{−1}X^{T}y**. The same formula works for any number of predictors.

$$ X = ⟦1 & 1; 1 & 2; 1 & 3; 1 & 4; 1 & 5⟧        X^{T}X = ⟦5 & 15; 15 & 55⟧        X^{T}y = ⟦35; 127⟧        a = ⟦0.4; 2.2⟧

## 3.7.1 Checking a regression model

| Measure | Formula | Remark |
|---|---|---|
| **MAE** | Σ\|y − ŷ\|/N | Mean absolute error |
| **MSE** | Σ(y − ŷ)²/N | Large errors count more |
| **RMSE** | √MSE | Same unit as y |
| **Relative MSE** | Σ(y − ŷ)²/Σ(y − mean y)² | 0 is perfect |
| **R²** | 1 − Σ(y − ŷ)²/Σ(y − mean y)² | Share of the variation that is explained, 1 is perfect |

Here ŷ is the predicted value.

:::note Example 6 (Errors and R²)
**Question.** Find MAE, MSE, RMSE and R² for the last example.

**Solution.** Predictions: 2.6, 4.8, 7.0, 9.2, 11.4. Errors y − ŷ: 0.4, 0.2, −1.0, −0.2, 0.6.

MAE = 2.4/5 = **0.48**. Sum of squares = 0.16 + 0.04 + 1 + 0.04 + 0.36 = 1.6, so MSE = **0.32** and RMSE = **0.566**.

Σ(y − 7)² = 16 + 4 + 1 + 4 + 25 = 50. R² = 1 − 1.6/50 = **0.968**. The line explains 96.8% of the variation.
:::

# 3.8 Multiple Linear Regression

Several predictors: **y = a₀ + a₁x₁ + a₂x₂ + … + a_{n}x_{n} + e**. Each coefficient tells how much y changes if this predictor grows by 1 and all others stay the same. The result is a plane instead of a line.

$$ **a = (X^{T}X)^{−1} X^{T}y**

:::note Example 7 (Multiple regression)
**Question.** Fit y = a₀ + a₁x₁ + a₂x₂ to (x₁, x₂, y): (1, 1, 6), (2, 1, 8), (1, 2, 9), (3, 3, 16).

**Solution.**

$$ X = ⟦1 & 1 & 1; 1 & 2 & 1; 1 & 1 & 2; 1 & 3 & 3⟧        X^{T}X = ⟦4 & 7 & 7; 7 & 15 & 14; 7 & 14 & 15⟧        X^{T}y = ⟦39; 79; 80⟧

Normal equations:

- 4a₀ + 7a₁ + 7a₂ = 39
- 7a₀ + 15a₁ + 14a₂ = 79
- 7a₀ + 14a₁ + 15a₂ = 80

Second minus third: a₁ − a₂ = −1, so a₂ = a₁ + 1. Put into the first two: 4a₀ + 14a₁ = 32 and 7a₀ + 29a₁ = 65. From these a₁ = (4 · 65 − 7 · 32)/(4 · 29 − 7 · 14) = 36/18 = 2, then a₀ = (32 − 28)/4 = 1 and a₂ = 3.

**y = 1 + 2x₁ + 3x₂.** Check: (3, 3) gives 1 + 6 + 9 = 16.
:::

# 3.9 Polynomial Regression

If the points follow a curve, a line is not enough. There are two ways: **transform** the data so that the relation becomes linear, or fit a **polynomial**:

$$ **y = a_{0} + a_{1}x + a_{2}x² + … + a_{n}x^{n}**

It is still linear in the unknown coefficients, so least squares works. For degree 2 the normal equations are

$$ ⟦N & Σx & Σx²; Σx & Σx² & Σx³; Σx² & Σx³ & Σx⁴⟧ ⟦a_{0}; a_{1}; a_{2}⟧ = ⟦Σy; Σxy; Σx²y⟧

:::note Example 8 (Polynomial regression)
**Question.** Fit a polynomial of degree 2 to (1, 1), (2, 4), (3, 9), (4, 15).

**Solution.** N = 4, Σx = 10, Σx² = 30, Σx³ = 100, Σx⁴ = 354, Σy = 29, Σxy = 96, Σx²y = 338.

$$ ⟦4 & 10 & 30; 10 & 30 & 100; 30 & 100 & 354⟧ ⟦a_{0}; a_{1}; a_{2}⟧ = ⟦29; 96; 338⟧

The solution is a₀ = −0.75, a₁ = 0.95, a₂ = 0.75.

**y = −0.75 + 0.95x + 0.75x².** Check: x = 4 gives −0.75 + 3.8 + 12 = 15.05, near 15.
:::

**Degree:** a higher degree always fits the training data better, but a too high degree gives **overfitting**. Choose the degree with validation data.

# 3.10 Logistic Regression

**Logistic regression** is used for **classification** with two classes, 0 and 1, although its name says regression. It gives a **probability** between 0 and 1.

**Why not linear regression?** A line gives values below 0 and above 1, and outliers move the limit.

**Step 1:** linear part z = a₀ + a₁x. **Step 2:** the **sigmoid (logistic) function** presses z into the range 0 to 1:

$$ **p = ⟦frac 1 // 1 + e^{−z}⟧**

:::fig The sigmoid function
type: draw
size: 450 124
line 40 28 244 28 navy
arrow 240 28 248 28 navy
arrow 140 28 140 120 navy
pline 44.0 28.2 46.7 28.2 49.5 28.3 52.2 28.3 55.0 28.4 57.7 28.4 60.5 28.5 63.2 28.6 65.9 28.7 68.7 28.9 71.4 29.0 74.2 29.2 76.9 29.4 79.7 29.7 82.4 30.0 85.1 30.4 87.9 30.8 90.6 31.3 93.4 31.9 96.1 32.6 98.9 33.4 101.6 34.3 104.3 35.4 107.1 36.6 109.8 38.0 112.6 39.6 115.3 41.4 118.1 43.4 120.8 45.6 123.5 48.0 126.3 50.6 129.0 53.5 131.8 56.4 134.5 59.5 137.3 62.8 140.0 66.0 142.7 69.2 145.5 72.5 148.2 75.6 151.0 78.5 153.7 81.4 156.5 84.0 159.2 86.4 161.9 88.6 164.7 90.6 167.4 92.4 170.2 94.0 172.9 95.4 175.7 96.6 178.4 97.7 181.1 98.6 183.9 99.4 186.6 100.1 189.4 100.7 192.1 101.2 194.9 101.6 197.6 102.0 200.3 102.3 203.1 102.6 205.8 102.8 208.6 103.0 211.3 103.1 214.1 103.3 216.8 103.4 219.5 103.5 222.3 103.6 225.0 103.6 227.8 103.7 230.5 103.7 233.3 103.8 236.0 103.8 red
line 44 104 240 104 dash
line 136 66 144 66 navy
text 133 65.4 "0.5" right size=6.8
text 134 108.4 "1" right size=6.8
text 252 25.4 "z" left bold size=7.4
text 146 117.4 "p" left bold size=7.4
text 44 17.4 "−6" center size=6.4
text 76 17.4 "−4" center size=6.4
text 108 17.4 "−2" center size=6.4
text 140 17.4 "0" center size=6.4
text 172 17.4 "2" center size=6.4
text 204 17.4 "4" center size=6.4
text 236 17.4 "6" center size=6.4
poly 270 82 420 82 420 102 270 102 thin fill=green
text 345 89.3 "p = 0.5 or more: class 1" center bold size=7.4
poly 270 52 420 52 420 72 270 72 thin fill=pink
text 345 59.3 "p below 0.5: class 0" center bold size=7.4
:::

**Odds and logit.** The odds are p/(1 − p). Their logarithm is linear: **ln(p/(1 − p)) = a₀ + a₁x**. This is called the **logit**.

**Decision:** class 1 if p ≥ 0.5 (that is z ≥ 0), else class 0.

**Training.** The coefficients are found with **maximum likelihood**: the probability of the real classes should be as large as possible. There is no closed formula, so a step-by-step method such as gradient descent is used.

:::note Example 9 (Logistic regression)
**Question.** A company selects students by their test mark x. The trained model has a₀ = −3 and a₁ = 0.05. Will students with the marks 50 and 70 be selected? At which mark is p = 0.5?

**Solution.** x = 50: z = −3 + 2.5 = −0.5, p = 1/(1 + e^{0.5}) = **0.378**: not selected.

x = 70: z = −3 + 3.5 = 0.5, p = 1/(1 + e^{−0.5}) = **0.622**: selected.

p = 0.5 for z = 0, so x = 3/0.05 = **60**.
:::

| Point | Linear / multiple regression | Logistic regression |
|---|---|---|
| Output | Any number | Probability, then a class |
| Form | Line or plane | S-shaped curve |
| Training | Least squares | Maximum likelihood |
| Check | MSE, R² | Accuracy, precision, recall |
| Example | Price of a house | Pass or fail |

# 3.11 Introduction to Decision Tree Learning

A **decision tree** is a model for classification (and regression) in the form of a tree of questions.

:::fig Parts of a decision tree
type: draw
size: 450 144
poly 138 117 242 117 242 139 138 139 thin fill=cream
text 190 125.3 "Root node" center bold size=7.6
poly 48 65 152 65 152 87 48 87 thin fill=blue
text 100 73.3 "Decision node" center bold size=7.6
poly 240 65 320 65 320 87 240 87 thin fill=green
text 280 73.3 "Leaf node" center bold size=7.6
poly 14 13 90 13 90 35 14 35 thin fill=green
text 52 21.3 "Leaf node" center bold size=7.6
poly 110 13 186 13 186 35 110 35 thin fill=green
text 148 21.3 "Leaf node" center bold size=7.6
line 174 117 110 87 navy
line 206 117 270 87 navy
line 88 65 58 35 navy
line 112 65 142 35 navy
text 134 102.4 "branch" right italic size=7
text 246 102.4 "branch" left italic size=7
text 340 125.4 "first test, all data" left size=7.2
text 340 73.4 "answer: class" left size=7.2
text 206 21.4 "answer: class" left size=7.2
:::

- **Root node:** the first question, for the whole data set.
- **Decision node (internal node):** a test of one attribute.
- **Branch:** one result of the test.
- **Leaf node:** the class label, the answer.

**One path** from the root to a leaf is a **rule**: the tests are joined by AND. The whole tree is an OR of all paths.

**Two phases:** **building** the tree from the training data (top-down, recursive, greedy), and **using** it: a new object goes from the root to a leaf.

| Advantages | Disadvantages |
|---|---|
| Easy to understand and to explain | Can grow too large: overfitting |
| Works with numbers and categories | Small changes of the data can give another tree |
| Little preparation of the data, no scaling | Greedy: the best tree is not guaranteed |
| Fast classification | Attributes with many values are preferred by information gain |
| Shows which attributes are important | Not good for smooth functions |

**When are decision trees suitable?** When the objects are described by attribute-value pairs, the target has few classes, the rules contain OR, and the data may have some errors or missing values.

## 3.11.1 Entropy and information gain

**Which attribute comes first?** The one that makes the groups as **pure** as possible. **Entropy** measures the impurity of a set T with classes of the shares p₁, p₂, …:

$$ **Entropy(T) = − Σ p_{i} log_{2} p_{i}**

- All objects in one class: entropy **0**. Two classes, half and half: entropy **1**.

:::fig Entropy of a set with two classes
type: draw
size: 450 134
arrow 70 26 230 26 navy
arrow 70 26 70 118 navy
text 234 22.4 "p (share of Yes)" left bold size=7.4
text 70 121.4 "entropy" center bold size=7.4
pline 70.0 26.0 71.6 32.7 73.1 37.7 74.7 42.0 76.2 45.9 77.8 49.5 79.3 52.9 80.9 56.0 82.4 58.9 84.0 61.6 85.6 64.2 87.1 66.7 88.7 69.1 90.2 71.3 91.8 73.4 93.3 75.4 94.9 77.3 96.4 79.1 98.0 80.9 99.6 82.5 101.1 84.1 102.7 85.6 104.2 87.0 105.8 88.3 107.3 89.6 108.9 90.8 110.4 91.9 112.0 93.0 113.6 94.0 115.1 94.9 116.7 95.8 118.2 96.6 119.8 97.4 121.3 98.1 122.9 98.7 124.4 99.3 126.0 99.8 127.6 100.3 129.1 100.7 130.7 101.0 132.2 101.3 133.8 101.6 135.3 101.8 136.9 101.9 138.4 102.0 140.0 102.0 141.6 102.0 143.1 101.9 144.7 101.8 146.2 101.6 147.8 101.3 149.3 101.0 150.9 100.7 152.4 100.3 154.0 99.8 155.6 99.3 157.1 98.7 158.7 98.1 160.2 97.4 161.8 96.6 163.3 95.8 164.9 94.9 166.4 94.0 168.0 93.0 169.6 91.9 171.1 90.8 172.7 89.6 174.2 88.3 175.8 87.0 177.3 85.6 178.9 84.1 180.4 82.5 182.0 80.9 183.6 79.1 185.1 77.3 186.7 75.4 188.2 73.4 189.8 71.3 191.3 69.1 192.9 66.7 194.4 64.2 196.0 61.6 197.6 58.9 199.1 56.0 200.7 52.9 202.2 49.5 203.8 45.9 205.3 42.0 206.9 37.7 208.4 32.7 210.0 26.0 red
line 140 26 140 102 dash
line 70 102 140 102 dash
text 65 99.4 "1" right size=6.6
text 70 15.4 "0" center size=6.6
text 140 15.4 "0.5" center size=6.6
text 210 15.4 "1" center size=6.6
text 270 93.4 "p = 0 or p = 1: pure, entropy 0" left size=7.2
text 270 77.4 "p = 0.5: most mixed, entropy 1" left size=7.2
text 270 61.4 "7 Yes, 3 No: entropy 0.881" left size=7.2
circle 168 93 2.8 thin fill=blue
:::

**Entropy after a split** with attribute A (parts T₁, T₂, …) and the **information gain:**

$$ **Entropy(T, A) = Σ ⟦frac |T_{i}| // |T|⟧ Entropy(T_{i})        Gain(A) = Entropy(T) − Entropy(T, A)**

# 3.12 Decision Tree Induction Algorithms

**General algorithm:**

1. Find the best attribute for the whole training set and put it at the root.
2. Split the data into parts, one for each value (or condition) of this attribute.
3. Repeat steps 1 and 2 for each part.
4. **Stop** if all objects of a part have the same class, if no attribute is left, or if the part is empty or too small. Then make a leaf with the majority class.

| Point | ID3 | C4.5 | CART |
|---|---|---|---|
| **Split measure** | Information gain | Gain ratio | Gini index |
| **Attributes** | Categorical only | Categorical and continuous | Categorical and continuous |
| **Branches** | One for each value | One for each value | Always two (binary) |
| **Missing values** | No | Yes | Yes |
| **Pruning** | No | Yes | Yes |
| **Target** | Class | Class | Class or number |

**Training data for all three algorithms: does a student get a job offer?**

| No. | CGPA | Interactive | Practical knowledge | Communication | Job offer |
|---|---|---|---|---|---|
| 1 | ≥ 9 | Yes | Very good | Good | Yes |
| 2 | ≥ 8 | No | Good | Moderate | Yes |
| 3 | ≥ 9 | No | Average | Poor | No |
| 4 | < 8 | No | Average | Good | No |
| 5 | ≥ 8 | Yes | Good | Moderate | Yes |
| 6 | ≥ 9 | Yes | Good | Moderate | Yes |
| 7 | < 8 | Yes | Good | Poor | No |
| 8 | ≥ 9 | No | Very good | Good | Yes |
| 9 | ≥ 8 | Yes | Good | Good | Yes |
| 10 | ≥ 8 | Yes | Average | Good | Yes |

(Here "≥ 8" means from 8 to below 9.)

## 3.12.1 ID3

ID3 (Iterative Dichotomiser 3, by J. R. Quinlan) takes in every step the attribute with the **largest information gain**.

:::note Example 10 (ID3: find the root and the tree)
**Question.** Build the decision tree with ID3.

**Solution.** **Step 1: entropy of all data.** 7 Yes, 3 No:

Entropy(T) = −0.7 log₂ 0.7 − 0.3 log₂ 0.3 = **0.8813**

**Step 2: gain of each attribute.**

| Attribute | Value: Yes, No | Entropy of the part | Entropy(T, A) | Gain |
|---|---|---|---|---|
| **CGPA** | ≥ 9: 3, 1 | 0.8113 | 4/10 · 0.8113 | |
| | ≥ 8: 4, 0 | 0 | = 0.3245 | **0.5568** |
| | < 8: 0, 2 | 0 | | |
| **Interactive** | Yes: 5, 1 | 0.6500 | 6/10 · 0.65 + 4/10 · 1 | |
| | No: 2, 2 | 1 | = 0.7900 | **0.0913** |
| **Practical** | Very good: 2, 0 | 0 | 5/10 · 0.7219 | |
| | Good: 4, 1 | 0.7219 | + 3/10 · 0.9183 | |
| | Average: 1, 2 | 0.9183 | = 0.6365 | **0.2448** |
| **Communication** | Good: 4, 1 | 0.7219 | 5/10 · 0.7219 | |
| | Moderate: 3, 0 | 0 | = 0.3610 | **0.5203** |
| | Poor: 0, 2 | 0 | | |

**CGPA has the largest gain, so CGPA is the root.**

**Step 3: the branches.** ≥ 8: all Yes, leaf **Yes**. < 8: all No, leaf **No**. ≥ 9: No. 1, 3, 6, 8 with 3 Yes and 1 No, entropy 0.8113.

Gains in this part: Interactive 0.8113 − 0.5 = 0.3113, Practical 0.8113 − 0 = **0.8113**, Communication 0.8113 − 0 = **0.8113**. Two attributes are equally good; we take **Practical knowledge**. Its branches are pure: Very good: Yes, Good: Yes, Average: No.
:::

:::fig The finished ID3 tree
type: draw
size: 450 140
poly 160 113 240 113 240 135 160 135 thin fill=cream
text 200 121.2 "CGPA" center bold size=7.8
poly 30 61 150 61 150 83 30 83 thin fill=blue
text 90 69.3 "Practical knowledge" center bold size=7.4
poly 206 61 254 61 254 83 206 83 thin fill=green
text 230 69.2 "Yes" center bold size=7.8
poly 316 61 364 61 364 83 316 83 thin fill=pink
text 340 69.2 "No" center bold size=7.8
poly 4 9 48 9 48 31 4 31 thin fill=green
text 26 17.2 "Yes" center bold size=7.8
poly 68 9 112 9 112 31 68 31 thin fill=green
text 90 17.2 "Yes" center bold size=7.8
poly 132 9 176 9 176 31 132 31 thin fill=pink
text 154 17.2 "No" center bold size=7.8
line 176 113 104 83 navy
line 206 113 226 83 navy
line 224 113 326 83 navy
text 128 98.4 "9 or more" right size=7
text 222 94.4 "8 to below 9" left size=7
text 296 98.4 "below 8" left size=7
line 70 61 32 31 navy
line 90 61 90 31 navy
line 110 61 148 31 navy
text 44 46.4 "very good" right size=6.8
text 94 41.4 "good" left size=6.8
text 134 46.4 "average" left size=6.8
:::

**Rules from the tree:** IF CGPA ≥ 9 AND Practical knowledge = Average THEN No; IF CGPA is from 8 to below 9 THEN Yes; and so on. A new student with CGPA 9.2 and good practical knowledge gets **Yes**.

## 3.12.2 C4.5

C4.5 is the improved ID3. Information gain prefers attributes with many values: an attribute such as the roll number splits the data into parts with one object each, which is useless. C4.5 divides the gain by the **split information**:

$$ **Split_Info(T, A) = − Σ ⟦frac |T_{i}| // |T|⟧ log_{2} ⟦frac |T_{i}| // |T|⟧        Gain_Ratio(A) = ⟦frac Gain(A) // Split_Info(T, A)⟧**

:::note Example 11 (C4.5: gain ratio)
**Question.** Find the root of the same data with C4.5.

**Solution.** CGPA splits into parts of 4, 4 and 2: Split_Info = −0.4 log₂ 0.4 − 0.4 log₂ 0.4 − 0.2 log₂ 0.2 = 1.5219.

| Attribute | Parts | Split_Info | Gain | Gain ratio |
|---|---|---|---|---|
| **CGPA** | 4, 4, 2 | 1.5219 | 0.5568 | **0.3658** |
| **Interactive** | 6, 4 | 0.9710 | 0.0913 | 0.0940 |
| **Practical** | 2, 5, 3 | 1.4855 | 0.2448 | 0.1648 |
| **Communication** | 5, 3, 2 | 1.4855 | 0.5203 | 0.3503 |

**CGPA is the root again.**
:::

**Continuous attributes in C4.5.** Sort the values. For each place between two neighbors test the split "≤ limit" and "> limit" and take the limit with the largest gain.

:::note Example 12 (Continuous attribute)
**Question.** CGPA with job offer (Y/N): 9.5 Y, 8.2 Y, 9.3 N, 7.6 N, 8.4 Y, 9.1 Y, 7.5 N, 9.6 Y, 8.6 Y, 8.3 Y. Find the best limit.

**Solution.** Sorted: 7.5 N, 7.6 N, 8.2 Y, 8.3 Y, 8.4 Y, 8.6 Y, 9.1 Y, 9.3 N, 9.5 Y, 9.6 Y. Entropy of all: 0.8813.

| Limit (middle) | ≤ limit: Y, N | > limit: Y, N | Entropy after split | Gain |
|---|---|---|---|---|
| 7.55 | 0, 1 | 7, 2 | 0.6878 | 0.1935 |
| **7.9** | 0, 2 | 7, 1 | 0.4349 | **0.4464** |
| 8.25 | 1, 2 | 6, 1 | 0.6897 | 0.1916 |
| 8.35 | 2, 2 | 5, 1 | 0.7900 | 0.0913 |
| 9.4 | 5, 3 | 2, 0 | 0.7635 | 0.1178 |

The other limits give less than 0.06. **Best split: CGPA ≤ 7.9 and CGPA > 7.9.**
:::

## 3.12.3 CART

CART (Classification And Regression Trees) always makes **binary** splits. For classes it uses the **Gini index**:

$$ **Gini(T) = 1 − Σ p_{i}²        Gini(T, A) = ⟦frac |S_{1}| // |T|⟧ Gini(S_{1}) + ⟦frac |S_{2}| // |T|⟧ Gini(S_{2})**

The best split has the **smallest Gini(T, A)**, that is the largest ΔGini = Gini(T) − Gini(T, A). For an attribute with three values all ways of making two groups are tested.

:::note Example 13 (CART: Gini index)
**Question.** Find the first split of the same data with CART.

**Solution.** Gini(T) = 1 − 0.7² − 0.3² = **0.42**.

CGPA has three possible splits:

| Split | Group 1: Yes, No | Group 2: Yes, No | Gini(T, A) |
|---|---|---|---|
| {< 8} and {≥ 8, ≥ 9} | 0, 2 | 7, 1 | 2/10 · 0 + 8/10 · (1 − 0.875² − 0.125²) = **0.175** |
| {≥ 8} and {≥ 9, < 8} | 4, 0 | 3, 3 | 0 + 6/10 · 0.5 = 0.300 |
| {≥ 9} and {≥ 8, < 8} | 3, 1 | 4, 2 | 4/10 · 0.375 + 6/10 · 0.444 = 0.417 |

Best split of each attribute:

| Attribute | Best split | Gini(T, A) | ΔGini |
|---|---|---|---|
| **CGPA** | {< 8} and the rest | **0.175** | **0.245** |
| **Interactive** | {Yes} and {No} | 0.367 | 0.053 |
| **Practical** | {Average} and the rest | 0.305 | 0.115 |
| **Communication** | {Poor} and the rest | **0.175** | **0.245** |

CGPA and Communication are equally good. We take **CGPA**: the branch {< 8} is a leaf **No**, and the other 8 students are split further.
:::

## 3.12.4 Regression trees

If the target is a number, the split should make the values in each part as equal as possible. We use the **standard deviation** instead of the entropy. The best attribute has the largest **standard deviation reduction**: SDR = s(T) − Σ(|T_{i}|/|T|) · s(T_{i}). A leaf gives the **mean** of its values.

:::note Example 14 (Regression tree)
**Question.** Score of six students:

| Study | High | High | High | Low | Low | Low |
|---|---|---|---|---|---|---|
| **Attendance** | Good | Poor | Good | Good | Poor | Good |
| **Score** | 80 | 90 | 85 | 40 | 50 | 45 |

Which attribute is the root?

**Solution.** Standard deviation of all scores (mean 65): **20.41**.

- **Study:** High 80, 90, 85: s = 4.08. Low 40, 50, 45: s = 4.08. Weighted: 4.08. SDR = 20.41 − 4.08 = **16.33**.
- **Attendance:** Good 80, 85, 40, 45: s = 20.16. Poor 90, 50: s = 20. Weighted: 20.10. SDR = **0.31**.

**Study** is the root. Predictions of the leaves: High: **85**, Low: **45**.
:::

## 3.12.5 Overfitting and pruning

A full tree can learn the noise of the training data. **Pruning** makes it smaller:

- **Pre-pruning:** stop early, for example at a maximum depth or if a part has too few objects.
- **Post-pruning:** build the full tree, then replace weak subtrees by leaves as long as the error on validation data does not become larger.

:::note Common mistakes in this module
- Forgetting the square root or a feature in the Euclidean distance.
- Taking the largest distances instead of the smallest ones in k-NN.
- Not normalising the weights in weighted k-NN although the question asks for it.
- Calling logistic regression a method for predicting numbers. It is a classifier.
- Mixing up a₀ and a₁. First the slope a₁, then the intercept a₀.
- Using log to the base 10 for the entropy. The base is 2: log₂ x = log₁₀ x / 0.3010.
- Forgetting the factors |T_{i}|/|T| in the entropy after the split.
- Choosing the largest Gini index. The smallest value (largest reduction) is best.
- Making more than two branches in CART.
:::

# 3.13 Practice (with answers)

:::panel
1. Distance between (1, 2, 2) and (3, 5, 8)? **Answer:** 7
2. Neighbors with d = 1 (A), 2 (B), 2 (B). Result of k-NN and of weighted k-NN with k = 3? **Answer:** k-NN: B; weighted: A has 0.5 and B has 0.5, a tie
3. Centroid of (2, 4), (4, 8), (6, 3)? **Answer:** (4, 5)
4. Find the regression line for (1, 2), (2, 4), (3, 6). **Answer:** y = 2x
5. SSE = 4 and Σ(y − mean)² = 40. R²? **Answer:** 0.9
6. z = 0 in logistic regression. Which p? **Answer:** 0.5
7. p = 0.8. Find the odds and the logit. **Answer:** 4 and 1.386
8. Entropy of a set with 4 Yes and 4 No? **Answer:** 1
9. Entropy of a set with 9 Yes and 5 No? **Answer:** 0.940
10. Gini index of a set with 3 Yes and 1 No? **Answer:** 0.375
11. Gain = 0.4, parts of 5 and 5. Gain ratio? **Answer:** 0.4
:::

# Quick Revision

:::panel
- Lazy learning stores the data; eager learning builds a model.
- k-NN: k smallest distances, majority class. Weighted: w = 1/d, normalise, add for each class.
- Nearest centroid: distance to the class means.
- LWR: weights exp(−(x_{i} − x)²/(2τ²)), new line for each query.
- OLS: a₁ = (mean(xy) − mean(x)·mean(y))/(mean(x²) − mean(x)²), a₀ = mean(y) − a₁·mean(x).
- Matrix form: a = (X^{T}X)^{−1}X^{T}y for linear, multiple and polynomial regression.
- R² = 1 − SSE/SST. RMSE = √MSE.
- Logistic: p = 1/(1 + e^{−z}), logit = ln(p/(1 − p)).
- Decision tree: root, decision nodes, branches, leaves; path = rule.
- Entropy = −Σp log₂ p. Gain = entropy before − entropy after.
- ID3: gain. C4.5: gain ratio, continuous attributes. CART: Gini, binary splits.
- Regression tree: standard deviation reduction. Pruning against overfitting.
:::

# 3.14 Important Exam Questions

:::panel
1. Compare instance-based and model-based learning.
2. Explain the k-NN algorithm. Classify a test object with given data and k = 3.
3. Explain the weighted k-NN algorithm and apply it to given data.
4. Explain the nearest centroid classifier with an example.
5. Explain locally weighted regression. Compare it with linear regression.
6. What is regression? Explain the types of regression and its limits.
7. Derive the formulas of the least squares line. Find the line and R² for given data.
8. Explain multiple linear regression and polynomial regression with examples.
9. Explain logistic regression. Compare multiple linear regression and logistic regression.
10. Explain the structure, the advantages and the disadvantages of decision trees.
11. Define entropy and information gain. Build a tree with ID3 for given data.
12. Explain C4.5, gain ratio and the handling of continuous attributes.
13. Explain CART with the Gini index for given data.
14. Explain regression trees and pruning.
:::
