---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 4
title: Properties of Context-Free Languages
syllabus: Normal forms for context-free grammars, the pumping lemma for context-free languages, closure properties of context-free languages.  
---

# 4.1 Normal Forms for Context-Free Grammars

A **normal form** is a grammar with very simple rules. Every context-free language without ε has a grammar in **Chomsky normal form** (CNF): all productions are **A → BC** or **A → a**. Before we get there, the grammar is simplified in three steps:

1. remove **ε-productions** A → ε
2. remove **unit productions** A → B
3. remove **useless symbols**

We need these steps for the pumping lemma and for many proofs about CFL's.

## 4.1.1 Eliminating useless symbols

A symbol X is **useful** for G = (V, T, P, S) if there is a derivation S ⇒^{*} αXβ ⇒^{*} w with w in T^{*}. Otherwise it is **useless**. A useful symbol must be

- **generating:** X ⇒^{*} w for some terminal string w. (Every terminal is generating.)
- **reachable:** S ⇒^{*} αXβ for some α and β.

**Method (the order is important):**

1. First remove all symbols that are **not generating**, and all productions with these symbols.
2. Then remove all symbols that are **not reachable** in the grammar that is left.

**Computing the generating symbols.** Basis: every symbol of T is generating. Induction: if A → α is a production and every symbol of α is generating, then A is generating. (This includes α = ε.)

**Computing the reachable symbols.** Basis: S is reachable. Induction: if A is reachable, then all symbols in the bodies of all A-productions are reachable.

:::note Example 1 (Removing useless symbols)
**Question.** Remove the useless symbols from this grammar.

- S → aAb \| BC \| c
- A → aA \| a
- B → bB
- C → c \| AB
- D → a

**Solution.** **Generating:** A (A → a), C (C → c), D (D → a), then S (S → c). B is **not** generating: B → bB never ends. Remove B with all productions that contain it: S → BC, C → AB, B → bB.

Left: S → aAb \| c, A → aA \| a, C → c, D → a.

**Reachable:** S, then A. C and D cannot be reached. Remove them.

**Result:**

- S → aAb \| c
- A → aA \| a

**Why this order?** At the beginning C was reachable through S → BC. If we had tested "reachable" first, C would have stayed, and after removing B it would be useless.
:::

**Theorem 1.** The method removes all useless symbols, and the language does not change (if L(G) is not empty).

**Proof.** Let X be a symbol that is left. X is generating, X ⇒^{*} w, and all symbols of this derivation are generating too, so nothing of it was removed in step 1. X is reachable in the second grammar: S ⇒^{*} αXβ. All symbols in α and β are generating, so S ⇒^{*} αXβ ⇒^{*} xwy: X is useful. The language is the same: in a derivation of a terminal string from S every symbol is both reachable and generating, so no production of this derivation is lost. ∎

## 4.1.2 Eliminating ε-productions

If ε is in L, then no grammar without ε-productions can generate L. But we get a grammar for **L – {ε}**.

A variable A is **nullable** if A ⇒^{*} ε.

**Finding the nullable variables.** Basis: if A → ε is a production, A is nullable. Induction: if B → C_{1}C_{2}…C_{k} is a production and **all** C_{i} are nullable, then B is nullable.

**Construction.** For every production A → X_{1}X_{2}…X_{k} write **all versions** in which the nullable variables of the body are present or absent. (With m nullable positions there are 2^{m} versions.) But never write the version A → ε, and leave out all old ε-productions.

:::note Example 2 (Removing ε-productions)
**Question.** Remove the ε-productions.

- S → ABc \| BA
- A → aAa \| ε
- B → bB \| A

**Solution.** **Nullable:** A (A → ε), B (B → A), S (S → BA).

- S → ABc: A and B may be present or absent: ABc, Ac, Bc, c
- S → BA: BA, B, A. (Both absent would be ε: not allowed.)
- A → aAa: aAa, aa
- B → bB: bB, b
- B → A: A

**Result:**

- S → ABc \| Ac \| Bc \| c \| BA \| B \| A
- A → aAa \| aa
- B → bB \| b \| A

The old language contains ε (S is nullable), the new one does not. All other strings are the same.
:::

**Theorem 2.** If G_{1} is made from G in this way, then L(G_{1}) = L(G) – {ε}.

**Proof idea.** We show for every variable A: A ⇒^{*} w in G_{1} if and only if A ⇒^{*} w in G and w ≠ ε. If a derivation of G_{1} uses a shortened body, then in G we use the full body and derive ε from the missing variables. In the other direction, let A ⇒ Y_{1}Y_{2}…Y_{m} ⇒^{*} w in G with w ≠ ε. We leave out every Y_{i} that derives ε. At least one is left, and this shorter body is a production of G_{1}. Induction on the length of the derivation does the rest. ∎

## 4.1.3 Eliminating unit productions

A **unit production** is A → B with two variables. They were useful for the unambiguous expression grammar (E → T, T → F, F → I), but they make proofs longer.

**Unit pairs.** (A, B) is a unit pair if A ⇒^{*} B with unit productions only. Basis: (A, A) is a unit pair for every variable. Induction: if (A, B) is a unit pair and B → C is a production with a variable C, then (A, C) is a unit pair.

**Construction.** For each unit pair (A, B) add all productions **A → α**, where B → α is a **non-unit** production of the old grammar. All unit productions are left out.

:::note Example 3 (Unit productions of the expression grammar)
**Question.** Remove the unit productions from E → T \| E + T, T → F \| T\*F, F → I \| (E), I → a \| b \| Ia \| Ib \| I0 \| I1.

**Solution.** **Unit pairs** and the productions that they give:

| Pair | Productions that are added |
|---|---|
| (E, E) | E → E+T |
| (E, T) | E → T\*F |
| (E, F) | E → (E) |
| (E, I) | E → a \| b \| Ia \| Ib \| I0 \| I1 |
| (T, T) | T → T\*F |
| (T, F) | T → (E) |
| (T, I) | T → a \| b \| Ia \| Ib \| I0 \| I1 |
| (F, F) | F → (E) |
| (F, I) | F → a \| b \| Ia \| Ib \| I0 \| I1 |
| (I, I) | I → a \| b \| Ia \| Ib \| I0 \| I1 |

**Result:**

- E → E+T \| T\*F \| (E) \| a \| b \| Ia \| Ib \| I0 \| I1
- T → T\*F \| (E) \| a \| b \| Ia \| Ib \| I0 \| I1
- F → (E) \| a \| b \| Ia \| Ib \| I0 \| I1
- I → a \| b \| Ia \| Ib \| I0 \| I1
:::

**Theorem 3.** If G_{1} is made from G in this way, then L(G_{1}) = L(G).

**Proof idea.** Every production A → α of G_{1} stands for a sequence of zero or more unit productions followed by a non-unit production: A ⇒^{*} B ⇒ α. So L(G_{1}) ⊆ L(G). In the other direction, take a leftmost derivation in G. Every run of unit productions replaces a variable at the same place, and it is followed by a non-unit production at this place. The run and this production together are one step in G_{1}. So L(G) ⊆ L(G_{1}). ∎

## 4.1.4 The safe order

**Theorem 4.** If G generates at least one string different from ε, there is a grammar G_{1} with L(G_{1}) = L(G) – {ε} that has no ε-productions, no unit productions and no useless symbols.

**Safe order:** (1) ε-productions, (2) unit productions, (3) useless symbols (first non-generating, then unreachable).

**Reason.** Step 1 can create new unit productions (from A → BC with C nullable we get A → B), so unit productions come later. Step 2 creates no ε-production. Step 3 only removes productions, so it creates neither ε- nor unit productions.

## 4.1.5 Chomsky normal form

**Definition.** A grammar is in **CNF** if it has no useless symbols and every production has one of the two forms

1. **A → BC** with variables A, B and C
2. **A → a** with a terminal a

**Construction.** Start with a grammar after the three steps. Every body is now a single terminal, or it has length 2 or more.

- **Task (a): bodies of length ≥ 2 contain only variables.** For every terminal a in such a body make a new variable, say A_{1}, with the only production A_{1} → a, and write A_{1} in place of a.
- **Task (b): bodies of length ≥ 3 are broken up.** For A → B_{1}B_{2}…B_{k} take new variables C_{1}, …, C_{k–2} and write

A → B_{1}C_{1}, C_{1} → B_{2}C_{2}, …, C_{k–3} → B_{k–2}C_{k–2}, C_{k–2} → B_{k–1}B_{k}

**Theorem 5.** If G is a CFG whose language contains at least one string other than ε, there is a grammar G_{1} in CNF with L(G_{1}) = L(G) – {ε}.

**Proof.** The three steps keep the language except for ε (Theorem 4). Task (a): a new variable has only one production, so wherever it appears it must become its terminal. Task (b): C_{1} has only one production, and so on, so the chain A ⇒ B_{1}C_{1} ⇒ B_{1}B_{2}C_{2} ⇒ … gives exactly the old body. So every old derivation can be copied, and every new one comes from an old one. ∎

:::note Example 4 (CNF, all steps)
**Question.** Convert this grammar to Chomsky normal form.

- S → aAb \| B
- A → S \| ε
- B → bB \| b

**Solution.** **Step 1, ε-productions.** Only A is nullable (S is not: both bodies of S give at least one terminal).

- S → aAb \| ab \| B
- A → S
- B → bB \| b

**Step 2, unit productions.** Unit pairs besides (S, S), (A, A), (B, B): (S, B), (A, S), (A, B).

- S → aAb \| ab \| bB \| b
- A → aAb \| ab \| bB \| b
- B → bB \| b

**Step 3, useless symbols.** S, A and B are generating and reachable. Nothing changes.

**Step 4, task (a):** new variables C → a and D → b: S → CAD \| CD \| DB \| b, and so on. **Task (b):** CAD has length 3, so E → AD and S → CE.

**Result in CNF:**

- S → CE \| CD \| DB \| b
- A → CE \| CD \| DB \| b
- B → DB \| b
- E → AD
- C → a
- D → b

**Language:** a^{n}b^{m} with m ≥ n and m ≥ 1. Test: S ⇒ CE ⇒ aE ⇒ aAD ⇒ aDBD ⇒^{*} abbb.
:::

:::note Example 5 (CNF with a nullable start symbol)
**Question.** Convert this grammar to CNF.

- S → ASB \| ε
- A → aAS \| a
- B → SbS \| A \| bb

**Solution.** **Step 1.** Only S is nullable.

- S → ASB \| AB
- A → aAS \| aA \| a
- B → SbS \| Sb \| bS \| b \| A \| bb

**Step 2.** The only unit production is B → A. So B gets all bodies of A.

- S → ASB \| AB
- A → aAS \| aA \| a
- B → SbS \| Sb \| bS \| b \| bb \| aAS \| aA \| a

**Step 3.** All symbols are useful.

**Step 4.** X → a, Y → b. Bodies of length 3: ASB = AD with D → SB; XAS = XE with E → AS; SYS = SF with F → YS.

- S → AD \| AB
- A → XE \| XA \| a
- B → SF \| SY \| YS \| b \| YY \| XE \| XA \| a
- D → SB
- E → AS
- F → YS
- X → a
- Y → b

The string ε of the old language is lost. If it is needed, one adds a new start symbol S' with S' → S \| ε.
:::

:::note Example 6 (CNF for palindromes)
**Question.** Find a CNF grammar for the non-empty palindromes over {a, b}: S → aSa \| bSb \| a \| b \| aa \| bb.

**Solution.** There are no ε-productions, unit productions or useless symbols. So only tasks (a) and (b) are needed:

- S → AC \| BD \| a \| b \| AA \| BB
- C → SA
- D → SB
- A → a
- B → b

**Leftmost derivation of ababa:** S ⇒ AC ⇒ aC ⇒ aSA ⇒ aBDA ⇒ abDA ⇒ abSBA ⇒ abaBA ⇒ ababA ⇒ ababa.
:::

:::fig CNF parse tree for ababa: every interior node has two variables or one terminal as children
type: draw
size: 460 149
line 199.1 132.6 265.2 120.6 navy
line 199.1 132.6 133 120.6 navy
line 133 106.6 133 94.6 navy
text 133 85 "a" center bold size=7.6
text 133 111 "A" center bold size=7.6
line 265.2 106.6 317 94.6 navy
line 265.2 106.6 213.5 94.6 navy
line 213.5 80.6 248 68.6 navy
line 213.5 80.6 179 68.6 navy
line 179 54.6 179 42.6 navy
text 179 33 "b" center bold size=7.6
text 179 59 "B" center bold size=7.6
line 248 54.6 271 42.6 navy
line 248 54.6 225 42.6 navy
line 225 28.6 225 16.6 navy
text 225 7 "a" center bold size=7.6
text 225 33 "S" center bold size=7.6
line 271 28.6 271 16.6 navy
text 271 7 "b" center bold size=7.6
text 271 33 "B" center bold size=7.6
text 248 59 "D" center bold size=7.6
text 213.5 85 "S" center bold size=7.6
line 317 80.6 317 68.6 navy
text 317 59 "a" center bold size=7.6
text 317 85 "A" center bold size=7.6
text 265.2 111 "C" center bold size=7.6
text 199.1 137 "S" center bold size=7.6
:::

**Uses of CNF:** parse trees are **binary trees**, so their size can be calculated; a string of length n always needs exactly **2n – 1** steps; the CYK algorithm that tests membership works with CNF.

**Greibach normal form (GNF):** another normal form, in which every production is **A → aα** with a terminal a and a string α of zero or more variables. Every step adds exactly one terminal, so a string of length n has a derivation of n steps. A PDA made from it has no ε-moves.

# 4.2 The Pumping Lemma for Context-Free Languages

For regular languages one short piece of a long string can be repeated. For context-free languages **two pieces** can be repeated **together**.

## 4.2.1 The size of parse trees

**Theorem 6.** Let a parse tree of a CNF grammar have the yield w. If the longest path has the length n (number of edges), then **\|w\| ≤ 2^{n–1}**.

**Proof.** Induction on n. Basis, n = 1: the tree is a root with one leaf, a terminal. \|w\| = 1 = 2^{0}. Induction, n > 1: the root uses a production A → BC. No path in the subtrees of B and C is longer than n – 1. So each of them has a yield of at most 2^{n–2} symbols. Together: \|w\| ≤ 2^{n–2} + 2^{n–2} = 2^{n–1}. ∎

So a **long** string needs a tree with a **long path**, and on a long path some variable must appear twice.

## 4.2.2 Statement and proof

**Theorem 7 (pumping lemma for CFL's).** Let L be a context-free language. Then there is a constant **n** such that every string z in L with **\|z\| ≥ n** can be written as **z = uvwxy** with

1. **\|vwx\| ≤ n** (the middle part is not too long)
2. **vx ≠ ε** (v and x are not both empty)
3. for all **i ≥ 0** the string **uv^{i}wx^{i}y** is in L

**Proof.** If L is ∅ or {ε}, the statement is clear (choose n = 1). Otherwise take a CNF grammar G for L – {ε}. Let G have **m variables**, and choose **n = 2^{m}**. Let z be in L with \|z\| ≥ n.

**A long path.** By Theorem 6 a tree whose longest path has length m or less has a yield of at most 2^{m–1} = n/2 symbols. So the parse tree of z has a path of length k + 1 with **k ≥ m**. On this path there are k + 1 ≥ m + 1 variables A_{0}, A_{1}, …, A_{k} and one terminal at the end.

**A repeated variable.** There are only m different variables. So among the **last m + 1** variables of the path two are equal: **A_{i} = A_{j}** with k – m ≤ i < j ≤ k.

**Splitting z.** Let w be the yield of the tree below A_{j}. The tree below A_{i} contains it, with the yield **vwx**. u and y are the parts of z to the left and right of the tree below A_{i}. So z = uvwxy.

:::fig The variable A_{i} appears again below itself: z = uvwxy
type: draw
size: 460 154
line 225 139.6 60 21.6 thin
line 225 139.6 390 21.6 thin
line 60 21.6 390 21.6 thin
text 225 142 "S" center bold size=8
poly 215 105.6 120 21.6 330 21.6 thin fill=cream
poly 225 69.6 180 21.6 276 21.6 thin fill=green
text 206 108 "A_{i}" center bold size=8
text 217 73 "A_{j} = A_{i}" right bold size=7.2
line 225 139.6 215 107.6 navy
line 215 105.6 225 71.6 navy
text 90 7 "u" center bold size=8.4
text 150 7 "v" center bold size=8.4
text 228 7 "w" center bold size=8.4
text 303 7 "x" center bold size=8.4
text 360 7 "y" center bold size=8.4
:::

**Pumping.** Let A = A_{i} = A_{j}. Then A ⇒^{*} vAx and A ⇒^{*} w.

- **i = 0:** put the small tree (yield w) in the place of the large one. The yield is uwy.
- **i = 2:** put the large tree (yield vwx) in the place of the small one. The yield is uv^{2}wx^{2}y.
- Repeat this to get uv^{i}wx^{i}y for every i. All these trees are parse trees of G, so the strings are in L.

**The conditions.** (2) v and x are not both empty: A_{i} uses a production A → BC, the tree below A_{j} is completely in the tree of B or of C, and the other one gives at least one terminal (there are no ε-productions). (1) We chose A_{i} near the bottom: k – i ≤ m, so the longest path in the tree below A_{i} has length at most m + 1. By Theorem 6 \|vwx\| ≤ 2^{m} = n. ∎

:::fig The lower tree in place of the upper one, and the upper one in place of the lower one
type: draw
size: 460 158
poly 95 143.6 20 35.6 170 35.6 thin fill=blue
poly 95 95.6 65 35.6 125 35.6 thin fill=green
text 95 146 "S" center bold size=7.6
text 95 96 "A" center bold size=7.4
text 42 21 "u" center bold size=8
text 95 21 "w" center bold size=8
text 148 21 "y" center bold size=8
text 95 7 "uwy (i = 0)" center italic size=7.2
poly 320 143.6 205 35.6 435 35.6 thin fill=blue
poly 320 119.6 245 35.6 395 35.6 thin fill=cream
poly 320 91.6 272 35.6 368 35.6 thin fill=cream
poly 320 65.6 298 35.6 342 35.6 thin fill=green
text 320 146 "S" center bold size=7.6
text 320 119.5 "A" center bold size=7.2
text 320 91.5 "A" center bold size=7.2
text 320 65.5 "A" center bold size=7.2
text 224 21 "u" center bold size=8
text 258 21 "v" center bold size=8
text 285 21 "v" center bold size=8
text 320 21 "w" center bold size=8
text 355 21 "x" center bold size=8
text 382 21 "x" center bold size=8
text 416 21 "y" center bold size=8
text 320 7 "uv^{2}wx^{2}y (i = 2)" center italic size=7.2
:::

## 4.2.3 Applications of the pumping lemma

The lemma is used like the one for regular languages, as a game:

1. Suppose L is context-free. The opponent chooses n.
2. We choose z in L with \|z\| ≥ n.
3. The opponent splits z = uvwxy with \|vwx\| ≤ n and vx ≠ ε.
4. We must find an i such that uv^{i}wx^{i}y is not in L, **for every possible split**.

:::note Example 7 (a^{n}b^{n}c^{n} is not context-free)
**Question.** Prove that L = {a^{m}b^{m}c^{m} | m ≥ 1} is not context-free.

**Solution.** Suppose L is context-free with the constant n. Choose **z = a^{n}b^{n}c^{n}** and let z = uvwxy with \|vwx\| ≤ n and vx ≠ ε.

Between the last a and the first c there are n b's. vwx is at most n long, so it **cannot contain both a's and c's**.

- **Case 1: vwx has no c.** Then vx consists of a's and b's, at least one of them. uwy has n c's, but fewer than n a's or fewer than n b's. So uwy is not in L.
- **Case 2: vwx has no a.** In the same way uwy has n a's, but fewer b's or fewer c's. So uwy is not in L.

In both cases we have a contradiction (i = 0). L is **not context-free**.

**Meaning:** a CFG can match **two** groups, but not three.
:::

:::note Example 8 (Crossing pairs)
**Question.** Prove that L = {0^{i}1^{j}2^{i}3^{j} | i, j ≥ 1} is not context-free.

**Solution.** Suppose L is context-free with constant n. Choose **z = 0^{n}1^{n}2^{n}3^{n}**. Since \|vwx\| ≤ n, vwx lies in **one** group of equal symbols or in **two neighbouring** groups.

- **One group:** uwy has fewer than n of this symbol and n of the three others. Not in L.
- **Two neighbouring groups**, for example 1s and 2s: then uwy has fewer 1s than 3s, or fewer 2s than 0s (or both). The matching partners (0 with 2, 1 with 3) are never neighbours, so they cannot be reduced together. Not in L.

Contradiction: L is **not context-free**. A CFG cannot match two pairs that **cross**.
:::

:::note Example 9 (Copies: ww)
**Question.** Prove that L = {ww | w in {0, 1}^{*}} is not context-free.

**Solution.** Suppose L is context-free with constant n. Choose **z = 0^{n}1^{n}0^{n}1^{n}**, which is ww for w = 0^{n}1^{n}. Look at uwy (i = 0). Its length is at least 4n – n = 3n. Suppose uwy = tt. Then \|t\| ≥ 3n/2.

- **vwx lies in the first half** 0^{n}1^{n}. Let vx have k symbols, 0 < k ≤ n. Then uwy = X0^{n}1^{n}, where X is the rest of the first half with \|X\| = 2n – k. If uwy = tt, then \|t\| = 2n – k/2, which is longer than X by k/2 symbols. So the first t ends inside the second group of 0s: its last symbol is **0**. But the second t ends with **1**. Contradiction.
- **vwx lies in the second half:** in the same way uwy = 0^{n}1^{n}Y and \|t\| = 2n – k/2. The second t begins k/2 places before Y, inside the first group of 1s, so it begins with **1**. But the first t begins with **0**. Contradiction.
- **vwx contains the middle:** it is in the 1s of the first half and the 0s of the second half. Then uwy = 0^{n}1^{i}0^{j}1^{n} with i < n or j < n. If this is tt, t must begin with 0^{n} and end with 1^{n}. So t has at least 2n symbols, and tt at least 4n. But uwy is shorter. Contradiction.

So L is **not context-free**. Compare: {ww^{R}} **is** context-free. A stack gives the symbols back in the **reverse** order.
:::

:::note Example 10 (Three increasing groups)
**Question.** Prove that L = {a^{i}b^{j}c^{k} | i < j < k} is not context-free.

**Solution.** Suppose L is context-free with constant n. Choose **z = a^{n}b^{n+1}c^{n+2}**. vwx cannot contain both a's and c's.

- **vwx has no c.** Pump **up** with i = 3: the number of c's stays n + 2. If vx has a b, there are at least n + 1 + 2 = n + 3 b's: not fewer than the c's. If vx has only a's, there are at least n + 2 a's: not fewer than the n + 1 b's. Not in L.
- **vwx has no a, but at least one c.** Pump **down** with i = 0: the number of a's stays n. If vx has a b, there are at most n b's: not more than the a's. If vx has only c's, there are at most n + 1 c's: not more than the b's. Not in L.

Contradiction: L is **not context-free**.
:::

# 4.3 Closure Properties of Context-Free Languages

## 4.3.1 Substitutions

A **substitution** s gives every symbol a of Σ a **language** s(a). For a string: s(a_{1}a_{2}…a_{n}) = s(a_{1})s(a_{2})…s(a_{n}) (concatenation of languages). For a language: s(L) is the union of s(w) for all w in L.

**Example:** s(0) = {a^{n}b^{n} | n ≥ 1}, s(1) = {aa, bb}. Then s(01) = {a^{n}b^{n}aa, a^{n}b^{n}bb | n ≥ 1}. For L = L(0^{*}) the language s(L) contains all strings of the form a^{i}b^{i}a^{j}b^{j}… with i, j, … ≥ 1, and ε.

**Theorem 8.** If L is a CFL over Σ and s(a) is a CFL for every a in Σ, then **s(L) is a CFL**.

**Proof.** Let G = (V, Σ, P, S) be a grammar for L and G_{a} = (V_{a}, T_{a}, P_{a}, S_{a}) a grammar for s(a). Rename the variables so that no two grammars share one. Build the new grammar: all variables together; the productions of all G_{a}; and the productions of G in which **every terminal a is replaced by S_{a}**. The start symbol is S. A derivation first gives S_{a1}S_{a2}…S_{an} for a string a_{1}a_{2}…a_{n} of L, and then each S_{ai} gives a string of s(a_{i}). So the language is s(L). ∎

## 4.3.2 Applications of the substitution theorem

**Theorem 9.** The CFL's are closed under **union, concatenation, closure (\*), positive closure (+) and homomorphism**.

**Proof.** Let L_{1} and L_{2} be CFL's.

1. **Union:** L_{1} ∪ L_{2} = s(L) for L = {1, 2}, s(1) = L_{1}, s(2) = L_{2}.
2. **Concatenation:** L_{1}L_{2} = s(L) for L = {12}.
3. **Closure and positive closure:** L = {1}^{*} or {1}^{+}, s(1) = L_{1}.
4. **Homomorphism h:** s(a) = {h(a)}; each s(a) has one string, so it is a CFL.

In every case L is a simple regular language, so it is a CFL. ∎

**The same with grammars** (S_{1}, S_{2} are the start symbols, without common variables):

- Union: **S → S_{1} \| S_{2}**
- Concatenation: **S → S_{1}S_{2}**
- Closure: **S → S_{1}S \| ε**

:::note Example 11 (Using the closure properties)
**Question.** Show that L = {a^{n}b^{n}c^{m}d^{m} | n, m ≥ 1} ∪ {a^{i}b^{j} | i, j ≥ 0, i ≠ j} is context-free.

**Solution.** The first language is the **concatenation** of {a^{n}b^{n} | n ≥ 1} and {c^{m}d^{m} | m ≥ 1}:

- S_{1} → AB; A → aAb \| ab; B → cBd \| cd

The second language is the **union** of "more a's" and "more b's":

- S_{2} → aS_{2}b \| C \| D; C → aC \| a; D → bD \| b

The **union** of both: **S → S_{1} \| S_{2}**. So L is context-free.
:::

## 4.3.3 Reversal

**Theorem 10.** If L is a CFL, so is L^{R}.

**Proof.** Let G be a grammar for L. Reverse **the body of every production**: A → α becomes A → α^{R}. Induction on the length of derivations shows that S ⇒^{*} w in G exactly when S ⇒^{*} w^{R} in the new grammar. ∎

**Example:** S → aSbb \| ε gives a^{n}b^{2n}. The reversed grammar S → bbSa \| ε gives b^{2n}a^{n}.

## 4.3.4 Intersection

**The CFL's are not closed under intersection.**

**Example.** L_{1} = {a^{n}b^{n}c^{i} | n, i ≥ 1} and L_{2} = {a^{i}b^{n}c^{n} | n, i ≥ 1}.

- L_{1}: S → AB, A → aAb \| ab, B → cB \| c
- L_{2}: S → AB, A → aA \| a, B → bBc \| bc

Both are context-free. But **L_{1} ∩ L_{2} = {a^{n}b^{n}c^{n} | n ≥ 1}**: L_{1} needs as many a's as b's, L_{2} as many b's as c's. This language is not context-free (pumping lemma).

**Theorem 11.** If L is a CFL and R is a **regular** language, then **L ∩ R is a CFL**.

**Proof.** Let P = (Q_{P}, Σ, Γ, δ_{P}, q_{P}, Z_{0}, F_{P}) be a PDA for L with final states and A = (Q_{A}, Σ, δ_{A}, q_{A}, F_{A}) a DFA for R. Build the PDA

P' = (Q_{P} × Q_{A}, Σ, Γ, δ, (q_{P}, q_{A}), Z_{0}, F_{P} × F_{A})

**δ((q, p), a, X)** contains **((r, s), γ)** whenever δ_{P}(q, a, X) contains (r, γ) and s = δ_{A}^{*}(p, a). So for an input symbol a both machines move; for a = ε the DFA stays in p. P' accepts when both are in a final state after reading w. By induction on the number of moves, P' reaches ((q, p), ε, γ) exactly when P reaches (q, ε, γ) and A reaches p. ∎

Why does this fail for two PDA's? They would need **two stacks**, but the new PDA has only one.

:::fig A PDA and a DFA run in parallel: one stack is enough
type: draw
size: 460 95
poly 35 39 105 39 105 57 35 57 thin fill=cream
text 70 45.3 "input w" center size=7.6
poly 145 63 255 63 255 89 145 89 thin fill=blue
text 200 73.3 "state of the PDA P" center size=7.4
poly 145 7 255 7 255 33 145 33 thin fill=green
text 200 17.3 "state of the DFA A" center size=7.4
arrow 105 52 144 72 navy
arrow 105 44 144 24 navy
poly 283 63 317 63 317 89 283 89 thin fill=lav
text 300 73.4 "stack" center size=7.2
arrow 255 76 282.5 76 navy
poly 350 35 434 35 434 61 350 61 thin fill=cream
text 392 49.7 "accept if both" center size=7.2
text 392 41.1 "accept" center size=7.2
arrow 317 70 349 56 navy
arrow 255 22 349 42 navy
:::

:::note Example 12 (Intersection with a regular language)
**Question.** Prove that L = {w in {a, b, c}^{*} | w has equally many a's, b's and c's} is not context-free.

**Solution.** Suppose L is a CFL. R = a^{*}b^{*}c^{*} is regular, so L ∩ R must be a CFL. But L ∩ R = {a^{n}b^{n}c^{n} | n ≥ 0}, and this language is not context-free (ε makes no difference for the pumping lemma). Contradiction: L is **not context-free**.
:::

**Theorem 12.** Let L, L_{1}, L_{2} be CFL's and R a regular language.

1. **L – R is a CFL.**
2. The **complement** of L is not always a CFL.
3. **L_{1} – L_{2}** is not always a CFL.

**Proof.** (1) L – R = L ∩ (complement of R). The complement of R is regular, so Theorem 11 helps. (2) If all complements were CFL's, then by De Morgan's law L_{1} ∩ L_{2} = complement of (complement of L_{1} ∪ complement of L_{2}) would always be a CFL. But it is not. (3) Σ^{*} is a CFL. If L_{1} – L_{2} were always a CFL, then Σ^{*} – L_{2}, the complement of L_{2}, would always be a CFL. This contradicts (2). ∎

## 4.3.5 Inverse homomorphism

**Theorem 13.** If L is a CFL and h a homomorphism, then **h^{–1}(L)** = {w | h(w) is in L} is a CFL.

**Proof idea.** Let P be a PDA for L. The new PDA P' reads a symbol a, writes **h(a) into a buffer**, and then simulates P, which takes its input symbols from the buffer. When the buffer is empty, the next symbol is read. The buffer always holds a suffix of some h(a), so there are only finitely many contents and they can be stored in the **state**: the states of P' are pairs (q, x). P' accepts when the state is (q, ε) with q final in P. ∎

## 4.3.6 Summary

| Operation | Regular languages | Context-free languages |
|---|---|---|
| **Union** | Yes | Yes |
| **Concatenation, closure** | Yes | Yes |
| **Reversal** | Yes | Yes |
| **Homomorphism, inverse homomorphism** | Yes | Yes |
| **Substitution** | Yes (by regular languages) | Yes |
| **Intersection** | Yes | **No** |
| **Intersection with a regular language** | Yes | Yes |
| **Complement** | Yes | **No** |
| **Difference L_{1} – L_{2}** | Yes | **No** (L – R: yes) |

:::note Common mistakes in this module
- Removing unreachable symbols before non-generating ones. The order must be: generating first, then reachable.
- Removing unit productions before ε-productions. New unit productions can appear.
- Writing only the version with all nullable variables absent. All combinations are needed.
- Leaving A → ε in the grammar because all variables of a body were nullable.
- Writing A → aB or A → ABC in CNF. Only A → BC and A → a are allowed.
- Choosing one special split uvwxy in a pumping lemma proof. All splits must be covered.
- Forgetting that vwx may lie anywhere in z. Unlike in the regular case it need not be near the beginning.
- Using closure under intersection for two CFL's. It holds only if one of them is regular.
:::

# 4.4 Practice (with answers)

:::panel
1. Which variables are nullable in S → AB, A → aA | ε, B → bA? **Answer:** only A
2. Remove ε-productions: S → aSb | ε. **Answer:** S → aSb | ab
3. Is B generating in B → bB | BC? **Answer:** no
4. Write the unit pairs of S → A, A → B, B → b with first member S. **Answer:** (S, S), (S, A), (S, B)
5. CNF for S → aSb | ab? **Answer:** S → AC | AB, C → SB, A → a, B → b
6. How many steps has a CNF derivation of a string of length 6? **Answer:** 11
7. A CNF tree has a longest path of length 5. How long is the yield at most? **Answer:** 16
8. Which constant n does the proof use for a CNF grammar with 4 variables? **Answer:** 2^{4} = 16
9. Is {a^{n}b^{n}c^{m}} ∩ L(a^{*}b^{*}) context-free? **Answer:** yes, a CFL intersected with a regular language
10. Is {0^{n}1^{n}0^{n}} context-free? **Answer:** no
:::

# Quick Revision

:::panel
- Safe order: ε-productions, unit productions, useless symbols (non-generating, then unreachable).
- Generating: X ⇒^{*} w. Reachable: S ⇒^{*} αXβ. Nullable: A ⇒^{*} ε.
- ε-step: write all versions with nullable variables present or absent, never A → ε.
- Unit step: for each unit pair (A, B) copy the non-unit bodies of B to A.
- CNF: A → BC or A → a. Replace terminals in long bodies, then break long bodies.
- GNF: A → aα.
- CNF tree with longest path n: yield ≤ 2^{n–1}.
- Pumping lemma: z = uvwxy, |vwx| ≤ n, vx ≠ ε, uv^{i}wx^{i}y in L for all i ≥ 0.
- Proof: n = 2^{m}, a long path, a repeated variable, exchange of subtrees.
- Not context-free: a^{n}b^{n}c^{n}, 0^{i}1^{j}2^{i}3^{j}, ww, a^{i}b^{j}c^{k} with i < j < k.
- Closed: union, concatenation, star, homomorphism, inverse homomorphism, substitution, reversal, intersection with a regular language.
- Not closed: intersection, complement, difference.
:::

# 4.5 Important Exam Questions

:::panel
1. What are useless symbols? Explain how they are removed and apply it to a given grammar.
2. Define nullable variables. Eliminate the ε-productions from a given grammar.
3. What are unit pairs? Eliminate the unit productions from the expression grammar.
4. Define CNF. Convert a given grammar to CNF, showing all steps.
5. Prove that every CFL without ε has a grammar in CNF.
6. Show that a CNF parse tree with longest path n has a yield of at most 2^{n–1} symbols.
7. State and prove the pumping lemma for context-free languages.
8. Prove that a^{n}b^{n}c^{n} is not context-free.
9. Prove that ww and 0^{i}1^{j}2^{i}3^{j} are not context-free.
10. Prove the substitution theorem and use it for union, concatenation, star and homomorphism.
11. Show that CFL's are not closed under intersection and complement.
12. Prove that the intersection of a CFL and a regular language is a CFL.
13. Prove closure under reversal and inverse homomorphism.
14. Compare the closure properties of regular and context-free languages.
:::
