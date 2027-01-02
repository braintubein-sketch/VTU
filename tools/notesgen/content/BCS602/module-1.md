---
code: BCS602
subject: Machine Learning
scheme: VTU 2022 Scheme
module: 1
title: Introduction and Understanding Data – 1
syllabus: Introduction: Need for Machine Learning, Machine Learning Explained, Machine Learning in Relation to other Fields, Types of Machine Learning, Challenges of Machine Learning, Machine Learning Process, Machine Learning Applications. Understanding Data – 1: Introduction, Big Data Analysis Framework, Descriptive Statistics, Univariate Data Analysis and Visualization. (Textbook: S. Sridhar and M. Vijayalakshmi, Machine Learning, Oxford University Press, chapters 1 and 2 (2.1 to 2.5)) 
---

# 1.1 Need for Machine Learning

Companies, hospitals, banks and phones store huge amounts of **data** every day. Data alone is not useful. It becomes useful only when we find the **patterns** in it and use them for decisions. People cannot read millions of records, so a machine must do it. This is the reason for **machine learning (ML)**.

**Three reasons why machine learning is popular today:**

1. **High volume of data.** Sites such as video and shopping platforms collect data from millions of users. Much more data is available for training than before.
2. **Cheap storage and hardware.** The cost of storing, moving and processing data has fallen, and fast processors are easy to rent.
3. **Better algorithms.** Good learning algorithms, especially for deep learning, are ready to use in free libraries.

**The knowledge pyramid.** Raw facts become more valuable at every step.

:::fig The knowledge pyramid
type: draw
size: 450 136
poly 152.1 128 177.9 128 198.5 104 131.5 104 thin fill=pink
text 165 113.4 "Wisdom" center bold size=7.4
text 300 113.4 "decide well" left size=7.4
line 192.2 116 294 116 dash
poly 131.5 104 198.5 104 219.2 80 110.8 80 thin fill=lav
text 165 89.4 "Intelligence" center bold size=7.4
text 300 89.4 "use the knowledge" left size=7.4
line 212.8 92 294 92 dash
poly 110.8 80 219.2 80 239.8 56 90.2 56 thin fill=green
text 165 65.4 "Knowledge" center bold size=7.4
text 300 65.4 "patterns and trends" left size=7.4
line 233.5 68 294 68 dash
poly 90.2 56 239.8 56 260.4 32 69.6 32 thin fill=cream
text 165 41.4 "Information" center bold size=7.4
text 300 41.4 "processed data" left size=7.4
line 254.1 44 294 44 dash
poly 69.6 32 260.4 32 281.1 8 48.9 8 thin fill=blue
text 165 17.4 "Data" center bold size=7.4
text 300 17.4 "raw facts" left size=7.4
line 274.8 20 294 20 dash
:::

| Level | Meaning | Example: a shop |
|---|---|---|
| **Data** | Raw facts: numbers, text, pictures | 500 bills of one day |
| **Information** | Processed data that answers a question | Most sold item is milk |
| **Knowledge** | Condensed information: patterns, trends | Milk sells more on rainy days |
| **Intelligence** | Knowledge that is used for an action | Order more milk before rain |
| **Wisdom** | Mature decision making; so far a human ability | Should the shop open a second branch? |

Machine learning works in the middle of this pyramid: it turns data and information into **knowledge** that supports decisions.

# 1.2 Machine Learning Explained

**Meaning.** Machine learning is a part of artificial intelligence in which a computer learns from data, without being programmed with every rule.

**Two well-known views:**

- **Arthur Samuel:** it is the field of study that gives a computer the ability to learn although nobody has programmed the solution step by step.
- **Tom Mitchell:** a program learns from **experience E** for a **task T** with a **performance measure P**, if its performance at T, measured by P, improves with E.

| Problem | Task T | Performance P | Experience E |
|---|---|---|---|
| Spam filter | Decide: spam or not spam | Share of mails that are classified correctly | Mails that users have marked |
| Chess program | Play chess | Share of games won | Games played against itself |
| Self-driving car | Drive on a road | Distance without a mistake | Pictures and steering commands of a human driver |
| Handwriting reader | Recognise written words | Share of words read correctly | Pictures of words with their meaning |

**Ordinary programming and machine learning:**

:::fig In machine learning the computer finds the rules from data and answers
type: draw
size: 450 116
poly 11 84 73 84 73 108 11 108 thin fill=blue
text 42 93.3 "Data" center bold size=7.4
poly 11 46 73 46 73 70 11 70 thin fill=cream
text 42 59.6 "Program" center bold size=7.4
text 42 51 "(rules)" center bold size=7.4
poly 97 59 151 59 151 95 97 95 thin fill=grey
text 124 74.4 "Computer" center bold size=7.2
arrow 73 96 97 84 navy
arrow 73 58 97 70 navy
arrow 151 77 166 77 navy
poly 166 64 216 64 216 90 166 90 thin fill=green
text 191 74.4 "Output" center bold size=7.2
text 114 21.4 "(a) conventional programming" center bold size=7.2
poly 237 84 299 84 299 108 237 108 thin fill=blue
text 268 93.3 "Data" center bold size=7.4
poly 237 46 299 46 299 70 237 70 thin fill=pink
text 268 59.6 "Known" center bold size=7.4
text 268 51 "answers" center bold size=7.4
poly 323 59 377 59 377 95 323 95 thin fill=grey
text 350 74.4 "Computer" center bold size=7.2
arrow 299 96 323 84 navy
arrow 299 58 323 70 navy
arrow 377 77 392 77 navy
poly 392 64 442 64 442 90 392 90 thin fill=green
text 417 78.7 "Model" center bold size=7.2
text 417 70.1 "(rules)" center bold size=7.2
text 340 21.4 "(b) machine learning" center bold size=7.2
:::

In **conventional programming** a person writes the logic. In a field such as face recognition nobody can write all rules. In **machine learning** we give the data and the known answers, and the computer finds the rules. The result is called a **model**.

**A model** is a short description of the patterns in the data. It can have the form of

1. a **mathematical equation**, for example y = 2.2x + 0.4,
2. a **diagram**, for example a tree or a graph,
3. **logical rules** of the type if … then … else,
4. **groups**, which are called clusters.

**Pattern and model.** A pattern is local and holds only for some of the data. A model is global and fits the whole data set. Example: one spam mail with the word "lottery" shows a pattern, but a model can decide for every mail.

**Learning in humans and in machines:**

:::fig Learning of a person and of a machine
type: draw
size: 450 98
poly 10 60 88 60 88 88 10 88 thin fill=cream
text 49 71.4 "Experience" center bold size=7.2
arrow 88 74 127.3 74 navy
poly 127.3 60 205.3 60 205.3 88 127.3 88 thin fill=cream
text 166.3 75.7 "Learn from" center bold size=7.2
text 166.3 67.1 "it" center bold size=7.2
arrow 205.3 74 244.7 74 navy
poly 244.7 60 322.7 60 322.7 88 244.7 88 thin fill=cream
text 283.7 75.7 "Use in a" center bold size=7.2
text 283.7 67.1 "new case" center bold size=7.2
arrow 322.7 74 362 74 navy
poly 362 60 440 60 440 88 362 88 thin fill=cream
text 401 75.7 "Learn from" center bold size=7.2
text 401 67.1 "mistakes" center bold size=7.2
text 225 93.4 "Person" center bold size=7.4
poly 10 6 88 6 88 34 10 34 thin fill=blue
text 49 17.4 "Data" center bold size=7.2
arrow 88 20 127.3 20 navy
poly 127.3 6 205.3 6 205.3 34 127.3 34 thin fill=blue
text 166.3 21.7 "Abstract:" center bold size=7.2
text 166.3 13.1 "build a model" center bold size=7.2
arrow 205.3 20 244.7 20 navy
poly 244.7 6 322.7 6 322.7 34 244.7 34 thin fill=blue
text 283.7 21.7 "Generalise:" center bold size=7.2
text 283.7 13.1 "test new data" center bold size=7.2
arrow 322.7 20 362 20 navy
poly 362 6 440 6 440 34 362 34 thin fill=blue
text 401 21.7 "Evaluate and" center bold size=7.2
text 401 13.1 "correct" center bold size=7.2
text 225 40.4 "Machine" center bold size=7.4
:::

# 1.3 Machine Learning in Relation to Other Fields

:::fig Machine learning and its neighbours
type: draw
size: 450 134
poly 232 68 231.4 74.5 229.6 80.9 226.5 87.2 222.3 93.2 217 99 210.6 104.4 203.2 109.5 194.9 114.1 185.8 118.2 176 121.7 165.6 124.6 154.6 127 143.3 128.6 131.7 129.7 120 130 108.3 129.7 96.7 128.6 85.4 127 74.4 124.6 64 121.7 54.2 118.2 45.1 114.1 36.8 109.5 29.4 104.4 23 99 17.7 93.2 13.5 87.2 10.4 80.9 8.6 74.5 8 68 8.6 61.5 10.4 55.1 13.5 48.8 17.7 42.8 23 37 29.4 31.6 36.8 26.5 45.1 21.9 54.2 17.8 64 14.3 74.4 11.4 85.4 9 96.7 7.4 108.3 6.3 120 6 131.7 6.3 143.3 7.4 154.6 9 165.6 11.4 176 14.3 185.8 17.8 194.9 21.9 203.2 26.5 210.6 31.6 217 37 222.3 42.8 226.5 48.8 229.6 55.1 231.4 61.5 thin fill=blue
poly 204 58 203.5 62.6 202.2 67.1 199.9 71.6 196.7 75.9 192.7 80 188 83.9 182.4 87.4 176.2 90.7 169.4 93.6 162 96.1 154.2 98.2 146 99.8 137.5 101 128.8 101.8 120 102 111.2 101.8 102.5 101 94 99.8 85.8 98.2 78 96.1 70.6 93.6 63.8 90.7 57.6 87.4 52 83.9 47.3 80 43.3 75.9 40.1 71.6 37.8 67.1 36.5 62.6 36 58 36.5 53.4 37.8 48.9 40.1 44.4 43.3 40.1 47.3 36 52 32.1 57.6 28.6 63.8 25.3 70.6 22.4 78 19.9 85.8 17.8 94 16.2 102.5 15 111.2 14.2 120 14 128.8 14.2 137.5 15 146 16.2 154.2 17.8 162 19.9 169.4 22.4 176.2 25.3 182.4 28.6 188 32.1 192.7 36 196.7 40.1 199.9 44.4 202.2 48.9 203.5 53.4 thin fill=cream
poly 172 46 171.7 48.5 170.9 51 169.5 53.4 167.5 55.8 165 58 162.1 60.1 158.6 62.1 154.8 63.8 150.6 65.4 146 66.8 141.2 67.9 136.1 68.8 130.8 69.5 125.4 69.9 120 70 114.6 69.9 109.2 69.5 103.9 68.8 98.8 67.9 94 66.8 89.4 65.4 85.2 63.8 81.4 62.1 77.9 60.1 75 58 72.5 55.8 70.5 53.4 69.1 51 68.3 48.5 68 46 68.3 43.5 69.1 41 70.5 38.6 72.5 36.2 75 34 77.9 31.9 81.4 29.9 85.2 28.2 89.4 26.6 94 25.2 98.8 24.1 103.9 23.2 109.2 22.5 114.6 22.1 120 22 125.4 22.1 130.8 22.5 136.1 23.2 141.2 24.1 146 25.2 150.6 26.6 154.8 28.2 158.6 29.9 162.1 31.9 165 34 167.5 36.2 169.5 38.6 170.9 41 171.7 43.5 thin fill=green
text 120 115.4 "Artificial intelligence" center bold size=7.4
text 120 85.4 "Machine learning" center bold size=7.4
text 120 43.4 "Deep learning" center bold size=7.4
poly 430 84 429.5 88.6 428.1 93.1 425.7 97.6 422.4 101.9 418.2 106 413.2 109.9 407.4 113.4 400.9 116.7 393.7 119.6 386 122.1 377.8 124.2 369.2 125.8 360.3 127 351.2 127.8 342 128 332.8 127.8 323.7 127 314.8 125.8 306.2 124.2 298 122.1 290.3 119.6 283.1 116.7 276.6 113.4 270.8 109.9 265.8 106 261.6 101.9 258.3 97.6 255.9 93.1 254.5 88.6 254 84 254.5 79.4 255.9 74.9 258.3 70.4 261.6 66.1 265.8 62 270.8 58.1 276.6 54.6 283.1 51.3 290.3 48.4 298 45.9 306.2 43.8 314.8 42.2 323.7 41 332.8 40.2 342 40 351.2 40.2 360.3 41 369.2 42.2 377.8 43.8 386 45.9 393.7 48.4 400.9 51.3 407.4 54.6 413.2 58.1 418.2 62 422.4 66.1 425.7 70.4 428.1 74.9 429.5 79.4 thin fill=lav
text 342 107.4 "Data science" center bold size=7.4
poly 273 78 335 78 335 94 273 94 thin fill=white
text 304 83.4 "Big data" center size=7.2
poly 349 78 411 78 411 94 349 94 thin fill=white
text 380 83.4 "Data mining" center size=7.2
poly 273 56 335 56 335 72 273 72 thin fill=white
text 304 61.4 "Statistics" center size=7.2
poly 349 56 411 56 411 72 349 72 thin fill=white
text 380 61.4 "Analytics" center size=7.2
arrow 206 64 262 72 navy
arrow 262 84 210 80 navy
text 342 23.4 "Data science uses machine learning as a tool." center size=7
text 342 11.4 "It gives machine learning its data." center size=7
:::

**1. Artificial intelligence (AI).** AI wants to build **intelligent agents**: systems that see, think and act. ML is a branch of AI. It is the part that learns from examples. **Deep learning** is a branch of ML that uses neural networks with many layers.

**2. Data science, big data, data mining, data analytics and pattern recognition.**

| Field | What it does | Relation to ML |
|---|---|---|
| **Data science** | Collects, cleans, analyses and explains data | Umbrella term; ML is one of its tools |
| **Big data** | Handles data of great volume, variety and velocity | Gives ML its training data |
| **Data mining** | Digs out hidden patterns of a given database | Uses the same algorithms; aim is discovery, aim of ML is prediction |
| **Data analytics** | Extracts useful knowledge from data for decisions | Predictive analytics is close to ML |
| **Pattern recognition** | Finds and classifies patterns with the help of ML | An application of ML in engineering |

**3. Statistics.** Statistics starts with a **hypothesis** and tests whether the data support it. It needs strong assumptions about the data and much mathematical knowledge. ML has fewer assumptions. It looks for patterns first and uses tools and automation. Many people say that ML is the modern, automatic form of statistics.

| Point | Statistics | Machine learning |
|---|---|---|
| Start | A hypothesis and a model chosen by a person | The data |
| Aim | Explain the relation between variables | Predict new cases well |
| Assumptions | Many (normal data, independence, …) | Few |
| Data size | Often small samples | Often very large |
| Check | Tests of significance, confidence intervals | Error on test data |

# 1.4 Types of Machine Learning

**Data words first.**

- **Labelled data:** every example has a known answer, the **label** or **target**. Example: a photo with the word "cat".
- **Unlabelled data:** only the inputs are known, no answer.
- **Attribute** or **feature:** a measured property, for example height. **Instance** or **sample:** one row of the table.

:::fig Types of machine learning
type: draw
size: 450 130
poly 170 106 280 106 280 126 170 126 thin fill=grey
text 225 113.2 "Machine learning" center bold size=7.8
line 225 106 225 97 navy
line 56 97 56 90 navy
poly 6 68 106 68 106 90 6 90 thin fill=blue
text 56 76.3 "Supervised" center bold size=7.6
poly 6 17 106 17 106 59 6 59 thin fill=white
text 56 39.7 "Classification" center size=7.1
text 56 31.1 "Regression" center size=7.1
line 56 68 56 59 navy
line 225 106 225 97 navy
line 168 97 168 90 navy
poly 118 68 218 68 218 90 118 90 thin fill=green
text 168 76.3 "Unsupervised" center bold size=7.6
poly 118 17 218 17 218 59 118 59 thin fill=white
text 168 44 "Clustering" center size=7.1
text 168 35.4 "Dimensionality reduction" center size=7.1
text 168 26.8 "Association rules" center size=7.1
line 168 68 168 59 navy
line 225 106 225 97 navy
line 282 97 282 90 navy
poly 232 68 332 68 332 90 232 90 thin fill=cream
text 282 76.3 "Semi-supervised" center bold size=7.6
poly 232 17 332 17 332 59 232 59 thin fill=white
text 282 39.7 "Few labels +" center size=7.1
text 282 31.1 "many unlabelled data" center size=7.1
line 282 68 282 59 navy
line 225 106 225 97 navy
line 394 97 394 90 navy
poly 344 68 444 68 444 90 344 90 thin fill=pink
text 394 76.3 "Reinforcement" center bold size=7.6
poly 344 17 444 17 444 59 344 59 thin fill=white
text 394 39.7 "Agent learns from" center size=7.1
text 394 31.1 "reward and penalty" center size=7.1
line 394 68 394 59 navy
line 56 97 394 97 navy
text 56 7.4 "labels" center bold size=7.2
text 168 7.4 "no labels" center bold size=7.2
text 282 7.4 "some labels" center bold size=7.2
text 394 7.4 "rewards" center bold size=7.2
:::

## 1.4.1 Supervised learning

A **teacher** is present: the training data have labels. The algorithm learns a function from input to label. In the **training** stage it sees the labelled data. In the **testing** stage it gets new data and predicts the label.

:::fig Supervised learning: training and testing
type: draw
size: 450 122
poly 12 79 92 79 92 105 12 105 thin fill=blue
text 52 93.7 "Labelled data" center bold size=7.2
text 52 85.1 "(training)" center bold size=7.2
arrow 92 92 126 92 navy
poly 126 79 206 79 206 105 126 105 thin fill=cream
text 166 93.6 "Learning" center bold size=7.4
text 166 85 "algorithm" center bold size=7.4
arrow 206 92 240 92 navy
poly 240 79 320 79 320 105 240 105 thin fill=green
text 280 93.6 "Model" center bold size=7.4
text 280 85 "(classifier)" center bold size=7.4
poly 12 25 92 25 92 51 12 51 thin fill=grey
text 52 39.7 "New data" center bold size=7.2
text 52 31.1 "without label" center bold size=7.2
line 92 38 280 38 navy
arrow 280 38 280 79 navy
arrow 320 92 356 92 navy
poly 357 79 431 79 431 105 357 105 thin fill=pink
text 394 93.6 "Predicted" center bold size=7.4
text 394 85 "label" center bold size=7.4
text 166 110.4 "training stage" center italic size=7
text 186 41.4 "testing stage" center italic size=7
:::

| Point | Classification | Regression |
|---|---|---|
| **Output** | A class (category) | A number |
| **Examples** | Spam or not, disease or not, type of a flower | Price of a house, rainfall, marks |
| **Algorithms** | Decision tree, naïve Bayes, k-NN, support vector machine, neural network, logistic regression | Linear, multiple and polynomial regression, regression tree |
| **Measure** | Accuracy, precision, recall | Mean squared error, R² |

## 1.4.2 Unsupervised learning

There is **no teacher** and no label. The algorithm finds the structure of the data by itself, by grouping similar objects. This is learning by observation.

- **Cluster analysis:** divide the objects into groups (clusters). Objects in the same group are similar, objects in different groups are different. Examples: groups of customers, parts of a medical picture.
- **Dimensionality reduction:** describe data with many features by a few new features, for example with principal component analysis (PCA).
- **Association rules:** find items that occur together, for example bread and butter in a shopping basket.

| Point | Supervised | Unsupervised |
|---|---|---|
| Supervisor | Present | Absent |
| Data | Labelled | Not labelled |
| Output | Class or number for a new input | Groups, patterns |
| Typical tasks | Classification, regression | Clustering, reduction |
| Check of the result | Easy: compare with the labels | Harder: no right answer is known |
| Example | Predict pass or fail from old results | Group students by their habits |

## 1.4.3 Semi-supervised learning

Labels are expensive: a doctor must look at every X-ray picture. So there are often **few labelled** and **many unlabelled** data. Semi-supervised learning first gives **pseudo-labels** to the unlabelled data with a model that was trained on the labelled part. Then it trains again with all data.

## 1.4.4 Reinforcement learning

An **agent** learns by trial and error. It performs an **action** in an **environment** and gets a **reward** or a **penalty**. It learns the actions that bring the largest total reward. Nobody tells it the right action. Examples: a robot that learns to walk, a program that learns a game, a grid world with a goal and danger cells (Module 5).

| Type | Data | Feedback | Example |
|---|---|---|---|
| Supervised | Labelled | Right answer for each example | Spam filter |
| Unsupervised | Unlabelled | None | Customer groups |
| Semi-supervised | Few labels, much unlabelled | Right answer for a few | X-ray pictures |
| Reinforcement | Made by acting | Reward or penalty, often late | Game player |

# 1.5 Challenges of Machine Learning

1. **Ill-posed problems.** A problem is **well-posed** if its description is complete and it has one clear solution. Many ML problems are **ill-posed**: several models fit the same data.
2. **Large amount of good data.** ML needs many examples, and they must be correct, complete and typical for the later use.
3. **Computation power.** Big data and deep networks need GPUs (graphics processors) or TPUs (tensor processors), much memory and much time.
4. **Complexity of the algorithms.** Choosing, comparing and tuning algorithms needs knowledge of mathematics and of the field.
5. **Bias and variance.** They cause underfitting and overfitting.

:::note Example 1 (An ill-posed problem)
**Question.** The data (x₁, x₂, y) = (1, 1, 1), (2, 1, 2), (3, 1, 3), (4, 1, 4), (5, 1, 5) are given. What is the rule for y?

**Solution.** **y = x₁ · x₂** fits every row. But **y = x₁ / x₂** fits every row too, and so does y = x₁ + x₂ − 1. The data cannot decide between the three rules, because x₂ is always 1. The problem is ill-posed. More examples with other values of x₂, or a preference for simple models, are needed.
:::

**Bias and variance:**

- **Bias** is the error of a model that is too simple. It misses the pattern even in the training data. Result: **underfitting**.
- **Variance** is the error of a model that is too complicated. It learns the noise of the training data and changes strongly with other training data. Result: **overfitting**: very good on training data, bad on new data.
- A good model has a balance between both. This is the **bias-variance trade-off**.

:::fig Underfitting, a good model and overfitting
type: draw
size: 450 120
arrow 18 28 130 28 navy
arrow 18 28 18 112 navy
text 134 24.4 "" left bold size=7.4
text 18 115.4 "" center bold size=7.4
pline 24.0 60.9 25.1 61.3 26.2 61.7 27.3 62.2 28.4 62.6 29.5 63.0 30.6 63.4 31.7 63.9 32.8 64.3 33.9 64.7 35.0 65.1 36.1 65.6 37.2 66.0 38.3 66.4 39.4 66.8 40.5 67.3 41.6 67.7 42.7 68.1 43.8 68.5 44.9 69.0 46.0 69.4 47.1 69.8 48.2 70.3 49.3 70.7 50.4 71.1 51.5 71.5 52.6 72.0 53.7 72.4 54.8 72.8 55.9 73.2 57.0 73.7 58.1 74.1 59.2 74.5 60.3 74.9 61.4 75.4 62.5 75.8 63.6 76.2 64.7 76.6 65.8 77.1 66.9 77.5 68.0 77.9 69.1 78.3 70.2 78.8 71.3 79.2 72.4 79.6 73.6 80.1 74.7 80.5 75.8 80.9 76.9 81.3 78.0 81.8 79.1 82.2 80.2 82.6 81.3 83.0 82.4 83.5 83.5 83.9 84.6 84.3 85.7 84.7 86.8 85.2 87.9 85.6 89.0 86.0 90.1 86.4 91.2 86.9 92.3 87.3 93.4 87.7 94.5 88.1 95.6 88.6 96.7 89.0 97.8 89.4 98.9 89.8 100.0 90.3 101.1 90.7 102.2 91.1 103.3 91.6 104.4 92.0 105.5 92.4 106.6 92.8 107.7 93.3 108.8 93.7 109.9 94.1 111.0 94.5 112.1 95.0 113.2 95.4 114.3 95.8 115.4 96.2 116.5 96.7 117.6 97.1 118.7 97.5 119.8 97.9 120.9 98.4 122.0 98.8 red
circle 24 50.1 2 thin fill=blue
circle 38 59.8 2 thin fill=blue
circle 52 81.3 2 thin fill=blue
circle 66 82.7 2 thin fill=blue
circle 80 96 2 thin fill=blue
circle 94 89.3 2 thin fill=blue
circle 108 95.1 2 thin fill=blue
circle 122 84.5 2 thin fill=blue
text 74 9.4 "(a) underfitting: high bias" center bold size=7.2
arrow 166 28 278 28 navy
arrow 166 28 166 112 navy
text 282 24.4 "" left bold size=7.4
text 166 115.4 "" center bold size=7.4
pline 172.0 48.0 173.1 49.4 174.2 50.8 175.3 52.2 176.4 53.6 177.5 54.9 178.6 56.2 179.7 57.5 180.8 58.8 181.9 60.0 183.0 61.3 184.1 62.5 185.2 63.6 186.3 64.8 187.4 65.9 188.5 67.0 189.6 68.1 190.7 69.2 191.8 70.2 192.9 71.2 194.0 72.2 195.1 73.2 196.2 74.1 197.3 75.1 198.4 76.0 199.5 76.9 200.6 77.7 201.7 78.5 202.8 79.4 203.9 80.2 205.0 80.9 206.1 81.7 207.2 82.4 208.3 83.1 209.4 83.8 210.5 84.4 211.6 85.0 212.7 85.7 213.8 86.2 214.9 86.8 216.0 87.3 217.1 87.9 218.2 88.3 219.3 88.8 220.4 89.3 221.6 89.7 222.7 90.1 223.8 90.5 224.9 90.8 226.0 91.2 227.1 91.5 228.2 91.8 229.3 92.0 230.4 92.3 231.5 92.5 232.6 92.7 233.7 92.9 234.8 93.0 235.9 93.2 237.0 93.3 238.1 93.4 239.2 93.4 240.3 93.5 241.4 93.5 242.5 93.5 243.6 93.4 244.7 93.4 245.8 93.3 246.9 93.2 248.0 93.1 249.1 93.0 250.2 92.8 251.3 92.6 252.4 92.4 253.5 92.2 254.6 91.9 255.7 91.6 256.8 91.3 257.9 91.0 259.0 90.7 260.1 90.3 261.2 89.9 262.3 89.5 263.4 89.0 264.5 88.6 265.6 88.1 266.7 87.6 267.8 87.1 268.9 86.5 270.0 85.9 green
circle 172 50.1 2 thin fill=blue
circle 186 59.8 2 thin fill=blue
circle 200 81.3 2 thin fill=blue
circle 214 82.7 2 thin fill=blue
circle 228 96 2 thin fill=blue
circle 242 89.3 2 thin fill=blue
circle 256 95.1 2 thin fill=blue
circle 270 84.5 2 thin fill=blue
text 222 9.4 "(b) good balance" center bold size=7.2
arrow 314 28 426 28 navy
arrow 314 28 314 112 navy
text 430 24.4 "" left bold size=7.4
text 314 115.4 "" center bold size=7.4
pline 320.0 50.1 321.1 39.4 322.2 32.6 323.3 29.4 324.4 29.4 325.5 29.4 326.6 30.9 327.7 34.3 328.8 38.3 329.9 42.8 331.0 47.5 332.1 52.2 333.2 56.7 334.3 60.9 335.4 64.8 336.5 68.3 337.6 71.4 338.7 74.0 339.8 76.2 340.9 77.9 342.0 79.2 343.1 80.2 344.2 80.8 345.3 81.2 346.4 81.3 347.5 81.3 348.6 81.2 349.7 80.9 350.8 80.7 351.9 80.4 353.0 80.2 354.1 80.1 355.2 80.0 356.3 80.1 357.4 80.3 358.5 80.7 359.6 81.2 360.7 81.8 361.8 82.6 362.9 83.5 364.0 84.5 365.1 85.7 366.2 86.8 367.3 88.0 368.4 89.3 369.6 90.5 370.7 91.7 371.8 92.8 372.9 93.8 374.0 94.7 375.1 95.5 376.2 96.1 377.3 96.5 378.4 96.7 379.5 96.8 380.6 96.6 381.7 96.3 382.8 95.7 383.9 95.0 385.0 94.2 386.1 93.2 387.2 92.1 388.3 91.0 389.4 89.9 390.5 88.8 391.6 87.8 392.7 86.9 393.8 86.1 394.9 85.7 396.0 85.4 397.1 85.6 398.2 86.0 399.3 86.9 400.4 88.2 401.5 89.8 402.6 91.9 403.7 94.4 404.8 97.2 405.9 100.2 407.0 103.3 408.1 106.4 409.2 109.3 410.3 111.8 411.4 113.5 412.5 114.2 413.6 113.3 414.7 110.5 415.8 105.2 416.9 96.8 418.0 84.5 red
circle 320 50.1 2 thin fill=blue
circle 334 59.8 2 thin fill=blue
circle 348 81.3 2 thin fill=blue
circle 362 82.7 2 thin fill=blue
circle 376 96 2 thin fill=blue
circle 390 89.3 2 thin fill=blue
circle 404 95.1 2 thin fill=blue
circle 418 84.5 2 thin fill=blue
text 370 9.4 "(c) overfitting: high variance" center bold size=7.2
:::

# 1.6 Machine Learning Process

A widely used plan is **CRISP-DM** (cross-industry standard process for data mining). It has six steps.

:::fig The six steps of CRISP-DM
type: draw
size: 450 138
poly 34 97 126 97 126 127 34 127 thin fill=blue
text 80 113.6 "1 Understand" center bold size=7.4
text 80 105 "the business" center bold size=7.4
poly 179 97 271 97 271 127 179 127 thin fill=cream
text 225 113.6 "2 Understand" center bold size=7.4
text 225 105 "the data" center bold size=7.4
poly 324 97 416 97 416 127 324 127 thin fill=green
text 370 113.6 "3 Prepare" center bold size=7.4
text 370 105 "the data" center bold size=7.4
poly 324 29 416 29 416 59 324 59 thin fill=pink
text 370 41.3 "4 Modelling" center bold size=7.4
poly 179 29 271 29 271 59 179 59 thin fill=lav
text 225 41.3 "5 Evaluation" center bold size=7.4
poly 34 29 126 29 126 59 34 59 thin fill=grey
text 80 41.3 "6 Deployment" center bold size=7.4
arrow 126 116 179 116 navy
arrow 179 106 126 106 navy
arrow 271 112 324 112 navy
arrow 364 97 364 59 navy
arrow 376 59 376 97 navy
arrow 324 44 271 44 navy
arrow 179 44 126 44 navy
arrow 206 59 106 97 red
text 112 73.4 "result not good enough" center italic size=6.8
:::

1. **Understand the business.** What is the problem, what is the aim, how is success measured? Write a clear problem statement.
2. **Understand the data.** Collect the data, study their properties, make first pictures and find the quality problems.
3. **Prepare the data.** Clean the data, fill in missing values, remove noise, choose and transform the features. This step usually takes the most time.
4. **Modelling.** Apply one or more learning algorithms to the training data and get models or patterns.
5. **Evaluation.** Test the model with data that it has not seen. Is the result good enough for the business aim? If not, go back.
6. **Deployment.** Use the model in daily work, watch its results and train it again when the data change.

The process is a **cycle**: the results of one step often send us back to an earlier step.

# 1.7 Machine Learning Applications

| Field | Applications |
|---|---|
| **Banking and finance** | Fraud detection, loan decision, prediction of customers who will leave |
| **Insurance** | Risk of a customer, detection of false claims |
| **Medicine** | Detection of diseases from pictures, prediction of risk, new medicines |
| **Shopping** | Recommendation of products, demand forecast, baskets of goods |
| **Language** | Sentiment analysis, translation, chat programs, voice assistants |
| **Transport** | Shortest and fastest route, self-driving cars, traffic forecast |
| **Security** | Face recognition, spam filter, attack detection in networks |
| **Agriculture** | Yield forecast, plant diseases from leaf pictures |
| **Games and robots** | Chess and Go programs, walking robots |

- **Sentiment analysis:** the words and emojis of a review are turned into "positive", "negative" or "neutral". Companies use it to rate films and products.
- **Recommendation system:** it suggests films or books from what you, or users like you, have chosen before.
- **Voice assistant:** it turns speech into text, finds the meaning and answers.

# 1.8 Understanding Data: Introduction

**Data** are raw facts that can be stored in a computer: numbers, text, pictures, sound and video. Data are either **human-readable** (a marks list) or **machine-readable** (a music file). **Operational data** come from daily business, for example sales. **Non-operational data** are used for analysis and decisions, for example forecasts.

## 1.8.1 Big data and the 6 Vs

**Small data** fit in one computer and can be handled by one program. **Big data** are too large, too fast or too mixed for usual tools. They are described by the **6 Vs**:

:::fig The 6 Vs of big data
type: draw
size: 450 128
circle 225 64 26 fill=cream
text 225 61.4 "Big data" center bold size=7.8
poly 14 96 142 96 142 120 14 120 thin fill=blue
text 78 109.7 "Volume" center size=7.2
text 78 101.1 "huge size" center size=7.2
line 142 108 204 78.1 navy
poly 14 52 142 52 142 76 14 76 thin fill=green
text 78 65.7 "Velocity" center size=7.2
text 78 57.1 "high speed" center size=7.2
line 142 64 199.8 64 navy
poly 14 8 142 8 142 32 14 32 thin fill=lav
text 78 21.7 "Variety" center size=7.2
text 78 13.1 "many forms" center size=7.2
line 142 20 204 49.9 navy
poly 308 96 436 96 436 120 308 120 thin fill=pink
text 372 109.7 "Veracity" center size=7.2
text 372 101.1 "truth" center size=7.2
line 308 108 246 78.1 navy
poly 308 52 436 52 436 76 308 76 thin fill=grey
text 372 65.7 "Validity" center size=7.2
text 372 57.1 "correct for the aim" center size=7.2
line 308 64 250.2 64 navy
poly 308 8 436 8 436 32 308 32 thin fill=cream
text 372 21.7 "Value" center size=7.2
text 372 13.1 "usefulness" center size=7.2
line 308 20 246 49.9 navy
:::

| V | Meaning | Example |
|---|---|---|
| **Volume** | Huge size: terabytes, petabytes, exabytes | All videos uploaded to a platform |
| **Velocity** | Speed of arrival and of processing | Thousands of card payments per second |
| **Variety** | Different forms, functions and sources | Tables, text, pictures, sensors |
| **Veracity** | Truth and trust: are there errors and noise? | False reviews, broken sensors |
| **Validity** | Correct and suitable for the purpose | An old address list is not valid for a new letter |
| **Value** | Use for decisions | Less waste, more sales |

**Variety has three sides:** variety of **form** (text, graph, sound, video, maps), variety of **function** (talks, transactions, old archives) and variety of **source** (open data, social media, company data).

## 1.8.2 Types of data

| Type | Form | Examples |
|---|---|---|
| **Structured** | Rows and columns with a fixed plan | Database tables, spreadsheets |
| **Semi-structured** | Some order with tags, no strict table | XML, JSON, HTML, e-mail |
| **Unstructured** | No fixed form | Pictures, video, sound, free text |

**Kinds of structured data:** record data (a table), data matrix (all values are numbers), graph data (pages and links) and ordered data (time series, sequences such as DNA, maps).

## 1.8.3 Data storage and representation

- **Flat files:** simple text files, one record per line, for example **CSV** (values separated by commas) and **TSV** (separated by tabs). Cheap, good for small data.
- **Database systems:** tables with a management system. Special kinds: transaction databases (time stamp and items of each bill), time-series databases and spatial databases (maps).
- **World Wide Web (WWW):** a huge, mixed source of pages.
- **XML:** data with tags, readable by people and machines.
- **Data stream:** data that arrive all the time, for example from sensors.
- **RSS:** a format for sharing news feeds.
- **JSON:** a light text format with names and values, the usual format between web programs.

# 1.9 Big Data Analytics and its Framework

**Data analysis** is the study of the data that exist. **Data analytics** is the wider term: it covers collection, preparation, analysis and the use for decisions about the future.

**Four types of analytics:**

| Type | Question | Example: marks of a class |
|---|---|---|
| **Descriptive** | What happened? | The average was 62 |
| **Diagnostic** | Why did it happen? | Students with low attendance had low marks |
| **Predictive** | What will happen? | This student will probably score 55 |
| **Prescriptive** | What should we do? | Give extra classes to these ten students |

**Big data analysis framework.** It has four layers. Each layer uses the layer below it.

:::fig Layers of the big data analysis framework
type: draw
size: 450 132
poly 40 105 240 105 240 127 40 127 thin fill=pink
text 140 113.2 "Presentation layer" center bold size=7.8
text 252 113.4 "dashboards, reports, apps" left size=7.4
arrow 140 97 140 105 navy
poly 40 75 240 75 240 97 40 97 thin fill=green
text 140 83.2 "Data analytics layer" center bold size=7.8
text 252 83.4 "statistics, machine learning" left size=7.4
arrow 140 67 140 75 navy
poly 40 45 240 45 240 67 40 67 thin fill=cream
text 140 53.2 "Data management layer" center bold size=7.8
text 252 53.4 "storage, queries, data warehouse" left size=7.4
arrow 140 37 140 45 navy
poly 40 15 240 15 240 37 40 37 thin fill=blue
text 140 23.2 "Data connection layer" center bold size=7.8
text 252 23.4 "extract, transform, load" left size=7.4
arrow 140 0 140 14 navy
text 148 1.4 "raw data from all sources" left italic size=7
:::

1. **Data connection layer.** Takes in raw data from all sources and puts them into suitable structures. Work: **extract, transform, load (ETL)**.
2. **Data management layer.** Stores the data and answers queries. It allows parallel processing. Example: a data warehouse.
3. **Data analytics layer.** Statistical tests, machine learning algorithms, building and checking of models.
4. **Presentation layer.** Shows the results: dashboards, reports, applications.

**Processing** can run on **grids**, in the **cloud** (IaaS, PaaS, SaaS) or as **high performance computing** with many processors. Example tools are Hadoop and Spark.

## 1.9.1 Data collection

**Good data** are **timely** (not too old), **relevant** (they belong to the question) and **understandable**. Sources:

- **Open or public data:** government and census data, scientific data, digital libraries. Free to use.
- **Social media data:** posts, pictures and comments.
- **Multimodal data:** text, pictures, sound and video together, for example a web page or a medical file.

Real data are **dirty**: incomplete, wrong, noisy or double. So they must be cleaned before learning.

## 1.9.2 Data preprocessing

Preprocessing improves the quality of the data. Main steps: **cleaning, integration, transformation, reduction**.

**1. Missing values.** What can we do?

1. Leave out the record (only if few records are affected).
2. Fill in the value by hand.
3. Use a global constant, for example "unknown".
4. Use the **mean** or median of the attribute.
5. Use the mean of the **same class**.
6. Use the **most probable value**, predicted by a model.

**2. Noise** is a random error in a measured value. **Binning** smooths it: sort the values, put them into bins of equal size and replace them by the bin mean, the bin median or the nearest bin boundary.

:::note Example 2 (Binning)
**Question.** Smooth S = {12, 14, 19, 22, 24, 26, 28, 31, 34} with bins of size 3 (a) by means, (b) by medians, (c) by boundaries.

**Solution.** The values are already sorted.

| Bin | Values | (a) Means | (b) Medians | (c) Boundaries |
|---|---|---|---|---|
| 1 | 12, 14, 19 | 15, 15, 15 | 14, 14, 14 | 12, 12, 19 |
| 2 | 22, 24, 26 | 24, 24, 24 | 24, 24, 24 | 22, 22, 26 |
| 3 | 28, 31, 34 | 31, 31, 31 | 31, 31, 31 | 28, 28, 34 |

In (c) every value moves to the nearer boundary: 14 is nearer to 12 than to 19. The values 24 and 31 lie exactly in the middle; here the lower boundary was taken.
:::

**3. Integration** joins data from several sources. The same attribute can have different names, and records can be double. A correlation test finds attributes that say the same.

**4. Transformation** brings the attributes to a common scale. Without it an attribute with large numbers (salary) hides an attribute with small numbers (age).

$$ min-max: **v' = ⟦frac v − min // max − min⟧ (new max − new min) + new min**

$$ z-score: **v' = ⟦frac v − mean // standard deviation⟧**

:::note Example 3 (Normalisation)
**Question.** Normalise V = {88, 90, 92, 94} (a) with min-max to the range 0 to 1, (b) with the z-score.

**Solution.** (a) min = 88, max = 94, so v' = (v − 88)/6.

| v | 88 | 90 | 92 | 94 |
|---|---|---|---|---|
| **min-max** | 0 | 0.33 | 0.67 | 1 |
| **z-score** | −1.16 | −0.39 | 0.39 | 1.16 |

(b) mean = 91. Sample variance = (9 + 1 + 1 + 9)/3 = 6.667, so s = 2.582. Example: z(88) = (88 − 91)/2.582 = **−1.16**. The z-scores have the mean 0 and the standard deviation 1.
:::

**5. Reduction** makes the data smaller but keeps the result nearly the same: fewer records (sampling), fewer features (selection, PCA) or groups instead of single values.

# 1.10 Descriptive Statistics

**Descriptive statistics** summarises and describes the data. It does not draw conclusions beyond them. Together with pictures it is called **exploratory data analysis (EDA)**: we look at the data before we build a model.

**Types of attributes:**

:::fig Types of attributes
type: draw
size: 450 120
poly 185 96 265 96 265 116 185 116 thin fill=grey
text 225 103.2 "Attributes" center bold size=7.8
poly 65 59 175 59 175 81 65 81 thin fill=blue
text 120 67.4 "Categorical (qualitative)" center bold size=7.2
poly 275 59 385 59 385 81 275 81 thin fill=green
text 330 67.4 "Numerical (quantitative)" center bold size=7.2
line 200 96 120 81 navy
line 250 96 330 81 navy
poly 24 10 116 10 116 38 24 38 thin fill=white
text 70 25.7 "Nominal" center size=7.2
text 70 17.1 "blood group" center size=7.2
line 120 59 70 38 navy
poly 124 10 216 10 216 38 124 38 thin fill=white
text 170 25.7 "Ordinal" center size=7.2
text 170 17.1 "low - medium - high" center size=7.2
line 120 59 170 38 navy
poly 234 10 326 10 326 38 234 38 thin fill=white
text 280 25.7 "Interval" center size=7.2
text 280 17.1 "temperature in °C" center size=7.2
line 330 59 280 38 navy
poly 338 10 430 10 430 38 338 38 thin fill=white
text 384 25.7 "Ratio" center size=7.2
text 384 17.1 "height, income" center size=7.2
line 330 59 384 38 navy
:::

| Scale | What can be said | Allowed operations | Examples |
|---|---|---|---|
| **Nominal** | Only names | =, ≠; mode | Blood group, branch, PIN code |
| **Ordinal** | Names with an order | <, >; median | Fever low, medium, high; grade A, B, C |
| **Interval** | Differences have a meaning, zero is arbitrary | +, −; mean | Temperature in °C, calendar year |
| **Ratio** | Differences and ratios, true zero | ×, ÷; all measures | Height, weight, income, age |

- **Discrete** attribute: countable values, for example number of children. **Continuous** attribute: any value of a range, for example weight 62.35 kg.
- **Univariate** data: one variable. **Bivariate:** two variables. **Multivariate:** three or more variables.

# 1.11 Univariate Data Analysis and Visualization

Univariate analysis studies **one variable at a time**: its frequency, its centre, its spread and its shape.

## 1.11.1 Pictures for one variable

:::fig Pictures for one variable
type: draw
size: 450 98
poly 17.5 24 30.5 24 30.5 48 17.5 48 thin fill=blue
text 24 15.4 "A" center size=6.8
poly 37.5 24 50.5 24 50.5 70 37.5 70 thin fill=blue
text 44 15.4 "B" center size=6.8
poly 57.5 24 70.5 24 70.5 58 57.5 58 thin fill=blue
text 64 15.4 "C" center size=6.8
poly 77.5 24 90.5 24 90.5 84 77.5 84 thin fill=blue
text 84 15.4 "D" center size=6.8
line 12 24 98 24 navy
text 54 3.4 "bar chart" center bold size=7.2
poly 154 58 154 90 157.3 89.8 160.7 89.3 163.9 88.4 167 87.2 170 85.7 172.8 83.9 175.4 81.8 177.8 79.4 179.9 76.8 181.7 74 183.2 71 184.4 67.9 185.3 64.7 185.8 61.3 186 58 185.8 54.7 185.3 51.3 184.4 48.1 183.2 45 181.7 42 179.9 39.2 177.8 36.6 175.4 34.2 172.8 32.1 thin fill=blue
text 173 61.6 "40%" center size=6.4
poly 154 58 172.8 32.1 170.7 30.7 168.5 29.5 166.2 28.4 163.9 27.6 161.5 26.9 159 26.4 156.5 26.1 154 26 151.5 26.1 149 26.4 146.5 26.9 144.1 27.6 141.8 28.4 139.5 29.5 137.3 30.7 135.2 32.1 133.2 33.7 131.4 35.4 129.7 37.2 128.1 39.2 126.7 41.3 125.5 43.5 124.4 45.8 123.6 48.1 thin fill=green
text 147.8 36.4 "30%" center size=6.4
poly 154 58 123.6 48.1 123.1 49.7 122.7 51.3 122.4 53 122.2 54.7 122 56.3 122 58 122 59.7 122.2 61.3 122.4 63 122.7 64.7 123.1 66.3 123.6 67.9 124.1 69.5 124.8 71 125.5 72.5 126.3 74 127.2 75.4 128.1 76.8 129.1 78.1 130.2 79.4 131.4 80.6 132.6 81.8 133.9 82.9 135.2 83.9 thin fill=cream
text 135 61.6 "20%" center size=6.4
poly 154 58 135.2 83.9 135.9 84.4 136.6 84.8 137.3 85.3 138 85.7 138.7 86.1 139.5 86.5 140.2 86.9 141 87.2 141.8 87.6 142.5 87.9 143.3 88.2 144.1 88.4 144.9 88.7 145.7 88.9 146.5 89.1 147.3 89.3 148.2 89.5 149 89.6 149.8 89.7 150.7 89.8 151.5 89.9 152.3 90 153.2 90 154 90 thin fill=pink
text 147.8 74.4 "10%" center size=6.4
text 154 3.4 "pie chart" center bold size=7.2
poly 205.5 24 218.5 24 218.5 34 205.5 34 thin fill=green
poly 218.5 24 231.5 24 231.5 50 218.5 50 thin fill=green
poly 231.5 24 244.5 24 244.5 74 231.5 74 thin fill=green
poly 244.5 24 257.5 24 257.5 86 244.5 86 thin fill=green
poly 257.5 24 270.5 24 270.5 64 257.5 64 thin fill=green
poly 270.5 24 283.5 24 283.5 42 270.5 42 thin fill=green
poly 283.5 24 296.5 24 296.5 32 283.5 32 thin fill=green
line 204 24 300 24 navy
text 251 3.4 "histogram" center bold size=7.2
circle 322 30 2.6 thin fill=pink
circle 337 30 2.6 thin fill=pink
circle 337 39 2.6 thin fill=pink
circle 337 48 2.6 thin fill=pink
circle 352 30 2.6 thin fill=pink
circle 352 39 2.6 thin fill=pink
circle 352 48 2.6 thin fill=pink
circle 352 57 2.6 thin fill=pink
circle 352 66 2.6 thin fill=pink
circle 367 30 2.6 thin fill=pink
circle 367 39 2.6 thin fill=pink
circle 367 48 2.6 thin fill=pink
circle 367 57 2.6 thin fill=pink
circle 382 30 2.6 thin fill=pink
circle 382 39 2.6 thin fill=pink
circle 397 30 2.6 thin fill=pink
line 314 24 404 24 navy
text 360 3.4 "dot plot" center bold size=7.2
:::

| Picture | Use |
|---|---|
| **Bar chart** | Frequencies of a discrete or nominal variable; the bars are separated |
| **Pie chart** | Shares of a whole in percent |
| **Histogram** | Frequencies of a continuous variable in classes (bins); the bars touch each other. It shows the shape: one peak, two peaks, skew |
| **Dot plot** | One dot per value, good for small data |
| **Box plot** | Five numbers and the outliers |
| **Stem and leaf plot** | Shape together with the original numbers |
| **Q-Q plot** | Checks whether the data are normal: then the points lie near a straight line |

## 1.11.2 Central tendency

One number stands for the whole data set.

- **Mean:** sum of all values divided by their number. It uses every value, but one extreme value (outlier) moves it strongly.
- **Weighted mean:** Σwx/Σw, if some values are more important.
- **Geometric mean:** n-th root of the product of n values, used for growth rates.
- **Median:** middle value of the sorted data. With an even number of values, the mean of the two middle ones. It is hardly changed by outliers.
- **Mode:** the most frequent value. It is the only one of the three that works for nominal data. Data with one, two or three modes are called unimodal, bimodal or trimodal.

**Median of grouped data:**

$$ **Median = L_{1} + ⟦frac N/2 − (sum of the frequencies before) // frequency of the median class⟧ × width**

:::note Example 4 (Mean, median, mode)
**Question.** (a) Marks of five students: 45, 60, 60, 80, 85. Find mean, median and mode. (b) Find the weighted mean of the marks 70, 80, 90 with the credits 3, 2, 5. (c) Sales grow by 10%, 20% and 60% in three years. Find the average growth.

**Solution.** (a) Mean = 330/5 = **66**, median = **60**, mode = **60**.

(b) (70·3 + 80·2 + 90·5)/(3 + 2 + 5) = 820/10 = **82**.

(c) Geometric mean of the factors: (1.10 · 1.20 · 1.60)^{1/3} = 2.112^{1/3} = 1.283, so about **28.3% per year**.
:::

:::note Example 5 (Median of grouped data)
**Question.** Find the median and the mean.

| Class | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 |
|---|---|---|---|---|---|
| **Frequency** | 5 | 8 | 15 | 16 | 6 |

**Solution.** N = 50, N/2 = 25. Cumulative frequencies: 5, 13, 28, … So the median class is 20–30 with the frequency 15, and 13 values lie before it.

Median = 20 + (25 − 13)/15 × 10 = 20 + 8 = **28**.

Mean with the class centres: (5·5 + 15·8 + 25·15 + 35·16 + 45·6)/50 = 1350/50 = **27**.
:::

## 1.11.3 Dispersion

**Dispersion** tells how far the values are spread around the centre.

- **Range** = maximum − minimum. Simple, but depends only on two values.
- **Variance and standard deviation:** average squared distance from the mean, and its square root. For a sample divide by N − 1, for a whole population by N.

$$ **s = √( ⟦frac Σ(x − mean)² // N − 1⟧ )**

- **Quartiles:** Q₁, Q₂ and Q₃ divide the sorted data into four equal parts. Q₂ is the median.
- **Interquartile range:** **IQR = Q₃ − Q₁**, the width of the middle half.
- **Outlier rule:** a value is suspicious if it is smaller than **Q₁ − 1.5·IQR** or larger than **Q₃ + 1.5·IQR**.
- **Five-point summary:** minimum, Q₁, median, Q₃, maximum. Its picture is the **box plot** (box-and-whisker plot).

:::note Example 6 (Five-point summary and IQR)
**Question.** Find the five-point summary and the IQR of {13, 11, 2, 3, 4, 8, 9}. Is 24 an outlier in {5, 7, 7, 8, 9, 10, 24}?

**Solution.** Sorted: 2, 3, 4, 8, 9, 11, 13. The median is the 4th value, **8**. Lower half 2, 3, 4: **Q₁ = 3**. Upper half 9, 11, 13: **Q₃ = 11**.

Five-point summary: **2, 3, 8, 11, 13**. IQR = 11 − 3 = **8**.

Second set: Q₁ = 7, median 8, Q₃ = 10, IQR = 3. Upper limit = 10 + 1.5·3 = 14.5. **24 is larger, so it is an outlier.** Lower limit = 7 − 4.5 = 2.5: no outlier below.
:::

:::fig Box plots of the two data sets
type: draw
size: 450 112
line 40 26 417 26 navy
line 40 24 40 28 navy
text 40 13.4 "0" center size=6.6
line 69 24 69 28 navy
text 69 13.4 "2" center size=6.6
line 98 24 98 28 navy
text 98 13.4 "4" center size=6.6
line 127 24 127 28 navy
text 127 13.4 "6" center size=6.6
line 156 24 156 28 navy
text 156 13.4 "8" center size=6.6
line 185 24 185 28 navy
text 185 13.4 "10" center size=6.6
line 214 24 214 28 navy
text 214 13.4 "12" center size=6.6
line 243 24 243 28 navy
text 243 13.4 "14" center size=6.6
line 272 24 272 28 navy
text 272 13.4 "16" center size=6.6
line 301 24 301 28 navy
text 301 13.4 "18" center size=6.6
line 330 24 330 28 navy
text 330 13.4 "20" center size=6.6
line 359 24 359 28 navy
text 359 13.4 "22" center size=6.6
line 388 24 388 28 navy
text 388 13.4 "24" center size=6.6
line 417 24 417 28 navy
text 417 13.4 "26" center size=6.6
line 69 88 83.5 88 navy
line 199.5 88 228.5 88 navy
line 69 82 69 94 navy
line 228.5 82 228.5 94 navy
poly 83.5 78 199.5 78 199.5 98 83.5 98 fill=blue
line 156 78 156 98 red
line 112.5 50 141.5 50 navy
line 185 50 185 50 navy
line 112.5 44 112.5 56 navy
line 185 44 185 56 navy
poly 141.5 40 185 40 185 60 141.5 60 fill=green
line 156 40 156 60 red
circle 388 50 2.6 thin fill=pink
text 388 58.4 "24: outlier" center bold size=7
line 250.2 40 250.2 62 dash
text 254.2 59.4 "limit 14.5" left size=6.8
text 66 100.4 "min" center size=6.8
text 87.5 100.4 "Q_{1}" center size=6.8
text 156 100.4 "median" center size=6.8
text 199.5 100.4 "Q_{3}" center size=6.8
text 228.5 100.4 "max" center size=6.8
:::

:::note Example 7 (Variance and standard deviation)
**Question.** Find the sample variance and the standard deviation of 45, 60, 60, 80, 85.

**Solution.** Mean = 66. Deviations: −21, −6, −6, 14, 19. Squares: 441, 36, 36, 196, 361, sum = 1070.

s² = 1070/4 = **267.5**, s = **16.36**. (As a population: 1070/5 = 214 and σ = 14.63.)
:::

## 1.11.4 Shape

**Skewness** measures the lack of symmetry.

:::fig Skewness of a distribution
type: draw
size: 450 106
line 20 30 136 30 navy
pline 20.0 30.0 21.7 30.0 23.3 30.0 25.0 30.0 26.6 30.0 28.3 30.0 29.9 30.0 31.6 30.1 33.3 30.1 34.9 30.2 36.6 30.3 38.2 30.4 39.9 30.5 41.5 30.7 43.2 30.9 44.9 31.2 46.5 31.5 48.2 31.9 49.8 32.4 51.5 32.9 53.1 33.5 54.8 34.2 56.5 34.9 58.1 35.7 59.8 36.6 61.4 37.7 63.1 38.8 64.7 40.0 66.4 41.2 68.1 42.6 69.7 44.1 71.4 45.7 73.0 47.4 74.7 49.1 76.3 51.0 78.0 52.9 79.7 54.9 81.3 56.9 83.0 59.1 84.6 61.2 86.3 63.4 87.9 65.7 89.6 67.9 91.3 70.2 92.9 72.4 94.6 74.6 96.2 76.8 97.9 78.9 99.5 80.9 101.2 82.7 102.9 84.4 104.5 86.0 106.2 87.3 107.8 88.4 109.5 89.3 111.1 89.8 112.8 90.0 114.5 89.8 116.1 89.1 117.8 88.1 119.4 86.4 121.1 84.3 122.7 81.5 124.4 78.0 126.1 73.8 127.7 68.9 129.4 63.1 131.0 56.3 132.7 48.6 134.3 39.9 136.0 30.0 navy
text 78 3.4 "(a) negative skew" center bold size=7.2
line 97.4 30 97.4 78.2 red
line 103.5 30 103.5 85.1 green
line 112.8 30 112.8 90 dash
text 78 94.4 "mean < median < mode" center size=6.6
line 166 30 282 30 navy
pline 166.0 30.8 167.7 31.0 169.3 31.3 171.0 31.6 172.6 32.0 174.3 32.5 175.9 33.1 177.6 33.8 179.3 34.6 180.9 35.5 182.6 36.6 184.2 37.9 185.9 39.3 187.5 40.9 189.2 42.6 190.9 44.6 192.5 46.8 194.2 49.1 195.8 51.6 197.5 54.3 199.1 57.1 200.8 60.0 202.5 63.0 204.1 66.1 205.8 69.1 207.4 72.2 209.1 75.1 210.7 77.9 212.4 80.5 214.1 82.8 215.7 84.9 217.4 86.7 219.0 88.1 220.7 89.2 222.3 89.8 224.0 90.0 225.7 89.8 227.3 89.2 229.0 88.1 230.6 86.7 232.3 84.9 233.9 82.8 235.6 80.5 237.3 77.9 238.9 75.1 240.6 72.2 242.2 69.1 243.9 66.1 245.5 63.0 247.2 60.0 248.9 57.1 250.5 54.3 252.2 51.6 253.8 49.1 255.5 46.8 257.1 44.6 258.8 42.6 260.5 40.9 262.1 39.3 263.8 37.9 265.4 36.6 267.1 35.5 268.7 34.6 270.4 33.8 272.1 33.1 273.7 32.5 275.4 32.0 277.0 31.6 278.7 31.3 280.3 31.0 282.0 30.8 navy
text 224 3.4 "(b) symmetric" center bold size=7.2
line 224 30 224 90 red
text 224 94.4 "mean = median = mode" center size=6.6
line 312 30 428 30 navy
pline 312.0 30.0 313.7 39.9 315.3 48.6 317.0 56.3 318.6 63.1 320.3 68.9 321.9 73.8 323.6 78.0 325.3 81.5 326.9 84.3 328.6 86.4 330.2 88.1 331.9 89.1 333.5 89.8 335.2 90.0 336.9 89.8 338.5 89.3 340.2 88.4 341.8 87.3 343.5 86.0 345.1 84.4 346.8 82.7 348.5 80.9 350.1 78.9 351.8 76.8 353.4 74.6 355.1 72.4 356.7 70.2 358.4 67.9 360.1 65.7 361.7 63.4 363.4 61.2 365.0 59.1 366.7 56.9 368.3 54.9 370.0 52.9 371.7 51.0 373.3 49.1 375.0 47.4 376.6 45.7 378.3 44.1 379.9 42.6 381.6 41.2 383.3 40.0 384.9 38.8 386.6 37.7 388.2 36.6 389.9 35.7 391.5 34.9 393.2 34.2 394.9 33.5 396.5 32.9 398.2 32.4 399.8 31.9 401.5 31.5 403.1 31.2 404.8 30.9 406.5 30.7 408.1 30.5 409.8 30.4 411.4 30.3 413.1 30.2 414.7 30.1 416.4 30.1 418.1 30.0 419.7 30.0 421.4 30.0 423.0 30.0 424.7 30.0 426.3 30.0 428.0 30.0 navy
text 370 3.4 "(c) positive skew" center bold size=7.2
line 350.6 30 350.6 78.2 red
line 344.5 30 344.5 85.1 green
line 335.2 30 335.2 90 dash
text 370 94.4 "mode < median < mean" center size=6.6
:::

- **Symmetric:** mean = median = mode, skewness 0.
- **Positive skew (right tail):** mean > median. Example: incomes.
- **Negative skew (left tail):** mean < median. Example: marks in an easy test.

**Kurtosis** measures the peak and the tails. The normal distribution has the value 3. A larger value means heavy tails and more outliers.

$$ **Skewness = ⟦frac Σ(x − μ)³/N // σ³⟧        Kurtosis = ⟦frac Σ(x − μ)⁴/N // σ⁴⟧**

**Simple form (Pearson):** skewness = 3(mean − median)/σ.

**Mean absolute deviation: MAD** = Σ|x − μ|/N. It is less sensitive to outliers than the standard deviation.

**Coefficient of variation: CV** = (σ/μ) × 100%. It has no unit, so data with different units can be compared.

:::note Example 8 (Skewness, kurtosis, MAD and CV)
**Question.** Find these measures for 2, 4, 4, 6, 14 (population formulas).

**Solution.** μ = 30/5 = 6. Deviations d: −4, −2, −2, 0, 8.

| Sum | Calculation | Value |
|---|---|---|
| Σd² | 16 + 4 + 4 + 0 + 64 | 88, so σ² = 17.6 and σ = 4.195 |
| Σd³ | −64 − 8 − 8 + 0 + 512 | 432 |
| Σd⁴ | 256 + 16 + 16 + 0 + 4096 | 4384 |
| Σ\|d\| | 4 + 2 + 2 + 0 + 8 | 16 |

Skewness = (432/5)/4.195³ = 86.4/73.84 = **1.17**: positive, the tail is on the right because of the value 14.

Kurtosis = (4384/5)/17.6² = 876.8/309.76 = **2.83**. MAD = 16/5 = **3.2**. CV = 4.195/6 × 100 = **69.9%**.

Pearson: 3(6 − 4)/4.195 = 1.43, also positive.
:::

## 1.11.5 Special plots

**Stem and leaf plot.** The first digits form the stem, the last digit is the leaf. Marks 45, 60, 60, 80, 85 give:

| Stem | Leaf |
|---|---|
| 4 | 5 |
| 6 | 0 0 |
| 8 | 0 5 |

**Q-Q plot.** The quantiles of the data are drawn against the quantiles of a normal distribution. Points on a straight line mean that the data are close to normal. A bend at the ends shows heavy tails or outliers.

:::fig Q-Q plots
type: draw
size: 450 112
arrow 50 24 180 24 navy
arrow 50 24 50 98 navy
text 184 20.4 "normal quantile" left bold size=7.4
text 50 101.4 "data" center bold size=7.4
line 58 28 172 94 green
circle 61 30.6 2 thin fill=pink
circle 75.4 36.6 2 thin fill=pink
circle 86.2 45 2 thin fill=pink
circle 97 51.1 2 thin fill=pink
circle 106 54.7 2 thin fill=pink
circle 115 61.4 2 thin fill=pink
circle 124 67.3 2 thin fill=pink
circle 133 70.7 2 thin fill=pink
circle 143.8 78.4 2 thin fill=pink
circle 154.6 83 2 thin fill=pink
circle 169 93.3 2 thin fill=pink
text 115 5.4 "(a) nearly normal" center bold size=7.2
arrow 260 24 390 24 navy
arrow 260 24 260 98 navy
text 394 20.4 "normal quantile" left bold size=7.4
text 260 101.4 "data" center bold size=7.4
line 268 28 382 94 green
circle 271 34.9 2 thin fill=pink
circle 285.4 37.3 2 thin fill=pink
circle 296.2 39.7 2 thin fill=pink
circle 307 42.9 2 thin fill=pink
circle 316 46.3 2 thin fill=pink
circle 325 50.5 2 thin fill=pink
circle 334 55.8 2 thin fill=pink
circle 343 62.4 2 thin fill=pink
circle 353.8 72.6 2 thin fill=pink
circle 364.6 86 2 thin fill=pink
circle 379 110.5 2 thin fill=pink
text 325 5.4 "(b) right tail: not normal" center bold size=7.2
:::

:::note Common mistakes in this module
- Saying that AI and machine learning are the same. ML is one part of AI.
- Calling every grouping "classification". Without labels it is clustering.
- Giving regression as an example of unsupervised learning. Regression needs labels (numbers).
- Mixing up overfitting and underfitting. Overfitting: good on training data, bad on new data.
- Forgetting to sort the values before binning, the median and the quartiles.
- Dividing by N when the question asks for the sample variance. Then N − 1 is right.
- Using a bar chart for continuous data. A histogram is right.
- Calling a PIN code a number of ratio type. It is only a name (nominal).
:::

# 1.12 Practice (with answers)

:::panel
1. Which type of learning groups customers without labels? **Answer:** unsupervised learning (clustering)
2. Name T, P and E for a program that recognises handwritten digits. **Answer:** T: recognise digits, P: share of correct digits, E: labelled pictures of digits
3. Smooth 4, 8, 15, 21, 21, 24 by bin means with bins of size 3. **Answer:** 9, 9, 9, 22, 22, 22
4. Normalise 20 from the range 10 to 50 to the range 0 to 1. **Answer:** 0.25
5. The mean is 54 and the standard deviation is 16. What is the z-score of 78? **Answer:** 1.5
6. Find the median of 7, 3, 9, 1, 5, 11. **Answer:** 6
7. Find the IQR of 1, 3, 5, 7, 9, 11, 13. **Answer:** 11 − 3 = 8
8. Q₁ = 20 and Q₃ = 30. From which value on is a number an upper outlier? **Answer:** above 45
9. Which scale has the temperature in °C, and why? **Answer:** interval, because its zero is arbitrary
10. Mean 40, median 45: which skew? **Answer:** negative (left tail)
11. Which V stands for the truth of the data? **Answer:** veracity
:::

# Quick Revision

:::panel
- Need for ML: much data, cheap storage, good algorithms. Pyramid: data, information, knowledge, intelligence, wisdom.
- Mitchell: a program learns from E for T with measure P if P improves with E.
- Model forms: equation, tree or graph, rules, clusters.
- AI ⊃ ML ⊃ deep learning. Data mining finds patterns; statistics tests hypotheses.
- Types: supervised (classification, regression), unsupervised (clustering, reduction), semi-supervised, reinforcement.
- Challenges: ill-posed problems, data, computation power, complexity, bias and variance.
- CRISP-DM: business, data, preparation, modelling, evaluation, deployment.
- 6 Vs: volume, velocity, variety, veracity, validity, value.
- Analytics: descriptive, diagnostic, predictive, prescriptive. Layers: connection, management, analytics, presentation.
- Preprocessing: missing values, binning, min-max, z-score, integration, reduction.
- Scales: nominal, ordinal, interval, ratio.
- Outlier: below Q₁ − 1.5·IQR or above Q₃ + 1.5·IQR. CV = σ/μ × 100%.
:::

# 1.13 Important Exam Questions

:::panel
1. Define machine learning. Explain the need for machine learning and the knowledge pyramid.
2. Explain the relation of machine learning to artificial intelligence, data science, data mining and statistics with a diagram.
3. Explain the types of machine learning with a diagram and examples.
4. Compare supervised and unsupervised learning. Compare classification and regression.
5. Explain the challenges of machine learning. What are bias and variance?
6. Explain the machine learning process (CRISP-DM) with a diagram.
7. List and explain applications of machine learning.
8. Define data. Explain the 6 Vs of big data and the types of data.
9. Explain the big data analysis framework with its layers and the types of analytics.
10. Explain data preprocessing: missing values, binning and normalisation, with examples.
11. Explain the types of attributes and the measurement scales.
12. Explain the measures of central tendency and dispersion with examples.
13. What is a five-point summary? Draw the box plot and find the outliers of given data.
14. Explain skewness, kurtosis, MAD and coefficient of variation.
15. Explain the pictures used for univariate data.
:::
