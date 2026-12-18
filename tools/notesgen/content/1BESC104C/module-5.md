---
code: 1BESC104C
subject: Introduction to Electronics and Communication Engineering
scheme: VTU 2025 Scheme
module: 5
title: Boolean Algebra, Logic Circuits and Combinational Logic
syllabus: Boolean algebra and logic circuits: binary numbers, number base conversion (binary, decimal, octal and hexadecimal and vice versa), complements (1's and 2's), basic definitions, basic theorems and properties of Boolean algebra, Boolean functions, canonical and standard forms, digital logic gates. Combinational logic: introduction, design procedure, adders: half adder, full adder. (Text: M. Morris Mano, Digital Logic and Computer Design, Pearson)
---

# 5.1 Binary Numbers and Number Systems

Digital systems represent all information with **two states**: ON/OFF, high/low voltage, 1/0. The natural number system for them is the **binary (base-2)** system. Because long binary numbers are hard for people to read, **octal (base-8)** and **hexadecimal (base-16)** are used as shorthand.

In a number system of **base (radix) r**, a number is a string of digits, and each digit is multiplied by a power of r according to its position:

**(a_{n} ... a_{1} a_{0} . a_{−1} a_{−2} ...)_{r} = a_{n}r^{n} + ... + a_{1}r + a_{0} + a_{−1}r^{−1} + a_{−2}r^{−2} + ...**

| System | Base | Digits | Example |
|---|---|---|---|
| Binary | 2 | 0, 1 | 1011 |
| Octal | 8 | 0 to 7 | 375 |
| Decimal | 10 | 0 to 9 | 925 |
| Hexadecimal | 16 | 0 to 9, A (10), B (11), C (12), D (13), E (14), F (15) | 3FA |

A binary digit is a **bit**; 4 bits form a **nibble**; 8 bits a **byte**. In binary, the weights are powers of 2: ... 16, 8, 4, 2, 1 . 1/2, 1/4, 1/8 ...

# 5.2 Number Base Conversions

## 5.2.1 Any base to decimal

Multiply each digit by its positional weight and add.

:::note Example 1 (to decimal)
Convert (a) (1011.101)_{2} (b) (127.4)_{8} (c) (3A6)_{16} to decimal.
(a) 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 + 1 × 0.5 + 0 × 0.25 + 1 × 0.125 = **11.625**.
(b) 1 × 64 + 2 × 8 + 7 × 1 + 4 × (1/8) = 64 + 16 + 7 + 0.5 = **87.5**.
(c) 3 × 256 + 10 × 16 + 6 × 1 = 768 + 160 + 6 = **934**.
:::

## 5.2.2 Decimal to any base

- **Integer part:** divide repeatedly by the base r; the **remainders**, read from the **last to the first**, give the digits.
- **Fraction part:** multiply repeatedly by r; the **integer parts** of the products, read from the **first to the last**, give the digits.

:::note Example 2 (decimal to binary)
Convert (41.6875)_{10} to binary.
Integer: 41/2 = 20 r 1; 20/2 = 10 r 0; 10/2 = 5 r 0; 5/2 = 2 r 1; 2/2 = 1 r 0; 1/2 = 0 r 1. Reading upwards: 101001.
Fraction: 0.6875 × 2 = 1.375 (1); 0.375 × 2 = 0.75 (0); 0.75 × 2 = 1.5 (1); 0.5 × 2 = 1.0 (1). Reading downwards: .1011.
(41.6875)_{10} = **(101001.1011)_{2}**.
:::

:::note Example 3 (decimal to octal and hexadecimal)
Convert (153)_{10} to octal and to hexadecimal.
Octal: 153/8 = 19 r 1; 19/8 = 2 r 3; 2/8 = 0 r 2 ⇒ **(231)_{8}**. Check: 2 × 64 + 3 × 8 + 1 = 153.
Hexadecimal: 153/16 = 9 r 9; 9/16 = 0 r 9 ⇒ **(99)_{16}**. Check: 9 × 16 + 9 = 153.
:::

## 5.2.3 Binary to octal and hexadecimal (and back)

Since 8 = 2^{3} and 16 = 2^{4}, each octal digit corresponds to exactly **3 bits** and each hexadecimal digit to **4 bits**. Group the bits **from the binary point outwards** (leftwards for the integer, rightwards for the fraction), adding zeros at the ends if needed, and replace each group by its digit. To convert back, replace each octal digit by 3 bits or each hex digit by 4 bits.

:::note Example 4 (binary, octal and hexadecimal)
Convert (1101011.101)_{2} to octal and hexadecimal, and check in decimal.
Octal (groups of 3): 001 101 011 . 101 = **(153.5)_{8}**.
Hexadecimal (groups of 4): 0110 1011 . 1010 = **(6B.A)_{16}**.
Check: (1101011.101)_{2} = 107.625; (153.5)_{8} = 64 + 40 + 3 + 0.625 = 107.625; (6B.A)_{16} = 96 + 11 + 10/16 = 107.625.
:::

:::note Example 5 (one number in all bases)
Express 250 in binary, octal and hexadecimal.
250 = 128 + 64 + 32 + 16 + 8 + 2 = **(11111010)_{2}**; grouping in 3s: 011 111 010 = **(372)_{8}**; in 4s: 1111 1010 = **(FA)_{16}**.
:::

# 5.3 Complements

**Complements** are used in digital computers to represent negative numbers and to perform **subtraction by addition**, which simplifies the hardware.

- **1's complement** of a binary number: **change every 0 to 1 and every 1 to 0** (subtract each bit from 1). Example: 1's complement of 1011000 is **0100111**.
- **2's complement:** add 1 to the 1's complement. Equivalent quick rule: copy the bits from the right **up to and including the first 1**, then complement all the remaining bits. Example: 2's complement of 1011000 is 0100111 + 1 = **0101000**.

**Subtraction using 2's complement (M − N):** add M to the 2's complement of N. If an **end carry** is produced, **discard it**: the result is positive. If there is **no end carry**, the result is **negative**: take the 2's complement of the sum and put a minus sign.

(With **1's complement**, the end carry is added back to the result (**end-around carry**); without an end carry, the result is negative and equal to the 1's complement of the sum.)

:::note Example 6 (2's complement subtraction)
Using 2's complement, find (a) 1010100 − 1000011 (b) 1000011 − 1010100.
(a) M = 1010100 (84), N = 1000011 (67). 2's complement of N = 0111101.
1010100 + 0111101 = **1**0010001. End carry produced: discard it. Answer = **0010001 = +17**.
(b) M = 1000011, N = 1010100. 2's complement of N = 0101100.
1000011 + 0101100 = 1101111, no end carry: the answer is negative. 2's complement of 1101111 = 0010001, so the answer is **−0010001 = −17**.
:::

**Signed numbers:** in an n-bit register, the **most significant bit** is the **sign bit** (0 for positive, 1 for negative), and negative numbers are usually stored in **2's complement** form (range −2^{n−1} to 2^{n−1} − 1, for example −128 to +127 for 8 bits).

# 5.4 Boolean Algebra: Basic Definitions

**Boolean algebra** (George Boole, 1854) is the algebra of **binary variables** that take only the values **0 and 1**, with three basic operations:

- **AND (·):** x · y = 1 only when both x = 1 and y = 1 (logical multiplication; often written xy).
- **OR (+):** x + y = 1 when x = 1 or y = 1 or both (logical addition).
- **NOT (′ or overbar):** x′ is the **complement**: 1 becomes 0 and 0 becomes 1.

Claude Shannon (1938) showed that Boolean algebra describes switching circuits, and it is the mathematical basis of all digital design.

**Postulates (Huntington):** closure under + and ·; **identity elements** (x + 0 = x, x · 1 = x); **commutative laws** (x + y = y + x, xy = yx); **distributive laws** (x(y + z) = xy + xz and x + yz = (x + y)(x + z)); **complement** (x + x′ = 1, x · x′ = 0); there are at least two distinct elements (0 and 1).

**Duality principle:** every algebraic expression that is valid remains valid if the **operators + and · are interchanged and the identity elements 0 and 1 are interchanged**. So each theorem comes in a pair (a) and (b), the dual of each other.

# 5.5 Basic Theorems and Properties of Boolean Algebra

| Postulate / theorem | (a) | (b) (dual) |
|---|---|---|
| Identity (P2) | x + 0 = x | x · 1 = x |
| Complement (P5) | x + x′ = 1 | x · x′ = 0 |
| Theorem 1 (idempotence) | x + x = x | x · x = x |
| Theorem 2 (null element) | x + 1 = 1 | x · 0 = 0 |
| Theorem 3 (involution) | (x′)′ = x | |
| Commutative (P3) | x + y = y + x | xy = yx |
| Theorem 4 (associative) | x + (y + z) = (x + y) + z | x(yz) = (xy)z |
| Distributive (P4) | x(y + z) = xy + xz | x + yz = (x + y)(x + z) |
| Theorem 5 (DeMorgan) | (x + y)′ = x′y′ | (xy)′ = x′ + y′ |
| Theorem 6 (absorption) | x + xy = x | x(x + y) = x |

**Operator precedence:** parentheses first, then NOT, then AND, then OR. In (x + y)′, the parentheses are evaluated before the complement; in x′y′, each variable is complemented before ANDing.

**Proofs of some theorems:**

- **x + x = x:** x + x = (x + x) · 1 = (x + x)(x + x′) = x + xx′ = x + 0 = x.
- **x + 1 = 1:** x + 1 = 1 · (x + 1) = (x + x′)(x + 1) = x + x′ · 1 = x + x′ = 1.
- **Absorption x + xy = x:** x + xy = x · 1 + xy = x(1 + y) = x · 1 = x.
- **x + x′y = x + y:** using distribution, x + x′y = (x + x′)(x + y) = 1 · (x + y) = x + y.
- **DeMorgan's theorem** is proved with a truth table:

| x | y | x + y | (x + y)′ | x′ | y′ | x′y′ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

The columns (x + y)′ and x′y′ are identical. **DeMorgan for more variables:** (A + B + C + ...)′ = A′B′C′ ...; (ABC ...)′ = A′ + B′ + C′ + ...

# 5.6 Boolean Functions

A **Boolean function** is an expression formed with binary variables, the operators AND, OR and NOT, parentheses and an equal sign. For each combination of values of the variables, the function is 0 or 1. A function can be shown by a **truth table** (2^{n} rows for n variables) or implemented by a **logic diagram** of gates.

**Algebraic manipulation (simplification):** each term needs a gate and each variable a gate input, so reducing the number of terms and literals gives a cheaper circuit.

:::note Example 7 (simplification)
Simplify: (a) x + x′y (b) x(x′ + y) (c) x′y′z + x′yz + xy′ (d) xy + x′z + yz.
(a) x + x′y = (x + x′)(x + y) = **x + y**.
(b) x(x′ + y) = xx′ + xy = 0 + xy = **xy**.
(c) x′y′z + x′yz + xy′ = x′z(y′ + y) + xy′ = **x′z + xy′**.
(d) xy + x′z + yz = xy + x′z + yz(x + x′) = xy + x′z + xyz + x′yz = xy(1 + z) + x′z(1 + y) = **xy + x′z** (the term yz is redundant: the consensus theorem).
:::

**Complement of a function:** apply DeMorgan's theorem repeatedly, or equivalently take the **dual of the function and complement each literal**.

:::note Example 8 (complement of a function)
Find the complement of F_{1} = x′yz′ + x′y′z.
F_{1}′ = (x′yz′ + x′y′z)′ = (x′yz′)′(x′y′z)′ = **(x + y′ + z)(x + y + z′)**.
:::

# 5.7 Canonical and Standard Forms

## 5.7.1 Minterms and maxterms

For n variables there are 2^{n} combinations.

- A **minterm (standard product)** is an AND term containing **all n variables**, each in true or complemented form, such that it equals **1 for exactly one combination**: a variable is primed if its bit is 0 and unprimed if it is 1. Minterm m_{j} corresponds to the binary number j.
- A **maxterm (standard sum)** is an OR term containing all n variables that equals **0 for exactly one combination**: a variable is unprimed if its bit is 0 and primed if it is 1. Each maxterm is the complement of the corresponding minterm: M_{j} = m_{j}′.

| x y z | Minterm | Designation | Maxterm | Designation |
|---|---|---|---|---|
| 0 0 0 | x′y′z′ | m_{0} | x + y + z | M_{0} |
| 0 0 1 | x′y′z | m_{1} | x + y + z′ | M_{1} |
| 0 1 0 | x′yz′ | m_{2} | x + y′ + z | M_{2} |
| 0 1 1 | x′yz | m_{3} | x + y′ + z′ | M_{3} |
| 1 0 0 | xy′z′ | m_{4} | x′ + y + z | M_{4} |
| 1 0 1 | xy′z | m_{5} | x′ + y + z′ | M_{5} |
| 1 1 0 | xyz′ | m_{6} | x′ + y′ + z | M_{6} |
| 1 1 1 | xyz | m_{7} | x′ + y′ + z′ | M_{7} |

## 5.7.2 Canonical forms

Any Boolean function can be expressed in two **canonical forms**:

- **Sum of minterms (canonical SOP):** OR of the minterms for which the function is **1**: F = Σm( ... ).
- **Product of maxterms (canonical POS):** AND of the maxterms for which the function is **0**: F = ΠM( ... ).

The minterms of F′ are exactly the missing minterms of F, so the two forms use **complementary** lists of numbers. **Conversion:** interchange Σ and Π and list the numbers missing from the original form.

:::note Example 9 (canonical forms)
Express F = A + B′C as a sum of minterms and as a product of maxterms.
F = 1 when A = 1 (minterms 4, 5, 6, 7) or when B = 0 and C = 1 (minterms 1 and 5).
F = **Σm(1, 4, 5, 6, 7)** = A′B′C + AB′C′ + AB′C + ABC′ + ABC.
The missing numbers are 0, 2, 3, so F = **ΠM(0, 2, 3)** = (A + B + C)(A + B′ + C)(A + B′ + C′).
:::

## 5.7.3 Standard forms

Canonical forms are rarely the simplest. The **standard forms** allow terms with fewer than all the variables:

- **Sum of products (SOP):** an OR of AND terms, for example F_{1} = y′ + xy + x′yz′. It is implemented as a **two-level AND-OR** circuit.
- **Product of sums (POS):** an AND of OR terms, for example F_{2} = x(y′ + z)(x′ + y + z′). It is implemented as a **two-level OR-AND** circuit.

A **non-standard** form such as F = AB + C(D + E) can be converted to SOP by distribution: AB + CD + CE.

# 5.8 Digital Logic Gates

A **logic gate** is an electronic circuit that implements a basic Boolean operation on one or more binary inputs and produces a binary output.

| Gate | Function | Expression | Output is 1 when ... |
|---|---|---|---|
| **AND** | Logical multiplication | F = xy | all inputs are 1 |
| **OR** | Logical addition | F = x + y | any input is 1 |
| **NOT (inverter)** | Complement | F = x′ | the input is 0 |
| **Buffer** | Transfer (no change; amplifies drive) | F = x | the input is 1 |
| **NAND** | NOT-AND | F = (xy)′ | any input is 0 |
| **NOR** | NOT-OR | F = (x + y)′ | all inputs are 0 |
| **XOR (exclusive OR)** | Odd function | F = x ⊕ y = xy′ + x′y | the inputs differ (an odd number of 1s) |
| **XNOR (equivalence)** | Even function | F = (x ⊕ y)′ = xy + x′y′ | the inputs are equal |

**Truth table of the two-input gates:**

| x | y | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

**Universal gates:** **NAND** and **NOR** gates are called universal gates because **any Boolean function can be built using only NAND gates (or only NOR gates)**. With NAND gates: NOT x = (x · x)′ (tie the inputs together); AND = NAND followed by a NAND inverter; OR: x + y = (x′ · y′)′ (invert the inputs, then NAND). NAND and NOR are also the simplest and fastest gates in common IC technologies (TTL 7400 series, CMOS 4000 series), so they are widely used.

:::fig Families of logic gates
type: cards
cols: 4
Basic gates | AND, OR, NOT | blue
Universal gates | NAND, NOR: any function can be built from either alone | green
Exclusive gates | XOR (inputs differ), XNOR (inputs equal); parity and adders | cream
Buffer | output = input; increases drive capability | grey
:::

# 5.9 Combinational Logic

## 5.9.1 Introduction

Logic circuits are of two types:

- **Combinational circuits:** the outputs at any time depend **only on the present combination of inputs**; they have no memory. Examples: adders, subtractors, multiplexers, decoders, encoders, comparators, code converters.
- **Sequential circuits:** the outputs depend on the present inputs **and the past history** (they contain memory elements, flip-flops). Examples: counters, registers.

A combinational circuit with **n inputs and m outputs** is specified by a truth table of 2^{n} rows, or by m Boolean functions.

## 5.9.2 Design procedure

1. From the **specification** of the circuit, determine the required number of **inputs and outputs** and assign a **symbol** to each.
2. Derive the **truth table** that defines the required relationship between inputs and outputs.
3. Obtain the **simplified Boolean function** for each output (by algebra or by a Karnaugh map).
4. Draw the **logic diagram** (gate implementation).
5. **Verify** the correctness of the design (by analysis or simulation).

# 5.10 Adders

Digital computers perform arithmetic with adders. Adding two single bits gives four possible results: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 10 (sum 0, carry 1).

## 5.10.1 Half adder

A **half adder** is a combinational circuit that **adds two bits**. It has **two inputs** (x, y) and **two outputs**: the **sum S** and the **carry C**.

| x | y | C | S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

From the truth table: **S = x′y + xy′ = x ⊕ y** and **C = xy**. The half adder is built with **one XOR gate and one AND gate**. It cannot add a carry coming from a previous (less significant) position.

:::fig Half adder: one XOR gate and one AND gate
type: draw
size: 130 58
poly 55 34 80 34 80 50 55 50 thick fill=blue
poly 55 8 80 8 80 24 55 24 thick fill=green
text 67.5 40.5 "XOR" center bold size=7
text 67.5 14.5 "AND" center bold size=7
line 10 46 55 46 navy
line 10 38 55 38 navy
line 30 46 30 20 navy
line 30 20 55 20 navy
line 40 38 40 12 navy
line 40 12 55 12 navy
dot 30 46
dot 40 38
line 80 42 105 42 navy
line 80 16 105 16 navy
text 6 46.5 "x" right bold size=6.6
text 6 38.5 "y" right bold size=6.6
text 108 42.5 "S = x XOR y" bold size=6.4
text 108 16.5 "C = xy" bold size=6.4
:::

## 5.10.2 Full adder

A **full adder** **adds three bits**: two significant bits x and y and the **carry z from the previous lower position**. It has **three inputs** and **two outputs** (S and C). Full adders are needed to add multi-bit numbers.

| x | y | z | C | S |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

From the truth table (S = 1 when an odd number of inputs are 1; C = 1 when two or more inputs are 1):

**S = x′y′z + x′yz′ + xy′z′ + xyz = x ⊕ y ⊕ z**

**C = xy + xz + yz** (simplified from Σm(3, 5, 6, 7)), which can also be written **C = xy + z(x ⊕ y)**.

**Full adder from two half adders:** the first half adder adds x and y, giving x ⊕ y and xy; the second adds z to x ⊕ y, giving S = x ⊕ y ⊕ z and z(x ⊕ y); an **OR gate** combines the two carries: C = xy + z(x ⊕ y).

:::fig Full adder made of two half adders and an OR gate
type: flow
Inputs x, y | first half adder | blue
Half adder 1 | x XOR y and carry xy | cream
Half adder 2 | adds z: S = x XOR y XOR z, carry z(x XOR y) | cream
OR gate | C = xy + z(x XOR y) | green
Outputs | sum S and carry C | pink
:::

**Parallel (ripple-carry) adder:** n full adders connected in cascade add two n-bit numbers; the carry output of each stage is the carry input of the next.

:::note Example 10 (4-bit addition)
Add 1011 and 0110 with a 4-bit ripple-carry adder, showing the carries.
Bit 0: 1 + 0 + 0 = 1, carry 0. Bit 1: 1 + 1 + 0 = 0, carry 1. Bit 2: 0 + 1 + 1 = 0, carry 1. Bit 3: 1 + 0 + 1 = 0, carry 1.
Result = **1 0001** (output carry 1), that is 11 + 6 = **17**.
:::

:::note Example 11 (verifying the full-adder carry)
Show that C = xy + xz + yz equals Σm(3, 5, 6, 7).
xy covers minterms 6 and 7 (x = 1, y = 1); xz covers 5 and 7; yz covers 3 and 7. Together: 3, 5, 6, 7, which are exactly the rows where C = 1 in the truth table.
:::

## 5.10.3 Practice problems (with answers)

:::panel
1. Convert (110110.11)_{2} to decimal. Answer: 54.75.
2. Convert (98)_{10} to binary, octal and hexadecimal. Answer: 1100010, 142, 62.
3. Find the 2's complement of 01100100. Answer: 10011100.
4. Simplify x(x + y) + xy′. Answer: x.
5. Express F = xy + x′z in sum of minterms. Answer: Σm(1, 3, 6, 7).
:::

# Quick Revision

:::panel
- Positional notation: digit × base^{position}. Binary (2), octal (8), decimal (10), hexadecimal (16, A to F).
- To decimal: sum of digit × weight. From decimal: divide for integers (remainders bottom-up), multiply for fractions (integer parts top-down).
- Binary ↔ octal: groups of 3 bits; binary ↔ hex: groups of 4 bits, from the binary point outwards.
- 1's complement: invert all bits. 2's complement: 1's complement + 1. M − N: M + 2's complement of N; discard end carry (positive), no carry means negative.
- Boolean algebra: AND, OR, NOT on 0/1; Huntington postulates; duality (swap + with ·, 0 with 1).
- Theorems: x + x = x, x + 1 = 1, (x′)′ = x, DeMorgan (x + y)′ = x′y′ and (xy)′ = x′ + y′, absorption x + xy = x; x + x′y = x + y; consensus.
- Minterm m_{j} (=1 for one row), maxterm M_{j} = m_{j}′; F = Σm of 1-rows = ΠM of 0-rows.
- SOP (AND-OR), POS (OR-AND) standard forms.
- Gates: AND, OR, NOT, buffer, NAND, NOR, XOR (inputs differ), XNOR (inputs equal); NAND and NOR are universal.
- Combinational: output depends only on present inputs. Design: spec → I/O → truth table → simplify → logic diagram → verify.
- Half adder: S = x ⊕ y, C = xy. Full adder: S = x ⊕ y ⊕ z, C = xy + xz + yz = xy + z(x ⊕ y); two half adders + OR.
:::

# 5.11 Important Exam Questions

:::panel
1. Convert numbers between binary, octal, decimal and hexadecimal (integers and fractions).
2. Explain 1's and 2's complements. Perform subtraction using 2's complement.
3. State the postulates of Boolean algebra and the principle of duality.
4. State and prove the basic theorems of Boolean algebra, including DeMorgan's theorems.
5. What is a Boolean function? Simplify given functions algebraically and find their complements.
6. Explain minterms and maxterms. Express functions in canonical SOP and POS forms.
7. Explain standard SOP and POS forms.
8. Explain the digital logic gates with symbols, expressions and truth tables. Why are NAND and NOR called universal gates?
9. What is a combinational circuit? Explain the design procedure.
10. Design a half adder and a full adder with truth tables and logic diagrams. Implement a full adder with two half adders.
:::
