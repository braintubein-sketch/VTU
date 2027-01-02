---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with diagrams, C programs and solved examples. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Introduction, Arrays, Structures and Sparse Matrices

## Data structures and their classification :: What is a data structure? Explain the classification of data structures with examples. [8 marks]

@1 sec 1.1

**Classification**

@1 sec 1.1.1

## Operations on data structures and the ADT :: Explain the operations on data structures. What is an abstract data type? [5 marks]

@1 sec 1.1.2

## Pointers :: What is a pointer? Explain the pointer operators, the null pointer and the operations on pointers with a program. [8 marks]

@1 sec 1.2

## Dynamic memory allocation :: Explain the functions malloc, calloc, realloc and free with examples. [9 marks]

@1 sec 1.3

## Arrays as an abstract data type :: Define an array as an abstract data type. How is an array stored in memory and passed to a function? [8 marks]

@1 sec 1.4

**Example**

@1 ex 1

@no 1

## Dynamically allocated arrays :: Explain dynamically allocated one-dimensional and two-dimensional arrays with C code. [9 marks]

**One-dimensional arrays**

@1 sec 1.5.1

**Two-dimensional arrays**

@1 sec 1.5.2

## Structures :: What is a structure? Explain typedef, nested structures and the comparison of structures with a C program. [8 marks]

@1 sec 1.6.1

## Unions :: What is a union? Differentiate between a structure and a union. [6 marks]

@1 sec 1.6.2

## Padding and self-referential structures :: Explain the internal implementation of structures. What is a self-referential structure? [7 marks]

@1 sec 1.6.3

**Example**

@1 ex 2

**Self-referential structures**

@1 sec 1.6.4

@no 2

## Representation of polynomials :: Explain the two representations of a polynomial in C. [7 marks]

@1 sec 1.7

**First representation**

@1 sec 1.7.1

**Second representation**

@1 sec 1.7.2

## Addition of polynomials :: Write a C function to add two polynomials, and trace it for an example. [9 marks]

@1 from The two lists are scanned .. 5.

@1 func attach padd

@1 from **Analysis.** Let m and n .. **Analysis.** Let m and 

**Example**

@1 ex 4

## Sparse matrix representation :: What is a sparse matrix? Explain its representation by triples with an example. [7 marks]

@1 sec 1.8

@1 sec 1.8.1

**When is the triple form better?**

@1 ex 3

## Transpose of a sparse matrix :: Write a C function to transpose a sparse matrix. What is its time? [6 marks]

@1 sec 1.8.2

## Fast transpose :: Write the fastTranspose function and explain it with an example. [9 marks]

@1 sec 1.8.3

@sub For the matrix A above => For a matrix A with 5 rows, 6 columns and the nonzero elements (0,2,9), (0,5,4), (1,1,7), (2,0,5), (2,3,3), (3,1,6), (3,4,8), (4,2,2)

@no 3

@no 4

@drop :::note Common mistakes

# Module 2: Stacks and Queues

## Stack and its ADT :: Define a stack. Explain the stack operations as an abstract data type, with a diagram. [7 marks]

@2 sec 2.1

## System stack :: Explain how the system uses a stack for function calls. [5 marks]

@2 sec 2.1.1

## Array representation of a stack :: Write a C program for the push, pop and display operations of a stack with an array. [9 marks]

@2 sec 2.2

**Example**

@2 ex 1

@no 1

@no 2

## Stacks using dynamic arrays :: Explain the implementation of a stack with a dynamic array. Analyse the time of array doubling. [8 marks]

@2 sec 2.3

## Possible output orders of a stack :: The numbers 1, 2, 3 pass through a stack. Which output orders are possible? [4 marks]

@2 ex 2 skip 1

## Polish notation :: What are infix, prefix and postfix expressions? Explain the conversion by hand with examples. [7 marks]

@2 sec 2.4.1

**Example**

@2 ex 3

@no 3

## Precedence and associativity :: Explain the precedence and the associativity of the operators in C. [5 marks]

@2 sec 2.4

## Infix to postfix conversion :: Explain the conversion of an infix expression into postfix with a stack, and trace it for an example. [9 marks]

@2 sec 2.5

@noprog -

@drop **Analysis.** Every symbol

**Example**

@2 ex 4

**A longer expression**

@2 ex 5

@sub , as found by hand => 

@no 4

@no 5

## C program: infix to postfix :: Write a C program to convert an infix expression into a postfix expression. [9 marks]

@2 from The left bracket behaves in two .. The left bracket behaves in tw

@2 table | Operator | ( |

@2 prog postfix

@2 from **Analysis.** Every symbol .. **Analysis.** Every symbo

## Evaluation of a postfix expression :: Explain the evaluation of a postfix expression with a stack. Write the C function and trace it for an example. [9 marks]

@2 sec 2.6

@noprog -

@2 func push@2.6 pop@2.6 eval

**Example**

@2 ex 6

**Another example**

@2 ex 7

@no 6

@no 7

## Queue and its ADT :: Define a queue. Explain the queue operations as an abstract data type, with a diagram. [7 marks]

@2 sec 2.7

## Array representation of a queue :: Write C functions for the insertion and deletion of an element in a queue. [8 marks]

@2 sec 2.7.1

## Drawback of the simple queue :: What is the drawback of a simple queue? How is it overcome? [5 marks]

@2 sec 2.7.2

**Example**

@2 ex 8

@no 8

## Stack and queue compared :: Differentiate between a stack and a queue. [5 marks]

@2 sec 2.7.3

@drop :::note Common mistakes

# Module 3: Circular Queues and Linked Lists

## Circular queue :: What is a circular queue? Explain the conditions for an empty and a full queue. Write a C program for insertion and deletion. [10 marks]

@3 sec 3.1

**Example**

@3 ex 1

@no 1

## Circular queue with a dynamic array :: Explain a circular queue using a dynamic array. How is the array doubled? [9 marks]

@3 sec 3.2

## Multiple stacks in one array :: Explain how multiple stacks are stored in one array. Write the push and pop functions for the i-th stack. [9 marks]

@3 sec 3.3

**Example**

@3 ex 2

@no 2

## Linked lists and chains :: What is a linked list? Explain the insertion and the deletion of a node with diagrams. Compare it with an array. [9 marks]

@3 sec 3.4

## Chains in C :: Write C functions to insert, delete, search and print the nodes of a singly linked list. [10 marks]

@3 sec 3.5

## Linked stacks :: Explain the linked representation of stacks with C functions for push and pop. [7 marks]

@3 from When several stacks or queues .. When several stacks or queue

@3 fig A linked stack

@3 from - **Linked stack:** .. - **Linked stack:*

```
typedef struct node *pointer;
struct node { int data; pointer link; };
pointer top[MAX_STACKS];          /* all NULL: empty stacks */
```

@3 func getNode push@3.6 pop@3.6

The stack i is empty if top[i] is NULL. It is full only if the memory is used up. Both functions take O(1) time.

## Linked queues :: Explain the linked representation of a queue with C functions for insertion and deletion. [7 marks]

@3 from - **Linked queue:** .. - **Linked queue:*

@3 fig A linked stack

```
typedef struct node *pointer;
struct node { int data; pointer link; };
pointer front = NULL, rear = NULL;       /* an empty queue */
```

@3 func getNode addq@3.6 deleteq@3.6

The queue is empty if front is NULL. When the last node is deleted, front becomes NULL, so the next addq begins a new list. Both functions take O(1) time.

## Inverting and concatenating chains :: Write C functions to invert a chain and to concatenate two chains. [8 marks]

@3 sec 3.7.1

@noprog -

@3 func invert concatenate

## Circularly linked lists :: What is a circularly linked list? Write functions to insert a node at the front and to find the length. [8 marks]

@3 sec 3.7.2

## Linked representation of a sparse matrix :: Explain the linked representation of a sparse matrix with the node structures and an example. [9 marks]

@3 sec 3.8

@sub In module 1 a sparse matrix was stored as => A sparse matrix can be stored as

## Doubly linked lists :: What is a doubly linked list? Write functions for the insertion and the deletion of a node. [10 marks]

@3 sec 3.9

@noprog -

@drop | Point | Singly linked list

@3 func dinsert ddelete

**Example**

@3 ex 3

@no 3

@drop :::note Common mistakes

## Singly and doubly linked lists compared :: Differentiate between singly and doubly linked lists. [5 marks]

@3 table | Point | Singly linked list

**Structure of the nodes**

```
struct listNode {                 /* singly linked */
    int data;
    listPointer link;
};

struct node {                     /* doubly linked */
    nodePointer llink;
    int data;
    nodePointer rlink;
};
```

A doubly linked list is better when the list is walked in both directions, or when a node is deleted whose address is known. A singly linked list is enough for stacks and queues, and it needs less memory.

## C program: doubly linked list :: Write a C program that creates a doubly linked list with a header node and displays it in both directions. [9 marks]

The header node has no data. In an empty list both its links point to itself. A node is inserted to the right of a given node, so dinsert(header, p) inserts p at the front, and dinsert(header->llink, p) inserts it at the end.

@3 prog dinsert

# Module 4: Trees and Binary Search Trees

## Tree terminology :: Define a tree. Explain degree, leaf, parent, siblings, ancestors, level and height with an example. [8 marks]

@4 sec 4.1

## Binary trees :: Define a binary tree. Explain skewed, full and complete binary trees. How does a binary tree differ from a tree? [7 marks]

@4 sec 4.2

## Maximum number of nodes :: Prove that the maximum number of nodes on level i is 2^{i−1}, and in a binary tree of depth k it is 2^{k} − 1. [6 marks]

@4 from **Property 1 (maximum .. (2) The number of nodes of the tree

## Relation between leaves and nodes of degree 2 :: Prove that n_{0} = n_{2} + 1 for any nonempty binary tree. [6 marks]

@4 from **Property 2 (leaves .. Subtracting (2) from (1)

**Example**

@4 ex 1

## Array representation :: Explain the array representation of a binary tree with an example. What are its advantages and disadvantages? [8 marks]

@4 sec 4.2.2

## Linked representation :: Explain the linked representation of a binary tree. Compare it with the array representation. [7 marks]

@4 sec 4.2.3

## Tree traversals :: Explain the inorder, preorder and postorder traversals with recursive C functions and an example. [10 marks]

@4 sec 4.3

@noprog -

@drop **Level-order traversal**

@drop - Level order:

@drop :::fig Binary tree for the

@4 func inorder preorder postorder

@no 2

## Iterative inorder and level-order traversal :: Write C functions for the iterative inorder traversal and for the level-order traversal. [8 marks]

@4 func iterInorder

@4 from **Level-order traversal** .. **Level-order traversal*

@4 func levelOrder

**Trace for the tree of the expression A / B \* C \* D + E**

@4 fig Binary tree of the expression

- Inorder: A / B \* C \* D + E

@4 from - Level order: .. - Level order

## Traversals of a given tree :: Write the inorder, preorder, postorder and level-order traversals of the given tree. [6 marks]

@4 fig Binary tree for the

@4 ex 2 skip 1

## Constructing a tree from two traversals :: Construct the binary tree with preorder A B C D E F G H I and inorder B C A E D G H F I. [8 marks]

@4 sec 4.3.1

@drop :::fig The binary tree that

**Solution of the problem**

@4 ex 3 skip 1

@4 fig The binary tree that

@no 3

## Copying and testing of binary trees :: Write a C function to test whether two binary trees are equal. How is a tree copied? [5 marks]

@4 sec 4.3.2

## Threaded binary trees :: What is a threaded binary tree? Write the functions for its inorder traversal. [9 marks]

@4 sec 4.4

@noprog -

@4 func insucc tinorder

## Insertion into a threaded binary tree :: Write a C function to insert a node as the right child of a node in a threaded binary tree. [6 marks]

The new node r gets the right link of s, and its left link is a thread to s. Then r becomes the right child of s. If s had a right subtree before, the inorder successor of r had a thread to s. This thread must now lead to r.

@4 func insertRight

The time is O(1) if s had no right child. Otherwise the successor must be found, which needs at most O(height) steps.

## Binary search tree: definition and search :: Define a binary search tree. Write the recursive and the iterative search functions. [8 marks]

@4 sec 4.5

**Searching**

@4 sec 4.5.1

## Insertion into a binary search tree :: Explain the insertion into a binary search tree. Build the tree for the keys 50, 30, 70, 20, 40, 60, 80, 35, 65. [8 marks]

@4 sec 4.5.2

@4 func insert

**Example**

@4 ex 4 skip 1

@4 fig A binary search tree

@sub The tree is shown in the figure of this section. => The tree is shown in the figure.

@no 4

## Deletion from a binary search tree :: Explain the three cases of deletion from a binary search tree with examples. Write the C function. [10 marks]

@4 from There are three cases for the node p .. 3. **p has two

@4 fig A binary search tree with

@4 fig Deletion from

@4 func delete

**Example**

@4 ex 5

## Height of a binary search tree :: How does the height of a binary search tree depend on the order of the insertions? [4 marks]

@4 sec 4.5.4

The keys 1, 2, 3, 4, 5, 6, 7 in this order give a right-skewed tree of height 7. The same keys in the order 4, 2, 6, 1, 3, 5, 7 give a full tree of height 3. So a search needs at most 7 comparisons in the first tree and only 3 in the second one.

@no 5

## Counting binary trees :: Explain the counting of distinct binary trees. Derive the recurrence and the formula. [9 marks]

@4 sec 4.6

**Example**

@4 ex 6

@no 6

@drop :::note Common mistakes

# Module 5: Graphs, Hashing and Priority Queues

## Graph terminology :: Define a graph. Explain the terms used for graphs with examples. [9 marks]

@5 sec 5.1

## Graph representations :: Explain the adjacency matrix, the adjacency lists and the adjacency multilists of a graph with an example. [10 marks]

**Adjacency matrix**

@5 sec 5.2.1

**Adjacency lists**

@5 sec 5.2.2

**Adjacency multilists and weighted edges**

@5 sec 5.2.3

## Depth first search :: Explain depth first search. Write the C function and trace it for a graph. [7 marks]

@5 sec 5.3.1

@5 func dfs

**Example:** for the graph G in the figure, DFS from vertex 0 gives **0 1 4 2 5 6 3**.

@5 fig The graph G and

With adjacency lists the time is O(n + e), and with an adjacency matrix it is O(n^{2}).

## Breadth first search :: Explain breadth first search. Write the C function and trace it for a graph. [7 marks]

@5 from 1. Visit the start vertex v and put .. 3. Repeat step 2

@5 func bfs

**Example:** for the graph G in the figure, BFS from vertex 0 gives **0 1 2 3 4 5 6**.

@5 fig The graph G and

With adjacency lists the time is O(n + e), and with an adjacency matrix it is O(n^{2}).

## DFS and BFS compared :: Differentiate between depth first search and breadth first search. [5 marks]

@5 table | Point | DFS

**Example**

@5 ex 1

@5 fig The graph G and

## Connected components and spanning trees :: Explain connected components and spanning trees, with depth first and breadth first spanning trees. [8 marks]

**Connected components**

@5 sec 5.3.3

@sub , as in the function connected of the program => 

@5 func connected

**Spanning trees**

@5 sec 5.3.4

@5 fig Spanning trees of G

## Biconnected components :: What are articulation points and biconnected components? Explain how they are found. [9 marks]

@5 sec 5.3.5

@noprog -

@5 func dfnlow

**Values for the graph in the figure**

| Vertex | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| **dfn** | 1 | 2 | 3 | 4 | 5 | 6 |
| **low** | 1 | 1 | 1 | 4 | 4 | 4 |

## Hash tables :: What is hashing? Define home bucket, loading density, synonyms, collision and overflow. [7 marks]

@5 sec 5.4

**Hash tables**

@5 sec 5.5.1

## Hash functions :: Explain the hash functions division, mid-square, folding and digit analysis with examples. [9 marks]

@5 sec 5.5.2

**Example**

@5 ex 2

@no 2

## Linear probing :: Explain linear probing. Insert 25, 42, 96, 101, 102, 162, 197 into a table with 11 buckets, with h(k) = k % 11. [9 marks]

@5 from **Linear probing (linear .. **To insert:**

@5 ex 3 skip 1

@5 fig Hash table after

@5 func insert search

@5 from **Disadvantage of linear .. **Disadvantage of linea

## Quadratic probing, rehashing and random probing :: Explain quadratic probing, rehashing and random probing. [5 marks]

In open addressing another bucket of the table is searched when the home bucket is full. Linear probing makes long clusters of full buckets. The next three methods reduce this clustering.

@5 from **Quadratic probing.** .. **Random probing.**

**Example:** b = 11 and h(k) = k % 11. If bucket 3 is full, quadratic probing examines 3, then 3 + 1 = 4 and 3 − 1 = 2, then 3 + 4 = 7 and (3 − 4) % 11 = 10, and so on.

## Chaining :: Explain chaining for overflow handling with an example. Compare it with the open addressing methods. [8 marks]

@5 sec 5.5.4

@sub For the keys of the example => For the keys 25, 42, 96, 101, 102, 162, 197 with h(k) = k % 11

@sub Hash chains for the same keys => Hash chains for the keys

**Expected number of comparisons**

@5 sec 5.5.5

## Dynamic hashing using directories :: What is dynamic hashing? Explain dynamic hashing using directories with an example. [9 marks]

@5 sec 5.6

**Using directories**

@5 sec 5.6.1

## Directoryless dynamic hashing :: Explain directoryless dynamic hashing with an example. Compare static and dynamic hashing. [9 marks]

@5 sec 5.6.2

@drop | Point | Static hashing

**Example**

@5 ex 4

**Static and dynamic hashing**

@5 table | Point | Static hashing

@no 4

## Single-ended and double-ended priority queues :: What is a priority queue? Explain single-ended and double-ended priority queues. [8 marks]

@5 sec 5.7

**Single-ended priority queues**

@5 sec 5.7.1

**Double-ended priority queues**

@5 sec 5.7.2

## Leftist trees :: Define a leftist tree. State and prove its properties. [8 marks]

@5 sec 5.8

@5 sec 5.8.1

## Operations on leftist trees :: Explain insertion, deletion and melding of min leftist trees. Meld the two given trees. [10 marks]

@5 sec 5.8.2

@noprog -

**Example**

@drop :::fig Melding two

@5 ex 5

@5 fig Melding two

**C functions**

@5 func s meld insert@5.8.2 deleteMin

@no 5
