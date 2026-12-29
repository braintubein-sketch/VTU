---
code: BCS515B
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with diagrams, algorithms and worked examples. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Introduction and Intelligent Agents

## What is AI? The Four Approaches :: Define artificial intelligence. Explain the four approaches to AI and the Turing test. [10 marks]

@1 sec 1.1

**Acting humanly: the Turing test**

@1 sec 1.1.1

**Thinking humanly**

@1 sec 1.1.2

**Thinking rationally**

@1 sec 1.1.3

**Acting rationally**

@1 sec 1.1.4

## The State of the Art of AI :: What is the state of the art of artificial intelligence? Explain with examples from different areas. [8 marks]

@1 sec 1.2

**Strong and weak points of today's AI**

@1 sec 1.2.1

## Agents and Rationality :: Explain agents, percept sequence, agent function and agent program with the vacuum world. What is a rational agent? [10 marks]

@1 sec 1.3

**Rational agent**

@1 sec 1.4

**Omniscience, learning and autonomy**

@1 sec 1.4.1

## PEAS and Task Environments :: What is PEAS? Give the PEAS description of an automated taxi. Explain the properties of task environments with examples. [10 marks]

@1 sec 1.5.1

**Properties of task environments**

@1 sec 1.5.2

## Simple Reflex and Model-Based Agents :: Explain the simple reflex agent and the model-based reflex agent with diagrams and algorithms. [10 marks]

@1 sec 1.6

**Simple reflex agents**

@1 sec 1.6.2

**Model-based reflex agents**

@1 sec 1.6.3

@sub The score of 10 agrees with Example 2. => The vacuum agent gets a score of 10.

## Goal-Based and Utility-Based Agents :: Explain the goal-based agent and the utility-based agent with neat diagrams. [8 marks]

**Goal-based agents**

@1 sec 1.6.4

**Utility-based agents**

@1 sec 1.6.5

## Learning Agents :: Explain the general learning agent with a neat diagram. How do the components of agent programs represent states? [8 marks]

@1 sec 1.6.6

**Representation of states**

@1 sec 1.6.7

# Module 2: Problem Solving by Searching

## Problem-Solving Agents :: Explain the problem-solving agent with its algorithm. Define the components of a well-defined problem with an example. [10 marks]

@2 sec 2.1

**Well-defined problems and solutions**

@2 sec 2.1.1

## Example Problems :: Formulate the vacuum world, the 8-puzzle and the 8-queens problem. [10 marks]

**The vacuum world**

@2 sec 2.2.1

**The 8-puzzle**

@2 sec 2.2.2

**The 8-queens problem**

@2 sec 2.2.3

## The Water Jug Problem :: Formulate the water jug problem with its production rules and give a solution. [8 marks]

@2 sec 2.2.4

## Tree Search and Graph Search :: Explain tree search and graph search with their algorithms. How is the performance of a search algorithm measured? [10 marks]

@2 sec 2.3

**Infrastructure for search algorithms**

@2 sec 2.3.1

**Measuring performance**

@2 sec 2.3.2

## Breadth-First and Uniform-Cost Search :: Explain breadth-first search and uniform-cost search with algorithms, examples and properties. [12 marks]

@2 sec 2.4.1

**Uniform-cost search**

@2 sec 2.4.2

@no 4

## Depth-First and Iterative Deepening Search :: Explain depth-first search, depth-limited search and iterative deepening search with examples. [12 marks]

@2 sec 2.4.3

**Depth-limited search**

@2 sec 2.4.4

**Iterative deepening search**

@2 sec 2.4.5

@no 7

@sub The shortest solution (Example 2) => The shortest solution, found by BFS,

## Bidirectional Search and Comparison :: Explain bidirectional search. Compare all the uninformed search strategies. [8 marks]

@2 sec 2.4.6

**Comparison**

@2 sec 2.4.7

# Module 3: Informed Search and Logical Agents

## Greedy Best-First Search :: What is a heuristic function? Explain greedy best-first search with an example. [8 marks]

@3 sec 3.1

**Greedy best-first search**

@3 sec 3.1.1

## A* Search :: Explain the A\* algorithm with an example. State the conditions for its optimality. [12 marks]

@3 fig Road map with

@3 sec 3.1.2

**Conditions for optimality**

@3 sec 3.1.3

@no 3

**Memory-bounded heuristic search**

@3 sec 3.1.4

## Heuristic Functions :: Explain the heuristics h1 and h2 for the 8-puzzle, dominance and the effective branching factor. How are admissible heuristics found? [10 marks]

@3 sec 3.2

@no 5

**Effect of heuristic accuracy**

@3 sec 3.2.1

**Finding admissible heuristics**

@3 sec 3.2.2

## Knowledge-Based Agents and the Wumpus World :: Explain the knowledge-based agent with its program. Explain the Wumpus world and the reasoning of the agent in it. [10 marks]

@3 sec 3.3

**The Wumpus world**

@3 sec 3.4

## Propositional Logic :: Explain the syntax and semantics of propositional logic. Define entailment, equivalence, validity and satisfiability. [10 marks]

@3 sec 3.5

**Syntax**

@3 sec 3.6.1

**Semantics**

@3 sec 3.6.2

**Equivalence, validity and satisfiability**

@3 sec 3.6.4

@no 10

@sub The agent of Example 7 => The agent in the Wumpus world

## Inference Rules and Resolution :: Explain the inference rules of propositional logic. Convert a sentence into CNF and explain the resolution algorithm with an example. [12 marks]

@3 sec 3.7

**Inference rules**

@3 sec 3.7.1

**Resolution**

@3 sec 3.7.2

@no 14

@sub Use R2 and R4 of section 3.6.3 to prove => Wumpus world: P_{x,y} means a pit in [x,y] and B_{x,y} a breeze in [x,y]. Use R2: B_{1,1} ⇔ (P_{1,2} ∨ P_{2,1}) and R4: ¬B_{1,1} to prove

## Horn Clauses, Forward and Backward Chaining :: What are Horn clauses and definite clauses? Explain forward chaining and backward chaining in propositional logic with an example. [10 marks]

@3 sec 3.7.3

**Forward chaining**

@3 sec 3.7.4

**Backward chaining**

@3 sec 3.7.5

@sub knowledge base of Example 15 => knowledge base used in the example

# Module 4: First Order Logic

## First-Order Logic: Syntax and Semantics :: Compare propositional logic with first-order logic. Explain the syntax and the semantics of first-order logic. [10 marks]

@4 sec 4.1

**Models**

@4 sec 4.2.1

**Symbols and interpretations**

@4 sec 4.2.2

## Quantifiers :: Explain the universal and existential quantifiers and nested quantifiers. Translate English sentences into first-order logic. [10 marks]

@4 sec 4.2.3

**Equality**

@4 sec 4.2.4

## Using First-Order Logic :: Explain assertions, queries, the kinship domain and the Wumpus world in first-order logic. [8 marks]

@4 sec 4.3.1

**The kinship domain**

@4 sec 4.3.2

**The Wumpus world**

@4 sec 4.3.4

## Knowledge Engineering :: Explain the steps of the knowledge-engineering process in first-order logic. Apply them to the one-bit full adder circuit. [12 marks]

@4 sec 4.4

**The knowledge-engineering process**

@4 sec 4.4.1

@no 3

**The electronic circuits domain**

@4 sec 4.4.2

@no 4

@nocode Python program: check

## Propositional versus First-Order Inference :: Explain Universal Instantiation and Existential Instantiation. How is first-order inference reduced to propositional inference? [8 marks]

@4 sec 4.5.1

**Reduction to propositional inference**

@4 sec 4.5.2

## Unification and Generalized Modus Ponens :: State Generalized Modus Ponens. Explain unification with its algorithm and examples. [10 marks]

@4 sec 4.6.1

**Unification**

@4 sec 4.6.2

## Forward Chaining :: Explain first-order definite clauses and forward chaining with an algorithm and a proof tree. [10 marks]

@4 sec 4.7.1

**Forward-chaining algorithm**

@4 sec 4.7.2

@no 11

# Module 5: Inference and Classical Planning

## Backward Chaining :: Explain backward chaining with its algorithm and a proof tree. Write a note on Prolog. [10 marks]

@5 sec 5.1

**Prolog**

@5 sec 5.1.1

@sub The examples of this module use the story of Module 4 again. => The proof below uses this knowledge base.

## Resolution in First-Order Logic :: Explain the steps to convert a first-order sentence to CNF. Prove a statement by resolution. [12 marks]

@5 sec 5.2.1

**The resolution rule**

@5 sec 5.2.2

@nocode Python program: resolution

## Classical Planning and PDDL :: What is classical planning? Explain the representation of states, actions and goals in PDDL. [10 marks]

@5 sec 5.3

**PDDL: Planning Domain Definition Language**

@5 sec 5.3.1

@no 8

## Air Cargo, Spare Tyre and Blocks World :: Write the PDDL descriptions of the air cargo problem, the spare tyre problem and the blocks world. Give a plan for each. [12 marks]

**The air cargo problem**

@5 sec 5.3.2

**The spare tyre problem**

@5 sec 5.3.3

**The blocks world**

@5 sec 5.3.4

## Planning as State-Space Search :: Explain forward and backward state-space search for planning. Explain the heuristics for planning. [12 marks]

@5 sec 5.4

**Forward (progression) search**

@5 sec 5.4.1

@no 9

@nocode Python program: forward planner

@drop The planner finds the same plan

**Backward (regression) search**

@5 sec 5.4.2

@no 11

**Heuristics for planning**

@5 sec 5.4.3

@no 12

## Planning Graphs and Mutex Links :: What is a planning graph? Explain it with the cake problem. Explain the rules for mutex links. [10 marks]

@5 sec 5.5

@sub The heuristics above can be inaccurate. => Simple heuristics can be inaccurate.

**The cake problem**

@5 sec 5.5.1

**Rules for mutex links**

@5 sec 5.5.2

@nocode Python program: levels

@drop The program agrees with the figure

## The GRAPHPLAN Algorithm :: Explain the GRAPHPLAN algorithm with the spare tyre problem. Explain the heuristics from planning graphs and why GRAPHPLAN always stops. [12 marks]

@5 sec 5.5.4

@sub Apply GRAPHPLAN to the problem of section 5.3.3. => Apply GRAPHPLAN to the spare tyre problem: put the good spare tyre from the trunk on the axle.

**Heuristics from planning graphs**

@5 sec 5.5.3

@no 14

**Termination**

@5 sec 5.5.5
