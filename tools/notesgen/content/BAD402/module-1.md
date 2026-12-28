---
code: BAD402
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 1
title: Introduction to AI and Intelligent Agents
syllabus: Introduction: What is AI? Foundations and History of AI. Intelligent Agents: Agents and environment, Concept of Rationality, The nature of environment, The structure of agents. (Text book 1: Russell and Norvig, Artificial Intelligence, 3rd edition: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 2.4)
---

# 1.1 What is AI?

**Artificial intelligence (AI)** is the field that tries not only to understand intelligence but also to **build intelligent entities**: machines that perceive, reason, learn and act. The name was first used in **1956**.

Different people have defined AI in different ways. The definitions differ on two points:

- Is the system judged by its **thinking** (reasoning) or by its **behaviour** (acting)?
- Is success measured against **human** performance or against an ideal performance called **rationality**? A system is rational if it does the "right thing", given what it knows.

This gives **four approaches to AI**.

:::fig Four approaches to AI
type: draw
size: 460 137.4
text 180 125.4 "measured against humans" center italic size=7.2
text 350 125.4 "measured against rationality" center italic size=7.2
text 84 89.4 "thinking" right bold size=7.6
text 84 29.4 "acting" right bold size=7.6
poly 100 67 260 67 260 117 100 117 thin fill=blue
text 180 97.4 "Thinking humanly" center bold size=8
text 180 81.4 "cognitive modelling" center size=7.2
poly 270 67 430 67 430 117 270 117 thin fill=cream
text 350 97.4 "Thinking rationally" center bold size=8
text 350 81.4 "laws of thought (logic)" center size=7.2
poly 100 7 260 7 260 57 100 57 thin fill=green
text 180 37.4 "Acting humanly" center bold size=8
text 180 21.4 "Turing test" center size=7.2
poly 270 7 430 7 430 57 270 57 thin fill=pink
text 350 37.4 "Acting rationally" center bold size=8
text 350 21.4 "rational agent" center size=7.2
:::

## 1.1.1 Acting humanly: the Turing test approach

**Alan Turing** proposed the test in **1950**. A human interrogator puts written questions and receives written answers. The computer passes the test if the interrogator **cannot tell whether the answers come from a person or from a computer**.

:::fig The Turing test
type: draw
size: 460 134.4
poly 25 46 135 46 135 80 25 80 thin fill=blue
text 80 64.6 "human" center bold size=7.6
text 80 56 "interrogator" center bold size=7.6
line 230 7 230 119 dash
text 230 122.4 "wall or screen" center italic size=6.8
poly 320 81 420 81 420 109 320 109 thin fill=pink
text 370 92.3 "computer" center bold size=7.6
poly 320 17 420 17 420 45 320 45 thin fill=green
text 370 28.3 "person" center bold size=7.6
arrow 136 71 318 97 navy
arrow 318 89 136 65 navy
arrow 136 59 318 35 navy
arrow 318 27 136 53 navy
text 180 92.4 "questions" center size=6.8
text 180 26.4 "answers" center size=6.8
text 80 24.4 "which one is the computer?" center italic size=7
:::

To pass the test, the computer needs these capabilities:

1. **Natural language processing**, to communicate in a human language.
2. **Knowledge representation**, to store what it knows or hears.
3. **Automated reasoning**, to use the stored information to answer questions and draw new conclusions.
4. **Machine learning**, to adapt to new circumstances and to detect patterns.

The test avoids direct physical contact. In the **total Turing test** there is also a video signal and objects can be passed through a hatch. For this the computer also needs:

5. **Computer vision**, to perceive objects.
6. **Robotics**, to manipulate objects and move about.

These six disciplines make up most of AI. Researchers do not spend much effort on passing the test itself. It is more important to study the principles of intelligence than to copy a human, just as aircraft were built by studying aerodynamics and not by imitating birds.

## 1.1.2 Thinking humanly: the cognitive modelling approach

If we say that a program thinks like a human, we must know **how humans think**. There are three ways to find out:

- **introspection:** trying to catch our own thoughts as they go by;
- **psychological experiments:** observing a person in action;
- **brain imaging:** observing the brain in action.

When the theory is precise enough, it can be written as a program. If the input-output behaviour of the program matches that of humans, some of its mechanisms may also operate in humans. The **General Problem Solver (GPS)** of Newell and Simon (1961) was compared with the steps of human subjects who solved the same problems. The field of **cognitive science** brings together computer models from AI and experiments from psychology.

## 1.1.3 Thinking rationally: the "laws of thought" approach

**Aristotle** tried to codify "right thinking". His **syllogisms** are patterns of argument that always give correct conclusions from correct premises:

*All students of this class have a laptop. Ravi is a student of this class. Therefore Ravi has a laptop.*

This started the field of **logic**. By 1965 there were programs that could, in principle, solve any solvable problem described in logical notation. The **logicist** tradition within AI builds on such programs. There are two main obstacles:

- It is not easy to state **informal knowledge** in the formal terms of logic, particularly when the knowledge is less than 100% certain.
- There is a big difference between solving a problem **"in principle" and in practice**. Even a problem with a few hundred facts can exhaust the computer if it has no guidance on which steps to try first.

## 1.1.4 Acting rationally: the rational agent approach

An **agent** is something that acts. A computer agent is expected to do more: operate autonomously, perceive its environment, persist over a long time, adapt to change, and pursue goals. A **rational agent** acts so as to achieve the **best outcome**, or, when there is uncertainty, the **best expected outcome**.

This approach has two advantages over the others:

1. It is **more general** than the "laws of thought" approach. Correct inference is only one of several ways to act rationally. Pulling your hand back from a hot stove is a reflex action, and it is better than a slow, careful decision.
2. It is **more suited to scientific development**. The standard of rationality is mathematically well defined and completely general, while human behaviour is adapted to one specific environment.

Perfect rationality (always doing the right thing) is not possible in complicated environments, because the computation is too large. Acting appropriately when there is not enough time is called **limited rationality**.

| Approach | Main idea | Example or test | Difficulty |
|---|---|---|---|
| **Acting humanly** | Behave like a person | Turing test | Imitation is not understanding |
| **Thinking humanly** | Model the human mind | Cognitive science, GPS | We must know how humans think |
| **Thinking rationally** | Correct inference | Logic, syllogisms | Informal and uncertain knowledge |
| **Acting rationally** | Do the right thing | Rational agent | Limited time and information |

# 1.2 The Foundations of AI

Eight disciplines contributed ideas, viewpoints and techniques to AI.

:::fig Disciplines that contributed to AI
type: draw
size: 460 157
poly 278 79 277.6 81.3 276.4 83.7 274.3 85.9 271.6 88 268.1 90 263.9 91.7 259.2 93.3 254 94.6 248.4 95.6 242.4 96.4 236.3 96.8 230 97 223.7 96.8 217.6 96.4 211.6 95.6 206 94.6 200.8 93.3 196.1 91.7 191.9 90 188.4 88 185.7 85.9 183.6 83.7 182.4 81.3 182 79 182.4 76.7 183.6 74.3 185.7 72.1 188.4 70 191.9 68 196.1 66.3 200.8 64.7 206 63.4 211.6 62.4 217.6 61.6 223.7 61.2 230 61 236.3 61.2 242.4 61.6 248.4 62.4 254 63.4 259.2 64.7 263.9 66.3 268.1 68 271.6 70 274.3 72.1 276.4 74.3 277.6 76.7 thin fill=cream
text 230 80.6 "Foundations" center bold size=7.6
text 230 72 "of AI" center bold size=7.6
poly 48 125 132 125 132 143 48 143 thin fill=blue
text 90 131.5 "Philosophy" center size=7
line 196.9 92 132 134 navy
poly 188 133 272 133 272 151 188 151 thin fill=green
text 230 139.5 "Mathematics" center size=7
line 230 97 230 133 navy
poly 328 125 412 125 412 143 328 143 thin fill=pink
text 370 131.5 "Economics" center size=7
line 263.1 92 328 134 navy
poly 358 70 442 70 442 88 358 88 thin fill=blue
text 400 76.5 "Neuroscience" center size=7
line 278 79 358 79 navy
poly 328 15 412 15 412 33 328 33 thin fill=green
text 370 21.5 "Psychology" center size=7
line 263.1 66 328 24 navy
poly 178 7 282 7 282 25 178 25 thin fill=pink
text 230 13.5 "Computer engineering" center size=7
line 230 61 230 25 navy
poly 48 15 132 15 132 33 48 33 thin fill=blue
text 90 21.5 "Control theory" center size=7
line 196.9 66 132 24 navy
poly 18 70 102 70 102 88 18 88 thin fill=green
text 60 76.5 "Linguistics" center size=7
line 182 79 102 79 navy
:::

**1. Philosophy.** Can formal rules be used to draw valid conclusions? How does the mind arise from a physical brain? Where does knowledge come from? How does knowledge lead to action?

- **Aristotle** (384–322 B.C.) formulated a precise set of laws for the rational part of the mind.
- **Descartes** discussed the distinction between mind and matter. **Dualism** says that a part of the mind is outside nature. **Materialism** says that the operation of the brain according to the laws of physics constitutes the mind.
- **Empiricism** (Bacon, Locke) says that knowledge comes from the senses. Hume proposed **induction**: general rules are acquired by repeated associations.
- The **Vienna Circle** developed logical positivism; **confirmation theory** (Carnap) analysed how knowledge is acquired from experience.

**2. Mathematics.** What are the formal rules to draw valid conclusions? What can be computed? How do we reason with uncertain information?

- **Logic:** George Boole worked out propositional logic (1847), and Gottlob Frege extended it to objects and relations: **first-order logic** (1879).
- **Computation:** Gödel's **incompleteness theorem** (1931) showed that there are true statements that cannot be proved. Turing characterized what is **computable**. A problem is **intractable** if the time to solve it grows exponentially with its size. **NP-completeness** (Cook, Karp) helps to recognize such problems.
- **Probability:** Cardan, Pascal, Bernoulli, Laplace. **Bayes' rule** is the basis of most modern approaches to uncertain reasoning.

**3. Economics.** How should we make decisions so as to maximize the payoff, also when others may not go along, and when the payoff is far in the future?

- **Decision theory** combines probability theory with utility theory.
- **Game theory** (von Neumann and Morgenstern) studies situations where the actions of one player affect others.
- **Operations research** and **Markov decision processes** deal with a sequence of actions. Herbert Simon showed that **satisficing** (a "good enough" decision) describes human behaviour better.

**4. Neuroscience.** How do brains process information? The brain consists of nerve cells or **neurons**. A collection of simple cells can lead to thought, action and consciousness. Computers have a much faster cycle time, but the brain has far more storage and interconnection, and all its neurons are active at the same time.

**5. Psychology.** How do humans and animals think and act? **Behaviourism** studied only the percepts (stimuli) and the actions (responses). **Cognitive psychology** views the brain as an information-processing device. Craik (1943) specified three steps of a knowledge-based agent: translate the stimulus into an internal representation, manipulate it to derive new representations, and translate these back into action.

**6. Computer engineering.** How can we build an efficient computer? AI needs intelligence and an artefact. Hardware, operating systems, programming languages and tools come from this field. In return, AI pioneered ideas such as time sharing, interactive interpreters, the linked-list data type and automatic storage management.

**7. Control theory and cybernetics.** How can artefacts operate under their own control? The water clock with a regulator (Ktesibios, about 250 B.C.), the steam-engine governor and the thermostat are **self-regulating** systems with feedback. Norbert Wiener's book **Cybernetics** (1948) looked at purposeful behaviour as the reduction of the error between the current state and the goal state.

**8. Linguistics.** How does language relate to thought? Chomsky's theory of **syntactic structures** (1957) could explain the creativity of language, and it was formal enough to be programmed. **Computational linguistics (natural language processing)** was born. Understanding a language needs knowledge of the subject and the context, not only of the sentences.

# 1.3 The History of AI

:::fig Time line of AI
type: draw
size: 460 103.6
arrow 8 51.7 456 51.7 navy
dot 35 51.7
line 35 51.7 35 69.7 navy
text 35 91.6 "artificial" center size=6.6
text 35 83 "neuron" center size=6.6
text 35 73.1 "1943" center bold size=7
dot 90 51.7
line 90 51.7 90 33.7 navy
text 90 15.6 "Turing" center size=6.6
text 90 7 "test" center size=6.6
text 90 25.1 "1950" center bold size=7
dot 145 51.7
line 145 51.7 145 69.7 navy
text 145 91.6 "Dartmouth:" center size=6.6
text 145 83 "AI is born" center size=6.6
text 145 73.1 "1956" center bold size=7
dot 205 51.7
line 205 51.7 205 33.7 navy
text 205 15.6 "knowledge-based" center size=6.6
text 205 7 "systems" center size=6.6
text 205 25.1 "1969" center bold size=7
dot 265 51.7
line 265 51.7 265 69.7 navy
text 265 91.6 "AI becomes" center size=6.6
text 265 83 "an industry" center size=6.6
text 265 73.1 "1980" center bold size=7
dot 320 51.7
line 320 51.7 320 33.7 navy
text 320 15.6 "neural nets" center size=6.6
text 320 7 "return" center size=6.6
text 320 25.1 "1986" center bold size=7
dot 375 51.7
line 375 51.7 375 69.7 navy
text 375 91.6 "intelligent" center size=6.6
text 375 83 "agents" center size=6.6
text 375 73.1 "1995" center bold size=7
dot 428 51.7
line 428 51.7 428 33.7 navy
text 428 15.6 "very large" center size=6.6
text 428 7 "data sets" center size=6.6
text 428 25.1 "2001" center bold size=7
:::

- **The gestation of AI (1943–1955).** McCulloch and Pitts (1943) proposed a model of **artificial neurons**, each "on" or "off". Any computable function can be computed by a network of such neurons. **Hebb** (1949) gave a simple rule to change the strength of the connections. Minsky and Edmonds built **SNARC**, the first neural network computer, in 1950. Turing's article of 1950 introduced the Turing test, machine learning and reinforcement learning.
- **The birth of AI (1956).** John **McCarthy** organized a two-month workshop at **Dartmouth College** with Minsky, Shannon and Rochester. Newell and Simon already had a reasoning program, the **Logic Theorist**. AI became a separate field.
- **Early enthusiasm, great expectations (1952–1969).** The General Problem Solver; Gelernter's Geometry Theorem Prover; Samuel's checkers (draughts) program, which learned to play better than its creator. In 1958 McCarthy defined **Lisp** and described the **Advice Taker**, a program with general knowledge of the world. Minsky's students worked on **microworlds** such as the **blocks world**.
- **A dose of reality (1966–1973).** The predictions were too optimistic. There were three difficulties: early programs knew nothing of their subject matter (machine translation failed); many problems were **intractable**, so the methods that worked for small examples did not scale up; and there were fundamental limits of the basic structures (Minsky and Papert showed in 1969 what a **perceptron** cannot represent).
- **Knowledge-based systems (1969–1979).** General search methods are **weak methods**. The alternative is powerful **domain-specific knowledge**. **DENDRAL** inferred molecular structure from the data of a mass spectrometer. **MYCIN**, with about 450 rules, diagnosed blood infections, and used certainty factors. These were **expert systems**.
- **AI becomes an industry (1980–present).** The first successful commercial expert system, **R1**, configured computer orders at DEC. The industry grew from a few million dollars in 1980 to billions in 1988. Then came the "**AI winter**", when many companies failed to deliver.
- **The return of neural networks (1986–present).** The **back-propagation** learning algorithm was reinvented and applied to many problems.
- **AI adopts the scientific method (1987–present).** Theories are based on existing theories and on rigorous experiments. **Hidden Markov models** dominate speech recognition. **Bayesian networks** allow efficient reasoning with uncertain knowledge.
- **Intelligent agents (1995–present).** The "whole agent" problem is studied, also on the Internet (bots, recommender systems). 
- **Very large data sets (2001–present).** For many problems the **data** matter more than the choice of the algorithm. A mediocre algorithm with a very large amount of training data can beat the best algorithm with less data.

| Year | Event |
|---|---|
| 1943 | McCulloch-Pitts neuron |
| 1950 | Turing test |
| 1956 | Dartmouth workshop; the name "artificial intelligence" |
| 1958 | Lisp |
| 1965 | Resolution method (Robinson) |
| 1969 | Book "Perceptrons"; DENDRAL |
| 1970s | MYCIN, Prolog |
| 1982 | R1 in use at DEC |
| 1986 | Back-propagation becomes popular |
| 1997 | Deep Blue defeats the world chess champion Kasparov |

**Some applications:** robotic vehicles, speech recognition, planning and scheduling, game playing, spam filtering, logistics planning, medical diagnosis, machine translation, recommendation of products and videos.

# 1.4 Agents and Environments

An **agent** is anything that can be viewed as **perceiving its environment through sensors** and **acting upon that environment through actuators**.

:::fig An agent interacts with its environment through sensors and actuators
type: draw
size: 460 123
poly 55 7 185 7 185 117 55 117 thin fill=blue
text 120 103.4 "agent" center bold size=7.6
poly 80 78 160 78 160 94 80 94 thin fill=white
text 120 83.5 "sensors" center size=7
poly 80 45 160 45 160 67 80 67 thin fill=cream
text 120 52.8 "?" center bold size=9
poly 80 18 160 18 160 34 80 34 thin fill=white
text 120 23.5 "actuators" center size=7
arrow 120 77.5 120 67.5 navy
arrow 120 44.5 120 34.5 navy
poly 340 7 420 7 420 117 340 117 thin fill=green
text 380 59.3 "environment" center bold size=7.6
arrow 339 86 161 86 navy
text 262 89.4 "percepts" center size=7
arrow 161 26 339 26 navy
text 262 29.4 "actions" center size=7
:::

| Agent | Sensors | Actuators |
|---|---|---|
| Human | Eyes, ears, skin | Hands, legs, vocal tract |
| Robot | Cameras, infrared range finders | Motors |
| Software | Keystrokes, file contents, network packets | Display, writing files, sending packets |

- **Percept:** the perceptual inputs of the agent at any given instant.
- **Percept sequence:** the complete history of everything the agent has ever perceived. The choice of an action can depend on the entire percept sequence, but not on anything that has not been perceived.
- **Agent function:** maps any given percept sequence to an action, **f : P\* → A**. It is an abstract mathematical description.
- **Agent program:** a concrete implementation of the agent function that runs on a physical system.

**The vacuum-cleaner world** has two locations, squares A and B. The agent perceives in which square it is and whether there is dirt. It can move left, move right, suck up the dirt, or do nothing.

:::fig The vacuum-cleaner world with two locations
type: draw
size: 460 93
poly 80 7 220 7 220 87 80 87 thin fill=white
text 92 76.4 "A" center bold size=9
circle 120 25 2.4 thin fill=grey
circle 130 21 2.4 thin fill=grey
circle 140 27 2.4 thin fill=grey
circle 158 21 2.4 thin fill=grey
circle 168 27 2.4 thin fill=grey
circle 180 23 2.4 thin fill=grey
circle 150 33 2.4 thin fill=grey
poly 220 7 360 7 360 87 220 87 thin fill=white
text 232 76.4 "B" center bold size=9
circle 260 25 2.4 thin fill=grey
circle 270 21 2.4 thin fill=grey
circle 280 27 2.4 thin fill=grey
circle 298 21 2.4 thin fill=grey
circle 308 27 2.4 thin fill=grey
circle 320 23 2.4 thin fill=grey
circle 290 33 2.4 thin fill=grey
poly 173 59 172.8 60.4 172.2 61.8 171.2 63.2 169.9 64.5 168.2 65.7 166.3 66.8 164 67.7 161.5 68.5 158.8 69.2 156 69.6 153 69.9 150 70 147 69.9 144 69.6 141.2 69.2 138.5 68.5 136 67.7 133.7 66.8 131.8 65.7 130.1 64.5 128.8 63.2 127.8 61.8 127.2 60.4 127 59 127.2 57.6 127.8 56.2 128.8 54.8 130.1 53.5 131.8 52.3 133.7 51.2 136 50.3 138.5 49.5 141.2 48.8 144 48.4 147 48.1 150 48 153 48.1 156 48.4 158.8 48.8 161.5 49.5 164 50.3 166.3 51.2 168.2 52.3 169.9 53.5 171.2 54.8 172.2 56.2 172.8 57.6 thin fill=cream
text 150 56.5 "agent" center bold size=7
arrow 178 59 262 59 red
text 200 63.4 "right" center size=6.8
text 290 8.4 "dirt" center italic size=6.8
:::

| Percept sequence | Action |
|---|---|
| [A, clean] | right |
| [A, dirty] | suck |
| [B, clean] | left |
| [B, dirty] | suck |
| [A, clean], [A, clean] | right |
| [A, clean], [A, dirty] | suck |
| ... | ... |

# 1.5 Good Behaviour: The Concept of Rationality

A **rational agent** does the right thing. The right thing is found by looking at the consequences. The actions of the agent cause the environment to go through a sequence of states. If the sequence is desirable, the agent has performed well. A **performance measure** evaluates any given sequence of **environment states**.

**Design rule:** it is better to design the performance measure according to **what one actually wants in the environment**, rather than according to how one thinks the agent should behave. If we measure the amount of dirt that is cleaned up, a "rational" agent could clean, dump the dirt on the floor and clean it again. A better measure rewards the agent for having a **clean floor**.

**What is rational at any given time depends on four things:**

1. the **performance measure** that defines the criterion of success;
2. the agent's **prior knowledge** of the environment;
3. the **actions** that the agent can perform;
4. the agent's **percept sequence** to date.

:::panel
**Definition of a rational agent.** For each possible percept sequence, a rational agent should select an action that is **expected to maximize its performance measure**, given the evidence provided by the percept sequence and whatever built-in knowledge the agent has.
:::

:::note Example 1 (score of the vacuum agent)
The performance measure gives one point for each clean square at each time step. The agent starts in A, and both squares are dirty. It sucks if the square is dirty, and otherwise moves to the other square. Find the score after 6 steps.
| Step | Square and percept | Action | Clean squares after the action |
|---|---|---|---|
| 1 | A, dirty | suck | 1 |
| 2 | A, clean | right | 1 |
| 3 | B, dirty | suck | 2 |
| 4 | B, clean | left | 2 |
| 5 | A, clean | right | 2 |
| 6 | B, clean | left | 2 |
Score = 1 + 1 + 2 + 2 + 2 + 2 = **10**.
Is it rational? With this measure, yes. If there were a **penalty of one point for each movement**, the agent would be irrational: after step 3 it moves for no reason, and it should do nothing instead.
:::

## 1.5.1 Omniscience, learning and autonomy

- **Omniscience:** an omniscient agent knows the actual outcome of its actions. This is impossible in reality. **Rationality maximizes the expected performance, while perfection maximizes the actual performance.** For example, you cross an empty road after looking to both sides, and a branch of a tree falls on you. The decision to cross was rational, although the outcome was bad.
- **Information gathering:** doing actions in order to modify future percepts, such as looking before crossing the road. It is an important part of rationality. **Exploration** of an unknown environment is another example.
- **Learning:** a rational agent should learn as much as possible from what it perceives. A dung beetle that goes on with its programmed task after its dung ball has been taken away does not learn.
- **Autonomy:** an agent lacks autonomy if it relies only on the prior knowledge of its designer. A rational agent should be **autonomous**: it should learn what it can, to compensate for partial or incorrect prior knowledge.

# 1.6 The Nature of Environments

## 1.6.1 Specifying the task environment: PEAS

To design an agent we must first specify the **task environment** as fully as possible: **P**erformance measure, **E**nvironment, **A**ctuators and **S**ensors (**PEAS**).

:::note Example 2 (PEAS of an automated taxi driver)
| Item | Description |
|---|---|
| **Performance measure** | Safe, fast, legal and comfortable trip; maximum profit |
| **Environment** | Roads, other traffic, pedestrians, customers, weather |
| **Actuators** | Steering, accelerator, brake, signal, horn, display |
| **Sensors** | Cameras, sonar, speedometer, GPS, odometer, engine sensors, keyboard |
:::

| Agent | Performance measure | Environment | Actuators | Sensors |
|---|---|---|---|---|
| **Medical diagnosis system** | Healthy patient, reduced costs | Patient, hospital, staff | Display of questions, tests, treatments | Keyboard entry of symptoms and answers |
| **Part-picking robot** | Percentage of parts in the correct bins | Conveyor belt with parts, bins | Jointed arm and hand | Camera, joint-angle sensors |
| **Refinery controller** | Purity, yield, safety | Refinery, operators | Valves, pumps, heaters, displays | Temperature, pressure, chemical sensors |
| **English tutor** | Student's score in a test | Set of students, testing agency | Display of exercises, corrections | Keyboard entry |
| **Online shopping agent** | Price, quality, delivery time | Web sites, vendors, shippers | Follow a link, fill in a form, display | Web pages (text, pictures) |
| **Robot vacuum cleaner** | Clean floor, little energy and noise | Rooms, furniture, people, stairs | Wheels, brushes, suction | Dirt, bump and cliff sensors, battery level |

## 1.6.2 Properties of task environments

1. **Fully observable or partially observable.** Fully observable: the sensors give access to the complete state of the environment that is relevant to the choice of action. Partially observable: because of noisy or missing sensors. With no sensors at all it is **unobservable**.
2. **Single agent or multiagent.** A crossword puzzle has a single agent. Chess is a **competitive** multiagent environment. Taxi driving is partially **cooperative**, because avoiding collisions helps all the agents.
3. **Deterministic or stochastic.** Deterministic: the next state is completely determined by the current state and the action. Otherwise it is stochastic. An environment is **uncertain** if it is not fully observable or not deterministic.
4. **Episodic or sequential.** Episodic: the experience is divided into atomic episodes, and an episode does not depend on the actions of the previous ones (spotting defective parts). Sequential: the current decision could affect all future decisions (chess, taxi).
5. **Static or dynamic.** Dynamic: the environment can change while the agent is deliberating. **Semidynamic:** the environment does not change with time but the score does (chess with a clock).
6. **Discrete or continuous.** This applies to the state, to time, and to the percepts and actions. Chess has a finite number of states. In taxi driving, speed and location are continuous.
7. **Known or unknown.** In a known environment the outcomes (or their probabilities) for all actions are given. This refers to the knowledge of the agent. A card game such as solitaire is known but partially observable. A new video game may be fully observable but unknown.

The hardest case is **partially observable, multiagent, stochastic, sequential, dynamic, continuous and unknown**. Taxi driving is hard in all these senses, except that the environment is mostly known.

| Task environment | Observable | Agents | Deterministic | Episodic | Static | Discrete |
|---|---|---|---|---|---|---|
| Crossword puzzle | Fully | Single | Yes | Sequential | Static | Yes |
| Chess with a clock | Fully | Multi | Yes | Sequential | Semi | Yes |
| Poker | Partially | Multi | Stochastic | Sequential | Static | Yes |
| Taxi driving | Partially | Multi | Stochastic | Sequential | Dynamic | Continuous |
| Medical diagnosis | Partially | Single | Stochastic | Sequential | Dynamic | Continuous |
| Image analysis | Fully | Single | Yes | Episodic | Semi | Continuous |
| Part-picking robot | Partially | Single | Stochastic | Episodic | Dynamic | Continuous |
| English tutor | Partially | Multi | Stochastic | Sequential | Dynamic | Yes |

:::note Example 3 (properties of the Sudoku and football-robot environments)
**Sudoku solver:** fully observable, single agent, deterministic, sequential, static, discrete, known.
**Football-playing robot:** partially observable (it does not see behind itself), multiagent (cooperative with its team and competitive with the other), stochastic, sequential, dynamic, continuous, known (the rules are given).
:::

# 1.7 The Structure of Agents

The job of AI is to design an **agent program** that implements the agent function. It runs on a computing device with physical sensors and actuators, the **architecture**:

**agent = architecture + program**

The agent program takes only the **current percept** as input. If the actions depend on the entire percept sequence, the agent has to remember the percepts.

## 1.7.1 Table-driven agent

The program keeps the percept sequence and uses it as an index into a table of actions.

```
function TABLE-DRIVEN-AGENT(percept) returns an action
    persistent: percepts, a sequence, initially empty
                table, a table of actions indexed by percept sequences
    append percept to the end of percepts
    action = LOOKUP(percepts, table)
    return action
```

It does implement the desired agent function, but it is **doomed to failure** for these reasons: no physical agent has the space to store the table; the designer would not have the time to create it; no agent could learn all the right entries from experience; and there is no guidance about how to fill in the entries.

If P is the set of possible percepts and T the lifetime (total number of percepts), the table has **Σ |P|^{t}** entries, for t = 1 to T.

:::note Example 4 (size of the lookup table)
(a) The vacuum world has 2 squares and 2 conditions. How many entries are needed for a lifetime of 10 percepts? (b) A camera gives an image of 100 × 100 pixels in black and white. How many different percepts are possible?
(a) |P| = 2 × 2 = 4. Entries = 4 + 4^{2} + ... + 4^{10} = 4(4^{10} − 1)/3 = **1398100**, for this tiny world and only 10 steps.
(b) **2^{10000}**, about 10^{3010}. The number of atoms in the observable universe is only about 10^{80}. So a table is impossible.
:::

The key challenge is to produce rational behaviour from a **small program** rather than from a large table. There are four basic kinds of agent programs.

## 1.7.2 Simple reflex agents

These agents select actions on the basis of the **current percept only** and ignore the rest of the percept history. They use **condition-action rules**:

**if** *the car in front is braking* **then** *start braking*

:::fig Simple reflex agent
type: draw
size: 460 149
poly 10 7 340 7 340 143 10 143 thin fill=white
text 24 130.4 "agent" left bold size=7.6
poly 230 121 294 121 294 137 230 137 thin fill=blue
text 262 126.5 "sensors" center size=7
poly 230 13 294 13 294 29 230 29 thin fill=blue
text 262 18.5 "actuators" center size=7
poly 385 7 435 7 435 143 385 143 thin fill=green
text 410 76.8 "environ-" center bold size=7
text 410 68.2 "ment" center bold size=7
arrow 384 129 295 129 navy
arrow 295 21 384 21 navy
poly 197 84 327 84 327 102 197 102 thin fill=cream
text 262 90.6 "what the world is like now" center size=6.8
poly 197 48 327 48 327 66 197 66 thin fill=cream
text 262 54.6 "what action I should do now" center size=6.8
poly 161 57 160.4 58.6 158.8 60.1 156.1 61.6 152.3 63 147.6 64.3 142 65.5 135.6 66.5 128.5 67.4 120.9 68.1 112.8 68.6 104.5 68.9 96 69 87.5 68.9 79.2 68.6 71.1 68.1 63.5 67.4 56.4 66.5 50 65.5 44.4 64.3 39.7 63 35.9 61.6 33.2 60.1 31.6 58.6 31 57 31.6 55.4 33.2 53.9 35.9 52.4 39.7 51 44.4 49.7 50 48.5 56.4 47.5 63.5 46.6 71.1 45.9 79.2 45.4 87.5 45.1 96 45 104.5 45.1 112.8 45.4 120.9 45.9 128.5 46.6 135.6 47.5 142 48.5 147.6 49.7 152.3 51 156.1 52.4 158.8 53.9 160.4 55.4 thin fill=pink
text 96 54.6 "condition-action rules" center bold size=6.6
arrow 262 120.5 262 102.5 navy
arrow 262 83.5 262 66.5 navy
arrow 162 57 196 57 navy
arrow 262 47.5 262 29.5 navy
:::

```
function SIMPLE-REFLEX-AGENT(percept) returns an action
    persistent: rules, a set of condition-action rules
    state = INTERPRET-INPUT(percept)
    rule = RULE-MATCH(state, rules)
    action = rule.ACTION
    return action
```

- They are simple, but of **limited intelligence**.
- They work only if the correct decision can be made from the current percept alone, that is, only if the environment is **fully observable**.
- In partially observable environments **infinite loops** are often unavoidable. A vacuum agent without a location sensor that starts in a clean square A and always moves left will fail for ever. The agent can escape from such loops if it can **randomize** its actions.

**Python program: a simple reflex agent in the vacuum world**

```
def reflex_agent(percept):
    room, status = percept
    if status == "dirty": return "suck"
    return "right" if room == "A" else "left"

world = {"A": "dirty", "B": "dirty"}
room, score = "A", 0
for step in range(1, 7):
    action = reflex_agent((room, world[room]))
    print(step, room, world[room], "->", action)
    if action == "suck": world[room] = "clean"
    elif action == "right": room = "B"
    else: room = "A"
    score += list(world.values()).count("clean")
print("Score =", score)
```

**Output:**

```
1 A dirty -> suck
2 A clean -> right
3 B dirty -> suck
4 B clean -> left
5 A clean -> right
6 B clean -> left
Score = 10
```

The score of 10 agrees with Example 1.

## 1.7.3 Model-based reflex agents

The most effective way to handle partial observability is to **keep track of the part of the world that the agent cannot see now**. The agent has an **internal state** that depends on the percept history. To update it, the program needs two kinds of knowledge:

- how the world evolves independently of the agent (an overtaking car will be closer than it was a moment ago);
- how the agent's own actions affect the world (when the steering wheel is turned clockwise, the car turns to the right).

This knowledge about "how the world works" is called a **model** of the world.

:::fig Model-based reflex agent
type: draw
size: 460 169
poly 10 7 340 7 340 163 10 163 thin fill=white
text 24 150.4 "agent" left bold size=7.6
poly 230 141 294 141 294 157 230 157 thin fill=blue
text 262 146.5 "sensors" center size=7
poly 230 13 294 13 294 29 230 29 thin fill=blue
text 262 18.5 "actuators" center size=7
poly 385 7 435 7 435 163 385 163 thin fill=green
text 410 86.8 "environ-" center bold size=7
text 410 78.2 "ment" center bold size=7
arrow 384 149 295 149 navy
arrow 295 21 384 21 navy
poly 197 100 327 100 327 118 197 118 thin fill=cream
text 262 106.6 "what the world is like now" center size=6.8
poly 197 52 327 52 327 70 197 70 thin fill=cream
text 262 58.6 "what action I should do now" center size=6.8
poly 153 133 152.5 134.2 150.9 135.3 148.4 136.4 144.8 137.5 140.4 138.5 135.1 139.4 129.1 140.1 122.5 140.8 115.3 141.3 107.8 141.7 100 141.9 92 142 84 141.9 76.2 141.7 68.7 141.3 61.5 140.8 54.9 140.1 48.9 139.4 43.6 138.5 39.2 137.5 35.6 136.4 33.1 135.3 31.5 134.2 31 133 31.5 131.8 33.1 130.7 35.6 129.6 39.2 128.5 43.6 127.5 48.9 126.6 54.9 125.9 61.5 125.2 68.7 124.7 76.2 124.3 84 124.1 92 124 100 124.1 107.8 124.3 115.3 124.7 122.5 125.2 129.1 125.9 135.1 126.6 140.4 127.5 144.8 128.5 148.4 129.6 150.9 130.7 152.5 131.8 thin fill=pink
text 92 130.6 "state" center bold size=6.6
poly 153 109 152.5 110.2 150.9 111.3 148.4 112.4 144.8 113.5 140.4 114.5 135.1 115.4 129.1 116.1 122.5 116.8 115.3 117.3 107.8 117.7 100 117.9 92 118 84 117.9 76.2 117.7 68.7 117.3 61.5 116.8 54.9 116.1 48.9 115.4 43.6 114.5 39.2 113.5 35.6 112.4 33.1 111.3 31.5 110.2 31 109 31.5 107.8 33.1 106.7 35.6 105.6 39.2 104.5 43.6 103.5 48.9 102.6 54.9 101.9 61.5 101.2 68.7 100.7 76.2 100.3 84 100.1 92 100 100 100.1 107.8 100.3 115.3 100.7 122.5 101.2 129.1 101.9 135.1 102.6 140.4 103.5 144.8 104.5 148.4 105.6 150.9 106.7 152.5 107.8 thin fill=pink
text 92 106.6 "how the world evolves" center bold size=6.6
poly 153 85 152.5 86.2 150.9 87.3 148.4 88.4 144.8 89.5 140.4 90.5 135.1 91.4 129.1 92.1 122.5 92.8 115.3 93.3 107.8 93.7 100 93.9 92 94 84 93.9 76.2 93.7 68.7 93.3 61.5 92.8 54.9 92.1 48.9 91.4 43.6 90.5 39.2 89.5 35.6 88.4 33.1 87.3 31.5 86.2 31 85 31.5 83.8 33.1 82.7 35.6 81.6 39.2 80.5 43.6 79.5 48.9 78.6 54.9 77.9 61.5 77.2 68.7 76.7 76.2 76.3 84 76.1 92 76 100 76.1 107.8 76.3 115.3 76.7 122.5 77.2 129.1 77.9 135.1 78.6 140.4 79.5 144.8 80.5 148.4 81.6 150.9 82.7 152.5 83.8 thin fill=pink
text 92 82.6 "what my actions do" center bold size=6.6
poly 153 61 152.5 62.2 150.9 63.3 148.4 64.4 144.8 65.5 140.4 66.5 135.1 67.4 129.1 68.1 122.5 68.8 115.3 69.3 107.8 69.7 100 69.9 92 70 84 69.9 76.2 69.7 68.7 69.3 61.5 68.8 54.9 68.1 48.9 67.4 43.6 66.5 39.2 65.5 35.6 64.4 33.1 63.3 31.5 62.2 31 61 31.5 59.8 33.1 58.7 35.6 57.6 39.2 56.5 43.6 55.5 48.9 54.6 54.9 53.9 61.5 53.2 68.7 52.7 76.2 52.3 84 52.1 92 52 100 52.1 107.8 52.3 115.3 52.7 122.5 53.2 129.1 53.9 135.1 54.6 140.4 55.5 144.8 56.5 148.4 57.6 150.9 58.7 152.5 59.8 thin fill=pink
text 92 58.6 "condition-action rules" center bold size=6.6
arrow 262 140.5 262 118.5 navy
arrow 262 99.5 262 70.5 navy
arrow 154 131 196 115 navy
arrow 154 109 196 109 navy
arrow 154 87 196 103 navy
arrow 154 61 196 61 navy
arrow 262 51.5 262 29.5 navy
:::

```
function MODEL-BASED-REFLEX-AGENT(percept) returns an action
    persistent: state, the current conception of the world state
                model, how the next state depends on state and action
                rules, a set of condition-action rules
                action, the most recent action, initially none
    state = UPDATE-STATE(state, action, percept, model)
    rule = RULE-MATCH(state, rules)
    action = rule.ACTION
    return action
```

## 1.7.4 Goal-based agents

Knowing the current state is not always enough to decide what to do. At a road junction, the correct decision depends on where the taxi is trying to go. The agent needs **goal** information that describes situations that are desirable. It combines the goal with the model to choose actions that achieve the goal.

- Sometimes the goal is reached by a single action. Sometimes the agent must consider long sequences of actions: **search** and **planning** are the subfields of AI for this.
- It involves consideration of the future: "What will happen if I do this action?"
- It is less efficient but **more flexible**, because the knowledge is represented explicitly and can be modified. To go to a new destination we only change the goal. For a reflex agent many rules must be rewritten.

:::fig Model-based, goal-based agent
type: draw
size: 460 183
poly 10 7 340 7 340 177 10 177 thin fill=white
text 24 164.4 "agent" left bold size=7.6
poly 230 155 294 155 294 171 230 171 thin fill=blue
text 262 160.5 "sensors" center size=7
poly 230 13 294 13 294 29 230 29 thin fill=blue
text 262 18.5 "actuators" center size=7
poly 385 7 435 7 435 177 385 177 thin fill=green
text 410 93.8 "environ-" center bold size=7
text 410 85.2 "ment" center bold size=7
arrow 384 163 295 163 navy
arrow 295 21 384 21 navy
poly 194 114 330 114 330 132 194 132 thin fill=cream
text 262 120.6 "what the world is like now" center size=6.6
poly 194 86 330 86 330 104 194 104 thin fill=cream
text 262 92.6 "what it will be like if I do A" center size=6.6
poly 194 58 330 58 330 76 194 76 thin fill=cream
text 262 64.6 "what action I should do now" center size=6.6
arrow 262 113.5 262 104.5 navy
arrow 262 85.5 262 76.5 navy
arrow 262 154.5 262 132.5 navy
arrow 262 57.5 262 29.5 navy
poly 153 145 152.5 146.2 150.9 147.3 148.4 148.4 144.8 149.5 140.4 150.5 135.1 151.4 129.1 152.1 122.5 152.8 115.3 153.3 107.8 153.7 100 153.9 92 154 84 153.9 76.2 153.7 68.7 153.3 61.5 152.8 54.9 152.1 48.9 151.4 43.6 150.5 39.2 149.5 35.6 148.4 33.1 147.3 31.5 146.2 31 145 31.5 143.8 33.1 142.7 35.6 141.6 39.2 140.5 43.6 139.5 48.9 138.6 54.9 137.9 61.5 137.2 68.7 136.7 76.2 136.3 84 136.1 92 136 100 136.1 107.8 136.3 115.3 136.7 122.5 137.2 129.1 137.9 135.1 138.6 140.4 139.5 144.8 140.5 148.4 141.6 150.9 142.7 152.5 143.8 thin fill=pink
text 92 142.6 "state" center bold size=6.6
poly 153 123 152.5 124.2 150.9 125.3 148.4 126.4 144.8 127.5 140.4 128.5 135.1 129.4 129.1 130.1 122.5 130.8 115.3 131.3 107.8 131.7 100 131.9 92 132 84 131.9 76.2 131.7 68.7 131.3 61.5 130.8 54.9 130.1 48.9 129.4 43.6 128.5 39.2 127.5 35.6 126.4 33.1 125.3 31.5 124.2 31 123 31.5 121.8 33.1 120.7 35.6 119.6 39.2 118.5 43.6 117.5 48.9 116.6 54.9 115.9 61.5 115.2 68.7 114.7 76.2 114.3 84 114.1 92 114 100 114.1 107.8 114.3 115.3 114.7 122.5 115.2 129.1 115.9 135.1 116.6 140.4 117.5 144.8 118.5 148.4 119.6 150.9 120.7 152.5 121.8 thin fill=pink
text 92 120.6 "how the world evolves" center bold size=6.6
poly 153 99 152.5 100.2 150.9 101.3 148.4 102.4 144.8 103.5 140.4 104.5 135.1 105.4 129.1 106.1 122.5 106.8 115.3 107.3 107.8 107.7 100 107.9 92 108 84 107.9 76.2 107.7 68.7 107.3 61.5 106.8 54.9 106.1 48.9 105.4 43.6 104.5 39.2 103.5 35.6 102.4 33.1 101.3 31.5 100.2 31 99 31.5 97.8 33.1 96.7 35.6 95.6 39.2 94.5 43.6 93.5 48.9 92.6 54.9 91.9 61.5 91.2 68.7 90.7 76.2 90.3 84 90.1 92 90 100 90.1 107.8 90.3 115.3 90.7 122.5 91.2 129.1 91.9 135.1 92.6 140.4 93.5 144.8 94.5 148.4 95.6 150.9 96.7 152.5 97.8 thin fill=pink
text 92 96.6 "what my actions do" center bold size=6.6
arrow 154 143 193 129 navy
arrow 154 123 193 123 navy
arrow 154 99 193 95 navy
poly 153 67 152.5 68.2 150.9 69.3 148.4 70.4 144.8 71.5 140.4 72.5 135.1 73.4 129.1 74.1 122.5 74.8 115.3 75.3 107.8 75.7 100 75.9 92 76 84 75.9 76.2 75.7 68.7 75.3 61.5 74.8 54.9 74.1 48.9 73.4 43.6 72.5 39.2 71.5 35.6 70.4 33.1 69.3 31.5 68.2 31 67 31.5 65.8 33.1 64.7 35.6 63.6 39.2 62.5 43.6 61.5 48.9 60.6 54.9 59.9 61.5 59.2 68.7 58.7 76.2 58.3 84 58.1 92 58 100 58.1 107.8 58.3 115.3 58.7 122.5 59.2 129.1 59.9 135.1 60.6 140.4 61.5 144.8 62.5 148.4 63.6 150.9 64.7 152.5 65.8 thin fill=green
text 92 64.5 "goals" center bold size=7
arrow 154 67 193 67 navy
:::

## 1.7.5 Utility-based agents

Goals alone do not give high-quality behaviour. Many routes take the taxi to its destination, but some are quicker, safer or cheaper than others. A goal gives only a yes or no answer. A **utility function** maps a state (or a sequence of states) to a real number that shows **how desirable** it is for the agent.

A utility function helps in two cases where goals are not adequate:

1. When there are **conflicting goals**, of which only some can be achieved (speed and safety), it specifies the trade-off.
2. When there are several goals and none can be achieved **with certainty**, the likelihood of success can be weighed against the importance of the goals.

A rational utility-based agent chooses the action that **maximizes the expected utility**.

:::fig Model-based, utility-based agent
type: draw
size: 460 203
poly 10 7 340 7 340 197 10 197 thin fill=white
text 24 184.4 "agent" left bold size=7.6
poly 230 175 294 175 294 191 230 191 thin fill=blue
text 262 180.5 "sensors" center size=7
poly 230 13 294 13 294 29 230 29 thin fill=blue
text 262 18.5 "actuators" center size=7
poly 385 7 435 7 435 197 385 197 thin fill=green
text 410 103.8 "environ-" center bold size=7
text 410 95.2 "ment" center bold size=7
arrow 384 183 295 183 navy
arrow 295 21 384 21 navy
poly 194 134 330 134 330 152 194 152 thin fill=cream
text 262 140.6 "what the world is like now" center size=6.6
poly 194 106 330 106 330 124 194 124 thin fill=cream
text 262 112.6 "what it will be like if I do A" center size=6.6
poly 194 78 330 78 330 96 194 96 thin fill=cream
text 262 84.6 "how happy I will be in such a state" center size=6.6
poly 194 50 330 50 330 68 194 68 thin fill=cream
text 262 56.6 "what action I should do now" center size=6.6
arrow 262 133.5 262 124.5 navy
arrow 262 105.5 262 96.5 navy
arrow 262 77.5 262 68.5 navy
arrow 262 174.5 262 152.5 navy
arrow 262 49.5 262 29.5 navy
poly 153 165 152.5 166.2 150.9 167.3 148.4 168.4 144.8 169.5 140.4 170.5 135.1 171.4 129.1 172.1 122.5 172.8 115.3 173.3 107.8 173.7 100 173.9 92 174 84 173.9 76.2 173.7 68.7 173.3 61.5 172.8 54.9 172.1 48.9 171.4 43.6 170.5 39.2 169.5 35.6 168.4 33.1 167.3 31.5 166.2 31 165 31.5 163.8 33.1 162.7 35.6 161.6 39.2 160.5 43.6 159.5 48.9 158.6 54.9 157.9 61.5 157.2 68.7 156.7 76.2 156.3 84 156.1 92 156 100 156.1 107.8 156.3 115.3 156.7 122.5 157.2 129.1 157.9 135.1 158.6 140.4 159.5 144.8 160.5 148.4 161.6 150.9 162.7 152.5 163.8 thin fill=pink
text 92 162.6 "state" center bold size=6.6
poly 153 143 152.5 144.2 150.9 145.3 148.4 146.4 144.8 147.5 140.4 148.5 135.1 149.4 129.1 150.1 122.5 150.8 115.3 151.3 107.8 151.7 100 151.9 92 152 84 151.9 76.2 151.7 68.7 151.3 61.5 150.8 54.9 150.1 48.9 149.4 43.6 148.5 39.2 147.5 35.6 146.4 33.1 145.3 31.5 144.2 31 143 31.5 141.8 33.1 140.7 35.6 139.6 39.2 138.5 43.6 137.5 48.9 136.6 54.9 135.9 61.5 135.2 68.7 134.7 76.2 134.3 84 134.1 92 134 100 134.1 107.8 134.3 115.3 134.7 122.5 135.2 129.1 135.9 135.1 136.6 140.4 137.5 144.8 138.5 148.4 139.6 150.9 140.7 152.5 141.8 thin fill=pink
text 92 140.6 "how the world evolves" center bold size=6.6
poly 153 119 152.5 120.2 150.9 121.3 148.4 122.4 144.8 123.5 140.4 124.5 135.1 125.4 129.1 126.1 122.5 126.8 115.3 127.3 107.8 127.7 100 127.9 92 128 84 127.9 76.2 127.7 68.7 127.3 61.5 126.8 54.9 126.1 48.9 125.4 43.6 124.5 39.2 123.5 35.6 122.4 33.1 121.3 31.5 120.2 31 119 31.5 117.8 33.1 116.7 35.6 115.6 39.2 114.5 43.6 113.5 48.9 112.6 54.9 111.9 61.5 111.2 68.7 110.7 76.2 110.3 84 110.1 92 110 100 110.1 107.8 110.3 115.3 110.7 122.5 111.2 129.1 111.9 135.1 112.6 140.4 113.5 144.8 114.5 148.4 115.6 150.9 116.7 152.5 117.8 thin fill=pink
text 92 116.6 "what my actions do" center bold size=6.6
arrow 154 163 193 149 navy
arrow 154 143 193 143 navy
arrow 154 119 193 115 navy
poly 153 87 152.5 88.2 150.9 89.3 148.4 90.4 144.8 91.5 140.4 92.5 135.1 93.4 129.1 94.1 122.5 94.8 115.3 95.3 107.8 95.7 100 95.9 92 96 84 95.9 76.2 95.7 68.7 95.3 61.5 94.8 54.9 94.1 48.9 93.4 43.6 92.5 39.2 91.5 35.6 90.4 33.1 89.3 31.5 88.2 31 87 31.5 85.8 33.1 84.7 35.6 83.6 39.2 82.5 43.6 81.5 48.9 80.6 54.9 79.9 61.5 79.2 68.7 78.7 76.2 78.3 84 78.1 92 78 100 78.1 107.8 78.3 115.3 78.7 122.5 79.2 129.1 79.9 135.1 80.6 140.4 81.5 144.8 82.5 148.4 83.6 150.9 84.7 152.5 85.8 thin fill=green
text 92 84.5 "utility" center bold size=7
arrow 154 87 193 87 navy
:::

:::note Example 5 (expected utility)
A taxi can take two routes to the railway station. The utility is 100 if the passenger catches the train and 0 if not, minus the cost. Route 1: the probability of being in time is 0.9, the cost is 20. Route 2: probability 0.7, cost 8. Which route does a utility-based agent choose?
Route 1: 0.9 × 100 − 20 = **70**. Route 2: 0.7 × 100 − 8 = **62**. It chooses **route 1**. A goal-based agent cannot decide, because both routes may reach the goal.
:::

## 1.7.6 Learning agents

Turing proposed to build learning machines and then to teach them. A learning agent can operate in initially unknown environments and becomes more competent than its initial knowledge alone would allow. It has **four conceptual components**:

- **Learning element:** responsible for making improvements.
- **Performance element:** selects external actions. It is what we have considered so far to be the entire agent.
- **Critic:** tells the learning element how well the agent is doing with respect to a **fixed performance standard**. The percepts themselves do not show success.
- **Problem generator:** suggests actions that lead to **new and informative experiences**. Without it the agent would always do what is best according to its present knowledge.

:::fig A general learning agent
type: draw
size: 460 200.4
poly 10 7 340 7 340 177 10 177 thin fill=white
text 334 164.4 "agent" right bold size=7.6
poly 385 7 435 7 435 177 385 177 thin fill=green
text 410 93.8 "environ-" center bold size=7
text 410 85.2 "ment" center bold size=7
text 80 188.4 "performance standard" center italic size=6.8
arrow 80 185 80 161 navy
poly 42 142 118 142 118 160 42 160 thin fill=pink
text 80 148.4 "critic" center bold size=7.2
poly 227 142 297 142 297 160 227 160 thin fill=blue
text 262 148.5 "sensors" center size=7
arrow 384 151 298 151 navy
arrow 226 151 119 151 navy
poly 38 80 122 80 122 106 38 106 thin fill=pink
text 80 94.7 "learning" center bold size=7.2
text 80 86.1 "element" center bold size=7.2
poly 217 78 307 78 307 108 217 108 thin fill=cream
text 262 94.7 "performance" center bold size=7.2
text 262 86.1 "element" center bold size=7.2
poly 38 24 122 24 122 50 38 50 thin fill=pink
text 80 38.7 "problem" center bold size=7.2
text 80 30.1 "generator" center bold size=7.2
poly 227 24 297 24 297 42 227 42 thin fill=blue
text 262 30.5 "actuators" center size=7
arrow 80 141.5 80 106.5 navy
text 85 124.4 "feedback" left size=6.6
arrow 80 79.5 80 50.5 navy
text 85 64.4 "learning goals" left size=6.6
arrow 123 99 216 99 navy
text 170 102.4 "changes" center size=6.6
arrow 216 87 123 87 navy
text 170 77.4 "knowledge" center size=6.6
arrow 262 141.5 262 108.5 navy
arrow 262 77.5 262 42.5 navy
arrow 298 33 384 33 navy
arrow 122.5 43 216 79 red
text 176 44.4 "experiments" left size=6.6
:::

:::note Example 6 (a taxi that learns)
The taxi makes a quick left turn across three lanes. The critic observes that the other drivers blow their horns and brake hard. The learning element makes a rule that this was a bad action, and the performance element is modified by the new rule. The problem generator may suggest to try a new road at a quiet hour, to learn how long it takes.
:::

## 1.7.7 How the components of agent programs work

The components can represent the states of the world in three ways, with increasing complexity and expressive power:

- **Atomic:** each state is indivisible, a black box without internal structure (the name of a city). Used in search and game playing.
- **Factored:** each state is split into a fixed set of **variables or attributes with values** (fuel level, GPS location). Used in constraint satisfaction, propositional logic, planning and Bayesian networks.
- **Structured:** the state has **objects**, each with attributes, and **relationships** between objects. Used in first-order logic, relational databases and natural language understanding.

:::fig Three ways to represent states and the transitions between them
type: draw
size: 460 105.9
text 75 93.9 "(a) atomic" center bold size=7.4
text 225 93.9 "(b) factored" center bold size=7.4
text 385 93.9 "(c) structured" center bold size=7.4
circle 45 42.5 15 thin fill=blue
circle 105 42.5 15 thin fill=blue
text 45 39.9 "B" center bold size=7.4
text 105 39.9 "C" center bold size=7.4
arrow 61 42.5 89 42.5 navy
poly 177 67 203 67 203 82 177 82 thin fill=cream
text 190 72.1 "1" center size=6.6
poly 177 52 203 52 203 67 177 67 thin fill=cream
text 190 57.1 "0" center size=6.6
poly 177 37 203 37 203 52 177 52 thin fill=cream
text 190 42.1 "0.4" center size=6.6
poly 177 22 203 22 203 37 177 37 thin fill=cream
text 190 27.1 "T" center size=6.6
poly 177 7 203 7 203 22 177 22 thin fill=cream
text 190 12.1 "7" center size=6.6
poly 247 67 273 67 273 82 247 82 thin fill=cream
text 260 72.1 "1" center size=6.6
poly 247 52 273 52 273 67 247 67 thin fill=cream
text 260 57.1 "1" center size=6.6
poly 247 37 273 37 273 52 247 52 thin fill=cream
text 260 42.1 "0.7" center size=6.6
poly 247 22 273 22 273 37 247 37 thin fill=cream
text 260 27.1 "T" center size=6.6
poly 247 7 273 7 273 22 247 22 thin fill=cream
text 260 12.1 "8" center size=6.6
arrow 204 44.5 246 44.5 navy
poly 323 62.5 357 62.5 357 78.5 323 78.5 thin fill=green
text 340 68.1 "bus" center size=6.6
poly 323 10.5 357 10.5 357 26.5 323 26.5 thin fill=pink
text 340 16.1 "car" center size=6.6
poly 403 36.5 437 36.5 437 52.5 403 52.5 thin fill=cream
text 420 42.1 "road" center size=6.6
line 340 62.5 340 26.5 navy
line 357 66.5 403 48.5 navy
line 357 22.5 403 40.5 navy
text 334 41.9 "blocks" right italic size=6.4
text 388 63.9 "on" center italic size=6.4
text 388 17.9 "on" center italic size=6.4
:::

| Agent type | Uses | Suitable for |
|---|---|---|
| **Simple reflex** | Current percept and rules | Fully observable, simple tasks |
| **Model-based reflex** | Internal state and model | Partially observable environments |
| **Goal-based** | Model and goals | Changing goals, planning |
| **Utility-based** | Model and utility function | Conflicting or uncertain goals |
| **Learning** | Critic, learning element, problem generator | Unknown environments |

# 1.8 Practice (with answers)

:::panel
1. **Who proposed the Turing test, and when?** Alan Turing, in 1950.
2. **Which two capabilities does the total Turing test add?** Computer vision and robotics.
3. **Where and when was AI born as a field?** At the Dartmouth workshop in 1956.
4. **What is the difference between an agent function and an agent program?** The function is an abstract mapping; the program is its concrete implementation.
5. **What does PEAS stand for?** Performance measure, environment, actuators, sensors.
6. **Is chess with a clock static or dynamic?** Semidynamic.
7. **A device has 3 possible percepts. How many table entries are needed for a lifetime of 4?** 3 + 9 + 27 + 81 = 120.
8. **Which agent needs a utility function?** The utility-based agent.
9. **Which component of a learning agent suggests exploratory actions?** The problem generator.
10. **Which representation has objects and relations?** The structured representation.
:::

# Quick Revision

:::panel
- Four approaches: acting humanly, thinking humanly, thinking rationally, acting rationally.
- Turing test: language, knowledge, reasoning, learning; total test adds vision and robotics.
- Foundations: philosophy, mathematics, economics, neuroscience, psychology, computer engineering, control theory, linguistics.
- History: 1943 neuron, 1950 Turing test, 1956 Dartmouth, expert systems, AI winter, neural networks, big data.
- Agent: sensors and actuators; agent = architecture + program.
- Rationality depends on the performance measure, prior knowledge, actions, percept sequence.
- PEAS describes the task environment; seven properties of environments.
- Agents: simple reflex, model-based, goal-based, utility-based, learning.
- Representations: atomic, factored, structured.
:::

# 1.9 Important Exam Questions

:::panel
1. Define AI. Explain the four approaches to AI.
2. Explain the Turing test and the capabilities that a computer needs to pass it.
3. Explain the contributions of different disciplines to the foundations of AI.
4. Explain the history of AI in brief.
5. What are an agent, a percept sequence, an agent function and an agent program? Explain with the vacuum world.
6. What is a rational agent? On what does rationality depend? Explain omniscience, learning and autonomy.
7. What is PEAS? Give the PEAS description of an automated taxi and three other agents.
8. Explain the properties of task environments with examples.
9. Explain the simple reflex agent and the model-based reflex agent with diagrams.
10. Explain the goal-based and utility-based agents with diagrams.
11. Explain the learning agent with a diagram.
:::
