---
code: BCV301
subject: Strength of Materials
scheme: VTU 2022 Scheme
module: 2
title: Bending Moment and Shear Force Diagrams in Beams
syllabus: Types of beams, supports and loadings, definitions of bending moment and shear force, sign conventions, relationship between load intensity, bending moment and shear force, shear force and bending moment equations, development of SFD and BMD with salient values for cantilever, simply supported and overhanging beams for point loads, UDL, UVL, couple and their combinations. (Texts: B. C. Punmia, Strength of Materials; R. K. Bansal, A Textbook of Strength of Materials; B. S. Basavarajaiah and P. Mahadevappa, Strength of Materials)
---

# 2.1 Beams, Supports and Loads

A **beam** is a structural member that carries loads at right angles to its axis.

**Types of supports**

| Support | Movement allowed | Reactions |
|---|---|---|
| Roller | Rotation and movement along the surface | One (normal to the surface) |
| Hinge or pin | Rotation only | Two (vertical and horizontal) |
| Fixed | None | Three (vertical, horizontal and a moment) |

**Types of beams**

:::fig Common types of beams
type: draw
size: 460 134
line 28 106 128 106 navy
hatch 18 92 28 92 28 120 18 120
line 28 92 28 120
arrow 128 126 128 108 red
text 78 86 "Cantilever" center size=7.5
line 178 106 288 106 navy
poly 178 106 172 97 184 97 fill=cream
poly 288 106 282 97 294 97 fill=cream
arrow 233 126 233 108 red
text 233 86 "Simply supported" center size=7.5
line 330 106 442 106 navy
poly 342 106 336 97 348 97 fill=cream
poly 410 106 404 97 416 97 fill=cream
arrow 442 126 442 108 red
text 386 86 "Overhanging" center size=7.5
line 28 38 128 38 navy
hatch 18 24 28 24 28 52 18 52
line 28 24 28 52
hatch 128 24 138 24 138 52 128 52
line 128 24 128 52
arrow 78 58 78 40 red
text 78 12 "Fixed" center size=7.5
line 178 38 288 38 navy
hatch 168 24 178 24 178 52 168 52
line 178 24 178 52
poly 288 38 282 29 294 29 fill=cream
arrow 233 58 233 40 red
text 233 12 "Propped cantilever" center size=7.5
line 330 38 442 38 navy
poly 334 38 328 29 340 29 fill=cream
poly 386 38 380 29 392 29 fill=cream
poly 438 38 432 29 444 29 fill=cream
arrow 360 58 360 40 red
arrow 412 58 412 40 red
text 386 12 "Continuous" center size=7.5
:::

The first three are **statically determinate**: their reactions follow from equilibrium alone. The last three are statically indeterminate.

**Types of loads**

:::fig Types of loads
type: draw
size: 460 80
line 14 34 104 34 navy
arrow 59 64 59 36 red
text 59 67 "W" center size=7.5
text 59 14 "Point load" center size=7.5
line 126 34 216 34 navy
poly 126 36 216 36 216 50 126 50 thin fill=blue
arrow 126 50 126 36
arrow 144 50 144 36
arrow 162 50 162 36
arrow 180 50 180 36
arrow 198 50 198 36
arrow 216 50 216 36
text 171 54 "w per metre" center size=7.5
text 171 14 "UDL" center size=7.5
line 238 34 328 34 navy
poly 238 36 328 36 328 62 thin fill=blue
arrow 328 62 328 36
arrow 306 55 306 36
arrow 284 49 284 36
text 322 66 "w" right size=7.5
text 283 14 "UVL" center size=7.5
line 350 34 440 34 navy
arc 395 35 11 20 250 red
arrow 404 42 406.5 34 red
text 395 52 "M" center size=7.5
text 395 14 "Couple" center size=7.5
:::

- **Point load:** acts at one point; kN.
- **Uniformly distributed load (UDL):** the same intensity over a length; kN/m.
- **Uniformly varying load (UVL):** the intensity changes at a uniform rate, usually from zero to w; kN/m.
- **Couple:** a moment applied at a point; kN·m.

# 2.2 Shear Force and Bending Moment

- The **shear force (SF)** at a section is the algebraic sum of all vertical forces on one side of the section.
- The **bending moment (BM)** at a section is the algebraic sum of the moments of all forces on one side of the section, taken about the section.

:::fig Positive and negative shear force and bending moment
type: draw
size: 460 69.6
poly 33 35.6 67 35.6 67 55.6 33 55.6 thin fill=blue
poly 67 27.6 101 27.6 101 47.6 67 47.6 thin fill=cream
arrow 28 31.6 28 55.6 red
arrow 106 51.6 106 27.6 red
text 67 7 "SF positive" center bold size=7.4
poly 147 27.6 181 27.6 181 47.6 147 47.6 thin fill=blue
poly 181 35.6 215 35.6 215 55.6 181 55.6 thin fill=cream
arrow 142 51.6 142 27.6 red
arrow 220 31.6 220 55.6 red
text 181 7 "SF negative" center bold size=7.4
pline 265.0 53.6 268.5 50.6 272.0 47.8 275.5 45.4 279.0 43.4 282.5 41.6 286.0 40.2 289.5 39 293.0 38.2 296.5 37.8 300.0 37.6 303.5 37.8 307.0 38.2 310.5 39 314.0 40.2 317.5 41.6 321.0 43.4 324.5 45.4 328.0 47.8 331.5 50.6 335.0 53.6 thick
arrow 262 43.6 268 63.6 red
arrow 338 43.6 332 63.6 red
text 300 7 "BM positive (sagging)" center bold size=7.4
pline 373.0 35.6 376.5 38.6 380.0 41.4 383.5 43.8 387.0 45.8 390.5 47.6 394.0 49 397.5 50.2 401.0 51 404.5 51.4 408.0 51.6 411.5 51.4 415.0 51 418.5 50.2 422.0 49 425.5 47.6 429.0 45.8 432.5 43.8 436.0 41.4 439.5 38.6 443.0 35.6 thick
arrow 376 55.6 370 35.6 red
arrow 440 55.6 446 35.6 red
text 408 7 "BM negative (hogging)" center bold size=7.4
:::

**Sign convention:** shear force is positive when the left part tends to move up relative to the right part. Bending moment is positive when it is **sagging** (the beam bends like a cup) and negative when it is **hogging**.

The **shear force diagram (SFD)** and the **bending moment diagram (BMD)** show these values along the beam. They tell the designer where the beam must be strongest.

**Steps for drawing the diagrams**

1. Find the reactions with ΣV = 0 and ΣM = 0. (A cantilever can be worked from its free end without them.)
2. Go from left to right and write the shear force just before and just after every load.
3. Write the bending moment at every load, support and end.
4. Find the section where the shear force is zero. The bending moment is greatest there.
5. Join the points with the right shape from the table in the next section.
6. Check: the shear force diagram must close at the right end, and the bending moment must be zero at a free end and at a hinged end.

# 2.3 Relation Between Load, Shear Force and Bending Moment

:::fig Forces on a small length dx of a beam
type: draw
size: 460 116
poly 170 34 290 34 290 72 170 72 fill=cream
poly 170 74 290 74 290 86 170 86 thin fill=blue
arrow 170 86 170 74
arrow 194 86 194 74
arrow 218 86 218 74
arrow 242 86 242 74
arrow 266 86 266 74
arrow 290 86 290 74
text 230 91 "w per unit length" center size=7.5
arrow 160 38 160 70 red
text 155 50 "V" right bold size=8
arrow 300 70 300 38 red
text 306 50 "V + dV" left bold size=8
arc 170 53 34 125 235 navy
arrow 150.5 80.8 156 86.5 navy
text 130 50 "M" right bold size=8
arc 290 53 60 325 395 navy
arrow 339.1 87.4 333.5 94.5 navy
text 356 50 "M + dM" left bold size=8
dim 170 18 290 18 "dx"
:::

Consider a length dx of a beam that carries a load w per unit length. The shear force changes from V to V + dV and the bending moment from M to M + dM.

**Load and shear force**

Sum of the vertical forces is zero:

V − w dx − (V + dV) = 0, so **dV/dx = −w**

The slope of the shear force diagram at any section is equal to the intensity of the load there (negative for a downward load).

**Shear force and bending moment**

Take moments about the right-hand face:

M + V dx − w dx (dx/2) − (M + dM) = 0

The term with (dx)^{2} is very small and is neglected, so **dM/dx = V**

The slope of the bending moment diagram at any section is equal to the shear force there. Together, d^{2}M/dx^{2} = −w.

**Uses**

1. The bending moment is a maximum or a minimum where the shear force is zero or changes sign.
2. With no load, V is constant and M varies as a straight line. Under a UDL, V is a straight line and M is a parabola. Under a UVL, V is a parabola and M is a cubic curve.
3. The change in M between two sections is the area of the shear force diagram between them (if there is no couple between them).

| Load on the part | Shear force diagram | Bending moment diagram |
|---|---|---|
| No load | Horizontal line | Sloping straight line |
| UDL | Sloping straight line | Parabola |
| UVL | Parabola | Cubic curve |
| Point load | Sudden step | Change of slope |
| Couple | No change | Sudden step |

# 2.4 Cantilever Beams

With a point load W at the free end of a cantilever of length L the shear force is W everywhere, and the bending moment grows as a straight line to **−WL** at the fixed end. A cantilever with other loads is worked from the free end in the same way.

## 2.4.1 Cantilever with a uniformly distributed load

:::fig Cantilever with a UDL
type: draw
size: 460 200
line 78 150 78 54 cons
line 412 150 412 54 cons
poly 78 168 412 168 412 179 78 179 thin fill=blue
arrow 78 179 78 168 thin
arrow 93.2 179 93.2 168 thin
arrow 108.4 179 108.4 168 thin
arrow 123.5 179 123.5 168 thin
arrow 138.7 179 138.7 168 thin
arrow 153.9 179 153.9 168 thin
arrow 169.1 179 169.1 168 thin
arrow 184.3 179 184.3 168 thin
arrow 199.5 179 199.5 168 thin
arrow 214.6 179 214.6 168 thin
arrow 229.8 179 229.8 168 thin
arrow 245 179 245 168 thin
arrow 260.2 179 260.2 168 thin
arrow 275.4 179 275.4 168 thin
arrow 290.5 179 290.5 168 thin
arrow 305.7 179 305.7 168 thin
arrow 320.9 179 320.9 168 thin
arrow 336.1 179 336.1 168 thin
arrow 351.3 179 351.3 168 thin
arrow 366.5 179 366.5 168 thin
arrow 381.6 179 381.6 168 thin
arrow 396.8 179 396.8 168 thin
arrow 412 179 412 168 thin
text 245 183 "w per unit length" center size=7.2
line 78 166 412 166 navy
line 78 167.4 412 167.4 navy
line 78 152 78 181
hatch 78 152 71 152 71 181 78 181
text 81 156 "A" left bold navy size=7.6
text 415 156 "B" left bold navy size=7.6
dim 78 136 412 136 "L"
poly 78 82 78 114 412 82 412 82 navy fill=blue
line 72 82 418 82 thin
text 8 83 "SFD" bold navy size=7.6
text 8 74 "(force)" size=6.4
text 74 108 "wL" right size=7
text 183.8 90.6 "+" center bold size=8
poly 78 54 78 20 86.3 21.7 94.7 23.3 103 24.9 111.4 26.5 119.8 28 128.1 29.4 136.4 30.9 144.8 32.2 153.2 33.6 161.5 34.9 169.9 36.1 178.2 37.3 186.6 38.5 194.9 39.6 203.2 40.7 211.6 41.8 219.9 42.8 228.3 43.7 236.7 44.6 245 45.5 253.3 46.3 261.7 47.1 270 47.9 278.4 48.6 286.8 49.2 295.1 49.8 303.5 50.4 311.8 50.9 320.1 51.4 328.5 51.9 336.9 52.3 345.2 52.6 353.6 53 361.9 53.2 370.2 53.5 378.6 53.7 386.9 53.8 395.3 53.9 403.6 54 412 54 412 54 navy fill=pink
line 72 54 418 54 thin
text 8 55 "BMD" bold navy size=7.6
text 8 46 "(moment)" size=6.4
text 74 21 "wL²/2" right size=7
text 161.4 41.8 "−" center bold size=8
:::

Measure x from the free end B.

V = wx: zero at the free end and **wL at the fixed end A**. The line is straight.

M = −wx(x/2) = −wx^{2}/2: zero at the free end and **−wL^{2}/2 at the fixed end A**. The curve is a parabola and the moment is hogging everywhere.

## 2.4.2 Cantilever with several loads

### Example 1: Cantilever with Point Loads and UDL

**Question.** A cantilever AB, 4 m long, is fixed at A. It carries a UDL of 5 kN/m on the 2 m next to A, a point load of 10 kN at C, 2 m from A, and 8 kN at the free end B. Draw the shear force and bending moment diagrams.

**Solution.**

:::fig Loading, shear force and bending moment diagrams of the cantilever
type: draw
size: 460 236
line 78 176 78 68 cons
line 245 176 245 68 cons
line 412 176 412 68 cons
poly 78 194 245 194 245 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 93.2 205 93.2 194 thin
arrow 108.4 205 108.4 194 thin
arrow 123.5 205 123.5 194 thin
arrow 138.7 205 138.7 194 thin
arrow 153.9 205 153.9 194 thin
arrow 169.1 205 169.1 194 thin
arrow 184.3 205 184.3 194 thin
arrow 199.5 205 199.5 194 thin
arrow 214.6 205 214.6 194 thin
arrow 229.8 205 229.8 194 thin
arrow 245 205 245 194 thin
text 161.5 209 "5 kN/m" center size=7.2
arrow 245 222 245 194 red
text 245 225 "10 kN" center size=7.2
arrow 412 222 412 194 red
text 412 225 "8 kN" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
line 78 178 78 207
hatch 78 178 71 178 71 207 78 207
text 81 182 "A" left bold navy size=7.6
text 248 182 "C" left bold navy size=7.6
text 415 182 "B" left bold navy size=7.6
dim 78 162 245 162 "2 m"
dim 245 162 412 162 "2 m"
poly 78 96 78 140 245 124.3 245 108.6 412 108.6 412 96 navy fill=blue
line 72 96 418 96 thin
text 8 97 "SFD" bold navy size=7.6
text 8 88 "(kN)" size=6.4
text 74 136 "28" right size=7
text 249 122.3 "18" left size=7
text 416 105.6 "8" left size=7
text 212.1 109.1 "+" center bold size=8
poly 78 68 78 20 78 20 85 21.8 91.9 23.6 98.9 25.3 105.8 27 112.8 28.7 119.8 30.4 126.7 32 133.7 33.6 140.6 35.2 147.6 36.7 154.5 38.2 161.5 39.7 168.5 41.2 175.4 42.7 182.4 44.1 189.3 45.5 196.3 46.8 203.2 48.2 210.2 49.5 217.2 50.8 224.1 52 231.1 53.2 238 54.4 245 55.6 412 68 412 68 navy fill=pink
line 72 68 418 68 thin
text 8 69 "BMD" bold navy size=7.6
text 8 60 "(kN·m)" size=6.4
text 74 20 "62" right size=7
text 249 46.6 "16" left size=7
text 141.3 49.1 "−" center bold size=8
:::

**Shear force (working from the free end)**

- From B to C: V = **8 kN**
- Just left of C: V = 8 + 10 = **18 kN**
- At A: V = 18 + 5 × 2 = **28 kN**

The shear force is constant from B to C and rises as a straight line from C to A.

**Bending moment (hogging, so negative)**

- At B: M = 0
- At C: M = −8 × 2 = **−16 kN·m**
- At A: M = −(8 × 4 + 10 × 2 + 5 × 2 × 1) = −(32 + 20 + 10) = **−62 kN·m**

From B to C the diagram is a straight line, because there is no distributed load. From C to A it is a parabola, because of the UDL.

**Reactions at the fixed end**

Vertical reaction = **28 kN upwards** and fixing moment = **62 kN·m (hogging)**. The greatest shear force and bending moment of a cantilever are both at the fixed end.

**Check**

Area of the shear force diagram from C to A = (18 + 28)/2 × 2 = 46, and the change in bending moment is 62 − 16 = 46.

# 2.5 Simply Supported Beams

## 2.5.1 Point load at any position

:::fig Point load at any position
type: draw
size: 460 202
line 78 152 78 20 cons
line 194.9 152 194.9 20 cons
line 412 152 412 20 cons
arrow 194.9 198 194.9 170 red
text 194.9 201 "W" center size=7.2
line 78 168 412 168 navy
line 78 169.4 412 169.4 navy
poly 78 168 72 159 84 159 thin fill=cream
poly 412 168 406 159 418 159 thin fill=cream
circle 409 157 1.8
circle 415 157 1.8
text 87 158 "A" left bold navy size=7.6
text 197.9 158 "C" left bold navy size=7.6
text 421 158 "B" left bold navy size=7.6
dim 78 138 194.9 138 "a"
dim 194.9 138 412 138 "b"
poly 78 92.6 78 116 194.9 116 194.9 80 412 80 412 92.6 navy fill=blue
line 72 92.6 418 92.6 thin
text 8 93.6 "SFD" bold navy size=7.6
text 8 84.6 "(force)" size=6.4
text 74 111 "Wb/L" right size=7
text 416 81 "Wa/L" left size=7
text 149.4 101.7 "+" center bold size=8
text 289.9 83.7 "−" center bold size=8
poly 78 20 78 20 194.9 52 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 199.9 53 "Wab/L" left size=7
text 211.6 31.8 "+" center bold size=8
:::

Moments about A: R_{B}L = Wa, so **R_{B} = Wa/L** and **R_{A} = Wb/L**

The shear force is +Wb/L from A to C and −Wa/L from C to B.

The bending moment is greatest under the load: **M_{max} = R_{A}a = Wab/L**

If the load is at mid-span (a = b = L/2), **M_{max} = WL/4**.

## 2.5.2 Uniformly distributed load over the whole span

:::fig Simply supported beam with a UDL
type: draw
size: 460 208
line 78 158 78 20 cons
line 412 158 412 20 cons
poly 78 176 412 176 412 187 78 187 thin fill=blue
arrow 78 187 78 176 thin
arrow 93.2 187 93.2 176 thin
arrow 108.4 187 108.4 176 thin
arrow 123.5 187 123.5 176 thin
arrow 138.7 187 138.7 176 thin
arrow 153.9 187 153.9 176 thin
arrow 169.1 187 169.1 176 thin
arrow 184.3 187 184.3 176 thin
arrow 199.5 187 199.5 176 thin
arrow 214.6 187 214.6 176 thin
arrow 229.8 187 229.8 176 thin
arrow 245 187 245 176 thin
arrow 260.2 187 260.2 176 thin
arrow 275.4 187 275.4 176 thin
arrow 290.5 187 290.5 176 thin
arrow 305.7 187 305.7 176 thin
arrow 320.9 187 320.9 176 thin
arrow 336.1 187 336.1 176 thin
arrow 351.3 187 351.3 176 thin
arrow 366.5 187 366.5 176 thin
arrow 381.6 187 381.6 176 thin
arrow 396.8 187 396.8 176 thin
arrow 412 187 412 176 thin
text 245 191 "w per unit length" center size=7.2
line 78 174 412 174 navy
line 78 175.4 412 175.4 navy
poly 78 174 72 165 84 165 thin fill=cream
poly 412 174 406 165 418 165 thin fill=cream
circle 409 163 1.8
circle 415 163 1.8
text 87 164 "A" left bold navy size=7.6
text 421 164 "B" left bold navy size=7.6
dim 78 144 412 144 "L"
poly 78 102 78 122 412 82 412 102 navy fill=blue
line 72 102 418 102 thin
text 8 103 "SFD" bold navy size=7.6
text 8 94 "(force)" size=6.4
text 74 116 "wL/2" right size=7
text 416 83 "wL/2" left size=7
text 128.1 106.4 "+" center bold size=8
text 361.9 92.4 "−" center bold size=8
poly 78 20 78 20 86.3 23.3 94.7 26.5 103 29.4 111.4 32.2 119.8 34.9 128.1 37.3 136.4 39.6 144.8 41.8 153.2 43.7 161.5 45.5 169.9 47.1 178.2 48.6 186.6 49.8 194.9 50.9 203.2 51.9 211.6 52.6 219.9 53.2 228.3 53.7 236.7 53.9 245 54 253.3 53.9 261.7 53.7 270 53.2 278.4 52.6 286.8 51.9 295.1 50.9 303.5 49.8 311.8 48.6 320.1 47.1 328.5 45.5 336.9 43.7 345.2 41.8 353.6 39.6 361.9 37.3 370.2 34.9 378.6 32.2 386.9 29.4 395.3 26.5 403.6 23.3 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 245 57 "wL²/8" center size=7
text 245 34.4 "+" center bold size=8
:::

By symmetry R_{A} = R_{B} = wL/2.

At a distance x from A:

V = wL/2 − wx. At A it is **+wL/2**, at mid-span it is 0 and at B it is **−wL/2**. The line is straight.

M = (wL/2)x − wx^{2}/2. It is zero at A and B, and the curve is a parabola.

V = 0 at x = L/2, so the maximum bending moment is there:

M_{max} = (wL/2)(L/2) − (w/2)(L/2)^{2} = **wL^{2}/8** (sagging)

For the same span and load, the greatest moment of a cantilever (wL^{2}/2) is four times that of the simply supported beam (wL^{2}/8).

### Example 2: Point load and a UDL on part of the span

**Question.** A simply supported beam AB of span 8 m carries a point load of 24 kN at C, 2 m from A, and a UDL of 10 kN/m on the right half DB. Draw the shear force and bending moment diagrams.

:::fig Loading, shear force and bending moment diagrams
type: draw
size: 460 236
line 78 176 78 20 cons
line 161.5 176 161.5 20 cons
line 245 176 245 20 cons
line 412 176 412 20 cons
poly 245 194 412 194 412 205 245 205 thin fill=blue
arrow 245 205 245 194 thin
arrow 260.2 205 260.2 194 thin
arrow 275.4 205 275.4 194 thin
arrow 290.5 205 290.5 194 thin
arrow 305.7 205 305.7 194 thin
arrow 320.9 205 320.9 194 thin
arrow 336.1 205 336.1 194 thin
arrow 351.3 205 351.3 194 thin
arrow 366.5 205 366.5 194 thin
arrow 381.6 205 381.6 194 thin
arrow 396.8 205 396.8 194 thin
arrow 412 205 412 194 thin
text 328.5 209 "10 kN/m" center size=7.2
arrow 161.5 222 161.5 194 red
text 161.5 225 "24 kN" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 78 192 72 183 84 183 thin fill=cream
poly 412 192 406 183 418 183 thin fill=cream
circle 409 181 1.8
circle 415 181 1.8
text 87 182 "A" left bold navy size=7.6
text 164.5 182 "C" left bold navy size=7.6
text 248 182 "D" left bold navy size=7.6
text 421 182 "B" left bold navy size=7.6
dim 78 162 161.5 162 "2 m"
dim 161.5 162 245 162 "2 m"
dim 245 162 412 162 "4 m"
poly 78 120.8 78 140 161.5 140 161.5 123.5 245 123.5 412 96 412 120.8 navy fill=blue
line 72 120.8 418 120.8 thin
text 8 121.8 "SFD" bold navy size=7.6
text 8 112.8 "(kN)" size=6.4
text 74 135 "28" right size=7
text 203.2 126.5 "4" center size=7
text 416 96 "36" left size=7
text 266.7 124.8 "4.4 m" left size=7
text 140.2 127.8 "+" center bold size=8
text 364.7 109.9 "−" center bold size=8
poly 78 20 78 20 161.5 61.5 245 67.4 252 67.8 258.9 68 265.9 68 272.8 67.8 279.8 67.3 286.8 66.7 293.7 65.8 300.7 64.8 307.6 63.5 314.6 62.1 321.5 60.4 328.5 58.5 335.5 56.5 342.4 54.2 349.4 51.7 356.3 49 363.3 46.1 370.2 43 377.2 39.7 384.2 36.1 391.1 32.4 398.1 28.5 405 24.3 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(kN·m)" size=6.4
text 157.5 62.5 "56" right size=7
text 242 70.4 "64" right size=7
text 265.7 71 "64.8" left size=7
text 299.3 39.9 "+" center bold size=8
line 261.7 20 261.7 120.8 hidden
:::

**Solution.**

**Reactions.** Moments about A: R_{B} × 8 = 24 × 2 + 10 × 4 × 6 = 48 + 240 = 288

**R_{B} = 36 kN** and R_{A} = 24 + 40 − 36 = **28 kN**

**Shear force.** A to C: +28 kN. C to D: 28 − 24 = +4 kN. At B: 4 − 40 = −36 kN.

In DB: V = 4 − 10(x − 4) = 0, so **x = 4.4 m** from A.

**Bending moment.**

- At C: 28 × 2 = **56 kN·m**
- At D: 28 × 4 − 24 × 2 = **64 kN·m**
- At x = 4.4 m: 28 × 4.4 − 24 × 2.4 − 10 × 0.4^{2}/2 = 123.2 − 57.6 − 0.8 = **64.8 kN·m** (maximum)
- At B: 28 × 8 − 24 × 6 − 10 × 4 × 2 = 0, which checks the working

# 2.6 Overhanging Beams

### Example 3: Overhanging Beam and Point of Contraflexure

**Question.** A beam ABC is supported at A and B, 6 m apart, and overhangs by BC = 2 m. It carries a UDL of 12 kN/m over AB and a point load of 12 kN at C. Draw the shear force and bending moment diagrams and locate the point of contraflexure.

**Solution.**

:::fig Loading, shear force and bending moment diagrams of the overhanging beam
type: draw
size: 460 236
line 78 176 78 37.3 cons
line 328.5 176 328.5 37.3 cons
line 412 176 412 37.3 cons
poly 78 194 328.5 194 328.5 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 92.7 205 92.7 194 thin
arrow 107.5 205 107.5 194 thin
arrow 122.2 205 122.2 194 thin
arrow 136.9 205 136.9 194 thin
arrow 151.7 205 151.7 194 thin
arrow 166.4 205 166.4 194 thin
arrow 181.1 205 181.1 194 thin
arrow 195.9 205 195.9 194 thin
arrow 210.6 205 210.6 194 thin
arrow 225.4 205 225.4 194 thin
arrow 240.1 205 240.1 194 thin
arrow 254.8 205 254.8 194 thin
arrow 269.6 205 269.6 194 thin
arrow 284.3 205 284.3 194 thin
arrow 299 205 299 194 thin
arrow 313.8 205 313.8 194 thin
arrow 328.5 205 328.5 194 thin
text 203.2 209 "12 kN/m" center size=7.2
arrow 412 222 412 194 red
text 412 225 "12 kN" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 78 192 72 183 84 183 thin fill=cream
poly 328.5 192 322.5 183 334.5 183 thin fill=cream
circle 325.5 181 1.8
circle 331.5 181 1.8
text 87 182 "A" left bold navy size=7.6
text 337.5 182 "B" left bold navy size=7.6
text 415 182 "C" left bold navy size=7.6
dim 78 162 328.5 162 "6 m"
dim 328.5 162 412 162 "2 m"
poly 78 120.4 78 140 328.5 96 328.5 127.8 412 127.8 412 120.4 navy fill=blue
line 72 120.4 418 120.4 thin
text 8 121.4 "SFD" bold navy size=7.6
text 8 112.4 "(kN)" size=6.4
text 74 135 "32" right size=7
text 333.5 93 "40" left size=7
text 416 124.8 "12" left size=7
text 193.3 124.4 "2.667 m" left size=7
text 111 124.3 "+" center bold size=8
text 309.2 107.8 "−" center bold size=8
poly 78 37.3 78 37.3 84.3 40.6 90.5 43.8 96.8 46.8 103 49.6 109.3 52.1 115.6 54.5 121.8 56.7 128.1 58.7 134.4 60.5 140.6 62.1 146.9 63.5 153.2 64.8 159.4 65.8 165.7 66.6 171.9 67.3 178.2 67.7 184.5 67.9 190.7 68 197 67.9 203.2 67.5 209.5 67 215.8 66.3 222 65.4 228.3 64.2 234.6 62.9 240.8 61.4 247.1 59.7 253.3 57.8 259.6 55.8 265.9 53.5 272.1 51 278.4 48.3 284.7 45.5 290.9 42.4 297.2 39.2 303.5 35.7 309.7 32.1 316 28.3 322.2 24.2 328.5 20 412 37.3 412 37.3 navy fill=pink
line 72 37.3 418 37.3 thin
text 8 38.3 "BMD" bold navy size=7.6
text 8 29.3 "(kN·m)" size=6.4
text 193.3 71 "42.67" left size=7
text 330.5 11 "24" left size=7
text 296.7 27.3 "Point of contraflexure" right size=7
text 189.3 50 "+" center bold size=8
text 326.4 26.8 "−" center bold size=8
line 189.3 37.3 189.3 120.4 hidden
:::

**Reactions**

Moments about A: R_{B} × 6 = 12 × 6 × 3 + 12 × 8 = 216 + 96 = 312

**R_{B} = 52 kN** and R_{A} = 72 + 12 − 52 = **32 kN**

**Shear force**

- At A: +32 kN
- Just left of B: 32 − 12 × 6 = **−40 kN**
- Just right of B: −40 + 52 = **+12 kN**, constant up to C

V = 0 between A and B where 32 − 12x = 0, so x = **2.667 m** from A

**Bending moment**

Between A and B: M = 32x − 6x^{2}

- Maximum sagging moment at x = 2.667 m: M = 32 × 2.667 − 6 × 2.667^{2} = 85.33 − 42.67 = **42.67 kN·m**
- At B: M = 32 × 6 − 6 × 36 = **−24 kN·m** (check from the right: −12 × 2 = −24)
- At C: M = 0

**Point of contraflexure**

It is the point where the bending moment is zero and changes sign, so the beam changes from sagging to hogging.

32x − 6x^{2} = 0 gives x = 32/6 = **5.333 m from A**

It is 0.667 m to the left of B.

### Example 4: Beam with two equal overhangs

**Question.** A beam CABD is 6 m long. It rests on supports A and B, 4 m apart, with an overhang of 1 m at each end. It carries a UDL of 10 kN/m over the whole length. Draw the diagrams and find the points of contraflexure.

:::fig Beam with two equal overhangs
type: draw
size: 460 226
line 78 176 78 32 cons
line 133.7 176 133.7 32 cons
line 356.3 176 356.3 32 cons
line 412 176 412 32 cons
poly 78 194 412 194 412 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 93.2 205 93.2 194 thin
arrow 108.4 205 108.4 194 thin
arrow 123.5 205 123.5 194 thin
arrow 138.7 205 138.7 194 thin
arrow 153.9 205 153.9 194 thin
arrow 169.1 205 169.1 194 thin
arrow 184.3 205 184.3 194 thin
arrow 199.5 205 199.5 194 thin
arrow 214.6 205 214.6 194 thin
arrow 229.8 205 229.8 194 thin
arrow 245 205 245 194 thin
arrow 260.2 205 260.2 194 thin
arrow 275.4 205 275.4 194 thin
arrow 290.5 205 290.5 194 thin
arrow 305.7 205 305.7 194 thin
arrow 320.9 205 320.9 194 thin
arrow 336.1 205 336.1 194 thin
arrow 351.3 205 351.3 194 thin
arrow 366.5 205 366.5 194 thin
arrow 381.6 205 381.6 194 thin
arrow 396.8 205 396.8 194 thin
arrow 412 205 412 194 thin
text 245 209 "10 kN/m" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 133.7 192 127.7 183 139.7 183 thin fill=cream
poly 356.3 192 350.3 183 362.3 183 thin fill=cream
circle 353.3 181 1.8
circle 359.3 181 1.8
text 81 182 "C" left bold navy size=7.6
text 142.7 182 "A" left bold navy size=7.6
text 365.3 182 "B" left bold navy size=7.6
text 415 182 "D" left bold navy size=7.6
dim 78 162 133.7 162 "1 m"
dim 133.7 162 356.3 162 "4 m"
dim 356.3 162 412 162 "1 m"
poly 78 118 78 118 133.7 107 133.7 140 356.3 96 356.3 129 412 118 412 118 navy fill=blue
line 72 118 418 118 thin
text 8 119 "SFD" bold navy size=7.6
text 8 110 "(kN)" size=6.4
text 130.7 99 "10" right size=7
text 129.7 136 "20" right size=7
text 361.3 93 "20" left size=7
text 361.3 131 "10" left size=7
text 119.8 111.3 "−" center bold size=8
text 149.4 125.3 "+" center bold size=8
text 340.6 105.5 "−" center bold size=8
text 370.2 119.5 "+" center bold size=8
poly 78 32 78 32 85 31.8 91.9 31.2 98.9 30.3 105.8 29 112.8 27.3 119.8 25.2 126.7 22.8 133.7 20 140.6 25.8 147.6 31.2 154.5 36.3 161.5 41 168.5 45.3 175.4 49.2 182.4 52.8 189.3 56 196.3 58.8 203.2 61.2 210.2 63.3 217.2 65 224.1 66.3 231.1 67.2 238 67.8 245 68 252 67.8 258.9 67.2 265.9 66.3 272.8 65 279.8 63.3 286.8 61.2 293.7 58.8 300.7 56 307.6 52.8 314.6 49.2 321.5 45.3 328.5 41 335.5 36.3 342.4 31.2 349.4 25.8 356.3 20 356.3 20 361.9 22.3 367.5 24.3 373 26.1 378.6 27.7 384.2 29 389.7 30.1 395.3 30.9 400.9 31.5 406.4 31.9 412 32 412 32 navy fill=pink
line 72 32 418 32 thin
text 8 33 "BMD" bold navy size=7.6
text 8 24 "(kN·m)" size=6.4
text 245 71 "15" center size=7
text 130.7 13 "5" right size=7
text 360.3 13 "5" left size=7
text 154.6 22 "1.268 m" left size=7
text 335.4 22 "4.732 m" right size=7
text 125 25.1 "−" center bold size=8
text 245 47.4 "+" center bold size=8
text 364 24.9 "−" center bold size=8
:::

**Solution.** By symmetry R_{A} = R_{B} = 10 × 6/2 = **30 kN**

**Shear force.** At C: 0. Just left of A: −10 kN. Just right of A: +20 kN. At the middle: 0. Just left of B: −20 kN. Just right of B: +10 kN. At D: 0.

**Bending moment.**

- At A and at B: −10 × 1 × 0.5 = **−5 kN·m**
- At the middle: 30 × 2 − 10 × 3 × 1.5 = 60 − 45 = **+15 kN·m**

**Points of contraflexure.** Let x be measured from C. Between A and B: M = 30(x − 1) − 5x^{2} = 0

x^{2} − 6x + 6 = 0, so x = 3 ± √3 = **1.268 m and 4.732 m from C**

# 2.7 Beams with a Uniformly Varying Load

**(a) Simply supported beam**

:::fig Simply supported beam with a uniformly varying load
type: draw
size: 460 210
line 78 160 78 20 cons
line 412 160 412 20 cons
poly 78 178 412 178 412 202 78 178 thin fill=blue
arrow 182.4 185.5 182.4 178 thin
arrow 203.2 187 203.2 178 thin
arrow 224.1 188.5 224.1 178 thin
arrow 245 190 245 178 thin
arrow 265.9 191.5 265.9 178 thin
arrow 286.8 193 286.8 178 thin
arrow 307.6 194.5 307.6 178 thin
arrow 328.5 196 328.5 178 thin
arrow 349.4 197.5 349.4 178 thin
arrow 370.2 199 370.2 178 thin
arrow 391.1 200.5 391.1 178 thin
text 417 194 "w" left size=7.2
line 78 176 412 176 navy
line 78 177.4 412 177.4 navy
poly 78 176 72 167 84 167 thin fill=cream
poly 412 176 406 167 418 167 thin fill=cream
circle 409 165 1.8
circle 415 165 1.8
text 87 166 "A" left bold navy size=7.6
text 421 166 "B" left bold navy size=7.6
dim 78 146 412 146 "L"
poly 78 110 78 124 86.3 124 94.7 123.9 103 123.8 111.4 123.6 119.8 123.3 128.1 123.1 136.4 122.7 144.8 122.3 153.2 121.9 161.5 121.4 169.9 120.8 178.2 120.2 186.6 119.6 194.9 118.9 203.2 118.1 211.6 117.3 219.9 116.4 228.3 115.5 236.7 114.5 245 113.5 253.3 112.4 261.7 111.3 270 110.1 278.4 108.9 286.8 107.6 295.1 106.3 303.5 104.9 311.8 103.4 320.1 101.9 328.5 100.4 336.9 98.8 345.2 97.1 353.6 95.4 361.9 93.7 370.2 91.8 378.6 90 386.9 88.1 395.3 86.1 403.6 84.1 412 82 412 110 navy fill=blue
line 72 110 418 110 thin
text 8 111 "SFD" bold navy size=7.6
text 8 102 "(force)" size=6.4
text 74 119 "wL/6" right size=7
text 416 83 "wL/3" left size=7
text 274.8 114 "0.577L" left size=7
text 150.2 113.4 "+" center bold size=8
text 367.4 98.6 "−" center bold size=8
poly 78 20 78 20 86.3 22.2 94.7 24.4 103 26.6 111.4 28.7 119.8 30.9 128.1 33 136.4 35 144.8 37 153.2 38.9 161.5 40.7 169.9 42.5 178.2 44.1 186.6 45.7 194.9 47.1 203.2 48.5 211.6 49.7 219.9 50.8 228.3 51.7 236.7 52.5 245 53.1 253.3 53.6 261.7 53.9 270 54 278.4 53.9 286.8 53.6 295.1 53.2 303.5 52.5 311.8 51.5 320.1 50.4 328.5 49 336.9 47.3 345.2 45.4 353.6 43.3 361.9 40.8 370.2 38.1 378.6 35.1 386.9 31.8 395.3 28.2 403.6 24.3 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 274.8 57 "0.0642 wL²" left size=7
text 256.1 34.2 "+" center bold size=8
line 270.8 20 270.8 110 hidden
:::

Total load = wL/2, acting at 2L/3 from A.

Moments about A: R_{B}L = (wL/2)(2L/3), so **R_{B} = wL/3** and **R_{A} = wL/6**

At x from A the intensity is wx/L, and the load on the length x is wx^{2}/(2L), acting x/3 from the section.

V = wL/6 − wx^{2}/(2L) (a parabola). At B, V = wL/6 − wL/2 = **−wL/3**

M = (wL/6)x − wx^{3}/(6L) (a cubic curve), which is zero at A and B

For the maximum moment V = 0: x^{2} = L^{2}/3, so **x = L/√3 = 0.577L from A**

M_{max} = (wL/6)(L/√3) − [w/(6L)](L^{3}/(3√3)) = [wL^{2}/(6√3)](1 − 1/3) = **wL^{2}/(9√3) = 0.0642 wL^{2}**

**(b) Cantilever**

:::fig Cantilever with a uniformly varying load
type: draw
size: 460 200
line 78 150 78 54 cons
line 412 150 412 54 cons
poly 78 168 412 168 412 168 78 192 thin fill=blue
arrow 98.9 190.5 98.9 168 thin
arrow 119.8 189 119.8 168 thin
arrow 140.6 187.5 140.6 168 thin
arrow 161.5 186 161.5 168 thin
arrow 182.4 184.5 182.4 168 thin
arrow 203.2 183 203.2 168 thin
arrow 224.1 181.5 224.1 168 thin
arrow 245 180 245 168 thin
arrow 265.9 178.5 265.9 168 thin
arrow 286.8 177 286.8 168 thin
arrow 307.6 175.5 307.6 168 thin
text 73 184 "w" right size=7.2
line 78 166 412 166 navy
line 78 167.4 412 167.4 navy
line 78 152 78 181
hatch 78 152 71 152 71 181 78 181
text 81 156 "A" left bold navy size=7.6
text 415 156 "B" left bold navy size=7.6
dim 78 136 412 136 "L"
poly 78 82 78 114 86.3 112.4 94.7 110.9 103 109.4 111.4 107.9 119.8 106.5 128.1 105.1 136.4 103.8 144.8 102.5 153.2 101.2 161.5 100 169.9 98.8 178.2 97.7 186.6 96.6 194.9 95.5 203.2 94.5 211.6 93.5 219.9 92.6 228.3 91.7 236.7 90.8 245 90 253.3 89.2 261.7 88.5 270 87.8 278.4 87.1 286.8 86.5 295.1 85.9 303.5 85.4 311.8 84.9 320.1 84.4 328.5 84 336.9 83.6 345.2 83.3 353.6 83 361.9 82.7 370.2 82.5 378.6 82.3 386.9 82.2 395.3 82.1 403.6 82 412 82 412 82 navy fill=blue
line 72 82 418 82 thin
text 8 83 "SFD" bold navy size=7.6
text 8 74 "(force)" size=6.4
text 74 108 "wL/2" right size=7
text 161.4 88.4 "+" center bold size=8
poly 78 54 78 20 86.3 22.5 94.7 24.8 103 27.1 111.4 29.2 119.8 31.2 128.1 33.1 136.4 34.9 144.8 36.6 153.2 38.2 161.5 39.7 169.9 41 178.2 42.3 186.6 43.5 194.9 44.7 203.2 45.7 211.6 46.7 219.9 47.5 228.3 48.3 236.7 49.1 245 49.8 253.3 50.4 261.7 50.9 270 51.4 278.4 51.8 286.8 52.2 295.1 52.5 303.5 52.8 311.8 53.1 320.1 53.3 328.5 53.5 336.9 53.6 345.2 53.7 353.6 53.8 361.9 53.9 370.2 53.9 378.6 54 386.9 54 395.3 54 403.6 54 412 54 412 54 navy fill=pink
line 72 54 418 54 thin
text 8 55 "BMD" bold navy size=7.6
text 8 46 "(moment)" size=6.4
text 74 21 "wL²/6" right size=7
text 144.7 42.7 "−" center bold size=8
:::

Measure x from the free end B. The intensity at x is wx/L.

V = wx^{2}/(2L): zero at the free end and **wL/2 at the fixed end**

M = −[wx^{2}/(2L)](x/3) = −wx^{3}/(6L): zero at the free end and **−wL^{2}/6 at the fixed end**

The shear force diagram is a parabola and the bending moment diagram is a cubic curve.

# 2.8 Beams with a Couple

:::fig Couple on a simply supported beam
type: draw
size: 460 200
line 78 150 78 37.6 cons
line 211.6 150 211.6 37.6 cons
line 412 150 412 37.6 cons
arc 211.6 166 11 20 250 red
arrow 220.6 173 223.1 165 red
text 211.6 181 "M" center size=7.2
line 78 166 412 166 navy
line 78 167.4 412 167.4 navy
poly 78 166 72 157 84 157 thin fill=cream
poly 412 166 406 157 418 157 thin fill=cream
circle 409 155 1.8
circle 415 155 1.8
text 87 156 "A" left bold navy size=7.6
text 214.6 156 "C" left bold navy size=7.6
text 421 156 "B" left bold navy size=7.6
dim 78 136 211.6 136 "a"
dim 211.6 136 412 136 "b"
poly 78 114 78 92 412 92 412 114 navy fill=blue
line 72 114 418 114 thin
text 8 115 "SFD" bold navy size=7.6
text 8 106 "(force)" size=6.4
text 416 95 "M/L" left size=7
text 245 100.4 "−" center bold size=8
poly 78 37.6 78 37.6 211.6 20 211.6 64 412 37.6 412 37.6 navy fill=pink
line 72 37.6 418 37.6 thin
text 8 38.6 "BMD" bold navy size=7.6
text 8 29.6 "(moment)" size=6.4
text 207.6 15 "Ma/L" right size=7
text 215.6 65 "Mb/L" left size=7
text 179.9 28.4 "−" center bold size=8
text 253.2 45.6 "+" center bold size=8
:::

A clockwise couple M acts at C, at the distance a from A and b from B.

Moments about A: R_{B}L = M, so **R_{B} = M/L upwards** and **R_{A} = M/L downwards**

The shear force is −M/L over the whole span. The bending moment is −Ma/L just left of C and +Mb/L just right of C. So the diagram has a sudden step of M at the couple.

:::note Example 5 (couple on a simple beam)
A clockwise couple of 24 kN·m acts on a simply supported beam of 6 m span at 2 m from the left support. Find the reactions and the bending moments.
R = 24/6 = **4 kN**, down at A and up at B. The shear force is −4 kN.
Just left of the couple: −4 × 2 = **−8 kN·m**. Just right of it: −8 + 24 = **+16 kN·m**. At B: 16 − 4 × 4 = 0.
:::

### Example 6: Beam with UDL, Point Load and Couple

**Question.** A simply supported beam AB of span 8 m carries a UDL of 10 kN/m over the first 4 m from A, a point load of 20 kN at C, 4 m from A, and a clockwise couple of 40 kN·m at D, 6 m from A. Draw the shear force and bending moment diagrams.

**Solution.**

:::fig Loading, shear force and bending moment diagrams of the beam
type: draw
size: 460 236
line 78 176 78 20 cons
line 245 176 245 20 cons
line 328.5 176 328.5 20 cons
line 412 176 412 20 cons
poly 78 194 245 194 245 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 93.2 205 93.2 194 thin
arrow 108.4 205 108.4 194 thin
arrow 123.5 205 123.5 194 thin
arrow 138.7 205 138.7 194 thin
arrow 153.9 205 153.9 194 thin
arrow 169.1 205 169.1 194 thin
arrow 184.3 205 184.3 194 thin
arrow 199.5 205 199.5 194 thin
arrow 214.6 205 214.6 194 thin
arrow 229.8 205 229.8 194 thin
arrow 245 205 245 194 thin
text 161.5 209 "10 kN/m" center size=7.2
arrow 245 222 245 194 red
text 245 225 "20 kN" center size=7.2
arc 328.5 192 11 20 250 red
arrow 337.5 199 340 191 red
text 328.5 207 "40 kN·m" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 78 192 72 183 84 183 thin fill=cream
poly 412 192 406 183 418 183 thin fill=cream
circle 409 181 1.8
circle 415 181 1.8
text 87 182 "A" left bold navy size=7.6
text 248 182 "C" left bold navy size=7.6
text 331.5 182 "D" left bold navy size=7.6
text 421 182 "B" left bold navy size=7.6
dim 78 162 245 162 "4 m"
dim 245 162 328.5 162 "2 m"
dim 328.5 162 412 162 "2 m"
poly 78 114.3 78 140 245 110.7 245 96 412 96 412 114.3 navy fill=blue
line 72 114.3 418 114.3 thin
text 8 115.3 "SFD" bold navy size=7.6
text 8 106.3 "(kN)" size=6.4
text 74 135 "35" right size=7
text 242 102.7 "5" right size=7
text 416 96 "25" left size=7
text 221.1 118.3 "3.5 m" right size=7
text 124 120.2 "+" center bold size=8
text 298.5 102.6 "−" center bold size=8
poly 78 20 78 20 82.2 22.7 86.3 25.3 90.5 27.9 94.7 30.3 98.9 32.7 103 35 107.2 37.3 111.4 39.4 115.6 41.5 119.8 43.5 123.9 45.4 128.1 47.3 132.3 49 136.4 50.7 140.6 52.3 144.8 53.9 149 55.3 153.2 56.7 157.3 58 161.5 59.2 165.7 60.3 169.9 61.4 174 62.4 178.2 63.3 182.4 64.1 186.6 64.8 190.7 65.5 194.9 66.1 199.1 66.6 203.2 67 207.4 67.4 211.6 67.6 215.8 67.8 219.9 68 224.1 68 228.3 68 232.5 67.8 236.7 67.6 240.8 67.4 245 67 328.5 27.8 328.5 59.2 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(kN·m)" size=6.4
text 221.1 71 "61.25" right size=7
text 249 69 "60" left size=7
text 324.5 21.8 "10" right size=7
text 332.5 60.2 "50" left size=7
text 187.5 39.9 "+" center bold size=8
line 224.1 20 224.1 114.3 hidden
:::

**Reactions**

Moments about A:

R_{B} × 8 = 10 × 4 × 2 + 20 × 4 + 40 = 80 + 80 + 40 = 200

**R_{B} = 25 kN** and R_{A} = 40 + 20 − 25 = **35 kN**

**Shear force**

- At A: +35 kN
- Just left of C: 35 − 40 = **−5 kN**
- Just right of C: −5 − 20 = **−25 kN**, constant up to B

The couple does not change the shear force. V = 0 where 35 − 10x = 0, so x = 3.5 m.

**Bending moment**

- At A: 0
- At x = 3.5 m (V = 0): 35 × 3.5 − 5 × 3.5^{2} = 122.5 − 61.25 = **61.25 kN·m** (the maximum)
- At C: 35 × 4 − 40 × 2 = **60 kN·m**
- Just left of D: 35 × 6 − 40 × 4 − 20 × 2 = 210 − 160 − 40 = **10 kN·m**
- Just right of D: 10 + 40 = **50 kN·m** (a clockwise couple raises the diagram suddenly)
- At B: 50 − 25 × 2 = 0, which checks the working

The diagram is a parabola from A to C and straight lines from C to D and from D to B, with a sudden vertical step of 40 kN·m at D.

# 2.9 Standard Cases

| Beam and load | Maximum shear force | Maximum bending moment |
|---|---|---|
| Cantilever, W at the free end | W | WL at the fixed end |
| Cantilever, UDL w | wL | wL²/2 at the fixed end |
| Cantilever, UVL (w at the fixed end) | wL/2 | wL²/6 at the fixed end |
| Simply supported, W at mid-span | W/2 | WL/4 at mid-span |
| Simply supported, W at a from A | the greater of Wa/L and Wb/L | Wab/L under the load |
| Simply supported, UDL w | wL/2 | wL²/8 at mid-span |
| Simply supported, UVL (0 to w) | wL/3 | wL²/(9√3) at 0.577L |

:::note Common mistakes in this module
Taking the moment of a UDL without its arm. The total load wl acts at the middle of the loaded length.
Placing the resultant of a triangular load at the middle. It acts at one third of the length from the larger end.
Drawing the bending moment as a straight line under a UDL. It is a parabola.
Forgetting the step of the bending moment at a couple.
Looking for the maximum moment only under the loads. Check the point of zero shear force too.
Writing the maximum hogging moment of an overhanging beam without its negative sign.
:::

# 2.10 Practice (with answers)

:::panel
1. **A cantilever 3 m long carries 12 kN at the free end. Find the maximum moment.** 12 × 3 = 36 kN·m, hogging.
2. **A simply supported beam of 5 m span carries 20 kN at mid-span. Find the maximum moment.** 20 × 5/4 = 25 kN·m.
3. **A simply supported beam of 6 m span carries 15 kN/m. Find the maximum shear force and moment.** 45 kN and 67.5 kN·m.
4. **A load of 30 kN acts 2 m from A on a 5 m span. Find the moment under it.** 30 × 2 × 3/5 = 36 kN·m.
5. **Where is the bending moment greatest?** Where the shear force is zero or changes its sign.
6. **A cantilever 2 m long carries a UVL from 0 at the free end to 6 kN/m. Find the maximum moment.** 6 × 4/6 = 4 kN·m.
7. **What is a point of contraflexure?** The point where the bending moment is zero and changes its sign.
:::

# Quick Revision

:::panel
- SF = sum of the vertical forces on one side. BM = sum of their moments. Sagging is positive.
- dV/dx = −w and dM/dx = V. The moment is a maximum or a minimum where V = 0.
- No load: V constant, M straight. UDL: V straight, M parabola. UVL: V parabola, M cubic.
- Cantilever: WL, wL^{2}/2, wL^{2}/6, all at the fixed end.
- Simply supported: WL/4, Wab/L, wL^{2}/8. UVL: 0.0642wL^{2} at 0.577L.
- A point load gives a step in the SFD. A couple gives a step in the BMD.
- Overhanging beam: negative moment at the support, point of contraflexure where M = 0.
:::

# 2.11 Important Exam Questions

:::panel
1. Explain the types of beams, supports and loads with sketches.
2. Define shear force and bending moment. State the sign convention.
3. Derive the relations dV/dx = −w and dM/dx = V.
4. Draw the SFD and BMD of a cantilever with point loads and a UDL.
5. Draw the SFD and BMD of a simply supported beam with a UDL over the whole span.
6. Draw the SFD and BMD of a simply supported beam with a point load and a UDL on a part of the span.
7. Draw the SFD and BMD of an overhanging beam and find the point of contraflexure.
8. Draw the SFD and BMD of a simply supported beam and of a cantilever with a uniformly varying load.
9. Draw the SFD and BMD of a simply supported beam with a UDL, a point load and a couple.
:::
