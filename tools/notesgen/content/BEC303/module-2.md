---
code: BEC303
subject: Electronic Principles and Circuits
scheme: VTU 2022 Scheme
module: 2
title: MOSFET Biasing and Amplifiers
syllabus: MOSFET. Biasing in MOS amplifier circuits: fixing VGS, fixing VG, drain-to-gate feedback resistor. Small-signal operation and modelling: the DC bias point, signal current in the drain, voltage gain, small-signal equivalent circuit models, transconductance, the T equivalent circuit model. MOSFET amplifier configurations: basic configurations, characterizing amplifiers, CS amplifier with and without source resistance, the common-gate amplifier, source follower.
---

# 2.1 The MOSFET: a Short Review

:::fig Enhancement-type NMOS transistor: structure, symbol and characteristics
type: draw
size: 460 133
poly 14.0 39.6 140.0 39.6 140.0 83.6 14.0 83.6 thin fill=pink
poly 24.0 65.6 54.0 65.6 54.0 83.6 24.0 83.6 thin fill=blue
poly 100.0 65.6 130.0 65.6 130.0 83.6 100.0 83.6 thin fill=blue
poly 50.0 83.6 104.0 83.6 104.0 89.6 50.0 89.6 thin fill=cream
poly 50.0 89.6 104.0 89.6 104.0 95.6 50.0 95.6 thin fill=grey
text 39.0 72 "n^{+}" center bold size=7
text 115.0 72 "n^{+}" center bold size=7
text 77.0 49 "p-type substrate (body B)" center size=7
poly 54.0 79.6 100.0 79.6 100.0 83.6 54.0 83.6 thin fill=green
pline 39.0 83.6 39.0 113.6 navy
pline 77.0 95.6 77.0 113.6 navy
pline 115.0 83.6 115.0 113.6 navy
pline 77.0 39.6 77.0 29.6 navy
text 39.0 118 "source S" center size=7
text 77.0 118 "gate G" center size=7
text 115.0 118 "drain D" center size=7
text 77.0 20 "B" center size=7
line 102.0 86.6 150.0 105.6 thin
dot 102.0 86.6
text 153.0 103 "SiO_{2}" left size=6.8
line 90.0 81.6 150.0 91.6 thin
dot 90.0 81.6
text 153.0 89 "channel" left size=6.8
text 77.0 7 "structure" center bold size=7
circle 219.0 73.6 14.5 thin fill=cream
line 204.0 73.6 214.0 73.6 navy
line 214.0 66.6 214.0 80.6 navy
line 217.4 65.6 217.4 69.6 thick
line 217.4 71.6 217.4 75.6 thick
line 217.4 77.6 217.4 81.6 thick
line 217.4 79.6 226.0 79.6 navy
line 226.0 79.6 226.0 84.6 navy
line 217.4 67.6 226.0 67.6 navy
line 226.0 62.6 226.0 67.6 navy
line 226.0 73.6 226.0 67.6 navy
arrow 226.0 73.6 217.8 73.6 navy
pline 226.0 84.6 226.0 101.6 navy
pline 226.0 62.6 226.0 45.6 navy
text 226.0 106 "D" center size=7.2
text 226.0 36 "S" center size=7.2
text 200.0 71 "G" right size=7.2
text 214.0 7 "symbol" center bold size=7
arrow 290.0 33.6 440.0 33.6 navy
arrow 290.0 33.6 290.0 125.6 navy
text 440.0 22 "v_{DS}" right size=7
text 294.0 121 "i_{D}" left size=7
pline 290.0 33.6 291.8 34.6 293.6 35.5 295.4 36.4 297.2 37.2 299.0 38 300.8 38.7 302.6 39.4 304.4 40 306.2 40.6 308.0 41.1 309.8 41.6 311.6 42 313.4 42.4 315.2 42.7 317.0 43 318.8 43.2 320.6 43.4 322.4 43.5 324.2 43.6 326.0 43.6 418.0 44.2 red
pline 290.0 33.6 292.7 35.8 295.4 37.9 298.1 39.8 300.8 41.7 303.5 43.4 306.2 45.1 308.9 46.6 311.6 48 314.3 49.3 317.0 50.5 319.7 51.5 322.4 52.5 325.1 53.3 327.8 54.1 330.5 54.7 333.2 55.2 335.9 55.6 338.6 55.9 341.3 56 344.0 56.1 418.0 57.5 red
pline 290.0 33.6 293.6 37.5 297.2 41.2 300.8 44.7 304.4 48 308.0 51.1 311.6 54 315.2 56.7 318.8 59.2 322.4 61.5 326.0 63.6 329.6 65.5 333.2 67.2 336.8 68.7 340.4 70 344.0 71.1 347.6 72 351.2 72.7 354.8 73.2 358.4 73.5 362.0 73.6 418.0 76 red
pline 290.0 33.6 294.3 33.7 298.6 34.2 303.0 34.9 307.3 35.9 311.6 37.2 315.9 38.8 320.2 40.7 324.6 42.8 328.9 45.3 333.2 48 337.5 51 341.8 54.3 346.2 57.9 350.5 61.8 354.8 66 359.1 70.5 363.4 75.2 367.8 80.3 372.1 85.6 dash
text 388.0 81 "saturation" center size=6.8
text 317.0 95 "triode" center size=6.8
text 362.0 7 "drain characteristics" center bold size=7
:::

The **metal-oxide-semiconductor field-effect transistor (MOSFET)** is controlled by the **voltage** of the gate. The gate is insulated by a thin layer of SiO_{2}, so the gate current is zero.

**Working (NMOS, enhancement type):** without gate voltage there is no path between source and drain. When v_{GS} is larger than the **threshold voltage V_{t}**, electrons collect below the oxide and form an **n-channel**. The voltage above the threshold is the **overdrive voltage v_{OV} = v_{GS} − V_{t}**.

| Region | Condition | Drain current |
|---|---|---|
| **Cutoff** | v_{GS} < V_{t} | i_{D} = 0 |
| **Triode** | v_{DS} < v_{OV} | i_{D} = k_{n}[v_{OV}v_{DS} − ½v_{DS}^{2}] |
| **Saturation** | v_{DS} ≥ v_{OV} | **i_{D} = ½k_{n}v_{OV}^{2}** |

**k_{n} = µ_{n}C_{ox}(W/L)** (A/V^{2}). µ_{n} is the mobility, C_{ox} the oxide capacitance per area, W and L the width and length of the channel. Amplifiers work in **saturation**.

In a real device the current grows a little with v_{DS}: i_{D} = ½k_{n}v_{OV}^{2}(1 + λv_{DS}). This is described by the **output resistance r_{o} = V_{A}/I_{D}** (V_{A} is the Early voltage).

# 2.2 Biasing by Fixing V_{GS}

**Biasing** sets a stable drain current I_{D} and a drain voltage that keeps the transistor in saturation for all signals.

The simplest idea is to fix the gate-to-source voltage by a divider: I_{D} = ½µ_{n}C_{ox}(W/L)(V_{GS} − V_{t})^{2}.

**This is not a good way.** V_{t}, C_{ox} and W/L are different in devices of the same type, and V_{t} and µ_{n} also change with temperature. The same V_{GS} gives very different currents.

:::fig Two devices of the same type: large and small change of the drain current
type: draw
size: 460 137
arrow 40.0 33.6 200.0 33.6 navy
arrow 40.0 33.6 40.0 129.6 navy
text 200.0 22 "v_{GS}" right size=7
text 44.0 125 "i_{D}" left size=7
pline 40.0 33.6 42.0 33.6 44.0 33.6 46.0 33.6 48.0 33.6 50.0 33.6 52.0 33.6 54.0 33.6 56.0 33.6 58.0 33.6 60.0 33.6 62.0 33.6 64.0 33.6 66.0 33.6 68.0 33.6 70.0 33.6 72.0 33.6 74.0 33.6 76.0 33.6 78.0 33.6 80.0 33.7 82.0 34.1 84.0 34.7 86.0 35.5 88.0 36.6 90.0 37.9 92.0 39.5 94.0 41.3 96.0 43.3 98.0 45.6 100.0 48.1 102.0 50.9 104.0 53.9 106.0 57.1 108.0 60.6 110.0 64.3 112.0 68.3 114.0 72.5 116.0 76.9 118.0 81.6 120.0 86.5 122.0 91.7 124.0 97.1 126.0 102.7 128.0 108.6 130.0 114.7 132.0 121.1 red
pline 40.0 33.6 42.0 33.6 44.0 33.6 46.0 33.6 48.0 33.6 50.0 33.6 52.0 33.6 54.0 33.6 56.0 33.6 58.0 33.6 60.0 33.6 62.0 33.6 64.0 33.6 66.0 33.6 68.0 33.6 70.0 33.6 72.0 33.6 74.0 33.6 76.0 33.6 78.0 33.6 80.0 33.6 82.0 33.6 84.0 33.6 86.0 33.6 88.0 33.6 90.0 33.6 92.0 33.6 94.0 33.6 96.0 33.6 98.0 33.6 100.0 33.7 102.0 33.9 104.0 34.3 106.0 34.8 108.0 35.5 110.0 36.3 112.0 37.3 114.0 38.5 116.0 39.8 118.0 41.2 120.0 42.8 122.0 44.5 124.0 46.4 126.0 48.5 128.0 50.7 130.0 53.1 132.0 55.6 134.0 58.2 136.0 61 138.0 64 140.0 67.1 142.0 70.4 144.0 73.8 146.0 77.4 148.0 81.1 150.0 85 152.0 89 154.0 93.2 156.0 97.5 158.0 102 160.0 106.6 162.0 111.4 164.0 116.4 166.0 121.5 blue
text 132.0 125 "device 1" right size=6.8
text 171.0 121 "device 2" left size=6.8
line 124.0 33.6 124.0 105.1 hidden
dot 124.0 97.1
line 40.0 97.1 124.0 97.1 cons
text 36.0 94.5 "I_{D1}" right size=7
dot 124.0 46.4
line 40.0 46.4 124.0 46.4 cons
text 36.0 43.8 "I_{D2}" right size=7
text 120.0 7 "fixing V_{GS}" center bold size=7
arrow 270.0 33.6 430.0 33.6 navy
arrow 270.0 33.6 270.0 129.6 navy
text 430.0 22 "v_{GS}" right size=7
text 274.0 125 "i_{D}" left size=7
pline 270.0 33.6 272.0 33.6 274.0 33.6 276.0 33.6 278.0 33.6 280.0 33.6 282.0 33.6 284.0 33.6 286.0 33.6 288.0 33.6 290.0 33.6 292.0 33.6 294.0 33.6 296.0 33.6 298.0 33.6 300.0 33.6 302.0 33.6 304.0 33.6 306.0 33.6 308.0 33.6 310.0 33.7 312.0 34.1 314.0 34.7 316.0 35.5 318.0 36.6 320.0 37.9 322.0 39.5 324.0 41.3 326.0 43.3 328.0 45.6 330.0 48.1 332.0 50.9 334.0 53.9 336.0 57.1 338.0 60.6 340.0 64.3 342.0 68.3 344.0 72.5 346.0 76.9 348.0 81.6 350.0 86.5 352.0 91.7 354.0 97.1 356.0 102.7 358.0 108.6 360.0 114.7 362.0 121.1 red
pline 270.0 33.6 272.0 33.6 274.0 33.6 276.0 33.6 278.0 33.6 280.0 33.6 282.0 33.6 284.0 33.6 286.0 33.6 288.0 33.6 290.0 33.6 292.0 33.6 294.0 33.6 296.0 33.6 298.0 33.6 300.0 33.6 302.0 33.6 304.0 33.6 306.0 33.6 308.0 33.6 310.0 33.6 312.0 33.6 314.0 33.6 316.0 33.6 318.0 33.6 320.0 33.6 322.0 33.6 324.0 33.6 326.0 33.6 328.0 33.6 330.0 33.7 332.0 33.9 334.0 34.3 336.0 34.8 338.0 35.5 340.0 36.3 342.0 37.3 344.0 38.5 346.0 39.8 348.0 41.2 350.0 42.8 352.0 44.5 354.0 46.4 356.0 48.5 358.0 50.7 360.0 53.1 362.0 55.6 364.0 58.2 366.0 61 368.0 64 370.0 67.1 372.0 70.4 374.0 73.8 376.0 77.4 378.0 81.1 380.0 85 382.0 89 384.0 93.2 386.0 97.5 388.0 102 390.0 106.6 392.0 111.4 394.0 116.4 396.0 121.5 blue
text 362.0 125 "device 1" right size=6.8
text 401.0 121 "device 2" left size=6.8
line 290.0 100 420.0 53.2 gold
text 290.0 104.4 "slope −1/R_{S}" left size=6.8
dot 348.0 81.6
line 270.0 81.6 348.0 81.6 cons
text 266.0 79 "I_{D1}" right size=7
dot 373.0 72.1
line 270.0 72.1 373.0 72.1 cons
text 266.0 69.5 "I_{D2}" right size=7
text 350.0 7 "fixing V_{G} with R_{S}" center bold size=7
:::

:::note Example 1 (fixing V_{GS})
A device with k_{n} = 0.8 mA/V^{2} and V_{t} = 1 V is biased with V_{GS} = 2 V. It is replaced by a device with V_{t} = 1.5 V. Find both currents.
I_{D1} = ½ × 0.8 × (2 − 1)^{2} = **0.4 mA**. I_{D2} = ½ × 0.8 × (0.5)^{2} = **0.1 mA**. The current falls by 75 %.
:::

# 2.3 Biasing by Fixing V_{G} and Connecting a Source Resistance

:::fig Bias circuits of discrete MOS amplifiers
type: draw
size: 460 156
circle 85.0 81.6 14.5 thin fill=cream
line 70.0 81.6 80.0 81.6 navy
line 80.0 74.6 80.0 88.6 navy
line 83.4 73.6 83.4 77.6 thick
line 83.4 79.6 83.4 83.6 thick
line 83.4 85.6 83.4 89.6 thick
line 83.4 87.6 92.0 87.6 navy
line 92.0 87.6 92.0 92.6 navy
line 83.4 75.6 92.0 75.6 navy
line 92.0 70.6 92.0 75.6 navy
line 92.0 81.6 92.0 75.6 navy
arrow 92.0 81.6 83.8 81.6 navy
line 86.0 139.6 98.0 139.6 thick
text 92.0 144 "+V_{DD}" center bold size=7.2
pline 30.0 139.6 92.0 139.6 navy
pline 30.0 139.6 30.0 123.6 33.6 121.4 26.4 117.1 33.6 112.8 26.4 108.4 33.6 104.1 26.4 99.8 30.0 97.6 30.0 81.6 navy
text 18.0 108 "R_{G1}" right size=7.2
pline 30.0 81.6 30.0 71.6 33.6 69.4 26.4 65.1 33.6 60.8 26.4 56.4 33.6 52.1 26.4 47.8 30.0 45.6 30.0 35.6 navy
text 18.0 56 "R_{G2}" right size=7.2
pline 30.0 81.6 70.0 81.6 navy
dot 30.0 81.6
pline 92.0 139.6 92.0 129.1 95.6 126.9 88.4 122.6 95.6 118.3 88.4 113.9 95.6 109.6 88.4 105.3 92.0 103.1 92.0 92.6 navy
text 104.0 113.5 "R_{D}" left size=7.2
pline 92.0 70.6 92.0 66.1 95.6 63.9 88.4 59.6 95.6 55.3 88.4 50.9 95.6 46.6 88.4 42.3 92.0 40.1 92.0 35.6 navy
text 104.0 50.5 "R_{S}" left size=7.2
line 23.0 29.6 37.0 29.6 navy
line 25.5 26.6 34.5 26.6 navy
line 28.0 23.6 32.0 23.6 navy
line 30.0 35.6 30.0 29.6 navy
line 85.0 29.6 99.0 29.6 navy
line 87.5 26.6 96.5 26.6 navy
line 90.0 23.6 94.0 23.6 navy
line 92.0 35.6 92.0 29.6 navy
dot 92.0 139.6
text 62.0 7 "one supply" center bold size=7
circle 225.0 81.6 14.5 thin fill=cream
line 210.0 81.6 220.0 81.6 navy
line 220.0 74.6 220.0 88.6 navy
line 223.4 73.6 223.4 77.6 thick
line 223.4 79.6 223.4 83.6 thick
line 223.4 85.6 223.4 89.6 thick
line 223.4 87.6 232.0 87.6 navy
line 232.0 87.6 232.0 92.6 navy
line 223.4 75.6 232.0 75.6 navy
line 232.0 70.6 232.0 75.6 navy
line 232.0 81.6 232.0 75.6 navy
arrow 232.0 81.6 223.8 81.6 navy
line 226.0 139.6 238.0 139.6 thick
text 232.0 144 "+V_{DD}" center bold size=7.2
line 226.0 35.6 238.0 35.6 thick
text 232.0 25 "−V_{SS}" center bold size=7.2
pline 172.0 81.6 172.0 71.6 175.6 69.4 168.4 65.1 175.6 60.8 168.4 56.4 175.6 52.1 168.4 47.8 172.0 45.6 172.0 35.6 navy
text 160.0 56 "R_{G}" right size=7.2
pline 172.0 81.6 210.0 81.6 navy
pline 232.0 139.6 232.0 129.1 235.6 126.9 228.4 122.6 235.6 118.3 228.4 113.9 235.6 109.6 228.4 105.3 232.0 103.1 232.0 92.6 navy
text 244.0 113.5 "R_{D}" left size=7.2
pline 232.0 70.6 232.0 66.1 235.6 63.9 228.4 59.6 235.6 55.3 228.4 50.9 235.6 46.6 228.4 42.3 232.0 40.1 232.0 35.6 navy
text 244.0 50.5 "R_{S}" left size=7.2
line 165.0 29.6 179.0 29.6 navy
line 167.5 26.6 176.5 26.6 navy
line 170.0 23.6 174.0 23.6 navy
line 172.0 35.6 172.0 29.6 navy
text 206.0 7 "two supplies" center bold size=7
circle 365.0 81.6 14.5 thin fill=cream
line 350.0 81.6 360.0 81.6 navy
line 360.0 74.6 360.0 88.6 navy
line 363.4 73.6 363.4 77.6 thick
line 363.4 79.6 363.4 83.6 thick
line 363.4 85.6 363.4 89.6 thick
line 363.4 87.6 372.0 87.6 navy
line 372.0 87.6 372.0 92.6 navy
line 363.4 75.6 372.0 75.6 navy
line 372.0 70.6 372.0 75.6 navy
line 372.0 81.6 372.0 75.6 navy
arrow 372.0 81.6 363.8 81.6 navy
line 366.0 139.6 378.0 139.6 thick
text 372.0 144 "+V_{DD}" center bold size=7.2
pline 312.0 109.6 372.0 109.6 navy
pline 312.0 109.6 312.0 108.6 315.6 106.4 308.4 102.1 315.6 97.8 308.4 93.4 315.6 89.1 308.4 84.8 312.0 82.6 312.0 81.6 navy
text 300.0 93 "R_{G}" right size=7.2
pline 312.0 81.6 350.0 81.6 navy
pline 372.0 139.6 372.0 137.6 375.6 135.4 368.4 131.1 375.6 126.8 368.4 122.4 375.6 118.1 368.4 113.8 372.0 111.6 372.0 109.6 navy
text 384.0 122 "R_{D}" left size=7.2
pline 372.0 109.6 372.0 92.6 navy
pline 372.0 70.6 372.0 35.6 navy
line 365.0 29.6 379.0 29.6 navy
line 367.5 26.6 376.5 26.6 navy
line 370.0 23.6 374.0 23.6 navy
line 372.0 35.6 372.0 29.6 navy
dot 372.0 109.6
text 346.0 7 "drain-to-gate feedback" center bold size=7
:::

The gate voltage V_{G} is fixed and a resistor R_{S} is connected to the source:

**V_{G} = V_{GS} + R_{S}I_{D}**

- If V_{G} is much larger than V_{GS}, the current is almost fixed: I_{D} ≈ V_{G}/R_{S}.
- **Negative feedback:** if I_{D} grows, the voltage across R_{S} grows. V_{G} is constant, so V_{GS} falls and brings I_{D} back. R_{S} is called **degeneration resistance**.
- In the graph the bias line has the slope −1/R_{S}. The two devices now have almost the same current.

**Circuits:** (a) one supply with the divider R_{G1}, R_{G2} (megaohms, because the gate takes no current); (b) two supplies with R_{G} to ground: **V_{SS} = V_{GS} + R_{S}I_{D}**. R_{G} gives a high input resistance for the signal.

**Rule of design:** one third of V_{DD} across R_{D}, one third across the transistor and one third across R_{S}.

:::note Example 2 (design with a source resistance)
V_{DD} = 12 V, k_{n} = 0.8 mA/V^{2}, V_{t} = 1 V. Design the circuit for I_{D} = 0.4 mA. Find the new I_{D} if V_{t} becomes 1.5 V.
R_{D} = R_{S} = 4 V/0.4 mA = **10 kΩ**. ½ × 0.8 × V_{OV}^{2} = 0.4, so V_{OV} = 1 V and V_{GS} = 2 V. V_{G} = 4 + 2 = **6 V**: R_{G1} = R_{G2} = **10 MΩ**. V_{D} = 8 V.
New device: I_{D} = 0.4(6 − 10I_{D} − 1.5)^{2} gives I_{D} = **0.356 mA**: only 11 % less (75 % with fixed V_{GS}).
:::

# 2.4 Biasing with a Drain-to-Gate Feedback Resistor

A large resistor R_{G} (megaohms) connects the drain to the gate. The gate current is zero, so there is no voltage across R_{G} and **V_{GS} = V_{DS}**:

**V_{DD} = V_{GS} + R_{D}I_{D}**

- The transistor is **always in saturation**, because v_{DS} = v_{GS} > v_{GS} − V_{t}.
- **Feedback:** if I_{D} grows, the drain voltage falls. V_{GS} falls with it and lowers I_{D} again.
- As an amplifier the input is coupled to the gate and the output to the drain. The signal swing is small, because the drain may fall only by V_{t} below the gate.

**Constant-current source:** in integrated circuits the source is biased by a **current mirror**. Then I_{D} does not depend on V_{t} and k_{n}.

:::note Example 3 (feedback bias)
V_{DD} = 5 V, k_{n} = 1 mA/V^{2}, V_{t} = 1 V. Find R_{D} for I_{D} = 0.5 mA. Find the drain voltage.
½ × 1 × V_{OV}^{2} = 0.5, so V_{OV} = 1 V and V_{GS} = 2 V = V_{D}. R_{D} = (5 − 2)/0.5 mA = **6 kΩ**. V_{D} = **2 V**.
:::

# 2.5 Small-Signal Operation: the DC Bias Point, Signal Current and Voltage Gain

:::fig MOSFET amplifier circuit and the meaning of the transconductance
type: draw
size: 460 158
circle 105.0 87.6 14.5 thin fill=cream
line 90.0 87.6 100.0 87.6 navy
line 100.0 80.6 100.0 94.6 navy
line 103.4 79.6 103.4 83.6 thick
line 103.4 85.6 103.4 89.6 thick
line 103.4 91.6 103.4 95.6 thick
line 103.4 93.6 112.0 93.6 navy
line 112.0 93.6 112.0 98.6 navy
line 103.4 81.6 112.0 81.6 navy
line 112.0 76.6 112.0 81.6 navy
line 112.0 87.6 112.0 81.6 navy
arrow 112.0 87.6 103.8 87.6 navy
line 106.0 141.6 118.0 141.6 thick
text 112.0 146 "+V_{DD}" center bold size=7.2
pline 40.0 87.6 40.0 84.6 navy
pline 40.0 66.6 40.0 63.6 navy
circle 40.0 75.6 9 fill=white
pline 35.0 75.6 35.6 76.7 36.2 77.7 36.9 78.4 37.5 78.6 38.1 78.4 38.8 77.7 39.4 76.7 40.0 75.6 40.6 74.5 41.2 73.5 41.9 72.8 42.5 72.6 43.1 72.8 43.8 73.5 44.4 74.5 45.0 75.6 navy
text 33.6 85.6 "+" center bold size=7.6
text 56.0 73 "v_{gs}" left size=7.2
pline 40.0 63.6 40.0 59.6 navy
pline 40.0 41.6 40.0 37.6 navy
circle 40.0 50.6 9 fill=white
text 40.0 52.4 "+" center bold size=8
text 40.0 43.4 "−" center bold size=8
text 56.0 48 "V_{GS}" left size=7.2
pline 40.0 87.6 90.0 87.6 navy
pline 112.0 141.6 112.0 133.1 115.6 130.9 108.4 126.6 115.6 122.3 108.4 117.9 115.6 113.6 108.4 109.3 112.0 107.1 112.0 98.6 navy
text 124.0 117.5 "R_{D}" left size=7.2
pline 112.0 76.6 112.0 37.6 navy
pline 40.0 37.6 112.0 37.6 navy
line 76.0 37.6 76.0 31.6 navy
line 69.0 31.6 83.0 31.6 navy
line 71.5 28.6 80.5 28.6 navy
line 74.0 25.6 78.0 25.6 navy
line 112.0 100.6 136.0 100.6 navy
text 140.0 98 "v_{DS}" left size=7
text 103.0 105 "i_{D}" right size=7
dot 112.0 100.6
text 76.0 9 "circuit" center bold size=7
arrow 250.0 37.6 420.0 37.6 navy
arrow 250.0 37.6 250.0 137.6 navy
text 420.0 26 "v_{GS}" right size=7
text 254.0 133 "i_{D}" left size=7
pline 250.0 37.6 252.0 37.6 254.0 37.6 256.0 37.6 258.0 37.6 260.0 37.6 262.0 37.6 264.0 37.6 266.0 37.6 268.0 37.6 270.0 37.6 272.0 37.6 274.0 37.6 276.0 37.6 278.0 37.6 280.0 37.6 282.0 37.6 284.0 37.6 286.0 37.6 288.0 37.6 290.0 37.6 292.0 37.7 294.0 37.8 296.0 38 298.0 38.4 300.0 38.8 302.0 39.4 304.0 40 306.0 40.8 308.0 41.7 310.0 42.6 312.0 43.7 314.0 44.8 316.0 46.1 318.0 47.4 320.0 48.8 322.0 50.4 324.0 52.1 326.0 53.8 328.0 55.7 330.0 57.6 332.0 59.7 334.0 61.8 336.0 64.1 338.0 66.4 340.0 68.8 342.0 71.4 344.0 74.1 346.0 76.8 348.0 79.7 350.0 82.6 352.0 85.7 354.0 88.8 356.0 92.1 358.0 95.4 360.0 98.8 362.0 102.4 364.0 106.1 366.0 109.8 368.0 113.6 370.0 117.6 372.0 121.7 374.0 125.8 red
dot 350.0 82.6
text 344.0 85 "Q" right bold size=7.4
pline 318.0 34.6 380.0 127.6 blue
text 384.0 128 "slope = g_{m}" left size=7
line 350.0 37.6 350.0 82.6 hidden
line 250.0 82.6 350.0 82.6 hidden
text 350.0 26 "V_{GS}" center size=7
text 246.0 80 "I_{D}" right size=7
text 290.0 26 "V_{t}" center size=7
line 342.0 23.6 342.0 71.4 cons
line 358.0 23.6 358.0 95.4 cons
text 340.0 7 "transfer characteristic" center bold size=7
:::

## 2.5.1 The dc bias point
With v_{gs} = 0: **I_{D} = ½k_{n}(V_{GS} − V_{t})^{2} = ½k_{n}V_{OV}^{2}** and **V_{DS} = V_{DD} − R_{D}I_{D}**. For saturation V_{DS} must be larger than V_{OV}, with some reserve for the signal.

## 2.5.2 The signal current in the drain
The total gate voltage is v_{GS} = V_{GS} + v_{gs}. The drain current is

i_{D} = ½k_{n}(V_{GS} − V_{t})^{2} + k_{n}(V_{GS} − V_{t})v_{gs} + ½k_{n}v_{gs}^{2}

The first term is the dc current I_{D}. The second is proportional to the signal. The third causes **nonlinear distortion** and must be small:

**v_{gs} << 2V_{OV}** (small-signal condition)

Then i_{D} ≈ I_{D} + i_{d} with **i_{d} = k_{n}V_{OV}v_{gs} = g_{m}v_{gs}**.

## 2.5.3 The voltage gain
v_{DS} = V_{DD} − R_{D}(I_{D} + i_{d}) = V_{DS} − R_{D}i_{d}. The signal part is v_{ds} = −g_{m}v_{gs}R_{D}:

**A_{v} = v_{ds}/v_{gs} = −g_{m}R_{D}**

The minus sign means that the output is inverted (180°).

:::note Example 4 (small-signal condition)
k_{n} = 1 mA/V^{2}, V_{OV} = 1 V, R_{D} = 10 kΩ, v_{gs} = 50 mV (peak). Find i_{d}, the gain and the ratio of the unwanted term to the signal term.
g_{m} = 1 mA/V; i_{d} = **50 µA**; A_{v} = −1 × 10 = **−10**. Ratio = ½v_{gs}^{2}/(V_{OV}v_{gs}) = 0.05/2 = **2.5 %**.
:::

# 2.6 Transconductance g_{m}

The **transconductance** is the slope of the i_{D}-v_{GS} curve at the Q point: **g_{m} = ∂i_{D}/∂v_{GS}** at v_{GS} = V_{GS}. There are three forms:

| Formula | Known values | Meaning |
|---|---|---|
| **g_{m} = k_{n}V_{OV} = µ_{n}C_{ox}(W/L)V_{OV}** | W/L and V_{OV} | Grows with V_{OV} |
| **g_{m} = √(2k_{n}I_{D})** | W/L and I_{D} | Grows with the root of the current |
| **g_{m} = 2I_{D}/V_{OV}** | I_{D} and V_{OV} | Same current, smaller overdrive: larger g_{m} |

A BJT has g_{m} = I_{C}/V_{T} with V_{T} = 25 mV. Because V_{OV}/2 is 0.1 V or more, a MOSFET has a much smaller g_{m} at the same current.

:::note Example 5 (transconductance)
A MOSFET has k_{n} = 2 mA/V^{2} and I_{D} = 0.25 mA. Find V_{OV} and g_{m}. Compare with a BJT at the same current.
V_{OV} = √(2 × 0.25/2) = **0.5 V**. g_{m} = 2 × 0.5 = **1 mA/V** (check: 2 × 0.25/0.5 = 1). BJT: 0.25/0.025 = **10 mA/V**.
:::

# 2.7 Small-Signal Equivalent Circuit Models and the T Model

For small signals the MOSFET is a **voltage-controlled current source**: it takes no gate current and gives i_{d} = g_{m}v_{gs}.

:::fig Small-signal models of the MOSFET
type: draw
size: 460 128
text 16.0 95 "G" right size=7.2
pline 20.0 97.6 46.0 97.6 navy
circle 48.0 97.6 2 thin fill=white
text 48.0 67 "v_{gs}" center size=7.2
text 48.0 85 "+" center size=7.6
text 48.0 43 "−" center size=7.6
pline 48.0 35.6 148.0 35.6 navy
circle 48.0 35.6 2 thin fill=white
pline 92.0 97.6 92.0 75.6 navy
pline 92.0 57.6 92.0 35.6 navy
poly 92.0 76.6 101.0 66.6 92.0 56.6 83.0 66.6 fill=white
arrow 92.0 72.6 92.0 60 navy
text 106.0 64 "g_{m}v_{gs}" left size=7.2
pline 92.0 97.6 154.0 97.6 navy
text 158.0 95 "D" left size=7.2
text 100.0 23 "S" center size=7.2
text 96.0 9 "without r_{o}" center bold size=7
text 180.0 95 "G" right size=7.2
pline 184.0 97.6 210.0 97.6 navy
circle 212.0 97.6 2 thin fill=white
text 212.0 67 "v_{gs}" center size=7.2
text 212.0 85 "+" center size=7.6
text 212.0 43 "−" center size=7.6
pline 212.0 35.6 312.0 35.6 navy
circle 212.0 35.6 2 thin fill=white
pline 256.0 97.6 256.0 75.6 navy
pline 256.0 57.6 256.0 35.6 navy
poly 256.0 76.6 265.0 66.6 256.0 56.6 247.0 66.6 fill=white
arrow 256.0 72.6 256.0 60 navy
text 270.0 64 "g_{m}v_{gs}" left size=7.2
pline 300.0 97.6 300.0 79.6 303.6 77.4 296.4 73.1 303.6 68.8 296.4 64.4 303.6 60.1 296.4 55.8 300.0 53.6 300.0 35.6 navy
text 312.0 64 "r_{o}" left size=7.2
dot 300.0 97.6
dot 300.0 35.6
pline 256.0 97.6 318.0 97.6 navy
text 322.0 95 "D" left size=7.2
text 264.0 23 "S" center size=7.2
text 260.0 9 "with r_{o}" center bold size=7
pline 394.0 111.6 394.0 98.6 navy
pline 394.0 80.6 394.0 67.6 navy
poly 394.0 99.6 403.0 89.6 394.0 79.6 385.0 89.6 fill=white
arrow 394.0 95.6 394.0 83 navy
text 408.0 87 "g_{m}v_{gs}" left size=7.2
pline 394.0 67.6 394.0 57.6 397.6 55.9 390.4 52.6 397.6 49.3 390.4 45.9 397.6 42.6 390.4 39.3 394.0 37.6 394.0 27.6 navy
text 406.0 45 "1/g_{m}" left size=7.2
pline 360.0 67.6 394.0 67.6 navy
dot 394.0 67.6
text 356.0 65 "G" right size=7.2
text 394.0 116 "D" center size=7.2
text 394.0 18 "S" center size=7.2
text 394.0 7 "T model" center bold size=7
:::

- **Simple model:** open gate, current source g_{m}v_{gs} between drain and source.
- **Model with r_{o}:** r_{o} = |V_{A}|/I_{D} (10 kΩ to 1 MΩ) in parallel. The gain becomes **A_{v} = −g_{m}(R_{D}∥r_{o})**.
- **Use:** in the ac circuit all dc voltage sources are shorted and all dc current sources are opened.

## 2.7.1 The T equivalent circuit model
The current source g_{m}v_{gs} is split into two equal sources in series. Their middle point is connected to the gate. This changes nothing, because the gate current stays g_{m}v_{gs} − g_{m}v_{gs} = 0. The lower source carries g_{m}v_{gs} and has the voltage v_{gs} across it, so it is a **resistance 1/g_{m}**.

- The resistance between gate and source, seen **from the source**, is **1/g_{m}**.
- Seen from the gate it is infinite.
- The T model is simple when a resistance is connected to the source.

:::note Example 6 (model values)
I_{D} = 0.5 mA, V_{OV} = 1 V, V_{A} = 50 V, R_{D} = 10 kΩ. Find g_{m}, r_{o}, 1/g_{m} and A_{v}.
g_{m} = 2 × 0.5/1 = **1 mA/V**; r_{o} = 50/0.5 = **100 kΩ**; 1/g_{m} = **1 kΩ**; A_{v} = −1 × (10∥100) = **−9.09**.
:::

# 2.8 Basic Configurations and Characterizing Amplifiers

:::fig The three basic configurations (only the ac circuit)
type: draw
size: 460 148
circle 77.0 81.6 14.5 thin fill=cream
line 62.0 81.6 72.0 81.6 navy
line 72.0 74.6 72.0 88.6 navy
line 75.4 73.6 75.4 77.6 thick
line 75.4 79.6 75.4 83.6 thick
line 75.4 85.6 75.4 89.6 thick
line 75.4 87.6 84.0 87.6 navy
line 84.0 87.6 84.0 92.6 navy
line 75.4 75.6 84.0 75.6 navy
line 84.0 70.6 84.0 75.6 navy
line 84.0 81.6 84.0 75.6 navy
arrow 84.0 81.6 75.8 81.6 navy
pline 22.0 81.6 22.0 66.6 navy
pline 22.0 48.6 22.0 33.6 navy
circle 22.0 57.6 9 fill=white
pline 17.0 57.6 17.6 58.7 18.2 59.7 18.9 60.4 19.5 60.6 20.1 60.4 20.8 59.7 21.4 58.7 22.0 57.6 22.6 56.5 23.2 55.5 23.9 54.8 24.5 54.6 25.1 54.8 25.8 55.5 26.4 56.5 27.0 57.6 navy
text 15.6 67.6 "+" center bold size=7.6
text 38.0 55 "v_{i}" left size=7.2
pline 22.0 81.6 62.0 81.6 navy
pline 84.0 131.6 84.0 125.1 87.6 122.9 80.4 118.6 87.6 114.3 80.4 109.9 87.6 105.6 80.4 101.3 84.0 99.1 84.0 92.6 navy
text 96.0 109.5 "R_{D}" left size=7.2
pline 84.0 70.6 84.0 33.6 navy
line 15.0 27.6 29.0 27.6 navy
line 17.5 24.6 26.5 24.6 navy
line 20.0 21.6 24.0 21.6 navy
line 22.0 33.6 22.0 27.6 navy
line 77.0 27.6 91.0 27.6 navy
line 79.5 24.6 88.5 24.6 navy
line 82.0 21.6 86.0 21.6 navy
line 84.0 33.6 84.0 27.6 navy
text 100.0 90 "v_{o}" left size=7
line 84.0 92.6 98.0 92.6 navy
text 56.0 7 "common source (CS)" center bold size=7
text 84.0 131 "" center size=6
circle 227.0 81.6 14.5 thin fill=cream
line 212.0 81.6 222.0 81.6 navy
line 222.0 74.6 222.0 88.6 navy
line 225.4 73.6 225.4 77.6 thick
line 225.4 79.6 225.4 83.6 thick
line 225.4 85.6 225.4 89.6 thick
line 225.4 87.6 234.0 87.6 navy
line 234.0 87.6 234.0 92.6 navy
line 225.4 75.6 234.0 75.6 navy
line 234.0 70.6 234.0 75.6 navy
line 234.0 81.6 234.0 75.6 navy
arrow 234.0 81.6 225.8 81.6 navy
pline 172.0 81.6 212.0 81.6 navy
pline 172.0 81.6 172.0 33.6 navy
pline 234.0 131.6 234.0 125.1 237.6 122.9 230.4 118.6 237.6 114.3 230.4 109.9 237.6 105.6 230.4 101.3 234.0 99.1 234.0 92.6 navy
text 246.0 109.5 "R_{D}" left size=7.2
pline 234.0 70.6 234.0 61.1 navy
pline 234.0 43.1 234.0 33.6 navy
circle 234.0 52.1 9 fill=white
pline 229.0 52.1 229.6 53.2 230.2 54.2 230.9 54.9 231.5 55.1 232.1 54.9 232.8 54.2 233.4 53.2 234.0 52.1 234.6 51 235.2 50 235.9 49.3 236.5 49.1 237.1 49.3 237.8 50 238.4 51 239.0 52.1 navy
text 227.6 62.1 "+" center bold size=7.6
text 248.0 49.5 "v_{i}" left size=7.2
line 165.0 27.6 179.0 27.6 navy
line 167.5 24.6 176.5 24.6 navy
line 170.0 21.6 174.0 21.6 navy
line 172.0 33.6 172.0 27.6 navy
line 227.0 27.6 241.0 27.6 navy
line 229.5 24.6 238.5 24.6 navy
line 232.0 21.6 236.0 21.6 navy
line 234.0 33.6 234.0 27.6 navy
text 250.0 90 "v_{o}" left size=7
line 234.0 92.6 248.0 92.6 navy
text 206.0 7 "common gate (CG)" center bold size=7
circle 377.0 81.6 14.5 thin fill=cream
line 362.0 81.6 372.0 81.6 navy
line 372.0 74.6 372.0 88.6 navy
line 375.4 73.6 375.4 77.6 thick
line 375.4 79.6 375.4 83.6 thick
line 375.4 85.6 375.4 89.6 thick
line 375.4 87.6 384.0 87.6 navy
line 384.0 87.6 384.0 92.6 navy
line 375.4 75.6 384.0 75.6 navy
line 384.0 70.6 384.0 75.6 navy
line 384.0 81.6 384.0 75.6 navy
arrow 384.0 81.6 375.8 81.6 navy
pline 322.0 81.6 322.0 66.6 navy
pline 322.0 48.6 322.0 33.6 navy
circle 322.0 57.6 9 fill=white
pline 317.0 57.6 317.6 58.7 318.2 59.7 318.9 60.4 319.5 60.6 320.1 60.4 320.8 59.7 321.4 58.7 322.0 57.6 322.6 56.5 323.2 55.5 323.9 54.8 324.5 54.6 325.1 54.8 325.8 55.5 326.4 56.5 327.0 57.6 navy
text 315.6 67.6 "+" center bold size=7.6
text 338.0 55 "v_{i}" left size=7.2
pline 322.0 81.6 362.0 81.6 navy
pline 384.0 131.6 384.0 92.6 navy
pline 384.0 70.6 384.0 65.1 387.6 62.9 380.4 58.6 387.6 54.3 380.4 49.9 387.6 45.6 380.4 41.3 384.0 39.1 384.0 33.6 navy
text 396.0 49.5 "R_{L}" left size=7.2
line 315.0 27.6 329.0 27.6 navy
line 317.5 24.6 326.5 24.6 navy
line 320.0 21.6 324.0 21.6 navy
line 322.0 33.6 322.0 27.6 navy
line 377.0 27.6 391.0 27.6 navy
line 379.5 24.6 388.5 24.6 navy
line 382.0 21.6 386.0 21.6 navy
line 384.0 33.6 384.0 27.6 navy
text 400.0 68 "v_{o}" left size=7
line 384.0 70.6 398.0 70.6 navy
text 356.0 7 "common drain (CD)" center bold size=7
line 78.0 131.6 90.0 131.6 navy
text 84.0 136 "ac ground" center size=6.6
line 228.0 131.6 240.0 131.6 navy
text 234.0 136 "ac ground" center size=6.6
line 378.0 131.6 390.0 131.6 navy
text 384.0 136 "ac ground" center size=6.6
:::

The name says which terminal is **common** (grounded) for input and output: **common source, common gate, common drain (source follower)**.

## 2.8.1 Characterizing amplifiers
:::fig Equivalent circuit used to characterize an amplifier
type: draw
size: 460 119.4
pline 60.0 85 60.0 63 navy
pline 60.0 45 60.0 23 navy
circle 60.0 54 9 fill=white
pline 55.0 54 55.6 55.1 56.2 56.1 56.9 56.8 57.5 57 58.1 56.8 58.8 56.1 59.4 55.1 60.0 54 60.6 52.9 61.2 51.9 61.9 51.2 62.5 51 63.1 51.2 63.8 51.9 64.4 52.9 65.0 54 navy
text 53.6 64 "+" center bold size=7.6
text 78.0 51.4 "v_{sig}" left size=7.2
pline 60.0 85 78.0 85 80.2 88.6 84.5 81.4 88.8 88.6 93.2 81.4 97.5 88.6 101.8 81.4 104.0 85 122.0 85 navy
text 91.0 92.4 "R_{sig}" center size=7.2
pline 122.0 85 170.0 85 navy
pline 170.0 85 170.0 67 173.6 64.8 166.4 60.5 173.6 56.2 166.4 51.8 173.6 47.5 166.4 43.2 170.0 41 170.0 23 navy
text 182.0 51.4 "R_{in}" left size=7.2
pline 60.0 23 170.0 23 navy
dot 170.0 85
text 170.0 90.4 "v_{i}" center size=7.2
pline 250.0 85 250.0 63 navy
pline 250.0 45 250.0 23 navy
poly 250.0 64 259.0 54 250.0 44 241.0 54 fill=white
text 250.0 55.4 "+" center bold size=7.6
text 250.0 47.2 "−" center bold size=7.6
text 266.0 51.4 "A_{vo}v_{i}" left size=7.2
pline 250.0 85 272.0 85 274.2 88.6 278.5 81.4 282.8 88.6 287.2 81.4 291.5 88.6 295.8 81.4 298.0 85 320.0 85 navy
text 285.0 92.4 "R_{o}" center size=7.2
pline 320.0 85 360.0 85 navy
pline 360.0 85 360.0 67 363.6 64.8 356.4 60.5 363.6 56.2 356.4 51.8 363.6 47.5 356.4 43.2 360.0 41 360.0 23 navy
text 372.0 51.4 "R_{L}" left size=7.2
pline 170.0 23 360.0 23 navy
line 210.0 23 210.0 17 navy
line 203.0 17 217.0 17 navy
line 205.5 14 214.5 14 navy
line 208.0 11 212.0 11 navy
text 360.0 90.4 "v_{o}" center size=7.2
dot 360.0 85
pline 144.0 7 144.0 103 336.0 103 336.0 7 144.0 7 dash
text 240.0 107.4 "amplifier" center size=7
:::

- **Input resistance R_{in} = v_{i}/i_{i}**: v_{i} = v_{sig}R_{in}/(R_{in} + R_{sig})
- **Open-circuit voltage gain A_{vo} = v_{o}/v_{i}** with R_{L} = ∞
- **Output resistance R_{o}**: resistance seen at the output with v_{i} = 0
- **Voltage gain A_{v} = A_{vo}R_{L}/(R_{L} + R_{o})**
- **Overall voltage gain**

**G_{v} = v_{o}/v_{sig} = [R_{in}/(R_{in} + R_{sig})] A_{vo} [R_{L}/(R_{L} + R_{o})]**

A good voltage amplifier has a large R_{in} and a small R_{o}.

:::note Example 7 (overall gain)
R_{in} = 900 kΩ, A_{vo} = −20, R_{o} = 5 kΩ, R_{sig} = 100 kΩ, R_{L} = 15 kΩ. Find A_{v} and G_{v}.
A_{v} = −20 × 15/20 = **−15**. G_{v} = (900/1000) × (−15) = **−13.5**.
:::

# 2.9 Common-Source (CS) Amplifier

:::fig Common-source amplifier
type: draw
size: 460 152
circle 141.0 77.6 14.5 thin fill=cream
line 126.0 77.6 136.0 77.6 navy
line 136.0 70.6 136.0 84.6 navy
line 139.4 69.6 139.4 73.6 thick
line 139.4 75.6 139.4 79.6 thick
line 139.4 81.6 139.4 85.6 thick
line 139.4 83.6 148.0 83.6 navy
line 148.0 83.6 148.0 88.6 navy
line 139.4 71.6 148.0 71.6 navy
line 148.0 66.6 148.0 71.6 navy
line 148.0 77.6 148.0 71.6 navy
arrow 148.0 77.6 139.8 77.6 navy
line 142.0 135.6 154.0 135.6 thick
text 148.0 140 "+V_{DD}" center bold size=7.2
pline 16.0 77.6 16.0 65.6 navy
pline 16.0 47.6 16.0 35.6 navy
circle 16.0 56.6 9 fill=white
pline 11.0 56.6 11.6 57.7 12.2 58.7 12.9 59.4 13.5 59.6 14.1 59.4 14.8 58.7 15.4 57.7 16.0 56.6 16.6 55.5 17.2 54.5 17.9 53.8 18.5 53.6 19.1 53.8 19.8 54.5 20.4 55.5 21.0 56.6 navy
text 9.6 66.6 "+" center bold size=7.6
text 34.0 54 "v_{sig}" left size=7.2
pline 16.0 77.6 22.0 77.6 24.2 81.2 28.5 74 32.8 81.2 37.2 74 41.5 81.2 45.8 74 48.0 77.6 54.0 77.6 navy
text 35.0 85 "R_{sig}" center size=7.2
pline 54.0 77.6 71.0 77.6 navy
pline 75.0 77.6 92.0 77.6 navy
pline 71.0 69.6 71.0 85.6 thick
pline 75.0 69.6 75.0 85.6 thick
text 73.0 89 "C_{C1}" center size=7.2
pline 92.0 77.6 126.0 77.6 navy
dot 92.0 77.6
pline 92.0 77.6 92.0 69.6 95.6 67.4 88.4 63.1 95.6 58.8 88.4 54.4 95.6 50.1 88.4 45.8 92.0 43.6 92.0 35.6 navy
text 80.0 54 "R_{G}" right size=7.2
pline 148.0 135.6 148.0 134.6 151.6 132.4 144.4 128.1 151.6 123.8 144.4 119.4 151.6 115.1 144.4 110.8 148.0 108.6 148.0 107.6 navy
text 136.0 119 "R_{D}" right size=7.2
pline 148.0 107.6 148.0 88.6 navy
dot 148.0 107.6
pline 148.0 107.6 171.0 107.6 navy
pline 175.0 107.6 198.0 107.6 navy
pline 171.0 99.6 171.0 115.6 thick
pline 175.0 99.6 175.0 115.6 thick
text 173.0 119 "C_{C2}" center size=7.2
pline 198.0 107.6 198.0 84.6 201.6 82.4 194.4 78.1 201.6 73.8 194.4 69.4 201.6 65.1 194.4 60.8 198.0 58.6 198.0 35.6 navy
text 210.0 69 "R_{L}" left size=7.2
line 9.0 29.6 23.0 29.6 navy
line 11.5 26.6 20.5 26.6 navy
line 14.0 23.6 18.0 23.6 navy
line 16.0 35.6 16.0 29.6 navy
line 85.0 29.6 99.0 29.6 navy
line 87.5 26.6 96.5 26.6 navy
line 90.0 23.6 94.0 23.6 navy
line 92.0 35.6 92.0 29.6 navy
line 191.0 29.6 205.0 29.6 navy
line 193.5 26.6 202.5 26.6 navy
line 196.0 23.6 200.0 23.6 navy
line 198.0 35.6 198.0 29.6 navy
pline 148.0 66.6 148.0 35.6 navy
line 141.0 29.6 155.0 29.6 navy
line 143.5 26.6 152.5 26.6 navy
line 146.0 23.6 150.0 23.6 navy
line 148.0 35.6 148.0 29.6 navy
text 108.0 7 "circuit" center bold size=7
pline 246.0 97.6 246.0 75.6 navy
pline 246.0 57.6 246.0 35.6 navy
circle 246.0 66.6 9 fill=white
pline 241.0 66.6 241.6 67.7 242.2 68.7 242.9 69.4 243.5 69.6 244.1 69.4 244.8 68.7 245.4 67.7 246.0 66.6 246.6 65.5 247.2 64.5 247.9 63.8 248.5 63.6 249.1 63.8 249.8 64.5 250.4 65.5 251.0 66.6 navy
text 239.6 76.6 "+" center bold size=7.6
text 264.0 64 "v_{sig}" left size=7.2
pline 246.0 97.6 257.0 97.6 258.8 101.2 262.5 94 266.2 101.2 269.8 94 273.5 101.2 277.2 94 279.0 97.6 290.0 97.6 navy
text 268.0 105 "R_{sig}" center size=7.2
pline 290.0 97.6 306.0 97.6 navy
pline 296.0 97.6 296.0 79.6 299.6 77.4 292.4 73.1 299.6 68.8 292.4 64.4 299.6 60.1 292.4 55.8 296.0 53.6 296.0 35.6 navy
text 308.0 64 "R_{G}" left size=7.2
text 306.0 102 "v_{gs}" center size=7
pline 362.0 97.6 362.0 75.6 navy
pline 362.0 57.6 362.0 35.6 navy
poly 362.0 76.6 371.0 66.6 362.0 56.6 353.0 66.6 fill=white
arrow 362.0 72.6 362.0 60 navy
text 348.0 64 "g_{m}v_{gs}" right size=7.2
pline 362.0 97.6 442.0 97.6 navy
pline 382.0 97.6 382.0 77.6 385.6 75.8 378.4 72.1 385.6 68.4 378.4 64.8 385.6 61.1 378.4 57.4 382.0 55.6 382.0 35.6 navy
text 392.0 64 "r_{o}" left size=7.2
pline 412.0 97.6 412.0 77.6 415.6 75.8 408.4 72.1 415.6 68.4 408.4 64.8 415.6 61.1 408.4 57.4 412.0 55.6 412.0 35.6 navy
text 422.0 64 "R_{D}" left size=7.2
pline 442.0 97.6 442.0 77.6 445.6 75.8 438.4 72.1 445.6 68.4 438.4 64.8 445.6 61.1 438.4 57.4 442.0 55.6 442.0 35.6 navy
text 452.0 64 "R_{L}" left size=7.2
pline 246.0 35.6 442.0 35.6 navy
line 336.0 35.6 336.0 29.6 navy
line 329.0 29.6 343.0 29.6 navy
line 331.5 26.6 340.5 26.6 navy
line 334.0 23.6 338.0 23.6 navy
dot 296.0 97.6
text 446.0 102 "v_{o}" center size=7
text 338.0 7 "small-signal equivalent" center bold size=7
:::

The source is at ac ground. C_{C1} and C_{C2} are coupling capacitors, and R_{G} sets the dc gate voltage. **Analysis** from the equivalent circuit:

- **R_{in} = R_{G}** (the MOSFET itself: ∞)
- v_{o} = −g_{m}v_{gs}(R_{D}∥R_{L}∥r_{o}), so **A_{v} = −g_{m}(R_{D}∥R_{L}∥r_{o})** and **A_{vo} = −g_{m}(R_{D}∥r_{o})**
- **R_{o} = R_{D}∥r_{o}** (with v_{gs} = 0 the source is open)
- **G_{v} = −[R_{G}/(R_{G} + R_{sig})] g_{m}(R_{D}∥R_{L}∥r_{o})**

The CS amplifier has a **high input resistance**, a good (negative) gain and a rather high output resistance. It gives the main part of the gain in an amplifier chain. At high frequencies its bandwidth is limited (Miller effect).

:::note Example 8 (CS amplifier)
g_{m} = 1 mA/V, r_{o} = 100 kΩ, R_{D} = R_{L} = 10 kΩ, R_{G} = 5 MΩ, R_{sig} = 100 kΩ. Find A_{vo}, A_{v}, R_{o} and G_{v}.
A_{vo} = −(10∥100) = **−9.09**. R_{o} = **9.09 kΩ**. A_{v} = −(10∥10∥100) = **−4.76**. G_{v} = (5/5.1) × (−4.76) = **−4.67**.
:::

# 2.10 CS Amplifier with a Source Resistance

:::fig Common-source amplifier with a source resistance
type: draw
size: 460 156
circle 135.0 77.6 14.5 thin fill=cream
line 120.0 77.6 130.0 77.6 navy
line 130.0 70.6 130.0 84.6 navy
line 133.4 69.6 133.4 73.6 thick
line 133.4 75.6 133.4 79.6 thick
line 133.4 81.6 133.4 85.6 thick
line 133.4 83.6 142.0 83.6 navy
line 142.0 83.6 142.0 88.6 navy
line 133.4 71.6 142.0 71.6 navy
line 142.0 66.6 142.0 71.6 navy
line 142.0 77.6 142.0 71.6 navy
arrow 142.0 77.6 133.8 77.6 navy
line 136.0 135.6 148.0 135.6 thick
text 142.0 140 "" center bold size=7.2
pline 36.0 77.6 36.0 65.6 navy
pline 36.0 47.6 36.0 35.6 navy
circle 36.0 56.6 9 fill=white
pline 31.0 56.6 31.6 57.7 32.2 58.7 32.9 59.4 33.5 59.6 34.1 59.4 34.8 58.7 35.4 57.7 36.0 56.6 36.6 55.5 37.2 54.5 37.9 53.8 38.5 53.6 39.1 53.8 39.8 54.5 40.4 55.5 41.0 56.6 navy
text 29.6 66.6 "+" center bold size=7.6
text 54.0 54 "v_{sig}" left size=7.2
pline 36.0 77.6 46.0 77.6 48.2 81.2 52.5 74 56.8 81.2 61.2 74 65.5 81.2 69.8 74 72.0 77.6 82.0 77.6 navy
text 59.0 85 "R_{sig}" center size=7.2
pline 82.0 77.6 120.0 77.6 navy
pline 142.0 135.6 142.0 125.1 145.6 122.9 138.4 118.6 145.6 114.3 138.4 109.9 145.6 105.6 138.4 101.3 142.0 99.1 142.0 88.6 navy
text 154.0 109.5 "R_{D}∥R_{L}" left size=7.2
pline 142.0 66.6 142.0 64.1 145.6 61.9 138.4 57.6 145.6 53.3 138.4 48.9 145.6 44.6 138.4 40.3 142.0 38.1 142.0 35.6 navy
text 154.0 48.5 "R_{s}" left size=7.2
line 29.0 29.6 43.0 29.6 navy
line 31.5 26.6 40.5 26.6 navy
line 34.0 23.6 38.0 23.6 navy
line 36.0 35.6 36.0 29.6 navy
line 135.0 29.6 149.0 29.6 navy
line 137.5 26.6 146.5 26.6 navy
line 140.0 23.6 144.0 23.6 navy
line 142.0 35.6 142.0 29.6 navy
text 126.0 97 "v_{o}" right size=7
dot 142.0 93.6
text 96.0 7 "ac circuit" center bold size=7
pline 340.0 139.6 384.0 139.6 navy
pline 384.0 139.6 384.0 111.6 387.6 109.4 380.4 105.1 387.6 100.8 380.4 96.4 387.6 92.1 380.4 87.8 384.0 85.6 384.0 57.6 navy
text 398.0 96 "R_{D}∥R_{L}" left size=7.2
line 384.0 57.6 384.0 51.6 navy
line 377.0 51.6 391.0 51.6 navy
line 379.5 48.6 388.5 48.6 navy
line 382.0 45.6 386.0 45.6 navy
pline 340.0 139.6 340.0 124.6 navy
pline 340.0 106.6 340.0 91.6 navy
poly 340.0 125.6 349.0 115.6 340.0 105.6 331.0 115.6 fill=white
arrow 340.0 121.6 340.0 109 navy
text 326.0 113 "g_{m}v_{gs}" right size=7.2
pline 340.0 91.6 340.0 86.6 343.6 85.1 336.4 82.1 343.6 79.1 336.4 76.1 343.6 73.1 336.4 70.1 340.0 68.6 340.0 63.6 navy
text 352.0 75 "1/g_{m}" left size=7.2
pline 340.0 63.6 340.0 58.6 343.6 57.1 336.4 54.1 343.6 51.1 336.4 48.1 343.6 45.1 336.4 42.1 340.0 40.6 340.0 35.6 navy
text 352.0 47 "R_{s}" left size=7.2
line 340.0 35.6 340.0 29.6 navy
line 333.0 29.6 347.0 29.6 navy
line 335.5 26.6 344.5 26.6 navy
line 338.0 23.6 342.0 23.6 navy
pline 280.0 91.6 340.0 91.6 navy
dot 340.0 91.6
text 276.0 89 "v_{i}" right size=7.2
text 360.0 144 "v_{o}" center size=7
text 334.0 7 "with the T model" center bold size=7
:::

A resistance R_{s} without bypass capacitor stays in the source lead. With the T model (r_{o} neglected), v_{i} appears across 1/g_{m} + R_{s}:

**i_{d} = v_{i}/(1/g_{m} + R_{s}) = g_{m}v_{i}/(1 + g_{m}R_{s})**

**v_{gs} = v_{i}/(1 + g_{m}R_{s})**

- **A_{vo} = −g_{m}R_{D}/(1 + g_{m}R_{s})**
- **A_{v} = −g_{m}(R_{D}∥R_{L})/(1 + g_{m}R_{s})**
- R_{in} = R_{G}, R_{o} = R_{D}

R_{s} is a **negative feedback**: the gain falls by the factor 1 + g_{m}R_{s} (**amount of feedback**). **Advantages:** larger input signals without distortion, wider bandwidth, gain depends less on g_{m}. In words: gain = total resistance in the drain/total resistance in the source.

:::note Example 9 (with source resistance)
A CS amplifier has g_{m} = 1 mA/V, R_{D} = R_{L} = 10 kΩ, R_{G} = 5 MΩ and R_{sig} = 100 kΩ. It gets R_{s} = 1 kΩ (r_{o} neglected). Find A_{v} and G_{v}. How much larger may v_{sig} be?
1 + g_{m}R_{s} = 2. A_{v} = −5/2 = **−2.5**. G_{v} = 0.98 × (−2.5) = **−2.45**. v_{sig} may be **2 times** larger for the same v_{gs}.
:::

# 2.11 Common-Gate (CG) Amplifier

:::fig Common-gate amplifier
type: draw
size: 460 166
circle 109.0 91.6 14.5 thin fill=cream
line 94.0 91.6 104.0 91.6 navy
line 104.0 84.6 104.0 98.6 navy
line 107.4 83.6 107.4 87.6 thick
line 107.4 89.6 107.4 93.6 thick
line 107.4 95.6 107.4 99.6 thick
line 107.4 97.6 116.0 97.6 navy
line 116.0 97.6 116.0 102.6 navy
line 107.4 85.6 116.0 85.6 navy
line 116.0 80.6 116.0 85.6 navy
line 116.0 91.6 116.0 85.6 navy
arrow 116.0 91.6 107.8 91.6 navy
line 110.0 149.6 122.0 149.6 thick
text 116.0 154 "" center bold size=7.2
pline 54.0 91.6 94.0 91.6 navy
pline 54.0 91.6 54.0 49.6 navy
pline 116.0 149.6 116.0 139.1 119.6 136.9 112.4 132.6 119.6 128.3 112.4 123.9 119.6 119.6 112.4 115.3 116.0 113.1 116.0 102.6 navy
text 128.0 123.5 "R_{D}∥R_{L}" left size=7.2
line 47.0 43.6 61.0 43.6 navy
line 49.5 40.6 58.5 40.6 navy
line 52.0 37.6 56.0 37.6 navy
line 54.0 49.6 54.0 43.6 navy
pline 116.0 80.6 116.0 67.6 140.0 67.6 navy
pline 140.0 67.6 151.0 67.6 153.0 71.2 157.0 64 161.0 71.2 165.0 64 169.0 71.2 173.0 64 175.0 67.6 186.0 67.6 navy
text 163.0 75 "R_{sig}" center size=7.2
pline 186.0 67.6 186.0 57.6 navy
pline 186.0 41.6 186.0 31.6 navy
circle 186.0 49.6 8 fill=white
pline 181.0 49.6 181.6 50.7 182.2 51.7 182.9 52.4 183.5 52.6 184.1 52.4 184.8 51.7 185.4 50.7 186.0 49.6 186.6 48.5 187.2 47.5 187.9 46.8 188.5 46.6 189.1 46.8 189.8 47.5 190.4 48.5 191.0 49.6 navy
text 179.6 58.6 "+" center bold size=7.6
text 204.0 47 "v_{sig}" left size=7.2
line 186.0 31.6 186.0 25.6 navy
line 179.0 25.6 193.0 25.6 navy
line 181.5 22.6 190.5 22.6 navy
line 184.0 19.6 188.0 19.6 navy
text 102.0 111 "v_{o}" right size=7
dot 116.0 107.6
text 106.0 7 "ac circuit" center bold size=7
pline 330.0 149.6 374.0 149.6 navy
pline 374.0 149.6 374.0 128.6 377.6 126.4 370.4 122.1 377.6 117.8 370.4 113.4 377.6 109.1 370.4 104.8 374.0 102.6 374.0 81.6 navy
text 388.0 113 "R_{D}∥R_{L}" left size=7.2
line 374.0 81.6 374.0 75.6 navy
line 367.0 75.6 381.0 75.6 navy
line 369.5 72.6 378.5 72.6 navy
line 372.0 69.6 376.0 69.6 navy
pline 330.0 149.6 330.0 134.6 navy
pline 330.0 116.6 330.0 101.6 navy
poly 330.0 135.6 339.0 125.6 330.0 115.6 321.0 125.6 fill=white
arrow 330.0 131.6 330.0 119 navy
text 316.0 123 "i" right size=7.2
pline 330.0 101.6 330.0 90.6 333.6 88.9 326.4 85.6 333.6 82.3 326.4 78.9 333.6 75.6 326.4 72.3 330.0 70.6 330.0 59.6 navy
text 316.0 78 "1/g_{m}" right size=7.2
pline 290.0 101.6 330.0 101.6 navy
pline 290.0 101.6 290.0 81.6 navy
line 290.0 81.6 290.0 75.6 navy
line 283.0 75.6 297.0 75.6 navy
line 285.5 72.6 294.5 72.6 navy
line 288.0 69.6 292.0 69.6 navy
dot 330.0 101.6
pline 330.0 59.6 344.0 59.6 navy
pline 344.0 59.6 355.0 59.6 357.0 63.2 361.0 56 365.0 63.2 369.0 56 373.0 63.2 377.0 56 379.0 59.6 390.0 59.6 navy
text 367.0 67 "R_{sig}" center size=7.2
pline 390.0 59.6 390.0 51.6 navy
pline 390.0 35.6 390.0 27.6 navy
circle 390.0 43.6 8 fill=white
pline 385.0 43.6 385.6 44.7 386.2 45.7 386.9 46.4 387.5 46.6 388.1 46.4 388.8 45.7 389.4 44.7 390.0 43.6 390.6 42.5 391.2 41.5 391.9 40.8 392.5 40.6 393.1 40.8 393.8 41.5 394.4 42.5 395.0 43.6 navy
text 383.6 52.6 "+" center bold size=7.6
text 408.0 41 "v_{sig}" left size=7.2
line 390.0 27.6 390.0 21.6 navy
line 383.0 21.6 397.0 21.6 navy
line 385.5 18.6 394.5 18.6 navy
line 388.0 15.6 392.0 15.6 navy
text 350.0 154 "v_{o}" center size=7
text 284.0 99 "G" right size=7.2
text 330.0 7 "with the T model" center bold size=7
:::

The gate is grounded, the input goes to the **source** and the output is taken from the drain. With the T model:

- **R_{in} = 1/g_{m}** (small, about 1 kΩ)
- i = −v_{i}g_{m}, v_{o} = −i(R_{D}∥R_{L}), so **A_{v} = +g_{m}(R_{D}∥R_{L})**: not inverted
- **R_{o} = R_{D}**
- **G_{v} = (R_{D}∥R_{L})/(R_{sig} + 1/g_{m})**

A source with a high resistance loses almost all of its signal at the small input. So the CG circuit is used as a **unity-gain current amplifier (current buffer)**, for cables with 50 Ω and in the cascode. It has a very good high-frequency response.

:::note Example 10 (CG amplifier)
g_{m} = 1 mA/V, R_{D} = R_{L} = 10 kΩ. Find R_{in} and G_{v} for R_{sig} = 50 Ω and for R_{sig} = 100 kΩ.
R_{in} = **1 kΩ**. 50 Ω: G_{v} = 5/(0.05 + 1) = **4.76**. 100 kΩ: G_{v} = 5/101 = **0.05**.
:::

# 2.12 Source Follower (Common-Drain Amplifier)

:::fig Source follower (common-drain amplifier)
type: draw
size: 460 144
circle 135.0 77.6 14.5 thin fill=cream
line 120.0 77.6 130.0 77.6 navy
line 130.0 70.6 130.0 84.6 navy
line 133.4 69.6 133.4 73.6 thick
line 133.4 75.6 133.4 79.6 thick
line 133.4 81.6 133.4 85.6 thick
line 133.4 83.6 142.0 83.6 navy
line 142.0 83.6 142.0 88.6 navy
line 133.4 71.6 142.0 71.6 navy
line 142.0 66.6 142.0 71.6 navy
line 142.0 77.6 142.0 71.6 navy
arrow 142.0 77.6 133.8 77.6 navy
line 136.0 127.6 148.0 127.6 thick
text 142.0 132 "" center bold size=7.2
pline 36.0 77.6 36.0 65.6 navy
pline 36.0 47.6 36.0 35.6 navy
circle 36.0 56.6 9 fill=white
pline 31.0 56.6 31.6 57.7 32.2 58.7 32.9 59.4 33.5 59.6 34.1 59.4 34.8 58.7 35.4 57.7 36.0 56.6 36.6 55.5 37.2 54.5 37.9 53.8 38.5 53.6 39.1 53.8 39.8 54.5 40.4 55.5 41.0 56.6 navy
text 29.6 66.6 "+" center bold size=7.6
text 54.0 54 "v_{sig}" left size=7.2
pline 36.0 77.6 46.0 77.6 48.2 81.2 52.5 74 56.8 81.2 61.2 74 65.5 81.2 69.8 74 72.0 77.6 82.0 77.6 navy
text 59.0 85 "R_{sig}" center size=7.2
pline 82.0 77.6 120.0 77.6 navy
pline 142.0 127.6 142.0 88.6 navy
pline 142.0 66.6 142.0 64.1 145.6 61.9 138.4 57.6 145.6 53.3 138.4 48.9 145.6 44.6 138.4 40.3 142.0 38.1 142.0 35.6 navy
text 154.0 48.5 "R_{L}" left size=7.2
line 29.0 29.6 43.0 29.6 navy
line 31.5 26.6 40.5 26.6 navy
line 34.0 23.6 38.0 23.6 navy
line 36.0 35.6 36.0 29.6 navy
line 135.0 29.6 149.0 29.6 navy
line 137.5 26.6 146.5 26.6 navy
line 140.0 23.6 144.0 23.6 navy
line 142.0 35.6 142.0 29.6 navy
line 142.0 66.6 162.0 66.6 navy
text 166.0 64 "v_{o}" left size=7
dot 142.0 66.6
text 96.0 7 "ac circuit" center bold size=7
pline 330.0 127.6 330.0 118.6 navy
pline 330.0 100.6 330.0 91.6 navy
poly 330.0 119.6 339.0 109.6 330.0 99.6 321.0 109.6 fill=white
arrow 330.0 115.6 330.0 103 navy
text 316.0 107 "i" right size=7.2
line 324.0 127.6 336.0 127.6 navy
pline 330.0 91.6 330.0 86.6 333.6 85.1 326.4 82.1 333.6 79.1 326.4 76.1 333.6 73.1 326.4 70.1 330.0 68.6 330.0 63.6 navy
text 342.0 75 "1/g_{m}" left size=7.2
pline 330.0 63.6 330.0 58.6 333.6 57.1 326.4 54.1 333.6 51.1 326.4 48.1 333.6 45.1 326.4 42.1 330.0 40.6 330.0 35.6 navy
text 342.0 47 "R_{L}" left size=7.2
line 330.0 35.6 330.0 29.6 navy
line 323.0 29.6 337.0 29.6 navy
line 325.5 26.6 334.5 26.6 navy
line 328.0 23.6 332.0 23.6 navy
pline 270.0 91.6 330.0 91.6 navy
dot 330.0 91.6
dot 330.0 63.6
text 266.0 89 "v_{i}" right size=7.2
pline 330.0 63.6 374.0 63.6 navy
text 378.0 61 "v_{o}" left size=7
text 324.0 7 "with the T model" center bold size=7
text 340.0 125 "ac ground" left size=6.6
:::

The drain is at ac ground, the input goes to the gate and the output is taken from the **source**. 1/g_{m} and R_{L} form a voltage divider (r_{o} is in parallel with R_{L}):

- **R_{in} = R_{G}** (very high)
- **A_{v} = (R_{L}∥r_{o})/[(R_{L}∥r_{o}) + 1/g_{m}]**, a little below 1, not inverted
- **A_{vo} = r_{o}/(r_{o} + 1/g_{m}) ≈ 1**
- **R_{o} = (1/g_{m})∥r_{o} ≈ 1/g_{m}** (small)

The source voltage **follows** the gate voltage. The circuit is a **voltage buffer**: it connects a source with a high resistance to a small load. It is also the output stage of amplifiers with several stages.

:::note Example 11 (source follower)
g_{m} = 1 mA/V, r_{o} = 100 kΩ, R_{L} = 10 kΩ. Find A_{v} and R_{o}.
R_{L}∥r_{o} = 9.09 kΩ. A_{v} = 9.09/(9.09 + 1) = **0.90**. R_{o} = 1∥100 = **0.99 kΩ**.
:::

| | CS | CS with R_{s} | CG | Source follower |
|---|---|---|---|---|
| **R_{in}** | R_{G} | R_{G} | 1/g_{m} | R_{G} |
| **A_{v}** | −g_{m}(R_{D}∥R_{L}) | −g_{m}(R_{D}∥R_{L})/(1 + g_{m}R_{s}) | g_{m}(R_{D}∥R_{L}) | R_{L}/(R_{L} + 1/g_{m}) |
| **R_{o}** | R_{D}∥r_{o} | R_{D} | R_{D} | 1/g_{m} |
| **Use** | Main gain | Large signals | Current buffer | Voltage buffer |

# 2.13 Practice (with answers)

:::panel
1. In which region does a MOSFET amplifier work? (**Saturation**)
2. What is the overdrive voltage? (**v_{GS} − V_{t}**)
3. Why is fixing V_{GS} a bad way of biasing? (**V_{t} and W/L differ between devices**)
4. Why does R_{S} make the bias stable? (**Negative feedback: V_{GS} falls when I_{D} grows**)
5. Why may R_{G1} and R_{G2} be some megaohms? (**The gate takes no current**)
6. Why is the transistor with drain-to-gate feedback always in saturation? (**V_{DS} = V_{GS} > V_{OV}**)
7. State the small-signal condition of a MOSFET. (**v_{gs} much smaller than 2V_{OV}**)
8. Write the voltage gain of the basic MOSFET amplifier. (**−g_{m}R_{D}**)
9. Write g_{m} in terms of I_{D} and V_{OV}. (**2I_{D}/V_{OV}**)
10. What is the resistance seen at the source of a MOSFET? (**1/g_{m}**)
11. What is done with a dc current source in the ac circuit? (**It is opened**)
12. Name the three MOSFET amplifier configurations. (**CS, CG, CD**)
13. Write R_{in}, A_{vo} and R_{o} of a CS amplifier. (**R_{G}, −g_{m}(R_{D}∥r_{o}), R_{D}∥r_{o}**)
14. By which factor does R_{s} lower the gain? (**1 + g_{m}R_{s}**)
:::

# 2.14 Quick Revision

:::panel
**MOSFET:** saturation: v_{DS} ≥ v_{OV}, i_{D} = ½k_{n}v_{OV}^{2}, k_{n} = µ_{n}C_{ox}W/L, r_{o} = V_{A}/I_{D}.
**Fixing V_{GS}:** large spread of I_{D}, because V_{t}, C_{ox}, W/L and temperature change.
**Fixing V_{G}:** V_{G} = V_{GS} + R_{S}I_{D}; feedback by R_{S}; two supplies: V_{SS} = V_{GS} + R_{S}I_{D}; thirds rule.
**Drain-to-gate feedback:** V_{GS} = V_{DS}; V_{DD} = V_{GS} + R_{D}I_{D}; always in saturation.
**Small signal:** i_{d} = g_{m}v_{gs}, v_{gs} << 2V_{OV}, A_{v} = −g_{m}R_{D}.
**g_{m}** = k_{n}V_{OV} = √(2k_{n}I_{D}) = 2I_{D}/V_{OV}.
**Models:** source g_{m}v_{gs} with r_{o}; T model: 1/g_{m} from source to gate, gate current zero.
**G_{v}** = [R_{in}/(R_{in} + R_{sig})]A_{vo}[R_{L}/(R_{L} + R_{o})].
**CS:** R_{in} = R_{G}; A_{v} = −g_{m}(R_{D}∥R_{L}∥r_{o}); R_{o} = R_{D}∥r_{o}.
**CS with R_{s}:** A_{v} = −g_{m}(R_{D}∥R_{L})/(1 + g_{m}R_{s}); larger input, wider bandwidth.
**CG:** R_{in} = 1/g_{m}; A_{v} = +g_{m}(R_{D}∥R_{L}); R_{o} = R_{D}; current buffer.
**Source follower:** A_{v} ≈ 1, R_{o} ≈ 1/g_{m}; voltage buffer.
:::

# 2.15 Important Exam Questions

:::panel
1. Explain the structure and the working of an n-channel enhancement MOSFET. Write the current equations.
2. Explain biasing by fixing V_{GS}. Why is it not a good technique?
3. Explain biasing by fixing V_{G} and connecting a resistance in the source.
4. Explain biasing with a drain-to-gate feedback resistor.
5. Derive the signal current in the drain and the voltage gain of a MOSFET amplifier. State the small-signal condition.
6. Define transconductance and derive its three expressions.
7. Draw the small-signal models of the MOSFET. Develop the T equivalent circuit model.
8. Explain the basic MOSFET configurations. Define R_{in}, A_{vo}, R_{o} and G_{v} and derive the overall gain.
9. Analyse the CS amplifier. Derive R_{in}, A_{vo}, R_{o} and G_{v}.
10. Analyse the CS amplifier with a source resistance. What are the advantages?
11. Analyse the common-gate amplifier. Where is it used?
12. Analyse the source follower. Compare the MOSFET amplifier configurations.
:::
