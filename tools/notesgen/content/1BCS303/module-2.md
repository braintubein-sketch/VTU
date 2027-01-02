---
code: 1BCS303
subject: Digital Design and Computer Organization
scheme: VTU 2025 Scheme
module: 2
title: Combinational Logic and Sequential Logic
syllabus: Combinational Logic: Introduction, Combinational Circuits, Analysis of Combinational Circuits, Design Procedure, Binary Adder-Subtractor, Decoders, Encoders, Multiplexers. Synchronous Sequential Logic: Introduction, Sequential Circuits, Storage Elements: Latches, Flip-Flops. (Text book 1: M. Morris Mano and Michael D. Ciletti, Digital Design, 6th edition: 4.1 to 4.5, 4.9 to 4.11, 5.1 to 5.4)
---

# 2.1 Introduction to Combinational Circuits

Logic circuits for digital systems are of two kinds:

- **Combinational circuit:** the outputs at any time depend **only on the present inputs**. It has gates but **no memory and no feedback**.
- **Sequential circuit:** the outputs depend on the **present inputs and on the state of the storage elements**, that is, on past inputs too.

A combinational circuit has input variables, logic gates and output variables. With n inputs there are 2^{n} input combinations, and for each there is one value of every output. So it can be described by a **truth table**, or by **m Boolean functions**, one for each output.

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

Some combinational circuits are used so often that they are made as standard components: adders, subtractors, comparators, decoders, encoders and multiplexers. They are available as medium-scale integration (MSI) circuits and as standard cells in larger chips.

# 2.2 Analysis of Combinational Circuits

**Analysis** starts with a given logic diagram and ends with the **function** of the circuit: a set of Boolean functions, a truth table or a statement in words. It is the reverse of **design**, which starts with the statement and ends with the diagram.

**First step:** make sure that the circuit is combinational. It must have **no feedback path and no memory element**. A feedback path is a connection from the output of a gate to the input of another gate whose output takes part in the input of the first one.

**To get the Boolean functions from the diagram:**

1. Label every gate output that depends only on **input variables** with a symbol such as T_{1}, and write its function.
2. Label the outputs of the gates that depend on the inputs **and on the labels already found**. Write their functions.
3. Repeat step 2 until the outputs of the circuit are reached.
4. Substitute the earlier functions, so that every output is given by the input variables only.

**To get the truth table directly from the diagram:**

1. For n inputs write the 2^{n} combinations from 0 to 2^{n} − 1.
2. Label the outputs of selected gates.
3. Fill the columns of the gates that depend only on the inputs.
4. Then fill the columns that depend on columns already filled, until all the outputs are found.

:::note Example 1 (functions and truth table)
Find the functions F_{1} and F_{2} of the circuit in the next figure, and write its truth table.
T_{1} = (AB)′ and T_{2} = A + C.
F_{1} = T_{1}T_{2} = (A′ + B′)(A + C) = A′C + AB′ + B′C. The term B′C is already covered by the other two, so **F_{1} = A′C + AB′ = Σm(1, 3, 4, 5)**.
F_{2} = F_{1} ⊕ B. It is 1 when F_{1} and B are different: **F_{2} = A + B′C + BC′ = Σm(1, 2, 4, 5, 6, 7)**.

| A B C | T_{1} | T_{2} | F_{1} | F_{2} |
|---|---|---|---|---|
| 0 0 0 | 1 | 0 | 0 | 0 |
| 0 0 1 | 1 | 1 | 1 | 1 |
| 0 1 0 | 1 | 0 | 0 | 1 |
| 0 1 1 | 1 | 1 | 1 | 0 |
| 1 0 0 | 1 | 1 | 1 | 1 |
| 1 0 1 | 1 | 1 | 1 | 1 |
| 1 1 0 | 0 | 1 | 0 | 1 |
| 1 1 1 | 0 | 1 | 0 | 1 |
:::

:::fig Circuit to be analysed
type: draw
size: 450 120
poly 130 94 144 94 145.7 94.2 147.4 94.6 149 95.3 150.4 96.3 151.7 97.6 152.7 99 153.4 100.6 153.8 102.3 154 104 153.8 105.7 153.4 107.4 152.7 109 151.7 110.4 150.4 111.7 149 112.7 147.4 113.4 145.7 113.8 144 114 130 114 fill=blue
circle 156.3 104 2.3 thin fill=white
poly 130 72 132.4 71.9 134.8 71.8 137.2 71.4 139.6 70.8 142 70 144.4 68.9 146.8 67.6 149.2 66 151.6 64.2 154 62 154 62 151.6 59.8 149.2 58 146.8 56.4 144.4 55.1 142 54 139.6 53.2 137.2 52.6 134.8 52.2 132.4 52.1 130 52 132.2 54.5 133.8 57 134.7 59.5 135 62 134.7 64.5 133.8 67 132.2 69.5 fill=blue
line 130 67 133.8 67 navy
line 130 57 133.8 57 navy
poly 214 74 228 74 229.7 74.2 231.4 74.6 233 75.3 234.4 76.3 235.7 77.6 236.7 79 237.4 80.6 237.8 82.3 238 84 237.8 85.7 237.4 87.4 236.7 89 235.7 90.4 234.4 91.7 233 92.7 231.4 93.4 229.7 93.8 228 94 214 94 fill=blue
poly 310 52 312.4 51.9 314.8 51.8 317.2 51.4 319.6 50.8 322 50 324.4 48.9 326.8 47.6 329.2 46 331.6 44.2 334 42 334 42 331.6 39.8 329.2 38 326.8 36.4 324.4 35.1 322 34 319.6 33.2 317.2 32.6 314.8 32.2 312.4 32.1 310 32 312.2 34.5 313.8 37 314.7 39.5 315 42 314.7 44.5 313.8 47 312.2 49.5 fill=blue
pline 306.0 32.0 308.2 34.5 309.8 37.0 310.7 39.5 311.0 42.0 310.7 44.5 309.8 47.0 308.2 49.5 306.0 52.0 thick
line 306 47 309.8 47 navy
line 306 37 309.8 37 navy
text 44 106.4 "A" right bold size=7.6
line 48 109 130 109 navy
text 44 96.4 "B" right bold size=7.6
line 48 99 130 99 navy
text 44 54.4 "C" right bold size=7.6
line 48 57 130 57 navy
circle 72 109 1.5 navy
circle 72 109 0.7 navy
pline 72.0 109.0 72.0 67.0 130.0 67.0 navy
circle 94 99 1.5 navy
circle 94 99 0.7 navy
pline 94.0 99.0 94.0 22.0 290.0 22.0 290.0 37.0 310.0 37.0 navy
pline 158.6 104.0 190.0 104.0 190.0 89.0 214.0 89.0 navy
pline 154.0 62.0 190.0 62.0 190.0 79.0 214.0 79.0 navy
text 178 107.4 "T_{1}" center bold size=7.4
text 178 51.4 "T_{2}" center bold size=7.4
line 238 84 390 84 navy
text 394 81.4 "F_{1}" left bold size=7.6
circle 270 84 1.5 navy
circle 270 84 0.7 navy
pline 270.0 84.0 270.0 47.0 310.0 47.0 navy
line 334 42 390 42 navy
text 394 39.4 "F_{2}" left bold size=7.6
:::

:::note Example 2 (what does this circuit do?)
The circuit in the next figure has nine NAND gates. Find F_{1} and F_{2}, and say what the circuit does.
T_{1} = (AB)′. Gate 2 gives (A T_{1})′ and gate 3 gives (B T_{1})′.
Gate 4: T_{4} = A T_{1} + B T_{1} = A(A′ + B′) + B(A′ + B′) = AB′ + A′B = **A ⊕ B**.
T_{5} = (T_{4}C)′. Gates 6, 7 and 8 repeat the same pattern with T_{4} and C, so **F_{1} = T_{4} ⊕ C = A ⊕ B ⊕ C**.
Gate 9: F_{2} = (T_{1}T_{5})′ = T_{1}′ + T_{5}′ = **AB + (A ⊕ B)C**.
F_{1} is the sum and F_{2} is the carry of three bits. **The circuit is a full adder** made only with NAND gates.
:::

:::fig Circuit with nine NAND gates
type: draw
size: 450 122
poly 66 75 77 75 78.6 75.1 80.1 75.5 81.5 76.2 82.8 77.1 83.9 78.2 84.8 79.5 85.5 80.9 85.9 82.4 86 84 85.9 85.6 85.5 87.1 84.8 88.5 83.9 89.8 82.8 90.9 81.5 91.8 80.1 92.5 78.6 92.9 77 93 66 93 fill=blue
circle 88.3 84 2.3 thin fill=white
text 74 81.4 "1" center size=6.4
poly 126 99 137 99 138.6 99.1 140.1 99.5 141.5 100.2 142.8 101.1 143.9 102.2 144.8 103.5 145.5 104.9 145.9 106.4 146 108 145.9 109.6 145.5 111.1 144.8 112.5 143.9 113.8 142.8 114.9 141.5 115.8 140.1 116.5 138.6 116.9 137 117 126 117 fill=blue
circle 148.3 108 2.3 thin fill=white
text 134 105.4 "2" center size=6.4
poly 126 51 137 51 138.6 51.1 140.1 51.5 141.5 52.2 142.8 53.1 143.9 54.2 144.8 55.5 145.5 56.9 145.9 58.4 146 60 145.9 61.6 145.5 63.1 144.8 64.5 143.9 65.8 142.8 66.9 141.5 67.8 140.1 68.5 138.6 68.9 137 69 126 69 fill=blue
circle 148.3 60 2.3 thin fill=white
text 134 57.4 "3" center size=6.4
poly 186 75 197 75 198.6 75.1 200.1 75.5 201.5 76.2 202.8 77.1 203.9 78.2 204.8 79.5 205.5 80.9 205.9 82.4 206 84 205.9 85.6 205.5 87.1 204.8 88.5 203.9 89.8 202.8 90.9 201.5 91.8 200.1 92.5 198.6 92.9 197 93 186 93 fill=blue
circle 208.3 84 2.3 thin fill=white
text 194 81.4 "4" center size=6.4
poly 246 63 257 63 258.6 63.1 260.1 63.5 261.5 64.2 262.8 65.1 263.9 66.2 264.8 67.5 265.5 68.9 265.9 70.4 266 72 265.9 73.6 265.5 75.1 264.8 76.5 263.9 77.8 262.8 78.9 261.5 79.8 260.1 80.5 258.6 80.9 257 81 246 81 fill=blue
circle 268.3 72 2.3 thin fill=white
text 254 69.4 "5" center size=6.4
poly 306 87 317 87 318.6 87.1 320.1 87.5 321.5 88.2 322.8 89.1 323.9 90.2 324.8 91.5 325.5 92.9 325.9 94.4 326 96 325.9 97.6 325.5 99.1 324.8 100.5 323.9 101.8 322.8 102.9 321.5 103.8 320.1 104.5 318.6 104.9 317 105 306 105 fill=blue
circle 328.3 96 2.3 thin fill=white
text 314 93.4 "6" center size=6.4
poly 306 39 317 39 318.6 39.1 320.1 39.5 321.5 40.2 322.8 41.1 323.9 42.2 324.8 43.5 325.5 44.9 325.9 46.4 326 48 325.9 49.6 325.5 51.1 324.8 52.5 323.9 53.8 322.8 54.9 321.5 55.8 320.1 56.5 318.6 56.9 317 57 306 57 fill=blue
circle 328.3 48 2.3 thin fill=white
text 314 45.4 "7" center size=6.4
poly 366 63 377 63 378.6 63.1 380.1 63.5 381.5 64.2 382.8 65.1 383.9 66.2 384.8 67.5 385.5 68.9 385.9 70.4 386 72 385.9 73.6 385.5 75.1 384.8 76.5 383.9 77.8 382.8 78.9 381.5 79.8 380.1 80.5 378.6 80.9 377 81 366 81 fill=blue
circle 388.3 72 2.3 thin fill=white
text 374 69.4 "8" center size=6.4
poly 366 9 377 9 378.6 9.1 380.1 9.5 381.5 10.2 382.8 11.1 383.9 12.2 384.8 13.5 385.5 14.9 385.9 16.4 386 18 385.9 19.6 385.5 21.1 384.8 22.5 383.9 23.8 382.8 24.9 381.5 25.8 380.1 26.5 378.6 26.9 377 27 366 27 fill=blue
circle 388.3 18 2.3 thin fill=white
text 374 15.4 "9" center size=6.4
text 18 109.9 "A" right bold size=7.6
line 22 112.5 126 112.5 navy
circle 50 112.5 1.5 navy
circle 50 112.5 0.7 navy
pline 50.0 112.5 50.0 88.5 66.0 88.5 navy
text 18 52.9 "B" right bold size=7.6
line 22 55.5 126 55.5 navy
circle 50 55.5 1.5 navy
circle 50 55.5 0.7 navy
pline 50.0 55.5 50.0 79.5 66.0 79.5 navy
line 90.6 84 108 84 navy
circle 108 84 1.5 navy
circle 108 84 0.7 navy
pline 126.0 103.5 108.0 103.5 108.0 64.5 126.0 64.5 navy
pline 150.6 108.0 168.0 108.0 168.0 88.5 186.0 88.5 navy
pline 150.6 60.0 168.0 60.0 168.0 79.5 186.0 79.5 navy
pline 330.6 96.0 348.0 96.0 348.0 76.5 366.0 76.5 navy
pline 330.6 48.0 348.0 48.0 348.0 67.5 366.0 67.5 navy
pline 210.6 84.0 226.0 84.0 226.0 76.5 246.0 76.5 navy
circle 226 84 1.5 navy
circle 226 84 0.7 navy
pline 226.0 84.0 226.0 100.5 306.0 100.5 navy
text 18 33.4 "C" right bold size=7.6
pline 22.0 36.0 226.0 36.0 226.0 67.5 246.0 67.5 navy
circle 226 43.5 1.5 navy
circle 226 43.5 0.7 navy
line 226 43.5 306 43.5 navy
line 270.6 72 288 72 navy
circle 288 72 1.5 navy
circle 288 72 0.7 navy
pline 306.0 91.5 288.0 91.5 288.0 13.5 366.0 13.5 navy
circle 288 52.5 1.5 navy
circle 288 52.5 0.7 navy
line 288 52.5 306 52.5 navy
circle 108 64.5 1.5 navy
circle 108 64.5 0.7 navy
pline 108.0 64.5 108.0 22.5 366.0 22.5 navy
line 390.6 72 414 72 navy
text 417 69.4 "F_{1}" left bold size=7.6
line 390.6 18 414 18 navy
text 417 15.4 "F_{2}" left bold size=7.6
text 217 89.4 "T_{4}" center bold size=7.2
text 95 89.4 "T_{1}" center bold size=7.2
text 276 77.4 "T_{5}" center bold size=7.2
:::

# 2.3 Design Procedure

The design starts from a statement of the problem and ends in a logic diagram or a set of Boolean functions.

1. From the specification, find the number of **inputs and outputs** and give each a symbol.
2. Write the **truth table** that relates the outputs to the inputs.
3. Find the **simplified Boolean function** of each output (K-map or algebra).
4. Draw the **logic diagram**.
5. **Verify** the design by hand or by simulation.

The practical limits are the number of gates, the number of inputs of a gate, the time the signal takes to pass through the gates, and how many gates one output can drive.

:::note Example 3 (BCD to excess-3 code converter)
Design a circuit that changes a BCD digit ABCD to the excess-3 code wxyz (the digit plus 3).

| BCD A B C D | Excess-3 w x y z | BCD A B C D | Excess-3 w x y z |
|---|---|---|---|
| 0 0 0 0 | 0 0 1 1 | 0 1 0 1 | 1 0 0 0 |
| 0 0 0 1 | 0 1 0 0 | 0 1 1 0 | 1 0 0 1 |
| 0 0 1 0 | 0 1 0 1 | 0 1 1 1 | 1 0 1 0 |
| 0 0 1 1 | 0 1 1 0 | 1 0 0 0 | 1 0 1 1 |
| 0 1 0 0 | 0 1 1 1 | 1 0 0 1 | 1 1 0 0 |

The six combinations 1010 to 1111 never occur, so they are **don't-cares**. The maps give:
**z = D′**
**y = CD + C′D′**
**x = B′C + B′D + BC′D′**
**w = A + BC + BD**
To share gates, use the term (C + D): y = CD + (C + D)′, x = B′(C + D) + B(C + D)′, w = A + B(C + D). The OR gate for C + D is then used three times.
:::

:::fig Maps of the BCD to excess-3 converter (z = D′ needs no map)
type: draw
size: 460 119
poly 34 76.6 60 76.6 60 95.6 34 95.6 thin fill=white
text 53.4 84.4 "0" right size=4.4
poly 60 76.6 86 76.6 86 95.6 60 95.6 thin fill=white
text 79.4 84.4 "1" right size=4.4
poly 86 76.6 112 76.6 112 95.6 86 95.6 thin fill=white
text 105.4 84.4 "3" right size=4.4
poly 112 76.6 138 76.6 138 95.6 112 95.6 thin fill=white
text 131.4 84.4 "2" right size=4.4
poly 34 57.6 60 57.6 60 76.6 34 76.6 thin fill=white
text 53.4 65.4 "4" right size=4.4
poly 60 57.6 86 57.6 86 76.6 60 76.6 thin fill=white
text 79.4 65.4 "5" right size=4.4
text 69 63.5 "1" center bold size=8
poly 86 57.6 112 57.6 112 76.6 86 76.6 thin fill=white
text 105.4 65.4 "7" right size=4.4
text 95 63.5 "1" center bold size=8
poly 112 57.6 138 57.6 138 76.6 112 76.6 thin fill=white
text 131.4 65.4 "6" right size=4.4
text 121 63.5 "1" center bold size=8
poly 34 38.6 60 38.6 60 57.6 34 57.6 thin fill=white
text 53.4 46.4 "12" right size=4.4
text 43 44.5 "X" center bold size=8
poly 60 38.6 86 38.6 86 57.6 60 57.6 thin fill=white
text 79.4 46.4 "13" right size=4.4
text 69 44.5 "X" center bold size=8
poly 86 38.6 112 38.6 112 57.6 86 57.6 thin fill=white
text 105.4 46.4 "15" right size=4.4
text 95 44.5 "X" center bold size=8
poly 112 38.6 138 38.6 138 57.6 112 57.6 thin fill=white
text 131.4 46.4 "14" right size=4.4
text 121 44.5 "X" center bold size=8
poly 34 19.6 60 19.6 60 38.6 34 38.6 thin fill=white
text 53.4 27.4 "8" right size=4.4
text 43 25.5 "1" center bold size=8
poly 60 19.6 86 19.6 86 38.6 60 38.6 thin fill=white
text 79.4 27.4 "9" right size=4.4
text 69 25.5 "1" center bold size=8
poly 86 19.6 112 19.6 112 38.6 86 38.6 thin fill=white
text 105.4 27.4 "11" right size=4.4
text 95 25.5 "X" center bold size=8
poly 112 19.6 138 19.6 138 38.6 112 38.6 thin fill=white
text 131.4 27.4 "10" right size=4.4
text 121 25.5 "X" center bold size=8
text 47 98 "00" center size=6.6
text 73 98 "01" center size=6.6
text 99 98 "11" center size=6.6
text 125 98 "10" center size=6.6
text 30 83.5 "00" right size=6.6
text 30 64.5 "01" right size=6.6
text 30 45.5 "11" right size=6.6
text 30 26.5 "10" right size=6.6
line 34 95.6 19 110.6 thin
text 30 107 "CD" left italic size=7.2
text 21 96 "AB" right italic size=7.2
pline 135.5 50.1 135.3 51.4 134.8 52.6 134.0 53.6 133.0 54.4 131.8 54.9 130.5 55.1 41.5 55.1 40.2 54.9 39.0 54.4 38.0 53.6 37.2 52.6 36.7 51.4 36.5 50.1 36.5 27.1 36.7 25.8 37.2 24.6 38.0 23.6 39.0 22.8 40.2 22.3 41.5 22.1 130.5 22.1 131.8 22.3 133.0 22.8 134.0 23.6 134.8 24.6 135.3 25.8 135.5 27.1 135.5 50.1 red
pline 107.5 67.1 107.3 68.4 106.8 69.6 106.0 70.6 105.0 71.4 103.8 71.9 102.5 72.1 69.5 72.1 68.2 71.9 67.0 71.4 66.0 70.6 65.2 69.6 64.7 68.4 64.5 67.1 64.5 48.1 64.7 46.8 65.2 45.6 66.0 44.6 67.0 43.8 68.2 43.3 69.5 43.1 102.5 43.1 103.8 43.3 105.0 43.8 106.0 44.6 106.8 45.6 107.3 46.8 107.5 48.1 107.5 67.1 blue
pline 131.5 65.1 131.3 66.4 130.8 67.6 130.0 68.6 129.0 69.4 127.8 69.9 126.5 70.1 97.5 70.1 96.2 69.9 95.0 69.4 94.0 68.6 93.2 67.6 92.7 66.4 92.5 65.1 92.5 50.1 92.7 48.8 93.2 47.6 94.0 46.6 95.0 45.8 96.2 45.3 97.5 45.1 126.5 45.1 127.8 45.3 129.0 45.8 130.0 46.6 130.8 47.6 131.3 48.8 131.5 50.1 131.5 65.1 gold
text 86 7 "w = A + BC + BD" center bold size=7.2
poly 184 76.6 210 76.6 210 95.6 184 95.6 thin fill=white
text 203.4 84.4 "0" right size=4.4
poly 210 76.6 236 76.6 236 95.6 210 95.6 thin fill=white
text 229.4 84.4 "1" right size=4.4
text 219 82.5 "1" center bold size=8
poly 236 76.6 262 76.6 262 95.6 236 95.6 thin fill=white
text 255.4 84.4 "3" right size=4.4
text 245 82.5 "1" center bold size=8
poly 262 76.6 288 76.6 288 95.6 262 95.6 thin fill=white
text 281.4 84.4 "2" right size=4.4
text 271 82.5 "1" center bold size=8
poly 184 57.6 210 57.6 210 76.6 184 76.6 thin fill=white
text 203.4 65.4 "4" right size=4.4
text 193 63.5 "1" center bold size=8
poly 210 57.6 236 57.6 236 76.6 210 76.6 thin fill=white
text 229.4 65.4 "5" right size=4.4
poly 236 57.6 262 57.6 262 76.6 236 76.6 thin fill=white
text 255.4 65.4 "7" right size=4.4
poly 262 57.6 288 57.6 288 76.6 262 76.6 thin fill=white
text 281.4 65.4 "6" right size=4.4
poly 184 38.6 210 38.6 210 57.6 184 57.6 thin fill=white
text 203.4 46.4 "12" right size=4.4
text 193 44.5 "X" center bold size=8
poly 210 38.6 236 38.6 236 57.6 210 57.6 thin fill=white
text 229.4 46.4 "13" right size=4.4
text 219 44.5 "X" center bold size=8
poly 236 38.6 262 38.6 262 57.6 236 57.6 thin fill=white
text 255.4 46.4 "15" right size=4.4
text 245 44.5 "X" center bold size=8
poly 262 38.6 288 38.6 288 57.6 262 57.6 thin fill=white
text 281.4 46.4 "14" right size=4.4
text 271 44.5 "X" center bold size=8
poly 184 19.6 210 19.6 210 38.6 184 38.6 thin fill=white
text 203.4 27.4 "8" right size=4.4
poly 210 19.6 236 19.6 236 38.6 210 38.6 thin fill=white
text 229.4 27.4 "9" right size=4.4
text 219 25.5 "1" center bold size=8
poly 236 19.6 262 19.6 262 38.6 236 38.6 thin fill=white
text 255.4 27.4 "11" right size=4.4
text 245 25.5 "X" center bold size=8
poly 262 19.6 288 19.6 288 38.6 262 38.6 thin fill=white
text 281.4 27.4 "10" right size=4.4
text 271 25.5 "X" center bold size=8
text 197 98 "00" center size=6.6
text 223 98 "01" center size=6.6
text 249 98 "11" center size=6.6
text 275 98 "10" center size=6.6
text 180 83.5 "00" right size=6.6
text 180 64.5 "01" right size=6.6
text 180 45.5 "11" right size=6.6
text 180 26.5 "10" right size=6.6
line 184 95.6 169 110.6 thin
text 180 107 "CD" left italic size=7.2
text 171 96 "AB" right italic size=7.2
pline 212.5 98.6 212.5 84.1 212.7 82.8 213.2 81.6 214.0 80.6 215.0 79.8 216.2 79.3 217.5 79.1 254.5 79.1 255.8 79.3 257.0 79.8 258.0 80.6 258.8 81.6 259.3 82.8 259.5 84.1 259.5 98.6 red
pline 259.5 16.6 259.5 31.1 259.3 32.4 258.8 33.6 258.0 34.6 257.0 35.4 255.8 35.9 254.5 36.1 217.5 36.1 216.2 35.9 215.0 35.4 214.0 34.6 213.2 33.6 212.7 32.4 212.5 31.1 212.5 16.6 red
pline 241.0 98.6 241.0 86.6 241.2 85.3 241.7 84.1 242.5 83.1 243.5 82.3 244.7 81.8 246.0 81.6 278.0 81.6 279.3 81.8 280.5 82.3 281.5 83.1 282.3 84.1 282.8 85.3 283.0 86.6 283.0 98.6 blue
pline 283.0 16.6 283.0 28.6 282.8 29.9 282.3 31.1 281.5 32.1 280.5 32.9 279.3 33.4 278.0 33.6 246.0 33.6 244.7 33.4 243.5 32.9 242.5 32.1 241.7 31.1 241.2 29.9 241.0 28.6 241.0 16.6 blue
pline 207.5 69.1 207.3 70.4 206.8 71.6 206.0 72.6 205.0 73.4 203.8 73.9 202.5 74.1 191.5 74.1 190.2 73.9 189.0 73.4 188.0 72.6 187.2 71.6 186.7 70.4 186.5 69.1 186.5 46.1 186.7 44.8 187.2 43.6 188.0 42.6 189.0 41.8 190.2 41.3 191.5 41.1 202.5 41.1 203.8 41.3 205.0 41.8 206.0 42.6 206.8 43.6 207.3 44.8 207.5 46.1 207.5 69.1 gold
text 236 7 "x = B′C + B′D + BC′D′" center bold size=7.2
poly 334 76.6 360 76.6 360 95.6 334 95.6 thin fill=white
text 353.4 84.4 "0" right size=4.4
text 343 82.5 "1" center bold size=8
poly 360 76.6 386 76.6 386 95.6 360 95.6 thin fill=white
text 379.4 84.4 "1" right size=4.4
poly 386 76.6 412 76.6 412 95.6 386 95.6 thin fill=white
text 405.4 84.4 "3" right size=4.4
text 395 82.5 "1" center bold size=8
poly 412 76.6 438 76.6 438 95.6 412 95.6 thin fill=white
text 431.4 84.4 "2" right size=4.4
poly 334 57.6 360 57.6 360 76.6 334 76.6 thin fill=white
text 353.4 65.4 "4" right size=4.4
text 343 63.5 "1" center bold size=8
poly 360 57.6 386 57.6 386 76.6 360 76.6 thin fill=white
text 379.4 65.4 "5" right size=4.4
poly 386 57.6 412 57.6 412 76.6 386 76.6 thin fill=white
text 405.4 65.4 "7" right size=4.4
text 395 63.5 "1" center bold size=8
poly 412 57.6 438 57.6 438 76.6 412 76.6 thin fill=white
text 431.4 65.4 "6" right size=4.4
poly 334 38.6 360 38.6 360 57.6 334 57.6 thin fill=white
text 353.4 46.4 "12" right size=4.4
text 343 44.5 "X" center bold size=8
poly 360 38.6 386 38.6 386 57.6 360 57.6 thin fill=white
text 379.4 46.4 "13" right size=4.4
text 369 44.5 "X" center bold size=8
poly 386 38.6 412 38.6 412 57.6 386 57.6 thin fill=white
text 405.4 46.4 "15" right size=4.4
text 395 44.5 "X" center bold size=8
poly 412 38.6 438 38.6 438 57.6 412 57.6 thin fill=white
text 431.4 46.4 "14" right size=4.4
text 421 44.5 "X" center bold size=8
poly 334 19.6 360 19.6 360 38.6 334 38.6 thin fill=white
text 353.4 27.4 "8" right size=4.4
text 343 25.5 "1" center bold size=8
poly 360 19.6 386 19.6 386 38.6 360 38.6 thin fill=white
text 379.4 27.4 "9" right size=4.4
poly 386 19.6 412 19.6 412 38.6 386 38.6 thin fill=white
text 405.4 27.4 "11" right size=4.4
text 395 25.5 "X" center bold size=8
poly 412 19.6 438 19.6 438 38.6 412 38.6 thin fill=white
text 431.4 27.4 "10" right size=4.4
text 421 25.5 "X" center bold size=8
text 347 98 "00" center size=6.6
text 373 98 "01" center size=6.6
text 399 98 "11" center size=6.6
text 425 98 "10" center size=6.6
text 330 83.5 "00" right size=6.6
text 330 64.5 "01" right size=6.6
text 330 45.5 "11" right size=6.6
text 330 26.5 "10" right size=6.6
line 334 95.6 319 110.6 thin
text 330 107 "CD" left italic size=7.2
text 321 96 "AB" right italic size=7.2
pline 357.5 88.1 357.3 89.4 356.8 90.6 356.0 91.6 355.0 92.4 353.8 92.9 352.5 93.1 341.5 93.1 340.2 92.9 339.0 92.4 338.0 91.6 337.2 90.6 336.7 89.4 336.5 88.1 336.5 27.1 336.7 25.8 337.2 24.6 338.0 23.6 339.0 22.8 340.2 22.3 341.5 22.1 352.5 22.1 353.8 22.3 355.0 22.8 356.0 23.6 356.8 24.6 357.3 25.8 357.5 27.1 357.5 88.1 red
pline 409.5 88.1 409.3 89.4 408.8 90.6 408.0 91.6 407.0 92.4 405.8 92.9 404.5 93.1 393.5 93.1 392.2 92.9 391.0 92.4 390.0 91.6 389.2 90.6 388.7 89.4 388.5 88.1 388.5 27.1 388.7 25.8 389.2 24.6 390.0 23.6 391.0 22.8 392.2 22.3 393.5 22.1 404.5 22.1 405.8 22.3 407.0 22.8 408.0 23.6 408.8 24.6 409.3 25.8 409.5 27.1 409.5 88.1 blue
text 386 7 "y = CD + C′D′" center bold size=7.2
:::

# 2.4 Binary Adder

## 2.4.1 Half adder

A **half adder** adds **two bits** x and y. It has two outputs, the **sum S** and the **carry C**.

| x | y | C | S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

**S = x′y + xy′ = x ⊕ y** and **C = xy**.

## 2.4.2 Full adder

A **full adder** adds **three bits**: x, y and the carry z from the lower position.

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

:::fig Maps of the full adder
type: draw
size: 460 85
poly 66 40.6 96 40.6 96 61.6 66 61.6 thin fill=white
text 89.4 50.4 "0" right size=4.4
poly 96 40.6 126 40.6 126 61.6 96 61.6 thin fill=white
text 119.4 50.4 "1" right size=4.4
text 107 47.5 "1" center bold size=8
poly 126 40.6 156 40.6 156 61.6 126 61.6 thin fill=white
text 149.4 50.4 "3" right size=4.4
poly 156 40.6 186 40.6 186 61.6 156 61.6 thin fill=white
text 179.4 50.4 "2" right size=4.4
text 167 47.5 "1" center bold size=8
poly 66 19.6 96 19.6 96 40.6 66 40.6 thin fill=white
text 89.4 29.4 "4" right size=4.4
text 77 26.5 "1" center bold size=8
poly 96 19.6 126 19.6 126 40.6 96 40.6 thin fill=white
text 119.4 29.4 "5" right size=4.4
poly 126 19.6 156 19.6 156 40.6 126 40.6 thin fill=white
text 149.4 29.4 "7" right size=4.4
text 137 26.5 "1" center bold size=8
poly 156 19.6 186 19.6 186 40.6 156 40.6 thin fill=white
text 179.4 29.4 "6" right size=4.4
text 81 64 "00" center size=6.6
text 111 64 "01" center size=6.6
text 141 64 "11" center size=6.6
text 171 64 "10" center size=6.6
text 62 48.5 "0" right size=6.6
text 62 27.5 "1" right size=6.6
line 66 61.6 51 76.6 thin
text 62 73 "yz" left italic size=7.2
text 53 62 "x" right italic size=7.2
text 126 7 "S = x XOR y XOR z" center bold size=7.2
poly 280 40.6 310 40.6 310 61.6 280 61.6 thin fill=white
text 303.4 50.4 "0" right size=4.4
poly 310 40.6 340 40.6 340 61.6 310 61.6 thin fill=white
text 333.4 50.4 "1" right size=4.4
poly 340 40.6 370 40.6 370 61.6 340 61.6 thin fill=white
text 363.4 50.4 "3" right size=4.4
text 351 47.5 "1" center bold size=8
poly 370 40.6 400 40.6 400 61.6 370 61.6 thin fill=white
text 393.4 50.4 "2" right size=4.4
poly 280 19.6 310 19.6 310 40.6 280 40.6 thin fill=white
text 303.4 29.4 "4" right size=4.4
poly 310 19.6 340 19.6 340 40.6 310 40.6 thin fill=white
text 333.4 29.4 "5" right size=4.4
text 321 26.5 "1" center bold size=8
poly 340 19.6 370 19.6 370 40.6 340 40.6 thin fill=white
text 363.4 29.4 "7" right size=4.4
text 351 26.5 "1" center bold size=8
poly 370 19.6 400 19.6 400 40.6 370 40.6 thin fill=white
text 393.4 29.4 "6" right size=4.4
text 381 26.5 "1" center bold size=8
text 295 64 "00" center size=6.6
text 325 64 "01" center size=6.6
text 355 64 "11" center size=6.6
text 385 64 "10" center size=6.6
text 276 48.5 "0" right size=6.6
text 276 27.5 "1" right size=6.6
line 280 61.6 265 76.6 thin
text 276 73 "yz" left italic size=7.2
text 267 62 "x" right italic size=7.2
pline 367.5 54.1 367.3 55.4 366.8 56.6 366.0 57.6 365.0 58.4 363.8 58.9 362.5 59.1 347.5 59.1 346.2 58.9 345.0 58.4 344.0 57.6 343.2 56.6 342.7 55.4 342.5 54.1 342.5 27.1 342.7 25.8 343.2 24.6 344.0 23.6 345.0 22.8 346.2 22.3 347.5 22.1 362.5 22.1 363.8 22.3 365.0 22.8 366.0 23.6 366.8 24.6 367.3 25.8 367.5 27.1 367.5 54.1 red
pline 365.5 31.1 365.3 32.4 364.8 33.6 364.0 34.6 363.0 35.4 361.8 35.9 360.5 36.1 319.5 36.1 318.2 35.9 317.0 35.4 316.0 34.6 315.2 33.6 314.7 32.4 314.5 31.1 314.5 29.1 314.7 27.8 315.2 26.6 316.0 25.6 317.0 24.8 318.2 24.3 319.5 24.1 360.5 24.1 361.8 24.3 363.0 24.8 364.0 25.6 364.8 26.6 365.3 27.8 365.5 29.1 365.5 31.1 blue
pline 393.5 30.1 393.4 31.1 393.0 32.1 392.3 32.9 391.5 33.6 390.5 34 389.5 34.1 350.5 34.1 349.5 34 348.5 33.6 347.7 32.9 347.0 32.1 346.6 31.1 346.5 30.1 346.5 30.1 346.6 29.1 347.0 28.1 347.7 27.3 348.5 26.6 349.5 26.2 350.5 26.1 389.5 26.1 390.5 26.2 391.5 26.6 392.3 27.3 393.0 28.1 393.4 29.1 393.5 30.1 393.5 30.1 gold
text 340 7 "C = xy + xz + yz" center bold size=7.2
:::

- **S = x′y′z + x′yz′ + xy′z′ + xyz = x ⊕ y ⊕ z**
- **C = xy + xz + yz**

In the map of S no two 1s are neighbours, so S cannot be simplified. A full adder can be made with **two half adders and one OR gate**, because

- S = z ⊕ (x ⊕ y)
- C = z(x ⊕ y) + xy

:::fig Half adder, and a full adder made from two half adders
type: draw
size: 460 110
line 30 85.6 62 85.6 navy
line 30 75.6 62 75.6 navy
text 26 83 "x" right bold size=7.2
text 26 73 "y" right bold size=7.2
poly 66 90.6 68.4 90.5 70.8 90.4 73.2 90 75.6 89.4 78 88.6 80.4 87.5 82.8 86.2 85.2 84.6 87.6 82.8 90 80.6 90 80.6 87.6 78.4 85.2 76.6 82.8 75 80.4 73.7 78 72.6 75.6 71.8 73.2 71.2 70.8 70.8 68.4 70.7 66 70.6 68.2 73.1 69.8 75.6 70.7 78.1 71 80.6 70.7 83.1 69.8 85.6 68.2 88.1 fill=blue
pline 62.0 70.6 64.2 73.1 65.8 75.6 66.7 78.1 67.0 80.6 66.7 83.1 65.8 85.6 64.2 88.1 62.0 90.6 thick
line 62 85.6 65.8 85.6 navy
line 62 75.6 65.8 75.6 navy
line 90 80.6 102 80.6 navy
text 105 78 "S" left bold size=7.2
dot 50 85.6
dot 42 75.6
pline 50.0 85.6 50.0 45.6 66.0 45.6 navy
pline 42.0 75.6 42.0 35.6 66.0 35.6 navy
poly 66 30.6 80 30.6 81.7 30.8 83.4 31.2 85 31.9 86.4 32.9 87.7 34.2 88.7 35.6 89.4 37.2 89.8 38.9 90 40.6 89.8 42.3 89.4 44 88.7 45.6 87.7 47 86.4 48.3 85 49.3 83.4 50 81.7 50.4 80 50.6 66 50.6 fill=blue
line 90 40.6 102 40.6 navy
text 105 38 "C" left bold size=7.2
text 70 11 "(a) half adder" center bold size=7.2
line 170 98.6 196 98.6 navy
line 170 88.6 196 88.6 navy
text 167 96 "x" right bold size=7.2
text 167 86 "y" right bold size=7.2
poly 200 103.6 202.4 103.5 204.8 103.4 207.2 103 209.6 102.4 212 101.6 214.4 100.5 216.8 99.2 219.2 97.6 221.6 95.8 224 93.6 224 93.6 221.6 91.4 219.2 89.6 216.8 88 214.4 86.7 212 85.6 209.6 84.8 207.2 84.2 204.8 83.8 202.4 83.7 200 83.6 202.2 86.1 203.8 88.6 204.7 91.1 205 93.6 204.7 96.1 203.8 98.6 202.2 101.1 fill=blue
pline 196.0 83.6 198.2 86.1 199.8 88.6 200.7 91.1 201.0 93.6 200.7 96.1 199.8 98.6 198.2 101.1 196.0 103.6 thick
line 196 98.6 199.8 98.6 navy
line 196 88.6 199.8 88.6 navy
line 224 93.6 276 93.6 navy
text 246 98 "x XOR y" center size=6.6
poly 280 98.6 282.4 98.5 284.8 98.4 287.2 98 289.6 97.4 292 96.6 294.4 95.5 296.8 94.2 299.2 92.6 301.6 90.8 304 88.6 304 88.6 301.6 86.4 299.2 84.6 296.8 83 294.4 81.7 292 80.6 289.6 79.8 287.2 79.2 284.8 78.8 282.4 78.7 280 78.6 282.2 81.1 283.8 83.6 284.7 86.1 285 88.6 284.7 91.1 283.8 93.6 282.2 96.1 fill=blue
pline 276.0 78.6 278.2 81.1 279.8 83.6 280.7 86.1 281.0 88.6 280.7 91.1 279.8 93.6 278.2 96.1 276.0 98.6 thick
line 276 93.6 279.8 93.6 navy
line 276 83.6 279.8 83.6 navy
line 304 88.6 364 88.6 navy
text 367 86 "S" left bold size=7.2
line 170 55.6 258 55.6 navy
text 167 53 "z" right bold size=7.2
dot 258 55.6
pline 258.0 55.6 258.0 83.6 276.0 83.6 navy
dot 268 93.6
pline 268.0 93.6 268.0 65.6 280.0 65.6 navy
line 258 55.6 280 55.6 navy
poly 280 50.6 294 50.6 295.7 50.8 297.4 51.2 299 51.9 300.4 52.9 301.7 54.2 302.7 55.6 303.4 57.2 303.8 58.9 304 60.6 303.8 62.3 303.4 64 302.7 65.6 301.7 67 300.4 68.3 299 69.3 297.4 70 295.7 70.4 294 70.6 280 70.6 fill=blue
dot 188 98.6
dot 180 88.6
pline 188.0 98.6 188.0 36.6 280.0 36.6 navy
pline 180.0 88.6 180.0 26.6 280.0 26.6 navy
poly 280 21.6 294 21.6 295.7 21.8 297.4 22.2 299 22.9 300.4 23.9 301.7 25.2 302.7 26.6 303.4 28.2 303.8 29.9 304 31.6 303.8 33.3 303.4 35 302.7 36.6 301.7 38 300.4 39.3 299 40.3 297.4 41 295.7 41.4 294 41.6 280 41.6 fill=blue
pline 304.0 60.6 318.0 60.6 318.0 51.1 332.0 51.1 navy
pline 304.0 31.6 318.0 31.6 318.0 41.1 332.0 41.1 navy
poly 332 56.1 334.4 56 336.8 55.9 339.2 55.5 341.6 54.9 344 54.1 346.4 53 348.8 51.7 351.2 50.1 353.6 48.3 356 46.1 356 46.1 353.6 43.9 351.2 42.1 348.8 40.5 346.4 39.2 344 38.1 341.6 37.3 339.2 36.7 336.8 36.3 334.4 36.2 332 36.1 334.2 38.6 335.8 41.1 336.7 43.6 337 46.1 336.7 48.6 335.8 51.1 334.2 53.6 fill=blue
line 332 51.1 335.8 51.1 navy
line 332 41.1 335.8 41.1 navy
line 356 46.1 364 46.1 navy
text 367 43.5 "C" left bold size=7.2
text 307 64 "z(x XOR y)" left size=6.4
text 307 23 "xy" left size=6.4
text 262 7 "(b) full adder: two half adders and an OR gate" center bold size=7.2
:::

## 2.4.3 Four-bit ripple-carry adder

A **binary adder** adds two n-bit numbers. It is a chain of n full adders: the carry output of each is the carry input of the next.

:::fig Four-bit ripple-carry adder (FA = full adder)
type: draw
size: 460 106
poly 347 35.6 393 35.6 393 69.6 347 69.6 thin fill=blue
text 370 49.7 "FA" center bold size=8
arrow 359 90.6 359 70.6 navy
text 359 94 "B0" center bold size=7.2
arrow 381 90.6 381 70.6 navy
text 381 94 "A0" center bold size=7.2
arrow 370 35.6 370 16.6 navy
text 370 7 "S0" center bold size=7.2
arrow 347 52.6 306 52.6 navy
text 326 57 "C1" center bold size=7
poly 259 35.6 305 35.6 305 69.6 259 69.6 thin fill=blue
text 282 49.7 "FA" center bold size=8
arrow 271 90.6 271 70.6 navy
text 271 94 "B1" center bold size=7.2
arrow 293 90.6 293 70.6 navy
text 293 94 "A1" center bold size=7.2
arrow 282 35.6 282 16.6 navy
text 282 7 "S1" center bold size=7.2
arrow 259 52.6 218 52.6 navy
text 238 57 "C2" center bold size=7
poly 171 35.6 217 35.6 217 69.6 171 69.6 thin fill=blue
text 194 49.7 "FA" center bold size=8
arrow 183 90.6 183 70.6 navy
text 183 94 "B2" center bold size=7.2
arrow 205 90.6 205 70.6 navy
text 205 94 "A2" center bold size=7.2
arrow 194 35.6 194 16.6 navy
text 194 7 "S2" center bold size=7.2
arrow 171 52.6 130 52.6 navy
text 150 57 "C3" center bold size=7
poly 83 35.6 129 35.6 129 69.6 83 69.6 thin fill=blue
text 106 49.7 "FA" center bold size=8
arrow 95 90.6 95 70.6 navy
text 95 94 "B3" center bold size=7.2
arrow 117 90.6 117 70.6 navy
text 117 94 "A3" center bold size=7.2
arrow 106 35.6 106 16.6 navy
text 106 7 "S3" center bold size=7.2
arrow 420 52.6 394 52.6 navy
text 423 50 "C0" left bold size=7.2
arrow 83 52.6 55 52.6 navy
text 52 50 "C4" right bold size=7.2
:::

:::note Example 4 (four-bit addition)
Add A = 1011 and B = 0011.

| Subscript i | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| Input carry C_{i} | 0 | 1 | 1 | 0 |
| A_{i} | 1 | 0 | 1 | 1 |
| B_{i} | 0 | 0 | 1 | 1 |
| Sum S_{i} | 1 | 1 | 1 | 0 |
| Output carry C_{i+1} | 0 | 0 | 1 | 1 |

S = **1110** with final carry 0 (11 + 3 = 14).
:::

A direct design would need a truth table with 2^{9} = 512 rows. Using a small circuit again and again avoids this. It is an example of an **iterative** (repeated) design.

## 2.4.4 Carry propagation and carry lookahead

All input bits arrive together, but S_{3} is not correct until the carry has rippled through all the lower stages. In each stage the carry passes through an **AND gate and an OR gate**, so the carry of an n-bit adder passes through **2n gate levels**. This **carry propagation delay** limits the speed of the adder.

**Carry lookahead** removes the ripple. Define for each stage:

- **Carry generate** G_{i} = A_{i}B_{i}. A carry is produced here, whatever the input carry is.
- **Carry propagate** P_{i} = A_{i} ⊕ B_{i}. An input carry is passed on to the output.

Then **S_{i} = P_{i} ⊕ C_{i}** and **C_{i+1} = G_{i} + P_{i}C_{i}**. Substituting again and again:

- C_{1} = G_{0} + P_{0}C_{0}
- C_{2} = G_{1} + P_{1}C_{1} = G_{1} + P_{1}G_{0} + P_{1}P_{0}C_{0}
- C_{3} = G_{2} + P_{2}C_{2} = G_{2} + P_{2}G_{1} + P_{2}P_{1}G_{0} + P_{2}P_{1}P_{0}C_{0}

Each carry is a sum of products of G, P and C_{0}. It can be made with **two levels** of gates, so C_{3} is ready at the same time as C_{1} and C_{2}. The price is more gates.

:::fig Carry lookahead generator: every carry needs only two gate levels
type: draw
size: 460 118.4
poly 56 9 72 9 73.7 9.2 75.4 9.6 77 10.3 78.4 11.3 79.7 12.6 80.7 14 81.4 15.6 81.8 17.3 82 19 81.8 20.7 81.4 22.4 80.7 24 79.7 25.4 78.4 26.7 77 27.7 75.4 28.4 73.7 28.8 72 29 56 29 fill=blue
line 42 24 56 24 navy
text 39 21.4 "P0" right bold size=7.2
line 42 14 56 14 navy
text 39 11.4 "C0" right bold size=7.2
poly 112 35 114.4 34.9 116.8 34.8 119.2 34.4 121.6 33.8 124 33 126.4 31.9 128.8 30.6 131.2 29 133.6 27.2 136 25 136 25 133.6 22.8 131.2 21 128.8 19.4 126.4 18.1 124 17 121.6 16.2 119.2 15.6 116.8 15.2 114.4 15.1 112 15 114.2 17.5 115.8 20 116.7 22.5 117 25 116.7 27.5 115.8 30 114.2 32.5 fill=blue
line 112 30 115.8 30 navy
line 112 20 115.8 20 navy
pline 82.0 19 98.0 19 98.0 20 112.0 20 navy
pline 42.0 37 98.0 37 98.0 30 112.0 30 navy
text 39 34.4 "G0" right bold size=7.2
line 136 25 146 25 navy
text 149 22.4 "C1" left bold size=7.2
poly 56 81 72 81 73.7 81.2 75.4 81.6 77 82.3 78.4 83.3 79.7 84.6 80.7 86 81.4 87.6 81.8 89.3 82 91 81.8 92.7 81.4 94.4 80.7 96 79.7 97.4 78.4 98.7 77 99.7 75.4 100.4 73.7 100.8 72 101 56 101 fill=blue
line 42 96 56 96 navy
text 39 93.4 "P1" right bold size=7.2
line 42 86 56 86 navy
text 39 83.4 "G0" right bold size=7.2
poly 56 50 69 50 71.3 50.2 73.4 50.8 75.5 51.7 77.4 53 79 54.6 80.3 56.5 81.2 58.6 81.8 60.7 82 63 81.8 65.3 81.2 67.4 80.3 69.5 79 71.4 77.4 73 75.5 74.3 73.4 75.2 71.3 75.8 69 76 56 76 fill=blue
line 42 72.4 56 72.4 navy
text 39 69.8 "P1" right bold size=7.2
line 42 63 56 63 navy
text 39 60.4 "P0" right bold size=7.2
line 42 53.6 56 53.6 navy
text 39 51 "C0" right bold size=7.2
poly 122 97 124.4 96.9 126.8 96.7 129.2 96.2 131.6 95.5 134 94.6 136.4 93.3 138.8 91.7 141.2 89.8 143.6 87.6 146 85 146 85 143.6 82.4 141.2 80.2 138.8 78.3 136.4 76.7 134 75.4 131.6 74.5 129.2 73.8 126.8 73.3 124.4 73.1 122 73 124.2 76 125.8 79 126.7 82 127 85 126.7 88 125.8 91 124.2 94 fill=blue
line 122 93.6 124.4 93.6 navy
line 122 85 127 85 navy
line 122 76.4 124.4 76.4 navy
line 42 109 104 109 navy
text 39 106.4 "G1" right bold size=7.2
pline 104.0 109 104.0 93.6 122.0 93.6 navy
pline 82.0 91 98.0 91 98.0 85 122.0 85 navy
pline 82.0 63 104.0 63 104.0 76.4 122.0 76.4 navy
line 146 85 156 85 navy
text 159 82.4 "C2" left bold size=7.2
poly 280 79 296 79 297.7 79.2 299.4 79.6 301 80.3 302.4 81.3 303.7 82.6 304.7 84 305.4 85.6 305.8 87.3 306 89 305.8 90.7 305.4 92.4 304.7 94 303.7 95.4 302.4 96.7 301 97.7 299.4 98.4 297.7 98.8 296 99 280 99 fill=blue
line 266 94 280 94 navy
text 263 91.4 "P2" right bold size=7.2
line 266 84 280 84 navy
text 263 81.4 "G1" right bold size=7.2
poly 280 48 293 48 295.3 48.2 297.4 48.8 299.5 49.7 301.4 51 303 52.6 304.3 54.5 305.2 56.6 305.8 58.7 306 61 305.8 63.3 305.2 65.4 304.3 67.5 303 69.4 301.4 71 299.5 72.3 297.4 73.2 295.3 73.8 293 74 280 74 fill=blue
line 266 70.4 280 70.4 navy
text 263 67.8 "P2" right bold size=7.2
line 266 61 280 61 navy
text 263 58.4 "P1" right bold size=7.2
line 266 51.6 280 51.6 navy
text 263 49 "G0" right bold size=7.2
poly 280 7 288 7 291.1 7.3 294.2 8.1 297 9.4 299.6 11.2 301.8 13.4 303.6 16 304.9 18.8 305.7 21.9 306 25 305.7 28.1 304.9 31.2 303.6 34 301.8 36.6 299.6 38.8 297 40.6 294.2 41.9 291.1 42.7 288 43 280 43 fill=blue
line 266 38 280 38 navy
text 263 35.4 "P2" right bold size=7.2
line 266 29.3 280 29.3 navy
text 263 26.7 "P1" right bold size=7.2
line 266 20.7 280 20.7 navy
text 263 18.1 "P0" right bold size=7.2
line 266 12 280 12 navy
text 263 9.4 "C0" right bold size=7.2
poly 356 80 358.8 79.9 361.6 79.6 364.4 79.1 367.2 78.2 370 77 372.8 75.4 375.6 73.4 378.4 71 381.2 68.2 384 65 384 65 381.2 61.8 378.4 59 375.6 56.6 372.8 54.6 370 53 367.2 51.8 364.4 50.9 361.6 50.4 358.8 50.1 356 50 358.2 53.8 359.8 57.5 360.7 61.2 361 65 360.7 68.8 359.8 72.5 358.2 76.2 fill=blue
line 356 75.8 358.4 75.8 navy
line 356 68.6 360.7 68.6 navy
line 356 61.4 360.7 61.4 navy
line 356 54.2 358.4 54.2 navy
line 266 109 338 109 navy
text 263 106.4 "G2" right bold size=7.2
pline 338.0 109 338.0 75.8 356.0 75.8 navy
pline 306.0 89 328.0 89 328.0 68.6 356.0 68.6 navy
pline 306.0 61 328.0 61 328.0 61.4 356.0 61.4 navy
pline 306.0 25 338.0 25 338.0 54.2 356.0 54.2 navy
line 384 65 398 65 navy
text 401 62.4 "C3" left bold size=7.2
:::

## 2.4.5 Binary subtractor and adder-subtractor

A − B is found by adding the **2's complement** of B to A: A − B = A + B′ + 1. The same adder can do both operations if an XOR gate is placed at each B input, with a **mode input M**:

:::fig Four-bit adder-subtractor (M = 0 adds, M = 1 subtracts)
type: draw
size: 460 170
line 66 138.6 420 138.6 navy
text 423 136 "M" left bold size=7.6
poly 347 52.6 393 52.6 393 84.6 347 84.6 thin fill=blue
text 370 65.7 "FA" center bold size=8
arrow 381 154.6 381 85.6 navy
text 381 158 "A0" center bold size=7.2
poly 351 118.6 355 115.6 359 114.6 363 115.6 367 118.6 366 110.6 363 104.6 359 99.6 355 104.6 352 110.6 fill=cream
pline 351.0 121.6 355.0 118.6 359.0 117.6 363.0 118.6 367.0 121.6 thick
arrow 359 99.6 359 85.6 navy
pline 355.0 119.1 355.0 154.6 navy
text 355 158 "B0" center bold size=7.2
pline 363.0 119.1 363.0 138.6 navy
dot 363 138.6
arrow 370 52.6 370 34.6 navy
text 370 25 "S0" center bold size=7.2
arrow 347 68.6 306 68.6 navy
text 326 73 "C1" center bold size=7
poly 259 52.6 305 52.6 305 84.6 259 84.6 thin fill=blue
text 282 65.7 "FA" center bold size=8
arrow 293 154.6 293 85.6 navy
text 293 158 "A1" center bold size=7.2
poly 263 118.6 267 115.6 271 114.6 275 115.6 279 118.6 278 110.6 275 104.6 271 99.6 267 104.6 264 110.6 fill=cream
pline 263.0 121.6 267.0 118.6 271.0 117.6 275.0 118.6 279.0 121.6 thick
arrow 271 99.6 271 85.6 navy
pline 267.0 119.1 267.0 154.6 navy
text 267 158 "B1" center bold size=7.2
pline 275.0 119.1 275.0 138.6 navy
dot 275 138.6
arrow 282 52.6 282 34.6 navy
text 282 25 "S1" center bold size=7.2
arrow 259 68.6 218 68.6 navy
text 238 73 "C2" center bold size=7
poly 171 52.6 217 52.6 217 84.6 171 84.6 thin fill=blue
text 194 65.7 "FA" center bold size=8
arrow 205 154.6 205 85.6 navy
text 205 158 "A2" center bold size=7.2
poly 175 118.6 179 115.6 183 114.6 187 115.6 191 118.6 190 110.6 187 104.6 183 99.6 179 104.6 176 110.6 fill=cream
pline 175.0 121.6 179.0 118.6 183.0 117.6 187.0 118.6 191.0 121.6 thick
arrow 183 99.6 183 85.6 navy
pline 179.0 119.1 179.0 154.6 navy
text 179 158 "B2" center bold size=7.2
pline 187.0 119.1 187.0 138.6 navy
dot 187 138.6
arrow 194 52.6 194 34.6 navy
text 194 25 "S2" center bold size=7.2
arrow 171 68.6 130 68.6 navy
text 150 73 "C3" center bold size=7
poly 83 52.6 129 52.6 129 84.6 83 84.6 thin fill=blue
text 106 65.7 "FA" center bold size=8
arrow 117 154.6 117 85.6 navy
text 117 158 "A3" center bold size=7.2
poly 87 118.6 91 115.6 95 114.6 99 115.6 103 118.6 102 110.6 99 104.6 95 99.6 91 104.6 88 110.6 fill=cream
pline 87.0 121.6 91.0 118.6 95.0 117.6 99.0 118.6 103.0 121.6 thick
arrow 95 99.6 95 85.6 navy
pline 91.0 119.1 91.0 154.6 navy
text 91 158 "B3" center bold size=7.2
pline 99.0 119.1 99.0 138.6 navy
dot 99 138.6
arrow 106 52.6 106 34.6 navy
text 106 25 "S3" center bold size=7.2
pline 412.0 138.6 412.0 68.6 navy
dot 412 138.6
arrow 412 68.6 394 68.6 navy
text 404 73 "C0" center bold size=7
arrow 83 68.6 40 68.6 navy
text 37 66 "C" right bold size=7.2
text 70 73 "C4" center bold size=7
dot 54 68.6
dot 150 68.6
pline 54.0 68.6 54.0 33.6 navy
pline 150.0 68.6 150.0 42.6 62.0 42.6 62.0 33.6 navy
poly 50 33.6 54 30.6 58 29.6 62 30.6 66 33.6 65 25.6 62 19.6 58 14.6 54 19.6 51 25.6 fill=cream
pline 50.0 36.6 54.0 33.6 58.0 32.6 62.0 33.6 66.0 36.6 thick
line 58 14.6 58 8.6 navy
text 62 7 "V (overflow)" left bold size=7.2
:::

- **M = 0:** B ⊕ 0 = B and C_{0} = 0. The circuit finds **A + B**.
- **M = 1:** B ⊕ 1 = B′ and C_{0} = 1. The circuit finds **A + B′ + 1 = A − B**.

For unsigned numbers with M = 1, the result is A − B if A ≥ B (C = 1), and the 2's complement of B − A if A < B (C = 0).

## 2.4.6 Overflow

An n-bit register cannot hold a sum of n + 1 bits. This is an **overflow**, and the computer must detect it.

- For **unsigned** numbers an overflow is shown by the **end carry** C.
- For **signed** numbers an overflow can occur only when two numbers of the **same sign** are added. It is found by comparing the carry **into** the sign bit with the carry **out of** it: **V = C_{4} ⊕ C_{3}** for four bits. V = 1 means that the answer is wrong.

:::note Example 5 (signed overflow)
With 8-bit signed numbers find +70 + (+80) and −70 + (−80).
+70 = 0100 0110 and +80 = 0101 0000. The sum is 1001 0110, which as a signed number is −106, not +150. The carry into the sign bit is 1 and the carry out is 0, so **V = 1**.
−70 = 1011 1010 and −80 = 1011 0000. The sum is (1) 0110 1010, which is +106, not −150. The carry in is 0 and the carry out is 1, so **V = 1**.
The range of 8 bits is −128 to +127, and both results are outside it.
:::

## 2.4.7 Decimal (BCD) adder

A BCD adder adds two BCD digits and an input carry. The largest result is 9 + 9 + 1 = 19. A 4-bit binary adder first gives the binary sum K Z_{8}Z_{4}Z_{2}Z_{1}. If it is more than 9, it is not a valid BCD digit, and **6 (0110) is added** to correct it.

A correction is needed when there is a carry K, or when the sum is 1010 to 1111. These six have Z_{8} = 1 and also Z_{4} = 1 or Z_{2} = 1:

**C = K + Z_{8}Z_{4} + Z_{8}Z_{2}**

:::fig Block diagram of a BCD adder
type: draw
size: 460 180.4
poly 175 115 365 115 365 143 175 143 thin fill=blue
text 270 126.3 "4-bit binary adder" center bold size=7.6
poly 195 23 385 23 385 51 195 51 thin fill=cream
text 290 34.4 "4-bit binary adder (adds 0110 if C = 1)" center bold size=7.2
poly 228.5 165 228.5 151.7 232 151.7 225 144 218 151.7 221.5 151.7 221.5 165 thin fill=grey
text 225 168.4 "A (BCD digit)" center size=7
poly 318.5 165 318.5 151.7 322 151.7 315 144 308 151.7 311.5 151.7 311.5 165 thin fill=grey
text 315 168.4 "B (BCD digit)" center size=7
arrow 392 129 366 129 navy
text 395 126.4 "carry in" left size=7
arrow 230 115 230 52 navy
text 232 106.4 "Z8" left bold size=6.6
arrow 262 115 262 52 navy
text 264 106.4 "Z4" left bold size=6.6
arrow 294 115 294 52 navy
text 296 106.4 "Z2" left bold size=6.6
arrow 326 115 326 52 navy
text 328 106.4 "Z1" left bold size=6.6
poly 196 86 185 86 183.4 86.1 181.9 86.5 180.5 87.2 179.2 88.1 178.1 89.2 177.2 90.5 176.5 91.9 176.1 93.4 176 95 176.1 96.6 176.5 98.1 177.2 99.5 178.1 100.8 179.2 101.9 180.5 102.8 181.9 103.5 183.4 103.9 185 104 196 104 fill=blue
pline 196.0 99.5 230.0 99.5 navy
pline 196.0 90.5 262.0 90.5 navy
dot 230 99.5
dot 262 90.5
poly 196 60 185 60 183.4 60.1 181.9 60.5 180.5 61.2 179.2 62.1 178.1 63.2 177.2 64.5 176.5 65.9 176.1 67.4 176 69 176.1 70.6 176.5 72.1 177.2 73.5 178.1 74.8 179.2 75.9 180.5 76.8 181.9 77.5 183.4 77.9 185 78 196 78 fill=blue
pline 196.0 73.5 230.0 73.5 navy
pline 196.0 64.5 294.0 64.5 navy
dot 230 73.5
dot 294 64.5
poly 140 95 137.6 94.9 135.2 94.7 132.8 94.2 130.4 93.4 128 92.4 125.6 91 123.2 89.3 120.8 87.2 118.4 84.8 116 82 116 82 118.4 79.2 120.8 76.8 123.2 74.7 125.6 73 128 71.6 130.4 70.6 132.8 69.8 135.2 69.3 137.6 69.1 140 69 137.4 73 135.7 77 135 82 135.7 87 137.4 91 fill=blue
pline 176.0 95 158.0 95 158.0 87 135.8 87 navy
pline 176.0 69 158.0 69 158.0 77 135.8 77 navy
pline 175.0 129 150.0 129 150.0 82 135.0 82 navy
text 163 132.4 "K" center bold size=7
arrow 116 82 60 82 navy
text 57 79.4 "output carry C" right bold size=7.2
dot 90 82
pline 90.0 82 90.0 37 navy
arrow 90 37 195 37 navy
text 140 40.4 "0 C C 0" center bold size=7
poly 293.5 23 293.5 14.3 297 14.3 290 7 283 14.3 286.5 14.3 286.5 23 thin fill=grey
text 302 10.4 "S (BCD digit)" left size=7
:::

:::note Example 6 (BCD addition)
Add 8 + 7 in BCD.
1000 + 0111 = 0 1111. Here Z_{8}Z_{4} = 1, so C = 1. Add 0110: 1111 + 0110 = (1) 0101. The answer is carry 1 and digit 0101, that is **15**.
:::

# 2.5 Decoders

A **decoder** changes binary information from **n input lines to a maximum of 2^{n} output lines**. Only one output is active for each input combination. Each output is one **minterm** of the inputs.

A **three-to-eight-line decoder** has the inputs x, y, z and the outputs D_{0} to D_{7}.

| x y z | D_{0} | D_{1} | D_{2} | D_{3} | D_{4} | D_{5} | D_{6} | D_{7} |
|---|---|---|---|---|---|---|---|---|
| 0 0 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 0 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 1 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 0 1 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 0 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 1 0 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 1 1 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| 1 1 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

D_{0} = x′y′z′, D_{1} = x′y′z, ..., D_{7} = xyz. One use is to change a binary code to eight separate lines, for example to select one of eight memory chips.

:::fig Three-to-eight-line decoder
type: draw
size: 460 119
poly 85 9 155 9 155 113 85 113 thin fill=blue
text 113 64.4 "3-to-8" center bold size=7.6
text 113 52.4 "decoder" center bold size=7.6
line 65 91 85 91 navy
text 62 88.4 "x" right bold size=7.4
line 65 61 85 61 navy
text 62 58.4 "y" right bold size=7.4
line 65 31 85 31 navy
text 62 28.4 "z" right bold size=7.4
line 155 105 176 105 navy
text 152 102.4 "D0" right size=6.6
line 155 92.5 176 92.5 navy
text 152 89.9 "D1" right size=6.6
line 155 80 176 80 navy
text 152 77.4 "D2" right size=6.6
line 155 67.5 176 67.5 navy
text 152 64.9 "D3" right size=6.6
line 155 55 176 55 navy
text 152 52.4 "D4" right size=6.6
line 155 42.5 176 42.5 navy
text 152 39.9 "D5" right size=6.6
line 155 30 176 30 navy
text 152 27.4 "D6" right size=6.6
line 155 17.5 176 17.5 navy
text 152 14.9 "D7" right size=6.6
text 180 102.4 "= x′y′z′" left size=7
text 180 89.9 "= x′y′z" left size=7
text 180 77.4 "= x′yz′" left size=7
text 180 64.9 "= x′yz" left size=7
text 180 52.4 "= xy′z′" left size=7
text 180 39.9 "= xy′z" left size=7
text 180 27.4 "= xyz′" left size=7
text 180 14.9 "= xyz" left size=7
text 330 98.4 "inside: one AND gate for each minterm" center italic size=7
line 294 84.2 310 84.2 navy
text 291 81.6 "x′" right bold size=7.2
line 294 77 310 77 navy
text 291 74.4 "y′" right bold size=7.2
line 294 69.8 310 69.8 navy
text 291 67.2 "z′" right bold size=7.2
poly 310 67 324 67 325.7 67.2 327.4 67.6 329 68.3 330.4 69.3 331.7 70.6 332.7 72 333.4 73.6 333.8 75.3 334 77 333.8 78.7 333.4 80.4 332.7 82 331.7 83.4 330.4 84.7 329 85.7 327.4 86.4 325.7 86.8 324 87 310 87 fill=blue
line 334 77 348 77 navy
text 351 74.4 "D0" left bold size=7.2
line 294 54.2 310 54.2 navy
text 291 51.6 "x′" right bold size=7.2
line 294 47 310 47 navy
text 291 44.4 "y′" right bold size=7.2
line 294 39.8 310 39.8 navy
text 291 37.2 "z" right bold size=7.2
poly 310 37 324 37 325.7 37.2 327.4 37.6 329 38.3 330.4 39.3 331.7 40.6 332.7 42 333.4 43.6 333.8 45.3 334 47 333.8 48.7 333.4 50.4 332.7 52 331.7 53.4 330.4 54.7 329 55.7 327.4 56.4 325.7 56.8 324 57 310 57 fill=blue
line 334 47 348 47 navy
text 351 44.4 "D1" left bold size=7.2
line 294 24.2 310 24.2 navy
text 291 21.6 "x" right bold size=7.2
line 294 17 310 17 navy
text 291 14.4 "y" right bold size=7.2
line 294 9.8 310 9.8 navy
text 291 7.2 "z" right bold size=7.2
poly 310 7 324 7 325.7 7.2 327.4 7.6 329 8.3 330.4 9.3 331.7 10.6 332.7 12 333.4 13.6 333.8 15.3 334 17 333.8 18.7 333.4 20.4 332.7 22 331.7 23.4 330.4 24.7 329 25.7 327.4 26.4 325.7 26.8 324 27 310 27 fill=blue
line 334 17 348 17 navy
text 351 14.4 "D7" left bold size=7.2
:::

## 2.5.1 Decoder with enable input

Decoders made with NAND gates give **complemented outputs** (active when 0). An **enable input E** controls the circuit.

:::fig Two-to-four-line decoder with NAND gates and enable input E (active when 0)
type: draw
size: 460 137.4
text 47 95.4 "A" right bold size=7.4
text 47 57.4 "B" right bold size=7.4
text 47 11.4 "E" right bold size=7.4
line 50 98 72 98 navy
dot 62 98
poly 72 93 83 98 72 103 fill=blue
circle 85.3 98 2.3 thin fill=white
line 87.6 98 132 98 navy
pline 62.0 98 62.0 84 120.0 84 navy
line 50 60 72 60 navy
dot 62 60
poly 72 55 83 60 72 65 fill=blue
circle 85.3 60 2.3 thin fill=white
line 87.6 60 156 60 navy
pline 62.0 60 62.0 46 144.0 46 navy
line 50 14 72 14 navy
poly 72 9 83 14 72 19 fill=blue
circle 85.3 14 2.3 thin fill=white
line 87.6 14 168 14 navy
line 132 119.9 210 119.9 navy
line 156 112 210 112 navy
line 168 104.1 210 104.1 navy
poly 210 101 223 101 224.9 101.2 226.8 101.7 228.5 102.5 230.1 103.6 231.4 104.9 232.5 106.5 233.3 108.2 233.8 110.1 234 112 233.8 113.9 233.3 115.8 232.5 117.5 231.4 119.1 230.1 120.4 228.5 121.5 226.8 122.3 224.9 122.8 223 123 210 123 fill=blue
circle 236.3 112 2.3 thin fill=white
line 238.6 112 250.6 112 navy
line 132 87.9 210 87.9 navy
line 144 80 210 80 navy
line 168 72.1 210 72.1 navy
poly 210 69 223 69 224.9 69.2 226.8 69.7 228.5 70.5 230.1 71.6 231.4 72.9 232.5 74.5 233.3 76.2 233.8 78.1 234 80 233.8 81.9 233.3 83.8 232.5 85.5 231.4 87.1 230.1 88.4 228.5 89.5 226.8 90.3 224.9 90.8 223 91 210 91 fill=blue
circle 236.3 80 2.3 thin fill=white
line 238.6 80 250.6 80 navy
line 120 55.9 210 55.9 navy
line 156 48 210 48 navy
line 168 40.1 210 40.1 navy
poly 210 37 223 37 224.9 37.2 226.8 37.7 228.5 38.5 230.1 39.6 231.4 40.9 232.5 42.5 233.3 44.2 233.8 46.1 234 48 233.8 49.9 233.3 51.8 232.5 53.5 231.4 55.1 230.1 56.4 228.5 57.5 226.8 58.3 224.9 58.8 223 59 210 59 fill=blue
circle 236.3 48 2.3 thin fill=white
line 238.6 48 250.6 48 navy
line 120 25.9 210 25.9 navy
line 144 18 210 18 navy
line 168 10.1 210 10.1 navy
poly 210 7 223 7 224.9 7.2 226.8 7.7 228.5 8.5 230.1 9.6 231.4 10.9 232.5 12.5 233.3 14.2 233.8 16.1 234 18 233.8 19.9 233.3 21.8 232.5 23.5 231.4 25.1 230.1 26.4 228.5 27.5 226.8 28.3 224.9 28.8 223 29 210 29 fill=blue
circle 236.3 18 2.3 thin fill=white
line 238.6 18 250.6 18 navy
line 120 25.9 120 84 navy
dot 120 55.9
line 132 87.9 132 119.9 navy
dot 132 98
line 144 18 144 80 navy
dot 144 46
line 156 48 156 112 navy
dot 156 60
line 168 10.1 168 104.1 navy
dot 168 72.1
dot 168 40.1
dot 168 14
text 255 109.4 "D0 = (E′A′B′)′" left bold size=7.2
text 255 77.4 "D1 = (E′A′B)′" left bold size=7.2
text 255 45.4 "D2 = (E′AB′)′" left bold size=7.2
text 255 15.4 "D3 = (E′AB)′" left bold size=7.2
text 390 71.4 "E = 0: enabled" center size=7
text 390 59.4 "E = 1: all outputs are 1" center size=7
text 120 125.4 "A" center size=6.4
text 132 125.4 "A′" center size=6.4
text 144 125.4 "B" center size=6.4
text 156 125.4 "B′" center size=6.4
text 168 125.4 "E′" center size=6.4
:::

| E | A | B | D_{0} | D_{1} | D_{2} | D_{3} |
|---|---|---|---|---|---|---|
| 1 | X | X | 1 | 1 | 1 | 1 |
| 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 | 0 |

**Demultiplexer:** a circuit that takes data from **one line** and sends it to **one of 2^{n} output lines**, chosen by n selection lines. A decoder with enable is a demultiplexer if E is used as the data line and A and B as the selection lines. So this circuit is called a **decoder/demultiplexer**.

**Larger decoders:** two 3-to-8 decoders with enable make a 4-to-16 decoder. The top bit w enables one of them: w = 0 gives D_{0} to D_{7}, and w = 1 gives D_{8} to D_{15}.

:::fig A 4-to-16 decoder made with two 3-to-8 decoders (E active when 1)
type: draw
size: 460 111
poly 182 65 278 65 278 105 182 105 thin fill=blue
text 230 82.3 "3-to-8 decoder" center bold size=7.4
poly 278 89 311.2 89 311.2 93 320 85 311.2 77 311.2 81 278 81 thin fill=grey
text 325 82.4 "D0 to D7" left bold size=7.4
text 187 69.4 "E" center bold size=6.6
poly 182 7 278 7 278 47 182 47 thin fill=blue
text 230 24.3 "3-to-8 decoder" center bold size=7.4
poly 278 31 311.2 31 311.2 35 320 27 311.2 19 311.2 23 278 23 thin fill=grey
text 325 24.4 "D8 to D15" left bold size=7.4
text 187 11.4 "E" center bold size=6.6
line 150 91 182 91 navy
line 150 33 182 33 navy
text 77 88.4 "x, y, z" right bold size=7.4
line 80 91 182 91 navy
dot 150 91
line 150 91 150 33 navy
text 77 69.4 "w" right bold size=7.4
line 80 72 120 72 navy
dot 108 72
poly 120 66.5 132 72 120 77.5 fill=blue
circle 134.3 72 2.3 thin fill=white
line 136.6 72 182 72 navy
pline 108.0 72 108.0 14 182.0 14 navy
text 160 74.4 "w′" center size=6.6
text 160 16.4 "w" center size=6.6
:::

## 2.5.2 Combinational logic with a decoder

A decoder gives **all the minterms**. Any function with n inputs and m outputs can be made with an **n-to-2^{n} decoder and m OR gates**. It is a good choice when there are many outputs and each has a small number of minterms.

:::note Example 7 (full adder with a decoder)
From the truth table of the full adder, S(x, y, z) = Σm(1, 2, 4, 7) and C(x, y, z) = Σm(3, 5, 6, 7).
Use a 3-to-8 decoder. One OR gate joins D_{1}, D_{2}, D_{4}, D_{7} and gives S. Another joins D_{3}, D_{5}, D_{6}, D_{7} and gives C.
:::

:::fig Full adder with a decoder and two OR gates
type: draw
size: 460 121
poly 95 7 165 7 165 115 95 115 thin fill=blue
text 122 64.4 "3-to-8" center bold size=7.6
text 122 52.4 "decoder" center bold size=7.6
line 75 91 95 91 navy
text 72 88.4 "x" right bold size=7.4
line 75 61 95 61 navy
text 72 58.4 "y" right bold size=7.4
line 75 31 95 31 navy
text 72 28.4 "z" right bold size=7.4
text 162 104.4 "D0" right size=6.6
line 165 107 172 107 navy
text 162 91.4 "D1" right size=6.6
line 165 94 172 94 navy
text 162 78.4 "D2" right size=6.6
line 165 81 172 81 navy
text 162 65.4 "D3" right size=6.6
line 165 68 172 68 navy
text 162 52.4 "D4" right size=6.6
line 165 55 172 55 navy
text 162 39.4 "D5" right size=6.6
line 165 42 172 42 navy
text 162 26.4 "D6" right size=6.6
line 165 29 172 29 navy
text 162 13.4 "D7" right size=6.6
line 165 16 172 16 navy
poly 290 110 292.8 109.9 295.6 109.6 298.4 109.1 301.2 108.2 304 107 306.8 105.4 309.6 103.4 312.4 101 315.2 98.2 318 95 318 95 315.2 91.8 312.4 89 309.6 86.6 306.8 84.6 304 83 301.2 81.8 298.4 80.9 295.6 80.4 292.8 80.1 290 80 292.2 83.8 293.8 87.5 294.7 91.2 295 95 294.7 98.8 293.8 102.5 292.2 106.2 fill=blue
line 290 105.8 292.4 105.8 navy
line 290 98.6 294.7 98.6 navy
line 290 91.4 294.7 91.4 navy
line 290 84.2 292.4 84.2 navy
pline 172.0 94 262.0 94 262.0 105.8 290.0 105.8 navy
pline 172.0 81 250.0 81 250.0 98.6 290.0 98.6 navy
pline 172.0 55 238.0 55 238.0 91.4 290.0 91.4 navy
pline 172.0 16 226.0 16 226.0 84.2 290.0 84.2 navy
line 318 95 334 95 navy
text 337 92.4 "S" left bold size=7.6
poly 290 44 292.8 43.9 295.6 43.6 298.4 43.1 301.2 42.2 304 41 306.8 39.4 309.6 37.4 312.4 35 315.2 32.2 318 29 318 29 315.2 25.8 312.4 23 309.6 20.6 306.8 18.6 304 17 301.2 15.8 298.4 14.9 295.6 14.4 292.8 14.1 290 14 292.2 17.8 293.8 21.5 294.7 25.2 295 29 294.7 32.8 293.8 36.5 292.2 40.2 fill=blue
line 290 39.8 292.4 39.8 navy
line 290 32.6 294.7 32.6 navy
line 290 25.4 294.7 25.4 navy
line 290 18.2 292.4 18.2 navy
pline 172.0 68 274.0 68 274.0 39.8 290.0 39.8 navy
pline 172.0 42 214.0 42 214.0 32.6 290.0 32.6 navy
pline 172.0 29 202.0 29 202.0 25.4 290.0 25.4 navy
pline 172.0 16 226.0 16 226.0 18.2 290.0 18.2 navy
line 318 29 334 29 navy
text 337 26.4 "C" left bold size=7.6
dot 226 16
:::

If a function has more than 2^{n}/2 minterms, take the minterms of the complement and use a NOR gate instead. If the decoder has NAND outputs, NAND gates are used in place of the OR gates.

# 2.6 Encoders

An **encoder** does the **inverse of a decoder**. It has up to 2^{n} input lines and n output lines, and the output is the binary number of the input that is 1. Only one input may be 1 at a time.

**Octal-to-binary encoder:** inputs D_{0} to D_{7}, outputs x, y, z.

| Active input | x | y | z |
|---|---|---|---|
| D_{0} | 0 | 0 | 0 |
| D_{1} | 0 | 0 | 1 |
| D_{2} | 0 | 1 | 0 |
| D_{3} | 0 | 1 | 1 |
| D_{4} | 1 | 0 | 0 |
| D_{5} | 1 | 0 | 1 |
| D_{6} | 1 | 1 | 0 |
| D_{7} | 1 | 1 | 1 |

- z = D_{1} + D_{3} + D_{5} + D_{7}
- y = D_{2} + D_{3} + D_{6} + D_{7}
- x = D_{4} + D_{5} + D_{6} + D_{7}

**Two problems:** (1) if two inputs are 1, for example D_{3} and D_{6}, the output is 111, which is neither 3 nor 6; (2) the output is 000 when D_{0} = 1 and also when no input is 1.

## 2.6.1 Priority encoder

A **priority encoder** solves both. If two or more inputs are 1, the one with the **highest priority** is encoded. A **valid bit V** is 1 when at least one input is 1. In the four-input encoder D_{3} has the highest priority.

| D_{0} | D_{1} | D_{2} | D_{3} | x | y | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| X | 1 | 0 | 0 | 0 | 1 | 1 |
| X | X | 1 | 0 | 1 | 0 | 1 |
| X | X | X | 1 | 1 | 1 | 1 |

An X at an input stands for both 0 and 1, so the row X100 covers the two rows 0100 and 1100. The five rows cover all 16 combinations.

:::fig Maps of the priority encoder (X in square 0: no input is 1)
type: draw
size: 460 123
poly 66 79.6 94 79.6 94 99.6 66 99.6 thin fill=white
text 87.4 88.4 "0" right size=4.4
text 76 86 "X" center bold size=8
poly 94 79.6 122 79.6 122 99.6 94 99.6 thin fill=white
text 115.4 88.4 "1" right size=4.4
text 104 86 "1" center bold size=8
poly 122 79.6 150 79.6 150 99.6 122 99.6 thin fill=white
text 143.4 88.4 "3" right size=4.4
text 132 86 "1" center bold size=8
poly 150 79.6 178 79.6 178 99.6 150 99.6 thin fill=white
text 171.4 88.4 "2" right size=4.4
text 160 86 "1" center bold size=8
poly 66 59.6 94 59.6 94 79.6 66 79.6 thin fill=white
text 87.4 68.4 "4" right size=4.4
poly 94 59.6 122 59.6 122 79.6 94 79.6 thin fill=white
text 115.4 68.4 "5" right size=4.4
text 104 66 "1" center bold size=8
poly 122 59.6 150 59.6 150 79.6 122 79.6 thin fill=white
text 143.4 68.4 "7" right size=4.4
text 132 66 "1" center bold size=8
poly 150 59.6 178 59.6 178 79.6 150 79.6 thin fill=white
text 171.4 68.4 "6" right size=4.4
text 160 66 "1" center bold size=8
poly 66 39.6 94 39.6 94 59.6 66 59.6 thin fill=white
text 87.4 48.4 "12" right size=4.4
poly 94 39.6 122 39.6 122 59.6 94 59.6 thin fill=white
text 115.4 48.4 "13" right size=4.4
text 104 46 "1" center bold size=8
poly 122 39.6 150 39.6 150 59.6 122 59.6 thin fill=white
text 143.4 48.4 "15" right size=4.4
text 132 46 "1" center bold size=8
poly 150 39.6 178 39.6 178 59.6 150 59.6 thin fill=white
text 171.4 48.4 "14" right size=4.4
text 160 46 "1" center bold size=8
poly 66 19.6 94 19.6 94 39.6 66 39.6 thin fill=white
text 87.4 28.4 "8" right size=4.4
poly 94 19.6 122 19.6 122 39.6 94 39.6 thin fill=white
text 115.4 28.4 "9" right size=4.4
text 104 26 "1" center bold size=8
poly 122 19.6 150 19.6 150 39.6 122 39.6 thin fill=white
text 143.4 28.4 "11" right size=4.4
text 132 26 "1" center bold size=8
poly 150 19.6 178 19.6 178 39.6 150 39.6 thin fill=white
text 171.4 28.4 "10" right size=4.4
text 160 26 "1" center bold size=8
text 80 102 "00" center size=6.6
text 108 102 "01" center size=6.6
text 136 102 "11" center size=6.6
text 164 102 "10" center size=6.6
text 62 87 "00" right size=6.6
text 62 67 "01" right size=6.6
text 62 47 "11" right size=6.6
text 62 27 "10" right size=6.6
line 66 99.6 51 114.6 thin
text 62 111 "D2D3" left italic size=7.2
text 53 100 "D0D1" right italic size=7.2
pline 147.5 92.1 147.3 93.4 146.8 94.6 146.0 95.6 145.0 96.4 143.8 96.9 142.5 97.1 101.5 97.1 100.2 96.9 99.0 96.4 98.0 95.6 97.2 94.6 96.7 93.4 96.5 92.1 96.5 27.1 96.7 25.8 97.2 24.6 98.0 23.6 99.0 22.8 100.2 22.3 101.5 22.1 142.5 22.1 143.8 22.3 145.0 22.8 146.0 23.6 146.8 24.6 147.3 25.8 147.5 27.1 147.5 92.1 red
pline 173.0 89.6 172.8 90.9 172.3 92.1 171.5 93.1 170.5 93.9 169.3 94.4 168.0 94.6 132.0 94.6 130.7 94.4 129.5 93.9 128.5 93.1 127.7 92.1 127.2 90.9 127.0 89.6 127.0 29.6 127.2 28.3 127.7 27.1 128.5 26.1 129.5 25.3 130.7 24.8 132.0 24.6 168.0 24.6 169.3 24.8 170.5 25.3 171.5 26.1 172.3 27.1 172.8 28.3 173.0 29.6 173.0 89.6 blue
text 122 7 "x = D2 + D3" center bold size=7.2
poly 290 79.6 318 79.6 318 99.6 290 99.6 thin fill=white
text 311.4 88.4 "0" right size=4.4
text 300 86 "X" center bold size=8
poly 318 79.6 346 79.6 346 99.6 318 99.6 thin fill=white
text 339.4 88.4 "1" right size=4.4
text 328 86 "1" center bold size=8
poly 346 79.6 374 79.6 374 99.6 346 99.6 thin fill=white
text 367.4 88.4 "3" right size=4.4
text 356 86 "1" center bold size=8
poly 374 79.6 402 79.6 402 99.6 374 99.6 thin fill=white
text 395.4 88.4 "2" right size=4.4
poly 290 59.6 318 59.6 318 79.6 290 79.6 thin fill=white
text 311.4 68.4 "4" right size=4.4
text 300 66 "1" center bold size=8
poly 318 59.6 346 59.6 346 79.6 318 79.6 thin fill=white
text 339.4 68.4 "5" right size=4.4
text 328 66 "1" center bold size=8
poly 346 59.6 374 59.6 374 79.6 346 79.6 thin fill=white
text 367.4 68.4 "7" right size=4.4
text 356 66 "1" center bold size=8
poly 374 59.6 402 59.6 402 79.6 374 79.6 thin fill=white
text 395.4 68.4 "6" right size=4.4
poly 290 39.6 318 39.6 318 59.6 290 59.6 thin fill=white
text 311.4 48.4 "12" right size=4.4
text 300 46 "1" center bold size=8
poly 318 39.6 346 39.6 346 59.6 318 59.6 thin fill=white
text 339.4 48.4 "13" right size=4.4
text 328 46 "1" center bold size=8
poly 346 39.6 374 39.6 374 59.6 346 59.6 thin fill=white
text 367.4 48.4 "15" right size=4.4
text 356 46 "1" center bold size=8
poly 374 39.6 402 39.6 402 59.6 374 59.6 thin fill=white
text 395.4 48.4 "14" right size=4.4
poly 290 19.6 318 19.6 318 39.6 290 39.6 thin fill=white
text 311.4 28.4 "8" right size=4.4
poly 318 19.6 346 19.6 346 39.6 318 39.6 thin fill=white
text 339.4 28.4 "9" right size=4.4
text 328 26 "1" center bold size=8
poly 346 19.6 374 19.6 374 39.6 346 39.6 thin fill=white
text 367.4 28.4 "11" right size=4.4
text 356 26 "1" center bold size=8
poly 374 19.6 402 19.6 402 39.6 374 39.6 thin fill=white
text 395.4 28.4 "10" right size=4.4
text 304 102 "00" center size=6.6
text 332 102 "01" center size=6.6
text 360 102 "11" center size=6.6
text 388 102 "10" center size=6.6
text 286 87 "00" right size=6.6
text 286 67 "01" right size=6.6
text 286 47 "11" right size=6.6
text 286 27 "10" right size=6.6
line 290 99.6 275 114.6 thin
text 286 111 "D2D3" left italic size=7.2
text 277 100 "D0D1" right italic size=7.2
pline 371.5 92.1 371.3 93.4 370.8 94.6 370.0 95.6 369.0 96.4 367.8 96.9 366.5 97.1 325.5 97.1 324.2 96.9 323.0 96.4 322.0 95.6 321.2 94.6 320.7 93.4 320.5 92.1 320.5 27.1 320.7 25.8 321.2 24.6 322.0 23.6 323.0 22.8 324.2 22.3 325.5 22.1 366.5 22.1 367.8 22.3 369.0 22.8 370.0 23.6 370.8 24.6 371.3 25.8 371.5 27.1 371.5 92.1 red
pline 341.0 69.6 340.8 70.9 340.3 72.1 339.5 73.1 338.5 73.9 337.3 74.4 336.0 74.6 300.0 74.6 298.7 74.4 297.5 73.9 296.5 73.1 295.7 72.1 295.2 70.9 295.0 69.6 295.0 49.6 295.2 48.3 295.7 47.1 296.5 46.1 297.5 45.3 298.7 44.8 300.0 44.6 336.0 44.6 337.3 44.8 338.5 45.3 339.5 46.1 340.3 47.1 340.8 48.3 341.0 49.6 341.0 69.6 blue
text 346 7 "y = D3 + D1 D2′" center bold size=7.2
:::

- **x = D_{2} + D_{3}**
- **y = D_{3} + D_{1}D_{2}′**
- **V = D_{0} + D_{1} + D_{2} + D_{3}**

:::fig Four-input priority encoder
type: draw
size: 460 116
text 77 102.4 "D3" right bold size=7.4
text 77 76.4 "D2" right bold size=7.4
text 77 50.4 "D1" right bold size=7.4
text 77 18.4 "D0" right bold size=7.4
poly 290 110 292.4 109.9 294.8 109.8 297.2 109.4 299.6 108.8 302 108 304.4 106.9 306.8 105.6 309.2 104 311.6 102.2 314 100 314 100 311.6 97.8 309.2 96 306.8 94.4 304.4 93.1 302 92 299.6 91.2 297.2 90.6 294.8 90.2 292.4 90.1 290 90 292.2 92.5 293.8 95 294.7 97.5 295 100 294.7 102.5 293.8 105 292.2 107.5 fill=blue
line 290 105 293.8 105 navy
line 290 95 293.8 95 navy
line 314 100 328 100 navy
text 331 97.4 "x" left bold size=7.2
line 80 105 290 105 navy
pline 80.0 79 150.0 79 150.0 95 290.0 95 navy
dot 150 79
dot 120 105
line 150 79 162 79 navy
poly 162 73.5 174 79 162 84.5 fill=blue
circle 176.3 79 2.3 thin fill=white
pline 178.6 79 196.0 79 196.0 63 214.0 63 navy
pline 80.0 53 214.0 53 navy
poly 214 48 228 48 229.7 48.2 231.4 48.6 233 49.3 234.4 50.3 235.7 51.6 236.7 53 237.4 54.6 237.8 56.3 238 58 237.8 59.7 237.4 61.4 236.7 63 235.7 64.4 234.4 65.7 233 66.7 231.4 67.4 229.7 67.8 228 68 214 68 fill=blue
pline 238.0 58 262.0 58 262.0 58 290.0 58 navy
poly 290 73 292.4 72.9 294.8 72.8 297.2 72.4 299.6 71.8 302 71 304.4 69.9 306.8 68.6 309.2 67 311.6 65.2 314 63 314 63 311.6 60.8 309.2 59 306.8 57.4 304.4 56.1 302 55 299.6 54.2 297.2 53.6 294.8 53.2 292.4 53.1 290 53 292.2 55.5 293.8 58 294.7 60.5 295 63 294.7 65.5 293.8 68 292.2 70.5 fill=blue
line 290 68 293.8 68 navy
line 290 58 293.8 58 navy
line 314 63 328 63 navy
text 331 60.4 "y" left bold size=7.2
dot 250 105
pline 250.0 105 250.0 68 290.0 68 navy
poly 290 35 292.6 34.9 295.2 34.7 297.8 34.1 300.4 33.3 303 32.2 305.6 30.7 308.2 28.8 310.8 26.6 313.4 24 316 21 316 21 313.4 18 310.8 15.4 308.2 13.2 305.6 11.3 303 9.8 300.4 8.7 297.8 7.9 295.2 7.3 292.6 7.1 290 7 292.2 10.5 293.8 14 294.7 17.5 295 21 294.7 24.5 293.8 28 292.2 31.5 fill=blue
line 290 31.1 292.4 31.1 navy
line 290 24.4 294.7 24.4 navy
line 290 17.6 294.7 17.6 navy
line 290 10.9 292.4 10.9 navy
line 316 21 328 21 navy
text 331 18.4 "V" left bold size=7.2
pline 120.0 105 120.0 31.1 290.0 31.1 navy
dot 132 79
dot 144 53
pline 132.0 79 132.0 24.4 290.0 24.4 navy
pline 144.0 53 144.0 17.6 290.0 17.6 navy
pline 80.0 21 100.0 21 100.0 10.9 290.0 10.9 navy
:::

# 2.7 Multiplexers

A **multiplexer (MUX)** selects binary information from **one of many input lines** and sends it to a **single output line**. The choice is made by selection lines: **2^{n} input lines need n selection lines**. It is also called a **data selector**.

**Two-to-one multiplexer:** Y = S′I_{0} + SI_{1}. When S = 0, Y = I_{0}; when S = 1, Y = I_{1}.

**Four-to-one multiplexer:** Y = S_{1}′S_{0}′I_{0} + S_{1}′S_{0}I_{1} + S_{1}S_{0}′I_{2} + S_{1}S_{0}I_{3}.

| S_{1} | S_{0} | Y |
|---|---|---|
| 0 | 0 | I_{0} |
| 0 | 1 | I_{1} |
| 1 | 0 | I_{2} |
| 1 | 1 | I_{3} |

:::fig Logic diagrams of two multiplexers
type: draw
size: 460 162.9
text 27 45 "S" right bold size=7.4
line 30 47.6 46 47.6 navy
dot 38 47.6
poly 46 42.1 58 47.6 46 53.1 fill=blue
circle 60.3 47.6 2.3 thin fill=white
pline 62.6 47.6 68.0 47.6 68.0 118.6 90.0 118.6 navy
pline 38.0 47.6 38.0 82.6 90.0 82.6 navy
text 51 126 "I0" right bold size=7.4
line 54 128.6 90 128.6 navy
text 31 90 "I1" right bold size=7.4
line 34 92.6 90 92.6 navy
poly 90 113.6 104 113.6 105.7 113.8 107.4 114.2 109 114.9 110.4 115.9 111.7 117.2 112.7 118.6 113.4 120.2 113.8 121.9 114 123.6 113.8 125.3 113.4 127 112.7 128.6 111.7 130 110.4 131.3 109 132.3 107.4 133 105.7 133.4 104 133.6 90 133.6 fill=blue
poly 90 77.6 104 77.6 105.7 77.8 107.4 78.2 109 78.9 110.4 79.9 111.7 81.2 112.7 82.6 113.4 84.2 113.8 85.9 114 87.6 113.8 89.3 113.4 91 112.7 92.6 111.7 94 110.4 95.3 109 96.3 107.4 97 105.7 97.4 104 97.6 90 97.6 fill=blue
pline 114.0 123.6 128.0 123.6 128.0 110.6 140.0 110.6 navy
pline 114.0 87.6 128.0 87.6 128.0 100.6 140.0 100.6 navy
poly 140 115.6 142.4 115.5 144.8 115.4 147.2 115 149.6 114.4 152 113.6 154.4 112.5 156.8 111.2 159.2 109.6 161.6 107.8 164 105.6 164 105.6 161.6 103.4 159.2 101.6 156.8 100 154.4 98.7 152 97.6 149.6 96.8 147.2 96.2 144.8 95.8 142.4 95.7 140 95.6 142.2 98.1 143.8 100.6 144.7 103.1 145 105.6 144.7 108.1 143.8 110.6 142.2 113.1 fill=blue
line 140 110.6 143.8 110.6 navy
line 140 100.6 143.8 100.6 navy
line 164 105.6 174 105.6 navy
text 177 103 "Y" left bold size=7.2
line 210 153.5 320 153.5 navy
text 207 150.9 "I0" right bold size=7.4
line 254 145.6 320 145.6 navy
line 288 137.7 320 137.7 navy
poly 320 134.6 333 134.6 334.9 134.8 336.8 135.3 338.5 136.1 340.1 137.2 341.4 138.5 342.5 140.1 343.3 141.8 343.8 143.7 344 145.6 343.8 147.5 343.3 149.4 342.5 151.1 341.4 152.7 340.1 154 338.5 155.1 336.8 155.9 334.9 156.4 333 156.6 320 156.6 fill=blue
line 210 127.5 320 127.5 navy
text 207 124.9 "I1" right bold size=7.4
line 254 119.6 320 119.6 navy
line 274 111.7 320 111.7 navy
poly 320 108.6 333 108.6 334.9 108.8 336.8 109.3 338.5 110.1 340.1 111.2 341.4 112.5 342.5 114.1 343.3 115.8 343.8 117.7 344 119.6 343.8 121.5 343.3 123.4 342.5 125.1 341.4 126.7 340.1 128 338.5 129.1 336.8 129.9 334.9 130.4 333 130.6 320 130.6 fill=blue
line 210 101.5 320 101.5 navy
text 207 98.9 "I2" right bold size=7.4
line 240 93.6 320 93.6 navy
line 288 85.7 320 85.7 navy
poly 320 82.6 333 82.6 334.9 82.8 336.8 83.3 338.5 84.1 340.1 85.2 341.4 86.5 342.5 88.1 343.3 89.8 343.8 91.7 344 93.6 343.8 95.5 343.3 97.4 342.5 99.1 341.4 100.7 340.1 102 338.5 103.1 336.8 103.9 334.9 104.4 333 104.6 320 104.6 fill=blue
line 210 75.5 320 75.5 navy
text 207 72.9 "I3" right bold size=7.4
line 240 67.6 320 67.6 navy
line 274 59.7 320 59.7 navy
poly 320 56.6 333 56.6 334.9 56.8 336.8 57.3 338.5 58.1 340.1 59.2 341.4 60.5 342.5 62.1 343.3 63.8 343.8 65.7 344 67.6 343.8 69.5 343.3 71.4 342.5 73.1 341.4 74.7 340.1 76 338.5 77.1 336.8 77.9 334.9 78.4 333 78.6 320 78.6 fill=blue
line 240 29.6 240 93.6 navy
dot 240 38.6
dot 240 67.6
text 240 21 "S1" center bold size=7.4
pline 240.0 38.6 254.0 38.6 254.0 42.6 navy
poly 249 42.6 259 42.6 254 50.6 fill=blue
circle 254 52.8 2 thin fill=white
line 254 54.8 254 145.6 navy
dot 254 119.6
line 274 29.6 274 111.7 navy
dot 274 38.6
dot 274 59.7
text 274 21 "S0" center bold size=7.4
pline 274.0 38.6 288.0 38.6 288.0 42.6 navy
poly 283 42.6 293 42.6 288 50.6 fill=blue
circle 288 52.8 2 thin fill=white
line 288 54.8 288 137.7 navy
dot 288 85.7
pline 344.0 145.6 370.0 145.6 370.0 118.1 384.0 118.1 navy
pline 344.0 119.6 360.0 119.6 360.0 110.4 384.0 110.4 navy
pline 344.0 93.6 360.0 93.6 360.0 102.8 384.0 102.8 navy
pline 344.0 67.6 370.0 67.6 370.0 95.1 384.0 95.1 navy
poly 384 122.6 386.8 122.5 389.6 122.2 392.4 121.6 395.2 120.7 398 119.4 400.8 117.7 403.6 115.6 406.4 113 409.2 110 412 106.6 412 106.6 409.2 103.2 406.4 100.2 403.6 97.6 400.8 95.5 398 93.8 395.2 92.5 392.4 91.6 389.6 91 386.8 90.7 384 90.6 386.2 94.6 387.8 98.6 388.7 102.6 389 106.6 388.7 110.6 387.8 114.6 386.2 118.6 fill=blue
line 384 118.1 386.4 118.1 navy
line 384 110.4 388.7 110.4 navy
line 384 102.8 388.7 102.8 navy
line 384 95.1 386.4 95.1 navy
line 412 106.6 426 106.6 navy
text 429 104 "Y" left bold size=7.6
text 86 7 "(a) two-to-one" center bold size=7.2
text 320 7 "(b) four-to-one" center bold size=7.2
:::

Only one AND gate is open for each value of S_{1}S_{0}; the other AND gates give 0. The AND gates and inverters are like a decoder that decodes the selection lines. Several multiplexers with common selection lines choose between whole numbers: a **quadruple two-to-one multiplexer** selects one of two 4-bit numbers A and B. It may also have an enable input.

## 2.7.1 Boolean functions with a multiplexer

The decoder inside a multiplexer produces the minterms, and the data inputs choose which minterms are included. A function of **n variables** needs a multiplexer with only **n − 1 selection inputs**:

1. Write the truth table.
2. Connect the first n − 1 variables to the selection inputs, in order.
3. For each value of the selection, compare F with the last variable. The data input is **0, 1, the variable or its complement**.

:::note Example 8 (three variables, 4-to-1 MUX)
Implement F(x, y, z) = Σm(1, 2, 6, 7) with a 4-to-1 multiplexer. Connect x to S_{1} and y to S_{0}.

| x y | F for z = 0 | F for z = 1 | Data input |
|---|---|---|---|
| 0 0 | 0 (m_{0}) | 1 (m_{1}) | I_{0} = z |
| 0 1 | 1 (m_{2}) | 0 (m_{3}) | I_{1} = z′ |
| 1 0 | 0 (m_{4}) | 0 (m_{5}) | I_{2} = 0 |
| 1 1 | 1 (m_{6}) | 1 (m_{7}) | I_{3} = 1 |
:::

:::note Example 9 (four variables, 8-to-1 MUX)
Implement F(A, B, C, D) = Σm(1, 3, 4, 11, 12, 13, 14, 15) with an 8-to-1 multiplexer. A, B, C go to S_{2}, S_{1}, S_{0}.
ABC = 000: minterms 0, 1 → I_{0} = D. 001: 2, 3 → I_{1} = D. 010: 4, 5 → I_{2} = D′. 011: 6, 7 → I_{3} = 0.
ABC = 100: 8, 9 → I_{4} = 0. 101: 10, 11 → I_{5} = D. 110: 12, 13 → I_{6} = 1. 111: 14, 15 → I_{7} = 1.
:::

:::fig Functions of Examples 8 and 9 made with multiplexers
type: draw
size: 460 144.6
poly 89 42.6 151 42.6 151 118.6 89 118.6 thin fill=blue
text 122 78 "4-to-1" center bold size=7.2
line 73 111.6 89 111.6 navy
text 92 109 "I0" left size=6
text 70 109 "z" right bold size=7.2
line 73 90.9 89 90.9 navy
text 92 88.3 "I1" left size=6
text 70 88.3 "z′" right bold size=7.2
line 73 70.3 89 70.3 navy
text 92 67.7 "I2" left size=6
text 70 67.7 "0" right bold size=7.2
line 73 49.6 89 49.6 navy
text 92 47 "I3" left size=6
text 70 47 "1" right bold size=7.2
line 111 30.6 111 42.6 navy
text 111 45 "S1" center size=5.8
text 111 23 "x" center bold size=7.2
line 129 30.6 129 42.6 navy
text 129 45 "S0" center size=5.8
text 129 23 "y" center bold size=7.2
line 151 80.6 167 80.6 navy
text 170 78 "F" left bold size=7.4
poly 295 26.6 365 26.6 365 138.6 295 138.6 thin fill=blue
text 332 80 "8-to-1" center bold size=7.2
line 279 131.6 295 131.6 navy
text 298 129 "I0" left size=6
text 276 129 "D" right bold size=7.2
line 279 117.6 295 117.6 navy
text 298 115 "I1" left size=6
text 276 115 "D" right bold size=7.2
line 279 103.6 295 103.6 navy
text 298 101 "I2" left size=6
text 276 101 "D′" right bold size=7.2
line 279 89.6 295 89.6 navy
text 298 87 "I3" left size=6
text 276 87 "0" right bold size=7.2
line 279 75.6 295 75.6 navy
text 298 73 "I4" left size=6
text 276 73 "0" right bold size=7.2
line 279 61.6 295 61.6 navy
text 298 59 "I5" left size=6
text 276 59 "D" right bold size=7.2
line 279 47.6 295 47.6 navy
text 298 45 "I6" left size=6
text 276 45 "1" right bold size=7.2
line 279 33.6 295 33.6 navy
text 298 31 "I7" left size=6
text 276 31 "1" right bold size=7.2
line 312 14.6 312 26.6 navy
text 312 29 "S2" center size=5.8
text 312 7 "A" center bold size=7.2
line 330 14.6 330 26.6 navy
text 330 29 "S1" center size=5.8
text 330 7 "B" center bold size=7.2
line 348 14.6 348 26.6 navy
text 348 29 "S0" center size=5.8
text 348 7 "C" center bold size=7.2
line 365 82.6 381 82.6 navy
text 384 80 "F" left bold size=7.4
:::

## 2.7.2 Three-state gates

A **three-state gate** has a third state besides 0 and 1: the **high-impedance state**, in which the output behaves like an open circuit. A control input C selects it. When C = 1 the buffer gives Y = A. When C = 0 the output is disconnected, whatever A is.

Because a disconnected output does not disturb the line, the outputs of many three-state gates can be joined to form a **common bus line**. **No more than one** gate may be active at a time. A multiplexer can be made in this way.

:::fig Three-state gates
type: draw
size: 460 109.6
text 27 82 "A" right bold size=7.4
line 30 84.6 52 84.6 navy
poly 52 72.6 76 84.6 52 96.6 fill=blue
line 76 84.6 96 84.6 navy
text 99 82 "Y = A if C = 1" left bold size=7.2
text 99 70 "high impedance if C = 0" left size=7
pline 64.0 78.6 64.0 60.6 30.0 60.6 navy
text 27 58 "C" right bold size=7.4
text 293 90 "I0" right bold size=7.4
line 296 92.6 330 92.6 navy
poly 330 81.6 352 92.6 330 103.6 fill=blue
pline 352.0 92.6 380.0 92.6 380.0 68.6 navy
text 293 42 "I1" right bold size=7.4
line 296 44.6 330 44.6 navy
poly 330 33.6 352 44.6 330 55.6 fill=blue
pline 352.0 44.6 380.0 44.6 380.0 68.6 navy
line 380 68.6 400 68.6 navy
dot 380 68.6
text 403 66 "Y" left bold size=7.4
text 253 22 "S" right bold size=7.4
pline 256.0 24.6 340.0 24.6 340.0 39.1 navy
dot 268 24.6
pline 268.0 24.6 268.0 70.6 280.0 70.6 navy
poly 280 65.1 292 70.6 280 76.1 fill=blue
circle 294.3 70.6 2.3 thin fill=white
pline 296.6 70.6 340.0 70.6 340.0 87.1 navy
text 64 26 "(a) three-state buffer" center bold size=7.2
text 330 7 "(b) two-to-one multiplexer" center bold size=7.2
:::

# 2.8 Sequential Circuits

A **sequential circuit** is a combinational circuit with **storage elements** connected in a feedback path. The binary information stored at any time is the **present state** of the circuit. The inputs and the present state together decide the outputs and the **next state**. So the behaviour depends on a **time sequence** of inputs, outputs and states.

:::fig Block diagram of a clocked sequential circuit
type: draw
size: 460 100
poly 170 60 290 60 290 94 170 94 thin fill=blue
text 230 74.3 "Combinational circuit" center bold size=7.4
poly 170 7 290 7 290 35 170 35 thin fill=cream
text 230 18.3 "Storage elements" center bold size=7.4
arrow 110 86 170 86 navy
text 107 83.4 "Inputs" right bold size=7.4
arrow 290 86 350 86 navy
text 353 83.4 "Outputs" left bold size=7.4
pline 290.0 68 326.0 68 326.0 25 navy
arrow 326 25 290 25 navy
text 330 44.4 "next state" left size=7
pline 170.0 21 134.0 21 134.0 68 navy
arrow 134 68 170 68 navy
text 130 42.4 "present state" right size=7
arrow 326 13 290 13 navy
text 329 10.4 "clock pulses" left size=7
:::

| Type | When the state can change | Storage elements |
|---|---|---|
| **Synchronous** | Only at fixed instants, set by clock pulses | Flip-flops |
| **Asynchronous** | At any time, when an input changes | Latches or time-delay elements |

A synchronous circuit uses a **clock generator** that gives a train of pulses. The storage elements change only when a pulse arrives, so such circuits are called **clocked sequential circuits**. They rarely have instability problems, and their timing is easy to divide into separate steps. That is why they are used most.

| Combinational circuit | Sequential circuit |
|---|---|
| Output depends only on the present input | Output depends on present input and present state |
| No memory, no feedback | Has storage elements in a feedback path |
| No clock | Usually controlled by a clock |
| Described by a truth table | Described by a state table or state diagram |
| Example: adder, multiplexer, decoder | Example: counter, register |

# 2.9 Storage Elements: Latches

A storage element keeps a binary state as long as power is on, until an input signal tells it to change.

- **Latch:** works with **signal levels** (level sensitive).
- **Flip-flop:** controlled by a **clock transition** (edge sensitive). Flip-flops are built from latches.

## 2.9.1 SR latch

The **SR latch** has two cross-coupled NOR gates (or two NAND gates), with inputs S (set) and R (reset). When Q = 1 and Q′ = 0 it is in the **set state**; when Q = 0 and Q′ = 1, in the **reset state**.

:::fig SR latch with NOR gates and with NAND gates
type: draw
size: 460 95.6
poly 90 89.6 92.4 89.5 94.8 89.4 97.2 89 99.6 88.4 102 87.6 104.4 86.5 106.8 85.2 109.2 83.6 111.6 81.8 114 79.6 114 79.6 111.6 77.4 109.2 75.6 106.8 74 104.4 72.7 102 71.6 99.6 70.8 97.2 70.2 94.8 69.8 92.4 69.7 90 69.6 92.2 72.1 93.8 74.6 94.7 77.1 95 79.6 94.7 82.1 93.8 84.6 92.2 87.1 fill=blue
line 90 84.6 93.8 84.6 navy
line 90 74.6 93.8 74.6 navy
circle 116.3 79.6 2.3 thin fill=white
poly 90 45.6 92.4 45.5 94.8 45.4 97.2 45 99.6 44.4 102 43.6 104.4 42.5 106.8 41.2 109.2 39.6 111.6 37.8 114 35.6 114 35.6 111.6 33.4 109.2 31.6 106.8 30 104.4 28.7 102 27.6 99.6 26.8 97.2 26.2 94.8 25.8 92.4 25.7 90 25.6 92.2 28.1 93.8 30.6 94.7 33.1 95 35.6 94.7 38.1 93.8 40.6 92.2 43.1 fill=blue
line 90 40.6 93.8 40.6 navy
line 90 30.6 93.8 30.6 navy
circle 116.3 35.6 2.3 thin fill=white
line 64 84.6 90 84.6 navy
line 64 30.6 90 30.6 navy
text 61 82 "R" right bold size=7.4
text 61 28 "S" right bold size=7.4
line 118.6 79.6 146.6 79.6 navy
line 118.6 35.6 146.6 35.6 navy
dot 128.6 79.6
dot 128.6 35.6
text 149.6 77 "Q" left bold size=7.4
text 149.6 33 "Q′" left bold size=7.4
pline 128.6 79.6 128.6 63.6 78.0 52.6 78.0 40.6 90.0 40.6 navy
pline 128.6 35.6 128.6 51.6 78.0 62.6 78.0 74.6 90.0 74.6 navy
poly 310 69.6 324 69.6 325.7 69.8 327.4 70.2 329 70.9 330.4 71.9 331.7 73.2 332.7 74.6 333.4 76.2 333.8 77.9 334 79.6 333.8 81.3 333.4 83 332.7 84.6 331.7 86 330.4 87.3 329 88.3 327.4 89 325.7 89.4 324 89.6 310 89.6 fill=blue
circle 336.3 79.6 2.3 thin fill=white
poly 310 25.6 324 25.6 325.7 25.8 327.4 26.2 329 26.9 330.4 27.9 331.7 29.2 332.7 30.6 333.4 32.2 333.8 33.9 334 35.6 333.8 37.3 333.4 39 332.7 40.6 331.7 42 330.4 43.3 329 44.3 327.4 45 325.7 45.4 324 45.6 310 45.6 fill=blue
circle 336.3 35.6 2.3 thin fill=white
line 284 84.6 310 84.6 navy
line 284 30.6 310 30.6 navy
text 281 82 "S" right bold size=7.4
text 281 28 "R" right bold size=7.4
line 338.6 79.6 366.6 79.6 navy
line 338.6 35.6 366.6 35.6 navy
dot 348.6 79.6
dot 348.6 35.6
text 369.6 77 "Q" left bold size=7.4
text 369.6 33 "Q′" left bold size=7.4
pline 348.6 79.6 348.6 63.6 298.0 52.6 298.0 40.6 310.0 40.6 navy
pline 348.6 35.6 348.6 51.6 298.0 62.6 298.0 74.6 310.0 74.6 navy
text 104 7 "(a) NOR latch (inputs normally 0)" center bold size=7.2
text 324 7 "(b) NAND latch (inputs normally 1)" center bold size=7.2
:::

**SR latch with NOR gates:**

| S | R | Q | Q′ | Action |
|---|---|---|---|---|
| 1 | 0 | 1 | 0 | Set |
| 0 | 0 | 1 | 0 | No change (after S = 1, R = 0) |
| 0 | 1 | 0 | 1 | Reset |
| 0 | 0 | 0 | 1 | No change (after S = 0, R = 1) |
| 1 | 1 | 0 | 0 | **Forbidden** |

Normally both inputs stay at 0. A short 1 on S sets the latch, and it stays set after S returns to 0. If **both S and R are 1**, both outputs become 0, so they are no longer complements. If both then return to 0 together, the next state cannot be predicted: it depends on which input reaches 0 last. So this input must be avoided.

**SR latch with NAND gates (S′R′ latch):** normally both inputs stay at **1**. A 0 on S sets the latch and a 0 on R resets it. Both inputs at 0 are forbidden, because both outputs become 1.

| S | R | Q | Q′ | Action |
|---|---|---|---|---|
| 1 | 0 | 0 | 1 | Reset |
| 1 | 1 | 0 | 1 | No change (after S = 1, R = 0) |
| 0 | 1 | 1 | 0 | Set |
| 1 | 1 | 1 | 0 | No change (after S = 0, R = 1) |
| 0 | 0 | 1 | 1 | **Forbidden** |

## 2.9.2 SR latch with control input

Two more NAND gates and an **enable input En** decide when the latch may change.

:::fig SR latch with control (enable) input
type: draw
size: 460 87
poly 130 61 144 61 145.7 61.2 147.4 61.6 149 62.3 150.4 63.3 151.7 64.6 152.7 66 153.4 67.6 153.8 69.3 154 71 153.8 72.7 153.4 74.4 152.7 76 151.7 77.4 150.4 78.7 149 79.7 147.4 80.4 145.7 80.8 144 81 130 81 fill=blue
circle 156.3 71 2.3 thin fill=white
poly 130 7 144 7 145.7 7.2 147.4 7.6 149 8.3 150.4 9.3 151.7 10.6 152.7 12 153.4 13.6 153.8 15.3 154 17 153.8 18.7 153.4 20.4 152.7 22 151.7 23.4 150.4 24.7 149 25.7 147.4 26.4 145.7 26.8 144 27 130 27 fill=blue
circle 156.3 17 2.3 thin fill=white
line 70 76 130 76 navy
text 67 73.4 "S" right bold size=7.4
line 70 12 130 12 navy
text 67 9.4 "R" right bold size=7.4
line 70 44 110 44 navy
text 67 41.4 "En" right bold size=7.4
dot 110 44
pline 130.0 66 110.0 66 110.0 22 130.0 22 navy
poly 230 56 244 56 245.7 56.2 247.4 56.6 249 57.3 250.4 58.3 251.7 59.6 252.7 61 253.4 62.6 253.8 64.3 254 66 253.8 67.7 253.4 69.4 252.7 71 251.7 72.4 250.4 73.7 249 74.7 247.4 75.4 245.7 75.8 244 76 230 76 fill=blue
circle 256.3 66 2.3 thin fill=white
poly 230 12 244 12 245.7 12.2 247.4 12.6 249 13.3 250.4 14.3 251.7 15.6 252.7 17 253.4 18.6 253.8 20.3 254 22 253.8 23.7 253.4 25.4 252.7 27 251.7 28.4 250.4 29.7 249 30.7 247.4 31.4 245.7 31.8 244 32 230 32 fill=blue
circle 256.3 22 2.3 thin fill=white
line 204 71 230 71 navy
line 204 17 230 17 navy
text 201 68.4 "" right bold size=7.4
text 201 14.4 "" right bold size=7.4
line 258.6 66 286.6 66 navy
line 258.6 22 286.6 22 navy
dot 268.6 66
dot 268.6 22
text 289.6 63.4 "Q" left bold size=7.4
text 289.6 19.4 "Q′" left bold size=7.4
pline 268.6 66 268.6 50 218.0 39 218.0 27 230.0 27 navy
pline 268.6 22 268.6 38 218.0 49 218.0 61 230.0 61 navy
line 158.6 71 204 71 navy
line 158.6 17 204 17 navy
:::

| En | S | R | Next state of Q |
|---|---|---|---|
| 0 | X | X | No change |
| 1 | 0 | 0 | No change |
| 1 | 0 | 1 | Q = 0, reset |
| 1 | 1 | 0 | Q = 1, set |
| 1 | 1 | 1 | Indeterminate |

## 2.9.3 D latch (transparent latch)

The indeterminate state is removed by making sure that S and R are **never 1 at the same time**. The **D latch** has only two inputs, D (data) and En. D goes to the S input and D′ to the R input.

:::fig D latch and its graphic symbol
type: draw
size: 460 94.6
poly 130 68.6 144 68.6 145.7 68.8 147.4 69.2 149 69.9 150.4 70.9 151.7 72.2 152.7 73.6 153.4 75.2 153.8 76.9 154 78.6 153.8 80.3 153.4 82 152.7 83.6 151.7 85 150.4 86.3 149 87.3 147.4 88 145.7 88.4 144 88.6 130 88.6 fill=blue
circle 156.3 78.6 2.3 thin fill=white
poly 130 14.6 144 14.6 145.7 14.8 147.4 15.2 149 15.9 150.4 16.9 151.7 18.2 152.7 19.6 153.4 21.2 153.8 22.9 154 24.6 153.8 26.3 153.4 28 152.7 29.6 151.7 31 150.4 32.3 149 33.3 147.4 34 145.7 34.4 144 34.6 130 34.6 fill=blue
circle 156.3 24.6 2.3 thin fill=white
line 54 83.6 130 83.6 navy
text 51 81 "D" right bold size=7.4
dot 68 83.6
pline 68.0 83.6 68.0 19.6 80.0 19.6 navy
poly 80 14.1 92 19.6 80 25.1 fill=blue
circle 94.3 19.6 2.3 thin fill=white
line 96.6 19.6 130 19.6 navy
line 54 51.6 110 51.6 navy
text 51 49 "En" right bold size=7.4
dot 110 51.6
pline 130.0 73.6 110.0 73.6 110.0 29.6 130.0 29.6 navy
poly 230 63.6 244 63.6 245.7 63.8 247.4 64.2 249 64.9 250.4 65.9 251.7 67.2 252.7 68.6 253.4 70.2 253.8 71.9 254 73.6 253.8 75.3 253.4 77 252.7 78.6 251.7 80 250.4 81.3 249 82.3 247.4 83 245.7 83.4 244 83.6 230 83.6 fill=blue
circle 256.3 73.6 2.3 thin fill=white
poly 230 19.6 244 19.6 245.7 19.8 247.4 20.2 249 20.9 250.4 21.9 251.7 23.2 252.7 24.6 253.4 26.2 253.8 27.9 254 29.6 253.8 31.3 253.4 33 252.7 34.6 251.7 36 250.4 37.3 249 38.3 247.4 39 245.7 39.4 244 39.6 230 39.6 fill=blue
circle 256.3 29.6 2.3 thin fill=white
line 204 78.6 230 78.6 navy
line 204 24.6 230 24.6 navy
text 201 76 "" right bold size=7.4
text 201 22 "" right bold size=7.4
line 258.6 73.6 286.6 73.6 navy
line 258.6 29.6 286.6 29.6 navy
dot 268.6 73.6
dot 268.6 29.6
text 289.6 71 "Q" left bold size=7.4
text 289.6 27 "Q′" left bold size=7.4
pline 268.6 73.6 268.6 57.6 218.0 46.6 218.0 34.6 230.0 34.6 navy
pline 268.6 29.6 268.6 45.6 218.0 56.6 218.0 68.6 230.0 68.6 navy
line 158.6 78.6 204 78.6 navy
line 158.6 24.6 204 24.6 navy
poly 368 28.6 412 28.6 412 74.6 368 74.6 thin fill=blue
line 368 63.6 356 63.6 navy
text 371 61 "D" left size=6.6
text 353 61 "D" right bold size=7.2
line 368 39.6 356 39.6 navy
text 371 37 "En" left size=6.6
text 353 37 "En" right bold size=7.2
line 412 63.6 424 63.6 navy
text 409 61 "Q" right size=6.6
text 427 61 "Q" left bold size=7.2
line 416.6 39.6 428.6 39.6 navy
circle 414.3 39.6 2.3 thin fill=white
text 409 37 "Q′" right size=6.6
text 431.6 37 "Q′" left bold size=7.2
text 390 7 "symbol" center italic size=7
:::

| En | D | Next state of Q |
|---|---|---|
| 0 | X | No change |
| 1 | 0 | Q = 0, reset |
| 1 | 1 | Q = 1, set |

While En = 1 the output **follows** the data input. So the latch is called **transparent**. When En goes to 0, the value that was at D at that moment is held.

# 2.10 Storage Elements: Flip-Flops

The change of state of a latch or flip-flop is called a **trigger**. In a latch the trigger is a **level**. If the output of a latch is fed back to its input through some gates, the state may change again and again as long as the enable is 1. A **flip-flop** avoids this because it responds only to the **transition** of the clock: from 0 to 1 (**positive edge**) or from 1 to 0 (**negative edge**).

:::fig Clock response of a latch and of edge-triggered flip-flops
type: draw
size: 460 59.6
poly 60 27.6 85 27.6 85 53.6 60 53.6 thin fill=cream
poly 105 27.6 130 27.6 130 53.6 105 53.6 thin fill=cream
pline 40.0 27.6 60.0 27.6 60.0 53.6 85.0 53.6 85.0 27.6 105.0 27.6 105.0 53.6 130.0 53.6 130.0 27.6 140.0 27.6 navy
text 90 7 "Response to a positive level" center bold size=7.2
pline 185.0 27.6 205.0 27.6 205.0 53.6 230.0 53.6 230.0 27.6 250.0 27.6 250.0 53.6 275.0 53.6 275.0 27.6 285.0 27.6 navy
line 205 27.6 205 53.6 red thick
arrow 205 34.6 205 47.6 red
line 250 27.6 250 53.6 red thick
arrow 250 34.6 250 47.6 red
text 235 7 "Positive-edge response" center bold size=7.2
pline 330.0 27.6 350.0 27.6 350.0 53.6 375.0 53.6 375.0 27.6 395.0 27.6 395.0 53.6 420.0 53.6 420.0 27.6 430.0 27.6 navy
line 375 27.6 375 53.6 red thick
arrow 375 46.6 375 33.6 red
line 420 27.6 420 53.6 red thick
arrow 420 46.6 420 33.6 red
text 380 7 "Negative-edge response" center bold size=7.2
:::

## 2.10.1 Edge-triggered D flip-flop: master-slave

Two D latches and an inverter make a **negative-edge-triggered** D flip-flop.

:::fig Master-slave D flip-flop (triggers on the negative edge)
type: draw
size: 460 89
text 41 68.4 "D" right bold size=7.4
line 44 71 120 71 navy
poly 120 35 180 35 180 83 120 83 thin fill=blue
text 150 60.8 "D latch" center bold size=7
text 150 52.2 "(master)" center bold size=7
line 120 71 120 71 navy
text 123 68.4 "D" left size=6.6
line 120 47 120 47 navy
text 123 44.4 "En" left size=6.6
line 180 71 180 71 navy
text 177 68.4 "Q" right size=6.6
line 180 71 250 71 navy
text 215 74.4 "Y" center bold size=7.4
poly 250 35 310 35 310 83 250 83 thin fill=cream
text 280 60.8 "D latch" center bold size=7
text 280 52.2 "(slave)" center bold size=7
line 250 71 250 71 navy
text 253 68.4 "D" left size=6.6
line 250 47 250 47 navy
text 253 44.4 "En" left size=6.6
line 310 71 310 71 navy
text 307 68.4 "Q" right size=6.6
line 314.6 47 314.6 47 navy
circle 312.3 47 2.3 thin fill=white
text 307 44.4 "Q′" right size=6.6
line 310 71 340 71 navy
text 343 68.4 "Q" left bold size=7.4
line 314.6 47 340 47 navy
text 343 44.4 "Q′" left bold size=7.4
text 41 10.4 "Clk" right bold size=7.4
line 44 13 200 13 navy
dot 90 13
pline 90.0 13 90.0 47 120.0 47 navy
poly 200 7 213 13 200 19 fill=blue
circle 215.3 13 2.3 thin fill=white
pline 217.6 13 234.0 13 234.0 47 250.0 47 navy
:::

- **Clk = 1:** the master is enabled and Y follows D. The slave is disabled, so Q does not change.
- **Clk goes to 0:** the master is disabled and holds the last value of D. The slave is enabled, so Q takes the value of Y.

So Q can change only when the clock goes from 1 to 0, and it takes the value that D had **just before** that edge. With an extra inverter at the clock, the flip-flop triggers on the positive edge.

:::note Example 10 (latch and flip-flop compared)
The same D and clock are applied to a D latch (enabled when Clk = 1) and to a positive-edge-triggered D flip-flop. Both start at 0. Compare the outputs.
The latch output follows every change of D while Clk = 1. The flip-flop output changes only at the rising edges and keeps that value for a whole clock period.
:::

:::fig Outputs of a D latch and of a positive-edge-triggered D flip-flop for the same input
type: draw
size: 460 107
pline 110.0 83 122.5 83 122.5 83 135.0 83 135.0 96 147.5 96 147.5 96 160.0 96 160.0 83 172.5 83 172.5 83 185.0 83 185.0 96 197.5 96 197.5 96 210.0 96 210.0 83 222.5 83 222.5 83 235.0 83 235.0 96 247.5 96 247.5 96 260.0 96 260.0 83 272.5 83 272.5 83 285.0 83 285.0 96 297.5 96 297.5 96 310.0 96 310.0 83 322.5 83 322.5 83 335.0 83 335.0 96 347.5 96 347.5 96 360.0 96 360.0 83 372.5 83 372.5 83 385.0 83 385.0 96 397.5 96 397.5 96 410.0 96 navy
text 104 86.9 "Clk" right bold size=7.4
pline 110.0 59 122.5 59 122.5 72 135.0 72 135.0 72 147.5 72 147.5 72 160.0 72 160.0 72 172.5 72 172.5 59 185.0 59 185.0 59 197.5 59 197.5 72 210.0 72 210.0 72 222.5 72 222.5 72 235.0 72 235.0 72 247.5 72 247.5 59 260.0 59 260.0 59 272.5 59 272.5 59 285.0 59 285.0 59 297.5 59 297.5 72 310.0 72 310.0 72 322.5 72 322.5 72 335.0 72 335.0 72 347.5 72 347.5 59 360.0 59 360.0 59 372.5 59 372.5 72 385.0 72 385.0 72 397.5 72 397.5 72 410.0 72 navy
text 104 62.9 "D" right bold size=7.4
pline 110.0 35 122.5 35 122.5 35 135.0 35 135.0 48 147.5 48 147.5 48 160.0 48 160.0 48 172.5 48 172.5 48 185.0 48 185.0 35 197.5 35 197.5 48 210.0 48 210.0 48 222.5 48 222.5 48 235.0 48 235.0 48 247.5 48 247.5 35 260.0 35 260.0 35 272.5 35 272.5 35 285.0 35 285.0 35 297.5 35 297.5 48 310.0 48 310.0 48 322.5 48 322.5 48 335.0 48 335.0 48 347.5 48 347.5 35 360.0 35 360.0 35 372.5 35 372.5 35 385.0 35 385.0 48 397.5 48 397.5 48 410.0 48 red
text 104 38.9 "Q (latch)" right bold size=7.4
pline 110.0 11 122.5 11 122.5 11 135.0 11 135.0 24 147.5 24 147.5 24 160.0 24 160.0 24 172.5 24 172.5 24 185.0 24 185.0 11 197.5 11 197.5 11 210.0 11 210.0 11 222.5 11 222.5 11 235.0 11 235.0 24 247.5 24 247.5 24 260.0 24 260.0 24 272.5 24 272.5 24 285.0 24 285.0 11 297.5 11 297.5 11 310.0 11 310.0 11 322.5 11 322.5 11 335.0 11 335.0 24 347.5 24 347.5 24 360.0 24 360.0 24 372.5 24 372.5 24 385.0 24 385.0 24 397.5 24 397.5 24 410.0 24 red
text 104 14.9 "Q (flip-flop)" right bold size=7.4
line 135 7 135 101 cons
line 185 7 185 101 cons
line 235 7 235 101 cons
line 285 7 285 101 cons
line 335 7 335 101 cons
line 385 7 385 101 cons
:::

## 2.10.2 Edge-triggered D flip-flop with three latches

This better circuit uses **three SR latches made with six NAND gates**. Two latches respond to the inputs D and Clk, and the third gives the outputs.

:::fig Positive-edge-triggered D flip-flop made with six NAND gates
type: draw
size: 460 145
poly 150 119 164 119 165.7 119.2 167.4 119.6 169 120.3 170.4 121.3 171.7 122.6 172.7 124 173.4 125.6 173.8 127.3 174 129 173.8 130.7 173.4 132.4 172.7 134 171.7 135.4 170.4 136.7 169 137.7 167.4 138.4 165.7 138.8 164 139 150 139 fill=blue
circle 176.3 129 2.3 thin fill=white
poly 150 85 164 85 165.7 85.2 167.4 85.6 169 86.3 170.4 87.3 171.7 88.6 172.7 90 173.4 91.6 173.8 93.3 174 95 173.8 96.7 173.4 98.4 172.7 100 171.7 101.4 170.4 102.7 169 103.7 167.4 104.4 165.7 104.8 164 105 150 105 fill=blue
circle 176.3 95 2.3 thin fill=white
poly 150 39 162 39 164.1 39.2 166.1 39.7 168 40.6 169.7 41.8 171.2 43.3 172.4 45 173.3 46.9 173.8 48.9 174 51 173.8 53.1 173.3 55.1 172.4 57 171.2 58.7 169.7 60.2 168 61.4 166.1 62.3 164.1 62.8 162 63 150 63 fill=blue
circle 176.3 51 2.3 thin fill=white
poly 150 7 164 7 165.7 7.2 167.4 7.6 169 8.3 170.4 9.3 171.7 10.6 172.7 12 173.4 13.6 173.8 15.3 174 17 173.8 18.7 173.4 20.4 172.7 22 171.7 23.4 170.4 24.7 169 25.7 167.4 26.4 165.7 26.8 164 27 150 27 fill=blue
circle 176.3 17 2.3 thin fill=white
pline 178.6 129 188.6 129 188.6 117 136.0 107 136.0 100 150.0 100 navy
dot 188.6 95
pline 188.6 95 188.6 107 136.0 117 136.0 124 150.0 124 navy
pline 188.6 95 188.6 77 136.0 69 136.0 59.6 150.0 59.6 navy
dot 188.6 51
pline 188.6 51 188.6 39 136.0 29 136.0 22 150.0 22 navy
pline 178.6 17 188.6 17 188.6 30 136.0 39 136.0 42.4 150.0 42.4 navy
dot 136 39
pline 136.0 39 116.0 39 116.0 134 150.0 134 navy
text 77 70.4 "Clk" right bold size=7.4
line 80 73 126 73 navy
dot 126 73
pline 150.0 90 126.0 90 126.0 51 150.0 51 navy
text 77 9.4 "D" right bold size=7.4
line 80 12 150 12 navy
poly 280 83 294 83 295.7 83.2 297.4 83.6 299 84.3 300.4 85.3 301.7 86.6 302.7 88 303.4 89.6 303.8 91.3 304 93 303.8 94.7 303.4 96.4 302.7 98 301.7 99.4 300.4 100.7 299 101.7 297.4 102.4 295.7 102.8 294 103 280 103 fill=blue
circle 306.3 93 2.3 thin fill=white
poly 280 43 294 43 295.7 43.2 297.4 43.6 299 44.3 300.4 45.3 301.7 46.6 302.7 48 303.4 49.6 303.8 51.3 304 53 303.8 54.7 303.4 56.4 302.7 58 301.7 59.4 300.4 60.7 299 61.7 297.4 62.4 295.7 62.8 294 63 280 63 fill=blue
circle 306.3 53 2.3 thin fill=white
pline 178.6 95 240.0 95 240.0 98 280.0 98 navy
pline 178.6 51 240.0 51 240.0 48 280.0 48 navy
text 214 99.4 "S" center bold size=7.4
text 214 40.4 "R" center bold size=7.4
line 308.6 93 338.6 93 navy
line 308.6 53 338.6 53 navy
dot 320.6 93
dot 320.6 53
text 341.6 90.4 "Q" left bold size=7.4
text 341.6 50.4 "Q′" left bold size=7.4
pline 320.6 93 320.6 78 268.0 68 268.0 58 280.0 58 navy
pline 320.6 53 320.6 68 268.0 78 268.0 88 280.0 88 navy
:::

- **Clk = 0:** S = R = 1, so the output latch does not change.
- **D = 0 when Clk becomes 1:** R changes to 0 and the output is **reset**, Q = 0. If D changes while Clk = 1, R stays at 0, so the output does not change.
- **D = 1 when Clk becomes 1:** S changes to 0 and the output is **set**, Q = 1. Later changes of D have no effect.

**Timing terms:**

- **Setup time:** D must be steady for this time **before** the clock edge.
- **Hold time:** D must stay steady for this time **after** the clock edge.
- **Propagation delay:** the time from the clock edge to the new value at the output.

**Graphic symbols:** a small triangle (the **dynamic indicator**) at the clock input means edge-triggered. A bubble in front of it means the negative edge.

:::fig Graphic symbols of latches and flip-flops
type: draw
size: 460 73.6
poly 40 23.6 80 23.6 80 67.6 40 67.6 thin fill=blue
line 40 57.6 30 57.6 navy
text 43 55 "S" left size=6.6
text 27 55 "S" right bold size=7.2
line 40 33.6 30 33.6 navy
text 43 31 "R" left size=6.6
text 27 31 "R" right bold size=7.2
line 80 57.6 90 57.6 navy
text 93 55 "Q" left bold size=7.2
line 84.6 33.6 94.6 33.6 navy
circle 82.3 33.6 2.3 thin fill=white
text 97.6 31 "Q′" left bold size=7.2
text 60 7 "SR latch" center bold size=7
poly 150 23.6 190 23.6 190 67.6 150 67.6 thin fill=blue
line 150 57.6 140 57.6 navy
text 153 55 "D" left size=6.6
text 137 55 "D" right bold size=7.2
line 150 33.6 140 33.6 navy
text 153 31 "En" left size=6.6
text 137 31 "En" right bold size=7.2
line 190 57.6 200 57.6 navy
text 203 55 "Q" left bold size=7.2
line 194.6 33.6 204.6 33.6 navy
circle 192.3 33.6 2.3 thin fill=white
text 207.6 31 "Q′" left bold size=7.2
text 170 7 "D latch" center bold size=7
poly 260 23.6 300 23.6 300 67.6 260 67.6 thin fill=blue
line 260 57.6 250 57.6 navy
text 263 55 "D" left size=6.6
text 247 55 "D" right bold size=7.2
line 260 33.6 250 33.6 navy
pline 260.0 37.6 266.0 33.6 260.0 29.6 thin
text 247 31 "Clk" right bold size=7.2
line 300 57.6 310 57.6 navy
text 313 55 "Q" left bold size=7.2
line 304.6 33.6 314.6 33.6 navy
circle 302.3 33.6 2.3 thin fill=white
text 317.6 31 "Q′" left bold size=7.2
text 280 7 "D, positive edge" center bold size=7
poly 370 23.6 410 23.6 410 67.6 370 67.6 thin fill=blue
line 370 57.6 360 57.6 navy
text 373 55 "D" left size=6.6
text 357 55 "D" right bold size=7.2
line 365.4 33.6 355.4 33.6 navy
circle 367.7 33.6 2.3 thin fill=white
pline 370.0 37.6 376.0 33.6 370.0 29.6 thin
text 352.4 31 "Clk" right bold size=7.2
line 410 57.6 420 57.6 navy
text 423 55 "Q" left bold size=7.2
line 414.6 33.6 424.6 33.6 navy
circle 412.3 33.6 2.3 thin fill=white
text 427.6 31 "Q′" left bold size=7.2
text 390 7 "D, negative edge" center bold size=7
:::

## 2.10.3 JK and T flip-flops

The D flip-flop is the cheapest and most used, because it needs the fewest gates. Other types are made from it with a little logic.

**JK flip-flop:** does three operations: set (J = 1), reset (K = 1) and **complement** (J = K = 1). The D input of the flip-flop is **D = JQ′ + K′Q**.

**T (toggle) flip-flop:** a **complementing** flip-flop. It is a JK flip-flop with J and K joined, or a D flip-flop with **D = T ⊕ Q = TQ′ + T′Q**. It is useful in counters.

:::fig JK and T flip-flops
type: draw
size: 460 135.6
text 17 107 "J" right bold size=7.4
line 20 109.6 52 109.6 navy
poly 52 94.6 66 94.6 67.7 94.8 69.4 95.2 71 95.9 72.4 96.9 73.7 98.2 74.7 99.6 75.4 101.2 75.8 102.9 76 104.6 75.8 106.3 75.4 108 74.7 109.6 73.7 111 72.4 112.3 71 113.3 69.4 114 67.7 114.4 66 114.6 52 114.6 fill=blue
text 17 75 "K" right bold size=7.4
line 20 77.6 28 77.6 navy
poly 28 72.1 40 77.6 28 83.1 fill=blue
circle 42.3 77.6 2.3 thin fill=white
line 44.6 77.6 52 77.6 navy
poly 52 62.6 66 62.6 67.7 62.8 69.4 63.2 71 63.9 72.4 64.9 73.7 66.2 74.7 67.6 75.4 69.2 75.8 70.9 76 72.6 75.8 74.3 75.4 76 74.7 77.6 73.7 79 72.4 80.3 71 81.3 69.4 82 67.7 82.4 66 82.6 52 82.6 fill=blue
pline 76.0 104.6 86.0 104.6 86.0 93.6 96.0 93.6 navy
pline 76.0 72.6 86.0 72.6 86.0 83.6 96.0 83.6 navy
poly 96 98.6 98.4 98.5 100.8 98.4 103.2 98 105.6 97.4 108 96.6 110.4 95.5 112.8 94.2 115.2 92.6 117.6 90.8 120 88.6 120 88.6 117.6 86.4 115.2 84.6 112.8 83 110.4 81.7 108 80.6 105.6 79.8 103.2 79.2 100.8 78.8 98.4 78.7 96 78.6 98.2 81.1 99.8 83.6 100.7 86.1 101 88.6 100.7 91.1 99.8 93.6 98.2 96.1 fill=blue
line 96 93.6 99.8 93.6 navy
line 96 83.6 99.8 83.6 navy
line 120 88.6 140 88.6 navy
poly 140 54.6 184 54.6 184 98.6 140 98.6 thin fill=blue
line 140 88.6 140 88.6 navy
text 143 86 "D" left size=6.6
line 140 64.6 140 64.6 navy
pline 140.0 68.6 146.0 64.6 140.0 60.6 thin
line 184 88.6 184 88.6 navy
text 181 86 "Q" right size=6.6
line 188.6 64.6 188.6 64.6 navy
circle 186.3 64.6 2.3 thin fill=white
text 181 62 "Q′" right size=6.6
line 184 88.6 212 88.6 navy
text 215 86 "Q" left bold size=7.4
line 188.6 64.6 212 64.6 navy
text 215 62 "Q′" left bold size=7.4
dot 195 64.6
dot 203 88.6
pline 195.0 64.6 195.0 129.6 40.0 129.6 40.0 99.6 52.0 99.6 navy
pline 203.0 88.6 203.0 45.6 44.0 45.6 44.0 67.6 52.0 67.6 navy
text 117 29 "Clk" right bold size=7.4
pline 120.0 31.6 130.0 31.6 130.0 64.6 140.0 64.6 navy
text 110 7 "(a) JK flip-flop from D" center bold size=7.2
text 249 86 "T" right bold size=7.4
line 252 88.6 280 88.6 navy
dot 262 88.6
pline 262.0 88.6 262.0 64.6 280.0 64.6 navy
poly 280 52.6 320 52.6 320 100.6 280 100.6 thin fill=blue
line 280 88.6 280 88.6 navy
text 283 86 "J" left size=6.6
line 280 76.6 280 76.6 navy
pline 280.0 80.6 286.0 76.6 280.0 72.6 thin
line 280 64.6 280 64.6 navy
text 283 62 "K" left size=6.6
line 320 88.6 320 88.6 navy
text 317 86 "Q" right size=6.6
line 268 76.6 280 76.6 navy
line 320 88.6 330 88.6 navy
text 333 86 "Q" left bold size=7.4
text 296 7 "(b) T from JK" center bold size=7.2
text 355 81 "T" right bold size=7.4
line 358 83.6 368 83.6 navy
poly 372 98.6 374.2 98.5 376.4 98.4 378.6 98 380.8 97.4 383 96.6 385.2 95.5 387.4 94.2 389.6 92.6 391.8 90.8 394 88.6 394 88.6 391.8 86.4 389.6 84.6 387.4 83 385.2 81.7 383 80.6 380.8 79.8 378.6 79.2 376.4 78.8 374.2 78.7 372 78.6 374.2 81.1 375.8 83.6 376.7 86.1 377 88.6 376.7 91.1 375.8 93.6 374.2 96.1 fill=blue
pline 368.0 78.6 370.2 81.1 371.8 83.6 372.7 86.1 373.0 88.6 372.7 91.1 371.8 93.6 370.2 96.1 368.0 98.6 thick
line 368 93.6 371.8 93.6 navy
line 368 83.6 371.8 83.6 navy
line 394 88.6 402 88.6 navy
poly 402 54.6 434 54.6 434 98.6 402 98.6 thin fill=blue
line 402 88.6 402 88.6 navy
text 405 86 "D" left size=6.6
line 402 64.6 402 64.6 navy
pline 402.0 68.6 408.0 64.6 402.0 60.6 thin
line 434 88.6 434 88.6 navy
text 431 86 "Q" right size=6.6
line 390 64.6 402 64.6 navy
line 434 88.6 446 88.6 navy
text 449 86 "Q" left bold size=7.4
dot 440 88.6
pline 440.0 88.6 440.0 121.6 361.0 121.6 361.0 93.6 368.0 93.6 navy
text 404 7 "(c) T from D" center bold size=7.2
:::

## 2.10.4 Characteristic tables and equations

A **characteristic table** gives the next state Q(t + 1) from the inputs and the present state Q(t), the state before the clock edge.

| J | K | Q(t + 1) | Action |
|---|---|---|---|
| 0 | 0 | Q(t) | No change |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | Q′(t) | Complement |

| D | Q(t + 1) | Action |
|---|---|---|
| 0 | 0 | Reset |
| 1 | 1 | Set |

| T | Q(t + 1) | Action |
|---|---|---|
| 0 | Q(t) | No change |
| 1 | Q′(t) | Complement |

| S | R | Q(t + 1) | Action |
|---|---|---|---|
| 0 | 0 | Q(t) | No change |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | Not allowed |

**Characteristic equations:**

- D flip-flop: **Q(t + 1) = D**
- JK flip-flop: **Q(t + 1) = JQ′ + K′Q**
- T flip-flop: **Q(t + 1) = T ⊕ Q = TQ′ + T′Q**
- SR flip-flop: **Q(t + 1) = S + R′Q**, with SR = 0

:::note Example 11 (output of a JK flip-flop)
A JK flip-flop starts with Q = 0. At six clock edges JK = 10, 00, 11, 11, 01, 11. Find Q after each edge.

| Edge | J K | Action | Q after the edge |
|---|---|---|---|
| 1 | 1 0 | Set | 1 |
| 2 | 0 0 | No change | 1 |
| 3 | 1 1 | Complement | 0 |
| 4 | 1 1 | Complement | 1 |
| 5 | 0 1 | Reset | 0 |
| 6 | 1 1 | Complement | 1 |
:::

## 2.10.5 Direct (asynchronous) inputs

When the power is switched on, the state of a flip-flop is unknown. **Direct inputs** force it to a known state **without the clock**:

- **Preset (direct set)** makes Q = 1.
- **Clear (direct reset)** makes Q = 0.

| R (active low) | Clk | D | Q |
|---|---|---|---|
| 0 | X | X | 0 |
| 1 | positive edge | 0 | 0 |
| 1 | positive edge | 1 | 1 |

:::note Common mistakes in this module
- In an analysis, label the gates from the inputs to the outputs. A gate can be labelled only when all its inputs are known.
- A decoder with n inputs has 2^{n} outputs; an n-to-2^{n} decoder alone gives minterms, and OR gates are still needed.
- In the priority encoder the highest-numbered input wins, even if lower inputs are also 1.
- The selection lines of a multiplexer are in order: the first variable goes to the highest selection line.
- For a subtraction with the adder-subtractor, M must be 1 for the XOR gates **and** for the input carry C_{0}.
- A latch follows its input during the whole enable pulse; a flip-flop looks only at the clock edge.
:::

# 2.11 Practice (with answers)

:::panel
1. **How many half adders and OR gates make a 4-bit ripple adder?** 8 half adders and 4 OR gates.
2. **Find 5 − 7 with the 4-bit adder-subtractor.** 0101 + 1000 + 1 = 1110, C = This is the 2's complement of 2, so the answer is −2.
3. **How many 3-to-8 decoders with enable make a 6-to-64 decoder?** 8 for the outputs and 1 to drive their enables: 9.
4. **In a 4-input priority encoder D_{0}D_{1}D_{2}D_{3} = Find x, y, V.** D_{2} has the highest priority: x y = 10, V = 1.
5. **Which data inputs give F(x, y, z) = Σm(3, 5, 6, 7) with a 4-to-1 MUX (x, y on S_{1}, S_{0})?** I_{0} = 0, I_{1} = z, I_{2} = z, I_{3} = 1.
6. **How many selection lines does a 16-to-1 MUX need?** 4.
7. **What happens to a NOR latch when S = R = 1?** Both outputs are 0; if both inputs then go to 0 together the state cannot be predicted.
8. **A T flip-flop with T = 1 has a clock of 8 MHz. What is the frequency of Q?** 4 MHz: it changes once in each clock period.
9. **Write JK values that make Q go from 1 to 0.** K = 1, J = 0 or 1.
10. **Carry lookahead: A = 1101, B = Find P and G.** P = 1010, G = 0101.
11. **A circuit has T_{1} = A ⊕ B and F = T_{1}C + AB. What is F?** The carry output of a full adder: F = AB + BC + AC.
12. **How do you know that a circuit is combinational?** It has no feedback path and no memory element.
:::

# Quick Revision

:::panel
- Combinational: output from present inputs only. Sequential: also from the stored state.
- Half adder: S = x ⊕ y, C = xy. Full adder: S = x ⊕ y ⊕ z, C = xy + xz + yz; two half adders and an OR gate.
- Carry lookahead: G = AB, P = A ⊕ B, C_{i+1} = G_{i} + P_{i}C_{i}.
- Adder-subtractor: XOR gates with M; C_{0} = M. Overflow V = C_{4} ⊕ C_{3}.
- BCD adder: add 0110 when C = K + Z_{8}Z_{4} + Z_{8}Z_{2} is 1.
- Decoder: n lines to 2^{n} lines, gives minterms. With enable it is a demultiplexer.
- Priority encoder: x = D_{2} + D_{3}, y = D_{3} + D_{1}D_{2}′, V = OR of all inputs.
- MUX: 2^{n} inputs, n selection lines. A function of n variables needs n − 1 selection lines.
- Latch: level sensitive. Flip-flop: edge sensitive. D latch is transparent.
- Q(t + 1): D; JQ′ + K′Q; T ⊕ Q; S + R′Q with SR = 0.
- Analysis: label the gates from the inputs to the outputs, substitute, and make the truth table.
:::

# 2.12 Important Exam Questions

:::panel
1. What is a combinational circuit? Explain the design procedure with the BCD to excess-3 code converter.
2. Explain the half adder and the full adder. Implement a full adder with two half adders and an OR gate.
3. Explain carry propagation and design a 4-bit carry lookahead generator.
4. With a neat diagram explain the 4-bit adder-subtractor and overflow detection.
5. Design a 3-to-8-line decoder. Implement a full adder with a decoder and OR gates.
6. Explain the octal-to-binary encoder and design a 4-input priority encoder.
7. What is a multiplexer? Implement F(A, B, C, D) = Σm(1, 3, 4, 11, 12, 13, 14, 15) with an 8-to-1 multiplexer.
8. Differentiate between combinational and sequential circuits, and between latches and flip-flops.
9. Explain the SR latch with NOR gates and with NAND gates, and the D latch.
10. Explain the edge-triggered D flip-flop with a neat diagram.
11. Explain the JK and T flip-flops. Write the characteristic tables and equations of all the flip-flops.
12. Explain the procedure to analyse a combinational circuit. Find the Boolean functions and the truth table of a given logic diagram.
:::
