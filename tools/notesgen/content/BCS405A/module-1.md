---
code: BCS405A
subject: Discrete Mathematical Structures
scheme: VTU 2022 Scheme
module: 1
title: Fundamentals of Logic
syllabus: Basic Connectives and Truth Tables, Logic Equivalence – The Laws of Logic, Logical Implication – Rules of Inference. The Use of Quantifiers, Quantifiers, Definitions and the Proofs of Theorems. (Text: Ralph P. Grimaldi, Discrete and Combinatorial Mathematics, 5th edition) 
---

# 1.1 Basic Connectives and Truth Tables

Logic is the grammar of mathematics and of programs. Every *if* statement, every query of a database and every digital circuit uses it. This module starts from single statements, builds longer ones and ends with the proof of theorems.

## 1.1.1 Statements (propositions)

A **statement** or **proposition** is a declarative sentence that is **either true or false, but not both**. We use the letters p, q, r, s, … for statements. The truth value of a true statement is **1** (or T) and of a false statement is **0** (or F).

| Sentence | Statement? | Reason |
|---|---|---|
| 7 is a prime number | Yes, value 1 | It is true |
| 2 + 3 = 9 | Yes, value 0 | It is false, but it is still a statement |
| Close the door. | No | It is an order |
| What is the time? | No | It is a question |
| x + 2 is an even number | No (an open statement) | It depends on x |

A statement that cannot be broken into simpler ones is a **primitive statement**. A statement that is made from others with **connectives** (not, and, or, if … then, if and only if) is a **compound statement**.

## 1.1.2 The connectives

| Connective | Written | Read | It is 1 when |
|---|---|---|---|
| **Negation** | ¬p | not p | p is 0 |
| **Conjunction** | p ∧ q | p and q | both are 1 |
| **Disjunction** (inclusive or) | p ∨ q | p or q | at least one is 1 |
| **Exclusive or** | p ⊻ q | p or q but not both | exactly one is 1 |
| **Implication** (conditional) | p → q | if p then q; p is sufficient for q; q is necessary for p | every case except p = 1, q = 0 |
| **Biconditional** | p ↔ q | p if and only if q; p iff q | both have the same value |

The truth table shows the value of a compound statement for **all possible values** of its parts. With n primitive statements it has **2^{n} rows**.

| p | q | ¬p | p ∧ q | p ∨ q | p ⊻ q | p → q | p ↔ q |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |

**Why is p → q true when p is false?** Think of a promise: "If you pass, I will give you a bicycle." The promise is broken only when you pass and get no bicycle. If you do not pass, it is not broken, whatever I do. In p → q, p is the **hypothesis** and q is the **conclusion**.

:::fig The connectives as logic gates: 1 is the high voltage and 0 the low voltage
type: draw
size: 460 87
line 18 53.6 46 53.6 navy
line 18 37.6 46 37.6 navy
poly 46 29.6 64 29.6 64 29.6 66.5 29.8 68.9 30.4 71.3 31.3 73.4 32.7 75.3 34.3 76.9 36.2 78.3 38.3 79.2 40.7 79.8 43.1 80 45.6 79.8 48.1 79.2 50.5 78.3 52.9 76.9 55 75.3 56.9 73.4 58.5 71.3 59.9 68.9 60.8 66.5 61.4 64 61.6 46 61.6 thin fill=blue
line 80 45.6 104 45.6 navy
text 12 51 "p" center bold size=8
text 12 35 "q" center bold size=8
text 92 48 "p ∧ q" center size=7.6
text 62 75 "AND gate" center bold size=7.6
text 62 7 "1 only if p = q = 1" center size=7
line 178 53.6 207 53.6 navy
line 178 37.6 207 37.6 navy
poly 204 29.6 207.4 29.7 210.7 29.9 213.8 30.3 216.9 30.9 219.9 31.6 222.7 32.5 225.5 33.6 228.2 34.8 230.7 36.2 233.2 37.8 235.5 39.5 237.8 41.4 239.9 43.4 242 45.6 242 45.6 239.9 47.8 237.8 49.8 235.5 51.7 233.2 53.4 230.7 55 228.2 56.4 225.5 57.6 222.7 58.7 219.9 59.6 216.9 60.3 213.8 60.9 210.7 61.3 207.4 61.5 204 61.6 204 61.6 205.2 59.3 206.2 57 207 54.7 207.7 52.5 208.1 50.2 208.4 47.9 208.5 45.6 208.4 43.3 208.1 41 207.7 38.7 207 36.5 206.2 34.2 205.2 31.9 204 29.6 thin fill=green
line 242 45.6 268 45.6 navy
text 172 51 "p" center bold size=8
text 172 35 "q" center bold size=8
text 256 48 "p ∨ q" center size=7.6
text 222 75 "OR gate" center bold size=7.6
text 222 7 "0 only if p = q = 0" center size=7
line 338 45.6 362 45.6 navy
poly 362 29.6 362 61.6 390 45.6 thin fill=cream
circle 393.5 45.6 3.5 thin
line 397 45.6 426 45.6 navy
text 332 43 "p" center bold size=8
text 414 48 "¬p" center size=7.6
text 380 75 "NOT gate (inverter)" center bold size=7.6
text 380 7 "changes 0 and 1" center size=7
:::

**Order of the operations** when brackets are missing: ¬ first, then ∧ and ∨, then → and ↔. It is always better to write the brackets.

:::note Example 1 (From words to symbols)
**Question.** Let p: "I study", q: "I pass", r: "I am ill". Write in symbols: (a) If I study and I am not ill, then I pass. (b) I pass only if I study. (c) I pass unless I am ill. (d) I pass but I do not study.

**Solution.**

(a) **(p ∧ ¬r) → q**.

(b) "q only if p" means that q cannot happen without p: **q → p**.

(c) "q unless r" means "if not r then q": **¬r → q**, which is the same as q ∨ r.

(d) "but" is the same as "and": **q ∧ ¬p**.
:::

:::note Example 2 (Truth values from one fact)
**Question.** It is known that (p ∧ q) → (r ∨ s) is **false**. Find the truth values of p, q, r, s and of (a) (p → r) ∨ (q ↔ s), (b) ¬p → (r ∧ q).

**Solution.** An implication is false only if the left side is 1 and the right side is 0. So p ∧ q = 1 gives **p = 1, q = 1**, and r ∨ s = 0 gives **r = 0, s = 0**.

(a) p → r is 1 → 0 = 0; q ↔ s is 1 ↔ 0 = 0. So 0 ∨ 0 = **0**.

(b) ¬p = 0. An implication with a false hypothesis is **1**.
:::

## 1.1.3 Tautology and contradiction

- A compound statement that is **true for all** truth values of its parts is a **tautology**. It is written T_{0}.
- A compound statement that is **false for all** truth values is a **contradiction**. It is written F_{0}.
- A statement that is sometimes true and sometimes false is a **contingency**.

p ∨ ¬p is a tautology, and p ∧ ¬p is a contradiction.

:::note Example 3 (Show that a statement is a tautology)
**Question.** Show that [(p ∨ q) ∧ (p → r) ∧ (q → r)] → r is a tautology.

**Solution.** Let A = (p ∨ q) ∧ (p → r) ∧ (q → r).

| p | q | r | p ∨ q | p → r | q → r | A | A → r |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

The last column has only 1. So the statement is a **tautology**. (It is the rule "proof by cases".)
:::

# 1.2 Logical Equivalence: the Laws of Logic

Two statements s_{1} and s_{2} are **logically equivalent**, written **s_{1} ⇔ s_{2}**, when they have the **same truth value in every row** of the truth table. Then s_{1} ↔ s_{2} is a tautology.

**Three important equivalences:**

- **p → q ⇔ ¬p ∨ q**
- **p ↔ q ⇔ (p → q) ∧ (q → p)**
- **p ⊻ q ⇔ (p ∨ q) ∧ ¬(p ∧ q)**

| p | q | p → q | ¬p | ¬p ∨ q |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 |

The columns of p → q and ¬p ∨ q are the same, so both are equivalent.

## 1.2.1 The laws of logic

For any statements p, q, r, any tautology T_{0} and any contradiction F_{0}:

| Name of the law | For ∨ | For ∧ |
|---|---|---|
| **Double negation** | ¬¬p ⇔ p | |
| **De Morgan's laws** | ¬(p ∨ q) ⇔ ¬p ∧ ¬q | ¬(p ∧ q) ⇔ ¬p ∨ ¬q |
| **Commutative laws** | p ∨ q ⇔ q ∨ p | p ∧ q ⇔ q ∧ p |
| **Associative laws** | p ∨ (q ∨ r) ⇔ (p ∨ q) ∨ r | p ∧ (q ∧ r) ⇔ (p ∧ q) ∧ r |
| **Distributive laws** | p ∨ (q ∧ r) ⇔ (p ∨ q) ∧ (p ∨ r) | p ∧ (q ∨ r) ⇔ (p ∧ q) ∨ (p ∧ r) |
| **Idempotent laws** | p ∨ p ⇔ p | p ∧ p ⇔ p |
| **Identity laws** | p ∨ F_{0} ⇔ p | p ∧ T_{0} ⇔ p |
| **Inverse laws** | p ∨ ¬p ⇔ T_{0} | p ∧ ¬p ⇔ F_{0} |
| **Domination laws** | p ∨ T_{0} ⇔ T_{0} | p ∧ F_{0} ⇔ F_{0} |
| **Absorption laws** | p ∨ (p ∧ q) ⇔ p | p ∧ (p ∨ q) ⇔ p |

:::note Example 4 (De Morgan's law by a truth table)
**Question.** Prove ¬(p ∧ q) ⇔ ¬p ∨ ¬q.

**Solution.**

| p | q | p ∧ q | ¬(p ∧ q) | ¬p | ¬q | ¬p ∨ ¬q |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

The fourth and the last columns are the same. Hence proved.
:::

**Substitution rules.** (1) If a primitive statement of a tautology is replaced **everywhere** by the same statement, the result is again a tautology. (2) In a compound statement, a part may be replaced by an **equivalent** statement; the new statement is equivalent to the old one.

**Principle of duality.** The **dual** s^{d} of a statement s (with only ¬, ∧, ∨) is made by exchanging **∧ with ∨, and T_{0} with F_{0}**. If s ⇔ t, then s^{d} ⇔ t^{d}. That is why the laws come in pairs. To write the dual of p → q, first change it to ¬p ∨ q; the dual is ¬p ∧ q.

**Negation of an implication:** ¬(p → q) ⇔ ¬(¬p ∨ q) ⇔ **p ∧ ¬q**. The negation of "If it rains, I stay at home" is "It rains **and** I do not stay at home".

## 1.2.2 Converse, inverse and contrapositive

| Name | Form | Equivalent to |
|---|---|---|
| Implication | p → q | the contrapositive |
| **Contrapositive** | ¬q → ¬p | the implication |
| **Converse** | q → p | the inverse |
| **Inverse** | ¬p → ¬q | the converse |

:::note Example 5 (Converse, inverse, contrapositive)
**Question.** Write the converse, the inverse and the contrapositive of "If a number is divisible by 6, then it is divisible by 3". Which of them are true?

**Solution.**

Converse: "If a number is divisible by 3, then it is divisible by 6." It is **false** (take 9).

Inverse: "If a number is not divisible by 6, then it is not divisible by 3." It is **false** (take 9).

Contrapositive: "If a number is not divisible by 3, then it is not divisible by 6." It is **true**, like the statement itself.
:::

:::note Example 6 (Simplify with the laws)
**Question.** Simplify (a) (p ∨ q) ∧ ¬(¬p ∧ q), (b) ¬[¬((p ∨ q) ∧ r) ∨ ¬q], with the names of the laws.

**Solution (a).**

(p ∨ q) ∧ ¬(¬p ∧ q)

⇔ (p ∨ q) ∧ (¬¬p ∨ ¬q) … De Morgan

⇔ (p ∨ q) ∧ (p ∨ ¬q) … double negation

⇔ p ∨ (q ∧ ¬q) … distributive law of ∨ over ∧

⇔ p ∨ F_{0} … inverse law

⇔ **p** … identity law

**Solution (b).**

¬[¬((p ∨ q) ∧ r) ∨ ¬q]

⇔ ¬¬((p ∨ q) ∧ r) ∧ ¬¬q … De Morgan

⇔ ((p ∨ q) ∧ r) ∧ q … double negation

⇔ (p ∨ q) ∧ (r ∧ q) … associative law

⇔ (p ∨ q) ∧ (q ∧ r) … commutative law

⇔ [(p ∨ q) ∧ q] ∧ r … associative law

⇔ **q ∧ r** … absorption law
:::

:::note Example 7 (Prove an equivalence without a truth table)
**Question.** Prove that (p → q) ∧ [¬q ∧ (r ∨ ¬q)] ⇔ ¬(q ∨ p).

**Solution.** By the commutative and the absorption laws, ¬q ∧ (r ∨ ¬q) ⇔ ¬q. So the left side is

(p → q) ∧ ¬q

⇔ (¬p ∨ q) ∧ ¬q … p → q ⇔ ¬p ∨ q

⇔ (¬p ∧ ¬q) ∨ (q ∧ ¬q) … distributive law

⇔ (¬p ∧ ¬q) ∨ F_{0} … inverse law

⇔ ¬p ∧ ¬q … identity law

⇔ **¬(q ∨ p)** … De Morgan and commutative laws
:::

**NAND and NOR.** p NAND q (written p ↑ q) is ¬(p ∧ q), and p NOR q (written p ↓ q) is ¬(p ∨ q). Each of them alone is enough to write every connective: ¬p ⇔ p ↑ p; p ∧ q ⇔ (p ↑ q) ↑ (p ↑ q); p ∨ q ⇔ (p ↑ p) ↑ (q ↑ q).

## 1.2.3 Switching networks

A switch is **closed** (1) when the current can pass and **open** (0) when it cannot. Two switches in **series** give p ∧ q; two switches in **parallel** give p ∨ q. The laws of logic reduce the number of the switches.

:::fig Switches in series and in parallel, and a network before and after the simplification
type: draw
size: 460 155.1
circle 24 133.6 2.4 thin
text 19 131 "T_{1}" right size=7.2
line 26.4 133.6 37 133.6 navy
line 37 133.6 44 133.6 navy
line 70 133.6 77 133.6 navy
poly 44 127.1 70 127.1 70 140.1 44 140.1 thin fill=cream
text 57 131 "p" center bold size=7.2
line 77 133.6 87 133.6 navy
line 87 133.6 94 133.6 navy
line 120 133.6 127 133.6 navy
poly 94 127.1 120 127.1 120 140.1 94 140.1 thin fill=cream
text 107 131 "q" center bold size=7.2
line 127 133.6 137.6 133.6 navy
circle 140 133.6 2.4 thin
text 145 131 "T_{2}" left size=7.2
text 82 109 "(a) series: p ∧ q" center bold size=7.2
circle 244 133.6 2.4 thin
text 239 131 "T_{1}" right size=7.2
line 246.4 133.6 270 133.6 navy
line 270 124.6 270 142.6 navy
line 310 124.6 310 142.6 navy
line 270 142.6 277 142.6 navy
line 303 142.6 310 142.6 navy
poly 277 136.1 303 136.1 303 149.1 277 149.1 thin fill=cream
text 290 140 "p" center bold size=7.2
line 270 124.6 277 124.6 navy
line 303 124.6 310 124.6 navy
poly 277 118.1 303 118.1 303 131.1 277 131.1 thin fill=cream
text 290 122 "q" center bold size=7.2
line 310 133.6 333.6 133.6 navy
circle 336 133.6 2.4 thin
text 341 131 "T_{2}" left size=7.2
text 290 105 "(b) parallel: p ∨ q" center bold size=7.2
circle 20 55.6 2.4 thin
text 15 53 "T_{1}" right size=7.2
line 22.4 55.6 37 55.6 navy
line 37 37.6 37 73.6 navy
line 77 37.6 77 73.6 navy
line 37 73.6 44 73.6 navy
line 70 73.6 77 73.6 navy
poly 44 67.1 70 67.1 70 80.1 44 80.1 thin fill=cream
text 57 71 "p" center bold size=7.2
line 37 55.6 44 55.6 navy
line 70 55.6 77 55.6 navy
poly 44 49.1 70 49.1 70 62.1 44 62.1 thin fill=cream
text 57 53 "q" center bold size=7.2
line 37 37.6 44 37.6 navy
line 70 37.6 77 37.6 navy
poly 44 31.1 70 31.1 70 44.1 44 44.1 thin fill=cream
text 57 35 "r" center bold size=7.2
line 77 55.6 92 55.6 navy
line 92 37.6 92 73.6 navy
line 132 37.6 132 73.6 navy
line 92 73.6 99 73.6 navy
line 125 73.6 132 73.6 navy
poly 99 67.1 125 67.1 125 80.1 99 80.1 thin fill=cream
text 112 71 "p" center bold size=7.2
line 92 55.6 99 55.6 navy
line 125 55.6 132 55.6 navy
poly 99 49.1 125 49.1 125 62.1 99 62.1 thin fill=cream
text 112 53 "t" center bold size=7.2
line 92 37.6 99 37.6 navy
line 125 37.6 132 37.6 navy
poly 99 31.1 125 31.1 125 44.1 99 44.1 thin fill=cream
text 112 35 "¬q" center bold size=7.2
line 132 55.6 147 55.6 navy
line 147 37.6 147 73.6 navy
line 187 37.6 187 73.6 navy
line 147 73.6 154 73.6 navy
line 180 73.6 187 73.6 navy
poly 154 67.1 180 67.1 180 80.1 154 80.1 thin fill=cream
text 167 71 "p" center bold size=7.2
line 147 55.6 154 55.6 navy
line 180 55.6 187 55.6 navy
poly 154 49.1 180 49.1 180 62.1 154 62.1 thin fill=cream
text 167 53 "¬t" center bold size=7.2
line 147 37.6 154 37.6 navy
line 180 37.6 187 37.6 navy
poly 154 31.1 180 31.1 180 44.1 154 44.1 thin fill=cream
text 167 35 "r" center bold size=7.2
line 187 55.6 201.6 55.6 navy
circle 204 55.6 2.4 thin
text 209 53 "T_{2}" left size=7.2
text 112 15 "(c) nine switches" center bold size=7.2
arrow 228 55.6 256 55.6 red
circle 282 55.6 2.4 thin
text 277 53 "T_{1}" right size=7.2
line 284.4 55.6 298 55.6 navy
line 298 37.6 298 81.6 navy
line 298 81.6 338 81.6 navy
line 338 81.6 345 81.6 navy
line 371 81.6 378 81.6 navy
poly 345 75.1 371 75.1 371 88.1 345 88.1 thin fill=cream
text 358 79 "p" center bold size=7.2
line 378 81.6 418 81.6 navy
line 298 37.6 304 37.6 navy
line 304 37.6 311 37.6 navy
line 337 37.6 344 37.6 navy
poly 311 31.1 337 31.1 337 44.1 311 44.1 thin fill=cream
text 324 35 "r" center bold size=7.2
line 304 37.6 305 37.6 navy
line 344 37.6 358 37.6 navy
line 358 28.6 358 46.6 navy
line 398 28.6 398 46.6 navy
line 358 46.6 365 46.6 navy
line 391 46.6 398 46.6 navy
poly 365 40.1 391 40.1 391 53.1 365 53.1 thin fill=cream
text 378 44 "t" center bold size=7.2
line 358 28.6 365 28.6 navy
line 391 28.6 398 28.6 navy
poly 365 22.1 391 22.1 391 35.1 365 35.1 thin fill=cream
text 378 26 "¬q" center bold size=7.2
line 398 37.6 418 37.6 navy
line 418 37.6 418 81.6 navy
line 418 55.6 431.6 55.6 navy
circle 434 55.6 2.4 thin
text 439 53 "T_{2}" left size=7.2
text 358 7 "(d) four switches: p ∨ [r ∧ (t ∨ ¬q)]" center bold size=7.2
:::

:::note Example 8 (Simplify a network)
**Question.** The network of the figure has the parallel groups (p ∨ q ∨ r) and (p ∨ t ∨ ¬q) and (p ∨ ¬t ∨ r) in series. Simplify it.

**Solution.** Take p out with the distributive law:

(p ∨ q ∨ r) ∧ (p ∨ t ∨ ¬q) ∧ (p ∨ ¬t ∨ r) ⇔ p ∨ [(q ∨ r) ∧ (t ∨ ¬q) ∧ (¬t ∨ r)]

(q ∨ r) ∧ (¬t ∨ r) ⇔ r ∨ (q ∧ ¬t) … distributive law

[r ∨ (q ∧ ¬t)] ∧ (t ∨ ¬q) ⇔ [r ∧ (t ∨ ¬q)] ∨ [(q ∧ ¬t) ∧ (t ∨ ¬q)]

The second part is F_{0}, because t ∨ ¬q ⇔ ¬(q ∧ ¬t). So the network is equivalent to **p ∨ [r ∧ (t ∨ ¬q)]**: only four switches instead of nine.
:::

# 1.3 Logical Implication: Rules of Inference

An **argument** has some **premises** p_{1}, p_{2}, …, p_{n} and a **conclusion** q. It is **valid** if (p_{1} ∧ p_{2} ∧ … ∧ p_{n}) → q is a **tautology**: whenever all the premises are true, the conclusion is true too. Then we say that the premises **logically imply** q and write p ⇒ q.

A truth table can test an argument, but with 6 primitive statements it has 64 rows. The **rules of inference** are faster.

## 1.3.1 The rules of inference

| Rule | Premises | Conclusion |
|---|---|---|
| **Modus ponens** (rule of detachment) | p, p → q | q |
| **Modus tollens** | p → q, ¬q | ¬p |
| **Law of the syllogism** | p → q, q → r | p → r |
| **Conjunction** | p, q | p ∧ q |
| **Disjunctive syllogism** | p ∨ q, ¬p | q |
| **Contradiction** | ¬p → F_{0} | p |
| **Conjunctive simplification** | p ∧ q | p |
| **Disjunctive amplification** | p | p ∨ q |
| **Conditional proof** | p ∧ q, p → (q → r) | r |
| **Proof by cases** | p → r, q → r | (p ∨ q) → r |
| **Constructive dilemma** | p → q, r → s, p ∨ r | q ∨ s |
| **Destructive dilemma** | p → q, r → s, ¬q ∨ ¬s | ¬p ∨ ¬r |

**How to work:** write the premises, take one step at a time and write its reason. Start from the premise that is a single letter, or that can be simplified.

:::fig A chain of implications: move forward with a true statement and back with a false one
type: draw
size: 460 117
circle 60 61.6 13 thin fill=blue
text 60 58.8 "p" center bold size=9
circle 170 61.6 13 thin fill=blue
text 170 58.8 "q" center bold size=9
circle 280 61.6 13 thin fill=blue
text 280 58.8 "r" center bold size=9
circle 390 61.6 13 thin fill=blue
text 390 58.8 "s" center bold size=9
arrow 73 61.6 156 61.6 navy
text 115 65 "p → q" center size=7
arrow 183 61.6 266 61.6 navy
text 225 65 "q → r" center size=7
arrow 293 61.6 376 61.6 navy
text 335 65 "r → s" center size=7
arrow 60 101.6 390 101.6 green
text 225 105 "modus ponens: p is true, so q, r and s are true (go forward)" center size=7.2
arrow 390 23.6 60 23.6 red
text 225 7 "modus tollens: s is false, so r, q and p are false (go back)" center size=7.2
line 60 75.6 60 101.6 green
line 390 47.6 390 23.6 red
:::

**Two well-known wrong arguments (fallacies):**

- **Arguing by the converse:** p → q and q do **not** give p. "If it rains the road is wet. The road is wet. So it rained." Somebody may have washed the road.
- **Arguing by the inverse:** p → q and ¬p do **not** give ¬q.

:::note Example 9 (A valid argument, step by step)
**Question.** Test the argument: "If Ravi gets the job and works hard, he will be promoted. If he is promoted, he will be happy. He is not happy. So he did not get the job or he did not work hard."

**Solution.** Let p: he gets the job, q: he works hard, r: he is promoted, s: he is happy. Premises: (p ∧ q) → r, r → s, ¬s. Conclusion: ¬p ∨ ¬q.

| Step | Statement | Reason |
|---|---|---|
| 1 | (p ∧ q) → r | Premise |
| 2 | r → s | Premise |
| 3 | (p ∧ q) → s | 1, 2 and the law of the syllogism |
| 4 | ¬s | Premise |
| 5 | ¬(p ∧ q) | 3, 4 and modus tollens |
| 6 | ¬p ∨ ¬q | 5 and De Morgan's law |

The argument is **valid**.
:::

:::note Example 10 (A longer derivation)
**Question.** Show that the premises p → r, ¬p → q, q → s lead to ¬r → s.

**Solution.**

| Step | Statement | Reason |
|---|---|---|
| 1 | p → r | Premise |
| 2 | ¬r → ¬p | 1 and the contrapositive |
| 3 | ¬p → q | Premise |
| 4 | ¬r → q | 2, 3 and the law of the syllogism |
| 5 | q → s | Premise |
| 6 | ¬r → s | 4, 5 and the law of the syllogism |

Hence the argument is **valid**.
:::

:::note Example 11 (Several rules together)
**Question.** Establish the validity of: p → q, q → (r ∧ s), ¬r ∨ (¬t ∨ u), p ∧ t. Therefore u.

**Solution.**

| Step | Statement | Reason |
|---|---|---|
| 1 | p ∧ t | Premise |
| 2 | p | 1 and conjunctive simplification |
| 3 | p → q | Premise |
| 4 | q | 2, 3 and modus ponens |
| 5 | q → (r ∧ s) | Premise |
| 6 | r ∧ s | 4, 5 and modus ponens |
| 7 | r | 6 and conjunctive simplification |
| 8 | ¬r ∨ (¬t ∨ u) | Premise |
| 9 | ¬t ∨ u | 7, 8 and disjunctive syllogism |
| 10 | t | 1 and conjunctive simplification |
| 11 | u | 9, 10 and disjunctive syllogism |

So **u follows** from the premises.
:::

:::note Example 12 (Indirect proof by contradiction)
**Question.** Prove by contradiction: ¬p ↔ q, q → r, ¬r. Therefore p.

**Solution.** Add the **negation of the conclusion**, ¬p, as a premise and look for a contradiction.

| Step | Statement | Reason |
|---|---|---|
| 1 | ¬p | Assumed (negation of the conclusion) |
| 2 | ¬p ↔ q | Premise |
| 3 | ¬p → q | 2 and the meaning of ↔ |
| 4 | q → r | Premise |
| 5 | ¬p → r | 3, 4 and the law of the syllogism |
| 6 | r | 1, 5 and modus ponens |
| 7 | ¬r | Premise |
| 8 | r ∧ ¬r ⇔ F_{0} | 6, 7 and conjunction |

The assumption ¬p leads to a contradiction. So **p** is true.
:::

:::note Example 13 (An invalid argument)
**Question.** Is this argument valid? Premises: p → q, r ∨ q, ¬r ∨ s. Conclusion: p ∨ s.

**Solution.** To show that an argument is invalid, find **one** case with true premises and a false conclusion. Conclusion false: p = 0, s = 0. Then ¬r ∨ s = 1 needs r = 0. Then r ∨ q = 1 needs q = 1. The premise p → q = 0 → 1 = 1.

With p = 0, q = 1, r = 0, s = 0 all the premises are true but p ∨ s = 0. So the argument is **invalid**. This case is a **counterexample**.
:::

# 1.4 The Use of Quantifiers

An **open statement** p(x) has one or more variables. It becomes a statement when each variable is replaced by an allowed value. The allowed values form the **universe** (universe of discourse). Example: p(x): "x + 2 is even" with the universe of all integers; p(5) is false and p(8) is true.

## 1.4.1 The two quantifiers

| Quantifier | Symbol | Read | True when | False when |
|---|---|---|---|---|
| **Universal** | ∀x p(x) | for all x, for every x | p(a) is true for **every** a of the universe | there is at least one a with p(a) false |
| **Existential** | ∃x p(x) | for some x, there is an x | p(a) is true for **at least one** a | p(a) is false for every a |

To prove ∃x p(x), one example is enough. To disprove ∀x p(x), one **counterexample** is enough.

**Implicit quantifiers.** "The square of an odd number is odd" has a hidden "for all". In "∀x [p(x) → q(x)]" the form "**all** p are q" uses **→**, and in "∃x [p(x) ∧ q(x)]" the form "**some** p are q" uses **∧**.

:::note Example 14 (Truth values of quantified statements)
**Question.** The universe is the set of all integers. p(x): x > 0, q(x): x is even, r(x): x is a perfect square, s(x): x is divisible by 4. Find the truth values of: (a) ∃x q(x), (b) ∀x [r(x) → p(x)], (c) ∀x [s(x) → q(x)], (d) ∃x [p(x) ∧ q(x) ∧ r(x)], (e) ∀x [q(x) → s(x)].

**Solution.**

(a) **True**, for example x = 2.

(b) **False**: x = 0 is a perfect square but not > 0.

(c) **True**: if x = 4k then x = 2(2k) is even.

(d) **True**: x = 4.

(e) **False**: x = 6 is even but not divisible by 4.
:::

## 1.4.2 Negation and equivalence of quantified statements

**¬[∀x p(x)] ⇔ ∃x ¬p(x)**

**¬[∃x p(x)] ⇔ ∀x ¬p(x)**

**Rule:** move ¬ inside, change ∀ to ∃ and ∃ to ∀, and then negate the statement.

:::fig The quantifiers and their negations (the universe is not empty)
type: draw
size: 460 121
poly 45 87 175 87 175 115 45 115 thin fill=blue
text 110 102.6 "∀x p(x)" center size=7.4
text 110 94 "p is true for all x" center size=7.4
poly 285 87 415 87 415 115 285 115 thin fill=pink
text 350 102.6 "∃x ¬p(x)" center size=7.4
text 350 94 "p is false for some x" center size=7.4
poly 45 7 175 7 175 35 45 35 thin fill=green
text 110 22.6 "∃x p(x)" center size=7.4
text 110 14 "p is true for some x" center size=7.4
poly 285 7 415 7 415 35 285 35 thin fill=cream
text 350 22.6 "∀x ¬p(x)" center size=7.4
text 350 14 "p is false for all x" center size=7.4
arrow 176 101 284 101 red
arrow 284 101 176 101 red
text 230 104.4 "negation" center bold size=7.2
arrow 176 21 284 21 red
arrow 284 21 176 21 red
text 230 24.4 "negation" center bold size=7.2
arrow 110 86 110 36 navy
arrow 350 36 350 86 navy
text 116 56.4 "implies" left size=7
text 356 56.4 "implies" left size=7
:::

Also:

- ∀x [p(x) ∧ q(x)] ⇔ ∀x p(x) ∧ ∀x q(x)
- ∃x [p(x) ∨ q(x)] ⇔ ∃x p(x) ∨ ∃x q(x)
- ∃x [p(x) ∧ q(x)] ⇒ ∃x p(x) ∧ ∃x q(x), but not the other way: some number is even and some number is odd, but no number is both.
- ∀x p(x) ∨ ∀x q(x) ⇒ ∀x [p(x) ∨ q(x)], but not the other way.

**Converse, inverse and contrapositive** of ∀x [p(x) → q(x)] are ∀x [q(x) → p(x)], ∀x [¬p(x) → ¬q(x)] and ∀x [¬q(x) → ¬p(x)].

**Two variables.** When both quantifiers are of the same kind, the order does not matter: ∀x ∀y p(x, y) ⇔ ∀y ∀x p(x, y). **When they are different, the order matters.** With integers, ∀x ∃y (x + y = 0) is **true** (take y = −x), but ∃y ∀x (x + y = 0) is **false**: no single y works for all x.

:::note Example 15 (Negate and simplify)
**Question.** Negate: (a) ∀x [p(x) → q(x)], (b) ∃x [p(x) ∧ ¬q(x)], (c) ∀x ∃y [(p(x, y) ∧ q(x, y)) → r(x, y)], (d) "All students who study pass", (e) "Some computers are slow and old."

**Solution.**

(a) ∃x ¬[¬p(x) ∨ q(x)] ⇔ **∃x [p(x) ∧ ¬q(x)]**

(b) ∀x ¬[p(x) ∧ ¬q(x)] ⇔ ∀x [¬p(x) ∨ q(x)] ⇔ **∀x [p(x) → q(x)]**

(c) ∃x ∀y ¬[(p ∧ q) → r] ⇔ **∃x ∀y [p(x, y) ∧ q(x, y) ∧ ¬r(x, y)]**

(d) **Some student studies and does not pass.**

(e) **Every computer is not slow or not old.**
:::

# 1.5 Quantifiers, Definitions and the Proofs of Theorems

A mathematical **definition** is always an "if and only if", even when it is written with "if". Example: an integer n is **even** if n = 2k for some integer k, and **odd** if n = 2k + 1 for some integer k.

## 1.5.1 Two rules for quantified arguments

- **Rule of universal specification:** if ∀x p(x) is true, then p(a) is true for **each** a in the universe.
- **Rule of universal generalization:** if p(c) is proved true for an **arbitrarily chosen** c of the universe, then ∀x p(x) is true.

:::note Example 16 (Universal specification)
**Question.** "All engineering students study mathematics. Ravi does not study mathematics. So Ravi is not an engineering student." Show that the argument is valid. Is this one valid: "All engineering students study mathematics. Asha studies mathematics. So Asha is an engineering student"?

**Solution.** p(x): x is an engineering student, q(x): x studies mathematics, r = Ravi.

| Step | Statement | Reason |
|---|---|---|
| 1 | ∀x [p(x) → q(x)] | Premise |
| 2 | p(r) → q(r) | 1 and universal specification |
| 3 | ¬q(r) | Premise |
| 4 | ¬p(r) | 2, 3 and modus tollens |

The first argument is **valid**. The second has the form p(a) → q(a), q(a), therefore p(a). This is arguing by the converse: **invalid**.
:::

:::note Example 17 (Universal generalization)
**Question.** Prove: ∀x [p(x) → q(x)] and ∀x [q(x) → r(x)] lead to ∀x [p(x) → r(x)].

**Solution.**

| Step | Statement | Reason |
|---|---|---|
| 1 | ∀x [p(x) → q(x)] | Premise |
| 2 | p(c) → q(c) | 1 and universal specification, c arbitrary |
| 3 | ∀x [q(x) → r(x)] | Premise |
| 4 | q(c) → r(c) | 3 and universal specification |
| 5 | p(c) → r(c) | 2, 4 and the law of the syllogism |
| 6 | ∀x [p(x) → r(x)] | 5 and universal generalization |
:::

## 1.5.2 Methods of proof

| Method | To prove p → q |
|---|---|
| **Direct proof** | Assume p is true. Show step by step that q is true |
| **Indirect proof** (contrapositive) | Assume q is false. Show that p is false |
| **Proof by contradiction** | Assume p is true and q is false. Show that this is impossible |
| **Proof by exhaustion** | Check all cases (only for a small finite universe) |
| **Disproof by counterexample** | Give one value for which p is true and q is false |

:::fig Three ways to prove the implication p → q: the start and the end of each proof
type: draw
size: 460 105
text 8 86.4 "Direct proof" left bold size=7.6
poly 151 79 229 79 229 99 151 99 thin fill=blue
text 190 86.3 "p is true" center bold size=7.4
arrow 230 89 262 89 navy
poly 263 79 329 79 329 99 263 99 thin fill=white
text 296 91 "definitions," center size=6.4
text 296 82.4 "known results" center size=6.4
arrow 330 89 362 89 navy
poly 363 79 445 79 445 99 363 99 thin fill=green
text 404 86.3 "q is true" center bold size=7.4
text 8 50.4 "Contrapositive proof" left bold size=7.6
poly 151 43 229 43 229 63 151 63 thin fill=blue
text 190 50.3 "q is false" center bold size=7.4
arrow 230 53 262 53 navy
poly 263 43 329 43 329 63 263 63 thin fill=white
text 296 55 "definitions," center size=6.4
text 296 46.4 "known results" center size=6.4
arrow 330 53 362 53 navy
poly 363 43 445 43 445 63 363 63 thin fill=green
text 404 50.3 "p is false" center bold size=7.4
text 8 14.4 "Proof by contradiction" left bold size=7.6
poly 151 7 229 7 229 27 151 27 thin fill=blue
text 190 14.3 "p true, q false" center bold size=7.4
arrow 230 17 262 17 navy
poly 263 7 329 7 329 27 263 27 thin fill=white
text 296 19 "definitions," center size=6.4
text 296 10.4 "known results" center size=6.4
arrow 330 17 362 17 navy
poly 363 7 445 7 445 27 363 27 thin fill=pink
text 404 14.3 "impossible" center bold size=7.4
:::

:::note Example 18 (Direct proof)
**Question.** Prove that for all integers k and l, if k and l are both odd, then k + l is even and kl is odd.

**Solution.** Let k and l be any odd integers. Then k = 2m + 1 and l = 2n + 1 for some integers m, n.

k + l = 2m + 2n + 2 = 2(m + n + 1), which is **even**.

kl = (2m + 1)(2n + 1) = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1, which is **odd**.

As k and l were arbitrary, the result is true for all odd integers.
:::

:::note Example 19 (Direct, indirect and contradiction proofs of one theorem)
**Question.** Give (a) a direct proof, (b) an indirect proof and (c) a proof by contradiction of: "If n is an odd integer, then n + 11 is an even integer."

**Solution.**

(a) **Direct.** n is odd, so n = 2k + 1. Then n + 11 = 2k + 12 = 2(k + 6), which is even.

(b) **Indirect.** Assume that n + 11 is **not even**, so it is odd: n + 11 = 2k + 1. Then n = 2k − 10 = 2(k − 5), which is even, so n is not odd. The contrapositive is proved, so the theorem is true.

(c) **Contradiction.** Assume that n is odd **and** n + 11 is odd. Then n + 11 = 2k + 1, so n = 2(k − 5) is even. But n is odd. An integer cannot be both even and odd. This contradiction proves the theorem.
:::

:::note Example 20 (Indirect proof with an inequality)
**Question.** Prove: for all positive real numbers x and y, if xy > 25, then x > 5 or y > 5.

**Solution.** The contrapositive is: if x ≤ 5 **and** y ≤ 5, then xy ≤ 25 (De Morgan's law changes "or" to "and"). If 0 < x ≤ 5 and 0 < y ≤ 5, then xy ≤ 5 × 5 = 25. The contrapositive is true, so the statement is true.
:::

:::note Example 21 (A famous proof by contradiction)
**Question.** Prove that √2 is not a rational number.

**Solution.** Assume that √2 = a/b with integers a, b that have **no common factor**. Then a^{2} = 2b^{2}, so a^{2} is even, and so a is even: a = 2c. Then 4c^{2} = 2b^{2}, or b^{2} = 2c^{2}, so b is even as well. Now 2 divides both a and b. This contradicts the choice of a and b. Hence √2 is **irrational**.
:::

:::note Example 22 (Disprove)
**Question.** Is it true that for every positive integer n, n^{2} + n + 11 is a prime number?

**Solution.** n = 1 gives 13, n = 2 gives 17, n = 3 gives 23: all are prime. But n = 10 gives 100 + 10 + 11 = 121 = 11 × 11, which is not a prime. So the statement is **false**, and n = 10 is a counterexample. Many examples do not prove a universal statement; one counterexample disproves it.
:::

:::note Common mistakes in this module
- Writing that p → q is false when p is false. It is false only for p = 1 and q = 0.
- Negating p → q as ¬p → ¬q. The negation is p ∧ ¬q.
- Taking the converse as equivalent to the statement. Only the contrapositive is equivalent.
- Forgetting to change ∧ to ∨ in De Morgan's laws.
- Using → with "some" and ∧ with "all". "All p are q" is ∀x [p(x) → q(x)]; "some p are q" is ∃x [p(x) ∧ q(x)].
- Writing the steps of an argument without the reasons.
- Exchanging ∀ and ∃ when both are present. The order matters.
- Proving a statement for all n with a few examples.
:::

# 1.6 Practice (with answers)

:::panel
1. How many rows has the truth table of a statement with 5 primitive statements? **Answer:** 2^{5} = 32
2. p → q is false. What is the value of ¬p → q? **Answer:** 1 (because p = 1, so ¬p = 0)
3. Write the contrapositive of (p ∧ q) → r. **Answer:** ¬r → (¬p ∨ ¬q)
4. Write the dual of (p ∧ T_{0}) ∨ (q ∧ ¬r). **Answer:** (p ∨ F_{0}) ∧ (q ∨ ¬r)
5. Simplify p ∨ [p ∧ (q ∨ r)]. **Answer:** p (absorption law)
6. Simplify p ∧ (¬p ∨ q). **Answer:** p ∧ q
7. Which rule gives q from p ∨ q and ¬p? **Answer:** Disjunctive syllogism
8. Negate ∀x ∃y (xy = 1). **Answer:** ∃x ∀y (xy ≠ 1)
9. Is ∃y ∀x (xy = x) true for real numbers? **Answer:** Yes, y = 1
10. Give a counterexample to "the square root of a real number x is smaller than x". **Answer:** x = 1/4, its root is 1/2
:::

# Quick Revision

:::panel
- ¬, ∧, ∨, ⊻, →, ↔; truth table with 2^{n} rows.
- p → q ⇔ ¬p ∨ q ⇔ ¬q → ¬p; ¬(p → q) ⇔ p ∧ ¬q.
- p ↔ q ⇔ (p → q) ∧ (q → p).
- Laws: De Morgan, commutative, associative, distributive, idempotent, identity, inverse, domination, absorption.
- Dual: exchange ∧ and ∨, T_{0} and F_{0}.
- Valid argument: (p_{1} ∧ … ∧ p_{n}) → q is a tautology.
- Rules: modus ponens, modus tollens, syllogism, disjunctive syllogism, simplification, amplification, cases, dilemmas.
- ¬∀x p(x) ⇔ ∃x ¬p(x); ¬∃x p(x) ⇔ ∀x ¬p(x).
- Universal specification: from all to one. Universal generalization: from an arbitrary one to all.
- Proofs: direct, contrapositive, contradiction; one counterexample disproves.
:::

# 1.7 Important Exam Questions

:::panel
1. Define a statement, a tautology and a contradiction. Show with a truth table that [p ∧ (p → q)] → q is a tautology.
2. Show that [(p ∨ q) → r] ↔ [¬r → ¬(p ∨ q)] is a tautology.
3. It is given that (p ∧ q) → r is false. Find the truth values of p, q, r and of (¬p ∨ r) ↔ q.
4. State the laws of logic. Prove De Morgan's laws with truth tables.
5. Simplify with the laws of logic: (p ∨ q) ∧ ¬(¬p ∧ q).
6. Prove without a truth table: p → (q → r) ⇔ (p ∧ q) → r.
7. Define the converse, the inverse and the contrapositive. Write them for "If a quadrilateral is a square, then it is a rectangle".
8. Simplify a switching network with the laws of logic.
9. Explain the rules of inference with examples.
10. Test the validity of: p → q, r → s, p ∨ r, therefore q ∨ s.
11. Establish the validity: (¬p ∨ ¬q) → (r ∧ s), r → t, ¬t, therefore p.
12. Define open statement, universal and existential quantifier. Negate ∀x ∃y [p(x, y) → q(x, y)].
13. For the universe of all integers, find the truth values of given quantified statements.
14. Explain the rules of universal specification and universal generalization with an example.
15. Give a direct proof, an indirect proof and a proof by contradiction of "If n is odd, then n + 11 is even".
16. Prove that for all real x and y, if x + y ≥ 100, then x ≥ 50 or y ≥ 50.
:::
