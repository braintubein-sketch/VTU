---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 4
title: Trees and Binary Search Trees
syllabus: Trees: Introduction-Terminology, Binary Trees, Properties of Binary trees, Array and linked Representation of Binary Trees, Binary Tree Traversals - preorder, inorder, postorder, Threaded Binary Trees. Binary Search Trees - Definition, Searching, Insertion, Deletion, Counting Binary Trees. (Textbook: E. Horowitz, S. Sahni and S. Anderson-Freed, Fundamentals of Data Structures in C, 2nd edition, sections 5.1.1, 5.2, 5.3.1 to 5.3.3, 5.5, 5.7.1 to 5.7.4, 5.11.1) 
---

# 4.1 Trees: Introduction and Terminology

A **tree** organizes data in a **hierarchy**, like the folders of a disk or the family of a person. Searching and ordering are often much faster in a tree than in a list.

**Definition.** A **tree** is a finite set of one or more nodes such that:

1. there is a special node called the **root**;
2. the remaining nodes are divided into n ≥ 0 disjoint sets T_{1}, …, T_{n}, and **each of these sets is a tree**. They are the **subtrees** of the root.

The definition is recursive. A node is an item of information together with the branches to other nodes.

:::fig A tree with 13 nodes and height 4
type: draw
size: 450 126
circle 215 112 9 fill=blue
text 215 109.4 "A" center bold size=7.8
line 206.3 109.5 118.7 84.5 navy
circle 110 82 9 fill=blue
text 110 79.4 "B" center bold size=7.8
line 215 103 215 91 navy
circle 215 82 9 fill=blue
text 215 79.4 "C" center bold size=7.8
line 223.6 109.4 306.4 84.6 navy
circle 315 82 9 fill=blue
text 315 79.4 "D" center bold size=7.8
line 103.8 75.4 86.2 56.6 navy
circle 80 50 9 fill=blue
text 80 47.4 "E" center bold size=7.8
line 116.2 75.4 133.8 56.6 navy
circle 140 50 9 fill=blue
text 140 47.4 "F" center bold size=7.8
line 215 73 215 59 navy
circle 215 50 9 fill=blue
text 215 47.4 "G" center bold size=7.8
line 308 76.4 282 55.6 navy
circle 275 50 9 fill=blue
text 275 47.4 "H" center bold size=7.8
line 315 73 315 59 navy
circle 315 50 9 fill=blue
text 315 47.4 "I" center bold size=7.8
line 322 76.4 348 55.6 navy
circle 355 50 9 fill=blue
text 355 47.4 "J" center bold size=7.8
line 75.2 42.4 64.8 25.6 navy
circle 60 18 9 fill=blue
text 60 15.4 "K" center bold size=7.8
line 84.8 42.4 95.2 25.6 navy
circle 100 18 9 fill=blue
text 100 15.4 "L" center bold size=7.8
line 275 41 275 27 navy
circle 275 18 9 fill=blue
text 275 15.4 "M" center bold size=7.8
text 430 109.4 "level 1" right italic size=7
text 430 79.4 "level 2" right italic size=7
text 430 47.4 "level 3" right italic size=7
text 430 15.4 "level 4" right italic size=7
:::

| Term | Meaning | In the figure |
|---|---|---|
| **Degree of a node** | Number of its subtrees | A has degree 3, C has degree 1, F has degree 0 |
| **Degree of a tree** | Largest degree of a node in the tree | 3 |
| **Leaf (terminal node)** | Node with degree 0 | K, L, F, G, M, I, J |
| **Parent, children** | The roots of the subtrees of X are the children of X, and X is their parent | D is the parent of H, I, J |
| **Siblings** | Children of the same parent | H, I, J |
| **Ancestors of a node** | All nodes on the path from the root to the node | Of M: A, D, H |
| **Descendants of a node** | All nodes in its subtrees | Of B: E, F, K, L |
| **Level of a node** | The root has level 1; a child has one more than its parent | M has level 4 |
| **Height (depth) of a tree** | Largest level of a node | 4 |

**List representation.** A tree can be written with brackets: the root first, and then the list of its subtrees. The tree of the figure is

**(A (B (E (K, L), F), C (G), D (H (M), I, J)))**

**Left child-right sibling representation.** The nodes of a tree have different numbers of children, which makes the node structure difficult. So every node gets only **two links**: one to its **leftmost child** and one to its **next sibling on the right**. In this way every tree can be changed into a **binary tree**.

# 4.2 Binary Trees

A **binary tree** is a finite set of nodes that is either **empty**, or consists of a **root** and two disjoint binary trees called the **left subtree** and the **right subtree**.

| Tree | Binary tree |
|---|---|
| Has at least one node | May be empty |
| A node may have any number of children | A node has at most two children |
| The order of the subtrees does not matter | The left and the right subtree are different |

So the two binary trees with the root A and only a left child B, or only a right child B, are **different binary trees**, but as trees they are the same.

**Operations of the ADT:** Create( ), IsEmpty(bt), MakeBT(bt1, item, bt2), Lchild(bt), Data(bt), Rchild(bt).

**Special binary trees**

- **Skewed tree:** every node has only a left child (left-skewed) or only a right child (right-skewed).
- **Full binary tree** of depth k: has the largest possible number of nodes, 2^{k} − 1.
- **Complete binary tree:** its n nodes correspond to the nodes numbered 1 to n in the full binary tree of depth k. All levels are full, except perhaps the last one, which is filled from the left.

:::fig Special binary trees
type: draw
size: 450 118
circle 22 26 8.5 fill=blue
text 22 23.4 "D" center bold size=7.4
line 34.3 44.9 26.7 33.1 navy
circle 39 52 8.5 fill=blue
text 39 49.4 "C" center bold size=7.4
line 51.3 70.9 43.7 59.1 navy
circle 56 78 8.5 fill=blue
text 56 75.4 "B" center bold size=7.4
line 68.3 96.9 60.7 85.1 navy
circle 73 104 8.5 fill=blue
text 73 101.4 "A" center bold size=7.4
text 50 5.4 "(a) left-skewed" center bold size=7
circle 105 26 6.6 fill=blue
text 105 23.4 "8" center bold size=6.2
circle 132 26 6.6 fill=blue
text 132 23.4 "9" center bold size=6.2
line 115.5 46.1 108 31.9 navy
line 121.5 46.1 129 31.9 navy
circle 118.5 52 6.6 fill=blue
text 118.5 49.4 "4" center bold size=6.2
circle 159 26 6.6 fill=blue
text 159 23.4 "10" center bold size=6.2
circle 186 26 6.6 fill=blue
text 186 23.4 "11" center bold size=6.2
line 169.5 46.1 162 31.9 navy
line 175.5 46.1 183 31.9 navy
circle 172.5 52 6.6 fill=blue
text 172.5 49.4 "5" center bold size=6.2
line 140.7 73.4 123.3 56.6 navy
line 150.3 73.4 167.7 56.6 navy
circle 145.5 78 6.6 fill=blue
text 145.5 75.4 "2" center bold size=6.2
circle 213 26 6.6 fill=blue
text 213 23.4 "12" center bold size=6.2
circle 240 26 6.6 fill=blue
text 240 23.4 "13" center bold size=6.2
line 223.5 46.1 216 31.9 navy
line 229.5 46.1 237 31.9 navy
circle 226.5 52 6.6 fill=blue
text 226.5 49.4 "6" center bold size=6.2
circle 267 26 6.6 fill=blue
text 267 23.4 "14" center bold size=6.2
circle 294 26 6.6 fill=blue
text 294 23.4 "15" center bold size=6.2
line 277.5 46.1 270 31.9 navy
line 283.5 46.1 291 31.9 navy
circle 280.5 52 6.6 fill=blue
text 280.5 49.4 "7" center bold size=6.2
line 248.7 73.4 231.3 56.6 navy
line 258.3 73.4 275.7 56.6 navy
circle 253.5 78 6.6 fill=blue
text 253.5 75.4 "3" center bold size=6.2
line 193.6 101.1 151.4 80.9 navy
line 205.4 101.1 247.6 80.9 navy
circle 199.5 104 6.6 fill=blue
text 199.5 101.4 "1" center bold size=6.2
text 200 5.4 "(b) full, depth 4" center bold size=7
circle 318 26 6.6 fill=blue
text 318 23.4 "8" center bold size=6.2
circle 345 26 6.6 fill=blue
text 345 23.4 "9" center bold size=6.2
line 328.5 46.1 321 31.9 navy
line 334.5 46.1 342 31.9 navy
circle 331.5 52 6.6 fill=blue
text 331.5 49.4 "4" center bold size=6.2
circle 372 26 6.6 fill=blue
text 372 23.4 "10" center bold size=6.2
line 382.5 46.1 375 31.9 navy
circle 385.5 52 6.6 fill=blue
text 385.5 49.4 "5" center bold size=6.2
line 353.7 73.4 336.3 56.6 navy
line 363.3 73.4 380.7 56.6 navy
circle 358.5 78 6.6 fill=blue
text 358.5 75.4 "2" center bold size=6.2
circle 412.5 52 6.6 fill=blue
text 412.5 49.4 "6" center bold size=6.2
circle 439.5 52 6.6 fill=blue
text 439.5 49.4 "7" center bold size=6.2
line 423 72.1 415.5 57.9 navy
line 429 72.1 436.5 57.9 navy
circle 426 78 6.6 fill=blue
text 426 75.4 "3" center bold size=6.2
line 393.4 100.4 364.1 81.6 navy
line 403.8 99.4 421.2 82.6 navy
circle 399 104 6.6 fill=blue
text 399 101.4 "1" center bold size=6.2
text 378 5.4 "(c) complete, 10 nodes" center bold size=7
:::

## 4.2.1 Properties of binary trees

**Property 1 (maximum number of nodes).**

1. The maximum number of nodes on **level i** is **2^{i−1}**, i ≥ 1.
2. The maximum number of nodes in a binary tree of **depth k** is **2^{k} − 1**, k ≥ 1.

**Proof.** (1) By induction on i. Level 1 has only the root, and 2^{0} = 1. Assume that level i − 1 has at most 2^{i−2} nodes. Every node has at most two children, so level i has at most 2 · 2^{i−2} = 2^{i−1} nodes.

(2) The number of nodes of the tree is at most the sum over all the levels: 2^{0} + 2^{1} + … + 2^{k−1} = **2^{k} − 1**.

**Property 2 (leaves and nodes of degree 2).** For any nonempty binary tree, if n_{0} is the number of leaf nodes and n_{2} is the number of nodes of degree 2, then

**n_{0} = n_{2} + 1**

**Proof.** Let n_{1} be the number of nodes of degree 1, and n the number of all nodes. Then

n = n_{0} + n_{1} + n_{2} … (1)

Count the branches. Every node except the root has exactly one branch leading into it. If B is the number of branches, then n = B + 1. All the branches start from nodes of degree 1 or 2, so B = n_{1} + 2n_{2}. Hence

n = n_{1} + 2n_{2} + 1 … (2)

Subtracting (2) from (1): 0 = n_{0} − n_{2} − 1, so **n_{0} = n_{2} + 1**.

**Property 3 (height of a complete binary tree).** A complete binary tree with n nodes has the height **⌈log_{2}(n + 1)⌉**.

:::note Example 1 (using the properties)
**Question.** (a) How many nodes can a binary tree of depth 5 have at most, and how many of them are on level 5? (b) A binary tree has 20 leaves. How many nodes have degree 2? (c) What is the height of a complete binary tree with 100 nodes?

**Solution.** (a) 2^{5} − 1 = **31 nodes**, and 2^{4} = **16** on level 5.
(b) n_{2} = n_{0} − 1 = **19**.
(c) ⌈log_{2} 101⌉ = **7**, because 2^{6} = 64 < 101 ≤ 128 = 2^{7}.
:::

## 4.2.2 Array representation

Number the nodes as in the full binary tree: from level 1 downwards, and on each level from left to right. Store node i in **position i** of an array. Position 0 is not used.

**Property 4.** If a complete binary tree with n nodes is stored in this way, then for any node with the index i, 1 ≤ i ≤ n:

1. **parent(i)** is at **⌊i / 2⌋** if i ≠ 1. If i = 1, i is the root and has no parent.
2. **leftChild(i)** is at **2i** if 2i ≤ n. Otherwise i has no left child.
3. **rightChild(i)** is at **2i + 1** if 2i + 1 ≤ n. Otherwise i has no right child.

:::fig Array representation of a complete and of a skewed tree
type: draw
size: 450 146
circle 40 57 8 fill=blue
text 40 54.4 "H" center bold size=7.4
circle 80 57 8 fill=blue
text 80 54.4 "I" center bold size=7.4
line 55 75.8 45 63.2 navy
line 65 75.8 75 63.2 navy
circle 60 82 8 fill=blue
text 60 79.4 "D" center bold size=7.4
circle 120 82 8 fill=blue
text 120 79.4 "E" center bold size=7.4
line 93.2 102.8 66.8 86.2 navy
line 105 100.8 115 88.2 navy
circle 100 107 8 fill=blue
text 100 104.4 "B" center bold size=7.4
circle 160 82 8 fill=blue
text 160 79.4 "F" center bold size=7.4
circle 200 82 8 fill=blue
text 200 79.4 "G" center bold size=7.4
line 175 100.8 165 88.2 navy
line 185 100.8 195 88.2 navy
circle 180 107 8 fill=blue
text 180 104.4 "C" center bold size=7.4
line 133.2 127.8 106.8 111.2 navy
line 146.8 127.8 173.2 111.2 navy
circle 140 132 8 fill=blue
text 140 129.4 "A" center bold size=7.4
poly 220 104 241 104 241 120 220 120 thin fill=white
text 230.5 95.4 "[0]" center size=6.2
poly 241 104 262 104 262 120 241 120 thin fill=blue
text 251.5 109.5 "A" center bold size=7
text 251.5 95.4 "[1]" center size=6.2
poly 262 104 283 104 283 120 262 120 thin fill=blue
text 272.5 109.5 "B" center bold size=7
text 272.5 95.4 "[2]" center size=6.2
poly 283 104 304 104 304 120 283 120 thin fill=blue
text 293.5 109.5 "C" center bold size=7
text 293.5 95.4 "[3]" center size=6.2
poly 304 104 325 104 325 120 304 120 thin fill=blue
text 314.5 109.5 "D" center bold size=7
text 314.5 95.4 "[4]" center size=6.2
poly 325 104 346 104 346 120 325 120 thin fill=blue
text 335.5 109.5 "E" center bold size=7
text 335.5 95.4 "[5]" center size=6.2
poly 346 104 367 104 367 120 346 120 thin fill=blue
text 356.5 109.5 "F" center bold size=7
text 356.5 95.4 "[6]" center size=6.2
poly 367 104 388 104 388 120 367 120 thin fill=blue
text 377.5 109.5 "G" center bold size=7
text 377.5 95.4 "[7]" center size=6.2
poly 388 104 409 104 409 120 388 120 thin fill=blue
text 398.5 109.5 "H" center bold size=7
text 398.5 95.4 "[8]" center size=6.2
poly 409 104 430 104 430 120 409 120 thin fill=blue
text 419.5 109.5 "I" center bold size=7
text 419.5 95.4 "[9]" center size=6.2
text 325 129.4 "(a) complete tree: no place is wasted" center size=7
poly 20 16.5 40 16.5 40 31.5 20 31.5 thin fill=white
text 30 7.9 "[0]" center size=6.2
poly 40 16.5 60 16.5 60 31.5 40 31.5 thin fill=blue
text 50 21.5 "A" center bold size=7
text 50 7.9 "[1]" center size=6.2
poly 60 16.5 80 16.5 80 31.5 60 31.5 thin fill=white
text 70 7.9 "[2]" center size=6.2
poly 80 16.5 100 16.5 100 31.5 80 31.5 thin fill=blue
text 90 21.5 "B" center bold size=7
text 90 7.9 "[3]" center size=6.2
poly 100 16.5 120 16.5 120 31.5 100 31.5 thin fill=white
text 110 7.9 "[4]" center size=6.2
poly 120 16.5 140 16.5 140 31.5 120 31.5 thin fill=white
text 130 7.9 "[5]" center size=6.2
poly 140 16.5 160 16.5 160 31.5 140 31.5 thin fill=white
text 150 7.9 "[6]" center size=6.2
poly 160 16.5 180 16.5 180 31.5 160 31.5 thin fill=blue
text 170 21.5 "C" center bold size=7
text 170 7.9 "[7]" center size=6.2
poly 180 16.5 200 16.5 200 31.5 180 31.5 thin fill=white
text 190 7.9 "[8]" center size=6.2
poly 200 16.5 220 16.5 220 31.5 200 31.5 thin fill=white
text 210 7.9 "[9]" center size=6.2
poly 220 16.5 240 16.5 240 31.5 220 31.5 thin fill=white
text 230 7.9 "[10]" center size=6.2
poly 240 16.5 260 16.5 260 31.5 240 31.5 thin fill=white
text 250 7.9 "[11]" center size=6.2
poly 260 16.5 280 16.5 280 31.5 260 31.5 thin fill=white
text 270 7.9 "[12]" center size=6.2
poly 280 16.5 300 16.5 300 31.5 280 31.5 thin fill=white
text 290 7.9 "[13]" center size=6.2
poly 300 16.5 320 16.5 320 31.5 300 31.5 thin fill=white
text 310 7.9 "[14]" center size=6.2
poly 320 16.5 340 16.5 340 31.5 320 31.5 thin fill=blue
text 330 21.5 "D" center bold size=7
text 330 7.9 "[15]" center size=6.2
text 180 39.4 "(b) right-skewed tree with the nodes A, B, C, D: 15 places for 4 nodes" center size=7
:::

- **Advantage:** parent and children are found by a simple calculation, and no links are stored. It is ideal for **complete** binary trees.
- **Disadvantage:** for other trees much memory is wasted. A right-skewed tree of depth k needs 2^{k} − 1 places, but uses only k of them. Insertion and deletion in the middle need many moves.

## 4.2.3 Linked representation

Every node has three fields: **leftChild, data, rightChild**.

```
typedef struct node *treePointer;
struct node {
    int         data;
    treePointer leftChild, rightChild;
};
```

:::fig Linked representation of a binary tree
type: draw
size: 450 112
poly 167 78 179 78 179 94 167 94 thin fill=white
poly 179 78 201 78 201 94 179 94 thin fill=blue
text 190 83.3 "A" center bold size=7.6
poly 201 78 213 78 213 94 201 94 thin fill=white
poly 92 46 104 46 104 62 92 62 thin fill=white
poly 104 46 126 46 126 62 104 62 thin fill=blue
text 115 51.3 "B" center bold size=7.6
poly 126 46 138 46 138 62 126 62 thin fill=white
poly 242 46 254 46 254 62 242 62 thin fill=white
poly 254 46 276 46 276 62 254 62 thin fill=blue
text 265 51.3 "C" center bold size=7.6
poly 276 46 288 46 288 62 276 62 thin fill=white
poly 52 14 64 14 64 30 52 30 thin fill=white
poly 64 14 86 14 86 30 64 30 thin fill=blue
text 75 19.3 "D" center bold size=7.6
poly 86 14 98 14 98 30 86 30 thin fill=white
poly 132 14 144 14 144 30 132 30 thin fill=white
poly 144 14 166 14 166 30 144 30 thin fill=blue
text 155 19.3 "E" center bold size=7.6
poly 166 14 178 14 178 30 166 30 thin fill=white
circle 173 86 1.7 navy
circle 173 86 1 navy
circle 173 86 0.3 navy
arrow 173 86 115 62 navy
circle 207 86 1.7 navy
circle 207 86 1 navy
circle 207 86 0.3 navy
arrow 207 86 265 62 navy
circle 98 54 1.7 navy
circle 98 54 1 navy
circle 98 54 0.3 navy
arrow 98 54 75 30 navy
circle 132 54 1.7 navy
circle 132 54 1 navy
circle 132 54 0.3 navy
arrow 132 54 155 30 navy
line 242 46 254 62 navy
line 276 46 288 62 navy
line 52 14 64 30 navy
line 86 14 98 30 navy
line 132 14 144 30 navy
line 166 14 178 30 navy
text 160 99.4 "root" right bold size=7.4
arrow 163 102 186 95 navy
poly 318 46 362 46 362 62 318 62 thin fill=white
text 340 51.7 "leftChild" center size=6.4
poly 362 46 388 46 388 62 362 62 thin fill=cream
text 375 51.6 "data" center size=6.6
poly 388 46 436 46 436 62 388 62 thin fill=white
text 412 51.7 "rightChild" center size=6.4
text 376 35.4 "node" center italic size=7
:::

A child that does not exist is NULL. It is difficult to find the parent of a node. If this is needed often, a fourth field **parent** is added. A binary tree with n nodes has 2n links, and **n + 1 of them are NULL**.

| Point | Array representation | Linked representation |
|---|---|---|
| Parent of a node | i / 2, direct | Needs a search or a parent field |
| Memory | Wasted if the tree is not complete | Two links for every node |
| Insertion and deletion | Difficult | Easy: only links change |
| Best for | Complete binary trees (heaps) | All binary trees |

# 4.3 Binary Tree Traversals

To **traverse** a tree means to visit every node **exactly once**. Let L mean moving left, V visiting the node (for example printing it), and R moving right. If we always go left before right, there are three traversals:

| Traversal | Order | Steps |
|---|---|---|
| **Inorder** | L V R | Left subtree, node, right subtree |
| **Preorder** | V L R | Node, left subtree, right subtree |
| **Postorder** | L R V | Left subtree, right subtree, node |

For a tree that represents an **arithmetic expression** (operands in the leaves, operators in the other nodes), these traversals give the infix form (without brackets), the prefix form and the postfix form.

:::fig Binary tree of the expression A / B * C * D + E
type: draw
size: 450 126
circle 140 16 8.5 fill=blue
text 140 13.4 "A" center bold size=8
circle 184 16 8.5 fill=blue
text 184 13.4 "B" center bold size=8
line 156.3 33.7 145.7 22.3 navy
line 167.7 33.7 178.3 22.3 navy
circle 162 40 8.5 fill=blue
text 162 37.4 "/" center bold size=8
circle 228 40 8.5 fill=blue
text 228 37.4 "C" center bold size=8
line 198.5 59.9 169.5 44.1 navy
line 211.7 57.7 222.3 46.3 navy
circle 206 64 8.5 fill=blue
text 206 61.4 "*" center bold size=8
circle 272 64 8.5 fill=blue
text 272 61.4 "D" center bold size=8
line 242.5 83.9 213.5 68.1 navy
line 255.7 81.7 266.3 70.3 navy
circle 250 88 8.5 fill=blue
text 250 85.4 "*" center bold size=8
circle 316 88 8.5 fill=blue
text 316 85.4 "E" center bold size=8
line 286.5 107.9 257.5 92.1 navy
line 299.7 105.7 310.3 94.3 navy
circle 294 112 8.5 fill=blue
text 294 109.4 "+" center bold size=8
:::

For the tree of the expression A / B \* C \* D + E:

- Inorder: **A / B \* C \* D + E**
- Preorder: **+ \* \* / A B C D E**
- Postorder: **A B / C \* D \* E +**
- Level order: **+ \* E \* D / C A B**

**Level-order traversal** visits the root first, then the nodes of level 2 from left to right, and so on. It uses a **queue**: a node is taken from the queue and visited, and its children are added to the queue.

```
#include <stdio.h>
#include <stdlib.h>
#define MAX 50

typedef struct node *treePointer;
struct node { char data; treePointer leftChild, rightChild; };

treePointer make(treePointer l, char c, treePointer r)
{
    treePointer t = malloc(sizeof(*t));
    if (t == NULL) exit(EXIT_FAILURE);
    t->data = c;
    t->leftChild = l;
    t->rightChild = r;
    return t;
}
treePointer leaf(char c) { return make(NULL, c, NULL); }

void inorder(treePointer ptr)
{
    if (ptr) {
        inorder(ptr->leftChild);
        printf("%c ", ptr->data);
        inorder(ptr->rightChild);
    }
}

void preorder(treePointer ptr)
{
    if (ptr) {
        printf("%c ", ptr->data);
        preorder(ptr->leftChild);
        preorder(ptr->rightChild);
    }
}

void postorder(treePointer ptr)
{
    if (ptr) {
        postorder(ptr->leftChild);
        postorder(ptr->rightChild);
        printf("%c ", ptr->data);
    }
}

void iterInorder(treePointer node)
{   /* inorder without recursion: uses a stack */
    treePointer stack[MAX];
    int top = -1;
    for (;;) {
        for (; node; node = node->leftChild) stack[++top] = node;
        if (top == -1) break;
        node = stack[top--];
        printf("%c ", node->data);
        node = node->rightChild;
    }
}

void levelOrder(treePointer ptr)
{
    treePointer queue[MAX];
    int front = 0, rear = 0;
    if (ptr) queue[rear++] = ptr;
    while (front < rear) {
        ptr = queue[front++];
        printf("%c ", ptr->data);
        if (ptr->leftChild) queue[rear++] = ptr->leftChild;
        if (ptr->rightChild) queue[rear++] = ptr->rightChild;
    }
}

int main(void)
{
    treePointer t = make(leaf('A'), '/', leaf('B'));
    t = make(t, '*', leaf('C'));
    t = make(t, '*', leaf('D'));
    t = make(t, '+', leaf('E'));
    printf("inorder:     "); inorder(t);
    printf("\npreorder:    "); preorder(t);
    printf("\npostorder:   "); postorder(t);
    printf("\niterative:   "); iterInorder(t);
    printf("\nlevel order: "); levelOrder(t);
    printf("\n");
    return 0;
}
```

**Output**

```
inorder:     A / B * C * D + E 
preorder:    + * * / A B C D E 
postorder:   A B / C * D * E + 
iterative:   A / B * C * D + E 
level order: + * E * D / C A B 
```

Every node is visited once, so each traversal takes **O(n)** time. The recursive functions and the stack need O(depth) memory.

:::note Example 2 (traversals of a tree)
**Question.** Write the inorder, preorder, postorder and level-order traversals of the tree in the next figure.

**Solution.** Preorder: **A B D E G C F**. Inorder: **D B G E A C F**.
Postorder: **D G E B F C A**. Level order: **A B C D E F G**.
:::

:::fig Binary tree for the traversals
type: draw
size: 450 100
circle 150 40 8.5 fill=blue
text 150 37.4 "D" center bold size=8
circle 198 16 8.5 fill=blue
text 198 13.4 "G" center bold size=8
line 216 34 204 22 navy
circle 222 40 8.5 fill=blue
text 222 37.4 "E" center bold size=8
line 168 58 156 46 navy
line 181.6 60.2 214.4 43.8 navy
circle 174 64 8.5 fill=blue
text 174 61.4 "B" center bold size=8
circle 294 40 8.5 fill=blue
text 294 37.4 "F" center bold size=8
line 276 58 288 46 navy
circle 270 64 8.5 fill=blue
text 270 61.4 "C" center bold size=8
line 237.9 85.3 182.1 66.7 navy
line 252 82 264 70 navy
circle 246 88 8.5 fill=blue
text 246 85.4 "A" center bold size=8
:::

## 4.3.1 Constructing a binary tree from two traversals

The **inorder** sequence together with the **preorder** (or the postorder) sequence defines a binary tree **uniquely**. Preorder and postorder together do not.

1. The **first** node of the preorder sequence is the **root** (in postorder it is the last node).
2. Find the root in the inorder sequence. The nodes on its left form the **left subtree**, and the nodes on its right form the **right subtree**.
3. Repeat the steps for both subtrees.

:::note Example 3 (tree from preorder and inorder)
**Question.** Construct the binary tree with preorder A B C D E F G H I and inorder B C A E D G H F I.

**Solution.** The root is **A**. Inorder: left part B C, right part E D G H F I.
Left subtree: preorder B C, inorder B C. The root is B, and C is on its right.
Right subtree: preorder D E F G H I, inorder E D G H F I. The root is **D**, the left part is E, and the right part is G H F I.
Subtree G H F I: preorder F G H I. The root is **F**, the left part is G H, and the right part is I. For G H the root is G, and H is on its right.
:::

:::fig The binary tree that is constructed
type: draw
size: 450 124
circle 154 64 8.5 fill=blue
text 154 61.4 "C" center bold size=8
line 136.1 81.1 147.9 69.9 navy
circle 130 87 8.5 fill=blue
text 130 84.4 "B" center bold size=8
circle 202 64 8.5 fill=blue
text 202 61.4 "E" center bold size=8
circle 274 18 8.5 fill=blue
text 274 15.4 "H" center bold size=8
line 256.1 35.1 267.9 23.9 navy
circle 250 41 8.5 fill=blue
text 250 38.4 "G" center bold size=8
circle 322 41 8.5 fill=blue
text 322 38.4 "I" center bold size=8
line 290.3 60.3 257.7 44.7 navy
line 304.1 58.1 315.9 46.9 navy
circle 298 64 8.5 fill=blue
text 298 61.4 "F" center bold size=8
line 219.9 81.1 208.1 69.9 navy
line 234.1 84.4 289.9 66.6 navy
circle 226 87 8.5 fill=blue
text 226 84.4 "D" center bold size=8
line 170.3 106.3 137.7 90.7 navy
line 185.7 106.3 218.3 90.7 navy
circle 178 110 8.5 fill=blue
text 178 107.4 "A" center bold size=8
:::

## 4.3.2 Other operations on binary trees

- **Copy:** make a new node for the root, and copy the left and the right subtree with the same function.
- **Equality:** two trees are equal if both are empty, or if the data of the roots are equal and the left and right subtrees are equal.

```
int equal(treePointer first, treePointer second)
{   /* returns FALSE if the trees are not equal, otherwise TRUE */
    return (!first && !second) ||
           (first && second && first->data == second->data &&
            equal(first->leftChild, second->leftChild) &&
            equal(first->rightChild, second->rightChild));
}
```

# 4.4 Threaded Binary Trees

A binary tree with n nodes has 2n links, and n + 1 of them are NULL. These NULL links can be replaced by pointers to other nodes, called **threads**, which make the inorder traversal easy:

1. If ptr->leftChild is NULL, replace it by a pointer to the **inorder predecessor** of ptr (the node visited just before ptr).
2. If ptr->rightChild is NULL, replace it by a pointer to the **inorder successor** of ptr (the node visited just after ptr).

Threads and normal pointers must be told apart. So every node gets two more fields, leftThread and rightThread. If **leftThread is TRUE**, leftChild contains a thread; if it is FALSE, it points to the left child. The same holds for the right side.

```
typedef struct threadedTree *threadedPointer;
struct threadedTree {
    short int       leftThread;
    threadedPointer leftChild;
    char            data;
    threadedPointer rightChild;
    short int       rightThread;
};
```

:::fig A threaded binary tree (red arrows = threads)
type: draw
size: 450 118
circle 85 20 9 fill=blue
text 85 17.4 "H" center bold size=8
circle 157 20 9 fill=blue
text 157 17.4 "I" center bold size=8
line 113.9 42.5 92.1 25.5 navy
line 128.1 42.5 149.9 25.5 navy
circle 121 48 9 fill=blue
text 121 45.4 "D" center bold size=8
circle 229 48 9 fill=blue
text 229 45.4 "E" center bold size=8
line 184.6 72.7 129.4 51.3 navy
line 200.1 70.5 221.9 53.5 navy
circle 193 76 9 fill=blue
text 193 73.4 "B" center bold size=8
circle 301 48 9 fill=blue
text 301 45.4 "F" center bold size=8
circle 373 48 9 fill=blue
text 373 45.4 "G" center bold size=8
line 329.9 70.5 308.1 53.5 navy
line 344.1 70.5 365.9 53.5 navy
circle 337 76 9 fill=blue
text 337 73.4 "C" center bold size=8
line 256.6 100.7 201.4 79.3 navy
line 273.4 100.7 328.6 79.3 navy
circle 265 104 9 fill=blue
text 265 101.4 "A" center bold size=8
line 94 20 118.5 20 red
arrow 118.5 20 118.5 38.9 red
line 148 20 123.5 20 red
arrow 123.5 20 123.5 38.9 red
line 166 20 190.5 20 red
arrow 190.5 20 190.5 66.9 red
line 220 48 195.5 48 red
arrow 195.5 48 195.5 66.9 red
line 238 48 262 48 red
arrow 262 48 262 95 red
line 292 48 268 48 red
arrow 268 48 268 95 red
line 310 48 334.5 48 red
arrow 334.5 48 334.5 66.9 red
line 364 48 339.5 48 red
arrow 339.5 48 339.5 66.9 red
arrow 76 20 53 20 red
text 50 17.4 "to header" right italic size=6.4
arrow 382 48 403 48 red
text 406 45.4 "to header" left italic size=6.4
:::

The inorder sequence of the tree is H D I B E A F C G. So, for example, the right thread of H leads to D, and the left thread of E leads to B. The left link of the first node H and the right link of the last node G have no node to go to. They point to a **header node**. The tree is the **left subtree of the header node**, and the right link of the header points to the header itself.

**Inorder successor in a threaded tree.** If ptr->rightThread is TRUE, the successor is ptr->rightChild. Otherwise, go to the right child and then follow the left child links until a node with leftThread = TRUE is reached.

```
#include <stdio.h>
#include <stdlib.h>
#define TRUE 1
#define FALSE 0

typedef struct threadedTree *threadedPointer;
struct threadedTree {
    short int leftThread;
    threadedPointer leftChild;
    char data;
    threadedPointer rightChild;
    short int rightThread;
};

threadedPointer newNode(char c)
{
    threadedPointer p = malloc(sizeof(*p));
    if (p == NULL) exit(EXIT_FAILURE);
    p->data = c;
    p->leftThread = p->rightThread = TRUE;
    p->leftChild = p->rightChild = p;
    return p;
}

threadedPointer insucc(threadedPointer tree)
{   /* find the inorder successor of tree */
    threadedPointer temp = tree->rightChild;
    if (!tree->rightThread)
        while (!temp->leftThread) temp = temp->leftChild;
    return temp;
}

void tinorder(threadedPointer tree)
{   /* traverse the tree inorder; tree is the header node */
    threadedPointer temp = tree;
    for (;;) {
        temp = insucc(temp);
        if (temp == tree) break;
        printf("%c ", temp->data);
    }
    printf("\n");
}

void insertRight(threadedPointer s, threadedPointer r)
{   /* insert r as the right child of s */
    threadedPointer temp;
    r->rightChild = s->rightChild;
    r->rightThread = s->rightThread;
    r->leftChild = s;
    r->leftThread = TRUE;
    s->rightChild = r;
    s->rightThread = FALSE;
    if (!r->rightThread) {
        temp = insucc(r);
        temp->leftChild = r;
    }
}

void insertLeft(threadedPointer s, threadedPointer r)
{   /* insert r as the left child of s, which has no left child */
    r->leftChild = s->leftChild;
    r->leftThread = s->leftThread;
    r->rightChild = s;
    r->rightThread = TRUE;
    s->leftChild = r;
    s->leftThread = FALSE;
}

int main(void)
{
    threadedPointer root = newNode('-'), a = newNode('A'), b = newNode('B'),
                    c = newNode('C'), d = newNode('D'), e = newNode('E');
    root->rightThread = FALSE;       /* right link of the header: itself */
    insertLeft(root, a);
    insertLeft(a, b);  insertRight(a, c);
    insertLeft(b, d);  insertRight(b, e);
    tinorder(root);
    insertRight(b, newNode('X'));    /* between B and its right child E */
    tinorder(root);
    return 0;
}
```

**Output**

```
D B E A C 
D B X E A C 
```

**Advantages:** the inorder traversal needs **no recursion and no stack**, and the successor of any node is found directly. **Disadvantages:** two more fields in every node, and insertion and deletion must also update the threads.

# 4.5 Binary Search Trees

**Definition.** A **binary search tree (BST)** is a binary tree. It may be empty. If it is not empty, then:

1. Each node has exactly one key, and the keys in the tree are **distinct**.
2. The keys in the **left subtree** are **smaller** than the key in the root.
3. The keys in the **right subtree** are **larger** than the key in the root.
4. The left and right subtrees are also binary search trees.

:::fig A binary search tree with nine keys
type: draw
size: 450 100
circle 110 40 9 fill=blue
text 110 37.4 "20" center bold size=7.6
circle 166 16 9 fill=blue
text 166 13.4 "35" center bold size=7.6
line 187.2 34.1 172.8 21.9 navy
circle 194 40 9 fill=blue
text 194 37.4 "40" center bold size=7.6
line 131.2 58.1 116.8 45.9 navy
line 146.3 60.5 185.7 43.5 navy
circle 138 64 9 fill=blue
text 138 61.4 "30" center bold size=7.6
circle 278 16 9 fill=blue
text 278 13.4 "65" center bold size=7.6
line 256.8 34.1 271.2 21.9 navy
circle 250 40 9 fill=blue
text 250 37.4 "60" center bold size=7.6
circle 334 40 9 fill=blue
text 334 37.4 "80" center bold size=7.6
line 297.7 60.5 258.3 43.5 navy
line 312.8 58.1 327.2 45.9 navy
circle 306 64 9 fill=blue
text 306 61.4 "70" center bold size=7.6
line 213.3 85.5 146.7 66.5 navy
line 230.7 85.5 297.3 66.5 navy
circle 222 88 9 fill=blue
text 222 85.4 "50" center bold size=7.6
:::

The **inorder traversal of a BST gives the keys in increasing order**.

## 4.5.1 Searching

To search for the key k, begin at the root:

1. If the tree is empty, k is not in the tree.
2. If k equals the key in the root, the search is successful.
3. If k is **smaller**, search the **left** subtree. If it is **larger**, search the **right** subtree.

```
treePointer search(treePointer root, int k)
{   /* recursive search; returns NULL if k is not in the tree */
    if (!root) return NULL;
    if (k == root->data) return root;
    if (k < root->data) return search(root->leftChild, k);
    return search(root->rightChild, k);
}

treePointer iterSearch(treePointer tree, int k)
{   /* iterative search */
    while (tree) {
        if (k == tree->data) return tree;
        if (k < tree->data) tree = tree->leftChild;
        else tree = tree->rightChild;
    }
    return NULL;
}
```

If h is the height of the tree, the time of both functions is **O(h)**.

## 4.5.2 Insertion

First search for the new key k. If it is found, nothing is inserted, because the keys are distinct. If the search ends without success, the new node becomes the **child of the last node that was visited**: the left child if k is smaller, and the right child if k is larger. The time is O(h).

:::note Example 4 (building a binary search tree)
**Question.** Insert 50, 30, 70, 20, 40, 60, 80, 35, 65 in this order into an empty BST. Write the inorder sequence.

**Solution.** 50 is the root. 30 goes to the left and 70 to the right. 20 and 40 become children of 30. 60 and 80 become children of 70. 35: 35 < 50, 35 > 30, 35 < 40, so it is the **left child of 40**. 65: 65 > 50, 65 < 70, 65 > 60, so it is the **right child of 60**. The tree is shown in the figure of this section.
Inorder: **20 30 35 40 50 60 65 70 80**, in increasing order.
:::

## 4.5.3 Deletion

There are three cases for the node p that is deleted:

1. **p is a leaf:** set the link of its parent to NULL and free p.
2. **p has one child:** the child takes the place of p. The link of the parent of p is set to this child.
3. **p has two children:** replace the key of p by the **largest key of its left subtree** or by the **smallest key of its right subtree**. Then delete the node from which this key was taken. That node has at most one child, so it is case 1 or 2.

:::fig Deletion from the binary search tree with nine keys
type: draw
size: 450 114
circle 30 31 7.6 fill=blue
text 30 28.4 "35" center bold size=6.4
line 41.7 47.8 34.3 37.2 navy
circle 46 54 7.6 fill=blue
text 46 51.4 "40" center bold size=6.4
line 20.2 72.6 39.8 58.4 navy
circle 14 77 7.6 fill=blue
text 14 74.4 "30" center bold size=6.4
circle 94 31 7.6 fill=blue
text 94 28.4 "65" center bold size=6.4
line 82.3 47.8 89.7 37.2 navy
circle 78 54 7.6 fill=blue
text 78 51.4 "60" center bold size=6.4
circle 126 54 7.6 fill=blue
text 126 51.4 "80" center bold size=6.4
line 103.8 72.6 84.2 58.4 navy
line 114.3 70.8 121.7 60.2 navy
circle 110 77 7.6 fill=blue
text 110 74.4 "70" center bold size=6.4
line 55.1 96.7 20.9 80.3 navy
line 68.9 96.7 103.1 80.3 navy
circle 62 100 7.6 fill=blue
text 62 97.4 "50" center bold size=6.4
text 72 5.4 "(a) leaf 20 deleted" center size=7
circle 184 54 7.6 fill=green
text 184 51.4 "35" center bold size=6.4
line 172.3 70.8 179.7 60.2 navy
circle 168 77 7.6 fill=blue
text 168 74.4 "30" center bold size=6.4
circle 232 31 7.6 fill=blue
text 232 28.4 "65" center bold size=6.4
line 220.3 47.8 227.7 37.2 navy
circle 216 54 7.6 fill=blue
text 216 51.4 "60" center bold size=6.4
circle 264 54 7.6 fill=blue
text 264 51.4 "80" center bold size=6.4
line 241.8 72.6 222.2 58.4 navy
line 252.3 70.8 259.7 60.2 navy
circle 248 77 7.6 fill=blue
text 248 74.4 "70" center bold size=6.4
line 193.8 95.6 174.2 81.4 navy
line 206.9 96.7 241.1 80.3 navy
circle 200 100 7.6 fill=blue
text 200 97.4 "50" center bold size=6.4
text 220 5.4 "(b) then 40 deleted (one child)" center size=7
circle 344 54 7.6 fill=blue
text 344 51.4 "35" center bold size=6.4
line 330.7 71 339.3 60 navy
circle 326 77 7.6 fill=blue
text 326 74.4 "30" center bold size=6.4
circle 380 54 7.6 fill=blue
text 380 51.4 "65" center bold size=6.4
circle 416 54 7.6 fill=blue
text 416 51.4 "80" center bold size=6.4
line 393.3 71 384.7 60 navy
line 402.7 71 411.3 60 navy
circle 398 77 7.6 fill=blue
text 398 74.4 "70" center bold size=6.4
line 355.6 95.9 332.4 81.1 navy
line 368.4 95.9 391.6 81.1 navy
circle 362 100 7.6 fill=green
text 362 97.4 "60" center bold size=6.4
text 374 5.4 "(c) then 50 deleted (two children)" center size=7
:::

```
#include <stdio.h>
#include <stdlib.h>

typedef struct node *treePointer;
struct node { int data; treePointer leftChild, rightChild; };

treePointer insert(treePointer t, int k)
{
    if (!t) {
        t = malloc(sizeof(*t));
        if (t == NULL) exit(EXIT_FAILURE);
        t->data = k;
        t->leftChild = t->rightChild = NULL;
    } else if (k < t->data) t->leftChild = insert(t->leftChild, k);
    else if (k > t->data) t->rightChild = insert(t->rightChild, k);
    return t;                               /* equal keys: no change */
}

treePointer delete(treePointer t, int k)
{
    treePointer p;
    if (!t) { printf("%d is not in the tree\n", k); return NULL; }
    if (k < t->data) t->leftChild = delete(t->leftChild, k);
    else if (k > t->data) t->rightChild = delete(t->rightChild, k);
    else if (t->leftChild && t->rightChild) {       /* two children */
        for (p = t->rightChild; p->leftChild; p = p->leftChild)
            ;                               /* smallest key on the right */
        t->data = p->data;
        t->rightChild = delete(t->rightChild, p->data);
    } else {                                /* no child or one child */
        p = t;
        t = t->leftChild ? t->leftChild : t->rightChild;
        free(p);
    }
    return t;
}

int search(treePointer t, int k)
{
    while (t && t->data != k)
        t = k < t->data ? t->leftChild : t->rightChild;
    return t != NULL;
}

void inorder(treePointer t)
{
    if (t) {
        inorder(t->leftChild);
        printf("%d ", t->data);
        inorder(t->rightChild);
    }
}

int main(void)
{
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 35, 65}, del[] = {20, 40, 50, 99}, i;
    treePointer root = NULL;

    for (i = 0; i < 9; i++) root = insert(root, keys[i]);
    inorder(root);
    printf("\n35: %s, 45: %s\n", search(root, 35) ? "found" : "not found",
           search(root, 45) ? "found" : "not found");
    for (i = 0; i < 4; i++) {
        root = delete(root, del[i]);
        printf("without %d: ", del[i]);
        inorder(root);
        printf("  root = %d\n", root->data);
    }
    return 0;
}
```

**Output**

```
20 30 35 40 50 60 65 70 80 
35: found, 45: not found
without 20: 30 35 40 50 60 65 70 80   root = 50
without 40: 30 35 50 60 65 70 80   root = 50
without 50: 30 35 60 65 70 80   root = 60
99 is not in the tree
without 99: 30 35 60 65 70 80   root = 60
```

## 4.5.4 Height of a binary search tree

All the operations take O(h) time. The height depends on the **order of the insertions**:

- If the keys come in **increasing order** (1, 2, 3, …, n), the tree is right-skewed and **h = n**. The search is as slow as in a list.
- If the keys come in **random order**, the height is **O(log_{2} n)** on the average.

Trees whose height is always O(log_{2} n) are called **balanced search trees**, for example AVL trees.

:::note Example 5 (deletion with two children)
**Question.** Delete 70 and then 50 from the BST with the keys 50, 30, 70, 20, 40, 60, 80, 35, 65. Use the smallest key of the right subtree.

**Solution.** 70 has the children 60 and 80. The smallest key of its right subtree is 80, a leaf. 80 takes the place of 70, and the old leaf is removed. Now 80 has the left child 60 and no right child.
50 has two children. The smallest key of its right subtree is found by 80 → 60: it is **60**. 60 becomes the root, and its old place is taken by its right child 65. Inorder: **20 30 35 40 60 65 80**.
:::

# 4.6 Counting Binary Trees

How many **distinct binary trees** with n nodes are there? For n = 0 and n = 1 there is one tree. For n = 2 there are two, and for n = 3 there are five:

:::fig The five distinct binary trees with three nodes (numbered in preorder)
type: draw
size: 450 78
circle 34 16 6.5 fill=blue
text 34 13.4 "3" center bold size=6.4
line 48.1 34.8 37.9 21.2 navy
circle 52 40 6.5 fill=blue
text 52 37.4 "2" center bold size=6.4
line 66.1 58.8 55.9 45.2 navy
circle 70 64 6.5 fill=blue
text 70 61.4 "1" center bold size=6.4
circle 140 16 6.5 fill=blue
text 140 13.4 "3" center bold size=6.4
line 125.9 34.8 136.1 21.2 navy
circle 122 40 6.5 fill=blue
text 122 37.4 "2" center bold size=6.4
line 152.6 60.4 127.4 43.6 navy
circle 158 64 6.5 fill=blue
text 158 61.4 "1" center bold size=6.4
circle 210 40 6.5 fill=blue
text 210 37.4 "2" center bold size=6.4
circle 246 40 6.5 fill=blue
text 246 37.4 "3" center bold size=6.4
line 224.1 58.8 213.9 45.2 navy
line 231.9 58.8 242.1 45.2 navy
circle 228 64 6.5 fill=blue
text 228 61.4 "1" center bold size=6.4
circle 316 16 6.5 fill=blue
text 316 13.4 "3" center bold size=6.4
line 330.1 34.8 319.9 21.2 navy
circle 334 40 6.5 fill=blue
text 334 37.4 "2" center bold size=6.4
line 303.4 60.4 328.6 43.6 navy
circle 298 64 6.5 fill=blue
text 298 61.4 "1" center bold size=6.4
circle 422 16 6.5 fill=blue
text 422 13.4 "3" center bold size=6.4
line 407.9 34.8 418.1 21.2 navy
circle 404 40 6.5 fill=blue
text 404 37.4 "2" center bold size=6.4
line 389.9 58.8 400.1 45.2 navy
circle 386 64 6.5 fill=blue
text 386 61.4 "1" center bold size=6.4
:::

**Three problems have the same answer:**

1. **Distinct binary trees** with n nodes.
2. **Stack permutations:** the numbers 1, 2, …, n pass through a stack. How many different output orders are possible? If the nodes of a binary tree are numbered in preorder, every tree gives a different inorder sequence, and these sequences are exactly the stack permutations. For n = 3 they are 1 2 3, 1 3 2, 2 1 3, 2 3 1 and 3 2 1. The order 3 1 2 is not possible.
3. **Matrix multiplication:** in how many ways can the product M_{1} \* M_{2} \* … \* M_{n+1} of n + 1 matrices be bracketed? For n = 3 (four matrices) there are five ways.

**The number of distinct binary trees.** Let b_{n} be the number of distinct binary trees with n nodes. One node is the root. If the left subtree has i nodes, the right subtree has n − i − 1 nodes. So

**b_{n} = Σ b_{i} b_{n−i−1}, for i = 0 to n − 1, with b_{0} = 1**

To solve this, let B(x) = Σ b_{i}x^{i} be the **generating function**. The recurrence becomes x B^{2}(x) = B(x) − 1. This is a quadratic equation in B(x). With B(0) = b_{0} = 1 its solution is

$$ B(x) = ⟦frac 1 − (1 − 4x)^{1/2} // 2x⟧

Expanding (1 − 4x)^{1/2} with the binomial theorem and comparing the coefficients of x^{n} gives

$$ b_{n} = ⟦frac 1 // n + 1⟧ · ⟦frac (2n)! // n! n!⟧

This is approximately O(4^{n}/n^{3/2}). These numbers are called the **Catalan numbers**.

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| **b_{n}** | 1 | 1 | 2 | 5 | 14 | 42 | 132 |

:::note Example 6 (number of binary trees)
**Question.** Find the number of distinct binary trees with 4 nodes, (a) with the recurrence and (b) with the formula. How many binary search trees can be made with the keys 1, 2, 3, 4?

**Solution.** (a) b_{4} = b_{0}b_{3} + b_{1}b_{2} + b_{2}b_{1} + b_{3}b_{0} = 5 + 2 + 2 + 5 = **14**.
(b) b_{4} = (1/5) · 8!/(4! 4!) = 70/5 = **14**.
For a given set of distinct keys every shape of a binary tree can be filled in exactly one way to give a BST. So there are also **14** binary search trees.
:::

:::note Common mistakes in this module
- In this book the root has **level 1**. Some books begin with level 0, and then the height differs by one.
- A full binary tree of depth k has 2^{k} − 1 nodes, not 2^{k}.
- In the array representation position 0 is not used. With the root at position 1, the children of i are 2i and 2i + 1.
- Preorder and postorder together do not define a unique binary tree. The inorder sequence is needed.
- In a threaded tree test the field leftThread or rightThread, not NULL: there are no NULL links any more.
- When a node with two children is deleted from a BST, the node that gives its key must also be deleted.
- In the BST the condition holds for **all** the keys of a subtree, not only for the children.
:::

# 4.7 Practice (with answers)

:::panel
1. **A binary tree has 15 nodes of degree 2. How many leaves does it have?** 16.
2. **What is the maximum number of nodes on level 6?** 2^{5} = 32.
3. **Node 13 is in an array representation. Where are its parent and its children?** Parent 6, children 26 and 27.
4. **What is the height of a complete binary tree with 31 and with 32 nodes?** 5 and 6.
5. **Preorder A B D C, inorder D B A C. Write the postorder sequence.** D B C A.
6. **How many NULL links does a binary tree with 50 nodes have?** 51.
7. **Which traversal of a BST gives the sorted order?** Inorder.
8. **The keys 10, 5, 20, 15, 25 are inserted into a BST. Where is 15?** It is the left child of 20.
9. **What is the inorder successor of a node whose rightThread is TRUE?** The node to which rightChild points.
10. **How many distinct binary trees have 5 nodes?** 42.
:::

# Quick Revision

:::panel
- Tree: root + disjoint subtrees. Degree, leaf, parent, sibling, level (root = 1), height.
- Binary tree: may be empty, at most two children, left and right are different.
- Level i: at most 2^{i−1} nodes. Depth k: at most 2^{k} − 1 nodes. n_{0} = n_{2} + 1.
- Array: parent ⌊i/2⌋, left child 2i, right child 2i + 1. Good for complete trees.
- Linked: leftChild, data, rightChild; n + 1 NULL links.
- Inorder L V R, preorder V L R, postorder L R V, level order with a queue.
- Inorder + preorder (or postorder) gives a unique tree.
- Threads: left NULL link → inorder predecessor; right NULL link → inorder successor; a header node.
- BST: left smaller, right larger. Search, insertion and deletion are O(h).
- Deletion: leaf, one child, two children (largest on the left or smallest on the right).
- b_{n} = Σ b_{i}b_{n−i−1} = (1/(n + 1)) · (2n)!/(n! n!): 1, 1, 2, 5, 14, 42.
:::

# 4.8 Important Exam Questions

:::panel
1. Define a tree. Explain the terms degree, leaf, siblings, ancestors, level and height with an example.
2. Define a binary tree. Explain skewed, full and complete binary trees.
3. Prove that the maximum number of nodes on level i is 2^{i−1} and in a tree of depth k is 2^{k} − 1.
4. Prove that n_{0} = n_{2} + 1 for any nonempty binary tree.
5. Explain the array and the linked representation of binary trees with examples.
6. Write recursive C functions for inorder, preorder and postorder traversals, and trace them for a given tree.
7. Write the iterative inorder traversal and the level-order traversal.
8. Construct a binary tree from the given preorder and inorder sequences.
9. What is a threaded binary tree? Explain the inorder traversal of a threaded binary tree with a C function.
10. Define a binary search tree. Write C functions for search and insertion.
11. Explain the deletion of a node from a binary search tree with examples for all the cases.
12. Explain the counting of binary trees: distinct binary trees, stack permutations and matrix multiplication.
:::
