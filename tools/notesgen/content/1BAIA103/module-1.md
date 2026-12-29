---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 1
title: Introduction to AI; Machine Intelligence; Knowledge Representation
syllabus: Introduction to Artificial Intelligence: AI, how does AI work, advantages and disadvantages, history of AI, types of AI - weak AI, strong AI, reactive machines, limited memory, theory of mind, self-awareness; is AI the same as augmented intelligence and cognitive computing; machine learning and deep learning. Machine intelligence: defining intelligence, components of intelligence, differences between human and machine intelligence, agent and environment, search, uninformed search algorithms, informed search algorithms - pure heuristic search, best-first search (greedy search). Knowledge representation: introduction, knowledge-based agent, types of knowledge. (Textbook 1: Reema Thareja, Artificial Intelligence: Beyond Classical AI, Pearson: Ch. 1 (1.1-1.5), Ch. 3 (3.1-3.7.2), Ch. 4 (4.1-4.4))
---

# 1.1 Artificial Intelligence

**Artificial Intelligence (AI)** is the branch of computer science that builds **machines and software that can perform tasks which normally require human intelligence**: understanding language, recognising images and speech, learning from experience, reasoning, solving problems and making decisions. John McCarthy, who coined the term in 1956, defined it as "the science and engineering of making intelligent machines".

Everyday examples: voice assistants (Siri, Alexa, Google Assistant), recommendations on YouTube, Netflix and Amazon, face unlock on phones, spam filters, Google Maps traffic predictions, chatbots such as ChatGPT and Gemini, and language translation.

## 1.1.1 How does AI work?

Most modern AI systems **learn patterns from data** instead of following rules written by hand:

:::fig How a typical AI system works
type: flow
Data | text, images, sensor readings, past records | blue
Training | an algorithm finds patterns and builds a model | cream
Model | learned parameters (e.g. a neural network) | green
Prediction / decision | applies the model to new inputs | pink
Feedback | results are checked; the model is improved | lav
:::

1. **Collect data** relevant to the task (for example, thousands of labelled photos of cats and dogs).
2. **Train a model:** a learning algorithm adjusts the model's parameters so that its outputs match the examples as closely as possible.
3. **Evaluate** the model on data it has not seen before.
4. **Deploy and infer:** the trained model is used to make predictions or decisions on new inputs.
5. **Improve:** feedback and new data are used to retrain and improve the model.

Older (classical) AI also uses **rules and search**: knowledge is written as rules (expert systems), and problems are solved by searching through possible actions (Section 1.6).

## 1.1.2 Advantages and disadvantages of AI

| Advantages | Disadvantages |
|---|---|
| **Reduces human error** and works with high accuracy on well-defined tasks | **High cost** of development, data, hardware and maintenance |
| **Works 24 × 7** without fatigue | **Job displacement** in repetitive work |
| Handles **repetitive and dangerous tasks** (mines, space, bomb disposal) | **Lacks common sense, emotions and creativity** of humans |
| **Fast decision-making** on huge amounts of data | **Bias:** learns unfair patterns present in data |
| **Personalisation** (recommendations, learning apps) | **Privacy** and security risks; misuse (deepfakes, fake news) |
| **Digital assistance** (chatbots, voice assistants) | Can make confident **mistakes** ("hallucinations"); hard to explain decisions |
| New inventions in medicine, science and engineering | Over-dependence on machines; energy use of large models |

## 1.1.3 History of Artificial Intelligence

| Year | Milestone |
|---|---|
| 1943 | Warren McCulloch and Walter Pitts propose a mathematical model of an artificial neuron |
| 1950 | Alan Turing publishes "Computing Machinery and Intelligence" and proposes the **Turing test** |
| 1956 | **Dartmouth conference**: the term "Artificial Intelligence" is coined by John McCarthy; AI becomes a field |
| 1958 | McCarthy develops the LISP programming language; Rosenblatt's perceptron |
| 1966 | ELIZA, an early chatbot, by Joseph Weizenbaum |
| 1974-1980 | First "**AI winter**": funding falls when early promises are not met |
| 1980s | **Expert systems** (e.g. XCON for configuring computers) become commercially successful |
| 1987-1993 | Second AI winter |
| 1997 | IBM's **Deep Blue** defeats world chess champion Garry Kasparov |
| 2011 | IBM Watson wins the quiz show Jeopardy!; Apple introduces Siri |
| 2012 | Deep learning breakthrough: AlexNet wins the ImageNet image-recognition contest |
| 2016 | DeepMind's **AlphaGo** defeats Go champion Lee Sedol |
| 2017 | The **Transformer** architecture is introduced ("Attention Is All You Need") |
| 2020 | AlphaFold solves protein-structure prediction to high accuracy; GPT-3 released |
| 2022 | **ChatGPT** released; generative AI reaches the general public |
| 2023 onwards | Multimodal AI (text, image, audio, video), AI assistants and agents; AI regulations such as the EU AI Act |

# 1.2 Types of Artificial Intelligence

## 1.2.1 Based on capability

- **Weak AI (Narrow AI):** designed and trained for **one specific task** (or a narrow range). It cannot do things outside that task. **All AI that exists today is narrow AI**: chess engines, face recognition, spam filters, recommendation systems, even large chatbots.
- **Strong AI (General AI, AGI):** a hypothetical machine with **human-level intelligence** that can understand, learn and apply knowledge to **any** intellectual task, like a human. It does not yet exist.
- **Super AI (Artificial Superintelligence):** a hypothetical AI that **surpasses human intelligence** in every field. It is a subject of research and debate.

## 1.2.2 Based on functionality

| Type | Description | Examples |
|---|---|---|
| **Reactive machines** | The most basic AI: reacts to the **current situation only**; no memory, cannot use past experience | IBM Deep Blue (chess), simple game AI |
| **Limited memory** | Uses **recent past data** (stored for a short time) to make decisions; most current AI | Self-driving cars (observe speed and position of nearby cars), chatbots using conversation context |
| **Theory of mind** | Would understand human **emotions, beliefs, intentions** and interact socially | Research stage (social robots are early attempts) |
| **Self-awareness** | Would have its own **consciousness**, feelings and self-awareness | Hypothetical; does not exist |

:::fig Types of AI
type: layers
labelw: 130
By capability | weak / narrow AI (today); strong / general AI (future); super AI (hypothetical) | blue
By functionality | reactive machines; limited memory; theory of mind; self-awareness | cream
:::

## 1.2.3 AI, augmented intelligence and cognitive computing

These terms are related but **not the same**:

| Term | Meaning | Focus |
|---|---|---|
| **Artificial intelligence** | Machines that perform intelligent tasks, possibly **on their own** (automation) | Making machines intelligent; can replace human effort for some tasks |
| **Augmented intelligence** (intelligence amplification) | AI designed to **assist and enhance human decision-making**, with the human in control | Human + machine together (e.g. AI that highlights suspicious areas in an X-ray for the doctor to confirm) |
| **Cognitive computing** | Systems that **simulate human thought processes**: understanding natural language, reasoning with uncertain data, learning and interacting naturally | Helping humans with complex, unstructured problems (e.g. IBM Watson for analysing documents) |

## 1.2.4 Machine learning and deep learning

**Machine learning (ML)** is a subset of AI in which systems **learn from data** to improve their performance without being explicitly programmed for each case. **Deep learning (DL)** is a subset of ML that uses **artificial neural networks with many layers** to learn complex patterns directly from raw data such as images, speech and text.

:::fig AI, machine learning and deep learning
type: layers
labelw: 130
Artificial intelligence | any technique that makes machines intelligent: rules, search, ML | blue
Machine learning | learns patterns from data: regression, decision trees, SVM, clustering | cream
Deep learning | many-layered neural networks: CNNs, RNNs, Transformers | green
:::

| Feature | Machine learning | Deep learning |
|---|---|---|
| Data needed | Works with small to medium data | Needs large amounts of data |
| Features | Mostly **hand-crafted** by experts | **Learned automatically** from raw data |
| Hardware | Runs on ordinary CPUs | Needs GPUs/TPUs |
| Training time | Shorter | Longer |
| Interpretability | Often easier to explain (decision trees) | Hard to explain ("black box") |
| Examples | Spam filter with selected features, house-price prediction | Face recognition, speech recognition, ChatGPT |

# 1.3 Machine Intelligence

## 1.3.1 Defining intelligence

**Intelligence** is the ability to **learn from experience, understand and reason, solve problems, adapt to new situations, and use knowledge** to achieve goals. **Machine intelligence** is the ability of a machine to show such behaviour.

## 1.3.2 Components of intelligence

- **Reasoning:** drawing conclusions from facts. **Deductive** (from general rules to specific conclusions, always correct if the premises are true) and **inductive** (from specific observations to general rules, may be wrong).
- **Learning:** gaining knowledge or skill by study, experience or being taught (auditory, episodic, motor, observational, perceptual, relational learning).
- **Problem solving:** finding a way from the present situation to a desired goal (planning, searching, decision-making).
- **Perception:** acquiring, interpreting and organising sensory information (vision, hearing, touch).
- **Linguistic intelligence:** understanding and using spoken and written language.

## 1.3.3 Inductive and deductive reasoning

**Reasoning** is the process of drawing a conclusion from facts that are already known. The two main types work in opposite directions.

:::fig Inductive and deductive reasoning work in opposite directions
type: layers
labelw: 130
Inductive | particular examples; a pattern is noticed; a general rule is formed (probable) | blue
Deductive | a general rule; it is applied to one case; a definite conclusion (certain) | cream
:::

- **Inductive reasoning** goes **from particular examples to a general rule**. The rule is only **probable**: one new example can prove it wrong. Example: "Every swan I have seen is white, so all swans are white." (One black swan breaks this rule.) Machine learning works this way: it learns a general model from many examples.
- **Deductive reasoning** goes **from a general rule to a particular conclusion**. If the rule and the fact are true, the conclusion is **certainly true**. Example: "All students of this class have a USN. Asha is a student of this class. So Asha has a USN." Expert systems and logic programs work this way.

| Basis | Inductive reasoning | Deductive reasoning |
|---|---|---|
| Direction | Specific to general (bottom-up) | General to specific (top-down) |
| Starts from | Observations and examples | A rule or fact accepted as true |
| Conclusion | Probable; may be wrong | Certain, if the starting statements are true |
| New knowledge | Forms new general rules | Applies rules that are already known |
| Use in AI | Machine learning from data | Expert systems, theorem proving |

## 1.3.4 Types of learning

| Type | How learning happens | Example |
|---|---|---|
| **Auditory learning** | By listening | A student learning from a recorded lecture |
| **Episodic learning** | By remembering a sequence of events that one has seen or lived through | Recalling the steps of last week's lab session |
| **Motor learning** | By repeated movement of the muscles | Learning to write, type or ride a bicycle |
| **Observational learning** | By watching and copying others | A child copying its parents |
| **Perceptual learning** | By recognising something met before | Knowing a friend's face in a crowd |
| **Relational learning** | By comparing things through the relation between them, not their exact values | Adding less salt because the dish was too salty last time |
| **Spatial learning** | Through maps, pictures and the position of things | Planning a route after studying a map |
| **Stimulus-response learning** | By giving a particular response to a particular signal | A dog that comes to the door when the bell rings |

## 1.3.5 Differences between human and machine intelligence

| Basis | Human intelligence | Machine intelligence |
|---|---|---|
| Nature | Natural, based on biological brain (about 86 billion neurons) | Artificial, based on algorithms, data and hardware |
| Learning | Learns from few examples, experience and emotions | Needs large amounts of data and training |
| Speed and memory | Slower calculation; limited, imperfect memory | Very fast computation; large, exact memory |
| Creativity and emotion | Creative, emotional, imaginative, has common sense | Limited creativity; no emotions or real understanding |
| Adaptability | Adapts easily to new, unexpected situations | Works well only within its training; struggles with new situations |
| Multitasking | Handles many different tasks | Usually specialised for one task |
| Energy | About 20 W for the brain | Large models need megawatts for training |
| Errors | Fatigue, distraction, bias | Bias in data, errors outside training conditions |

# 1.4 Agent and Environment

An **agent** is anything that **perceives its environment through sensors** and **acts on it through actuators**. The **environment** is everything outside the agent that it interacts with. A **rational agent** chooses the action that is expected to **maximise its performance measure**, given what it has perceived.

:::fig An agent interacting with its environment
type: seq
lanes: Environment | world | blue, Agent | sensors; program; actuators | cream
Environment -> Agent : percepts (via sensors)
Agent -> Environment : actions (via actuators)
Environment -> Agent : new percepts
:::

| Agent | Sensors | Actuators | Environment |
|---|---|---|---|
| Human | Eyes, ears, skin | Hands, legs, voice | Physical world |
| Self-driving car | Cameras, LIDAR, radar, GPS | Steering, accelerator, brakes | Roads, traffic, pedestrians |
| Robot vacuum cleaner | Bump, dirt and cliff sensors, camera | Wheels, brushes, suction | Room |
| Chatbot | Text input | Text output | Users, conversation |

**PEAS description:** an agent's task is specified by its **P**erformance measure, **E**nvironment, **A**ctuators and **S**ensors. For a self-driving taxi: P = safety, speed, legality, comfort; E = roads, traffic, pedestrians, weather; A = steering, accelerator, brake, horn; S = cameras, LIDAR, GPS, speedometer.

**Types of agents:** simple reflex agents (act on the current percept using condition-action rules), model-based reflex agents (keep an internal model of the world), goal-based agents (choose actions that achieve goals), utility-based agents (choose actions that maximise a utility or happiness value) and learning agents (improve their performance from experience).

**Properties of environments:** fully or partially observable; deterministic or stochastic; episodic or sequential; static or dynamic; discrete or continuous; single-agent or multi-agent. (Chess is fully observable, deterministic, sequential, static, discrete and multi-agent; driving is partially observable, stochastic, sequential, dynamic, continuous and multi-agent.)

# 1.5 Search

Many AI problems can be solved by **searching** for a sequence of actions that leads from a starting situation to a goal. A **search problem** is defined by:

- **Initial state:** where the agent starts.
- **Actions:** the moves available in each state.
- **Transition model:** the state that results from each action.
- **Goal test:** checks whether a state is a goal.
- **Path cost:** the cost of a sequence of actions (sum of step costs).

The possible paths form a **search tree**. Search algorithms differ in **which node to expand next**. They are judged by: **completeness** (does it always find a solution if one exists?), **optimality** (does it find the lowest-cost solution?), **time complexity** and **space complexity** (in terms of b = branching factor, d = depth of the shallowest goal, m = maximum depth).

## 1.5.1 Uninformed (blind) search algorithms

Uninformed algorithms have **no information about how close a state is to the goal**; they only know how to generate successors and recognise a goal.

| Algorithm | Strategy | Complete? | Optimal? | Time | Space |
|---|---|---|---|---|---|
| **Breadth-first search (BFS)** | Expand the **shallowest** node first (FIFO queue) | Yes (finite b) | Yes, if all steps cost the same | O(b^{d}) | O(b^{d}) |
| **Depth-first search (DFS)** | Expand the **deepest** node first (LIFO stack) | No (can go down an infinite path) | No | O(b^{m}) | O(bm) |
| **Uniform-cost search (UCS)** | Expand the node with the **lowest path cost** g(n) (priority queue) | Yes | **Yes** | Depends on costs | Depends on costs |
| **Depth-limited search** | DFS with a depth limit l | No (if goal deeper than l) | No | O(b^{l}) | O(bl) |
| **Iterative deepening DFS** | Repeated depth-limited search with limit 0, 1, 2, ... | Yes | Yes (equal step costs) | O(b^{d}) | O(bd) |
| **Bidirectional search** | Search forward from start and backward from goal until they meet | Yes (with BFS) | Yes (with BFS, equal costs) | O(b^{d/2}) | O(b^{d/2}) |

:::fig Example search tree: start S, goal G, with the heuristic value h beside each node
type: draw
size: 150 78
line 75 66 45 46 thin
line 75 66 105 46 thin
line 45 46 28 22 thin
line 45 46 62 22 thin
line 105 46 88 22 thin
line 105 46 122 22 thin
circle 75 66 6 thick fill=blue
text 75 64 "S" center bold size=7
text 84 69 "h=10" size=6
circle 45 46 6 thick fill=cream
text 45 44 "A" center bold size=7
text 30 49 "h=7" size=6
circle 105 46 6 thick fill=cream
text 105 44 "B" center bold size=7
text 113 49 "h=3" size=6
circle 28 22 6 thick fill=grey
text 28 20 "C" center bold size=7
text 28 10 "h=8" center size=6
circle 62 22 6 thick fill=grey
text 62 20 "D" center bold size=7
text 62 10 "h=6" center size=6
circle 88 22 6 thick fill=grey
text 88 20 "E" center bold size=7
text 88 10 "h=4" center size=6
circle 122 22 6 thick fill=green
text 122 20 "G" center bold size=7
text 122 10 "h=0 (goal)" center size=6
:::

:::note Example 1 (BFS and DFS on the tree above)
Breadth-first search (left to right): expands level by level: **S, A, B, C, D, E, G**. The goal G is reached after visiting 7 nodes; path S → B → G.
Depth-first search (left child first): goes deep before backtracking: **S, A, C, D, B, E, G**. It also reaches G, but on a larger tree it could go down a long useless branch first.
:::

**Steps of depth-first search:**

1. Put the start node on the **stack**.
2. If the stack is empty, stop with failure.
3. Remove the **top node** n from the stack. If n is the goal, stop with success.
4. If n was not visited before, mark it as visited and push its children on the stack, the right child first, so that the **left child is on top**.
5. Go to step 2. When a node has no children, the next node on the stack is taken: this is the **backtracking** of DFS.

| Step | Node removed | Stack after the step (top on the left) |
|---|---|---|
| 1 | S | A, B |
| 2 | A | C, D, B |
| 3 | C | D, B |
| 4 | D | B |
| 5 | B | E, G |
| 6 | E | G |
| 7 | G | goal reached |

DFS needs **little memory** (only the current path and the waiting children), but it may miss the shortest path and can get lost in a very deep branch.

## 1.5.2 Informed (heuristic) search algorithms

Informed algorithms use a **heuristic function h(n)**: an **estimate of the cost from node n to the nearest goal** (for example, the straight-line distance to the destination on a map). A good heuristic guides the search towards the goal and saves a lot of time.

- **Pure heuristic search:** expands nodes in order of their **heuristic value h(n) only**. It keeps an **OPEN list** (nodes generated but not yet expanded) and a **CLOSED list** (nodes already expanded). At each step it removes the node with the **lowest h(n)** from OPEN, expands it, moves it to CLOSED, and adds its successors to OPEN, until a goal is reached.
- **Best-first search (greedy search):** a form of best-first search that **always expands the node that appears closest to the goal**, i.e. uses the evaluation function **f(n) = h(n)**. It uses a priority queue ordered by h(n).

**Greedy best-first search algorithm:**

1. Put the start node in OPEN.
2. If OPEN is empty, stop with failure.
3. Remove the node n with the **lowest h(n)** from OPEN and place it in CLOSED.
4. Generate the successors of n. If any successor is a goal, stop with success; otherwise add each successor (not already in OPEN or CLOSED) to OPEN.
5. Go to step 2.

:::note Example 2 (greedy best-first search on the tree above)
Step 1: OPEN = {S(10)}. Expand S: OPEN = {A(7), B(3)}.
Step 2: lowest h is B(3). Expand B: OPEN = {A(7), E(4), G(0)}.
Step 3: lowest h is G(0): **goal reached**. Path **S → B → G**, expanding only S and B.
Greedy search found the goal much faster than BFS (2 expansions instead of examining 7 nodes) because the heuristic pointed in the right direction.
:::

**Properties of greedy best-first search:** **fast** in practice with a good heuristic; but **not optimal** (it may choose a path that looks good locally but costs more overall) and **not complete** in general (it can get stuck in loops without the CLOSED list). Time and space O(b^{m}) in the worst case. **A* search** improves on it by using f(n) = g(n) + h(n), the cost so far plus the estimated remaining cost, and is optimal with an admissible heuristic.

# 1.6 Knowledge Representation

## 1.6.1 Introduction

Humans solve problems using **knowledge** about the world. For an AI system to reason, its knowledge must be stored in a form that a computer can use: this is **knowledge representation and reasoning (KR&R)**. It deals with **what** knowledge to store (objects, events, facts, relationships, rules, meta-knowledge) and **how** to represent it so that new conclusions can be **inferred**.

**What to represent:** objects (cars have wheels), events (it rained yesterday), performance (how to ride a bicycle), meta-knowledge (knowledge about what we know), facts (truths about the world) and the knowledge base itself.

## 1.6.2 Knowledge-based agent

A **knowledge-based agent** keeps an internal **knowledge base (KB)**: a set of **sentences** in a knowledge representation language that describe the world. It works with two components:

- **Knowledge base:** the store of facts and rules (domain-specific).
- **Inference engine:** applies logical rules to the KB to **derive new facts** and decide what to do (domain-independent).

:::fig Knowledge-based agent cycle
type: flow
Percept | agent observes the world | blue
TELL | add the percept to the KB | cream
ASK | query the KB: which action is best? | green
Inference engine | reasons over facts and rules | pink
Action | perform it and TELL the KB | lav
:::

The agent repeatedly **TELLs** the KB what it perceives, **ASKs** the KB what action to take, and **TELLs** it the action it performed. A KB agent can be described at three levels: the **knowledge level** (what it knows and its goals), the **logical level** (how knowledge is encoded in sentences) and the **implementation level** (the actual data structures and algorithms).

## 1.6.3 Types of knowledge

| Type | Description | Example |
|---|---|---|
| **Declarative knowledge** | Knowledge **about** something: facts and concepts ("knowing that") | "Paris is the capital of France"; "Water boils at 100 °C" |
| **Procedural knowledge** | Knowledge of **how to do** something: rules, strategies, procedures ("knowing how") | How to solve a quadratic equation, how to drive a car |
| **Meta-knowledge** | Knowledge **about knowledge** | Knowing which rules apply in which situation; knowing what you do not know |
| **Heuristic knowledge** | Rules of thumb from experience that usually work | "If the engine does not start, check the battery first" |
| **Structural knowledge** | Relationships between concepts and objects | "A car is a vehicle"; "a wheel is part of a car" (is-a, part-of) |

**Ways to represent knowledge:** logical representation (propositional and predicate logic), **semantic networks** (graphs of concepts linked by relationships), **frames** (records with slots and values), and **production rules** (IF condition THEN action).

# Quick Revision

:::panel
- AI: machines doing tasks needing human intelligence; most modern AI learns patterns from data (data → training → model → prediction → feedback).
- History: 1943 neuron model, 1950 Turing test, 1956 Dartmouth (term AI), AI winters, 1997 Deep Blue, 2012 deep learning, 2016 AlphaGo, 2017 Transformer, 2022 ChatGPT.
- Types by capability: weak/narrow (all current AI), strong/general, super AI. By functionality: reactive machines, limited memory, theory of mind, self-awareness.
- Augmented intelligence assists humans; cognitive computing simulates human thought; DL ⊂ ML ⊂ AI.
- Intelligence components: reasoning, learning, problem solving, perception, linguistic intelligence. Inductive reasoning: examples to rule (probable); deductive: rule to conclusion (certain). Humans: creative, adaptable, emotional; machines: fast, exact, need data.
- Agent: perceives via sensors, acts via actuators; PEAS; reflex, model-based, goal-based, utility-based, learning agents; environment properties.
- Search problem: initial state, actions, transition model, goal test, path cost. Uninformed: BFS (complete, optimal for equal costs), DFS (low memory, not complete/optimal), UCS, DLS, IDDFS, bidirectional.
- Informed: heuristic h(n); pure heuristic search with OPEN/CLOSED lists; greedy best-first f(n) = h(n): fast but not optimal or complete; A*: f = g + h.
- KR: knowledge base + inference engine; TELL/ASK; knowledge types: declarative, procedural, meta, heuristic, structural.
:::

# 1.7 Important Exam Questions

:::panel
1. Define artificial intelligence. Explain how AI works with a neat diagram.
2. List the advantages and disadvantages of AI.
3. Write a note on the history of AI.
4. Explain the types of AI based on capability and functionality.
5. Is artificial intelligence the same as augmented intelligence and cognitive computing? Explain.
6. Differentiate between machine learning and deep learning.
7. Define intelligence. Explain the components of intelligence and differences between human and machine intelligence.
8. What is reasoning? Differentiate between inductive and deductive reasoning with examples.
9. Explain the types of learning with examples.
10. What is an agent? Explain agent and environment with examples and the PEAS description.
11. Explain uninformed search algorithms (BFS, DFS, UCS, IDDFS) with their properties.
12. Write the steps of depth-first search and trace it on an example tree.
13. Explain pure heuristic search and greedy best-first search with an example.
14. What is a knowledge-based agent? Explain the types of knowledge.
:::
