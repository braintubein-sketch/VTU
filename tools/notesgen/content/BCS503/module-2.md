---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 2
title: Regular Expressions and Properties of Regular Languages
syllabus: Regular expressions; finite automata and regular expressions; applications of regular expressions; proving languages not to be regular; closure properties of regular languages; equivalence and minimization of automata.  
---

# 2.1 Regular Expressions

A **regular expression** (RE) describes a language with symbols and operators, like an arithmetic expression describes a number. Automata are machines; regular expressions are **declarative**: they say what the strings look like. Both describe exactly the **regular languages**.

## 2.1.1 The operators

Let L and M be languages.

- **Union L ∪ M:** the strings that are in L or in M (or in both).
- **Concatenation LM:** the strings that are made of a string of L followed by a string of M.
- **Closure (star) L^{*}:** the strings that are made of any number of strings of L, one after the other. L^{*} = L^{0} ∪ L^{1} ∪ L^{2} ∪ …, with L^{0} = {ε}.

:::note Example 1 (Operations on languages)
**Question.** Let L = {0, 11} and M = {ε, 01}. Find L ∪ M, LM, ML and L^{2}. What are ∅^{*} and {ε}^{*}?

**Solution.**

- L ∪ M = {ε, 0, 01, 11}
- LM = {0, 11, 001, 1101}
- ML = {0, 11, 010, 0111}. So LM ≠ ML in general.
- L^{2} = LL = {00, 011, 110, 1111}
- ∅^{*} = {ε} and {ε}^{*} = {ε}. These are the only two languages whose closure is finite.
:::

## 2.1.2 Building regular expressions

**Basis:**

1. The constants **ε** and **∅** are regular expressions: L(ε) = {ε}, L(∅) = ∅.
2. If a is a symbol, then **a** is a regular expression: L(a) = {a}.
3. A variable like L stands for any language.

**Induction:** let E and F be regular expressions. Then the following are regular expressions too:

1. **E + F**: L(E + F) = L(E) ∪ L(F)
2. **EF**: L(EF) = L(E)L(F)
3. **E^{*}**: L(E^{*}) = (L(E))^{*}
4. **(E)**: L((E)) = L(E)

**Precedence of the operators:** first the **star**, then **concatenation**, last **union (+)**. Parentheses change the order.

:::note Example 2 (Precedence)
**Question.** What is the language of 01^{*} + 1? How do (01)^{*} + 1 and 0(1^{*} + 1) differ from it?

**Solution.**

- 01^{*} + 1 = (0(1^{*})) + 1: the string 1, and all strings that are a 0 followed by any number of 1s.
- (01)^{*} + 1: the string 1, and ε, 01, 0101, …
- 0(1^{*} + 1): a 0 followed by any number of 1s. The string 1 alone is not in this language.
:::

:::note Example 3 (Writing regular expressions)
**Question.** Write regular expressions for the languages in the table.

**Solution.**

| Language | Regular expression |
|---|---|
| Strings with the substring 01 | (0 + 1)^{*}01(0 + 1)^{*} |
| Strings that begin with 1 and end with 0 | 1(0 + 1)^{*}0 |
| 0s and 1s alternate | (ε + 1)(01)^{*}(ε + 0) |
| At most one 1 | 0^{*} + 0^{*}10^{*} |
| No two 0s one after the other | (1 + 01)^{*}(ε + 0) |
| The third symbol from the end is 1 | (0 + 1)^{*}1(0 + 1)(0 + 1) |
| Exactly two a’s | b^{*}ab^{*}ab^{*} |
| Even number of a’s | (b + ab^{*}a)^{*} |
| Length divisible by 3 | ((a + b)(a + b)(a + b))^{*} |
| a^{n}b^{m} with n ≥ 1, m ≥ 2 | aa^{*}bbb^{*} |
| a^{n}b^{m} with n + m even | (aa)^{*}(bb)^{*} + a(aa)^{*}b(bb)^{*} |

**How to think:** for "no two 0s one after the other" every 0 must be followed by a 1, except a 0 at the very end. So the string is made of blocks 1 and 01, and perhaps one last 0.
:::

**Useful rules** to make expressions shorter:

| Rule | Rule |
|---|---|
| L + M = M + L | L + L = L |
| (LM)N = L(MN) | L(M + N) = LM + LN |
| ∅ + L = L | εL = Lε = L |
| ∅L = L∅ = ∅ | (L^{*})^{*} = L^{*} |
| ∅^{*} = ε, ε^{*} = ε | LL^{*} = L^{*}L |
| ε + LL^{*} = L^{*} | (L + M)^{*} = (L^{*}M^{*})^{*} |

# 2.2 Finite Automata and Regular Expressions

**Plan of the proof that all notations are equal:** RE → ε-NFA → DFA → RE. Module 1 showed ε-NFA → DFA (and NFA → DFA). Now we show the two missing steps.

## 2.2.1 From DFA to regular expression: eliminating states

**Idea.** We allow **regular expressions as labels** on the arcs. Then we remove the states one by one. When state s is removed, all paths through s are lost. So for every predecessor q and every successor p of s we write the lost paths into the label of the arc q → p.

Let the arcs be q → s with label **Q**, the loop at s with label **S**, s → p with label **P**, and the old arc q → p with label **R**. After removing s the label of q → p is

**R + QS^{*}P**

If an arc does not exist, its label is ∅. If there is no loop, S^{*} = ∅^{*} = ε.

:::fig Eliminating the state s: every path through s becomes a label
type: draw
size: 460 92.4
arrow 45.9 22.8 99.6 48.9 navy
text 70.2 39.1 "Q" center size=7.2
arrow 119.9 49.2 173.6 23.1 navy
text 149.8 39.1 "P" center size=7.2
pline 113.9 63.6 115.0 64.4 115.9 65.3 116.6 66.4 117.1 67.6 117.4 68.8 117.5 70.1 117.4 71.4 117.0 72.7 116.5 73.8 115.7 74.9 114.8 75.8 113.7 76.5 112.5 77.1 111.3 77.4 110.0 77.5 108.7 77.4 107.5 77.1 106.3 76.5 105.2 75.8 104.3 74.9 103.5 73.8 103.0 72.7 102.6 71.4 102.5 70.1 102.6 68.8 102.9 67.6 103.4 66.4 104.1 65.3 105.0 64.4 navy
arrow 104.1 65.3 106.1 63.6 navy
text 110 80.4 "S" center size=7.2
arrow 47 18 172.4 18 navy
text 110 20.9 "R" center size=7.2
circle 36 18 11 thin fill=blue
text 36 15.2 "q" center bold size=7.4
circle 110 54 11 thin fill=cream
text 110 51.2 "s" center bold size=7.4
circle 184 18 11 thin fill=blue
text 184 15.2 "p" center bold size=7.4
text 226 29.4 "remove s" center italic size=6.8
arrow 206 22 246 22 thick
arrow 287 18 400.4 18 navy
text 344 20.9 "R + QS*P" center size=7.2
circle 276 18 11 thin fill=blue
text 276 15.2 "q" center bold size=7.4
circle 412 18 11 thin fill=blue
text 412 15.2 "p" center bold size=7.4
:::

**The method:**

1. For each accepting state q: remove all states except q and the start state q_{0}.
2. If q ≠ q_{0}, a two-state automaton is left, with R (loop at the start), S (to the accepting state), U (loop there) and T (back). Its expression is **(R + SU^{*}T)^{*}SU^{*}**.
3. If the start state is the accepting state, one state with a loop R is left. Its expression is **R^{*}**.
4. The result is the **sum (union)** of the expressions for all accepting states.

:::fig The last automaton: two states (left) or one state (right)
type: draw
size: 460 77
pline 93.9 48.2 95.0 49 95.9 49.9 96.6 51 97.1 52.2 97.4 53.4 97.5 54.7 97.4 56 97.0 57.3 96.5 58.4 95.7 59.5 94.8 60.4 93.7 61.1 92.5 61.7 91.3 62 90.0 62.1 88.7 62 87.5 61.7 86.3 61.1 85.2 60.4 84.3 59.5 83.5 58.4 83.0 57.3 82.6 56 82.5 54.7 82.6 53.4 82.9 52.2 83.4 51 84.1 49.9 85.0 49 navy
arrow 84.1 49.9 86.1 48.2 navy
text 90 65 "R" center size=7.2
pline 101.0 41.5 103.8 42.1 106.5 42.7 109.2 43.2 112.0 43.7 114.8 44.2 117.5 44.6 120.2 45 123.0 45.3 125.8 45.6 128.5 45.9 131.2 46.1 134.0 46.3 136.7 46.4 139.5 46.5 142.2 46.6 145.0 46.6 147.8 46.6 150.5 46.5 153.2 46.4 156.0 46.3 158.8 46.1 161.5 45.9 164.2 45.6 167.0 45.3 169.8 45 172.5 44.6 175.2 44.2 178.0 43.7 180.7 43.2 183.5 42.7 navy
arrow 178 43.7 186.2 42.1 navy
text 145 49.5 "S" center size=7.2
pline 203.9 48.2 205.0 49 205.9 49.9 206.6 51 207.1 52.2 207.4 53.4 207.5 54.7 207.4 56 207.0 57.3 206.5 58.4 205.7 59.5 204.8 60.4 203.7 61.1 202.5 61.7 201.3 62 200.0 62.1 198.7 62 197.5 61.7 196.3 61.1 195.2 60.4 194.3 59.5 193.5 58.4 193.0 57.3 192.6 56 192.5 54.7 192.6 53.4 192.9 52.2 193.4 51 194.1 49.9 195.0 49 navy
arrow 194.1 49.9 196.1 48.2 navy
text 200 65 "U" center size=7.2
pline 189.0 35.7 186.2 35.1 183.5 34.5 180.7 34 178.0 33.5 175.3 33 172.5 32.6 169.8 32.2 167.0 31.9 164.3 31.6 161.5 31.3 158.8 31.1 156.0 30.9 153.2 30.8 150.5 30.7 147.8 30.6 145.0 30.6 142.2 30.6 139.5 30.7 136.8 30.8 134.0 30.9 131.2 31.1 128.5 31.3 125.8 31.6 123.0 31.9 120.2 32.2 117.5 32.6 114.8 33 112.0 33.5 109.2 34 106.5 34.5 navy
arrow 112 33.5 103.8 35.1 navy
text 145 22.5 "T" center size=7.2
circle 90 38.6 11 thin fill=blue
text 90 35.8 "q" center bold size=7.4
circle 200 38.6 11 thin fill=green
circle 200 38.6 8.6 thin
text 200 35.8 "p" center bold size=7.4
arrow 63 38.6 78.4 38.6 navy
text 70 42 "start" center italic size=6.6
pline 353.9 48.2 355.0 49 355.9 49.9 356.6 51 357.1 52.2 357.4 53.4 357.5 54.7 357.4 56 357.0 57.3 356.5 58.4 355.7 59.5 354.8 60.4 353.7 61.1 352.5 61.7 351.3 62 350.0 62.1 348.7 62 347.5 61.7 346.3 61.1 345.2 60.4 344.3 59.5 343.5 58.4 343.0 57.3 342.6 56 342.5 54.7 342.6 53.4 342.9 52.2 343.4 51 344.1 49.9 345.0 49 navy
arrow 344.1 49.9 346.1 48.2 navy
text 350 65 "R" center size=7.2
circle 350 38.6 11 thin fill=green
circle 350 38.6 8.6 thin
text 350 35.8 "r" center bold size=7.4
arrow 323 38.6 338.4 38.6 navy
text 330 42 "start" center italic size=6.6
text 145 7 "(R + SU*T)*SU*" center bold size=7.6
text 350 12 "R*" center bold size=7.6
:::

:::note Example 4 (Binary numbers divisible by 3)
**Question.** Find a regular expression for the DFA of binary numbers divisible by 3: δ(q_{0}, 0) = q_{0}, δ(q_{0}, 1) = q_{1}, δ(q_{1}, 0) = q_{2}, δ(q_{1}, 1) = q_{0}, δ(q_{2}, 0) = q_{1}, δ(q_{2}, 1) = q_{2}. Start and accepting state: q_{0}.

**Solution.**

- **Remove q_{2}.** Predecessor q_{1} (label 0), successor q_{1} (label 0), loop 1. New loop at q_{1}: ∅ + 01^{*}0 = **01^{*}0**.
- **Remove q_{1}.** Predecessor q_{0} (label 1), successor q_{0} (label 1), loop 01^{*}0. New loop at q_{0}: **0 + 1(01^{*}0)^{*}1**.
- Only q_{0} is left: the expression is **(0 + 1(01^{*}0)^{*}1)^{*}**.

**Test:** 1001 (= 9) = 1 · 00 · 1 with 00 = 01^{*}0 for zero 1s: it fits. 101 (= 5) does not fit.
:::

:::fig State elimination for binary numbers divisible by 3
type: draw
size: 460 128.4
pline 63.9 99.6 65.0 100.4 65.9 101.3 66.6 102.4 67.1 103.6 67.4 104.8 67.5 106.1 67.4 107.4 67.0 108.7 66.5 109.8 65.7 110.9 64.8 111.8 63.7 112.5 62.5 113.1 61.3 113.4 60.0 113.5 58.7 113.4 57.5 113.1 56.3 112.5 55.2 111.8 54.3 110.9 53.5 109.8 53.0 108.7 52.6 107.4 52.5 106.1 52.6 104.8 52.9 103.6 53.4 102.4 54.1 101.3 55.0 100.4 navy
arrow 54.1 101.3 56.1 99.6 navy
text 60 116.4 "0" center size=7.2
pline 72.0 94.1 74.0 94.6 76.0 95.1 78.0 95.6 80.0 96 82.0 96.4 84.0 96.7 86.0 97 88.0 97.3 90.0 97.5 92.0 97.7 94.0 97.8 96.0 97.9 98.0 98 100.0 98 102.0 98 104.0 97.9 106.0 97.8 108.0 97.7 110.0 97.5 112.0 97.3 114.0 97 116.0 96.7 118.0 96.4 120.0 96 122.0 95.6 124.0 95.1 126.0 94.6 navy
arrow 122 95.6 128 94.1 navy
text 100 100.9 "1" center size=7.2
pline 128.0 85.9 126.0 85.4 124.0 84.9 122.0 84.4 120.0 84 118.0 83.6 116.0 83.3 114.0 83 112.0 82.7 110.0 82.5 108.0 82.3 106.0 82.2 104.0 82.1 102.0 82 100.0 82 98.0 82 96.0 82.1 94.0 82.2 92.0 82.3 90.0 82.5 88.0 82.7 86.0 83 84.0 83.3 82.0 83.6 80.0 84 78.0 84.4 76.0 84.9 74.0 85.4 navy
arrow 78 84.4 72 85.9 navy
text 100 73.9 "1" center size=7.2
pline 152.0 94.1 154.0 94.6 156.0 95.1 158.0 95.6 160.0 96 162.0 96.4 164.0 96.7 166.0 97 168.0 97.3 170.0 97.5 172.0 97.7 174.0 97.8 176.0 97.9 178.0 98 180.0 98 182.0 98 184.0 97.9 186.0 97.8 188.0 97.7 190.0 97.5 192.0 97.3 194.0 97 196.0 96.7 198.0 96.4 200.0 96 202.0 95.6 204.0 95.1 206.0 94.6 navy
arrow 202 95.6 208 94.1 navy
text 180 100.9 "0" center size=7.2
pline 208.0 85.9 206.0 85.4 204.0 84.9 202.0 84.4 200.0 84 198.0 83.6 196.0 83.3 194.0 83 192.0 82.7 190.0 82.5 188.0 82.3 186.0 82.2 184.0 82.1 182.0 82 180.0 82 178.0 82 176.0 82.1 174.0 82.2 172.0 82.3 170.0 82.5 168.0 82.7 166.0 83 164.0 83.3 162.0 83.6 160.0 84 158.0 84.4 156.0 84.9 154.0 85.4 navy
arrow 158 84.4 152 85.9 navy
text 180 73.9 "0" center size=7.2
pline 223.9 99.6 225.0 100.4 225.9 101.3 226.6 102.4 227.1 103.6 227.4 104.8 227.5 106.1 227.4 107.4 227.0 108.7 226.5 109.8 225.7 110.9 224.8 111.8 223.7 112.5 222.5 113.1 221.3 113.4 220.0 113.5 218.7 113.4 217.5 113.1 216.3 112.5 215.2 111.8 214.3 110.9 213.5 109.8 213.0 108.7 212.6 107.4 212.5 106.1 212.6 104.8 212.9 103.6 213.4 102.4 214.1 101.3 215.0 100.4 navy
arrow 214.1 101.3 216.1 99.6 navy
text 220 116.4 "1" center size=7.2
circle 60 90 11 thin fill=green
circle 60 90 8.6 thin
text 60 87.2 "q_{0}" center bold size=7.4
circle 140 90 11 thin fill=blue
text 140 87.2 "q_{1}" center bold size=7.4
circle 220 90 11 thin fill=blue
text 220 87.2 "q_{2}" center bold size=7.4
arrow 33 90 48.4 90 navy
text 40 93.4 "start" center italic size=6.6
text 140 61.4 "(1) the DFA" center italic size=6.8
pline 313.9 99.6 315.0 100.4 315.9 101.3 316.6 102.4 317.1 103.6 317.4 104.8 317.5 106.1 317.4 107.4 317.0 108.7 316.5 109.8 315.7 110.9 314.8 111.8 313.7 112.5 312.5 113.1 311.3 113.4 310.0 113.5 308.7 113.4 307.5 113.1 306.3 112.5 305.2 111.8 304.3 110.9 303.5 109.8 303.0 108.7 302.6 107.4 302.5 106.1 302.6 104.8 302.9 103.6 303.4 102.4 304.1 101.3 305.0 100.4 navy
arrow 304.1 101.3 306.1 99.6 navy
text 310 116.4 "0" center size=7.2
pline 321.2 93.5 323.5 94.1 325.7 94.6 328.0 95.1 330.2 95.6 332.5 96 334.8 96.4 337.0 96.7 339.2 97 341.5 97.3 343.8 97.5 346.0 97.7 348.2 97.8 350.5 97.9 352.8 98 355.0 98 357.2 98 359.5 97.9 361.8 97.8 364.0 97.7 366.2 97.5 368.5 97.3 370.8 97 373.0 96.7 375.2 96.4 377.5 96 379.8 95.6 382.0 95.1 384.2 94.6 386.5 94.1 navy
arrow 382 95.1 388.8 93.5 navy
text 355 100.9 "1" center size=7.2
pline 388.8 86.5 386.5 85.9 384.2 85.4 382.0 84.9 379.8 84.4 377.5 84 375.2 83.6 373.0 83.3 370.8 83 368.5 82.7 366.2 82.5 364.0 82.3 361.7 82.2 359.5 82.1 357.2 82 355.0 82 352.8 82 350.5 82.1 348.2 82.2 346.0 82.3 343.8 82.5 341.5 82.7 339.2 83 337.0 83.3 334.8 83.6 332.5 84 330.2 84.4 328.0 84.9 325.8 85.4 323.5 85.9 navy
arrow 328 84.9 321.2 86.5 navy
text 355 73.9 "1" center size=7.2
pline 403.9 99.6 405.0 100.4 405.9 101.3 406.6 102.4 407.1 103.6 407.4 104.8 407.5 106.1 407.4 107.4 407.0 108.7 406.5 109.8 405.7 110.9 404.8 111.8 403.7 112.5 402.5 113.1 401.3 113.4 400.0 113.5 398.7 113.4 397.5 113.1 396.3 112.5 395.2 111.8 394.3 110.9 393.5 109.8 393.0 108.7 392.6 107.4 392.5 106.1 392.6 104.8 392.9 103.6 393.4 102.4 394.1 101.3 395.0 100.4 navy
arrow 394.1 101.3 396.1 99.6 navy
text 400 116.4 "01*0" center size=7.2
circle 310 90 11 thin fill=green
circle 310 90 8.6 thin
text 310 87.2 "q_{0}" center bold size=7.4
circle 400 90 11 thin fill=blue
text 400 87.2 "q_{1}" center bold size=7.4
arrow 283 90 298.4 90 navy
text 290 93.4 "start" center italic size=6.6
text 355 61.4 "(2) without q_{2}" center italic size=6.8
pline 223.9 27.6 225.0 28.4 225.9 29.3 226.6 30.4 227.1 31.6 227.4 32.8 227.5 34.1 227.4 35.4 227.0 36.7 226.5 37.8 225.7 38.9 224.8 39.8 223.7 40.5 222.5 41.1 221.3 41.4 220.0 41.5 218.7 41.4 217.5 41.1 216.3 40.5 215.2 39.8 214.3 38.9 213.5 37.8 213.0 36.7 212.6 35.4 212.5 34.1 212.6 32.8 212.9 31.6 213.4 30.4 214.1 29.3 215.0 28.4 navy
arrow 214.1 29.3 216.1 27.6 navy
text 220 44.4 "0 + 1(01*0)*1" center size=7.2
circle 220 18 11 thin fill=green
circle 220 18 8.6 thin
text 220 15.2 "q_{0}" center bold size=7.4
arrow 193 18 208.4 18 navy
text 200 21.4 "start" center italic size=6.6
text 300 11.4 "(3) without q_{1}" center italic size=6.8
:::

:::note Example 5 (A DFA with three states)
**Question.** Convert this DFA to a regular expression by eliminating states.

| δ | 0 | 1 |
|---|---|---|
| → A | B | A |
| B | C | A |
| \* C | C | B |

**Solution.** Start A, accepting state C. Only B is removed. Predecessors of B: A (label 0) and C (label 1). Successors of B: C (label 0) and A (label 1). There is no loop at B.

- A → A: 1 + 0·1 = 1 + 01
- A → C: ∅ + 0·0 = 00
- C → C: 0 + 1·0 = 0 + 10
- C → A: ∅ + 1·1 = 11

With R = 1 + 01, S = 00, U = 0 + 10, T = 11 the formula (R + SU^{*}T)^{*}SU^{*} gives

**(1 + 01 + 00(0 + 10)^{*}11)^{*}00(0 + 10)^{*}**
:::

:::fig State elimination for the three-state DFA
type: draw
size: 460 76
pline 71.2 41.1 73.5 41.7 75.8 42.2 78.0 42.7 80.2 43.2 82.5 43.6 84.8 44 87.0 44.3 89.2 44.6 91.5 44.9 93.8 45.1 96.0 45.3 98.2 45.4 100.5 45.5 102.8 45.6 105.0 45.6 107.2 45.6 109.5 45.5 111.8 45.4 114.0 45.3 116.2 45.1 118.5 44.9 120.8 44.6 123.0 44.3 125.2 44 127.5 43.6 129.8 43.2 132.0 42.7 134.2 42.2 136.5 41.7 navy
arrow 132 42.7 138.8 41.1 navy
text 105 48.5 "0" center size=7.2
pline 63.9 47.2 65.0 48 65.9 48.9 66.6 50 67.1 51.2 67.4 52.4 67.5 53.7 67.4 55 67.0 56.3 66.5 57.4 65.7 58.5 64.8 59.4 63.7 60.1 62.5 60.7 61.3 61 60.0 61.1 58.7 61 57.5 60.7 56.3 60.1 55.2 59.4 54.3 58.5 53.5 57.4 53.0 56.3 52.6 55 52.5 53.7 52.6 52.4 52.9 51.2 53.4 50 54.1 48.9 55.0 48 navy
arrow 54.1 48.9 56.1 47.2 navy
text 60 64 "1" center size=7.2
pline 161.2 41.1 163.5 41.7 165.7 42.2 168.0 42.7 170.3 43.2 172.5 43.6 174.8 44 177.0 44.3 179.3 44.6 181.5 44.9 183.8 45.1 186.0 45.3 188.2 45.4 190.5 45.5 192.8 45.6 195.0 45.6 197.2 45.6 199.5 45.5 201.8 45.4 204.0 45.3 206.2 45.1 208.5 44.9 210.8 44.6 213.0 44.3 215.2 44 217.5 43.6 219.8 43.2 222.0 42.7 224.2 42.2 226.5 41.7 navy
arrow 222 42.7 228.8 41.1 navy
text 195 48.5 "0" center size=7.2
pline 138.8 34.1 136.5 33.5 134.2 33 132.0 32.5 129.8 32 127.5 31.6 125.2 31.2 123.0 30.9 120.8 30.6 118.5 30.3 116.2 30.1 114.0 29.9 111.8 29.8 109.5 29.7 107.2 29.6 105.0 29.6 102.8 29.6 100.5 29.7 98.2 29.8 96.0 29.9 93.8 30.1 91.5 30.3 89.2 30.6 87.0 30.9 84.8 31.2 82.5 31.6 80.2 32 78.0 32.5 75.8 33 73.5 33.5 navy
arrow 78 32.5 71.2 34.1 navy
text 105 21.5 "1" center size=7.2
pline 243.9 47.2 245.0 48 245.9 48.9 246.6 50 247.1 51.2 247.4 52.4 247.5 53.7 247.4 55 247.0 56.3 246.5 57.4 245.7 58.5 244.8 59.4 243.7 60.1 242.5 60.7 241.3 61 240.0 61.1 238.7 61 237.5 60.7 236.3 60.1 235.2 59.4 234.3 58.5 233.5 57.4 233.0 56.3 232.6 55 232.5 53.7 232.6 52.4 232.9 51.2 233.4 50 234.1 48.9 235.0 48 navy
arrow 234.1 48.9 236.1 47.2 navy
text 240 64 "0" center size=7.2
pline 228.8 34.1 226.5 33.5 224.2 33 222.0 32.5 219.8 32 217.5 31.6 215.2 31.2 213.0 30.9 210.8 30.6 208.5 30.3 206.2 30.1 204.0 29.9 201.8 29.8 199.5 29.7 197.2 29.6 195.0 29.6 192.8 29.6 190.5 29.7 188.2 29.8 186.0 29.9 183.8 30.1 181.5 30.3 179.2 30.6 177.0 30.9 174.8 31.2 172.5 31.6 170.2 32 168.0 32.5 165.8 33 163.5 33.5 navy
arrow 168 32.5 161.2 34.1 navy
text 195 21.5 "1" center size=7.2
circle 60 37.6 11 thin fill=blue
text 60 34.8 "A" center bold size=7.4
circle 150 37.6 11 thin fill=blue
text 150 34.8 "B" center bold size=7.4
circle 240 37.6 11 thin fill=green
circle 240 37.6 8.6 thin
text 240 34.8 "C" center bold size=7.4
arrow 33 37.6 48.4 37.6 navy
text 40 41 "start" center italic size=6.6
text 150 7 "(1) the DFA" center italic size=6.8
pline 313.9 47.2 315.0 48 315.9 48.9 316.6 50 317.1 51.2 317.4 52.4 317.5 53.7 317.4 55 317.0 56.3 316.5 57.4 315.7 58.5 314.8 59.4 313.7 60.1 312.5 60.7 311.3 61 310.0 61.1 308.7 61 307.5 60.7 306.3 60.1 305.2 59.4 304.3 58.5 303.5 57.4 303.0 56.3 302.6 55 302.5 53.7 302.6 52.4 302.9 51.2 303.4 50 304.1 48.9 305.0 48 navy
arrow 304.1 48.9 306.1 47.2 navy
text 310 64 "1 + 01" center size=7.2
pline 322.5 41.1 325.0 41.7 327.5 42.2 330.0 42.7 332.5 43.2 335.0 43.6 337.5 44 340.0 44.3 342.5 44.6 345.0 44.9 347.5 45.1 350.0 45.3 352.5 45.4 355.0 45.5 357.5 45.6 360.0 45.6 362.5 45.6 365.0 45.5 367.5 45.4 370.0 45.3 372.5 45.1 375.0 44.9 377.5 44.6 380.0 44.3 382.5 44 385.0 43.6 387.5 43.2 390.0 42.7 392.5 42.2 395.0 41.7 navy
arrow 390 42.7 397.5 41.1 navy
text 360 48.5 "00" center size=7.2
pline 413.9 47.2 415.0 48 415.9 48.9 416.6 50 417.1 51.2 417.4 52.4 417.5 53.7 417.4 55 417.0 56.3 416.5 57.4 415.7 58.5 414.8 59.4 413.7 60.1 412.5 60.7 411.3 61 410.0 61.1 408.7 61 407.5 60.7 406.3 60.1 405.2 59.4 404.3 58.5 403.5 57.4 403.0 56.3 402.6 55 402.5 53.7 402.6 52.4 402.9 51.2 403.4 50 404.1 48.9 405.0 48 navy
arrow 404.1 48.9 406.1 47.2 navy
text 410 64 "0 + 10" center size=7.2
pline 397.5 34.1 395.0 33.5 392.5 33 390.0 32.5 387.5 32 385.0 31.6 382.5 31.2 380.0 30.9 377.5 30.6 375.0 30.3 372.5 30.1 370.0 29.9 367.5 29.8 365.0 29.7 362.5 29.6 360.0 29.6 357.5 29.6 355.0 29.7 352.5 29.8 350.0 29.9 347.5 30.1 345.0 30.3 342.5 30.6 340.0 30.9 337.5 31.2 335.0 31.6 332.5 32 330.0 32.5 327.5 33 325.0 33.5 navy
arrow 330 32.5 322.5 34.1 navy
text 360 21.5 "11" center size=7.2
circle 310 37.6 11 thin fill=blue
text 310 34.8 "A" center bold size=7.4
circle 410 37.6 11 thin fill=green
circle 410 37.6 8.6 thin
text 410 34.8 "C" center bold size=7.4
arrow 283 37.6 298.4 37.6 navy
text 290 41 "start" center italic size=6.6
text 360 7 "(2) without B" center italic size=6.8
:::

:::note Example 6 (Two accepting states)
**Question.** Find a regular expression for this NFA.

| δ | a | b |
|---|---|---|
| → A | {A, B} | {A} |
| \* B | ∅ | {C} |
| \* C | ∅ | ∅ |

**Solution.** The method works for NFA's too. There are two accepting states, so we do the work twice.

- **Accepting state C** (B is not accepting now): remove B. A → C has the label ab, the loop at A is a + b. Expression: (a + b)^{*}ab.
- **Accepting state B** (C is removed): C has no successor, so nothing is added. Expression: (a + b)^{*}a.
- **Sum: (a + b)^{*}ab + (a + b)^{*}a = (a + b)^{*}a(b + ε)**
:::

:::fig State elimination with two accepting states
type: draw
size: 460 140
arrow 51 101.6 118.4 101.6 navy
text 85 104.5 "a" center size=7.2
pline 43.9 111.2 45.0 112 45.9 112.9 46.6 114 47.1 115.2 47.4 116.4 47.5 117.7 47.4 119 47.0 120.3 46.5 121.4 45.7 122.5 44.8 123.4 43.7 124.1 42.5 124.7 41.3 125 40.0 125.1 38.7 125 37.5 124.7 36.3 124.1 35.2 123.4 34.3 122.5 33.5 121.4 33.0 120.3 32.6 119 32.5 117.7 32.6 116.4 32.9 115.2 33.4 114 34.1 112.9 35.0 112 navy
arrow 34.1 112.9 36.1 111.2 navy
text 40 128 "a, b" center size=7.2
arrow 141 101.6 208.4 101.6 navy
text 175 104.5 "b" center size=7.2
circle 40 101.6 11 thin fill=blue
text 40 98.8 "A" center bold size=7.4
circle 130 101.6 11 thin fill=green
circle 130 101.6 8.6 thin
text 130 98.8 "B" center bold size=7.4
circle 220 101.6 11 thin fill=green
circle 220 101.6 8.6 thin
text 220 98.8 "C" center bold size=7.4
arrow 13 101.6 28.4 101.6 navy
text 20 105 "start" center italic size=6.6
text 130 75 "the NFA" center italic size=6.8
pline 313.9 111.2 315.0 112 315.9 112.9 316.6 114 317.1 115.2 317.4 116.4 317.5 117.7 317.4 119 317.0 120.3 316.5 121.4 315.7 122.5 314.8 123.4 313.7 124.1 312.5 124.7 311.3 125 310.0 125.1 308.7 125 307.5 124.7 306.3 124.1 305.2 123.4 304.3 122.5 303.5 121.4 303.0 120.3 302.6 119 302.5 117.7 302.6 116.4 302.9 115.2 303.4 114 304.1 112.9 305.0 112 navy
arrow 304.1 112.9 306.1 111.2 navy
text 310 128 "a + b" center size=7.2
arrow 321 101.6 398.4 101.6 navy
text 360 104.5 "ab" center size=7.2
circle 310 101.6 11 thin fill=blue
text 310 98.8 "A" center bold size=7.4
circle 410 101.6 11 thin fill=green
circle 410 101.6 8.6 thin
text 410 98.8 "C" center bold size=7.4
arrow 283 101.6 298.4 101.6 navy
text 290 105 "start" center italic size=6.6
text 360 75 "only C final, without B" center italic size=6.8
pline 313.9 43.2 315.0 44 315.9 44.9 316.6 46 317.1 47.2 317.4 48.4 317.5 49.7 317.4 51 317.0 52.3 316.5 53.4 315.7 54.5 314.8 55.4 313.7 56.1 312.5 56.7 311.3 57 310.0 57.1 308.7 57 307.5 56.7 306.3 56.1 305.2 55.4 304.3 54.5 303.5 53.4 303.0 52.3 302.6 51 302.5 49.7 302.6 48.4 302.9 47.2 303.4 46 304.1 44.9 305.0 44 navy
arrow 304.1 44.9 306.1 43.2 navy
text 310 60 "a + b" center size=7.2
arrow 321 33.6 398.4 33.6 navy
text 360 36.5 "a" center size=7.2
circle 310 33.6 11 thin fill=blue
text 310 30.8 "A" center bold size=7.4
circle 410 33.6 11 thin fill=green
circle 410 33.6 8.6 thin
text 410 30.8 "B" center bold size=7.4
arrow 283 33.6 298.4 33.6 navy
text 290 37 "start" center italic size=6.6
text 360 7 "only B final, without C" center italic size=6.8
:::

## 2.2.2 From regular expression to ε-NFA

**Theorem 1.** Every language defined by a regular expression is also defined by a finite automaton.

**Proof.** Let L = L(R). By induction on the number of operators in R we build an ε-NFA E with L(E) = L(R) and three properties:

1. exactly **one accepting state**
2. **no arcs into the start state**
3. **no arcs out of the accepting state**

**Basis.** The automata for ε, ∅ and a symbol a are simple.

:::fig Basis: the automata for ε, ∅ and a
type: draw
size: 460 52.6
arrow 61 35.6 108.4 35.6 navy
text 85 38.5 "ε" center size=7.2
circle 50 35.6 11 thin fill=blue
text 50 32.8 "" center bold size=7.4
circle 120 35.6 11 thin fill=green
circle 120 35.6 8.6 thin
text 120 32.8 "" center bold size=7.4
arrow 23 35.6 38.4 35.6 navy
text 30 39 "start" center italic size=6.6
text 85 7 "(a) R = ε" center size=7.2
circle 190 35.6 11 thin fill=blue
text 190 32.8 "" center bold size=7.4
circle 260 35.6 11 thin fill=green
circle 260 35.6 8.6 thin
text 260 32.8 "" center bold size=7.4
arrow 163 35.6 178.4 35.6 navy
text 170 39 "start" center italic size=6.6
text 225 7 "(b) R = ∅" center size=7.2
arrow 341 35.6 388.4 35.6 navy
text 365 38.5 "a" center size=7.2
circle 330 35.6 11 thin fill=blue
text 330 32.8 "" center bold size=7.4
circle 400 35.6 11 thin fill=green
circle 400 35.6 8.6 thin
text 400 32.8 "" center bold size=7.4
arrow 303 35.6 318.4 35.6 navy
text 310 39 "start" center italic size=6.6
text 365 7 "(c) R = a" center size=7.2
:::

**Induction.** Let the automata for the smaller expressions R and S be given.

- **R + S:** a new start state has ε-arcs to the start states of R and S. The accepting states of both have ε-arcs to a new accepting state. A path goes through R or through S, so the language is L(R) ∪ L(S).
- **RS:** the accepting state of R has an ε-arc to the start state of S. Every path goes first through R, then through S: L(R)L(S).
- **R^{*}:** a new start state and a new accepting state. ε-arcs go from the new start to the start of R, from the end of R to the new accepting state, from the end of R **back to the start of R** (repeat), and from the new start **directly to the new accepting state** (zero times). The language is (L(R))^{*}.
- **(R):** the automaton of R is used without change. ∎

:::fig Induction: the automata for R + S, RS and R*
type: draw
size: 460 197.6
poly 79 167.6 145 167.6 145 191.6 79 191.6 thin fill=lav
circle 90 179.6 6 thin fill=blue
circle 134 179.6 6 thin fill=green
text 112 177 "R" center bold size=7.8
poly 79 123.6 145 123.6 145 147.6 79 147.6 thin fill=lav
circle 90 135.6 6 thin fill=blue
circle 134 135.6 6 thin fill=green
text 112 133 "S" center bold size=7.8
arrow 16 157.6 29 157.6 navy
circle 36 157.6 6.5 thin fill=blue
circle 190 157.6 6.5 thin fill=green
circle 190 157.6 4.6 thin
arrow 42 160.6 84 177.6 navy
arrow 140 177.6 184 160.6 navy
text 60 174 "ε" center size=7
text 165 174 "ε" center size=7
arrow 42 154.6 84 137.6 navy
arrow 140 137.6 184 154.6 navy
text 60 136 "ε" center size=7
text 165 136 "ε" center size=7
text 112 109 "R + S" center bold size=7.8
poly 257 145.6 323 145.6 323 169.6 257 169.6 thin fill=lav
circle 268 157.6 6 thin fill=blue
circle 312 157.6 6 thin fill=green
text 290 155 "R" center bold size=7.8
poly 341.5 145.6 407.5 145.6 407.5 169.6 341.5 169.6 thin fill=lav
circle 352.5 157.6 6 thin fill=blue
circle 396.5 157.6 6 thin fill=green
text 374.5 155 "S" center bold size=7.8
circle 396.5 157.6 4 thin
arrow 244 157.6 262 157.6 navy
arrow 318 157.6 346.5 157.6 navy
text 332 161 "ε" center size=7
text 332 109 "RS" center bold size=7.8
poly 169 39.6 235 39.6 235 63.6 169 63.6 thin fill=lav
circle 180 51.6 6 thin fill=blue
circle 224 51.6 6 thin fill=green
text 202 49 "R" center bold size=7.8
arrow 100 51.6 113 51.6 navy
circle 120 51.6 6.5 thin fill=blue
arrow 127 51.6 174 51.6 navy
text 148 54 "ε" center size=7
arrow 230 51.6 284 51.6 navy
text 258 54 "ε" center size=7
circle 291 51.6 6.5 thin fill=green
circle 291 51.6 4.6 thin
pline 220.7 58.8 219.6 61 218.5 63 217.4 64.9 216.3 66.6 215.2 68.2 214.1 69.7 213.0 71.1 211.9 72.3 210.8 73.4 209.7 74.4 208.6 75.3 207.5 76 206.4 76.6 205.3 77 204.2 77.3 203.1 77.5 202.0 77.6 200.9 77.5 199.8 77.3 198.7 77 197.6 76.6 196.5 76 195.4 75.3 194.3 74.4 193.2 73.4 192.1 72.3 191.0 71.1 189.9 69.7 188.8 68.2 187.7 66.6 186.6 64.9 185.5 63 184.4 61 navy
arrow 186.6 64.9 183.3 58.8 navy
text 202 81 "ε" center size=7
pline 128.5 45.9 132.8 43.3 137.1 40.8 141.4 38.5 145.6 36.3 149.9 34.3 154.2 32.4 158.5 30.7 162.8 29.1 167.0 27.7 171.3 26.4 175.6 25.3 179.8 24.3 184.1 23.5 188.4 22.8 192.7 22.3 197.0 21.9 201.2 21.7 205.5 21.6 209.8 21.7 214.1 21.9 218.3 22.3 222.6 22.8 226.9 23.5 231.2 24.3 235.4 25.3 239.7 26.4 244.0 27.7 248.2 29.1 252.5 30.7 256.8 32.4 261.1 34.3 265.3 36.3 269.6 38.5 273.9 40.8 278.2 43.3 navy
arrow 269.6 38.5 282.5 45.9 navy
text 205 23 "ε" center size=7
text 205 7 "R*" center bold size=7.8
:::

:::note Example 7 (ε-NFA for (a + b)^{*}ab)
**Question.** Convert the regular expression (a + b)^{*}ab to an ε-NFA.

**Solution.** We build from inside to outside:

1. automata for a and for b: 3 → 5 and 4 → 6
2. a + b: new states 2 and 7
3. (a + b)^{*}: new states 1 and 8, back arc 7 → 2, arc 1 → 8 for "zero times"
4. concatenation with a (9 → 10) and then with b (11 → 12), each joined by an ε-arc

**Test with bab:** 1 →ε 2 →ε 4 →b 6 →ε 7 →ε 8 →ε 9 →a 10 →ε 11 →b 12: accepted.
:::

:::fig ε-NFA for (a + b)*ab
type: draw
size: 460 105
arrow 121.8 70.1 148.9 70.1 navy
text 135.7 73 "a" center size=6.8
arrow 76.7 57.8 104.7 67.2 navy
text 89.1 65.8 "ε" center size=6.8
arrow 76.7 52.4 104.7 43 navy
text 92.9 50.8 "ε" center size=6.8
arrow 166.1 67.4 194 58 navy
text 182.3 65.8 "ε" center size=6.8
arrow 121.8 40.1 148.9 40.1 navy
text 135.7 43 "b" center size=6.8
arrow 166.1 42.8 194 52.2 navy
text 178.4 50.8 "ε" center size=6.8
arrow 32.5 55.1 59.6 55.1 navy
text 46.3 58 "ε" center size=6.8
pline 35.2 47.5 40.8 44 46.3 40.7 51.9 37.6 57.5 34.7 63.1 32 68.7 29.5 74.2 27.2 79.8 25.1 85.4 23.2 91.0 21.5 96.6 20 102.2 18.7 107.8 17.6 113.3 16.7 118.9 16 124.5 15.5 130.1 15.2 135.7 15.1 141.2 15.2 146.8 15.5 152.4 16 158.0 16.7 163.6 17.6 169.2 18.7 174.8 20 180.3 21.5 185.9 23.2 191.5 25.1 197.1 27.2 202.7 29.5 208.2 32 213.8 34.7 219.4 37.6 225.0 40.7 230.6 44 navy
arrow 219.4 37.6 236.2 47.5 navy
text 135.7 7 "ε" center size=6.8
pline 196.0 61.8 192.6 64.8 189.3 67.7 185.9 70.4 182.6 72.9 179.2 75.3 175.9 77.5 172.5 79.5 169.2 81.3 165.8 83 162.5 84.5 159.1 85.8 155.8 86.9 152.4 87.9 149.1 88.7 145.7 89.3 142.4 89.8 139.0 90 135.7 90.1 132.3 90 129.0 89.8 125.6 89.3 122.3 88.7 118.9 87.9 115.6 87 112.2 85.8 108.9 84.5 105.5 83 102.2 81.3 98.8 79.5 95.5 77.5 92.1 75.3 88.8 72.9 85.4 70.4 82.1 67.7 78.7 64.8 navy
arrow 85.4 70.4 75.4 61.8 navy
text 135.7 93 "ε" center size=6.8
arrow 211.2 55.1 238.2 55.1 navy
text 225 58 "ε" center size=6.8
arrow 300.5 55.1 327.6 55.1 navy
text 314.3 58 "a" center size=6.8
arrow 255.8 55.1 282.9 55.1 navy
text 269.7 58 "ε" center size=6.8
arrow 389.8 55.1 416.9 55.1 navy
text 403.7 58 "b" center size=6.8
arrow 345.2 55.1 372.2 55.1 navy
text 359 58 "ε" center size=6.8
circle 68.7 55.1 8.5 thin fill=blue
text 68.7 52.3 "2" center bold size=6.8
circle 202.7 55.1 8.5 thin fill=blue
text 202.7 52.3 "7" center bold size=6.8
circle 113.3 70.1 8.5 thin fill=blue
text 113.3 67.3 "3" center bold size=6.8
circle 158 70.1 8.5 thin fill=blue
text 158 67.3 "5" center bold size=6.8
circle 113.3 40.1 8.5 thin fill=blue
text 113.3 37.3 "4" center bold size=6.8
circle 158 40.1 8.5 thin fill=blue
text 158 37.3 "6" center bold size=6.8
circle 24 55.1 8.5 thin fill=blue
text 24 52.3 "1" center bold size=6.8
circle 247.3 55.1 8.5 thin fill=blue
text 247.3 52.3 "8" center bold size=6.8
circle 292 55.1 8.5 thin fill=blue
text 292 52.3 "9" center bold size=6.8
circle 336.7 55.1 8.5 thin fill=blue
text 336.7 52.3 "10" center bold size=6.8
circle 381.3 55.1 8.5 thin fill=blue
text 381.3 52.3 "11" center bold size=6.8
circle 426 55.1 8.5 thin fill=green
circle 426 55.1 6.1 thin
text 426 52.3 "12" center bold size=6.8
arrow 4.5 55.1 14.9 55.1 navy
text 9 58.5 "start" center italic size=6.6
:::

:::note Example 8 (ε-NFA for 01^{*} + 1)
**Question.** Convert 01^{*} + 1 to an ε-NFA.

**Solution.** The last operator is +, so the outer part is the union. The upper branch is 0 followed by the star automaton of 1, the lower branch is the automaton for 1.
:::

:::fig ε-NFA for 01* + 1
type: draw
size: 460 97.8
arrow 115.6 64.9 145.2 64.9 navy
text 130.7 67.8 "0" center size=6.8
pline 256.8 69.5 258.0 70 259.2 70.5 260.4 70.9 261.5 71.3 262.7 71.6 263.9 71.9 265.1 72.2 266.2 72.4 267.4 72.6 268.6 72.7 269.8 72.8 271.0 72.9 272.1 72.9 273.3 72.9 274.5 72.8 275.7 72.7 276.9 72.6 278.0 72.4 279.2 72.2 280.4 71.9 281.6 71.6 282.8 71.3 283.9 70.9 285.1 70.5 286.3 70 navy
arrow 283.9 70.9 287.5 69.5 navy
text 272.1 75.8 "1" center size=6.8
pline 212.0 58.5 215.6 56.6 219.1 54.8 222.6 53.2 226.2 51.6 229.7 50.2 233.3 48.9 236.8 47.7 240.3 46.6 243.9 45.6 247.4 44.7 250.9 44 254.5 43.3 258.0 42.8 261.5 42.4 265.1 42.1 268.6 42 272.1 41.9 275.7 42 279.2 42.1 282.8 42.4 286.3 42.8 289.8 43.3 293.4 44 296.9 44.7 300.4 45.6 304.0 46.6 307.5 47.7 311.0 48.9 314.6 50.2 318.1 51.6 321.6 53.2 325.2 54.8 328.7 56.6 navy
arrow 321.6 53.2 332.2 58.5 navy
text 272.1 33.8 "ε" center size=6.8
arrow 209.9 64.9 239.5 64.9 navy
text 225 67.8 "ε" center size=6.8
arrow 304.2 64.9 333.8 64.9 navy
text 319.3 67.8 "ε" center size=6.8
pline 289.8 72.8 288.6 74.1 287.5 75.3 286.3 76.4 285.1 77.5 283.9 78.4 282.8 79.3 281.6 80 280.4 80.7 279.2 81.3 278.0 81.8 276.9 82.2 275.7 82.5 274.5 82.7 273.3 82.9 272.1 82.9 271.0 82.9 269.8 82.7 268.6 82.5 267.4 82.2 266.2 81.8 265.1 81.3 263.9 80.7 262.7 80 261.5 79.3 260.4 78.4 259.2 77.5 258.0 76.4 256.8 75.3 255.6 74.1 navy
arrow 258 76.4 254.5 72.8 navy
text 272.1 85.8 "ε" center size=6.8
arrow 162.8 64.9 192.3 64.9 navy
text 177.9 67.8 "ε" center size=6.8
arrow 68.2 54.2 98.4 62.5 navy
text 82 61.6 "ε" center size=6.8
arrow 68.2 49.8 192.6 17.8 navy
text 132.2 36.9 "ε" center size=6.8
arrow 351.1 62.6 381.2 54.3 navy
text 368 61.6 "ε" center size=6.8
arrow 209.9 15.5 239.5 15.5 navy
text 225 18.4 "1" center size=6.8
arrow 256.8 17.6 381.2 49.6 navy
text 317.8 36.9 "ε" center size=6.8
circle 60 51.9 8.5 thin fill=blue
text 60 49.1 "1" center bold size=6.8
circle 390 51.9 8.5 thin fill=green
circle 390 51.9 6.1 thin
text 390 49.1 "10" center bold size=6.8
circle 107.1 64.9 8.5 thin fill=blue
text 107.1 62.1 "2" center bold size=6.8
circle 154.3 64.9 8.5 thin fill=blue
text 154.3 62.1 "3" center bold size=6.8
circle 248.6 64.9 8.5 thin fill=blue
text 248.6 62.1 "6" center bold size=6.8
circle 295.7 64.9 8.5 thin fill=blue
text 295.7 62.1 "8" center bold size=6.8
circle 201.4 64.9 8.5 thin fill=blue
text 201.4 62.1 "4" center bold size=6.8
circle 342.9 64.9 8.5 thin fill=blue
text 342.9 62.1 "9" center bold size=6.8
circle 201.4 15.5 8.5 thin fill=blue
text 201.4 12.7 "5" center bold size=6.8
circle 248.6 15.5 8.5 thin fill=blue
text 248.6 12.7 "7" center bold size=6.8
arrow 40.5 51.9 50.9 51.9 navy
text 45 55.3 "start" center italic size=6.6
:::

# 2.3 Applications of Regular Expressions

## 2.3.1 Regular expressions in UNIX

UNIX tools such as **grep** and **lex** use an extended notation. Real character sets are large, so **character classes** make the expressions short.

| Notation | Meaning |
|---|---|
| `.` | Any one character |
| `[abc]` | One of the characters a, b, c (= a + b + c) |
| `[a-z]`, `[A-Za-z0-9]` | One character of these ranges |
| `[:digit:]`, `[:alpha:]` | Names for the classes of digits and of letters |
| `\|` | Union (used in place of +) |
| `R?` | Zero or one of R (= ε + R) |
| `R+` | One or more of R (= RR^{*}) |
| `R{5}` | Five copies of R |
| `R*`, `( )` | As before |

## 2.3.2 Lexical analysis

The **lexical analyser** of a compiler splits the program into **tokens** (keywords, identifiers, numbers, signs). Tokens are easy to describe by regular expressions. Tools such as **lex** and **flex** take a list of expressions with an action for each, and produce the analyser.

```
else                   { return ELSE;   }
[A-Za-z][A-Za-z0-9]*   { return ID;     }
[0-9]+                 { return NUMBER; }
">="                   { return GE;     }
"="                    { return ASSIGN; }
```

**How it works:** the expressions are converted to one ε-NFA (a union), then to a DFA. The accepting state says **which** token was found. If two expressions match, two rules help: the **longest** match wins, and for equal length the expression that is written **first** wins. So "else" is the keyword, but "elsewhere" is an identifier.

## 2.3.3 Finding patterns in text

Regular expressions describe patterns that are not known exactly, and they are easy to change. The tool converts them to an automaton (usually a DFA built step by step) and runs the text through it.

:::note Example 9 (Patterns in text)
**Question.** Write UNIX-style expressions for (a) a time in the 24-hour form hh:mm, (b) an Indian PIN code (six digits, the first is not 0), (c) a seat number of the form 1AB22CS045.

**Solution.**

(a) `([01][0-9]|2[0-3]):[0-5][0-9]`. Hours 00 to 19 or 20 to 23, minutes 00 to 59.

(b) `[1-9][0-9]{5}`. Many people write a space after three digits, so a better pattern is `[1-9][0-9]{2} ?[0-9]{3}`.

(c) `[1-4][A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}`. One digit for the region, two letters for the college, two digits for the year, two letters for the branch, three digits for the number.

**Lesson from (b):** patterns are often improved step by step. First write a simple one, look at what is missed, then extend it.
:::

# 2.4 Proving Languages not to be Regular

A finite automaton has a finite memory. It cannot count without a limit. So languages such as {0^{n}1^{n}} should not be regular. The **pumping lemma** makes this idea exact.

## 2.4.1 The pumping lemma for regular languages

**Theorem 2 (pumping lemma).** Let L be a regular language. Then there is a constant **n** (which depends on L) such that every string w in L with **\|w\| ≥ n** can be split into three strings, **w = xyz**, such that

1. **y ≠ ε**
2. **\|xy\| ≤ n**
3. for all **k ≥ 0** the string **xy^{k}z** is also in L.

So near the beginning of w there is a non-empty string y that can be "pumped": repeated any number of times, or deleted (k = 0), and the result stays in L.

**Proof.** L is regular, so L = L(A) for some DFA A. Let A have **n states**. Take any string w = a_{1}a_{2}…a_{m} in L with m ≥ n. For i = 0, 1, …, n let p_{i} be the state of A after reading the first i symbols, so p_{0} = q_{0}.

These are n + 1 states p_{0}, p_{1}, …, p_{n}, but A has only n different states. By the **pigeonhole principle** two of them are equal: **p_{i} = p_{j}** with 0 ≤ i < j ≤ n. Now split w:

- x = a_{1}a_{2}…a_{i}
- y = a_{i+1}a_{i+2}…a_{j}
- z = a_{j+1}a_{j+2}…a_{m}

x leads from p_{0} to p_{i}; y leads from p_{i} back to p_{i}; z leads from p_{i} to the accepting state p_{m}. (x may be empty if i = 0; z may be empty if j = n = m.)

- y ≠ ε, because i < j.
- \|xy\| = j ≤ n.
- For input xy^{k}z the automaton goes from p_{0} to p_{i}, then k times around the loop, then to p_{m}. This state is accepting for **every** k ≥ 0. So xy^{k}z is in L. ∎

:::fig A long string must visit some state twice, so y can be repeated
type: draw
size: 460 100.4
arrow 28 29 48 29 navy
circle 60 29 12 thin fill=blue
text 60 26.1 "p_{0}" center bold size=7.4
circle 165 29 22 thin fill=blue
text 165 26.1 "p_{i} = p_{j}" center bold size=7.4
circle 390 29 12 thin fill=green
text 390 26.1 "p_{m}" center bold size=7.4
circle 390 29 9.5 thin
arrow 72 29 142.5 29 navy
text 108 33.4 "x = a_{1}…a_{i}" center size=7
arrow 187.5 29 377.5 29 navy
text 282 33.4 "z = a_{j+1}…a_{m}" center size=7
pline 151.5 52.2 152.2 55.5 153.0 58.7 153.8 61.6 154.5 64.4 155.2 66.9 156.0 69.3 156.8 71.5 157.5 73.5 158.2 75.3 159.0 76.9 159.8 78.3 160.5 79.6 161.2 80.6 162.0 81.5 162.7 82.1 163.5 82.6 164.2 82.9 165.0 83 165.8 82.9 166.5 82.6 167.2 82.1 168.0 81.5 168.8 80.6 169.5 79.6 170.2 78.3 171.0 76.9 171.8 75.3 172.5 73.5 173.2 71.5 174.0 69.3 174.8 66.9 175.5 64.4 176.2 61.6 177.0 58.7 177.8 55.5 navy
arrow 176.2 61.6 178.5 52.2 navy
text 165 88.4 "y = a_{i+1}…a_{j}" center size=7
:::

## 2.4.2 How to use the pumping lemma

The lemma is used for a **proof by contradiction**. It is like a game against an opponent:

1. **We** choose the language L, for which we want to prove that it is not regular. We suppose that it is regular.
2. The **opponent** chooses n. We do not know it, so our proof must work for every n.
3. **We** choose a string w in L with \|w\| ≥ n. It may depend on n.
4. The **opponent** splits w = xyz with y ≠ ε and \|xy\| ≤ n. Our proof must work for every such split.
5. **We** win if we find a k such that xy^{k}z is **not** in L.

**Attention:** the lemma is only a **necessary** condition. It can show that a language is **not** regular. It can **never** show that a language is regular.

:::note Example 10 (0^{n}1^{n} is not regular)
**Question.** Prove that L = {0^{m}1^{m} | m ≥ 1} is not regular.

**Solution.** Suppose L is regular, and let n be the constant of the pumping lemma. Choose **w = 0^{n}1^{n}**. w is in L and \|w\| = 2n ≥ n.

Let w = xyz with y ≠ ε and \|xy\| ≤ n. The first n symbols of w are 0s, so x and y consist only of 0s. Let y = 0^{j} with j ≥ 1.

Take k = 0: xz = 0^{n–j}1^{n}. It has fewer 0s than 1s, so it is not in L. This contradicts the lemma. Hence L is **not regular**.
:::

:::note Example 11 (Palindromes)
**Question.** Prove that L = {ww^{R} | w ∈ {0, 1}^{*}} is not regular (w^{R} is w written backwards).

**Solution.** Suppose L is regular with constant n. Choose the string **0^{n}110^{n}** = (0^{n}1)(10^{n}), which is in L.

Since \|xy\| ≤ n, y lies in the first group of 0s: y = 0^{j}, j ≥ 1. For k = 2 we get 0^{n+j}110^{n}. The two 1s are the only ones and must be the middle of a string of L, but now there are more 0s on the left. So it is not in L. Contradiction: L is **not regular**.
:::

:::note Example 12 (More 0s than 1s)
**Question.** Prove that L = {0^{i}1^{j} | i > j} is not regular.

**Solution.** Suppose L is regular with constant n. Choose **w = 0^{n+1}1^{n}**. Again y = 0^{j} with j ≥ 1. Pumping **up** does not help here, because more 0s are allowed. So we pump **down**: k = 0 gives 0^{n+1–j}1^{n}. Since j ≥ 1, the number of 0s is at most n, so it is not greater than the number of 1s. The string is not in L. Contradiction.
:::

:::note Example 13 (Prime lengths)
**Question.** Prove that L = {1^{p} | p is a prime number} is not regular.

**Solution.** Suppose L is regular with constant n. Choose a prime **p ≥ n + 2** (there are infinitely many primes) and w = 1^{p}. Let w = xyz and \|y\| = m. Then 1 ≤ m ≤ n and \|xz\| = p – m.

Take **k = p – m**. The length of xy^{k}z is

\|xz\| + k\|y\| = (p – m) + (p – m)m = **(p – m)(m + 1)**

Both factors are greater than 1: m + 1 ≥ 2, and p – m ≥ (n + 2) – n = 2. So the length is not a prime, and the string is not in L. Contradiction.
:::

:::note Example 14 (Square lengths)
**Question.** Prove that L = {0^{s} | s is a perfect square} is not regular.

**Solution.** Suppose L is regular with constant n. Choose w = 0^{m} with m = n^{2}. Let w = xyz, 1 ≤ \|y\| ≤ n. Take k = 2. The length of xyyz satisfies

n^{2} < n^{2} + \|y\| ≤ n^{2} + n < n^{2} + 2n + 1 = (n + 1)^{2}

It lies **between two consecutive squares**, so it is not a square. Contradiction.
:::

# 2.5 Closure Properties of Regular Languages

A **closure property** says: if we start with regular languages and do a certain operation, the result is regular again.

**The regular languages are closed under:** union, intersection, complement, difference, reversal, closure (star), concatenation, homomorphism and inverse homomorphism.

## 2.5.1 Union, concatenation and star

If L = L(R) and M = L(S) for regular expressions R and S, then R + S, RS and R^{*} are regular expressions for L ∪ M, LM and L^{*}. So these languages are regular. ∎

## 2.5.2 Complement

The **complement** of L with respect to Σ is Σ^{*} – L: all strings over Σ that are not in L.

**Theorem 3.** If L is regular, then its complement is regular.

**Proof.** Let L = L(A) for a **DFA** A = (Q, Σ, δ, q_{0}, F). Let B = (Q, Σ, δ, q_{0}, **Q – F**): the accepting and the non-accepting states are exchanged. w is in L(B) exactly when δ^{*}(q_{0}, w) is in Q – F, that is exactly when w is not in L(A). ∎

**Attention:** this works only for a DFA with all transitions. An NFA must first be converted. Example: the DFA for "does not contain 110" in module 1 was made in this way.

## 2.5.3 Intersection

**By De Morgan's law:** L ∩ M is the complement of (complement of L ∪ complement of M). Union and complement are already shown, so L ∩ M is regular.

**Direct proof: the product construction.** Let A_{L} = (Q_{L}, Σ, δ_{L}, q_{L}, F_{L}) and A_{M} = (Q_{M}, Σ, δ_{M}, q_{M}, F_{M}) be DFA's. Build

**A = (Q_{L} × Q_{M}, Σ, δ, (q_{L}, q_{M}), F_{L} × F_{M})** with **δ((p, q), a) = (δ_{L}(p, a), δ_{M}(q, a))**

A runs both automata **at the same time**. It accepts when **both** accept. ∎

:::note Example 15 (Product automaton)
**Question.** L = strings with an even number of 0s, M = strings that end with 1. Construct a DFA for L ∩ M.

**Solution.** DFA for L (A = even, B = odd):

| δ | 0 | 1 |
|---|---|---|
| → \* A | B | A |
| B | A | B |

DFA for M (Q = the last symbol was 1):

| δ | 0 | 1 |
|---|---|---|
| → P | P | Q |
| \* Q | P | Q |

**Product:** start state (A, P), written AP. Accepting: A and Q together, AQ.

| δ | 0 | 1 |
|---|---|---|
| → AP | BP | AQ |
| BP | AP | BQ |
| \* AQ | BP | AQ |
| BQ | AP | BQ |

Example for one entry: δ(AP, 0) = (δ(A, 0), δ(P, 0)) = (B, P) = BP. **Test:** 1001 has two 0s and ends with 1: AP → AQ → BP → AP → AQ: accepted.

With the accepting states AP, AQ and BQ the same automaton would accept the **union** L ∪ M.
:::

:::fig Product automaton for the intersection
type: draw
size: 460 95
pline 114.6 67.5 115.1 66 115.6 64.5 116.0 63 116.4 61.5 116.7 60 117.0 58.5 117.3 57 117.5 55.5 117.7 54 117.8 52.5 117.9 51 118.0 49.5 118.0 48 118.0 46.5 117.9 45 117.8 43.5 117.7 42 117.5 40.5 117.3 39 117.0 37.5 116.7 36 116.4 34.5 116.0 33 115.6 31.5 navy
arrow 116.4 34.5 115.1 30 navy
text 125.4 45.4 "0" center size=7.2
arrow 121 78 248.4 78 navy
text 185 80.9 "1" center size=7.2
pline 105.4 28.5 104.9 30 104.4 31.5 104.0 33 103.6 34.5 103.3 36 103.0 37.5 102.7 39 102.5 40.5 102.3 42 102.2 43.5 102.1 45 102.0 46.5 102.0 48 102.0 49.5 102.1 51 102.2 52.5 102.3 54 102.5 55.5 102.7 57 103.0 58.5 103.3 60 103.6 61.5 104.0 63 104.4 64.5 navy
arrow 103.6 61.5 104.9 66 navy
text 94.6 45.4 "0" center size=7.2
arrow 121 18 248.4 18 navy
text 185 20.9 "1" center size=7.2
arrow 249.8 73.9 120.8 22.3 navy
text 221.3 64.6 "0" center size=7.2
pline 269.6 74.1 270.4 73 271.3 72.1 272.4 71.4 273.6 70.9 274.8 70.6 276.1 70.5 277.4 70.6 278.7 71 279.8 71.5 280.9 72.3 281.8 73.2 282.5 74.3 283.1 75.5 283.4 76.7 283.5 78 283.4 79.3 283.1 80.5 282.5 81.7 281.8 82.8 280.9 83.7 279.8 84.5 278.7 85 277.4 85.4 276.1 85.5 274.8 85.4 273.6 85.1 272.4 84.6 271.3 83.9 270.4 83 navy
arrow 271.3 83.9 269.6 81.9 navy
text 289.7 75.4 "1" center size=7.2
arrow 249.8 22.1 120.8 73.7 navy
text 216.7 25.6 "0" center size=7.2
pline 269.6 14.1 270.4 13 271.3 12.1 272.4 11.4 273.6 10.9 274.8 10.6 276.1 10.5 277.4 10.6 278.7 11 279.8 11.5 280.9 12.3 281.8 13.2 282.5 14.3 283.1 15.5 283.4 16.7 283.5 18 283.4 19.3 283.1 20.5 282.5 21.7 281.8 22.8 280.9 23.7 279.8 24.5 278.7 25 277.4 25.4 276.1 25.5 274.8 25.4 273.6 25.1 272.4 24.6 271.3 23.9 270.4 23 navy
arrow 271.3 23.9 269.6 21.9 navy
text 289.7 15.4 "1" center size=7.2
circle 110 78 11 thin fill=blue
text 110 75.2 "AP" center bold size=8.4
circle 260 78 11 thin fill=green
circle 260 78 8.6 thin
text 260 75.2 "AQ" center bold size=8.4
circle 110 18 11 thin fill=blue
text 110 15.2 "BP" center bold size=8.4
circle 260 18 11 thin fill=blue
text 260 15.2 "BQ" center bold size=8.4
arrow 83 78 98.4 78 navy
text 90 81.4 "start" center italic size=6.6
:::

## 2.5.4 Difference

L – M is the set of strings in L that are not in M. **L – M = L ∩ (complement of M)**. Both operations keep the language regular, so L – M is regular. ∎

## 2.5.5 Reversal

w^{R} is the string w written backwards, and L^{R} = {w^{R} | w in L}.

**Theorem 4.** If L is regular, so is L^{R}.

**Proof with an automaton.** Take an automaton for L with one accepting state (possible with ε-arcs). (1) Reverse all arcs. (2) The old start state becomes the only accepting state. (3) The old accepting state becomes the start state. A path with the label w becomes a path with the label w^{R}.

**Proof with a regular expression E** (induction on the size). Basis: ε^{R} = ε, ∅^{R} = ∅, a^{R} = a. Induction:

- (E_{1} + E_{2})^{R} = E_{1}^{R} + E_{2}^{R}
- (E_{1}E_{2})^{R} = E_{2}^{R}E_{1}^{R} (the **order changes**)
- (E_{1}^{*})^{R} = (E_{1}^{R})^{*} ∎

**Example:** E = (01 + 1)^{*}0. E^{R} = 0((01 + 1)^{*})^{R} = **0(10 + 1)^{*}**.

## 2.5.6 Homomorphism and inverse homomorphism

A **homomorphism** h replaces every symbol by a string. For w = a_{1}a_{2}…a_{k}: h(w) = h(a_{1})h(a_{2})…h(a_{k}), and h(L) = {h(w) | w in L}.

**Example:** h(0) = ba, h(1) = c. Then h(0110) = ba·c·c·ba = baccba. For L = 01^{*}0 we get h(L) = **bac^{*}ba**.

**Theorem 5.** If L is regular, then h(L) is regular.

**Proof idea.** Let L = L(R). Replace every symbol a in R by the string h(a). By induction on the size of R the new expression h(R) has the language h(L(R)): for the basis this is the definition; union, concatenation and star are kept by h. ∎

The **inverse homomorphism** h^{–1}(L) is the set of all strings w such that **h(w) is in L**.

**Theorem 6.** If L is regular, then h^{–1}(L) is regular.

**Proof.** Let A = (Q, T, δ, q_{0}, F) be a DFA for L. Build B = (Q, Σ, γ, q_{0}, F) with the same states and **γ(q, a) = δ^{*}(q, h(a))**: for one symbol a, B makes the moves that A makes on the whole string h(a). By induction on \|w\|, γ^{*}(q_{0}, w) = δ^{*}(q_{0}, h(w)). So B accepts w exactly when A accepts h(w). ∎

:::note Example 16 (Inverse homomorphism)
**Question.** L = strings over {0, 1} with an even number of 0s. h(a) = 01, h(b) = 00. Find h^{–1}(L).

**Solution.** DFA for L: states A (even, accepting) and B (odd); 0 changes the state, 1 keeps it.

- γ(A, a) = δ^{*}(A, 01) = B, γ(B, a) = δ^{*}(B, 01) = A
- γ(A, b) = δ^{*}(A, 00) = A, γ(B, b) = δ^{*}(B, 00) = B

| δ | a | b |
|---|---|---|
| → \* A | B | A |
| B | A | B |

So h^{–1}(L) = all strings over {a, b} with an **even number of a's**.
:::

## 2.5.7 Closure properties prove that a language is not regular

:::note Example 17 (Equal number of 0s and 1s)
**Question.** Prove that L = {w | w has equally many 0s and 1s} is not regular.

**Solution.** Suppose L is regular. The language of 0^{*}1^{*} is regular. Then the intersection L ∩ L(0^{*}1^{*}) = {0^{n}1^{n} | n ≥ 0} must be regular too. But we proved with the pumping lemma that this kind of language is not regular. (The string ε makes no difference in the proof.) Contradiction: L is **not regular**.
:::

# 2.6 Equivalence and Minimization of Automata

**Questions:** do two DFA's accept the same language? What is the **smallest** DFA for a language?

## 2.6.1 Equivalent states

Two states p and q of a DFA are **equivalent** if for all strings w: δ^{*}(p, w) is accepting **if and only if** δ^{*}(q, w) is accepting. (They need not reach the same state.) If p and q are not equivalent, they are **distinguishable**: there is a string w that leads one of them to an accepting state and the other one not.

Example: an accepting and a non-accepting state are always distinguished by ε.

## 2.6.2 The table-filling algorithm

**Basis:** if p is accepting and q is not, the pair {p, q} is distinguishable: mark it.

**Induction:** if for some symbol a the pair {δ(p, a), δ(q, a)} is already marked, then mark {p, q} too. Repeat until nothing new can be marked.

**Theorem 7.** If two states are not marked by the table-filling algorithm, they are equivalent.

**Proof.** Suppose the theorem is false. Then there are "bad pairs": {p, q} is distinguishable, but not marked. Take the bad pair with the **shortest** distinguishing string w = a_{1}a_{2}…a_{n}. w is not ε, because then the basis would mark the pair. Let r = δ(p, a_{1}) and s = δ(q, a_{1}). The shorter string a_{2}…a_{n} distinguishes r and s. {r, s} is not a bad pair, because its string is shorter. So {r, s} is marked. But then the induction step marks {p, q}. Contradiction. ∎

## 2.6.3 Minimization of a DFA

1. **Remove** all states that cannot be reached from the start state.
2. Find all pairs of equivalent states with the **table-filling algorithm**.
3. Put equivalent states into one **block**. "Equivalent" is transitive, so every state is in exactly one block.
4. The blocks are the states of the new DFA. The block of the old start state is the start state; blocks with accepting states are accepting. If δ(q, a) = p, the block of q goes on a to the block of p.

:::note Example 18 (Minimization of a DFA with eight states)
**Question.** Minimize this DFA.

| δ | 0 | 1 |
|---|---|---|
| → A | C | B |
| B | C | E |
| C | G | H |
| D | F | D |
| \* E | H | F |
| F | D | H |
| G | C | G |
| \* H | E | F |

**Solution.** All states can be reached from A. In the table, x0, x1 and x2 show in which round the pair was marked; = means not marked.

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| **B** | x1 |  |  |  |  |  |  |
| **C** | x1 | x2 |  |  |  |  |  |
| **D** | x2 | x1 | x1 |  |  |  |  |
| **E** | x0 | x0 | x0 | x0 |  |  |  |
| **F** | x1 | x2 | = | x1 | x0 |  |  |
| **G** | x2 | x1 | x1 | = | x0 | x1 |  |
| **H** | x0 | x0 | x0 | x0 | = | x0 | x0 |

- **Round 0:** E and H are accepting, all others are not. All pairs with exactly one of them are marked.
- **Round 1:** on input 1 the states B, C and F go to an accepting state; A, D and G do not. So every pair of one of B, C, F with one of A, D, G is marked. On input 0 no state except E and H goes to an accepting state.
- **Round 2:** {A, D}: on 1 to {B, D}, marked. {A, G}: on 1 to {B, G}, marked. {B, C}: on 0 to {C, G}, marked. {B, F}: on 0 to {C, D}, marked.
- **Round 3:** {C, F}: on 0 to {G, D}, on 1 to H, H. {D, G}: on 0 to {F, C}, on 1 to {D, G}. {E, H}: on 0 to {H, E}, on 1 to F, F. Nothing new can be marked.

**Equivalent states:** C and F, D and G, E and H. **Blocks:** {A}, {B}, {C, F}, {D, G}, {E, H}.

| δ | 0 | 1 |
|---|---|---|
| → A | CF | B |
| CF | DG | EH |
| B | CF | EH |
| \* EH | EH | CF |
| DG | CF | DG |

The minimum-state DFA has **5** states.
:::

:::fig The minimum-state DFA
type: draw
size: 460 96.1
arrow 69.6 73.7 149.9 28.8 navy
text 113.1 54.1 "0" center size=7.2
arrow 71 79.1 148.4 79.1 navy
text 110 82 "1" center size=7.2
arrow 160 68.1 160 34.7 navy
text 167.4 48.5 "0" center size=7.2
arrow 171 79.1 258.4 79.1 navy
text 215 82 "1" center size=7.2
pline 149.0 20.2 146.2 19.6 143.5 19 140.8 18.5 138.0 18 135.2 17.5 132.5 17.1 129.8 16.7 127.0 16.4 124.2 16.1 121.5 15.8 118.8 15.6 116.0 15.4 113.2 15.3 110.5 15.2 107.8 15.1 105.0 15.1 102.2 15.1 99.5 15.2 96.8 15.3 94.0 15.4 91.2 15.6 88.5 15.8 85.7 16.1 83.0 16.4 80.2 16.7 77.5 17.1 74.7 17.5 72.0 18 69.2 18.5 66.5 19 navy
arrow 72 18 63.8 19.6 navy
text 105 7 "0" center size=7.2
pline 169.9 30.9 172.4 32.8 174.9 34.7 177.4 36.5 180.0 38.3 182.5 40.1 185.1 41.8 187.7 43.5 190.3 45.1 193.0 46.8 195.6 48.4 198.3 49.9 201.0 51.5 203.6 53 206.4 54.5 209.1 55.9 211.8 57.3 214.6 58.7 217.4 60.1 220.1 61.4 223.0 62.7 225.8 63.9 228.6 65.2 231.5 66.4 234.3 67.5 237.2 68.7 240.1 69.8 243.0 70.9 246.0 71.9 248.9 72.9 251.9 73.9 254.9 74.8 navy
arrow 248.9 72.9 257.9 75.7 navy
text 208.9 60.4 "1" center size=7.2
pline 61.0 26 63.8 26.6 66.5 27.2 69.2 27.7 72.0 28.2 74.8 28.7 77.5 29.1 80.2 29.5 83.0 29.8 85.8 30.1 88.5 30.4 91.2 30.6 94.0 30.8 96.8 30.9 99.5 31 102.2 31.1 105.0 31.1 107.8 31.1 110.5 31 113.2 30.9 116.0 30.8 118.8 30.6 121.5 30.4 124.2 30.1 127.0 29.8 129.8 29.5 132.5 29.1 135.2 28.7 138.0 28.2 140.8 27.7 143.5 27.2 navy
arrow 138 28.2 146.2 26.6 navy
text 105 34 "0" center size=7.2
pline 40.4 27 39.6 28.1 38.7 29 37.6 29.7 36.4 30.2 35.2 30.5 33.9 30.6 32.6 30.5 31.3 30.1 30.2 29.6 29.1 28.8 28.2 27.9 27.5 26.8 26.9 25.6 26.6 24.4 26.5 23.1 26.6 21.8 26.9 20.6 27.5 19.4 28.2 18.3 29.1 17.4 30.2 16.6 31.3 16.1 32.6 15.7 33.9 15.6 35.2 15.7 36.4 16 37.6 16.5 38.7 17.2 39.6 18.1 navy
arrow 38.7 17.2 40.4 19.2 navy
text 20.3 20.5 "1" center size=7.2
pline 279.6 75.2 280.4 74.1 281.3 73.2 282.4 72.5 283.6 72 284.8 71.7 286.1 71.6 287.4 71.7 288.7 72.1 289.8 72.6 290.9 73.4 291.8 74.3 292.5 75.4 293.1 76.6 293.4 77.8 293.5 79.1 293.4 80.4 293.1 81.6 292.5 82.8 291.8 83.9 290.9 84.8 289.8 85.6 288.7 86.1 287.4 86.5 286.1 86.6 284.8 86.5 283.6 86.2 282.4 85.7 281.3 85 280.4 84.1 navy
arrow 281.3 85 279.6 83 navy
text 299.7 76.5 "0" center size=7.2
pline 260.1 71.3 257.6 69.4 255.1 67.5 252.6 65.7 250.0 63.9 247.5 62.1 244.9 60.4 242.3 58.7 239.7 57.1 237.0 55.4 234.4 53.8 231.7 52.3 229.0 50.7 226.4 49.2 223.6 47.7 220.9 46.3 218.2 44.9 215.4 43.5 212.6 42.1 209.9 40.8 207.0 39.5 204.2 38.3 201.4 37 198.5 35.8 195.7 34.7 192.8 33.5 189.9 32.4 187.0 31.3 184.0 30.3 181.1 29.3 178.1 28.3 175.1 27.4 navy
arrow 181.1 29.3 172.1 26.5 navy
text 221.1 36.6 "1" center size=7.2
circle 60 79.1 11 thin fill=blue
text 60 76.3 "A" center bold size=7.6
circle 160 79.1 11 thin fill=blue
text 160 76.3 "B" center bold size=7.6
circle 270 79.1 11 thin fill=green
circle 270 79.1 8.6 thin
text 270 76.3 "EH" center bold size=7.6
circle 160 23.1 11 thin fill=blue
text 160 20.3 "CF" center bold size=7.6
circle 50 23.1 11 thin fill=blue
text 50 20.3 "DG" center bold size=7.6
arrow 33 79.1 48.4 79.1 navy
text 40 82.5 "start" center italic size=6.6
:::

:::note Example 19 (Minimization after the subset construction)
**Question.** In module 1 the NFA for strings that contain 001 gave this DFA with six states. Minimize it.

| δ | 0 | 1 |
|---|---|---|
| → A | B | A |
| B | C | A |
| C | C | D |
| \* D | E | D |
| \* E | F | D |
| \* F | F | D |

**Solution.**

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **B** | x2 |  |  |  |  |
| **C** | x1 | x1 |  |  |  |
| **D** | x0 | x0 | x0 |  |  |
| **E** | x0 | x0 | x0 | = |  |
| **F** | x0 | x0 | x0 | = | = |

Only the pairs of D, E and F are left. From these states every input leads again to D, E or F. All three accept everything, so they are one block. The result has **4** states: A, B, C and DEF.
:::

:::fig The minimum-state DFA for strings that contain 001
type: draw
size: 460 61.5
pline 82.5 26.6 85.0 27.2 87.5 27.7 90.0 28.2 92.5 28.7 95.0 29.1 97.5 29.5 100.0 29.8 102.5 30.1 105.0 30.4 107.5 30.6 110.0 30.8 112.5 30.9 115.0 31 117.5 31.1 120.0 31.1 122.5 31.1 125.0 31 127.5 30.9 130.0 30.8 132.5 30.6 135.0 30.4 137.5 30.1 140.0 29.8 142.5 29.5 145.0 29.1 147.5 28.7 150.0 28.2 152.5 27.7 155.0 27.2 navy
arrow 150 28.2 157.5 26.6 navy
text 120 34 "0" center size=7.2
pline 73.9 32.7 75.0 33.5 75.9 34.4 76.6 35.5 77.1 36.7 77.4 37.9 77.5 39.2 77.4 40.5 77.0 41.8 76.5 42.9 75.7 44 74.8 44.9 73.7 45.6 72.5 46.2 71.3 46.5 70.0 46.6 68.7 46.5 67.5 46.2 66.3 45.6 65.2 44.9 64.3 44 63.5 42.9 63.0 41.8 62.6 40.5 62.5 39.2 62.6 37.9 62.9 36.7 63.4 35.5 64.1 34.4 65.0 33.5 navy
arrow 64.1 34.4 66.1 32.7 navy
text 70 49.5 "1" center size=7.2
arrow 181 23.1 258.4 23.1 navy
text 220 26 "0" center size=7.2
pline 157.5 19.6 155.0 19 152.5 18.5 150.0 18 147.5 17.5 145.0 17.1 142.5 16.7 140.0 16.4 137.5 16.1 135.0 15.8 132.5 15.6 130.0 15.4 127.5 15.3 125.0 15.2 122.5 15.1 120.0 15.1 117.5 15.1 115.0 15.2 112.5 15.3 110.0 15.4 107.5 15.6 105.0 15.8 102.5 16.1 100.0 16.4 97.5 16.7 95.0 17.1 92.5 17.5 90.0 18 87.5 18.5 85.0 19 navy
arrow 90 18 82.5 19.6 navy
text 120 7 "1" center size=7.2
pline 273.9 32.7 275.0 33.5 275.9 34.4 276.6 35.5 277.1 36.7 277.4 37.9 277.5 39.2 277.4 40.5 277.0 41.8 276.5 42.9 275.7 44 274.8 44.9 273.7 45.6 272.5 46.2 271.3 46.5 270.0 46.6 268.7 46.5 267.5 46.2 266.3 45.6 265.2 44.9 264.3 44 263.5 42.9 263.0 41.8 262.6 40.5 262.5 39.2 262.6 37.9 262.9 36.7 263.4 35.5 264.1 34.4 265.0 33.5 navy
arrow 264.1 34.4 266.1 32.7 navy
text 270 49.5 "0" center size=7.2
arrow 281 23.1 358.4 23.1 navy
text 320 26 "1" center size=7.2
pline 373.9 32.7 375.0 33.5 375.9 34.4 376.6 35.5 377.1 36.7 377.4 37.9 377.5 39.2 377.4 40.5 377.0 41.8 376.5 42.9 375.7 44 374.8 44.9 373.7 45.6 372.5 46.2 371.3 46.5 370.0 46.6 368.7 46.5 367.5 46.2 366.3 45.6 365.2 44.9 364.3 44 363.5 42.9 363.0 41.8 362.6 40.5 362.5 39.2 362.6 37.9 362.9 36.7 363.4 35.5 364.1 34.4 365.0 33.5 navy
arrow 364.1 34.4 366.1 32.7 navy
text 370 49.5 "0, 1" center size=7.2
circle 70 23.1 11 thin fill=blue
text 70 20.3 "A" center bold size=8.4
circle 170 23.1 11 thin fill=blue
text 170 20.3 "B" center bold size=8.4
circle 270 23.1 11 thin fill=blue
text 270 20.3 "C" center bold size=8.4
circle 370 23.1 11 thin fill=green
circle 370 23.1 8.6 thin
text 370 20.3 "DEF" center bold size=7.2
arrow 43 23.1 58.4 23.1 navy
text 50 26.5 "start" center italic size=6.6
:::

## 2.6.4 Testing the equivalence of two DFA's

1. Put both automata together as **one** DFA with the states of both (it does not matter which start state is used).
2. Run the table-filling algorithm.
3. If the **two start states are equivalent**, the languages are equal. Otherwise they are different.

:::note Example 20 (Are two DFA's equivalent?)
**Question.** The first DFA has the states A (start, accepting) and B. The second has C (start, accepting), D, E (accepting) and F. Every symbol 0 or 1 leads A → B → A and C → D → E → F → C. Are they equivalent?

**Solution.**

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **B** | x0 |  |  |  |  |
| **C** | = | x0 |  |  |  |
| **D** | x0 | = | x0 |  |  |
| **E** | = | x0 | = | x0 |  |
| **F** | x0 | = | x0 | = | x0 |

**Round 0** marks all pairs with one accepting state. In the next round nothing more is marked, because the pairs of {A, C, E} go to pairs of {B, D, F}, and those go back to pairs of {A, C, E}.

The start states A and C are not marked: the automata are **equivalent**. Both accept the strings of even length. The blocks {A, C, E} and {B, D, F} also show that the second DFA can be reduced to two states.
:::

:::fig Two DFA’s for strings of even length
type: draw
size: 460 91
pline 61.2 47.5 63.5 48.1 65.7 48.6 68.0 49.1 70.3 49.6 72.5 50 74.8 50.4 77.0 50.7 79.2 51 81.5 51.3 83.8 51.5 86.0 51.7 88.2 51.8 90.5 51.9 92.8 52 95.0 52 97.2 52 99.5 51.9 101.8 51.8 104.0 51.7 106.2 51.5 108.5 51.3 110.8 51 113.0 50.7 115.2 50.4 117.5 50 119.8 49.6 122.0 49.1 124.2 48.6 126.5 48.1 navy
arrow 122 49.1 128.8 47.5 navy
text 95 54.9 "0, 1" center size=7.2
pline 128.8 40.5 126.5 39.9 124.2 39.4 122.0 38.9 119.8 38.4 117.5 38 115.2 37.6 113.0 37.3 110.8 37 108.5 36.7 106.2 36.5 104.0 36.3 101.8 36.2 99.5 36.1 97.2 36 95.0 36 92.8 36 90.5 36.1 88.2 36.2 86.0 36.3 83.8 36.5 81.5 36.7 79.2 37 77.0 37.3 74.8 37.6 72.5 38 70.2 38.4 68.0 38.9 65.8 39.4 63.5 39.9 navy
arrow 68 38.9 61.2 40.5 navy
text 95 27.9 "0, 1" center size=7.2
circle 50 44 11 thin fill=green
circle 50 44 8.6 thin
text 50 41.2 "A" center bold size=7.4
circle 140 44 11 thin fill=blue
text 140 41.2 "B" center bold size=7.4
arrow 23 44 38.4 44 navy
text 30 47.4 "start" center italic size=6.6
arrow 261 74 358.4 74 navy
text 310 76.9 "0, 1" center size=7.2
arrow 370 63 370 29.6 navy
text 383.1 43.4 "0, 1" center size=7.2
arrow 359 18 261.6 18 navy
text 310 9.9 "0, 1" center size=7.2
arrow 250 29 250 62.4 navy
text 236.9 43.4 "0, 1" center size=7.2
circle 250 74 11 thin fill=green
circle 250 74 8.6 thin
text 250 71.2 "C" center bold size=7.4
circle 370 74 11 thin fill=blue
text 370 71.2 "D" center bold size=7.4
circle 370 18 11 thin fill=green
circle 370 18 8.6 thin
text 370 15.2 "E" center bold size=7.4
circle 250 18 11 thin fill=blue
text 250 15.2 "F" center bold size=7.4
arrow 223 74 238.4 74 navy
text 230 77.4 "start" center italic size=6.6
:::

## 2.6.5 Why the minimized DFA cannot be beaten

**Theorem 8.** Let M be the DFA that the minimization gives for A. Then no DFA with the same language has fewer states than M.

**Proof.** Suppose N has fewer states than M and L(N) = L(M). Run the table-filling algorithm on M and N together. The start states of M and N are equivalent, because L(M) = L(N). If p and q are equivalent, then for every symbol their successors are equivalent too (otherwise we could distinguish p and q). Every state p of M can be reached by some string, so p is equivalent to the state of N that is reached by the same string. So **every** state of M is equivalent to at least one state of N. N has fewer states, so two states of M are equivalent to the **same** state of N, and therefore to each other. But M was built so that all its states are distinguishable. Contradiction. ∎

The minimum-state DFA is even **unique**, except for the names of the states. For **NFA's** this algorithm does not work: removing equivalent states does not always give the smallest NFA.

:::note Common mistakes in this module
- Reading 01^{*} as (01)^{*}. The star belongs only to the symbol before it.
- Writing ∅ when ε is meant. L + ∅ = L, but L∅ = ∅.
- Forgetting the old label R in R + QS^{*}P, or forgetting a pair of predecessor and successor.
- Adding the expressions of several accepting states in the wrong way: first do the elimination for each one, then take the union.
- Choosing a fixed string such as 000111 in a pumping lemma proof. The string must depend on n.
- Choosing the split xyz ourselves. The proof must work for every split with y ≠ ε and |xy| ≤ n.
- Using the pumping lemma to prove that a language is regular. That is not possible.
- Exchanging accepting and non-accepting states in an NFA to get the complement. First make a DFA.
- Minimizing without removing the unreachable states first.
:::

# 2.7 Practice (with answers)

:::panel
1. Write a regular expression for strings over {a, b} that begin and end with a. **Answer:** a(a + b)^{*}a + a
2. What is the language of (0 + 1)^{*}0? **Answer:** all strings that end with 0
3. Simplify ε + 0^{*}0. **Answer:** 0^{*}
4. Label of q → p after removing s: R = 0, Q = 1, S = 0, P = 1. **Answer:** 0 + 10^{*}1
5. How many states has the ε-NFA for a + b made by the construction? **Answer:** 6
6. Reverse 0(1 + 00)^{*}. **Answer:** (1 + 00)^{*}0
7. h(a) = 01, h(b) = ε: find h(abba). **Answer:** 0101
8. In the pumping lemma, what does k = 0 mean? **Answer:** y is deleted
9. Is {0^{n}1^{n} | n ≤ 100} regular? **Answer:** yes, it is finite
10. Two DFA's have 3 and 4 states. How many states has the product at most? **Answer:** 12
11. Can a minimum-state DFA have two dead states? **Answer:** no, they would be equivalent
:::

# Quick Revision

:::panel
- RE: constants ε, ∅, a; operators +, concatenation, star. Order: star, concatenation, +.
- State elimination: new label R + QS^{*}P.
- Two states left: (R + SU^{*}T)^{*}SU^{*}. One state left: R^{*}. Several accepting states: sum.
- RE to ε-NFA: one accepting state, no arc into the start, none out of the accepting state; join with ε-arcs.
- Uses: lexical analysers (longest match, first rule), text search, UNIX notation.
- Pumping lemma: w = xyz, y ≠ ε, |xy| ≤ n, xy^{k}z ∈ L for all k ≥ 0.
- Proof of the lemma: n states, n + 1 positions, pigeonhole principle, loop.
- Closed under union, concatenation, star, complement, intersection, difference, reversal, homomorphism, inverse homomorphism.
- Complement: exchange accepting and non-accepting states of a DFA. Intersection: product construction.
- Equivalent states: the same answer for every string. Table filling marks distinguishable pairs.
- Minimize: remove unreachable states, fill the table, join blocks. The result is the unique smallest DFA.
- Equivalence of two DFA's: check whether the start states are equivalent.
:::

# 2.8 Important Exam Questions

:::panel
1. Define regular expressions. Explain the operators and their precedence.
2. Write regular expressions for given languages (containing 01, no two consecutive 0s, even number of a's, and so on).
3. Explain the state elimination method and convert a given DFA to a regular expression.
4. Prove that every language of a regular expression is accepted by an ε-NFA.
5. Construct an ε-NFA for (a + b)^{*}ab or a similar expression.
6. Explain the applications of regular expressions: UNIX, lexical analysis, text patterns.
7. State and prove the pumping lemma for regular languages.
8. Prove that these languages are not regular: 0^{n}1^{n}, ww^{R}, 1^{p} with p prime, 0^{i}1^{j} with i > j.
9. Show that regular languages are closed under union, complement, intersection and difference.
10. Construct the product automaton for two given DFA's.
11. Prove closure under reversal, homomorphism and inverse homomorphism.
12. Define equivalent and distinguishable states. Explain the table-filling algorithm.
13. Minimize a given DFA with the table-filling algorithm.
14. How do we test whether two DFA's are equivalent? Explain with an example.
:::
