---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with proofs, diagrams and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Finite Automata

## Alphabets, strings and languages :: Define alphabet, string, length, power of an alphabet, concatenation, language and problem, with examples. [6 marks]

@1 sec 1.2

**Example.** Let Σ = {a, b, c}, x = ab and y = ca. (a) How many strings are in Σ^{3}? (b) How many strings have at most 3 symbols? (c) Write xy, yx, x^{2} and xε. (d) Is {a, ab, ε} a language over Σ? (e) Is ∅ a language?

@1 ex 1 skip 1

@no 1

## Finite automata and their uses :: What is a finite automaton? Explain it with simple examples. Where are finite automata used? What are structural representations? [7 marks]

@1 sec 1.1

**Structural representations**

@1 sec 1.1.1

**Automata and complexity**

@1 sec 1.1.2

## Deterministic finite automaton :: Define a DFA. Explain the transition diagram, the transition table, the extended transition function and the language of a DFA. [7 marks]

@1 sec 1.3

**Notations**

@1 sec 1.3.1

@drop :::fig DFA for strings that contain 01

**Extended transition function**

@1 sec 1.3.2

@drop :::fig DFA for an even number of 0s

@no 2

@no 3

## DFA: even number of 0s and even number of 1s :: Design a DFA for the strings over {0, 1} with an even number of 0s and an even number of 1s. Show its working on 110101. [8 marks]

@1 ex 3 skip 1

@1 fig DFA for an even number of 0s

## DFA: contains 01, ends with abb :: Design DFAs for (a) strings over {0, 1} that contain 01, (b) strings over {a, b} that end with abb. [8 marks]

**(a) Strings that contain 01**

@1 ex 2 skip 1

@1 fig DFA for strings that contain 01

**(b) Strings that end with abb**

@1 ex 4 skip 1

@1 fig DFA for strings that end with abb

## DFA: binary numbers divisible by 3 :: Design a DFA that accepts the binary numbers divisible by 3. [7 marks]

@1 ex 5 skip 1

@1 fig DFA for binary numbers divisible by 3

## DFA: two more designs :: Design DFAs for (a) strings over {0, 1} that do not contain 110, (b) strings over {a, b} that begin with a and end with b. [8 marks]

**(a) No 110**

@1 ex 6 skip 1

@1 fig DFA for strings that do not contain 110

**(b) Begin with a, end with b**

@1 ex 7 skip 1

@1 fig DFA for strings that begin with a

## Nondeterministic finite automaton :: Define an NFA, its extended transition function and its language. Give an NFA for the strings that end with 01 and show how it reads 00101. [8 marks]

@1 sec 1.4

@drop :::fig NFA for strings that end with 01

@drop :::fig The states of the NFA

**Extended transition function and language**

@1 sec 1.4.1

**Example: strings that end with 01**

@1 ex 9 skip 1

@1 fig NFA for strings that end with 01

@1 fig The states of the NFA

@no 9

## Subset construction :: Explain the subset construction. Convert the NFA for the strings that end with 01 to a DFA. [8 marks]

@1 sec 1.4.2

@drop :::fig The DFA made by the subset

@drop :::fig NFA of the example

@drop :::fig The DFA of the example

**Example: strings that end with 01**

@1 fig NFA for strings that end with 01

@1 ex 10 skip 1

@1 fig The DFA made by the subset

@no 10

@no 11

## NFA to DFA: solved problem :: Convert the NFA given by the table to an equivalent DFA and describe its language. [9 marks]

@1 ex 11 skip 1

@sub one state (module 2 shows how) => one state

@1 fig NFA of the example

@1 fig The DFA of the example

## DFA and NFA accept the same languages :: Prove that a language is accepted by a DFA if and only if it is accepted by an NFA. What is the bad case for the subset construction? [8 marks]

@1 sec 1.4.3

**A bad case**

@1 sec 1.4.4

**Example: n = 3**

@1 ex 12 skip 1

@no 12

## Text search with finite automata :: How are finite automata used to search for words in a text? Construct the automaton for the keywords ten and net. [8 marks]

@1 sec 1.5

**The DFA for ten and net**

@1 ex 13 skip 1

@no 13

## Epsilon-NFA and epsilon-closure :: Define an ε-NFA and the ε-closure of a state. Design an ε-NFA for decimal numbers and process 5.6 with it. [9 marks]

@1 sec 1.6

@drop :::fig ε-NFA for decimal numbers

**ε-NFA for decimal numbers**

@1 ex 14 skip 1

@1 fig ε-NFA for decimal numbers

**ε-closure**

@1 sec 1.6.1

**Processing 5.6**

@1 ex 15 skip 1

@no 14

@no 15

## Elimination of epsilon-transitions :: Explain how an ε-NFA is converted to a DFA. Convert the ε-NFA for a^{*}b^{*}c^{*}. [9 marks]

@1 sec 1.6.2

@drop :::fig ε-NFA for a*b*c*

@drop :::fig DFA for a*b*c*

@drop :::fig ε-NFA of the example

**Example: a^{*}b^{*}c^{*}**

@1 fig ε-NFA for a*b*c*

@1 ex 16 skip 1

@1 fig DFA for a*b*c*

@no 16

@no 17

## DFA, NFA and epsilon-NFA compared :: Compare DFA, NFA and ε-NFA. [5 marks]

@1 sec 1.7

@drop :::note Common mistakes

# Module 2: Regular Expressions and Regular Languages

## Regular expressions :: Define regular expressions. Explain the operators on languages and their precedence, with examples. [7 marks]

@2 sec 2.1

**The operators**

@2 sec 2.1.1

**Example.** L = {0, 11}, M = {ε, 01}

@2 ex 1 skip 1

**Building regular expressions**

@2 sec 2.1.2

**Example.** The language of 01^{*} + 1

@2 ex 2 skip 1

@no 1

@no 2

@no 3

## Writing regular expressions :: Write regular expressions for the following languages. [7 marks]

@2 ex 3 skip 1

## From DFA to regular expression :: Explain the method of eliminating states. Use it for the DFA of the binary numbers divisible by 3. [9 marks]

@2 sec 2.2

@sub Module 1 showed => We already know

@2 sec 2.2.1

@drop :::fig State elimination for binary

@drop :::fig State elimination for the three

@drop :::fig State elimination with two

**Example: binary numbers divisible by 3.** δ(q_{0}, 0) = q_{0}, δ(q_{0}, 1) = q_{1}, δ(q_{1}, 0) = q_{2}, δ(q_{1}, 1) = q_{0}, δ(q_{2}, 0) = q_{1}, δ(q_{2}, 1) = q_{2}. Start and accepting state: q_{0}.

@2 ex 4 skip 1

@2 fig State elimination for binary

@no 4

@no 5

@no 6

## State elimination: solved problems :: Find regular expressions for (a) a DFA with three states, (b) an NFA with two accepting states. [9 marks]

**(a)**

@2 ex 5 skip 1

@2 fig State elimination for the three

**(b)**

@2 ex 6 skip 1

@2 fig State elimination with two

## From regular expression to epsilon-NFA :: Prove that every language defined by a regular expression is accepted by a finite automaton. [8 marks]

@2 sec 2.2.2

@drop :::fig ε-NFA for (a + b)*ab

@drop :::fig ε-NFA for 01* + 1

@no 7

@no 8

## Regular expression to epsilon-NFA: solved problems :: Construct ε-NFAs for (a) (a + b)^{*}ab, (b) 01^{*} + 1. [8 marks]

**(a)**

@2 ex 7 skip 1

@2 fig ε-NFA for (a + b)*ab

**(b)**

@2 ex 8 skip 1

@2 fig ε-NFA for 01* + 1

## Applications of regular expressions :: Explain the applications of regular expressions: UNIX notation, lexical analysis and finding patterns in text. [8 marks]

**Regular expressions in UNIX**

@2 sec 2.3.1

**Lexical analysis**

@2 sec 2.3.2

**Finding patterns in text**

@2 sec 2.3.3

**Examples:** (a) a time in the form hh:mm, (b) an Indian PIN code, (c) a seat number of the form 1AB22CS045

@2 ex 9 skip 1

@no 9

## Pumping lemma for regular languages :: State and prove the pumping lemma for regular languages. How is it used? [9 marks]

@2 sec 2.4

@2 sec 2.4.1

**How to use the lemma**

@2 sec 2.4.2

@no 10

@no 11

@no 12

@no 13

@no 14

## Languages that are not regular :: Prove that these languages are not regular: (a) 0^{m}1^{m} with m ≥ 1, (b) ww^{R}, (c) 0^{i}1^{j} with i > j. [9 marks]

**(a)**

@2 ex 10 skip 1

**(b)**

@2 ex 11 skip 1

**(c)**

@2 ex 12 skip 1

## Languages that are not regular: primes, squares, equal numbers :: Prove that these languages are not regular: (a) 1^{p} with p prime, (b) 0^{s} with s a perfect square, (c) strings with equally many 0s and 1s. [9 marks]

**(a)**

@2 ex 13 skip 1

**(b)**

@2 ex 14 skip 1

**(c)**

@2 ex 17 skip 1

## Closure properties :: Show that the regular languages are closed under union, concatenation, star, complement, intersection and difference. [9 marks]

@2 sec 2.5

**Union, concatenation and star**

@2 sec 2.5.1

**Complement**

@2 sec 2.5.2

@sub in module 1 was made => was made

**Intersection**

@2 sec 2.5.3

@drop :::fig Product automaton

**Difference**

@2 sec 2.5.4

@no 15

## Product automaton :: Construct a DFA for L ∩ M: L = strings over {0, 1} with an even number of 0s, M = strings that end with 1. [7 marks]

@2 ex 15 skip 1

@2 fig Product automaton

## Reversal, homomorphism and inverse homomorphism :: Prove that the regular languages are closed under reversal, homomorphism and inverse homomorphism. [9 marks]

**Reversal**

@2 sec 2.5.5

**Homomorphism and inverse homomorphism**

@2 sec 2.5.6

**Example.** L = strings with an even number of 0s, h(a) = 01, h(b) = 00. Find h^{–1}(L).

@2 ex 16 skip 1

@no 16

## Table-filling algorithm and minimization :: When are two states equivalent? Explain the table-filling algorithm and the minimization of a DFA. [8 marks]

**Equivalent states**

@2 sec 2.6.1

**Table-filling algorithm**

@2 sec 2.6.2

**Minimization**

@2 sec 2.6.3

@drop :::fig The minimum-state DFA

@drop :::fig The minimum-state DFA for strings

@no 18

@no 19

## Minimize a DFA with eight states :: Minimize the DFA given by the table. [10 marks]

@2 ex 18 skip 1

@2 fig The minimum-state DFA

## Equivalence of two DFAs :: How do we test whether two DFAs accept the same language? Test the DFA with the states A (start, accepting), B and the DFA with the states C (start, accepting), D, E (accepting), F. Every symbol leads A → B → A and C → D → E → F → C. [7 marks]

@2 sec 2.6.4

@drop :::fig Two DFA

**The two given DFAs**

@2 fig Two DFA

@2 ex 20 skip 1

@no 20

# Module 3: Context-Free Grammars and Pushdown Automata

## Context-free grammar and derivations :: Define a context-free grammar. Explain recursive inference, leftmost and rightmost derivation for the string (a + b1)*a. [9 marks]

@3 sec 3.1

@3 sec 3.1.2

**Derivations**

@3 sec 3.1.3

**Example: (a + b1)\*a**

@3 ex 1 skip 1

**The language of a grammar**

@3 sec 3.1.4

@no 1

@no 2

## Grammar for palindromes :: Write a grammar for the palindromes over {0, 1} and prove that it is correct. [8 marks]

@3 sec 3.1.1

**Proof**

@3 ex 2 skip 1

## Designing grammars :: Write context-free grammars for the following languages. [8 marks]

@3 sec 3.1.5

@3 ex 3 skip 1

@no 3

## Parse trees :: What is a parse tree? Draw parse trees with examples. Show that recursive inference, derivations and parse trees are equivalent. [9 marks]

@3 sec 3.2

**Inference, derivations and parse trees**

@3 sec 3.2.1

## Ambiguity :: Define an ambiguous grammar. Show that the expression grammar E → I | E + E | E*E | (E) is ambiguous. [7 marks]

@3 sec 3.3

@drop :::fig Two parse trees for a + a*a

**The expression grammar**

@3 ex 4 skip 1

@3 fig Two parse trees for a + a*a

@no 4

## Removing ambiguity :: How is the ambiguity of the expression grammar removed? Write the new grammar and derive a + a*a. [8 marks]

@3 sec 3.3.1

@drop :::fig The only parse tree

@drop :::fig Two parse trees for i i a

**Derivation of a + a\*a**

@3 ex 5 skip 1

@3 fig The only parse tree

@no 5

@no 6

@no 7

## The dangling else :: (a) Show that S → iS | iSeS | a is ambiguous and repair it. (b) Is S → aSbS | bSaS | ε ambiguous? [8 marks]

**(a)**

@3 ex 6 skip 1

@3 fig Two parse trees for i i a

**(b)**

@3 ex 7 skip 1

## Inherent ambiguity :: What is an inherently ambiguous language? Explain with an example. [5 marks]

@3 sec 3.3.2

## Pushdown automaton :: Define a pushdown automaton. Explain its model, its moves and the instantaneous descriptions. [8 marks]

@3 sec 3.4

**Formal definition**

@3 sec 3.4.1

@drop :::fig PDA for 0

**Instantaneous descriptions**

@3 sec 3.4.2

@drop :::fig PDA for the language of all ww

@drop :::fig PDA for strings with equally

@sub For the PDA above with => For the PDA of 0^{n}1^{n} in the next question, with

@no 8

@no 9

@no 10

@no 11

## PDA for 0^{n}1^{n} and ww^{R} :: Design PDAs for (a) 0^{n}1^{n} with n ≥ 1, (b) ww^{R}. Show an accepting computation for 0110. [9 marks]

**(a)**

@3 ex 8 skip 1

@3 fig PDA for 0

**(b)**

@3 ex 9 skip 1

@3 fig PDA for the language of all ww

## PDA: two more designs :: Design PDAs for (a) strings with equally many a’s and b’s, with the moves for abba, (b) a^{n}b^{2n} with n ≥ 1, with the moves for aabbbb. [9 marks]

**(a)**

@3 ex 10 skip 1

@3 fig PDA for strings with equally

**(b)**

@3 ex 11 skip 1

## Final state and empty stack :: Explain the two ways in which a PDA accepts. Prove that both describe the same languages. [9 marks]

@3 sec 3.5

**From empty stack to final state**

@3 sec 3.5.1

**From final state to empty stack**

@3 sec 3.5.2

@drop :::fig PDA with empty stack

@no 12

## Empty stack to final state: solved problem :: P_{N} = ({q}, {a, b}, {Z}, δ, q, Z) with δ(q, a, Z) = {(q, ZZ)} and δ(q, b, Z) = {(q, ε)} accepts by empty stack. Which language does it accept? Convert it to a PDA with final state. [6 marks]

@3 ex 12 skip 1

@3 fig PDA with empty stack

## From grammar to PDA :: Explain how a PDA is made from a context-free grammar and prove that it is correct. Convert S → aSb | ab and trace aabb. [9 marks]

@3 sec 3.6

**Construction**

@3 sec 3.6.1

**Example: S → aSb \| ab**

@3 ex 13 skip 1

@no 13

@no 14

## PDA for the expression grammar :: Convert E → I | E + E | E*E | (E), I → a | b to a PDA. Show that a*(b) is accepted. [7 marks]

@3 ex 14 skip 1

## Deterministic PDA :: Define a deterministic PDA. Design a DPDA for wcw^{R}. Why does this not work for ww^{R}? [8 marks]

@3 sec 3.7

@drop :::fig Deterministic PDA

**DPDA for wcw^{R}**

@3 ex 15 skip 1

@3 fig Deterministic PDA

@no 15

## Languages of deterministic PDAs :: How are the languages of DPDAs related to the regular languages, to the context-free languages and to ambiguous grammars? [8 marks]

**DPDAs and regular languages**

@3 sec 3.7.1

**DPDAs and context-free languages**

@3 sec 3.7.2

**DPDAs and ambiguous grammars**

@3 sec 3.7.3

@drop :::note Common mistakes

# Module 4: Properties of Context-Free Languages

## Useless symbols :: What are useless symbols? How are they removed? Apply the method to the given grammar. [7 marks]

@4 sec 4.1

@4 sec 4.1.1

**Example**

@4 ex 1 skip 1

@no 1

## Epsilon-productions :: What are nullable variables? How are ε-productions removed? Apply the method to the given grammar. [8 marks]

@4 sec 4.1.2

**Example**

@4 ex 2 skip 1

@no 2

## Unit productions :: What are unit pairs? Remove the unit productions from E → T | E + T, T → F | T*F, F → I | (E), I → a | b | Ia | Ib | I0 | I1. [8 marks]

@4 sec 4.1.3

**Example**

@4 ex 3 skip 1

@no 3

## Chomsky normal form :: Define the Chomsky normal form. In which order is a grammar simplified? Show that every context-free language without ε has a CNF grammar. [8 marks]

**The safe order**

@4 sec 4.1.4

**Chomsky normal form**

@4 sec 4.1.5

@drop :::fig CNF parse tree

@no 4

@no 5

@no 6

## Conversion to CNF with all steps :: Convert the given grammar to Chomsky normal form. [10 marks]

@4 ex 4 skip 1

## Conversion to CNF: nullable start symbol :: Convert the given grammar to Chomsky normal form. [8 marks]

@4 ex 5 skip 1

## CNF for palindromes :: Find a CNF grammar for S → aSa | bSb | a | b | aa | bb. Draw the parse tree of ababa. [7 marks]

@4 ex 6 skip 1

@4 fig CNF parse tree

## Pumping lemma for context-free languages :: State and prove the pumping lemma for context-free languages. [10 marks]

@4 sec 4.2

**The size of parse trees**

@4 sec 4.2.1

**The lemma**

@4 sec 4.2.2

## a^{m}b^{m}c^{m} is not context-free :: How is the pumping lemma used? Prove that a^{m}b^{m}c^{m} with m ≥ 1 is not context-free. [8 marks]

@4 sec 4.2.3

**Proof for a^{m}b^{m}c^{m}**

@4 ex 7 skip 1

@no 7

@no 8

@no 9

@no 10

## More languages that are not context-free :: Prove that these languages are not context-free: (a) 0^{i}1^{j}2^{i}3^{j} with i, j ≥ 1, (b) ww, (c) a^{i}b^{j}c^{k} with i < j < k. [10 marks]

**(a)**

@4 ex 8 skip 1

**(b)**

@4 ex 9 skip 1

**(c)**

@4 ex 10 skip 1

## Substitution theorem :: Prove the substitution theorem. Use it for union, concatenation, star and homomorphism. [9 marks]

@4 sec 4.3.1

**Applications**

@4 sec 4.3.2

**Example.** L = {a^{n}b^{n}c^{m}d^{m} \| n, m ≥ 1} ∪ {a^{i}b^{j} \| i ≠ j}

@4 ex 11 skip 1

@no 11

## Intersection :: Show that the context-free languages are not closed under intersection. Prove that the intersection of a context-free and a regular language is context-free. [9 marks]

@4 sec 4.3.4

**Example.** The language of all strings over {a, b, c} with equally many a’s, b’s and c’s is not context-free.

@4 ex 12 skip 1

@no 12

## Reversal and inverse homomorphism :: Prove that the context-free languages are closed under reversal and inverse homomorphism. [7 marks]

**Reversal**

@4 sec 4.3.3

**Inverse homomorphism**

@4 sec 4.3.5

## Closure properties compared :: Compare the closure properties of regular and context-free languages. [5 marks]

@4 sec 4.3.6

@drop :::note Common mistakes

# Module 5: Turing Machines and Undecidability

## The hello-world problem :: Show that no program can decide whether a program prints hello, world. [8 marks]

@5 sec 5.1

@5 sec 5.1.1

**The hypothetical tester**

@5 sec 5.1.2

## Reduction :: What is a reduction? Show that the problem "does program Q with input y ever call the function foo?" is undecidable. [8 marks]

@5 sec 5.1.3

**The problem calls foo**

@5 ex 1 skip 1

@no 1

## Turing machine :: Define a Turing machine. Explain the model, the moves, the instantaneous descriptions and the language of a Turing machine. [10 marks]

@5 sec 5.2

**Model and definition**

@5 sec 5.2.1

**Instantaneous descriptions**

@5 sec 5.2.2

@drop :::fig Turing machine for 0

**The language of a Turing machine**

@5 sec 5.2.3

@no 2

## Turing machine for 0^{n}1^{n} :: Design a Turing machine for 0^{n}1^{n} with n ≥ 1. Draw the diagram and show the moves for 0011. [10 marks]

@5 ex 2 skip 1

@5 fig Turing machine for 0

## Turing machine for a^{n}b^{n}c^{n} :: Design a Turing machine for a^{n}b^{n}c^{n} with n ≥ 1. [8 marks]

@5 ex 3 skip 1

## Turing machine for palindromes :: Design a Turing machine that accepts the palindromes over {0, 1}. Show its moves for 010. [10 marks]

@5 ex 4 skip 1

@5 fig Turing machine for palindromes

## Addition and subtraction :: Design Turing machines for (a) m + n, (b) the proper subtraction m ∸ n. [10 marks]

@5 sec 5.2.5

@drop :::fig Turing machine for unary

**(a) Addition**

@5 ex 5 skip 1

@5 fig Turing machine for unary

**(b) Proper subtraction**

@5 ex 6 skip 1

@no 5

@no 6

## Programming techniques :: Explain storage in the state, multiple tracks and subroutines. Use the first one for 01^{*} + 10^{*}. [9 marks]

@5 sec 5.3

**Storage in the state**

@5 sec 5.3.1

@5 ex 7 skip 1

**Multiple tracks**

@5 sec 5.3.2

**Subroutines**

@5 sec 5.3.3

@no 7

@no 8

@no 9

## Turing machines for wcw and for multiplication :: (a) Explain a Turing machine with two tracks for wcw. (b) Design a Turing machine that multiplies two numbers with a subroutine. [10 marks]

**(a)**

@5 ex 8 skip 1

**(b)**

@5 ex 9 skip 1

## Multitape Turing machine :: Explain the multitape Turing machine. Prove that it is not stronger than a machine with one tape. [9 marks]

@5 sec 5.4.1

## Nondeterministic Turing machine :: Explain the nondeterministic Turing machine. Prove that a deterministic Turing machine can simulate it. [8 marks]

@5 sec 5.4.2

## Codes and the diagonalization language :: How are Turing machines coded as binary strings? Define L_{d} and prove that it is not recursively enumerable. [10 marks]

@5 sec 5.5

**Strings and codes**

@5 sec 5.5.1

**Diagonalization language**

@5 sec 5.5.2

@no 10

## Code of a Turing machine :: Write the code of M = ({q_{1}, q_{2}}, {0, 1}, {0, 1, B}, δ, q_{1}, B, {q_{2}}) with δ(q_{1}, 0) = (q_{1}, 0, R) and δ(q_{1}, 1) = (q_{2}, 1, R). Which language does it accept? [5 marks]

The rule δ(q_{i}, X_{j}) = (q_{k}, X_{l}, D_{m}) has the code 0^{i}10^{j}10^{k}10^{l}10^{m}, with X_{1} = 0, X_{2} = 1, X_{3} = B, D_{1} = L, D_{2} = R. The codes of the rules are separated by 11.

@5 ex 10 skip 1

## Recursive and recursively enumerable languages :: Define recursive and recursively enumerable languages. Prove the two theorems on their complements. [9 marks]

@5 sec 5.6.1

## Universal Turing machine :: Define the universal language L_{u}. Explain the universal Turing machine. [9 marks]

@5 sec 5.6.2

## Undecidability of L_{u} and the halting problem :: Prove that L_{u} is not recursive. Explain the halting problem. [9 marks]

@5 sec 5.6.3

@sub Then by Theorem 4 its complement would be recursive too => The complement of a recursive language is recursive, so its complement would be recursive too

@sub by Theorem 3 L_{d} => L_{d}

@sub **not RE** (Theorem 5) => **not RE**, because a language is recursive if it and its complement are RE

**The halting problem**

@5 sec 5.6.4
