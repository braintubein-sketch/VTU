---
code: BAD402
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 3
title: Informed Search and Logical Agents
syllabus: Informed Search Strategies: Heuristic functions, Greedy best first search, A* search, Heuristic Functions. Logical Agents: Knowledge-based agents, The Wumpus world, Logic, Propositional logic, Reasoning patterns in Propositional Logic. (Text book 1: Russell and Norvig, Artificial Intelligence, 3rd edition: 3.5, 3.6, 4.1, 4.2, 7.1, 7.2, 7.3, 7.4, 7.5)
---

# 3.1 Informed (Heuristic) Search Strategies

An **informed search** strategy uses **problem-specific knowledge** beyond the definition of the problem itself. It can find solutions more efficiently than an uninformed strategy.

The general approach is **best-first search**: a node is selected for expansion based on an **evaluation function f(n)**. The node with the **lowest** evaluation is expanded first. The frontier is a **priority queue** ordered by f. Most best-first algorithms include in f a **heuristic function**:

**h(n) = estimated cost of the cheapest path from the state at node n to a goal state**

- h depends only on the **state** at the node, not on the path to it.
- h is nonnegative, and **h(n) = 0 if n is a goal node**.
- Example: for a route to Hubballi, h(n) is the **straight-line distance** from the city n to Hubballi. It cannot be computed from the problem description itself; it needs extra knowledge.

| City | h (km) | City | h (km) |
|---|---|---|---|
| Bengaluru | 376 | Hassan | 283 |
| Tumakuru | 310 | Mysuru | 377 |
| Chitradurga | 186 | Mangaluru | 273 |
| Davanagere | 131 | Udupi | 228 |
| Shivamogga | 166 | Hubballi | 0 |

:::fig Road map with the straight-line distances h (km) to Hubballi
type: draw
size: 460 187
line 412 54 388 94 navy
line 412 54 300 18 navy
line 412 54 222 54 navy
line 388 94 296 122 navy
line 300 18 222 54 navy
line 222 54 80 42 navy
line 222 54 165 104 navy
line 296 122 200 148 navy
line 296 122 165 104 navy
line 200 148 105 170 navy
line 165 104 105 170 navy
line 80 42 48 92 navy
line 48 92 165 104 navy
poly 391 69 409 69 409 79 391 79 thin fill=white
text 400 71.4 "70" center size=6.4
poly 347 31 365 31 365 41 347 41 thin fill=white
text 356 33.4 "145" center size=6.4
poly 308 49 326 49 326 59 308 59 thin fill=white
text 317 51.4 "185" center size=6.4
poly 333 103 351 103 351 113 333 113 thin fill=white
text 342 105.4 "135" center size=6.4
poly 252 31 270 31 270 41 252 41 thin fill=white
text 261 33.4 "120" center size=6.4
poly 142 43 160 43 160 53 142 53 thin fill=white
text 151 45.4 "170" center size=6.4
poly 184.5 74 202.5 74 202.5 84 184.5 84 thin fill=white
text 193.5 76.4 "150" center size=6.4
poly 239 130 257 130 257 140 239 140 thin fill=white
text 248 132.4 "60" center size=6.4
poly 221.5 108 239.5 108 239.5 118 221.5 118 thin fill=white
text 230.5 110.4 "105" center size=6.4
poly 143.5 154 161.5 154 161.5 164 143.5 164 thin fill=white
text 152.5 156.4 "145" center size=6.4
poly 126 132 144 132 144 142 126 142 thin fill=white
text 135 134.4 "200" center size=6.4
poly 55 62 73 62 73 72 55 72 thin fill=white
text 64 64.4 "55" center size=6.4
poly 97.5 93 115.5 93 115.5 103 97.5 103 thin fill=white
text 106.5 95.4 "145" center size=6.4
poly 75 159 135 159 135 181 75 181 thin fill=green
text 105 171.9 "Hubballi" center bold size=7
text 105 162.4 "h = 0" center size=6.4
poly 170 137 230 137 230 159 170 159 thin fill=blue
text 200 149.9 "Davanagere" center bold size=7
text 200 140.4 "h = 131" center size=6.4
poly 266 111 326 111 326 133 266 133 thin fill=blue
text 296 123.9 "Chitradurga" center bold size=7
text 296 114.4 "h = 186" center size=6.4
poly 135 93 195 93 195 115 135 115 thin fill=blue
text 165 105.9 "Shivamogga" center bold size=7
text 165 96.4 "h = 166" center size=6.4
poly 18 81 78 81 78 103 18 103 thin fill=blue
text 48 93.9 "Udupi" center bold size=7
text 48 84.4 "h = 228" center size=6.4
poly 50 31 110 31 110 53 50 53 thin fill=blue
text 80 43.9 "Mangaluru" center bold size=7
text 80 34.4 "h = 273" center size=6.4
poly 192 43 252 43 252 65 192 65 thin fill=blue
text 222 55.9 "Hassan" center bold size=7
text 222 46.4 "h = 283" center size=6.4
poly 270 7 330 7 330 29 270 29 thin fill=blue
text 300 19.9 "Mysuru" center bold size=7
text 300 10.4 "h = 377" center size=6.4
poly 382 43 442 43 442 65 382 65 thin fill=pink
text 412 55.9 "Bengaluru" center bold size=7
text 412 46.4 "h = 376" center size=6.4
poly 358 83 418 83 418 105 358 105 thin fill=blue
text 388 95.9 "Tumakuru" center bold size=7
text 388 86.4 "h = 310" center size=6.4
:::

## 3.1.1 Greedy best-first search

Greedy best-first search tries to expand the node that is **closest to the goal**, because this is likely to lead to a solution quickly. It uses only the heuristic: **f(n) = h(n)**.

:::note Example 1 (greedy best-first search)
Find a path from Bengaluru to Hubballi with greedy best-first search.
| Step | Expanded (h) | Frontier with h |
|---|---|---|
| 1 | Bengaluru (376) | **Hassan 283**, Tumakuru 310, Mysuru 377 |
| 2 | Hassan (283) | **Shivamogga 166**, Mangaluru 273, Tumakuru 310, Mysuru 377 |
| 3 | Shivamogga (166) | **Hubballi 0**, Chitradurga 186, Udupi 228, Mangaluru 273, ... |
| 4 | Hubballi (0) | goal |
Path: **Bengaluru, Hassan, Shivamogga, Hubballi: 535 km**. It is found quickly, without expanding any node outside the path. But it is **not optimal**: the path through Tumakuru has 410 km. At each step the algorithm tries to get as close to the goal as it can, so it is called "greedy".
:::

**Properties:** not optimal. The tree-search version is **incomplete** even in a finite state space (it can go back and forth between two cities for ever). The graph-search version is complete in finite spaces. The worst-case time and space complexity is **O(b^{m})**. A good heuristic reduces it a lot.

## 3.1.2 A\* search

A\* (pronounced "A star") is the most widely known form of best-first search. It evaluates nodes by combining the cost to reach the node and the estimated cost to get from the node to the goal:

**f(n) = g(n) + h(n) = estimated cost of the cheapest solution through n**

- **g(n):** the path cost from the start node to node n;
- **h(n):** the estimated cost of the cheapest path from n to the goal.

The algorithm is the same as uniform-cost search, except that A\* uses g + h instead of g.

:::note Example 2 (A\* search on the road map)
Find the best path from Bengaluru to Hubballi with A\*.
| Step | Expanded | New nodes with f = g + h |
|---|---|---|
| 1 | Bengaluru, f = 376 | Tumakuru 70 + 310 = **380**; Hassan 185 + 283 = 468; Mysuru 145 + 377 = 522 |
| 2 | Tumakuru, f = 380 | Chitradurga 205 + 186 = **391** |
| 3 | Chitradurga, f = 391 | Davanagere 265 + 131 = **396**; Shivamogga 310 + 166 = 476 |
| 4 | Davanagere, f = 396 | Hubballi 410 + 0 = **410** |
| 5 | Hubballi, f = 410 | goal |
Path: **Bengaluru, Tumakuru, Chitradurga, Davanagere, Hubballi: 410 km**. It is optimal. A\* expands only 5 nodes; uniform-cost search expands 9.
:::

:::fig A* search tree for the road map (red: optimal path)
type: draw
size: 460 221
line 230 191 110 169 red
line 230 191 230 169 navy
line 230 191 350 169 navy
line 110 145 110 123 red
line 110 99 60 77 red
line 110 99 170 77 navy
line 60 53 60 31 red
poly 188 191 272 191 272 215 188 215 thin fill=blue
text 230 205.4 "Bengaluru" center bold size=6.8
text 230 194.4 "0 + 376 = 376" center size=6.4
poly 68 145 152 145 152 169 68 169 thin fill=blue
text 110 159.4 "Tumakuru" center bold size=6.8
text 110 148.4 "70 + 310 = 380" center size=6.4
poly 188 145 272 145 272 169 188 169 thin fill=white
text 230 159.4 "Hassan" center bold size=6.8
text 230 148.4 "185 + 283 = 468" center size=6.4
poly 308 145 392 145 392 169 308 169 thin fill=white
text 350 159.4 "Mysuru" center bold size=6.8
text 350 148.4 "145 + 377 = 522" center size=6.4
poly 68 99 152 99 152 123 68 123 thin fill=blue
text 110 113.4 "Chitradurga" center bold size=6.8
text 110 102.4 "205 + 186 = 391" center size=6.4
poly 18 53 102 53 102 77 18 77 thin fill=blue
text 60 67.4 "Davanagere" center bold size=6.8
text 60 56.4 "265 + 131 = 396" center size=6.4
poly 128 53 212 53 212 77 128 77 thin fill=white
text 170 67.4 "Shivamogga" center bold size=6.8
text 170 56.4 "310 + 166 = 476" center size=6.4
poly 18 7 102 7 102 31 18 31 thin fill=green
text 60 21.4 "Hubballi" center bold size=6.8
text 60 10.4 "410 + 0 = 410" center size=6.4
text 300 92.4 "each box: g + h = f" left bold size=7
poly 300 74 312 74 312 84 300 84 thin fill=blue
text 316 76.4 "expanded" left size=6.8
poly 300 58 312 58 312 68 300 68 thin fill=white
text 316 60.4 "on the frontier, not expanded" left size=6.8
poly 300 42 312 42 312 52 300 52 thin fill=green
text 316 44.4 "goal" left size=6.8
:::

## 3.1.3 Conditions for optimality: admissibility and consistency

- **Admissible heuristic:** it **never overestimates** the cost to reach the goal: h(n) ≤ h\*(n), the true cost. Admissible heuristics are optimistic. The straight-line distance is admissible, because the shortest path between two points is a straight line.
- **Consistent (monotone) heuristic:** for every node n and every successor n' generated by an action a:

**h(n) ≤ c(n, a, n') + h(n')**

This is a form of the **triangle inequality**: each side of a triangle cannot be longer than the sum of the other two sides.

:::fig Triangle inequality for a consistent heuristic
type: draw
size: 460 106.6
line 110 19.6 230 89.6 navy
line 230 89.6 350 19.6 navy
line 110 19.6 350 19.6 navy
circle 110 19.6 11 thin fill=blue
text 110 17 "n" center bold size=8
circle 230 89.6 11 thin fill=cream
text 230 87 "n'" center bold size=8
circle 350 19.6 11 thin fill=green
text 350 17 "G" center bold size=8
text 158 61 "c(n, a, n')" right bold size=7.4
text 304 61 "h(n')" left bold size=7.4
text 230 7 "h(n)" center bold size=7.4
:::

Every consistent heuristic is also admissible.

:::panel
**Optimality of A\*.** The **tree-search** version of A\* is optimal if h(n) is **admissible**. The **graph-search** version is optimal if h(n) is **consistent**.
:::

**Proof (tree search, h admissible).** Let C\* be the cost of the optimal solution, and let G2 be a goal node on the frontier that is not optimal. Then f(G2) = g(G2) + 0 > C\*. Let n be a node on the frontier that lies on an optimal path. Because h does not overestimate, f(n) = g(n) + h(n) ≤ C\*. So **f(n) ≤ C\* < f(G2)**. G2 will not be expanded before n, and A\* must return an optimal solution.

**Proof (graph search, h consistent).**

1. If h is consistent, the values of f along any path are **nondecreasing**: f(n') = g(n') + h(n') = g(n) + c(n, a, n') + h(n') ≥ g(n) + h(n) = f(n).
2. Whenever A\* selects a node n for expansion, the **optimal path to that node has been found**. Otherwise there would be another frontier node n' on the optimal path to n, with a lower f value, and it would have been selected first.

So the first goal node selected for expansion is an optimal solution.

**Contours.** Because f is nondecreasing, we can draw contours in the state space, like the contours of a map. Inside the contour of 400, all nodes have f ≤ 400. A\* expands **all nodes with f(n) < C\***, and perhaps some nodes on the contour f(n) = C\*. It expands **no node with f(n) > C\***; those subtrees are **pruned**.

A\* is **complete** (if b is finite and the step costs exceed some ε > 0), **optimal** and **optimally efficient**: no other optimal algorithm is guaranteed to expand fewer nodes with the same consistent heuristic. Its weakness is **memory**: it keeps all generated nodes.

:::note Example 3 (is the heuristic consistent?)
Check the consistency for (a) the step Bengaluru to Tumakuru and (b) the step Chitradurga to Davanagere.
(a) h(Bengaluru) = 376 ≤ 70 + 310 = 380. Yes. (b) h(Chitradurga) = 186 ≤ 60 + 131 = 191. Yes.
The condition holds for all the roads of the map in both directions, so h is consistent, and also admissible.
:::

**Python program: A\* search**

```
import heapq
roads = [("Bengaluru", "Tumakuru", 70), ("Bengaluru", "Mysuru", 145),
         ("Bengaluru", "Hassan", 185), ("Tumakuru", "Chitradurga", 135),
         ("Mysuru", "Hassan", 120), ("Hassan", "Mangaluru", 170),
         ("Hassan", "Shivamogga", 150), ("Chitradurga", "Davanagere", 60),
         ("Chitradurga", "Shivamogga", 105), ("Davanagere", "Hubballi", 145),
         ("Shivamogga", "Hubballi", 200), ("Mangaluru", "Udupi", 55),
         ("Udupi", "Shivamogga", 145)]
h = {"Bengaluru": 376, "Tumakuru": 310, "Chitradurga": 186, "Davanagere": 131,
     "Shivamogga": 166, "Hassan": 283, "Mysuru": 377, "Mangaluru": 273,
     "Udupi": 228, "Hubballi": 0}
graph = {}
for a, b, km in roads:
    graph.setdefault(a, {})[b] = km
    graph.setdefault(b, {})[a] = km

def astar(start, goal):
    frontier, explored = [(h[start], 0, [start])], set()
    while frontier:
        f, g, path = heapq.heappop(frontier)      # lowest f = g + h
        city = path[-1]
        if city in explored: continue
        print("expand", city, "g =", g, "h =", h[city], "f =", f)
        if city == goal: return path, g
        explored.add(city)
        for nxt, km in graph[city].items():
            if nxt not in explored:
                heapq.heappush(frontier, (g + km + h[nxt], g + km, path + [nxt]))

path, cost = astar("Bengaluru", "Hubballi")
print(" > ".join(path), cost, "km")
```

**Output:**

```
expand Bengaluru g = 0 h = 376 f = 376
expand Tumakuru g = 70 h = 310 f = 380
expand Chitradurga g = 205 h = 186 f = 391
expand Davanagere g = 265 h = 131 f = 396
expand Hubballi g = 410 h = 0 f = 410
Bengaluru > Tumakuru > Chitradurga > Davanagere > Hubballi 410 km
```

## 3.1.4 Memory-bounded heuristic search

- **Iterative-deepening A\* (IDA\*):** the cutoff is the **f-cost (g + h)** rather than the depth. At each iteration the cutoff value is the smallest f-cost of any node that exceeded the cutoff of the previous iteration.
- **Recursive best-first search (RBFS):** a recursive algorithm that uses only **linear space**. It keeps track of the f-value of the **best alternative path** from any ancestor of the current node. If the current node exceeds this limit, the recursion goes back to the alternative path. When it goes back, it replaces the f-value of each node along the path with the best f-value of its children (the **backed-up value**).
- **SMA\* (simplified memory-bounded A\*):** proceeds like A\* until the memory is full. Then it **drops the worst leaf node** (highest f-value) and backs up its value to its parent.

| Search | f(n) | Complete | Optimal | Memory |
|---|---|---|---|---|
| **Uniform-cost** | g(n) | Yes | Yes | Large |
| **Greedy best-first** | h(n) | Graph version in finite spaces | No | Large |
| **A\*** | g(n) + h(n) | Yes | Yes, with a consistent h | Large |
| **IDA\*, RBFS** | g(n) + h(n) | Yes | Yes, with an admissible h | Small |

# 3.2 Heuristic Functions

Two common heuristics for the 8-puzzle:

- **h1 = the number of misplaced tiles.** It is admissible, because any tile that is out of place must be moved at least once.
- **h2 = the sum of the distances of the tiles from their goal positions.** The distance is the number of horizontal and vertical squares, called **city-block or Manhattan distance**. It is admissible, because one move can bring one tile only one step closer to the goal.

:::fig A state of the 8-puzzle and the goal state
type: draw
size: 460 92.6
poly 109 64.6 131 64.6 131 86.6 109 86.6 thin fill=cream
text 120 72.4 "4" center bold size=9
poly 131 64.6 153 64.6 153 86.6 131 86.6 thin fill=cream
text 142 72.4 "1" center bold size=9
poly 153 64.6 175 64.6 175 86.6 153 86.6 thin fill=cream
text 164 72.4 "3" center bold size=9
poly 109 42.6 131 42.6 131 64.6 109 64.6 thin fill=cream
text 120 50.4 "7" center bold size=9
poly 131 42.6 153 42.6 153 64.6 131 64.6 thin fill=cream
text 142 50.4 "2" center bold size=9
poly 153 42.6 175 42.6 175 64.6 153 64.6 thin fill=cream
text 164 50.4 "6" center bold size=9
poly 109 20.6 131 20.6 131 42.6 109 42.6 thin fill=cream
text 120 28.4 "5" center bold size=9
poly 131 20.6 153 20.6 153 42.6 131 42.6 thin fill=cream
text 142 28.4 "8" center bold size=9
poly 153 20.6 175 20.6 175 42.6 153 42.6 thin fill=grey
poly 289 64.6 311 64.6 311 86.6 289 86.6 thin fill=cream
text 300 72.4 "1" center bold size=9
poly 311 64.6 333 64.6 333 86.6 311 86.6 thin fill=cream
text 322 72.4 "2" center bold size=9
poly 333 64.6 355 64.6 355 86.6 333 86.6 thin fill=cream
text 344 72.4 "3" center bold size=9
poly 289 42.6 311 42.6 311 64.6 289 64.6 thin fill=cream
text 300 50.4 "4" center bold size=9
poly 311 42.6 333 42.6 333 64.6 311 64.6 thin fill=cream
text 322 50.4 "5" center bold size=9
poly 333 42.6 355 42.6 355 64.6 333 64.6 thin fill=cream
text 344 50.4 "6" center bold size=9
poly 289 20.6 311 20.6 311 42.6 289 42.6 thin fill=cream
text 300 28.4 "7" center bold size=9
poly 311 20.6 333 20.6 333 42.6 311 42.6 thin fill=cream
text 322 28.4 "8" center bold size=9
poly 333 20.6 355 20.6 355 42.6 333 42.6 thin fill=grey
text 142 7 "state" center bold size=7.2
text 322 7 "goal state" center bold size=7.2
:::

:::note Example 4 (h1 and h2 for the 8-puzzle)
Find h1 and h2 for the state shown in the figure.

| Tile | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Sum |
|---|---|---|---|---|---|---|---|---|---|
| Misplaced? | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | **h1 = 5** |
| Distance | 1 | 1 | 0 | 1 | 2 | 0 | 1 | 0 | **h2 = 6** |
The true solution has **8** moves. Both heuristics are smaller than 8, so neither overestimates. The blank is not counted.
:::

:::note Example 5 (A\* on the 8-puzzle)
Solve the puzzle of Module 2 (first row 1, blank, 3; second row 4, 2, 5; third row 7, 8, 6) with A\* and h2.
Start: g = 0. The tiles 2, 5 and 6 are one step away: h2 = 3, f = 3.
Move the blank **down** (tile 2 goes up): h2 = 2, f = 1 + 2 = 3. The moves left and right give f = 1 + 4 = 5.
Move the blank **right** (tile 5 goes left): h2 = 1, f = 2 + 1 = 3.
Move the blank **down** (tile 6 goes up): h2 = 0, f = 3 + 0 = 3: **goal in 3 moves**.
A\* expands only the nodes on the solution path.
:::

## 3.2.1 The effect of heuristic accuracy on performance

One way to characterize the quality of a heuristic is the **effective branching factor b\***. If A\* generates N nodes for a problem with solution depth d, then b\* is the branching factor that a uniform tree of depth d would need in order to contain N + 1 nodes:

**N + 1 = 1 + b\* + (b\*)^{2} + ... + (b\*)^{d}**

A well-designed heuristic has a value of b\* **close to 1**.

:::note Example 6 (effective branching factor)
A\* finds a solution at depth 4 and generates 30 nodes. Find b\*.
31 = 1 + b\* + (b\*)^{2} + (b\*)^{3} + (b\*)^{4}. For b\* = 2: 1 + 2 + 4 + 8 + 16 = 31. So **b\* = 2**.
:::

The table shows our own test with a Python program: the average number of generated nodes for 16 to 20 random 8-puzzles at each depth.

| Depth d | Nodes: h = 0 | Nodes: h1 | Nodes: h2 | b\*: h = 0 | b\*: h1 | b\*: h2 |
|---|---|---|---|---|---|---|
| 4 | 37 | 10 | 10 | 2.14 | 1.40 | 1.39 |
| 8 | 307 | 32 | 21 | 1.86 | 1.31 | 1.21 |
| 12 | 2116 | 162 | 51 | 1.77 | 1.37 | 1.21 |
| 16 | 13199 | 965 | 224 | 1.71 | 1.42 | 1.28 |
| 20 | 60398 | 5437 | 641 | 1.66 | 1.45 | 1.28 |

For any node n, h2(n) ≥ h1(n). We say that **h2 dominates h1**. A\* with h2 never expands more nodes than A\* with h1 (except possibly for some nodes with f(n) = C\*). So it is **better to use a heuristic with higher values**, provided it is consistent and its computation is not too slow.

## 3.2.2 How to find admissible heuristics

1. **From relaxed problems.** A problem with **fewer restrictions on the actions** is a relaxed problem. The cost of an optimal solution to a relaxed problem is an admissible heuristic for the original problem. The rule of the 8-puzzle is: *a tile can move from square A to square B if A is adjacent to B and B is blank*. If we remove both conditions, we get h1. If we remove only the condition "B is blank", we get h2.
2. **From the maximum of several heuristics:** h(n) = max{h1(n), ..., hk(n)} is admissible if all the components are, and it dominates all of them.
3. **From subproblems: pattern databases.** Store the exact solution costs for every possible subproblem instance (for example, the tiles 1, 2, 3, 4 only).
4. **Learning from experience:** solve many puzzles and learn h from features of the states, for example h(n) = c1 x1(n) + c2 x2(n).

# 3.3 Local Search and Optimization

In many problems the **path to the goal is irrelevant**; only the final state matters (8-queens, layout of a chip, timetable). **Local search** algorithms use a **single current node** and generally move only to its **neighbours**. The paths are not kept. Two advantages: they use very **little memory**, and they often find reasonable solutions in very large or infinite (continuous) state spaces.

:::fig State-space landscape for hill climbing
type: draw
size: 460 149
arrow 20 19.6 456 19.6 navy
arrow 20 19.6 20 141.6 navy
pline 24.0 25.6 28.0 25.6 32.0 25.7 36.0 25.8 40.0 26 44.0 26.3 48.0 26.9 52.0 27.8 56.0 29.2 60.0 31.2 64.0 33.8 68.0 37.2 72.0 41.1 76.0 45.5 80.0 50 84.0 54 88.0 57.2 92.0 59.2 96.0 59.5 100.0 58.4 104.0 55.8 108.0 52.1 112.0 47.8 116.0 43.3 120.0 39.1 124.0 35.4 128.0 32.4 132.0 30.1 136.0 28.4 140.0 27.3 144.0 26.6 148.0 26.1 152.0 25.9 156.0 25.8 160.0 25.7 164.0 25.7 168.0 25.7 172.0 25.8 176.0 26 180.0 26.3 184.0 26.8 188.0 27.5 192.0 28.6 196.0 30.1 200.0 32.3 204.0 35.3 208.0 39.2 212.0 44.2 216.0 50.4 220.0 57.6 224.0 65.9 228.0 74.9 232.0 84.4 236.0 93.9 240.0 102.9 244.0 110.9 248.0 117.6 252.0 122.7 256.0 125.9 260.0 127 264.0 126 268.0 122.7 272.0 117.5 276.0 110.6 280.0 102.7 284.0 94.5 288.0 86.5 292.0 79.1 296.0 72.7 300.0 67.3 304.0 63 308.0 59.6 312.0 57 316.0 55 320.0 53.6 324.0 52.3 328.0 51.1 332.0 49.5 336.0 47.2 340.0 43.9 344.0 39.8 348.0 35.5 352.0 31.8 356.0 29.2 360.0 27.6 364.0 26.7 368.0 26.2 372.0 26 376.0 26 380.0 26.3 384.0 27.2 388.0 28.9 392.0 31.8 396.0 35.8 400.0 40.5 404.0 44.7 408.0 47.3 412.0 47.3 416.0 44.7 420.0 40.5 424.0 35.8 428.0 31.8 432.0 28.9 436.0 27.2 440.0 26.3 444.0 25.8 navy
text 260 132.4 "global maximum" center bold size=7
text 95 65 "local maximum" center bold size=7
text 326 59.3 "shoulder" center bold size=7
text 410 53 "local maximum" center bold size=7
dot 180 26.3
arrow 174 52.3 179 31.3 red
text 172 55.7 "current state" center size=6.8
text 238 7 "state space" center italic size=7
text 26 137 "objective function" left italic size=7
:::

**1. Hill climbing (steepest ascent).** A loop that continually moves in the direction of increasing value and stops at a **peak**, where no neighbour has a higher value.

```
function HILL-CLIMBING(problem) returns a state that is a local maximum
    current = MAKE-NODE(problem.INITIAL-STATE)
    loop do
        neighbour = a highest-valued successor of current
        if neighbour.VALUE <= current.VALUE then return current.STATE
        current = neighbour
```

It often gets stuck for three reasons:

- **Local maximum:** a peak that is higher than each of its neighbours but lower than the global maximum.
- **Ridge:** a sequence of local maxima that is difficult to navigate.
- **Plateau:** a flat area, which can be a flat local maximum or a **shoulder**, from which progress is possible.

**Remedies:** sideways moves; **stochastic** hill climbing (choose at random among the uphill moves); **first-choice** hill climbing; **random-restart** hill climbing (start again from a new random state until a goal is found).

**2. Simulated annealing.** Annealing is the process of heating a metal and cooling it gradually. The algorithm picks a **random** move. If the move improves the situation, it is always accepted. Otherwise it is accepted with the probability **e^{ΔE/T}**, where ΔE < 0 is the change of the value and T is the "temperature". T decreases with time, so bad moves are more likely at the start.

**3. Local beam search.** Keeps **k states** rather than one. At each step all the successors of all k states are generated, and the k best are selected from the complete list.

**4. Genetic algorithms.** A successor state is generated by combining **two parent states**. Steps: initial population, **fitness function**, **selection**, **crossover** and **mutation**.

:::fig Genetic algorithm: crossover and mutation of two 8-queens states
type: draw
size: 460 89
text 94 77 "parents" center bold size=7.2
text 238 77 "crossover" center bold size=7.2
text 382 77 "mutation" center bold size=7.2
poly 50.5 53.1 61.5 53.1 61.5 66.1 50.5 66.1 thin fill=blue
text 56 57.1 "1" center bold size=7
poly 61.5 53.1 72.5 53.1 72.5 66.1 61.5 66.1 thin fill=blue
text 67 57.1 "6" center bold size=7
poly 72.5 53.1 83.5 53.1 83.5 66.1 72.5 66.1 thin fill=blue
text 78 57.1 "2" center bold size=7
poly 83.5 53.1 94.5 53.1 94.5 66.1 83.5 66.1 thin fill=blue
text 89 57.1 "5" center bold size=7
poly 94.5 53.1 105.5 53.1 105.5 66.1 94.5 66.1 thin fill=blue
text 100 57.1 "7" center bold size=7
poly 105.5 53.1 116.5 53.1 116.5 66.1 105.5 66.1 thin fill=blue
text 111 57.1 "4" center bold size=7
poly 116.5 53.1 127.5 53.1 127.5 66.1 116.5 66.1 thin fill=blue
text 122 57.1 "8" center bold size=7
poly 127.5 53.1 138.5 53.1 138.5 66.1 127.5 66.1 thin fill=blue
text 133 57.1 "3" center bold size=7
poly 50.5 21.1 61.5 21.1 61.5 34.1 50.5 34.1 thin fill=cream
text 56 25.1 "5" center bold size=7
poly 61.5 21.1 72.5 21.1 72.5 34.1 61.5 34.1 thin fill=cream
text 67 25.1 "3" center bold size=7
poly 72.5 21.1 83.5 21.1 83.5 34.1 72.5 34.1 thin fill=cream
text 78 25.1 "1" center bold size=7
poly 83.5 21.1 94.5 21.1 94.5 34.1 83.5 34.1 thin fill=cream
text 89 25.1 "7" center bold size=7
poly 94.5 21.1 105.5 21.1 105.5 34.1 94.5 34.1 thin fill=cream
text 100 25.1 "2" center bold size=7
poly 105.5 21.1 116.5 21.1 116.5 34.1 105.5 34.1 thin fill=cream
text 111 25.1 "8" center bold size=7
poly 116.5 21.1 127.5 21.1 127.5 34.1 116.5 34.1 thin fill=cream
text 122 25.1 "6" center bold size=7
poly 127.5 21.1 138.5 21.1 138.5 34.1 127.5 34.1 thin fill=cream
text 133 25.1 "4" center bold size=7
poly 194.5 53.1 205.5 53.1 205.5 66.1 194.5 66.1 thin fill=blue
text 200 57.1 "1" center bold size=7
poly 205.5 53.1 216.5 53.1 216.5 66.1 205.5 66.1 thin fill=blue
text 211 57.1 "6" center bold size=7
poly 216.5 53.1 227.5 53.1 227.5 66.1 216.5 66.1 thin fill=blue
text 222 57.1 "2" center bold size=7
poly 227.5 53.1 238.5 53.1 238.5 66.1 227.5 66.1 thin fill=cream
text 233 57.1 "7" center bold size=7
poly 238.5 53.1 249.5 53.1 249.5 66.1 238.5 66.1 thin fill=cream
text 244 57.1 "2" center bold size=7
poly 249.5 53.1 260.5 53.1 260.5 66.1 249.5 66.1 thin fill=cream
text 255 57.1 "8" center bold size=7
poly 260.5 53.1 271.5 53.1 271.5 66.1 260.5 66.1 thin fill=cream
text 266 57.1 "6" center bold size=7
poly 271.5 53.1 282.5 53.1 282.5 66.1 271.5 66.1 thin fill=cream
text 277 57.1 "4" center bold size=7
poly 194.5 21.1 205.5 21.1 205.5 34.1 194.5 34.1 thin fill=cream
text 200 25.1 "5" center bold size=7
poly 205.5 21.1 216.5 21.1 216.5 34.1 205.5 34.1 thin fill=cream
text 211 25.1 "3" center bold size=7
poly 216.5 21.1 227.5 21.1 227.5 34.1 216.5 34.1 thin fill=cream
text 222 25.1 "1" center bold size=7
poly 227.5 21.1 238.5 21.1 238.5 34.1 227.5 34.1 thin fill=blue
text 233 25.1 "5" center bold size=7
poly 238.5 21.1 249.5 21.1 249.5 34.1 238.5 34.1 thin fill=blue
text 244 25.1 "7" center bold size=7
poly 249.5 21.1 260.5 21.1 260.5 34.1 249.5 34.1 thin fill=blue
text 255 25.1 "4" center bold size=7
poly 260.5 21.1 271.5 21.1 271.5 34.1 260.5 34.1 thin fill=blue
text 266 25.1 "8" center bold size=7
poly 271.5 21.1 282.5 21.1 282.5 34.1 271.5 34.1 thin fill=blue
text 277 25.1 "3" center bold size=7
poly 338.5 53.1 349.5 53.1 349.5 66.1 338.5 66.1 thin fill=blue
text 344 57.1 "1" center bold size=7
poly 349.5 53.1 360.5 53.1 360.5 66.1 349.5 66.1 thin fill=blue
text 355 57.1 "6" center bold size=7
poly 360.5 53.1 371.5 53.1 371.5 66.1 360.5 66.1 thin fill=blue
text 366 57.1 "2" center bold size=7
poly 371.5 53.1 382.5 53.1 382.5 66.1 371.5 66.1 thin fill=cream
text 377 57.1 "7" center bold size=7
poly 382.5 53.1 393.5 53.1 393.5 66.1 382.5 66.1 thin fill=cream
text 388 57.1 "2" center bold size=7
poly 393.5 53.1 404.5 53.1 404.5 66.1 393.5 66.1 thin fill=cream
text 399 57.1 "8" center bold size=7
poly 404.5 53.1 415.5 53.1 415.5 66.1 404.5 66.1 thin fill=cream
text 410 57.1 "6" center bold size=7
poly 415.5 53.1 426.5 53.1 426.5 66.1 415.5 66.1 thin fill=cream
text 421 57.1 "4" center bold size=7
poly 338.5 21.1 349.5 21.1 349.5 34.1 338.5 34.1 thin fill=cream
text 344 25.1 "5" center bold size=7
poly 349.5 21.1 360.5 21.1 360.5 34.1 349.5 34.1 thin fill=cream
text 355 25.1 "3" center bold size=7
poly 360.5 21.1 371.5 21.1 371.5 34.1 360.5 34.1 thin fill=cream
text 366 25.1 "1" center bold size=7
poly 371.5 21.1 382.5 21.1 382.5 34.1 371.5 34.1 thin fill=blue
text 377 25.1 "5" center bold size=7
poly 382.5 21.1 393.5 21.1 393.5 34.1 382.5 34.1 thin fill=blue
text 388 25.1 "7" center bold size=7
poly 393.5 21.1 404.5 21.1 404.5 34.1 393.5 34.1 thin fill=pink
text 399 25.1 "2" center bold size=7
poly 404.5 21.1 415.5 21.1 415.5 34.1 404.5 34.1 thin fill=blue
text 410 25.1 "8" center bold size=7
poly 415.5 21.1 426.5 21.1 426.5 34.1 415.5 34.1 thin fill=blue
text 421 25.1 "3" center bold size=7
line 83.5 17.6 83.5 69.6 dash
text 83.5 7 "crossover point" center italic size=6.4
arrow 142 43.6 186 43.6 navy
arrow 286 43.6 330 43.6 navy
:::

**Local search in continuous spaces:** the **gradient** of the objective function gives the magnitude and the direction of the steepest slope. Steepest ascent updates x ← x + α ∇f(x), where α is the step size. The **Newton-Raphson** method finds the points where the gradient is zero.

:::note Example 7 (simulated annealing)
A move makes the value worse by 3 (ΔE = −3). Find the probability of accepting it at T = 10 and at T = 1.
T = 10: e^{−0.3} = **0.74**. T = 1: e^{−3} = **0.05**. At a high temperature most of the bad moves are accepted; at a low temperature almost none.
:::

# 3.4 Practical Programs with Heuristics

**(a) Best-first search on the missionaries and cannibals problem.** Three missionaries and three cannibals must cross a river with a boat that holds one or two people. The cannibals must never outnumber the missionaries on either bank, if there are missionaries there. State: (missionaries, cannibals, boat) on the left bank; the boat is 1 on the left bank and 0 on the right.

```
import heapq
def safe(m, c):                       # m, c = number on the left bank
    return (0 <= m <= 3 and 0 <= c <= 3 and (m == 0 or m >= c)
            and (m == 3 or 3 - m >= 3 - c))

def h(state): return state[0] + state[1]      # people still on the left bank

def best_first(start, goal):
    frontier, seen = [(h(start), [start])], {start}
    while frontier:
        _, path = heapq.heappop(frontier)     # lowest h
        m, c, boat = path[-1]
        if path[-1] == goal: return path
        d = -1 if boat == 1 else 1            # boat 1 = left bank
        for a, b in ((1, 0), (2, 0), (0, 1), (0, 2), (1, 1)):
            new = (m + d * a, c + d * b, 1 - boat)
            if safe(new[0], new[1]) and new not in seen:
                seen.add(new)
                heapq.heappush(frontier, (h(new), path + [new]))

path = best_first((3, 3, 1), (0, 0, 0))
for state in path: print(state, end=" ")
print("\nCrossings:", len(path) - 1)
```

**Output:**

```
(3, 3, 1) (2, 2, 0) (3, 2, 1) (3, 0, 0) (3, 1, 1) (1, 1, 0) (2, 2, 1) (0, 2, 0) (0, 3, 1) (0, 1, 0) (0, 2, 1) (0, 0, 0) 
Crossings: 11
```

**(b) The 8-queens problem with random-restart hill climbing.** The heuristic is the number of pairs of queens that attack each other.

```
import random
def attacks(q):                       # q[c] = row of the queen in column c
    n = len(q)
    return sum(q[i] == q[j] or abs(q[i] - q[j]) == j - i
               for i in range(n) for j in range(i + 1, n))

def hill_climb(n):
    q = [random.randrange(n) for _ in range(n)]
    while True:
        best = min(((attacks(q[:c] + [r] + q[c+1:]), c, r)
                    for c in range(n) for r in range(n) if r != q[c]))
        if best[0] >= attacks(q): return q, attacks(q)   # no better neighbour
        q[best[1]] = best[2]

random.seed(3)
tries, h = 0, 1
while h > 0:                          # random restart
    q, h = hill_climb(8)
    tries += 1
    print("Try", tries, q, "attacking pairs =", h)
```

**Output:**

```
Try 1 [6, 3, 5, 7, 2, 0, 7, 4] attacking pairs = 2
Try 2 [3, 1, 7, 2, 6, 2, 0, 5] attacking pairs = 1
Try 3 [6, 1, 5, 2, 0, 3, 7, 4] attacking pairs = 0
```

**(c) Travelling salesperson problem with the nearest-neighbour heuristic.** Always go to the nearest city that has not been visited yet.

```
D = [[0, 12, 10, 19, 8], [12, 0, 3, 7, 6], [10, 3, 0, 2, 20],
     [19, 7, 2, 0, 4], [8, 6, 20, 4, 0]]

def length(t): return sum(D[t[i]][t[(i + 1) % len(t)]] for i in range(len(t)))

def nearest_neighbour(start):
    tour, left = [start], set(range(len(D))) - {start}
    while left:
        nxt = min(left, key=lambda c: D[tour[-1]][c])
        tour.append(nxt); left.remove(nxt)
    return tour

for s in range(5):
    t = nearest_neighbour(s)
    print("start", s, "tour", t, "length", length(t))
```

**Output:**

```
start 0 tour [0, 4, 3, 2, 1] length 29
start 1 tour [1, 2, 3, 4, 0] length 29
start 2 tour [2, 3, 4, 1, 0] length 34
start 3 tour [3, 2, 1, 4, 0] length 38
start 4 tour [4, 3, 2, 1, 0] length 29
```

A check of all possible tours shows that the shortest tour has the length 29. The heuristic finds it from the starts 0, 1 and 4, but not from 2 and 3. A greedy heuristic is fast, but it does not guarantee the best tour.

## 3.4.1 Problem reduction and the AO\* algorithm

Some problems can be split into **subproblems that must all be solved**. They are represented by an **AND-OR graph**: an **OR** node is solved if one of its successors is solved; an **AND** arc (drawn with a line across the branches) needs all its successors.

**AO\* algorithm (outline):**

1. Start with the initial node and its estimate h.
2. Follow the **marked best arcs** from the start and expand one of the unsolved nodes found there. Compute h for its successors.
3. **Revise the costs** upwards: cost of an arc = the sum of (cost of the branch + cost of the successor) over all its branches. Mark the best arc at every ancestor. Label a node SOLVED if all the nodes on its best arc are solved.
4. Repeat until the start node is SOLVED, or until its cost is too high.

:::fig AO* on an AND-OR graph (red: marked best arcs, green: solved nodes)
type: draw
size: 460 131
line 82 113.6 42 73.6 red
line 82 113.6 94 73.6 thin
line 82 113.6 130 73.6 thin
pline 87.7 94.4 89.1 94.9 90.5 95.5 91.8 96.2 93.0 96.9 94.2 97.8 95.3 98.7 96.4 99.7 97.4 100.8 thin
circle 82 113.6 8.5 thin fill=blue
text 82 111 "A" center bold size=7
text 93 119 "4" left bold size=6.6
circle 42 73.6 8.5 thin fill=blue
text 42 71 "B" center bold size=7
text 31 79 "3" right bold size=6.6
circle 94 73.6 8.5 thin fill=blue
text 94 71 "C" center bold size=7
text 105 79 "2" left bold size=6.6
circle 130 73.6 8.5 thin fill=blue
text 130 71 "D" center bold size=7
text 141 79 "1" left bold size=6.6
text 82 7 "step 1: B is marked" center bold size=7
line 232 113.6 192 73.6 thin
line 232 113.6 244 73.6 red
line 232 113.6 280 73.6 red
line 192 73.6 174 31.6 thin
line 192 73.6 206 31.6 red
pline 237.7 94.4 239.1 94.9 240.5 95.5 241.8 96.2 243.0 96.9 244.2 97.8 245.3 98.7 246.4 99.7 247.4 100.8 thin
circle 232 113.6 8.5 thin fill=blue
text 232 111 "A" center bold size=7
text 243 119 "5" left bold size=6.6
circle 192 73.6 8.5 thin fill=blue
text 192 71 "B" center bold size=7
text 181 79 "5" right bold size=6.6
circle 244 73.6 8.5 thin fill=blue
text 244 71 "C" center bold size=7
text 255 79 "2" left bold size=6.6
circle 280 73.6 8.5 thin fill=blue
text 280 71 "D" center bold size=7
text 291 79 "1" left bold size=6.6
circle 174 31.6 8.5 thin fill=blue
text 174 29 "G" center bold size=7
text 163 37 "5" right bold size=6.6
circle 206 31.6 8.5 thin fill=blue
text 206 29 "H" center bold size=7
text 195 37 "4" right bold size=6.6
text 232 7 "step 2: C, D are marked" center bold size=7
line 384 113.6 344 73.6 thin
line 384 113.6 396 73.6 red
line 384 113.6 432 73.6 red
line 344 73.6 326 31.6 thin
line 344 73.6 358 31.6 red
line 396 73.6 384 31.6 red
line 396 73.6 408 31.6 red
line 432 73.6 432 31.6 red
pline 389.7 94.4 391.1 94.9 392.5 95.5 393.8 96.2 395.0 96.9 396.2 97.8 397.3 98.7 398.4 99.7 399.4 100.8 thin
pline 391.6 58.2 392.7 57.9 393.8 57.8 394.9 57.6 396.0 57.6 397.1 57.6 398.2 57.8 399.3 57.9 400.4 58.2 thin
circle 384 113.6 8.5 thin fill=green
text 384 111 "A" center bold size=7
text 395 119 "5" left bold size=6.6
circle 344 73.6 8.5 thin fill=blue
text 344 71 "B" center bold size=7
text 333 79 "5" right bold size=6.6
circle 396 73.6 8.5 thin fill=green
text 396 71 "C" center bold size=7
text 407 79 "2" left bold size=6.6
circle 432 73.6 8.5 thin fill=green
text 432 71 "D" center bold size=7
text 443 79 "1" left bold size=6.6
circle 326 31.6 8.5 thin fill=blue
text 326 29 "G" center bold size=7
text 315 37 "5" right bold size=6.6
circle 358 31.6 8.5 thin fill=blue
text 358 29 "H" center bold size=7
text 347 37 "4" right bold size=6.6
circle 384 31.6 8.5 thin fill=green
text 384 29 "I" center bold size=7
text 395 37 "0" left bold size=6.6
circle 408 31.6 8.5 thin fill=green
text 408 29 "J" center bold size=7
text 419 37 "0" left bold size=6.6
circle 432 31.6 8.5 thin fill=green
text 432 29 "K" center bold size=7
text 443 37 "0" left bold size=6.6
text 384 7 "step 3: A is solved" center bold size=7
:::

:::note Example 8 (AO\*)
Every branch costs 1. A has an OR branch to B (h = 3) and an AND arc to C (h = 2) and D (h = 1). B leads to G (h = 5) or H (h = 4). C has an AND arc to the solved nodes I and J (h = 0). D leads to the solved node K (h = 0). Apply AO\*.

**Step 1:** through B: 1 + 3 = **4**; through C and D: (1 + 2) + (1 + 1) = 5. Mark B.
**Step 2:** expand B: min(1 + 5, 1 + 4) = 5. The cost through B becomes 1 + 5 = 6. Now 5 < 6, so the mark moves to the AND arc C, D.
**Step 3:** expand C: (1 + 0) + (1 + 0) = 2, solved. Expand D: 1 + 0 = 1, solved.
**Result:** A is solved with the cost (1 + 2) + (1 + 1) = **5** through C and D.
:::

# 3.5 Logical Agents: Knowledge-Based Agents

The central component of a **knowledge-based agent** is its **knowledge base (KB)**: a set of **sentences** in a **knowledge representation language**. A sentence that is taken as given, without being derived, is an **axiom**.

- **TELL:** adds new sentences to the knowledge base.
- **ASK:** queries what is known. When one ASKs a question, the answer should **follow from** what has been TELLed. This is done by **inference**: deriving new sentences from old.

:::fig A knowledge-based agent
type: draw
size: 460 99
poly 145 7 315 7 315 93 145 93 thin fill=white
text 230 81.4 "agent" center bold size=7.4
poly 160 52 300 52 300 72 160 72 thin fill=cream
text 230 59.4 "inference engine" center bold size=7.2
poly 160 14 300 14 300 38 160 38 thin fill=blue
text 230 23.4 "knowledge base (sentences)" center bold size=7.2
arrow 200 38.5 200 51.5 navy
arrow 260 51.5 260 38.5 navy
poly 15 37 85 37 85 63 15 63 thin fill=green
text 50 47.5 "environment" center bold size=7
poly 375 37 445 37 445 63 375 63 thin fill=green
text 410 47.5 "environment" center bold size=7
arrow 86 50 144 50 navy
text 114 54.4 "percepts" center size=6.8
text 114 37.4 "TELL" center bold size=7
arrow 316 50 374 50 navy
text 345 54.4 "action" center size=6.8
text 345 37.4 "ASK" center bold size=7
:::

```
function KB-AGENT(percept) returns an action
    persistent: KB, a knowledge base
                t, a counter, initially 0, indicating time
    TELL(KB, MAKE-PERCEPT-SENTENCE(percept, t))
    action = ASK(KB, MAKE-ACTION-QUERY(t))
    TELL(KB, MAKE-ACTION-SENTENCE(action, t))
    t = t + 1
    return action
```

- **Knowledge level:** we need to specify only what the agent knows and what its goals are, in order to determine its behaviour.
- **Implementation level:** the data structures and algorithms that are used.
- **Declarative approach:** TELL the agent what it needs to know, sentence by sentence. **Procedural approach:** encode the desired behaviour directly as program code. A successful agent often combines both.

# 3.6 The Wumpus World

The **Wumpus world** is a cave with rooms connected by passageways. Somewhere in the cave is the **Wumpus**, a beast that eats anyone who enters its room. Some rooms have bottomless **pits**. There is also a heap of **gold**.

- **Performance measure:** +1000 for climbing out of the cave with the gold; −1000 for falling into a pit or being eaten by the Wumpus; −1 for each action; −10 for using the arrow.
- **Environment:** a 4 × 4 grid of rooms. The agent starts in the square [1,1], facing to the right. The gold and the Wumpus are placed at random in other squares. Each square other than the start can be a pit with probability 0.2.
- **Actuators:** Forward, TurnLeft by 90°, TurnRight by 90°, Grab, Shoot (one arrow only, in a straight line), Climb (only from [1,1]).
- **Sensors:** stench, breeze, glitter, bump and scream.

| Percept | Meaning |
|---|---|
| **Stench** | The Wumpus is in a directly (not diagonally) adjacent square |
| **Breeze** | A pit is in a directly adjacent square |
| **Glitter** | The gold is in this square |
| **Bump** | The agent has walked into a wall |
| **Scream** | The Wumpus has been killed |

The percepts are given as a list, for example [Stench, Breeze, None, None, None].

**Character of the environment:** discrete, static, single-agent, sequential, deterministic, and **partially observable** (the main difficulty).

:::fig A cave of the Wumpus world
type: draw
size: 460 166.6
text 150 7 "1" center size=7
text 124 32 "1" center size=7
poly 132 16.6 168 16.6 168 52.6 132 52.6 thin fill=green
text 150 32 "START" center bold size=6.6
poly 132 52.6 168 52.6 168 88.6 132 88.6 thin fill=white
text 150 68 "breeze" center italic size=6.6
poly 132 88.6 168 88.6 168 124.6 132 124.6 thin fill=grey
text 150 104 "PIT" center bold size=6.6
poly 132 124.6 168 124.6 168 160.6 132 160.6 thin fill=white
text 150 140 "breeze" center italic size=6.6
text 186 7 "2" center size=7
text 124 68 "2" center size=7
poly 168 16.6 204 16.6 204 52.6 168 52.6 thin fill=white
text 186 32 "stench" center italic size=6.6
poly 168 52.6 204 52.6 204 88.6 168 88.6 thin fill=white
poly 168 88.6 204 88.6 204 124.6 168 124.6 thin fill=cream
text 186 109 "GOLD" center bold size=6.6
text 186 99 "breeze" center italic size=6.6
poly 168 124.6 204 124.6 204 160.6 168 160.6 thin fill=white
text 186 140 "breeze" center italic size=6.6
text 222 7 "3" center size=7
text 124 104 "3" center size=7
poly 204 16.6 240 16.6 240 52.6 204 52.6 thin fill=pink
text 222 32 "Wumpus" center bold size=6.6
poly 204 52.6 240 52.6 240 88.6 204 88.6 thin fill=white
text 222 68 "stench" center italic size=6.6
poly 204 88.6 240 88.6 240 124.6 204 124.6 thin fill=white
text 222 104 "breeze" center italic size=6.6
poly 204 124.6 240 124.6 240 160.6 204 160.6 thin fill=grey
text 222 140 "PIT" center bold size=6.6
text 258 7 "4" center size=7
text 124 140 "4" center size=7
poly 240 16.6 276 16.6 276 52.6 240 52.6 thin fill=white
text 258 32 "stench" center italic size=6.6
poly 240 52.6 276 52.6 276 88.6 240 88.6 thin fill=white
text 258 68 "breeze" center italic size=6.6
poly 240 88.6 276 88.6 276 124.6 240 124.6 thin fill=grey
text 258 104 "PIT" center bold size=6.6
poly 240 124.6 276 124.6 276 160.6 240 160.6 thin fill=white
text 258 140 "breeze" center italic size=6.6
text 300 114 "Stench:" left bold size=7
text 338 114 "next to the Wumpus" left size=7
text 300 98 "Breeze:" left bold size=7
text 338 98 "next to a pit" left size=7
text 300 82 "Glitter:" left bold size=7
text 338 82 "in the square of the gold" left size=7
:::

:::note Example 9 (reasoning in the Wumpus world)
Show how a careful agent finds the gold in the cave of the figure. [x,y] is column x, row y.
| Square | Percept | Conclusion |
|---|---|---|
| [1,1] | nothing | [1,2] and [2,1] are safe |
| [2,1] | stench, no breeze | The Wumpus is in [2,2] or [3,1]. No pit in [2,2] or [3,1] |
| [1,1], then [1,2] | breeze, no stench | No Wumpus in [2,2], so **the Wumpus is in [3,1]**. A pit is in [1,3] or [2,2]; [2,2] has no pit, so **the pit is in [1,3]** |
| [2,2] | nothing | Safe. [3,2] and [2,3] are safe too |
| [2,3] | breeze, **glitter** | Grab the gold, and go back through [2,2] and [2,1] |
The agent combines knowledge gained at different times and in different places, and also uses the **lack** of a percept. This is logical reasoning.
**Score:** the agent needs 18 actions (forward, turns, grab, climb): 1000 − 18 = **982**.
:::

# 3.7 Logic

- **Syntax:** specifies all the sentences that are well formed. "x + y = 4" is well formed, "x4y+ =" is not.
- **Semantics:** defines the **truth** of each sentence with respect to each **possible world**. "x + y = 4" is true in a world where x is 2 and y is 2.
- **Model:** a mathematical abstraction of a possible world. If a sentence α is true in model m, we say that **m satisfies α** or m is a model of α. M(α) is the set of all models of α.
- **Entailment:** a sentence follows logically from another sentence. **α ⊨ β** if and only if, in every model in which α is true, β is also true: **M(α) ⊆ M(β)**. Example: x = 0 entails xy = 0.
- **Logical inference:** if an inference algorithm i can derive α from KB, we write **KB ⊢ α** (derived by i).
- **Sound (truth-preserving):** the algorithm derives only entailed sentences.
- **Complete:** the algorithm can derive any sentence that is entailed.
- **Grounding:** the connection between the logical reasoning and the real environment. The agent's sensors create it.

:::fig Entailment: every model of the KB is also a model of the sentence
type: draw
size: 460 115.6
poly 215 63.6 214.3 69.6 212.1 75.5 208.5 81.2 203.6 86.6 197.4 91.6 190.1 96.1 181.7 100.1 172.5 103.4 162.5 106.1 152 108 141.1 109.2 130 109.6 118.9 109.2 108 108 97.5 106.1 87.5 103.4 78.3 100.1 69.9 96.1 62.6 91.6 56.4 86.6 51.5 81.2 47.9 75.5 45.7 69.6 45 63.6 45.7 57.6 47.9 51.7 51.5 46 56.4 40.6 62.6 35.6 69.9 31.1 78.3 27.1 87.5 23.8 97.5 21.1 108 19.2 118.9 18 130 17.6 141.1 18 152 19.2 162.5 21.1 172.5 23.8 181.7 27.1 190.1 31.1 197.4 35.6 203.6 40.6 208.5 46 212.1 51.7 214.3 57.6 thin fill=white
text 130 61.1 "" center bold size=7
poly 176 53.6 175.6 56.6 174.4 59.6 172.5 62.4 169.8 65.1 166.5 67.6 162.5 69.9 158 71.8 153 73.5 147.6 74.8 141.9 75.8 136 76.4 130 76.6 124 76.4 118.1 75.8 112.4 74.8 107 73.5 102 71.8 97.5 69.9 93.5 67.6 90.2 65.1 87.5 62.4 85.6 59.6 84.4 56.6 84 53.6 84.4 50.6 85.6 47.6 87.5 44.8 90.2 42.1 93.5 39.6 97.5 37.3 102 35.4 107 33.7 112.4 32.4 118.1 31.4 124 30.8 130 30.6 136 30.8 141.9 31.4 147.6 32.4 153 33.7 158 35.4 162.5 37.3 166.5 39.6 169.8 42.1 172.5 44.8 174.4 47.6 175.6 50.6 thin fill=blue
text 130 51.1 "" center bold size=7
text 130 93 "M(β): models of β" center bold size=7
text 130 51 "M(KB)" center bold size=7.4
text 130 7 "KB entails β" center bold size=7.2
poly 400 63.6 399.5 68.3 398.1 72.9 395.8 77.4 392.6 81.6 388.6 85.5 383.9 89.1 378.5 92.2 372.5 94.8 366 96.9 359.2 98.4 352.2 99.3 345 99.6 337.8 99.3 330.8 98.4 324 96.9 317.5 94.8 311.5 92.2 306.1 89.1 301.4 85.5 297.4 81.6 294.2 77.4 291.9 72.9 290.5 68.3 290 63.6 290.5 58.9 291.9 54.3 294.2 49.8 297.4 45.6 301.4 41.7 306.1 38.1 311.5 35 317.5 32.4 324 30.3 330.8 28.8 337.8 27.9 345 27.6 352.2 27.9 359.2 28.8 366 30.3 372.5 32.4 378.5 35 383.9 38.1 388.6 41.7 392.6 45.6 395.8 49.8 398.1 54.3 399.5 58.9 thin fill=white
text 345 61.1 "" center bold size=7
poly 355 57.6 354.5 61.5 353.1 65.4 350.8 69.1 347.6 72.6 343.6 75.9 338.9 78.8 333.5 81.4 327.5 83.6 321 85.3 314.2 86.6 307.2 87.3 300 87.6 292.8 87.3 285.8 86.6 279 85.3 272.5 83.6 266.5 81.4 261.1 78.8 256.4 75.9 252.4 72.6 249.2 69.1 246.9 65.4 245.5 61.5 245 57.6 245.5 53.7 246.9 49.8 249.2 46.1 252.4 42.6 256.4 39.3 261.1 36.4 266.5 33.8 272.5 31.6 279 29.9 285.8 28.6 292.8 27.9 300 27.6 307.2 27.9 314.2 28.6 321 29.9 327.5 31.6 333.5 33.8 338.9 36.4 343.6 39.3 347.6 42.6 350.8 46.1 353.1 49.8 354.5 53.7 thin fill=blue
text 300 55.1 "" center bold size=7
pline 400.0 63.6 399.5 68.6 397.9 73.5 395.2 78.2 391.6 82.7 387.1 86.7 381.8 90.4 375.8 93.4 369.1 96 362.0 97.8 354.6 99.1 346.9 99.6 339.3 99.4 331.7 98.5 324.4 97 317.5 94.8 311.1 92 305.4 88.6 300.5 84.8 296.4 80.5 293.3 75.9 291.2 71.1 290.1 66.1 290.1 61.1 291.2 56.1 293.3 51.3 296.4 46.7 300.5 42.4 305.4 38.6 311.1 35.2 317.5 32.4 324.4 30.2 331.7 28.7 339.3 27.8 346.9 27.6 354.6 28.1 362.0 29.4 369.1 31.2 375.8 33.8 381.8 36.8 387.1 40.5 391.6 44.5 395.2 49 397.9 53.7 399.5 58.6 400.0 63.6 thin
text 372 71 "M(γ)" center bold size=7.4
text 276 55 "M(KB)" center bold size=7.4
text 330 7 "KB does not entail γ" center bold size=7.2
:::

:::note Example 10 (model checking)
The agent of Example 9 has visited [1,1] (nothing) and [1,2] (breeze) only. Does the KB entail (a) "there is no pit in [2,1]" and (b) "there is no pit in [2,2]"?
The unknown squares are [1,3], [2,1], [2,2], so there are 2^{3} = 8 models. No breeze in [1,1] means: no pit in [2,1]. The breeze in [1,2] means: a pit in [1,3] or [2,2] or both. The KB is true in **3 models**:
| Pit in [1,3] | Pit in [2,1] | Pit in [2,2] | (a) | (b) |
|---|---|---|---|---|
| yes | no | no | true | true |
| no | no | yes | true | false |
| yes | no | yes | true | false |
(a) is true in every model of the KB: **KB ⊨ (a)**. (b) is not true in every model: **KB does not entail (b)**.
:::

**Python program: model checking for Example 10**

```
from itertools import product
def KB(P13, P21, P22):                # True = there is a pit in that square
    B11, B12 = False, True            # percepts: no breeze in [1,1], breeze in [1,2]
    return B11 == P21 and B12 == (P13 or P22)

queries = {"no pit in [2,1]": lambda P13, P21, P22: not P21,
           "no pit in [2,2]": lambda P13, P21, P22: not P22}
models = [m for m in product([True, False], repeat=3) if KB(*m)]
print("KB is true in", len(models), "of 8 models")
for name, alpha in queries.items():
    print(name, "- entailed:", all(alpha(*m) for m in models))
```

**Output:**

```
KB is true in 3 of 8 models
no pit in [2,1] - entailed: True
no pit in [2,2] - entailed: False
```

# 3.8 Propositional Logic

## 3.8.1 Syntax

An **atomic sentence** consists of a single **proposition symbol** that can be true or false. **Complex sentences** are constructed with **logical connectives**.

| Connective | Name | Example | Read |
|---|---|---|---|
| ¬ | Negation | ¬P | not P |
| ∧ | Conjunction | P ∧ Q | P and Q |
| ∨ | Disjunction | P ∨ Q | P or Q |
| ⇒ | Implication (premise ⇒ conclusion) | P ⇒ Q | if P then Q |
| ⇔ | Biconditional | P ⇔ Q | P if and only if Q |

Order of precedence, from the highest to the lowest: **¬, ∧, ∨, ⇒, ⇔**. A **literal** is an atomic sentence (positive) or a negated atomic sentence (negative).

```
Sentence        ->  AtomicSentence | ComplexSentence
AtomicSentence  ->  True | False | P | Q | R | ...
ComplexSentence ->  ( Sentence ) | not Sentence
                 |  Sentence and Sentence | Sentence or Sentence
                 |  Sentence implies Sentence | Sentence iff Sentence
```

## 3.8.2 Semantics

| P | Q | ¬P | P ∧ Q | P ∨ Q | P ⇒ Q | P ⇔ Q |
|---|---|---|---|---|---|---|
| F | F | T | F | F | T | T |
| F | T | T | F | T | T | F |
| T | F | F | F | T | F | F |
| T | T | F | T | T | T | T |

An implication is false only if the premise is true and the conclusion is false. "If it is a holiday, the college is closed" is not made false by a working day.

## 3.8.3 A simple knowledge base for the Wumpus world

P_{x,y} is true if there is a pit in [x,y]. B_{x,y} is true if the agent perceives a breeze in [x,y].

- R1: ¬P_{1,1}
- R2: B_{1,1} ⇔ (P_{1,2} ∨ P_{2,1})
- R3: B_{1,2} ⇔ (P_{1,1} ∨ P_{1,3} ∨ P_{2,2})
- R4: ¬B_{1,1} (percept)
- R5: B_{1,2} (percept)

**Inference by enumeration (truth-table method):** check every model. With n symbols there are 2^{n} models: time **O(2^{n})**, space O(n). It is sound and complete, but slow. Propositional entailment is co-NP-complete.

## 3.8.4 Equivalence, validity and satisfiability

- **Logical equivalence:** α ≡ β if they are true in the same set of models, that is, α ⊨ β and β ⊨ α.
- **Validity:** a sentence is valid if it is true in **all** models (a **tautology**), for example P ∨ ¬P. **Deduction theorem:** α ⊨ β if and only if (α ⇒ β) is valid.
- **Satisfiability:** a sentence is satisfiable if it is true in **some** model. The SAT problem was the first problem proved to be NP-complete.
- **Proof by contradiction:** α ⊨ β if and only if **(α ∧ ¬β) is unsatisfiable**.

| Equivalence | Name |
|---|---|
| (α ∧ β) ≡ (β ∧ α), (α ∨ β) ≡ (β ∨ α) | Commutativity |
| ¬(¬α) ≡ α | Double negation |
| (α ⇒ β) ≡ (¬β ⇒ ¬α) | Contraposition |
| (α ⇒ β) ≡ (¬α ∨ β) | Implication elimination |
| (α ⇔ β) ≡ ((α ⇒ β) ∧ (β ⇒ α)) | Biconditional elimination |
| ¬(α ∧ β) ≡ (¬α ∨ ¬β), ¬(α ∨ β) ≡ (¬α ∧ ¬β) | De Morgan |
| (α ∧ (β ∨ γ)) ≡ ((α ∧ β) ∨ (α ∧ γ)) | Distributivity |

:::note Example 11 (valid, satisfiable or unsatisfiable?)
(a) ((P ⇒ Q) ∧ P) ⇒ Q (b) ((P ⇒ Q) ∧ Q) ⇒ P (c) P ∧ (P ⇒ Q) ∧ ¬Q
(a) **Valid**: this is Modus Ponens. (b) **Satisfiable but not valid**: it is false for P = F, Q = T. (c) **Unsatisfiable**: P and P ⇒ Q give Q, which contradicts ¬Q.
:::

:::note Example 12 (counting models)
There are four symbols A, B, C, D. How many models do these sentences have? (a) B ∨ C (b) ¬A ∨ ¬B ∨ ¬C ∨ ¬D (c) (A ⇒ B) ∧ A ∧ ¬B ∧ C ∧ D
There are 2^{4} = 16 models in all. (a) B ∨ C is false only if both are false: 4 models. So 16 − 4 = **12**. (b) False only if all four are true: **15**. (c) A and A ⇒ B give B, which contradicts ¬B: **0**.
:::

# 3.9 Reasoning Patterns in Propositional Logic

**Theorem proving** applies rules of inference directly to the sentences of the KB, without looking at the models. If the number of models is large but the proof is short, this is more efficient.

## 3.9.1 Inference rules

- **Modus Ponens:** from **α ⇒ β** and **α**, infer **β**.
- **And-Elimination:** from **α ∧ β**, infer **α**.
- All the logical equivalences can be used as inference rules, for example biconditional elimination.

**Monotonicity:** the set of entailed sentences can only increase when information is added to the KB.

:::note Example 13 (proof with inference rules)
Use R2 and R4 of section 3.8.3 to prove ¬P_{2,1}.
R6: (B_{1,1} ⇒ (P_{1,2} ∨ P_{2,1})) ∧ ((P_{1,2} ∨ P_{2,1}) ⇒ B_{1,1}), biconditional elimination from R2.
R7: (P_{1,2} ∨ P_{2,1}) ⇒ B_{1,1}, And-Elimination from R6.
R8: ¬B_{1,1} ⇒ ¬(P_{1,2} ∨ P_{2,1}), contraposition of R7.
R9: ¬(P_{1,2} ∨ P_{2,1}), Modus Ponens with R8 and R4.
R10: ¬P_{1,2} ∧ ¬P_{2,1}, De Morgan. And-Elimination gives **¬P_{2,1}**.
:::

## 3.9.2 Resolution

**Unit resolution:** from l_{1} ∨ ... ∨ l_{k} and m, where l_{i} and m are **complementary literals** (one is the negation of the other), infer the clause without l_{i}.

**Full resolution rule:** from **(A ∨ B)** and **(¬B ∨ C)** infer **(A ∨ C)**. The new clause contains all the literals of the two clauses except the two complementary literals. Multiple copies of a literal are removed (**factoring**).

Resolution is **sound**. Combined with a complete search algorithm, it gives a **complete** inference procedure. It applies only to **clauses** (disjunctions of literals), so every sentence must be converted into **conjunctive normal form (CNF)**: a conjunction of clauses.

**Conversion to CNF:**

1. Eliminate ⇔: replace α ⇔ β with (α ⇒ β) ∧ (β ⇒ α).
2. Eliminate ⇒: replace α ⇒ β with ¬α ∨ β.
3. Move ¬ inwards (double negation, De Morgan).
4. Distribute ∨ over ∧.

:::note Example 14 (conversion to CNF)
Convert (a) B ⇔ (P ∨ Q) and (b) (P ⇒ Q) ⇒ R into CNF.
(a) Step 1: (B ⇒ (P ∨ Q)) ∧ ((P ∨ Q) ⇒ B). Step 2: (¬B ∨ P ∨ Q) ∧ (¬(P ∨ Q) ∨ B). Step 3: (¬B ∨ P ∨ Q) ∧ ((¬P ∧ ¬Q) ∨ B). Step 4: **(¬B ∨ P ∨ Q) ∧ (¬P ∨ B) ∧ (¬Q ∨ B)**.
(b) ¬(¬P ∨ Q) ∨ R = (P ∧ ¬Q) ∨ R = **(P ∨ R) ∧ (¬Q ∨ R)**.
:::

**Resolution algorithm.** To show that KB ⊨ α, we show that **(KB ∧ ¬α) is unsatisfiable**. Convert KB ∧ ¬α into CNF. Resolve pairs of clauses with complementary literals and add each new clause. Stop when

- no new clauses can be added: KB does **not** entail α; or
- two clauses resolve to the **empty clause** (a contradiction): KB **entails** α.

```
function PL-RESOLUTION(KB, alpha) returns true or false
    clauses = the set of clauses in the CNF of KB and not alpha
    new = { }
    loop do
        for each pair of clauses Ci, Cj in clauses do
            resolvents = PL-RESOLVE(Ci, Cj)
            if resolvents contains the empty clause then return true
            new = new union resolvents
        if new is a subset of clauses then return false
        clauses = clauses union new
```

:::note Example 15 (resolution proof in the Wumpus world)
The KB contains B_{1,2} ⇔ (P_{1,3} ∨ P_{2,2}), B_{1,2} and ¬P_{2,2}. Prove P_{1,3} by resolution.
Clauses: (1) ¬B_{1,2} ∨ P_{1,3} ∨ P_{2,2} (2) ¬P_{1,3} ∨ B_{1,2} (3) ¬P_{2,2} ∨ B_{1,2} (4) B_{1,2} (5) ¬P_{2,2} and the negated goal (6) ¬P_{1,3}.
(1) and (4): (7) P_{1,3} ∨ P_{2,2}. (7) and (5): (8) P_{1,3}. (8) and (6): **empty clause**. So P_{1,3} is proved: the pit is in [1,3].
:::

:::fig Resolution tree of Example 15
type: draw
size: 460 146
line 90 122.5 150 99.5 navy
line 220 122.5 180 99.5 navy
line 165 82.5 220 61.5 navy
line 310 122.5 250 61.5 navy
line 235 44.5 280 23.5 navy
line 400 122.5 310 23.5 navy
poly 35 123 145 123 145 140 35 140 thin fill=white
text 90 129 "¬B12 or P13 or P22" center bold size=7
poly 190 123 250 123 250 140 190 140 thin fill=white
text 220 129 "B12" center bold size=7
poly 280 123 340 123 340 140 280 140 thin fill=white
text 310 129 "¬P22" center bold size=7
poly 352 123 448 123 448 140 352 140 thin fill=pink
text 400 129 "¬P13 (negated goal)" center bold size=7
poly 125 83 205 83 205 100 125 100 thin fill=blue
text 165 89 "P13 or P22" center bold size=7
poly 205 45 265 45 265 62 205 62 thin fill=blue
text 235 51 "P13" center bold size=7
poly 255 7 335 7 335 24 255 24 thin fill=green
text 295 13 "empty clause" center bold size=7
:::

:::note Example 16 (resolution with sentences in words)
If it rains, the match is cancelled. If the match is cancelled, Ravi studies. Ravi does not study. Prove that it does not rain.
R: it rains; C: cancelled; S: Ravi studies. Clauses: (1) ¬R ∨ C (2) ¬C ∨ S (3) ¬S and the negated goal (4) R.
(1) and (4): C. With (2): S. With (3): **empty clause**. So ¬R is proved.
:::

## 3.9.3 Horn clauses and definite clauses

- **Definite clause:** a disjunction of literals of which **exactly one is positive**: ¬A ∨ ¬B ∨ C. It can be written as an implication: (A ∧ B) ⇒ C. The premise is the **body** and the conclusion is the **head**. A single positive literal is a **fact**.
- **Horn clause:** a disjunction of literals of which **at most one is positive**.
- **Goal clause:** a clause with **no positive literal**.

For Horn clauses, inference can be done with **forward chaining** and **backward chaining**, whose steps are natural and easy for humans to follow. Deciding entailment takes a time that is **linear** in the size of the KB.

## 3.9.4 Forward chaining

It determines if a single symbol q (the query) is entailed by a KB of definite clauses. It begins from the known **facts**. If all the premises of an implication are known, its conclusion is added to the known facts. It goes on until q is added or until no further inferences can be made.

```
function PL-FC-ENTAILS?(KB, q) returns true or false
    count = a table, count[c] is the number of symbols in the premise of c
    inferred = a table, inferred[s] is initially false for all symbols
    agenda = a queue of symbols, initially the symbols known to be true
    while agenda is not empty do
        p = POP(agenda)
        if p = q then return true
        if inferred[p] = false then
            inferred[p] = true
            for each clause c in KB where p is in c.PREMISE do
                decrement count[c]
                if count[c] = 0 then add c.CONCLUSION to agenda
    return false
```

:::fig AND-OR graph of the knowledge base of Example 17
type: draw
size: 460 167
arrow 230 129.5 230 142.5 navy
arrow 301.3 87.9 238.7 116.1 navy
arrow 177.1 72.4 222.9 113.6 navy
arrow 179.4 67.2 300.6 82.8 navy
arrow 274.8 24.2 305.2 75.8 navy
arrow 261.5 20.2 178.5 61.8 navy
arrow 107.7 21.5 162.3 60.5 navy
circle 230 152 9 thin fill=pink
text 230 149.4 "Q" center bold size=8
circle 230 120 9 thin fill=blue
text 230 117.4 "E" center bold size=8
circle 310 84 9 thin fill=blue
text 310 81.4 "D" center bold size=8
circle 170 66 9 thin fill=blue
text 170 63.4 "C" center bold size=8
circle 270 16 9 thin fill=green
text 270 13.4 "A" center bold size=8
circle 100 16 9 thin fill=green
text 100 13.4 "B" center bold size=8
pline 217.4 108.6 220.5 105.9 224.3 104 228.4 103.1 232.6 103.2 236.7 104.4 240.3 106.5 243.3 109.4 245.5 113 thin
pline 293.1 81.8 293.5 79.9 294.1 78.1 294.8 76.3 295.8 74.6 297.0 73.1 298.3 71.7 299.8 70.4 301.4 69.3 thin
pline 156.2 56.1 159.1 52.9 162.8 50.6 167.0 49.3 171.3 49.1 175.6 49.9 179.5 51.9 182.8 54.8 185.2 58.4 thin
text 346 57.4 "arc = all premises" left italic size=6.8
text 346 47.4 "are needed (AND)" left italic size=6.8
text 290 13.4 "facts: A, B" left size=6.8
text 246 149.4 "query" left size=6.8
:::

:::note Example 17 (forward and backward chaining)
KB: (1) A ∧ B ⇒ C (2) A ∧ C ⇒ D (3) C ∧ D ⇒ E (4) E ⇒ Q. Facts: A, B. Prove Q.

**Forward chaining:** A and B make the premise of (1) true: add **C**. A and C: rule (2) gives **D**. C and D: rule (3) gives **E**. Rule (4) gives **Q**. Proved.
**Backward chaining:** goal Q needs E (rule 4). E needs C and D (rule 3). C needs A and B (rule 1): both are facts, so C is true. D needs A and C (rule 2): A is a fact and C is already proved, so D is true. So E is true, and Q is true.
:::

Forward chaining is **sound** and **complete**: it derives every entailed atomic sentence. It is **data-driven** reasoning.

## 3.9.5 Backward chaining

It works **backward from the query q**. If q is known to be true, no work is needed. Otherwise it finds those implications whose conclusion is q. If all the premises of one of them can be proved true (by backward chaining), then q is true. It is **goal-directed** reasoning, useful for questions such as "What shall I do now?" or "Where are my keys?".

| Point | Forward chaining | Backward chaining |
|---|---|---|
| Starts from | Facts | Goal (query) |
| Reasoning | Data-driven | Goal-directed |
| Direction | Premises to conclusion | Conclusion to premises |
| Work | May derive facts that are not needed | Touches only relevant facts; often less than linear cost |
| Used in | Monitoring, configuration, object recognition | Diagnosis, question answering, Prolog |

# 3.10 Practice (with answers)

:::panel
1. **What is f(n) in greedy search and in A\*?** h(n); g(n) + h(n).
2. **When is a heuristic admissible?** When it never overestimates the cost to the goal.
3. **g = 120, h = 80. Find f in A\*.** 200.
4. **h(n) = 90, c(n, a, n') = 30, h(n') = 50. Is h consistent here?** No, because 90 > 30 + 50 = 80.
5. **Which heuristic is better, h1 or h2 of the 8-puzzle?** h2, because it dominates h1.
6. **Name two problems of hill climbing.** Local maxima and plateaux (also ridges).
7. **What does a breeze mean in the Wumpus world?** There is a pit in at least one directly adjacent square.
8. **When is P ⇒ Q false?** Only when P is true and Q is false.
9. **Convert P ⇒ (Q ∧ R) into CNF.** (¬P ∨ Q) ∧ (¬P ∨ R).
10. **Resolve (A ∨ ¬B) and (B ∨ C).** A ∨ C.
:::

# Quick Revision

:::panel
- Best-first search: lowest f(n) first. Greedy: f = h. A\*: f = g + h.
- Admissible: h ≤ true cost. Consistent: h(n) ≤ c + h(n').
- A\* is complete, optimal and optimally efficient, but uses much memory.
- 8-puzzle: h1 = misplaced tiles, h2 = Manhattan distance; h2 dominates h1.
- Local search: hill climbing, simulated annealing, beam search, genetic algorithms.
- KB agent: TELL and ASK. Wumpus world: stench, breeze, glitter, bump, scream.
- Entailment: M(α) ⊆ M(β). Sound: only entailed. Complete: all entailed.
- CNF: remove ⇔, remove ⇒, move ¬ inwards, distribute ∨ over ∧.
- Resolution: KB ∧ ¬α gives the empty clause.
- Forward chaining: from facts. Backward chaining: from the goal.
:::

# 3.11 Important Exam Questions

:::panel
1. What is a heuristic function? Explain greedy best-first search with an example.
2. Explain the A\* algorithm with an example. Prove that it is optimal.
3. Explain admissible and consistent heuristics.
4. Explain the heuristics h1 and h2 for the 8-puzzle, dominance and the effective branching factor.
5. How are admissible heuristics found from relaxed problems?
6. Explain hill climbing and its problems. Explain simulated annealing.
7. Explain the AO\* algorithm with an example.
8. Explain the knowledge-based agent with its program.
9. Give the PEAS description of the Wumpus world. Explain how the agent reasons in it.
10. Explain the syntax and semantics of propositional logic. Define entailment, validity and satisfiability.
11. Convert sentences into CNF and explain the resolution algorithm with an example.
12. Explain forward chaining and backward chaining for propositional definite clauses.
:::
