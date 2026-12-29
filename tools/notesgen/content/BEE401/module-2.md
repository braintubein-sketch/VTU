---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 2
title: Three-Phase Induction Motors
syllabus: Concept and generation of rotating magnetic field, principle of operation, construction, classification and types, squirrel-cage, slip-ring. Slip and its significance, torque equation, torque-slip characteristic covering motoring, generating and braking regions of operation, maximum torque. (Texts: D. P. Kothari and I. J. Nagrath, Electric Machines; Ashfaq Husain, Electric Machines)
---

# 2.1 Rotating Magnetic Field

A three-phase induction motor works because its stator winding produces a magnetic field that turns in space, although the winding itself does not move.

:::fig Three-phase currents in the stator winding
type: draw
size: 460 111.4
arrow 110 55 392 55 thin
arrow 110 7 110 105 thin
text 398 52.4 "ωt" left size=7.4
text 103 98.4 "i" right size=7.4
pline 110.0 55 114.3 59.2 118.6 63.3 123.0 67.4 127.3 71.3 131.6 75 135.9 78.5 140.2 81.8 144.6 84.7 148.9 87.4 153.2 89.6 157.5 91.5 161.8 93 166.2 94.1 170.5 94.8 174.8 95 179.1 94.8 183.4 94.1 187.8 93 192.1 91.5 196.4 89.6 200.7 87.4 205.0 84.7 209.4 81.8 213.7 78.5 218.0 75 222.3 71.3 226.6 67.4 231.0 63.3 235.3 59.2 239.6 55 243.9 50.8 248.2 46.7 252.6 42.6 256.9 38.7 261.2 35 265.5 31.5 269.8 28.2 274.2 25.3 278.5 22.6 282.8 20.4 287.1 18.5 291.4 17 295.8 15.9 300.1 15.2 304.4 15 308.7 15.2 313.0 15.9 317.4 17 321.7 18.5 326.0 20.4 330.3 22.6 334.6 25.3 339.0 28.2 343.3 31.5 347.6 35 351.9 38.7 356.2 42.6 360.6 46.7 364.9 50.8 369.2 55 red thick
pline 110.0 20.4 114.3 18.5 118.6 17 123.0 15.9 127.3 15.2 131.6 15 135.9 15.2 140.2 15.9 144.6 17 148.9 18.5 153.2 20.4 157.5 22.6 161.8 25.3 166.2 28.2 170.5 31.5 174.8 35 179.1 38.7 183.4 42.6 187.8 46.7 192.1 50.8 196.4 55 200.7 59.2 205.0 63.3 209.4 67.4 213.7 71.3 218.0 75 222.3 78.5 226.6 81.8 231.0 84.7 235.3 87.4 239.6 89.6 243.9 91.5 248.2 93 252.6 94.1 256.9 94.8 261.2 95 265.5 94.8 269.8 94.1 274.2 93 278.5 91.5 282.8 89.6 287.1 87.4 291.4 84.7 295.8 81.8 300.1 78.5 304.4 75 308.7 71.3 313.0 67.4 317.4 63.3 321.7 59.2 326.0 55 330.3 50.8 334.6 46.7 339.0 42.6 343.3 38.7 347.6 35 351.9 31.5 356.2 28.2 360.6 25.3 364.9 22.6 369.2 20.4 navy thick
pline 110.0 89.6 114.3 87.4 118.6 84.7 123.0 81.8 127.3 78.5 131.6 75 135.9 71.3 140.2 67.4 144.6 63.3 148.9 59.2 153.2 55 157.5 50.8 161.8 46.7 166.2 42.6 170.5 38.7 174.8 35 179.1 31.5 183.4 28.2 187.8 25.3 192.1 22.6 196.4 20.4 200.7 18.5 205.0 17 209.4 15.9 213.7 15.2 218.0 15 222.3 15.2 226.6 15.9 231.0 17 235.3 18.5 239.6 20.4 243.9 22.6 248.2 25.3 252.6 28.2 256.9 31.5 261.2 35 265.5 38.7 269.8 42.6 274.2 46.7 278.5 50.8 282.8 55 287.1 59.2 291.4 63.3 295.8 67.4 300.1 71.3 304.4 75 308.7 78.5 313.0 81.8 317.4 84.7 321.7 87.4 326.0 89.6 330.3 91.5 334.6 93 339.0 94.1 343.3 94.8 347.6 95 351.9 94.8 356.2 94.1 360.6 93 364.9 91.5 369.2 89.6 blue thick
text 174 99.4 "R" center bold size=7.6
text 262 99.4 "Y" center bold size=7.6
text 348 99.4 "B" center bold size=7.6
line 196.4 52 196.4 58 thin
line 282.8 52 282.8 58 thin
line 369.2 52 369.2 58 thin
text 196 40.4 "120°" center size=6.8
text 283 40.4 "240°" center size=6.8
text 369 40.4 "360°" center size=6.8
:::

Three windings are placed 120° apart in space on the stator. They carry currents that are 120° apart in time. The fluxes they produce are

φ_{R} = φ_{m} sin ωt

φ_{Y} = φ_{m} sin(ωt − 120°)

φ_{B} = φ_{m} sin(ωt − 240°)

The total flux is the **phasor sum** of the three along their own axes.

:::fig Fluxes of the three phases and their resultant at four instants
type: draw
size: 460 123.4
pline 26.0 67 28.4 70.5 30.8 73.9 33.1 77.4 35.5 80.7 37.9 83.9 40.3 87 42.6 89.9 45.0 92.7 47.4 95.3 49.8 97.6 52.2 99.8 54.5 101.6 56.9 103.3 59.3 104.6 61.7 105.6 64.1 106.4 66.4 106.8 68.8 107 71.2 106.8 73.6 106.4 75.9 105.6 78.3 104.6 80.7 103.3 83.1 101.6 85.5 99.8 87.8 97.6 90.2 95.3 92.6 92.7 95.0 89.9 97.4 87 99.7 83.9 102.1 80.7 104.5 77.4 106.9 73.9 109.2 70.5 111.6 67 114.0 63.5 116.4 60.1 118.8 56.6 121.1 53.3 123.5 50.1 125.9 47 128.3 44.1 130.6 41.3 133.0 38.7 135.4 36.4 137.8 34.2 140.2 32.4 142.5 30.7 144.9 29.4 147.3 28.4 149.7 27.6 152.1 27.2 154.4 27 156.8 27.2 159.2 27.6 161.6 28.4 163.9 29.4 166.3 30.7 168.7 32.4 171.1 34.2 173.5 36.4 175.8 38.7 178.2 41.3 180.6 44.1 183.0 47 185.4 50.1 187.7 53.3 190.1 56.6 192.5 60.1 194.9 63.5 197.2 67 red
pline 26.0 32.4 28.4 30.7 30.8 29.4 33.1 28.4 35.5 27.6 37.9 27.2 40.3 27 42.6 27.2 45.0 27.6 47.4 28.4 49.8 29.4 52.2 30.7 54.5 32.4 56.9 34.2 59.3 36.4 61.7 38.7 64.1 41.3 66.4 44.1 68.8 47 71.2 50.1 73.6 53.3 75.9 56.6 78.3 60.1 80.7 63.5 83.1 67 85.5 70.5 87.8 73.9 90.2 77.4 92.6 80.7 95.0 83.9 97.4 87 99.7 89.9 102.1 92.7 104.5 95.3 106.9 97.6 109.2 99.8 111.6 101.6 114.0 103.3 116.4 104.6 118.8 105.6 121.1 106.4 123.5 106.8 125.9 107 128.3 106.8 130.6 106.4 133.0 105.6 135.4 104.6 137.8 103.3 140.2 101.6 142.5 99.8 144.9 97.6 147.3 95.3 149.7 92.7 152.1 89.9 154.4 87 156.8 83.9 159.2 80.7 161.6 77.4 163.9 73.9 166.3 70.5 168.7 67 171.1 63.5 173.5 60.1 175.8 56.6 178.2 53.3 180.6 50.1 183.0 47 185.4 44.1 187.7 41.3 190.1 38.7 192.5 36.4 194.9 34.2 197.2 32.4 gold
pline 26.0 101.6 28.4 99.8 30.8 97.6 33.1 95.3 35.5 92.7 37.9 89.9 40.3 87 42.6 83.9 45.0 80.7 47.4 77.4 49.8 73.9 52.2 70.5 54.5 67 56.9 63.5 59.3 60.1 61.7 56.6 64.1 53.3 66.4 50.1 68.8 47 71.2 44.1 73.6 41.3 75.9 38.7 78.3 36.4 80.7 34.2 83.1 32.4 85.5 30.7 87.8 29.4 90.2 28.4 92.6 27.6 95.0 27.2 97.4 27 99.7 27.2 102.1 27.6 104.5 28.4 106.9 29.4 109.2 30.7 111.6 32.4 114.0 34.2 116.4 36.4 118.8 38.7 121.1 41.3 123.5 44.1 125.9 47 128.3 50.1 130.6 53.3 133.0 56.6 135.4 60.1 137.8 63.5 140.2 67 142.5 70.5 144.9 73.9 147.3 77.4 149.7 80.7 152.1 83.9 154.4 87 156.8 89.9 159.2 92.7 161.6 95.3 163.9 97.6 166.3 99.8 168.7 101.6 171.1 103.3 173.5 104.6 175.8 105.6 178.2 106.4 180.6 106.8 183.0 107 185.4 106.8 187.7 106.4 190.1 105.6 192.5 104.6 194.9 103.3 197.2 101.6 blue
pline 54.5 27 54.5 107 cons
pline 83.1 27 83.1 107 cons
pline 111.6 27 111.6 107 cons
text 68.8 111.4 "R" center size=7
text 125.9 111.4 "Y" center size=7
text 183 111.4 "B" center size=7
text 26 16.4 "0°" center size=7
text 54.5 16.4 "60°" center size=7
text 83.1 16.4 "120°" center size=7
text 111.6 16.4 "180°" center size=7
line 26 67 206 67 thin
circle 236 69 25 thin fill=blue
line 236 69 242.5 80.2 thin
line 236 69 229.5 80.2 thin
arrow 236 69 236 91.5 red
text 236 27 "0°" center bold size=7.4
circle 298 69 25 thin fill=blue
line 298 69 311 69 thin
line 298 69 304.5 80.2 thin
arrow 298 69 317.5 80.2 red
text 298 27 "60°" center bold size=7.4
circle 360 69 25 thin fill=blue
line 360 69 373 69 thin
line 360 69 366.5 57.8 thin
arrow 360 69 379.5 57.8 red
text 360 27 "120°" center bold size=7.4
circle 422 69 25 thin fill=blue
line 422 69 415.5 57.8 thin
line 422 69 428.5 57.8 thin
arrow 422 69 422 46.5 red
text 422 27 "180°" center bold size=7.4
text 330 7 "red arrow: resultant flux = 1.5 times the maximum flux of one phase" center size=7
:::

**(i) ωt = 0°**

φ_{R} = 0, φ_{Y} = −(√3/2)φ_{m}, φ_{B} = +(√3/2)φ_{m}

φ_{Y} is negative, so it is drawn opposite to its axis. The angle between the two is 60°.

φ_{T} = 2 × (√3/2)φ_{m} × cos 30° = 2 × (√3/2) × (√3/2)φ_{m} = **1.5 φ_{m}**

**(ii) ωt = 60°**

φ_{R} = +(√3/2)φ_{m}, φ_{Y} = −(√3/2)φ_{m}, φ_{B} = 0

φ_{T} = 2 × (√3/2)φ_{m} × cos 30° = **1.5 φ_{m}**. It has turned through **60°** clockwise from position (i).

**(iii) ωt = 120°**

φ_{R} = +(√3/2)φ_{m}, φ_{Y} = 0, φ_{B} = −(√3/2)φ_{m}

φ_{T} = **1.5 φ_{m}**, turned through 120°.

**(iv) ωt = 180°**

φ_{R} = 0, φ_{Y} = +(√3/2)φ_{m}, φ_{B} = −(√3/2)φ_{m}

φ_{T} = **1.5 φ_{m}**, turned through 180°.

**Conclusions**

1. The resultant flux has a **constant value** of 1.5 times the maximum flux of one phase.
2. It **rotates** in space. For a 2-pole winding it makes one revolution in one cycle.
3. Its speed is the synchronous speed **N_{s} = 120f/P** rpm. For 50 Hz: 3000 rpm for 2 poles, 1500 for 4 and 1000 for 6.
4. The direction depends on the phase sequence. If **any two supply leads are interchanged**, the field rotates in the opposite direction, and so does the motor.

**Synchronous speed.** In one cycle of the supply the field of a 2-pole winding turns once. With P poles it turns 2/P of a revolution in one cycle. So

**N_{s} = 120f/P** rpm

| Poles | 2 | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|
| N_{s} at 50 Hz (rpm) | 3000 | 1500 | 1000 | 750 | 600 | 500 |

**To reverse the direction** of the field, and so of the motor, interchange any two of the three supply lines.

:::note Example 1 (Synchronous speed and poles)
**Question.** A three-phase motor runs at 1440 rpm on a 50 Hz supply. Find the number of poles, the slip and the speed of the field relative to the rotor.

**Solution.** The speed is a little below the synchronous speed. The nearest one is 1500 rpm, so P = 120 × 50/1500 = **4 poles**.

s = (1500 − 1440)/1500 = 0.04 = **4%**. The field moves past the rotor at 1500 − 1440 = **60 rpm**.
:::

# 2.2 Construction

**Stator**

- **Frame:** cast iron or fabricated steel. It supports the core and has fins for cooling.
- **Core:** a hollow cylinder of thin silicon steel laminations (about 0.5 mm) insulated from each other, with slots on the inner side.
- **Winding:** a three-phase distributed winding in the slots, connected in star or delta. When it is supplied it produces the rotating field. The number of poles fixes the speed.

**Rotor**

It is a slotted, laminated cylinder on the shaft. The air gap is kept very small (0.3 to 1 mm) to reduce the magnetising current.

:::fig The two types of induction motor rotor
type: draw
size: 460 132
ellipse 60 75 10 30 thin fill=cream
ellipse 176 75 10 30 thin fill=cream
line 60 102 176 101.6 navy
line 63.4 99.9 179.4 97.7 navy
line 66.4 94.1 182.4 90.4 navy
line 68.3 85.3 184.3 80.8 navy
line 69 75 185 70.3 navy
line 68.3 64.7 184.3 60.4 navy
line 66.4 55.9 182.4 52.8 navy
line 63.4 50.1 179.4 48.6 navy
line 60 48 176 48 navy
line 20 75 50 75 thick
line 186 75 212 75 thick
line 64 105 84 121 thin
text 87 118.4 "end ring" left size=7.2
line 120 49 120 33 thin
text 123 30.4 "" left size=7.2
text 120 23 "copper or aluminium bars" center size=7.2
text 196 81 "shaft" left size=6.8
text 120 7 "(a) Squirrel-cage rotor" center bold size=7.6
poly 260 47 324 47 324 103 260 103 thin fill=blue
text 292 81.2 "three-phase" center size=6.8
text 292 72.6 "rotor winding" center size=6.8
text 292 64 "(star)" center size=6.8
line 324 75 388 75 thick
line 244 75 260 75 thick
ellipse 340 75 3.4 13 thin fill=cream
poly 336.5 88.5 343.5 88.5 343.5 94.5 336.5 94.5 thin fill=grey
pline 340 94.5 340 123 398 123
pline 398 123 406 123
pline 422 123 430 123
poly 406 120 422 120 422 126 406 126 thin fill=cream
ellipse 356 75 3.4 13 thin fill=cream
poly 352.5 88.5 359.5 88.5 359.5 94.5 352.5 94.5 thin fill=grey
pline 356 94.5 356 115 398 115
pline 398 115 406 115
pline 422 115 430 115
poly 406 112 422 112 422 118 406 118 thin fill=cream
ellipse 372 75 3.4 13 thin fill=cream
poly 368.5 88.5 375.5 88.5 375.5 94.5 368.5 94.5 thin fill=grey
pline 372 94.5 372 107 398 107
pline 398 107 406 107
pline 422 107 430 107
poly 406 104 422 104 422 110 406 110 thin fill=cream
pline 430 123 430 107
text 414 93 "external" center size=7
text 414 84 "resistance" center size=7
text 356 51 "slip rings" center size=7.2
text 350 7 "(b) Slip-ring rotor" center bold size=7.6
:::

**1. Squirrel-cage rotor:** copper or aluminium bars are placed in the slots and short-circuited at both ends by **end rings**. No external connection is possible. The slots are **skewed** (not parallel to the shaft) to reduce the magnetic noise and the locking of teeth.

**2. Slip-ring (wound) rotor:** a three-phase star-connected winding is placed in the slots, with the same number of poles as the stator. Its ends are taken to three **slip rings** on the shaft. Carbon brushes on the rings connect an external resistance.

| Squirrel-cage motor | Slip-ring motor |
|---|---|
| Rotor of bars and end rings | Rotor with a three-phase winding |
| No slip rings and brushes | Slip rings and brushes are needed |
| Resistance cannot be added | External resistance can be added |
| Low starting torque, high starting current | High starting torque, low starting current |
| Simple, strong, cheap, little maintenance | Costly, needs more maintenance |
| Lathes, fans, pumps, blowers | Cranes, hoists, lifts, compressors |

**Other parts:** the frame of cast iron or steel with cooling fins, the end shields with the bearings, the shaft, the fan and the terminal box. The **air gap** is kept as small as possible (about 0.3 to 1.5 mm), because a large gap needs a large magnetising current and gives a low power factor.

**Why the rotor bars are skewed:** the bars are not kept parallel to the shaft. This gives a more even torque, less noise and a smaller chance of magnetic locking (cogging).

# 2.3 Principle of Operation

**Principle**

1. When the stator is connected to a three-phase supply, a magnetic field of constant value is produced. It rotates at the synchronous speed N_{s} = 120f/P.
2. At starting the rotor is at rest. The rotating flux cuts the rotor conductors, so by **Faraday's law** an EMF is induced in them.
3. The rotor circuit is closed by the end rings (or by the external resistance), so current flows in the conductors.
4. A conductor that carries current in a magnetic field experiences a force. The forces on all the conductors add up to a **torque**.
5. By **Lenz's law** the rotor current opposes its cause. The cause is the relative speed between the field and the rotor. To reduce it, the rotor turns in the **same direction** as the field and tries to catch it.

**Why it cannot run at synchronous speed**

If the rotor reached the speed N_{s}, there would be no relative motion between it and the field. Then no EMF is induced, there is no rotor current and no torque. The rotor would slow down because of friction. As soon as it slows, EMF and torque appear again. So the rotor always runs a little **below** N_{s}. This difference is the slip. That is why it is also called an **asynchronous motor**.

**Why it is a rotating transformer**

| Transformer | Induction motor |
|---|---|
| Primary winding | Stator winding |
| Secondary winding | Rotor winding, short-circuited |
| Energy passes by induction through the core | Energy passes by induction through the air gap |
| Secondary at rest, same frequency | Rotor turns, its frequency is sf |
| Output is electrical | Output is mechanical |

At standstill the motor behaves exactly like a transformer with a short-circuited secondary. The rotor gets its power by induction and not by conduction, which gives the machine its name.

# 2.4 Slip and Rotor Quantities

:::fig Speeds in an induction motor
type: draw
size: 460 63
arrow 60 25.6 410 25.6 thin
text 416 23 "speed" left size=7.2
line 70 19.6 70 31.6 navy
line 344 19.6 344 31.6 navy
line 370 19.6 370 31.6 navy
text 70 7 "0 (s = 1)" center size=7
text 340 7 "N" center bold size=7.6
text 388 7 "N_{s} (s = 0)" center size=7
dim 70 43.6 344 43.6 "rotor speed N"
dim 344 43.6 370 43.6 ""
text 357 51 "sN_{s}" center bold size=7.4
:::

**Slip** is the difference between the synchronous speed and the rotor speed, as a fraction of the synchronous speed.

**s = (N_{s} − N)/N_{s}** and **N = N_{s}(1 − s)**

**Significance**

- s = 1 at standstill; s = 0 at synchronous speed (not possible as a motor); s = 0.02 to 0.05 at full load.
- The slip decides the rotor EMF, frequency and current, and so the torque. When the load rises, the slip rises and more torque is developed.
- s < 0 means generating action; s > 1 means braking.

**Rotor quantities**

The rotor conductors are cut by the field at the speed N_{s} − N, so **f_{r} = (N_{s} − N)P/120 = sf**.

| Quantity per phase | At standstill | Running at slip s |
|---|---|---|
| Frequency | f | sf |
| EMF | E_{2} | sE_{2} |
| Resistance | R_{2} | R_{2} |
| Reactance | X_{2} | sX_{2} |
| Current | E_{2}/√(R_{2}² + X_{2}²) | sE_{2}/√(R_{2}² + s²X_{2}²) |
| Power factor | R_{2}/√(R_{2}² + X_{2}²) | R_{2}/√(R_{2}² + s²X_{2}²) |

### Example 2: Rotor current and power factor

**Question.** A 6-pole, 50 Hz motor has a star-connected rotor with 100 V between slip rings at standstill, R_{2} = 0.08 Ω and X_{2} = 0.5 Ω per phase. Find the rotor current and power factor at standstill and at 960 rpm.

**Solution.**

N_{s} = 120 × 50/6 = 1000 rpm, s = (1000 − 960)/1000 = 0.04

E_{2} = 100/√3 = 57.7 V per phase

**At standstill:** Z_{2} = √(0.08² + 0.5²) = 0.506 Ω

I_{2} = 57.7/0.506 = **114 A**, cos φ_{2} = 0.08/0.506 = **0.158 lagging**

**At 960 rpm:** f_{r} = 0.04 × 50 = 2 Hz, sE_{2} = 2.31 V, sX_{2} = 0.02 Ω

Z_{2} = √(0.08² + 0.02²) = 0.0825 Ω

I_{2} = 2.31/0.0825 = **28.0 A**, cos φ_{2} = 0.08/0.0825 = **0.970 lagging**

At starting the current is large but the power factor is very poor, so the starting torque is low.

:::note Example 3 (Speeds of the fields)
**Question.** An 8-pole, 50 Hz motor runs at a slip of 3%. Find the rotor speed, the rotor frequency, and the speed of the rotor field with respect to the rotor and to the stator.

**Solution.** N_{s} = 120 × 50/8 = 750 rpm and N = 750 × 0.97 = **727.5 rpm**

f_{r} = sf = 0.03 × 50 = **1.5 Hz**

The rotor currents make a field that turns at 120f_{r}/P = 120 × 1.5/8 = **22.5 rpm** with respect to the rotor.

With respect to the stator it turns at 727.5 + 22.5 = **750 rpm**. So the stator field and the rotor field always turn together at the synchronous speed, and the torque is steady.
:::

# 2.5 Torque of an Induction Motor

**Torque equation**

The torque depends on the flux per pole φ, the rotor current I_{2r} and the rotor power factor cos φ_{2r}:

T ∝ φI_{2r} cos φ_{2r}

Since E_{2} ∝ φ, T ∝ E_{2}I_{2r} cos φ_{2r}. At slip s

I_{2r} = sE_{2}/√(R_{2}² + s²X_{2}²) and cos φ_{2r} = R_{2}/√(R_{2}² + s²X_{2}²)

T ∝ E_{2} × sE_{2}/√(R_{2}² + s²X_{2}²) × R_{2}/√(R_{2}² + s²X_{2}²)

**T = k sE_{2}²R_{2}/(R_{2}² + s²X_{2}²)**, where k = 3/(2πn_{s}) and n_{s} is the synchronous speed in rev/s

**Starting torque** (s = 1): T_{st} = kE_{2}²R_{2}/(R_{2}² + X_{2}²)

The supply voltage V ∝ E_{2}, so **T ∝ V²**. If the voltage falls by 10%, the torque falls by 19%.

**Condition for maximum torque**

Only s changes when the load changes. Divide by s:

T = kE_{2}²R_{2}/(R_{2}²/s + sX_{2}²)

T is maximum when the denominator is minimum:

d/ds(R_{2}²/s + sX_{2}²) = −R_{2}²/s² + X_{2}² = 0

R_{2} = sX_{2}, so **s_{m} = R_{2}/X_{2}**

The torque is maximum at the slip for which the rotor reactance per phase is equal to the rotor resistance per phase. Then the rotor power factor is 0.707.

**Value of the maximum torque**

Put R_{2} = s_{m}X_{2} in the torque equation:

T_{m} = k s_{m}E_{2}² × s_{m}X_{2}/(2s_{m}²X_{2}²)

**T_{m} = kE_{2}²/(2X_{2})**

**Conclusions**

1. T_{m} does **not depend on R_{2}**. But the slip at which it occurs, s_{m} = R_{2}/X_{2}, is proportional to R_{2}. So with a higher rotor resistance the maximum torque comes at a lower speed.
2. T_{m} ∝ E_{2}², so it is proportional to the square of the voltage.
3. T_{m} ∝ 1/X_{2}, so the rotor reactance should be small.
4. If R_{2} = X_{2}, then s_{m} = 1 and the **maximum torque is obtained at starting**.

**Ratios:** T/T_{m} = 2s s_{m}/(s_{m}² + s²) and T_{st}/T_{m} = 2s_{m}/(1 + s_{m}²)

## 2.5.1 Proof of the torque ratios

Write the slip at maximum torque as s_{m} = R_{2}/X_{2}, so R_{2} = s_{m}X_{2}. Put this in the torque equation:

T = k s E_{2}² s_{m}X_{2}/(s_{m}²X_{2}² + s²X_{2}²) = (kE_{2}²/X_{2}) × s s_{m}/(s_{m}² + s²)

Divide by T_{m} = kE_{2}²/(2X_{2}):

**T/T_{m} = 2s s_{m}/(s_{m}² + s²)**

At starting s = 1, so **T_{st}/T_{m} = 2s_{m}/(1 + s_{m}²)**.

:::note Example 4 (Torque ratios)
**Question.** The rotor of an induction motor has R_{2} = 0.02 Ω and X_{2} = 0.1 Ω per phase. The full-load slip is 4%. Compare the full-load, starting and maximum torques.

**Solution.** s_{m} = 0.02/0.1 = 0.2

T_{fl}/T_{m} = 2 × 0.04 × 0.2/(0.2² + 0.04²) = 0.016/0.0416 = **0.385**, so T_{m} = 2.6T_{fl}

T_{st}/T_{m} = 2 × 0.2/(1 + 0.2²) = **0.385**, so here the starting torque is equal to the full-load torque.
:::

:::note Example 5 (Slip at maximum torque)
**Question.** The maximum torque of a motor is 2.5 times the full-load torque, and the full-load slip is 3%. Find the slip at maximum torque and the starting torque.

**Solution.** T_{fl}/T_{m} = 1/2.5 = 2 × 0.03s_{m}/(s_{m}² + 0.0009)

s_{m}² − 0.15s_{m} + 0.0009 = 0, so s_{m} = [0.15 + √(0.0225 − 0.0036)]/2 = **0.144**

T_{st}/T_{m} = 2 × 0.1437/(1 + 0.0207) = 0.282, so T_{st} = 0.282 × 2.5 = **0.70 of the full-load torque**
:::

### Example 6: Problem on Torque

**Question.** For a 6-pole, 50 Hz induction motor with E_{2} = 57.7 V, R_{2} = 0.08 Ω and X_{2} = 0.5 Ω per phase, find (a) the torque at 960 rpm, (b) the starting torque, (c) the maximum torque and its speed, (d) the external resistance per phase for maximum torque at starting.

**Solution.**

N_{s} = 120f/P = 1000 rpm, n_{s} = 1000/60 = 16.67 rev/s, k = 3/(2πn_{s}) = 0.02865, E_{2}² = 3333.3

**(a) Torque at 960 rpm**

s = (1000 − 960)/1000 = 0.04

T = k sE_{2}²R_{2}/(R_{2}² + s²X_{2}²)

= 0.02865 × 0.04 × 3333.3 × 0.08/(0.08² + 0.02²) = 0.3056/0.0068

**T = 44.9 N·m**

**(b) Starting torque (s = 1)**

T_{st} = 0.02865 × 3333.3 × 0.08/(0.08² + 0.5²) = 7.639/0.2564

**T_{st} = 29.8 N·m**, only 66% of the torque at 960 rpm

**(c) Maximum torque**

s_{m} = R_{2}/X_{2} = 0.08/0.5 = 0.16, so the speed is N = 1000(1 − 0.16) = **840 rpm**

T_{m} = kE_{2}²/(2X_{2}) = 0.02865 × 3333.3/(2 × 0.5)

**T_{m} = 95.5 N·m**

Check with the ratio: T/T_{m} = 2 × 0.04 × 0.16/(0.16² + 0.04²) = 0.4706, and 0.4706 × 95.5 = 44.9 N·m.

**(d) Maximum torque at starting**

For s_{m} = 1, R_{2} + R = X_{2} = 0.5 Ω, so **R = 0.42 Ω per phase**. The rotor current falls from 114 A to 81.6 A.

# 2.6 Torque–Slip Characteristic

The curve is drawn from T = k sE_{2}²R_{2}/(R_{2}² + s²X_{2}²).

:::fig Torque-slip characteristic of an induction machine
type: draw
size: 460 142
pline 50.0 84.6 53.0 84.7 55.9 84.8 58.9 84.9 61.8 85.1 64.8 85.2 67.7 85.3 70.7 85.4 73.6 85.5 76.6 85.7 79.5 85.8 82.5 85.9 85.4 86.1 88.4 86.2 91.3 86.4 94.3 86.5 97.2 86.7 100.2 86.9 103.1 87 106.1 87.2 109.0 87.4 112.0 87.6 114.9 87.8 117.9 88 120.8 88.2 123.8 88.4 126.7 88.6 129.7 88.8 132.6 89.1 135.6 89.3 138.5 89.6 141.5 89.8 144.4 90.1 147.4 90.4 150.3 90.7 153.3 91 156.2 91.3 159.2 91.6 162.1 92 165.1 92.3 168.0 92.7 171.0 93.1 173.9 93.5 176.9 94 179.8 94.4 182.8 94.9 185.7 95.4 188.7 95.9 191.6 96.5 194.6 97 197.5 97.6 200.5 98.3 203.4 99 206.4 99.7 209.3 100.4 212.3 101.2 215.2 102.1 218.2 103 221.1 103.9 224.1 104.9 227.0 106 230.0 107.1 233.0 108.3 235.9 109.5 238.9 110.8 241.8 112.1 244.8 113.5 247.7 114.8 250.7 116.1 253.6 117.4 256.6 118.4 259.5 119.2 262.5 119.5 265.4 119.1 268.4 117.7 271.3 115.1 274.3 110.8 277.2 104.6 280.2 96.5 283.1 86.7 286.1 76 289.0 65.3 292.0 55.5 294.9 47.4 297.9 41.2 300.8 36.9 303.8 34.3 306.7 32.9 309.7 32.5 312.6 32.8 315.6 33.6 318.5 34.6 321.5 35.9 324.4 37.2 327.4 38.5 330.3 39.9 333.3 41.2 336.2 42.5 339.2 43.7 342.1 44.9 345.1 46 348.0 47.1 351.0 48.1 353.9 49 356.9 49.9 359.8 50.8 362.8 51.6 365.7 52.3 368.7 53 371.6 53.7 374.6 54.4 377.5 55 380.5 55.5 383.4 56.1 386.4 56.6 389.3 57.1 392.3 57.6 395.2 58 398.2 58.5 401.1 58.9 404.1 59.3 red thick
pline 168.0 28.2 168.0 123.8 cons
pline 286.1 28.2 286.1 123.8 cons
pline 262.5 76 262.5 119.5 hidden
pline 309.7 76 309.7 32.5 hidden
dot 168.0 92.7
text 163 97.1 "starting torque" right bold size=7.5
dot 262.5 119.5
text 256.5 121.9 "maximum torque" right bold size=7.5
arrow 50 76 424 76 navy
arrow 50 26 50 134 navy
text 46 130 "Torque" right size=7.2
text 50 66 "s = 2" center size=7
text 165 66 "s = 1" right size=7
text 283.1 66 "s = 0" right size=7
text 401.1 66 "s = −1" right size=7
text 109 16 "Braking" center bold size=7.6
text 109 7 "field and rotor opposite" center size=6.8
text 227 16 "Motoring" center bold size=7.6
text 227 7 "0 < s < 1" center size=6.8
text 345 16 "Generating" center bold size=7.6
text 345 7 "rotor above synchronous speed" center size=6.8
:::

**1. Motoring region (0 < s < 1)**

The rotor turns in the direction of the field, below the synchronous speed.

- **Low slip (stable region):** s is very small, so s²X_{2}² can be neglected beside R_{2}². Then **T ∝ s**, a straight line. The motor normally works here. If the load rises, the speed falls, the slip and the torque rise and a new balance is found.
- **Maximum torque** is reached at s_{m} = R_{2}/X_{2}. It is also called pull-out or breakdown torque, and is 2 to 3 times the full-load torque.
- **High slip (unstable region):** now R_{2}² can be neglected beside s²X_{2}², so **T ∝ 1/s**, a rectangular hyperbola. If the load is more than T_{m}, the speed falls, the torque also falls and the motor stops.
- At s = 1 the torque is the starting torque.

**2. Generating region (s < 0)**

If a prime mover drives the rotor **above** the synchronous speed, the slip is negative. The direction of the rotor EMF, current and torque is reversed. The torque opposes the prime mover, and the machine gives electrical power to the supply. It still takes reactive power from the supply for its magnetic field. Windmills and trains going downhill use this.

**3. Braking region (s > 1)**

If two supply leads are interchanged while the motor is running, the field turns opposite to the rotor. The slip becomes 1 + N/N_{s}, near 2. The torque acts against the motion and stops the motor quickly. This is **plugging**. The supply must be cut off at zero speed, or the motor will start in the other direction. The kinetic energy and the power taken from the supply are lost as heat in the rotor.

**Effect of rotor resistance**

:::fig Torque-slip curves for increasing rotor resistance
type: draw
size: 460 118
arrow 120 19 358 19 navy
arrow 120 19 120 111 navy
pline 120.0 36.7 123.8 37 127.5 37.3 131.3 37.6 135.0 38 138.8 38.3 142.5 38.7 146.3 39 150.1 39.4 153.8 39.8 157.6 40.2 161.3 40.6 165.1 41 168.9 41.5 172.6 41.9 176.4 42.4 180.1 42.9 183.9 43.4 187.6 44 191.4 44.6 195.2 45.2 198.9 45.8 202.7 46.4 206.4 47.1 210.2 47.8 214.0 48.6 217.7 49.4 221.5 50.2 225.2 51.1 229.0 52.1 232.7 53 236.5 54.1 240.3 55.2 244.0 56.3 247.8 57.6 251.5 58.9 255.3 60.3 259.1 61.8 262.8 63.3 266.6 65 270.3 66.8 274.1 68.7 277.8 70.7 281.6 72.9 285.4 75.1 289.1 77.5 292.9 80 296.6 82.6 300.4 85.2 304.2 87.7 307.9 90.1 311.7 92.2 315.4 93.6 319.2 94 322.9 92.8 326.7 89.3 330.5 82.7 334.2 72.3 338.0 57.7 341.7 39.4 345.5 19 blue thick
pline 120.0 60.3 123.8 60.9 127.5 61.5 131.3 62.1 135.0 62.7 138.8 63.3 142.5 64 146.3 64.7 150.1 65.4 153.8 66.1 157.6 66.8 161.3 67.6 165.1 68.3 168.9 69.1 172.6 69.9 176.4 70.7 180.1 71.6 183.9 72.4 187.6 73.3 191.4 74.2 195.2 75.1 198.9 76.1 202.7 77 206.4 78 210.2 79 214.0 80 217.7 81 221.5 82.1 225.2 83.1 229.0 84.1 232.7 85.2 236.5 86.2 240.3 87.2 244.0 88.2 247.8 89.2 251.5 90.1 255.3 91 259.1 91.8 262.8 92.5 266.6 93.1 270.3 93.6 274.1 93.9 277.8 94 281.6 93.9 285.4 93.5 289.1 92.8 292.9 91.7 296.6 90.2 300.4 88.2 304.2 85.7 307.9 82.7 311.7 79 315.4 74.7 319.2 69.7 322.9 64 326.7 57.7 330.5 50.8 334.2 43.3 338.0 35.5 341.7 27.3 345.5 19 red thick
pline 120.0 94 123.8 94 127.5 94 131.3 93.9 135.0 93.8 138.8 93.7 142.5 93.6 146.3 93.4 150.1 93.2 153.8 93 157.6 92.8 161.3 92.5 165.1 92.2 168.9 91.8 172.6 91.4 176.4 91 180.1 90.5 183.9 90 187.6 89.5 191.4 88.9 195.2 88.2 198.9 87.5 202.7 86.8 206.4 86 210.2 85.2 214.0 84.3 217.7 83.3 221.5 82.3 225.2 81.3 229.0 80.2 232.7 79 236.5 77.8 240.3 76.5 244.0 75.1 247.8 73.7 251.5 72.3 255.3 70.7 259.1 69.1 262.8 67.5 266.6 65.8 270.3 64 274.1 62.2 277.8 60.3 281.6 58.3 285.4 56.3 289.1 54.3 292.9 52.2 296.6 50 300.4 47.8 304.2 45.6 307.9 43.3 311.7 41 315.4 38.7 319.2 36.3 322.9 33.9 326.7 31.4 330.5 29 334.2 26.5 338.0 24 341.7 21.5 345.5 19 gold thick
pline 120.0 94 345.5 94 cons
text 120 9.4 "s = 1" center size=7
text 345.5 9.4 "s = 0" center size=7
text 328.4 97.4 "R2" left size=7
text 265.8 97.4 "larger R2" center size=7
text 169.6 97.2 "R2 = X2" left size=7
text 125 106 "Torque" left size=7.4
text 235 7 "slip decreases, speed rises" center size=7.2
:::

When R_{2} is increased, the maximum torque stays the same but moves towards s = 1. The **starting torque rises** and the starting current falls. But the full-load slip and the copper loss increase. So resistance is added to a slip-ring rotor only at starting.

## 2.6.1 Effect of the supply voltage and frequency

:::fig Effect of the supply voltage on the torque curve
type: draw
size: 460 120
arrow 130 17 348 17 navy
arrow 130 17 130 113 navy
pline 130.0 47.2 133.1 47.7 136.1 48.2 139.2 48.7 142.3 49.2 145.4 49.7 148.4 50.3 151.5 50.8 154.6 51.4 157.6 52 160.7 52.7 163.8 53.3 166.8 54 169.9 54.7 173.0 55.4 176.1 56.1 179.1 56.9 182.2 57.7 185.3 58.5 188.3 59.4 191.4 60.3 194.5 61.2 197.5 62.1 200.6 63.1 203.7 64.1 206.8 65.2 209.8 66.3 212.9 67.5 216.0 68.7 219.0 69.9 222.1 71.2 225.2 72.5 228.2 73.9 231.3 75.3 234.4 76.8 237.5 78.3 240.5 79.9 243.6 81.4 246.7 83.1 249.7 84.7 252.8 86.3 255.9 87.9 258.9 89.5 262.0 91 265.1 92.4 268.2 93.7 271.2 94.6 274.3 95.3 277.4 95.6 280.4 95.3 283.5 94.3 286.6 92.4 289.6 89.5 292.7 85.4 295.8 79.9 298.9 72.8 301.9 64.1 305.0 54 308.1 42.5 311.1 30 314.2 17 navy thick
pline 130.0 41.5 133.1 41.9 136.1 42.3 139.2 42.7 142.3 43.1 145.4 43.5 148.4 44 151.5 44.4 154.6 44.9 157.6 45.4 160.7 45.9 163.8 46.4 166.8 46.9 169.9 47.5 173.0 48.1 176.1 48.7 179.1 49.3 182.2 50 185.3 50.6 188.3 51.3 191.4 52 194.5 52.8 197.5 53.6 200.6 54.4 203.7 55.2 206.8 56.1 209.8 56.9 212.9 57.9 216.0 58.8 219.0 59.9 222.1 60.9 225.2 62 228.2 63.1 231.3 64.2 234.4 65.4 237.5 66.7 240.5 67.9 243.6 69.2 246.7 70.5 249.7 71.8 252.8 73.2 255.9 74.5 258.9 75.7 262.0 77 265.1 78.1 268.2 79.1 271.2 79.9 274.3 80.4 277.4 80.6 280.4 80.4 283.5 79.6 286.6 78.1 289.6 75.7 292.7 72.4 295.8 67.9 298.9 62.2 301.9 55.2 305.0 46.9 308.1 37.6 311.1 27.5 314.2 17 red thick
pline 130.0 31.8 133.1 32 136.1 32.3 139.2 32.5 142.3 32.8 145.4 33 148.4 33.3 151.5 33.6 154.6 33.9 157.6 34.2 160.7 34.5 163.8 34.8 166.8 35.1 169.9 35.5 173.0 35.8 176.1 36.2 179.1 36.5 182.2 36.9 185.3 37.3 188.3 37.8 191.4 38.2 194.5 38.6 197.5 39.1 200.6 39.6 203.7 40.1 206.8 40.6 209.8 41.2 212.9 41.7 216.0 42.3 219.0 42.9 222.1 43.6 225.2 44.2 228.2 44.9 231.3 45.6 234.4 46.3 237.5 47 240.5 47.8 243.6 48.6 246.7 49.4 249.7 50.2 252.8 51 255.9 51.8 258.9 52.5 262.0 53.3 265.1 54 268.2 54.6 271.2 55 274.3 55.4 277.4 55.5 280.4 55.4 283.5 54.9 286.6 54 289.6 52.5 292.7 50.5 295.8 47.8 298.9 44.3 301.9 40.1 305.0 35.1 308.1 29.5 311.1 23.4 314.2 17 blue thick
pline 130.0 50 314.2 50 hidden
text 267.4 99 "100% voltage" right size=7
text 277.4 68 "90%" center size=7
text 277.4 42.9 "70%" center size=7
text 130 7.4 "0" center size=7
text 314.2 7.4 "N_{s}" center size=7
text 346 7 "speed" right size=7.4
text 135 108 "T" left size=7.4
text 356 47.4 "load torque" left size=7
:::

**Voltage.** E_{2} is proportional to the supply voltage, so at any slip **T ∝ V²**. If the voltage falls to 90%, the torque falls to 81%. The slip s_{m} does not change. The motor then runs at a larger slip to give the same torque, takes more current and becomes hot. This is why low voltage damages motors.

**Frequency.** The synchronous speed is proportional to the frequency. If V/f is kept constant, the flux and the maximum torque stay almost the same, and the whole curve moves to a new speed. This is used in speed control.

## 2.6.2 Plugging

If two supply lines are interchanged while the motor runs, the field turns in the opposite direction at once. The slip becomes (2 − s), nearly 2, and the motor is in the braking region. It stops very quickly. The supply must be cut off at zero speed, or the motor starts to run in reverse. This is called **plugging**. The current is large, so it is used only for quick stops, for example in cranes and machine tools.

# 2.7 Comparison and Applications

| Three-phase induction motor | DC motor |
|---|---|
| No commutator and no brushes (cage type) | Commutator and brushes need maintenance |
| Strong, cheap, works in dust and moisture | Costly, sparks at the brushes |
| Speed control needs an inverter | Speed control is simple |
| Lagging power factor | No power factor problem |
| Pumps, fans, compressors, lathes, conveyors | Traction, cranes, lifts, battery vehicles |

:::note Common mistakes in this module
- Using the rotor speed in place of the synchronous speed in s = (N_{s} − N)/N_{s}. The denominator is N_{s}.
- Taking R_{2} multiplied by s. Only the EMF, the frequency and the reactance change with slip.
- Using the slip ring voltage as the phase voltage. For a star rotor divide it by √3.
- Saying that more rotor resistance gives more maximum torque. It only moves the slip at which it occurs.
- Writing the slip in per cent in a formula. 4% must be written as 0.04.
:::

# 2.8 Practice (with answers)

:::panel
1. Find N_{s} for 6 poles at 60 Hz. **Answer:** 1200 rpm
2. A 4-pole, 50 Hz motor runs at 1455 rpm. Find the slip. **Answer:** 3%
3. The rotor EMF at standstill is 60 V per phase. Find it at a slip of 5%. **Answer:** 3 V
4. R_{2} = 0.05 Ω and X_{2} = 0.25 Ω. Find the slip and the speed at maximum torque for N_{s} = 1500 rpm. **Answer:** 0.2, 1200 rpm
5. The supply voltage falls to 80%. Find the new starting torque. **Answer:** 64% of the old value
6. Find the external rotor resistance for maximum torque at starting if R_{2} = 0.1 Ω and X_{2} = 0.6 Ω. **Answer:** 0.5 Ω
:::

# Quick Revision

:::panel
- Three-phase currents in a three-phase winding give a field of constant value 1.5φ_{m} that turns at N_{s} = 120f/P.
- Slip s = (N_{s} − N)/N_{s}; N = N_{s}(1 − s); f_{r} = sf.
- Rotor running values: sE_{2}, sX_{2}; R_{2} does not change.
- T ∝ sE_{2}²R_{2}/(R_{2}² + s²X_{2}²); maximum when s = R_{2}/X_{2}.
- T_{m} ∝ E_{2}²/(2X_{2}), not dependent on R_{2}.
- Regions: motoring 0 < s < 1, generating s < 0, braking s > 1.
- Squirrel cage: simple and cheap. Slip ring: high starting torque with external resistance.
:::

# 2.9 Important Exam Questions

:::panel
1. Show that a three-phase winding with three-phase currents produces a rotating magnetic field of constant value.
2. Explain the construction of squirrel-cage and slip-ring induction motors and compare them.
3. Explain the principle of operation of a three-phase induction motor. Why can it not run at synchronous speed?
4. Define slip. How do the rotor quantities change with slip?
5. Derive the torque equation and the condition for maximum torque.
6. Draw and explain the complete torque–slip characteristic with the motoring, generating and braking regions.
7. Solve problems on slip, rotor current, starting torque and maximum torque.
:::
