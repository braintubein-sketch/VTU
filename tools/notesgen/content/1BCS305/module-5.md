---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 5
title: Graphs, Hashing and Priority Queues
syllabus: Graphs: The Graph Abstract Data Types, Elementary Graph Operations. Hashing: Introduction, Static Hashing, Dynamic Hashing. Priority Queues: Single and double ended Priority Queues, Leftist Trees. (Textbook: E. Horowitz, S. Sahni and S. Anderson-Freed, Fundamentals of Data Structures in C, 2nd edition, sections 6.1, 6.2, 8.1 to 8.3, 9.1, 9.2) 
---

# 5.1 The Graph Abstract Data Type

A **graph** shows connections between things: cities and roads, computers and cables, people and friendships. The first known use was by Euler in 1736, who proved that nobody can walk over each of the seven bridges of Königsberg exactly once and come back to the start.

**Definition.** A **graph G** consists of two sets V and E. **V** is a finite, nonempty set of **vertices**. **E** is a set of pairs of vertices, called **edges**. We write G = (V, E).

- In an **undirected graph** the pair of vertices of an edge is unordered: (u, v) and (v, u) are the same edge.
- In a **directed graph (digraph)** each edge is an ordered pair <u, v>. u is the **tail** and v is the **head**. <u, v> and <v, u> are two different edges.

:::fig Three sample graphs
type: draw
size: 450 112
line 68.1 90.2 41.9 67.8 navy
line 81.9 90.2 108.1 67.8 navy
line 75 87 75 39 navy
line 44 62 106 62 navy
line 42 56.4 68 35.6 navy
line 108 56.4 82 35.6 navy
circle 75 96 9 fill=blue
text 75 93.4 "0" center bold size=8
circle 35 62 9 fill=blue
text 35 59.4 "1" center bold size=8
circle 115 62 9 fill=blue
text 115 59.4 "2" center bold size=8
circle 75 30 9 fill=blue
text 75 27.4 "3" center bold size=8
text 75 5.4 "G1 (complete)" center bold size=7.2
line 213.8 89.4 196.2 70.6 navy
line 226.2 89.4 243.8 70.6 navy
line 185.6 56.2 176.4 39.8 navy
line 194.4 56.2 203.6 39.8 navy
circle 220 96 9 fill=blue
text 220 93.4 "0" center bold size=8
circle 190 64 9 fill=blue
text 190 61.4 "1" center bold size=8
circle 250 64 9 fill=blue
text 250 61.4 "2" center bold size=8
circle 172 32 9 fill=blue
text 172 29.4 "3" center bold size=8
circle 208 32 9 fill=blue
text 208 29.4 "4" center bold size=8
text 220 5.4 "G2 (a tree)" center bold size=7.2
circle 365 96 9 fill=blue
text 365 93.4 "0" center bold size=8
circle 365 62 9 fill=blue
text 365 59.4 "1" center bold size=8
circle 365 28 9 fill=blue
text 365 25.4 "2" center bold size=8
arrow 361 87.5 361 70.5 navy
arrow 369 70.5 369 87.5 navy
arrow 365 53 365 37.5 navy
text 412 59.4 "G3" center bold size=7.2
text 365 5.4 "(directed)" center bold size=7.2
:::

In the figure V(G1) = {0, 1, 2, 3} and E(G1) = {(0,1), (0,2), (0,3), (1,2), (1,3), (2,3)}. For the digraph, V(G3) = {0, 1, 2} and E(G3) = {<0,1>, <1,0>, <1,2>}.

**Restrictions:** a graph has no edge from a vertex to itself (**self edge**), and the same edge is not repeated. A graph with repeated edges is a **multigraph**.

| Term | Meaning |
|---|---|
| **Complete graph** | Has the maximum number of edges: n(n − 1)/2 in an undirected graph, n(n − 1) in a directed graph |
| **Adjacent, incident** | If (u, v) is an edge, u and v are adjacent, and the edge is incident on u and v |
| **Subgraph** | A graph whose vertices and edges all belong to G |
| **Path** | A sequence of vertices u, i_{1}, i_{2}, …, v in which neighbours are joined by edges. Its **length** is the number of edges. |
| **Simple path** | All vertices, except perhaps the first and the last, are distinct |
| **Cycle** | A simple path whose first and last vertices are the same |
| **Connected graph** | There is a path between every pair of vertices |
| **Connected component** | A maximal connected subgraph |
| **Strongly connected digraph** | For every pair u, v there is a path from u to v **and** from v to u |
| **Tree** | A connected graph without cycles |
| **Degree of a vertex** | Number of edges incident on it. In a digraph: **in-degree** (edges that enter) and **out-degree** (edges that leave) |

If d_{i} is the degree of vertex i in an undirected graph with n vertices and e edges, then **e = (Σ d_{i})/2**, because every edge is counted at both of its ends.

**Operations of the ADT:** Create( ), InsertVertex(g, v), InsertEdge(g, v1, v2), DeleteVertex(g, v), DeleteEdge(g, v1, v2), IsEmpty(g), Adjacent(g, v).

# 5.2 Graph Representations

## 5.2.1 Adjacency matrix

For a graph with n vertices this is a two-dimensional n × n array **adj_mat**. adj_mat[i][j] = 1 if the edge (i, j) (or <i, j> in a digraph) is in the graph, otherwise 0.

For the graph G of the next figure:

$$ ⟦0 & 1 & 1 & 1 & 0 & 0 & 0; 1 & 0 & 0 & 0 & 1 & 0 & 0; 1 & 0 & 0 & 0 & 1 & 1 & 0; 1 & 0 & 0 & 0 & 0 & 0 & 1; 0 & 1 & 1 & 0 & 0 & 0 & 0; 0 & 0 & 1 & 0 & 0 & 0 & 1; 0 & 0 & 0 & 1 & 0 & 1 & 0⟧

- The matrix of an undirected graph is **symmetric**, so the upper or lower triangle is enough.
- The degree of vertex i is the **sum of row i**. In a digraph the row sum is the out-degree, and the column sum is the in-degree.
- The memory is **n^{2} bits**. Questions such as "how many edges are there?" need O(n^{2}) time, even if the graph has few edges.

## 5.2.2 Adjacency lists

The n rows of the matrix are replaced by **n chains**, one for each vertex. The nodes in chain i are the vertices that are adjacent to vertex i.

:::fig The graph G and its adjacency lists
type: draw
size: 450 130
line 82 108 38 86 navy
line 90 103 90 91 navy
line 98 108 142 86 navy
line 33.9 73.9 46.1 48.1 navy
line 83.8 75.5 56.2 46.5 navy
line 93.9 73.9 106.1 48.1 navy
line 152.1 73.2 157.9 48.8 navy
line 119 40 151 40 navy
circle 90 112 9 fill=blue
text 90 109.4 "0" center bold size=8
circle 30 82 9 fill=blue
text 30 79.4 "1" center bold size=8
circle 90 82 9 fill=blue
text 90 79.4 "2" center bold size=8
circle 150 82 9 fill=blue
text 150 79.4 "3" center bold size=8
circle 50 40 9 fill=blue
text 50 37.4 "4" center bold size=8
circle 110 40 9 fill=blue
text 110 37.4 "5" center bold size=8
circle 160 40 9 fill=blue
text 160 37.4 "6" center bold size=8
text 95 11.4 "graph G" center bold size=7.2
text 212 115.4 "[0]" right size=6.8
poly 217 110.5 231 110.5 231 125.5 217 125.5 thin fill=cream
circle 224 118 1.7 navy
circle 224 118 1 navy
circle 224 118 0.3 navy
poly 254 111.5 270 111.5 270 124.5 254 124.5 thin fill=blue
text 262 115.4 "1" center bold size=7.2
poly 270 111.5 280 111.5 280 124.5 270 124.5 thin fill=white
arrow 224 118 254 118 navy
poly 298 111.5 314 111.5 314 124.5 298 124.5 thin fill=blue
text 306 115.4 "2" center bold size=7.2
poly 314 111.5 324 111.5 324 124.5 314 124.5 thin fill=white
arrow 275 118 298 118 navy
poly 342 111.5 358 111.5 358 124.5 342 124.5 thin fill=blue
text 350 115.4 "3" center bold size=7.2
poly 358 111.5 368 111.5 368 124.5 358 124.5 thin fill=white
arrow 319 118 342 118 navy
line 358 111.5 368 124.5 navy
text 212 98.4 "[1]" right size=6.8
poly 217 93.5 231 93.5 231 108.5 217 108.5 thin fill=cream
circle 224 101 1.7 navy
circle 224 101 1 navy
circle 224 101 0.3 navy
poly 254 94.5 270 94.5 270 107.5 254 107.5 thin fill=blue
text 262 98.4 "0" center bold size=7.2
poly 270 94.5 280 94.5 280 107.5 270 107.5 thin fill=white
arrow 224 101 254 101 navy
poly 298 94.5 314 94.5 314 107.5 298 107.5 thin fill=blue
text 306 98.4 "4" center bold size=7.2
poly 314 94.5 324 94.5 324 107.5 314 107.5 thin fill=white
arrow 275 101 298 101 navy
line 314 94.5 324 107.5 navy
text 212 81.4 "[2]" right size=6.8
poly 217 76.5 231 76.5 231 91.5 217 91.5 thin fill=cream
circle 224 84 1.7 navy
circle 224 84 1 navy
circle 224 84 0.3 navy
poly 254 77.5 270 77.5 270 90.5 254 90.5 thin fill=blue
text 262 81.4 "0" center bold size=7.2
poly 270 77.5 280 77.5 280 90.5 270 90.5 thin fill=white
arrow 224 84 254 84 navy
poly 298 77.5 314 77.5 314 90.5 298 90.5 thin fill=blue
text 306 81.4 "4" center bold size=7.2
poly 314 77.5 324 77.5 324 90.5 314 90.5 thin fill=white
arrow 275 84 298 84 navy
poly 342 77.5 358 77.5 358 90.5 342 90.5 thin fill=blue
text 350 81.4 "5" center bold size=7.2
poly 358 77.5 368 77.5 368 90.5 358 90.5 thin fill=white
arrow 319 84 342 84 navy
line 358 77.5 368 90.5 navy
text 212 64.4 "[3]" right size=6.8
poly 217 59.5 231 59.5 231 74.5 217 74.5 thin fill=cream
circle 224 67 1.7 navy
circle 224 67 1 navy
circle 224 67 0.3 navy
poly 254 60.5 270 60.5 270 73.5 254 73.5 thin fill=blue
text 262 64.4 "0" center bold size=7.2
poly 270 60.5 280 60.5 280 73.5 270 73.5 thin fill=white
arrow 224 67 254 67 navy
poly 298 60.5 314 60.5 314 73.5 298 73.5 thin fill=blue
text 306 64.4 "6" center bold size=7.2
poly 314 60.5 324 60.5 324 73.5 314 73.5 thin fill=white
arrow 275 67 298 67 navy
line 314 60.5 324 73.5 navy
text 212 47.4 "[4]" right size=6.8
poly 217 42.5 231 42.5 231 57.5 217 57.5 thin fill=cream
circle 224 50 1.7 navy
circle 224 50 1 navy
circle 224 50 0.3 navy
poly 254 43.5 270 43.5 270 56.5 254 56.5 thin fill=blue
text 262 47.4 "1" center bold size=7.2
poly 270 43.5 280 43.5 280 56.5 270 56.5 thin fill=white
arrow 224 50 254 50 navy
poly 298 43.5 314 43.5 314 56.5 298 56.5 thin fill=blue
text 306 47.4 "2" center bold size=7.2
poly 314 43.5 324 43.5 324 56.5 314 56.5 thin fill=white
arrow 275 50 298 50 navy
line 314 43.5 324 56.5 navy
text 212 30.4 "[5]" right size=6.8
poly 217 25.5 231 25.5 231 40.5 217 40.5 thin fill=cream
circle 224 33 1.7 navy
circle 224 33 1 navy
circle 224 33 0.3 navy
poly 254 26.5 270 26.5 270 39.5 254 39.5 thin fill=blue
text 262 30.4 "2" center bold size=7.2
poly 270 26.5 280 26.5 280 39.5 270 39.5 thin fill=white
arrow 224 33 254 33 navy
poly 298 26.5 314 26.5 314 39.5 298 39.5 thin fill=blue
text 306 30.4 "6" center bold size=7.2
poly 314 26.5 324 26.5 324 39.5 314 39.5 thin fill=white
arrow 275 33 298 33 navy
line 314 26.5 324 39.5 navy
text 212 13.4 "[6]" right size=6.8
poly 217 8.5 231 8.5 231 23.5 217 23.5 thin fill=cream
circle 224 16 1.7 navy
circle 224 16 1 navy
circle 224 16 0.3 navy
poly 254 9.5 270 9.5 270 22.5 254 22.5 thin fill=blue
text 262 13.4 "3" center bold size=7.2
poly 270 9.5 280 9.5 280 22.5 270 22.5 thin fill=white
arrow 224 16 254 16 navy
poly 298 9.5 314 9.5 314 22.5 298 22.5 thin fill=blue
text 306 13.4 "5" center bold size=7.2
poly 314 9.5 324 9.5 324 22.5 314 22.5 thin fill=white
arrow 275 16 298 16 navy
line 314 9.5 324 22.5 navy
:::

For an undirected graph with n vertices and e edges this needs n header pointers and **2e nodes**. The degree of a vertex is the number of nodes in its list, and all the edges are counted in **O(n + e)** time. For a digraph there are only e nodes. To find the in-degree easily, **inverse adjacency lists** are kept too.

## 5.2.3 Adjacency multilists and weighted edges

In the adjacency lists of an undirected graph every edge appears twice. In **adjacency multilists** there is exactly **one node for every edge**, and this node is in two lists, one for each of its ends. The node has the fields marked, vertex1, vertex2, link1 and link2. This is useful when an edge must be marked as already examined.

In many graphs the edges have **weights**, for example a distance or a cost. In the matrix the weight is stored in place of 1. In the lists the node gets one more field. A graph with weighted edges is a **network**.

| Point | Adjacency matrix | Adjacency lists |
|---|---|---|
| Memory | n^{2} places | n + 2e (undirected), n + e (directed) |
| Is (i, j) an edge? | O(1) | O(degree of i) |
| All the neighbours of i | O(n) | O(degree of i) |
| Count all the edges | O(n^{2}) | O(n + e) |
| Good for | Dense graphs | Sparse graphs |

# 5.3 Elementary Graph Operations

To **traverse** a graph means to visit all the vertices that can be reached from a vertex v. There are two ways: **depth first search**, which is like a preorder traversal of a tree, and **breadth first search**, which is like a level-order traversal. An array **visited[ ]** makes sure that no vertex is visited twice.

## 5.3.1 Depth first search (DFS)

1. Visit the start vertex v.
2. Take an unvisited vertex w from the adjacency list of v and begin a depth first search from w.
3. When a vertex is reached whose neighbours are all visited, go back to the last vertex that still has an unvisited neighbour.
4. The search ends when no unvisited vertex can be reached.

The going back is done by **recursion** (or a stack).

## 5.3.2 Breadth first search (BFS)

1. Visit the start vertex v and put it into a **queue**.
2. Take a vertex from the front of the queue. Visit all its unvisited neighbours and add them to the queue.
3. Repeat step 2 until the queue is empty.

:::fig Spanning trees of G made by DFS and BFS from vertex 0 (dashed = nontree edges)
type: draw
size: 450 128
line 97 108 53 86 navy thick
line 105 103 105 91 dash
line 113 108 157 86 dash
line 48.9 73.9 61.1 48.1 navy thick
line 98.8 75.5 71.2 46.5 navy thick
line 108.9 73.9 121.1 48.1 navy thick
line 167.1 73.2 172.9 48.8 navy thick
line 134 40 166 40 navy thick
circle 105 112 9 fill=blue
text 105 109.4 "0" center bold size=8
circle 45 82 9 fill=blue
text 45 79.4 "1" center bold size=8
circle 105 82 9 fill=blue
text 105 79.4 "2" center bold size=8
circle 165 82 9 fill=blue
text 165 79.4 "3" center bold size=8
circle 65 40 9 fill=blue
text 65 37.4 "4" center bold size=8
circle 125 40 9 fill=blue
text 125 37.4 "5" center bold size=8
circle 175 40 9 fill=blue
text 175 37.4 "6" center bold size=8
text 110 11.4 "(a) depth first spanning tree" center bold size=7.2
line 327 108 283 86 navy thick
line 335 103 335 91 navy thick
line 343 108 387 86 navy thick
line 278.9 73.9 291.1 48.1 navy thick
line 328.8 75.5 301.2 46.5 dash
line 338.9 73.9 351.1 48.1 navy thick
line 397.1 73.2 402.9 48.8 navy thick
line 364 40 396 40 dash
circle 335 112 9 fill=blue
text 335 109.4 "0" center bold size=8
circle 275 82 9 fill=blue
text 275 79.4 "1" center bold size=8
circle 335 82 9 fill=blue
text 335 79.4 "2" center bold size=8
circle 395 82 9 fill=blue
text 395 79.4 "3" center bold size=8
circle 295 40 9 fill=blue
text 295 37.4 "4" center bold size=8
circle 355 40 9 fill=blue
text 355 37.4 "5" center bold size=8
circle 405 40 9 fill=blue
text 405 37.4 "6" center bold size=8
text 340 11.4 "(b) breadth first spanning tree" center bold size=7.2
:::

```
#include <stdio.h>
#include <stdlib.h>
#define MAX 20

typedef struct node *nodePointer;
struct node { int vertex; nodePointer link; };

nodePointer graph[MAX];
int visited[MAX], n;

void addEdge(int u, int v)
{   /* append v to the list of u */
    nodePointer t = malloc(sizeof(*t)), *p = &graph[u];
    if (t == NULL) exit(EXIT_FAILURE);
    t->vertex = v;
    t->link = NULL;
    while (*p) p = &(*p)->link;
    *p = t;
}

void dfs(int v)
{   /* depth first search beginning at v */
    nodePointer w;
    visited[v] = 1;
    printf("%d ", v);
    for (w = graph[v]; w; w = w->link)
        if (!visited[w->vertex]) dfs(w->vertex);
}

void bfs(int v)
{   /* breadth first search beginning at v */
    nodePointer w;
    int queue[MAX], front = 0, rear = 0;
    visited[v] = 1;
    printf("%d ", v);
    queue[rear++] = v;
    while (front < rear) {
        v = queue[front++];
        for (w = graph[v]; w; w = w->link)
            if (!visited[w->vertex]) {
                visited[w->vertex] = 1;
                printf("%d ", w->vertex);
                queue[rear++] = w->vertex;
            }
    }
}

void clear(void) { int i; for (i = 0; i < n; i++) visited[i] = 0; }

void connected(void)
{   /* determine the connected components */
    int i, count = 0;
    clear();
    for (i = 0; i < n; i++)
        if (!visited[i]) {
            printf("component %d: ", ++count);
            dfs(i);
            printf("\n");
        }
}

int main(void)
{
    int e[][2] = {{0,1}, {0,2}, {0,3}, {1,4}, {2,4}, {2,5}, {3,6}, {5,6}}, i;
    n = 7;
    for (i = 0; i < 8; i++) {
        addEdge(e[i][0], e[i][1]);
        addEdge(e[i][1], e[i][0]);
    }
    clear(); printf("DFS: "); dfs(0);
    clear(); printf("\nBFS: "); bfs(0);
    printf("\n");
    n = 10;                          /* three more vertices: 7, 8, 9 */
    addEdge(7, 8); addEdge(8, 7);
    connected();
    return 0;
}
```

**Output**

```
DFS: 0 1 4 2 5 6 3 
BFS: 0 1 2 3 4 5 6 
component 1: 0 1 4 2 5 6 3 
component 2: 7 8 
component 3: 9 
```

**Analysis.** With **adjacency lists** every node of the lists is examined once, so DFS and BFS need **O(e)** time for a connected graph (O(n + e) in general). With an **adjacency matrix** all the n entries of a row must be examined for every vertex, so the time is **O(n^{2})**.

:::note Example 1 (DFS and BFS by hand)
**Question.** Write the DFS and BFS sequences of the graph G from vertex 0. The neighbours are taken in increasing order.

**Solution.** DFS: 0 → 1 → 4 → 2 → 5 → 6 → 3. From 1 the only new neighbour is 4, from 4 it is 2, from 2 it is 5, from 5 it is 6, and from 6 it is 3. **0 1 4 2 5 6 3**.
BFS: first 0, then its neighbours 1, 2, 3, then the new neighbour 4 of 1, the new neighbour 5 of 2 and the new neighbour 6 of 3. **0 1 2 3 4 5 6**.
:::

| Point | DFS | BFS |
|---|---|---|
| Idea | Go as deep as possible, then go back | Visit all the neighbours first, level by level |
| Data structure | Stack (or recursion) | Queue |
| Like the tree traversal | Preorder | Level order |
| Shortest path by number of edges | Not found in general | Found |
| Uses | Cycles, articulation points | Shortest paths, nearest place |

## 5.3.3 Connected components

An undirected graph is **connected** if one call of dfs(0) or bfs(0) visits all the vertices. To list all the **connected components**, dfs(v) is called again and again with a vertex v that is not yet visited, as in the function connected of the program. The time is O(n + e) with adjacency lists and O(n^{2}) with an adjacency matrix.

## 5.3.4 Spanning trees

A **spanning tree** of a connected graph G is a tree that contains **all the vertices** of G and uses only edges of G. When DFS or BFS starts at any vertex of a connected graph, the edges are divided into two groups: the **tree edges**, which were used to reach a new vertex, and the **nontree edges**. The tree edges form a spanning tree.

- **Depth first spanning tree:** made by DFS.
- **Breadth first spanning tree:** made by BFS.

**Properties:** (1) a spanning tree with n vertices has exactly **n − 1 edges**. (2) If a nontree edge is added to a spanning tree, exactly **one cycle** is formed. (3) It is a smallest connected subgraph of G with all the vertices. So it is used for planning networks of lowest cost.

## 5.3.5 Biconnected components

An **articulation point** is a vertex v of a connected graph such that the graph is no longer connected when v and all its edges are removed. A **biconnected graph** is a connected graph that has **no articulation points**. In a communication network an articulation point is dangerous: if this station fails, others are cut off.

A **biconnected component** of a connected graph G is a maximal biconnected subgraph of G. Two biconnected components have at most **one vertex in common**, and no edge is in two of them.

:::fig Articulation points and biconnected components
type: draw
size: 450 84
line 48.2 66.4 81.8 51.6 navy
line 40 61 40 35 navy
line 81.8 44.4 48.2 29.6 navy
line 99 48 141 48 navy
line 158.2 51.6 191.8 66.4 navy
line 158.2 44.4 191.8 29.6 navy
line 200 61 200 35 navy
circle 40 70 9 fill=blue
text 40 67.4 "0" center bold size=8
circle 40 26 9 fill=blue
text 40 23.4 "2" center bold size=8
circle 90 48 9 fill=pink
text 90 45.4 "1" center bold size=8
circle 150 48 9 fill=pink
text 150 45.4 "3" center bold size=8
circle 200 70 9 fill=blue
text 200 67.4 "4" center bold size=8
circle 200 26 9 fill=blue
text 200 23.4 "5" center bold size=8
text 120 3.4 "(a) graph, articulation points 1 and 3" center size=7
line 282.7 65.4 304.3 52.6 navy
line 275 61 275 35 navy
line 304.3 43.4 282.7 30.6 navy
circle 275 70 9 fill=blue
text 275 67.4 "0" center bold size=8
circle 275 26 9 fill=blue
text 275 23.4 "2" center bold size=8
circle 312 48 9 fill=blue
text 312 45.4 "1" center bold size=8
line 354 48 369 48 navy
circle 345 48 9 fill=blue
text 345 45.4 "1 " center bold size=8
circle 378 48 9 fill=blue
text 378 45.4 "3 " center bold size=8
line 409.4 53.1 426.6 64.9 navy
line 409.4 42.9 426.6 31.1 navy
line 434 61 434 35 navy
circle 402 48 9 fill=blue
text 402 45.4 "3" center bold size=8
circle 434 70 9 fill=blue
text 434 67.4 "4" center bold size=8
circle 434 26 9 fill=blue
text 434 23.4 "5" center bold size=8
text 352 3.4 "(b) its three biconnected components" center size=7
:::

The articulation points are found with a depth first spanning tree:

- **dfn(v)**, the depth first number, is the order in which v is visited.
- A nontree edge (u, v) is a **back edge**: u is an ancestor of v or v is an ancestor of u.
- **low(u)** is the lowest depth first number that can be reached from u by a path of descendants followed by at most one back edge:

low(u) = min{ dfn(u), min{low(w) | w is a child of u}, min{dfn(w) | (u, w) is a back edge} }

**Rules:** the **root** is an articulation point if it has **two or more children**. Any **other vertex u** is an articulation point if it has a child w with **low(w) ≥ dfn(u)**.

```
#include <stdio.h>
#define N 6
#define MIN2(x, y) ((x) < (y) ? (x) : (y))

int adj[N][N], dfn[N], low[N], num = 0;

void dfnlow(int u, int v)
{   /* compute dfn and low; v is the parent of u (-1 for the root) */
    int w, children = 0, point = 0;
    dfn[u] = low[u] = ++num;
    for (w = 0; w < N; w++) {
        if (!adj[u][w]) continue;
        if (!dfn[w]) {                       /* w is an unvisited vertex */
            children++;
            dfnlow(w, u);
            low[u] = MIN2(low[u], low[w]);
            if (v >= 0 && low[w] >= dfn[u]) point = 1;
        } else if (w != v)
            low[u] = MIN2(low[u], dfn[w]);   /* back edge */
    }
    if (v < 0 && children > 1) point = 1;
    if (point) printf("articulation point: %d\n", u);
}

int main(void)
{
    int e[][2] = {{0,1}, {0,2}, {1,2}, {1,3}, {3,4}, {3,5}, {4,5}}, i;
    for (i = 0; i < 7; i++)
        adj[e[i][0]][e[i][1]] = adj[e[i][1]][e[i][0]] = 1;
    dfnlow(0, -1);
    printf("vertex dfn low\n");
    for (i = 0; i < N; i++) printf("%4d %5d %3d\n", i, dfn[i], low[i]);
    return 0;
}
```

**Output**

```
articulation point: 3
articulation point: 1
vertex dfn low
   0     1   1
   1     2   1
   2     3   1
   3     4   4
   4     5   4
   5     6   4
```

Vertex 1 is an articulation point because its child 3 has low(3) = 4 ≥ dfn(1) = 2. Vertex 3 is one because its child 4 has low(4) = 4 ≥ dfn(3) = 4. The biconnected components are {0, 1, 2}, {1, 3} and {3, 4, 5}.

# 5.4 Hashing: Introduction

A **dictionary** is a set of pairs <key, item> with the operations **search, insert and delete**. In a binary search tree these operations need O(h) time, because keys are compared. In **hashing** the place of a key is **calculated** from the key itself by a **hash function**. In a good case every operation needs only **O(1)** time.

There are two kinds: **static hashing**, where the size of the table is fixed, and **dynamic hashing**, where the table grows and shrinks.

# 5.5 Static Hashing

## 5.5.1 Hash tables

The pairs are stored in a table **ht** with **b buckets** ht[0], …, ht[b − 1]. Each bucket has **s slots**, and each slot holds one pair. Usually s = 1. The **hash function h(k)** maps a key k to an integer from 0 to b − 1. This number is the **home bucket** of k.

Let n be the number of pairs in the table, and T the number of possible keys.

- **Key density** = n / T
- **Loading density (loading factor)** **α = n / (s b)**
- Two keys k_{1} and k_{2} are **synonyms** if h(k_{1}) = h(k_{2}).
- A **collision** occurs when the home bucket of a new pair is **not empty**.
- An **overflow** occurs when the home bucket of a new pair is **full**.

If s = 1, collisions and overflows occur together. Since the number of possible keys is usually much larger than b, collisions cannot be avoided. A good hash function makes them rare, and an **overflow handling method** is needed for the rest.

## 5.5.2 Hash functions

A good hash function is **easy to compute**, gives **few collisions**, depends on **all parts of the key**, and is **uniform**: for a random key each of the b buckets is equally likely.

1. **Division:** **h(k) = k % D**. The buckets are 0 to D − 1. D should be a **prime number**, or at least have no small prime factors. An even D would send all even keys to even buckets.
2. **Mid-square:** the key is **squared**, and some bits (digits) from the **middle** of the square are taken. The middle depends on all the digits of the key. With r bits the table has 2^{r} buckets.
3. **Folding:** the key is divided into parts of the same length (the last part may be shorter), and the parts are **added**. In **shift folding** the parts are added as they are. In **folding at the boundaries** every second part is **reversed** first.
4. **Digit analysis:** used when all the keys are known in advance. The digits with the most uneven distribution are left out, until the rest gives the number of a bucket.

:::note Example 2 (hash functions)
**Question.** Find the home bucket of k = 52147386902 by (a) division with D = 101, (b) shift folding with parts of 3 digits, (c) folding at the boundaries. (d) Find the two middle digits of the square of 4361 for the mid-square method.

**Solution.** (a) 52147386902 % 101 = **41**.
(b) Parts: 521, 473, 869, 02. Sum = 521 + 473 + 869 + 2 = **1865**.
(c) The second and the fourth part are reversed: 521 + 374 + 869 + 20 = **1784**.
In both cases the sum may still be divided by the table size.
(d) 4361^{2} = 19018321. The two middle digits are **18**.
:::

**Keys that are strings** are first changed into a number. Adding the codes of the characters is simple, but "abc" and "cab" would get the same number. It is better to shift every second character by 8 bits before adding:

```
unsigned int stringToInt(char *key)
{   /* simple additive approach with shifting */
    int number = 0;
    while (*key) {
        number += *key++;
        if (*key)
            number += ((int)*key++) << 8;
    }
    return number;
}
```

## 5.5.3 Overflow handling: open addressing

If the home bucket is full, another bucket is searched in the table itself.

**Linear probing (linear open addressing).** The buckets are examined in the order

**ht[(h(k) + i) % b], i = 0, 1, 2, …, b − 1**

**To insert:** the search stops at the first bucket that is empty, and the pair is put there. **To search for k:** (1) the bucket contains k: found. (2) The bucket is empty: k is not in the table. (3) We are back at the home bucket: the table is full and k is not in it.

:::note Example 3 (linear probing)
**Question.** A table has b = 11 buckets with one slot each, and h(k) = k % 11. Insert 25, 42, 96, 101, 102, 162, 197 with linear probing. Find the average number of comparisons for a successful search.

**Solution.**

| Key | h(k) | Buckets examined | Place | Comparisons |
|---|---|---|---|---|
| 25 | 3 | 3 | 3 | 1 |
| 42 | 9 | 9 | 9 | 1 |
| 96 | 8 | 8 | 8 | 1 |
| 101 | 2 | 2 | 2 | 1 |
| 102 | 3 | 3, 4 | 4 | 2 |
| 162 | 8 | 8, 9, 10 | 10 | 3 |
| 197 | 10 | 10, 0 | 0 | 2 |

Average = (1 + 1 + 1 + 1 + 2 + 3 + 2)/7 = 11/7 = **1.57**. Loading density α = 7/11 = 0.64.
:::

:::fig Hash table after the insertions with linear probing
type: draw
size: 450 44
poly 60 19 90 19 90 37 60 37 thin fill=blue
text 75 25.3 "197" center bold size=7.6
text 75 10.4 "[0]" center size=6.2
poly 90 19 120 19 120 37 90 37 thin fill=white
text 105 10.4 "[1]" center size=6.2
poly 120 19 150 19 150 37 120 37 thin fill=blue
text 135 25.3 "101" center bold size=7.6
text 135 10.4 "[2]" center size=6.2
poly 150 19 180 19 180 37 150 37 thin fill=blue
text 165 25.3 "25" center bold size=7.6
text 165 10.4 "[3]" center size=6.2
poly 180 19 210 19 210 37 180 37 thin fill=blue
text 195 25.3 "102" center bold size=7.6
text 195 10.4 "[4]" center size=6.2
poly 210 19 240 19 240 37 210 37 thin fill=white
text 225 10.4 "[5]" center size=6.2
poly 240 19 270 19 270 37 240 37 thin fill=white
text 255 10.4 "[6]" center size=6.2
poly 270 19 300 19 300 37 270 37 thin fill=white
text 285 10.4 "[7]" center size=6.2
poly 300 19 330 19 330 37 300 37 thin fill=blue
text 315 25.3 "96" center bold size=7.6
text 315 10.4 "[8]" center size=6.2
poly 330 19 360 19 360 37 330 37 thin fill=blue
text 345 25.3 "42" center bold size=7.6
text 345 10.4 "[9]" center size=6.2
poly 360 19 390 19 390 37 360 37 thin fill=blue
text 375 25.3 "162" center bold size=7.6
text 375 10.4 "[10]" center size=6.2
:::

```
#include <stdio.h>
#define B 11                        /* number of buckets, one slot each */

int ht[B];                          /* 0 = empty bucket */

int insert(int k)
{   /* returns the bucket of k, or -1 if the table is full */
    int home = k % B, i = home;
    while (ht[i]) {
        if (ht[i] == k) return i;   /* duplicate key */
        i = (i + 1) % B;
        if (i == home) return -1;
    }
    ht[i] = k;
    return i;
}

int search(int k, int *count)
{   /* returns the bucket of k, or -1 if k is not in the table */
    int home = k % B, i = home;
    *count = 1;
    while (ht[i] != k) {
        if (!ht[i]) return -1;      /* an empty bucket ends the search */
        i = (i + 1) % B;
        if (i == home) return -1;
        (*count)++;
    }
    return i;
}

int main(void)
{
    int keys[] = {25, 42, 96, 101, 102, 162, 197}, i, c, r;
    for (i = 0; i < 7; i++) insert(keys[i]);
    for (i = 0; i < B; i++) printf("[%d]%d ", i, ht[i]);
    r = search(162, &c);
    printf("\n162: bucket %d, %d comparisons\n", r, c);
    r = search(36, &c);
    printf("36: %s\n", r < 0 ? "not in the table" : "found");
    return 0;
}
```

**Output**

```
[0]197 [1]0 [2]101 [3]25 [4]102 [5]0 [6]0 [7]0 [8]96 [9]42 [10]162 
162: bucket 10, 3 comparisons
36: not in the table
```

**Disadvantage of linear probing:** the full buckets form **clusters**, and neighbouring clusters grow together. So the searches become long.

**Quadratic probing.** The buckets h(k), (h(k) + i^{2}) % b and (h(k) − i^{2}) % b are examined, for 1 ≤ i ≤ (b − 1)/2. If b is a prime number of the form 4j + 3, every bucket is examined. The clusters are smaller.

**Rehashing.** A series of hash functions h_{1}, h_{2}, …, h_{m} is used. Bucket h_{i}(k) is examined for i = 1, 2, …, m. This also reduces clustering.

**Random probing.** The search goes through the buckets (h(k) + s(i)) % b, where s(1), s(2), … is a random order of the numbers 1 to b − 1.

## 5.5.4 Overflow handling: chaining

In open addressing keys with **different** hash values are also compared. In **chaining** every bucket has its own **linked list (chain)**, which contains all the synonyms. ht[i] is a pointer to the first node of chain i. To search for k, only the chain ht[h(k)] is examined. A new pair is added to the chain, so the table is never full.

:::fig Hash chains for the same keys (buckets [4] to [7] are empty)
type: draw
size: 450 138
text 112 125.4 "[0]" right size=6.8
poly 117 120.8 135 120.8 135 135.2 117 135.2 thin fill=cream
line 117 121 135 135 navy
text 112 109.9 "[1]" right size=6.8
poly 117 105.2 135 105.2 135 119.8 117 119.8 thin fill=cream
line 117 105.5 135 119.5 navy
text 112 94.4 "[2]" right size=6.8
poly 117 89.8 135 89.8 135 104.2 117 104.2 thin fill=cream
poly 167 90.8 193 90.8 193 103.2 167 103.2 thin fill=blue
text 180 94.5 "101" center bold size=7
poly 193 90.8 203 90.8 203 103.2 193 103.2 thin fill=white
arrow 126 97 167 97 navy
line 193 91 203 103 navy
text 112 78.9 "[3]" right size=6.8
poly 117 74.2 135 74.2 135 88.8 117 88.8 thin fill=cream
poly 167 75.2 193 75.2 193 87.8 167 87.8 thin fill=blue
text 180 79 "25" center bold size=7
poly 193 75.2 203 75.2 203 87.8 193 87.8 thin fill=white
arrow 126 81.5 167 81.5 navy
poly 229 75.2 255 75.2 255 87.8 229 87.8 thin fill=blue
text 242 79 "102" center bold size=7
poly 255 75.2 265 75.2 265 87.8 255 87.8 thin fill=white
arrow 198 81.5 229 81.5 navy
line 255 75.5 265 87.5 navy
text 126 63.4 ". . ." center bold size=7.6
text 112 47.9 "[8]" right size=6.8
poly 117 43.2 135 43.2 135 57.8 117 57.8 thin fill=cream
poly 167 44.2 193 44.2 193 56.8 167 56.8 thin fill=blue
text 180 48 "96" center bold size=7
poly 193 44.2 203 44.2 203 56.8 193 56.8 thin fill=white
arrow 126 50.5 167 50.5 navy
poly 229 44.2 255 44.2 255 56.8 229 56.8 thin fill=blue
text 242 48 "162" center bold size=7
poly 255 44.2 265 44.2 265 56.8 255 56.8 thin fill=white
arrow 198 50.5 229 50.5 navy
line 255 44.5 265 56.5 navy
text 112 32.4 "[9]" right size=6.8
poly 117 27.8 135 27.8 135 42.2 117 42.2 thin fill=cream
poly 167 28.8 193 28.8 193 41.2 167 41.2 thin fill=blue
text 180 32.5 "42" center bold size=7
poly 193 28.8 203 28.8 203 41.2 193 41.2 thin fill=white
arrow 126 35 167 35 navy
line 193 29 203 41 navy
text 112 16.9 "[10]" right size=6.8
poly 117 12.2 135 12.2 135 26.8 117 26.8 thin fill=cream
poly 167 13.2 193 13.2 193 25.8 167 25.8 thin fill=blue
text 180 17 "197" center bold size=7
poly 193 13.2 203 13.2 203 25.8 193 25.8 thin fill=white
arrow 126 19.5 167 19.5 navy
line 193 13.5 203 25.5 navy
:::

```
element *search(int k)
{   /* search the chain of k; returns NULL if k is not in the table */
    nodePointer current;
    for (current = ht[h(k)]; current; current = current->link)
        if (current->data.key == k)
            return &current->data;
    return NULL;
}
```

For the keys of the example the chains need only 1 comparison for 25, 42, 96, 101, 197 and 2 comparisons for 102 and 162: the average is 9/7 = **1.29**.

## 5.5.5 Theoretical evaluation of overflow techniques

In the worst case an insertion or a search needs **O(n)** time. The **expected** values are much better. Let S_{n} be the expected number of comparisons for a successful search, and U_{n} for an unsuccessful search, when the hash function is uniform and α is the loading density:

| Method | U_{n} (unsuccessful) | S_{n} (successful) |
|---|---|---|
| Linear probing | ½[1 + 1/(1 − α)^{2}] | ½[1 + 1/(1 − α)] |
| Rehashing, random and quadratic probing | 1/(1 − α) | −(1/α) log_{e}(1 − α) |
| Chaining | α | 1 + α/2 |

| α | Linear: S_{n}, U_{n} | Random: S_{n}, U_{n} | Chaining: S_{n}, U_{n} |
|---|---|---|---|
| 0.50 | 1.50, 2.50 | 1.39, 2.00 | 1.25, 0.50 |
| 0.75 | 2.50, 8.50 | 1.85, 4.00 | 1.38, 0.75 |
| 0.90 | 5.50, 50.50 | 2.56, 10.00 | 1.45, 0.90 |

So chaining is the best when the table is nearly full. For linear probing α should stay below about 0.75.

# 5.6 Dynamic Hashing

To keep the searches fast, the loading density must stay below some limit. With static hashing this means that from time to time the **whole table must be rebuilt** with more buckets. During this time the table cannot be used. **Dynamic hashing (extendible hashing)** avoids this: **each rebuilding changes only one bucket**, so the waiting time is short.

Let h(k, p) be the number formed by the **p least significant bits** of h(k). In the examples below h(k) = k, and every bucket has **two slots**.

## 5.6.1 Dynamic hashing using directories

A **directory d** of pointers to buckets is used. Its size depends on the number of bits. With t bits the directory has 2^{t} entries. t is the **directory depth**. To search for k, we take d[h(k, t)] and examine this bucket.

**When the bucket of a new key is full:**

1. Find the **least u** such that h(k, u) is not the same for all the keys in the overflowing bucket and the new key.
2. If u is **larger than the directory depth**, the directory depth becomes u. When the size is **doubled**, the pointers of the first half are copied into the second half.
3. **Split the bucket** with the help of bit u, and change the pointers to the new bucket.

:::fig Dynamic hashing with a directory: only the full bucket is split
type: draw
size: 450 152
text 36 101.4 "00" right size=7
poly 40 95 60 95 60 113 40 113 thin fill=cream
circle 50 104 1.7 navy
circle 50 104 1 navy
circle 50 104 0.3 navy
arrow 50 104 98 104 navy
poly 98 97 122 97 122 111 98 111 thin fill=blue
text 110 101.4 "4" center bold size=7.2
poly 122 97 146 97 146 111 122 111 thin fill=white
text 36 79.4 "01" right size=7
poly 40 73 60 73 60 91 40 91 thin fill=cream
circle 50 82 1.7 navy
circle 50 82 1 navy
circle 50 82 0.3 navy
arrow 50 82 98 82 navy
poly 98 75 122 75 122 89 98 89 thin fill=blue
text 110 79.4 "1" center bold size=7.2
poly 122 75 146 75 146 89 122 89 thin fill=blue
text 134 79.4 "5" center bold size=7.2
text 36 57.4 "10" right size=7
poly 40 51 60 51 60 69 40 69 thin fill=cream
circle 50 60 1.7 navy
circle 50 60 1 navy
circle 50 60 0.3 navy
arrow 50 60 98 60 navy
poly 98 53 122 53 122 67 98 67 thin fill=blue
text 110 57.4 "6" center bold size=7.2
poly 122 53 146 53 146 67 122 67 thin fill=blue
text 134 57.4 "10" center bold size=7.2
text 36 35.4 "11" right size=7
poly 40 29 60 29 60 47 40 47 thin fill=cream
circle 50 38 1.7 navy
circle 50 38 1 navy
circle 50 38 0.3 navy
arrow 50 38 98 38 navy
poly 98 31 122 31 122 45 98 45 thin fill=blue
text 110 35.4 "3" center bold size=7.2
poly 122 31 146 31 146 45 122 45 thin fill=white
text 80 9.4 "(a) depth 2" center bold size=7.2
text 240 137.4 "000" right size=7
poly 244 132.8 262 132.8 262 147.2 244 147.2 thin fill=cream
circle 253 140 1.7 navy
circle 253 140 1 navy
circle 253 140 0.3 navy
arrow 253 140 356 135 navy
text 240 121.9 "001" right size=7
poly 244 117.2 262 117.2 262 131.8 244 131.8 thin fill=cream
circle 253 124.5 1.7 navy
circle 253 124.5 1 navy
circle 253 124.5 0.3 navy
arrow 253 124.5 356 115 navy
text 240 106.4 "010" right size=7
poly 244 101.8 262 101.8 262 116.2 244 116.2 thin fill=cream
circle 253 109 1.7 navy
circle 253 109 1 navy
circle 253 109 0.3 navy
arrow 253 109 356 91 navy
text 240 90.9 "011" right size=7
poly 244 86.2 262 86.2 262 100.8 244 100.8 thin fill=cream
circle 253 93.5 1.7 navy
circle 253 93.5 1 navy
circle 253 93.5 0.3 navy
arrow 253 93.5 356 67 navy
text 240 75.4 "100" right size=7
poly 244 70.8 262 70.8 262 85.2 244 85.2 thin fill=cream
circle 253 78 1.7 navy
circle 253 78 1 navy
circle 253 78 0.3 navy
arrow 253 78 356 129 blue
text 240 59.9 "101" right size=7
poly 244 55.2 262 55.2 262 69.8 244 69.8 thin fill=cream
circle 253 62.5 1.7 navy
circle 253 62.5 1 navy
circle 253 62.5 0.3 navy
arrow 253 62.5 356 33 blue
text 240 44.4 "110" right size=7
poly 244 39.8 262 39.8 262 54.2 244 54.2 thin fill=cream
circle 253 47 1.7 navy
circle 253 47 1 navy
circle 253 47 0.3 navy
arrow 253 47 356 85 blue
text 240 28.9 "111" right size=7
poly 244 24.2 262 24.2 262 38.8 244 38.8 thin fill=cream
circle 253 31.5 1.7 navy
circle 253 31.5 1 navy
circle 253 31.5 0.3 navy
arrow 253 31.5 356 61 blue
poly 356 125 380 125 380 139 356 139 thin fill=blue
text 368 129.4 "4" center bold size=7.2
poly 380 125 404 125 404 139 380 139 thin fill=white
poly 356 105 380 105 380 119 356 119 thin fill=green
text 368 109.4 "1" center bold size=7.2
poly 380 105 404 105 404 119 380 119 thin fill=green
text 392 109.4 "9" center bold size=7.2
poly 356 81 380 81 380 95 356 95 thin fill=blue
text 368 85.4 "6" center bold size=7.2
poly 380 81 404 81 404 95 380 95 thin fill=blue
text 392 85.4 "10" center bold size=7.2
poly 356 57 380 57 380 71 356 71 thin fill=blue
text 368 61.4 "3" center bold size=7.2
poly 380 57 404 57 404 71 380 71 thin fill=white
poly 356 29 380 29 380 43 356 43 thin fill=green
text 368 33.4 "5" center bold size=7.2
poly 380 29 404 29 404 43 380 43 thin fill=white
text 310 9.4 "(b) depth 3, after 9 is inserted" center bold size=7.2
:::

In the figure the keys 4, 6, 1, 5, 3, 10 are in the table with t = 2. Now 9 = 1001 is inserted. Its last two bits are 01, and this bucket is full with 1 = 001 and 5 = 101. With u = 3 bits the keys differ: 1 and 9 end with 001, and 5 ends with 101. So the directory is doubled to 8 entries, and the bucket is split into {1, 9} and {5}. The other buckets are not touched. Each of them now has **two pointers**.

**Advantages:** only the small directory is doubled, not the buckets, and a search needs only one access to the directory and one to a bucket.

## 5.6.2 Directoryless dynamic hashing

This method is also called **linear dynamic hashing**. It works **without a directory**. The buckets are in a large array, and only the first part is **active**. Two variables are used: **q** and **r**, with 0 ≤ q < 2^{r}. The active buckets are **0 to 2^{r} + q − 1**.

- Buckets 0 to q − 1 and 2^{r} to 2^{r} + q − 1 use **h(k, r + 1)**.
- The other buckets, q to 2^{r} − 1, use **h(k, r)**.

**Search:** if h(k, r) < q, examine the chain of bucket h(k, r + 1); otherwise examine the chain of bucket h(k, r).

**Overflow:** when a key goes into a full bucket, the new bucket **2^{r} + q** is activated. The keys of **bucket q** (not always the full one) are divided between bucket q and bucket 2^{r} + q with h(k, r + 1). Then q is increased by 1. If q becomes 2^{r}, then r is increased by 1 and q = 0. If the new key still does not fit, it goes into an **overflow chain** of its bucket.

:::note Example 4 (directoryless hashing)
**Question.** Buckets with two slots: 00: {4}, 01: {1, 5}, 10: {6, 10}, 11: {3}, with r = 2 and q = 0. Insert 9 and then 13.

**Solution.** **9 = 1001:** h(9, 2) = 01 and this bucket is full. Bucket 2^{2} + 0 = 4 is activated, and bucket 0 is split with 3 bits: 4 = 100 goes to bucket 4, so bucket 0 is empty. q = 1. Bucket 1 is still full, so **9 goes into its overflow chain**.
**13 = 1101:** h(13, 2) = 01 is not less than q = 1, so it belongs to bucket 1, which is full. Bucket 2^{2} + 1 = 5 is activated, and bucket 1 with its chain is split: 1 = 0001 and 9 = 1001 stay in **bucket 1**, and 5 = 0101 and 13 = 1101 go to **bucket 5**. q = 2. There is no overflow chain any more.
:::

| Point | Static hashing | Dynamic hashing |
|---|---|---|
| Number of buckets | Fixed | Grows and shrinks |
| Rebuilding | The whole table at once | One bucket at a time |
| Many insertions | Performance becomes poor | Performance stays good |
| Extra structure | None | Directory, or the variables q and r |

# 5.7 Priority Queues

A **priority queue** is a collection of elements in which each element has a **priority (key)**. The element that is deleted next is not the oldest one, but the one with the **highest (or lowest) priority**.

## 5.7.1 Single-ended priority queues

| Operation | Min priority queue | Max priority queue |
|---|---|---|
| **SP1** | Return an element with the **minimum** priority | Return an element with the **maximum** priority |
| **SP2** | Insert an element with any priority | Insert an element with any priority |
| **SP3** | Delete an element with the **minimum** priority | Delete an element with the **maximum** priority |

**Uses:** the operating system runs the process with the highest priority first; events in a simulation are processed in the order of time; shortest paths and Huffman codes need the smallest element again and again.

| Representation | Return min | Insert | Delete min |
|---|---|---|---|
| Unordered array or list | O(n) | O(1) | O(n) |
| Ordered list | O(1) | O(n) | O(1) |
| Min heap | O(1) | O(log n) | O(log n) |
| Min leftist tree | O(1) | O(log n) | O(log n) |

A **meldable priority queue** has one more operation: **meld (combine)** two priority queues into one. With heaps this takes O(n) time, but with leftist trees only **O(log n)**.

## 5.7.2 Double-ended priority queues

A **double-ended priority queue (DEPQ)** supports these operations on a collection of elements:

- **DP1:** return an element with the minimum priority.
- **DP2:** return an element with the maximum priority.
- **DP3:** insert an element with any priority.
- **DP4:** delete an element with the minimum priority.
- **DP5:** delete an element with the maximum priority.

So it is a **min and a max priority queue in one structure**. **Example:** a network buffer of limited size. The packet with the highest priority is sent next. When the buffer is full, the packet with the lowest priority is thrown away. Another use is sorting of data on a disk with a modified quick sort, where the middle group is kept in a DEPQ.

# 5.8 Leftist Trees

A **leftist tree** is a linked binary tree that implements a meldable priority queue. There are two kinds: **height-biased leftist trees (HBLT)** and **weight-biased leftist trees (WBLT)**.

## 5.8.1 Height-biased leftist trees

An **extended binary tree** is a binary tree in which every empty subtree is replaced by a square node. The square nodes are **external nodes**, and the original nodes are **internal nodes**.

Let **shortest(x)** be the length of a shortest path from x to an external node in its subtree:

- shortest(x) = **0** if x is an external node;
- shortest(x) = **1 + min{shortest(leftChild(x)), shortest(rightChild(x))}** otherwise.

**Definition.** A **leftist tree** is a binary tree such that, if it is not empty, for every internal node x

**shortest(leftChild(x)) ≥ shortest(rightChild(x))**

:::fig Two binary trees with the values of shortest beside the nodes
type: draw
size: 450 98
circle 50 28 8.5 fill=blue
text 50 25.4 "50" center bold size=7.6
line 70 48 56 34 navy
circle 76 54 8.5 fill=blue
text 76 51.4 "7" center bold size=7.6
circle 128 28 8.5 fill=blue
text 128 25.4 "13" center bold size=7.6
circle 180 28 8.5 fill=blue
text 180 25.4 "18" center bold size=7.6
line 148 48 134 34 navy
line 160 48 174 34 navy
circle 154 54 8.5 fill=blue
text 154 51.4 "11" center bold size=7.6
line 96 74 82 60 navy
line 109.6 76.2 146.4 57.8 navy
circle 102 80 8.5 fill=blue
text 102 77.4 "2" center bold size=7.6
text 112.5 82.4 "2" left size=6.6
text 65.5 56.4 "1" right size=6.6
text 39.5 30.4 "1" right size=6.6
text 164.5 56.4 "2" left size=6.6
text 117.5 30.4 "1" right size=6.6
text 190.5 30.4 "1" left size=6.6
text 115 7.4 "(a) leftist" center bold size=7.2
circle 316 28 8.5 fill=blue
text 316 25.4 "9" center bold size=7.6
line 296 48 310 34 navy
circle 290 54 8.5 fill=blue
text 290 51.4 "5" center bold size=7.6
circle 368 54 8.5 fill=blue
text 368 51.4 "8" center bold size=7.6
line 334.4 76.2 297.6 57.8 navy
line 348 74 362 60 navy
circle 342 80 8.5 fill=blue
text 342 77.4 "2" center bold size=7.6
text 352.5 82.4 "2" left size=6.6
text 276.5 56.4 "1" right size=6.6
circle 290 54 11 red
text 326.5 30.4 "1" left size=6.6
text 378.5 56.4 "1" left size=6.6
text 330 7.4 "(b) not leftist" center bold size=7.2
:::

Tree (b) is not leftist, because at the node with the circle in red the left child has shortest = 0 and the right child has shortest = 1. If its two subtrees are exchanged, the tree becomes leftist.

**Property.** Let r be the root of a leftist tree with n internal nodes. Then

1. **n ≥ 2^{shortest(r)} − 1**;
2. the **rightmost path** from the root to an external node is a shortest path, and its length is **shortest(r) ≤ log_{2}(n + 1)**.

**Proof.** (1) On the levels 1 to shortest(r) there is no external node, by the definition of shortest(r). So these levels are full, and the tree has at least 1 + 2 + … + 2^{shortest(r)−1} = 2^{shortest(r)} − 1 internal nodes. (2) In every node the right child has the smaller (or the same) value of shortest. So going to the right always follows a shortest path. The bound follows from (1).

**Definition.** A **min leftist tree** is a leftist tree in which the key in each node is **not larger** than the keys in its children. So the **smallest key is in the root**. A **max leftist tree** has the largest key in the root.

## 5.8.2 Operations on min leftist trees

All the operations are done with **meld**:

- **Insert x:** make a min leftist tree with the single node x and meld it with the tree.
- **Delete min:** remove the root and meld its left and right subtrees.

**To meld two min leftist trees a and b:**

1. If one tree is empty, the result is the other one.
2. Compare the two roots. Let a be the tree with the **smaller root**. This root is the root of the result.
3. Meld the **right subtree of a** with b (recursively). The result becomes the new right subtree of a.
4. If now shortest(leftChild) < shortest(rightChild) at the root of a, **exchange the two subtrees**.
5. Set shortest(a) = shortest(rightChild(a)) + 1.

Only the rightmost paths of the two trees are followed. Their lengths are at most log_{2}(n + 1), so meld takes **O(log n)** time, where n is the number of elements in both trees.

:::fig Melding two min leftist trees
type: draw
size: 450 110
circle 18 44 8.5 fill=blue
text 18 41.4 "11" center bold size=7.6
line 32.6 61.5 23.4 50.5 navy
circle 38 68 8.5 fill=blue
text 38 65.4 "7" center bold size=7.6
circle 78 68 8.5 fill=blue
text 78 65.4 "9" center bold size=7.6
line 52.6 85.5 43.4 74.5 navy
line 63.4 85.5 72.6 74.5 navy
circle 58 92 8.5 fill=blue
text 58 89.4 "3" center bold size=7.6
text 68.5 94.4 "2" left size=6.6
text 27.5 70.4 "1" right size=6.6
text 7.5 46.4 "1" right size=6.6
text 88.5 70.4 "1" left size=6.6
text 50 5.4 "tree a" center bold size=7.2
circle 140 68 8.5 fill=blue
text 140 65.4 "8" center bold size=7.6
circle 184 68 8.5 fill=blue
text 184 65.4 "10" center bold size=7.6
line 156.3 85.7 145.7 74.3 navy
line 167.7 85.7 178.3 74.3 navy
circle 162 92 8.5 fill=blue
text 162 89.4 "4" center bold size=7.6
text 172.5 94.4 "2" left size=6.6
text 129.5 70.4 "1" right size=6.6
text 194.5 70.4 "1" left size=6.6
text 162 5.4 "tree b" center bold size=7.2
arrow 208 70 240 70 thick
text 224 75.4 "meld" center size=7
circle 262 44 8.5 fill=blue
text 262 41.4 "8" center bold size=7.6
circle 308 20 8.5 fill=blue
text 308 17.4 "10" center bold size=7.6
line 325.1 37.9 313.9 26.1 navy
circle 331 44 8.5 fill=blue
text 331 41.4 "9" center bold size=7.6
line 279.1 61.9 267.9 50.1 navy
line 292.5 64.1 323.5 47.9 navy
circle 285 68 8.5 fill=blue
text 285 65.4 "4" center bold size=7.6
circle 377 44 8.5 fill=blue
text 377 41.4 "11" center bold size=7.6
line 394.1 61.9 382.9 50.1 navy
circle 400 68 8.5 fill=blue
text 400 65.4 "7" center bold size=7.6
line 346 89.2 293 70.8 navy
line 361.5 88.1 392.5 71.9 navy
circle 354 92 8.5 fill=blue
text 354 89.4 "3" center bold size=7.6
text 364.5 94.4 "2" left size=6.6
text 274.5 70.4 "2" right size=6.6
text 251.5 46.4 "1" right size=6.6
text 341.5 46.4 "1" left size=6.6
text 297.5 22.4 "1" right size=6.6
text 410.5 70.4 "1" left size=6.6
text 366.5 46.4 "1" right size=6.6
text 330 5.4 "result" center bold size=7.2
:::

:::note Example 5 (melding two leftist trees)
**Question.** Meld the two min leftist trees of the figure: a has the root 3 with the left subtree 7 (left child 11) and the right child 9; b has the root 4 with the children 8 and 10.

**Solution.** 3 < 4, so 3 is the root. Meld its right subtree 9 with b.
4 < 9, so 4 is the root of this part. Meld its right subtree 10 with 9.
9 < 10, so 9 is the root. Its right subtree is empty, so 10 becomes its right child. Now left = 0 < right = 1: exchange, so **10 is the left child of 9**. shortest(9) = 1.
At 4: left child 8 has shortest 1, and the right child 9 has shortest 1. No exchange. shortest(4) = 2.
At 3: the left child 7 has shortest 1, and the right child 4 has shortest 2. **Exchange.** shortest(3) = 2.
Result: root **3**, left subtree 4 (8, 9 (10)), right subtree 7 (11).
:::

```
#include <stdio.h>
#include <stdlib.h>

typedef struct leftist *leftistTree;
struct leftist {
    leftistTree leftChild, rightChild;
    int key, shortest;
};

int s(leftistTree t) { return t ? t->shortest : 0; }

leftistTree meld(leftistTree a, leftistTree b)
{   /* meld two min leftist trees */
    leftistTree temp;
    if (!a) return b;
    if (!b) return a;
    if (a->key > b->key) { temp = a; a = b; b = temp; }
    a->rightChild = meld(a->rightChild, b);
    if (s(a->leftChild) < s(a->rightChild)) {      /* exchange */
        temp = a->leftChild;
        a->leftChild = a->rightChild;
        a->rightChild = temp;
    }
    a->shortest = s(a->rightChild) + 1;
    return a;
}

leftistTree insert(leftistTree t, int key)
{
    leftistTree p = malloc(sizeof(*p));
    if (p == NULL) exit(EXIT_FAILURE);
    p->key = key;
    p->shortest = 1;
    p->leftChild = p->rightChild = NULL;
    return meld(t, p);
}

leftistTree deleteMin(leftistTree t)
{
    leftistTree r = meld(t->leftChild, t->rightChild);
    free(t);
    return r;
}

void show(leftistTree t)                 /* key(left, right) */
{
    if (!t) { printf("-"); return; }
    printf("%d", t->key);
    if (t->leftChild || t->rightChild) {
        printf("(");  show(t->leftChild);
        printf(", "); show(t->rightChild);
        printf(")");
    }
}

int main(void)
{
    leftistTree a = NULL, b = NULL;
    a = insert(insert(insert(insert(a, 11), 7), 3), 9);
    b = insert(insert(insert(b, 8), 4), 10);
    printf("a = "); show(a);
    printf("\nb = "); show(b);
    a = meld(a, b);
    printf("\nmeld: "); show(a);
    printf("\nkeys in order:");
    while (a) { printf(" %d", a->key); a = deleteMin(a); }
    printf("\n");
    return 0;
}
```

**Output**

```
a = 3(7(11, -), 9)
b = 4(8, 10)
meld: 3(4(8, 9(10, -)), 7(11, -))
keys in order: 3 4 7 8 9 10 11
```

## 5.8.3 Weight-biased leftist trees

The **weight w(x)** of a node x is the number of **internal nodes** in the subtree with the root x. An external node has the weight 0. A binary tree is a **weight-biased leftist tree** if for every internal node **w(leftChild(x)) ≥ w(rightChild(x))**.

Here too the rightmost path has a length of at most log_{2}(n + 1), so insert, delete and meld need O(log n) time. The advantage is that meld can be done in **one pass from the top to the bottom**, because the new weight of a node is known before its subtree is melded.

:::note Common mistakes in this module
- In the adjacency lists of an undirected graph every edge is stored **twice**, so there are 2e nodes.
- Mark a vertex as visited **when it is added to the queue**, not when it is removed. Otherwise it may be added twice.
- The DFS and BFS sequences depend on the order of the neighbours. State the order that you use.
- A spanning tree of a graph with n vertices has n − 1 edges, not n.
- A collision is not always an overflow: with s > 1 slots the home bucket may still have a free slot.
- In linear probing do not simply empty a bucket when a key is deleted. A later search would stop there too early.
- In a leftist tree compare the values of **shortest**, not the heights or the keys, before you exchange the subtrees.
:::

# 5.9 Practice (with answers)

:::panel
1. **How many edges does a complete undirected graph with 8 vertices have?** 8 × 7/2 = 28.
2. **An undirected graph has the degrees 2, 3, 3, 2, 4. How many edges does it have?** 14/2 = 7.
3. **How is the in-degree of vertex i found from the adjacency matrix of a digraph?** It is the sum of column i.
4. **Which data structures are used by DFS and BFS?** A stack (recursion) and a queue.
5. **A connected graph has 12 vertices and 20 edges. How many nontree edges are there?** 20 − 11 = 9.
6. **h(k) = k % 13. Which of the keys 18, 31, 44, 70 are synonyms?** 18, 31, 44 and 70 all give 5: all are synonyms.
7. **A table has 26 buckets with 2 slots and 39 pairs. Find the loading density.** 39/52 = 0.75.
8. **Find S_{n} of linear probing for α = 0.8.** ½[1 + 1/0.2] = 3.
9. **A directory has the depth 4. How many entries does it have?** 16.
10. **A leftist tree has shortest(root) = 4. What is the smallest number of nodes?** 2^{4} − 1 = 15.
:::

# Quick Revision

:::panel
- Graph G = (V, E). Undirected (u, v); directed <u, v>. Complete: n(n − 1)/2 edges. e = Σ degrees / 2.
- Adjacency matrix: n^{2} places. Adjacency lists: n + 2e. Multilists: one node for every edge.
- DFS: recursion or stack, like preorder. BFS: queue, like level order. O(n + e) with lists, O(n^{2}) with a matrix.
- Spanning tree: all vertices, n − 1 edges. Articulation point: root with two or more children, or low(w) ≥ dfn(u).
- Hash table: b buckets, s slots, α = n/(sb). Synonyms: same h(k). Collision: home bucket not empty. Overflow: home bucket full.
- Hash functions: division, mid-square, folding (shift, boundary), digit analysis.
- Open addressing: linear, quadratic, rehashing, random. Chaining: a list for every bucket.
- Dynamic hashing with a directory: double the directory, split one bucket. Directoryless: q and r, split bucket q.
- Priority queue: min or max element first. Double-ended: both.
- Leftist tree: shortest(left) ≥ shortest(right). Insert and delete min use meld: O(log n).
:::

# 5.10 Important Exam Questions

:::panel
1. Define a graph. Explain complete graph, subgraph, path, cycle, connected graph and degree with examples.
2. Explain the adjacency matrix and the adjacency list representation of a graph with examples.
3. Write the algorithms or C functions for depth first search and breadth first search, and trace them for a given graph.
4. What is a spanning tree? Explain depth first and breadth first spanning trees.
5. What is an articulation point? Explain how the biconnected components are found with dfn and low.
6. What is hashing? Explain the hash functions division, mid-square, folding and digit analysis with examples.
7. What are collision and overflow? Explain linear probing, quadratic probing, rehashing and chaining.
8. Insert the given keys into a hash table with linear probing and find the average number of comparisons.
9. What is dynamic hashing? Explain dynamic hashing using directories with an example.
10. Explain directoryless dynamic hashing.
11. What is a priority queue? Explain single-ended and double-ended priority queues.
12. Define a leftist tree. Explain the meld operation of two min leftist trees with an example.
:::
