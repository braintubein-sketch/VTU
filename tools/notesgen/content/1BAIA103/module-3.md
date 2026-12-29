---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 3
title: Machine Learning
syllabus: Machine learning: techniques in AI, machine learning model, regression analysis in machine learning, classification techniques, clustering techniques, naive Bayes classification, neural network, support vector machine (SVM). (Textbook 1: Reema Thareja, Artificial Intelligence: Beyond Classical AI: Ch. 2 (2.1-2.8))
---

# 3.1 Techniques in AI

AI uses several families of techniques, often combined in one system:

| Technique | What it does | Examples |
|---|---|---|
| **Machine learning (ML)** | Learns patterns from data to predict or decide | Spam filtering, price prediction, recommendations |
| **Deep learning** | Many-layered neural networks learning from raw data | Face recognition, speech-to-text, ChatGPT |
| **Natural language processing (NLP)** | Understands and generates human language | Translation, chatbots, sentiment analysis |
| **Computer vision** | Understands images and video | Medical image analysis, self-driving cars, OCR |
| **Expert systems** | Rules from human experts plus an inference engine | Medical diagnosis advisors, fault diagnosis |
| **Search and planning** | Finds sequences of actions to reach goals | Route planning, game playing, scheduling |
| **Robotics** | Perception + decision + action in the physical world | Industrial robots, drones |
| **Fuzzy logic** | Reasoning with degrees of truth (not just true/false) | Washing-machine and AC controllers |

**Machine learning** is the core technique of modern AI. Tom Mitchell's definition: *a computer program is said to learn from experience E with respect to a task T and performance measure P, if its performance on T, as measured by P, improves with experience E.* For a spam filter: T = classifying emails, E = emails labelled spam/not spam, P = percentage of emails classified correctly.

## 3.1.1 Types of machine learning

| Type | Data | Goal | Examples |
|---|---|---|---|
| **Supervised learning** | **Labelled** data (inputs with correct outputs) | Learn a mapping from input to output | Regression (predict prices), classification (spam or not) |
| **Unsupervised learning** | **Unlabelled** data | Find hidden structure or groups | Clustering customers, anomaly detection, dimensionality reduction |
| **Reinforcement learning** | Rewards and penalties from interacting with an environment | Learn actions that maximise total reward | Game-playing AI (AlphaGo), robot control |
| **Semi-supervised learning** | A little labelled + lots of unlabelled data | Use both to learn better | Classifying web pages, medical images with few labels |

# 3.2 Machine Learning Model

A **machine learning model** is the mathematical representation (with learned parameters) produced when an algorithm is trained on data; it maps inputs (features) to outputs (predictions). Building a model follows a standard **workflow**:

:::fig Machine learning workflow
type: steps
cols: 4
Define the problem | task, inputs, output, success measure | blue
Collect data | from databases, sensors, the web | blue
Prepare data | clean, handle missing values, encode, scale | cream
Choose features | select or create informative inputs | cream
Split data | training, validation and test sets | green
Train the model | algorithm learns parameters | green
Evaluate | accuracy, MSE, precision, recall on test data | pink
Deploy and monitor | use for predictions; retrain as data changes | pink
:::

**Important ideas:**

- **Features** are the input variables (e.g. area, location, age of a house); the **label/target** is the value to predict (price).
- **Training set** is used to learn; **test set** (unseen data) estimates real-world performance; a **validation set** tunes settings (hyper-parameters).
- **Overfitting:** the model memorises the training data, including noise, and performs poorly on new data. **Underfitting:** the model is too simple to capture the pattern. The aim is good **generalisation**.

# 3.3 Regression Analysis in Machine Learning

**Regression** is a supervised technique that predicts a **continuous numerical value** (price, temperature, marks, sales) from input features.

## 3.3.1 Simple linear regression

It models the relationship between one input x and output y as a straight line:

**y = b_{0} + b_{1}x**

where b_{1} is the **slope** and b_{0} the **intercept**. Below, x_{m} and y_{m} denote the **means** of x and y. The **least-squares** method chooses b_{0} and b_{1} to minimise the sum of squared errors:

**b_{1} = Σ(x_{i} − x_{m})(y_{i} − y_{m}) / Σ(x_{i} − x_{m})^{2}**,   **b_{0} = y_{m} − b_{1}x_{m}**

**Evaluation:** mean squared error **MSE = (1/n) Σ(y_{i} − ŷ_{i})^{2}** (lower is better) and the coefficient of determination **R^{2} = 1 − SSE/SST** (closer to 1 is better), where SSE = Σ(y − ŷ)^{2} and SST = Σ(y − y_{m})^{2}.

:::note Example 1 (linear regression)
Fit a line to the data x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5. Predict y for x = 6 and compute MSE and R^{2}.
x_{m} = 3, y_{m} = 4. Deviations (x − x_{m}) = −2, −1, 0, 1, 2; (y − y_{m}) = −2, 0, 1, 0, 1.
Σ(x − x_{m})(y − y_{m}) = 4 + 0 + 0 + 0 + 2 = 6;  Σ(x − x_{m})^{2} = 4 + 1 + 0 + 1 + 4 = 10
b_{1} = 6/10 = **0.6**;  b_{0} = 4 − 0.6 × 3 = **2.2**  ⇒  **ŷ = 2.2 + 0.6x**;  for x = 6, ŷ = **5.8**
Predictions 2.8, 3.4, 4.0, 4.6, 5.2; errors −0.8, 0.6, 1.0, −0.6, −0.2; SSE = 0.64 + 0.36 + 1.00 + 0.36 + 0.04 = 2.4
MSE = 2.4/5 = **0.48**;  SST = 4 + 0 + 1 + 0 + 1 = 6;  R^{2} = 1 − 2.4/6 = **0.6**
:::

**Other regression types:** multiple linear regression (several inputs: y = b_{0} + b_{1}x_{1} + b_{2}x_{2} + ...), polynomial regression (curved relationships), and logistic regression (despite its name, used for **classification**; it outputs a probability between 0 and 1 using the sigmoid function σ(z) = 1/(1 + e^{−z})).

# 3.4 Classification Techniques

**Classification** is supervised learning that predicts a **category (class label)**: spam/not spam, disease/no disease, cat/dog, pass/fail. **Binary** classification has two classes; **multi-class** has more.

| Algorithm | Idea |
|---|---|
| Logistic regression | Computes a probability with the sigmoid function; class 1 if probability ≥ 0.5 |
| Decision tree | Asks a sequence of yes/no questions on features (splits chosen by information gain or Gini index) |
| Random forest | Many decision trees vote; reduces overfitting |
| k-nearest neighbours (k-NN) | Assigns the majority class of the k closest training examples |
| Naive Bayes | Uses Bayes' theorem with independence assumption (Section 3.6) |
| Support vector machine | Finds the widest-margin separating boundary (Section 3.8) |
| Neural networks | Layers of neurons learn complex boundaries (Section 3.7) |

## 3.4.1 Evaluating a classifier: confusion matrix

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | True positive (TP) | False negative (FN) |
| **Actually negative** | False positive (FP) | True negative (TN) |

- **Accuracy** = (TP + TN)/(TP + TN + FP + FN): fraction of all predictions that are correct.
- **Precision** = TP/(TP + FP): of those predicted positive, how many really are positive.
- **Recall (sensitivity)** = TP/(TP + FN): of all actual positives, how many were found.
- **F1-score** = 2 × Precision × Recall/(Precision + Recall): balance of precision and recall.

:::note Example 2 (classifier metrics)
A disease-screening model tested on 100 patients gives TP = 40, FP = 10, FN = 5, TN = 45. Find accuracy, precision, recall and F1-score.
Accuracy = (40 + 45)/100 = **0.85**;  Precision = 40/(40 + 10) = **0.80**;  Recall = 40/(40 + 5) = **0.889**
F1 = 2 × 0.80 × 0.889/(0.80 + 0.889) = 1.422/1.689 = **0.842**
For disease screening, high recall matters most (missing a sick patient is costly).
:::

:::note Example 3 (k-NN with distances)
Training points: A(1, 1) Red, B(2, 1) Red, C(4, 3) Blue, D(5, 4) Blue, E(1, 2) Red. Classify Q(3, 2) with k = 3 using Euclidean distance.
d(Q, A) = √((3 − 1)^{2} + (2 − 1)^{2}) = √5 = 2.24;  d(Q, B) = √(1 + 1) = 1.41;  d(Q, C) = √(1 + 1) = 1.41
d(Q, D) = √(4 + 4) = 2.83;  d(Q, E) = √(4 + 0) = 2.00
Three nearest: B (Red), C (Blue), E (Red) ⇒ votes Red 2, Blue 1 ⇒ Q is **Red**.
:::

**Euclidean distance** between (x_{1}, y_{1}) and (x_{2}, y_{2}): **d = √((x_{2} − x_{1})^{2} + (y_{2} − y_{1})^{2})**. It is the straight-line distance between the two points.

**Practice (nearest neighbour of one point):** find the nearest neighbour of (5, 5) among P(2, 4), Q(7, 6), R(4, 3) and S(8, 2).

| Point | Squared distance from (5, 5) | Distance |
|---|---|---|
| P(2, 4) | 3^{2} + 1^{2} = 10 | 3.16 |
| Q(7, 6) | 2^{2} + 1^{2} = 5 | **2.24** |
| R(4, 3) | 1^{2} + 2^{2} = 5 | **2.24** |
| S(8, 2) | 3^{2} + 3^{2} = 18 | 4.24 |

Q and R are equally near, so **both are nearest neighbours**. When two points tie, write both of them in the answer.

| Advantages of k-NN | Disadvantages of k-NN |
|---|---|
| Simple to understand and to program | Slow for large data: every distance is calculated for each new point |
| No training step; new data can be added at any time | Needs memory to keep all the training data |
| Works for classification and regression, and for many classes | Sensitive to the scale of the features, to noise and to the choice of k |

## 3.4.2 Decision trees and information gain

A **decision tree** classifies an example by asking questions about its features, from the **root** to a **leaf** that gives the class. To choose the best question at each node, the ID3 algorithm uses **entropy** (impurity) and **information gain**:

**Entropy E(S) = −Σ p_{i} log_{2} p_{i}**  (0 for a pure set; 1 for a 50/50 two-class set)

**Gain(S, A) = E(S) − Σ (|S_{v}|/|S|) E(S_{v})**  (reduction in entropy after splitting on attribute A)

The attribute with the **highest information gain** is chosen as the split.

:::note Example 4 (information gain)
A dataset of 14 days has 9 "Play = Yes" and 5 "Play = No". Splitting on Outlook gives Sunny (2 Yes, 3 No), Overcast (4 Yes, 0 No), Rain (3 Yes, 2 No). Find the information gain of Outlook.
E(S) = −(9/14) log_{2}(9/14) − (5/14) log_{2}(5/14) = 0.410 + 0.530 = **0.940**
E(Sunny) = −(2/5) log_{2}(2/5) − (3/5) log_{2}(3/5) = 0.971;  E(Overcast) = 0;  E(Rain) = 0.971
Weighted entropy = (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.694
Gain(Outlook) = 0.940 − 0.694 = **0.246**. If this is the highest gain among all attributes, Outlook becomes the root of the tree.
:::

:::fig A small decision tree for "Play?"
type: hub
lefttitle: Root question
righttitle: Leaves (class)
left: Outlook?
center: Sunny: check Humidity | High: No; Normal: Yes | cream
center: Overcast | always Yes | green
center: Rain: check Wind | Strong: No; Weak: Yes | pink
right: Yes, No
:::

# 3.5 Clustering Techniques

**Clustering** is **unsupervised** learning that groups data points so that points in the same cluster are **similar** and points in different clusters are **dissimilar**, without any labels. Uses: customer segmentation, grouping news articles, image segmentation, anomaly detection, organising documents.

| Method | Idea |
|---|---|
| **k-means** (partitioning) | Splits data into k clusters around k centroids (means) |
| Hierarchical clustering | Builds a tree (dendrogram) by repeatedly merging (agglomerative) or splitting (divisive) clusters |
| DBSCAN (density-based) | Clusters dense regions; marks sparse points as noise; finds arbitrary shapes |

## 3.5.1 k-means algorithm

1. Choose the number of clusters **k** and initial centroids (e.g. k random points).
2. **Assign** each point to the nearest centroid (usually by Euclidean distance).
3. **Update** each centroid to the **mean** of the points assigned to it.
4. Repeat steps 2-3 until the assignments no longer change (convergence).

:::fig k-means clustering loop
type: flow
Choose k | pick initial centroids | blue
Assign | each point to nearest centroid | cream
Update | centroid = mean of its points | green
Converged? | if assignments change, repeat | pink
:::

:::note Example 5 (k-means, one dimension)
Cluster the values 2, 3, 4, 10, 11, 12, 20, 25, 30 into k = 2 clusters, starting with centroids m_{1} = 2 and m_{2} = 4.
Iteration 1: C_{1} = {2, 3} (3 is equally near; put in C_{1}), C_{2} = {4, 10, 11, 12, 20, 25, 30} ⇒ m_{1} = 2.5, m_{2} = 112/7 = 16
Iteration 2: C_{1} = {2, 3, 4}, C_{2} = {10, 11, 12, 20, 25, 30} ⇒ m_{1} = 3, m_{2} = 108/6 = 18
Iteration 3: 10 is nearer 3 (7) than 18 (8) ⇒ C_{1} = {2, 3, 4, 10}, C_{2} = {11, 12, 20, 25, 30} ⇒ m_{1} = 4.75, m_{2} = 19.6
Iteration 4: C_{1} = {2, 3, 4, 10, 11, 12}, C_{2} = {20, 25, 30} ⇒ m_{1} = 7, m_{2} = 25
Iteration 5: assignments unchanged ⇒ **converged**: clusters **{2, 3, 4, 10, 11, 12}** (mean 7) and **{20, 25, 30}** (mean 25).
:::

# 3.6 Naive Bayes Classification

**Naive Bayes** is a probabilistic classifier based on **Bayes' theorem**:

**P(C | X) = P(X | C) P(C) / P(X)**

where P(C | X) is the **posterior** probability of class C given the features X, P(C) the **prior**, P(X | C) the **likelihood**, and P(X) the evidence (the same for all classes). It is called **naive** because it assumes the features are **independent of each other given the class**, so

**P(X | C) = P(x_{1} | C) × P(x_{2} | C) × ... × P(x_{n} | C)**

The predicted class is the one with the **largest P(C) × Π P(x_{i} | C)**. Naive Bayes is simple, fast, needs little training data and works well for **text classification** (spam filtering, sentiment analysis, news categorisation), despite the unrealistic independence assumption. (If a feature value never occurs with a class, Laplace smoothing adds 1 to the counts to avoid zero probabilities.)

:::note Example 6 (spam filter with naive Bayes)
Training data: 10 emails, 4 spam and 6 not spam (ham). The word "offer" appears in 3 of the 4 spam emails and 1 of the 6 ham emails; the word "meeting" appears in 1 spam and 4 ham emails. Classify a new email that contains "offer" but not "meeting".
P(spam) = 4/10 = 0.4;  P(ham) = 0.6
Spam: P(offer | spam) = 3/4, P(no meeting | spam) = 3/4 ⇒ score = 0.4 × 0.75 × 0.75 = **0.225**
Ham: P(offer | ham) = 1/6, P(no meeting | ham) = 2/6 ⇒ score = 0.6 × (1/6) × (1/3) = **0.0333**
Normalised: P(spam | email) = 0.225/(0.225 + 0.0333) = **0.87** ⇒ classified as **spam**.
:::

# 3.7 Neural Networks

An **artificial neural network (ANN)** is a model inspired by the brain, made of simple processing units called **neurons** connected in **layers**:

- An artificial neuron computes a **weighted sum** of its inputs plus a **bias**, z = w_{1}x_{1} + w_{2}x_{2} + ... + b, and passes it through an **activation function** to produce its output.
- **Activation functions:** step (0 or 1), **sigmoid** 1/(1 + e^{−z}) (output 0 to 1), **tanh** (−1 to 1) and **ReLU** max(0, z) (most common in deep networks).
- **Layers:** an **input layer** (features), one or more **hidden layers**, and an **output layer** (predictions). Networks with many hidden layers are **deep neural networks**.

:::fig A feed-forward neural network
type: hub
lefttitle: Input layer
righttitle: Output layer
left: x1, x2, x3
center: Hidden layer 1 | weighted sums + activation | cream
center: Hidden layer 2 | weighted sums + activation | green
right: Prediction
:::

**Training (backpropagation):** (1) **forward pass**: inputs flow through the network to produce an output; (2) the **loss** (error) between output and target is computed; (3) **backpropagation** computes how much each weight contributed to the error (gradients); (4) **gradient descent** adjusts the weights slightly to reduce the error; (5) repeat over many examples (epochs).

**Types:** feed-forward networks (tabular data), **convolutional neural networks (CNNs)** for images, **recurrent neural networks (RNNs/LSTMs)** for sequences, and **Transformers** for language (the basis of LLMs).

:::note Example 7 (perceptron for logic gates)
A single neuron with weights w_{1} = w_{2} = 1, bias b = −1.5 and a step activation (output 1 if z ≥ 0) acts as an AND gate.
(0, 0): z = −1.5 → 0;  (0, 1): z = −0.5 → 0;  (1, 0): z = −0.5 → 0;  (1, 1): z = 0.5 → **1**
With b = −0.5 the same neuron becomes an OR gate. **XOR** cannot be computed by a single neuron (it is not linearly separable); it needs a hidden layer, which is why multi-layer networks are needed.
:::

| Activation | Formula | Output range | Where used |
|---|---|---|---|
| Step | 1 if z ≥ 0, else 0 | 0 or 1 | Perceptron (historical) |
| Sigmoid | 1/(1 + e^{−z}) | 0 to 1 | Output layer for yes/no (binary) problems |
| Tanh | (e^{z} − e^{−z})/(e^{z} + e^{−z}) | −1 to 1 | Hidden layers in older and recurrent networks |
| ReLU | max(0, z) | 0 to ∞ | Hidden layers of most deep networks (fast, simple) |
| Softmax | exp(z_{i}) / Σ exp(z_{j}) | 0 to 1, sums to 1 | Output layer for multi-class problems |

:::note Example 8 (forward pass through a small network)
Input x = (1, 0.5). Hidden neuron h1: weights (0.4, 0.6), bias −0.3, ReLU. Hidden neuron h2: weights (−0.5, 1.0), bias 0.2, ReLU. Output neuron: weights (1.5, −1.0) on (h1, h2), bias 0.1, sigmoid. Find the output and the squared error if the target is 1.
h1: z = 0.4(1) + 0.6(0.5) − 0.3 = 0.4 ⇒ ReLU ⇒ h1 = 0.4
h2: z = −0.5(1) + 1.0(0.5) + 0.2 = 0.2 ⇒ ReLU ⇒ h2 = 0.2
Output: z = 1.5(0.4) − 1.0(0.2) + 0.1 = 0.5 ⇒ sigmoid(0.5) = 1/(1 + e^{−0.5}) = 1/1.6065 = **0.622**
Squared error = (1 − 0.622)^{2} = **0.143**. Backpropagation would now adjust each weight a little in the direction that reduces this error: w_{new} = w − η × (∂E/∂w), where η is the learning rate.
:::

# 3.8 Support Vector Machine (SVM)

A **support vector machine** is a supervised classifier that finds the **decision boundary (hyperplane)** that separates two classes with the **maximum margin**:

- The **hyperplane** is w · x + b = 0 (a line in 2D, a plane in 3D).
- The **margin** is the distance between the hyperplane and the nearest data points of each class; for the standard formulation the margin width is **2/‖w‖**. SVM maximises this margin, which gives better generalisation.
- The nearest points that define the margin are the **support vectors**; other points do not affect the boundary.
- **Soft margin:** allows a few misclassified points (controlled by a parameter C) when data is not perfectly separable.
- **Kernel trick:** for data that is not linearly separable, kernels (polynomial, RBF/Gaussian) implicitly map the data to a higher-dimensional space where a linear separator exists.

:::fig Support vector machine
type: cards
cols: 3
Class A points | one side of the hyperplane | blue
Maximum-margin hyperplane | w·x + b = 0; margin = 2/norm(w) | cream
Class B points | other side; support vectors define the margin | pink
:::

:::note Example 9 (SVM margin)
An SVM has weight vector w = (3, 4). Find the margin width, and classify the point (1, 1) if b = −5.
‖w‖ = √(3^{2} + 4^{2}) = 5 ⇒ margin = 2/5 = **0.4**
w · x + b = 3(1) + 4(1) − 5 = **2 > 0** ⇒ the point is on the **positive** side (class +1).
:::

**Applications of SVM:** text and document classification, face detection, handwriting recognition, bioinformatics (protein and gene classification), image classification. **Advantages:** effective in high dimensions, robust with a clear margin, memory-efficient (uses only support vectors). **Limitations:** slow on very large datasets, choosing the kernel and parameters needs care, less interpretable.

## 3.8.1 Model evaluation: train-test split and cross-validation

- **Train-test split:** the data is divided (for example 80% training, 20% testing). The model never sees the test data during training, so test performance estimates real-world performance.
- **k-fold cross-validation:** the data is split into k equal parts (folds). The model is trained k times, each time using k − 1 folds for training and the remaining fold for testing; the k results are averaged. This gives a more reliable estimate, especially for small datasets (k = 5 or 10 is common).
- **Bias-variance trade-off:** a very simple model has **high bias** (underfits: poor on both training and test data); a very complex model has **high variance** (overfits: excellent on training data, poor on test data). The best model balances both. Remedies for overfitting: more data, simpler models, regularisation, early stopping, dropout (in neural networks).

| Application | ML type | Technique often used |
|---|---|---|
| House-price or crop-yield prediction | Supervised (regression) | Linear/multiple regression, random forest |
| Spam and fraud detection | Supervised (classification) | Naive Bayes, logistic regression, gradient boosting |
| Customer segmentation | Unsupervised (clustering) | k-means, hierarchical clustering |
| Image recognition | Supervised (deep learning) | Convolutional neural networks |
| Product recommendations | Supervised/unsupervised | Collaborative filtering, neural networks |
| Game playing, robot control | Reinforcement learning | Q-learning, deep RL |

## 3.8.2 Reinforcement learning (brief)

In **reinforcement learning (RL)**, an **agent** learns by **interacting with an environment**: in each **state** it takes an **action**, receives a **reward** (or penalty) and moves to a new state. It learns a **policy** (which action to take in each state) that **maximises the total reward** over time, balancing **exploration** (trying new actions) and **exploitation** (using what works). Algorithms include **Q-learning** and deep RL. Applications: game playing (AlphaGo), robot walking and grasping, traffic-signal control, recommendation and fine-tuning of chatbots with human feedback (RLHF).

## 3.8.3 Practice problems (with answers)

:::panel
1. Fit y = b_{0} + b_{1}x to (1, 3), (2, 5), (3, 7). Answer: b_{1} = 2, b_{0} = 1 (y = 1 + 2x).
2. A model has TP = 30, FP = 20, FN = 10, TN = 40. Find accuracy, precision and recall. Answer: 0.70, 0.60, 0.75.
3. Find the entropy of a set with 8 positive and 8 negative examples. Answer: 1.0.
4. Cluster 1, 2, 9, 10 into k = 2 clusters starting with centroids 1 and 2. Answer: {1, 2} and {9, 10}.
5. With P(spam) = 0.3, P("win" | spam) = 0.6 and P("win" | ham) = 0.05, find P(spam | "win"). Answer: 0.18/(0.18 + 0.035) = 0.84.
6. For an SVM with w = (6, 8), find the margin width. Answer: 2/10 = 0.2.
:::

# Quick Revision

:::panel
- AI techniques: ML, deep learning, NLP, computer vision, expert systems, search/planning, robotics, fuzzy logic. Mitchell: learns from experience E on task T measured by P.
- ML types: supervised (labelled), unsupervised (unlabelled), reinforcement (rewards), semi-supervised.
- Workflow: problem → data → preparation → features → split → train → evaluate → deploy. Avoid overfitting/underfitting.
- Linear regression: ŷ = b_{0} + b_{1}x; b_{1} = Σ(x − x_{m})(y − y_{m})/Σ(x − x_{m})^{2}; b_{0} = y_{m} − b_{1}x_{m}; MSE, R^{2}.
- Classification: logistic regression, decision tree, random forest, k-NN, naive Bayes, SVM, neural networks. Accuracy, precision TP/(TP + FP), recall TP/(TP + FN), F1.
- Clustering: k-means (assign to nearest centroid, update means, repeat), hierarchical, DBSCAN.
- Naive Bayes: P(C | X) ∝ P(C) Π P(x_{i} | C), independent features; good for text.
- Neural networks: weighted sum + bias + activation (sigmoid, ReLU); input, hidden, output layers; backpropagation + gradient descent; CNN, RNN, Transformer. Single neuron: AND/OR, not XOR.
- SVM: maximum-margin hyperplane w · x + b = 0; margin 2/‖w‖; support vectors; soft margin; kernel trick.
:::

# 3.9 Important Exam Questions

:::panel
1. Explain the different techniques used in AI.
2. Define machine learning. Explain supervised, unsupervised and reinforcement learning with examples.
3. Explain the steps in building a machine learning model.
4. What is regression? Fit a linear regression line to x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5 and predict y for x = 6.
5. Explain the k-nearest neighbour algorithm with its advantages and disadvantages. Find the nearest neighbour of (5, 5) among (2, 4), (7, 6), (4, 3) and (8, 2).
6. Explain classification techniques. Define accuracy, precision, recall and F1-score with an example.
7. Explain the k-means clustering algorithm with an example.
8. State Bayes' theorem and explain naive Bayes classification with an example.
9. Explain the structure of an artificial neural network and how it is trained.
10. Show how a perceptron implements AND and OR gates. Why can it not implement XOR?
11. Explain support vector machines: hyperplane, margin, support vectors and kernel trick.
:::
