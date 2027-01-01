---
code: BCS405A
subject: Discrete Mathematical Structures
scheme: VTU 2022 Scheme
module: 5
title: Introduction to Group Theory
syllabus: Definitions and Examples of Particular Groups: Klein 4-group, Additive group of Integers modulo n, Multiplicative group of Integers modulo p and permutation groups, Properties of groups, Subgroups, cyclic groups, Cosets, Lagrange’s Theorem. (Text: Ralph P. Grimaldi, Discrete and Combinatorial Mathematics, 5th edition) 
---

# 5.1 Groups: Definition and Examples

## 5.1.1 Binary operation

A **binary operation** ∘ on a nonempty set G is a rule that gives to every ordered pair (a, b) of elements of G exactly one element **a ∘ b of G**. So G is **closed** under ∘. Addition is a binary operation on the positive integers; subtraction is not, because 2 − 5 = −3 is not a positive integer.

## 5.1.2 Definition of a group

A nonempty set G with a binary operation ∘ is a **group (G, ∘)** if:

1. **Closure:** a ∘ b ∈ G for all a, b ∈ G.
2. **Associative law:** a ∘ (b ∘ c) = (a ∘ b) ∘ c for all a, b, c ∈ G.
3. **Identity:** there is an e ∈ G with a ∘ e = e ∘ a = a for all a ∈ G.
4. **Inverse:** for each a ∈ G there is a b ∈ G with a ∘ b = b ∘ a = e. We write b = a^{−1}.

If also **a ∘ b = b ∘ a for all a, b**, the group is **commutative** or **abelian** (after the mathematician N. H. Abel).

The **order of a group**, |G|, is the number of its elements. If the operation is an addition, the identity is written 0 and the inverse of a is −a.

| Set and operation | Group? | Reason |
|---|---|---|
| Z, Q, R, C with + | Yes, abelian | Identity 0, inverse −a |
| Q*, R*, C* (without 0) with × | Yes, abelian | Identity 1, inverse 1/a |
| Z* (integers without 0) with × | No | 2 has no inverse: 1/2 is not an integer |
| N = {0, 1, 2, …} with + | No | 3 has no inverse |
| R with × | No | 0 has no inverse |
| {1, −1, i, −i} with × | Yes, abelian | Inverse of i is −i |
| Invertible n × n real matrices with × | Yes, not abelian for n ≥ 2 | AB ≠ BA in general |

:::note Example 1 (A new operation)
**Question.** On the set G of all real numbers except −1 define a ∘ b = a + b + ab. Show that (G, ∘) is an abelian group, and solve 2 ∘ x = 8.

**Solution.** **Closure:** a + b + ab = (1 + a)(1 + b) − 1. It is −1 only if a = −1 or b = −1, which is not allowed. So a ∘ b ∈ G.

**Associative:** (a ∘ b) ∘ c = (1 + a)(1 + b)(1 + c) − 1 = a ∘ (b ∘ c).

**Identity:** a ∘ e = a gives e(1 + a) = 0, so **e = 0**.

**Inverse:** a ∘ b = 0 gives **b = −a/(1 + a)**, which exists because a ≠ −1, and it is not −1.

**Commutative:** a + b + ab = b + a + ba. So (G, ∘) is an **abelian group**.

2 ∘ x = 2 + x + 2x = 8 gives x = **2**.
:::

:::note Example 2 (Half of the product)
**Question.** On the set Q^{+} of positive rational numbers define a ∗ b = ab/2. Show that (Q^{+}, ∗) is an abelian group. Find the inverse of 8.

**Solution.** ab/2 is a positive rational number: closed. (a ∗ b) ∗ c = (ab/2)c/2 = abc/4 = a ∗ (b ∗ c). Identity: ae/2 = a gives **e = 2**. Inverse: ab/2 = 2 gives **a^{−1} = 4/a**. ab/2 = ba/2: abelian.

The inverse of 8 is 4/8 = **1/2**. Check: 8 × (1/2)/2 = 2 = e.
:::

# 5.2 Particular Groups

## 5.2.1 The Klein 4-group

The **Klein 4-group** is V = {e, a, b, c} in which **every element is its own inverse** and the product of any two of a, b, c is the third one. Its table (**Cayley table**) is:

| ∘ | e | a | b | c |
|---|---|---|---|---|
| **e** | e | a | b | c |
| **a** | a | e | c | b |
| **b** | b | c | e | a |
| **c** | c | b | a | e |

- It is **abelian**: the table is symmetric about the main diagonal.
- It is the smallest group that is **not cyclic**: a^{2} = b^{2} = c^{2} = e, so no element makes all four.
- **Example:** the symmetries of a rectangle that is not a square: e = no motion, a = half turn, b = reflection in the vertical axis, c = reflection in the horizontal axis. Other examples are Z_{2} × Z_{2}, and {1, 3, 5, 7} with multiplication modulo 8.

:::fig The four symmetries of a rectangle form the Klein 4-group: where the corners 1, 2, 3, 4 go
type: draw
size: 460 103
poly 28 41.6 84 41.6 84 77.6 28 77.6 thin fill=blue
text 35 68 "1" center bold size=7.6
text 77 68 "2" center bold size=7.6
text 77 46 "3" center bold size=7.6
text 35 46 "4" center bold size=7.6
text 56 91 "e" center bold size=9
text 56 17 "no motion" center size=7
text 56 7 "" center size=7
poly 144 41.6 200 41.6 200 77.6 144 77.6 thin fill=blue
text 151 68 "3" center bold size=7.6
text 193 68 "4" center bold size=7.6
text 193 46 "1" center bold size=7.6
text 151 46 "2" center bold size=7.6
text 172 91 "a" center bold size=9
text 172 17 "half turn" center size=7
text 172 7 "(180°)" center size=7
poly 260 41.6 316 41.6 316 77.6 260 77.6 thin fill=blue
text 267 68 "2" center bold size=7.6
text 309 68 "1" center bold size=7.6
text 309 46 "4" center bold size=7.6
text 267 46 "3" center bold size=7.6
line 288 33.6 288 85.6 dash
text 288 91 "b" center bold size=9
text 288 17 "reflection in the" center size=7
text 288 7 "vertical line" center size=7
poly 376 41.6 432 41.6 432 77.6 376 77.6 thin fill=blue
text 383 68 "4" center bold size=7.6
text 425 68 "3" center bold size=7.6
text 425 46 "2" center bold size=7.6
text 383 46 "1" center bold size=7.6
line 368 59.6 440 59.6 dash
text 404 91 "c" center bold size=9
text 404 17 "reflection in the" center size=7
text 404 7 "horizontal line" center size=7
:::

## 5.2.2 The additive group of integers modulo n

**Z_{n} = {0, 1, 2, …, n − 1}** with **addition modulo n** (a + b, then the remainder after division by n) is an abelian group of the order **n**. Identity 0; the inverse of a is n − a (and the inverse of 0 is 0).

| + mod 5 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **0** | 0 | 1 | 2 | 3 | 4 |
| **1** | 1 | 2 | 3 | 4 | 0 |
| **2** | 2 | 3 | 4 | 0 | 1 |
| **3** | 3 | 4 | 0 | 1 | 2 |
| **4** | 4 | 0 | 1 | 2 | 3 |

## 5.2.3 The multiplicative group modulo p

If **p is a prime**, **Z_{p}* = {1, 2, …, p − 1}** with **multiplication modulo p** is an abelian group of the order **p − 1**. Each a has an inverse because gcd(a, p) = 1, so ax + py = 1 has a solution and x is the inverse.

For a composite n, all nonzero elements do **not** form a group (2 × 3 ≡ 0 mod 6). But the **units** U_{n} = {a : 1 ≤ a < n, gcd(a, n) = 1} do. Their number is φ(n).

| × mod 7 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 1 | 2 | 3 | 4 | 5 | 6 |
| **2** | 2 | 4 | 6 | 1 | 3 | 5 |
| **3** | 3 | 6 | 2 | 5 | 1 | 4 |
| **4** | 4 | 1 | 5 | 2 | 6 | 3 |
| **5** | 5 | 3 | 1 | 6 | 4 | 2 |
| **6** | 6 | 5 | 4 | 3 | 2 | 1 |

In a group table **every element occurs exactly once in each row and in each column**.

:::note Example 3 (Units modulo 9)
**Question.** Find the elements of U_{9} (the units of Z_{9}) under multiplication modulo 9, the inverse of each element, and solve 5x ≡ 4 (mod 9).

**Solution.** The numbers from 1 to 8 with gcd(a, 9) = 1: **U_{9} = {1, 2, 4, 5, 7, 8}**, φ(9) = 6.

Inverses: 2 × 5 = 10 ≡ 1, 4 × 7 = 28 ≡ 1, 8 × 8 = 64 ≡ 1. So 1^{−1} = 1, **2^{−1} = 5, 5^{−1} = 2, 4^{−1} = 7, 7^{−1} = 4, 8^{−1} = 8**.

x = 5^{−1} × 4 = 2 × 4 = **8**. Check: 5 × 8 = 40 ≡ 4.
:::

## 5.2.4 Permutation groups

A **permutation** of A = {1, 2, …, n} is a one-to-one and onto function from A to A. All n! permutations with the **composition of functions** form a group, the **symmetric group S_{n}**. For n ≥ 3 it is **not abelian**. A set of permutations that is a group under composition is a **permutation group**.

A permutation is written in two rows (the image stands below the number), or as a product of **cycles**: (1 3 2) means 1 → 3 → 2 → 1.

In these notes, **αβ means: first α, then β**.

The symmetries of an **equilateral triangle** with the corners 1, 2, 3 give S_{3}: the rotations by 0°, 120°, 240° (π_{0}, π_{1}, π_{2}) and three reflections (r_{1}, r_{2}, r_{3}).

:::fig The six symmetries of an equilateral triangle: where the corners 1, 2, 3 go
type: draw
size: 460 151.6
poly 44 100.6 96 100.6 70 145.6 thin fill=blue
text 56.5 105.2 "1" center bold size=7.6
text 83.5 105.2 "2" center bold size=7.6
text 70 128.6 "3" center bold size=7.6
text 70 81 "π_{0}: no motion" center bold size=7.4
poly 204 100.6 256 100.6 230 145.6 thin fill=blue
text 216.5 105.2 "3" center bold size=7.6
text 243.5 105.2 "1" center bold size=7.6
text 230 128.6 "2" center bold size=7.6
text 230 81 "π_{1}: turn by 120°" center bold size=7.4
poly 364 100.6 416 100.6 390 145.6 thin fill=blue
text 376.5 105.2 "2" center bold size=7.6
text 403.5 105.2 "3" center bold size=7.6
text 390 128.6 "1" center bold size=7.6
text 390 81 "π_{2}: turn by 240°" center bold size=7.4
poly 44 26.6 96 26.6 70 71.6 thin fill=cream
text 56.5 31.2 "1" center bold size=7.6
text 83.5 31.2 "3" center bold size=7.6
text 70 54.6 "2" center bold size=7.6
line 90.8 53.6 63.5 37.9 dash
line 47.9 28.9 37 22.5 dash
text 70 7 "r_{1}: axis through 1" center bold size=7.4
poly 204 26.6 256 26.6 230 71.6 thin fill=cream
text 216.5 31.2 "3" center bold size=7.6
text 243.5 31.2 "2" center bold size=7.6
text 230 54.6 "1" center bold size=7.6
line 209.2 53.6 236.5 37.9 dash
line 252.1 28.9 263 22.5 dash
text 230 7 "r_{2}: axis through 2" center bold size=7.4
poly 364 26.6 416 26.6 390 71.6 thin fill=cream
text 376.5 31.2 "2" center bold size=7.6
text 403.5 31.2 "1" center bold size=7.6
text 390 54.6 "3" center bold size=7.6
line 390 17.6 390 49.1 dash
line 390 67.1 390 79.7 dash
text 390 7 "r_{3}: axis through 3" center bold size=7.4
:::

| Element | 1 goes to | 2 goes to | 3 goes to | Cycles | Order |
|---|---|---|---|---|---|
| π_{0} | 1 | 2 | 3 | identity | 1 |
| π_{1} | 2 | 3 | 1 | (1 2 3) | 3 |
| π_{2} | 3 | 1 | 2 | (1 3 2) | 3 |
| r_{1} | 1 | 3 | 2 | (2 3) | 2 |
| r_{2} | 3 | 2 | 1 | (1 3) | 2 |
| r_{3} | 2 | 1 | 3 | (1 2) | 2 |

| first ↓ then → | π_{0} | π_{1} | π_{2} | r_{1} | r_{2} | r_{3} |
|---|---|---|---|---|---|---|
| **π_{0}** | π_{0} | π_{1} | π_{2} | r_{1} | r_{2} | r_{3} |
| **π_{1}** | π_{1} | π_{2} | π_{0} | r_{2} | r_{3} | r_{1} |
| **π_{2}** | π_{2} | π_{0} | π_{1} | r_{3} | r_{1} | r_{2} |
| **r_{1}** | r_{1} | r_{3} | r_{2} | π_{0} | π_{2} | π_{1} |
| **r_{2}** | r_{2} | r_{1} | r_{3} | π_{1} | π_{0} | π_{2} |
| **r_{3}** | r_{3} | r_{2} | r_{1} | π_{2} | π_{1} | π_{0} |

Here π_{1}r_{1} = r_{2} but r_{1}π_{1} = r_{3}, so the group is **not abelian**. It is the smallest group that is not abelian.

:::note Example 4 (Product, inverse and order of permutations)
**Question.** In S_{4} let α = (1 2 3 4 → 2 4 3 1) and β = (1 2 3 4 → 3 1 4 2), where the images are written in order. Find αβ, βα, α^{−1}, β^{2} and the order of α.

**Solution.** α: 1→2, 2→4, 3→3, 4→1. β: 1→3, 2→1, 3→4, 4→2.

αβ (first α): 1→2→1, 2→4→2, 3→3→4, 4→1→3. So **αβ: 1, 2, 4, 3**, which is the cycle (3 4).

βα (first β): 1→3→3, 2→1→2, 3→4→1, 4→2→4. So **βα: 3, 2, 1, 4**, the cycle (1 3). αβ ≠ βα.

α^{−1}: 2→1, 4→2, 3→3, 1→4. So **α^{−1}: 4, 1, 3, 2**.

β^{2}: 1→3→4, 2→1→3, 3→4→2, 4→2→1. So **β^{2}: 4, 3, 2, 1**.

α = (1 2 4) is a cycle of length 3, so α^{3} = e and the **order is 3**.
:::

**Direct product.** If (G, ∘) and (H, ∗) are groups, then G × H with (g_{1}, h_{1}) · (g_{2}, h_{2}) = (g_{1} ∘ g_{2}, h_{1} ∗ h_{2}) is a group with |G| · |H| elements. In Z_{2} × Z_{3}: (1, 2) + (1, 2) = (0, 1).

# 5.3 Properties of Groups

**Theorem.** For every group G:

1. The **identity** is unique.
2. The **inverse** of each element is unique.
3. **Cancellation laws:** ab = ac ⇒ b = c, and ba = ca ⇒ b = c.
4. **(a^{−1})^{−1} = a** and **(ab)^{−1} = b^{−1}a^{−1}**.
5. The equations ax = b and ya = b have the unique solutions x = a^{−1}b and y = ba^{−1}.

**Proof.**

1. If e_{1} and e_{2} are identities, then e_{1} = e_{1}e_{2} = e_{2}.
2. If b and c are inverses of a, then b = be = b(ac) = (ba)c = ec = c.
3. If ab = ac, multiply by a^{−1} on the left: a^{−1}(ab) = a^{−1}(ac), so (a^{−1}a)b = (a^{−1}a)c and b = c. The other law is similar.
4. (ab)(b^{−1}a^{−1}) = a(bb^{−1})a^{−1} = aea^{−1} = e, and in the same way (b^{−1}a^{−1})(ab) = e. As the inverse is unique, (ab)^{−1} = b^{−1}a^{−1}.
5. a(a^{−1}b) = b; if ax_{1} = ax_{2}, the cancellation law gives x_{1} = x_{2}.

:::note Example 5 (Conditions for an abelian group)
**Question.** Prove that a group G is abelian if and only if (a) (ab)^{2} = a^{2}b^{2} for all a, b ∈ G; (b) (ab)^{−1} = a^{−1}b^{−1} for all a, b ∈ G. (c) If a^{2} = e for all a, show that G is abelian.

**Solution.**

(a) If G is abelian, (ab)^{2} = abab = a(ba)b = a(ab)b = a^{2}b^{2}. If (ab)^{2} = a^{2}b^{2}, then abab = aabb. Cancel a on the left and b on the right: **ba = ab**.

(b) If G is abelian, (ab)^{−1} = b^{−1}a^{−1} = a^{−1}b^{−1}. If (ab)^{−1} = a^{−1}b^{−1}, take the inverse of both sides: ab = (a^{−1}b^{−1})^{−1} = (b^{−1})^{−1}(a^{−1})^{−1} = **ba**.

(c) a^{2} = e means a = a^{−1}. So ab = (ab)^{−1} = b^{−1}a^{−1} = **ba**.
:::

**Powers:** a^{0} = e, a^{n} = a · a · … · a (n times), a^{−n} = (a^{−1})^{n}; a^{m}a^{n} = a^{m+n} and (a^{m})^{n} = a^{mn}.

**Homomorphism and isomorphism.** A function f: G → H between two groups is a **homomorphism** if f(a ∘ b) = f(a) ∗ f(b) for all a, b. If it is also one-to-one and onto, it is an **isomorphism**, and the two groups have the same structure.

# 5.4 Subgroups

A nonempty subset H of a group G is a **subgroup** of G if H is itself a group under the operation of G. {e} and G are the **trivial** subgroups.

**Theorem (subgroup test).** A nonempty subset H of G is a subgroup **if and only if** for all a, b ∈ H: (i) **ab ∈ H** and (ii) **a^{−1} ∈ H**.

**Proof.** If H is a subgroup, both hold. Conversely, let (i) and (ii) hold. The associative law is true in H because it is true in G. Take a ∈ H: a^{−1} ∈ H by (ii), and aa^{−1} = e ∈ H by (i). So H is a group.

- **If H is finite**, condition (i) alone is enough.
- **One-step test:** H is a subgroup if and only if ab^{−1} ∈ H for all a, b ∈ H.

:::note Example 6 (Subgroups)
**Question.** (a) Show that the set of even integers is a subgroup of (Z, +). (b) Find which are subgroups of (Z_{6}, +): {0, 2, 4}, {0, 3}, {0, 1, 2}. (c) Prove that the intersection of two subgroups is a subgroup. (d) Is the union of two subgroups a subgroup?

**Solution.**

(a) 2m + 2n = 2(m + n) and −2m = 2(−m) are even. So it is a **subgroup**.

(b) {0, 2, 4}: 2 + 4 = 0, 4 + 4 = 2, closed: **subgroup**. {0, 3}: 3 + 3 = 0: **subgroup**. {0, 1, 2}: 1 + 2 = 3 is not in the set: **not** a subgroup.

(c) Let a, b ∈ H ∩ K. Then ab^{−1} ∈ H and ab^{−1} ∈ K, so ab^{−1} ∈ H ∩ K. Also e ∈ H ∩ K, so it is not empty. Hence **H ∩ K is a subgroup**.

(d) **Not always.** In Z_{6}, {0, 2, 4} ∪ {0, 3} = {0, 2, 3, 4}, but 2 + 3 = 5 is not in it.
:::

:::note Example 7 (The centre of a group)
**Question.** Show that C = {a ∈ G : ax = xa for all x ∈ G} is a subgroup of G.

**Solution.** ex = xe, so e ∈ C. If a, b ∈ C then (ab)x = a(bx) = a(xb) = (ax)b = (xa)b = x(ab), so ab ∈ C. From ax = xa, multiply by a^{−1} on both sides: xa^{−1} = a^{−1}x, so a^{−1} ∈ C. Hence C is a **subgroup** (the centre of G). G is abelian if and only if C = G.
:::

# 5.5 Cyclic Groups

A group G is **cyclic** if there is an element a ∈ G such that **every element of G is a power of a** (a multiple of a for an additive group). Then a is a **generator** and we write **G = ⟨a⟩**.

The **order of an element** a, written o(a), is the smallest positive integer n with a^{n} = e. If there is no such n, the order is infinite. **o(a) = |⟨a⟩|**.

**Theorems on cyclic groups:**

1. **Every cyclic group is abelian:** a^{m}a^{n} = a^{m+n} = a^{n}a^{m}.
2. **Every subgroup of a cyclic group is cyclic.**
3. If o(a) = n, then a^{k} = e if and only if **n divides k**.
4. If |⟨a⟩| = n, then a^{k} is a generator if and only if **gcd(k, n) = 1**. So there are **φ(n)** generators.
5. o(a^{k}) = **n/gcd(n, k)**.
6. A cyclic group of the order n has **exactly one subgroup** for each divisor of n.

**Proof of theorem 2.** Let H be a subgroup of G = ⟨a⟩. If H = {e}, it is ⟨e⟩. Otherwise let t be the smallest positive integer with a^{t} ∈ H. Take any h = a^{s} ∈ H and divide: s = qt + r, 0 ≤ r < t. Then a^{r} = a^{s}(a^{t})^{−q} ∈ H. As t is the smallest, r = 0. So h = (a^{t})^{q} and **H = ⟨a^{t}⟩**.

:::fig The cyclic group Z_{12}: two subgroups on the circle, and all six subgroups
type: draw
size: 460 159.6
poly 96 135.6 150 81.6 96 27.6 42 81.6 red
poly 96 135.6 142.8 54.6 49.2 54.6 green
circle 96 135.6 8.5 thin fill=cream
text 96 132.8 "0" center bold size=7.2
circle 123 128.4 8.5 thin fill=white
text 123 125.6 "1" center bold size=7.2
circle 142.8 108.6 8.5 thin fill=white
text 142.8 105.8 "2" center bold size=7.2
circle 150 81.6 8.5 thin fill=pink
text 150 78.8 "3" center bold size=7.2
circle 142.8 54.6 8.5 thin fill=green
text 142.8 51.8 "4" center bold size=7.2
circle 123 34.8 8.5 thin fill=white
text 123 32 "5" center bold size=7.2
circle 96 27.6 8.5 thin fill=pink
text 96 24.8 "6" center bold size=7.2
circle 69 34.8 8.5 thin fill=white
text 69 32 "7" center bold size=7.2
circle 49.2 54.6 8.5 thin fill=green
text 49.2 51.8 "8" center bold size=7.2
circle 42 81.6 8.5 thin fill=pink
text 42 78.8 "9" center bold size=7.2
circle 49.2 108.6 8.5 thin fill=white
text 49.2 105.8 "10" center bold size=7.2
circle 69 128.4 8.5 thin fill=white
text 69 125.6 "11" center bold size=7.2
text 96 7 "square: ⟨3⟩ = {0, 3, 6, 9}; triangle: ⟨4⟩ = {0, 4, 8}" center size=7
line 321.1 37.6 298.9 57.6 navy
line 338.9 37.6 361.1 57.6 navy
line 290 77.6 290 93.6 navy
line 359.3 71 300.7 100.2 navy
line 370 77.6 370 93.6 navy
line 298.9 113.6 321.1 133.6 navy
line 361.1 113.6 338.9 133.6 navy
circle 330 141.6 12 thin fill=blue
text 330 138.8 "⟨1⟩" center bold size=7
circle 290 105.6 12 thin fill=blue
text 290 102.8 "⟨2⟩" center bold size=7
circle 370 105.6 12 thin fill=blue
text 370 102.8 "⟨3⟩" center bold size=7
circle 290 65.6 12 thin fill=blue
text 290 62.8 "⟨4⟩" center bold size=7
circle 370 65.6 12 thin fill=blue
text 370 62.8 "⟨6⟩" center bold size=7
circle 330 29.6 12 thin fill=blue
text 330 26.8 "⟨0⟩" center bold size=7
text 346 141 "order 12" left size=7
text 274 101 "order 6" right size=7
text 386 101 "order 4" left size=7
text 274 61 "order 3" right size=7
text 386 61 "order 2" left size=7
text 346 19 "order 1" left size=7
:::

:::note Example 8 (Generators of Z_{7}* and Z_{12})
**Question.** (a) Show that Z_{7}* is cyclic and find its generators. (b) Find all generators and all subgroups of (Z_{12}, +).

**Solution.**

(a) Powers of 3 modulo 7: 3^{1} = 3, 3^{2} = 2, 3^{3} = 6, 3^{4} = 4, 3^{5} = 5, 3^{6} = 1. All six elements occur, so **Z_{7}* = ⟨3⟩**. Generators: 3^{k} with gcd(k, 6) = 1: 3^{1} = **3** and 3^{5} = **5**.

(b) The generators are the numbers k with gcd(k, 12) = 1: **1, 5, 7, 11**. One subgroup for each divisor of 12:

⟨1⟩ = Z_{12}, ⟨2⟩ = {0, 2, 4, 6, 8, 10}, ⟨3⟩ = {0, 3, 6, 9}, ⟨4⟩ = {0, 4, 8}, ⟨6⟩ = {0, 6}, ⟨0⟩ = {0}: **6 subgroups**.
:::

:::note Example 9 (Orders of the elements)
**Question.** Find the order of each element of U_{9} = {1, 2, 4, 5, 7, 8}. Is U_{9} cyclic? Is U_{8} = {1, 3, 5, 7} cyclic?

**Solution.** Powers of 2 modulo 9: 2, 4, 8, 7, 5, 1. So o(2) = 6 and **U_{9} = ⟨2⟩ is cyclic**.

4 = 2^{2}: o = 6/2 = 3. 8 = 2^{3}: o = 6/3 = 2. 7 = 2^{4}: o = 6/gcd(6, 4) = 3. 5 = 2^{5}: o = 6. o(1) = 1.

In U_{8}: 3^{2} = 9 ≡ 1, 5^{2} = 25 ≡ 1, 7^{2} = 49 ≡ 1. No element has the order 4, so U_{8} is **not cyclic**. It is the Klein 4-group.
:::

# 5.6 Cosets and Lagrange's Theorem

## 5.6.1 Cosets

Let H be a subgroup of G and a ∈ G.

- **Left coset:** aH = {ah : h ∈ H}
- **Right coset:** Ha = {ha : h ∈ H}

For an additive group: a + H = {a + h : h ∈ H}. If G is abelian, aH = Ha.

**Theorem.** If H is a finite subgroup of G, then (a) **|aH| = |H|** for each a ∈ G; (b) for a, b ∈ G, **aH = bH or aH ∩ bH = ∅**.

**Proof.** (a) If ah_{1} = ah_{2}, then h_{1} = h_{2} by cancellation. So the elements ah are all different and |aH| = |H|. (b) If aH ∩ bH is not empty, let c = ah_{1} = bh_{2}. Then a = bh_{2}h_{1}^{−1}. Any x ∈ aH is x = ah = b(h_{2}h_{1}^{−1}h) ∈ bH, so aH ⊆ bH. In the same way bH ⊆ aH. Hence aH = bH.

Every a ∈ G is in aH, because a = ae. So the left cosets of H **form a partition of G**.

## 5.6.2 Lagrange's theorem

**Theorem.** If G is a finite group of the order n and H is a subgroup of the order m, then **m divides n**.

**Proof.** If H = G, then m = n. Otherwise take a ∈ G with a ∉ H. Then aH ≠ H, so aH ∩ H = ∅. If G = H ∪ aH, then |G| = 2|H|. If not, take b ∈ G that is not in H ∪ aH. Then bH is disjoint from both and |bH| = |H|. G is finite, so this process ends and

**G = a_{1}H ∪ a_{2}H ∪ … ∪ a_{k}H** with k disjoint cosets of |H| elements each.

So |G| = k|H|, that is **n = km**, and m divides n. The number k = |G|/|H| is the **index** of H in G.

:::fig The cosets of H = {0, 4, 8} cut the group Z_{12} into equal parts
type: draw
size: 460 127.6
poly 50 23.6 410 23.6 410 121.6 50 121.6 thin fill=white
poly 50 23.6 140 23.6 140 121.6 50 121.6 thin fill=blue
text 95 103 "H = 0 + H" center bold size=8
circle 95 87.6 9 thin fill=white
text 95 84.8 "0" center bold size=7.2
circle 95 65.6 9 thin fill=white
text 95 62.8 "4" center bold size=7.2
circle 95 43.6 9 thin fill=white
text 95 40.8 "8" center bold size=7.2
poly 140 23.6 230 23.6 230 121.6 140 121.6 thin fill=green
text 185 103 "1 + H" center bold size=8
circle 185 87.6 9 thin fill=white
text 185 84.8 "1" center bold size=7.2
circle 185 65.6 9 thin fill=white
text 185 62.8 "5" center bold size=7.2
circle 185 43.6 9 thin fill=white
text 185 40.8 "9" center bold size=7.2
poly 230 23.6 320 23.6 320 121.6 230 121.6 thin fill=cream
text 275 103 "2 + H" center bold size=8
circle 275 87.6 9 thin fill=white
text 275 84.8 "2" center bold size=7.2
circle 275 65.6 9 thin fill=white
text 275 62.8 "6" center bold size=7.2
circle 275 43.6 9 thin fill=white
text 275 40.8 "10" center bold size=7.2
poly 320 23.6 410 23.6 410 121.6 320 121.6 thin fill=pink
text 365 103 "3 + H" center bold size=8
circle 365 87.6 9 thin fill=white
text 365 84.8 "3" center bold size=7.2
circle 365 65.6 9 thin fill=white
text 365 62.8 "7" center bold size=7.2
circle 365 43.6 9 thin fill=white
text 365 40.8 "11" center bold size=7.2
text 230 7 "4 cosets with 3 elements each: 12 = 4 × 3" center bold size=7.4
:::

**Corollaries:**

1. In a finite group, **o(a) divides |G|** for each a ∈ G, and **a^{|G|} = e**.
2. **Every group of prime order is cyclic**, and each element except e is a generator.
3. A group of prime order has only the two trivial subgroups.
4. For a prime p and gcd(a, p) = 1: a^{p−1} ≡ 1 (mod p) (Fermat's little theorem, from |Z_{p}*| = p − 1).

**Proof of corollary 2.** Let |G| = p and a ≠ e. The order of ⟨a⟩ divides p and is greater than 1. So it is p, and ⟨a⟩ = G.

**The converse of the theorem is false:** if m divides |G|, there need not be a subgroup of the order m. The group A_{4} of the order 12 has no subgroup of the order 6.

:::note Example 10 (Cosets in Z_{12})
**Question.** Let G = (Z_{12}, +) and H = {0, 4, 8}. Find all left cosets of H and verify Lagrange's theorem.

**Solution.**

0 + H = {0, 4, 8} = 4 + H = 8 + H

1 + H = {1, 5, 9} = 5 + H = 9 + H

2 + H = {2, 6, 10} = 6 + H = 10 + H

3 + H = {3, 7, 11} = 7 + H = 11 + H

There are **4 different cosets**, their union is G, and 12 = 4 × 3. |H| = 3 divides |G| = 12. The index is 4.
:::

:::note Example 11 (Cosets in S_{3})
**Question.** In S_{3} = {π_{0}, π_{1}, π_{2}, r_{1}, r_{2}, r_{3}} take the subgroups K = {π_{0}, π_{1}, π_{2}} and H = {π_{0}, r_{1}}. Find the left and the right cosets.

**Solution.** K: K = {π_{0}, π_{1}, π_{2}} and r_{1}K = {r_{1}, r_{2}, r_{3}} = Kr_{1}. Two cosets: index 2.

Left cosets of H (use the row of the first element in the table): π_{0}H = {π_{0}, r_{1}}, π_{1}H = {π_{1}, π_{1}r_{1}} = **{π_{1}, r_{2}}**, π_{2}H = {π_{2}, π_{2}r_{1}} = **{π_{2}, r_{3}}**.

Right cosets of H: Hπ_{1} = {π_{1}, r_{1}π_{1}} = **{π_{1}, r_{3}}**, Hπ_{2} = {π_{2}, r_{1}π_{2}} = **{π_{2}, r_{2}}**.

There are 3 cosets with 2 elements: 6 = 3 × 2. Here π_{1}H ≠ Hπ_{1}, because the group is not abelian.
:::

:::note Example 12 (Use of Lagrange's theorem)
**Question.** (a) Which orders can the subgroups of a group with 24 elements have? (b) H and K are subgroups of G with |H| = 10 and |K| = 21. Find H ∩ K. (c) Let |G| = 660, |K| = 66 and K ⊂ H ⊂ G (proper subgroups). Find the possible values of |H|.

**Solution.**

(a) The divisors of 24: **1, 2, 3, 4, 6, 8, 12, 24**.

(b) H ∩ K is a subgroup of both, so its order divides 10 and 21. gcd(10, 21) = 1, so **H ∩ K = {e}**.

(c) |H| is a multiple of 66 and a divisor of 660 = 66 × 10. So |H| = 66k, where k divides 10 and 1 < k < 10: k = 2 or 5. **|H| = 132 or 330**.
:::

**Where groups are used in computer science:** in cryptography (RSA and Diffie–Hellman work in the group of units modulo n), in error-correcting codes (group codes are subgroups of Z_{2}^{n}, and decoding uses cosets), in hashing, and in the count of different patterns under symmetry.

:::note Common mistakes in this module
- Forgetting to check closure. It is the first condition of a group.
- Writing (ab)^{−1} = a^{−1}b^{−1} for a group that is not abelian. The order changes: b^{−1}a^{−1}.
- Using a + b for inverse questions in a multiplicative group, or the identity 0 there. It is 1.
- Taking all nonzero elements of Z_{n} as a group when n is not a prime.
- Composing permutations in a different order in the same answer. State the rule first.
- Saying that every abelian group is cyclic. The Klein 4-group is abelian but not cyclic.
- Calling every coset a subgroup. Only H itself contains e.
- Using the converse of Lagrange's theorem. It is false in general.
:::

# 5.7 Practice (with answers)

:::panel
1. Find the inverse of 5 in (Z_{12}, +). **Answer:** 7
2. Find the inverse of 3 in Z_{11}*. **Answer:** 4
3. Find the order of 4 in (Z_{12}, +). **Answer:** 3
4. How many generators has a cyclic group of the order 20? **Answer:** φ(20) = 8
5. Find U_{12}. **Answer:** {1, 5, 7, 11}
6. Is {1, −1} a subgroup of ({1, −1, i, −i}, ×)? **Answer:** Yes
7. What is the order of S_{4}? **Answer:** 24
8. Find the order of the permutation (1 2 3)(4 5). **Answer:** 6
9. Let |G| = 30 and |H| = 6. Find the index of H. **Answer:** 5
10. Can a group of the order 15 have a subgroup of the order 4? **Answer:** No, 4 does not divide 15
:::

# Quick Revision

:::panel
- Group: closure, associative, identity, inverse. Abelian: ab = ba.
- Klein 4-group: a² = b² = c² = e, ab = c; abelian, not cyclic.
- (Z_{n}, +): order n; Z_{p}*: order p − 1; S_{n}: order n!.
- Identity and inverse are unique; cancellation laws; (ab)^{−1} = b^{−1}a^{−1}.
- Subgroup test: ab ∈ H and a^{−1} ∈ H; or ab^{−1} ∈ H.
- Cyclic: G = ⟨a⟩; always abelian; subgroups are cyclic; φ(n) generators.
- o(a^{k}) = n/gcd(n, k).
- Cosets have |H| elements and form a partition of G.
- Lagrange: |H| divides |G|; index = |G|/|H|.
- Prime order ⇒ cyclic; a^{|G|} = e.
:::

# 5.8 Important Exam Questions

:::panel
1. Define a group and an abelian group. Show that the cube roots of unity form a group under multiplication.
2. On the set of real numbers except −1, a ∘ b = a + b + ab. Show that it is an abelian group.
3. Define the Klein 4-group and write its table. Show that it is not cyclic.
4. Show that Z_{5}* (or {1, 2, 3, 4} under multiplication modulo 5) is an abelian group. Is it cyclic?
5. Prove that in a group the identity and the inverse of each element are unique.
6. Prove that (ab)^{−1} = b^{−1}a^{−1}, and that G is abelian if and only if (ab)² = a²b².
7. Define a subgroup. State and prove the necessary and sufficient condition for a nonempty subset to be a subgroup.
8. Prove that the intersection of two subgroups is a subgroup. Show with an example that the union need not be one.
9. Define a cyclic group. Show that every cyclic group is abelian and that every subgroup of a cyclic group is cyclic.
10. Find all generators and all subgroups of the cyclic group Z_{18}.
11. For the symmetric group S_{4} and α = (1 2 3 4 → 2 3 4 1), find the subgroup K = ⟨α⟩ and the left cosets of K.
12. Define left and right cosets. Prove that two left cosets are equal or disjoint.
13. State and prove Lagrange's theorem.
14. Prove that every group of prime order is cyclic.
15. Let G be a group with subgroups H and K, |G| = 660, |K| = 66 and K ⊂ H ⊂ G. Find the possible values of |H|.
:::
