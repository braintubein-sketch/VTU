---
code: BEE303
subject: Analog Electronic Circuits
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with derivations, diagrams and solved problems. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Diode Circuits, Transistor Biasing and Stabilization

## Diode Clipping Circuits :: Explain series, shunt, biased and two-level clipping circuits with their waveforms. [10 marks]

@1 sec 1.1

## Clamping Circuits :: Explain positive and negative clamping circuits with waveforms. Compare clippers and clampers. [10 marks]

@1 sec 1.2

## Operating Point, Load Line and Fixed Bias :: What is the operating point? Explain the dc load line. Analyse and design the fixed bias circuit. [10 marks]

@1 sec 1.3

**Fixed Bias**

@1 sec 1.4

## Emitter-Stabilized and Collector-to-Base Bias :: Analyse the emitter-stabilized bias circuit and the collector-to-base bias circuit. How do they stabilize the Q point? [10 marks]

@1 sec 1.5

**Collector-to-Base Bias and Bias with Voltage Feedback**

@1 sec 1.6

## Voltage Divider Bias :: Analyse the voltage divider bias circuit by the approximate and the exact method. Write its design steps. [10 marks]

@1 sec 1.7

## Stability Factors :: Define the stability factors. Derive S for fixed bias, collector-to-base bias and voltage divider bias. [10 marks]

:::fig Bias circuits with better stability
type: draw
size: 460 154
circle 73.0 77.6 14.5 thin fill=cream
line 58.0 77.6 68.0 77.6 navy
line 68.0 69.6 68.0 85.6 thick
line 68.0 81.6 80.0 88.6 navy
arrow 68.0 73.6 80.0 66.6 navy
line 74.0 137.6 86.0 137.6 thick
text 80.0 142 "+V_{CC}" center bold size=7.2
line 73.0 25.6 87.0 25.6 navy
line 75.5 22.6 84.5 22.6 navy
line 78.0 19.6 82.0 19.6 navy
line 80.0 31.6 80.0 25.6 navy
pline 28.0 137.6 80.0 137.6 navy
pline 28.0 137.6 28.0 120.6 31.6 118.4 24.4 114.1 31.6 109.8 24.4 105.4 31.6 101.1 24.4 96.8 28.0 94.6 28.0 77.6 navy
text 16.0 105 "R_{B}" right size=7.2
pline 28.0 77.6 58.0 77.6 navy
pline 80.0 137.6 80.0 126.1 83.6 123.9 76.4 119.6 83.6 115.3 76.4 110.9 83.6 106.6 76.4 102.3 80.0 100.1 80.0 88.6 navy
text 92.0 110.5 "R_{C}" left size=7.2
pline 80.0 66.6 80.0 62.1 83.6 59.9 76.4 55.6 83.6 51.3 76.4 46.9 83.6 42.6 76.4 38.3 80.0 36.1 80.0 31.6 navy
text 92.0 46.5 "R_{E}" left size=7.2
dot 80.0 137.6
text 62.0 7 "emitter stabilized" center bold size=7
circle 189.0 77.6 14.5 thin fill=cream
line 174.0 77.6 184.0 77.6 navy
line 184.0 69.6 184.0 85.6 thick
line 184.0 81.6 196.0 88.6 navy
arrow 184.0 73.6 196.0 66.6 navy
line 190.0 137.6 202.0 137.6 thick
text 196.0 142 "+V_{CC}" center bold size=7.2
line 189.0 25.6 203.0 25.6 navy
line 191.5 22.6 200.5 22.6 navy
line 194.0 19.6 198.0 19.6 navy
line 196.0 31.6 196.0 25.6 navy
pline 144.0 107.6 196.0 107.6 navy
pline 144.0 107.6 144.0 105.6 147.6 103.4 140.4 99.1 147.6 94.8 140.4 90.4 147.6 86.1 140.4 81.8 144.0 79.6 144.0 77.6 navy
text 132.0 90 "R_{B}" right size=7.2
pline 144.0 77.6 174.0 77.6 navy
pline 196.0 137.6 196.0 135.6 199.6 133.4 192.4 129.1 199.6 124.8 192.4 120.4 199.6 116.1 192.4 111.8 196.0 109.6 196.0 107.6 navy
text 208.0 120 "R_{C}" left size=7.2
pline 196.0 107.6 196.0 88.6 navy
pline 196.0 66.6 196.0 31.6 navy
dot 196.0 107.6
text 178.0 7 "collector to base" center bold size=7
circle 307.0 77.6 14.5 thin fill=cream
line 292.0 77.6 302.0 77.6 navy
line 302.0 69.6 302.0 85.6 thick
line 302.0 81.6 314.0 88.6 navy
arrow 302.0 73.6 314.0 66.6 navy
line 308.0 137.6 320.0 137.6 thick
text 314.0 142 "+V_{CC}" center bold size=7.2
line 307.0 25.6 321.0 25.6 navy
line 309.5 22.6 318.5 22.6 navy
line 312.0 19.6 316.0 19.6 navy
line 314.0 31.6 314.0 25.6 navy
pline 262.0 107.6 314.0 107.6 navy
pline 262.0 107.6 262.0 105.6 265.6 103.4 258.4 99.1 265.6 94.8 258.4 90.4 265.6 86.1 258.4 81.8 262.0 79.6 262.0 77.6 navy
text 250.0 90 "R_{B}" right size=7.2
pline 262.0 77.6 292.0 77.6 navy
pline 314.0 137.6 314.0 135.6 317.6 133.4 310.4 129.1 317.6 124.8 310.4 120.4 317.6 116.1 310.4 111.8 314.0 109.6 314.0 107.6 navy
text 326.0 120 "R_{C}" left size=7.2
pline 314.0 107.6 314.0 88.6 navy
pline 314.0 66.6 314.0 62.1 317.6 59.9 310.4 55.6 317.6 51.3 310.4 46.9 317.6 42.6 310.4 38.3 314.0 36.1 314.0 31.6 navy
text 326.0 46.5 "R_{E}" left size=7.2
dot 314.0 107.6
text 296.0 7 "with voltage feedback" center bold size=7
circle 425.0 77.6 14.5 thin fill=cream
line 410.0 77.6 420.0 77.6 navy
line 420.0 69.6 420.0 85.6 thick
line 420.0 81.6 432.0 88.6 navy
arrow 420.0 73.6 432.0 66.6 navy
line 426.0 137.6 438.0 137.6 thick
text 432.0 142 "+V_{CC}" center bold size=7.2
line 425.0 25.6 439.0 25.6 navy
line 427.5 22.6 436.5 22.6 navy
line 430.0 19.6 434.0 19.6 navy
line 432.0 31.6 432.0 25.6 navy
pline 380.0 137.6 432.0 137.6 navy
pline 380.0 137.6 380.0 120.6 383.6 118.4 376.4 114.1 383.6 109.8 376.4 105.4 383.6 101.1 376.4 96.8 380.0 94.6 380.0 77.6 navy
text 368.0 105 "R_{1}" right size=7.2
pline 380.0 77.6 380.0 67.6 383.6 65.4 376.4 61.1 383.6 56.8 376.4 52.4 383.6 48.1 376.4 43.8 380.0 41.6 380.0 31.6 navy
text 368.0 52 "R_{2}" right size=7.2
line 373.0 25.6 387.0 25.6 navy
line 375.5 22.6 384.5 22.6 navy
line 378.0 19.6 382.0 19.6 navy
line 380.0 31.6 380.0 25.6 navy
pline 380.0 77.6 410.0 77.6 navy
pline 432.0 137.6 432.0 126.1 435.6 123.9 428.4 119.6 435.6 115.3 428.4 110.9 435.6 106.6 428.4 102.3 432.0 100.1 432.0 88.6 navy
text 444.0 110.5 "R_{C}" left size=7.2
pline 432.0 66.6 432.0 62.1 435.6 59.9 428.4 55.6 435.6 51.3 428.4 46.9 435.6 42.6 428.4 38.3 432.0 36.1 432.0 31.6 navy
text 444.0 46.5 "R_{E}" left size=7.2
dot 432.0 137.6
dot 380.0 77.6
text 414.0 7 "voltage divider" center bold size=7
:::

@1 sec 1.8

## Bias Compensation and Transistor Switch :: Explain bias compensation with diodes, thermistor and sensistor. Explain the transistor as a switch. [10 marks]

@1 sec 1.9

**Transistor Switching Circuits**

@1 sec 1.10

# Module 2: Transistor at Low Frequencies and Frequency Response

## Hybrid Model and h-Parameters :: Define the h-parameters of a transistor. Draw the hybrid model and give the values for CE, CB and CC. [10 marks]

@2 sec 2.1

## Amplifier Analysis with h-Parameters :: Derive the current gain, voltage gain, input and output impedance of a transistor amplifier with h-parameters. Explain the simplified model. [10 marks]

@2 sec 2.2

**Simplified Hybrid Model**

@2 sec 2.3

## CE Amplifier with and without Bypass Capacitor :: Analyse a CE amplifier with voltage divider bias, with bypassed and with unbypassed emitter resistor. [10 marks]

@2 sec 2.4

## Emitter Follower :: Analyse the emitter follower circuit with the hybrid model. Why is it used as a buffer? [10 marks]

@2 sec 2.5

## Miller's Theorem and its Dual :: State and prove Miller's theorem. Explain its dual and apply the theorem to a collector-to-base bias circuit. [10 marks]

@2 sec 2.6

## Low and High Frequency Response :: Explain the effect of the capacitors on the frequency response of an amplifier. Explain the Miller effect capacitance. [10 marks]

@2 sec 2.7

**Miller Effect Capacitance and High-Frequency Response**

@2 sec 2.8

## Hybrid-π Model and Multistage Frequency Effects :: Draw the hybrid-π model. Derive the CE short-circuit current gain, f_{β} and f_{T}. Explain multistage frequency effects. [10 marks]

@2 sec 2.9

**Multistage Frequency Effects**

@2 sec 2.10

# Module 3: Multistage and Feedback Amplifiers

## CE–CE and CE–CC Cascade Amplifiers :: Derive the voltage gain, input and output resistance of a CE–CE and a CE–CC cascade amplifier. [10 marks]

@3 sec 3.1

## Cascode Amplifier :: Explain the cascode amplifier. Derive its gain with bypassed and unbypassed emitter resistor. Why is its bandwidth large? [10 marks]

@3 sec 3.2

## Darlington Connection :: Explain the Darlington connection. Derive its current gain and input resistance with the h-parameter model. [10 marks]

@3 sec 3.3

## Classification of Amplifiers and Feedback Concept :: Classify amplifiers for feedback. Explain the feedback concept with a block diagram and derive the gain with feedback. [10 marks]

@3 sec 3.4

**Feedback Concept**

@3 sec 3.5

## Characteristics of Negative Feedback :: Explain the general characteristics of negative feedback amplifiers: gain stability, bandwidth, distortion and noise. [10 marks]

@3 sec 3.6

## Input and Output Resistance with Feedback :: Draw the four feedback connections. Derive the input and output resistance with feedback. [10 marks]

@3 sec 3.7

## Practical Feedback Circuits :: Explain practical circuits for each type of feedback. Explain the design of a two-stage voltage series feedback amplifier. [10 marks]

@3 sec 3.8

**Voltage Series Feedback Pair and Design**

@3 sec 3.9

# Module 4: Power Amplifiers and Oscillators

## Classification and Class A Amplifiers :: Classify power amplifiers. Explain series-fed and transformer-coupled class A amplifiers and derive their largest efficiency. [10 marks]

@4 sec 4.1

**Class A Amplifiers: Series-Fed and Transformer-Coupled**

@4 sec 4.2

## Class B Push-Pull Amplifier and Crossover Distortion :: Explain the class B push-pull amplifier. Derive its largest efficiency. How is crossover distortion eliminated? [10 marks]

@4 sec 4.3

**Class B Push-Pull Emitter Follower**

@4 sec 4.4

## Class C Amplifier :: Explain the tuned class C amplifier with circuit and waveforms. [10 marks]

@4 sec 4.5

## Harmonic Distortion :: What is harmonic distortion? Derive the second harmonic distortion. Show that even harmonics cancel in class B. [10 marks]

@4 sec 4.6

**Harmonic Distortion in Class B Amplifiers**

@4 sec 4.7

## Positive Feedback and RC Phase-Shift Oscillator :: Explain the conditions of oscillation. Explain the RC phase-shift oscillator with a transistor. [10 marks]

@4 sec 4.8

**RC Phase-Shift Oscillator with a Transistor**

@4 sec 4.9

## Wien-Bridge and Tuned Oscillators :: Explain the Wien-bridge oscillator and the tuned-collector oscillator with their frequencies. [10 marks]

@4 sec 4.10

**Tuned Oscillator**

@4 sec 4.11

## Hartley, Colpitts and Crystal Oscillators :: Explain the Hartley, Colpitts and crystal oscillators with circuits and frequency. [10 marks]

@4 sec 4.12

**Colpitts Oscillator**

@4 sec 4.13

**Crystal Oscillator**

@4 sec 4.14

# Module 5: FETs

## Construction and Working of the JFET :: Explain the construction and the working of an n-channel JFET. Compare BJT and FET. [10 marks]

@5 sec 5.1

## Characteristics of the JFET :: Draw and explain the drain and transfer characteristics of a JFET. Define its parameters. [10 marks]

@5 sec 5.2

## Depletion and Enhancement MOSFET :: Explain the construction, the working and the characteristics of depletion and enhancement MOSFETs. [10 marks]

@5 sec 5.3

## Biasing of the JFET :: Analyse the fixed bias, self bias and voltage divider bias circuits of a JFET. [10 marks]

@5 sec 5.4

## Biasing of MOSFETs :: Explain the bias circuits of depletion and enhancement MOSFETs with examples. [10 marks]

@5 sec 5.5

## JFET Common-Source Amplifier :: Analyse the JFET common-source amplifier with fixed bias. Write the design steps. [10 marks]

@5 sec 5.6

## MOSFET Amplifiers :: Analyse the enhancement MOSFET amplifier with drain feedback bias. Write the design steps. [10 marks]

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

@5 sec 5.7
