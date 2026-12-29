---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 5
title: Synchronous Motor and Other Motors
syllabus: Synchronous motor: principle of operation, phasor diagrams, torque and torque angle, effect of change in load, effect of change in excitation, V and inverted V curves, synchronous condenser. Other motors: construction and operation of universal motor, AC servomotor, linear induction motor, PMSM, SRM and BLDC. (Texts: D. P. Kothari and I. J. Nagrath, Electric Machines; Ashfaq Husain, Electric Machines)
---

# 5.1 Synchronous Motor

**Construction:** the stator has a three-phase winding like an induction motor. The rotor has poles that are excited by **DC** through slip rings.

**Principle**

When the stator gets a three-phase supply, a field rotates at N_{s} = 120f/P. If the rotor poles are also turning near this speed, the opposite poles of the stator field and the rotor attract each other and **lock magnetically**. The rotor is then pulled along at exactly the synchronous speed.

:::fig Why a synchronous motor is not self-starting, and magnetic locking at synchronous speed
type: draw
size: 460 124.8
circle 80 69 46 thin fill=grey
circle 80 69 34 thin fill=white
poly 97 98.4 93 100.4 88.8 101.8 84.4 102.7 80 103 75.6 102.7 71.2 101.8 67 100.4 63 98.4 59 105.4 63.9 107.8 69.1 109.6 74.5 110.6 80 111 85.5 110.6 90.9 109.6 96.1 107.8 101 105.4 thin fill=pink
poly 63 39.6 67 37.6 71.2 36.2 75.6 35.3 80 35 84.4 35.3 88.8 36.2 93 37.6 97 39.6 101 32.6 96.1 30.2 90.9 28.4 85.5 27.4 80 27 74.5 27.4 69.1 28.4 63.9 30.2 59 32.6 thin fill=blue
text 80 104 "N" center bold size=7.6
text 80 28 "S" center bold size=7.6
poly 71 41 89 41 89 97 71 97 thin fill=cream
text 80 85 "N" center bold size=8
text 80 47 "S" center bold size=8
circle 80 69 4 thin fill=white
pline 92 89.8 93.3 89 94.5 88.1 95.7 87.2 96.8 86.2 97.8 85.1 98.8 84 99.7 82.8 100.5 81.5 101.2 80.2 101.9 78.9 102.4 77.5 102.9 76.1 103.3 74.6 red
arrow 103.3 74.6 103.6 73.2 red
text 80 7 "(a) like poles face: repulsion" center size=7
circle 220 69 46 thin fill=grey
circle 220 69 34 thin fill=white
poly 237 98.4 233 100.4 228.8 101.8 224.4 102.7 220 103 215.6 102.7 211.2 101.8 207 100.4 203 98.4 199 105.4 203.9 107.8 209.1 109.6 214.5 110.6 220 111 225.5 110.6 230.9 109.6 236.1 107.8 241 105.4 thin fill=pink
poly 203 39.6 207 37.6 211.2 36.2 215.6 35.3 220 35 224.4 35.3 228.8 36.2 233 37.6 237 39.6 241 32.6 236.1 30.2 230.9 28.4 225.5 27.4 220 27 214.5 27.4 209.1 28.4 203.9 30.2 199 32.6 thin fill=blue
text 220 104 "S" center bold size=7.6
text 220 28 "N" center bold size=7.6
poly 211 41 229 41 229 97 211 97 thin fill=cream
text 220 85 "N" center bold size=8
text 220 47 "S" center bold size=8
circle 220 69 4 thin fill=white
pline 208 89.8 206.7 89 205.5 88.1 204.3 87.2 203.2 86.2 202.2 85.1 201.2 84 200.3 82.8 199.5 81.5 198.8 80.2 198.1 78.9 197.6 77.5 197.1 76.1 196.7 74.6 red
arrow 196.7 74.6 196.4 73.2 red
text 220 7 "(b) half cycle later: attraction" center size=7
circle 360 69 46 thin fill=grey
circle 360 69 34 thin fill=white
poly 377 98.4 373 100.4 368.8 101.8 364.4 102.7 360 103 355.6 102.7 351.2 101.8 347 100.4 343 98.4 339 105.4 343.9 107.8 349.1 109.6 354.5 110.6 360 111 365.5 110.6 370.9 109.6 376.1 107.8 381 105.4 thin fill=pink
poly 343 39.6 347 37.6 351.2 36.2 355.6 35.3 360 35 364.4 35.3 368.8 36.2 373 37.6 377 39.6 381 32.6 376.1 30.2 370.9 28.4 365.5 27.4 360 27 354.5 27.4 349.1 28.4 343.9 30.2 339 32.6 thin fill=blue
text 360 104 "S" center bold size=7.6
text 360 28 "N" center bold size=7.6
poly 351 41 369 41 369 97 351 97 thin fill=cream
text 360 85 "N" center bold size=8
text 360 47 "S" center bold size=8
circle 360 69 4 thin fill=white
text 360 7 "(c) locked: both turn at Ns" center size=7
pline 378.1 118.8 381.2 117.6 384.2 116.2 387.1 114.6 389.9 112.8 392.5 110.8 395.1 108.7 397.5 106.5 399.7 104.1 401.8 101.5 403.8 98.9 405.6 96.1 407.2 93.2 408.6 90.2 red
arrow 408.6 90.2 409.8 87.1 red
text 414 93 "Ns" left bold size=7.4
:::

**Why it is not self-starting**

1. Let the rotor be at rest, with its N pole facing an N pole of the stator field. It is repelled and tends to turn in one direction.
2. The stator field turns very fast. After **half a cycle** (0.01 s) an S pole has come to the same place. The rotor pole is now attracted, so it tends to turn in the opposite direction.
3. The rotor has a large inertia and cannot follow this quick change. The **average torque is zero**, so it does not start.

**Methods of starting**

1. **Pony motor:** a small induction motor on the same shaft brings the rotor near N_{s}. Then the DC excitation is switched on and the rotor pulls into step.
2. **Damper winding (most common):** copper bars in the pole faces are joined by end rings, like a squirrel cage. The motor starts as an induction motor. Near N_{s} the DC field is switched on and the poles lock. During starting the field winding is closed through a resistance to avoid a high voltage. In normal running no current flows in the bars, because the slip is zero. They also reduce **hunting**.
3. **As a slip-ring induction motor:** the rotor winding is used with a starting resistance and is later given DC.
4. **By a DC machine** coupled to the shaft.
5. **Variable frequency supply:** the frequency is raised slowly from a low value.

**Features:** it runs only at synchronous speed at any load; its power factor can be changed with the excitation; if the load is too great it falls out of step and stops.

# 5.2 Phasor Diagrams, Torque and Torque Angle

**Voltage equation**

The back EMF E of a synchronous motor is produced by the DC field. Per phase

**V = E + I_{a}(R_{a} + jX_{s}) = E + I_{a}Z_{s}**, so E = V − I_{a}Z_{s} (phasors)

X_{s} is the synchronous reactance. E lags V by the angle δ.

:::fig Phasor diagrams of a synchronous motor for the same power
type: draw
size: 460 107.1
arrow 30 69 108.5 69 navy
text 112.5 66 "V" left bold size=7.6
arrow 30 69 88.5 47.2 blue
text 76.8 41.6 "E" center bold size=7.6
arrow 88.5 47.2 108.5 69 gold
text 103.5 54.1 "Ia Zs" left size=7
arrow 30 69 59.4 46.9 red
text 62.4 37.9 "Ia" left bold size=7.6
text 70 7 "(a) Lagging p.f., E < V" center bold size=7.2
arrow 178 69 256.5 69 navy
text 260.5 66 "V" left bold size=7.6
arrow 178 69 254.2 45.4 blue
text 238.9 40.2 "E" center bold size=7.6
arrow 254.2 45.4 256.5 69 gold
text 260.3 53.2 "Ia Zs" left size=7
arrow 178 69 207.4 69 red
text 205.4 73 "Ia" center bold size=7.6
text 218 7 "(b) Unity p.f." center bold size=7.2
arrow 326 69 404.5 69 navy
text 408.5 66 "V" left bold size=7.6
arrow 326 69 419.8 43.7 blue
text 401.1 38.7 "E" center bold size=7.6
arrow 419.8 43.7 404.5 69 gold
text 417.2 52.3 "Ia Zs" left size=7
arrow 326 69 355.4 91.1 red
text 358.4 95.1 "Ia" left bold size=7.6
text 366 7 "(c) Leading p.f., E > V" center bold size=7.2
:::

- **Lagging:** E is less than V (under-excited). E = √[(V cos φ − I_{a}R_{a})² + (V sin φ − I_{a}X_{s})²]
- **Unity:** I_{a} is in phase with V. E = √[(V − I_{a}R_{a})² + (I_{a}X_{s})²]
- **Leading:** E is more than V (over-excited). E = √[(V cos φ − I_{a}R_{a})² + (V sin φ + I_{a}X_{s})²]

**Torque angle (load angle) δ:** the angle by which the rotor pole axis falls behind the stator field axis. It is also the angle between V and E. It grows with the load.

**Power equation** (R_{a} neglected)

From the phasor diagram the vertical distance from E to V can be written in two ways:

E sin δ = I_{a}X_{s} cos φ, so I_{a} cos φ = E sin δ/X_{s}

Power P = 3VI_{a} cos φ

**P = (3VE/X_{s}) sin δ** and **T = P/ω_{s}**

The maximum power is at δ = 90°: **P_{max} = 3VE/X_{s}**. If the load is more than this, the motor loses synchronism. This is the **pull-out torque**.

:::fig Power against the torque angle
type: draw
size: 460 116
arrow 140 17 348 17 navy
arrow 140 17 140 109 navy
pline 140.0 17 143.9 22.2 147.8 27.4 151.7 32.6 155.6 37.7 159.5 42.7 163.4 47.5 167.3 52.2 171.2 56.7 175.1 61.1 179.0 65.2 182.9 69.1 186.8 72.7 190.7 76.1 194.6 79.2 198.5 82 202.4 84.4 206.3 86.5 210.2 88.3 214.1 89.8 218.0 90.9 222.0 91.6 225.9 92 229.8 92 233.7 91.6 237.6 90.9 241.5 89.8 245.4 88.3 249.3 86.5 253.2 84.4 257.1 82 261.0 79.2 264.9 76.1 268.8 72.7 272.7 69.1 276.6 65.2 280.5 61.1 284.4 56.7 288.3 52.2 292.2 47.5 296.1 42.7 300.0 37.7 303.9 32.6 307.8 27.4 311.7 22.2 315.6 17 navy thick
pline 140.0 54.5 169.3 54.5 169.3 17 hidden
dot 169.3 54.5
text 177.3 49.9 "normal working" left bold size=7.5
dot 227.8 92
text 227.8 94.4 "pull-out power 3VE/X_{s}" center bold size=7.5
text 169.3 7.4 "30°" center size=7
text 227.8 7.4 "90°" center size=7
text 315.6 7.4 "180°" center size=7
text 294.3 59.6 "unstable part" left size=7
text 346 7 "δ" right size=7.4
text 145 104 "P" left size=7.4
:::

The power rises with the torque angle δ up to 90°. This greatest value is the **pull-out power**. If the load is more than this, the rotor falls out of step and stops. In practice the motor works at δ of about 20° to 30°, so that it has a reserve for sudden loads.

### Example 1: Torque angle and maximum power

**Question.** A 400 V, star-connected, 4-pole, 50 Hz motor has X_{s} = 4 Ω per phase and an excitation EMF of 250 V per phase. Find the torque angle for 20 kW and the maximum power and torque.

**Solution.**

V = 400/√3 = 230.9 V, P_{max} = 3 × 230.9 × 250/4 = **43.3 kW**

sin δ = 20/43.3 = 0.462, so **δ = 27.5° electrical** (13.75° mechanical for 4 poles)

ω_{s} = 2π × 1500/60 = 157.1 rad/s

Torque at 20 kW = 20 000/157.1 = 127 N·m

**Maximum torque = 43 300/157.1 = 276 N·m**

:::note Example 2 (Excitation EMF at leading power factor)
**Question.** A 400 V, star-connected, 4-pole synchronous motor with X_{s} = 5 Ω per phase takes 10 kW. R_{a} is negligible. Find the excitation EMF per phase and δ at a power factor of (a) 0.8 leading, (b) 0.8 lagging.

**Solution.** V = 230.9 V per phase and I_{a} = 10 000/(√3 × 400 × 0.8) = 18.04 A

(a) I_{a} = 14.43 + j10.83 A. E = V − jX_{s}I_{a} = 230.9 − j5(14.43 + j10.83) = 285.1 − j72.2

**E = 294 V, δ = 14.2°**. The motor is over-excited, because E is more than V.

(b) I_{a} = 14.43 − j10.83 A. E = 230.9 − 54.1 − j72.2 = 176.8 − j72.2

**E = 191 V, δ = 22.2°**. The motor is under-excited.
:::

# 5.3 Effect of Load and Excitation, V Curves

:::fig Effect of a change of load and of a change of excitation
type: draw
size: 460 123.5
arrow 30 89 131.6 89 navy
text 135.6 86 "V" left bold size=7.6
arrow 30 89 129.9 62.2 blue
text 131.9 53.2 "E1" center bold size=7.4
line 129.9 62.2 131.6 89 thin
arrow 30 89 46.7 87.9 blue
text 49.7 90.9 "I1" left bold size=7.4
arrow 30 89 111.5 25.3 red
text 113.5 16.3 "E2" center bold size=7.4
line 111.5 25.3 131.6 89 thin
arrow 30 89 69.8 76.4 red
text 72.8 79.4 "I2" left bold size=7.4
pline 104 89 104 87.7 104 86.4 103.9 85.1 103.8 83.8 103.7 82.6 103.6 81.3 103.4 80 103.3 78.7 103.1 77.4 102.9 76.2 102.6 74.9 102.4 73.6 102.1 72.4 thin
arrow 102.1 72.4 101.8 71.1 thin
text 108 77 "δ1" left size=6.8
text 96 7 "(a) Load is increased: δ and Ia increase" center bold size=7.2
arrow 262 89 359 89 navy
text 363 86 "V" left bold size=7.6
arrow 262 89 325.4 40.5 blue
text 326.4 30.5 "E1" center bold size=7.4
arrow 262 89 293.8 67 blue
text 297.8 62 "I1" left bold size=7.4
arrow 262 89 359 40.5 gold
text 360 30.5 "E2" center bold size=7.4
arrow 262 89 293.8 89 gold
text 297.8 93 "I2" left bold size=7.4
arrow 262 89 391.8 40.5 red
text 392.8 30.5 "E3" center bold size=7.4
arrow 262 89 293.8 110.5 red
text 297.8 111.5 "I3" left bold size=7.4
line 282 40.5 424 40.5 hidden
text 428 37.5 "constant" left size=6.6
text 428 29.5 "power" left size=6.6
text 342 7 "(b) Excitation is increased: E1 to E3" center bold size=7.2
:::

**Change of load, constant excitation**

V and E are constant in value. When the load rises:

1. The rotor falls back by a larger angle, so δ increases. The **speed does not change**.
2. The resultant voltage E_{R} = V − E increases, so the armature current I_{a} = E_{R}/Z_{s} **increases**.
3. The input power 3VI_{a} cos φ rises to meet the load. The angle φ also changes, so the power factor changes.

If δ passes 90°, the motor falls out of step.

**Change of excitation, constant load**

The load and V are constant, so

- I_{a} cos φ is constant: the active part of the current does not change.
- E sin δ is constant: the tip of E moves along a line parallel to V.

| Excitation | E and V | Power factor | Armature current |
|---|---|---|---|
| Normal | E ≈ V | **Unity** | **Minimum** |
| Under-excited | E < V | **Lagging** (the motor takes reactive power) | More |
| Over-excited | E > V | **Leading** (the motor gives reactive power) | More |

The reason is that the total air-gap flux is fixed by V. If the DC field is weak, the armature takes a lagging, magnetising current from the supply. If the DC field is too strong, the armature takes a leading, demagnetising current.

**V curves:** the armature current I_{a} against the field current I_{f} at constant load. The curve looks like the letter V.

**Inverted V curves:** the power factor against the field current. It rises to 1 at normal excitation and then falls.

:::fig V curves and inverted V curves of a synchronous motor
type: draw
size: 460 132
arrow 40 17 218 17 navy
arrow 40 17 40 125 navy
pline 46.7 111.7 49.3 106.2 51.9 102.5 54.5 99.2 57.1 96.1 59.7 93.1 62.3 90.1 64.9 87.1 67.5 84.2 70.1 81.2 72.7 78.3 75.3 75.4 77.9 72.5 80.4 69.7 83.0 66.8 85.6 63.9 88.2 61.1 90.8 58.2 93.4 55.4 96.0 52.6 98.6 49.8 101.2 47 103.8 44.2 106.4 41.4 109.0 38.7 111.6 36 114.2 33.4 116.7 30.8 119.3 28.5 121.9 26.4 124.5 24.9 127.1 24.2 129.7 24.6 132.3 26 134.9 28 137.5 30.3 140.1 32.8 142.7 35.4 145.3 38 147.9 40.7 150.5 43.5 153.1 46.3 155.6 49 158.2 51.8 160.8 54.6 163.4 57.5 166.0 60.3 168.6 63.1 171.2 65.9 173.8 68.8 176.4 71.6 179.0 74.5 181.6 77.3 184.2 80.2 186.8 83 189.4 85.9 192.0 88.7 194.5 91.6 197.1 94.4 199.7 97.3 202.3 100.1 blue thick
pline 69.2 110.9 71.4 104.1 73.6 99.4 75.8 95.5 78.1 92 80.3 88.8 82.5 85.8 84.7 82.9 86.9 80.2 89.2 77.6 91.4 75.1 93.6 72.6 95.8 70.3 98.0 68 100.2 65.9 102.5 63.8 104.7 61.8 106.9 59.9 109.1 58.1 111.3 56.4 113.6 54.8 115.8 53.4 118.0 52.1 120.2 51 122.4 50.1 124.7 49.3 126.9 48.8 129.1 48.4 131.3 48.3 133.5 48.3 135.8 48.6 138.0 49.1 140.2 49.8 142.4 50.6 144.6 51.7 146.8 52.8 149.1 54.1 151.3 55.6 153.5 57.1 155.7 58.7 157.9 60.4 160.2 62.2 162.4 64.1 164.6 66 166.8 67.9 169.0 69.9 171.3 72 173.5 74.1 175.7 76.2 177.9 78.3 180.1 80.5 182.4 82.7 184.6 84.9 186.8 87.1 189.0 89.4 191.2 91.6 193.4 93.9 195.7 96.2 197.9 98.5 200.1 100.8 202.3 103.1 red thick
pline 91.6 116.4 93.5 110.7 95.3 106.5 97.2 103 99.0 100 100.9 97.3 102.7 94.8 104.5 92.5 106.4 90.4 108.2 88.4 110.1 86.6 111.9 84.9 113.8 83.3 115.6 81.8 117.5 80.4 119.3 79.2 121.1 78 123.0 77 124.8 76.1 126.7 75.2 128.5 74.5 130.4 73.9 132.2 73.4 134.1 73 135.9 72.7 137.8 72.4 139.6 72.3 141.4 72.3 143.3 72.4 145.1 72.6 147.0 72.9 148.8 73.3 150.7 73.8 152.5 74.3 154.4 74.9 156.2 75.7 158.0 76.4 159.9 77.3 161.7 78.2 163.6 79.2 165.4 80.3 167.3 81.4 169.1 82.5 171.0 83.7 172.8 85 174.7 86.3 176.5 87.6 178.3 89 180.2 90.4 182.0 91.9 183.9 93.4 185.7 94.9 187.6 96.4 189.4 98 191.3 99.6 193.1 101.2 194.9 102.8 196.8 104.5 198.6 106.1 200.5 107.8 202.3 109.5 gold thick
pline 127.1 24.2 131.3 48.3 141.4 72.3 148.1 103.7 hidden
text 183.7 45.4 "no load" left size=7
text 175.1 72.7 "" left size=7
text 99.3 102.4 "full load" left size=7
text 142.1 107.1 "unity p.f." left size=7
text 216 7 "Field current" right size=7.4
text 45 120 "Armature current" left size=7.4
arrow 268 17 446 17 navy
arrow 268 17 268 125 navy
pline 274.7 24.1 277.3 24.5 279.9 24.8 282.5 25.1 285.1 25.4 287.7 25.8 290.3 26.1 292.9 26.5 295.5 27 298.1 27.4 300.7 27.9 303.3 28.4 305.9 29 308.4 29.7 311.0 30.4 313.6 31.2 316.2 32.2 318.8 33.2 321.4 34.4 324.0 35.8 326.6 37.4 329.2 39.3 331.8 41.6 334.4 44.4 337.0 47.8 339.6 52.2 342.2 57.8 344.7 65.3 347.3 75.1 349.9 87.8 352.5 101.6 355.1 109.5 357.7 104.4 360.3 91.1 362.9 77.9 365.5 67.3 368.1 59.4 370.7 53.4 373.3 48.8 375.9 45.1 378.5 42.2 381.1 39.8 383.6 37.9 386.2 36.2 388.8 34.7 391.4 33.5 394.0 32.4 396.6 31.5 399.2 30.7 401.8 29.9 404.4 29.2 407.0 28.6 409.6 28.1 412.2 27.6 414.8 27.1 417.4 26.7 420.0 26.3 422.5 26 425.1 25.6 427.7 25.3 430.3 25 blue thick
pline 297.2 47.8 299.4 50.2 301.6 52.1 303.8 53.9 306.1 55.6 308.3 57.3 310.5 59.1 312.7 60.9 314.9 62.8 317.2 64.8 319.4 66.9 321.6 69 323.8 71.3 326.0 73.7 328.2 76.3 330.5 78.9 332.7 81.7 334.9 84.5 337.1 87.5 339.3 90.5 341.6 93.5 343.8 96.5 346.0 99.4 348.2 102.1 350.4 104.5 352.7 106.6 354.9 108.2 357.1 109.2 359.3 109.6 361.5 109.4 363.8 108.6 366.0 107.2 368.2 105.3 370.4 103.1 372.6 100.5 374.8 97.8 377.1 95 379.3 92.1 381.5 89.2 383.7 86.4 385.9 83.7 388.2 81 390.4 78.5 392.6 76.1 394.8 73.8 397.0 71.7 399.3 69.7 401.5 67.7 403.7 65.9 405.9 64.2 408.1 62.6 410.4 61.1 412.6 59.7 414.8 58.3 417.0 57 419.2 55.8 421.4 54.7 423.7 53.6 425.9 52.5 428.1 51.6 430.3 50.6 red thick
pline 319.6 68.5 321.5 71.7 323.3 74.2 325.2 76.5 327.0 78.7 328.9 80.8 330.7 82.9 332.5 84.9 334.4 86.8 336.2 88.8 338.1 90.6 339.9 92.5 341.8 94.3 343.6 96.1 345.5 97.7 347.3 99.4 349.1 100.9 351.0 102.4 352.8 103.7 354.7 105 356.5 106.1 358.4 107.1 360.2 107.9 362.1 108.6 363.9 109.1 365.8 109.4 367.6 109.6 369.4 109.6 371.3 109.4 373.1 109.1 375.0 108.6 376.8 108 378.7 107.3 380.5 106.4 382.4 105.4 384.2 104.3 386.0 103.2 387.9 102 389.7 100.7 391.6 99.3 393.4 98 395.3 96.6 397.1 95.2 399.0 93.8 400.8 92.3 402.7 90.9 404.5 89.5 406.3 88.1 408.2 86.8 410.0 85.4 411.9 84.1 413.7 82.8 415.6 81.5 417.4 80.3 419.3 79 421.1 77.9 422.9 76.7 424.8 75.6 426.6 74.5 428.5 73.4 430.3 72.4 gold thick
text 302.6 65.3 "lagging" right size=7
text 417.9 100.5 "leading" center size=7
text 444 7 "Field current" right size=7.4
text 273 120 "Power factor" left size=7.4
:::

- Each curve is for one load; from bottom to top they are no load, half load and full load.
- The line that joins the lowest points is the **unity power factor** line. To its left the power factor is lagging and to its right leading.
- For a higher load, more field current is needed for unity power factor, so the lowest point moves to the right.

**Test:** the motor runs at a constant load. The field current is changed in steps with a rheostat, and I_{a}, I_{f} and the wattmeter readings are noted. The two sets of curves are then plotted.

## 5.3.1 Hunting

:::fig Hunting: the torque angle swings about its new value
type: draw
size: 460 116
arrow 130 17 368 17 navy
arrow 130 17 130 109 navy
pline 130.0 41 164.5 41 164.5 41 165.7 41.9 166.8 43.6 167.9 46 169.1 49.1 170.2 52.7 171.4 56.7 172.6 61 173.7 65.5 174.8 69.9 176.0 74.3 177.2 78.4 178.3 82.2 179.4 85.5 180.6 88.4 181.8 90.6 182.9 92.2 184.1 93.1 185.2 93.4 186.4 93 187.5 92.1 188.7 90.5 189.8 88.4 190.9 85.9 192.1 83.1 193.2 80 194.4 76.7 195.6 73.4 196.7 70.1 197.9 66.9 199.0 64 200.1 61.3 201.3 59 202.5 57.2 203.6 55.7 204.8 54.8 205.9 54.4 207.1 54.4 208.2 54.9 209.4 55.9 210.5 57.2 211.7 59 212.8 61 213.9 63.2 215.1 65.6 216.2 68 217.4 70.5 218.6 72.9 219.7 75.2 220.9 77.3 222.0 79.1 223.2 80.7 224.3 81.9 225.4 82.8 226.6 83.3 227.8 83.4 228.9 83.2 230.0 82.6 231.2 81.8 232.4 80.6 233.5 79.2 234.7 77.6 235.8 75.9 236.9 74.1 238.1 72.2 239.2 70.4 240.4 68.7 241.6 67.1 242.7 65.6 243.8 64.3 245.0 63.3 246.2 62.5 247.3 62 248.4 61.8 249.6 61.8 250.8 62.1 251.9 62.7 253.0 63.4 254.2 64.4 255.4 65.5 256.5 66.7 257.6 68.1 258.8 69.4 260.0 70.8 261.1 72.1 262.2 73.4 263.4 74.5 264.6 75.5 265.7 76.4 266.9 77 268.0 77.5 269.1 77.8 270.3 77.9 271.4 77.7 272.6 77.4 273.8 76.9 274.9 76.3 276.1 75.5 277.2 74.6 278.4 73.7 279.5 72.7 280.6 71.6 281.8 70.6 283.0 69.7 284.1 68.8 285.2 68 286.4 67.3 287.6 66.7 288.7 66.3 289.9 66 291.0 65.9 292.1 65.9 293.3 66.1 294.5 66.4 295.6 66.8 296.8 67.4 297.9 68 299.1 68.7 300.2 69.4 301.4 70.2 302.5 70.9 303.7 71.6 304.8 72.3 306.0 73 307.1 73.5 308.2 74 309.4 74.4 310.6 74.6 311.7 74.8 312.9 74.8 314.0 74.7 315.1 74.5 316.3 74.3 317.5 73.9 318.6 73.5 319.8 73 320.9 72.5 322.1 71.9 323.2 71.3 324.4 70.8 325.5 70.2 326.7 69.8 327.8 69.3 328.9 68.9 330.1 68.6 331.2 68.4 332.4 68.2 333.6 68.2 334.7 68.2 335.8 68.3 337.0 68.5 338.1 68.7 339.3 69 340.5 69.3 341.6 69.7 342.8 70.1 343.9 70.5 345.1 71 346.2 71.4 347.4 71.8 348.5 72.1 349.6 72.4 350.8 72.7 352.0 72.9 353.1 73 navy thick
pline 164.5 71 355.4 71 hidden
pline 164.5 41 164.5 41 165.7 44.4 166.8 47.7 167.9 51.1 169.1 54.2 170.2 57.2 171.4 60 172.6 62.5 173.7 64.7 174.8 66.7 176.0 68.3 177.2 69.7 178.3 70.9 179.4 71.9 180.6 72.6 181.8 73.1 182.9 73.5 184.1 73.8 185.2 73.9 186.4 73.9 187.5 73.8 188.7 73.7 189.8 73.6 190.9 73.4 192.1 73.1 193.2 72.9 194.4 72.7 195.6 72.4 196.7 72.2 197.9 72 199.0 71.8 200.1 71.6 201.3 71.5 202.5 71.3 203.6 71.2 204.8 71.1 205.9 71 207.1 71 208.2 70.9 209.4 70.9 210.5 70.8 211.7 70.8 212.8 70.8 213.9 70.8 215.1 70.8 216.2 70.8 217.4 70.8 218.6 70.8 219.7 70.8 220.9 70.9 222.0 70.9 223.2 70.9 224.3 70.9 225.4 70.9 226.6 70.9 227.8 71 228.9 71 230.0 71 231.2 71 232.4 71 233.5 71 234.7 71 235.8 71 236.9 71 238.1 71 239.2 71 240.4 71 241.6 71 242.7 71 243.8 71 245.0 71 246.2 71 247.3 71 248.4 71 249.6 71 250.8 71 251.9 71 253.0 71 254.2 71 255.4 71 256.5 71 257.6 71 258.8 71 260.0 71 261.1 71 262.2 71 263.4 71 264.6 71 265.7 71 266.9 71 268.0 71 269.1 71 270.3 71 271.4 71 272.6 71 273.8 71 274.9 71 276.1 71 277.2 71 278.4 71 279.5 71 280.6 71 281.8 71 283.0 71 284.1 71 285.2 71 286.4 71 287.6 71 288.7 71 289.9 71 291.0 71 292.1 71 293.3 71 294.5 71 295.6 71 296.8 71 297.9 71 299.1 71 300.2 71 301.4 71 302.5 71 303.7 71 304.8 71 306.0 71 307.1 71 308.2 71 309.4 71 310.6 71 311.7 71 312.9 71 314.0 71 315.1 71 316.3 71 317.5 71 318.6 71 319.8 71 320.9 71 322.1 71 323.2 71 324.4 71 325.5 71 326.7 71 327.8 71 328.9 71 330.1 71 331.2 71 332.4 71 333.6 71 334.7 71 335.8 71 337.0 71 338.1 71 339.3 71 340.5 71 341.6 71 342.8 71 343.9 71 345.1 71 346.2 71 347.4 71 348.5 71 349.6 71 350.8 71 352.0 71 353.1 71 red
text 132.3 43.4 "old load" left size=7
text 361.4 68.4 "new δ" left size=7
text 213.6 97.2 "without damper" left size=7
text 201.8 39.4 "red: with damper winding" left size=7
text 366 7 "time" right size=7.4
text 135 104 "δ" left size=7.4
:::

When the load changes suddenly, the rotor has to move to a new torque angle. Because of its inertia it goes beyond the new position, comes back, and swings about it several times. This swinging is called **hunting**.

- **Causes:** sudden change of load, pulsating load such as a compressor, a fault or a change of frequency in the supply.
- **Effects:** mechanical strain, large changes of current and power, and possible loss of synchronism.
- **Remedies:** a **damper winding** (short-circuited copper bars in the pole faces) and a flywheel. When the rotor swings, currents are induced in the bars, and they oppose the swing. At a steady speed no current flows in them. The same bars help the motor to start as an induction motor.

# 5.4 Synchronous Condenser

**Definition:** an **over-excited** synchronous motor that runs on **no load** is called a synchronous condenser (or synchronous phase modifier). It takes a current that leads the voltage by nearly 90°, like a capacitor. So it gives reactive power to the system.

**How it improves the power factor**

Most loads in a factory are induction motors, which take a lagging current. The synchronous condenser is connected in parallel with them. Its leading reactive power cancels a part of the lagging reactive power. So the line current falls while the active power stays the same.

:::fig Power triangle with a synchronous condenser
type: draw
size: 460 121.9
poly 90 18 243.6 18 243.6 115.9 thin fill=blue
line 90 18 243.6 49.6 red thick
text 166.8 7 "P = 600 kW" center size=7.2
line 243.6 115.9 243.6 18 navy thick
arrow 253.6 115.9 253.6 49.6 red
text 259.6 79.7 "415 kVAR given by the condenser" left size=7.2
text 259.6 30.8 "197 kVAR left" left size=7.2
text 160 74 "857 kVA" right size=7.2
text 204 22 "632 kVA" center size=7.2
:::

If P is the load and φ_{1}, φ_{2} are the angles before and after,

**Q_{c} = P(tan φ_{1} − tan φ_{2})**

### Example 3: kVAR of a synchronous condenser

**Question.** A factory takes 600 kW at 0.7 lagging. Find the kVAR of the condenser that raises the power factor to 0.95 lagging.

**Solution.**

cos φ_{1} = 0.7, tan φ_{1} = 1.0202, so Q_{1} = 600 × 1.0202 = 612.1 kVAR

cos φ_{2} = 0.95, tan φ_{2} = 0.3287, so Q_{2} = 600 × 0.3287 = 197.2 kVAR

**Q_{c} = 612.1 − 197.2 = 415 kVAR** (losses of the condenser neglected)

The supply falls from 600/0.7 = 857 kVA to 600/0.95 = **632 kVA**, a drop of 26%.

:::note Example 4 (Motor that gives power and improves the power factor)
**Question.** A factory takes 300 kW at 0.75 lagging. A synchronous motor that takes 60 kW at 0.8 leading is added. Find the new power factor.

**Solution.** Reactive power of the factory = 300 × tan(cos^{−1}0.75) = 264.6 kVAR lagging

The motor gives 60 × 0.75 = 45 kVAR leading, so the total is 219.6 kVAR. Total power = 360 kW

Power factor = 360/√(360² + 219.6²) = **0.854 lagging**. The motor drives a load and improves the power factor at the same time.
:::

**Advantages**

1. The reactive power can be changed **smoothly** by the field current.
2. It can also absorb reactive power when it is under-excited.
3. Its inertia helps to keep the system stable, and it can take short overloads.
4. It does not produce harmonics.

**Disadvantages:** the losses are higher than in static capacitors, it makes noise, it costs more in small sizes, and it needs a starting arrangement and maintenance.

**Uses:** at large substations and at the receiving end of long lines, above about 500 kVAR.

**Advantages of a high power factor:** smaller current and I²R loss, smaller cables and transformers, better voltage regulation, and no penalty in the bill.

**Synchronous and induction motors**

| Synchronous motor | Induction motor |
|---|---|
| Constant speed at all loads | Speed falls slightly with load |
| Needs DC excitation | Needs no DC excitation |
| Not self-starting | Self-starting |
| Can work at lagging, unity and leading power factor | Always lagging |

# 5.5 Universal Motor and AC Servomotor

**(a) Universal motor**

It is a small series motor that can run on **both AC and DC** at nearly the same speed and output.

:::fig Universal motor: circuit and speed-torque curves
type: draw
size: 460 110
circle 24 87 2 fill=white
circle 24 27 2 fill=white
text 28 59 "AC or DC" left size=7
text 28 50 "supply" left size=7
pline 26 87 40 87
pline 40 87 51 87 51 87 51.6 89.7 53.1 91.6 55.2 92.3 57.4 91.6 58.9 89.7 59.5 87 59.5 87 60.1 89.7 61.6 91.6 63.8 92.3 65.9 91.6 67.4 89.7 68 87 68 87 68.6 89.7 70.1 91.6 72.2 92.3 74.4 91.6 75.9 89.7 76.5 87 76.5 87 77.1 89.7 78.6 91.6 80.8 92.3 82.9 91.6 84.4 89.7 85 87 96 87
text 68 72.4 "series field" center size=7.2
pline 96 87 120 87 120 75
poly 117 68.5 123 68.5 123 74.5 117 74.5 thin fill=grey
poly 117 39.5 123 39.5 123 45.5 117 45.5 thin fill=grey
circle 120 57 13 fill=blue
text 120 54.3 "M" center bold size=7.6
pline 120 39 120 27 26 27
text 72 7 "(a) Universal motor" center bold size=7.4
arrow 196 31 294 31 navy
arrow 196 31 196 103 navy
pline 201.1 93.1 203.1 93.1 205.0 93.1 206.9 91.7 208.9 87.8 210.8 84.7 212.7 82 214.6 79.7 216.6 77.7 218.5 76 220.4 74.4 222.4 73 224.3 71.7 226.2 70.6 228.1 69.5 230.1 68.5 232.0 67.6 233.9 66.8 235.9 66 237.8 65.3 239.7 64.6 241.6 64 243.6 63.4 245.5 62.8 247.4 62.3 249.4 61.7 251.3 61.3 253.2 60.8 255.1 60.3 257.1 59.9 259.0 59.5 260.9 59.1 262.9 58.8 264.8 58.4 266.7 58.1 268.6 57.7 270.6 57.4 272.5 57.1 274.4 56.8 276.4 56.5 278.3 56.2 red thick
pline 200.3 93.1 202.2 93.1 204.1 88.3 206.1 83.7 208.0 80.1 209.9 77.2 211.9 74.8 213.8 72.7 215.7 71 217.6 69.4 219.6 68 221.5 66.8 223.4 65.7 225.4 64.7 227.3 63.7 229.2 62.9 231.1 62.1 233.1 61.4 235.0 60.7 236.9 60.1 238.9 59.5 240.8 58.9 242.7 58.4 244.6 57.9 246.6 57.5 248.5 57 250.4 56.6 252.4 56.2 254.3 55.8 256.2 55.4 258.1 55.1 260.1 54.8 262.0 54.5 263.9 54.1 265.9 53.9 267.8 53.6 269.7 53.3 271.6 53 273.6 52.8 275.5 52.5 277.4 52.3 hidden
text 238.9 75.7 "DC" left size=7
text 213.1 47.7 "AC" center size=7
text 292 21 "Torque" right size=7.4
text 201 98 "Speed" left size=7.4
text 241 7 "(b) Characteristics" center bold size=7.4
:::

**Construction:** it is like a DC series motor, with a field winding, an armature, a commutator and brushes, all in series. To work well on AC it has some changes:

- The whole magnetic circuit is **laminated**, to reduce the eddy current loss.
- The field has **few turns**, to reduce its reactance.
- The armature has more conductors, to make up the torque. A **compensating winding** is used in larger motors to reduce sparking.

**Operation:** the field and the armature carry the same current. On AC both the flux and the armature current reverse at the same moment. The torque T ∝ φI_{a} ∝ I_{a}², so it is always in the **same direction**.

The speed–torque curve is like that of a series motor: a high starting torque and a very high speed on light load (up to 20 000 rpm). On AC the speed is a little lower because of the reactance drop.

**Applications:** mixers, vacuum cleaners, portable drills, sewing machines, hair dryers.

**(b) AC servomotor**

It is a small **two-phase induction motor** used to control position or speed in a closed loop.

:::fig Two-phase AC servomotor and its torque-speed curves
type: draw
size: 460 118
circle 40 103 2 fill=white
text 35 100.4 "V1" right size=7.2
circle 40 41 2 fill=white
pline 42 103 74 103
pline 74 103 74 90 74 90 76.8 89.4 78.9 87.8 79.6 85.5 78.9 83.2 76.8 81.6 74 81 74 81 76.8 80.4 78.9 78.8 79.6 76.5 78.9 74.2 76.8 72.6 74 72 74 72 76.8 71.4 78.9 69.8 79.6 67.5 78.9 65.2 76.8 63.6 74 63 74 63 76.8 62.4 78.9 60.8 79.6 58.5 78.9 56.2 76.8 54.6 74 54 74 41
text 66 69.4 "reference" right size=7.2
pline 74 41 42 41
circle 130 72 18 fill=blue
text 130 69 "rotor" center size=6.8
pline 98 27 112 27 112 27 112.6 29.8 114.2 31.9 116.5 32.6 118.8 31.9 120.4 29.8 121 27 121 27 121.6 29.8 123.2 31.9 125.5 32.6 127.8 31.9 129.4 29.8 130 27 130 27 130.6 29.8 132.2 31.9 134.5 32.6 136.8 31.9 138.4 29.8 139 27 139 27 139.6 29.8 141.2 31.9 143.5 32.6 145.8 31.9 147.4 29.8 148 27 162 27
pline 98 27 98 15
pline 162 27 162 15
circle 98 13 2 fill=white
circle 162 13 2 fill=white
text 168 29 "control winding" left size=7.2
text 130 7 "Vc" center bold size=7.4
text 130 97 "windings 90° apart" center size=7
arrow 290 19 438 19 navy
arrow 290 19 290 111 navy
pline 290.0 95.4 416.7 19 red thick
pline 290.0 72.5 378.7 19 blue thick
pline 290.0 49.5 340.7 19 gold thick
text 362.7 56.3 "large control voltage" left size=7
text 294.7 26 "small" left size=7
text 436 9 "Speed" right size=7.4
text 295 106 "Torque" left size=7.4
:::

**Construction**

- The stator has two windings 90° apart. The **reference winding** gets a fixed voltage. The **control winding** gets a variable voltage from the servo amplifier, 90° out of phase with the first.
- The rotor is a squirrel cage of **high resistance**, thin and long, so its inertia is small. In the **drag-cup** type only a light aluminium cup turns.

**Operation**

The two voltages produce a rotating field and a torque. The torque depends on the control voltage. If the control voltage changes sign, its phase changes from +90° to −90° and the motor turns in the **opposite direction**. When it is zero, the motor stops.

Because of the high rotor resistance (X/R is small), the torque–speed curve is nearly a **straight line with a negative slope**. This gives stable control and no single-phasing: with zero control voltage the torque acts as a brake.

**Applications:** instrument servos, robots, radar antennas, plotters, machine tools.

# 5.6 Linear Induction Motor and PMSM

**(a) Linear induction motor (LIM)**

It gives motion in a **straight line**. If a three-phase induction motor is cut along its axis and laid flat, it becomes a linear motor. The stator becomes the **primary** and the rotor the **secondary**.

:::fig Linear induction motor
type: draw
size: 460 111
poly 50 49 370 49 370 85 50 85 thin fill=grey
poly 63 45 77 45 77 65 63 65 thin fill=pink
text 70 52.6 "R" center size=6.6
poly 89 45 103 45 103 65 89 65 thin fill=cream
text 96 52.6 "Y" center size=6.6
poly 115 45 129 45 129 65 115 65 thin fill=blue
text 122 52.6 "B" center size=6.6
poly 141 45 155 45 155 65 141 65 thin fill=pink
text 148 52.6 "R" center size=6.6
poly 167 45 181 45 181 65 167 65 thin fill=cream
text 174 52.6 "Y" center size=6.6
poly 193 45 207 45 207 65 193 65 thin fill=blue
text 200 52.6 "B" center size=6.6
poly 219 45 233 45 233 65 219 65 thin fill=pink
text 226 52.6 "R" center size=6.6
poly 245 45 259 45 259 65 245 65 thin fill=cream
text 252 52.6 "Y" center size=6.6
poly 271 45 285 45 285 65 271 65 thin fill=blue
text 278 52.6 "B" center size=6.6
poly 297 45 311 45 311 65 297 65 thin fill=pink
text 304 52.6 "R" center size=6.6
poly 323 45 337 45 337 65 323 65 thin fill=cream
text 330 52.6 "Y" center size=6.6
poly 349 45 363 45 363 65 349 65 thin fill=blue
text 356 52.6 "B" center size=6.6
poly 30 27 410 27 410 35 30 35 thin fill=cream
poly 30 17 410 17 410 27 30 27 thin fill=grey
text 210 74 "primary: core with three-phase winding" center size=7
text 414 29 "aluminium plate" left size=6.6
text 414 19 "back iron" left size=6.6
arrow 160 95 260 95 red
text 210 99 "travelling field, vs = 2 τ f" center bold size=7.4
dim 77 7 155 7 "pole pitch τ"
:::

**Construction**

- The primary is a flat laminated core with slots and a three-phase winding.
- The secondary is a plate of aluminium or copper, with a steel plate behind it for the flux.
- One of the two is longer than the other. Either of them can be the moving part. A LIM with a primary on both sides of the plate is called double-sided.

**Operation**

The three-phase current produces a flux that **travels in a straight line** at the synchronous speed

**v_{s} = 2τf** m/s, where τ is the pole pitch

It induces currents in the plate. The force between the flux and the currents is a linear thrust. The slip is s = (v_{s} − v)/v_{s} and the thrust is F = P_{2}/v_{s}.

**Example:** τ = 12 cm and f = 50 Hz give v_{s} = 2 × 0.12 × 50 = 12 m/s (43.2 km/h). At a slip of 10% the speed is 10.8 m/s.

**Features:** no gears and no rotating parts, but a large air gap, so the power factor and efficiency are low. At the two ends the field is disturbed (**end effect**).

**Applications:** metro and high-speed trains, cranes, sliding doors, conveyors, pumping of liquid metal.

**(b) Permanent magnet synchronous motor (PMSM)**

It is a synchronous motor in which the DC field winding is replaced by **permanent magnets** on the rotor.

:::fig Permanent magnet synchronous motor (four poles)
type: draw
size: 460 117
circle 110 59 52 thin fill=grey
circle 110 59 34 thin fill=white
circle 148.6 69.4 3.6 thin fill=pink
circle 138.3 87.3 3.6 thin fill=cream
circle 120.4 97.6 3.6 thin fill=blue
circle 99.6 97.6 3.6 thin fill=pink
circle 81.7 87.3 3.6 thin fill=cream
circle 71.4 69.4 3.6 thin fill=blue
circle 71.4 48.6 3.6 thin fill=pink
circle 81.7 30.7 3.6 thin fill=cream
circle 99.6 20.4 3.6 thin fill=blue
circle 120.4 20.4 3.6 thin fill=pink
circle 138.3 30.7 3.6 thin fill=cream
circle 148.6 48.6 3.6 thin fill=blue
circle 110 59 29 thin fill=blue
circle 110 59 6 thin fill=white
poly 131.2 45.8 132.8 48.8 134 52.1 134.8 55.5 135 59 134.8 62.5 134 65.9 132.8 69.2 131.2 72.2 135.9 75.2 137.9 71.4 139.3 67.4 140.2 63.2 140.5 59 140.2 54.8 139.3 50.6 137.9 46.6 135.9 42.8 thin fill=cream
text 128 56.4 "N" center bold size=7.4
poly 123.2 80.2 120.2 81.8 116.9 83 113.5 83.8 110 84 106.5 83.8 103.1 83 99.8 81.8 96.8 80.2 93.8 84.9 97.6 86.9 101.6 88.3 105.8 89.2 110 89.5 114.2 89.2 118.4 88.3 122.4 86.9 126.2 84.9 thin fill=pink
text 110 74.4 "S" center bold size=7.4
poly 88.8 72.2 87.2 69.2 86 65.9 85.2 62.5 85 59 85.2 55.5 86 52.1 87.2 48.8 88.8 45.8 84.1 42.8 82.1 46.6 80.7 50.6 79.8 54.8 79.5 59 79.8 63.2 80.7 67.4 82.1 71.4 84.1 75.2 thin fill=cream
text 92 56.4 "N" center bold size=7.4
poly 96.8 37.8 99.8 36.2 103.1 35 106.5 34.2 110 34 113.5 34.2 116.9 35 120.2 36.2 123.2 37.8 126.2 33.1 122.4 31.1 118.4 29.7 114.2 28.8 110 28.5 105.8 28.8 101.6 29.7 97.6 31.1 93.8 33.1 thin fill=pink
text 110 38.4 "S" center bold size=7.4
line 150 89 190 101 thin
text 193 98.4 "stator with three-phase winding" left size=7.2
line 132 77 190 81 thin
text 193 78.4 "permanent magnets on the rotor" left size=7.2
line 113 55 190 51 thin
text 193 48.4 "shaft" left size=7.2
line 140 47 190 33 thin
text 193 30.4 "air gap" left size=7.2
:::

**Construction**

- The stator has a three-phase sinusoidally distributed winding, like an induction motor.
- The rotor has magnets of ferrite or neodymium–iron–boron. They are fixed on the surface, or placed inside the rotor for high speeds.
- There are no slip rings, brushes or field losses.

**Operation**

The stator gives a rotating field at N_{s} and the magnets lock with it. The back EMF is **sinusoidal** and the torque is smooth. The motor is fed from an inverter whose frequency rises from zero. A position sensor (encoder or resolver) tells the inverter the position of the rotor, so it always stays in step.

**Advantages:** high efficiency and power factor, high torque for its size, low noise. **Drawbacks:** costly magnets, which can lose their magnetism at a high temperature; an inverter is needed.

**Applications:** electric vehicles, robots, lifts, machine tools, air conditioners.

# 5.7 Switched Reluctance and BLDC Motors

**(a) Switched reluctance motor (SRM)**

:::fig Switched reluctance motor with 6 stator and 4 rotor poles
type: draw
size: 460 143
circle 110 71.6 56 thin fill=grey
circle 110 71.6 47 thin fill=white
poly 118 119.6 118 100.6 102 100.6 102 119.6 thin fill=grey
poly 102 116.6 102 103.6 97 103.6 97 116.6 thin fill=pink
poly 118 116.6 118 103.6 123 103.6 123 116.6 thin fill=pink
text 110 131 "A" center bold size=7.4
poly 72.4 102.5 88.9 93 80.9 79.2 64.4 88.7 thin fill=grey
poly 67 87.2 78.3 80.7 75.8 76.3 64.5 82.8 thin fill=white
poly 75 101 86.3 94.5 88.8 98.9 77.5 105.4 thin fill=white
text 56.3 100 "B" center bold size=7.4
poly 64.4 54.5 80.9 64 88.9 50.2 72.4 40.7 thin fill=grey
poly 75 42.2 86.3 48.7 88.8 44.3 77.5 37.8 thin fill=white
poly 67 56 78.3 62.5 75.8 66.9 64.5 60.4 thin fill=white
text 56.3 38 "C" center bold size=7.4
poly 102 23.6 102 42.6 118 42.6 118 23.6 thin fill=grey
poly 118 26.6 118 39.6 123 39.6 123 26.6 thin fill=pink
poly 102 26.6 102 39.6 97 39.6 97 26.6 thin fill=pink
text 110 7 "A'" center bold size=7.4
poly 147.6 40.7 131.1 50.2 139.1 64 155.6 54.5 thin fill=grey
poly 153 56 141.7 62.5 144.2 66.9 155.5 60.4 thin fill=white
poly 145 42.2 133.7 48.7 131.2 44.3 142.5 37.8 thin fill=white
text 163.7 38 "B'" center bold size=7.4
poly 155.6 88.7 139.1 79.2 131.1 93 147.6 102.5 thin fill=grey
poly 145 101 133.7 94.5 131.2 98.9 142.5 105.4 thin fill=white
poly 153 87.2 141.7 80.7 144.2 76.3 155.5 82.8 thin fill=white
text 163.7 100 "C'" center bold size=7.4
poly 118 84.6 118 99.1 102 99.1 102 84.6 97 79.6 82.5 79.6 82.5 63.6 97 63.6 102 58.6 102 44.1 118 44.1 118 58.6 123 63.6 137.5 63.6 137.5 79.6 123 79.6 thin fill=blue
circle 110 71.6 5 thin fill=white
line 122 109.6 200 117.6 thin
text 203 115 "phase A winding on two opposite poles" left size=7.2
line 152 93.6 200 97.6 thin
text 203 95 "stator: six salient poles" left size=7.2
line 134 73.6 200 73.6 thin
text 203 71 "rotor: four poles, no winding, no magnet" left size=7.2
text 200 47.6 "Phases A, B and C are switched on in turn" left size=7
text 200 37.6 "by the converter, using the rotor position." left size=7
:::

**Construction**

- Both the stator and the rotor have **salient poles**. Common types are 6/4 and 8/6 (stator/rotor poles).
- Each stator pole has a coil. The coils of two opposite poles are joined to form one phase, so a 6/4 motor has three phases.
- The rotor is of laminated steel, with **no winding and no magnets**.

**Operation**

When a phase is switched on, the nearest rotor poles turn to face the excited stator poles. In this position the **reluctance is minimum** and the inductance is maximum. Before the poles are in line, that phase is switched off and the next one is switched on. So the rotor keeps turning, opposite to the order of the phases in a 6/4 motor. A position sensor and a converter control the switching.

Torque **T = ½ i² dL/dθ**. It does not depend on the direction of the current.

Step angle = 360°/(number of phases × rotor poles) = 360/(3 × 4) = **30°**

**Advantages:** simple, strong and cheap rotor; high speed; high starting torque; it can run even if one phase fails. **Drawbacks:** torque ripple, noise and vibration; a converter and a sensor are needed.

**Applications:** electric vehicles, washing machines, vacuum cleaners, compressors, mining drives.

**(b) Brushless DC motor (BLDC)**

:::fig Brushless DC motor with its electronic commutation
type: draw
size: 460 108.4
circle 24 83 2 fill=white
text 19 80.4 "+" right size=7.2
circle 24 59 2 fill=white
text 19 56.4 "−" right size=7.2
pline 26 83 62 83
pline 26 59 62 59
text 14 95 "DC supply" left size=7
poly 62 51 138 51 138 91 62 91 thin fill=pink
text 100 77 "Three-phase" center size=7.2
text 100 68.4 "inverter" center size=7.2
text 100 59.8 "(6 switches)" center size=7.2
line 138 83 196 83
line 138 71 196 71
line 138 59 196 59
text 166 87 "A, B, C" center size=7
circle 222 71 28 fill=grey
circle 222 71 18 fill=white
circle 222 71 14 fill=blue
text 228 68.4 "N" center bold size=7
text 216 68.4 "S" center bold size=7
line 244 87 280 99 thin
text 283 96.4 "stator with three-phase winding" left size=7.2
line 232 77 280 81 thin
text 283 78.4 "permanent magnet rotor" left size=7.2
line 222 47 280 57 thin
text 283 54.4 "Hall sensors show the rotor position" left size=7.2
poly 218 42 226 42 226 47 218 47 thin fill=pink
poly 203 43.5 211 43.5 211 48.5 203 48.5 thin fill=pink
poly 233 43.5 241 43.5 241 48.5 233 48.5 thin fill=pink
pline 222 41 222 19 navy
arrow 222 19 138 19 navy
poly 62 7 138 7 138 31 62 31 thin fill=cream
text 100 16.4 "Controller" center size=7.2
arrow 100 31 100 51 red
:::

**Construction**

- The stator has a three-phase winding (usually concentrated). The rotor has **permanent magnets**.
- **Hall sensors** in the stator show the position of the rotor poles.
- There is no commutator and no brushes. An inverter with six switches does the work of the commutator. This is **electronic commutation**.

**Operation**

The controller reads the three Hall signals and switches on **two phases at a time**. The stator field pulls the rotor magnets. After every **60° electrical** the next pair is switched on, so there are six steps in one electrical cycle. The field is always ahead of the rotor poles and the torque is continuous. The back EMF is **trapezoidal**. The speed is controlled by the applied voltage (PWM), as in a DC motor.

**Advantages:** no brush wear and no sparking, long life, high efficiency, high speed, little maintenance. **Drawbacks:** the cost of the magnets, controller and sensors.

**Applications:** computer fans and hard disks, drones, electric scooters, ceiling fans, medical equipment.

| Point | SRM | BLDC | PMSM |
|---|---|---|---|
| Rotor | Steel only | Magnets | Magnets |
| Back EMF | None of its own | Trapezoidal | Sinusoidal |
| Current | Pulses | Square wave | Sine wave |
| Torque ripple | High | Medium | Low |

## 5.7.1 Torque of the switched reluctance motor

:::fig Inductance, current and torque of one phase of an SRM
type: draw
size: 460 131
arrow 90 77.6 400 77.6 thin
arrow 90 41.6 400 41.6 thin
arrow 90 9.6 400 9.6 thin
pline 90.0 81.6 120.0 81.6 170.0 113.6 180.0 113.6 230.0 81.6 260.0 81.6 310.0 113.6 320.0 113.6 370.0 81.6 390.0 81.6 navy thick
text 84 95 "L" right bold size=7.6
pline 90.0 41.6 118.0 41.6 124.0 61.6 160.0 61.6 172.0 41.6 258.0 41.6 264.0 61.6 300.0 61.6 312.0 41.6 390.0 41.6 red thick
text 84 49 "i" right bold size=7.6
pline 90.0 9.6 120.0 9.6 124.0 29.6 160.0 29.6 170.0 9.6 260.0 9.6 264.0 29.6 300.0 29.6 310.0 9.6 390.0 9.6 blue thick
text 84 17 "T" right bold size=7.6
text 406 7 "θ" left bold size=7.6
text 175 119 "poles in line" center size=6.8
line 120 9.6 120 113.6 cons
line 170 9.6 170 113.6 cons
line 260 9.6 260 113.6 cons
line 310 9.6 310 113.6 cons
:::

The inductance of a phase is greatest when a rotor pole is in line with the stator pole, and smallest when it is between two stator poles. The torque is

**T = ½ i² dL/dθ**

- While the inductance rises, the torque is positive (motoring). While it falls, the torque is negative (braking).
- The torque depends on i², so its direction does not depend on the direction of the current. A simple converter with one-way current is enough.
- The current must be switched on when a pole pair starts to come near and switched off before they are in line. So a position sensor is needed.
- **Step angle** = 360°/(mN_{r}), where m is the number of phases and N_{r} the number of rotor poles. For the 6/4 motor it is 360/(3 × 4) = 30°.

:::note Example 5 (Linear and switched reluctance motors)
**Question.** (a) A linear induction motor has a pole pitch of 10 cm and works at 50 Hz. The vehicle moves at 8.5 m/s. Find the slip. (b) A switched reluctance motor has 8 stator and 6 rotor poles (4 phases). Find the step angle and the switching frequency of each phase at 1500 rpm.

**Solution.** (a) v_{s} = 2τf = 2 × 0.1 × 50 = 10 m/s, so s = (10 − 8.5)/10 = **15%**

(b) Step angle = 360/(4 × 6) = **15°**. Each phase is switched on once for every rotor pole: f = N_{r}N/60 = 6 × 1500/60 = **150 Hz**
:::

# 5.8 Choice of a Motor

| Need | Suitable motor |
|---|---|
| Constant speed and power factor correction | Synchronous motor |
| High speed and light weight on AC or DC | Universal motor |
| Small position control | AC servomotor, PMSM |
| Straight-line motion | Linear induction motor |
| Electric vehicle | PMSM, BLDC, switched reluctance motor |
| Fan or pump at home with low energy use | BLDC motor |

:::note Common mistakes in this module
- Saying that the speed of a synchronous motor falls with load. Only the torque angle changes; the speed stays at N_{s}.
- Taking an over-excited motor as lagging. An over-excited motor takes a leading current.
- Using line voltage with a phase EMF in P = 3VE sin δ/X_{s}. Both must be phase values.
- Mixing the BLDC motor with the PMSM. The back EMF of the BLDC is trapezoidal, and that of the PMSM is a sine wave.
- Reversing a universal motor by reversing the supply. Interchange the ends of the field or of the armature, not both.
:::

# 5.9 Practice (with answers)

:::panel
1. Find the speed of a 6-pole, 50 Hz synchronous motor at half load. **Answer:** 1000 rpm, the same as at full load
2. V = E = 230 V per phase and X_{s} = 5 Ω. Find the maximum power. **Answer:** 31.7 kW
3. A load takes 100 kW at 0.8 lagging. Find the kVAR needed for unity power factor. **Answer:** 75 kVAR
4. Find the synchronous speed of a linear motor with τ = 15 cm at 50 Hz. **Answer:** 15 m/s
5. A 12/8 switched reluctance motor has 3 phases. Find its step angle. **Answer:** 15°
6. At what torque angle is the power half of the maximum? **Answer:** 30°
:::

# Quick Revision

:::panel
- A synchronous motor runs only at N_{s}. It is not self-starting; damper bars or a small motor are used to start it.
- P = (3VE/X_{s}) sin δ; greatest at δ = 90°.
- Load up: δ and I_{a} rise, speed is constant. Excitation up: power factor goes from lagging through unity to leading.
- V curve: I_{a} against field current; lowest point at unity power factor.
- Hunting is the swinging of the rotor; it is reduced by damper windings.
- Synchronous condenser: over-excited motor on no load; Q_{c} = P(tan φ_{1} − tan φ_{2}).
- SRM: T = ½i² dL/dθ. BLDC: electronic commutation with Hall sensors. LIM: v_{s} = 2τf.
:::

# 5.10 Important Exam Questions

:::panel
1. Why is a synchronous motor not self-starting? Explain the methods of starting.
2. Draw the phasor diagrams at lagging, unity and leading power factors. Define the torque angle.
3. Explain the effect of a change of load and of excitation on a synchronous motor.
4. Draw and explain the V curves and inverted V curves.
5. What is a synchronous condenser? How does it improve the power factor?
6. Explain the universal motor and the AC servomotor.
7. Explain the linear induction motor, PMSM, SRM and BLDC motor with their applications.
:::
