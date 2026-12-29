---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 3
title: Performance of Three-Phase Induction Motor
syllabus: Phasor diagram of induction motor on no load and on load, equivalent circuit, losses, efficiency, no-load and blocked rotor tests, performance of the motor from the equivalent circuit. Cogging and crawling. High torque rotors: double cage and deep rotor bars. Induction motor working as induction generator, construction and working of doubly fed induction generator. (Texts: D. P. Kothari and I. J. Nagrath, Electric Machines; Ashfaq Husain, Electric Machines)
---

# 3.1 Phasor Diagrams

An induction motor is like a transformer with a rotating secondary. So its phasor diagram is similar.

:::fig Phasor diagrams of an induction motor
type: draw
size: 460 179.2
arrow 60 73 122 73 gold
text 129 70.4 "flux" left bold size=7.4
arrow 60 73 60 125 navy
text 60 129.4 "V1 ≈ −E1" center bold size=7.4
arrow 60 73 60 33 navy
text 60 23.4 "E2" center bold size=7.4
arrow 60 73 101.8 86.6 red
text 108.5 86.2 "I0" left bold size=7.4
pline 101.8 73 101.8 86.6 60 86.6 hidden
text 54 83 "Iw" right size=7.2
text 82 63 "Im" center size=7.2
pline 60 91 61.6 90.9 63.1 90.7 64.7 90.4 66.2 89.9 67.6 89.3 69 88.6 70.3 87.7 71.6 86.8 72.7 85.7 73.8 84.6 74.7 83.3 75.6 82 76.3 80.6 thin
arrow 76.3 80.6 76.9 79.2 thin
text 82 93 "φ0" center size=7.2
text 84 7 "(a) No load" center bold size=7.6
arrow 270 73 340 73 gold
text 347 70.4 "flux" left bold size=7.4
arrow 270 73 270 135 navy
text 260 104.1 "−E1" right bold size=7.4
arrow 270 73 270 29.6 navy
text 276 27.6 "E2" left bold size=7.4
arrow 270 73 251.3 26.6 red
text 247.3 24.6 "I2" right bold size=7.4
arrow 270 73 288.7 119.4 red
text 291.7 122.4 "I2'" left bold size=7.4
arrow 270 73 291.3 78.3 red
text 295.3 77.3 "I0" left bold size=7.4
arrow 270 73 310.1 124.7 blue
text 314.1 121.7 "I1" left bold size=7.4
pline 288.7 119.4 310.1 124.7 291.3 78.3 hidden
arrow 270 135 278.8 146.4 thin
arrow 278.8 146.4 257.1 163.2 thin
arrow 270 73 257.1 163.2 navy
text 254.1 167.2 "V1" center bold size=7.4
text 283.8 143.4 "I1R1" left size=7
text 274 157.8 "I1X1" left size=7
text 290 7 "(b) On load" center bold size=7.6
:::

**On no load**

- The flux φ is common to the stator and the rotor, so it is taken as the reference.
- E_{1} and E_{2} lag the flux by 90°. The supply voltage V_{1} is nearly equal and opposite to E_{1}.
- The motor takes the no-load current I_{0}. It has two parts:
  - I_{m} = I_{0} sin φ_{0}, in phase with the flux: the **magnetising current**
  - I_{w} = I_{0} cos φ_{0}, in phase with V_{1}: it supplies the iron, friction and small copper losses
- I_{0} is 25 to 40% of the full-load current, much more than in a transformer (2 to 5%), because of the **air gap**. So the no-load power factor is only 0.1 to 0.2 lagging.

**On load**

1. The rotor EMF at the slip s is sE_{2}. It sends the current I_{2} through the impedance R_{2} + jsX_{2}. I_{2} lags E_{2} by φ_{2}, where tan φ_{2} = sX_{2}/R_{2}.
2. The rotor MMF is balanced by an extra stator current I_{2}′ = KI_{2}, opposite to I_{2}. K is the ratio of the rotor to the stator turns.
3. The stator current is the phasor sum **I_{1} = I_{0} + I_{2}′**.
4. The applied voltage has to balance the back EMF and the drops in the stator: **V_{1} = −E_{1} + I_{1}(R_{1} + jX_{1})**
5. The angle between V_{1} and I_{1} is φ_{1}. As the load rises, I_{2}′ becomes large beside I_{0}, so the power factor improves to 0.8–0.9 at full load.

**Rotor voltage equation:** sE_{2} = I_{2}(R_{2} + jsX_{2}), and dividing by s, **E_{2} = I_{2}(R_{2}/s + jX_{2})**. This form is used for the equivalent circuit.

**Comparison with a transformer.** The induction motor has an air gap, so its magnetising current is 25 to 40% of the full-load current. In a transformer it is only 2 to 5%. So the no-load power factor of the motor is low, about 0.1 to 0.3. It rises to about 0.85 at full load. A motor should therefore not be run for a long time on a very small load.

# 3.2 Equivalent Circuit and Performance

**Rotor circuit**

At slip s the rotor current per phase is

I_{2} = sE_{2}/√(R_{2}² + (sX_{2})²)

Divide the numerator and the denominator by s:

I_{2} = E_{2}/√((R_{2}/s)² + X_{2}²)

So the running rotor can be replaced by a **stationary** rotor with the fixed EMF E_{2}, the reactance X_{2} and the resistance R_{2}/s. This resistance has two parts:

**R_{2}/s = R_{2} + R_{2}(1 − s)/s**

- R_{2} is the rotor resistance; its loss I_{2}²R_{2} is the rotor copper loss.
- **R_{L} = R_{2}(1 − s)/s** is the electrical equivalent of the mechanical load. The power in it is the mechanical power developed.

**Referred to the stator**

If K = E_{2}/E_{1} is the transformation ratio,

E_{2}′ = E_{1}, I_{2}′ = KI_{2}, R_{2}′ = R_{2}/K², X_{2}′ = X_{2}/K², R_{L}′ = R_{2}′(1 − s)/s

:::fig Exact equivalent circuit of one phase, referred to the stator
type: draw
size: 460 94
circle 80 71 2 fill=white
circle 80 9 2 fill=white
text 74 37 "V1" right bold size=7.6
pline 82 71 94 71
pline 94 71 103 71
pline 125 71 134 71
poly 103 67 125 67 125 75 103 75 thin fill=cream
text 114 78.4 "R1" center size=7.2
pline 134 71 142 71 142 71 142.5 73.2 143.8 74.8 145.5 75.4 147.2 74.8 148.5 73.2 149 71 149 71 149.5 73.2 150.8 74.8 152.5 75.4 154.2 74.8 155.5 73.2 156 71 156 71 156.5 73.2 157.8 74.8 159.5 75.4 161.2 74.8 162.5 73.2 163 71 163 71 163.5 73.2 164.8 74.8 166.5 75.4 168.2 74.8 169.5 73.2 170 71 178 71
text 156 78.4 "X1" center size=7.2
pline 178 71 192 71
pline 192 71 192 63 178 63 206 63
pline 178 63 178 51
pline 178 29 178 17
poly 174 51 174 29 182 29 182 51 thin fill=cream
text 170 37.4 "R0" right size=7.2
pline 206 63 206 52 206 52 207.9 51.6 209.2 50.5 209.8 49 209.2 47.5 207.9 46.4 206 46 206 46 207.9 45.6 209.2 44.5 209.8 43 209.2 41.5 207.9 40.4 206 40 206 40 207.9 39.6 209.2 38.5 209.8 37 209.2 35.5 207.9 34.4 206 34 206 34 207.9 33.6 209.2 32.5 209.8 31 209.2 29.5 207.9 28.4 206 28 206 17
text 216 37.4 "X0" left size=7.2
pline 178 17 206 17
pline 192 17 192 9
dot 192 71
dot 192 9
pline 192 71 212 71
pline 212 71 221 71
pline 243 71 252 71
poly 221 67 243 67 243 75 221 75 thin fill=cream
text 232 78.4 "R2'" center size=7.2
pline 252 71 260 71 260 71 260.5 73.2 261.8 74.8 263.5 75.4 265.2 74.8 266.5 73.2 267 71 267 71 267.5 73.2 268.8 74.8 270.5 75.4 272.2 74.8 273.5 73.2 274 71 274 71 274.5 73.2 275.8 74.8 277.5 75.4 279.2 74.8 280.5 73.2 281 71 281 71 281.5 73.2 282.8 74.8 284.5 75.4 286.2 74.8 287.5 73.2 288 71 296 71
text 274 78.4 "X2'" center size=7.2
pline 296 71 314 71
pline 314 71 314 51
pline 314 29 314 9
poly 310 51 310 29 318 29 318 51 thin fill=cream
text 305 37.4 "R2' (1 − s)/s" right size=7.2
pline 314 9 82 9
arrow 86 77 100 77 red
text 92 81 "I1" center size=7.2
arrow 196 78 208 78 red
text 200 82 "I2'" center size=7.2
:::

R_{0} carries the active part and X_{0} the magnetising part of the no-load current.

**Approximate equivalent circuit**

The shunt branch is moved to the supply side. Then R_{01} = R_{1} + R_{2}′ and X_{01} = X_{1} + X_{2}′.

:::fig Approximate equivalent circuit
type: draw
size: 460 94
circle 120 71 2 fill=white
circle 120 9 2 fill=white
text 114 37 "V1" right bold size=7.6
pline 122 71 154 71
pline 154 71 154 63 140 63 168 63
pline 140 63 140 51
pline 140 29 140 17
poly 136 51 136 29 144 29 144 51 thin fill=cream
text 132 37.4 "R0" right size=7.2
pline 168 63 168 52 168 52 169.9 51.6 171.2 50.5 171.8 49 171.2 47.5 169.9 46.4 168 46 168 46 169.9 45.6 171.2 44.5 171.8 43 171.2 41.5 169.9 40.4 168 40 168 40 169.9 39.6 171.2 38.5 171.8 37 171.2 35.5 169.9 34.4 168 34 168 34 169.9 33.6 171.2 32.5 171.8 31 171.2 29.5 169.9 28.4 168 28 168 17
text 178 37.4 "X0" left size=7.2
pline 140 17 168 17
pline 154 17 154 9
dot 154 71
dot 154 9
pline 154 71 174 71
pline 174 71 186 71
pline 208 71 220 71
poly 186 67 208 67 208 75 186 75 thin fill=cream
text 197 78.4 "R1 + R2'" center size=7.2
pline 220 71 231 71 231 71 231.5 73.2 232.8 74.8 234.5 75.4 236.2 74.8 237.5 73.2 238 71 238 71 238.5 73.2 239.8 74.8 241.5 75.4 243.2 74.8 244.5 73.2 245 71 245 71 245.5 73.2 246.8 74.8 248.5 75.4 250.2 74.8 251.5 73.2 252 71 252 71 252.5 73.2 253.8 74.8 255.5 75.4 257.2 74.8 258.5 73.2 259 71 270 71
text 245 78.4 "X1 + X2'" center size=7.2
pline 270 71 284 71
pline 284 71 284 51
pline 284 29 284 9
poly 280 51 280 29 288 29 288 51 thin fill=cream
text 275 37.4 "R2' (1 − s)/s" right size=7.2
pline 284 9 122 9
arrow 124 77 138 77 red
text 130 81 "I1" center size=7.2
arrow 157 78 171 78 red
text 164 82 "I2'" center size=7.2
:::

**Performance (three phases)**

| Quantity | Expression |
|---|---|
| Rotor current | I_{2}′ = V_{1}/√((R_{1} + R_{2}′/s)² + X_{01}²) |
| Stator current | I_{1} = I_{0} + I_{2}′ (phasor sum) |
| Input | P_{1} = 3V_{1}I_{1} cos φ_{1} |
| Rotor input | P_{2} = 3I_{2}′²R_{2}′/s |
| Rotor copper loss | sP_{2} |
| Mechanical power | P_{m} = 3I_{2}′²R_{2}′(1 − s)/s |
| Torque | T = P_{2}/ω_{s}, with ω_{s} = 2πN_{s}/60 |

**Meaning of the load resistance.** R_{2}′(1 − s)/s is not a real resistor. The power in it represents the mechanical power developed. At standstill s = 1 and it is zero, so the motor is like a transformer with its secondary short-circuited. At no load s is nearly 0 and it is very large, like an open circuit.

**Condition for the greatest power output.** In the approximate circuit the power in the load resistance is greatest when it is equal to the impedance of the rest of the circuit:

R_{2}′(1 − s)/s = Z_{01}, which gives **s = R_{2}′/(R_{2}′ + Z_{01})**

:::note Example 1 (Performance from the equivalent circuit)
**Question.** A 400 V, star-connected, 4-pole, 50 Hz motor has R_{1} = 0.5 Ω, R_{2}′ = 0.4 Ω, X_{1} = X_{2}′ = 1.2 Ω and X_{0} = 40 Ω per phase. The friction loss is 500 W. Neglect the core loss. Find the line current, power factor, output, torque and efficiency at a slip of 5%, with the approximate circuit.

**Solution.** V_{1} = 400/√3 = 230.9 V and R_{2}′/s = 0.4/0.05 = 8 Ω

Z = (0.5 + 8) + j2.4 = 8.83∠15.8° Ω

I_{2}′ = 230.9/8.83 = 26.15 A, lagging by 15.8° = 25.16 − j7.11 A

I_{0} = 230.9/40 = 5.77 A, lagging by 90° = −j5.77 A

I_{1} = 25.16 − j12.88 = **28.3 A**, power factor = 25.16/28.27 = **0.89 lagging**

Input = 3 × 230.9 × 25.16 = 17 434 W

Rotor input P_{2} = 3 × 26.15² × 8 = 16 408 W; rotor copper loss = 0.05 × 16 408 = 820 W

Mechanical power = 15 588 W; output = 15 588 − 500 = **15.09 kW**

N = 1425 rpm, so the torque = 15 088/(2π × 1425/60) = **101 N·m**

Efficiency = 15 088/17 434 = **86.5%**
:::

:::fig Performance curves of an induction motor
type: draw
size: 460 123
arrow 120 17 348 17 navy
arrow 120 17 120 117 navy
pline 124.1 38.5 128.4 52 132.7 60.8 136.9 66.9 141.2 71.4 145.3 74.8 149.5 77.5 153.6 79.7 157.7 81.4 161.7 82.9 165.7 84.1 169.6 85.1 173.5 86 177.4 86.7 181.3 87.4 185.1 87.9 188.8 88.4 192.5 88.8 196.2 89.2 199.8 89.5 203.4 89.7 207.0 90 210.5 90.2 213.9 90.3 217.4 90.5 220.7 90.6 224.1 90.7 227.4 90.8 230.6 90.8 233.8 90.9 237.0 90.9 240.1 90.9 243.2 90.9 246.2 90.9 249.2 90.9 252.1 90.9 255.0 90.9 257.9 90.9 260.7 90.8 263.5 90.8 266.2 90.7 268.9 90.7 271.5 90.6 274.1 90.5 276.7 90.5 279.2 90.4 281.6 90.3 284.1 90.2 286.4 90.1 288.8 90 291.1 89.9 293.3 89.8 295.5 89.7 297.7 89.6 299.9 89.5 301.9 89.4 304.0 89.3 306.0 89.2 308.0 89.1 309.9 89 311.8 88.9 313.7 88.8 315.5 88.7 317.3 88.5 319.0 88.4 320.7 88.3 navy thick
pline 124.1 48 128.4 54.6 132.7 60.5 136.9 65.5 141.2 69.9 145.3 73.6 149.5 76.8 153.6 79.5 157.7 81.8 161.7 83.7 165.7 85.4 169.6 86.8 173.5 88 177.4 89.1 181.3 90 185.1 90.8 188.8 91.5 192.5 92.1 196.2 92.6 199.8 93.1 203.4 93.5 207.0 93.9 210.5 94.2 213.9 94.4 217.4 94.7 220.7 94.9 224.1 95.1 227.4 95.2 230.6 95.4 233.8 95.5 237.0 95.6 240.1 95.7 243.2 95.7 246.2 95.8 249.2 95.8 252.1 95.8 255.0 95.9 257.9 95.9 260.7 95.9 263.5 95.9 266.2 95.9 268.9 95.8 271.5 95.8 274.1 95.8 276.7 95.8 279.2 95.7 281.6 95.7 284.1 95.6 286.4 95.6 288.8 95.5 291.1 95.4 293.3 95.4 295.5 95.3 297.7 95.2 299.9 95.1 301.9 95.1 304.0 95 306.0 94.9 308.0 94.8 309.9 94.7 311.8 94.6 313.7 94.5 315.5 94.4 317.3 94.3 319.0 94.2 320.7 94.1 red thick
pline 124.1 27.8 128.4 28.3 132.7 28.8 136.9 29.3 141.2 30 145.3 30.7 149.5 31.4 153.6 32.1 157.7 32.9 161.7 33.7 165.7 34.6 169.6 35.4 173.5 36.3 177.4 37.2 181.3 38 185.1 38.9 188.8 39.8 192.5 40.7 196.2 41.6 199.8 42.6 203.4 43.5 207.0 44.4 210.5 45.3 213.9 46.2 217.4 47.1 220.7 48 224.1 48.9 227.4 49.9 230.6 50.8 233.8 51.7 237.0 52.6 240.1 53.5 243.2 54.4 246.2 55.3 249.2 56.1 252.1 57 255.0 57.9 257.9 58.8 260.7 59.7 263.5 60.5 266.2 61.4 268.9 62.3 271.5 63.1 274.1 64 276.7 64.8 279.2 65.6 281.6 66.5 284.1 67.3 286.4 68.1 288.8 69 291.1 69.8 293.3 70.6 295.5 71.4 297.7 72.2 299.9 73 301.9 73.8 304.0 74.6 306.0 75.4 308.0 76.2 309.9 76.9 311.8 77.7 313.7 78.5 315.5 79.2 317.3 80 319.0 80.7 320.7 81.4 blue thick
pline 124.1 104.4 128.4 104.3 132.7 104.3 136.9 104.2 141.2 104.1 145.3 104 149.5 103.9 153.6 103.8 157.7 103.7 161.7 103.6 165.7 103.6 169.6 103.5 173.5 103.4 177.4 103.3 181.3 103.2 185.1 103.1 188.8 103 192.5 102.9 196.2 102.8 199.8 102.8 203.4 102.7 207.0 102.6 210.5 102.5 213.9 102.4 217.4 102.3 220.7 102.2 224.1 102.1 227.4 102.1 230.6 102 233.8 101.9 237.0 101.8 240.1 101.7 243.2 101.6 246.2 101.5 249.2 101.4 252.1 101.4 255.0 101.3 257.9 101.2 260.7 101.1 263.5 101 266.2 100.9 268.9 100.8 271.5 100.7 274.1 100.7 276.7 100.6 279.2 100.5 281.6 100.4 284.1 100.3 286.4 100.2 288.8 100.1 291.1 100 293.3 100 295.5 99.9 297.7 99.8 299.9 99.7 301.9 99.6 304.0 99.5 306.0 99.4 308.0 99.3 309.9 99.3 311.8 99.2 313.7 99.1 315.5 99 317.3 98.9 319.0 98.8 320.7 98.7 hidden
text 326.7 82.7 "efficiency" left size=7
text 326.7 94.5 "power factor" left size=7
text 326.7 70.8 "line current" left size=7
text 114 101.4 "speed" right size=7
text 346 7 "output (kW)" right size=7.4
:::

# 3.3 Losses and Efficiency

**Losses**

- **Constant losses:** stator iron loss, friction and windage loss. The rotor iron loss is negligible because the rotor frequency is only 1 to 3 Hz.
- **Variable losses:** stator copper loss 3I_{1}²R_{1} and rotor copper loss 3I_{2}²R_{2}. They change with the load.

:::fig Power flow in a three-phase induction motor
type: draw
size: 460 84.7
poly 10 44.7 88 44.7 88 78.7 10 78.7 thin fill=cream
text 49 63.6 "Stator input" center size=6.8
text 49 55 "P1" center size=6.8
arrow 88 61.7 130.7 61.7 navy
arrow 109.3 61.7 109.3 25.7 red
text 109.3 15.6 "Stator copper" center size=6.8
text 109.3 7 "and iron losses" center size=6.8
poly 130.7 44.7 208.7 44.7 208.7 78.7 130.7 78.7 thin fill=blue
text 169.7 63.6 "Rotor input" center size=6.8
text 169.7 55 "P2" center size=6.8
arrow 208.7 61.7 251.3 61.7 navy
arrow 230 61.7 230 25.7 red
text 230 15.6 "Rotor copper loss" center size=6.8
text 230 7 "s P2" center size=6.8
poly 251.3 44.7 329.3 44.7 329.3 78.7 251.3 78.7 thin fill=blue
text 290.3 63.6 "Mechanical power" center size=6.8
text 290.3 55 "Pm = (1 − s) P2" center size=6.8
arrow 329.3 61.7 372 61.7 navy
arrow 350.7 61.7 350.7 25.7 red
text 350.7 15.6 "Friction and" center size=6.8
text 350.7 7 "windage loss" center size=6.8
poly 372 44.7 450 44.7 450 78.7 372 78.7 thin fill=cream
text 411 63.6 "Shaft output" center size=6.8
text 411 55 "Po" center size=6.8
:::

**Relation between P_{2}, P_{cu} and P_{m}**

The rotor input P_{2} is transferred by the rotating field, which turns at the synchronous speed. If T is the torque,

P_{2} = T × 2πN_{s}/60

The rotor turns at the speed N, so the mechanical power developed is

P_{m} = T × 2πN/60

The difference is the rotor copper loss:

P_{cu} = P_{2} − P_{m} = T × 2π(N_{s} − N)/60

P_{cu}/P_{2} = (N_{s} − N)/N_{s} = s

So **P_{cu} = sP_{2}** and **P_{m} = (1 − s)P_{2}**

**P_{2} : P_{cu} : P_{m} = 1 : s : (1 − s)**

The rotor efficiency is P_{m}/P_{2} = 1 − s = N/N_{s}. So an induction motor should work at a low slip.

### Example 2: Power flow in the motor

**Question.** A 415 V, 4-pole, 50 Hz motor takes 40 kW at a slip of 4%. The stator losses are 1.6 kW and the friction loss is 1.2 kW. Find the rotor copper loss, output, efficiency and shaft torque.

**Solution.**

Rotor input P_{2} = 40 − 1.6 = 38.4 kW

**Rotor copper loss** = sP_{2} = 0.04 × 38.4 = **1.536 kW**

P_{m} = 38.4 − 1.536 = 36.864 kW

**Shaft output** P_{o} = 36.864 − 1.2 = **35.66 kW**

**Efficiency** = 35.66/40 = **89.2%**

N_{s} = 120 × 50/4 = 1500 rpm, N = 1500 × 0.96 = 1440 rpm

**Shaft torque** = 35 664/(2π × 1440/60) = **236.5 N·m**

:::note Example 3 (Working back from the output)
**Question.** A 6-pole, 50 Hz motor gives 20 kW at 950 rpm. The friction loss is 1 kW and the stator loss is 1.2 kW. Find the rotor copper loss, the input and the efficiency.

**Solution.** N_{s} = 1000 rpm, so s = 0.05. Mechanical power P_{m} = 20 + 1 = 21 kW.

P_{2} = P_{m}/(1 − s) = 21/0.95 = 22.105 kW and the rotor copper loss = sP_{2} = **1.105 kW**

Input = 22.105 + 1.2 = **23.3 kW** and the efficiency = 20/23.3 = **85.8%**
:::

# 3.4 No-Load and Blocked Rotor Tests

:::fig Circuit for the no-load and blocked rotor tests
type: draw
size: 460 113
circle 70 85 2 fill=white
text 65 82.4 "R" right size=7.2
circle 70 51 2 fill=white
text 65 48.4 "Y" right size=7.2
circle 70 17 2 fill=white
text 65 14.4 "B" right size=7.2
pline 72 85 86 85
circle 94 85 8 fill=white
text 94 82.5 "A" center bold size=7
pline 102 85 124 85
circle 134 85 10 fill=white
text 134 82.5 "W1" center bold size=7
pline 144 85 262 85 262 69
pline 72 51 240 51
pline 72 17 124 17
circle 134 17 10 fill=white
text 134 14.5 "W2" center bold size=7
pline 144 17 262 17 262 33
pline 134 75 134 51
pline 134 27 134 51
dot 134 51
pline 180 85 180 76
circle 180 68 8 fill=white
text 180 65.5 "V" center bold size=7
pline 180 60 180 51
dot 180 85
dot 180 51
circle 262 51 22 fill=blue
circle 262 51 14 fill=white
text 262 48 "IM" center bold size=7.6
text 300 63 "No-load test: rated voltage, shaft free" left size=7.2
text 300 41 "Blocked rotor test: low voltage," left size=7.2
text 300 32 "shaft held, rated current" left size=7.2
text 96 101 "three-phase supply through a variac" center size=7
:::

**No-load test**

The rated voltage at the rated frequency is given to the stator and the motor runs without load. The line voltage V_{0}, current I_{0} and power W_{0} are noted. The slip is nearly zero, so R_{2}′(1 − s)/s is very large and the rotor branch is open. The power W_{0} supplies the iron loss, the friction loss and a small stator copper loss.

cos φ_{0} = W_{0}/(√3V_{0}I_{0})

I_{w} = I_{0} cos φ_{0}, I_{m} = I_{0} sin φ_{0}

**R_{0} = V_{1}/I_{w}** and **X_{0} = V_{1}/I_{m}** (V_{1} is the phase voltage)

**Blocked rotor test**

The rotor is held so that it cannot turn (s = 1). A reduced voltage is applied and raised until the rated current flows. V_{sc}, I_{sc} and W_{sc} are noted. The voltage is low, so the iron loss is negligible and W_{sc} is the full-load copper loss. This is like the short-circuit test of a transformer.

**R_{01} = W_{sc}/(3I_{sc}²)**, **Z_{01} = V_{sc}/(√3I_{sc})**, **X_{01} = √(Z_{01}² − R_{01}²)**

R_{1} is measured with direct current, then R_{2}′ = R_{01} − R_{1}. Usually X_{1} = X_{2}′ = X_{01}/2.

### Example 4: Equivalent circuit from the tests

**Question.** A 400 V, star-connected motor gives: no-load test 400 V, 9 A, 690 W; blocked rotor test 100 V, 30 A, 1755 W. The stator resistance is 0.3 Ω per phase. Find the constants.

**Solution.**

**Problem: no-load test**

V_{1} = 400/√3 = 230.9 V

cos φ_{0} = 690/(√3 × 400 × 9) = 0.1107, sin φ_{0} = 0.9939

I_{w} = 9 × 0.1107 = 0.996 A, I_{m} = 9 × 0.9939 = 8.945 A

**R_{0} = 230.9/0.996 = 231.9 Ω** and **X_{0} = 230.9/8.945 = 25.8 Ω**

**Problem: blocked rotor test**

R_{01} = 1755/(3 × 30²) = **0.65 Ω**

Z_{01} = 100/(√3 × 30) = 1.925 Ω

X_{01} = √(1.925² − 0.65²) = **1.811 Ω**

**R_{2}′ = 0.65 − 0.30 = 0.35 Ω**, X_{1} = X_{2}′ = 0.906 Ω

**Performance at a slip of 4%**

R_{1} + R_{2}′/s = 0.3 + 0.35/0.04 = 9.05 Ω

I_{2}′ = 230.9/√(9.05² + 1.811²) = 25.0 A, lagging by 11.3°

I_{1} = I_{0} + I_{2}′ = (0.996 − j8.945) + (24.53 − j4.91) = 25.53 − j13.86 = **29.0 A at 0.879 lagging**

Mechanical power = 3 × 25.02² × 0.35 × 0.96/0.04 = **15.8 kW**

| Point | No-load test | Blocked rotor test |
|---|---|---|
| Transformer test like it | Open circuit test | Short circuit test |
| Voltage applied | Rated voltage | Reduced, until the rated current flows |
| Rotor | Runs almost at N_{s} (s ≈ 0) | Held still (s = 1) |
| Gives | Core and friction losses, R_{0}, X_{0} | Copper losses, R_{01}, X_{01} |

# 3.5 Cogging and Crawling

**Cogging (magnetic locking)**

Sometimes a squirrel-cage motor refuses to start, especially at a low voltage. This happens when the number of stator slots S_{1} is **equal to** the number of rotor slots S_{2}, or is a multiple of it.

The stator and rotor teeth then come exactly opposite each other. The reluctance of the magnetic path is minimum in this position, so a strong force holds the teeth together. If this alignment force is more than the turning force, the rotor stays locked.

**Remedies**

1. The number of rotor slots is not made equal to the number of stator slots, and the two have no common factor.
2. The rotor slots are **skewed**, so that a rotor tooth never faces a stator tooth over its whole length.

**Crawling**

A squirrel-cage motor may run steadily at a very low speed, near **one-seventh of the synchronous speed**. This is called crawling.

The air-gap flux is not a pure sine wave. It has harmonics, mainly the 5th and the 7th. The triplen harmonics cancel in a three-phase winding.

- The **7th harmonic** field rotates forward at N_{s}/7.
- The **5th harmonic** field rotates backward at N_{s}/5, so its torque acts as a brake.

Each harmonic produces its own torque–speed curve like the main one. The 7th harmonic torque is positive up to N_{s}/7 and becomes negative just above it. So the total torque has a **dip** near N_{s}/7.

:::fig Crawling: the seventh harmonic makes a dip in the torque curve near one-seventh speed
type: draw
size: 460 127
arrow 110 20 358 20 navy
arrow 110 20 110 120 navy
pline 110.0 58.7 111.2 59.1 112.4 59.5 113.5 60 114.7 60.4 115.9 60.9 117.1 61.4 118.2 61.9 119.4 62.5 120.6 63.1 121.8 63.7 122.9 64.3 124.1 64.9 125.3 65.6 126.5 66.3 127.6 67.1 128.8 67.8 130.0 68.6 131.2 69.3 132.3 70 133.5 70.6 134.7 71 135.9 71.1 137.0 70.9 138.2 70 139.4 68.4 140.6 65.8 141.7 62.4 142.9 58.1 144.1 53.6 145.3 49.3 146.4 45.7 147.6 42.9 148.8 41.1 150.0 40.2 151.1 39.8 152.3 39.9 153.5 40.3 154.7 40.8 155.8 41.5 157.0 42.3 158.2 43 159.4 43.8 160.5 44.6 161.7 45.3 162.9 46 164.1 46.7 165.2 47.4 166.4 48 167.6 48.7 168.8 49.3 169.9 49.8 171.1 50.4 172.3 50.9 173.5 51.4 174.6 51.9 175.8 52.4 177.0 52.9 178.2 53.3 179.3 53.8 180.5 54.2 181.7 54.6 182.9 55 184.0 55.5 185.2 55.9 186.4 56.3 187.6 56.7 188.7 57 189.9 57.4 191.1 57.8 192.3 58.2 193.4 58.6 194.6 58.9 195.8 59.3 197.0 59.7 198.1 60 199.3 60.4 200.5 60.8 201.7 61.1 202.8 61.5 204.0 61.9 205.2 62.2 206.4 62.6 207.5 63 208.7 63.3 209.9 63.7 211.1 64.1 212.3 64.4 213.4 64.8 214.6 65.2 215.8 65.6 217.0 65.9 218.1 66.3 219.3 66.7 220.5 67.1 221.7 67.5 222.8 67.8 224.0 68.2 225.2 68.6 226.4 69 227.5 69.4 228.7 69.8 229.9 70.2 231.1 70.7 232.2 71.1 233.4 71.5 234.6 71.9 235.8 72.3 236.9 72.8 238.1 73.2 239.3 73.6 240.5 74.1 241.6 74.5 242.8 75 244.0 75.4 245.2 75.9 246.3 76.4 247.5 76.8 248.7 77.3 249.9 77.8 251.0 78.3 252.2 78.8 253.4 79.3 254.6 79.8 255.7 80.3 256.9 80.8 258.1 81.3 259.3 81.8 260.4 82.3 261.6 82.8 262.8 83.4 264.0 83.9 265.1 84.4 266.3 85 267.5 85.5 268.7 86.1 269.8 86.6 271.0 87.2 272.2 87.7 273.4 88.3 274.5 88.8 275.7 89.4 276.9 90 278.1 90.5 279.2 91.1 280.4 91.6 281.6 92.2 282.8 92.7 283.9 93.2 285.1 93.8 286.3 94.3 287.5 94.8 288.6 95.3 289.8 95.8 291.0 96.3 292.2 96.7 293.3 97.2 294.5 97.6 295.7 98 296.9 98.3 298.0 98.7 299.2 98.9 300.4 99.2 301.6 99.4 302.7 99.6 303.9 99.7 305.1 99.7 306.3 99.7 307.4 99.7 308.6 99.5 309.8 99.3 311.0 99 312.2 98.6 313.3 98.1 314.5 97.4 315.7 96.7 316.9 95.9 318.0 94.9 319.2 93.7 320.4 92.5 321.6 91 322.7 89.5 323.9 87.7 325.1 85.8 326.3 83.7 327.4 81.4 328.6 78.9 329.8 76.3 331.0 73.5 332.1 70.5 333.3 67.3 334.5 63.9 335.7 60.4 336.8 56.8 338.0 53 339.2 49 340.4 45 341.5 40.9 342.7 34.2 343.9 26.9 345.1 19.6 red thick
pline 110.0 45.3 112.9 45.6 115.9 45.9 118.8 46.3 121.8 46.6 124.7 46.9 127.6 47.3 130.6 47.6 133.5 48 136.4 48.3 139.4 48.7 142.3 49.1 145.3 49.5 148.2 49.9 151.1 50.3 154.1 50.7 157.0 51.2 159.9 51.6 162.9 52.1 165.8 52.6 168.8 53 171.7 53.6 174.6 54.1 177.6 54.6 180.5 55.2 183.5 55.7 186.4 56.3 189.3 56.9 192.3 57.5 195.2 58.2 198.1 58.8 201.1 59.5 204.0 60.2 207.0 60.9 209.9 61.7 212.8 62.4 215.8 63.2 218.7 64.1 221.7 64.9 224.6 65.8 227.5 66.7 230.5 67.6 233.4 68.6 236.3 69.6 239.3 70.6 242.2 71.7 245.2 72.8 248.1 74 251.0 75.1 254.0 76.4 256.9 77.6 259.9 78.9 262.8 80.2 265.7 81.5 268.7 82.9 271.6 84.3 274.5 85.7 277.5 87.1 280.4 88.5 283.4 89.9 286.3 91.2 289.2 92.5 292.2 93.7 295.1 94.7 298.0 95.6 301.0 96.3 303.9 96.6 306.9 96.6 309.8 96.1 312.7 95.1 315.7 93.3 318.6 90.8 321.6 87.3 324.5 82.8 327.4 77.1 330.4 70.2 333.3 62.2 336.2 53 339.2 42.9 342.1 32.1 345.1 20.9 hidden
pline 110.0 47.6 345.3 47.6 blue
dot 149.5 47.6
text 155.5 36 "crawls here" left bold size=7.5
text 143.4 10.4 "Ns/7" center size=7
text 345.3 10.4 "Ns" center size=7
text 239.4 37 "load torque" left size=7
text 251.9 86.4 "without harmonics (dashed)" right size=7
text 115 115 "Torque" left size=7.4
text 230 7 "speed" center size=7.2
:::

If the load torque line cuts the curve at this dip, the motor cannot rise to its normal speed. It crawls at about N_{s}/7. For a 4-pole, 50 Hz motor this is about 214 rpm.

**Effects:** large current, noise, vibration and overheating.

**Remedies**

1. Short-pitched and distributed stator windings are used, to reduce the harmonics.
2. The rotor slots are skewed.
3. A proper combination of stator and rotor slots is chosen.

# 3.6 High Torque Rotors

An ordinary cage motor has a low rotor resistance. So its running efficiency is good but its starting torque is poor. A rotor is needed that has a **high resistance at starting and a low resistance when running**. Both the double-cage and the deep-bar rotors do this automatically.

:::fig High torque rotors: slot shapes and torque-speed curve of a double cage
type: draw
size: 460 126
poly 20 23 110 23 110 115 20 115 thin fill=grey
pline 61 115 61 103 thin
circle 65 95 9 thin fill=pink
poly 63 86 67 86 67 61 63 61 thin fill=white
circle 65 49 13 thin fill=cream
line 72 97 122 103 thin
text 125 100.4 "outer cage: high R, low X" left size=7.2
line 76 49 122 53 thin
text 125 50.4 "inner cage: low R, high X" left size=7.2
text 65 7 "(a) Double cage" center bold size=7.6
poly 236 23 306 23 306 115 236 115 thin fill=grey
poly 265 115 277 115 277 37 265 37 thin fill=cream
text 271 7 "(b) Deep bar" center bold size=7.6
text 311 101 "current is" left size=6.8
text 311 93 "here at start" left size=6.8
arrow 309 103 278 107 red
arrow 368 33 456 33 navy
arrow 368 33 368 119 navy
pline 368.0 66.2 369.3 66.2 370.6 66.3 371.9 66.3 373.2 66.3 374.5 66.3 375.8 66.4 377.2 66.3 378.5 66.3 379.8 66.3 381.1 66.3 382.4 66.2 383.7 66.1 385.0 66 386.3 65.9 387.6 65.8 388.9 65.7 390.2 65.5 391.5 65.3 392.8 65.1 394.1 64.9 395.5 64.7 396.8 64.4 398.1 64.1 399.4 63.8 400.7 63.4 402.0 63.1 403.3 62.7 404.6 62.3 405.9 61.8 407.2 61.3 408.5 60.8 409.8 60.3 411.1 59.7 412.4 59.1 413.8 58.4 415.1 57.8 416.4 57 417.7 56.3 419.0 55.5 420.3 54.7 421.6 53.9 422.9 53 424.2 52.1 425.5 51.2 426.8 50.2 428.1 49.2 429.4 48.2 430.7 47.1 432.1 46 433.4 44.9 434.7 43.8 436.0 42.7 437.3 41.5 438.6 40.3 439.9 39.1 441.2 37.9 442.5 36.7 443.8 35.5 445.1 34.2 446.4 33 hidden
pline 368.0 43.2 369.3 43.3 370.6 43.5 371.9 43.7 373.2 43.9 374.5 44.1 375.8 44.3 377.2 44.5 378.5 44.7 379.8 44.9 381.1 45.1 382.4 45.4 383.7 45.6 385.0 45.9 386.3 46.1 387.6 46.4 388.9 46.7 390.2 47 391.5 47.3 392.8 47.7 394.1 48 395.5 48.4 396.8 48.7 398.1 49.1 399.4 49.6 400.7 50 402.0 50.4 403.3 50.9 404.6 51.4 405.9 52 407.2 52.5 408.5 53.1 409.8 53.8 411.1 54.4 412.4 55.1 413.8 55.9 415.1 56.7 416.4 57.5 417.7 58.4 419.0 59.4 420.3 60.4 421.6 61.5 422.9 62.7 424.2 63.9 425.5 65.2 426.8 66.6 428.1 68 429.4 69.5 430.7 71 432.1 72.4 433.4 73.8 434.7 75 436.0 75.8 437.3 76 438.6 75.3 439.9 73.3 441.2 69.5 442.5 63.6 443.8 55.2 445.1 44.7 446.4 33 blue
pline 368.0 76.3 369.3 76.6 370.6 76.8 371.9 77 373.2 77.2 374.5 77.4 375.8 77.6 377.2 77.8 378.5 78 379.8 78.2 381.1 78.4 382.4 78.6 383.7 78.7 385.0 78.9 386.3 79.1 387.6 79.2 388.9 79.4 390.2 79.5 391.5 79.7 392.8 79.8 394.1 79.9 395.5 80 396.8 80.1 398.1 80.2 399.4 80.3 400.7 80.4 402.0 80.5 403.3 80.6 404.6 80.7 405.9 80.8 407.2 80.8 408.5 80.9 409.8 81 411.1 81.1 412.4 81.2 413.8 81.3 415.1 81.4 416.4 81.6 417.7 81.7 419.0 81.9 420.3 82.2 421.6 82.4 422.9 82.7 424.2 83 425.5 83.4 426.8 83.8 428.1 84.2 429.4 84.7 430.7 85.1 432.1 85.5 433.4 85.8 434.7 85.8 436.0 85.5 437.3 84.5 438.6 82.7 439.9 79.4 441.2 74.5 442.5 67.3 443.8 57.7 445.1 46 446.4 33 red thick
text 387.6 87.5 "total" center size=7
text 391.5 69.7 "outer" center size=7
text 387.7 36.4 "inner" center size=7
text 454 23 "speed" right size=7.4
text 373 114 "Torque" left size=7.4
:::

**Double-cage rotor**

There are two cages, one above the other, with a narrow slit between them.

| | Outer (upper) cage | Inner (lower) cage |
|---|---|---|
| Material | Brass or bronze, small section | Copper, large section |
| Resistance | High | Low |
| Leakage reactance | Low (near the air gap) | High (deep in the iron) |
| Works mainly | At starting | When running |

- **At starting** the rotor frequency is equal to the supply frequency, 50 Hz. The reactance of the inner cage is very high, so nearly all the current flows in the **outer cage**. Its resistance is high, so the power factor and the starting torque are high and the starting current is low.
- **When running** the rotor frequency is only 1 to 3 Hz. The reactances become negligible and the current divides according to the resistances. Most of it flows in the **inner cage** of low resistance. So the copper loss is small and the efficiency is good.

The total torque is the sum of the torques of the two cages.

**Deep-bar rotor**

The bars are deep and narrow. A bar may be thought of as many thin layers one above the other. The bottom layers are linked by more leakage flux than the top ones, so their reactance is higher.

- **At starting** the frequency is high. The current is pushed to the top of the bar. This is the **skin effect**. The effective area falls and the effective resistance may become 3 to 5 times its normal value. So the starting torque is high.
- **When running** the frequency is very low, the current spreads evenly over the whole bar, and the resistance is low.

**Comparison:** the double-cage motor gives a higher starting torque, up to 2.5 times the full-load value, but costs more. The deep-bar motor has a simpler and stronger rotor. Both have a slightly lower pull-out torque and power factor than an ordinary cage motor, because of the larger leakage reactance.

**Uses:** compressors, crushers, conveyors, pumps and lifts, which start on load.

:::note Example 5 (Double-cage rotor)
**Question.** The outer cage of a double-cage rotor has an impedance of (0.3 + j0.4) Ω and the inner cage (0.1 + j1.5) Ω per phase at standstill. Compare the torques of the two cages (a) at starting and (b) at a slip of 5%.

**Solution.** The torque of each cage is proportional to (R/s)/[(R/s)² + X²].

(a) At s = 1: outer 0.3/(0.09 + 0.16) = 1.2, inner 0.1/(0.01 + 2.25) = 0.0442. Ratio = **27 : 1**

(b) At s = 0.05: outer 6/(36 + 0.16) = 0.166, inner 2/(4 + 2.25) = 0.32. Ratio = **0.52 : 1**

So the outer cage gives almost all the starting torque, and the inner cage gives most of the running torque.
:::

# 3.7 Induction Generator

**Induction generator**

When a prime mover drives an induction machine **above its synchronous speed**, the slip becomes negative. The rotor conductors cut the field in the opposite direction. So the rotor EMF, the rotor current and the torque reverse. The machine now takes mechanical power and gives active power to the supply.

It has no DC field of its own. It must take **reactive power** for its magnetic field in one of two ways:

1. **Grid-connected:** the reactive power comes from the supply. The voltage and frequency are fixed by the grid.
2. **Self-excited:** a bank of capacitors is connected across the terminals. The residual magnetism gives a small EMF, which drives a capacitor current and builds up the voltage, as in a DC shunt generator. It is used in remote places.

**Advantages:** simple, strong, no DC excitation, no synchronising. **Drawbacks:** it needs reactive power, and it works well only in a narrow range of speed just above N_{s}.

## 3.7.1 Self-excited induction generator

:::fig Self-excited induction generator: connection and build-up of voltage
type: draw
size: 460 120
circle 76 61 17 fill=blue
text 76 58.3 "IG" center bold size=7.6
text 76 30.4 "driven above N_{s}" center size=6.8
line 92 73 214 73 navy
line 92 61 214 61 navy
line 92 49 214 49 navy
line 130 73 130 27 navy
pline 130 27 130 22
pline 130 18 130 13
pline 122 22 138 22 thick
pline 122 18 138 18 thick
line 148 61 148 27 navy
pline 148 27 148 22
pline 148 18 148 13
pline 140 22 156 22 thick
pline 140 18 156 18 thick
line 166 49 166 27 navy
pline 166 27 166 22
pline 166 18 166 13
pline 158 22 174 22 thick
pline 158 18 174 18 thick
line 130 13 166 13 navy
text 182 16.4 "capacitor bank" left size=7
poly 214 41 246 41 246 81 214 81 thin fill=cream
text 230 58.4 "Load" center size=7.2
arrow 310 17 428 17 navy
arrow 310 17 310 113 navy
pline 310.0 21.4 312.5 26.9 315.1 32 317.6 36.7 320.2 41.1 322.7 45.1 325.2 48.8 327.8 52.3 330.3 55.4 332.8 58.4 335.4 61.1 337.9 63.6 340.5 66 343.0 68.1 345.5 70.1 348.1 72 350.6 73.7 353.2 75.3 355.7 76.7 358.2 78.1 360.8 79.3 363.3 80.5 365.8 81.5 368.4 82.5 370.9 83.5 373.5 84.3 376.0 85.1 378.5 85.8 381.1 86.5 383.6 87.1 386.2 87.7 388.7 88.2 391.2 88.7 393.8 89.1 396.3 89.6 398.8 90 401.4 90.3 403.9 90.6 406.5 90.9 409.0 91.2 411.5 91.5 414.1 91.7 416.6 92 navy thick
pline 310.0 17 413.2 96.9 red
dot 405.4 90.8
text 405.4 88.2 "" left bold size=7.5
text 399.7 97.9 "working point" center size=7
text 368.5 43.1 "capacitor line" left size=7
text 426 7 "I_{m}" right size=7.4
text 315 108 "V" left size=7.4
:::

Without a grid, a bank of capacitors is connected across the stator terminals. The residual magnetism of the rotor induces a small voltage. This sends a leading current through the capacitors, which increases the flux and so the voltage. The voltage builds up until the magnetisation curve meets the line of the capacitor. The machine gives power only above the synchronous speed. The voltage and frequency change with load and speed, so it is used for small wind and micro-hydro plants.

## 3.7.2 Doubly fed induction generator

**Doubly fed induction generator (DFIG)**

It is a slip-ring induction machine that is fed from both sides: the stator directly from the grid, and the rotor through power converters.

:::fig Doubly fed induction generator driven by a wind turbine
type: draw
size: 460 104
line 40 52 40 98 thick
line 40 75 40 34 thick
circle 40 75 4 fill=grey
line 44 75 76 75 thick
poly 76 62 116 62 116 88 76 88 thin fill=cream
text 96 76.7 "Gear" center size=7.2
text 96 68.1 "box" center size=7.2
line 116 75 146 75 thick
circle 164 75 19 fill=blue
circle 164 75 11 fill=white
text 164 72.5 "DFIG" center bold size=5.8
arrow 183 75 396 75 navy
text 290 80 "stator power at 50 Hz" center size=7.2
poly 396 62 440 62 440 88 396 88 thin fill=cream
text 418 72.3 "Grid" center bold size=7.4
pline 164 56 164 20 190 20 navy
poly 190 7 254 7 254 33 190 33 thin fill=pink
text 222 21.7 "Rotor side" center size=7.2
text 222 13.1 "converter" center size=7.2
line 254 25 300 25
line 254 15 300 15
pline 277 25 277 21.5
pline 277 18.5 277 15
pline 270 21.5 284 21.5 thick
pline 270 18.5 284 18.5 thick
text 277 36 "DC link" center size=7.2
poly 300 7 364 7 364 33 300 33 thin fill=pink
text 332 21.7 "Grid side" center size=7.2
text 332 13.1 "converter" center size=7.2
pline 364 20 384 20
poly 384 10 416 10 416 30 384 30 thin fill=cream
text 400 22.1 "Trans-" center size=6
text 400 13.5 "former" center size=6
pline 416 20 424 20 424 62
text 158 38 "slip rings" right size=7.2
text 120 18 "slip power, both ways" center size=7
:::

**Construction**

- The wind turbine drives the wound rotor through a gearbox.
- The stator is connected directly to the 50 Hz grid.
- The rotor winding is connected through slip rings to the **rotor side converter**, a DC link with a capacitor, the **grid side converter** and a transformer.

**Working**

The rotor side converter feeds the rotor with currents of the **slip frequency** sf. The field of these currents turns at sN_{s} relative to the rotor. The total speed N + sN_{s} is always N_{s}, so the stator frequency stays at 50 Hz while the wind speed changes.

- **Below synchronous speed (s > 0):** the rotor **takes** the slip power from the grid.
- **Above synchronous speed (s < 0):** the rotor **gives** power to the grid, along with the stator.

The rotor power is about s times the stator power. For a speed range of ±30% the converters carry only about 30% of the rated power.

**Advantages:** variable speed and more energy from the wind; small and cheap converters; control of active and reactive power. **Drawbacks:** slip rings and brushes need maintenance, and the machine is sensitive to faults in the grid.

| Speed of the DFIG | Slip | Rotor power |
|---|---|---|
| Below synchronous speed (low wind) | Positive | The grid gives slip power to the rotor through the converter |
| At synchronous speed | Zero | DC in the rotor; no slip power |
| Above synchronous speed (high wind) | Negative | The rotor also gives power to the grid |

If the stator power is P_{s}, the rotor power is about sP_{s}. For a speed range of ±30% the converter has to carry only about 30% of the rated power. This is why the DFIG is cheaper than a generator with a full-size converter.

:::note Common mistakes in this module
- Using line voltage in the equivalent circuit of a star-connected motor. Use V_{L}/√3.
- Taking the rotor copper loss as s times the mechanical power. It is s times the rotor input P_{2}.
- Forgetting that the resistance from the blocked rotor test is R_{1} + R_{2}′.
- Adding the no-load current and I_{2}′ by numbers. They must be added as phasors.
- Mixing cogging (the motor does not start) with crawling (it runs at about one-seventh of the speed).
:::

# 3.8 Practice (with answers)

:::panel
1. The rotor input is 50 kW at a slip of 3%. Find the rotor copper loss and P_{m}. **Answer:** 1.5 kW, 48.5 kW
2. P_{m} is 19.2 kW at a slip of 4%. Find P_{2}. **Answer:** 20 kW
3. R_{2}′ = 0.5 Ω and s = 0.05. Find the load resistance R_{2}′(1 − s)/s. **Answer:** 9.5 Ω
4. A 4-pole, 50 Hz motor crawls because of the 7th harmonic. Near what speed? **Answer:** 214 rpm
5. In a blocked rotor test W = 1200 W at 20 A in each phase. Find R_{01}. **Answer:** 1 Ω
6. A DFIG gives 1.5 MW from the stator at s = −0.2. Find the rotor power. **Answer:** about 0.3 MW to the grid
:::

# Quick Revision

:::panel
- Rotor equation: sE_{2} = I_{2}(R_{2} + jsX_{2}); load resistance R_{2}(1 − s)/s.
- P_{2} : P_{cu} : P_{m} = 1 : s : (1 − s).
- Torque = P_{2}/ω_{s} = P_{m}/ω.
- No-load test: R_{0}, X_{0}. Blocked rotor test: R_{01}, X_{01}.
- Cogging: magnetic locking at starting. Crawling: running near N_{s}/7.
- Double cage: outer cage for starting, inner cage for running.
- Induction generator: runs above N_{s}; takes reactive power from the grid or from capacitors.
:::

# 3.9 Important Exam Questions

:::panel
1. Draw the phasor diagrams of an induction motor on no load and on load.
2. Develop the equivalent circuit of a three-phase induction motor.
3. Show that P_{2} : P_{cu} : P_{m} = 1 : s : (1 − s). Draw the power flow diagram.
4. Explain the no-load and blocked rotor tests.
5. Explain cogging and crawling.
6. Explain double-cage and deep-bar rotors.
7. Explain the working of an induction generator and of a doubly fed induction generator.
:::
