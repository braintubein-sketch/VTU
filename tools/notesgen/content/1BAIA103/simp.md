---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in the Dec 2025 / Jan 2026 paper. Every answer is written in full, with a figure, a table or an example wherever it helps to score. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so read the full notes as well. The same questions are useful for the code 1BAIA203.
---

# Module 1: Introduction to Artificial Intelligence

## Types of AI Based on Functionality :: Define Artificial Intelligence. Explain the types of AI based on functionality, with an example of each. [7 marks]

**Artificial Intelligence (AI)** is the branch of computer science that builds machines and software that can do tasks which normally need human intelligence, such as understanding language, recognising images, learning from experience, reasoning and making decisions. The term was first used by John McCarthy in 1956.

Based on functionality, AI is of four types:

1. **Reactive machines:** the most basic type. They react only to the present situation. They have no memory and cannot use past experience. The same input always gives the same response. Example: IBM's Deep Blue, which defeated the world chess champion Garry Kasparov in 1997 by analysing the pieces on the board.
2. **Limited memory:** these systems use recent past data for a short time to make better decisions. Most of today's AI is of this type. Example: a self-driving car watches the speed and position of the nearby vehicles for some time before it changes lane.
3. **Theory of mind:** such machines would understand human emotions, beliefs and intentions, and respond to them socially. They are at the research stage. Example: social robots that try to recognise the mood of a person.
4. **Self-awareness:** such machines would have their own consciousness and feelings, and would know their own state. This type is only an idea and does not exist today.

:::fig Types of AI based on functionality, from the simplest to the most advanced
type: flow
Reactive machines | present input only; Deep Blue | blue
Limited memory | uses recent data; self-driving car | cream
Theory of mind | understands emotions; research stage | green
Self-awareness | conscious machine; does not exist | pink
:::

## Weak AI and Strong AI :: Differentiate between weak AI and strong AI. What are augmented intelligence and cognitive computing? [6 marks]

**Weak AI (narrow AI)** is designed and trained for one specific task. **Strong AI (artificial general intelligence, AGI)** is a machine with human-level intelligence that can learn and do any intellectual task.

| Basis | Weak AI | Strong AI |
|---|---|---|
| Meaning | Does one task or a small group of tasks | Does any intellectual task that a human can do |
| Existence | All the AI of today | Only an idea so far |
| Understanding | Follows patterns learned from data, with no real understanding | Would understand, reason and plan like a human |
| Learning | Limited to its training | Would apply what it learned in one area to another |
| New situations | Fails outside its own task | Would adapt by itself |
| Examples | Siri, spam filter, face unlock, chess program | No real example; seen only in films and stories |

**Augmented intelligence** uses AI to assist and improve human decisions, and the human stays in control. Example: AI marks the suspicious area of an X-ray and the doctor takes the decision.

**Cognitive computing** means systems that simulate the human thought process. They understand natural language, reason with uncertain data and interact naturally with people. Example: IBM Watson, which searches and analyses a large number of documents to suggest answers.

So AI can work on its own, augmented intelligence supports a human, and cognitive computing imitates human thinking to help solve complex problems.

## AI, Machine Learning and Deep Learning :: What is machine learning? Explain the relation between AI, machine learning and deep learning with a diagram. Differentiate between machine learning and deep learning. [7 marks]

**Machine learning (ML)** is a part of AI in which a system **learns from data** and improves its performance without being programmed separately for each case. Example: a spam filter learns from thousands of mails marked as spam or not spam.

**Deep learning (DL)** is a part of ML that uses **artificial neural networks with many layers** to learn complex patterns directly from raw data such as images, speech and text.

**Relation:** AI is the widest field. ML is one way to achieve AI, and DL is one special method of ML. So all deep learning is machine learning and all machine learning is AI, but the reverse is not true. For example, a chess program that works on fixed rules is AI but not ML.

:::fig Deep learning is a part of machine learning, which is a part of AI
type: draw
size: 460 150
poly 10 8 450 8 450 142 10 142 fill=blue
poly 60 18 400 18 400 108 60 108 fill=cream
poly 115 28 345 28 345 72 115 72 fill=green
text 230 126 "Artificial intelligence: any technique that makes a machine intelligent" center bold size=8
text 230 114 "rules, search, expert systems, robotics" center size=7
text 230 94 "Machine learning: learns patterns from data" center bold size=8
text 230 82 "regression, decision tree, SVM, k-means" center size=7
text 230 54 "Deep learning: many-layered neural networks" center bold size=8
text 230 41 "CNN, RNN, Transformer" center size=7
:::

@1 table | Feature | Machine

## Traditional Programming and Machine Learning :: Differentiate between traditional programming and machine learning, with a diagram and an example. When is each one preferred? [7 marks]

In **traditional programming**, a programmer writes the rules. The computer applies these rules to the input data and gives the output. In **machine learning**, the computer is given the data together with the expected outputs, and it finds the rules (the model) by itself. The model is then used on new data.

:::fig Traditional programming compared with machine learning
type: draw
size: 460 138
text 6 121 "Traditional programming" bold size=8
poly 6 90 96 90 96 112 6 112 fill=blue
text 51 98 "Data" center size=7.5
poly 6 62 96 62 96 84 6 84 fill=blue
text 51 70 "Rules (program)" center size=7.5
poly 150 74 250 74 250 100 150 100 fill=cream
text 200 84 "Computer" center bold size=8
poly 310 74 410 74 410 100 310 100 fill=green
text 360 84 "Output" center bold size=8
arrow 97 101 149 92 navy
arrow 97 73 149 82 navy
arrow 251 87 309 87 navy
text 6 49 "Machine learning" bold size=8
poly 6 26 96 26 96 44 6 44 fill=blue
text 51 32 "Data" center size=7.5
poly 6 4 96 4 96 22 6 22 fill=blue
text 51 10 "Expected output" center size=7.5
poly 150 11 250 11 250 37 150 37 fill=cream
text 200 21 "Computer" center bold size=8
poly 310 11 410 11 410 37 310 37 fill=green
text 360 21 "Rules (model)" center bold size=8
arrow 97 35 149 28 navy
arrow 97 13 149 20 navy
arrow 251 24 309 24 navy
:::

| Basis | Traditional programming | Machine learning |
|---|---|---|
| Rules | Written by the programmer | Learned from data by an algorithm |
| Input to the computer | Data and program | Data and expected outputs |
| Result | Output | Model, which then gives outputs for new data |
| Need for data | Works with little data | Needs a large amount of good data |
| When things change | The program must be rewritten | The model is trained again with new data |
| Result type | Exact and always the same | A prediction with some probability of error |
| Explanation | Easy to follow the logic | Can be hard to explain |

**Example:** to detect spam in the traditional way, a programmer writes rules such as "if the mail contains the word lottery, mark it as spam". Spammers change their words and the rules fail. In ML, the system studies thousands of mails already marked spam or not spam, learns the patterns and can be trained again when the patterns change.

**When to use:** traditional programming is preferred when the rules are clear and exact, such as payroll, billing or a calculator. Machine learning is preferred when the rules are hard to write, such as face recognition, speech recognition and product recommendation.

## AI Agents and Their Types :: What is an AI agent? Explain the agent and its environment with a diagram. Explain the classification of agents. [8 marks]

An **agent** is anything that **perceives its environment through sensors** and **acts on it through actuators**. The environment is everything outside the agent. A **rational agent** chooses the action that is expected to give the best result. For a self-driving car the sensors are cameras, radar and GPS, the actuators are the steering, accelerator and brake, and the environment is the road, traffic and people.

:::fig An agent interacting with its environment
type: draw
size: 460 118
poly 10 14 210 14 210 104 10 104 fill=cream
text 110 90 "Agent" center bold size=9
poly 24 62 96 62 96 80 24 80 fill=white
text 60 68 "Sensors" center size=7.5
poly 124 42 196 42 196 62 124 62 fill=white
text 160 49 "Program" center size=7.5
poly 24 24 96 24 96 42 24 42 fill=white
text 60 30 "Actuators" center size=7.5
arrow 97 70 123 57 navy
arrow 123 47 97 34 navy
poly 330 14 450 14 450 104 330 104 fill=blue
text 390 66 "Environment" center bold size=9
text 390 52 "roads, rooms, users," center size=7
text 390 42 "other agents" center size=7
arrow 329 82 211 82 navy
text 270 87 "percepts" center size=7.5
arrow 211 30 329 30 navy
text 270 35 "actions" center size=7.5
:::

**Classification of agents** (from the simplest to the most capable):

1. **Simple reflex agent:** acts only on the present percept, using condition-action rules (IF condition THEN action). It has no memory and works only when the environment is fully observable. Example: an automatic door, or a room heater that switches on below 20 °C.
2. **Model-based reflex agent:** keeps an internal model (state) of the world from past percepts, so it can handle an environment that is only partly visible. Example: a robot vacuum cleaner that remembers the rooms it has already cleaned.
3. **Goal-based agent:** has a goal and chooses actions that lead to it, by searching and planning. Example: a navigation app that finds a route to the destination.
4. **Utility-based agent:** when several ways reach the goal, it chooses the best one by using a utility function that measures time, cost, safety or comfort. Example: a taxi app that selects the route with the least time and toll.
5. **Learning agent:** improves with experience. It has four parts: a learning element, a performance element, a critic that gives feedback and a problem generator that suggests new actions. Example: a recommendation system that learns the taste of the user.

| Agent | Memory | Decides by |
|---|---|---|
| Simple reflex | No | Condition-action rules |
| Model-based | Yes | Rules and a model of the world |
| Goal-based | Yes | Whether the action leads to the goal |
| Utility-based | Yes | Which result is the best |
| Learning | Yes | What it learned from feedback |

## Search Algorithms: BFS, DFS and Greedy Search :: Explain breadth-first search and depth-first search. Explain the greedy best-first search algorithm with an example. [8 marks]

**Uninformed (blind) search** has no information about how near a state is to the goal.

- **Breadth-first search (BFS)** expands the shallowest node first, level by level, using a queue (FIFO). It always finds a solution if one exists, and the shortest one when all steps cost the same. It needs a lot of memory: O(b^{d}).
- **Depth-first search (DFS)** expands the deepest node first and goes back when it reaches a dead end, using a stack (LIFO). It needs little memory, O(bm), but it can go down a useless path and may not find the shortest solution.

Here b is the branching factor, d the depth of the goal and m the maximum depth.

**Informed (heuristic) search** uses a heuristic function **h(n)**, an estimate of the cost from node n to the goal. **Greedy best-first search** always expands the node that seems nearest to the goal: **f(n) = h(n)**.

**Algorithm**

1. Put the start node in the OPEN list.
2. If OPEN is empty, stop with failure.
3. Remove the node with the lowest h(n) from OPEN and put it in the CLOSED list.
4. If it is the goal, stop with success. Otherwise add its successors that are not in OPEN or CLOSED to OPEN.
5. Go to step 2.

**Example:** S is the start and G is the goal. The heuristic value h of each node is written beside it.

@1 fig Example search tree

- Expand S: OPEN = {A(7), B(3)}. The lowest is B.
- Expand B: OPEN = {A(7), E(4), G(0)}. The lowest is G, the goal.
- **Path: S → B → G**, found after expanding only S and B. On the same tree BFS visits S, A, B, C, D, E, G, and DFS visits S, A, C, D, B, E, G.

**Merits and demerits of greedy search:** it is fast when the heuristic is good, but it is not always optimal, because it does not count the cost already spent.

## Knowledge Representation and Types of Knowledge :: What is knowledge representation? Explain the different types of knowledge, and the knowledge-based agent with a diagram. [8 marks]

**Knowledge representation** is the way of storing facts, objects, relations and rules about the world in a form that a computer can use to reason and solve problems. It can be done with logic, semantic networks, frames and production rules (IF-THEN rules).

**Types of knowledge**

@1 table | **Declarative

**Knowledge-based agent:** an agent that keeps knowledge about the world and reasons with it before it acts. It has two main parts:

- **Knowledge base (KB):** a set of sentences that store the facts and rules of the domain.
- **Inference engine:** applies logical rules to the KB to derive new facts and to decide the action.

@1 fig Knowledge-based agent cycle

**Working:** the agent TELLs the KB what it perceives, ASKs the KB which action to take, performs the action and TELLs the KB what it did.

# Module 2: Prompt Engineering

## Prompt Engineering: Steps and Elements :: What is a prompt? What is prompt engineering? Explain the steps and the elements of an effective prompt, with an example. [7 marks]

A **prompt** is the input text (an instruction, a question or an example) given to a generative AI model such as ChatGPT or Gemini. **Prompt engineering** is the skill of designing and improving prompts so that the model gives accurate, relevant and useful output.

**Steps for effective prompt engineering**

@2 fig The prompt engineering cycle

1. **Define the goal:** decide what output is needed and for whom.
2. **Write a clear prompt:** give the role, task, context, format and limits.
3. **Get the response:** the model predicts the answer from the prompt.
4. **Evaluate:** check whether it is correct, complete and in the right format.
5. **Refine:** add details, examples or limits and try again until the result is good.

**Elements of an effective prompt**

| Element | Purpose | Example |
|---|---|---|
| Role | Who the model should act as | You are a physics teacher |
| Task | What exactly to do | Explain Newton's second law |
| Context | Background information | For a first-year engineering student |
| Format | How to show the output | 5 bullet points and one example |
| Constraints | Limits and tone | Below 150 words, in simple English |

**Example**

- Weak prompt: "Tell me about photosynthesis."
- Better prompt: "You are a biology teacher. Explain photosynthesis to a school student in 5 bullet points, use one daily-life comparison and end with the chemical equation."

The second prompt fixes the role, the audience, the length and the format, so the answer is far more useful.

## Zero-Shot, One-Shot and Few-Shot Prompting :: Explain zero-shot, one-shot and few-shot prompting with examples. Write the differences between them. [6 marks]

These techniques differ in the number of solved examples given inside the prompt.

- **Zero-shot prompting:** the task is given without any example. The model depends only on its training. It suits simple and common tasks.
- **One-shot prompting:** one example of input and output is given first. It shows the format or style that is wanted.
- **Few-shot prompting:** two or more examples are given. The model follows the pattern in them, so it suits unusual tasks and special labels.

**Example (finding the sentiment of a review)**

```
Zero-shot:
Tell whether this review is Positive, Negative or Neutral:
"The battery lasts two days, I love it."

One-shot:
Review: "The delivery was late."                    Sentiment: Negative
Review: "The battery lasts two days, I love it."    Sentiment:

Few-shot:
Review: "The delivery was late."                    Sentiment: Negative
Review: "It works as described."                    Sentiment: Neutral
Review: "Best purchase this year!"                  Sentiment: Positive
Review: "The battery lasts two days, I love it."    Sentiment:
```

| Basis | Zero-shot | One-shot | Few-shot |
|---|---|---|---|
| Examples in the prompt | None | One | Two or more |
| Prompt length | Shortest | Medium | Longest |
| Accuracy on unusual tasks | Low | Better | Best |
| Control over the format | Little | Good | Very good |
| Best for | Translation, summary, definition | Showing one format or style | Custom labels, fixed output pattern |

## Self-Consistency Prompting :: Explain the self-consistency prompting technique with an example. How is it different from chain-of-thought prompting? [6 marks]

**Self-consistency prompting** asks the model to solve the same problem in **several independent ways** and then takes the **most frequent (majority) answer** as the final answer. Correct reasoning usually reaches the same answer again and again, while mistakes give different answers. So the majority answer is more reliable than a single answer.

**Steps:** (1) write a prompt that asks for step-by-step reasoning; (2) get several solutions; (3) compare the final answers; (4) choose the answer that appears most often.

:::fig Self-consistency prompting: the majority answer wins
type: draw
size: 460 116
poly 6 42 96 42 96 74 6 74 fill=blue
text 51 60 "Question with" center size=7.5
text 51 50 "step-by-step prompt" center size=7.5
poly 160 84 270 84 270 108 160 108 fill=cream
text 215 93 "Path 1: answer 75" center size=7.5
poly 160 46 270 46 270 70 160 70 fill=pink
text 215 55 "Path 2: answer 90" center size=7.5
poly 160 8 270 8 270 32 160 32 fill=cream
text 215 17 "Path 3: answer 75" center size=7.5
arrow 97 62 159 94 navy
arrow 97 58 159 58 navy
arrow 97 54 159 22 navy
poly 334 42 454 42 454 74 334 74 fill=green
text 394 60 "Majority vote" center bold size=8
text 394 49 "final answer 75" center size=7.5
arrow 271 96 333 66 navy
arrow 271 58 333 58 navy
arrow 271 20 333 50 navy
:::

**Example prompt:** "Solve this problem in three different ways, showing the steps of each. Then give the answer that appears most often. A train travels 180 km in 3 hours and then 120 km in 1 hour. Find its average speed for the whole journey."

- Path 1: total distance 300 km ÷ total time 4 h = 75 km/h
- Path 2: average of the two speeds = (60 + 120)/2 = 90 km/h (wrong method)
- Path 3: the time-weighted average = (60 × 3 + 120 × 1)/4 = 75 km/h

Two of the three paths give 75, so the **final answer is 75 km/h**.

| Chain-of-thought | Self-consistency |
|---|---|
| One line of step-by-step reasoning | Many lines of reasoning for the same question |
| The answer of that one line is taken | The majority answer is taken |
| One mistake spoils the answer | A single mistake is outvoted |
| Faster and cheaper | Slower, needs more computing |

**Use:** arithmetic, logic, puzzles and exam-type reasoning problems.

## Evolution and Types of Prompts :: Explain the evolution of prompt engineering. List the different types of prompts with examples. [7 marks]

**Evolution**

@2 table | Period | Stage

So prompting has moved from fixed commands to natural conversation, and now to agents that can plan and use tools.

**Types of prompts**

| Type | Meaning | Example |
|---|---|---|
| Instruction prompt | Tells the model what to do | "Summarise this article in 100 words." |
| Question prompt | Asks a question | "What causes the seasons on Earth?" |
| Completion prompt | Gives the beginning to be continued | "Once upon a time in a village..." |
| Role prompt | Gives the model a role | "You are a career guide. Advise me on..." |
| Example-based prompt | Gives solved examples first | One-shot and few-shot prompts |
| Contextual prompt | Gives background text to use | "Using the notes below, answer..." |
| Chain-of-thought prompt | Asks for step-by-step reasoning | "Solve it step by step." |
| Creative prompt | Asks for new ideas | "Suggest 10 uses of a drone in farming." |

## Prompts for Creative Thinking :: How can prompts be used for creative thinking? Write a creative prompt to generate ideas for futuristic transport, and explain why it is effective. [8 marks]

Generative AI works as a **brainstorming partner**. It gives many ideas quickly, shows a problem from new angles and removes the fear of the blank page. The human still selects, combines and improves the ideas.

**Prompt patterns for creative thinking**

- **Brainstorming:** ask for many ideas first and judge them later.
- **What-if questions:** imagine a changed situation.
- **Perspective:** ask how a farmer, a doctor or a child would see the problem.
- **Constraints:** limits such as "no fuel" or "only three buttons" force new ideas.
- **SCAMPER:** Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.
- **Remixing:** combine two unrelated things into one idea.

**Creative prompt for futuristic transport**

```
Role: You are a transport designer living in the year 2075.
Task: Suggest 8 new ideas for city transport in an Indian city of 2 crore people.
Context: Roads are full, petrol is not available and many people are elderly.
Constraints: Every idea must be pollution-free, safe and cheap for a common person.
             At least 3 ideas must not use roads. Avoid flying cars, they are too common.
Format: A table with the columns Name, How it works, Benefit, Main problem.
Finally, combine the two best ideas into one new idea and give it a catchy name.
```

**Why it is effective**

1. The **role** and the year 2075 take the model away from today's ordinary answers.
2. The **context** (crowded roads, no petrol, elderly people) makes the ideas useful for a real problem.
3. The **constraints** push it to unusual ideas and block the common one.
4. Asking for **8 ideas** gives variety before choosing.
5. The **table format** makes the ideas easy to compare.
6. The last line uses **remixing** to create something new.

**Follow-up prompts** improve the result further: "Make idea 3 cheaper", "What would a child dislike in idea 5?", "Explain idea 2 to an investor in 100 words."

## Prompts for Writing and Digital Marketing :: How can large language models help in effective writing? Write prompts that a digital marketing team can use to launch a new product. [8 marks]

A **large language model (LLM)** helps at every stage of writing, while the writer supplies the facts, the ideas and the final check.

| Stage | How the LLM helps | Example prompt |
|---|---|---|
| Planning | Suggests topics and an outline | "Give an outline for a blog on saving electricity at home." |
| Drafting | Writes a first version | "Write an opening paragraph for this outline." |
| Revising | Improves clarity and flow | "Point out the unclear sentences and suggest simpler ones." |
| Tone | Fits the text to the reader | "Rewrite this for school students in a friendly tone." |
| Editing | Corrects grammar and spelling | "Correct the grammar only and list the changes." |

**Prompts for digital marketing** (product: a solar-powered water bottle that keeps water cool)

1. **Audience:** "You are a marketing expert. Describe three groups of customers for a solar-powered cooling water bottle priced at ₹1499, with their needs and the platform on which each group is active."
2. **Social media post:** "Write 5 Instagram captions for college students, each below 25 words, with one emoji, 3 hashtags and a call to action."
3. **Advertisement:** "Write a Google advertisement with 3 headlines of at most 30 characters and 2 descriptions of at most 90 characters. Stress cooling without electricity."
4. **E-mail:** "Write a launch e-mail of 120 words in a friendly tone with a subject line below 50 characters and a 10% early-bird offer."
5. **Blog for search engines:** "Give an outline of a 700-word blog on staying hydrated in summer, using the keywords solar bottle and cool water naturally."
6. **Testing:** "Give two different versions of the first caption for an A/B test and say what each one tests."

**Why these prompts work:** each one gives the audience, the length, the tone and the format of the output.

**Care to be taken:** check every fact, price and claim, do not copy the brand words of others, do not paste customer data into the tool, and let a person approve the final text.

## Sentiment Prompt, Advantages and Limitations :: (a) Create a zero-shot prompt to find the sentiment of a customer review and justify it. (b) Write the advantages and limitations of prompt engineering. [6 marks]

**(a) Zero-shot prompt**

```
Classify the sentiment of the customer review given below as exactly one of these
words: Positive, Negative or Neutral. If the review has both good and bad points,
choose the stronger feeling. Reply with only the one word.

Review: "The phone looks nice, but the battery dies in three hours. Very disappointed."
```

Expected output: **Negative**

**Justification**

- It is **zero-shot**, because no solved example is given. Sentiment analysis is a common task that the model already knows from its training.
- The **allowed labels** are listed, so the model cannot invent new ones.
- The rule for **mixed reviews** removes doubt.
- "**Only the one word**" fixes the format, so a program can read the output directly.
- The review is **separated** from the instruction, so the two are not confused.

**(b) Prompt engineering**

| Advantages | Limitations |
|---|---|
| More accurate and relevant output | The model may still give wrong facts (hallucination) |
| Saves time, fewer attempts | Results can change from one run to the next |
| No programming or retraining is needed | A prompt may not work equally well on another model |
| Output fits the user's level, style and format | Needs practice and knowledge of the subject |
| Templates give uniform results in a team | Bias in the training data stays in the output |

# Module 3: Machine Learning and AI Techniques

## Types of Machine Learning :: What is labelled data? Explain the types of machine learning with examples. [7 marks]

**Labelled data** is data in which every example has the correct answer (label) attached to it. Example: photos of animals marked "cat" or "dog", or mails marked "spam" or "not spam". Data without such answers is called **unlabelled data**.

**Types of machine learning**

1. **Supervised learning:** the model learns from labelled data the relation between input and output, and then predicts the output for a new input. It is used for **regression** (predicting a number, such as the price of a house) and **classification** (predicting a class, such as spam or not spam). Algorithms: linear regression, decision tree, SVM, naive Bayes.
2. **Unsupervised learning:** the model gets unlabelled data and finds hidden groups or patterns by itself. Example: grouping the customers of a shop by their buying habits. Algorithms: k-means, hierarchical clustering.
3. **Reinforcement learning:** an agent learns by trial and error. It takes an action, gets a reward or a penalty, and learns the actions that give the highest total reward. Example: a program that learns to play chess or Go, or a robot that learns to walk.
4. **Semi-supervised learning:** uses a small amount of labelled data with a large amount of unlabelled data. Example: medical images, of which only a few are marked by doctors.

| Basis | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Data | Labelled | Unlabelled | No fixed data; feedback from the environment |
| Aim | Predict the output | Find groups or patterns | Learn the best actions |
| Feedback | Correct answer is known | None | Reward or penalty |
| Example | Spam filter | Customer groups | Game playing, robots |

## k-Means Clustering :: What is clustering? Explain the k-means algorithm with an example. Write its merits and demerits. [8 marks]

**Clustering** is an unsupervised technique that puts similar data points into the same group (cluster) and dissimilar points into different groups. **k-means** divides the data into **k clusters**, each represented by its centroid (mean).

**Algorithm**

1. Choose the number of clusters k and k starting centroids.
2. Assign every point to the nearest centroid.
3. Find the new centroid of each cluster, which is the mean of its points.
4. Repeat steps 2 and 3 until the clusters do not change.

@3 fig k-means clustering loop

**Example:** cluster the values 2, 3, 4, 10, 11, 12, 20, 25, 30 into k = 2 clusters, starting with the centroids m_{1} = 2 and m_{2} = 4.

| Iteration | Cluster 1 | Cluster 2 | New m_{1} | New m_{2} |
|---|---|---|---|---|
| 1 | 2, 3 | 4, 10, 11, 12, 20, 25, 30 | 2.5 | 16 |
| 2 | 2, 3, 4 | 10, 11, 12, 20, 25, 30 | 3 | 18 |
| 3 | 2, 3, 4, 10 | 11, 12, 20, 25, 30 | 4.75 | 19.6 |
| 4 | 2, 3, 4, 10, 11, 12 | 20, 25, 30 | 7 | 25 |
| 5 | 2, 3, 4, 10, 11, 12 | 20, 25, 30 | 7 | 25 |

The clusters do not change in iteration 5, so the final clusters are **{2, 3, 4, 10, 11, 12}** and **{20, 25, 30}** with means 7 and 25.

| Merits | Demerits |
|---|---|
| Simple to understand and to program | The value of k must be chosen in advance |
| Fast, works well on large data | The result depends on the starting centroids |
| Clusters are easy to interpret | Affected by outliers, because it uses the mean |
| Always converges | Works well only for round clusters of similar size |

**Uses:** customer groups, image compression, grouping of documents.

## Reinforcement Learning and SVM :: What is reinforcement learning? Explain its elements with a diagram. Explain the support vector machine (SVM) and list its features. [8 marks]

**Reinforcement learning (RL)** is a type of machine learning in which an **agent learns by interacting with an environment**. Every action brings a reward or a penalty, and the agent learns the actions that give the highest total reward.

:::fig The reinforcement learning loop
type: seq
lanes: Agent | learner and decision maker | cream, Environment | the world of the agent | blue
Environment -> Agent : state (present situation)
Agent -> Environment : action
Environment -> Agent : reward or penalty, and the new state
:::

**Elements:** the **agent** (learner), the **environment**, the **state** (present situation), the **action**, the **reward** (feedback) and the **policy** (the rule that tells which action to take in each state). The agent must balance **exploration** (trying new actions) with **exploitation** (using what already works). Examples: AlphaGo, robots that learn to walk, control of traffic signals.

**Support vector machine (SVM)** is a supervised learning algorithm used mainly for classification. It finds the boundary (hyperplane) that separates two classes with the **largest margin**.

:::fig SVM chooses the boundary with the widest margin; the points on the dashed lines are the support vectors
type: draw
size: 460 128
line 185 8 285 122 navy
line 155 8 255 122 hidden
line 215 8 315 122 hidden
circle 120 90 4 fill=blue
circle 150 104 4 fill=blue
circle 100 60 4 fill=blue
circle 140 62 4 fill=blue
circle 220 82 4 fill=blue
circle 181 38 4 fill=blue
poly 300 30 308 30 308 38 300 38 fill=pink
poly 330 60 338 60 338 68 330 68 fill=pink
poly 350 24 358 24 358 32 350 32 fill=pink
poly 372 84 380 84 380 92 372 92 fill=pink
poly 250 49 258 49 258 57 250 57 fill=pink
text 322 115 "hyperplane w·x + b = 0" size=7 bold
text 60 112 "Class A" size=7.5 bold
text 386 48 "Class B" size=7.5 bold
text 40 24 "support vector" size=7
arrow 96 27 175 36 navy
:::

**Features of SVM**

- The nearest points of the two classes are the **support vectors**. They alone decide the boundary.
- The margin width is 2/‖w‖, and SVM makes it as large as possible, which gives good results on new data.
- A **soft margin** allows a few wrong points when the classes overlap.
- The **kernel trick** separates data that a straight line cannot separate, by mapping it to a higher dimension.
- It works well with many features and small data, but it is slow on very large data.

**Uses:** face detection, handwriting recognition, text classification.

## Decision Tree and Information Gain :: What is a decision tree? Explain the steps to create a decision tree. Find the information gain for a data set of 14 days with 9 Yes and 5 No, split on Outlook into Sunny (2 Yes, 3 No), Overcast (4 Yes, 0 No) and Rain (3 Yes, 2 No). [8 marks]

A **decision tree** is a supervised learning model that classifies an example by asking a series of questions. The first question is the **root node**, the other questions are **internal nodes**, each answer is a **branch**, and the final decision is a **leaf node**.

**Steps to create a decision tree**

1. **Collect labelled data** and take the whole set as the root.
2. **Choose the best attribute** to split on. It is the one with the highest information gain (or the lowest Gini index).
3. **Split the data** into branches, one for each value of that attribute.
4. **Repeat** steps 2 and 3 on every branch until all its examples belong to one class or no attribute is left. Then make it a leaf, and prune the branches that do not help.

**Entropy** measures the impurity: E(S) = −Σ p_{i} log_{2} p_{i}

**Information gain** = E(S) − Σ (|S_{v}|/|S|) E(S_{v})

**Problem**

E(S) = −(9/14) log_{2}(9/14) − (5/14) log_{2}(5/14) = 0.410 + 0.530 = **0.940**

E(Sunny) = −(2/5) log_{2}(2/5) − (3/5) log_{2}(3/5) = 0.529 + 0.442 = 0.971

E(Overcast) = 0 (all examples are Yes),  E(Rain) = 0.971

Weighted entropy = (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.694

**Gain(Outlook)** = 0.940 − 0.694 = **0.246**

If this is the highest gain among all attributes, Outlook becomes the root:

:::fig Decision tree for the "Play" example
type: draw
size: 460 140
poly 190 112 270 112 270 134 190 134 fill=blue
text 230 120 "Outlook?" center bold size=8
arrow 200 112 90 84 navy
arrow 230 112 230 84 navy
arrow 260 112 370 84 navy
text 128 102 "Sunny" center size=7
text 233 97 "Overcast" size=7
text 334 102 "Rain" center size=7
poly 48 62 132 62 132 84 48 84 fill=cream
text 90 70 "Humidity?" center bold size=8
poly 200 62 260 62 260 84 200 84 fill=green
text 230 70 "Yes" center bold size=8
poly 328 62 412 62 412 84 328 84 fill=cream
text 370 70 "Wind?" center bold size=8
arrow 74 62 40 34 navy
arrow 106 62 140 34 navy
text 44 49 "High" center size=7
text 140 49 "Normal" center size=7
arrow 354 62 320 34 navy
arrow 386 62 420 34 navy
text 320 49 "Strong" center size=7
text 420 49 "Weak" center size=7
poly 14 12 66 12 66 34 14 34 fill=pink
text 40 20 "No" center bold size=8
poly 114 12 166 12 166 34 114 34 fill=green
text 140 20 "Yes" center bold size=8
poly 294 12 346 12 346 34 294 34 fill=pink
text 320 20 "No" center bold size=8
poly 394 12 446 12 446 34 394 34 fill=green
text 420 20 "Yes" center bold size=8
:::

**Merits:** easy to understand and explain, and needs little data preparation. **Demerits:** it can overfit, and small changes in the data can change the tree.

## Conditional Probability and Naive Bayes :: Define conditional probability. State Bayes' theorem and explain the naive Bayes classifier with an example. [8 marks]

**Conditional probability** is the probability of an event A when another event B has already happened:

**P(A | B) = P(A ∩ B)/P(B),  P(B) > 0**

Example: a die is thrown and the number is known to be even. The probability that it is 2 is (1/6)/(1/2) = 1/3.

**Bayes' theorem** gives the probability of a cause when its effect is known:

**P(A | B) = P(B | A) P(A)/P(B)**

- P(A) is the **prior** probability, before the evidence is seen.
- P(B | A) is the **likelihood** of the evidence when A is true.
- P(B) is the probability of the evidence.
- P(A | B) is the **posterior** probability, after the evidence is seen.

**Naive Bayes classifier** uses Bayes' theorem to find the most probable class. It is called naive because it assumes that all the features are independent of each other within a class. For the features x_{1}, x_{2}, ..., x_{n} it selects the class C with the largest value of

**P(C) × P(x_{1} | C) × P(x_{2} | C) × ... × P(x_{n} | C)**

**Example:** out of 10 mails, 4 are spam and 6 are genuine. The word "offer" is in 3 spam and 1 genuine mails. The word "meeting" is in 1 spam and 4 genuine mails. Classify a new mail that contains "offer" but not "meeting".

P(spam) = 0.4,  P(genuine) = 0.6

Spam: 0.4 × (3/4) × (3/4) = **0.225**

Genuine: 0.6 × (1/6) × (2/6) = **0.0333**

P(spam | mail) = 0.225/(0.225 + 0.0333) = **0.87**

The value for spam is larger, so the mail is classified as **spam**.

**Merits:** simple, fast, needs little training data, and works well for text. **Demerit:** features are seldom fully independent in real life.

## Computer Vision with Deep Learning :: What is computer vision? Explain how deep learning is used in computer vision, and explain its main tasks. [7 marks]

**Computer vision** is the field of AI that enables computers to **understand images and videos**: to find what is in them and where, and to act on it.

**Role of deep learning:** earlier, experts had to design the features (edges, corners, shapes) by hand. Deep learning uses a **convolutional neural network (CNN)**, which learns the features by itself from many labelled images.

:::fig How a CNN recognises an image
type: flow
Input image | a grid of pixel values | blue
Convolution layers | filters find edges, then shapes, then parts | cream
Pooling layers | keep the strong features, reduce the size | green
Fully connected layer | combines the features | lav
Output | class with probability, e.g. cat 96% | pink
:::

**Main tasks of computer vision**

1. **Image classification:** tells what the image shows. Example: this X-ray is normal or shows pneumonia.
2. **Object detection:** finds each object and draws a box around it. Example: a self-driving car finds vehicles, people and signals.
3. **Image segmentation:** gives a class to every pixel, so the exact shape is known. Example: marking a tumour in an MRI scan, or the road area for a car.
4. **Face recognition:** identifies a person from the face. Example: phone unlock and attendance systems.
5. **Optical character recognition (OCR):** reads text from images. Example: number plates and scanned forms.
6. **Object tracking and pose estimation:** follows an object or the body joints through a video. Example: sports analysis and security cameras.

**Applications:** medical imaging, self-driving vehicles, quality checks in factories, crop disease detection and security.

**Challenges:** needs a large amount of labelled images and computing power, and poor light, unusual angles or hidden objects reduce the accuracy.

## Linear Regression and Neural Networks :: Explain simple linear regression. Fit a straight line to the data x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5, and predict y when x = 6. Explain the structure of an artificial neural network. [8 marks]

**Simple linear regression** is a supervised technique that predicts a number y from one input x by fitting a straight line **ŷ = b_{0} + b_{1}x**. The least-squares method chooses the line with the smallest sum of squared errors. With x̄ and ȳ as the means:

**b_{1} = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)^{2}** and **b_{0} = ȳ − b_{1}x̄**

**Problem:** x̄ = 15/5 = 3 and ȳ = 20/5 = 4

| x | y | x − x̄ | y − ȳ | (x − x̄)(y − ȳ) | (x − x̄)^{2} |
|---|---|---|---|---|---|
| 1 | 2 | −2 | −2 | 4 | 4 |
| 2 | 4 | −1 | 0 | 0 | 1 |
| 3 | 5 | 0 | 1 | 0 | 0 |
| 4 | 4 | 1 | 0 | 0 | 1 |
| 5 | 5 | 2 | 1 | 2 | 4 |
| Sum | | | | 6 | 10 |

b_{1} = 6/10 = 0.6 and b_{0} = 4 − 0.6 × 3 = 2.2

The line is **ŷ = 2.2 + 0.6x**. For x = 6, ŷ = 2.2 + 3.6 = **5.8**.

**Artificial neural network (ANN):** a model inspired by the brain, made of simple units called neurons that are connected in layers.

:::fig Structure of an artificial neural network
type: draw
size: 460 146
line 119 100 216 112 thin
line 119 100 216 82 thin
line 119 100 216 50 thin
line 119 100 216 20 thin
line 119 66 216 112 thin
line 119 66 216 82 thin
line 119 66 216 50 thin
line 119 66 216 20 thin
line 119 32 216 112 thin
line 119 32 216 82 thin
line 119 32 216 50 thin
line 119 32 216 20 thin
line 234 112 331 66 thin
line 234 82 331 66 thin
line 234 50 331 66 thin
line 234 20 331 66 thin
circle 110 100 9 fill=blue
circle 110 66 9 fill=blue
circle 110 32 9 fill=blue
circle 225 112 9 fill=cream
circle 225 82 9 fill=cream
circle 225 50 9 fill=cream
circle 225 20 9 fill=cream
circle 340 66 9 fill=green
text 96 97 "x1" right size=8
text 96 63 "x2" right size=8
text 96 29 "x3" right size=8
arrow 350 66 384 66 navy
text 388 63 "output y" size=8
text 110 132 "Input layer" center bold size=8
text 225 132 "Hidden layer" center bold size=8
text 340 132 "Output layer" center bold size=8
:::

- The **input layer** receives the features, the **hidden layers** find patterns and the **output layer** gives the prediction.
- Each neuron finds the weighted sum of its inputs plus a bias, z = w_{1}x_{1} + w_{2}x_{2} + ... + b, and passes it through an **activation function** such as sigmoid or ReLU.
- In **training**, the error at the output is sent backwards (backpropagation) and the weights are changed a little at a time to reduce it.

# Module 4: Trends in AI, Ethics, Expert Systems and AIoT

## Principles of Trusted AI :: What is trusted AI? Explain the principles of trusted AI in detail. [8 marks]

**Trusted AI** means AI systems that people can rely on, because they are fair, safe and open, and because someone is responsible for them. AI now affects loans, jobs, medical care and the law, so accuracy alone is not enough.

**The four commonly quoted principles (pillars) of trusted AI**

:::fig The four pillars of trusted AI
type: cards
cols: 4
Fairness | equal treatment; no bias in data or model | blue
Robustness | safe and correct, even under attack | cream
Explainability | reasons of a decision can be understood | green
Lineage (transparency) | full record of data, model and tests | pink
:::

1. **Fairness:** the system must not favour or harm any group because of gender, caste, religion, colour or region. Bias usually comes from the training data. So the data must represent all groups, and the results must be compared across groups. Example: a hiring tool must give equal chances to men and women with the same skills.
2. **Robustness:** the system must work safely and correctly with unusual input, and must resist attacks such as false data or altered images. Example: a self-driving car must read a stop sign correctly even when a sticker is on it.
3. **Explainability:** users must be able to understand why a decision was taken. This builds trust and helps to find errors. Example: a bank should be able to tell a customer that the loan was refused because of low income and earlier unpaid dues.
4. **Lineage (transparency):** a record must be kept of where the data came from, how the model was built, tested and changed, and who approved it. It is like the label on a food packet, and it makes audit possible.

**Other principles that go with them**

- **Accountability:** a person or an organisation, not the machine, is responsible for the result.
- **Privacy:** personal data is collected with consent, kept safe and used only for the stated purpose.
- **Human oversight:** a person can check, correct or stop the system in important decisions.

**How it is achieved:** bias testing, security testing, explainable AI tools, clear documents (model cards), regular audits, and laws such as India's Digital Personal Data Protection Act, 2023 and the EU AI Act.

## AI as a Service (AIaaS) :: What is AI as a Service (AIaaS)? Explain its types, with two advantages and two challenges. [7 marks]

**AI as a Service (AIaaS)** means AI tools and models provided **over the cloud on a pay-as-you-use basis**. A company can add AI to its product without building its own models or buying costly hardware. Providers include Amazon Web Services, Google Cloud, Microsoft Azure and IBM.

@4 fig How AIaaS is used

**Types of AIaaS**

- **Bots and digital assistants:** ready chatbots for customer service, such as Dialogflow and Amazon Lex.
- **AI APIs:** ready models called over the internet for vision, speech, translation and text.
- **Machine learning platforms:** tools to build, train and use custom models, such as Amazon SageMaker, Google Vertex AI and Azure Machine Learning.
- **Data labelling services:** prepare and label the training data.

**Advantages**

1. **Low starting cost:** there is no need to buy servers or GPUs or to hire a large team. The customer pays only for what is used.
2. **Fast and scalable:** AI features can be added in days, and the cloud handles more users automatically.

**Challenges**

1. **Data privacy and security:** data is sent to an outside company, which is a risk for health and bank data.
2. **Vendor lock-in and less control:** it is difficult to change the provider, the inside of the model is not visible, and the service stops if the internet or the provider fails.

**Example:** a food delivery app uses a translation API to answer customers in Kannada and Hindi and pays for each request, instead of building its own language model.

## Ethics in AI :: Explain the role of ethics in AI. Discuss the major ethical concerns with examples. [7 marks]

**AI ethics** is the set of principles that guide how AI is designed, built and used, so that it helps people and does not harm them.

**Role of ethics in AI**

- It protects people from unfair treatment by automatic decisions.
- It protects privacy and personal data.
- It fixes responsibility when something goes wrong.
- It builds public trust, without which people will not use AI.
- It guides governments in making laws and companies in making rules.

**Major ethical concerns**

| Concern | Explanation | Example |
|---|---|---|
| Bias and unfairness | AI repeats the bias present in its data | A hiring tool that prefers men, because most past employees were men |
| Lack of transparency | The reason for a decision is not known (black box) | A loan refused without any explanation |
| Privacy | Large amounts of personal data are collected | Face recognition in public places without consent |
| Accountability | It is not clear who is responsible | An accident by a self-driving car |
| Misinformation | AI can create false images, voices and videos | Deepfake videos of public figures |
| Loss of jobs | Routine work is automated | Data entry and call-centre work |
| Safety | AI can fail or be misused | A wrong medical suggestion, autonomous weapons |

**Measures:** use balanced data and test for bias, take consent and protect data, make decisions explainable, keep a human in control of important decisions, train workers in new skills, and follow the law.

## Expert System :: What is an expert system? Explain its components with a neat diagram. Explain forward and backward chaining. [8 marks]

An **expert system** is an AI program that **imitates the decision-making of a human expert** in one narrow area, using facts and rules collected from experts. Examples: MYCIN (blood infections), DENDRAL (chemical structures) and XCON (computer configuration).

:::fig Architecture of an expert system
type: draw
size: 460 158
poly 150 118 310 118 310 150 150 150 fill=cream
text 230 131 "User interface" center bold size=8
poly 150 66 310 66 310 98 150 98 fill=green
text 230 83 "Inference engine" center bold size=8
text 230 73 "forward or backward chaining" center size=7
poly 150 8 310 8 310 44 150 44 fill=blue
text 230 28 "Knowledge base" center bold size=8
text 230 17 "facts and IF-THEN rules" center size=7
arrow 220 117 220 99 navy
arrow 240 99 240 117 navy
arrow 220 65 220 45 navy
arrow 240 45 240 65 navy
poly 4 118 86 118 86 150 4 150 fill=grey
text 45 131 "User" center bold size=8
arrow 87 140 149 140 navy
text 118 143 "query" center size=7
arrow 149 127 87 127 navy
text 118 117 "advice" center size=7
poly 4 8 86 8 86 44 4 44 fill=grey
text 45 28 "Domain expert," center size=7.5
text 45 17 "knowledge engineer" center size=7.5
arrow 87 26 149 26 navy
text 118 30 "rules" center size=7
poly 362 88 456 88 456 122 362 122 fill=pink
text 409 107 "Explanation" center bold size=8
text 409 96 "facility" center bold size=8
poly 362 44 456 44 456 76 362 76 fill=lav
text 409 57 "Working memory" center bold size=8
line 311 90 361 102 navy
line 311 74 361 62 navy
:::

**Components**

- **Knowledge base:** stores the facts and the IF-THEN rules of the domain.
- **Inference engine:** the brain of the system. It applies the rules to the facts of the case and draws conclusions.
- **User interface:** lets a user who is not an expert enter the problem and read the advice.
- **Explanation facility:** tells how a conclusion was reached and why a question is asked.
- **Knowledge acquisition module:** helps the knowledge engineer to add and update the knowledge of the experts.
- **Working memory:** holds the facts of the present case.

**Forward chaining (data-driven)** starts from the known facts, applies the rules that match, adds the new conclusions as facts and goes on until a goal is reached. It is used for prediction and monitoring.

**Backward chaining (goal-driven)** starts from a goal and works back to check whether the facts support it. It is used for diagnosis.

**Example:** R1: IF fever AND cough THEN flu suspected. R2: IF flu suspected AND body ache THEN advise a flu test. The facts are fever, cough and body ache.

- Forward: the facts fire R1 (flu suspected), then R2 (**advise a flu test**).
- Backward: to prove "advise a flu test", R2 needs flu suspected and body ache. Flu suspected needs fever and cough (R1). All are facts, so the goal is **proved**.

**Merits:** it is always available, consistent and can explain itself. **Limitations:** it has no common sense, does not learn by itself, and collecting the knowledge is slow.

## AI Programs, Robots and Bots :: Differentiate between AI programs and robots. Differentiate between human-controlled bots and autonomous bots. [6 marks]

An **AI program** is software that shows intelligent behaviour, such as learning or decision making. A **robot** is a physical machine that senses its surroundings and does work in the real world. A robot may or may not use AI: a simple welding arm repeats fixed movements without any AI.

| Basis | AI program | Robot |
|---|---|---|
| Form | Software only, no body | Physical machine with sensors, motors and a controller |
| Works in | The digital world (data, text, images) | The physical world (moves, lifts, cuts) |
| Input | Data typed or uploaded | Readings from cameras and sensors |
| Output | Prediction, text, decision | Movement or physical action |
| Example | Chatbot, spam filter, chess program | Welding robot, robot vacuum cleaner, surgical robot |

When AI controls a robot, the result is an **intelligent robot**, such as a self-driving car.

| Basis | Human-controlled bot | Autonomous bot |
|---|---|---|
| Control | A person operates it by remote, joystick or commands | Takes its own decisions using sensors and AI |
| Human role | Needed all the time | Only sets the goal and supervises |
| Decision making | By the operator | By the program of the bot |
| Speed of reaction | Depends on the operator and the signal | Immediate |
| Failure risk | Human error, loss of signal | Sensor or software error, unusual situations |
| Examples | Remote-controlled drone, bomb-disposal robot, surgical robot | Self-driving car, warehouse robot, Mars rover driving on its own |

**Semi-autonomous bots** come in between: a drone can hold its height and avoid obstacles by itself while a pilot decides where it goes.

## Neuromorphic Computing and AGI :: What is neuromorphic computing? Explain its architecture. How can it help in the development of artificial general intelligence (AGI)? [8 marks]

**Neuromorphic computing** is a way of designing computers that **copy the structure and working of the human brain**. The chips have artificial **neurons and synapses**, which exchange short electrical pulses called spikes. The brain does wonderful work with only about 20 watts of power, and neuromorphic chips try to reach such efficiency.

**Architecture**

In the ordinary (von Neumann) computer the processor and the memory are separate, and moving data between them takes time and energy. In a neuromorphic chip **memory and processing are together**, inside a network of neurons and synapses.

:::fig A neuromorphic chip: neurons exchange spikes through synapses that also store the memory
type: flow
Input spikes | from a sensor or camera, only when something changes | blue
Synapses | store the weights; act as memory | cream
Neurons | add the spikes; fire when a threshold is crossed | green
Spike network | many cores work in parallel | lav
Output | decision or action | pink
:::

- **Spiking neural network (SNN):** a neuron collects incoming spikes and fires only when its total crosses a threshold.
- **Event-driven:** only the neurons that receive spikes work. The others stay idle, so very little power is used.
- **Parallel:** thousands to millions of neurons work at the same time.
- **On-chip learning:** the strength of the synapses can change with experience, as in the brain.

| Basis | Ordinary computer | Neuromorphic computer |
|---|---|---|
| Memory and processor | Separate | Together |
| Working | Clock-driven, step by step | Event-driven, parallel |
| Signal | Binary numbers | Spikes |
| Power | High for AI work | Very low |
| Best for | Exact calculation | Pattern recognition, sensing, learning |

**Examples:** IBM TrueNorth, Intel Loihi, SpiNNaker (University of Manchester).

**Neuromorphic computing and AGI:** AGI is a machine that can learn and do any intellectual task like a human. Neuromorphic computing may help because it learns continuously from few examples, handles many senses at once, reacts in real time and uses little power. But AGI does not exist yet. Brain-like hardware alone is not enough, because we still do not fully understand how the brain produces thinking, common sense and awareness.

**Uses at present:** robots, drones, hearing aids, smart sensors and other small devices that run on batteries.

## IoT and AIoT :: What is the Internet of Things (IoT)? What is AIoT? Explain the working of AIoT with a diagram, and write its applications and challenges. [7 marks]

The **Internet of Things (IoT)** is a network of physical objects with sensors, software and connectivity that collect and exchange data over the internet. Examples: smart lights, fitness bands and smart meters.

**AIoT (Artificial Intelligence of Things)** is the combination of AI with IoT. IoT devices act as the **senses** and collect data. AI acts as the **brain**, which analyses the data and takes decisions automatically.

@4 fig From IoT to AIoT

**Working:** (1) sensors collect data all the time; (2) the edge device or gateway cleans the data and takes urgent decisions; (3) the cloud AI studies a large amount of data, learns patterns and predicts; (4) actuators act, or the user is informed.

| IoT alone | AIoT |
|---|---|
| Collects and sends data | Learns from the data and predicts |
| Follows fixed rules (above 30 °C, switch on the fan) | Learns the habits of the user and cools the room in time |
| People study the dashboard | AI studies the data and acts |
| Reactive | Predictive |

**Applications**

- **Smart home:** thermostats that learn the routine, cameras that know familiar faces
- **Industry:** predicts the failure of a machine from its vibration before it breaks down
- **Smart city:** traffic signals that change with the traffic, smart parking
- **Healthcare:** watches that detect an irregular heartbeat and alert a doctor
- **Agriculture:** soil sensors with AI that decide when to water

**Challenges:** security of the devices, privacy of the data, small computing power and battery, devices of different makers that do not work together, and cost.

# Module 5: Robotics, Drones and Applications of AI

## AI in Biology and Environment :: Explain the use of AI in biology and in environmental sciences. [7 marks]

**AI in biology:** living systems produce very large amounts of data (genes, proteins, images of cells). AI finds patterns in this data that people cannot find by hand.

- **Protein structure:** AlphaFold predicts the 3D shape of a protein from its sequence. This took months or years by laboratory methods.
- **Genomics:** AI compares DNA sequences to find the genes linked with a disease.
- **Drug discovery:** AI checks millions of molecules and selects a few for testing, which saves time and cost.
- **Cell and tissue images:** deep learning counts cells and detects cancer cells under a microscope.
- **Species identification:** apps recognise plants, birds and insects from a photo or a sound.

**AI in environmental sciences**

- **Climate and weather:** models trained on past data forecast rainfall, storms and heat waves.
- **Pollution:** sensors with AI predict the air quality and find the source of water pollution.
- **Forests:** satellite images are analysed to detect tree cutting and forest fires early.
- **Wildlife:** camera traps and sound recorders with AI count animals and warn against poaching.
- **Farming and water:** AI advises how much water and fertiliser is needed, which reduces waste.

| Field | Data used | Result |
|---|---|---|
| Biology | DNA, proteins, microscope images | Faster drugs, early diagnosis |
| Environment | Satellite images, sensor readings, weather records | Early warning, less waste, protection of nature |

**Limitations:** the result depends on the quality of the data, the predictions must be checked by experiment or field study, and training large models itself uses a lot of energy.

## No-Code AI :: What is no-code AI? Explain why it is used, and the steps to build a model with a no-code tool. [6 marks]

**No-code AI** means platforms on which a person can **build, train and use AI models without writing any program**. Everything is done on a graphical screen by uploading data, dragging blocks and clicking buttons. The platform prepares the data, selects the model and trains it automatically (AutoML).

**Examples:** Google Teachable Machine, Microsoft AI Builder, Google Vertex AI AutoML, and no-code chatbot builders.

**Why no-code AI is used**

- No programming knowledge is needed, so teachers, doctors, farmers and shop owners can use AI.
- A working model is ready in minutes or hours instead of months.
- It costs less, because a large team of experts is not needed.
- It is very good for learning, trying ideas and making prototypes.
- People who know the problem best can build the solution themselves.

@5 fig Building an AI model with a no-code tool

**Example:** to detect diseased tomato leaves with Teachable Machine: create two classes, upload 100 photos of healthy leaves and 100 of diseased leaves, click Train, test with new photos and export the model to a web page or phone.

**Limitations:** less control over the model, not suited to complex problems, dependence on one platform, and wrong results if the uploaded data is poor.

## Low-Code AI :: What is low-code AI? Differentiate between no-code AI, low-code AI and traditional AI development. [6 marks]

**Low-code AI** platforms give **visual tools together with the option to add a small amount of code**. Most of the work is done by drag and drop, and a few lines of code are written only for special needs. It suits analysts and developers who want speed as well as flexibility.

**Examples:** Azure Machine Learning designer, KNIME, RapidMiner, Dataiku and the Python library PyCaret, which trains and compares many models in a few lines.

**Comparison**

| Basis | No-code AI | Low-code AI | Traditional AI |
|---|---|---|---|
| Coding | None | A little | A lot (Python, TensorFlow, PyTorch) |
| Users | Students, business users | Analysts, developers | Data scientists, ML engineers |
| Development time | Minutes to days | Days to weeks | Weeks to months |
| Flexibility | Low, only what the platform offers | Medium | Full control |
| Cost | Low | Medium | High |
| Maintenance | Done by the platform | Shared | Done by the team |
| Best for | Simple classifiers, prototypes | Business dashboards, custom workflows | Large, complex or research systems |

**Merits of low-code AI:** faster development, less chance of coding error, easy to change, and a smaller team is enough.

**Limitations:** dependence on the platform (lock-in), limits when the problem is very special, and the user still needs a basic knowledge of data and models.

**Example:** a bank analyst builds a loan-risk model on a low-code platform by joining ready blocks (read data, clean, train, test) and writes a short script only for the bank's own scoring rule.

## AI in Scientific Research :: Explain how AI is used in scientific experimentation and multi-disciplinary research. [8 marks]

AI is changing the way research is done. It helps at every step of an experiment, from the idea to the report.

:::fig AI in the cycle of scientific research
type: steps
cols: 3
Study earlier work | AI reads and summarises thousands of papers | blue
Form a hypothesis | finds hidden links in data; suggests ideas | cream
Design the experiment | selects the most useful trials | green
Do the experiment | robots carry out trials day and night | pink
Analyse the data | finds patterns in large data | lav
Conclude and repeat | improves the next trial | grey
:::

1. **Literature study:** language models search and summarise a very large number of papers and show what is not yet known.
2. **Forming a hypothesis:** AI finds relations in data that suggest new ideas, such as a molecule that may act on a disease.
3. **Design of experiments:** instead of trying every combination, AI suggests the next most useful trial (active learning). This saves time and material.
4. **Self-driving laboratories:** robots mix, heat and measure, AI studies the result and decides the next experiment, with little human help.
5. **Simulation:** AI models replace slow computer simulations in weather, aircraft design and nuclear science.
6. **Data analysis:** AI handles the huge data from telescopes, particle colliders and DNA machines.

**Examples from different fields**

| Field | Use of AI |
|---|---|
| Biology | AlphaFold predicts protein structures |
| Chemistry and materials | Finding new battery materials and catalysts |
| Physics | Selecting rare events from collider data |
| Astronomy | Finding new planets from the light of stars |
| Medicine | Selecting patients and predicting results of trials |
| Social science | Analysing surveys and social media text |

**Benefits:** faster discovery, lower cost, fewer human errors, and teamwork between different subjects.

**Challenges:** poor data gives wrong conclusions, the reason behind a result may not be clear, results must be repeated and checked by scientists, and the cost of computing is high.

## AI in Disease Prevention and Healthcare :: Explain the role of AI in early detection and prevention of diseases, and in healthcare. [7 marks]

Many diseases such as cancer, diabetes and heart disease can be controlled if they are found early. AI studies medical images, test reports and data from wearable devices, and finds the early signs that a person may miss.

**AI in early detection and prevention**

- **Medical images:** deep learning finds small tumours in mammograms, pneumonia and TB in chest X-rays, and eye damage due to diabetes in retinal photos.
- **Risk prediction:** the model uses age, family history, blood tests and habits to tell who is likely to get a disease, so that treatment or change of habits can start early.
- **Wearable devices:** watches record heart rate, oxygen and sleep, and warn about an irregular heartbeat.
- **Genetic data:** AI finds changes in genes that increase the risk of some cancers.
- **Spread of diseases:** AI studies travel, weather and hospital data to warn about dengue, flu and similar outbreaks.

:::fig From health data to prevention
type: flow
Collect data | images, reports, wearables | blue
AI model | compares with patterns of past patients | cream
Risk score | low, medium or high risk | green
Doctor checks | confirms the result | pink
Prevention | medicine, diet, regular tests | lav
:::

**Other uses in healthcare:** drug discovery, robot-assisted surgery, treatment planned for each patient, chatbots for appointments, and management of hospital beds.

**Benefits:** early treatment saves lives and cost, screening reaches villages with few doctors, and the workload of doctors is reduced.

**Challenges:** privacy of patient data, wrong results (false alarms or missed cases), bias when some groups are missing from the data, and the need for a doctor's final decision.

## AI in Environmental Science :: Explain the applications of AI in environmental science: climate change, air and water quality, waste management and conservation of natural resources. [8 marks]

AI helps to **measure, predict and reduce** damage to the environment, using data from satellites, sensors, drones and weather stations.

**1. Climate change**

- Forecasts temperature, rainfall, cyclones and floods from past and live data, which gives early warning.
- Studies satellite images to measure the melting of ice, the rise of the sea and the loss of forests.
- Balances the supply and demand of solar and wind power in smart grids, which reduces the use of coal.

**2. Air and water quality**

- Low-cost sensors with AI predict the air quality index for the next few days and find the source of pollution, such as traffic, industry or crop burning.
- Sensors in rivers and pipes measure pH, turbidity and oxygen. AI detects sudden changes and warns before the water becomes unsafe.
- AI finds leaks in water pipelines from pressure readings.

**3. Waste management**

- Cameras and robots separate plastic, metal, paper and glass at the recycling plant.
- Smart bins tell when they are full, and AI plans the shortest route for the collection trucks.
- AI predicts the amount of waste of each area, which helps in planning.

**4. Conservation of natural resources**

- **Water:** soil sensors and weather forecasts decide when and how much to irrigate.
- **Forests:** satellites and drones detect tree cutting and fires early.
- **Wildlife:** camera traps with image recognition count animals and warn the forest staff about poachers.
- **Energy:** smart meters and AI reduce the waste of electricity in buildings.

| Area | Data | What AI does |
|---|---|---|
| Climate | Satellite and weather records | Forecast and early warning |
| Air and water | Sensor readings | Predict quality, find the source |
| Waste | Camera images, bin levels | Sort waste, plan routes |
| Resources | Soil, energy and forest data | Reduce use, detect damage |

**Challenges:** lack of sensors and data in many places, cost, the need to check the predictions, and the energy used by large AI models themselves.

## Robotics and AI Drones :: What is a robot? Explain how AI is used in robotics. Explain the working and applications of drones using AI. [8 marks]

A **robot** is a programmable machine that can **sense** its surroundings, **process** the information and **act** on the physical world. Its main parts are sensors, a controller, actuators (motors), an arm or gripper, a power supply and a moving system such as wheels.

**AI in robotics:** an ordinary robot repeats fixed movements. AI makes a robot able to see, decide and learn.

@5 fig The sense-think-act loop

- **Computer vision** recognises objects, people and defects.
- **Path planning** finds a route without collision.
- **Machine learning** improves the skill of the robot with experience.
- **Language processing** lets it understand spoken commands.

**Drones using AI:** a **drone (UAV)** is an aircraft without a pilot on board. Its main parts are the frame, motors and propellers, flight controller, GPS, battery and camera. With AI it can fly and take decisions by itself.

**Working of an AI drone**

@5 fig AI drone workflow

**Applications of AI drones**

- **Agriculture:** finds diseased parts of a crop and sprays only there.
- **Inspection:** finds cracks and faults in bridges, power lines and solar panels.
- **Disaster management:** searches for people with thermal cameras and drops medicines.
- **Delivery:** carries medicines and parcels to remote places.
- **Mapping and security:** surveys land, watches borders, crowds and wildlife.

**Challenges:** short battery life, weather, privacy, air safety and rules. In India the Drone Rules, 2021 apply.
