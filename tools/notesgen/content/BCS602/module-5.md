---
code: BCS602
subject: Machine Learning
scheme: VTU 2022 Scheme
module: 5
title: Clustering Algorithms and Reinforcement Learning
syllabus: Clustering Algorithms: Introduction to Clustering Approaches, Proximity Measures, Hierarchical Clustering Algorithms, Partitional Clustering Algorithm, Density-based Methods, Grid-based Approach. Reinforcement Learning: Overview of Reinforcement Learning, Scope of Reinforcement Learning, Reinforcement Learning as Machine Learning, Components of Reinforcement Learning, Markov Decision Process, Multi-Arm Bandit Problem and Reinforcement Problem Types, Model-based Learning, Model Free Methods, Q-Learning, SARSA Learning. (Textbook: S. Sridhar and M. Vijayalakshmi, Machine Learning, Oxford University Press, chapters 13 (13.1 to 13.6) and 14 (14.1 to 14.10)) 
---

# 5.1 Introduction to Clustering Approaches

**Cluster analysis** divides a set of objects into groups (**clusters**) without any labels. Objects in one cluster are **similar** to each other (high intra-cluster similarity) and **different** from the objects of other clusters (low inter-cluster similarity). It is the main task of **unsupervised learning**.

:::fig Three clusters in a data set
type: draw
size: 450 136
arrow 50 22 230 22 navy
arrow 50 22 50 126 navy
text 234 18.4 "x_{1}" left bold size=7.4
text 50 129.4 "x_{2}" center bold size=7.4
pline 119.0 56.0 118.9 58.2 118.4 60.4 117.7 62.5 116.7 64.5 115.4 66.5 113.8 68.3 112.1 70.1 110.1 71.6 107.9 73.0 105.5 74.2 103.0 75.2 100.3 76.0 97.6 76.5 94.8 76.9 92.0 77.0 89.2 76.9 86.4 76.5 83.7 76.0 81.0 75.2 78.5 74.2 76.1 73.0 73.9 71.6 71.9 70.1 70.2 68.3 68.6 66.5 67.3 64.5 66.3 62.5 65.6 60.4 65.1 58.2 65.0 56.0 65.1 53.8 65.6 51.6 66.3 49.5 67.3 47.5 68.6 45.5 70.2 43.7 71.9 41.9 73.9 40.4 76.1 39.0 78.5 37.8 81.0 36.8 83.7 36.0 86.4 35.5 89.2 35.1 92.0 35.0 94.8 35.1 97.6 35.5 100.3 36.0 103.0 36.8 105.5 37.8 107.9 39.0 110.1 40.4 112.1 41.9 113.8 43.7 115.4 45.5 116.7 47.5 117.7 49.5 118.4 51.6 118.9 53.8 119.0 56.0 dash
circle 95.5 52.7 2.3 thin fill=blue
circle 108.2 56.2 2.3 thin fill=blue
circle 87.6 55.1 2.3 thin fill=blue
circle 95.5 58.1 2.3 thin fill=blue
circle 91.7 61.4 2.3 thin fill=blue
circle 87.5 58 2.3 thin fill=blue
circle 80.6 58.6 2.3 thin fill=blue
circle 88.6 56.5 2.3 thin fill=blue
circle 105.8 50.8 2.3 thin fill=blue
pline 169.0 100.0 168.9 102.2 168.4 104.4 167.7 106.5 166.7 108.5 165.4 110.5 163.8 112.3 162.1 114.1 160.1 115.6 157.9 117.0 155.5 118.2 153.0 119.2 150.3 120.0 147.6 120.5 144.8 120.9 142.0 121.0 139.2 120.9 136.4 120.5 133.7 120.0 131.0 119.2 128.5 118.2 126.1 117.0 123.9 115.6 121.9 114.1 120.2 112.3 118.6 110.5 117.3 108.5 116.3 106.5 115.6 104.4 115.1 102.2 115.0 100.0 115.1 97.8 115.6 95.6 116.3 93.5 117.3 91.5 118.6 89.5 120.2 87.7 121.9 85.9 123.9 84.4 126.1 83.0 128.5 81.8 131.0 80.8 133.7 80.0 136.4 79.5 139.2 79.1 142.0 79.0 144.8 79.1 147.6 79.5 150.3 80.0 153.0 80.8 155.5 81.8 157.9 83.0 160.1 84.4 162.1 85.9 163.8 87.7 165.4 89.5 166.7 91.5 167.7 93.5 168.4 95.6 168.9 97.8 169.0 100.0 dash
circle 145.9 96.9 2.3 thin fill=pink
circle 138.2 101.9 2.3 thin fill=pink
circle 144.3 109 2.3 thin fill=pink
circle 146.3 88.1 2.3 thin fill=pink
circle 133.6 89.7 2.3 thin fill=pink
circle 144.7 88.6 2.3 thin fill=pink
circle 142.8 102 2.3 thin fill=pink
circle 152.7 109.2 2.3 thin fill=pink
circle 143 91.1 2.3 thin fill=pink
pline 223.0 54.0 222.9 56.2 222.4 58.4 221.7 60.5 220.7 62.5 219.4 64.5 217.8 66.3 216.1 68.1 214.1 69.6 211.9 71.0 209.5 72.2 207.0 73.2 204.3 74.0 201.6 74.5 198.8 74.9 196.0 75.0 193.2 74.9 190.4 74.5 187.7 74.0 185.0 73.2 182.5 72.2 180.1 71.0 177.9 69.6 175.9 68.1 174.2 66.3 172.6 64.5 171.3 62.5 170.3 60.5 169.6 58.4 169.1 56.2 169.0 54.0 169.1 51.8 169.6 49.6 170.3 47.5 171.3 45.5 172.6 43.5 174.2 41.7 175.9 39.9 177.9 38.4 180.1 37.0 182.5 35.8 185.0 34.8 187.7 34.0 190.4 33.5 193.2 33.1 196.0 33.0 198.8 33.1 201.6 33.5 204.3 34.0 207.0 34.8 209.5 35.8 211.9 37.0 214.1 38.4 216.1 39.9 217.8 41.7 219.4 43.5 220.7 45.5 221.7 47.5 222.4 49.6 222.9 51.8 223.0 54.0 dash
circle 195.7 52.5 2.3 thin fill=green
circle 182.9 46.7 2.3 thin fill=green
circle 195.1 51.2 2.3 thin fill=green
circle 185.4 52.1 2.3 thin fill=green
circle 188.4 51.8 2.3 thin fill=green
circle 201.5 51.2 2.3 thin fill=green
circle 195.1 57.2 2.3 thin fill=green
circle 198.4 64.3 2.3 thin fill=green
circle 210.8 50 2.3 thin fill=green
text 270 101.4 "inside a cluster: small distances" left size=7.2
text 270 85.4 "between clusters: large distances" left size=7.2
text 270 63.4 "No labels are given. The groups" left size=7.2
text 270 51.4 "come only from the data." left size=7.2
:::

| Point | Clustering | Classification |
|---|---|---|
| Learning | Unsupervised | Supervised |
| Labels | Not known | Known in the training data |
| Result | Groups without names | A class for each object |
| Check | Difficult | With test data |

**Applications:** groups of customers, groups of similar documents and news, parts of a picture, genes with similar behaviour, social networks, unusual objects (fraud).

**Challenges:** the right number of clusters is not known; many attributes (distances lose their meaning); noise and outliers; very large data; different scales of the attributes; clusters of any shape.

**Advantages:** no labels needed, hidden structure is found, a helpful first step before other methods. **Disadvantages:** the result depends on the start values, the distance measure and the parameters; it may be hard to explain.

**Approaches:**

:::fig Approaches of clustering
type: draw
size: 450 116
poly 170 94 280 94 280 114 170 114 thin fill=grey
text 225 101.2 "Clustering" center bold size=7.8
line 225 94 225 86 navy
line 56 86 394 86 navy
line 56 86 56 78 navy
poly 9 56 103 56 103 78 9 78 thin fill=blue
text 56 64.3 "Partitional" center bold size=7.5
poly 9 21 103 21 103 51 9 51 thin fill=white
text 56 37.7 "k-means" center size=7.3
text 56 29.1 "k-medoids" center size=7.3
line 56 56 56 51 navy
line 169 86 169 78 navy
poly 122 56 216 56 216 78 122 78 thin fill=green
text 169 64.3 "Hierarchical" center bold size=7.5
poly 122 21 216 21 216 51 122 51 thin fill=white
text 169 37.7 "agglomerative" center size=7.3
text 169 29.1 "divisive" center size=7.3
line 169 56 169 51 navy
line 281 86 281 78 navy
poly 234 56 328 56 328 78 234 78 thin fill=cream
text 281 64.3 "Density-based" center bold size=7.5
poly 234 21 328 21 328 51 234 51 thin fill=white
text 281 37.7 "DBSCAN" center size=7.3
text 281 29.1 "mean shift" center size=7.3
line 281 56 281 51 navy
line 394 86 394 78 navy
poly 347 56 441 56 441 78 347 78 thin fill=pink
text 394 64.3 "Grid-based" center bold size=7.5
poly 347 21 441 21 441 51 347 51 thin fill=white
text 394 37.7 "STING" center size=7.3
text 394 29.1 "CLIQUE" center size=7.3
line 394 56 394 51 navy
:::

- **Partitional:** every object belongs to exactly one of k clusters.
- **Hierarchical:** clusters inside clusters, drawn as a tree.
- **Density-based:** a cluster is a region with many points.
- **Grid-based:** the space is divided into cells.

# 5.2 Proximity Measures

**Proximity** means similarity or distance. A **distance (metric)** d must fulfil: d ≥ 0, d(x, x) = 0, d(x, y) = d(y, x), and the triangle inequality d(x, z) ≤ d(x, y) + d(y, z).

**1. Numbers:**

| Distance | Formula | Remark |
|---|---|---|
| **Euclidean** | √(Σ(x_{i} − y_{i})²) | Straight line |
| **City block (Manhattan)** | Σ\|x_{i} − y_{i}\| | Way along the streets |
| **Chebyshev** | max \|x_{i} − y_{i}\| | Largest single difference |
| **Minkowski** | (Σ\|x_{i} − y_{i}\|^{r})^{1/r} | r = 1: city block, r = 2: Euclidean, r → ∞: Chebyshev |

:::note Example 1 (Distances)
**Question.** Find the distances between (0, 3) and (5, 8).

**Solution.** The differences are 5 and 5. Euclidean: √50 = **7.07**. City block: 5 + 5 = **10**. Chebyshev: **5**. Minkowski with r = 3: (125 + 125)^{1/3} = **6.30**.
:::

**2. Binary attributes.** Count the pairs: a = number of (1, 1), b = number of (1, 0), c = number of (0, 1), d = number of (0, 0).

- **Simple matching coefficient: SMC = (a + d)/(a + b + c + d)**
- **Jaccard coefficient: J = a/(a + b + c)**. It ignores (0, 0), which is good if "both have not" says nothing (shopping baskets).
- **Hamming distance = b + c**, the number of different places.

:::note Example 2 (Binary attributes)
**Question.** x = (1, 0, 0, 1, 1, 0), y = (1, 1, 0, 0, 1, 0). Find SMC, Jaccard and Hamming distance.

**Solution.** a = 2 (places 1 and 5), b = 1 (place 4), c = 1 (place 2), d = 2 (places 3 and 6).

SMC = 4/6 = **0.667**. Jaccard = 2/4 = **0.5**. Hamming distance = **2**.
:::

**3. Categorical attributes:** distance 0 if equal, 1 if different. Distance of two objects = (number of different attributes)/(number of attributes).

**4. Ordinal attributes:** replace the value by its rank r and use z = (r − 1)/(M − 1), where M is the number of ranks. Example: small, medium, large give 0, 0.5, 1. So d(small, large) = 1.

**5. Vectors, for example texts: cosine similarity**

$$ **cos(x, y) = ⟦frac x · y // |x| · |y|⟧**

It measures the angle. 1 = same direction, 0 = nothing in common. The length of the text has no influence.

:::note Example 3 (Cosine similarity)
**Question.** Two texts have the word counts (1, 1, 0, 2) and (2, 0, 1, 2).

**Solution.** x · y = 2 + 0 + 0 + 4 = 6. Lengths: √6 = 2.449 and √9 = 3. Similarity = 6/7.348 = **0.816**.
:::

# 5.3 Hierarchical Clustering Algorithms

They make a **hierarchy** of clusters. The picture is a tree, the **dendrogram**. Its height shows the distance at which two clusters are joined. We cut it at a chosen height and get the clusters.

- **Agglomerative (bottom-up):** start with every object as its own cluster. Join the two nearest clusters. Repeat until one cluster is left.
- **Divisive (top-down):** start with one cluster with all objects and split again and again.

Once two clusters are joined, this is never undone.

**Algorithm (agglomerative):**

1. Every object is a cluster. Calculate the distance matrix.
2. Join the two clusters with the smallest distance.
3. Calculate the new distances with the chosen **linkage**.
4. Repeat steps 2 and 3 until one cluster is left.

:::fig Linkage: the distance between two clusters
type: draw
size: 450 98
pline 64.0 62.0 63.9 64.8 63.6 67.6 63.0 70.3 62.3 73.0 61.3 75.5 60.2 77.9 58.9 80.1 57.4 82.1 55.8 83.8 54.0 85.4 52.1 86.7 50.2 87.7 48.2 88.4 46.1 88.9 44.0 89.0 41.9 88.9 39.8 88.4 37.8 87.7 35.9 86.7 34.0 85.4 32.2 83.8 30.6 82.1 29.1 80.1 27.8 77.9 26.7 75.5 25.7 73.0 25.0 70.3 24.4 67.6 24.1 64.8 24.0 62.0 24.1 59.2 24.4 56.4 25.0 53.7 25.7 51.0 26.7 48.5 27.8 46.1 29.1 43.9 30.6 41.9 32.2 40.2 34.0 38.6 35.9 37.3 37.8 36.3 39.8 35.6 41.9 35.1 44.0 35.0 46.1 35.1 48.2 35.6 50.2 36.3 52.1 37.3 54.0 38.6 55.8 40.2 57.4 41.9 58.9 43.9 60.2 46.1 61.3 48.5 62.3 51.0 63.0 53.7 63.6 56.4 63.9 59.2 64.0 62.0 dash
pline 134.0 54.0 133.9 56.8 133.6 59.6 133.0 62.3 132.3 65.0 131.3 67.5 130.2 69.9 128.9 72.1 127.4 74.1 125.8 75.8 124.0 77.4 122.1 78.7 120.2 79.7 118.2 80.4 116.1 80.9 114.0 81.0 111.9 80.9 109.8 80.4 107.8 79.7 105.9 78.7 104.0 77.4 102.2 75.8 100.6 74.1 99.1 72.1 97.8 69.9 96.7 67.5 95.7 65.0 95.0 62.3 94.4 59.6 94.1 56.8 94.0 54.0 94.1 51.2 94.4 48.4 95.0 45.7 95.7 43.0 96.7 40.5 97.8 38.1 99.1 35.9 100.6 33.9 102.2 32.2 104.0 30.6 105.9 29.3 107.8 28.3 109.8 27.6 111.9 27.1 114.0 27.0 116.1 27.1 118.2 27.6 120.2 28.3 122.1 29.3 124.0 30.6 125.8 32.2 127.4 33.9 128.9 35.9 130.2 38.1 131.3 40.5 132.3 43.0 133.0 45.7 133.6 48.4 133.9 51.2 134.0 54.0 dash
line 54 64 104 52 red
circle 40 48 2.6 thin fill=blue
circle 54 64 2.6 thin fill=blue
circle 34 70 2.6 thin fill=blue
circle 104 52 2.6 thin fill=green
circle 122 66 2.6 thin fill=green
circle 114 40 2.6 thin fill=green
text 78 9.4 "(a) single: nearest pair" center bold size=7.2
pline 210.0 62.0 209.9 64.8 209.6 67.6 209.0 70.3 208.3 73.0 207.3 75.5 206.2 77.9 204.9 80.1 203.4 82.1 201.8 83.8 200.0 85.4 198.1 86.7 196.2 87.7 194.2 88.4 192.1 88.9 190.0 89.0 187.9 88.9 185.8 88.4 183.8 87.7 181.9 86.7 180.0 85.4 178.2 83.8 176.6 82.1 175.1 80.1 173.8 77.9 172.7 75.5 171.7 73.0 171.0 70.3 170.4 67.6 170.1 64.8 170.0 62.0 170.1 59.2 170.4 56.4 171.0 53.7 171.7 51.0 172.7 48.5 173.8 46.1 175.1 43.9 176.6 41.9 178.2 40.2 180.0 38.6 181.9 37.3 183.8 36.3 185.8 35.6 187.9 35.1 190.0 35.0 192.1 35.1 194.2 35.6 196.2 36.3 198.1 37.3 200.0 38.6 201.8 40.2 203.4 41.9 204.9 43.9 206.2 46.1 207.3 48.5 208.3 51.0 209.0 53.7 209.6 56.4 209.9 59.2 210.0 62.0 dash
pline 280.0 54.0 279.9 56.8 279.6 59.6 279.0 62.3 278.3 65.0 277.3 67.5 276.2 69.9 274.9 72.1 273.4 74.1 271.8 75.8 270.0 77.4 268.1 78.7 266.2 79.7 264.2 80.4 262.1 80.9 260.0 81.0 257.9 80.9 255.8 80.4 253.8 79.7 251.9 78.7 250.0 77.4 248.2 75.8 246.6 74.1 245.1 72.1 243.8 69.9 242.7 67.5 241.7 65.0 241.0 62.3 240.4 59.6 240.1 56.8 240.0 54.0 240.1 51.2 240.4 48.4 241.0 45.7 241.7 43.0 242.7 40.5 243.8 38.1 245.1 35.9 246.6 33.9 248.2 32.2 250.0 30.6 251.9 29.3 253.8 28.3 255.8 27.6 257.9 27.1 260.0 27.0 262.1 27.1 264.2 27.6 266.2 28.3 268.1 29.3 270.0 30.6 271.8 32.2 273.4 33.9 274.9 35.9 276.2 38.1 277.3 40.5 278.3 43.0 279.0 45.7 279.6 48.4 279.9 51.2 280.0 54.0 dash
line 180 70 268 66 red
circle 186 48 2.6 thin fill=blue
circle 200 64 2.6 thin fill=blue
circle 180 70 2.6 thin fill=blue
circle 250 52 2.6 thin fill=green
circle 268 66 2.6 thin fill=green
circle 260 40 2.6 thin fill=green
text 224 9.4 "(b) complete: farthest pair" center bold size=7.2
pline 356.0 62.0 355.9 64.8 355.6 67.6 355.0 70.3 354.3 73.0 353.3 75.5 352.2 77.9 350.9 80.1 349.4 82.1 347.8 83.8 346.0 85.4 344.1 86.7 342.2 87.7 340.2 88.4 338.1 88.9 336.0 89.0 333.9 88.9 331.8 88.4 329.8 87.7 327.9 86.7 326.0 85.4 324.2 83.8 322.6 82.1 321.1 80.1 319.8 77.9 318.7 75.5 317.7 73.0 317.0 70.3 316.4 67.6 316.1 64.8 316.0 62.0 316.1 59.2 316.4 56.4 317.0 53.7 317.7 51.0 318.7 48.5 319.8 46.1 321.1 43.9 322.6 41.9 324.2 40.2 326.0 38.6 327.9 37.3 329.8 36.3 331.8 35.6 333.9 35.1 336.0 35.0 338.1 35.1 340.2 35.6 342.2 36.3 344.1 37.3 346.0 38.6 347.8 40.2 349.4 41.9 350.9 43.9 352.2 46.1 353.3 48.5 354.3 51.0 355.0 53.7 355.6 56.4 355.9 59.2 356.0 62.0 dash
pline 426.0 54.0 425.9 56.8 425.6 59.6 425.0 62.3 424.3 65.0 423.3 67.5 422.2 69.9 420.9 72.1 419.4 74.1 417.8 75.8 416.0 77.4 414.1 78.7 412.2 79.7 410.2 80.4 408.1 80.9 406.0 81.0 403.9 80.9 401.8 80.4 399.8 79.7 397.9 78.7 396.0 77.4 394.2 75.8 392.6 74.1 391.1 72.1 389.8 69.9 388.7 67.5 387.7 65.0 387.0 62.3 386.4 59.6 386.1 56.8 386.0 54.0 386.1 51.2 386.4 48.4 387.0 45.7 387.7 43.0 388.7 40.5 389.8 38.1 391.1 35.9 392.6 33.9 394.2 32.2 396.0 30.6 397.9 29.3 399.8 28.3 401.8 27.6 403.9 27.1 406.0 27.0 408.1 27.1 410.2 27.6 412.2 28.3 414.1 29.3 416.0 30.6 417.8 32.2 419.4 33.9 420.9 35.9 422.2 38.1 423.3 40.5 424.3 43.0 425.0 45.7 425.6 48.4 425.9 51.2 426.0 54.0 dash
line 332 48 396 52 thin
line 332 48 414 66 thin
line 332 48 406 40 thin
line 346 64 396 52 thin
line 346 64 414 66 thin
line 346 64 406 40 thin
line 326 70 396 52 thin
line 326 70 414 66 thin
line 326 70 406 40 thin
circle 332 48 2.6 thin fill=blue
circle 346 64 2.6 thin fill=blue
circle 326 70 2.6 thin fill=blue
circle 396 52 2.6 thin fill=green
circle 414 66 2.6 thin fill=green
circle 406 40 2.6 thin fill=green
text 370 9.4 "(c) average: all pairs" center bold size=7.2
:::

| Linkage | Distance of two clusters | Property |
|---|---|---|
| **Single (MIN)** | Smallest distance of two members | Finds long shapes; danger of chains |
| **Complete (MAX)** | Largest distance of two members | Compact clusters; sensitive to outliers |
| **Average** | Mean of all pairs | Compromise between both |
| **Centroid** | Distance of the centroids | Simple for numbers |

:::note Example 4 (Single linkage)
**Question.** Cluster the objects with single linkage and draw the dendrogram.

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **A** | 0 | | | | |
| **B** | 2 | 0 | | | |
| **C** | 6 | 5 | 0 | | |
| **D** | 10 | 9 | 4 | 0 | |
| **E** | 9 | 8 | 5 | 3 | 0 |

**Solution.** **Step 1:** smallest distance 2: join **A and B**. New distances (minimum): to C min(6, 5) = 5, to D min(10, 9) = 9, to E min(9, 8) = 8.

| | AB | C | D | E |
|---|---|---|---|---|
| **AB** | 0 | | | |
| **C** | 5 | 0 | | |
| **D** | 9 | 4 | 0 | |
| **E** | 8 | 5 | **3** | 0 |

**Step 2:** smallest distance 3: join **D and E**. d(DE, AB) = min(9, 8) = 8, d(DE, C) = min(4, 5) = 4.

| | AB | C | DE |
|---|---|---|---|
| **AB** | 0 | | |
| **C** | 5 | 0 | |
| **DE** | 8 | **4** | 0 |

**Step 3:** smallest distance 4: join **C and DE**. d(AB, CDE) = min(5, 8) = 5.

**Step 4:** join **AB and CDE** at the distance 5.
:::

:::note Example 5 (Complete and average linkage)
**Question.** Use the same matrix with complete linkage and with average linkage.

**Solution.** The first two steps are the same: A and B at 2, D and E at 3.

**Complete:** d(AB, C) = max(6, 5) = 6, d(AB, DE) = max(10, 9, 9, 8) = 10, d(C, DE) = max(4, 5) = **5**. Join C and DE at 5. Last step: d(AB, CDE) = max(6, 10) = **10**.

**Average:** d(AB, C) = (6 + 5)/2 = 5.5, d(AB, DE) = (10 + 9 + 9 + 8)/4 = 9, d(C, DE) = (4 + 5)/2 = **4.5**. Join C and DE at 4.5. Last step: (6 + 10 + 9 + 5 + 9 + 8)/6 = **7.83**.

The order is the same here, only the heights are different.
:::

:::fig Dendrograms of the example
type: draw
size: 450 146
arrow 60 26 60 130 navy
line 58 44 62 44 navy
text 55 41.4 "1" right size=6.6
line 58 62 62 62 navy
text 55 59.4 "2" right size=6.6
line 58 80 62 80 navy
text 55 77.4 "3" right size=6.6
line 58 98 62 98 navy
text 55 95.4 "4" right size=6.6
line 58 116 62 116 navy
text 55 113.4 "5" right size=6.6
text 80 16.4 "A" center bold size=7.4
text 104 16.4 "B" center bold size=7.4
text 132 16.4 "C" center bold size=7.4
text 158 16.4 "D" center bold size=7.4
text 182 16.4 "E" center bold size=7.4
text 56 135.4 "distance" center size=6.8
line 80 26 80 62 navy
line 104 26 104 62 navy
line 80 62 104 62 navy
line 158 26 158 80 navy
line 182 26 182 80 navy
line 158 80 182 80 navy
line 132 26 132 98 navy
line 170 80 170 98 navy
line 132 98 170 98 navy
line 92 62 92 116 navy
line 151 98 151 116 navy
line 92 116 151 116 navy
line 121.5 116 121.5 122 navy
text 130 3.4 "(a) single linkage" center bold size=7.2
arrow 280 26 280 130 navy
line 278 44 282 44 navy
text 275 41.4 "2" right size=6.6
line 278 62 282 62 navy
text 275 59.4 "4" right size=6.6
line 278 80 282 80 navy
text 275 77.4 "6" right size=6.6
line 278 98 282 98 navy
text 275 95.4 "8" right size=6.6
line 278 116 282 116 navy
text 275 113.4 "10" right size=6.6
text 300 16.4 "A" center bold size=7.4
text 324 16.4 "B" center bold size=7.4
text 352 16.4 "C" center bold size=7.4
text 378 16.4 "D" center bold size=7.4
text 402 16.4 "E" center bold size=7.4
text 276 135.4 "distance" center size=6.8
line 300 26 300 44 navy
line 324 26 324 44 navy
line 300 44 324 44 navy
line 378 26 378 53 navy
line 402 26 402 53 navy
line 378 53 402 53 navy
line 352 26 352 71 navy
line 390 53 390 71 navy
line 352 71 390 71 navy
line 312 44 312 116 navy
line 371 71 371 116 navy
line 312 116 371 116 navy
line 341.5 116 341.5 122 navy
text 350 3.4 "(b) complete linkage" center bold size=7.2
line 56 107 196 107 dash
text 200 104.4 "cut: 2 clusters" left size=7
:::

**Advantages:** the number of clusters need not be known, and the dendrogram shows the structure. **Disadvantages:** slow for large data (distance matrix with N² entries), a wrong join cannot be corrected.

## 5.3.1 Mean-shift clustering

**Mean shift** is a method without a fixed number of clusters. It moves every point to the place with the highest density.

1. Put a circle (window) with the radius r (**bandwidth**) around a point.
2. Calculate the mean of all points in the window.
3. Move the centre of the window to this mean.
4. Repeat until it no longer moves. This is a **peak** of the density.
5. Points whose windows end at the same peak form one cluster.

**Advantages:** no number of clusters, any shape, only one parameter, robust against outliers. **Disadvantages:** the bandwidth is hard to choose, slow, weak with many attributes.

# 5.4 Partitional Clustering Algorithm: k-Means

**k-means** divides the objects into **k** clusters, where k is given. Each cluster is represented by its mean, the **centroid**.

**Algorithm:**

1. Choose k start centroids (seeds).
2. Give every object to the nearest centroid.
3. Calculate the new centroid (mean) of every cluster.
4. Repeat steps 2 and 3 until no object changes its cluster.

It makes the **sum of squared errors** smaller in every step:

$$ **SSE = Σ (distance of each object to the centroid of its cluster)²**

:::note Example 6 (k-means)
**Question.** Apply k-means with k = 2. Objects 2 and 5 are the initial seeds.

| Object | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **x** | 2 | 4 | 6 | 10 | 12 |
| **y** | 4 | 6 | 8 | 4 | 4 |

**Solution.** **Iteration 1:** centroids c₁ = (4, 6), c₂ = (12, 4).

| Object | Distance to c₁ | Distance to c₂ | Cluster |
|---|---|---|---|
| 1 (2, 4) | √8 = 2.83 | 10 | 1 |
| 2 (4, 6) | 0 | √68 = 8.25 | 1 |
| 3 (6, 8) | √8 = 2.83 | √52 = 7.21 | 1 |
| 4 (10, 4) | √40 = 6.32 | 2 | 2 |
| 5 (12, 4) | √68 = 8.25 | 0 | 2 |

New centroids: c₁ = ((2 + 4 + 6)/3, (4 + 6 + 8)/3) = **(4, 6)**, c₂ = ((10 + 12)/2, (4 + 4)/2) = **(11, 4)**.

**Iteration 2:**

| Object | Distance to (4, 6) | Distance to (11, 4) | Cluster |
|---|---|---|---|
| 1 | 2.83 | 9 | 1 |
| 2 | 0 | 7.28 | 1 |
| 3 | 2.83 | 6.40 | 1 |
| 4 | 6.32 | 1 | 2 |
| 5 | 8.25 | 1 | 2 |

No object changes, so the algorithm stops. **Cluster 1 = {1, 2, 3}, cluster 2 = {4, 5}.** SSE = 8 + 0 + 8 + 1 + 1 = **18**.
:::

:::fig Result of k-means
type: draw
size: 450 150
arrow 60 26 228 26 navy
arrow 60 26 60 138.8 navy
text 232 22.4 "x" left bold size=7.4
text 60 142.2 "y" center bold size=7.4
text 84 15.4 "2" center size=6.4
text 108 15.4 "4" center size=6.4
text 132 15.4 "6" center size=6.4
text 156 15.4 "8" center size=6.4
text 180 15.4 "10" center size=6.4
text 204 15.4 "12" center size=6.4
text 55 47.4 "2" right size=6.4
text 55 71.4 "4" right size=6.4
text 55 95.4 "6" right size=6.4
text 55 119.4 "8" right size=6.4
pline 139.8 129.8 138.2 131.1 136.2 132.1 133.9 132.6 131.3 132.8 128.5 132.6 125.4 132.1 122.2 131.1 118.8 129.8 115.3 128.1 111.7 126.2 108.0 123.9 104.4 121.3 100.8 118.4 97.3 115.4 93.9 112.1 90.6 108.7 87.6 105.2 84.7 101.6 82.1 98.0 79.8 94.3 77.9 90.7 76.2 87.2 74.9 83.8 73.9 80.6 73.4 77.5 73.2 74.7 73.4 72.1 73.9 69.8 74.9 67.8 76.2 66.2 77.8 64.9 79.8 63.9 82.1 63.4 84.7 63.2 87.5 63.4 90.6 63.9 93.8 64.9 97.2 66.2 100.7 67.9 104.3 69.8 108.0 72.1 111.6 74.7 115.2 77.6 118.7 80.6 122.1 83.9 125.4 87.3 128.4 90.8 131.3 94.4 133.9 98.0 136.2 101.7 138.1 105.3 139.8 108.8 141.1 112.2 142.1 115.4 142.6 118.5 142.8 121.3 142.6 123.9 142.1 126.2 141.1 128.2 139.8 129.8 dash
pline 217.0 74.0 216.9 75.5 216.5 76.9 215.8 78.3 214.8 79.7 213.7 81.0 212.2 82.2 210.6 83.4 208.7 84.4 206.7 85.3 204.5 86.1 202.2 86.8 199.7 87.3 197.2 87.7 194.6 87.9 192.0 88.0 189.4 87.9 186.8 87.7 184.3 87.3 181.8 86.8 179.5 86.1 177.3 85.3 175.3 84.4 173.4 83.4 171.8 82.2 170.3 81.0 169.2 79.7 168.2 78.3 167.5 76.9 167.1 75.5 167.0 74.0 167.1 72.5 167.5 71.1 168.2 69.7 169.2 68.3 170.3 67.0 171.8 65.8 173.4 64.6 175.3 63.6 177.3 62.7 179.5 61.9 181.8 61.2 184.3 60.7 186.8 60.3 189.4 60.1 192.0 60.0 194.6 60.1 197.2 60.3 199.7 60.7 202.2 61.2 204.5 61.9 206.7 62.7 208.7 63.6 210.6 64.6 212.2 65.8 213.7 67.0 214.8 68.3 215.8 69.7 216.5 71.1 216.9 72.5 217.0 74.0 dash
circle 84 74 2.8 thin fill=blue
circle 132 122 2.8 thin fill=blue
poly 177.4 71.4 182.6 71.4 182.6 76.6 177.4 76.6 thin fill=pink
poly 201.4 71.4 206.6 71.4 206.6 76.6 201.4 76.6 thin fill=pink
circle 108 98 2.8 thin fill=blue
line 103 98 113 98 red
line 108 93 108 103 red
line 187 74 197 74 red
line 192 69 192 79 red
text 260 103.4 "red cross: final centroid" left size=7.2
text 260 87.4 "cluster 1 (objects 1, 2, 3): (4, 6)" left size=7.2
text 260 71.4 "cluster 2 (objects 4, 5): (11, 4)" left size=7.2
:::

**Choosing k: elbow method.** Calculate the SSE for k = 1, 2, 3, … and draw it. The SSE always falls. Take the k at the bend (elbow), where it starts to fall only slowly.

| Advantages | Disadvantages |
|---|---|
| Simple and fast, also for large data | k must be given |
| Always stops | Result depends on the start; it can be only a local minimum |
| Easy to explain | Sensitive to outliers and to the scale |
| | Finds only round clusters of similar size; only for numbers |

**k-medoids** uses a real object (the medoid) as the centre instead of the mean. It is less sensitive to outliers.

# 5.5 Density-based Methods: DBSCAN

**DBSCAN** (density-based spatial clustering of applications with noise) looks for **dense regions** that are separated by empty regions. It finds clusters of **any shape** and marks **noise**.

**Two parameters:** the radius **ε** (epsilon) and the minimum number of points **MinPts**.

:::fig Core point, border point and noise point
type: draw
size: 450 114
pline 150.0 64.0 149.8 68.2 149.1 72.3 148.0 76.4 146.5 80.3 144.6 84.0 142.4 87.5 139.7 90.8 136.8 93.7 133.5 96.4 130.0 98.6 126.3 100.5 122.4 102.0 118.3 103.1 114.2 103.8 110.0 104.0 105.8 103.8 101.7 103.1 97.6 102.0 93.7 100.5 90.0 98.6 86.5 96.4 83.2 93.7 80.3 90.8 77.6 87.5 75.4 84.0 73.5 80.3 72.0 76.4 70.9 72.3 70.2 68.2 70.0 64.0 70.2 59.8 70.9 55.7 72.0 51.6 73.5 47.7 75.4 44.0 77.6 40.5 80.3 37.2 83.2 34.3 86.5 31.6 90.0 29.4 93.7 27.5 97.6 26.0 101.7 24.9 105.8 24.2 110.0 24.0 114.2 24.2 118.3 24.9 122.4 26.0 126.3 27.5 130.0 29.4 133.5 31.6 136.8 34.3 139.7 37.2 142.4 40.5 144.6 44.0 146.5 47.7 148.0 51.6 149.1 55.7 149.8 59.8 150.0 64.0 thin
pline 186.0 64.0 185.8 68.2 185.1 72.3 184.0 76.4 182.5 80.3 180.6 84.0 178.4 87.5 175.7 90.8 172.8 93.7 169.5 96.4 166.0 98.6 162.3 100.5 158.4 102.0 154.3 103.1 150.2 103.8 146.0 104.0 141.8 103.8 137.7 103.1 133.6 102.0 129.7 100.5 126.0 98.6 122.5 96.4 119.2 93.7 116.3 90.8 113.6 87.5 111.4 84.0 109.5 80.3 108.0 76.4 106.9 72.3 106.2 68.2 106.0 64.0 106.2 59.8 106.9 55.7 108.0 51.6 109.5 47.7 111.4 44.0 113.6 40.5 116.3 37.2 119.2 34.3 122.5 31.6 126.0 29.4 129.7 27.5 133.6 26.0 137.7 24.9 141.8 24.2 146.0 24.0 150.2 24.2 154.3 24.9 158.4 26.0 162.3 27.5 166.0 29.4 169.5 31.6 172.8 34.3 175.7 37.2 178.4 40.5 180.6 44.0 182.5 47.7 184.0 51.6 185.1 55.7 185.8 59.8 186.0 64.0 dash
circle 92 78 2.6 thin fill=blue
circle 88 54 2.6 thin fill=blue
circle 106 90 2.6 thin fill=blue
circle 126 44 2.6 thin fill=blue
circle 110 64 3.6 thin fill=pink
circle 146 64 3.6 thin fill=green
circle 222 64 3.6 thin fill=grey
pline 252.0 64.0 251.8 67.1 251.3 70.2 250.5 73.3 249.4 76.2 248.0 79.0 246.3 81.6 244.3 84.1 242.1 86.3 239.6 88.3 237.0 90.0 234.2 91.4 231.3 92.5 228.2 93.3 225.1 93.8 222.0 94.0 218.9 93.8 215.8 93.3 212.7 92.5 209.8 91.4 207.0 90.0 204.4 88.3 201.9 86.3 199.7 84.1 197.7 81.6 196.0 79.0 194.6 76.2 193.5 73.3 192.7 70.2 192.2 67.1 192.0 64.0 192.2 60.9 192.7 57.8 193.5 54.7 194.6 51.8 196.0 49.0 197.7 46.4 199.7 43.9 201.9 41.7 204.4 39.7 207.0 38.0 209.8 36.6 212.7 35.5 215.8 34.7 218.9 34.2 222.0 34.0 225.1 34.2 228.2 34.7 231.3 35.5 234.2 36.6 237.0 38.0 239.6 39.7 242.1 41.7 244.3 43.9 246.3 46.4 248.0 49.0 249.4 51.8 250.5 54.7 251.3 57.8 251.8 60.9 252.0 64.0 dash
line 110 64 80 37.5 thin
text 92 39.4 "ε" center bold size=7.6
text 104 63.4 "core" right bold size=7
text 152 70.4 "border" left bold size=7
text 222 71.4 "noise" center bold size=7
text 268 85.4 "MinPts = 4" left bold size=7.4
text 268 69.4 "core: 6 points in its circle" left size=7.2
text 268 55.4 "border: 3 points, one is the core point" left size=7.2
text 268 41.4 "noise: only itself" left size=7.2
:::

- **Core point:** at least MinPts points (with itself) lie within the distance ε.
- **Border point:** it has fewer neighbors, but lies in the ε-neighborhood of a core point.
- **Noise point (outlier):** neither core nor border.

**Connections:**

- **Directly density reachable:** q lies in the ε-neighborhood of the core point p.
- **Density reachable:** there is a chain of directly reachable points from p to q.
- **Density connected:** p and q are both density reachable from a common point o.

**Algorithm:**

1. Take a point p that was not visited. Find all points within ε.
2. If there are at least MinPts points, p is a core point: start a new cluster and add all points that are density reachable from p.
3. Otherwise mark p as noise for now. It can become a border point later.
4. Repeat until all points are visited.

:::note Example 7 (DBSCAN)
**Question.** ε = 1.5, MinPts = 3 (the point itself counts). Points: A(1, 1), B(1, 2), C(2, 1), D(2, 2), E(3, 3), F(8, 8), G(8, 9), H(9, 8), I(5, 6).

**Solution.**

| Point | Points within 1.5 | Number | Type |
|---|---|---|---|
| A | A, B, C, D | 4 | Core |
| B | A, B, C, D | 4 | Core |
| C | A, B, C, D | 4 | Core |
| D | A, B, C, D, E | 5 | Core |
| E | D, E | 2 | **Border** (neighbor of the core point D) |
| F, G, H | F, G, H | 3 | Core |
| I | I | 1 | **Noise** |

**Cluster 1 = {A, B, C, D, E}, cluster 2 = {F, G, H}, noise = {I}.**
:::

| Advantages | Disadvantages |
|---|---|
| Number of clusters not needed | ε and MinPts are hard to choose |
| Clusters of any shape | Problems if the clusters have different densities |
| Finds outliers | Weak with many attributes |

# 5.6 Grid-based Approach

The space is divided into a finite number of **cells** (a grid). The work is done with the cells and not with the single objects. So the time depends mainly on the **number of cells**, which is good for very large data.

**Terms:**

- **Cell (unit):** a rectangle of the grid. **Density of a cell:** number (or share) of points in it.
- **Dense cell:** its density is at least the threshold τ.
- **Cluster:** the largest set of **connected** dense cells (cells with a common side).

**STING (statistical information grid)** uses several layers of cells. Every cell of a higher layer is divided into smaller cells of the next layer, and count, mean, standard deviation, minimum and maximum are stored. A query starts at a high layer and goes down only into cells that are relevant.

## 5.6.1 CLIQUE

**CLIQUE** (clustering in quest) is **grid-based and density-based**. It is made for data with **many attributes** and finds clusters in **subspaces**, that means in a part of the attributes.

**Main idea (Apriori property):** if a cell is dense in k dimensions, then its projections into k − 1 dimensions are also dense. So we need to look only at places where all projections are dense.

:::fig CLIQUE: dense intervals first, then dense cells
type: draw
size: 450 144
poly 90 34 114 34 114 58 90 58 thin fill=white
poly 90 58 114 58 114 82 90 82 thin fill=white
poly 90 82 114 82 114 106 90 106 thin fill=white
poly 90 106 114 106 114 130 90 130 thin fill=white
poly 114 34 138 34 138 58 114 58 thin fill=white
poly 114 58 138 58 138 82 114 82 thin fill=green
poly 114 82 138 82 138 106 114 106 thin fill=white
poly 114 106 138 106 138 130 114 130 thin fill=white
poly 138 34 162 34 162 58 138 58 thin fill=white
poly 138 58 162 58 162 82 138 82 thin fill=green
poly 138 82 162 82 162 106 138 106 thin fill=green
poly 138 106 162 106 162 130 138 130 thin fill=white
poly 162 34 186 34 186 58 162 58 thin fill=white
poly 162 58 186 58 186 82 162 82 thin fill=white
poly 162 82 186 82 186 106 162 106 thin fill=white
poly 162 106 186 106 186 130 162 130 thin fill=white
circle 121 65 1.9 thin fill=blue
circle 131 74 1.9 thin fill=blue
circle 122 75 1.9 thin fill=blue
circle 131 65 1.9 thin fill=blue
circle 121 89 1.9 thin fill=blue
circle 145 65 1.9 thin fill=blue
circle 155 74 1.9 thin fill=blue
circle 146 75 1.9 thin fill=blue
circle 145 89 1.9 thin fill=blue
circle 155 98 1.9 thin fill=blue
circle 146 99 1.9 thin fill=blue
circle 155 89 1.9 thin fill=blue
circle 97 41 1.9 thin fill=blue
circle 97 113 1.9 thin fill=blue
circle 169 41 1.9 thin fill=blue
circle 169 113 1.9 thin fill=blue
text 102 23.4 "x1" center bold size=7
text 102 13.4 "2" center size=7.2
text 84 43.4 "y1" right bold size=7
text 62 43.4 "2" center size=7.2
text 126 23.4 "x2" center bold size=7
text 126 13.4 "5" center size=7.2
text 84 67.4 "y2" right bold size=7
text 62 67.4 "7" center size=7.2
text 150 23.4 "x3" center bold size=7
text 150 13.4 "7" center size=7.2
text 84 91.4 "y3" right bold size=7
text 62 91.4 "5" center size=7.2
text 174 23.4 "x4" center bold size=7
text 174 13.4 "2" center size=7.2
text 84 115.4 "y4" right bold size=7
text 62 115.4 "2" center size=7.2
text 62 134.4 "points" center italic size=6.8
text 192 13.4 "points in the column" left italic size=6.8
text 232 109.4 "Threshold τ = 3" left bold size=7.4
text 232 93.4 "dense in x: x2 (5) and x3 (7)" left size=7.2
text 232 79.4 "dense in y: y2 (7) and y3 (5)" left size=7.2
text 232 61.4 "green: dense 2-dimensional cells" left size=7.2
text 232 47.4 "They touch: one cluster." left size=7.2
:::

**Steps of CLIQUE:**

1. Divide each dimension into ξ intervals of equal width.
2. Count the points of every 1-dimensional unit. Keep the **dense** units (at least τ points).
3. Combine dense (k − 1)-dimensional units to **candidates** with k dimensions. Delete candidates that have a projection that is not dense.
4. Count the points of the candidates and keep the dense ones. Repeat with k + 1 until no dense unit is found.
5. In every subspace join **connected dense units** to clusters.
6. Describe each cluster with the smallest number of rectangles (minimal description).

:::note Example 8 (CLIQUE)
**Question.** τ = 3. In the figure above, which 2-dimensional cells have to be counted, and which cluster results?

**Solution.** Dense intervals in x: x2 and x3. Dense intervals in y: y2 and y3. Candidates: (x2, y2), (x2, y3), (x3, y2), (x3, y3): only **4** of the 16 cells must be counted. The counts are 4, 1, 3 and 4. Dense: (x2, y2), (x3, y2), (x3, y3). They have common sides, so they form **one cluster**.
:::

**Advantages:** finds the subspaces by itself, the order of the data has no influence, good for large data. **Disadvantages:** the result depends on the grid size and on τ; the border of the clusters is not exact.

# 5.7 Overview of Reinforcement Learning

**Reinforcement learning (RL)** is learning by **trial and error**. An **agent** acts in an **environment** and gets **rewards** or **penalties**. It learns which action is best in which situation, so that the **total reward** becomes as large as possible. This is how a child learns to ride a bicycle and how a dog learns a trick.

**Characteristics:**

- No teacher gives the right answer, there is only a **reward signal**.
- **Sequential decisions:** an action has an influence on the later states.
- **Delayed reward:** a good move in a game may bring the reward much later.
- **Exploration and exploitation:** try new things, and use what is known to be good.

# 5.8 Scope of Reinforcement Learning

**RL is suitable** if decisions follow each other, if there is a reward, and if the agent can practise (often in a simulation). **It is not suitable** if labelled data are available and no interaction is needed, or if wrong actions are too dangerous and no simulation exists.

**Applications:** games (chess, Go, video games), robot control, self-driving cars, traffic lights, control of power and cooling, advertising and recommendation, dialogue systems, management of stocks of goods.

**Challenges:**

1. **Design of the reward.** A wrong reward leads to wrong behaviour.
2. **No model of the environment** is known in many real problems.
3. **Partly observable states:** the agent does not see everything.
4. **Time:** very many trials are needed for large problems.
5. **Complexity:** the number of states grows very fast.

# 5.9 Reinforcement Learning as Machine Learning

| Point | Supervised learning | Unsupervised learning | Reinforcement learning |
|---|---|---|---|
| **Data** | Labelled examples | Unlabelled data | Own experience by acting |
| **Feedback** | Right answer, at once | None | Reward, often late |
| **Aim** | Predict the label | Find structure | Largest total reward |
| **Decisions** | Independent of each other | None | Each one changes the next state |
| **Example** | Spam filter | Customer groups | Chess program |

# 5.10 Components of Reinforcement Learning

:::fig The agent and its environment
type: draw
size: 450 122
poly 170 86 280 86 280 114 170 114 thin fill=blue
text 225 97 "Agent" center bold size=8.4
poly 170 14 280 14 280 42 170 42 thin fill=green
text 225 25 "Environment" center bold size=8.4
pline 280.0 100.0 340.0 100.0 340.0 28.0 navy
arrow 340 28 281 28 navy
text 346 61.4 "action a" left bold size=7.6
pline 170.0 34.0 110.0 34.0 110.0 106.0 navy
arrow 110 106 169 106 navy
text 104 67.4 "state s" right bold size=7.6
pline 170.0 22.0 134.0 22.0 134.0 94.0 red
arrow 134 94 169 94 red
text 140 61.4 "reward r" left bold size=7.6
:::

- **Agent:** the learner that decides, for example a robot.
- **Environment:** everything outside the agent.
- **State s:** description of the present situation. **Start state** and **goal state** are special states.
- **Action a:** what the agent can do.
- **Reward r:** a number from the environment. Positive = good, negative = penalty. It is **immediate**.
- **Policy π:** the rule for the behaviour: π(s) = a. The **optimal policy π\*** gives the largest total reward.
- **Value function V(s):** expected total reward from the state s on. It looks at the **long run**.
- **Model:** how the environment reacts: next state and reward. It may be known or unknown.

**Episode:** one run from the start state to the end state.

**Return with a discount factor γ** (0 ≤ γ ≤ 1). Later rewards count less:

$$ **G = r_{1} + γ r_{2} + γ² r_{3} + …**

γ near 0: the agent thinks only of the next reward. γ near 1: it looks far into the future. For tasks without an end γ < 1 keeps the sum finite.

:::note Example 9 (Return)
**Question.** The rewards of an episode are 2, 4, 10. Find the return for γ = 1 and γ = 0.5.

**Solution.** γ = 1: 2 + 4 + 10 = **16**. γ = 0.5: 2 + 0.5 · 4 + 0.25 · 10 = **6.5**.
:::

**Types of tasks and learning:**

- **Episodic task:** has an end (a game). **Continuing task:** has no end (control of a power station).
- **Positive reinforcement:** a reward makes the behaviour stronger. **Negative reinforcement:** the behaviour becomes stronger because something bad stops or is avoided.
- **Model-based** and **model-free** methods. **Passive** learning evaluates a given policy, **active** learning also improves it.

# 5.11 Markov Decision Process (MDP)

An MDP is the mathematical description of an RL problem: **(S, A, P, R, γ)**.

- **S** set of states, **A** set of actions
- **P(s' | s, a)** probability that the action a leads from s to s'
- **R(s, a)** reward, **γ** discount factor

**Markov property:** the next state depends only on the **present** state and action, not on the history: P(s_{t+1} | s_{t}) = P(s_{t+1} | s_{1}, …, s_{t}). The state holds all important information.

**Markov chain:** only states and transition probabilities, no actions and no rewards.

:::note Example 10 (Markov chain)
**Question.** Two shops share the customers. 80% of the customers of shop A come back to A, 20% go to B. 90% of the customers of B stay, 10% go to A. Today A has 40% and B 60%. What are the shares after one and after two weeks?

**Solution.** Week 1: A = 0.4 · 0.8 + 0.6 · 0.1 = **0.38**, B = **0.62**.

Week 2: A = 0.38 · 0.8 + 0.62 · 0.1 = **0.366**, B = **0.634**.

In the long run A = 1/3 and B = 2/3, because then 0.2 · A = 0.1 · B.
:::

:::fig Markov chain of the two shops
type: draw
size: 450 96
circle 150 56 20 fill=blue
text 150 53.4 "A" center bold size=9
circle 300 56 20 fill=green
text 300 53.4 "B" center bold size=9
pline 168.0 65.0 172.7 67.1 177.4 68.9 182.1 70.6 186.8 72.2 191.5 73.5 196.3 74.7 201.0 75.7 205.7 76.5 210.4 77.1 215.1 77.6 219.8 77.9 224.5 78.0 229.2 77.9 233.9 77.7 238.6 77.3 243.3 76.7 248.0 75.9 252.8 74.9 257.5 73.8 262.2 72.5 266.9 71.0 271.6 69.3 276.3 67.5 navy
arrow 268 70.4 282 64.6 navy
pline 282.0 47.0 277.3 44.9 272.6 43.1 267.9 41.4 263.2 39.8 258.5 38.5 253.7 37.3 249.0 36.3 244.3 35.5 239.6 34.9 234.9 34.4 230.2 34.1 225.5 34.0 220.8 34.1 216.1 34.3 211.4 34.7 206.7 35.3 202.0 36.1 197.2 37.1 192.5 38.2 187.8 39.5 183.1 41.0 178.4 42.7 173.7 44.5 navy
arrow 182 41.6 168 47.4 navy
text 225 83.4 "0.2" center bold size=7.6
text 225 23.4 "0.1" center bold size=7.6
pline 130.5 63.6 129.0 65.3 127.3 66.8 125.3 67.9 123.2 68.6 121.0 69.0 118.7 68.9 116.5 68.5 114.4 67.7 112.5 66.6 110.8 65.1 109.3 63.4 108.2 61.5 107.4 59.3 107.0 57.1 107.0 54.9 107.4 52.7 108.2 50.5 109.3 48.6 110.8 46.9 112.5 45.4 114.4 44.3 116.5 43.5 118.7 43.1 121.0 43.0 123.2 43.4 125.3 44.1 127.3 45.2 129.0 46.7 130.5 48.4 navy
pline 319.5 63.6 321.0 65.3 322.7 66.8 324.7 67.9 326.8 68.6 329.0 69.0 331.3 68.9 333.5 68.5 335.6 67.7 337.5 66.6 339.2 65.1 340.7 63.4 341.8 61.5 342.6 59.3 343.0 57.1 343.0 54.9 342.6 52.7 341.8 50.5 340.7 48.6 339.2 46.9 337.5 45.4 335.6 44.3 333.5 43.5 331.3 43.1 329.0 43.0 326.8 43.4 324.7 44.1 322.7 45.2 321.0 46.7 319.5 48.4 navy
text 98 53.4 "0.8" right bold size=7.6
text 352 53.4 "0.9" left bold size=7.6
arrow 127.3 45.2 130.5 48.4 navy
arrow 322.7 45.2 319.5 48.4 navy
:::

# 5.12 Multi-Arm Bandit Problem

A player stands in front of N slot machines ("one-armed bandits"). Each has an unknown probability of winning. Which arms should he pull to win as much as possible? It is the simplest RL problem: only **one state**, many actions.

**Exploration:** pull arms that are not well known, to learn. **Exploitation:** pull the arm that was best so far. Only exploiting can miss a better arm. Only exploring wastes money.

**Value of an action** = mean of its rewards so far. Update without storing all rewards:

$$ **Q_{new}(a) = Q(a) + ⟦frac 1 // n⟧ (r − Q(a))**

**Strategies:**

- **Greedy:** always the arm with the largest Q.
- **ε-greedy:** with the probability 1 − ε the best arm, with the probability ε a random arm.
- **ε-decreasing:** much exploration at the start, less later.
- **Upper confidence bound (UCB):** prefers arms that are good **or** not well known.

:::note Example 11 (Bandit with the ε-greedy strategy)
**Question.** Rewards so far: arm A: 1, 0, 1; arm B: 0, 1; arm C: 1, 1, 1, 0. (a) Which arm is greedy? (b) With which probability is C chosen for ε = 0.1? (c) C is pulled and gives 0. Find the new Q(C).

**Solution.** (a) Q(A) = 2/3 = 0.67, Q(B) = 0.5, Q(C) = 3/4 = 0.75: **arm C**.

(b) 0.9 + 0.1/3 = **0.933**.

(c) n = 5: Q = 0.75 + (0 − 0.75)/5 = **0.60**.
:::

**Reinforcement problem types:** according to what is known, there are **model-based** problems (P and R are known or learned: planning) and **model-free** problems (learning only from experience).

# 5.13 Model-based Learning

If the model (P and R) is known, the best policy can be **calculated** with **dynamic programming**. The basis is the **Bellman equation**:

$$ **V(s) = max over a [ R(s, a) + γ Σ P(s' | s, a) V(s') ]**

In words: value of a state = best of (reward now + discounted value of the next state).

**Value iteration:**

1. Set V(s) = 0 for all states.
2. Calculate the right side of the Bellman equation for every state.
3. Repeat until the values hardly change.
4. Policy: in each state take the action that gives the maximum.

**Policy iteration:** start with any policy. **Evaluate** it (calculate V for this policy), then **improve** it (take the better action in each state). Repeat until the policy no longer changes.

:::fig Row of states with the final values
type: draw
size: 450 96
poly 53 41 127 41 127 75 53 75 thin fill=blue
text 90 59.4 "A" center bold size=8
text 90 50.8 "V = 6.2" center bold size=8
poly 143 41 217 41 217 75 143 75 thin fill=blue
text 180 59.4 "B" center bold size=8
text 180 50.8 "V = 8" center bold size=8
poly 233 41 307 41 307 75 233 75 thin fill=blue
text 270 59.4 "C" center bold size=8
text 270 50.8 "V = 10" center bold size=8
poly 323 41 397 41 397 75 323 75 thin fill=green
text 360 59.4 "G" center bold size=8
text 360 50.8 "goal" center bold size=8
arrow 127 58 143 58 red
arrow 217 58 233 58 red
arrow 307 58 323 58 red
text 135 81.4 "−1" center bold size=7.4
text 225 81.4 "−1" center bold size=7.4
text 315 81.4 "+10" center bold size=7.4
text 225 23.4 "red arrows: best policy, numbers above: reward of the step to the right" center size=7.2
:::

:::note Example 12 (Value iteration)
**Question.** States A, B, C and the goal G in a row. Actions: left, right. Every step costs −1, the step into G gives +10. γ = 0.9. Find the values and the best policy. (In A "left" means staying in A.)

**Solution.**

| Iteration | V(A) | V(B) | V(C) |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | −1 | −1 | 10 |
| 2 | −1 + 0.9 · (−1) = −1.9 | −1 + 0.9 · 10 = 8 | 10 |
| 3 | −1 + 0.9 · 8 = 6.2 | 8 | 10 |
| 4 | 6.2 | 8 | 10 |

The values no longer change: **V(A) = 6.2, V(B) = 8, V(C) = 10**. Check of B: right gives 8, left gives −1 + 0.9 · 6.2 = 4.58. **Best policy: always right.**
:::

# 5.14 Model Free Methods

The model is **not known**. The agent learns from **experience**, that means from episodes of states, actions and rewards.

**1. Monte Carlo (MC) methods.** Play a whole episode, then calculate the return G from each visited state. V(s) is the **mean** of the returns. Update: V(s) ← V(s) + α(G − V(s)). Only for tasks with an end.

- **First-visit MC:** only the first visit of a state in an episode counts. **Every-visit MC:** all visits count.

**2. Temporal difference (TD) learning.** It does not wait for the end. After **every step** it uses the estimate of the next state:

$$ **V(s) ← V(s) + α [ r + γ V(s') − V(s) ]**

The term in brackets is the **TD error**: the difference between the new estimate r + γV(s') and the old one.

| Point | Monte Carlo | Temporal difference | Dynamic programming |
|---|---|---|---|
| Model needed | No | No | Yes |
| Update | At the end of the episode | After every step | All states together |
| Uses estimates of other states | No | Yes | Yes |
| Continuing tasks | No | Yes | Yes |

**On-policy and off-policy:** an **on-policy** method learns the value of the policy that it really uses (SARSA). An **off-policy** method learns the value of the best policy while it uses another one for exploring (Q-learning).

# 5.15 Q-Learning

**Q-learning** learns a table **Q(s, a)**: how good is the action a in the state s? It is **model-free, off-policy** and a TD method.

$$ **Q(s, a) ← Q(s, a) + α [ r + γ max_{a'} Q(s', a') − Q(s, a) ]**

**α** is the learning rate. The update uses the **best** action in the next state, even if the agent does something else.

**Algorithm:**

1. Set all Q(s, a) = 0.
2. For each episode: begin in a start state s.
3. Choose an action a, for example with ε-greedy. Do it and observe r and s'.
4. Update Q(s, a) with the formula. Set s = s'.
5. Repeat steps 3 and 4 until the end state. Do many episodes.
6. Best policy: π(s) = the action with the largest Q(s, a).

:::note Example 13 (Q-learning)
**Question.** The same row A, B, C, G with −1 for a step and +10 for reaching G. α = 0.5, γ = 0.9, all Q = 0. The agent goes right three times in each of three episodes. Calculate Q(s, right). Q(s, left) stays 0.

**Solution.**

| Episode | Step | Calculation | New Q(s, right) |
|---|---|---|---|
| 1 | A | 0 + 0.5(−1 + 0.9 · 0 − 0) | −0.5 |
| 1 | B | 0 + 0.5(−1 + 0.9 · 0 − 0) | −0.5 |
| 1 | C | 0 + 0.5(10 + 0 − 0) | 5 |
| 2 | A | −0.5 + 0.5(−1 + 0.9 · 0 + 0.5) | −0.75 |
| 2 | B | −0.5 + 0.5(−1 + 0.9 · 5 + 0.5) | 1.5 |
| 2 | C | 5 + 0.5(10 − 5) | 7.5 |
| 3 | A | −0.75 + 0.5(−1 + 0.9 · 1.5 + 0.75) | −0.2 |
| 3 | B | 1.5 + 0.5(−1 + 0.9 · 7.5 − 1.5) | 3.625 |
| 3 | C | 7.5 + 0.5(10 − 7.5) | **8.75** |

In episode 2, step A: the maximum in B is 0 (left), because Q(B, right) = −0.5. The reward of the goal moves backward, one state per episode. After many episodes the values come near to 6.2, 8 and 10.
:::

# 5.16 SARSA Learning

**SARSA** has its name from the five values of one update: **S**tate, **A**ction, **R**eward, next **S**tate, next **A**ction.

$$ **Q(s, a) ← Q(s, a) + α [ r + γ Q(s', a') − Q(s, a) ]**

Here a' is the action that the agent **really takes** next with its present policy. So SARSA is **on-policy**.

**Algorithm:** as Q-learning, but the next action a' is chosen **before** the update, is used in the update, and is then really done.

:::note Example 14 (SARSA and Q-learning)
**Question.** Q(s, a) = 2, r = −1, α = 0.5, γ = 0.9. In the next state Q(s', left) = 4 and Q(s', right) = 6. The agent explores and takes left. Find the new Q(s, a) for both methods.

**Solution.** **SARSA:** 2 + 0.5(−1 + 0.9 · 4 − 2) = 2 + 0.5 · 0.6 = **2.3**.

**Q-learning:** 2 + 0.5(−1 + 0.9 · 6 − 2) = 2 + 0.5 · 2.4 = **3.2**.
:::

| Point | Q-learning | SARSA |
|---|---|---|
| Kind | Off-policy | On-policy |
| Next value | Maximum over all actions | Value of the action really taken |
| Behaviour | Learns the shortest, sometimes risky way | Learns a safer way while it explores |
| Speed | Often faster to the best policy | More careful |
| Good for | Simulations, where mistakes are cheap | Real systems, where mistakes are expensive |

:::note Common mistakes in this module
- Forgetting to calculate the new centroids after the objects have been assigned.
- Stopping k-means after one iteration without checking that nothing changes.
- Using the maximum in single linkage. Single = minimum, complete = maximum.
- Counting (0, 0) pairs in the Jaccard coefficient.
- Calling every point that is not a core point noise. It may be a border point.
- Mixing up reward and value. The reward is immediate, the value looks at the long run.
- Using the maximum in SARSA. The maximum belongs to Q-learning.
- Adding γ · max Q for the end state. There the future value is 0.
- Saying that the Markov property means that the past never mattered. All that matters is already in the present state.
:::

# 5.17 Practice (with answers)

:::panel
1. City block distance between (2, 3) and (6, 1)? **Answer:** 6
2. Chebyshev distance of the same points? **Answer:** 4
3. Jaccard coefficient of 1101 and 1001? **Answer:** 2/3
4. Centroid of (1, 1), (3, 5), (5, 3)? **Answer:** (3, 3)
5. d(A, C) = 7 and d(B, C) = 4. d(AB, C) for single, complete, average linkage? **Answer:** 4, 7, 5.5
6. MinPts = 4. A point has 2 neighbors within ε and itself, one of them is a core point. Type? **Answer:** border point
7. Ranks: low, medium, high, very high. Normalised value of "medium"? **Answer:** 1/3
8. Rewards 1, 1, 1 with γ = 0.9. Return? **Answer:** 2.71
9. ε = 0.2 and 4 arms. Probability of the best arm? **Answer:** 0.85
10. V(s) = 5, r = 2, V(s') = 10, α = 0.1, γ = 0.9. New V(s) with TD? **Answer:** 5.6
11. Q(s, a) = 1, r = 3, max Q(s', a') = 2, α = 0.5, γ = 1. New Q? **Answer:** 3
:::

# Quick Revision

:::panel
- Clustering: similar inside, different outside, no labels.
- Distances: Euclidean, city block, Chebyshev, Minkowski. Binary: SMC, Jaccard, Hamming. Text: cosine.
- Agglomerative: join the nearest clusters. Single = MIN, complete = MAX, average = mean. Picture: dendrogram.
- k-means: assign, new centroids, repeat. SSE falls. Elbow method for k.
- DBSCAN: ε, MinPts; core, border, noise; any shape.
- Grid: cells; CLIQUE: dense units in subspaces, Apriori property.
- RL: agent, environment, state, action, reward, policy, value, model.
- Return G = r₁ + γr₂ + γ²r₃ + …
- MDP = (S, A, P, R, γ). Markov property: only the present state counts.
- Bandit: exploration against exploitation, ε-greedy.
- Bellman: V(s) = max[R + γΣPV(s')]. Value iteration, policy iteration.
- Monte Carlo: whole episodes. TD: after every step.
- Q-learning: max, off-policy. SARSA: action really taken, on-policy.
:::

# 5.18 Important Exam Questions

:::panel
1. What is cluster analysis? Explain its applications, challenges and approaches.
2. Explain the proximity measures for numbers, binary, categorical and ordinal attributes.
3. Explain agglomerative clustering with single, complete and average linkage for a given matrix.
4. Explain mean-shift clustering.
5. Explain the k-means algorithm and apply it to given data with given seeds.
6. Explain DBSCAN: core, border and noise points, and apply it to given data.
7. Explain the grid-based approach. Write the steps of CLIQUE.
8. What is reinforcement learning? Explain its characteristics, applications and challenges.
9. Compare supervised, unsupervised and reinforcement learning.
10. Explain the components of reinforcement learning with a diagram.
11. Explain the Markov decision process and the Markov property.
12. Explain the multi-arm bandit problem with exploration and exploitation.
13. Explain model-based learning: Bellman equation, value iteration and policy iteration.
14. Compare Monte Carlo and temporal difference methods.
15. Explain Q-learning with the algorithm and an example.
16. Explain SARSA. Compare Q-learning and SARSA.
:::
