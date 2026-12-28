---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 1
title: Principles of Combinational Logic
syllabus: Principles of combinational logic - definition of combinational logic, canonical forms, generation of switching equations from truth tables, Karnaugh maps up to 4 variables, Quine-McCluskey minimization technique, Quine-McCluskey using don't care terms.
---

# 1.1 Combinational Logic

A digital system works with signals that have only two values, **0** and **1**. Its logic circuits are of two kinds:

| Combinational circuit | Sequential circuit |
|---|---|
| The outputs depend only on the **present inputs** | The outputs depend on the present inputs **and on the past** (the stored state) |
| No memory, no feedback | Has memory elements (flip-flops) |
| Made of logic gates only | Made of gates and flip-flops, usually with a clock |
| Example: adder, decoder, multiplexer | Example: counter, shift register |

:::panel
A combinational circuit is a circuit of logic gates whose outputs at any time are determined only by the inputs at that time.
:::

:::fig Block diagram of a combinational circuit
type: draw
size: 460 57
poly 165 7 295 7 295 51 165 51 thin fill=blue
text 230 26.3 "Combinational circuit" center bold size=7.6
line 110 13 165 13 navy
line 110 23.6 165 23.6 navy
line 110 34.2 165 34.2 navy
line 110 44.8 165 44.8 navy
line 295 13 350 13 navy
line 295 23.6 350 23.6 navy
line 295 34.2 350 34.2 navy
line 295 44.8 350 44.8 navy
text 105 26.4 "n inputs" right size=7.6
text 355 26.4 "m outputs" left size=7.6
:::

For n input variables there are **2^{n}** input combinations. For each of them every output has one value. The circuit can be described by a **truth table** or by m Boolean (switching) functions.

**Design steps**

1. State the problem in words and find the number of inputs and outputs.
2. Give a letter symbol to each input and output.
3. Write the truth table.
4. Write the switching equation of each output.
5. Simplify the equations (Boolean algebra, Karnaugh map or Quine-McCluskey method).
6. Draw the logic diagram and test it.

## 1.1.1 Logic gates and the laws of Boolean algebra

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

| Law | OR form | AND form |
|---|---|---|
| Identity | A + 0 = A | A · 1 = A |
| Null | A + 1 = 1 | A · 0 = 0 |
| Idempotent | A + A = A | A · A = A |
| Complement | A + A′ = 1 | A · A′ = 0 |
| Commutative | A + B = B + A | AB = BA |
| Associative | A + (B + C) = (A + B) + C | A(BC) = (AB)C |
| Distributive | A + BC = (A + B)(A + C) | A(B + C) = AB + AC |
| Absorption | A + AB = A | A(A + B) = A |
| DeMorgan | (A + B)′ = A′B′ | (AB)′ = A′ + B′ |
| **Combining** | **AB + AB′ = A** | (A + B)(A + B′) = A |

The last law is the basis of both simplification methods: two terms that differ in **one variable only** can be combined, and that variable disappears.

# 1.2 Canonical Forms

**Definitions**

- **Literal:** a variable or its complement, for example A or A′.
- **Product term:** literals joined by AND, for example AB′C. **Sum term:** literals joined by OR, for example A + B′.
- **Sum of products (SOP):** product terms joined by OR: AB + A′C.
- **Product of sums (POS):** sum terms joined by AND: (A + B)(A′ + C).
- **Minterm** m_{i}: a product term that contains **every** variable once. It is 1 for exactly one input combination.
- **Maxterm** M_{i}: a sum term that contains **every** variable once. It is 0 for exactly one input combination.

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

In a **minterm** a variable is primed when its value is **0**. In a **maxterm** a variable is primed when its value is **1**. Each maxterm is the complement of the minterm with the same number: **M_{i} = m_{i}′**.

:::panel
Canonical sum of products (canonical SOP): the sum of all minterms for which F = 1: F = Σm(...)
Canonical product of sums (canonical POS): the product of all maxterms for which F = 0: F = ΠM(...)
:::

**Conversion**

- Between the two forms: the numbers that are missing in one form are the numbers of the other form. F = Σm(1, 3, 6) for three variables is F = ΠM(0, 2, 4, 5, 7).
- Complement: F′ = Σm of the missing numbers. For the same F: F′ = Σm(0, 2, 4, 5, 7).
- **SOP to canonical SOP:** multiply each term with (X + X′) for every missing variable X.
- **POS to canonical POS:** add XX′ to each term for every missing variable X, then use X + YZ = (X + Y)(X + Z).

:::note Example 1 (SOP to canonical SOP)
Write F(A, B, C) = A + B′C in canonical form.
A = A(B + B′)(C + C′) = ABC + ABC′ + AB′C + AB′C′. B′C = (A + A′)B′C = AB′C + A′B′C.
F = ABC + ABC′ + AB′C + AB′C′ + A′B′C = **Σm(1, 4, 5, 6, 7) = ΠM(0, 2, 3)**.
:::

:::note Example 2 (POS to canonical POS)
Write F(A, B, C) = (A + B′)(B + C) in canonical form.
A + B′ = A + B′ + CC′ = (A + B′ + C)(A + B′ + C′) = M_{2}M_{3}.
B + C = AA′ + B + C = (A + B + C)(A′ + B + C) = M_{0}M_{4}.
F = **ΠM(0, 2, 3, 4) = Σm(1, 5, 6, 7)**.
:::

# 1.3 Generation of Switching Equations from Truth Tables

**From the 1s of the output:** write one **minterm** for every row in which F = 1 and join them by OR.

**From the 0s of the output:** write one **maxterm** for every row in which F = 0 and join them by AND.

:::note Example 3 (majority circuit)
Three judges vote with A, B and C. The output F is 1 when two or more vote yes. Find the switching equations.

| A B C | F | Term | A B C | F | Term |
|---|---|---|---|---|---|
| 0 0 0 | 0 | M_{0} | 1 0 0 | 0 | M_{4} |
| 0 0 1 | 0 | M_{1} | 1 0 1 | 1 | m_{5} |
| 0 1 0 | 0 | M_{2} | 1 1 0 | 1 | m_{6} |
| 0 1 1 | 1 | m_{3} | 1 1 1 | 1 | m_{7} |

Canonical SOP: F = A′BC + AB′C + ABC′ + ABC = **Σm(3, 5, 6, 7)**.
Canonical POS: F = (A + B + C)(A + B + C′)(A + B′ + C)(A′ + B + C) = **ΠM(0, 1, 2, 4)**.
Simplified (section 1.4): F = AB + BC + AC.
:::

:::note Example 4 (car alarm)
The alarm F of a car sounds when the ignition is on (A = 1) and the door is open (B = 1) or the seat belt is not fastened (C = 1). Find F.
F = 1 for A = 1 with B = 1 or C = 1: rows 101, 110, 111. F = AB′C + ABC′ + ABC = **Σm(5, 6, 7) = AB + AC = A(B + C)**.
:::

:::note Example 5 (prime number detector)
A 4-bit number N = ABCD (A is the most significant bit) is applied to a circuit. F = 1 when N is a prime number. Write the canonical equation.
The prime numbers from 0 to 15 are 2, 3, 5, 7, 11 and 13. So F(A, B, C, D) = **Σm(2, 3, 5, 7, 11, 13)**
= A′B′CD′ + A′B′CD + A′BC′D + A′BCD + AB′CD + ABC′D.
:::

:::note Example 6 (two outputs)
A full adder adds three bits A, B, C. The sum S is 1 when the number of 1s is odd, the carry K when two or more bits are 1.
S = **Σm(1, 2, 4, 7)** = A′B′C + A′BC′ + AB′C′ + ABC = A ⊕ B ⊕ C. K = **Σm(3, 5, 6, 7)** = AB + BC + AC.
:::

# 1.4 Karnaugh Maps

A **Karnaugh map** (K-map) is a truth table drawn as a figure with squares. Each square is one minterm. The rows and columns are numbered in **Gray code** (00, 01, 11, 10), so that neighbours differ in **one variable only**. Two neighbour squares with 1 can be combined.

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

**Neighbours also exist across the edges:** the left and the right column are neighbours, and so are the top and the bottom row. The four corners of a four-variable map form one group.

| Number of squares in the group | Literals (3 variables) | Literals (4 variables) |
|---|---|---|
| 1 | 3 | 4 |
| 2 (pair) | 2 | 3 |
| 4 (quad) | 1 | 2 |
| 8 (octet) | 0 (F = 1) | 1 |
| 16 | – | 0 (F = 1) |

**Rules for grouping**

1. Put a 1 in the square of every minterm of the function.
2. The number of squares in a group must be a **power of 2** (1, 2, 4, 8, 16) and the group must be a rectangle.
3. Make every group **as large as possible**.
4. Every 1 must be in at least one group. A 1 can be used in more than one group.
5. Use **as few groups** as possible. Leave out a group when all of its 1s are already covered.
6. For each group write the variables that **do not change** in it: with value 0 as X′, with value 1 as X. Join the terms by OR.

**Definitions:** an **implicant** is any group of 1s. A **prime implicant** is a group that cannot be made larger. An **essential prime implicant** covers at least one 1 that no other prime implicant covers; it must be in the answer.

:::note Example 7 (three variables)
Simplify F(A, B, C) = Σm(0, 2, 4, 5, 6).
The squares 0, 2, 4, 6 (left and right column) form a quad: only C = 0 is constant: **C′**. The squares 4 and 5 form a pair: A = 1, B = 0: **AB′**.
**F = C′ + AB′**.
:::

:::note Example 8 (four variables)
Simplify F(A, B, C, D) = Σm(0, 1, 4, 5, 8, 9, 11, 15).
Squares 0, 1, 4, 5: A = 0, C = 0: **A′C′**. Squares 0, 1, 8, 9 (top and bottom row): B = 0, C = 0: **B′C′**. Squares 11 and 15: A = 1, C = 1, D = 1: **ACD**.
**F = A′C′ + B′C′ + ACD**. All three are essential.
:::

:::fig Maps of Example 7 (left) and Example 8 (right)
type: draw
size: 460 119
poly 50 61.6 80 61.6 80 83.6 50 83.6 thin fill=white
text 73.4 72.4 "0" right size=4.4
text 61 69 "1" center bold size=8
poly 80 61.6 110 61.6 110 83.6 80 83.6 thin fill=white
text 103.4 72.4 "1" right size=4.4
poly 110 61.6 140 61.6 140 83.6 110 83.6 thin fill=white
text 133.4 72.4 "3" right size=4.4
poly 140 61.6 170 61.6 170 83.6 140 83.6 thin fill=white
text 163.4 72.4 "2" right size=4.4
text 151 69 "1" center bold size=8
poly 50 39.6 80 39.6 80 61.6 50 61.6 thin fill=white
text 73.4 50.4 "4" right size=4.4
text 61 47 "1" center bold size=8
poly 80 39.6 110 39.6 110 61.6 80 61.6 thin fill=white
text 103.4 50.4 "5" right size=4.4
text 91 47 "1" center bold size=8
poly 110 39.6 140 39.6 140 61.6 110 61.6 thin fill=white
text 133.4 50.4 "7" right size=4.4
poly 140 39.6 170 39.6 170 61.6 140 61.6 thin fill=white
text 163.4 50.4 "6" right size=4.4
text 151 47 "1" center bold size=8
text 65 86 "00" center size=6.6
text 95 86 "01" center size=6.6
text 125 86 "11" center size=6.6
text 155 86 "10" center size=6.6
text 46 70 "0" right size=6.6
text 46 48 "1" right size=6.6
line 50 83.6 35 98.6 thin
text 46 95 "BC" left italic size=7.2
text 37 84 "A" right italic size=7.2
pline 173.0 81.1 147.5 81.1 146.2 80.9 145.0 80.4 144.0 79.6 143.2 78.6 142.7 77.4 142.5 76.1 142.5 47.1 142.7 45.8 143.2 44.6 144.0 43.6 145.0 42.8 146.2 42.3 147.5 42.1 173.0 42.1 red
pline 47.0 42.1 72.5 42.1 73.8 42.3 75.0 42.8 76.0 43.6 76.8 44.6 77.3 45.8 77.5 47.1 77.5 76.1 77.3 77.4 76.8 78.6 76.0 79.6 75.0 80.4 73.8 80.9 72.5 81.1 47.0 81.1 red
pline 105.0 51.6 104.8 52.9 104.3 54.1 103.5 55.1 102.5 55.9 101.3 56.4 100.0 56.6 60.0 56.6 58.7 56.4 57.5 55.9 56.5 55.1 55.7 54.1 55.2 52.9 55.0 51.6 55.0 49.6 55.2 48.3 55.7 47.1 56.5 46.1 57.5 45.3 58.7 44.8 60.0 44.6 100.0 44.6 101.3 44.8 102.5 45.3 103.5 46.1 104.3 47.1 104.8 48.3 105.0 49.6 105.0 51.6 blue
text 110 27 "F = C′ + AB′" center bold size=7.2
poly 270 76.6 300 76.6 300 95.6 270 95.6 thin fill=white
text 293.4 84.4 "0" right size=4.4
text 281 82.5 "1" center bold size=8
poly 300 76.6 330 76.6 330 95.6 300 95.6 thin fill=white
text 323.4 84.4 "1" right size=4.4
text 311 82.5 "1" center bold size=8
poly 330 76.6 360 76.6 360 95.6 330 95.6 thin fill=white
text 353.4 84.4 "3" right size=4.4
poly 360 76.6 390 76.6 390 95.6 360 95.6 thin fill=white
text 383.4 84.4 "2" right size=4.4
poly 270 57.6 300 57.6 300 76.6 270 76.6 thin fill=white
text 293.4 65.4 "4" right size=4.4
text 281 63.5 "1" center bold size=8
poly 300 57.6 330 57.6 330 76.6 300 76.6 thin fill=white
text 323.4 65.4 "5" right size=4.4
text 311 63.5 "1" center bold size=8
poly 330 57.6 360 57.6 360 76.6 330 76.6 thin fill=white
text 353.4 65.4 "7" right size=4.4
poly 360 57.6 390 57.6 390 76.6 360 76.6 thin fill=white
text 383.4 65.4 "6" right size=4.4
poly 270 38.6 300 38.6 300 57.6 270 57.6 thin fill=white
text 293.4 46.4 "12" right size=4.4
poly 300 38.6 330 38.6 330 57.6 300 57.6 thin fill=white
text 323.4 46.4 "13" right size=4.4
poly 330 38.6 360 38.6 360 57.6 330 57.6 thin fill=white
text 353.4 46.4 "15" right size=4.4
text 341 44.5 "1" center bold size=8
poly 360 38.6 390 38.6 390 57.6 360 57.6 thin fill=white
text 383.4 46.4 "14" right size=4.4
poly 270 19.6 300 19.6 300 38.6 270 38.6 thin fill=white
text 293.4 27.4 "8" right size=4.4
text 281 25.5 "1" center bold size=8
poly 300 19.6 330 19.6 330 38.6 300 38.6 thin fill=white
text 323.4 27.4 "9" right size=4.4
text 311 25.5 "1" center bold size=8
poly 330 19.6 360 19.6 360 38.6 330 38.6 thin fill=white
text 353.4 27.4 "11" right size=4.4
text 341 25.5 "1" center bold size=8
poly 360 19.6 390 19.6 390 38.6 360 38.6 thin fill=white
text 383.4 27.4 "10" right size=4.4
text 285 98 "00" center size=6.6
text 315 98 "01" center size=6.6
text 345 98 "11" center size=6.6
text 375 98 "10" center size=6.6
text 266 83.5 "00" right size=6.6
text 266 64.5 "01" right size=6.6
text 266 45.5 "11" right size=6.6
text 266 26.5 "10" right size=6.6
line 270 95.6 255 110.6 thin
text 266 107 "CD" left italic size=7.2
text 257 96 "AB" right italic size=7.2
pline 327.5 88.1 327.3 89.4 326.8 90.6 326.0 91.6 325.0 92.4 323.8 92.9 322.5 93.1 277.5 93.1 276.2 92.9 275.0 92.4 274.0 91.6 273.2 90.6 272.7 89.4 272.5 88.1 272.5 65.1 272.7 63.8 273.2 62.6 274.0 61.6 275.0 60.8 276.2 60.3 277.5 60.1 322.5 60.1 323.8 60.3 325.0 60.8 326.0 61.6 326.8 62.6 327.3 63.8 327.5 65.1 327.5 88.1 red
pline 275.0 98.6 275.0 86.6 275.2 85.3 275.7 84.1 276.5 83.1 277.5 82.3 278.7 81.8 280.0 81.6 320.0 81.6 321.3 81.8 322.5 82.3 323.5 83.1 324.3 84.1 324.8 85.3 325.0 86.6 325.0 98.6 blue
pline 325.0 16.6 325.0 28.6 324.8 29.9 324.3 31.1 323.5 32.1 322.5 32.9 321.3 33.4 320.0 33.6 280.0 33.6 278.7 33.4 277.5 32.9 276.5 32.1 275.7 31.1 275.2 29.9 275.0 28.6 275.0 16.6 blue
pline 357.5 50.1 357.3 51.4 356.8 52.6 356.0 53.6 355.0 54.4 353.8 54.9 352.5 55.1 337.5 55.1 336.2 54.9 335.0 54.4 334.0 53.6 333.2 52.6 332.7 51.4 332.5 50.1 332.5 27.1 332.7 25.8 333.2 24.6 334.0 23.6 335.0 22.8 336.2 22.3 337.5 22.1 352.5 22.1 353.8 22.3 355.0 22.8 356.0 23.6 356.8 24.6 357.3 25.8 357.5 27.1 357.5 50.1 gold
text 330 7 "F = A′C′ + B′C′ + ACD" center bold size=7.2
:::

## 1.4.1 Simplification of maxterm equations (POS)

To get a simplified product of sums, group the **0s**. This gives F′ as a sum of products. Then DeMorgan's theorem gives F. The sum term can also be read directly: a constant variable with value **0** is written as X, with value **1** as X′.

:::note Example 9 (product of sums)
Simplify F(A, B, C, D) = ΠM(2, 3, 6, 7, 10, 12, 13, 14).
Groups of 0s: 2, 3, 6, 7: A′C. 2, 6, 10, 14: CD′. 12, 13: ABC′.
F′ = A′C + CD′ + ABC′. **F = (A + C′)(C′ + D)(A′ + B′ + C)**.
This is the same function as in Example 8. The SOP form needs 7 literals and the POS form also 7. In general, compare both forms and build the cheaper one.
:::

## 1.4.2 Incompletely specified functions: don't-care terms

Sometimes an input combination **never occurs**, or its output does not matter. Its output is a **don't care**, written as X or d. For example, a BCD digit never has the values 1010 to 1111. In the map an X may be taken as **1 if it makes a group larger**, otherwise as 0. A group that contains only Xs is not needed.

:::note Example 10 (don't cares)
Simplify F(A, B, C, D) = Σm(2, 3, 4, 5, 13, 15) + Σd(8, 9, 10, 11).
Squares 2, 3, 10, 11: **B′C**. Squares 9, 11, 13, 15: **AD**. Squares 4 and 5: **A′BC′**.
**F = B′C + AD + A′BC′**. The Xs 9, 10 and 11 are used as 1 and 8 as 0.
:::

:::fig Maps of Example 10 (left) and Example 11 (right)
type: draw
size: 460 119
poly 50 76.6 80 76.6 80 95.6 50 95.6 thin fill=white
text 73.4 84.4 "0" right size=4.4
poly 80 76.6 110 76.6 110 95.6 80 95.6 thin fill=white
text 103.4 84.4 "1" right size=4.4
poly 110 76.6 140 76.6 140 95.6 110 95.6 thin fill=white
text 133.4 84.4 "3" right size=4.4
text 121 82.5 "1" center bold size=8
poly 140 76.6 170 76.6 170 95.6 140 95.6 thin fill=white
text 163.4 84.4 "2" right size=4.4
text 151 82.5 "1" center bold size=8
poly 50 57.6 80 57.6 80 76.6 50 76.6 thin fill=white
text 73.4 65.4 "4" right size=4.4
text 61 63.5 "1" center bold size=8
poly 80 57.6 110 57.6 110 76.6 80 76.6 thin fill=white
text 103.4 65.4 "5" right size=4.4
text 91 63.5 "1" center bold size=8
poly 110 57.6 140 57.6 140 76.6 110 76.6 thin fill=white
text 133.4 65.4 "7" right size=4.4
poly 140 57.6 170 57.6 170 76.6 140 76.6 thin fill=white
text 163.4 65.4 "6" right size=4.4
poly 50 38.6 80 38.6 80 57.6 50 57.6 thin fill=white
text 73.4 46.4 "12" right size=4.4
poly 80 38.6 110 38.6 110 57.6 80 57.6 thin fill=white
text 103.4 46.4 "13" right size=4.4
text 91 44.5 "1" center bold size=8
poly 110 38.6 140 38.6 140 57.6 110 57.6 thin fill=white
text 133.4 46.4 "15" right size=4.4
text 121 44.5 "1" center bold size=8
poly 140 38.6 170 38.6 170 57.6 140 57.6 thin fill=white
text 163.4 46.4 "14" right size=4.4
poly 50 19.6 80 19.6 80 38.6 50 38.6 thin fill=white
text 73.4 27.4 "8" right size=4.4
text 61 25.5 "X" center bold size=8
poly 80 19.6 110 19.6 110 38.6 80 38.6 thin fill=white
text 103.4 27.4 "9" right size=4.4
text 91 25.5 "X" center bold size=8
poly 110 19.6 140 19.6 140 38.6 110 38.6 thin fill=white
text 133.4 27.4 "11" right size=4.4
text 121 25.5 "X" center bold size=8
poly 140 19.6 170 19.6 170 38.6 140 38.6 thin fill=white
text 163.4 27.4 "10" right size=4.4
text 151 25.5 "X" center bold size=8
text 65 98 "00" center size=6.6
text 95 98 "01" center size=6.6
text 125 98 "11" center size=6.6
text 155 98 "10" center size=6.6
text 46 83.5 "00" right size=6.6
text 46 64.5 "01" right size=6.6
text 46 45.5 "11" right size=6.6
text 46 26.5 "10" right size=6.6
line 50 95.6 35 110.6 thin
text 46 107 "CD" left italic size=7.2
text 37 96 "AB" right italic size=7.2
pline 112.5 98.6 112.5 84.1 112.7 82.8 113.2 81.6 114.0 80.6 115.0 79.8 116.2 79.3 117.5 79.1 162.5 79.1 163.8 79.3 165.0 79.8 166.0 80.6 166.8 81.6 167.3 82.8 167.5 84.1 167.5 98.6 red
pline 167.5 16.6 167.5 31.1 167.3 32.4 166.8 33.6 166.0 34.6 165.0 35.4 163.8 35.9 162.5 36.1 117.5 36.1 116.2 35.9 115.0 35.4 114.0 34.6 113.2 33.6 112.7 32.4 112.5 31.1 112.5 16.6 red
pline 135.5 48.1 135.3 49.4 134.8 50.6 134.0 51.6 133.0 52.4 131.8 52.9 130.5 53.1 89.5 53.1 88.2 52.9 87.0 52.4 86.0 51.6 85.2 50.6 84.7 49.4 84.5 48.1 84.5 29.1 84.7 27.8 85.2 26.6 86.0 25.6 87.0 24.8 88.2 24.3 89.5 24.1 130.5 24.1 131.8 24.3 133.0 24.8 134.0 25.6 134.8 26.6 135.3 27.8 135.5 29.1 135.5 48.1 blue
pline 107.5 69.1 107.3 70.4 106.8 71.6 106.0 72.6 105.0 73.4 103.8 73.9 102.5 74.1 57.5 74.1 56.2 73.9 55.0 73.4 54.0 72.6 53.2 71.6 52.7 70.4 52.5 69.1 52.5 65.1 52.7 63.8 53.2 62.6 54.0 61.6 55.0 60.8 56.2 60.3 57.5 60.1 102.5 60.1 103.8 60.3 105.0 60.8 106.0 61.6 106.8 62.6 107.3 63.8 107.5 65.1 107.5 69.1 gold
text 110 7 "F = B′C + AD + A′BC′" center bold size=7.2
poly 270 76.6 300 76.6 300 95.6 270 95.6 thin fill=white
text 293.4 84.4 "0" right size=4.4
poly 300 76.6 330 76.6 330 95.6 300 95.6 thin fill=white
text 323.4 84.4 "1" right size=4.4
poly 330 76.6 360 76.6 360 95.6 330 95.6 thin fill=white
text 353.4 84.4 "3" right size=4.4
text 341 82.5 "1" center bold size=8
poly 360 76.6 390 76.6 390 95.6 360 95.6 thin fill=white
text 383.4 84.4 "2" right size=4.4
poly 270 57.6 300 57.6 300 76.6 270 76.6 thin fill=white
text 293.4 65.4 "4" right size=4.4
poly 300 57.6 330 57.6 330 76.6 300 76.6 thin fill=white
text 323.4 65.4 "5" right size=4.4
poly 330 57.6 360 57.6 360 76.6 330 76.6 thin fill=white
text 353.4 65.4 "7" right size=4.4
poly 360 57.6 390 57.6 390 76.6 360 76.6 thin fill=white
text 383.4 65.4 "6" right size=4.4
text 371 63.5 "1" center bold size=8
poly 270 38.6 300 38.6 300 57.6 270 57.6 thin fill=white
text 293.4 46.4 "12" right size=4.4
text 281 44.5 "X" center bold size=8
poly 300 38.6 330 38.6 330 57.6 300 57.6 thin fill=white
text 323.4 46.4 "13" right size=4.4
text 311 44.5 "X" center bold size=8
poly 330 38.6 360 38.6 360 57.6 330 57.6 thin fill=white
text 353.4 46.4 "15" right size=4.4
text 341 44.5 "X" center bold size=8
poly 360 38.6 390 38.6 390 57.6 360 57.6 thin fill=white
text 383.4 46.4 "14" right size=4.4
text 371 44.5 "X" center bold size=8
poly 270 19.6 300 19.6 300 38.6 270 38.6 thin fill=white
text 293.4 27.4 "8" right size=4.4
poly 300 19.6 330 19.6 330 38.6 300 38.6 thin fill=white
text 323.4 27.4 "9" right size=4.4
text 311 25.5 "1" center bold size=8
poly 330 19.6 360 19.6 360 38.6 330 38.6 thin fill=white
text 353.4 27.4 "11" right size=4.4
text 341 25.5 "X" center bold size=8
poly 360 19.6 390 19.6 390 38.6 360 38.6 thin fill=white
text 383.4 27.4 "10" right size=4.4
text 371 25.5 "X" center bold size=8
text 285 98 "00" center size=6.6
text 315 98 "01" center size=6.6
text 345 98 "11" center size=6.6
text 375 98 "10" center size=6.6
text 266 83.5 "00" right size=6.6
text 266 64.5 "01" right size=6.6
text 266 45.5 "11" right size=6.6
text 266 26.5 "10" right size=6.6
line 270 95.6 255 110.6 thin
text 266 107 "CD" left italic size=7.2
text 257 96 "AB" right italic size=7.2
pline 357.5 50.1 357.3 51.4 356.8 52.6 356.0 53.6 355.0 54.4 353.8 54.9 352.5 55.1 307.5 55.1 306.2 54.9 305.0 54.4 304.0 53.6 303.2 52.6 302.7 51.4 302.5 50.1 302.5 27.1 302.7 25.8 303.2 24.6 304.0 23.6 305.0 22.8 306.2 22.3 307.5 22.1 352.5 22.1 353.8 22.3 355.0 22.8 356.0 23.6 356.8 24.6 357.3 25.8 357.5 27.1 357.5 50.1 red
pline 387.5 69.1 387.3 70.4 386.8 71.6 386.0 72.6 385.0 73.4 383.8 73.9 382.5 74.1 367.5 74.1 366.2 73.9 365.0 73.4 364.0 72.6 363.2 71.6 362.7 70.4 362.5 69.1 362.5 46.1 362.7 44.8 363.2 43.6 364.0 42.6 365.0 41.8 366.2 41.3 367.5 41.1 382.5 41.1 383.8 41.3 385.0 41.8 386.0 42.6 386.8 43.6 387.3 44.8 387.5 46.1 387.5 69.1 blue
pline 335.0 98.6 335.0 86.6 335.2 85.3 335.7 84.1 336.5 83.1 337.5 82.3 338.7 81.8 340.0 81.6 350.0 81.6 351.3 81.8 352.5 82.3 353.5 83.1 354.3 84.1 354.8 85.3 355.0 86.6 355.0 98.6 gold
pline 355.0 16.6 355.0 28.6 354.8 29.9 354.3 31.1 353.5 32.1 352.5 32.9 351.3 33.4 350.0 33.6 340.0 33.6 338.7 33.4 337.5 32.9 336.5 32.1 335.7 31.1 335.2 29.9 335.0 28.6 335.0 16.6 gold
text 330 7 "F = AD + BCD′ + B′CD" center bold size=7.2
:::

:::note Example 11 (BCD input)
A circuit has a BCD digit ABCD as input. F = 1 when the digit is 3, 6 or 9. Simplify F.
F = Σm(3, 6, 9) + Σd(10, 11, 12, 13, 14, 15).
9, 11, 13, 15: **AD**. 6, 14: **BCD′**. 3, 11: **B′CD**. **F = AD + BCD′ + B′CD**. Without the don't cares every term would need four literals.
:::

**Logic diagram.** Each product term is an AND gate, and one OR gate joins them. An inverter gives each complement.

:::fig Logic diagram of F = A′C′ + B′C′ + ACD
type: draw
size: 460 124.4
text 60 112.4 "A" center bold size=7.6
line 60 109 60 7 navy
dot 60 103
pline 60.0 103 76.0 103 76.0 99 navy
poly 71 99 81 99 76 89 fill=blue
circle 76 87 2.3 thin fill=white
line 76 84.5 76 7 navy
text 92 112.4 "B" center bold size=7.6
line 92 109 92 7 navy
dot 92 103
pline 92.0 103 108.0 103 108.0 99 navy
poly 103 99 113 99 108 89 fill=blue
circle 108 87 2.3 thin fill=white
line 108 84.5 108 7 navy
text 124 112.4 "C" center bold size=7.6
line 124 109 124 7 navy
dot 124 103
pline 124.0 103 140.0 103 140.0 99 navy
poly 135 99 145 99 140 89 fill=blue
circle 140 87 2.3 thin fill=white
line 140 84.5 140 7 navy
text 156 112.4 "D" center bold size=7.6
line 156 109 156 7 navy
poly 220 69 236 69 237.7 69.2 239.4 69.6 241 70.3 242.4 71.3 243.7 72.6 244.7 74 245.4 75.6 245.8 77.3 246 79 245.8 80.7 245.4 82.4 244.7 84 243.7 85.4 242.4 86.7 241 87.7 239.4 88.4 237.7 88.8 236 89 220 89 fill=blue
line 76 84 220 84 navy
dot 76 84
line 140 74 220 74 navy
dot 140 74
poly 220 41 236 41 237.7 41.2 239.4 41.6 241 42.3 242.4 43.3 243.7 44.6 244.7 46 245.4 47.6 245.8 49.3 246 51 245.8 52.7 245.4 54.4 244.7 56 243.7 57.4 242.4 58.7 241 59.7 239.4 60.4 237.7 60.8 236 61 220 61 fill=blue
line 108 56 220 56 navy
dot 108 56
line 140 46 220 46 navy
dot 140 46
poly 220 9 234 9 236.1 9.2 238.1 9.7 240 10.6 241.7 11.8 243.2 13.3 244.4 15 245.3 16.9 245.8 18.9 246 21 245.8 23.1 245.3 25.1 244.4 27 243.2 28.7 241.7 30.2 240 31.4 238.1 32.3 236.1 32.8 234 33 220 33 fill=blue
line 60 29.6 220 29.6 navy
dot 60 29.6
line 124 21 220 21 navy
dot 124 21
line 156 12.4 220 12.4 navy
dot 156 12.4
poly 330 66 333 65.9 336 65.6 339 65.1 342 64.2 345 63 348 61.4 351 59.4 354 57 357 54.2 360 51 360 51 357 47.8 354 45 351 42.6 348 40.6 345 39 342 37.8 339 36.9 336 36.4 333 36.1 330 36 332.2 39.8 333.8 43.5 334.7 47.2 335 51 334.7 54.8 333.8 58.5 332.2 62.2 fill=blue
line 330 61.8 332.4 61.8 navy
line 330 51 335 51 navy
line 330 40.2 332.4 40.2 navy
pline 246.0 79 300.0 79 300.0 61.8 330.0 61.8 navy
pline 246.0 51 330.0 51 navy
pline 246.0 21 300.0 21 300.0 40.2 330.0 40.2 navy
text 273 83.4 "A′C′" center size=7
text 273 55.4 "B′C′" center size=7
text 273 25.4 "ACD" center size=7
line 360 51 384 51 navy
text 388 48.4 "F" left bold size=7.6
:::

**Limits of the K-map:** the groups are found by eye, so the result depends on the skill of the designer. Above four (at most six) variables the map is difficult to use, and it cannot be programmed easily.

# 1.5 Quine-McCluskey Minimization

The **Quine-McCluskey method** (tabulation method) is a **systematic** method. It works for any number of variables and can be programmed on a computer. It uses the law AB + AB′ = A again and again.

**Algorithm**

1. Write all the minterms as binary numbers and arrange them in **groups by the number of 1s**.
2. Compare each term of a group with each term of the **next** group. If they differ in **one bit only**, combine them: write the new term with a dash (–) in that position. Mark both terms as combined.
3. Repeat step 2 with the new table. Now two terms can be combined only if their **dashes are in the same position** and they differ in one other bit. Continue until nothing can be combined.
4. All terms that were **not combined** are the **prime implicants**.
5. Make the **prime implicant chart**: one row for each prime implicant, one column for each minterm. Put × where the prime implicant covers the minterm.
6. A column with only **one ×** shows an **essential prime implicant**. Take it and remove all the minterms that it covers.
7. Cover the remaining minterms with the smallest number of the simplest prime implicants.

:::note Example 12 (Quine-McCluskey method)
Simplify F(A, B, C, D) = Σm(0, 2, 3, 4, 6, 7, 9, 11, 13) with the Quine-McCluskey method.

**Table 1: minterms**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 0 | 0 | 0 0 0 0 | yes |
| 1 | 2 | 0 0 1 0 | yes |
|  | 4 | 0 1 0 0 | yes |
| 2 | 3 | 0 0 1 1 | yes |
|  | 6 | 0 1 1 0 | yes |
|  | 9 | 1 0 0 1 | yes |
| 3 | 7 | 0 1 1 1 | yes |
|  | 11 | 1 0 1 1 | yes |
|  | 13 | 1 1 0 1 | yes |

**Table 2: pairs**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 0 | 0, 2 | 0 0 – 0 | yes |
|  | 0, 4 | 0 – 0 0 | yes |
| 1 | 2, 3 | 0 0 1 – | yes |
|  | 2, 6 | 0 – 1 0 | yes |
|  | 4, 6 | 0 1 – 0 | yes |
| 2 | 3, 7 | 0 – 1 1 | yes |
|  | 3, 11 | – 0 1 1 | **no, prime implicant** |
|  | 6, 7 | 0 1 1 – | yes |
|  | 9, 11 | 1 0 – 1 | **no, prime implicant** |
|  | 9, 13 | 1 – 0 1 | **no, prime implicant** |

**Table 3: quads**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 0 | 0, 2, 4, 6 | 0 – – 0 | **no, prime implicant** |
| 1 | 2, 3, 6, 7 | 0 – 1 – | **no, prime implicant** |

No further combination is possible. The same quad is found twice, for example from (0, 2) + (4, 6) and from (0, 4) + (2, 6); it is written once.
**Prime implicants:** A′D′ (0, 2, 4, 6), A′C (2, 3, 6, 7), B′CD (3, 11), AB′D (9, 11), AC′D (9, 13).

**Prime implicant chart** ((E) = essential)

| Prime implicant | Minterms | 0 | 2 | 3 | 4 | 6 | 7 | 9 | 11 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|
| **A′D′** (E) | 0, 2, 4, 6 | × | × |  | × | × |  |  |  |  |
| **A′C** (E) | 2, 3, 6, 7 |  | × | × |  | × | × |  |  |  |
| B′CD | 3, 11 |  |  | × |  |  |  |  | × |  |
| AB′D | 9, 11 |  |  |  |  |  |  | × | × |  |
| **AC′D** (E) | 9, 13 |  |  |  |  |  |  | × |  | × |

Columns 0 and 4 have one × (A′D′), column 7 has one × (A′C), column 13 has one × (AC′D). These three are essential and cover 0, 2, 3, 4, 6, 7, 9, 13. Only **11** remains. It is covered by B′CD or by AB′D, both with three literals.
**F = A′D′ + A′C + AC′D + B′CD** or F = A′D′ + A′C + AC′D + AB′D.
:::

## 1.5.1 Quine-McCluskey with don't-care terms

- The don't-care terms are **included in the tables** together with the minterms. They help to make larger groups.
- They are **left out of the columns of the chart**, because they need not be covered.

:::note Example 13 (with don't cares)
Simplify F(A, B, C, D) = Σm(2, 3, 7, 9, 11, 13) + Σd(1, 10, 15).

**Table 1: minterms and don't cares**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 1 | 1 | 0 0 0 1 | yes |
|  | 2 | 0 0 1 0 | yes |
| 2 | 3 | 0 0 1 1 | yes |
|  | 9 | 1 0 0 1 | yes |
|  | 10 | 1 0 1 0 | yes |
| 3 | 7 | 0 1 1 1 | yes |
|  | 11 | 1 0 1 1 | yes |
|  | 13 | 1 1 0 1 | yes |
| 4 | 15 | 1 1 1 1 | yes |

**Table 2: pairs**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 1 | 1, 3 | 0 0 – 1 | yes |
|  | 1, 9 | – 0 0 1 | yes |
|  | 2, 3 | 0 0 1 – | yes |
|  | 2, 10 | – 0 1 0 | yes |
| 2 | 3, 7 | 0 – 1 1 | yes |
|  | 3, 11 | – 0 1 1 | yes |
|  | 9, 11 | 1 0 – 1 | yes |
|  | 9, 13 | 1 – 0 1 | yes |
|  | 10, 11 | 1 0 1 – | yes |
| 3 | 7, 15 | – 1 1 1 | yes |
|  | 11, 15 | 1 – 1 1 | yes |
|  | 13, 15 | 1 1 – 1 | yes |

**Table 3: quads**

| Group (number of 1s) | Minterms | A B C D | Combined? |
|---|---|---|---|
| 1 | 1, 3, 9, 11 | – 0 – 1 | **no, prime implicant** |
|  | 2, 3, 10, 11 | – 0 1 – | **no, prime implicant** |
| 2 | 3, 7, 11, 15 | – – 1 1 | **no, prime implicant** |
|  | 9, 11, 13, 15 | 1 – – 1 | **no, prime implicant** |

**Prime implicant chart** (only the minterms 2, 3, 7, 9, 11, 13)

| Prime implicant | Minterms | 2 | 3 | 7 | 9 | 11 | 13 |
|---|---|---|---|---|---|---|---|
| B′D | 1, 3, 9, 11 |  | × |  | × | × |  |
| **B′C** (E) | 2, 3, 10, 11 | × | × |  |  | × |  |
| **CD** (E) | 3, 7, 11, 15 |  | × | × |  | × |  |
| **AD** (E) | 9, 11, 13, 15 |  |  |  | × | × | × |

Column 2 has only B′C, column 7 only CD, column 13 only AD. The three essential prime implicants cover all the minterms. B′D is not needed.
**F = B′C + CD + AD**.
:::

:::fig Check of Example 13 with a K-map: F = B′C + CD + AD
type: draw
size: 460 119
poly 160 76.6 190 76.6 190 95.6 160 95.6 thin fill=white
text 183.4 84.4 "0" right size=4.4
poly 190 76.6 220 76.6 220 95.6 190 95.6 thin fill=white
text 213.4 84.4 "1" right size=4.4
text 201 82.5 "X" center bold size=8
poly 220 76.6 250 76.6 250 95.6 220 95.6 thin fill=white
text 243.4 84.4 "3" right size=4.4
text 231 82.5 "1" center bold size=8
poly 250 76.6 280 76.6 280 95.6 250 95.6 thin fill=white
text 273.4 84.4 "2" right size=4.4
text 261 82.5 "1" center bold size=8
poly 160 57.6 190 57.6 190 76.6 160 76.6 thin fill=white
text 183.4 65.4 "4" right size=4.4
poly 190 57.6 220 57.6 220 76.6 190 76.6 thin fill=white
text 213.4 65.4 "5" right size=4.4
poly 220 57.6 250 57.6 250 76.6 220 76.6 thin fill=white
text 243.4 65.4 "7" right size=4.4
text 231 63.5 "1" center bold size=8
poly 250 57.6 280 57.6 280 76.6 250 76.6 thin fill=white
text 273.4 65.4 "6" right size=4.4
poly 160 38.6 190 38.6 190 57.6 160 57.6 thin fill=white
text 183.4 46.4 "12" right size=4.4
poly 190 38.6 220 38.6 220 57.6 190 57.6 thin fill=white
text 213.4 46.4 "13" right size=4.4
text 201 44.5 "1" center bold size=8
poly 220 38.6 250 38.6 250 57.6 220 57.6 thin fill=white
text 243.4 46.4 "15" right size=4.4
text 231 44.5 "X" center bold size=8
poly 250 38.6 280 38.6 280 57.6 250 57.6 thin fill=white
text 273.4 46.4 "14" right size=4.4
poly 160 19.6 190 19.6 190 38.6 160 38.6 thin fill=white
text 183.4 27.4 "8" right size=4.4
poly 190 19.6 220 19.6 220 38.6 190 38.6 thin fill=white
text 213.4 27.4 "9" right size=4.4
text 201 25.5 "1" center bold size=8
poly 220 19.6 250 19.6 250 38.6 220 38.6 thin fill=white
text 243.4 27.4 "11" right size=4.4
text 231 25.5 "1" center bold size=8
poly 250 19.6 280 19.6 280 38.6 250 38.6 thin fill=white
text 273.4 27.4 "10" right size=4.4
text 261 25.5 "X" center bold size=8
text 175 98 "00" center size=6.6
text 205 98 "01" center size=6.6
text 235 98 "11" center size=6.6
text 265 98 "10" center size=6.6
text 156 83.5 "00" right size=6.6
text 156 64.5 "01" right size=6.6
text 156 45.5 "11" right size=6.6
text 156 26.5 "10" right size=6.6
line 160 95.6 145 110.6 thin
text 156 107 "CD" left italic size=7.2
text 147 96 "AB" right italic size=7.2
pline 222.5 98.6 222.5 84.1 222.7 82.8 223.2 81.6 224.0 80.6 225.0 79.8 226.2 79.3 227.5 79.1 272.5 79.1 273.8 79.3 275.0 79.8 276.0 80.6 276.8 81.6 277.3 82.8 277.5 84.1 277.5 98.6 red
pline 277.5 16.6 277.5 31.1 277.3 32.4 276.8 33.6 276.0 34.6 275.0 35.4 273.8 35.9 272.5 36.1 227.5 36.1 226.2 35.9 225.0 35.4 224.0 34.6 223.2 33.6 222.7 32.4 222.5 31.1 222.5 16.6 red
pline 245.5 86.1 245.3 87.4 244.8 88.6 244.0 89.6 243.0 90.4 241.8 90.9 240.5 91.1 229.5 91.1 228.2 90.9 227.0 90.4 226.0 89.6 225.2 88.6 224.7 87.4 224.5 86.1 224.5 29.1 224.7 27.8 225.2 26.6 226.0 25.6 227.0 24.8 228.2 24.3 229.5 24.1 240.5 24.1 241.8 24.3 243.0 24.8 244.0 25.6 244.8 26.6 245.3 27.8 245.5 29.1 245.5 86.1 blue
pline 243.5 46.1 243.3 47.4 242.8 48.6 242.0 49.6 241.0 50.4 239.8 50.9 238.5 51.1 201.5 51.1 200.2 50.9 199.0 50.4 198.0 49.6 197.2 48.6 196.7 47.4 196.5 46.1 196.5 31.1 196.7 29.8 197.2 28.6 198.0 27.6 199.0 26.8 200.2 26.3 201.5 26.1 238.5 26.1 239.8 26.3 241.0 26.8 242.0 27.6 242.8 28.6 243.3 29.8 243.5 31.1 243.5 46.1 gold
text 220 7 "F = B′C + CD + AD" center bold size=7.2
:::

## 1.5.2 Comparison of the two methods

| Point | Karnaugh map | Quine-McCluskey |
|---|---|---|
| Type | Graphical, by eye | Tabular, step by step |
| Number of variables | Easy up to 4, possible up to 6 | Any number |
| Speed by hand | Quick for few variables | Long |
| Computer program | Difficult | Easy |
| Danger of errors | A larger group can be missed | No prime implicant is missed, but the tables are long |
| Don't cares | Used when they help | Included in the tables, not in the chart |

# 1.6 Laboratory: Simplify and Realize with Verilog

**Aim:** simplify F(A, B, C, D) = Σm(0, 1, 4, 5, 8, 9, 11, 15) and realize it with a Verilog program.

The K-map gives F = A′C′ + B′C′ + ACD (Example 8).

```
module sop_function (output F, input A, B, C, D);
  assign F = (~A & ~C) | (~B & ~C) | (A & C & D);
endmodule
```

The test bench applies all 16 input combinations:

```
module sop_function_tb;
  reg  [3:0] x;
  wire F;
  sop_function U1 (F, x[3], x[2], x[1], x[0]);
  initial begin
    x = 0;
    repeat (15) #10 x = x + 1;
    #10 $finish;
  end
  initial $monitor ("ABCD = %b   F = %b", x, F);
endmodule
```

**Result:** F = 1 for ABCD = 0, 1, 4, 5, 8, 9, 11 and 15, and F = 0 for all others.

# 1.7 Practice (with answers)

:::panel
1. Write F(A, B, C) = AB + C′ as a sum of minterms. (**Σm(0, 2, 4, 6, 7)**)
2. F(A, B, C) = Σm(1, 3, 4, 6). Give the canonical POS and simplify. (**ΠM(0, 2, 5, 7); A′C + AC′**)
3. Simplify F(A, B, C) = Σm(0, 1, 2, 3, 4, 6). (**A′ + C′**)
4. Simplify F(A, B, C, D) = Σm(0, 2, 8, 10). (**B′D′**, the four corners)
5. Simplify F(A, B, C, D) = Σm(1, 3, 5, 7, 9). (**A′D + B′C′D**)
6. Simplify F(A, B, C, D) = Σm(4, 5, 6, 7, 9, 12, 13, 14, 15). (**B + AC′D**)
7. Simplify F(A, B, C) = Σm(1, 2, 5, 6). (**B′C + BC′ = B ⊕ C**)
8. Find F(A, B, C, D) = Σm(1, 4, 7, 10, 13) + Σd(5, 14, 15) with the Quine-McCluskey method. (**BD + ACD′ + A′BC′ + A′C′D**)
9. How many minterms does a function of 5 variables have at most? (**32**)
10. How many literals has a quad in a four-variable map? (**2**)
:::

# 1.8 Quick Revision

:::panel
**Combinational logic:** outputs depend only on the present inputs, no memory.
**Minterm:** 1 in one row, variable primed when it is 0. **Maxterm:** 0 in one row, variable primed when it is 1. M_{i} = m_{i}′.
**Canonical forms:** F = Σm(rows with 1) = ΠM(rows with 0).
**K-map:** Gray code order, groups of 1, 2, 4, 8, 16, as large and as few as possible, edges are neighbours. A group of 2^{k} squares removes k variables.
**POS:** group the 0s, then take the complement.
**Don't care:** use X as 1 only when it makes a group larger.
**Quine-McCluskey:** group by number of 1s, combine terms with one different bit, terms not combined = prime implicants, chart, essential prime implicants, cover the rest.
:::

# 1.9 Important Exam Questions

:::panel
1. Define combinational logic. Compare combinational and sequential circuits.
2. Define literal, minterm, maxterm, canonical SOP and canonical POS with examples.
3. Convert a given SOP and a given POS expression into canonical form.
4. Write the truth table and the switching equations for a given problem (majority circuit, prime number detector).
5. State the rules for grouping in a K-map. Define implicant, prime implicant and essential prime implicant.
6. Simplify a four-variable function with a K-map in SOP and in POS form. Draw the logic diagram.
7. What are don't-care conditions? Simplify a function with don't cares.
8. Explain the steps of the Quine-McCluskey method.
9. Simplify a function with the Quine-McCluskey method and a prime implicant chart.
10. Simplify a function with don't-care terms with the Quine-McCluskey method.
11. Compare the K-map and the Quine-McCluskey method.
12. Write a Verilog program and a test bench for a simplified Boolean function.
:::
