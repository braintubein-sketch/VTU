---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 5
title: Turing Machines and Undecidability
syllabus: Introduction to Turing machines: problems that computers cannot solve, the Turing machine, programming techniques for Turing machines, extensions to the basic Turing machine; undecidability: a language that is not recursively enumerable, an undecidable problem that is RE.  
---

# 5.1 Problems That Computers Cannot Solve

Some problems cannot be solved by **any** program, no matter how fast the computer is. We first show this informally with programs, and then exactly with Turing machines.

## 5.1.1 Programs that print "hello, world"

**The hello-world problem:** given a program P and an input I, does P, when it runs with the input I, print `hello, world` as its first 12 characters?

For a simple program one look is enough. But consider a program that searches for whole numbers x, y, z ≥ 1 with x^{n} + y^{n} = z^{n} for the input n, and prints `hello, world` when it finds them. For n = 2 it prints, because 3^{2} + 4^{2} = 5^{2}. For n > 2 it never prints, but to know this, mathematicians needed about 350 years (Fermat's last theorem). So a tester for such programs would have to answer very hard mathematical questions.

## 5.1.2 The hypothetical hello-world tester

**Claim.** There is no program H that takes any program P and any input I and always answers correctly "yes" or "no" to the hello-world problem.

**Proof by contradiction.** Suppose H exists.

:::fig The hello-world tester H: it always answers yes or no
type: draw
size: 460 57.6
poly 150 7.6 300 7.6 300 51.6 150 51.6 thin fill=lav
text 225 26.8 "hypothetical tester H" center size=7.8
text 60 43 "program P" center size=7.6
text 60 7 "input I" center size=7.6
arrow 88 47.6 149 39.6 navy
arrow 88 13.6 149 21.6 navy
arrow 300 39.6 350 47.6 navy
arrow 300 21.6 350 13.6 navy
text 354 43 "yes: P with I prints hello" left size=7.2
text 354 8 "no" left size=7.2
:::

**Step 1: H_{1}.** Change H so that it prints `hello, world` **in place of "no"**. This is easy: the place where "no" is printed is changed.

**Step 2: H_{2}.** Change H_{1} so that it takes only **one** input, a program P. It makes a copy of P and uses it both as the program and as the input (P = I).

:::fig The changed tester H_{2}: one input P, and it prints hello in place of no
type: draw
size: 460 56.6
poly 150 10.6 270 10.6 270 50.6 150 50.6 thin fill=lav
text 210 27.8 "H_{2}" center size=7.8
text 70 26 "program P" center size=7.6
arrow 98 30.6 149 30.6 navy
arrow 270 38.6 320 48.6 navy
arrow 270 22.6 320 12.6 navy
text 324 44 "yes: P with input P prints hello" left size=7.2
text 324 7 "hello: P with input P does not" left size=7.2
:::

**Step 3: give H_{2} to itself.** What does H_{2} do with the input H_{2}?

- Suppose it prints **yes**. This means: "the program H_{2} with the input H_{2} prints hello, world." But we just said that it prints yes. Contradiction.
- Suppose it prints **hello, world**. This means: "H_{2} with the input H_{2} does **not** print hello, world." But it does. Contradiction.

Both answers are wrong. So H_{2} cannot exist. H_{2} was made from H by simple changes, so **H cannot exist** either. ∎

A problem that no algorithm can solve is called **undecidable**.

## 5.1.3 Reducing one problem to another

When we know one undecidable problem, we can use it to show that others are undecidable.

**Reduction.** Let P_{1} be undecidable, and P_{2} a new problem. Find a construction (an algorithm) that changes every instance of P_{1} into an instance of P_{2} **with the same answer**. If P_{2} could be decided, then P_{1} could be decided too: construct, then decide. This is impossible. So **P_{2} is undecidable**.

:::fig A reduction from P_{1} to P_{2}
type: draw
size: 460 58
poly 25 18.6 115 18.6 115 44.6 25 44.6 thin fill=cream
text 70 28.9 "instance of P_{1}" center size=7.4
poly 165 18.6 255 18.6 255 44.6 165 44.6 thin fill=blue
text 210 28.9 "construct" center size=7.4
poly 305 18.6 395 18.6 395 44.6 305 44.6 thin fill=green
text 350 28.9 "decide P_{2}" center size=7.4
arrow 115 31.6 164 31.6 navy
arrow 255 31.6 304 31.6 navy
text 280 35 "instance of P_{2}" center size=6.6
arrow 395 37.6 424 49.6 navy
arrow 395 25.6 424 13.6 navy
text 428 46 "yes" left size=7.4
text 428 7 "no" left size=7.4
:::

**Attention to the direction:** reduce the **known** undecidable problem **to** the new one, not the other way.

:::note Example 1 (Does a program call the function foo?)
**Question.** Show that the following problem is undecidable: does program Q with input y ever call a function named foo?

**Solution.** We reduce the hello-world problem to it. Given a program P and input I:

1. If P has a function named foo, rename it and all its calls.
2. Add to P a new function foo that does nothing.
3. Change P so that it stores the first 12 characters that it prints in an array.
4. Change P so that after every output it checks the array. If it contains hello, world, then call foo.

The new program Q with the input y = I calls foo **if and only if** P with the input I prints hello, world. If we could decide "calls foo", we could decide the hello-world problem. This is impossible, so the problem is **undecidable**.
:::

# 5.2 The Turing Machine

**History.** At the beginning of the 20th century **Hilbert** asked for an algorithm that decides the truth of every mathematical statement. In 1931 **Gödel** showed that no such system can be complete. In 1936 **Alan Turing** proposed a model of any possible computation, the **Turing machine**. Other models were proposed too, and all of them have the same power.

**The Church–Turing thesis:** everything that can be computed by any algorithm can be computed by a Turing machine. This cannot be proved, because "algorithm" is not a formal notion, but nobody has found a counterexample.

**Why Turing machines and not programs?** They are so simple that we can describe their whole state exactly and prove statements about them. Still they can do everything that a computer can do.

## 5.2.1 Notation

:::fig A Turing machine: finite control, tape head and an infinite tape
type: draw
size: 460 90
poly 180 56 270 56 270 84 180 84 thin fill=blue
text 225 67.2 "finite control" center size=7.8
poly 69 7 93 7 93 25 69 25 thin fill=white
text 81 13.3 "…" center size=7.6
poly 93 7 117 7 117 25 93 25 thin fill=cream
text 105 13.3 "B" center size=7.6
poly 117 7 141 7 141 25 117 25 thin fill=cream
text 129 13.3 "B" center size=7.6
poly 141 7 165 7 165 25 141 25 thin fill=cream
text 153 13.3 "X_{1}" center size=7.6
poly 165 7 189 7 189 25 165 25 thin fill=cream
text 177 13.3 "X_{2}" center size=7.6
poly 189 7 213 7 213 25 189 25 thin fill=white
text 201 13.3 "…" center size=7.6
poly 213 7 237 7 237 25 213 25 thin fill=cream
text 225 13.3 "X_{i}" center size=7.6
poly 237 7 261 7 261 25 237 25 thin fill=white
text 249 13.3 "…" center size=7.6
poly 261 7 285 7 285 25 261 25 thin fill=cream
text 273 13.3 "X_{n}" center size=7.6
poly 285 7 309 7 309 25 285 25 thin fill=cream
text 297 13.3 "B" center size=7.6
poly 309 7 333 7 333 25 309 25 thin fill=cream
text 321 13.3 "B" center size=7.6
poly 333 7 357 7 357 25 333 25 thin fill=white
text 345 13.3 "…" center size=7.6
poly 357 7 381 7 381 25 357 25 thin fill=white
text 369 13.3 "…" center size=7.6
arrow 225 56 225 26.5 navy
text 262 37.4 "tape head" center italic size=7.2
:::

A Turing machine (TM) has a **finite control**, a **tape** that is infinite in both directions and divided into **cells**, and a **tape head** that is always at one cell. At the beginning the input is on the tape, all other cells contain the **blank** B, and the head is at the leftmost input symbol.

**In one move the TM**

1. **changes its state** (perhaps to the same one),
2. **writes** a symbol in the cell that it reads (perhaps the same one),
3. **moves the head** one cell to the left or to the right.

**Definition.** A Turing machine is a seven-tuple **M = (Q, Σ, Γ, δ, q_{0}, B, F)**:

- **Q:** a finite set of states
- **Σ:** the finite set of input symbols
- **Γ:** the set of **tape symbols**; Σ is a subset of Γ
- **δ:** the transition function. **δ(q, X) = (p, Y, D)**: in state q with symbol X under the head, go to state p, write Y, and move in the direction D = L (left) or R (right). δ may be undefined for some arguments.
- **q_{0}:** the start state
- **B:** the blank symbol, in Γ but not in Σ
- **F:** the set of accepting (final) states

## 5.2.2 Instantaneous descriptions

An **ID** is a string **X_{1}X_{2}…X_{i–1} q X_{i}X_{i+1}…X_{n}**: q is the state, the head is at the symbol X_{i} directly **right of q**, and X_{1}…X_{n} is the part of the tape between the leftmost and the rightmost non-blank symbol (and the head).

**Moves.** If δ(q, X_{i}) = (p, Y, L), then X_{1}…X_{i–1}qX_{i}…X_{n} **⊢** X_{1}…X_{i–2}pX_{i–1}YX_{i+1}…X_{n}. If δ(q, X_{i}) = (p, Y, R), then it ⊢ X_{1}…X_{i–1}YpX_{i+1}…X_{n}. ⊢^{*} means zero or more moves.

**Transition diagram:** the label **X/Y D** on the arc from q to p means δ(q, X) = (p, Y, D).

:::note Example 2 (A Turing machine for 0^{n}1^{n})
**Question.** Design a TM for L = {0^{n}1^{n} | n ≥ 1}. Show its moves for 0011.

**Solution.** **Idea:** change the leftmost 0 to X, go right to the leftmost 1 and change it to Y, go back to the last X, one step right, and repeat. If no 0 is left, check that only Y's remain.

- q_{0}: reads the next 0 and makes it X; if there is a Y, all 0s are done: go to q_{3}
- q_{1}: moves right over 0 and Y to the first 1, makes it Y
- q_{2}: moves left over Y and 0 to the X
- q_{3}: moves right over the Y's; if B comes, accept

| State | 0 | 1 | X | Y | B |
|---|---|---|---|---|---|
| → q_{0} | (q_{1}, X, R) | – | – | (q_{3}, Y, R) | – |
| q_{1} | (q_{1}, 0, R) | (q_{2}, Y, L) | – | (q_{1}, Y, R) | – |
| q_{2} | (q_{2}, 0, L) | – | (q_{0}, X, R) | (q_{2}, Y, L) | – |
| q_{3} | – | – | – | (q_{3}, Y, R) | (q_{4}, B, R) |
| \* q_{4} | – | – | – | – | – |

**Moves for 0011:** **q_{0}**0011 ⊢ X**q_{1}**011 ⊢ X0**q_{1}**11 ⊢ X**q_{2}**0Y1 ⊢**q_{2}**X0Y1 ⊢ X**q_{0}**0Y1 ⊢ XX**q_{1}**Y1 ⊢ XXY**q_{1}**1 ⊢ XX**q_{2}**YY ⊢ X**q_{2}**XYY ⊢ XX**q_{0}**YY ⊢ XXY**q_{3}**Y ⊢ XXYY**q_{3}**B ⊢ XXYYB**q_{4}**B

q_{4} is accepting. For 001 the machine finds no 1 for the second 0: q_{1} reads B, there is no move, and the string is not accepted. For 011 state q_{3} finds a 1 and stops.
:::

:::fig Turing machine for 0^{n}1^{n}, n ≥ 1
type: draw
size: 460 138.4
arrow 92 93 202.4 93 navy
text 147.5 95.9 " " center size=7.2
arrow 80 81 80 31.6 navy
text 87.4 53.4 " " center size=7.2
arrow 227 93 337.4 93 navy
text 282.5 95.9 " " center size=7.2
pline 218.9 103.6 220.0 104.4 220.9 105.3 221.6 106.4 222.1 107.6 222.4 108.8 222.5 110.1 222.4 111.4 222.0 112.7 221.5 113.8 220.7 114.9 219.8 115.8 218.7 116.5 217.5 117.1 216.3 117.4 215.0 117.5 213.7 117.4 212.5 117.1 211.3 116.5 210.2 115.8 209.3 114.9 208.5 113.8 208.0 112.7 207.6 111.4 207.5 110.1 207.6 108.8 207.9 107.6 208.4 106.4 209.1 105.3 210.0 104.4 navy
arrow 209.1 105.3 211.1 103.6 navy
text 215 120.4 " " center size=7.2
pline 336.5 88.1 329.8 85.8 323.0 83.6 316.2 81.6 309.5 79.7 302.7 78 296.0 76.4 289.3 74.9 282.5 73.5 275.8 72.3 269.0 71.2 262.3 70.2 255.5 69.3 248.8 68.6 242.0 68 235.2 67.6 228.5 67.3 221.8 67.1 215.0 67 208.2 67.1 201.5 67.3 194.8 67.6 188.0 68 181.2 68.6 174.5 69.3 167.8 70.2 161.0 71.2 154.2 72.3 147.5 73.5 140.8 74.9 134.0 76.4 127.2 78 120.5 79.7 113.8 81.6 107.0 83.6 100.2 85.8 navy
arrow 113.8 81.6 93.5 88.1 navy
text 215 58.9 " " center size=7.2
pline 353.9 103.6 355.0 104.4 355.9 105.3 356.6 106.4 357.1 107.6 357.4 108.8 357.5 110.1 357.4 111.4 357.0 112.7 356.5 113.8 355.7 114.9 354.8 115.8 353.7 116.5 352.5 117.1 351.3 117.4 350.0 117.5 348.7 117.4 347.5 117.1 346.3 116.5 345.2 115.8 344.3 114.9 343.5 113.8 343.0 112.7 342.6 111.4 342.5 110.1 342.6 108.8 342.9 107.6 343.4 106.4 344.1 105.3 345.0 104.4 navy
arrow 344.1 105.3 346.1 103.6 navy
text 350 120.4 " " center size=7.2
arrow 92 19 202.4 19 navy
text 147.5 21.9 " " center size=7.2
pline 69.4 22.9 68.6 24 67.7 24.9 66.6 25.6 65.4 26.1 64.2 26.4 62.9 26.5 61.6 26.4 60.3 26 59.2 25.5 58.1 24.7 57.2 23.8 56.5 22.7 55.9 21.5 55.6 20.3 55.5 19 55.6 17.7 55.9 16.5 56.5 15.3 57.2 14.2 58.1 13.3 59.2 12.5 60.3 12 61.6 11.6 62.9 11.5 64.2 11.6 65.4 11.9 66.6 12.4 67.7 13.1 68.6 14 navy
arrow 67.7 13.1 69.4 15.1 navy
text 49.3 16.4 " " center size=7.2
circle 80 93 12 thin fill=blue
text 80 90.2 "q_{0}" center bold size=7.8
circle 215 93 12 thin fill=blue
text 215 90.2 "q_{1}" center bold size=7.8
circle 350 93 12 thin fill=blue
text 350 90.2 "q_{2}" center bold size=7.8
circle 80 19 12 thin fill=blue
text 80 16.2 "q_{3}" center bold size=7.8
circle 215 19 12 thin fill=green
circle 215 19 9.6 thin
text 215 16.2 "q_{4}" center bold size=7.8
arrow 52 93 67.4 93 navy
text 59 96.4 "start" center italic size=6.6
text 147 96.4 "0/X R" center size=6.9
text 76 50.4 "Y/Y R" right size=6.9
text 234 126.4 "0/0 R" left size=6.9
text 234 117.4 "Y/Y R" left size=6.9
text 282 96.4 "1/Y L" center size=6.9
text 369 126.4 "0/0 L" left size=6.9
text 369 117.4 "Y/Y L" left size=6.9
text 215 52.4 "X/X R" center size=6.9
text 45 32.4 "Y/Y R" right size=6.9
text 147 22.4 "B/B R" center size=6.9
:::

## 5.2.3 The language of a Turing machine

**L(M) = {w in Σ^{*} | q_{0}w ⊢^{*} αpβ for some p in F and any tape strings α and β}**. The TM need not read all its input, and it may accept at any time.

- A language that is accepted by some TM is called **recursively enumerable (RE)**.
- A TM **halts** if it comes to a state q and a symbol X with no move δ(q, X). We may always assume that a TM halts when it accepts.
- But for strings **not** in the language the TM may **run for ever**.
- If a TM halts for **every** input, accepting or not, its language is called **recursive**. Such a TM is an **algorithm**, and a problem with a recursive language is **decidable**.

## 5.2.4 More Turing machines

:::note Example 3 (A Turing machine for a^{n}b^{n}c^{n})
**Question.** Design a TM for L = {a^{n}b^{n}c^{n} | n ≥ 1}. (This language is not context-free.)

**Solution.** In every round one a becomes X, one b becomes Y and one c becomes Z.

- q_{0}: a → X; if there is a Y, no a is left: go to q_{4}
- q_{1}: move right over a and Y to the first b, make it Y
- q_{2}: move right over b and Z to the first c, make it Z
- q_{3}: move left to the X, then one step right
- q_{4}: check that only Y's and Z's follow until B

| State | a | b | c | X | Y | Z | B |
|---|---|---|---|---|---|---|---|
| → q_{0} | (q_{1}, X, R) | – | – | – | (q_{4}, Y, R) | – | – |
| q_{1} | (q_{1}, a, R) | (q_{2}, Y, R) | – | – | (q_{1}, Y, R) | – | – |
| q_{2} | – | (q_{2}, b, R) | (q_{3}, Z, L) | – | – | (q_{2}, Z, R) | – |
| q_{3} | (q_{3}, a, L) | (q_{3}, b, L) | – | (q_{0}, X, R) | (q_{3}, Y, L) | (q_{3}, Z, L) | – |
| q_{4} | – | – | – | – | (q_{4}, Y, R) | (q_{4}, Z, R) | (q_{5}, B, R) |
| \* q_{5} | – | – | – | – | – | – | – |

**Tape for aabbcc after each round:** aabbcc → XaYbZc → XXYYZZ. Then q_{0} reads Y, q_{4} moves over YYZZ, reads B, and accepts.
:::

:::note Example 4 (A Turing machine for palindromes)
**Question.** Design a TM that accepts the palindromes over {0, 1}. Show its moves for 010.

**Solution.** Erase the first symbol and **remember it in the state**. Go to the right end. The last symbol must be equal: erase it. Go back to the left end and repeat. If nothing is left, accept. (If one symbol in the middle is left, the TM erases it and then reads a blank at the right end: accept too.)

- q_{1}: 0 was erased; q_{2}: 1 was erased (both move right)
- q_{3}: expects 0 at the end; q_{4}: expects 1 at the end
- q_{5}: move left to the blank

| State | 0 | 1 | B |
|---|---|---|---|
| → q_{0} | (q_{1}, B, R) | (q_{2}, B, R) | (q_{6}, B, R) |
| q_{1} | (q_{1}, 0, R) | (q_{1}, 1, R) | (q_{3}, B, L) |
| q_{2} | (q_{2}, 0, R) | (q_{2}, 1, R) | (q_{4}, B, L) |
| q_{3} | (q_{5}, B, L) | – | (q_{6}, B, R) |
| q_{4} | – | (q_{5}, B, L) | (q_{6}, B, R) |
| q_{5} | (q_{5}, 0, L) | (q_{5}, 1, L) | (q_{0}, B, R) |
| \* q_{6} | – | – | – |

**Moves for 010:** **q_{0}**010 ⊢**q_{1}**10 ⊢ 1**q_{1}**0 ⊢ 10**q_{1}**B ⊢ 1**q_{3}**0 ⊢**q_{5}**1 ⊢**q_{5}**B1 ⊢**q_{0}**1 ⊢**q_{2}**B ⊢**q_{4}**B ⊢**q_{6}**B
:::

:::fig Turing machine for palindromes
type: draw
size: 460 190.4
arrow 60.7 95.6 138.7 56.6 navy
text 102.8 79.1 " " center size=7.2
arrow 62 101 212.4 101 navy
text 137.5 103.9 " " center size=7.2
arrow 60.7 106.4 138.7 145.4 navy
text 97.2 129.1 " " center size=7.2
pline 153.9 161.6 155.0 162.4 155.9 163.3 156.6 164.4 157.1 165.6 157.4 166.8 157.5 168.1 157.4 169.4 157.0 170.7 156.5 171.8 155.7 172.9 154.8 173.8 153.7 174.5 152.5 175.1 151.3 175.4 150.0 175.5 148.7 175.4 147.5 175.1 146.3 174.5 145.2 173.8 144.3 172.9 143.5 171.8 143.0 170.7 142.6 169.4 142.5 168.1 142.6 166.8 142.9 165.6 143.4 164.4 144.1 163.3 145.0 162.4 navy
arrow 144.1 163.3 146.1 161.6 navy
text 150 178.4 " " center size=7.2
arrow 162 151 287.4 151 navy
text 225 153.9 " " center size=7.2
pline 153.9 61.6 155.0 62.4 155.9 63.3 156.6 64.4 157.1 65.6 157.4 66.8 157.5 68.1 157.4 69.4 157.0 70.7 156.5 71.8 155.7 72.9 154.8 73.8 153.7 74.5 152.5 75.1 151.3 75.4 150.0 75.5 148.7 75.4 147.5 75.1 146.3 74.5 145.2 73.8 144.3 72.9 143.5 71.8 143.0 70.7 142.6 69.4 142.5 68.1 142.6 66.8 142.9 65.6 143.4 64.4 144.1 63.3 145.0 62.4 navy
arrow 144.1 63.3 146.1 61.6 navy
text 150 78.4 " " center size=7.2
arrow 162 51 287.4 51 navy
text 225 53.9 " " center size=7.2
arrow 290 144.3 235.5 108 navy
text 266.1 117.9 " " center size=7.2
arrow 310.8 145.8 393.6 106.4 navy
text 355.2 129.1 " " center size=7.2
arrow 290 57.7 235.5 94 navy
text 258.9 67.9 " " center size=7.2
arrow 310.8 56.2 393.6 95.6 navy
text 349.8 79.1 " " center size=7.2
pline 408.9 111.6 410.0 112.4 410.9 113.3 411.6 114.4 412.1 115.6 412.4 116.8 412.5 118.1 412.4 119.4 412.0 120.7 411.5 121.8 410.7 122.9 409.8 123.8 408.7 124.5 407.5 125.1 406.3 125.4 405.0 125.5 403.7 125.4 402.5 125.1 401.3 124.5 400.2 123.8 399.3 122.9 398.5 121.8 398.0 120.7 397.6 119.4 397.5 118.1 397.6 116.8 397.9 115.6 398.4 114.4 399.1 113.3 400.0 112.4 navy
arrow 399.1 113.3 401.1 111.6 navy
text 405 128.4 " " center size=7.2
circle 50 101 12 thin fill=blue
text 50 98.2 "q_{0}" center bold size=7.8
circle 150 151 12 thin fill=blue
text 150 148.2 "q_{1}" center bold size=7.8
circle 300 151 12 thin fill=blue
text 300 148.2 "q_{3}" center bold size=7.8
circle 150 51 12 thin fill=blue
text 150 48.2 "q_{2}" center bold size=7.8
circle 300 51 12 thin fill=blue
text 300 48.2 "q_{4}" center bold size=7.8
circle 405 101 12 thin fill=blue
text 405 98.2 "q_{5}" center bold size=7.8
circle 225 101 12 thin fill=green
circle 225 101 9.6 thin
text 225 98.2 "q_{6}" center bold size=7.8
arrow 22 101 37.4 101 navy
text 29 104.4 "start" center italic size=6.6
text 92 130.4 "0/B R" right size=6.9
text 106 78.4 "1/B R" left size=6.9
text 118 102.4 "B/B R" center size=6.9
text 169 178.4 "0/0 R" left size=6.9
text 169 169.4 "1/1 R" left size=6.9
text 225 154.4 "B/B L" center size=6.9
text 169 82.4 "0/0 R" left size=6.9
text 169 73.4 "1/1 R" left size=6.9
text 225 38.4 "B/B L" center size=6.9
text 358 130.4 "0/B L" left size=6.9
text 270 118.4 "B/B R" left size=6.9
text 350 80.4 "1/B L" right size=6.9
text 270 73.4 "B/B R" left size=6.9
text 424 132.4 "0/0 L" left size=6.9
text 424 123.4 "1/1 L" left size=6.9
text 225 14.4 "B/B R" center size=6.9
pline 391.3 88.2 382.6 79.9 373.9 72 365.2 64.6 356.5 57.6 347.8 51.1 339.1 45 330.4 39.4 321.7 34.2 313.0 29.5 304.3 25.2 295.6 21.4 286.9 18 278.2 15.1 269.5 12.6 260.8 10.6 252.1 9 243.4 7.9 234.7 7.2 226.0 7 217.3 7.2 208.6 7.9 199.9 9 191.2 10.6 182.5 12.6 173.8 15.1 165.1 18 156.4 21.4 147.7 25.2 139.0 29.5 130.3 34.2 121.6 39.4 112.9 45 104.2 51.1 95.5 57.6 86.8 64.6 78.1 72 69.4 79.9 navy
arrow 86.8 64.6 60.7 88.2 navy
:::

## 5.2.5 Turing machines that compute functions

A TM can also compute. Whole numbers are written in **unary** form: m is 0^{m}. Two numbers are separated by a 1. When the TM halts, the tape contains the result.

:::note Example 5 (Addition)
**Question.** Design a TM that computes f(m, n) = m + n.

**Solution.** The input is 0^{m}10^{n}. Change the 1 to 0. Now there are m + n + 1 zeros. Go to the right end and erase one 0.

| State | 0 | 1 | B |
|---|---|---|---|
| → q_{0} | (q_{0}, 0, R) | (q_{1}, 0, R) | – |
| q_{1} | (q_{1}, 0, R) | – | (q_{2}, B, L) |
| q_{2} | (q_{3}, B, L) | – | – |
| \* q_{3} | – | – | – |

**Moves for 2 + 2, input 00100:** **q_{0}**00100 ⊢ 0**q_{0}**0100 ⊢ 00**q_{0}**100 ⊢ 000**q_{1}**00 ⊢ 0000**q_{1}**0 ⊢ 00000**q_{1}**B ⊢ 0000**q_{2}**0 ⊢ 000**q_{3}**0

The result is 0000 = 4.
:::

:::fig Turing machine for unary addition
type: draw
size: 460 62.4
pline 73.9 29.6 75.0 30.4 75.9 31.3 76.6 32.4 77.1 33.6 77.4 34.8 77.5 36.1 77.4 37.4 77.0 38.7 76.5 39.8 75.7 40.9 74.8 41.8 73.7 42.5 72.5 43.1 71.3 43.4 70.0 43.5 68.7 43.4 67.5 43.1 66.3 42.5 65.2 41.8 64.3 40.9 63.5 39.8 63.0 38.7 62.6 37.4 62.5 36.1 62.6 34.8 62.9 33.6 63.4 32.4 64.1 31.3 65.0 30.4 navy
arrow 64.1 31.3 66.1 29.6 navy
text 70 46.4 " " center size=7.2
arrow 82 19 167.4 19 navy
text 125 21.9 " " center size=7.2
arrow 192 19 277.4 19 navy
text 235 21.9 " " center size=7.2
pline 183.9 29.6 185.0 30.4 185.9 31.3 186.6 32.4 187.1 33.6 187.4 34.8 187.5 36.1 187.4 37.4 187.0 38.7 186.5 39.8 185.7 40.9 184.8 41.8 183.7 42.5 182.5 43.1 181.3 43.4 180.0 43.5 178.7 43.4 177.5 43.1 176.3 42.5 175.2 41.8 174.3 40.9 173.5 39.8 173.0 38.7 172.6 37.4 172.5 36.1 172.6 34.8 172.9 33.6 173.4 32.4 174.1 31.3 175.0 30.4 navy
arrow 174.1 31.3 176.1 29.6 navy
text 180 46.4 " " center size=7.2
arrow 302 19 387.4 19 navy
text 345 21.9 " " center size=7.2
circle 70 19 12 thin fill=blue
text 70 16.2 "q_{0}" center bold size=7.8
circle 180 19 12 thin fill=blue
text 180 16.2 "q_{1}" center bold size=7.8
circle 290 19 12 thin fill=blue
text 290 16.2 "q_{2}" center bold size=7.8
circle 400 19 12 thin fill=green
circle 400 19 9.6 thin
text 400 16.2 "q_{3}" center bold size=7.8
arrow 42 19 57.4 19 navy
text 49 22.4 "start" center italic size=6.6
text 88 50.4 "0/0 R" left size=6.9
text 125 22.4 "1/0 R" center size=6.9
text 198 50.4 "0/0 R" left size=6.9
text 235 22.4 "B/B L" center size=6.9
text 345 22.4 "0/B L" center size=6.9
:::

:::note Example 6 (Proper subtraction)
**Question.** Design a TM for m ∸ n = max(m – n, 0).

**Solution.** The input is 0^{m}10^{n}. In every round erase the leading 0 of m, and change one 0 of n to 1. There are two ways to end:

- **No 0 is found right of the 1** (q_{2} reads B): n is used up. One 0 too many was erased. In q_{4} go left, change all 1s to B, and write one 0 back. The result is 0^{m–n}.
- **No leading 0 is left** (q_{0} reads 1): m ≤ n. In q_{5} erase everything. The result is 0.

| State | 0 | 1 | B |
|---|---|---|---|
| → q_{0} | (q_{1}, B, R) | (q_{5}, B, R) | – |
| q_{1} | (q_{1}, 0, R) | (q_{2}, 1, R) | – |
| q_{2} | (q_{3}, 1, L) | (q_{2}, 1, R) | (q_{4}, B, L) |
| q_{3} | (q_{3}, 0, L) | (q_{3}, 1, L) | (q_{0}, B, R) |
| q_{4} | (q_{4}, 0, L) | (q_{4}, B, L) | (q_{6}, 0, R) |
| q_{5} | (q_{5}, B, R) | (q_{5}, B, R) | (q_{6}, B, R) |
| \* q_{6} | – | – | – |

**Moves for 2 ∸ 1, input 0010:** **q_{0}**0010 ⊢**q_{1}**010 ⊢ 0**q_{1}**10 ⊢ 01**q_{2}**0 ⊢ 0**q_{3}**11 ⊢**q_{3}**011 ⊢**q_{3}**B011 ⊢**q_{0}**011 ⊢**q_{1}**11 ⊢ 1**q_{2}**1 ⊢ 11**q_{2}**B ⊢ 1**q_{4}**1 ⊢**q_{4}**1 ⊢**q_{4}**B ⊢ 0**q_{6}**B

The result is one 0 = 1. **Moves for 1 ∸ 2, input 0100:** **q_{0}**0100 ⊢**q_{1}**100 ⊢ 1**q_{2}**00 ⊢**q_{3}**110 ⊢**q_{3}**B110 ⊢**q_{0}**110 ⊢**q_{5}**10 ⊢**q_{5}**0 ⊢**q_{5}**B ⊢**q_{6}**B

The tape is empty: the result is 0.
:::

# 5.3 Programming Techniques for Turing Machines

These techniques do **not** make the TM stronger. They only make it easier to describe.

## 5.3.1 Storage in the state

The finite control can also hold a **finite** amount of data. The state is written as a tuple, for example **[q, A]**: q is the control part and A the stored symbol. This is still a finite set of states.

:::note Example 7 (The first symbol must not appear again)
**Question.** Design a TM for L(01^{*} + 10^{*}) that stores the first symbol in its state.

**Solution.** States: [q, A] with q in {q_{0}, q_{1}} and A in {0, 1, B}. At the start A = B: nothing is stored. After the first symbol a the state is [q_{1}, a], and the TM moves right as long as it sees the **other** symbol.

| State | 0 | 1 | B |
|---|---|---|---|
| → [q_{0}, B] | ([q_{1}, 0], 0, R) | ([q_{1}, 1], 1, R) | – |
| [q_{1}, 0] | – | ([q_{1}, 0], 1, R) | ([q_{1}, B], B, R) |
| [q_{1}, 1] | ([q_{1}, 1], 0, R) | – | ([q_{1}, B], B, R) |
| \* [q_{1}, B] | – | – | – |

If the stored symbol appears again, there is no move: the input is rejected.
:::

## 5.3.2 Multiple tracks

The tape can be seen as several **tracks**. Each track holds one symbol, so a tape symbol is a tuple such as [X, Y, Z]. A common use: one track holds the data, another track holds **check marks**.

:::note Example 8 (A TM for wcw)
**Question.** Explain a TM with two tracks for L = {wcw | w in {0, 1}^{+}}. (This language is not context-free.)

**Solution.** Track 2 holds the input, track 1 holds B or the check mark \*. The stored symbol in the state is used too.

1. Go to the first symbol a without a mark. Mark it and store a in the state.
2. Move right over the symbols without marks to c.
3. Right of c: move over the marked symbols to the first one without a mark. It must be equal to a; otherwise stop. Mark it.
4. Move left over c and back to the last marked symbol of the first w. One step right is the next symbol.
5. If the symbol to the left of c is already marked, all of the first w is compared. Now check that right of c all symbols are marked, until B. Then accept.
:::

:::fig A tape with two tracks for the language of all wcw
type: draw
size: 460 85.6
text 92 46 "track 1 (check marks)" right size=7.4
poly 100 42.6 124 42.6 124 60.6 100 60.6 thin fill=green
text 112 48.9 "B" center size=7.6
poly 124 42.6 148 42.6 148 60.6 124 60.6 thin fill=green
text 136 48.9 "*" center size=7.6
poly 148 42.6 172 42.6 172 60.6 148 60.6 thin fill=green
text 160 48.9 "*" center size=7.6
poly 172 42.6 196 42.6 196 60.6 172 60.6 thin fill=green
text 184 48.9 "B" center size=7.6
poly 196 42.6 220 42.6 220 60.6 196 60.6 thin fill=green
text 208 48.9 "B" center size=7.6
poly 220 42.6 244 42.6 244 60.6 220 60.6 thin fill=green
text 232 48.9 "*" center size=7.6
poly 244 42.6 268 42.6 268 60.6 244 60.6 thin fill=green
text 256 48.9 "*" center size=7.6
poly 268 42.6 292 42.6 292 60.6 268 60.6 thin fill=green
text 280 48.9 "B" center size=7.6
poly 292 42.6 316 42.6 316 60.6 292 60.6 thin fill=green
text 304 48.9 "B" center size=7.6
text 92 28 "track 2 (symbols)" right size=7.4
poly 100 24.6 124 24.6 124 42.6 100 42.6 thin fill=cream
text 112 30.9 "B" center size=7.6
poly 124 24.6 148 24.6 148 42.6 124 42.6 thin fill=cream
text 136 30.9 "0" center size=7.6
poly 148 24.6 172 24.6 172 42.6 148 42.6 thin fill=cream
text 160 30.9 "1" center size=7.6
poly 172 24.6 196 24.6 196 42.6 172 42.6 thin fill=cream
text 184 30.9 "1" center size=7.6
poly 196 24.6 220 24.6 220 42.6 196 42.6 thin fill=cream
text 208 30.9 "c" center size=7.6
poly 220 24.6 244 24.6 244 42.6 220 42.6 thin fill=cream
text 232 30.9 "0" center size=7.6
poly 244 24.6 268 24.6 268 42.6 244 42.6 thin fill=cream
text 256 30.9 "1" center size=7.6
poly 268 24.6 292 24.6 292 42.6 268 42.6 thin fill=cream
text 280 30.9 "1" center size=7.6
poly 292 24.6 316 24.6 316 42.6 292 42.6 thin fill=cream
text 304 30.9 "B" center size=7.6
arrow 184 79.6 184 61.6 navy
text 190 71 "head" left italic size=7.2
text 208 7 "0 and 1 are already compared, now the next 1" center italic size=7.2
:::

## 5.3.3 Subroutines

A **subroutine** is a set of states with its own **start state** and a **return state**. Other parts of the TM "call" it by going to its start state. Since a TM has no return address, a copy of the subroutine with new states is made for each place where it is called.

:::note Example 9 (Multiplication with the subroutine Copy)
**Question.** Design a TM that computes m · n (m, n ≥ 1) from the input 0^{m}10^{n}1.

**Solution.** **Plan:** the tape is 0^{i}10^{n}10^{k}. In each round one 0 of the first group is erased, and the n zeros of the middle group are **copied** to the right end. After m rounds there are m·n zeros at the end. Then the middle group is erased.

**Subroutine Copy** (start q_{1}, head at the first 0 of the middle group; return state q_{5}):

- q_{1}: 0 → X, move right (q_{2}); if it reads 1, all zeros are copied: go to q_{4}
- q_{2}: move right over 0 and 1 to the first B, write 0 there
- q_{3}: move left to the X, one step right, back to q_{1}
- q_{4}: move left and change all X back to 0; at the 1 go right to q_{5}: **return**

**Main program:**

- q_{0}: erase one 0 of the first group; q_{6}: move right over 0s and the 1, **call Copy** (go to q_{1})
- q_{5}, q_{7}, q_{8}: go left over the 1. If there is another 0 in the first group, q_{9} moves to its left end and then q_{0} starts the next round
- If the first group is empty, q_{10} and q_{11} erase 10^{n}1, and q_{12} halts

**Example 2 · 2:** input 001001. Tape after the first round: 0100100. After the second round: 1001**0000**. After erasing: **0000**.

**First moves:** **q_{0}**001001 ⊢**q_{6}**01001 ⊢ 0**q_{6}**1001 ⊢ 01**q_{1}**001 ⊢ 01X**q_{2}**01 ⊢ 01X0**q_{2}**1 ⊢ 01X01**q_{2}**B ⊢ 01X0**q_{3}**10 ⊢ 01X**q_{3}**010 ⊢ … ⊢**q_{12}**0000
:::

# 5.4 Extensions to the Basic Turing Machine

## 5.4.1 Multitape Turing machines

A multitape TM has one finite control and **k tapes**, each with its own head. At the beginning the input is on the first tape, all other tapes are blank. In one move the TM reads the symbols under all heads, changes the state, writes a new symbol on every tape, and moves every head left, right, or not at all (L, R, S), independently of the others.

:::fig A Turing machine with three tapes: every tape has its own head
type: draw
size: 460 108
poly 30 35 110 35 110 65 30 65 thin fill=blue
text 70 47.3 "finite control" center size=7.6
poly 220 75 246 75 246 93 220 93 thin fill=cream
text 233 81.3 "B" center size=7.6
poly 246 75 272 75 272 93 246 93 thin fill=cream
text 259 81.3 "0" center size=7.6
poly 272 75 298 75 298 93 272 93 thin fill=cream
text 285 81.3 "1" center size=7.6
poly 298 75 324 75 324 93 298 93 thin fill=cream
text 311 81.3 "1" center size=7.6
poly 324 75 350 75 350 93 324 93 thin fill=cream
text 337 81.3 "0" center size=7.6
poly 350 75 376 75 376 93 350 93 thin fill=cream
text 363 81.3 "B" center size=7.6
text 212 78.4 "tape 1" right size=7.2
poly 220 41 246 41 246 59 220 59 thin fill=cream
text 233 47.3 "B" center size=7.6
poly 246 41 272 41 272 59 246 59 thin fill=cream
text 259 47.3 "a" center size=7.6
poly 272 41 298 41 298 59 272 59 thin fill=cream
text 285 47.3 "a" center size=7.6
poly 298 41 324 41 324 59 298 59 thin fill=cream
text 311 47.3 "b" center size=7.6
poly 324 41 350 41 350 59 324 59 thin fill=cream
text 337 47.3 "B" center size=7.6
poly 350 41 376 41 376 59 350 59 thin fill=cream
text 363 47.3 "B" center size=7.6
text 212 44.4 "tape 2" right size=7.2
poly 220 7 246 7 246 25 220 25 thin fill=cream
text 233 13.3 "B" center size=7.6
poly 246 7 272 7 272 25 246 25 thin fill=cream
text 259 13.3 "B" center size=7.6
poly 272 7 298 7 298 25 272 25 thin fill=cream
text 285 13.3 "1" center size=7.6
poly 298 7 324 7 324 25 298 25 thin fill=cream
text 311 13.3 "B" center size=7.6
poly 324 7 350 7 350 25 324 25 thin fill=cream
text 337 13.3 "B" center size=7.6
poly 350 7 376 7 376 25 350 25 thin fill=cream
text 363 13.3 "B" center size=7.6
text 212 10.4 "tape 3" right size=7.2
line 110 58 150 102 navy
line 150 102 285 102 navy
arrow 285 102 285 93.5 navy
line 110 50 160 68 navy
line 160 68 311 68 navy
arrow 311 68 311 59.5 navy
line 110 42 160 34 navy
line 160 34 285 34 navy
arrow 285 34 285 25.5 navy
:::

**Theorem 1.** Every language that is accepted by a multitape TM is recursively enumerable. So one tape is as strong as many.

**Proof.** Let M have k tapes. We simulate it with a one-tape TM N whose tape has **2k tracks**. For each tape of M there is one track with its contents and one track with a single **marker** X at the position of its head.

:::fig Simulation of a two-tape machine by a one-tape machine
type: draw
size: 460 97.6
text 112 78 "track 1: head of tape 1" right size=7.2
poly 120 75.6 146 75.6 146 91.6 120 91.6 thin fill=green
poly 146 75.6 172 75.6 172 91.6 146 91.6 thin fill=green
poly 172 75.6 198 75.6 198 91.6 172 91.6 thin fill=green
poly 198 75.6 224 75.6 224 91.6 198 91.6 thin fill=green
text 211 80.9 "X" center size=7.6
poly 224 75.6 250 75.6 250 91.6 224 91.6 thin fill=green
poly 250 75.6 276 75.6 276 91.6 250 91.6 thin fill=green
poly 276 75.6 302 75.6 302 91.6 276 91.6 thin fill=green
poly 302 75.6 328 75.6 328 91.6 302 91.6 thin fill=green
poly 328 75.6 354 75.6 354 91.6 328 91.6 thin fill=green
text 112 62 "track 2: tape 1" right size=7.2
poly 120 59.6 146 59.6 146 75.6 120 75.6 thin fill=cream
text 133 64.9 "A_{1}" center size=7.6
poly 146 59.6 172 59.6 172 75.6 146 75.6 thin fill=cream
text 159 64.9 "A_{2}" center size=7.6
poly 172 59.6 198 59.6 198 75.6 172 75.6 thin fill=white
text 185 64.9 "…" center size=7.6
poly 198 59.6 224 59.6 224 75.6 198 75.6 thin fill=cream
text 211 64.9 "A_{i}" center size=7.6
poly 224 59.6 250 59.6 250 75.6 224 75.6 thin fill=white
text 237 64.9 "…" center size=7.6
poly 250 59.6 276 59.6 276 75.6 250 75.6 thin fill=cream
poly 276 59.6 302 59.6 302 75.6 276 75.6 thin fill=cream
poly 302 59.6 328 59.6 328 75.6 302 75.6 thin fill=cream
text 315 64.9 "A_{m}" center size=7.6
poly 328 59.6 354 59.6 354 75.6 328 75.6 thin fill=cream
text 112 46 "track 3: head of tape 2" right size=7.2
poly 120 43.6 146 43.6 146 59.6 120 59.6 thin fill=green
poly 146 43.6 172 43.6 172 59.6 146 59.6 thin fill=green
poly 172 43.6 198 43.6 198 59.6 172 59.6 thin fill=green
poly 198 43.6 224 43.6 224 59.6 198 59.6 thin fill=green
poly 224 43.6 250 43.6 250 59.6 224 59.6 thin fill=green
poly 250 43.6 276 43.6 276 59.6 250 59.6 thin fill=green
text 263 48.9 "X" center size=7.6
poly 276 43.6 302 43.6 302 59.6 276 59.6 thin fill=green
poly 302 43.6 328 43.6 328 59.6 302 59.6 thin fill=green
poly 328 43.6 354 43.6 354 59.6 328 59.6 thin fill=green
text 112 30 "track 4: tape 2" right size=7.2
poly 120 27.6 146 27.6 146 43.6 120 43.6 thin fill=cream
text 133 32.9 "B_{1}" center size=7.6
poly 146 27.6 172 27.6 172 43.6 146 43.6 thin fill=cream
text 159 32.9 "B_{2}" center size=7.6
poly 172 27.6 198 27.6 198 43.6 172 43.6 thin fill=white
text 185 32.9 "…" center size=7.6
poly 198 27.6 224 27.6 224 43.6 198 43.6 thin fill=cream
poly 224 27.6 250 27.6 250 43.6 224 43.6 thin fill=cream
poly 250 27.6 276 27.6 276 43.6 250 43.6 thin fill=cream
text 263 32.9 "B_{j}" center size=7.6
poly 276 27.6 302 27.6 302 43.6 276 43.6 thin fill=white
text 289 32.9 "…" center size=7.6
poly 302 27.6 328 27.6 328 43.6 302 43.6 thin fill=cream
text 315 32.9 "B_{m}" center size=7.6
poly 328 27.6 354 27.6 354 43.6 328 43.6 thin fill=cream
text 237 7 "one tape with four tracks" center italic size=7.2
:::

**To simulate one move of M, N does this:**

1. It moves from the leftmost to the rightmost marker and **stores the symbols under the k markers** in its state. It also counts how many markers are left, so it knows when it has visited all.
2. Now N knows the state of M and all symbols under the heads, so it knows the move of M.
3. It visits the markers again, changes the symbols, and **moves the markers** left or right.
4. It stores the new state of M in its own state.

N accepts when M accepts. ∎

**Running time.** After n moves of M the markers are at most 2n cells apart. One move of M costs N at most about 4n + 2k moves. So n moves of M cost **O(n^{2})** moves of N. The one-tape machine is slower, but only by a square.

**Example:** for 0^{n}1^{n} the one-tape TM goes back and forth n times, about n^{2} moves. A two-tape TM copies the 0s to the second tape and compares them with the 1s in one pass: about 2n moves.

## 5.4.2 Nondeterministic Turing machines

In a nondeterministic TM (NTM) δ(q, X) is a **set of triples** {(q_{1}, Y_{1}, D_{1}), …, (q_{k}, Y_{k}, D_{k})}. In every step the machine chooses one of them. It accepts w if **some** sequence of choices leads to an accepting state.

**Theorem 2.** If M_{N} is an NTM, then there is a deterministic TM M_{D} with L(M_{N}) = L(M_{D}).

**Proof.** M_{D} is a multitape TM. Its first tape holds a **queue of ID's** of M_{N}, separated by \*. Some ID's are already processed, one is the current ID.

:::fig A deterministic machine simulates a nondeterministic one
type: draw
size: 460 112.6
poly 24 40.6 108 40.6 108 68.6 24 68.6 thin fill=blue
text 66 51.9 "finite control" center size=7.6
text 158 61 "queue of IDs" left size=7.2
poly 158 74.6 188 74.6 188 92.6 158 92.6 thin fill=cream
text 173 80.9 "ID_{1}" center size=7.6
poly 188 74.6 218 74.6 218 92.6 188 92.6 thin fill=cream
text 203 80.9 "*" center size=7.6
poly 218 74.6 248 74.6 248 92.6 218 92.6 thin fill=cream
text 233 80.9 "ID_{2}" center size=7.6
poly 248 74.6 278 74.6 278 92.6 248 92.6 thin fill=cream
text 263 80.9 "*" center size=7.6
poly 278 74.6 308 74.6 308 92.6 278 92.6 thin fill=green
text 293 80.9 "ID_{3}" center size=7.6
poly 308 74.6 338 74.6 338 92.6 308 92.6 thin fill=cream
text 323 80.9 "*" center size=7.6
poly 338 74.6 368 74.6 368 92.6 338 92.6 thin fill=cream
text 353 80.9 "ID_{4}" center size=7.6
poly 368 74.6 398 74.6 398 92.6 368 92.6 thin fill=cream
text 383 80.9 "*" center size=7.6
poly 398 74.6 428 74.6 428 92.6 398 92.6 thin fill=white
text 413 80.9 "…" center size=7.6
text 158 7 "work tape" left size=7.2
poly 158 20.6 188 20.6 188 38.6 158 38.6 thin fill=green
poly 188 20.6 218 20.6 218 38.6 188 38.6 thin fill=green
poly 218 20.6 248 20.6 248 38.6 218 38.6 thin fill=green
poly 248 20.6 278 20.6 278 38.6 248 38.6 thin fill=green
poly 278 20.6 308 20.6 308 38.6 278 38.6 thin fill=green
poly 308 20.6 338 20.6 338 38.6 308 38.6 thin fill=green
line 108 60.6 120 106.6 navy
line 120 106.6 293 106.6 navy
arrow 293 106.6 293 93.1 navy
arrow 108 48.6 157 31.6 navy
text 305 100 "the ID that is processed now" left italic size=7
:::

**M_{D} repeats:**

1. Look at the state and the scanned symbol of the current ID. The moves of M_{N} are stored in the control of M_{D}. If the state is **accepting**, accept.
2. If M_{N} has k moves here, copy the ID to the work tape and write **k new ID's** at the end of the queue, each changed by one of the k moves.
3. Go to the next ID of the queue.

Let m be the largest number of choices of M_{N}. After n moves of M_{N} there are at most 1 + m + m^{2} + … + m^{n} ≤ nm^{n} + 1 ID's. The queue works through them in the order of the number of moves (**breadth first**). So if M_{N} accepts after n moves, the accepting ID comes up after a finite time. M_{D} accepts exactly the strings that M_{N} accepts. ∎

**Remark.** M_{D} may need exponentially more time than M_{N}. Whether this is always necessary is an open question (it is connected with P and NP).

# 5.5 A Language That Is Not Recursively Enumerable

Now we prove exactly that some problems cannot be solved. First we look for a language that is not accepted by **any** TM.

## 5.5.1 Numbering the binary strings and the Turing machines

**Binary strings.** Write a 1 before the string w and read the result as a binary number i. Then w is the **i-th string w_{i}**: ε is w_{1}, 0 is w_{2}, 1 is w_{3}, 00 is w_{4}, 01 is w_{5}, 10 is w_{6}, …

**Codes for Turing machines** with the input alphabet {0, 1}. Name

- the states q_{1}, q_{2}, …, q_{r}: q_{1} is the start state, q_{2} the only accepting state
- the tape symbols X_{1}, X_{2}, …, X_{s}: X_{1} = 0, X_{2} = 1, X_{3} = B
- the directions D_{1} = L, D_{2} = R

The rule δ(q_{i}, X_{j}) = (q_{k}, X_{l}, D_{m}) gets the code **0^{i}10^{j}10^{k}10^{l}10^{m}**. All numbers are at least 1, so there are never two 1s one after the other. The code of the whole machine is **C_{1}11C_{2}11…11C_{n}**.

:::note Example 10 (Code of a Turing machine)
**Question.** Write the code of the TM M = ({q_{1}, q_{2}}, {0, 1}, {0, 1, B}, δ, q_{1}, B, {q_{2}}) with δ(q_{1}, 0) = (q_{1}, 0, R) and δ(q_{1}, 1) = (q_{2}, 1, R). Which language does it accept?

**Solution.**

- δ(q_{1}, 0) = (q_{1}, 0, R): i = 1, j = 1, k = 1, l = 1, m = 2. Code: 0 1 0 1 0 1 0 1 00 = **0101010100**
- δ(q_{1}, 1) = (q_{2}, 1, R): i = 1, j = 2, k = 2, l = 2, m = 2. Code: 0 1 00 1 00 1 00 1 00 = **0100100100100**

The machine: 0101010100 **11** 0100100100100 = **0101010100110100100100100**

M accepts all strings with **at least one 1**. The order of the rules can be changed, so one machine has several codes.
:::

**M_{i}** is the TM whose code is w_{i}. If w_{i} is not a valid code, we take M_{i} as a TM with no moves, so **L(M_{i}) = ∅**. In this way **every** TM has at least one number i.

## 5.5.2 The diagonalization language

**Definition.** **L_{d} = {w_{i} | w_{i} is not in L(M_{i})}**: the set of strings w such that the TM with the code w does **not** accept w.

**The table.** Row i stands for the machine M_{i}, column j for the string w_{j}. The entry is 1 if M_{i} accepts w_{j}, otherwise 0. Row i is the "characteristic vector" of the language L(M_{i}). The diagonal tells whether M_{i} accepts w_{i}. To get L_{d} we **exchange 0 and 1 on the diagonal**.

:::fig The table of acceptance: 1 means that M_{i} accepts w_{j} (the values are only an example)
type: draw
size: 460 139
text 232 127 "j (the string w_{j})" center bold size=7.6
text 104 61 "i (the machine M_{i})" right bold size=7.6
text 150 111 "1" center bold size=7.6
text 186 111 "2" center bold size=7.6
text 222 111 "3" center bold size=7.6
text 258 111 "4" center bold size=7.6
text 294 111 "5" center bold size=7.6
text 122 93 "1" center bold size=7.6
poly 132 89.6 168 89.6 168 107.6 132 107.6 thin fill=cream
text 150 95.9 "0" center bold size=7.6
poly 168 89.6 204 89.6 204 107.6 168 107.6 thin fill=white
text 186 95.9 "1" center size=7.6
poly 204 89.6 240 89.6 240 107.6 204 107.6 thin fill=white
text 222 95.9 "1" center size=7.6
poly 240 89.6 276 89.6 276 107.6 240 107.6 thin fill=white
text 258 95.9 "0" center size=7.6
poly 276 89.6 312 89.6 312 107.6 276 107.6 thin fill=white
text 294 95.9 "1" center size=7.6
text 122 75 "2" center bold size=7.6
poly 132 71.6 168 71.6 168 89.6 132 89.6 thin fill=white
text 150 77.9 "1" center size=7.6
poly 168 71.6 204 71.6 204 89.6 168 89.6 thin fill=cream
text 186 77.9 "1" center bold size=7.6
poly 204 71.6 240 71.6 240 89.6 204 89.6 thin fill=white
text 222 77.9 "0" center size=7.6
poly 240 71.6 276 71.6 276 89.6 240 89.6 thin fill=white
text 258 77.9 "0" center size=7.6
poly 276 71.6 312 71.6 312 89.6 276 89.6 thin fill=white
text 294 77.9 "1" center size=7.6
text 122 57 "3" center bold size=7.6
poly 132 53.6 168 53.6 168 71.6 132 71.6 thin fill=white
text 150 59.9 "0" center size=7.6
poly 168 53.6 204 53.6 204 71.6 168 71.6 thin fill=white
text 186 59.9 "0" center size=7.6
poly 204 53.6 240 53.6 240 71.6 204 71.6 thin fill=cream
text 222 59.9 "1" center bold size=7.6
poly 240 53.6 276 53.6 276 71.6 240 71.6 thin fill=white
text 258 59.9 "1" center size=7.6
poly 276 53.6 312 53.6 312 71.6 276 71.6 thin fill=white
text 294 59.9 "0" center size=7.6
text 122 39 "4" center bold size=7.6
poly 132 35.6 168 35.6 168 53.6 132 53.6 thin fill=white
text 150 41.9 "0" center size=7.6
poly 168 35.6 204 35.6 204 53.6 168 53.6 thin fill=white
text 186 41.9 "1" center size=7.6
poly 204 35.6 240 35.6 240 53.6 204 53.6 thin fill=white
text 222 41.9 "0" center size=7.6
poly 240 35.6 276 35.6 276 53.6 240 53.6 thin fill=cream
text 258 41.9 "1" center bold size=7.6
poly 276 35.6 312 35.6 312 53.6 276 53.6 thin fill=white
text 294 41.9 "1" center size=7.6
text 122 21 "5" center bold size=7.6
poly 132 17.6 168 17.6 168 35.6 132 35.6 thin fill=white
text 150 23.9 "1" center size=7.6
poly 168 17.6 204 17.6 204 35.6 168 35.6 thin fill=white
text 186 23.9 "0" center size=7.6
poly 204 17.6 240 17.6 240 35.6 204 35.6 thin fill=white
text 222 23.9 "1" center size=7.6
poly 240 17.6 276 17.6 276 35.6 240 35.6 thin fill=white
text 258 23.9 "0" center size=7.6
poly 276 17.6 312 17.6 312 35.6 276 35.6 thin fill=cream
text 294 23.9 "0" center bold size=7.6
text 340 93 "…" center size=9
text 232 7 "…" center size=9
text 356 59 "diagonal: 0 1 1 1 0 …" left size=7.6
text 356 45 "L_{d}: 1 0 0 0 1 …" left bold size=7.6
:::

The new vector **differs from every row**: from row i it differs at position i. So it is not the vector of any TM.

**Theorem 3.** **L_{d} is not recursively enumerable.** There is no TM that accepts L_{d}.

**Proof.** Suppose L_{d} = L(M) for some TM M. L_{d} is a language over {0, 1}, so M is in our list: M = M_{i} for at least one i. Is w_{i} in L_{d}?

- **If w_{i} is in L_{d}**, then M_{i} accepts w_{i}, since M_{i} accepts L_{d}. But by the definition of L_{d}, w_{i} is then **not** in L_{d}. Contradiction.
- **If w_{i} is not in L_{d}**, then M_{i} does not accept w_{i}. But by the definition of L_{d}, w_{i} is then **in** L_{d}. Contradiction.

Both cases are impossible. So no such M exists. ∎

Compare this with the program H_{2} that got itself as input: it is the same idea.

# 5.6 An Undecidable Problem That Is RE

## 5.6.1 Recursive languages

- **Recursive:** L = L(M) for a TM M that **always halts**. If w is in L, it accepts; if not, it halts without accepting. The problem L is **decidable**.
- **RE but not recursive:** there is a TM that accepts the strings of L, but for some strings that are not in L it runs for ever. We never know whether we must only wait longer.
- **Not RE:** there is no TM at all, for example L_{d}.

"**Undecidable**" means: not recursive. This covers the last two groups.

:::fig Recursive, RE and non-RE languages
type: draw
size: 460 141
poly 430 71 428.9 77.7 425.5 84.3 420 90.8 412.3 97 402.5 103 390.8 108.6 377.3 113.8 362.2 118.6 345.5 122.8 327.5 126.4 308.4 129.5 288.3 131.9 267.6 133.6 246.4 134.6 225 135 203.6 134.6 182.4 133.6 161.7 131.9 141.6 129.5 122.5 126.4 104.5 122.8 87.8 118.6 72.7 113.8 59.2 108.6 47.5 103 37.7 97 30 90.8 24.5 84.3 21.1 77.7 20 71 21.1 64.3 24.5 57.7 30 51.2 37.7 45 47.5 39 59.2 33.4 72.7 28.2 87.8 23.4 104.5 19.2 122.5 15.6 141.6 12.5 161.7 10.1 182.4 8.4 203.6 7.4 225 7 246.4 7.4 267.6 8.4 288.3 10.1 308.4 12.5 327.5 15.6 345.5 19.2 362.2 23.4 377.3 28.2 390.8 33.4 402.5 39 412.3 45 420 51.2 425.5 57.7 428.9 64.3 thin fill=grey
text 225 121.4 "All languages" center bold size=7.6
poly 375 71 374.2 76 371.7 81 367.7 85.8 362 90.5 354.9 95 346.4 99.2 336.5 103.1 325.4 106.7 313.2 109.8 300 112.6 286 114.9 271.4 116.7 256.2 118 240.7 118.7 225 119 209.3 118.7 193.8 118 178.6 116.7 164 114.9 150 112.6 136.8 109.8 124.6 106.7 113.5 103.1 103.6 99.2 95.1 95 88 90.5 82.3 85.8 78.3 81 75.8 76 75 71 75.8 66 78.3 61 82.3 56.2 88 51.5 95.1 47 103.6 42.8 113.5 38.9 124.6 35.3 136.8 32.2 150 29.4 164 27.1 178.6 25.3 193.8 24 209.3 23.3 225 23 240.7 23.3 256.2 24 271.4 25.3 286 27.1 300 29.4 313.2 32.2 325.4 35.3 336.5 38.9 346.4 42.8 354.9 47 362 51.5 367.7 56.2 371.7 61 374.2 66 thin fill=cream
text 225 104.4 "Recursively enumerable (RE)" center bold size=7.6
poly 317 71 316.5 73.9 315 76.8 312.5 79.7 309 82.4 304.7 85 299.4 87.5 293.4 89.7 286.6 91.8 279.1 93.7 271 95.2 262.4 96.6 253.4 97.6 244.1 98.4 234.6 98.8 225 99 215.4 98.8 205.9 98.4 196.6 97.6 187.6 96.6 179 95.2 170.9 93.7 163.4 91.8 156.6 89.7 150.6 87.5 145.3 85 141 82.4 137.5 79.7 135 76.8 133.5 73.9 133 71 133.5 68.1 135 65.2 137.5 62.3 141 59.6 145.3 57 150.6 54.5 156.6 52.3 163.4 50.2 170.9 48.3 179 46.8 187.6 45.4 196.6 44.4 205.9 43.6 215.4 43.2 225 43 234.6 43.2 244.1 43.6 253.4 44.4 262.4 45.4 271 46.8 279.1 48.3 286.6 50.2 293.4 52.3 299.4 54.5 304.7 57 309 59.6 312.5 62.3 315 65.2 316.5 68.1 thin fill=green
text 225 73.4 "Recursive" center bold size=7.6
text 225 56.4 "0^{n}1^{n}, a^{n}b^{n}c^{n}, ww" center italic size=7
text 225 28.4 "L_{u}, halting problem" center italic size=7
text 60 66.4 "L_{d}" center italic size=7.6
text 402 70.4 "complement" center italic size=6.4
text 402 60.4 "of L_{u}" center italic size=6.4
:::

**Theorem 4.** If L is recursive, so is its complement.

**Proof.** Let M always halt with L = L(M). Build a new TM: the accepting states of M become non-accepting states without moves. A new accepting state r is added. For every non-accepting state and tape symbol where M has no move, add a move to r. The new TM always halts too, and it accepts exactly when M halts without accepting. ∎

**Theorem 5.** If both L and its complement are RE, then L is recursive (and so is the complement).

**Proof.** Let L = L(M_{1}) and the complement of L = L(M_{2}). A TM M with two tapes runs M_{1} and M_{2} **at the same time**. Every w is in L or in its complement, so exactly one of the two machines accepts after a finite time. If M_{1} accepts, M accepts. If M_{2} accepts, M halts without accepting. M always halts and L(M) = L. So L is recursive. ∎

:::fig If L and its complement are RE, one machine can decide L
type: draw
size: 460 97
poly 50 39 90 39 90 59 50 59 thin fill=cream
text 70 46.1 "w" center bold size=8
poly 145 63 255 63 255 91 145 91 thin fill=blue
text 200 74.3 "M_{1} accepts L" center size=7.6
poly 145 7 255 7 255 35 145 35 thin fill=blue
text 200 22.7 "M_{2} accepts the" center size=7.2
text 200 14.1 "complement of L" center size=7.2
arrow 90 53 144 73 navy
arrow 90 45 144 25 navy
arrow 255 77 330 77 navy
arrow 255 21 330 21 navy
text 290 79.4 "accepts" center size=7
text 290 23.4 "accepts" center size=7
poly 331 65 413 65 413 89 331 89 thin fill=green
text 372 74.3 "M: accept" center size=7.6
poly 331 9 413 9 413 33 331 33 thin fill=pink
text 372 18.3 "M: reject" center size=7.6
:::

**The four possible cases for L and its complement:**

1. Both are recursive.
2. Neither of them is RE.
3. L is RE but not recursive, and the complement is not RE.
4. The complement is RE but not recursive, and L is not RE.

It is **not** possible that one is recursive and the other is not, or that both are RE but not recursive.

**Example.** The complement of L_{d}, the set of strings w_{i} that M_{i} accepts, is not recursive, because otherwise L_{d} would be recursive too (Theorem 4). One can show that it is RE: this is case 4.

## 5.6.2 The universal language

**Definition.** **L_{u}** is the set of all pairs **(M, w)**, written as the code of M, then **111**, then w, such that the TM M accepts w.

**Example:** take the machine from the coding example (it accepts all strings with at least one 1) and w = 01. The string is

**010101010011010010010010011101**

The TM accepts 01, so this string is in L_{u}.

**Theorem 6.** L_{u} is RE: there is a **universal Turing machine U** with L_{u} = L(U).

**Construction of U** (a TM with several tapes):

- **Tape 1:** the code of M and the string w
- **Tape 2:** the simulated tape of M. The tape symbol X_{i} is written as 0^{i}, and single 1s separate the symbols.
- **Tape 3:** the state of M: q_{i} is written as 0^{i}
- **Tape 4:** scratch tape

:::fig The universal Turing machine U
type: draw
size: 460 127
poly 23 52 109 52 109 88 23 88 thin fill=blue
text 66 71.6 "finite control" center size=7.6
text 66 63 "of U" center size=7.6
text 246 106.4 "tape 1: M and w" right size=7.2
poly 252 103 286 103 286 121 252 121 thin fill=cream
text 269 109.3 "M" center size=7.6
poly 286 103 320 103 320 121 286 121 thin fill=cream
text 303 109.3 "111" center size=7.6
poly 320 103 354 103 354 121 320 121 thin fill=cream
text 337 109.3 "w" center size=7.6
poly 354 103 388 103 388 121 354 121 thin fill=cream
text 371 109.3 "B" center size=7.6
poly 388 103 422 103 422 121 388 121 thin fill=cream
text 405 109.3 "B" center size=7.6
arrow 109 82 168 112 navy
text 246 74.4 "tape 2: tape of M" right size=7.2
poly 252 71 286 71 286 89 252 89 thin fill=cream
text 269 77.3 "0001" center size=7.6
poly 286 71 320 71 320 89 286 89 thin fill=cream
text 303 77.3 "00" center size=7.6
poly 320 71 354 71 354 89 320 89 thin fill=cream
text 337 77.3 "1" center size=7.6
poly 354 71 388 71 388 89 354 89 thin fill=white
text 371 77.3 "…" center size=7.6
poly 388 71 422 71 422 89 388 89 thin fill=cream
text 405 77.3 "B" center size=7.6
arrow 109 74 168 80 navy
text 246 42.4 "tape 3: state of M" right size=7.2
poly 252 39 286 39 286 57 252 57 thin fill=cream
text 269 45.3 "0…0" center size=7.6
poly 286 39 320 39 320 57 286 57 thin fill=cream
text 303 45.3 "B" center size=7.6
poly 320 39 354 39 354 57 320 57 thin fill=cream
text 337 45.3 "B" center size=7.6
poly 354 39 388 39 388 57 354 57 thin fill=cream
text 371 45.3 "B" center size=7.6
poly 388 39 422 39 422 57 388 57 thin fill=cream
text 405 45.3 "B" center size=7.6
arrow 109 66 168 48 navy
text 246 10.4 "tape 4: scratch" right size=7.2
poly 252 7 286 7 286 25 252 25 thin fill=cream
text 269 13.3 "B" center size=7.6
poly 286 7 320 7 320 25 286 25 thin fill=cream
text 303 13.3 "B" center size=7.6
poly 320 7 354 7 354 25 320 25 thin fill=cream
text 337 13.3 "B" center size=7.6
poly 354 7 388 7 388 25 354 25 thin fill=cream
text 371 13.3 "B" center size=7.6
poly 388 7 422 7 422 25 388 25 thin fill=cream
text 405 13.3 "B" center size=7.6
arrow 109 58 180 16 navy
:::

**How U works:**

1. Check whether the code of M is valid. If not, halt without accepting. (A machine with an invalid code accepts nothing.)
2. Write w in coded form on tape 2: 0 becomes 10, 1 becomes 100.
3. Write 0 (the start state q_{1}) on tape 3. Put the head of tape 2 on the first coded symbol.
4. **Simulate one move:** search on tape 1 for a rule 0^{i}10^{j}10^{k}10^{l}10^{m}, where 0^{i} is on tape 3 and 0^{j} is at the head of tape 2. Then write 0^{k} on tape 3, replace 0^{j} on tape 2 by 0^{l} (the scratch tape helps to make room), and move the head of tape 2 to the next coded symbol on the left (m = 1) or on the right (m = 2).
5. If M has no matching rule, M halts, and U halts too.
6. If M goes to its accepting state (00 on tape 3), **U accepts**.

So U accepts (M, w) exactly when M accepts w. ∎

**The meaning:** U is a **stored-program computer**. One fixed machine can run every program, if the program is given as data.

## 5.6.3 Undecidability of the universal language

**Theorem 7.** L_{u} is RE but **not recursive**.

**Proof.** We know that L_{u} is RE. Suppose L_{u} were recursive. Then by Theorem 4 its complement would be recursive too: there would be a TM M that always halts and accepts the complement of L_{u}. With M we build an algorithm M' for L_{d}:

1. Given w, change it to **w111w** (a second tape is useful for copying).
2. Run M on w111w and give the same answer.

:::fig From an algorithm for the complement of L_{u} to one for L_{d}
type: draw
size: 460 60.6
poly 31 21.6 81 21.6 81 43.6 31 43.6 thin fill=cream
text 56 29.7 "w" center bold size=8
poly 122 19.6 198 19.6 198 45.6 122 45.6 thin fill=blue
text 160 29.9 "copy: w111w" center size=7.4
poly 235 10.6 365 10.6 365 54.6 235 54.6 thin fill=lav
text 300 38 "algorithm M for the" center size=7.2
text 300 28 "complement of L_{u}" center size=7.2
arrow 81 32.6 121.5 32.6 navy
arrow 198 32.6 234.5 32.6 navy
arrow 365 42.6 398 52.6 navy
arrow 365 22.6 398 12.6 navy
text 402 48 "accept" left size=7.4
text 402 7 "reject" left size=7.4
:::

Let w = w_{i}. M' accepts w_{i} exactly when w_{i}111w_{i} is not in L_{u}, that is, when **M_{i} does not accept w_{i}**, that is, when w_{i} is in L_{d}. So M' accepts L_{d}. But by Theorem 3 L_{d} is not even RE. Contradiction. So L_{u} is **not recursive**. ∎

It follows that the complement of L_{u} is **not RE** (Theorem 5).

## 5.6.4 The halting problem

**The halting problem:** given a TM M and an input w, does M halt when it is started with w? The language is **L_{h} = {(M, w) | M halts on w}**.

- **L_{h} is RE:** simulate M on w like the universal machine, and accept when M halts.
- **L_{h} is not recursive.** Reduce L_{u} to it: change M to M' such that M' goes into an **endless loop** when M halts without accepting, and halts when M accepts. Then M' halts on w exactly when M accepts w. If the halting problem were decidable, L_{u} would be decidable. Contradiction.

So no program can tell for every program and every input whether it will stop.

## 5.6.5 Summary of the language classes

| Class | Machine | Example |
|---|---|---|
| **Regular** | DFA, NFA, ε-NFA | (a + b)^{*}abb |
| **Context-free** | PDA | 0^{n}1^{n}, ww^{R} |
| **Recursive (decidable)** | TM that always halts | a^{n}b^{n}c^{n}, ww |
| **Recursively enumerable** | TM | L_{u}, the halting problem |
| **Not RE** | None | L_{d}, the complement of L_{u} |

:::note Common mistakes in this module
- Reducing the new problem to the known undecidable one. The direction must be: known problem → new problem.
- Forgetting that a TM writes, moves and changes its state in the same move.
- Writing the state on the wrong side in an ID. The scanned symbol is directly to the right of the state.
- Saying "RE = decidable". Decidable means recursive: the TM must halt for every input.
- Forgetting to check at the end that no symbol is left over, for example the extra 1 in 00111.
- Believing that several tapes or nondeterminism make a TM stronger. They only change the running time.
- Treating "M does not accept w" as "M halts and rejects w". M may also run for ever.
- Saying that the complement of an RE language is always RE. That holds only if the language is recursive.
:::

# 5.7 Practice (with answers)

:::panel
1. What does δ(q, 0) = (p, X, L) mean? **Answer:** in state q on 0: go to p, write X, move left
2. Write the next ID of X0q_{1}11 for δ(q_{1}, 1) = (q_{2}, Y, L). **Answer:** Xq_{2}0Y1
3. How many tracks are needed to simulate 3 tapes? **Answer:** 6
4. What is the tenth binary string w_{10}? **Answer:** 10 is 1010 in binary; without the first 1: 010
5. Which number i has the string 110? **Answer:** 1110 in binary = 14
6. Write the code of δ(q_{2}, B) = (q_{1}, 0, L). **Answer:** 00 1 000 1 0 1 0 1 0 = 001000101010
7. Is every recursive language RE? **Answer:** yes
8. L is RE and its complement is RE. What is L? **Answer:** recursive
9. Is the complement of L_{u} RE? **Answer:** no
10. How is the number 4 written in unary form on the tape? **Answer:** 0000
11. What does the universal TM do? **Answer:** it simulates any TM M on any input w
:::

# Quick Revision

:::panel
- Hello-world tester: H, H_{1} (hello in place of no), H_{2} (program = input), contradiction for H_{2} with itself.
- Reduction: known undecidable problem → new problem, same answers.
- TM = (Q, Σ, Γ, δ, q_{0}, B, F); δ(q, X) = (p, Y, D). ID: αqβ, the head is right of q.
- L(M): accepting state reached. RE: some TM accepts. Recursive: a TM that always halts.
- 0^{n}1^{n}: X and Y marks. a^{n}b^{n}c^{n}: X, Y, Z. Palindromes: compare and erase both ends.
- Functions: unary numbers 0^{m}10^{n}. Addition: 1 → 0, erase one 0. Subtraction: erase pairs.
- Techniques: storage in the state, multiple tracks, subroutines.
- k tapes → one tape with 2k tracks, time O(n^{2}). NTM → deterministic TM with a queue of ID's.
- Code of a rule: 0^{i}10^{j}10^{k}10^{l}10^{m}; rules are separated by 11, M and w by 111.
- L_{d} = {w_{i} | M_{i} does not accept w_{i}} is not RE (diagonal argument).
- L recursive ⇒ complement recursive. L and complement RE ⇒ L recursive.
- L_{u} = {(M, w) | M accepts w}: RE (universal TM), not recursive. The same holds for the halting problem.
:::

# 5.8 Important Exam Questions

:::panel
1. Show that no program can solve the hello-world problem.
2. What is a reduction? Show that the problem "does the program call foo" is undecidable.
3. Define a Turing machine. Explain the model with a diagram, the ID and the moves.
4. Design a TM for 0^{n}1^{n} and show the moves for 0011.
5. Design a TM for a^{n}b^{n}c^{n}. Draw the transition table.
6. Design a TM for palindromes over {0, 1}.
7. Design TM's for addition and proper subtraction.
8. Explain storage in the state, multiple tracks and subroutines with examples.
9. Explain the multitape TM and prove that it is equivalent to the one-tape TM.
10. Explain the nondeterministic TM and its simulation by a deterministic TM.
11. Define recursive and recursively enumerable languages and compare them.
12. How are Turing machines coded as binary strings? Define L_{d} and prove that it is not RE.
13. Prove: the complement of a recursive language is recursive; if L and its complement are RE, L is recursive.
14. Explain the universal Turing machine. Prove that L_{u} is undecidable.
15. Write a note on the halting problem.
:::
