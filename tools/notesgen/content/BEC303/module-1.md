---
code: BEC303
subject: Electronic Principles and Circuits
scheme: VTU 2022 Scheme
module: 1
title: Transistor Biasing, AC Models, Voltage Amplifiers and CC Amplifiers
syllabus: Transistor biasing: voltage divider bias, VDB analysis, VDB load line and Q point, two-supply emitter bias, other types of bias. BJT AC models: base-biased amplifier, emitter-biased amplifier, small-signal operation, AC beta, AC resistance of the emitter diode, two transistor models, analyzing an amplifier, H parameters, relations between R and H parameters. Voltage amplifiers: voltage gain, loading effect of input impedance. CC amplifiers: CC amplifier, output impedance.
---

# 1.1 Voltage Divider Bias (VDB)

**Biasing** means setting the dc voltages and currents of a transistor, so that it works at a fixed point (**Q point**) in the active region. The Q point must not move when the transistor is replaced or becomes hot.

With **base bias**, I_{C} = β_{dc}I_{B}. β_{dc} changes from 50 to 300 between transistors of the same type, so the Q point moves too much. **Voltage divider bias** holds the **emitter current** instead of the base current. It is the most used bias of linear circuits.

:::fig Voltage divider bias and its Thevenin equivalent
type: draw
size: 460 162
circle 133.0 89.6 14.5 thin fill=cream
line 118.0 89.6 128.0 89.6 navy
line 128.0 81.6 128.0 97.6 thick
line 128.0 93.6 140.0 100.6 navy
arrow 128.0 85.6 140.0 78.6 navy
line 134.0 145.6 146.0 145.6 thick
text 140.0 150 "+V_{CC}" center bold size=7.2
pline 40.0 145.6 40.0 130.6 43.6 128.4 36.4 124.1 43.6 119.8 36.4 115.4 43.6 111.1 36.4 106.8 40.0 104.6 40.0 89.6 navy
text 28.0 115 "R_{1}" right size=7.2
pline 40.0 89.6 40.0 75.6 43.6 73.4 36.4 69.1 43.6 64.8 36.4 60.4 43.6 56.1 36.4 51.8 40.0 49.6 40.0 35.6 navy
text 28.0 60 "R_{2}" right size=7.2
pline 40.0 89.6 92.0 89.6 118.0 89.6 navy
dot 40.0 89.6
pline 140.0 145.6 40.0 145.6 navy
dot 140.0 145.6
pline 140.0 145.6 140.0 136.1 143.6 133.9 136.4 129.6 143.6 125.3 136.4 120.9 143.6 116.6 136.4 112.3 140.0 110.1 140.0 100.6 navy
text 152.0 120.5 "R_{C}" left size=7.2
pline 140.0 78.6 140.0 70.1 143.6 67.9 136.4 63.6 143.6 59.3 136.4 54.9 143.6 50.6 136.4 46.3 140.0 44.1 140.0 35.6 navy
text 152.0 54.5 "R_{E}" left size=7.2
line 33.0 29.6 47.0 29.6 navy
line 35.5 26.6 44.5 26.6 navy
line 38.0 23.6 42.0 23.6 navy
line 40.0 35.6 40.0 29.6 navy
line 133.0 29.6 147.0 29.6 navy
line 135.5 26.6 144.5 26.6 navy
line 138.0 23.6 142.0 23.6 navy
line 140.0 35.6 140.0 29.6 navy
arrow 74.0 89.6 83.0 89.6 red
text 79.0 94 "I_{B}" center bold size=7.2
text 166.0 99 "V_{C}" left size=7
text 166.0 73 "V_{E}" left size=7
line 140.0 101 164.0 101 thin
line 140.0 75.6 164.0 75.6 thin
text 92.0 75 "V_{B}" center size=7
text 92.0 7 "voltage divider bias" center bold size=7
circle 343.0 89.6 14.5 thin fill=cream
line 328.0 89.6 338.0 89.6 navy
line 338.0 81.6 338.0 97.6 thick
line 338.0 93.6 350.0 100.6 navy
arrow 338.0 85.6 350.0 78.6 navy
line 344.0 145.6 356.0 145.6 thick
text 350.0 150 "+V_{CC}" center bold size=7.2
pline 250.0 89.6 250.0 71.6 navy
pline 250.0 53.6 250.0 35.6 navy
circle 250.0 62.6 9 fill=white
text 250.0 64.4 "+" center bold size=8
text 250.0 55.4 "−" center bold size=8
text 266.0 60 "V_{TH}" left size=7.2
pline 250.0 89.6 276.0 89.6 278.2 93.2 282.5 86 286.8 93.2 291.2 86 295.5 93.2 299.8 86 302.0 89.6 328.0 89.6 navy
text 289.0 96 "R_{TH}" center size=7.2
pline 350.0 145.6 350.0 136.1 353.6 133.9 346.4 129.6 353.6 125.3 346.4 120.9 353.6 116.6 346.4 112.3 350.0 110.1 350.0 100.6 navy
text 362.0 120.5 "R_{C}" left size=7.2
pline 350.0 78.6 350.0 70.1 353.6 67.9 346.4 63.6 353.6 59.3 346.4 54.9 353.6 50.6 346.4 46.3 350.0 44.1 350.0 35.6 navy
text 362.0 54.5 "R_{E}" left size=7.2
pline 250.0 35.6 350.0 35.6 navy
line 293.0 29.6 307.0 29.6 navy
line 295.5 26.6 304.5 26.6 navy
line 298.0 23.6 302.0 23.6 navy
line 300.0 35.6 300.0 29.6 navy
text 300.0 7 "with the Thevenin equivalent" center bold size=7
text 366.0 87 "V_{BE} = 0.7 V" left size=7
:::

- R_{1} and R_{2} divide the supply voltage and give the **base voltage V_{B}**.
- The emitter follows: **V_{E} = V_{B} − 0.7 V**. The current through R_{E} is then fixed.
- I_{C} ≈ I_{E}. β_{dc} does not appear in the formulas: the circuit is **independent of β_{dc}**.

**Condition:** the base current must be much smaller than the current in the divider (below 1/20). Then the divider is almost not loaded.

# 1.2 VDB Analysis

## 1.2.1 Approximate analysis
1. **V_{B} = V_{CC} R_{2}/(R_{1} + R_{2})**
2. **V_{E} = V_{B} − V_{BE}**, with V_{BE} = 0.7 V
3. **I_{E} = V_{E}/R_{E}**, I_{C} ≈ I_{E}
4. **V_{C} = V_{CC} − I_{C}R_{C}**
5. **V_{CE} = V_{C} − V_{E}**

:::note Example 1 (voltage divider bias)
V_{CC} = 10 V, R_{1} = 10 kΩ, R_{2} = 2.2 kΩ, R_{C} = 3.6 kΩ, R_{E} = 1 kΩ. Find V_{CE} and I_{C}.
V_{B} = 10 × 2.2/12.2 = 1.80 V. V_{E} = 1.80 − 0.7 = 1.10 V. I_{E} = 1.10 V/1 kΩ = **1.10 mA**.
V_{C} = 10 − 1.10 × 3.6 = 6.04 V. V_{CE} = 6.04 − 1.10 = **4.94 V**.
:::

## 1.2.2 Accurate analysis
The divider is replaced by its Thevenin equivalent: V_{TH} = V_{B} without load, **R_{TH} = R_{1}∥R_{2}**. The loop through base and emitter gives

**I_{E} = (V_{TH} − V_{BE})/(R_{E} + R_{TH}/β_{dc})**

If R_{E} is much larger than R_{TH}/β_{dc}, β_{dc} has no effect.

| Divider | Condition | Error of I_{E} |
|---|---|---|
| **Stiff** | R_{1}∥R_{2} < 0.01 β_{dc}R_{E} | Below 1 % |
| **Firm** | R_{1}∥R_{2} < 0.1 β_{dc}R_{E} | Below 10 % |

The dc input resistance of the base is **R_{IN} = β_{dc}R_{E}**.

:::note Example 2 (is the divider stiff?)
A VDB circuit has V_{CC} = 10 V, R_{1} = 10 kΩ, R_{2} = 2.2 kΩ, R_{E} = 1 kΩ and β_{dc} = 200. Is the divider stiff? Find the accurate emitter current.
R_{TH} = 10∥2.2 = 1.8 kΩ. 0.01 × 200 × 1 kΩ = 2 kΩ. 1.8 kΩ is smaller: the divider is **stiff**.
I_{E} = 1.10/(1 + 1.8/200) = 1.10/1.009 = **1.09 mA**. The error of the simple method is only 1 %.
:::

# 1.3 VDB Load Line and Q Point

The voltages of the collector loop give V_{CC} = I_{C}R_{C} + V_{CE} + I_{E}R_{E}. With I_{C} ≈ I_{E}:

**I_{C} = (V_{CC} − V_{CE})/(R_{C} + R_{E})** (equation of the **dc load line**)

- **Saturation point:** V_{CE} = 0, **I_{C(sat)} = V_{CC}/(R_{C} + R_{E})**
- **Cutoff point:** I_{C} = 0, **V_{CE(cut)} = V_{CC}**

:::fig Load line and Q point of the voltage divider bias of the example
type: draw
size: 460 130
arrow 70 18.6 260 18.6 navy
arrow 70 18.6 70 122.6 navy
text 260 7 "V_{CE} (V)" right size=7
text 74 118 "I_{C} (mA)" left size=7
pline 70.0 18.6 74.0 38 79.0 41.4 242.0 41.9 blue
pline 70.0 18.6 74.0 54.1 79.0 60.4 242.0 61.2 blue
pline 70.0 18.6 74.0 70.3 79.0 79.4 242.0 80.6 blue
pline 70.0 18.6 74.0 86.4 79.0 98.4 242.0 100 blue
pline 70.0 101.2 225.0 18.6 red
dot 146.57 60.4
text 150.6 64.8 "Q (4.94 V, 1.1 mA)" left bold size=7
text 66 98.6 "2.17" right size=7
text 66 57.8 "1.1" right size=7
text 225 7 "10" center size=7
text 146.6 7 "4.94" center size=7
line 146.6 18.6 146.6 60.4 hidden
line 78 97.2 130 111.2 thin
dot 78.0 97.2
text 133 108.6 "saturation: V_{CC}/(R_{C} + R_{E})" left size=6.8
line 225 18.6 241 34.6 thin
dot 225.0 18.6
text 244 32 "cutoff: V_{CC}" left size=6.8
:::

The **Q point** is the point on this line with the values from the analysis. It should be near the middle, so that the signal can swing in both directions. A larger R_{E} gives a smaller current: Q moves down toward cutoff. A smaller R_{E} moves it up toward saturation.

**Design rules:** V_{E} = 0.1 V_{CC}; R_{E} = V_{E}/I_{E}; **R_{C} = 4R_{E}** (Q in the middle); R_{2} ≤ 0.01 β_{dc}R_{E} (stiff); R_{1} = R_{2}V_{1}/V_{2}.

:::note Example 3 (design of VDB)
Design a VDB circuit for V_{CC} = 12 V, I_{C} = 2 mA, V_{CE} at the middle of the load line, β_{dc} = 100.
V_{E} = 0.1 × 12 = 1.2 V. R_{E} = 1.2/2 mA = **600 Ω**. R_{C} = 4 × 600 = **2.4 kΩ**.
R_{2} = 0.01 × 100 × 600 = **600 Ω**. V_{2} = 1.2 + 0.7 = 1.9 V, V_{1} = 12 − 1.9 = 10.1 V. R_{1} = 600 × 10.1/1.9 = **3.19 kΩ**.
Check: V_{CE} = 12 − 2 × (2.4 + 0.6) = 6 V = V_{CC}/2.
:::

# 1.4 Two-Supply Emitter Bias

Some equipment has a positive and a negative supply (**split supply**), for example ±12 V. Then no divider is needed: this is **two-supply emitter bias (TSEB)**.

The base is connected to ground through R_{B}. The base current is so small that **V_{B} ≈ 0**, so V_{E} = −0.7 V. The loop of the emitter gives

**I_{E} = (V_{EE} − 0.7)/R_{E}**

**V_{C} = V_{CC} − I_{C}R_{C}**, **V_{CE} = V_{C} + 0.7 V**

The accurate formula is I_{E} = (V_{EE} − V_{BE})/(R_{E} + R_{B}/β_{dc}). For a stiff design **R_{B} < 0.01 β_{dc}R_{E}**.

:::note Example 4 (two-supply emitter bias)
V_{CC} = 10 V, V_{EE} = 2 V, R_{C} = 3.6 kΩ, R_{E} = 1 kΩ, R_{B} = 2.7 kΩ. Find I_{E}, V_{C} and V_{CE}.
I_{E} = (2 − 0.7)/1 kΩ = **1.3 mA**. V_{C} = 10 − 1.3 × 3.6 = **5.32 V**. V_{CE} = 5.32 + 0.7 = **6.02 V**.
:::

# 1.5 Other Types of Bias

:::fig Other types of bias
type: draw
size: 460 156
circle 89.0 81.6 14.5 thin fill=cream
line 74.0 81.6 84.0 81.6 navy
line 84.0 73.6 84.0 89.6 thick
line 84.0 85.6 96.0 92.6 navy
arrow 84.0 77.6 96.0 70.6 navy
line 90.0 139.6 102.0 139.6 thick
text 96.0 144 "+V_{CC}" center bold size=7.2
line 90.0 35.6 102.0 35.6 thick
text 96.0 25 "−V_{EE}" center bold size=7.2
pline 30.0 81.6 30.0 71.6 33.6 69.4 26.4 65.1 33.6 60.8 26.4 56.4 33.6 52.1 26.4 47.8 30.0 45.6 30.0 35.6 navy
text 18.0 56 "R_{B}" right size=7.2
line 23.0 29.6 37.0 29.6 navy
line 25.5 26.6 34.5 26.6 navy
line 28.0 23.6 32.0 23.6 navy
line 30.0 35.6 30.0 29.6 navy
pline 30.0 81.6 74.0 81.6 navy
pline 96.0 139.6 96.0 129.1 99.6 126.9 92.4 122.6 99.6 118.3 92.4 113.9 99.6 109.6 92.4 105.3 96.0 103.1 96.0 92.6 navy
text 108.0 113.5 "R_{C}" left size=7.2
pline 96.0 70.6 96.0 66.1 99.6 63.9 92.4 59.6 99.6 55.3 92.4 50.9 99.6 46.6 92.4 42.3 96.0 40.1 96.0 35.6 navy
text 108.0 50.5 "R_{E}" left size=7.2
text 74.0 87 "V_{B} ≈ 0" right size=7
text 66.0 7 "two-supply emitter bias" center bold size=7
circle 195.0 81.6 14.5 thin fill=cream
line 180.0 81.6 190.0 81.6 navy
line 190.0 73.6 190.0 89.6 thick
line 190.0 85.6 202.0 92.6 navy
arrow 190.0 77.6 202.0 70.6 navy
line 196.0 139.6 208.0 139.6 thick
text 202.0 144 "+V_{CC}" center bold size=7.2
pline 150.0 139.6 202.0 139.6 navy
pline 150.0 139.6 150.0 123.6 153.6 121.4 146.4 117.1 153.6 112.8 146.4 108.4 153.6 104.1 146.4 99.8 150.0 97.6 150.0 81.6 navy
text 138.0 108 "R_{B}" right size=7.2
pline 150.0 81.6 180.0 81.6 navy
pline 202.0 139.6 202.0 129.1 205.6 126.9 198.4 122.6 205.6 118.3 198.4 113.9 205.6 109.6 198.4 105.3 202.0 103.1 202.0 92.6 navy
text 214.0 113.5 "R_{C}" left size=7.2
pline 202.0 70.6 202.0 35.6 navy
line 195.0 29.6 209.0 29.6 navy
line 197.5 26.6 206.5 26.6 navy
line 200.0 23.6 204.0 23.6 navy
line 202.0 35.6 202.0 29.6 navy
dot 202.0 139.6
text 184.0 7 "base bias" center bold size=7
circle 303.0 81.6 14.5 thin fill=cream
line 288.0 81.6 298.0 81.6 navy
line 298.0 73.6 298.0 89.6 thick
line 298.0 85.6 310.0 92.6 navy
arrow 298.0 77.6 310.0 70.6 navy
line 304.0 139.6 316.0 139.6 thick
text 310.0 144 "+V_{CC}" center bold size=7.2
pline 258.0 139.6 310.0 139.6 navy
pline 258.0 139.6 258.0 123.6 261.6 121.4 254.4 117.1 261.6 112.8 254.4 108.4 261.6 104.1 254.4 99.8 258.0 97.6 258.0 81.6 navy
text 246.0 108 "R_{B}" right size=7.2
pline 258.0 81.6 288.0 81.6 navy
pline 310.0 139.6 310.0 129.1 313.6 126.9 306.4 122.6 313.6 118.3 306.4 113.9 313.6 109.6 306.4 105.3 310.0 103.1 310.0 92.6 navy
text 322.0 113.5 "R_{C}" left size=7.2
pline 310.0 70.6 310.0 66.1 313.6 63.9 306.4 59.6 313.6 55.3 306.4 50.9 313.6 46.6 306.4 42.3 310.0 40.1 310.0 35.6 navy
text 322.0 50.5 "R_{E}" left size=7.2
line 303.0 29.6 317.0 29.6 navy
line 305.5 26.6 314.5 26.6 navy
line 308.0 23.6 312.0 23.6 navy
line 310.0 35.6 310.0 29.6 navy
dot 310.0 139.6
text 292.0 7 "emitter feedback" center bold size=7
circle 411.0 81.6 14.5 thin fill=cream
line 396.0 81.6 406.0 81.6 navy
line 406.0 73.6 406.0 89.6 thick
line 406.0 85.6 418.0 92.6 navy
arrow 406.0 77.6 418.0 70.6 navy
line 412.0 139.6 424.0 139.6 thick
text 418.0 144 "+V_{CC}" center bold size=7.2
pline 366.0 111.6 418.0 111.6 navy
pline 366.0 111.6 366.0 109.6 369.6 107.4 362.4 103.1 369.6 98.8 362.4 94.4 369.6 90.1 362.4 85.8 366.0 83.6 366.0 81.6 navy
text 354.0 94 "R_{B}" right size=7.2
pline 366.0 81.6 396.0 81.6 navy
pline 418.0 139.6 418.0 138.6 421.6 136.4 414.4 132.1 421.6 127.8 414.4 123.4 421.6 119.1 414.4 114.8 418.0 112.6 418.0 111.6 navy
text 430.0 123 "R_{C}" left size=7.2
pline 418.0 111.6 418.0 92.6 navy
pline 418.0 70.6 418.0 35.6 navy
line 411.0 29.6 425.0 29.6 navy
line 413.5 26.6 422.5 26.6 navy
line 416.0 23.6 420.0 23.6 navy
line 418.0 35.6 418.0 29.6 navy
dot 418.0 111.6
text 400.0 7 "collector feedback" center bold size=7
:::

| Bias | Emitter or collector current | Q point |
|---|---|---|
| **Base bias** | I_{C} = β_{dc}(V_{CC} − V_{BE})/R_{B} | Very unstable; used in switches |
| **Emitter-feedback** | I_{E} = (V_{CC} − V_{BE})/(R_{E} + R_{B}/β_{dc}) | Little better |
| **Collector-feedback** | I_{E} = (V_{CC} − V_{BE})/(R_{C} + R_{B}/β_{dc}) | Better; never saturates |
| **Collector- and emitter-feedback** | I_{E} = (V_{CC} − V_{BE})/(R_{C} + R_{E} + R_{B}/β_{dc}) | Good for some uses |
| **VDB** | I_{E} = (V_{BB} − V_{BE})/R_{E} | Stable; one supply |
| **TSEB** | I_{E} = (V_{EE} − V_{BE})/R_{E} | Stable; two supplies |

**Emitter feedback:** when I_{C} grows, V_{E} grows. The voltage across R_{B} becomes smaller, so I_{B} falls and works against the change.

**Collector feedback:** when I_{C} grows, V_{CE} falls. Less voltage is left for R_{B}, so I_{B} falls. The Q point is near the middle if **R_{B} = β_{dc}R_{C}**.

**PNP transistors** have all currents and voltages reversed. They are used with a negative supply, or upside down (emitter on top) with a positive supply.

:::note Example 5 (collector-feedback bias)
V_{CC} = 12 V, R_{C} = 1 kΩ, R_{B} = 100 kΩ, β_{dc} = 100. Find I_{E} and V_{CE}.
I_{E} = (12 − 0.7)/(1 + 100/100) = 11.3/2 = **5.65 mA**. V_{CE} = 12 − 5.65 × 1 = **6.35 V** (near the middle).
:::

# 1.6 Base-Biased Amplifier

:::fig Base-biased amplifier and its waveforms
type: draw
size: 460 160
circle 135.0 85.6 14.5 thin fill=cream
line 120.0 85.6 130.0 85.6 navy
line 130.0 77.6 130.0 93.6 thick
line 130.0 89.6 142.0 96.6 navy
arrow 130.0 81.6 142.0 74.6 navy
line 136.0 143.6 148.0 143.6 thick
text 142.0 148 "+V_{CC}" center bold size=7.2
pline 22.0 85.6 22.0 69.6 navy
pline 22.0 51.6 22.0 35.6 navy
circle 22.0 60.6 9 fill=white
pline 17.0 60.6 17.6 61.7 18.2 62.7 18.9 63.4 19.5 63.6 20.1 63.4 20.8 62.7 21.4 61.7 22.0 60.6 22.6 59.5 23.2 58.5 23.9 57.8 24.5 57.6 25.1 57.8 25.8 58.5 26.4 59.5 27.0 60.6 navy
text 15.6 70.6 "+" center bold size=7.6
text 38.0 58 "v_{in}" left size=7.2
pline 22.0 85.6 39.0 85.6 navy
pline 43.0 85.6 60.0 85.6 navy
pline 39.0 77.6 39.0 93.6 thick
pline 43.0 77.6 43.0 93.6 thick
text 41.0 97 "C_{1}" center size=7.2
pline 60.0 85.6 120.0 85.6 navy
dot 60.0 85.6
pline 60.0 143.6 60.0 127.6 63.6 125.4 56.4 121.1 63.6 116.8 56.4 112.4 63.6 108.1 56.4 103.8 60.0 101.6 60.0 85.6 navy
text 48.0 112 "R_{B}" right size=7.2
pline 60.0 143.6 142.0 143.6 navy
pline 142.0 143.6 142.0 142.6 145.6 140.4 138.4 136.1 145.6 131.8 138.4 127.4 145.6 123.1 138.4 118.8 142.0 116.6 142.0 115.6 navy
text 130.0 127 "R_{C}" right size=7.2
pline 142.0 115.6 142.0 96.6 navy
dot 142.0 115.6
pline 142.0 74.6 142.0 35.6 navy
line 135.0 29.6 149.0 29.6 navy
line 137.5 26.6 146.5 26.6 navy
line 140.0 23.6 144.0 23.6 navy
line 142.0 35.6 142.0 29.6 navy
line 15.0 29.6 29.0 29.6 navy
line 17.5 26.6 26.5 26.6 navy
line 20.0 23.6 24.0 23.6 navy
line 22.0 35.6 22.0 29.6 navy
pline 142.0 115.6 167.0 115.6 navy
pline 171.0 115.6 196.0 115.6 navy
pline 167.0 107.6 167.0 123.6 thick
pline 171.0 107.6 171.0 123.6 thick
text 169.0 127 "C_{2}" center size=7.2
pline 196.0 115.6 196.0 88.6 199.6 86.4 192.4 82.1 199.6 77.8 192.4 73.4 199.6 69.1 192.4 64.8 196.0 62.6 196.0 35.6 navy
text 208.0 73 "R_{L}" left size=7.2
line 189.0 29.6 203.0 29.6 navy
line 191.5 26.6 200.5 26.6 navy
line 194.0 23.6 198.0 23.6 navy
line 196.0 35.6 196.0 29.6 navy
dot 142.0 143.6
text 100.0 7 "base-biased amplifier" center bold size=7
arrow 270.0 131.6 380.0 131.6 navy
pline 270.0 141.6 271.7 142.4 273.3 143.2 275.0 144 276.7 144.6 278.3 145.1 280.0 145.4 281.7 145.6 283.3 145.6 285.0 145.4 286.7 145.1 288.3 144.6 290.0 144 291.7 143.2 293.3 142.4 295.0 141.6 296.7 140.8 298.3 140 300.0 139.2 301.7 138.6 303.3 138.1 305.0 137.8 306.7 137.6 308.3 137.6 310.0 137.8 311.7 138.1 313.3 138.6 315.0 139.2 316.7 140 318.3 140.8 320.0 141.6 321.7 142.4 323.3 143.2 325.0 144 326.7 144.6 328.3 145.1 330.0 145.4 331.7 145.6 333.3 145.6 335.0 145.4 336.7 145.1 338.3 144.6 340.0 144 341.7 143.2 343.3 142.4 345.0 141.6 346.7 140.8 348.3 140 350.0 139.2 351.7 138.6 353.3 138.1 355.0 137.8 356.7 137.6 358.3 137.6 360.0 137.8 361.7 138.1 363.3 138.6 365.0 139.2 366.7 140 368.3 140.8 370.0 141.6 blue
line 270.0 141.6 374.0 141.6 hidden
text 266.0 139 "v_{B}" right size=7
text 384.0 139 "0.7 V dc + small ac" left size=6.8
arrow 270.0 87.6 380.0 87.6 navy
pline 270.0 105.6 271.7 102.9 273.3 100.3 275.0 98 276.7 95.9 278.3 94.3 280.0 93.2 281.7 92.7 283.3 92.7 285.0 93.2 286.7 94.3 288.3 95.9 290.0 98 291.7 100.3 293.3 102.9 295.0 105.6 296.7 108.3 298.3 110.9 300.0 113.2 301.7 115.3 303.3 116.9 305.0 118 306.7 118.5 308.3 118.5 310.0 118 311.7 116.9 313.3 115.3 315.0 113.2 316.7 110.9 318.3 108.3 320.0 105.6 321.7 102.9 323.3 100.3 325.0 98 326.7 95.9 328.3 94.3 330.0 93.2 331.7 92.7 333.3 92.7 335.0 93.2 336.7 94.3 338.3 95.9 340.0 98 341.7 100.3 343.3 102.9 345.0 105.6 346.7 108.3 348.3 110.9 350.0 113.2 351.7 115.3 353.3 116.9 355.0 118 356.7 118.5 358.3 118.5 360.0 118 361.7 116.9 363.3 115.3 365.0 113.2 366.7 110.9 368.3 108.3 370.0 105.6 red
line 270.0 105.6 374.0 105.6 hidden
text 266.0 103 "v_{C}" right size=7
text 384.0 103 "dc + large inverted ac" left size=6.8
arrow 270.0 45.6 380.0 45.6 navy
pline 270.0 45.6 271.7 42.9 273.3 40.3 275.0 38 276.7 35.9 278.3 34.3 280.0 33.2 281.7 32.7 283.3 32.7 285.0 33.2 286.7 34.3 288.3 35.9 290.0 38 291.7 40.3 293.3 42.9 295.0 45.6 296.7 48.3 298.3 50.9 300.0 53.2 301.7 55.3 303.3 56.9 305.0 58 306.7 58.5 308.3 58.5 310.0 58 311.7 56.9 313.3 55.3 315.0 53.2 316.7 50.9 318.3 48.3 320.0 45.6 321.7 42.9 323.3 40.3 325.0 38 326.7 35.9 328.3 34.3 330.0 33.2 331.7 32.7 333.3 32.7 335.0 33.2 336.7 34.3 338.3 35.9 340.0 38 341.7 40.3 343.3 42.9 345.0 45.6 346.7 48.3 348.3 50.9 350.0 53.2 351.7 55.3 353.3 56.9 355.0 58 356.7 58.5 358.3 58.5 360.0 58 361.7 56.9 363.3 55.3 365.0 53.2 366.7 50.9 368.3 48.3 370.0 45.6 red
text 266.0 43 "v_{out}" right size=7
text 384.0 43 "only ac" left size=6.8
:::

**Coupling capacitor:** it passes ac and blocks dc. For ac it must act as a short: **X_{C} < 0.1 R** at the lowest frequency, where R is the total resistance in series with C. For dc it is open.

**Working:** the ac source moves the base voltage a little above and below 0.7 V. The base current changes, and the collector current changes β times more. This ac current flows through R_{C} and gives a **large ac voltage** on the collector. When i_{C} rises, the collector voltage falls: the output is **inverted (180°)**. C_{2} takes the dc away, so the load gets only ac.

**Voltage gain: A_{v} = v_{out}/v_{in}**. The Q point still depends on β_{dc}, so this circuit is only used to explain amplification.

:::note Example 6 (coupling capacitor)
An amplifier works from 20 Hz to 20 kHz. The resistance in series with the capacitor is 2 kΩ. Find C.
X_{C} must be below 200 Ω at 20 Hz: C = 1/(2π × 20 × 200) = **39.8 µF** (choose 47 µF).
:::

# 1.7 Emitter-Biased Amplifier

The Q point of VDB and TSEB is stable, so amplifiers use these circuits.

:::fig Common-emitter amplifier with voltage divider bias and its ac equivalent
type: draw
size: 460 162
circle 169.0 83.6 14.5 thin fill=cream
line 154.0 83.6 164.0 83.6 navy
line 164.0 75.6 164.0 91.6 thick
line 164.0 87.6 176.0 94.6 navy
arrow 164.0 79.6 176.0 72.6 navy
line 170.0 145.6 182.0 145.6 thick
text 176.0 150 "+V_{CC}" center bold size=7.2
pline 12.0 83.6 12.0 68.6 navy
pline 12.0 50.6 12.0 35.6 navy
circle 12.0 59.6 9 fill=white
pline 7.0 59.6 7.6 60.7 8.2 61.7 8.9 62.4 9.5 62.6 10.1 62.4 10.8 61.7 11.4 60.7 12.0 59.6 12.6 58.5 13.2 57.5 13.9 56.8 14.5 56.6 15.1 56.8 15.8 57.5 16.4 58.5 17.0 59.6 navy
text 5.6 69.6 "+" center bold size=7.6
text 29.0 57 "v_{g}" left size=7.2
pline 12.0 83.6 17.0 83.6 19.2 87.2 23.5 80 27.8 87.2 32.2 80 36.5 87.2 40.8 80 43.0 83.6 48.0 83.6 navy
text 30.0 91 "R_{G}" center size=7.2
pline 48.0 83.6 67.0 83.6 navy
pline 71.0 83.6 90.0 83.6 navy
pline 67.0 75.6 67.0 91.6 thick
pline 71.0 75.6 71.0 91.6 thick
text 69.0 95 "C_{1}" center size=7.2
pline 90.0 83.6 154.0 83.6 navy
dot 90.0 83.6
pline 90.0 145.6 90.0 127.6 93.6 125.4 86.4 121.1 93.6 116.8 86.4 112.4 93.6 108.1 86.4 103.8 90.0 101.6 90.0 83.6 navy
text 78.0 112 "R_{1}" right size=7.2
pline 90.0 83.6 90.0 72.6 93.6 70.4 86.4 66.1 93.6 61.8 86.4 57.4 93.6 53.1 86.4 48.8 90.0 46.6 90.0 35.6 navy
text 78.0 57 "R_{2}" right size=7.2
pline 90.0 145.6 176.0 145.6 navy
dot 176.0 145.6
pline 176.0 145.6 176.0 143.6 179.6 141.4 172.4 137.1 179.6 132.8 172.4 128.4 179.6 124.1 172.4 119.8 176.0 117.6 176.0 115.6 navy
text 164.0 128 "R_{C}" right size=7.2
pline 176.0 115.6 176.0 94.6 navy
dot 176.0 115.6
pline 176.0 72.6 176.0 67.1 179.6 64.9 172.4 60.6 179.6 56.3 172.4 51.9 179.6 47.6 172.4 43.3 176.0 41.1 176.0 35.6 navy
text 164.0 51.5 "R_{E}" right size=7.2
line 5.0 29.6 19.0 29.6 navy
line 7.5 26.6 16.5 26.6 navy
line 10.0 23.6 14.0 23.6 navy
line 12.0 35.6 12.0 29.6 navy
line 83.0 29.6 97.0 29.6 navy
line 85.5 26.6 94.5 26.6 navy
line 88.0 23.6 92.0 23.6 navy
line 90.0 35.6 90.0 29.6 navy
line 169.0 29.6 183.0 29.6 navy
line 171.5 26.6 180.5 26.6 navy
line 174.0 23.6 178.0 23.6 navy
line 176.0 35.6 176.0 29.6 navy
pline 176.0 115.6 199.0 115.6 navy
pline 203.0 115.6 226.0 115.6 navy
pline 199.0 107.6 199.0 123.6 thick
pline 203.0 107.6 203.0 123.6 thick
text 201.0 127 "C_{2}" center size=7.2
pline 226.0 115.6 226.0 88.6 229.6 86.4 222.4 82.1 229.6 77.8 222.4 73.4 229.6 69.1 222.4 64.8 226.0 62.6 226.0 35.6 navy
text 238.0 73 "R_{L}" left size=7.2
line 219.0 29.6 233.0 29.6 navy
line 221.5 26.6 230.5 26.6 navy
line 224.0 23.6 228.0 23.6 navy
line 226.0 35.6 226.0 29.6 navy
pline 176.0 69.6 204.0 69.6 navy
pline 204.0 69.6 204.0 54.6 navy
pline 204.0 50.6 204.0 35.6 navy
pline 196.0 54.6 212.0 54.6 thick
pline 196.0 50.6 212.0 50.6 thick
text 219.0 50 "C_{E}" left size=7.2
line 204.0 35.6 204.0 29.6 navy
line 197.0 29.6 211.0 29.6 navy
line 199.5 26.6 208.5 26.6 navy
line 202.0 23.6 206.0 23.6 navy
dot 176.0 69.6
text 126.0 7 "amplifier with voltage divider bias" center bold size=7
circle 411.0 87.6 14.5 thin fill=cream
line 396.0 87.6 406.0 87.6 navy
line 406.0 79.6 406.0 95.6 thick
line 406.0 91.6 418.0 98.6 navy
arrow 406.0 83.6 418.0 76.6 navy
pline 350.0 87.6 350.0 74.6 353.6 72.4 346.4 68.1 353.6 63.8 346.4 59.4 353.6 55.1 346.4 50.8 350.0 48.6 350.0 35.6 navy
text 338.0 59 "R_{1}∥R_{2}" right size=7.2
pline 308.0 87.6 396.0 87.6 navy
dot 350.0 87.6
pline 418.0 76.6 418.0 35.6 navy
line 411.0 29.6 425.0 29.6 navy
line 413.5 26.6 422.5 26.6 navy
line 416.0 23.6 420.0 23.6 navy
line 418.0 35.6 418.0 29.6 navy
line 343.0 29.6 357.0 29.6 navy
line 345.5 26.6 354.5 26.6 navy
line 348.0 23.6 352.0 23.6 navy
line 350.0 35.6 350.0 29.6 navy
pline 418.0 98.6 418.0 111.6 440.0 111.6 navy
pline 440.0 111.6 440.0 86.6 443.6 84.4 436.4 80.1 443.6 75.8 436.4 71.4 443.6 67.1 436.4 62.8 440.0 60.6 440.0 35.6 navy
text 452.0 71 "r_{c}" left size=7.2
line 440.0 35.6 440.0 29.6 navy
line 433.0 29.6 447.0 29.6 navy
line 435.5 26.6 444.5 26.6 navy
line 438.0 23.6 442.0 23.6 navy
text 308.0 91 "v_{b}" center size=7.2
text 378.0 7 "ac equivalent" center bold size=7
:::

**Bypass capacitor C_{E}:** it connects the emitter to ground for ac (**ac ground**), but it does not change the dc bias. Without it a part of the ac voltage is lost across R_{E} and the gain becomes small. Condition: X_{C} < 0.1 R, with R the small resistance seen by C_{E}. So C_{E} is the largest capacitor of the circuit.

- **VDB amplifier:** v_{g} is coupled to the base by C_{1}. The amplified and inverted signal appears at the collector and is coupled to R_{L} by C_{2}.
- **TSEB amplifier:** the same with R_{B} in place of the divider and the supply −V_{EE} below R_{E}.

# 1.8 Small-Signal Operation, AC Beta and AC Emitter Resistance

:::fig Small-signal operation on the emitter diode curve
type: draw
size: 460 142.4
arrow 80.0 25 210.0 25 navy
arrow 80.0 25 80.0 135 navy
text 210.0 13.4 "V_{BE}" right size=7
text 84.0 130.4 "I_{E}" left size=7
pline 80.0 25 82.0 25 84.0 25.1 86.0 25.1 88.0 25.2 90.0 25.2 92.0 25.3 94.0 25.4 96.0 25.4 98.0 25.5 100.0 25.6 102.0 25.7 104.0 25.8 106.0 25.9 108.0 26.1 110.0 26.2 112.0 26.4 114.0 26.5 116.0 26.7 118.0 26.9 120.0 27.2 122.0 27.4 124.0 27.7 126.0 28 128.0 28.3 130.0 28.7 132.0 29 134.0 29.5 136.0 29.9 138.0 30.4 140.0 31 142.0 31.6 144.0 32.3 146.0 33 148.0 33.8 150.0 34.7 152.0 35.7 154.0 36.7 156.0 37.9 158.0 39.1 160.0 40.5 162.0 42 164.0 43.7 166.0 45.5 168.0 47.5 170.0 49.7 172.0 52.1 174.0 54.7 176.0 57.6 178.0 60.7 180.0 64.1 182.0 67.9 184.0 72 186.0 76.5 188.0 81.5 190.0 86.9 192.0 92.8 194.0 99.3 196.0 106.4 198.0 114.2 200.0 122.7 red
dot 184.0 72
text 177.0 72.4 "Q" right bold size=7.4
line 179.0 9 179.0 62.4 cons
line 179.0 62.4 252.0 62.4 cons
line 189.0 9 189.0 84.1 cons
line 189.0 84.1 252.0 84.1 cons
pline 184.0 21 185.3 20.4 186.5 19.8 187.5 19.2 188.3 18.7 188.8 18.1 189.0 17.5 188.8 16.9 188.3 16.3 187.5 15.8 186.5 15.2 185.3 14.6 184.0 14 182.7 13.4 181.5 12.8 180.5 12.2 179.7 11.7 179.2 11.1 179.0 10.5 179.2 9.9 179.7 9.3 180.5 8.8 181.5 8.2 182.7 7.6 184.0 7 blue
pline 226.0 72 227.1 74.8 228.2 77.4 229.2 79.7 230.3 81.4 231.4 82.5 232.5 82.9 233.6 82.5 234.7 81.4 235.8 79.7 236.8 77.4 237.9 74.8 239.0 72 240.1 69.2 241.2 66.6 242.2 64.3 243.3 62.6 244.4 61.5 245.5 61.1 246.6 61.5 247.7 62.6 248.8 64.3 249.8 66.6 250.9 69.2 252.0 72 blue
text 258.0 69.4 "i_{e}: less than 10 % of I_{EQ}" left size=7
text 174.0 8.4 "v_{be}" right size=7
:::

The curve of the emitter diode is not straight. A large signal is **distorted**: the upper half of i_{e} is stretched. For a small signal the used part of the curve is almost a straight line.

**10 percent rule:** **i_{e(pp)} < 0.1 I_{EQ}**. Then the amplifier is a **small-signal amplifier** and the distortion is small. Three ways to reduce distortion: smaller signal, larger emitter current, or a resistor in the emitter (swamping).

**AC beta:** the ratio of the ac currents.

**β_{dc} = I_{C}/I_{B}, β_{ac} = i_{c}/i_{b}**

β_{dc} belongs to a point of the I_{C}-I_{B} curve and β_{ac} to its slope there. On data sheets they are h_{FE} and h_{fe}.

**AC resistance of the emitter diode:** r′_{e} = v_{be}/i_{e}. The current of a diode is I = I_{S}e^{qV/kT}. The derivative is dI/dV = I/(kT/q), and kT/q ≈ 25 mV at 25 °C. So

**r′_{e} = 25 mV/I_{E}**

It depends only on the dc current, not on the size or the type of the transistor.

:::note Example 7 (10 percent rule and r′_{e})
A transistor has I_{EQ} = 2 mA. How large may i_{e} be for small-signal operation? Find r′_{e} and the largest v_{be}.
i_{e(pp)} < 0.1 × 2 mA = **0.2 mA**. r′_{e} = 25 mV/2 mA = **12.5 Ω**. v_{be(pp)} = 0.2 mA × 12.5 Ω = **2.5 mV**.
:::

# 1.9 Two Transistor Models and Analysis of an Amplifier

:::fig T model and π model of a transistor
type: draw
size: 460 144
text 36.0 77 "base" right size=7
pline 40.0 77.6 82.0 77.6 navy
pline 82.0 121.6 82.0 108.6 navy
pline 82.0 90.6 82.0 77.6 navy
circle 82.0 99.6 9 fill=white
arrow 82.0 105.6 82.0 93 navy
text 68.0 97 "i_{c}" right size=7.2
pline 82.0 121.6 82.0 127.6 navy
text 82.0 132 "collector" center size=7
pline 82.0 77.6 82.0 68.6 85.6 66.4 78.4 62.1 85.6 57.8 78.4 53.4 85.6 49.1 78.4 44.8 82.0 42.6 82.0 33.6 navy
text 94.0 53 "r′_{e}" left size=7.2
text 82.0 23 "emitter" center size=7
dot 82.0 77.6
text 72.0 7 "T model" center bold size=7
pline 186.0 105.6 236.0 105.6 navy
pline 236.0 105.6 236.0 85.6 239.6 83.4 232.4 79.1 239.6 74.8 232.4 70.4 239.6 66.1 232.4 61.8 236.0 59.6 236.0 39.6 navy
text 248.0 70 "β r′_{e}" left size=7.2
pline 236.0 39.6 306.0 39.6 navy
pline 306.0 105.6 306.0 81.6 navy
pline 306.0 63.6 306.0 39.6 navy
circle 306.0 72.6 9 fill=white
arrow 306.0 78.6 306.0 66 navy
text 320.0 70 "i_{c} = β i_{b}" left size=7.2
pline 306.0 105.6 356.0 105.6 navy
text 182.0 103 "base" right size=7
text 360.0 103 "collector" left size=7
pline 271.0 39.6 271.0 29.6 navy
text 271.0 20 "emitter" center size=7
dot 271.0 39.6
text 271.0 7 "π model" center bold size=7
arrow 202.0 110.6 218.0 110.6 red
text 210.0 115 "i_{b}" center size=7
:::

**T model (Ebers-Moll):** the emitter diode is the resistance r′_{e} and the collector is a current source. With i_{e} ≈ i_{c} = βi_{b}: v_{be} = i_{e}r′_{e}, so the input impedance of the base is

**z_{in(base)} = v_{be}/i_{b} = β r′_{e}**

**π model:** the impedance βr′_{e} is drawn directly between base and emitter. The input is easier to see. Both models give the same results.

## 1.9.1 Analysis of an amplifier
1. **DC equivalent circuit:** open all capacitors. Find the dc currents and voltages.
2. **AC equivalent circuit:** short all capacitors and all dc supplies (V_{CC} is an ac ground).
3. Replace the transistor by its T or π model with r′_{e} = 25 mV/I_{E}.
4. Calculate z_{in}, A_{v} and z_{out}.

For the VDB amplifier: input side **R_{1}∥R_{2}∥βr′_{e}**; output side the current source with **r_{c} = R_{C}∥R_{L}**.

# 1.10 H Parameters and Their Relation to R Parameters

Data sheets describe a transistor by four **hybrid parameters** (units: Ω, none, none, S). For the common-emitter circuit:

**v_{be} = h_{ie}i_{b} + h_{re}v_{ce}**, **i_{c} = h_{fe}i_{b} + h_{oe}v_{ce}**

:::fig h-parameter model of the common-emitter circuit
type: draw
size: 460 97
text 76.0 73 "base" right size=7
pline 80.0 75.6 100.0 75.6 navy
pline 100.0 75.6 120.0 75.6 122.2 79.2 126.5 72 130.8 79.2 135.2 72 139.5 79.2 143.8 72 146.0 75.6 166.0 75.6 navy
text 133.0 84 "h_{ie}" center size=7.2
pline 166.0 75.6 180.0 75.6 navy
pline 180.0 75.6 180.0 51.6 navy
pline 180.0 33.6 180.0 9.6 navy
poly 180.0 52.6 189.0 42.6 180.0 32.6 171.0 42.6 fill=white
text 180.0 44 "+" center bold size=7.6
text 180.0 35.8 "−" center bold size=7.6
text 194.0 40 "h_{re} v_{ce}" left size=7.2
pline 80.0 9.6 370.0 9.6 navy
text 76.0 7 "emitter" right size=7
pline 270.0 75.6 270.0 51.6 navy
pline 270.0 33.6 270.0 9.6 navy
poly 270.0 52.6 279.0 42.6 270.0 32.6 261.0 42.6 fill=white
arrow 270.0 48.6 270.0 36 navy
text 284.0 40 "h_{fe} i_{b}" left size=7.2
pline 270.0 75.6 370.0 75.6 navy
pline 332.0 75.6 332.0 55.6 335.6 53.4 328.4 49.1 335.6 44.8 328.4 40.4 335.6 36.1 328.4 31.8 332.0 29.6 332.0 9.6 navy
text 344.0 40 "1/h_{oe}" left size=7.2
text 374.0 73 "collector" left size=7
dot 332.0 75.6
dot 332.0 9.6
dot 270.0 9.6
arrow 82.0 80.6 96.0 80.6 red
text 89.0 85 "i_{b}" center size=7
arrow 366.0 80.6 352.0 80.6 red
text 359.0 85 "i_{c}" center size=7
text 74.0 40 "v_{be}" center size=7
text 376.0 40 "v_{ce}" center size=7
:::

| Parameter | Meaning | Condition | Typical value |
|---|---|---|---|
| **h_{ie}** = v_{be}/i_{b} | Input impedance | Output shorted | 1 to 4 kΩ |
| **h_{fe}** = i_{c}/i_{b} | Current gain | Output shorted | 50 to 300 |
| **h_{re}** = v_{be}/v_{ce} | Reverse voltage ratio | Input open | 10^{−4} |
| **h_{oe}** = i_{c}/v_{ce} | Output admittance | Input open | 5 to 50 µS |

**Relations between r and h parameters:**

| r parameter | From h parameters |
|---|---|
| **β_{ac}** | h_{fe} |
| **α_{ac}** | h_{fe}/(1 + h_{fe}) |
| **r′_{e}** | h_{re}/h_{oe}; approximately h_{ie}/h_{fe} |
| **r′_{c}** | (1 + h_{re})/h_{oe} ≈ 1/h_{oe} |
| **r′_{b}** | h_{ie} − (h_{re}/h_{oe})(1 + h_{fe}) |

The other way round: h_{fe} = β, h_{ie} ≈ r′_{b} + (1 + β)r′_{e}.

:::note Example 8 (h to r parameters)
h_{ie} = 3.2 kΩ, h_{fe} = 120, h_{re} = 2 × 10^{−4}, h_{oe} = 8 µS. Find the r parameters.
β = **120**. α = 120/121 = **0.992**. r′_{e} = 2 × 10^{−4}/8 × 10^{−6} = **25 Ω**. r′_{c} = 1.0002/8 µS = **125 kΩ**.
r′_{b} = 3200 − 25 × 121 = **175 Ω**.
:::

# 1.11 Voltage Gain

In the ac equivalent circuit the collector current flows through **r_{c} = R_{C}∥R_{L}**, and the input voltage is v_{in} = i_{e}r′_{e}:

**A_{v} = v_{out}/v_{in} = i_{c}r_{c}/(i_{e}r′_{e}) = r_{c}/r′_{e}**

With the π model: v_{in} = i_{b}βr′_{e} and v_{out} = βi_{b}r_{c}, so A_{v} is the same. The output is inverted, therefore the gain is often written as **−r_{c}/r′_{e}**.

The gain does not depend on β. It grows with the dc emitter current (r′_{e} becomes smaller).

:::note Example 9 (voltage gain of a CE amplifier)
A VDB amplifier has I_{E} = 1.10 mA, R_{C} = 3.6 kΩ and a load R_{L} = 10 kΩ. Find the gain and the output for v_{in} = 1 mV.
r′_{e} = 25/1.10 = 22.7 Ω. r_{c} = 3.6∥10 = 2.65 kΩ. A_{v} = 2650/22.7 = **117**. v_{out} = **117 mV** (inverted).
:::

# 1.12 Loading Effect of the Input Impedance

:::fig Loading: the input impedance forms a voltage divider with the source
type: draw
size: 460 117.4
pline 50.0 85 50.0 63 navy
pline 50.0 45 50.0 23 navy
circle 50.0 54 9 fill=white
pline 45.0 54 45.6 55.1 46.2 56.1 46.9 56.8 47.5 57 48.1 56.8 48.8 56.1 49.4 55.1 50.0 54 50.6 52.9 51.2 51.9 51.9 51.2 52.5 51 53.1 51.2 53.8 51.9 54.4 52.9 55.0 54 navy
text 43.6 64 "+" center bold size=7.6
text 67.0 51.4 "v_{g}" left size=7.2
pline 50.0 85 68.0 85 70.2 88.6 74.5 81.4 78.8 88.6 83.2 81.4 87.5 88.6 91.8 81.4 94.0 85 112.0 85 navy
text 81.0 92.4 "R_{G}" center size=7.2
pline 112.0 85 170.0 85 navy
pline 170.0 85 170.0 67 173.6 64.8 166.4 60.5 173.6 56.2 166.4 51.8 173.6 47.5 166.4 43.2 170.0 41 170.0 23 navy
text 182.0 51.4 "z_{in}" left size=7.2
pline 50.0 23 170.0 23 navy
line 105.0 17 119.0 17 navy
line 107.5 14 116.5 14 navy
line 110.0 11 114.0 11 navy
line 112.0 23 112.0 17 navy
dot 170.0 85
text 170.0 90.4 "v_{in}" center size=7.2
pline 250.0 85 250.0 63 navy
pline 250.0 45 250.0 23 navy
poly 250.0 64 259.0 54 250.0 44 241.0 54 fill=white
text 250.0 55.4 "+" center bold size=7.6
text 250.0 47.2 "−" center bold size=7.6
text 264.0 51.4 "A_{v} v_{in}" left size=7.2
pline 250.0 85 272.0 85 274.2 88.6 278.5 81.4 282.8 88.6 287.2 81.4 291.5 88.6 295.8 81.4 298.0 85 320.0 85 navy
text 285.0 92.4 "R_{C}" center size=7.2
pline 320.0 85 360.0 85 navy
pline 360.0 85 360.0 67 363.6 64.8 356.4 60.5 363.6 56.2 356.4 51.8 363.6 47.5 356.4 43.2 360.0 41 360.0 23 navy
text 372.0 51.4 "R_{L}" left size=7.2
pline 250.0 23 360.0 23 navy
line 305.0 23 305.0 17 navy
line 298.0 17 312.0 17 navy
line 300.5 14 309.5 14 navy
line 303.0 11 307.0 11 navy
text 360.0 90.4 "v_{out}" center size=7.2
dot 360.0 85
pline 142.0 7 142.0 101 338.0 101 338.0 7 142.0 7 dash
text 240.0 105.4 "amplifier" center size=7
:::

A real source has an internal resistance R_{G}. Together with the input impedance of the stage it forms a voltage divider. A part of the source voltage is lost across R_{G}:

**z_{in(stage)} = R_{1}∥R_{2}∥βr′_{e}**

**v_{in} = v_{g} z_{in}/(R_{G} + z_{in})**

If R_{G} < 0.01 z_{in(stage)}, the loss is below 1 % (**stiff source**). In an amplifier with several stages the z_{in} of the next stage loads the collector of the stage before it: r_{c} = R_{C}∥z_{in(next)}.

:::note Example 10 (loading by the input impedance)
An amplifier has R_{1} = 10 kΩ, R_{2} = 2.2 kΩ, r′_{e} = 22.7 Ω, A_{v} = 117, β = 200 and a source with v_{g} = 1 mV and R_{G} = 600 Ω. Find v_{in} and v_{out}.
βr′_{e} = 200 × 22.7 = 4.53 kΩ. z_{in} = 10∥2.2∥4.53 = 1.29 kΩ.
v_{in} = 1 mV × 1290/(600 + 1290) = **0.683 mV**. v_{out} = 117 × 0.683 = **79.7 mV** (without loading 117 mV).
:::

# 1.13 CC Amplifier (Emitter Follower)

:::fig Common-collector amplifier (emitter follower) and its output circuit
type: draw
size: 460 156
circle 175.0 83.6 14.5 thin fill=cream
line 160.0 83.6 170.0 83.6 navy
line 170.0 75.6 170.0 91.6 thick
line 170.0 87.6 182.0 94.6 navy
arrow 170.0 79.6 182.0 72.6 navy
line 176.0 139.6 188.0 139.6 thick
text 182.0 144 "+V_{CC}" center bold size=7.2
pline 18.0 83.6 18.0 68.6 navy
pline 18.0 50.6 18.0 35.6 navy
circle 18.0 59.6 9 fill=white
pline 13.0 59.6 13.6 60.7 14.2 61.7 14.9 62.4 15.5 62.6 16.1 62.4 16.8 61.7 17.4 60.7 18.0 59.6 18.6 58.5 19.2 57.5 19.9 56.8 20.5 56.6 21.1 56.8 21.8 57.5 22.4 58.5 23.0 59.6 navy
text 11.6 69.6 "+" center bold size=7.6
text 35.0 57 "v_{g}" left size=7.2
pline 18.0 83.6 23.0 83.6 25.2 87.2 29.5 80 33.8 87.2 38.2 80 42.5 87.2 46.8 80 49.0 83.6 54.0 83.6 navy
text 36.0 91 "R_{G}" center size=7.2
pline 54.0 83.6 73.0 83.6 navy
pline 77.0 83.6 96.0 83.6 navy
pline 73.0 75.6 73.0 91.6 thick
pline 77.0 75.6 77.0 91.6 thick
text 75.0 95 "C_{1}" center size=7.2
pline 96.0 83.6 160.0 83.6 navy
dot 96.0 83.6
pline 96.0 139.6 96.0 124.6 99.6 122.4 92.4 118.1 99.6 113.8 92.4 109.4 99.6 105.1 92.4 100.8 96.0 98.6 96.0 83.6 navy
text 84.0 109 "R_{1}" right size=7.2
pline 96.0 83.6 96.0 72.6 99.6 70.4 92.4 66.1 99.6 61.8 92.4 57.4 99.6 53.1 92.4 48.8 96.0 46.6 96.0 35.6 navy
text 84.0 57 "R_{2}" right size=7.2
pline 96.0 139.6 182.0 139.6 182.0 94.6 navy
dot 182.0 139.6
pline 182.0 72.6 182.0 67.1 185.6 64.9 178.4 60.6 185.6 56.3 178.4 51.9 185.6 47.6 178.4 43.3 182.0 41.1 182.0 35.6 navy
text 170.0 51.5 "R_{E}" right size=7.2
line 11.0 29.6 25.0 29.6 navy
line 13.5 26.6 22.5 26.6 navy
line 16.0 23.6 20.0 23.6 navy
line 18.0 35.6 18.0 29.6 navy
line 89.0 29.6 103.0 29.6 navy
line 91.5 26.6 100.5 26.6 navy
line 94.0 23.6 98.0 23.6 navy
line 96.0 35.6 96.0 29.6 navy
line 175.0 29.6 189.0 29.6 navy
line 177.5 26.6 186.5 26.6 navy
line 180.0 23.6 184.0 23.6 navy
line 182.0 35.6 182.0 29.6 navy
pline 182.0 72.6 196.0 72.6 navy
pline 196.0 72.6 215.0 72.6 navy
pline 219.0 72.6 238.0 72.6 navy
pline 215.0 64.6 215.0 80.6 thick
pline 219.0 64.6 219.0 80.6 thick
text 217.0 84 "C_{2}" center size=7.2
pline 238.0 72.6 238.0 65.1 241.6 63.3 234.4 59.6 241.6 55.9 234.4 52.3 241.6 48.6 234.4 44.9 238.0 43.1 238.0 35.6 navy
text 250.0 51.5 "R_{L}" left size=7.2
line 238.0 35.6 238.0 29.6 navy
line 231.0 29.6 245.0 29.6 navy
line 233.5 26.6 242.5 26.6 navy
line 236.0 23.6 240.0 23.6 navy
dot 182.0 72.6
text 128.0 7 "emitter follower" center bold size=7
pline 312.0 91.6 312.0 72.6 navy
pline 312.0 54.6 312.0 35.6 navy
circle 312.0 63.6 9 fill=white
pline 307.0 63.6 307.6 64.7 308.2 65.7 308.9 66.4 309.5 66.6 310.1 66.4 310.8 65.7 311.4 64.7 312.0 63.6 312.6 62.5 313.2 61.5 313.9 60.8 314.5 60.6 315.1 60.8 315.8 61.5 316.4 62.5 317.0 63.6 navy
text 305.6 73.6 "+" center bold size=7.6
text 329.0 61 "v_{g}" left size=7.2
pline 312.0 91.6 326.0 91.6 328.2 95.2 332.5 88 336.8 95.2 341.2 88 345.5 95.2 349.8 88 352.0 91.6 366.0 91.6 navy
text 339.0 101 "(R_{G}∥R_{1}∥R_{2})/β" center size=7.2
pline 366.0 91.6 378.0 91.6 380.0 95.2 384.0 88 388.0 95.2 392.0 88 396.0 95.2 400.0 88 402.0 91.6 414.0 91.6 navy
text 390.0 101 "r′_{e}" center size=7.2
pline 414.0 91.6 414.0 76.6 417.6 74.4 410.4 70.1 417.6 65.8 410.4 61.4 417.6 57.1 410.4 52.8 414.0 50.6 414.0 35.6 navy
text 426.0 61 "r_{e}" left size=7.2
pline 312.0 35.6 414.0 35.6 navy
line 366.0 35.6 366.0 29.6 navy
line 359.0 29.6 373.0 29.6 navy
line 361.5 26.6 370.5 26.6 navy
line 364.0 23.6 368.0 23.6 navy
dot 414.0 91.6
pline 414.0 91.6 434.0 91.6 navy
text 438.0 89 "v_{out}" left size=7
text 368.0 7 "seen from the emitter" center bold size=7
:::

In a **common-collector amplifier** the collector is ac ground, the input goes to the base and the **output is taken from the emitter**. The emitter voltage follows the base voltage: **no inversion**.

- **AC emitter resistance:** r_{e} = R_{E}∥R_{L}
- **Voltage gain:** A_{v} = i_{e}r_{e}/[i_{e}(r_{e} + r′_{e})] = **r_{e}/(r_{e} + r′_{e}) ≈ 1**
- **Input impedance of the base:** **z_{in(base)} = β(r_{e} + r′_{e})**, very high
- **Input impedance of the stage:** R_{1}∥R_{2}∥β(r_{e} + r′_{e})
- **Current gain and power gain** are high (about β)

**Uses:** **buffer** between a source with high resistance and a small load; last stage of amplifiers; less distortion, because r_{e} swamps the emitter diode.

# 1.14 Output Impedance of the CC Amplifier

The output impedance is the Thevenin impedance seen by the load. In a CE amplifier it is **z_{out} = R_{C}**. In a CC amplifier the resistance of the base circuit is seen from the emitter **divided by β**:

**z_{out} = R_{E} ∥ [r′_{e} + (R_{G}∥R_{1}∥R_{2})/β]**

R_{E} is much larger than the bracket, so z_{out} ≈ r′_{e} + (R_{G}∥R_{1}∥R_{2})/β. It is very small (some ohms to 50 Ω). So the emitter follower can drive small loads without loss of voltage: it **transforms impedances**, like a transformer, but with power gain.

:::note Example 11 (emitter follower)
V_{CC} = 10 V, R_{1} = R_{2} = 10 kΩ, R_{E} = 4.3 kΩ, R_{L} = 10 kΩ, R_{G} = 600 Ω, β = 200. Find A_{v}, z_{in} and z_{out}.
V_{B} = 5 V, V_{E} = 4.3 V, I_{E} = 1 mA, r′_{e} = 25 Ω. r_{e} = 4.3∥10 = 3.01 kΩ. A_{v} = 3010/3035 = **0.992**.
z_{in(base)} = 200 × 3035 = 607 kΩ. z_{in} = 10∥10∥607 = **4.96 kΩ**.
z_{out} = 4300∥(25 + 536/200) = 4300∥27.7 = **27.5 Ω**.
:::

| | CE | CC |
|---|---|---|
| Voltage gain | High, inverted | About 1, not inverted |
| Input impedance | Medium | High |
| Output impedance | R_{C} (high) | Very low |
| Use | Voltage amplifier | Buffer, power output |

# 1.15 Practice (with answers)

:::panel
1. Why is base bias not used in amplifiers? (**Q point changes with β_{dc}**)
2. Which quantity is fixed in voltage divider bias? (**Emitter current**)
3. When is a voltage divider stiff? (**R_{1}∥R_{2} below 0.01 β_{dc}R_{E}**)
4. What are the ends of the load line of VDB? (**V_{CC}/(R_{C} + R_{E}) and V_{CC}**)
5. Where should the Q point lie for the largest swing? (**Near the middle of the load line**)
6. What is the emitter voltage in two-supply emitter bias? (**About −0.7 V**)
7. Which bias can never drive the transistor into saturation? (**Collector-feedback bias**)
8. Which rule gives the size of a coupling capacitor? (**X_{C} < 0.1 R at the lowest frequency**)
9. What does the bypass capacitor do? (**It makes the emitter an ac ground**)
10. How large is the phase shift of a CE amplifier? (**180°**)
11. What is r′_{e} at an emitter current of 1 mA? (**25 Ω**)
12. State the 10 percent rule. (**i_{e(pp)} below 0.1 I_{EQ}**)
13. What becomes of V_{CC} in the ac equivalent circuit? (**It becomes ground**)
14. What is the unit of h_{oe}? (**Siemens**)
:::

# 1.16 Quick Revision

:::panel
**VDB:** V_{B} = V_{CC}R_{2}/(R_{1} + R_{2}); V_{E} = V_{B} − 0.7; I_{E} = V_{E}/R_{E}; V_{C} = V_{CC} − I_{C}R_{C}; independent of β_{dc}.
**Accurate:** I_{E} = (V_{TH} − V_{BE})/(R_{E} + R_{TH}/β_{dc}); stiff divider: R_{TH} < 0.01 β_{dc}R_{E}.
**Load line:** I_{C(sat)} = V_{CC}/(R_{C} + R_{E}), V_{CE(cut)} = V_{CC}; design V_{E} = 0.1V_{CC}, R_{C} = 4R_{E}.
**TSEB:** V_{B} ≈ 0; I_{E} = (V_{EE} − 0.7)/R_{E}; V_{CE} = V_{C} + 0.7 V.
**Other bias:** base, emitter-feedback, collector-feedback (R_{B} = β_{dc}R_{C} for the middle), both; PNP: all reversed.
**Capacitors:** dc open, ac short; X_{C} < 0.1R at the lowest frequency.
**CE amplifier:** coupling capacitors, bypass capacitor (emitter = ac ground), output inverted.
**Small signal:** i_{e(pp)} < 0.1I_{EQ}; β_{ac} = i_{c}/i_{b}; r′_{e} = 25 mV/I_{E}.
**Models:** T (r′_{e}) and π (βr′_{e}); z_{in(base)} = βr′_{e}; ac equivalent: capacitors and supplies shorted.
**h parameters:** h_{ie}, h_{re}, h_{fe}, h_{oe}; β = h_{fe}; r′_{e} = h_{re}/h_{oe}; r′_{c} = (1 + h_{re})/h_{oe}.
**CE gain:** A_{v} = r_{c}/r′_{e}, r_{c} = R_{C}∥R_{L}.
**Loading:** v_{in} = v_{g}z_{in}/(R_{G} + z_{in}); z_{in} = R_{1}∥R_{2}∥βr′_{e}.
**CC amplifier:** A_{v} = r_{e}/(r_{e} + r′_{e}) ≈ 1; z_{in(base)} = β(r_{e} + r′_{e}); buffer.
**z_{out}(CC)** = R_{E}∥[r′_{e} + (R_{G}∥R_{1}∥R_{2})/β]; CE: R_{C}.
:::

# 1.17 Important Exam Questions

:::panel
1. Explain voltage divider bias with a neat circuit. Why is it independent of β_{dc}?
2. Explain the approximate and the accurate analysis of VDB. When is a divider stiff? Solve a numerical problem.
3. Draw the load line of VDB and locate the Q point. Write the design steps.
4. Explain two-supply emitter bias and derive the expressions for I_{E} and V_{CE}.
5. Explain the other types of bias with circuits and compare them.
6. Explain the base-biased amplifier with waveforms. What is the task of the coupling capacitors?
7. Explain the emitter-biased amplifier with VDB. What is the use of the bypass capacitor?
8. Explain small-signal operation and the 10 percent rule. Derive the formula of the ac emitter resistance.
9. Explain the T model and the π model of a transistor. Write the steps of the analysis of an amplifier.
10. Define the h parameters. Write the relations between r and h parameters.
11. Derive the expression for the voltage gain of a CE amplifier with both models.
12. Explain the loading effect of the input impedance and solve a numerical problem.
13. Explain the CC amplifier. Derive the voltage gain and the input impedance.
14. Derive the output impedance of a CC amplifier. Compare CE and CC amplifiers.
:::
