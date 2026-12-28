---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 2
title: MSI Components and Programmable Logic Devices
syllabus: Logic design with MSI components and programmable logic devices - binary adders and subtractors, comparators, decoders, encoders, multiplexers, programmable logic devices (PLDs).
---

# 2.1 Binary Adders

Integrated circuits are classified by the number of gates on a chip:

| Class | Gates on a chip | Examples |
|---|---|---|
| **SSI** (small scale) | Up to 10 | Single gates |
| **MSI** (medium scale) | 10 to 100 | **Adders, comparators, decoders, encoders, multiplexers**, counters |
| **LSI** (large scale) | 100 to 1000s | PLDs, small memories |
| **VLSI** (very large scale) | More than 10 000 | Microprocessors, large memories, FPGA |

With MSI components a designer uses ready functional blocks in place of single gates. The circuit becomes smaller, cheaper and more reliable.

## 2.1.1 Half adder

A **half adder** adds **two bits** x and y. It has two outputs, the **sum S** and the **carry C**.

| x | y | C | S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

**S = x′y + xy′ = x ⊕ y** and **C = xy**.

## 2.1.2 Full adder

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

## 2.1.3 Parallel (ripple-carry) adder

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

:::note Example 1 (four-bit addition)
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

## 2.1.4 Carry lookahead adder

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

# 2.2 Binary Subtractors

## 2.2.1 Half subtractor

A **half subtractor** finds **x − y** for two bits. The outputs are the **difference D** and the **borrow B**.

| x | y | B | D |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 0 |

**D = x′y + xy′ = x ⊕ y** and **B = x′y**. D is the same as the sum of a half adder. Only an inverter is added for the borrow.

## 2.2.2 Full subtractor

A **full subtractor** finds **x − y − z**, where z is the borrow from the lower position.

| x | y | z | B | D |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

:::fig Maps of the full subtractor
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
text 126 7 "D = x XOR y XOR z" center bold size=7.2
poly 280 40.6 310 40.6 310 61.6 280 61.6 thin fill=white
text 303.4 50.4 "0" right size=4.4
poly 310 40.6 340 40.6 340 61.6 310 61.6 thin fill=white
text 333.4 50.4 "1" right size=4.4
text 321 47.5 "1" center bold size=8
poly 340 40.6 370 40.6 370 61.6 340 61.6 thin fill=white
text 363.4 50.4 "3" right size=4.4
text 351 47.5 "1" center bold size=8
poly 370 40.6 400 40.6 400 61.6 370 61.6 thin fill=white
text 393.4 50.4 "2" right size=4.4
text 381 47.5 "1" center bold size=8
poly 280 19.6 310 19.6 310 40.6 280 40.6 thin fill=white
text 303.4 29.4 "4" right size=4.4
poly 310 19.6 340 19.6 340 40.6 310 40.6 thin fill=white
text 333.4 29.4 "5" right size=4.4
poly 340 19.6 370 19.6 370 40.6 340 40.6 thin fill=white
text 363.4 29.4 "7" right size=4.4
text 351 26.5 "1" center bold size=8
poly 370 19.6 400 19.6 400 40.6 370 40.6 thin fill=white
text 393.4 29.4 "6" right size=4.4
text 295 64 "00" center size=6.6
text 325 64 "01" center size=6.6
text 355 64 "11" center size=6.6
text 385 64 "10" center size=6.6
text 276 48.5 "0" right size=6.6
text 276 27.5 "1" right size=6.6
line 280 61.6 265 76.6 thin
text 276 73 "yz" left italic size=7.2
text 267 62 "x" right italic size=7.2
pline 367.5 54.1 367.3 55.4 366.8 56.6 366.0 57.6 365.0 58.4 363.8 58.9 362.5 59.1 317.5 59.1 316.2 58.9 315.0 58.4 314.0 57.6 313.2 56.6 312.7 55.4 312.5 54.1 312.5 48.1 312.7 46.8 313.2 45.6 314.0 44.6 315.0 43.8 316.2 43.3 317.5 43.1 362.5 43.1 363.8 43.3 365.0 43.8 366.0 44.6 366.8 45.6 367.3 46.8 367.5 48.1 367.5 54.1 red
pline 395.5 52.1 395.3 53.4 394.8 54.6 394.0 55.6 393.0 56.4 391.8 56.9 390.5 57.1 349.5 57.1 348.2 56.9 347.0 56.4 346.0 55.6 345.2 54.6 344.7 53.4 344.5 52.1 344.5 50.1 344.7 48.8 345.2 47.6 346.0 46.6 347.0 45.8 348.2 45.3 349.5 45.1 390.5 45.1 391.8 45.3 393.0 45.8 394.0 46.6 394.8 47.6 395.3 48.8 395.5 50.1 395.5 52.1 blue
pline 363.5 50.1 363.3 51.4 362.8 52.6 362.0 53.6 361.0 54.4 359.8 54.9 358.5 55.1 351.5 55.1 350.2 54.9 349.0 54.4 348.0 53.6 347.2 52.6 346.7 51.4 346.5 50.1 346.5 31.1 346.7 29.8 347.2 28.6 348.0 27.6 349.0 26.8 350.2 26.3 351.5 26.1 358.5 26.1 359.8 26.3 361.0 26.8 362.0 27.6 362.8 28.6 363.3 29.8 363.5 31.1 363.5 50.1 gold
text 340 7 "B = x′y + x′z + yz" center bold size=7.2
:::

- **D = Σm(1, 2, 4, 7) = x ⊕ y ⊕ z**
- **B = Σm(1, 2, 3, 7) = x′y + x′z + yz**

A full subtractor can be made with **two half subtractors and one OR gate**, because B = x′y + z(x ⊕ y)′.

:::fig Half subtractor and full subtractor
type: draw
size: 460 95
line 24 81.6 62 81.6 navy
line 24 71.6 62 71.6 navy
text 20 79 "x" right bold size=7.2
text 20 69 "y" right bold size=7.2
poly 66 86.6 68.4 86.5 70.8 86.4 73.2 86 75.6 85.4 78 84.6 80.4 83.5 82.8 82.2 85.2 80.6 87.6 78.8 90 76.6 90 76.6 87.6 74.4 85.2 72.6 82.8 71 80.4 69.7 78 68.6 75.6 67.8 73.2 67.2 70.8 66.8 68.4 66.7 66 66.6 68.2 69.1 69.8 71.6 70.7 74.1 71 76.6 70.7 79.1 69.8 81.6 68.2 84.1 fill=blue
pline 62.0 66.6 64.2 69.1 65.8 71.6 66.7 74.1 67.0 76.6 66.7 79.1 65.8 81.6 64.2 84.1 62.0 86.6 thick
line 62 81.6 65.8 81.6 navy
line 62 71.6 65.8 71.6 navy
line 90 76.6 108 76.6 navy
text 111 74 "D" left bold size=7.2
dot 50 81.6
dot 40 71.6
pline 50.0 81.6 50.0 41.6 56.0 41.6 navy
poly 56 36.6 66 41.6 56 46.6 fill=blue
circle 68.3 41.6 2.3 thin fill=white
line 70.6 41.6 78 41.6 navy
pline 40.0 71.6 40.0 31.6 78.0 31.6 navy
poly 78 26.6 92 26.6 93.7 26.8 95.4 27.2 97 27.9 98.4 28.9 99.7 30.2 100.7 31.6 101.4 33.2 101.8 34.9 102 36.6 101.8 38.3 101.4 40 100.7 41.6 99.7 43 98.4 44.3 97 45.3 95.4 46 93.7 46.4 92 46.6 78 46.6 fill=blue
line 102 36.6 112 36.6 navy
text 115 34 "B" left bold size=7.2
text 66 7 "(a) half subtractor" center bold size=7.2
poly 181 47.6 231 47.6 231 87.6 181 87.6 thin fill=blue
text 206 68 "half" center bold size=7
text 206 58 "subtractor" center bold size=6.4
poly 275 47.6 325 47.6 325 87.6 275 87.6 thin fill=blue
text 300 68 "half" center bold size=7
text 300 58 "subtractor" center bold size=6.4
line 166 79.6 181 79.6 navy
text 163 77 "x" right bold size=7.2
line 166 59.6 181 59.6 navy
text 163 57 "y" right bold size=7.2
line 231 79.6 275 79.6 navy
text 253 83 "x XOR y" center size=6.4
pline 166.0 41.6 264.0 41.6 264.0 59.6 275.0 59.6 navy
text 163 39 "z" right bold size=7.2
line 325 79.6 360 79.6 navy
text 363 77 "D = x XOR y XOR z" left bold size=7
text 338 62 "B2" center size=6.4
pline 231.0 59.6 242.0 59.6 242.0 25.6 350.0 25.6 navy
text 256 29 "B1 = x′y" left size=6.4
pline 325.0 59.6 338.0 59.6 338.0 35.6 350.0 35.6 navy
poly 350 40.6 352.4 40.5 354.8 40.4 357.2 40 359.6 39.4 362 38.6 364.4 37.5 366.8 36.2 369.2 34.6 371.6 32.8 374 30.6 374 30.6 371.6 28.4 369.2 26.6 366.8 25 364.4 23.7 362 22.6 359.6 21.8 357.2 21.2 354.8 20.8 352.4 20.7 350 20.6 352.2 23.1 353.8 25.6 354.7 28.1 355 30.6 354.7 33.1 353.8 35.6 352.2 38.1 fill=blue
line 350 35.6 353.8 35.6 navy
line 350 25.6 353.8 25.6 navy
line 374 30.6 388 30.6 navy
text 391 28 "B" left bold size=7.2
text 270 7 "(b) full subtractor with two half subtractors" center bold size=7.2
:::

**Parallel subtractor:** n full subtractors in a chain subtract two n-bit numbers. The borrow output of each stage goes to the next higher stage.

## 2.2.3 Adder-subtractor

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

:::note Example 2 (subtraction with the 2's complement)
Find (a) 9 − 6 and (b) 5 − 8 with a 4-bit adder-subtractor.
(a) A = 1001, B = 0110, B′ = 1001. 1001 + 1001 + 1 = (1) 0011. The end carry is 1, so the answer is positive: **0011 = 3**.
(b) A = 0101, B = 1000, B′ = 0111. 0101 + 0111 + 1 = (0) 1101. The end carry is 0, so the answer is negative. The 2's complement of 1101 is 0011: **−3**.
:::

## 2.2.4 Decimal (BCD) adder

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

:::note Example 3 (BCD addition)
Add 8 + 7 in BCD.
1000 + 0111 = 0 1111. Here Z_{8}Z_{4} = 1, so C = 1. Add 0110: 1111 + 0110 = (1) 0101. The answer is carry 1 and digit 0101, that is **15**.
:::

# 2.3 Comparators

A **magnitude comparator** compares two binary numbers A and B. It has three outputs: **G** (A greater than B), **E** (A equal to B) and **L** (A less than B). Exactly one of them is 1.

## 2.3.1 One-bit comparator

| A | B | G (A > B) | E (A = B) | L (A < B) |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 0 |

**G = AB′, L = A′B, E = A′B′ + AB = (A ⊕ B)′** (exclusive-NOR). Also E = (G + L)′.

:::fig One-bit magnitude comparator
type: draw
size: 460 84
text 56 69.9 "A" right bold size=7.6
text 56 9.9 "B" right bold size=7.6
line 60 72.5 190 72.5 navy
line 60 12.5 190 12.5 navy
dot 84 72.5
dot 104 12.5
pline 84.0 72.5 84.0 23.5 130.0 23.5 navy
poly 130 17.5 142 23.5 130 29.5 fill=blue
circle 144.3 23.5 2.3 thin fill=white
line 146.6 23.5 190 23.5 navy
pline 104.0 12.5 104.0 61.5 130.0 61.5 navy
poly 130 55.5 142 61.5 130 67.5 fill=blue
circle 144.3 61.5 2.3 thin fill=white
line 146.6 61.5 190 61.5 navy
poly 190 56 203 56 204.9 56.2 206.8 56.7 208.5 57.5 210.1 58.6 211.4 59.9 212.5 61.5 213.3 63.2 213.8 65.1 214 67 213.8 68.9 213.3 70.8 212.5 72.5 211.4 74.1 210.1 75.4 208.5 76.5 206.8 77.3 204.9 77.8 203 78 190 78 fill=blue
poly 190 7 203 7 204.9 7.2 206.8 7.7 208.5 8.5 210.1 9.6 211.4 10.9 212.5 12.5 213.3 14.2 213.8 16.1 214 18 213.8 19.9 213.3 21.8 212.5 23.5 211.4 25.1 210.1 26.4 208.5 27.5 206.8 28.3 204.9 28.8 203 29 190 29 fill=blue
line 214 67 330 67 navy
line 214 18 330 18 navy
text 334 64.4 "G = AB′ (A > B)" left bold size=7.4
text 334 15.4 "L = A′B (A < B)" left bold size=7.4
dot 240 67
dot 240 18
pline 240.0 67 240.0 47.5 268.0 47.5 navy
pline 240.0 18 240.0 37.5 268.0 37.5 navy
poly 268 52.5 270.4 52.4 272.8 52.3 275.2 51.9 277.6 51.3 280 50.5 282.4 49.4 284.8 48.1 287.2 46.5 289.6 44.7 292 42.5 292 42.5 289.6 40.3 287.2 38.5 284.8 36.9 282.4 35.6 280 34.5 277.6 33.7 275.2 33.1 272.8 32.7 270.4 32.6 268 32.5 270.2 35 271.8 37.5 272.7 40 273 42.5 272.7 45 271.8 47.5 270.2 50 fill=blue
line 268 47.5 271.8 47.5 navy
line 268 37.5 271.8 37.5 navy
circle 294.3 42.5 2.3 thin fill=white
line 296.6 42.5 330 42.5 navy
text 334 39.9 "E = (G + L)′ (A = B)" left bold size=7.4
:::

## 2.3.2 Two-bit comparator

A = A_{1}A_{0}, B = B_{1}B_{0}. First the higher bits are compared. Only when they are equal, the lower bits decide. With x_{i} = A_{i}B_{i} + A_{i}′B_{i}′ (bits equal):

:::panel
E = x_{1}x_{0}
G = A_{1}B_{1}′ + x_{1}A_{0}B_{0}′ = A_{1}B_{1}′ + A_{0}B_{1}′B_{0}′ + A_{1}A_{0}B_{0}′
L = A_{1}′B_{1} + x_{1}A_{0}′B_{0} = A_{1}′B_{1} + A_{0}′B_{1}B_{0} + A_{1}′A_{0}′B_{0}
:::

:::fig Maps of the two-bit comparator (rows A1A0, columns B1B0)
type: draw
size: 460 119
poly 50 76.6 80 76.6 80 95.6 50 95.6 thin fill=white
text 73.4 84.4 "0" right size=4.4
poly 80 76.6 110 76.6 110 95.6 80 95.6 thin fill=white
text 103.4 84.4 "1" right size=4.4
poly 110 76.6 140 76.6 140 95.6 110 95.6 thin fill=white
text 133.4 84.4 "3" right size=4.4
poly 140 76.6 170 76.6 170 95.6 140 95.6 thin fill=white
text 163.4 84.4 "2" right size=4.4
poly 50 57.6 80 57.6 80 76.6 50 76.6 thin fill=white
text 73.4 65.4 "4" right size=4.4
text 61 63.5 "1" center bold size=8
poly 80 57.6 110 57.6 110 76.6 80 76.6 thin fill=white
text 103.4 65.4 "5" right size=4.4
poly 110 57.6 140 57.6 140 76.6 110 76.6 thin fill=white
text 133.4 65.4 "7" right size=4.4
poly 140 57.6 170 57.6 170 76.6 140 76.6 thin fill=white
text 163.4 65.4 "6" right size=4.4
poly 50 38.6 80 38.6 80 57.6 50 57.6 thin fill=white
text 73.4 46.4 "12" right size=4.4
text 61 44.5 "1" center bold size=8
poly 80 38.6 110 38.6 110 57.6 80 57.6 thin fill=white
text 103.4 46.4 "13" right size=4.4
text 91 44.5 "1" center bold size=8
poly 110 38.6 140 38.6 140 57.6 110 57.6 thin fill=white
text 133.4 46.4 "15" right size=4.4
poly 140 38.6 170 38.6 170 57.6 140 57.6 thin fill=white
text 163.4 46.4 "14" right size=4.4
text 151 44.5 "1" center bold size=8
poly 50 19.6 80 19.6 80 38.6 50 38.6 thin fill=white
text 73.4 27.4 "8" right size=4.4
text 61 25.5 "1" center bold size=8
poly 80 19.6 110 19.6 110 38.6 80 38.6 thin fill=white
text 103.4 27.4 "9" right size=4.4
text 91 25.5 "1" center bold size=8
poly 110 19.6 140 19.6 140 38.6 110 38.6 thin fill=white
text 133.4 27.4 "11" right size=4.4
poly 140 19.6 170 19.6 170 38.6 140 38.6 thin fill=white
text 163.4 27.4 "10" right size=4.4
text 65 98 "00" center size=6.6
text 95 98 "01" center size=6.6
text 125 98 "11" center size=6.6
text 155 98 "10" center size=6.6
text 46 83.5 "00" right size=6.6
text 46 64.5 "01" right size=6.6
text 46 45.5 "11" right size=6.6
text 46 26.5 "10" right size=6.6
line 50 95.6 35 110.6 thin
text 46 107 "B1B0" left italic size=7.2
text 37 96 "A1A0" right italic size=7.2
pline 107.5 50.1 107.3 51.4 106.8 52.6 106.0 53.6 105.0 54.4 103.8 54.9 102.5 55.1 57.5 55.1 56.2 54.9 55.0 54.4 54.0 53.6 53.2 52.6 52.7 51.4 52.5 50.1 52.5 27.1 52.7 25.8 53.2 24.6 54.0 23.6 55.0 22.8 56.2 22.3 57.5 22.1 102.5 22.1 103.8 22.3 105.0 22.8 106.0 23.6 106.8 24.6 107.3 25.8 107.5 27.1 107.5 50.1 red
pline 75.5 67.1 75.3 68.4 74.8 69.6 74.0 70.6 73.0 71.4 71.8 71.9 70.5 72.1 59.5 72.1 58.2 71.9 57.0 71.4 56.0 70.6 55.2 69.6 54.7 68.4 54.5 67.1 54.5 48.1 54.7 46.8 55.2 45.6 56.0 44.6 57.0 43.8 58.2 43.3 59.5 43.1 70.5 43.1 71.8 43.3 73.0 43.8 74.0 44.6 74.8 45.6 75.3 46.8 75.5 48.1 75.5 67.1 blue
pline 47.0 44.6 70.5 44.6 71.4 44.7 72.2 45.1 73.0 45.6 73.5 46.4 73.9 47.2 74.0 48.1 74.0 48.1 73.9 49 73.5 49.8 73.0 50.6 72.2 51.1 71.4 51.5 70.5 51.6 47.0 51.6 gold
pline 173.0 51.6 149.5 51.6 148.6 51.5 147.8 51.1 147.0 50.6 146.5 49.8 146.1 49 146.0 48.1 146.0 48.1 146.1 47.2 146.5 46.4 147.0 45.6 147.8 45.1 148.6 44.7 149.5 44.6 173.0 44.6 gold
text 110 7 "G (A greater than B)" center bold size=7.2
poly 200 76.6 226 76.6 226 95.6 200 95.6 thin fill=white
text 219.4 84.4 "0" right size=4.4
text 209 82.5 "1" center bold size=8
poly 226 76.6 252 76.6 252 95.6 226 95.6 thin fill=white
text 245.4 84.4 "1" right size=4.4
poly 252 76.6 278 76.6 278 95.6 252 95.6 thin fill=white
text 271.4 84.4 "3" right size=4.4
poly 278 76.6 304 76.6 304 95.6 278 95.6 thin fill=white
text 297.4 84.4 "2" right size=4.4
poly 200 57.6 226 57.6 226 76.6 200 76.6 thin fill=white
text 219.4 65.4 "4" right size=4.4
poly 226 57.6 252 57.6 252 76.6 226 76.6 thin fill=white
text 245.4 65.4 "5" right size=4.4
text 235 63.5 "1" center bold size=8
poly 252 57.6 278 57.6 278 76.6 252 76.6 thin fill=white
text 271.4 65.4 "7" right size=4.4
poly 278 57.6 304 57.6 304 76.6 278 76.6 thin fill=white
text 297.4 65.4 "6" right size=4.4
poly 200 38.6 226 38.6 226 57.6 200 57.6 thin fill=white
text 219.4 46.4 "12" right size=4.4
poly 226 38.6 252 38.6 252 57.6 226 57.6 thin fill=white
text 245.4 46.4 "13" right size=4.4
poly 252 38.6 278 38.6 278 57.6 252 57.6 thin fill=white
text 271.4 46.4 "15" right size=4.4
text 261 44.5 "1" center bold size=8
poly 278 38.6 304 38.6 304 57.6 278 57.6 thin fill=white
text 297.4 46.4 "14" right size=4.4
poly 200 19.6 226 19.6 226 38.6 200 38.6 thin fill=white
text 219.4 27.4 "8" right size=4.4
poly 226 19.6 252 19.6 252 38.6 226 38.6 thin fill=white
text 245.4 27.4 "9" right size=4.4
poly 252 19.6 278 19.6 278 38.6 252 38.6 thin fill=white
text 271.4 27.4 "11" right size=4.4
poly 278 19.6 304 19.6 304 38.6 278 38.6 thin fill=white
text 297.4 27.4 "10" right size=4.4
text 287 25.5 "1" center bold size=8
text 213 98 "00" center size=6.6
text 239 98 "01" center size=6.6
text 265 98 "11" center size=6.6
text 291 98 "10" center size=6.6
text 196 83.5 "00" right size=6.6
text 196 64.5 "01" right size=6.6
text 196 45.5 "11" right size=6.6
text 196 26.5 "10" right size=6.6
line 200 95.6 185 110.6 thin
text 196 107 "B1B0" left italic size=7.2
text 187 96 "A1A0" right italic size=7.2
text 252 7 "E (A equal to B)" center bold size=7.2
poly 340 76.6 366 76.6 366 95.6 340 95.6 thin fill=white
text 359.4 84.4 "0" right size=4.4
poly 366 76.6 392 76.6 392 95.6 366 95.6 thin fill=white
text 385.4 84.4 "1" right size=4.4
text 375 82.5 "1" center bold size=8
poly 392 76.6 418 76.6 418 95.6 392 95.6 thin fill=white
text 411.4 84.4 "3" right size=4.4
text 401 82.5 "1" center bold size=8
poly 418 76.6 444 76.6 444 95.6 418 95.6 thin fill=white
text 437.4 84.4 "2" right size=4.4
text 427 82.5 "1" center bold size=8
poly 340 57.6 366 57.6 366 76.6 340 76.6 thin fill=white
text 359.4 65.4 "4" right size=4.4
poly 366 57.6 392 57.6 392 76.6 366 76.6 thin fill=white
text 385.4 65.4 "5" right size=4.4
poly 392 57.6 418 57.6 418 76.6 392 76.6 thin fill=white
text 411.4 65.4 "7" right size=4.4
text 401 63.5 "1" center bold size=8
poly 418 57.6 444 57.6 444 76.6 418 76.6 thin fill=white
text 437.4 65.4 "6" right size=4.4
text 427 63.5 "1" center bold size=8
poly 340 38.6 366 38.6 366 57.6 340 57.6 thin fill=white
text 359.4 46.4 "12" right size=4.4
poly 366 38.6 392 38.6 392 57.6 366 57.6 thin fill=white
text 385.4 46.4 "13" right size=4.4
poly 392 38.6 418 38.6 418 57.6 392 57.6 thin fill=white
text 411.4 46.4 "15" right size=4.4
poly 418 38.6 444 38.6 444 57.6 418 57.6 thin fill=white
text 437.4 46.4 "14" right size=4.4
poly 340 19.6 366 19.6 366 38.6 340 38.6 thin fill=white
text 359.4 27.4 "8" right size=4.4
poly 366 19.6 392 19.6 392 38.6 366 38.6 thin fill=white
text 385.4 27.4 "9" right size=4.4
poly 392 19.6 418 19.6 418 38.6 392 38.6 thin fill=white
text 411.4 27.4 "11" right size=4.4
text 401 25.5 "1" center bold size=8
poly 418 19.6 444 19.6 444 38.6 418 38.6 thin fill=white
text 437.4 27.4 "10" right size=4.4
text 353 98 "00" center size=6.6
text 379 98 "01" center size=6.6
text 405 98 "11" center size=6.6
text 431 98 "10" center size=6.6
text 336 83.5 "00" right size=6.6
text 336 64.5 "01" right size=6.6
text 336 45.5 "11" right size=6.6
text 336 26.5 "10" right size=6.6
line 340 95.6 325 110.6 thin
text 336 107 "B1B0" left italic size=7.2
text 327 96 "A1A0" right italic size=7.2
pline 441.5 88.1 441.3 89.4 440.8 90.6 440.0 91.6 439.0 92.4 437.8 92.9 436.5 93.1 399.5 93.1 398.2 92.9 397.0 92.4 396.0 91.6 395.2 90.6 394.7 89.4 394.5 88.1 394.5 65.1 394.7 63.8 395.2 62.6 396.0 61.6 397.0 60.8 398.2 60.3 399.5 60.1 436.5 60.1 437.8 60.3 439.0 60.8 440.0 61.6 440.8 62.6 441.3 63.8 441.5 65.1 441.5 88.1 red
pline 413.5 86.1 413.3 87.4 412.8 88.6 412.0 89.6 411.0 90.4 409.8 90.9 408.5 91.1 375.5 91.1 374.2 90.9 373.0 90.4 372.0 89.6 371.2 88.6 370.7 87.4 370.5 86.1 370.5 86.1 370.7 84.8 371.2 83.6 372.0 82.6 373.0 81.8 374.2 81.3 375.5 81.1 408.5 81.1 409.8 81.3 411.0 81.8 412.0 82.6 412.8 83.6 413.3 84.8 413.5 86.1 413.5 86.1 blue
pline 398.0 98.6 398.0 87.6 398.2 86.3 398.7 85.1 399.5 84.1 400.5 83.3 401.7 82.8 403.0 82.6 407.0 82.6 408.3 82.8 409.5 83.3 410.5 84.1 411.3 85.1 411.8 86.3 412.0 87.6 412.0 98.6 gold
pline 412.0 16.6 412.0 27.6 411.8 28.9 411.3 30.1 410.5 31.1 409.5 31.9 408.3 32.4 407.0 32.6 403.0 32.6 401.7 32.4 400.5 31.9 399.5 31.1 398.7 30.1 398.2 28.9 398.0 27.6 398.0 16.6 gold
text 392 7 "L (A less than B)" center bold size=7.2
:::

## 2.3.3 Four-bit comparator and cascading

The same idea is used for four bits:

- E = x_{3}x_{2}x_{1}x_{0}
- G = A_{3}B_{3}′ + x_{3}A_{2}B_{2}′ + x_{3}x_{2}A_{1}B_{1}′ + x_{3}x_{2}x_{1}A_{0}B_{0}′
- L = A_{3}′B_{3} + x_{3}A_{2}′B_{2} + x_{3}x_{2}A_{1}′B_{1} + x_{3}x_{2}x_{1}A_{0}′B_{0}

The IC **7485** is a 4-bit comparator with three **cascading inputs**. For longer numbers the outputs of the lower stage go to the cascading inputs of the higher stage. The higher stage uses them only when its own four bits are equal. At the lowest stage the input A = B is 1 and the other two are 0.

:::fig Eight-bit comparator made with two 4-bit comparators
type: draw
size: 460 110
poly 82 21.6 178 21.6 178 77.6 82 77.6 thin fill=blue
text 130 55 "7485" center bold size=8
text 130 44 "lower 4 bits" center size=6.8
arrow 130 95.6 130 77.6 navy
text 130 98 "A3–A0, B3–B0" center bold size=7
poly 262 21.6 358 21.6 358 77.6 262 77.6 thin fill=blue
text 310 55 "7485" center bold size=8
text 310 44 "higher 4 bits" center size=6.8
arrow 310 95.6 310 77.6 navy
text 310 98 "A7–A4, B7–B4" center bold size=7
line 60 67.6 82 67.6 navy
text 57 65 "A > B: 0" right size=7
arrow 178 67.6 262 67.6 navy
text 220 71 "A > B" center size=6.6
arrow 358 67.6 396 67.6 navy
text 400 65 "A > B" left bold size=7.2
line 60 49.6 82 49.6 navy
text 57 47 "A = B: 1" right size=7
arrow 178 49.6 262 49.6 navy
text 220 53 "A = B" center size=6.6
arrow 358 49.6 396 49.6 navy
text 400 47 "A = B" left bold size=7.2
line 60 31.6 82 31.6 navy
text 57 29 "A < B: 0" right size=7
arrow 178 31.6 262 31.6 navy
text 220 35 "A < B" center size=6.6
arrow 358 31.6 396 31.6 navy
text 400 29 "A < B" left bold size=7.2
text 70 7 "cascading inputs" center italic size=6.8
:::

:::note Example 4 (comparison)
Compare A = 1010 and B = 1001 with the equations of the 4-bit comparator.
A_{3} = B_{3} = 1: x_{3} = 1. A_{2} = B_{2} = 0: x_{2} = 1. A_{1} = 1, B_{1} = 0: x_{1} = 0 and A_{1}B_{1}′ = 1.
G = 0 + 0 + 1·1·1 + 0 = 1, E = 0, L = 0. So **A is greater than B** (10 > 9).
:::

# 2.4 Decoders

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

## 2.4.1 Decoder with enable input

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

## 2.4.2 Logic design with a decoder

A decoder gives **all the minterms**. Any function with n inputs and m outputs can be made with an **n-to-2^{n} decoder and m OR gates**. It is a good choice when there are many outputs and each has a small number of minterms.

:::note Example 5 (full adder with a decoder)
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

:::note Example 6 (SOP and POS with one decoder)
Realize F_{1}(A, B, C) = Σm(1, 3, 4) and F_{2}(A, B, C) = ΠM(0, 6) with a 3-to-8 decoder with active-high outputs.
F_{1} = D_{1} + D_{3} + D_{4}: a three-input **OR gate**.
F_{2} is 0 only for the minterms 0 and 6: F_{2} = (D_{0} + D_{6})′: a two-input **NOR gate**. This is cheaper than an OR gate with six inputs.
:::

# 2.5 Encoders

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

## 2.5.1 Priority encoder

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

# 2.6 Multiplexers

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

## 2.6.1 Larger multiplexers

Two 4-to-1 multiplexers and one 2-to-1 multiplexer make an **8-to-1 multiplexer**. The lower selection lines S_{1}, S_{0} go to both 4-to-1 multiplexers, and S_{2} chooses between their outputs.

:::fig Eight-to-one multiplexer made with smaller multiplexers
type: draw
size: 460 143.6
poly 150.0 85.6 150.0 137.6 190.0 129.6 190.0 93.6 thin fill=blue
text 170.0 112 "4-to-1" center bold size=6.8
text 170.0 103 "MUX" center size=6.4
line 120.0 129.6 150.0 129.6 navy
text 117.0 127 "I0" right bold size=7
line 120.0 117.6 150.0 117.6 navy
text 117.0 115 "I1" right bold size=7
line 120.0 105.6 150.0 105.6 navy
text 117.0 103 "I2" right bold size=7
line 120.0 93.6 150.0 93.6 navy
text 117.0 91 "I3" right bold size=7
poly 150.0 25.6 150.0 77.6 190.0 69.6 190.0 33.6 thin fill=blue
text 170.0 52 "4-to-1" center bold size=6.8
text 170.0 43 "MUX" center size=6.4
line 120.0 69.6 150.0 69.6 navy
text 117.0 67 "I4" right bold size=7
line 120.0 57.6 150.0 57.6 navy
text 117.0 55 "I5" right bold size=7
line 120.0 45.6 150.0 45.6 navy
text 117.0 43 "I6" right bold size=7
line 120.0 33.6 150.0 33.6 navy
text 117.0 31 "I7" right bold size=7
poly 270.0 57.6 270.0 105.6 306.0 95.6 306.0 67.6 thin fill=cream
text 288.0 82 "2-to-1" center bold size=6.6
text 288.0 73 "MUX" center size=6.4
pline 190.0 111.6 230.0 111.6 230.0 93.6 270.0 93.6 navy
pline 190.0 51.6 230.0 51.6 230.0 69.6 270.0 69.6 navy
line 306.0 81.6 340.0 81.6 navy
text 344.0 79 "Y" left bold size=7.6
pline 164.0 27 164.0 17.6 90.0 17.6 navy
pline 176.0 28 176.0 9.6 90.0 9.6 navy
text 87.0 15 "S1" right bold size=7
text 87.0 7 "S0" right bold size=7
pline 164.0 87 164.0 81.6 100.0 81.6 100.0 17.6 navy
pline 176.0 88 176.0 77.6 108.0 77.6 108.0 9.6 navy
dot 100.0 17.6
dot 108.0 9.6
pline 288.0 62.6 288.0 9.6 330.0 9.6 navy
text 333.0 7 "S2" left bold size=7
:::

## 2.6.2 Logic design with a multiplexer

The decoder inside a multiplexer produces the minterms, and the data inputs choose which minterms are included. A function of **n variables** needs a multiplexer with only **n − 1 selection inputs**:

1. Write the truth table.
2. Connect the first n − 1 variables to the selection inputs, in order.
3. For each value of the selection, compare F with the last variable. The data input is **0, 1, the variable or its complement**.

:::note Example 7 (three variables, 4-to-1 MUX)
Implement F(x, y, z) = Σm(1, 2, 6, 7) with a 4-to-1 multiplexer. Connect x to S_{1} and y to S_{0}.

| x y | F for z = 0 | F for z = 1 | Data input |
|---|---|---|---|
| 0 0 | 0 (m_{0}) | 1 (m_{1}) | I_{0} = z |
| 0 1 | 1 (m_{2}) | 0 (m_{3}) | I_{1} = z′ |
| 1 0 | 0 (m_{4}) | 0 (m_{5}) | I_{2} = 0 |
| 1 1 | 1 (m_{6}) | 1 (m_{7}) | I_{3} = 1 |
:::

:::note Example 8 (four variables, 8-to-1 MUX)
Implement F(A, B, C, D) = Σm(1, 3, 4, 11, 12, 13, 14, 15) with an 8-to-1 multiplexer. A, B, C go to S_{2}, S_{1}, S_{0}.
ABC = 000: minterms 0, 1 → I_{0} = D. 001: 2, 3 → I_{1} = D. 010: 4, 5 → I_{2} = D′. 011: 6, 7 → I_{3} = 0.
ABC = 100: 8, 9 → I_{4} = 0. 101: 10, 11 → I_{5} = D. 110: 12, 13 → I_{6} = 1. 111: 14, 15 → I_{7} = 1.
:::

:::fig Functions of Examples 7 and 8 made with multiplexers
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

| Decoder | Demultiplexer | Multiplexer |
|---|---|---|
| n inputs, 2^{n} outputs, no data input | One data input, 2^{n} outputs, n selection lines | 2^{n} data inputs, one output, n selection lines |
| Makes all minterms: one output is active | Sends the data to one of many lines | Sends one of many inputs to the output |
| Good for functions with many outputs | Distribution of data | Good for one function of many variables, parallel-to-serial conversion |

# 2.7 Programmable Logic Devices

A **programmable logic device (PLD)** is an IC with a large number of gates whose connections can be **programmed by the user**. It has an **AND array** (makes product terms) followed by an **OR array** (makes sums). Every input is available in true and complemented form.

:::fig General structure of a programmable logic device
type: draw
size: 460 60.4
poly 101 7 179 7 179 51 101 51 thin fill=blue
text 140 26.3 "AND array" center bold size=7.6
poly 251 7 329 7 329 51 251 51 thin fill=cream
text 290 26.3 "OR array" center bold size=7.6
arrow 66 15 101 15 navy
arrow 66 22 101 22 navy
arrow 66 29 101 29 navy
arrow 66 36 101 36 navy
arrow 66 43 101 43 navy
arrow 179 15 251 15 navy
arrow 179 22 251 22 navy
arrow 179 29 251 29 navy
arrow 179 36 251 36 navy
arrow 179 43 251 43 navy
arrow 329 18 366 18 navy
arrow 329 29 366 29 navy
arrow 329 40 366 40 navy
text 62 30.4 "inputs" right size=7.2
text 62 21.4 "x and x′" right size=7.2
text 215 48.4 "product terms" center size=7
text 370 26.4 "outputs" left size=7.2
:::

**Advantages over separate gates:** one chip replaces many, less board space and power, a change of the design needs only a new program, higher reliability, the design can be protected from copying.

**Programming:** in a **mask-programmable** device the manufacturer makes the connections. In a **field-programmable** device (FPLA, PROM) the user burns the unwanted **fuses**. In an **erasable** device (EPROM, EEPROM, GAL) the program can be changed.

**Notation:** a **dot** is a fixed connection, a **cross ×** is a programmed (intact) connection, no mark means no connection. One line into a gate stands for all of its inputs.

| Device | AND array | OR array | Remark |
|---|---|---|---|
| **PROM** (programmable read-only memory) | **Fixed** (all minterms) | **Programmable** | Any function of the inputs; no simplification needed; size doubles with every input |
| **PLA** (programmable logic array) | **Programmable** | **Programmable** | Most flexible; product terms are shared by the outputs; slower and more expensive |
| **PAL** (programmable array logic) | **Programmable** | **Fixed** | Easy to program, fast and cheap; product terms cannot be shared |

The same three functions are realized below with all three devices:

F_{1}(A, B, C) = Σm(2, 3, 6), F_{2}(A, B, C) = Σm(2, 3, 5, 7), F_{3}(A, B, C) = Σm(2, 5, 6, 7)

## 2.7.1 PROM

A PROM with n inputs and m outputs has a fixed n-to-2^{n} decoder and m programmable OR gates. It is called a **2^{n} × m PROM**. The minterms are used directly.

:::fig PROM (8 × 3) programmed for F1, F2 and F3 (dot = fixed, × = programmed)
type: draw
size: 460 167
text 70 155 "A" center bold size=7.4
line 70 151.6 70 37.6 navy
text 88 155 "A′" center bold size=7.4
line 88 151.6 88 37.6 navy
text 112 155 "B" center bold size=7.4
line 112 151.6 112 37.6 navy
text 130 155 "B′" center bold size=7.4
line 130 151.6 130 37.6 navy
text 154 155 "C" center bold size=7.4
line 154 151.6 154 37.6 navy
text 172 155 "C′" center bold size=7.4
line 172 151.6 172 37.6 navy
line 60 137.6 200 137.6 navy
poly 200 132.6 209 132.6 209.9 132.7 210.7 132.9 211.5 133.3 212.2 133.8 212.8 134.4 213.3 135.1 213.7 135.9 213.9 136.7 214 137.6 213.9 138.5 213.7 139.3 213.3 140.1 212.8 140.8 212.2 141.4 211.5 141.9 210.7 142.3 209.9 142.5 209 142.6 200 142.6 fill=blue
dot 88.0 137.6
dot 130.0 137.6
dot 172.0 137.6
text 57 135 "m0" right size=7
line 60 124.6 200 124.6 navy
poly 200 119.6 209 119.6 209.9 119.7 210.7 119.9 211.5 120.3 212.2 120.8 212.8 121.4 213.3 122.1 213.7 122.9 213.9 123.7 214 124.6 213.9 125.5 213.7 126.3 213.3 127.1 212.8 127.8 212.2 128.4 211.5 128.9 210.7 129.3 209.9 129.5 209 129.6 200 129.6 fill=blue
dot 88.0 124.6
dot 130.0 124.6
dot 154.0 124.6
text 57 122 "m1" right size=7
line 60 111.6 200 111.6 navy
poly 200 106.6 209 106.6 209.9 106.7 210.7 106.9 211.5 107.3 212.2 107.8 212.8 108.4 213.3 109.1 213.7 109.9 213.9 110.7 214 111.6 213.9 112.5 213.7 113.3 213.3 114.1 212.8 114.8 212.2 115.4 211.5 115.9 210.7 116.3 209.9 116.5 209 116.6 200 116.6 fill=blue
dot 88.0 111.6
dot 112.0 111.6
dot 172.0 111.6
text 57 109 "m2" right size=7
line 60 98.6 200 98.6 navy
poly 200 93.6 209 93.6 209.9 93.7 210.7 93.9 211.5 94.3 212.2 94.8 212.8 95.4 213.3 96.1 213.7 96.9 213.9 97.7 214 98.6 213.9 99.5 213.7 100.3 213.3 101.1 212.8 101.8 212.2 102.4 211.5 102.9 210.7 103.3 209.9 103.5 209 103.6 200 103.6 fill=blue
dot 88.0 98.6
dot 112.0 98.6
dot 154.0 98.6
text 57 96 "m3" right size=7
line 60 85.6 200 85.6 navy
poly 200 80.6 209 80.6 209.9 80.7 210.7 80.9 211.5 81.3 212.2 81.8 212.8 82.4 213.3 83.1 213.7 83.9 213.9 84.7 214 85.6 213.9 86.5 213.7 87.3 213.3 88.1 212.8 88.8 212.2 89.4 211.5 89.9 210.7 90.3 209.9 90.5 209 90.6 200 90.6 fill=blue
dot 70.0 85.6
dot 130.0 85.6
dot 172.0 85.6
text 57 83 "m4" right size=7
line 60 72.6 200 72.6 navy
poly 200 67.6 209 67.6 209.9 67.7 210.7 67.9 211.5 68.3 212.2 68.8 212.8 69.4 213.3 70.1 213.7 70.9 213.9 71.7 214 72.6 213.9 73.5 213.7 74.3 213.3 75.1 212.8 75.8 212.2 76.4 211.5 76.9 210.7 77.3 209.9 77.5 209 77.6 200 77.6 fill=blue
dot 70.0 72.6
dot 130.0 72.6
dot 154.0 72.6
text 57 70 "m5" right size=7
line 60 59.6 200 59.6 navy
poly 200 54.6 209 54.6 209.9 54.7 210.7 54.9 211.5 55.3 212.2 55.8 212.8 56.4 213.3 57.1 213.7 57.9 213.9 58.7 214 59.6 213.9 60.5 213.7 61.3 213.3 62.1 212.8 62.8 212.2 63.4 211.5 63.9 210.7 64.3 209.9 64.5 209 64.6 200 64.6 fill=blue
dot 70.0 59.6
dot 112.0 59.6
dot 172.0 59.6
text 57 57 "m6" right size=7
line 60 46.6 200 46.6 navy
poly 200 41.6 209 41.6 209.9 41.7 210.7 41.9 211.5 42.3 212.2 42.8 212.8 43.4 213.3 44.1 213.7 44.9 213.9 45.7 214 46.6 213.9 47.5 213.7 48.3 213.3 49.1 212.8 49.8 212.2 50.4 211.5 50.9 210.7 51.3 209.9 51.5 209 51.6 200 51.6 fill=blue
dot 70.0 46.6
dot 112.0 46.6
dot 154.0 46.6
text 57 44 "m7" right size=7
line 262 143.6 262 34.6 navy
poly 253 35.6 258 32.6 262 31.6 266 32.6 271 35.6 270 27.6 266 21.6 262 17.6 258 21.6 254 27.6 fill=cream
line 262 17.6 262 10.6 navy
text 266 7 "F1" left bold size=7.4
line 290 143.6 290 34.6 navy
poly 281 35.6 286 32.6 290 31.6 294 32.6 299 35.6 298 27.6 294 21.6 290 17.6 286 21.6 282 27.6 fill=cream
line 290 17.6 290 10.6 navy
text 294 7 "F2" left bold size=7.4
line 318 143.6 318 34.6 navy
poly 309 35.6 314 32.6 318 31.6 322 32.6 327 35.6 326 27.6 322 21.6 318 17.6 314 21.6 310 27.6 fill=cream
line 318 17.6 318 10.6 navy
text 322 7 "F3" left bold size=7.4
line 214 137.6 334 137.6 navy
line 214 124.6 334 124.6 navy
line 214 111.6 334 111.6 navy
line 259.6 109.2 264.4 114 red
line 259.6 114 264.4 109.2 red
line 287.6 109.2 292.4 114 red
line 287.6 114 292.4 109.2 red
line 315.6 109.2 320.4 114 red
line 315.6 114 320.4 109.2 red
line 214 98.6 334 98.6 navy
line 259.6 96.2 264.4 101 red
line 259.6 101 264.4 96.2 red
line 287.6 96.2 292.4 101 red
line 287.6 101 292.4 96.2 red
line 214 85.6 334 85.6 navy
line 214 72.6 334 72.6 navy
line 287.6 70.2 292.4 75 red
line 287.6 75 292.4 70.2 red
line 315.6 70.2 320.4 75 red
line 315.6 75 320.4 70.2 red
line 214 59.6 334 59.6 navy
line 259.6 57.2 264.4 62 red
line 259.6 62 264.4 57.2 red
line 315.6 57.2 320.4 62 red
line 315.6 62 320.4 57.2 red
line 214 46.6 334 46.6 navy
line 287.6 44.2 292.4 49 red
line 287.6 49 292.4 44.2 red
line 315.6 44.2 320.4 49 red
line 315.6 49 320.4 44.2 red
text 121 10 "fixed AND array" center italic size=7
text 384 30 "programmable" center italic size=7
text 384 21 "OR array" center italic size=7
:::

:::note Example 9 (PROM realization)
Size: 3 inputs and 3 outputs need an 8 × 3 PROM (24 programmable points). The program is the truth table:

| A B C | F_{1} F_{2} F_{3} | A B C | F_{1} F_{2} F_{3} |
|---|---|---|---|
| 0 0 0 | 0 0 0 | 1 0 0 | 0 0 0 |
| 0 0 1 | 0 0 0 | 1 0 1 | 0 1 1 |
| 0 1 0 | 1 1 1 | 1 1 0 | 1 0 1 |
| 0 1 1 | 1 1 0 | 1 1 1 | 0 1 1 |
:::

A PROM can also be used as a **look-up table**, for example for code conversion or for the square of a number.

:::note Example 10 (size of a PROM)
A circuit gives the square of a 3-bit number N. Find the smallest PROM.
The largest output is 7^{2} = 49, so 6 output bits are necessary: 8 × 6. But the last bit of N^{2} is equal to the last bit of N, and the second last bit is always 0 (0, 1, 4, 9, 16, 25, 36, 49). So an **8 × 4 PROM** is enough.
:::

## 2.7.2 PLA

A PLA is described by the number of inputs, product terms and outputs: **n × p × m**. The functions are simplified first, so that they have as many **common product terms** as possible. The outputs may have XOR gates, which give the true or the complemented function.

Simplification gives F_{1} = A′B + BC′, F_{2} = A′B + AC, F_{3} = BC′ + AC. Only **three different product terms** are needed: A′B, BC′, AC.

**PLA programming table**

| Product term | A B C | F_{1} | F_{2} | F_{3} |
|---|---|---|---|---|
| 1: A′B | 0 1 – | 1 | 1 | – |
| 2: BC′ | – 1 0 | 1 | – | 1 |
| 3: AC | 1 – 1 | – | 1 | 1 |

:::fig PLA (3 × 3 × 3) programmed for F1, F2 and F3
type: draw
size: 460 120
text 70 108 "A" center bold size=7.4
line 70 104.6 70 37.6 navy
text 88 108 "A′" center bold size=7.4
line 88 104.6 88 37.6 navy
text 112 108 "B" center bold size=7.4
line 112 104.6 112 37.6 navy
text 130 108 "B′" center bold size=7.4
line 130 104.6 130 37.6 navy
text 154 108 "C" center bold size=7.4
line 154 104.6 154 37.6 navy
text 172 108 "C′" center bold size=7.4
line 172 104.6 172 37.6 navy
line 60 90.6 200 90.6 navy
poly 200 85.6 209 85.6 209.9 85.7 210.7 85.9 211.5 86.3 212.2 86.8 212.8 87.4 213.3 88.1 213.7 88.9 213.9 89.7 214 90.6 213.9 91.5 213.7 92.3 213.3 93.1 212.8 93.8 212.2 94.4 211.5 94.9 210.7 95.3 209.9 95.5 209 95.6 200 95.6 fill=blue
line 85.6 88.2 90.4 93 red
line 85.6 93 90.4 88.2 red
line 109.6 88.2 114.4 93 red
line 109.6 93 114.4 88.2 red
line 60 68.6 200 68.6 navy
poly 200 63.6 209 63.6 209.9 63.7 210.7 63.9 211.5 64.3 212.2 64.8 212.8 65.4 213.3 66.1 213.7 66.9 213.9 67.7 214 68.6 213.9 69.5 213.7 70.3 213.3 71.1 212.8 71.8 212.2 72.4 211.5 72.9 210.7 73.3 209.9 73.5 209 73.6 200 73.6 fill=blue
line 109.6 66.2 114.4 71 red
line 109.6 71 114.4 66.2 red
line 169.6 66.2 174.4 71 red
line 169.6 71 174.4 66.2 red
line 60 46.6 200 46.6 navy
poly 200 41.6 209 41.6 209.9 41.7 210.7 41.9 211.5 42.3 212.2 42.8 212.8 43.4 213.3 44.1 213.7 44.9 213.9 45.7 214 46.6 213.9 47.5 213.7 48.3 213.3 49.1 212.8 49.8 212.2 50.4 211.5 50.9 210.7 51.3 209.9 51.5 209 51.6 200 51.6 fill=blue
line 67.6 44.2 72.4 49 red
line 67.6 49 72.4 44.2 red
line 151.6 44.2 156.4 49 red
line 151.6 49 156.4 44.2 red
line 262 96.6 262 34.6 navy
poly 253 35.6 258 32.6 262 31.6 266 32.6 271 35.6 270 27.6 266 21.6 262 17.6 258 21.6 254 27.6 fill=cream
line 262 17.6 262 10.6 navy
text 266 7 "F1" left bold size=7.4
line 290 96.6 290 34.6 navy
poly 281 35.6 286 32.6 290 31.6 294 32.6 299 35.6 298 27.6 294 21.6 290 17.6 286 21.6 282 27.6 fill=cream
line 290 17.6 290 10.6 navy
text 294 7 "F2" left bold size=7.4
line 318 96.6 318 34.6 navy
poly 309 35.6 314 32.6 318 31.6 322 32.6 327 35.6 326 27.6 322 21.6 318 17.6 314 21.6 310 27.6 fill=cream
line 318 17.6 318 10.6 navy
text 322 7 "F3" left bold size=7.4
line 214 90.6 334 90.6 navy
text 340 88 "A′B" left size=6.6
line 259.6 88.2 264.4 93 red
line 259.6 93 264.4 88.2 red
line 287.6 88.2 292.4 93 red
line 287.6 93 292.4 88.2 red
line 214 68.6 334 68.6 navy
text 340 66 "BC′" left size=6.6
line 259.6 66.2 264.4 71 red
line 259.6 71 264.4 66.2 red
line 315.6 66.2 320.4 71 red
line 315.6 71 320.4 66.2 red
line 214 46.6 334 46.6 navy
text 340 44 "AC" left size=6.6
line 287.6 44.2 292.4 49 red
line 287.6 49 292.4 44.2 red
line 315.6 44.2 320.4 49 red
line 315.6 49 320.4 44.2 red
text 121 10 "programmable AND array" center italic size=7
text 384 30 "programmable" center italic size=7
text 384 21 "OR array" center italic size=7
:::

## 2.7.3 PAL

In a PAL every OR gate has a **fixed number of product terms** of its own. A product term cannot be used by two outputs, so A′B, BC′ and AC are each made twice. If a function has too many terms for one OR gate, the output of one section is fed back as an input of another.

:::fig PAL programmed for F1 = A′B + BC′, F2 = A′B + AC and F3 = BC′ + AC
type: draw
size: 460 145
text 70 133 "A" center bold size=7.4
line 70 129.6 70 26.6 navy
text 88 133 "A′" center bold size=7.4
line 88 129.6 88 26.6 navy
text 112 133 "B" center bold size=7.4
line 112 129.6 112 26.6 navy
text 130 133 "B′" center bold size=7.4
line 130 129.6 130 26.6 navy
text 154 133 "C" center bold size=7.4
line 154 129.6 154 26.6 navy
text 172 133 "C′" center bold size=7.4
line 172 129.6 172 26.6 navy
line 60 115.6 200 115.6 navy
poly 200 110.6 209 110.6 209.9 110.7 210.7 110.9 211.5 111.3 212.2 111.8 212.8 112.4 213.3 113.1 213.7 113.9 213.9 114.7 214 115.6 213.9 116.5 213.7 117.3 213.3 118.1 212.8 118.8 212.2 119.4 211.5 119.9 210.7 120.3 209.9 120.5 209 120.6 200 120.6 fill=blue
line 85.6 113.2 90.4 118 red
line 85.6 118 90.4 113.2 red
line 109.6 113.2 114.4 118 red
line 109.6 118 114.4 113.2 red
line 60 99.6 200 99.6 navy
poly 200 94.6 209 94.6 209.9 94.7 210.7 94.9 211.5 95.3 212.2 95.8 212.8 96.4 213.3 97.1 213.7 97.9 213.9 98.7 214 99.6 213.9 100.5 213.7 101.3 213.3 102.1 212.8 102.8 212.2 103.4 211.5 103.9 210.7 104.3 209.9 104.5 209 104.6 200 104.6 fill=blue
line 109.6 97.2 114.4 102 red
line 109.6 102 114.4 97.2 red
line 169.6 97.2 174.4 102 red
line 169.6 102 174.4 97.2 red
line 60 83.6 200 83.6 navy
poly 200 78.6 209 78.6 209.9 78.7 210.7 78.9 211.5 79.3 212.2 79.8 212.8 80.4 213.3 81.1 213.7 81.9 213.9 82.7 214 83.6 213.9 84.5 213.7 85.3 213.3 86.1 212.8 86.8 212.2 87.4 211.5 87.9 210.7 88.3 209.9 88.5 209 88.6 200 88.6 fill=blue
line 85.6 81.2 90.4 86 red
line 85.6 86 90.4 81.2 red
line 109.6 81.2 114.4 86 red
line 109.6 86 114.4 81.2 red
line 60 67.6 200 67.6 navy
poly 200 62.6 209 62.6 209.9 62.7 210.7 62.9 211.5 63.3 212.2 63.8 212.8 64.4 213.3 65.1 213.7 65.9 213.9 66.7 214 67.6 213.9 68.5 213.7 69.3 213.3 70.1 212.8 70.8 212.2 71.4 211.5 71.9 210.7 72.3 209.9 72.5 209 72.6 200 72.6 fill=blue
line 67.6 65.2 72.4 70 red
line 67.6 70 72.4 65.2 red
line 151.6 65.2 156.4 70 red
line 151.6 70 156.4 65.2 red
line 60 51.6 200 51.6 navy
poly 200 46.6 209 46.6 209.9 46.7 210.7 46.9 211.5 47.3 212.2 47.8 212.8 48.4 213.3 49.1 213.7 49.9 213.9 50.7 214 51.6 213.9 52.5 213.7 53.3 213.3 54.1 212.8 54.8 212.2 55.4 211.5 55.9 210.7 56.3 209.9 56.5 209 56.6 200 56.6 fill=blue
line 109.6 49.2 114.4 54 red
line 109.6 54 114.4 49.2 red
line 169.6 49.2 174.4 54 red
line 169.6 54 174.4 49.2 red
line 60 35.6 200 35.6 navy
poly 200 30.6 209 30.6 209.9 30.7 210.7 30.9 211.5 31.3 212.2 31.8 212.8 32.4 213.3 33.1 213.7 33.9 213.9 34.7 214 35.6 213.9 36.5 213.7 37.3 213.3 38.1 212.8 38.8 212.2 39.4 211.5 39.9 210.7 40.3 209.9 40.5 209 40.6 200 40.6 fill=blue
line 67.6 33.2 72.4 38 red
line 67.6 38 72.4 33.2 red
line 151.6 33.2 156.4 38 red
line 151.6 38 156.4 33.2 red
line 214 115.6 260 115.6 navy
text 238 117.6 "A′B" center size=6.2
line 214 99.6 260 99.6 navy
text 238 101.6 "BC′" center size=6.2
line 260 115.6 260 112.6 navy
line 260 99.6 260 102.6 navy
line 260 112.6 270 112.6 navy
line 260 102.6 270 102.6 navy
poly 270 117.6 272.4 117.5 274.8 117.4 277.2 117 279.6 116.4 282 115.6 284.4 114.5 286.8 113.2 289.2 111.6 291.6 109.8 294 107.6 294 107.6 291.6 105.4 289.2 103.6 286.8 102 284.4 100.7 282 99.6 279.6 98.8 277.2 98.2 274.8 97.8 272.4 97.7 270 97.6 272.2 100.1 273.8 102.6 274.7 105.1 275 107.6 274.7 110.1 273.8 112.6 272.2 115.1 fill=blue
line 270 112.6 273.8 112.6 navy
line 270 102.6 273.8 102.6 navy
line 294 107.6 316 107.6 navy
text 320 105 "F1 = A′B + BC′" left bold size=7.2
line 214 83.6 260 83.6 navy
text 238 85.6 "A′B" center size=6.2
line 214 67.6 260 67.6 navy
text 238 69.6 "AC" center size=6.2
line 260 83.6 260 80.6 navy
line 260 67.6 260 70.6 navy
line 260 80.6 270 80.6 navy
line 260 70.6 270 70.6 navy
poly 270 85.6 272.4 85.5 274.8 85.4 277.2 85 279.6 84.4 282 83.6 284.4 82.5 286.8 81.2 289.2 79.6 291.6 77.8 294 75.6 294 75.6 291.6 73.4 289.2 71.6 286.8 70 284.4 68.7 282 67.6 279.6 66.8 277.2 66.2 274.8 65.8 272.4 65.7 270 65.6 272.2 68.1 273.8 70.6 274.7 73.1 275 75.6 274.7 78.1 273.8 80.6 272.2 83.1 fill=blue
line 270 80.6 273.8 80.6 navy
line 270 70.6 273.8 70.6 navy
line 294 75.6 316 75.6 navy
text 320 73 "F2 = A′B + AC" left bold size=7.2
line 214 51.6 260 51.6 navy
text 238 53.6 "BC′" center size=6.2
line 214 35.6 260 35.6 navy
text 238 37.6 "AC" center size=6.2
line 260 51.6 260 48.6 navy
line 260 35.6 260 38.6 navy
line 260 48.6 270 48.6 navy
line 260 38.6 270 38.6 navy
poly 270 53.6 272.4 53.5 274.8 53.4 277.2 53 279.6 52.4 282 51.6 284.4 50.5 286.8 49.2 289.2 47.6 291.6 45.8 294 43.6 294 43.6 291.6 41.4 289.2 39.6 286.8 38 284.4 36.7 282 35.6 279.6 34.8 277.2 34.2 274.8 33.8 272.4 33.7 270 33.6 272.2 36.1 273.8 38.6 274.7 41.1 275 43.6 274.7 46.1 273.8 48.6 272.2 51.1 fill=blue
line 270 48.6 273.8 48.6 navy
line 270 38.6 273.8 38.6 navy
line 294 43.6 316 43.6 navy
text 320 41 "F3 = BC′ + AC" left bold size=7.2
text 130 7 "programmable AND array" center italic size=7
text 282 7 "fixed OR gates" center italic size=7
:::

## 2.7.4 Larger devices

- **SPLD:** simple PLD (PLA, PAL, GAL).
- **CPLD** (complex PLD): several PLD blocks with a switch matrix on one chip. The program stays when the power is off.
- **FPGA** (field-programmable gate array): thousands of configurable logic blocks with look-up tables and flip-flops, connected by programmable switches. The program is usually kept in RAM and loaded at power-on. FPGAs and CPLDs are programmed with a hardware description language such as **Verilog** (Modules 4 and 5).

# 2.8 Practice (with answers)

:::panel
1. How many half adders and OR gates make a full adder? (**2 half adders, 1 OR gate**)
2. Find D and B of a full subtractor for x = 0, y = 1, z = 1. (**D = 0, B = 1**)
3. The gates of a full adder give G = 1, P = 0 at a stage. What is the output carry? (**1, whatever the input carry is**)
4. How many 3-to-8 decoders make a 5-to-32 decoder? (**4**, and one 2-to-4 decoder for the enable inputs)
5. How many selection lines has a 16-to-1 multiplexer? (**4**)
6. Find the output xyV of a 4-input priority encoder for D_{3}D_{2}D_{1}D_{0} = 0110. (**101**)
7. Which outputs of a 4-bit comparator are 1 for A = 0111, B = 1000? (**only L**)
8. Give the size of a PROM for a full adder. (**8 × 2**)
9. Which arrays are programmable in a PLA, a PAL and a PROM? (**both; AND; OR**)
10. Implement F(A, B, C) = Σm(1, 2, 4, 7) with a 4-to-1 multiplexer, A and B as selection. (**I_{0} = C, I_{1} = C′, I_{2} = C′, I_{3} = C**)
:::

# 2.9 Quick Revision

:::panel
**Half adder:** S = x ⊕ y, C = xy. **Full adder:** S = x ⊕ y ⊕ z, C = xy + yz + xz.
**Half subtractor:** D = x ⊕ y, B = x′y. **Full subtractor:** D = x ⊕ y ⊕ z, B = x′y + x′z + yz.
**Carry lookahead:** G = AB, P = A ⊕ B, C_{i+1} = G_{i} + P_{i}C_{i}.
**BCD adder:** add 6 when C = K + Z_{8}Z_{4} + Z_{8}Z_{2} is 1.
**Comparator:** G = AB′, L = A′B, E = (A ⊕ B)′ for one bit; the highest different bit decides.
**Decoder:** n to 2^{n}, gives minterms. **Encoder:** 2^{n} to n. **Priority encoder:** highest input wins, V = valid.
**Multiplexer:** 2^{n} inputs, n selection lines, one output.
**PROM:** fixed AND, programmable OR. **PLA:** both programmable. **PAL:** programmable AND, fixed OR.
:::

# 2.10 Important Exam Questions

:::panel
1. Design a half adder and a full adder. Realize a full adder with two half adders.
2. Design a half subtractor and a full subtractor.
3. Explain a 4-bit parallel adder. What is the carry propagation delay? Explain the carry lookahead adder.
4. Explain the 4-bit adder-subtractor.
5. Design a single-digit BCD adder.
6. Design a one-bit and a two-bit magnitude comparator. How are comparators cascaded?
7. What is a decoder? Explain a 3-to-8 decoder and a 2-to-4 decoder with enable. Realize functions with a decoder.
8. What is an encoder? Design a 4-input priority encoder.
9. What is a multiplexer? Realize a function of four variables with an 8-to-1 multiplexer.
10. Realize an 8-to-1 multiplexer with 4-to-1 multiplexers.
11. Explain the structure of PLDs. Compare PROM, PLA and PAL.
12. Realize given functions with a PROM, a PLA (with programming table) and a PAL.
:::
