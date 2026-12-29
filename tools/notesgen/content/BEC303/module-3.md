---
code: BEC303
subject: Electronic Principles and Circuits
scheme: VTU 2022 Scheme
module: 3
title: Op-Amp Circuits, Oscillators and the 555 Timer
syllabus: Linear op-amp circuits: summing amplifier and D/A converter. Nonlinear op-amp circuits: comparator with zero reference, comparator with non-zero references, comparator with hysteresis. Oscillator: theory of sinusoidal oscillation, the Wien-bridge oscillator, RC phase-shift oscillator, the Colpitts oscillator, Hartley oscillator, crystal oscillator. The 555 timer: monostable operation, astable operation.
---

# 3.1 Summing Amplifier

An op-amp with **negative feedback** holds its inverting input at 0 V (**virtual ground**). So several inputs can be added without influence on each other.

:::fig Summing amplifier and binary-weighted D/A converter
type: draw
size: 460 162
poly 150.0 82.6 150.0 44.6 186.0 63.6 thin fill=blue
text 156.0 70 "−" center bold size=8
text 156.0 52 "+" center bold size=8
line 144.0 72.6 150.0 72.6 navy
line 144.0 54.6 150.0 54.6 navy
pline 26.0 116.6 54.0 116.6 56.2 120.2 60.5 113 64.8 120.2 69.2 113 73.5 120.2 77.8 113 80.0 116.6 108.0 116.6 navy
text 67.0 123 "R_{1}" center size=7.2
pline 26.0 94.6 54.0 94.6 56.2 98.2 60.5 91 64.8 98.2 69.2 91 73.5 98.2 77.8 91 80.0 94.6 108.0 94.6 navy
text 67.0 101 "R_{2}" center size=7.2
pline 26.0 72.6 54.0 72.6 56.2 76.2 60.5 69 64.8 76.2 69.2 69 73.5 76.2 77.8 69 80.0 72.6 108.0 72.6 navy
text 67.0 79 "R_{3}" center size=7.2
pline 108.0 72.6 108.0 116.6 108.0 136.6 navy
pline 108.0 72.6 144.0 72.6 navy
pline 108.0 136.6 134.0 136.6 136.2 140.2 140.5 133 144.8 140.2 149.2 133 153.5 140.2 157.8 133 160.0 136.6 186.0 136.6 navy
text 147.0 143 "R_{f}" center size=7.2
pline 186.0 136.6 186.0 63.6 navy
dot 108.0 72.6
dot 108.0 94.6
dot 108.0 116.6
dot 186.0 63.6
pline 186.0 63.6 200.0 63.6 navy
pline 144.0 54.6 132.0 54.6 132.0 37.6 navy
line 132.0 37.6 132.0 31.6 navy
line 125.0 31.6 139.0 31.6 navy
line 127.5 28.6 136.5 28.6 navy
line 130.0 25.6 134.0 25.6 navy
circle 24.0 116.6 2 thin fill=white
text 19.0 114 "v_{1}" right size=7.2
circle 24.0 94.6 2 thin fill=white
text 19.0 92 "v_{2}" right size=7.2
circle 24.0 72.6 2 thin fill=white
text 19.0 70 "v_{3}" right size=7.2
text 204.0 61 "v_{out}" left size=7.2
text 124.0 78 "0 V" center size=6.6
text 108.0 7 "summing amplifier" center bold size=7
poly 376.0 82.6 376.0 44.6 412.0 63.6 thin fill=blue
text 382.0 70 "−" center bold size=8
text 382.0 52 "+" center bold size=8
line 370.0 72.6 376.0 72.6 navy
line 370.0 54.6 376.0 54.6 navy
pline 266.0 126.6 287.0 126.6 289.2 130.2 293.5 123 297.8 130.2 302.2 123 306.5 130.2 310.8 123 313.0 126.6 334.0 126.6 navy
text 300.0 131 "R" center size=7.2
pline 266.0 108.6 287.0 108.6 289.2 112.2 293.5 105 297.8 112.2 302.2 105 306.5 112.2 310.8 105 313.0 108.6 334.0 108.6 navy
text 300.0 113 "2R" center size=7.2
pline 266.0 90.6 287.0 90.6 289.2 94.2 293.5 87 297.8 94.2 302.2 87 306.5 94.2 310.8 87 313.0 90.6 334.0 90.6 navy
text 300.0 95 "4R" center size=7.2
pline 266.0 72.6 287.0 72.6 289.2 76.2 293.5 69 297.8 76.2 302.2 69 306.5 76.2 310.8 69 313.0 72.6 334.0 72.6 navy
text 300.0 77 "8R" center size=7.2
pline 334.0 72.6 334.0 126.6 334.0 144.6 navy
pline 334.0 72.6 370.0 72.6 navy
pline 334.0 144.6 360.0 144.6 362.2 148.2 366.5 141 370.8 148.2 375.2 141 379.5 148.2 383.8 141 386.0 144.6 412.0 144.6 navy
text 373.0 150 "R_{f}" center size=7.2
pline 412.0 144.6 412.0 63.6 navy
dot 334.0 72.6
dot 334.0 90.6
dot 334.0 108.6
dot 334.0 126.6
dot 412.0 63.6
pline 412.0 63.6 424.0 63.6 navy
pline 370.0 54.6 358.0 54.6 358.0 37.6 navy
line 358.0 37.6 358.0 31.6 navy
line 351.0 31.6 365.0 31.6 navy
line 353.5 28.6 362.5 28.6 navy
line 356.0 25.6 360.0 25.6 navy
circle 264.0 126.6 2 thin fill=white
text 259.0 124 "D_{3}" right size=7.2
circle 264.0 108.6 2 thin fill=white
text 259.0 106 "D_{2}" right size=7.2
circle 264.0 90.6 2 thin fill=white
text 259.0 88 "D_{1}" right size=7.2
circle 264.0 72.6 2 thin fill=white
text 259.0 70 "D_{0}" right size=7.2
text 428.0 61 "v_{out}" left size=7.2
text 340.0 7 "4-bit D/A converter" center bold size=7
:::

Each input gives the current v/R into the virtual ground. The sum flows through R_{f}:

**v_{out} = −(R_{f}/R_{1} · v_{1} + R_{f}/R_{2} · v_{2} + R_{f}/R_{3} · v_{3})**

- Each input has its **own gain** R_{f}/R.
- With R_{1} = R_{2} = R_{3} = R_{f}: v_{out} = −(v_{1} + v_{2} + v_{3}), an **adder**.
- With R_{f} = R/3 it gives the **average** (inverted).
- **Uses:** audio mixer, D/A converter, adding a dc offset to a signal.
- An **inverter** in front of one input makes a **subtracter**.

:::note Example 1 (summing amplifier)
R_{1} = 20 kΩ, R_{2} = 10 kΩ, R_{3} = 50 kΩ, R_{f} = 100 kΩ. v_{1} = 0.5 V, v_{2} = 0.3 V, v_{3} = −0.2 V. Find v_{out}.
Gains: 5, 10 and 2. v_{out} = −(5 × 0.5 + 10 × 0.3 + 2 × (−0.2)) = −(2.5 + 3 − 0.4) = **−5.1 V**.
:::

# 3.2 D/A Converter

A **digital-to-analog converter (DAC)** changes a binary number into a voltage. A summing amplifier with **binary-weighted resistors** R, 2R, 4R, 8R does this: every bit has half the weight of the bit before it.

With R_{f} = R and the logic level V_{ref}:

**v_{out} = −V_{ref}(D_{3} + 0.5D_{2} + 0.25D_{1} + 0.125D_{0})**

:::fig Output of the converter and the R-2R ladder
type: draw
size: 460 127
arrow 60.0 37.6 230.0 37.6 navy
arrow 60.0 37.6 60.0 119.6 navy
text 230.0 26 "binary input" right size=7
text 64.0 115 "v_{out}" left size=7
pline 60.0 37.6 70.0 37.6 70.0 42 80.0 42 80.0 46.4 90.0 46.4 90.0 50.8 100.0 50.8 100.0 55.2 110.0 55.2 110.0 59.6 120.0 59.6 120.0 64 130.0 64 130.0 68.4 140.0 68.4 140.0 72.8 150.0 72.8 150.0 77.2 160.0 77.2 160.0 81.6 170.0 81.6 170.0 86 180.0 86 180.0 90.4 190.0 90.4 190.0 94.8 200.0 94.8 200.0 99.2 210.0 99.2 210.0 103.6 220.0 103.6 red
text 66.0 26 "0000" center size=6.4
text 145.0 79 "1000" right size=6.4
line 145.0 37.6 145.0 72.6 hidden
text 214.0 109 "1111" center size=6.4
text 56.0 101 "−9.375 V" right size=6.6
text 140.0 7 "staircase output" center bold size=7
pline 300.0 95.6 300.0 86.6 303.6 84.9 296.4 81.6 303.6 78.3 296.4 74.9 303.6 71.6 296.4 68.3 300.0 66.6 300.0 57.6 navy
text 310.0 74 "2R" left size=7.2
circle 300.0 55.6 2 thin fill=white
text 300.0 44 "D_{0}" center size=7
dot 300.0 95.6
pline 300.0 95.6 308.0 95.6 309.7 99.2 313.0 92 316.3 99.2 319.7 92 323.0 99.2 326.3 92 328.0 95.6 336.0 95.6 navy
text 318.0 102 "R" center size=7.2
pline 336.0 95.6 336.0 86.6 339.6 84.9 332.4 81.6 339.6 78.3 332.4 74.9 339.6 71.6 332.4 68.3 336.0 66.6 336.0 57.6 navy
text 346.0 74 "2R" left size=7.2
circle 336.0 55.6 2 thin fill=white
text 336.0 44 "D_{1}" center size=7
dot 336.0 95.6
pline 336.0 95.6 344.0 95.6 345.7 99.2 349.0 92 352.3 99.2 355.7 92 359.0 99.2 362.3 92 364.0 95.6 372.0 95.6 navy
text 354.0 102 "R" center size=7.2
pline 372.0 95.6 372.0 86.6 375.6 84.9 368.4 81.6 375.6 78.3 368.4 74.9 375.6 71.6 368.4 68.3 372.0 66.6 372.0 57.6 navy
text 382.0 74 "2R" left size=7.2
circle 372.0 55.6 2 thin fill=white
text 372.0 44 "D_{2}" center size=7
dot 372.0 95.6
pline 372.0 95.6 380.0 95.6 381.7 99.2 385.0 92 388.3 99.2 391.7 92 395.0 99.2 398.3 92 400.0 95.6 408.0 95.6 navy
text 390.0 102 "R" center size=7.2
pline 408.0 95.6 408.0 86.6 411.6 84.9 404.4 81.6 411.6 78.3 404.4 74.9 411.6 71.6 404.4 68.3 408.0 66.6 408.0 57.6 navy
text 418.0 74 "2R" left size=7.2
circle 408.0 55.6 2 thin fill=white
text 408.0 44 "D_{3}" center size=7
dot 408.0 95.6
pline 300.0 95.6 278.0 95.6 278.0 95.6 navy
pline 278.0 95.6 278.0 86.6 281.6 84.9 274.4 81.6 281.6 78.3 274.4 74.9 281.6 71.6 274.4 68.3 278.0 66.6 278.0 57.6 navy
text 268.0 74 "2R" right size=7.2
line 271.0 57.6 285.0 57.6 navy
line 273.5 54.6 282.5 54.6 navy
line 276.0 51.6 280.0 51.6 navy
pline 408.0 95.6 432.0 95.6 navy
text 436.0 93 "to op-amp" left size=7
text 350.0 7 "R-2R ladder" center bold size=7
:::

The output is a **staircase** with 2^{N} − 1 steps. **Resolution** = 1/(2^{N} − 1) of the full output; more bits give smaller steps.

**Problem:** with 8 bits the resistors must reach from R to 128R with high accuracy. The **R-2R ladder** needs only **two values** of resistors. Seen from every node, the resistance to the left is 2R, so each node halves the voltage:

**v_{out} = −(BIN/2^{N}) · 2V_{ref}** (feedback resistor 2R)

:::note Example 2 (D/A converter)
V_{ref} = 5 V, R_{f} = R. Find the output for the input 1010 and the largest output. Find the output of a 4-bit R-2R converter (R_{f} = 2R) for 1101.
1010: v_{out} = −5(1 + 0.25) = **−6.25 V**. 1111: −5 × 1.875 = **−9.375 V**.
R-2R: 1101 = 13; v_{out} = −(13/16) × 10 = **−8.125 V**.
:::

# 3.3 Comparator with Zero Reference

A **comparator** compares two voltages. An op-amp **without feedback** has a gain of about 100 000, so a difference of a fraction of a millivolt already drives the output to **+V_{sat}** or **−V_{sat}** (about 1 to 2 V below the supply).

:::fig Comparator with zero reference
type: draw
size: 460 125.6
poly 48.0 94.6 48.0 56.6 84.0 75.6 thin fill=blue
text 54.0 82 "+" center bold size=8
text 54.0 64 "−" center bold size=8
line 42.0 84.6 48.0 84.6 navy
line 42.0 66.6 48.0 66.6 navy
pline 84.0 75.6 96.0 75.6 navy
text 100.0 73 "v_{out}" left size=7.2
pline 42.0 84.6 28.0 84.6 navy
circle 26.0 84.6 2 thin fill=white
text 21.0 82 "v_{in}" right size=7.2
pline 42.0 66.6 30.0 66.6 30.0 56.6 navy
line 30.0 56.6 30.0 50.6 navy
line 23.0 50.6 37.0 50.6 navy
line 25.5 47.6 34.5 47.6 navy
line 28.0 44.6 32.0 44.6 navy
text 62.0 7 "non-inverting" center bold size=7
arrow 132.0 75.6 220.0 75.6 navy
arrow 176.0 37.6 176.0 117.6 navy
text 220.0 65 "v_{in}" right size=7
text 181.0 113 "v_{out}" left size=7
pline 136.0 43.6 176.0 43.6 176.0 107.6 214.0 107.6 red
text 172.0 105 "+V_{sat}" right size=6.6
text 180.0 41 "−V_{sat}" left size=6.6
text 176.0 7 "transfer" center bold size=7
arrow 254.0 99.6 434.0 99.6 navy
pline 254.0 99.6 256.0 102.7 258.0 105.8 260.0 108.7 262.0 111.4 264.0 113.7 266.0 115.8 268.0 117.4 270.0 118.6 272.0 119.4 274.0 119.6 276.0 119.4 278.0 118.6 280.0 117.4 282.0 115.8 284.0 113.7 286.0 111.4 288.0 108.7 290.0 105.8 292.0 102.7 294.0 99.6 296.0 96.5 298.0 93.4 300.0 90.5 302.0 87.8 304.0 85.5 306.0 83.4 308.0 81.8 310.0 80.6 312.0 79.8 314.0 79.6 316.0 79.8 318.0 80.6 320.0 81.8 322.0 83.4 324.0 85.5 326.0 87.8 328.0 90.5 330.0 93.4 332.0 96.5 334.0 99.6 336.0 102.7 338.0 105.8 340.0 108.7 342.0 111.4 344.0 113.7 346.0 115.8 348.0 117.4 350.0 118.6 352.0 119.4 354.0 119.6 356.0 119.4 358.0 118.6 360.0 117.4 362.0 115.8 364.0 113.7 366.0 111.4 368.0 108.7 370.0 105.8 372.0 102.7 374.0 99.6 376.0 96.5 378.0 93.4 380.0 90.5 382.0 87.8 384.0 85.5 386.0 83.4 388.0 81.8 390.0 80.6 392.0 79.8 394.0 79.6 396.0 79.8 398.0 80.6 400.0 81.8 402.0 83.4 404.0 85.5 406.0 87.8 408.0 90.5 410.0 93.4 412.0 96.5 414.0 99.6 blue
text 250.0 97 "v_{in}" right size=7
arrow 254.0 47.6 434.0 47.6 navy
pline 254.0 65.6 294.0 65.6 294.0 29.6 334.0 29.6 334.0 65.6 374.0 65.6 374.0 29.6 414.0 29.6 red
text 250.0 45 "v_{out}" right size=7
text 338.0 7 "sine wave becomes square wave" center bold size=7
line 294.0 23.6 294.0 119.6 cons
line 334.0 23.6 334.0 119.6 cons
line 374.0 23.6 374.0 119.6 cons
line 414.0 23.6 414.0 119.6 cons
:::

| Circuit | v_{in} > 0 | v_{in} < 0 |
|---|---|---|
| **Non-inverting** (input at +) | +V_{sat} | −V_{sat} |
| **Inverting** (input at −) | −V_{sat} | +V_{sat} |

- The input voltage at which the output changes is the **trip point** (threshold). Here it is **0 V**: **zero-crossing detector**. It changes a sine wave into a **square wave**.
- Two **clamping diodes** at the input protect the op-amp against large voltages.
- A **zener diode** across the output (or a diode with resistor) limits the output, for example to 0 and 5 V for logic circuits.
- **IC comparators** such as **LM339** have no compensating capacitor, so they switch much faster (large slew rate). The output is an **open collector** and needs a pull-up resistor.

# 3.4 Comparator with Non-Zero Reference

A voltage divider sets the reference voltage at one input. The other input gets the signal:

**v_{ref} = R_{2}/(R_{1} + R_{2}) · V_{CC}**

:::fig Comparators with non-zero reference
type: draw
size: 460 140
poly 104.0 92.6 104.0 54.6 140.0 73.6 thin fill=blue
text 110.0 80 "+" center bold size=8
text 110.0 62 "−" center bold size=8
line 98.0 82.6 104.0 82.6 navy
line 98.0 64.6 104.0 64.6 navy
line 54.0 123.6 66.0 123.6 thick
text 60.0 128 "+V_{CC}" center bold size=7.2
pline 60.0 123.6 60.0 107.1 63.6 104.9 56.4 100.6 63.6 96.3 56.4 91.9 63.6 87.6 56.4 83.3 60.0 81.1 60.0 64.6 navy
text 48.0 91.5 "R_{1}" right size=7.2
pline 60.0 64.6 60.0 61.1 63.6 58.9 56.4 54.6 63.6 50.3 56.4 45.9 63.6 41.6 56.4 37.3 60.0 35.1 60.0 31.6 navy
text 48.0 45.5 "R_{2}" right size=7.2
line 53.0 25.6 67.0 25.6 navy
line 55.5 22.6 64.5 22.6 navy
line 58.0 19.6 62.0 19.6 navy
line 60.0 31.6 60.0 25.6 navy
pline 60.0 64.6 98.0 64.6 navy
dot 60.0 64.6
pline 140.0 73.6 154.0 73.6 navy
circle 94.0 82.6 2 thin fill=white
text 89.0 80 "v_{in}" right size=7.2
line 96.0 82.6 98.0 82.6 navy
text 158.0 71 "v_{out}" left size=7.2
text 78.0 54 "v_{ref}" center size=7.2
text 90.0 7 "positive reference" center bold size=7
arrow 204.0 79.6 296.0 79.6 navy
arrow 250.0 41.6 250.0 121.6 navy
text 296.0 69 "v_{in}" right size=7
text 255.0 117 "v_{out}" left size=7
pline 208.0 47.6 264.0 47.6 264.0 111.6 290.0 111.6 red
text 246.0 109 "+V_{sat}" right size=6.6
text 268.0 45 "−V_{sat}" left size=6.6
text 265.0 68 "v_{ref}" left size=6.8
text 250.0 7 "transfer" center bold size=7
arrow 338.0 53.6 434.0 53.6 navy
pline 342.0 53.6 368.0 53.6 368.0 105.6 400.0 105.6 400.0 53.6 428.0 53.6 red
text 368.0 42 "LTP" center size=6.8
text 400.0 42 "UTP" center size=6.8
text 384.0 111 "v_{out} high" center size=6.8
text 436.0 42 "v_{in}" center size=6.8
text 384.0 7 "window comparator" center bold size=7
:::

- **v_{in} > v_{ref}:** output high. **v_{in} < v_{ref}:** output low. The trip point is v_{ref}.
- A **negative reference** is made with −V_{EE} at the divider.
- A **bypass capacitor** at the divider keeps ripple away: f_{c} = 1/[2π(R_{1}∥R_{2})C_{BY}] must be far below the ripple frequency.
- **Single supply:** the output changes between about 0 and +V_{sat}.
- **Duty cycle:** with a positive trip point the output pulses of a sine wave are narrower than half a period, so the duty cycle depends on v_{ref}.

**Window comparator (double-ended limit detector):** two comparators find out whether a voltage lies **between two limits LTP and UTP**. It is used for checking supply voltages and for sorting parts.

:::note Example 3 (reference voltage)
V_{CC} = 15 V, R_{1} = 200 kΩ, R_{2} = 100 kΩ, C_{BY} = 10 µF. Find the trip point and the cutoff frequency of the bypass circuit.
v_{ref} = 15 × 100/300 = **5 V**. R_{1}∥R_{2} = 66.7 kΩ. f_{c} = 1/(2π × 66.7 × 10^{3} × 10 × 10^{−6}) = **0.24 Hz**: a ripple of 100 Hz is removed.
:::

# 3.5 Comparator with Hysteresis (Schmitt Trigger)

**Problem:** a real signal contains **noise**. Near the trip point the noise makes the output jump several times (false triggering).

**Solution: positive feedback.** A part of the output is fed back to the non-inverting input:

:::fig Comparator with hysteresis (Schmitt trigger)
type: draw
size: 460 140.9
poly 80.0 134.6 80.0 96.6 116.0 115.6 thin fill=blue
text 86.0 122 "−" center bold size=8
text 86.0 104 "+" center bold size=8
line 74.0 124.6 80.0 124.6 navy
line 74.0 106.6 80.0 106.6 navy
pline 48.0 106.6 74.0 106.6 navy
pline 48.0 106.6 48.0 63.6 navy
pline 48.0 63.6 79.0 63.6 81.2 67.2 85.5 60 89.8 67.2 94.2 60 98.5 67.2 102.8 60 105.0 63.6 136.0 63.6 navy
text 92.0 51 "R_{2}" center size=7.2
pline 136.0 63.6 136.0 115.6 navy
pline 116.0 115.6 136.0 115.6 navy
pline 48.0 63.6 48.0 60.6 51.6 58.4 44.4 54.1 51.6 49.8 44.4 45.4 51.6 41.1 44.4 36.8 48.0 34.6 48.0 31.6 navy
text 36.0 45 "R_{1}" right size=7.2
line 41.0 25.6 55.0 25.6 navy
line 43.5 22.6 52.5 22.6 navy
line 46.0 19.6 50.0 19.6 navy
line 48.0 31.6 48.0 25.6 navy
dot 48.0 63.6
dot 136.0 115.6
pline 74.0 124.6 46.0 124.6 navy
circle 44.0 124.6 2 thin fill=white
text 39.0 122 "v_{in}" right size=7.2
pline 136.0 115.6 148.0 115.6 navy
text 152.0 113 "v_{out}" left size=7.2
text 92.0 7 "inverting Schmitt trigger" center bold size=7
arrow 188.0 79.6 304.0 79.6 navy
arrow 244.0 35.6 244.0 131.6 navy
text 304.0 69 "v_{in}" right size=7
text 249.0 127 "v_{out}" left size=7
pline 194.0 113.6 268.0 113.6 268.0 45.6 294.0 45.6 red
pline 294.0 44 220.0 44 220.0 113.6 blue
arrow 268.0 91.6 268.0 69.6 red
arrow 220.0 69.6 220.0 91.6 blue
text 272.0 84 "UTP" left size=6.6
text 216.0 70 "LTP" right size=6.6
text 240.0 119 "+V_{sat}" right size=6.6
text 248.0 34 "−V_{sat}" left size=6.6
text 244.0 7 "hysteresis" center bold size=7
arrow 336.0 113.6 436.0 113.6 navy
pline 336.0 113.6 337.2 118.7 338.4 115.2 339.6 117.2 340.8 124 342.0 122.1 343.2 120.8 344.4 127.7 345.6 128.4 346.8 124.6 348.0 129.5 349.2 132.8 350.4 128.1 351.6 129.6 352.8 134.8 354.0 130.8 355.2 128.7 356.4 134 357.6 132.2 358.8 127 360.0 130.6 361.2 131.5 362.4 124.9 363.6 125.5 364.8 128.5 366.0 122.4 367.2 119.4 368.4 123.3 369.6 119.3 370.8 113.5 372.0 116.5 373.2 115.6 374.4 108.3 375.6 109.1 376.8 111.1 378.0 104.4 379.2 102.2 380.4 106.1 381.6 101.7 382.8 96.9 384.0 101 385.2 100.1 386.4 94 387.6 96.6 388.8 99.2 390.0 93.6 391.2 93.8 392.4 99 393.6 95.6 394.8 93.3 396.0 99.3 397.2 99.4 398.4 95.4 399.6 100.4 400.8 104.1 402.0 100 403.2 102.6 404.4 108.9 405.6 106.4 406.8 106.1 408.0 113.5 409.2 113.7 410.4 111 411.6 117.3 412.8 120.8 414.0 117 415.2 120.6 416.4 126.5 417.6 123.3 418.8 123.5 420.0 130.2 421.2 129 422.4 126 423.6 131.7 424.8 133.2 426.0 128.2 427.2 131.1 428.4 134.9 429.6 129.7 430.8 129 432.0 133.9 blue
text 332.0 111 "v_{in}" right size=7
line 336.0 123.6 432.0 123.6 hidden
line 336.0 103.6 432.0 103.6 hidden
text 436.0 123 "UTP" left size=6.2
text 436.0 99 "LTP" left size=6.2
arrow 336.0 59.6 436.0 59.6 navy
pline 336.0 75.6 343.0 75.6 343.0 43.6 378.0 43.6 378.0 75.6 416.0 75.6 416.0 43.6 432.0 43.6 red
text 332.0 57 "v_{out}" right size=7
text 386.0 7 "noisy signal, clean output" center bold size=7
:::

**B = R_{1}/(R_{1} + R_{2})**

- Output at +V_{sat}: the reference is **UTP = +BV_{sat}**. The output changes only when v_{in} rises above UTP.
- Output at −V_{sat}: the reference is **LTP = −BV_{sat}**. The output changes back only when v_{in} falls below LTP.
- **Hysteresis H = UTP − LTP = 2BV_{sat}**

Noise with a peak-to-peak value below H cannot cause false triggering. The positive feedback also makes the change of the output faster. A **speed-up capacitor** across R_{2} helps further.

**Non-inverting Schmitt trigger:** the input goes to R_{1}, and the inverting input is grounded: UTP = (R_{1}/R_{2})V_{sat}, LTP = −(R_{1}/R_{2})V_{sat}.

**Uses:** cleaning of noisy signals, square wave from sine wave, on-off control (thermostat).

:::note Example 4 (hysteresis)
R_{1} = 1 kΩ, R_{2} = 47 kΩ, V_{sat} = 13.5 V. Find the trip points and the hysteresis.
B = 1/48 = 0.0208. UTP = 0.0208 × 13.5 = **+0.281 V**, LTP = **−0.281 V**. H = **0.563 V**.
:::

# 3.6 Theory of Sinusoidal Oscillation

An **oscillator** makes an ac signal without an input signal. It needs only a dc supply. It is an amplifier with **positive feedback**.

:::fig Positive feedback and the loop gain AB
type: draw
size: 460 115.8
poly 66.0 75.6 126.0 75.6 126.0 103.6 66.0 103.6 thin fill=blue
text 96.0 87.1 "amplifier A" center size=7
poly 66.0 25.6 126.0 25.6 126.0 53.6 66.0 53.6 thin fill=cream
text 96.0 37.1 "feedback B" center size=7
pline 126.0 89.6 172.0 89.6 172.0 39.6 126.0 39.6 navy
pline 66.0 39.6 20.0 39.6 20.0 89.6 66.0 89.6 navy
arrow 46.0 89.6 65.0 89.6 navy
arrow 146.0 39.6 127.0 39.6 navy
text 42.0 95 "v_{in}" center size=7
text 152.0 95 "v_{out}" center size=7
text 42.0 29 "v_{f}" center size=7
pline 172.0 89.6 192.0 89.6 navy
text 196.0 87 "sine wave" left size=7
dot 172.0 89.6
text 96.0 7 "loop of an oscillator" center bold size=7
arrow 266.0 97.6 376.0 97.6 navy
pline 266.0 97.6 267.0 102.7 268.0 106.7 269.0 109.2 270.0 109.8 271.0 108.6 272.0 105.8 273.0 101.9 274.0 97.6 275.0 93.5 276.0 90.3 277.0 88.3 278.0 87.8 279.0 88.8 280.0 91.1 281.0 94.2 282.0 97.6 283.0 100.9 284.0 103.5 285.0 105 286.0 105.4 287.0 104.6 288.0 102.8 289.0 100.4 290.0 97.6 291.0 95 292.0 92.9 293.0 91.6 294.0 91.3 295.0 92 296.0 93.4 297.0 95.4 298.0 97.6 299.0 99.7 300.0 101.4 301.0 102.4 302.0 102.6 303.0 102.1 304.0 101 305.0 99.4 306.0 97.6 307.0 95.9 308.0 94.6 309.0 93.8 310.0 93.6 311.0 94 312.0 94.9 313.0 96.2 314.0 97.6 315.0 98.9 316.0 100 317.0 100.7 318.0 100.8 319.0 100.5 320.0 99.8 321.0 98.7 322.0 97.6 323.0 96.5 324.0 95.7 325.0 95.2 326.0 95 327.0 95.3 328.0 95.9 329.0 96.7 330.0 97.6 331.0 98.5 332.0 99.1 333.0 99.6 334.0 99.7 335.0 99.5 336.0 99 337.0 98.3 338.0 97.6 339.0 96.9 340.0 96.4 341.0 96 342.0 95.9 343.0 96.1 344.0 96.5 345.0 97 346.0 97.6 347.0 98.2 348.0 98.6 349.0 98.9 350.0 98.9 351.0 98.8 352.0 98.5 353.0 98.1 354.0 97.6 355.0 97.2 356.0 96.8 357.0 96.6 358.0 96.5 359.0 96.6 360.0 96.9 361.0 97.2 362.0 97.6 363.0 98 364.0 98.2 365.0 98.4 366.0 98.4 blue
text 380.0 95 "AB < 1: dies out" left size=6.8
arrow 266.0 65.6 376.0 65.6 navy
pline 266.0 65.6 267.0 66.2 268.0 66.7 269.0 67.1 270.0 67.2 271.0 67.1 272.0 66.8 273.0 66.3 274.0 65.6 275.0 64.9 276.0 64.3 277.0 63.8 278.0 63.6 279.0 63.8 280.0 64.2 281.0 64.8 282.0 65.6 283.0 66.4 284.0 67.2 285.0 67.7 286.0 67.9 287.0 67.8 288.0 67.3 289.0 66.6 290.0 65.6 291.0 64.6 292.0 63.7 293.0 63.1 294.0 62.8 295.0 62.9 296.0 63.5 297.0 64.4 298.0 65.6 299.0 66.8 300.0 67.9 301.0 68.6 302.0 69 303.0 68.8 304.0 68.1 305.0 67 306.0 65.6 307.0 64.2 308.0 62.9 309.0 61.9 310.0 61.6 311.0 61.8 312.0 62.6 313.0 63.9 314.0 65.6 315.0 67.3 316.0 68.9 317.0 70 318.0 70.5 319.0 70.2 320.0 69.2 321.0 67.6 322.0 65.6 323.0 63.5 324.0 61.7 325.0 60.3 326.0 59.8 327.0 60.1 328.0 61.3 329.0 63.2 330.0 65.6 331.0 68.1 332.0 70.3 333.0 71.9 334.0 72.6 335.0 72.2 336.0 70.8 337.0 68.5 338.0 65.6 339.0 62.6 340.0 59.9 341.0 58 342.0 57.2 343.0 57.7 344.0 59.4 345.0 62.2 346.0 65.6 347.0 69.2 348.0 72.4 349.0 74.7 350.0 75.6 351.0 75.1 352.0 73 353.0 69.7 354.0 65.6 355.0 61.3 356.0 57.5 357.0 54.7 358.0 53.6 359.0 54.2 360.0 56.7 361.0 60.7 362.0 65.6 363.0 70.8 364.0 75.4 365.0 78.6 366.0 80 blue
text 380.0 63 "AB > 1: grows" left size=6.8
arrow 266.0 33.6 376.0 33.6 navy
pline 266.0 33.6 267.0 37.2 268.0 40.2 269.0 42.2 270.0 42.9 271.0 42.2 272.0 40.2 273.0 37.2 274.0 33.6 275.0 30 276.0 27 277.0 25 278.0 24.3 279.0 25 280.0 27 281.0 30 282.0 33.6 283.0 37.2 284.0 40.2 285.0 42.2 286.0 42.9 287.0 42.2 288.0 40.2 289.0 37.2 290.0 33.6 291.0 30 292.0 27 293.0 25 294.0 24.3 295.0 25 296.0 27 297.0 30 298.0 33.6 299.0 37.2 300.0 40.2 301.0 42.2 302.0 42.9 303.0 42.2 304.0 40.2 305.0 37.2 306.0 33.6 307.0 30 308.0 27 309.0 25 310.0 24.3 311.0 25 312.0 27 313.0 30 314.0 33.6 315.0 37.2 316.0 40.2 317.0 42.2 318.0 42.9 319.0 42.2 320.0 40.2 321.0 37.2 322.0 33.6 323.0 30 324.0 27 325.0 25 326.0 24.3 327.0 25 328.0 27 329.0 30 330.0 33.6 331.0 37.2 332.0 40.2 333.0 42.2 334.0 42.9 335.0 42.2 336.0 40.2 337.0 37.2 338.0 33.6 339.0 30 340.0 27 341.0 25 342.0 24.3 343.0 25 344.0 27 345.0 30 346.0 33.6 347.0 37.2 348.0 40.2 349.0 42.2 350.0 42.9 351.0 42.2 352.0 40.2 353.0 37.2 354.0 33.6 355.0 30 356.0 27 357.0 25 358.0 24.3 359.0 25 360.0 27 361.0 30 362.0 33.6 363.0 37.2 364.0 40.2 365.0 42.2 366.0 42.9 red
text 380.0 31 "AB = 1: constant" left size=6.8
:::

The amplifier gives v_{out} = Av_{in}, and the feedback circuit gives v_{f} = Bv_{out} = **ABv_{in}**. If v_{f} is equal to v_{in} in size and phase, the circuit feeds itself.

**Conditions (Barkhausen):**

1. The **loop gain** is **AB = 1**.
2. The **phase shift around the loop is 0° (or 360°)**.

- **AB < 1:** the oscillation dies out.
- **AB > 1:** it grows until the output is limited.
- **Starting:** the free electrons in the resistors make a very small **thermal noise** with all frequencies. Only one frequency has the correct phase; it is amplified. So AB must be **a little larger than 1 at the start**, and it falls to 1 when the desired size is reached (by saturation or by a lamp, diode or JFET).

# 3.7 Wien-Bridge Oscillator

It is the standard oscillator for **5 Hz to about 1 MHz**.

:::fig Lead-lag circuit and Wien-bridge oscillator
type: draw
size: 460 166
pline 14.0 117.6 22.0 117.6 navy
pline 22.0 117.6 37.0 117.6 navy
pline 41.0 117.6 56.0 117.6 navy
pline 37.0 109.6 37.0 125.6 thick
pline 41.0 109.6 41.0 125.6 thick
text 39.0 128 "C" center size=7.2
pline 56.0 117.6 65.0 117.6 66.8 121.2 70.5 114 74.2 121.2 77.8 114 81.5 121.2 85.2 114 87.0 117.6 96.0 117.6 navy
text 76.0 124 "R" center size=7.2
pline 96.0 117.6 134.0 117.6 navy
pline 102.0 117.6 102.0 104.6 105.6 102.8 98.4 99.1 105.6 95.4 98.4 91.8 105.6 88.1 98.4 84.4 102.0 82.6 102.0 69.6 navy
text 91.0 91 "R" right size=7.2
pline 124.0 117.6 124.0 95.6 navy
pline 124.0 91.6 124.0 69.6 navy
pline 116.0 95.6 132.0 95.6 thick
pline 116.0 91.6 132.0 91.6 thick
text 138.0 91 "C" left size=7.2
pline 102.0 69.6 124.0 69.6 navy
line 113.0 69.6 113.0 63.6 navy
line 106.0 63.6 120.0 63.6 navy
line 108.5 60.6 117.5 60.6 navy
line 111.0 57.6 115.0 57.6 navy
circle 12.0 117.6 2 thin fill=white
text 7.0 115 "v_{in}" right size=7.2
text 138.0 115 "v_{out}" left size=7.2
dot 102.0 117.6
dot 124.0 117.6
text 74.0 41 "lead-lag circuit" center bold size=7
arrow 190.0 69.6 286.0 69.6 navy
arrow 190.0 69.6 190.0 133.6 navy
text 286.0 58 "f" right size=7
text 194.0 129 "B" left size=7
pline 194.0 73.2 195.0 73.4 196.0 73.7 197.0 74 198.0 74.4 199.0 74.7 200.0 75.1 201.0 75.5 202.0 75.9 203.0 76.4 204.0 76.9 205.0 77.5 206.0 78 207.0 78.7 208.0 79.3 209.0 80 210.0 80.8 211.0 81.6 212.0 82.5 213.0 83.5 214.0 84.5 215.0 85.5 216.0 86.7 217.0 87.9 218.0 89.3 219.0 90.7 220.0 92.2 221.0 93.7 222.0 95.4 223.0 97.2 224.0 99 225.0 101 226.0 102.9 227.0 105 228.0 107 229.0 109 230.0 111 231.0 112.8 232.0 114.4 233.0 115.7 234.0 116.7 235.0 117.4 236.0 117.6 237.0 117.4 238.0 116.7 239.0 115.7 240.0 114.4 241.0 112.8 242.0 111 243.0 109 244.0 107 245.0 105 246.0 102.9 247.0 101 248.0 99 249.0 97.2 250.0 95.4 251.0 93.7 252.0 92.2 253.0 90.7 254.0 89.3 255.0 87.9 256.0 86.7 257.0 85.5 258.0 84.5 259.0 83.5 260.0 82.5 261.0 81.6 262.0 80.8 263.0 80 264.0 79.3 265.0 78.7 266.0 78 267.0 77.5 268.0 76.9 269.0 76.4 270.0 75.9 271.0 75.5 272.0 75.1 273.0 74.7 274.0 74.4 275.0 74 276.0 73.7 277.0 73.4 278.0 73.2 279.0 72.9 red
line 236.0 69.6 236.0 117.6 hidden
text 236.0 58 "f_{r}" center size=7
text 186.0 115 "1/3" right size=7
line 190.0 117.6 236.0 117.6 hidden
text 238.0 41 "gain of the circuit" center bold size=7
poly 368.0 136.6 368.0 98.6 404.0 117.6 thin fill=blue
text 374.0 124 "−" center bold size=8
text 374.0 106 "+" center bold size=8
line 362.0 126.6 368.0 126.6 navy
line 362.0 108.6 368.0 108.6 navy
pline 344.0 126.6 362.0 126.6 navy
pline 344.0 147.6 368.0 147.6 370.2 151.2 374.5 144 378.8 151.2 383.2 144 387.5 151.2 391.8 144 394.0 147.6 418.0 147.6 navy
text 381.0 154 "2R′" center size=7.2
pline 344.0 126.6 344.0 147.6 navy
pline 418.0 147.6 418.0 117.6 navy
pline 404.0 117.6 418.0 117.6 navy
pline 314.0 126.6 314.0 99.1 317.6 96.9 310.4 92.6 317.6 88.3 310.4 83.9 317.6 79.6 310.4 75.3 314.0 73.1 314.0 45.6 navy
text 305.0 83.5 "R′" right size=7.2
pline 314.0 126.6 344.0 126.6 navy
line 307.0 39.6 321.0 39.6 navy
line 309.5 36.6 318.5 36.6 navy
line 312.0 33.6 316.0 33.6 navy
line 314.0 45.6 314.0 39.6 navy
dot 344.0 126.6
dot 418.0 117.6
pline 362.0 108.6 354.0 108.6 354.0 75.6 navy
pline 354.0 75.6 358.0 75.6 navy
pline 358.0 75.6 369.0 75.6 navy
pline 373.0 75.6 384.0 75.6 navy
pline 369.0 67.6 369.0 83.6 thick
pline 373.0 67.6 373.0 83.6 thick
text 371.0 85 "C" center size=7.2
pline 384.0 75.6 392.0 75.6 393.5 79.2 396.5 72 399.5 79.2 402.5 72 405.5 79.2 408.5 72 410.0 75.6 418.0 75.6 navy
text 401.0 82 "R" center size=7.2
pline 418.0 75.6 418.0 117.6 navy
dot 354.0 75.6
pline 354.0 75.6 354.0 63.6 navy
pline 354.0 63.6 354.0 57.6 357.6 56.1 350.4 53.1 357.6 50.1 350.4 47.1 357.6 44.1 350.4 41.1 354.0 39.6 354.0 33.6 navy
text 345.0 46 "R" right size=7.2
pline 354.0 63.6 372.0 63.6 navy
pline 372.0 63.6 372.0 50.6 navy
pline 372.0 46.6 372.0 33.6 navy
pline 364.0 50.6 380.0 50.6 thick
pline 364.0 46.6 380.0 46.6 thick
text 383.0 46 "C" left size=7.2
pline 354.0 33.6 372.0 33.6 navy
line 363.0 33.6 363.0 27.6 navy
line 356.0 27.6 370.0 27.6 navy
line 358.5 24.6 367.5 24.6 navy
line 361.0 21.6 365.0 21.6 navy
dot 354.0 63.6
pline 418.0 117.6 426.0 117.6 navy
text 429.0 115 "v_{out}" left size=7
text 372.0 7 "oscillator" center bold size=7
:::

**Lead-lag circuit:** at very low frequencies the series capacitor is open, at very high frequencies the parallel capacitor is a short. Between them the output is largest at the **resonant frequency**, where **B = 1/3** and the **phase is 0°**:

B = 1/√[9 + (X_{C}/R − R/X_{C})^{2}]. It is largest for X_{C} = R:

**f_{r} = 1/(2πRC)**

**Working:** positive feedback goes through the lead-lag circuit to the non-inverting input. Negative feedback goes through the divider 2R′ and R′ to the inverting input. The closed-loop gain is

**A = 2R′/R′ + 1 = 3**, so AB = 3 × 1/3 = **1**

**Starting:** R′ is a **tungsten lamp**. It is cold at first and its resistance is below R′, so A > 3 and the oscillation grows. The current heats the lamp until its resistance is exactly R′: A = 3. The four branches form a **Wien bridge**.

:::note Example 5 (Wien bridge)
R = 10 kΩ, C = 0.01 µF. Find the frequency. Which R gives 2 kHz with the same C?
f_{r} = 1/(2π × 10^{4} × 10^{−8}) = **1.59 kHz**. For 2 kHz: R = 1/(2π × 2000 × 10^{−8}) = **7.96 kΩ**.
:::

# 3.8 RC Phase-Shift Oscillator

:::fig RC phase-shift oscillator
type: draw
size: 460 176
poly 114.0 142.6 114.0 104.6 150.0 123.6 thin fill=blue
text 120.0 130 "−" center bold size=8
text 120.0 112 "+" center bold size=8
line 108.0 132.6 114.0 132.6 navy
line 108.0 114.6 114.0 114.6 navy
pline 70.0 132.6 108.0 132.6 navy
pline 70.0 157.6 110.0 157.6 112.2 161.2 116.5 154 120.8 161.2 125.2 154 129.5 161.2 133.8 154 136.0 157.6 176.0 157.6 navy
text 123.0 164 "R_{f} = 29R" center size=7.2
pline 70.0 132.6 70.0 157.6 navy
pline 176.0 157.6 176.0 123.6 navy
pline 150.0 123.6 176.0 123.6 navy
dot 70.0 132.6
dot 176.0 123.6
pline 108.0 114.6 98.0 114.6 98.0 101.6 navy
line 98.0 101.6 98.0 95.6 navy
line 91.0 95.6 105.0 95.6 navy
line 93.5 92.6 102.5 92.6 navy
line 96.0 89.6 100.0 89.6 navy
pline 176.0 123.6 196.0 123.6 navy
text 200.0 121 "v_{out}" left size=7.2
pline 176.0 123.6 176.0 71.6 navy
pline 176.0 71.6 161.0 71.6 navy
pline 157.0 71.6 142.0 71.6 navy
pline 161.0 79.6 161.0 63.6 thick
pline 157.0 79.6 157.0 63.6 thick
text 159.0 82 "C" center size=7.2
pline 142.0 71.6 132.0 71.6 navy
dot 136.0 71.6
pline 136.0 71.6 136.0 63.6 139.6 61.9 132.4 58.6 139.6 55.3 132.4 51.9 139.6 48.6 132.4 45.3 136.0 43.6 136.0 35.6 navy
text 147.0 51 "R" left size=7.2
line 136.0 35.6 136.0 29.6 navy
line 129.0 29.6 143.0 29.6 navy
line 131.5 26.6 140.5 26.6 navy
line 134.0 23.6 138.0 23.6 navy
pline 132.0 71.6 117.0 71.6 navy
pline 113.0 71.6 98.0 71.6 navy
pline 117.0 79.6 117.0 63.6 thick
pline 113.0 79.6 113.0 63.6 thick
text 115.0 82 "C" center size=7.2
pline 98.0 71.6 88.0 71.6 navy
dot 92.0 71.6
pline 92.0 71.6 92.0 63.6 95.6 61.9 88.4 58.6 95.6 55.3 88.4 51.9 95.6 48.6 88.4 45.3 92.0 43.6 92.0 35.6 navy
text 103.0 51 "R" left size=7.2
line 92.0 35.6 92.0 29.6 navy
line 85.0 29.6 99.0 29.6 navy
line 87.5 26.6 96.5 26.6 navy
line 90.0 23.6 94.0 23.6 navy
pline 88.0 71.6 73.0 71.6 navy
pline 69.0 71.6 54.0 71.6 navy
pline 73.0 79.6 73.0 63.6 thick
pline 69.0 79.6 69.0 63.6 thick
text 71.0 82 "C" center size=7.2
pline 54.0 71.6 44.0 71.6 navy
pline 44.0 71.6 30.0 71.6 navy
pline 30.0 71.6 30.0 132.6 navy
pline 30.0 132.6 39.0 132.6 40.8 136.2 44.5 129 48.2 136.2 51.8 129 55.5 136.2 59.2 129 61.0 132.6 70.0 132.6 navy
text 50.0 139 "R" center size=7.2
text 110.0 7 "op-amp circuit" center bold size=7
text 350.0 147 "each RC section shifts the phase by 60°" center size=7
arrow 350.0 93.6 386.0 93.6 red
text 400.0 91 "v_{out}" center size=7
arrow 350.0 93.6 365.5 120.4 navy
text 372.0 126.7 "60°" center size=7
arrow 350.0 93.6 336.7 116.7 navy
text 330.6 121.7 "120°" center size=7
arrow 350.0 93.6 327.1 93.6 red
text 315.9 91 "180°" center size=7
text 350.0 7 "phase of the three sections" center bold size=7
:::

The inverting amplifier gives a phase shift of **180°**. The other 180° come from **three RC sections**, about **60° each**. The sum is 360° at only one frequency:

**f = 1/(2πRC√6)**

At this frequency the network has the feedback fraction **B = 1/29**, so the amplifier needs a gain of at least **29**: R_{f} = 29R.

- **Advantages:** simple, no coil, good for low frequencies (audio).
- **Disadvantages:** the frequency is difficult to change, because three elements must be changed together; less used than the Wien bridge.
- Two or four sections are also possible; two would need 90° each, which cannot be reached.

:::note Example 6 (RC phase shift)
R = 10 kΩ, C = 0.01 µF. Find the frequency and R_{f}.
f = 1/(2π × 10^{4} × 10^{−8} × 2.449) = **650 Hz**. R_{f} = 29 × 10 kΩ = **290 kΩ**.
:::

# 3.9 Colpitts Oscillator

For **1 to 500 MHz** an LC **tank circuit** sets the frequency.

:::fig Colpitts oscillator
type: draw
size: 460 170
circle 85.0 97.6 14.5 thin fill=cream
line 70.0 97.6 80.0 97.6 navy
line 80.0 89.6 80.0 105.6 thick
line 80.0 101.6 92.0 108.6 navy
arrow 80.0 93.6 92.0 86.6 navy
line 86.0 153.6 98.0 153.6 thick
text 92.0 158 "+V_{CC}" center bold size=7.2
pline 36.0 153.6 36.0 138.6 39.6 136.4 32.4 132.1 39.6 127.8 32.4 123.4 39.6 119.1 32.4 114.8 36.0 112.6 36.0 97.6 navy
text 24.0 123 "R_{1}" right size=7.2
pline 36.0 97.6 36.0 92.6 39.6 90.4 32.4 86.1 39.6 81.8 32.4 77.4 39.6 73.1 32.4 68.8 36.0 66.6 36.0 61.6 navy
text 24.0 77 "R_{2}" right size=7.2
pline 36.0 97.6 70.0 97.6 navy
dot 36.0 97.6
pline 92.0 127.6 92.0 108.6 navy
pline 36.0 153.6 92.0 153.6 navy
pline 92.0 86.6 92.0 87.1 95.6 84.9 88.4 80.6 95.6 76.3 88.4 71.9 95.6 67.6 88.4 63.3 92.0 61.1 92.0 61.6 navy
text 79.0 71.5 "R_{E}" right size=7.2
line 29.0 55.6 43.0 55.6 navy
line 31.5 52.6 40.5 52.6 navy
line 34.0 49.6 38.0 49.6 navy
line 36.0 61.6 36.0 55.6 navy
line 85.0 55.6 99.0 55.6 navy
line 87.5 52.6 96.5 52.6 navy
line 90.0 49.6 94.0 49.6 navy
line 92.0 61.6 92.0 55.6 navy
dot 92.0 153.6
pline 92.0 153.6 92.0 153.6 92.0 153.6 94.2 153.1 95.8 151.8 96.4 150.1 95.8 148.4 94.2 147.1 92.0 146.6 92.0 146.6 94.2 146.1 95.8 144.8 96.4 143.1 95.8 141.4 94.2 140.1 92.0 139.6 92.0 139.6 94.2 139.1 95.8 137.8 96.4 136.1 95.8 134.4 94.2 133.1 92.0 132.6 92.0 132.6 94.2 132.1 95.8 130.8 96.4 129.1 95.8 127.4 94.2 126.1 92.0 125.6 92.0 125.6 navy
text 82.0 138 "RFC" right size=6.8
pline 92.0 125.6 92.0 108.6 navy
pline 92.0 86.6 118.0 86.6 navy
pline 118.0 86.6 118.0 76.1 navy
pline 118.0 72.1 118.0 61.6 navy
pline 110.0 76.1 126.0 76.1 thick
pline 110.0 72.1 126.0 72.1 thick
line 118.0 61.6 118.0 55.6 navy
line 111.0 55.6 125.0 55.6 navy
line 113.5 52.6 122.5 52.6 navy
line 116.0 49.6 120.0 49.6 navy
dot 92.0 86.6
text 129.0 72 "C_{E}" left size=6.6
dot 92.0 119.6
pline 92.0 119.6 108.0 119.6 navy
pline 108.0 119.6 116.0 119.6 navy
pline 120.0 119.6 128.0 119.6 navy
pline 116.0 111.6 116.0 127.6 thick
pline 120.0 111.6 120.0 127.6 thick
text 118.0 129 "C_{3}" center size=7.2
pline 128.0 119.6 196.0 119.6 navy
pline 196.0 119.6 196.0 105.1 navy
pline 196.0 101.1 196.0 86.6 navy
pline 188.0 105.1 204.0 105.1 thick
pline 188.0 101.1 204.0 101.1 thick
text 181.0 100.5 "C_{1}" right size=7.2
pline 196.0 86.6 196.0 72.1 navy
pline 196.0 68.1 196.0 53.6 navy
pline 188.0 72.1 204.0 72.1 thick
pline 188.0 68.1 204.0 68.1 thick
text 181.0 67.5 "C_{2}" right size=7.2
pline 240.0 119.6 240.0 100.6 240.0 100.6 242.2 100.1 243.8 98.8 244.4 97.1 243.8 95.4 242.2 94.1 240.0 93.6 240.0 93.6 242.2 93.1 243.8 91.8 244.4 90.1 243.8 88.4 242.2 87.1 240.0 86.6 240.0 86.6 242.2 86.1 243.8 84.8 244.4 83.1 243.8 81.4 242.2 80.1 240.0 79.6 240.0 79.6 242.2 79.1 243.8 77.8 244.4 76.1 243.8 74.4 242.2 73.1 240.0 72.6 240.0 53.6 navy
text 252.0 84 "L" left size=7.2
pline 196.0 119.6 240.0 119.6 navy
pline 196.0 53.6 240.0 53.6 navy
line 196.0 86.6 214.0 86.6 navy
line 207.0 86.6 221.0 86.6 navy
line 209.5 83.6 218.5 83.6 navy
line 212.0 80.6 216.0 80.6 navy
dot 196.0 86.6
pline 196.0 53.6 196.0 31.6 10.0 31.6 10.0 97.6 navy
pline 10.0 97.6 21.0 97.6 navy
pline 25.0 97.6 36.0 97.6 navy
pline 21.0 89.6 21.0 105.6 thick
pline 25.0 89.6 25.0 105.6 thick
text 23.0 108 "C_{4}" center size=7.2
arrow 146.0 31.6 126.0 31.6 red
text 136.0 21 "feedback" center size=6.8
text 116.0 7 "circuit" center bold size=7
pline 332.0 129.6 332.0 115.1 navy
pline 332.0 111.1 332.0 96.6 navy
pline 324.0 115.1 340.0 115.1 thick
pline 324.0 111.1 340.0 111.1 thick
text 317.0 110.5 "C_{1}" right size=7.2
pline 332.0 96.6 332.0 82.1 navy
pline 332.0 78.1 332.0 63.6 navy
pline 324.0 82.1 340.0 82.1 thick
pline 324.0 78.1 340.0 78.1 thick
text 317.0 77.5 "C_{2}" right size=7.2
pline 376.0 129.6 376.0 110.6 376.0 110.6 378.2 110.1 379.8 108.8 380.4 107.1 379.8 105.4 378.2 104.1 376.0 103.6 376.0 103.6 378.2 103.1 379.8 101.8 380.4 100.1 379.8 98.4 378.2 97.1 376.0 96.6 376.0 96.6 378.2 96.1 379.8 94.8 380.4 93.1 379.8 91.4 378.2 90.1 376.0 89.6 376.0 89.6 378.2 89.1 379.8 87.8 380.4 86.1 379.8 84.4 378.2 83.1 376.0 82.6 376.0 63.6 navy
text 388.0 94 "L" left size=7.2
pline 332.0 129.6 376.0 129.6 navy
pline 332.0 63.6 376.0 63.6 navy
line 332.0 96.6 350.0 96.6 navy
line 343.0 96.6 357.0 96.6 navy
line 345.5 93.6 354.5 93.6 navy
line 348.0 90.6 352.0 90.6 navy
dot 332.0 96.6
text 352.0 39 "tank circuit" center bold size=7
pline 332.0 129.6 312.0 129.6 navy
text 309.0 127 "v_{out}" right size=7
pline 332.0 63.6 312.0 63.6 navy
text 309.0 61 "v_{f}" right size=7
:::

The amplifier is a CE stage (180°). The tank is tapped between **C_{1} and C_{2}**. The tap is grounded, so the voltages at the two ends are opposite: the tank gives another 180°. The voltage of C_{2} is fed back to the base.

**f_{r} = 1/(2π√(LC)), C = C_{1}C_{2}/(C_{1} + C_{2})**

**Feedback fraction:** the same current flows through both capacitors, so B = v_{f}/v_{out} = X_{C2}/X_{C1} = **C_{1}/C_{2}**

**Starting condition: A > C_{2}/C_{1}**

- The collector is fed through a **radio-frequency choke (RFC)**: short for dc, open for ac.
- For a tank with low quality factor (Q < 10) the frequency is lower by √(Q^{2}/(Q^{2} + 1)).
- The load is coupled loosely (small capacitor or a link coil), so that Q stays high.

:::note Example 7 (Colpitts)
C_{1} = 1 nF, C_{2} = 10 nF, L = 15 µH. Find f_{r}, B and the smallest gain.
C = 10/11 = 0.909 nF. f_{r} = 1/(2π√(15 × 10^{−6} × 0.909 × 10^{−9})) = **1.36 MHz**. B = **0.1**. A_{min} = **10**.
:::

# 3.10 Hartley Oscillator

:::fig Hartley oscillator
type: draw
size: 460 170
circle 85.0 97.6 14.5 thin fill=cream
line 70.0 97.6 80.0 97.6 navy
line 80.0 89.6 80.0 105.6 thick
line 80.0 101.6 92.0 108.6 navy
arrow 80.0 93.6 92.0 86.6 navy
line 86.0 153.6 98.0 153.6 thick
text 92.0 158 "+V_{CC}" center bold size=7.2
pline 36.0 153.6 36.0 138.6 39.6 136.4 32.4 132.1 39.6 127.8 32.4 123.4 39.6 119.1 32.4 114.8 36.0 112.6 36.0 97.6 navy
text 24.0 123 "R_{1}" right size=7.2
pline 36.0 97.6 36.0 92.6 39.6 90.4 32.4 86.1 39.6 81.8 32.4 77.4 39.6 73.1 32.4 68.8 36.0 66.6 36.0 61.6 navy
text 24.0 77 "R_{2}" right size=7.2
pline 36.0 97.6 70.0 97.6 navy
dot 36.0 97.6
pline 92.0 127.6 92.0 108.6 navy
pline 36.0 153.6 92.0 153.6 navy
pline 92.0 86.6 92.0 87.1 95.6 84.9 88.4 80.6 95.6 76.3 88.4 71.9 95.6 67.6 88.4 63.3 92.0 61.1 92.0 61.6 navy
text 79.0 71.5 "R_{E}" right size=7.2
line 29.0 55.6 43.0 55.6 navy
line 31.5 52.6 40.5 52.6 navy
line 34.0 49.6 38.0 49.6 navy
line 36.0 61.6 36.0 55.6 navy
line 85.0 55.6 99.0 55.6 navy
line 87.5 52.6 96.5 52.6 navy
line 90.0 49.6 94.0 49.6 navy
line 92.0 61.6 92.0 55.6 navy
dot 92.0 153.6
pline 92.0 153.6 92.0 153.6 92.0 153.6 94.2 153.1 95.8 151.8 96.4 150.1 95.8 148.4 94.2 147.1 92.0 146.6 92.0 146.6 94.2 146.1 95.8 144.8 96.4 143.1 95.8 141.4 94.2 140.1 92.0 139.6 92.0 139.6 94.2 139.1 95.8 137.8 96.4 136.1 95.8 134.4 94.2 133.1 92.0 132.6 92.0 132.6 94.2 132.1 95.8 130.8 96.4 129.1 95.8 127.4 94.2 126.1 92.0 125.6 92.0 125.6 navy
text 82.0 138 "RFC" right size=6.8
pline 92.0 125.6 92.0 108.6 navy
pline 92.0 86.6 118.0 86.6 navy
pline 118.0 86.6 118.0 76.1 navy
pline 118.0 72.1 118.0 61.6 navy
pline 110.0 76.1 126.0 76.1 thick
pline 110.0 72.1 126.0 72.1 thick
line 118.0 61.6 118.0 55.6 navy
line 111.0 55.6 125.0 55.6 navy
line 113.5 52.6 122.5 52.6 navy
line 116.0 49.6 120.0 49.6 navy
dot 92.0 86.6
text 129.0 72 "C_{E}" left size=6.6
dot 92.0 119.6
pline 92.0 119.6 108.0 119.6 navy
pline 108.0 119.6 116.0 119.6 navy
pline 120.0 119.6 128.0 119.6 navy
pline 116.0 111.6 116.0 127.6 thick
pline 120.0 111.6 120.0 127.6 thick
text 118.0 129 "C_{3}" center size=7.2
pline 128.0 119.6 196.0 119.6 navy
pline 196.0 119.6 196.0 117.1 196.0 117.1 198.2 116.6 199.8 115.4 200.4 113.6 199.8 111.8 198.2 110.6 196.0 110.1 196.0 110.1 198.2 109.6 199.8 108.4 200.4 106.6 199.8 104.8 198.2 103.6 196.0 103.1 196.0 103.1 198.2 102.6 199.8 101.4 200.4 99.6 199.8 97.8 198.2 96.6 196.0 96.1 196.0 96.1 198.2 95.6 199.8 94.4 200.4 92.6 199.8 90.8 198.2 89.6 196.0 89.1 196.0 86.6 navy
text 186.0 101 "L_{1}" right size=7.2
pline 196.0 86.6 196.0 84.1 196.0 84.1 198.2 83.6 199.8 82.4 200.4 80.6 199.8 78.8 198.2 77.6 196.0 77.1 196.0 77.1 198.2 76.6 199.8 75.4 200.4 73.6 199.8 71.8 198.2 70.6 196.0 70.1 196.0 70.1 198.2 69.6 199.8 68.4 200.4 66.6 199.8 64.8 198.2 63.6 196.0 63.1 196.0 63.1 198.2 62.6 199.8 61.4 200.4 59.6 199.8 57.8 198.2 56.6 196.0 56.1 196.0 53.6 navy
text 186.0 68 "L_{2}" right size=7.2
pline 240.0 119.6 240.0 88.6 navy
pline 240.0 84.6 240.0 53.6 navy
pline 232.0 88.6 248.0 88.6 thick
pline 232.0 84.6 248.0 84.6 thick
text 255.0 84 "C" left size=7.2
pline 196.0 119.6 240.0 119.6 navy
pline 196.0 53.6 240.0 53.6 navy
line 196.0 86.6 214.0 86.6 navy
line 207.0 86.6 221.0 86.6 navy
line 209.5 83.6 218.5 83.6 navy
line 212.0 80.6 216.0 80.6 navy
dot 196.0 86.6
pline 196.0 53.6 196.0 31.6 10.0 31.6 10.0 97.6 navy
pline 10.0 97.6 21.0 97.6 navy
pline 25.0 97.6 36.0 97.6 navy
pline 21.0 89.6 21.0 105.6 thick
pline 25.0 89.6 25.0 105.6 thick
text 23.0 108 "C_{4}" center size=7.2
arrow 146.0 31.6 126.0 31.6 red
text 136.0 21 "feedback" center size=6.8
text 116.0 7 "circuit" center bold size=7
pline 332.0 129.6 332.0 127.1 332.0 127.1 334.2 126.6 335.8 125.4 336.4 123.6 335.8 121.8 334.2 120.6 332.0 120.1 332.0 120.1 334.2 119.6 335.8 118.4 336.4 116.6 335.8 114.8 334.2 113.6 332.0 113.1 332.0 113.1 334.2 112.6 335.8 111.4 336.4 109.6 335.8 107.8 334.2 106.6 332.0 106.1 332.0 106.1 334.2 105.6 335.8 104.4 336.4 102.6 335.8 100.8 334.2 99.6 332.0 99.1 332.0 96.6 navy
text 322.0 111 "L_{1}" right size=7.2
pline 332.0 96.6 332.0 94.1 332.0 94.1 334.2 93.6 335.8 92.4 336.4 90.6 335.8 88.8 334.2 87.6 332.0 87.1 332.0 87.1 334.2 86.6 335.8 85.4 336.4 83.6 335.8 81.8 334.2 80.6 332.0 80.1 332.0 80.1 334.2 79.6 335.8 78.4 336.4 76.6 335.8 74.8 334.2 73.6 332.0 73.1 332.0 73.1 334.2 72.6 335.8 71.4 336.4 69.6 335.8 67.8 334.2 66.6 332.0 66.1 332.0 63.6 navy
text 322.0 78 "L_{2}" right size=7.2
pline 376.0 129.6 376.0 98.6 navy
pline 376.0 94.6 376.0 63.6 navy
pline 368.0 98.6 384.0 98.6 thick
pline 368.0 94.6 384.0 94.6 thick
text 391.0 94 "C" left size=7.2
pline 332.0 129.6 376.0 129.6 navy
pline 332.0 63.6 376.0 63.6 navy
line 332.0 96.6 350.0 96.6 navy
line 343.0 96.6 357.0 96.6 navy
line 345.5 93.6 354.5 93.6 navy
line 348.0 90.6 352.0 90.6 navy
dot 332.0 96.6
text 352.0 39 "tank circuit" center bold size=7
pline 332.0 129.6 312.0 129.6 navy
text 309.0 127 "v_{out}" right size=7
pline 332.0 63.6 312.0 63.6 navy
text 309.0 61 "v_{f}" right size=7
:::

It works like the Colpitts oscillator, but the tank is tapped at the **coil**: L_{1} and L_{2} with one capacitor. The voltage across L_{2} is fed back.

**f_{r} = 1/(2π√(LC)), L = L_{1} + L_{2}** (with mutual inductance M: L = L_{1} + L_{2} + 2M)

**B = X_{L2}/X_{L1} = L_{2}/L_{1}**, starting condition **A > L_{1}/L_{2}**

The frequency is easy to change with one variable capacitor, and the feedback stays the same. It is used in radio receivers. The harmonics in the output are larger than in the Colpitts oscillator.

:::note Example 8 (Hartley)
L_{1} = 50 µH, L_{2} = 5 µH, C = 500 pF, M = 0. Find f_{r}, B and the smallest gain.
L = 55 µH. f_{r} = 1/(2π√(55 × 10^{−6} × 500 × 10^{−12})) = **960 kHz**. B = 5/50 = **0.1**. A_{min} = **10**.
:::

| Other LC oscillators | Idea |
|---|---|
| **Armstrong** | Feedback by a transformer (tickler coil) |
| **Clapp** | Small capacitor C_{3} in series with L sets the frequency: very stable |

# 3.11 Crystal Oscillator

**Piezoelectric effect:** a quartz crystal vibrates when an ac voltage is applied, and it gives an ac voltage when it vibrates. The vibration is strong only at the natural frequency of the slice, which depends on its thickness: **f = K/t**. Thin slices (high frequency) break easily, so above about 10 MHz **overtones** are used.

:::fig Quartz crystal: symbol, equivalent circuit, reactance and use in an oscillator
type: draw
size: 460 144
line 24.0 107.6 24.0 84.6 navy
line 24.0 51.6 24.0 74.6 navy
line 16.0 84.6 32.0 84.6 navy
line 16.0 74.6 32.0 74.6 navy
poly 17.0 77 31.0 77 31.0 82.2 17.0 82.2 thin fill=blue
text 24.0 7 "symbol" center bold size=7
pline 82.0 115.6 82.0 117.6 82.0 117.6 84.2 117.1 85.8 115.8 86.4 114.1 85.8 112.4 84.2 111.1 82.0 110.6 82.0 110.6 84.2 110.1 85.8 108.8 86.4 107.1 85.8 105.4 84.2 104.1 82.0 103.6 82.0 103.6 84.2 103.1 85.8 101.8 86.4 100.1 85.8 98.4 84.2 97.1 82.0 96.6 82.0 96.6 84.2 96.1 85.8 94.8 86.4 93.1 85.8 91.4 84.2 90.1 82.0 89.6 82.0 91.6 navy
text 72.0 101 "L_{s}" right size=7.2
pline 82.0 91.6 82.0 82.6 navy
pline 82.0 78.6 82.0 69.6 navy
pline 74.0 82.6 90.0 82.6 thick
pline 74.0 78.6 90.0 78.6 thick
text 67.0 78 "C_{s}" right size=7.2
pline 82.0 69.6 82.0 65.6 85.6 64.1 78.4 61.1 85.6 58.1 78.4 55.1 85.6 52.1 78.4 49.1 82.0 47.6 82.0 43.6 navy
text 71.0 54 "R_{s}" right size=7.2
pline 82.0 115.6 124.0 115.6 navy
pline 82.0 43.6 124.0 43.6 navy
pline 124.0 115.6 124.0 81.6 navy
pline 124.0 77.6 124.0 43.6 navy
pline 116.0 81.6 132.0 81.6 thick
pline 116.0 77.6 132.0 77.6 thick
text 139.0 77 "C_{m}" left size=7.2
pline 103.0 115.6 103.0 123.6 navy
pline 103.0 43.6 103.0 35.6 navy
dot 103.0 115.6
dot 103.0 43.6
text 102.0 7 "ac equivalent" center bold size=7
arrow 190.0 77.6 296.0 77.6 navy
arrow 190.0 37.6 190.0 125.6 navy
text 298.0 67 "f" right size=7
text 194.0 121 "reactance" left size=6.8
pline 193.0 41.6 200.0 51.6 214.0 64.6 232.0 77.6 242.0 89.6 249.0 103.6 253.0 119.6 red
pline 261.0 37.6 266.0 55.6 276.0 65.6 290.0 69.6 red
line 257.0 35.6 257.0 121.6 cons
text 230.0 83 "f_{s}" right size=7
text 260.0 83 "f_{p}" left size=7
text 240.0 7 "series and parallel resonance" center bold size=7
circle 403.0 73.6 14.5 thin fill=cream
line 388.0 73.6 398.0 73.6 navy
line 398.0 65.6 398.0 81.6 thick
line 398.0 77.6 410.0 84.6 navy
arrow 398.0 69.6 410.0 62.6 navy
line 404.0 127.6 416.0 127.6 thick
text 410.0 132 "+V_{CC}" center bold size=7.2
pline 410.0 62.6 410.0 62.1 413.6 59.9 406.4 55.6 413.6 51.3 406.4 46.9 413.6 42.6 406.4 38.3 410.0 36.1 410.0 35.6 navy
text 422.0 46.5 "R_{E}" left size=7.2
line 403.0 29.6 417.0 29.6 navy
line 405.5 26.6 414.5 26.6 navy
line 408.0 23.6 412.0 23.6 navy
line 410.0 35.6 410.0 29.6 navy
pline 410.0 99.6 410.0 84.6 navy
pline 410.0 125.6 410.0 126.6 410.0 126.6 412.2 126.1 413.8 124.8 414.4 123.1 413.8 121.4 412.2 120.1 410.0 119.6 410.0 119.6 412.2 119.1 413.8 117.8 414.4 116.1 413.8 114.4 412.2 113.1 410.0 112.6 410.0 112.6 412.2 112.1 413.8 110.8 414.4 109.1 413.8 107.4 412.2 106.1 410.0 105.6 410.0 105.6 412.2 105.1 413.8 103.8 414.4 102.1 413.8 100.4 412.2 99.1 410.0 98.6 410.0 99.6 navy
text 400.0 109 "RFC" right size=6.6
pline 358.0 73.6 388.0 73.6 navy
pline 358.0 73.6 358.0 66.1 navy
pline 358.0 62.1 358.0 54.6 navy
pline 350.0 66.1 366.0 66.1 thick
pline 350.0 62.1 366.0 62.1 thick
text 345.0 61.5 "C_{1}" right size=7.2
pline 358.0 54.6 358.0 47.1 navy
pline 358.0 43.1 358.0 35.6 navy
pline 350.0 47.1 366.0 47.1 thick
pline 350.0 43.1 366.0 43.1 thick
text 345.0 42.5 "C_{2}" right size=7.2
line 358.0 35.6 358.0 29.6 navy
line 351.0 29.6 365.0 29.6 navy
line 353.5 26.6 362.5 26.6 navy
line 356.0 23.6 360.0 23.6 navy
pline 358.0 54.6 382.0 54.6 382.0 61.6 410.0 61.6 navy
dot 358.0 54.6
dot 358.0 73.6
pline 358.0 73.6 358.0 85.6 362.0 85.6 navy
pline 336.0 85.6 336.0 85.6 navy
pline 358.0 85.6 348.0 85.6 navy
pline 348.0 81.6 348.0 89.6 navy
pline 338.0 81.6 338.0 89.6 navy
poly 340.4 80.6 345.6 80.6 345.6 90.6 340.4 90.6 thin fill=blue
pline 338.0 85.6 324.0 85.6 324.0 29.6 navy
line 324.0 35.6 324.0 29.6 navy
line 317.0 29.6 331.0 29.6 navy
line 319.5 26.6 328.5 26.6 navy
line 322.0 23.6 326.0 23.6 navy
text 372.0 7 "crystal oscillator" center bold size=7
:::

The crystal at rest is a capacitor C_{m} (mounting capacitance). When it vibrates, it behaves like a **series circuit L_{s}, C_{s}, R_{s}** in parallel with C_{m}. L_{s} is very large and C_{s} very small, so **Q is 10 000 or more**.

**Series resonance: f_{s} = 1/(2π√(L_{s}C_{s}))**

**Parallel resonance: f_{p} = 1/(2π√(L_{s}C_{p})), C_{p} = C_{m}C_{s}/(C_{m} + C_{s})**

f_{p} is only a little higher than f_{s}. Between them the crystal is inductive, and the oscillator works there. The crystal takes the place of the coil in a **Colpitts, Clapp or Pierce** circuit.

**Stability:** the frequency changes less than 1 part in 10^{6} (0.1 s per day). **Uses:** clocks, computers, radio transmitters.

:::note Example 9 (crystal)
L_{s} = 0.5 H, C_{s} = 0.02 pF, R_{s} = 500 Ω, C_{m} = 5 pF. Find f_{s}, f_{p} and Q.
f_{s} = 1/(2π√(0.5 × 0.02 × 10^{−12})) = **1.592 MHz**. C_{p} = 0.0199 pF: f_{p} = **1.595 MHz**. Q = 2πf_{s}L_{s}/R_{s} = **10 000**.
:::

# 3.12 The 555 Timer

The **NE555** is a cheap IC for times from microseconds to hours. It works with 4.5 to 18 V and gives up to 200 mA.

:::fig Functional diagram of the 555 timer
type: draw
size: 460 173
pline 82.0 16.6 82.0 148.6 320.0 148.6 320.0 16.6 82.0 16.6 dash
text 302.0 138 "555" center bold size=8
pline 110.0 148.6 110.0 141.1 113.6 139.6 106.4 136.6 113.6 133.6 106.4 130.6 113.6 127.6 106.4 124.6 110.0 123.1 110.0 115.6 navy
text 122.0 129.5 "5 kΩ" left size=7.2
pline 110.0 115.6 110.0 91.6 113.6 90.1 106.4 87.1 113.6 84.1 106.4 81.1 113.6 78.1 106.4 75.1 110.0 73.6 110.0 49.6 navy
text 122.0 80 "5 kΩ" left size=7.2
pline 110.0 49.6 110.0 42.1 113.6 40.6 106.4 37.6 113.6 34.6 106.4 31.6 113.6 28.6 106.4 25.6 110.0 24.1 110.0 16.6 navy
text 122.0 30.5 "5 kΩ" left size=7.2
pline 110.0 148.6 110.0 156.6 navy
text 110.0 161 "8 +V_{CC}" center size=7
line 103.0 16.6 117.0 16.6 navy
line 105.5 13.6 114.5 13.6 navy
line 108.0 10.6 112.0 10.6 navy
text 124.0 7 "1 ground" left size=7
poly 166.0 125.6 166.0 87.6 202.0 106.6 thin fill=blue
text 172.0 113 "−" center bold size=8
text 172.0 95 "+" center bold size=8
line 160.0 115.6 166.0 115.6 navy
line 160.0 97.6 166.0 97.6 navy
poly 166.0 77.6 166.0 39.6 202.0 58.6 thin fill=blue
text 172.0 65 "−" center bold size=8
text 172.0 47 "+" center bold size=8
line 160.0 67.6 166.0 67.6 navy
line 160.0 49.6 166.0 49.6 navy
dot 110.0 115.6
dot 110.0 49.6
pline 110.0 115.6 160.0 115.6 navy
pline 110.0 49.6 160.0 49.6 navy
pline 160.0 97.6 66.0 97.6 navy
text 62.0 95 "6 threshold" right size=7
pline 160.0 67.6 66.0 67.6 navy
text 62.0 65 "2 trigger" right size=7
pline 110.0 115.6 66.0 115.6 navy
text 62.0 113 "5 control" right size=7
text 134.0 120 "2V_{CC}/3" center size=6.6
text 134.0 39 "V_{CC}/3" center size=6.6
poly 228.0 52.6 264.0 52.6 264.0 112.6 228.0 112.6 thin fill=cream
text 232.0 104 "S" left bold size=7
text 232.0 56 "R" left bold size=7
text 260.0 104 "Q" right bold size=7
text 246.0 80 "RS" center size=6.8
pline 202.0 106.6 228.0 106.6 navy
pline 202.0 58.6 228.0 58.6 navy
poly 280.0 80.6 280.0 64.6 296.0 72.6 fill=blue
circle 298.4 72.6 2.3 thin fill=white
pline 264.0 106.6 272.0 106.6 272.0 72.6 280.0 72.6 navy
pline 300.6 72.6 340.0 72.6 navy
text 344.0 70 "3 output" left size=7
circle 299.0 112.6 14.5 thin fill=cream
line 284.0 112.6 294.0 112.6 navy
line 294.0 104.6 294.0 120.6 thick
line 294.0 116.6 306.0 123.6 navy
arrow 294.0 108.6 306.0 101.6 navy
pline 272.0 106.6 272.0 112.6 284.0 112.6 navy
dot 272.0 106.6
pline 306.0 123.6 306.0 128.6 340.0 128.6 navy
text 344.0 126 "7 discharge" left size=7
pline 306.0 101.6 306.0 97.6 navy
line 300.0 97.6 312.0 97.6 navy
line 303.0 95.2 309.0 95.2 navy
pline 246.0 52.6 246.0 34.6 340.0 34.6 navy
text 344.0 32 "4 reset" left size=7
:::

- **Voltage divider** with three 5 kΩ resistors: reference voltages **2V_{CC}/3** and **V_{CC}/3**.
- **Upper comparator:** when the **threshold** voltage (pin 6) is above 2V_{CC}/3, it **sets** the flip-flop: Q high, output low.
- **Lower comparator:** when the **trigger** voltage (pin 2) is below V_{CC}/3, it **resets** the flip-flop: Q low, output high.
- **Discharge transistor (pin 7):** when Q is high, it is on and discharges the external capacitor.
- **Pin 3:** output. **Pin 4:** reset (to V_{CC} when not used). **Pin 5:** control voltage; 0.01 µF to ground when not used. **Pin 8:** V_{CC}, **pin 1:** ground.

# 3.13 Monostable Operation of the 555

:::fig Monostable operation of the 555 timer
type: draw
size: 460 144
poly 88.0 49.6 154.0 49.6 154.0 109.6 88.0 109.6 thin fill=blue
text 121.0 77 "555" center bold size=8.6
pline 38.0 127.6 132.0 127.6 navy
text 88.0 132 "+V_{CC}" center bold size=7.2
pline 106.0 109.6 106.0 127.6 navy
pline 132.0 109.6 132.0 127.6 navy
text 109.0 102 "4" center size=6.2
text 132.0 102 "8" center size=6.2
pline 38.0 127.6 38.0 120.6 41.6 118.9 34.4 115.6 41.6 112.3 34.4 108.9 41.6 105.6 34.4 102.3 38.0 100.6 38.0 93.6 navy
text 27.0 108 "R" right size=7.2
pline 38.0 93.6 88.0 93.6 navy
text 91.0 91 "7" left size=6.2
pline 38.0 93.6 38.0 79.6 88.0 79.6 navy
text 91.0 77 "6" left size=6.2
dot 38.0 93.6
dot 38.0 79.6
pline 38.0 79.6 38.0 58.6 navy
pline 38.0 54.6 38.0 33.6 navy
pline 30.0 58.6 46.0 58.6 thick
pline 30.0 54.6 46.0 54.6 thick
text 24.0 54 "C" right size=7.2
line 38.0 33.6 38.0 27.6 navy
line 31.0 27.6 45.0 27.6 navy
line 33.5 24.6 42.5 24.6 navy
line 36.0 21.6 40.0 21.6 navy
pline 88.0 59.6 64.0 59.6 navy
circle 62.0 59.6 2 thin fill=white
text 62.0 48 "trigger" center size=6.8
text 91.0 57 "2" left size=6.2
pline 121.0 49.6 121.0 33.6 navy
line 121.0 33.6 121.0 27.6 navy
line 114.0 27.6 128.0 27.6 navy
line 116.5 24.6 125.5 24.6 navy
line 119.0 21.6 123.0 21.6 navy
text 121.0 52 "1" center size=6.2
pline 154.0 73.6 172.0 73.6 navy
circle 174.0 73.6 2 thin fill=white
text 180.0 71 "v_{out}" left size=7
text 151.0 71 "3" right size=6.2
text 100.0 7 "circuit" center bold size=7
arrow 246.0 105.6 406.0 105.6 navy
text 241.0 113 "trigger" right size=7
pline 246.0 125.6 258.0 125.6 258.0 107.6 266.0 107.6 266.0 125.6 396.0 125.6 red
arrow 246.0 67.6 406.0 67.6 navy
text 241.0 75 "v_{C}" right size=7
pline 246.0 67.6 258.0 67.6 258.0 67.6 263.0 69.6 268.0 71.5 273.0 73.2 278.0 74.8 283.0 76.3 288.0 77.7 293.0 79 298.0 80.1 303.0 81.2 308.0 82.2 313.0 83.2 318.0 84 323.0 84.8 328.0 85.6 328.0 67.6 396.0 67.6 blue
arrow 246.0 31.6 406.0 31.6 navy
text 241.0 39 "v_{out}" right size=7
pline 246.0 31.6 258.0 31.6 258.0 53.6 328.0 53.6 328.0 31.6 396.0 31.6 red
line 246.0 85.6 332.0 85.6 hidden
text 336.0 83 "2V_{CC}/3" left size=6.6
dim 258.0 23.6 328.0 23.6 ""
text 293.0 12 "W = 1.1RC" center size=7
line 258.0 20.6 258.0 133.6 cons
line 328.0 20.6 328.0 93.6 cons
:::

The circuit has **one stable state** (output low). Each trigger pulse gives **one output pulse** of fixed width (**one-shot**).

1. **Rest:** Q is high, the discharge transistor is on, C is held at 0 V. Output low.
2. **Trigger** below V_{CC}/3: Q goes low, the output goes **high**, the transistor opens and C charges through R.
3. When v_{C} reaches **2V_{CC}/3**, the output goes low and C is discharged at once.

**Pulse width:** v_{C} = V_{CC}(1 − e^{−t/RC}). At t = W: 2/3 = 1 − e^{−W/RC}, so W = RC ln 3:

**W = 1.1RC**

:::note Example 10 (monostable)
R = 10 kΩ, C = 47 µF. Find W. Which R gives 5 ms with C = 0.1 µF?
W = 1.1 × 10^{4} × 47 × 10^{−6} = **0.517 s**. R = 5 × 10^{−3}/(1.1 × 10^{−7}) = **45.5 kΩ**.
:::

# 3.14 Astable Operation of the 555

:::fig Astable operation of the 555 timer
type: draw
size: 460 148
poly 88.0 49.6 154.0 49.6 154.0 109.6 88.0 109.6 thin fill=blue
text 121.0 77 "555" center bold size=8.6
pline 38.0 131.6 132.0 131.6 navy
text 88.0 136 "+V_{CC}" center bold size=7.2
pline 106.0 109.6 106.0 131.6 navy
pline 132.0 109.6 132.0 131.6 navy
text 109.0 102 "4" center size=6.2
text 132.0 102 "8" center size=6.2
pline 38.0 131.6 38.0 124.6 41.6 123.1 34.4 120.1 41.6 117.1 34.4 114.1 41.6 111.1 34.4 108.1 38.0 106.6 38.0 99.6 navy
text 27.0 113 "R_{1}" right size=7.2
pline 38.0 99.6 88.0 99.6 navy
text 91.0 97 "7" left size=6.2
pline 38.0 99.6 38.0 93.6 41.6 92.1 34.4 89.1 41.6 86.1 34.4 83.1 41.6 80.1 34.4 77.1 38.0 75.6 38.0 69.6 navy
text 27.0 82 "R_{2}" right size=7.2
pline 38.0 69.6 88.0 69.6 navy
text 91.0 67 "6" left size=6.2
pline 72.0 69.6 72.0 59.6 88.0 59.6 navy
text 91.0 57 "2" left size=6.2
dot 38.0 99.6
dot 38.0 69.6
dot 72.0 69.6
pline 38.0 69.6 38.0 53.6 navy
pline 38.0 49.6 38.0 33.6 navy
pline 30.0 53.6 46.0 53.6 thick
pline 30.0 49.6 46.0 49.6 thick
text 24.0 49 "C" right size=7.2
line 38.0 33.6 38.0 27.6 navy
line 31.0 27.6 45.0 27.6 navy
line 33.5 24.6 42.5 24.6 navy
line 36.0 21.6 40.0 21.6 navy
pline 121.0 49.6 121.0 33.6 navy
line 121.0 33.6 121.0 27.6 navy
line 114.0 27.6 128.0 27.6 navy
line 116.5 24.6 125.5 24.6 navy
line 119.0 21.6 123.0 21.6 navy
text 121.0 52 "1" center size=6.2
pline 154.0 79.6 172.0 79.6 navy
circle 174.0 79.6 2 thin fill=white
text 180.0 77 "v_{out}" left size=7
text 151.0 77 "3" right size=6.2
text 100.0 7 "circuit" center bold size=7
arrow 246.0 81.6 411.0 81.6 navy
text 241.0 101 "v_{C}" right size=7
pline 246.0 93.6 250.5 95.6 255.0 97.4 259.5 99.1 264.0 100.6 268.5 102 273.0 103.3 277.5 104.5 282.0 105.6 282.0 105.6 284.2 103.6 286.5 101.8 288.8 100.1 291.0 98.6 293.2 97.2 295.5 95.9 297.8 94.7 300.0 93.6 300.0 93.6 304.5 95.6 309.0 97.4 313.5 99.1 318.0 100.6 322.5 102 327.0 103.3 331.5 104.5 336.0 105.6 336.0 105.6 338.2 103.6 340.5 101.8 342.8 100.1 345.0 98.6 347.2 97.2 349.5 95.9 351.8 94.7 354.0 93.6 354.0 93.6 358.5 95.6 363.0 97.4 367.5 99.1 372.0 100.6 376.5 102 381.0 103.3 385.5 104.5 390.0 105.6 390.0 105.6 392.2 103.6 394.5 101.8 396.8 100.1 399.0 98.6 401.2 97.2 403.5 95.9 405.8 94.7 408.0 93.6 blue
line 246.0 105.6 406.0 105.6 hidden
line 246.0 93.6 406.0 93.6 hidden
text 410.0 105 "2V_{CC}/3" left size=6.4
text 410.0 90 "V_{CC}/3" left size=6.4
arrow 246.0 37.6 411.0 37.6 navy
text 241.0 47 "v_{out}" right size=7
pline 246.0 37.6 246.0 61.6 282.0 61.6 282.0 37.6 300.0 37.6 300.0 61.6 336.0 61.6 336.0 37.6 354.0 37.6 354.0 61.6 390.0 61.6 390.0 37.6 406.0 37.6 red
dim 300.0 27.6 336.0 27.6 ""
dim 300.0 15.6 354.0 15.6 ""
text 318.0 20 "W" center size=6.8
text 358.0 13 "T" left size=6.8
line 300.0 13.6 300.0 119.6 cons
line 336.0 13.6 336.0 119.6 cons
line 354.0 13.6 354.0 119.6 cons
:::

The circuit has **no stable state**: it runs freely and gives a **rectangular wave**. Threshold and trigger are connected together, so v_{C} moves between V_{CC}/3 and 2V_{CC}/3.

- **Charging** through R_{1} + R_{2}, output high: **W = 0.693(R_{1} + R_{2})C**
- **Discharging** through R_{2}, output low: 0.693R_{2}C
- **Period T = 0.693(R_{1} + 2R_{2})C**

**f = 1.44/[(R_{1} + 2R_{2})C]**

**Duty cycle D = W/T = (R_{1} + R_{2})/(R_{1} + 2R_{2})**, always above 50 %. A diode across R_{2} allows 50 % and less.

**Uses:** clock, flasher, tone generator. A voltage at pin 5 changes the frequency: **voltage-controlled oscillator (VCO)**.

:::note Example 11 (astable)
R_{1} = R_{2} = 10 kΩ, C = 0.047 µF. Find f and D. Design an astable circuit for 1 kHz and D = 60 % with C = 0.1 µF.
f = 1.44/(30 × 10^{3} × 0.047 × 10^{−6}) = **1.02 kHz**. D = 20/30 = **66.7 %**.
Design: T = 1 ms. R_{2} = 0.4 ms/(0.693 × 0.1 µF) = **5.77 kΩ**. R_{1} + R_{2} = 0.6 ms/(0.693 × 0.1 µF) = 8.66 kΩ, R_{1} = **2.89 kΩ**.
:::

# 3.15 Practice (with answers)

:::panel
1. What is a virtual ground? (**A point at 0 V that is not connected to ground**)
2. Which resistor values does an R-2R ladder need? (**Only R and 2R**)
3. How many steps has a 4-bit converter? (**15**)
4. What is a trip point? (**The input voltage at which the output changes its state**)
5. Why are special comparator ICs faster than op-amps? (**No compensating capacitor**)
6. What does a window comparator detect? (**Whether the input lies between two limits**)
7. Which feedback is used in a Schmitt trigger? (**Positive feedback**)
8. Write the hysteresis of an inverting Schmitt trigger. (**2BV_{sat}**)
9. State the two conditions of oscillation. (**AB = 1; phase shift 0° or 360°**)
10. Where does the starting voltage come from? (**Thermal noise of the resistors**)
11. What is the feedback fraction of the lead-lag circuit at f_{r}? (**1/3**)
12. Which gain does the amplifier of a Wien bridge need? (**3**)
13. Which gain does an RC phase-shift oscillator need? (**At least 29**)
14. How is the tank of a Colpitts oscillator tapped? (**By two capacitors**)
:::

# 3.16 Quick Revision

:::panel
**Summing amplifier:** v_{out} = −R_{f}(v_{1}/R_{1} + v_{2}/R_{2} + v_{3}/R_{3}).
**DAC:** v_{out} = −V_{ref}(D_{3} + D_{2}/2 + D_{1}/4 + D_{0}/8); R-2R ladder: −(BIN/2^{N})2V_{ref}.
**Zero reference:** op-amp without feedback; output ±V_{sat}; trip point 0; sine becomes square.
**Non-zero reference:** v_{ref} = V_{CC}R_{2}/(R_{1} + R_{2}); window comparator: LTP and UTP.
**Schmitt trigger:** B = R_{1}/(R_{1} + R_{2}); UTP = BV_{sat}; LTP = −BV_{sat}; H = 2BV_{sat}.
**Oscillator:** positive feedback, AB = 1, phase 0° or 360°; start with AB > 1 from noise.
**Wien bridge:** f_{r} = 1/(2πRC), B = 1/3, A = 3 (feedback 2R′ and R′, lamp).
**RC phase shift:** three sections of 60°; f = 1/(2πRC√6); A ≥ 29.
**Colpitts:** f_{r} = 1/(2π√(LC)), C = C_{1}C_{2}/(C_{1} + C_{2}), B = C_{1}/C_{2}, A > C_{2}/C_{1}.
**Hartley:** L = L_{1} + L_{2}; B = L_{2}/L_{1}; A > L_{1}/L_{2}.
**Crystal:** f = K/t; f_{s} = 1/(2π√(L_{s}C_{s})), f_{p} a little higher; Q ≥ 10 000.
**555:** trigger < V_{CC}/3: output high; threshold > 2V_{CC}/3: output low and discharge.
**Monostable:** one pulse per trigger, W = 1.1RC.
**Astable:** f = 1.44/[(R_{1} + 2R_{2})C]; D = (R_{1} + R_{2})/(R_{1} + 2R_{2}).
:::

# 3.17 Important Exam Questions

:::panel
1. Explain the summing amplifier and derive its output voltage.
2. Explain a 4-bit D/A converter with binary-weighted resistors. What is the advantage of the R-2R ladder?
3. Explain the comparator with zero reference with its transfer characteristic and waveforms.
4. Explain the comparator with non-zero reference and the window comparator.
5. Explain the comparator with hysteresis. Derive UTP, LTP and the hysteresis.
6. Explain the theory of sinusoidal oscillation. Why must the loop gain be larger than 1 at the start?
7. Explain the Wien-bridge oscillator with the lead-lag circuit. Derive the frequency.
8. Explain the RC phase-shift oscillator. Write the frequency and the condition of the gain.
9. Explain the Colpitts oscillator with a circuit. Derive the frequency and the starting condition.
10. Explain the Hartley oscillator and compare it with the Colpitts oscillator.
11. Explain the crystal oscillator. Draw the equivalent circuit and write the series and parallel resonant frequencies.
12. Explain the functional diagram of the 555 timer.
13. Explain the monostable operation of the 555 timer. Derive the pulse width.
14. Explain the astable operation of the 555 timer. Derive the frequency and the duty cycle.
:::
