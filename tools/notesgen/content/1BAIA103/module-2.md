---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 2
title: Prompt Engineering
syllabus: Introduction to prompt engineering, the evolution of prompt engineering, types of prompts, how does prompt engineering work, comprehending prompt engineering's function in communication, advantages of prompt engineering, the future of LLM communication. Prompt engineering techniques for ChatGPT: instructions prompt technique, zero, one and few shot prompting, self-consistency prompt. Prompts for creative thinking: unlocking imagination and innovation. Prompts for effective writing: igniting the writing process with prompts. (Textbook 2: Vairamani and Nayyar, Prompt Engineering: Empowering Communication, CRC Press: Ch. 1, 3, 4, 5)
---

# 2.1 Introduction to Prompt Engineering

A **prompt** is the **input text (instruction, question or example) given to a generative AI model** such as ChatGPT, Gemini, Claude or Copilot to get a response. **Prompt engineering** is the skill of **designing and refining prompts** so that the model produces **accurate, relevant and useful** output.

**Large language models (LLMs)** are trained on huge amounts of text to **predict the next word (token)** in a sequence. Because they respond to exactly what is written, the same model can give a vague answer to a vague prompt and an excellent answer to a clear, well-structured one. Prompt engineering is therefore a way of **communicating effectively with AI**, much like giving clear instructions to a human assistant.

:::note Same question, two prompts
Weak prompt: "Tell me about photosynthesis."
Better prompt: "Explain photosynthesis to a first-year engineering student in 5 bullet points, using one everyday analogy, and end with the overall chemical equation."
The second prompt fixes the audience, length, format and content, so the answer is much more useful.
:::

# 2.2 The Evolution of Prompt Engineering

| Period | Stage | What "prompting" looked like |
|---|---|---|
| 1960s-1990s | Rule-based systems and early chatbots (ELIZA) | Fixed keywords and templates matched by hand-written rules |
| 2000s-2010s | Statistical NLP, search engines, voice assistants | Short keyword queries ("weather Bengaluru"), fixed commands |
| 2018-2019 | Pre-trained Transformers (BERT, GPT-2) | Models fine-tuned for each task; prompts were simple text continuations |
| 2020 | GPT-3 and **in-context learning** | Tasks specified inside the prompt with **instructions and examples** (zero/few-shot), no retraining |
| 2022 | Instruction-tuned chat models (**ChatGPT**) | Conversational prompts; models trained to follow instructions and to refuse harmful requests |
| 2023 onwards | Multimodal and agentic AI | Prompts combine text, images, files and tools; system prompts, reasoning prompts, AI agents that plan and act |

Prompting has moved from **rigid commands** to **natural-language conversation**, and prompt engineering has become a practical skill for students, writers, programmers, teachers and businesses.

# 2.3 Types of Prompts

| Type | Description | Example |
|---|---|---|
| **Instruction prompt** | Directly tells the model what to do | "Summarise this article in 100 words." |
| **Question prompt** | Asks a question | "What causes the seasons on Earth?" |
| **Completion prompt** | Gives the beginning of a text to continue | "Once upon a time in a small village in Karnataka..." |
| **Role (persona) prompt** | Assigns the model a role or perspective | "You are an experienced physics teacher. Explain..." |
| **Example-based prompt** (zero/one/few-shot) | Gives zero, one or a few examples of the desired input-output | See Section 2.6 |
| **Contextual prompt** | Supplies background information or documents to use | "Using the notes below, answer..." |
| **Step-by-step (chain-of-thought) prompt** | Asks the model to reason through intermediate steps | "Solve this step by step and show your working." |
| **Open-ended / creative prompt** | Invites ideas, stories, designs | "Suggest 10 unusual uses of a drone in farming." |
| **Constraint / format prompt** | Specifies length, style, format, language | "Answer in a table with 3 columns, in simple English." |
| **System prompt** | High-level instructions (often set by an app) that guide all replies | "You are a polite customer-support assistant for a bank." |

# 2.4 How Does Prompt Engineering Work?

1. The **prompt** is converted into **tokens** (pieces of words).
2. The LLM uses the tokens as **context** and predicts the most likely next tokens, one by one, to form the response. Instructions, examples and constraints in the prompt **steer** these predictions.
3. The **response** is checked by the user; the prompt is **refined** (clarified, given more context or examples, reformatted) and tried again.

:::fig The prompt engineering cycle
type: flow
Define the goal | what output do you need? | blue
Write the prompt | role, task, context, format, constraints | cream
Model responds | LLM predicts the text | green
Evaluate | correct? complete? right format? | pink
Refine | add details, examples, constraints | lav
:::

**Elements of an effective prompt:**

- **Role:** who the model should act as ("You are a career counsellor").
- **Task:** what exactly to do ("Create a 4-week study plan").
- **Context:** background details (subject, level, deadline, the text to work on).
- **Format:** how to present the output (bullets, table, code, word limit).
- **Constraints and tone:** language, style, things to include or avoid.
- **Examples:** sample inputs and outputs, when useful.

**Good practices:** be **specific and clear**; break complex tasks into steps; give context and examples; ask for a particular format; iterate; ask the model to state assumptions; and **always verify** facts, numbers and code, because LLMs can produce confident but wrong answers ("**hallucinations**"). Never paste passwords, personal data or confidential information into public AI tools.

# 2.5 Prompt Engineering in Communication; Advantages; Future

## 2.5.1 Role of prompt engineering in communication

A prompt is a **message** to an AI system, and the response is a message back, so prompt engineering applies the principles of good communication: **clarity, context, purpose, audience and feedback**. A well-designed prompt removes ambiguity, sets expectations, and builds a **dialogue** in which each response is refined through follow-up prompts. It helps people use AI to draft emails, explain concepts, translate, summarise and brainstorm, making communication faster and more accessible (for example, simplifying technical text for non-experts or translating into Kannada and Hindi).

## 2.5.2 Advantages of prompt engineering

- **Better accuracy and relevance** of AI outputs; fewer misunderstandings.
- **Saves time and effort:** good results in fewer attempts.
- **Customisation:** responses fitted to the user's level, style and purpose.
- **No programming or retraining needed:** new tasks are specified in plain language.
- **Consistency:** reusable prompt templates give uniform results across a team.
- **Safety and control:** constraints and instructions reduce harmful or off-topic responses.
- **Wide applications:** education, coding, content creation, customer support, research, data analysis.

## 2.5.3 The future of LLM communication

- **Multimodal interaction:** prompts mixing text, voice, images, video and documents.
- **AI agents:** models that plan multi-step tasks and use tools (search, code, calendars) from a single high-level request.
- **Personalisation and memory:** assistants that remember user preferences (with consent and privacy controls).
- **Automatic prompt optimisation:** systems that rewrite and improve prompts themselves; natural conversation may make elaborate prompt tricks less necessary, but **clear communication** will remain essential.
- **Regulation and responsible AI:** transparency, safety and copyright rules shaping how LLMs are used.

# 2.6 Prompt Engineering Techniques for ChatGPT

## 2.6.1 Instructions prompt technique

State **clear, explicit instructions** about the task, the format and any constraints. Put the instruction first and separate it from the input text (with quotes, headings or delimiters).

```
Instruction: Summarise the paragraph below for a 12-year-old in exactly 3 bullet points.
Use simple words and no technical terms.

Paragraph: """Solar panels convert sunlight into electricity using photovoltaic cells
made of silicon. When light strikes the cell, it knocks electrons loose, creating a
current that can power homes..."""
```

## 2.6.2 Zero-shot, one-shot and few-shot prompting

- **Zero-shot prompting:** the task is described **without any examples**; the model relies on what it learned in training. Works well for common, simple tasks.
- **One-shot prompting:** **one example** of the desired input-output is given before the actual input.
- **Few-shot prompting:** **two or more examples** are given. Useful when the task, format or labelling rule is unusual, because the model copies the pattern.

```
Zero-shot:
Classify the sentiment of this review as Positive, Negative or Neutral:
"The battery lasts two days, I love it."

One-shot:
Review: "Delivery was late and the box was damaged."  Sentiment: Negative
Review: "The battery lasts two days, I love it."      Sentiment:

Few-shot:
Review: "Delivery was late and the box was damaged."  Sentiment: Negative
Review: "It works as described."                       Sentiment: Neutral
Review: "Best purchase this year!"                     Sentiment: Positive
Review: "The battery lasts two days, I love it."       Sentiment:
```

| Technique | Examples given | Best for |
|---|---|---|
| Zero-shot | None | Simple, well-known tasks (summarise, translate, define) |
| One-shot | One | Showing a specific format or style |
| Few-shot | Several | Unusual tasks, custom labels, consistent structured outputs |

## 2.6.3 Self-consistency prompting

For reasoning problems (maths, logic, puzzles), a single answer may contain a mistake. **Self-consistency** asks the model to **generate several independent reasoning paths** (or the user runs the same step-by-step prompt several times) and then takes the **most frequent (majority) final answer**. Since correct reasoning tends to converge on the same answer while errors vary, this improves accuracy.

```
Solve the problem below in three different ways, showing each reasoning separately.
Then compare the three final answers and give the answer that appears most often.

Problem: A train travels 180 km in 3 hours and then 120 km in 1 hour.
What is its average speed for the whole journey?
```

(Correct reasoning: total distance 300 km ÷ total time 4 h = **75 km/h**. A common wrong path averages the two speeds, (60 + 120)/2 = 90 km/h. If two of three reasoning paths give 75, the majority vote rejects the mistaken 90.)

:::fig Self-consistency prompting
type: hub
lefttitle: One question
righttitle: Final answer
left: Prompt with step-by-step reasoning
center: Reasoning path 1 | answer A | cream
center: Reasoning path 2 | answer A | cream
center: Reasoning path 3 | answer B | pink
right: Majority vote: A
:::

## 2.6.4 Chain-of-thought, role and system prompts

**Chain-of-thought (CoT) prompting** asks the model to **show its reasoning step by step** before the final answer ("Let's think step by step"). Writing out intermediate steps improves accuracy on arithmetic, logic and multi-step problems, and lets the user **check** the reasoning. Self-consistency (Section 2.6.3) builds on CoT by sampling several reasoning chains.

```
Q: A shop sells pens at Rs 12 each and gives 1 free pen for every 5 bought.
How many pens do I get for Rs 120?
Think step by step, then give the final answer on the last line as "Answer: ...".
```

(Steps: Rs 120 ÷ 12 = 10 pens bought; 10 ÷ 5 = 2 free; total **12 pens**.)

**Role (persona) prompting** sets the expertise and tone: "You are a patient maths tutor for first-year students." **System prompts** (set by an application or at the start of a chat) define rules that apply to the whole conversation, such as the assistant's purpose, tone, language and what it must not do.

## 2.6.5 Prompts for programming (useful for CS students)

| Goal | Example prompt |
|---|---|
| Explain code | "Explain line by line what this Python function does, for a beginner: ..." |
| Generate code | "Write a Python function that checks whether a string is a palindrome, ignoring spaces and case. Include 3 test cases." |
| Debug | "This C program gives a segmentation fault when n = 0. Find the bug and explain the fix: ..." |
| Improve | "Suggest ways to make this loop more efficient and readable; keep the same output." |
| Learn a concept | "Explain recursion with a real-life analogy and a simple factorial example in C." |
| Convert | "Convert this C code to Python and keep the comments." |

Always **run and test** AI-generated code yourself: it may contain bugs, insecure practices or use functions that do not exist.

## 2.6.6 Weak versus strong prompts

| Weak prompt | Problem | Stronger prompt |
|---|---|---|
| "Write about AI." | Too broad; no audience or length | "Write a 300-word article for school students on how AI is used in agriculture in India, with 3 examples." |
| "Fix my code." | No code, no error, no goal | "Here is my Python code and the error message. Explain the cause and give the corrected code: ..." |
| "Make it better." | "Better" is undefined | "Make this email more polite and concise, under 120 words, keeping all dates." |
| "Give me notes on DBMS." | No scope or format | "Give exam-oriented notes on normalisation (1NF to BCNF) with one example table for each, as bullet points." |
| "Is this true?" | No context | "Is the statement 'Light travels faster in water than in air' correct? Explain briefly with the reason." |

**Useful prompt patterns:** "Explain like I am a beginner", "Compare X and Y in a table", "Give pros and cons", "Ask me clarifying questions before you answer", "Critique my answer and suggest improvements", "Summarise in N bullet points", "Answer in JSON with fields ...", "Give a step-by-step plan".

## 2.6.7 Prompt chaining and model settings

**Prompt chaining** splits a big task into a **sequence of smaller prompts**, where the output of one prompt becomes the input of the next. Example for a seminar report: (1) "List 6 subtopics on solar energy storage" → (2) "Write a 150-word section on subtopic 3" → (3) "Combine these sections, add an introduction and conclusion" → (4) "Check the report for repetition and suggest a title". Each step is easier to control and check than one huge prompt.

Many AI tools and APIs also expose **settings (parameters)** that change how the model generates text:

| Setting | What it controls | Typical use |
|---|---|---|
| **Temperature** | Randomness of word choice (low = focused and repeatable; high = varied and creative) | Low (0-0.3) for facts, code and maths; higher (0.7-1) for stories and brainstorming |
| **Top-p (nucleus sampling)** | Chooses only from the most likely words whose probabilities add up to p | Another way to limit randomness |
| **Maximum tokens** | Upper limit on the length of the reply | Keep answers short or allow long reports |
| **Stop sequences** | Text at which generation stops | End after one answer or one list |
| **System prompt** | Standing instructions for the whole conversation | Role, tone, rules, output format |
| **Context window** | How much text (prompt + reply) the model can consider at once, measured in tokens | Long documents may need to be split or summarised |

A **token** is a piece of text (a word or part of a word); in English, 100 tokens are roughly 75 words.

# 2.7 Prompts for Creative Thinking

**Introduction:** generative AI can act as a **brainstorming partner**, helping students and professionals overcome "blank page" moments, explore unusual ideas and look at problems from different angles. The human remains responsible for judging, combining and refining the ideas.

**Unlocking imagination and innovation: prompt patterns**

| Pattern | Example prompt |
|---|---|
| Brainstorming (quantity first) | "List 20 ideas for low-cost IoT projects for first-year students. Do not judge them yet." |
| Perspective-taking | "How would a farmer, a doctor and a teenager each use a smart water bottle?" |
| What-if / scenario | "What if every classroom had a robot teaching assistant? Describe benefits and risks." |
| Constraint-based creativity | "Design a mobile app for senior citizens with only three buttons." |
| SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse) | "Apply SCAMPER to improve a college canteen ordering system." |
| Analogies | "Explain how the internet works using a postal-service analogy." |
| Role-play | "Act as a startup investor and question my idea for a campus bicycle-sharing app." |
| Remixing | "Combine a fitness tracker and a language-learning app into one product idea." |

**Tips:** ask for many options, then ask the model to **rank or combine** them; request **unusual or opposite** ideas; iterate on the best idea ("make it cheaper", "make it work without internet").

**Five principles for fostering innovation with prompts:**

1. **Ask open questions.** "In how many ways can we ..." brings more ideas than a question with a yes or no answer.
2. **Remove the usual limits.** "What if cost, or gravity, were not a problem?" leads to ideas that a normal question hides.
3. **Combine different fields.** Join two areas that rarely meet, such as farming and video games.
4. **Change the point of view.** Ask as a child, a customer or a competitor.
5. **Build and refine.** Pick the best idea, ask for its weak points and improve it in the next prompt.

## 2.7.1 From an initial prompt to a refined prompt

The first prompt is a trial. Look at the answer, find what is missing (who, where, tone, length, format) and add it.

| Task | Initial prompt | Refined prompt |
|---|---|---|
| A dialogue between two people who have just met | "Write a dialogue between two people." | "Write a friendly dialogue of 10 lines between Riya, a first-year student from Hubballi, and Arjun, a senior, who meet for the first time in the college library. Riya is shy and Arjun is cheerful. They find that both love robotics. End with a plan to meet at the robotics club." |
| A creative mindset | "How can I be creative?" | "Act as a creativity coach. Give a first-year engineering student a 7-day plan with one 15-minute exercise for each day. Show it as a table with the columns day, exercise and skill." |
| A digital marketing post | "Write an ad for my shop." | "Write an Instagram caption under 40 words for a new juice shop near a college. Tone: fun. Mention the student discount and end with one clear call to action." |

The refined prompts are better because they fix the **role, characters, place, tone, length and format**. The model has less to guess.

# 2.8 Prompts for Effective Writing

**Introduction:** writing prompts help at every stage of the writing process: **planning, drafting, revising, editing and polishing**. AI can suggest structure, improve clarity and adjust tone, while the writer supplies the ideas, facts and personal voice. (Submitting AI-written work as one's own where it is not allowed is academic dishonesty; use AI as a helper, and check every fact.)

**Igniting the writing process with prompts:**

| Stage | Example prompt |
|---|---|
| Choosing a topic | "Suggest 5 essay topics on renewable energy suitable for a 1000-word college essay." |
| Outlining | "Create an outline with introduction, 3 main points and conclusion for an essay on e-waste in India." |
| Drafting | "Write an opening paragraph that starts with a surprising statistic, for the outline above." |
| Audience and tone | "Rewrite this paragraph for school students in a friendly tone." |
| Revising for clarity | "Point out unclear sentences in my paragraph and suggest simpler versions. Do not change the meaning." |
| Editing | "Correct grammar and spelling only; list each change you made." |
| Summarising | "Summarise my report in a 150-word abstract." |
| Formal writing | "Draft a polite email to my professor requesting an extension of two days for my lab report because I was ill." |

```
Role: You are a technical writing tutor.
Task: Improve the structure and clarity of my lab report introduction (below).
Format: First list 3 suggestions, then give the revised paragraph.
Constraints: Keep it under 150 words; keep all my data unchanged.
Text: """..."""
```

# 2.9 Limitations and Responsible Use

- **Hallucinations:** LLMs may invent facts, references or numbers that sound correct: always verify important information from reliable sources.
- **Bias:** outputs can reflect biases present in training data.
- **Knowledge cut-off:** models may not know recent events unless connected to search.
- **Privacy:** do not share personal, financial, medical or confidential data in prompts.
- **Academic integrity:** follow institutional rules; acknowledge AI assistance where required.
- **Over-reliance:** use AI to support thinking, not replace learning.

## 2.9.1 Prompts for studying (use AI as a tutor, not a shortcut)

| Purpose | Example prompt |
|---|---|
| Understand a concept | "Explain Kirchhoff's laws with a simple circuit example, then ask me 3 questions to check my understanding." |
| Make flashcards | "Create 10 question-answer flashcards on Module 1 of Engineering Chemistry from these notes: ..." |
| Practise MCQs | "Give me 5 multiple-choice questions on BFS and DFS with answers and explanations at the end." |
| Find mistakes | "Here is my answer to this exam question. Point out errors and missing points: ..." |
| Plan revision | "Make a 7-day revision timetable for 5 subjects, 3 hours a day, with more time for Mathematics." |
| Simplify | "Explain this paragraph from my textbook in simpler words, keeping the technical terms: ..." |

## 2.9.2 Checklist for evaluating an AI response

- **Correctness:** are facts, numbers, formulas and code right? Cross-check with textbooks or reliable sites.
- **Relevance:** does it answer the actual question asked?
- **Completeness:** are important points missing? Ask follow-up prompts.
- **Clarity and format:** is it in the requested length, format and level?
- **Bias and tone:** is it fair, neutral and appropriate?
- **Sources:** if references are given, do they really exist?

## 2.9.3 Practice exercises

:::panel
1. Rewrite the prompt "Tell me about climate change" so that it specifies audience, length, format and focus.
2. Write a few-shot prompt that classifies customer messages into "Complaint", "Query" or "Praise" (give 3 examples).
3. Write a chain-of-thought prompt for: "If 3 workers build a wall in 12 days, how many days will 4 workers take?" Expected answer: 9 days.
4. Create a role prompt for a chatbot that helps first-year students plan their study timetable.
5. Use creative prompts (SCAMPER) to generate improvement ideas for your college library.
6. Use writing prompts to plan, draft and revise a 200-word paragraph on "Why engineers should learn AI".
:::

# Quick Revision

:::panel
- Prompt = input to a generative AI model; prompt engineering = designing and refining prompts for accurate, useful output. LLMs predict the next token from the prompt context.
- Evolution: rule-based keywords → search queries → pre-trained Transformers → GPT-3 in-context learning (2020) → ChatGPT (2022) → multimodal, agentic AI.
- Types: instruction, question, completion, role, example-based, contextual, step-by-step, creative, format, system prompts.
- Effective prompt elements: role, task, context, format, constraints/tone, examples; iterate; verify (hallucinations).
- Advantages: accuracy, time saving, customisation, no retraining, consistency, safety, wide use. Future: multimodal, agents, personalisation, automatic prompt optimisation, regulation.
- Instructions prompt: explicit instructions, delimiters for input text.
- Zero-shot (no examples), one-shot (one), few-shot (several) prompting.
- Self-consistency: several reasoning paths, majority answer.
- Creative prompts: brainstorming, perspectives, what-if, constraints, SCAMPER, analogies, role-play, remixing.
- Writing prompts: topic, outline, draft, tone, revise, edit, summarise, formal emails; use responsibly.
:::

# 2.10 Important Exam Questions

:::panel
1. What is prompt engineering? Why is it important when using large language models?
2. Explain the evolution of prompt engineering.
3. Explain different types of prompts with examples.
4. How does prompt engineering work? Explain the elements of an effective prompt.
5. Explain the role of prompt engineering in communication and its advantages.
6. Discuss the future of LLM communication.
7. Explain the instructions prompt technique with an example.
8. Explain zero-shot, one-shot and few-shot prompting with examples.
9. What is self-consistency prompting? How does it improve reasoning accuracy?
10. How can prompts be used for creative thinking and innovation? Give examples.
11. Explain how prompts help at each stage of the writing process.
12. Explain five principles for fostering innovation with prompts.
13. Write an initial and a refined prompt for a dialogue between two people who meet for the first time. Explain why the refined prompt is better.
:::
