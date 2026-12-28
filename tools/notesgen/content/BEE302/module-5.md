---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 5
title: Unbalanced Three-Phase Systems and Two-Port Networks
syllabus: Unbalanced three-phase systems: analysis of three-phase systems, calculation of real and reactive powers by direct application of mesh and nodal analysis, 3-wire and 4-wire systems. Two-port networks: definition, open-circuit impedance, short-circuit admittance and transmission parameters and their evaluation for simple circuits.
---

# 5.1 Three-Phase Systems

A **three-phase supply** has three voltages of the same magnitude and frequency with a phase difference of **120°**. With the phase sequence **RYB**:

V_{RN} = V_{ph}∠0°, V_{YN} = V_{ph}∠−120°, V_{BN} = V_{ph}∠120°

The **line voltage** is the difference of two phase voltages, for example V_{RY} = V_{RN} − V_{YN}:

V_{RY} = √3V_{ph}∠30°, V_{YB} = √3V_{ph}∠−90°, V_{BR} = √3V_{ph}∠150°

:::fig Phase voltages and line voltages of a three-phase supply
type: draw
size: 460 131.8
arrow 120.0 75.6 162.0 75.6 navy
text 174.0 73 "V_{RN}" center size=7.2
arrow 120.0 75.6 99.0 39.2 navy
text 93.0 26.2 "V_{YN}" center size=7.2
arrow 120.0 75.6 99.0 112 navy
text 93.0 119.8 "V_{BN}" center size=7.2
text 120.0 7 "phase voltages (RYB)" center bold size=7
arrow 330.0 75.6 362.0 75.6 thin
text 371.0 73 "" center size=7.2
arrow 330.0 75.6 314.0 47.9 thin
text 309.5 37.5 "" center size=7.2
arrow 330.0 75.6 314.0 103.3 thin
text 309.5 108.5 "" center size=7.2
arrow 330.0 75.6 378.0 103.3 red
text 386.7 105.7 "V_{RY}" center size=7.2
arrow 330.0 75.6 330.0 27.6 red
text 344.0 23 "V_{YB}" center size=7.2
arrow 330.0 75.6 282.0 103.3 red
text 273.3 105.7 "V_{BR}" center size=7.2
text 330.0 7 "line voltages" center bold size=7
:::

| Point | Star connection | Delta connection |
|---|---|---|
| Voltage (balanced) | V_{L} = √3V_{ph} | V_{L} = V_{ph} |
| Current (balanced) | I_{L} = I_{ph} | I_{L} = √3I_{ph} |
| Neutral wire | Possible (4-wire system) | Not possible (3-wire system) |
| Power (balanced) | √3V_{L}I_{L} cos φ | √3V_{L}I_{L} cos φ |

**Balanced load:** the three impedances are equal in magnitude **and** angle. Then the line currents are equal and shifted by 120°, and the neutral current is zero. One phase is enough for the calculation.

**Unbalanced load:** the impedances are not equal. The phase currents are different, so **every phase must be calculated separately**. This happens with single-phase loads (houses), with single-phase welding machines, or when one line is open.

There are three types of unbalanced loads:

1. Unbalanced **delta** load
2. Unbalanced **star** load with **four wires**
3. Unbalanced **star** load with **three wires**

# 5.2 Unbalanced Delta Load

Each phase of the delta is connected to a line voltage. So the voltage of each phase is known.

:::panel
I_{RY} = V_{RY}/Z_{RY}, I_{YB} = V_{YB}/Z_{YB}, I_{BR} = V_{BR}/Z_{BR}
I_{R} = I_{RY} − I_{BR}, I_{Y} = I_{YB} − I_{RY}, I_{B} = I_{BR} − I_{YB}
:::

The sum of the line currents is always zero: I_{R} + I_{Y} + I_{B} = 0.

:::fig Unbalanced delta load
type: draw
size: 460 146
circle 90.0 127.6 2 fill=white
text 80.0 125 "R" center bold size=7.6
line 93.0 127.6 300.0 127.6 navy
circle 90.0 80.6 2 fill=white
text 80.0 78 "Y" center bold size=7.6
pline 93.0 80.6 200.0 80.6 200.0 33.6 240.0 33.6 navy
circle 90.0 9.6 2 fill=white
text 80.0 7 "B" center bold size=7.6
pline 93.0 9.6 360.0 9.6 360.0 33.6 navy
line 300.0 127.6 277.0 91.6 navy
line 263.0 69.6 240.0 33.6 navy
poly 272.8 94.2 258.8 72.3 267.2 67 281.2 88.9 thin fill=cream
text 251.0 84 "Z_{RY}" center size=7.2
line 300.0 127.6 323.0 91.6 navy
line 337.0 69.6 360.0 33.6 navy
poly 318.8 88.9 332.8 67 341.2 72.3 327.2 94.2 thin fill=cream
text 349.0 84 "Z_{BR}" center size=7.2
line 240.0 33.6 287.0 33.6 navy
line 313.0 33.6 360.0 33.6 navy
poly 287.0 28.6 313.0 28.6 313.0 38.6 287.0 38.6 thin fill=cream
text 300.0 18 "Z_{YB}" center size=7.2
dot 300.0 127.6
dot 240.0 33.6
dot 360.0 33.6
arrow 130.0 127.6 142.0 127.6 red
text 136.0 134 "I_{R}" center bold size=7.2
arrow 130.0 80.6 142.0 80.6 red
text 136.0 87 "I_{Y}" center bold size=7.2
arrow 130.0 9.6 142.0 9.6 red
text 136.0 16 "I_{B}" center bold size=7.2
:::

:::note Example 1 (unbalanced delta)
A 400 V supply (sequence RYB, V_{RY} = 400∠0°) feeds a delta load with Z_{RY} = 20 Ω, Z_{YB} = (20 + j15) Ω and Z_{BR} = (16 − j12) Ω. Find the phase and line currents, P and Q.
I_{RY} = 400∠0°/20 = **20∠0° A** = 20 + j0
I_{YB} = 400∠−120°/25∠36.87° = **16∠−156.87° A** = −14.71 − j6.29
I_{BR} = 400∠120°/20∠−36.87° = **20∠156.87° A** = −18.39 + j7.86
I_{R} = I_{RY} − I_{BR} = 38.39 − j7.86 = **39.19∠−11.57° A**
I_{Y} = I_{YB} − I_{RY} = −34.71 − j6.29 = **35.28∠−169.74° A**
I_{B} = I_{BR} − I_{YB} = −3.68 + j14.14 = **14.61∠104.58° A**
P = 20^{2} × 20 + 16^{2} × 20 + 20^{2} × 16 = **19.52 kW**. Q = 16^{2} × 15 − 20^{2} × 12 = **−0.96 kvar** (leading).
:::

# 5.3 Unbalanced Star Load with Four Wires

The neutral wire connects the star point of the load with the star point of the supply. When it has no impedance, **every phase of the load has the full phase voltage**.

:::panel
I_{R} = V_{RN}/Z_{R}, I_{Y} = V_{YN}/Z_{Y}, I_{B} = V_{BN}/Z_{B}
I_{N} = I_{R} + I_{Y} + I_{B}
:::

:::fig Unbalanced star load with four wires
type: draw
size: 460 148
circle 90.0 129.6 2 fill=white
text 80.0 127 "R" center bold size=7.6
line 93.0 129.6 300.0 129.6 navy
circle 90.0 101.6 2 fill=white
text 80.0 99 "Y" center bold size=7.6
pline 93.0 101.6 214.0 101.6 214.0 33.6 244.0 33.6 navy
circle 90.0 9.6 2 fill=white
text 80.0 7 "B" center bold size=7.6
pline 93.0 9.6 356.0 9.6 356.0 33.6 navy
line 300.0 129.6 300.0 113.6 navy
line 300.0 87.6 300.0 71.6 navy
poly 295.0 113.6 295.0 87.6 305.0 87.6 305.0 113.6 thin fill=cream
text 286.0 98 "Z_{R}" center size=7.2
line 244.0 33.6 261.2 45.3 navy
line 282.8 59.9 300.0 71.6 navy
poly 264.1 41.2 285.6 55.8 279.9 64 258.4 49.4 thin fill=cream
text 263.0 61 "Z_{Y}" center size=7.2
line 300.0 71.6 317.2 59.9 navy
line 338.8 45.3 356.0 33.6 navy
poly 314.4 55.8 335.9 41.2 341.6 49.4 320.1 64 thin fill=cream
text 337.0 61 "Z_{B}" center size=7.2
dot 300.0 71.6
arrow 130.0 129.6 142.0 129.6 red
text 136.0 136 "I_{R}" center bold size=7.2
arrow 130.0 101.6 142.0 101.6 red
text 136.0 108 "I_{Y}" center bold size=7.2
arrow 130.0 9.6 142.0 9.6 red
text 136.0 16 "I_{B}" center bold size=7.2
circle 90.0 57.6 2 fill=white
text 80.0 55 "N" center bold size=7.6
pline 93.0 57.6 208.0 57.6 navy
arc 214.0 57.6 6 0 180 navy
pline 220.0 57.6 230.0 57.6 230.0 71.6 300.0 71.6 navy
arrow 142.0 57.6 130.0 57.6 red
text 136.0 64 "I_{N}" center bold size=7.2
:::

**Use of the neutral wire:** it carries the unbalanced current and keeps the phase voltages equal. No fuse and no switch may be put in the neutral wire alone. If it opens, one phase gets a voltage that is too high and lamps and devices can be destroyed.

:::note Example 2 (4-wire star load)
A supply with 230 V per phase feeds Z_{R} = 10 Ω, Z_{Y} = (8 + j6) Ω and Z_{B} = (6 − j8) Ω in star with neutral wire. Find the currents, P and Q.
I_{R} = 230∠0°/10 = **23∠0° A** = 23 + j0
I_{Y} = 230∠−120°/10∠36.87° = **23∠−156.87° A** = −21.15 − j9.03
I_{B} = 230∠120°/10∠−53.13° = **23∠173.13° A** = −22.83 + j2.75
I_{N} = sum = −20.99 − j6.28 = **21.91∠−163.33° A**
All currents have the same magnitude, but the neutral current is not zero, because the angles are different.
P = 23^{2}(10 + 8 + 6) = **12.70 kW**. Q = 23^{2}(6 − 8) = **−1.06 kvar**.
:::

# 5.4 Unbalanced Star Load with Three Wires

Without the neutral wire the star point N′ of the load has **not** the same potential as the neutral N of the supply. The voltage V_{N′N} is the **displacement of the neutral**. There are three methods.

:::fig Unbalanced star load with three wires: the star point N′ is not at the potential of N
type: draw
size: 460 148
circle 90.0 129.6 2 fill=white
text 80.0 127 "R" center bold size=7.6
line 93.0 129.6 300.0 129.6 navy
circle 90.0 101.6 2 fill=white
text 80.0 99 "Y" center bold size=7.6
pline 93.0 101.6 214.0 101.6 214.0 33.6 244.0 33.6 navy
circle 90.0 9.6 2 fill=white
text 80.0 7 "B" center bold size=7.6
pline 93.0 9.6 356.0 9.6 356.0 33.6 navy
line 300.0 129.6 300.0 113.6 navy
line 300.0 87.6 300.0 71.6 navy
poly 295.0 113.6 295.0 87.6 305.0 87.6 305.0 113.6 thin fill=cream
text 286.0 98 "Z_{R}" center size=7.2
line 244.0 33.6 261.2 45.3 navy
line 282.8 59.9 300.0 71.6 navy
poly 264.1 41.2 285.6 55.8 279.9 64 258.4 49.4 thin fill=cream
text 263.0 61 "Z_{Y}" center size=7.2
line 300.0 71.6 317.2 59.9 navy
line 338.8 45.3 356.0 33.6 navy
poly 314.4 55.8 335.9 41.2 341.6 49.4 320.1 64 thin fill=cream
text 337.0 61 "Z_{B}" center size=7.2
dot 300.0 71.6
arrow 130.0 129.6 142.0 129.6 red
text 136.0 136 "I_{R}" center bold size=7.2
arrow 130.0 101.6 142.0 101.6 red
text 136.0 108 "I_{Y}" center bold size=7.2
arrow 130.0 9.6 142.0 9.6 red
text 136.0 16 "I_{B}" center bold size=7.2
text 312.0 75 "N′" left bold size=7.6
:::

## 5.4.1 Method 1: node analysis (neutral displacement, Millman)

KCL at N′ with N as the reference: (V_{RN} − V_{N′N})Y_{R} + (V_{YN} − V_{N′N})Y_{Y} + (V_{BN} − V_{N′N})Y_{B} = 0. So

:::panel
V_{N′N} = (V_{RN}Y_{R} + V_{YN}Y_{Y} + V_{BN}Y_{B})/(Y_{R} + Y_{Y} + Y_{B})
I_{R} = (V_{RN} − V_{N′N})Y_{R} and in the same way for Y and B
:::

:::note Example 3 (three resistors)
240 V per phase, Z_{R} = 20 Ω, Z_{Y} = Z_{B} = 10 Ω, no neutral wire. Find the currents and the phase voltages.
Y_{R} = 0.05 S, Y_{Y} = Y_{B} = 0.1 S. Sum = 0.25 S.
Numerator: 240 × 0.05 + 0.1(240∠−120° + 240∠120°) = 12 − 24 = −12 A.
V_{N′N} = −12/0.25 = **−48 V**.
V_{RN′} = 240 + 48 = **288 V**. I_{R} = 288/20 = **14.4∠0° A**.
V_{YN′} = −120 − j207.8 + 48 = −72 − j207.8 = **220∠−109.1° V**. I_{Y} = **22∠−109.1° A**.
V_{BN′} = **220∠109.1° V**. I_{B} = **22∠109.1° A**.
Check: 14.4 + 2 × 22 cos 109.1° = 14.4 − 14.4 = 0 ✓
P = 14.4^{2} × 20 + 2 × 22^{2} × 10 = **13.82 kW**.
The phase with the greatest resistance has 288 V instead of 240 V.
:::

:::fig Displacement of the neutral in Example 3
type: draw
size: 460 130.8
pline 287.6 65.5 201.2 15.6 201.2 115.4 287.6 65.5 navy
line 230.0 65.5 287.6 65.5 dash
arrow 218.5 65.5 287.6 65.5 red
line 230.0 65.5 201.2 15.6 dash
arrow 218.5 65.5 201.2 15.6 red
line 230.0 65.5 201.2 115.4 dash
arrow 218.5 65.5 201.2 115.4 red
dot 230 65.5
dot 218.5 65.5
text 237 70.9 "N" center bold size=7.2
text 208.5 62.9 "N′" center bold size=7.2
text 296.6 62.9 "R" center bold size=7.4
text 194.2 7 "Y" center bold size=7.4
text 194.2 118.8 "B" center bold size=7.4
text 310 98.9 "dashed: phase voltages of the supply" left size=6.8
text 310 86.9 "red: phase voltages of the load" left size=6.8
:::

## 5.4.2 Method 2: mesh analysis

Take two mesh currents: I_{1} = I_{R} in the mesh R–Y and I_{2} = −I_{B} in the mesh Y–B:

(Z_{R} + Z_{Y})I_{1} − Z_{Y}I_{2} = V_{RY}

−Z_{Y}I_{1} + (Z_{Y} + Z_{B})I_{2} = V_{YB}

**I_{R} = I_{1}, I_{Y} = I_{2} − I_{1}, I_{B} = −I_{2}**

:::note Example 4 (mesh analysis)
Solve Example 3 with mesh analysis.
V_{RY} = 415.7∠30° = 360 + j207.8 V, V_{YB} = 415.7∠−90° = −j415.7 V.
30I_{1} − 10I_{2} = 360 + j207.8 and −10I_{1} + 20I_{2} = −j415.7.
Multiply the first by 2 and add: 50I_{1} = 720 + j415.7 − j415.7 = 720. **I_{R} = I_{1} = 14.4 A**.
I_{2} = (144 − j415.7)/20 = 7.2 − j20.78. **I_{B} = −I_{2} = −7.2 + j20.78 = 22∠109.1° A** ✓
I_{Y} = I_{2} − I_{1} = −7.2 − j20.78 = **22∠−109.1° A** ✓
:::

## 5.4.3 Method 3: star-delta transformation

The star load is changed into a delta: Z_{RY} = Z_{R} + Z_{Y} + Z_{R}Z_{Y}/Z_{B} and so on. The delta is solved as in 5.2. The line currents of the delta are the line currents of the star.

:::note Example 5 (lamp and capacitor)
200 V per phase, Z_{R} = 10 Ω, Z_{Y} = j10 Ω, Z_{B} = −j10 Ω, three wires. Find the currents.
Y_{R} = 0.1, Y_{Y} = −j0.1, Y_{B} = j0.1. Sum = 0.1 S.
Numerator: 20 + (−100 − j173.2)(−j0.1) + (−100 + j173.2)(j0.1) = 20 − 17.32 − 17.32 = −14.64 A.
V_{N′N} = **−146.4 V**. V_{RN′} = 346.4 V, I_{R} = **34.64∠0° A**.
V_{YN′} = 46.4 − j173.2 = 179.3∠−75° V, I_{Y} = **17.93∠−165° A**. I_{B} = **17.93∠165° A**.
P = 34.64^{2} × 10 = **12 kW**. The coil and the capacitor take equal and opposite reactive powers.
:::

# 5.5 Real and Reactive Power

For any load, balanced or not, the powers of the three phases are added:

:::panel
P = I_{R}^{2}R_{R} + I_{Y}^{2}R_{Y} + I_{B}^{2}R_{B} (W)
Q = I_{R}^{2}X_{R} + I_{Y}^{2}X_{Y} + I_{B}^{2}X_{B} (var), X_{C} with minus sign
S = P + jQ = V_{RN′}I_{R}* + V_{YN′}I_{Y}* + V_{BN′}I_{B}* (VA)
:::

## 5.5.1 Two-wattmeter method

Two wattmeters measure the total power of a **three-wire** load, **balanced or unbalanced**, star or delta. The current coils are in two lines. The voltage coils are connected from these lines to the third line.

:::fig Two-wattmeter method for a three-wire load
type: draw
size: 460 115
circle 80 96 2 fill=white
text 70 93.4 "R" center bold size=7.6
line 83 96 300 96 navy
circle 80 58 2 fill=white
text 70 55.4 "Y" center bold size=7.6
line 83 58 300 58 navy
circle 80 20 2 fill=white
text 70 17.4 "B" center bold size=7.6
line 83 20 300 20 navy
poly 300 10 360 10 360 106 300 106 thin fill=cream
text 330 60.4 "3-phase" center bold size=7
text 330 50.4 "load" center bold size=7
circle 180 96 13 fill=white
text 180 93.4 "W_{1}" center bold size=7.2
text 159 102.4 "M" center size=6.6
text 201 102.4 "L" center size=6.6
circle 180 20 13 fill=white
text 180 17.4 "W_{2}" center bold size=7.2
text 159 26.4 "M" center size=6.6
text 201 26.4 "L" center size=6.6
line 180 83 180 58 navy
line 180 33 180 58 navy
dot 180 58
:::

**Proof.** With W_{1} in line R and W_{2} in line B: w_{1} + w_{2} = i_{R}(v_{R} − v_{Y}) + i_{B}(v_{B} − v_{Y}) = v_{R}i_{R} + v_{B}i_{B} − v_{Y}(i_{R} + i_{B}). For three wires i_{R} + i_{B} = −i_{Y}. So w_{1} + w_{2} = v_{R}i_{R} + v_{Y}i_{Y} + v_{B}i_{B} = **total power**.

**Balanced load:** W_{1} = V_{L}I_{L} cos(30° − φ), W_{2} = V_{L}I_{L} cos(30° + φ):

:::panel
P = W_{1} + W_{2}, Q = √3(W_{1} − W_{2})
tan φ = √3(W_{1} − W_{2})/(W_{1} + W_{2})
:::

| Power factor (balanced load) | φ | Readings |
|---|---|---|
| 1 | 0° | W_{1} = W_{2} |
| 0.866 | 30° | W_{2} = W_{1}/2 |
| 0.5 | 60° | W_{2} = 0 |
| Less than 0.5 | > 60° | W_{2} negative |
| 0 | 90° | W_{2} = −W_{1} |

:::note Example 6 (two wattmeters, unbalanced load)
Find the readings for the load of Example 3 (W_{1} in line R, W_{2} in line B, voltage coils to line Y).
V_{RY} = 415.7∠30° V, I_{R} = 14.4∠0° A: W_{1} = 415.7 × 14.4 × cos 30° = **5184 W**.
V_{BY} = 415.7∠90° V, I_{B} = 22∠109.1° A: W_{2} = 415.7 × 22 × cos 19.1° = **8640 W**.
Sum = 13 824 W = total power of Example 3 ✓
:::

:::note Example 7 (two wattmeters, balanced load)
The readings are 5 kW and 2 kW for a balanced load at 400 V. Find P, Q, the power factor and the line current.
P = **7 kW**. Q = √3 × 3 = **5.20 kvar**. tan φ = 5.196/7 = 0.742, φ = 36.6°, **cos φ = 0.803**.
I_{L} = 7000/(√3 × 400 × 0.803) = **12.6 A**.
:::

# 5.6 Two-Port Networks

A **port** is a pair of terminals. The current that enters one terminal is equal to the current that leaves the other. A **two-port network** has an input port (1–1′) and an output port (2–2′). Examples: transformers, transmission lines, filters, amplifiers.

:::fig Two-port network with its voltages and currents
type: draw
size: 460 83
poly 175 7 285 7 285 77 175 77 thin fill=blue
text 230 44.4 "two-port" center bold size=7.6
text 230 33.4 "network" center bold size=7.6
circle 110 64 2 fill=white
circle 110 20 2 fill=white
line 113 64 175 64 navy
line 113 20 175 20 navy
text 100 61.4 "1" center bold size=7.4
text 100 17.4 "1′" center bold size=7.4
text 110 39.4 "V_{1}" center bold size=7.4
text 110 51.4 "+" center size=7.4
text 110 27.4 "−" center size=7.4
arrow 128 64 144 64 red
text 136 70.4 "I_{1}" center bold size=7.2
circle 350 64 2 fill=white
circle 350 20 2 fill=white
line 347 64 285 64 navy
line 347 20 285 20 navy
text 360 61.4 "2" center bold size=7.4
text 360 17.4 "2′" center bold size=7.4
text 350 39.4 "V_{2}" center bold size=7.4
text 350 51.4 "+" center size=7.4
text 350 27.4 "−" center size=7.4
arrow 332 64 316 64 red
text 324 70.4 "I_{2}" center bold size=7.2
:::

There are four variables: V_{1}, I_{1}, V_{2}, I_{2}. **Both currents are positive when they enter the network.** Two variables are independent, the other two depend on them. The network has no independent sources inside.

| Parameters | Express | In terms of | Equations |
|---|---|---|---|
| **Z** (open-circuit impedance) | V_{1}, V_{2} | I_{1}, I_{2} | V_{1} = Z_{11}I_{1} + Z_{12}I_{2}, V_{2} = Z_{21}I_{1} + Z_{22}I_{2} |
| **Y** (short-circuit admittance) | I_{1}, I_{2} | V_{1}, V_{2} | I_{1} = Y_{11}V_{1} + Y_{12}V_{2}, I_{2} = Y_{21}V_{1} + Y_{22}V_{2} |
| **ABCD** (transmission) | V_{1}, I_{1} | V_{2}, −I_{2} | V_{1} = AV_{2} − BI_{2}, I_{1} = CV_{2} − DI_{2} |

**Reciprocal network:** source and meter can be exchanged without a change of the reading (networks of R, L, C, transformers). **Symmetrical network:** the two ports can be exchanged.

| Condition | Z | Y | ABCD |
|---|---|---|---|
| Reciprocity | Z_{12} = Z_{21} | Y_{12} = Y_{21} | AD − BC = 1 |
| Symmetry | Z_{11} = Z_{22} | Y_{11} = Y_{22} | A = D |

# 5.7 Open-Circuit Impedance (Z) Parameters

One port is left **open** (current zero):

| Output open (I_{2} = 0) | Input open (I_{1} = 0) |
|---|---|
| Z_{11} = V_{1}/I_{1} (input impedance) | Z_{12} = V_{1}/I_{2} (reverse transfer impedance) |
| Z_{21} = V_{2}/I_{1} (forward transfer impedance) | Z_{22} = V_{2}/I_{2} (output impedance) |

:::fig T-network and π-network
type: draw
size: 460 104
pline 40.0 83.6 68.0 83.6 navy
pline 92.0 83.6 120.0 83.6 navy
poly 68.0 78.6 92.0 78.6 92.0 88.6 68.0 88.6 thin fill=cream
text 80.0 92 "Z_{a}" center size=7.2
pline 120.0 83.6 148.0 83.6 navy
pline 172.0 83.6 200.0 83.6 navy
poly 148.0 78.6 172.0 78.6 172.0 88.6 148.0 88.6 thin fill=cream
text 160.0 92 "Z_{b}" center size=7.2
pline 120.0 83.6 120.0 67.6 navy
pline 120.0 43.6 120.0 27.6 navy
poly 115.0 67.6 115.0 43.6 125.0 43.6 125.0 67.6 thin fill=cream
text 108.0 53 "Z_{c}" right size=7.2
pline 40.0 27.6 120.0 27.6 200.0 27.6 navy
circle 40.0 83.6 2 fill=white
text 35.0 81 "1" right size=7.2
circle 40.0 27.6 2 fill=white
text 35.0 25 "1′" right size=7.2
circle 200.0 83.6 2 fill=white
text 205.0 81 "2" left size=7.2
circle 200.0 27.6 2 fill=white
text 205.0 25 "2′" left size=7.2
dot 120.0 83.6
dot 120.0 27.6
pline 310.0 83.6 338.0 83.6 navy
pline 362.0 83.6 390.0 83.6 navy
poly 338.0 78.6 362.0 78.6 362.0 88.6 338.0 88.6 thin fill=cream
text 350.0 92 "Y_{C}" center size=7.2
pline 310.0 83.6 310.0 67.6 navy
pline 310.0 43.6 310.0 27.6 navy
poly 305.0 67.6 305.0 43.6 315.0 43.6 315.0 67.6 thin fill=cream
text 323.0 53 "Y_{A}" left size=7.2
pline 390.0 83.6 390.0 67.6 navy
pline 390.0 43.6 390.0 27.6 navy
poly 385.0 67.6 385.0 43.6 395.0 43.6 395.0 67.6 thin fill=cream
text 377.0 53 "Y_{B}" right size=7.2
pline 270.0 83.6 310.0 83.6 navy
pline 390.0 83.6 430.0 83.6 navy
pline 270.0 27.6 310.0 27.6 390.0 27.6 430.0 27.6 navy
circle 270.0 83.6 2 fill=white
text 265.0 81 "1" right size=7.2
circle 270.0 27.6 2 fill=white
text 265.0 25 "1′" right size=7.2
circle 430.0 83.6 2 fill=white
text 435.0 81 "2" left size=7.2
circle 430.0 27.6 2 fill=white
text 435.0 25 "2′" left size=7.2
dot 310.0 83.6
dot 310.0 27.6
dot 390.0 83.6
dot 390.0 27.6
text 120.0 7 "T-network" center bold size=7
text 350.0 7 "π-network" center bold size=7
:::

**T-network** with Z_{a} (series, port 1), Z_{b} (series, port 2), Z_{c} (shunt):

:::panel
Z_{11} = Z_{a} + Z_{c}, Z_{22} = Z_{b} + Z_{c}, Z_{12} = Z_{21} = Z_{c}
:::

:::note Example 8 (Z parameters of a T-network)
Z_{a} = 2 Ω, Z_{b} = 6 Ω, Z_{c} = 4 Ω. Find the Z parameters.
Output open: Z_{11} = 2 + 4 = **6 Ω**. V_{2} = 4I_{1}, so Z_{21} = **4 Ω**.
Input open: Z_{22} = 6 + 4 = **10 Ω**. V_{1} = 4I_{2}, so Z_{12} = **4 Ω**.
Z_{12} = Z_{21}: reciprocal. Z_{11} ≠ Z_{22}: not symmetrical.
:::

:::note Example 9 (network with a dependent source)
A T-network has Z_{a} = 2 Ω, Z_{c} = 4 Ω and in the output branch 3 Ω in series with a dependent voltage source 2I_{1} (it increases V_{2}). Find the Z parameters.
V_{1} = 2I_{1} + 4(I_{1} + I_{2}) = 6I_{1} + 4I_{2}. V_{2} = 3I_{2} + 2I_{1} + 4(I_{1} + I_{2}) = 6I_{1} + 7I_{2}.
**Z_{11} = 6, Z_{12} = 4, Z_{21} = 6, Z_{22} = 7 Ω**. Z_{12} ≠ Z_{21}: the network is not reciprocal because of the dependent source.
:::

# 5.8 Short-Circuit Admittance (Y) Parameters

One port is **short-circuited** (voltage zero):

| Output shorted (V_{2} = 0) | Input shorted (V_{1} = 0) |
|---|---|
| Y_{11} = I_{1}/V_{1} | Y_{12} = I_{1}/V_{2} |
| Y_{21} = I_{2}/V_{1} | Y_{22} = I_{2}/V_{2} |

**π-network** with Y_{A} (shunt, port 1), Y_{B} (shunt, port 2), Y_{C} (series):

:::panel
Y_{11} = Y_{A} + Y_{C}, Y_{22} = Y_{B} + Y_{C}, Y_{12} = Y_{21} = −Y_{C}
:::

:::note Example 10 (Y parameters of a π-network)
The shunt resistances are 2 Ω (port 1) and 4 Ω (port 2), the series resistance is 4 Ω. Find the Y parameters.
Y_{A} = 0.5 S, Y_{B} = 0.25 S, Y_{C} = 0.25 S.
**Y_{11} = 0.75 S, Y_{22} = 0.5 S, Y_{12} = Y_{21} = −0.25 S**.
:::

**Z and Y** are inverse matrices. With ΔZ = Z_{11}Z_{22} − Z_{12}Z_{21}:

:::panel
Y_{11} = Z_{22}/ΔZ, Y_{12} = −Z_{12}/ΔZ, Y_{21} = −Z_{21}/ΔZ, Y_{22} = Z_{11}/ΔZ
Z_{11} = Y_{22}/ΔY, Z_{12} = −Y_{12}/ΔY, Z_{21} = −Y_{21}/ΔY, Z_{22} = Y_{11}/ΔY
:::

:::note Example 11 (Z from Y)
Find the Z parameters of the π-network of Example 10.
ΔY = 0.75 × 0.5 − 0.25^{2} = 0.3125.
Z_{11} = 0.5/0.3125 = **1.6 Ω**, Z_{22} = 0.75/0.3125 = **2.4 Ω**, Z_{12} = Z_{21} = 0.25/0.3125 = **0.8 Ω**.
Check: Z_{11} = 2 ∥ (4 + 4) = 16/10 = 1.6 Ω ✓
:::

# 5.9 Transmission (ABCD) Parameters

They give the input quantities from the output quantities. They are used for **transmission lines** and for networks in **cascade**.

| Output open (I_{2} = 0) | Output shorted (V_{2} = 0) |
|---|---|
| A = V_{1}/V_{2} (no unit) | B = −V_{1}/I_{2} (Ω) |
| C = I_{1}/V_{2} (S) | D = −I_{1}/I_{2} (no unit) |

**From the Z parameters:**

:::panel
A = Z_{11}/Z_{21}, B = ΔZ/Z_{21}, C = 1/Z_{21}, D = Z_{22}/Z_{21}
:::

**From the Y parameters:** A = −Y_{22}/Y_{21}, B = −1/Y_{21}, C = −ΔY/Y_{21}, D = −Y_{11}/Y_{21}.

**Proof of AD − BC = 1:** AD − BC = [Z_{11}Z_{22} − (Z_{11}Z_{22} − Z_{12}Z_{21})]/Z_{21}^{2} = Z_{12}/Z_{21}. For a reciprocal network Z_{12} = Z_{21}, so the result is 1.

| Simple network | A | B | C | D |
|---|---|---|---|---|
| Series impedance Z | 1 | Z | 0 | 1 |
| Shunt admittance Y | 1 | 0 | Y | 1 |

:::note Example 12 (ABCD of a T-network)
Find the ABCD parameters of the T-network of Example 8.
ΔZ = 6 × 10 − 4 × 4 = 44.
A = 6/4 = **1.5**, B = 44/4 = **11 Ω**, C = 1/4 = **0.25 S**, D = 10/4 = **2.5**.
Check: AD − BC = 3.75 − 2.75 = 1 ✓
:::

## 5.9.1 Connection of two-ports

| Connection | Rule |
|---|---|
| Series | Z parameters are added |
| Parallel | Y parameters are added |
| **Cascade** (output of the first to the input of the second) | ABCD matrices are **multiplied** |

:::note Example 13 (cascade)
Find the ABCD parameters of the same T-network as a cascade of a series 2 Ω, a shunt 4 Ω and a series 6 Ω.
[1, 2; 0, 1] × [1, 0; 0.25, 1] = [1.5, 2; 0.25, 1].
[1.5, 2; 0.25, 1] × [1, 6; 0, 1] = [1.5, 9 + 2; 0.25, 1.5 + 1] = **[1.5, 11; 0.25, 2.5]** ✓
:::

:::note Example 14 (measurement)
Tests on a two-port give: output open: V_{1} = 20 V, I_{1} = 2 A, V_{2} = 10 V. Input open: V_{2} = 15 V, I_{2} = 3 A, V_{1} = 15 V. Find Z and ABCD.
Z_{11} = 20/2 = **10 Ω**, Z_{21} = 10/2 = **5 Ω**, Z_{22} = 15/3 = **5 Ω**, Z_{12} = 15/3 = **5 Ω**.
ΔZ = 50 − 25 = 25. A = 10/5 = **2**, B = 25/5 = **5 Ω**, C = **0.2 S**, D = 5/5 = **1**. AD − BC = 2 − 1 = 1 ✓
:::

:::note Example 15 (symmetrical lattice)
A lattice network has Z_{a} = 2 Ω in the two series arms and Z_{b} = 6 Ω in the two diagonal arms. Find the Z parameters.
Output open: two parallel paths of (Z_{a} + Z_{b}): Z_{11} = (Z_{a} + Z_{b})/2 = **4 Ω** = Z_{22}.
V_{2} = (I_{1}/2)Z_{b} − (I_{1}/2)Z_{a}: Z_{21} = (Z_{b} − Z_{a})/2 = **2 Ω** = Z_{12}.
:::

:::fig Lattice network of Example 15 (the diagonal arms do not touch each other)
type: draw
size: 460 115
line 130 93.6 217 93.6 navy
line 243 93.6 330 93.6 navy
poly 217.0 88.6 243.0 88.6 243.0 98.6 217.0 98.6 thin fill=cream
text 230 103 "Z_{a}" center size=7.2
line 130 21.6 217 21.6 navy
line 243 21.6 330 21.6 navy
poly 217.0 16.6 243.0 16.6 243.0 26.6 217.0 26.6 thin fill=cream
text 230 7 "Z_{a}" center size=7.2
line 130 93.6 330 21.6 navy
line 130 21.6 330 93.6 navy
line 130 93.6 155.8 84.3 navy
line 180.2 75.5 206 66.2 navy
poly 154.1 79.6 178.5 70.8 181.9 80.2 157.5 89 thin fill=cream
text 173 63.3 "Z_{b}" center size=7.2
line 130 21.6 155.8 30.9 navy
line 180.2 39.7 206 49 navy
poly 157.5 26.2 181.9 35 178.5 44.4 154.1 35.6 thin fill=cream
text 173 46.7 "Z_{b}" center size=7.2
circle 130 93.6 2 fill=white
text 120 91 "1" center bold size=7.4
circle 130 21.6 2 fill=white
text 120 19 "1′" center bold size=7.4
circle 330 93.6 2 fill=white
text 340 91 "2" center bold size=7.4
circle 330 21.6 2 fill=white
text 340 19 "2′" center bold size=7.4
:::

# 5.10 Practice (with answers)

:::panel
1. The phase voltage of a star system is 230 V. Find the line voltage. (**398 V**)
2. I_{R} = 10∠0°, I_{Y} = 10∠−120°, I_{B} = 5∠120° A in a 4-wire system. Find I_{N}. (**5∠−60° A**)
3. Wattmeters: 3 kW and 3 kW. Find the power factor. (**1**)
4. Wattmeters: 4 kW and −1 kW. Find P and Q. (**3 kW, 8.66 kvar**)
5. Which load does not need a neutral wire? (**balanced load**)
6. T-network with 5, 5 and 10 Ω (shunt). Find Z_{11} and Z_{12}. (**15 Ω, 10 Ω**)
7. π-network with three resistors of 1 Ω. Find Y_{11} and Y_{12}. (**2 S, −1 S**)
8. A = 2, B = 6 Ω, D = 2, reciprocal. Find C. (**0.5 S**)
9. Which parameters are used for a cascade? (**ABCD parameters**)
10. Condition for a symmetrical network with Z parameters? (**Z_{11} = Z_{22}**)
:::

# 5.11 Quick Revision

:::panel
**Delta:** phase currents from the line voltages; I_{R} = I_{RY} − I_{BR}.
**4-wire star:** each phase alone; I_{N} = I_{R} + I_{Y} + I_{B}.
**3-wire star:** V_{N′N} = ΣVY/ΣY, or two mesh equations, or star-delta.
**Power:** P = ΣI^{2}R, Q = ΣI^{2}X.
**Two wattmeters:** P = W_{1} + W_{2}, Q = √3(W_{1} − W_{2}) (balanced).
**Z:** open one port. **Y:** short one port. **ABCD:** V_{1} = AV_{2} − BI_{2}, I_{1} = CV_{2} − DI_{2}.
**Reciprocal:** Z_{12} = Z_{21}, Y_{12} = Y_{21}, AD − BC = 1. **Symmetrical:** Z_{11} = Z_{22}, Y_{11} = Y_{22}, A = D.
**T:** Z_{12} = shunt impedance. **π:** Y_{12} = −series admittance.
:::

# 5.12 Important Exam Questions

:::panel
1. What is an unbalanced load? What is the use of the neutral wire?
2. Find the phase currents, line currents and power of an unbalanced delta load.
3. Find the line currents and the neutral current of an unbalanced 4-wire star load.
4. Derive the displacement voltage of the neutral for a 3-wire star load. Find the currents of a given load.
5. Solve a 3-wire star load with mesh analysis.
6. Show that two wattmeters measure the power of any three-wire load. Derive tan φ for a balanced load.
7. Define Z parameters and find them for a T-network.
8. Define Y parameters and find them for a π-network.
9. Define ABCD parameters. Show that AD − BC = 1 for a reciprocal network.
10. Express the Y and the ABCD parameters in terms of the Z parameters.
11. State the conditions of reciprocity and symmetry for Z, Y and ABCD parameters.
12. Find the parameters of a network with a dependent source.
:::
