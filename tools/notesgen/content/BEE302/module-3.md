---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 3
title: Resonance and Transient Analysis
syllabus: Resonant circuits: analysis of simple series RLC and parallel RLC circuits under resonance, resonant frequency, bandwidth and quality factor at resonance. Transient analysis: transient analysis of RL and RC circuits under DC excitation, behaviour of circuit elements under switching action, evaluation of initial conditions.
---

# 3.1 Series Resonance

An AC circuit with L and C is in **resonance** when its voltage and current are **in phase**. The circuit then behaves like a pure resistance and its power factor is 1.

:::fig Series RLC circuit and its phasor diagrams
type: draw
size: 460 115
pline 40 91.6 40 69.6 navy
pline 40 51.6 40 29.6 navy
circle 40 60.6 9 fill=white
pline 35.0 60.6 35.6 61.7 36.2 62.7 36.9 63.4 37.5 63.6 38.1 63.4 38.8 62.7 39.4 61.7 40.0 60.6 40.6 59.5 41.2 58.5 41.9 57.8 42.5 57.6 43.1 57.8 43.8 58.5 44.4 59.5 45.0 60.6 navy
text 46.4 70.6 "+" center bold size=7.6
text 26 58 "V" right size=7.2
pline 40.0 91.6 55.0 91.6 57.2 95.2 61.5 88 65.8 95.2 70.2 88 74.5 95.2 78.8 88 81.0 91.6 96.0 91.6 navy
text 68 99 "R" center size=7.2
pline 96 91.6 109 91.6 109 91.6 109.5 93.8 110.8 95.4 112.5 96 114.2 95.4 115.5 93.8 116 91.6 116 91.6 116.5 93.8 117.8 95.4 119.5 96 121.2 95.4 122.5 93.8 123 91.6 123 91.6 123.5 93.8 124.8 95.4 126.5 96 128.2 95.4 129.5 93.8 130 91.6 130 91.6 130.5 93.8 131.8 95.4 133.5 96 135.2 95.4 136.5 93.8 137 91.6 150 91.6 navy
text 123 100 "L" center size=7.2
pline 150 91.6 150 62.6 navy
pline 150 58.6 150 29.6 navy
pline 142 62.6 158 62.6 thick
pline 142 58.6 158 58.6 thick
text 136 58 "C" right size=7.2
pline 40 29.6 96 29.6 150 29.6 navy
arrow 41.7 91.6 50.7 91.6 red
text 46.7 96 "I" center bold size=7.2
arrow 236 59.6 300 59.6 red
text 268 47 "V = V_{R}, I" center size=7.2
arrow 236 59.6 236 101.6 navy
text 243 99 "V_{L}" left size=7.2
arrow 236 59.6 236 21.6 navy
text 243 21 "V_{C}" left size=7.2
text 270 7 "at resonance" center bold size=7
arrow 350 53.6 410 53.6 navy
text 388 42 "V_{R}, I" center size=7.2
arrow 350 53.6 350 105.6 navy
text 357 103 "V_{L}" left size=7.2
arrow 410 53.6 410 85.6 navy
text 416 67 "V_{L} − V_{C}" left size=7.2
arrow 350 53.6 410 85.6 red
text 374 75 "V" center bold size=7.2
arrow 350 53.6 350 31.6 navy
text 357 28 "V_{C}" left size=7.2
text 390 7 "above resonance" center bold size=7
:::

The impedance of a series RLC circuit is

Z = R + j(X_{L} − X_{C}) = R + j(ωL − 1/ωC)

:::panel
Resonance: X_{L} = X_{C}, ω_{0}L = 1/(ω_{0}C)
ω_{0} = 1/√(LC) rad/s, f_{0} = 1/(2π√(LC)) Hz
:::

**At resonance**

- The impedance has its **minimum**: Z = R.
- The current has its **maximum**: I_{0} = V/R.
- The power factor is 1 and the power is the greatest: P_{0} = I_{0}^{2}R.
- The voltages across L and C are equal and opposite. They can be much greater than the supply voltage. So the series circuit is a **voltage magnifier** (acceptor circuit).

:::fig Reactances and impedance of a series circuit
type: draw
size: 460 127.6
arrow 120 18.6 358 18.6 navy
arrow 120 18.6 120 120.6 navy
pline 120.0 18.6 342.6 103.9 blue
pline 145.2 102.2 148.7 92.1 152.2 84.2 155.6 77.8 159.1 72.6 162.5 68.2 166.0 64.4 169.5 61.2 172.9 58.4 176.4 56 179.8 53.8 183.3 51.9 186.8 50.2 190.2 48.6 193.7 47.2 197.2 45.9 200.6 44.8 204.1 43.7 207.5 42.7 211.0 41.8 214.5 40.9 217.9 40.1 221.4 39.4 224.9 38.7 228.3 38.1 231.8 37.5 235.2 36.9 238.7 36.4 242.2 35.9 245.6 35.4 249.1 34.9 252.6 34.5 256.0 34.1 259.5 33.7 262.9 33.4 266.4 33 269.9 32.7 273.3 32.4 276.8 32 280.3 31.8 283.7 31.5 287.2 31.2 290.6 31 294.1 30.7 297.6 30.5 301.0 30.2 304.5 30 308.0 29.8 311.4 29.6 314.9 29.4 318.3 29.2 321.8 29 325.3 28.9 328.7 28.7 332.2 28.5 335.7 28.4 339.1 28.2 342.6 28.1 gold
pline 145.2 95.7 148.7 84.8 152.2 76.2 155.6 69.1 159.1 63.3 162.5 58.4 166.0 54.3 169.5 50.8 172.9 47.9 176.4 45.6 179.8 43.7 183.3 42.3 186.8 41.3 190.2 40.7 193.7 40.5 197.2 40.6 200.6 41 204.1 41.6 207.5 42.4 211.0 43.4 214.5 44.5 217.9 45.7 221.4 46.9 224.9 48.3 228.3 49.6 231.8 51 235.2 52.5 238.7 53.9 242.2 55.3 245.6 56.8 249.1 58.3 252.6 59.8 256.0 61.2 259.5 62.7 262.9 64.2 266.4 65.7 269.9 67.1 273.3 68.6 276.8 70.1 280.3 71.6 283.7 73 287.2 74.5 290.6 75.9 294.1 77.4 297.6 78.8 301.0 80.3 304.5 81.7 308.0 83.2 311.4 84.6 314.9 86.1 318.3 87.5 321.8 88.9 325.3 90.4 328.7 91.8 332.2 93.2 335.7 94.6 339.1 96.1 342.6 97.5 red thick
pline 120.0 40.5 342.6 40.5 hidden
pline 194.2 18.6 194.2 47 hidden
text 302.9 93.9 "X_{L}" center size=7
text 142.2 73.4 "Z" center size=7
text 347.9 26.6 "X_{C}" left size=7
text 349.6 37.9 "R" left size=7
text 194.2 7 "f_{0}" center size=7
text 356 8.6 "Frequency f" right size=7.4
text 125 115.6 "Ω" left size=7.4
:::

| Frequency | Reactance | Circuit | Current |
|---|---|---|---|
| f < f_{0} | X_{C} > X_{L} | Capacitive | Leads the voltage |
| f = f_{0} | X_{C} = X_{L} | Resistive | In phase |
| f > f_{0} | X_{L} > X_{C} | Inductive | Lags the voltage |

## 3.1.1 Quality factor

The **quality factor Q** shows how sharp the resonance is.

Q = 2π × (maximum energy stored)/(energy lost per cycle)

Maximum energy stored = ½LI_{m}^{2}. Energy lost per cycle = (I_{m}^{2}/2)R/f_{0}. So Q = 2πf_{0}L/R:

:::panel
Q = ω_{0}L/R = 1/(ω_{0}CR) = (1/R)√(L/C)
V_{L} = V_{C} = QV at resonance
:::

## 3.1.2 Bandwidth and half-power frequencies

At the **half-power frequencies** f_{1} and f_{2} the power is half of the maximum. The current is I_{0}/√2 = 0.707 I_{0}. The range between them is the **bandwidth**: **BW = f_{2} − f_{1}**.

:::fig Resonance curve: current of a series circuit against the frequency
type: draw
size: 460 131.6
arrow 110 18.6 378 18.6 navy
arrow 110 18.6 110 124.6 navy
pline 119.6 30 122.2 30.5 124.8 31 127.3 31.6 129.9 32.2 132.5 32.8 135.0 33.4 137.6 34.1 140.2 34.7 142.7 35.5 145.3 36.2 147.9 37 150.4 37.9 153.0 38.8 155.6 39.7 158.1 40.7 160.7 41.8 163.3 42.9 165.9 44.1 168.4 45.4 171.0 46.8 173.6 48.3 176.1 49.9 178.7 51.6 181.3 53.5 183.8 55.5 186.4 57.7 189.0 60 191.5 62.6 194.1 65.3 196.7 68.3 199.2 71.4 201.8 74.8 204.4 78.3 206.9 81.9 209.5 85.6 212.1 89.2 214.6 92.6 217.2 95.6 219.8 97.9 222.3 99.5 224.9 100.2 227.5 100 230.0 98.9 232.6 97.1 235.2 94.7 237.8 91.9 240.3 88.9 242.9 85.8 245.5 82.7 248.0 79.8 250.6 76.9 253.2 74.2 255.7 71.7 258.3 69.3 260.9 67.1 263.4 65.1 266.0 63.2 268.6 61.4 271.1 59.8 273.7 58.3 276.3 56.8 278.8 55.5 281.4 54.3 284.0 53.1 286.5 52 289.1 51 291.7 50.1 294.2 49.2 296.8 48.3 299.4 47.5 302.0 46.8 304.5 46 307.1 45.4 309.7 44.7 312.2 44.1 314.8 43.5 317.4 43 319.9 42.4 322.5 41.9 325.1 41.5 327.6 41 330.2 40.6 332.8 40.1 335.3 39.7 337.9 39.3 340.5 39 343.0 38.6 345.6 38.3 348.2 37.9 350.7 37.6 red thick
pline 119.6 51.1 123.5 53 127.3 54.9 131.2 56.9 135.0 58.9 138.9 61 142.7 63.1 146.6 65.3 150.4 67.5 154.3 69.8 158.1 72.1 162.0 74.4 165.9 76.7 169.7 79.1 173.6 81.4 177.4 83.7 181.3 85.9 185.1 88.1 189.0 90.1 192.8 92 196.7 93.8 200.5 95.4 204.4 96.7 208.2 97.9 212.1 98.8 215.9 99.5 219.8 100 223.6 100.2 227.5 100.2 231.3 100 235.2 99.6 239.0 99 242.9 98.3 246.7 97.4 250.6 96.4 254.4 95.3 258.3 94.2 262.1 92.9 266.0 91.7 269.9 90.4 273.7 89.1 277.6 87.8 281.4 86.5 285.3 85.2 289.1 83.9 293.0 82.6 296.8 81.4 300.7 80.2 304.5 79 308.4 77.8 312.2 76.7 316.1 75.6 319.9 74.5 323.8 73.5 327.6 72.5 331.5 71.5 335.3 70.5 339.2 69.6 343.0 68.7 346.9 67.9 350.7 67 blue
pline 203.0 18.6 203.0 76.3 hidden
pline 251.1 18.6 251.1 76.3 hidden
pline 225.6 18.6 225.6 100.3 hidden
pline 110.0 76.3 251.1 76.3 hidden
pline 110.0 100.3 225.6 100.3 hidden
text 225.6 7 "f_{0}" center size=7
text 201 7 "f_{1}" center size=7
text 253.1 7 "f_{2}" center size=7
text 106 97.7 "I_{0}" right size=7
text 106 73.7 "0.707 I_{0}" right size=7
text 279.6 63.4 "small R, high Q" left size=7
text 268.1 98 "large R, low Q" left size=7
text 376 8.6 "Frequency f" right size=7.4
text 115 119.6 "Current I" left size=7.4
:::

**Derivation.** I = V/√(R^{2} + X^{2}) = V/(√2 R), so X = ±R.

At ω_{2}: ω_{2}L − 1/(ω_{2}C) = R. At ω_{1}: 1/(ω_{1}C) − ω_{1}L = R.

The solutions of these quadratic equations are

ω_{1} = −R/2L + √((R/2L)^{2} + 1/LC)

ω_{2} = +R/2L + √((R/2L)^{2} + 1/LC)

:::panel
ω_{2} − ω_{1} = R/L, BW = f_{2} − f_{1} = R/(2πL)
ω_{1}ω_{2} = 1/LC = ω_{0}^{2}, f_{0} = √(f_{1}f_{2})
Q = f_{0}/BW
:::

The resonant frequency is the **geometric mean** of the half-power frequencies. For Q ≥ 10: f_{1} ≈ f_{0} − BW/2 and f_{2} ≈ f_{0} + BW/2.

**Selectivity:** the ability of the circuit to separate one frequency from the others. A **small R** gives a high Q, a small bandwidth and a good selectivity.

:::note Example 1 (series resonance)
R = 10 Ω, L = 0.1 H and C = 10 µF are in series across 100 V with variable frequency. Find f_{0}, I_{0}, Q, V_{L}, the bandwidth and f_{1}, f_{2}.
ω_{0} = 1/√(0.1 × 10^{−5}) = 1000 rad/s, f_{0} = **159.2 Hz**. I_{0} = 100/10 = **10 A**.
Q = 1000 × 0.1/10 = **10**. V_{L} = V_{C} = 10 × 100 = **1000 V**.
BW = 10/(2π × 0.1) = **15.9 Hz**.
ω_{1,2} = ∓50 + √(50^{2} + 10^{6}) = 951.2 and 1051.2 rad/s: f_{1} = **151.4 Hz**, f_{2} = **167.3 Hz**.
:::

:::note Example 2 (find L and C)
A series circuit with R = 20 Ω must have resonance at 100 kHz with a bandwidth of 5 kHz. Find Q, L and C.
Q = 100/5 = **20**. L = R/(2πBW) = 20/(2π × 5000) = **0.637 mH**.
C = 1/(ω_{0}^{2}L) = 1/((6.283 × 10^{5})^{2} × 6.366 × 10^{−4}) = **3.98 nF**.
:::

:::note Example 3 (measured half-power frequencies)
A coil and a capacitor in series take a maximum current of 0.5 A from 10 V at 400 Hz. The current is 0.354 A at 380 Hz and at 421 Hz. Find R, L and C.
R = 10/0.5 = **20 Ω**. 0.354 = 0.707 × 0.5, so both are half-power frequencies. BW = 41 Hz.
L = 20/(2π × 41) = **77.6 mH**. C = 1/((2π × 400)^{2} × 0.0776) = **2.04 µF**. Q = 400/41 = 9.76.
:::

**Frequency for the maximum of V_{L} and V_{C}.** The capacitor voltage has its maximum a little **below** f_{0}, the inductor voltage a little **above** f_{0}. For high Q both are at f_{0}.

f_{C max} = (1/2π)√(1/LC − R^{2}/2L^{2}), f_{L max} = (1/2π)/√(LC − R^{2}C^{2}/2)

# 3.2 Parallel Resonance

## 3.2.1 Ideal parallel RLC circuit

:::fig Ideal parallel RLC circuit
type: draw
size: 460 85.4
pline 90 69 90 47 navy
pline 90 29 90 7 navy
circle 90 38 9 fill=white
pline 85.0 38 85.6 39.1 86.2 40.1 86.9 40.8 87.5 41 88.1 40.8 88.8 40.1 89.4 39.1 90.0 38 90.6 36.9 91.2 35.9 91.9 35.2 92.5 35 93.1 35.2 93.8 35.9 94.4 36.9 95.0 38 navy
text 96.4 48 "+" center bold size=7.6
text 76 35.4 "V" right size=7.2
pline 170.0 69 170.0 51 173.6 48.8 166.4 44.5 173.6 40.2 166.4 35.8 173.6 31.5 166.4 27.2 170.0 25 170.0 7 navy
text 160 35.4 "R" right size=7.2
pline 240 69 240 52 240 52 242.2 51.5 243.8 50.2 244.4 48.5 243.8 46.8 242.2 45.5 240 45 240 45 242.2 44.5 243.8 43.2 244.4 41.5 243.8 39.8 242.2 38.5 240 38 240 38 242.2 37.5 243.8 36.2 244.4 34.5 243.8 32.8 242.2 31.5 240 31 240 31 242.2 30.5 243.8 29.2 244.4 27.5 243.8 25.8 242.2 24.5 240 24 240 7 navy
text 228 35.4 "L" right size=7.2
pline 310 69 310 40 navy
pline 310 36 310 7 navy
pline 302 40 318 40 thick
pline 302 36 318 36 thick
text 324 35.4 "C" left size=7.2
pline 90 69 170 69 240 69 310 69 navy
pline 90 7 170 7 240 7 310 7 navy
dot 170 69
dot 170 7
dot 240 69
dot 240 7
arrow 117 69 126 69 red
text 122 73.4 "I" center bold size=7.2
arrow 310 65.3 310 56.3 red
text 317 57.7 "I_{C}" left bold size=7.2
arrow 240 65.3 240 56.3 red
text 247 57.7 "I_{L}" left bold size=7.2
:::

Y = 1/R + j(ωC − 1/ωL). The circuit is in resonance when the imaginary part (susceptance) is zero: ω_{0}C = 1/(ω_{0}L).

:::panel
f_{0} = 1/(2π√(LC)), Q = R/(ω_{0}L) = ω_{0}CR = R√(C/L)
BW = 1/(2πRC), Q = f_{0}/BW
:::

At resonance the admittance has its minimum, so the **impedance has its maximum** (Z = R) and the **supply current its minimum** (I = V/R). The currents in L and C are equal and opposite: I_{L} = I_{C} = QI. The parallel circuit is a **current magnifier** (rejector circuit).

## 3.2.2 Practical parallel circuit (tank circuit)

A real coil has a resistance R in series with L. It is in parallel with a capacitor C.

:::fig Practical parallel circuit and its impedance curve
type: draw
size: 460 109
pline 50 92.6 50 61.6 navy
pline 50 43.6 50 12.6 navy
circle 50 52.6 9 fill=white
pline 45.0 52.6 45.6 53.7 46.2 54.7 46.9 55.4 47.5 55.6 48.1 55.4 48.8 54.7 49.4 53.7 50.0 52.6 50.6 51.5 51.2 50.5 51.9 49.8 52.5 49.6 53.1 49.8 53.8 50.5 54.4 51.5 55.0 52.6 navy
text 56.4 62.6 "+" center bold size=7.6
text 36 50 "V" right size=7.2
pline 50 92.6 130 92.6 190 92.6 navy
pline 130.0 92.6 130.0 85.6 133.6 83.4 126.4 79.1 133.6 74.8 126.4 70.4 133.6 66.1 126.4 61.8 130.0 59.6 130.0 52.6 navy
text 120 70 "R" right size=7.2
pline 130 52.6 130 46.6 130 46.6 132.2 46.1 133.8 44.8 134.4 43.1 133.8 41.4 132.2 40.1 130 39.6 130 39.6 132.2 39.1 133.8 37.8 134.4 36.1 133.8 34.4 132.2 33.1 130 32.6 130 32.6 132.2 32.1 133.8 30.8 134.4 29.1 133.8 27.4 132.2 26.1 130 25.6 130 25.6 132.2 25.1 133.8 23.8 134.4 22.1 133.8 20.4 132.2 19.1 130 18.6 130 12.6 navy
text 118 30 "L" right size=7.2
pline 190 92.6 190 52.6 navy
pline 190 52.6 190 34.6 navy
pline 190 30.6 190 12.6 navy
pline 182 34.6 198 34.6 thick
pline 182 30.6 198 30.6 thick
text 204 30 "C" left size=7.2
pline 50 12.6 130 12.6 190 12.6 navy
dot 130 92.6
dot 130 12.6
arrow 77 92.6 86 92.6 red
text 82 97 "I" center bold size=7.2
arrow 270 18.6 408 18.6 navy
arrow 270 18.6 270 100.6 navy
pline 271.0 22.6 272.8 22.7 274.5 22.9 276.3 23.2 278.1 23.5 279.9 23.9 281.6 24.4 283.4 24.9 285.2 25.5 286.9 26.2 288.7 27 290.5 27.8 292.3 28.7 294.0 29.8 295.8 31 297.6 32.3 299.3 33.9 301.1 35.7 302.9 37.8 304.7 40.2 306.4 43.2 308.2 46.8 310.0 51.3 311.7 56.7 313.5 63.3 315.3 70.9 317.1 78.5 318.8 83.9 320.6 84.6 322.4 80.6 324.1 74.3 325.9 67.7 327.7 61.9 329.5 56.9 331.2 52.9 333.0 49.6 334.8 46.8 336.5 44.5 338.3 42.6 340.1 40.9 341.9 39.5 343.6 38.2 345.4 37.1 347.2 36.1 348.9 35.3 350.7 34.5 352.5 33.8 354.3 33.1 356.0 32.5 357.8 32 359.6 31.5 361.3 31.1 363.1 30.6 364.9 30.2 366.7 29.9 368.4 29.5 370.2 29.2 372.0 28.9 373.7 28.6 375.5 28.4 377.3 28.1 379.1 27.9 380.8 27.7 382.6 27.5 384.4 27.3 386.1 27.1 387.9 26.9 389.7 26.7 391.5 26.6 393.2 26.4 395.0 26.2 red thick
pline 318.4 18.6 318.4 82.9 hidden
pline 270.0 82.9 318.4 82.9 hidden
text 318.4 7 "f_{0}" center size=7
text 266 80.3 "L/(CR)" right size=7
text 406 8.6 "Frequency f" right size=7.4
text 275 95.6 "Z" left size=7.4
:::

Admittance of the coil: 1/(R + jωL) = (R − jωL)/(R^{2} + ω^{2}L^{2}). Total:

Y = R/(R^{2} + ω^{2}L^{2}) + j[ωC − ωL/(R^{2} + ω^{2}L^{2})]

Resonance: imaginary part = 0, so R^{2} + ω_{0}^{2}L^{2} = L/C:

:::panel
f_{0} = (1/2π)√(1/LC − R^{2}/L^{2})
Impedance at resonance (dynamic resistance): Z_{0} = (R^{2} + ω_{0}^{2}L^{2})/R = L/(CR)
:::

For a small R the frequency is nearly 1/(2π√(LC)). Resonance is possible only when R^{2} < L/C.

## 3.2.3 Two branches with resistance

When the capacitor branch has also a resistance R_{C}, the sum of the susceptances is zero: X_{L}/(R_{L}^{2} + X_{L}^{2}) = X_{C}/(R_{C}^{2} + X_{C}^{2}). This gives

:::panel
f_{0} = (1/(2π√(LC))) × √[(R_{L}^{2} − L/C)/(R_{C}^{2} − L/C)]
:::

If R_{L} = R_{C} = √(L/C), the circuit is in resonance at **all frequencies**.

:::note Example 4 (ideal parallel circuit)
R = 2 kΩ, L = 10 mH and C = 1 µF are in parallel. Find f_{0}, Q and the bandwidth.
ω_{0} = 1/√(10^{−2} × 10^{−6}) = 10^{4} rad/s, f_{0} = **1591.5 Hz**.
Q = 2000 × √(10^{−6}/10^{−2}) = **20**. BW = 1591.5/20 = **79.6 Hz**.
:::

:::note Example 5 (tank circuit)
A coil with 10 Ω and 50 mH is in parallel with 20 µF across 100 V. Find the resonant frequency, the dynamic resistance, the supply current and the capacitor current.
ω_{0}^{2} = 1/(0.05 × 20 × 10^{−6}) − (10/0.05)^{2} = 10^{6} − 4 × 10^{4} = 96 × 10^{4}. ω_{0} = 979.8 rad/s, f_{0} = **155.9 Hz**.
Z_{0} = 0.05/(20 × 10^{−6} × 10) = **250 Ω**. I = 100/250 = **0.4 A**.
I_{C} = 100 × 979.8 × 20 × 10^{−6} = **1.96 A**. This is about 5 times the supply current.
:::

:::note Example 6 (find C for resonance)
A branch of (8 + j6) Ω is in parallel with a branch of 5 Ω in series with C. For which X_{C} is the circuit in resonance? f = 50 Hz.
6/(8^{2} + 6^{2}) = 0.06 = X_{C}/(25 + X_{C}^{2}). So X_{C}^{2} − 16.67X_{C} + 25 = 0.
X_{C} = (16.67 ± 13.33)/2 = **15 Ω or 1.667 Ω**. C = 1/(314.16 × 15) = **212 µF** or C = **1910 µF**.
:::

| Point | Series resonance | Parallel resonance |
|---|---|---|
| Impedance at f_{0} | Minimum, R | Maximum, R or L/(CR) |
| Current at f_{0} | Maximum, V/R | Minimum |
| Magnification | Voltage (V_{L} = QV) | Current (I_{C} = QI) |
| Below f_{0} | Capacitive | Inductive |
| Above f_{0} | Inductive | Capacitive |
| Name | Acceptor circuit | Rejector circuit |
| Use | Tuning, filters | Oscillators, tuned amplifiers |

# 3.3 Behaviour of the Elements under Switching

When a switch is closed or opened, the currents and voltages change from one **steady state** to another. The time between them is the **transient period**. The transient is caused by L and C, because their stored energy cannot change in zero time.

- t = 0^{−}: the moment just **before** switching. t = 0^{+}: the moment just **after** switching. t = ∞: new steady state.

:::panel
Inductor: the current cannot change suddenly: i_{L}(0^{+}) = i_{L}(0^{−})
Capacitor: the voltage cannot change suddenly: v_{C}(0^{+}) = v_{C}(0^{−})
:::

**Reason.** v = L di/dt: a sudden change of the current would need an infinite voltage. i = C dv/dt: a sudden change of the voltage would need an infinite current.

:::fig Inductor and capacitor just after switching and in the new steady state
type: draw
size: 460 105
text 82.0 93 "L, no current" center bold size=7.2
circle 52.0 75.6 2 fill=white
circle 52.0 21.6 2 fill=white
pline 52.0 75.6 52.0 62.6 52.0 62.6 54.2 62.1 55.8 60.8 56.4 59.1 55.8 57.4 54.2 56.1 52.0 55.6 52.0 55.6 54.2 55.1 55.8 53.8 56.4 52.1 55.8 50.4 54.2 49.1 52.0 48.6 52.0 48.6 54.2 48.1 55.8 46.8 56.4 45.1 55.8 43.4 54.2 42.1 52.0 41.6 52.0 41.6 54.2 41.1 55.8 39.8 56.4 38.1 55.8 36.4 54.2 35.1 52.0 34.6 52.0 21.6 navy
text 52.0 7 "element" center size=6.2
circle 83.0 75.6 2 fill=white
circle 83.0 21.6 2 fill=white
line 83.0 75.6 83.0 57.6 navy
line 83.0 39.6 83.0 21.6 navy
text 83.0 7 "t = 0+" center size=6.2
circle 114.0 75.6 2 fill=white
circle 114.0 21.6 2 fill=white
line 114.0 75.6 114.0 21.6 navy
text 114.0 7 "t = ∞" center size=6.2
text 186.0 93 "L with I_{0}" center bold size=7.2
circle 156.0 75.6 2 fill=white
circle 156.0 21.6 2 fill=white
pline 156.0 75.6 156.0 62.6 156.0 62.6 158.2 62.1 159.8 60.8 160.4 59.1 159.8 57.4 158.2 56.1 156.0 55.6 156.0 55.6 158.2 55.1 159.8 53.8 160.4 52.1 159.8 50.4 158.2 49.1 156.0 48.6 156.0 48.6 158.2 48.1 159.8 46.8 160.4 45.1 159.8 43.4 158.2 42.1 156.0 41.6 156.0 41.6 158.2 41.1 159.8 39.8 160.4 38.1 159.8 36.4 158.2 35.1 156.0 34.6 156.0 21.6 navy
text 156.0 7 "element" center size=6.2
circle 187.0 75.6 2 fill=white
circle 187.0 21.6 2 fill=white
pline 187.0 75.6 187.0 57.6 navy
pline 187.0 39.6 187.0 21.6 navy
circle 187.0 48.6 9 fill=white
arrow 187.0 54.6 187.0 42 navy
text 200.0 46 "I_{0}" left size=7.2
text 187.0 7 "t = 0+" center size=6.2
circle 218.0 75.6 2 fill=white
circle 218.0 21.6 2 fill=white
line 218.0 75.6 218.0 21.6 navy
text 218.0 7 "t = ∞" center size=6.2
text 290.0 93 "C, no charge" center bold size=7.2
circle 260.0 75.6 2 fill=white
circle 260.0 21.6 2 fill=white
pline 260.0 75.6 260.0 50.6 navy
pline 260.0 46.6 260.0 21.6 navy
pline 252.0 50.6 268.0 50.6 thick
pline 252.0 46.6 268.0 46.6 thick
text 260.0 7 "element" center size=6.2
circle 291.0 75.6 2 fill=white
circle 291.0 21.6 2 fill=white
line 291.0 75.6 291.0 21.6 navy
text 291.0 7 "t = 0+" center size=6.2
circle 322.0 75.6 2 fill=white
circle 322.0 21.6 2 fill=white
line 322.0 75.6 322.0 57.6 navy
line 322.0 39.6 322.0 21.6 navy
text 322.0 7 "t = ∞" center size=6.2
text 394.0 93 "C with V_{0}" center bold size=7.2
circle 364.0 75.6 2 fill=white
circle 364.0 21.6 2 fill=white
pline 364.0 75.6 364.0 50.6 navy
pline 364.0 46.6 364.0 21.6 navy
pline 356.0 50.6 372.0 50.6 thick
pline 356.0 46.6 372.0 46.6 thick
text 364.0 7 "element" center size=6.2
circle 395.0 75.6 2 fill=white
circle 395.0 21.6 2 fill=white
pline 395.0 75.6 395.0 57.6 navy
pline 395.0 39.6 395.0 21.6 navy
circle 395.0 48.6 9 fill=white
text 395.0 50.4 "+" center bold size=8
text 395.0 41.4 "−" center bold size=8
text 408.0 46 "V_{0}" left size=7.2
text 395.0 7 "t = 0+" center size=6.2
circle 426.0 75.6 2 fill=white
circle 426.0 21.6 2 fill=white
line 426.0 75.6 426.0 57.6 navy
line 426.0 39.6 426.0 21.6 navy
text 426.0 7 "t = ∞" center size=6.2
:::

| Element | At t = 0^{+} | At t = ∞ (DC) |
|---|---|---|
| **R** | R | R |
| **L without current** | Open circuit | Short circuit |
| **L with current I_{0}** | Current source I_{0} | Short circuit |
| **C without charge** | Short circuit | Open circuit |
| **C with voltage V_{0}** | Voltage source V_{0} | Open circuit |

# 3.4 Evaluation of Initial Conditions

The **initial conditions** are the values of the currents, voltages and their derivatives at t = 0^{+}. They are needed to find the constants in the solution of the differential equations.

**Steps**

1. Draw the circuit for **t = 0^{−}** (old steady state: L = short circuit, C = open circuit). Find i_{L}(0^{−}) and v_{C}(0^{−}).
2. Draw the circuit for **t = 0^{+}** with the table above. Find the currents and voltages.
3. Write the **KVL or KCL equation** for t > 0. Put in the values at 0^{+} and find the first derivative.
4. **Differentiate** the equation and find the second derivative.

:::note Example 7 (RL circuit)
In a series circuit V = 100 V, R = 10 Ω and L = 1 H the switch is closed at t = 0. Find i, di/dt and d^{2}i/dt^{2} at 0^{+}.
The inductor had no current: **i(0^{+}) = 0**.
Ri + L di/dt = V: di/dt(0^{+}) = (100 − 0)/1 = **100 A/s**.
Differentiate: R di/dt + L d^{2}i/dt^{2} = 0: d^{2}i/dt^{2}(0^{+}) = −10 × 100/1 = **−1000 A/s^{2}**.
:::

:::note Example 8 (RC circuit)
V = 100 V, R = 1000 Ω, C = 1 µF without charge, switch closed at t = 0. Find i and its derivatives at 0^{+}.
The capacitor is a short circuit: **i(0^{+}) = 100/1000 = 0.1 A**.
Ri + (1/C)∫i dt = V. Differentiate: R di/dt + i/C = 0: di/dt(0^{+}) = −0.1/(1000 × 10^{−6}) = **−100 A/s**.
R d^{2}i/dt^{2} + (1/C) di/dt = 0: d^{2}i/dt^{2}(0^{+}) = 100/10^{−3} = **10^{5} A/s^{2}**.
:::

:::note Example 9 (RLC circuit)
V = 100 V, R = 10 Ω, L = 1 H and C = 10 µF in series, no stored energy. The switch is closed at t = 0.
L is an open circuit at 0^{+}: **i(0^{+}) = 0**, v_{C}(0^{+}) = 0.
Ri + L di/dt + v_{C} = V: di/dt(0^{+}) = **100 A/s**.
R di/dt + L d^{2}i/dt^{2} + i/C = 0: d^{2}i/dt^{2}(0^{+}) = −10 × 100 − 0 = **−1000 A/s^{2}**.
:::

:::note Example 10 (two loops)
In Figure 3.7 the switch K is closed at t = 0. L has no current and C no charge. Find i_{1}, i_{2} and their first derivatives at 0^{+}.
At 0^{+}: L is open, C is a short circuit. **i_{2} = 0** and **i_{1} = 60/(10 + 20) = 2 A**.
Loop with L: L di_{2}/dt + 10i_{2} = v, the voltage across the branch 20 Ω and C: v(0^{+}) = 20 × 2 + 0 = 40 V. **di_{2}/dt = (40 − 0)/2 = 20 A/s**.
Outer loop: 10(i_{1} + i_{2}) + 20i_{1} + v_{C} = 60. Differentiate: 30 di_{1}/dt + 10 di_{2}/dt + i_{1}/C = 0.
di_{1}/dt = −(200 + 2/0.01)/30 = **−13.33 A/s**.
:::

:::fig Circuit of Example 10
type: draw
size: 460 113.4
pline 70 91 70 58 navy
pline 70 40 70 7 navy
circle 70 49 9 fill=white
text 70 50.8 "+" center bold size=8
text 70 41.8 "−" center bold size=8
text 55 46.4 "60 V" right size=7.2
pline 70 91 91 91 navy
pline 109 91 130 91 navy
pline 91 91 108 99 thick
circle 91 91 1.6 fill=white
circle 109 91 1.6 fill=white
text 100 101.4 "K" center size=7.2
pline 130.0 91 167.0 91 169.2 94.6 173.5 87.4 177.8 94.6 182.2 87.4 186.5 94.6 190.8 87.4 193.0 91 230.0 91 navy
text 180 98.4 "10 Ω" center size=7.2
pline 230.0 91 230.0 83 233.6 80.8 226.4 76.5 233.6 72.2 226.4 67.8 233.6 63.5 226.4 59.2 230.0 57 230.0 49 navy
text 220 67.4 "20 Ω" right size=7.2
pline 230 49 230 30 navy
pline 230 26 230 7 navy
pline 222 30 238 30 thick
pline 222 26 238 26 thick
text 215 25.4 "0.01 F" right size=7.2
pline 230.0 91 267.0 91 269.2 94.6 273.5 87.4 277.8 94.6 282.2 87.4 286.5 94.6 290.8 87.4 293.0 91 330.0 91 navy
text 280 98.4 "10 Ω" center size=7.2
pline 330 91 330 49 navy
pline 330 49 330 42 330 42 332.2 41.5 333.8 40.2 334.4 38.5 333.8 36.8 332.2 35.5 330 35 330 35 332.2 34.5 333.8 33.2 334.4 31.5 333.8 29.8 332.2 28.5 330 28 330 28 332.2 27.5 333.8 26.2 334.4 24.5 333.8 22.8 332.2 21.5 330 21 330 21 332.2 20.5 333.8 19.2 334.4 17.5 333.8 15.8 332.2 14.5 330 14 330 7 navy
text 343 25.4 "2 H" left size=7.2
pline 70 7 130 7 230 7 330 7 navy
dot 230 91
dot 230 7
arrow 230 90.1 230 81.1 red
text 237 82.5 "i_{1}" left bold size=7.2
arrow 239 91 248 91 red
text 244 95.4 "i_{2}" center bold size=7.2
:::

# 3.5 Transients in RL Circuits with DC

## 3.5.1 Growth of the current

:::fig RL circuit with DC: position 1 growth, position 2 decay
type: draw
size: 460 104
pline 50 83 50 56 navy
pline 50 38 50 11 navy
circle 50 47 9 fill=white
text 50 48.8 "+" center bold size=8
text 50 39.8 "−" center bold size=8
text 36 44.4 "V" right size=7.2
pline 130.0 83 152.0 83 154.2 86.6 158.5 79.4 162.8 86.6 167.2 79.4 171.5 86.6 175.8 79.4 178.0 83 200.0 83 navy
text 165 90.4 "R" center size=7.2
pline 50 11 130 11 200 11 navy
pline 200 83 200 61 200 61 202.2 60.5 203.8 59.2 204.4 57.5 203.8 55.8 202.2 54.5 200 54 200 54 202.2 53.5 203.8 52.2 204.4 50.5 203.8 48.8 202.2 47.5 200 47 200 47 202.2 46.5 203.8 45.2 204.4 43.5 203.8 41.8 202.2 40.5 200 40 200 40 202.2 39.5 203.8 38.2 204.4 36.5 203.8 34.8 202.2 33.5 200 33 200 11 navy
text 213 44.4 "L" left size=7.2
line 50 83 84 83 navy
circle 84 83 2 fill=white
text 84 88.4 "1" center size=7.2
circle 92 61 2 fill=white
text 84 58.4 "2" center size=7.2
line 92 61 92 11 navy
dot 92 11
line 130 83 112 83 navy
circle 112 83 2 fill=white
pline 112 83 88 84 navy thick
text 103 89.4 "K" center size=7.2
arrow 270 17 418 17 navy
arrow 270 17 270 97 navy
pline 270.0 77 273.3 69.9 276.6 63.7 279.9 58.2 283.2 53.4 286.5 49.1 289.8 45.3 293.1 42 296.4 39.1 299.7 36.5 303.0 34.2 306.3 32.2 309.6 30.4 312.9 28.8 316.2 27.4 319.5 26.2 322.8 25.1 326.1 24.2 329.4 23.3 332.7 22.6 336.0 21.9 339.3 21.3 342.6 20.8 345.9 20.4 349.2 20 352.5 19.6 355.8 19.3 359.2 19.1 362.5 18.8 365.8 18.6 369.1 18.4 372.4 18.2 375.7 18.1 379.0 18 382.3 17.9 385.6 17.8 388.9 17.7 392.2 17.6 395.5 17.5 398.8 17.5 402.1 17.4 red thick
pline 270.0 17 273.3 24.1 276.6 30.3 279.9 35.8 283.2 40.6 286.5 44.9 289.8 48.7 293.1 52 296.4 54.9 299.7 57.5 303.0 59.8 306.3 61.8 309.6 63.6 312.9 65.2 316.2 66.6 319.5 67.8 322.8 68.9 326.1 69.8 329.4 70.7 332.7 71.4 336.0 72.1 339.3 72.7 342.6 73.2 345.9 73.6 349.2 74 352.5 74.4 355.8 74.7 359.2 74.9 362.5 75.2 365.8 75.4 369.1 75.6 372.4 75.8 375.7 75.9 379.0 76 382.3 76.1 385.6 76.2 388.9 76.3 392.2 76.4 395.5 76.5 398.8 76.5 402.1 76.6 blue
pline 270.0 77 402.1 77 hidden
text 266 74.4 "V" right size=7
text 354.5 27 "v_{L}" center size=7
text 354.5 60.4 "v_{R}" center size=7
text 416 7 "Time t" right size=7.4
text 275 92 "Voltage" left size=7.4
:::

The switch is moved to position 1 at t = 0, i(0^{−}) = 0. KVL: L di/dt + Ri = V, or di/dt + (R/L)i = V/L.

Separate the variables: di/(V/R − i) = (R/L)dt. Integrate: −ln(V/R − i) = Rt/L + k. With i = 0 at t = 0: k = −ln(V/R). So

:::panel
i(t) = (V/R)(1 − e^{−Rt/L}), τ = L/R = time constant
v_{R} = V(1 − e^{−t/τ}), v_{L} = Ve^{−t/τ}
:::

- V/R is the **steady-state** part, −(V/R)e^{−t/τ} the **transient** part.
- **Time constant:** the time in which the current reaches **63.2 %** of its final value. It is also the time to reach the final value if the current continued to grow at its initial rate V/L.
- After **5τ** the current has 99.3 % of the final value; the transient is over.

## 3.5.2 Decay of the current

The source is removed and the circuit is closed over R (position 2) when the current is I_{0}: L di/dt + Ri = 0. The solution is

:::panel
i(t) = I_{0}e^{−Rt/L}, v_{L} = −RI_{0}e^{−Rt/L}
:::

After one time constant the current is **36.8 %** of I_{0}. The stored energy ½LI_{0}^{2} is changed into heat in R.

:::fig Growth and decay of the current in an RL circuit
type: draw
size: 460 126.6
arrow 70.0 35.6 228.0 35.6 navy
arrow 70.0 35.6 70.0 119.6 navy
pline 70.0 35.6 73.5 43 77.1 49.6 80.6 55.4 84.2 60.5 87.7 65 91.2 69 94.8 72.5 98.3 75.6 101.8 78.4 105.4 80.8 108.9 82.9 112.5 84.8 116.0 86.5 119.5 87.9 123.1 89.2 126.6 90.4 130.1 91.4 133.7 92.3 137.2 93 140.8 93.7 144.3 94.3 147.8 94.9 151.4 95.4 154.9 95.8 158.4 96.2 162.0 96.5 165.5 96.8 169.1 97 172.6 97.2 176.1 97.4 179.7 97.6 183.2 97.8 186.7 97.9 190.3 98 193.8 98.1 197.4 98.2 200.9 98.3 204.4 98.4 208.0 98.4 211.5 98.5 red thick
pline 70.0 98.9 211.5 98.9 hidden
pline 98.3 35.6 98.3 75.6 hidden
pline 70.0 75.6 98.3 75.6 hidden
pline 70.0 35.6 98.3 98.9 thin
text 66.0 96.3 "V/R" right size=7
text 66.0 73 "63.2 %" right size=7
text 98.3 24 "τ" center size=7
text 226.0 25.6 "Time t" right size=7.4
text 75.0 114.6 "Current i" left size=7.4
arrow 290.0 35.6 448.0 35.6 navy
arrow 290.0 35.6 290.0 119.6 navy
pline 290.0 98.9 293.5 91.5 297.1 84.9 300.6 79.1 304.2 74 307.7 69.5 311.2 65.5 314.8 62 318.3 58.9 321.8 56.2 325.4 53.7 328.9 51.6 332.5 49.7 336.0 48.1 339.5 46.6 343.1 45.3 346.6 44.2 350.1 43.2 353.7 42.3 357.2 41.5 360.8 40.8 364.3 40.2 367.8 39.6 371.4 39.2 374.9 38.8 378.4 38.4 382.0 38.1 385.5 37.8 389.1 37.5 392.6 37.3 396.1 37.1 399.7 36.9 403.2 36.8 406.7 36.6 410.3 36.5 413.8 36.4 417.4 36.3 420.9 36.2 424.4 36.1 428.0 36.1 431.5 36 red thick
pline 318.3 35.6 318.3 58.9 hidden
pline 290.0 58.9 318.3 58.9 hidden
pline 290.0 98.9 318.3 35.6 thin
text 286.0 96.3 "I_{0}" right size=7
text 286.0 56.3 "36.8 %" right size=7
text 318.3 24 "τ" center size=7
text 446.0 25.6 "Time t" right size=7.4
text 295.0 114.6 "Current i" left size=7.4
text 145.0 7 "growth" center bold size=7
text 365.0 7 "decay" center bold size=7
:::

| Time | Growth i/(V/R) | Decay i/I_{0} |
|---|---|---|
| τ | 0.632 | 0.368 |
| 2τ | 0.865 | 0.135 |
| 3τ | 0.950 | 0.050 |
| 4τ | 0.982 | 0.018 |
| 5τ | 0.993 | 0.007 |

:::note Example 11 (coil on DC supply)
A coil with 20 Ω and 4 H is connected to 200 V DC. Find the time constant, the final current, the initial rate of rise, the current after 0.2 s, the time to reach 5 A and the final stored energy.
τ = 4/20 = **0.2 s**. I = 200/20 = **10 A**. di/dt(0) = 200/4 = **50 A/s**.
i(0.2) = 10(1 − e^{−1}) = **6.32 A**.
5 = 10(1 − e^{−5t}): e^{−5t} = 0.5, t = (ln 2)/5 = **0.139 s**. W = ½ × 4 × 10^{2} = **200 J**.
:::

# 3.6 Transients in RC Circuits with DC

## 3.6.1 Charging

:::fig RC circuit with DC: position 1 charging, position 2 discharging
type: draw
size: 460 105.6
pline 50 84.6 50 57.6 navy
pline 50 39.6 50 12.6 navy
circle 50 48.6 9 fill=white
text 50 50.4 "+" center bold size=8
text 50 41.4 "−" center bold size=8
text 36 46 "V" right size=7.2
pline 130.0 84.6 152.0 84.6 154.2 88.2 158.5 81 162.8 88.2 167.2 81 171.5 88.2 175.8 81 178.0 84.6 200.0 84.6 navy
text 165 92 "R" center size=7.2
pline 50 12.6 130 12.6 200 12.6 navy
pline 200 84.6 200 50.6 navy
pline 200 46.6 200 12.6 navy
pline 192 50.6 208 50.6 thick
pline 192 46.6 208 46.6 thick
text 214 46 "C" left size=7.2
line 50 84.6 84 84.6 navy
circle 84 84.6 2 fill=white
text 84 90 "1" center size=7.2
circle 92 62.6 2 fill=white
text 84 60 "2" center size=7.2
line 92 62.6 92 12.6 navy
dot 92 12.6
line 130 84.6 112 84.6 navy
circle 112 84.6 2 fill=white
pline 112 84.6 88 85.6 navy thick
text 103 91 "K" center size=7.2
arrow 270 18.6 418 18.6 navy
arrow 270 18.6 270 98.6 navy
pline 270.0 78.6 273.3 71.5 276.6 65.3 279.9 59.8 283.2 55 286.5 50.7 289.8 46.9 293.1 43.6 296.4 40.7 299.7 38.1 303.0 35.8 306.3 33.8 309.6 32 312.9 30.4 316.2 29 319.5 27.8 322.8 26.7 326.1 25.8 329.4 24.9 332.7 24.2 336.0 23.5 339.3 22.9 342.6 22.4 345.9 22 349.2 21.6 352.5 21.2 355.8 20.9 359.2 20.7 362.5 20.4 365.8 20.2 369.1 20 372.4 19.8 375.7 19.7 379.0 19.6 382.3 19.5 385.6 19.4 388.9 19.3 392.2 19.2 395.5 19.1 398.8 19.1 402.1 19 red thick
pline 296.4 18.6 296.4 40.7 hidden
pline 270.0 40.7 296.4 40.7 hidden
text 266 76 "V/R" right size=7
text 266 38.1 "36.8 %" right size=7
text 296.4 7 "τ" center size=7
text 416 8.6 "Time t" right size=7.4
text 275 93.6 "Current i (charging)" left size=7.4
:::

The switch is moved to position 1 at t = 0, v_{C}(0^{−}) = 0. KVL: RC dv_{C}/dt + v_{C} = V. Separate the variables: dv_{C}/(V − v_{C}) = dt/RC. With v_{C}(0) = 0:

:::panel
v_{C}(t) = V(1 − e^{−t/RC}), i(t) = (V/R)e^{−t/RC}, τ = RC
:::

At t = 0^{+} the current is V/R (capacitor = short circuit). At t = ∞ it is zero (open circuit).

## 3.6.2 Discharging

The capacitor with the voltage V_{0} is connected to R (position 2):

:::panel
v_{C}(t) = V_{0}e^{−t/RC}, i(t) = −(V_{0}/R)e^{−t/RC}
:::

The minus sign shows that the current flows in the opposite direction.

:::fig Voltage of the capacitor during charging and discharging
type: draw
size: 460 126.6
arrow 70.0 35.6 228.0 35.6 navy
arrow 70.0 35.6 70.0 119.6 navy
pline 70.0 35.6 73.5 43 77.1 49.6 80.6 55.4 84.2 60.5 87.7 65 91.2 69 94.8 72.5 98.3 75.6 101.8 78.4 105.4 80.8 108.9 82.9 112.5 84.8 116.0 86.5 119.5 87.9 123.1 89.2 126.6 90.4 130.1 91.4 133.7 92.3 137.2 93 140.8 93.7 144.3 94.3 147.8 94.9 151.4 95.4 154.9 95.8 158.4 96.2 162.0 96.5 165.5 96.8 169.1 97 172.6 97.2 176.1 97.4 179.7 97.6 183.2 97.8 186.7 97.9 190.3 98 193.8 98.1 197.4 98.2 200.9 98.3 204.4 98.4 208.0 98.4 211.5 98.5 red thick
pline 70.0 98.9 211.5 98.9 hidden
pline 98.3 35.6 98.3 75.6 hidden
pline 70.0 75.6 98.3 75.6 hidden
pline 70.0 35.6 98.3 98.9 thin
text 66.0 96.3 "V" right size=7
text 66.0 73 "63.2 %" right size=7
text 98.3 24 "τ" center size=7
text 226.0 25.6 "Time t" right size=7.4
text 75.0 114.6 "Voltage v_{C}" left size=7.4
arrow 290.0 35.6 448.0 35.6 navy
arrow 290.0 35.6 290.0 119.6 navy
pline 290.0 98.9 293.5 91.5 297.1 84.9 300.6 79.1 304.2 74 307.7 69.5 311.2 65.5 314.8 62 318.3 58.9 321.8 56.2 325.4 53.7 328.9 51.6 332.5 49.7 336.0 48.1 339.5 46.6 343.1 45.3 346.6 44.2 350.1 43.2 353.7 42.3 357.2 41.5 360.8 40.8 364.3 40.2 367.8 39.6 371.4 39.2 374.9 38.8 378.4 38.4 382.0 38.1 385.5 37.8 389.1 37.5 392.6 37.3 396.1 37.1 399.7 36.9 403.2 36.8 406.7 36.6 410.3 36.5 413.8 36.4 417.4 36.3 420.9 36.2 424.4 36.1 428.0 36.1 431.5 36 red thick
pline 318.3 35.6 318.3 58.9 hidden
pline 290.0 58.9 318.3 58.9 hidden
pline 290.0 98.9 318.3 35.6 thin
text 286.0 96.3 "V_{0}" right size=7
text 286.0 56.3 "36.8 %" right size=7
text 318.3 24 "τ" center size=7
text 446.0 25.6 "Time t" right size=7.4
text 295.0 114.6 "Voltage v_{C}" left size=7.4
text 145.0 7 "charging" center bold size=7
text 365.0 7 "discharging" center bold size=7
:::

:::note Example 12 (charging)
C = 20 µF is charged from 100 V through 10 kΩ. Find τ, the initial current, v_{C} after 0.2 s and the time to reach 80 V.
τ = 10^{4} × 20 × 10^{−6} = **0.2 s**. i(0^{+}) = 100/10^{4} = **10 mA**.
v_{C}(0.2) = 100(1 − e^{−1}) = **63.2 V**. 80 = 100(1 − e^{−5t}): e^{−5t} = 0.2, t = (ln 5)/5 = **0.322 s**.
:::

# 3.7 General Solution for One Storage Element

Every circuit with DC sources, resistances and **one** L or **one** C has the solution

:::panel
x(t) = x(∞) + [x(0^{+}) − x(∞)]e^{−t/τ}
τ = L/R_{th} or τ = R_{th}C
:::

x is any current or voltage. R_{th} is the resistance seen from the terminals of L or C with the sources switched off.

:::note Example 13 (switch across a resistor)
In Figure 3.12 the switch was closed for a long time. It is opened at t = 0. Find i(t).
Before: 8 Ω is short-circuited: i(0^{−}) = 24/4 = 6 A = i(0^{+}).
After: i(∞) = 24/(4 + 8) = 2 A. τ = L/R = 2/12 = 1/6 s.
**i(t) = 2 + 4e^{−6t} A**. After 0.1 s: i = 2 + 4 × 0.549 = 4.20 A.
:::

:::fig Circuit of Example 13
type: draw
size: 460 107.4
pline 90 65 90 45 navy
pline 90 27 90 7 navy
circle 90 36 9 fill=white
text 90 37.8 "+" center bold size=8
text 90 28.8 "−" center bold size=8
text 75 33.4 "24 V" right size=7.2
pline 90.0 65 127.0 65 129.2 68.6 133.5 61.4 137.8 68.6 142.2 61.4 146.5 68.6 150.8 61.4 153.0 65 190.0 65 navy
text 140 72.4 "4 Ω" center size=7.2
pline 190.0 65 232.0 65 234.2 68.6 238.5 61.4 242.8 68.6 247.2 61.4 251.5 68.6 255.8 61.4 258.0 65 300.0 65 navy
text 245 52.4 "8 Ω" center size=7.2
pline 300 65 300 50 300 50 302.2 49.5 303.8 48.2 304.4 46.5 303.8 44.8 302.2 43.5 300 43 300 43 302.2 42.5 303.8 41.2 304.4 39.5 303.8 37.8 302.2 36.5 300 36 300 36 302.2 35.5 303.8 34.2 304.4 32.5 303.8 30.8 302.2 29.5 300 29 300 29 302.2 28.5 303.8 27.2 304.4 25.5 303.8 23.8 302.2 22.5 300 22 300 7 navy
text 313 33.4 "2 H" left size=7.2
pline 90 7 190 7 300 7 navy
dot 190 65
dot 300 65
arrow 98 65 107 65 red
text 103 69.4 "i" center bold size=7.2
pline 190 65 190 89 232 89 navy
circle 234 89 2 fill=white
pline 236 90 258 90 navy thick
circle 258 89 2 fill=white
pline 260 89 300 89 300 65 navy
text 246 95.4 "K (opens at t = 0)" center size=7.2
:::

:::note Example 14 (Thevenin and RC)
In Figure 3.13 the switch is closed at t = 0 and the capacitor has no charge. Find v_{C}(t) and i_{C}(t).
Seen from the capacitor: V_{th} = 60 × 6/(3 + 6) = 40 V, R_{th} = 3 ∥ 6 = 2 kΩ. τ = 2000 × 50 × 10^{−6} = 0.1 s.
**v_{C} = 40(1 − e^{−10t}) V**. **i_{C} = C dv_{C}/dt = 20e^{−10t} mA**.
:::

:::fig Circuit of Example 14
type: draw
size: 460 91.4
pline 80 69 80 47 navy
pline 80 29 80 7 navy
circle 80 38 9 fill=white
text 80 39.8 "+" center bold size=8
text 80 30.8 "−" center bold size=8
text 65 35.4 "60 V" right size=7.2
pline 80 69 101 69 navy
pline 119 69 140 69 navy
pline 101 69 118 77 thick
circle 101 69 1.6 fill=white
circle 119 69 1.6 fill=white
text 110 79.4 "K" center size=7.2
pline 140.0 69 177.0 69 179.2 72.6 183.5 65.4 187.8 72.6 192.2 65.4 196.5 72.6 200.8 65.4 203.0 69 240.0 69 navy
text 190 76.4 "3 kΩ" center size=7.2
pline 240.0 69 240.0 51 243.6 48.8 236.4 44.5 243.6 40.2 236.4 35.8 243.6 31.5 236.4 27.2 240.0 25 240.0 7 navy
text 230 35.4 "6 kΩ" right size=7.2
pline 240 69 330 69 navy
pline 330 69 330 40 navy
pline 330 36 330 7 navy
pline 322 40 338 40 thick
pline 322 36 338 36 thick
text 344 35.4 "50 µF" left size=7.2
pline 80 7 140 7 240 7 330 7 navy
dot 240 69
dot 240 7
:::

:::note Example 15 (decay of a coil current)
A coil with 2 H and 5 Ω carries 10 A. At t = 0 it is disconnected from the supply and closed over a resistor of 15 Ω. Find i(t) and the voltage across the resistor at 0^{+}.
τ = 2/(5 + 15) = 0.1 s. **i(t) = 10e^{−10t} A**. v(0^{+}) = 10 × 15 = **150 V**.
A greater resistor gives a faster decay, but a higher voltage.
:::

# 3.8 Practice (with answers)

:::panel
1. Find f_{0} for L = 1 mH and C = 1 µF. (**5033 Hz**)
2. A series circuit has f_{0} = 1 MHz and Q = 50. Find the bandwidth. (**20 kHz**)
3. Half-power frequencies are 90 Hz and 160 Hz. Find f_{0}. (**120 Hz**)
4. A series circuit has Q = 25 and V = 4 V. Find V_{C} at resonance. (**100 V**)
5. Find the dynamic resistance of a coil 5 Ω, 2 mH with 0.1 µF in parallel. (**4 kΩ**)
6. Find the time constant of 100 kΩ and 10 µF. (**1 s**)
7. A coil of 10 Ω, 0.5 H is connected to 20 V. Find the current after 0.05 s. (**1.264 A**)
8. What is an uncharged capacitor at t = 0^{+}? (**short circuit**)
9. A 50 V capacitor discharges with τ = 2 s. Find v after 2 s. (**18.4 V**)
10. V = 12 V, R = 3 Ω, L = 0.5 H in series. Find di/dt at 0^{+}. (**24 A/s**)
:::

# 3.9 Quick Revision

:::panel
**Resonance:** voltage and current in phase; f_{0} = 1/(2π√(LC)).
**Series:** Z minimum, Q = ω_{0}L/R, BW = R/(2πL), f_{0} = √(f_{1}f_{2}), Q = f_{0}/BW.
**Parallel:** Z maximum, Q = R√(C/L), BW = 1/(2πRC). Tank circuit: Z_{0} = L/(CR).
**Inductor:** i_{L} cannot jump; open at 0^{+}, short at ∞. **Capacitor:** v_{C} cannot jump; short at 0^{+}, open at ∞.
**RL:** i = (V/R)(1 − e^{−t/τ}), τ = L/R. **RC:** v_{C} = V(1 − e^{−t/τ}), τ = RC.
**General:** x(t) = x(∞) + [x(0^{+}) − x(∞)]e^{−t/τ}.
:::

# 3.10 Important Exam Questions

:::panel
1. What is resonance? Derive the resonant frequency of a series RLC circuit.
2. Define Q-factor, bandwidth and selectivity. Derive Q = f_{0}/BW.
3. Show that the resonant frequency is the geometric mean of the half-power frequencies.
4. Derive the resonant frequency and the dynamic resistance of a coil in parallel with a capacitor.
5. Derive the resonant frequency of a parallel circuit with resistances in both branches.
6. Compare series and parallel resonance.
7. Find f_{0}, Q, the bandwidth, f_{1} and f_{2} of a given circuit.
8. Explain the behaviour of R, L and C at t = 0^{+} and t = ∞.
9. Find i, di/dt and d^{2}i/dt^{2} at t = 0^{+} for a given RL, RC or RLC circuit.
10. Derive the current in an RL circuit with DC excitation. Explain the time constant.
11. Derive the voltage and current of a capacitor during charging and discharging.
12. Find i(t) or v(t) after a switch is opened or closed.
:::
