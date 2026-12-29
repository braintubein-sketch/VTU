---
code: BEE303
subject: Analog Electronic Circuits
scheme: VTU 2022 Scheme
module: 2
title: Transistor at Low Frequencies and Frequency Response
syllabus: Transistor at low frequencies: hybrid model, h-parameters for CE, CC and CB modes, mid-band analysis of single stage amplifier, simplified hybrid model, analysis for CE, CB and CC (emitter voltage follower circuit) modes, Miller's theorem and its dual, analysis for collector to base bias circuit and CE with un-bypassed emitter resistor. Transistor frequency response: general frequency considerations, effect of various capacitors on frequency response, Miller effect capacitance, high frequency response, hybrid-pi model, CE short circuit current gain using hybrid-pi model, multistage frequency effects.
---

# 2.1 Hybrid Model and h-Parameters

A transistor in a small-signal amplifier is treated as a **two-port network**. The input voltage V_{1} and the output current I_{2} are written with I_{1} and V_{2}:

**V_{1} = h_{11}I_{1} + h_{12}V_{2}** and **I_{2} = h_{21}I_{1} + h_{22}V_{2}**

:::fig Two-port network and its hybrid model
type: draw
size: 460 121
poly 34.0 37.6 94.0 37.6 94.0 89.6 34.0 89.6 thin fill=blue
text 64.0 61 "two-port" center bold size=7.4
pline 12.0 79.6 34.0 79.6 navy
pline 12.0 47.6 34.0 47.6 navy
pline 94.0 79.6 116.0 79.6 navy
pline 94.0 47.6 116.0 47.6 navy
arrow 14.0 79.6 28.0 79.6 red
text 20.0 85 "I_{1}" center size=7
arrow 114.0 79.6 100.0 79.6 red
text 108.0 85 "I_{2}" center size=7
text 12.0 61 "V_{1}" center size=7.2
text 118.0 61 "V_{2}" center size=7.2
text 64.0 7 "network" center bold size=7
circle 180.0 95.6 2 thin fill=white
text 175.0 93 "" right size=7.2
pline 182.0 95.6 196.0 95.6 navy
pline 196.0 95.6 205.0 95.6 206.7 99.2 210.0 92 213.3 99.2 216.7 92 220.0 99.2 223.3 92 225.0 95.6 234.0 95.6 navy
text 215.0 102 "h_{i}" center size=7.2
pline 234.0 95.6 242.0 95.6 navy
pline 242.0 95.6 242.0 71.6 navy
pline 242.0 53.6 242.0 29.6 navy
poly 242.0 72.6 251.0 62.6 242.0 52.6 233.0 62.6 fill=white
text 242.0 64 "+" center bold size=7.6
text 242.0 55.8 "−" center bold size=7.6
text 254.0 60 "h_{r}V_{2}" left size=7.2
pline 182.0 29.6 388.0 29.6 navy
circle 180.0 29.6 2 thin fill=white
circle 390.0 29.6 2 thin fill=white
circle 390.0 95.6 2 thin fill=white
text 396.0 93 "" left size=7.2
pline 314.0 95.6 314.0 71.6 navy
pline 314.0 53.6 314.0 29.6 navy
poly 314.0 72.6 323.0 62.6 314.0 52.6 305.0 62.6 fill=white
arrow 314.0 68.6 314.0 56 navy
text 301.0 60 "h_{f}I_{1}" right size=7.2
pline 348.0 95.6 348.0 72.6 351.6 70.9 344.4 67.6 351.6 64.3 344.4 60.9 351.6 57.6 344.4 54.3 348.0 52.6 348.0 29.6 navy
text 360.0 60 "1/h_{o}" left size=7.2
pline 314.0 95.6 388.0 95.6 navy
dot 348.0 95.6
dot 348.0 29.6
arrow 184.0 103.6 200.0 103.6 red
text 192.0 109 "I_{1}" center size=7
arrow 388.0 103.6 372.0 103.6 red
text 380.0 109 "I_{2}" center size=7
text 285.0 7 "hybrid equivalent circuit" center bold size=7
:::

| Parameter | Definition | Meaning | Unit |
|---|---|---|---|
| **h_{i} = h_{11}** | V_{1}/I_{1} with V_{2} = 0 | Input resistance, output shorted | Ω |
| **h_{r} = h_{12}** | V_{1}/V_{2} with I_{1} = 0 | Reverse voltage gain, input open | – |
| **h_{f} = h_{21}** | I_{2}/I_{1} with V_{2} = 0 | Forward current gain, output shorted | – |
| **h_{o} = h_{22}** | I_{2}/V_{2} with I_{1} = 0 | Output conductance, input open | S |

They are called **hybrid** because their units are mixed. A second letter shows the configuration: **e, b or c** (h_{ie}, h_{fe}, h_{ib}, h_{fc} …).

**The three configurations**

:::fig The three transistor configurations
type: draw
size: 460 109
circle 81.0 69.6 14.5 thin fill=cream
line 66.0 69.6 76.0 69.6 navy
line 76.0 61.6 76.0 77.6 thick
line 76.0 73.6 88.0 80.6 navy
arrow 76.0 65.6 88.0 58.6 navy
pline 88.0 58.6 88.0 31.6 navy
line 81.0 25.6 95.0 25.6 navy
line 83.5 22.6 92.5 22.6 navy
line 86.0 19.6 90.0 19.6 navy
line 88.0 31.6 88.0 25.6 navy
pline 28.0 69.6 66.0 69.6 navy
pline 88.0 80.6 88.0 99.6 navy
circle 26.0 69.6 2 thin fill=white
text 21.0 67 "in" right size=7.2
pline 88.0 99.6 112.0 99.6 navy
circle 114.0 99.6 2 thin fill=white
text 119.0 97 "out" left size=7.2
text 74.0 7 "common emitter" center bold size=7
circle 224.0 75.6 14.5 thin fill=cream
line 216.0 70.6 232.0 70.6 thick
pline 224.0 70.6 224.0 31.6 navy
line 224.0 31.6 224.0 25.6 navy
line 217.0 25.6 231.0 25.6 navy
line 219.5 22.6 228.5 22.6 navy
line 222.0 19.6 226.0 19.6 navy
pline 178.0 89.6 208.0 89.6 navy
line 208.0 89.6 220.0 70.6 navy
arrow 218.0 73.6 211.0 85.1 navy
line 228.0 70.6 240.0 89.6 navy
pline 240.0 89.6 270.0 89.6 navy
circle 176.0 89.6 2 thin fill=white
text 171.0 87 "in" right size=7.2
circle 272.0 89.6 2 thin fill=white
text 277.0 87 "out" left size=7.2
text 224.0 7 "common base" center bold size=7
circle 381.0 69.6 14.5 thin fill=cream
line 366.0 69.6 376.0 69.6 navy
line 376.0 61.6 376.0 77.6 thick
line 376.0 73.6 388.0 80.6 navy
arrow 376.0 65.6 388.0 58.6 navy
pline 328.0 69.6 366.0 69.6 navy
pline 388.0 80.6 388.0 99.6 navy
pline 388.0 99.6 412.0 99.6 412.0 31.6 navy
line 412.0 31.6 412.0 25.6 navy
line 405.0 25.6 419.0 25.6 navy
line 407.5 22.6 416.5 22.6 navy
line 410.0 19.6 414.0 19.6 navy
circle 326.0 69.6 2 thin fill=white
text 321.0 67 "in" right size=7.2
pline 388.0 58.6 388.0 41.6 432.0 41.6 navy
circle 434.0 41.6 2 thin fill=white
text 439.0 39 "out" left size=7.2
text 374.0 7 "common collector" center bold size=7
:::

| Parameter | CE | CB | CC |
|---|---|---|---|
| **h_{i}** | 1100 Ω | 22 Ω | 1100 Ω |
| **h_{r}** | 2.5 × 10^{−4} | 3 × 10^{−4} | ≈ 1 |
| **h_{f}** | 50 | −0.98 | −51 |
| **h_{o}** | 25 µS | 0.49 µS | 25 µS |

**Conversion from CE values:**

- **CB:** h_{ib} = h_{ie}/(1 + h_{fe}), h_{fb} = −h_{fe}/(1 + h_{fe}), h_{ob} = h_{oe}/(1 + h_{fe}), h_{rb} = h_{ie}h_{oe}/(1 + h_{fe}) − h_{re}
- **CC:** h_{ic} = h_{ie}, h_{rc} = 1 − h_{re} ≈ 1, h_{fc} = −(1 + h_{fe}), h_{oc} = h_{oe}

**Why h-parameters are used:** they are real numbers at audio frequencies, easy to measure, and are given by the manufacturers. **Limit:** they are valid only for small signals and change with the Q point and temperature.

# 2.2 Amplifier Analysis with h-Parameters

The transistor (any configuration) is replaced by its hybrid model. The source has the resistance R_{s}, the load is R_{L}.

:::fig Amplifier with the hybrid model of the transistor
type: draw
size: 460 121.4
pline 68.0 83 68.0 59 navy
pline 68.0 41 68.0 17 navy
circle 68.0 50 9 fill=white
text 68.0 51.8 "+" center bold size=8
text 68.0 42.8 "−" center bold size=8
text 54.0 47.4 "V_{s}" right size=7.2
pline 68.0 83 76.0 83 navy
pline 76.0 83 83.0 83 84.7 86.6 88.0 79.4 91.3 86.6 94.7 79.4 98.0 86.6 101.3 79.4 103.0 83 110.0 83 navy
text 93.0 89.4 "R_{s}" center size=7.2
pline 110.0 83 122.0 83 navy
pline 68.0 17 122.0 17 navy
pline 122.0 83 138.0 83 navy
pline 138.0 83 147.0 83 148.7 86.6 152.0 79.4 155.3 86.6 158.7 79.4 162.0 86.6 165.3 79.4 167.0 83 176.0 83 navy
text 157.0 89.4 "h_{i}" center size=7.2
pline 176.0 83 184.0 83 navy
pline 184.0 83 184.0 59 navy
pline 184.0 41 184.0 17 navy
poly 184.0 60 193.0 50 184.0 40 175.0 50 fill=white
text 184.0 51.4 "+" center bold size=7.6
text 184.0 43.2 "−" center bold size=7.6
text 196.0 47.4 "h_{r}V_{2}" left size=7.2
pline 252.0 83 252.0 59 navy
pline 252.0 41 252.0 17 navy
poly 252.0 60 261.0 50 252.0 40 243.0 50 fill=white
arrow 252.0 56 252.0 43.4 navy
text 239.0 47.4 "h_{f}I_{1}" right size=7.2
pline 288.0 83 288.0 60 291.6 58.3 284.4 55 291.6 51.7 284.4 48.3 291.6 45 284.4 41.7 288.0 40 288.0 17 navy
text 300.0 47.4 "1/h_{o}" left size=7.2
pline 252.0 83 354.0 83 navy
pline 122.0 17 354.0 17 navy
pline 354.0 83 354.0 60 357.6 58.3 350.4 55 357.6 51.7 350.4 48.3 357.6 45 350.4 41.7 354.0 40 354.0 17 navy
text 366.0 47.4 "R_{L}" left size=7.2
dot 288.0 83
dot 288.0 17
pline 122.0 7 122.0 105 322.0 105 322.0 7 122.0 7 dash
text 222.0 109.4 "transistor" center size=7
arrow 110.0 91 126.0 91 red
text 118.0 96.4 "I_{1}" center size=7
arrow 350.0 91 334.0 91 red
text 342.0 96.4 "I_{2}" center size=7
arrow 116.0 31 130.0 31 red
text 134.0 28.4 "Z_{i}" left size=7
:::

- **Current gain:** at the output I_{2} = h_{f}I_{1} + h_{o}V_{2} and V_{2} = −I_{2}R_{L}. So **A_{I} = −I_{2}/I_{1} = −h_{f}/(1 + h_{o}R_{L})**.
- **Input resistance:** V_{1} = h_{i}I_{1} + h_{r}V_{2} and V_{2} = A_{I}I_{1}R_{L}. So **Z_{i} = V_{1}/I_{1} = h_{i} + h_{r}A_{I}R_{L}**.
- **Voltage gain:** **A_{V} = V_{2}/V_{1} = A_{I}R_{L}/Z_{i}**.
- **Output admittance:** V_{s} = 0 and I_{1} = −h_{r}V_{2}/(h_{i} + R_{s}). So **Y_{o} = I_{2}/V_{2} = h_{o} − h_{f}h_{r}/(h_{i} + R_{s})**, Z_{o} = 1/Y_{o}.
- **With the source resistance:** **A_{Vs} = A_{V}Z_{i}/(Z_{i} + R_{s})** and **A_{Is} = A_{I}R_{s}/(Z_{i} + R_{s})**.

:::note Example 1 (exact analysis of a CE amplifier)
h_{ie} = 1.1 kΩ, h_{fe} = 50, h_{re} = 2.5 × 10^{−4}, h_{oe} = 25 µS, R_{L} = 5 kΩ, R_{s} = 1 kΩ. Find A_{I}, Z_{i}, A_{V}, A_{Vs} and Z_{o}.
A_{I} = −50/(1 + 0.125) = **−44.4**. Z_{i} = 1100 − 2.5 × 10^{−4} × 44.4 × 5000 = **1044 Ω**. A_{V} = −44.4 × 5000/1044 = **−213**. A_{Vs} = −213 × 1044/2044 = **−109**. Y_{o} = 25 − 50 × 250/2100 = 19 µS, Z_{o} = **52.5 kΩ**.
:::

# 2.3 Simplified Hybrid Model

h_{re} is very small, so the source h_{re}V_{o} is left out. If **h_{oe}R_{L} < 0.1**, the resistance 1/h_{oe} is left out too. Only **h_{ie} and h_{fe}** remain. The error is below 10 %.

| Quantity | CE | CE with R_{E} | CC | CB |
|---|---|---|---|---|
| **A_{I}** | −h_{fe} | −h_{fe} | 1 + h_{fe} | h_{fe}/(1 + h_{fe}) |
| **Z_{i}** | h_{ie} | h_{ie} + (1 + h_{fe})R_{E} | h_{ie} + (1 + h_{fe})R_{L} | h_{ie}/(1 + h_{fe}) |
| **A_{V}** | −h_{fe}R_{L}/h_{ie} | −h_{fe}R_{L}/Z_{i} | 1 − h_{ie}/Z_{i} | h_{fe}R_{L}/h_{ie} |
| **Z_{o}** | Very large | Very large | (R_{s} + h_{ie})/(1 + h_{fe}) | Very large |

**Comparison:** CE gives both voltage and current gain (most used). CB has a very small input resistance and is used at high frequencies. CC has a large input and a small output resistance: a buffer.

:::note Example 2 (CB and CC with the simplified model)
h_{ie} = 1.5 kΩ, h_{fe} = 100. CB stage with R_{L} = 2 kΩ; CC stage with R_{L} = 2 kΩ, R_{s} = 1 kΩ. Find A_{V}, Z_{i} and Z_{o}.
CB: Z_{i} = 1500/101 = **14.9 Ω**, A_{V} = 100 × 2/1.5 = **+133**. CC: Z_{i} = 1.5 + 101 × 2 = **203.5 kΩ**, A_{V} = 1 − 1.5/203.5 = **0.993**, Z_{o} = 2500/101 = **24.8 Ω**.
:::

# 2.4 Mid-Band Analysis of the CE Amplifier

:::fig CE amplifier with bypassed emitter resistor and its hybrid equivalent
type: draw
size: 460 154
circle 101.0 73.6 14.5 thin fill=cream
line 86.0 73.6 96.0 73.6 navy
line 96.0 65.6 96.0 81.6 thick
line 96.0 77.6 108.0 84.6 navy
arrow 96.0 69.6 108.0 62.6 navy
line 102.0 137.6 114.0 137.6 thick
text 108.0 142 "+V_{CC}" center bold size=7.2
pline 60.0 137.6 60.0 118.6 63.6 116.4 56.4 112.1 63.6 107.8 56.4 103.4 63.6 99.1 56.4 94.8 60.0 92.6 60.0 73.6 navy
text 48.0 103 "R_{1}" right size=7.2
pline 60.0 73.6 60.0 65.6 63.6 63.4 56.4 59.1 63.6 54.8 56.4 50.4 63.6 46.1 56.4 41.8 60.0 39.6 60.0 31.6 navy
text 48.0 50 "R_{2}" right size=7.2
pline 60.0 73.6 86.0 73.6 navy
dot 60.0 73.6
pline 108.0 84.6 108.0 107.6 navy
pline 108.0 137.6 108.0 135.6 111.6 133.4 104.4 129.1 111.6 124.8 104.4 120.4 111.6 116.1 104.4 111.8 108.0 109.6 108.0 107.6 navy
text 120.0 120 "R_{C}" left size=7.2
pline 60.0 137.6 108.0 137.6 navy
pline 108.0 62.6 108.0 60.1 111.6 57.9 104.4 53.6 111.6 49.3 104.4 44.9 111.6 40.6 104.4 36.3 108.0 34.1 108.0 31.6 navy
text 95.0 44.5 "R_{E}" right size=7.2
line 53.0 25.6 67.0 25.6 navy
line 55.5 22.6 64.5 22.6 navy
line 58.0 19.6 62.0 19.6 navy
line 60.0 31.6 60.0 25.6 navy
line 101.0 25.6 115.0 25.6 navy
line 103.5 22.6 112.5 22.6 navy
line 106.0 19.6 110.0 19.6 navy
line 108.0 31.6 108.0 25.6 navy
dot 108.0 137.6
pline 26.0 73.6 41.0 73.6 navy
pline 45.0 73.6 60.0 73.6 navy
pline 41.0 65.6 41.0 81.6 thick
pline 45.0 65.6 45.0 81.6 thick
circle 24.0 73.6 2 thin fill=white
text 19.0 71 "v_{i}" right size=7.2
dot 108.0 107.6
dot 108.0 62.6
pline 108.0 107.6 124.0 107.6 navy
pline 128.0 107.6 144.0 107.6 navy
pline 124.0 99.6 124.0 115.6 thick
pline 128.0 99.6 128.0 115.6 thick
circle 146.0 107.6 2 thin fill=white
text 151.0 105 "v_{o}" left size=7.2
pline 108.0 62.6 132.0 62.6 navy
pline 132.0 62.6 132.0 49.1 navy
pline 132.0 45.1 132.0 31.6 navy
pline 124.0 49.1 140.0 49.1 thick
pline 124.0 45.1 140.0 45.1 thick
text 146.0 44.5 "C_{E}" left size=7.2
line 132.0 31.6 132.0 25.6 navy
line 125.0 25.6 139.0 25.6 navy
line 127.5 22.6 136.5 22.6 navy
line 130.0 19.6 134.0 19.6 navy
text 84.0 7 "CE amplifier" center bold size=7
circle 216.0 111.6 2 thin fill=white
text 211.0 109 "" right size=7.2
pline 218.0 111.6 278.0 111.6 navy
pline 244.0 111.6 244.0 88.6 247.6 86.9 240.4 83.6 247.6 80.3 240.4 76.9 247.6 73.6 240.4 70.3 244.0 68.6 244.0 45.6 navy
text 232.0 76 "R_{B}" right size=7.2
dot 244.0 111.6
dot 244.0 45.6
dot 278.0 45.6
pline 278.0 111.6 278.0 88.6 281.6 86.9 274.4 83.6 281.6 80.3 274.4 76.9 281.6 73.6 274.4 70.3 278.0 68.6 278.0 45.6 navy
text 289.0 76 "h_{ie}" left size=7.2
pline 218.0 45.6 430.0 45.6 navy
circle 216.0 45.6 2 thin fill=white
pline 338.0 111.6 338.0 87.6 navy
pline 338.0 69.6 338.0 45.6 navy
poly 338.0 88.6 347.0 78.6 338.0 68.6 329.0 78.6 fill=white
arrow 338.0 84.6 338.0 72 navy
text 325.0 76 "h_{fe}I_{b}" right size=7.2
pline 366.0 111.6 366.0 88.6 369.6 86.9 362.4 83.6 369.6 80.3 362.4 76.9 369.6 73.6 362.4 70.3 366.0 68.6 366.0 45.6 navy
text 378.0 76 "1/h_{oe}" left size=7.2
pline 338.0 111.6 430.0 111.6 navy
pline 406.0 111.6 406.0 88.6 409.6 86.9 402.4 83.6 409.6 80.3 402.4 76.9 409.6 73.6 402.4 70.3 406.0 68.6 406.0 45.6 navy
text 418.0 76 "R_{C}" left size=7.2
circle 432.0 111.6 2 thin fill=white
circle 432.0 45.6 2 thin fill=white
text 438.0 76 "v_{o}" left size=7.2
text 210.0 76 "v_{i}" right size=7.2
arrow 252.0 119.6 268.0 119.6 red
text 260.0 125 "I_{b}" center size=7
text 324.0 7 "hybrid equivalent" center bold size=7
dot 366.0 111.6
dot 366.0 45.6
dot 406.0 111.6
dot 406.0 45.6
dot 338.0 45.6
:::

In the mid band all coupling and bypass capacitors are **shorts** and V_{CC} is ac ground. With **R_{B} = R_{1}∥R_{2}** and a bypassed emitter resistor:

- Z_{i} = **R_{B}∥h_{ie}**
- Z_{o} = **R_{C}∥(1/h_{oe}) ≈ R_{C}**
- **A_{V} = −h_{fe}(R_{C}∥1/h_{oe})/h_{ie} ≈ −h_{fe}R_{C}/h_{ie}** (with a load: R_{C}∥R_{L})
- The minus sign means a **phase shift of 180°**.

**CE with unbypassed R_{E}:** the emitter current (1 + h_{fe})I_{b} flows through R_{E}:

- Z_{b} = **h_{ie} + (1 + h_{fe})R_{E}**, Z_{i} = R_{B}∥Z_{b}, Z_{o} = R_{C}
- **A_{V} = −h_{fe}R_{C}/Z_{b} ≈ −R_{C}/R_{E}**
- The gain is small but almost independent of the transistor; the input resistance is high.

**Fixed bias:** the same formulas with R_{B} alone.

:::note Example 3 (CE amplifier with and without bypass)
R_{1} = 40 kΩ, R_{2} = 10 kΩ, R_{C} = 4 kΩ, R_{L} = 4 kΩ, R_{E} = 1 kΩ, h_{ie} = 1.5 kΩ, h_{fe} = 100. Find A_{V} and Z_{i} with and without C_{E}.
R_{B} = 8 kΩ, load R_{C}∥R_{L} = 2 kΩ. With C_{E}: A_{V} = −100 × 2/1.5 = **−133**, Z_{i} = 8∥1.5 = **1.26 kΩ**. Without C_{E}: Z_{b} = 1.5 + 101 × 1 = 102.5 kΩ, A_{V} = −200/102.5 = **−1.95**, Z_{i} = 8∥102.5 = **7.42 kΩ**.
:::

# 2.5 Emitter Follower (CC Amplifier)

:::fig Emitter follower and its hybrid equivalent
type: draw
size: 460 158
line 94.0 141.6 106.0 141.6 thick
text 100.0 146 "+V_{CC}" center bold size=7.2
circle 93.0 79.6 14.5 thin fill=cream
line 78.0 79.6 88.0 79.6 navy
line 88.0 71.6 88.0 87.6 thick
line 88.0 83.6 100.0 90.6 navy
arrow 88.0 75.6 100.0 68.6 navy
pline 44.0 141.6 44.0 123.6 47.6 121.4 40.4 117.1 47.6 112.8 40.4 108.4 47.6 104.1 40.4 99.8 44.0 97.6 44.0 79.6 navy
text 32.0 108 "R_{B}" right size=7.2
pline 44.0 141.6 100.0 141.6 navy
dot 100.0 141.6
pline 44.0 79.6 78.0 79.6 navy
dot 44.0 79.6
pline 100.0 141.6 100.0 90.6 navy
pline 100.0 68.6 100.0 63.1 103.6 60.9 96.4 56.6 103.6 52.3 96.4 47.9 103.6 43.6 96.4 39.3 100.0 37.1 100.0 31.6 navy
text 87.0 47.5 "R_{E}" right size=7.2
line 93.0 25.6 107.0 25.6 navy
line 95.5 22.6 104.5 22.6 navy
line 98.0 19.6 102.0 19.6 navy
line 100.0 31.6 100.0 25.6 navy
pline 16.0 79.6 28.0 79.6 navy
pline 32.0 79.6 44.0 79.6 navy
pline 28.0 71.6 28.0 87.6 thick
pline 32.0 71.6 32.0 87.6 thick
circle 14.0 79.6 2 thin fill=white
text 9.0 77 "v_{i}" right size=7.2
dot 100.0 68.6
pline 100.0 68.6 119.0 68.6 navy
pline 123.0 68.6 142.0 68.6 navy
pline 119.0 60.6 119.0 76.6 thick
pline 123.0 60.6 123.0 76.6 thick
circle 144.0 68.6 2 thin fill=white
text 149.0 66 "v_{o}" left size=7.2
text 84.0 7 "emitter follower" center bold size=7
circle 234.0 119.6 2 thin fill=white
text 229.0 117 "b" right size=7.2
pline 236.0 119.6 258.0 119.6 navy
pline 258.0 119.6 268.0 119.6 269.7 123.2 273.0 116 276.3 123.2 279.7 116 283.0 123.2 286.3 116 288.0 119.6 298.0 119.6 navy
text 278.0 126 "h_{ie}" center size=7.2
pline 298.0 119.6 330.0 119.6 navy
text 318.0 125 "e" center size=7.2
pline 330.0 119.6 330.0 93.6 333.6 91.9 326.4 88.6 333.6 85.3 326.4 81.9 333.6 78.6 326.4 75.3 330.0 73.6 330.0 47.6 navy
text 342.0 81 "R_{E}" left size=7.2
pline 236.0 47.6 404.0 47.6 navy
circle 234.0 47.6 2 thin fill=white
pline 384.0 47.6 384.0 74.6 navy
pline 384.0 92.6 384.0 119.6 navy
poly 384.0 73.6 375.0 83.6 384.0 93.6 393.0 83.6 fill=white
arrow 384.0 77.6 384.0 90.2 navy
text 398.0 81 "h_{fe}I_{b}" left size=7.2
pline 384.0 119.6 330.0 119.6 navy
dot 330.0 119.6
dot 330.0 47.6
dot 384.0 47.6
arrow 238.0 127.6 254.0 127.6 red
text 246.0 133 "I_{b}" center size=7
circle 406.0 47.6 2 thin fill=white
text 411.0 45 "c (ground)" left size=7.2
text 350.0 63 "v_{o}" center size=7.2
text 324.0 7 "hybrid equivalent" center bold size=7
:::

The output is taken from the **emitter**; the collector is ac ground. The output voltage follows the input voltage: gain nearly 1, **no phase shift**. This is the **emitter voltage follower**.

- The emitter current is I_{e} = (1 + h_{fe})I_{b}, so v_{o} = (1 + h_{fe})I_{b}R_{E} and v_{i} = h_{ie}I_{b} + v_{o}
- **Z_{b} = h_{ie} + (1 + h_{fe})R_{E}**, **Z_{i} = R_{B}∥Z_{b}**
- **A_{V} = (1 + h_{fe})R_{E}/[h_{ie} + (1 + h_{fe})R_{E}] ≈ 1**
- **Z_{o} = R_{E}∥(R_{s}′ + h_{ie})/(1 + h_{fe})**, with R_{s}′ = R_{s}∥R_{B}
- **A_{I} ≈ (1 + h_{fe})R_{B}/(R_{B} + Z_{b})**

**Uses:** buffer between a source of high resistance and a load of low resistance (impedance matching), last stage of an amplifier.

:::note Example 4 (emitter follower)
R_{B} = 200 kΩ, R_{E} = 2 kΩ, h_{ie} = 1.5 kΩ, h_{fe} = 100, R_{s} = 1 kΩ. Find A_{V}, Z_{i} and Z_{o}.
Z_{b} = 1.5 + 101 × 2 = 203.5 kΩ. A_{V} = 202/203.5 = **0.993**. Z_{i} = 200∥203.5 = **100.9 kΩ**. Z_{o} = 2000∥(995 + 1500)/101 = 2000∥24.7 = **24.4 Ω**.
:::

# 2.6 Miller's Theorem and its Dual

:::fig Miller's theorem and its dual
type: draw
size: 460 122
circle 8.0 69.6 2 thin fill=white
text 3.0 67 "1" right size=7.2
pline 10.0 69.6 52.0 69.6 navy
poly 52.0 55.6 96.0 55.6 96.0 83.6 52.0 83.6 thin fill=blue
text 74.0 67 "K = V_{2}/V_{1}" center size=5.6
pline 96.0 69.6 138.0 69.6 navy
circle 140.0 69.6 2 thin fill=white
text 145.0 67 "2" left size=7.2
pline 30.0 69.6 30.0 103.6 navy
pline 30.0 103.6 64.0 103.6 65.7 107.2 69.0 100 72.3 107.2 75.7 100 79.0 107.2 82.3 100 84.0 103.6 118.0 103.6 navy
text 74.0 110 "Z" center size=7.2
pline 118.0 103.6 118.0 69.6 navy
dot 30.0 69.6
dot 118.0 69.6
text 74.0 7 "impedance between 1 and 2" center bold size=7
circle 176.0 69.6 2 thin fill=white
text 171.0 67 "1" right size=7.2
pline 178.0 69.6 228.0 69.6 navy
poly 228.0 55.6 272.0 55.6 272.0 83.6 228.0 83.6 thin fill=blue
text 250.0 67 "K = V_{2}/V_{1}" center size=5.6
pline 272.0 69.6 322.0 69.6 navy
circle 324.0 69.6 2 thin fill=white
text 329.0 67 "2" left size=7.2
pline 200.0 69.6 200.0 61.6 203.6 59.9 196.4 56.6 203.6 53.3 196.4 49.9 203.6 46.6 196.4 43.3 200.0 41.6 200.0 33.6 navy
text 188.0 49 "Z_{1}" right size=7.2
line 200.0 33.6 200.0 27.6 navy
line 193.0 27.6 207.0 27.6 navy
line 195.5 24.6 204.5 24.6 navy
line 198.0 21.6 202.0 21.6 navy
pline 300.0 69.6 300.0 61.6 303.6 59.9 296.4 56.6 303.6 53.3 296.4 49.9 303.6 46.6 296.4 43.3 300.0 41.6 300.0 33.6 navy
text 312.0 49 "Z_{2}" left size=7.2
line 300.0 33.6 300.0 27.6 navy
line 293.0 27.6 307.0 27.6 navy
line 295.5 24.6 304.5 24.6 navy
line 298.0 21.6 302.0 21.6 navy
dot 200.0 69.6
dot 300.0 69.6
text 250.0 7 "Miller equivalent" center bold size=7
circle 354.0 93.6 2 thin fill=white
text 349.0 91 "1" right size=7.2
pline 356.0 93.6 384.0 93.6 navy
poly 384.0 79.6 420.0 79.6 420.0 107.6 384.0 107.6 thin fill=blue
text 402.0 91 "A_{I}" center bold size=7
pline 420.0 93.6 448.0 93.6 navy
circle 450.0 93.6 2 thin fill=white
text 455.0 91 "2" left size=7.2
pline 402.0 79.6 402.0 71.6 navy
pline 402.0 71.6 402.0 62.6 405.6 60.9 398.4 57.6 405.6 54.3 398.4 50.9 405.6 47.6 398.4 44.3 402.0 42.6 402.0 33.6 navy
text 414.0 50 "Z" left size=7.2
line 402.0 33.6 402.0 27.6 navy
line 395.0 27.6 409.0 27.6 navy
line 397.5 24.6 406.5 24.6 navy
line 400.0 21.6 404.0 21.6 navy
text 402.0 7 "dual: common Z" center bold size=7
:::

**Statement:** an impedance **Z between the nodes 1 and 2** of a network with the voltage ratio **K = V_{2}/V_{1}** can be replaced by two impedances to ground:

**Z_{1} = Z/(1 − K)** and **Z_{2} = ZK/(K − 1)**

**Proof:** the current from node 1 into Z is I_{1} = (V_{1} − V_{2})/Z = V_{1}(1 − K)/Z. So Z_{1} = V_{1}/I_{1} = Z/(1 − K). From node 2: I_{2} = (V_{2} − V_{1})/Z = V_{2}(1 − 1/K)/Z. So Z_{2} = ZK/(K − 1).

**Dual of Miller's theorem:** an impedance **Z in the common lead**, with the current gain A_{I} = −I_{2}/I_{1}, can be replaced by **Z_{1} = Z(1 − A_{I})** in the input loop and **Z_{2} = Z(A_{I} − 1)/A_{I}** in the output loop.

**CE stage with collector-to-base bias:** R_{B} joins the collector and the base, so Miller's theorem is used with K = A_{V}:

- R_{B1} = R_{B}/(1 − A_{V}) lies parallel to the input: **Z_{i} = h_{ie}∥R_{B}/(1 − A_{V})**
- R_{B2} = R_{B}A_{V}/(A_{V} − 1) ≈ R_{B} lies parallel to the output: **A_{V} ≈ −h_{fe}(R_{C}∥R_{B})/h_{ie}**

:::note Example 5 (Miller's theorem)
R_{B} = 300 kΩ joins the base and the collector of a stage with A_{V} = −150. Find the two equivalent resistances. What happens to a capacitance of 4 pF in the same place?
R_{B1} = 300/151 = **1.99 kΩ**, R_{B2} = 300 × 150/151 = **298 kΩ**. Capacitance at the input: 4 × 151 = **604 pF**; at the output 4 × (1 + 1/150) = **4.03 pF**.
:::

# 2.7 Frequency Response: Effect of the Capacitors

:::fig Frequency response of an RC-coupled amplifier
type: draw
size: 460 118
arrow 40.0 18.6 260.0 18.6 navy
arrow 40.0 18.6 40.0 110.6 navy
text 260.0 7 "f (log scale)" right size=7
text 44.0 106 "|A_{v}|" left size=7
pline 40.0 25.6 42.0 26.4 43.9 27.3 45.9 28.4 47.9 29.6 49.8 30.9 51.8 32.3 53.8 33.9 55.7 35.7 57.7 37.6 59.6 39.7 61.6 42 63.6 44.5 65.5 47.1 67.5 50 69.5 52.9 71.4 56 73.4 59 75.4 62.1 77.3 65.2 79.3 68.1 81.2 70.9 83.2 73.4 85.2 75.7 87.1 77.8 89.1 79.6 91.1 81.2 93.0 82.5 95.0 83.6 97.0 84.6 98.9 85.3 100.9 86 102.9 86.5 104.8 86.9 106.8 87.2 108.8 87.5 110.7 87.7 112.7 87.9 114.6 88.1 116.6 88.2 118.6 88.3 120.5 88.3 122.5 88.4 124.5 88.4 126.4 88.5 128.4 88.5 130.4 88.5 132.3 88.5 134.3 88.5 136.2 88.5 138.2 88.6 140.2 88.6 142.1 88.6 144.1 88.6 146.1 88.6 148.0 88.5 150.0 88.5 152.0 88.5 153.9 88.5 155.9 88.5 157.9 88.5 159.8 88.4 161.8 88.4 163.8 88.3 165.7 88.3 167.7 88.2 169.6 88.1 171.6 87.9 173.6 87.7 175.5 87.5 177.5 87.2 179.5 86.9 181.4 86.5 183.4 86 185.4 85.3 187.3 84.6 189.3 83.6 191.2 82.5 193.2 81.2 195.2 79.6 197.1 77.8 199.1 75.7 201.1 73.4 203.0 70.9 205.0 68.1 207.0 65.2 208.9 62.1 210.9 59 212.9 56 214.8 52.9 216.8 50 218.8 47.1 220.7 44.5 222.7 42 224.6 39.7 226.6 37.6 228.6 35.7 230.5 33.9 232.5 32.3 234.5 30.9 236.4 29.6 238.4 28.4 240.4 27.3 242.3 26.4 244.3 25.6 246.2 24.8 248.2 24.1 250.2 23.5 252.1 23 red
line 79.3 18.6 79.3 68.1 hidden
line 205.0 18.6 205.0 68.1 hidden
line 40.0 68.1 205.0 68.1 hidden
text 79.3 7 "f_{L}" center size=7
text 205.0 7 "f_{H}" center size=7
text 37.0 86 "A_{mid}" right size=6.6
text 37.0 65.5 "0.707" right size=6.6
text 142.1 96 "mid band" center size=7
text 142.1 36 "bandwidth" center size=7
arrow 114.1 38.6 81.3 38.6 navy
arrow 170.1 38.6 203.0 38.6 navy
text 306.0 92 "low f: C_{S}, C_{C}, C_{E}" left bold size=7.4
text 306.0 78 "coupling and bypass capacitors" left size=7
text 306.0 67 "are no longer shorts" left size=7
text 306.0 46 "high f: C_{be}, C_{bc}, C_{W}" left bold size=7.4
text 306.0 32 "transistor and wiring capacitances" left size=7
text 306.0 21 "short the signal to ground" left size=7
:::

The gain of an amplifier is constant only in the **mid band**. At the **cutoff frequencies f_{L} and f_{H}** it is **0.707 of the mid-band gain** (−3 dB, half power). **Bandwidth = f_{H} − f_{L}.**

:::fig Capacitors that matter at low and at high frequencies
type: draw
size: 460 162
circle 155.0 79.6 14.5 thin fill=cream
line 140.0 79.6 150.0 79.6 navy
line 150.0 71.6 150.0 87.6 thick
line 150.0 83.6 162.0 90.6 navy
arrow 150.0 75.6 162.0 68.6 navy
line 156.0 145.6 168.0 145.6 thick
text 162.0 150 "+V_{CC}" center bold size=7.2
pline 102.0 145.6 102.0 125.6 105.6 123.4 98.4 119.1 105.6 114.8 98.4 110.4 105.6 106.1 98.4 101.8 102.0 99.6 102.0 79.6 navy
text 90.0 110 "R_{1}" right size=7.2
pline 102.0 79.6 102.0 68.6 105.6 66.4 98.4 62.1 105.6 57.8 98.4 53.4 105.6 49.1 98.4 44.8 102.0 42.6 102.0 31.6 navy
text 90.0 53 "R_{2}" right size=7.2
pline 102.0 79.6 140.0 79.6 navy
dot 102.0 79.6
pline 162.0 90.6 162.0 115.6 navy
pline 162.0 145.6 162.0 143.6 165.6 141.4 158.4 137.1 165.6 132.8 158.4 128.4 165.6 124.1 158.4 119.8 162.0 117.6 162.0 115.6 navy
text 150.0 128 "R_{C}" right size=7.2
pline 102.0 145.6 162.0 145.6 navy
pline 162.0 68.6 162.0 63.1 165.6 60.9 158.4 56.6 165.6 52.3 158.4 47.9 165.6 43.6 158.4 39.3 162.0 37.1 162.0 31.6 navy
text 149.0 47.5 "R_{E}" right size=7.2
line 95.0 25.6 109.0 25.6 navy
line 97.5 22.6 106.5 22.6 navy
line 100.0 19.6 104.0 19.6 navy
line 102.0 31.6 102.0 25.6 navy
line 155.0 25.6 169.0 25.6 navy
line 157.5 22.6 166.5 22.6 navy
line 160.0 19.6 164.0 19.6 navy
line 162.0 31.6 162.0 25.6 navy
dot 162.0 145.6
pline 24.0 79.6 24.0 64.6 navy
pline 24.0 46.6 24.0 31.6 navy
circle 24.0 55.6 9 fill=white
text 24.0 57.4 "+" center bold size=8
text 24.0 48.4 "−" center bold size=8
text 10.0 53 "v_{s}" right size=7.2
line 24.0 31.6 24.0 25.6 navy
line 17.0 25.6 31.0 25.6 navy
line 19.5 22.6 28.5 22.6 navy
line 22.0 19.6 26.0 19.6 navy
pline 24.0 79.6 31.0 79.6 32.5 83.2 35.5 76 38.5 83.2 41.5 76 44.5 83.2 47.5 76 49.0 79.6 56.0 79.6 navy
text 40.0 86 "R_{s}" center size=7.2
pline 56.0 79.6 77.0 79.6 navy
pline 81.0 79.6 102.0 79.6 navy
pline 77.0 71.6 77.0 87.6 thick
pline 81.0 71.6 81.0 87.6 thick
text 79.0 90 "C_{S}" center size=7.2
dot 162.0 115.6
dot 162.0 68.6
pline 162.0 115.6 187.0 115.6 navy
pline 191.0 115.6 216.0 115.6 navy
pline 187.0 107.6 187.0 123.6 thick
pline 191.0 107.6 191.0 123.6 thick
text 189.0 126 "C_{C}" center size=7.2
pline 216.0 115.6 216.0 99.6 219.6 97.9 212.4 94.6 219.6 91.3 212.4 87.9 219.6 84.6 212.4 81.3 216.0 79.6 216.0 63.6 navy
text 228.0 87 "R_{L}" left size=7.2
line 216.0 63.6 216.0 57.6 navy
line 209.0 57.6 223.0 57.6 navy
line 211.5 54.6 220.5 54.6 navy
line 214.0 51.6 218.0 51.6 navy
pline 162.0 68.6 190.0 68.6 navy
pline 190.0 68.6 190.0 52.1 navy
pline 190.0 48.1 190.0 31.6 navy
pline 182.0 52.1 198.0 52.1 thick
pline 182.0 48.1 198.0 48.1 thick
text 203.0 47.5 "C_{E}" left size=7.2
line 190.0 31.6 190.0 25.6 navy
line 183.0 25.6 197.0 25.6 navy
line 185.5 22.6 194.5 22.6 navy
line 188.0 19.6 192.0 19.6 navy
text 120.0 7 "low frequencies" center bold size=7
circle 377.0 79.6 14.5 thin fill=cream
line 362.0 79.6 372.0 79.6 navy
line 372.0 71.6 372.0 87.6 thick
line 372.0 83.6 384.0 90.6 navy
arrow 372.0 75.6 384.0 68.6 navy
pline 384.0 90.6 384.0 123.6 434.0 123.6 navy
pline 384.0 68.6 384.0 31.6 navy
line 384.0 31.6 384.0 25.6 navy
line 377.0 25.6 391.0 25.6 navy
line 379.5 22.6 388.5 22.6 navy
line 382.0 19.6 386.0 19.6 navy
pline 306.0 79.6 362.0 79.6 navy
text 303.0 77 "in" right size=7
text 450.0 121 "out" left size=7
pline 434.0 123.6 446.0 123.6 navy
pline 316.0 79.6 316.0 57.6 navy
pline 316.0 53.6 316.0 31.6 navy
pline 308.0 57.6 324.0 57.6 thick
pline 308.0 53.6 324.0 53.6 thick
text 301.0 53 "C_{W1}" right size=7.2
line 316.0 31.6 316.0 25.6 navy
line 309.0 25.6 323.0 25.6 navy
line 311.5 22.6 320.5 22.6 navy
line 314.0 19.6 318.0 19.6 navy
pline 346.0 79.6 346.0 57.6 navy
pline 346.0 53.6 346.0 31.6 navy
pline 338.0 57.6 354.0 57.6 thick
pline 338.0 53.6 354.0 53.6 thick
text 359.0 53 "C_{be}" left size=7.2
line 346.0 31.6 346.0 25.6 navy
line 339.0 25.6 353.0 25.6 navy
line 341.5 22.6 350.5 22.6 navy
line 344.0 19.6 348.0 19.6 navy
pline 346.0 79.6 346.0 123.6 navy
pline 346.0 123.6 363.0 123.6 navy
pline 367.0 123.6 384.0 123.6 navy
pline 363.0 115.6 363.0 131.6 thick
pline 367.0 115.6 367.0 131.6 thick
text 365.0 134 "C_{bc}" center size=7.2
dot 316.0 79.6
dot 346.0 79.6
dot 384.0 123.6
dot 432.0 123.6
pline 432.0 123.6 432.0 95.6 navy
pline 432.0 91.6 432.0 63.6 navy
pline 424.0 95.6 440.0 95.6 thick
pline 424.0 91.6 440.0 91.6 thick
text 447.0 91 "C_{W2}" left size=7.2
line 432.0 63.6 432.0 57.6 navy
line 425.0 57.6 439.0 57.6 navy
line 427.5 54.6 436.5 54.6 navy
line 430.0 51.6 434.0 51.6 navy
text 374.0 7 "high frequencies" center bold size=7
:::

**Low frequencies:** the reactance 1/(2πfC) of the coupling and bypass capacitors grows. Each capacitor with the resistance that it sees gives one cutoff frequency:

- **C_{S}:** f_{LS} = 1/[2π(R_{s} + R_{i})C_{S}], R_{i} = R_{1}∥R_{2}∥h_{ie}
- **C_{C}:** f_{LC} = 1/[2π(R_{C} + R_{L})C_{C}]
- **C_{E}:** f_{LE} = 1/(2πR_{e}C_{E}), R_{e} = R_{E}∥[(R_{s}∥R_{1}∥R_{2}) + h_{ie}]/(1 + h_{fe})

The **highest** of the three is the lower cutoff frequency f_{L}; it is usually f_{LE}. Below f_{L} the gain falls by **20 dB per decade (6 dB per octave)** for each capacitor.

:::note Example 6 (lower cutoff frequency)
R_{s} = 600 Ω, R_{1}∥R_{2} = 8 kΩ, h_{ie} = 1.5 kΩ, h_{fe} = 100, R_{C} = R_{L} = 4 kΩ, R_{E} = 1 kΩ, C_{S} = 10 µF, C_{C} = 1 µF, C_{E} = 50 µF. Find f_{L}.
R_{i} = 1.263 kΩ: f_{LS} = 1/(2π × 1863 × 10^{−5}) = **8.5 Hz**. f_{LC} = 1/(2π × 8000 × 10^{−6}) = **19.9 Hz**. R_{e} = 1000∥[(558 + 1500)/101] = 20 Ω: f_{LE} = 1/(2π × 20 × 50 × 10^{−6}) = **159 Hz**. So f_{L} ≈ **159 Hz**.
:::

# 2.8 Miller Effect Capacitance and High-Frequency Response

At high frequencies the small capacitances between the electrodes (C_{be}, C_{bc}, C_{ce}) and the wiring (C_{W}) short the signal to ground. C_{bc} joins output and input, so it is seen much larger:

**C_{Mi} = (1 − A_{V})C_{bc}** at the input, **C_{Mo} = (1 − 1/A_{V})C_{bc} ≈ C_{bc}** at the output

**Input circuit:** f_{Hi} = 1/(2πR_{TH1}C_{i}), with R_{TH1} = R_{s}∥R_{1}∥R_{2}∥h_{ie} and C_{i} = C_{Wi} + C_{be} + (1 − A_{V})C_{bc}

**Output circuit:** f_{Ho} = 1/(2πR_{TH2}C_{o}), with R_{TH2} = R_{C}∥R_{L} and C_{o} = C_{Wo} + C_{ce} + C_{Mo}

The **lower** of the two is the upper cutoff frequency f_{H}. For an inverting amplifier with high gain, the Miller capacitance at the input is the main limit.

:::note Example 7 (upper cutoff frequency)
R_{s} = 600 Ω, R_{1}∥R_{2} = 8 kΩ, h_{ie} = 1.5 kΩ, R_{C}∥R_{L} = 2 kΩ, A_{V} = −133, C_{be} = 40 pF, C_{bc} = 4 pF, C_{ce} = 1 pF, C_{Wi} = 8 pF, C_{Wo} = 10 pF. Find f_{H}.
C_{i} = 8 + 40 + 134 × 4 = 584 pF, R_{TH1} = 407 Ω: f_{Hi} = **670 kHz**. C_{o} = 10 + 1 + 4 = 15 pF: f_{Ho} = 1/(2π × 2000 × 15 × 10^{−12}) = **5.3 MHz**. So f_{H} ≈ **670 kHz**.
:::

# 2.9 Hybrid-π Model and CE Short-Circuit Current Gain

:::fig Hybrid-π model and the short-circuit current gain
type: draw
size: 460 150
circle 24.0 107.6 2 thin fill=white
text 19.0 105 "B" right size=7.2
pline 26.0 107.6 36.0 107.6 navy
pline 36.0 107.6 45.0 107.6 46.7 111.2 50.0 104 53.3 111.2 56.7 104 60.0 111.2 63.3 104 65.0 107.6 74.0 107.6 navy
text 55.0 114 "r_{bb′}" center size=7.2
pline 74.0 107.6 116.0 107.6 navy
text 86.0 113 "B′" center size=7.2
pline 86.0 107.6 86.0 84.6 89.6 82.9 82.4 79.6 89.6 76.3 82.4 72.9 89.6 69.6 82.4 66.3 86.0 64.6 86.0 41.6 navy
text 73.0 72 "r_{b′e}" right size=7.2
pline 116.0 107.6 116.0 76.6 navy
pline 116.0 72.6 116.0 41.6 navy
pline 108.0 76.6 124.0 76.6 thick
pline 108.0 72.6 124.0 72.6 thick
text 129.0 72 "C_{e}" left size=7.2
pline 116.0 107.6 152.0 107.6 navy
pline 156.0 107.6 192.0 107.6 navy
pline 152.0 99.6 152.0 115.6 thick
pline 156.0 99.6 156.0 115.6 thick
text 154.0 91 "C_{c}" center size=7.2
pline 116.0 107.6 116.0 131.6 navy
pline 116.0 131.6 144.0 131.6 145.7 135.2 149.0 128 152.3 135.2 155.7 128 159.0 135.2 162.3 128 164.0 131.6 192.0 131.6 navy
text 154.0 138 "r_{b′c}" center size=7.2
pline 192.0 131.6 192.0 107.6 navy
pline 200.0 107.6 200.0 83.6 navy
pline 200.0 65.6 200.0 41.6 navy
poly 200.0 84.6 209.0 74.6 200.0 64.6 191.0 74.6 fill=white
arrow 200.0 80.6 200.0 68 navy
text 187.0 72 "g_{m}V_{b′e}" right size=7.2
pline 246.0 107.6 246.0 84.6 249.6 82.9 242.4 79.6 249.6 76.3 242.4 72.9 249.6 69.6 242.4 66.3 246.0 64.6 246.0 41.6 navy
text 258.0 72 "r_{ce}" left size=7.2
pline 192.0 107.6 276.0 107.6 navy
circle 278.0 107.6 2 thin fill=white
text 283.0 105 "C" left size=7.2
pline 26.0 41.6 276.0 41.6 navy
circle 24.0 41.6 2 thin fill=white
text 19.0 39 "E" right size=7.2
circle 278.0 41.6 2 thin fill=white
text 283.0 39 "E" left size=7.2
dot 86.0 107.6
dot 116.0 107.6
dot 86.0 41.6
dot 116.0 41.6
dot 192.0 107.6
dot 200.0 41.6
dot 246.0 107.6
dot 246.0 41.6
text 150.0 7 "hybrid-π model" center bold size=7
arrow 348.0 35.6 454.0 35.6 navy
arrow 348.0 35.6 348.0 123.6 navy
text 454.0 24 "f (log)" right size=7
text 352.0 119 "|A_{i}|" left size=7
pline 348.0 97.6 388.0 97.6 396.0 94.6 402.0 88.6 440.0 35.6 red
line 395.0 35.6 395.0 93.6 hidden
text 395.0 24 "f_{β}" center size=7
text 436.0 42 "f_{T}" left size=7
text 345.0 95 "h_{fe}" right size=7
text 394.0 7 "short-circuit gain" center bold size=7
:::

At high frequencies the h-parameters become complex and change with frequency. The **hybrid-π (Giacoletto) model** has constant parts:

- **r_{bb′}:** resistance of the base material, about 100 Ω
- **r_{b′e} = h_{fe}/g_{m}**, r_{b′c} and r_{ce} are very large
- **C_{e}:** diffusion capacitance, about 100 pF; **C_{c}:** collector junction capacitance, about 3 pF
- **g_{m} = I_{C}/V_{T}**, transconductance; h_{ie} = r_{bb′} + r_{b′e}

**Short-circuit current gain:** with the output shorted, C_{e} and C_{c} are parallel. Then V_{b′e} = I_{b}r_{b′e}/[1 + j2πf r_{b′e}(C_{e} + C_{c})] and I_{L} = −g_{m}V_{b′e}:

**A_{i} = −h_{fe}/(1 + jf/f_{β})** with **f_{β} = 1/[2πr_{b′e}(C_{e} + C_{c})]**

- **f_{β} (beta cutoff):** the gain has fallen to 0.707h_{fe}.
- **f_{T}:** the gain is 1. **f_{T} = h_{fe}f_{β} = g_{m}/[2π(C_{e} + C_{c})]**. It is the current gain–bandwidth product.
- **f_{α} = f_{β}(1 + h_{fe})** is the cutoff in CB connection: much higher.

:::note Example 8 (hybrid-π values)
I_{C} = 1.3 mA, V_{T} = 26 mV, h_{fe} = 100, h_{ie} = 2.2 kΩ, C_{e} = 100 pF, C_{c} = 3 pF. Find g_{m}, r_{b′e}, r_{bb′}, f_{T} and f_{β}.
g_{m} = 1.3/26 = **50 mS**. r_{b′e} = 100/0.05 = **2 kΩ**. r_{bb′} = **200 Ω**. f_{T} = 0.05/(2π × 103 × 10^{−12}) = **77.3 MHz**. f_{β} = f_{T}/100 = **773 kHz**.
:::

# 2.10 Multistage Frequency Effects

:::fig More stages in cascade make the bandwidth smaller
type: draw
size: 460 118
arrow 70.0 18.6 320.0 18.6 navy
arrow 70.0 18.6 70.0 110.6 navy
text 320.0 7 "f (log scale)" right size=7
text 74.0 106 "A / A_{mid}" left size=7
pline 70.0 23.1 72.4 23.7 74.8 24.3 77.2 25 79.6 25.8 82.0 26.6 84.4 27.6 86.8 28.7 89.2 29.9 91.6 31.2 94.0 32.7 96.4 34.3 98.8 36.1 101.2 38.1 103.7 40.3 106.1 42.7 108.5 45.2 110.9 48 113.3 50.9 115.7 53.9 118.1 57 120.5 60.2 122.9 63.4 125.3 66.5 127.7 69.5 130.1 72.4 132.5 75 134.9 77.4 137.3 79.5 139.7 81.4 142.1 83 144.5 84.3 146.9 85.5 149.3 86.5 151.7 87.2 154.1 87.9 156.5 88.4 158.9 88.9 161.3 89.2 163.8 89.5 166.2 89.7 168.6 89.9 171.0 90 173.4 90.1 175.8 90.2 178.2 90.3 180.6 90.3 183.0 90.4 185.4 90.4 187.8 90.4 190.2 90.4 192.6 90.4 195.0 90.4 197.4 90.4 199.8 90.3 202.2 90.3 204.6 90.2 207.0 90.1 209.4 90 211.8 89.9 214.2 89.7 216.6 89.5 219.0 89.2 221.4 88.9 223.8 88.4 226.2 87.9 228.7 87.2 231.1 86.5 233.5 85.5 235.9 84.3 238.3 83 240.7 81.4 243.1 79.5 245.5 77.4 247.9 75 250.3 72.4 252.7 69.5 255.1 66.5 257.5 63.4 259.9 60.2 262.3 57 264.7 53.9 267.1 50.9 269.5 48 271.9 45.2 274.3 42.7 276.7 40.3 279.1 38.1 281.5 36.1 283.9 34.3 286.3 32.7 288.8 31.2 291.2 29.9 293.6 28.7 296.0 27.6 298.4 26.6 300.8 25.8 303.2 25 305.6 24.3 308.0 23.7 310.4 23.1 blue
line 340.0 82.6 360.0 82.6 blue
text 366.0 80 "n = 1" left size=7.2
pline 70.0 18.9 72.4 19 74.8 19.1 77.2 19.2 79.6 19.3 82.0 19.5 84.4 19.7 86.8 20 89.2 20.4 91.6 20.8 94.0 21.4 96.4 22 98.8 22.9 101.2 23.9 103.7 25.1 106.1 26.7 108.5 28.5 110.9 30.6 113.3 33.1 115.7 35.9 118.1 39.1 120.5 42.6 122.9 46.5 125.3 50.5 127.7 54.6 130.1 58.7 132.5 62.7 134.9 66.6 137.3 70.1 139.7 73.3 142.1 76.1 144.5 78.6 146.9 80.7 149.3 82.5 151.7 84.1 154.1 85.3 156.5 86.3 158.9 87.2 161.3 87.8 163.8 88.4 166.2 88.8 168.6 89.2 171.0 89.4 173.4 89.7 175.8 89.8 178.2 90 180.6 90.1 183.0 90.2 185.4 90.2 187.8 90.2 190.2 90.2 192.6 90.2 195.0 90.2 197.4 90.2 199.8 90.1 202.2 90 204.6 89.8 207.0 89.7 209.4 89.4 211.8 89.2 214.2 88.8 216.6 88.4 219.0 87.8 221.4 87.2 223.8 86.3 226.2 85.3 228.7 84.1 231.1 82.5 233.5 80.7 235.9 78.6 238.3 76.1 240.7 73.3 243.1 70.1 245.5 66.6 247.9 62.7 250.3 58.7 252.7 54.6 255.1 50.5 257.5 46.5 259.9 42.6 262.3 39.1 264.7 35.9 267.1 33.1 269.5 30.6 271.9 28.5 274.3 26.7 276.7 25.1 279.1 23.9 281.5 22.9 283.9 22 286.3 21.4 288.8 20.8 291.2 20.4 293.6 20 296.0 19.7 298.4 19.5 300.8 19.3 303.2 19.2 305.6 19.1 308.0 19 310.4 18.9 gold
line 340.0 66.6 360.0 66.6 gold
text 366.0 64 "n = 2" left size=7.2
pline 70.0 18.6 72.4 18.6 74.8 18.6 77.2 18.7 79.6 18.7 82.0 18.7 84.4 18.7 86.8 18.8 89.2 18.9 91.6 19 94.0 19.1 96.4 19.4 98.8 19.6 101.2 20 103.7 20.6 106.1 21.3 108.5 22.2 110.9 23.5 113.3 25.1 115.7 27.1 118.1 29.5 120.5 32.5 122.9 35.9 125.3 39.8 127.7 44.1 130.1 48.6 132.5 53.2 134.9 57.7 137.3 62.2 139.7 66.3 142.1 70 144.5 73.4 146.9 76.3 149.3 78.9 151.7 81 154.1 82.8 156.5 84.3 158.9 85.5 161.3 86.5 163.8 87.3 166.2 87.9 168.6 88.5 171.0 88.9 173.4 89.2 175.8 89.5 178.2 89.7 180.6 89.8 183.0 89.9 185.4 90 187.8 90 190.2 90.1 192.6 90 195.0 90 197.4 89.9 199.8 89.8 202.2 89.7 204.6 89.5 207.0 89.2 209.4 88.9 211.8 88.5 214.2 87.9 216.6 87.3 219.0 86.5 221.4 85.5 223.8 84.3 226.2 82.8 228.7 81 231.1 78.9 233.5 76.3 235.9 73.4 238.3 70 240.7 66.3 243.1 62.2 245.5 57.7 247.9 53.2 250.3 48.6 252.7 44.1 255.1 39.8 257.5 35.9 259.9 32.5 262.3 29.5 264.7 27.1 267.1 25.1 269.5 23.5 271.9 22.2 274.3 21.3 276.7 20.6 279.1 20 281.5 19.6 283.9 19.4 286.3 19.1 288.8 19 291.2 18.9 293.6 18.8 296.0 18.7 298.4 18.7 300.8 18.7 303.2 18.7 305.6 18.6 308.0 18.6 310.4 18.6 red
line 340.0 50.6 360.0 50.6 red
text 366.0 48 "n = 3" left size=7.2
line 70.0 69.6 310.0 69.6 hidden
text 67.0 67 "0.707" right size=6.8
text 67.0 88 "1" right size=6.8
:::

Several stages in cascade have the total gain A_{1} × A_{2} × … × A_{n}. For **n equal stages** each with f_{L} and f_{H}, the total gain is 0.707 where each stage has (0.707)^{1/n}. This gives

**f_{L}(n) = f_{L}/√(2^{1/n} − 1)** and **f_{H}(n) = f_{H}√(2^{1/n} − 1)**

| n | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **√(2^{1/n} − 1)** | 1 | 0.644 | 0.510 | 0.435 | 0.386 |

So the lower cutoff rises, the upper cutoff falls: **more gain, less bandwidth**. The slope outside the band is 20n dB per decade. With unequal stages the highest f_{L} and the lowest f_{H} dominate.

:::note Example 9 (three equal stages)
Each stage has f_{L} = 20 Hz and f_{H} = 200 kHz. Find the bandwidth of three stages.
f_{L}(3) = 20/0.510 = **39.2 Hz**. f_{H}(3) = 200 × 0.510 = **102 kHz**. The bandwidth is about **102 kHz**, half of one stage.
:::

# 2.11 Practice (with answers)

:::panel
1. Why are the h-parameters called hybrid? (**Their units are mixed: Ω, S and no unit**)
2. Convert h_{fe} = 50 to h_{fb}. (**−50/51 = −0.98**)
3. Write the exact current gain. (**A_{I} = −h_{f}/(1 + h_{o}R_{L})**)
4. When may 1/h_{oe} be left out? (**When h_{oe}R_{L} is less than 0.1**)
5. Which configuration has the smallest input resistance? (**Common base**)
6. What does an unbypassed R_{E} do to the gain and the input resistance? (**Gain falls, input resistance grows**)
7. Why is the CC amplifier called an emitter follower? (**The emitter voltage follows the input voltage**)
8. Write Miller's theorem for Z_{1}. (**Z_{1} = Z/(1 − K)**)
9. How large is the gain at a cutoff frequency? (**0.707 of the mid-band gain**)
10. Which capacitor usually sets f_{L}? (**The bypass capacitor C_{E}**)
11. What is the Miller input capacitance? (**(1 − A_{V})C_{bc}**)
12. What is f_{T}? (**The frequency at which the CE short-circuit current gain is 1**)
13. Write the transconductance g_{m}. (**I_{C}/V_{T}**)
14. What happens to the bandwidth when stages are cascaded? (**It becomes smaller**)
:::

# 2.12 Quick Revision

:::panel
**h-model:** V_{1} = h_{i}I_{1} + h_{r}V_{2}, I_{2} = h_{f}I_{1} + h_{o}V_{2}.
**Exact analysis:** A_{I} = −h_{f}/(1 + h_{o}R_{L}), Z_{i} = h_{i} + h_{r}A_{I}R_{L}, A_{V} = A_{I}R_{L}/Z_{i}, Y_{o} = h_{o} − h_{f}h_{r}/(h_{i} + R_{s}).
**Simplified model:** only h_{ie}, h_{fe}; CE: −h_{fe}R_{L}/h_{ie}; CC: ≈ 1; CB: +h_{fe}R_{L}/h_{ie}.
**CE stage:** A_{V} = −h_{fe}R_{C}/h_{ie}; with R_{E}: ≈ −R_{C}/R_{E}, Z_{b} = h_{ie} + (1 + h_{fe})R_{E}.
**Emitter follower:** A_{V} ≈ 1, Z_{b} = h_{ie} + (1 + h_{fe})R_{E}, Z_{o} small; a buffer.
**Miller:** Z_{1} = Z/(1 − K), Z_{2} = ZK/(K − 1); dual: Z_{1} = Z(1 − A_{I}), Z_{2} = Z(A_{I} − 1)/A_{I}.
**Low frequency:** f = 1/(2πRC) for C_{S}, C_{C}, C_{E}; the highest is f_{L}; slope 20 dB per decade.
**Miller capacitance:** C_{Mi} = (1 − A_{V})C_{bc}; f_{H} = the lower of f_{Hi} and f_{Ho}.
**Hybrid-π:** g_{m} = I_{C}/V_{T}, r_{b′e} = h_{fe}/g_{m}, f_{T} = h_{fe}f_{β} = g_{m}/[2π(C_{e} + C_{c})].
**n stages:** f_{L}/√(2^{1/n} − 1) and f_{H}√(2^{1/n} − 1).
:::

# 2.13 Important Exam Questions

:::panel
1. Define the h-parameters of a transistor. Draw the hybrid model and give the values for CE, CB and CC.
2. Derive the current gain, voltage gain, input and output impedance of a transistor amplifier with h-parameters.
3. Draw the simplified hybrid model. Compare the CE, CB and CC amplifiers.
4. Analyse a CE amplifier with voltage divider bias, with bypassed and with unbypassed emitter resistor.
5. Analyse the emitter follower circuit with the hybrid model. Why is it used as a buffer?
6. State and prove Miller's theorem. Explain its dual. Apply it to a collector-to-base bias circuit.
7. Explain the effect of the coupling and bypass capacitors on the frequency response of an amplifier.
8. Explain the Miller effect capacitance. Derive the upper cutoff frequencies of a CE amplifier.
9. Draw the hybrid-π model and explain its parts. Derive the CE short-circuit current gain, f_{β} and f_{T}.
10. Explain the multistage frequency effects. Derive the cutoff frequencies of n equal stages.
:::
