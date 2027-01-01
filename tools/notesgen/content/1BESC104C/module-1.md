---
code: 1BESC104C
subject: Introduction to Electronics and Communication Engineering
scheme: VTU 2025 Scheme
module: 1
title: Power Supplies and Amplifiers
syllabus: Power supplies: block diagram, rectifiers, reservoir and smoothing circuits, improved ripple filters, full-wave rectifiers, bi-phase rectifier circuits, bridge rectifier circuits, voltage regulators, output resistance and voltage regulation, voltage multipliers (only voltage doubler), switched mode power supplies. Amplifiers: types of amplifiers, gain, input and output resistance, frequency response, bandwidth, phase shift, negative feedback. (Text: Mike Tooley, Electronic Circuits: Fundamentals and Applications, 5th edition, Elsevier)
---

# 1.1 Power Supplies: Introduction

Almost every electronic circuit (a mobile phone, a laptop, a TV, a microcontroller board) needs a **steady, low-voltage DC supply**, typically 3.3 V, 5 V, 12 V or 15 V. The mains supply, however, is **230 V, 50 Hz AC**. A **power supply** converts the AC mains into the required **stable DC voltage**.

## 1.1.1 Block diagram of a DC power supply

:::fig Block diagram of a linear DC power supply
type: flow
AC mains | 230 V, 50 Hz | grey
Transformer | steps the voltage down (and isolates) | blue
Rectifier | converts AC into pulsating (unidirectional) DC | cream
Reservoir / smoothing filter | removes most of the ripple | green
Voltage regulator | holds the output constant against load and mains changes | pink
DC output | to the load | lav
:::

- **Transformer:** steps the 230 V mains down to a suitable lower AC voltage and electrically **isolates** the output from the mains for safety.
- **Rectifier:** one or more **diodes** that allow current in one direction only, converting AC into **pulsating DC** (it still varies, but does not reverse).
- **Reservoir and smoothing circuit:** a large capacitor (and sometimes an inductor or resistor with a second capacitor) that **stores charge** and fills in the gaps, reducing the variation (**ripple**).
- **Voltage regulator:** keeps the output voltage **constant** even when the load current or the mains voltage changes.

# 1.2 Rectifiers

A **rectifier** converts alternating current into direct current using **semiconductor diodes**. A silicon diode conducts when its anode is more positive than its cathode by about **0.7 V** (forward biased) and blocks current when reverse biased.

## 1.2.1 Half-wave rectifier

A single diode is connected in series between the transformer secondary and the load.

- During the **positive half-cycle** the diode is forward biased and conducts; current flows through the load and the output follows the input (less 0.7 V).
- During the **negative half-cycle** the diode is reverse biased and blocks; the output is zero.
- The output is a series of positive half-cycles: **one pulse per cycle**, so the **ripple frequency equals the supply frequency** (50 Hz).

**Average (DC) output voltage V_{dc} = V_{m}/π = 0.318 V_{m}**; RMS output = V_{m}/2; rectification efficiency at most 40.6%; the **peak inverse voltage (PIV)** across the diode = V_{m}. The half-wave rectifier is simple but wasteful (half of each cycle is unused) and has a large ripple; it is used only for low-current supplies.

## 1.2.2 Full-wave rectifiers

A full-wave rectifier uses **both half-cycles** of the input, giving **two pulses per cycle**. The **ripple frequency is twice the supply frequency (100 Hz)**, which is easier to smooth, and **V_{dc} = 2V_{m}/π = 0.637 V_{m}** (twice that of the half-wave rectifier); efficiency up to 81.2%.

:::fig Input, half-wave output and full-wave output (two cycles)
type: draw
size: 150 100
line 18 82 142 82 thin
line 18 48 142 48 thin
line 18 12 142 12 thin
pline 20.0 82.0 22.5 84.8 25.0 87.5 27.5 89.8 30.0 91.5 32.5 92.6 35.0 93.0 37.5 92.6 40.0 91.5 42.5 89.8 45.0 87.5 47.5 84.8 50.0 82.0 52.5 79.2 55.0 76.5 57.5 74.2 60.0 72.5 62.5 71.4 65.0 71.0 67.5 71.4 70.0 72.5 72.5 74.2 75.0 76.5 77.5 79.2 80.0 82.0 82.5 84.8 85.0 87.5 87.5 89.8 90.0 91.5 92.5 92.6 95.0 93.0 97.5 92.6 100.0 91.5 102.5 89.8 105.0 87.5 107.5 84.8 110.0 82.0 112.5 79.2 115.0 76.5 117.5 74.2 120.0 72.5 122.5 71.4 125.0 71.0 127.5 71.4 130.0 72.5 132.5 74.2 135.0 76.5 137.5 79.2 140.0 82.0 blue
pline 20.0 48.0 22.5 50.8 25.0 53.5 27.5 55.8 30.0 57.5 32.5 58.6 35.0 59.0 37.5 58.6 40.0 57.5 42.5 55.8 45.0 53.5 47.5 50.8 50.0 48.0 52.5 48.0 55.0 48.0 57.5 48.0 60.0 48.0 62.5 48.0 65.0 48.0 67.5 48.0 70.0 48.0 72.5 48.0 75.0 48.0 77.5 48.0 80.0 48.0 82.5 50.8 85.0 53.5 87.5 55.8 90.0 57.5 92.5 58.6 95.0 59.0 97.5 58.6 100.0 57.5 102.5 55.8 105.0 53.5 107.5 50.8 110.0 48.0 112.5 48.0 115.0 48.0 117.5 48.0 120.0 48.0 122.5 48.0 125.0 48.0 127.5 48.0 130.0 48.0 132.5 48.0 135.0 48.0 137.5 48.0 140.0 48.0 red
pline 20.0 12.0 22.5 14.8 25.0 17.5 27.5 19.8 30.0 21.5 32.5 22.6 35.0 23.0 37.5 22.6 40.0 21.5 42.5 19.8 45.0 17.5 47.5 14.8 50.0 12.0 52.5 14.8 55.0 17.5 57.5 19.8 60.0 21.5 62.5 22.6 65.0 23.0 67.5 22.6 70.0 21.5 72.5 19.8 75.0 17.5 77.5 14.8 80.0 12.0 82.5 14.8 85.0 17.5 87.5 19.8 90.0 21.5 92.5 22.6 95.0 23.0 97.5 22.6 100.0 21.5 102.5 19.8 105.0 17.5 107.5 14.8 110.0 12.0 112.5 14.8 115.0 17.5 117.5 19.8 120.0 21.5 122.5 22.6 125.0 23.0 127.5 22.6 130.0 21.5 132.5 19.8 135.0 17.5 137.5 14.8 140.0 12.0 red
text 2 84 "AC in" size=6.2
text 2 50 "Half-wave" size=6.2
text 2 14 "Full-wave" size=6.2
text 65 51 "one pulse per cycle" center size=5.6
text 80 5 "two pulses per cycle" center size=5.6
:::

**(a) Bi-phase (centre-tapped) rectifier:** a transformer with a **centre-tapped secondary** feeds two diodes. The centre tap is the common (0 V) point; the two halves of the secondary give equal voltages in **anti-phase**. On one half-cycle D1 conducts, on the other D2 conducts; both drive current through the load in the **same direction**. Each diode must withstand a **PIV of 2V_{m}**, and the transformer secondary must be twice as large (each half is used for only half the time).

**(b) Bridge rectifier:** four diodes are arranged in a **bridge**; no centre tap is needed. On the positive half-cycle two diagonally opposite diodes conduct; on the negative half-cycle the other two conduct; the load current is always in the same direction. Two diodes conduct at a time, so the output is about **1.4 V less** than the peak input. The **PIV of each diode is only V_{m}**, and the whole secondary is used all the time. Bridge rectifiers are available as single four-terminal packages and are the most common rectifier.

:::fig Bridge rectifier: diodes point towards the positive output
type: draw
size: 130 72
line 60.0 10.0 34.0 36.0 thick
poly 47.0 18.5 51.5 23.0 44.7 25.3 thick fill=cream
line 42.5 23.0 47.0 27.5 thick
line 34.0 36.0 60.0 62.0 thick
poly 42.5 49.0 47.0 44.5 49.3 51.3 thick fill=cream
line 47.0 53.5 51.5 49.0 thick
line 60.0 10.0 86.0 36.0 thick
poly 68.5 23.0 73.0 18.5 75.3 25.3 thick fill=cream
line 73.0 27.5 77.5 23.0 thick
line 86.0 36.0 60.0 62.0 thick
poly 73.0 44.5 77.5 49.0 70.7 51.3 thick fill=cream
line 68.5 49.0 73.0 53.5 thick
line 34 36 20 36 navy
line 86 36 98 36 navy
line 60 62 60 68 navy
line 60 68 115 68 navy
line 115 68 115 46 navy
poly 111 30 119 30 119 46 111 46 thick fill=green
line 115 30 115 4 navy
line 115 4 60 4 navy
line 60 4 60 10 navy
text 4 38 "AC in" size=6.2
text 99 38 "AC" size=6.2
text 121 38 "RL" bold size=6.4
text 62 70.5 "+" bold size=7
text 62 0.5 "−" bold size=7
:::

| Rectifier | V_{dc} | Ripple frequency | PIV per diode | Diodes |
|---|---|---|---|---|
| Half-wave | 0.318 V_{m} | f (50 Hz) | V_{m} | 1 |
| Bi-phase (centre-tap) | 0.637 V_{m} | 2f (100 Hz) | 2V_{m} | 2 |
| Bridge | 0.637 V_{m} | 2f (100 Hz) | V_{m} | 4 |

:::note Example 1 (DC output of rectifiers)
A transformer gives 12 V RMS. Find the peak voltage and the average output voltage of (a) a half-wave rectifier (b) a full-wave rectifier, neglecting diode drops.
V_{m} = √2 × 12 = **16.97 V**.
(a) V_{dc} = V_{m}/π = 16.97/π = **5.40 V**. (b) V_{dc} = 2V_{m}/π = **10.80 V**.
:::

# 1.3 Reservoir and Smoothing Circuits

The raw output of a rectifier pulsates between zero and V_{m}. A large electrolytic **reservoir capacitor** C connected across the load **charges to the peak voltage** while the diode conducts and **discharges slowly through the load** when the rectifier output falls. The output then varies only slightly, giving DC with a small **ripple**.

- The capacitor recharges near every peak (once per cycle for half-wave, twice for full-wave).
- The **ripple voltage** (peak to peak) is approximately **V_{r} = I/(f C)** for a half-wave rectifier and **V_{r} = I/(2f C)** for a full-wave rectifier, where I is the load current. A **larger C**, a **smaller load current** and a **higher ripple frequency** (full-wave) all reduce the ripple.
- The DC output is roughly the peak voltage minus half the ripple.

## 1.3.1 Improved ripple filters

Where a very smooth supply is needed, the reservoir capacitor is followed by a **smoothing filter**:

- **C-R-C (π) filter:** a series resistor and a second capacitor form a low-pass filter that attenuates the ripple further (simple, but the resistor drops some voltage).
- **C-L-C (π) filter:** a series **choke (inductor)** offers a high reactance to the 100 Hz ripple but almost no resistance to DC, so the ripple is greatly reduced with little DC loss (used in higher-current supplies).
- In practice an **electronic voltage regulator** after the reservoir capacitor removes most of the remaining ripple.

:::note Example 2 (bridge rectifier with reservoir capacitor)
A 12 V RMS transformer feeds a bridge rectifier (silicon diodes) and a 1000 μF reservoir capacitor. The load takes 100 mA. Estimate the ripple and the DC output voltage (50 Hz mains).
Peak secondary voltage = 16.97 V; two diodes conduct, so the peak output = 16.97 − 1.4 = 15.57 V.
Ripple (full-wave) V_{r} = I/(2fC) = 0.1/(2 × 50 × 1000 × 10^{−6}) = **1 V peak to peak**.
DC output ≈ 15.57 − 1/2 = **15.07 V**.
:::

:::note Example 3 (effect of rectifier type on ripple)
A supply delivers 0.5 A into a 2200 μF reservoir capacitor at 50 Hz. Compare the ripple for half-wave and full-wave rectification.
Half-wave: V_{r} = 0.5/(50 × 2200 × 10^{−6}) = **4.55 V**. Full-wave: V_{r} = 0.5/(100 × 2200 × 10^{−6}) = **2.27 V** (half as much, because the capacitor is recharged twice as often).
:::

# 1.4 Voltage Regulators

The output of a rectifier and capacitor falls when more current is drawn and rises and falls with the mains voltage. A **voltage regulator** holds the output constant.

## 1.4.1 Zener diode shunt regulator

A **Zener diode** is designed to operate in **reverse breakdown**, where the voltage across it stays almost constant (the **Zener voltage V_{Z}**) over a wide range of current. It is connected **in parallel (shunt)** with the load, with a **series resistor R** from the unregulated supply.

- If the load current falls, the extra current flows through the Zener; if the input rises, the extra voltage is dropped across R. Either way the output stays close to V_{Z}.
- **Series resistor:** **R = (V_{in} − V_{Z})/(I_{L} + I_{Z})**, where I_{Z} is the minimum Zener current needed to keep it in breakdown (a few mA).
- The Zener must be able to dissipate **P = V_{Z}I** when the load is removed and all the current flows through it.
- Simple and cheap, but wasteful; used for small currents and as reference voltages.

:::note Example 4 (Zener regulator design)
A 9.1 V Zener regulator is supplied from 15 V. The load takes 50 mA and the Zener needs at least 5 mA. Find the series resistor and the Zener power rating needed.
R = (15 − 9.1)/(0.050 + 0.005) = 5.9/0.055 = 107.3 Ω; use the next lower standard value **100 Ω**, giving a total current of 5.9/100 = **59 mA**.
If the load is disconnected, all 59 mA flows in the Zener: P = 9.1 × 0.059 = **0.54 W**, so a **1 W** Zener should be used.
:::

## 1.4.2 IC voltage regulators

**Three-terminal integrated-circuit regulators** combine a reference, an error amplifier and a series pass transistor in one package (input, common, output). The **78xx** series gives fixed positive outputs (7805: +5 V, 7812: +12 V) and the **79xx** series negative outputs; the **LM317** is adjustable. They provide excellent regulation, ripple rejection, current limiting and thermal shutdown. The input must be at least about 2 to 3 V above the output (the **dropout voltage**); a **low-dropout (LDO)** regulator needs much less.

## 1.4.3 Output resistance and voltage regulation

A practical supply behaves like an ideal voltage source in series with an **output (internal) resistance R_{out}**: its output falls as the load current rises.

**R_{out} = change in output voltage/change in output current = ΔV/ΔI**

**Voltage regulation** expresses this as a percentage:

**Regulation = (V_{no-load} − V_{full-load})/V_{full-load} × 100%**

A good regulated supply has a very low output resistance (milliohms) and a regulation of a fraction of a percent.

:::note Example 5 (output resistance and regulation)
A power supply gives 12.5 V on no load and 12.0 V when delivering its full load current of 1 A. Find its output resistance and regulation.
R_{out} = (12.5 − 12.0)/(1 − 0) = **0.5 Ω**; regulation = (12.5 − 12.0)/12.0 × 100 = **4.17%**.
:::

# 1.5 Voltage Multipliers: the Voltage Doubler

A **voltage multiplier** uses diodes and capacitors to produce a DC output that is a multiple of the peak input voltage, without a step-up transformer. In the **voltage doubler**:

- On one half-cycle, diode D1 conducts and charges capacitor C1 to the **peak voltage V_{m}**.
- On the next half-cycle, the input voltage **adds in series** with the charge on C1, and D2 conducts, charging C2 to about **2V_{m}**.
- The output is therefore approximately **twice the peak input voltage** (less diode drops and ripple). It is suitable only for **small load currents** (the voltage falls quickly as the current increases).

Uses: high-voltage, low-current supplies (photocopiers, CRT and laser circuits, insulation testers, electronic flash). Voltage triplers and quadruplers extend the idea.

:::note Example 6 (voltage doubler)
A voltage doubler is fed from a 10 V RMS AC supply. Find the ideal no-load output.
V_{m} = √2 × 10 = 14.14 V; output ≈ 2V_{m} = **28.28 V** (slightly less in practice because of diode drops and loading).
:::

# 1.6 Switched-Mode Power Supplies (SMPS)

A **linear supply** wastes the difference between its input and output voltage as heat in the regulator and needs a heavy 50 Hz transformer. A **switched-mode power supply** works differently:

:::fig Block diagram of a switched-mode power supply
type: steps
cols: 3
Rectifier and filter | mains rectified directly to high-voltage DC (about 325 V) | grey
High-frequency switch | transistor (MOSFET) switched on and off at 20 kHz to several hundred kHz | pink
HF transformer | small ferrite-core transformer gives the low voltage and isolation | blue
Output rectifier and filter | fast diodes and small LC filter give smooth DC | green
Feedback and PWM control | output sensed and compared with a reference | cream
Regulation | duty cycle (on-time) adjusted to hold the output constant | lav
:::

Because the transistor is either fully **on** (very small voltage across it) or fully **off** (no current), it dissipates very little power. The regulation is achieved by **pulse-width modulation (PWM)**: changing the fraction of time the switch is on.

| Linear power supply | Switched-mode power supply |
|---|---|
| Efficiency about 40 to 60% | Efficiency about 80 to 95% |
| Heavy, large 50 Hz transformer and heat sinks | Small, light (high-frequency transformer, small capacitors) |
| Very low ripple and noise | More switching noise; needs filtering and shielding |
| Simple design, few parts | More complex circuitry |
| Used in audio and laboratory supplies | Used in laptops, phones, TVs, PCs, LED drivers |

# 1.7 Amplifiers

An **amplifier** is a circuit that produces an **output signal larger than its input signal**, taking the extra energy from its DC power supply. The output should be a faithful (undistorted) copy of the input.

## 1.7.1 Types of amplifiers

- **By the quantity amplified:** **voltage amplifiers** (to increase signal voltage, for example a microphone pre-amplifier), **current amplifiers**, and **power amplifiers** (to deliver power to a loudspeaker, motor or antenna).
- **By frequency range:** **DC amplifiers** (from 0 Hz, used in instrumentation), **audio-frequency (AF)** amplifiers (20 Hz to 20 kHz), **wideband (video)** amplifiers (up to several MHz), **radio-frequency (RF)** amplifiers, and **tuned** amplifiers (amplify a narrow band around one frequency, used in radio receivers).
- **By class of operation:** **Class A** (conducts for the whole cycle; low distortion, low efficiency), **Class B** (each device conducts for half a cycle in a push-pull pair; efficient), **Class AB** (between A and B, used in audio power amplifiers), **Class C** (conducts for less than half a cycle; very efficient, used in tuned RF transmitters).

## 1.7.2 Gain

The **gain** of an amplifier is the ratio of output to input:

- **Voltage gain A_{v} = V_{out}/V_{in}**, **current gain A_{i} = I_{out}/I_{in}**, **power gain A_{p} = P_{out}/P_{in} = A_{v} × A_{i}**.
- Gain is often expressed in **decibels (dB)**: **A_{p}(dB) = 10 log_{10}(P_{out}/P_{in})**, **A_{v}(dB) = 20 log_{10}(V_{out}/V_{in})** (for equal input and output resistances). Decibels of cascaded stages simply **add**; a gain of 1 is 0 dB, and a negative dB value means a loss.

:::note Example 7 (gain in dB)
(a) An amplifier gives 2 V output for 10 mV input. Find its voltage gain in dB. (b) An amplifier delivers 1 W for an input of 1 mW. Find its power gain in dB.
(a) A_{v} = 2/0.01 = 200; 20 log_{10} 200 = **46.02 dB**. (b) A_{p} = 1000; 10 log_{10} 1000 = **30 dB**.
:::

## 1.7.3 Input and output resistance

- **Input resistance R_{in} = V_{in}/I_{in}**: the resistance the amplifier presents to the signal source. It should be **high** compared with the source resistance so that most of the source voltage reaches the amplifier (little **loading**).
- **Output resistance R_{out}**: the internal resistance of the amplifier seen from its output. It should be **low** compared with the load so that most of the output voltage appears across the load.

:::note Example 8 (loading at the output)
An amplifier produces 5 V on open circuit and has an output resistance of 50 Ω. Find the voltage across a 200 Ω load.
V_{load} = 5 × 200/(200 + 50) = **4 V** (1 V is lost inside the amplifier). With a 2 kΩ load it would be 5 × 2000/2050 = 4.88 V.
:::

## 1.7.4 Frequency response, bandwidth and phase shift

The **frequency response** is the graph of gain against frequency (usually on a logarithmic frequency scale). Gain is constant over a middle range and falls at low frequencies (because of coupling and bypass capacitors) and at high frequencies (because of transistor and stray capacitances).

The **bandwidth** is the range of frequencies between the **lower cut-off frequency f_{1}** and the **upper cut-off frequency f_{2}**, where the gain has fallen to **0.707 of its mid-band value** (that is, **−3 dB**, the **half-power points**): **BW = f_{2} − f_{1}**.

:::fig Frequency response of an amplifier: bandwidth between the −3 dB points
type: draw
size: 150 62
line 12 10 146 10 thin
line 15 6 15 52 thin
pline 15 12 22 24 30 33 38 38.5 46 40 105 40 113 38.5 121 33 129 24 136 12 red
line 15 31.2 140 31.2 hidden
line 28.4 10 28.4 31.2 hidden
line 122.6 10 122.6 31.2 hidden
dim 28.4 45 122.6 45 "bandwidth"
text 26 4 "f1" bold size=6.4
text 120.5 4 "f2" bold size=6.4
text 143 5 "f (log)" size=6
text 4 48 "gain" size=6
text 132 33 "−3 dB" size=6
text 75 42.5 "mid-band gain" center size=6
:::

The **phase shift** is the angle by which the output lags or leads the input. A single-stage **common-emitter** transistor amplifier (or an inverting op-amp) gives a **180° phase shift** (the output is inverted) in its mid-band; extra phase shift appears near the cut-off frequencies.

:::note Example 9 (bandwidth)
An audio amplifier has a mid-band gain of 40 dB and its gain falls to 37 dB at 50 Hz and at 20 kHz. Find its bandwidth.
37 dB is 3 dB below the mid-band gain, so f_{1} = 50 Hz and f_{2} = 20 kHz. BW = 20 000 − 50 = **19 950 Hz ≈ 20 kHz**.
:::

## 1.7.5 Negative feedback

**Feedback** means returning a fraction β of the output signal to the input. In **negative feedback**, the fed-back signal is **opposite in phase** to the input and is subtracted from it.

:::fig Amplifier with negative feedback
type: hub
lefttitle: Input side
left: Input Vin, Mixer: Vin − βVout
center: Amplifier gain A | output Vout = A (Vin − βVout) | blue
righttitle: Output side
right: Output Vout, Feedback network β returns βVout
:::

**Gain with negative feedback:**

**A_{f} = A/(1 + Aβ)**

where A is the open-loop gain and β the feedback fraction. If Aβ is much larger than 1, **A_{f} ≈ 1/β**: the gain depends almost only on the feedback network (resistors), not on the transistor or op-amp.

**Advantages of negative feedback:** **stable, predictable gain** (insensitive to device and temperature changes); **wider bandwidth** (the gain-bandwidth product stays roughly constant: BW_{f} ≈ BW × (1 + Aβ)); **less distortion and noise**; input and output resistances can be raised or lowered as required. **Disadvantage:** the **gain is reduced** by the factor (1 + Aβ), so more stages may be needed. (Positive feedback, used in oscillators, is studied in Module 2.)

:::note Example 10 (negative feedback)
An amplifier has an open-loop gain A = 1000 and a feedback fraction β = 0.01. Find the closed-loop gain. If A falls to 500 (an ageing transistor), find the new gain and the percentage change.
A_{f} = 1000/(1 + 1000 × 0.01) = 1000/11 = **90.9**.
With A = 500: A_{f} = 500/(1 + 5) = **83.3**.
A 50% fall in A causes only an (90.9 − 83.3)/90.9 = **8.3%** fall in the closed-loop gain. If the open-loop bandwidth was 20 kHz, the bandwidth with feedback becomes about 20 × 11 = **220 kHz**.
:::

## 1.7.6 Practice problems (with answers)

:::panel
1. A bridge rectifier is fed from 15 V RMS. Find the peak output (silicon diodes). Answer: 21.21 − 1.4 = 19.81 V.
2. Find the ripple of a full-wave rectifier supplying 200 mA with a 2200 μF capacitor at 50 Hz. Answer: 0.91 V peak to peak.
3. A 5.1 V Zener regulator runs from 12 V with a 20 mA load and needs 5 mA minimum Zener current. Find R. Answer: 276 Ω (use 270 Ω).
4. Express a voltage gain of 1000 in dB. Answer: 60 dB.
5. An amplifier with A = 200 has β = 0.05. Find A_{f}. Answer: 18.18.
:::

# Quick Revision

:::panel
- DC supply: transformer → rectifier → reservoir/smoothing → regulator → load.
- Half-wave: V_{dc} = 0.318V_{m}, ripple f, PIV V_{m}. Full-wave: V_{dc} = 0.637V_{m}, ripple 2f; bi-phase PIV 2V_{m} (centre-tap), bridge PIV V_{m} (four diodes, 1.4 V drop).
- Reservoir capacitor: ripple V_{r} = I/(fC) half-wave, I/(2fC) full-wave; improve with C-R-C or C-L-C filters.
- Zener regulator: R = (V_{in} − V_{Z})/(I_{L} + I_{Z}); IC regulators 78xx, 79xx, LM317.
- Output resistance R_{out} = ΔV/ΔI; regulation = (V_{NL} − V_{FL})/V_{FL} × 100%.
- Voltage doubler: output ≈ 2V_{m}, small currents only.
- SMPS: rectify mains, switch at high frequency, small HF transformer, PWM feedback; 80 to 95% efficient, small and light, but noisier.
- Amplifiers: voltage, current, power; DC, AF, RF, wideband, tuned; classes A, B, AB, C.
- Gain A_{v} = V_{out}/V_{in}; dB: 20 log A_{v}, 10 log A_{p}. High R_{in}, low R_{out} preferred.
- Bandwidth = f_{2} − f_{1} between −3 dB (half-power) points; CE stage gives 180° phase shift.
- Negative feedback: A_{f} = A/(1 + Aβ) ≈ 1/β; stable gain, wider bandwidth, less distortion, but lower gain.
:::

# 1.8 Important Exam Questions

:::panel
1. With a block diagram, explain the parts of a DC power supply.
2. Explain the working of a half-wave rectifier with waveforms.
3. Explain the bi-phase (centre-tapped) full-wave rectifier and the bridge rectifier with circuit diagrams and waveforms. Compare them.
4. Explain the action of a reservoir capacitor. What is ripple? Explain improved ripple filters.
5. Explain the Zener diode voltage regulator. How is the series resistor chosen?
6. Define output resistance and voltage regulation of a power supply.
7. Explain the working of a voltage doubler.
8. With a block diagram, explain a switched-mode power supply. Compare SMPS and linear supplies.
9. Classify amplifiers. Define gain, input resistance and output resistance.
10. Explain frequency response, bandwidth and phase shift of an amplifier.
11. What is negative feedback? Derive the expression for gain with feedback and state its advantages.
12. Numerical: rectifier outputs, ripple, Zener regulator design, regulation, gain in dB, gain with feedback.
:::
