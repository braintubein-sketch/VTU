---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 2
title: Network Theorems
syllabus: Superposition theorem, Thevenin's theorem, Norton's theorem and maximum power transfer theorem (problems with independent AC and DC sources only).
---

# 2.1 Why Network Theorems?

Mesh and node analysis give **all** currents and voltages of a network. Often only the current in **one branch** is needed, or the load changes many times. **Network theorems** reduce the work: they replace a large part of the network by a small equivalent circuit.

| Theorem | Result | Use |
|---|---|---|
| **Superposition** | The effects of the sources are added | Several sources, also with different frequencies |
| **Thevenin** | One voltage source with a series impedance | Current for different loads |
| **Norton** | One current source with a parallel impedance | Current for different loads, parallel circuits |
| **Maximum power transfer** | The load that takes the greatest power | Matching of loudspeakers, antennas, amplifiers |

**Conditions:** the theorems of this module hold for **linear, bilateral** networks (R, L, C with constant values). The load itself may be non-linear for Thevenin's and Norton's theorem.

**Switching off the sources.** To find the effect of one source or the equivalent impedance, the independent sources are made zero:

- An ideal **voltage source** is replaced by a **short circuit** (0 V).
- An ideal **current source** is replaced by an **open circuit** (0 A).
- Internal resistances **remain** in the circuit.

:::fig Sources that are switched off
type: draw
size: 460 77
pline 60 69 60 48 navy
pline 60 30 60 9 navy
circle 60 39 9 fill=white
text 60 40.8 "+" center bold size=8
text 60 31.8 "−" center bold size=8
text 46 36.4 "V" right size=7.2
circle 60 69 2 fill=white
circle 60 9 2 fill=white
arrow 88 39 112 39 navy
pline 140 69 140 9 navy
circle 140 69 2 fill=white
circle 140 9 2 fill=white
text 150 36.4 "short circuit" left size=7
pline 290 9 290 30 navy
pline 290 48 290 69 navy
circle 290 39 9 fill=white
arrow 290 33 290 45.6 navy
text 276 36.4 "I" right size=7.2
circle 290 69 2 fill=white
circle 290 9 2 fill=white
arrow 318 39 342 39 navy
line 370 69 370 51 navy
line 370 27 370 9 navy
circle 370 69 2 fill=white
circle 370 9 2 fill=white
text 380 36.4 "open circuit" left size=7
:::

# 2.2 Superposition Theorem

:::panel
In a linear bilateral network with two or more independent sources, the current in any branch (or the voltage across it) is equal to the algebraic sum of the currents (or voltages) that each source produces alone, when all other independent sources are replaced by their internal resistances.
:::

**Steps**

1. Keep one source. Replace the other voltage sources by short circuits and the other current sources by open circuits.
2. Find the current in the wanted branch with its direction.
3. Repeat for every source.
4. Add the currents **with their signs** (in AC circuits as phasors).

**Proof for two sources.** For a network with two meshes, Cramer's rule gives I_{1} = V_{1}(Δ_{11}/Δ) + V_{2}(Δ_{21}/Δ). The first term depends only on V_{1}, the second only on V_{2}. With V_{2} = 0 the first term remains, with V_{1} = 0 the second. So the total current is the sum of both.

**Limits**

- It holds only for **linear** networks.
- It holds for **voltage and current, but not for power**, because power depends on the square of the current: (I_{1} + I_{2})^{2}R is not I_{1}^{2}R + I_{2}^{2}R.
- Dependent sources are never switched off.

:::note Example 1 (two voltage sources)
Find the current in the 4 Ω shunt resistor of Figure 2.2 by superposition.
**24 V alone** (12 V short-circuited): 4 ∥ 2 = 1.333 Ω, total = 5.333 Ω, source current = 4.5 A. I′ = 4.5 × 2/(4 + 2) = **1.5 A** downwards.
**12 V alone** (24 V short-circuited): 4 ∥ 4 = 2 Ω, total = 4 Ω, source current = 3 A. I″ = 3 × 4/8 = **1.5 A** downwards.
**I = I′ + I″ = 3 A** downwards. Check with node analysis: (V − 24)/4 + V/4 + (V − 12)/2 = 0 gives V = 12 V, I = 12/4 = 3 A ✓
Power: 3^{2} × 4 = 36 W, but 1.5^{2} × 4 + 1.5^{2} × 4 = 18 W. Powers cannot be added.
:::

:::fig Circuit of Example 1
type: draw
size: 460 90.4
pline 90 71 90 48 navy
pline 90 30 90 7 navy
circle 90 39 9 fill=white
text 90 40.8 "+" center bold size=8
text 90 31.8 "−" center bold size=8
text 75 36.4 "24 V" right size=7.2
pline 90.0 71 137.0 71 139.2 74.6 143.5 67.4 147.8 74.6 152.2 67.4 156.5 74.6 160.8 67.4 163.0 71 210.0 71 navy
text 150 78.4 "4 Ω" center size=7.2
pline 210.0 71 210.0 52 213.6 49.8 206.4 45.5 213.6 41.2 206.4 36.8 213.6 32.5 206.4 28.2 210.0 26 210.0 7 navy
text 201 36.4 "4 Ω" right size=7.2
pline 210.0 71 257.0 71 259.2 74.6 263.5 67.4 267.8 74.6 272.2 67.4 276.5 74.6 280.8 67.4 283.0 71 330.0 71 navy
text 270 78.4 "2 Ω" center size=7.2
pline 330 71 330 48 navy
pline 330 30 330 7 navy
circle 330 39 9 fill=white
text 330 40.8 "+" center bold size=8
text 330 31.8 "−" center bold size=8
text 345 36.4 "12 V" left size=7.2
pline 90 7 210 7 330 7 navy
dot 210 71
dot 210 7
arrow 210 67.7 210 58.7 red
text 217 60.1 "I" left bold size=7.2
:::

:::note Example 2 (voltage and current source)
Find the current in the 6 Ω resistor of Figure 2.3.
**20 V alone** (3 A open): I′ = 20/(4 + 6) = **2 A** to the right.
**3 A alone** (20 V short-circuited): the current divides between 4 Ω and 6 Ω: I″ = 3 × 4/(4 + 6) = **1.2 A** to the left (from B to A), because the source takes 3 A out of node A.
**I = 2 − 1.2 = 0.8 A** to the right.
:::

:::fig Circuit of Example 2
type: draw
size: 460 90.4
pline 90 71 90 48 navy
pline 90 30 90 7 navy
circle 90 39 9 fill=white
text 90 40.8 "+" center bold size=8
text 90 31.8 "−" center bold size=8
text 75 36.4 "20 V" right size=7.2
pline 90.0 71 137.0 71 139.2 74.6 143.5 67.4 147.8 74.6 152.2 67.4 156.5 74.6 160.8 67.4 163.0 71 210.0 71 navy
text 150 78.4 "4 Ω" center size=7.2
pline 210.0 71 257.0 71 259.2 74.6 263.5 67.4 267.8 74.6 272.2 67.4 276.5 74.6 280.8 67.4 283.0 71 330.0 71 navy
text 270 78.4 "6 Ω" center size=7.2
pline 210 71 210 48 navy
pline 210 30 210 7 navy
circle 210 39 9 fill=white
arrow 210 45 210 32.4 navy
text 224 36.4 "3 A" left size=7.2
pline 330 71 330 7 navy
pline 90 7 210 7 330 7 navy
dot 210 7
dot 210 71
text 210 75.4 "A" center bold size=7.4
dot 330 71
text 330 75.4 "B" center bold size=7.4
arrow 224.2 71 233.2 71 red
text 229.2 75.4 "I" center bold size=7.2
:::

:::note Example 3 (AC superposition)
Find the voltage V across the j10 Ω inductor in Figure 2.4.
**50∠0° V alone:** V′(1/5 + 1/j10 + 1/10) = 50/5, V′ = 10/(0.3 − j0.1) = 30 + j10 V.
**50∠90° V alone:** V″(0.3 − j0.1) = j50/10, V″ = j5/(0.3 − j0.1) = −5 + j15 V.
**V = 25 + j25 = 35.36∠45° V**. Current = V/j10 = **3.54∠−45° A**. This is the same result as with node analysis in Module 1.
:::

:::fig AC circuit of Example 3
type: draw
size: 460 90.4
pline 90 71 90 48 navy
pline 90 30 90 7 navy
circle 90 39 9 fill=white
pline 85.0 39 85.6 40.1 86.2 41.1 86.9 41.8 87.5 42 88.1 41.8 88.8 41.1 89.4 40.1 90.0 39 90.6 37.9 91.2 36.9 91.9 36.2 92.5 36 93.1 36.2 93.8 36.9 94.4 37.9 95.0 39 navy
text 96.4 49 "+" center bold size=7.6
text 75 36.4 "50∠0° V" right size=7.2
pline 90.0 71 137.0 71 139.2 74.6 143.5 67.4 147.8 74.6 152.2 67.4 156.5 74.6 160.8 67.4 163.0 71 210.0 71 navy
text 150 78.4 "5 Ω" center size=7.2
pline 210 71 210 53 210 53 212.2 52.5 213.8 51.2 214.4 49.5 213.8 47.8 212.2 46.5 210 46 210 46 212.2 45.5 213.8 44.2 214.4 42.5 213.8 40.8 212.2 39.5 210 39 210 39 212.2 38.5 213.8 37.2 214.4 35.5 213.8 33.8 212.2 32.5 210 32 210 32 212.2 31.5 213.8 30.2 214.4 28.5 213.8 26.8 212.2 25.5 210 25 210 7 navy
text 200 36.4 "j10 Ω" right size=7.2
pline 210.0 71 257.0 71 259.2 74.6 263.5 67.4 267.8 74.6 272.2 67.4 276.5 74.6 280.8 67.4 283.0 71 330.0 71 navy
text 270 78.4 "10 Ω" center size=7.2
pline 330 71 330 48 navy
pline 330 30 330 7 navy
circle 330 39 9 fill=white
pline 325.0 39 325.6 40.1 326.2 41.1 326.9 41.8 327.5 42 328.1 41.8 328.8 41.1 329.4 40.1 330.0 39 330.6 37.9 331.2 36.9 331.9 36.2 332.5 36 333.1 36.2 333.8 36.9 334.4 37.9 335.0 39 navy
text 323.6 49 "+" center bold size=7.6
text 345 36.4 "50∠90° V" left size=7.2
pline 90 7 210 7 330 7 navy
dot 210 7
dot 210 71
text 210 75.4 "V" center bold size=7.4
:::

# 2.3 Thevenin's Theorem

:::panel
Any linear bilateral network with sources and impedances, seen from two terminals A and B, can be replaced by one voltage source V_{th} in series with one impedance Z_{th}.
V_{th} is the open-circuit voltage between A and B. Z_{th} is the impedance between A and B with all independent sources replaced by their internal impedances.
:::

:::fig Thevenin's equivalent circuit
type: draw
size: 460 87
poly 34 12.6 118 12.6 118 72.6 34 72.6 thin fill=grey
text 76 45 "linear network" center bold size=7
text 76 35 "sources and Z" center size=6.6
line 118 62.6 150 62.6 navy
line 118 22.6 150 22.6 navy
circle 150 62.6 2 fill=white
circle 150 22.6 2 fill=white
text 150 68 "A" center bold size=7.4
text 150 12 "B" center bold size=7.4
pline 180 62.6 180 52.6 navy
pline 180 32.6 180 22.6 navy
poly 175 52.6 175 32.6 185 32.6 185 52.6 thin fill=cream
pline 152 62.6 180 62.6 navy
pline 152 22.6 180 22.6 navy
text 189 40 "Z_{L}" left size=7.2
arrow 218 42.6 246 42.6 navy
pline 290 66.6 290 51.6 navy
pline 290 33.6 290 18.6 navy
circle 290 42.6 9 fill=white
pline 285.0 42.6 285.6 43.7 286.2 44.7 286.9 45.4 287.5 45.6 288.1 45.4 288.8 44.7 289.4 43.7 290.0 42.6 290.6 41.5 291.2 40.5 291.9 39.8 292.5 39.6 293.1 39.8 293.8 40.5 294.4 41.5 295.0 42.6 navy
text 296.4 52.6 "+" center bold size=7.6
text 275 40 "V_{th}" right size=7.2
pline 290 66.6 308 66.6 navy
pline 332 66.6 350 66.6 navy
poly 308 61.6 332 61.6 332 71.6 308 71.6 thin fill=cream
text 320 75 "Z_{th}" center size=7.2
pline 400 66.6 400 54.6 navy
pline 400 30.6 400 18.6 navy
poly 395 54.6 395 30.6 405 30.6 405 54.6 thin fill=cream
text 410 40 "Z_{L}" left size=7.2
pline 350 66.6 400 66.6 navy
pline 290 18.6 350 18.6 400 18.6 navy
circle 350 66.6 2 fill=white
text 350 72 "A" center size=7.2
circle 350 18.6 2 fill=white
arrow 375 66.6 384 66.6 red
text 380 71 "I_{L}" center bold size=7.2
text 350 7 "B" center size=7.2
:::

**Load current:** **I_{L} = V_{th}/(Z_{th} + Z_{L})**

**Steps**

1. Remove the load Z_{L} from the terminals A and B.
2. Find the **open-circuit voltage** V_{th} = V_{AB} by any method.
3. Switch off the independent sources and find **Z_{th}** between A and B.
4. Draw the equivalent circuit, connect the load again and find I_{L}.

**Proof.** Let the load current be I_{L}. Replace the load by a current source I_{L}. By superposition the terminal voltage is V = (part of the inside sources with I_{L} = 0) + (part of I_{L} with the inside sources off) = V_{oc} − I_{L}Z_{th}. This is the equation of a voltage source V_{oc} with series impedance Z_{th}.

:::note Example 4 (Thevenin, DC)
Find the current in R_{L} = 2 Ω and in R_{L} = 10 Ω in Figure 2.6.
Without R_{L} no current flows in the 4 Ω resistor. V_{th} = 24 × 3/(6 + 3) = **8 V**.
Source short-circuited: R_{th} = 4 + 6 ∥ 3 = 4 + 2 = **6 Ω**.
R_{L} = 2 Ω: I = 8/8 = **1 A**. R_{L} = 10 Ω: I = 8/16 = **0.5 A**.
:::

:::fig Circuit of Example 4 and its Thevenin equivalent
type: draw
size: 460 103
pline 60 83.6 60 60.6 navy
pline 60 42.6 60 19.6 navy
circle 60 51.6 9 fill=white
text 60 53.4 "+" center bold size=8
text 60 44.4 "−" center bold size=8
text 45 49 "24 V" right size=7.2
pline 60.0 83.6 92.0 83.6 94.2 87.2 98.5 80 102.8 87.2 107.2 80 111.5 87.2 115.8 80 118.0 83.6 150.0 83.6 navy
text 105 91 "6 Ω" center size=7.2
pline 150.0 83.6 150.0 64.6 153.6 62.4 146.4 58.1 153.6 53.8 146.4 49.4 153.6 45.1 146.4 40.8 150.0 38.6 150.0 19.6 navy
text 141 49 "3 Ω" right size=7.2
pline 150.0 83.6 182.0 83.6 184.2 87.2 188.5 80 192.8 87.2 197.2 80 201.5 87.2 205.8 80 208.0 83.6 240.0 83.6 navy
text 195 91 "4 Ω" center size=7.2
pline 240 83.6 290 83.6 navy
pline 290.0 83.6 290.0 64.6 293.6 62.4 286.4 58.1 293.6 53.8 286.4 49.4 293.6 45.1 286.4 40.8 290.0 38.6 290.0 19.6 navy
text 299 49 "R_{L}" left size=7.2
pline 60 19.6 150 19.6 240 19.6 290 19.6 navy
dot 150 83.6
dot 150 19.6
circle 240 83.6 2 fill=white
text 240 89 "A" center size=7.2
circle 240 19.6 2 fill=white
text 240 7 "B" center size=7.2
pline 350 83.6 350 60.6 navy
pline 350 42.6 350 19.6 navy
circle 350 51.6 9 fill=white
text 350 53.4 "+" center bold size=8
text 350 44.4 "−" center bold size=8
text 335 49 "8 V" right size=7.2
pline 350.0 83.6 367.0 83.6 369.2 87.2 373.5 80 377.8 87.2 382.2 80 386.5 87.2 390.8 80 393.0 83.6 410.0 83.6 navy
text 380 91 "6 Ω" center size=7.2
pline 410.0 83.6 410.0 64.6 413.6 62.4 406.4 58.1 413.6 53.8 406.4 49.4 413.6 45.1 406.4 40.8 410.0 38.6 410.0 19.6 navy
text 419 49 "R_{L}" left size=7.2
pline 350 19.6 410 19.6 navy
:::

:::note Example 5 (Wheatstone bridge)
Find the current in the 8 Ω galvanometer of the bridge in Figure 2.7.
Galvanometer removed: V_{A} = 36 × 6/(3 + 6) = 24 V, V_{B} = 36 × 3/(6 + 3) = 12 V. V_{th} = 24 − 12 = **12 V**.
Source short-circuited: 3 ∥ 6 in series with 6 ∥ 3: R_{th} = 2 + 2 = **4 Ω**.
I = 12/(4 + 8) = **1 A** from A to B.
:::

:::fig Bridge circuit of Example 5
type: draw
size: 460 113
pline 90 107 90 66 navy
pline 90 48 90 7 navy
circle 90 57 9 fill=white
text 90 58.8 "+" center bold size=8
text 90 49.8 "−" center bold size=8
text 75 54.4 "36 V" right size=7.2
pline 90 107 230 107 navy
pline 90 7 230 7 navy
pline 230.0 107 205.6 89.6 205.9 85.4 198.2 88.7 198.9 80.3 191.1 83.7 191.8 75.3 184.1 78.6 184.4 74.4 160.0 57 navy
pline 230.0 107 254.4 89.6 258.3 91.2 257.6 82.8 265.3 86.2 264.7 77.8 272.4 81.2 271.7 72.8 275.6 74.4 300.0 57 navy
pline 160.0 57 217.0 57 219.2 60.6 223.5 53.4 227.8 60.6 232.2 53.4 236.5 60.6 240.8 53.4 243.0 57 300.0 57 navy
text 230 63.4 "8 Ω" center size=7.2
pline 160.0 57 184.4 39.6 188.3 41.2 187.6 32.8 195.3 36.2 194.7 27.8 202.4 31.2 201.7 22.8 205.6 24.4 230.0 7 navy
pline 300.0 57 275.6 39.6 275.9 35.4 268.2 38.7 268.9 30.3 261.1 33.7 261.8 25.3 254.1 28.6 254.4 24.4 230.0 7 navy
dot 230 107
dot 160 57
dot 300 57
dot 230 7
text 184 84.4 "3 Ω" center size=7.2
text 277 84.4 "6 Ω" center size=7.2
text 184 24.4 "6 Ω" center size=7.2
text 277 24.4 "3 Ω" center size=7.2
text 151 54.4 "A" center bold size=7.6
text 309 54.4 "B" center bold size=7.6
:::

:::note Example 6 (Thevenin, two sources)
Find the Thevenin equivalent at A–B: a 20 V source with 5 Ω is connected to A, a 2 A current source also sends its current into A, and a 5 Ω resistor is connected from A to B.
Node equation at A: (V − 20)/5 + V/5 = 2, so 2V/5 = 6, V_{th} = **15 V**.
Sources off: R_{th} = 5 ∥ 5 = **2.5 Ω**.
:::

:::note Example 7 (Thevenin, AC)
Find the current in Z_{L} = (5 + j10) Ω in Figure 2.8.
V_{th} = 100 × j10/(10 + j10) = 50 + j50 = **70.71∠45° V**.
Z_{th} = −j5 + (10 × j10)/(10 + j10) = −j5 + 5 + j5 = **5 Ω**.
I_{L} = (50 + j50)/(5 + 5 + j10) = (50 + j50)/(10 + j10) = **5∠0° A**.
:::

:::fig AC circuit of Example 7
type: draw
size: 460 107
pline 90 83.6 90 60.6 navy
pline 90 42.6 90 19.6 navy
circle 90 51.6 9 fill=white
pline 85.0 51.6 85.6 52.7 86.2 53.7 86.9 54.4 87.5 54.6 88.1 54.4 88.8 53.7 89.4 52.7 90.0 51.6 90.6 50.5 91.2 49.5 91.9 48.8 92.5 48.6 93.1 48.8 93.8 49.5 94.4 50.5 95.0 51.6 navy
text 96.4 61.6 "+" center bold size=7.6
text 75 49 "100∠0° V" right size=7.2
pline 90.0 83.6 127.0 83.6 129.2 87.2 133.5 80 137.8 87.2 142.2 80 146.5 87.2 150.8 80 153.0 83.6 190.0 83.6 navy
text 140 91 "10 Ω" center size=7.2
pline 190 83.6 190 65.6 190 65.6 192.2 65.1 193.8 63.8 194.4 62.1 193.8 60.4 192.2 59.1 190 58.6 190 58.6 192.2 58.1 193.8 56.8 194.4 55.1 193.8 53.4 192.2 52.1 190 51.6 190 51.6 192.2 51.1 193.8 49.8 194.4 48.1 193.8 46.4 192.2 45.1 190 44.6 190 44.6 192.2 44.1 193.8 42.8 194.4 41.1 193.8 39.4 192.2 38.1 190 37.6 190 19.6 navy
text 180 49 "j10 Ω" right size=7.2
pline 190 83.6 238 83.6 navy
pline 242 83.6 290 83.6 navy
pline 238 75.6 238 91.6 thick
pline 242 75.6 242 91.6 thick
text 240 95 "−j5 Ω" center size=7.2
pline 290 83.6 350 83.6 navy
pline 350 83.6 350 63.6 navy
pline 350 39.6 350 19.6 navy
poly 345 63.6 345 39.6 355 39.6 355 63.6 thin fill=cream
text 361 49 "Z_{L} = 5 + j10 Ω" left size=7.2
pline 90 19.6 190 19.6 290 19.6 350 19.6 navy
dot 190 83.6
dot 190 19.6
circle 290 83.6 2 fill=white
text 290 89 "A" center size=7.2
circle 290 19.6 2 fill=white
text 290 7 "B" center size=7.2
:::

# 2.4 Norton's Theorem

:::panel
Any linear bilateral network with sources and impedances, seen from two terminals A and B, can be replaced by one current source I_{N} in parallel with one impedance Z_{N}.
I_{N} is the short-circuit current between A and B. Z_{N} is found in the same way as Z_{th}.
:::

:::fig Norton's equivalent circuit
type: draw
size: 460 84
poly 34 12.6 118 12.6 118 72.6 34 72.6 thin fill=grey
text 76 45 "linear network" center bold size=7
text 76 35 "sources and Z" center size=6.6
line 118 62.6 150 62.6 navy
line 118 22.6 150 22.6 navy
circle 150 62.6 2 fill=white
circle 150 22.6 2 fill=white
text 150 68 "A" center bold size=7.4
text 150 12 "B" center bold size=7.4
pline 180 62.6 180 52.6 navy
pline 180 32.6 180 22.6 navy
poly 175 52.6 175 32.6 185 32.6 185 52.6 thin fill=cream
pline 152 62.6 180 62.6 navy
pline 152 22.6 180 22.6 navy
text 189 40 "Z_{L}" left size=7.2
arrow 218 42.6 246 42.6 navy
pline 290 18.6 290 33.6 navy
pline 290 51.6 290 66.6 navy
circle 290 42.6 9 fill=white
arrow 290 36.6 290 49.2 navy
text 275 40 "I_{N}" right size=7.2
pline 335 66.6 335 54.6 navy
pline 335 30.6 335 18.6 navy
poly 330 54.6 330 30.6 340 30.6 340 54.6 thin fill=cream
text 324 40 "Z_{N}" right size=7.2
pline 290 66.6 335 66.6 375 66.6 410 66.6 navy
pline 290 18.6 335 18.6 375 18.6 410 18.6 navy
pline 410 66.6 410 54.6 navy
pline 410 30.6 410 18.6 navy
poly 405 54.6 405 30.6 415 30.6 415 54.6 thin fill=cream
text 420 40 "Z_{L}" left size=7.2
dot 335 66.6
dot 335 18.6
circle 375 66.6 2 fill=white
text 375 72 "A" center size=7.2
circle 375 18.6 2 fill=white
arrow 391.7 66.6 400.7 66.6 red
text 396.7 71 "I_{L}" center bold size=7.2
text 375 7 "B" center size=7.2
:::

**Load current:** **I_{L} = I_{N}Z_{N}/(Z_{N} + Z_{L})**

**Relation between both theorems** (source transformation):

:::panel
Z_{N} = Z_{th}, V_{th} = I_{N}Z_{N}, so Z_{th} = V_{oc}/I_{sc}
:::

**Steps:** remove the load; join A and B with a short circuit and find **I_{N} = I_{sc}**; switch off the sources and find Z_{N}; draw the equivalent circuit and find I_{L}.

:::note Example 8 (Norton, DC)
Find the current in R_{L} = 4 Ω in Figure 2.10 with Norton's theorem.
A and B short-circuited: 12 ∥ 4 = 3 Ω, total = 6 + 3 = 9 Ω, source current = 36/9 = 4 A.
I_{N} = 4 × 12/(12 + 4) = **3 A**.
R_{N} = 4 + 6 ∥ 12 = 4 + 4 = **8 Ω**.
I_{L} = 3 × 8/(8 + 4) = **2 A**. Check with Thevenin: V_{th} = 36 × 12/18 = 24 V, I_{L} = 24/12 = 2 A ✓
:::

:::fig Circuit of Example 8
type: draw
size: 460 103
pline 90 83.6 90 60.6 navy
pline 90 42.6 90 19.6 navy
circle 90 51.6 9 fill=white
text 90 53.4 "+" center bold size=8
text 90 44.4 "−" center bold size=8
text 75 49 "36 V" right size=7.2
pline 90.0 83.6 127.0 83.6 129.2 87.2 133.5 80 137.8 87.2 142.2 80 146.5 87.2 150.8 80 153.0 83.6 190.0 83.6 navy
text 140 91 "6 Ω" center size=7.2
pline 190.0 83.6 190.0 64.6 193.6 62.4 186.4 58.1 193.6 53.8 186.4 49.4 193.6 45.1 186.4 40.8 190.0 38.6 190.0 19.6 navy
text 181 49 "12 Ω" right size=7.2
pline 190.0 83.6 227.0 83.6 229.2 87.2 233.5 80 237.8 87.2 242.2 80 246.5 87.2 250.8 80 253.0 83.6 290.0 83.6 navy
text 240 91 "4 Ω" center size=7.2
pline 290 83.6 350 83.6 navy
pline 350.0 83.6 350.0 64.6 353.6 62.4 346.4 58.1 353.6 53.8 346.4 49.4 353.6 45.1 346.4 40.8 350.0 38.6 350.0 19.6 navy
text 359 49 "R_{L} = 4 Ω" left size=7.2
pline 90 19.6 190 19.6 290 19.6 350 19.6 navy
dot 190 83.6
dot 190 19.6
circle 290 83.6 2 fill=white
text 290 89 "A" center size=7.2
circle 290 19.6 2 fill=white
text 290 7 "B" center size=7.2
:::

:::note Example 9 (Norton, AC)
A source of 50∠0° V has 5 Ω in series, and an inductor of j5 Ω is connected between A and B. Find the Norton equivalent and the current in a load of (2.5 − j2.5) Ω.
Short circuit at A–B: the inductor carries no current. I_{N} = 50/5 = **10∠0° A**.
Z_{N} = 5 × j5/(5 + j5) = **2.5 + j2.5 Ω**.
I_{L} = 10(2.5 + j2.5)/(2.5 + j2.5 + 2.5 − j2.5) = 5 + j5 = **7.07∠45° A**.
:::

| Thevenin's theorem | Norton's theorem |
|---|---|
| Voltage source with series impedance | Current source with parallel impedance |
| Open-circuit voltage | Short-circuit current |
| Good for a load with changing resistance in series circuits | Good for parallel loads |
| Dual of Norton's circuit | Dual of Thevenin's circuit |

# 2.5 Maximum Power Transfer Theorem

## 2.5.1 DC circuits

:::panel
A load resistance takes the maximum power from a network when it is equal to the Thevenin resistance of the network, seen from the load terminals: R_{L} = R_{th}.
:::

**Proof.** I = V_{th}/(R_{th} + R_{L}), so the load power is P = V_{th}^{2}R_{L}/(R_{th} + R_{L})^{2}.

For the maximum, dP/dR_{L} = 0:

(R_{th} + R_{L})^{2} − 2R_{L}(R_{th} + R_{L}) = 0, R_{th} + R_{L} = 2R_{L}, **R_{L} = R_{th}**

:::panel
P_{max} = V_{th}^{2}/(4R_{th})
:::

**Efficiency:** at maximum power the same power is lost in R_{th}. So the efficiency is only **50 %** (referred to the Thevenin circuit). In electronics (loudspeaker, antenna) a maximum of power is important. In power systems the efficiency is important; there R_{L} is much greater than R_{th}.

:::fig Load power and efficiency for different loads
type: draw
size: 460 113.6
arrow 110 18.6 358 18.6 navy
arrow 110 18.6 110 106.6 navy
pline 110.0 18.6 117.6 47.5 125.2 64.8 132.9 75.4 140.5 81.7 148.1 85.4 155.7 87.3 163.3 88.1 171.0 88.1 178.6 87.6 186.2 86.7 193.8 85.7 201.4 84.5 209.0 83.2 216.7 81.8 224.3 80.4 231.9 79.1 239.5 77.7 247.1 76.4 254.8 75.1 262.4 73.8 270.0 72.6 277.6 71.4 285.2 70.2 292.9 69.1 300.5 68 308.1 67 315.7 65.9 323.3 65 331.0 64 338.6 63.1 red thick
pline 110.0 18.6 117.6 26.8 125.2 33.2 132.9 38.5 140.5 42.8 148.1 46.4 155.7 49.5 163.3 52.2 171.0 54.5 178.6 56.5 186.2 58.4 193.8 60 201.4 61.4 209.0 62.7 216.7 63.9 224.3 65 231.9 66 239.5 66.9 247.1 67.7 254.8 68.5 262.4 69.2 270.0 69.9 277.6 70.5 285.2 71.1 292.9 71.6 300.5 72.1 308.1 72.6 315.7 73 323.3 73.5 331.0 73.9 338.6 74.3 blue
pline 167.1 18.6 167.1 88.2 hidden
pline 110.0 53.4 167.1 53.4 hidden
text 224.6 86.9 "power" center size=7
text 292.9 55.9 "efficiency" center size=7
text 167.1 7 "1" center size=7
text 106 48.8 "50 %" right size=7
text 106 83.6 "1" right size=7
text 356 8.6 "R_{L} / R_{th}" right size=7.4
text 115 101.6 "P / P_{max}" left size=7.4
:::

:::note Example 10 (maximum power, DC)
Which load resistance at A–B in Figure 2.10 takes the maximum power? How great is it? What is the power for 4 Ω and 16 Ω?
R_{th} = 8 Ω, V_{th} = 24 V: **R_{L} = 8 Ω**, P_{max} = 24^{2}/(4 × 8) = **18 W**.
R_{L} = 4 Ω: P = 2^{2} × 4 = 16 W. R_{L} = 16 Ω: I = 24/24 = 1 A, P = 16 W. Both are smaller than 18 W. ✓
:::

## 2.5.2 AC circuits

Let Z_{th} = R_{th} + jX_{th} and Z_{L} = R_{L} + jX_{L}. The load power is

:::panel
P = V_{th}^{2}R_{L}/[(R_{th} + R_{L})^{2} + (X_{th} + X_{L})^{2}]
:::

| Case | What can be changed | Condition | Maximum power |
|---|---|---|---|
| **1** | R_{L} and X_{L} | **Z_{L} = Z_{th}*** (complex conjugate): R_{L} = R_{th}, X_{L} = −X_{th} | V_{th}^{2}/(4R_{th}) |
| **2** | Only R_{L}, load is a pure resistance | **R_{L} = \|Z_{th}\|** = √(R_{th}^{2} + X_{th}^{2}) | From the equation with X_{L} = 0 |
| **3** | Only R_{L}, X_{L} is fixed | R_{L} = √(R_{th}^{2} + (X_{th} + X_{L})^{2}) | From the equation |
| **4** | Only X_{L}, R_{L} is fixed | X_{L} = −X_{th} | V_{th}^{2}R_{L}/(R_{th} + R_{L})^{2} |

**Proof of case 1.** X_{L} appears only in the denominator. P is greatest for (X_{th} + X_{L}) = 0, so X_{L} = −X_{th}. Then P = V_{th}^{2}R_{L}/(R_{th} + R_{L})^{2} as in the DC circuit, and R_{L} = R_{th}.

**Proof of case 2.** With X_{L} = 0, dP/dR_{L} = 0 gives (R_{th} + R_{L})^{2} + X_{th}^{2} − 2R_{L}(R_{th} + R_{L}) = 0, so R_{L}^{2} = R_{th}^{2} + X_{th}^{2}.

:::note Example 11 (maximum power, AC)
A source of 100∠0° V has 10 Ω in series. An inductor of j10 Ω is connected across A–B. Find the load for maximum power and the power when the load is (a) any impedance, (b) a pure resistance.
V_{th} = 100 × j10/(10 + j10) = 70.71∠45° V. Z_{th} = 10 ∥ j10 = 5 + j5 Ω = 7.07∠45° Ω.
(a) Z_{L} = Z_{th}* = **(5 − j5) Ω**. P_{max} = 70.71^{2}/(4 × 5) = 5000/20 = **250 W**.
(b) R_{L} = |Z_{th}| = **7.07 Ω**. I = 70.71/|5 + 7.07 + j5| = 70.71/13.07 = 5.41 A. P = 5.41^{2} × 7.07 = **207 W**.
:::

:::fig AC circuit of Example 11
type: draw
size: 460 103
pline 100 83.6 100 60.6 navy
pline 100 42.6 100 19.6 navy
circle 100 51.6 9 fill=white
pline 95.0 51.6 95.6 52.7 96.2 53.7 96.9 54.4 97.5 54.6 98.1 54.4 98.8 53.7 99.4 52.7 100.0 51.6 100.6 50.5 101.2 49.5 101.9 48.8 102.5 48.6 103.1 48.8 103.8 49.5 104.4 50.5 105.0 51.6 navy
text 106.4 61.6 "+" center bold size=7.6
text 85 49 "100∠0° V" right size=7.2
pline 100.0 83.6 142.0 83.6 144.2 87.2 148.5 80 152.8 87.2 157.2 80 161.5 87.2 165.8 80 168.0 83.6 210.0 83.6 navy
text 155 91 "10 Ω" center size=7.2
pline 210 83.6 210 65.6 210 65.6 212.2 65.1 213.8 63.8 214.4 62.1 213.8 60.4 212.2 59.1 210 58.6 210 58.6 212.2 58.1 213.8 56.8 214.4 55.1 213.8 53.4 212.2 52.1 210 51.6 210 51.6 212.2 51.1 213.8 49.8 214.4 48.1 213.8 46.4 212.2 45.1 210 44.6 210 44.6 212.2 44.1 213.8 42.8 214.4 41.1 213.8 39.4 212.2 38.1 210 37.6 210 19.6 navy
text 200 49 "j10 Ω" right size=7.2
pline 210 83.6 290 83.6 340 83.6 navy
pline 340 83.6 340 63.6 navy
pline 340 39.6 340 19.6 navy
poly 335 63.6 335 39.6 345 39.6 345 63.6 thin fill=cream
text 351 49 "Z_{L}" left size=7.2
pline 100 19.6 210 19.6 290 19.6 340 19.6 navy
dot 210 83.6
dot 210 19.6
circle 290 83.6 2 fill=white
text 290 89 "A" center size=7.2
circle 290 19.6 2 fill=white
text 290 7 "B" center size=7.2
:::

:::note Example 12 (loudspeaker)
An amplifier has an open-circuit voltage of 12 V and an internal resistance of 8 Ω. How great is the power in a loudspeaker of 8 Ω and of 4 Ω?
8 Ω: P = 12^{2}/(4 × 8) = **4.5 W** (maximum). 4 Ω: I = 12/12 = 1 A, P = **4 W**.
:::

# 2.6 Laboratory: Verification of the Theorems

:::fig Circuit for the measurements: the load is a variable resistor
type: draw
size: 460 90.4
pline 70 71 70 48 navy
pline 70 30 70 7 navy
circle 70 39 9 fill=white
text 70 40.8 "+" center bold size=8
text 70 31.8 "−" center bold size=8
text 55 36.4 "supply" right size=7.2
pline 70.0 71 102.0 71 104.2 74.6 108.5 67.4 112.8 74.6 117.2 67.4 121.5 74.6 125.8 67.4 128.0 71 160.0 71 navy
text 115 78.4 "R_{1}" center size=7.2
pline 160.0 71 160.0 52 163.6 49.8 156.4 45.5 163.6 41.2 156.4 36.8 163.6 32.5 156.4 28.2 160.0 26 160.0 7 navy
text 151 36.4 "R_{2}" right size=7.2
pline 160.0 71 192.0 71 194.2 74.6 198.5 67.4 202.8 74.6 207.2 67.4 211.5 74.6 215.8 67.4 218.0 71 250.0 71 navy
text 205 78.4 "R_{3}" center size=7.2
pline 330.0 71 330.0 52 333.6 49.8 326.4 45.5 333.6 41.2 326.4 36.8 333.6 32.5 326.4 28.2 330.0 26 330.0 7 navy
text 321 36.4 "R_{L}" right size=7.2
pline 70 7 160 7 250 7 330 7 navy
dot 160 71
dot 160 7
pline 250 71 281 71 navy
circle 290 71 8 fill=white
text 290 68.5 "A" center bold size=7
pline 298 71 380 71 380 47 navy
circle 380 39 8 fill=white
text 380 36.5 "V" center bold size=7
pline 380 31 380 7 330 7 navy
dot 330 71
dot 330 7
arrow 318 29 342 51 thin
:::

| Theorem | Measurement | Comparison |
|---|---|---|
| Superposition | I with both sources, I′ with source 1 only, I″ with source 2 only (the other source is replaced by a short circuit, not only switched off) | I = I′ + I″ |
| Thevenin | V_{oc} with a voltmeter, R_{th} = V_{oc}/I_{sc} or with an ohmmeter | I_{L} in the original circuit and in the equivalent circuit |
| Norton | I_{sc} with an ammeter at the terminals | Same as above |
| Maximum power | V_{L} and I_{L} for several values of R_{L} | The curve P(R_{L}) has its maximum at R_{L} = R_{th} |

**Precautions:** the terminals of a voltage source must not be short-circuited while it is connected; the ammeter is in series, the voltmeter in parallel; note the direction of each current.

# 2.7 Practice (with answers)

:::panel
1. A network has V_{oc} = 30 V and I_{sc} = 5 A. Find R_{th}. (**6 Ω**)
2. V_{th} = 20 V, R_{th} = 5 Ω. Find the maximum power. (**20 W**)
3. A Norton circuit has I_{N} = 6 A and R_{N} = 4 Ω. Find the Thevenin circuit. (**24 V, 4 Ω**)
4. Source 1 alone gives 3 A in a branch, source 2 alone gives −1 A. Find the current with both. (**2 A**)
5. Which load takes the maximum power from Z_{th} = (4 + j3) Ω? (**(4 − j3) Ω**)
6. Which pure resistance takes the maximum power from Z_{th} = (4 + j3) Ω? (**5 Ω**)
7. Why does superposition not hold for power? (**power depends on the square of the current**)
8. A 12 V battery with 2 Ω feeds R_{L} = 4 Ω. Find I_{L} and the load power. (**2 A, 16 W**)
9. What is the efficiency at maximum power transfer? (**50 %**)
10. How is an ideal current source switched off? (**open circuit**)
:::

# 2.8 Quick Revision

:::panel
**Sources off:** voltage source → short circuit, current source → open circuit.
**Superposition:** add the currents of each source with sign; not for power.
**Thevenin:** V_{th} = V_{oc} in series with Z_{th}; I_{L} = V_{th}/(Z_{th} + Z_{L}).
**Norton:** I_{N} = I_{sc} in parallel with Z_{N} = Z_{th}; I_{L} = I_{N}Z_{N}/(Z_{N} + Z_{L}).
**Relation:** V_{th} = I_{N}Z_{th}.
**Maximum power, DC:** R_{L} = R_{th}, P = V_{th}^{2}/4R_{th}, efficiency 50 %.
**Maximum power, AC:** Z_{L} = Z_{th}*; for a pure resistance R_{L} = |Z_{th}|.
:::

# 2.9 Important Exam Questions

:::panel
1. State and prove the superposition theorem. What are its limits?
2. Find the current in a branch of a DC network by superposition.
3. Find the voltage or current in an AC network by superposition.
4. State and explain Thevenin's theorem. Write the steps.
5. Find the current in the galvanometer of an unbalanced bridge with Thevenin's theorem.
6. Find the Thevenin equivalent of an AC network and the load current.
7. State Norton's theorem. Show that Thevenin's and Norton's circuits are duals.
8. Find the load current with Norton's theorem.
9. State and prove the maximum power transfer theorem for DC circuits. Show that the efficiency is 50 %.
10. Prove that an AC load takes the maximum power for Z_{L} = Z_{th}*. What is the condition for a pure resistance?
11. Find the load impedance for maximum power and the maximum power of a given AC network.
:::
