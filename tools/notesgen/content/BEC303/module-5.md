---
code: BEC303
subject: Electronic Principles and Circuits
scheme: VTU 2022 Scheme
module: 5
title: Power Amplifiers and Thyristors
syllabus: Power amplifiers: amplifier terms, two load lines, class A operation, class B operation, class B push-pull emitter follower, class C operation. Thyristors: the four-layer diode, SCR, SCR phase control, bidirectional thyristors, IGBTs, other thyristors.
---

# 5.1 Power Amplifiers: Terms and Classes

A **power amplifier** gives a **large signal power** to a load such as a loudspeaker. Transistors for 0.5 W and more are **power transistors**; they need a heat sink.

| Class | Conduction angle | Q point | Largest efficiency | Distortion |
|---|---|---|---|---|
| **A** | 360° | Middle of the load line | 25 % (transformer 50 %) | Small |
| **B** | 180° | At cutoff | 78.5 % | Crossover distortion |
| **AB** | A little over 180° | Just above cutoff | Below 78.5 % | Small |
| **C** | Below 180° | Below cutoff | Near 100 % | Large; needs a tuned circuit |

:::fig Collector current in the four classes of operation
type: draw
size: 460 103
arrow 10.0 43.6 110.0 43.6 navy
arrow 10.0 43.6 10.0 95.6 navy
text 14.0 91 "i_{C}" left size=6.8
text 110.0 33 "t" right size=6.8
pline 10.0 63.6 10.9 65.7 11.8 67.7 12.7 69.6 13.6 71.5 14.5 73.2 15.4 74.8 16.3 76.1 17.2 77.3 18.1 78.2 19.0 79 19.9 79.4 20.8 79.6 21.7 79.5 22.6 79.2 23.5 78.6 24.4 77.8 25.3 76.7 26.2 75.4 27.1 73.9 28.0 72.3 28.9 70.5 29.8 68.5 30.7 66.6 31.6 64.5 32.5 62.5 33.4 60.4 34.3 58.4 35.2 56.5 36.1 54.8 37.0 53.1 37.9 51.7 38.8 50.4 39.7 49.3 40.6 48.5 41.5 48 42.4 47.7 43.3 47.6 44.2 47.8 45.1 48.3 46.0 49 46.9 50 47.8 51.2 48.7 52.6 49.6 54.2 50.5 55.9 51.4 57.8 52.3 59.8 53.2 61.8 54.1 63.8 55.0 65.9 55.9 67.9 56.8 69.8 57.7 71.7 58.6 73.4 59.5 74.9 60.4 76.3 61.3 77.4 62.2 78.3 63.1 79 64.0 79.4 64.9 79.6 65.8 79.5 66.7 79.1 67.6 78.5 68.5 77.6 69.4 76.5 70.3 75.2 71.2 73.7 72.1 72.1 73.0 70.2 73.9 68.3 74.8 66.3 75.7 64.3 76.6 62.2 77.5 60.2 78.4 58.2 79.3 56.3 80.2 54.6 81.1 53 82.0 51.5 82.9 50.3 83.8 49.2 84.7 48.5 85.6 47.9 86.5 47.6 87.4 47.6 88.3 47.9 89.2 48.4 90.1 49.1 91.0 50.1 91.9 51.4 92.8 52.8 93.7 54.4 94.6 56.1 95.5 58 96.4 60 97.3 62 98.2 64.1 99.1 66.1 100.0 68.1 100.9 70 101.8 71.9 red
line 10.0 63.6 104.0 63.6 hidden
text 58.0 17 "class A" center bold size=7
text 58.0 7 "360°" center size=6.8
arrow 124.0 43.6 224.0 43.6 navy
arrow 124.0 43.6 124.0 95.6 navy
text 128.0 91 "i_{C}" left size=6.8
text 224.0 33 "t" right size=6.8
pline 124.0 47.6 124.9 51.4 125.8 55.2 126.7 58.9 127.6 62.4 128.5 65.6 129.4 68.5 130.3 71.1 131.2 73.3 132.1 75.1 133.0 76.4 133.9 77.2 134.8 77.6 135.7 77.5 136.6 76.8 137.5 75.7 138.4 74.1 139.3 72.1 140.2 69.7 141.1 66.9 142.0 63.8 142.9 60.5 143.8 56.9 144.7 53.1 145.6 49.3 146.5 45.5 147.4 43.6 148.3 43.6 149.2 43.6 150.1 43.6 151.0 43.6 151.9 43.6 152.8 43.6 153.7 43.6 154.6 43.6 155.5 43.6 156.4 43.6 157.3 43.6 158.2 43.6 159.1 43.6 160.0 43.6 160.9 43.6 161.8 43.6 162.7 43.6 163.6 43.6 164.5 43.6 165.4 43.6 166.3 43.6 167.2 44.2 168.1 48 169.0 51.9 169.9 55.6 170.8 59.3 171.7 62.7 172.6 65.9 173.5 68.8 174.4 71.4 175.3 73.5 176.2 75.2 177.1 76.5 178.0 77.3 178.9 77.6 179.8 77.4 180.7 76.7 181.6 75.6 182.5 73.9 183.4 71.9 184.3 69.4 185.2 66.6 186.1 63.5 187.0 60.1 187.9 56.5 188.8 52.7 189.7 48.9 190.6 45 191.5 43.6 192.4 43.6 193.3 43.6 194.2 43.6 195.1 43.6 196.0 43.6 196.9 43.6 197.8 43.6 198.7 43.6 199.6 43.6 200.5 43.6 201.4 43.6 202.3 43.6 203.2 43.6 204.1 43.6 205.0 43.6 205.9 43.6 206.8 43.6 207.7 43.6 208.6 43.6 209.5 43.6 210.4 43.6 211.3 44.6 212.2 48.5 213.1 52.3 214.0 56.1 214.9 59.7 215.8 63.1 red
text 172.0 17 "class AB" center bold size=7
text 172.0 7 "a little over 180°" center size=6.8
arrow 238.0 43.6 338.0 43.6 navy
arrow 238.0 43.6 238.0 95.6 navy
text 242.0 91 "i_{C}" left size=6.8
text 338.0 33 "t" right size=6.8
pline 238.0 43.6 238.9 47.4 239.8 51.2 240.7 54.9 241.6 58.4 242.5 61.6 243.4 64.5 244.3 67.1 245.2 69.3 246.1 71.1 247.0 72.4 247.9 73.2 248.8 73.6 249.7 73.5 250.6 72.8 251.5 71.7 252.4 70.1 253.3 68.1 254.2 65.7 255.1 62.9 256.0 59.8 256.9 56.5 257.8 52.9 258.7 49.1 259.6 45.3 260.5 43.6 261.4 43.6 262.3 43.6 263.2 43.6 264.1 43.6 265.0 43.6 265.9 43.6 266.8 43.6 267.7 43.6 268.6 43.6 269.5 43.6 270.4 43.6 271.3 43.6 272.2 43.6 273.1 43.6 274.0 43.6 274.9 43.6 275.8 43.6 276.7 43.6 277.6 43.6 278.5 43.6 279.4 43.6 280.3 43.6 281.2 43.6 282.1 44 283.0 47.9 283.9 51.6 284.8 55.3 285.7 58.7 286.6 61.9 287.5 64.8 288.4 67.4 289.3 69.5 290.2 71.2 291.1 72.5 292.0 73.3 292.9 73.6 293.8 73.4 294.7 72.7 295.6 71.6 296.5 69.9 297.4 67.9 298.3 65.4 299.2 62.6 300.1 59.5 301.0 56.1 301.9 52.5 302.8 48.7 303.7 44.9 304.6 43.6 305.5 43.6 306.4 43.6 307.3 43.6 308.2 43.6 309.1 43.6 310.0 43.6 310.9 43.6 311.8 43.6 312.7 43.6 313.6 43.6 314.5 43.6 315.4 43.6 316.3 43.6 317.2 43.6 318.1 43.6 319.0 43.6 319.9 43.6 320.8 43.6 321.7 43.6 322.6 43.6 323.5 43.6 324.4 43.6 325.3 43.6 326.2 44.5 327.1 48.3 328.0 52.1 328.9 55.7 329.8 59.1 red
text 286.0 17 "class B" center bold size=7
text 286.0 7 "180°" center size=6.8
arrow 352.0 43.6 452.0 43.6 navy
arrow 352.0 43.6 352.0 95.6 navy
text 356.0 91 "i_{C}" left size=6.8
text 452.0 33 "t" right size=6.8
pline 352.0 43.6 352.9 43.6 353.8 43.6 354.7 43.6 355.6 46.4 356.5 49.6 357.4 52.5 358.3 55.1 359.2 57.3 360.1 59.1 361.0 60.4 361.9 61.2 362.8 61.6 363.7 61.5 364.6 60.8 365.5 59.7 366.4 58.1 367.3 56.1 368.2 53.7 369.1 50.9 370.0 47.8 370.9 44.5 371.8 43.6 372.7 43.6 373.6 43.6 374.5 43.6 375.4 43.6 376.3 43.6 377.2 43.6 378.1 43.6 379.0 43.6 379.9 43.6 380.8 43.6 381.7 43.6 382.6 43.6 383.5 43.6 384.4 43.6 385.3 43.6 386.2 43.6 387.1 43.6 388.0 43.6 388.9 43.6 389.8 43.6 390.7 43.6 391.6 43.6 392.5 43.6 393.4 43.6 394.3 43.6 395.2 43.6 396.1 43.6 397.0 43.6 397.9 43.6 398.8 43.6 399.7 46.7 400.6 49.9 401.5 52.8 402.4 55.4 403.3 57.5 404.2 59.2 405.1 60.5 406.0 61.3 406.9 61.6 407.8 61.4 408.7 60.7 409.6 59.6 410.5 57.9 411.4 55.9 412.3 53.4 413.2 50.6 414.1 47.5 415.0 44.1 415.9 43.6 416.8 43.6 417.7 43.6 418.6 43.6 419.5 43.6 420.4 43.6 421.3 43.6 422.2 43.6 423.1 43.6 424.0 43.6 424.9 43.6 425.8 43.6 426.7 43.6 427.6 43.6 428.5 43.6 429.4 43.6 430.3 43.6 431.2 43.6 432.1 43.6 433.0 43.6 433.9 43.6 434.8 43.6 435.7 43.6 436.6 43.6 437.5 43.6 438.4 43.6 439.3 43.6 440.2 43.6 441.1 43.6 442.0 43.6 442.9 43.7 443.8 47.1 red
text 400.0 17 "class C" center bold size=7
text 400.0 7 "below 180°" center size=6.8
:::

**Types of coupling:** capacitor, transformer, direct coupling (also for dc).

**Ranges of frequency:** audio amplifier (20 Hz to 20 kHz), radio-frequency (RF) amplifier (above 20 kHz), narrowband (tuned) and wideband amplifier.

**Signal levels:** a **preamplifier** works with small signals; a **power amplifier** uses the whole load line.

# 5.2 Two Load Lines

Every amplifier has **two load lines**, because dc and ac currents flow through different resistances. Capacitors are open for dc and shorts for ac.

:::fig CE amplifier with its dc and ac load lines
type: draw
size: 460 158
circle 97.0 77.6 14.5 thin fill=cream
line 82.0 77.6 92.0 77.6 navy
line 92.0 69.6 92.0 85.6 thick
line 92.0 81.6 104.0 88.6 navy
arrow 92.0 73.6 104.0 66.6 navy
line 98.0 141.6 110.0 141.6 thick
text 104.0 146 "+V_{CC}" center bold size=7.2
pline 50.0 141.6 50.0 122.6 53.6 120.4 46.4 116.1 53.6 111.8 46.4 107.4 53.6 103.1 46.4 98.8 50.0 96.6 50.0 77.6 navy
text 38.0 107 "R_{1}" right size=7.2
pline 50.0 77.6 50.0 69.6 53.6 67.4 46.4 63.1 53.6 58.8 46.4 54.4 53.6 50.1 46.4 45.8 50.0 43.6 50.0 35.6 navy
text 38.0 54 "R_{2}" right size=7.2
pline 50.0 77.6 82.0 77.6 navy
dot 50.0 77.6
pline 104.0 88.6 104.0 111.6 navy
pline 104.0 141.6 104.0 139.6 107.6 137.4 100.4 133.1 107.6 128.8 100.4 124.4 107.6 120.1 100.4 115.8 104.0 113.6 104.0 111.6 navy
text 116.0 124 "R_{C}" left size=7.2
pline 50.0 141.6 104.0 141.6 navy
pline 104.0 66.6 104.0 64.1 107.6 61.9 100.4 57.6 107.6 53.3 100.4 48.9 107.6 44.6 100.4 40.3 104.0 38.1 104.0 35.6 navy
text 91.0 48.5 "R_{E}" right size=7.2
line 43.0 29.6 57.0 29.6 navy
line 45.5 26.6 54.5 26.6 navy
line 48.0 23.6 52.0 23.6 navy
line 50.0 35.6 50.0 29.6 navy
line 97.0 29.6 111.0 29.6 navy
line 99.5 26.6 108.5 26.6 navy
line 102.0 23.6 106.0 23.6 navy
line 104.0 35.6 104.0 29.6 navy
pline 12.0 77.6 29.0 77.6 navy
pline 33.0 77.6 50.0 77.6 navy
pline 29.0 69.6 29.0 85.6 thick
pline 33.0 69.6 33.0 85.6 thick
circle 10.0 77.6 2 thin fill=white
text 5.0 75 "v_{in}" right size=7.2
dot 104.0 111.6
dot 104.0 66.6
dot 154.0 111.6
pline 104.0 111.6 127.0 111.6 navy
pline 131.0 111.6 154.0 111.6 navy
pline 127.0 103.6 127.0 119.6 thick
pline 131.0 103.6 131.0 119.6 thick
pline 154.0 111.6 154.0 94.6 157.6 92.9 150.4 89.6 157.6 86.3 150.4 82.9 157.6 79.6 150.4 76.3 154.0 74.6 154.0 57.6 navy
text 166.0 82 "R_{L}" left size=7.2
line 154.0 57.6 154.0 51.6 navy
line 147.0 51.6 161.0 51.6 navy
line 149.5 48.6 158.5 48.6 navy
line 152.0 45.6 156.0 45.6 navy
pline 104.0 66.6 128.0 66.6 navy
pline 128.0 66.6 128.0 53.1 navy
pline 128.0 49.1 128.0 35.6 navy
pline 120.0 53.1 136.0 53.1 thick
pline 120.0 49.1 136.0 49.1 thick
line 128.0 35.6 128.0 29.6 navy
line 121.0 29.6 135.0 29.6 navy
line 123.5 26.6 132.5 26.6 navy
line 126.0 23.6 130.0 23.6 navy
text 90.0 7 "CE amplifier" center bold size=7
arrow 274.0 37.6 454.0 37.6 navy
arrow 274.0 37.6 274.0 145.6 navy
text 454.0 26 "V_{CE}" right size=7
text 278.0 141 "I_{C}" left size=7
line 274.0 99.6 434.0 37.6 blue
line 304.0 137.6 390.0 37.6 red
dot 368.0 63.2
text 373.0 67.6 "Q" left bold size=7.6
line 274.0 63.2 368.0 63.2 hidden
line 368.0 37.6 368.0 63.2 hidden
text 270.0 60.6 "I_{CQ}" right size=7
text 368.0 26 "V_{CEQ}" center size=7
text 310.0 137 "ac load line" left size=7
text 392.0 59 "dc load line" left size=7
text 270.0 97 "I_{C(sat)}" right size=7
text 390.0 26 "v_{ce(cut)}" center size=6.6
text 424.0 26 "V_{CC}" center size=6.6
text 364.0 7 "load lines" center bold size=7
:::

**DC load line:** **I_{C(sat)} = V_{CC}/(R_{C} + R_{E})** and **V_{CE(cut)} = V_{CC}**

**AC load line** with **r_{c} = R_{C}∥R_{L}**: **i_{c(sat)} = I_{CQ} + V_{CEQ}/r_{c}** and **v_{ce(cut)} = V_{CEQ} + I_{CQ}r_{c}**

- Both lines meet at the **Q point**. The ac load line is steeper, because r_{c} is smaller than R_{C} + R_{E}.
- The signal moves along the **ac load line**.
- **Clipping:** when the signal is too large, the peaks are cut at cutoff or saturation.

**Maximum peak-to-peak output (MPP):** the smaller of **2I_{CQ}r_{c}** and **2V_{CEQ}**. The Q point is best when both are equal: I_{CQ}r_{c} = V_{CEQ}.

:::note Example 1 (two load lines)
V_{CC} = 12 V, R_{C} = 470 Ω, R_{E} = 150 Ω, R_{L} = 1 kΩ, I_{CQ} = 10 mA. Find the ends of both lines and MPP.
DC: I_{C(sat)} = 12/620 = **19.4 mA**, V_{CE(cut)} = 12 V. V_{CEQ} = 12 − 0.01 × 620 = 5.8 V.
AC: r_{c} = 470∥1000 = 320 Ω. i_{c(sat)} = 10 + 5.8/0.32 = **28.1 mA**. v_{ce(cut)} = 5.8 + 3.2 = **9 V**.
MPP = smaller of 6.4 V and 11.6 V = **6.4 V**.
:::

# 5.3 Class A Operation

The Q point lies near the middle of the load line and the transistor conducts all the time.

| Quantity | Equation |
|---|---|
| **Power gain** | A_{p} = p_{out}/p_{in} |
| **Output power** | p_{out} = v_{out(rms)}^{2}/R_{L} = v_{out(pp)}^{2}/(8R_{L}) |
| **Largest output power** | p_{out(max)} = MPP^{2}/(8R_{L}) |
| **Transistor power** (no signal) | P_{DQ} = V_{CEQ}I_{CQ} |
| **Power from the supply** | P_{dc} = V_{CC}I_{dc} |
| **Efficiency** | η = p_{out}/P_{dc} × 100 % |

- The transistor becomes **hottest without signal**; with a signal a part of the power goes to the load.
- I_{dc} is the current of the collector and of the voltage divider together.
- **Emitter follower as class A power stage:** low output impedance for a loudspeaker.
- **Largest efficiency 25 %** with the load in the collector circuit; with a **transformer** 50 %.
- Class A is simple and has little distortion, but it wastes most of the power.

:::note Example 2 (class A)
An amplifier has V_{CC} = 12 V, V_{CEQ} = 5.8 V, I_{CQ} = 10 mA, R_{L} = 1 kΩ and MPP = 6.4 V. The divider takes 1 mA. Find p_{out(max)}, P_{DQ}, P_{dc} and η.
p_{out(max)} = 6.4^{2}/(8 × 1000) = **5.1 mW**. P_{DQ} = 5.8 V × 10 mA = **58 mW**. P_{dc} = 12 V × 11 mA = **132 mW**. η = 5.1/132 = **3.9 %**.
:::

# 5.4 Class B Operation

In class B the transistor conducts for only **half a cycle**. The Q point is at **cutoff**, so there is no current without a signal. Two transistors work in **push-pull**: one for the positive and one for the negative half cycle.

- **Push-pull with transformer:** an input transformer gives two voltages of opposite phase to two npn transistors; an output transformer joins the halves. It is bulky and costly, so today **complementary transistors** (npn and pnp with equal data) are used.
- **Advantages:** no current without a signal, high efficiency (up to 78.5 %), more output power from the same transistors.
- **Disadvantage: crossover distortion** near zero, because each transistor needs about 0.7 V before it conducts.

# 5.5 Class B Push-Pull Emitter Follower

:::fig Class B push-pull emitter follower
type: draw
size: 460 160
circle 117.0 111.6 14.5 thin fill=cream
line 102.0 111.6 112.0 111.6 navy
line 112.0 103.6 112.0 119.6 thick
line 112.0 115.6 124.0 122.6 navy
arrow 112.0 107.6 124.0 100.6 navy
circle 117.0 63.6 14.5 thin fill=cream
line 102.0 63.6 112.0 63.6 navy
line 112.0 55.6 112.0 71.6 thick
arrow 124.0 74.6 113.2 68.2 navy
line 112.0 59.6 124.0 52.6 navy
pline 124.0 122.6 124.0 143.6 navy
pline 60.0 143.6 124.0 143.6 navy
line 118.0 143.6 130.0 143.6 thick
text 124.0 148 "+V_{CC}" center bold size=7.2
pline 124.0 100.6 124.0 74.6 navy
pline 124.0 52.6 124.0 33.6 navy
line 124.0 33.6 124.0 27.6 navy
line 117.0 27.6 131.0 27.6 navy
line 119.5 24.6 128.5 24.6 navy
line 122.0 21.6 126.0 21.6 navy
dot 124.0 87.6
pline 124.0 87.6 140.0 87.6 navy
pline 144.0 87.6 160.0 87.6 navy
pline 140.0 79.6 140.0 95.6 thick
pline 144.0 79.6 144.0 95.6 thick
text 142.0 98 "C" center size=7.2
pline 160.0 87.6 160.0 73.6 163.6 71.9 156.4 68.6 163.6 65.3 156.4 61.9 163.6 58.6 156.4 55.3 160.0 53.6 160.0 39.6 navy
text 172.0 61 "R_{L}" left size=7.2
line 160.0 39.6 160.0 33.6 navy
line 153.0 33.6 167.0 33.6 navy
line 155.5 30.6 164.5 30.6 navy
line 158.0 27.6 162.0 27.6 navy
text 166.0 91 "v_{out}" left size=7
dot 160.0 87.6
pline 60.0 143.6 60.0 136.6 63.6 135.1 56.4 132.1 63.6 129.1 56.4 126.1 63.6 123.1 56.4 120.1 60.0 118.6 60.0 111.6 navy
text 49.0 125 "R_{1}" right size=7.2
pline 60.0 111.6 102.0 111.6 navy
pline 60.0 63.6 102.0 63.6 navy
pline 60.0 63.6 60.0 56.6 63.6 55.1 56.4 52.1 63.6 49.1 56.4 46.1 63.6 43.1 56.4 40.1 60.0 38.6 60.0 31.6 navy
text 49.0 45 "R_{4}" right size=7.2
line 60.0 31.6 60.0 25.6 navy
line 53.0 25.6 67.0 25.6 navy
line 55.5 22.6 64.5 22.6 navy
line 58.0 19.6 62.0 19.6 navy
dot 60.0 111.6
dot 60.0 63.6
text 140.0 112 "Q_{1}" left size=7
text 140.0 58 "Q_{2}" left size=7
pline 60.0 111.6 60.0 106.6 63.6 105.4 56.4 103.1 63.6 100.8 56.4 98.4 63.6 96.1 56.4 93.8 60.0 92.6 60.0 87.6 navy
text 72.0 97 "R_{2}" left size=7.2
pline 60.0 87.6 60.0 82.6 63.6 81.4 56.4 79.1 63.6 76.8 56.4 74.4 63.6 72.1 56.4 69.8 60.0 68.6 60.0 63.6 navy
text 72.0 73 "R_{3}" left size=7.2
pline 30.0 111.6 43.0 111.6 navy
pline 47.0 111.6 60.0 111.6 navy
pline 43.0 103.6 43.0 119.6 thick
pline 47.0 103.6 47.0 119.6 thick
pline 30.0 63.6 43.0 63.6 navy
pline 47.0 63.6 60.0 63.6 navy
pline 43.0 55.6 43.0 71.6 thick
pline 47.0 55.6 47.0 71.6 thick
pline 30.0 111.6 30.0 63.6 navy
dot 30.0 87.6
pline 30.0 87.6 22.0 87.6 navy
circle 20.0 87.6 2 thin fill=white
text 15.0 85 "v_{in}" right size=7.2
text 96.0 7 "voltage divider bias" center bold size=7
circle 351.0 111.6 14.5 thin fill=cream
line 336.0 111.6 346.0 111.6 navy
line 346.0 103.6 346.0 119.6 thick
line 346.0 115.6 358.0 122.6 navy
arrow 346.0 107.6 358.0 100.6 navy
circle 351.0 63.6 14.5 thin fill=cream
line 336.0 63.6 346.0 63.6 navy
line 346.0 55.6 346.0 71.6 thick
arrow 358.0 74.6 347.2 68.2 navy
line 346.0 59.6 358.0 52.6 navy
pline 358.0 122.6 358.0 143.6 navy
pline 294.0 143.6 358.0 143.6 navy
line 352.0 143.6 364.0 143.6 thick
text 358.0 148 "+V_{CC}" center bold size=7.2
pline 358.0 100.6 358.0 74.6 navy
pline 358.0 52.6 358.0 33.6 navy
line 358.0 33.6 358.0 27.6 navy
line 351.0 27.6 365.0 27.6 navy
line 353.5 24.6 362.5 24.6 navy
line 356.0 21.6 360.0 21.6 navy
dot 358.0 87.6
pline 358.0 87.6 374.0 87.6 navy
pline 378.0 87.6 394.0 87.6 navy
pline 374.0 79.6 374.0 95.6 thick
pline 378.0 79.6 378.0 95.6 thick
text 376.0 98 "C" center size=7.2
pline 394.0 87.6 394.0 73.6 397.6 71.9 390.4 68.6 397.6 65.3 390.4 61.9 397.6 58.6 390.4 55.3 394.0 53.6 394.0 39.6 navy
text 406.0 61 "R_{L}" left size=7.2
line 394.0 39.6 394.0 33.6 navy
line 387.0 33.6 401.0 33.6 navy
line 389.5 30.6 398.5 30.6 navy
line 392.0 27.6 396.0 27.6 navy
text 400.0 91 "v_{out}" left size=7
dot 394.0 87.6
pline 294.0 143.6 294.0 136.6 297.6 135.1 290.4 132.1 297.6 129.1 290.4 126.1 297.6 123.1 290.4 120.1 294.0 118.6 294.0 111.6 navy
text 283.0 125 "R_{1}" right size=7.2
pline 294.0 111.6 336.0 111.6 navy
pline 294.0 63.6 336.0 63.6 navy
pline 294.0 63.6 294.0 56.6 297.6 55.1 290.4 52.1 297.6 49.1 290.4 46.1 297.6 43.1 290.4 40.1 294.0 38.6 294.0 31.6 navy
text 283.0 45 "R_{2}" right size=7.2
line 294.0 31.6 294.0 25.6 navy
line 287.0 25.6 301.0 25.6 navy
line 289.5 22.6 298.5 22.6 navy
line 292.0 19.6 296.0 19.6 navy
dot 294.0 111.6
dot 294.0 63.6
text 374.0 112 "Q_{1}" left size=7
text 374.0 58 "Q_{2}" left size=7
line 294.0 111.6 294.0 105 navy
line 294.0 94.2 294.0 87.6 navy
poly 299.4 105 288.6 105 294.0 94.2 thin fill=cream
line 288.6 94.2 299.4 94.2 navy
line 294.0 87.6 294.0 81 navy
line 294.0 70.2 294.0 63.6 navy
poly 299.4 81 288.6 81 294.0 70.2 thin fill=cream
line 288.6 70.2 299.4 70.2 navy
dot 294.0 87.6
pline 264.0 87.6 277.0 87.6 navy
pline 281.0 87.6 294.0 87.6 navy
pline 277.0 79.6 277.0 95.6 thick
pline 281.0 79.6 281.0 95.6 thick
circle 262.0 87.6 2 thin fill=white
text 257.0 85 "v_{in}" right size=7.2
text 304.0 97 "D_{1}" left size=7
text 304.0 73 "D_{2}" left size=7
text 330.0 7 "diode bias" center bold size=7
:::

**Working:** in the positive half cycle the npn transistor Q_{1} conducts and Q_{2} is off; the capacitor C is charged and the load gets the positive half. In the negative half cycle the pnp transistor Q_{2} conducts and the charged capacitor works as its supply. Each transistor sees **half of V_{CC}**. The voltage gain is about 1, but the current and power gain are high.

:::fig Crossover distortion and the load lines of class B
type: draw
size: 460 129
arrow 20.0 79.6 148.0 79.6 navy
text 148.0 69 "t" right size=7
pline 20.0 79.6 21.0 83.2 22.0 86.7 23.0 90.1 24.0 93.4 25.0 96.6 26.0 99.6 27.0 102.4 28.0 104.9 29.0 107.1 30.0 109 31.0 110.7 32.0 111.9 33.0 112.9 34.0 113.4 35.0 113.6 36.0 113.4 37.0 112.9 38.0 111.9 39.0 110.7 40.0 109 41.0 107.1 42.0 104.9 43.0 102.4 44.0 99.6 45.0 96.6 46.0 93.4 47.0 90.1 48.0 86.7 49.0 83.2 50.0 79.6 51.0 76 52.0 72.5 53.0 69.1 54.0 65.8 55.0 62.6 56.0 59.6 57.0 56.8 58.0 54.3 59.0 52.1 60.0 50.2 61.0 48.5 62.0 47.3 63.0 46.3 64.0 45.8 65.0 45.6 66.0 45.8 67.0 46.3 68.0 47.3 69.0 48.5 70.0 50.2 71.0 52.1 72.0 54.3 73.0 56.8 74.0 59.6 75.0 62.6 76.0 65.8 77.0 69.1 78.0 72.5 79.0 76 80.0 79.6 81.0 83.2 82.0 86.7 83.0 90.1 84.0 93.4 85.0 96.6 86.0 99.6 87.0 102.4 88.0 104.9 89.0 107.1 90.0 109 91.0 110.7 92.0 111.9 93.0 112.9 94.0 113.4 95.0 113.6 96.0 113.4 97.0 112.9 98.0 111.9 99.0 110.7 100.0 109 101.0 107.1 102.0 104.9 103.0 102.4 104.0 99.6 105.0 96.6 106.0 93.4 107.0 90.1 108.0 86.7 109.0 83.2 110.0 79.6 111.0 76 112.0 72.5 113.0 69.1 114.0 65.8 115.0 62.6 116.0 59.6 117.0 56.8 118.0 54.3 119.0 52.1 120.0 50.2 121.0 48.5 122.0 47.3 123.0 46.3 124.0 45.8 125.0 45.6 126.0 45.8 127.0 46.3 128.0 47.3 129.0 48.5 130.0 50.2 131.0 52.1 132.0 54.3 133.0 56.8 134.0 59.6 135.0 62.6 136.0 65.8 137.0 69.1 138.0 72.5 139.0 76 140.0 79.6 hidden
pline 20.0 79.6 21.0 79.6 22.0 79.6 23.0 81.1 24.0 84.4 25.0 87.6 26.0 90.6 27.0 93.4 28.0 95.9 29.0 98.1 30.0 100 31.0 101.7 32.0 102.9 33.0 103.9 34.0 104.4 35.0 104.6 36.0 104.4 37.0 103.9 38.0 102.9 39.0 101.7 40.0 100 41.0 98.1 42.0 95.9 43.0 93.4 44.0 90.6 45.0 87.6 46.0 84.4 47.0 81.1 48.0 79.6 49.0 79.6 50.0 79.6 51.0 79.6 52.0 79.6 53.0 78.1 54.0 74.8 55.0 71.6 56.0 68.6 57.0 65.8 58.0 63.3 59.0 61.1 60.0 59.2 61.0 57.5 62.0 56.3 63.0 55.3 64.0 54.8 65.0 54.6 66.0 54.8 67.0 55.3 68.0 56.3 69.0 57.5 70.0 59.2 71.0 61.1 72.0 63.3 73.0 65.8 74.0 68.6 75.0 71.6 76.0 74.8 77.0 78.1 78.0 79.6 79.0 79.6 80.0 79.6 81.0 79.6 82.0 79.6 83.0 81.1 84.0 84.4 85.0 87.6 86.0 90.6 87.0 93.4 88.0 95.9 89.0 98.1 90.0 100 91.0 101.7 92.0 102.9 93.0 103.9 94.0 104.4 95.0 104.6 96.0 104.4 97.0 103.9 98.0 102.9 99.0 101.7 100.0 100 101.0 98.1 102.0 95.9 103.0 93.4 104.0 90.6 105.0 87.6 106.0 84.4 107.0 81.1 108.0 79.6 109.0 79.6 110.0 79.6 111.0 79.6 112.0 79.6 113.0 78.1 114.0 74.8 115.0 71.6 116.0 68.6 117.0 65.8 118.0 63.3 119.0 61.1 120.0 59.2 121.0 57.5 122.0 56.3 123.0 55.3 124.0 54.8 125.0 54.6 126.0 54.8 127.0 55.3 128.0 56.3 129.0 57.5 130.0 59.2 131.0 61.1 132.0 63.3 133.0 65.8 134.0 68.6 135.0 71.6 136.0 74.8 137.0 78.1 138.0 79.6 139.0 79.6 140.0 79.6 red
text 80.0 17 "no bias: crossover distortion" center bold size=7
arrow 172.0 79.6 300.0 79.6 navy
text 300.0 69 "t" right size=7
pline 172.0 79.6 173.0 83.2 174.0 86.7 175.0 90.1 176.0 93.4 177.0 96.6 178.0 99.6 179.0 102.4 180.0 104.9 181.0 107.1 182.0 109 183.0 110.7 184.0 111.9 185.0 112.9 186.0 113.4 187.0 113.6 188.0 113.4 189.0 112.9 190.0 111.9 191.0 110.7 192.0 109 193.0 107.1 194.0 104.9 195.0 102.4 196.0 99.6 197.0 96.6 198.0 93.4 199.0 90.1 200.0 86.7 201.0 83.2 202.0 79.6 203.0 76 204.0 72.5 205.0 69.1 206.0 65.8 207.0 62.6 208.0 59.6 209.0 56.8 210.0 54.3 211.0 52.1 212.0 50.2 213.0 48.5 214.0 47.3 215.0 46.3 216.0 45.8 217.0 45.6 218.0 45.8 219.0 46.3 220.0 47.3 221.0 48.5 222.0 50.2 223.0 52.1 224.0 54.3 225.0 56.8 226.0 59.6 227.0 62.6 228.0 65.8 229.0 69.1 230.0 72.5 231.0 76 232.0 79.6 233.0 83.2 234.0 86.7 235.0 90.1 236.0 93.4 237.0 96.6 238.0 99.6 239.0 102.4 240.0 104.9 241.0 107.1 242.0 109 243.0 110.7 244.0 111.9 245.0 112.9 246.0 113.4 247.0 113.6 248.0 113.4 249.0 112.9 250.0 111.9 251.0 110.7 252.0 109 253.0 107.1 254.0 104.9 255.0 102.4 256.0 99.6 257.0 96.6 258.0 93.4 259.0 90.1 260.0 86.7 261.0 83.2 262.0 79.6 263.0 76 264.0 72.5 265.0 69.1 266.0 65.8 267.0 62.6 268.0 59.6 269.0 56.8 270.0 54.3 271.0 52.1 272.0 50.2 273.0 48.5 274.0 47.3 275.0 46.3 276.0 45.8 277.0 45.6 278.0 45.8 279.0 46.3 280.0 47.3 281.0 48.5 282.0 50.2 283.0 52.1 284.0 54.3 285.0 56.8 286.0 59.6 287.0 62.6 288.0 65.8 289.0 69.1 290.0 72.5 291.0 76 292.0 79.6 red
text 232.0 17 "small bias (class AB)" center bold size=7
arrow 340.0 37.6 452.0 37.6 navy
arrow 340.0 37.6 340.0 121.6 navy
text 452.0 26 "V_{CE}" right size=7
text 344.0 117 "I_{C}" left size=7
line 396.0 37.6 396.0 111.6 blue
line 340.0 99.6 396.0 37.6 red
dot 396.0 41.6
text 401.0 45 "Q" left bold size=7.4
text 400.0 101 "dc load line" left size=6.8
line 370.0 66.6 406.0 79.6 thin
dot 370.0 66.6
text 406.0 77 "ac load line" 6.8 size=6.8
text 392.0 26 "V_{CC}/2" center size=6.8
text 336.0 97 "V_{CC}/2R_{L}" right size=6.6
text 396.0 7 "load lines" center bold size=7
:::

**Crossover distortion:** without bias the output stays zero while v_{in} is below ±0.7 V. A small bias current of **1 to 5 % of i_{c(sat)}** removes it: **class AB**.

- **Voltage divider bias** is simple, but V_{BE} falls by about 2 mV per °C and the current can run away (**thermal runaway**).
- **Diode bias:** two diodes with curves that fit the transistors. They get warm with the transistors, so their voltage falls in the same way and the current stays constant (**current mirror**).

| Quantity | Equation |
|---|---|
| **DC load line** | Vertical at V_{CEQ} = V_{CC}/2 |
| **AC load line** | i_{c(sat)} = V_{CC}/(2R_{L}), v_{ce(cut)} = V_{CC}/2 |
| **MPP** | V_{CC} |
| **Largest output power** | p_{out(max)} = V_{CC}^{2}/(8R_{L}) |
| **Supply current** | I_{dc} = i_{c(sat)}/π |
| **Largest transistor power** | P_{D(max)} = MPP^{2}/(40R_{L}) for each |

**Efficiency:** η = [V_{CC}^{2}/(8R_{L})]/[V_{CC} · V_{CC}/(2πR_{L})] = **π/4 = 78.5 %**

:::note Example 3 (class B)
V_{CC} = 20 V, R_{L} = 8 Ω. Find i_{c(sat)}, p_{out(max)}, P_{dc}, η and P_{D(max)}.
i_{c(sat)} = 10/8 = **1.25 A**. p_{out(max)} = 400/64 = **6.25 W**. I_{dc} = 1.25/π = 0.398 A, P_{dc} = **7.96 W**. η = 6.25/7.96 = **78.5 %**. P_{D(max)} = 400/320 = **1.25 W** for each transistor.
:::

# 5.6 Class C Operation

In class C the collector current flows for **less than 180°**, in narrow pulses. A **resonant tank circuit** makes a sine wave from the pulses. It is a **tuned RF amplifier** for one narrow band.

:::fig Class C amplifier with resonant tank circuit
type: draw
size: 460 158
circle 99.0 71.6 14.5 thin fill=cream
line 84.0 71.6 94.0 71.6 navy
line 94.0 63.6 94.0 79.6 thick
line 94.0 75.6 106.0 82.6 navy
arrow 94.0 67.6 106.0 60.6 navy
line 100.0 141.6 112.0 141.6 thick
text 106.0 146 "+V_{CC}" center bold size=7.2
pline 48.0 71.6 48.0 64.6 51.6 62.4 44.4 58.1 51.6 53.8 44.4 49.4 51.6 45.1 44.4 40.8 48.0 38.6 48.0 31.6 navy
text 60.0 49 "R_{B}" left size=7.2
pline 48.0 71.6 84.0 71.6 navy
dot 48.0 71.6
line 41.0 25.6 55.0 25.6 navy
line 43.5 22.6 52.5 22.6 navy
line 46.0 19.6 50.0 19.6 navy
line 48.0 31.6 48.0 25.6 navy
pline 106.0 82.6 106.0 103.6 navy
pline 16.0 71.6 30.0 71.6 navy
pline 34.0 71.6 48.0 71.6 navy
pline 30.0 63.6 30.0 79.6 thick
pline 34.0 63.6 34.0 79.6 thick
circle 14.0 71.6 2 thin fill=white
text 9.0 69 "v_{in}" right size=7.2
pline 106.0 60.6 106.0 35.6 navy
line 106.0 35.6 106.0 29.6 navy
line 99.0 29.6 113.0 29.6 navy
line 101.5 26.6 110.5 26.6 navy
line 104.0 23.6 108.0 23.6 navy
pline 96.0 133.6 96.0 133.6 96.0 133.6 98.2 133.1 99.8 131.8 100.4 130.1 99.8 128.4 98.2 127.1 96.0 126.6 96.0 126.6 98.2 126.1 99.8 124.8 100.4 123.1 99.8 121.4 98.2 120.1 96.0 119.6 96.0 119.6 98.2 119.1 99.8 117.8 100.4 116.1 99.8 114.4 98.2 113.1 96.0 112.6 96.0 112.6 98.2 112.1 99.8 110.8 100.4 109.1 99.8 107.4 98.2 106.1 96.0 105.6 96.0 105.6 navy
pline 118.0 133.6 118.0 121.6 navy
pline 118.0 117.6 118.0 105.6 navy
pline 110.0 121.6 126.0 121.6 thick
pline 110.0 117.6 126.0 117.6 thick
text 131.0 117 "C" left size=7.2
pline 96.0 133.6 118.0 133.6 navy
pline 96.0 105.6 118.0 105.6 navy
pline 106.0 133.6 106.0 141.6 navy
pline 106.0 105.6 106.0 95.6 navy
text 86.0 117 "L" right size=7.2
dot 106.0 95.6
pline 106.0 95.6 127.0 95.6 navy
pline 131.0 95.6 152.0 95.6 navy
pline 127.0 87.6 127.0 103.6 thick
pline 131.0 87.6 131.0 103.6 thick
pline 152.0 95.6 152.0 79.6 155.6 77.9 148.4 74.6 155.6 71.3 148.4 67.9 155.6 64.6 148.4 61.3 152.0 59.6 152.0 43.6 navy
text 164.0 67 "R_{L}" left size=7.2
line 152.0 43.6 152.0 37.6 navy
line 145.0 37.6 159.0 37.6 navy
line 147.5 34.6 156.5 34.6 navy
line 150.0 31.6 154.0 31.6 navy
text 158.0 99 "v_{out}" left size=7
dot 152.0 95.6
text 92.0 7 "tuned class C amplifier" center bold size=7
arrow 218.0 117.6 328.0 117.6 navy
text 214.0 121 "v_{in}" right size=7
arrow 218.0 77.6 328.0 77.6 navy
text 214.0 81 "i_{C}" right size=7
arrow 218.0 37.6 328.0 37.6 navy
text 214.0 41 "v_{out}" right size=7
pline 218.0 117.6 219.0 120.1 220.0 122.4 221.0 124.6 222.0 126.6 223.0 128.2 224.0 129.4 225.0 130.2 226.0 130.6 227.0 130.5 228.0 129.9 229.0 128.9 230.0 127.4 231.0 125.6 232.0 123.6 233.0 121.3 234.0 118.8 235.0 116.4 236.0 113.9 237.0 111.6 238.0 109.6 239.0 107.8 240.0 106.3 241.0 105.3 242.0 104.7 243.0 104.6 244.0 105 245.0 105.8 246.0 107 247.0 108.6 248.0 110.6 249.0 112.8 250.0 115.1 251.0 117.6 252.0 120.1 253.0 122.4 254.0 124.6 255.0 126.6 256.0 128.2 257.0 129.4 258.0 130.2 259.0 130.6 260.0 130.5 261.0 129.9 262.0 128.9 263.0 127.4 264.0 125.6 265.0 123.6 266.0 121.3 267.0 118.8 268.0 116.4 269.0 113.9 270.0 111.6 271.0 109.6 272.0 107.8 273.0 106.3 274.0 105.3 275.0 104.7 276.0 104.6 277.0 105 278.0 105.8 279.0 107 280.0 108.6 281.0 110.6 282.0 112.8 283.0 115.1 284.0 117.6 285.0 120.1 286.0 122.4 287.0 124.6 288.0 126.6 289.0 128.2 290.0 129.4 291.0 130.2 292.0 130.6 293.0 130.5 294.0 129.9 295.0 128.9 296.0 127.4 297.0 125.6 298.0 123.6 299.0 121.3 300.0 118.8 301.0 116.4 302.0 113.9 303.0 111.6 304.0 109.6 305.0 107.8 306.0 106.3 307.0 105.3 308.0 104.7 309.0 104.6 310.0 105 311.0 105.8 312.0 107 313.0 108.6 314.0 110.6 315.0 112.8 316.0 115.1 317.0 117.6 318.0 120.1 blue
pline 218.0 77.6 219.0 77.6 220.0 77.6 221.0 77.6 222.0 77.6 223.0 83.3 224.0 89 225.0 92.7 226.0 94.3 227.0 93.8 228.0 91.1 229.0 86.4 230.0 79.7 231.0 77.6 232.0 77.6 233.0 77.6 234.0 77.6 235.0 77.6 236.0 77.6 237.0 77.6 238.0 77.6 239.0 77.6 240.0 77.6 241.0 77.6 242.0 77.6 243.0 77.6 244.0 77.6 245.0 77.6 246.0 77.6 247.0 77.6 248.0 77.6 249.0 77.6 250.0 77.6 251.0 77.6 252.0 77.6 253.0 77.6 254.0 77.6 255.0 77.6 256.0 83.3 257.0 89 258.0 92.7 259.0 94.3 260.0 93.8 261.0 91.1 262.0 86.4 263.0 79.7 264.0 77.6 265.0 77.6 266.0 77.6 267.0 77.6 268.0 77.6 269.0 77.6 270.0 77.6 271.0 77.6 272.0 77.6 273.0 77.6 274.0 77.6 275.0 77.6 276.0 77.6 277.0 77.6 278.0 77.6 279.0 77.6 280.0 77.6 281.0 77.6 282.0 77.6 283.0 77.6 284.0 77.6 285.0 77.6 286.0 77.6 287.0 77.6 288.0 77.6 289.0 83.3 290.0 89 291.0 92.7 292.0 94.3 293.0 93.8 294.0 91.1 295.0 86.4 296.0 79.7 297.0 77.6 298.0 77.6 299.0 77.6 300.0 77.6 301.0 77.6 302.0 77.6 303.0 77.6 304.0 77.6 305.0 77.6 306.0 77.6 307.0 77.6 308.0 77.6 309.0 77.6 310.0 77.6 311.0 77.6 312.0 77.6 313.0 77.6 314.0 77.6 315.0 77.6 316.0 77.6 317.0 77.6 318.0 77.6 red
pline 218.0 37.6 219.0 34.8 220.0 32 221.0 29.5 222.0 27.2 223.0 25.4 224.0 24 225.0 23 226.0 22.6 227.0 22.8 228.0 23.4 229.0 24.6 230.0 26.3 231.0 28.3 232.0 30.7 233.0 33.4 234.0 36.2 235.0 39 236.0 41.8 237.0 44.5 238.0 46.9 239.0 48.9 240.0 50.6 241.0 51.8 242.0 52.4 243.0 52.6 244.0 52.2 245.0 51.2 246.0 49.8 247.0 48 248.0 45.7 249.0 43.2 250.0 40.4 251.0 37.6 252.0 34.8 253.0 32 254.0 29.5 255.0 27.2 256.0 25.4 257.0 24 258.0 23 259.0 22.6 260.0 22.8 261.0 23.4 262.0 24.6 263.0 26.3 264.0 28.3 265.0 30.7 266.0 33.4 267.0 36.2 268.0 39 269.0 41.8 270.0 44.5 271.0 46.9 272.0 48.9 273.0 50.6 274.0 51.8 275.0 52.4 276.0 52.6 277.0 52.2 278.0 51.2 279.0 49.8 280.0 48 281.0 45.7 282.0 43.2 283.0 40.4 284.0 37.6 285.0 34.8 286.0 32 287.0 29.5 288.0 27.2 289.0 25.4 290.0 24 291.0 23 292.0 22.6 293.0 22.8 294.0 23.4 295.0 24.6 296.0 26.3 297.0 28.3 298.0 30.7 299.0 33.4 300.0 36.2 301.0 39 302.0 41.8 303.0 44.5 304.0 46.9 305.0 48.9 306.0 50.6 307.0 51.8 308.0 52.4 309.0 52.6 310.0 52.2 311.0 51.2 312.0 49.8 313.0 48 314.0 45.7 315.0 43.2 316.0 40.4 317.0 37.6 318.0 34.8 red
text 268.0 7 "waveforms" center bold size=7
arrow 362.0 37.6 456.0 37.6 navy
arrow 362.0 37.6 362.0 125.6 navy
text 456.0 26 "f" right size=7
text 366.0 121 "A_{v}" left size=7
pline 366.0 52.9 366.9 53.3 367.8 53.6 368.7 54 369.6 54.3 370.5 54.7 371.4 55.1 372.3 55.5 373.2 56 374.1 56.4 375.0 56.9 375.9 57.4 376.8 57.9 377.7 58.5 378.6 59.1 379.5 59.7 380.4 60.3 381.3 61 382.2 61.7 383.1 62.5 384.0 63.3 384.9 64.2 385.8 65.1 386.7 66.1 387.6 67.1 388.5 68.2 389.4 69.4 390.3 70.7 391.2 72 392.1 73.5 393.0 75 393.9 76.6 394.8 78.4 395.7 80.2 396.6 82.2 397.5 84.3 398.4 86.4 399.3 88.7 400.2 91 401.1 93.3 402.0 95.5 402.9 97.7 403.8 99.6 404.7 101.3 405.6 102.5 406.5 103.3 407.4 103.6 408.3 103.3 409.2 102.5 410.1 101.3 411.0 99.6 411.9 97.7 412.8 95.5 413.7 93.3 414.6 91 415.5 88.7 416.4 86.4 417.3 84.3 418.2 82.2 419.1 80.2 420.0 78.4 420.9 76.6 421.8 75 422.7 73.5 423.6 72 424.5 70.7 425.4 69.4 426.3 68.2 427.2 67.1 428.1 66.1 429.0 65.1 429.9 64.2 430.8 63.3 431.7 62.5 432.6 61.7 433.5 61 434.4 60.3 435.3 59.7 436.2 59.1 437.1 58.5 438.0 57.9 438.9 57.4 439.8 56.9 440.7 56.4 441.6 56 442.5 55.5 443.4 55.1 444.3 54.7 445.2 54.3 446.1 54 447.0 53.6 447.9 53.3 448.8 52.9 red
line 407.4 37.6 407.4 103.6 hidden
line 397.5 37.6 397.5 83.6 hidden
line 417.3 37.6 417.3 83.6 hidden
text 407.4 26 "f_{r}" center size=7
text 393.5 26 "f_{1}" center size=6.6
text 422.3 26 "f_{2}" center size=6.6
text 408.0 7 "response" center bold size=7
:::

**Working:** the input capacitor and the base-emitter diode make a negative clamper. So the base has a bias of about **−(V_{p} − 0.7 V)**, and the transistor conducts only at the positive peaks. Each pulse of current refills the tank circuit, and the tank goes on swinging between the pulses (**flywheel effect**).

- **Resonant frequency:** f_{r} = 1/(2π√(LC))
- **Bandwidth:** BW = f_{2} − f_{1} = f_{r}/Q, with **Q = r_{c}/X_{L}**
- **AC collector resistance:** r_{c} = R_{P}∥R_{L}, where R_{P} = Q_{L}X_{L} is the resistance of the coil
- **DC load line:** nearly vertical (only the wire resistance of the coil). **MPP = 2V_{CC}**
- **Largest output power:** p_{out(max)} = V_{CC}^{2}/(2r_{c})
- **Duty cycle:** D = W/T, small. **Transistor power:** P_{D} = MPP^{2}/(40r_{c})
- **Efficiency** near 100 %, because the transistor is off most of the time.
- **Frequency multiplier:** a tank tuned to 2f or 3f gives a harmonic of the input.

:::note Example 4 (class C)
L = 2 µH, C = 470 pF, Q_{L} = 100, R_{L} = 1 kΩ, V_{CC} = 15 V. Find f_{r}, BW and p_{out(max)}.
f_{r} = 1/(2π√(2 × 10^{−6} × 470 × 10^{−12})) = **5.19 MHz**. X_{L} = 65.2 Ω. R_{P} = 6.52 kΩ. r_{c} = 6.52∥1 = 867 Ω. Q = 867/65.2 = 13.3. BW = 5.19/13.3 = **390 kHz**. p_{out(max)} = 225/(2 × 867) = **130 mW**.
:::

# 5.7 Four-Layer Diode

A **thyristor** is a semiconductor switch with **four layers (PNPN)** and inner positive feedback. It is either **off** (open) or **on** (closed).

:::fig Four-layer (Shockley) diode
type: draw
size: 460 133.6
poly 14.0 92.6 48.0 92.6 48.0 107.6 14.0 107.6 thin fill=pink
text 31.0 97.5 "P" center bold size=7.4
poly 14.0 77.6 48.0 77.6 48.0 92.6 14.0 92.6 thin fill=blue
text 31.0 82.5 "N" center bold size=7.4
poly 14.0 62.6 48.0 62.6 48.0 77.6 14.0 77.6 thin fill=pink
text 31.0 67.5 "P" center bold size=7.4
poly 14.0 47.6 48.0 47.6 48.0 62.6 14.0 62.6 thin fill=blue
text 31.0 52.5 "N" center bold size=7.4
pline 31.0 107.6 31.0 123.6 navy
pline 31.0 47.6 31.0 33.6 navy
circle 31.0 125.6 2 thin fill=white
circle 31.0 31.6 2 thin fill=white
text 31.0 7 "structure" center bold size=7
poly 80.0 89.6 102.0 89.6 102.0 104.6 80.0 104.6 thin fill=pink
text 91.0 94.5 "P" center bold size=7.4
poly 80.0 74.6 102.0 74.6 102.0 89.6 80.0 89.6 thin fill=blue
text 91.0 79.5 "N" center bold size=7.4
poly 80.0 59.6 102.0 59.6 102.0 74.6 80.0 74.6 thin fill=pink
text 91.0 64.5 "P" center bold size=7.4
poly 114.0 74.6 136.0 74.6 136.0 89.6 114.0 89.6 thin fill=blue
text 125.0 79.5 "N" center bold size=7.4
poly 114.0 59.6 136.0 59.6 136.0 74.6 114.0 74.6 thin fill=pink
text 125.0 64.5 "P" center bold size=7.4
poly 114.0 44.6 136.0 44.6 136.0 59.6 114.0 59.6 thin fill=blue
text 125.0 49.5 "N" center bold size=7.4
pline 91.0 104.6 91.0 123.6 navy
circle 91.0 125.6 2 thin fill=white
pline 125.0 44.6 125.0 33.6 navy
circle 125.0 31.6 2 thin fill=white
pline 102.0 82.1 114.0 82.1 navy
pline 102.0 67.1 114.0 67.1 navy
text 108.0 7 "split layers" center bold size=7
circle 187.0 97.6 14.5 thin fill=cream
line 202.0 97.6 192.0 97.6 navy
line 192.0 89.6 192.0 105.6 thick
arrow 180.0 108.6 190.8 102.2 navy
line 192.0 93.6 180.0 86.6 navy
circle 209.0 61.6 14.5 thin fill=cream
line 194.0 61.6 204.0 61.6 navy
line 204.0 53.6 204.0 69.6 thick
line 204.0 65.6 216.0 72.6 navy
arrow 204.0 57.6 216.0 50.6 navy
pline 180.0 108.6 180.0 123.6 navy
circle 180.0 125.6 2 thin fill=white
pline 202.0 97.6 216.0 97.6 216.0 72.6 navy
pline 180.0 86.6 180.0 61.6 194.0 61.6 navy
pline 216.0 50.6 216.0 35.6 navy
circle 216.0 33.6 2 thin fill=white
text 200.0 7 "latch" center bold size=7
pline 266.0 123.6 266.0 33.6 navy
line 255.0 88.6 266.0 88.6 navy
line 255.0 88.6 266.0 72.6 navy
line 257.0 72.6 275.0 72.6 thick
circle 266.0 125.6 2 thin fill=white
circle 266.0 31.6 2 thin fill=white
text 266.0 7 "symbol" center bold size=7
arrow 318.0 31.6 446.0 31.6 navy
arrow 318.0 31.6 318.0 119.6 navy
text 446.0 20 "V" right size=7
text 323.0 115 "I" left size=7
pline 318.0 31.6 364.0 33.6 400.8 35.6 410.0 40.6 red
line 410.0 40.6 335.0 49.6 dash
text 410.0 20 "V_{B}" center size=6.8
pline 335.0 49.6 337.0 65.6 340.0 85.6 344.0 111.6 red
line 318.0 49.6 335.0 49.6 hidden
text 315.0 47 "I_{H}" right size=6.8
text 348.0 95 "conducting" left size=6.8
text 350.0 45 "" left size=6.8
text 376.0 7 "characteristic" center bold size=7
:::

**Latch:** the four layers work like a **pnp and an npn transistor**. The collector current of each is the base current of the other. When the current grows a little, the feedback drives both transistors into saturation in microseconds.

- **Closing:** the forward voltage rises above the **breakover voltage V_{B}**. Then the voltage falls to about 0.7 V.
- **Opening:** the current is made smaller than the **holding current I_{H}** (**low-current drop-out**).

The **four-layer (Shockley) diode** has only two terminals, so breakover is the only way to close it.

:::note Example 5 (four-layer diode)
A diode with V_{B} = 10 V, I_{H} = 4 mA is in series with 100 Ω at 15 V. Find the current. At which supply voltage does it open?
15 V is above V_{B}, so it closes: I = (15 − 0.7)/100 = **143 mA**. It opens at V = 0.7 + 0.004 × 100 = **1.1 V**.
:::

# 5.8 Silicon Controlled Rectifier (SCR)

The **SCR** is a four-layer diode with a **gate** at the inner P layer. It is the most used thyristor (currents from 1 A to above 2500 A).

:::fig Silicon controlled rectifier (SCR)
type: draw
size: 460 158
poly 24.0 102.6 58.0 102.6 58.0 117.6 24.0 117.6 thin fill=pink
text 41.0 107.5 "P" center bold size=7.4
poly 24.0 87.6 58.0 87.6 58.0 102.6 24.0 102.6 thin fill=blue
text 41.0 92.5 "N" center bold size=7.4
poly 24.0 72.6 58.0 72.6 58.0 87.6 24.0 87.6 thin fill=pink
text 41.0 77.5 "P" center bold size=7.4
poly 24.0 57.6 58.0 57.6 58.0 72.6 24.0 72.6 thin fill=blue
text 41.0 62.5 "N" center bold size=7.4
pline 41.0 117.6 41.0 133.6 navy
pline 41.0 57.6 41.0 43.6 navy
circle 41.0 135.6 2 thin fill=white
circle 41.0 41.6 2 thin fill=white
pline 24.0 80.1 10.0 80.1 navy
text 7.0 77.5 "G" right size=7.2
text 47.0 133 "A" left size=7.2
text 47.0 39 "K" left size=7.2
text 41.0 17 "structure" center bold size=7
circle 119.0 107.6 14.5 thin fill=cream
line 134.0 107.6 124.0 107.6 navy
line 124.0 99.6 124.0 115.6 thick
arrow 112.0 118.6 122.8 112.2 navy
line 124.0 103.6 112.0 96.6 navy
circle 141.0 71.6 14.5 thin fill=cream
line 126.0 71.6 136.0 71.6 navy
line 136.0 63.6 136.0 79.6 thick
line 136.0 75.6 148.0 82.6 navy
arrow 136.0 67.6 148.0 60.6 navy
pline 112.0 118.6 112.0 133.6 navy
circle 112.0 135.6 2 thin fill=white
pline 134.0 107.6 148.0 107.6 148.0 82.6 navy
pline 112.0 96.6 112.0 71.6 126.0 71.6 navy
pline 148.0 60.6 148.0 45.6 navy
circle 148.0 43.6 2 thin fill=white
pline 112.0 71.6 94.0 71.6 navy
dot 112.0 71.6
text 91.0 69 "G" right size=7.2
text 118.0 133 "A" left size=7.2
text 154.0 41 "K" left size=7.2
text 128.0 17 "latch" center bold size=7
poly 227.0 84.6 245.0 84.6 236.0 71.6 thin fill=cream
line 227.0 70.6 245.0 70.6 thick
line 236.0 84.6 236.0 93.6 navy
line 236.0 70.6 236.0 61.6 navy
line 232.0 70.6 224.0 63.6 navy
line 224.0 63.6 214.0 63.6 navy
line 230.0 141.6 242.0 141.6 thick
text 236.0 146 "+V_{CC}" center bold size=7.2
pline 236.0 141.6 236.0 127.6 239.6 125.9 232.4 122.6 239.6 119.3 232.4 115.9 239.6 112.6 232.4 109.3 236.0 107.6 236.0 93.6 navy
text 248.0 115 "R_{L}" left size=7.2
pline 236.0 61.6 236.0 43.6 navy
line 236.0 43.6 236.0 37.6 navy
line 229.0 37.6 243.0 37.6 navy
line 231.5 34.6 240.5 34.6 navy
line 234.0 31.6 238.0 31.6 navy
pline 180.0 63.6 188.0 63.6 189.5 67.2 192.5 60 195.5 67.2 198.5 60 201.5 67.2 204.5 60 206.0 63.6 214.0 63.6 navy
text 197.0 70 "R_{G}" center size=7.2
circle 178.0 63.6 2 thin fill=white
text 173.0 61 "v_{in}" right size=7.2
text 248.0 73 "SCR" left size=7
text 222.0 17 "circuit" center bold size=7
arrow 296.0 47.6 450.0 47.6 navy
arrow 318.0 17.6 318.0 135.6 navy
text 450.0 36 "V" right size=7
text 323.0 131 "I" left size=7
pline 318.0 47.6 370.0 49.6 411.6 51.6 422.0 56.6 red
line 422.0 56.6 335.0 65.6 dash
text 422.0 36 "I_{G} = 0" center size=6.8
pline 318.0 47.6 353.0 49.6 381.0 51.6 388.0 56.6 red
line 388.0 56.6 335.0 65.6 dash
pline 318.0 47.6 339.0 49.6 355.8 51.6 360.0 56.6 red
line 360.0 56.6 335.0 65.6 dash
pline 335.0 65.6 337.0 81.6 340.0 101.6 344.0 127.6 red
line 318.0 65.6 335.0 65.6 hidden
text 315.0 63 "I_{H}" right size=6.8
pline 318.0 47.6 304.0 45.6 301.0 43.6 300.0 19.6 red
text 386.0 36 "I_{G1}" center size=6.8
line 360.0 56.6 368.0 79.6 thin
dot 360.0 56.6
text 368.0 77 "I_{G2} > I_{G1}" 6.6 size=6.8
text 378.0 7 "characteristics" center bold size=7
:::

- **Gate triggering:** a short pulse of gate current starts the latch below V_{B}. A larger gate current gives a lower breakover voltage.
- **Trigger values:** V_{GT} (about 0.75 V) and I_{GT}. Needed input voltage: **V_{in} = V_{GT} + I_{GT}R_{G}**.
- After closing the **gate has no more control**. The gate pulse can end.
- **Reset:** the current must fall below I_{H}. Methods: open a series switch, short the anode to the cathode (forced), or make the anode negative. With ac the SCR opens by itself at every zero crossing.
- **Blocking region** (off), **conducting region** (on), **reverse blocking** and avalanche.
- **Critical rate of rise dv/dt:** a very fast rise of the anode voltage can trigger the SCR through its junction capacitance. An **RC snubber** across the SCR prevents this.
- **Uses:** controlled rectifier, motor speed control, battery charger, **crowbar** (an SCR shorts the supply when its voltage is too high, and so protects the load).

:::note Example 6 (SCR)
V_{GT} = 0.75 V, I_{GT} = 7 mA, R_{G} = 1 kΩ, I_{H} = 6 mA, R_{L} = 100 Ω. Which input closes the SCR? At which supply voltage does it open?
V_{in} = 0.75 + 7 mA × 1 kΩ = **7.75 V**. V_{CC} = 0.7 + 6 mA × 100 Ω = **1.3 V**.
:::

# 5.9 SCR Phase Control

With **phase control** the SCR closes late in every half cycle, so only a part of the wave reaches the load. It controls the average power for lamps, heaters and motors without wasting power in a resistor.

:::fig SCR phase control
type: draw
size: 460 135.6
circle 30.0 77.6 11 fill=white
pline 24.0 77.6 24.5 78.6 25.0 79.6 25.5 80.4 26.0 81.1 26.5 81.5 27.0 81.6 27.5 81.5 28.0 81.1 28.5 80.4 29.0 79.6 29.5 78.6 30.0 77.6 30.5 76.6 31.0 75.6 31.5 74.8 32.0 74.1 32.5 73.7 33.0 73.6 33.5 73.7 34.0 74.1 34.5 74.8 35.0 75.6 35.5 76.6 36.0 77.6 red
pline 30.0 88.6 30.0 121.6 180.0 121.6 navy
pline 30.0 66.6 30.0 31.6 180.0 31.6 navy
text 15.0 75 "ac" right size=7
pline 90.0 121.6 90.0 109.6 93.6 107.9 86.4 104.6 93.6 101.3 86.4 97.9 93.6 94.6 86.4 91.3 90.0 89.6 90.0 77.6 navy
text 78.0 97 "R_{1} + R_{2}" right size=7.2
pline 90.0 77.6 90.0 56.6 navy
pline 90.0 52.6 90.0 31.6 navy
pline 82.0 56.6 98.0 56.6 thick
pline 82.0 52.6 98.0 52.6 thick
text 76.0 52 "C" right size=7.2
dot 90.0 121.6
dot 90.0 77.6
dot 90.0 31.6
pline 90.0 77.6 102.0 77.6 navy
line 102.0 77.6 110.6 77.6 navy
line 121.4 77.6 130.0 77.6 navy
poly 110.6 83 110.6 72.2 121.4 77.6 thin fill=cream
line 121.4 72.2 121.4 83 navy
pline 130.0 77.6 158.0 77.6 navy
text 116.0 85 "D" center size=7
pline 180.0 121.6 180.0 118.6 183.6 117.4 176.4 115.1 183.6 112.8 176.4 110.4 183.6 108.1 176.4 105.8 180.0 104.6 180.0 101.6 navy
text 192.0 109 "R_{L}" left size=7.2
pline 180.0 107.6 180.0 107.6 navy
poly 171.0 98.6 189.0 98.6 180.0 85.6 thin fill=cream
line 171.0 84.6 189.0 84.6 thick
line 180.0 98.6 180.0 107.6 navy
line 180.0 84.6 180.0 75.6 navy
line 176.0 84.6 168.0 77.6 navy
line 168.0 77.6 158.0 77.6 navy
pline 180.0 75.6 180.0 31.6 navy
text 192.0 87 "SCR" left size=7
text 116.0 7 "RC phase control" center bold size=7
arrow 262.0 113.6 450.0 113.6 navy
text 258.0 115 "line" right size=7
arrow 262.0 73.6 450.0 73.6 navy
text 258.0 75 "v_{C}" right size=7
arrow 262.0 29.6 450.0 29.6 navy
text 258.0 31 "v_{load}" right size=7
pline 262.0 113.6 263.0 114.7 264.0 115.8 265.0 116.9 266.0 118 267.0 119.1 268.0 120.1 269.0 121.1 270.0 122 271.0 123 272.0 123.8 273.0 124.6 274.0 125.3 275.0 126 276.0 126.6 277.0 127.1 278.0 127.6 279.0 127.9 280.0 128.2 281.0 128.4 282.0 128.6 283.0 128.6 284.0 128.6 285.0 128.4 286.0 128.2 287.0 127.9 288.0 127.6 289.0 127.1 290.0 126.6 291.0 126 292.0 125.3 293.0 124.6 294.0 123.8 295.0 123 296.0 122 297.0 121.1 298.0 120.1 299.0 119.1 300.0 118 301.0 116.9 302.0 115.8 303.0 114.7 304.0 113.6 305.0 112.5 306.0 111.4 307.0 110.3 308.0 109.2 309.0 108.1 310.0 107.1 311.0 106.1 312.0 105.2 313.0 104.2 314.0 103.4 315.0 102.6 316.0 101.9 317.0 101.2 318.0 100.6 319.0 100.1 320.0 99.6 321.0 99.3 322.0 99 323.0 98.8 324.0 98.6 325.0 98.6 326.0 98.6 327.0 98.8 328.0 99 329.0 99.3 330.0 99.6 331.0 100.1 332.0 100.6 333.0 101.2 334.0 101.9 335.0 102.6 336.0 103.4 337.0 104.2 338.0 105.2 339.0 106.1 340.0 107.1 341.0 108.1 342.0 109.2 343.0 110.3 344.0 111.4 345.0 112.5 346.0 113.6 347.0 114.7 348.0 115.8 349.0 116.9 350.0 118 351.0 119.1 352.0 120.1 353.0 121.1 354.0 122 355.0 123 356.0 123.8 357.0 124.6 358.0 125.3 359.0 126 360.0 126.6 361.0 127.1 362.0 127.6 363.0 127.9 364.0 128.2 365.0 128.4 366.0 128.6 367.0 128.6 368.0 128.6 369.0 128.4 370.0 128.2 371.0 127.9 372.0 127.6 373.0 127.1 374.0 126.6 375.0 126 376.0 125.3 377.0 124.6 378.0 123.8 379.0 123 380.0 122 381.0 121.1 382.0 120.1 383.0 119.1 384.0 118 385.0 116.9 386.0 115.8 387.0 114.7 388.0 113.6 389.0 112.5 390.0 111.4 391.0 110.3 392.0 109.2 393.0 108.1 394.0 107.1 395.0 106.1 396.0 105.2 397.0 104.2 398.0 103.4 399.0 102.6 400.0 101.9 401.0 101.2 402.0 100.6 403.0 100.1 404.0 99.6 405.0 99.3 406.0 99 407.0 98.8 408.0 98.6 409.0 98.6 410.0 98.6 411.0 98.8 412.0 99 413.0 99.3 414.0 99.6 415.0 100.1 416.0 100.6 417.0 101.2 418.0 101.9 419.0 102.6 420.0 103.4 421.0 104.2 422.0 105.2 423.0 106.1 424.0 107.1 425.0 108.1 426.0 109.2 427.0 110.3 428.0 111.4 429.0 112.5 430.0 113.6 blue
pline 262.0 66.1 263.0 66.8 264.0 67.6 265.0 68.4 266.0 69.2 267.0 70.1 268.0 70.9 269.0 71.8 270.0 72.7 271.0 73.6 272.0 74.5 273.0 75.4 274.0 76.3 275.0 77.1 276.0 78 277.0 78.8 278.0 79.6 279.0 80.4 280.0 81.1 281.0 81.8 282.0 82.4 283.0 83 284.0 83.5 285.0 84 286.0 84.4 287.0 84.8 288.0 85.1 289.0 85.3 290.0 85.5 291.0 85.6 292.0 85.6 293.0 85.6 294.0 85.5 295.0 85.3 296.0 85.1 297.0 84.8 298.0 84.4 299.0 84 300.0 83.5 301.0 83 302.0 82.4 303.0 81.8 304.0 81.1 305.0 80.4 306.0 79.6 307.0 78.8 308.0 78 309.0 77.1 310.0 76.3 311.0 75.4 312.0 74.5 313.0 73.6 314.0 72.7 315.0 71.8 316.0 70.9 317.0 70.1 318.0 69.2 319.0 68.4 320.0 67.6 321.0 66.8 322.0 66.1 323.0 65.4 324.0 64.8 325.0 64.2 326.0 63.7 327.0 63.2 328.0 62.8 329.0 62.4 330.0 62.1 331.0 61.9 332.0 61.7 333.0 61.6 334.0 61.6 335.0 61.6 336.0 61.7 337.0 61.9 338.0 62.1 339.0 62.4 340.0 62.8 341.0 63.2 342.0 63.7 343.0 64.2 344.0 64.8 345.0 65.4 346.0 66.1 347.0 66.8 348.0 67.6 349.0 68.4 350.0 69.2 351.0 70.1 352.0 70.9 353.0 71.8 354.0 72.7 355.0 73.6 356.0 74.5 357.0 75.4 358.0 76.3 359.0 77.1 360.0 78 361.0 78.8 362.0 79.6 363.0 80.4 364.0 81.1 365.0 81.8 366.0 82.4 367.0 83 368.0 83.5 369.0 84 370.0 84.4 371.0 84.8 372.0 85.1 373.0 85.3 374.0 85.5 375.0 85.6 376.0 85.6 377.0 85.6 378.0 85.5 379.0 85.3 380.0 85.1 381.0 84.8 382.0 84.4 383.0 84 384.0 83.5 385.0 83 386.0 82.4 387.0 81.8 388.0 81.1 389.0 80.4 390.0 79.6 391.0 78.8 392.0 78 393.0 77.1 394.0 76.3 395.0 75.4 396.0 74.5 397.0 73.6 398.0 72.7 399.0 71.8 400.0 70.9 401.0 70.1 402.0 69.2 403.0 68.4 404.0 67.6 405.0 66.8 406.0 66.1 407.0 65.4 408.0 64.8 409.0 64.2 410.0 63.7 411.0 63.2 412.0 62.8 413.0 62.4 414.0 62.1 415.0 61.9 416.0 61.7 417.0 61.6 418.0 61.6 419.0 61.6 420.0 61.7 421.0 61.9 422.0 62.1 423.0 62.4 424.0 62.8 425.0 63.2 426.0 63.7 427.0 64.2 428.0 64.8 429.0 65.4 430.0 66.1 gold
line 262.0 81.6 442.0 81.6 hidden
text 446.0 81 "trigger" left size=6.4
pline 262.0 29.6 282.0 29.6 282.0 57.5 283.0 57.6 284.0 57.5 285.0 57.3 286.0 56.9 287.0 56.4 288.0 55.7 289.0 54.8 290.0 53.8 291.0 52.7 292.0 51.5 293.0 50.1 294.0 48.6 295.0 47.1 296.0 45.4 297.0 43.6 298.0 41.7 299.0 39.8 300.0 37.9 301.0 35.8 302.0 33.8 303.0 31.7 304.0 29.6 346.0 29.6 366.0 29.6 366.0 57.5 367.0 57.6 368.0 57.5 369.0 57.3 370.0 56.9 371.0 56.4 372.0 55.7 373.0 54.8 374.0 53.8 375.0 52.7 376.0 51.5 377.0 50.1 378.0 48.6 379.0 47.1 380.0 45.4 381.0 43.6 382.0 41.7 383.0 39.8 384.0 37.9 385.0 35.8 386.0 33.8 387.0 31.7 388.0 29.6 430.0 29.6 red
line 282.0 23.6 282.0 129.6 cons
line 366.0 23.6 366.0 129.6 cons
text 272.0 18 "α" center size=7.4
text 346.0 7 "waveforms" center bold size=7
text 304.0 18 "180°" center size=6.4
:::

**RC circuit:** the capacitor voltage lags the line voltage. It must reach the trigger voltage (V_{GT} plus the diode drop) before the SCR closes.

- **Small resistance:** small lag, SCR closes early: **more power**.
- **Large resistance:** v_{C} is smaller and lags more, SCR closes late: **less power**.
- **Firing angle α:** angle at which the SCR closes. **Conduction angle θ = 180° − α.**
- A **simple resistor circuit** can reach only 0° to 90°; the RC circuit reaches about **0° to 180°**.
- The diode D keeps the negative voltage away from the gate. At the end of the half cycle the SCR opens by itself.

**Average load voltage (half wave): V_{dc} = V_{p}(1 + cos α)/(2π)**

:::note Example 7 (phase control)
Line 230 V (rms), firing angle 60°. Find the average load voltage. Compare it with α = 0.
V_{p} = 230√2 = 325 V. V_{dc} = 325 × (1 + 0.5)/(2π) = **77.7 V**. With α = 0: 325/π = **104 V**.
:::

# 5.10 Bidirectional Thyristors

:::fig Bidirectional thyristors: diac and triac
type: draw
size: 460 123.6
poly 15.0 78.6 29.0 78.6 22.0 64.6 thin fill=cream
poly 31.0 64.6 45.0 64.6 38.0 78.6 thin fill=cream
line 14.0 78.6 46.0 78.6 thick
line 14.0 64.6 46.0 64.6 thick
line 30.0 78.6 30.0 87.6 navy
line 30.0 64.6 30.0 55.6 navy
pline 30.0 87.6 30.0 101.6 navy
pline 30.0 55.6 30.0 41.6 navy
circle 30.0 103.6 2 thin fill=white
circle 30.0 39.6 2 thin fill=white
text 30.0 7 "diac" center bold size=7
poly 79.0 78.6 93.0 78.6 86.0 64.6 thin fill=cream
poly 95.0 64.6 109.0 64.6 102.0 78.6 thin fill=cream
line 78.0 78.6 110.0 78.6 thick
line 78.0 64.6 110.0 64.6 thick
line 94.0 78.6 94.0 87.6 navy
line 94.0 64.6 94.0 55.6 navy
line 86.0 64.6 78.0 56.6 navy
line 78.0 56.6 70.0 56.6 navy
pline 94.0 87.6 94.0 101.6 navy
pline 94.0 55.6 94.0 41.6 navy
circle 94.0 103.6 2 thin fill=white
circle 94.0 39.6 2 thin fill=white
text 67.0 54 "G" right size=7.2
text 100.0 101 "MT2" left size=7
text 100.0 37 "MT1" left size=7
text 94.0 7 "triac" center bold size=7
arrow 144.0 69.6 256.0 69.6 navy
arrow 198.0 25.6 198.0 115.6 navy
text 256.0 59 "V" right size=7
text 203.0 111 "I" left size=7
pline 198.0 69.6 222.0 71.1 238.0 72.6 241.0 76.6 red
line 241.0 76.6 210.0 82.6 dash
pline 210.0 82.6 212.0 95.6 215.0 109.6 red
text 242.0 58 "V_{B}" center size=6.6
pline 198.0 69.6 174.0 68.1 158.0 66.6 155.0 62.6 red
line 155.0 62.6 186.0 56.6 dash
pline 186.0 56.6 184.0 43.6 181.0 29.6 red
text 154.0 76 "−V_{B}" center size=6.6
text 198.0 7 "characteristic" center bold size=7
circle 290.0 69.6 11 fill=white
pline 284.0 69.6 284.5 70.6 285.0 71.6 285.5 72.4 286.0 73.1 286.5 73.5 287.0 73.6 287.5 73.5 288.0 73.1 288.5 72.4 289.0 71.6 289.5 70.6 290.0 69.6 290.5 68.6 291.0 67.6 291.5 66.8 292.0 66.1 292.5 65.7 293.0 65.6 293.5 65.7 294.0 66.1 294.5 66.8 295.0 67.6 295.5 68.6 296.0 69.6 red
pline 290.0 80.6 290.0 117.6 426.0 117.6 navy
pline 290.0 58.6 290.0 27.6 426.0 27.6 navy
pline 334.0 117.6 334.0 107.6 337.6 105.9 330.4 102.6 337.6 99.3 330.4 95.9 337.6 92.6 330.4 89.3 334.0 87.6 334.0 77.6 navy
text 323.0 95 "R" right size=7.2
pline 334.0 77.6 334.0 54.6 navy
pline 334.0 50.6 334.0 27.6 navy
pline 326.0 54.6 342.0 54.6 thick
pline 326.0 50.6 342.0 50.6 thick
text 320.0 50 "C" right size=7.2
dot 334.0 117.6
dot 334.0 77.6
dot 334.0 27.6
pline 334.0 77.6 346.0 77.6 navy
poly 356.0 92.6 356.0 78.6 370.0 85.6 thin fill=cream
poly 370.0 76.6 370.0 62.6 356.0 69.6 thin fill=cream
line 356.0 61.6 356.0 93.6 thick
line 370.0 61.6 370.0 93.6 thick
pline 346.0 77.6 356.0 77.6 navy
pline 370.0 77.6 402.0 77.6 navy
text 363.0 99 "diac" center size=6.8
pline 426.0 117.6 426.0 115.6 429.6 114.6 422.4 112.6 429.6 110.6 422.4 108.6 429.6 106.6 422.4 104.6 426.0 103.6 426.0 101.6 navy
text 438.0 107 "load" left size=7.2
pline 426.0 108.6 426.0 108.6 navy
poly 411.0 92.6 425.0 92.6 418.0 78.6 thin fill=cream
poly 427.0 78.6 441.0 78.6 434.0 92.6 thin fill=cream
line 410.0 92.6 442.0 92.6 thick
line 410.0 78.6 442.0 78.6 thick
line 426.0 92.6 426.0 101.6 navy
line 426.0 78.6 426.0 69.6 navy
line 418.0 78.6 410.0 70.6 navy
line 410.0 70.6 402.0 77.6 navy
pline 426.0 69.6 426.0 27.6 navy
text 446.0 83 "triac" left size=6.8
text 366.0 7 "light dimmer" center bold size=7
:::

**Diac:** works like two four-layer diodes in opposite directions. It conducts in **both directions** when the voltage is above the breakover voltage, about **32 V**. It opens when the current falls below I_{H}. It is used to trigger triacs.

**Triac:** works like **two SCRs in opposite directions with one gate**. A gate pulse closes it in both half cycles, so it controls **full-wave ac**. Terminals: MT1, MT2 and gate.

**Light dimmer:** the capacitor charges through the variable resistor R. When its voltage reaches the breakover voltage of the diac, the diac sends a sharp pulse to the gate and the triac closes. This happens in every half cycle. A larger R gives a later pulse and less light.

- A triac needs a larger gate current than an SCR, and it is made for smaller currents (up to about 40 A).
- **Uses:** lamp dimmer, fan regulator, heater control, ac switch (**solid-state relay**).

# 5.11 Insulated-Gate Bipolar Transistor (IGBT)

The **IGBT** joins the best of the MOSFET and the BJT: a **MOSFET input** (gate voltage, nearly no gate current) and a **BJT output** (low voltage drop at high current).

:::fig Insulated-gate bipolar transistor (IGBT)
type: draw
size: 460 137
poly 14.0 49.6 124.0 49.6 124.0 59.6 14.0 59.6 thin fill=pink
poly 14.0 59.6 124.0 59.6 124.0 69.6 14.0 69.6 thin fill=blue
poly 14.0 69.6 124.0 69.6 124.0 95.6 14.0 95.6 thin fill=cream
poly 20.0 81.6 54.0 81.6 54.0 95.6 20.0 95.6 thin fill=pink
poly 84.0 81.6 118.0 81.6 118.0 95.6 84.0 95.6 thin fill=pink
poly 38.0 89.6 52.0 89.6 52.0 95.6 38.0 95.6 thin fill=blue
poly 86.0 89.6 100.0 89.6 100.0 95.6 86.0 95.6 thin fill=blue
poly 48.0 97.6 90.0 97.6 90.0 101.6 48.0 101.6 thin fill=grey
text 69.0 52 "P+" center bold size=6.4
text 69.0 62 "N+ buffer" center size=6.4
text 69.0 74 "N− drift region" center size=6.6
text 28.0 85 "P" center bold size=6.6
text 110.0 85 "P" center bold size=6.6
text 45.0 90 "N" center bold size=5.8
text 93.0 90 "N" center bold size=5.8
pline 69.0 101.6 69.0 119.6 navy
text 69.0 123 "gate" center size=7
pline 28.0 95.6 28.0 115.6 navy
pline 110.0 95.6 110.0 115.6 navy
text 28.0 119 "emitter" center size=7
text 110.0 119 "emitter" center size=7
pline 69.0 49.6 69.0 37.6 navy
text 69.0 28 "collector" center size=7
text 69.0 7 "structure" center bold size=7
circle 203.0 95.6 14.5 thin fill=cream
line 218.0 95.6 208.0 95.6 navy
line 208.0 87.6 208.0 103.6 thick
arrow 196.0 106.6 206.8 100.2 navy
line 208.0 91.6 196.0 84.6 navy
pline 196.0 106.6 196.0 121.6 navy
text 196.0 125 "C" center size=7.2
circle 223.0 65.6 14.5 thin fill=cream
line 208.0 65.6 218.0 65.6 navy
line 218.0 58.6 218.0 72.6 navy
line 221.4 57.6 221.4 61.6 thick
line 221.4 63.6 221.4 67.6 thick
line 221.4 69.6 221.4 73.6 thick
line 221.4 71.6 230.0 71.6 navy
line 230.0 71.6 230.0 76.6 navy
line 221.4 59.6 230.0 59.6 navy
line 230.0 54.6 230.0 59.6 navy
line 230.0 65.6 230.0 59.6 navy
arrow 230.0 65.6 221.8 65.6 navy
pline 218.0 95.6 230.0 95.6 230.0 76.6 navy
pline 230.0 54.6 230.0 43.6 196.0 43.6 196.0 84.6 navy
pline 196.0 43.6 196.0 35.6 navy
dot 196.0 43.6
text 196.0 26 "E" center size=7.2
line 208.0 65.6 200.0 65.6 navy
text 205.0 71 "G" center size=7.2
text 212.0 7 "equivalent circuit" center bold size=7
line 275.0 68.6 275.0 88.6 thick
line 279.0 67.6 279.0 89.6 thick
pline 260.0 73.6 275.0 73.6 navy
line 279.0 84.6 292.0 93.6 navy
pline 292.0 93.6 292.0 115.6 navy
arrow 279.0 72.6 292.0 63.6 navy
pline 292.0 63.6 292.0 43.6 navy
text 257.0 71 "G" right size=7.2
text 292.0 120 "C" center size=7.2
text 292.0 33 "E" center size=7.2
text 282.0 7 "symbol" center bold size=7
arrow 350.0 35.6 454.0 35.6 navy
arrow 350.0 35.6 350.0 123.6 navy
text 454.0 24 "V_{CE}" right size=7
text 354.0 119 "I_{C}" left size=7
pline 356.0 35.6 360.0 46.6 366.0 52.8 376.0 55.6 442.0 57.6 red
pline 356.0 35.6 360.0 57.6 366.0 70 376.0 75.6 442.0 77.6 red
pline 356.0 35.6 360.0 69.7 366.0 88.9 376.0 97.6 442.0 99.6 red
text 442.0 105 "V_{GE} rises" right size=6.8
text 400.0 7 "characteristics" center bold size=7
:::

**Construction:** like a power MOSFET, but with an extra **P+ layer** at the collector side. A MOSFET drives the base of a pnp transistor.

**Working:** a gate voltage above the threshold makes a channel. Electrons flow into the N− region, and the P+ layer sends holes into it (**conductivity modulation**). So the resistance is small and V_{CE(on)} is only about 1.5 to 2.5 V.

| | Power MOSFET | IGBT | Power BJT |
|---|---|---|---|
| **Control** | Voltage | Voltage | Current |
| **Drive power** | Small | Small | Large |
| **Speed** | Highest | Middle (tail current) | Low |
| **Drop at high current** | Large | Small | Small |
| **Use** | Below 250 V, above 200 kHz | Above 1000 V, below 20 kHz | Old circuits |

**Types:** punch-through (with N+ buffer, faster) and non-punch-through (rugged). **Uses:** motor drives, inverters, electric cars, induction cookers, welding.

# 5.12 Other Thyristors

:::fig Other thyristors and the unijunction transistor
type: draw
size: 460 106
poly 23.0 72.6 41.0 72.6 32.0 59.6 thin fill=cream
line 23.0 58.6 41.0 58.6 thick
line 32.0 72.6 32.0 81.6 navy
line 32.0 58.6 32.0 49.6 navy
line 28.0 58.6 20.0 51.6 navy
line 20.0 51.6 10.0 51.6 navy
pline 32.0 81.6 32.0 89.6 navy
pline 32.0 49.6 32.0 41.6 navy
circle 32.0 91.6 2 thin fill=white
circle 32.0 39.6 2 thin fill=white
arrow 2.0 87.6 18.0 73.6 red
arrow -2.0 79.6 14.0 65.6 red
text 32.0 7 "photo-SCR" center bold size=7
poly 97.0 72.6 115.0 72.6 106.0 59.6 thin fill=cream
line 97.0 58.6 115.0 58.6 thick
line 106.0 72.6 106.0 81.6 navy
line 106.0 58.6 106.0 49.6 navy
line 102.0 58.6 94.0 51.6 navy
line 94.0 51.6 84.0 51.6 navy
pline 106.0 81.6 106.0 89.6 navy
pline 106.0 49.6 106.0 41.6 navy
circle 106.0 91.6 2 thin fill=white
circle 106.0 39.6 2 thin fill=white
line 87.0 54.6 91.0 48.6 navy
text 106.0 7 "GCS (GTO)" center bold size=7
poly 171.0 72.6 189.0 72.6 180.0 59.6 thin fill=cream
line 171.0 58.6 189.0 58.6 thick
line 180.0 72.6 180.0 81.6 navy
line 180.0 58.6 180.0 49.6 navy
line 176.0 58.6 168.0 51.6 navy
line 168.0 51.6 158.0 51.6 navy
pline 180.0 81.6 180.0 89.6 navy
pline 180.0 49.6 180.0 41.6 navy
circle 180.0 91.6 2 thin fill=white
circle 180.0 39.6 2 thin fill=white
line 174.0 72.6 166.0 78.6 navy
line 166.0 78.6 158.0 78.6 navy
text 156.0 77 "G_{A}" right size=6.6
text 156.0 49 "G_{K}" right size=6.6
text 180.0 7 "SCS" center bold size=7
poly 245.0 72.6 263.0 72.6 254.0 59.6 thin fill=cream
line 245.0 58.6 263.0 58.6 thick
line 254.0 72.6 254.0 81.6 navy
line 254.0 58.6 254.0 49.6 navy
pline 254.0 81.6 254.0 89.6 navy
pline 254.0 49.6 254.0 41.6 navy
circle 254.0 91.6 2 thin fill=white
circle 254.0 39.6 2 thin fill=white
line 249.0 72.6 241.0 78.6 navy
line 241.0 78.6 232.0 78.6 navy
text 230.0 77 "G" right size=6.6
text 254.0 7 "PUT" center bold size=7
line 320.0 53.6 320.0 77.6 thick
pline 320.0 73.6 332.0 73.6 332.0 89.6 navy
pline 320.0 57.6 332.0 57.6 332.0 41.6 navy
arrow 304.0 77.6 319.0 67.6 navy
line 304.0 77.6 296.0 77.6 navy
text 294.0 76 "E" right size=6.8
text 332.0 94 "B_{2}" center size=6.8
text 332.0 32 "B_{1}" center size=6.8
text 322.0 7 "UJT" center bold size=7
arrow 376.0 37.6 458.0 37.6 navy
arrow 376.0 37.6 376.0 97.6 navy
text 458.0 26 "I_{E}" right size=7
text 380.0 93 "V_{E}" left size=7
pline 376.0 39.6 378.0 65.6 383.0 79.6 388.0 83.6 396.0 73.6 408.0 59.6 422.0 53.6 438.0 57.6 450.0 63.6 red
text 390.0 88 "V_{P}" left size=6.6
text 422.0 43 "V_{V}" center size=6.6
text 416.0 7 "UJT curve" center bold size=7
:::

- **Photo-SCR (LASCR):** closed by **light**. The light makes free electrons at the gate junction. Used for isolation between control and high-voltage circuits.
- **Gate-controlled switch (GCS, GTO):** closed by a positive and **opened by a negative gate pulse**. Used in inverters and choppers.
- **Silicon controlled switch (SCS):** two gates; each of them can close or open it. Small power only.
- **Unijunction transistor (UJT):** an n-type bar with bases B_{1} and B_{2} and one p-type emitter. The bar divides the voltage by the **intrinsic standoff ratio η = R_{1}/(R_{1} + R_{2})** (0.5 to 0.8). When the emitter voltage reaches **V_{P} = ηV_{BB} + 0.7 V**, the resistance R_{1} falls suddenly (**negative resistance**). Used in relaxation oscillators that trigger SCRs.
- **Programmable UJT (PUT):** four layers with the gate at the anode side. An outer voltage divider sets η.

**UJT relaxation oscillator:** a capacitor charges through R up to V_{P}, then discharges through the emitter: **T ≈ RC ln[1/(1 − η)]**.

:::note Example 8 (UJT oscillator)
R = 47 kΩ, C = 0.1 µF, η = 0.63, V_{BB} = 15 V. Find V_{P} and the frequency.
V_{P} = 0.63 × 15 + 0.7 = **10.2 V**. T = 47 × 10^{3} × 10^{−7} × ln(1/0.37) = 4.67 ms. f = **214 Hz**.
:::

# 5.13 Practice (with answers)

:::panel
1. In which class does the transistor conduct for the whole cycle? (**Class A**)
2. Which class has the highest efficiency? (**Class C**)
3. Why does an amplifier have two load lines? (**DC and ac currents see different resistances**)
4. Write MPP of a CE amplifier. (**The smaller of 2I_{CQ}r_{c} and 2V_{CEQ}**)
5. When does a class A transistor become hottest? (**When there is no signal**)
6. Where is the Q point in class B? (**At cutoff**)
7. What causes crossover distortion? (**The 0.7 V needed by each base-emitter diode**)
8. How is crossover distortion removed? (**By a small bias: class AB**)
9. Write the largest efficiency of class B. (**78.5 %**)
10. Why does a class C amplifier need a tank circuit? (**To make a sine wave from the current pulses**)
11. Write MPP of a tuned class C amplifier. (**2V_{CC}**)
12. How is a four-layer diode opened? (**The current must fall below the holding current**)
13. Can the gate switch off a normal SCR? (**No, the current must fall below I_{H}**)
14. What is an SCR crowbar? (**An SCR that shorts the supply to protect the load from high voltage**)
:::

# 5.14 Quick Revision

:::panel
**Classes:** A 360°, AB a little over 180°, B 180°, C below 180°; efficiency 25 %, 78.5 % (B), near 100 % (C).
**Load lines:** dc: V_{CC}/(R_{C} + R_{E}), V_{CC}; ac: I_{CQ} + V_{CEQ}/r_{c}, V_{CEQ} + I_{CQ}r_{c}; MPP = min(2I_{CQ}r_{c}, 2V_{CEQ}).
**Class A:** p_{out} = v_{pp}^{2}/8R_{L}; P_{DQ} = V_{CEQ}I_{CQ}; η = p_{out}/P_{dc}, at most 25 %.
**Class B:** two transistors in push-pull, each for 180°; no current without signal.
**Push-pull EF:** MPP = V_{CC}; p_{out(max)} = V_{CC}^{2}/8R_{L}; η = 78.5 %; diode bias against crossover distortion and thermal runaway.
**Class C:** pulses into a tank; f_{r} = 1/(2π√(LC)), BW = f_{r}/Q, MPP = 2V_{CC}, p_{out(max)} = V_{CC}^{2}/2r_{c}.
**Four-layer diode:** PNPN, latch of two transistors; closes at V_{B}, opens below I_{H}.
**SCR:** closed by the gate, V_{in} = V_{GT} + I_{GT}R_{G}; opened by current below I_{H}.
**Phase control:** RC lag sets α; θ = 180° − α; V_{dc} = V_{p}(1 + cos α)/2π.
**Diac:** two directions, 32 V, trigger element. **Triac:** two SCRs with one gate, full-wave ac control.
**IGBT:** voltage control and low drop; extra P+ layer; above 1000 V and below 20 kHz.
**Others:** photo-SCR (light), GCS (gate opens it), SCS (two gates), UJT V_{P} = ηV_{BB} + 0.7, PUT (η by divider).
:::

# 5.15 Important Exam Questions

:::panel
1. Classify power amplifiers by class of operation, coupling and frequency range.
2. Explain the dc and ac load lines of a CE amplifier and find the maximum peak-to-peak output.
3. Explain class A operation. Write the equations of output power, transistor power and efficiency.
4. What is class B operation? Why are two transistors needed?
5. Explain the class B push-pull emitter follower. Derive its largest efficiency. What is crossover distortion?
6. Explain the tuned class C amplifier with circuit and waveforms.
7. Explain the four-layer diode with the two-transistor model and its characteristic.
8. Explain construction, working and characteristics of the SCR.
9. Explain SCR phase control with an RC circuit and draw the waveforms.
10. Explain diac and triac with characteristics, and a light dimmer circuit.
11. Explain construction, working and characteristics of the IGBT. Compare it with MOSFET and BJT.
12. Write short notes on photo-SCR, gate-controlled switch, silicon controlled switch, UJT and PUT.
:::
