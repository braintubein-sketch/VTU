---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 4
title: Laplace Transformation
syllabus: Laplace transformation (LT), LT of impulse, step, ramp and sinusoidal signals and shifted functions. Waveform synthesis. Initial and final value theorems. Solution of circuits with the Laplace transform.
---

# 4.1 The Laplace Transform

The **Laplace transform** changes a function of time f(t) into a function F(s) of the complex variable **s = σ + jω**.

:::panel
F(s) = L{f(t)} = ∫_{0}^{∞} f(t) e^{−st} dt
f(t) = L^{−1}{F(s)}
:::

**Why is it used in circuit analysis?**

- Differential equations in t become **algebraic equations** in s.
- The **initial conditions** are included from the beginning.
- The transient part and the steady-state part are found **together**.
- Pulses, steps, impulses and periodic waveforms are handled in the same way.

**Condition:** the integral must have a finite value. This is true when f(t) does not grow faster than an exponential function.

**Method**

:::fig Solution of a circuit with the Laplace transform
type: draw
size: 460 47
poly 10 7 102 7 102 41 10 41 thin fill=blue
text 56 26.4 "Circuit" center bold size=7
text 56 16.4 "in time t" center size=6.6
poly 126 7 218 7 218 41 126 41 thin fill=cream
text 172 26.4 "Transformed circuit" center bold size=7
text 172 16.4 "in s" center size=6.6
poly 242 7 334 7 334 41 242 41 thin fill=cream
text 288 26.4 "Algebra" center bold size=7
text 288 16.4 "I(s), V(s)" center size=6.6
poly 358 7 450 7 450 41 358 41 thin fill=blue
text 404 26.4 "Inverse transform" center bold size=7
text 404 16.4 "i(t), v(t)" center size=6.6
arrow 103 24 125 24 navy
arrow 219 24 241 24 navy
arrow 335 24 357 24 navy
:::

# 4.2 Transforms of Standard Functions

## 4.2.1 Step, ramp and impulse

:::fig Unit step, unit ramp and unit impulse
type: draw
size: 460 88
arrow 40 17 144 17 navy
arrow 40 17 40 81 navy
pline 40.0 54.3 130.0 54.3 red thick
text 36 51.7 "1" right size=7
text 142 7 "t" right size=7.4
text 45 76 "u(t)" left size=7.4
arrow 190 17 294 17 navy
arrow 190 17 190 81 navy
pline 190.0 17 268.0 65.5 red thick
text 243 32.5 "slope 1" left size=7
text 292 7 "t" right size=7.4
text 195 76 "r(t)" left size=7.4
arrow 340 17 444 17 navy
arrow 340 17 340 81 navy
text 353 40.5 "area 1" left size=7
text 442 7 "t" right size=7.4
text 345 76 "δ(t)" left size=7.4
arrow 342 17 342 69 red thick
:::

**Unit step** u(t): 0 for t < 0 and 1 for t > 0. A step of V volts is a DC source that is switched on at t = 0.

L{u(t)} = ∫_{0}^{∞} e^{−st} dt = [−e^{−st}/s]_{0}^{∞} = **1/s**

**Unit ramp** r(t) = t u(t): it grows with the slope 1. By parts:

L{t} = [−t e^{−st}/s]_{0}^{∞} + (1/s)∫_{0}^{∞} e^{−st} dt = 0 + (1/s)(1/s) = **1/s^{2}**

**Unit impulse** δ(t): zero everywhere except at t = 0, area = 1. Take a pulse of height 1/a and width a:

L = (1 − e^{−as})/(as). For a → 0 this becomes **1**.

The impulse is the derivative of the step, and the step is the derivative of the ramp.

## 4.2.2 Exponential and sinusoidal functions

L{e^{−at}} = ∫_{0}^{∞} e^{−(s + a)t} dt = **1/(s + a)**

sin ωt = (e^{jωt} − e^{−jωt})/2j. So L{sin ωt} = (1/2j)[1/(s − jω) − 1/(s + jω)] = **ω/(s^{2} + ω^{2})**

cos ωt = (e^{jωt} + e^{−jωt})/2. So L{cos ωt} = **s/(s^{2} + ω^{2})**

| f(t), t ≥ 0 | F(s) | f(t), t ≥ 0 | F(s) |
|---|---|---|---|
| δ(t) | 1 | e^{−at} | 1/(s + a) |
| u(t) | 1/s | t e^{−at} | 1/(s + a)^{2} |
| t | 1/s^{2} | t^{n} e^{−at} | n!/(s + a)^{n+1} |
| t^{n} | n!/s^{n+1} | e^{−at} sin ωt | ω/((s + a)^{2} + ω^{2}) |
| sin ωt | ω/(s^{2} + ω^{2}) | e^{−at} cos ωt | (s + a)/((s + a)^{2} + ω^{2}) |
| cos ωt | s/(s^{2} + ω^{2}) | sinh at | a/(s^{2} − a^{2}) |
| 1 − e^{−at} | a/(s(s + a)) | cosh at | s/(s^{2} − a^{2}) |

# 4.3 Properties

| Property | Time function | Transform |
|---|---|---|
| Linearity | a f_{1}(t) + b f_{2}(t) | aF_{1}(s) + bF_{2}(s) |
| Time shift | f(t − a) u(t − a) | e^{−as} F(s) |
| Frequency shift | e^{−at} f(t) | F(s + a) |
| Differentiation | df/dt | sF(s) − f(0^{−}) |
| Second derivative | d^{2}f/dt^{2} | s^{2}F(s) − s f(0^{−}) − f′(0^{−}) |
| Integration | ∫_{0}^{t} f dt | F(s)/s |
| Multiplication by t | t f(t) | −dF(s)/ds |
| Time scaling | f(at) | (1/a)F(s/a) |
| Periodic function | f(t) = f(t + T) | F_{1}(s)/(1 − e^{−Ts}) |
| Convolution | ∫_{0}^{t} f_{1}(τ) f_{2}(t − τ) dτ | F_{1}(s) F_{2}(s) |

**Proof: time shift.** L{f(t − a)u(t − a)} = ∫_{a}^{∞} f(t − a)e^{−st} dt. With x = t − a: = e^{−as}∫_{0}^{∞} f(x)e^{−sx} dx = **e^{−as}F(s)**.

**Proof: differentiation.** By parts: ∫_{0}^{∞} f′(t)e^{−st} dt = [f(t)e^{−st}]_{0}^{∞} + s∫_{0}^{∞} f(t)e^{−st} dt = **sF(s) − f(0^{−})**.

:::note Example 1 (standard functions)
Find the transform of (a) 5 + 3t^{2} + 2e^{−4t} + sin 3t, (b) e^{−2t} cos 5t, (c) t sin 2t.
(a) F(s) = **5/s + 6/s^{3} + 2/(s + 4) + 3/(s^{2} + 9)**.
(b) Replace s by s + 2 in s/(s^{2} + 25): **(s + 2)/((s + 2)^{2} + 25)**.
(c) −d/ds [2/(s^{2} + 4)] = **4s/(s^{2} + 4)^{2}**.
:::

# 4.4 Waveform Synthesis

A waveform made of straight lines or parts of sine waves can be written as a **sum of shifted steps, ramps and other functions**. Then the time-shift property gives the transform.

**Rules**

1. Go from left to right along the time axis.
2. A **sudden change by K** at t = a: add K u(t − a).
3. A **change of the slope by m** at t = a: add m r(t − a) = m(t − a)u(t − a).
4. After the last point the sum must give the value of the waveform for all later times (0 for a pulse).

:::panel
L{K u(t − a)} = (K/s)e^{−as}, L{m r(t − a)} = (m/s^{2})e^{−as}
:::

:::fig Waveforms of Examples 2 to 5
type: draw
size: 460 112.6
arrow 26 35.6 116 35.6 navy
arrow 26 35.6 26 105.6 navy
pline 26.0 35.6 46.5 35.6 46.5 83.3 87.5 83.3 87.5 35.6 99.8 35.6 red thick
pline 26.0 83.3 46.5 83.3 hidden
text 46.5 24 "1" center size=7
text 87.5 24 "3" center size=7
text 22 80.7 "10" right size=7
text 114 25.6 "t (s)" right size=7.4
text 31 100.6 "v" left size=7.4
text 67 7 "(a)" center bold size=7
arrow 140 35.6 230 35.6 navy
arrow 140 35.6 140 105.6 navy
pline 140.0 35.6 167.3 83.3 194.7 35.6 211.1 35.6 red thick
pline 140.0 83.3 167.3 83.3 hidden
text 167.3 24 "1" center size=7
text 194.7 24 "2" center size=7
text 136 80.7 "10" right size=7
text 228 25.6 "t (s)" right size=7.4
text 145 100.6 "v" left size=7.4
text 181 7 "(b)" center bold size=7
arrow 254 35.6 344 35.6 navy
arrow 254 35.6 254 105.6 navy
pline 254.0 35.6 274.5 83.3 315.5 83.3 315.5 35.6 327.8 35.6 red thick
pline 254.0 83.3 274.5 83.3 hidden
text 274.5 24 "1" center size=7
text 315.5 24 "3" center size=7
text 250 80.7 "5" right size=7
text 342 25.6 "t (s)" right size=7.4
text 259 100.6 "v" left size=7.4
text 295 7 "(c)" center bold size=7
arrow 368 35.6 458 35.6 navy
arrow 368 35.6 368 105.6 navy
pline 368.0 35.6 369.9 41.8 371.8 47.9 373.7 53.9 375.6 59.4 377.5 64.6 379.4 69.3 381.3 73.4 383.2 76.9 385.1 79.7 387.0 81.7 388.9 82.9 390.8 83.3 392.7 82.9 394.6 81.7 396.5 79.7 398.4 76.9 400.3 73.4 402.2 69.3 404.1 64.6 406.0 59.4 407.9 53.9 409.8 47.9 411.7 41.8 413.6 35.6 436.3 35.6 red thick
pline 368.0 83.3 390.8 83.3 hidden
text 413.6 24 "1" center size=7
text 364 80.7 "1" right size=7
text 456 25.6 "t (s)" right size=7.4
text 373 100.6 "v" left size=7.4
text 409 7 "(d)" center bold size=7
:::

:::note Example 2 (rectangular pulse)
Figure 4.3 (a): 10 V between t = 1 s and t = 3 s.
v(t) = 10u(t − 1) − 10u(t − 3). **V(s) = (10/s)(e^{−s} − e^{−3s})**.
:::

:::note Example 3 (triangular pulse)
Figure 4.3 (b): from 0 to 10 V at t = 1 s and back to 0 at t = 2 s.
Slopes: +10, then −10 (change −20), then 0 (change +10).
v(t) = 10r(t) − 20r(t − 1) + 10r(t − 2). V(s) = (10/s^{2})(1 − 2e^{−s} + e^{−2s}) = **10(1 − e^{−s})^{2}/s^{2}**.
:::

:::note Example 4 (ramp and flat part)
Figure 4.3 (c): from 0 to 5 V at t = 1 s, constant until t = 3 s, then suddenly 0.
v(t) = 5r(t) − 5r(t − 1) − 5u(t − 3). **V(s) = (5/s^{2})(1 − e^{−s}) − (5/s)e^{−3s}**.
:::

:::note Example 5 (half sine pulse)
Figure 4.3 (d): v = sin πt for 0 < t < 1 s, then 0.
A sine wave that is shifted by half a period and added cancels the rest: v(t) = sin πt u(t) + sin π(t − 1) u(t − 1).
**V(s) = π(1 + e^{−s})/(s^{2} + π^{2})**.
:::

## 4.4.1 Periodic waveforms

Let F_{1}(s) be the transform of the **first period** only. The periodic function is f_{1}(t) + f_{1}(t − T) + f_{1}(t − 2T) + ... So

F(s) = F_{1}(s)(1 + e^{−Ts} + e^{−2Ts} + ...) = **F_{1}(s)/(1 − e^{−Ts})** (sum of a geometric series)

:::fig Periodic waveforms
type: draw
size: 460 106.6
arrow 40 35.6 218 35.6 navy
arrow 40 35.6 40 99.6 navy
pline 40.0 77.1 65.8 77.1 65.8 35.6 91.5 35.6 91.5 77.1 117.3 77.1 117.3 35.6 143.0 35.6 143.0 77.1 168.8 77.1 168.8 35.6 194.5 35.6 red thick
text 65.8 24 "T/2" center size=7
text 91.5 24 "T" center size=7
text 143 24 "2T" center size=7
text 36 74.5 "V" right size=7
text 216 25.6 "t" right size=7.4
text 45 94.6 "f(t)" left size=7.4
text 125 7 "(a) square wave" center bold size=7
arrow 270 35.6 448 35.6 navy
arrow 270 35.6 270 99.6 navy
pline 270.0 35.6 321.5 77.1 321.5 35.6 321.5 35.6 373.0 77.1 373.0 35.6 373.0 35.6 424.5 77.1 424.5 35.6 red thick
text 321.5 24 "T" center size=7
text 373 24 "2T" center size=7
text 424.5 24 "3T" center size=7
text 266 74.5 "V" right size=7
text 446 25.6 "t" right size=7.4
text 275 94.6 "f(t)" left size=7.4
text 355 7 "(b) sawtooth wave" center bold size=7
:::

:::note Example 6 (square wave)
Figure 4.4 (a): V for 0 < t < T/2 and 0 for T/2 < t < T.
F_{1}(s) = (V/s)(1 − e^{−Ts/2}). F(s) = V(1 − e^{−Ts/2})/(s(1 − e^{−Ts})). With 1 − e^{−Ts} = (1 − e^{−Ts/2})(1 + e^{−Ts/2}):
**F(s) = V/(s(1 + e^{−Ts/2}))**.
:::

:::note Example 7 (sawtooth wave)
Figure 4.4 (b): f = Vt/T in each period.
First period: f_{1}(t) = (V/T)r(t) − (V/T)r(t − T) − Vu(t − T). F_{1}(s) = (V/(Ts^{2}))(1 − e^{−Ts}) − (V/s)e^{−Ts}.
**F(s) = V/(Ts^{2}) − Ve^{−Ts}/(s(1 − e^{−Ts}))**.
:::

:::note Example 8 (rectified sine wave)
Half-wave rectifier: V_{m} sin ωt for the first half of the period T = 2π/ω, then 0.
F_{1}(s) = V_{m}ω(1 + e^{−πs/ω})/(s^{2} + ω^{2}). Divide by 1 − e^{−2πs/ω}:
**F(s) = V_{m}ω/((s^{2} + ω^{2})(1 − e^{−πs/ω}))**.
:::

# 4.5 Initial and Final Value Theorems

The value of f(t) at the beginning and at the end can be found from F(s) **without the inverse transform**.

:::panel
Initial value theorem: f(0^{+}) = lim_{s→∞} sF(s)
Final value theorem: f(∞) = lim_{s→0} sF(s)
:::

**Proof.** L{f′(t)} = ∫_{0}^{∞} f′(t)e^{−st} dt = sF(s) − f(0).

- **s → ∞:** e^{−st} → 0, so the integral is zero: 0 = lim sF(s) − f(0), f(0^{+}) = lim_{s→∞} sF(s).
- **s → 0:** e^{−st} → 1, so the integral is f(∞) − f(0) = lim sF(s) − f(0), f(∞) = lim_{s→0} sF(s).

**Limits of the final value theorem:** all poles of sF(s) must be in the **left half** of the s-plane. It cannot be used for sin ωt or cos ωt (no final value) or for growing functions such as e^{2t}. The initial value theorem needs a proper fraction (degree of the numerator smaller than that of the denominator).

:::note Example 9 (both theorems)
F(s) = (5s + 3)/(s(s + 1)). Find f(0^{+}) and f(∞) and check with f(t).
sF(s) = (5s + 3)/(s + 1). s → ∞: **f(0^{+}) = 5**. s → 0: **f(∞) = 3**.
Partial fractions: F(s) = 3/s + 2/(s + 1), f(t) = 3 + 2e^{−t}. f(0) = 5, f(∞) = 3 ✓
:::

# 4.6 Inverse Laplace Transform

F(s) = N(s)/D(s) is split into **partial fractions**. Each part is then found in the table.

| Roots of D(s) | Partial fractions | Time function |
|---|---|---|
| Real and different | A/(s + a) + B/(s + b) | Ae^{−at} + Be^{−bt} |
| Real and equal | A/(s + a) + B/(s + a)^{2} | (A + Bt)e^{−at} |
| Complex −a ± jω | Complete the square: (s + a)^{2} + ω^{2} | e^{−at}(A cos ωt + B sin ωt) |

:::note Example 10 (different roots)
F(s) = (4s + 10)/(s(s + 2)(s + 5)).
A (s = 0) = 10/(2 × 5) = 1. B (s = −2) = 2/(−2 × 3) = −1/3. C (s = −5) = −10/(−5 × −3) = −2/3.
**f(t) = 1 − (1/3)e^{−2t} − (2/3)e^{−5t}**.
:::

:::note Example 11 (equal roots)
F(s) = (s + 4)/(s(s + 2)^{2}) = A/s + B/(s + 2) + C/(s + 2)^{2}.
A = 4/4 = 1. C (s = −2) = 2/(−2) = −1. Coefficient of s^{2}: A + B = 0, B = −1.
**f(t) = 1 − e^{−2t} − te^{−2t}**.
:::

:::note Example 12 (complex roots)
F(s) = (2s + 10)/(s^{2} + 4s + 13). Complete the square: s^{2} + 4s + 13 = (s + 2)^{2} + 3^{2}.
2s + 10 = 2(s + 2) + 6. **f(t) = e^{−2t}(2 cos 3t + 2 sin 3t)**.
:::

# 4.7 Transformed Circuit Elements

| Element | Time domain | s-domain | Impedance |
|---|---|---|---|
| **R** | v = Ri | V(s) = RI(s) | R |
| **L** | v = L di/dt | V(s) = sLI(s) − Li(0^{−}) | sL |
| **C** | v = (1/C)∫i dt | V(s) = I(s)/(sC) + v(0^{−})/s | 1/(sC) |

The initial conditions become **sources** in the transformed circuit. An inductor with the current i(0) has a source Li(0) that helps the current. A capacitor with the voltage v(0) has a source v(0)/s that opposes the charging current.

:::fig Inductor and capacitor with initial conditions in the s-domain
type: draw
size: 460 105.6
circle 60.0 97.6 2 fill=white
circle 60.0 23.6 2 fill=white
text 60.0 7 "time t" center bold size=7
circle 136.0 97.6 2 fill=white
circle 136.0 23.6 2 fill=white
text 136.0 7 "in s" center bold size=7
circle 290.0 97.6 2 fill=white
circle 290.0 23.6 2 fill=white
text 290.0 7 "time t" center bold size=7
circle 366.0 97.6 2 fill=white
circle 366.0 23.6 2 fill=white
text 366.0 7 "in s" center bold size=7
pline 60.0 97.6 60.0 74.6 60.0 74.6 62.2 74.1 63.8 72.8 64.4 71.1 63.8 69.4 62.2 68.1 60.0 67.6 60.0 67.6 62.2 67.1 63.8 65.8 64.4 64.1 63.8 62.4 62.2 61.1 60.0 60.6 60.0 60.6 62.2 60.1 63.8 58.8 64.4 57.1 63.8 55.4 62.2 54.1 60.0 53.6 60.0 53.6 62.2 53.1 63.8 51.8 64.4 50.1 63.8 48.4 62.2 47.1 60.0 46.6 60.0 23.6 navy
text 73.0 58 "L" left size=7.2
arrow 60.0 95.6 60.0 83.6 red
text 53.0 85 "i" right bold size=7.2
pline 136.0 97.6 136.0 92.6 136.0 92.6 138.2 92.1 139.8 90.8 140.4 89.1 139.8 87.4 138.2 86.1 136.0 85.6 136.0 85.6 138.2 85.1 139.8 83.8 140.4 82.1 139.8 80.4 138.2 79.1 136.0 78.6 136.0 78.6 138.2 78.1 139.8 76.8 140.4 75.1 139.8 73.4 138.2 72.1 136.0 71.6 136.0 71.6 138.2 71.1 139.8 69.8 140.4 68.1 139.8 66.4 138.2 65.1 136.0 64.6 136.0 59.6 navy
text 149.0 77 "sL" left size=7.2
pline 136.0 23.6 136.0 32.6 navy
pline 136.0 50.6 136.0 59.6 navy
circle 136.0 41.6 9 fill=white
text 136.0 34.6 "+" center bold size=8
text 136.0 43.6 "−" center bold size=8
text 122.0 39 "L i(0)" right size=7.2
arrow 86.0 60.6 116.0 60.6 navy
pline 290.0 97.6 290.0 62.6 navy
pline 290.0 58.6 290.0 23.6 navy
pline 282.0 62.6 298.0 62.6 thick
pline 282.0 58.6 298.0 58.6 thick
text 308.0 58 "C" left size=7.2
arrow 290.0 95.6 290.0 83.6 red
text 283.0 85 "i" right bold size=7.2
text 276.0 65 "+" right bold size=7.6
text 276.0 52 "−" right bold size=7.6
pline 366.0 97.6 366.0 80.6 navy
pline 366.0 76.6 366.0 59.6 navy
pline 358.0 80.6 374.0 80.6 thick
pline 358.0 76.6 374.0 76.6 thick
text 384.0 77 "1/(sC)" left size=7.2
pline 366.0 59.6 366.0 50.6 navy
pline 366.0 32.6 366.0 23.6 navy
circle 366.0 41.6 9 fill=white
text 366.0 43.4 "+" center bold size=8
text 366.0 34.4 "−" center bold size=8
text 380.0 39 "v(0)/s" left size=7.2
arrow 320.0 60.6 348.0 60.6 navy
:::

**Steps for a circuit problem**

1. Find i_{L}(0^{−}) and v_{C}(0^{−}).
2. Draw the transformed circuit: V becomes V/s, L becomes sL with the source Li(0), C becomes 1/sC with the source v(0)/s.
3. Use mesh or node analysis, Thevenin's theorem and so on, as with resistances.
4. Find the wanted I(s) or V(s), split it into partial fractions and find the inverse transform.
5. Check with the initial and final values.

# 4.8 Solution of Circuits

## 4.8.1 RL and RC circuits

**RL circuit with a step V, i(0) = 0:** (R + sL)I(s) = V/s.

I(s) = (V/L)/(s(s + R/L)) = (V/R)[1/s − 1/(s + R/L)], so **i(t) = (V/R)(1 − e^{−Rt/L})**.

**RC circuit with a step V, v_{C}(0) = 0:** (R + 1/sC)I(s) = V/s.

I(s) = (V/R)/(s + 1/RC), so **i(t) = (V/R)e^{−t/RC}**.

These are the results of Module 3.

:::note Example 13 (RC circuit with initial voltage)
A capacitor of 10 µF has 5 V. At t = 0 it is connected to 20 V through 10 kΩ. Find v_{C}(t).
RC = 0.1 s. I(s) = (20/s − 5/s)/(R + 1/sC) = (15/R)/(s + 10). i(t) = 1.5e^{−10t} mA.
v_{C} = 20 − Ri = **20 − 15e^{−10t} V**. Check: v_{C}(0) = 5 V, v_{C}(∞) = 20 V ✓
:::

:::note Example 14 (RL circuit with initial current)
In a circuit with 24 V the resistance changes from 4 Ω to 12 Ω at t = 0. L = 2 H. Find i(t).
i(0^{−}) = 24/4 = 6 A. Transformed circuit: (12 + 2s)I(s) = 24/s + 2 × 6.
I(s) = (6s + 12)/(s(s + 6)) = 2/s + 4/(s + 6). **i(t) = 2 + 4e^{−6t} A**. This is the result of Module 3. ✓
:::

:::note Example 15 (exponential source)
v = 20e^{−2t} V is applied to R = 4 Ω in series with L = 1 H, i(0) = 0.
I(s) = 20/((s + 2)(s + 4)) = 10/(s + 2) − 10/(s + 4). **i(t) = 10(e^{−2t} − e^{−4t}) A**.
:::

:::note Example 16 (pulse on an RC circuit)
A pulse of 10 V with the length 1 s is applied to R = 1 MΩ and C = 1 µF. Find v_{C}(t).
RC = 1 s. V(s) = (10/s)(1 − e^{−s}). V_{C}(s) = V(s)/(1 + sRC) = 10(1 − e^{−s})/(s(s + 1)).
**v_{C}(t) = 10(1 − e^{−t})u(t) − 10(1 − e^{−(t − 1)})u(t − 1)**. The highest value is at t = 1 s: 6.32 V.
:::

:::fig Capacitor voltage of Example 16
type: draw
size: 460 107.6
arrow 130 18.6 358 18.6 navy
arrow 130 18.6 130 100.6 navy
pline 130.0 80.3 177.8 80.3 177.8 18.6 hidden
pline 130.0 18.6 133.4 22.9 136.9 26.8 140.3 30.5 143.7 34 147.1 37.2 150.6 40.2 154.0 42.9 157.4 45.5 160.8 47.9 164.3 50.2 167.7 52.2 171.1 54.2 174.6 56 178.0 57.5 181.4 54.8 184.8 52.3 188.3 49.9 191.7 47.8 195.1 45.8 198.6 43.9 202.0 42.1 205.4 40.5 208.8 39 212.3 37.6 215.7 36.3 219.1 35 222.5 33.9 226.0 32.8 229.4 31.9 232.8 30.9 236.3 30.1 239.7 29.3 243.1 28.6 246.5 27.9 250.0 27.2 253.4 26.6 256.8 26.1 260.2 25.6 263.7 25.1 267.1 24.6 270.5 24.2 274.0 23.8 277.4 23.5 280.8 23.1 284.2 22.8 287.7 22.5 291.1 22.3 294.5 22 297.9 21.8 301.4 21.5 304.8 21.3 308.2 21.2 311.7 21 315.1 20.8 318.5 20.7 321.9 20.5 325.4 20.4 328.8 20.3 332.2 20.1 335.7 20 red thick
text 126 77.7 "10" right size=7
text 177.8 7 "1" center size=7
text 185.8 60 "6.32 V" left size=7
text 153.9 84.7 "pulse" center size=7
text 356 8.6 "Time t (s)" right size=7.4
text 135 95.6 "Voltage (V)" left size=7.4
:::

## 4.8.2 Series RLC circuit with a step

:::fig Series RLC circuit and its transformed circuit
type: draw
size: 460 89.4
pline 50 67 50 46 navy
pline 50 28 50 7 navy
circle 50 37 9 fill=white
text 50 38.8 "+" center bold size=8
text 50 29.8 "−" center bold size=8
text 36 34.4 "V" right size=7.2
pline 50 67 71 67 navy
pline 89 67 110 67 navy
pline 71 67 88 75 thick
circle 71 67 1.6 fill=white
circle 89 67 1.6 fill=white
text 80 77.4 "K" center size=7.2
pline 110.0 67 127.0 67 129.2 70.6 133.5 63.4 137.8 70.6 142.2 63.4 146.5 70.6 150.8 63.4 153.0 67 170.0 67 navy
text 140 74.4 "R" center size=7.2
pline 170 67 181 67 181 67 181.5 69.2 182.8 70.8 184.5 71.4 186.2 70.8 187.5 69.2 188 67 188 67 188.5 69.2 189.8 70.8 191.5 71.4 193.2 70.8 194.5 69.2 195 67 195 67 195.5 69.2 196.8 70.8 198.5 71.4 200.2 70.8 201.5 69.2 202 67 202 67 202.5 69.2 203.8 70.8 205.5 71.4 207.2 70.8 208.5 69.2 209 67 220 67 navy
text 195 75.4 "L" center size=7.2
pline 220 67 220 39 navy
pline 220 35 220 7 navy
pline 212 39 228 39 thick
pline 212 35 228 35 thick
text 234 34.4 "C" left size=7.2
pline 50 7 110 7 170 7 220 7 navy
pline 300 67 300 46 navy
pline 300 28 300 7 navy
circle 300 37 9 fill=white
text 300 38.8 "+" center bold size=8
text 300 29.8 "−" center bold size=8
text 286 34.4 "V/s" right size=7.2
pline 300.0 67 317.0 67 319.2 70.6 323.5 63.4 327.8 70.6 332.2 63.4 336.5 70.6 340.8 63.4 343.0 67 360.0 67 navy
text 330 74.4 "R" center size=7.2
pline 360 67 376 67 376 67 376.5 69.2 377.8 70.8 379.5 71.4 381.2 70.8 382.5 69.2 383 67 383 67 383.5 69.2 384.8 70.8 386.5 71.4 388.2 70.8 389.5 69.2 390 67 390 67 390.5 69.2 391.8 70.8 393.5 71.4 395.2 70.8 396.5 69.2 397 67 397 67 397.5 69.2 398.8 70.8 400.5 71.4 402.2 70.8 403.5 69.2 404 67 420 67 navy
text 390 75.4 "sL" center size=7.2
pline 420 67 420 39 navy
pline 420 35 420 7 navy
pline 412 39 428 39 thick
pline 412 35 428 35 thick
text 434 34.4 "1/(sC)" left size=7.2
pline 300 7 360 7 420 7 navy
arrow 303.4 67 312.4 67 red
text 308.4 71.4 "I(s)" center bold size=7.2
:::

(R + sL + 1/sC)I(s) = V/s, so

:::panel
I(s) = (V/L)/(s^{2} + (R/L)s + 1/LC)
Roots: s = −α ± √(α^{2} − ω_{0}^{2}), α = R/2L, ω_{0} = 1/√(LC)
:::

| Case | Condition | Roots | Current |
|---|---|---|---|
| **Overdamped** | R > 2√(L/C) | Real, different | A(e^{−at} − e^{−bt}) |
| **Critically damped** | R = 2√(L/C) | Real, equal | (V/L)te^{−αt} |
| **Underdamped** | R < 2√(L/C) | Complex | (V/ω_{d}L)e^{−αt} sin ω_{d}t, ω_{d} = √(ω_{0}^{2} − α^{2}) |

:::fig Current of the series RLC circuit after a step
type: draw
size: 460 112.4
arrow 100 7 100 105 thick
arrow 100 43 392 43 thick
text 106 100.4 "Current i" left size=7.2
text 392 31.4 "Time t" right size=7.2
pline 100.0 43 102.5 48.9 105.0 54.4 107.5 59.7 110.0 64.6 112.5 69.1 115.0 73.3 117.5 76.9 120.0 80.2 122.5 83 125.1 85.3 127.6 87.1 130.1 88.5 132.6 89.4 135.1 89.8 137.6 89.8 140.1 89.4 142.6 88.6 145.1 87.4 147.6 85.8 150.1 83.9 152.6 81.7 155.1 79.2 157.6 76.5 160.1 73.6 162.6 70.5 165.1 67.3 167.6 64 170.2 60.6 172.7 57.2 175.2 53.8 177.7 50.4 180.2 47.1 182.7 43.9 185.2 40.7 187.7 37.8 190.2 35 192.7 32.3 195.2 29.9 197.7 27.6 200.2 25.6 202.7 23.9 205.2 22.3 207.7 21 210.2 20 212.7 19.2 215.3 18.7 217.8 18.4 220.3 18.3 222.8 18.5 225.3 18.9 227.8 19.4 230.3 20.2 232.8 21.2 235.3 22.3 237.8 23.6 240.3 25 242.8 26.5 245.3 28.1 247.8 29.7 250.3 31.5 252.8 33.2 255.3 35 257.8 36.8 260.3 38.6 262.9 40.4 265.4 42.1 267.9 43.7 270.4 45.3 272.9 46.8 275.4 48.3 277.9 49.6 280.4 50.8 282.9 51.9 285.4 52.8 287.9 53.7 290.4 54.4 292.9 55 295.4 55.4 297.9 55.7 300.4 55.9 302.9 56 305.4 55.9 308.0 55.8 310.5 55.5 313.0 55.1 315.5 54.6 318.0 54.1 320.5 53.4 323.0 52.7 325.5 51.9 328.0 51.1 330.5 50.2 333.0 49.3 335.5 48.4 338.0 47.5 340.5 46.5 343.0 45.6 345.5 44.6 348.0 43.7 350.5 42.8 353.1 42 355.6 41.2 358.1 40.4 360.6 39.7 363.1 39.1 365.6 38.5 368.1 38 370.6 37.5 373.1 37.1 375.6 36.8 blue
pline 100.0 43 102.5 48.4 105.0 52.9 107.5 56.4 110.0 59.3 112.5 61.5 115.0 63.1 117.5 64.3 120.0 65.1 122.5 65.6 125.1 65.8 127.6 65.8 130.1 65.6 132.6 65.2 135.1 64.7 137.6 64.1 140.1 63.5 142.6 62.7 145.1 62 147.6 61.2 150.1 60.4 152.6 59.6 155.1 58.8 157.6 58 160.1 57.2 162.6 56.4 165.1 55.7 167.6 55 170.2 54.3 172.7 53.6 175.2 53 177.7 52.3 180.2 51.8 182.7 51.2 185.2 50.7 187.7 50.2 190.2 49.7 192.7 49.3 195.2 48.8 197.7 48.4 200.2 48.1 202.7 47.7 205.2 47.4 207.7 47.1 210.2 46.8 212.7 46.5 215.3 46.3 217.8 46 220.3 45.8 222.8 45.6 225.3 45.4 227.8 45.2 230.3 45.1 232.8 44.9 235.3 44.8 237.8 44.6 240.3 44.5 242.8 44.4 245.3 44.3 247.8 44.2 250.3 44.1 252.8 44 255.3 43.9 257.8 43.9 260.3 43.8 262.9 43.7 265.4 43.7 267.9 43.6 270.4 43.6 272.9 43.5 275.4 43.5 277.9 43.5 280.4 43.4 282.9 43.4 285.4 43.4 287.9 43.3 290.4 43.3 292.9 43.3 295.4 43.3 297.9 43.2 300.4 43.2 302.9 43.2 305.4 43.2 308.0 43.2 310.5 43.2 313.0 43.1 315.5 43.1 318.0 43.1 320.5 43.1 323.0 43.1 325.5 43.1 328.0 43.1 330.5 43.1 333.0 43.1 335.5 43.1 338.0 43.1 340.5 43.1 343.0 43.1 345.5 43 348.0 43 350.5 43 353.1 43 355.6 43 358.1 43 360.6 43 363.1 43 365.6 43 368.1 43 370.6 43 373.1 43 375.6 43 red thick
pline 100.0 43 102.5 48 105.0 51.3 107.5 53.5 110.0 54.9 112.5 55.8 115.0 56.3 117.5 56.5 120.0 56.6 122.5 56.5 125.1 56.3 127.6 56.1 130.1 55.9 132.6 55.6 135.1 55.4 137.6 55.1 140.1 54.8 142.6 54.5 145.1 54.2 147.6 53.9 150.1 53.7 152.6 53.4 155.1 53.1 157.6 52.9 160.1 52.6 162.6 52.4 165.1 52.1 167.6 51.9 170.2 51.7 172.7 51.5 175.2 51.2 177.7 51 180.2 50.8 182.7 50.6 185.2 50.4 187.7 50.2 190.2 50.1 192.7 49.9 195.2 49.7 197.7 49.5 200.2 49.4 202.7 49.2 205.2 49.1 207.7 48.9 210.2 48.7 212.7 48.6 215.3 48.5 217.8 48.3 220.3 48.2 222.8 48.1 225.3 47.9 227.8 47.8 230.3 47.7 232.8 47.6 235.3 47.4 237.8 47.3 240.3 47.2 242.8 47.1 245.3 47 247.8 46.9 250.3 46.8 252.8 46.7 255.3 46.6 257.8 46.5 260.3 46.4 262.9 46.3 265.4 46.3 267.9 46.2 270.4 46.1 272.9 46 275.4 45.9 277.9 45.9 280.4 45.8 282.9 45.7 285.4 45.6 287.9 45.6 290.4 45.5 292.9 45.5 295.4 45.4 297.9 45.3 300.4 45.3 302.9 45.2 305.4 45.2 308.0 45.1 310.5 45 313.0 45 315.5 44.9 318.0 44.9 320.5 44.8 323.0 44.8 325.5 44.8 328.0 44.7 330.5 44.7 333.0 44.6 335.5 44.6 338.0 44.5 340.5 44.5 343.0 44.5 345.5 44.4 348.0 44.4 350.5 44.4 353.1 44.3 355.6 44.3 358.1 44.3 360.6 44.2 363.1 44.2 365.6 44.2 368.1 44.1 370.6 44.1 373.1 44.1 375.6 44 gold
line 262 101 284 101 blue
text 290 98.4 "underdamped" left size=7.2
line 262 90 284 90 red thick
text 290 87.4 "critically damped" left size=7.2
line 262 79 284 79 gold
text 290 76.4 "overdamped" left size=7.2
:::

:::note Example 17 (overdamped)
V = 12 V, R = 10 Ω, L = 1 H, C = 1/16 F, no initial energy.
I(s) = 12/(s^{2} + 10s + 16) = 12/((s + 2)(s + 8)) = 2/(s + 2) − 2/(s + 8). **i(t) = 2(e^{−2t} − e^{−8t}) A**.
:::

:::note Example 18 (underdamped)
V = 40 V, R = 6 Ω, L = 1 H, C = 0.04 F, no initial energy.
I(s) = 40/(s^{2} + 6s + 25) = 40/((s + 3)^{2} + 4^{2}). **i(t) = 10e^{−3t} sin 4t A**.
:::

## 4.8.3 Two-mesh circuit

:::note Example 19 (two meshes)
Find i_{1}(t) and i_{2}(t) in Figure 4.9. The switch is closed at t = 0, no initial currents.
Mesh 1: (2 + 1 + s)I_{1} − I_{2} = 16/s. Mesh 2: −I_{1} + (1 + 2 + s)I_{2} = 0, so I_{1} = (s + 3)I_{2}.
I_{2}((s + 3)^{2} − 1) = 16/s: I_{2} = 16/(s(s + 2)(s + 4)) = 2/s − 4/(s + 2) + 2/(s + 4).
**i_{2}(t) = 2 − 4e^{−2t} + 2e^{−4t} A**.
I_{1} = 16(s + 3)/(s(s + 2)(s + 4)): **i_{1}(t) = 6 − 4e^{−2t} − 2e^{−4t} A**.
Check: i_{1}(0) = i_{2}(0) = 0. Final: total resistance 2 + 1 ∥ 2 = 2.667 Ω, 16/2.667 = 6 A ✓
:::

:::fig Circuit of Example 19
type: draw
size: 460 122
pline 80.0 99.6 80.0 68.6 navy
pline 80.0 50.6 80.0 19.6 navy
circle 80.0 59.6 9 fill=white
text 80.0 61.4 "+" center bold size=8
text 80.0 52.4 "−" center bold size=8
text 65.0 57 "16 V" right size=7.2
pline 80.0 99.6 101.0 99.6 navy
pline 119.0 99.6 140.0 99.6 navy
pline 101.0 99.6 118.0 107.6 thick
circle 101.0 99.6 1.6 fill=white
circle 119.0 99.6 1.6 fill=white
text 110.0 110 "K" center size=7.2
pline 140.0 99.6 167.0 99.6 169.2 103.2 173.5 96 177.8 103.2 182.2 96 186.5 103.2 190.8 96 193.0 99.6 220.0 99.6 navy
text 180.0 107 "2 Ω" center size=7.2
pline 220.0 99.6 220.0 72.6 223.6 70.4 216.4 66.1 223.6 61.8 216.4 57.4 223.6 53.1 216.4 48.8 220.0 46.6 220.0 19.6 navy
text 210.0 57 "1 Ω" right size=7.2
pline 220.0 99.6 257.0 99.6 259.2 103.2 263.5 96 267.8 103.2 272.2 96 276.5 103.2 280.8 96 283.0 99.6 320.0 99.6 navy
text 270.0 107 "2 Ω" center size=7.2
pline 320.0 99.6 320.0 73.6 320.0 73.6 322.2 73.1 323.8 71.8 324.4 70.1 323.8 68.4 322.2 67.1 320.0 66.6 320.0 66.6 322.2 66.1 323.8 64.8 324.4 63.1 323.8 61.4 322.2 60.1 320.0 59.6 320.0 59.6 322.2 59.1 323.8 57.8 324.4 56.1 323.8 54.4 322.2 53.1 320.0 52.6 320.0 52.6 322.2 52.1 323.8 50.8 324.4 49.1 323.8 47.4 322.2 46.1 320.0 45.6 320.0 19.6 navy
text 333.0 57 "1 H" left size=7.2
pline 80.0 19.6 140.0 19.6 navy
pline 140.0 19.6 166.0 19.6 166.0 19.6 166.5 21.8 167.8 23.4 169.5 24 171.2 23.4 172.5 21.8 173.0 19.6 173.0 19.6 173.5 21.8 174.8 23.4 176.5 24 178.2 23.4 179.5 21.8 180.0 19.6 180.0 19.6 180.5 21.8 181.8 23.4 183.5 24 185.2 23.4 186.5 21.8 187.0 19.6 187.0 19.6 187.5 21.8 188.8 23.4 190.5 24 192.2 23.4 193.5 21.8 194.0 19.6 220.0 19.6 navy
text 180.0 7 "1 H" center size=7.2
pline 220.0 19.6 320.0 19.6 navy
dot 220.0 99.6
dot 220.0 19.6
pline 155.0 56.6 153.9 58.2 153.2 59.9 153.0 61.8 153.3 63.6 154.0 65.3 155.2 66.9 156.8 68.2 158.7 69.3 160.8 70 163.0 70.4 165.3 70.3 167.6 69.9 169.7 69.1 171.5 68 173.0 66.6 174.1 65 174.8 63.3 175.0 61.4 174.7 59.6 174.0 57.9 172.8 56.3 red
arrow 172.8 56.3 171.2 55 red
text 164.0 59 "i_{1}" center bold size=7.4
pline 261.0 56.6 259.9 58.2 259.2 59.9 259.0 61.8 259.3 63.6 260.0 65.3 261.2 66.9 262.8 68.2 264.7 69.3 266.8 70 269.0 70.4 271.3 70.3 273.6 69.9 275.7 69.1 277.5 68 279.0 66.6 280.1 65 280.8 63.3 281.0 61.4 280.7 59.6 280.0 57.9 278.8 56.3 red
arrow 278.8 56.3 277.2 55 red
text 270.0 59 "i_{2}" center bold size=7.4
:::

# 4.9 Practice (with answers)

:::panel
1. L{4e^{−3t}} = ? (**4/(s + 3)**)
2. L{10 sin 5t} = ? (**50/(s^{2} + 25)**)
3. L{u(t − 2)} = ? (**e^{−2s}/s**)
4. L^{−1}{5/(s + 1)^{2}} = ? (**5te^{−t}**)
5. L^{−1}{3/(s(s + 3))} = ? (**1 − e^{−3t}**)
6. F(s) = 10/(s(s + 5)). Find the final value. (**2**)
7. F(s) = (3s + 1)/(s^{2} + 4s). Find the initial value. (**3**)
8. Write a pulse of 4 V from t = 0 to t = 2 s with step functions and find V(s). (**4u(t) − 4u(t − 2), 4(1 − e^{−2s})/s**)
9. What is the impedance of 0.5 H and of 2 F in the s-domain? (**0.5s and 1/(2s)**)
10. R = 2 Ω, L = 1 H, C = 1 F in series: which damping? (**critical**)
:::

# 4.10 Quick Revision

:::panel
**Transforms:** δ → 1, u → 1/s, t → 1/s^{2}, e^{−at} → 1/(s + a), sin ωt → ω/(s^{2} + ω^{2}), cos ωt → s/(s^{2} + ω^{2}).
**Shift:** f(t − a)u(t − a) → e^{−as}F(s); e^{−at}f(t) → F(s + a).
**Derivative:** sF(s) − f(0). **Integral:** F(s)/s.
**Waveforms:** jump K at a: Ku(t − a); change of slope m at a: m r(t − a).
**Periodic:** F_{1}(s)/(1 − e^{−Ts}).
**Initial value:** s → ∞ of sF(s). **Final value:** s → 0 of sF(s).
**Elements:** L → sL with source Li(0); C → 1/sC with source v(0)/s.
:::

# 4.11 Important Exam Questions

:::panel
1. Define the Laplace transform. What are its advantages in circuit analysis?
2. Find the transforms of the step, ramp, impulse, exponential, sine and cosine functions.
3. State and prove the time-shift and the differentiation property.
4. Write a given pulse waveform with step and ramp functions and find its transform.
5. Derive the transform of a periodic function. Find it for a square wave, a sawtooth and a rectified sine wave.
6. State and prove the initial and final value theorems. When can the final value theorem not be used?
7. Find f(0) and f(∞) for a given F(s).
8. Find the inverse transform with partial fractions (different, equal and complex roots).
9. Draw the transformed circuits of R, L and C with initial conditions.
10. Find the current of an RL, RC or RLC circuit with a step input using the Laplace transform.
11. Solve a two-mesh circuit with the Laplace transform.
:::
