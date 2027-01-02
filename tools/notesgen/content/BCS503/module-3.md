---
code: BCS503
subject: Theory of Computation
scheme: VTU 2022 Scheme
module: 3
title: Context-Free Grammars and Pushdown Automata
syllabus: Context-free grammars, parse trees, ambiguity in grammars and languages; definition of the pushdown automaton, the languages of a PDA, equivalence of PDA’s and CFG’s, deterministic pushdown automata.  
---

# 3.1 Context-Free Grammars

Regular languages cannot count, so they cannot describe nested structures such as matched parentheses or blocks { … } in a program. **Context-free grammars** (CFG's) can. They use **recursive rules**. Every compiler has a **parser** that works with such a grammar, and document types for XML are described in a similar way.

## 3.1.1 An informal example: palindromes

A **palindrome** reads the same forwards and backwards: 0110, 11011, ε. The language L_{pal} of palindromes over {0, 1} is **not regular** (pumping lemma with 0^{n}10^{n}). But it has a simple recursive description:

- **Basis:** ε, 0 and 1 are palindromes.
- **Induction:** if w is a palindrome, so are 0w0 and 1w1. Nothing else is a palindrome.

As a grammar with the variable P:

1. P → ε
2. P → 0
3. P → 1
4. P → 0P0
5. P → 1P1

## 3.1.2 Definition of a context-free grammar

A CFG is a four-tuple **G = (V, T, P, S)** where

- **V** is a finite set of **variables** (nonterminals). Each stands for a language.
- **T** is a finite set of **terminals**, the symbols of the strings. V and T have no common symbol.
- **P** is a finite set of **productions** (rules) of the form **head → body**. The head is **one variable**, the body is a string of variables and terminals, perhaps ε.
- **S** is the **start symbol**, one of the variables.

Several productions with the same head are written together: A → α_{1} \| α_{2} \| … \| α_{n}. So G_{pal} = ({P}, {0, 1}, {P → ε \| 0 \| 1 \| 0P0 \| 1P1}, P).

**A grammar for simple expressions** (used in this whole module): the operators are + and \*, identifiers I begin with a or b and go on with a, b, 0, 1.

- E → I \| E + E \| E\*E \| (E)
- I → a \| b \| Ia \| Ib \| I0 \| I1

**Why "context-free"?** A variable A can be replaced by its body everywhere, no matter what stands to the left and right of it.

## 3.1.3 Derivations

There are two ways to use the rules:

- **Recursive inference** (from body to head): take strings that are known to belong to the variables of a body, join them, and infer that the result belongs to the head.
- **Derivation** (from head to body): begin with the start symbol and replace variables by bodies until only terminals are left.

**One step:** if A → γ is a production, then **αAβ ⇒ αγβ**. Zero or more steps are written **⇒^{*}**.

- **Leftmost derivation:** in every step the **leftmost** variable is replaced (⇒ with lm below it).
- **Rightmost derivation:** in every step the **rightmost** variable is replaced (⇒ with rm).

:::note Example 1 (Inference and derivations)
**Question.** Show that (a + b1)\*a is in the language of E, by recursive inference, by a leftmost and by a rightmost derivation.

**Solution.** **Recursive inference:**

1. a is in I (I → a); b is in I (I → b)
2. b1 is in I (I → I1 and step 1)
3. a and b1 are in E (E → I)
4. a + b1 is in E (E → E + E)
5. (a + b1) is in E (E → (E))
6. (a + b1)\*a is in E (E → E\*E)

**Leftmost derivation:** E ⇒ E\*E ⇒ (E)\*E ⇒ (E+E)\*E ⇒ (I+E)\*E ⇒ (a+E)\*E ⇒ (a+I)\*E ⇒ (a+I1)\*E ⇒ (a+b1)\*E ⇒ (a+b1)\*I ⇒ (a+b1)\*a

**Rightmost derivation:** E ⇒ E\*E ⇒ E\*I ⇒ E\*a ⇒ (E)\*a ⇒ (E+E)\*a ⇒ (E+I)\*a ⇒ (E+I1)\*a ⇒ (E+b1)\*a ⇒ (I+b1)\*a ⇒ (a+b1)\*a

Both use the same productions the same number of times, only in another order.
:::

## 3.1.4 The language of a grammar

**L(G) = {w in T^{*} | S ⇒^{*} w}**. A language L is **context-free** (a CFL) if L = L(G) for some CFG G.

Every string α of variables and terminals with S ⇒^{*} α is called a **sentential form**. If the derivation is leftmost, α is a left-sentential form, if it is rightmost, a right-sentential form. L(G) consists of the sentential forms that have only terminals.

:::note Example 2 (Proof for the palindrome grammar)
**Question.** Prove that L(G_{pal}) is the set of palindromes over {0, 1}.

**Solution.** **(Every palindrome is generated.)** Let w be a palindrome. Induction on \|w\|. Basis: \|w\| = 0 or 1. Then w is ε, 0 or 1, and P → ε, P → 0, P → 1 give it. Induction: \|w\| ≥ 2. w begins and ends with the same symbol, so w = 0x0 or w = 1x1, and x is a palindrome. By the induction hypothesis P ⇒^{*} x. So P ⇒ 0P0 ⇒^{*} 0x0 = w, or P ⇒ 1P1 ⇒^{*} 1x1 = w.

**(Every generated string is a palindrome.)** Induction on the number of steps of P ⇒^{*} w. Basis: one step gives ε, 0 or 1, all palindromes. Induction: n + 1 steps. The first step is P ⇒ 0P0 or P ⇒ 1P1, so w = 0x0 or 1x1, and P ⇒^{*} x in n steps. By the hypothesis x is a palindrome, so w is one too. ∎
:::

## 3.1.5 Designing grammars

**Ideas that help:**

- Symbols that must **match** are produced in **one** rule: S → aSb.
- **Parts one after the other:** S → AB, and a rule set for each part.
- **Either … or:** S → A \| B.
- **Repetition:** A → aA \| ε.

:::note Example 3 (Grammars for eight languages)
**Question.** Give context-free grammars for the languages in the table.

**Solution.**

| Language | Grammar |
|---|---|
| 0^{n}1^{n}, n ≥ 1 | S → 0S1 \| 01 |
| a^{n}b^{2n}, n ≥ 0 | S → aSbb \| ε |
| Balanced parentheses | S → SS \| (S) \| ε |
| Equally many a’s and b’s | S → aSb \| bSa \| SS \| ε |
| a^{n}b^{n}c^{m}, n, m ≥ 0 | S → AB; A → aAb \| ε; B → cB \| ε |
| a^{i}b^{j}c^{k} with k = i + j | S → aSc \| B; B → bBc \| ε |
| a^{i}b^{j}c^{k} with j = i + k | S → AB; A → aAb \| ε; B → bBc \| ε |
| a^{n}b^{m} with n ≠ m | S → aSb \| A \| B; A → aA \| a; B → bB \| b |

**How to find them:** for k = i + j every a and every b needs its own c, and the c's of the a's stand outside: S → aSc \| B, B → bBc \| ε. For j = i + k the b's split into two groups: the first matches the a's, the second the c's: S → AB. For n ≠ m we first match as many pairs as possible (aSb), and then at least one a (A) or at least one b (B) must be left.
:::

# 3.2 Parse Trees

A **parse tree** shows the structure of a derivation, but not the order of the steps. Compilers use it as the data structure of the program.

**Definition.** A parse tree for G = (V, T, P, S) is a tree with these conditions:

1. Each **interior node** has a variable of V as label.
2. Each **leaf** has a variable, a terminal or ε as label. If it is ε, it is the only child of its parent.
3. If an interior node has the label A and its children have the labels X_{1}, X_{2}, …, X_{k} from the left, then **A → X_{1}X_{2}…X_{k}** is a production in P.

**The yield** of a parse tree is the string of its leaves from left to right. If the root is the start symbol and the yield has only terminals, then the yield is a string of L(G). L(G) is the set of the yields of all these trees.

:::fig Parse tree for the palindrome 1001
type: draw
size: 460 103
line 225 86.6 293 72.6 navy
line 225 86.6 225 72.6 navy
line 225 86.6 157 72.6 navy
text 157 63 "1" center bold size=7.6
line 225 58.6 259 44.6 navy
line 225 58.6 225 44.6 navy
line 225 58.6 191 44.6 navy
text 191 35 "0" center bold size=7.6
line 225 30.6 225 16.6 navy
text 225 7 "ε" center bold size=7.6
text 225 35 "P" center bold size=7.6
text 259 35 "0" center bold size=7.6
text 225 63 "P" center bold size=7.6
text 293 63 "1" center bold size=7.6
text 225 91 "P" center bold size=7.6
:::

:::fig Parse tree for (a + b1)*a
type: draw
size: 460 187
line 331.5 170.6 435 156.6 navy
line 331.5 170.6 389 156.6 navy
line 331.5 170.6 228 156.6 navy
line 228 142.6 343 128.6 navy
line 228 142.6 216.5 128.6 navy
line 228 142.6 113 128.6 navy
text 113 119 "(" center bold size=7.6
line 216.5 114.6 274 100.6 navy
line 216.5 114.6 205 100.6 navy
line 216.5 114.6 159 100.6 navy
line 159 86.6 159 72.6 navy
line 159 58.6 159 44.6 navy
text 159 35 "a" center bold size=7.6
text 159 63 "I" center bold size=7.6
text 159 91 "E" center bold size=7.6
text 205 91 "+" center bold size=7.6
line 274 86.6 274 72.6 navy
line 274 58.6 297 44.6 navy
line 274 58.6 251 44.6 navy
line 251 30.6 251 16.6 navy
text 251 7 "b" center bold size=7.6
text 251 35 "I" center bold size=7.6
text 297 35 "1" center bold size=7.6
text 274 63 "I" center bold size=7.6
text 274 91 "E" center bold size=7.6
text 216.5 119 "E" center bold size=7.6
text 343 119 ")" center bold size=7.6
text 228 147 "E" center bold size=7.6
text 389 147 "*" center bold size=7.6
line 435 142.6 435 128.6 navy
line 435 114.6 435 100.6 navy
text 435 91 "a" center bold size=7.6
text 435 119 "I" center bold size=7.6
text 435 147 "E" center bold size=7.6
text 331.5 175 "E" center bold size=7.6
:::

## 3.2.1 Inference, derivations and parse trees are equivalent

**Theorem 1.** Let G = (V, T, P, S) be a CFG, A a variable and w a string of terminals. The following statements are equivalent:

1. Recursive inference shows that w is in the language of A.
2. A ⇒^{*} w.
3. There is a leftmost derivation of w from A.
4. There is a rightmost derivation of w from A.
5. There is a parse tree with root A and yield w.

**Proof plan:** we show (1) ⇒ (5) ⇒ (3), (4) ⇒ (2) ⇒ (1). The steps from (3) and (4) to (2) are clear, since leftmost and rightmost derivations are derivations.

**From inference to trees.** Induction on the number of steps. If the last step used A → X_{1}X_{2}…X_{k} with w = w_{1}w_{2}…w_{k}, then by the induction hypothesis there is a tree for every variable X_{i} with yield w_{i}. Draw a new root A with the children X_{1}, …, X_{k} and hang these trees below it. The yield is w.

**From trees to a leftmost derivation.** Induction on the height of the tree. Height 1: A → w is a production, so A ⇒ w. Height n > 1: the root has the children X_{1}, …, X_{k}. Each subtree has a smaller height, so each variable X_{i} has a leftmost derivation of w_{i}. Begin with A ⇒ X_{1}X_{2}…X_{k}, then replace X_{1} completely to w_{1}, then X_{2} to w_{2}, and so on from left to right. The result is a leftmost derivation of w. (For the rightmost derivation go from right to left.)

**From derivations to inference.** Induction on the length of A ⇒^{*} w. The first step is A ⇒ X_{1}X_{2}…X_{k}. w can be split into w_{1}w_{2}…w_{k} with X_{i} ⇒^{*} w_{i}, each with fewer steps. By the hypothesis w_{i} is inferred for X_{i}. With the production A → X_{1}…X_{k} we infer that w is in the language of A. ∎

# 3.3 Ambiguity in Grammars and Languages

**Definition.** A CFG G is **ambiguous** if there is at least one string w in T^{*} that has **two different parse trees** with root S and yield w. If every string has at most one parse tree, the grammar is **unambiguous**.

**Attention:** two different derivations alone do **not** show ambiguity. E + E can be derived further first on the left or first on the right, with the same tree. But: **two different leftmost derivations** mean two different parse trees.

**Theorem 2.** For each grammar and each string w, w has two different parse trees **if and only if** w has two different leftmost derivations from S. (The same holds for rightmost derivations.)

**Reason.** If two trees differ, take the first node (in the order of the leftmost derivation) where different productions are used; there the two leftmost derivations differ. In the other direction, a leftmost derivation fixes the production at every node, so two different ones give two different trees.

:::note Example 4 (The expression grammar is ambiguous)
**Question.** Show that the grammar E → I \| E + E \| E\*E \| (E) is ambiguous.

**Solution.** The string a + a\*a has two leftmost derivations:

- (1) E ⇒ E+E ⇒ I+E ⇒ a+E ⇒ a+E\*E ⇒ a+I\*E ⇒ a+a\*E ⇒ a+a\*I ⇒ a+a\*a
- (2) E ⇒ E\*E ⇒ E+E\*E ⇒ I+E\*E ⇒ a+E\*E ⇒ a+I\*E ⇒ a+a\*E ⇒ a+a\*I ⇒ a+a\*a

So there are two parse trees. The first means a + (a\*a), the second (a + a)\*a. For a = 2 the results are 6 and 8. A compiler must not have such a choice.
:::

:::fig Two parse trees for a + a*a: the grammar is ambiguous
type: draw
size: 460 157
line 96 140.6 153 128.6 navy
line 96 140.6 77 128.6 navy
line 96 140.6 39 128.6 navy
line 39 114.6 39 102.6 navy
line 39 88.6 39 76.6 navy
text 39 67 "a" center bold size=7.6
text 39 93 "I" center bold size=7.6
text 39 119 "E" center bold size=7.6
text 77 119 "+" center bold size=7.6
line 153 114.6 191 102.6 navy
line 153 114.6 153 102.6 navy
line 153 114.6 115 102.6 navy
line 115 88.6 115 76.6 navy
line 115 62.6 115 50.6 navy
text 115 41 "a" center bold size=7.6
text 115 67 "I" center bold size=7.6
text 115 93 "E" center bold size=7.6
text 153 93 "*" center bold size=7.6
line 191 88.6 191 76.6 navy
line 191 62.6 191 50.6 navy
text 191 41 "a" center bold size=7.6
text 191 67 "I" center bold size=7.6
text 191 93 "E" center bold size=7.6
text 153 119 "E" center bold size=7.6
text 96 145 "E" center bold size=7.6
line 354 140.6 411 128.6 navy
line 354 140.6 373 128.6 navy
line 354 140.6 297 128.6 navy
line 297 114.6 335 102.6 navy
line 297 114.6 297 102.6 navy
line 297 114.6 259 102.6 navy
line 259 88.6 259 76.6 navy
line 259 62.6 259 50.6 navy
text 259 41 "a" center bold size=7.6
text 259 67 "I" center bold size=7.6
text 259 93 "E" center bold size=7.6
text 297 93 "+" center bold size=7.6
line 335 88.6 335 76.6 navy
line 335 62.6 335 50.6 navy
text 335 41 "a" center bold size=7.6
text 335 67 "I" center bold size=7.6
text 335 93 "E" center bold size=7.6
text 297 119 "E" center bold size=7.6
text 373 119 "*" center bold size=7.6
line 411 114.6 411 102.6 navy
line 411 88.6 411 76.6 navy
text 411 67 "a" center bold size=7.6
text 411 93 "I" center bold size=7.6
text 411 119 "E" center bold size=7.6
text 354 145 "E" center bold size=7.6
text 115 7 "a + (a*a)" center italic size=7.4
text 335 7 "(a + a)*a" center italic size=7.4
:::

## 3.3.1 Removing ambiguity from grammars

There is **no algorithm** that can remove the ambiguity of every grammar, or even tell whether a grammar is ambiguous. But for the grammars of programming languages there are well-known methods.

**The expression grammar has two causes of ambiguity:**

1. The **precedence** of operators is not respected: \* should group before +.
2. A sequence of **equal operators** can group from the left or from the right. We want it from the left: a + a + a = (a + a) + a.

**Solution:** one variable for each level of "binding strength".

- A **factor** F cannot be broken by any operator: an identifier, or an expression in parentheses.
- A **term** T cannot be broken by +. It is a product of one or more factors.
- An **expression** E is a sum of one or more terms.

**The unambiguous grammar:**

- E → T \| E + T
- T → F \| T\*F
- F → I \| (E)
- I → a \| b \| Ia \| Ib \| I0 \| I1

:::note Example 5 (The unambiguous grammar)
**Question.** Derive a + a\*a in the new grammar. Why is the grouping (a + a)\*a not possible?

**Solution.** E ⇒ E+T ⇒ T+T ⇒ F+T ⇒ I+T ⇒ a+T ⇒ a+T\*F ⇒ a+F\*F ⇒ a+I\*F ⇒ a+a\*F ⇒ a+a\*I ⇒ a+a\*a

For (a + a)\*a the left part of \* would have to be the term T with the yield a + a. But + can come out of a T only inside parentheses. So \* always stands below + in the tree.
:::

:::fig The only parse tree for a + a*a in the unambiguous grammar
type: draw
size: 460 149
line 202 132.6 271 120.6 navy
line 202 132.6 179 120.6 navy
line 202 132.6 133 120.6 navy
line 133 106.6 133 94.6 navy
line 133 80.6 133 68.6 navy
line 133 54.6 133 42.6 navy
line 133 28.6 133 16.6 navy
text 133 7 "a" center bold size=7.6
text 133 33 "I" center bold size=7.6
text 133 59 "F" center bold size=7.6
text 133 85 "T" center bold size=7.6
text 133 111 "E" center bold size=7.6
text 179 111 "+" center bold size=7.6
line 271 106.6 317 94.6 navy
line 271 106.6 271 94.6 navy
line 271 106.6 225 94.6 navy
line 225 80.6 225 68.6 navy
line 225 54.6 225 42.6 navy
line 225 28.6 225 16.6 navy
text 225 7 "a" center bold size=7.6
text 225 33 "I" center bold size=7.6
text 225 59 "F" center bold size=7.6
text 225 85 "T" center bold size=7.6
text 271 85 "*" center bold size=7.6
line 317 80.6 317 68.6 navy
line 317 54.6 317 42.6 navy
text 317 33 "a" center bold size=7.6
text 317 59 "I" center bold size=7.6
text 317 85 "F" center bold size=7.6
text 271 111 "T" center bold size=7.6
text 202 137 "E" center bold size=7.6
:::

:::note Example 6 (The dangling else)
**Question.** S → iS \| iSeS \| a describes if-statements: i = "if condition", e = "else", a = another statement. Show that the grammar is ambiguous, and repair it.

**Solution.** i i a e a has two trees: the else can belong to the second or to the first if.

Programming languages say: an **else belongs to the nearest if without an else**. Let M be a statement in which every if has its else ("matched"), and U a statement with an if without else:

- S → M \| U
- M → iMeM \| a
- U → iS \| iMeU

Between an i and its e only a matched statement M can stand. So i i a e a has only one tree: S ⇒ U ⇒ iS ⇒ iM ⇒ iiMeM ⇒^{*} iiaea.
:::

:::fig Two parse trees for i i a e a (i = if, e = else, a = another statement)
type: draw
size: 460 141
line 83 124.6 128 112.6 navy
line 83 124.6 38 112.6 navy
text 38 103 "i" center bold size=7.6
line 128 98.6 182 86.6 navy
line 128 98.6 146 86.6 navy
line 128 98.6 110 86.6 navy
line 128 98.6 74 86.6 navy
text 74 77 "i" center bold size=7.6
line 110 72.6 110 60.6 navy
text 110 51 "a" center bold size=7.6
text 110 77 "S" center bold size=7.6
text 146 77 "e" center bold size=7.6
line 182 72.6 182 60.6 navy
text 182 51 "a" center bold size=7.6
text 182 77 "S" center bold size=7.6
text 128 103 "S" center bold size=7.6
text 83 129 "S" center bold size=7.6
line 330 124.6 402 112.6 navy
line 330 124.6 366 112.6 navy
line 330 124.6 312 112.6 navy
line 330 124.6 258 112.6 navy
text 258 103 "i" center bold size=7.6
line 312 98.6 330 86.6 navy
line 312 98.6 294 86.6 navy
text 294 77 "i" center bold size=7.6
line 330 72.6 330 60.6 navy
text 330 51 "a" center bold size=7.6
text 330 77 "S" center bold size=7.6
text 312 103 "S" center bold size=7.6
text 366 103 "e" center bold size=7.6
line 402 98.6 402 86.6 navy
text 402 77 "a" center bold size=7.6
text 402 103 "S" center bold size=7.6
text 330 129 "S" center bold size=7.6
text 110 7 "else belongs to the second if" center italic size=7
text 330 7 "else belongs to the first if" center italic size=7
:::

:::note Example 7 (Another ambiguous grammar)
**Question.** Is S → aSbS \| bSaS \| ε ambiguous?

**Solution.** Yes. abab has two leftmost derivations:

- (1) S ⇒ aSbS ⇒ abS ⇒ abaSbS ⇒ ababS ⇒ abab
- (2) S ⇒ aSbS ⇒ abSaSbS ⇒ abaSbS ⇒ ababS ⇒ abab

In (1) the first a is matched with the first b, in (2) with the last b.
:::

## 3.3.2 Inherent ambiguity

A context-free **language** L is **inherently ambiguous** if **all** its grammars are ambiguous. If one unambiguous grammar exists, L is an unambiguous language (the expression language is one).

**Example:** L = {a^{n}b^{n}c^{m}d^{m} | n, m ≥ 1} ∪ {a^{n}b^{m}c^{m}d^{n} | n, m ≥ 1}. In the first part the a's match the b's and the c's match the d's. In the second part the a's match the d's and the b's match the c's. A grammar:

- S → AB \| C
- A → aAb \| ab, B → cBd \| cd
- C → aCd \| aDd, D → bDc \| bc

The string aabbccdd belongs to **both** parts and has two leftmost derivations:

- S ⇒ AB ⇒ aAbB ⇒ aabbB ⇒ aabbcBd ⇒ aabbccdd
- S ⇒ C ⇒ aCd ⇒ aaDdd ⇒ aabDcdd ⇒ aabbccdd

One can prove that **every** grammar for L has two trees for some of the strings a^{n}b^{n}c^{n}d^{n}, because the two kinds of matching must be produced in different ways. So L is inherently ambiguous.

# 3.4 Pushdown Automata

A **pushdown automaton** (PDA) is an ε-NFA with a **stack**. The stack gives an unlimited memory, but only the **top** can be read (last in, first out). PDA's accept exactly the **context-free languages**.

:::fig A pushdown automaton: finite control, input and stack
type: draw
size: 460 79.4
poly 25 56 155 56 155 72 25 72 thin fill=cream
text 90 61.3 "input a_{1} a_{2} a_{3} … a_{n}" center size=7.6
arrow 90 56 90 40.5 navy
poly 40 8 140 8 140 40 40 40 thin fill=blue
text 90 25.6 "finite state" center size=7.6
text 90 17 "control" center size=7.6
arrow 140 30 176 30 navy
text 180 24.9 "accept / reject" left size=7.6
poly 313 43 367 43 367 61 313 61 thin fill=green
text 340 49.2 "X" center bold size=7.8
poly 313 25 367 25 367 43 313 43 thin fill=green
text 340 31.2 "Y" center bold size=7.8
poly 313 7 367 7 367 25 313 25 thin fill=green
text 340 13.2 "Z_{0}" center bold size=7.8
line 140 14 275 14 navy
line 275 14 275 52 navy
arrow 275 52 312.5 52 navy
text 345 67.4 "stack (top)" center italic size=7
:::

**In one move the PDA**

1. reads one input symbol, or none (ε),
2. goes to a new state (perhaps the same),
3. replaces the **top symbol** of the stack by a string: **ε** = pop; the same symbol = no change; **another symbol** = replace; **two or more symbols** = replace and push.

## 3.4.1 Formal definition

A PDA is a seven-tuple **P = (Q, Σ, Γ, δ, q_{0}, Z_{0}, F)**:

- **Q:** a finite set of states
- **Σ:** a finite set of input symbols
- **Γ:** a finite **stack alphabet**
- **δ:** the transition function. **δ(q, a, X)**, with q in Q, a in Σ or a = ε, and X in Γ, is a finite **set of pairs (p, γ)**: p is the new state, γ the string that replaces X on the top of the stack. The leftmost symbol of γ becomes the new top.
- **q_{0}:** the start state
- **Z_{0}:** the start symbol of the stack. At the beginning the stack contains only Z_{0}.
- **F:** the set of accepting states

**Transition diagram:** the label **a, X / α** on an arc from q to p means that δ(q, a, X) contains (p, α).

:::note Example 8 (A PDA for 0^{n}1^{n})
**Question.** Design a PDA for L = {0^{n}1^{n} | n ≥ 1}.

**Solution.** **Idea:** push a 0 for every 0 of the input. For every 1 pop one 0. If Z_{0} is on the top at the end, the numbers are equal.

P = ({q_{0}, q_{1}, q_{2}}, {0, 1}, {0, Z_{0}}, δ, q_{0}, Z_{0}, {q_{2}}) with

1. δ(q_{0}, 0, Z_{0}) = {(q_{0}, 0Z_{0})}
2. δ(q_{0}, 0, 0) = {(q_{0}, 00)}
3. δ(q_{0}, 1, 0) = {(q_{1}, ε)}
4. δ(q_{1}, 1, 0) = {(q_{1}, ε)}
5. δ(q_{1}, ε, Z_{0}) = {(q_{2}, Z_{0})}

Rules 1 and 2 push, rules 3 and 4 pop, rule 5 accepts. In all other cases the PDA has no move and dies.
:::

:::fig PDA for 0^{n}1^{n}, n ≥ 1
type: draw
size: 460 74.4
pline 93.9 29.6 95.0 30.4 95.9 31.3 96.6 32.4 97.1 33.6 97.4 34.8 97.5 36.1 97.4 37.4 97.0 38.7 96.5 39.8 95.7 40.9 94.8 41.8 93.7 42.5 92.5 43.1 91.3 43.4 90.0 43.5 88.7 43.4 87.5 43.1 86.3 42.5 85.2 41.8 84.3 40.9 83.5 39.8 83.0 38.7 82.6 37.4 82.5 36.1 82.6 34.8 82.9 33.6 83.4 32.4 84.1 31.3 85.0 30.4 navy
arrow 84.1 31.3 86.1 29.6 navy
text 90 46.4 " " center size=7.2
arrow 102 19 207.4 19 navy
text 155 21.9 " " center size=7.2
arrow 232 19 337.4 19 navy
text 285 21.9 " " center size=7.2
pline 223.9 29.6 225.0 30.4 225.9 31.3 226.6 32.4 227.1 33.6 227.4 34.8 227.5 36.1 227.4 37.4 227.0 38.7 226.5 39.8 225.7 40.9 224.8 41.8 223.7 42.5 222.5 43.1 221.3 43.4 220.0 43.5 218.7 43.4 217.5 43.1 216.3 42.5 215.2 41.8 214.3 40.9 213.5 39.8 213.0 38.7 212.6 37.4 212.5 36.1 212.6 34.8 212.9 33.6 213.4 32.4 214.1 31.3 215.0 30.4 navy
arrow 214.1 31.3 216.1 29.6 navy
text 220 46.4 " " center size=7.2
circle 90 19 12 thin fill=blue
text 90 16.2 "q_{0}" center bold size=7.8
circle 220 19 12 thin fill=blue
text 220 16.2 "q_{1}" center bold size=7.8
circle 350 19 12 thin fill=green
circle 350 19 9.6 thin
text 350 16.2 "q_{2}" center bold size=7.8
arrow 62 19 77.4 19 navy
text 69 22.4 "start" center italic size=6.6
text 108 62.4 "0, Z_{0} / 0Z_{0}" left size=6.9
text 108 53.4 "0, 0 / 00" left size=6.9
text 155 22.4 "1, 0 / ε" center size=6.9
text 238 52.4 "1, 0 / ε" left size=6.9
text 285 22.4 "ε, Z_{0} / Z_{0}" center size=6.9
:::

## 3.4.2 Instantaneous descriptions

An **instantaneous description** (ID) is a triple **(q, w, γ)**: the state q, the **remaining input** w, and the stack contents γ with the top at the **left**.

**One move ⊢:** if δ(q, a, X) contains (p, α), then for all strings w and β

**(q, aw, Xβ) ⊢ (p, w, αβ)**

Zero or more moves are written ⊢^{*}. For the PDA above with the input 0011:

(q_{0}, 0011, Z_{0}) ⊢ (q_{0}, 011, 0Z_{0}) ⊢ (q_{0}, 11, 00Z_{0}) ⊢ (q_{1}, 1, 0Z_{0}) ⊢ (q_{1}, ε, Z_{0}) ⊢ (q_{2}, ε, Z_{0})

**Two useful facts:** (1) symbols that are added to the end of the input, or below the stack, do not disturb a computation: if (q, x, α) ⊢^{*} (p, y, β), then (q, xw, αγ) ⊢^{*} (p, yw, βγ). (2) Input that was never read can be removed from all ID's.

:::note Example 9 (A PDA for ww^{R})
**Question.** Design a PDA for L = {ww^{R} | w in {0, 1}^{*}}, the palindromes of even length, and show an accepting computation for 0110.

**Solution.** **Idea:** in q_{0} push the symbols. At some time **guess** that the middle is reached and go to q_{1} without reading. In q_{1} compare every input symbol with the top of the stack and pop it. If Z_{0} appears, accept in q_{2}.

1. δ(q_{0}, 0, Z_{0}) = {(q_{0}, 0Z_{0})}
2. δ(q_{0}, 1, Z_{0}) = {(q_{0}, 1Z_{0})}
3. δ(q_{0}, 0, 0) = {(q_{0}, 00)}
4. δ(q_{0}, 1, 0) = {(q_{0}, 10)}
5. δ(q_{0}, 0, 1) = {(q_{0}, 01)}
6. δ(q_{0}, 1, 1) = {(q_{0}, 11)}
7. δ(q_{0}, ε, Z_{0}) = {(q_{1}, Z_{0})}
8. δ(q_{0}, ε, 0) = {(q_{1}, 0)}
9. δ(q_{0}, ε, 1) = {(q_{1}, 1)}
10. δ(q_{1}, 0, 0) = {(q_{1}, ε)}
11. δ(q_{1}, 1, 1) = {(q_{1}, ε)}
12. δ(q_{1}, ε, Z_{0}) = {(q_{2}, Z_{0})}

**Computation for 0110:**

(q_{0}, 0110, Z_{0}) ⊢ (q_{0}, 110, 0Z_{0}) ⊢ (q_{0}, 10, 10Z_{0}) ⊢ (q_{1}, 10, 10Z_{0}) ⊢ (q_{1}, 0, 0Z_{0}) ⊢ (q_{1}, ε, Z_{0}) ⊢ (q_{2}, ε, Z_{0})

The PDA is nondeterministic. In q_{0} it may always choose between pushing and guessing the middle. Wrong guesses die or end before the input is read. One accepting way is enough.
:::

:::fig PDA for the language of all ww^{R}
type: draw
size: 460 116.4
pline 103.9 29.6 105.0 30.4 105.9 31.3 106.6 32.4 107.1 33.6 107.4 34.8 107.5 36.1 107.4 37.4 107.0 38.7 106.5 39.8 105.7 40.9 104.8 41.8 103.7 42.5 102.5 43.1 101.3 43.4 100.0 43.5 98.7 43.4 97.5 43.1 96.3 42.5 95.2 41.8 94.3 40.9 93.5 39.8 93.0 38.7 92.6 37.4 92.5 36.1 92.6 34.8 92.9 33.6 93.4 32.4 94.1 31.3 95.0 30.4 navy
arrow 94.1 31.3 96.1 29.6 navy
text 100 46.4 " " center size=7.2
arrow 112 19 222.4 19 navy
text 167.5 21.9 " " center size=7.2
arrow 247 19 357.4 19 navy
text 302.5 21.9 " " center size=7.2
pline 238.9 29.6 240.0 30.4 240.9 31.3 241.6 32.4 242.1 33.6 242.4 34.8 242.5 36.1 242.4 37.4 242.0 38.7 241.5 39.8 240.7 40.9 239.8 41.8 238.7 42.5 237.5 43.1 236.3 43.4 235.0 43.5 233.7 43.4 232.5 43.1 231.3 42.5 230.2 41.8 229.3 40.9 228.5 39.8 228.0 38.7 227.6 37.4 227.5 36.1 227.6 34.8 227.9 33.6 228.4 32.4 229.1 31.3 230.0 30.4 navy
arrow 229.1 31.3 231.1 29.6 navy
text 235 46.4 " " center size=7.2
circle 100 19 12 thin fill=blue
text 100 16.2 "q_{0}" center bold size=7.8
circle 235 19 12 thin fill=blue
text 235 16.2 "q_{1}" center bold size=7.8
circle 370 19 12 thin fill=green
circle 370 19 9.6 thin
text 370 16.2 "q_{2}" center bold size=7.8
arrow 72 19 87.4 19 navy
text 79 22.4 "start" center italic size=6.6
text 119 104.4 "0, Z_{0} / 0Z_{0}" left size=6.9
text 119 95.4 "1, Z_{0} / 1Z_{0}" left size=6.9
text 119 86.4 "0, 0 / 00" left size=6.9
text 119 77.4 "1, 0 / 10" left size=6.9
text 119 68.4 "0, 1 / 01" left size=6.9
text 119 59.4 "1, 1 / 11" left size=6.9
text 168 41.4 "ε, Z_{0} / Z_{0}" center size=6.9
text 168 32.4 "ε, 0 / 0" center size=6.9
text 168 23.4 "ε, 1 / 1" center size=6.9
text 253 54.4 "0, 0 / ε" left size=6.9
text 253 45.4 "1, 1 / ε" left size=6.9
text 302 22.4 "ε, Z_{0} / Z_{0}" center size=6.9
:::

:::note Example 10 (Equally many a's and b's)
**Question.** Design a PDA for the strings over {a, b} with equally many a's and b's. Show the moves for abba.

**Solution.** **Idea:** the stack keeps the surplus. If the top is the same symbol, push; if it is the other symbol, pop.

1. δ(q, a, Z_{0}) = {(q, aZ_{0})}
2. δ(q, b, Z_{0}) = {(q, bZ_{0})}
3. δ(q, a, a) = {(q, aa)}
4. δ(q, b, b) = {(q, bb)}
5. δ(q, a, b) = {(q, ε)}
6. δ(q, b, a) = {(q, ε)}
7. δ(q, ε, Z_{0}) = {(f, Z_{0})}

**Moves for abba:** (q, abba, Z_{0}) ⊢ (q, bba, aZ_{0}) ⊢ (q, ba, Z_{0}) ⊢ (q, a, bZ_{0}) ⊢ (q, ε, Z_{0}) ⊢ (f, ε, Z_{0})
:::

:::fig PDA for strings with equally many a’s and b’s
type: draw
size: 460 100.4
pline 143.9 29.6 145.0 30.4 145.9 31.3 146.6 32.4 147.1 33.6 147.4 34.8 147.5 36.1 147.4 37.4 147.0 38.7 146.5 39.8 145.7 40.9 144.8 41.8 143.7 42.5 142.5 43.1 141.3 43.4 140.0 43.5 138.7 43.4 137.5 43.1 136.3 42.5 135.2 41.8 134.3 40.9 133.5 39.8 133.0 38.7 132.6 37.4 132.5 36.1 132.6 34.8 132.9 33.6 133.4 32.4 134.1 31.3 135.0 30.4 navy
arrow 134.1 31.3 136.1 29.6 navy
text 140 46.4 " " center size=7.2
arrow 152 19 297.4 19 navy
text 225 21.9 " " center size=7.2
circle 140 19 12 thin fill=blue
text 140 16.2 "q" center bold size=7.8
circle 310 19 12 thin fill=green
circle 310 19 9.6 thin
text 310 16.2 "f" center bold size=7.8
arrow 112 19 127.4 19 navy
text 119 22.4 "start" center italic size=6.6
text 158 88.4 "a, Z_{0} / aZ_{0}" left size=6.9
text 158 79.4 "b, Z_{0} / bZ_{0}" left size=6.9
text 158 70.4 "a, a / aa" left size=6.9
text 158 61.4 "b, b / bb" left size=6.9
text 158 52.4 "a, b / ε" left size=6.9
text 158 43.4 "b, a / ε" left size=6.9
text 225 22.4 "ε, Z_{0} / Z_{0}" center size=6.9
:::

:::note Example 11 (A PDA for a^{n}b^{2n})
**Question.** Design a PDA for {a^{n}b^{2n} | n ≥ 1} and trace aabbbb.

**Solution.** Every a pushes **two** a's, every b pops one.

1. δ(q_{0}, a, Z_{0}) = {(q_{0}, aaZ_{0})}
2. δ(q_{0}, a, a) = {(q_{0}, aaa)}
3. δ(q_{0}, b, a) = {(q_{1}, ε)}
4. δ(q_{1}, b, a) = {(q_{1}, ε)}
5. δ(q_{1}, ε, Z_{0}) = {(q_{2}, Z_{0})}

**Trace:** (q_{0}, aabbbb, Z_{0}) ⊢ (q_{0}, abbbb, aaZ_{0}) ⊢ (q_{0}, bbbb, aaaaZ_{0}) ⊢ (q_{1}, bbb, aaaZ_{0}) ⊢ (q_{1}, bb, aaZ_{0}) ⊢ (q_{1}, b, aZ_{0}) ⊢ (q_{1}, ε, Z_{0}) ⊢ (q_{2}, ε, Z_{0})
:::

# 3.5 The Languages of a PDA

There are two ways to accept:

- **Acceptance by final state: L(P) = {w | (q_{0}, w, Z_{0}) ⊢^{*} (q, ε, α) for some q in F and any stack string α}**. The whole input is read and the state is final; the stack contents do not matter.
- **Acceptance by empty stack: N(P) = {w | (q_{0}, w, Z_{0}) ⊢^{*} (q, ε, ε) for any state q}**. The whole input is read and the stack is empty; the state does not matter. F can be left out, so P is written as a six-tuple.

For one PDA, L(P) and N(P) are usually different. The PDA for 0^{n}1^{n} above never empties its stack, so N(P) = ∅. But with the rule δ(q_{1}, ε, Z_{0}) = {(q_{2}, ε)} both languages would be equal. As **classes** of languages both ways have the same power.

## 3.5.1 From empty stack to final state

**Theorem 3.** If L = N(P_{N}) for some PDA P_{N}, then there is a PDA P_{F} with L = L(P_{F}).

**Construction.** Use a new symbol **X_{0}** as a marker for the **bottom** of the stack, a new start state p_{0} and a new final state p_{f}:

1. δ_{F}(p_{0}, ε, X_{0}) = {(q_{0}, Z_{0}X_{0})}: put the start symbol of P_{N} above X_{0}.
2. All moves of P_{N} are kept.
3. For every state q of P_{N}: δ_{F}(q, ε, X_{0}) contains **(p_{f}, ε)**.

:::fig From empty stack to final state
type: draw
size: 460 63
poly 150 7 300 7 300 57 150 57 thin fill=lav
text 225 44.4 "P_{N}" center bold size=7.8
arrow 28 28 48 28 navy
circle 60 28 12 thin fill=blue
text 60 25.4 "p_{0}" center bold size=7.8
circle 175 28 11 thin fill=blue
text 175 25.4 "q_{0}" center bold size=7.6
arrow 72 28 163.5 28 navy
text 113 31.4 "ε, X_{0} / Z_{0}X_{0}" center size=6.9
circle 390 28 12 thin fill=green
circle 390 28 9.5 thin
text 390 25.4 "p_{f}" center bold size=7.6
arrow 300 28 377.5 28 navy
text 338 31.4 "ε, X_{0} / ε" center size=6.9
text 240 13.4 "from every state" center italic size=6.8
:::

**Proof.** P_{N} empties its stack on w exactly when P_{F} sees X_{0} on the top after reading w. Then, and only then, P_{F} can go to p_{f}. So w is in L(P_{F}) if and only if w is in N(P_{N}). ∎

## 3.5.2 From final state to empty stack

**Theorem 4.** If L = L(P_{F}) for some PDA P_{F}, then there is a PDA P_{N} with L = N(P_{N}).

**Construction.** Again a new bottom symbol X_{0}, a new start state p_{0} and a new state p:

1. δ_{N}(p_{0}, ε, X_{0}) = {(q_{0}, Z_{0}X_{0})}
2. All moves of P_{F} are kept.
3. For every **final** state q of P_{F} and every stack symbol Y (also X_{0}): δ_{N}(q, ε, Y) contains (p, ε).
4. For every stack symbol Y: δ_{N}(p, ε, Y) = {(p, ε)}. In p the stack is emptied without reading.

**Why X_{0} is needed:** P_{F} might empty its stack in a state that is **not** final. Without X_{0} the new PDA would accept by mistake.

:::fig From final state to empty stack
type: draw
size: 460 71.4
poly 130 7 300 7 300 57 130 57 thin fill=lav
text 215 44.4 "P_{F}" center bold size=7.8
arrow 18 28 38 28 navy
circle 50 28 12 thin fill=blue
text 50 25.4 "p_{0}" center bold size=7.8
circle 155 28 11 thin fill=blue
text 155 25.4 "q_{0}" center bold size=7.6
arrow 62 28 143.5 28 navy
text 97 31.4 "ε, X_{0} / Z_{0}X_{0}" center size=6.9
circle 275 28 11 thin fill=green
circle 275 28 8.8 thin
arrow 286 28 377.5 28 navy
text 340 31.4 "ε, any / ε" center size=6.9
circle 390 28 12 thin fill=blue
text 390 25.4 "p" center bold size=7.6
pline 393.9 38.6 395.0 39.4 395.9 40.3 396.6 41.4 397.1 42.6 397.4 43.8 397.5 45.1 397.4 46.4 397.0 47.7 396.5 48.8 395.7 49.9 394.8 50.8 393.7 51.5 392.5 52.1 391.3 52.4 390.0 52.5 388.7 52.4 387.5 52.1 386.3 51.5 385.2 50.8 384.3 49.9 383.5 48.8 383.0 47.7 382.6 46.4 382.5 45.1 382.6 43.8 382.9 42.6 383.4 41.4 384.1 40.3 385.0 39.4 navy
arrow 384.1 40.3 386.1 38.6 navy
text 390 59.4 "ε, any / ε" center size=6.9
text 238 13.4 "every final state" center italic size=6.8
:::

**Proof.** If P_{F} reaches a final state after reading w, P_{N} goes to p and empties the stack. In the other direction, only p can remove X_{0}, and p can be entered only from a final state of P_{F}. ∎

:::note Example 12 (Conversion to final state)
**Question.** P_{N} = ({q}, {a, b}, {Z}, δ, q, Z) with δ(q, a, Z) = {(q, ZZ)} and δ(q, b, Z) = {(q, ε)} accepts by empty stack. Which language does it accept? Convert it to a PDA with final state.

**Solution.** a adds one Z, b removes one. At the start there is one Z. So the stack becomes empty when the number of b's is for the **first time one greater** than the number of a's, and the input must end there.

Example: (q, aabbb, Z) ⊢ (q, abbb, ZZ) ⊢ (q, bbb, ZZZ) ⊢ (q, bb, ZZ) ⊢ (q, b, Z) ⊢ (q, ε, ε)

**P_{F}** has the new states p (start) and r (final) and the bottom symbol X_{0}:

1. δ(p, ε, X_{0}) = {(q, ZX_{0})}
2. δ(q, a, Z) = {(q, ZZ)}
3. δ(q, b, Z) = {(q, ε)}
4. δ(q, ε, X_{0}) = {(r, ε)}

Moves for abb: (p, abb, X_{0}) ⊢ (q, abb, ZX_{0}) ⊢ (q, bb, ZZX_{0}) ⊢ (q, b, ZX_{0}) ⊢ (q, ε, X_{0}) ⊢ (r, ε, ε)
:::

:::fig PDA with empty stack (left) and the equivalent PDA with final state (right)
type: draw
size: 460 64.4
pline 73.9 29.6 75.0 30.4 75.9 31.3 76.6 32.4 77.1 33.6 77.4 34.8 77.5 36.1 77.4 37.4 77.0 38.7 76.5 39.8 75.7 40.9 74.8 41.8 73.7 42.5 72.5 43.1 71.3 43.4 70.0 43.5 68.7 43.4 67.5 43.1 66.3 42.5 65.2 41.8 64.3 40.9 63.5 39.8 63.0 38.7 62.6 37.4 62.5 36.1 62.6 34.8 62.9 33.6 63.4 32.4 64.1 31.3 65.0 30.4 navy
arrow 64.1 31.3 66.1 29.6 navy
text 70 46.4 " " center size=7.2
circle 70 19 12 thin fill=blue
text 70 16.2 "q" center bold size=7.8
arrow 42 19 57.4 19 navy
text 49 22.4 "start" center italic size=6.6
text 88 52.4 "a, Z / ZZ" left size=6.9
text 88 43.4 "b, Z / ε" left size=6.9
arrow 212 19 287.4 19 navy
text 250 21.9 " " center size=7.2
pline 303.9 29.6 305.0 30.4 305.9 31.3 306.6 32.4 307.1 33.6 307.4 34.8 307.5 36.1 307.4 37.4 307.0 38.7 306.5 39.8 305.7 40.9 304.8 41.8 303.7 42.5 302.5 43.1 301.3 43.4 300.0 43.5 298.7 43.4 297.5 43.1 296.3 42.5 295.2 41.8 294.3 40.9 293.5 39.8 293.0 38.7 292.6 37.4 292.5 36.1 292.6 34.8 292.9 33.6 293.4 32.4 294.1 31.3 295.0 30.4 navy
arrow 294.1 31.3 296.1 29.6 navy
text 300 46.4 " " center size=7.2
arrow 312 19 387.4 19 navy
text 350 21.9 " " center size=7.2
circle 200 19 12 thin fill=blue
text 200 16.2 "p" center bold size=7.8
circle 300 19 12 thin fill=blue
text 300 16.2 "q" center bold size=7.8
circle 400 19 12 thin fill=green
circle 400 19 9.6 thin
text 400 16.2 "r" center bold size=7.8
arrow 172 19 187.4 19 navy
text 179 22.4 "start" center italic size=6.6
text 250 22.4 "ε, X_{0} / ZX_{0}" center size=6.9
text 318 52.4 "a, Z / ZZ" left size=6.9
text 318 43.4 "b, Z / ε" left size=6.9
text 350 22.4 "ε, X_{0} / ε" center size=6.9
:::

# 3.6 Equivalence of PDA's and CFG's

**Theorem 5.** A language is generated by a context-free grammar **if and only if** it is accepted by a PDA (by empty stack or by final state).

## 3.6.1 From grammars to pushdown automata

**Idea:** the PDA simulates a **leftmost derivation**. Every left-sentential form can be written as xAα: x are terminals, A is the leftmost variable, and α is the rest. The PDA has x already read from the input, and **Aα on the stack**.

**Construction.** Let G = (V, T, P, S). Build **P = ({q}, T, V ∪ T, δ, q, S)**, which accepts by **empty stack**:

1. For each variable A: **δ(q, ε, A) = {(q, β) | A → β is a production}** (replace a variable).
2. For each terminal a: **δ(q, a, a) = {(q, ε)}** (compare with the input and pop).

:::note Example 13 (Grammar to PDA)
**Question.** Convert S → aSb \| ab to a PDA and trace aabb.

**Solution.** The stack begins with S.

1. δ(q, ε, S) = {(q, aSb), (q, ab)}
2. δ(q, a, a) = {(q, ε)}
3. δ(q, b, b) = {(q, ε)}

**Trace:** (q, aabb, S) ⊢ (q, aabb, aSb) ⊢ (q, abb, Sb) ⊢ (q, abb, abb) ⊢ (q, bb, bb) ⊢ (q, b, b) ⊢ (q, ε, ε)

The stack without the matched part follows the derivation S ⇒ aSb ⇒ aabb.
:::

:::note Example 14 (PDA for the expression grammar)
**Question.** Convert E → I \| E + E \| E\*E \| (E), I → a \| b to a PDA. Show that a\*(b) is accepted.

**Solution.**

1. δ(q, ε, E) = {(q, I), (q, E+E), (q, E\*E), (q, (E))}
2. δ(q, ε, I) = {(q, a), (q, b)}
3. δ(q, (, () = {(q, ε)}
4. δ(q, ), )) = {(q, ε)}
5. δ(q, \*, \*) = {(q, ε)}
6. δ(q, +, +) = {(q, ε)}
7. δ(q, a, a) = {(q, ε)}
8. δ(q, b, b) = {(q, ε)}

**Trace:** (q, a\*(b), E) ⊢ (q, a\*(b), E\*E) ⊢ (q, a\*(b), I\*E) ⊢ (q, a\*(b), a\*E) ⊢ (q, \*(b), \*E) ⊢ (q, (b), E) ⊢ (q, (b), (E)) ⊢ (q, b), E)) ⊢ (q, b), I)) ⊢ (q, b), b)) ⊢ (q, ), )) ⊢ (q, ε, ε)
:::

**Theorem 6.** For this PDA, N(P) = L(G).

**Proof (w in L(G) ⇒ w in N(P)).** Let S = γ_{1} ⇒ γ_{2} ⇒ … ⇒ γ_{n} = w be a leftmost derivation. Write γ_{i} = x_{i}α_{i}, where x_{i} are the terminals before the leftmost variable and α_{i} is the tail. Let w = x_{i}y_{i}. We show by induction on i: **(q, w, S) ⊢^{*} (q, y_{i}, α_{i})**. For i = 1: x_{1} = ε, α_{1} = S, y_{1} = w. From i to i + 1: α_{i} begins with a variable A, and the derivation uses A → β. The PDA replaces A by β (rule type 1), then it matches the terminals at the top with the input (rule type 2) until a variable is on the top. Now the ID is (q, y_{i+1}, α_{i+1}). At the end γ_{n} = w, so the tail is ε: (q, w, S) ⊢^{*} (q, ε, ε).

**Proof (w in N(P) ⇒ w in L(G)).** We show: if (q, x, A) ⊢^{*} (q, ε, ε), then A ⇒^{*} x. Induction on the number of moves. One move: A → ε is a production and x = ε. More moves: the first move replaces A by the body Y_{1}Y_{2}…Y_{k}. Then the PDA pops Y_{1}, then Y_{2}, and so on. Let x = x_{1}x_{2}…x_{k}, where x_{i} is the input that is read while Y_{i} is removed. If Y_{i} is a terminal, x_{i} = Y_{i}. If Y_{i} is a variable, then by the induction hypothesis Y_{i} ⇒^{*} x_{i}. So A ⇒ Y_{1}Y_{2}…Y_{k} ⇒^{*} x_{1}x_{2}…x_{k} = x. With A = S the theorem follows. ∎

**The other direction.** For every PDA there is also a CFG. Its variables have the form **[pXq]**: "the PDA pops X from the stack while it goes from state p to state q". So the three descriptions CFG, PDA with final state and PDA with empty stack are equivalent.

# 3.7 Deterministic Pushdown Automata

A PDA is **deterministic** (a DPDA) if in every situation there is **at most one** possible move:

1. **δ(q, a, X) has at most one member** for every q in Q, a in Σ or a = ε, and X in Γ.
2. If δ(q, a, X) is not empty for some a in Σ, then **δ(q, ε, X) must be empty**. (No choice between reading and not reading.)

Parsers in compilers are mostly deterministic PDA's.

:::note Example 15 (A DPDA for wcw^{R})
**Question.** Show that L = {wcw^{R} | w in {0, 1}^{*}} is accepted by a DPDA. Why does this not work for ww^{R}?

**Solution.** The symbol c marks the middle. So the PDA need not guess: it pushes 0s and 1s in q_{0}, goes to q_{1} when it reads c, and then compares and pops.

**Moves for 01c10:** (q_{0}, 01c10, Z_{0}) ⊢ (q_{0}, 1c10, 0Z_{0}) ⊢ (q_{0}, c10, 10Z_{0}) ⊢ (q_{1}, 10, 10Z_{0}) ⊢ (q_{1}, 0, 0Z_{0}) ⊢ (q_{1}, ε, Z_{0}) ⊢ (q_{2}, ε, Z_{0})

**Check of the conditions:** in q_{0} there are only moves with an input symbol, one for each pair of symbol and top. In q_{1} the top 0 needs the input 0, the top 1 the input 1, and only for the top Z_{0} there is an ε-move. So there is never a choice.

For ww^{R} there is no mark. The PDA must remember everything until the middle, and it cannot know where the middle is. One can prove that **no DPDA** accepts this language.
:::

:::fig Deterministic PDA for the language of all wcw^{R}
type: draw
size: 460 116.4
pline 103.9 29.6 105.0 30.4 105.9 31.3 106.6 32.4 107.1 33.6 107.4 34.8 107.5 36.1 107.4 37.4 107.0 38.7 106.5 39.8 105.7 40.9 104.8 41.8 103.7 42.5 102.5 43.1 101.3 43.4 100.0 43.5 98.7 43.4 97.5 43.1 96.3 42.5 95.2 41.8 94.3 40.9 93.5 39.8 93.0 38.7 92.6 37.4 92.5 36.1 92.6 34.8 92.9 33.6 93.4 32.4 94.1 31.3 95.0 30.4 navy
arrow 94.1 31.3 96.1 29.6 navy
text 100 46.4 " " center size=7.2
arrow 112 19 222.4 19 navy
text 167.5 21.9 " " center size=7.2
arrow 247 19 357.4 19 navy
text 302.5 21.9 " " center size=7.2
pline 238.9 29.6 240.0 30.4 240.9 31.3 241.6 32.4 242.1 33.6 242.4 34.8 242.5 36.1 242.4 37.4 242.0 38.7 241.5 39.8 240.7 40.9 239.8 41.8 238.7 42.5 237.5 43.1 236.3 43.4 235.0 43.5 233.7 43.4 232.5 43.1 231.3 42.5 230.2 41.8 229.3 40.9 228.5 39.8 228.0 38.7 227.6 37.4 227.5 36.1 227.6 34.8 227.9 33.6 228.4 32.4 229.1 31.3 230.0 30.4 navy
arrow 229.1 31.3 231.1 29.6 navy
text 235 46.4 " " center size=7.2
circle 100 19 12 thin fill=blue
text 100 16.2 "q_{0}" center bold size=7.8
circle 235 19 12 thin fill=blue
text 235 16.2 "q_{1}" center bold size=7.8
circle 370 19 12 thin fill=green
circle 370 19 9.6 thin
text 370 16.2 "q_{2}" center bold size=7.8
arrow 72 19 87.4 19 navy
text 79 22.4 "start" center italic size=6.6
text 119 104.4 "0, Z_{0} / 0Z_{0}" left size=6.9
text 119 95.4 "1, Z_{0} / 1Z_{0}" left size=6.9
text 119 86.4 "0, 0 / 00" left size=6.9
text 119 77.4 "1, 0 / 10" left size=6.9
text 119 68.4 "0, 1 / 01" left size=6.9
text 119 59.4 "1, 1 / 11" left size=6.9
text 168 41.4 "c, Z_{0} / Z_{0}" center size=6.9
text 168 32.4 "c, 0 / 0" center size=6.9
text 168 23.4 "c, 1 / 1" center size=6.9
text 253 54.4 "0, 0 / ε" left size=6.9
text 253 45.4 "1, 1 / ε" left size=6.9
text 302 22.4 "ε, Z_{0} / Z_{0}" center size=6.9
:::

## 3.7.1 DPDA's and regular languages

**Theorem 7.** If L is a regular language, then L = L(P) for some DPDA P.

**Proof.** Take a DFA A = (Q, Σ, δ_{A}, q_{0}, F) for L. Build the DPDA P = (Q, Σ, {Z_{0}}, δ_{P}, q_{0}, Z_{0}, F) with **δ_{P}(q, a, Z_{0}) = {(p, Z_{0})}** whenever δ_{A}(q, a) = p. The stack is never changed, and P is in the same state as A after every string. ∎

**Empty stack is weaker for DPDA's.** L has the **prefix property** if there are no two different strings x and y in L such that x is a prefix of y.

- {wcw^{R}} has the prefix property.
- The language of 0^{*} has not: 0 is a prefix of 00. So a DPDA cannot accept the simple regular language 0^{*} by empty stack: after reading 0 the stack would be empty, and then there is no move.

**Theorem 8.** L = N(P) for some DPDA P if and only if L has the prefix property and L = L(P') for some DPDA P'.

## 3.7.2 DPDA's and context-free languages

The languages accepted by DPDA's with final state

- **include all regular languages** (Theorem 7),
- include **non-regular** ones: wcw^{R} (apply the pumping lemma to 0^{n}c0^{n}),
- but **not all** context-free languages: ww^{R} is a CFL without a DPDA.

:::fig Regular, deterministic PDA and context-free languages
type: draw
size: 460 137
poly 425 69 423.9 75.5 420.6 81.9 415.2 88.2 407.7 94.2 398.2 100 386.8 105.4 373.6 110.5 358.8 115.1 342.6 119.2 325 122.7 306.3 125.6 286.8 128 266.6 129.6 245.9 130.7 225 131 204.1 130.7 183.4 129.6 163.2 128 143.7 125.6 125 122.7 107.4 119.2 91.2 115.1 76.4 110.5 63.2 105.4 51.8 100 42.3 94.2 34.8 88.2 29.4 81.9 26.1 75.5 25 69 26.1 62.5 29.4 56.1 34.8 49.8 42.3 43.8 51.8 38 63.2 32.6 76.4 27.5 91.2 22.9 107.4 18.8 125 15.3 143.7 12.4 163.2 10 183.4 8.4 204.1 7.3 225 7 245.9 7.3 266.6 8.4 286.8 10 306.3 12.4 325 15.3 342.6 18.8 358.8 22.9 373.6 27.5 386.8 32.6 398.2 38 407.7 43.8 415.2 49.8 420.6 56.1 423.9 62.5 thin fill=cream
text 225 120.4 "Context-free languages" center bold size=7.6
poly 375 69 374.2 73.8 371.7 78.6 367.7 83.2 362 87.7 354.9 92 346.4 96 336.5 99.8 325.4 103.2 313.2 106.2 300 108.8 286 111 271.4 112.7 256.2 114 240.7 114.7 225 115 209.3 114.7 193.8 114 178.6 112.7 164 111 150 108.8 136.8 106.2 124.6 103.2 113.5 99.8 103.6 96 95.1 92 88 87.7 82.3 83.2 78.3 78.6 75.8 73.8 75 69 75.8 64.2 78.3 59.4 82.3 54.8 88 50.3 95.1 46 103.6 42 113.5 38.2 124.6 34.8 136.8 31.8 150 29.2 164 27 178.6 25.3 193.8 24 209.3 23.3 225 23 240.7 23.3 256.2 24 271.4 25.3 286 27 300 29.2 313.2 31.8 325.4 34.8 336.5 38.2 346.4 42 354.9 46 362 50.3 367.7 54.8 371.7 59.4 374.2 64.2 thin fill=green
text 225 102.4 "Deterministic PDA languages" center bold size=7.6
poly 320 69 319.5 71.7 317.9 74.4 315.4 77 311.8 79.6 307.3 82 301.9 84.3 295.6 86.4 288.6 88.3 280.8 90 272.5 91.5 263.6 92.8 254.4 93.7 244.8 94.4 234.9 94.9 225 95 215.1 94.9 205.2 94.4 195.6 93.7 186.4 92.8 177.5 91.5 169.2 90 161.4 88.3 154.4 86.4 148.1 84.3 142.7 82 138.2 79.6 134.6 77 132.1 74.4 130.5 71.7 130 69 130.5 66.3 132.1 63.6 134.6 61 138.2 58.4 142.7 56 148.1 53.7 154.4 51.6 161.4 49.7 169.2 48 177.5 46.5 186.4 45.2 195.6 44.3 205.2 43.6 215.1 43.1 225 43 234.9 43.1 244.8 43.6 254.4 44.3 263.6 45.2 272.5 46.5 280.8 48 288.6 49.7 295.6 51.6 301.9 53.7 307.3 56 311.8 58.4 315.4 61 317.9 63.6 319.5 66.3 thin fill=blue
text 225 64.4 "Regular languages" center bold size=7.6
text 225 52.4 "0*1, (a + b)*abb" center italic size=7
text 225 30.4 "wcw^{R}, 0^{n}1^{n}" center italic size=7
text 225 10.4 "ww^{R}" center italic size=7
:::

## 3.7.3 DPDA's and ambiguous grammars

**Theorem 9.** If L = N(P) or L = L(P) for some DPDA P, then L has an **unambiguous** context-free grammar.

**Idea of the proof.** For L = N(P) the PDA has only one sequence of moves for each w. The grammar that is built from P has the same choices as the PDA, so w has only one leftmost derivation. For L = L(P) we add an end marker $ to every string, which gives the prefix property, build the grammar for L$, and then replace $ by ε.

**The converse is false:** ww^{R} has the unambiguous grammar S → 0S0 \| 1S1 \| ε, but no DPDA.

:::note Common mistakes in this module
- Writing more than one symbol on the left side of a production. In a CFG the head is one variable.
- Showing ambiguity with two derivations that have the same parse tree. Use two leftmost derivations or two trees.
- Saying "the language is ambiguous" when only the grammar is ambiguous. Inherent ambiguity means that all grammars are ambiguous.
- Forgetting the children's order in a parse tree: the yield is read from left to right.
- Writing the top of the stack on the wrong side. The leftmost symbol of γ is the top.
- Forgetting that a PDA cannot move when its stack is empty.
- Mixing acceptance by final state with acceptance by empty stack in one PDA.
- Forgetting rule type 2 (match and pop terminals) in the PDA made from a grammar.
- Calling a PDA deterministic although δ(q, ε, X) and δ(q, a, X) are both possible.
:::

# 3.8 Practice (with answers)

:::panel
1. Derive 0110 in the palindrome grammar. **Answer:** P ⇒ 0P0 ⇒ 01P10 ⇒ 0110
2. Write a grammar for {a^{n}b^{m} | n ≥ m}. **Answer:** S → aSb | aS | ε
3. Is S → aSb | aS | ε unambiguous? **Answer:** no: aab has two leftmost derivations
4. Write a grammar for strings that begin and end with the same symbol, length ≥ 2, over {0, 1}. **Answer:** S → 0A0 | 1A1; A → 0A | 1A | ε
5. What is the yield of a parse tree? **Answer:** its leaves, read from left to right
6. What does the label b, X / ε mean? **Answer:** read b and pop X
7. What is the ID after one move of δ(q, 0, Z) = {(p, AZ)} from (q, 01, Z)? **Answer:** (p, 1, AZ)
8. How many states has the PDA made from a CFG? **Answer:** one
9. Does {0^{n}1^{n} | n ≥ 1} have the prefix property? **Answer:** yes
10. Can a DPDA accept 0^{*} by empty stack? **Answer:** no, because of the prefix property
11. Is every DFA language accepted by a DPDA with final state? **Answer:** yes
:::

# Quick Revision

:::panel
- CFG G = (V, T, P, S); production: variable → string of variables and terminals.
- ⇒ one step, ⇒^{*} zero or more steps; leftmost and rightmost derivations.
- L(G) = all terminal strings with S ⇒^{*} w. Sentential form = everything derived from S.
- Parse tree: interior nodes are variables, children form a body; yield = leaves from left to right.
- Inference, derivation, leftmost, rightmost derivation and parse tree are equivalent.
- Ambiguous grammar: one string with two parse trees = two leftmost derivations.
- Expression grammar without ambiguity: E → T | E + T, T → F | T*F, F → I | (E).
- Inherently ambiguous language: every grammar is ambiguous, e.g. a^{n}b^{n}c^{m}d^{m} ∪ a^{n}b^{m}c^{m}d^{n}.
- PDA = (Q, Σ, Γ, δ, q_{0}, Z_{0}, F); δ(q, a, X) is a set of pairs (p, γ).
- ID (q, w, γ): state, remaining input, stack with the top at the left.
- Acceptance by final state L(P) and by empty stack N(P) have the same power; use X_{0} as a bottom marker.
- CFG to PDA: one state; replace variables with ε-moves, match terminals.
- DPDA: never a choice. Regular languages ⊂ DPDA languages ⊂ CFL's. wcw^{R} has a DPDA, ww^{R} has none.
:::

# 3.9 Important Exam Questions

:::panel
1. Define a context-free grammar. Explain derivation, leftmost and rightmost derivation with an example.
2. Write CFG's for given languages (0^{n}1^{n}, palindromes, a^{i}b^{j}c^{k} with k = i + j, balanced parentheses).
3. Prove that the palindrome grammar generates exactly the palindromes over {0, 1}.
4. What is a parse tree? Draw the parse tree of a given string and explain its yield.
5. Show that recursive inference, derivations and parse trees are equivalent.
6. Define ambiguity. Show that a given grammar is ambiguous.
7. How is ambiguity removed from the expression grammar? Write the unambiguous grammar.
8. What is inherent ambiguity? Explain with an example.
9. Define a PDA. Explain the moves, the transition diagram and instantaneous descriptions.
10. Design PDA's for 0^{n}1^{n}, ww^{R}, equal numbers of a's and b's, a^{n}b^{2n}, and show the moves for a string.
11. Explain acceptance by final state and by empty stack, and the conversions between them.
12. Explain the construction of a PDA from a CFG and prove that it is correct. Convert a given grammar.
13. Define a deterministic PDA. Design a DPDA for wcw^{R}.
14. Explain the relation between DPDA languages, regular languages, CFL's and ambiguous grammars.
:::
