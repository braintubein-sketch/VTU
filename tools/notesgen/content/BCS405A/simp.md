---
code: BCS405A
subject: Discrete Mathematical Structures
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with proofs, truth tables, diagrams and solved problems. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Fundamentals of Logic

## Connectives, Tautology and Contradiction :: Define statement, tautology and contradiction. Write the truth tables of the connectives. Show that [(p ∨ q) ∧ (p → r) ∧ (q → r)] → r is a tautology. [7 marks]

**Statement:** a declarative sentence that is either true (1) or false (0), but not both.

@1 sec 1.1.2

@1 sec 1.1.3

**The given statement**

@1 ex 3 skip 1

@no 1

@no 2

@no 3

## Truth Values from One Given Fact :: It is known that (p ∧ q) → (r ∨ s) is false. Find the truth values of p, q, r, s and of (a) (p → r) ∨ (q ↔ s), (b) ¬p → (r ∧ q). [6 marks]

@1 ex 2 skip 1

## The Laws of Logic :: Define logical equivalence and state the laws of logic. Prove ¬(p ∧ q) ⇔ ¬p ∨ ¬q with a truth table. [7 marks]

Two statements s_{1} and s_{2} are **logically equivalent**, written **s_{1} ⇔ s_{2}**, when they have the same truth value in every row of the truth table.

@1 sec 1.2.1

**Proof of De Morgan's law**

@1 ex 4 skip 1

@no 4

## Simplify with the Laws of Logic :: Simplify (a) (p ∨ q) ∧ ¬(¬p ∧ q), (b) ¬[¬((p ∨ q) ∧ r) ∨ ¬q], with the names of the laws. (c) Prove that (p → q) ∧ [¬q ∧ (r ∨ ¬q)] ⇔ ¬(q ∨ p). [7 marks]

@1 ex 6 skip 1

**(c)**

@1 ex 7 skip 1

## Converse, Inverse and Contrapositive :: Define the converse, the inverse and the contrapositive of an implication. Write them for "If a number is divisible by 6, then it is divisible by 3". [6 marks]

@1 sec 1.2.2

@drop **NAND and NOR

**The given statement**

@1 ex 5 skip 1

@no 5

@no 6

@no 7

## Switching Networks :: Show how switches in series and in parallel follow the laws of logic. Simplify (p ∨ q ∨ r) ∧ (p ∨ t ∨ ¬q) ∧ (p ∨ ¬t ∨ r). [7 marks]

@1 sec 1.2.3

**The given network**

@1 ex 8 skip 1

@no 8

## Rules of Inference :: When is an argument valid? State the rules of inference. [6 marks]

An **argument** has premises p_{1}, p_{2}, …, p_{n} and a conclusion q. It is **valid** if (p_{1} ∧ p_{2} ∧ … ∧ p_{n}) → q is a **tautology**: whenever all the premises are true, the conclusion is true too.

@1 sec 1.3.1

@no 9

@no 10

@no 11

@no 12

@no 13

## Validity of Arguments :: Establish the validity of these arguments: (a) p → r, ¬p → q, q → s, therefore ¬r → s; (b) p → q, q → (r ∧ s), ¬r ∨ (¬t ∨ u), p ∧ t, therefore u. [7 marks]

**(a)**

@1 ex 10 skip 1

**(b)**

@1 ex 11 skip 1

## An Argument in Words, and an Invalid Argument :: (a) Test: "If Ravi gets the job and works hard, he will be promoted. If he is promoted, he will be happy. He is not happy. So he did not get the job or he did not work hard." (b) Test: p → q, r ∨ q, ¬r ∨ s, therefore p ∨ s. [7 marks]

**(a)**

@1 ex 9 skip 1

**(b)**

@1 ex 13 skip 1

## Proof by Contradiction in Logic :: Use the method of contradiction to show that ¬p ↔ q, q → r, ¬r lead to p. [6 marks]

@1 ex 12 skip 1

## Quantifiers :: Define open statement, universal quantifier and existential quantifier. For all integers let p(x): x > 0, q(x): x is even, r(x): x is a perfect square, s(x): x is divisible by 4. Find the truth values of (a) ∃x q(x), (b) ∀x [r(x) → p(x)], (c) ∀x [s(x) → q(x)], (d) ∃x [p(x) ∧ q(x) ∧ r(x)], (e) ∀x [q(x) → s(x)]. [7 marks]

An **open statement** p(x) has a variable. It becomes true or false when x is replaced by a value of the **universe**.

@1 sec 1.4.1

**The given statements**

@1 ex 14 skip 1

@no 14

## Negation of Quantified Statements :: Write the rules for the negation of quantified statements. Negate (a) ∀x [p(x) → q(x)], (b) ∃x [p(x) ∧ ¬q(x)], (c) ∀x ∃y [(p(x, y) ∧ q(x, y)) → r(x, y)], (d) "All students who study pass", (e) "Some computers are slow and old". [7 marks]

@1 sec 1.4.2

**The given statements**

@1 ex 15 skip 1

@no 15

## Universal Specification and Generalization :: State the rules of universal specification and universal generalization. Prove that ∀x [p(x) → q(x)] and ∀x [q(x) → r(x)] give ∀x [p(x) → r(x)]. [6 marks]

@1 sec 1.5.1

**Proof**

@1 ex 17 skip 1

@no 16

@no 17

## Direct, Indirect and Contradiction Proofs :: Explain the methods of proof. Give (a) a direct proof, (b) an indirect proof, (c) a proof by contradiction of "If n is an odd integer, then n + 11 is an even integer". [8 marks]

@1 sec 1.5.2

**The given theorem**

@1 ex 19 skip 1

@no 18

@no 19

@no 20

@no 21

@no 22

@drop :::note Common mistakes

## More Proofs :: (a) Prove that for odd integers k and l, k + l is even and kl is odd. (b) Prove that for positive real x and y, if xy > 25, then x > 5 or y > 5. [6 marks]

**(a)**

@1 ex 18 skip 1

**(b)**

@1 ex 20 skip 1

# Module 2: Properties of the Integers

## Mathematical Induction :: State the well-ordering principle and the principle of mathematical induction. Prove that 1^{2} + 2^{2} + 3^{2} + … + n^{2} = n(n + 1)(2n + 1)/6. [7 marks]

@2 sec 2.1.1

**Proof of the formula**

@2 ex 1 skip 1

## Induction: Products and Divisibility :: Prove by induction (a) 1·3 + 2·4 + 3·5 + … + n(n + 2) = n(n + 1)(2n + 7)/6, (b) 5 divides n^{5} − n, and 3 divides 7^{n} − 4^{n}. [7 marks]

**(a)**

@2 ex 2 skip 1

**(b)**

@2 ex 5 skip 1

## Induction: Inequalities :: Prove by induction (a) 4n < n^{2} − 7 for all n ≥ 6, (b) 2^{n} < n! for all n ≥ 4. [6 marks]

**(a)**

@2 ex 3 skip 1

**(b)**

@2 ex 4 skip 1

## The Alternative Form of Induction :: State the alternative form of induction. Prove that every integer n ≥ 14 is a sum of 3s and/or 8s. [6 marks]

@2 sec 2.1.4

**Proof**

@2 ex 6 skip 1

@no 6

## Recursive Definitions :: What is a recursive definition? (a) Find an explicit formula for a_{1} = 4, a_{n} = a_{n−1} + n, n ≥ 2. (b) Find recursive definitions of c_{n} = 5n, d_{n} = n^{2} and e_{n} = 3^{n}, n ≥ 1. [7 marks]

@2 sec 2.2

**The given sequences**

@2 ex 7 skip 1

@no 7

@no 8

@no 9

## Fibonacci and Lucas Numbers :: Define the Fibonacci and the Lucas numbers. Prove that (a) L_{n} = F_{n−1} + F_{n+1}, (b) F_{0}^{2} + F_{1}^{2} + … + F_{n}^{2} = F_{n}F_{n+1}. [7 marks]

**Fibonacci numbers:** F_{0} = 0, F_{1} = 1, F_{n} = F_{n−1} + F_{n−2} for n ≥ 2: 0, 1, 1, 2, 3, 5, 8, 13, …

**Lucas numbers:** L_{0} = 2, L_{1} = 1, L_{n} = L_{n−1} + L_{n−2} for n ≥ 2: 2, 1, 3, 4, 7, 11, 18, …

**(a)**

@2 ex 8 skip 1

**(b)**

@2 ex 9 skip 1

## Rules of Sum and Product :: State the rules of sum and product. A code has two different letters followed by three digits. (a) How many codes are possible? (b) How many have only vowels and even digits? (c) How many codes have 1 letter and 4 digits or 2 letters and 3 digits, with repetition? [6 marks]

@2 sec 2.3.1

**The given codes**

@2 ex 10 skip 1

@no 10

## Permutations :: Write the formulas for permutations. Find the number of arrangements of the letters of SUCCESS (a) in all, (b) with the two Cs together, (c) with no two Ss together. [7 marks]

@2 sec 2.3.2

**The word SUCCESS**

@2 ex 11 skip 1

@no 11

@no 12

@no 13

## Numbers from Digits and Round Tables :: (a) How many positive integers larger than 5,000,000 can be formed with the digits 3, 4, 4, 5, 5, 6, 7? (b) In how many ways can six people sit at a round table, and in how many ways if three women and three men sit alternately? [6 marks]

**(a)**

@2 ex 12 skip 1

**(b)**

@2 ex 13 skip 1

@2 fig Round tables

## Combinations :: Write the formula for combinations. (a) In how many ways can 7 of 10 questions be answered without a condition, with 3 from the first five and 4 from the last five, and with at least 3 from the first five? (b) A committee of 12 is selected from 10 men and 10 women: with 6 men and 6 women, with an even number of women, with more women than men. [8 marks]

@2 sec 2.3.3

**(a)**

@2 ex 14 skip 1

**(b)**

@2 ex 15 skip 1

@no 14

@no 15

## Binomial and Multinomial Theorem :: State the binomial and the multinomial theorem. Find (a) the coefficients of x^{9}y^{3} in (2x − 3y)^{12}, of x^{5}y^{2} in (x + y)^{7} and of a^{2}b^{3}c^{2}d^{5} in (a + 2b − 3c + 2d + 5)^{16}; (b) the constant term in (3x^{2} − 2/x)^{15}. [8 marks]

@2 sec 2.3.4

**(a)**

@2 ex 16 skip 1

**(b)**

@2 ex 17 skip 1

@no 16

@no 17

## Combinations with Repetition :: Explain combinations with repetition. In how many ways can 10 identical marbles be given to 6 boxes, and in how many ways if no box may be empty? [6 marks]

@2 sec 2.3.5

**The marbles**

@2 ex 18 skip 1

@no 18

@no 19

@no 20

@drop :::note Common mistakes

## Integer Solutions of Equations :: Find the number of integer solutions of x_{1} + x_{2} + x_{3} + x_{4} = 32 with (a) x_{i} ≥ 0, (b) x_{i} > 0, (c) x_{1}, x_{2} ≥ 5 and x_{3}, x_{4} ≥ 7. (d) How many nonnegative solutions has x_{1} + x_{2} + x_{3} + x_{4} < 10? [7 marks]

@2 ex 19 skip 1

## Messages with Blank Spaces :: A message has 12 different symbols and 45 blank spaces, with at least 3 spaces between each two consecutive symbols. In how many ways can it be sent? [6 marks]

@2 ex 20 skip 1

# Module 3: Relations and Functions

## Cartesian Product and Relations :: Define the Cartesian product and a relation. For A = {1, 2, 3, 4}, B = {2, 5}, C = {3, 4, 7} find A × B, B × A and the number of elements of A × B × C. How many relations from A to B are there? How many contain (1, 2) and (1, 5)? How many have exactly five elements? Prove that A × (B ∪ C) = (A × B) ∪ (A × C). [8 marks]

@3 sec 3.1.1

@3 sec 3.1.2

**The given sets**

@3 ex 1 skip 1

**Proof of the law**

@3 ex 2 skip 1

@no 1

@no 2

## Functions: Images and Preimages :: Define function, domain, codomain and range. For f(x) = 3x − 5 (x > 0) and −3x + 1 (x ≤ 0) find f(0), f(−1), f(5/3), f^{−1}(0), f^{−1}(1), f^{−1}(−3) and f^{−1}([−5, 5]). [7 marks]

@3 sec 3.2.1

**The given function**

@3 ex 3 skip 1

@no 3

## Onto Functions and Stirling Numbers :: Define an onto function and the Stirling number of the second kind, with the formulas. For sets A with 7 and B with 4 elements find the number of functions, onto functions and one-to-one functions, and S(7, 4). [7 marks]

@3 sec 3.2.2

**The given sets**

@3 ex 4 skip 1

@no 4

@no 5

## Pigeonhole Principle :: State and prove the pigeonhole principle. Show that (a) among 13 people two have their birthday in the same month, (b) among 5 integers from 1 to 8 two have the sum 9, (c) among 5 points in an equilateral triangle of side 1 cm two are not more than 1/2 cm apart, (d) one of 30 dictionaries with 61,327 pages in total has at least 2,045 pages. [8 marks]

@3 sec 3.3.1

**The problems**

@3 ex 6 skip 1

@no 6

@no 7

## Pigeonhole Principle: Games in Six Weeks :: A player plays at least one game a day for 42 days, but not more than 60 games in total. Show that there is a period of consecutive days with exactly 23 games. [6 marks]

@3 ex 7 skip 1

## Composition of Functions :: Define the composition of functions and write its properties. (a) For f(x) = x^{2}, g(x) = x + 5, h(x) = √(x^{2} + 2) find g ∘ f and f ∘ g, and verify (h ∘ g) ∘ f = h ∘ (g ∘ f). (b) For f(x) = ax + b, g(x) = 1 − x + x^{2} and (g ∘ f)(x) = 9x^{2} − 9x + 3 find a and b. [8 marks]

@3 sec 3.3.2

**(a)**

@3 ex 8 skip 1

**(b)**

@3 ex 9 skip 1

@no 8

@no 9

## Invertible Functions :: Prove that a function is invertible if and only if it is one-to-one and onto. Show that f(x) = 2x + 5 is invertible on the real numbers and that f(x) = x^{2} is not. [8 marks]

@3 sec 3.3.3

**The given functions**

@3 ex 10 skip 1

@no 10

## Properties of Relations :: Define reflexive, symmetric, antisymmetric and transitive relations. Test R_{1} = {(1, 1), (1, 2), (2, 1), (2, 2), (3, 3), (4, 4)}, R_{2} = {(1, 2), (2, 3), (1, 3)} and R_{3} = {(1, 1), (2, 2), (3, 3), (4, 4), (1, 2), (2, 3)} on A = {1, 2, 3, 4}. How many relations on A are reflexive, symmetric, both, antisymmetric? [8 marks]

@3 sec 3.4

**The given relations**

@3 ex 11 skip 1

**The number of relations**

@3 ex 12 skip 1

@no 11

@no 12

## Matrix and Digraph of a Relation :: Explain the zero-one matrix and the directed graph of a relation. For A = {1, 2, 3, 4} and R = {(1, 2), (1, 3), (2, 4), (3, 2)} write M(R), draw the digraph and find R^{2} and R^{3}. [8 marks]

@3 sec 3.5.1

@3 sec 3.5.2

**The given relation**

@3 ex 13 skip 1

@no 13

@no 14

## Partial Order and Hasse Diagram :: Define a partial order and explain the Hasse diagram. Draw the Hasse diagram of the divisors of 36 for "x divides y". Find lub and glb of {4, 6}. [8 marks]

@3 sec 3.6

**The divisors of 36**

@3 ex 15 skip 1

@no 15

@no 16

## Equivalence Relations and Partitions :: Define an equivalence relation, an equivalence class and a partition. Show that "4 divides x − y" is an equivalence relation on the integers and find the partition. [8 marks]

@3 sec 3.7

**The given relation**

@3 ex 17 skip 1

@no 17

@no 18

@no 19

@drop :::note Common mistakes

## Equivalence Relation on Ordered Pairs :: For A = {1, 2, 3, 4, 5} define (x_{1}, y_{1}) R (x_{2}, y_{2}) on A × A if x_{1} + y_{1} = x_{2} + y_{2}. Verify that R is an equivalence relation. Find the classes [(1, 3)], [(2, 4)], [(1, 1)] and the number of classes. [7 marks]

@3 ex 18 skip 1

## Relation from a Partition :: A = {1, 2, 3, 4, 5, 6, 7} has the partition {1, 2}, {3}, {4, 5, 7}, {6}. Find the equivalence relation R. How many equivalence relations are there on a set with 4 elements? [6 marks]

@3 ex 19 skip 1

# Module 4: The Principle of Inclusion and Exclusion

## Principle of Inclusion and Exclusion :: State and prove the principle of inclusion and exclusion. [8 marks]

@4 sec 4.1.2

@drop **Two known results

@drop - **Number of onto

@drop - **Euler

@no 1

@no 2

@no 3

@no 4

## Numbers and Students :: (a) How many integers from 1 to 100 are not divisible by 2, 3 or 5? (b) Of 100 students 45 take C, 40 Java, 35 Python, 15 C and Java, 12 C and Python, 10 Java and Python, and 5 all three. How many take none, only C, exactly two? [7 marks]

**(a)**

@4 ex 1 skip 1

**(b)**

@4 ex 2 skip 1

@4 fig Three sets

## Integer Solutions with Upper Limits :: Find the number of solutions of x_{1} + x_{2} + x_{3} + x_{4} = 18 in integers with 0 ≤ x_{i} ≤ 7. [6 marks]

@4 ex 3 skip 1

## Permutations without Patterns :: In how many arrangements of the 26 letters of the alphabet does none of the patterns CAR, DOG, PUN, BYTE occur? [7 marks]

@4 ex 4 skip 1

## Exactly m and At Least m Conditions :: Write the formulas for E_{m} and L_{m}. In how many arrangements of the letters of CORRESPONDENTS are there (a) no pairs of consecutive identical letters, (b) exactly two pairs, (c) at least three pairs? [8 marks]

@4 sec 4.2

**The word CORRESPONDENTS**

@4 ex 5 skip 1

@no 5

@no 6

## Derangements :: Define a derangement and derive the formula of d_{n}. Ten letters are put at random into 10 addressed envelopes: in how many ways is (a) no letter right, (b) at least one right, (c) exactly 4 right? (d) Find the probability of (a). [8 marks]

@4 sec 4.3

**The letters**

@4 ex 7 skip 1

@no 7

@no 8

## Derangements in Parts :: In how many ways can 1, 2, …, 10 be arranged in a line so that (a) no even number is in its natural place, (b) the first five places hold 1 to 5 in some order but no number is in its own place? [6 marks]

@4 ex 8 skip 1

## Rook Polynomials :: Define the rook polynomial. State the product rule and the expansion formula. Find the rook polynomial of (a) the board in part (b) of the figure, (b) the board with the squares (1, 1), (1, 2), (2, 2), (2, 3), (3, 1), (3, 3). [8 marks]

@4 sec 4.4

**(a)**

@4 ex 9 skip 1

**(b)**

@4 ex 10 skip 1

@no 9

@no 10

## Arrangements with Forbidden Positions :: Four people P_{1} to P_{4} sit at five tables T_{1} to T_{5}, one at each table. P_{1} will not sit at T_{1} or T_{2}, P_{2} not at T_{2}, P_{3} not at T_{3} or T_{4}, P_{4} not at T_{4} or T_{5}. In how many ways can they be seated? [8 marks]

@4 sec 4.4.1

**The given problem**

@4 ex 11 skip 1

@no 11

## First-Order Recurrence Relations :: Explain the solution of first-order linear recurrence relations. Solve (a) a_{n} = 7a_{n−1}, a_{2} = 98; (b) 4a_{n} − 5a_{n−1} = 0, a_{0} = 1; (c) a_{n}/a_{n−1} = d with a_{3} = 153/49, a_{5} = 1377/2401. [7 marks]

@4 sec 4.5.1

@4 sec 4.5.2

**The given relations**

@4 ex 12 skip 1

@no 12

@no 13

@no 14

@no 15

## Nonhomogeneous Relations :: Solve (a) a_{n} = a_{n−1} + 3n^{2}, a_{0} = 7; (b) a_{n} = 2a_{n−1} + 1, a_{1} = 1; (c) a_{n} = 3a_{n−1} + 5 × 3^{n}, a_{0} = 2. (d) Find and solve the recurrence relation for the number of comparisons of the bubble sort. [7 marks]

@4 ex 14 skip 1

**(d)**

@4 ex 15 skip 1

## Compound Interest with a Recurrence Relation :: Rs 1,00,000 is deposited at 6% per year, compounded monthly. Find a recurrence relation and the amount after one year. After how many months is the money doubled? [6 marks]

@4 ex 13 skip 1

## Second-Order Homogeneous Relations :: Explain the three cases of the second-order linear homogeneous recurrence relation. Solve (a) a_{n} + a_{n−1} − 6a_{n−2} = 0, a_{0} = −1, a_{1} = 8; (b) a_{n} = 2(a_{n−1} − a_{n−2}), a_{0} = 1, a_{1} = 2; (c) a_{n+2} = 4a_{n+1} − 4a_{n}, a_{0} = 1, a_{1} = 3. [8 marks]

@4 sec 4.6

**(a)**

@4 ex 16 skip 1

**(b)**

@4 ex 18 skip 1

**(c)**

@4 ex 19 skip 1

@no 16

@no 17

@no 18

@no 19

@no 20

@drop :::note Common mistakes

## Fibonacci Relation and Binary Strings :: (a) Solve F_{n+2} = F_{n+1} + F_{n}, F_{0} = 0, F_{1} = 1. (b) Find a recurrence relation for the number of binary strings of length n with no two consecutive 0s, and a_{6}. [7 marks]

**(a)**

@4 ex 17 skip 1

**(b)**

@4 ex 20 skip 1

# Module 5: Introduction to Group Theory

## Definition of a Group :: Define a group and an abelian group, with examples. Show that a ∘ b = a + b + ab on the real numbers except −1 gives an abelian group, and solve 2 ∘ x = 8. [8 marks]

@5 sec 5.1.2

**The given operation**

@5 ex 1 skip 1

@no 1

@no 2

## Group of Positive Rational Numbers :: On the positive rational numbers define a ∗ b = ab/2. Show that this is an abelian group and find the inverse of 8. [6 marks]

@5 ex 2 skip 1

## Klein 4-Group :: Define the Klein 4-group, write its table and show that it is abelian but not cyclic. [7 marks]

@5 sec 5.2.1

## Groups of Integers Modulo n and p :: Explain the additive group of integers modulo n and the multiplicative group modulo p, with their tables. Find the units modulo 9, their inverses, and solve 5x ≡ 4 (mod 9). [8 marks]

@5 sec 5.2.2

@5 sec 5.2.3

**The units modulo 9**

@5 ex 3 skip 1

@no 3

## Permutation Groups :: What is a permutation group? Show that the symmetries of an equilateral triangle form a group that is not abelian. [8 marks]

@5 sec 5.2.4

@drop **Direct product

@no 4

## Product and Inverse of Permutations :: In S_{4} let α send 1, 2, 3, 4 to 2, 4, 3, 1 and β send 1, 2, 3, 4 to 3, 1, 4, 2. Find αβ, βα, α^{−1}, β^{2} and the order of α. [6 marks]

Here αβ means: first α, then β.

@5 ex 4 skip 1

## Properties of Groups :: Prove that in a group the identity and the inverses are unique, the cancellation laws hold, and (ab)^{−1} = b^{−1}a^{−1}. [8 marks]

@5 sec 5.3

@drop **Homomorphism

@drop **Powers

@no 5

## Conditions for an Abelian Group :: Prove that a group G is abelian if and only if (a) (ab)^{2} = a^{2}b^{2} for all a, b; (b) (ab)^{−1} = a^{−1}b^{−1} for all a, b. (c) If a^{2} = e for all a, show that G is abelian. [7 marks]

@5 ex 5 skip 1

## Subgroups :: Define a subgroup. State and prove the condition for a nonempty subset to be a subgroup. (a) Show that the even integers are a subgroup of (Z, +). (b) Which of {0, 2, 4}, {0, 3}, {0, 1, 2} are subgroups of (Z_{6}, +)? (c) Prove that the intersection of two subgroups is a subgroup. (d) Is the union a subgroup? [8 marks]

@5 sec 5.4

**The problems**

@5 ex 6 skip 1

@no 6

@no 7

## Cyclic Groups :: Define a cyclic group and a generator. Prove that every subgroup of a cyclic group is cyclic. (a) Show that Z_{7}* is cyclic and find its generators. (b) Find all generators and subgroups of (Z_{12}, +). [8 marks]

@5 sec 5.5

**The given groups**

@5 ex 8 skip 1

@no 8

@no 9

## Orders of Elements :: Find the order of each element of U_{9} = {1, 2, 4, 5, 7, 8}. Is U_{9} cyclic? Is U_{8} = {1, 3, 5, 7} cyclic? [6 marks]

**Order of an element:** the smallest positive integer n with a^{n} = e. If a = g^{k} and o(g) = n, then o(a) = n/gcd(n, k).

@5 ex 9 skip 1

## Cosets :: Define left and right cosets. Prove that two left cosets are equal or disjoint. Find the cosets of H = {0, 4, 8} in (Z_{12}, +). [8 marks]

@5 sec 5.6.1

**The given subgroup**

@5 ex 10 skip 1

## Lagrange's Theorem :: State and prove Lagrange's theorem. Show that every group of prime order is cyclic. [8 marks]

**Left coset:** aH = {ah : h ∈ H}. Two left cosets are equal or disjoint, and each has as many elements as H.

@5 sec 5.6.2

@drop **Where groups

@no 10

@no 11

@no 12

@drop :::note Common mistakes

## Use of Lagrange's Theorem :: (a) Which orders can the subgroups of a group with 24 elements have? (b) H and K are subgroups of G with 10 and 21 elements. Find H ∩ K. (c) G has 660 elements, K has 66 elements and K ⊂ H ⊂ G (proper subgroups). Find the possible orders of H. [6 marks]

@5 ex 12 skip 1
