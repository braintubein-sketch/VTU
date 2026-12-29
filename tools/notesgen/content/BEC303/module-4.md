---
code: BEC303
subject: Electronic Principles and Circuits
scheme: VTU 2022 Scheme
module: 4
title: Negative Feedback and Active Filters
syllabus: Negative feedback: four types of negative feedback, VCVS voltage gain, other VCVS equations, ICVS amplifier, VCIS amplifier, ICIS amplifier (no mathematical derivation). Active filters: ideal responses, first-order stages, VCVS unity-gain second-order low-pass filters, VCVS equal-component low-pass filters, VCVS high-pass filters, MFB bandpass filters, bandstop filters.
---

# 4.1 Negative Feedback

In an amplifier with **negative feedback** a part of the output is sent back to the input **in opposite phase**. It reduces the gain, but it makes the amplifier much better.

:::fig Negative feedback and its effect on the bandwidth
type: draw
size: 460 127
circle 66.0 89.6 8 fill=white
line 60.5 84.1 71.5 95.1 navy
line 60.5 95.1 71.5 84.1 navy
pline 22.0 89.6 58.0 89.6 navy
arrow 44.0 89.6 57.0 89.6 navy
text 20.0 87 "v_{in}" right size=7.2
text 56.0 97 "+" center bold size=7.6
text 58.0 73 "−" center bold size=8
pline 74.0 89.6 106.0 89.6 navy
arrow 94.0 89.6 106.0 89.6 navy
text 90.0 95 "v_{error}" center size=6.8
poly 106.0 75.6 166.0 75.6 166.0 103.6 106.0 103.6 thin fill=blue
text 136.0 87.3 "amplifier A_{VOL}" center size=6.4
pline 166.0 89.6 214.0 89.6 navy
text 218.0 87 "v_{out}" left size=7.2
dot 192.0 89.6
pline 192.0 89.6 192.0 41.6 166.0 41.6 navy
arrow 180.0 41.6 167.0 41.6 navy
poly 106.0 27.6 166.0 27.6 166.0 55.6 106.0 55.6 thin fill=cream
text 136.0 39.2 "feedback B" center size=6.8
pline 106.0 41.6 66.0 41.6 66.0 81.6 navy
arrow 66.0 69.6 66.0 81 navy
text 84.0 31 "v_{f} = Bv_{out}" center size=6.8
text 128.0 7 "negative feedback" center bold size=7
arrow 286.0 35.6 436.0 35.6 navy
arrow 286.0 35.6 286.0 119.6 navy
text 436.0 24 "f" right size=7
text 290.0 115 "gain" left size=7
pline 286.0 103.6 312.0 103.6 320.0 101.6 412.0 39.6 blue
pline 286.0 65.6 366.0 65.6 375.0 63.6 384.0 58.1 red
text 338.0 101 "open loop A_{VOL}" left size=6.8
text 320.0 54 "closed loop A_{v}" left size=6.8
line 316.0 35.6 316.0 101.6 hidden
line 372.0 35.6 372.0 65.6 hidden
text 316.0 24 "f_{2(OL)}" center size=6.8
text 372.0 24 "f_{2(CL)}" center size=6.8
text 410.0 24 "f_{unity}" center size=6.8
text 356.0 7 "less gain, more bandwidth" center bold size=7
:::

- **A_{VOL}:** open-loop gain of the amplifier. **B:** feedback fraction v_{f}/v_{out}.
- The amplifier gets only the difference: v_{error} = v_{in} − Bv_{out}.
- **AB = A_{VOL}B** is the **loop gain**. The larger it is, the better the feedback works.

| Quality | With negative feedback |
|---|---|
| Gain | Smaller, but **stable**: it depends on resistors, not on the transistor |
| Bandwidth | **Larger** by (1 + AB) |
| Distortion | **Smaller** by (1 + AB) |
| Input and output impedance | Nearly **ideal**: very high or very low, as needed |

# 4.2 The Four Types of Negative Feedback

The input signal can be a **voltage or a current**, and the output can be a **voltage or a current**. This gives four circuits. The names say what controls what, for example **VCVS** = voltage-controlled voltage source.

| Input | Output | Circuit | z_{in} | z_{out} | Ratio | Name |
|---|---|---|---|---|---|---|
| V | V | **VCVS** | ∞ | 0 | A_{v} | Voltage amplifier |
| I | V | **ICVS** | 0 | 0 | r_{m} | Transresistance amplifier |
| V | I | **VCIS** | ∞ | ∞ | g_{m} | Transconductance amplifier |
| I | I | **ICIS** | 0 | ∞ | A_{i} | Current amplifier |

- **ICVS** is a **current-to-voltage converter**, **VCIS** is a **voltage-to-current converter**.
- A voltage input needs a high z_{in}; a current input needs a low z_{in}. A voltage output needs a low z_{out}; a current output needs a high z_{out}.

:::fig VCVS and ICVS amplifiers
type: draw
size: 460 168
poly 80.0 132.6 80.0 94.6 116.0 113.6 thin fill=blue
text 86.0 120 "+" center bold size=8
text 86.0 102 "−" center bold size=8
line 74.0 122.6 80.0 122.6 navy
line 74.0 104.6 80.0 104.6 navy
pline 74.0 122.6 54.0 122.6 navy
circle 52.0 122.6 2 thin fill=white
text 47.0 120 "v_{in}" right size=7.2
dot 130.0 113.6
pline 116.0 113.6 146.0 113.6 navy
circle 148.0 113.6 2 thin fill=white
text 154.0 111 "v_{out}" left size=7.2
pline 130.0 113.6 130.0 67.6 navy
pline 74.0 104.6 74.0 67.6 navy
pline 74.0 67.6 92.0 67.6 93.7 71.2 97.0 64 100.3 71.2 103.7 64 107.0 71.2 110.3 64 112.0 67.6 130.0 67.6 navy
text 102.0 74 "R_{f}" center size=7.2
dot 74.0 67.6
pline 74.0 67.6 74.0 60.6 77.6 59.1 70.4 56.1 77.6 53.1 70.4 50.1 77.6 47.1 70.4 44.1 74.0 42.6 74.0 35.6 navy
text 63.0 49 "R_{1}" right size=7.2
line 74.0 35.6 74.0 29.6 navy
line 67.0 29.6 81.0 29.6 navy
line 69.5 26.6 78.5 26.6 navy
line 72.0 23.6 76.0 23.6 navy
text 100.0 7 "VCVS: voltage amplifier" center bold size=7
poly 300.0 132.6 300.0 94.6 336.0 113.6 thin fill=blue
text 306.0 120 "−" center bold size=8
text 306.0 102 "+" center bold size=8
line 294.0 122.6 300.0 122.6 navy
line 294.0 104.6 300.0 104.6 navy
pline 294.0 122.6 258.0 122.6 navy
arrow 258.0 122.6 274.0 122.6 red
text 262.0 129 "i_{in}" center size=7.2
pline 294.0 104.6 286.0 104.6 286.0 95.6 navy
line 286.0 95.6 286.0 89.6 navy
line 279.0 89.6 293.0 89.6 navy
line 281.5 86.6 290.5 86.6 navy
line 284.0 83.6 288.0 83.6 navy
dot 288.0 122.6
dot 350.0 113.6
pline 288.0 122.6 288.0 149.6 navy
pline 288.0 149.6 309.0 149.6 310.7 153.2 314.0 146 317.3 153.2 320.7 146 324.0 153.2 327.3 146 329.0 149.6 350.0 149.6 navy
text 319.0 156 "R_{f}" center size=7.2
pline 350.0 149.6 350.0 113.6 navy
pline 336.0 113.6 366.0 113.6 navy
circle 368.0 113.6 2 thin fill=white
text 374.0 111 "v_{out}" left size=7.2
text 320.0 7 "ICVS: current-to-voltage converter" center bold size=7
:::

:::fig VCIS and ICIS amplifiers
type: draw
size: 460 153
poly 80.0 132.6 80.0 94.6 116.0 113.6 thin fill=blue
text 86.0 120 "+" center bold size=8
text 86.0 102 "−" center bold size=8
line 74.0 122.6 80.0 122.6 navy
line 74.0 104.6 80.0 104.6 navy
pline 74.0 122.6 54.0 122.6 navy
circle 52.0 122.6 2 thin fill=white
text 47.0 120 "v_{in}" right size=7.2
pline 116.0 113.6 136.0 113.6 136.0 67.6 navy
pline 74.0 104.6 74.0 67.6 navy
pline 74.0 67.6 95.0 67.6 96.7 71.2 100.0 64 103.3 71.2 106.7 64 110.0 71.2 113.3 64 115.0 67.6 136.0 67.6 navy
text 105.0 74 "R_{L}" center size=7.2
dot 74.0 67.6
pline 74.0 67.6 74.0 60.6 77.6 59.1 70.4 56.1 77.6 53.1 70.4 50.1 77.6 47.1 70.4 44.1 74.0 42.6 74.0 35.6 navy
text 63.0 49 "R_{1}" right size=7.2
line 74.0 35.6 74.0 29.6 navy
line 67.0 29.6 81.0 29.6 navy
line 69.5 26.6 78.5 26.6 navy
line 72.0 23.6 76.0 23.6 navy
arrow 136.0 101.6 136.0 81.6 red
text 142.0 89 "i_{out}" left size=7.2
text 100.0 7 "VCIS: voltage-to-current converter" center bold size=7
poly 300.0 144.6 300.0 106.6 336.0 125.6 thin fill=blue
text 306.0 132 "−" center bold size=8
text 306.0 114 "+" center bold size=8
line 294.0 134.6 300.0 134.6 navy
line 294.0 116.6 300.0 116.6 navy
pline 294.0 134.6 252.0 134.6 navy
arrow 252.0 134.6 268.0 134.6 red
text 256.0 141 "i_{in}" center size=7.2
pline 294.0 116.6 294.0 107.6 navy
line 294.0 107.6 294.0 101.6 navy
line 287.0 101.6 301.0 101.6 navy
line 289.5 98.6 298.5 98.6 navy
line 292.0 95.6 296.0 95.6 navy
pline 336.0 125.6 360.0 125.6 navy
pline 360.0 125.6 360.0 108.6 363.6 106.9 356.4 103.6 363.6 100.3 356.4 96.9 363.6 93.6 356.4 90.3 360.0 88.6 360.0 71.6 navy
text 372.0 96 "R_{L}" left size=7.2
dot 360.0 71.6
dot 278.0 134.6
pline 278.0 134.6 278.0 71.6 navy
pline 278.0 71.6 309.0 71.6 310.7 75.2 314.0 68 317.3 75.2 320.7 68 324.0 75.2 327.3 68 329.0 71.6 360.0 71.6 navy
text 319.0 78 "R_{2}" center size=7.2
pline 360.0 71.6 360.0 62.6 363.6 61.1 356.4 58.1 363.6 55.1 356.4 52.1 363.6 49.1 356.4 46.1 360.0 44.6 360.0 35.6 navy
text 372.0 51 "R_{1}" left size=7.2
line 360.0 35.6 360.0 29.6 navy
line 353.0 29.6 367.0 29.6 navy
line 355.5 26.6 364.5 26.6 navy
line 358.0 23.6 362.0 23.6 navy
arrow 342.0 125.6 354.0 125.6 red
text 348.0 132 "i_{out}" center size=7.2
text 320.0 7 "ICIS: current amplifier" center bold size=7
:::

# 4.3 VCVS Voltage Gain

The VCVS circuit is the **non-inverting amplifier**. The divider R_{1}, R_{f} sends back the fraction

**B = R_{1}/(R_{1} + R_{f})**

**Exact gain:** v_{out} = A_{VOL}(v_{in} − Bv_{out}), so

**A_{v} = A_{VOL}/(1 + A_{VOL}B)**

**Ideal gain:** AB is much larger than 1, so

**A_{v} = 1/B = R_{f}/R_{1} + 1**

**Error** between ideal and exact gain: **% error = 100 %/(1 + A_{VOL}B)**.

:::note Example 1 (VCVS gain)
R_{1} = 100 Ω, R_{f} = 3.9 kΩ, A_{VOL} = 100 000. Find B, the ideal and the exact gain and the error.
B = 100/4000 = **0.025**. Ideal A_{v} = **40**. AB = 2500. Exact A_{v} = 100 000/2501 = **39.98**. Error = 100/2501 = **0.04 %**.
:::

# 4.4 Other VCVS Equations

All improvements come from the factor **(1 + A_{VOL}B)**:

| Quantity | Equation |
|---|---|
| **Input impedance** | z_{in(CL)} = (1 + A_{VOL}B)R_{in} ∥ R_{CM} |
| **Output impedance** | z_{out(CL)} = R_{out}/(1 + A_{VOL}B) |
| **Total harmonic distortion** | THD_{CL} = THD_{OL}/(1 + A_{VOL}B) |
| **Bandwidth** | f_{2(CL)} = (1 + A_{VOL}B)f_{2(OL)} = f_{unity}/A_{v(CL)} |

- **Gain stability:** the open-loop gain may change from 50 000 to 200 000 with temperature or a new IC; the closed-loop gain stays nearly the same, because it is 1/B.
- **Distortion:** the feedback sends the distortion back in opposite phase, so most of it cancels.
- **Gain-bandwidth product:** A_{v(CL)} × f_{2(CL)} = f_{unity} is constant. Half the gain gives double the bandwidth.
- R_{CM} is the common-mode input resistance of the op-amp (above 100 MΩ).

:::note Example 2 (improvement by feedback)
Same amplifier, with R_{in} = 2 MΩ, R_{CM} = 200 MΩ, R_{out} = 75 Ω, THD_{OL} = 7.5 %, f_{unity} = 1 MHz.
1 + AB = 2501. z_{in} = 5002 MΩ ∥ 200 MΩ = **192 MΩ**. z_{out} = 75/2501 = **0.03 Ω**. THD = 7.5/2501 = **0.003 %**. f_{2} = 1 MHz/40 = **25 kHz**.
:::

# 4.5 ICVS Amplifier

The input current flows through R_{f}, because the op-amp input takes almost no current. The inverting input is a virtual ground:

**v_{out} = −i_{in}R_{f}**

**z_{in(CL)} = R_{f}/(1 + A_{VOL})** and **z_{out(CL)} = R_{out}/(1 + A_{VOL})**: both very small.

- **Transresistance** r_{m} = v_{out}/i_{in} = −R_{f}.
- **Inverting amplifier:** with a resistor R_{1} at the input, i_{in} = v_{in}/R_{1}, so A_{v} = −R_{f}/R_{1}.
- **Bandwidth of the inverting amplifier:** f_{2(CL)} = f_{unity}/(1 + R_{f}/R_{1}).
- **Uses:** photodiode amplifier, electronic ammeter, output of D/A converters.

:::note Example 3 (ICVS)
R_{f} = 5 kΩ, i_{in} = 0.8 mA, A_{VOL} = 100 000, R_{out} = 75 Ω. Find v_{out}, z_{in} and z_{out}.
v_{out} = −0.8 mA × 5 kΩ = **−4 V**. z_{in} = 5000/100 001 = **0.05 Ω**. z_{out} = 75/100 001 = **0.00075 Ω**.
:::

# 4.6 VCIS Amplifier

The load R_{L} takes the place of R_{f}. The input voltage appears across R_{1}, so the load current is

**i_{out} = v_{in}/R_{1}** and **g_{m} = 1/R_{1}**

- Exact value: i_{out} = v_{in}/[R_{1} + (R_{1} + R_{L})/A_{VOL}].
- The current does **not depend on R_{L}**: the circuit is a current source controlled by a voltage.
- **z_{in(CL)} = (1 + A_{VOL}B)R_{in}** and **z_{out(CL)} = (1 + A_{VOL})R_{1}**: both very large.
- **Uses:** electronic voltmeter, driving a relay coil or an LED with constant current.

:::note Example 4 (VCIS)
R_{1} = 1 kΩ, R_{L} = 2 kΩ, v_{in} = 2.5 V. Find the load current and the load power. What changes with R_{L} = 1 kΩ?
i_{out} = 2.5 V/1 kΩ = **2.5 mA**. P_{L} = (2.5 mA)^{2} × 2 kΩ = **12.5 mW**. With 1 kΩ the current stays 2.5 mA; the power is 6.25 mW.
:::

# 4.7 ICIS Amplifier

The input current flows through R_{2} and makes a voltage across it. The same voltage stands across R_{1} (one end at virtual ground), so R_{1} carries the current i_{in}R_{2}/R_{1}. The load gets both currents:

**A_{i} = i_{out}/i_{in} = R_{2}/R_{1} + 1**

- Exact value: A_{i} = A_{VOL}(R_{1} + R_{2})/(R_{L} + A_{VOL}R_{1}).
- **z_{in(CL)} = R_{2}/(1 + A_{VOL}B)**: very small. **z_{out(CL)} = (1 + A_{VOL})R_{1}**: very large. B = R_{1}/(R_{1} + R_{2}).
- The current does not depend on the load.

:::note Example 5 (ICIS)
R_{1} = 10 Ω, R_{2} = 990 Ω, i_{in} = 50 µA. Find the current gain and the load current.
A_{i} = 990/10 + 1 = **100**. i_{out} = 100 × 50 µA = **5 mA**.
:::

# 4.8 Active Filters: Ideal Responses

A **filter** passes some frequencies and stops others. **Passive filters** use R, L and C. **Active filters** use R, C and an **op-amp**: no coils, gain is possible, easy to tune, good below about 1 MHz.

:::fig Ideal (brick-wall) responses of the five filter types
type: draw
size: 460 99
arrow 6.0 33.6 84.0 33.6 navy
arrow 6.0 33.6 6.0 91.6 navy
text 84.0 22 "" right size=7
text 10.0 87 "" left size=7
text 82.0 23 "f" center size=6.8
text 10.0 87 "A" left size=6.8
pline 6.0 73.6 40.0 73.6 40.0 33.6 red
text 42.0 7 "low-pass" center bold size=7
text 40.0 23 "f_{c}" center size=6.8
arrow 98.0 33.6 176.0 33.6 navy
arrow 98.0 33.6 98.0 91.6 navy
text 176.0 22 "" right size=7
text 102.0 87 "" left size=7
text 174.0 23 "f" center size=6.8
text 102.0 87 "A" left size=6.8
pline 132.0 33.6 132.0 73.6 168.0 73.6 red
text 134.0 7 "high-pass" center bold size=7
text 132.0 23 "f_{c}" center size=6.8
arrow 190.0 33.6 268.0 33.6 navy
arrow 190.0 33.6 190.0 91.6 navy
text 268.0 22 "" right size=7
text 194.0 87 "" left size=7
text 266.0 23 "f" center size=6.8
text 194.0 87 "A" left size=6.8
pline 210.0 33.6 210.0 73.6 238.0 73.6 238.0 33.6 red
text 226.0 7 "bandpass" center bold size=7
text 210.0 23 "f_{1}" center size=6.8
text 238.0 23 "f_{2}" center size=6.8
arrow 282.0 33.6 360.0 33.6 navy
arrow 282.0 33.6 282.0 91.6 navy
text 360.0 22 "" right size=7
text 286.0 87 "" left size=7
text 358.0 23 "f" center size=6.8
text 286.0 87 "A" left size=6.8
pline 282.0 73.6 302.0 73.6 302.0 33.6 330.0 33.6 330.0 73.6 352.0 73.6 red
text 318.0 7 "bandstop" center bold size=7
text 302.0 23 "f_{1}" center size=6.8
text 330.0 23 "f_{2}" center size=6.8
arrow 374.0 33.6 452.0 33.6 navy
arrow 374.0 33.6 374.0 91.6 navy
text 452.0 22 "" right size=7
text 378.0 87 "" left size=7
text 450.0 23 "f" center size=6.8
text 378.0 87 "A" left size=6.8
pline 374.0 73.6 444.0 73.6 red
text 410.0 7 "all-pass" center bold size=7
:::

| Response | Passes |
|---|---|
| **Low-pass** | All frequencies from 0 to the cutoff frequency f_{c} |
| **High-pass** | All frequencies above f_{c} |
| **Bandpass** | Frequencies between f_{1} and f_{2} |
| **Bandstop (notch)** | All frequencies except those between f_{1} and f_{2} |
| **All-pass** | All frequencies, but it shifts the phase (**phase filter**) |

**Bandwidth BW = f_{2} − f_{1}, centre frequency f_{0} = √(f_{1}f_{2}), Q = f_{0}/BW**. Q < 1: wideband; Q > 1: narrowband.

**Real filters** have ripples, a transition region and no infinite attenuation. **Attenuation** = output at frequency f compared with the passband output, in dB. The **order n** is the number of RC circuits (poles): **roll-off = 20n dB per decade**.

| Approximation | Special property |
|---|---|
| **Butterworth** | Flattest passband |
| **Chebyshev** | Ripples in the passband, fast roll-off |
| **Inverse Chebyshev** | Flat passband, ripples in the stopband |
| **Elliptic** | Ripples in both, fastest roll-off |
| **Bessel** | Linear phase: best pulse shape, slowest roll-off |

:::note Example 6 (Q of a filter)
A bandpass filter has f_{1} = 450 Hz and f_{2} = 550 Hz. Find BW, f_{0} and Q.
BW = **100 Hz**. f_{0} = √(450 × 550) = **497 Hz**. Q = 497/100 = **4.97** (narrowband).
:::

# 4.9 First-Order Stages

A first-order (one-pole) stage has **one capacitor**. It can make only a low-pass or a high-pass response, with a roll-off of **20 dB per decade**.

:::fig First-order stages
type: draw
size: 460 141
poly 70.0 128.6 70.0 90.6 106.0 109.6 thin fill=blue
text 76.0 116 "+" center bold size=8
text 76.0 98 "−" center bold size=8
line 64.0 118.6 70.0 118.6 navy
line 64.0 100.6 70.0 100.6 navy
circle 18.0 118.6 2 thin fill=white
text 13.0 116 "v_{in}" right size=7.2
pline 20.0 118.6 28.0 118.6 29.5 122.2 32.5 115 35.5 122.2 38.5 115 41.5 122.2 44.5 115 46.0 118.6 54.0 118.6 navy
text 37.0 125 "R" center size=7.2
pline 54.0 118.6 64.0 118.6 navy
dot 54.0 118.6
pline 54.0 118.6 54.0 101.1 navy
pline 54.0 97.1 54.0 79.6 navy
pline 46.0 101.1 62.0 101.1 thick
pline 46.0 97.1 62.0 97.1 thick
text 41.0 96.5 "C" right size=7.2
line 54.0 79.6 54.0 73.6 navy
line 47.0 73.6 61.0 73.6 navy
line 49.5 70.6 58.5 70.6 navy
line 52.0 67.6 56.0 67.6 navy
pline 64.0 100.6 64.0 83.6 120.0 83.6 120.0 109.6 navy
dot 120.0 109.6
pline 106.0 109.6 132.0 109.6 navy
circle 134.0 109.6 2 thin fill=white
text 140.0 107 "" left size=7.2
text 76.0 7 "low-pass, gain 1" center bold size=7
poly 224.0 128.6 224.0 90.6 260.0 109.6 thin fill=blue
text 230.0 116 "+" center bold size=8
text 230.0 98 "−" center bold size=8
line 218.0 118.6 224.0 118.6 navy
line 218.0 100.6 224.0 100.6 navy
circle 168.0 118.6 2 thin fill=white
text 163.0 116 "v_{in}" right size=7.2
pline 170.0 118.6 178.0 118.6 179.5 122.2 182.5 115 185.5 122.2 188.5 115 191.5 122.2 194.5 115 196.0 118.6 204.0 118.6 navy
text 187.0 125 "R" center size=7.2
pline 204.0 118.6 218.0 118.6 navy
dot 204.0 118.6
pline 204.0 118.6 204.0 101.1 navy
pline 204.0 97.1 204.0 79.6 navy
pline 196.0 101.1 212.0 101.1 thick
pline 196.0 97.1 212.0 97.1 thick
text 191.0 96.5 "C" right size=7.2
line 204.0 79.6 204.0 73.6 navy
line 197.0 73.6 211.0 73.6 navy
line 199.5 70.6 208.5 70.6 navy
line 202.0 67.6 206.0 67.6 navy
pline 218.0 100.6 218.0 75.6 navy
pline 218.0 75.6 236.0 75.6 237.7 79.2 241.0 72 244.3 79.2 247.7 72 251.0 79.2 254.3 72 256.0 75.6 274.0 75.6 navy
text 246.0 82 "R_{2}" center size=7.2
pline 274.0 75.6 274.0 109.6 navy
dot 218.0 75.6
dot 274.0 109.6
pline 218.0 75.6 218.0 68.6 221.6 67.1 214.4 64.1 221.6 61.1 214.4 58.1 221.6 55.1 214.4 52.1 218.0 50.6 218.0 43.6 navy
text 230.0 57 "R_{1}" left size=7.2
line 218.0 43.6 218.0 37.6 navy
line 211.0 37.6 225.0 37.6 navy
line 213.5 34.6 222.5 34.6 navy
line 216.0 31.6 220.0 31.6 navy
pline 260.0 109.6 286.0 109.6 navy
circle 288.0 109.6 2 thin fill=white
text 294.0 107 "" left size=7.2
text 230.0 7 "low-pass with gain" center bold size=7
poly 378.0 128.6 378.0 90.6 414.0 109.6 thin fill=blue
text 384.0 116 "+" center bold size=8
text 384.0 98 "−" center bold size=8
line 372.0 118.6 378.0 118.6 navy
line 372.0 100.6 378.0 100.6 navy
circle 322.0 118.6 2 thin fill=white
text 317.0 116 "v_{in}" right size=7.2
pline 324.0 118.6 339.0 118.6 navy
pline 343.0 118.6 358.0 118.6 navy
pline 339.0 110.6 339.0 126.6 thick
pline 343.0 110.6 343.0 126.6 thick
text 341.0 129 "C" center size=7.2
pline 358.0 118.6 372.0 118.6 navy
dot 358.0 118.6
pline 358.0 118.6 358.0 109.1 361.6 107.4 354.4 104.1 361.6 100.8 354.4 97.4 361.6 94.1 354.4 90.8 358.0 89.1 358.0 79.6 navy
text 347.0 96.5 "R" right size=7.2
line 358.0 79.6 358.0 73.6 navy
line 351.0 73.6 365.0 73.6 navy
line 353.5 70.6 362.5 70.6 navy
line 356.0 67.6 360.0 67.6 navy
pline 372.0 100.6 372.0 75.6 navy
pline 372.0 75.6 390.0 75.6 391.7 79.2 395.0 72 398.3 79.2 401.7 72 405.0 79.2 408.3 72 410.0 75.6 428.0 75.6 navy
text 400.0 82 "R_{2}" center size=7.2
pline 428.0 75.6 428.0 109.6 navy
dot 372.0 75.6
dot 428.0 109.6
pline 372.0 75.6 372.0 68.6 375.6 67.1 368.4 64.1 375.6 61.1 368.4 58.1 375.6 55.1 368.4 52.1 372.0 50.6 372.0 43.6 navy
text 384.0 57 "R_{1}" left size=7.2
line 372.0 43.6 372.0 37.6 navy
line 365.0 37.6 379.0 37.6 navy
line 367.5 34.6 376.5 34.6 navy
line 370.0 31.6 374.0 31.6 navy
pline 414.0 109.6 440.0 109.6 navy
circle 442.0 109.6 2 thin fill=white
text 448.0 107 "" left size=7.2
text 384.0 7 "high-pass with gain" center bold size=7
:::

**f_{c} = 1/(2πRC)** for all three circuits.

- **Low-pass, unity gain:** A_{v} = 1. The op-amp only separates the RC circuit from the load.
- **Low-pass with gain:** A_{v} = R_{2}/R_{1} + 1. Above f_{c} the capacitor shorts the signal to ground.
- **High-pass:** R and C change their places. Below f_{c} the capacitor blocks the signal.
- **Inverting low-pass:** C is parallel to the feedback resistor R_{2}: A_{v} = −R_{2}/R_{1}, f_{c} = 1/(2πR_{2}C).
- At f_{c} the output is 0.707 of the passband value (−3 dB).

:::note Example 7 (first-order stages)
Low-pass with R = 10 kΩ, C = 4.7 nF, R_{1} = 1 kΩ, R_{2} = 39 kΩ. High-pass with R = 22 kΩ, C = 0.01 µF. Find the values.
Low-pass: A_{v} = 39 + 1 = **40**, f_{c} = 1/(2π × 10^{4} × 4.7 × 10^{−9}) = **3.39 kHz**. High-pass: f_{c} = **723 Hz**.
:::

# 4.10 VCVS Unity-Gain Second-Order Low-Pass Filter

Second-order (two-pole) stages are the most used, because higher orders are built from them. The **VCVS filter** is also called **Sallen-Key filter**.

:::fig Second-order VCVS (Sallen-Key) low-pass filters
type: draw
size: 460 169
poly 108.0 128.6 108.0 90.6 144.0 109.6 thin fill=blue
text 114.0 116 "+" center bold size=8
text 114.0 98 "−" center bold size=8
line 102.0 118.6 108.0 118.6 navy
line 102.0 100.6 108.0 100.6 navy
circle 14.0 118.6 2 thin fill=white
text 9.0 116 "v_{in}" right size=7.2
pline 16.0 118.6 27.0 118.6 28.7 122.2 32.0 115 35.3 122.2 38.7 115 42.0 122.2 45.3 115 47.0 118.6 58.0 118.6 navy
text 37.0 125 "R" center size=7.2
pline 58.0 118.6 64.0 118.6 65.5 122.2 68.5 115 71.5 122.2 74.5 115 77.5 122.2 80.5 115 82.0 118.6 88.0 118.6 navy
text 73.0 125 "R" center size=7.2
pline 88.0 118.6 102.0 118.6 navy
dot 58.0 118.6
dot 90.0 118.6
pline 90.0 118.6 90.0 100.1 navy
pline 90.0 96.1 90.0 77.6 navy
pline 82.0 100.1 98.0 100.1 thick
pline 82.0 96.1 98.0 96.1 thick
text 76.0 95.5 "C_{1}" right size=7.2
line 90.0 77.6 90.0 71.6 navy
line 83.0 71.6 97.0 71.6 navy
line 85.5 68.6 94.5 68.6 navy
line 88.0 65.6 92.0 65.6 navy
pline 58.0 118.6 58.0 145.6 78.0 145.6 navy
pline 78.0 145.6 106.0 145.6 navy
pline 110.0 145.6 138.0 145.6 navy
pline 106.0 137.6 106.0 153.6 thick
pline 110.0 137.6 110.0 153.6 thick
text 108.0 157 "C_{2}" center size=7.2
pline 138.0 145.6 158.0 145.6 158.0 109.6 navy
pline 102.0 100.6 102.0 83.6 158.0 83.6 158.0 109.6 navy
dot 158.0 109.6
dot 158.0 109.6
pline 144.0 109.6 170.0 109.6 navy
circle 172.0 109.6 2 thin fill=white
text 178.0 107 "v_{out}" left size=7.2
text 94.0 7 "unity gain" center bold size=7
poly 336.0 128.6 336.0 90.6 372.0 109.6 thin fill=blue
text 342.0 116 "+" center bold size=8
text 342.0 98 "−" center bold size=8
line 330.0 118.6 336.0 118.6 navy
line 330.0 100.6 336.0 100.6 navy
circle 242.0 118.6 2 thin fill=white
text 237.0 116 "v_{in}" right size=7.2
pline 244.0 118.6 255.0 118.6 256.7 122.2 260.0 115 263.3 122.2 266.7 115 270.0 122.2 273.3 115 275.0 118.6 286.0 118.6 navy
text 265.0 125 "R" center size=7.2
pline 286.0 118.6 292.0 118.6 293.5 122.2 296.5 115 299.5 122.2 302.5 115 305.5 122.2 308.5 115 310.0 118.6 316.0 118.6 navy
text 301.0 125 "R" center size=7.2
pline 316.0 118.6 330.0 118.6 navy
dot 286.0 118.6
dot 318.0 118.6
pline 318.0 118.6 318.0 100.1 navy
pline 318.0 96.1 318.0 77.6 navy
pline 310.0 100.1 326.0 100.1 thick
pline 310.0 96.1 326.0 96.1 thick
text 304.0 95.5 "C" right size=7.2
line 318.0 77.6 318.0 71.6 navy
line 311.0 71.6 325.0 71.6 navy
line 313.5 68.6 322.5 68.6 navy
line 316.0 65.6 320.0 65.6 navy
pline 286.0 118.6 286.0 145.6 306.0 145.6 navy
pline 306.0 145.6 334.0 145.6 navy
pline 338.0 145.6 366.0 145.6 navy
pline 334.0 137.6 334.0 153.6 thick
pline 338.0 137.6 338.0 153.6 thick
text 336.0 157 "C" center size=7.2
pline 366.0 145.6 386.0 145.6 386.0 109.6 navy
pline 330.0 100.6 330.0 75.6 navy
pline 330.0 75.6 348.0 75.6 349.7 79.2 353.0 72 356.3 79.2 359.7 72 363.0 79.2 366.3 72 368.0 75.6 386.0 75.6 navy
text 358.0 82 "R_{2}" center size=7.2
pline 386.0 75.6 386.0 109.6 navy
dot 330.0 75.6
dot 386.0 109.6
pline 330.0 75.6 330.0 68.6 333.6 67.1 326.4 64.1 333.6 61.1 326.4 58.1 333.6 55.1 326.4 52.1 330.0 50.6 330.0 43.6 navy
text 342.0 57 "R_{1}" left size=7.2
line 330.0 43.6 330.0 37.6 navy
line 323.0 37.6 337.0 37.6 navy
line 325.5 34.6 334.5 34.6 navy
line 328.0 31.6 332.0 31.6 navy
dot 386.0 109.6
pline 372.0 109.6 398.0 109.6 navy
circle 400.0 109.6 2 thin fill=white
text 406.0 107 "v_{out}" left size=7.2
text 322.0 7 "equal components" center bold size=7
:::

**Working (left circuit):** at low frequencies both capacitors are open and the op-amp is a voltage follower: gain 1. At high frequencies C_{1} shorts the non-inverting input to ground. Near the cutoff C_{2} gives **positive feedback**, which holds the output up. C_{2}/C_{1} sets how strong this feedback is, that is the **Q**:

**A_{v} = 1, Q = 0.5√(C_{2}/C_{1}), f_{p} = 1/[2πR√(C_{1}C_{2})]**

:::fig Response of a second-order low-pass filter for different Q
type: draw
size: 460 118
arrow 60.0 18.6 238.0 18.6 navy
arrow 60.0 18.6 60.0 110.6 navy
text 238.0 7 "f / f_{p}" right size=7
text 64.0 106 "gain in dB" left size=7
pline 60.0 76.5 61.7 76.5 63.4 76.5 65.1 76.5 66.8 76.5 68.5 76.5 70.2 76.5 71.9 76.5 73.6 76.5 75.3 76.5 77.0 76.4 78.7 76.4 80.4 76.4 82.1 76.4 83.8 76.4 85.5 76.3 87.2 76.3 88.9 76.3 90.6 76.3 92.3 76.2 94.0 76.2 95.7 76.1 97.4 76.1 99.1 76.1 100.8 76 102.5 75.9 104.2 75.9 105.9 75.8 107.6 75.7 109.3 75.6 111.0 75.5 112.7 75.4 114.4 75.3 116.1 75.2 117.8 75 119.5 74.9 121.2 74.7 122.9 74.5 124.6 74.3 126.3 74.1 128.0 73.8 129.7 73.5 131.4 73.2 133.1 72.9 134.8 72.5 136.5 72.1 138.2 71.7 139.9 71.3 141.6 70.8 143.3 70.2 145.0 69.7 146.7 69.1 148.4 68.4 150.1 67.8 151.8 67.1 153.5 66.3 155.2 65.6 156.9 64.8 158.6 63.9 160.3 63.1 162.0 62.2 163.7 61.3 165.4 60.4 167.1 59.4 168.8 58.5 170.5 57.5 172.2 56.5 173.9 55.5 175.6 54.4 177.3 53.4 179.0 52.3 180.7 51.3 182.4 50.2 184.1 49.1 185.8 48 187.5 46.9 189.2 45.8 190.9 44.7 192.6 43.6 194.3 42.5 196.0 41.4 197.7 40.3 199.4 39.1 201.1 38 202.8 36.9 204.5 35.7 206.2 34.6 207.9 33.5 209.6 32.3 211.3 31.2 213.0 30 214.7 28.9 216.4 27.7 218.1 26.6 219.8 25.4 221.5 24.3 223.2 23.1 224.9 22 226.6 20.8 228.3 19.7 230.0 18.6 blue
pline 60.0 76.6 61.7 76.6 63.4 76.6 65.1 76.6 66.8 76.6 68.5 76.6 70.2 76.6 71.9 76.6 73.6 76.6 75.3 76.6 77.0 76.6 78.7 76.6 80.4 76.6 82.1 76.6 83.8 76.6 85.5 76.6 87.2 76.6 88.9 76.6 90.6 76.6 92.3 76.6 94.0 76.6 95.7 76.6 97.4 76.6 99.1 76.6 100.8 76.5 102.5 76.5 104.2 76.5 105.9 76.5 107.6 76.5 109.3 76.5 111.0 76.4 112.7 76.4 114.4 76.4 116.1 76.3 117.8 76.3 119.5 76.2 121.2 76.1 122.9 76 124.6 75.9 126.3 75.8 128.0 75.7 129.7 75.5 131.4 75.3 133.1 75.1 134.8 74.8 136.5 74.5 138.2 74.1 139.9 73.7 141.6 73.3 143.3 72.8 145.0 72.2 146.7 71.6 148.4 71 150.1 70.3 151.8 69.5 153.5 68.7 155.2 67.8 156.9 66.9 158.6 66 160.3 65.1 162.0 64.1 163.7 63.1 165.4 62 167.1 61 168.8 59.9 170.5 58.8 172.2 57.7 173.9 56.6 175.6 55.5 177.3 54.4 179.0 53.2 180.7 52.1 182.4 51 184.1 49.8 185.8 48.7 187.5 47.5 189.2 46.4 190.9 45.2 192.6 44.1 194.3 42.9 196.0 41.8 197.7 40.6 199.4 39.5 201.1 38.3 202.8 37.1 204.5 36 206.2 34.8 207.9 33.7 209.6 32.5 211.3 31.4 213.0 30.2 214.7 29 216.4 27.9 218.1 26.7 219.8 25.6 221.5 24.4 223.2 23.2 224.9 22.1 226.6 20.9 228.3 19.8 230.0 18.6 red
pline 60.0 76.7 61.7 76.7 63.4 76.7 65.1 76.7 66.8 76.8 68.5 76.8 70.2 76.8 71.9 76.8 73.6 76.8 75.3 76.9 77.0 76.9 78.7 76.9 80.4 76.9 82.1 77 83.8 77 85.5 77 87.2 77.1 88.9 77.1 90.6 77.2 92.3 77.2 94.0 77.3 95.7 77.4 97.4 77.5 99.1 77.5 100.8 77.6 102.5 77.7 104.2 77.8 105.9 78 107.6 78.1 109.3 78.3 111.0 78.4 112.7 78.6 114.4 78.8 116.1 79 117.8 79.3 119.5 79.6 121.2 79.9 122.9 80.2 124.6 80.6 126.3 81 128.0 81.5 129.7 82 131.4 82.5 133.1 83.1 134.8 83.7 136.5 84.3 138.2 84.9 139.9 85.4 141.6 85.7 143.3 85.7 145.0 85.3 146.7 84.5 148.4 83.4 150.1 81.9 151.8 80.3 153.5 78.5 155.2 76.7 156.9 75 158.6 73.2 160.3 71.5 162.0 69.9 163.7 68.2 165.4 66.7 167.1 65.1 168.8 63.6 170.5 62.2 172.2 60.7 173.9 59.3 175.6 57.9 177.3 56.6 179.0 55.2 180.7 53.9 182.4 52.6 184.1 51.3 185.8 50 187.5 48.7 189.2 47.5 190.9 46.2 192.6 45 194.3 43.7 196.0 42.5 197.7 41.3 199.4 40.1 201.1 38.9 202.8 37.6 204.5 36.4 206.2 35.2 207.9 34 209.6 32.9 211.3 31.7 213.0 30.5 214.7 29.3 216.4 28.1 218.1 26.9 219.8 25.8 221.5 24.6 223.2 23.4 224.9 22.2 226.6 21.1 228.3 19.9 230.0 18.7 gold
line 145.0 18.6 145.0 98.6 hidden
text 145.0 7 "1" center size=6.8
text 60.0 7 "0.1" center size=6.8
text 56.0 74 "0" right size=6.8
text 56.0 18 "−40" right size=6.8
text 56.0 45 "−20" right size=6.8
line 60.0 76.6 230.0 76.6 cons
line 60.0 47.6 230.0 47.6 cons
line 270.0 92.6 290.0 92.6 blue
text 296.0 90 "Q = 0.577: Bessel, best pulse shape" left size=7
line 270.0 74.6 290.0 74.6 red
text 296.0 72 "Q = 0.707: Butterworth, flattest" left size=7
line 270.0 56.6 290.0 56.6 gold
text 296.0 54 "Q = 2: peak near f_{p}" left size=7
text 270.0 34 "all: −40 dB per decade above f_{p}" left size=7
:::

| Response | Q | C_{2}/C_{1} | Cutoff frequency |
|---|---|---|---|
| **Bessel** | 0.577 | 1.33 | f_{c} = 0.786f_{p} |
| **Butterworth** | 0.707 | 2 | f_{c} = f_{p} |
| **Peaked (Chebyshev)** | above 0.707 | above 2 | peak near f_{p}, f_{c} a little above f_{p} |

:::note Example 8 (unity-gain filter)
R = 10 kΩ, C_{1} = 10 nF, C_{2} = 20 nF. Find Q, f_{p} and the response. Which R gives f_{c} = 1 kHz?
Q = 0.5√2 = **0.707: Butterworth**. √(C_{1}C_{2}) = 14.14 nF. f_{p} = 1/(2π × 10^{4} × 14.14 × 10^{−9}) = **1.13 kHz** = f_{c}. For 1 kHz: R = **11.3 kΩ**.
:::

# 4.11 VCVS Equal-Component Low-Pass Filter

In the right circuit of the figure both resistors are equal and both capacitors are equal. Q is set by the **voltage gain**:

**A_{v} = R_{2}/R_{1} + 1, Q = 1/(3 − A_{v}), f_{p} = 1/(2πRC)**

- **Butterworth** needs Q = 0.707: A_{v} = 3 − 1.414 = **1.586**, so R_{2} = 0.586R_{1}.
- **Bessel** needs Q = 0.577: A_{v} = 1.27.
- A_{v} must stay **below 3**; at A_{v} = 3 Q is infinite and the circuit oscillates. For safety Q is kept below about 10.
- **Advantage:** equal parts are easy to buy, and R and C set f_{p} without changing Q.

**Higher order:** stages are connected in cascade. A fourth-order Butterworth filter needs two stages with Q = 0.54 and Q = 1.31. The dB values add: 80 dB per decade.

:::note Example 9 (design)
Design a Butterworth equal-component low-pass filter with f_{c} = 1 kHz, C = 10 nF, R_{1} = 10 kΩ.
R = 1/(2π × 10^{3} × 10^{−8}) = **15.9 kΩ**. A_{v} = 1.586, so R_{2} = 0.586 × 10 kΩ = **5.86 kΩ**. Q = 1/(3 − 1.586) = 0.707.
:::

# 4.12 VCVS High-Pass Filter

R and C change their places compared with the low-pass filter.

:::fig Second-order VCVS (Sallen-Key) high-pass filters
type: draw
size: 460 164
poly 108.0 128.6 108.0 90.6 144.0 109.6 thin fill=blue
text 114.0 116 "+" center bold size=8
text 114.0 98 "−" center bold size=8
line 102.0 118.6 108.0 118.6 navy
line 102.0 100.6 108.0 100.6 navy
circle 14.0 118.6 2 thin fill=white
text 9.0 116 "v_{in}" right size=7.2
pline 16.0 118.6 35.0 118.6 navy
pline 39.0 118.6 58.0 118.6 navy
pline 35.0 110.6 35.0 126.6 thick
pline 39.0 110.6 39.0 126.6 thick
text 37.0 129 "C" center size=7.2
pline 58.0 118.6 71.0 118.6 navy
pline 75.0 118.6 88.0 118.6 navy
pline 71.0 110.6 71.0 126.6 thick
pline 75.0 110.6 75.0 126.6 thick
text 73.0 129 "C" center size=7.2
pline 88.0 118.6 102.0 118.6 navy
dot 58.0 118.6
dot 90.0 118.6
pline 90.0 118.6 90.0 108.1 93.6 106.4 86.4 103.1 93.6 99.8 86.4 96.4 93.6 93.1 86.4 89.8 90.0 88.1 90.0 77.6 navy
text 78.0 95.5 "R_{1}" right size=7.2
line 90.0 77.6 90.0 71.6 navy
line 83.0 71.6 97.0 71.6 navy
line 85.5 68.6 94.5 68.6 navy
line 88.0 65.6 92.0 65.6 navy
pline 58.0 118.6 58.0 145.6 78.0 145.6 navy
pline 78.0 145.6 98.0 145.6 99.7 149.2 103.0 142 106.3 149.2 109.7 142 113.0 149.2 116.3 142 118.0 145.6 138.0 145.6 navy
text 108.0 152 "R_{2}" center size=7.2
pline 138.0 145.6 158.0 145.6 158.0 109.6 navy
pline 102.0 100.6 102.0 83.6 158.0 83.6 158.0 109.6 navy
dot 158.0 109.6
dot 158.0 109.6
pline 144.0 109.6 170.0 109.6 navy
circle 172.0 109.6 2 thin fill=white
text 178.0 107 "v_{out}" left size=7.2
text 94.0 7 "unity gain" center bold size=7
poly 336.0 128.6 336.0 90.6 372.0 109.6 thin fill=blue
text 342.0 116 "+" center bold size=8
text 342.0 98 "−" center bold size=8
line 330.0 118.6 336.0 118.6 navy
line 330.0 100.6 336.0 100.6 navy
circle 242.0 118.6 2 thin fill=white
text 237.0 116 "v_{in}" right size=7.2
pline 244.0 118.6 263.0 118.6 navy
pline 267.0 118.6 286.0 118.6 navy
pline 263.0 110.6 263.0 126.6 thick
pline 267.0 110.6 267.0 126.6 thick
text 265.0 129 "C" center size=7.2
pline 286.0 118.6 299.0 118.6 navy
pline 303.0 118.6 316.0 118.6 navy
pline 299.0 110.6 299.0 126.6 thick
pline 303.0 110.6 303.0 126.6 thick
text 301.0 129 "C" center size=7.2
pline 316.0 118.6 330.0 118.6 navy
dot 286.0 118.6
dot 318.0 118.6
pline 318.0 118.6 318.0 108.1 321.6 106.4 314.4 103.1 321.6 99.8 314.4 96.4 321.6 93.1 314.4 89.8 318.0 88.1 318.0 77.6 navy
text 306.0 95.5 "R" right size=7.2
line 318.0 77.6 318.0 71.6 navy
line 311.0 71.6 325.0 71.6 navy
line 313.5 68.6 322.5 68.6 navy
line 316.0 65.6 320.0 65.6 navy
pline 286.0 118.6 286.0 145.6 306.0 145.6 navy
pline 306.0 145.6 326.0 145.6 327.7 149.2 331.0 142 334.3 149.2 337.7 142 341.0 149.2 344.3 142 346.0 145.6 366.0 145.6 navy
text 336.0 152 "R" center size=7.2
pline 366.0 145.6 386.0 145.6 386.0 109.6 navy
pline 330.0 100.6 330.0 75.6 navy
pline 330.0 75.6 348.0 75.6 349.7 79.2 353.0 72 356.3 79.2 359.7 72 363.0 79.2 366.3 72 368.0 75.6 386.0 75.6 navy
text 358.0 82 "R_{2}" center size=7.2
pline 386.0 75.6 386.0 109.6 navy
dot 330.0 75.6
dot 386.0 109.6
pline 330.0 75.6 330.0 68.6 333.6 67.1 326.4 64.1 333.6 61.1 326.4 58.1 333.6 55.1 326.4 52.1 330.0 50.6 330.0 43.6 navy
text 342.0 57 "R_{1}" left size=7.2
line 330.0 43.6 330.0 37.6 navy
line 323.0 37.6 337.0 37.6 navy
line 325.5 34.6 334.5 34.6 navy
line 328.0 31.6 332.0 31.6 navy
dot 386.0 109.6
pline 372.0 109.6 398.0 109.6 navy
circle 400.0 109.6 2 thin fill=white
text 406.0 107 "v_{out}" left size=7.2
text 322.0 7 "equal components" center bold size=7
:::

| | Unity gain | Equal components |
|---|---|---|
| **Gain** | A_{v} = 1 | A_{v} = R_{2}/R_{1} + 1 |
| **Q** | 0.5√(R_{1}/R_{2}) | 1/(3 − A_{v}) |
| **Pole frequency** | 1/[2πC√(R_{1}R_{2})] | 1/(2πRC) |

At low frequencies the capacitors block the signal; at high frequencies they are shorts and the gain is A_{v}. For Butterworth f_{c} = f_{p}; for Bessel f_{c} = f_{p}/0.786.

:::note Example 10 (high-pass filter)
Unity-gain filter with C = 4.7 nF, R_{1} = 24 kΩ, R_{2} = 12 kΩ. Find Q and f_{c}.
Q = 0.5√(24/12) = **0.707: Butterworth**. √(R_{1}R_{2}) = 17 kΩ. f_{c} = f_{p} = 1/(2π × 4.7 × 10^{−9} × 17 × 10^{3}) = **2 kHz**.
:::

# 4.13 MFB Bandpass Filter

**Wideband (Q < 1):** a low-pass stage and a high-pass stage in cascade. **Narrowband (Q > 1):** one stage with **multiple feedback (MFB)**. The input goes to the inverting input, and there are two feedback paths: one through C and one through R_{2}.

:::fig Multiple-feedback (MFB) bandpass filter
type: draw
size: 460 154
poly 130.0 96.6 130.0 58.6 166.0 77.6 thin fill=blue
text 136.0 84 "−" center bold size=8
text 136.0 66 "+" center bold size=8
line 124.0 86.6 130.0 86.6 navy
line 124.0 68.6 130.0 68.6 navy
circle 22.0 86.6 2 thin fill=white
text 17.0 84 "v_{in}" right size=7.2
pline 24.0 86.6 39.0 86.6 40.7 90.2 44.0 83 47.3 90.2 50.7 83 54.0 90.2 57.3 83 59.0 86.6 74.0 86.6 navy
text 49.0 93 "R_{1}" center size=7.2
pline 74.0 86.6 91.0 86.6 navy
pline 95.0 86.6 112.0 86.6 navy
pline 91.0 78.6 91.0 94.6 thick
pline 95.0 78.6 95.0 94.6 thick
text 93.0 97 "C" center size=7.2
pline 112.0 86.6 124.0 86.6 navy
dot 74.0 86.6
dot 112.0 86.6
dot 180.0 77.6
pline 124.0 68.6 124.0 59.6 navy
line 124.0 59.6 124.0 53.6 navy
line 117.0 53.6 131.0 53.6 navy
line 119.5 50.6 128.5 50.6 navy
line 122.0 47.6 126.0 47.6 navy
pline 112.0 86.6 112.0 107.6 navy
pline 112.0 107.6 136.0 107.6 137.7 111.2 141.0 104 144.3 111.2 147.7 104 151.0 111.2 154.3 104 156.0 107.6 180.0 107.6 navy
text 146.0 114 "R_{2}" center size=7.2
pline 74.0 86.6 74.0 131.6 navy
pline 74.0 131.6 125.0 131.6 navy
pline 129.0 131.6 180.0 131.6 navy
pline 125.0 123.6 125.0 139.6 thick
pline 129.0 123.6 129.0 139.6 thick
text 127.0 142 "C" center size=7.2
pline 180.0 131.6 180.0 77.6 navy
dot 180.0 107.6
pline 166.0 77.6 192.0 77.6 navy
circle 194.0 77.6 2 thin fill=white
text 200.0 75 "v_{out}" left size=7.2
pline 74.0 86.6 74.0 78.1 77.6 76.4 70.4 73.1 77.6 69.8 70.4 66.4 77.6 63.1 70.4 59.8 74.0 58.1 74.0 49.6 navy
text 62.0 65.5 "R_{3}" right size=7.2
line 74.0 49.6 74.0 43.6 navy
line 67.0 43.6 81.0 43.6 navy
line 69.5 40.6 78.5 40.6 navy
line 72.0 37.6 76.0 37.6 navy
text 116.0 7 "circuit" center bold size=7
arrow 276.0 33.6 434.0 33.6 navy
arrow 276.0 33.6 276.0 125.6 navy
text 434.0 22 "f" right size=7
text 280.0 121 "gain" left size=7
pline 280.0 41.2 281.6 41.5 283.2 41.9 284.7 42.3 286.3 42.6 287.9 43 289.5 43.5 291.0 43.9 292.6 44.4 294.2 44.8 295.8 45.3 297.4 45.8 298.9 46.4 300.5 47 302.1 47.6 303.7 48.2 305.2 48.9 306.8 49.6 308.4 50.3 310.0 51.1 311.6 52 313.1 52.9 314.7 53.9 316.3 54.9 317.9 56 319.4 57.2 321.0 58.5 322.6 59.9 324.2 61.3 325.8 62.9 327.3 64.7 328.9 66.6 330.5 68.6 332.1 70.8 333.6 73.1 335.2 75.6 336.8 78.3 338.4 81.1 340.0 83.9 341.5 86.8 343.1 89.6 344.7 92.2 346.3 94.4 347.8 96.2 349.4 97.2 351.0 97.6 352.6 97.2 354.2 96.2 355.7 94.7 357.3 92.7 358.9 90.5 360.5 88.1 362.0 85.7 363.6 83.3 365.2 81 366.8 78.8 368.4 76.7 369.9 74.7 371.5 72.9 373.1 71.2 374.7 69.7 376.2 68.2 377.8 66.8 379.4 65.6 381.0 64.4 382.6 63.3 384.1 62.3 385.7 61.3 387.3 60.4 388.9 59.6 390.4 58.8 392.0 58.1 393.6 57.4 395.2 56.7 396.8 56.1 398.3 55.5 399.9 55 401.5 54.4 403.1 53.9 404.6 53.5 406.2 53 407.8 52.6 409.4 52.2 411.0 51.8 412.5 51.4 414.1 51.1 415.7 50.7 417.3 50.4 418.8 50.1 420.4 49.8 422.0 49.5 red
line 351.0 33.6 351.0 97.6 hidden
line 337.1 33.6 337.1 78.6 hidden
line 366.7 33.6 366.7 78.6 hidden
text 351.0 22 "f_{0}" center size=6.8
text 335.1 22 "f_{1}" center size=6.8
text 369.7 22 "f_{2}" center size=6.8
line 276.0 97.6 351.0 97.6 hidden
line 276.0 78.6 337.1 78.6 hidden
text 272.0 95 "A_{v}" right size=6.8
text 272.0 76 "0.707A_{v}" right size=6.8
text 352.0 7 "" center bold size=7
:::

At low frequencies the capacitors are open: no output. At high frequencies the feedback capacitor is a short: no output. Between them there is a maximum.

**Without R_{3}:**

**A_{v} = −R_{2}/(2R_{1}), Q = 0.5√(R_{2}/R_{1}), f_{0} = 1/[2πC√(R_{1}R_{2})]**

Here a high Q means a high gain: A_{v} = −2Q^{2}. The gain must not be larger than A_{VOL} at f_{0}.

**With R_{3}** the gain can be chosen freely: replace R_{1} by R_{1}∥R_{3} in the equations of Q and f_{0}. R_{3} as JFET or variable resistor makes a **tunable** filter; BW stays constant.

:::note Example 11 (MFB bandpass)
R_{1} = 1 kΩ, R_{2} = 100 kΩ, C = 10 nF, no R_{3}. Find A_{v}, Q, f_{0} and BW. Change it to a gain of −1.
A_{v} = −100/2 = **−50**. Q = 0.5√100 = **5**. f_{0} = 1/(2π × 10^{−8} × 10^{4}) = **1.59 kHz**. BW = 1590/5 = **318 Hz**.
Gain −1: R_{1} = R_{2}/2 = **50 kΩ**. R_{1}∥R_{3} must stay 1 kΩ: R_{3} = **1.02 kΩ**.
:::

# 4.14 Bandstop Filter

A bandstop filter removes a narrow band. The common case is the **notch filter** against **50 Hz hum**. The figure shows the **Sallen-Key second-order notch filter** with a **twin-T** network:

:::fig Bandstop (notch) filter with twin-T network
type: draw
size: 460 165.4
poly 156.0 104 156.0 66 192.0 85 thin fill=blue
text 162.0 91.4 "+" center bold size=8
text 162.0 73.4 "−" center bold size=8
line 150.0 94 156.0 94 navy
line 150.0 76 156.0 76 navy
circle 20.0 94 2 thin fill=white
text 15.0 91.4 "v_{in}" right size=7.2
pline 22.0 94 30.0 94 navy
dot 30.0 94
pline 30.0 94 30.0 125 navy
pline 30.0 125 55.0 125 navy
pline 59.0 125 84.0 125 navy
pline 55.0 117 55.0 133 thick
pline 59.0 117 59.0 133 thick
text 57.0 135.4 "C" center size=7.2
pline 84.0 125 109.0 125 navy
pline 113.0 125 138.0 125 navy
pline 109.0 117 109.0 133 thick
pline 113.0 117 113.0 133 thick
text 111.0 135.4 "C" center size=7.2
pline 138.0 125 138.0 94 navy
pline 30.0 94 47.0 94 48.7 97.6 52.0 90.4 55.3 97.6 58.7 90.4 62.0 97.6 65.3 90.4 67.0 94 84.0 94 navy
text 57.0 100.4 "R" center size=7.2
pline 84.0 94 101.0 94 102.7 97.6 106.0 90.4 109.3 97.6 112.7 90.4 116.0 97.6 119.3 90.4 121.0 94 138.0 94 navy
text 111.0 100.4 "R" center size=7.2
pline 138.0 94 150.0 94 navy
dot 138.0 94
dot 84.0 94
dot 84.0 125
pline 84.0 94 84.0 75.5 navy
pline 84.0 71.5 84.0 53 navy
pline 76.0 75.5 92.0 75.5 thick
pline 76.0 71.5 92.0 71.5 thick
text 70.0 70.9 "2C" right size=7.2
line 84.0 53 84.0 47 navy
line 77.0 47 91.0 47 navy
line 79.5 44 88.5 44 navy
line 82.0 41 86.0 41 navy
pline 84.0 125 84.0 147 104.0 147 navy
pline 104.0 147 133.0 147 134.7 150.6 138.0 143.4 141.3 150.6 144.7 143.4 148.0 150.6 151.3 143.4 153.0 147 182.0 147 navy
text 143.0 153.4 "R/2" center size=7.2
pline 182.0 147 206.0 147 206.0 85 navy
pline 150.0 76 150.0 51 navy
pline 150.0 51 168.0 51 169.7 54.6 173.0 47.4 176.3 54.6 179.7 47.4 183.0 54.6 186.3 47.4 188.0 51 206.0 51 navy
text 178.0 57.4 "R_{2}" center size=7.2
pline 206.0 51 206.0 85 navy
dot 150.0 51
dot 206.0 85
pline 150.0 51 150.0 44 153.6 42.5 146.4 39.5 153.6 36.5 146.4 33.5 153.6 30.5 146.4 27.5 150.0 26 150.0 19 navy
text 162.0 32.4 "R_{1}" left size=7.2
line 150.0 19 150.0 13 navy
line 143.0 13 157.0 13 navy
line 145.5 10 154.5 10 navy
line 148.0 7 152.0 7 navy
pline 192.0 85 218.0 85 navy
circle 220.0 85 2 thin fill=white
text 226.0 82.4 "v_{out}" left size=7.2
arrow 300.0 39 446.0 39 navy
arrow 300.0 39 300.0 125 navy
text 446.0 27.4 "f" right size=7
text 304.0 120.4 "gain" left size=7
pline 304.0 98.6 305.1 98.5 306.2 98.5 307.3 98.5 308.4 98.4 309.5 98.4 310.6 98.4 311.7 98.3 312.8 98.3 313.9 98.2 315.0 98.2 316.1 98.1 317.2 98.1 318.3 98 319.4 97.9 320.5 97.9 321.6 97.8 322.7 97.7 323.8 97.6 324.9 97.5 326.0 97.4 327.1 97.3 328.2 97.2 329.3 97.1 330.4 96.9 331.5 96.8 332.6 96.6 333.7 96.4 334.8 96.2 335.9 96 337.0 95.8 338.1 95.5 339.2 95.2 340.3 94.9 341.4 94.5 342.5 94.1 343.6 93.7 344.7 93.2 345.8 92.7 346.9 92.1 348.0 91.4 349.1 90.7 350.2 89.9 351.3 88.9 352.4 87.8 353.5 86.6 354.6 85.3 355.7 83.7 356.8 82 357.9 80 359.0 77.7 360.1 75.2 361.2 72.3 362.3 69.1 363.4 65.6 364.5 61.8 365.6 57.6 366.7 53.2 367.8 48.6 368.9 43.8 370.0 39 371.1 43.8 372.2 48.4 373.3 52.8 374.4 57 375.5 60.8 376.6 64.4 377.7 67.6 378.8 70.5 379.9 73.1 381.0 75.4 382.1 77.5 383.2 79.3 384.3 81 385.4 82.5 386.5 83.8 387.6 85 388.7 86 389.8 87 390.9 87.8 392.0 88.6 393.1 89.3 394.2 89.9 395.3 90.5 396.4 91 397.5 91.4 398.6 91.9 399.7 92.3 400.8 92.6 401.9 93 403.0 93.3 404.1 93.6 405.2 93.8 406.3 94.1 407.4 94.3 408.5 94.5 409.6 94.7 410.7 94.9 411.8 95.1 412.9 95.2 414.0 95.4 415.1 95.5 416.2 95.6 417.3 95.8 418.4 95.9 419.5 96 420.6 96.1 421.7 96.2 422.8 96.3 423.9 96.4 425.0 96.5 426.1 96.5 427.2 96.6 428.3 96.7 429.4 96.8 430.5 96.8 431.6 96.9 432.7 97 433.8 97 434.9 97.1 436.0 97.1 red
text 370.0 27.4 "f_{0}" center size=6.8
text 296.0 95.4 "A_{v}" right size=6.8
:::

**Working:** at low frequencies the signal goes through the two resistors, at high frequencies through the two capacitors. At f_{0} both paths have the same size and opposite phase, so they cancel: the output is zero.

**A_{v} = R_{2}/R_{1} + 1, f_{0} = 1/(2πRC), Q = 0.5/(2 − A_{v})**

- A_{v} must be **below 2**; near 2 the notch is very narrow.
- **Wideband bandstop:** a low-pass and a high-pass filter work in parallel and a summing amplifier adds their outputs.
- **All-pass filter:** gain 1 at all frequencies; the phase changes with frequency. It corrects the time delay of other filters.

:::note Example 12 (50 Hz notch)
C = 0.1 µF. Find R for f_{0} = 50 Hz. Find Q and BW for A_{v} = 1.95.
R = 1/(2π × 50 × 10^{−7}) = **31.8 kΩ**. Q = 0.5/0.05 = **10**. BW = 50/10 = **5 Hz**.
:::

# 4.15 Practice (with answers)

:::panel
1. What is the loop gain? (**A_{VOL}B**)
2. Name two advantages of negative feedback. (**Stable gain, larger bandwidth, less distortion**)
3. Which feedback circuit has a high input and a low output impedance? (**VCVS**)
4. Which circuit is a current-to-voltage converter? (**ICVS**)
5. Write the ideal gain of a VCVS amplifier. (**R_{f}/R_{1} + 1**)
6. What happens to the bandwidth when the closed-loop gain is halved? (**It doubles**)
7. Write the output voltage of an ICVS amplifier. (**−i_{in}R_{f}**)
8. Write the output current of a VCIS amplifier. (**v_{in}/R_{1}**)
9. Write the current gain of an ICIS amplifier. (**R_{2}/R_{1} + 1**)
10. What is the roll-off of a third-order filter? (**60 dB per decade**)
11. Which approximation has the flattest passband? (**Butterworth**)
12. Which responses can a first-order stage make? (**Only low-pass and high-pass**)
13. What is Q of a Butterworth second-order filter? (**0.707**)
14. Write Q of the unity-gain VCVS low-pass filter. (**0.5√(C_{2}/C_{1})**)
:::

# 4.16 Quick Revision

:::panel
**Negative feedback:** less gain; stable gain, more bandwidth, less distortion.
**Four types:** VCVS (V to V), ICVS (I to V), VCIS (V to I), ICIS (I to I).
**VCVS gain:** B = R_{1}/(R_{1} + R_{f}); A_{v} = A_{VOL}/(1 + A_{VOL}B) ≈ 1/B = R_{f}/R_{1} + 1.
**VCVS:** z_{in} ↑, bandwidth ↑, z_{out} ↓, THD ↓, all by (1 + A_{VOL}B); A_{v} f_{2} = f_{unity}.
**ICVS:** v_{out} = −i_{in}R_{f}; z_{in} and z_{out} very small.
**VCIS:** i_{out} = v_{in}/R_{1}, independent of R_{L}; z_{in} and z_{out} very large.
**ICIS:** A_{i} = R_{2}/R_{1} + 1; z_{in} very small, z_{out} very large.
**Filters:** f_{0} = √(f_{1}f_{2}), Q = f_{0}/BW, roll-off 20n dB per decade.
**First order:** f_{c} = 1/(2πRC), A_{v} = R_{2}/R_{1} + 1, 20 dB per decade.
**VCVS unity gain:** Q = 0.5√(C_{2}/C_{1}); f_{p} = 1/[2πR√(C_{1}C_{2})]; Butterworth Q = 0.707, Bessel 0.577.
**Equal component:** Q = 1/(3 − A_{v}), f_{p} = 1/(2πRC); Butterworth A_{v} = 1.586.
**VCVS high-pass:** unity gain Q = 0.5√(R_{1}/R_{2}), f_{p} = 1/[2πC√(R_{1}R_{2})].
**MFB bandpass:** A_{v} = −R_{2}/2R_{1}; Q = 0.5√(R_{2}/R_{1}); f_{0} = 1/[2πC√(R_{1}R_{2})].
**Notch:** f_{0} = 1/(2πRC), Q = 0.5/(2 − A_{v}), A_{v} < 2.
:::

# 4.17 Important Exam Questions

:::panel
1. What is negative feedback? List its advantages.
2. Explain the four types of negative feedback. Compare their input and output impedances.
3. Derive the exact and the ideal voltage gain of a VCVS amplifier.
4. Write the equations of a VCVS amplifier for input impedance, output impedance, distortion and bandwidth, and explain them.
5. Explain the ICVS amplifier with a circuit and its equations.
6. Explain the VCIS amplifier with a circuit and its equations.
7. Explain the ICIS amplifier with a circuit and its equations.
8. Draw and explain the ideal responses of the five types of filters. Compare the approximations.
9. Explain first-order low-pass and high-pass active filters with circuits and equations.
10. Explain the VCVS unity-gain second-order low-pass filter. How does Q change its response?
11. Explain the VCVS equal-component low-pass filter and design it for a Butterworth response.
12. Explain the VCVS high-pass filter with circuit and equations.
13. Explain the MFB bandpass filter with circuit, response and equations.
14. Explain the bandstop (notch) filter with circuit, response and equations.
:::
