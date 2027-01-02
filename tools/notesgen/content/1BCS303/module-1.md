---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 1
title: Boolean Algebra, Logic Gates and Gate-Level Minimization
syllabus: Boolean Algebra and Logic Gates: Basic Theorems and Properties of Boolean Algebra, Boolean Functions, Digital Logic Gates, Integrated Circuits. Gate-Level Minimization: Introduction, The Map Method, Four-Variable K-Map, Product of sums simplification, Don't-Care Conditions, NAND and NOR Implementation. (Text book 1: M. Morris Mano and Michael D. Ciletti, Digital Design, 6th edition: 2.4, 2.5, 2.8, 2.9, 3.1 to 3.6)
---

# 1.1 Binary Logic

A **digital system** works with **discrete** values. Almost all digital systems use only two values, 0 and 1, because a circuit that has to tell only "low" from "high" is simple, cheap and reliable.

**Binary logic** deals with variables that take only **two values** and with operations that have a logical meaning. The two values may be called true and false, yes and no, or 1 and 0. Variables are written as letters: A, B, C, x, y, z.

There are **three basic logical operations**:

1. **AND:** written with a dot or with no operator. z = x · y = xy. z is 1 **only when x = 1 and y = 1**; otherwise z = 0.
2. **OR:** written with a plus sign. z = x + y. z is 1 **if x = 1 or if y = 1 or if both are 1**. z = 0 only when both are 0.
3. **NOT:** written with a prime (or an overbar). z = x′. If x = 1 then z = 0, and if x = 0 then z = 1. This is also called the **complement** operation.

Binary logic is not binary arithmetic: 1 + 1 = 10 in binary arithmetic, but 1 + 1 = 1 in binary logic (OR).

A **truth table** lists all combinations of the variables and the result of the operation for each. For n variables it has 2^{n} rows.

| x | y | x · y (AND) | x + y (OR) | x′ (NOT) |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

## 1.1.1 Logic gates and binary signals

**Logic gates** are electronic circuits that work on one or more input signals to produce an output signal. In a digital circuit a signal is a voltage. Any voltage within a small range is taken as logic 0, and any voltage within another range as logic 1. The region between them is crossed only while the signal is changing.

:::fig Voltage ranges for logic 0 and logic 1 (values of a 5 V TTL circuit)
type: draw
size: 460 118
poly 85 17.6 155 17.6 155 35.6 85 35.6 thin fill=blue
text 120 23.9 "logic 0" center bold size=7.4
poly 85 59.6 155 59.6 155 92.6 85 92.6 thin fill=pink
text 120 73.4 "logic 1" center bold size=7.4
poly 85 35.6 155 35.6 155 59.6 85 59.6 thin fill=white
text 120 45.2 "transition region" center size=6.6
arrow 85 17.6 85 103.6 thin
line 82 17.6 85 17.6 thin
text 79 15 "0 V" right size=7
line 82 35.6 85 35.6 thin
text 79 33 "0.8 V" right size=7
line 82 59.6 85 59.6 thin
text 79 57 "2.0 V" right size=7
line 82 92.6 85 92.6 thin
text 79 90 "5 V" right size=7
text 85 106 "volts" center italic size=7
pline 215.0 21.6 250.0 23.6 258.0 85.6 300.0 87.6 306.0 83.6 330.0 86.6 338.0 22.6 380.0 20.6 388.0 85.6 430.0 87.6 navy thick
line 205 35.6 440 35.6 hidden
line 205 59.6 440 59.6 hidden
text 232 7 "0" center bold size=8
text 294 7 "1" center bold size=8
text 359 7 "0" center bold size=8
text 410 7 "1" center bold size=8
text 320 101 "a signal that changes with time" center italic size=7
:::

Because a whole **range** of voltages means the same bit, small noise added to the signal does not change the information. This is the main reason why digital systems are more reliable than analog ones.

:::fig Symbols of the three basic gates
type: draw
size: 460 49.6
poly 60 23.6 74 23.6 75.7 23.8 77.4 24.2 79 24.9 80.4 25.9 81.7 27.2 82.7 28.6 83.4 30.2 83.8 31.9 84 33.6 83.8 35.3 83.4 37 82.7 38.6 81.7 40 80.4 41.3 79 42.3 77.4 43 75.7 43.4 74 43.6 60 43.6 fill=blue
line 44 38.6 60 38.6 navy
text 41 36 "x" right bold size=7.4
line 44 28.6 60 28.6 navy
text 41 26 "y" right bold size=7.4
line 84 33.6 100 33.6 navy
text 103 31 "z = x·y" left bold size=7.4
poly 210 43.6 212.4 43.5 214.8 43.4 217.2 43 219.6 42.4 222 41.6 224.4 40.5 226.8 39.2 229.2 37.6 231.6 35.8 234 33.6 234 33.6 231.6 31.4 229.2 29.6 226.8 28 224.4 26.7 222 25.6 219.6 24.8 217.2 24.2 214.8 23.8 212.4 23.7 210 23.6 212.2 26.1 213.8 28.6 214.7 31.1 215 33.6 214.7 36.1 213.8 38.6 212.2 41.1 fill=blue
line 210 38.6 213.8 38.6 navy
line 210 28.6 213.8 28.6 navy
line 194 38.6 210 38.6 navy
text 191 36 "x" right bold size=7.4
line 194 28.6 210 28.6 navy
text 191 26 "y" right bold size=7.4
line 234 33.6 250 33.6 navy
text 253 31 "z = x + y" left bold size=7.4
poly 360 23.6 384 33.6 360 43.6 fill=blue
circle 386.3 33.6 2.3 thin fill=white
line 344 33.6 360 33.6 navy
text 341 31 "x" right bold size=7.4
line 388.6 33.6 404.6 33.6 navy
text 407.6 31 "z = x′" left bold size=7.4
text 74 7 "AND" center bold size=7.4
text 224 7 "OR" center bold size=7.4
text 374 7 "NOT (inverter)" center bold size=7.4
:::

The response of a gate to signals that change with time is shown by a **timing diagram**. Time runs from left to right, and the vertical axis shows the signal at 0 or 1.

:::fig Timing diagram of the gates
type: draw
size: 460 119
line 120 7 120 113 cons
line 155 7 155 113 cons
line 190 7 190 113 cons
line 225 7 225 113 cons
line 260 7 260 113 cons
line 295 7 295 113 cons
line 330 7 330 113 cons
line 365 7 365 113 cons
line 400 7 400 113 cons
pline 120.0 98 155.0 98 155.0 110 190.0 110 190.0 110 225.0 110 225.0 98 260.0 98 260.0 110 295.0 110 295.0 110 330.0 110 330.0 98 365.0 98 365.0 98 400.0 98 navy
text 114 101.4 "x" right bold size=7.4
pline 120.0 76 155.0 76 155.0 76 190.0 76 190.0 88 225.0 88 225.0 88 260.0 88 260.0 76 295.0 76 295.0 88 330.0 88 330.0 88 365.0 88 365.0 76 400.0 76 navy
text 114 79.4 "y" right bold size=7.4
pline 120.0 54 155.0 54 155.0 54 190.0 54 190.0 66 225.0 66 225.0 54 260.0 54 260.0 54 295.0 54 295.0 66 330.0 66 330.0 54 365.0 54 365.0 54 400.0 54 red
text 114 57.4 "x·y" right bold size=7.4
pline 120.0 32 155.0 32 155.0 44 190.0 44 190.0 44 225.0 44 225.0 44 260.0 44 260.0 44 295.0 44 295.0 44 330.0 44 330.0 44 365.0 44 365.0 32 400.0 32 red
text 114 35.4 "x + y" right bold size=7.4
pline 120.0 22 155.0 22 155.0 10 190.0 10 190.0 10 225.0 10 225.0 22 260.0 22 260.0 10 295.0 10 295.0 10 330.0 10 330.0 22 365.0 22 365.0 22 400.0 22 red
text 114 13.4 "x′" right bold size=7.4
:::

AND and OR gates may have more than two inputs. The three-input AND gate gives F = ABC, which is 1 only when all inputs are 1. The four-input OR gate gives G = A + B + C + D, which is 0 only when all inputs are 0.

# 1.2 Basic Theorems and Properties of Boolean Algebra

**Boolean algebra** is the algebra of binary variables. It was introduced by George Boole in 1854, and Claude Shannon showed in 1938 that it describes switching circuits.

## 1.2.1 Postulates (Huntington)

For a set of elements B with the operators + and ·:

1. **Closure:** the result of + and of · is again an element of B.
2. **Identity elements:** x + 0 = x and x · 1 = x.
3. **Commutative laws:** x + y = y + x and x · y = y · x.
4. **Distributive laws:** x · (y + z) = xy + xz and x + yz = (x + y)(x + z).
5. **Complement:** for every x there is an x′ such that x + x′ = 1 and x · x′ = 0.
6. There are at least two different elements in B (here 0 and 1).

The law x + yz = (x + y)(x + z) is true in Boolean algebra but not in ordinary algebra. Boolean algebra has no subtraction and no division.

## 1.2.2 Duality

**Duality principle:** every algebraic expression that can be deduced from the postulates stays valid if the **operators (+ and ·) are interchanged and the identity elements (0 and 1) are interchanged**. So the theorems come in pairs, and only one of each pair needs to be proved.

## 1.2.3 Table of postulates and theorems

| Name | (a) | (b) the dual |
|---|---|---|
| Postulate 2, identity | x + 0 = x | x · 1 = x |
| Postulate 5, complement | x + x′ = 1 | x · x′ = 0 |
| Theorem 1, idempotence | x + x = x | x · x = x |
| Theorem 2, null element | x + 1 = 1 | x · 0 = 0 |
| Theorem 3, involution | (x′)′ = x | |
| Postulate 3, commutative | x + y = y + x | xy = yx |
| Theorem 4, associative | x + (y + z) = (x + y) + z | x(yz) = (xy)z |
| Postulate 4, distributive | x(y + z) = xy + xz | x + yz = (x + y)(x + z) |
| Theorem 5, DeMorgan | (x + y)′ = x′y′ | (xy)′ = x′ + y′ |
| Theorem 6, absorption | x + xy = x | x(x + y) = x |

## 1.2.4 Proofs

**Theorem 1(a): x + x = x**

| Step | Reason |
|---|---|
| x + x = (x + x) · 1 | postulate 2(b) |
| = (x + x)(x + x′) | 5(a) |
| = x + xx′ | 4(b) |
| = x + 0 | 5(b) |
| = x | 2(a) |

**Theorem 1(b): x · x = x.** This is the dual: x · x = xx + 0 = xx + xx′ = x(x + x′) = x · 1 = x.

**Theorem 2(a): x + 1 = 1.** x + 1 = 1 · (x + 1) = (x + x′)(x + 1) = x + x′ · 1 = x + x′ = 1. By duality **x · 0 = 0**.

**Theorem 6(a): x + xy = x.** x + xy = x · 1 + xy = x(1 + y) = x · 1 = x. By duality **x(x + y) = x**.

**Two useful results:**

- **x + x′y = x + y**, because x + x′y = (x + x′)(x + y) = 1 · (x + y).
- **Consensus theorem: xy + x′z + yz = xy + x′z**, because yz = yz(x + x′) = xyz + x′yz, and these two terms are absorbed by xy and x′z.

**DeMorgan's theorem by truth table:**

| x | y | x + y | (x + y)′ | x′ | y′ | x′y′ | (xy)′ | x′ + y′ |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

The columns (x + y)′ and x′y′ are the same, and so are (xy)′ and x′ + y′. The theorem holds for any number of variables:

- (A + B + C + D)′ = A′B′C′D′
- (ABCD)′ = A′ + B′ + C′ + D′

**Operator precedence:** (1) parentheses, (2) NOT, (3) AND, (4) OR.

# 1.3 Boolean Functions

A **Boolean function** is an algebraic expression of binary variables, the constants 0 and 1 and the logic operators. For given values of the variables the function is either 1 or 0. It can be shown in three ways: by an **algebraic expression**, by a **truth table**, and by a **logic diagram** of gates.

A function has only **one truth table**, but it can have **many algebraic expressions** and so many circuits. The aim of simplification is to find the cheapest one.

Take F_{1} = A + BC′ and F_{2} = A′BC + AB′C + ABC′ + ABC.

| A | B | C | F_{1} | F_{2} |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

F_{2} is 1 when two or more of the inputs are 1, so it is called the **majority function**. It can be simplified. By x + x = x, the term ABC may be used three times:

F_{2} = (A′BC + ABC) + (AB′C + ABC) + (ABC′ + ABC) = BC(A′ + A) + AC(B′ + B) + AB(C′ + C) = **AB + BC + AC**

:::fig Logic diagram of the simplified majority function
type: draw
size: 460 101
poly 130 75 144 75 145.7 75.2 147.4 75.6 149 76.3 150.4 77.3 151.7 78.6 152.7 80 153.4 81.6 153.8 83.3 154 85 153.8 86.7 153.4 88.4 152.7 90 151.7 91.4 150.4 92.7 149 93.7 147.4 94.4 145.7 94.8 144 95 130 95 fill=blue
line 108 90 130 90 navy
text 105 87.4 "A" right bold size=7.4
line 108 80 130 80 navy
text 105 77.4 "B" right bold size=7.4
line 154 85 176 85 navy
poly 130 41 144 41 145.7 41.2 147.4 41.6 149 42.3 150.4 43.3 151.7 44.6 152.7 46 153.4 47.6 153.8 49.3 154 51 153.8 52.7 153.4 54.4 152.7 56 151.7 57.4 150.4 58.7 149 59.7 147.4 60.4 145.7 60.8 144 61 130 61 fill=blue
line 108 56 130 56 navy
text 105 53.4 "B" right bold size=7.4
line 108 46 130 46 navy
text 105 43.4 "C" right bold size=7.4
line 154 51 176 51 navy
poly 130 7 144 7 145.7 7.2 147.4 7.6 149 8.3 150.4 9.3 151.7 10.6 152.7 12 153.4 13.6 153.8 15.3 154 17 153.8 18.7 153.4 20.4 152.7 22 151.7 23.4 150.4 24.7 149 25.7 147.4 26.4 145.7 26.8 144 27 130 27 fill=blue
line 108 22 130 22 navy
text 105 19.4 "A" right bold size=7.4
line 108 12 130 12 navy
text 105 9.4 "C" right bold size=7.4
line 154 17 176 17 navy
poly 230 64 232.8 63.9 235.6 63.7 238.4 63.2 241.2 62.4 244 61.4 246.8 60 249.6 58.3 252.4 56.2 255.2 53.8 258 51 258 51 255.2 48.2 252.4 45.8 249.6 43.7 246.8 42 244 40.6 241.2 39.6 238.4 38.8 235.6 38.3 232.8 38.1 230 38 232.2 41.2 233.8 44.5 234.7 47.8 235 51 234.7 54.2 233.8 57.5 232.2 60.8 fill=blue
line 230 60.4 232.4 60.4 navy
line 230 51 235 51 navy
line 230 41.6 232.4 41.6 navy
pline 170.0 85 200.0 85 200.0 60.4 230.0 60.4 navy
pline 170.0 51 230.0 51 navy
pline 170.0 17 200.0 17 200.0 41.6 230.0 41.6 navy
text 182 88.4 "AB" center size=7
text 182 54.4 "BC" center size=7
text 182 20.4 "AC" center size=7
line 258 51 280 51 navy
text 284 48.4 "F2 = AB + BC + AC" left bold size=7.6
:::

The first form of F_{2} has 4 terms and 12 literals. The second has 3 terms and 6 literals. A **literal** is a single variable within a term, complemented or not. Each term needs a gate and each literal a gate input, so fewer terms and fewer literals make a cheaper circuit.

:::note Example 1 (algebraic simplification)
Simplify the following to the fewest literals.
(a) x(x′ + y) = xx′ + xy = 0 + xy = **xy**
(b) (x + y)(x + y′) = x + yy′ = x + 0 = **x**
(c) xyz + x′y + xyz′ = xy(z + z′) + x′y = xy + x′y = y(x + x′) = **y**
(d) (A + B)(A′ + C)(B + C) = **(A + B)(A′ + C)**, the dual of the consensus theorem
(e) A′C′ + A′B + AB′C + BC = A′C′ + A′B + AB′C + BC(A + A′) = A′C′ + A′B(1 + C) + AC(B′ + B) = **A′C′ + A′B + AC**
:::

## 1.3.1 Complement of a function

The complement F′ is 1 where F is 0. It is found by **DeMorgan's theorem**, or more quickly: **take the dual of the function and complement each literal**.

:::note Example 2 (complement)
Find the complement of F = A(B′C′ + BC).
**By DeMorgan:** F′ = [A(B′C′ + BC)]′ = A′ + (B′C′ + BC)′ = A′ + (B′C′)′(BC)′ = **A′ + (B + C)(B′ + C′)**
**By the dual:** the dual of F is A + (B′ + C′)(B + C). Complement each literal: A′ + (B + C)(B′ + C′). The result is the same.
:::

## 1.3.2 Minterms and maxterms

These are needed for the map method.

- A **minterm** is an AND term with **all n variables**. A variable is primed if its bit is 0 and unprimed if it is 1. Minterm m_{j} is 1 for only one row of the truth table, row j.
- A **maxterm** is an OR term with all n variables. A variable is unprimed if its bit is 0 and primed if it is 1. M_{j} = m_{j}′.

| Row | A B C | Minterm | Maxterm |
|---|---|---|---|
| 0 | 0 0 0 | m_{0} = A′B′C′ | M_{0} = A + B + C |
| 1 | 0 0 1 | m_{1} = A′B′C | M_{1} = A + B + C′ |
| 2 | 0 1 0 | m_{2} = A′BC′ | M_{2} = A + B′ + C |
| 3 | 0 1 1 | m_{3} = A′BC | M_{3} = A + B′ + C′ |
| 4 | 1 0 0 | m_{4} = AB′C′ | M_{4} = A′ + B + C |
| 5 | 1 0 1 | m_{5} = AB′C | M_{5} = A′ + B + C′ |
| 6 | 1 1 0 | m_{6} = ABC′ | M_{6} = A′ + B′ + C |
| 7 | 1 1 1 | m_{7} = ABC | M_{7} = A′ + B′ + C′ |

A function is the **sum (OR) of the minterms where it is 1**, or the **product (AND) of the maxterms where it is 0**. For the majority function: F_{2} = Σm(3, 5, 6, 7) = ΠM(0, 1, 2, 4). These two are the **canonical forms**.

:::note Example 3 (canonical forms)
Express F = xy + x′z in both canonical forms.
xy = xy(z + z′) = xyz + xyz′, which are m_{7} and m_{6}. x′z = x′z(y + y′) = x′yz + x′y′z, which are m_{3} and m_{1}.
So **F(x, y, z) = Σm(1, 3, 6, 7)**. The numbers that are missing give **F = ΠM(0, 2, 4, 5)** = (x + y + z)(x + y′ + z)(x′ + y + z)(x′ + y + z′).
:::

# 1.4 Digital Logic Gates

There are 16 possible functions of two variables. Two of them are constants (0 and 1), four are the complement and transfer of x and of y, and ten are functions with an operator. Eight are used as standard gates.

:::fig Graphic symbols of the eight standard gates
type: draw
size: 460 120.6
poly 42 94.6 56 94.6 57.7 94.8 59.4 95.2 61 95.9 62.4 96.9 63.7 98.2 64.7 99.6 65.4 101.2 65.8 102.9 66 104.6 65.8 106.3 65.4 108 64.7 109.6 63.7 111 62.4 112.3 61 113.3 59.4 114 57.7 114.4 56 114.6 42 114.6 fill=blue
line 28 109.6 42 109.6 navy
text 25 107 "x" right bold size=7.4
line 28 99.6 42 99.6 navy
text 25 97 "y" right bold size=7.4
line 66 104.6 80 104.6 navy
text 83 102 "F" left bold size=7.4
text 54 83 "AND" center bold size=7.4
text 54 73 "F = xy" center size=7
poly 154 114.6 156.4 114.5 158.8 114.4 161.2 114 163.6 113.4 166 112.6 168.4 111.5 170.8 110.2 173.2 108.6 175.6 106.8 178 104.6 178 104.6 175.6 102.4 173.2 100.6 170.8 99 168.4 97.7 166 96.6 163.6 95.8 161.2 95.2 158.8 94.8 156.4 94.7 154 94.6 156.2 97.1 157.8 99.6 158.7 102.1 159 104.6 158.7 107.1 157.8 109.6 156.2 112.1 fill=blue
line 154 109.6 157.8 109.6 navy
line 154 99.6 157.8 99.6 navy
line 140 109.6 154 109.6 navy
text 137 107 "x" right bold size=7.4
line 140 99.6 154 99.6 navy
text 137 97 "y" right bold size=7.4
line 178 104.6 192 104.6 navy
text 195 102 "F" left bold size=7.4
text 166 83 "OR" center bold size=7.4
text 166 73 "F = x + y" center size=7
poly 266 94.6 290 104.6 266 114.6 fill=blue
circle 292.3 104.6 2.3 thin fill=white
line 252 104.6 266 104.6 navy
text 249 102 "x" right bold size=7.4
line 294.6 104.6 308.6 104.6 navy
text 311.6 102 "F" left bold size=7.4
text 278 83 "Inverter" center bold size=7.4
text 278 73 "F = x′" center size=7
poly 378 94.6 402 104.6 378 114.6 fill=blue
line 364 104.6 378 104.6 navy
text 361 102 "x" right bold size=7.4
line 402 104.6 416 104.6 navy
text 419 102 "F" left bold size=7.4
text 390 83 "Buffer" center bold size=7.4
text 390 73 "F = x" center size=7
poly 42 28.6 56 28.6 57.7 28.8 59.4 29.2 61 29.9 62.4 30.9 63.7 32.2 64.7 33.6 65.4 35.2 65.8 36.9 66 38.6 65.8 40.3 65.4 42 64.7 43.6 63.7 45 62.4 46.3 61 47.3 59.4 48 57.7 48.4 56 48.6 42 48.6 fill=blue
circle 68.3 38.6 2.3 thin fill=white
line 28 43.6 42 43.6 navy
text 25 41 "x" right bold size=7.4
line 28 33.6 42 33.6 navy
text 25 31 "y" right bold size=7.4
line 70.6 38.6 84.6 38.6 navy
text 87.6 36 "F" left bold size=7.4
text 54 17 "NAND" center bold size=7.4
text 54 7 "F = (xy)′" center size=7
poly 154 48.6 156.4 48.5 158.8 48.4 161.2 48 163.6 47.4 166 46.6 168.4 45.5 170.8 44.2 173.2 42.6 175.6 40.8 178 38.6 178 38.6 175.6 36.4 173.2 34.6 170.8 33 168.4 31.7 166 30.6 163.6 29.8 161.2 29.2 158.8 28.8 156.4 28.7 154 28.6 156.2 31.1 157.8 33.6 158.7 36.1 159 38.6 158.7 41.1 157.8 43.6 156.2 46.1 fill=blue
line 154 43.6 157.8 43.6 navy
line 154 33.6 157.8 33.6 navy
circle 180.3 38.6 2.3 thin fill=white
line 140 43.6 154 43.6 navy
text 137 41 "x" right bold size=7.4
line 140 33.6 154 33.6 navy
text 137 31 "y" right bold size=7.4
line 182.6 38.6 196.6 38.6 navy
text 199.6 36 "F" left bold size=7.4
text 166 17 "NOR" center bold size=7.4
text 166 7 "F = (x + y)′" center size=7
poly 266 48.6 268.4 48.5 270.8 48.4 273.2 48 275.6 47.4 278 46.6 280.4 45.5 282.8 44.2 285.2 42.6 287.6 40.8 290 38.6 290 38.6 287.6 36.4 285.2 34.6 282.8 33 280.4 31.7 278 30.6 275.6 29.8 273.2 29.2 270.8 28.8 268.4 28.7 266 28.6 268.2 31.1 269.8 33.6 270.7 36.1 271 38.6 270.7 41.1 269.8 43.6 268.2 46.1 fill=blue
pline 262.0 28.6 264.2 31.1 265.8 33.6 266.7 36.1 267.0 38.6 266.7 41.1 265.8 43.6 264.2 46.1 262.0 48.6 thick
line 262 43.6 265.8 43.6 navy
line 262 33.6 265.8 33.6 navy
line 252 43.6 262 43.6 navy
text 249 41 "x" right bold size=7.4
line 252 33.6 262 33.6 navy
text 249 31 "y" right bold size=7.4
line 290 38.6 304 38.6 navy
text 307 36 "F" left bold size=7.4
text 278 17 "Exclusive-OR" center bold size=7.4
text 278 7 "F = xy′ + x′y" center size=7
poly 378 48.6 380.4 48.5 382.8 48.4 385.2 48 387.6 47.4 390 46.6 392.4 45.5 394.8 44.2 397.2 42.6 399.6 40.8 402 38.6 402 38.6 399.6 36.4 397.2 34.6 394.8 33 392.4 31.7 390 30.6 387.6 29.8 385.2 29.2 382.8 28.8 380.4 28.7 378 28.6 380.2 31.1 381.8 33.6 382.7 36.1 383 38.6 382.7 41.1 381.8 43.6 380.2 46.1 fill=blue
pline 374.0 28.6 376.2 31.1 377.8 33.6 378.7 36.1 379.0 38.6 378.7 41.1 377.8 43.6 376.2 46.1 374.0 48.6 thick
line 374 43.6 377.8 43.6 navy
line 374 33.6 377.8 33.6 navy
circle 404.3 38.6 2.3 thin fill=white
line 364 43.6 374 43.6 navy
text 361 41 "x" right bold size=7.4
line 364 33.6 374 33.6 navy
text 361 31 "y" right bold size=7.4
line 406.6 38.6 420.6 38.6 navy
text 423.6 36 "F" left bold size=7.4
text 390 17 "Exclusive-NOR" center bold size=7.4
text 390 7 "F = xy + x′y′" center size=7
:::

| x | y | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- **Inverter:** the small circle (bubble) at the output shows the complement. A triangle without the bubble is a **buffer**. It does not change the logic; it gives more output power.
- **NAND** is the complement of AND, and **NOR** the complement of OR. They are the most used gates because they are easily made with transistors.
- **Exclusive-OR (XOR)** is 1 when the inputs are **different**: x ⊕ y = x′y + xy′.
- **Exclusive-NOR (XNOR)** or **equivalence** is 1 when the inputs are **equal**: (x ⊕ y)′ = xy + x′y′.

**Which functions become gates?** It depends on (1) how easily and cheaply the gate can be made, (2) whether it can be extended to more than two inputs, (3) whether the operation is commutative and associative, and (4) whether the gate can implement Boolean functions alone or with other gates.

## 1.4.1 Extension to multiple inputs

A gate can be extended to more inputs if its operation is **commutative and associative**. AND and OR are both, so they extend easily.

**NAND and NOR are commutative but not associative:**

- [(x + y)′ + z]′ = (x + y)z′ = xz′ + yz′
- [x + (y + z)′]′ = x′(y + z) = x′y + x′z

The results differ. So a multiple-input NOR gate is **defined** as a complemented OR gate, and a multiple-input NAND as a complemented AND gate:

- three-input NOR: (x + y + z)′
- three-input NAND: (xyz)′

**XOR and XNOR** are commutative and associative. With more than two inputs XOR is an **odd function**: it is 1 when an **odd number of inputs are 1**. For three inputs x ⊕ y ⊕ z = Σm(1, 2, 4, 7).

## 1.4.2 Positive and negative logic

A gate works with two voltages, H (high) and L (low). The choice of which one means 1 is ours:

- **Positive logic:** H = 1 and L = 0.
- **Negative logic:** L = 1 and H = 0.

| x (volts) | y (volts) | z (volts) | Positive logic x y z | Negative logic x y z |
|---|---|---|---|---|
| L | L | L | 0 0 0 | 1 1 1 |
| L | H | L | 0 1 0 | 1 0 1 |
| H | L | L | 1 0 0 | 0 1 1 |
| H | H | H | 1 1 1 | 0 0 0 |

The same circuit is an **AND gate in positive logic** and an **OR gate in negative logic**. Changing from one to the other changes 1s to 0s at all terminals, which gives the **dual** of the function.

# 1.5 Integrated Circuits

An **integrated circuit (IC)** is a small silicon crystal, called a **chip**, that holds all the electronic parts of the digital gates. The gates are connected inside the chip. The chip is placed in a ceramic or plastic container, and thin wires join it to the external **pins**. The number of pins may be 14 on a small package and several thousand on a large one. A number printed on the package identifies the circuit.

## 1.5.1 Levels of integration

The number of gates in one chip gives its level of integration:

| Level | Gates in one chip | Examples |
|---|---|---|
| **SSI** (small-scale) | Fewer than about 10 independent gates | Chips with four NAND gates or six inverters |
| **MSI** (medium-scale) | About 10 to 1000 | Decoders, adders, multiplexers, registers, counters |
| **LSI** (large-scale) | Thousands | Small processors, memory chips, programmable logic devices |
| **VLSI** (very large-scale) | Millions and more | Large memories, modern processors |

In an SSI chip the inputs and outputs of the gates go directly to the pins, so the number of gates is limited by the number of pins. VLSI made computers small and cheap.

## 1.5.2 Digital logic families

Chips are also classified by the circuit technology from which they are made. This is the **logic family**. Each family has a **basic circuit**, which is a NAND, a NOR or an inverter, and more complex functions are built from it.

| Family | Full name | Main property |
|---|---|---|
| **TTL** | Transistor-transistor logic | In use for a long time and regarded as the standard |
| **ECL** | Emitter-coupled logic | Very high speed, but high power |
| **MOS** | Metal-oxide semiconductor | High density: many parts in a small area |
| **CMOS** | Complementary metal-oxide semiconductor | Very low power; **the dominant family today** |

CMOS needs little power because, in a steady state, no direct path is open from the supply to ground. That is why it is used for processors, memories and all battery devices.

## 1.5.3 Characteristics of a logic family

1. **Fan-out:** the number of standard loads that the output of a gate can drive without harm to its normal operation. A standard load is the current needed by one input of another gate of the same family.
2. **Fan-in:** the number of inputs of a gate.
3. **Power dissipation:** the power that the gate takes from the supply. It becomes heat.
4. **Propagation delay:** the average time a signal change needs to pass from the input to the output. The operating speed is inversely proportional to it.
5. **Noise margin:** the maximum external noise voltage that can be added to an input signal without an undesirable change in the output.

:::fig Propagation delay of an inverter
type: draw
size: 450 92
poly 28 36 44 44 28 52 fill=blue
circle 46.3 44 2.3 thin fill=white
line 14 44 28 44 navy
line 48.6 44 62 44 navy
text 12 49.4 "in" center size=7
text 62 49.4 "out" center size=7
text 112 69.4 "Input" right bold size=7
text 112 25.4 "Output" right bold size=7
pline 118.0 62.0 160.0 62.0 172.0 82.0 300.0 82.0 312.0 62.0 420.0 62.0 navy
pline 118.0 38.0 192.0 38.0 204.0 18.0 326.0 18.0 338.0 38.0 420.0 38.0 navy
line 166 75 166 6 dash
line 198 31 198 6 dash
line 306 75 306 6 dash
line 332 31 332 6 dash
arrow 166 9 198 9 navy
arrow 198 9 166 9 navy
arrow 306 9 332 9 navy
arrow 332 9 306 9 navy
text 203 6.4 "t_{PHL}" left bold size=7.4
text 337 6.4 "t_{PLH}" left bold size=7.4
text 420 69.4 "50% of the change" right size=6.6
:::

The delay may be different for a change from high to low (t_{PHL}) and from low to high (t_{PLH}). The propagation delay of the gate is the average, t_{pd} = (t_{PHL} + t_{PLH})/2.

:::fig Noise margin: the output levels are safer than the input levels need to be
type: draw
size: 450 136
poly 110 14 180 14 180 124 110 124 thin fill=white
poly 110 14 180 14 180 22.8 110 22.8 thin fill=green
text 145 15.8 "logic 0" center bold size=7
poly 110 66.8 180 66.8 180 124 110 124 thin fill=blue
text 145 92.8 "logic 1" center bold size=7
poly 270 14 340 14 340 124 270 124 thin fill=white
poly 270 14 340 14 340 31.6 270 31.6 thin fill=green
text 305 20.2 "taken as 0" center bold size=7
poly 270 58 340 58 340 124 270 124 thin fill=blue
text 305 88.4 "taken as 1" center bold size=7
text 145 130.4 "Output of gate 1" center bold size=7.4
text 305 130.4 "Input of gate 2" center bold size=7.4
arrow 182 106 268 106 navy
text 106 64.2 "V_{OH} = 2.4 V" right size=7
text 106 20.2 "V_{OL} = 0.4 V" right size=7
text 344 55.4 "V_{IH} = 2.0 V" left size=7
text 344 29 "V_{IL} = 0.8 V" left size=7
line 180 66.8 270 66.8 dash
line 180 58 270 58 dash
text 225 59.8 "noise margin 0.4 V" center size=6.6
line 180 22.8 270 22.8 dash
line 180 31.6 270 31.6 dash
text 225 24.6 "noise margin 0.4 V" center size=6.6
:::

The output of a gate is always better than the next input needs. For a TTL gate the output is at least V_{OH} = 2.4 V for a 1 and at most V_{OL} = 0.4 V for a 0. An input accepts everything above V_{IH} = 2.0 V as a 1 and everything below V_{IL} = 0.8 V as a 0.

- **High-state noise margin** = V_{OH} − V_{IH} = 2.4 − 2.0 = **0.4 V**
- **Low-state noise margin** = V_{IL} − V_{OL} = 0.8 − 0.4 = **0.4 V**

:::note Example 4 (fan-out and power)
A gate can supply 400 µA when its output is high and can accept 16 mA when its output is low. One input of the family takes 40 µA in the high state and gives 1.6 mA in the low state. (a) Find the fan-out. (b) The chip has four gates, works at 5 V and takes an average supply current of 8 mA. Find the power per gate.
(a) High state: 400 µA/40 µA = 10. Low state: 16 mA/1.6 mA = 10. The fan-out is the smaller value, here **10**.
(b) Power of the chip = 5 V × 8 mA = 40 mW. Power per gate = 40/4 = **10 mW**.
:::

:::note Example 5 (delay of a circuit)
Each gate of a circuit has t_{PHL} = 8 ns and t_{PLH} = 12 ns. The longest path from an input to the output goes through five gates. Find the total delay and the highest rate at which the inputs may change.
t_{pd} = (8 + 12)/2 = 10 ns. Total delay = 5 × 10 = **50 ns**. So the inputs may change at most every 50 ns, that is **20 million times in a second**.
:::

## 1.5.4 Computer-aided design of VLSI circuits

A circuit with millions of gates cannot be drawn by hand. **Computer-aided design (CAD)** tools help to enter, simulate, build and test it.

- **Design entry:** by a schematic (drawing of gates) or by a **hardware description language (HDL)** such as Verilog or VHDL.
- **Simulation:** the behaviour is checked before the hardware is made.
- **Synthesis:** the description is changed automatically into a circuit of gates.
- **Physical realization:** a full-custom chip, an **ASIC** (application-specific integrated circuit), or a programmable chip such as an **FPGA** (field-programmable gate array), which the user can program.

# 1.6 Gate-Level Minimization: The Map Method

**Gate-level minimization** is the task of finding the best gate circuit for a given Boolean function. Algebraic simplification has no fixed rules to tell the next step, so it is hard to know when the answer is the simplest. The **map method** gives a simple, straightforward procedure. The map is called the **Karnaugh map** or **K-map**.

A K-map is a diagram of **squares, one for each minterm**. Neighbouring squares differ in **only one variable**. That is why the rows and columns are numbered in the order **00, 01, 11, 10** (Gray code) and not in the binary order.

If two neighbouring squares are both 1, their minterms combine and the variable that changes drops out. For example m_{5} + m_{7} = xy′z + xyz = xz(y′ + y) = xz.

## 1.6.1 Two-variable and three-variable maps

:::fig Two-variable and three-variable maps with their minterms
type: draw
size: 460 97
poly 60 47.6 96 47.6 96 73.6 60 73.6 thin fill=white
poly 96 47.6 132 47.6 132 73.6 96 73.6 thin fill=white
poly 60 21.6 96 21.6 96 47.6 60 47.6 thin fill=white
poly 96 21.6 132 21.6 132 47.6 96 47.6 thin fill=white
text 78 76 "0" center size=6.6
text 114 76 "1" center size=6.6
text 56 58 "0" right size=6.6
text 56 32 "1" right size=6.6
line 60 73.6 45 88.6 thin
text 56 85 "y" left italic size=7.2
text 47 74 "x" right italic size=7.2
text 78 58 "x′y′" center size=7.4
text 93 66 "0" right size=5
text 114 58 "x′y" center size=7.4
text 129 66 "1" right size=5
text 78 32 "xy′" center size=7.4
text 93 40 "2" right size=5
text 114 32 "xy" center size=7.4
text 129 40 "3" right size=5
poly 240 47.6 280 47.6 280 73.6 240 73.6 thin fill=white
poly 280 47.6 320 47.6 320 73.6 280 73.6 thin fill=white
poly 320 47.6 360 47.6 360 73.6 320 73.6 thin fill=white
poly 360 47.6 400 47.6 400 73.6 360 73.6 thin fill=white
poly 240 21.6 280 21.6 280 47.6 240 47.6 thin fill=white
poly 280 21.6 320 21.6 320 47.6 280 47.6 thin fill=white
poly 320 21.6 360 21.6 360 47.6 320 47.6 thin fill=white
poly 360 21.6 400 21.6 400 47.6 360 47.6 thin fill=white
text 260 76 "00" center size=6.6
text 300 76 "01" center size=6.6
text 340 76 "11" center size=6.6
text 380 76 "10" center size=6.6
text 236 58 "0" right size=6.6
text 236 32 "1" right size=6.6
line 240 73.6 225 88.6 thin
text 236 85 "yz" left italic size=7.2
text 227 74 "x" right italic size=7.2
text 259 57 "x′y′z′" center size=7.2
text 277 66 "0" right size=5
text 299 57 "x′y′z" center size=7.2
text 317 66 "1" right size=5
text 379 57 "x′yz′" center size=7.2
text 397 66 "2" right size=5
text 339 57 "x′yz" center size=7.2
text 357 66 "3" right size=5
text 259 31 "xy′z′" center size=7.2
text 277 40 "4" right size=5
text 299 31 "xy′z" center size=7.2
text 317 40 "5" right size=5
text 379 31 "xyz′" center size=7.2
text 397 40 "6" right size=5
text 339 31 "xyz" center size=7.2
text 357 40 "7" right size=5
text 96 7 "two variables" center bold size=7.2
text 320 7 "three variables" center bold size=7.2
:::

In a three-variable map the **left and right edges are neighbours**: m_{0} and m_{2} differ only in y, and so do m_{4} and m_{6}. Think of the map as rolled into a cylinder.

| Squares combined | Literals in the term (3 variables) |
|---|---|
| 1 | 3 |
| 2 | 2 |
| 4 | 1 |
| 8 | 0 (the function is 1) |

**Rules for grouping:**

1. A group must have 1, 2, 4, 8 or 16 squares (a power of 2) in a rectangle.
2. Make each group **as large as possible**.
3. Use **as few groups as possible**, but every 1 must be covered.
4. A 1 may be used in **more than one group**.
5. Groups may wrap round the edges, and the four corners form a group.

:::note Example 6 (three-variable maps)
Simplify (a) F(x, y, z) = Σm(0, 1, 3, 4, 5) and (b) F(x, y, z) = Σm(1, 2, 3, 5, 7).
(a) The four squares 0, 1, 4, 5 have y = 0 and give y′. Square 3 combines with 1 (x = 0, z = 1) and gives x′z. **F = y′ + x′z**.
(b) The four squares 1, 3, 5, 7 give z. Square 2 combines with 3 and gives x′y. **F = z + x′y**.
:::

:::fig Maps of Example 6
type: draw
size: 460 87
poly 60 41.6 90 41.6 90 63.6 60 63.6 thin fill=white
text 83.4 52.4 "0" right size=4.4
text 71 49 "1" center bold size=8
poly 90 41.6 120 41.6 120 63.6 90 63.6 thin fill=white
text 113.4 52.4 "1" right size=4.4
text 101 49 "1" center bold size=8
poly 120 41.6 150 41.6 150 63.6 120 63.6 thin fill=white
text 143.4 52.4 "3" right size=4.4
text 131 49 "1" center bold size=8
poly 150 41.6 180 41.6 180 63.6 150 63.6 thin fill=white
text 173.4 52.4 "2" right size=4.4
poly 60 19.6 90 19.6 90 41.6 60 41.6 thin fill=white
text 83.4 30.4 "4" right size=4.4
text 71 27 "1" center bold size=8
poly 90 19.6 120 19.6 120 41.6 90 41.6 thin fill=white
text 113.4 30.4 "5" right size=4.4
text 101 27 "1" center bold size=8
poly 120 19.6 150 19.6 150 41.6 120 41.6 thin fill=white
text 143.4 30.4 "7" right size=4.4
poly 150 19.6 180 19.6 180 41.6 150 41.6 thin fill=white
text 173.4 30.4 "6" right size=4.4
text 75 66 "00" center size=6.6
text 105 66 "01" center size=6.6
text 135 66 "11" center size=6.6
text 165 66 "10" center size=6.6
text 56 50 "0" right size=6.6
text 56 28 "1" right size=6.6
line 60 63.6 45 78.6 thin
text 56 75 "yz" left italic size=7.2
text 47 64 "x" right italic size=7.2
pline 117.5 56.1 117.3 57.4 116.8 58.6 116.0 59.6 115.0 60.4 113.8 60.9 112.5 61.1 67.5 61.1 66.2 60.9 65.0 60.4 64.0 59.6 63.2 58.6 62.7 57.4 62.5 56.1 62.5 27.1 62.7 25.8 63.2 24.6 64.0 23.6 65.0 22.8 66.2 22.3 67.5 22.1 112.5 22.1 113.8 22.3 115.0 22.8 116.0 23.6 116.8 24.6 117.3 25.8 117.5 27.1 117.5 56.1 red
pline 145.0 53.6 144.8 54.9 144.3 56.1 143.5 57.1 142.5 57.9 141.3 58.4 140.0 58.6 100.0 58.6 98.7 58.4 97.5 57.9 96.5 57.1 95.7 56.1 95.2 54.9 95.0 53.6 95.0 51.6 95.2 50.3 95.7 49.1 96.5 48.1 97.5 47.3 98.7 46.8 100.0 46.6 140.0 46.6 141.3 46.8 142.5 47.3 143.5 48.1 144.3 49.1 144.8 50.3 145.0 51.6 145.0 53.6 blue
text 120 7 "(a) F = y′ + x′z" center bold size=7.2
poly 270 41.6 300 41.6 300 63.6 270 63.6 thin fill=white
text 293.4 52.4 "0" right size=4.4
poly 300 41.6 330 41.6 330 63.6 300 63.6 thin fill=white
text 323.4 52.4 "1" right size=4.4
text 311 49 "1" center bold size=8
poly 330 41.6 360 41.6 360 63.6 330 63.6 thin fill=white
text 353.4 52.4 "3" right size=4.4
text 341 49 "1" center bold size=8
poly 360 41.6 390 41.6 390 63.6 360 63.6 thin fill=white
text 383.4 52.4 "2" right size=4.4
text 371 49 "1" center bold size=8
poly 270 19.6 300 19.6 300 41.6 270 41.6 thin fill=white
text 293.4 30.4 "4" right size=4.4
poly 300 19.6 330 19.6 330 41.6 300 41.6 thin fill=white
text 323.4 30.4 "5" right size=4.4
text 311 27 "1" center bold size=8
poly 330 19.6 360 19.6 360 41.6 330 41.6 thin fill=white
text 353.4 30.4 "7" right size=4.4
text 341 27 "1" center bold size=8
poly 360 19.6 390 19.6 390 41.6 360 41.6 thin fill=white
text 383.4 30.4 "6" right size=4.4
text 285 66 "00" center size=6.6
text 315 66 "01" center size=6.6
text 345 66 "11" center size=6.6
text 375 66 "10" center size=6.6
text 266 50 "0" right size=6.6
text 266 28 "1" right size=6.6
line 270 63.6 255 78.6 thin
text 266 75 "yz" left italic size=7.2
text 257 64 "x" right italic size=7.2
pline 357.5 56.1 357.3 57.4 356.8 58.6 356.0 59.6 355.0 60.4 353.8 60.9 352.5 61.1 307.5 61.1 306.2 60.9 305.0 60.4 304.0 59.6 303.2 58.6 302.7 57.4 302.5 56.1 302.5 27.1 302.7 25.8 303.2 24.6 304.0 23.6 305.0 22.8 306.2 22.3 307.5 22.1 352.5 22.1 353.8 22.3 355.0 22.8 356.0 23.6 356.8 24.6 357.3 25.8 357.5 27.1 357.5 56.1 red
pline 385.0 53.6 384.8 54.9 384.3 56.1 383.5 57.1 382.5 57.9 381.3 58.4 380.0 58.6 340.0 58.6 338.7 58.4 337.5 57.9 336.5 57.1 335.7 56.1 335.2 54.9 335.0 53.6 335.0 51.6 335.2 50.3 335.7 49.1 336.5 48.1 337.5 47.3 338.7 46.8 340.0 46.6 380.0 46.6 381.3 46.8 382.5 47.3 383.5 48.1 384.3 49.1 384.8 50.3 385.0 51.6 385.0 53.6 blue
text 330 7 "(b) F = z + x′y" center bold size=7.2
:::

## 1.6.2 Four-variable map

The map of four variables has 16 squares. The rows are for wx and the columns for yz. The minterm number is the row number (as binary) followed by the column number.

:::fig Four-variable map with its minterms
type: draw
size: 460 118.4
poly 130 73 178 73 178 95 130 95 thin fill=white
poly 178 73 226 73 226 95 178 95 thin fill=white
poly 226 73 274 73 274 95 226 95 thin fill=white
poly 274 73 322 73 322 95 274 95 thin fill=white
poly 130 51 178 51 178 73 130 73 thin fill=white
poly 178 51 226 51 226 73 178 73 thin fill=white
poly 226 51 274 51 274 73 226 73 thin fill=white
poly 274 51 322 51 322 73 274 73 thin fill=white
poly 130 29 178 29 178 51 130 51 thin fill=white
poly 178 29 226 29 226 51 178 51 thin fill=white
poly 226 29 274 29 274 51 226 51 thin fill=white
poly 274 29 322 29 322 51 274 51 thin fill=white
poly 130 7 178 7 178 29 130 29 thin fill=white
poly 178 7 226 7 226 29 178 29 thin fill=white
poly 226 7 274 7 274 29 226 29 thin fill=white
poly 274 7 322 7 322 29 274 29 thin fill=white
text 154 97.4 "00" center size=6.6
text 202 97.4 "01" center size=6.6
text 250 97.4 "11" center size=6.6
text 298 97.4 "10" center size=6.6
text 126 81.4 "00" right size=6.6
text 126 59.4 "01" right size=6.6
text 126 37.4 "11" right size=6.6
text 126 15.4 "10" right size=6.6
line 130 95 115 110 thin
text 126 106.4 "yz" left italic size=7.2
text 117 95.4 "wx" right italic size=7.2
text 152 79.4 "w′x′y′z′" center size=6.8
text 176 86.4 "0" right size=4.8
text 200 79.4 "w′x′y′z" center size=6.8
text 224 86.4 "1" right size=4.8
text 296 79.4 "w′x′yz′" center size=6.8
text 320 86.4 "2" right size=4.8
text 248 79.4 "w′x′yz" center size=6.8
text 272 86.4 "3" right size=4.8
text 152 57.4 "w′xy′z′" center size=6.8
text 176 64.4 "4" right size=4.8
text 200 57.4 "w′xy′z" center size=6.8
text 224 64.4 "5" right size=4.8
text 296 57.4 "w′xyz′" center size=6.8
text 320 64.4 "6" right size=4.8
text 248 57.4 "w′xyz" center size=6.8
text 272 64.4 "7" right size=4.8
text 152 13.4 "wx′y′z′" center size=6.8
text 176 20.4 "8" right size=4.8
text 200 13.4 "wx′y′z" center size=6.8
text 224 20.4 "9" right size=4.8
text 296 13.4 "wx′yz′" center size=6.8
text 320 20.4 "10" right size=4.8
text 248 13.4 "wx′yz" center size=6.8
text 272 20.4 "11" right size=4.8
text 152 35.4 "wxy′z′" center size=6.8
text 176 42.4 "12" right size=4.8
text 200 35.4 "wxy′z" center size=6.8
text 224 42.4 "13" right size=4.8
text 296 35.4 "wxyz′" center size=6.8
text 320 42.4 "14" right size=4.8
text 248 35.4 "wxyz" center size=6.8
text 272 42.4 "15" right size=4.8
:::

Here the top and bottom edges are also neighbours, as well as the left and right edges.

| Squares combined | Literals in the term (4 variables) |
|---|---|
| 1 | 4 |
| 2 | 3 |
| 4 | 2 |
| 8 | 1 |
| 16 | 0 (F = 1) |

:::note Example 7 (four-variable maps)
Simplify (a) F(w, x, y, z) = Σm(0, 2, 5, 7, 8, 10, 13, 15) and (b) F(A, B, C, D) = Σm(1, 3, 4, 5, 6, 7, 9, 11, 13, 15).
(a) The four corners 0, 2, 8, 10 give x′z′. The centre squares 5, 7, 13, 15 give xz. **F = xz + x′z′**, which is the XNOR of x and z.
(b) The two middle columns (eight squares) give D. The second row 4, 5, 6, 7 gives A′B. **F = D + A′B**.
:::

:::fig Maps of Example 7
type: draw
size: 460 127
poly 70 82.6 98 82.6 98 103.6 70 103.6 thin fill=white
text 91.4 92.4 "0" right size=4.4
text 80 89.5 "1" center bold size=8
poly 98 82.6 126 82.6 126 103.6 98 103.6 thin fill=white
text 119.4 92.4 "1" right size=4.4
poly 126 82.6 154 82.6 154 103.6 126 103.6 thin fill=white
text 147.4 92.4 "3" right size=4.4
poly 154 82.6 182 82.6 182 103.6 154 103.6 thin fill=white
text 175.4 92.4 "2" right size=4.4
text 164 89.5 "1" center bold size=8
poly 70 61.6 98 61.6 98 82.6 70 82.6 thin fill=white
text 91.4 71.4 "4" right size=4.4
poly 98 61.6 126 61.6 126 82.6 98 82.6 thin fill=white
text 119.4 71.4 "5" right size=4.4
text 108 68.5 "1" center bold size=8
poly 126 61.6 154 61.6 154 82.6 126 82.6 thin fill=white
text 147.4 71.4 "7" right size=4.4
text 136 68.5 "1" center bold size=8
poly 154 61.6 182 61.6 182 82.6 154 82.6 thin fill=white
text 175.4 71.4 "6" right size=4.4
poly 70 40.6 98 40.6 98 61.6 70 61.6 thin fill=white
text 91.4 50.4 "12" right size=4.4
poly 98 40.6 126 40.6 126 61.6 98 61.6 thin fill=white
text 119.4 50.4 "13" right size=4.4
text 108 47.5 "1" center bold size=8
poly 126 40.6 154 40.6 154 61.6 126 61.6 thin fill=white
text 147.4 50.4 "15" right size=4.4
text 136 47.5 "1" center bold size=8
poly 154 40.6 182 40.6 182 61.6 154 61.6 thin fill=white
text 175.4 50.4 "14" right size=4.4
poly 70 19.6 98 19.6 98 40.6 70 40.6 thin fill=white
text 91.4 29.4 "8" right size=4.4
text 80 26.5 "1" center bold size=8
poly 98 19.6 126 19.6 126 40.6 98 40.6 thin fill=white
text 119.4 29.4 "9" right size=4.4
poly 126 19.6 154 19.6 154 40.6 126 40.6 thin fill=white
text 147.4 29.4 "11" right size=4.4
poly 154 19.6 182 19.6 182 40.6 154 40.6 thin fill=white
text 175.4 29.4 "10" right size=4.4
text 164 26.5 "1" center bold size=8
text 84 106 "00" center size=6.6
text 112 106 "01" center size=6.6
text 140 106 "11" center size=6.6
text 168 106 "10" center size=6.6
text 66 90.5 "00" right size=6.6
text 66 69.5 "01" right size=6.6
text 66 48.5 "11" right size=6.6
text 66 27.5 "10" right size=6.6
line 70 103.6 55 118.6 thin
text 66 115 "yz" left italic size=7.2
text 57 104 "wx" right italic size=7.2
pline 151.5 75.1 151.3 76.4 150.8 77.6 150.0 78.6 149.0 79.4 147.8 79.9 146.5 80.1 105.5 80.1 104.2 79.9 103.0 79.4 102.0 78.6 101.2 77.6 100.7 76.4 100.5 75.1 100.5 48.1 100.7 46.8 101.2 45.6 102.0 44.6 103.0 43.8 104.2 43.3 105.5 43.1 146.5 43.1 147.8 43.3 149.0 43.8 150.0 44.6 150.8 45.6 151.3 46.8 151.5 48.1 151.5 75.1 red
pline 67.0 85.1 90.5 85.1 91.8 85.3 93.0 85.8 94.0 86.6 94.8 87.6 95.3 88.8 95.5 90.1 95.5 106.6 blue
pline 185.0 85.1 161.5 85.1 160.2 85.3 159.0 85.8 158.0 86.6 157.2 87.6 156.7 88.8 156.5 90.1 156.5 106.6 blue
pline 67.0 38.1 90.5 38.1 91.8 37.9 93.0 37.4 94.0 36.6 94.8 35.6 95.3 34.4 95.5 33.1 95.5 16.6 blue
pline 185.0 38.1 161.5 38.1 160.2 37.9 159.0 37.4 158.0 36.6 157.2 35.6 156.7 34.4 156.5 33.1 156.5 16.6 blue
text 126 7 "(a) F = xz + x′z′" center bold size=7.2
poly 290 82.6 318 82.6 318 103.6 290 103.6 thin fill=white
text 311.4 92.4 "0" right size=4.4
poly 318 82.6 346 82.6 346 103.6 318 103.6 thin fill=white
text 339.4 92.4 "1" right size=4.4
text 328 89.5 "1" center bold size=8
poly 346 82.6 374 82.6 374 103.6 346 103.6 thin fill=white
text 367.4 92.4 "3" right size=4.4
text 356 89.5 "1" center bold size=8
poly 374 82.6 402 82.6 402 103.6 374 103.6 thin fill=white
text 395.4 92.4 "2" right size=4.4
poly 290 61.6 318 61.6 318 82.6 290 82.6 thin fill=white
text 311.4 71.4 "4" right size=4.4
text 300 68.5 "1" center bold size=8
poly 318 61.6 346 61.6 346 82.6 318 82.6 thin fill=white
text 339.4 71.4 "5" right size=4.4
text 328 68.5 "1" center bold size=8
poly 346 61.6 374 61.6 374 82.6 346 82.6 thin fill=white
text 367.4 71.4 "7" right size=4.4
text 356 68.5 "1" center bold size=8
poly 374 61.6 402 61.6 402 82.6 374 82.6 thin fill=white
text 395.4 71.4 "6" right size=4.4
text 384 68.5 "1" center bold size=8
poly 290 40.6 318 40.6 318 61.6 290 61.6 thin fill=white
text 311.4 50.4 "12" right size=4.4
poly 318 40.6 346 40.6 346 61.6 318 61.6 thin fill=white
text 339.4 50.4 "13" right size=4.4
text 328 47.5 "1" center bold size=8
poly 346 40.6 374 40.6 374 61.6 346 61.6 thin fill=white
text 367.4 50.4 "15" right size=4.4
text 356 47.5 "1" center bold size=8
poly 374 40.6 402 40.6 402 61.6 374 61.6 thin fill=white
text 395.4 50.4 "14" right size=4.4
poly 290 19.6 318 19.6 318 40.6 290 40.6 thin fill=white
text 311.4 29.4 "8" right size=4.4
poly 318 19.6 346 19.6 346 40.6 318 40.6 thin fill=white
text 339.4 29.4 "9" right size=4.4
text 328 26.5 "1" center bold size=8
poly 346 19.6 374 19.6 374 40.6 346 40.6 thin fill=white
text 367.4 29.4 "11" right size=4.4
text 356 26.5 "1" center bold size=8
poly 374 19.6 402 19.6 402 40.6 374 40.6 thin fill=white
text 395.4 29.4 "10" right size=4.4
text 304 106 "00" center size=6.6
text 332 106 "01" center size=6.6
text 360 106 "11" center size=6.6
text 388 106 "10" center size=6.6
text 286 90.5 "00" right size=6.6
text 286 69.5 "01" right size=6.6
text 286 48.5 "11" right size=6.6
text 286 27.5 "10" right size=6.6
line 290 103.6 275 118.6 thin
text 286 115 "CD" left italic size=7.2
text 277 104 "AB" right italic size=7.2
pline 371.5 96.1 371.3 97.4 370.8 98.6 370.0 99.6 369.0 100.4 367.8 100.9 366.5 101.1 325.5 101.1 324.2 100.9 323.0 100.4 322.0 99.6 321.2 98.6 320.7 97.4 320.5 96.1 320.5 27.1 320.7 25.8 321.2 24.6 322.0 23.6 323.0 22.8 324.2 22.3 325.5 22.1 366.5 22.1 367.8 22.3 369.0 22.8 370.0 23.6 370.8 24.6 371.3 25.8 371.5 27.1 371.5 96.1 red
pline 397.0 72.6 396.8 73.9 396.3 75.1 395.5 76.1 394.5 76.9 393.3 77.4 392.0 77.6 300.0 77.6 298.7 77.4 297.5 76.9 296.5 76.1 295.7 75.1 295.2 73.9 295.0 72.6 295.0 71.6 295.2 70.3 295.7 69.1 296.5 68.1 297.5 67.3 298.7 66.8 300.0 66.6 392.0 66.6 393.3 66.8 394.5 67.3 395.5 68.1 396.3 69.1 396.8 70.3 397.0 71.6 397.0 72.6 blue
text 346 7 "(b) F = D + A′B" center bold size=7.2
:::

## 1.6.3 Prime implicants and essential prime implicants

- A **prime implicant** is a product term found by combining the **largest possible number** of neighbouring squares.
- If a minterm is covered by **only one** prime implicant, that prime implicant is **essential**. It must be in the answer.

**Procedure:** (1) find all the prime implicants, (2) take all the essential ones, (3) cover the minterms that are left with as few other prime implicants as possible.

:::note Example 8 (prime implicants)
Find all the prime implicants of F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14) and simplify F.

| Prime implicant | Minterms covered | Essential? |
|---|---|---|
| B′C′ | 0, 1, 8, 9 | Yes: only it covers 9 |
| CD′ | 2, 6, 10, 14 | Yes: only it covers 14 |
| B′D′ | 0, 2, 8, 10 | No |
| A′C′D | 1, 5 | No |
| A′BD | 5, 7 | No |
| A′BC | 6, 7 | No |

The essential terms B′C′ and CD′ cover everything except 5 and 7. The single term A′BD covers both.
**F = B′C′ + CD′ + A′BD** (3 terms, 7 literals; the canonical form has 10 terms and 40 literals).
:::

:::fig Map of Example 8 with the chosen groups
type: draw
size: 460 127
poly 170 82.6 198 82.6 198 103.6 170 103.6 thin fill=white
text 191.4 92.4 "0" right size=4.4
text 180 89.5 "1" center bold size=8
poly 198 82.6 226 82.6 226 103.6 198 103.6 thin fill=white
text 219.4 92.4 "1" right size=4.4
text 208 89.5 "1" center bold size=8
poly 226 82.6 254 82.6 254 103.6 226 103.6 thin fill=white
text 247.4 92.4 "3" right size=4.4
poly 254 82.6 282 82.6 282 103.6 254 103.6 thin fill=white
text 275.4 92.4 "2" right size=4.4
text 264 89.5 "1" center bold size=8
poly 170 61.6 198 61.6 198 82.6 170 82.6 thin fill=white
text 191.4 71.4 "4" right size=4.4
poly 198 61.6 226 61.6 226 82.6 198 82.6 thin fill=white
text 219.4 71.4 "5" right size=4.4
text 208 68.5 "1" center bold size=8
poly 226 61.6 254 61.6 254 82.6 226 82.6 thin fill=white
text 247.4 71.4 "7" right size=4.4
text 236 68.5 "1" center bold size=8
poly 254 61.6 282 61.6 282 82.6 254 82.6 thin fill=white
text 275.4 71.4 "6" right size=4.4
text 264 68.5 "1" center bold size=8
poly 170 40.6 198 40.6 198 61.6 170 61.6 thin fill=white
text 191.4 50.4 "12" right size=4.4
poly 198 40.6 226 40.6 226 61.6 198 61.6 thin fill=white
text 219.4 50.4 "13" right size=4.4
poly 226 40.6 254 40.6 254 61.6 226 61.6 thin fill=white
text 247.4 50.4 "15" right size=4.4
poly 254 40.6 282 40.6 282 61.6 254 61.6 thin fill=white
text 275.4 50.4 "14" right size=4.4
text 264 47.5 "1" center bold size=8
poly 170 19.6 198 19.6 198 40.6 170 40.6 thin fill=white
text 191.4 29.4 "8" right size=4.4
text 180 26.5 "1" center bold size=8
poly 198 19.6 226 19.6 226 40.6 198 40.6 thin fill=white
text 219.4 29.4 "9" right size=4.4
text 208 26.5 "1" center bold size=8
poly 226 19.6 254 19.6 254 40.6 226 40.6 thin fill=white
text 247.4 29.4 "11" right size=4.4
poly 254 19.6 282 19.6 282 40.6 254 40.6 thin fill=white
text 275.4 29.4 "10" right size=4.4
text 264 26.5 "1" center bold size=8
text 184 106 "00" center size=6.6
text 212 106 "01" center size=6.6
text 240 106 "11" center size=6.6
text 268 106 "10" center size=6.6
text 166 90.5 "00" right size=6.6
text 166 69.5 "01" right size=6.6
text 166 48.5 "11" right size=6.6
text 166 27.5 "10" right size=6.6
line 170 103.6 155 118.6 thin
text 166 115 "CD" left italic size=7.2
text 157 104 "AB" right italic size=7.2
pline 172.5 106.6 172.5 90.1 172.7 88.8 173.2 87.6 174.0 86.6 175.0 85.8 176.2 85.3 177.5 85.1 218.5 85.1 219.8 85.3 221.0 85.8 222.0 86.6 222.8 87.6 223.3 88.8 223.5 90.1 223.5 106.6 red
pline 223.5 16.6 223.5 33.1 223.3 34.4 222.8 35.6 222.0 36.6 221.0 37.4 219.8 37.9 218.5 38.1 177.5 38.1 176.2 37.9 175.0 37.4 174.0 36.6 173.2 35.6 172.7 34.4 172.5 33.1 172.5 16.6 red
pline 279.5 96.1 279.3 97.4 278.8 98.6 278.0 99.6 277.0 100.4 275.8 100.9 274.5 101.1 261.5 101.1 260.2 100.9 259.0 100.4 258.0 99.6 257.2 98.6 256.7 97.4 256.5 96.1 256.5 27.1 256.7 25.8 257.2 24.6 258.0 23.6 259.0 22.8 260.2 22.3 261.5 22.1 274.5 22.1 275.8 22.3 277.0 22.8 278.0 23.6 278.8 24.6 279.3 25.8 279.5 27.1 279.5 96.1 blue
pline 249.0 72.6 248.8 73.9 248.3 75.1 247.5 76.1 246.5 76.9 245.3 77.4 244.0 77.6 208.0 77.6 206.7 77.4 205.5 76.9 204.5 76.1 203.7 75.1 203.2 73.9 203.0 72.6 203.0 71.6 203.2 70.3 203.7 69.1 204.5 68.1 205.5 67.3 206.7 66.8 208.0 66.6 244.0 66.6 245.3 66.8 246.5 67.3 247.5 68.1 248.3 69.1 248.8 70.3 249.0 71.6 249.0 72.6 gold
text 226 7 "F = B′C′ + CD′ + A′BD" center bold size=7.2
text 310 87 "red: B′C′ (wraps from top to bottom)" left size=7
text 310 73 "blue: CD′ (last column)" left size=7
text 310 59 "gold: A′BD" left size=7
:::

# 1.7 Product-of-Sums Simplification

The maps so far gave F as a **sum of products (SOP)**. With a small change the same map gives a **product of sums (POS)**.

The squares that are not marked with 1 belong to F′. If these squares are marked with **0** and combined into groups, the result is the simplified F′ as a sum of products. The complement of F′ is F, and by **DeMorgan's theorem** it appears as a **product of sums**.

**Procedure:**

1. Mark the 1s of the function, and write 0 in all the other squares.
2. Combine the **0s** in the largest possible groups of 1, 2, 4, 8 squares.
3. Write F′ as the sum of the product terms of these groups.
4. Take the complement: every product becomes a sum with each literal complemented, and the sums are multiplied.

:::note Example 9 (SOP and POS)
Simplify F(A, B, C, D) = Σm(0, 1, 2, 3, 10, 11, 14) in (a) sum of products and (b) product of sums.
(a) The 1s: 0, 1, 2, 3 give A′B′; 2, 3, 10, 11 give B′C; 10, 14 give ACD′. **F = A′B′ + B′C + ACD′**.
(b) The 0s are 4, 5, 6, 7, 8, 9, 12, 13, 15. The group 4, 5, 6, 7 gives A′B; 8, 9, 12, 13 gives AC′; 5, 7, 13, 15 gives BD. So F′ = A′B + AC′ + BD.
**F = (A + B′)(A′ + C)(B′ + D′)**.
:::

:::fig Maps of Example 9: grouping the 1s and grouping the 0s
type: draw
size: 460 127
poly 70 82.6 98 82.6 98 103.6 70 103.6 thin fill=white
text 91.4 92.4 "0" right size=4.4
text 80 89.5 "1" center bold size=8
poly 98 82.6 126 82.6 126 103.6 98 103.6 thin fill=white
text 119.4 92.4 "1" right size=4.4
text 108 89.5 "1" center bold size=8
poly 126 82.6 154 82.6 154 103.6 126 103.6 thin fill=white
text 147.4 92.4 "3" right size=4.4
text 136 89.5 "1" center bold size=8
poly 154 82.6 182 82.6 182 103.6 154 103.6 thin fill=white
text 175.4 92.4 "2" right size=4.4
text 164 89.5 "1" center bold size=8
poly 70 61.6 98 61.6 98 82.6 70 82.6 thin fill=white
text 91.4 71.4 "4" right size=4.4
poly 98 61.6 126 61.6 126 82.6 98 82.6 thin fill=white
text 119.4 71.4 "5" right size=4.4
poly 126 61.6 154 61.6 154 82.6 126 82.6 thin fill=white
text 147.4 71.4 "7" right size=4.4
poly 154 61.6 182 61.6 182 82.6 154 82.6 thin fill=white
text 175.4 71.4 "6" right size=4.4
poly 70 40.6 98 40.6 98 61.6 70 61.6 thin fill=white
text 91.4 50.4 "12" right size=4.4
poly 98 40.6 126 40.6 126 61.6 98 61.6 thin fill=white
text 119.4 50.4 "13" right size=4.4
poly 126 40.6 154 40.6 154 61.6 126 61.6 thin fill=white
text 147.4 50.4 "15" right size=4.4
poly 154 40.6 182 40.6 182 61.6 154 61.6 thin fill=white
text 175.4 50.4 "14" right size=4.4
text 164 47.5 "1" center bold size=8
poly 70 19.6 98 19.6 98 40.6 70 40.6 thin fill=white
text 91.4 29.4 "8" right size=4.4
poly 98 19.6 126 19.6 126 40.6 98 40.6 thin fill=white
text 119.4 29.4 "9" right size=4.4
poly 126 19.6 154 19.6 154 40.6 126 40.6 thin fill=white
text 147.4 29.4 "11" right size=4.4
text 136 26.5 "1" center bold size=8
poly 154 19.6 182 19.6 182 40.6 154 40.6 thin fill=white
text 175.4 29.4 "10" right size=4.4
text 164 26.5 "1" center bold size=8
text 84 106 "00" center size=6.6
text 112 106 "01" center size=6.6
text 140 106 "11" center size=6.6
text 168 106 "10" center size=6.6
text 66 90.5 "00" right size=6.6
text 66 69.5 "01" right size=6.6
text 66 48.5 "11" right size=6.6
text 66 27.5 "10" right size=6.6
line 70 103.6 55 118.6 thin
text 66 115 "CD" left italic size=7.2
text 57 104 "AB" right italic size=7.2
pline 177.5 94.1 177.3 95.4 176.8 96.6 176.0 97.6 175.0 98.4 173.8 98.9 172.5 99.1 79.5 99.1 78.2 98.9 77.0 98.4 76.0 97.6 75.2 96.6 74.7 95.4 74.5 94.1 74.5 92.1 74.7 90.8 75.2 89.6 76.0 88.6 77.0 87.8 78.2 87.3 79.5 87.1 172.5 87.1 173.8 87.3 175.0 87.8 176.0 88.6 176.8 89.6 177.3 90.8 177.5 92.1 177.5 94.1 red
pline 128.0 106.6 128.0 89.6 128.2 88.3 128.7 87.1 129.5 86.1 130.5 85.3 131.7 84.8 133.0 84.6 175.0 84.6 176.3 84.8 177.5 85.3 178.5 86.1 179.3 87.1 179.8 88.3 180.0 89.6 180.0 106.6 blue
pline 180.0 16.6 180.0 33.6 179.8 34.9 179.3 36.1 178.5 37.1 177.5 37.9 176.3 38.4 175.0 38.6 133.0 38.6 131.7 38.4 130.5 37.9 129.5 37.1 128.7 36.1 128.2 34.9 128.0 33.6 128.0 16.6 blue
pline 177.0 51.6 176.8 52.9 176.3 54.1 175.5 55.1 174.5 55.9 173.3 56.4 172.0 56.6 164.0 56.6 162.7 56.4 161.5 55.9 160.5 55.1 159.7 54.1 159.2 52.9 159.0 51.6 159.0 29.6 159.2 28.3 159.7 27.1 160.5 26.1 161.5 25.3 162.7 24.8 164.0 24.6 172.0 24.6 173.3 24.8 174.5 25.3 175.5 26.1 176.3 27.1 176.8 28.3 177.0 29.6 177.0 51.6 gold
text 126 7 "(a) 1s: A′B′ + B′C + ACD′" center bold size=7.2
poly 290 82.6 318 82.6 318 103.6 290 103.6 thin fill=white
text 311.4 92.4 "0" right size=4.4
poly 318 82.6 346 82.6 346 103.6 318 103.6 thin fill=white
text 339.4 92.4 "1" right size=4.4
poly 346 82.6 374 82.6 374 103.6 346 103.6 thin fill=white
text 367.4 92.4 "3" right size=4.4
poly 374 82.6 402 82.6 402 103.6 374 103.6 thin fill=white
text 395.4 92.4 "2" right size=4.4
poly 290 61.6 318 61.6 318 82.6 290 82.6 thin fill=white
text 311.4 71.4 "4" right size=4.4
text 300 68.5 "0" center bold size=8
poly 318 61.6 346 61.6 346 82.6 318 82.6 thin fill=white
text 339.4 71.4 "5" right size=4.4
text 328 68.5 "0" center bold size=8
poly 346 61.6 374 61.6 374 82.6 346 82.6 thin fill=white
text 367.4 71.4 "7" right size=4.4
text 356 68.5 "0" center bold size=8
poly 374 61.6 402 61.6 402 82.6 374 82.6 thin fill=white
text 395.4 71.4 "6" right size=4.4
text 384 68.5 "0" center bold size=8
poly 290 40.6 318 40.6 318 61.6 290 61.6 thin fill=white
text 311.4 50.4 "12" right size=4.4
text 300 47.5 "0" center bold size=8
poly 318 40.6 346 40.6 346 61.6 318 61.6 thin fill=white
text 339.4 50.4 "13" right size=4.4
text 328 47.5 "0" center bold size=8
poly 346 40.6 374 40.6 374 61.6 346 61.6 thin fill=white
text 367.4 50.4 "15" right size=4.4
text 356 47.5 "0" center bold size=8
poly 374 40.6 402 40.6 402 61.6 374 61.6 thin fill=white
text 395.4 50.4 "14" right size=4.4
poly 290 19.6 318 19.6 318 40.6 290 40.6 thin fill=white
text 311.4 29.4 "8" right size=4.4
text 300 26.5 "0" center bold size=8
poly 318 19.6 346 19.6 346 40.6 318 40.6 thin fill=white
text 339.4 29.4 "9" right size=4.4
text 328 26.5 "0" center bold size=8
poly 346 19.6 374 19.6 374 40.6 346 40.6 thin fill=white
text 367.4 29.4 "11" right size=4.4
poly 374 19.6 402 19.6 402 40.6 374 40.6 thin fill=white
text 395.4 29.4 "10" right size=4.4
text 304 106 "00" center size=6.6
text 332 106 "01" center size=6.6
text 360 106 "11" center size=6.6
text 388 106 "10" center size=6.6
text 286 90.5 "00" right size=6.6
text 286 69.5 "01" right size=6.6
text 286 48.5 "11" right size=6.6
text 286 27.5 "10" right size=6.6
line 290 103.6 275 118.6 thin
text 286 115 "CD" left italic size=7.2
text 277 104 "AB" right italic size=7.2
pline 397.5 73.1 397.3 74.4 396.8 75.6 396.0 76.6 395.0 77.4 393.8 77.9 392.5 78.1 299.5 78.1 298.2 77.9 297.0 77.4 296.0 76.6 295.2 75.6 294.7 74.4 294.5 73.1 294.5 71.1 294.7 69.8 295.2 68.6 296.0 67.6 297.0 66.8 298.2 66.3 299.5 66.1 392.5 66.1 393.8 66.3 395.0 66.8 396.0 67.6 396.8 68.6 397.3 69.8 397.5 71.1 397.5 73.1 red
pline 343.5 54.1 343.3 55.4 342.8 56.6 342.0 57.6 341.0 58.4 339.8 58.9 338.5 59.1 297.5 59.1 296.2 58.9 295.0 58.4 294.0 57.6 293.2 56.6 292.7 55.4 292.5 54.1 292.5 27.1 292.7 25.8 293.2 24.6 294.0 23.6 295.0 22.8 296.2 22.3 297.5 22.1 338.5 22.1 339.8 22.3 341.0 22.8 342.0 23.6 342.8 24.6 343.3 25.8 343.5 27.1 343.5 54.1 blue
pline 367.5 71.1 367.3 72.4 366.8 73.6 366.0 74.6 365.0 75.4 363.8 75.9 362.5 76.1 329.5 76.1 328.2 75.9 327.0 75.4 326.0 74.6 325.2 73.6 324.7 72.4 324.5 71.1 324.5 52.1 324.7 50.8 325.2 49.6 326.0 48.6 327.0 47.8 328.2 47.3 329.5 47.1 362.5 47.1 363.8 47.3 365.0 47.8 366.0 48.6 366.8 49.6 367.3 50.8 367.5 52.1 367.5 71.1 gold
text 346 7 "(b) 0s: F′ = A′B + AC′ + BD" center bold size=7.2
:::

A function given as a **product of maxterms** is entered directly: put a 0 in every square that is listed in ΠM and a 1 in the others.

:::note Example 10 (when POS is cheaper)
Simplify F(A, B, C, D) = Σm(4, 5, 6, 8, 9, 10, 12, 13, 14) in both forms, and compare the circuits.
**SOP (the 1s):** 4, 5, 12, 13 give BC′; 8, 9, 12, 13 give AC′; 4, 6, 12, 14 give BD′; 8, 10, 12, 14 give AD′. F = BC′ + AC′ + BD′ + AD′: four terms and **8 literals**.
**POS (the 0s):** 0, 1, 2, 3 give A′B′; 3, 7, 11, 15 give CD. F′ = A′B′ + CD.
**F = (A + B)(C′ + D′)**: two terms and only **4 literals**. Here the POS form is much cheaper.
:::

:::fig Maps for the product of sums: two groups of 0s in place of four groups of 1s
type: draw
size: 450 126
poly 70 85 98 85 98 106 70 106 thin fill=white
text 91.4 94.8 "0" right size=4.4
poly 98 85 126 85 126 106 98 106 thin fill=white
text 119.4 94.8 "1" right size=4.4
poly 126 85 154 85 154 106 126 106 thin fill=white
text 147.4 94.8 "3" right size=4.4
poly 154 85 182 85 182 106 154 106 thin fill=white
text 175.4 94.8 "2" right size=4.4
poly 70 64 98 64 98 85 70 85 thin fill=white
text 91.4 73.8 "4" right size=4.4
text 80 70.9 "1" center bold size=8
poly 98 64 126 64 126 85 98 85 thin fill=white
text 119.4 73.8 "5" right size=4.4
text 108 70.9 "1" center bold size=8
poly 126 64 154 64 154 85 126 85 thin fill=white
text 147.4 73.8 "7" right size=4.4
poly 154 64 182 64 182 85 154 85 thin fill=white
text 175.4 73.8 "6" right size=4.4
text 164 70.9 "1" center bold size=8
poly 70 43 98 43 98 64 70 64 thin fill=white
text 91.4 52.8 "12" right size=4.4
text 80 49.9 "1" center bold size=8
poly 98 43 126 43 126 64 98 64 thin fill=white
text 119.4 52.8 "13" right size=4.4
text 108 49.9 "1" center bold size=8
poly 126 43 154 43 154 64 126 64 thin fill=white
text 147.4 52.8 "15" right size=4.4
poly 154 43 182 43 182 64 154 64 thin fill=white
text 175.4 52.8 "14" right size=4.4
text 164 49.9 "1" center bold size=8
poly 70 22 98 22 98 43 70 43 thin fill=white
text 91.4 31.8 "8" right size=4.4
text 80 28.9 "1" center bold size=8
poly 98 22 126 22 126 43 98 43 thin fill=white
text 119.4 31.8 "9" right size=4.4
text 108 28.9 "1" center bold size=8
poly 126 22 154 22 154 43 126 43 thin fill=white
text 147.4 31.8 "11" right size=4.4
poly 154 22 182 22 182 43 154 43 thin fill=white
text 175.4 31.8 "10" right size=4.4
text 164 28.9 "1" center bold size=8
text 84 108.4 "00" center size=6.6
text 112 108.4 "01" center size=6.6
text 140 108.4 "11" center size=6.6
text 168 108.4 "10" center size=6.6
text 66 92.9 "00" right size=6.6
text 66 71.9 "01" right size=6.6
text 66 50.9 "11" right size=6.6
text 66 29.9 "10" right size=6.6
line 70 106 55 121 thin
text 66 117.4 "CD" left italic size=7.2
text 57 106.4 "AB" right italic size=7.2
pline 123.5 77.5 123.3 78.8 122.8 80.0 122.0 81.0 121.0 81.8 119.8 82.3 118.5 82.5 77.5 82.5 76.2 82.3 75.0 81.8 74.0 81.0 73.2 80.0 72.7 78.8 72.5 77.5 72.5 50.5 72.7 49.2 73.2 48.0 74.0 47.0 75.0 46.2 76.2 45.7 77.5 45.5 118.5 45.5 119.8 45.7 121.0 46.2 122.0 47.0 122.8 48.0 123.3 49.2 123.5 50.5 123.5 77.5 red
pline 121.5 54.5 121.3 55.8 120.8 57.0 120.0 58.0 119.0 58.8 117.8 59.3 116.5 59.5 79.5 59.5 78.2 59.3 77.0 58.8 76.0 58.0 75.2 57.0 74.7 55.8 74.5 54.5 74.5 31.5 74.7 30.2 75.2 29.0 76.0 28.0 77.0 27.2 78.2 26.7 79.5 26.5 116.5 26.5 117.8 26.7 119.0 27.2 120.0 28.0 120.8 29.0 121.3 30.2 121.5 31.5 121.5 54.5 blue
pline 185.0 82.5 161.5 82.5 160.2 82.3 159.0 81.8 158.0 81.0 157.2 80.0 156.7 78.8 156.5 77.5 156.5 50.5 156.7 49.2 157.2 48.0 158.0 47.0 159.0 46.2 160.2 45.7 161.5 45.5 185.0 45.5 gold
pline 67.0 48.0 88.0 48.0 89.3 48.2 90.5 48.7 91.5 49.5 92.3 50.5 92.8 51.7 93.0 53.0 93.0 75.0 92.8 76.3 92.3 77.5 91.5 78.5 90.5 79.3 89.3 79.8 88.0 80.0 67.0 80.0 gold
pline 185.0 59.5 163.5 59.5 162.2 59.3 161.0 58.8 160.0 58.0 159.2 57.0 158.7 55.8 158.5 54.5 158.5 31.5 158.7 30.2 159.2 29.0 160.0 28.0 161.0 27.2 162.2 26.7 163.5 26.5 185.0 26.5 green
pline 67.0 29.0 86.0 29.0 87.3 29.2 88.5 29.7 89.5 30.5 90.3 31.5 90.8 32.7 91.0 34.0 91.0 52.0 90.8 53.3 90.3 54.5 89.5 55.5 88.5 56.3 87.3 56.8 86.0 57.0 67.0 57.0 green
text 126 9.4 "(a) 1s: BC′ + AC′ + (BD′ + AD′)" center bold size=7.2
poly 290 85 318 85 318 106 290 106 thin fill=white
text 311.4 94.8 "0" right size=4.4
text 300 91.9 "0" center bold size=8
poly 318 85 346 85 346 106 318 106 thin fill=white
text 339.4 94.8 "1" right size=4.4
text 328 91.9 "0" center bold size=8
poly 346 85 374 85 374 106 346 106 thin fill=white
text 367.4 94.8 "3" right size=4.4
text 356 91.9 "0" center bold size=8
poly 374 85 402 85 402 106 374 106 thin fill=white
text 395.4 94.8 "2" right size=4.4
text 384 91.9 "0" center bold size=8
poly 290 64 318 64 318 85 290 85 thin fill=white
text 311.4 73.8 "4" right size=4.4
poly 318 64 346 64 346 85 318 85 thin fill=white
text 339.4 73.8 "5" right size=4.4
poly 346 64 374 64 374 85 346 85 thin fill=white
text 367.4 73.8 "7" right size=4.4
text 356 70.9 "0" center bold size=8
poly 374 64 402 64 402 85 374 85 thin fill=white
text 395.4 73.8 "6" right size=4.4
poly 290 43 318 43 318 64 290 64 thin fill=white
text 311.4 52.8 "12" right size=4.4
poly 318 43 346 43 346 64 318 64 thin fill=white
text 339.4 52.8 "13" right size=4.4
poly 346 43 374 43 374 64 346 64 thin fill=white
text 367.4 52.8 "15" right size=4.4
text 356 49.9 "0" center bold size=8
poly 374 43 402 43 402 64 374 64 thin fill=white
text 395.4 52.8 "14" right size=4.4
poly 290 22 318 22 318 43 290 43 thin fill=white
text 311.4 31.8 "8" right size=4.4
poly 318 22 346 22 346 43 318 43 thin fill=white
text 339.4 31.8 "9" right size=4.4
poly 346 22 374 22 374 43 346 43 thin fill=white
text 367.4 31.8 "11" right size=4.4
text 356 28.9 "0" center bold size=8
poly 374 22 402 22 402 43 374 43 thin fill=white
text 395.4 31.8 "10" right size=4.4
text 304 108.4 "00" center size=6.6
text 332 108.4 "01" center size=6.6
text 360 108.4 "11" center size=6.6
text 388 108.4 "10" center size=6.6
text 286 92.9 "00" right size=6.6
text 286 71.9 "01" right size=6.6
text 286 50.9 "11" right size=6.6
text 286 29.9 "10" right size=6.6
line 290 106 275 121 thin
text 286 117.4 "CD" left italic size=7.2
text 277 106.4 "AB" right italic size=7.2
pline 399.5 98.5 399.3 99.8 398.8 101.0 398.0 102.0 397.0 102.8 395.8 103.3 394.5 103.5 297.5 103.5 296.2 103.3 295.0 102.8 294.0 102.0 293.2 101.0 292.7 99.8 292.5 98.5 292.5 92.5 292.7 91.2 293.2 90.0 294.0 89.0 295.0 88.2 296.2 87.7 297.5 87.5 394.5 87.5 395.8 87.7 397.0 88.2 398.0 89.0 398.8 90.0 399.3 91.2 399.5 92.5 399.5 98.5 red
pline 371.5 98.5 371.3 99.8 370.8 101.0 370.0 102.0 369.0 102.8 367.8 103.3 366.5 103.5 353.5 103.5 352.2 103.3 351.0 102.8 350.0 102.0 349.2 101.0 348.7 99.8 348.5 98.5 348.5 29.5 348.7 28.2 349.2 27.0 350.0 26.0 351.0 25.2 352.2 24.7 353.5 24.5 366.5 24.5 367.8 24.7 369.0 25.2 370.0 26.0 370.8 27.0 371.3 28.2 371.5 29.5 371.5 98.5 blue
text 346 9.4 "(b) 0s: F′ = A′B′ + CD" center bold size=7.2
:::

A POS expression is built with **OR gates followed by one AND gate**. If all the gates are changed to **NOR**, the function stays the same.

:::fig F = (A + B)(C′ + D′) with OR and AND gates, and with NOR gates only
type: draw
size: 450 94
poly 60 87 62.6 86.9 65.2 86.7 67.8 86.3 70.4 85.7 73 84.8 75.6 83.6 78.2 82.2 80.8 80.4 83.4 78.4 86 76 86 76 83.4 73.6 80.8 71.6 78.2 69.8 75.6 68.4 73 67.2 70.4 66.3 67.8 65.7 65.2 65.3 62.6 65.1 60 65 62.2 67.8 63.8 70.5 64.7 73.2 65 76 64.7 78.8 63.8 81.5 62.2 84.2 fill=blue
line 60 81.5 63.8 81.5 navy
line 60 70.5 63.8 70.5 navy
poly 60 43 62.6 42.9 65.2 42.7 67.8 42.3 70.4 41.7 73 40.8 75.6 39.6 78.2 38.2 80.8 36.4 83.4 34.4 86 32 86 32 83.4 29.6 80.8 27.6 78.2 25.8 75.6 24.4 73 23.2 70.4 22.3 67.8 21.7 65.2 21.3 62.6 21.1 60 21 62.2 23.8 63.8 26.5 64.7 29.2 65 32 64.7 34.8 63.8 37.5 62.2 40.2 fill=blue
line 60 37.5 63.8 37.5 navy
line 60 26.5 63.8 26.5 navy
poly 134 43 149 43 150.9 43.2 152.8 43.7 154.5 44.5 156.1 45.6 157.4 46.9 158.5 48.5 159.3 50.2 159.8 52.1 160 54 159.8 55.9 159.3 57.8 158.5 59.5 157.4 61.1 156.1 62.4 154.5 63.5 152.8 64.3 150.9 64.8 149 65 134 65 fill=blue
line 44 81.5 60 81.5 navy
text 41 78.9 "A" right bold size=7.4
line 44 70.5 60 70.5 navy
text 41 67.9 "B" right bold size=7.4
line 44 37.5 60 37.5 navy
text 41 34.9 "C′" right bold size=7.4
line 44 26.5 60 26.5 navy
text 41 23.9 "D′" right bold size=7.4
pline 86.0 76.0 110.0 76.0 110.0 59.5 134.0 59.5 navy
pline 86.0 32.0 110.0 32.0 110.0 48.5 134.0 48.5 navy
line 160 54 180 54 navy
text 183 51.4 "F" left bold size=7.6
text 106 5.4 "(a) OR-AND" center bold size=7.4
poly 280 87 282.6 86.9 285.2 86.7 287.8 86.3 290.4 85.7 293 84.8 295.6 83.6 298.2 82.2 300.8 80.4 303.4 78.4 306 76 306 76 303.4 73.6 300.8 71.6 298.2 69.8 295.6 68.4 293 67.2 290.4 66.3 287.8 65.7 285.2 65.3 282.6 65.1 280 65 282.2 67.8 283.8 70.5 284.7 73.2 285 76 284.7 78.8 283.8 81.5 282.2 84.2 fill=blue
line 280 81.5 283.8 81.5 navy
line 280 70.5 283.8 70.5 navy
circle 308.3 76 2.3 thin fill=white
poly 280 43 282.6 42.9 285.2 42.7 287.8 42.3 290.4 41.7 293 40.8 295.6 39.6 298.2 38.2 300.8 36.4 303.4 34.4 306 32 306 32 303.4 29.6 300.8 27.6 298.2 25.8 295.6 24.4 293 23.2 290.4 22.3 287.8 21.7 285.2 21.3 282.6 21.1 280 21 282.2 23.8 283.8 26.5 284.7 29.2 285 32 284.7 34.8 283.8 37.5 282.2 40.2 fill=blue
line 280 37.5 283.8 37.5 navy
line 280 26.5 283.8 26.5 navy
circle 308.3 32 2.3 thin fill=white
poly 354 65 356.6 64.9 359.2 64.7 361.8 64.3 364.4 63.7 367 62.8 369.6 61.6 372.2 60.2 374.8 58.4 377.4 56.4 380 54 380 54 377.4 51.6 374.8 49.6 372.2 47.8 369.6 46.4 367 45.2 364.4 44.3 361.8 43.7 359.2 43.3 356.6 43.1 354 43 356.2 45.8 357.8 48.5 358.7 51.2 359 54 358.7 56.8 357.8 59.5 356.2 62.2 fill=blue
line 354 59.5 357.8 59.5 navy
line 354 48.5 357.8 48.5 navy
circle 382.3 54 2.3 thin fill=white
line 264 81.5 280 81.5 navy
text 261 78.9 "A" right bold size=7.4
line 264 70.5 280 70.5 navy
text 261 67.9 "B" right bold size=7.4
line 264 37.5 280 37.5 navy
text 261 34.9 "C′" right bold size=7.4
line 264 26.5 280 26.5 navy
text 261 23.9 "D′" right bold size=7.4
pline 310.6 76.0 330.0 76.0 330.0 59.5 354.0 59.5 navy
pline 310.6 32.0 330.0 32.0 330.0 48.5 354.0 48.5 navy
line 384.6 54 400 54 navy
text 403 51.4 "F" left bold size=7.6
text 326 5.4 "(b) NOR-NOR" center bold size=7.4
:::

:::note Example 11 (a function given by its maxterms)
Simplify F(x, y, z) = ΠM(0, 2, 5, 7).
The 0s are in the squares 000, 010, 101 and 111. Squares 0 and 2 have x = 0 and z = 0: x′z′. Squares 5 and 7 have x = 1 and z = 1: xz. So F′ = x′z′ + xz.
**F = (x + z)(x′ + z′)**. Multiplying out gives x′z + xz′ = x ⊕ z. The variable y is not needed.
:::

**How to choose the form:** work out both, count the literals and the gates, and take the smaller circuit. The form also depends on the available gates: SOP fits NAND gates, and POS fits NOR gates.

# 1.8 Don't-Care Conditions

In some problems certain input combinations **never occur**. An example is the BCD code: four bits have 16 combinations, but only 0000 to 1001 are used. For the other six we do not care whether the output is 0 or 1. Such a minterm is a **don't-care condition** and is marked **X** in the map.

An X may be taken as 1 **if it makes a group larger**, and as 0 if it does not help. An X does not have to be covered.

:::note Example 12 (a BCD function)
A BCD digit is ABCD. Find the simplest function that is 1 when the digit is 5 or more.
F = Σm(5, 6, 7, 8, 9) with d(A, B, C, D) = Σm(10, 11, 12, 13, 14, 15).
Taking all the Xs as 1: squares 8 to 15 give A; 5, 7, 13, 15 give BD; 6, 7, 14, 15 give BC. **F = A + BD + BC**.
Without the don't-cares the answer would be A′BD + A′BC + AB′C′, which needs 9 literals instead of 5.
:::

:::note Example 13 (some Xs used, some not)
Simplify F(A, B, C, D) = Σm(1, 3, 5, 8, 9, 11, 15) with d = Σm(2, 13).
Take 13 as 1 and 2 as 0. Then 1, 5, 9, 13 give C′D; 1, 3, 9, 11 give B′D; 9, 11, 13, 15 give AD; 8, 9 give AB′C′.
**F = C′D + B′D + AD + AB′C′**.
:::

:::fig Maps of Examples 12 and 13 (X = don't care)
type: draw
size: 460 127
poly 70 82.6 98 82.6 98 103.6 70 103.6 thin fill=white
text 91.4 92.4 "0" right size=4.4
poly 98 82.6 126 82.6 126 103.6 98 103.6 thin fill=white
text 119.4 92.4 "1" right size=4.4
poly 126 82.6 154 82.6 154 103.6 126 103.6 thin fill=white
text 147.4 92.4 "3" right size=4.4
poly 154 82.6 182 82.6 182 103.6 154 103.6 thin fill=white
text 175.4 92.4 "2" right size=4.4
poly 70 61.6 98 61.6 98 82.6 70 82.6 thin fill=white
text 91.4 71.4 "4" right size=4.4
poly 98 61.6 126 61.6 126 82.6 98 82.6 thin fill=white
text 119.4 71.4 "5" right size=4.4
text 108 68.5 "1" center bold size=8
poly 126 61.6 154 61.6 154 82.6 126 82.6 thin fill=white
text 147.4 71.4 "7" right size=4.4
text 136 68.5 "1" center bold size=8
poly 154 61.6 182 61.6 182 82.6 154 82.6 thin fill=white
text 175.4 71.4 "6" right size=4.4
text 164 68.5 "1" center bold size=8
poly 70 40.6 98 40.6 98 61.6 70 61.6 thin fill=white
text 91.4 50.4 "12" right size=4.4
text 80 47.5 "X" center bold size=8
poly 98 40.6 126 40.6 126 61.6 98 61.6 thin fill=white
text 119.4 50.4 "13" right size=4.4
text 108 47.5 "X" center bold size=8
poly 126 40.6 154 40.6 154 61.6 126 61.6 thin fill=white
text 147.4 50.4 "15" right size=4.4
text 136 47.5 "X" center bold size=8
poly 154 40.6 182 40.6 182 61.6 154 61.6 thin fill=white
text 175.4 50.4 "14" right size=4.4
text 164 47.5 "X" center bold size=8
poly 70 19.6 98 19.6 98 40.6 70 40.6 thin fill=white
text 91.4 29.4 "8" right size=4.4
text 80 26.5 "1" center bold size=8
poly 98 19.6 126 19.6 126 40.6 98 40.6 thin fill=white
text 119.4 29.4 "9" right size=4.4
text 108 26.5 "1" center bold size=8
poly 126 19.6 154 19.6 154 40.6 126 40.6 thin fill=white
text 147.4 29.4 "11" right size=4.4
text 136 26.5 "X" center bold size=8
poly 154 19.6 182 19.6 182 40.6 154 40.6 thin fill=white
text 175.4 29.4 "10" right size=4.4
text 164 26.5 "X" center bold size=8
text 84 106 "00" center size=6.6
text 112 106 "01" center size=6.6
text 140 106 "11" center size=6.6
text 168 106 "10" center size=6.6
text 66 90.5 "00" right size=6.6
text 66 69.5 "01" right size=6.6
text 66 48.5 "11" right size=6.6
text 66 27.5 "10" right size=6.6
line 70 103.6 55 118.6 thin
text 66 115 "CD" left italic size=7.2
text 57 104 "AB" right italic size=7.2
pline 179.5 54.1 179.3 55.4 178.8 56.6 178.0 57.6 177.0 58.4 175.8 58.9 174.5 59.1 77.5 59.1 76.2 58.9 75.0 58.4 74.0 57.6 73.2 56.6 72.7 55.4 72.5 54.1 72.5 27.1 72.7 25.8 73.2 24.6 74.0 23.6 75.0 22.8 76.2 22.3 77.5 22.1 174.5 22.1 175.8 22.3 177.0 22.8 178.0 23.6 178.8 24.6 179.3 25.8 179.5 27.1 179.5 54.1 red
pline 149.5 73.1 149.3 74.4 148.8 75.6 148.0 76.6 147.0 77.4 145.8 77.9 144.5 78.1 107.5 78.1 106.2 77.9 105.0 77.4 104.0 76.6 103.2 75.6 102.7 74.4 102.5 73.1 102.5 50.1 102.7 48.8 103.2 47.6 104.0 46.6 105.0 45.8 106.2 45.3 107.5 45.1 144.5 45.1 145.8 45.3 147.0 45.8 148.0 46.6 148.8 47.6 149.3 48.8 149.5 50.1 149.5 73.1 blue
pline 175.5 71.1 175.3 72.4 174.8 73.6 174.0 74.6 173.0 75.4 171.8 75.9 170.5 76.1 137.5 76.1 136.2 75.9 135.0 75.4 134.0 74.6 133.2 73.6 132.7 72.4 132.5 71.1 132.5 52.1 132.7 50.8 133.2 49.6 134.0 48.6 135.0 47.8 136.2 47.3 137.5 47.1 170.5 47.1 171.8 47.3 173.0 47.8 174.0 48.6 174.8 49.6 175.3 50.8 175.5 52.1 175.5 71.1 gold
text 126 7 "Example 12: F = A + BD + BC" center bold size=7.2
poly 290 82.6 318 82.6 318 103.6 290 103.6 thin fill=white
text 311.4 92.4 "0" right size=4.4
poly 318 82.6 346 82.6 346 103.6 318 103.6 thin fill=white
text 339.4 92.4 "1" right size=4.4
text 328 89.5 "1" center bold size=8
poly 346 82.6 374 82.6 374 103.6 346 103.6 thin fill=white
text 367.4 92.4 "3" right size=4.4
text 356 89.5 "1" center bold size=8
poly 374 82.6 402 82.6 402 103.6 374 103.6 thin fill=white
text 395.4 92.4 "2" right size=4.4
text 384 89.5 "X" center bold size=8
poly 290 61.6 318 61.6 318 82.6 290 82.6 thin fill=white
text 311.4 71.4 "4" right size=4.4
poly 318 61.6 346 61.6 346 82.6 318 82.6 thin fill=white
text 339.4 71.4 "5" right size=4.4
text 328 68.5 "1" center bold size=8
poly 346 61.6 374 61.6 374 82.6 346 82.6 thin fill=white
text 367.4 71.4 "7" right size=4.4
poly 374 61.6 402 61.6 402 82.6 374 82.6 thin fill=white
text 395.4 71.4 "6" right size=4.4
poly 290 40.6 318 40.6 318 61.6 290 61.6 thin fill=white
text 311.4 50.4 "12" right size=4.4
poly 318 40.6 346 40.6 346 61.6 318 61.6 thin fill=white
text 339.4 50.4 "13" right size=4.4
text 328 47.5 "X" center bold size=8
poly 346 40.6 374 40.6 374 61.6 346 61.6 thin fill=white
text 367.4 50.4 "15" right size=4.4
text 356 47.5 "1" center bold size=8
poly 374 40.6 402 40.6 402 61.6 374 61.6 thin fill=white
text 395.4 50.4 "14" right size=4.4
poly 290 19.6 318 19.6 318 40.6 290 40.6 thin fill=white
text 311.4 29.4 "8" right size=4.4
text 300 26.5 "1" center bold size=8
poly 318 19.6 346 19.6 346 40.6 318 40.6 thin fill=white
text 339.4 29.4 "9" right size=4.4
text 328 26.5 "1" center bold size=8
poly 346 19.6 374 19.6 374 40.6 346 40.6 thin fill=white
text 367.4 29.4 "11" right size=4.4
text 356 26.5 "1" center bold size=8
poly 374 19.6 402 19.6 402 40.6 374 40.6 thin fill=white
text 395.4 29.4 "10" right size=4.4
text 304 106 "00" center size=6.6
text 332 106 "01" center size=6.6
text 360 106 "11" center size=6.6
text 388 106 "10" center size=6.6
text 286 90.5 "00" right size=6.6
text 286 69.5 "01" right size=6.6
text 286 48.5 "11" right size=6.6
text 286 27.5 "10" right size=6.6
line 290 103.6 275 118.6 thin
text 286 115 "CD" left italic size=7.2
text 277 104 "AB" right italic size=7.2
pline 344.0 96.6 343.8 97.9 343.3 99.1 342.5 100.1 341.5 100.9 340.3 101.4 339.0 101.6 325.0 101.6 323.7 101.4 322.5 100.9 321.5 100.1 320.7 99.1 320.2 97.9 320.0 96.6 320.0 26.6 320.2 25.3 320.7 24.1 321.5 23.1 322.5 22.3 323.7 21.8 325.0 21.6 339.0 21.6 340.3 21.8 341.5 22.3 342.5 23.1 343.3 24.1 343.8 25.3 344.0 26.6 344.0 96.6 red
pline 322.0 106.6 322.0 91.6 322.2 90.3 322.7 89.1 323.5 88.1 324.5 87.3 325.7 86.8 327.0 86.6 365.0 86.6 366.3 86.8 367.5 87.3 368.5 88.1 369.3 89.1 369.8 90.3 370.0 91.6 370.0 106.6 blue
pline 370.0 16.6 370.0 31.6 369.8 32.9 369.3 34.1 368.5 35.1 367.5 35.9 366.3 36.4 365.0 36.6 327.0 36.6 325.7 36.4 324.5 35.9 323.5 35.1 322.7 34.1 322.2 32.9 322.0 31.6 322.0 16.6 blue
pline 367.5 50.1 367.3 51.4 366.8 52.6 366.0 53.6 365.0 54.4 363.8 54.9 362.5 55.1 329.5 55.1 328.2 54.9 327.0 54.4 326.0 53.6 325.2 52.6 324.7 51.4 324.5 50.1 324.5 31.1 324.7 29.8 325.2 28.6 326.0 27.6 327.0 26.8 328.2 26.3 329.5 26.1 362.5 26.1 363.8 26.3 365.0 26.8 366.0 27.6 366.8 28.6 367.3 29.8 367.5 31.1 367.5 50.1 gold
pline 341.0 30.6 340.8 31.9 340.3 33.1 339.5 34.1 338.5 34.9 337.3 35.4 336.0 35.6 300.0 35.6 298.7 35.4 297.5 34.9 296.5 34.1 295.7 33.1 295.2 31.9 295.0 30.6 295.0 29.6 295.2 28.3 295.7 27.1 296.5 26.1 297.5 25.3 298.7 24.8 300.0 24.6 336.0 24.6 337.3 24.8 338.5 25.3 339.5 26.1 340.3 27.1 340.8 28.3 341.0 29.6 341.0 30.6 navy
text 346 7 "Example 13: F = C′D + B′D + AD + AB′C′" center bold size=7.2
:::

# 1.9 NAND and NOR Implementation

Digital circuits are often built with NAND or NOR gates rather than with AND and OR gates, because these gates are easier to make and are the basic gates of all IC logic families.

## 1.9.1 Universal gates

A NAND gate is a **universal gate**: any logic circuit can be built with it alone. It is enough to show that AND, OR and NOT can be made from it. The same is true for NOR.

:::fig NOT, AND and OR made with only NAND gates and with only NOR gates
type: draw
size: 460 152.4
text 105 140.4 "NAND gates" center bold size=7.8
poly 100 111 114 111 115.7 111.2 117.4 111.6 119 112.3 120.4 113.3 121.7 114.6 122.7 116 123.4 117.6 123.8 119.3 124 121 123.8 122.7 123.4 124.4 122.7 126 121.7 127.4 120.4 128.7 119 129.7 117.4 130.4 115.7 130.8 114 131 100 131 fill=blue
circle 126.3 121 2.3 thin fill=white
pline 86.0 121 93.0 121 navy
pline 93.0 126 93.0 116 navy
line 93 126 100 126 navy
line 93 116 100 116 navy
dot 93 121
text 83 118.4 "x" right bold size=7.4
line 128.6 121 138.6 121 navy
text 141.6 118.4 "x′" left bold size=7.4
poly 60 77 74 77 75.7 77.2 77.4 77.6 79 78.3 80.4 79.3 81.7 80.6 82.7 82 83.4 83.6 83.8 85.3 84 87 83.8 88.7 83.4 90.4 82.7 92 81.7 93.4 80.4 94.7 79 95.7 77.4 96.4 75.7 96.8 74 97 60 97 fill=blue
circle 86.3 87 2.3 thin fill=white
line 44 92 60 92 navy
text 41 89.4 "x" right bold size=7.4
line 44 82 60 82 navy
text 41 79.4 "y" right bold size=7.4
line 88.6 87 104.6 87 navy
line 104.6 87 113 87 navy
poly 127 77 141 77 142.7 77.2 144.4 77.6 146 78.3 147.4 79.3 148.7 80.6 149.7 82 150.4 83.6 150.8 85.3 151 87 150.8 88.7 150.4 90.4 149.7 92 148.7 93.4 147.4 94.7 146 95.7 144.4 96.4 142.7 96.8 141 97 127 97 fill=blue
circle 153.3 87 2.3 thin fill=white
pline 113.0 87 120.0 87 navy
pline 120.0 92 120.0 82 navy
line 120 92 127 92 navy
line 120 82 127 82 navy
dot 120 87
text 110 84.4 "" right bold size=7.4
line 155.6 87 165.6 87 navy
text 168.6 84.4 "xy" left bold size=7.4
poly 60 41 74 41 75.7 41.2 77.4 41.6 79 42.3 80.4 43.3 81.7 44.6 82.7 46 83.4 47.6 83.8 49.3 84 51 83.8 52.7 83.4 54.4 82.7 56 81.7 57.4 80.4 58.7 79 59.7 77.4 60.4 75.7 60.8 74 61 60 61 fill=blue
circle 86.3 51 2.3 thin fill=white
pline 46.0 51 53.0 51 navy
pline 53.0 56 53.0 46 navy
line 53 56 60 56 navy
line 53 46 60 46 navy
dot 53 51
text 43 48.4 "x" right bold size=7.4
line 88.6 51 98.6 51 navy
poly 60 7 74 7 75.7 7.2 77.4 7.6 79 8.3 80.4 9.3 81.7 10.6 82.7 12 83.4 13.6 83.8 15.3 84 17 83.8 18.7 83.4 20.4 82.7 22 81.7 23.4 80.4 24.7 79 25.7 77.4 26.4 75.7 26.8 74 27 60 27 fill=blue
circle 86.3 17 2.3 thin fill=white
pline 46.0 17 53.0 17 navy
pline 53.0 22 53.0 12 navy
line 53 22 60 22 navy
line 53 12 60 12 navy
dot 53 17
text 43 14.4 "y" right bold size=7.4
line 88.6 17 98.6 17 navy
pline 98.6 51 115.0 51 115.0 39 127.0 39 navy
pline 98.6 17 115.0 17 115.0 29 127.0 29 navy
poly 127 24 141 24 142.7 24.2 144.4 24.6 146 25.3 147.4 26.3 148.7 27.6 149.7 29 150.4 30.6 150.8 32.3 151 34 150.8 35.7 150.4 37.4 149.7 39 148.7 40.4 147.4 41.7 146 42.7 144.4 43.4 142.7 43.8 141 44 127 44 fill=blue
circle 153.3 34 2.3 thin fill=white
line 155.6 34 167.6 34 navy
text 170.6 31.4 "x + y" left bold size=7.4
text 20 118.4 "NOT" center italic size=7
text 20 84.4 "AND" center italic size=7
text 20 31.4 "OR" center italic size=7
text 335 140.4 "NOR gates" center bold size=7.8
poly 330 131 332.4 130.9 334.8 130.8 337.2 130.4 339.6 129.8 342 129 344.4 127.9 346.8 126.6 349.2 125 351.6 123.2 354 121 354 121 351.6 118.8 349.2 117 346.8 115.4 344.4 114.1 342 113 339.6 112.2 337.2 111.6 334.8 111.2 332.4 111.1 330 111 332.2 113.5 333.8 116 334.7 118.5 335 121 334.7 123.5 333.8 126 332.2 128.5 fill=blue
line 330 126 333.8 126 navy
line 330 116 333.8 116 navy
circle 356.3 121 2.3 thin fill=white
pline 316.0 121 323.0 121 navy
pline 323.0 126 323.0 116 navy
line 323 126 330 126 navy
line 323 116 330 116 navy
dot 323 121
text 313 118.4 "x" right bold size=7.4
line 358.6 121 368.6 121 navy
text 371.6 118.4 "x′" left bold size=7.4
poly 290 97 292.4 96.9 294.8 96.8 297.2 96.4 299.6 95.8 302 95 304.4 93.9 306.8 92.6 309.2 91 311.6 89.2 314 87 314 87 311.6 84.8 309.2 83 306.8 81.4 304.4 80.1 302 79 299.6 78.2 297.2 77.6 294.8 77.2 292.4 77.1 290 77 292.2 79.5 293.8 82 294.7 84.5 295 87 294.7 89.5 293.8 92 292.2 94.5 fill=blue
line 290 92 293.8 92 navy
line 290 82 293.8 82 navy
circle 316.3 87 2.3 thin fill=white
line 274 92 290 92 navy
text 271 89.4 "x" right bold size=7.4
line 274 82 290 82 navy
text 271 79.4 "y" right bold size=7.4
line 318.6 87 334.6 87 navy
line 334.6 87 343 87 navy
poly 357 97 359.4 96.9 361.8 96.8 364.2 96.4 366.6 95.8 369 95 371.4 93.9 373.8 92.6 376.2 91 378.6 89.2 381 87 381 87 378.6 84.8 376.2 83 373.8 81.4 371.4 80.1 369 79 366.6 78.2 364.2 77.6 361.8 77.2 359.4 77.1 357 77 359.2 79.5 360.8 82 361.7 84.5 362 87 361.7 89.5 360.8 92 359.2 94.5 fill=blue
line 357 92 360.8 92 navy
line 357 82 360.8 82 navy
circle 383.3 87 2.3 thin fill=white
pline 343.0 87 350.0 87 navy
pline 350.0 92 350.0 82 navy
line 350 92 357 92 navy
line 350 82 357 82 navy
dot 350 87
text 340 84.4 "" right bold size=7.4
line 385.6 87 395.6 87 navy
text 398.6 84.4 "x + y" left bold size=7.4
poly 290 61 292.4 60.9 294.8 60.8 297.2 60.4 299.6 59.8 302 59 304.4 57.9 306.8 56.6 309.2 55 311.6 53.2 314 51 314 51 311.6 48.8 309.2 47 306.8 45.4 304.4 44.1 302 43 299.6 42.2 297.2 41.6 294.8 41.2 292.4 41.1 290 41 292.2 43.5 293.8 46 294.7 48.5 295 51 294.7 53.5 293.8 56 292.2 58.5 fill=blue
line 290 56 293.8 56 navy
line 290 46 293.8 46 navy
circle 316.3 51 2.3 thin fill=white
pline 276.0 51 283.0 51 navy
pline 283.0 56 283.0 46 navy
line 283 56 290 56 navy
line 283 46 290 46 navy
dot 283 51
text 273 48.4 "x" right bold size=7.4
line 318.6 51 328.6 51 navy
poly 290 27 292.4 26.9 294.8 26.8 297.2 26.4 299.6 25.8 302 25 304.4 23.9 306.8 22.6 309.2 21 311.6 19.2 314 17 314 17 311.6 14.8 309.2 13 306.8 11.4 304.4 10.1 302 9 299.6 8.2 297.2 7.6 294.8 7.2 292.4 7.1 290 7 292.2 9.5 293.8 12 294.7 14.5 295 17 294.7 19.5 293.8 22 292.2 24.5 fill=blue
line 290 22 293.8 22 navy
line 290 12 293.8 12 navy
circle 316.3 17 2.3 thin fill=white
pline 276.0 17 283.0 17 navy
pline 283.0 22 283.0 12 navy
line 283 22 290 22 navy
line 283 12 290 12 navy
dot 283 17
text 273 14.4 "y" right bold size=7.4
line 318.6 17 328.6 17 navy
pline 328.6 51 345.0 51 345.0 39 357.0 39 navy
pline 328.6 17 345.0 17 345.0 29 357.0 29 navy
poly 357 44 359.4 43.9 361.8 43.8 364.2 43.4 366.6 42.8 369 42 371.4 40.9 373.8 39.6 376.2 38 378.6 36.2 381 34 381 34 378.6 31.8 376.2 30 373.8 28.4 371.4 27.1 369 26 366.6 25.2 364.2 24.6 361.8 24.2 359.4 24.1 357 24 359.2 26.5 360.8 29 361.7 31.5 362 34 361.7 36.5 360.8 39 359.2 41.5 fill=blue
line 357 39 360.8 39 navy
line 357 29 360.8 29 navy
circle 383.3 34 2.3 thin fill=white
line 385.6 34 397.6 34 navy
text 400.6 31.4 "xy" left bold size=7.4
text 250 118.4 "NOT" center italic size=7
text 250 84.4 "OR" center italic size=7
text 250 31.4 "AND" center italic size=7
:::

| Operation | With NAND | With NOR |
|---|---|---|
| NOT | (xx)′ = x′ | (x + x)′ = x′ |
| AND | ((xy)′)′ = xy | (x′ + y′)′ = xy |
| OR | (x′y′)′ = x + y | ((x + y)′)′ = x + y |

By DeMorgan's theorem a NAND gate can be drawn in two ways: as **AND-invert**, (xyz)′, or as **invert-OR**, x′ + y′ + z′. A NOR gate can be drawn as **OR-invert**, (x + y + z)′, or as **invert-AND**, x′y′z′. The mixed use of both symbols makes the conversion easy, because two bubbles on the same line cancel.

:::fig Two graphic symbols for a NAND gate and two for a NOR gate
type: draw
size: 460 79
poly 46 31.6 62 31.6 64.1 31.8 66.1 32.3 68 33.2 69.7 34.4 71.2 35.9 72.4 37.6 73.3 39.5 73.8 41.5 74 43.6 73.8 45.7 73.3 47.7 72.4 49.6 71.2 51.3 69.7 52.8 68 54 66.1 54.9 64.1 55.4 62 55.6 46 55.6 fill=blue
circle 76.3 43.6 2.3 thin fill=white
line 28 52.2 46 52.2 navy
text 25 49.6 "x" right bold size=7.2
line 28 43.6 46 43.6 navy
text 25 41 "y" right bold size=7.2
line 28 35 46 35 navy
text 25 32.4 "z" right bold size=7.2
line 78.6 43.6 88.6 43.6 navy
text 58 19 "(xyz)′" center bold size=7.2
text 58 7 "AND-invert" center size=7
poly 158 55.6 160.8 55.5 163.6 55.3 166.4 54.8 169.2 54.1 172 53.2 174.8 51.9 177.6 50.3 180.4 48.4 183.2 46.2 186 43.6 186 43.6 183.2 41 180.4 38.8 177.6 36.9 174.8 35.3 172 34 169.2 33.1 166.4 32.4 163.6 31.9 160.8 31.7 158 31.6 160.2 34.6 161.8 37.6 162.7 40.6 163 43.6 162.7 46.6 161.8 49.6 160.2 52.6 fill=blue
circle 158.1 52.2 2.3 thin fill=white
circle 160.7 43.6 2.3 thin fill=white
circle 158.1 35 2.3 thin fill=white
line 140 52.2 155.8 52.2 navy
text 137 49.6 "x" right bold size=7.2
line 140 43.6 158.4 43.6 navy
text 137 41 "y" right bold size=7.2
line 140 35 155.8 35 navy
text 137 32.4 "z" right bold size=7.2
line 186 43.6 196 43.6 navy
text 170 19 "x′ + y′ + z′" center bold size=7.2
text 170 7 "invert-OR" center size=7
poly 272 55.6 274.8 55.5 277.6 55.3 280.4 54.8 283.2 54.1 286 53.2 288.8 51.9 291.6 50.3 294.4 48.4 297.2 46.2 300 43.6 300 43.6 297.2 41 294.4 38.8 291.6 36.9 288.8 35.3 286 34 283.2 33.1 280.4 32.4 277.6 31.9 274.8 31.7 272 31.6 274.2 34.6 275.8 37.6 276.7 40.6 277 43.6 276.7 46.6 275.8 49.6 274.2 52.6 fill=blue
line 272 52.2 274.4 52.2 navy
line 272 43.6 277 43.6 navy
line 272 35 274.4 35 navy
circle 302.3 43.6 2.3 thin fill=white
line 254 52.2 272 52.2 navy
text 251 49.6 "x" right bold size=7.2
line 254 43.6 272 43.6 navy
text 251 41 "y" right bold size=7.2
line 254 35 272 35 navy
text 251 32.4 "z" right bold size=7.2
line 304.6 43.6 314.6 43.6 navy
text 284 19 "(x + y + z)′" center bold size=7.2
text 284 7 "OR-invert" center size=7
poly 384 31.6 400 31.6 402.1 31.8 404.1 32.3 406 33.2 407.7 34.4 409.2 35.9 410.4 37.6 411.3 39.5 411.8 41.5 412 43.6 411.8 45.7 411.3 47.7 410.4 49.6 409.2 51.3 407.7 52.8 406 54 404.1 54.9 402.1 55.4 400 55.6 384 55.6 fill=blue
circle 381.7 52.2 2.3 thin fill=white
circle 381.7 43.6 2.3 thin fill=white
circle 381.7 35 2.3 thin fill=white
line 366 52.2 379.4 52.2 navy
text 363 49.6 "x" right bold size=7.2
line 366 43.6 379.4 43.6 navy
text 363 41 "y" right bold size=7.2
line 366 35 379.4 35 navy
text 363 32.4 "z" right bold size=7.2
line 412 43.6 422 43.6 navy
text 396 19 "x′y′z′" center bold size=7.2
text 396 7 "invert-AND" center size=7
text 104 67 "NAND" center bold size=7.6
text 330 67 "NOR" center bold size=7.6
:::

## 1.9.2 Two-level NAND circuits

A function in **sum of products** form is changed to NAND gates like this. Take F = AB + CD.

:::fig Three ways to draw F = AB + CD
type: draw
size: 460 89.6
poly 38 63.6 52 63.6 53.7 63.8 55.4 64.2 57 64.9 58.4 65.9 59.7 67.2 60.7 68.6 61.4 70.2 61.8 71.9 62 73.6 61.8 75.3 61.4 77 60.7 78.6 59.7 80 58.4 81.3 57 82.3 55.4 83 53.7 83.4 52 83.6 38 83.6 fill=blue
line 30 78.6 38 78.6 navy
text 27 76 "A" right bold size=7.4
line 30 68.6 38 68.6 navy
text 27 66 "B" right bold size=7.4
poly 38 23.6 52 23.6 53.7 23.8 55.4 24.2 57 24.9 58.4 25.9 59.7 27.2 60.7 28.6 61.4 30.2 61.8 31.9 62 33.6 61.8 35.3 61.4 37 60.7 38.6 59.7 40 58.4 41.3 57 42.3 55.4 43 53.7 43.4 52 43.6 38 43.6 fill=blue
line 30 38.6 38 38.6 navy
text 27 36 "C" right bold size=7.4
line 30 28.6 38 28.6 navy
text 27 26 "D" right bold size=7.4
pline 62.0 73.6 70.0 73.6 70.0 58.6 82.0 58.6 navy
pline 62.0 33.6 70.0 33.6 70.0 48.6 82.0 48.6 navy
poly 82 63.6 84.4 63.5 86.8 63.4 89.2 63 91.6 62.4 94 61.6 96.4 60.5 98.8 59.2 101.2 57.6 103.6 55.8 106 53.6 106 53.6 103.6 51.4 101.2 49.6 98.8 48 96.4 46.7 94 45.6 91.6 44.8 89.2 44.2 86.8 43.8 84.4 43.7 82 43.6 84.2 46.1 85.8 48.6 86.7 51.1 87 53.6 86.7 56.1 85.8 58.6 84.2 61.1 fill=blue
line 82 58.6 85.8 58.6 navy
line 82 48.6 85.8 48.6 navy
line 106 53.6 114 53.6 navy
text 116 51 "F" left bold size=7.4
text 70 7 "(a) AND-OR" center bold size=7.2
poly 188 63.6 202 63.6 203.7 63.8 205.4 64.2 207 64.9 208.4 65.9 209.7 67.2 210.7 68.6 211.4 70.2 211.8 71.9 212 73.6 211.8 75.3 211.4 77 210.7 78.6 209.7 80 208.4 81.3 207 82.3 205.4 83 203.7 83.4 202 83.6 188 83.6 fill=blue
circle 214.3 73.6 2.3 thin fill=white
line 180 78.6 188 78.6 navy
text 177 76 "A" right bold size=7.4
line 180 68.6 188 68.6 navy
text 177 66 "B" right bold size=7.4
poly 188 23.6 202 23.6 203.7 23.8 205.4 24.2 207 24.9 208.4 25.9 209.7 27.2 210.7 28.6 211.4 30.2 211.8 31.9 212 33.6 211.8 35.3 211.4 37 210.7 38.6 209.7 40 208.4 41.3 207 42.3 205.4 43 203.7 43.4 202 43.6 188 43.6 fill=blue
circle 214.3 33.6 2.3 thin fill=white
line 180 38.6 188 38.6 navy
text 177 36 "C" right bold size=7.4
line 180 28.6 188 28.6 navy
text 177 26 "D" right bold size=7.4
pline 216.6 73.6 220.0 73.6 220.0 58.6 231.2 58.6 navy
pline 216.6 33.6 220.0 33.6 220.0 48.6 231.2 48.6 navy
poly 232 63.6 234.4 63.5 236.8 63.4 239.2 63 241.6 62.4 244 61.6 246.4 60.5 248.8 59.2 251.2 57.6 253.6 55.8 256 53.6 256 53.6 253.6 51.4 251.2 49.6 248.8 48 246.4 46.7 244 45.6 241.6 44.8 239.2 44.2 236.8 43.8 234.4 43.7 232 43.6 234.2 46.1 235.8 48.6 236.7 51.1 237 53.6 236.7 56.1 235.8 58.6 234.2 61.1 fill=blue
circle 233.4 58.6 2.3 thin fill=white
circle 233.4 48.6 2.3 thin fill=white
line 256 53.6 264 53.6 navy
text 266 51 "F" left bold size=7.4
text 220 7 "(b) bubbles added" center bold size=7.2
poly 338 63.6 352 63.6 353.7 63.8 355.4 64.2 357 64.9 358.4 65.9 359.7 67.2 360.7 68.6 361.4 70.2 361.8 71.9 362 73.6 361.8 75.3 361.4 77 360.7 78.6 359.7 80 358.4 81.3 357 82.3 355.4 83 353.7 83.4 352 83.6 338 83.6 fill=blue
circle 364.3 73.6 2.3 thin fill=white
line 330 78.6 338 78.6 navy
text 327 76 "A" right bold size=7.4
line 330 68.6 338 68.6 navy
text 327 66 "B" right bold size=7.4
poly 338 23.6 352 23.6 353.7 23.8 355.4 24.2 357 24.9 358.4 25.9 359.7 27.2 360.7 28.6 361.4 30.2 361.8 31.9 362 33.6 361.8 35.3 361.4 37 360.7 38.6 359.7 40 358.4 41.3 357 42.3 355.4 43 353.7 43.4 352 43.6 338 43.6 fill=blue
circle 364.3 33.6 2.3 thin fill=white
line 330 38.6 338 38.6 navy
text 327 36 "C" right bold size=7.4
line 330 28.6 338 28.6 navy
text 327 26 "D" right bold size=7.4
pline 366.6 73.6 370.0 73.6 370.0 58.6 382.0 58.6 navy
pline 366.6 33.6 370.0 33.6 370.0 48.6 382.0 48.6 navy
poly 382 43.6 396 43.6 397.7 43.8 399.4 44.2 401 44.9 402.4 45.9 403.7 47.2 404.7 48.6 405.4 50.2 405.8 51.9 406 53.6 405.8 55.3 405.4 57 404.7 58.6 403.7 60 402.4 61.3 401 62.3 399.4 63 397.7 63.4 396 63.6 382 63.6 fill=blue
circle 408.3 53.6 2.3 thin fill=white
line 410.6 53.6 418.6 53.6 navy
text 420.6 51 "F" left bold size=7.4
text 370 7 "(c) only NAND gates" center bold size=7.2
:::

In (b) a bubble is put at both ends of each middle line. The two complements cancel, so F does not change. In (c) the invert-OR symbol is replaced by the normal NAND symbol: F = ((AB)′(CD)′)′ = AB + CD.

**Procedure for a two-level NAND circuit:**

1. Simplify the function in sum-of-products form.
2. Draw a NAND gate for each product term that has at least two literals. These are the first-level gates.
3. Draw one NAND gate in the second level, with the outputs of the first level as its inputs.
4. A term with a **single literal** needs an inverter in the first level. If the complement of the literal is available, connect the complement directly to the second-level gate.

:::note Example 14 (NAND implementation)
Implement F(A, B, C) = Σm(0, 1, 3, 4, 5) with NAND gates.
From the map (the same squares as in Example 6) F = B′ + A′C.
The term A′C needs a NAND gate with output (A′C)′. The single literal B′ goes to the second level as its complement, B.
**F = [B · (A′C)′]′ = B′ + A′C**. Only two NAND gates are needed, plus an inverter for A′.
:::

:::fig NAND circuit of Example 14
type: draw
size: 460 87
poly 50 41.6 76 41.6 76 63.6 50 63.6 thin fill=white
text 69.4 52.4 "0" right size=4.4
text 59 49 "1" center bold size=8
poly 76 41.6 102 41.6 102 63.6 76 63.6 thin fill=white
text 95.4 52.4 "1" right size=4.4
text 85 49 "1" center bold size=8
poly 102 41.6 128 41.6 128 63.6 102 63.6 thin fill=white
text 121.4 52.4 "3" right size=4.4
text 111 49 "1" center bold size=8
poly 128 41.6 154 41.6 154 63.6 128 63.6 thin fill=white
text 147.4 52.4 "2" right size=4.4
poly 50 19.6 76 19.6 76 41.6 50 41.6 thin fill=white
text 69.4 30.4 "4" right size=4.4
text 59 27 "1" center bold size=8
poly 76 19.6 102 19.6 102 41.6 76 41.6 thin fill=white
text 95.4 30.4 "5" right size=4.4
text 85 27 "1" center bold size=8
poly 102 19.6 128 19.6 128 41.6 102 41.6 thin fill=white
text 121.4 30.4 "7" right size=4.4
poly 128 19.6 154 19.6 154 41.6 128 41.6 thin fill=white
text 147.4 30.4 "6" right size=4.4
text 63 66 "00" center size=6.6
text 89 66 "01" center size=6.6
text 115 66 "11" center size=6.6
text 141 66 "10" center size=6.6
text 46 50 "0" right size=6.6
text 46 28 "1" right size=6.6
line 50 63.6 35 78.6 thin
text 46 75 "BC" left italic size=7.2
text 37 64 "A" right italic size=7.2
pline 99.5 56.1 99.3 57.4 98.8 58.6 98.0 59.6 97.0 60.4 95.8 60.9 94.5 61.1 57.5 61.1 56.2 60.9 55.0 60.4 54.0 59.6 53.2 58.6 52.7 57.4 52.5 56.1 52.5 27.1 52.7 25.8 53.2 24.6 54.0 23.6 55.0 22.8 56.2 22.3 57.5 22.1 94.5 22.1 95.8 22.3 97.0 22.8 98.0 23.6 98.8 24.6 99.3 25.8 99.5 27.1 99.5 56.1 red
pline 123.0 53.6 122.8 54.9 122.3 56.1 121.5 57.1 120.5 57.9 119.3 58.4 118.0 58.6 86.0 58.6 84.7 58.4 83.5 57.9 82.5 57.1 81.7 56.1 81.2 54.9 81.0 53.6 81.0 51.6 81.2 50.3 81.7 49.1 82.5 48.1 83.5 47.3 84.7 46.8 86.0 46.6 118.0 46.6 119.3 46.8 120.5 47.3 121.5 48.1 122.3 49.1 122.8 50.3 123.0 51.6 123.0 53.6 blue
text 102 7 "F = B′ + A′C" center bold size=7.2
poly 214 53.6 226 59.6 214 65.6 fill=blue
circle 228.3 59.6 2.3 thin fill=white
line 202 59.6 214 59.6 navy
text 199 57 "A" right bold size=7.4
poly 252 43.6 266 43.6 267.7 43.8 269.4 44.2 271 44.9 272.4 45.9 273.7 47.2 274.7 48.6 275.4 50.2 275.8 51.9 276 53.6 275.8 55.3 275.4 57 274.7 58.6 273.7 60 272.4 61.3 271 62.3 269.4 63 267.7 63.4 266 63.6 252 63.6 fill=blue
circle 278.3 53.6 2.3 thin fill=white
line 230.6 58.6 252 58.6 navy
line 202 48.6 252 48.6 navy
text 199 46 "C" right bold size=7.4
pline 280.6 53.6 302.0 53.6 302.0 48.6 320.0 48.6 navy
text 292 58 "(A′C)′" center size=6.8
pline 202.0 23.6 302.0 23.6 302.0 38.6 320.0 38.6 navy
text 199 21 "B" right bold size=7.4
poly 320 33.6 334 33.6 335.7 33.8 337.4 34.2 339 34.9 340.4 35.9 341.7 37.2 342.7 38.6 343.4 40.2 343.8 41.9 344 43.6 343.8 45.3 343.4 47 342.7 48.6 341.7 50 340.4 51.3 339 52.3 337.4 53 335.7 53.4 334 53.6 320 53.6 fill=blue
circle 346.3 43.6 2.3 thin fill=white
line 348.6 43.6 362.6 43.6 navy
text 365.6 41 "F = B′ + A′C" left bold size=7.4
:::

## 1.9.3 Multilevel NAND circuits

Procedure for changing a multilevel AND-OR diagram to NAND gates:

1. Change all **AND gates to NAND gates** with the AND-invert symbol.
2. Change all **OR gates to NAND gates** with the invert-OR symbol.
3. Check all the bubbles. For every bubble that is not cancelled by another bubble on the same line, add an inverter or complement the input literal.

:::note Example 15 (multilevel NAND)
Implement F = C(A + B) + DE with NAND gates.
The OR of A and B becomes an invert-OR gate. Its input bubbles are not cancelled, so A and B are applied as A′ and B′: (A′B′)′ = A + B. The output of this gate goes to an AND-invert gate with C, the pair D, E goes to another, and the last OR is an invert-OR gate. Their bubbles cancel.
**F = {[C · (A′B′)′]′ · (DE)′}′**, four NAND gates.
:::

:::fig Multilevel NAND circuit of Example 15
type: draw
size: 460 110.6
poly 70 84.6 84 84.6 85.7 84.8 87.4 85.2 89 85.9 90.4 86.9 91.7 88.2 92.7 89.6 93.4 91.2 93.8 92.9 94 94.6 93.8 96.3 93.4 98 92.7 99.6 91.7 101 90.4 102.3 89 103.3 87.4 104 85.7 104.4 84 104.6 70 104.6 fill=blue
circle 96.3 94.6 2.3 thin fill=white
line 54 99.6 70 99.6 navy
text 51 97 "A′" right bold size=7.4
line 54 89.6 70 89.6 navy
text 51 87 "B′" right bold size=7.4
line 98.6 94.6 114.6 94.6 navy
text 82 74 "(A′B′)′ = A + B" center size=6.8
pline 114.6 94.6 140.0 94.6 140.0 83.6 170.0 83.6 navy
pline 150.0 73.6 170.0 73.6 navy
text 147 71 "C" right bold size=7.4
poly 170 68.6 184 68.6 185.7 68.8 187.4 69.2 189 69.9 190.4 70.9 191.7 72.2 192.7 73.6 193.4 75.2 193.8 76.9 194 78.6 193.8 80.3 193.4 82 192.7 83.6 191.7 85 190.4 86.3 189 87.3 187.4 88 185.7 88.4 184 88.6 170 88.6 fill=blue
circle 196.3 78.6 2.3 thin fill=white
poly 170 8.6 184 8.6 185.7 8.8 187.4 9.2 189 9.9 190.4 10.9 191.7 12.2 192.7 13.6 193.4 15.2 193.8 16.9 194 18.6 193.8 20.3 193.4 22 192.7 23.6 191.7 25 190.4 26.3 189 27.3 187.4 28 185.7 28.4 184 28.6 170 28.6 fill=blue
circle 196.3 18.6 2.3 thin fill=white
line 150 23.6 170 23.6 navy
text 147 21 "D" right bold size=7.4
line 150 13.6 170 13.6 navy
text 147 11 "E" right bold size=7.4
line 198.6 18.6 218.6 18.6 navy
pline 198.6 78.6 246.0 78.6 246.0 53.6 270.0 53.6 navy
pline 218.6 18.6 246.0 18.6 246.0 43.6 270.0 43.6 navy
text 214 83 "[C(A + B)]′" left size=6.8
text 230 7 "(DE)′" center size=6.8
poly 270 38.6 284 38.6 285.7 38.8 287.4 39.2 289 39.9 290.4 40.9 291.7 42.2 292.7 43.6 293.4 45.2 293.8 46.9 294 48.6 293.8 50.3 293.4 52 292.7 53.6 291.7 55 290.4 56.3 289 57.3 287.4 58 285.7 58.4 284 58.6 270 58.6 fill=blue
circle 296.3 48.6 2.3 thin fill=white
line 298.6 48.6 312.6 48.6 navy
text 315.6 46 "F = C(A + B) + DE" left bold size=7.4
:::

## 1.9.4 NOR implementation

The NOR operation is the **dual** of NAND. A two-level NOR circuit needs the function in **product-of-sums** form. Each sum term becomes a first-level NOR gate, and one NOR gate in the second level combines them. A single literal goes to the second level complemented.

:::note Example 16 (NOR implementation)
Implement F = (A + B)(C + D)E with NOR gates.
**F = [(A + B)′ + (C + D)′ + E′]′**. Three NOR gates are used, with E applied as E′.
:::

:::fig NOR circuit of Example 16
type: draw
size: 460 101.6
poly 120 95.6 122.4 95.5 124.8 95.4 127.2 95 129.6 94.4 132 93.6 134.4 92.5 136.8 91.2 139.2 89.6 141.6 87.8 144 85.6 144 85.6 141.6 83.4 139.2 81.6 136.8 80 134.4 78.7 132 77.6 129.6 76.8 127.2 76.2 124.8 75.8 122.4 75.7 120 75.6 122.2 78.1 123.8 80.6 124.7 83.1 125 85.6 124.7 88.1 123.8 90.6 122.2 93.1 fill=blue
line 120 90.6 123.8 90.6 navy
line 120 80.6 123.8 80.6 navy
circle 146.3 85.6 2.3 thin fill=white
line 104 90.6 120 90.6 navy
text 101 88 "A" right bold size=7.4
line 104 80.6 120 80.6 navy
text 101 78 "B" right bold size=7.4
line 148.6 85.6 164.6 85.6 navy
poly 120 55.6 122.4 55.5 124.8 55.4 127.2 55 129.6 54.4 132 53.6 134.4 52.5 136.8 51.2 139.2 49.6 141.6 47.8 144 45.6 144 45.6 141.6 43.4 139.2 41.6 136.8 40 134.4 38.7 132 37.6 129.6 36.8 127.2 36.2 124.8 35.8 122.4 35.7 120 35.6 122.2 38.1 123.8 40.6 124.7 43.1 125 45.6 124.7 48.1 123.8 50.6 122.2 53.1 fill=blue
line 120 50.6 123.8 50.6 navy
line 120 40.6 123.8 40.6 navy
circle 146.3 45.6 2.3 thin fill=white
line 104 50.6 120 50.6 navy
text 101 48 "C" right bold size=7.4
line 104 40.6 120 40.6 navy
text 101 38 "D" right bold size=7.4
line 148.6 45.6 164.6 45.6 navy
pline 164.6 85.6 200.0 85.6 200.0 55 230.0 55 navy
pline 164.6 45.6 230.0 45.6 navy
pline 104.0 9.6 200.0 9.6 200.0 36.2 230.0 36.2 navy
text 101 7 "E′" right bold size=7.4
text 182 89 "(A + B)′" center size=6.8
text 182 49 "(C + D)′" center size=6.8
poly 230 58.6 232.8 58.5 235.6 58.3 238.4 57.8 241.2 57 244 56 246.8 54.6 249.6 52.9 252.4 50.8 255.2 48.4 258 45.6 258 45.6 255.2 42.8 252.4 40.4 249.6 38.3 246.8 36.6 244 35.2 241.2 34.2 238.4 33.4 235.6 32.9 232.8 32.7 230 32.6 232.2 35.8 233.8 39.1 234.7 42.4 235 45.6 234.7 48.8 233.8 52.1 232.2 55.4 fill=blue
line 230 55 232.4 55 navy
line 230 45.6 235 45.6 navy
line 230 36.2 232.4 36.2 navy
circle 260.3 45.6 2.3 thin fill=white
line 262.6 45.6 278 45.6 navy
text 281 43 "F = (A + B)(C + D)E" left bold size=7.4
:::

| Point | NAND circuit | NOR circuit |
|---|---|---|
| Starting form | Sum of products | Product of sums |
| Squares combined in the map | 1s | 0s |
| Replaces | AND-OR | OR-AND |
| Single literal at level 2 | Complemented | Complemented |

:::note Common mistakes in this module
- A K-map is numbered 00, 01, **11, 10**. Writing 00, 01, 10, 11 puts the minterms into wrong squares.
- In the product-of-sums method, grouping the 0s gives **F′**. Do not forget to take the complement at the end.
- A group must have 1, 2, 4, 8 or 16 squares. A group of 3 or 6 is never allowed.
- Use a don't-care only if it makes a group larger. It must not be covered for its own sake.
- NAND and NOR are not associative: (x ↓ y) ↓ z is not the three-input NOR.
- Fan-out is about the output of a gate, and fan-in is the number of its inputs. Check the high state and the low state, and take the smaller value.
:::

# 1.10 Practice (with answers)

:::panel
1. **Simplify A + A′B + A′B′C.** A + A′(B + B′C) = A + A′(B + C) = A + B + C.
2. **Simplify (x′y′ + z)′ + z + xy + wz.** (x + y)z′ + z + xy = x + y + z.
3. **Find the complement of F = xy′ + x′y.** (x′ + y)(x + y′) = xy + x′y′.
4. **F(A, B, C, D) = Σm(0, 1, 4, 5, 10, 11, 14, 15).** F = A′C′ + AC.
5. **F(A, B, C, D) = Σm(0, 2, 4, 6, 8, 10).** F = A′D′ + B′D′.
6. **F(w, x, y, z) = Σm(1, 3, 7, 11, 15), d = Σm(0, 2, 5).** F = yz + w′z (or yz + w′x′).
7. **How many NAND gates make a two-input XOR if only x and y are available?** Four: with t = (xy)′, F = [(xt)′(yt)′]′.
8. **Write Σm(0, 2, 5, 6) of three variables as a product of maxterms.** ΠM(1, 3, 4, 7).
9. **How many squares does a term of one literal cover in a four-variable map?** Eight.
10. **V_{OH} = 2.7 V, V_{IH} = 2.0 V, V_{OL} = 0.5 V, V_{IL} = 0.8 V. Find the noise margins.** High state 0.7 V, low state 0.3 V.
11. **F′ = AB + C′D. Write F as a product of sums.** F = (A′ + B′)(C + D′).
12. **What is the product-of-sums form of F(x, y, z) = Σm(0, 1, 2, 3, 5, 7)?** The 0s are 4 and 6, so F′ = xz′ and F = x′ + z.
:::

# Quick Revision

:::panel
- Binary logic: AND, OR, NOT. Truth table with 2^{n} rows.
- Duality: interchange + and ·, and 0 and 1.
- DeMorgan: (x + y)′ = x′y′ and (xy)′ = x′ + y′. Absorption: x + xy = x. x + x′y = x + y.
- Complement of a function = dual with each literal complemented.
- Minterm: all variables, 1 for one row. Maxterm: M_{j} = m_{j}′.
- NAND and NOR are universal, commutative, but not associative. XOR is an odd function.
- K-map: order 00, 01, 11, 10. Groups of 1, 2, 4, 8, 16. Edges and corners are neighbours.
- Essential prime implicant: the only one that covers some minterm.
- Don't-care X: take as 1 only if it makes a larger group.
- SOP gives NAND-NAND; POS gives NOR-NOR.
- Levels of integration: SSI, MSI, LSI, VLSI. Families: TTL, ECL, MOS, CMOS.
- Fan-out, fan-in, power dissipation, propagation delay, noise margin.
- POS: group the 0s, write F′, then complement with DeMorgan.
:::

# 1.11 Important Exam Questions

:::panel
1. Explain binary logic with the truth tables and symbols of the AND, OR and NOT operations.
2. State and prove DeMorgan's theorems and the absorption theorem.
3. State the postulates and theorems of Boolean algebra. What is the duality principle?
4. Simplify Boolean expressions using theorems, and find the complement of a function.
5. Explain the digital logic gates with symbols, expressions and truth tables. Why is NOR not associative?
6. What is a K-map? Simplify F(A, B, C, D) = Σm(0, 1, 2, 5, 6, 7, 8, 9, 10, 14).
7. Define prime implicant and essential prime implicant with an example.
8. What are don't-care conditions? Simplify F(A, B, C, D) = Σm(1, 3, 5, 8, 9, 11, 15) + d(2, 13).
9. Simplify a function in both SOP and POS forms and draw the circuits.
10. Show that NAND and NOR are universal gates. Implement a function with only NAND gates and with only NOR gates.
11. What is an integrated circuit? Explain the levels of integration and the digital logic families.
12. Define fan-out, fan-in, power dissipation, propagation delay and noise margin.
13. Explain product-of-sums simplification with an example, and draw the OR-AND and the NOR circuits.
:::
