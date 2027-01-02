---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 1
title: Finite Automata
syllabus: Introduction to finite automata, structural representations, automata and complexity; the central concepts of automata theory; deterministic finite automata; nondeterministic finite automata; an application: text search; finite automata with epsilon-transitions.  
---

# 1.1 Introduction to Finite Automata

**Automata theory** is the study of abstract computing machines. It asks two questions: **what can a computer do at all**, and **what can it do with a given amount of memory and time?** The simplest of these machines is the **finite automaton**: a machine with a fixed, finite memory.

**Where finite automata are used:**

- software for designing and checking **digital circuits**
- the **lexical analyser** of a compiler, which splits the program text into identifiers, keywords and numbers
- software that **searches** large texts for words or patterns
- checking of systems with a finite number of states, for example **communication protocols**

**The idea.** A system is always in one of a finite number of **states**. A state remembers the important part of the history. An **input** moves the system from one state to the next.

:::fig A finite automaton for a push-button switch
type: draw
size: 460 67
circle 130 33.6 17 thin fill=grey
text 130 31 "off" center bold size=8.4
circle 320 33.6 17 thin fill=cream
text 320 31 "on" center bold size=8.4
pline 149.0 38.6 153.8 39.7 158.5 40.7 163.2 41.7 168.0 42.6 172.8 43.4 177.5 44.1 182.2 44.8 187.0 45.4 191.8 45.9 196.5 46.3 201.2 46.7 206.0 47 210.8 47.3 215.5 47.5 220.2 47.6 225.0 47.6 229.8 47.6 234.5 47.5 239.2 47.3 244.0 47 248.8 46.7 253.5 46.3 258.2 45.9 263.0 45.4 267.8 44.8 272.5 44.1 277.2 43.4 282.0 42.6 286.8 41.7 291.5 40.7 296.2 39.7 navy
arrow 286.8 41.7 301 38.6 navy
pline 301.0 28.6 296.2 27.5 291.5 26.5 286.7 25.5 282.0 24.6 277.3 23.8 272.5 23.1 267.8 22.4 263.0 21.8 258.2 21.3 253.5 20.9 248.8 20.5 244.0 20.2 239.2 19.9 234.5 19.7 229.8 19.6 225.0 19.6 220.2 19.6 215.5 19.7 210.8 19.9 206.0 20.2 201.2 20.5 196.5 20.9 191.8 21.3 187.0 21.8 182.2 22.4 177.5 23.1 172.8 23.8 168.0 24.6 163.2 25.5 158.5 26.5 153.8 27.5 navy
arrow 163.2 25.5 149 28.6 navy
text 225 55 "push" center size=7.6
text 225 7 "push" center size=7.6
arrow 92 33.6 112 33.6 navy
text 98 38 "start" center italic size=6.6
:::

**Example: a push-button switch.** The switch remembers whether it is on or off. The button is always the same, but its effect depends on the state. One state is the **start state**. Some states are **final** or **accepting** states, drawn with a double circle: they say "the input so far is good".

:::fig An automaton that recognises the keyword int
type: draw
size: 460 41
arrow 84 21 155.4 21 navy
text 120 23.9 "i" center size=7.2
arrow 184 21 255.4 21 navy
text 220 23.9 "n" center size=7.2
arrow 284 21 355.4 21 navy
text 320 23.9 "t" center size=7.2
circle 70 21 14 thin fill=blue
text 70 18.2 "-" center bold size=8
circle 170 21 14 thin fill=blue
text 170 18.2 "i" center bold size=8
circle 270 21 14 thin fill=blue
text 270 18.2 "in" center bold size=8
circle 370 21 14 thin fill=green
circle 370 21 11.6 thin
text 370 18.2 "int" center bold size=6.8
arrow 40 21 55.4 21 navy
text 47 24.4 "start" center italic size=6.6
:::

**Example: a part of a lexical analyser.** The automaton above recognises the keyword **int**. Every state remembers how much of the word has been seen.

## 1.1.1 Structural representations

Two other notations describe the same kinds of languages in a different way:

- **Grammars** describe data with a **recursive structure**. Rule: E → E + E says that an expression can be two expressions joined by a plus sign. A parser works with such rules.
- **Regular expressions** describe the structure of text strings. Example: `[A-Z][a-z]*[ ][A-Z][A-Z]` describes a word with a capital letter, a space and two capital letters, for example "Mysuru KA".

## 1.1.2 Automata and complexity

Automata are also the basis for the study of the **limits of computation**:

1. **Decidability:** what can a computer do at all? The problems that a computer can solve are called **decidable**.
2. **Intractability:** what can a computer do **efficiently**? The problems that can be solved in a time which grows only slowly (as a polynomial) with the size of the input are called **tractable**. The others are intractable.

# 1.2 The Central Concepts of Automata Theory

| Concept | Meaning | Example |
|---|---|---|
| **Alphabet** Σ | A finite, non-empty set of symbols | Σ = {0, 1}; Σ = {a, b, …, z} |
| **String** (word) | A finite sequence of symbols of Σ | 01101 over {0, 1} |
| **Empty string** ε | The string with no symbols | \|ε\| = 0 |
| **Length** \|w\| | The number of positions in w | \|01101\| = 5 |
| **Power** Σ^{k} | The set of all strings of length k | Σ^{2} = {00, 01, 10, 11} |
| **Σ^{*}** | All strings over Σ, with ε | {ε, 0, 1, 00, 01, …} |
| **Σ^{+}** | All strings over Σ without ε | Σ^{*} = Σ^{+} ∪ {ε} |
| **Concatenation** xy | x followed by y | x = 01, y = 110: xy = 01110, yx = 11001 |
| **Language** L | Any set of strings, L ⊆ Σ^{*} | {ε, 01, 0011, 000111, …} |

**Points to remember:**

- Σ^{0} = {ε} for every alphabet. Σ^{1} = {0, 1} is a set of **strings**, Σ = {0, 1} is a set of **symbols**.
- If Σ has m symbols, then Σ^{k} has m^{k} strings.
- εw = wε = w. The empty string is the **identity** of concatenation.
- **∅** is the language with **no** string. **{ε}** is a language with **one** string. They are different.
- A language may have infinitely many strings, but its alphabet is finite.

**Set notation for languages:** {w | something about w}, for example

- {w | w has an equal number of 0s and 1s}
- {0^{n}1^{n} | n ≥ 1} = {01, 0011, 000111, …}
- {0^{i}1^{j} | 0 ≤ i ≤ j}

**Problem.** In automata theory a **problem** is the question whether a given string is a member of a certain language: given w in Σ^{*}, decide whether **w ∈ L**. Every yes/no question can be written in this form. Example: "is this number prime?" becomes "is the binary string w in L_{p}, the set of all binary strings whose value is a prime?"

:::note Example 1 (Alphabets, strings and powers)
**Question.** Let Σ = {a, b, c}. (a) How many strings are in Σ^{3}? (b) How many strings of length at most 3 are there? (c) If x = ab and y = ca, write xy, yx, x^{2} and xε. (d) Is {a, ab, ε} a language over Σ? (e) Is ∅ a language?

**Solution.** (a) 3^{3} = **27**. (b) 1 + 3 + 9 + 27 = **40**, with ε. (c) xy = abca, yx = caab, x^{2} = abab, xε = ab. (d) Yes, it is a finite set of strings over Σ. (e) Yes, it is a language over every alphabet, the one without any string.
:::

# 1.3 Deterministic Finite Automata

**Deterministic** means: on each input there is **one and only one** state to which the automaton can go.

**Definition.** A deterministic finite automaton (DFA) is a five-tuple **A = (Q, Σ, δ, q_{0}, F)** where

1. **Q** is a finite set of **states**,
2. **Σ** is a finite set of **input symbols**,
3. **δ** is the **transition function**: it takes a state and an input symbol and gives a state, δ: Q × Σ → Q,
4. **q_{0}** is the **start state**, q_{0} ∈ Q,
5. **F** is the set of **final** or **accepting** states, F ⊆ Q.

**How a DFA processes a string a_{1}a_{2}…a_{n}.** It starts in q_{0}. It finds q_{1} = δ(q_{0}, a_{1}), then q_{2} = δ(q_{1}, a_{2}), and so on. If the last state q_{n} is in F, the string is **accepted**, otherwise it is **rejected**.

## 1.3.1 Notations for DFA's

- **Transition diagram:** a graph. Every state is a node, an arc from q to p with label a stands for δ(q, a) = p. An arrow marks the start state, double circles mark the final states.
- **Transition table:** rows are states, columns are input symbols. The start state has an arrow →, the final states a star \*.

:::note Example 2 (Strings that contain 01)
**Question.** Design a DFA that accepts all strings over {0, 1} that contain the substring 01. Give the diagram, the table and the five-tuple.

**Solution.** The automaton has to remember one of three things:

- **A:** no 01 yet, and the last symbol was not 0 (or nothing was read)
- **B:** no 01 yet, and the last symbol was 0
- **C:** 01 was seen. Then everything is accepted.

| δ | 0 | 1 |
|---|---|---|
| → A | B | A |
| B | B | C |
| \* C | C | C |

A = ({A, B, C}, {0, 1}, δ, A, {C}) with the δ of the table. The diagram is drawn below.
:::

:::fig DFA for strings that contain 01
type: draw
size: 460 56.4
pline 103.9 27.6 105.0 28.4 105.9 29.3 106.6 30.4 107.1 31.6 107.4 32.8 107.5 34.1 107.4 35.4 107.0 36.7 106.5 37.8 105.7 38.9 104.8 39.8 103.7 40.5 102.5 41.1 101.3 41.4 100.0 41.5 98.7 41.4 97.5 41.1 96.3 40.5 95.2 39.8 94.3 38.9 93.5 37.8 93.0 36.7 92.6 35.4 92.5 34.1 92.6 32.8 92.9 31.6 93.4 30.4 94.1 29.3 95.0 28.4 navy
arrow 94.1 29.3 96.1 27.6 navy
text 100 44.4 "1" center size=7.2
arrow 111 18 208.4 18 navy
text 160 20.9 "0" center size=7.2
pline 223.9 27.6 225.0 28.4 225.9 29.3 226.6 30.4 227.1 31.6 227.4 32.8 227.5 34.1 227.4 35.4 227.0 36.7 226.5 37.8 225.7 38.9 224.8 39.8 223.7 40.5 222.5 41.1 221.3 41.4 220.0 41.5 218.7 41.4 217.5 41.1 216.3 40.5 215.2 39.8 214.3 38.9 213.5 37.8 213.0 36.7 212.6 35.4 212.5 34.1 212.6 32.8 212.9 31.6 213.4 30.4 214.1 29.3 215.0 28.4 navy
arrow 214.1 29.3 216.1 27.6 navy
text 220 44.4 "0" center size=7.2
arrow 231 18 328.4 18 navy
text 280 20.9 "1" center size=7.2
pline 343.9 27.6 345.0 28.4 345.9 29.3 346.6 30.4 347.1 31.6 347.4 32.8 347.5 34.1 347.4 35.4 347.0 36.7 346.5 37.8 345.7 38.9 344.8 39.8 343.7 40.5 342.5 41.1 341.3 41.4 340.0 41.5 338.7 41.4 337.5 41.1 336.3 40.5 335.2 39.8 334.3 38.9 333.5 37.8 333.0 36.7 332.6 35.4 332.5 34.1 332.6 32.8 332.9 31.6 333.4 30.4 334.1 29.3 335.0 28.4 navy
arrow 334.1 29.3 336.1 27.6 navy
text 340 44.4 "0, 1" center size=7.2
circle 100 18 11 thin fill=blue
text 100 15.2 "A" center bold size=7.4
circle 220 18 11 thin fill=blue
text 220 15.2 "B" center bold size=7.4
circle 340 18 11 thin fill=green
circle 340 18 8.6 thin
text 340 15.2 "C" center bold size=7.4
arrow 73 18 88.4 18 navy
text 80 21.4 "start" center italic size=6.6
:::

## 1.3.2 Extending the transition function to strings

δ works with one symbol. The **extended transition function** tells where we get from a state with a whole **string**. We write it **δ^{*}** (the textbook writes a hat over δ).

**Basis:** δ^{*}(q, ε) = q.

**Induction:** let w = xa, where a is the last symbol. Then **δ^{*}(q, w) = δ(δ^{*}(q, x), a)**.

**The language of a DFA:** **L(A) = {w | δ^{*}(q_{0}, w) is in F}**. If L = L(A) for some DFA A, then L is a **regular language**.

:::note Example 3 (Even number of 0s and even number of 1s)
**Question.** Design a DFA for L = {w | w has an even number of 0s and an even number of 1s}. Show the working on 110101.

**Solution.** Four combinations of even and odd have to be remembered, so there are four states. 0 changes the first property, 1 changes the second one.

| δ | 0 | 1 |
|---|---|---|
| → \* q_{0} | q_{2} | q_{1} |
| q_{1} | q_{3} | q_{0} |
| q_{2} | q_{0} | q_{3} |
| q_{3} | q_{1} | q_{2} |

**Extended transition function for w = 110101:**

- δ^{*}(q_{0}, ε) = q_{0}
- δ^{*}(q_{0}, 1) = δ(q_{0}, 1) = q_{1}
- δ^{*}(q_{0}, 11) = δ(q_{1}, 1) = q_{0}
- δ^{*}(q_{0}, 110) = δ(q_{0}, 0) = q_{2}
- δ^{*}(q_{0}, 1101) = δ(q_{2}, 1) = q_{3}
- δ^{*}(q_{0}, 11010) = δ(q_{3}, 0) = q_{1}
- δ^{*}(q_{0}, 110101) = δ(q_{1}, 1) = **q_{0}**, which is in F: **accepted**.
:::

:::fig DFA for an even number of 0s and an even number of 1s
type: draw
size: 460 119
pline 154.1 84.8 154.6 83 155.1 81.2 155.6 79.4 156.0 77.6 156.4 75.8 156.7 74 157.0 72.2 157.3 70.4 157.5 68.6 157.7 66.8 157.8 65 157.9 63.2 158.0 61.4 158.0 59.6 158.0 57.8 157.9 56 157.8 54.2 157.7 52.4 157.5 50.6 157.3 48.8 157.0 47 156.7 45.2 156.4 43.4 156.0 41.6 155.6 39.8 155.1 38 navy
arrow 156 41.6 154.6 36.2 navy
text 165.4 57 "0" center size=7.2
pline 164.0 98.5 167.5 99.1 171.0 99.7 174.5 100.2 178.0 100.7 181.5 101.2 185.0 101.6 188.5 102 192.0 102.3 195.5 102.6 199.0 102.9 202.5 103.1 206.0 103.3 209.5 103.4 213.0 103.5 216.5 103.6 220.0 103.6 223.5 103.6 227.0 103.5 230.5 103.4 234.0 103.3 237.5 103.1 241.0 102.9 244.5 102.6 248.0 102.3 251.5 102 255.0 101.6 258.5 101.2 262.0 100.7 265.5 100.2 269.0 99.7 272.5 99.1 navy
arrow 265.5 100.2 276 98.5 navy
text 220 106.5 "1" center size=7.2
pline 294.1 84.8 294.6 83 295.1 81.2 295.6 79.4 296.0 77.6 296.4 75.8 296.7 74 297.0 72.2 297.3 70.4 297.5 68.6 297.7 66.8 297.8 65 297.9 63.2 298.0 61.4 298.0 59.6 298.0 57.8 297.9 56 297.8 54.2 297.7 52.4 297.5 50.6 297.3 48.8 297.0 47 296.7 45.2 296.4 43.4 296.0 41.6 295.6 39.8 295.1 38 navy
arrow 296 41.6 294.6 36.2 navy
text 305.4 57 "0" center size=7.2
pline 276.0 92.7 272.5 92.1 269.0 91.5 265.5 91 262.0 90.5 258.5 90 255.0 89.6 251.5 89.2 248.0 88.9 244.5 88.6 241.0 88.3 237.5 88.1 234.0 87.9 230.5 87.8 227.0 87.7 223.5 87.6 220.0 87.6 216.5 87.6 213.0 87.7 209.5 87.8 206.0 87.9 202.5 88.1 199.0 88.3 195.5 88.6 192.0 88.9 188.5 89.2 185.0 89.6 181.5 90 178.0 90.5 174.5 91 171.0 91.5 167.5 92.1 navy
arrow 174.5 91 164 92.7 navy
text 220 79.5 "1" center size=7.2
pline 145.9 34.4 145.4 36.2 144.9 38 144.4 39.8 144.0 41.6 143.6 43.4 143.3 45.2 143.0 47 142.7 48.8 142.5 50.6 142.3 52.4 142.2 54.2 142.1 56 142.0 57.8 142.0 59.6 142.0 61.4 142.1 63.2 142.2 65 142.3 66.8 142.5 68.6 142.7 70.4 143.0 72.2 143.3 74 143.6 75.8 144.0 77.6 144.4 79.4 144.9 81.2 navy
arrow 144 77.6 145.4 83 navy
text 134.6 57 "0" center size=7.2
pline 164.0 26.5 167.5 27.1 171.0 27.7 174.5 28.2 178.0 28.7 181.5 29.2 185.0 29.6 188.5 30 192.0 30.3 195.5 30.6 199.0 30.9 202.5 31.1 206.0 31.3 209.5 31.4 213.0 31.5 216.5 31.6 220.0 31.6 223.5 31.6 227.0 31.5 230.5 31.4 234.0 31.3 237.5 31.1 241.0 30.9 244.5 30.6 248.0 30.3 251.5 30 255.0 29.6 258.5 29.2 262.0 28.7 265.5 28.2 269.0 27.7 272.5 27.1 navy
arrow 265.5 28.2 276 26.5 navy
text 220 34.5 "1" center size=7.2
pline 285.9 34.4 285.4 36.2 284.9 38 284.4 39.8 284.0 41.6 283.6 43.4 283.3 45.2 283.0 47 282.7 48.8 282.5 50.6 282.3 52.4 282.2 54.2 282.1 56 282.0 57.8 282.0 59.6 282.0 61.4 282.1 63.2 282.2 65 282.3 66.8 282.5 68.6 282.7 70.4 283.0 72.2 283.3 74 283.6 75.8 284.0 77.6 284.4 79.4 284.9 81.2 navy
arrow 284 77.6 285.4 83 navy
text 274.6 57 "0" center size=7.2
pline 276.0 20.7 272.5 20.1 269.0 19.5 265.5 19 262.0 18.5 258.5 18 255.0 17.6 251.5 17.2 248.0 16.9 244.5 16.6 241.0 16.3 237.5 16.1 234.0 15.9 230.5 15.8 227.0 15.7 223.5 15.6 220.0 15.6 216.5 15.6 213.0 15.7 209.5 15.8 206.0 15.9 202.5 16.1 199.0 16.3 195.5 16.6 192.0 16.9 188.5 17.2 185.0 17.6 181.5 18 178.0 18.5 174.5 19 171.0 19.5 167.5 20.1 navy
arrow 174.5 19 164 20.7 navy
text 220 7.5 "1" center size=7.2
circle 150 95.6 11 thin fill=green
circle 150 95.6 8.6 thin
text 150 92.8 "q_{0}" center bold size=7.4
circle 290 95.6 11 thin fill=blue
text 290 92.8 "q_{1}" center bold size=7.4
circle 150 23.6 11 thin fill=blue
text 150 20.8 "q_{2}" center bold size=7.4
circle 290 23.6 11 thin fill=blue
text 290 20.8 "q_{3}" center bold size=7.4
arrow 123 95.6 138.4 95.6 navy
text 130 99 "start" center italic size=6.6
text 84 107 "0s even, 1s even" center italic size=6.6
text 360 107 "0s even, 1s odd" center italic size=6.6
text 84 7 "0s odd, 1s even" center italic size=6.6
text 360 7 "0s odd, 1s odd" center italic size=6.6
:::

## 1.3.3 More designs

**How to design a DFA:** (1) write down what the machine must **remember**; each possibility becomes a state. (2) Find the start state: what is true for ε? (3) For every state and every symbol ask what is remembered now. (4) Mark the final states. (5) Test short strings, also ε.

:::note Example 4 (Strings that end with abb)
**Question.** Design a DFA over {a, b} for all strings that end with abb.

**Solution.** The state remembers the longest part of abb that the input ends with: q_{0}: nothing, q_{1}: a, q_{2}: ab, q_{3}: abb.

| δ | a | b |
|---|---|---|
| → q_{0} | q_{1} | q_{0} |
| q_{1} | q_{1} | q_{2} |
| q_{2} | q_{1} | q_{3} |
| \* q_{3} | q_{1} | q_{0} |

**Check the back arcs.** In q_{2} (…ab) the symbol a gives …aba, which ends with a: go to q_{1}. In q_{3} (…abb) the symbol b gives …abbb, which has no useful end: go to q_{0}.
:::

:::fig DFA for strings that end with abb
type: draw
size: 460 81
pline 73.9 48.7 75.0 49.5 75.9 50.4 76.6 51.5 77.1 52.7 77.4 53.9 77.5 55.2 77.4 56.5 77.0 57.8 76.5 58.9 75.7 60 74.8 60.9 73.7 61.6 72.5 62.2 71.3 62.5 70.0 62.6 68.7 62.5 67.5 62.2 66.3 61.6 65.2 60.9 64.3 60 63.5 58.9 63.0 57.8 62.6 56.5 62.5 55.2 62.6 53.9 62.9 52.7 63.4 51.5 64.1 50.4 65.0 49.5 navy
arrow 64.1 50.4 66.1 48.7 navy
text 70 65.5 "b" center size=7.2
arrow 81 39.1 158.4 39.1 navy
text 120 42 "a" center size=7.2
pline 173.9 48.7 175.0 49.5 175.9 50.4 176.6 51.5 177.1 52.7 177.4 53.9 177.5 55.2 177.4 56.5 177.0 57.8 176.5 58.9 175.7 60 174.8 60.9 173.7 61.6 172.5 62.2 171.3 62.5 170.0 62.6 168.7 62.5 167.5 62.2 166.3 61.6 165.2 60.9 164.3 60 163.5 58.9 163.0 57.8 162.6 56.5 162.5 55.2 162.6 53.9 162.9 52.7 163.4 51.5 164.1 50.4 165.0 49.5 navy
arrow 164.1 50.4 166.1 48.7 navy
text 170 65.5 "a" center size=7.2
pline 182.5 42.6 185.0 43.2 187.5 43.7 190.0 44.2 192.5 44.7 195.0 45.1 197.5 45.5 200.0 45.8 202.5 46.1 205.0 46.4 207.5 46.6 210.0 46.8 212.5 46.9 215.0 47 217.5 47.1 220.0 47.1 222.5 47.1 225.0 47 227.5 46.9 230.0 46.8 232.5 46.6 235.0 46.4 237.5 46.1 240.0 45.8 242.5 45.5 245.0 45.1 247.5 44.7 250.0 44.2 252.5 43.7 255.0 43.2 navy
arrow 250 44.2 257.5 42.6 navy
text 220 50 "b" center size=7.2
pline 257.5 35.6 255.0 35 252.5 34.5 250.0 34 247.5 33.5 245.0 33.1 242.5 32.7 240.0 32.4 237.5 32.1 235.0 31.8 232.5 31.6 230.0 31.4 227.5 31.3 225.0 31.2 222.5 31.1 220.0 31.1 217.5 31.1 215.0 31.2 212.5 31.3 210.0 31.4 207.5 31.6 205.0 31.8 202.5 32.1 200.0 32.4 197.5 32.7 195.0 33.1 192.5 33.5 190.0 34 187.5 34.5 185.0 35 navy
arrow 190 34 182.5 35.6 navy
text 220 23 "a" center size=7.2
arrow 281 39.1 358.4 39.1 navy
text 320 42 "b" center size=7.2
pline 360.0 44.2 355.0 46.6 350.0 48.8 345.0 50.9 340.0 52.9 335.0 54.7 330.0 56.4 325.0 57.9 320.0 59.3 315.0 60.6 310.0 61.8 305.0 62.8 300.0 63.7 295.0 64.4 290.0 65 285.0 65.5 280.0 65.8 275.0 66 270.0 66.1 265.0 66 260.0 65.8 255.0 65.5 250.0 65 245.0 64.4 240.0 63.7 235.0 62.8 230.0 61.8 225.0 60.6 220.0 59.3 215.0 57.9 210.0 56.4 205.0 54.7 200.0 52.9 195.0 50.9 190.0 48.8 navy
arrow 200 52.9 185 46.6 navy
text 270 69 "a" center size=7.2
pline 355.0 34.5 347.5 32.4 340.0 30.5 332.5 28.6 325.0 26.9 317.5 25.2 310.0 23.7 302.5 22.4 295.0 21.1 287.5 20 280.0 18.9 272.5 18 265.0 17.3 257.5 16.6 250.0 16.1 242.5 15.6 235.0 15.3 227.5 15.2 220.0 15.1 212.5 15.2 205.0 15.3 197.5 15.6 190.0 16.1 182.5 16.6 175.0 17.3 167.5 18 160.0 18.9 152.5 20 145.0 21.1 137.5 22.4 130.0 23.7 122.5 25.2 115.0 26.9 107.5 28.6 100.0 30.5 92.5 32.4 navy
arrow 107.5 28.6 85 34.5 navy
text 220 7 "b" center size=7.2
circle 70 39.1 11 thin fill=blue
text 70 36.3 "q_{0}" center bold size=7.4
circle 170 39.1 11 thin fill=blue
text 170 36.3 "q_{1}" center bold size=7.4
circle 270 39.1 11 thin fill=blue
text 270 36.3 "q_{2}" center bold size=7.4
circle 370 39.1 11 thin fill=green
circle 370 39.1 8.6 thin
text 370 36.3 "q_{3}" center bold size=7.4
arrow 43 39.1 58.4 39.1 navy
text 50 42.5 "start" center italic size=6.6
:::

:::note Example 5 (Binary numbers divisible by 3)
**Question.** Design a DFA that accepts binary numbers divisible by 3.

**Solution.** If the number read so far is n, then reading 0 gives 2n and reading 1 gives 2n + 1. It is enough to remember the **remainder** r = n mod 3:

- reading 0: new remainder = 2r mod 3
- reading 1: new remainder = (2r + 1) mod 3

| δ | 0 | 1 |
|---|---|---|
| → \* q_{0} | q_{0} | q_{1} |
| q_{1} | q_{2} | q_{0} |
| q_{2} | q_{1} | q_{2} |

**Test:** 1100 (= 12): q_{0} → q_{1} → q_{0} → q_{0} → q_{0}: accepted. 1011 (= 11): q_{0} → q_{1} → q_{2} → q_{2} → q_{2}: rejected, and 11 mod 3 = 2. (ε counts as 0 here. If it must be rejected, add a new start state that is not final and has the same arcs as q_{0}.)
:::

:::fig DFA for binary numbers divisible by 3 (state = remainder)
type: draw
size: 460 61.5
pline 103.9 32.7 105.0 33.5 105.9 34.4 106.6 35.5 107.1 36.7 107.4 37.9 107.5 39.2 107.4 40.5 107.0 41.8 106.5 42.9 105.7 44 104.8 44.9 103.7 45.6 102.5 46.2 101.3 46.5 100.0 46.6 98.7 46.5 97.5 46.2 96.3 45.6 95.2 44.9 94.3 44 93.5 42.9 93.0 41.8 92.6 40.5 92.5 39.2 92.6 37.9 92.9 36.7 93.4 35.5 94.1 34.4 95.0 33.5 navy
arrow 94.1 34.4 96.1 32.7 navy
text 100 49.5 "0" center size=7.2
pline 112.0 26 115.0 26.6 118.0 27.2 121.0 27.7 124.0 28.2 127.0 28.7 130.0 29.1 133.0 29.5 136.0 29.8 139.0 30.1 142.0 30.4 145.0 30.6 148.0 30.8 151.0 30.9 154.0 31 157.0 31.1 160.0 31.1 163.0 31.1 166.0 31 169.0 30.9 172.0 30.8 175.0 30.6 178.0 30.4 181.0 30.1 184.0 29.8 187.0 29.5 190.0 29.1 193.0 28.7 196.0 28.2 199.0 27.7 202.0 27.2 205.0 26.6 navy
arrow 199 27.7 208 26 navy
text 160 34 "1" center size=7.2
pline 232.0 26 235.0 26.6 238.0 27.2 241.0 27.7 244.0 28.2 247.0 28.7 250.0 29.1 253.0 29.5 256.0 29.8 259.0 30.1 262.0 30.4 265.0 30.6 268.0 30.8 271.0 30.9 274.0 31 277.0 31.1 280.0 31.1 283.0 31.1 286.0 31 289.0 30.9 292.0 30.8 295.0 30.6 298.0 30.4 301.0 30.1 304.0 29.8 307.0 29.5 310.0 29.1 313.0 28.7 316.0 28.2 319.0 27.7 322.0 27.2 325.0 26.6 navy
arrow 319 27.7 328 26 navy
text 280 34 "0" center size=7.2
pline 208.0 20.2 205.0 19.6 202.0 19 199.0 18.5 196.0 18 193.0 17.5 190.0 17.1 187.0 16.7 184.0 16.4 181.0 16.1 178.0 15.8 175.0 15.6 172.0 15.4 169.0 15.3 166.0 15.2 163.0 15.1 160.0 15.1 157.0 15.1 154.0 15.2 151.0 15.3 148.0 15.4 145.0 15.6 142.0 15.8 139.0 16.1 136.0 16.4 133.0 16.7 130.0 17.1 127.0 17.5 124.0 18 121.0 18.5 118.0 19 115.0 19.6 navy
arrow 121 18.5 112 20.2 navy
text 160 7 "1" center size=7.2
pline 328.0 20.2 325.0 19.6 322.0 19 319.0 18.5 316.0 18 313.0 17.5 310.0 17.1 307.0 16.7 304.0 16.4 301.0 16.1 298.0 15.8 295.0 15.6 292.0 15.4 289.0 15.3 286.0 15.2 283.0 15.1 280.0 15.1 277.0 15.1 274.0 15.2 271.0 15.3 268.0 15.4 265.0 15.6 262.0 15.8 259.0 16.1 256.0 16.4 253.0 16.7 250.0 17.1 247.0 17.5 244.0 18 241.0 18.5 238.0 19 235.0 19.6 navy
arrow 241 18.5 232 20.2 navy
text 280 7 "0" center size=7.2
pline 343.9 32.7 345.0 33.5 345.9 34.4 346.6 35.5 347.1 36.7 347.4 37.9 347.5 39.2 347.4 40.5 347.0 41.8 346.5 42.9 345.7 44 344.8 44.9 343.7 45.6 342.5 46.2 341.3 46.5 340.0 46.6 338.7 46.5 337.5 46.2 336.3 45.6 335.2 44.9 334.3 44 333.5 42.9 333.0 41.8 332.6 40.5 332.5 39.2 332.6 37.9 332.9 36.7 333.4 35.5 334.1 34.4 335.0 33.5 navy
arrow 334.1 34.4 336.1 32.7 navy
text 340 49.5 "1" center size=7.2
circle 100 23.1 11 thin fill=green
circle 100 23.1 8.6 thin
text 100 20.3 "q_{0}" center bold size=7.4
circle 220 23.1 11 thin fill=blue
text 220 20.3 "q_{1}" center bold size=7.4
circle 340 23.1 11 thin fill=blue
text 340 20.3 "q_{2}" center bold size=7.4
arrow 73 23.1 88.4 23.1 navy
text 80 26.5 "start" center italic size=6.6
:::

:::note Example 6 (Strings without 110)
**Question.** Design a DFA over {0, 1} that accepts the strings that do **not** contain 110.

**Solution.** First we think of the machine that finds 110: A (nothing), B (1), C (11), D (110 found). Then we **exchange** final and non-final states: A, B and C become final. D is a **dead state** (trap state): from there no final state can be reached.

| δ | 0 | 1 |
|---|---|---|
| → \* A | A | B |
| \* B | A | C |
| \* C | D | C |
| D | D | D |

In C the symbol 1 leads to C again, because 111 ends with 11.
:::

:::fig DFA for strings that do not contain 110 (D is the dead state)
type: draw
size: 460 61.5
pline 73.9 32.7 75.0 33.5 75.9 34.4 76.6 35.5 77.1 36.7 77.4 37.9 77.5 39.2 77.4 40.5 77.0 41.8 76.5 42.9 75.7 44 74.8 44.9 73.7 45.6 72.5 46.2 71.3 46.5 70.0 46.6 68.7 46.5 67.5 46.2 66.3 45.6 65.2 44.9 64.3 44 63.5 42.9 63.0 41.8 62.6 40.5 62.5 39.2 62.6 37.9 62.9 36.7 63.4 35.5 64.1 34.4 65.0 33.5 navy
arrow 64.1 34.4 66.1 32.7 navy
text 70 49.5 "0" center size=7.2
pline 82.5 26.6 85.0 27.2 87.5 27.7 90.0 28.2 92.5 28.7 95.0 29.1 97.5 29.5 100.0 29.8 102.5 30.1 105.0 30.4 107.5 30.6 110.0 30.8 112.5 30.9 115.0 31 117.5 31.1 120.0 31.1 122.5 31.1 125.0 31 127.5 30.9 130.0 30.8 132.5 30.6 135.0 30.4 137.5 30.1 140.0 29.8 142.5 29.5 145.0 29.1 147.5 28.7 150.0 28.2 152.5 27.7 155.0 27.2 navy
arrow 150 28.2 157.5 26.6 navy
text 120 34 "1" center size=7.2
pline 157.5 19.6 155.0 19 152.5 18.5 150.0 18 147.5 17.5 145.0 17.1 142.5 16.7 140.0 16.4 137.5 16.1 135.0 15.8 132.5 15.6 130.0 15.4 127.5 15.3 125.0 15.2 122.5 15.1 120.0 15.1 117.5 15.1 115.0 15.2 112.5 15.3 110.0 15.4 107.5 15.6 105.0 15.8 102.5 16.1 100.0 16.4 97.5 16.7 95.0 17.1 92.5 17.5 90.0 18 87.5 18.5 85.0 19 navy
arrow 90 18 82.5 19.6 navy
text 120 7 "0" center size=7.2
arrow 181 23.1 258.4 23.1 navy
text 220 26 "1" center size=7.2
pline 273.9 32.7 275.0 33.5 275.9 34.4 276.6 35.5 277.1 36.7 277.4 37.9 277.5 39.2 277.4 40.5 277.0 41.8 276.5 42.9 275.7 44 274.8 44.9 273.7 45.6 272.5 46.2 271.3 46.5 270.0 46.6 268.7 46.5 267.5 46.2 266.3 45.6 265.2 44.9 264.3 44 263.5 42.9 263.0 41.8 262.6 40.5 262.5 39.2 262.6 37.9 262.9 36.7 263.4 35.5 264.1 34.4 265.0 33.5 navy
arrow 264.1 34.4 266.1 32.7 navy
text 270 49.5 "1" center size=7.2
arrow 281 23.1 358.4 23.1 navy
text 320 26 "0" center size=7.2
pline 373.9 32.7 375.0 33.5 375.9 34.4 376.6 35.5 377.1 36.7 377.4 37.9 377.5 39.2 377.4 40.5 377.0 41.8 376.5 42.9 375.7 44 374.8 44.9 373.7 45.6 372.5 46.2 371.3 46.5 370.0 46.6 368.7 46.5 367.5 46.2 366.3 45.6 365.2 44.9 364.3 44 363.5 42.9 363.0 41.8 362.6 40.5 362.5 39.2 362.6 37.9 362.9 36.7 363.4 35.5 364.1 34.4 365.0 33.5 navy
arrow 364.1 34.4 366.1 32.7 navy
text 370 49.5 "0, 1" center size=7.2
circle 70 23.1 11 thin fill=green
circle 70 23.1 8.6 thin
text 70 20.3 "A" center bold size=7.4
circle 170 23.1 11 thin fill=green
circle 170 23.1 8.6 thin
text 170 20.3 "B" center bold size=7.4
circle 270 23.1 11 thin fill=green
circle 270 23.1 8.6 thin
text 270 20.3 "C" center bold size=7.4
circle 370 23.1 11 thin fill=grey
text 370 20.3 "D" center bold size=7.4
arrow 43 23.1 58.4 23.1 navy
text 50 26.5 "start" center italic size=6.6
:::

:::note Example 7 (Begin with a, end with b)
**Question.** Design a DFA over {a, b} for the strings that begin with a and end with b.

**Solution.** If the first symbol is b, the string is lost: dead state q_{3}. After the first a we only remember the last symbol.

| δ | a | b |
|---|---|---|
| → q_{0} | q_{1} | q_{3} |
| q_{1} | q_{1} | q_{2} |
| q_{3} | q_{3} | q_{3} |
| \* q_{2} | q_{1} | q_{2} |

**Test:** ab, aab, abb, abab are accepted; ε, a, b, ba, aba are rejected.
:::

:::fig DFA for strings that begin with a and end with b
type: draw
size: 460 104.4
arrow 111 66 208.4 66 navy
text 160 68.9 "a" center size=7.2
arrow 100 55 100 29.6 navy
text 107.4 39.4 "b" center size=7.2
pline 223.9 75.6 225.0 76.4 225.9 77.3 226.6 78.4 227.1 79.6 227.4 80.8 227.5 82.1 227.4 83.4 227.0 84.7 226.5 85.8 225.7 86.9 224.8 87.8 223.7 88.5 222.5 89.1 221.3 89.4 220.0 89.5 218.7 89.4 217.5 89.1 216.3 88.5 215.2 87.8 214.3 86.9 213.5 85.8 213.0 84.7 212.6 83.4 212.5 82.1 212.6 80.8 212.9 79.6 213.4 78.4 214.1 77.3 215.0 76.4 navy
arrow 214.1 77.3 216.1 75.6 navy
text 220 92.4 "a" center size=7.2
pline 232.0 68.9 235.0 69.5 238.0 70.1 241.0 70.6 244.0 71.1 247.0 71.6 250.0 72 253.0 72.4 256.0 72.7 259.0 73 262.0 73.3 265.0 73.5 268.0 73.7 271.0 73.8 274.0 73.9 277.0 74 280.0 74 283.0 74 286.0 73.9 289.0 73.8 292.0 73.7 295.0 73.5 298.0 73.3 301.0 73 304.0 72.7 307.0 72.4 310.0 72 313.0 71.6 316.0 71.1 319.0 70.6 322.0 70.1 325.0 69.5 navy
arrow 319 70.6 328 68.9 navy
text 280 76.9 "b" center size=7.2
pline 343.9 75.6 345.0 76.4 345.9 77.3 346.6 78.4 347.1 79.6 347.4 80.8 347.5 82.1 347.4 83.4 347.0 84.7 346.5 85.8 345.7 86.9 344.8 87.8 343.7 88.5 342.5 89.1 341.3 89.4 340.0 89.5 338.7 89.4 337.5 89.1 336.3 88.5 335.2 87.8 334.3 86.9 333.5 85.8 333.0 84.7 332.6 83.4 332.5 82.1 332.6 80.8 332.9 79.6 333.4 78.4 334.1 77.3 335.0 76.4 navy
arrow 334.1 77.3 336.1 75.6 navy
text 340 92.4 "b" center size=7.2
pline 328.0 63.1 325.0 62.5 322.0 61.9 319.0 61.4 316.0 60.9 313.0 60.4 310.0 60 307.0 59.6 304.0 59.3 301.0 59 298.0 58.7 295.0 58.5 292.0 58.3 289.0 58.2 286.0 58.1 283.0 58 280.0 58 277.0 58 274.0 58.1 271.0 58.2 268.0 58.3 265.0 58.5 262.0 58.7 259.0 59 256.0 59.3 253.0 59.6 250.0 60 247.0 60.4 244.0 60.9 241.0 61.4 238.0 61.9 235.0 62.5 navy
arrow 241 61.4 232 63.1 navy
text 280 49.9 "a" center size=7.2
pline 109.6 14.1 110.4 13 111.3 12.1 112.4 11.4 113.6 10.9 114.8 10.6 116.1 10.5 117.4 10.6 118.7 11 119.8 11.5 120.9 12.3 121.8 13.2 122.5 14.3 123.1 15.5 123.4 16.7 123.5 18 123.4 19.3 123.1 20.5 122.5 21.7 121.8 22.8 120.9 23.7 119.8 24.5 118.7 25 117.4 25.4 116.1 25.5 114.8 25.4 113.6 25.1 112.4 24.6 111.3 23.9 110.4 23 navy
arrow 111.3 23.9 109.6 21.9 navy
text 136.3 15.4 "a, b" center size=7.2
circle 100 66 11 thin fill=blue
text 100 63.2 "q_{0}" center bold size=7.4
circle 220 66 11 thin fill=blue
text 220 63.2 "q_{1}" center bold size=7.4
circle 340 66 11 thin fill=green
circle 340 66 8.6 thin
text 340 63.2 "q_{2}" center bold size=7.4
circle 100 18 11 thin fill=grey
text 100 15.2 "q_{3}" center bold size=7.4
arrow 73 66 88.4 66 navy
text 80 69.4 "start" center italic size=6.6
:::

## 1.3.4 Proving that a DFA is correct

To prove L(A) = L we say for **every state** which strings lead to it, and prove these statements together by **induction on |w|** (mutual induction).

:::note Example 8 (Proof for the DFA of strings that contain 01)
**Statements.** For all w: (1) δ^{*}(A, w) = A exactly when w has no 01 and does not end with 0. (2) δ^{*}(A, w) = B exactly when w has no 01 and ends with 0. (3) δ^{*}(A, w) = C exactly when w contains 01.

**Basis.** w = ε: the state is A, and ε has no 01 and does not end with 0. All three statements hold.

**Induction.** Let w = xa and let the statements hold for x.

- If x leads to A: with a = 1 we stay in A. xa still has no 01, because x does not end with 0, and it ends with 1. With a = 0 we go to B, and xa ends with 0 and has no 01.
- If x leads to B: x ends with 0. With a = 0 we stay in B, and xa has no 01. With a = 1 we go to C, and xa ends with 01.
- If x leads to C: x contains 01, so does xa, and we stay in C.

Every string leads to exactly one state, and the three conditions exclude each other. So "if" and "only if" both hold. C is the only final state, hence L(A) is the set of strings that contain 01.
:::

# 1.4 Nondeterministic Finite Automata

A **nondeterministic** finite automaton (NFA) can be in **several states at once**. From one state and one symbol there can be arcs to no state, to one state or to many states. We can think that it **guesses** the right way.

**Definition.** An NFA is a five-tuple A = (Q, Σ, δ, q_{0}, F). Everything is as in a DFA except δ: it gives a **set of states**, **δ: Q × Σ → 2^{Q}**, where 2^{Q} is the set of all subsets of Q.

:::note Example 9 (An NFA for strings that end with 01)
**Question.** Give an NFA for the strings over {0, 1} that end with 01, and show how it processes 00101.

**Solution.** In q_{0} the machine waits. At some 0 it guesses that the last two symbols begin.

| δ | 0 | 1 |
|---|---|---|
| → q_{0} | {q_{0}, q_{1}} | {q_{0}} |
| q_{1} | ∅ | {q_{2}} |
| \* q_{2} | ∅ | ∅ |

**Processing 00101** (the set of states after each symbol):

1. after ε: {q_{0}}
2. after 0: {q_{0}, q_{1}}
3. after 00: {q_{0}, q_{1}}
4. after 001: {q_{0}, q_{2}}
5. after 0010: {q_{0}, q_{1}}
6. after 00101: {q_{0}, **q_{2}**}. The set contains a final state: **accepted**.
:::

:::fig NFA for strings that end with 01
type: draw
size: 460 56.4
pline 103.9 27.6 105.0 28.4 105.9 29.3 106.6 30.4 107.1 31.6 107.4 32.8 107.5 34.1 107.4 35.4 107.0 36.7 106.5 37.8 105.7 38.9 104.8 39.8 103.7 40.5 102.5 41.1 101.3 41.4 100.0 41.5 98.7 41.4 97.5 41.1 96.3 40.5 95.2 39.8 94.3 38.9 93.5 37.8 93.0 36.7 92.6 35.4 92.5 34.1 92.6 32.8 92.9 31.6 93.4 30.4 94.1 29.3 95.0 28.4 navy
arrow 94.1 29.3 96.1 27.6 navy
text 100 44.4 "0, 1" center size=7.2
arrow 111 18 208.4 18 navy
text 160 20.9 "0" center size=7.2
arrow 231 18 328.4 18 navy
text 280 20.9 "1" center size=7.2
circle 100 18 11 thin fill=blue
text 100 15.2 "q_{0}" center bold size=7.4
circle 220 18 11 thin fill=blue
text 220 15.2 "q_{1}" center bold size=7.4
circle 340 18 11 thin fill=green
circle 340 18 8.6 thin
text 340 15.2 "q_{2}" center bold size=7.4
arrow 73 18 88.4 18 navy
text 80 21.4 "start" center italic size=6.6
:::

:::fig The states of the NFA while it reads 00101
type: draw
size: 460 114.4
arrow 50 87 103.4 87 navy
arrow 49 82.6 104.5 55.6 navy
arrow 124 87 177.4 87 navy
arrow 123 82.6 178.5 55.6 navy
arrow 198 87 251.4 87 navy
arrow 197.1 46.8 252.4 21.4 navy
arrow 272 87 325.4 87 navy
arrow 271 82.6 326.5 55.6 navy
arrow 346 87 399.4 87 navy
arrow 345.1 46.8 400.4 21.4 navy
circle 40 87 10 thin fill=blue
text 40 84.4 "q_{0}" center bold size=7.2
circle 114 87 10 thin fill=blue
text 114 84.4 "q_{0}" center bold size=7.2
circle 114 51 10 thin fill=blue
text 114 48.4 "q_{1}" center bold size=7.2
text 136 48.4 "(stuck)" center italic size=6.2
circle 188 87 10 thin fill=blue
text 188 84.4 "q_{0}" center bold size=7.2
circle 188 51 10 thin fill=blue
text 188 48.4 "q_{1}" center bold size=7.2
circle 262 87 10 thin fill=blue
text 262 84.4 "q_{0}" center bold size=7.2
circle 262 17 10 thin fill=green
text 262 14.4 "q_{2}" center bold size=7.2
text 284 14.4 "(stuck)" center italic size=6.2
circle 336 87 10 thin fill=blue
text 336 84.4 "q_{0}" center bold size=7.2
circle 336 51 10 thin fill=blue
text 336 48.4 "q_{1}" center bold size=7.2
circle 410 87 10 thin fill=blue
text 410 84.4 "q_{0}" center bold size=7.2
circle 410 17 10 thin fill=green
text 410 14.4 "q_{2}" center bold size=7.2
text 77 102.4 "0" center bold size=8.4
text 151 102.4 "0" center bold size=8.4
text 225 102.4 "1" center bold size=8.4
text 299 102.4 "0" center bold size=8.4
text 373 102.4 "1" center bold size=8.4
:::

## 1.4.1 Extended transition function and language of an NFA

**Basis:** δ^{*}(q, ε) = {q}.

**Induction:** let w = xa and δ^{*}(q, x) = {p_{1}, p_{2}, …, p_{k}}. Then **δ^{*}(q, w) = δ(p_{1}, a) ∪ δ(p_{2}, a) ∪ … ∪ δ(p_{k}, a)**.

**Language:** **L(A) = {w | δ^{*}(q_{0}, w) ∩ F ≠ ∅}**. So w is accepted if **at least one** way leads to a final state. Other ways may die or end in a non-final state.

## 1.4.2 Equivalence of DFA's and NFA's: the subset construction

Every DFA is a special NFA (every set has one element). More surprising: for **every NFA there is a DFA** with the same language. One state of the DFA is a **set of states** of the NFA.

**Subset construction.** Given the NFA N = (Q_{N}, Σ, δ_{N}, q_{0}, F_{N}), build D = (Q_{D}, Σ, δ_{D}, {q_{0}}, F_{D}):

1. **Q_{D}** = the set of subsets of Q_{N}. In practice we only write the subsets that can be **reached** from {q_{0}}.
2. **F_{D}** = all subsets S with S ∩ F_{N} ≠ ∅.
3. For each S ⊆ Q_{N} and each symbol a: **δ_{D}(S, a) = the union of δ_{N}(p, a) for all p in S**.

:::note Example 10 (Subset construction for "ends with 01")
**Question.** Convert the NFA of the last example to a DFA.

**Solution.** Start with {q_{0}}. Every new set gets its own row.

- δ({q_{0}}, 0) = {q_{0}, q_{1}}, δ({q_{0}}, 1) = {q_{0}}
- δ({q_{0}, q_{1}}, 0) = {q_{0}, q_{1}} ∪ ∅ = {q_{0}, q_{1}}, δ({q_{0}, q_{1}}, 1) = {q_{0}} ∪ {q_{2}} = {q_{0}, q_{2}}
- δ({q_{0}, q_{2}}, 0) = {q_{0}, q_{1}} ∪ ∅, δ({q_{0}, q_{2}}, 1) = {q_{0}} ∪ ∅

| δ | name | 0 | 1 |
|---|---|---|---|
| → {q_{0}} | A | B | A |
| {q_{0}, q_{1}} | B | B | C |
| \* {q_{0}, q_{2}} | C | B | A |

No new set appears, so we stop. Only 3 of the 8 subsets can be reached. C is final, because it contains q_{2}.
:::

:::fig The DFA made by the subset construction
type: draw
size: 460 79.5
arrow 111 41.1 208.4 41.1 navy
text 160 44 "0" center size=7.2
pline 103.9 50.7 105.0 51.5 105.9 52.4 106.6 53.5 107.1 54.7 107.4 55.9 107.5 57.2 107.4 58.5 107.0 59.8 106.5 60.9 105.7 62 104.8 62.9 103.7 63.6 102.5 64.2 101.3 64.5 100.0 64.6 98.7 64.5 97.5 64.2 96.3 63.6 95.2 62.9 94.3 62 93.5 60.9 93.0 59.8 92.6 58.5 92.5 57.2 92.6 55.9 92.9 54.7 93.4 53.5 94.1 52.4 95.0 51.5 navy
arrow 94.1 52.4 96.1 50.7 navy
text 100 67.5 "1" center size=7.2
pline 223.9 50.7 225.0 51.5 225.9 52.4 226.6 53.5 227.1 54.7 227.4 55.9 227.5 57.2 227.4 58.5 227.0 59.8 226.5 60.9 225.7 62 224.8 62.9 223.7 63.6 222.5 64.2 221.3 64.5 220.0 64.6 218.7 64.5 217.5 64.2 216.3 63.6 215.2 62.9 214.3 62 213.5 60.9 213.0 59.8 212.6 58.5 212.5 57.2 212.6 55.9 212.9 54.7 213.4 53.5 214.1 52.4 215.0 51.5 navy
arrow 214.1 52.4 216.1 50.7 navy
text 220 67.5 "0" center size=7.2
pline 232.0 44 235.0 44.6 238.0 45.2 241.0 45.7 244.0 46.2 247.0 46.7 250.0 47.1 253.0 47.5 256.0 47.8 259.0 48.1 262.0 48.4 265.0 48.6 268.0 48.8 271.0 48.9 274.0 49 277.0 49.1 280.0 49.1 283.0 49.1 286.0 49 289.0 48.9 292.0 48.8 295.0 48.6 298.0 48.4 301.0 48.1 304.0 47.8 307.0 47.5 310.0 47.1 313.0 46.7 316.0 46.2 319.0 45.7 322.0 45.2 325.0 44.6 navy
arrow 319 45.7 328 44 navy
text 280 52 "1" center size=7.2
pline 328.0 38.2 325.0 37.6 322.0 37 319.0 36.5 316.0 36 313.0 35.5 310.0 35.1 307.0 34.7 304.0 34.4 301.0 34.1 298.0 33.8 295.0 33.6 292.0 33.4 289.0 33.3 286.0 33.2 283.0 33.1 280.0 33.1 277.0 33.1 274.0 33.2 271.0 33.3 268.0 33.4 265.0 33.6 262.0 33.8 259.0 34.1 256.0 34.4 253.0 34.7 250.0 35.1 247.0 35.5 244.0 36 241.0 36.5 238.0 37 235.0 37.6 navy
arrow 241 36.5 232 38.2 navy
text 280 25 "0" center size=7.2
pline 328.0 36.2 322.0 33.9 316.0 31.7 310.0 29.7 304.0 27.8 298.0 26.1 292.0 24.5 286.0 23 280.0 21.6 274.0 20.4 268.0 19.3 262.0 18.3 256.0 17.4 250.0 16.7 244.0 16.1 238.0 15.7 232.0 15.4 226.0 15.2 220.0 15.1 214.0 15.2 208.0 15.4 202.0 15.7 196.0 16.1 190.0 16.7 184.0 17.4 178.0 18.3 172.0 19.3 166.0 20.4 160.0 21.6 154.0 23 148.0 24.5 142.0 26.1 136.0 27.8 130.0 29.7 124.0 31.7 118.0 33.9 navy
arrow 130 29.7 112 36.2 navy
text 220 7 "1" center size=7.2
circle 100 41.1 11 thin fill=blue
text 100 38.3 "A" center bold size=7.4
circle 220 41.1 11 thin fill=blue
text 220 38.3 "B" center bold size=7.4
circle 340 41.1 11 thin fill=green
circle 340 41.1 8.6 thin
text 340 38.3 "C" center bold size=7.4
arrow 73 41.1 88.4 41.1 navy
text 80 44.5 "start" center italic size=6.6
:::

:::note Example 11 (NFA given by a table)
**Question.** Convert this NFA to an equivalent DFA and describe its language.

| δ | 0 | 1 |
|---|---|---|
| → p | {p, q} | {p} |
| q | {r} | ∅ |
| r | ∅ | {s} |
| \* s | {s} | {s} |

**Solution.**

| δ | name | 0 | 1 |
|---|---|---|---|
| → {p} | A | B | A |
| {p, q} | B | C | A |
| {p, q, r} | C | C | D |
| \* {p, s} | D | E | D |
| \* {p, q, s} | E | F | D |
| \* {p, q, r, s} | F | F | D |

The sets D, E and F contain s, so they are final.

**Language:** in p the machine waits, then it needs 0, 0, 1 one after the other, and in s it accepts all the rest. So L = all strings that **contain 001**. In the DFA one can see that D, E and F never lead back to A, B or C. They could be joined to one state (module 2 shows how).
:::

:::fig NFA of the example
type: draw
size: 460 56.4
arrow 81 18 158.4 18 navy
text 120 20.9 "0" center size=7.2
pline 73.9 27.6 75.0 28.4 75.9 29.3 76.6 30.4 77.1 31.6 77.4 32.8 77.5 34.1 77.4 35.4 77.0 36.7 76.5 37.8 75.7 38.9 74.8 39.8 73.7 40.5 72.5 41.1 71.3 41.4 70.0 41.5 68.7 41.4 67.5 41.1 66.3 40.5 65.2 39.8 64.3 38.9 63.5 37.8 63.0 36.7 62.6 35.4 62.5 34.1 62.6 32.8 62.9 31.6 63.4 30.4 64.1 29.3 65.0 28.4 navy
arrow 64.1 29.3 66.1 27.6 navy
text 70 44.4 "0, 1" center size=7.2
arrow 181 18 258.4 18 navy
text 220 20.9 "0" center size=7.2
arrow 281 18 358.4 18 navy
text 320 20.9 "1" center size=7.2
pline 373.9 27.6 375.0 28.4 375.9 29.3 376.6 30.4 377.1 31.6 377.4 32.8 377.5 34.1 377.4 35.4 377.0 36.7 376.5 37.8 375.7 38.9 374.8 39.8 373.7 40.5 372.5 41.1 371.3 41.4 370.0 41.5 368.7 41.4 367.5 41.1 366.3 40.5 365.2 39.8 364.3 38.9 363.5 37.8 363.0 36.7 362.6 35.4 362.5 34.1 362.6 32.8 362.9 31.6 363.4 30.4 364.1 29.3 365.0 28.4 navy
arrow 364.1 29.3 366.1 27.6 navy
text 370 44.4 "0, 1" center size=7.2
circle 70 18 11 thin fill=blue
text 70 15.2 "p" center bold size=7.4
circle 170 18 11 thin fill=blue
text 170 15.2 "q" center bold size=7.4
circle 270 18 11 thin fill=blue
text 270 15.2 "r" center bold size=7.4
circle 370 18 11 thin fill=green
circle 370 18 8.6 thin
text 370 15.2 "s" center bold size=7.4
arrow 43 18 58.4 18 navy
text 50 21.4 "start" center italic size=6.6
:::

:::fig The DFA of the example
type: draw
size: 460 108.4
pline 62.0 74.1 64.0 74.6 66.0 75.1 68.0 75.6 70.0 76 72.0 76.4 74.0 76.7 76.0 77 78.0 77.3 80.0 77.5 82.0 77.7 84.0 77.8 86.0 77.9 88.0 78 90.0 78 92.0 78 94.0 77.9 96.0 77.8 98.0 77.7 100.0 77.5 102.0 77.3 104.0 77 106.0 76.7 108.0 76.4 110.0 76 112.0 75.6 114.0 75.1 116.0 74.6 navy
arrow 112 75.6 118 74.1 navy
text 90 80.9 "0" center size=7.2
pline 53.9 79.6 55.0 80.4 55.9 81.3 56.6 82.4 57.1 83.6 57.4 84.8 57.5 86.1 57.4 87.4 57.0 88.7 56.5 89.8 55.7 90.9 54.8 91.8 53.7 92.5 52.5 93.1 51.3 93.4 50.0 93.5 48.7 93.4 47.5 93.1 46.3 92.5 45.2 91.8 44.3 90.9 43.5 89.8 43.0 88.7 42.6 87.4 42.5 86.1 42.6 84.8 42.9 83.6 43.4 82.4 44.1 81.3 45.0 80.4 navy
arrow 44.1 81.3 46.1 79.6 navy
text 50 96.4 "1" center size=7.2
arrow 141 70 198.4 70 navy
text 170 72.9 "0" center size=7.2
pline 118.0 65.9 116.0 65.4 114.0 64.9 112.0 64.4 110.0 64 108.0 63.6 106.0 63.3 104.0 63 102.0 62.7 100.0 62.5 98.0 62.3 96.0 62.2 94.0 62.1 92.0 62 90.0 62 88.0 62 86.0 62.1 84.0 62.2 82.0 62.3 80.0 62.5 78.0 62.7 76.0 63 74.0 63.3 72.0 63.6 70.0 64 68.0 64.4 66.0 64.9 64.0 65.4 navy
arrow 68 64.4 62 65.9 navy
text 90 53.9 "1" center size=7.2
pline 213.9 79.6 215.0 80.4 215.9 81.3 216.6 82.4 217.1 83.6 217.4 84.8 217.5 86.1 217.4 87.4 217.0 88.7 216.5 89.8 215.7 90.9 214.8 91.8 213.7 92.5 212.5 93.1 211.3 93.4 210.0 93.5 208.7 93.4 207.5 93.1 206.3 92.5 205.2 91.8 204.3 90.9 203.5 89.8 203.0 88.7 202.6 87.4 202.5 86.1 202.6 84.8 202.9 83.6 203.4 82.4 204.1 81.3 205.0 80.4 navy
arrow 204.1 81.3 206.1 79.6 navy
text 210 96.4 "0" center size=7.2
arrow 221 70 278.4 70 navy
text 250 72.9 "1" center size=7.2
pline 302.0 74.1 304.0 74.6 306.0 75.1 308.0 75.6 310.0 76 312.0 76.4 314.0 76.7 316.0 77 318.0 77.3 320.0 77.5 322.0 77.7 324.0 77.8 326.0 77.9 328.0 78 330.0 78 332.0 78 334.0 77.9 336.0 77.8 338.0 77.7 340.0 77.5 342.0 77.3 344.0 77 346.0 76.7 348.0 76.4 350.0 76 352.0 75.6 354.0 75.1 356.0 74.6 navy
arrow 352 75.6 358 74.1 navy
text 330 80.9 "0" center size=7.2
pline 293.9 79.6 295.0 80.4 295.9 81.3 296.6 82.4 297.1 83.6 297.4 84.8 297.5 86.1 297.4 87.4 297.0 88.7 296.5 89.8 295.7 90.9 294.8 91.8 293.7 92.5 292.5 93.1 291.3 93.4 290.0 93.5 288.7 93.4 287.5 93.1 286.3 92.5 285.2 91.8 284.3 90.9 283.5 89.8 283.0 88.7 282.6 87.4 282.5 86.1 282.6 84.8 282.9 83.6 283.4 82.4 284.1 81.3 285.0 80.4 navy
arrow 284.1 81.3 286.1 79.6 navy
text 290 96.4 "1" center size=7.2
arrow 363.3 61.3 337.1 27.2 navy
text 355.6 37.1 "0" center size=7.2
pline 358.0 65.9 356.0 65.4 354.0 64.9 352.0 64.4 350.0 64 348.0 63.6 346.0 63.3 344.0 63 342.0 62.7 340.0 62.5 338.0 62.3 336.0 62.2 334.0 62.1 332.0 62 330.0 62 328.0 62 326.0 62.1 324.0 62.2 322.0 62.3 320.0 62.5 318.0 62.7 316.0 63 314.0 63.3 312.0 63.6 310.0 64 308.0 64.4 306.0 64.9 304.0 65.4 navy
arrow 308 64.4 302 65.9 navy
text 330 53.9 "1" center size=7.2
pline 320.4 21.9 319.6 23 318.7 23.9 317.6 24.6 316.4 25.1 315.2 25.4 313.9 25.5 312.6 25.4 311.3 25 310.2 24.5 309.1 23.7 308.2 22.8 307.5 21.7 306.9 20.5 306.6 19.3 306.5 18 306.6 16.7 306.9 15.5 307.5 14.3 308.2 13.2 309.1 12.3 310.2 11.5 311.3 11 312.6 10.6 313.9 10.5 315.2 10.6 316.4 10.9 317.6 11.4 318.7 12.1 319.6 13 navy
arrow 318.7 12.1 320.4 14.1 navy
text 300.3 15.4 "0" center size=7.2
arrow 323.3 26.7 297.1 60.8 navy
text 304.4 37.1 "1" center size=7.2
circle 50 70 11 thin fill=blue
text 50 67.2 "A" center bold size=7.4
circle 130 70 11 thin fill=blue
text 130 67.2 "B" center bold size=7.4
circle 210 70 11 thin fill=blue
text 210 67.2 "C" center bold size=7.4
circle 290 70 11 thin fill=green
circle 290 70 8.6 thin
text 290 67.2 "D" center bold size=7.4
circle 370 70 11 thin fill=green
circle 370 70 8.6 thin
text 370 67.2 "E" center bold size=7.4
circle 330 18 11 thin fill=green
circle 330 18 8.6 thin
text 330 15.2 "F" center bold size=7.4
arrow 23 70 38.4 70 navy
text 30 73.4 "start" center italic size=6.6
:::

## 1.4.3 Theorem: L(D) = L(N)

**Theorem 1.** If D is built from the NFA N by the subset construction, then L(D) = L(N).

**Proof.** We show by induction on |w| that **δ_{D}^{*}({q_{0}}, w) = δ_{N}^{*}(q_{0}, w)**. Both sides are sets of states of N. On the left the set is a single state of D.

**Basis.** |w| = 0, w = ε. Both sides are {q_{0}}.

**Induction.** Let |w| = n + 1 and w = xa. By the induction hypothesis δ_{D}^{*}({q_{0}}, x) = δ_{N}^{*}(q_{0}, x) = {p_{1}, …, p_{k}}.

- For the NFA: δ_{N}^{*}(q_{0}, w) = the union of all δ_{N}(p_{i}, a).
- For the DFA: δ_{D}^{*}({q_{0}}, w) = δ_{D}({p_{1}, …, p_{k}}, a), and by rule 3 of the construction this is the **same union**.

So both sets are equal for every w. D accepts w when this set contains a state of F_{N}, and N accepts w under the same condition. Hence L(D) = L(N). ∎

**Theorem 2.** A language L is accepted by some DFA **if and only if** L is accepted by some NFA.

**Proof.** *If:* this is the subset construction with Theorem 1. *Only if:* a DFA becomes an NFA if we write δ_{N}(q, a) = {p} whenever δ_{D}(q, a) = p. ∎

## 1.4.4 A bad case for the subset construction

Often the DFA has about as many states as the NFA. In the worst case an NFA with n states needs a DFA with about 2^{n} states.

**Example:** L_{n} = {w | the n-th symbol from the **end** is 1}. The NFA needs n + 1 states: it guesses the 1 and then counts. A DFA must remember the **last n symbols**, because each of them may be the important one later. There are 2^{n} such sequences.

:::fig NFA: the third symbol from the end is 1
type: draw
size: 460 56.4
pline 73.9 27.6 75.0 28.4 75.9 29.3 76.6 30.4 77.1 31.6 77.4 32.8 77.5 34.1 77.4 35.4 77.0 36.7 76.5 37.8 75.7 38.9 74.8 39.8 73.7 40.5 72.5 41.1 71.3 41.4 70.0 41.5 68.7 41.4 67.5 41.1 66.3 40.5 65.2 39.8 64.3 38.9 63.5 37.8 63.0 36.7 62.6 35.4 62.5 34.1 62.6 32.8 62.9 31.6 63.4 30.4 64.1 29.3 65.0 28.4 navy
arrow 64.1 29.3 66.1 27.6 navy
text 70 44.4 "0, 1" center size=7.2
arrow 81 18 158.4 18 navy
text 120 20.9 "1" center size=7.2
arrow 181 18 258.4 18 navy
text 220 20.9 "0, 1" center size=7.2
arrow 281 18 358.4 18 navy
text 320 20.9 "0, 1" center size=7.2
circle 70 18 11 thin fill=blue
text 70 15.2 "q_{0}" center bold size=7.4
circle 170 18 11 thin fill=blue
text 170 15.2 "q_{1}" center bold size=7.4
circle 270 18 11 thin fill=blue
text 270 15.2 "q_{2}" center bold size=7.4
circle 370 18 11 thin fill=green
circle 370 18 8.6 thin
text 370 15.2 "q_{3}" center bold size=7.4
arrow 43 18 58.4 18 navy
text 50 21.4 "start" center italic size=6.6
:::

:::note Example 12 (The third symbol from the end is 1)
**Question.** Convert the NFA for n = 3 and count the states.

**Solution.**

| δ | 0 | 1 |
|---|---|---|
| → {q_{0}} | {q_{0}} | {q_{0}, q_{1}} |
| {q_{0}, q_{1}} | {q_{0}, q_{2}} | {q_{0}, q_{1}, q_{2}} |
| {q_{0}, q_{2}} | {q_{0}, q_{3}} | {q_{0}, q_{1}, q_{3}} |
| {q_{0}, q_{1}, q_{2}} | {q_{0}, q_{2}, q_{3}} | {q_{0}, q_{1}, q_{2}, q_{3}} |
| \* {q_{0}, q_{3}} | {q_{0}} | {q_{0}, q_{1}} |
| \* {q_{0}, q_{1}, q_{3}} | {q_{0}, q_{2}} | {q_{0}, q_{1}, q_{2}} |
| \* {q_{0}, q_{2}, q_{3}} | {q_{0}, q_{3}} | {q_{0}, q_{1}, q_{3}} |
| \* {q_{0}, q_{1}, q_{2}, q_{3}} | {q_{0}, q_{2}, q_{3}} | {q_{0}, q_{1}, q_{2}, q_{3}} |

The NFA has 4 states, the DFA has 2^{3} = **8** states, and all of them are needed.

**Why not fewer?** (Pigeonhole principle.) Two different sequences of 3 symbols, for example 100 and 000, would lead to the same state. They differ in the first position. Here 100 itself must be accepted and 000 not, so the states must be different. In the same way, if they differ at position i, add i – 1 symbols: then the different symbol stands third from the end.
:::

# 1.5 An Application: Text Search

**Problem.** Given a set of **keywords**, find all places in a text (web pages, news, a data base) where one of the words occurs. If the same small set of words is searched in many documents that change every day, an automaton is a good solution.

**An NFA for text search:**

1. There is a **start state** with a transition to itself on **every** symbol. It guesses that the keyword has not begun yet.
2. For each keyword a_{1}a_{2}…a_{k} there are k states q_{1}, …, q_{k}. From the start state there is an arc to q_{1} on a_{1}, from q_{1} to q_{2} on a_{2}, and so on. q_{k} is **accepting**: the keyword was found.

:::fig NFA that finds the words ten and net in a text
type: draw
size: 460 95
arrow 100.5 51.2 178.9 74.7 navy
text 138.3 66.2 "t" center size=7.2
pline 93.9 57.6 95.0 58.4 95.9 59.3 96.6 60.4 97.1 61.6 97.4 62.8 97.5 64.1 97.4 65.4 97.0 66.7 96.5 67.8 95.7 68.9 94.8 69.8 93.7 70.5 92.5 71.1 91.3 71.4 90.0 71.5 88.7 71.4 87.5 71.1 86.3 70.5 85.2 69.8 84.3 68.9 83.5 67.8 83.0 66.7 82.6 65.4 82.5 64.1 82.6 62.8 82.9 61.6 83.4 60.4 84.1 59.3 85.0 58.4 navy
arrow 84.1 59.3 86.1 57.6 navy
text 90 74.4 "any letter" center size=7.2
arrow 100.5 44.8 178.9 21.3 navy
text 141.7 36.2 "n" center size=7.2
arrow 201 78 268.4 78 navy
text 235 80.9 "e" center size=7.2
arrow 291 78 358.4 78 navy
text 325 80.9 "n" center size=7.2
arrow 201 18 268.4 18 navy
text 235 20.9 "e" center size=7.2
arrow 291 18 358.4 18 navy
text 325 20.9 "t" center size=7.2
circle 90 48 11 thin fill=blue
text 90 45.2 "1" center bold size=7.4
circle 190 78 11 thin fill=blue
text 190 75.2 "2" center bold size=7.4
circle 280 78 11 thin fill=blue
text 280 75.2 "3" center bold size=7.4
circle 370 78 11 thin fill=green
circle 370 78 8.6 thin
text 370 75.2 "4" center bold size=7.4
circle 190 18 11 thin fill=blue
text 190 15.2 "5" center bold size=7.4
circle 280 18 11 thin fill=blue
text 280 15.2 "6" center bold size=7.4
circle 370 18 11 thin fill=green
circle 370 18 8.6 thin
text 370 15.2 "7" center bold size=7.4
arrow 63 48 78.4 48 navy
text 70 51.4 "start" center italic size=6.6
:::

**How to use it in a program:** (1) write a program that simulates the NFA with the list of its current states after each symbol, or (2) convert it to a DFA and simulate that, which is faster.

**The DFA for a set of keywords.** The DFA never has more states than the NFA. Its states are:

- {start state}, and
- for every NFA state p that is reached along a_{1}a_{2}…a_{m}: the set with the start state, p, and every other state that is reached from the start state by a path whose label is a **suffix** of a_{1}a_{2}…a_{m}.

:::note Example 13 (Searching for ten and net)
**Question.** Construct the DFA for the keywords ten and net.

**Solution.** 1 is the start state. "Other" stands for all letters except t, e and n.

| δ | t | e | n | other |
|---|---|---|---|---|
| → {1} | {1, 2} | {1} | {1, 5} | {1} |
| {1, 2} | {1, 2} | {1, 3} | {1, 5} | {1} |
| {1, 5} | {1, 2} | {1, 6} | {1, 5} | {1} |
| {1, 3} | {1, 2} | {1} | {1, 4, 5} | {1} |
| {1, 6} | {1, 2, 7} | {1} | {1, 5} | {1} |
| \* {1, 4, 5} | {1, 2} | {1, 6} | {1, 5} | {1} |
| \* {1, 2, 7} | {1, 2} | {1, 3} | {1, 5} | {1} |

**How to read it:** the state {1, 4, 5} is reached by **ten**. State 4 says "ten was found". State 5 is there because the suffix **n** can be the beginning of **net**. So in the text **tenet** both words are found: after ten in {1, 4, 5}, then e: {1, 6}, then t: {1, 2, 7}, which contains the final state 7.

The NFA has 7 states, and the DFA also has 7 states.
:::

# 1.6 Finite Automata with Epsilon-Transitions

An **ε-NFA** may also change its state **without reading** a symbol. Such a move is an arc with the label ε. This gives no new languages, but it makes design easier: parts can be joined, and optional parts can be skipped.

**Definition.** An ε-NFA is A = (Q, Σ, δ, q_{0}, F) with **δ: Q × (Σ ∪ {ε}) → 2^{Q}**. ε is not a symbol of Σ.

:::note Example 14 (An ε-NFA for decimal numbers)
**Question.** Design an ε-NFA for decimal numbers that consist of an optional + or – sign, a string of digits, a decimal point, and another string of digits. One of the two strings of digits may be empty, but not both.

**Solution.**

| δ | ε | + | - | . | d |
|---|---|---|---|---|---|
| → q_{0} | {q_{1}} | {q_{1}} | {q_{1}} | ∅ | ∅ |
| q_{1} | ∅ | ∅ | ∅ | {q_{2}} | {q_{1}, q_{4}} |
| q_{2} | ∅ | ∅ | ∅ | ∅ | {q_{3}} |
| q_{3} | {q_{5}} | ∅ | ∅ | ∅ | {q_{3}} |
| q_{4} | ∅ | ∅ | ∅ | {q_{3}} | ∅ |
| \* q_{5} | ∅ | ∅ | ∅ | ∅ | ∅ |

- q_{0} → q_{1}: a sign, or nothing (ε).
- q_{1} loops on the digits before the point.
- Way through **q_{2}**: the point comes, then there must be at least one digit.
- Way through **q_{4}**: at least one digit was before the point, then the point comes. After it digits are free.

Accepted: 3.14, +.5, –12. Rejected: 7 (no point), . (no digit), +–1.2
:::

:::fig ε-NFA for decimal numbers (d stands for any digit 0 to 9)
type: draw
size: 460 108.4
arrow 71 70 138.4 70 navy
text 105 72.9 "ε, +, -" center size=7.2
arrow 159.5 64.5 230 23.8 navy
text 198.2 47 "d" center size=7.2
pline 153.9 79.6 155.0 80.4 155.9 81.3 156.6 82.4 157.1 83.6 157.4 84.8 157.5 86.1 157.4 87.4 157.0 88.7 156.5 89.8 155.7 90.9 154.8 91.8 153.7 92.5 152.5 93.1 151.3 93.4 150.0 93.5 148.7 93.4 147.5 93.1 146.3 92.5 145.2 91.8 144.3 90.9 143.5 89.8 143.0 88.7 142.6 87.4 142.5 86.1 142.6 84.8 142.9 83.6 143.4 82.4 144.1 81.3 145.0 80.4 navy
arrow 144.1 81.3 146.1 79.6 navy
text 150 96.4 "d" center size=7.2
arrow 161 70 228.4 70 navy
text 195 72.9 "." center size=7.2
arrow 251 70 318.4 70 navy
text 285 72.9 "d" center size=7.2
pline 333.9 79.6 335.0 80.4 335.9 81.3 336.6 82.4 337.1 83.6 337.4 84.8 337.5 86.1 337.4 87.4 337.0 88.7 336.5 89.8 335.7 90.9 334.8 91.8 333.7 92.5 332.5 93.1 331.3 93.4 330.0 93.5 328.7 93.4 327.5 93.1 326.3 92.5 325.2 91.8 324.3 90.9 323.5 89.8 323.0 88.7 322.6 87.4 322.5 86.1 322.6 84.8 322.9 83.6 323.4 82.4 324.1 81.3 325.0 80.4 navy
arrow 324.1 81.3 326.1 79.6 navy
text 330 96.4 "d" center size=7.2
arrow 249.5 23.5 320 64.2 navy
text 281.8 47 "." center size=7.2
arrow 341 70 398.4 70 navy
text 370 72.9 "ε" center size=7.2
circle 60 70 11 thin fill=blue
text 60 67.2 "q_{0}" center bold size=7.4
circle 150 70 11 thin fill=blue
text 150 67.2 "q_{1}" center bold size=7.4
circle 240 70 11 thin fill=blue
text 240 67.2 "q_{2}" center bold size=7.4
circle 330 70 11 thin fill=blue
text 330 67.2 "q_{3}" center bold size=7.4
circle 410 70 11 thin fill=green
circle 410 70 8.6 thin
text 410 67.2 "q_{5}" center bold size=7.4
circle 240 18 11 thin fill=blue
text 240 15.2 "q_{4}" center bold size=7.4
arrow 33 70 48.4 70 navy
text 40 73.4 "start" center italic size=6.6
:::

## 1.6.1 Epsilon-closures

**ECLOSE(q)** is the set of all states that can be reached from q by arcs with the label ε only, and q itself.

**Basis:** q is in ECLOSE(q). **Induction:** if p is in ECLOSE(q) and there is an ε-arc from p to r, then r is in ECLOSE(q). For a set S of states, ECLOSE(S) is the union of the closures of its states.

In the decimal number example: ECLOSE(q_{0}) = {q_{0}, q_{1}}, ECLOSE(q_{3}) = {q_{3}, q_{5}}, and all others contain only the state itself.

**Extended transition function.** Basis: **δ^{*}(q, ε) = ECLOSE(q)**. Induction, w = xa: let δ^{*}(q, x) = {p_{1}, …, p_{k}}. Take the union of all δ(p_{i}, a) = {r_{1}, …, r_{m}}. Then **δ^{*}(q, w) = ECLOSE({r_{1}, …, r_{m}})**.

**Language:** L(A) = {w | δ^{*}(q_{0}, w) ∩ F ≠ ∅}, as before.

:::note Example 15 (Processing 5.6)
**Question.** Compute δ^{*}(q_{0}, 5.6) for the ε-NFA of decimal numbers.

**Solution.**

1. δ^{*}(q_{0}, ε) = ECLOSE(q_{0}) = {q_{0}, q_{1}}
2. Symbol 5: δ(q_{0}, 5) ∪ δ(q_{1}, 5) = {q_{1}, q_{4}}. The closure adds nothing: {q_{1}, q_{4}}
3. Symbol "." : δ(q_{1}, .) ∪ δ(q_{4}, .) = {q_{2}, q_{3}}. Closure: {q_{2}, q_{3}, q_{5}}. So "5." is already accepted.
4. Symbol 6: δ(q_{2}, 6) ∪ δ(q_{3}, 6) ∪ δ(q_{5}, 6) = {q_{3}}. Closure: {q_{3}, q_{5}}

q_{5} is final: 5.6 is **accepted**.
:::

## 1.6.2 Eliminating epsilon-transitions

Given an ε-NFA E = (Q_{E}, Σ, δ_{E}, q_{0}, F_{E}) we build a DFA D = (Q_{D}, Σ, δ_{D}, q_{D}, F_{D}):

1. **Q_{D}:** sets of states of E that are ε-closed (S = ECLOSE(S)).
2. **Start state: q_{D} = ECLOSE(q_{0})**.
3. **F_{D}:** all sets that contain at least one state of F_{E}.
4. **δ_{D}(S, a):** let S = {p_{1}, …, p_{k}}. Compute the union of all δ_{E}(p_{i}, a) = {r_{1}, …, r_{m}}. Then **δ_{D}(S, a) = ECLOSE({r_{1}, …, r_{m}})**.

**Theorem 3.** A language L is accepted by some ε-NFA if and only if L is accepted by some DFA.

**Proof.** *If:* add δ(q, ε) = ∅ for all states of the DFA; this is an ε-NFA. *Only if:* with the construction above we show by induction on |w| that δ_{E}^{*}(q_{0}, w) = δ_{D}^{*}(q_{D}, w). **Basis:** for w = ε both are ECLOSE(q_{0}). **Induction:** w = xa, and both functions give the same set {p_{1}, …, p_{k}} for x. For the symbol a both take the union of the δ_{E}(p_{i}, a) and then the closure. So the sets are equal for w too. E and D accept when this set has a state of F_{E}, so L(E) = L(D). ∎

:::note Example 16 (ε-NFA for a^{*}b^{*}c^{*})
**Question.** Convert this ε-NFA to a DFA.

| δ | ε | a | b | c |
|---|---|---|---|---|
| → p | {q} | {p} | ∅ | ∅ |
| q | {r} | ∅ | {q} | ∅ |
| \* r | ∅ | ∅ | ∅ | {r} |

**Solution.** **Closures:** ECLOSE(p) = {p, q, r}, ECLOSE(q) = {q, r}, ECLOSE(r) = {r}.

**Start state:** ECLOSE(p) = {p, q, r} = A.

- A on a: δ(p, a) ∪ δ(q, a) ∪ δ(r, a) = {p}; closure {p, q, r} = A
- A on b: {q}; closure {q, r} = B
- A on c: {r}; closure {r} = C
- B on a: ∅ = D. B on b: {q}, closure B. B on c: C
- C on a: D. C on b: D. C on c: C

| δ | name | a | b | c |
|---|---|---|---|---|
| → \* {p, q, r} | A | A | B | C |
| \* {q, r} | B | D | B | C |
| \* {r} | C | D | D | C |
| ∅ | D | D | D | D |

All sets with r are final: A, B and C. D = ∅ is the dead state.
:::

:::fig ε-NFA for a*b*c*
type: draw
size: 460 56.4
pline 103.9 27.6 105.0 28.4 105.9 29.3 106.6 30.4 107.1 31.6 107.4 32.8 107.5 34.1 107.4 35.4 107.0 36.7 106.5 37.8 105.7 38.9 104.8 39.8 103.7 40.5 102.5 41.1 101.3 41.4 100.0 41.5 98.7 41.4 97.5 41.1 96.3 40.5 95.2 39.8 94.3 38.9 93.5 37.8 93.0 36.7 92.6 35.4 92.5 34.1 92.6 32.8 92.9 31.6 93.4 30.4 94.1 29.3 95.0 28.4 navy
arrow 94.1 29.3 96.1 27.6 navy
text 100 44.4 "a" center size=7.2
arrow 111 18 208.4 18 navy
text 160 20.9 "ε" center size=7.2
pline 223.9 27.6 225.0 28.4 225.9 29.3 226.6 30.4 227.1 31.6 227.4 32.8 227.5 34.1 227.4 35.4 227.0 36.7 226.5 37.8 225.7 38.9 224.8 39.8 223.7 40.5 222.5 41.1 221.3 41.4 220.0 41.5 218.7 41.4 217.5 41.1 216.3 40.5 215.2 39.8 214.3 38.9 213.5 37.8 213.0 36.7 212.6 35.4 212.5 34.1 212.6 32.8 212.9 31.6 213.4 30.4 214.1 29.3 215.0 28.4 navy
arrow 214.1 29.3 216.1 27.6 navy
text 220 44.4 "b" center size=7.2
arrow 231 18 328.4 18 navy
text 280 20.9 "ε" center size=7.2
pline 343.9 27.6 345.0 28.4 345.9 29.3 346.6 30.4 347.1 31.6 347.4 32.8 347.5 34.1 347.4 35.4 347.0 36.7 346.5 37.8 345.7 38.9 344.8 39.8 343.7 40.5 342.5 41.1 341.3 41.4 340.0 41.5 338.7 41.4 337.5 41.1 336.3 40.5 335.2 39.8 334.3 38.9 333.5 37.8 333.0 36.7 332.6 35.4 332.5 34.1 332.6 32.8 332.9 31.6 333.4 30.4 334.1 29.3 335.0 28.4 navy
arrow 334.1 29.3 336.1 27.6 navy
text 340 44.4 "c" center size=7.2
circle 100 18 11 thin fill=blue
text 100 15.2 "p" center bold size=7.4
circle 220 18 11 thin fill=blue
text 220 15.2 "q" center bold size=7.4
circle 340 18 11 thin fill=green
circle 340 18 8.6 thin
text 340 15.2 "r" center bold size=7.4
arrow 73 18 88.4 18 navy
text 80 21.4 "start" center italic size=6.6
:::

:::fig DFA for a*b*c* (D is the dead state)
type: draw
size: 460 120.9
pline 73.9 85.6 75.0 86.4 75.9 87.3 76.6 88.4 77.1 89.6 77.4 90.8 77.5 92.1 77.4 93.4 77.0 94.7 76.5 95.8 75.7 96.9 74.8 97.8 73.7 98.5 72.5 99.1 71.3 99.4 70.0 99.5 68.7 99.4 67.5 99.1 66.3 98.5 65.2 97.8 64.3 96.9 63.5 95.8 63.0 94.7 62.6 93.4 62.5 92.1 62.6 90.8 62.9 89.6 63.4 88.4 64.1 87.3 65.0 86.4 navy
arrow 64.1 87.3 66.1 85.6 navy
text 70 102.4 "a" center size=7.2
arrow 81 76 188.4 76 navy
text 135 78.9 "b" center size=7.2
pline 83.0 81.7 89.5 84.3 96.0 86.8 102.5 89.1 109.0 91.3 115.5 93.3 122.0 95.2 128.5 96.9 135.0 98.5 141.5 99.9 148.0 101.2 154.5 102.3 161.0 103.3 167.5 104.1 174.0 104.8 180.5 105.3 187.0 105.7 193.5 105.9 200.0 106 206.5 105.9 213.0 105.7 219.5 105.3 226.0 104.8 232.5 104.1 239.0 103.3 245.5 102.3 252.0 101.2 258.5 99.9 265.0 98.5 271.5 96.9 278.0 95.2 284.5 93.3 291.0 91.3 297.5 89.1 304.0 86.8 310.5 84.3 navy
arrow 297.5 89.1 317 81.7 navy
text 200 108.9 "c" center size=7.2
arrow 210 71.5 319.4 22.7 navy
text 270.6 52.1 "a" center size=7.2
pline 193.0 68.3 191.8 67.9 190.6 67.4 189.6 66.6 188.7 65.7 188.0 64.6 187.4 63.4 187.1 62.2 187.0 60.9 187.2 59.6 187.5 58.3 188.1 57.2 188.8 56.1 189.7 55.2 190.8 54.5 192.0 53.9 193.2 53.6 194.5 53.5 195.8 53.6 197.0 53.9 198.2 54.4 199.3 55.2 200.2 56.1 201.0 57.1 201.5 58.3 201.9 59.5 202.0 60.8 201.9 62.1 201.6 63.4 201.1 64.6 navy
arrow 201.6 63.4 200.4 65.6 navy
text 186.3 48.1 "b" center size=7.2
arrow 211 76 318.4 76 navy
text 265 78.9 "c" center size=7.2
arrow 330 65 330 29.6 navy
text 343.1 44.4 "a, b" center size=7.2
pline 333.9 85.6 335.0 86.4 335.9 87.3 336.6 88.4 337.1 89.6 337.4 90.8 337.5 92.1 337.4 93.4 337.0 94.7 336.5 95.8 335.7 96.9 334.8 97.8 333.7 98.5 332.5 99.1 331.3 99.4 330.0 99.5 328.7 99.4 327.5 99.1 326.3 98.5 325.2 97.8 324.3 96.9 323.5 95.8 323.0 94.7 322.6 93.4 322.5 92.1 322.6 90.8 322.9 89.6 323.4 88.4 324.1 87.3 325.0 86.4 navy
arrow 324.1 87.3 326.1 85.6 navy
text 330 102.4 "c" center size=7.2
pline 339.6 14.1 340.4 13 341.3 12.1 342.4 11.4 343.6 10.9 344.8 10.6 346.1 10.5 347.4 10.6 348.7 11 349.8 11.5 350.9 12.3 351.8 13.2 352.5 14.3 353.1 15.5 353.4 16.7 353.5 18 353.4 19.3 353.1 20.5 352.5 21.7 351.8 22.8 350.9 23.7 349.8 24.5 348.7 25 347.4 25.4 346.1 25.5 344.8 25.4 343.6 25.1 342.4 24.6 341.3 23.9 340.4 23 navy
arrow 341.3 23.9 339.6 21.9 navy
text 370.9 15.4 "a, b, c" center size=7.2
circle 70 76 11 thin fill=green
circle 70 76 8.6 thin
text 70 73.2 "A" center bold size=7.4
circle 200 76 11 thin fill=green
circle 200 76 8.6 thin
text 200 73.2 "B" center bold size=7.4
circle 330 76 11 thin fill=green
circle 330 76 8.6 thin
text 330 73.2 "C" center bold size=7.4
circle 330 18 11 thin fill=grey
text 330 15.2 "D" center bold size=7.4
arrow 43 76 58.4 76 navy
text 50 79.4 "start" center italic size=6.6
:::

:::note Example 17 (ε-NFA with a cycle)
**Question.** Compute the closures of this ε-NFA, convert it to a DFA and describe the language.

| δ | ε | 0 | 1 |
|---|---|---|---|
| → p | {q} | {p} | ∅ |
| q | ∅ | {r} | {q} |
| \* r | {p} | ∅ | {r} |

**Solution.** **Closures:** ECLOSE(p) = {p, q}. ECLOSE(q) = {q}. ECLOSE(r) = {r, p, q}: from r to p, and from p to q.

**Start state:** {p, q} = A.

- A on 0: δ(p, 0) ∪ δ(q, 0) = {p, r}; closure {p, q, r} = B
- A on 1: δ(p, 1) ∪ δ(q, 1) = {q}; closure {q} = C
- B on 0: {p} ∪ {r} = {p, r}; closure B. B on 1: {q} ∪ {r}; closure of {q, r} = {p, q, r} = B
- C on 0: {r}; closure B. C on 1: {q}; closure C

| δ | name | 0 | 1 |
|---|---|---|---|
| → {p, q} | A | B | C |
| \* {p, q, r} | B | B | B |
| {q} | C | B | C |

**Language:** from A and from C the symbol 0 leads to B, and B is never left. The symbol 1 does not help. So L = all strings with **at least one 0**.
:::

:::fig ε-NFA of the example
type: draw
size: 460 75.5
arrow 111 37.1 208.4 37.1 navy
text 160 40 "ε" center size=7.2
pline 103.9 46.7 105.0 47.5 105.9 48.4 106.6 49.5 107.1 50.7 107.4 51.9 107.5 53.2 107.4 54.5 107.0 55.8 106.5 56.9 105.7 58 104.8 58.9 103.7 59.6 102.5 60.2 101.3 60.5 100.0 60.6 98.7 60.5 97.5 60.2 96.3 59.6 95.2 58.9 94.3 58 93.5 56.9 93.0 55.8 92.6 54.5 92.5 53.2 92.6 51.9 92.9 50.7 93.4 49.5 94.1 48.4 95.0 47.5 navy
arrow 94.1 48.4 96.1 46.7 navy
text 100 63.5 "0" center size=7.2
arrow 231 37.1 328.4 37.1 navy
text 280 40 "0" center size=7.2
pline 223.9 46.7 225.0 47.5 225.9 48.4 226.6 49.5 227.1 50.7 227.4 51.9 227.5 53.2 227.4 54.5 227.0 55.8 226.5 56.9 225.7 58 224.8 58.9 223.7 59.6 222.5 60.2 221.3 60.5 220.0 60.6 218.7 60.5 217.5 60.2 216.3 59.6 215.2 58.9 214.3 58 213.5 56.9 213.0 55.8 212.6 54.5 212.5 53.2 212.6 51.9 212.9 50.7 213.4 49.5 214.1 48.4 215.0 47.5 navy
arrow 214.1 48.4 216.1 46.7 navy
text 220 63.5 "1" center size=7.2
pline 328.0 32.9 322.0 31 316.0 29.2 310.0 27.5 304.0 25.9 298.0 24.4 292.0 23 286.0 21.8 280.0 20.6 274.0 19.6 268.0 18.6 262.0 17.8 256.0 17.1 250.0 16.5 244.0 16 238.0 15.6 232.0 15.3 226.0 15.2 220.0 15.1 214.0 15.2 208.0 15.3 202.0 15.6 196.0 16 190.0 16.5 184.0 17.1 178.0 17.8 172.0 18.6 166.0 19.6 160.0 20.6 154.0 21.8 148.0 23 142.0 24.4 136.0 25.9 130.0 27.5 124.0 29.2 118.0 31 navy
arrow 130 27.5 112 32.9 navy
text 220 7 "ε" center size=7.2
pline 343.9 46.7 345.0 47.5 345.9 48.4 346.6 49.5 347.1 50.7 347.4 51.9 347.5 53.2 347.4 54.5 347.0 55.8 346.5 56.9 345.7 58 344.8 58.9 343.7 59.6 342.5 60.2 341.3 60.5 340.0 60.6 338.7 60.5 337.5 60.2 336.3 59.6 335.2 58.9 334.3 58 333.5 56.9 333.0 55.8 332.6 54.5 332.5 53.2 332.6 51.9 332.9 50.7 333.4 49.5 334.1 48.4 335.0 47.5 navy
arrow 334.1 48.4 336.1 46.7 navy
text 340 63.5 "1" center size=7.2
circle 100 37.1 11 thin fill=blue
text 100 34.3 "p" center bold size=7.4
circle 220 37.1 11 thin fill=blue
text 220 34.3 "q" center bold size=7.4
circle 340 37.1 11 thin fill=green
circle 340 37.1 8.6 thin
text 340 34.3 "r" center bold size=7.4
arrow 73 37.1 88.4 37.1 navy
text 80 40.5 "start" center italic size=6.6
:::

# 1.7 DFA, NFA and ε-NFA Compared

| Point | DFA | NFA | ε-NFA |
|---|---|---|---|
| **δ gives** | One state | A set of states | A set of states |
| **Domain of δ** | Q × Σ | Q × Σ | Q × (Σ ∪ {ε}) |
| **Arcs per symbol** | Exactly one | None, one or many | None, one or many, and ε |
| **Accepts if** | The last state is final | One of the last states is final | One of the last states is final |
| **Design** | Sometimes long | Easier | Easiest for joining parts |
| **Simulation** | Fast: one table look-up per symbol | Slower: a set of states | Slower: a set and its closure |
| **Power** | Regular languages | The same | The same |

:::note Common mistakes in this module
- Forgetting a transition in a DFA. Every state needs exactly one arc for every symbol; use a dead state.
- Writing ∅ and {ε} as the same language.
- Saying that an NFA accepts only if all paths end in a final state. One path is enough.
- Making a set final only if all its states are final. One final state in the set is enough.
- Forgetting that ∅ is also a state in the subset construction, a dead state.
- Taking the closure before reading the symbol but not after it. The closure is needed after every step.
- Using {q_{0}} instead of ECLOSE(q_{0}) as start state.
- Forgetting to test ε: it is accepted only if the start state is final.
:::

# 1.8 Practice (with answers)

:::panel
1. How many strings of length 4 are there over {0, 1}? **Answer:** 16
2. Write all strings over {a, b} of length at most 1. **Answer:** ε, a, b
3. How many states has the smallest DFA for "contains 110"? **Answer:** 4
4. What does the DFA for divisibility by 3 do with 10101 (= 21)? **Answer:** it ends in q_{0}: accepted
5. How many states does a DFA need for "the number of a's is divisible by 5"? **Answer:** 5
6. In the NFA for strings that end with 01, which set is reached by 1101? **Answer:** {q_{0}, q_{2}}
7. How many subsets has a set of 5 NFA states? **Answer:** 32
8. What is ECLOSE(q) if q has no ε-arc? **Answer:** {q}
9. How many states needs a DFA for "the fourth symbol from the end is 1"? **Answer:** 16
10. For the keywords ten and net: which state is reached by "xten"? **Answer:** {1, 4, 5}
11. Is every DFA an NFA? **Answer:** yes, each set has exactly one state
:::

# Quick Revision

:::panel
- Alphabet, string, ε, length, Σ^{k}, Σ^{*}, Σ^{+}, concatenation, language, problem = membership in a language.
- DFA = (Q, Σ, δ, q_{0}, F), δ: Q × Σ → Q. L(A) = {w | δ^{*}(q_{0}, w) ∈ F}.
- δ^{*}(q, ε) = q, δ^{*}(q, xa) = δ(δ^{*}(q, x), a).
- Design: decide what to remember; one state for each possibility.
- NFA: δ gives a set. Accept if δ^{*}(q_{0}, w) ∩ F ≠ ∅.
- Subset construction: DFA state = set of NFA states; union of the transitions; final if it contains a final state.
- Worst case: NFA with n + 1 states, DFA with 2^{n} states (n-th symbol from the end).
- Text search: start state with a loop on all symbols, one chain for each keyword.
- ε-NFA: moves without input. ECLOSE(q): all states reached by ε-arcs.
- Conversion: start = ECLOSE(q_{0}); after every symbol take the closure.
- DFA, NFA and ε-NFA accept the same languages: the regular languages.
:::

# 1.9 Important Exam Questions

:::panel
1. Define alphabet, string, power of an alphabet, concatenation and language with examples.
2. What is a finite automaton? Explain with the example of a switch. Where are finite automata used?
3. Define a DFA. Explain transition diagram, transition table and the extended transition function.
4. Design a DFA for strings with an even number of 0s and an even number of 1s and show its working on a string.
5. Design DFAs for: strings that end with abb; strings that contain 01; strings that do not contain 110.
6. Design a DFA for binary numbers divisible by 3.
7. Define an NFA and its language. Show how an NFA processes a string.
8. Explain the subset construction. Convert a given NFA to a DFA.
9. Prove that a language is accepted by a DFA if and only if it is accepted by an NFA.
10. Explain the bad case for the subset construction.
11. Explain the use of finite automata in text search.
12. Define ε-NFA and ε-closure. Design an ε-NFA for decimal numbers.
13. Explain the elimination of ε-transitions and convert a given ε-NFA to a DFA.
14. Compare DFA, NFA and ε-NFA.
:::
