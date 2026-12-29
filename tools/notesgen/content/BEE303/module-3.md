---
code: BEE303
subject: Analog Electronic Circuits
scheme: VTU 2022 Scheme
module: 3
title: Multistage and Feedback Amplifiers
syllabus: Multistage amplifiers: analysis and design of cascade connection (CE-CC, CE-CE), cascode (un-bypassed and bypassed emitter resistor), Darlington connection using h-parameter model. Feedback amplifiers: classification of feedback amplifiers, concept of feedback, general characteristics of negative feedback amplifiers, input and output resistance with feedback of various feedback amplifiers, analysis of different practical feedback amplifier circuits.
---

# 3.1 Cascade Connection

One stage often has not enough gain. In a **cascade connection** the output of one stage drives the input of the next.

:::fig Two-stage cascade amplifiers
type: draw
size: 460 156
circle 83.0 73.6 14.5 thin fill=cream
line 68.0 73.6 78.0 73.6 navy
line 78.0 65.6 78.0 81.6 thick
line 78.0 77.6 90.0 84.6 navy
arrow 78.0 69.6 90.0 62.6 navy
circle 215.0 73.6 14.5 thin fill=cream
line 200.0 73.6 210.0 73.6 navy
line 210.0 65.6 210.0 81.6 thick
line 210.0 77.6 222.0 84.6 navy
arrow 210.0 69.6 222.0 62.6 navy
line 216.0 139.6 228.0 139.6 thick
text 222.0 144 "+V_{CC}" center bold size=7.2
pline 32.0 139.6 32.0 119.6 35.6 117.4 28.4 113.1 35.6 108.8 28.4 104.4 35.6 100.1 28.4 95.8 32.0 93.6 32.0 73.6 navy
text 20.0 104 "R_{1}" right size=7.2
pline 32.0 73.6 32.0 65.6 35.6 63.4 28.4 59.1 35.6 54.8 28.4 50.4 35.6 46.1 28.4 41.8 32.0 39.6 32.0 31.6 navy
text 20.0 50 "R_{2}" right size=7.2
line 25.0 25.6 39.0 25.6 navy
line 27.5 22.6 36.5 22.6 navy
line 30.0 19.6 34.0 19.6 navy
line 32.0 31.6 32.0 25.6 navy
dot 32.0 73.6
pline 32.0 73.6 68.0 73.6 navy
pline 90.0 84.6 90.0 107.6 navy
pline 90.0 139.6 90.0 136.6 93.6 134.4 86.4 130.1 93.6 125.8 86.4 121.4 93.6 117.1 86.4 112.8 90.0 110.6 90.0 107.6 navy
text 77.0 121 "R_{C1}" right size=7.2
pline 32.0 139.6 90.0 139.6 navy
pline 90.0 62.6 90.0 60.1 93.6 57.9 86.4 53.6 93.6 49.3 86.4 44.9 93.6 40.6 86.4 36.3 90.0 34.1 90.0 31.6 navy
text 77.0 44.5 "R_{E1}" right size=7.2
line 83.0 25.6 97.0 25.6 navy
line 85.5 22.6 94.5 22.6 navy
line 88.0 19.6 92.0 19.6 navy
line 90.0 31.6 90.0 25.6 navy
dot 90.0 139.6
pline 164.0 139.6 164.0 119.6 167.6 117.4 160.4 113.1 167.6 108.8 160.4 104.4 167.6 100.1 160.4 95.8 164.0 93.6 164.0 73.6 navy
text 175.0 104 "R_{3}" left size=7.2
pline 164.0 73.6 164.0 65.6 167.6 63.4 160.4 59.1 167.6 54.8 160.4 50.4 167.6 46.1 160.4 41.8 164.0 39.6 164.0 31.6 navy
text 152.0 50 "R_{4}" right size=7.2
line 157.0 25.6 171.0 25.6 navy
line 159.5 22.6 168.5 22.6 navy
line 162.0 19.6 166.0 19.6 navy
line 164.0 31.6 164.0 25.6 navy
dot 164.0 73.6
pline 164.0 73.6 200.0 73.6 navy
pline 222.0 84.6 222.0 107.6 navy
pline 222.0 139.6 222.0 136.6 225.6 134.4 218.4 130.1 225.6 125.8 218.4 121.4 225.6 117.1 218.4 112.8 222.0 110.6 222.0 107.6 navy
text 234.0 121 "R_{C2}" left size=7.2
pline 90.0 139.6 222.0 139.6 navy
pline 222.0 62.6 222.0 60.1 225.6 57.9 218.4 53.6 225.6 49.3 218.4 44.9 225.6 40.6 218.4 36.3 222.0 34.1 222.0 31.6 navy
text 209.0 44.5 "R_{E2}" right size=7.2
line 215.0 25.6 229.0 25.6 navy
line 217.5 22.6 226.5 22.6 navy
line 220.0 19.6 224.0 19.6 navy
line 222.0 31.6 222.0 25.6 navy
dot 164.0 139.6
dot 222.0 139.6
pline 2.0 73.6 15.0 73.6 navy
pline 19.0 73.6 32.0 73.6 navy
pline 15.0 65.6 15.0 81.6 thick
pline 19.0 65.6 19.0 81.6 thick
circle 0.0 73.6 2 thin fill=white
text -5.0 71 "v_{i}" right size=7.2
dot 90.0 107.6
dot 90.0 62.6
dot 222.0 107.6
dot 222.0 62.6
pline 90.0 107.6 106.0 107.6 navy
pline 106.0 107.6 123.0 107.6 navy
pline 127.0 107.6 144.0 107.6 navy
pline 123.0 99.6 123.0 115.6 thick
pline 127.0 99.6 127.0 115.6 thick
text 125.0 118 "C_{C}" center size=7.2
pline 144.0 107.6 144.0 73.6 164.0 73.6 navy
pline 222.0 107.6 237.0 107.6 navy
pline 241.0 107.6 256.0 107.6 navy
pline 237.0 99.6 237.0 115.6 thick
pline 241.0 99.6 241.0 115.6 thick
circle 258.0 107.6 2 thin fill=white
text 263.0 105 "v_{o}" left size=7.2
pline 90.0 62.6 114.0 62.6 navy
pline 114.0 62.6 114.0 49.1 navy
pline 114.0 45.1 114.0 31.6 navy
pline 106.0 49.1 122.0 49.1 thick
pline 106.0 45.1 122.0 45.1 thick
text 128.0 44.5 "C_{E}" left size=7.2
line 114.0 31.6 114.0 25.6 navy
line 107.0 25.6 121.0 25.6 navy
line 109.5 22.6 118.5 22.6 navy
line 112.0 19.6 116.0 19.6 navy
pline 222.0 62.6 246.0 62.6 navy
pline 246.0 62.6 246.0 49.1 navy
pline 246.0 45.1 246.0 31.6 navy
pline 238.0 49.1 254.0 49.1 thick
pline 238.0 45.1 254.0 45.1 thick
text 260.0 44.5 "C_{E}" left size=7.2
line 246.0 31.6 246.0 25.6 navy
line 239.0 25.6 253.0 25.6 navy
line 241.5 22.6 250.5 22.6 navy
line 244.0 19.6 248.0 19.6 navy
text 124.0 7 "CE–CE cascade" center bold size=7
circle 375.0 73.6 14.5 thin fill=cream
line 360.0 73.6 370.0 73.6 navy
line 370.0 65.6 370.0 81.6 thick
line 370.0 77.6 382.0 84.6 navy
arrow 370.0 69.6 382.0 62.6 navy
circle 431.0 107.6 14.5 thin fill=cream
line 416.0 107.6 426.0 107.6 navy
line 426.0 99.6 426.0 115.6 thick
line 426.0 111.6 438.0 118.6 navy
arrow 426.0 103.6 438.0 96.6 navy
line 432.0 139.6 444.0 139.6 thick
text 438.0 144 "+V_{CC}" center bold size=7.2
pline 324.0 139.6 324.0 119.6 327.6 117.4 320.4 113.1 327.6 108.8 320.4 104.4 327.6 100.1 320.4 95.8 324.0 93.6 324.0 73.6 navy
text 312.0 104 "R_{1}" right size=7.2
pline 324.0 73.6 324.0 65.6 327.6 63.4 320.4 59.1 327.6 54.8 320.4 50.4 327.6 46.1 320.4 41.8 324.0 39.6 324.0 31.6 navy
text 312.0 50 "R_{2}" right size=7.2
line 317.0 25.6 331.0 25.6 navy
line 319.5 22.6 328.5 22.6 navy
line 322.0 19.6 326.0 19.6 navy
line 324.0 31.6 324.0 25.6 navy
dot 324.0 73.6
pline 324.0 73.6 360.0 73.6 navy
pline 382.0 84.6 382.0 107.6 navy
pline 382.0 139.6 382.0 136.6 385.6 134.4 378.4 130.1 385.6 125.8 378.4 121.4 385.6 117.1 378.4 112.8 382.0 110.6 382.0 107.6 navy
text 369.0 121 "R_{C}" right size=7.2
pline 324.0 139.6 382.0 139.6 navy
pline 382.0 62.6 382.0 60.1 385.6 57.9 378.4 53.6 385.6 49.3 378.4 44.9 385.6 40.6 378.4 36.3 382.0 34.1 382.0 31.6 navy
text 369.0 44.5 "R_{E1}" right size=7.2
line 375.0 25.6 389.0 25.6 navy
line 377.5 22.6 386.5 22.6 navy
line 380.0 19.6 384.0 19.6 navy
line 382.0 31.6 382.0 25.6 navy
dot 382.0 139.6
pline 382.0 107.6 416.0 107.6 navy
dot 382.0 107.6
pline 438.0 139.6 438.0 118.6 navy
pline 382.0 139.6 438.0 139.6 navy
dot 438.0 139.6
pline 438.0 96.6 438.0 77.1 441.6 74.9 434.4 70.6 441.6 66.3 434.4 61.9 441.6 57.6 434.4 53.3 438.0 51.1 438.0 31.6 navy
text 425.0 61.5 "R_{E2}" right size=7.2
line 431.0 25.6 445.0 25.6 navy
line 433.5 22.6 442.5 22.6 navy
line 436.0 19.6 440.0 19.6 navy
line 438.0 31.6 438.0 25.6 navy
pline 296.0 73.6 308.0 73.6 navy
pline 312.0 73.6 324.0 73.6 navy
pline 308.0 65.6 308.0 81.6 thick
pline 312.0 65.6 312.0 81.6 thick
circle 294.0 73.6 2 thin fill=white
text 289.0 71 "v_{i}" right size=7.2
pline 382.0 62.6 400.0 62.6 navy
pline 400.0 62.6 400.0 49.1 navy
pline 400.0 45.1 400.0 31.6 navy
pline 392.0 49.1 408.0 49.1 thick
pline 392.0 45.1 408.0 45.1 thick
text 412.0 44.5 "C_{E}" left size=7.2
line 400.0 31.6 400.0 25.6 navy
line 393.0 25.6 407.0 25.6 navy
line 395.5 22.6 404.5 22.6 navy
line 398.0 19.6 402.0 19.6 navy
dot 382.0 62.6
dot 438.0 96.6
pline 438.0 96.6 456.0 96.6 navy
circle 458.0 96.6 2 thin fill=white
text 463.0 94 "v_{o}" left size=7.2
text 380.0 7 "CE–CC cascade" center bold size=7
:::

**Total gain:** A_{V} = A_{V1} × A_{V2} × … In decibels the gains are **added**. The **input resistance of the second stage loads the first stage**, so the analysis starts with the **last stage**.

**CE–CE cascade (RC coupled):**

- Second stage: Z_{i2} = R_{3}∥R_{4}∥h_{ie}, A_{V2} = −h_{fe}(R_{C2}∥R_{L})/h_{ie}
- Load of the first stage: R_{L1} = R_{C1}∥Z_{i2}, A_{V1} = −h_{fe}R_{L1}/h_{ie}
- **A_{V} = A_{V1}A_{V2}**: positive, because the signal is inverted twice. Z_{i} = R_{1}∥R_{2}∥h_{ie}, Z_{o} = R_{C2}
- **Use:** high voltage gain.

**CE–CC cascade:** the CE stage gives the gain, the emitter follower gives a **low output resistance**.

- Second stage: Z_{i2} = h_{ie} + (1 + h_{fe})R_{E2}, A_{V2} = 1 − h_{ie}/Z_{i2} ≈ 1
- First stage: A_{V1} = −h_{fe}(R_{C}∥Z_{i2})/h_{ie}
- **Z_{o} = R_{E2}∥(R_{C} + h_{ie})/(1 + h_{fe})**

:::note Example 1 (CE–CE cascade)
Both stages: h_{ie} = 1.5 kΩ, h_{fe} = 100, divider R_{1}∥R_{2} = R_{3}∥R_{4} = 8 kΩ. R_{C1} = 4 kΩ, R_{C2}∥R_{L} = 2 kΩ. Find the total voltage gain.
Z_{i2} = 8∥1.5 = 1.26 kΩ. R_{L1} = 4∥1.26 = 0.96 kΩ. A_{V1} = −100 × 0.96/1.5 = **−64**. A_{V2} = −100 × 2/1.5 = **−133**. A_{V} = **+8530** (78.6 dB).
:::
:::note Example 2 (CE–CC cascade)
R_{C} = 4 kΩ, R_{E2} = 2 kΩ, h_{ie} = 1.5 kΩ, h_{fe} = 100. Find A_{V} and Z_{o}.
Z_{i2} = 1.5 + 101 × 2 = 203.5 kΩ. A_{V1} = −100 × (4∥203.5)/1.5 = −261.5. A_{V2} = 0.993. A_{V} = **−260**. Z_{o} = 2000∥(5500/101) = **53 Ω**.
:::

# 3.2 Cascode Amplifier

:::fig Cascode amplifier: a CE stage drives a CB stage
type: draw
size: 460 194
circle 101.0 129.6 14.5 thin fill=cream
line 86.0 129.6 96.0 129.6 navy
line 96.0 121.6 96.0 137.6 thick
line 96.0 133.6 108.0 140.6 navy
arrow 96.0 125.6 108.0 118.6 navy
circle 101.0 71.6 14.5 thin fill=cream
line 86.0 71.6 96.0 71.6 navy
line 96.0 63.6 96.0 79.6 thick
line 96.0 75.6 108.0 82.6 navy
arrow 96.0 67.6 108.0 60.6 navy
line 102.0 177.6 114.0 177.6 thick
text 108.0 182 "+V_{CC}" center bold size=7.2
pline 38.0 177.6 38.0 166.6 41.6 164.4 34.4 160.1 41.6 155.8 34.4 151.4 41.6 147.1 34.4 142.8 38.0 140.6 38.0 129.6 navy
text 26.0 151 "R_{1}" right size=7.2
pline 38.0 129.6 38.0 113.6 41.6 111.4 34.4 107.1 41.6 102.8 34.4 98.4 41.6 94.1 34.4 89.8 38.0 87.6 38.0 71.6 navy
text 50.0 98 "R_{2}" left size=7.2
pline 38.0 71.6 38.0 64.6 41.6 62.4 34.4 58.1 41.6 53.8 34.4 49.4 41.6 45.1 34.4 40.8 38.0 38.6 38.0 31.6 navy
text 26.0 49 "R_{3}" right size=7.2
line 31.0 25.6 45.0 25.6 navy
line 33.5 22.6 42.5 22.6 navy
line 36.0 19.6 40.0 19.6 navy
line 38.0 31.6 38.0 25.6 navy
pline 38.0 129.6 86.0 129.6 navy
pline 38.0 71.6 86.0 71.6 navy
dot 38.0 129.6
dot 38.0 71.6
pline 108.0 82.6 108.0 118.6 navy
pline 108.0 177.6 108.0 172.1 111.6 169.9 104.4 165.6 111.6 161.3 104.4 156.9 111.6 152.6 104.4 148.3 108.0 146.1 108.0 140.6 navy
text 120.0 156.5 "R_{C}" left size=7.2
pline 108.0 60.6 108.0 59.1 111.6 56.9 104.4 52.6 111.6 48.3 104.4 43.9 111.6 39.6 104.4 35.3 108.0 33.1 108.0 31.6 navy
text 95.0 43.5 "R_{E}" right size=7.2
line 101.0 25.6 115.0 25.6 navy
line 103.5 22.6 112.5 22.6 navy
line 106.0 19.6 110.0 19.6 navy
line 108.0 31.6 108.0 25.6 navy
pline 38.0 177.6 108.0 177.6 navy
dot 108.0 177.6
pline 6.0 71.6 20.0 71.6 navy
pline 24.0 71.6 38.0 71.6 navy
pline 20.0 63.6 20.0 79.6 thick
pline 24.0 63.6 24.0 79.6 thick
circle 4.0 71.6 2 thin fill=white
text -1.0 69 "v_{i}" right size=7.2
dot 108.0 140.6
dot 108.0 60.6
pline 108.0 140.6 128.0 140.6 navy
pline 128.0 140.6 145.0 140.6 navy
pline 149.0 140.6 166.0 140.6 navy
pline 145.0 132.6 145.0 148.6 thick
pline 149.0 132.6 149.0 148.6 thick
circle 168.0 140.6 2 thin fill=white
text 173.0 138 "v_{o}" left size=7.2
text 128.0 119 "Q_{2} (CB)" left size=7.2
text 128.0 75 "Q_{1} (CE)" left size=7.2
pline 108.0 60.6 138.0 60.6 navy
pline 138.0 60.6 138.0 48.1 navy
pline 138.0 44.1 138.0 31.6 navy
pline 130.0 48.1 146.0 48.1 thick
pline 130.0 44.1 146.0 44.1 thick
text 152.0 43.5 "C_{E}" left size=7.2
line 138.0 31.6 138.0 25.6 navy
line 131.0 25.6 145.0 25.6 navy
line 133.5 22.6 142.5 22.6 navy
line 136.0 19.6 140.0 19.6 navy
pline 38.0 129.6 20.0 129.6 navy
pline 20.0 129.6 20.0 116.6 navy
pline 20.0 112.6 20.0 99.6 navy
pline 12.0 116.6 28.0 116.6 thick
pline 12.0 112.6 28.0 112.6 thick
text 7.0 112 "C_{B}" right size=7.2
line 20.0 99.6 20.0 93.6 navy
line 13.0 93.6 27.0 93.6 navy
line 15.5 90.6 24.5 90.6 navy
line 18.0 87.6 22.0 87.6 navy
text 88.0 7 "cascode amplifier" center bold size=7
circle 232.0 129.6 2 thin fill=white
text 227.0 127 "v_{i}" right size=7.2
pline 234.0 129.6 252.0 129.6 navy
pline 252.0 129.6 252.0 106.6 255.6 104.9 248.4 101.6 255.6 98.3 248.4 94.9 255.6 91.6 248.4 88.3 252.0 86.6 252.0 63.6 navy
text 263.0 94 "h_{ie}" left size=7.2
pline 308.0 129.6 308.0 105.6 navy
pline 308.0 87.6 308.0 63.6 navy
poly 308.0 106.6 317.0 96.6 308.0 86.6 299.0 96.6 fill=white
arrow 308.0 102.6 308.0 90 navy
text 295.0 94 "h_{fe}I_{b}" right size=7.2
pline 308.0 129.6 340.0 129.6 navy
pline 340.0 129.6 340.0 106.6 343.6 104.9 336.4 101.6 343.6 98.3 336.4 94.9 343.6 91.6 336.4 88.3 340.0 86.6 340.0 63.6 navy
text 351.0 94 "h_{ib}" left size=7.2
pline 396.0 129.6 396.0 105.6 navy
pline 396.0 87.6 396.0 63.6 navy
poly 396.0 106.6 405.0 96.6 396.0 86.6 387.0 96.6 fill=white
arrow 396.0 102.6 396.0 90 navy
text 383.0 94 "h_{fb}I_{e}" right size=7.2
pline 396.0 129.6 454.0 129.6 navy
pline 428.0 129.6 428.0 106.6 431.6 104.9 424.4 101.6 431.6 98.3 424.4 94.9 431.6 91.6 424.4 88.3 428.0 86.6 428.0 63.6 navy
text 439.0 94 "R_{C}" left size=7.2
pline 234.0 63.6 454.0 63.6 navy
circle 232.0 63.6 2 thin fill=white
circle 456.0 129.6 2 thin fill=white
text 461.0 127 "v_{o}" left size=7.2
circle 456.0 63.6 2 thin fill=white
dot 252.0 129.6
dot 252.0 63.6
dot 308.0 63.6
dot 340.0 63.6
dot 396.0 63.6
dot 428.0 63.6
dot 428.0 129.6
arrow 236.0 137.6 250.0 137.6 red
text 244.0 143 "I_{b}" center size=7
text 342.0 25 "hybrid equivalent" center bold size=7
:::

A **cascode** is a **CE stage followed by a CB stage**. The collector current of Q_{1} is the emitter current of Q_{2}.

**Analysis with bypassed R_{E}:**

- Load of Q_{1} = input resistance of the CB stage: h_{ib} = h_{ie}/(1 + h_{fe})
- **A_{V1} = −h_{fe}h_{ib}/h_{ie} = −h_{fe}/(1 + h_{fe}) ≈ −1**
- **A_{V2} = −h_{fb}R_{C}/h_{ib} ≈ R_{C}/h_{ib}**
- **A_{V} = A_{V1}A_{V2} ≈ −h_{fe}R_{C}/h_{ie}**: the same gain as one CE stage
- Z_{i} = R_{2}∥R_{3}∥h_{ie}, Z_{o} = R_{C} (the output resistance of a CB transistor is very high)

**With unbypassed R_{E}:** h_{ie} is replaced by h_{ie} + (1 + h_{fe})R_{E}: **A_{V} = −h_{fe}R_{C}/[h_{ie} + (1 + h_{fe})R_{E}] ≈ −R_{C}/R_{E}**; the input resistance grows.

**Advantage:** the gain of the CE stage is only −1, so the **Miller capacitance is only 2C_{bc}**. The cascode has a **large bandwidth**, high gain and high output resistance. **Use:** video and radio-frequency amplifiers.

:::note Example 3 (cascode)
h_{ie} = 1.5 kΩ, h_{fe} = 100, R_{C}∥R_{L} = 2 kΩ. Find the gain with R_{E} bypassed and with an unbypassed R_{E} = 100 Ω. How large is the Miller capacitance for C_{bc} = 4 pF?
h_{ib} = 14.85 Ω, A_{V1} = −0.99, A_{V2} = 0.99 × 2000/14.85 = 133, A_{V} = **−132**. With 100 Ω: 1.5 + 10.1 = 11.6 kΩ, A_{V} = −200/11.6 = **−17.2**. Miller capacitance: (1 + 0.99) × 4 ≈ **8 pF** (a single CE stage has more than 500 pF).
:::

# 3.3 Darlington Connection

:::fig Darlington emitter follower and its hybrid equivalent
type: draw
size: 460 152
circle 75.0 95.6 14.5 thin fill=cream
line 60.0 95.6 70.0 95.6 navy
line 70.0 87.6 70.0 103.6 thick
line 70.0 99.6 82.0 106.6 navy
arrow 70.0 91.6 82.0 84.6 navy
circle 133.0 65.6 14.5 thin fill=cream
line 118.0 65.6 128.0 65.6 navy
line 128.0 57.6 128.0 73.6 thick
line 128.0 69.6 140.0 76.6 navy
arrow 128.0 61.6 140.0 54.6 navy
line 134.0 135.6 146.0 135.6 thick
text 140.0 140 "+V_{CC}" center bold size=7.2
pline 28.0 95.6 60.0 95.6 navy
pline 82.0 135.6 82.0 106.6 navy
pline 140.0 135.6 140.0 76.6 navy
pline 82.0 135.6 140.0 135.6 navy
dot 140.0 135.6
pline 140.0 54.6 140.0 56.1 143.6 53.9 136.4 49.6 143.6 45.3 136.4 40.9 143.6 36.6 136.4 32.3 140.0 30.1 140.0 31.6 navy
text 127.0 40.5 "R_{E}" right size=7.2
line 133.0 25.6 147.0 25.6 navy
line 135.5 22.6 144.5 22.6 navy
line 138.0 19.6 142.0 19.6 navy
line 140.0 31.6 140.0 25.6 navy
pline 82.0 84.6 82.0 65.6 118.0 65.6 navy
circle 26.0 95.6 2 thin fill=white
text 21.0 93 "v_{i}" right size=7.2
text 100.0 103 "Q_{1}" left size=7.2
text 158.0 73 "Q_{2}" left size=7.2
dot 140.0 54.6
pline 140.0 54.6 168.0 54.6 navy
circle 170.0 54.6 2 thin fill=white
text 175.0 52 "v_{o}" left size=7.2
text 102.0 7 "Darlington pair" center bold size=7
circle 238.0 121.6 2 thin fill=white
text 233.0 119 "v_{i}" right size=7.2
pline 240.0 121.6 250.0 121.6 navy
pline 250.0 121.6 259.0 121.6 260.7 125.2 264.0 118 267.3 125.2 270.7 118 274.0 125.2 277.3 118 279.0 121.6 288.0 121.6 navy
text 269.0 128 "h_{ie1}" center size=7.2
pline 288.0 121.6 320.0 121.6 navy
pline 312.0 45.6 312.0 74.6 navy
pline 312.0 92.6 312.0 121.6 navy
poly 312.0 73.6 303.0 83.6 312.0 93.6 321.0 83.6 fill=white
arrow 312.0 77.6 312.0 90.2 navy
text 326.0 81 "h_{fe}I_{b1}" left size=7.2
pline 320.0 121.6 338.0 121.6 navy
pline 338.0 121.6 347.0 121.6 348.7 125.2 352.0 118 355.3 125.2 358.7 118 362.0 125.2 365.3 118 367.0 121.6 376.0 121.6 navy
text 357.0 128 "h_{ie2}" center size=7.2
pline 376.0 121.6 428.0 121.6 navy
pline 388.0 121.6 388.0 93.6 391.6 91.9 384.4 88.6 391.6 85.3 384.4 81.9 391.6 78.6 384.4 75.3 388.0 73.6 388.0 45.6 navy
text 377.0 81 "R_{E}" right size=7.2
pline 422.0 45.6 422.0 74.6 navy
pline 422.0 92.6 422.0 121.6 navy
poly 422.0 73.6 413.0 83.6 422.0 93.6 431.0 83.6 fill=white
arrow 422.0 77.6 422.0 90.2 navy
text 436.0 81 "h_{fe}I_{b2}" left size=7.2
pline 240.0 45.6 428.0 45.6 navy
circle 238.0 45.6 2 thin fill=white
dot 312.0 121.6
dot 312.0 45.6
dot 388.0 121.6
dot 388.0 45.6
dot 422.0 45.6
text 338.0 7 "hybrid equivalent" center bold size=7
:::

Two transistors work as one: the **emitter current of Q_{1} is the base current of Q_{2}**. The pair has a **very high current gain** and a very high input resistance.

**Analysis with h-parameters (emitter follower):**

- **Second stage:** if h_{oe}R_{E} < 0.1: A_{I2} = 1 + h_{fe}, Z_{i2} = h_{ie} + (1 + h_{fe})R_{E} ≈ (1 + h_{fe})R_{E}
- **First stage:** its load Z_{i2} is large, so h_{oe} must be kept: **A_{I1} = (1 + h_{fe})/[1 + h_{oe}(1 + h_{fe})R_{E}]**
- **Total current gain: A_{I} = A_{I1}A_{I2} = (1 + h_{fe})²/[1 + h_{oe}(1 + h_{fe})R_{E}]**
- **Input resistance: Z_{i1} = h_{ie} + A_{I1}Z_{i2} ≈ (1 + h_{fe})²R_{E}/[1 + h_{oe}(1 + h_{fe})R_{E}]**
- **Voltage gain:** slightly smaller than 1
- **Output resistance: Z_{o} ≈ (R_{s} + h_{ie1})/(1 + h_{fe})² + h_{ie2}/(1 + h_{fe})**: very small

**Without h_{oe}** the gain would be simply **β_{D} = β_{1}β_{2}**.

**Disadvantages:** the leakage current of Q_{1} is amplified by Q_{2}; V_{BE} is 1.4 V; the bias divider lowers the input resistance (remedy: bootstrapping).

**Uses:** driver of motors and relays, output stage of power amplifiers, buffer.

:::note Example 4 (Darlington pair)
h_{fe} = 100, h_{ie} = 1.5 kΩ, h_{oe} = 25 µS, R_{E} = 2 kΩ. Find the current gain and the input resistance.
A_{I2} = 101, Z_{i2} = 203.5 kΩ. A_{I1} = 101/(1 + 25 × 10^{−6} × 101 × 2000) = 101/6.05 = 16.7. A_{I} = 101 × 16.7 = **1690**. Z_{i1} = 1.5 + 16.7 × 203.5 = **3.4 MΩ**.
:::

# 3.4 Classification of Amplifiers for Feedback

Amplifiers are classed by what they read at the input and what they give at the output.

:::fig Four classes of amplifiers
type: draw
size: 460 188
pline 16.0 169.6 16.0 153.6 navy
pline 16.0 135.6 16.0 119.6 navy
circle 16.0 144.6 9 fill=white
text 16.0 146.4 "+" center bold size=8
text 16.0 137.4 "−" center bold size=8
text 3.0 142 "V_{s}" right size=7.2
pline 16.0 169.6 24.0 169.6 navy
pline 24.0 169.6 31.0 169.6 32.5 173.2 35.5 166 38.5 173.2 41.5 166 44.5 173.2 47.5 166 49.0 169.6 56.0 169.6 navy
text 40.0 176 "R_{s}" center size=7.2
pline 56.0 169.6 82.0 169.6 navy
pline 82.0 169.6 82.0 154.6 85.6 152.9 78.4 149.6 85.6 146.3 78.4 142.9 85.6 139.6 78.4 136.3 82.0 134.6 82.0 119.6 navy
text 71.0 142 "R_{i}" right size=7.2
pline 16.0 119.6 202.0 119.6 navy
pline 122.0 169.6 122.0 153.6 navy
pline 122.0 135.6 122.0 119.6 navy
poly 122.0 154.6 131.0 144.6 122.0 134.6 113.0 144.6 fill=white
text 122.0 146 "+" center bold size=7.6
text 122.0 137.8 "−" center bold size=7.6
text 109.0 142 "A_{v}V_{i}" right size=7.2
pline 122.0 169.6 128.0 169.6 navy
pline 128.0 169.6 136.0 169.6 137.5 173.2 140.5 166 143.5 173.2 146.5 166 149.5 173.2 152.5 166 154.0 169.6 162.0 169.6 navy
text 145.0 176 "R_{o}" center size=7.2
pline 162.0 169.6 202.0 169.6 navy
pline 202.0 169.6 202.0 154.6 205.6 152.9 198.4 149.6 205.6 146.3 198.4 142.9 205.6 139.6 198.4 136.3 202.0 134.6 202.0 119.6 navy
text 214.0 142 "R_{L}" left size=7.2
dot 82.0 119.6
dot 122.0 119.6
text 110.0 103 "voltage amplifier" center bold size=7
pline 252.0 119.6 252.0 135.6 navy
pline 252.0 153.6 252.0 169.6 navy
circle 252.0 144.6 9 fill=white
arrow 252.0 138.6 252.0 151.2 navy
text 239.0 142 "I_{s}" right size=7.2
pline 252.0 169.6 318.0 169.6 navy
pline 288.0 169.6 288.0 154.6 291.6 152.9 284.4 149.6 291.6 146.3 284.4 142.9 291.6 139.6 284.4 136.3 288.0 134.6 288.0 119.6 navy
text 277.0 142 "R_{s}" right size=7.2
dot 288.0 119.6
dot 288.0 169.6
pline 318.0 169.6 318.0 154.6 321.6 152.9 314.4 149.6 321.6 146.3 314.4 142.9 321.6 139.6 314.4 136.3 318.0 134.6 318.0 119.6 navy
text 307.0 142 "R_{i}" right size=7.2
pline 252.0 119.6 438.0 119.6 navy
pline 362.0 169.6 362.0 153.6 navy
pline 362.0 135.6 362.0 119.6 navy
poly 362.0 154.6 371.0 144.6 362.0 134.6 353.0 144.6 fill=white
arrow 362.0 150.6 362.0 138 navy
text 349.0 142 "A_{i}I_{i}" right size=7.2
pline 362.0 169.6 438.0 169.6 navy
pline 398.0 169.6 398.0 154.6 401.6 152.9 394.4 149.6 401.6 146.3 394.4 142.9 401.6 139.6 394.4 136.3 398.0 134.6 398.0 119.6 navy
text 387.0 142 "R_{o}" right size=7.2
dot 398.0 119.6
dot 398.0 169.6
dot 362.0 119.6
pline 438.0 169.6 438.0 154.6 441.6 152.9 434.4 149.6 441.6 146.3 434.4 142.9 441.6 139.6 434.4 136.3 438.0 134.6 438.0 119.6 navy
text 450.0 142 "R_{L}" left size=7.2
dot 318.0 119.6
text 346.0 103 "current amplifier" center bold size=7
pline 16.0 73.6 16.0 57.6 navy
pline 16.0 39.6 16.0 23.6 navy
circle 16.0 48.6 9 fill=white
text 16.0 50.4 "+" center bold size=8
text 16.0 41.4 "−" center bold size=8
text 3.0 46 "V_{s}" right size=7.2
pline 16.0 73.6 24.0 73.6 navy
pline 24.0 73.6 31.0 73.6 32.5 77.2 35.5 70 38.5 77.2 41.5 70 44.5 77.2 47.5 70 49.0 73.6 56.0 73.6 navy
text 40.0 80 "R_{s}" center size=7.2
pline 56.0 73.6 82.0 73.6 navy
pline 82.0 73.6 82.0 58.6 85.6 56.9 78.4 53.6 85.6 50.3 78.4 46.9 85.6 43.6 78.4 40.3 82.0 38.6 82.0 23.6 navy
text 71.0 46 "R_{i}" right size=7.2
pline 16.0 23.6 202.0 23.6 navy
pline 126.0 73.6 126.0 57.6 navy
pline 126.0 39.6 126.0 23.6 navy
poly 126.0 58.6 135.0 48.6 126.0 38.6 117.0 48.6 fill=white
arrow 126.0 54.6 126.0 42 navy
text 113.0 46 "G_{m}V_{i}" right size=7.2
pline 126.0 73.6 202.0 73.6 navy
pline 162.0 73.6 162.0 58.6 165.6 56.9 158.4 53.6 165.6 50.3 158.4 46.9 165.6 43.6 158.4 40.3 162.0 38.6 162.0 23.6 navy
text 151.0 46 "R_{o}" right size=7.2
dot 162.0 23.6
dot 162.0 73.6
dot 126.0 23.6
pline 202.0 73.6 202.0 58.6 205.6 56.9 198.4 53.6 205.6 50.3 198.4 46.9 205.6 43.6 198.4 40.3 202.0 38.6 202.0 23.6 navy
text 214.0 46 "R_{L}" left size=7.2
dot 82.0 23.6
text 110.0 7 "transconductance amplifier" center bold size=7
pline 252.0 23.6 252.0 39.6 navy
pline 252.0 57.6 252.0 73.6 navy
circle 252.0 48.6 9 fill=white
arrow 252.0 42.6 252.0 55.2 navy
text 239.0 46 "I_{s}" right size=7.2
pline 252.0 73.6 318.0 73.6 navy
pline 288.0 73.6 288.0 58.6 291.6 56.9 284.4 53.6 291.6 50.3 284.4 46.9 291.6 43.6 284.4 40.3 288.0 38.6 288.0 23.6 navy
text 277.0 46 "R_{s}" right size=7.2
dot 288.0 23.6
dot 288.0 73.6
pline 318.0 73.6 318.0 58.6 321.6 56.9 314.4 53.6 321.6 50.3 314.4 46.9 321.6 43.6 314.4 40.3 318.0 38.6 318.0 23.6 navy
text 307.0 46 "R_{i}" right size=7.2
pline 252.0 23.6 438.0 23.6 navy
pline 358.0 73.6 358.0 57.6 navy
pline 358.0 39.6 358.0 23.6 navy
poly 358.0 58.6 367.0 48.6 358.0 38.6 349.0 48.6 fill=white
text 358.0 50 "+" center bold size=7.6
text 358.0 41.8 "−" center bold size=7.6
text 345.0 46 "R_{m}I_{i}" right size=7.2
pline 358.0 73.6 364.0 73.6 navy
pline 364.0 73.6 372.0 73.6 373.5 77.2 376.5 70 379.5 77.2 382.5 70 385.5 77.2 388.5 70 390.0 73.6 398.0 73.6 navy
text 381.0 80 "R_{o}" center size=7.2
pline 398.0 73.6 438.0 73.6 navy
pline 438.0 73.6 438.0 58.6 441.6 56.9 434.4 53.6 441.6 50.3 434.4 46.9 441.6 43.6 434.4 40.3 438.0 38.6 438.0 23.6 navy
text 450.0 46 "R_{L}" left size=7.2
dot 318.0 23.6
dot 358.0 23.6
text 346.0 7 "transresistance amplifier" center bold size=7
:::

| Amplifier | Input | Output | Gain | Ideal R_{i} | Ideal R_{o} |
|---|---|---|---|---|---|
| **Voltage** | V | V | A_{v} = V_{o}/V_{i} | ∞ | 0 |
| **Current** | I | I | A_{i} = I_{o}/I_{i} | 0 | ∞ |
| **Transconductance** | V | I | G_{m} = I_{o}/V_{i} | ∞ | ∞ |
| **Transresistance** | I | V | R_{m} = V_{o}/I_{i} | 0 | 0 |

# 3.5 Feedback Concept

A part of the output is brought back to the input and mixed with the source signal.

:::fig Basic feedback amplifier
type: draw
size: 460 116.4
poly 24.0 62 80.0 62 80.0 92 24.0 92 thin fill=blue
text 52.0 74.4 "source" center bold size=7.2
pline 80.0 77 108.0 77 navy
circle 118.0 77 10.0 thin fill=cream
text 118.0 74.4 "+ −" center size=7.4
pline 128.0 77 166.0 77 navy
poly 166.0 60 252.0 60 252.0 94 166.0 94 thin fill=blue
text 209.0 74.4 "amplifier A" center bold size=7.2
pline 252.0 77 286.0 77 navy
poly 286.0 60 360.0 60 360.0 94 286.0 94 thin fill=blue
text 323.0 74.4 "sampling" center bold size=7.2
pline 360.0 77 392.0 77 navy
poly 392.0 62 448.0 62 448.0 92 392.0 92 thin fill=blue
text 420.0 74.4 "load" center bold size=7.2
pline 323.0 60 323.0 23 248.0 23 navy
poly 170.0 7 248.0 7 248.0 39 170.0 39 thin fill=green
text 209.0 20.4 "feedback β" center bold size=7.2
pline 170.0 23 118.0 23 118.0 67 navy
arrow 84.0 85 102.0 85 red
text 94.0 91.4 "x_{s}" center size=7.2
arrow 138.0 85 156.0 85 red
text 147.0 91.4 "x_{i}" center size=7.2
arrow 364.0 85 384.0 85 red
text 374.0 91.4 "x_{o}" center size=7.2
text 110.0 42.4 "x_{f} = βx_{o}" right size=7.2
text 118.0 104.4 "mixer" center size=7
:::

- **Sampling network:** takes the output **voltage** (parallel to the load) or the output **current** (in series with the load).
- **Feedback network:** passive circuit with the factor **β = x_{f}/x_{o}**.
- **Mixer:** adds in **series** (voltages) or in **shunt** (currents).

**Gain with feedback:** x_{i} = x_{s} − x_{f}, x_{o} = Ax_{i}, x_{f} = βx_{o}. So x_{s} = x_{i}(1 + Aβ) and

**A_{f} = x_{o}/x_{s} = A/(1 + Aβ)**

- **Aβ** is the **loop gain**, **1 + Aβ** the **amount of feedback** (desensitivity D).
- **Negative feedback:** |1 + Aβ| > 1, the gain falls, everything else becomes better: amplifiers.
- **Positive feedback:** |1 + Aβ| < 1, the gain grows; with Aβ = −1 the circuit oscillates.
- **Large loop gain: A_{f} ≈ 1/β**: the gain depends only on the feedback resistors.

# 3.6 Characteristics of Negative Feedback

:::fig Negative feedback lowers the gain and widens the band
type: draw
size: 460 118
arrow 50.0 18.6 290.0 18.6 navy
arrow 50.0 18.6 50.0 110.6 navy
text 290.0 7 "f (log scale)" right size=7
text 54.0 106 "gain" left size=7
pline 50.0 20.4 52.1 20.6 54.1 20.9 56.2 21.2 58.3 21.5 60.3 21.8 62.4 22.2 64.5 22.6 66.6 23.1 68.6 23.7 70.7 24.3 72.8 25 74.8 25.8 76.9 26.6 79.0 27.6 81.0 28.7 83.1 29.9 85.2 31.2 87.2 32.7 89.3 34.3 91.4 36.1 93.4 38.1 95.5 40.3 97.6 42.7 99.7 45.2 101.7 48 103.8 50.9 105.9 53.9 107.9 57 110.0 60.2 112.1 63.4 114.1 66.5 116.2 69.5 118.3 72.3 120.3 75 122.4 77.4 124.5 79.5 126.6 81.3 128.6 83 130.7 84.3 132.8 85.5 134.8 86.4 136.9 87.2 139.0 87.9 141.0 88.4 143.1 88.8 145.2 89.1 147.2 89.4 149.3 89.6 151.4 89.7 153.4 89.8 155.5 89.9 157.6 89.9 159.7 89.9 161.7 89.8 163.8 89.7 165.9 89.6 167.9 89.4 170.0 89.1 172.1 88.8 174.1 88.4 176.2 87.9 178.3 87.2 180.3 86.4 182.4 85.5 184.5 84.3 186.6 83 188.6 81.3 190.7 79.5 192.8 77.4 194.8 75 196.9 72.3 199.0 69.5 201.0 66.5 203.1 63.4 205.2 60.2 207.2 57 209.3 53.9 211.4 50.9 213.4 48 215.5 45.2 217.6 42.7 219.7 40.3 221.7 38.1 223.8 36.1 225.9 34.3 227.9 32.7 230.0 31.2 232.1 29.9 234.1 28.7 236.2 27.6 238.3 26.6 240.3 25.8 242.4 25 244.5 24.3 246.6 23.7 248.6 23.1 250.7 22.6 252.8 22.2 254.8 21.8 256.9 21.5 259.0 21.2 261.0 20.9 263.1 20.6 265.2 20.4 267.2 20.2 269.3 20 271.4 19.9 273.4 19.7 275.5 19.6 277.6 19.5 blue
pline 50.0 24.2 52.1 24.9 54.1 25.6 56.2 26.4 58.3 27.3 60.3 28.2 62.4 29.3 64.5 30.4 66.6 31.7 68.6 32.9 70.7 34.3 72.8 35.7 74.8 37.1 76.9 38.5 79.0 39.9 81.0 41.2 83.1 42.5 85.2 43.7 87.2 44.7 89.3 45.7 91.4 46.5 93.4 47.2 95.5 47.8 97.6 48.3 99.7 48.8 101.7 49.1 103.8 49.4 105.9 49.6 107.9 49.8 110.0 50 112.1 50.1 114.1 50.2 116.2 50.3 118.3 50.3 120.3 50.4 122.4 50.4 124.5 50.5 126.6 50.5 128.6 50.5 130.7 50.5 132.8 50.5 134.8 50.6 136.9 50.6 139.0 50.6 141.0 50.6 143.1 50.6 145.2 50.6 147.2 50.6 149.3 50.6 151.4 50.6 153.4 50.6 155.5 50.6 157.6 50.6 159.7 50.6 161.7 50.6 163.8 50.6 165.9 50.6 167.9 50.6 170.0 50.6 172.1 50.6 174.1 50.6 176.2 50.6 178.3 50.6 180.3 50.6 182.4 50.5 184.5 50.5 186.6 50.5 188.6 50.5 190.7 50.5 192.8 50.4 194.8 50.4 196.9 50.3 199.0 50.3 201.0 50.2 203.1 50.1 205.2 50 207.2 49.8 209.3 49.6 211.4 49.4 213.4 49.1 215.5 48.8 217.6 48.3 219.7 47.8 221.7 47.2 223.8 46.5 225.9 45.7 227.9 44.7 230.0 43.7 232.1 42.5 234.1 41.2 236.2 39.9 238.3 38.5 240.3 37.1 242.4 35.7 244.5 34.3 246.6 32.9 248.6 31.7 250.7 30.4 252.8 29.3 254.8 28.2 256.9 27.3 259.0 26.4 261.0 25.6 263.1 24.9 265.2 24.2 267.2 23.6 269.3 23.1 271.4 22.6 273.4 22.2 275.5 21.8 277.6 21.4 red
text 157.6 96 "without feedback" center size=7
text 157.6 38 "with feedback" center size=7
line 81.0 18.6 81.0 40.6 hidden
text 81.0 7 "f_{Lf}" center size=7
line 116.2 18.6 116.2 68.6 hidden
text 116.2 7 "f_{L}" center size=7
line 199.0 18.6 199.0 68.6 hidden
text 199.0 7 "f_{H}" center size=7
line 234.1 18.6 234.1 40.6 hidden
text 234.1 7 "f_{Hf}" center size=7
text 320.0 86 "gain: ÷ (1 + Aβ)" left size=7.4
text 320.0 70 "bandwidth: × (1 + Aβ)" left size=7.4
text 320.0 54 "gain × bandwidth = constant" left bold size=7.4
:::

- **Stable gain:** from A_{f} = A/(1 + Aβ) follows **dA_{f}/A_{f} = (dA/A)/(1 + Aβ)**. A change of the transistor has little effect.
- **Larger bandwidth:** **f_{Hf} = f_{H}(1 + Aβ)** and **f_{Lf} = f_{L}/(1 + Aβ)**. Derivation: put A = A_{m}/(1 + jf/f_{H}) into A_{f}; the new corner is f_{H}(1 + A_{m}β). Gain × bandwidth stays constant.
- **Less distortion:** **D_{f} = D/(1 + Aβ)**
- **Less noise:** **N_{f} = N/(1 + Aβ)** for noise that arises inside the amplifier
- **Input and output resistance** change in the wanted direction
- **Price:** the gain is smaller; more stages are needed; danger of oscillation at high frequencies

:::note Example 5 (effects of negative feedback)
An amplifier has A = 1000, f_{L} = 100 Hz, f_{H} = 100 kHz, distortion 5 %. A feedback with β = 0.01 is added. Find the new values. A changes by 10 %: how much does A_{f} change?
1 + Aβ = 11. A_{f} = **90.9**. f_{Lf} = **9.1 Hz**, f_{Hf} = **1.1 MHz**. Distortion **0.45 %**. Change of A_{f}: 10/11 = **0.91 %**.
:::

# 3.7 Input and Output Resistance with Feedback

:::fig Four feedback connections
type: draw
size: 460 207
poly 92.0 163.6 142.0 163.6 142.0 197.6 92.0 197.6 thin fill=blue
text 117.0 178 "A" center bold size=7.2
poly 92.0 129.6 142.0 129.6 142.0 153.6 92.0 153.6 thin fill=green
text 117.0 139 "β" center bold size=7.2
pline 26.0 189.6 26.0 171.6 navy
pline 26.0 153.6 26.0 135.6 navy
circle 26.0 162.6 9 fill=white
text 26.0 164.4 "+" center bold size=8
text 26.0 155.4 "−" center bold size=8
text 13.0 160 "V_{s}" right size=7.2
pline 26.0 189.6 92.0 189.6 navy
pline 92.0 171.6 70.0 171.6 70.0 147.6 92.0 147.6 navy
pline 26.0 135.6 92.0 135.6 navy
text 62.0 157 "V_{f}" right size=6.8
pline 142.0 189.6 192.0 189.6 navy
pline 192.0 189.6 192.0 172.6 195.6 170.9 188.4 167.6 195.6 164.3 188.4 160.9 195.6 157.6 188.4 154.3 192.0 152.6 192.0 135.6 navy
text 204.0 160 "R_{L}" left size=7.2
pline 142.0 135.6 192.0 135.6 navy
pline 164.0 189.6 164.0 147.6 142.0 147.6 navy
pline 142.0 171.6 152.0 171.6 152.0 135.6 navy
dot 164.0 189.6
dot 152.0 135.6
text 170.0 159 "V_{o}" left size=6.8
text 116.0 113 "voltage series" center bold size=7
poly 328.0 163.6 378.0 163.6 378.0 197.6 328.0 197.6 thin fill=blue
text 353.0 178 "A" center bold size=7.2
poly 328.0 129.6 378.0 129.6 378.0 153.6 328.0 153.6 thin fill=green
text 353.0 139 "β" center bold size=7.2
pline 262.0 189.6 262.0 171.6 navy
pline 262.0 153.6 262.0 135.6 navy
circle 262.0 162.6 9 fill=white
text 262.0 164.4 "+" center bold size=8
text 262.0 155.4 "−" center bold size=8
text 249.0 160 "V_{s}" right size=7.2
pline 262.0 189.6 328.0 189.6 navy
pline 328.0 171.6 306.0 171.6 306.0 147.6 328.0 147.6 navy
pline 262.0 135.6 328.0 135.6 navy
text 298.0 157 "V_{f}" right size=6.8
pline 378.0 189.6 428.0 189.6 navy
pline 428.0 189.6 428.0 183.6 431.6 182.1 424.4 179.1 431.6 176.1 424.4 173.1 431.6 170.1 424.4 167.1 428.0 165.6 428.0 159.6 navy
text 440.0 172 "R_{L}" left size=7.2
pline 428.0 159.6 428.0 147.6 378.0 147.6 navy
pline 378.0 171.6 392.0 171.6 392.0 135.6 378.0 135.6 navy
text 406.0 195 "I_{o}" center size=6.8
text 352.0 113 "current series" center bold size=7
poly 92.0 57.6 142.0 57.6 142.0 91.6 92.0 91.6 thin fill=blue
text 117.0 72 "A" center bold size=7.2
poly 92.0 23.6 142.0 23.6 142.0 47.6 92.0 47.6 thin fill=green
text 117.0 33 "β" center bold size=7.2
pline 26.0 29.6 26.0 47.6 navy
pline 26.0 65.6 26.0 83.6 navy
circle 26.0 56.6 9 fill=white
arrow 26.0 50.6 26.0 63.2 navy
text 13.0 54 "I_{s}" right size=7.2
pline 26.0 83.6 92.0 83.6 navy
pline 66.0 83.6 66.0 41.6 92.0 41.6 navy
pline 26.0 29.6 92.0 29.6 navy
pline 92.0 65.6 80.0 65.6 80.0 29.6 navy
dot 66.0 83.6
dot 80.0 29.6
text 62.0 53 "I_{f}" right size=6.8
pline 142.0 83.6 192.0 83.6 navy
pline 192.0 83.6 192.0 77.6 195.6 76.1 188.4 73.1 195.6 70.1 188.4 67.1 195.6 64.1 188.4 61.1 192.0 59.6 192.0 53.6 navy
text 204.0 66 "R_{L}" left size=7.2
pline 192.0 53.6 192.0 41.6 142.0 41.6 navy
pline 142.0 65.6 156.0 65.6 156.0 29.6 142.0 29.6 navy
text 170.0 89 "I_{o}" center size=6.8
text 116.0 7 "current shunt" center bold size=7
poly 328.0 57.6 378.0 57.6 378.0 91.6 328.0 91.6 thin fill=blue
text 353.0 72 "A" center bold size=7.2
poly 328.0 23.6 378.0 23.6 378.0 47.6 328.0 47.6 thin fill=green
text 353.0 33 "β" center bold size=7.2
pline 262.0 29.6 262.0 47.6 navy
pline 262.0 65.6 262.0 83.6 navy
circle 262.0 56.6 9 fill=white
arrow 262.0 50.6 262.0 63.2 navy
text 249.0 54 "I_{s}" right size=7.2
pline 262.0 83.6 328.0 83.6 navy
pline 302.0 83.6 302.0 41.6 328.0 41.6 navy
pline 262.0 29.6 328.0 29.6 navy
pline 328.0 65.6 316.0 65.6 316.0 29.6 navy
dot 302.0 83.6
dot 316.0 29.6
text 298.0 53 "I_{f}" right size=6.8
pline 378.0 83.6 428.0 83.6 navy
pline 428.0 83.6 428.0 66.6 431.6 64.9 424.4 61.6 431.6 58.3 424.4 54.9 431.6 51.6 424.4 48.3 428.0 46.6 428.0 29.6 navy
text 440.0 54 "R_{L}" left size=7.2
pline 378.0 29.6 428.0 29.6 navy
pline 400.0 83.6 400.0 41.6 378.0 41.6 navy
pline 378.0 65.6 388.0 65.6 388.0 29.6 navy
dot 400.0 83.6
dot 388.0 29.6
text 406.0 53 "V_{o}" left size=6.8
text 352.0 7 "voltage shunt" center bold size=7
:::

**Rule 1:** **series mixing raises** the input resistance, **shunt mixing lowers** it.

**Rule 2:** **voltage sampling lowers** the output resistance, **current sampling raises** it.

| Connection | Gain | R_{if} | R_{of} | Better |
|---|---|---|---|---|
| **Voltage series** | A_{v}/(1 + βA_{v}) | R_{i}(1 + βA_{v}) | R_{o}/(1 + βA_{v}) | Voltage amplifier |
| **Current series** | G_{m}/(1 + βG_{m}) | R_{i}(1 + βG_{m}) | R_{o}(1 + βG_{m}) | Transconductance amplifier |
| **Current shunt** | A_{i}/(1 + βA_{i}) | R_{i}/(1 + βA_{i}) | R_{o}(1 + βA_{i}) | Current amplifier |
| **Voltage shunt** | R_{m}/(1 + βR_{m}) | R_{i}/(1 + βR_{m}) | R_{o}/(1 + βR_{m}) | Transresistance amplifier |

**Derivation of R_{if} for series mixing:** V_{s} = I_{i}R_{i} + V_{f} = I_{i}R_{i} + βV_{o}, and V_{o} = A_{v}I_{i}R_{i}. So **R_{if} = V_{s}/I_{i} = R_{i}(1 + βA_{v})**.

**Derivation of R_{if} for shunt mixing:** I_{s} = I_{i} + I_{f} = I_{i}(1 + βA_{i}) and V_{i} = I_{i}R_{i}. So **R_{if} = V_{i}/I_{s} = R_{i}/(1 + βA_{i})**.

**Derivation of R_{of} for voltage sampling:** V_{s} = 0 and a voltage V is applied at the output. Then V_{i} = −βV and I = (V − A_{v}V_{i})/R_{o} = V(1 + βA_{v})/R_{o}. So **R_{of} = V/I = R_{o}/(1 + βA_{v})**.

**Derivation of R_{of} for current sampling:** a current I is sent into the output. The feedback gives I_{i} = βI for I_{s} = 0, and V = R_{o}(I + βA_{i}I). So **R_{of} = R_{o}(1 + βA_{i})**.

:::note Example 6 (voltage series feedback)
A_{v} = 1000, R_{i} = 2 kΩ, R_{o} = 4 kΩ, β = 0.01. Find R_{if} and R_{of}.
1 + βA_{v} = 11. R_{if} = 2 × 11 = **22 kΩ**. R_{of} = 4000/11 = **364 Ω**.
:::

# 3.8 Practical Feedback Circuits

:::fig Practical feedback circuits
type: draw
size: 460 148
circle 69.0 69.6 14.5 thin fill=cream
line 54.0 69.6 64.0 69.6 navy
line 64.0 61.6 64.0 77.6 thick
line 64.0 73.6 76.0 80.6 navy
arrow 64.0 65.6 76.0 58.6 navy
line 70.0 131.6 82.0 131.6 thick
text 76.0 136 "+V_{CC}" center bold size=7.2
pline 28.0 69.6 54.0 69.6 navy
pline 76.0 80.6 76.0 131.6 navy
pline 76.0 58.6 76.0 58.1 79.6 55.9 72.4 51.6 79.6 47.3 72.4 42.9 79.6 38.6 72.4 34.3 76.0 32.1 76.0 31.6 navy
text 64.0 42.5 "R_{E}" right size=7.2
line 69.0 25.6 83.0 25.6 navy
line 71.5 22.6 80.5 22.6 navy
line 74.0 19.6 78.0 19.6 navy
line 76.0 31.6 76.0 25.6 navy
text 62.0 7 "voltage series" center bold size=7
circle 26.0 69.6 2 thin fill=white
text 21.0 67 "v_{i}" right size=7.2
dot 76.0 58.6
pline 76.0 58.6 92.0 58.6 navy
circle 94.0 58.6 2 thin fill=white
text 99.0 56 "v_{o}" left size=7.2
circle 173.0 69.6 14.5 thin fill=cream
line 158.0 69.6 168.0 69.6 navy
line 168.0 61.6 168.0 77.6 thick
line 168.0 73.6 180.0 80.6 navy
arrow 168.0 65.6 180.0 58.6 navy
line 174.0 131.6 186.0 131.6 thick
text 180.0 136 "+V_{CC}" center bold size=7.2
pline 132.0 69.6 158.0 69.6 navy
pline 180.0 131.6 180.0 119.1 183.6 116.9 176.4 112.6 183.6 108.3 176.4 103.9 183.6 99.6 176.4 95.3 180.0 93.1 180.0 80.6 navy
text 192.0 103.5 "R_{C}" left size=7.2
pline 180.0 58.6 180.0 58.1 183.6 55.9 176.4 51.6 183.6 47.3 176.4 42.9 183.6 38.6 176.4 34.3 180.0 32.1 180.0 31.6 navy
text 168.0 42.5 "R_{E}" right size=7.2
line 173.0 25.6 187.0 25.6 navy
line 175.5 22.6 184.5 22.6 navy
line 178.0 19.6 182.0 19.6 navy
line 180.0 31.6 180.0 25.6 navy
text 166.0 7 "current series" center bold size=7
circle 130.0 69.6 2 thin fill=white
text 125.0 67 "v_{i}" right size=7.2
dot 180.0 83.6
pline 180.0 83.6 196.0 83.6 navy
circle 198.0 83.6 2 thin fill=white
text 203.0 81 "v_{o}" left size=7.2
circle 287.0 69.6 14.5 thin fill=cream
line 272.0 69.6 282.0 69.6 navy
line 282.0 61.6 282.0 77.6 thick
line 282.0 73.6 294.0 80.6 navy
arrow 282.0 65.6 294.0 58.6 navy
line 288.0 131.6 300.0 131.6 thick
text 294.0 136 "+V_{CC}" center bold size=7.2
pline 246.0 69.6 272.0 69.6 navy
pline 294.0 131.6 294.0 129.6 297.6 127.4 290.4 123.1 297.6 118.8 290.4 114.4 297.6 110.1 290.4 105.8 294.0 103.6 294.0 101.6 navy
text 306.0 114 "R_{C}" left size=7.2
pline 294.0 101.6 294.0 80.6 navy
pline 246.0 101.6 246.0 98.6 249.6 96.4 242.4 92.1 249.6 87.8 242.4 83.4 249.6 79.1 242.4 74.8 246.0 72.6 246.0 69.6 navy
text 234.0 83 "R_{f}" right size=7.2
pline 246.0 101.6 294.0 101.6 navy
dot 246.0 69.6
dot 294.0 101.6
pline 294.0 58.6 294.0 31.6 navy
line 287.0 25.6 301.0 25.6 navy
line 289.5 22.6 298.5 22.6 navy
line 292.0 19.6 296.0 19.6 navy
line 294.0 31.6 294.0 25.6 navy
text 280.0 7 "voltage shunt" center bold size=7
pline 220.0 69.6 225.0 69.6 226.3 73.2 229.0 66 231.7 73.2 234.3 66 237.0 73.2 239.7 66 241.0 69.6 246.0 69.6 navy
text 233.0 57 "R_{s}" center size=7.2
circle 218.0 69.6 2 thin fill=white
text 213.0 67 "v_{s}" right size=7.2
pline 294.0 101.6 308.0 101.6 navy
circle 310.0 101.6 2 thin fill=white
text 315.0 99 "v_{o}" left size=7.2
circle 391.0 67.6 14.5 thin fill=cream
line 376.0 67.6 386.0 67.6 navy
line 386.0 59.6 386.0 75.6 thick
line 386.0 71.6 398.0 78.6 navy
arrow 386.0 63.6 398.0 56.6 navy
circle 447.0 97.6 14.5 thin fill=cream
line 432.0 97.6 442.0 97.6 navy
line 442.0 89.6 442.0 105.6 thick
line 442.0 101.6 454.0 108.6 navy
arrow 442.0 93.6 454.0 86.6 navy
line 448.0 131.6 460.0 131.6 thick
text 454.0 136 "+V_{CC}" center bold size=7.2
pline 358.0 67.6 376.0 67.6 navy
dot 358.0 67.6
pline 398.0 56.6 398.0 31.6 navy
line 391.0 25.6 405.0 25.6 navy
line 393.5 22.6 402.5 22.6 navy
line 396.0 19.6 400.0 19.6 navy
line 398.0 31.6 398.0 25.6 navy
pline 398.0 131.6 398.0 127.6 401.6 125.4 394.4 121.1 401.6 116.8 394.4 112.4 401.6 108.1 394.4 103.8 398.0 101.6 398.0 97.6 navy
text 386.0 112 "R_{C}" right size=7.2
pline 398.0 97.6 398.0 78.6 navy
pline 398.0 97.6 432.0 97.6 navy
dot 398.0 97.6
pline 454.0 131.6 454.0 108.6 navy
pline 398.0 131.6 454.0 131.6 navy
dot 454.0 131.6
pline 454.0 86.6 454.0 72.1 457.6 69.9 450.4 65.6 457.6 61.3 450.4 56.9 457.6 52.6 450.4 48.3 454.0 46.1 454.0 31.6 navy
text 465.0 56.5 "R_{E}" left size=7.2
line 447.0 25.6 461.0 25.6 navy
line 449.5 22.6 458.5 22.6 navy
line 452.0 19.6 456.0 19.6 navy
line 454.0 31.6 454.0 25.6 navy
circle 348.0 67.6 2 thin fill=white
text 343.0 65 "I_{s}" right size=7.2
pline 350.0 67.6 358.0 67.6 navy
dot 454.0 86.6
pline 454.0 86.6 442.0 86.6 442.0 40.6 navy
pline 442.0 40.6 432.0 40.6 430.5 37 427.5 44.2 424.5 37 421.5 44.2 418.5 37 415.5 44.2 414.0 40.6 404.0 40.6 navy
text 423.0 47 "R_{f}" center size=7.2
pline 404.0 40.6 358.0 40.6 358.0 67.6 navy
text 404.0 7 "current shunt" center bold size=7
:::

- **Voltage series:** **emitter follower**. The whole output voltage is in series with the input: β = 1, so A_{f} ≈ 1, high R_{if}, low R_{of}. A **two-stage pair** with feedback to the emitter of Q_{1} is of the same type.
- **Current series:** **CE stage with unbypassed R_{E}**. V_{f} = I_{e}R_{E} is proportional to the output current. **G_{mf} ≈ −1/R_{E}, A_{Vf} ≈ −R_{C}/R_{E}**.
- **Voltage shunt:** **CE stage with R_{f} from collector to base**. I_{f} ≈ −V_{o}/R_{f}, β = −1/R_{f}. **R_{mf} ≈ −R_{f}, A_{Vf} ≈ −R_{f}/R_{s}**.
- **Current shunt:** two stages, **R_{f} from the emitter of Q_{2} to the base of Q_{1}**. β = R_{E}/(R_{E} + R_{f}). **A_{if} ≈ (R_{E} + R_{f})/R_{E}**.

**How to find the type:** 1. Set V_{o} = 0 (short the load). If the feedback is zero, it is **voltage** sampling; else set I_{o} = 0. 2. If the feedback signal comes to the **same terminal** as the source it is **shunt** mixing; if it comes to another terminal (emitter) it is **series** mixing.

:::note Example 7 (CE stage with voltage shunt feedback)
R_{f} = 100 kΩ joins the collector and the base, the source has R_{s} = 5 kΩ. The loop gain is large. Find A_{Vf}.
R_{mf} ≈ −R_{f} = −100 kΩ. A_{Vf} ≈ −R_{f}/R_{s} = −100/5 = **−20**.
:::

# 3.9 Voltage Series Feedback Pair and Design

:::fig Two-stage amplifier with voltage series feedback
type: draw
size: 460 170
circle 111.0 77.6 14.5 thin fill=cream
line 96.0 77.6 106.0 77.6 navy
line 106.0 69.6 106.0 85.6 thick
line 106.0 81.6 118.0 88.6 navy
arrow 106.0 73.6 118.0 66.6 navy
line 186.0 153.6 198.0 153.6 thick
text 192.0 158 "+V_{CC}" center bold size=7.2
circle 185.0 111.6 14.5 thin fill=cream
line 170.0 111.6 180.0 111.6 navy
line 180.0 103.6 180.0 119.6 thick
line 180.0 115.6 192.0 122.6 navy
arrow 180.0 107.6 192.0 100.6 navy
pline 60.0 153.6 60.0 128.6 63.6 126.4 56.4 122.1 63.6 117.8 56.4 113.4 63.6 109.1 56.4 104.8 60.0 102.6 60.0 77.6 navy
text 47.0 113 "R_{B1}" right size=7.2
pline 60.0 77.6 96.0 77.6 navy
dot 60.0 77.6
pline 118.0 153.6 118.0 145.6 121.6 143.4 114.4 139.1 121.6 134.8 114.4 130.4 121.6 126.1 114.4 121.8 118.0 119.6 118.0 111.6 navy
text 105.0 130 "R_{C1}" right size=7.2
pline 118.0 111.6 118.0 88.6 navy
dot 118.0 111.6
pline 60.0 153.6 118.0 153.6 navy
pline 118.0 153.6 192.0 153.6 navy
dot 192.0 153.6
dot 118.0 153.6
pline 118.0 111.6 170.0 111.6 navy
pline 192.0 153.6 192.0 151.1 195.6 148.9 188.4 144.6 195.6 140.3 188.4 135.9 195.6 131.6 188.4 127.3 192.0 125.1 192.0 122.6 navy
text 204.0 135.5 "R_{C2}" left size=7.2
pline 192.0 100.6 192.0 102.1 195.6 99.9 188.4 95.6 195.6 91.3 188.4 86.9 195.6 82.6 188.4 78.3 192.0 76.1 192.0 77.6 navy
text 179.0 86.5 "R_{E2}" right size=7.2
pline 118.0 66.6 118.0 62.1 121.6 59.9 114.4 55.6 121.6 51.3 114.4 46.9 121.6 42.6 114.4 38.3 118.0 36.1 118.0 31.6 navy
text 106.0 46.5 "R_{1}" right size=7.2
line 111.0 25.6 125.0 25.6 navy
line 113.5 22.6 122.5 22.6 navy
line 116.0 19.6 120.0 19.6 navy
line 118.0 31.6 118.0 25.6 navy
pline 26.0 77.6 41.0 77.6 navy
pline 45.0 77.6 60.0 77.6 navy
pline 41.0 69.6 41.0 85.6 thick
pline 45.0 69.6 45.0 85.6 thick
circle 24.0 77.6 2 thin fill=white
text 19.0 75 "v_{s}" right size=7.2
line 192.0 77.6 192.0 71.6 navy
line 185.0 71.6 199.0 71.6 navy
line 187.5 68.6 196.5 68.6 navy
line 190.0 65.6 194.0 65.6 navy
dot 118.0 66.6
pline 192.0 122.6 226.0 122.6 navy
dot 226.0 122.6
dot 192.0 122.6
pline 226.0 122.6 242.0 122.6 navy
pline 246.0 122.6 262.0 122.6 navy
pline 242.0 114.6 242.0 130.6 thick
pline 246.0 114.6 246.0 130.6 thick
circle 264.0 122.6 2 thin fill=white
text 269.0 120 "v_{o}" left size=7.2
pline 226.0 122.6 226.0 47.6 navy
pline 226.0 47.6 193.0 47.6 191.0 44 187.0 51.2 183.0 44 179.0 51.2 175.0 44 171.0 51.2 169.0 47.6 136.0 47.6 navy
text 181.0 55 "R_{2}" center size=7.2
pline 136.0 47.6 136.0 66.6 118.0 66.6 navy
text 142.0 55 "v_{f}" left size=7.2
text 130.0 7 "voltage series feedback pair" center bold size=7
text 310.0 133 "design" left bold size=7.6
text 310.0 116 "1. choose A_{f} ≈ 1/β" left size=7.2
text 310.0 100 "2. β = R_{1}/(R_{1} + R_{2})" left size=7.2
text 310.0 84 "3. R_{1} small (about 100 Ω)" left size=7.2
text 310.0 68 "4. R_{2} = R_{1}(A_{f} − 1)" left size=7.2
text 310.0 52 "5. check Aβ ≫ 1" left size=7.2
:::

Two CE stages give a high open-loop gain A_{v} with the phase 0°. A part of v_{o} is brought to the emitter of Q_{1} by the divider R_{2}, R_{1}. It is in series with the input: V_{be1} = v_{s} − v_{f}.

**β = R_{1}/(R_{1} + R_{2})**, **A_{vf} = A_{v}/(1 + βA_{v}) ≈ (R_{1} + R_{2})/R_{1}**

- R_{if} = R_{i}(1 + βA_{v}): higher. R_{of} = R_{o}/(1 + βA_{v}): lower.
- **Loading:** when A_{v} is calculated, the feedback network is kept in the circuit without feedback: R_{1}∥R_{2} in the emitter of Q_{1}, and R_{1} + R_{2} parallel to the output.
- R_{1} must not be bypassed by a capacitor, otherwise the feedback is lost.

:::note Example 8 (analysis of a voltage series pair)
A two-stage amplifier has A_{v} = 1000 and R_{o} = 5 kΩ. R_{1} = 100 Ω, R_{2} = 4.7 kΩ. Find β, A_{vf} and R_{of}.
β = 100/4800 = **0.0208**. 1 + A_{v}β = 21.8. A_{vf} = 1000/21.8 = **45.8** (1/β = 48). R_{of} = 5000/21.8 = **229 Ω**.
:::
:::note Example 9 (design of the feedback network)
An amplifier with A_{v} = 2000 must have the gain A_{vf} = 50 with feedback. R_{1} = 100 Ω. Find β and R_{2}.
1 + βA_{v} = 2000/50 = 40, so β = 39/2000 = **0.0195**. R_{1} + R_{2} = 100/0.0195 = 5128 Ω, R_{2} = **5.03 kΩ**. Check: βA_{v} = 39, much larger than 1.
:::

**Comparison of the multistage circuits**

| Circuit | Voltage gain | Current gain | Special |
|---|---|---|---|
| **CE–CE** | Very high | High | Smaller bandwidth |
| **CE–CC** | High | High | Low output resistance |
| **Cascode** | High | High | Large bandwidth |
| **Darlington** | ≈ 1 | Very high | Very high input resistance |

# 3.10 Practice (with answers)

:::panel
1. With which stage does the analysis of a cascade start? (**With the last stage**)
2. Why is the gain of a CE–CE cascade positive? (**The signal is inverted twice**)
3. Which two stages make a cascode? (**CE stage and CB stage**)
4. Why does a cascode have a large bandwidth? (**The CE stage has the gain −1, so the Miller capacitance is small**)
5. How large is V_{BE} of a silicon Darlington pair? (**1.4 V**)
6. Write the current gain of a Darlington pair without h_{oe}. (**β_{1}β_{2}**)
7. What are the ideal R_{i} and R_{o} of a voltage amplifier? (**Infinite and zero**)
8. Write the gain with negative feedback. (**A/(1 + Aβ)**)
9. What is A_{f} for a very large loop gain? (**1/β**)
10. By which factor does negative feedback widen the bandwidth? (**1 + Aβ**)
11. How large is the distortion with feedback? (**D/(1 + Aβ)**)
12. Which connection has a high input and a low output resistance? (**Voltage series**)
13. What does current sampling do to the output resistance? (**It raises it**)
14. Which feedback does an unbypassed emitter resistor give? (**Current series**)
:::

# 3.11 Quick Revision

:::panel
**Cascade:** A_{V} = A_{V1}A_{V2}; the first stage is loaded with Z_{i2}; start with the last stage.
**Cascode:** CE + CB; A_{V1} ≈ −1; A_{V} ≈ −h_{fe}R_{C}/h_{ie}; large bandwidth.
**Darlington:** A_{I} = (1 + h_{fe})²/[1 + h_{oe}(1 + h_{fe})R_{E}]; β_{D} = β_{1}β_{2}.
**Amplifier classes:** voltage, current, transconductance, transresistance.
**Feedback:** A_{f} = A/(1 + Aβ) ≈ 1/β; D = 1 + Aβ.
**Negative feedback:** gain, distortion, noise ÷ (1 + Aβ); bandwidth × (1 + Aβ).
**Resistances:** series mixing R_{i} × D, shunt R_{i} ÷ D; voltage sampling R_{o} ÷ D, current sampling R_{o} × D.
**Circuits:** emitter follower = voltage series; R_{E} = current series; R_{f} collector–base = voltage shunt; emitter Q_{2} to base Q_{1} = current shunt.
**Voltage series pair:** A_{vf} ≈ (R_{1} + R_{2})/R_{1}; design: βA_{v} = A_{v}/A_{vf} − 1.
:::

# 3.12 Important Exam Questions

:::panel
1. Derive the voltage gain, input and output resistance of a CE–CE and a CE–CC cascade amplifier.
2. Explain the cascode amplifier with circuit. Derive its gain with bypassed and unbypassed R_{E}. Why is its bandwidth large?
3. Explain the Darlington connection. Derive its current gain and input resistance with the h-parameter model.
4. Classify amplifiers by their input and output quantities. Draw the four equivalent circuits.
5. Explain the feedback concept with a block diagram. Derive the gain with feedback.
6. Explain the general characteristics of negative feedback amplifiers: gain stability, bandwidth, distortion and noise.
7. Draw the four feedback connections. Derive the input and output resistance with feedback.
8. Explain one practical circuit for each type of feedback. How is the type of feedback found?
9. Explain the two-stage voltage series feedback amplifier. Write the steps of its design.
:::
