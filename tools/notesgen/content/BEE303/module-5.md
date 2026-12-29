---
code: BEE303
subject: Analog Electronic Circuits
scheme: VTU 2022 Scheme
module: 5
title: FETs
syllabus: FETs: construction, working and characteristics of JFET and MOSFET (enhancement and depletion type), biasing of JFET and MOSFET: fixed bias configuration, self bias configuration, voltage divider biasing. Analysis and design of JFET (only common source configuration with fixed bias) and MOSFET amplifiers.
---

# 5.1 JFET: Construction and Working

A **field-effect transistor (FET)** controls the current with an **electric field**. The gate takes almost no current. Only one type of charge carries the current: it is **unipolar**. Types: **JFET** and **MOSFET** (depletion and enhancement type), each with n-channel or p-channel.

:::fig n-channel JFET: the depletion regions (white) close the channel
type: draw
size: 460 159
poly 40.0 41.6 84.0 41.6 84.0 131.6 40.0 131.6 thin fill=blue
poly 31.0 67.6 40.0 67.6 40.0 105.6 31.0 105.6 thin fill=pink
poly 84.0 67.6 93.0 67.6 93.0 105.6 84.0 105.6 thin fill=pink
text 62.0 47 "n" center bold size=7.4
text 35.5 84 "p" center bold size=7.2
text 88.5 84 "p" center bold size=7.2
poly 40.0 65.6 40.0 109.6 45.0 105.6 43.5 67.6 thin fill=white
poly 84.0 65.6 84.0 109.6 79.0 105.6 80.5 67.6 thin fill=white
line 62.0 131.6 62.0 143.6 navy
line 62.0 41.6 62.0 29.6 navy
line 31.0 86.6 18.0 86.6 navy
text 62.0 147 "D" center bold size=7.4
text 62.0 21 "S" center bold size=7.4
text 13.0 84 "G" center bold size=7.4
text 62.0 7 "V_{GS} = 0: wide channel" center bold size=7
arrow 62.0 125.6 62.0 113.6 red
poly 180.0 41.6 224.0 41.6 224.0 131.6 180.0 131.6 thin fill=blue
poly 171.0 67.6 180.0 67.6 180.0 105.6 171.0 105.6 thin fill=pink
poly 224.0 67.6 233.0 67.6 233.0 105.6 224.0 105.6 thin fill=pink
text 202.0 47 "n" center bold size=7.4
text 175.5 84 "p" center bold size=7.2
text 228.5 84 "p" center bold size=7.2
poly 180.0 65.6 180.0 109.6 195.0 105.6 187.7 67.6 thin fill=white
poly 224.0 65.6 224.0 109.6 209.0 105.6 216.3 67.6 thin fill=white
line 202.0 131.6 202.0 143.6 navy
line 202.0 41.6 202.0 29.6 navy
line 171.0 86.6 158.0 86.6 navy
text 202.0 147 "D" center bold size=7.4
text 202.0 21 "S" center bold size=7.4
text 153.0 84 "G" center bold size=7.4
text 202.0 7 "V_{GS} negative: narrow" center bold size=7
arrow 202.0 125.6 202.0 113.6 red
poly 320.0 41.6 364.0 41.6 364.0 131.6 320.0 131.6 thin fill=blue
poly 311.0 67.6 320.0 67.6 320.0 105.6 311.0 105.6 thin fill=pink
poly 364.0 67.6 373.0 67.6 373.0 105.6 364.0 105.6 thin fill=pink
text 342.0 47 "n" center bold size=7.4
text 315.5 84 "p" center bold size=7.2
text 368.5 84 "p" center bold size=7.2
poly 320.0 65.6 320.0 109.6 341.4 105.6 335.0 67.6 thin fill=white
poly 364.0 65.6 364.0 109.6 342.6 105.6 349.0 67.6 thin fill=white
line 342.0 131.6 342.0 143.6 navy
line 342.0 41.6 342.0 29.6 navy
line 311.0 86.6 298.0 86.6 navy
text 342.0 147 "D" center bold size=7.4
text 342.0 21 "S" center bold size=7.4
text 293.0 84 "G" center bold size=7.4
text 342.0 7 "V_{GS} = V_{P}: closed" center bold size=7
circle 419.0 107.6 14.5 thin fill=cream
line 417.0 99.6 417.0 115.6 thick
line 417.0 113.6 426.0 113.6 navy
line 426.0 113.6 426.0 118.6 navy
line 417.0 101.6 426.0 101.6 navy
line 426.0 101.6 426.0 96.6 navy
arrow 404.0 107.6 416.6 107.6 navy
pline 426.0 118.6 426.0 129.6 navy
pline 426.0 96.6 426.0 85.6 navy
text 426.0 132 "D" center size=7.2
text 426.0 77 "S" center size=7.2
text 400.0 105 "G" right size=7.2
text 420.0 65 "n-channel" center size=6.8
:::

**Construction (n-channel):** a bar of n-type silicon with the terminals **drain (D)** and **source (S)** at the ends. Two p-type regions at the sides are joined to the **gate (G)**. The path between them is the **channel**.

**Working:**

- **V_{GS} = 0, V_{DS} small:** electrons flow from source to drain; the channel works as a resistor.
- **V_{DS} grows:** the pn junctions are reverse biased, most strongly near the drain. The depletion region becomes wider there. At V_{DS} = |V_{P}| (**pinch-off voltage**) the current stays constant: **I_{DSS}**.
- **V_{GS} negative:** the depletion regions are wider from the beginning, so the current is smaller.
- **V_{GS} = V_{P}:** the channel is closed, I_{D} = 0.

| BJT | FET |
|---|---|
| Controlled by a current | Controlled by a voltage |
| Bipolar | Unipolar |
| Small input resistance (kΩ) | Very high input resistance (MΩ) |
| High voltage gain | Smaller gain |
| Can have thermal runaway | No thermal runaway |
| More noise | Less noise, smaller in ICs |

# 5.2 JFET Characteristics

:::fig Drain and transfer characteristics of a JFET (V_{P} = −4 V)
type: draw
size: 460 155
arrow 28.0 35.6 218.0 35.6 navy
arrow 28.0 35.6 28.0 147.6 navy
text 218.0 24 "V_{DS}" right size=7
text 32.0 143 "I_{D}" left size=7
pline 28.0 35.6 33.0 49.7 38.0 62.5 43.0 74.1 48.0 84.5 53.0 93.7 58.0 101.6 63.0 108.3 68.0 113.8 73.0 118.1 78.0 121.2 83.0 123 88.0 123.6 186.0 126.2 blue
text 189.0 123.6 "V_{GS} = 0 V" left size=6.8
pline 28.0 35.6 31.8 43.5 35.5 50.7 39.2 57.3 43.0 63.1 46.8 68.3 50.5 72.7 54.2 76.5 58.0 79.6 61.8 82 65.5 83.7 69.2 84.8 73.0 85.1 186.0 86.6 blue
text 189.0 84 "−1 V" left size=6.8
pline 28.0 35.6 30.5 39.1 33.0 42.3 35.5 45.2 38.0 47.8 40.5 50.1 43.0 52.1 45.5 53.8 48.0 55.2 50.5 56.2 53.0 57 55.5 57.4 58.0 57.6 186.0 58.3 blue
text 189.0 55.7 "−2 V" left size=6.8
pline 28.0 35.6 29.2 36.5 30.5 37.3 31.8 38 33.0 38.7 34.2 39.2 35.5 39.7 36.8 40.1 38.0 40.5 39.2 40.8 40.5 40.9 41.8 41.1 43.0 41.1 186.0 41.3 blue
text 189.0 38.7 "−3 V" left size=6.8
pline 28.0 35.6 33.0 36.2 38.0 38 43.0 41.1 48.0 45.4 53.0 50.9 58.0 57.6 63.0 65.5 68.0 74.7 73.0 85.1 78.0 96.7 83.0 109.5 88.0 123.6 dash
text 38.0 129 "ohmic" left size=6.6
text 132.0 131 "saturation (pinch-off)" center size=6.6
text 88.0 24 "|V_{P}|" center size=7
line 88.0 35.6 88.0 123.6 hidden
text 24.0 121 "I_{DSS}" right size=7
text 118.0 7 "drain characteristics" center bold size=7
arrow 300.0 35.6 436.0 35.6 navy
arrow 420.0 35.6 420.0 147.6 navy
pline 316.0 35.6 321.2 35.8 326.4 36.5 331.6 37.6 336.8 39.1 342.0 41.1 347.2 43.5 352.4 46.4 357.6 49.7 362.8 53.4 368.0 57.6 373.2 62.2 378.4 67.3 383.6 72.8 388.8 78.7 394.0 85.1 399.2 91.9 404.4 99.2 409.6 106.9 414.8 115 420.0 123.6 red
text 425.0 141 "I_{D}" left size=7
text 426.0 121 "I_{DSS}" left size=7
text 316.0 24 "V_{P}" center size=7
text 300.0 24 "V_{GS}" center size=7
text 368.0 24 "V_{P}/2" center size=7
line 368.0 35.6 368.0 57.6 hidden
line 368.0 57.6 420.0 57.6 hidden
text 426.0 55 "I_{DSS}/4" left size=7
text 368.0 7 "transfer characteristic" center bold size=7
:::

**Drain characteristics (I_{D} against V_{DS}):**

- **Ohmic region:** the channel is a resistor controlled by V_{GS} (voltage-variable resistor).
- **Saturation (pinch-off) region:** I_{D} is almost constant: the region for amplifiers.
- **Cutoff:** V_{GS} ≤ V_{P}. **Breakdown:** at very large V_{DS}.

**Transfer characteristic (I_{D} against V_{GS}), Shockley's equation:**

**I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²**

| V_{GS} | 0 | 0.3V_{P} | 0.5V_{P} | V_{P} |
|---|---|---|---|---|
| **I_{D}** | I_{DSS} | I_{DSS}/2 | I_{DSS}/4 | 0 |

**Parameters:**

- **Transconductance:** g_{m} = ΔI_{D}/ΔV_{GS} = g_{m0}(1 − V_{GS}/V_{P}), with **g_{m0} = 2I_{DSS}/|V_{P}|**
- **Drain resistance:** r_{d} = ΔV_{DS}/ΔI_{D}
- **Amplification factor:** **µ = g_{m}r_{d}**

:::note Example 1 (Shockley's equation)
I_{DSS} = 10 mA, V_{P} = −4 V. Find I_{D} and g_{m} at V_{GS} = −1.5 V.
1 − 1.5/4 = 0.625. I_{D} = 10 × 0.625² = **3.91 mA**. g_{m0} = 20/4 = 5 mS, g_{m} = 5 × 0.625 = **3.13 mS**.
:::

# 5.3 MOSFET: Construction, Working and Characteristics

In a **metal-oxide-semiconductor FET** the gate is insulated from the channel by a thin layer of **SiO_{2}**. The input resistance is extremely high (10^{10} Ω and more).

:::fig n-channel MOSFETs: depletion and enhancement type
type: draw
size: 460 126
poly 16.0 37.6 146.0 37.6 146.0 83.6 16.0 83.6 thin fill=pink
poly 28.0 65.6 58.0 65.6 58.0 83.6 28.0 83.6 thin fill=blue
poly 104.0 65.6 134.0 65.6 134.0 83.6 104.0 83.6 thin fill=blue
text 43.0 72 "n^{+}" center bold size=7
text 119.0 72 "n^{+}" center bold size=7
text 81.0 47 "p substrate" center size=7.2
poly 58.0 76.6 104.0 76.6 104.0 83.6 58.0 83.6 thin fill=blue
text 81.0 65 "n-channel" center size=6.4
poly 56.0 83.6 106.0 83.6 106.0 88.6 56.0 88.6 thin fill=cream
poly 58.0 88.6 104.0 88.6 104.0 94.6 58.0 94.6 thin fill=grey
line 43.0 83.6 43.0 109.6 navy
text 43.0 114 "S" center bold size=7.4
line 81.0 94.6 81.0 109.6 navy
text 81.0 114 "G" center bold size=7.4
line 119.0 83.6 119.0 109.6 navy
text 119.0 114 "D" center bold size=7.4
line 104.0 86.6 132.0 101.6 thin
dot 104.0 86.6
text 132.0 99 "SiO_{2}" 6.6 size=6.8
line 81.0 37.6 81.0 29.6 navy
text 81.0 21 "SS" center size=7
text 81.0 7 "depletion type: channel is built in" center bold size=7
poly 230.0 37.6 360.0 37.6 360.0 83.6 230.0 83.6 thin fill=pink
poly 242.0 65.6 272.0 65.6 272.0 83.6 242.0 83.6 thin fill=blue
poly 318.0 65.6 348.0 65.6 348.0 83.6 318.0 83.6 thin fill=blue
text 257.0 72 "n^{+}" center bold size=7
text 333.0 72 "n^{+}" center bold size=7
text 295.0 47 "p substrate" center size=7.2
poly 270.0 83.6 320.0 83.6 320.0 88.6 270.0 88.6 thin fill=cream
poly 272.0 88.6 318.0 88.6 318.0 94.6 272.0 94.6 thin fill=grey
line 257.0 83.6 257.0 109.6 navy
text 257.0 114 "S" center bold size=7.4
line 295.0 94.6 295.0 109.6 navy
text 295.0 114 "G" center bold size=7.4
line 333.0 83.6 333.0 109.6 navy
text 333.0 114 "D" center bold size=7.4
line 318.0 86.6 346.0 101.6 thin
dot 318.0 86.6
text 346.0 99 "SiO_{2}" 6.6 size=6.8
line 295.0 37.6 295.0 29.6 navy
text 295.0 21 "SS" center size=7
text 295.0 7 "enhancement type: no channel" center bold size=7
circle 191.0 73.6 14.5 thin fill=cream
line 176.0 73.6 186.0 73.6 navy
line 186.0 66.6 186.0 80.6 navy
line 189.4 65.6 189.4 81.6 thick
line 189.4 79.6 198.0 79.6 navy
line 198.0 79.6 198.0 84.6 navy
line 189.4 67.6 198.0 67.6 navy
line 198.0 62.6 198.0 67.6 navy
line 198.0 73.6 198.0 67.6 navy
arrow 198.0 73.6 189.8 73.6 navy
pline 198.0 84.6 198.0 97.6 navy
pline 198.0 62.6 198.0 49.6 navy
text 198.0 101 "D" center size=7
text 198.0 40 "S" center size=7
circle 405.0 73.6 14.5 thin fill=cream
line 390.0 73.6 400.0 73.6 navy
line 400.0 66.6 400.0 80.6 navy
line 403.4 65.6 403.4 69.6 thick
line 403.4 71.6 403.4 75.6 thick
line 403.4 77.6 403.4 81.6 thick
line 403.4 79.6 412.0 79.6 navy
line 412.0 79.6 412.0 84.6 navy
line 403.4 67.6 412.0 67.6 navy
line 412.0 62.6 412.0 67.6 navy
line 412.0 73.6 412.0 67.6 navy
arrow 412.0 73.6 403.8 73.6 navy
pline 412.0 84.6 412.0 97.6 navy
pline 412.0 62.6 412.0 49.6 navy
text 412.0 101 "D" center size=7
text 412.0 40 "S" center size=7
:::

**Depletion type:** an n-channel is **built in** between the n^{+} regions.

- **V_{GS} = 0:** the current I_{DSS} flows.
- **V_{GS} negative:** the gate pushes electrons out of the channel, I_{D} falls (**depletion mode**).
- **V_{GS} positive:** more electrons come into the channel, I_{D} is larger than I_{DSS} (**enhancement mode**).
- Equation: **I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²**, as in the JFET.

**Enhancement type:** there is **no channel** at V_{GS} = 0, so I_{D} = 0.

- When V_{GS} is above the **threshold voltage V_{T}**, electrons collect below the oxide and form an **induced channel**.
- Equation: **I_{D} = k(V_{GS} − V_{T})²** with **k = I_{D(on)}/(V_{GS(on)} − V_{T})²**
- Saturation begins at V_{DS} = V_{GS} − V_{T}.

:::fig Transfer characteristics of n-channel MOSFETs
type: draw
size: 460 159
arrow 52.0 39.6 194.0 39.6 navy
arrow 122.0 39.6 122.0 151.6 navy
pline 62.0 39.6 66.3 39.9 70.5 40.6 74.8 42 79.0 43.8 83.3 46.2 87.6 49 91.8 52.4 96.1 56.4 100.3 60.8 104.6 65.8 108.9 71.3 113.1 77.3 117.4 83.9 121.6 91 125.9 98.6 130.2 106.7 134.4 115.4 138.7 124.5 142.9 134.2 147.2 144.5 red
text 62.0 28 "V_{P}" center size=7
text 192.0 28 "V_{GS}" right size=7
text 118.0 147 "I_{D}" right size=7
dot 122.0 91.6
text 127.0 85 "I_{DSS}" left size=7
text 88.0 103 "depletion" center size=6.8
text 170.0 103 "enhancement" center size=6.8
text 122.0 7 "depletion MOSFET" center bold size=7
arrow 270.0 39.6 430.0 39.6 navy
arrow 270.0 39.6 270.0 151.6 navy
pline 314.0 39.6 317.8 39.8 321.6 40.5 325.4 41.7 329.2 43.3 333.0 45.4 336.8 47.9 340.6 50.9 344.4 54.3 348.2 58.2 352.0 62.6 355.8 67.4 359.6 72.7 363.4 78.5 367.2 84.7 371.0 91.4 374.8 98.5 378.6 106.1 382.4 114.1 386.2 122.6 390.0 131.6 red
text 314.0 28 "V_{T}" center size=7
text 428.0 28 "V_{GS}" right size=7
text 275.0 147 "I_{D}" left size=7
dot 378.0 104.8
text 373.0 102.2 "I_{D(on)}" right size=7
line 378.0 39.6 378.0 104.8 hidden
text 378.0 28 "V_{GS(on)}" center size=7
text 344.0 7 "enhancement MOSFET" center bold size=7
:::

**Drain characteristics** look like those of the JFET. For the depletion type there are also curves for positive V_{GS}; for the enhancement type all curves belong to V_{GS} above V_{T}.

| | Depletion MOSFET | Enhancement MOSFET |
|---|---|---|
| **Channel** | Built in | Induced by the gate voltage |
| **At V_{GS} = 0** | On (I_{DSS}) | Off |
| **V_{GS} of an n-channel** | Negative and positive | Only positive |
| **Symbol** | Full line | Broken line |

**Care:** the thin oxide is destroyed by static electricity; keep the terminals shorted until the MOSFET is in the circuit.

:::note Example 2 (MOSFET currents)
(a) Depletion type: I_{DSS} = 6 mA, V_{P} = −3 V, V_{GS} = +1 V. (b) Enhancement type: I_{D(on)} = 6 mA at V_{GS(on)} = 8 V, V_{T} = 3 V. Find I_{D} at V_{GS} = 6 V.
(a) I_{D} = 6 × (1 + 1/3)² = **10.7 mA**. (b) k = 6/25 = 0.24 mA/V². I_{D} = 0.24 × 3² = **2.16 mA**.
:::

# 5.4 Biasing of FETs: Fixed, Self and Voltage Divider Bias

For all FET circuits: **I_{G} ≈ 0** and **I_{D} = I_{S}**. The Q point is the common solution of the **bias line** and **Shockley's equation**.

:::fig Bias circuits of a JFET
type: draw
size: 460 168
circle 87.0 91.6 14.5 thin fill=cream
line 85.0 83.6 85.0 99.6 thick
line 85.0 97.6 94.0 97.6 navy
line 94.0 97.6 94.0 102.6 navy
line 85.0 85.6 94.0 85.6 navy
line 94.0 85.6 94.0 80.6 navy
arrow 72.0 91.6 84.6 91.6 navy
line 88.0 151.6 100.0 151.6 thick
text 94.0 156 "+V_{DD}" center bold size=7.2
pline 36.0 91.6 72.0 91.6 navy
dot 36.0 91.6
pline 94.0 151.6 94.0 140.1 97.6 137.9 90.4 133.6 97.6 129.3 90.4 124.9 97.6 120.6 90.4 116.3 94.0 114.1 94.0 102.6 navy
text 106.0 124.5 "R_{D}" left size=7.2
pline 94.0 80.6 94.0 43.6 navy
line 87.0 37.6 101.0 37.6 navy
line 89.5 34.6 98.5 34.6 navy
line 92.0 31.6 96.0 31.6 navy
line 94.0 43.6 94.0 37.6 navy
pline 36.0 91.6 36.0 80.6 39.6 78.4 32.4 74.1 39.6 69.8 32.4 65.4 39.6 61.1 32.4 56.8 36.0 54.6 36.0 43.6 navy
text 24.0 65 "R_{G}" right size=7.2
text 70.0 7 "fixed bias" center bold size=7
pline 14.0 91.6 36.0 91.6 navy
circle 12.0 91.6 2 thin fill=white
text 7.0 89 "v_{i}" right size=7.2
circle 231.0 91.6 14.5 thin fill=cream
line 229.0 83.6 229.0 99.6 thick
line 229.0 97.6 238.0 97.6 navy
line 238.0 97.6 238.0 102.6 navy
line 229.0 85.6 238.0 85.6 navy
line 238.0 85.6 238.0 80.6 navy
arrow 216.0 91.6 228.6 91.6 navy
line 232.0 151.6 244.0 151.6 thick
text 238.0 156 "+V_{DD}" center bold size=7.2
pline 180.0 91.6 216.0 91.6 navy
dot 180.0 91.6
pline 238.0 151.6 238.0 140.1 241.6 137.9 234.4 133.6 241.6 129.3 234.4 124.9 241.6 120.6 234.4 116.3 238.0 114.1 238.0 102.6 navy
text 250.0 124.5 "R_{D}" left size=7.2
pline 238.0 80.6 238.0 75.1 241.6 72.9 234.4 68.6 241.6 64.3 234.4 59.9 241.6 55.6 234.4 51.3 238.0 49.1 238.0 43.6 navy
text 250.0 59.5 "R_{S}" left size=7.2
line 231.0 37.6 245.0 37.6 navy
line 233.5 34.6 242.5 34.6 navy
line 236.0 31.6 240.0 31.6 navy
line 238.0 43.6 238.0 37.6 navy
pline 180.0 91.6 180.0 80.6 183.6 78.4 176.4 74.1 183.6 69.8 176.4 65.4 183.6 61.1 176.4 56.8 180.0 54.6 180.0 43.6 navy
text 168.0 65 "R_{G}" right size=7.2
line 173.0 37.6 187.0 37.6 navy
line 175.5 34.6 184.5 34.6 navy
line 178.0 31.6 182.0 31.6 navy
line 180.0 43.6 180.0 37.6 navy
text 214.0 7 "self bias" center bold size=7
pline 158.0 91.6 180.0 91.6 navy
circle 156.0 91.6 2 thin fill=white
text 151.0 89 "v_{i}" right size=7.2
circle 381.0 91.6 14.5 thin fill=cream
line 379.0 83.6 379.0 99.6 thick
line 379.0 97.6 388.0 97.6 navy
line 388.0 97.6 388.0 102.6 navy
line 379.0 85.6 388.0 85.6 navy
line 388.0 85.6 388.0 80.6 navy
arrow 366.0 91.6 378.6 91.6 navy
line 382.0 151.6 394.0 151.6 thick
text 388.0 156 "+V_{DD}" center bold size=7.2
pline 330.0 151.6 388.0 151.6 navy
dot 388.0 151.6
pline 330.0 91.6 366.0 91.6 navy
dot 330.0 91.6
pline 388.0 151.6 388.0 140.1 391.6 137.9 384.4 133.6 391.6 129.3 384.4 124.9 391.6 120.6 384.4 116.3 388.0 114.1 388.0 102.6 navy
text 400.0 124.5 "R_{D}" left size=7.2
pline 388.0 80.6 388.0 75.1 391.6 72.9 384.4 68.6 391.6 64.3 384.4 59.9 391.6 55.6 384.4 51.3 388.0 49.1 388.0 43.6 navy
text 400.0 59.5 "R_{S}" left size=7.2
line 381.0 37.6 395.0 37.6 navy
line 383.5 34.6 392.5 34.6 navy
line 386.0 31.6 390.0 31.6 navy
line 388.0 43.6 388.0 37.6 navy
pline 330.0 151.6 330.0 134.6 333.6 132.4 326.4 128.1 333.6 123.8 326.4 119.4 333.6 115.1 326.4 110.8 330.0 108.6 330.0 91.6 navy
text 318.0 119 "R_{1}" right size=7.2
pline 330.0 91.6 330.0 80.6 333.6 78.4 326.4 74.1 333.6 69.8 326.4 65.4 333.6 61.1 326.4 56.8 330.0 54.6 330.0 43.6 navy
text 318.0 65 "R_{2}" right size=7.2
line 323.0 37.6 337.0 37.6 navy
line 325.5 34.6 334.5 34.6 navy
line 328.0 31.6 332.0 31.6 navy
line 330.0 43.6 330.0 37.6 navy
text 364.0 7 "voltage divider bias" center bold size=7
pline 308.0 91.6 330.0 91.6 navy
circle 306.0 91.6 2 thin fill=white
text 301.0 89 "v_{i}" right size=7.2
line 36.0 43.6 36.0 37.6 navy
line 31.5 37.6 40.5 37.6 thick
line 28.0 32.6 44.0 32.6 navy
line 36.0 32.6 36.0 29.6 navy
line 36.0 29.6 36.0 23.6 navy
line 29.0 23.6 43.0 23.6 navy
line 31.5 20.6 40.5 20.6 navy
line 34.0 17.6 38.0 17.6 navy
text 24.0 32 "V_{GG}" right size=7
:::

**Fixed bias:** no current flows in R_{G}, so **V_{GS} = −V_{GG}**. Then I_{D} from Shockley's equation, **V_{DS} = V_{DD} − I_{D}R_{D}**. It needs a second supply, and the Q point changes with the device.

**Self bias:** the drain current makes a voltage across R_{S}. The gate is at 0 V, so **V_{GS} = −I_{D}R_{S}** and **V_{DS} = V_{DD} − I_{D}(R_{D} + R_{S})**. One supply is enough. If I_{D} grows, V_{GS} becomes more negative and brings I_{D} back: stable.

**Voltage divider bias:** **V_{G} = V_{DD}R_{2}/(R_{1} + R_{2})**, **V_{GS} = V_{G} − I_{D}R_{S}**, V_{DS} = V_{DD} − I_{D}(R_{D} + R_{S}). The bias line is flatter, so the Q point is the most stable.

:::fig The Q point is where the bias line meets the transfer curve
type: draw
size: 460 151
arrow 30.0 35.6 192.0 35.6 navy
arrow 176.0 35.6 176.0 143.6 navy
pline 56.0 35.6 62.0 35.8 68.0 36.5 74.0 37.5 80.0 39 86.0 41 92.0 43.3 98.0 46.1 104.0 49.4 110.0 53 116.0 57.1 122.0 61.6 128.0 66.6 134.0 71.9 140.0 77.7 146.0 84 152.0 90.6 158.0 97.7 164.0 105.3 170.0 113.2 176.0 121.6 red
text 56.0 24 "V_{P}" center size=7
text 181.0 139 "I_{D}" left size=7
text 181.0 119 "I_{DSS}" left size=7
pline 131.0 35.6 131.0 131.6 blue
dot 131.0 69.2
text 127.0 133 "fixed bias" center size=6.8
pline 176.0 35.6 74.0 64.8 gold
dot 111.6 54.1
text 68.0 69 "self bias" center size=6.8
text 109.6 59.5 "Q" right bold size=7.4
text 125.0 70.6 "Q" right bold size=7.4
text 110.0 7 "fixed and self bias" center bold size=7
arrow 270.0 35.6 432.0 35.6 navy
arrow 360.0 35.6 360.0 143.6 navy
pline 292.0 35.6 295.4 35.8 298.8 36.5 302.2 37.5 305.6 39 309.0 41 312.4 43.3 315.8 46.1 319.2 49.4 322.6 53 326.0 57.1 329.4 61.6 332.8 66.6 336.2 71.9 339.6 77.7 343.0 84 346.4 90.6 349.8 97.7 353.2 105.3 356.6 113.2 360.0 121.6 red
pline 411.0 35.6 298.8 64 blue
dot 326.0 57.1
text 323.0 62.5 "Q" right bold size=7.4
text 411.0 24 "V_{G}" center size=7
text 292.0 24 "V_{P}" center size=7
text 366.0 52.9 "V_{G}/R_{S}" left size=7
text 365.0 139 "I_{D}" left size=7
text 360.0 7 "voltage divider bias" center bold size=7
:::

**Graphical method:** 1. Draw the transfer curve with the four points of the table. 2. Draw the bias line: self bias through the origin and (−I_{DSS}R_{S}/2, I_{DSS}/2); divider bias through (V_{G}, 0) and (0, V_{G}/R_{S}). 3. The crossing is the Q point.

:::note Example 3 (fixed bias and self bias)
I_{DSS} = 10 mA, V_{P} = −4 V, V_{DD} = 16 V, R_{D} = 2 kΩ. Find the Q point (a) with V_{GG} = 1.5 V, (b) with self bias, R_{S} = 1 kΩ.
(a) I_{D} = 10 × 0.625² = **3.91 mA**, V_{DS} = 16 − 7.8 = **8.2 V**. (b) I_{D} = 10(1 − I_{D}/4)² gives 0.625I_{D}² − 6I_{D} + 10 = 0, I_{D} = **2.15 mA** (the other root 7.45 mA would need V_{GS} beyond V_{P}). V_{GS} = −2.15 V, V_{DS} = 16 − 2.15 × 3 = **9.6 V**.
:::
:::note Example 4 (voltage divider bias)
The same JFET with V_{DD} = 18 V, R_{1} = 1.5 MΩ, R_{2} = 300 kΩ, R_{D} = 2.2 kΩ, R_{S} = 2 kΩ. Find the Q point.
V_{G} = 18 × 0.3/1.8 = 3 V. V_{GS} = 3 − 2I_{D}. Try I_{D} = 2.5 mA: V_{GS} = −2 V, and 10(1 − 0.5)² = 2.5 mA: correct. I_{D} = **2.5 mA**, V_{GS} = **−2 V**, V_{DS} = 18 − 2.5 × 4.2 = **7.5 V**.
:::

# 5.5 Biasing of MOSFETs

**Depletion MOSFET:** the same circuits as for the JFET. The Q point may also lie at positive V_{GS}; **zero bias (V_{GS} = 0)** is possible: I_{D} = I_{DSS}.

**Enhancement MOSFET:** V_{GS} must be above V_{T}, so self bias and fixed negative bias do not work. Two circuits are used:

- **Drain feedback bias:** R_{F} (some MΩ) joins drain and gate. No current flows in R_{F}, so **V_{GS} = V_{DS} = V_{DD} − I_{D}R_{D}**. The transistor is always in saturation. If I_{D} grows, V_{DS} and V_{GS} fall: stable.
- **Voltage divider bias:** **V_{GS} = V_{G} − I_{D}R_{S}**, V_{G} = V_{DD}R_{2}/(R_{1} + R_{2}).

In both cases **I_{D} = k(V_{GS} − V_{T})²** gives the second equation.

:::fig Amplifiers with an enhancement MOSFET
type: draw
size: 460 152
circle 123.0 73.6 14.5 thin fill=cream
line 108.0 73.6 118.0 73.6 navy
line 118.0 66.6 118.0 80.6 navy
line 121.4 65.6 121.4 69.6 thick
line 121.4 71.6 121.4 75.6 thick
line 121.4 77.6 121.4 81.6 thick
line 121.4 79.6 130.0 79.6 navy
line 130.0 79.6 130.0 84.6 navy
line 121.4 67.6 130.0 67.6 navy
line 130.0 62.6 130.0 67.6 navy
line 130.0 73.6 130.0 67.6 navy
arrow 130.0 73.6 121.8 73.6 navy
line 124.0 135.6 136.0 135.6 thick
text 130.0 140 "+V_{DD}" center bold size=7.2
pline 70.0 73.6 108.0 73.6 navy
dot 70.0 73.6
pline 130.0 135.6 130.0 132.6 133.6 130.4 126.4 126.1 133.6 121.8 126.4 117.4 133.6 113.1 126.4 108.8 130.0 106.6 130.0 103.6 navy
text 142.0 117 "R_{D}" left size=7.2
pline 130.0 103.6 130.0 84.6 navy
dot 130.0 103.6
pline 70.0 103.6 70.0 101.6 73.6 99.4 66.4 95.1 73.6 90.8 66.4 86.4 73.6 82.1 66.4 77.8 70.0 75.6 70.0 73.6 navy
text 58.0 86 "R_{F}" right size=7.2
pline 70.0 103.6 130.0 103.6 navy
pline 130.0 62.6 130.0 31.6 navy
line 123.0 25.6 137.0 25.6 navy
line 125.5 22.6 134.5 22.6 navy
line 128.0 19.6 132.0 19.6 navy
line 130.0 31.6 130.0 25.6 navy
pline 38.0 73.6 52.0 73.6 navy
pline 56.0 73.6 70.0 73.6 navy
pline 52.0 65.6 52.0 81.6 thick
pline 56.0 65.6 56.0 81.6 thick
circle 36.0 73.6 2 thin fill=white
text 31.0 71 "v_{i}" right size=7.2
pline 130.0 103.6 146.0 103.6 navy
pline 150.0 103.6 166.0 103.6 navy
pline 146.0 95.6 146.0 111.6 thick
pline 150.0 95.6 150.0 111.6 thick
circle 168.0 103.6 2 thin fill=white
text 173.0 101 "v_{o}" left size=7.2
text 110.0 7 "drain feedback bias" center bold size=7
circle 317.0 73.6 14.5 thin fill=cream
line 302.0 73.6 312.0 73.6 navy
line 312.0 66.6 312.0 80.6 navy
line 315.4 65.6 315.4 69.6 thick
line 315.4 71.6 315.4 75.6 thick
line 315.4 77.6 315.4 81.6 thick
line 315.4 79.6 324.0 79.6 navy
line 324.0 79.6 324.0 84.6 navy
line 315.4 67.6 324.0 67.6 navy
line 324.0 62.6 324.0 67.6 navy
line 324.0 73.6 324.0 67.6 navy
arrow 324.0 73.6 315.8 73.6 navy
line 318.0 135.6 330.0 135.6 thick
text 324.0 140 "+V_{DD}" center bold size=7.2
pline 260.0 73.6 302.0 73.6 navy
dot 260.0 73.6
pline 260.0 135.6 324.0 135.6 navy
dot 324.0 135.6
pline 260.0 135.6 260.0 117.6 263.6 115.4 256.4 111.1 263.6 106.8 256.4 102.4 263.6 98.1 256.4 93.8 260.0 91.6 260.0 73.6 navy
text 248.0 102 "R_{1}" right size=7.2
pline 260.0 73.6 260.0 65.6 263.6 63.4 256.4 59.1 263.6 54.8 256.4 50.4 263.6 46.1 256.4 41.8 260.0 39.6 260.0 31.6 navy
text 248.0 50 "R_{2}" right size=7.2
line 253.0 25.6 267.0 25.6 navy
line 255.5 22.6 264.5 22.6 navy
line 258.0 19.6 262.0 19.6 navy
line 260.0 31.6 260.0 25.6 navy
pline 324.0 135.6 324.0 132.6 327.6 130.4 320.4 126.1 327.6 121.8 320.4 117.4 327.6 113.1 320.4 108.8 324.0 106.6 324.0 103.6 navy
text 336.0 117 "R_{D}" left size=7.2
pline 324.0 103.6 324.0 84.6 navy
dot 324.0 103.6
pline 324.0 62.6 324.0 60.1 327.6 57.9 320.4 53.6 327.6 49.3 320.4 44.9 327.6 40.6 320.4 36.3 324.0 34.1 324.0 31.6 navy
text 311.0 44.5 "R_{S}" right size=7.2
line 317.0 25.6 331.0 25.6 navy
line 319.5 22.6 328.5 22.6 navy
line 322.0 19.6 326.0 19.6 navy
line 324.0 31.6 324.0 25.6 navy
pline 228.0 73.6 242.0 73.6 navy
pline 246.0 73.6 260.0 73.6 navy
pline 242.0 65.6 242.0 81.6 thick
pline 246.0 65.6 246.0 81.6 thick
circle 226.0 73.6 2 thin fill=white
text 221.0 71 "v_{i}" right size=7.2
pline 324.0 103.6 340.0 103.6 navy
pline 344.0 103.6 360.0 103.6 navy
pline 340.0 95.6 340.0 111.6 thick
pline 344.0 95.6 344.0 111.6 thick
circle 362.0 103.6 2 thin fill=white
text 367.0 101 "v_{o}" left size=7.2
pline 324.0 62.6 352.0 62.6 navy
dot 324.0 62.6
pline 352.0 62.6 352.0 49.1 navy
pline 352.0 45.1 352.0 31.6 navy
pline 344.0 49.1 360.0 49.1 thick
pline 344.0 45.1 360.0 45.1 thick
text 365.0 44.5 "C_{S}" left size=7.2
line 352.0 31.6 352.0 25.6 navy
line 345.0 25.6 359.0 25.6 navy
line 347.5 22.6 356.5 22.6 navy
line 350.0 19.6 354.0 19.6 navy
text 310.0 7 "voltage divider bias" center bold size=7
:::

:::note Example 5 (drain feedback bias)
Enhancement MOSFET with k = 0.24 mA/V², V_{T} = 3 V, V_{DD} = 12 V, R_{D} = 2 kΩ. Find the Q point.
V_{GS} = 12 − 2I_{D}. I_{D} = 0.24(9 − 2I_{D})² gives 0.96I_{D}² − 9.64I_{D} + 19.44 = 0. I_{D} = **2.79 mA**, V_{GS} = V_{DS} = **6.41 V**.
:::
:::note Example 6 (divider bias of an enhancement MOSFET)
k = 0.5 mA/V², V_{T} = 2 V, V_{DD} = 20 V, R_{1} = R_{2} = 10 MΩ, R_{D} = 4 kΩ, R_{S} = 3 kΩ. Find the Q point.
V_{G} = 10 V. V_{GS} = 10 − 3I_{D}. Try I_{D} = 2 mA: V_{GS} = 4 V and 0.5(4 − 2)² = 2 mA: correct. I_{D} = **2 mA**, V_{GS} = **4 V**, V_{DS} = 20 − 2 × 7 = **6 V** (above V_{GS} − V_{T} = 2 V: saturation).
:::
:::note Example 7 (zero bias of a depletion MOSFET)
I_{DSS} = 6 mA, V_{DD} = 18 V, R_{D} = 1.5 kΩ, V_{GS} = 0. Find the Q point.
I_{D} = I_{DSS} = **6 mA**. V_{DS} = 18 − 6 × 1.5 = **9 V**.
:::

**p-channel devices** work in the same way with **all voltages and currents reversed**: V_{DD} is negative, the JFET needs a positive V_{GS}, the enhancement type a negative V_{T}. Holes carry the current; they are slower, so p-channel devices need more area.

**Uses of FETs:** input stage of amplifiers and measuring instruments (high input resistance, little noise), electronic switches, voltage-variable resistors, constant-current sources, digital circuits (CMOS), power converters (power MOSFET).

# 5.6 JFET Common-Source Amplifier with Fixed Bias

:::fig JFET common-source amplifier and its equivalent circuit
type: draw
size: 460 170
circle 89.0 89.6 14.5 thin fill=cream
line 87.0 81.6 87.0 97.6 thick
line 87.0 95.6 96.0 95.6 navy
line 96.0 95.6 96.0 100.6 navy
line 87.0 83.6 96.0 83.6 navy
line 96.0 83.6 96.0 78.6 navy
arrow 74.0 89.6 86.6 89.6 navy
line 90.0 153.6 102.0 153.6 thick
text 96.0 158 "+V_{DD}" center bold size=7.2
pline 40.0 89.6 74.0 89.6 navy
dot 40.0 89.6
pline 96.0 153.6 96.0 151.6 99.6 149.4 92.4 145.1 99.6 140.8 92.4 136.4 99.6 132.1 92.4 127.8 96.0 125.6 96.0 123.6 navy
text 84.0 136 "R_{D}" right size=7.2
pline 96.0 123.6 96.0 100.6 navy
dot 96.0 123.6
pline 40.0 89.6 40.0 80.6 43.6 78.4 36.4 74.1 43.6 69.8 36.4 65.4 43.6 61.1 36.4 56.8 40.0 54.6 40.0 45.6 navy
text 28.0 65 "R_{G}" right size=7.2
pline 96.0 78.6 96.0 45.6 navy
line 89.0 39.6 103.0 39.6 navy
line 91.5 36.6 100.5 36.6 navy
line 94.0 33.6 98.0 33.6 navy
line 96.0 45.6 96.0 39.6 navy
pline 10.0 89.6 23.0 89.6 navy
pline 27.0 89.6 40.0 89.6 navy
pline 23.0 81.6 23.0 97.6 thick
pline 27.0 81.6 27.0 97.6 thick
text 25.0 100 "C_{1}" center size=7.2
circle 8.0 89.6 2 thin fill=white
text 3.0 87 "v_{i}" right size=7.2
pline 96.0 123.6 113.0 123.6 navy
pline 117.0 123.6 134.0 123.6 navy
pline 113.0 115.6 113.0 131.6 thick
pline 117.0 115.6 117.0 131.6 thick
text 115.0 134 "C_{2}" center size=7.2
circle 136.0 123.6 2 thin fill=white
text 141.0 121 "v_{o}" left size=7.2
line 40.0 45.6 40.0 39.6 navy
line 35.5 39.6 44.5 39.6 thick
line 32.0 34.6 48.0 34.6 navy
line 40.0 34.6 40.0 31.6 navy
line 40.0 31.6 40.0 25.6 navy
line 33.0 25.6 47.0 25.6 navy
line 35.5 22.6 44.5 22.6 navy
line 38.0 19.6 42.0 19.6 navy
text 28.0 34 "V_{GG}" right size=7
text 90.0 7 "CS amplifier with fixed bias" center bold size=7
circle 216.0 125.6 2 thin fill=white
text 211.0 123 "v_{i}" right size=7.2
pline 218.0 125.6 272.0 125.6 navy
pline 250.0 125.6 250.0 102.6 253.6 100.9 246.4 97.6 253.6 94.3 246.4 90.9 253.6 87.6 246.4 84.3 250.0 82.6 250.0 59.6 navy
text 262.0 90 "R_{G}" left size=7.2
text 276.0 123 "G" left size=7.2
circle 272.0 125.6 1.6 thin fill=white
text 282.0 90 "v_{gs}" left size=7.2
pline 218.0 59.6 430.0 59.6 navy
circle 216.0 59.6 2 thin fill=white
pline 334.0 125.6 334.0 101.6 navy
pline 334.0 83.6 334.0 59.6 navy
poly 334.0 102.6 343.0 92.6 334.0 82.6 325.0 92.6 fill=white
arrow 334.0 98.6 334.0 86 navy
text 321.0 90 "g_{m}v_{gs}" right size=7.2
pline 364.0 125.6 364.0 102.6 367.6 100.9 360.4 97.6 367.6 94.3 360.4 90.9 367.6 87.6 360.4 84.3 364.0 82.6 364.0 59.6 navy
text 375.0 90 "r_{d}" left size=7.2
pline 402.0 125.6 402.0 102.6 405.6 100.9 398.4 97.6 405.6 94.3 398.4 90.9 405.6 87.6 398.4 84.3 402.0 82.6 402.0 59.6 navy
text 413.0 90 "R_{D}" left size=7.2
pline 334.0 125.6 430.0 125.6 navy
circle 432.0 125.6 2 thin fill=white
text 437.0 123 "v_{o}" left size=7.2
circle 432.0 59.6 2 thin fill=white
dot 250.0 125.6
dot 250.0 59.6
dot 334.0 59.6
dot 364.0 59.6
dot 402.0 59.6
dot 364.0 125.6
dot 402.0 125.6
text 344.0 131 "D" center size=7.2
text 296.0 50 "S" center size=7.2
text 324.0 7 "equivalent circuit" center bold size=7
:::

In the small-signal model the FET is a **current source g_{m}v_{gs}** with the parallel resistance r_{d}. The gate is open. Capacitors and dc supplies are shorts for ac.

- **Input resistance:** **Z_{i} = R_{G}**
- **Output resistance:** with v_{i} = 0 the source g_{m}v_{gs} is 0: **Z_{o} = R_{D}∥r_{d}** (≈ R_{D} for r_{d} ≥ 10R_{D})
- **Voltage gain:** v_{o} = −g_{m}v_{gs}(R_{D}∥r_{d}) and v_{gs} = v_{i}: **A_{v} = −g_{m}(R_{D}∥r_{d}) ≈ −g_{m}R_{D}**
- The minus sign means a phase shift of **180°**.

**With self bias:** C_{S} bypasses R_{S}: the same formulas. Without C_{S}: **A_{v} = −g_{m}R_{D}/[1 + g_{m}R_{S} + (R_{D} + R_{S})/r_{d}]**: smaller. **With divider bias:** Z_{i} = R_{1}∥R_{2}.

:::note Example 8 (analysis)
I_{DSS} = 10 mA, V_{P} = −4 V, V_{GS} = −1.5 V, r_{d} = 40 kΩ, R_{D} = 2 kΩ, R_{G} = 1 MΩ. Find Z_{i}, Z_{o} and A_{v}.
g_{m} = 5 × 0.625 = 3.13 mS. Z_{i} = **1 MΩ**. Z_{o} = 2∥40 = **1.9 kΩ**. A_{v} = −3.13 × 1.905 = **−5.95**.
:::

**Design steps:** 1. Choose V_{GS} (often V_{P}/4) and find g_{m} and I_{D}. 2. R_{D}∥r_{d} = |A_{v}|/g_{m}, from it R_{D}. 3. Check V_{DS} = V_{DD} − I_{D}R_{D} > |V_{P}| − |V_{GS}|. 4. R_{G} = 1 MΩ, C_{1} and C_{2} from the lowest frequency.

:::note Example 9 (design of a JFET CS amplifier)
Design a stage with the gain −9. I_{DSS} = 10 mA, V_{P} = −4 V, r_{d} = 50 kΩ, V_{DD} = 24 V.
V_{GS} = −1 V: g_{m} = 5 × 0.75 = 3.75 mS, I_{D} = 10 × 0.75² = 5.63 mA. R_{D}∥r_{d} = 9/3.75 = 2.4 kΩ, so 1/R_{D} = 1/2.4 − 1/50: R_{D} = **2.52 kΩ**. V_{DS} = 24 − 5.63 × 2.52 = **9.8 V**: more than 3 V, saturation. R_{G} = **1 MΩ**, V_{GG} = **1 V**.
:::

# 5.7 MOSFET Amplifiers: Analysis and Design

**Small-signal model:** the same as for the JFET. Only g_{m} is different:

- **Depletion MOSFET:** g_{m} = g_{m0}(1 − V_{GS}/V_{P}); it may be larger than g_{m0} for positive V_{GS}.
- **Enhancement MOSFET:** **g_{m} = 2k(V_{GS} − V_{T})**

**Depletion MOSFET amplifier (fixed, self or divider bias):** Z_{i} = R_{G} or R_{1}∥R_{2}, Z_{o} = R_{D}∥r_{d}, A_{v} = −g_{m}(R_{D}∥r_{d}).

**Enhancement MOSFET with drain feedback:** R_{F} joins output and input. The current in R_{F} is (v_{i} − v_{o})/R_{F}:

- **Z_{i} = R_{F}/[1 + g_{m}(R_{D}∥r_{d})]** (R_{F} much larger than R_{D}∥r_{d})
- **Z_{o} = R_{F}∥r_{d}∥R_{D} ≈ R_{D}**
- **A_{v} = −g_{m}(R_{F}∥r_{d}∥R_{D}) ≈ −g_{m}R_{D}**

**Enhancement MOSFET with divider bias:** Z_{i} = R_{1}∥R_{2}, Z_{o} = R_{D}∥r_{d}, A_{v} = −g_{m}(R_{D}∥r_{d}).

:::note Example 10 (amplifier with drain feedback)
Enhancement MOSFET with k = 0.24 mA/V², V_{T} = 3 V and V_{GS} = 6.41 V. R_{D} = 2 kΩ, r_{d} = 50 kΩ, R_{F} = 10 MΩ. Find g_{m}, A_{v}, Z_{i} and Z_{o}.
g_{m} = 2 × 0.24 × 3.41 = **1.64 mS**. R_{D}∥r_{d} = 1.92 kΩ. A_{v} = −1.64 × 1.92 = **−3.15**. Z_{i} = 10/(1 + 3.15) = **2.41 MΩ**. Z_{o} ≈ **1.92 kΩ**.
:::

**Design steps for drain feedback bias:** 1. Choose I_{D} and V_{DS} = V_{GS} = V_{T} + √(I_{D}/k). 2. R_{D} = (V_{DD} − V_{DS})/I_{D}. 3. g_{m} = 2k(V_{GS} − V_{T}) and A_{v} = −g_{m}R_{D}. 4. R_{F} = 1 to 10 MΩ.

:::note Example 11 (design with an enhancement MOSFET)
k = 0.5 mA/V², V_{T} = 2 V, V_{DD} = 15 V. Design the drain feedback circuit for I_{D} = 2 mA and find the gain (r_{d} very large).
V_{GS} = 2 + √(2/0.5) = **4 V** = V_{DS}. R_{D} = (15 − 4)/2 mA = **5.5 kΩ**. g_{m} = 2 × 0.5 × 2 = 2 mS. A_{v} = −2 × 5.5 = **−11**. R_{F} = **10 MΩ**.
:::

| Circuit | Z_{i} | Z_{o} | A_{v} |
|---|---|---|---|
| **Common source** | R_{G} | R_{D}∥r_{d} | −g_{m}(R_{D}∥r_{d}) |
| **Common drain (source follower)** | R_{G} | R_{S}∥(1/g_{m}) | g_{m}R_{S}/(1 + g_{m}R_{S}) |
| **Common gate** | R_{S}∥(1/g_{m}) | R_{D}∥r_{d} | +g_{m}R_{D} |

# 5.8 Practice (with answers)

:::panel
1. Why is a FET called unipolar? (**Only one type of charge carries the current**)
2. What is I_{DSS}? (**The largest drain current, with V_{GS} = 0**)
3. Write Shockley's equation. (**I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²**)
4. How large is I_{D} at V_{GS} = V_{P}/2? (**I_{DSS}/4**)
5. Which MOSFET has no channel at V_{GS} = 0? (**The enhancement type**)
6. Why is the input resistance of a MOSFET so high? (**The gate is insulated by SiO_{2}**)
7. Write V_{GS} for self bias. (**−I_{D}R_{S}**)
8. Which bias circuit needs two supplies? (**Fixed bias**)
9. How is a p-channel FET biased? (**Like an n-channel FET with all voltages reversed**)
10. Why can self bias not be used for an enhancement MOSFET? (**It needs a V_{GS} above V_{T}**)
11. Write the voltage gain of a CS amplifier. (**−g_{m}(R_{D}∥r_{d})**)
12. What is the input resistance of the fixed bias CS amplifier? (**R_{G}**)
13. Write g_{m} of an enhancement MOSFET. (**2k(V_{GS} − V_{T})**)
14. How large is the gain of a source follower? (**A little below 1**)
:::

# 5.9 Quick Revision

:::panel
**JFET:** voltage-controlled, unipolar; I_{DSS} at V_{GS} = 0; closed at V_{GS} = V_{P}.
**Shockley:** I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²; g_{m} = g_{m0}(1 − V_{GS}/V_{P}), g_{m0} = 2I_{DSS}/|V_{P}|.
**MOSFET:** depletion: I_{D} = I_{DSS}(1 − V_{GS}/V_{P})², both signs of V_{GS}; enhancement: I_{D} = k(V_{GS} − V_{T})².
**FET bias:** fixed V_{GS} = −V_{GG}; self V_{GS} = −I_{D}R_{S}; divider V_{GS} = V_{G} − I_{D}R_{S}.
**E-MOSFET bias:** drain feedback V_{GS} = V_{DS} = V_{DD} − I_{D}R_{D}; or voltage divider.
**CS amplifier:** Z_{i} = R_{G}, Z_{o} = R_{D}∥r_{d}, A_{v} = −g_{m}(R_{D}∥r_{d}).
**MOSFET amplifier:** g_{m} = 2k(V_{GS} − V_{T}); drain feedback: Z_{i} = R_{F}/(1 + g_{m}R_{D}), A_{v} ≈ −g_{m}R_{D}.
:::

# 5.10 Important Exam Questions

:::panel
1. Explain the construction and the working of an n-channel JFET. Compare BJT and FET.
2. Draw and explain the drain and transfer characteristics of a JFET. Define its parameters.
3. Explain the construction, the working and the characteristics of depletion and enhancement MOSFETs.
4. Analyse the fixed bias, self bias and voltage divider bias circuits of a JFET. How is the Q point found graphically?
5. Explain the bias circuits of depletion and enhancement MOSFETs.
6. Analyse the JFET common-source amplifier with fixed bias. Write the design steps.
7. Analyse the enhancement MOSFET amplifier with drain feedback bias. Write the design steps.
:::
