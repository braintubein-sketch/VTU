---
code: 1BPHYC102
subject: Physics for Sustainable Structural Systems
scheme: VTU 2025 Scheme
module: 1
title: Oscillations
syllabus: Simple harmonic motion (SHM), differential equation for SHM, springs: stiffness factor and its physical significance, series and parallel combination of springs (derivation), types of springs and their applications, theory of damped oscillations (qualitative), types of damping (graphical approach), engineering applications of damped oscillations, theory of forced oscillations, resonance, sharpness of resonance, resonance in LCR circuits (qualitative), numerical problems.
---

# 1.1 Simple Harmonic Motion (SHM)

A **periodic motion** repeats itself after equal times. A to-and-fro motion about a mean position is an **oscillation** (vibration).

**Simple harmonic motion** is an oscillation in which the **restoring force is proportional to the displacement** and always points towards the mean position.

:::panel
**F = −kx** (k = force constant, x = displacement). The minus sign shows that the force is opposite to the displacement.
:::

**Characteristics of SHM:** it is periodic; it takes place about a fixed mean position; the acceleration is proportional to the displacement and directed to the mean position; the energy changes between kinetic and potential, but the total energy is constant; it can be written as a single sine or cosine function.

## 1.1.1 Differential equation of SHM

A body of mass m hangs on a spring of force constant k. At the displacement x the restoring force is −kx. By Newton's second law:

m d^{2}x/dt^{2} = −kx, so d^{2}x/dt^{2} + (k/m)x = 0

With **ω^{2} = k/m** this becomes:

:::panel
**d^{2}x/dt^{2} + ω^{2}x = 0** (differential equation of SHM). Solution: **x = a sin(ωt + φ)**
a = amplitude, ω = angular frequency, φ = initial phase
:::

:::fig Mass on a spring and the graphs of SHM
type: draw
size: 460 128.6
line 40 117.6 100 117.6 thick
line 43 117.6 47 122.6 thin
line 49 117.6 53 122.6 thin
line 55 117.6 59 122.6 thin
line 61 117.6 65 122.6 thin
line 67 117.6 71 122.6 thin
line 73 117.6 77 122.6 thin
line 79 117.6 83 122.6 thin
line 85 117.6 89 122.6 thin
line 91 117.6 95 122.6 thin
line 97 117.6 101 122.6 thin
pline 70.0 117.6 70.0 112.6 78.0 110 62.0 104.9 78.0 99.7 62.0 94.6 78.0 89.5 62.0 84.3 78.0 79.2 70.0 76.6 70.0 71.6 navy
poly 56 49.6 84 49.6 84 71.6 56 71.6 thin fill=blue
text 70 58 "m" center bold size=7.6
line 92 60.6 116 60.6 cons
arrow 110 60.6 110 83.6 red
arrow 110 60.6 110 37.6 red
text 114 81 "+a" left size=7
text 114 35 "−a" left size=7
text 88 93 "k" left size=7.4
arrow 170 63.6 400 63.6 navy
arrow 170 19.6 170 115.6 navy
text 404 61 "t" left size=7.4
pline 170.0 63.6 171.7 67.7 173.4 71.7 175.1 75.6 176.8 79.3 178.5 82.9 180.2 86.3 181.9 89.4 183.6 92.3 185.3 94.8 187.0 96.9 188.7 98.7 190.4 100 192.1 101 193.8 101.5 195.5 101.6 197.2 101.2 198.9 100.5 200.6 99.3 202.3 97.7 204.0 95.7 205.7 93.3 207.4 90.6 209.1 87.6 210.8 84.4 212.5 80.9 214.2 77.1 215.9 73.3 217.6 69.3 219.3 65.3 221.0 61.2 222.7 57.2 224.4 53.2 226.1 49.4 227.8 45.7 229.5 42.2 231.2 39 232.9 36.1 234.6 33.4 236.3 31.1 238.0 29.2 239.7 27.7 241.4 26.6 243.1 25.9 244.8 25.6 246.5 25.8 248.2 26.4 249.9 27.4 251.6 28.8 253.3 30.7 255.0 32.9 256.7 35.4 258.4 38.3 260.1 41.5 261.8 44.9 263.5 48.5 265.2 52.3 266.9 56.2 268.6 60.3 270.3 64.3 272.0 68.4 273.7 72.4 275.4 76.2 277.1 80 278.8 83.6 280.5 86.9 282.2 90 283.9 92.7 285.6 95.2 287.3 97.2 289.0 98.9 290.7 100.2 292.4 101.1 294.1 101.5 295.8 101.6 297.5 101.1 299.2 100.3 300.9 99 302.6 97.3 304.3 95.3 306.0 92.9 307.7 90.1 309.4 87.1 311.1 83.8 312.8 80.2 314.5 76.5 316.2 72.6 317.9 68.6 319.6 64.6 321.3 60.5 323.0 56.5 324.7 52.5 326.4 48.7 328.1 45.1 329.8 41.7 331.5 38.5 333.2 35.6 334.9 33 336.6 30.8 338.3 28.9 340.0 27.5 341.7 26.4 343.4 25.8 345.1 25.6 346.8 25.8 348.5 26.5 350.2 27.6 351.9 29.1 353.6 31 355.3 33.3 357.0 35.9 358.7 38.8 360.4 42 362.1 45.5 363.8 49.2 365.5 53 367.2 56.9 368.9 61 370.6 65 372.3 69.1 374.0 73.1 red
pline 170.0 91.6 171.7 91.4 173.4 91 175.1 90.2 176.8 89.1 178.5 87.7 180.2 86 181.9 84.1 183.6 82 185.3 79.6 187.0 77.1 188.7 74.4 190.4 71.6 192.1 68.7 193.8 65.7 195.5 62.7 197.2 59.7 198.9 56.8 200.6 53.9 202.3 51.2 204.0 48.6 205.7 46.2 207.4 43.9 209.1 41.9 210.8 40.1 212.5 38.7 214.2 37.4 215.9 36.5 217.6 35.9 219.3 35.6 221.0 35.7 222.7 36 224.4 36.7 226.1 37.6 227.8 38.9 229.5 40.4 231.2 42.3 232.9 44.3 234.6 46.6 236.3 49 238.0 51.7 239.7 54.4 241.4 57.3 243.1 60.3 244.8 63.2 246.5 66.2 248.2 69.2 249.9 72.1 251.6 74.9 253.3 77.5 255.0 80.1 256.7 82.4 258.4 84.5 260.1 86.4 261.8 88 263.5 89.3 265.2 90.3 266.9 91.1 268.6 91.5 270.3 91.6 272.0 91.4 273.7 90.8 275.4 90 277.1 88.9 278.8 87.4 280.5 85.7 282.2 83.8 283.9 81.6 285.6 79.2 287.3 76.6 289.0 73.9 290.7 71.1 292.4 68.2 294.1 65.2 295.8 62.2 297.5 59.2 299.2 56.3 300.9 53.5 302.6 50.7 304.3 48.2 306.0 45.8 307.7 43.6 309.4 41.6 311.1 39.9 312.8 38.4 314.5 37.3 316.2 36.4 317.9 35.8 319.6 35.6 321.3 35.7 323.0 36.1 324.7 36.8 326.4 37.8 328.1 39.1 329.8 40.7 331.5 42.6 333.2 44.7 334.9 47 336.6 49.5 338.3 52.2 340.0 54.9 341.7 57.8 343.4 60.8 345.1 63.8 346.8 66.8 348.5 69.7 350.2 72.6 351.9 75.4 353.6 78 355.3 80.5 357.0 82.8 358.7 84.8 360.4 86.7 362.1 88.2 363.8 89.5 365.5 90.5 367.2 91.2 368.9 91.5 370.6 91.6 372.3 91.3 374.0 90.7 blue
pline 170.0 63.6 171.7 61.7 173.4 59.8 175.1 57.9 176.8 56.1 178.5 54.4 180.2 52.8 181.9 51.4 183.6 50 185.3 48.8 187.0 47.8 188.7 47 190.4 46.3 192.1 45.9 193.8 45.7 195.5 45.6 197.2 45.8 198.9 46.1 200.6 46.7 202.3 47.5 204.0 48.4 205.7 49.5 207.4 50.8 209.1 52.2 210.8 53.8 212.5 55.4 214.2 57.2 215.9 59 217.6 60.9 219.3 62.8 221.0 64.7 222.7 66.6 224.4 68.5 226.1 70.3 227.8 72.1 229.5 73.7 231.2 75.2 232.9 76.6 234.6 77.9 236.3 79 238.0 79.9 239.7 80.6 241.4 81.1 243.1 81.5 244.8 81.6 246.5 81.5 248.2 81.2 249.9 80.8 251.6 80.1 253.3 79.2 255.0 78.2 256.7 77 258.4 75.6 260.1 74.1 261.8 72.5 263.5 70.7 265.2 68.9 266.9 67.1 268.6 65.2 270.3 63.3 272.0 61.3 273.7 59.5 275.4 57.6 277.1 55.8 278.8 54.1 280.5 52.6 282.2 51.1 283.9 49.8 285.6 48.6 287.3 47.7 289.0 46.9 290.7 46.3 292.4 45.8 294.1 45.6 295.8 45.6 297.5 45.8 299.2 46.2 300.9 46.8 302.6 47.6 304.3 48.6 306.0 49.7 307.7 51 309.4 52.5 311.1 54.1 312.8 55.7 314.5 57.5 316.2 59.3 317.9 61.2 319.6 63.1 321.3 65.1 323.0 67 324.7 68.8 326.4 70.6 328.1 72.4 329.8 74 331.5 75.5 333.2 76.9 334.9 78.1 336.6 79.2 338.3 80 340.0 80.7 341.7 81.2 343.4 81.5 345.1 81.6 346.8 81.5 348.5 81.2 350.2 80.6 351.9 79.9 353.6 79 355.3 78 357.0 76.7 358.7 75.3 360.4 73.8 362.1 72.2 363.8 70.4 365.5 68.6 367.2 66.8 368.9 64.8 370.6 62.9 372.3 61 374.0 59.1 gold
line 180 9.6 194 9.6 red
text 198 7 "displacement x" left size=6.6
line 264 9.6 278 9.6 blue
text 282 7 "velocity v" left size=6.6
line 348 9.6 362 9.6 gold
text 366 7 "acceleration" left size=6.6
dim 195 106.6 295 106.6 ""
text 245 111 "T" center size=7
:::

| Quantity | Formula | Largest value |
|---|---|---|
| Displacement | x = a sin ωt | a at the ends |
| Velocity | v = dx/dt = ω√(a^{2} − x^{2}) | aω at the mean position |
| Acceleration | d^{2}x/dt^{2} = −ω^{2}x | aω^{2} at the ends |
| Period | T = 2π/ω = 2π√(m/k) | |
| Frequency | f = 1/T = (1/2π)√(k/m) | |
| Potential energy | ½kx^{2} | ½ka^{2} at the ends |
| Kinetic energy | ½k(a^{2} − x^{2}) | ½ka^{2} at the mean position |
| Total energy | ½ka^{2} = ½mω^{2}a^{2} | Constant |

**Examples:** mass on a spring, simple pendulum with small angle, tuning fork, atoms in a crystal, charge in an LC circuit.

:::note Example 1 (mass on a spring)
A mass of 0.50 kg on a spring of 200 N/m oscillates with an amplitude of 5.0 cm. Find the frequency, the largest velocity and acceleration, and the total energy.
ω = √(k/m) = √(200/0.50) = 20 rad/s. f = ω/2π = **3.18 Hz**.
v_{max} = aω = 0.050 × 20 = **1.0 m/s**. a_{max} = aω^{2} = 0.050 × 400 = **20 m/s^{2}**.
E = ½ka^{2} = ½ × 200 × 0.050^{2} = **0.25 J**.
:::

:::note Example 2 (velocity at a point)
A body in SHM has an amplitude of 10 cm and a period of 2.0 s. Find its velocity and acceleration at x = 6.0 cm.
ω = 2π/2.0 = 3.142 rad/s. v = ω√(a^{2} − x^{2}) = 3.142 × √(10^{2} − 6^{2}) = 3.142 × 8 = **25.1 cm/s**.
Acceleration = −ω^{2}x = −9.87 × 6.0 = **−59.2 cm/s^{2}** (towards the mean position).
:::

# 1.2 Springs: Stiffness Factor and its Physical Significance

A **spring** is an elastic body that changes its shape under a load, stores energy and returns to its first shape when the load is removed.

:::panel
**Stiffness factor (force constant): k = F/x** (unit N/m)
Helical spring: **k = Gd^{4}/(8D^{3}n)** (G = shear modulus, d = wire diameter, D = coil diameter, n = number of turns)
:::

**Physical significance**

- k is the **force that is needed for unit extension**.
- A large k means a **stiff (hard) spring**, a small k a **soft spring**.
- k decides the **natural frequency** f = (1/2π)√(k/m): a stiffer spring oscillates faster.
- It is the slope of the load-extension graph. The area under the graph is the stored energy ½kx^{2}.
- If a spring is cut into two equal parts, each part has **twice** the stiffness.

:::note Example 3 (stiffness of a helical spring)
A steel spring has G = 80 GPa, wire diameter 4 mm, coil diameter 40 mm and 10 turns. Find k, and the extension by a load of 5 kg.
k = 80 × 10^{9} × (0.004)^{4}/(8 × (0.04)^{3} × 10) = 20.48/(5.12 × 10^{−3}) = **4000 N/m**.
x = mg/k = 5 × 9.81/4000 = **12.3 mm**.
:::

# 1.3 Series and Parallel Combination of Springs

:::fig Combinations of springs
type: draw
size: 460 138.6
line 60 127.6 120 127.6 thick
line 63 127.6 67 132.6 thin
line 69 127.6 73 132.6 thin
line 75 127.6 79 132.6 thin
line 81 127.6 85 132.6 thin
line 87 127.6 91 132.6 thin
line 93 127.6 97 132.6 thin
line 99 127.6 103 132.6 thin
line 105 127.6 109 132.6 thin
line 111 127.6 115 132.6 thin
line 117 127.6 121 132.6 thin
pline 90.0 127.6 90.0 122.6 98.0 120.4 82.0 116.1 98.0 111.8 82.0 107.4 98.0 103.1 82.0 98.8 90.0 96.6 90.0 91.6 navy
pline 90.0 91.6 90.0 86.6 98.0 84.4 82.0 80.1 98.0 75.8 82.0 71.4 98.0 67.1 82.0 62.8 90.0 60.6 90.0 55.6 red
poly 76 35.6 104 35.6 104 55.6 76 55.6 thin fill=blue
text 90 43 "m" center bold size=7.6
text 104 107 "k_{1}" left size=7.4
text 104 71 "k_{2}" left size=7.4
dot 90 91.6
text 90 7 "series: same force" center bold size=7
arrow 90 35.6 90 21.6 gold
text 95 23 "F" left size=7
line 190 127.6 270 127.6 thick
line 193 127.6 197 132.6 thin
line 199 127.6 203 132.6 thin
line 205 127.6 209 132.6 thin
line 211 127.6 215 132.6 thin
line 217 127.6 221 132.6 thin
line 223 127.6 227 132.6 thin
line 229 127.6 233 132.6 thin
line 235 127.6 239 132.6 thin
line 241 127.6 245 132.6 thin
line 247 127.6 251 132.6 thin
line 253 127.6 257 132.6 thin
line 259 127.6 263 132.6 thin
line 265 127.6 269 132.6 thin
pline 212.0 127.6 212.0 122.6 220.0 119.5 204.0 113.2 220.0 107 204.0 100.7 220.0 94.5 204.0 88.2 220.0 82 204.0 75.7 212.0 72.6 212.0 67.6 navy
pline 248.0 127.6 248.0 122.6 256.0 119.5 240.0 113.2 256.0 107 240.0 100.7 256.0 94.5 240.0 88.2 256.0 82 240.0 75.7 248.0 72.6 248.0 67.6 red
poly 200 61.6 260 61.6 260 67.6 200 67.6 thin fill=grey
line 230 61.6 230 55.6 thick
poly 216 35.6 244 35.6 244 55.6 216 55.6 thin fill=blue
text 230 43 "m" center bold size=7.6
text 200 95 "k_{1}" right size=7.4
text 260 95 "k_{2}" left size=7.4
text 230 7 "parallel: same extension" center bold size=7
arrow 230 35.6 230 21.6 gold
text 235 23 "F" left size=7
poly 326 57.6 332 57.6 332 97.6 326 97.6 thin fill=grey
poly 434 57.6 440 57.6 440 97.6 434 97.6 thin fill=grey
pline 332.0 77.6 336.0 77.6 338.3 85.6 343.0 69.6 347.7 85.6 352.3 69.6 357.0 85.6 361.7 69.6 364.0 77.6 368.0 77.6 navy
pline 398.0 77.6 402.0 77.6 404.3 85.6 409.0 69.6 413.7 85.6 418.3 69.6 423.0 85.6 427.7 69.6 430.0 77.6 434.0 77.6 red
poly 368 65.6 398 65.6 398 89.6 368 89.6 thin fill=blue
text 383 75 "m" center bold size=7.6
text 350 91 "k_{1}" center size=7.4
text 416 91 "k_{2}" center size=7.4
text 383 7 "mass between: parallel" center bold size=7
:::

## 1.3.1 Series combination

The springs are joined end to end. The **same force F** acts in both springs, and the **extensions add**.

x_{1} = F/k_{1}, x_{2} = F/k_{2}, total x = x_{1} + x_{2} = F(1/k_{1} + 1/k_{2})

If k_{s} is the stiffness of the combination, x = F/k_{s}. So:

:::panel
**1/k_{s} = 1/k_{1} + 1/k_{2}**, k_{s} = k_{1}k_{2}/(k_{1} + k_{2}); T = 2π√(m/k_{s}). For n equal springs: k_{s} = k/n
:::

The combination is **softer** than the softest spring.

## 1.3.2 Parallel combination

Both springs carry the load side by side. The **extension x is the same**, and the **forces add**.

F_{1} = k_{1}x, F_{2} = k_{2}x, total F = F_{1} + F_{2} = (k_{1} + k_{2})x

With F = k_{p}x:

:::panel
**k_{p} = k_{1} + k_{2}**; T = 2π√(m/k_{p}). For n equal springs: k_{p} = nk
:::

The combination is **stiffer** than the stiffest spring. A mass between two springs (one on each side) also behaves like a parallel combination.

:::note Example 4 (two springs)
Two springs of 300 N/m and 600 N/m carry a mass of 2.0 kg. Find the stiffness and the frequency in series and in parallel.
Series: k_{s} = 300 × 600/900 = **200 N/m**, f = (1/2π)√(200/2) = **1.59 Hz**.
Parallel: k_{p} = 300 + 600 = **900 N/m**, f = (1/2π)√(900/2) = **3.38 Hz**.
:::

# 1.4 Types of Springs and their Applications

:::fig Types of springs
type: draw
size: 460 121.6
poly 26.0 95.6 54.0 95.6 54.0 100.6 26.0 100.6 thin fill=grey
poly 26.0 25.6 54.0 25.6 54.0 30.6 26.0 30.6 thin fill=grey
pline 40.0 95.6 40.0 93.6 52.0 88.5 28.0 78.4 52.0 68.2 28.0 58 52.0 47.8 28.0 37.7 40.0 32.6 40.0 30.6 navy
arrow 40.0 115.6 40.0 102.6 red
text 40.0 7 "compression" center bold size=7
pline 112.0 89.6 112.0 87.6 120.0 85.8 104.0 82.3 120.0 78.8 104.0 75.2 120.0 71.7 104.0 68.1 120.0 64.6 104.0 61.1 120.0 57.5 104.0 54 120.0 50.4 104.0 46.9 120.0 43.4 112.0 41.6 112.0 39.6 navy
pline 112.0 89.6 113.3 89.8 114.5 90.3 115.5 91.1 116.3 92.1 116.8 93.3 117.0 94.6 116.8 95.9 116.3 97.1 115.5 98.1 114.5 98.9 113.3 99.4 112.0 99.6 110.7 99.4 109.5 98.9 108.5 98.1 107.7 97.1 107.2 95.9 107.0 94.6 navy
pline 112.0 39.6 110.7 39.4 109.5 38.9 108.5 38.1 107.7 37.1 107.2 35.9 107.0 34.6 107.2 33.3 107.7 32.1 108.5 31.1 109.5 30.3 110.7 29.8 112.0 29.6 113.3 29.8 114.5 30.3 115.5 31.1 116.3 32.1 116.8 33.3 117.0 34.6 navy
arrow 112.0 101.6 112.0 115.6 red
text 112.0 7 "tension" center bold size=7
poly 198.0 53.6 197.9 54.4 197.5 55.2 196.9 55.9 196.1 56.6 195.1 57.3 193.9 57.8 192.5 58.4 191.0 58.8 189.4 59.1 187.6 59.4 185.8 59.5 184.0 59.6 182.2 59.5 180.4 59.4 178.6 59.1 177.0 58.8 175.5 58.4 174.1 57.8 172.9 57.3 171.9 56.6 171.1 55.9 170.5 55.2 170.1 54.4 170.0 53.6 170.1 52.8 170.5 52 171.1 51.3 171.9 50.6 172.9 49.9 174.1 49.4 175.5 48.8 177.0 48.4 178.6 48.1 180.4 47.8 182.2 47.7 184.0 47.6 185.8 47.7 187.6 47.8 189.4 48.1 191.0 48.4 192.5 48.8 193.9 49.4 195.1 49.9 196.1 50.6 196.9 51.3 197.5 52 197.9 52.8 thin fill=
poly 198.0 59.6 197.9 60.4 197.5 61.2 196.9 61.9 196.1 62.6 195.1 63.3 193.9 63.8 192.5 64.4 191.0 64.8 189.4 65.1 187.6 65.4 185.8 65.5 184.0 65.6 182.2 65.5 180.4 65.4 178.6 65.1 177.0 64.8 175.5 64.4 174.1 63.8 172.9 63.3 171.9 62.6 171.1 61.9 170.5 61.2 170.1 60.4 170.0 59.6 170.1 58.8 170.5 58 171.1 57.3 171.9 56.6 172.9 55.9 174.1 55.4 175.5 54.8 177.0 54.4 178.6 54.1 180.4 53.8 182.2 53.7 184.0 53.6 185.8 53.7 187.6 53.8 189.4 54.1 191.0 54.4 192.5 54.8 193.9 55.4 195.1 55.9 196.1 56.6 196.9 57.3 197.5 58 197.9 58.8 thin fill=
poly 198.0 65.6 197.9 66.4 197.5 67.2 196.9 67.9 196.1 68.6 195.1 69.3 193.9 69.8 192.5 70.4 191.0 70.8 189.4 71.1 187.6 71.4 185.8 71.5 184.0 71.6 182.2 71.5 180.4 71.4 178.6 71.1 177.0 70.8 175.5 70.4 174.1 69.8 172.9 69.3 171.9 68.6 171.1 67.9 170.5 67.2 170.1 66.4 170.0 65.6 170.1 64.8 170.5 64 171.1 63.3 171.9 62.6 172.9 61.9 174.1 61.4 175.5 60.8 177.0 60.4 178.6 60.1 180.4 59.8 182.2 59.7 184.0 59.6 185.8 59.7 187.6 59.8 189.4 60.1 191.0 60.4 192.5 60.8 193.9 61.4 195.1 61.9 196.1 62.6 196.9 63.3 197.5 64 197.9 64.8 thin fill=
line 170.0 53.6 160.0 91.6 navy
line 198.0 65.6 208.0 91.6 navy
pline 201.8 91.2 199.5 92.3 197.0 93.3 194.5 94.1 191.9 94.8 189.3 95.2 186.7 95.5 184.0 95.6 181.3 95.5 178.7 95.2 176.1 94.8 173.5 94.1 171.0 93.3 168.5 92.3 166.2 91.2 red
text 184.0 7 "torsion" center bold size=7
pline 258.0 61.6 258.2 62.2 258.3 63 258.0 63.8 257.5 64.6 256.6 65.2 255.6 65.6 254.3 65.7 253.1 65.3 251.9 64.5 250.9 63.4 250.3 62 250.1 60.3 250.4 58.5 251.2 56.9 252.5 55.4 254.3 54.4 256.4 53.8 258.6 53.9 260.8 54.7 262.8 56 264.4 58 265.4 60.4 265.7 63.1 265.2 65.9 263.9 68.5 261.9 70.7 259.2 72.3 256.2 73.1 252.9 73 249.7 72 246.8 70.1 244.5 67.4 243.0 64 242.5 60.3 243.1 56.5 244.7 52.9 247.3 49.9 250.8 47.6 254.8 46.4 259.2 46.3 263.4 47.5 267.3 49.8 270.4 53.3 272.4 57.5 273.3 62.2 272.8 67 270.9 71.7 267.8 75.6 263.6 78.7 258.6 80.4 253.2 80.7 247.9 79.5 243.1 76.9 239.1 72.9 236.3 67.9 235.0 62.2 235.3 56.3 237.3 50.6 240.8 45.6 245.7 41.7 251.5 39.3 257.9 38.6 264.3 39.7 270.2 42.6 275.2 47 278.8 52.8 280.7 59.4 280.7 66.4 278.7 73.1 274.9 79.2 269.4 84 262.8 87.2 255.5 88.4 248.0 87.5 240.9 84.6 234.9 79.8 230.4 73.4 navy
text 256.0 7 "spiral" center bold size=7
pline 302.0 73.6 308.0 70.5 314.0 68 320.0 66.1 326.0 64.7 332.0 63.9 338.0 63.6 344.0 63.9 350.0 64.7 356.0 66.1 362.0 68 368.0 70.5 374.0 73.6 thick
pline 310.0 69.6 314.7 67.8 319.3 66.2 324.0 65.1 328.7 64.2 333.3 63.7 338.0 63.6 342.7 63.7 347.3 64.2 352.0 65.1 356.7 66.2 361.3 67.8 366.0 69.6 thick
pline 318.0 65.6 321.3 64.7 324.7 63.9 328.0 63.3 331.3 62.9 334.7 62.6 338.0 62.5 341.3 62.6 344.7 62.9 348.0 63.3 351.3 63.9 354.7 64.7 358.0 65.6 thick
pline 326.0 61.6 328.0 61.3 330.0 61 332.0 60.8 334.0 60.6 336.0 60.5 338.0 60.5 340.0 60.5 342.0 60.6 344.0 60.8 346.0 61 348.0 61.3 350.0 61.6 thick
poly 333.0 45.6 343.0 45.6 343.0 71.6 333.0 71.6 thin fill=grey
text 338.0 7 "leaf" center bold size=7
poly 396.0 43.6 410.0 51.6 430.0 51.6 444.0 43.6 444.0 46.6 430.0 54.6 410.0 54.6 396.0 46.6 thin fill=grey
poly 396.0 59.6 410.0 51.6 430.0 51.6 444.0 59.6 444.0 62.6 430.0 54.6 410.0 54.6 396.0 62.6 thin fill=grey
poly 396.0 75.6 410.0 83.6 430.0 83.6 444.0 75.6 444.0 78.6 430.0 86.6 410.0 86.6 396.0 78.6 thin fill=grey
text 420.0 7 "disc" center bold size=7
:::

| Type | Load | Application |
|---|---|---|
| **Compression spring** (helical, open) | Push | Car suspension, valves, ball pens |
| **Tension spring** (helical, closed, hooks) | Pull | Spring balance, trampoline, brake shoes |
| **Torsion spring** | Twist | Clothes pegs, door hinges, mouse traps |
| **Spiral spring** | Winding | Watches, toys, seat belts |
| **Leaf spring** (steel strips) | Bending | Lorries, railway wagons |
| **Disc spring** (Belleville washer) | Large force, small way | Clutches, bolts, presses |
| **Air spring, rubber spring** | Compression | Buses, machine foundations |

**Materials:** high carbon steel, Cr-V and Si-Mn steel, stainless steel, phosphor bronze, beryllium copper.

# 1.5 Damped Oscillations

In practice a body loses energy by friction or air resistance, so its amplitude becomes smaller. Such oscillations are **damped oscillations**.

Two forces act on the body: the restoring force −kx and the damping force **−r dx/dt** (r = damping constant), which is proportional to the velocity.

m d^{2}x/dt^{2} = −kx − r dx/dt

With **2b = r/m** and **ω^{2} = k/m**:

:::panel
**d^{2}x/dt^{2} + 2b dx/dt + ω^{2}x = 0**
General solution: **x = Ae^{(−b + β)t} + Be^{(−b − β)t}** with **β = √(b^{2} − ω^{2})**
:::

The sign of (b^{2} − ω^{2}) decides the kind of motion.

# 1.6 Types of Damping

:::fig Three types of damping
type: draw
size: 460 122.4
arrow 70 55 370 55 navy
arrow 70 13 70 113 navy
text 374 52.4 "t" left size=7.4
text 75 110.4 "x" left size=7.4
pline 70.0 103 72.0 100.3 74.0 95.6 76.0 89.2 78.0 81.7 80.0 73.4 82.0 64.7 84.0 56.2 86.0 48.1 88.0 40.9 90.0 34.9 92.0 30.2 94.0 27 96.0 25.4 98.0 25.2 100.0 26.5 102.0 29.1 104.0 32.8 106.0 37.2 108.0 42.2 110.0 47.5 112.0 52.8 114.0 57.9 116.0 62.5 118.0 66.4 120.0 69.5 122.0 71.8 124.0 73 126.0 73.4 128.0 72.8 130.0 71.4 132.0 69.4 134.0 66.8 136.0 63.7 138.0 60.5 140.0 57.2 142.0 54.1 144.0 51.2 146.0 48.6 148.0 46.5 150.0 45 152.0 44.1 154.0 43.7 156.0 43.9 158.0 44.6 160.0 45.8 162.0 47.3 164.0 49.1 166.0 51 168.0 53.1 170.0 55 172.0 56.9 174.0 58.5 176.0 59.9 178.0 60.9 180.0 61.6 182.0 61.9 184.0 61.9 186.0 61.6 188.0 60.9 190.0 60 192.0 59 194.0 57.8 196.0 56.5 198.0 55.3 200.0 54.1 202.0 53.1 204.0 52.2 206.0 51.5 208.0 51 210.0 50.8 212.0 50.7 214.0 50.9 216.0 51.2 218.0 51.7 220.0 52.4 222.0 53.1 224.0 53.8 226.0 54.6 228.0 55.3 230.0 56 232.0 56.6 234.0 57 236.0 57.4 238.0 57.6 240.0 57.6 242.0 57.6 244.0 57.4 246.0 57.1 248.0 56.7 250.0 56.3 252.0 55.8 254.0 55.4 256.0 54.9 258.0 54.5 260.0 54.1 262.0 53.8 264.0 53.6 266.0 53.4 268.0 53.4 270.0 53.4 272.0 53.5 274.0 53.7 276.0 53.9 278.0 54.1 280.0 54.4 282.0 54.7 284.0 55 286.0 55.2 288.0 55.5 290.0 55.7 292.0 55.8 294.0 55.9 296.0 56 298.0 56 300.0 55.9 302.0 55.9 304.0 55.7 306.0 55.6 308.0 55.4 310.0 55.2 312.0 55.1 314.0 54.9 316.0 54.7 318.0 54.6 320.0 54.5 322.0 54.4 324.0 54.4 326.0 54.4 328.0 54.4 330.0 54.5 332.0 54.5 334.0 54.6 336.0 54.7 338.0 54.8 340.0 54.9 342.0 55 344.0 55.1 346.0 55.2 348.0 55.3 350.0 55.3 red
pline 70.0 103 78.0 96.9 86.0 91.6 94.0 86.9 102.0 82.9 110.0 79.3 118.0 76.2 126.0 73.5 134.0 71.2 142.0 69.1 150.0 67.3 158.0 65.8 166.0 64.4 174.0 63.2 182.0 62.2 190.0 61.2 198.0 60.4 206.0 59.8 214.0 59.2 222.0 58.6 230.0 58.2 238.0 57.8 246.0 57.4 254.0 57.1 262.0 56.8 270.0 56.6 278.0 56.4 286.0 56.2 294.0 56.1 302.0 55.9 310.0 55.8 318.0 55.7 326.0 55.6 334.0 55.5 342.0 55.5 350.0 55.4 cons
pline 70.0 7 78.0 13.1 86.0 18.4 94.0 23.1 102.0 27.1 110.0 30.7 118.0 33.8 126.0 36.5 134.0 38.8 142.0 40.9 150.0 42.7 158.0 44.2 166.0 45.6 174.0 46.8 182.0 47.8 190.0 48.8 198.0 49.6 206.0 50.2 214.0 50.8 222.0 51.4 230.0 51.8 238.0 52.2 246.0 52.6 254.0 52.9 262.0 53.2 270.0 53.4 278.0 53.6 286.0 53.8 294.0 53.9 302.0 54.1 310.0 54.2 318.0 54.3 326.0 54.4 334.0 54.5 342.0 54.5 350.0 54.6 cons
pline 70.0 103 74.0 101.8 78.0 99 82.0 95.2 86.0 91 90.0 86.8 94.0 82.7 98.0 79 102.0 75.5 106.0 72.5 110.0 69.8 114.0 67.5 118.0 65.5 122.0 63.7 126.0 62.3 130.0 61 134.0 60 138.0 59.1 142.0 58.4 146.0 57.8 150.0 57.3 154.0 56.9 158.0 56.5 162.0 56.3 166.0 56 170.0 55.8 174.0 55.7 178.0 55.6 182.0 55.4 186.0 55.4 190.0 55.3 194.0 55.2 198.0 55.2 202.0 55.2 206.0 55.1 210.0 55.1 214.0 55.1 218.0 55.1 222.0 55.1 226.0 55 230.0 55 234.0 55 238.0 55 242.0 55 246.0 55 250.0 55 254.0 55 258.0 55 262.0 55 266.0 55 270.0 55 274.0 55 278.0 55 282.0 55 286.0 55 290.0 55 294.0 55 298.0 55 302.0 55 306.0 55 310.0 55 314.0 55 318.0 55 322.0 55 326.0 55 330.0 55 334.0 55 338.0 55 342.0 55 346.0 55 350.0 55 blue
pline 70.0 103 74.0 102 78.0 100.1 82.0 97.9 86.0 95.8 90.0 93.6 94.0 91.6 98.0 89.7 102.0 87.9 106.0 86.1 110.0 84.5 114.0 83 118.0 81.5 122.0 80.1 126.0 78.8 130.0 77.5 134.0 76.3 138.0 75.2 142.0 74.2 146.0 73.2 150.0 72.2 154.0 71.3 158.0 70.4 162.0 69.6 166.0 68.9 170.0 68.1 174.0 67.4 178.0 66.8 182.0 66.2 186.0 65.6 190.0 65 194.0 64.5 198.0 64 202.0 63.5 206.0 63.1 210.0 62.7 214.0 62.2 218.0 61.9 222.0 61.5 226.0 61.2 230.0 60.8 234.0 60.5 238.0 60.2 242.0 60 246.0 59.7 250.0 59.5 254.0 59.2 258.0 59 262.0 58.8 266.0 58.6 270.0 58.4 274.0 58.2 278.0 58.1 282.0 57.9 286.0 57.7 290.0 57.6 294.0 57.5 298.0 57.3 302.0 57.2 306.0 57.1 310.0 57 314.0 56.9 318.0 56.8 322.0 56.7 326.0 56.6 330.0 56.5 334.0 56.4 338.0 56.4 342.0 56.3 346.0 56.2 350.0 56.2 gold
line 220 111 236 111 red
text 241 108.4 "underdamped" left size=6.8
line 220 100 236 100 blue
text 241 97.4 "critically damped" left size=6.8
line 220 89 236 89 gold
text 241 86.4 "overdamped" left size=6.8
:::

| | Underdamping | Critical damping | Overdamping |
|---|---|---|---|
| Condition | b^{2} < ω^{2} | b^{2} = ω^{2} | b^{2} > ω^{2} |
| Motion | Oscillates, amplitude falls as e^{−bt} | No oscillation, **fastest return** | No oscillation, slow return |
| Example | Pendulum in air, guitar string | Shock absorber (nearly), pointer meters | Door closer, pendulum in thick oil |

**Underdamping:** x = a e^{−bt} sin(ω′t + φ), where **ω′ = √(ω^{2} − b^{2})** is a little smaller than ω.

- **Logarithmic decrement:** λ = ln(a_{1}/a_{2}) = bT (a_{1}, a_{2} = two amplitudes one period apart).
- **Relaxation time:** time in which the energy falls to 1/e: τ = 1/(2b).
- **Quality factor:** Q = 2π × (energy stored)/(energy lost per period) = ω/(2b). A large Q means small damping.
- **Critical damping constant:** r_{c} = 2√(km).

:::note Example 5 (damped spring)
A mass of 0.25 kg on a spring of 100 N/m has a damping constant of 1.0 kg/s. Which type of damping is it? Find the frequency and the amplitude after 1 s (first amplitude 6.0 cm). Which r gives critical damping?
ω = √(100/0.25) = 20 rad/s, b = r/2m = 1.0/0.50 = 2.0 s^{−1}. b < ω: **underdamped**.
ω′ = √(400 − 4) = 19.9 rad/s, f = **3.17 Hz**. Amplitude = 6.0 × e^{−2} = **0.81 cm**.
r_{c} = 2√(km) = 2√(100 × 0.25) = **10 kg/s**.
:::

# 1.7 Engineering Applications of Damped Oscillations

:::fig Use of damping in engineering
type: draw
size: 460 121.6
circle 70.0 103.6 4.0 thin fill=grey
circle 70.0 29.6 4.0 thin fill=grey
poly 63 33.6 77 33.6 77 69.6 63 69.6 thin fill=blue
poly 68 65.6 72 65.6 72 99.6 68 99.6 thin fill=grey
poly 64 59.6 76 59.6 76 65.6 64 65.6 thin fill=cream
poly 52 89.6 88 89.6 88 93.6 52 93.6 thin fill=grey
poly 52 37.6 88 37.6 88 41.6 52 41.6 thin fill=grey
pline 85.0 89.6 55.0 81.6 85.0 73.6 55.0 65.6 85.0 57.6 55.0 49.6 85.0 41.6 navy
text 70 9 "shock absorber" center bold size=7
line 74 51.6 108 43.6 thin
dot 74.0 51.6
text 111 41 "oil" left size=6.8
line 83 73.6 108 79.6 thin
dot 83.0 73.6
text 111 77 "spring" left size=6.8
poly 210 25.6 250 25.6 250 115.6 210 115.6 thin fill=white
poly 204 19.6 256 19.6 256 25.6 204 25.6 thin fill=grey
line 210 40.6 250 40.6 cons
line 210 55.6 250 55.6 cons
line 210 70.6 250 70.6 cons
line 210 85.6 250 85.6 cons
line 210 100.6 250 100.6 cons
line 230 115.6 230 101.6 thick
circle 230.0 95.6 6.0 thin fill=cream
line 234 95.6 272 107.6 thin
dot 234.0 95.6
text 275 105 "tuned mass" left size=6.8
arrow 186 63.6 206 63.6 red
text 182 61 "wind" right size=6.8
text 230 7 "tall building" center bold size=7
poly 354 65.6 426 65.6 426 97.6 354 97.6 thin fill=blue
text 390 79 "machine" center size=7
poly 344 23.6 436 23.6 436 31.6 344 31.6 thin fill=grey
pline 366.0 65.6 366.0 62.6 372.0 59.8 360.0 54.2 372.0 48.6 360.0 43 372.0 37.4 366.0 34.6 366.0 31.6 navy
pline 414.0 65.6 414.0 62.6 420.0 59.8 408.0 54.2 420.0 48.6 408.0 43 420.0 37.4 414.0 34.6 414.0 31.6 navy
poly 385 31.6 395 31.6 395 49.6 385 49.6 thin fill=cream
poly 388 49.6 392 49.6 392 65.6 388 65.6 thin fill=grey
text 390 7 "machine foundation" center bold size=7
:::

- **Shock absorber of a vehicle:** a piston moves in oil. It changes the energy of the bounce into heat. Damping a little below the critical value gives comfort and safety.
- **Door closer:** overdamped, so the door closes slowly without a bang.
- **Measuring instruments:** the pointer of a meter is nearly critically damped (dead beat), so it can be read quickly.
- **Buildings and bridges:** viscous dampers and **tuned mass dampers** reduce vibrations by wind and earthquakes (Taipei 101: a ball of 660 t).
- **Machine foundations:** rubber and springs keep vibrations away from the floor.
- **Electrical circuits:** the resistance damps the oscillations in LCR circuits.

# 1.8 Forced Oscillations

When a body is driven by an **external periodic force**, it finally oscillates with the **frequency of this force**, not with its own. These are **forced oscillations**. Examples: loudspeaker cone, a bridge under marching soldiers, a building in an earthquake.

**Derivation.** Three forces act on the body: restoring force −kx, damping force −r dx/dt and the external force F sin pt (p = angular frequency of the force).

m d^{2}x/dt^{2} = −kx − r dx/dt + F sin pt

Divide by m and write 2b = r/m, ω^{2} = k/m:

d^{2}x/dt^{2} + 2b dx/dt + ω^{2}x = (F/m) sin pt ... (1)

In the steady state the body has the frequency of the force but lags behind it: x = a sin(pt − α) ... (2)

Then dx/dt = ap cos(pt − α) and d^{2}x/dt^{2} = −ap^{2} sin(pt − α).

The right side is written as (F/m) sin[(pt − α) + α] = (F/m)[sin(pt − α) cos α + cos(pt − α) sin α].

Put all this into (1) and compare the coefficients of sin(pt − α) and cos(pt − α):

a(ω^{2} − p^{2}) = (F/m) cos α ... (3)

2bap = (F/m) sin α ... (4)

Square and add (3) and (4): a^{2}[(ω^{2} − p^{2})^{2} + 4b^{2}p^{2}] = (F/m)^{2}. Divide (4) by (3) for the phase:

:::panel
**Amplitude: a = (F/m)/√[(ω^{2} − p^{2})^{2} + 4b^{2}p^{2}]**
**Phase: tan α = 2bp/(ω^{2} − p^{2})**
:::

| Case | Amplitude | Phase α | Controlled by |
|---|---|---|---|
| p ≪ ω | F/(mω^{2}) = F/k | About 0 | **Stiffness** |
| p = ω | F/(2bmω) = F/(rω) | 90° | **Damping** (resonance) |
| p ≫ ω | F/(mp^{2}) | About 180° | **Mass** |

# 1.9 Resonance and Sharpness of Resonance

**Resonance** is the state in which the **frequency of the external force is equal to the natural frequency** of the body. The amplitude becomes very large.

The amplitude is largest when (ω^{2} − p^{2})^{2} + 4b^{2}p^{2} is smallest. This gives **p = √(ω^{2} − 2b^{2})**. For small damping it is p = ω, and:

:::panel
**a_{max} = F/(2bm√(ω^{2} − b^{2})) ≈ F/(2bmω)**
:::

:::fig Amplitude and phase of forced oscillations
type: draw
size: 460 136
arrow 56 19.6 226 19.6 navy
arrow 56 19.6 56 119.6 navy
text 230 17 "p" left size=7.4
text 56 124 "amplitude a" center size=7
pline 56.0 30.6 57.6 30.6 59.2 30.6 60.8 30.6 62.4 30.7 64.0 30.7 65.6 30.8 67.2 30.8 68.8 30.9 70.4 31 72.0 31.1 73.6 31.2 75.2 31.3 76.8 31.4 78.4 31.5 80.0 31.7 81.6 31.8 83.2 32 84.8 32.2 86.4 32.4 88.0 32.7 89.6 32.9 91.2 33.2 92.8 33.5 94.4 33.9 96.0 34.2 97.6 34.6 99.2 35.1 100.8 35.5 102.4 36.1 104.0 36.7 105.6 37.3 107.2 38.1 108.8 38.9 110.4 39.8 112.0 40.9 113.6 42.1 115.2 43.5 116.8 45.1 118.4 46.9 120.0 49.1 121.6 51.8 123.2 54.9 124.8 58.9 126.4 63.8 128.0 69.9 129.6 77.8 131.2 87.5 132.8 98.5 134.4 108.2 136.0 111.3 137.6 104.9 139.2 93.4 140.8 81.6 142.4 71.8 144.0 63.9 145.6 57.8 147.2 53 148.8 49.1 150.4 46 152.0 43.4 153.6 41.2 155.2 39.3 156.8 37.7 158.4 36.4 160.0 35.1 161.6 34.1 163.2 33.2 164.8 32.3 166.4 31.6 168.0 30.9 169.6 30.3 171.2 29.7 172.8 29.2 174.4 28.7 176.0 28.3 177.6 27.9 179.2 27.5 180.8 27.2 182.4 26.9 184.0 26.6 185.6 26.3 187.2 26.1 188.8 25.8 190.4 25.6 192.0 25.4 193.6 25.2 195.2 25 196.8 24.8 198.4 24.6 200.0 24.5 201.6 24.3 203.2 24.2 204.8 24.1 206.4 23.9 208.0 23.8 209.6 23.7 211.2 23.6 212.8 23.5 214.4 23.4 216.0 23.3 red
pline 56.0 30.6 57.6 30.6 59.2 30.6 60.8 30.6 62.4 30.7 64.0 30.7 65.6 30.8 67.2 30.8 68.8 30.9 70.4 31 72.0 31 73.6 31.1 75.2 31.2 76.8 31.4 78.4 31.5 80.0 31.6 81.6 31.8 83.2 32 84.8 32.1 86.4 32.3 88.0 32.6 89.6 32.8 91.2 33.1 92.8 33.3 94.4 33.6 96.0 34 97.6 34.3 99.2 34.7 100.8 35.2 102.4 35.6 104.0 36.1 105.6 36.7 107.2 37.3 108.8 38 110.4 38.7 112.0 39.5 113.6 40.4 115.2 41.4 116.8 42.5 118.4 43.7 120.0 45 121.6 46.5 123.2 48 124.8 49.6 126.4 51.3 128.0 52.9 129.6 54.4 131.2 55.7 132.8 56.5 134.4 56.7 136.0 56.3 137.6 55.2 139.2 53.7 140.8 51.8 142.4 49.8 144.0 47.7 145.6 45.7 147.2 43.8 148.8 42 150.4 40.4 152.0 38.9 153.6 37.6 155.2 36.4 156.8 35.3 158.4 34.4 160.0 33.5 161.6 32.7 163.2 31.9 164.8 31.3 166.4 30.7 168.0 30.1 169.6 29.6 171.2 29.1 172.8 28.7 174.4 28.3 176.0 27.9 177.6 27.5 179.2 27.2 180.8 26.9 182.4 26.6 184.0 26.3 185.6 26.1 187.2 25.9 188.8 25.6 190.4 25.4 192.0 25.2 193.6 25 195.2 24.9 196.8 24.7 198.4 24.5 200.0 24.4 201.6 24.2 203.2 24.1 204.8 24 206.4 23.8 208.0 23.7 209.6 23.6 211.2 23.5 212.8 23.4 214.4 23.3 216.0 23.2 blue
pline 56.0 30.6 57.6 30.6 59.2 30.6 60.8 30.6 62.4 30.7 64.0 30.7 65.6 30.7 67.2 30.8 68.8 30.8 70.4 30.9 72.0 30.9 73.6 31 75.2 31.1 76.8 31.2 78.4 31.3 80.0 31.4 81.6 31.5 83.2 31.6 84.8 31.7 86.4 31.9 88.0 32 89.6 32.2 91.2 32.3 92.8 32.5 94.4 32.7 96.0 32.9 97.6 33.1 99.2 33.3 100.8 33.5 102.4 33.7 104.0 34 105.6 34.2 107.2 34.4 108.8 34.7 110.4 34.9 112.0 35.2 113.6 35.4 115.2 35.6 116.8 35.8 118.4 36 120.0 36.1 121.6 36.2 123.2 36.3 124.8 36.4 126.4 36.4 128.0 36.3 129.6 36.2 131.2 36.1 132.8 35.9 134.4 35.6 136.0 35.3 137.6 35 139.2 34.6 140.8 34.2 142.4 33.8 144.0 33.4 145.6 32.9 147.2 32.5 148.8 32.1 150.4 31.6 152.0 31.2 153.6 30.8 155.2 30.4 156.8 30 158.4 29.6 160.0 29.2 161.6 28.9 163.2 28.5 164.8 28.2 166.4 27.9 168.0 27.6 169.6 27.3 171.2 27.1 172.8 26.8 174.4 26.6 176.0 26.3 177.6 26.1 179.2 25.9 180.8 25.7 182.4 25.5 184.0 25.3 185.6 25.2 187.2 25 188.8 24.8 190.4 24.7 192.0 24.5 193.6 24.4 195.2 24.3 196.8 24.1 198.4 24 200.0 23.9 201.6 23.8 203.2 23.7 204.8 23.6 206.4 23.5 208.0 23.4 209.6 23.3 211.2 23.2 212.8 23.1 214.4 23 216.0 22.9 gold
line 136 19.6 136 115.6 cons
text 136 7 "p = ω" center size=7
line 138 101.6 164 111.6 thin
dot 138.0 101.6
text 167 109 "small damping" left size=6.8
text 156 69 "medium" left size=6.8
line 154 69.6 143 53.6 thin
text 184 35 "large" left size=6.8
arrow 300 19.6 430 19.6 navy
arrow 300 19.6 300 119.6 navy
text 434 17 "p" left size=7.4
text 300 124 "phase α" center size=7
pline 300.0 19.6 302.0 19.7 304.0 19.8 306.0 19.9 308.0 20 310.0 20.1 312.0 20.2 314.0 20.3 316.0 20.4 318.0 20.5 320.0 20.6 322.0 20.7 324.0 20.9 326.0 21 328.0 21.2 330.0 21.4 332.0 21.6 334.0 21.8 336.0 22.1 338.0 22.4 340.0 22.8 342.0 23.2 344.0 23.8 346.0 24.5 348.0 25.4 350.0 26.7 352.0 28.6 354.0 31.4 356.0 36.4 358.0 45.7 360.0 61.6 362.0 77.1 364.0 86 366.0 90.7 368.0 93.5 370.0 95.2 372.0 96.5 374.0 97.4 376.0 98.1 378.0 98.6 380.0 99.1 382.0 99.4 384.0 99.7 386.0 100 388.0 100.2 390.0 100.4 392.0 100.6 394.0 100.7 396.0 100.9 398.0 101 400.0 101.1 402.0 101.2 404.0 101.3 406.0 101.4 408.0 101.5 410.0 101.5 412.0 101.6 414.0 101.7 416.0 101.7 418.0 101.8 420.0 101.8 red
pline 300.0 19.6 302.0 20.1 304.0 20.7 306.0 21.2 308.0 21.8 310.0 22.3 312.0 22.9 314.0 23.5 316.0 24.2 318.0 24.8 320.0 25.5 322.0 26.3 324.0 27 326.0 27.9 328.0 28.8 330.0 29.8 332.0 30.8 334.0 32 336.0 33.3 338.0 34.7 340.0 36.3 342.0 38 344.0 39.9 346.0 42.1 348.0 44.4 350.0 46.9 352.0 49.7 354.0 52.6 356.0 55.6 358.0 58.6 360.0 61.6 362.0 64.5 364.0 67.3 366.0 69.8 368.0 72.2 370.0 74.3 372.0 76.3 374.0 78 376.0 79.6 378.0 81 380.0 82.2 382.0 83.4 384.0 84.4 386.0 85.3 388.0 86.1 390.0 86.9 392.0 87.6 394.0 88.3 396.0 88.8 398.0 89.4 400.0 89.9 402.0 90.4 404.0 90.8 406.0 91.2 408.0 91.6 410.0 91.9 412.0 92.3 414.0 92.6 416.0 92.9 418.0 93.2 420.0 93.4 gold
line 297 61.6 300 61.6 thin
text 294 59 "90°" right size=6.8
line 297 103.6 300 103.6 thin
text 294 101 "180°" right size=6.8
line 360 19.6 360 109.6 cons
text 360 7 "p = ω" center size=7
line 300 103.6 420 103.6 cons
:::

**Sharpness of resonance** tells how quickly the amplitude falls when the driving frequency moves away from resonance.

- **Small damping:** high and narrow curve, **sharp** resonance.
- **Large damping:** low and flat curve.
- Measure: quality factor **Q = ω/(2b) = f_{0}/Δf** (Δf = width at 1/√2 of the largest amplitude).

| Resonance is useful | Resonance is dangerous |
|---|---|
| Tuning of a radio, musical instruments | Soldiers break step on a bridge |
| MRI, microwave oven | Tacoma Narrows bridge (1940) |
| Ultrasonic cleaning, quartz watch | Machines at their critical speed |
| Tuning fork with sound box | Buildings in earthquakes |

:::note Example 6 (forced oscillation)
A mass of 0.50 kg on a spring of 450 N/m has a damping constant of 1.5 kg/s. A force of amplitude 3.0 N acts on it. Find the static deflection, the amplitude at resonance and the quality factor.
ω = √(450/0.50) = 30 rad/s; b = 1.5/(2 × 0.50) = 1.5 s^{−1}.
Static deflection = F/k = 3.0/450 = **6.7 mm**.
At resonance a = F/(rω) = 3.0/(1.5 × 30) = **66.7 mm**. Q = ω/2b = 30/3 = **10**: the amplitude is 10 times the static value.
:::

# 1.10 Resonance in LCR Circuits

A circuit with inductance L, capacitance C and resistance R behaves exactly like a mass on a spring with damping.

| Mechanical | Electrical |
|---|---|
| Displacement x | Charge q |
| Velocity v | Current I |
| Mass m | Inductance L |
| Stiffness k | 1/C |
| Damping constant r | Resistance R |
| Force F sin pt | Voltage V sin pt |
| ω = √(k/m) | ω = 1/√(LC) |

:::fig Resonance in a series LCR circuit
type: draw
size: 460 130
pline 50 93.6 50 70.6 navy
pline 50 52.6 50 29.6 navy
circle 50 61.6 9 fill=white
pline 45.0 61.6 45.6 62.7 46.2 63.7 46.9 64.4 47.5 64.6 48.1 64.4 48.8 63.7 49.4 62.7 50.0 61.6 50.6 60.5 51.2 59.5 51.9 58.8 52.5 58.6 53.1 58.8 53.8 59.5 54.4 60.5 55.0 61.6 navy
text 43.6 71.6 "+" center bold size=7.6
text 64 59 "V" left size=7.2
pline 50.0 93.6 67.0 93.6 69.2 97.2 73.5 90 77.8 97.2 82.2 90 86.5 97.2 90.8 90 93.0 93.6 110.0 93.6 navy
text 80 101 "R" center size=7.2
pline 110 93.6 131 93.6 131 93.6 131.5 95.8 132.8 97.4 134.5 98 136.2 97.4 137.5 95.8 138 93.6 138 93.6 138.5 95.8 139.8 97.4 141.5 98 143.2 97.4 144.5 95.8 145 93.6 145 93.6 145.5 95.8 146.8 97.4 148.5 98 150.2 97.4 151.5 95.8 152 93.6 152 93.6 152.5 95.8 153.8 97.4 155.5 98 157.2 97.4 158.5 95.8 159 93.6 180 93.6 navy
text 145 102 "L" center size=7.2
pline 180 93.6 180 63.6 navy
pline 180 59.6 180 29.6 navy
pline 172 63.6 188 63.6 thick
pline 172 59.6 188 59.6 thick
text 196 59 "C" left size=7.2
pline 50 29.6 180 29.6 navy
text 115 7 "series circuit" center bold size=7
arrow 270 29.6 420 29.6 navy
arrow 270 29.6 270 113.6 navy
text 424 27 "f" left size=7.4
text 270 118 "current I" center size=7
pline 280.0 32.1 281.0 32.3 282.0 32.4 283.0 32.6 284.0 32.7 285.0 32.9 286.0 33 287.0 33.2 288.0 33.4 289.0 33.5 290.0 33.7 291.0 33.9 292.0 34.1 293.0 34.3 294.0 34.5 295.0 34.7 296.0 34.9 297.0 35.1 298.0 35.4 299.0 35.6 300.0 35.9 301.0 36.1 302.0 36.4 303.0 36.7 304.0 37 305.0 37.3 306.0 37.6 307.0 38 308.0 38.4 309.0 38.8 310.0 39.2 311.0 39.6 312.0 40.1 313.0 40.6 314.0 41.1 315.0 41.7 316.0 42.3 317.0 43 318.0 43.7 319.0 44.5 320.0 45.3 321.0 46.2 322.0 47.2 323.0 48.3 324.0 49.6 325.0 50.9 326.0 52.4 327.0 54.1 328.0 56.1 329.0 58.2 330.0 60.7 331.0 63.4 332.0 66.6 333.0 70.2 334.0 74.2 335.0 78.6 336.0 83.2 337.0 87.8 338.0 91.8 339.0 94.6 340.0 95.6 341.0 94.6 342.0 92 343.0 88.3 344.0 84.1 345.0 79.9 346.0 76 347.0 72.4 348.0 69.1 349.0 66.3 350.0 63.8 351.0 61.5 352.0 59.6 353.0 57.8 354.0 56.2 355.0 54.8 356.0 53.6 357.0 52.4 358.0 51.4 359.0 50.4 360.0 49.6 361.0 48.8 362.0 48 363.0 47.4 364.0 46.8 365.0 46.2 366.0 45.6 367.0 45.1 368.0 44.7 369.0 44.2 370.0 43.8 371.0 43.4 372.0 43.1 373.0 42.7 374.0 42.4 375.0 42.1 376.0 41.8 377.0 41.5 378.0 41.2 379.0 41 380.0 40.8 381.0 40.5 382.0 40.3 383.0 40.1 384.0 39.9 385.0 39.7 386.0 39.5 387.0 39.3 388.0 39.2 389.0 39 390.0 38.8 391.0 38.7 392.0 38.5 393.0 38.4 394.0 38.3 395.0 38.1 396.0 38 397.0 37.9 398.0 37.8 399.0 37.7 400.0 37.5 401.0 37.4 402.0 37.3 403.0 37.2 404.0 37.1 405.0 37 406.0 36.9 407.0 36.8 408.0 36.8 409.0 36.7 410.0 36.6 red
pline 280.0 32.9 281.0 33.1 282.0 33.3 283.0 33.5 284.0 33.7 285.0 33.9 286.0 34.1 287.0 34.3 288.0 34.5 289.0 34.7 290.0 35 291.0 35.2 292.0 35.4 293.0 35.7 294.0 35.9 295.0 36.2 296.0 36.5 297.0 36.7 298.0 37 299.0 37.3 300.0 37.6 301.0 37.9 302.0 38.3 303.0 38.6 304.0 39 305.0 39.3 306.0 39.7 307.0 40.1 308.0 40.5 309.0 40.9 310.0 41.4 311.0 41.9 312.0 42.3 313.0 42.8 314.0 43.4 315.0 43.9 316.0 44.5 317.0 45.1 318.0 45.7 319.0 46.4 320.0 47 321.0 47.7 322.0 48.5 323.0 49.2 324.0 50 325.0 50.8 326.0 51.6 327.0 52.4 328.0 53.2 329.0 54 330.0 54.8 331.0 55.6 332.0 56.4 333.0 57.1 334.0 57.7 335.0 58.3 336.0 58.7 337.0 59.1 338.0 59.4 339.0 59.5 340.0 59.6 341.0 59.5 342.0 59.4 343.0 59.1 344.0 58.8 345.0 58.4 346.0 57.9 347.0 57.4 348.0 56.9 349.0 56.3 350.0 55.7 351.0 55.1 352.0 54.5 353.0 53.9 354.0 53.3 355.0 52.7 356.0 52.1 357.0 51.6 358.0 51 359.0 50.5 360.0 50 361.0 49.5 362.0 49 363.0 48.6 364.0 48.1 365.0 47.7 366.0 47.3 367.0 46.9 368.0 46.5 369.0 46.2 370.0 45.8 371.0 45.5 372.0 45.2 373.0 44.9 374.0 44.6 375.0 44.3 376.0 44 377.0 43.8 378.0 43.5 379.0 43.3 380.0 43 381.0 42.8 382.0 42.6 383.0 42.4 384.0 42.1 385.0 41.9 386.0 41.8 387.0 41.6 388.0 41.4 389.0 41.2 390.0 41 391.0 40.9 392.0 40.7 393.0 40.6 394.0 40.4 395.0 40.3 396.0 40.1 397.0 40 398.0 39.9 399.0 39.7 400.0 39.6 401.0 39.5 402.0 39.4 403.0 39.2 404.0 39.1 405.0 39 406.0 38.9 407.0 38.8 408.0 38.7 409.0 38.6 410.0 38.5 blue
line 340 29.6 340 99.6 cons
text 340 17 "f_{0}" center size=7.4
line 343 87.6 366 99.6 thin
dot 343.0 87.6
text 369 97 "small R" left size=6.8
line 358 51.6 378 67.6 thin
dot 358.0 51.6
text 381 65 "large R" left size=6.8
:::

- **Series resonance:** X_{L} = X_{C}. The impedance is smallest (Z = R), and the **current is largest**. The circuit is an **acceptor**: it takes one frequency.
- **Parallel resonance:** the impedance is largest and the **current from the source is smallest**. The circuit is a **rejector**: it blocks one frequency.

:::panel
**f_{0} = 1/(2π√(LC))**, Q = (1/R)√(L/C), bandwidth Δf = f_{0}/Q = R/(2πL)
:::

**Uses:** tuning of radio and TV, filters, oscillators, induction heating, metal detectors.

:::note Example 7 (series LCR circuit)
L = 10 mH, C = 0.10 μF, R = 20 Ω. Find the resonance frequency, the quality factor and the bandwidth.
f_{0} = 1/(2π√(10^{−2} × 10^{−7})) = 1/(2π × 3.162 × 10^{−5}) = **5.03 kHz**.
Q = (1/20)√(10^{−2}/10^{−7}) = 316.2/20 = **15.8**. Δf = 5033/15.8 = **318 Hz**.
:::

# 1.11 Practice (with answers)

:::panel
1. A spring is stretched by 4 cm by a force of 20 N. Find k. (**500 N/m**)
2. Four equal springs of 800 N/m are in series. Find the stiffness. (**200 N/m**)
3. Where is the velocity largest in SHM? (**at the mean position**)
4. k is made four times larger. How does the period change? (**it becomes half**)
5. Which damping brings the body back in the shortest time? (**critical damping**)
6. The amplitude falls from 10 cm to 8 cm in one period. Find the logarithmic decrement. (**0.223**)
7. What is the phase difference between force and displacement at resonance? (**90°**)
8. ω = 200 rad/s, b = 5 s^{−1}. Find Q. (**20**)
9. How does the resonance curve change with more damping? (**lower and flatter**)
10. L = 1 mH, C = 1 μF. Find f_{0}. (**5.03 kHz**)
:::

# 1.12 Quick Revision

:::panel
**SHM:** F = −kx, d^{2}x/dt^{2} + ω^{2}x = 0, x = a sin(ωt + φ), T = 2π√(m/k), E = ½ka^{2}.
**Springs:** k = F/x. Series 1/k_{s} = 1/k_{1} + 1/k_{2}; parallel k_{p} = k_{1} + k_{2}.
**Damped:** d^{2}x/dt^{2} + 2b dx/dt + ω^{2}x = 0; under b < ω, critical b = ω, over b > ω.
**Forced:** a = (F/m)/√[(ω^{2} − p^{2})^{2} + 4b^{2}p^{2}], tan α = 2bp/(ω^{2} − p^{2}).
**Resonance:** p = ω, a_{max} = F/(2bmω), Q = ω/2b. Small damping: sharp.
**LCR:** f_{0} = 1/(2π√(LC)); series: largest current; parallel: smallest current.
:::

# 1.13 Important Exam Questions

:::panel
1. Define SHM. Derive the differential equation of SHM and write its solution.
2. What is the stiffness factor of a spring? State its physical significance.
3. Derive the expressions for the stiffness of springs in series and in parallel.
4. Explain the types of springs and their applications.
5. Give the theory of damped oscillations. Explain the three types of damping with a graph.
6. Explain the engineering applications of damped oscillations.
7. What are forced oscillations? Derive the expressions for the amplitude and the phase.
8. What is resonance? Explain the sharpness of resonance and the effect of damping.
9. Explain resonance in LCR circuits. Compare electrical and mechanical oscillations.
10. Numericals: period, stiffness of combined springs, damping, resonance amplitude, quality factor.
:::
