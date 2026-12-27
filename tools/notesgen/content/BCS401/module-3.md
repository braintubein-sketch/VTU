---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 3
title: Transform-and-Conquer and Space-Time Trade-offs
syllabus: TRANSFORM-AND-CONQUER: Balanced Search Trees, Heaps and Heapsort. SPACE-TIME TRADEOFFS: Sorting by Counting: Comparison counting sort, Input Enhancement in String Matching: Horspool's Algorithm. (Text: Anany Levitin, 3rd edition: 6.3, 6.4, 7.1, 7.2)
---

# 3.1 Transform-and-Conquer

**Transform-and-conquer** methods work in two stages: first the problem's instance is **transformed** to be more suitable for solution; then, in the **conquering** stage, it is solved.

:::fig The three variations of transform-and-conquer
type: cards
cols: 3
Instance simplification | transform to a simpler or more convenient instance of the same problem: presorting, AVL trees, Gaussian elimination | cream
Representation change | transform to a different representation of the same instance: 2-3 trees, heaps and heapsort, Horner's rule | blue
Problem reduction | transform to an instance of a different problem for which an algorithm is available: lcm through gcd, counting paths, reduction to graphs | green
:::

# 3.2 Balanced Search Trees

A **binary search tree (BST)** stores elements of a set with the property that for every node, all elements in its left subtree are **smaller** and all elements in its right subtree are **greater** than its key. Building a BST is an example of the **representation-change** technique.

Searching, insertion and deletion take **Θ(log n)** time on average, but **Θ(n)** in the worst case, when the tree degenerates into a chain (for example, when keys arrive in sorted order). There are two approaches to avoid this:

1. **Instance simplification:** an unbalanced BST is transformed into a balanced one. Examples: **AVL trees** (the heights of the two subtrees of every node differ by at most 1), red-black trees (one subtree may be up to twice as tall as the other) and splay trees.
2. **Representation change:** allow **more than one element in a node**. Examples: **2-3 trees**, 2-3-4 trees and B-trees. All leaves are kept on the same level, so these trees are perfectly balanced.

# 3.3 AVL Trees

AVL trees were invented in 1962 by **G. M. Adelson-Velsky and E. M. Landis**.

**Definition:** an **AVL tree** is a binary search tree in which the **balance factor** of every node, defined as the **difference between the heights of the node's left and right subtrees**, is either **0, +1 or −1**. (The height of an empty tree is −1.)

If an insertion makes the tree unbalanced, it is transformed by a **rotation**: a local transformation of the subtree rooted at a node whose balance factor has become **+2 or −2**. If there are several such nodes, rotate at the one **closest to the newly inserted leaf**.

## 3.3.1 The four types of rotation

| Rotation | When it is used | What is done |
|---|---|---|
| **Single right (R)** | New key is in the **left** subtree of the **left** child of a node with balance +1 before the insertion | Rotate the edge connecting the root and its left child to the right; the left child becomes the root |
| **Single left (L)** | New key is in the **right** subtree of the **right** child (balance −1 before) | Mirror image of R |
| **Double left-right (LR)** | New key is in the **right** subtree of the **left** child (balance +1 before) | L-rotation of the left subtree, then R-rotation of the root |
| **Double right-left (RL)** | New key is in the **left** subtree of the **right** child (balance −1 before) | Mirror image of LR: R-rotation of the right subtree, then L-rotation of the root |

:::fig Single right rotation and double left-right rotation
type: draw
size: 460 112
line 62 96 38 70 thin
line 62 96 88 72 thin
line 38 70 20 46 thin
line 38 70 56 46 thin
poly 9 24 31 24 20 46 fill=grey thin
text 20 29 "T1" center size=6.4
poly 45 24 67 24 56 46 fill=grey thin
text 56 29 "T2" center size=6.4
poly 77 50 99 50 88 72 fill=grey thin
text 88 55 "T3" center size=6.4
circle 62 96 9 fill=pink thin
text 62 93.5 "r" center bold size=7.2
circle 38 70 9 fill=blue thin
text 38 67.5 "c" center bold size=7.2
arrow 108 70 132 70
text 120 76 "R" center bold size=7.5
line 172 96 148 70 thin
line 172 96 198 70 thin
line 198 70 180 46 thin
line 198 70 216 46 thin
poly 137 48 159 48 148 70 fill=grey thin
text 148 53 "T1" center size=6.4
poly 169 24 191 24 180 46 fill=grey thin
text 180 29 "T2" center size=6.4
poly 205 24 227 24 216 46 fill=grey thin
text 216 29 "T3" center size=6.4
circle 172 96 9 fill=green thin
text 172 93.5 "c" center bold size=7.2
circle 198 70 9 fill=blue thin
text 198 67.5 "r" center bold size=7.2
line 306 96 280 74 thin
line 306 96 334 74 thin
line 280 74 262 52 thin
line 280 74 298 52 thin
line 298 52 286 32 thin
line 298 52 312 32 thin
poly 323 52 345 52 334 74 fill=grey thin
text 334 57 "T4" center size=6.4
poly 251 30 273 30 262 52 fill=grey thin
text 262 35 "T1" center size=6.4
poly 275 10 297 10 286 32 fill=grey thin
text 286 15 "T2" center size=6.4
poly 301 10 323 10 312 32 fill=grey thin
text 312 15 "T3" center size=6.4
circle 306 96 9 fill=pink thin
text 306 93.5 "r" center bold size=7.2
circle 280 74 9 fill=blue thin
text 280 71.5 "c" center bold size=7.2
circle 298 52 9 fill=blue thin
text 298 49.5 "g" center bold size=7.2
arrow 346 70 370 70
text 358 76 "LR" center bold size=7.5
line 412 96 390 70 thin
line 412 96 436 70 thin
line 390 70 378 46 thin
line 390 70 402 46 thin
line 436 70 424 46 thin
line 436 70 449 46 thin
poly 367 24 389 24 378 46 fill=grey thin
text 378 29 "T1" center size=6.4
poly 390 24 412 24 401 46 fill=grey thin
text 401 29 "T2" center size=6.4
poly 414 24 436 24 425 46 fill=grey thin
text 425 29 "T3" center size=6.4
poly 437 24 459 24 448 46 fill=grey thin
text 448 29 "T4" center size=6.4
circle 412 96 9 fill=green thin
text 412 93.5 "g" center bold size=7.2
circle 390 70 9 fill=blue thin
text 390 67.5 "c" center bold size=7.2
circle 436 70 9 fill=blue thin
text 436 67.5 "r" center bold size=7.2
text 118 6 "R-rotation: new key in the left subtree of the left child" center size=6.4
text 356 2 "LR: new key in the right subtree of the left child" center size=6.4
:::

In the R-rotation, c becomes the root, r becomes its right child, and the subtree T2 (keys between c and r) moves from c to r. In the LR-rotation, g becomes the root with children c and r, and its subtrees T2 and T3 are given to c and r.

**Rotations are constant-time operations** (they change a few links), they **preserve the BST ordering**, and after an insertion the subtree returns to the height it had before, so **one rotation (single or double) is enough**.

:::note Example 1 (constructing an AVL tree)
Construct an AVL tree by inserting **5, 6, 8, 3, 2, 4, 7** in that order. In the working, x(l, r) means a node x with left subtree l and right subtree r; "–" is empty.
| Insert | Unbalanced node | Rotation | Tree after the insertion |
|---|---|---|---|
| 5 | – | – | 5 |
| 6 | – | – | 5(–, 6) |
| 8 | 5 (−2) | **L(5)** | 6(5, 8) |
| 3 | – | – | 6(5(3, –), 8) |
| 2 | 5 (+2) | **R(5)** | 6(3(2, 5), 8) |
| 4 | 6 (+2) | **LR(6)** | 5(3(2, 4), 6(–, 8)) |
| 7 | 6 (−2) | **RL(6)** | 5(3(2, 4), 7(6, 8)) |
For the key 4: it goes to the right subtree of 3, which is the left child of 6: **left-right** case. For the key 7: it goes to the left of 8, which is the right child of 6: **right-left** case.
:::

:::fig AVL tree construction for 5, 6, 8, 3, 2, 4, 7 (pink = the unbalanced node before rotation)
type: draw
size: 460 208
line 12.9 175.7 20.1 166.3 thin
line 29.9 153.7 37.1 144.3 thin
circle 8 182 8 fill=pink thin
text 8 179.5 "5" center bold size=7.2
circle 25 160 8 fill=blue thin
text 25 157.5 "6" center bold size=7.2
circle 42 138 8 fill=blue thin
text 42 135.5 "8" center bold size=7.2
text 38 195 "insert 8: L(5)" center bold size=6.6
arrow 66 164 84 164
line 106.1 175.7 98.9 166.3 thin
line 115.9 175.7 123.1 166.3 thin
circle 94 160 8 fill=blue thin
text 94 157.5 "5" center bold size=7.2
circle 111 182 8 fill=blue thin
text 111 179.5 "6" center bold size=7.2
circle 128 160 8 fill=blue thin
text 128 157.5 "8" center bold size=7.2
text 124 195 "balanced" center bold size=6.6
line 206.1 175.7 198.9 166.3 thin
line 189.1 153.7 181.9 144.3 thin
line 172.1 131.7 164.9 122.3 thin
line 215.9 175.7 223.1 166.3 thin
circle 160 116 8 fill=blue thin
text 160 113.5 "2" center bold size=7.2
circle 177 138 8 fill=blue thin
text 177 135.5 "3" center bold size=7.2
circle 194 160 8 fill=pink thin
text 194 157.5 "5" center bold size=7.2
circle 211 182 8 fill=blue thin
text 211 179.5 "6" center bold size=7.2
circle 228 160 8 fill=blue thin
text 228 157.5 "8" center bold size=7.2
text 190 195 "insert 2: R(5)" center bold size=6.6
arrow 245 164 263 164
line 320.3 177.7 299.7 164.3 thin
line 288.1 153.7 280.9 144.3 thin
line 297.9 153.7 305.1 144.3 thin
line 331.9 175.7 339.1 166.3 thin
circle 276 138 8 fill=blue thin
text 276 135.5 "2" center bold size=7.2
circle 293 160 8 fill=blue thin
text 293 157.5 "3" center bold size=7.2
circle 310 138 8 fill=blue thin
text 310 135.5 "5" center bold size=7.2
circle 327 182 8 fill=blue thin
text 327 179.5 "6" center bold size=7.2
circle 344 160 8 fill=blue thin
text 344 157.5 "8" center bold size=7.2
text 306 195 "balanced" center bold size=6.6
line 428.7 178.8 392.3 163.2 thin
line 380.1 153.7 372.9 144.3 thin
line 391.7 155.7 412.3 142.3 thin
line 414.1 131.7 406.9 122.3 thin
line 440.9 175.7 448.1 166.3 thin
circle 368 138 8 fill=blue thin
text 368 135.5 "2" center bold size=7.2
circle 385 160 8 fill=blue thin
text 385 157.5 "3" center bold size=7.2
circle 402 116 8 fill=blue thin
text 402 113.5 "4" center bold size=7.2
circle 419 138 8 fill=blue thin
text 419 135.5 "5" center bold size=7.2
circle 436 182 8 fill=pink thin
text 436 179.5 "6" center bold size=7.2
circle 453 160 8 fill=blue thin
text 453 157.5 "8" center bold size=7.2
text 398 195 "insert 4: LR(6)" center bold size=6.6
line 64.3 71.7 43.7 58.3 thin
line 32.1 47.7 24.9 38.3 thin
line 41.9 47.7 49.1 38.3 thin
line 75.9 69.7 83.1 60.3 thin
line 92.9 47.7 100.1 38.3 thin
circle 20 32 8 fill=blue thin
text 20 29.5 "2" center bold size=7.2
circle 37 54 8 fill=blue thin
text 37 51.5 "3" center bold size=7.2
circle 54 32 8 fill=blue thin
text 54 29.5 "4" center bold size=7.2
circle 71 76 8 fill=blue thin
text 71 73.5 "5" center bold size=7.2
circle 88 54 8 fill=blue thin
text 88 51.5 "6" center bold size=7.2
circle 105 32 8 fill=blue thin
text 105 29.5 "8" center bold size=7.2
text 50 89 "after LR(6)" center bold size=6.6
line 209.3 71.7 188.7 58.3 thin
line 177.1 47.7 169.9 38.3 thin
line 186.9 47.7 194.1 38.3 thin
line 220.9 69.7 228.1 60.3 thin
line 239.7 49.7 260.3 36.3 thin
line 262.1 25.7 254.9 16.3 thin
circle 165 32 8 fill=blue thin
text 165 29.5 "2" center bold size=7.2
circle 182 54 8 fill=blue thin
text 182 51.5 "3" center bold size=7.2
circle 199 32 8 fill=blue thin
text 199 29.5 "4" center bold size=7.2
circle 216 76 8 fill=blue thin
text 216 73.5 "5" center bold size=7.2
circle 233 54 8 fill=pink thin
text 233 51.5 "6" center bold size=7.2
circle 250 10 8 fill=blue thin
text 250 7.5 "7" center bold size=7.2
circle 267 32 8 fill=blue thin
text 267 29.5 "8" center bold size=7.2
text 195 89 "insert 7: RL(6)" center bold size=6.6
arrow 285 58 305 58
line 369.3 71.7 348.7 58.3 thin
line 337.1 47.7 329.9 38.3 thin
line 346.9 47.7 354.1 38.3 thin
line 382.7 71.7 403.3 58.3 thin
line 405.1 47.7 397.9 38.3 thin
line 414.9 47.7 422.1 38.3 thin
circle 325 32 8 fill=blue thin
text 325 29.5 "2" center bold size=7.2
circle 342 54 8 fill=blue thin
text 342 51.5 "3" center bold size=7.2
circle 359 32 8 fill=blue thin
text 359 29.5 "4" center bold size=7.2
circle 376 76 8 fill=green thin
text 376 73.5 "5" center bold size=7.2
circle 393 32 8 fill=blue thin
text 393 29.5 "6" center bold size=7.2
circle 410 54 8 fill=blue thin
text 410 51.5 "7" center bold size=7.2
circle 427 32 8 fill=blue thin
text 427 29.5 "8" center bold size=7.2
text 355 89 "final AVL tree" center bold size=6.6
:::

:::note Example 2 (a longer AVL construction)
Construct an AVL tree for **50, 25, 10, 5, 7, 3, 30, 20, 8, 15**.
| Insert | Rotation | Tree |
|---|---|---|
| 50, 25 | – | 50(25, –) |
| 10 | **R(50)** | 25(10, 50) |
| 5 | – | 25(10(5, –), 50) |
| 7 | **LR(10)** | 25(7(5, 10), 50) |
| 3 | **R(25)** | 7(5(3, –), 25(10, 50)) |
| 30, 20, 8 | – | 7(5(3, –), 25(10(8, 20), 50(30, –))) |
| 15 | **RL(7)** | 10(7(5(3, –), 8), 25(20(15, –), 50(30, –))) |
When 15 is inserted, the root 7 gets the balance factor −2; the new key is in the **left** subtree of its **right** child 25, so a double right-left rotation makes **10** the new root. Check: the inorder traversal is 3, 5, 7, 8, 10, 15, 20, 25, 30, 50 (sorted), and every balance factor is 0 or ±1.
:::

## 3.3.2 Efficiency of AVL trees

The height h of any AVL tree with n nodes satisfies

**⌊log_{2} n⌋ ≤ h < 1.4405 log_{2}(n + 2) − 1.3277**

so searching and insertion are **Θ(log n) in the worst case**. For n = 1000 the height lies between 9 and 13. On random data the average height is close to 1.01 log_{2} n + 0.1, so searching takes about as many comparisons as binary search in a sorted array. Deletion is harder but also logarithmic.

**Drawbacks:** frequent rotations, the need to maintain balances, and overall complexity, especially of deletion. These prevented AVL trees from becoming the standard structure for dictionaries, but the idea of balancing by rotations led to other useful structures.

# 3.4 2-3 Trees

A **2-3 tree** (John Hopcroft, 1970) is a search tree that can have nodes of two kinds:

- A **2-node** contains a **single key K** and has **two children**: the left subtree has keys less than K and the right one has keys greater than K.
- A **3-node** contains **two ordered keys K_{1} < K_{2}** and has **three children**: keys less than K_{1}, keys between K_{1} and K_{2}, and keys greater than K_{2}.

**All leaves must be on the same level:** a 2-3 tree is always **perfectly height-balanced**.

**Searching:** start at the root. In a 2-node, compare K once and go left or right (or stop). In a 3-node, compare with at most two keys and go to one of the three subtrees.

**Insertion:** always insert a new key K in a **leaf** (except into an empty tree), found by searching for K.

1. If the leaf is a **2-node**, insert K as its first or second key: it becomes a 3-node.
2. If the leaf is a **3-node**, **split** it: of the three keys (two old and the new one), the **smallest** goes to the first leaf, the **largest** to the second leaf, and the **middle key is promoted** to the parent.
3. If the parent then overflows (three keys), it is split in the same way, and so on. If the **root** splits, a **new root** is created and the tree grows one level taller. So a 2-3 tree grows upwards.

:::note Example 3 (constructing a 2-3 tree)
Construct a 2-3 tree for **9, 5, 8, 3, 2, 4, 7**.
| Insert | Action | Tree (root, then leaves) |
|---|---|---|
| 9 | new root | 9 |
| 5 | 2-node becomes a 3-node | 5 9 |
| 8 | 5 8 9 splits, 8 promoted | 8: 5, 9 |
| 3 | leaf 5 becomes 3 5 | 8: 3 5, 9 |
| 2 | 2 3 5 splits, 3 promoted | 3 8: 2, 5, 9 |
| 4 | leaf 5 becomes 4 5 | 3 8: 2, 4 5, 9 |
| 7 | 4 5 7 splits, 5 promoted; 3 5 8 splits, 5 promoted | 5: 3 (2, 4), 8 (7, 9) |
:::

:::fig 2-3 tree construction for 9, 5, 8, 3, 2, 4, 7
type: draw
size: 460 132
text 24 119 "insert 9" center bold size=6.6
poly 16 101.5 32 101.5 32 114.5 16 114.5 fill=blue thin
text 24 105.5 "9" center bold size=7
text 74 119 "insert 5" center bold size=6.6
poly 62.5 101.5 85.5 101.5 85.5 114.5 62.5 114.5 fill=blue thin
text 74 105.5 "5 9" center bold size=7
text 140 119 "insert 8: split" center bold size=6.6
line 140 102 127 88 thin
poly 119 75.5 135 75.5 135 88.5 119 88.5 fill=blue thin
text 127 79.5 "5" center bold size=7
line 140 102 153 88 thin
poly 145 75.5 161 75.5 161 88.5 145 88.5 fill=blue thin
text 153 79.5 "9" center bold size=7
poly 132 101.5 148 101.5 148 114.5 132 114.5 fill=blue thin
text 140 105.5 "8" center bold size=7
text 215 119 "insert 3" center bold size=6.6
line 215 102 200 88 thin
poly 188.5 75.5 211.5 75.5 211.5 88.5 188.5 88.5 fill=blue thin
text 200 79.5 "3 5" center bold size=7
line 215 102 230 88 thin
poly 222 75.5 238 75.5 238 88.5 222 88.5 fill=blue thin
text 230 79.5 "9" center bold size=7
poly 207 101.5 223 101.5 223 114.5 207 114.5 fill=blue thin
text 215 105.5 "8" center bold size=7
text 300 119 "insert 2: split" center bold size=6.6
line 300 102 274 88 thin
poly 266 75.5 282 75.5 282 88.5 266 88.5 fill=blue thin
text 274 79.5 "2" center bold size=7
line 300 102 300 88 thin
poly 292 75.5 308 75.5 308 88.5 292 88.5 fill=blue thin
text 300 79.5 "5" center bold size=7
line 300 102 326 88 thin
poly 318 75.5 334 75.5 334 88.5 318 88.5 fill=blue thin
text 326 79.5 "9" center bold size=7
poly 288.5 101.5 311.5 101.5 311.5 114.5 288.5 114.5 fill=blue thin
text 300 105.5 "3 8" center bold size=7
text 398 119 "insert 4" center bold size=6.6
line 398 102 368 88 thin
poly 360 75.5 376 75.5 376 88.5 360 88.5 fill=blue thin
text 368 79.5 "2" center bold size=7
line 398 102 398 88 thin
poly 386.5 75.5 409.5 75.5 409.5 88.5 386.5 88.5 fill=blue thin
text 398 79.5 "4 5" center bold size=7
line 398 102 428 88 thin
poly 420 75.5 436 75.5 436 88.5 420 88.5 fill=blue thin
text 428 79.5 "9" center bold size=7
poly 386.5 101.5 409.5 101.5 409.5 114.5 386.5 114.5 fill=blue thin
text 398 105.5 "3 8" center bold size=7
text 230 55 "insert 7: leaf 4 5 7 splits, 5 moves up; the root 3 5 8 splits, 5 becomes the new root" center bold size=6.6
line 230 40 170 26 thin
line 170 20 146 10 thin
poly 138 0.5 154 0.5 154 13.5 138 13.5 fill=blue thin
text 146 4.6 "2" center bold size=7
line 170 20 194 10 thin
poly 186 0.5 202 0.5 202 13.5 186 13.5 fill=blue thin
text 194 4.6 "4" center bold size=7
poly 162 17.5 178 17.5 178 30.5 162 30.5 fill=blue thin
text 170 21.6 "3" center bold size=7
line 230 40 290 26 thin
line 290 20 266 10 thin
poly 258 0.5 274 0.5 274 13.5 258 13.5 fill=blue thin
text 266 4.6 "7" center bold size=7
line 290 20 314 10 thin
poly 306 0.5 322 0.5 322 13.5 306 13.5 fill=blue thin
text 314 4.6 "9" center bold size=7
poly 282 17.5 298 17.5 298 30.5 282 30.5 fill=blue thin
text 290 21.6 "8" center bold size=7
poly 222 37.5 238 37.5 238 50.5 222 50.5 fill=green thin
text 230 41.5 "5" center bold size=7
:::

:::note Example 4 (another 2-3 tree)
Construct a 2-3 tree for **50, 30, 70, 10, 20, 60, 80, 40, 90**.
50; 30 50; insert 70: 30 50 70 splits: root 50 with leaves 30, 70. Insert 10: leaves 10 30, 70. Insert 20: 10 20 30 splits, 20 is promoted: root 20 50 with leaves 10, 30, 70. Insert 60: leaf 60 70. Insert 80: 60 70 80 splits, 70 is promoted; the root 20 50 70 splits and **50** becomes the new root, with children 20 (leaves 10, 30) and 70 (leaves 60, 80). Insert 40: leaf 30 40. Insert 90: leaf 80 90.
Final tree: root **50**; children **20** and **70**; leaves **10**, **30 40**, **60**, **80 90**.
:::

**Efficiency:** the height is smallest when all nodes are 3-nodes and largest when all are 2-nodes. For height h, the number of keys satisfies n ≥ 1 + 2 + … + 2^{h} = 2^{h+1} − 1 and n ≤ 2(1 + 3 + … + 3^{h}) = 3^{h+1} − 1. So

**log_{3}(n + 1) − 1 ≤ h ≤ log_{2}(n + 1) − 1**

and searching, insertion and deletion are all **Θ(log n)** in both the worst and average cases.

| Point | AVL tree | 2-3 tree |
|---|---|---|
| Technique | Instance simplification | Representation change |
| Keys per node | 1 | 1 or 2 |
| Balance | Subtree heights differ by at most 1 | All leaves on the same level |
| Rebalancing | Rotations | Splitting nodes, promoting the middle key |
| Worst-case search | Θ(log n) | Θ(log n) |

# 3.5 Heaps

A **heap** is a clever, partially ordered data structure that is especially suitable for implementing **priority queues**: multisets of items with a **priority**, with the operations of finding the item with the highest priority, deleting it, and adding a new item.

**Definition:** a heap is a **binary tree with keys assigned to its nodes, one key per node**, that satisfies two conditions:

1. **Shape property:** the tree is **essentially complete**: all its levels are full except possibly the last level, where only some rightmost leaves may be missing.
2. **Parental dominance (heap property):** the key in each node is **greater than or equal to** the keys in its children (automatically true for leaves). This is a **max-heap**; in a min-heap it is smaller than or equal.

Keys are ordered **top-down** along any path from the root to a leaf, but there is **no left-to-right order**: unlike a BST, there is no relationship among keys on the same level or in the left and right subtrees.

## 3.5.1 Important properties of heaps

1. There is exactly one essentially complete binary tree with n nodes; its height is **⌊log_{2} n⌋**.
2. The **root** always contains the **largest** element.
3. A node of a heap, taken with all its descendants, is also a heap.
4. A heap can be implemented as an **array** by recording its elements **top-down, left to right**, in positions 1 to n. Then
- the **parental nodes** are in the first **⌊n/2⌋** positions and the leaves in the last ⌈n/2⌉ positions;
- the **children** of the key in position i are in positions **2i and 2i + 1**, and its **parent** is in position **⌊i/2⌋**.

So a heap can also be defined as an array H[1..n] with H[i] ≥ max{H[2i], H[2i + 1]} for i = 1, …, ⌊n/2⌋.

:::fig Heap for 2, 9, 7, 6, 5, 8 as a tree and as an array (positions 1 to 6)
type: draw
size: 460 84
line 134 63.8 102 47.2 thin
line 87.8 36.5 76.2 24.5 thin
line 100.2 36.5 111.8 24.5 thin
line 150 63.8 182 47.2 thin
line 183.8 36.5 172.2 24.5 thin
circle 70 18 9 fill=blue thin
text 70 15.5 "2" center bold size=7.2
circle 94 43 9 fill=blue thin
text 94 40.5 "6" center bold size=7.2
circle 118 18 9 fill=blue thin
text 118 15.5 "5" center bold size=7.2
circle 142 68 9 fill=green thin
text 142 65.5 "9" center bold size=7.2
circle 166 18 9 fill=blue thin
text 166 15.5 "7" center bold size=7.2
circle 190 43 9 fill=blue thin
text 190 40.5 "8" center bold size=7.2
poly 265 34 289 34 289 52 265 52 fill=green thin
text 277 40.5 "9" center bold size=8
text 277 24 "1" center size=6.4
poly 289 34 313 34 313 52 289 52 fill=blue thin
text 301 40.5 "6" center bold size=8
text 301 24 "2" center size=6.4
poly 313 34 337 34 337 52 313 52 fill=blue thin
text 325 40.5 "8" center bold size=8
text 325 24 "3" center size=6.4
poly 337 34 361 34 361 52 337 52 fill=blue thin
text 349 40.5 "2" center bold size=8
text 349 24 "4" center size=6.4
poly 361 34 385 34 385 52 361 52 fill=blue thin
text 373 40.5 "5" center bold size=8
text 373 24 "5" center size=6.4
poly 385 34 409 34 409 52 385 52 fill=blue thin
text 397 40.5 "7" center bold size=8
text 397 24 "6" center size=6.4
text 337 60 "H[1..6]" center size=7
text 337 10 "children of i: 2i and 2i+1; parent: i/2 rounded down" center size=6.4
:::

## 3.5.2 Bottom-up heap construction

Initialise the essentially complete binary tree with the n keys in the given order, then **heapify** it: starting with the **last parental node** (position ⌊n/2⌋) and ending with the root, check whether parental dominance holds for the key K at each node. If not, exchange K with the **larger of its children** and check again in the new position, until dominance holds.

```
ALGORITHM HeapBottomUp(H[1..n])
for i ← ⌊n/2⌋ downto 1 do
    k ← i; v ← H[k]
    heap ← false
    while not heap and 2 * k ≤ n do
        j ← 2 * k
        if j < n                       // there are two children
            if H[j] < H[j + 1] j ← j + 1
        if v ≥ H[j] heap ← true
        else H[k] ← H[j]; k ← j
    H[k] ← v
```

:::note Example 5 (bottom-up construction)
Construct a heap for the list **2, 9, 7, 6, 5, 8** by the bottom-up method. n = 6, so the parental nodes are at positions 3, 2, 1.
| i | Key | Check | Array |
|---|---|---|---|
| 3 | 7 | child 8 > 7: exchange | 2 9 **8** 6 5 **7** |
| 2 | 9 | children 6, 5: in order | 2 9 8 6 5 7 |
| 1 | 2 | larger child 9 > 2: exchange; then larger child 6 > 2: exchange | **9 6** 8 **2** 5 7 |
The heap is **9, 6, 8, 2, 5, 7**.
:::

**Efficiency:** take n = 2^{k} − 1 (a full tree) of height h = ⌊log_{2} n⌋ = k − 1. In the worst case each key on level i travels to the leaf level h. Moving down one level needs **two comparisons** (find the larger child, compare it with the key), so a key on level i needs 2(h − i) comparisons, and there are 2^{i} keys on level i:

C_{worst}(n) = Σ_{i=0..h−1} 2(h − i)2^{i} = **2(n − log_{2}(n + 1)) < 2n**

So a heap of size n can be constructed with **fewer than 2n comparisons**: linear time, **Θ(n)**.

## 3.5.3 Top-down heap construction (successive insertion)

Insert each new key K into the heap built so far: attach a new node with key K **after the last leaf**, then compare K with its **parent's** key; if K is larger, exchange them, and repeat until K is not greater than its parent or reaches the root (**sift up**). An insertion takes O(log n) comparisons, since the height is about log_{2} n; so the construction takes **O(n log n)** time, less efficient than bottom-up.

:::note Example 6 (top-down construction and insertion)
Insert **2, 9, 7, 6, 5, 8** one by one: [2]; [9, 2]; [9, 2, 7]; 6 is exchanged with 2: [9, 6, 7, 2]; [9, 6, 7, 2, 5]; 8 is exchanged with 7: **[9, 6, 8, 2, 5, 7]**.
Now insert **10** into this heap: it is placed at position 7, exchanged with its parent 8 (position 3), then with 9 (position 1): **[10, 6, 9, 2, 5, 7, 8]**.
:::

## 3.5.4 Deleting the maximum key

1. Exchange the root's key with the **last** key K of the heap.
2. **Decrease the heap's size by 1.**
3. **Heapify** the smaller tree by sifting K down from the root: exchange it with its larger child until parental dominance holds.

The number of comparisons cannot exceed twice the heap's height, so the efficiency is **O(log n)**.

# 3.6 Heapsort

**Heapsort** (J. W. J. Williams, 1964) is a two-stage algorithm:

- **Stage 1 (heap construction):** construct a heap for the given array.
- **Stage 2 (maximum deletions):** apply the root-deletion operation **n − 1** times to the remaining heap.

The elements are eliminated in **decreasing** order. Since each deleted element is placed last in the array, the resulting array is sorted in **increasing** order.

```
ALGORITHM Heapsort(H[1..n])
HeapBottomUp(H[1..n])
for m ← n downto 2 do
    swap H[1] and H[m]
    sift H[1] down in the heap H[1..m-1]
```

:::note Example 7 (heapsort)
Sort **2, 9, 7, 6, 5, 8** by heapsort. (Bold: the part already sorted.)
**Stage 1:** the heap is 9 6 8 2 5 7 (Example 5).
**Stage 2:**
| Deletion | After exchanging root and last key | After heapifying |
|---|---|---|
| 1 | 7 6 8 2 5 \| **9** | 8 6 7 2 5 \| **9** |
| 2 | 5 6 7 2 \| **8 9** | 7 6 5 2 \| **8 9** |
| 3 | 2 6 5 \| **7 8 9** | 6 2 5 \| **7 8 9** |
| 4 | 5 2 \| **6 7 8 9** | 5 2 \| **6 7 8 9** |
| 5 | 2 \| **5 6 7 8 9** | 2 \| **5 6 7 8 9** |
Sorted array: **2, 5, 6, 7, 8, 9**.
:::

:::note Example 8 (heap for another list)
Construct a heap for **3, 2, 4, 1, 6, 5** bottom-up and sort it.
i = 3: 4 < 5, exchange: 3 2 5 1 6 4. i = 2: 2 < 6, exchange: 3 6 5 1 2 4. i = 1: 3 < 6, exchange; children 1, 2 are smaller than 3: **6 3 5 1 2 4**.
Heaps after successive deletions: 5 3 4 1 2; 4 3 2 1; 3 1 2; 2 1; 1. Sorted: **1, 2, 3, 4, 5, 6**.
:::

**Analysis:** stage 1 is O(n). For stage 2, the number of comparisons for eliminating the root keys from heaps of sizes n down to 2 satisfies

C(n) ≤ 2⌊log_{2}(n − 1)⌋ + 2⌊log_{2}(n − 2)⌋ + … + 2⌊log_{2} 1⌋ ≤ 2(n − 1) log_{2}(n − 1) ≤ **2n log_{2} n**

So C(n) ∈ O(n log n) for stage 2, and for both stages O(n) + O(n log n) = O(n log n). A more detailed analysis shows that heapsort is **Θ(n log n) in both the worst and average cases**: the same class as merge sort, but **in-place** (no extra storage). In practice it runs more slowly than quicksort. It is not stable.

# 3.7 Space-Time Trade-offs

In a **space-time trade-off**, extra **space** is used to save **time**.

:::fig Two principal varieties of trading space for time
type: cards
cols: 2
Input enhancement | preprocess the input, wholly or in part, and store the additional information to speed up the solution afterwards: sorting by counting, Horspool's and Boyer-Moore string matching | cream
Prestructuring | use extra space to give faster or more flexible access to the data: hashing, indexing with B-trees | blue
:::

**Dynamic programming** (Module 4) is related: solutions to overlapping subproblems are recorded in a table. Time and space do not always compete: a compact representation can save both.

# 3.8 Sorting by Counting

## 3.8.1 Comparison counting sort

For each element of the list, **count the total number of elements smaller than this element** and record the result in a table. The counts give the elements' **positions** in the sorted list: if the count for an element is 10, it goes in the 11th position (index 10).

```
ALGORITHM ComparisonCountingSort(A[0..n-1])
for i ← 0 to n - 1 do Count[i] ← 0
for i ← 0 to n - 2 do
    for j ← i + 1 to n - 1 do
        if A[i] < A[j]
            Count[j] ← Count[j] + 1
        else
            Count[i] ← Count[i] + 1
for i ← 0 to n - 1 do S[Count[i]] ← A[i]
return S
```

:::note Example 9 (comparison counting sort)
Sort **62, 31, 84, 96, 19, 47**.
| | A[0] = 62 | 31 | 84 | 96 | 19 | 47 |
|---|---|---|---|---|---|---|
| Initially | 0 | 0 | 0 | 0 | 0 | 0 |
| After i = 0 | 3 | 0 | 1 | 1 | 0 | 0 |
| After i = 1 | 3 | 1 | 2 | 2 | 0 | 1 |
| After i = 2 | 3 | 1 | 4 | 3 | 0 | 1 |
| After i = 3 | 3 | 1 | 4 | 5 | 0 | 1 |
| After i = 4 (final) | 3 | 1 | 4 | 5 | 0 | 2 |
Each element is placed at the index given by its final count: 62 at index 3, 31 at 1, 84 at 4, 96 at 5, 19 at 0, 47 at 2. S = **19, 31, 47, 62, 84, 96**.
:::

**Efficiency:** the basic operation is the comparison A[i] < A[j]: C(n) = Σ_{i=0..n−2} (n − 1 − i) = **n(n − 1)/2 ∈ Θ(n²)**, the same as selection sort, and it also uses a linear amount of extra space. Its merit is that it makes the **minimum possible number of key moves**: each element is placed directly in its final position.

## 3.8.2 Distribution counting (for comparison)

Counting becomes much more useful when the elements are **integers in a small known range** l to u. Compute the **frequency** of each value and accumulate the frequencies: the **distribution values** give the last position of each value in the sorted array. Then process the input **from right to left**, placing each element and decreasing its distribution value by 1.

:::note Example 10 (distribution counting)
Sort 13, 11, 12, 13, 12, 12, with values from {11, 12, 13}.
| Value | 11 | 12 | 13 |
|---|---|---|---|
| Frequency | 1 | 3 | 2 |
| Distribution value | 1 | 4 | 6 |
From right to left: 12 goes to position 4, 12 to 3, 13 to 6, 12 to 2, 11 to 1, 13 to 5 (positions counted from 1). Result: **11, 12, 12, 12, 13, 13**.
:::

When the range is fixed, this is **linear: Θ(n)**, better than the most efficient comparison-based sorts, because it uses the specific nature of the input.

# 3.9 Input Enhancement in String Matching: Horspool's Algorithm

The brute-force algorithm shifts the pattern by only one position after a mismatch: O(nm) in the worst case. Input enhancement **preprocesses the pattern**, stores some information about it in a table, and uses it to make larger shifts. **Horspool's algorithm** is a simplified version of the **Boyer–Moore algorithm**.

**Idea:** align the pattern with the beginning of the text and compare characters **from right to left**. When a mismatch occurs, shift the pattern to the right by an amount that depends on **the text character c aligned with the last character of the pattern**, whether or not c itself matched.

| Case | Situation | Shift |
|---|---|---|
| 1 | c does not occur in the pattern | The whole pattern length m |
| 2 | c occurs in the pattern but is not its last character | Align the rightmost occurrence of c in the pattern with c in the text |
| 3 | c is the last character of the pattern and does not occur among the other m − 1 characters | m |
| 4 | c is the last character and also occurs among the first m − 1 characters | Align the rightmost occurrence among the first m − 1 characters with c |

**Shift table:** for every character c of the alphabet,

- t(c) = **the pattern's length m**, if c is not among the first m − 1 characters of the pattern;
- t(c) = **the distance from the rightmost c among the first m − 1 characters to the last character of the pattern**, otherwise.

```
ALGORITHM ShiftTable(P[0..m-1])
for i ← 0 to size - 1 do Table[i] ← m
for j ← 0 to m - 2 do Table[P[j]] ← m - 1 - j
return Table

ALGORITHM HorspoolMatching(P[0..m-1], T[0..n-1])
Table ← ShiftTable(P[0..m-1])
i ← m - 1                    // position of the pattern's right end
while i ≤ n - 1 do
    k ← 0                    // number of matched characters
    while k ≤ m - 1 and P[m - 1 - k] = T[i - k] do
        k ← k + 1
    if k = m return i - m + 1
    else i ← i + Table[T[i]]
return -1
```

:::note Example 11 (Horspool: BARBER)
Search for **BARBER** in **JIM_SAW_ME_IN_A_BARBERSHOP**. m = 6.
| Character c | A | B | E | R | any other (including _) |
|---|---|---|---|---|---|
| Shift t(c) | 4 | 2 | 1 | 3 | 6 |
(B occurs at positions 0 and 3: 5 − 3 = 2. R occurs at 2: 5 − 2 = 3. The last R is not counted.)
```
J I M _ S A W _ M E _ I N _ A _ B A R B E R S H O P
B A R B E R                                            c = A: shift 4
        B A R B E R                                    c = E: shift 1
          B A R B E R                                  c = _: shift 6
                      B A R B E R                      c = B: shift 2
                          B A R B E R                  c = R: shift 3
                                B A R B E R            match
```
The pattern is found at position **16** after **12** character comparisons: only 6 alignments instead of the 17 needed by brute force.
:::

:::note Example 12 (Horspool: BAOBAB)
Search for **BAOBAB** in **BESS_KNEW_ABOUT_BAOBABS**.
Table: A = 1, B = 2, O = 3, others = 6. (For B, the last B is not counted; the rightmost other B is at position 3: 5 − 3 = 2.)
Start at 0: c = K, shift 6. At 6: c = B and the A before it match, but then the text has _ where the pattern has B (2 matched): shift t(B) = 2. At 8: c = U, shift 6. At 14: c = B matches, but then the text has O where the pattern has A: shift t(B) = 2. At 16: all six characters match. Found at position **16** after 13 comparisons.
:::

**Efficiency:** the worst case is **O(nm)** (for example a pattern 100…0 in a text of zeros), the same as brute force; but for random texts it is **Θ(n)**, and it is obviously faster on average than the brute-force algorithm. The **Boyer–Moore** algorithm adds a second (good-suffix) table and is linear even in the worst case when only the first occurrence is searched for.

# Quick Revision

:::panel
- Transform-and-conquer: instance simplification, representation change, problem reduction.
- AVL tree: balance factor 0, ±1. Rotations: R (left of left), L (right of right), LR (right of left), RL (left of right); rotate at the unbalanced node closest to the new leaf. h < 1.4405 log_{2}(n + 2) − 1.3277.
- 2-3 tree: 2-nodes and 3-nodes, all leaves on one level; overflow: split and promote the middle key; log_{3}(n + 1) − 1 ≤ h ≤ log_{2}(n + 1) − 1.
- Heap: essentially complete tree with parental dominance; children of i at 2i, 2i + 1; parent at ⌊i/2⌋.
- Bottom-up construction Θ(n), fewer than 2n comparisons; top-down O(n log n); delete maximum O(log n).
- Heapsort: construct a heap, then n − 1 root deletions; Θ(n log n) always; in-place, not stable.
- Input enhancement (counting sorts, Horspool) and prestructuring (hashing, B-trees).
- Comparison counting: n(n − 1)/2 comparisons, minimum key moves. Distribution counting: Θ(n) for a fixed range.
- Horspool: compare right to left; shift by t(c) for the text character under the last pattern character; t(c) = m or m − 1 − (rightmost position among the first m − 1).
:::

# 3.10 Important Exam Questions

:::panel
1. Explain transform-and-conquer and its three variations with examples.
2. Define an AVL tree and balance factor. Explain the four rotations with diagrams.
3. Construct an AVL tree for 5, 6, 8, 3, 2, 4, 7, showing the rotation at each step.
4. Define a 2-3 tree. Construct one for 9, 5, 8, 3, 2, 4, 7 and derive the bounds on its height.
5. Define a heap and list its properties. Write the bottom-up construction algorithm and apply it to 2, 9, 7, 6, 5, 8.
6. Prove that bottom-up construction needs fewer than 2n comparisons. Compare it with the top-down method.
7. Explain heapsort. Sort 2, 9, 7, 6, 5, 8 and derive its efficiency.
8. What are space-time trade-offs? Explain input enhancement and prestructuring.
9. Write the comparison counting sort algorithm and apply it to 62, 31, 84, 96, 19, 47.
10. Explain the four cases of Horspool's algorithm and the construction of the shift table.
11. Apply Horspool's algorithm to search for BARBER in JIM_SAW_ME_IN_A_BARBERSHOP.
:::
