---
code: 1BESC104C
subject: Introduction to Electronics and Communication Engineering
scheme: VTU 2025 Scheme
module: 2
title: Oscillators and Operational Amplifiers
syllabus: Oscillators: positive feedback, condition for oscillations, ladder network oscillator, Wien bridge oscillator, single-stage astable oscillator, crystal-controlled oscillators (only concepts, working and waveforms; no mathematical derivations). Operational amplifiers: operational amplifier parameters, operational amplifier characteristics, operational amplifier configurations, operational amplifier circuits. (Text: Mike Tooley, Electronic Circuits: Fundamentals and Applications, 5th edition, Elsevier)
---

# 2.1 Oscillators: Introduction

An **oscillator** is a circuit that **produces a continuous, repetitive output waveform (sine, square or triangular) without any input signal**, using only its DC supply. It converts DC energy into AC energy at a definite frequency.

**Uses:** clock signals for microprocessors and digital systems; carrier generation in radio and TV transmitters; local oscillators in receivers; signal generators and function generators; timers, tone generators, inverters and switching supplies.

**Types:** **sine-wave (harmonic) oscillators** (RC ladder, Wien bridge, LC, crystal) and **relaxation (non-sinusoidal) oscillators** (astable multivibrators producing square and triangular waves).

# 2.2 Positive Feedback and the Condition for Oscillation

An oscillator is an **amplifier with positive feedback**: part of the output is fed back to the input **in phase** with it, so that the fed-back signal reinforces itself and the circuit sustains its own output.

:::fig An oscillator is an amplifier with a positive-feedback loop
type: flow
Amplifier (gain A) | amplifies the signal at its input; may also shift phase | blue
Output | sine or square wave | green
Frequency-selective feedback network (β) | returns a fraction β of the output; sets the frequency | cream
Back to input | in phase: positive feedback | pink
:::

**Condition for oscillation (Barkhausen criterion):** a circuit oscillates at the frequency at which

1. the **loop gain Aβ = 1** (the amplifier gain exactly makes up for the attenuation of the feedback network); and
2. the **total phase shift round the loop is 0° (or 360°)**, so the fed-back signal is in phase with the input.

In practice the loop gain is made **slightly greater than 1** so that oscillations **start** from electrical noise (switch-on transients) and grow; some non-linearity (or an automatic gain control) then limits the amplitude so that the loop gain settles at exactly 1. If Aβ is less than 1, the oscillations die away; if it is much greater than 1, the waveform is distorted (clipped).

Compared with an amplifier with negative feedback, where the gain is A/(1 + Aβ), positive feedback gives A/(1 − Aβ), which becomes infinite (an output with no input) when Aβ = 1.

# 2.3 Ladder Network (RC Phase-Shift) Oscillator

- The amplifier is an **inverting amplifier** (a single transistor stage or an op-amp) that gives **180° phase shift**.
- The feedback network is a **ladder of three RC sections** (three capacitors in series with three resistors to ground). Each section shifts the phase by about 60°, so at one particular frequency the network gives exactly **180°**.
- Total phase shift round the loop = 180° (amplifier) + 180° (ladder) = **360°**: the condition for oscillation is met at that frequency only.
- At this frequency the ladder **attenuates the signal by a factor of 29** (β = 1/29), so the amplifier must have a **gain of at least 29**.
- With equal R and C in each section, the frequency of oscillation is **f = 1/(2π√6 RC)**.
- The output is a **sine wave**. The circuit is simple and suited to fixed low frequencies (audio range); changing frequency needs three components to be changed together.

:::note Example 1 (ladder oscillator frequency)
A ladder network oscillator uses R = 10 kΩ and C = 10 nF in each section. Find the frequency and the minimum amplifier gain.
f = 1/(2π√6 RC) = 1/(2π × 2.449 × 10 × 10^{3} × 10 × 10^{−9}) = **649.7 Hz**. Minimum gain = **29** (inverting).
:::

# 2.4 Wien Bridge Oscillator

- The feedback network (the **Wien network**) is a **series RC** in one arm and a **parallel RC** in the other. At one frequency, **f_{0} = 1/(2πRC)** (for equal R and C), the network gives **zero phase shift** and an attenuation of exactly **1/3**.
- The amplifier is therefore a **non-inverting** amplifier (zero phase shift) with a **gain of 3** to make Aβ = 1. With an op-amp, gain = 1 + R_{f}/R_{1} = 3, so **R_{f} = 2R_{1}**.
- For reliable starting, the gain is made slightly more than 3; an **amplitude stabilising** element (a small filament lamp, a thermistor or a pair of diodes in the feedback path) reduces the gain to exactly 3 as the amplitude grows, giving a clean sine wave with very low distortion.
- The frequency can be varied easily with a **dual-ganged variable resistor or capacitor** in the Wien network.
- Used in **audio signal generators** and laboratory oscillators (about 10 Hz to 1 MHz).

:::note Example 2 (Wien bridge oscillator)
A Wien bridge oscillator has R = 10 kΩ and C = 15.9 nF in both arms of the network, and R_{1} = 10 kΩ in the amplifier. Find the frequency of oscillation and the feedback resistor R_{f}.
f_{0} = 1/(2πRC) = 1/(2π × 10^{4} × 15.9 × 10^{−9}) = **1001 Hz ≈ 1 kHz**.
Gain = 1 + R_{f}/R_{1} = 3 ⇒ R_{f} = 2R_{1} = **20 kΩ** (slightly more for starting, with amplitude stabilisation).
To change the frequency to 500 Hz with R unchanged: C = 1/(2π × 10^{4} × 500) = **31.83 nF**.
:::

| Feature | RC ladder (phase-shift) oscillator | Wien bridge oscillator |
|---|---|---|
| Amplifier | Inverting (180°), gain ≥ 29 | Non-inverting (0°), gain = 3 |
| Feedback network | Three RC sections, 180° shift, β = 1/29 | Series and parallel RC, 0° shift, β = 1/3 |
| Frequency | 1/(2π√6 RC) | 1/(2πRC) |
| Tuning | Difficult (three components) | Easy (dual-ganged R or C) |
| Waveform quality | Good sine wave | Very low distortion with amplitude control |

# 2.5 Single-Stage Astable Oscillator

An **astable** (free-running) oscillator has **no stable state**: its output switches continuously between two levels, producing a **square wave**. A single op-amp can form an astable (relaxation) oscillator:

- The op-amp works as a **comparator with positive feedback** (a Schmitt trigger): resistors R_{1} and R_{2} feed back a fraction β = R_{1}/(R_{1} + R_{2}) of the output to the non-inverting input, giving two switching thresholds +βV_{sat} and −βV_{sat}.
- A **capacitor C** connected to the inverting input **charges through a resistor R** from the output.
- When the output is high (+V_{sat}), C charges towards +V_{sat}; as soon as the capacitor voltage passes +βV_{sat}, the output **switches to −V_{sat}**. C then discharges and charges towards −V_{sat} until it reaches −βV_{sat}, when the output switches back high. The cycle repeats indefinitely.
- **Waveforms:** a **square wave** at the output and an **exponential (near-triangular) wave** across the capacitor.
- The period depends on RC and β: **f = 1/(2RC ln((1 + β)/(1 − β)))**; when R_{1} = R_{2} (β = 0.5), **f ≈ 1/(2.2RC)**.

:::fig Waveforms of a single-stage astable oscillator
type: draw
size: 150 66
line 18 51 142 51 thin
line 18 30 142 30 thin
pline 20.0 58 50.0 58 50.0 44 80.0 44 80.0 58 110.0 58 110.0 44 140.0 44 red
pline 20.0 24.0 21.3 24.8 22.5 25.6 23.8 26.3 25.0 27.0 26.3 27.7 27.5 28.3 28.8 28.9 30.0 29.5 31.3 30.1 32.5 30.6 33.8 31.1 35.0 31.6 36.3 32.1 37.5 32.5 38.8 32.9 40.0 33.3 41.3 33.7 42.5 34.1 43.8 34.5 45.0 34.8 46.3 35.1 47.5 35.4 48.8 35.7 50.0 36.0 51.3 35.2 52.5 34.4 53.8 33.7 55.0 33.0 56.3 32.3 57.5 31.7 58.8 31.1 60.0 30.5 61.2 29.9 62.5 29.4 63.7 28.9 65.0 28.4 66.3 27.9 67.5 27.5 68.8 27.1 70.0 26.7 71.3 26.3 72.5 25.9 73.8 25.5 75.0 25.2 76.3 24.9 77.5 24.6 78.8 24.3 80.0 24.0 81.3 24.8 82.5 25.6 83.7 26.3 85.0 27.0 86.3 27.7 87.5 28.3 88.7 28.9 90.0 29.5 91.3 30.1 92.5 30.6 93.8 31.1 95.0 31.6 96.2 32.1 97.5 32.5 98.8 32.9 100.0 33.3 101.2 33.7 102.5 34.1 103.8 34.5 105.0 34.8 106.3 35.1 107.5 35.4 108.7 35.7 110.0 36.0 111.3 35.2 112.5 34.4 113.7 33.7 115.0 33.0 116.3 32.3 117.5 31.7 118.8 31.1 120.0 30.5 121.2 29.9 122.5 29.4 123.8 28.9 125.0 28.4 126.2 27.9 127.5 27.5 128.8 27.1 130.0 26.7 131.3 26.3 132.5 25.9 133.8 25.5 135.0 25.2 136.3 24.9 137.5 24.6 138.8 24.3 140.0 24.0 blue
line 18 36 142 36 hidden
line 18 24 142 24 hidden
text 2 56 "Output" size=6.2
text 2 32 "Capacitor" size=6.2
text 143 37 "+βVsat" size=5.6
text 143 25 "−βVsat" size=5.6
dim 20 10 80 10 "one period T"
:::

:::note Example 3 (astable frequency)
A single-stage op-amp astable uses R = 10 kΩ, C = 0.1 μF and R_{1} = R_{2}. Find its frequency.
β = 0.5; f = 1/(2RC ln 3) = 1/(2 × 10^{4} × 10^{−7} × 1.0986) = **455 Hz** (≈ 1/(2.2RC)).
:::

## 2.5.1 Multivibrators

The astable is one of three types of **multivibrator** (two-state switching circuits):

| Type | Stable states | Behaviour | Uses |
|---|---|---|---|
| **Astable** (free-running) | None | Switches continuously between two states: a square-wave oscillator | Clock pulses, flashers, tone generators |
| **Monostable** (one-shot) | One | A trigger pulse makes it change state for a fixed time set by RC, then it returns | Timers, pulse stretching, debouncing switches |
| **Bistable** (flip-flop) | Two | Stays in either state until triggered to change | Memory (latches, flip-flops), counters, frequency division |

# 2.6 Crystal-Controlled Oscillators

RC and LC oscillators drift in frequency with temperature, supply voltage and ageing. Where a **very stable, precise frequency** is required (clocks, microprocessors, radio transmitters, counters), a **quartz crystal** is used as the frequency-determining element.

- **Piezoelectric effect:** a thin slice of **quartz** mechanically vibrates when an AC voltage is applied across it, and conversely generates a voltage when it vibrates. It vibrates most strongly at its natural **resonant frequency**, fixed by its size and cut.
- **Equivalent circuit:** a series R-L-C branch (the mechanical vibration) in parallel with a small capacitance (the electrode capacitance). It therefore has a **series resonant frequency** (very low impedance) and a slightly higher **parallel resonant frequency** (very high impedance); oscillators use one or the other.
- The crystal behaves like a resonant circuit with an extremely high **Q factor** (10^{4} to 10^{6}, against about 100 for an LC circuit), so the oscillator frequency is held within a few **parts per million**.
- **Circuit:** the crystal replaces the tuned circuit or sits in the feedback path of an amplifier (for example the **Pierce oscillator**, used in microcontroller clock circuits with two small capacitors and an inverter gate). The output is a sine wave (or a square wave after a buffer).
- **Typical frequencies:** 32.768 kHz (watches and real-time clocks: 2^{15} Hz, divided down to 1 Hz), 4 to 20 MHz (microcontrollers), up to about 30 MHz in the fundamental mode, and higher using **overtones**.

:::note Example 4 (watch crystal)
A quartz watch uses a 32 768 Hz crystal. How many divide-by-2 (bistable) stages are needed to obtain a 1 Hz signal for the seconds count?
32 768 = 2^{15}, so **15 stages** of division by 2 are needed (32 768 → 16 384 → ... → 1 Hz).
:::

:::fig Comparison of oscillators
type: cards
cols: 4
RC ladder | inverting amplifier + three RC sections; sine; audio; gain ≥ 29 | blue
Wien bridge | non-inverting, gain 3; sine, very low distortion; signal generators | cream
Single-stage astable | op-amp with RC and positive feedback; square and exponential waves; timing | green
Crystal | quartz resonator, very high Q; very stable sine; clocks and transmitters | pink
:::

# 2.7 Operational Amplifiers

An **operational amplifier (op-amp)** is a **high-gain, direct-coupled differential amplifier** in an integrated circuit. It amplifies the **difference** between the voltages at its two inputs. Originally used to perform mathematical operations (addition, integration) in analogue computers, op-amps are now the basic building block of analogue electronics. The **741** is the classic general-purpose op-amp.

**Terminals:** **inverting input (−)**, **non-inverting input (+)**, **output**, and the supply pins **+V_{CC}** and **−V_{EE}** (typically ±15 V or a single supply). The output is **V_{out} = A_{vol}(V_{+} − V_{−})**, where A_{vol} is the open-loop gain. A signal at the inverting input appears inverted at the output; a signal at the non-inverting input appears in phase.

## 2.7.1 Operational amplifier parameters

| Parameter | Meaning | Ideal | Typical (741) |
|---|---|---|---|
| Open-loop voltage gain A_{vol} | Gain with no feedback | Infinite | 200 000 (106 dB) |
| Closed-loop voltage gain | Gain with feedback applied | Set by resistors | As designed |
| Input resistance | Resistance between the inputs | Infinite | 2 MΩ |
| Output resistance | Internal resistance at the output | Zero | 75 Ω |
| Input offset voltage | Small DC voltage needed between inputs to make the output zero | Zero | 1 mV |
| Full-power bandwidth / gain-bandwidth product | Frequency range of operation | Infinite | GBW about 1 MHz |
| Slew rate | Maximum rate of change of output voltage | Infinite | 0.5 V/μs |
| Maximum output voltage swing | Output limits (saturation) | Equal to the supply | About ±13 V on ±15 V |
| Common-mode rejection ratio (CMRR) | Ability to reject signals common to both inputs | Infinite | 90 dB |

Two rules follow from the ideal parameters and make op-amp circuits easy to analyse when **negative feedback** is used: (1) **no current flows into either input** (infinite input resistance); (2) the feedback keeps the **two inputs at (virtually) the same voltage** (infinite gain), so in an inverting amplifier the inverting input is a **virtual earth**.

## 2.7.2 Operational amplifier characteristics

- **Open-loop frequency response:** the open-loop gain is very high at DC but falls at **20 dB per decade** above a few hertz (internal compensation), reaching 1 (0 dB) at about 1 MHz for the 741.
- **Gain-bandwidth product** is constant: **closed-loop gain × bandwidth ≈ GBW**. Lower gain gives wider bandwidth: with a closed-loop gain of 100, a 741 has a bandwidth of about 1 MHz/100 = **10 kHz**; with a gain of 10, about 100 kHz.
- **Slew rate** limits how fast the output can change; a sine wave of peak V_{p} at frequency f needs a slew rate of at least **2πfV_{p}**, otherwise it is distorted into a triangle.
- **Saturation:** the output cannot exceed about ±(V_{supply} − 1.5 V); if A × V_{in} would exceed this, the output is **clipped**.

:::fig Open-loop and closed-loop frequency response of a 741 (sketch)
type: draw
size: 150 66
line 12 10 146 10 thin
line 15 6 15 60 thin
pline 15 52.4 26.98 52.4 117.84 10 red
line 15 26 83.56 26 blue
line 83.56 26 83.56 10 hidden
text 30 55 "open loop: 106 dB" size=6
text 20 29 "closed loop: 40 dB" size=6
text 84 4 "10 kHz" center size=6
text 117.84 4 "1 MHz" center size=6
text 27 4 "5 Hz" center size=6
text 143 4 "f (log)" size=6
text 2 58 "gain" size=6
text 70 44 "falls 20 dB per decade" size=6
:::

**Common-mode rejection ratio (CMRR):** the ratio of the **differential gain** (gain for a signal between the inputs) to the **common-mode gain** (gain for the same signal applied to both inputs, such as hum or interference): **CMRR = A_{d}/A_{cm}**, usually in dB: 20 log_{10}(A_{d}/A_{cm}). A high CMRR means unwanted common signals are rejected.

:::note Example 5 (CMRR)
An op-amp has a differential gain of 100 000 and a common-mode gain of 0.5. Find its CMRR in dB.
CMRR = 100 000/0.5 = 200 000; in dB, 20 log_{10} 200 000 = **106 dB**.
:::

:::note Example 6 (bandwidth and slew rate)
(a) A 741 (GBW = 1 MHz) is used as an amplifier with a closed-loop gain of 100. Find its bandwidth. (b) What is the highest frequency at which it can deliver a 10 V peak sine wave without slew-rate distortion (slew rate 0.5 V/μs)?
(a) BW = 10^{6}/100 = **10 kHz**.
(b) f_{max} = SR/(2πV_{p}) = (0.5 × 10^{6})/(2π × 10) = **7958 Hz ≈ 8 kHz**.
:::

## 2.7.3 Operational amplifier configurations

**(a) Inverting amplifier:** the input signal is applied through R_{in} to the inverting input; the feedback resistor R_{f} connects the output to the inverting input; the non-inverting input is earthed. Since the inverting input is a virtual earth, the input current V_{in}/R_{in} all flows through R_{f}:

**A_{v} = V_{out}/V_{in} = −R_{f}/R_{in}**   (the minus sign shows 180° phase inversion); input resistance = R_{in}.

:::fig Inverting amplifier: gain = −Rf/Rin
type: draw
size: 140 72
poly 62 20 62 56 94 38 thick fill=blue
text 64 45.5 "−" bold size=7
text 64 27.5 "+" bold size=7
line 8 47 20 47 navy
poly 20 44 40 44 40 50 20 50 thick fill=cream
line 40 47 62 47 navy
line 50 47 50 64 navy
line 50 64 68 64 navy
poly 68 61 88 61 88 67 68 67 thick fill=cream
line 88 64 108 64 navy
line 108 64 108 38 navy
line 94 38 128 38 navy
line 62 29 50 29 navy
line 50 29 50 15 navy
line 44 15 56 15 thick
line 46.5 12 53.5 12 thick
line 48.5 9 51.5 9 thick
text 30 53 "Rin" center bold size=6.4
text 78 70 "Rf" center bold size=6.4
text 2 49 "Vin" size=6.4
text 130 40 "Vout" size=6.4
text 52 50 "virtual earth" size=5.6
:::

**Derivation:** with the inverting input at virtual earth (0 V), the current through R_{in} is I = V_{in}/R_{in}. No current enters the op-amp, so the same I flows through R_{f} from the inverting input to the output: V_{out} = 0 − IR_{f} = −V_{in}R_{f}/R_{in}. Hence A_{v} = −R_{f}/R_{in}.

**(b) Non-inverting amplifier:** the input is applied to the non-inverting input; R_{f} and R_{1} form a voltage divider from the output to the inverting input.

**A_{v} = 1 + R_{f}/R_{1}**  (output in phase; very high input resistance)

**Derivation:** the inverting input is held at the same voltage as the non-inverting input, V_{in}. R_{f} and R_{1} form a divider: V_{in} = V_{out} × R_{1}/(R_{1} + R_{f}), so V_{out}/V_{in} = (R_{1} + R_{f})/R_{1} = 1 + R_{f}/R_{1}. The gain is always at least 1 and the output is in phase with the input.

**(c) Differential amplifier:** both inputs are used, with equal resistor ratios: **V_{out} = (R_{f}/R_{1})(V_{2} − V_{1})**. It amplifies only the difference and rejects noise common to both inputs (used with sensors and bridges).

:::note Example 7 (inverting and non-inverting amplifiers)
(a) An inverting amplifier has R_{in} = 10 kΩ and R_{f} = 100 kΩ. Find its gain and the output for an input of 0.2 V. (b) A non-inverting amplifier has R_{1} = 10 kΩ and R_{f} = 90 kΩ. Find its gain and the output for 2 V input on ±15 V supplies.
(a) A_{v} = −100/10 = **−10**; V_{out} = −10 × 0.2 = **−2 V**.
(b) A_{v} = 1 + 90/10 = **10**; 10 × 2 = 20 V, but the output **saturates at about +13 V** (clipping).
:::

## 2.7.4 Operational amplifier circuits

- **Voltage follower (buffer):** output connected directly to the inverting input, signal to the non-inverting input. **A_{v} = 1**, very high input resistance and very low output resistance: it isolates (buffers) a high-resistance source from a low-resistance load.
- **Summing amplifier (adder):** several inputs, each through its own resistor, to the inverting input: **V_{out} = −R_{f}(V_{1}/R_{1} + V_{2}/R_{2} + V_{3}/R_{3})**. With equal resistors, V_{out} = −(V_{1} + V_{2} + V_{3}). Used in audio mixers and digital-to-analogue converters.
- **Integrator:** a capacitor C in the feedback path and R at the input: **V_{out} = −(1/RC)∫V_{in} dt**. A square-wave input gives a **triangular** output; a constant input gives a ramp. Used in waveform generators and analogue computation.
- **Differentiator:** C at the input and R in the feedback path: **V_{out} = −RC dV_{in}/dt**. A triangular input gives a **square** output; it responds to the rate of change (sensitive to noise).
- **Comparator:** the op-amp used **open loop** (no feedback): the output swings to **+V_{sat} when V_{+} > V_{−}** and to −V_{sat} when V_{+} < V_{−}. Used for level detection, zero-crossing detectors, and with positive feedback as a **Schmitt trigger** (as in the astable of Section 2.5).

:::note Example 8 (summing amplifier)
A summing amplifier has three inputs, each through 10 kΩ, and R_{f} = 10 kΩ. The inputs are +1 V, +2 V and −0.5 V. Find the output.
V_{out} = −(1 + 2 − 0.5) = **−2.5 V**.
:::

:::note Example 9 (integrator)
An integrator has R = 10 kΩ and C = 0.1 μF. A constant input of +1 V is applied at t = 0 with the capacitor uncharged. Find the rate of change of the output and the output after 5 ms.
Rate = −V_{in}/(RC) = −1/(10^{4} × 10^{−7}) = **−1000 V/s** (a negative ramp).
After 5 ms: V_{out} = −1000 × 0.005 = **−5 V** (it would continue until the output saturates at about −13 V).
:::

:::note Example 10 (square wave into an integrator)
A ±1 V, 1 kHz square wave is applied to an integrator with R = 10 kΩ and C = 0.1 μF. Find the output waveform.
Each half-cycle lasts 0.5 ms with a constant input of 1 V, so the output changes linearly by ΔV = V_{in}t/(RC) = 1 × 0.0005/(10^{4} × 10^{−7}) = **0.5 V**: the output is a **triangular wave of 0.5 V peak to peak** (inverted).
:::

:::note Example 11 (triangle wave into a differentiator)
The 0.5 V peak-to-peak, 1 kHz triangular wave of Example 10 is applied to a differentiator with R = 10 kΩ and C = 0.1 μF. Find the output.
Slope of the triangle = 0.5 V/0.5 ms = 1000 V/s; V_{out} = −RC × slope = −10^{−3} × 1000 = **∓1 V**: a **square wave of ±1 V** (the differentiator reverses what the integrator did).
:::

:::note Example 12 (differential amplifier and Schmitt trigger)
(a) A differential amplifier has R_{f}/R_{1} = 100 kΩ/10 kΩ. Find the output when V_{2} = 1.5 V and V_{1} = 1.2 V. (b) A Schmitt trigger (comparator with positive feedback) uses R_{1} = 10 kΩ and R_{2} = 40 kΩ with V_{sat} = ±13 V. Find its switching thresholds.
(a) V_{out} = 10 × (1.5 − 1.2) = **3 V**.
(b) β = R_{1}/(R_{1} + R_{2}) = 10/50 = 0.2; thresholds = ±βV_{sat} = **±2.6 V**. The output switches only when the input crosses +2.6 V (going up) or −2.6 V (going down), so small noise on the input cannot cause false switching.
:::

A simple **comparator** with its non-inverting input earthed acts as a **zero-crossing detector**: a sine-wave input produces a square-wave output that changes state every time the input crosses zero.

## 2.7.5 Practice problems (with answers)

:::panel
1. Find the frequency of a Wien bridge oscillator with R = 4.7 kΩ and C = 10 nF. Answer: 3386 Hz.
2. A ladder oscillator has R = 1 kΩ and C = 100 nF per section. Find its frequency. Answer: 649.7 Hz.
3. Design an inverting amplifier with gain −20 and input resistance 5 kΩ. Answer: R_{in} = 5 kΩ, R_{f} = 100 kΩ.
4. Find the gain of a non-inverting amplifier with R_{f} = 47 kΩ and R_{1} = 4.7 kΩ. Answer: 11.
5. An op-amp with GBW 1 MHz is set for a gain of 50. Find its bandwidth. Answer: 20 kHz.
:::

# Quick Revision

:::panel
- Oscillator = amplifier + positive feedback; no input needed.
- Barkhausen: loop gain Aβ = 1 and loop phase shift 0°/360°; slightly more than 1 to start, limited by non-linearity.
- RC ladder: inverting amplifier (180°) + three RC sections (180°); f = 1/(2π√6RC); gain ≥ 29.
- Wien bridge: non-inverting, gain 3 (R_{f} = 2R_{1}); f = 1/(2πRC); amplitude stabilisation; low distortion, easily tuned.
- Single-stage astable: op-amp comparator with positive feedback and RC timing; square-wave output, exponential capacitor wave; f ≈ 1/(2.2RC) for β = 0.5.
- Crystal: piezoelectric quartz, very high Q (10^{4} to 10^{6}); series and parallel resonance; ppm stability; 32.768 kHz watches, MHz clocks.
- Op-amp: differential input, V_{out} = A_{vol}(V_{+} − V_{−}); ideal: infinite gain and R_{in}, zero R_{out}, infinite bandwidth and slew rate.
- 741: A_{vol} 200 000, R_{in} 2 MΩ, R_{out} 75 Ω, GBW 1 MHz, slew rate 0.5 V/μs, CMRR 90 dB.
- Inverting: −R_{f}/R_{in} (virtual earth). Non-inverting: 1 + R_{f}/R_{1}. Differential: (R_{f}/R_{1})(V_{2} − V_{1}). Follower: 1.
- Summing: −R_{f}ΣV/R. Integrator: −(1/RC)∫V dt. Differentiator: −RC dV/dt. Comparator: open loop, ±V_{sat}.
:::

# 2.8 Important Exam Questions

:::panel
1. What is an oscillator? Explain positive feedback and the Barkhausen criterion for oscillation.
2. Explain the working of a ladder network (RC phase-shift) oscillator with a circuit and waveform.
3. Explain the Wien bridge oscillator. Why does its amplifier need a gain of 3?
4. Explain the single-stage astable oscillator with waveforms.
5. Explain crystal-controlled oscillators. Why are they very stable?
6. What is an operational amplifier? Explain its parameters and compare ideal and practical op-amps.
7. Explain the characteristics of an op-amp: frequency response, gain-bandwidth product and slew rate.
8. Derive the gain of inverting and non-inverting amplifiers.
9. Explain the voltage follower, summing amplifier, integrator, differentiator and comparator.
10. Numerical: oscillator frequencies; gains and outputs of op-amp circuits; bandwidth and slew-rate limits.
:::
