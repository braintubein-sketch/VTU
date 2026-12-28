---
code: BAD402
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

## Foundations and History of AI :: Explain the disciplines that contributed to AI. Explain the history of AI in brief. [10 marks]

@1 sec 1.2

**History of AI**

@1 fig Time line

@1 table | Year | Event

## Agents and Rationality :: Explain agents, percept sequence, agent function and agent program with the vacuum world. What is a rational agent? [10 marks]

@1 sec 1.4

**Rational agent**

@1 sec 1.5

**Omniscience, learning and autonomy**

@1 sec 1.5.1

## PEAS and Task Environments :: What is PEAS? Give the PEAS description of an automated taxi. Explain the properties of task environments with examples. [10 marks]

@1 sec 1.6.1

**Properties of task environments**

@1 sec 1.6.2

## Simple Reflex and Model-Based Agents :: Explain the simple reflex agent and the model-based reflex agent with diagrams and algorithms. [10 marks]

@1 sec 1.7

**Simple reflex agents**

@1 sec 1.7.2

**Model-based reflex agents**

@1 sec 1.7.3

@sub The score of 10 agrees with Example 1. => The vacuum agent gets a score of 10.

## Goal-Based and Utility-Based Agents :: Explain the goal-based agent and the utility-based agent with neat diagrams. [8 marks]

**Goal-based agents**

@1 sec 1.7.4

**Utility-based agents**

@1 sec 1.7.5

## Learning Agents :: Explain the general learning agent with a neat diagram. How do the components of agent programs represent states? [8 marks]

@1 sec 1.7.6

**Representation of states**

@1 sec 1.7.7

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

## Heuristic Functions :: Explain the heuristics h1 and h2 for the 8-puzzle, dominance and the effective branching factor. How are admissible heuristics found? [10 marks]

@3 sec 3.2

@no 5

**Effect of heuristic accuracy**

@3 sec 3.2.1

**Finding admissible heuristics**

@3 sec 3.2.2

## Hill Climbing, Simulated Annealing and AO* :: Explain hill climbing and its problems, simulated annealing and the AO\* algorithm. [12 marks]

@3 sec 3.3

**The AO* algorithm**

@3 sec 3.4.1

## Knowledge-Based Agents and the Wumpus World :: Explain the knowledge-based agent with its program. Explain the Wumpus world and the reasoning of the agent in it. [10 marks]

@3 sec 3.5

**The Wumpus world**

@3 sec 3.6

## Propositional Logic :: Explain the syntax and semantics of propositional logic. Define entailment, equivalence, validity and satisfiability. [10 marks]

@3 sec 3.7

**Syntax**

@3 sec 3.8.1

**Semantics**

@3 sec 3.8.2

**Equivalence, validity and satisfiability**

@3 sec 3.8.4

@no 12

@sub The agent of Example 9 => The agent in the Wumpus world

## Resolution and Forward Chaining :: Convert sentences to CNF. Explain resolution, forward chaining and backward chaining in propositional logic with examples. [12 marks]

**Resolution**

@3 sec 3.9.2

@no 16

**Forward chaining**

@3 sec 3.9.4

**Backward chaining**

@3 sec 3.9.5

# Module 4: First-Order Logic and Inference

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

## Unification and Generalized Modus Ponens :: Explain the inference rules for quantifiers. State Generalized Modus Ponens. Explain unification with its algorithm and examples. [12 marks]

@4 sec 4.4.1

**Generalized Modus Ponens**

@4 sec 4.5.1

**Unification**

@4 sec 4.5.2

## Forward Chaining :: Explain first-order definite clauses and forward chaining with an algorithm and a proof tree. [10 marks]

@4 sec 4.6.1

**Forward-chaining algorithm**

@4 sec 4.6.2

@no 9

## Backward Chaining :: Explain backward chaining with its algorithm and a proof tree. Write a note on Prolog. [8 marks]

@4 sec 4.7

**Prolog**

@4 sec 4.7.1

## Resolution in First-Order Logic :: Explain the steps to convert a first-order sentence to CNF. Prove a statement by resolution. [12 marks]

@4 sec 4.8.1

**The resolution rule**

@4 sec 4.8.2

@no 14

# Module 5: Uncertain Knowledge and Expert Systems

## Acting under Uncertainty :: Explain acting under uncertainty. Why does logic fail in uncertain domains? Explain rational decisions. [8 marks]

@5 sec 5.1

**Why logic fails**

@5 sec 5.1.1

**Rational decisions**

@5 sec 5.1.2

## Basic Probability Notation :: Explain prior and conditional probability, random variables and the axioms of probability. [10 marks]

@5 sec 5.2.1

**Axioms of probability**

@5 sec 5.2.2

## Full Joint Distribution and Independence :: Explain inference using full joint distributions with an example. Explain independence. [10 marks]

@5 sec 5.3

**Independence**

@5 sec 5.4

@sub # joint probability => #joint probability

@sub in the table of section 5.3 => in the table above

## Bayes' Rule :: State and prove Bayes' rule. Solve a problem on medical diagnosis. Explain the naive Bayes model. [12 marks]

@5 sec 5.5

**Naive Bayes model**

@5 sec 5.5.1

@no 10

## Wumpus World with Probability :: Explain how probability is used in the Wumpus world to choose the safest square. [8 marks]

@5 sec 5.6

## Architecture of an Expert System :: What is an expert system? Explain its architecture with a neat diagram. How is domain knowledge represented? [10 marks]

@5 sec 5.7

**Representing domain knowledge**

@5 sec 5.8

**Certainty factors**

@5 sec 5.8.1

## Shells, Explanation and Knowledge Acquisition :: Explain expert system shells, explanation and knowledge acquisition. [10 marks]

@5 sec 5.9

**Explanation**

@5 sec 5.10

**Knowledge acquisition**

@5 sec 5.11

@no 15

@drop - **META-DENDRAL**

@drop **Other ways
