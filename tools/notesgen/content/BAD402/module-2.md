---
code: BAD402
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 2
title: Problem Solving and Uninformed Search
syllabus: Problem-solving: Problem-solving agents, Example problems, Searching for Solutions. Uninformed Search Strategies: Breadth First search, Depth First Search, Iterative deepening depth first search. (Text book 1: Russell and Norvig, Artificial Intelligence, 3rd edition: 3.1, 3.2, 3.3, 3.4)
---

# 2.1 Problem-Solving Agents

A reflex agent cannot work well when the mapping from states to actions is too large to store. A **problem-solving agent** is a kind of **goal-based agent**: it decides what to do by finding **sequences of actions** that lead to desirable states. It uses **atomic** representations: a state is a whole, without visible internal structure.

The agent works in four phases:

1. **Goal formulation:** based on the current situation and the performance measure, decide which states are goals. A goal limits the objectives and helps to organize the behaviour.
2. **Problem formulation:** decide which **actions and states** to consider, given a goal.
3. **Search:** look for a sequence of actions that reaches the goal. The search takes a problem as input and returns a **solution** in the form of an action sequence.
4. **Execution:** carry out the actions one after the other.

:::fig The four phases of a problem-solving agent
type: draw
size: 460 54.6
poly 23 18.6 107 18.6 107 48.6 23 48.6 thin fill=pink
text 65 35.2 "goal" center bold size=7.4
text 65 26.6 "formulation" center bold size=7.4
text 65 7 "which states?" center italic size=6.8
poly 133 18.6 217 18.6 217 48.6 133 48.6 thin fill=cream
text 175 35.2 "problem" center bold size=7.4
text 175 26.6 "formulation" center bold size=7.4
text 175 7 "which actions?" center italic size=6.8
arrow 108 33.6 132 33.6 navy
poly 243 18.6 327 18.6 327 48.6 243 48.6 thin fill=blue
text 285 30.9 "search" center bold size=7.4
text 285 7 "which sequence?" center italic size=6.8
arrow 218 33.6 242 33.6 navy
poly 353 18.6 437 18.6 437 48.6 353 48.6 thin fill=green
text 395 30.9 "execution" center bold size=7.4
text 395 7 "act" center italic size=6.8
arrow 328 33.6 352 33.6 navy
:::

```
function SIMPLE-PROBLEM-SOLVING-AGENT(percept) returns an action
    persistent: seq, an action sequence, initially empty
                state, a description of the current world state
                goal, a goal, initially null
                problem, a problem formulation
    state = UPDATE-STATE(state, percept)
    if seq is empty then
        goal = FORMULATE-GOAL(state)
        problem = FORMULATE-PROBLEM(state, goal)
        seq = SEARCH(problem)
        if seq = failure then return a null action
    action = FIRST(seq)
    seq = REST(seq)
    return action
```

While the agent executes the solution, it **ignores its percepts**, because it knows in advance what they will be. This is called an **open-loop** system. It is possible only if the environment is **observable, discrete, known and deterministic**.

## 2.1.1 Well-defined problems and solutions

A problem is defined formally by **five components**. We use this example: *an agent is in Bengaluru and must reach Hubballi by road.*

:::fig A simplified road map (approximate distances in km)
type: draw
size: 460 180
line 412 50.5 388 90.5 navy
line 412 50.5 300 14.5 navy
line 412 50.5 222 50.5 navy
line 388 90.5 296 118.5 navy
line 300 14.5 222 50.5 navy
line 222 50.5 80 38.5 navy
line 222 50.5 165 100.5 navy
line 296 118.5 200 144.5 navy
line 296 118.5 165 100.5 navy
line 200 144.5 105 166.5 navy
line 165 100.5 105 166.5 navy
line 80 38.5 48 88.5 navy
line 48 88.5 165 100.5 navy
poly 391 65.5 409 65.5 409 75.5 391 75.5 thin fill=white
text 400 67.9 "70" center size=6.4
poly 347 27.5 365 27.5 365 37.5 347 37.5 thin fill=white
text 356 29.9 "145" center size=6.4
poly 308 45.5 326 45.5 326 55.5 308 55.5 thin fill=white
text 317 47.9 "185" center size=6.4
poly 333 99.5 351 99.5 351 109.5 333 109.5 thin fill=white
text 342 101.9 "135" center size=6.4
poly 252 27.5 270 27.5 270 37.5 252 37.5 thin fill=white
text 261 29.9 "120" center size=6.4
poly 142 39.5 160 39.5 160 49.5 142 49.5 thin fill=white
text 151 41.9 "170" center size=6.4
poly 184.5 70.5 202.5 70.5 202.5 80.5 184.5 80.5 thin fill=white
text 193.5 72.9 "150" center size=6.4
poly 239 126.5 257 126.5 257 136.5 239 136.5 thin fill=white
text 248 128.9 "60" center size=6.4
poly 221.5 104.5 239.5 104.5 239.5 114.5 221.5 114.5 thin fill=white
text 230.5 106.9 "105" center size=6.4
poly 143.5 150.5 161.5 150.5 161.5 160.5 143.5 160.5 thin fill=white
text 152.5 152.9 "145" center size=6.4
poly 126 128.5 144 128.5 144 138.5 126 138.5 thin fill=white
text 135 130.9 "200" center size=6.4
poly 55 58.5 73 58.5 73 68.5 55 68.5 thin fill=white
text 64 60.9 "55" center size=6.4
poly 97.5 89.5 115.5 89.5 115.5 99.5 97.5 99.5 thin fill=white
text 106.5 91.9 "145" center size=6.4
poly 75 159 135 159 135 174 75 174 thin fill=green
text 105 164 "Hubballi" center bold size=7
poly 170 137 230 137 230 152 170 152 thin fill=blue
text 200 142 "Davanagere" center bold size=7
poly 266 111 326 111 326 126 266 126 thin fill=blue
text 296 116 "Chitradurga" center bold size=7
poly 135 93 195 93 195 108 135 108 thin fill=blue
text 165 98 "Shivamogga" center bold size=7
poly 18 81 78 81 78 96 18 96 thin fill=blue
text 48 86 "Udupi" center bold size=7
poly 50 31 110 31 110 46 50 46 thin fill=blue
text 80 36 "Mangaluru" center bold size=7
poly 192 43 252 43 252 58 192 58 thin fill=blue
text 222 48 "Hassan" center bold size=7
poly 270 7 330 7 330 22 270 22 thin fill=blue
text 300 12 "Mysuru" center bold size=7
poly 382 43 442 43 442 58 382 58 thin fill=pink
text 412 48 "Bengaluru" center bold size=7
poly 358 83 418 83 418 98 358 98 thin fill=blue
text 388 88 "Tumakuru" center bold size=7
:::

1. **Initial state:** the state that the agent starts in: In(Bengaluru).
2. **Actions:** ACTIONS(s) returns the set of actions that are **applicable** in s. From In(Bengaluru): {Go(Tumakuru), Go(Hassan), Go(Mysuru)}.
3. **Transition model:** what each action does. RESULT(s, a) returns the state that results from doing action a in state s: RESULT(In(Bengaluru), Go(Hassan)) = In(Hassan). A state that can be reached by a single action is a **successor**.
4. **Goal test:** determines whether a given state is a goal: {In(Hubballi)}. Sometimes the goal is an abstract property, such as "checkmate" in chess.
5. **Path cost:** a function that assigns a numeric cost to each path. It is the sum of the **step costs c(s, a, s')**. Here it is the length in kilometres.

Terms:

- The initial state, the actions and the transition model together define the **state space**: the set of all states that can be reached from the initial state. It forms a directed **graph**: the nodes are states and the links are actions.
- A **path** is a sequence of states connected by actions.
- A **solution** is an action sequence that leads from the initial state to a goal state.
- An **optimal solution** has the lowest path cost among all solutions.

:::note Example 1 (path cost)
Find the path cost of (a) Bengaluru, Hassan, Shivamogga, Hubballi and (b) Bengaluru, Tumakuru, Chitradurga, Davanagere, Hubballi. Which path is better?
(a) 185 + 150 + 200 = **535 km**. (b) 70 + 135 + 60 + 145 = **410 km**.
Path (b) is better, although it has more steps. It is in fact the **optimal** solution.
:::

## 2.1.2 Formulating problems: abstraction

The state In(Bengaluru) leaves out the weather, the traffic and the other people in the bus, because they are irrelevant to the problem of finding a route. The process of **removing detail from a representation** is called **abstraction**. Actions are abstracted too: we do not mention turning the steering wheel by one degree.

- An abstraction is **valid** if any abstract solution can be expanded into a solution in the more detailed world.
- It is **useful** if carrying out each of the actions in the solution is easier than the original problem.

A good abstraction removes as much detail as possible, while it stays valid and the abstract actions are easy to carry out.

# 2.2 Example Problems

A **toy problem** illustrates or exercises various problem-solving methods. It has a concise, exact description. A **real-world problem** is one whose solutions people actually care about.

## 2.2.1 The vacuum world

- **States:** the agent is in one of 2 locations, and each may contain dirt or not: 2 × 2^{2} = **8 states**. In general, n locations give **n × 2^{n}** states.
- **Initial state:** any state.
- **Actions:** Left, Right, Suck.
- **Transition model:** the actions have their expected effects. Left in the leftmost square, Right in the rightmost square and Suck in a clean square have no effect.
- **Goal test:** are all the squares clean?
- **Path cost:** each step costs 1.

:::fig State space of the vacuum world
type: draw
size: 460 175.4
poly 66 142 100 142 100 168 66 168 thin fill=white
poly 100 142 134 142 134 168 100 168 thin fill=white
text 60 160.4 "1" right bold size=6.6
circle 75 147 1.7 thin fill=grey
circle 83 147 1.7 thin fill=grey
circle 91 147 1.7 thin fill=grey
circle 109 147 1.7 thin fill=grey
circle 117 147 1.7 thin fill=grey
circle 125 147 1.7 thin fill=grey
circle 83 159 5 thin fill=pink
poly 196 142 230 142 230 168 196 168 thin fill=white
poly 230 142 264 142 264 168 230 168 thin fill=white
text 190 160.4 "2" right bold size=6.6
circle 205 147 1.7 thin fill=grey
circle 213 147 1.7 thin fill=grey
circle 221 147 1.7 thin fill=grey
circle 239 147 1.7 thin fill=grey
circle 247 147 1.7 thin fill=grey
circle 255 147 1.7 thin fill=grey
circle 247 159 5 thin fill=pink
poly 66 97 100 97 100 123 66 123 thin fill=white
poly 100 97 134 97 134 123 100 123 thin fill=white
text 60 115.4 "5" right bold size=6.6
circle 109 102 1.7 thin fill=grey
circle 117 102 1.7 thin fill=grey
circle 125 102 1.7 thin fill=grey
circle 83 114 5 thin fill=pink
poly 196 97 230 97 230 123 196 123 thin fill=white
poly 230 97 264 97 264 123 230 123 thin fill=white
text 190 115.4 "6" right bold size=6.6
circle 239 102 1.7 thin fill=grey
circle 247 102 1.7 thin fill=grey
circle 255 102 1.7 thin fill=grey
circle 247 114 5 thin fill=pink
poly 66 52 100 52 100 78 66 78 thin fill=white
poly 100 52 134 52 134 78 100 78 thin fill=white
text 60 70.4 "3" right bold size=6.6
circle 75 57 1.7 thin fill=grey
circle 83 57 1.7 thin fill=grey
circle 91 57 1.7 thin fill=grey
circle 83 69 5 thin fill=pink
poly 196 52 230 52 230 78 196 78 thin fill=white
poly 230 52 264 52 264 78 230 78 thin fill=white
text 190 70.4 "4" right bold size=6.6
circle 205 57 1.7 thin fill=grey
circle 213 57 1.7 thin fill=grey
circle 221 57 1.7 thin fill=grey
circle 247 69 5 thin fill=pink
poly 66 7 100 7 100 33 66 33 thin fill=white
poly 100 7 134 7 134 33 100 33 thin fill=white
text 60 25.4 "7" right bold size=6.6
circle 83 24 5 thin fill=pink
poly 196 7 230 7 230 33 196 33 thin fill=white
poly 230 7 264 7 264 33 230 33 thin fill=white
text 190 25.4 "8" right bold size=6.6
circle 247 24 5 thin fill=pink
arrow 136 159 178 159 navy
arrow 178 151 136 151 navy
arrow 136 114 178 114 navy
arrow 178 106 136 106 navy
arrow 136 69 178 69 navy
arrow 178 61 136 61 navy
arrow 136 24 178 24 navy
arrow 178 16 136 16 navy
text 163 163.4 "Right" center size=6.2
text 163 141.4 "Left" center size=6.2
pline 266 155 292 155 292 65 red
arrow 292 65 267 65 red
pline 62 155 28 155 28 110 red
arrow 28 110 48 110 red
pline 62 65 14 65 14 20 red
arrow 14 20 48 20 red
pline 266 110 306 110 306 20 red
arrow 306 20 267 20 red
text 316 107.4 "Suck (red)" left bold size=7
text 316 94.4 "numbers: the 8 states" left italic size=6.8
text 316 81.4 "goal states: 7 and 8" left size=6.8
circle 320 69 4 thin fill=pink
text 328 66.4 "agent" left size=6.8
:::

## 2.2.2 The 8-puzzle

A 3 × 3 board has eight numbered tiles and a blank space. A tile next to the blank can slide into it.

:::fig An instance of the 8-puzzle
type: draw
size: 460 92.6
poly 99 64.6 121 64.6 121 86.6 99 86.6 thin fill=cream
text 110 72.4 "1" center bold size=9
poly 121 64.6 143 64.6 143 86.6 121 86.6 thin fill=grey
poly 143 64.6 165 64.6 165 86.6 143 86.6 thin fill=cream
text 154 72.4 "3" center bold size=9
poly 99 42.6 121 42.6 121 64.6 99 64.6 thin fill=cream
text 110 50.4 "4" center bold size=9
poly 121 42.6 143 42.6 143 64.6 121 64.6 thin fill=cream
text 132 50.4 "2" center bold size=9
poly 143 42.6 165 42.6 165 64.6 143 64.6 thin fill=cream
text 154 50.4 "5" center bold size=9
poly 99 20.6 121 20.6 121 42.6 99 42.6 thin fill=cream
text 110 28.4 "7" center bold size=9
poly 121 20.6 143 20.6 143 42.6 121 42.6 thin fill=cream
text 132 28.4 "8" center bold size=9
poly 143 20.6 165 20.6 165 42.6 143 42.6 thin fill=cream
text 154 28.4 "6" center bold size=9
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
text 132 7 "initial state" center bold size=7.2
text 322 7 "goal state" center bold size=7.2
arrow 185 53.6 268 53.6 navy
text 227 59 "moves of the blank" center italic size=6.6
:::

- **States:** the location of each of the eight tiles and of the blank.
- **Initial state:** any state. Any given goal can be reached from exactly **half** of the possible initial states.
- **Actions:** movements of the blank: Left, Right, Up, Down (some are not possible at the edges).
- **Transition model:** gives the resulting state.
- **Goal test:** does the state match the goal configuration?
- **Path cost:** each step costs 1.

It belongs to the family of **sliding-block puzzles**, which is NP-complete. The 8-puzzle has 9!/2 = **181440** reachable states and is easily solved. The 15-puzzle (4 × 4) has about 1.3 trillion states, and the 24-puzzle about 10^{25}.

## 2.2.3 The 8-queens problem

Place eight queens on a chessboard so that **no queen attacks any other**. A queen attacks any piece in the same row, column or diagonal.

:::fig A solution of the 8-queens problem
type: draw
size: 460 149
poly 161.5 7 178.5 7 178.5 24 161.5 24 thin fill=blue
poly 178.5 7 195.5 7 195.5 24 178.5 24 thin fill=white
poly 195.5 7 212.5 7 212.5 24 195.5 24 thin fill=blue
poly 212.5 7 229.5 7 229.5 24 212.5 24 thin fill=white
poly 229.5 7 246.5 7 246.5 24 229.5 24 thin fill=blue
poly 246.5 7 263.5 7 263.5 24 246.5 24 thin fill=white
poly 263.5 7 280.5 7 280.5 24 263.5 24 thin fill=blue
poly 280.5 7 297.5 7 297.5 24 280.5 24 thin fill=white
poly 161.5 24 178.5 24 178.5 41 161.5 41 thin fill=white
poly 178.5 24 195.5 24 195.5 41 178.5 41 thin fill=blue
poly 195.5 24 212.5 24 212.5 41 195.5 41 thin fill=white
poly 212.5 24 229.5 24 229.5 41 212.5 41 thin fill=blue
poly 229.5 24 246.5 24 246.5 41 229.5 41 thin fill=white
poly 246.5 24 263.5 24 263.5 41 246.5 41 thin fill=blue
poly 263.5 24 280.5 24 280.5 41 263.5 41 thin fill=white
poly 280.5 24 297.5 24 297.5 41 280.5 41 thin fill=blue
poly 161.5 41 178.5 41 178.5 58 161.5 58 thin fill=blue
poly 178.5 41 195.5 41 195.5 58 178.5 58 thin fill=white
poly 195.5 41 212.5 41 212.5 58 195.5 58 thin fill=blue
poly 212.5 41 229.5 41 229.5 58 212.5 58 thin fill=white
poly 229.5 41 246.5 41 246.5 58 229.5 58 thin fill=blue
poly 246.5 41 263.5 41 263.5 58 246.5 58 thin fill=white
poly 263.5 41 280.5 41 280.5 58 263.5 58 thin fill=blue
poly 280.5 41 297.5 41 297.5 58 280.5 58 thin fill=white
poly 161.5 58 178.5 58 178.5 75 161.5 75 thin fill=white
poly 178.5 58 195.5 58 195.5 75 178.5 75 thin fill=blue
poly 195.5 58 212.5 58 212.5 75 195.5 75 thin fill=white
poly 212.5 58 229.5 58 229.5 75 212.5 75 thin fill=blue
poly 229.5 58 246.5 58 246.5 75 229.5 75 thin fill=white
poly 246.5 58 263.5 58 263.5 75 246.5 75 thin fill=blue
poly 263.5 58 280.5 58 280.5 75 263.5 75 thin fill=white
poly 280.5 58 297.5 58 297.5 75 280.5 75 thin fill=blue
poly 161.5 75 178.5 75 178.5 92 161.5 92 thin fill=blue
poly 178.5 75 195.5 75 195.5 92 178.5 92 thin fill=white
poly 195.5 75 212.5 75 212.5 92 195.5 92 thin fill=blue
poly 212.5 75 229.5 75 229.5 92 212.5 92 thin fill=white
poly 229.5 75 246.5 75 246.5 92 229.5 92 thin fill=blue
poly 246.5 75 263.5 75 263.5 92 246.5 92 thin fill=white
poly 263.5 75 280.5 75 280.5 92 263.5 92 thin fill=blue
poly 280.5 75 297.5 75 297.5 92 280.5 92 thin fill=white
poly 161.5 92 178.5 92 178.5 109 161.5 109 thin fill=white
poly 178.5 92 195.5 92 195.5 109 178.5 109 thin fill=blue
poly 195.5 92 212.5 92 212.5 109 195.5 109 thin fill=white
poly 212.5 92 229.5 92 229.5 109 212.5 109 thin fill=blue
poly 229.5 92 246.5 92 246.5 109 229.5 109 thin fill=white
poly 246.5 92 263.5 92 263.5 109 246.5 109 thin fill=blue
poly 263.5 92 280.5 92 280.5 109 263.5 109 thin fill=white
poly 280.5 92 297.5 92 297.5 109 280.5 109 thin fill=blue
poly 161.5 109 178.5 109 178.5 126 161.5 126 thin fill=blue
poly 178.5 109 195.5 109 195.5 126 178.5 126 thin fill=white
poly 195.5 109 212.5 109 212.5 126 195.5 126 thin fill=blue
poly 212.5 109 229.5 109 229.5 126 212.5 126 thin fill=white
poly 229.5 109 246.5 109 246.5 126 229.5 126 thin fill=blue
poly 246.5 109 263.5 109 263.5 126 246.5 126 thin fill=white
poly 263.5 109 280.5 109 280.5 126 263.5 126 thin fill=blue
poly 280.5 109 297.5 109 297.5 126 280.5 126 thin fill=white
poly 161.5 126 178.5 126 178.5 143 161.5 143 thin fill=white
poly 178.5 126 195.5 126 195.5 143 178.5 143 thin fill=blue
poly 195.5 126 212.5 126 212.5 143 195.5 143 thin fill=white
poly 212.5 126 229.5 126 229.5 143 212.5 143 thin fill=blue
poly 229.5 126 246.5 126 246.5 143 229.5 143 thin fill=white
poly 246.5 126 263.5 126 263.5 143 246.5 143 thin fill=blue
poly 263.5 126 280.5 126 280.5 143 263.5 143 thin fill=white
poly 280.5 126 297.5 126 297.5 143 280.5 143 thin fill=blue
text 170 12.9 "Q" center bold size=9.5
text 187 80.9 "Q" center bold size=9.5
text 204 131.9 "Q" center bold size=9.5
text 221 97.9 "Q" center bold size=9.5
text 238 46.9 "Q" center bold size=9.5
text 255 114.9 "Q" center bold size=9.5
text 272 29.9 "Q" center bold size=9.5
text 289 63.9 "Q" center bold size=9.5
:::

There are two kinds of formulation. The **incremental formulation** starts with an empty board and adds queens. The **complete-state formulation** starts with all 8 queens on the board and moves them around.

**First incremental formulation:**

- **States:** any arrangement of 0 to 8 queens. **Initial state:** no queens on the board.
- **Actions:** add a queen to any empty square. **Goal test:** 8 queens are on the board, none attacked.
- It has 64 × 63 × ... × 57 ≈ **1.8 × 10^{14}** possible sequences.

**A better formulation** forbids placing a queen in a square that is already attacked:

- **States:** all arrangements of n queens (0 ≤ n ≤ 8), one in each of the leftmost n columns, with no queen attacking another.
- **Actions:** add a queen to any square in the leftmost empty column that is not attacked.

This reduces the state space from 1.8 × 10^{14} to only **2057** states. The right formulation makes a big difference.

## 2.2.4 The water jug problem

:::note Example 2 (formulation of the water jug problem)
There are a 4-litre jug and a 3-litre jug without markings, and a tap. How can we get exactly 2 litres in the 4-litre jug?
**States:** (x, y), with x = 0 to 4 litres in the 4-litre jug, y = 0 to 3 litres in the 3-litre jug.
**Initial state:** (0, 0). **Goal test:** x = 2. **Path cost:** 1 for each step.
**Actions:**
| Rule | Condition | New state |
|---|---|---|
| Fill the 4-litre jug | x < 4 | (4, y) |
| Fill the 3-litre jug | y < 3 | (x, 3) |
| Empty the 4-litre jug | x > 0 | (0, y) |
| Empty the 3-litre jug | y > 0 | (x, 0) |
| Pour from 4 into 3 | x > 0, y < 3 | (x − a, y + a), a = min(x, 3 − y) |
| Pour from 3 into 4 | y > 0, x < 4 | (x + b, y − b), b = min(y, 4 − x) |
**One solution:** (0, 0), (0, 3), (3, 0), (3, 3), (4, 2), (0, 2), (2, 0): six steps.
:::

## 2.2.5 Real-world problems

- **Route-finding:** driving directions, routing of video streams in computer networks, airline travel planning. In airline travel each state includes a location and the current time.
- **Touring problems:** "visit every city at least once". A state must include the current location and the **set of cities already visited**.
- **Travelling salesperson problem (TSP):** each city must be visited **exactly once**, with the shortest tour. It is NP-hard.
- **VLSI layout:** position millions of components and connections on a chip to minimize the area, the delays and the stray capacitances (cell layout and channel routing).
- **Robot navigation:** a generalization of route-finding to a continuous space.
- **Automatic assembly sequencing:** find an order in which to assemble the parts of an object. In **protein design**, find a sequence of amino acids that folds into a protein with the right properties.

# 2.3 Searching for Solutions

A solution is an action sequence, so search algorithms consider various possible sequences. They form a **search tree** with the initial state at the root. The branches are actions, and the nodes correspond to states in the state space.

- **Expanding** a state means applying each legal action to it and thereby **generating** a new set of states. The **parent node** gives **child nodes**.
- A **leaf node** has no children in the tree. The set of all leaf nodes available for expansion at any given point is the **frontier** (or open list).
- The way in which the algorithm chooses the next state to expand is the **search strategy**.

:::fig Partial search tree after Bengaluru and Hassan are expanded
type: draw
size: 460 142.1
line 230 121.6 90 81.6 navy
line 230 121.6 300 81.6 navy
line 230 121.6 400 81.6 navy
line 90 66.6 32 31.6 navy
line 90 66.6 100 31.6 navy
line 90 66.6 168 31.6 navy
line 90 66.6 236 31.6 navy
poly 200 121.1 260 121.1 260 136.1 200 136.1 thin fill=blue
text 230 126.2 "Bengaluru" center bold size=6.8
poly 60 66.1 120 66.1 120 81.1 60 81.1 thin fill=blue
text 90 71.2 "Hassan" center bold size=6.8
poly 270 66.1 330 66.1 330 81.1 270 81.1 thin fill=white
text 300 71.2 "Mysuru" center bold size=6.8
poly 370 66.1 430 66.1 430 81.1 370 81.1 thin fill=white
text 400 71.2 "Tumakuru" center bold size=6.8
poly 2 16.1 62 16.1 62 31.1 2 31.1 thin fill=white
text 32 21.2 "Bengaluru" center bold size=6.8
poly 70 16.1 130 16.1 130 31.1 70 31.1 thin fill=white
text 100 21.2 "Mangaluru" center bold size=6.8
poly 138 16.1 198 16.1 198 31.1 138 31.1 thin fill=white
text 168 21.2 "Mysuru" center bold size=6.8
poly 206 16.1 266 16.1 266 31.1 206 31.1 thin fill=white
text 236 21.2 "Shivamogga" center bold size=6.8
poly 324 18.6 336 18.6 336 28.6 324 28.6 thin fill=blue
text 340 21 "expanded" left size=6.8
poly 388 18.6 400 18.6 400 28.6 388 28.6 thin fill=white
text 404 21 "frontier" left size=6.8
text 32 7 "repeated state" center italic size=6.2
:::

The path from Bengaluru to Hassan and back to Bengaluru is a **loopy path**. In(Bengaluru) is then a **repeated state**. Loops make the search tree infinite, although the state space has only 10 states. More generally, **redundant paths** exist whenever there is more than one way to get from one state to another.

```
function TREE-SEARCH(problem) returns a solution, or failure
    initialize the frontier using the initial state of problem
    loop do
        if the frontier is empty then return failure
        choose a leaf node and remove it from the frontier
        if the node contains a goal state then return the solution
        expand the node, adding the resulting nodes to the frontier

function GRAPH-SEARCH(problem) returns a solution, or failure
    initialize the frontier using the initial state of problem
    initialize the explored set to be empty
    loop do
        if the frontier is empty then return failure
        choose a leaf node and remove it from the frontier
        if the node contains a goal state then return the solution
        add the node to the explored set
        expand the node, adding the resulting nodes to the frontier
            only if not in the frontier or explored set
```

**Graph search** remembers every expanded node in the **explored set** (closed list). An algorithm that does not remember where it has been repeats its work. The search tree then contains at most one copy of each state. The frontier **separates** the explored region from the unexplored region of the state-space graph, so every path to an unexplored state must pass through a state in the frontier.

| Point | Tree search | Graph search |
|---|---|---|
| Explored set | Not kept | Kept |
| Repeated states | May be expanded again and again | Expanded only once |
| Loops | May run for ever | Not possible |
| Memory | Less | More |

## 2.3.1 Infrastructure for search algorithms

For each node n of the tree we have a structure with four components:

- **n.STATE:** the state in the state space to which the node corresponds;
- **n.PARENT:** the node in the search tree that generated this node;
- **n.ACTION:** the action that was applied to the parent to generate the node;
- **n.PATH-COST:** the cost **g(n)** of the path from the initial state to the node.

:::fig Structure of a node of the search tree
type: draw
size: 460 115
poly 55 71.6 165 71.6 165 91.6 55 91.6 thin fill=white
text 110 79.1 "parent node" center size=7
poly 225 77.6 375 77.6 375 95.6 225 95.6 thin fill=blue
text 300 84.1 "STATE = Hassan" center size=7
poly 225 59.6 375 59.6 375 77.6 225 77.6 thin fill=cream
text 300 66.1 "ACTION = Go(Hassan)" center size=7
poly 225 41.6 375 41.6 375 59.6 225 59.6 thin fill=green
text 300 48.1 "PATH-COST = 185" center size=7
poly 225 23.6 375 23.6 375 41.6 225 41.6 thin fill=pink
text 300 30.1 "PARENT" center size=7
pline 224 32.6 110 32.6 navy
arrow 110 32.6 110 70.6 navy
text 166 37 "pointer to the parent" center italic size=6.6
text 300 103 "node" center bold size=7.4
text 110 95 "STATE = Bengaluru" center size=6.8
text 300 7 "child nodes are made from the node by the actions" center italic size=6.6
:::

A **node** is a bookkeeping data structure of the search tree. A **state** corresponds to a configuration of the world. Two different nodes can contain the same state, if it is generated by two different paths. The solution is found by following the parent pointers from the goal node back to the root.

The frontier is stored in a **queue**:

| Queue | Pops | Used in |
|---|---|---|
| **FIFO queue** | The oldest element | Breadth-first search |
| **LIFO queue (stack)** | The newest element | Depth-first search |
| **Priority queue** | The element with the highest priority | Uniform-cost search, A\* |

The explored set can be a **hash table**, which allows an efficient check for repeated states.

## 2.3.2 Measuring problem-solving performance

A search algorithm is evaluated in four ways:

1. **Completeness:** is it guaranteed to find a solution when there is one?
2. **Optimality:** does it find the optimal solution?
3. **Time complexity:** how long does it take to find a solution? Often measured by the number of nodes generated.
4. **Space complexity:** how much memory does it need? Measured by the maximum number of nodes stored.

Complexity is expressed in terms of three quantities:

- **b**, the **branching factor**, the maximum number of successors of any node;
- **d**, the **depth of the shallowest goal** node;
- **m**, the **maximum length of any path** in the state space.

The **search cost** is the time (and memory) of the search. The **total cost** combines the search cost and the path cost of the solution.

# 2.4 Uninformed Search Strategies

**Uninformed (blind) search** strategies have no additional information about states beyond that provided in the problem definition. They can only generate successors and distinguish a goal state from a non-goal state. **Informed (heuristic) search** strategies know whether one non-goal state is "more promising" than another (Module 3).

## 2.4.1 Breadth-first search (BFS)

The root node is expanded first, then all the successors of the root, then their successors, and so on. **All the nodes at a given depth are expanded before any nodes at the next level.** The frontier is a **FIFO queue**. The goal test is applied when a node is **generated** rather than when it is selected for expansion.

:::fig Breadth-first search on a binary tree
type: draw
size: 460 123
circle 62 91.6 8 thin fill=white
text 62 89 "A" center bold size=7
arrow 40 100.6 53 95.1 red
text 62 7 "queue: A" center size=6.8
line 174 91.6 148 63.6 thin
line 174 91.6 200 63.6 thin
circle 174 91.6 8 thin fill=grey
text 174 89 "A" center bold size=7
circle 148 63.6 8 thin fill=white
text 148 61 "B" center bold size=7
circle 200 63.6 8 thin fill=white
text 200 61 "C" center bold size=7
arrow 126 72.6 139 67.1 red
text 174 7 "queue: B, C" center size=6.8
line 286 91.6 260 63.6 thin
line 286 91.6 312 63.6 thin
line 260 63.6 247 35.6 thin
line 260 63.6 273 35.6 thin
circle 286 91.6 8 thin fill=grey
text 286 89 "A" center bold size=7
circle 260 63.6 8 thin fill=grey
text 260 61 "B" center bold size=7
circle 312 63.6 8 thin fill=white
text 312 61 "C" center bold size=7
circle 247 35.6 8 thin fill=white
text 247 33 "D" center bold size=7
circle 273 35.6 8 thin fill=white
text 273 33 "E" center bold size=7
arrow 290 72.6 303 67.1 red
text 286 7 "queue: C, D, E" center size=6.8
line 398 91.6 372 63.6 thin
line 398 91.6 424 63.6 thin
line 372 63.6 359 35.6 thin
line 372 63.6 385 35.6 thin
line 424 63.6 411 35.6 thin
line 424 63.6 437 35.6 thin
circle 398 91.6 8 thin fill=grey
text 398 89 "A" center bold size=7
circle 372 63.6 8 thin fill=grey
text 372 61 "B" center bold size=7
circle 424 63.6 8 thin fill=grey
text 424 61 "C" center bold size=7
circle 359 35.6 8 thin fill=white
text 359 33 "D" center bold size=7
circle 385 35.6 8 thin fill=white
text 385 33 "E" center bold size=7
circle 411 35.6 8 thin fill=white
text 411 33 "F" center bold size=7
circle 437 35.6 8 thin fill=white
text 437 33 "G" center bold size=7
arrow 337 44.6 350 39.1 red
text 398 7 "queue: D, E, F, G" center size=6.8
text 230 111 "grey = expanded, white = frontier, red arrow = next node to be expanded" center italic size=6.8
:::

```
function BREADTH-FIRST-SEARCH(problem) returns a solution, or failure
    node = a node with STATE = problem.INITIAL-STATE, PATH-COST = 0
    if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)
    frontier = a FIFO queue with node as the only element
    explored = an empty set
    loop do
        if EMPTY(frontier) then return failure
        node = POP(frontier)          /* the shallowest node */
        add node.STATE to explored
        for each action in problem.ACTIONS(node.STATE) do
            child = CHILD-NODE(problem, node, action)
            if child.STATE is not in explored or frontier then
                if problem.GOAL-TEST(child.STATE) then return SOLUTION(child)
                frontier = INSERT(child, frontier)
```

**Properties**

- **Complete:** yes, if b is finite.
- **Optimal:** yes, if the path cost is a nondecreasing function of the depth, for example if **all step costs are equal**.
- **Time:** b + b^{2} + b^{3} + ... + b^{d} = **O(b^{d})**.
- **Space:** **O(b^{d})**, because every generated node remains in memory. The memory requirement is a bigger problem than the execution time.

:::note Example 3 (BFS on the road map)
Find a path from Bengaluru to Hubballi with BFS. Cities are added in alphabetical order.
| Step | Expanded | Frontier after the step |
|---|---|---|
| 1 | Bengaluru | Hassan, Mysuru, Tumakuru |
| 2 | Hassan | Mysuru, Tumakuru, Mangaluru, Shivamogga |
| 3 | Mysuru | Tumakuru, Mangaluru, Shivamogga |
| 4 | Tumakuru | Mangaluru, Shivamogga, Chitradurga |
| 5 | Mangaluru | Shivamogga, Chitradurga, Udupi |
| 6 | Shivamogga | **Hubballi is generated: goal** |
Path: **Bengaluru, Hassan, Shivamogga, Hubballi**: 3 steps, 535 km. It has the smallest number of steps, but not the smallest distance.
:::

:::note Example 4 (time and memory of BFS)
The branching factor is b = 10. The computer generates 1 million nodes per second and needs 1000 bytes for each node. How much time and memory does BFS need for the depths 6, 8 and 10?
| Depth | Nodes | Time | Memory |
|---|---|---|---|
| 6 | 1.1 × 10^{6} | 1.1 seconds | 1.1 GB |
| 8 | 1.1 × 10^{8} | 111 seconds | 111 GB |
| 10 | 1.1 × 10^{10} | about 3 hours | 11 TB |
One can wait for 3 hours, but no usual computer has 11 TB of memory.
:::

## 2.4.2 Uniform-cost search

When the step costs are not equal, **uniform-cost search** expands the node n with the **lowest path cost g(n)**. The frontier is a **priority queue** ordered by g. There are two differences from BFS:

1. The goal test is applied when a node is **selected for expansion**, not when it is generated, because the first goal node that is generated may be on a suboptimal path.
2. A test is added in case a **better path** is found to a node that is currently on the frontier.

:::note Example 5 (uniform-cost search on the road map)
Find the cheapest path from Bengaluru to Hubballi.
| Step | Expanded (g) | Frontier after the step |
|---|---|---|
| 1 | Bengaluru (0) | Tumakuru 70, Mysuru 145, Hassan 185 |
| 2 | Tumakuru (70) | Mysuru 145, Hassan 185, Chitradurga 205 |
| 3 | Mysuru (145) | Hassan 185, Chitradurga 205 |
| 4 | Hassan (185) | Chitradurga 205, Shivamogga 335, Mangaluru 355 |
| 5 | Chitradurga (205) | Davanagere 265, Shivamogga **310**, Mangaluru 355 |
| 6 | Davanagere (265) | Shivamogga 310, Mangaluru 355, Hubballi 410 |
| 7 | Shivamogga (310) | Mangaluru 355, Hubballi 410, Udupi 455 |
| 8 | Mangaluru (355) | Hubballi 410, Udupi **410** |
| 9 | Hubballi (410) | **goal** |
In step 5 the path to Shivamogga improves from 335 to 310. In step 3 the way to Hassan through Mysuru (265) is worse than 185, so it is ignored. In step 7 Hubballi through Shivamogga (510) is worse than 410.
Path: **Bengaluru, Tumakuru, Chitradurga, Davanagere, Hubballi: 410 km**. It is optimal.
:::

**Properties:** it is **optimal** in general. It is **complete** if every step cost is greater than some small positive constant ε. Its worst-case time and space complexity is **O(b^{1 + ⌊C\*/ε⌋})**, where C\* is the cost of the optimal solution. This can be much greater than b^{d}.

**Python program: BFS and uniform-cost search**

```
import heapq
from collections import deque

roads = [("Bengaluru", "Tumakuru", 70), ("Bengaluru", "Mysuru", 145),
         ("Bengaluru", "Hassan", 185), ("Tumakuru", "Chitradurga", 135),
         ("Mysuru", "Hassan", 120), ("Hassan", "Mangaluru", 170),
         ("Hassan", "Shivamogga", 150), ("Chitradurga", "Davanagere", 60),
         ("Chitradurga", "Shivamogga", 105), ("Davanagere", "Hubballi", 145),
         ("Shivamogga", "Hubballi", 200), ("Mangaluru", "Udupi", 55),
         ("Udupi", "Shivamogga", 145)]
graph = {}
for a, b, km in roads:
    graph.setdefault(a, {})[b] = km
    graph.setdefault(b, {})[a] = km

def bfs(start, goal):
    frontier, seen = deque([[start]]), {start}
    while frontier:
        path = frontier.popleft()                 # FIFO queue
        for city in sorted(graph[path[-1]]):
            if city not in seen:
                if city == goal: return path + [city]
                seen.add(city)
                frontier.append(path + [city])

def ucs(start, goal):
    frontier, explored = [(0, [start])], set()
    while frontier:
        cost, path = heapq.heappop(frontier)      # lowest path cost
        city = path[-1]
        if city == goal: return path, cost
        if city in explored: continue
        explored.add(city)
        for nxt, km in graph[city].items():
            if nxt not in explored:
                heapq.heappush(frontier, (cost + km, path + [nxt]))

p = bfs("Bengaluru", "Hubballi")
print("BFS:", " > ".join(p), sum(graph[a][b] for a, b in zip(p, p[1:])), "km")
p, cost = ucs("Bengaluru", "Hubballi")
print("UCS:", " > ".join(p), cost, "km")
```

**Output:**

```
BFS: Bengaluru > Hassan > Shivamogga > Hubballi 535 km
UCS: Bengaluru > Tumakuru > Chitradurga > Davanagere > Hubballi 410 km
```

## 2.4.3 Depth-first search (DFS)

DFS always expands the **deepest node** in the current frontier. The search goes at once to the deepest level, where the nodes have no successors. Then it "backs up" to the next deepest node that still has unexplored successors. The frontier is a **LIFO queue (stack)**. It is often implemented with a **recursive function**.

:::fig Depth-first search on a binary tree (finished nodes are removed from memory)
type: draw
size: 460 204.6
circle 80 189.6 8 thin fill=white
text 80 187 "A" center bold size=7
arrow 58 198.6 71 193.1 red
text 80 107 "stack: A" center size=6.8
line 230 189.6 204 161.6 thin
line 230 189.6 256 161.6 thin
circle 230 189.6 8 thin fill=grey
text 230 187 "A" center bold size=7
circle 204 161.6 8 thin fill=white
text 204 159 "B" center bold size=7
circle 256 161.6 8 thin fill=white
text 256 159 "C" center bold size=7
arrow 182 170.6 195 165.1 red
text 230 107 "stack: B, C" center size=6.8
line 380 189.6 354 161.6 thin
line 354 161.6 341 133.6 thin
line 354 161.6 367 133.6 thin
line 380 189.6 406 161.6 thin
circle 380 189.6 8 thin fill=grey
text 380 187 "A" center bold size=7
circle 354 161.6 8 thin fill=grey
text 354 159 "B" center bold size=7
circle 341 133.6 8 thin fill=white
text 341 131 "D" center bold size=7
circle 367 133.6 8 thin fill=white
text 367 131 "E" center bold size=7
circle 406 161.6 8 thin fill=white
text 406 159 "C" center bold size=7
arrow 319 142.6 332 137.1 red
text 380 107 "stack: D, E, C" center size=6.8
line 80 89.6 54 61.6 thin
line 54 61.6 67 33.6 thin
line 80 89.6 106 61.6 thin
circle 80 89.6 8 thin fill=grey
text 80 87 "A" center bold size=7
circle 54 61.6 8 thin fill=grey
text 54 59 "B" center bold size=7
circle 67 33.6 8 thin fill=white
text 67 31 "E" center bold size=7
circle 106 61.6 8 thin fill=white
text 106 59 "C" center bold size=7
arrow 45 42.6 58 37.1 red
text 80 7 "D removed: E, C" center size=6.8
line 230 89.6 256 61.6 thin
circle 230 89.6 8 thin fill=grey
text 230 87 "A" center bold size=7
circle 256 61.6 8 thin fill=white
text 256 59 "C" center bold size=7
arrow 234 70.6 247 65.1 red
text 230 7 "E, B removed: C" center size=6.8
line 380 89.6 406 61.6 thin
line 406 61.6 393 33.6 thin
line 406 61.6 419 33.6 thin
circle 380 89.6 8 thin fill=grey
text 380 87 "A" center bold size=7
circle 406 61.6 8 thin fill=grey
text 406 59 "C" center bold size=7
circle 393 33.6 8 thin fill=white
text 393 31 "F" center bold size=7
circle 419 33.6 8 thin fill=white
text 419 31 "G" center bold size=7
arrow 371 42.6 384 37.1 red
text 380 7 "stack: F, G" center size=6.8
:::

**Properties**

- **Complete:** the graph-search version is complete in finite state spaces. The tree-search version is **not complete**: it may go round a loop for ever. Both fail in an infinite state space if an infinite path without a goal is met.
- **Optimal:** no. It may return a deep solution although there is a shallow one.
- **Time:** **O(b^{m})**, which can be much larger than b^{d}.
- **Space:** only **O(bm)** for the tree search: a single path from the root to a leaf, with the unexpanded sibling nodes. This is its great advantage.

**Backtracking search** uses still less memory: only one successor is generated at a time, so only **O(m)** memory is needed.

:::note Example 6 (DFS on the road map)
Find a path from Bengaluru to Hubballi with DFS in alphabetical order, without repeating a city on the path.
Bengaluru, then Hassan (first in the alphabet), then Mangaluru, Udupi, Shivamogga, Chitradurga, Davanagere, **Hubballi**.
Path cost = 185 + 170 + 55 + 145 + 105 + 60 + 145 = **865 km**. DFS found a solution without backtracking, but it is more than twice as long as the optimal one.
:::

:::note Example 7 (memory of BFS and DFS)
b = 10, d = 6, m = 6, 1000 bytes for each node. Compare the memory.
BFS stores about 1.1 × 10^{6} nodes = **1.1 GB**. DFS stores about b × m = 60 nodes = **60 KB**.
:::

**Python program: depth-first search for the water jug problem**

```
def moves(x, y):                          # 4-litre jug x, 3-litre jug y
    a, b = min(x, 3 - y), min(y, 4 - x)   # amounts that can be poured
    return [(4, y, "fill the 4-litre jug"), (x, 3, "fill the 3-litre jug"),
            (0, y, "empty the 4-litre jug"), (x, 0, "empty the 3-litre jug"),
            (x - a, y + a, "pour 4 into 3"), (x + b, y - b, "pour 3 into 4")]

def dfs(state, visited, path):
    if state[0] == 2: return path
    visited.add(state)
    for x, y, rule in moves(*state):
        if (x, y) not in visited:
            result = dfs((x, y), visited, path + [((x, y), rule)])
            if result: return result
    return None

print((0, 0), "start")
for state, rule in dfs((0, 0), set(), []):
    print(state, rule)
```

**Output:**

```
(0, 0) start
(4, 0) fill the 4-litre jug
(4, 3) fill the 3-litre jug
(0, 3) empty the 4-litre jug
(3, 0) pour 3 into 4
(3, 3) fill the 3-litre jug
(4, 2) pour 3 into 4
(0, 2) empty the 4-litre jug
(2, 0) pour 3 into 4
```

DFS needs 8 steps here. The shortest solution (Example 2) has 6 steps, so DFS is not optimal.

## 2.4.4 Depth-limited search

DFS fails in infinite state spaces. **Depth-limited search** is DFS with a predetermined **depth limit l**: nodes at depth l are treated as if they had no successors.

```
function DEPTH-LIMITED-SEARCH(problem, limit) returns a solution, or failure/cutoff
    return RECURSIVE-DLS(MAKE-NODE(problem.INITIAL-STATE), problem, limit)

function RECURSIVE-DLS(node, problem, limit)
    if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)
    else if limit = 0 then return cutoff
    else
        cutoff_occurred = false
        for each action in problem.ACTIONS(node.STATE) do
            child = CHILD-NODE(problem, node, action)
            result = RECURSIVE-DLS(child, problem, limit - 1)
            if result = cutoff then cutoff_occurred = true
            else if result is not failure then return result
        if cutoff_occurred then return cutoff else return failure
```

- It is **incomplete** if l < d (the goal is beyond the limit), and **nonoptimal** if l > d.
- Time: **O(b^{l})**. Space: **O(bl)**.
- The limit can come from knowledge of the problem. The map has 10 cities, so a solution has at most 9 steps. A closer look shows that any city can be reached from any other in at most 4 steps. This number, the **diameter** of the state space, is a better limit.
- **Failure** means that there is no solution. **Cutoff** means that there is no solution within the depth limit.

## 2.4.5 Iterative deepening depth-first search (IDS)

IDS finds the best depth limit by **gradually increasing the limit**: first 0, then 1, then 2, and so on, until a goal is found. This happens when the limit reaches d, the depth of the shallowest goal.

```
function ITERATIVE-DEEPENING-SEARCH(problem) returns a solution, or failure
    for depth = 0 to infinity do
        result = DEPTH-LIMITED-SEARCH(problem, depth)
        if result is not cutoff then return result
```

:::fig Three iterations of iterative deepening (numbers: order of the visits)
type: draw
size: 460 109
circle 70 91.6 8 thin fill=cream
text 70 89 "A" center bold size=7
text 81 97 "1" left bold size=6
text 70 7 "limit = 0" center bold size=7.2
line 225 91.6 199 63.6 thin
line 225 91.6 251 63.6 thin
circle 225 91.6 8 thin fill=cream
text 225 89 "A" center bold size=7
text 236 97 "1" left bold size=6
circle 199 63.6 8 thin fill=cream
text 199 61 "B" center bold size=7
text 210 69 "2" left bold size=6
circle 251 63.6 8 thin fill=cream
text 251 61 "C" center bold size=7
text 262 69 "3" left bold size=6
text 225 7 "limit = 1" center bold size=7.2
line 380 91.6 354 63.6 thin
line 354 63.6 341 35.6 thin
line 354 63.6 367 35.6 thin
line 380 91.6 406 63.6 thin
line 406 63.6 393 35.6 thin
line 406 63.6 419 35.6 thin
circle 380 91.6 8 thin fill=cream
text 380 89 "A" center bold size=7
text 391 97 "1" left bold size=6
circle 354 63.6 8 thin fill=cream
text 354 61 "B" center bold size=7
text 365 69 "2" left bold size=6
circle 341 35.6 8 thin fill=cream
text 341 33 "D" center bold size=7
text 352 41 "3" left bold size=6
circle 367 35.6 8 thin fill=cream
text 367 33 "E" center bold size=7
text 378 41 "4" left bold size=6
circle 406 63.6 8 thin fill=cream
text 406 61 "C" center bold size=7
text 417 69 "5" left bold size=6
circle 393 35.6 8 thin fill=cream
text 393 33 "F" center bold size=7
text 404 41 "6" left bold size=6
circle 419 35.6 8 thin fill=cream
text 419 33 "G" center bold size=7
text 430 41 "7" left bold size=6
text 380 7 "limit = 2" center bold size=7.2
:::

IDS **combines the benefits of DFS and BFS**:

- like DFS, its memory requirement is modest: **O(bd)**;
- like BFS, it is **complete** when the branching factor is finite, and **optimal** when the path cost is a nondecreasing function of the depth.

It may seem wasteful, because states are generated several times. But most of the nodes are in the bottom level, which is generated only once. The nodes on the next-to-bottom level are generated twice, and so on:

**N(IDS) = (d)b + (d − 1)b^{2} + ... + (1)b^{d}**, which is **O(b^{d})**

:::note Example 8 (number of generated nodes)
Compare the number of nodes generated by IDS and BFS (a) for b = 10, d = 5 and (b) for b = 4, d = 4.
(a) IDS: 50 + 400 + 3000 + 20000 + 100000 = **123450**. BFS: 10 + 100 + 1000 + 10000 + 100000 = **111110**. IDS generates only about 11% more.
(b) IDS: 4 × 4 + 3 × 16 + 2 × 64 + 1 × 256 = **448**. BFS: 4 + 16 + 64 + 256 = **340**.
:::

:::note Example 9 (IDS on the road map)
Use IDS from Bengaluru to Hubballi in alphabetical order, without repeating a city on the path.
| Limit | Cities visited in this order | Result |
|---|---|---|
| 0 | Bengaluru | cutoff |
| 1 | Bengaluru, Hassan, Mysuru, Tumakuru | cutoff |
| 2 | Bengaluru, Hassan, Mangaluru, Mysuru, Shivamogga, Mysuru, Hassan, Tumakuru, Chitradurga | cutoff |
| 3 | Bengaluru, Hassan, Mangaluru, Udupi, Mysuru, Shivamogga, Chitradurga, **Hubballi** | goal |
Path: Bengaluru, Hassan, Shivamogga, Hubballi. It is the same shallowest solution that BFS finds.
:::

**In general, iterative deepening is the preferred uninformed search method when the search space is large and the depth of the solution is not known.**

## 2.4.6 Bidirectional search

Run **two simultaneous searches**, one forward from the initial state and the other backward from the goal, and hope that they **meet in the middle**. The reason is that b^{d/2} + b^{d/2} is much less than b^{d}. The goal test is replaced by a check whether the two frontiers intersect.

:::fig Bidirectional search: two small searches instead of one large one
type: draw
size: 460 133.6
circle 140 73.6 54 thin
circle 140 73.6 30 thin
line 148 73.6 170 73.6 thin
line 145.7 79.3 161.2 94.8 thin
line 140 81.6 140 103.6 thin
line 134.3 79.3 118.8 94.8 thin
line 132 73.6 110 73.6 thin
line 134.3 67.9 118.8 52.4 thin
line 140 65.6 140 43.6 thin
line 145.7 67.9 161.2 52.4 thin
line 170 73.6 194 73.6 cons
line 166 88.6 186.8 100.6 cons
line 155 99.6 167 120.4 cons
line 140 103.6 140 127.6 cons
line 125 99.6 113 120.4 cons
line 114 88.6 93.2 100.6 cons
line 110 73.6 86 73.6 cons
line 114 58.6 93.2 46.6 cons
line 125 47.6 113 26.8 cons
line 140 43.6 140 19.6 cons
line 155 47.6 167 26.8 cons
line 166 58.6 186.8 46.6 cons
circle 140 73.6 9 thin fill=pink
text 140 7 "start" center bold size=7.4
circle 320 73.6 54 thin
circle 320 73.6 30 thin
line 328 73.6 350 73.6 thin
line 325.7 79.3 341.2 94.8 thin
line 320 81.6 320 103.6 thin
line 314.3 79.3 298.8 94.8 thin
line 312 73.6 290 73.6 thin
line 314.3 67.9 298.8 52.4 thin
line 320 65.6 320 43.6 thin
line 325.7 67.9 341.2 52.4 thin
line 350 73.6 374 73.6 cons
line 346 88.6 366.8 100.6 cons
line 335 99.6 347 120.4 cons
line 320 103.6 320 127.6 cons
line 305 99.6 293 120.4 cons
line 294 88.6 273.2 100.6 cons
line 290 73.6 266 73.6 cons
line 294 58.6 273.2 46.6 cons
line 305 47.6 293 26.8 cons
line 320 43.6 320 19.6 cons
line 335 47.6 347 26.8 cons
line 346 58.6 366.8 46.6 cons
circle 320 73.6 9 thin fill=green
text 320 7 "goal" center bold size=7.4
arrow 200 73.6 226 73.6 red
arrow 260 73.6 234 73.6 red
dot 230 73.6
text 230 83 "meet" center bold size=7
:::

- Time and space: **O(b^{d/2})**. The space requirement is its weakness, because at least one frontier must be kept in memory.
- It needs a method for computing **predecessors**. This is easy when the actions are reversible. It is difficult if the goal is an abstract description, such as "no queen attacks another".

:::note Example 10 (saving of bidirectional search)
b = 10 and d = 6. Compare the number of nodes for BFS and for a bidirectional search with two breadth-first searches.
BFS: 10 + 10^{2} + ... + 10^{6} = **1111110**. Bidirectional: each search goes to depth 3: 2 × (10 + 100 + 1000) = **2220**.
:::

## 2.4.7 Comparison of uninformed search strategies

| Criterion | BFS | Uniform-cost | DFS | Depth-limited | IDS | Bidirectional |
|---|---|---|---|---|---|---|
| **Complete?** | Yes (1) | Yes (1, 2) | No | No | Yes (1) | Yes (1, 4) |
| **Time** | O(b^{d}) | O(b^{1 + ⌊C\*/ε⌋}) | O(b^{m}) | O(b^{l}) | O(b^{d}) | O(b^{d/2}) |
| **Space** | O(b^{d}) | O(b^{1 + ⌊C\*/ε⌋}) | O(bm) | O(bl) | O(bd) | O(b^{d/2}) |
| **Optimal?** | Yes (3) | Yes | No | No | Yes (3) | Yes (3, 4) |

(1) complete if b is finite; (2) complete if the step costs are at least ε > 0; (3) optimal if all step costs are equal; (4) if both directions use breadth-first search. The table is for the tree-search versions.

| Point | BFS | DFS |
|---|---|---|
| Next node | Shallowest | Deepest |
| Data structure | FIFO queue | Stack (LIFO) or recursion |
| Memory | Very large | Small |
| Solution | Fewest steps | Any, may be very deep |
| Suitable when | The goal is near the root | There are many solutions, and memory is small |

# 2.5 Practice (with answers)

:::panel
1. **Name the five components of a problem.** Initial state, actions, transition model, goal test, path cost.
2. **How many states has a vacuum world with 3 squares?** 3 × 2^{3} = 24.
3. **How many states of the 8-puzzle can be reached from a given state?** 9!/2 = 181440.
4. **Which data structure is the frontier in BFS and in DFS?** FIFO queue; stack.
5. **What does the explored set prevent?** Repeated expansion of the same state, and loops.
6. **b = 3, d = 3. How many nodes does BFS generate below the root?** 3 + 9 + 27 = 39.
7. **b = 3, d = 3. How many nodes does IDS generate?** 3 × 3 + 2 × 9 + 1 × 27 = 54.
8. **When is BFS not optimal?** When the step costs are different.
9. **Which uninformed search is optimal for any positive step costs?** Uniform-cost search.
10. **What is the difference between cutoff and failure?** Cutoff: no solution within the limit. Failure: no solution at all.
:::

# Quick Revision

:::panel
- Formulate the goal, formulate the problem, search, execute.
- Problem: initial state, actions, transition model, goal test, path cost.
- Toy problems: vacuum world, 8-puzzle, 8-queens, water jug. Real: routes, TSP, VLSI, robots.
- Tree search forgets; graph search keeps the explored set.
- Node: state, parent, action, path cost. Frontier: a queue.
- Measures: completeness, optimality, time, space; b, d, m.
- BFS: FIFO, O(b^{d}) time and space. UCS: lowest g(n), optimal.
- DFS: stack, O(bm) space, not optimal. DLS: limit l.
- IDS: limits 0, 1, 2, ...: memory of DFS, solution of BFS.
- Bidirectional: O(b^{d/2}).
:::

# 2.6 Important Exam Questions

:::panel
1. Explain the problem-solving agent with its algorithm.
2. Define the five components of a well-defined problem with an example.
3. Formulate the vacuum world, the 8-puzzle and the 8-queens problem.
4. Formulate the water jug problem and give a solution.
5. Explain tree search and graph search with their algorithms.
6. How is the performance of a search algorithm measured?
7. Explain breadth-first search with its algorithm, an example and its properties.
8. Explain uniform-cost search with an example.
9. Explain depth-first search and depth-limited search. Compare DFS with BFS.
10. Explain iterative deepening depth-first search. Why is it preferred?
11. Explain bidirectional search, and compare all uninformed search strategies.
12. Write a Python program for the water jug problem with DFS.
:::
