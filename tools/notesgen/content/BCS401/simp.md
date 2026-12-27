---
code: BCS401
subject: Analysis & Design of Algorithms
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the algorithm, a traced example and the analysis. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise each algorithm on other inputs and read the full notes as well.
---

# Module 1: Introduction, Algorithm Efficiency and Brute Force

## Algorithm Design and Analysis Process :: What is an algorithm? With a neat diagram explain the algorithm design and analysis process. [10 marks]

An **algorithm** is a sequence of unambiguous instructions for solving a problem, that is, for obtaining the required output for any legitimate input in a finite amount of time.

@1 sec 1.2

## Worst, Best and Average Case Efficiency :: Explain the worst-case, best-case and average-case efficiencies of an algorithm, with sequential search as the example. [10 marks]

@1 sec 1.3.4

## Asymptotic Notations :: Explain the asymptotic notations O, Ω and Θ with neat graphs and examples. [10 marks]

@1 sec 1.4
@1 sec 1.4.1
@1 sec 1.4.2
@1 sec 1.4.3

## Sum Property and Comparing Orders of Growth :: If t_{1}(n) ∈ O(g_{1}(n)) and t_{2}(n) ∈ O(g_{2}(n)), prove that t_{1}(n) + t_{2}(n) ∈ O(max{g_{1}(n), g_{2}(n)}). Explain how limits are used to compare orders of growth. [10 marks]

@1 sec 1.4.4

**Comparing orders of growth with limits**

@1 sec 1.4.5

## Analysis of Non-recursive Algorithms :: Give the general plan for analysing the time efficiency of non-recursive algorithms. Apply it to the element uniqueness problem and to matrix multiplication. [10 marks]

**General plan of the analysis**

@1 from 1. Decide on a parameter for the **input's size**. .. **Useful

**Element uniqueness problem**

@1 ex 7

**Matrix multiplication**

@1 ex 8

## Analysis of Recursive Algorithms :: Give the general plan for analysing the time efficiency of recursive algorithms. Set up and solve the recurrence relation for the Tower of Hanoi. [10 marks]

**General plan of the analysis**

1. Decide on a parameter for the **input's size**.
2. Identify the algorithm's **basic operation**.
3. Check whether the number of times it is executed can vary on different inputs of the same size. If it can, study the worst, average and best cases separately.
4. Set up a **recurrence relation**, with an initial condition, for the number of times the basic operation is executed.
5. **Solve the recurrence**, or at least find the order of growth of its solution. The usual method is backward substitution.

**Tower of Hanoi**

@1 ex 11

@1 fig Recursion tree

## Selection Sort and Bubble Sort :: Write the selection sort and bubble sort algorithms. Trace both for 89, 45, 68, 90, 29, 34, 17 and derive their time efficiencies. [10 marks]

**Selection sort**

@1 sec 1.7.1

**Bubble sort**

@1 sec 1.7.2

# Module 2: Exhaustive Search, Decrease-and-Conquer, Divide-and-Conquer

## Exhaustive Search :: What is exhaustive search? Solve the travelling salesman problem for the graph shown, and the knapsack problem, by exhaustive search. [10 marks]

@2 sec 2.1
@2 sec 2.1.1
@2 sec 2.1.2

@sub the graph above, => the graph shown,
@sub Backtracking and branch-and-bound (Module 5) can => Backtracking and branch-and-bound can
@sub exist (Module 4) => exist

## Insertion Sort :: Write the insertion sort algorithm. Trace it for 89, 45, 68, 90, 29, 34, 17 and derive its best-case, worst-case and average-case efficiencies. [10 marks]

@2 sec 2.2.1

## Topological Sorting :: What is topological sorting? Explain the DFS-based method and the source-removal method with an example. [10 marks]

@2 sec 2.2.2

@no 6
@sub the course digraph above, => the course digraph shown,

## Merge Sort :: Write the merge sort algorithm. Sort 8, 3, 2, 9, 7, 1, 5, 4 with it and derive its time efficiency. [10 marks]

@2 sec 2.4

## Quick Sort :: Write the quicksort algorithm. Sort 5, 3, 1, 9, 8, 2, 4, 7 with it and derive its best-case and worst-case efficiencies. [10 marks]

@2 sec 2.5

@no 10

## Multiplication of Large Integers :: Explain the divide-and-conquer method of multiplying two large integers. Apply it to 2101 × 1130 and derive its efficiency. [8 marks]

@2 sec 2.7

## Strassen's Matrix Multiplication :: Explain Strassen's matrix multiplication and apply it to A = [1 2; 3 4] and B = [5 6; 7 8]. Derive its time efficiency. [8 marks]

@2 sec 2.8

@no 16

# Module 3: Transform-and-Conquer and Space-Time Trade-offs

## AVL Trees and Rotations :: Define an AVL tree and the balance factor. Explain the four types of rotation with neat diagrams. [10 marks]

@3 sec 3.3
@3 sec 3.3.1

@no 1
@no 2

@drop :::fig AVL tree construction

## Construction of an AVL Tree :: Construct an AVL tree for the list 5, 6, 8, 3, 2, 4, 7 by successive insertions, showing the rotation at each step. What is the efficiency of AVL trees? [10 marks]

@3 ex 1

@3 fig AVL tree construction

**Efficiency of AVL trees**

@3 sec 3.3.2

## 2-3 Trees :: Define a 2-3 tree. Construct a 2-3 tree for 9, 5, 8, 3, 2, 4, 7 and derive the bounds on its height. [10 marks]

@3 sec 3.4

@no 4

## Bottom-Up Heap Construction :: Define a heap and list its properties. Write the bottom-up heap construction algorithm and apply it to 2, 9, 7, 6, 5, 8. [10 marks]

@3 sec 3.5
@3 sec 3.5.1
@3 sec 3.5.2

## Heapsort :: Explain heapsort. Sort 2, 9, 7, 6, 5, 8 by heapsort and derive its time efficiency. [10 marks]

@3 sec 3.6

@no 8
@sub 9 6 8 2 5 7 (Example 5) => 9 6 8 2 5 7

## Comparison Counting Sort :: Write the comparison counting sort algorithm. Apply it to 62, 31, 84, 96, 19, 47 and give its efficiency. [7 marks]

@3 sec 3.8.1

## Horspool's Algorithm :: Explain Horspool's algorithm and the construction of its shift table. Search for the pattern BARBER in the text JIM_SAW_ME_IN_A_BARBERSHOP. [10 marks]

@3 sec 3.9

@no 12

# Module 4: Dynamic Programming and the Greedy Method

## Knapsack Problem by Dynamic Programming :: Give the recurrence for the 0/1 knapsack problem. Solve by dynamic programming the instance with capacity W = 5, weights 2, 1, 3, 2 and values 12, 10, 20, 15. [10 marks]

@4 sec 4.3.1

@no 5

## Warshall's Algorithm :: Explain Warshall's algorithm for the transitive closure of a digraph. Apply it to the digraph shown on the left. [8 marks]

@4 fig Digraphs for Warshall

@4 sec 4.4.1

@sub (left digraph above) => (the left digraph)

## Floyd's Algorithm :: Explain Floyd's algorithm for the all-pairs shortest-paths problem. Apply it to the digraph shown on the right. [8 marks]

@4 fig Digraphs for Warshall

@4 sec 4.4.2

@sub (right digraph above) => (the right digraph)

## Prim's Algorithm :: What is a minimum spanning tree? Write Prim's algorithm and find the minimum spanning tree of the graph shown. [10 marks]

@4 sec 4.5.1

@4 sec 4.6

@sub the graph above, starting => the graph shown, starting

## Kruskal's Algorithm :: Write Kruskal's algorithm and find the minimum spanning tree of the graph shown. How are cycles detected? [10 marks]

@4 fig Weighted graph and its

@4 sec 4.7

## Dijkstra's Algorithm :: Write Dijkstra's algorithm for single-source shortest paths. Find the shortest paths from the vertex a in the graph shown. [10 marks]

@4 sec 4.8

## Huffman Trees and Codes :: Explain Huffman's algorithm. Construct the Huffman code for A 0.35, B 0.1, C 0.2, D 0.2 and _ 0.15. Encode DAD, decode 10011011011101 and find the compression ratio. [10 marks]

@4 sec 4.9

@no 13

@drop Huffman's encoding is **optimal**

# Module 5: Limitations of Algorithmic Power and Coping with Them

## Decision Trees for Sorting :: What is a decision tree? Draw the decision tree for sorting three elements by insertion sort and derive the lower bound for comparison-based sorting. [8 marks]

@5 sec 5.2
@5 sec 5.2.1

@sub Use the tree above => Use the decision tree

## P, NP and NP-Complete Problems :: Define the classes P and NP, and NP-complete problems, with examples. Explain the relation between them. [10 marks]

An algorithm solves a problem in **polynomial time** if its worst-case time efficiency belongs to O(p(n)), where p(n) is a polynomial of the input size n. A **decision problem** is a problem with a yes/no answer.

**Class P**

@5 sec 5.3.1

**Class NP**

@5 sec 5.3.2

**NP-complete problems**

@5 sec 5.3.3

@no 4
@no 5
@drop **Undecidable problems:**
@drop **The first NP-complete
@drop **How to show
@drop 1. Show that it is in
@drop 2. Show that a **known
@drop | Problem in P
@sub listed above. => such as the Hamiltonian circuit, travelling salesman and knapsack problems.
@sub every one of the hard problems above could => every one of these hard problems could

## Backtracking: the N-Queens Problem :: Explain backtracking. Draw the state-space tree of the 4-queens problem and find a solution. [10 marks]

@5 sec 5.5
@5 sec 5.5.1

## Subset-Sum Problem :: Explain the subset-sum problem. Apply backtracking to A = {3, 5, 6, 7} and d = 15 and draw the state-space tree. [8 marks]

@5 sec 5.5.2

## Backtracking and Branch-and-Bound :: Explain the branch-and-bound method. How does it differ from backtracking? [6 marks]

@5 sec 5.6

@5 table | Point | Backtracking

## Knapsack Problem by Branch-and-Bound :: Solve by branch-and-bound the knapsack instance with W = 10, weights 4, 7, 5, 3 and values 40, 42, 25, 12. Draw the state-space tree. [10 marks]

@5 sec 5.6.1

@drop | Point | Backtracking

## Approximation Algorithms for the Knapsack Problem :: Define accuracy ratio and performance ratio. Explain the greedy approximation algorithms for the discrete and the continuous knapsack problem. [10 marks]

@5 sec 5.7
@5 sec 5.7.1

@sub which Example 8 shows to be **optimal** => which is also the **optimal** value
