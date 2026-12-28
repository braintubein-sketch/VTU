---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 1
title: Basic Concepts
syllabus: Active and passive elements, concept of ideal and practical sources, star-delta transformation. Analysis of networks by (i) network reduction method, (ii) mesh and node voltage methods for AC and DC circuits with independent and dependent sources. Concept of super-mesh and super-node analysis. Duality.
---

# 1.1 Circuit Elements

An **electric network** is a connection of electrical elements. A network with at least one **closed path** is an **electric circuit**.

- **Node:** a point where two or more elements meet. A **principal node (junction)** joins three or more.
- **Branch:** the part of a network between two nodes.
- **Loop:** any closed path. A **mesh** is a loop that has no other loop inside it.

| Active elements | Passive elements |
|---|---|
| **Deliver** energy to the circuit | **Absorb** or store energy |
| Can supply average power for an unlimited time | Cannot supply average power for an unlimited time |
| Voltage sources, current sources, generators, transistors | Resistor, inductor, capacitor |

**Passive elements**

| Element | Voltage | Current | Energy | In an AC circuit |
|---|---|---|---|---|
| **Resistor** R (Ω) | v = Ri | i = v/R | Changed into heat, p = i^{2}R | Z = R |
| **Inductor** L (H) | v = L di/dt | i = (1/L)∫v dt | Stored in the magnetic field, ½Li^{2} | Z = jωL |
| **Capacitor** C (F) | v = (1/C)∫i dt | i = C dv/dt | Stored in the electric field, ½Cv^{2} | Z = 1/jωC = −j/ωC |

**Other classifications**

| Pair | First | Second |
|---|---|---|
| **Linear / non-linear** | v–i relation is a straight line through the origin (R, L, C) | Not a straight line (diode, lamp) |
| **Bilateral / unilateral** | Same behaviour for both current directions (R, L, C) | Different behaviour (diode, transistor) |
| **Lumped / distributed** | Can be separated as single elements | Spread over the length (transmission line) |

**Basic laws**

:::panel
Ohm's law: V = IR (DC), V = IZ (AC with phasors)
Kirchhoff's current law (KCL): the sum of the currents entering a node is equal to the sum of the currents leaving it.
Kirchhoff's voltage law (KVL): the algebraic sum of the voltages around any closed path is zero.
:::

# 1.2 Sources

## 1.2.1 Ideal and practical sources

| Source | Ideal | Practical |
|---|---|---|
| **Voltage source** | The voltage is the same for every load current; internal resistance **zero** | Has a small internal resistance R_{s} **in series**: V_{L} = V_{s} − I_{L}R_{s}. The voltage falls when the current rises |
| **Current source** | The current is the same for every load voltage; internal resistance **infinite** | Has a large internal resistance R_{s} **in parallel**: I_{L} = I_{s} − V_{L}/R_{s} |

:::fig Practical voltage source and practical current source with a load
type: draw
size: 460 86.4
pline 60 67 60 46 navy
pline 60 28 60 7 navy
circle 60 37 9 fill=white
text 60 38.8 "+" center bold size=8
text 60 29.8 "−" center bold size=8
text 45 34.4 "V_{s}" right size=7.2
pline 60.0 67 82.0 67 84.2 70.6 88.5 63.4 92.8 70.6 97.2 63.4 101.5 70.6 105.8 63.4 108.0 67 130.0 67 navy
text 95 74.4 "R_{s}" center size=7.2
pline 130.0 67 130.0 50 133.6 47.8 126.4 43.5 133.6 39.2 126.4 34.8 133.6 30.5 126.4 26.2 130.0 24 130.0 7 navy
text 120 34.4 "R_{L}" right size=7.2
pline 60 7 130 7 navy
arrow 130 64.8 130 55.8 red
text 137 57.2 "I_{L}" left bold size=7.2
pline 290 7 290 28 navy
pline 290 46 290 67 navy
circle 290 37 9 fill=white
arrow 290 31 290 43.6 navy
text 275 34.4 "I_{s}" right size=7.2
pline 340.0 67 340.0 50 343.6 47.8 336.4 43.5 343.6 39.2 336.4 34.8 343.6 30.5 336.4 26.2 340.0 24 340.0 7 navy
text 330 34.4 "R_{s}" right size=7.2
pline 400.0 67 400.0 50 403.6 47.8 396.4 43.5 403.6 39.2 396.4 34.8 403.6 30.5 396.4 26.2 400.0 24 400.0 7 navy
text 390 34.4 "R_{L}" right size=7.2
pline 290 67 340 67 400 67 navy
pline 290 7 340 7 400 7 navy
dot 340 67
dot 340 7
arrow 365 67 374 67 red
text 370 71.4 "I_{L}" center bold size=7.2
:::

:::fig Terminal characteristics: ideal (dashed) and practical (solid)
type: draw
size: 460 94
arrow 70 17 198 17 navy
arrow 70 17 70 87 navy
pline 70.0 68.7 179.1 68.7 hidden
pline 70.0 68.7 179.1 54.2 red thick
text 130 71.1 "ideal" center size=7
text 148.5 43.7 "practical" center size=7
text 196 7 "Load current I_{L}" right size=7.4
text 75 82 "Voltage V_{L}" left size=7.4
arrow 280 17 408 17 navy
arrow 280 17 280 87 navy
pline 280.0 68.7 389.1 68.7 hidden
pline 280.0 68.7 389.1 54.2 red thick
text 340 71.1 "ideal" center size=7
text 358.5 43.7 "practical" center size=7
text 406 7 "Load voltage V_{L}" right size=7.4
text 285 82 "Current I_{L}" left size=7.4
:::

## 1.2.2 Independent and dependent sources

The value of an **independent source** does not depend on any other voltage or current of the circuit. It is drawn as a circle. The value of a **dependent (controlled) source** is set by a voltage or current in another part of the circuit. It is drawn as a **diamond**.

| Dependent source | Value | Unit of the constant |
|---|---|---|
| Voltage-controlled voltage source (VCVS) | μV_{x} | No unit |
| Current-controlled voltage source (CCVS) | rI_{x} | Ω |
| Voltage-controlled current source (VCCS) | gV_{x} | S |
| Current-controlled current source (CCCS) | βI_{x} | No unit |

Dependent sources describe electronic devices such as transistors and amplifiers.

## 1.2.3 Source transformation

A practical voltage source V_{s} with **series** resistance R_{s} and a practical current source I_{s} with **parallel** resistance R_{s} are **equivalent** when they give the same voltage and current to every load.

:::panel
I_{s} = V_{s}/R_{s} or V_{s} = I_{s}R_{s}, with the same R_{s}. The arrow of the current source points to the + terminal of the voltage source.
:::

**Proof.** Voltage source with load R_{L}: I_{L} = V_{s}/(R_{s} + R_{L}). Current source: I_{L} = I_{s}R_{s}/(R_{s} + R_{L}). They are equal when V_{s} = I_{s}R_{s}. An **ideal** source cannot be transformed.

**Source shifting.** An ideal voltage source without series resistance can be pushed through a node: it is put in series with every other branch of that node. An ideal current source can be replaced by equal sources in parallel with the branches of a loop.

:::note Example 1 (source transformation)
Find the current in the 10 Ω resistor of Figure 1.3 with source transformations.
24 V in series with 6 Ω becomes 24/6 = 4 A in parallel with 6 Ω. 6 Ω ∥ 3 Ω = 2 Ω.
4 A in parallel with 2 Ω becomes 4 × 2 = 8 V in series with 2 Ω. Total series resistance: 2 + 4 + 10 = 16 Ω.
I = 8/16 = **0.5 A**.
:::

:::fig Circuit of Example 1 and its last step
type: draw
size: 460 84.4
pline 40 65 40 45 navy
pline 40 27 40 7 navy
circle 40 36 9 fill=white
text 40 37.8 "+" center bold size=8
text 40 28.8 "−" center bold size=8
text 25 33.4 "24 V" right size=7.2
pline 40.0 65 53.0 65 55.2 68.6 59.5 61.4 63.8 68.6 68.2 61.4 72.5 68.6 76.8 61.4 79.0 65 92.0 65 navy
text 66 72.4 "6 Ω" center size=7.2
pline 92.0 65 92.0 49 95.6 46.8 88.4 42.5 95.6 38.2 88.4 33.8 95.6 29.5 88.4 25.2 92.0 23 92.0 7 navy
text 83 33.4 "3 Ω" right size=7.2
pline 92.0 65 105.0 65 107.2 68.6 111.5 61.4 115.8 68.6 120.2 61.4 124.5 68.6 128.8 61.4 131.0 65 144.0 65 navy
text 118 72.4 "4 Ω" center size=7.2
pline 144.0 65 144.0 49 147.6 46.8 140.4 42.5 147.6 38.2 140.4 33.8 147.6 29.5 140.4 25.2 144.0 23 144.0 7 navy
text 135 33.4 "10 Ω" right size=7.2
pline 40 7 92 7 144 7 navy
dot 92 65
dot 92 7
arrow 228 36 262 36 navy
pline 310 65 310 45 navy
pline 310 27 310 7 navy
circle 310 36 9 fill=white
text 310 37.8 "+" center bold size=8
text 310 28.8 "−" center bold size=8
text 295 33.4 "8 V" right size=7.2
pline 310.0 65 323.0 65 325.2 68.6 329.5 61.4 333.8 68.6 338.2 61.4 342.5 68.6 346.8 61.4 349.0 65 362.0 65 navy
text 336 72.4 "2 + 4 Ω" center size=7.2
pline 362.0 65 362.0 49 365.6 46.8 358.4 42.5 365.6 38.2 358.4 33.8 365.6 29.5 358.4 25.2 362.0 23 362.0 7 navy
text 353 33.4 "10 Ω" right size=7.2
pline 310 7 362 7 navy
:::

# 1.3 Network Reduction

**Series and parallel connection**

| Connection | Resistance / impedance | Rule |
|---|---|---|
| Series | R = R_{1} + R_{2} + ..., Z = Z_{1} + Z_{2} | Same current. Voltage divider: V_{1} = V R_{1}/(R_{1} + R_{2}) |
| Parallel | 1/R = 1/R_{1} + 1/R_{2} + ..., for two: R_{1}R_{2}/(R_{1} + R_{2}) | Same voltage. Current divider: I_{1} = I R_{2}/(R_{1} + R_{2}) |

In the **network reduction method** series and parallel parts are combined step by step until one resistance remains. Then the currents are found on the way back.

:::note Example 2 (network reduction)
A 60 V source feeds a 4 Ω resistor in series with two parallel branches: 12 Ω and (2 + 4) Ω. Find all currents.
12 ∥ 6 = 4 Ω. Total: 4 + 4 = 8 Ω. Source current = 60/8 = **7.5 A**.
Current in 12 Ω = 7.5 × 6/18 = **2.5 A**. Current in the branch 2 + 4 Ω = 7.5 × 12/18 = **5 A**.
:::

## 1.3.1 Star-delta transformation

Three resistors that are connected to one common point form a **star (Y)**. Three resistors in a closed triangle form a **delta (Δ)**. A network that has no simple series or parallel parts can often be solved after a star-delta change. Both are equivalent when the resistance between **each pair of terminals** is the same.

:::fig Star and delta connection
type: draw
size: 460 139
pline 100.0 121.6 100.0 104.6 103.6 102.4 96.4 98.1 103.6 93.8 96.4 89.4 103.6 85.1 96.4 80.8 100.0 78.6 100.0 61.6 navy
text 90.0 89 "R_{A}" right size=7.2
pline 100.0 61.6 81.6 52.4 81.3 48.2 74.2 52.7 73.5 44.3 66.5 48.9 65.8 40.5 58.7 45 58.4 40.8 40.0 31.6 navy
pline 100.0 61.6 118.4 52.4 121.9 54.7 122.6 46.3 129.7 50.8 130.3 42.4 137.4 46.9 138.1 38.5 141.6 40.8 160.0 31.6 navy
text 58.0 53 "R_{B}" center size=7.2
text 144.0 53 "R_{C}" center size=7.2
dot 100.0 61.6
circle 100.0 121.6 2 fill=white
text 100.0 127 "A" center bold size=7.6
circle 40.0 31.6 2 fill=white
text 32.0 29 "B" center bold size=7.6
circle 160.0 31.6 2 fill=white
text 168.0 29 "C" center bold size=7.6
pline 330.0 121.6 307.2 87.4 309.0 83.6 300.6 84 304.2 76.4 295.8 76.8 299.4 69.2 291.0 69.6 292.8 65.8 270.0 31.6 navy
pline 330.0 121.6 352.8 87.4 357.0 87.6 353.4 80 361.8 80.4 358.2 72.8 366.6 73.2 363.0 65.6 367.2 65.8 390.0 31.6 navy
pline 270.0 31.6 317.0 31.6 319.2 35.2 323.5 28 327.8 35.2 332.2 28 336.5 35.2 340.8 28 343.0 31.6 390.0 31.6 navy
text 330.0 19 "R_{BC}" center size=7.2
text 286.0 79 "R_{AB}" center size=7.2
text 375.0 79 "R_{CA}" center size=7.2
circle 330.0 121.6 2 fill=white
text 330.0 127 "A" center bold size=7.6
circle 270.0 31.6 2 fill=white
text 262.0 29 "B" center bold size=7.6
circle 390.0 31.6 2 fill=white
text 398.0 29 "C" center bold size=7.6
text 100.0 13 "(a) star" center bold size=7.2
text 330.0 7 "(b) delta" center bold size=7.2
:::

**Delta to star.** Between A and B (C open): star: R_{A} + R_{B}. Delta: R_{AB} in parallel with (R_{BC} + R_{CA}). With S = R_{AB} + R_{BC} + R_{CA}:

R_{A} + R_{B} = R_{AB}(R_{BC} + R_{CA})/S ... (1)

R_{B} + R_{C} = R_{BC}(R_{CA} + R_{AB})/S ... (2)

R_{C} + R_{A} = R_{CA}(R_{AB} + R_{BC})/S ... (3)

(1) − (2) + (3) gives 2R_{A} = 2R_{AB}R_{CA}/S. In the same way for the others:

:::panel
R_{A} = R_{AB}R_{CA}/S, R_{B} = R_{AB}R_{BC}/S, R_{C} = R_{BC}R_{CA}/S
Star resistance = product of the two delta resistances at that terminal ÷ sum of the three.
:::

**Star to delta.** Multiply the results in pairs and add: R_{A}R_{B} + R_{B}R_{C} + R_{C}R_{A} = R_{AB}R_{BC}R_{CA}/S. Divide by R_{C}, R_{A} and R_{B}:

:::panel
R_{AB} = R_{A} + R_{B} + R_{A}R_{B}/R_{C}, R_{BC} = R_{B} + R_{C} + R_{B}R_{C}/R_{A}, R_{CA} = R_{C} + R_{A} + R_{C}R_{A}/R_{B}
For equal resistances: R_{Δ} = 3R_{Y}
:::

The same equations hold for **impedances** Z in an AC circuit.

:::note Example 3 (bridge circuit)
Find the current of the 21 V source in the bridge circuit of Figure 1.5.
The delta ABC has 6 Ω (AB), 12 Ω (CA) and 18 Ω (BC). S = 36 Ω.
R_{A} = 6 × 12/36 = 2 Ω, R_{B} = 6 × 18/36 = 3 Ω, R_{C} = 12 × 18/36 = 6 Ω.
Now 3 + 7 = 10 Ω is in parallel with 6 + 4 = 10 Ω: 5 Ω. Total: 2 + 5 = 7 Ω.
I = 21/7 = **3 A**.
:::

:::fig Bridge circuit of Example 3: the delta ABC is replaced by a star
type: draw
size: 460 130
pline 40 109.6 40 72.6 navy
pline 40 54.6 40 17.6 navy
circle 40 63.6 9 fill=white
text 40 65.4 "+" center bold size=8
text 40 56.4 "−" center bold size=8
text 25 61 "21 V" right size=7.2
pline 40 109.6 130 109.6 navy
pline 40 17.6 130 17.6 navy
pline 130.0 109.6 118.5 96.4 119.8 92.4 111.5 93.9 114.1 85.9 105.9 87.3 108.5 79.3 100.2 80.8 101.5 76.8 90.0 63.6 navy
pline 130.0 109.6 141.5 96.4 145.6 97.1 143.0 89.1 151.3 90.6 148.7 82.6 157.0 84.1 154.4 76.1 158.5 76.8 170.0 63.6 navy
pline 90.0 63.6 117.0 63.6 119.2 67.2 123.5 60 127.8 67.2 132.2 60 136.5 67.2 140.8 60 143.0 63.6 170.0 63.6 navy
text 130 70 "18 Ω" center size=7.2
pline 90.0 63.6 101.5 50.4 105.6 51.1 103.0 43.1 111.3 44.6 108.7 36.6 117.0 38.1 114.4 30.1 118.5 30.8 130.0 17.6 navy
pline 170.0 63.6 158.5 50.4 159.8 46.4 151.5 47.9 154.1 39.9 145.9 41.3 148.5 33.3 140.2 34.8 141.5 30.8 130.0 17.6 navy
dot 130 109.6
dot 90 63.6
dot 170 63.6
dot 130 17.6
text 96 89 "6 Ω" center size=7.2
text 166 89 "12 Ω" center size=7.2
text 96 33 "7 Ω" center size=7.2
text 164 33 "4 Ω" center size=7.2
text 130 114 "A" center bold size=7.6
text 82 61 "B" center bold size=7.6
text 178 61 "C" center bold size=7.6
text 130 7 "D" center bold size=7.6
arrow 206 63.6 232 63.6 navy
pline 270 113.6 270 74.6 navy
pline 270 56.6 270 17.6 navy
circle 270 65.6 9 fill=white
text 270 67.4 "+" center bold size=8
text 270 58.4 "−" center bold size=8
text 255 63 "21 V" right size=7.2
pline 270 113.6 360 113.6 navy
pline 270 17.6 360 17.6 navy
pline 360.0 113.6 360.0 107.6 363.6 105.4 356.4 101.1 363.6 96.8 356.4 92.4 363.6 88.1 356.4 83.8 360.0 81.6 360.0 75.6 navy
text 370 92 "2 Ω" left size=7.2
pline 360.0 75.6 351.1 70.3 351.1 66.1 343.7 70 343.7 61.6 336.3 65.6 336.3 57.2 328.9 61.1 328.9 56.9 320.0 51.6 navy
pline 360.0 75.6 368.9 70.3 372.6 72.3 372.6 63.9 380.0 67.8 380.0 59.4 387.4 63.3 387.4 54.9 391.1 56.9 400.0 51.6 navy
pline 320.0 51.6 330.1 43 334.1 44.4 332.7 36.1 340.7 38.7 339.3 30.5 347.3 33.1 345.9 24.8 349.9 26.2 360.0 17.6 navy
pline 400.0 51.6 389.9 43 390.6 38.9 382.6 41.6 384.0 33.3 376.0 35.9 377.4 27.6 369.4 30.3 370.1 26.2 360.0 17.6 navy
dot 360 113.6
dot 360 75.6
dot 320 51.6
dot 400 51.6
dot 360 17.6
text 330 71 "3 Ω" center size=7.2
text 391 71 "6 Ω" center size=7.2
text 328 25 "7 Ω" center size=7.2
text 391 25 "4 Ω" center size=7.2
text 360 118 "A" center bold size=7.6
text 312 49 "B" center bold size=7.6
text 408 49 "C" center bold size=7.6
:::

:::note Example 4 (star to delta)
Change a star of 2 Ω, 3 Ω and 6 Ω (at A, B, C) into a delta.
R_{A}R_{B} + R_{B}R_{C} + R_{C}R_{A} = 6 + 18 + 12 = 36.
R_{AB} = 36/6 = **6 Ω**, R_{BC} = 36/2 = **18 Ω**, R_{CA} = 36/3 = **12 Ω**. This is the delta of the last example. ✓
:::

:::note Example 5 (delta of impedances)
Three equal impedances of (9 + j12) Ω are connected in delta. Find the equivalent star.
Z_{Y} = Z_{Δ}/3 = **(3 + j4) Ω = 5∠53.13° Ω**.
:::

# 1.4 Mesh Analysis

**Mesh analysis** uses **KVL**. The unknowns are the mesh currents. It can be used for **planar** networks (that can be drawn without crossing wires).

**Steps**

1. Change practical current sources into voltage sources.
2. Give each mesh a **clockwise** current I_{1}, I_{2}, ...
3. Write KVL for each mesh. An element that belongs to two meshes carries the **difference** of the two currents.
4. Solve the equations (elimination or Cramer's rule).
5. Find the branch currents and voltages.

**By inspection** for three meshes:

:::panel
R_{11}I_{1} − R_{12}I_{2} − R_{13}I_{3} = V_{1}
−R_{21}I_{1} + R_{22}I_{2} − R_{23}I_{3} = V_{2}
−R_{31}I_{1} − R_{32}I_{2} + R_{33}I_{3} = V_{3}
:::

R_{11} = sum of all resistances in mesh 1. R_{12} = R_{21} = resistance common to meshes 1 and 2. V_{1} = sum of the source voltages in mesh 1 that drive the current **clockwise**. Without dependent sources the matrix is symmetrical.

:::note Example 6 (three meshes)
Find the mesh currents of Figure 1.6.
Mesh 1: (2 + 3)I_{1} − 3I_{2} = 24
Mesh 2: −3I_{1} + (3 + 3 + 6)I_{2} − 6I_{3} = 0
Mesh 3: −6I_{2} + (6 + 2)I_{3} = −4
From mesh 1: I_{1} = (24 + 3I_{2})/5. From mesh 3: I_{3} = (6I_{2} − 4)/8. In mesh 2: −14.4 − 1.8I_{2} + 12I_{2} − 4.5I_{2} + 3 = 0, so 5.7I_{2} = 11.4.
**I_{2} = 2 A, I_{1} = 6 A, I_{3} = 1 A**. Current in the 3 Ω shunt = 6 − 2 = 4 A, in the 6 Ω shunt = 2 − 1 = 1 A.
:::

:::fig Circuit of Example 6 with three meshes
type: draw
size: 460 90.4
pline 60 71 60 48 navy
pline 60 30 60 7 navy
circle 60 39 9 fill=white
text 60 40.8 "+" center bold size=8
text 60 31.8 "−" center bold size=8
text 45 36.4 "24 V" right size=7.2
pline 60.0 71 102.0 71 104.2 74.6 108.5 67.4 112.8 74.6 117.2 67.4 121.5 74.6 125.8 67.4 128.0 71 170.0 71 navy
text 115 78.4 "2 Ω" center size=7.2
pline 170.0 71 170.0 52 173.6 49.8 166.4 45.5 173.6 41.2 166.4 36.8 173.6 32.5 166.4 28.2 170.0 26 170.0 7 navy
text 161 36.4 "3 Ω" right size=7.2
pline 170.0 71 212.0 71 214.2 74.6 218.5 67.4 222.8 74.6 227.2 67.4 231.5 74.6 235.8 67.4 238.0 71 280.0 71 navy
text 225 78.4 "3 Ω" center size=7.2
pline 280.0 71 280.0 52 283.6 49.8 276.4 45.5 283.6 41.2 276.4 36.8 283.6 32.5 276.4 28.2 280.0 26 280.0 7 navy
text 271 36.4 "6 Ω" right size=7.2
pline 280.0 71 322.0 71 324.2 74.6 328.5 67.4 332.8 74.6 337.2 67.4 341.5 74.6 345.8 67.4 348.0 71 390.0 71 navy
text 335 78.4 "2 Ω" center size=7.2
pline 390 71 390 48 navy
pline 390 30 390 7 navy
circle 390 39 9 fill=white
text 390 40.8 "+" center bold size=8
text 390 31.8 "−" center bold size=8
text 404 36.4 "4 V" left size=7.2
pline 60 7 170 7 280 7 390 7 navy
dot 170 71
dot 170 7
dot 280 71
dot 280 7
pline 97.2 34 96.1 35.6 95.4 37.3 95.2 39.2 95.5 41 96.2 42.7 97.4 44.3 99.0 45.6 100.9 46.7 103.0 47.4 105.2 47.8 107.5 47.7 109.8 47.3 111.9 46.5 113.7 45.4 115.2 44 116.3 42.4 117.0 40.7 117.2 38.8 116.9 37 116.2 35.3 115.0 33.7 red
arrow 115 33.7 113.4 32.4 red
text 106.2 36.4 "I_{1}" center bold size=7.4
pline 207.2 34 206.1 35.6 205.4 37.3 205.2 39.2 205.5 41 206.2 42.7 207.4 44.3 209.0 45.6 210.9 46.7 213.0 47.4 215.2 47.8 217.5 47.7 219.8 47.3 221.9 46.5 223.7 45.4 225.2 44 226.3 42.4 227.0 40.7 227.2 38.8 226.9 37 226.2 35.3 225.0 33.7 red
arrow 225 33.7 223.4 32.4 red
text 216.2 36.4 "I_{2}" center bold size=7.4
pline 317.2 34 316.1 35.6 315.4 37.3 315.2 39.2 315.5 41 316.2 42.7 317.4 44.3 319.0 45.6 320.9 46.7 323.0 47.4 325.2 47.8 327.5 47.7 329.8 47.3 331.9 46.5 333.7 45.4 335.2 44 336.3 42.4 337.0 40.7 337.2 38.8 336.9 37 336.2 35.3 335.0 33.7 red
arrow 335 33.7 333.4 32.4 red
text 326.2 36.4 "I_{3}" center bold size=7.4
:::

**Cramer's rule:** I_{1} = Δ_{1}/Δ, I_{2} = Δ_{2}/Δ, I_{3} = Δ_{3}/Δ. Δ is the determinant of the resistance matrix. For Δ_{k} the column k is replaced by the voltages. In Example 6: Δ = 5(96 − 36) + 3(−24) = 300 − 72 = 228, Δ_{2} = 456, I_{2} = 456/228 = 2 A.

## 1.4.1 Mesh analysis with dependent sources

Write the equations as usual. Then write the **controlling quantity** with the mesh currents and put it into the equations.

:::note Example 7 (dependent voltage source)
Find I_{1} and I_{2} in Figure 1.7.
Controlling current: I_{x} = I_{1} − I_{2}.
Mesh 1: 4I_{1} + 6(I_{1} − I_{2}) = 18, so 10I_{1} − 6I_{2} = 18.
Mesh 2: 6(I_{2} − I_{1}) + 2I_{2} + 2I_{x} = 0. With I_{x}: −4I_{1} + 6I_{2} = 0, so I_{1} = 1.5I_{2}.
15I_{2} − 6I_{2} = 18: **I_{2} = 2 A, I_{1} = 3 A**, I_{x} = 1 A, dependent source 2 V.
:::

:::fig Circuit of Example 7 with a dependent voltage source
type: draw
size: 460 90.4
pline 90 71 90 48 navy
pline 90 30 90 7 navy
circle 90 39 9 fill=white
text 90 40.8 "+" center bold size=8
text 90 31.8 "−" center bold size=8
text 75 36.4 "18 V" right size=7.2
pline 90.0 71 137.0 71 139.2 74.6 143.5 67.4 147.8 74.6 152.2 67.4 156.5 74.6 160.8 67.4 163.0 71 210.0 71 navy
text 150 78.4 "4 Ω" center size=7.2
pline 210.0 71 210.0 52 213.6 49.8 206.4 45.5 213.6 41.2 206.4 36.8 213.6 32.5 206.4 28.2 210.0 26 210.0 7 navy
text 201 36.4 "6 Ω" right size=7.2
pline 210.0 71 257.0 71 259.2 74.6 263.5 67.4 267.8 74.6 272.2 67.4 276.5 74.6 280.8 67.4 283.0 71 330.0 71 navy
text 270 78.4 "2 Ω" center size=7.2
pline 330 71 330 48 navy
pline 330 30 330 7 navy
poly 330 49 339 39 330 29 321 39 fill=white
text 330 40.4 "+" center bold size=7.6
text 330 32.2 "−" center bold size=7.6
text 344 36.4 "2 I_{x}" left size=7.2
pline 90 7 210 7 330 7 navy
dot 210 71
dot 210 7
arrow 210 67 210 58 red
text 217 59.4 "I_{x}" left bold size=7.2
pline 131.4 34 130.3 35.6 129.6 37.3 129.4 39.2 129.7 41 130.4 42.7 131.6 44.3 133.2 45.6 135.1 46.7 137.2 47.4 139.4 47.8 141.7 47.7 144.0 47.3 146.1 46.5 147.9 45.4 149.4 44 150.5 42.4 151.2 40.7 151.4 38.8 151.1 37 150.4 35.3 149.2 33.7 red
arrow 149.2 33.7 147.6 32.4 red
text 140.4 36.4 "I_{1}" center bold size=7.4
pline 261.0 34 259.9 35.6 259.2 37.3 259.0 39.2 259.3 41 260.0 42.7 261.2 44.3 262.8 45.6 264.7 46.7 266.8 47.4 269.0 47.8 271.3 47.7 273.6 47.3 275.7 46.5 277.5 45.4 279.0 44 280.1 42.4 280.8 40.7 281.0 38.8 280.7 37 280.0 35.3 278.8 33.7 red
arrow 278.8 33.7 277.2 32.4 red
text 270 36.4 "I_{2}" center bold size=7.4
:::

## 1.4.2 Mesh analysis of AC circuits

R is replaced by the impedance Z, and voltages and currents are **phasors** (complex numbers). The method is the same.

:::note Example 8 (AC mesh analysis)
Find I_{1} and I_{2} in Figure 1.8.
Mesh 1: (10 + j10)I_{1} − j10 I_{2} = 100∠0°
Mesh 2: −j10 I_{1} + (10 + j10 − j10)I_{2} = 0, so I_{2} = jI_{1}.
In mesh 1: (10 + j10)I_{1} + 10I_{1} = 100, I_{1} = 100/(20 + j10) = 4 − j2 = **4.47∠−26.57° A**.
I_{2} = j(4 − j2) = 2 + j4 = **4.47∠63.43° A**.
:::

:::fig AC circuit of Example 8
type: draw
size: 460 94.4
pline 90 71 90 48 navy
pline 90 30 90 7 navy
circle 90 39 9 fill=white
pline 85.0 39 85.6 40.1 86.2 41.1 86.9 41.8 87.5 42 88.1 41.8 88.8 41.1 89.4 40.1 90.0 39 90.6 37.9 91.2 36.9 91.9 36.2 92.5 36 93.1 36.2 93.8 36.9 94.4 37.9 95.0 39 navy
text 96.4 49 "+" center bold size=7.6
text 75 36.4 "100∠0° V" right size=7.2
pline 90.0 71 137.0 71 139.2 74.6 143.5 67.4 147.8 74.6 152.2 67.4 156.5 74.6 160.8 67.4 163.0 71 210.0 71 navy
text 150 78.4 "10 Ω" center size=7.2
pline 210 71 210 53 210 53 212.2 52.5 213.8 51.2 214.4 49.5 213.8 47.8 212.2 46.5 210 46 210 46 212.2 45.5 213.8 44.2 214.4 42.5 213.8 40.8 212.2 39.5 210 39 210 39 212.2 38.5 213.8 37.2 214.4 35.5 213.8 33.8 212.2 32.5 210 32 210 32 212.2 31.5 213.8 30.2 214.4 28.5 213.8 26.8 212.2 25.5 210 25 210 7 navy
text 200 36.4 "j10 Ω" right size=7.2
pline 210 71 268 71 navy
pline 272 71 330 71 navy
pline 268 63 268 79 thick
pline 272 63 272 79 thick
text 270 82.4 "−j10 Ω" center size=7.2
pline 330.0 71 330.0 52 333.6 49.8 326.4 45.5 333.6 41.2 326.4 36.8 333.6 32.5 326.4 28.2 330.0 26 330.0 7 navy
text 339 36.4 "10 Ω" left size=7.2
pline 90 7 210 7 330 7 navy
dot 210 71
dot 210 7
pline 131.4 34 130.3 35.6 129.6 37.3 129.4 39.2 129.7 41 130.4 42.7 131.6 44.3 133.2 45.6 135.1 46.7 137.2 47.4 139.4 47.8 141.7 47.7 144.0 47.3 146.1 46.5 147.9 45.4 149.4 44 150.5 42.4 151.2 40.7 151.4 38.8 151.1 37 150.4 35.3 149.2 33.7 red
arrow 149.2 33.7 147.6 32.4 red
text 140.4 36.4 "I_{1}" center bold size=7.4
pline 261.0 34 259.9 35.6 259.2 37.3 259.0 39.2 259.3 41 260.0 42.7 261.2 44.3 262.8 45.6 264.7 46.7 266.8 47.4 269.0 47.8 271.3 47.7 273.6 47.3 275.7 46.5 277.5 45.4 279.0 44 280.1 42.4 280.8 40.7 281.0 38.8 280.7 37 280.0 35.3 278.8 33.7 red
arrow 278.8 33.7 277.2 32.4 red
text 270 36.4 "I_{2}" center bold size=7.4
:::

## 1.4.3 Super-mesh

When a **current source is common to two meshes**, its voltage is not known. The two meshes are joined to one **super-mesh**: KVL is written around the outside of both meshes. The second equation comes from the current source.

:::note Example 9 (super-mesh)
Find the mesh currents of Figure 1.9.
Current source: I_{1} − I_{2} = 4 A.
Super-mesh (outer path): 2I_{1} + 4I_{2} = 20.
2(I_{2} + 4) + 4I_{2} = 20: 6I_{2} = 12. **I_{2} = 2 A, I_{1} = 6 A**.
Voltage across the current source: 20 − 2 × 6 = 8 V = 4 × 2 ✓
:::

:::fig Circuit of Example 9: the 4 A source is common to both meshes (super-mesh = outer path)
type: draw
size: 460 114.4
pline 90 81 90 58 navy
pline 90 40 90 17 navy
circle 90 49 9 fill=white
text 90 50.8 "+" center bold size=8
text 90 41.8 "−" center bold size=8
text 75 46.4 "20 V" right size=7.2
pline 90.0 81 137.0 81 139.2 84.6 143.5 77.4 147.8 84.6 152.2 77.4 156.5 84.6 160.8 77.4 163.0 81 210.0 81 navy
text 150 88.4 "2 Ω" center size=7.2
pline 210 81 210 58 navy
pline 210 40 210 17 navy
circle 210 49 9 fill=white
arrow 210 55 210 42.4 navy
text 224 46.4 "4 A" left size=7.2
pline 210 81 330 81 navy
pline 330.0 81 330.0 62 333.6 59.8 326.4 55.5 333.6 51.2 326.4 46.8 333.6 42.5 326.4 38.2 330.0 36 330.0 17 navy
text 339 46.4 "4 Ω" left size=7.2
pline 90 17 210 17 330 17 navy
dot 210 81
dot 210 17
pline 135.0 44 133.9 45.6 133.2 47.3 133.0 49.2 133.3 51 134.0 52.7 135.2 54.3 136.8 55.6 138.7 56.7 140.8 57.4 143.0 57.8 145.3 57.7 147.6 57.3 149.7 56.5 151.5 55.4 153.0 54 154.1 52.4 154.8 50.7 155.0 48.8 154.7 47 154.0 45.3 152.8 43.7 red
arrow 152.8 43.7 151.2 42.4 red
text 144 46.4 "I_{1}" center bold size=7.4
pline 273.0 44 271.9 45.6 271.2 47.3 271.0 49.2 271.3 51 272.0 52.7 273.2 54.3 274.8 55.6 276.7 56.7 278.8 57.4 281.0 57.8 283.3 57.7 285.6 57.3 287.7 56.5 289.5 55.4 291.0 54 292.1 52.4 292.8 50.7 293.0 48.8 292.7 47 292.0 45.3 290.8 43.7 red
arrow 290.8 43.7 289.2 42.4 red
text 282 46.4 "I_{2}" center bold size=7.4
pline 46 7 46 99 364 99 364 7 46 7 hidden
text 215 102.4 "path of the super-mesh" center italic size=6.8
:::

If the current source is only in **one** mesh (at the outside), the mesh current is known at once and no KVL equation is necessary for that mesh.

# 1.5 Node Voltage Analysis

**Node analysis** uses **KCL**. The unknowns are the voltages of the nodes with respect to a **reference node** (ground, 0 V). A network with N principal nodes needs **N − 1** equations.

**Steps**

1. Choose the reference node (usually the node with the most branches).
2. Give the other nodes the voltages V_{1}, V_{2}, ...
3. Write KCL for each node: the sum of the currents that **leave** the node through the branches = the currents from the sources that **enter** it.
4. Solve the equations.

**By inspection** (G = 1/R):

:::panel
G_{11}V_{1} − G_{12}V_{2} = I_{1}
−G_{21}V_{1} + G_{22}V_{2} = I_{2}
:::

G_{11} = sum of the conductances connected to node 1. G_{12} = conductance between nodes 1 and 2. I_{1} = sum of the source currents entering node 1.

:::note Example 10 (two nodes)
Find V_{1} and V_{2} in Figure 1.10.
Node 1: V_{1}/4 + (V_{1} − V_{2})/2 = 5, so 3V_{1} − 2V_{2} = 20.
Node 2: (V_{2} − V_{1})/2 + V_{2}/8 + (V_{2} − 5)/3 = 0. Multiply by 24: −12V_{1} + 23V_{2} = 40.
From node 1: 12V_{1} = 80 + 8V_{2}. So 15V_{2} = 120: **V_{2} = 8 V, V_{1} = 12 V**.
:::

:::fig Circuit of Example 10
type: draw
size: 460 102.4
pline 70 19 70 42 navy
pline 70 60 70 83 navy
circle 70 51 9 fill=white
arrow 70 45 70 57.6 navy
text 56 48.4 "5 A" right size=7.2
pline 70 83 140 83 navy
pline 140.0 83 140.0 64 143.6 61.8 136.4 57.5 143.6 53.2 136.4 48.8 143.6 44.5 136.4 40.2 140.0 38 140.0 19 navy
text 131 48.4 "4 Ω" right size=7.2
pline 140.0 83 182.0 83 184.2 86.6 188.5 79.4 192.8 86.6 197.2 79.4 201.5 86.6 205.8 79.4 208.0 83 250.0 83 navy
text 195 90.4 "2 Ω" center size=7.2
pline 250.0 83 250.0 64 253.6 61.8 246.4 57.5 253.6 53.2 246.4 48.8 253.6 44.5 246.4 40.2 250.0 38 250.0 19 navy
text 241 48.4 "8 Ω" right size=7.2
pline 250.0 83 312.0 83 314.2 86.6 318.5 79.4 322.8 86.6 327.2 79.4 331.5 86.6 335.8 79.4 338.0 83 400.0 83 navy
text 325 90.4 "3 Ω" center size=7.2
pline 400 83 400 60 navy
pline 400 42 400 19 navy
circle 400 51 9 fill=white
text 400 52.8 "+" center bold size=8
text 400 43.8 "−" center bold size=8
text 414 48.4 "5 V" left size=7.2
pline 70 19 140 19 250 19 400 19 navy
dot 140 19
dot 250 19
dot 140 83
text 140 87.4 "V_{1}" center bold size=7.4
dot 250 83
text 250 87.4 "V_{2}" center bold size=7.4
line 243 13 257 13 navy
line 245.5 10 254.5 10 navy
line 248 7 252 7 navy
line 250 19 250 13 navy
:::

## 1.5.1 Node analysis with dependent sources

:::note Example 11 (dependent current source)
Find V_{1} and V_{2} in Figure 1.11.
Controlling current: I_{x} = V_{1}/2.
Node 1: V_{1}/2 + (V_{1} − V_{2})/2 = 6, so 2V_{1} − V_{2} = 12.
Node 2: (V_{2} − V_{1})/2 + V_{2}/1 = 0.5I_{x} = 0.25V_{1}, so 1.5V_{2} = 0.75V_{1}, V_{1} = 2V_{2}.
4V_{2} − V_{2} = 12: **V_{2} = 4 V, V_{1} = 8 V**, I_{x} = 4 A.
:::

:::fig Circuit of Example 11 with a dependent current source
type: draw
size: 460 102.4
pline 70 19 70 42 navy
pline 70 60 70 83 navy
circle 70 51 9 fill=white
arrow 70 45 70 57.6 navy
text 56 48.4 "6 A" right size=7.2
pline 70 83 150 83 navy
pline 150.0 83 150.0 64 153.6 61.8 146.4 57.5 153.6 53.2 146.4 48.8 153.6 44.5 146.4 40.2 150.0 38 150.0 19 navy
text 141 48.4 "2 Ω" right size=7.2
pline 150.0 83 197.0 83 199.2 86.6 203.5 79.4 207.8 86.6 212.2 79.4 216.5 86.6 220.8 79.4 223.0 83 270.0 83 navy
text 210 90.4 "2 Ω" center size=7.2
pline 270.0 83 270.0 64 273.6 61.8 266.4 57.5 273.6 53.2 266.4 48.8 273.6 44.5 266.4 40.2 270.0 38 270.0 19 navy
text 261 48.4 "1 Ω" right size=7.2
pline 360 19 360 42 navy
pline 360 60 360 83 navy
poly 360 41 351 51 360 61 369 51 fill=white
arrow 360 45 360 57.6 navy
text 374 48.4 "0.5 I_{x}" left size=7.2
pline 270 83 360 83 navy
pline 70 19 150 19 270 19 360 19 navy
dot 150 19
dot 270 19
dot 150 83
text 150 87.4 "V_{1}" center bold size=7.4
dot 270 83
text 270 87.4 "V_{2}" center bold size=7.4
arrow 150 79 150 70 red
text 157 71.4 "I_{x}" left bold size=7.2
line 263 13 277 13 navy
line 265.5 10 274.5 10 navy
line 268 7 272 7 navy
line 270 19 270 13 navy
:::

## 1.5.2 Super-node

When an **ideal voltage source is connected between two nodes** (without the reference node), its current is not known. The two nodes are joined to one **super-node**: KCL is written for both together. The second equation comes from the voltage source.

:::note Example 12 (super-node)
Find V_{1} and V_{2} in Figure 1.12.
Voltage source: V_{1} − V_{2} = 6 V.
Super-node: V_{1}/2 + V_{2}/4 = 6, so 2V_{1} + V_{2} = 24.
2(V_{2} + 6) + V_{2} = 24: **V_{2} = 4 V, V_{1} = 10 V**. The current through the 6 V source is V_{2}/4 = 1 A.
:::

:::fig Circuit of Example 12: nodes 1 and 2 form a super-node
type: draw
size: 460 115
pline 80 19 80 42 navy
pline 80 60 80 83 navy
circle 80 51 9 fill=white
arrow 80 45 80 57.6 navy
text 66 48.4 "6 A" right size=7.2
pline 80 83 160 83 navy
pline 160.0 83 160.0 64 163.6 61.8 156.4 57.5 163.6 53.2 156.4 48.8 163.6 44.5 156.4 40.2 160.0 38 160.0 19 navy
text 151 48.4 "2 Ω" right size=7.2
pline 160 83 211 83 navy
pline 229 83 280 83 navy
circle 220 83 9 fill=white
text 215.6 80.4 "+" center bold size=8
text 224.6 80.4 "−" center bold size=8
text 220 95.4 "6 V" center size=7.2
pline 280.0 83 280.0 64 283.6 61.8 276.4 57.5 283.6 53.2 276.4 48.8 283.6 44.5 276.4 40.2 280.0 38 280.0 19 navy
text 289 48.4 "4 Ω" left size=7.2
pline 80 19 160 19 280 19 navy
dot 160 19
dot 160 83
text 160 88.4 "V_{1}" center bold size=7.4
dot 280 83
text 280 88.4 "V_{2}" center bold size=7.4
line 153 13 167 13 navy
line 155.5 10 164.5 10 navy
line 158 7 162 7 navy
line 160 19 160 13 navy
pline 146 71 146 109 294 109 294 71 146 71 hidden
:::

If the voltage source is connected to the reference node, the voltage of its node is known at once.

## 1.5.3 Node analysis of AC circuits

:::note Example 13 (AC node analysis)
Find the node voltage V and the current in the inductor of Figure 1.13.
(V − 50)/5 + V/j10 + (V − j50)/10 = 0
V(0.2 − j0.1 + 0.1) = 10 + j5, V = (10 + j5)/(0.3 − j0.1) = 25 + j25 = **35.36∠45° V**.
I_{L} = (25 + j25)/j10 = 2.5 − j2.5 = **3.54∠−45° A**.
:::

:::fig AC circuit of Example 13
type: draw
size: 460 102.4
pline 90 83 90 60 navy
pline 90 42 90 19 navy
circle 90 51 9 fill=white
pline 85.0 51 85.6 52.1 86.2 53.1 86.9 53.8 87.5 54 88.1 53.8 88.8 53.1 89.4 52.1 90.0 51 90.6 49.9 91.2 48.9 91.9 48.2 92.5 48 93.1 48.2 93.8 48.9 94.4 49.9 95.0 51 navy
text 96.4 61 "+" center bold size=7.6
text 75 48.4 "50∠0° V" right size=7.2
pline 90.0 83 137.0 83 139.2 86.6 143.5 79.4 147.8 86.6 152.2 79.4 156.5 86.6 160.8 79.4 163.0 83 210.0 83 navy
text 150 90.4 "5 Ω" center size=7.2
pline 210 83 210 65 210 65 212.2 64.5 213.8 63.2 214.4 61.5 213.8 59.8 212.2 58.5 210 58 210 58 212.2 57.5 213.8 56.2 214.4 54.5 213.8 52.8 212.2 51.5 210 51 210 51 212.2 50.5 213.8 49.2 214.4 47.5 213.8 45.8 212.2 44.5 210 44 210 44 212.2 43.5 213.8 42.2 214.4 40.5 213.8 38.8 212.2 37.5 210 37 210 19 navy
text 200 48.4 "j10 Ω" right size=7.2
pline 210.0 83 257.0 83 259.2 86.6 263.5 79.4 267.8 86.6 272.2 79.4 276.5 86.6 280.8 79.4 283.0 83 330.0 83 navy
text 270 90.4 "10 Ω" center size=7.2
pline 330 83 330 60 navy
pline 330 42 330 19 navy
circle 330 51 9 fill=white
pline 325.0 51 325.6 52.1 326.2 53.1 326.9 53.8 327.5 54 328.1 53.8 328.8 53.1 329.4 52.1 330.0 51 330.6 49.9 331.2 48.9 331.9 48.2 332.5 48 333.1 48.2 333.8 48.9 334.4 49.9 335.0 51 navy
text 323.6 61 "+" center bold size=7.6
text 345 48.4 "50∠90° V" left size=7.2
pline 90 19 210 19 330 19 navy
dot 210 19
dot 210 83
text 210 87.4 "V" center bold size=7.4
line 203 13 217 13 navy
line 205.5 10 214.5 10 navy
line 208 7 212 7 navy
line 210 19 210 13 navy
:::

## 1.5.4 Mesh or node analysis?

| Point | Mesh analysis | Node analysis |
|---|---|---|
| Law | KVL | KCL |
| Unknowns | Mesh currents | Node voltages |
| Number of equations | B − N + 1 (B branches, N nodes) | N − 1 |
| Better when | Few meshes, voltage sources | Few nodes, current sources |
| Networks | Only planar | Planar and non-planar |
| Special case | Super-mesh for a common current source | Super-node for a floating voltage source |

# 1.6 Duality

Two networks are **duals** when the mesh equations of one have the **same mathematical form** as the node equations of the other. They are not equivalent; only the form of the equations is the same.

Example: series circuit: v = Ri + L di/dt + (1/C)∫i dt. Parallel circuit: i = Gv + C dv/dt + (1/L)∫v dt.

| Quantity | Dual | Quantity | Dual |
|---|---|---|---|
| Voltage v | Current i | Series | Parallel |
| Resistance R | Conductance G | Mesh | Node |
| Inductance L | Capacitance C | KVL | KCL |
| Impedance Z | Admittance Y | Open circuit | Short circuit |
| Voltage source | Current source | Switch closes at t = 0 | Switch opens at t = 0 |
| Thevenin's theorem | Norton's theorem | Star | Delta |

**Steps to draw the dual network**

1. Put a **dot inside each mesh** and one dot (reference node) **outside** the network.
2. Draw lines from dot to dot so that each line passes through **one element**.
3. Replace each element by its dual on that line.
4. A voltage source that drives a **clockwise** mesh current becomes a current source whose arrow points **to the node** of that mesh.

:::note Example 14 (dual network)
Draw the dual of a circuit with a 10 V source in series with R = 5 Ω and L = 2 H, and C = 3 F in parallel with a 4 Ω resistor.
Mesh 1 contains 10 V, 5 Ω, 2 H and C. Mesh 2 contains C and 4 Ω. The dual has two nodes and the reference node.
Node 1: a current source of **10 A**, a conductance of **5 S** and a capacitor of **2 F**, all to the reference node.
Between node 1 and node 2 (element common to both meshes): an inductor of **3 H**. Node 2 to reference: a conductance of **4 S**.
:::

:::fig Network of Example 14 and its dual
type: draw
size: 460 106
pline 40.0 85.6 40.0 64.6 navy
pline 40.0 46.6 40.0 25.6 navy
circle 40.0 55.6 9 fill=white
text 40.0 57.4 "+" center bold size=8
text 40.0 48.4 "−" center bold size=8
text 26.0 53 "10 V" right size=7.2
pline 40.0 85.6 52.0 85.6 54.2 89.2 58.5 82 62.8 89.2 67.2 82 71.5 89.2 75.8 82 78.0 85.6 90.0 85.6 navy
text 65.0 93 "5 Ω" center size=7.2
pline 90.0 85.6 101.0 85.6 101.0 85.6 101.5 87.8 102.8 89.4 104.5 90 106.2 89.4 107.5 87.8 108.0 85.6 108.0 85.6 108.5 87.8 109.8 89.4 111.5 90 113.2 89.4 114.5 87.8 115.0 85.6 115.0 85.6 115.5 87.8 116.8 89.4 118.5 90 120.2 89.4 121.5 87.8 122.0 85.6 122.0 85.6 122.5 87.8 123.8 89.4 125.5 90 127.2 89.4 128.5 87.8 129.0 85.6 140.0 85.6 navy
text 115.0 94 "2 H" center size=7.2
pline 140.0 85.6 140.0 57.6 navy
pline 140.0 53.6 140.0 25.6 navy
pline 132.0 57.6 148.0 57.6 thick
pline 132.0 53.6 148.0 53.6 thick
text 127.0 53 "3 F" right size=7.2
pline 196.0 85.6 196.0 68.6 199.6 66.4 192.4 62.1 199.6 57.8 192.4 53.4 199.6 49.1 192.4 44.8 196.0 42.6 196.0 25.6 navy
text 205.0 53 "4 Ω" left size=7.2
pline 140.0 85.6 196.0 85.6 navy
pline 40.0 25.6 140.0 25.6 196.0 25.6 navy
dot 140.0 85.6
dot 140.0 25.6
pline 270.0 25.6 270.0 46.6 navy
pline 270.0 64.6 270.0 85.6 navy
circle 270.0 55.6 9 fill=white
arrow 270.0 49.6 270.0 62.2 navy
text 256.0 53 "10 A" right size=7.2
pline 314.0 85.6 314.0 68.6 317.6 66.4 310.4 62.1 317.6 57.8 310.4 53.4 317.6 49.1 310.4 44.8 314.0 42.6 314.0 25.6 navy
text 305.0 53 "5 S" right size=7.2
pline 350.0 85.6 350.0 57.6 navy
pline 350.0 53.6 350.0 25.6 navy
pline 342.0 57.6 358.0 57.6 thick
pline 342.0 53.6 358.0 53.6 thick
text 337.0 53 "2 F" right size=7.2
pline 350.0 85.6 373.0 85.6 373.0 85.6 373.5 87.8 374.8 89.4 376.5 90 378.2 89.4 379.5 87.8 380.0 85.6 380.0 85.6 380.5 87.8 381.8 89.4 383.5 90 385.2 89.4 386.5 87.8 387.0 85.6 387.0 85.6 387.5 87.8 388.8 89.4 390.5 90 392.2 89.4 393.5 87.8 394.0 85.6 394.0 85.6 394.5 87.8 395.8 89.4 397.5 90 399.2 89.4 400.5 87.8 401.0 85.6 424.0 85.6 navy
text 387.0 94 "3 H" center size=7.2
pline 424.0 85.6 424.0 68.6 427.6 66.4 420.4 62.1 427.6 57.8 420.4 53.4 427.6 49.1 420.4 44.8 424.0 42.6 424.0 25.6 navy
text 433.0 53 "4 S" left size=7.2
pline 270.0 85.6 314.0 85.6 350.0 85.6 navy
pline 270.0 25.6 314.0 25.6 350.0 25.6 424.0 25.6 navy
dot 314.0 85.6
dot 314.0 25.6
dot 350.0 25.6
dot 350.0 85.6
text 350.0 90 "1" center bold size=7.4
dot 424.0 85.6
text 424.0 90 "2" center bold size=7.4
text 118.0 7 "(a) given network" center bold size=7.2
text 346.0 7 "(b) dual network" center bold size=7.2
:::

# 1.7 Practice (with answers)

:::panel
1. Change a current source of 5 A with 4 Ω in parallel into a voltage source. (**20 V in series with 4 Ω**)
2. A practical source gives 12 V at no load and 11 V at 2 A. Find its internal resistance. (**0.5 Ω**)
3. A delta has three resistors of 30 Ω. Find the star. (**10 Ω each**)
4. A star has 5 Ω, 10 Ω and 10 Ω. Find the delta resistances. (**20 Ω, 40 Ω, 20 Ω**)
5. How many node equations and mesh equations need a network with 7 branches and 4 nodes? (**3 and 4**)
6. A 10 A current divides between 3 Ω and 2 Ω in parallel. Find the current in 3 Ω. (**4 A**)
7. Which method needs a super-node? (**node analysis with an ideal voltage source between two nodes**)
8. Mesh equations: 8I_{1} − 2I_{2} = 20, −2I_{1} + 6I_{2} = 6. Find the currents. (**I_{1} = 3 A, I_{2} = 2 A**)
9. What is the dual of a 10 Ω resistor and of a 0.5 H inductor? (**10 S conductance, 0.5 F capacitor**)
10. Find the impedance of 6 Ω in series with 25.5 mH at 50 Hz. (**6 + j8 Ω = 10∠53.13° Ω**)
:::

# 1.8 Quick Revision

:::panel
**Active:** supplies energy. **Passive:** R, L, C.
**Ideal voltage source:** R_{s} = 0. **Ideal current source:** R_{s} = ∞.
**Source transformation:** V_{s} = I_{s}R_{s}, same R_{s}.
**Delta to star:** product of the two sides ÷ sum. **Star to delta:** sum of the products ÷ opposite star resistance.
**Mesh:** KVL, clockwise currents, B − N + 1 equations. **Super-mesh:** current source common to two meshes.
**Node:** KCL, N − 1 equations. **Super-node:** voltage source between two nodes.
**Dependent sources:** write the controlling quantity with the unknowns.
**Duality:** v ↔ i, R ↔ G, L ↔ C, series ↔ parallel, mesh ↔ node.
:::

# 1.9 Important Exam Questions

:::panel
1. Compare active and passive, linear and non-linear, bilateral and unilateral elements.
2. Explain ideal and practical voltage and current sources with their characteristics.
3. What are dependent sources? Explain the four types with symbols.
4. Explain source transformation. Solve a circuit with it.
5. Derive the equations for delta to star and star to delta transformation.
6. Find the resistance or the source current of a bridge circuit with star-delta transformation.
7. Find the mesh currents of a given DC network with two or three meshes.
8. Solve a network with dependent sources by mesh and by node analysis.
9. Solve an AC network by mesh analysis and by node analysis.
10. Explain super-mesh and super-node analysis with an example.
11. Explain the principle of duality. Draw the dual of a given network.
:::
