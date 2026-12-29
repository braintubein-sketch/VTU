---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 1
title: DC Motors
syllabus: DC motors: construction and working principle, back EMF and its significance, torque equation, classification, characteristics of shunt, series and compound motors, speed control of shunt motor, applications. Losses in DC motors, power flow diagram, efficiency, condition for maximum efficiency. Testing of DC motors: direct and indirect methods, Swinburne's test, Field's test, merits and demerits. (Texts: D. P. Kothari and I. J. Nagrath, Electric Machines; Ashfaq Husain, Electric Machines)
---

# 1.1 DC Motor

An electric motor changes electrical energy into mechanical energy. A DC motor and a DC generator have the same construction; only the direction of the energy is different. DC motors are used where a wide and smooth control of speed or a high starting torque is needed.

## 1.1.1 Construction and working principle

:::fig Parts of a two-pole DC motor
type: draw
size: 460 153
circle 120 77 70 thin fill=grey
circle 120 77 61 thin fill=white
poly 182 65 162 65 162 89 182 89 thin fill=cream
poly 146 56.7 149 61.3 151.2 66.3 152.5 71.6 153 77 152.5 82.4 151.2 87.7 149 92.7 146 97.3 153.1 102.9 156.9 97 159.7 90.7 161.4 83.9 162 77 161.4 70.1 159.7 63.3 156.9 57 153.1 51.1 thin fill=cream
poly 179 90 164 90 164 98 176 98 thin fill=pink
poly 179 64 164 64 164 56 176 56 thin fill=pink
text 171 74 "S" center bold size=8
poly 58 65 78 65 78 89 58 89 thin fill=cream
poly 94 97.3 91 92.7 88.8 87.7 87.5 82.4 87 77 87.5 71.6 88.8 66.3 91 61.3 94 56.7 86.9 51.1 83.1 57 80.3 63.3 78.6 70.1 78 77 78.6 83.9 80.3 90.7 83.1 97 86.9 102.9 thin fill=cream
poly 61 90 76 90 76 98 64 98 thin fill=pink
poly 61 64 76 64 76 56 64 56 thin fill=pink
text 69 74 "N" center bold size=8
circle 120 77 30 thin fill=blue
circle 145.1 83.7 2.6 thin fill=white
circle 138.4 95.4 2.6 thin fill=white
circle 126.7 102.1 2.6 thin fill=white
circle 113.3 102.1 2.6 thin fill=white
circle 101.6 95.4 2.6 thin fill=white
circle 94.9 83.7 2.6 thin fill=white
circle 94.9 70.3 2.6 thin fill=white
circle 101.6 58.6 2.6 thin fill=white
circle 113.3 51.9 2.6 thin fill=white
circle 126.7 51.9 2.6 thin fill=white
circle 138.4 58.6 2.6 thin fill=white
circle 145.1 70.3 2.6 thin fill=white
circle 120 77 12 thin fill=grey
circle 120 77 5 thin fill=white
poly 117 89 123 89 123 96 117 96 thin fill=white
poly 117 58 123 58 123 65 117 65 thin fill=white
line 166 125 214 135 thin
text 217 132.4 "yoke" left size=7.2
line 170 94 214 111 thin
text 217 108.4 "field winding" left size=7.2
line 154 81 214 89 thin
text 217 86.4 "pole and pole shoe" left size=7.2
line 142 64 214 63 thin
text 217 60.4 "armature with conductors in slots" left size=7.2
line 129 70 214 41 thin
text 217 38.4 "commutator" left size=7.2
line 122 60 214 21 thin
text 217 18.4 "brush" left size=7.2
:::

**Construction**

| Part | Material and work |
|---|---|
| Yoke | Cast steel. The outer frame; it carries the flux and protects the machine |
| Poles and pole shoes | Laminated steel. They hold the field winding; the shoe spreads the flux evenly |
| Field winding | Copper coils on the poles. They produce the main flux when they carry DC |
| Armature core | Slotted cylinder of thin silicon steel laminations, to reduce eddy current loss |
| Armature winding | Copper conductors in the slots (lap or wave). The torque is produced here |
| Commutator | Copper segments insulated by mica. It reverses the current in each coil as it passes from pole to pole |
| Brushes | Carbon. They carry the current from the supply to the turning commutator |

**Working principle**

When a conductor carrying current is placed in a magnetic field, it experiences a force F = BIL. The direction is given by Fleming's left-hand rule. The conductors under the N pole carry current in one direction and those under the S pole in the other, so all the forces turn the armature the same way. The commutator keeps this pattern as the armature turns, so the torque is always in one direction.

**Why the commutator is needed.** After half a turn a conductor moves from the N pole to the S pole. If its current stayed the same, the force on it would reverse and the armature would only swing. The commutator reverses the current in the conductor at that moment, so the force always turns the armature in the same direction.

## 1.1.2 Back EMF and its significance

**Back EMF**

When the armature turns, its conductors cut the flux of the poles. An EMF is induced in them, as in a generator. By Lenz's law it opposes the supply voltage, so it is called the back EMF.

**E_{b} = φZNP/(60A)** and **V = E_{b} + I_{a}R_{a}**

:::fig Circuit of a DC shunt motor
type: draw
size: 460 102.6
circle 170 79.6 2 fill=white
text 165 77 "+" right size=7.2
circle 170 9.6 2 fill=white
text 165 7 "−" right size=7.2
pline 172 79.6 260 79.6
pline 172 9.6 260 9.6
pline 215 79.6 215 58.6 215 58.6 217.2 58.1 218.8 56.8 219.4 55.1 218.8 53.4 217.2 52.1 215 51.6 215 51.6 217.2 51.1 218.8 49.8 219.4 48.1 218.8 46.4 217.2 45.1 215 44.6 215 44.6 217.2 44.1 218.8 42.8 219.4 41.1 218.8 39.4 217.2 38.1 215 37.6 215 37.6 217.2 37.1 218.8 35.8 219.4 34.1 218.8 32.4 217.2 31.1 215 30.6 215 9.6
text 206 42 "Rsh" right size=7.2
pline 260 79.6 260 73.6
pline 260 57.6 260 51.6
poly 256 73.6 256 57.6 264 57.6 264 73.6 thin fill=cream
text 270 63 "Ra" left size=7.2
pline 260 51.6 260 45.6
poly 257 42.1 263 42.1 263 48.1 257 48.1 thin fill=grey
poly 257 13.1 263 13.1 263 19.1 257 19.1 thin fill=grey
circle 260 30.6 13 fill=blue
text 260 27.9 "M" center bold size=7.6
pline 260 15.6 260 9.6
dot 215 79.6
dot 215 9.6
arrow 182 86.6 202 86.6 red
text 192 90.6 "IL" center size=7.2
arrow 222 86.6 242 86.6 red
text 232 90.6 "Ia" center size=7.2
arrow 204 73.6 204 59.6 red
text 200 63.6 "Ish" right size=7.2
text 158 41.6 "V" center bold size=8
text 278 27.6 "Eb = V − Ia Ra" left bold size=7.4
:::

**Significance**

1. The armature current is I_{a} = (V − E_{b})/R_{a}. The back EMF limits it, because R_{a} is very small.
2. It makes the motor **self-regulating**. When the load rises, the speed falls a little, E_{b} falls, I_{a} rises and the torque rises to meet the load. When the load falls, the opposite happens.
3. The power E_{b}I_{a} is the electrical power that is changed into mechanical power. Without back EMF there is no energy conversion.
4. At starting N = 0, so E_{b} = 0 and the current is V/R_{a}. For 220 V and 0.4 Ω this is 550 A. So a **starter** is needed.

**Proof of the EMF equation.** In one revolution a conductor cuts the flux of all the P poles, φP weber. One revolution takes 60/N seconds. So the average EMF in one conductor is φPN/60 volt. Z/A conductors are in series in each parallel path, so E_{b} = φZNP/(60A). For a lap winding A = P and for a wave winding A = 2.

**Mechanical power developed:** multiply V = E_{b} + I_{a}R_{a} by I_{a}:

VI_{a} = E_{b}I_{a} + I_{a}²R_{a}

The armature input VI_{a} is equal to the mechanical power E_{b}I_{a} plus the copper loss. The power developed is greatest when E_{b} = V/2, but then the efficiency is below 50% and the current is far too large, so a motor is never worked at this point.

:::note Example 1 (Back EMF and speed)
**Question.** A 6-pole, 250 V DC motor has a lap winding of 600 conductors, a flux of 25 mWb per pole and R_{a} = 0.2 Ω. The armature current is 60 A. Find the back EMF, the speed and the armature torque.

**Solution.** E_{b} = V − I_{a}R_{a} = 250 − 60 × 0.2 = **238 V**

N = 60E_{b}A/(φZP) = 60 × 238 × 6/(0.025 × 600 × 6) = **952 rpm**

T_{a} = 0.159φZI_{a}(P/A) = 0.159 × 0.025 × 600 × 60 × 1 = **143 N·m**

Check: T_{a} = E_{b}I_{a}/ω = 238 × 60/(2π × 952/60) = 143 N·m.
:::

## 1.1.3 Torque equation

**Derivation**

Let T_{a} be the torque of the armature in N·m and N its speed in rpm.

Work done in one revolution = 2πT_{a}

Mechanical power developed = 2πNT_{a}/60 watt

The electrical power changed into mechanical power is E_{b}I_{a}. The two are equal:

2πNT_{a}/60 = E_{b}I_{a}

But E_{b} = φZNP/(60A), so

2πNT_{a}/60 = [φZNP/(60A)] I_{a}

N/60 cancels:

**T_{a} = (1/2π) φZI_{a}(P/A) = 0.159 φZI_{a}(P/A)** N·m

For a given machine Z, P and A are fixed, so **T_{a} ∝ φI_{a}**.

- **Shunt motor:** φ is constant, so T_{a} ∝ I_{a}.
- **Series motor:** φ ∝ I_{a} before saturation, so T_{a} ∝ I_{a}².

**Shaft torque T_{sh}:** the torque that is available at the shaft. It is less than T_{a} by the torque lost in iron and friction losses.

T_{sh} = Output power/(2πN/60) = 9.55 × P_{out}/N

### Example 2: Speed and torque of a DC motor

**Question.** A 4-pole, 220 V motor with a wave winding has 540 conductors, a flux of 10 mWb per pole and R_{a} = 0.4 Ω. Find the speed, the armature torque and the shaft torque when it takes an armature current of 40 A. The rotational losses are 600 W.

**Solution.**

For a wave winding A = 2.

E_{b} = V − I_{a}R_{a} = 220 − 40 × 0.4 = 204 V

N = E_{b} × 60A/(φZP) = 204 × 60 × 2/(0.01 × 540 × 4) = **1133 rpm**

T_{a} = 0.159 × 0.01 × 540 × 40 × (4/2) = **68.7 N·m**

Power developed = E_{b}I_{a} = 204 × 40 = 8160 W

Output = 8160 − 600 = 7560 W

T_{sh} = 9.55 × 7560/1133 = **63.7 N·m**

# 1.2 Classification of DC Motors

:::fig Shunt, series and long-shunt compound DC motors
type: draw
size: 460 125
text 84 7 "Shunt motor" center bold size=7.6
circle 50 105.6 2 fill=white
text 45 103 "+" right size=7.2
circle 50 29.6 2 fill=white
text 45 27 "−" right size=7.2
pline 50.0 105.6 116.0 105.6 116.0 81.6
pline 116.0 53.6 116.0 29.6 50.0 29.6
circle 116 67.6 14 fill=blue
text 116 64.9 "M" center bold size=7.6
pline 78.0 105.6 78.0 85.6
pline 78 85.6 78 81.6 78 81.6 80.2 81.1 81.8 79.8 82.4 78.1 81.8 76.4 80.2 75.1 78 74.6 78 74.6 80.2 74.1 81.8 72.8 82.4 71.1 81.8 69.4 80.2 68.1 78 67.6 78 67.6 80.2 67.1 81.8 65.8 82.4 64.1 81.8 62.4 80.2 61.1 78 60.6 78 60.6 80.2 60.1 81.8 58.8 82.4 57.1 81.8 55.4 80.2 54.1 78 53.6 78 49.6
pline 78.0 49.6 78.0 29.6
text 70 65 "R_{sh}" right size=7.2
text 224 7 "Series motor" center bold size=7.6
circle 190 105.6 2 fill=white
text 185 103 "+" right size=7.2
circle 190 29.6 2 fill=white
text 185 27 "−" right size=7.2
pline 190.0 105.6 204.0 105.6
pline 204 105.6 208 105.6 208 105.6 208.5 107.8 209.8 109.4 211.5 110 213.2 109.4 214.5 107.8 215 105.6 215 105.6 215.5 107.8 216.8 109.4 218.5 110 220.2 109.4 221.5 107.8 222 105.6 222 105.6 222.5 107.8 223.8 109.4 225.5 110 227.2 109.4 228.5 107.8 229 105.6 229 105.6 229.5 107.8 230.8 109.4 232.5 110 234.2 109.4 235.5 107.8 236 105.6 240 105.6
pline 240.0 105.6 256.0 105.6 256.0 81.6
pline 256.0 53.6 256.0 29.6 190.0 29.6
circle 256 67.6 14 fill=blue
text 256 64.9 "M" center bold size=7.6
text 222 113 "R_{se}" center size=7.2
text 354 7 "Compound motor" center bold size=7.6
circle 320 105.6 2 fill=white
text 315 103 "+" right size=7.2
circle 320 29.6 2 fill=white
text 315 27 "−" right size=7.2
pline 320.0 105.6 350.0 105.6
pline 350 105.6 351 105.6 351 105.6 351.5 107.8 352.8 109.4 354.5 110 356.2 109.4 357.5 107.8 358 105.6 358 105.6 358.5 107.8 359.8 109.4 361.5 110 363.2 109.4 364.5 107.8 365 105.6 365 105.6 365.5 107.8 366.8 109.4 368.5 110 370.2 109.4 371.5 107.8 372 105.6 372 105.6 372.5 107.8 373.8 109.4 375.5 110 377.2 109.4 378.5 107.8 379 105.6 380 105.6
pline 380.0 105.6 396.0 105.6 396.0 81.6
pline 396.0 53.6 396.0 29.6 320.0 29.6
circle 396 67.6 14 fill=blue
text 396 64.9 "M" center bold size=7.6
text 365 113 "R_{se}" center size=7.2
pline 340.0 105.6 340.0 85.6
pline 340 85.6 340 81.6 340 81.6 342.2 81.1 343.8 79.8 344.4 78.1 343.8 76.4 342.2 75.1 340 74.6 340 74.6 342.2 74.1 343.8 72.8 344.4 71.1 343.8 69.4 342.2 68.1 340 67.6 340 67.6 342.2 67.1 343.8 65.8 344.4 64.1 343.8 62.4 342.2 61.1 340 60.6 340 60.6 342.2 60.1 343.8 58.8 344.4 57.1 343.8 55.4 342.2 54.1 340 53.6 340 49.6
pline 340.0 49.6 340.0 29.6
text 351 65 "R_{sh}" left size=7.2
:::

The motors are classified by the way in which the field winding is connected.

| Motor | Field winding | Current and voltage equations |
|---|---|---|
| Separately excited | Fed from another DC source | I_{a} = I_{L}, V = E_{b} + I_{a}R_{a} |
| Shunt | Many turns of thin wire, across the armature | I_{L} = I_{a} + I_{sh}, I_{sh} = V/R_{sh}, V = E_{b} + I_{a}R_{a} |
| Series | A few turns of thick wire, in series with the armature | I_{L} = I_{a} = I_{se}, V = E_{b} + I_{a}(R_{a} + R_{se}) |
| Compound | Both windings on each pole | Long shunt: V = E_{b} + I_{a}(R_{a} + R_{se}) |

In a **cumulative compound** motor the series flux helps the shunt flux. In a **differential compound** motor it opposes it. The differential type can become unstable on heavy load, so it is hardly used.

## 1.2.1 Characteristics

The behaviour of a motor is shown by three curves: torque against armature current, speed against armature current, and speed against torque. They follow from

T_{a} ∝ φI_{a} and N ∝ E_{b}/φ = (V − I_{a}R_{a})/φ

:::fig Characteristics of DC shunt, series and compound motors
type: draw
size: 460 124
arrow 30 17 150 17 navy
arrow 30 17 30 117 navy
pline 30.0 17 32.6 18.6 35.2 20.2 37.9 21.8 40.5 23.5 43.1 25.1 45.8 26.7 48.4 28.3 51.0 29.9 53.6 31.5 56.2 33.2 58.9 34.8 61.5 36.4 64.1 38 66.8 39.6 69.4 41.2 72.0 42.9 74.6 44.5 77.2 46.1 79.9 47.7 82.5 49.3 85.1 50.9 87.7 52.6 90.4 54.2 93.0 55.8 95.6 57.4 98.2 59 100.9 60.6 103.5 62.3 106.1 63.9 108.8 65.5 111.4 67.1 114.0 68.7 116.6 70.3 119.2 72 121.9 73.6 124.5 75.2 127.1 76.8 129.8 78.4 132.4 80 135.0 81.7 blue thick
pline 30.0 17 32.6 17.1 35.2 17.3 37.9 17.7 40.5 18.2 43.1 18.8 45.8 19.7 48.4 20.6 51.0 21.7 53.6 23 56.2 24.4 58.9 25.9 61.5 27.6 64.1 29.5 66.8 31.5 69.4 33.6 72.0 35.9 74.6 38.4 77.2 41 79.9 43.7 82.5 46.6 85.1 49.4 87.7 52.2 90.4 55 93.0 57.8 95.6 60.6 98.2 63.4 100.9 66.2 103.5 69 106.1 71.9 108.8 74.7 111.4 77.5 114.0 80.3 116.6 83.1 119.2 85.9 121.9 88.7 124.5 91.5 127.1 94.3 129.8 97.1 132.4 99.9 135.0 102.8 red thick
pline 30.0 17 32.6 18.4 35.2 19.9 37.9 21.5 40.5 23 43.1 24.7 45.8 26.3 48.4 28 51.0 29.8 53.6 31.6 56.2 33.4 58.9 35.3 61.5 37.2 64.1 39.2 66.8 41.2 69.4 43.3 72.0 45.4 74.6 47.5 77.2 49.7 79.9 52 82.5 54.3 85.1 56.6 87.7 59 90.4 61.4 93.0 63.8 95.6 65.8 98.2 67.7 100.9 69.7 103.5 71.6 106.1 73.6 108.8 75.6 111.4 77.5 114.0 79.5 116.6 81.4 119.2 83.4 121.9 85.3 124.5 87.3 127.1 89.2 129.8 91.2 132.4 93.1 135.0 95.1 hidden
text 133 70.1 "shunt" center size=7
text 122 96.7 "series" right size=7
text 77.5 57.7 "compound" right size=7
text 148 7 "Armature current" right size=7.4
text 35 112 "Torque" left size=7.4
arrow 182 17 302 17 navy
arrow 182 17 182 117 navy
pline 182.0 69.6 184.6 69.5 187.2 69.3 189.9 69.2 192.5 69.1 195.1 69 197.8 68.9 200.4 68.7 203.0 68.6 205.6 68.5 208.2 68.4 210.9 68.3 213.5 68.2 216.1 68 218.8 67.9 221.4 67.8 224.0 67.7 226.6 67.6 229.2 67.4 231.9 67.3 234.5 67.2 237.1 67.1 239.8 67 242.4 66.9 245.0 66.7 247.6 66.6 250.2 66.5 252.9 66.4 255.5 66.3 258.1 66.1 260.8 66 263.4 65.9 266.0 65.8 268.6 65.7 271.2 65.5 273.9 65.4 276.5 65.3 279.1 65.2 281.8 65.1 284.4 65 287.0 64.8 blue thick
pline 221.2 92.9 222.8 89.4 224.5 86.2 226.1 83.1 227.8 80.4 229.4 77.8 231.1 75.4 232.7 73.1 234.4 71 236.0 69 237.7 67.2 239.3 65.4 240.9 63.8 242.6 62.3 244.2 60.8 245.9 59.4 247.5 58.1 249.2 56.9 250.8 55.7 252.5 54.5 254.1 53.5 255.7 52.5 257.4 51.5 259.0 50.6 260.7 49.7 262.3 48.8 264.0 48 265.6 47.2 267.3 46.5 268.9 45.8 270.6 45.1 272.2 44.4 273.8 43.8 275.5 43.1 277.1 42.6 278.8 42 280.4 41.4 282.1 40.9 283.7 40.4 285.4 39.9 287.0 39.4 red thick
pline 182.0 75.9 184.6 75.2 187.2 74.5 189.9 73.8 192.5 73.1 195.1 72.4 197.8 71.8 200.4 71.2 203.0 70.6 205.6 70 208.2 69.4 210.9 68.8 213.5 68.3 216.1 67.7 218.8 67.2 221.4 66.7 224.0 66.1 226.6 65.6 229.2 65.2 231.9 64.7 234.5 64.2 237.1 63.7 239.8 63.3 242.4 62.8 245.0 62.4 247.6 62 250.2 61.5 252.9 61.1 255.5 60.7 258.1 60.3 260.8 59.9 263.4 59.6 266.0 59.2 268.6 58.8 271.2 58.4 273.9 58.1 276.5 57.7 279.1 57.4 281.8 57 284.4 56.7 287.0 56.4 hidden
text 287.5 69.4 "shunt" center size=7
text 231.4 87.4 "series" left size=7
text 278.6 47.9 "compound" center size=7
text 300 7 "Armature current" right size=7.4
text 187 112 "Speed" left size=7.4
arrow 334 17 454 17 navy
arrow 334 17 334 117 navy
pline 334.0 69.6 336.2 69.5 338.3 69.3 340.5 69.2 342.6 69.1 344.8 69 346.9 68.9 349.1 68.7 351.2 68.6 353.4 68.5 355.5 68.4 357.7 68.3 359.8 68.2 362.0 68 364.1 67.9 366.3 67.8 368.4 67.7 370.6 67.6 372.7 67.4 374.9 67.3 377.1 67.2 379.2 67.1 381.4 67 383.5 66.9 385.7 66.7 387.8 66.6 390.0 66.5 392.1 66.4 394.3 66.3 396.4 66.1 398.6 66 400.7 65.9 402.9 65.8 405.0 65.7 407.2 65.5 409.3 65.4 411.5 65.3 413.6 65.2 415.8 65.1 417.9 65 420.1 64.8 blue thick
pline 356.0 92.9 357.8 89.4 359.8 86.2 361.8 83.1 363.9 80.4 366.1 77.8 368.4 75.4 370.7 73.1 373.2 71 375.5 69 377.9 67.2 380.2 65.4 382.6 63.8 384.9 62.3 387.2 60.8 389.6 59.4 391.9 58.1 394.3 56.9 396.6 55.7 399.0 54.5 401.3 53.5 403.6 52.5 406.0 51.5 408.3 50.6 410.7 49.7 413.0 48.8 415.4 48 417.7 47.2 420.1 46.5 422.4 45.8 424.7 45.1 427.1 44.4 429.4 43.8 431.8 43.1 434.1 42.6 436.5 42 438.8 41.4 441.2 40.9 443.5 40.4 445.8 39.9 448.2 39.4 red thick
pline 334.0 75.9 335.9 75.2 337.9 74.5 339.9 73.8 342.0 73.1 344.2 72.4 346.4 71.8 348.7 71.2 351.0 70.6 353.4 70 355.9 69.4 358.4 68.8 360.9 68.3 363.6 67.7 366.2 67.2 369.0 66.7 371.8 66.1 374.7 65.6 377.6 65.2 380.6 64.7 383.6 64.2 386.7 63.7 389.9 63.3 393.1 62.8 396.4 62.4 399.0 62 401.6 61.5 404.2 61.1 406.8 60.7 409.4 60.3 412.0 59.9 414.6 59.6 417.2 59.2 419.8 58.8 422.4 58.4 425.0 58.1 427.6 57.7 430.2 57.4 432.8 57 435.4 56.7 437.9 56.4 hidden
text 435.4 70.8 "shunt" center size=7
text 365.2 89.4 "series" left size=7
text 427 47.9 "compound" center size=7
text 452 7 "Torque" right size=7.4
text 339 112 "Speed" left size=7.4
:::

**Shunt motor**

- The field is across the supply, so φ is constant.
- **T_{a}–I_{a}:** T_{a} ∝ I_{a}, a straight line through the origin.
- **N–I_{a}:** N ∝ V − I_{a}R_{a}. The drop is small, so the speed falls only by 5 to 10% from no load to full load. It is nearly a **constant speed** motor.
- **N–T_{a}:** also a slightly falling line.

**Series motor**

- The field carries the armature current, so φ ∝ I_{a} until the core saturates.
- **T_{a}–I_{a}:** T_{a} ∝ I_{a}² at first (a parabola), then T_{a} ∝ I_{a} after saturation. The starting torque is **very high**.
- **N–I_{a}:** N ∝ 1/I_{a}, a hyperbola. The speed falls as the load rises.
- On no load I_{a} and φ are very small and the speed becomes dangerously high. So a series motor must **never be started without load**, and it is not used with belts.

**Compound motor**

- It has both series and shunt fields. In a **cumulative** compound motor they help each other. The flux rises with load, so the torque is higher than in a shunt motor and the speed falls more. The shunt field gives a safe no-load speed.
- In a **differential** compound motor the series field opposes the shunt field. The speed may rise with load and the motor can be unstable, so it is rarely used.

| Motor | Main feature | Applications |
|---|---|---|
| Shunt | Nearly constant speed, medium starting torque | Lathes, drills, fans, blowers, centrifugal pumps |
| Series | Very high starting torque, variable speed | Electric trains, cranes, hoists, lifts |
| Cumulative compound | High starting torque and safe no-load speed | Rolling mills, presses, shears, conveyors |

:::note Example 3 (Shunt motor: change of speed with load)
**Question.** A 230 V shunt motor has R_{a} = 0.3 Ω and R_{sh} = 115 Ω. It takes 42 A at 1200 rpm. Find the speed when the line current falls to 22 A.

**Solution.** I_{sh} = 230/115 = 2 A, so I_{a1} = 40 A and I_{a2} = 20 A.

E_{b1} = 230 − 40 × 0.3 = 218 V and E_{b2} = 230 − 20 × 0.3 = 224 V

The flux is constant, so N_{2} = N_{1}E_{b2}/E_{b1} = 1200 × 224/218 = **1233 rpm**. Half the load is removed and the speed changes by less than 3%. This is why the shunt motor is called a constant speed motor.
:::

:::note Example 4 (Series motor: change of speed with torque)
**Question.** A 220 V series motor has R_{a} + R_{se} = 0.5 Ω. It takes 40 A at 900 rpm. Find the speed when the load torque falls to one quarter. Neglect saturation.

**Solution.** T ∝ φI_{a} ∝ I_{a}², so the current becomes half: I_{a2} = 20 A. The flux also becomes half.

E_{b1} = 220 − 40 × 0.5 = 200 V and E_{b2} = 220 − 20 × 0.5 = 210 V

N_{2} = N_{1} × (E_{b2}/E_{b1}) × (φ_{1}/φ_{2}) = 900 × 1.05 × 2 = **1890 rpm**

The speed more than doubles. With no load at all it would become dangerously high, so a series motor is always coupled directly to its load.
:::

# 1.3 Speed Control of DC Shunt Motor

The speed equation is **N = k(V − I_{a}R_{a})/φ**. So the speed can be changed by the flux φ, by the resistance of the armature circuit, or by the voltage V.

:::fig Speed control of a shunt motor: field control and armature resistance control
type: draw
size: 460 118.4
circle 34 99 2 fill=white
text 29 96.4 "+" right size=7.2
circle 34 29 2 fill=white
text 29 26.4 "−" right size=7.2
pline 36 99 124 99
pline 36 29 124 29
pline 79 99 79 95 79 95 81.2 94.5 82.8 93.2 83.4 91.5 82.8 89.8 81.2 88.5 79 88 79 88 81.2 87.5 82.8 86.2 83.4 84.5 82.8 82.8 81.2 81.5 79 81 79 81 81.2 80.5 82.8 79.2 83.4 77.5 82.8 75.8 81.2 74.5 79 74 79 74 81.2 73.5 82.8 72.2 83.4 70.5 82.8 68.8 81.2 67.5 79 67 79 63
text 70 78.4 "Rsh" right size=7.2
pline 79 63 79 54
pline 79 38 79 29
poly 75 54 75 38 83 38 83 54 thin fill=cream
arrow 70 52 89 40 thin
text 70 43.4 "Rf" right size=7.2
pline 124 99 124 93
pline 124 77 124 71
poly 120 93 120 77 128 77 128 93 thin fill=cream
text 134 82.4 "Ra" left size=7.2
pline 124 71 124 65
poly 121 61.5 127 61.5 127 67.5 121 67.5 thin fill=grey
poly 121 32.5 127 32.5 127 38.5 121 38.5 thin fill=grey
circle 124 50 13 fill=blue
text 124 47.3 "M" center bold size=7.6
pline 124 35 124 29
dot 79 99
dot 79 29
text 82 7 "(a) Flux control" center bold size=7.4
circle 176 99 2 fill=white
text 171 96.4 "+" right size=7.2
circle 176 29 2 fill=white
text 171 26.4 "−" right size=7.2
pline 178 99 234 99
pline 178 29 266 29
pline 234 99 242 99
pline 258 99 266 99
poly 242 95 258 95 258 103 242 103 thin fill=cream
arrow 244 90 256 109 thin
text 250 106.4 "R" center size=7.2
pline 221 99 221 78 221 78 223.2 77.5 224.8 76.2 225.4 74.5 224.8 72.8 223.2 71.5 221 71 221 71 223.2 70.5 224.8 69.2 225.4 67.5 224.8 65.8 223.2 64.5 221 64 221 64 223.2 63.5 224.8 62.2 225.4 60.5 224.8 58.8 223.2 57.5 221 57 221 57 223.2 56.5 224.8 55.2 225.4 53.5 224.8 51.8 223.2 50.5 221 50 221 29
text 212 61.4 "Rsh" right size=7.2
pline 266 99 266 93
pline 266 77 266 71
poly 262 93 262 77 270 77 270 93 thin fill=cream
text 276 82.4 "Ra" left size=7.2
pline 266 71 266 65
poly 263 61.5 269 61.5 269 67.5 263 67.5 thin fill=grey
poly 263 32.5 269 32.5 269 38.5 263 38.5 thin fill=grey
circle 266 50 13 fill=blue
text 266 47.3 "M" center bold size=7.6
pline 266 35 266 29
dot 221 99
dot 221 29
text 224 7 "(b) Armature control" center bold size=7.4
arrow 326 31 434 31 navy
arrow 326 31 326 111 navy
pline 326.0 91.8 328.3 91.6 330.7 91.4 333.0 91.3 335.3 91.1 337.7 91 340.0 90.8 342.3 90.6 344.7 90.5 347.0 90.3 349.3 90.2 351.7 90 354.0 89.9 356.3 89.7 358.7 89.5 361.0 89.4 363.3 89.2 365.7 89.1 368.0 88.9 370.3 88.8 372.7 88.6 375.0 88.4 377.3 88.3 379.7 88.1 382.0 88 384.3 87.8 386.7 87.7 389.0 87.5 391.3 87.3 393.7 87.2 396.0 87 398.3 86.9 400.7 86.7 403.0 86.6 405.3 86.4 407.7 86.2 410.0 86.1 412.3 85.9 414.7 85.8 417.0 85.6 419.3 85.5 red thick
pline 326.0 76 328.3 75.9 330.7 75.8 333.0 75.7 335.3 75.6 337.7 75.5 340.0 75.4 342.3 75.3 344.7 75.2 347.0 75.1 349.3 75.1 351.7 75 354.0 74.9 356.3 74.8 358.7 74.7 361.0 74.6 363.3 74.5 365.7 74.4 368.0 74.3 370.3 74.2 372.7 74.1 375.0 74 377.3 73.9 379.7 73.8 382.0 73.7 384.3 73.6 386.7 73.5 389.0 73.4 391.3 73.4 393.7 73.3 396.0 73.2 398.3 73.1 400.7 73 403.0 72.9 405.3 72.8 407.7 72.7 410.0 72.6 412.3 72.5 414.7 72.4 417.0 72.3 419.3 72.2 blue thick
pline 326.0 76 328.3 75.4 330.7 74.7 333.0 74.1 335.3 73.5 337.7 72.8 340.0 72.2 342.3 71.6 344.7 71 347.0 70.3 349.3 69.7 351.7 69.1 354.0 68.4 356.3 67.8 358.7 67.2 361.0 66.6 363.3 65.9 365.7 65.3 368.0 64.7 370.3 64 372.7 63.4 375.0 62.8 377.3 62.1 379.7 61.5 382.0 60.9 384.3 60.2 386.7 59.6 389.0 59 391.3 58.4 393.7 57.7 396.0 57.1 398.3 56.5 400.7 55.8 403.0 55.2 405.3 54.6 407.7 54 410.0 53.3 412.3 52.7 414.7 52.1 417.0 51.4 419.3 50.8 hidden
text 393.3 92.2 "less flux" center size=7
text 399.3 77.4 "normal" center size=7
text 377.3 44.6 "R in armature" center size=7
text 432 21 "Armature current" right size=7.4
text 331 106 "Speed" left size=7.4
:::

**1. Flux control (field control)**

A variable resistance R_{f} is put in series with the shunt field. When R_{f} is increased, I_{sh} and φ fall and the speed **rises**.

- It gives speeds **above** the normal speed.
- The field current is small, so little power is lost. It is simple and cheap.
- Too weak a field gives sparking at the brushes and instability. The speed range is about 2 : 1.
- The torque available falls as the flux falls, so it is a constant power drive.

**2. Armature resistance control**

A resistance R is put in series with the armature. The voltage across the armature becomes V − I_{a}(R + R_{a}), so the speed **falls**.

- It gives speeds **below** the normal speed.
- I_{a}²R loss is large, so the efficiency is poor.
- The speed changes a lot when the load changes. It is used for short periods, as in cranes.

**3. Voltage control**

The field is supplied at a fixed voltage and the armature from a variable voltage, by the **Ward–Leonard system** or by a controlled rectifier. It gives smooth control from zero to normal speed in both directions with good efficiency. It is costly, and is used for lifts, rolling mills and paper machines.

## 1.3.1 Ward–Leonard method

:::fig Ward–Leonard speed control
type: draw
size: 460 116.4
poly 81 77.5 87 77.5 87 83.5 81 83.5 thin fill=grey
poly 81 42.5 87 42.5 87 48.5 81 48.5 thin fill=grey
circle 84 63 16 fill=blue
text 84 60.3 "M_{1}" center bold size=7.6
poly 167 77.5 173 77.5 173 83.5 167 83.5 thin fill=grey
poly 167 42.5 173 42.5 173 48.5 167 48.5 thin fill=grey
circle 170 63 16 fill=blue
text 170 60.3 "G" center bold size=7.6
poly 327 77.5 333 77.5 333 83.5 327 83.5 thin fill=grey
poly 327 42.5 333 42.5 333 48.5 327 48.5 thin fill=grey
circle 330 63 16 fill=blue
text 330 60.3 "M" center bold size=7.6
line 100 63 154 63 navy thick
text 127 66.4 "shaft" center size=6.8
pline 170.0 79 170.0 101 330.0 101 330.0 79
pline 170.0 47 170.0 31 330.0 31 330.0 47
text 250 104.4 "variable voltage" center size=7.2
text 84 36.4 "constant speed motor" center size=6.8
pline 196 15 202 15 202 15 202.5 17.2 203.8 18.8 205.5 19.4 207.2 18.8 208.5 17.2 209 15 209 15 209.5 17.2 210.8 18.8 212.5 19.4 214.2 18.8 215.5 17.2 216 15 216 15 216.5 17.2 217.8 18.8 219.5 19.4 221.2 18.8 222.5 17.2 223 15 223 15 223.5 17.2 224.8 18.8 226.5 19.4 228.2 18.8 229.5 17.2 230 15 236 15
pline 196.0 15 184.0 15
pline 236.0 15 250.0 15
arrow 204 7 230 24 red
text 258 11.4 "field of G (changed)" left size=6.8
pline 372 45 372 49 372 49 369.8 49.5 368.2 50.8 367.6 52.5 368.2 54.2 369.8 55.5 372 56 372 56 369.8 56.5 368.2 57.8 367.6 59.5 368.2 61.2 369.8 62.5 372 63 372 63 369.8 63.5 368.2 64.8 367.6 66.5 368.2 68.2 369.8 69.5 372 70 372 70 369.8 70.5 368.2 71.8 367.6 73.5 368.2 75.2 369.8 76.5 372 77 372 81
text 382 60.4 "field of M (constant)" left size=6.8
:::

This is a voltage control method. A motor M_{1} drives a DC generator G at constant speed. The output of G feeds the armature of the main motor M, whose field has a constant excitation. When the field current of G is changed, its voltage changes, and with it the speed of M.

- The speed can be changed smoothly from zero to the full value.
- The direction is reversed by reversing the field current of G.
- It is costly, because three machines are needed. Today a controlled rectifier (thyristor converter) is used in place of the motor–generator set.
- Uses: lifts, cranes, rolling mills and colliery winders.

### Example 5: Speed control of a shunt motor

**Question.** A 250 V shunt motor with R_{a} = 0.5 Ω runs at 1000 rpm with an armature current of 40 A. For the same torque find (a) the resistance in the armature circuit for 700 rpm, (b) the speed if the flux is reduced to 80%.

**Solution.**

E_{b1} = 250 − 40 × 0.5 = 230 V

**(a)** The flux and the torque are the same, so I_{a} = 40 A.

E_{b2} = E_{b1} × 700/1000 = 161 V

R + R_{a} = (250 − 161)/40 = 2.225 Ω

**R = 2.225 − 0.5 = 1.725 Ω**

**(b)** T ∝ φI_{a} is the same, so I_{a2} = 40/0.8 = 50 A.

E_{b2} = 250 − 50 × 0.5 = 225 V

N_{2} = N_{1} × (E_{b2}/E_{b1}) × (φ_{1}/φ_{2}) = 1000 × (225/230) × (1/0.8) = **1223 rpm**

# 1.4 Losses and Efficiency

**Losses**

| Loss | Expression | Nature |
|---|---|---|
| Armature copper loss | I_{a}²R_{a} | Changes with load |
| Field copper loss | VI_{sh} (shunt), I²R_{se} (series) | Constant for a shunt motor |
| Hysteresis loss | ηB_{max}^{1.6}fV | Constant |
| Eddy current loss | KB_{max}²f²t²V | Constant |
| Friction and windage | At bearings, brushes and air | Constant at constant speed |

Iron and mechanical losses together are called **stray** or rotational losses. The constant losses are W_{c} = rotational losses + shunt field loss.

:::fig Power flow in a DC motor
type: draw
size: 460 84.7
poly 10 44.7 102 44.7 102 78.7 10 78.7 thin fill=cream
text 56 63.6 "Electrical input" center size=6.8
text 56 55 "V IL" center size=6.8
arrow 102 61.7 184 61.7 navy
arrow 143 61.7 143 25.7 red
text 143 15.6 "Copper losses" center size=6.8
text 143 7 "Ia² Ra + V Ish" center size=6.8
poly 184 44.7 276 44.7 276 78.7 184 78.7 thin fill=blue
text 230 63.6 "Armature power" center size=6.8
text 230 55 "Eb Ia" center size=6.8
arrow 276 61.7 358 61.7 navy
arrow 317 61.7 317 25.7 red
text 317 15.6 "Iron and" center size=6.8
text 317 7 "mechanical losses" center size=6.8
poly 358 44.7 450 44.7 450 78.7 358 78.7 thin fill=cream
text 404 63.6 "Shaft output" center size=6.8
text 404 55 "Tsh ω" center size=6.8
:::

**Condition for maximum efficiency**

Input = VI_{L}. Losses = I_{a}²R_{a} + W_{c}. Since I_{sh} is small, take I_{L} = I_{a}:

η = 1 − (I_{a}²R_{a} + W_{c})/(VI_{a}) = 1 − [I_{a}R_{a}/V + W_{c}/(VI_{a})]

The efficiency is maximum when the losses per ampere are minimum:

d/dI_{a}[I_{a}R_{a}/V + W_{c}/(VI_{a})] = 0

R_{a}/V − W_{c}/(VI_{a}²) = 0

**I_{a}²R_{a} = W_{c}**

So the efficiency is maximum when the **variable loss is equal to the constant loss**. The current for this is I_{a} = √(W_{c}/R_{a}).

:::fig Efficiency and losses against the armature current
type: draw
size: 460 116
arrow 130 17 358 17 navy
arrow 130 17 130 109 navy
pline 138.4 20.8 140.5 33.3 142.6 42.5 144.6 49.3 146.7 54.7 148.8 59.1 150.8 62.6 152.9 65.6 155.0 68.1 157.0 70.2 159.1 72.1 161.2 73.7 163.3 75.1 165.3 76.3 167.4 77.5 169.5 78.4 171.5 79.3 173.6 80.1 175.7 80.9 177.8 81.5 179.8 82.1 181.9 82.7 184.0 83.2 186.0 83.6 188.1 84 190.2 84.4 192.2 84.8 194.3 85.1 196.4 85.4 198.5 85.7 200.5 86 202.6 86.2 204.7 86.4 206.7 86.6 208.8 86.8 210.9 87 213.0 87.2 215.0 87.3 217.1 87.4 219.2 87.6 221.2 87.7 223.3 87.8 225.4 87.9 227.4 88 229.5 88.1 231.6 88.2 233.7 88.2 235.7 88.3 237.8 88.4 239.9 88.4 241.9 88.5 244.0 88.5 246.1 88.6 248.2 88.6 250.2 88.6 252.3 88.7 254.4 88.7 256.4 88.7 258.5 88.7 260.6 88.7 262.6 88.7 264.7 88.7 266.8 88.7 268.9 88.7 270.9 88.7 273.0 88.7 275.1 88.7 277.1 88.7 279.2 88.7 281.3 88.7 283.4 88.7 285.4 88.7 287.5 88.6 289.6 88.6 291.6 88.6 293.7 88.6 295.8 88.6 297.8 88.5 299.9 88.5 302.0 88.5 304.1 88.4 306.1 88.4 308.2 88.4 310.3 88.3 312.3 88.3 314.4 88.2 316.5 88.2 318.6 88.2 320.6 88.1 322.7 88.1 324.8 88 326.8 88 328.9 87.9 331.0 87.9 333.0 87.8 335.1 87.8 337.2 87.8 339.3 87.7 341.3 87.6 343.4 87.6 navy thick
pline 130.0 35.8 343.5 35.8 hidden
pline 130.0 17 136.5 17.1 142.9 17.2 149.4 17.5 155.9 17.8 162.4 18.3 168.8 18.9 175.3 19.6 181.8 20.4 188.2 21.3 194.7 22.2 201.2 23.4 207.6 24.6 214.1 25.9 220.6 27.3 227.1 28.8 233.5 30.4 240.0 32.2 246.5 34 252.9 36 259.4 38 265.9 40.2 272.4 42.4 278.8 44.8 285.3 47.2 291.8 49.8 298.2 52.5 304.7 55.3 311.2 58.2 317.6 61.2 324.1 64.2 330.6 67.5 337.1 70.8 343.5 74.2 red
dot 252.3 88.7
text 252.3 92.1 "greatest efficiency" center bold size=7.5
text 155.9 38.2 "constant loss" left size=7
text 305.2 63.6 "I_{a}²R_{a}" right size=7
text 356 7 "I_{a}" right size=7.4
text 135 104 "η, losses" left size=7.4
line 252.3 17 252.3 88.7 cons
:::

### Example 6: Efficiency of a shunt motor

**Question.** A 250 V shunt motor takes 62 A. R_{a} = 0.2 Ω, R_{sh} = 125 Ω and the iron and friction losses are 800 W. Find the efficiency and the armature current for maximum efficiency.

**Solution.**

I_{sh} = 250/125 = 2 A, I_{a} = 62 − 2 = 60 A

Input = 250 × 62 = 15 500 W

Armature copper loss = 60² × 0.2 = 720 W

Field copper loss = 250 × 2 = 500 W

Total loss = 720 + 500 + 800 = 2020 W

Output = 15 500 − 2020 = 13 480 W

**Efficiency = 13 480/15 500 = 87.0%**

Constant loss W_{c} = 500 + 800 = 1300 W

I_{a} for maximum efficiency = √(1300/0.2) = **80.6 A**

Then the input is 250 × 82.6 = 20 656 W, the loss is 2600 W and the maximum efficiency is 87.4%.

:::note Example 7 (Maximum efficiency)
**Question.** A 220 V shunt motor has R_{a} = 0.15 Ω, R_{sh} = 110 Ω and stray losses of 900 W. Find the efficiency at a line current of 80 A, and the greatest efficiency.

**Solution.** I_{sh} = 2 A and I_{a} = 78 A

Armature copper loss = 78² × 0.15 = 912.6 W; field loss = 220 × 2 = 440 W; total loss = 2252.6 W

η = (17 600 − 2252.6)/17 600 = **87.2%**

Constant loss W_{c} = 900 + 440 = 1340 W. For maximum efficiency I_{a} = √(1340/0.15) = 94.5 A

Input = 220 × 96.5 = 21 234 W, loss = 2 × 1340 = 2680 W, so η_{max} = 18 554/21 234 = **87.4%**
:::

# 1.5 Testing of DC Motors

| Direct test | Indirect test |
|---|---|
| The motor is loaded and its output is measured | The losses are measured and the output is calculated |
| Simple, but the whole output is wasted | Little power is taken from the supply |
| Only for small motors | For large motors too |
| Example: brake test | Examples: Swinburne's test, Field's test |

## 1.5.1 Brake test (direct method)

:::fig Brake test on a DC motor
type: draw
size: 460 115
circle 230 37 30 fill=grey thin
circle 230 37 4 fill=white thin
line 200 37 200 83 navy thick
line 260 37 260 83 navy thick
earc 230 37 30 30 180 180 navy thick
poly 194 83 206 83 206 101 194 101 thin fill=cream
poly 254 83 266 83 266 101 254 101 thin fill=cream
line 188 109 272 109 thick
line 200 101 200 109
line 260 101 260 109
text 186 89.4 "S_{1}" right bold size=7.6
text 274 89.4 "S_{2}" left bold size=7.6
text 300 89.4 "spring balances" left size=7
text 268 54.4 "belt" left size=7
arrow 230 37 251 58 navy
text 236 50.4 "r" center bold size=7.6
pline 211.2 30.2 212.4 27.4 214.1 24.9 216 22.7 218.3 20.8 220.9 19.2 223.6 18 226.5 17.3 229.5 17 232.5 17.2 235.4 17.7 238.2 18.8 240.9 20.2 243.2 22 red
arrow 243.2 22 245.3 24.1 red
text 300 28.4 "pulley on the motor shaft, cooled with water" left size=7
:::

A belt is placed round a pulley on the shaft. Its two ends are fixed to spring balances. The belt is tightened until the motor takes the required current. The pulley is cooled with water.

Net pull on the pulley = S_{1} − S_{2} newton (multiply by 9.81 if the balances read in kg)

**T_{sh} = (S_{1} − S_{2})r** N·m and output = 2πNT_{sh}/60 watt

**Efficiency = 2πNT_{sh}/(60VI_{L})**

**Merits:** simple; the real output and the temperature rise are found. **Demerits:** the output is wasted as heat; the belt slips and the readings are not steady; a series motor may race if the belt breaks.

:::note Example 8 (Brake test)
**Question.** In a brake test on a 230 V shunt motor the balances read 240 N and 40 N, the pulley radius with the belt is 15 cm, the speed is 1200 rpm and the line current is 20 A. Find the torque, the output and the efficiency.

**Solution.** T_{sh} = (240 − 40) × 0.15 = **30 N·m**

Output = 2π × 1200 × 30/60 = **3770 W**

η = 3770/(230 × 20) = **82.0%**
:::

## 1.5.2 Swinburne's test

It is an **indirect** test. The machine is not loaded. Its constant losses are found from a no-load test, and then the efficiency at any load is calculated.

:::fig Connections for Swinburne's test
type: draw
size: 460 113.6
circle 110 89.6 2 fill=white
text 105 87 "DC supply +" right size=7.2
circle 110 9.6 2 fill=white
text 105 7 "−" right size=7.2
pline 112 89.6 150 89.6
circle 158 89.6 8 fill=white
text 158 87.1 "A" center bold size=7
text 158 101.6 "I0" center size=7.2
pline 166 89.6 320 89.6
pline 112 9.6 320 9.6
pline 190 89.6 190 57.6
circle 190 49.6 8 fill=white
text 190 47.1 "V" center bold size=7
pline 190 41.6 190 9.6
pline 245 89.6 245 81.6
circle 245 73.6 8 fill=white
text 245 71.1 "A" center bold size=7
text 258 71.6 "Ish" left size=7.2
pline 245 65.6 245 63.6 245 63.6 247.2 63.1 248.8 61.8 249.4 60.1 248.8 58.4 247.2 57.1 245 56.6 245 56.6 247.2 56.1 248.8 54.8 249.4 53.1 248.8 51.4 247.2 50.1 245 49.6 245 49.6 247.2 49.1 248.8 47.8 249.4 46.1 248.8 44.4 247.2 43.1 245 42.6 245 42.6 247.2 42.1 248.8 40.8 249.4 39.1 248.8 37.4 247.2 36.1 245 35.6 245 33.6
text 236 47 "field" right size=7.2
pline 245 33.6 245 28.6
pline 245 14.6 245 9.6
poly 241 28.6 241 14.6 249 14.6 249 28.6 thin fill=cream
arrow 236 26.6 255 16.6 thin
pline 320 89.6 320 67.6
poly 317 61.1 323 61.1 323 67.1 317 67.1 thin fill=grey
poly 317 32.1 323 32.1 323 38.1 317 38.1 thin fill=grey
circle 320 49.6 13 fill=blue
text 320 46.9 "M" center bold size=7.6
pline 320 31.6 320 9.6
dot 190 89.6
dot 190 9.6
dot 245 89.6
dot 245 9.6
text 340 47.6 "no load on the shaft" left size=7.2
:::

**Procedure**

1. The machine is run as a motor on no load at its rated voltage. The speed is adjusted to the rated value with the field rheostat.
2. The no-load line current I_{0}, the field current I_{sh} and the voltage V are noted.
3. The armature resistance R_{a} is measured separately.

**Calculation**

No-load input = VI_{0}, no-load armature current I_{a0} = I_{0} − I_{sh}

Constant loss **W_{c} = VI_{0} − I_{a0}²R_{a}**

| | As a motor | As a generator |
|---|---|---|
| Armature current | I_{a} = I_{L} − I_{sh} | I_{a} = I_{L} + I_{sh} |
| Input | VI_{L} | VI_{L} + losses |
| Efficiency | (VI_{L} − I_{a}²R_{a} − W_{c})/VI_{L} | VI_{L}/(VI_{L} + I_{a}²R_{a} + W_{c}) |

**Merits:** little power is needed even for a large machine; the efficiency can be found at any load; it is simple and cheap.

**Demerits:** the change in iron loss from no load to full load is not included; the temperature rise and the commutation on load cannot be checked; it cannot be used for a series motor, which must not run without load.

### Example 9: Swinburne's test

**Question.** A 500 V shunt motor takes 5 A on no load. R_{a} = 0.5 Ω and R_{sh} = 250 Ω. Find the efficiency as a motor and as a generator at a line current of 50 A.

**Solution.**

I_{sh} = 500/250 = 2 A, I_{a0} = 5 − 2 = 3 A

W_{c} = 500 × 5 − 3² × 0.5 = 2500 − 4.5 = 2495.5 W

**As a motor:** I_{a} = 50 − 2 = 48 A, copper loss = 48² × 0.5 = 1152 W

Total loss = 1152 + 2495.5 = 3647.5 W, input = 500 × 50 = 25 000 W

**η = (25 000 − 3647.5)/25 000 = 85.4%**

**As a generator:** I_{a} = 50 + 2 = 52 A, copper loss = 52² × 0.5 = 1352 W

Total loss = 1352 + 2495.5 = 3847.5 W, output = 25 000 W

**η = 25 000/28 847.5 = 86.7%**

## 1.5.3 Field's test

A series motor cannot be tested on no load, so Swinburne's test is not possible. In Field's test **two similar series machines** are coupled mechanically. One runs as a motor and drives the other as a generator, whose output is wasted in a resistance.

:::fig Connections for Field's test on two similar series motors
type: draw
size: 460 118
circle 40 99.6 2 fill=white
text 35 97 "+" right size=7.2
circle 40 9.6 2 fill=white
text 35 7 "−" right size=7.2
text 24 52.6 "V" center bold size=8
pline 42 99.6 56 99.6
circle 64 99.6 8 fill=white
text 64 97.1 "A1" center bold size=7
pline 72 99.6 86 99.6
pline 86 99.6 100 99.6 100 99.6 100.5 101.8 101.8 103.4 103.5 104 105.2 103.4 106.5 101.8 107 99.6 107 99.6 107.5 101.8 108.8 103.4 110.5 104 112.2 103.4 113.5 101.8 114 99.6 114 99.6 114.5 101.8 115.8 103.4 117.5 104 119.2 103.4 120.5 101.8 121 99.6 121 99.6 121.5 101.8 122.8 103.4 124.5 104 126.2 103.4 127.5 101.8 128 99.6 142 99.6
text 114 106 "motor field" center size=7.2
pline 142 99.6 160 99.6 160 99.6 160.5 101.8 161.8 103.4 163.5 104 165.2 103.4 166.5 101.8 167 99.6 167 99.6 167.5 101.8 168.8 103.4 170.5 104 172.2 103.4 173.5 101.8 174 99.6 174 99.6 174.5 101.8 175.8 103.4 177.5 104 179.2 103.4 180.5 101.8 181 99.6 181 99.6 181.5 101.8 182.8 103.4 184.5 104 186.2 103.4 187.5 101.8 188 99.6 206 99.6
text 174 106 "generator field" center size=7.2
pline 206 99.6 222 99.6 222 73.6
poly 219 67.1 225 67.1 225 73.1 219 73.1 thin fill=grey
poly 219 38.1 225 38.1 225 44.1 219 44.1 thin fill=grey
circle 222 55.6 13 fill=blue
text 222 52.9 "M" center bold size=7.6
pline 222 37.6 222 9.6 42 9.6
line 237 55.6 287 55.6 thick
text 262 60.6 "coupled" center size=7.2
poly 299 67.1 305 67.1 305 73.1 299 73.1 thin fill=grey
poly 299 38.1 305 38.1 305 44.1 299 44.1 thin fill=grey
circle 302 55.6 13 fill=pink
text 302 52.9 "G" center bold size=7.6
pline 302 73.6 302 99.6 320 99.6
circle 328 99.6 8 fill=white
text 328 97.1 "A2" center bold size=7
pline 336 99.6 402 99.6
pline 402 99.6 402 69.6
pline 402 39.6 402 9.6
poly 398 69.6 398 39.6 406 39.6 406 69.6 thin fill=cream
arrow 393 67.6 412 41.6 thin
text 393 52 "load" right size=7.2
pline 402 9.6 302 9.6 302 37.6
pline 360 99.6 360 62.6
circle 360 54.6 8 fill=white
text 360 52.1 "V2" center bold size=7
pline 360 46.6 360 9.6
dot 360 99.6
dot 360 9.6
:::

**Connections**

The series field of the generator is connected in the **motor circuit**. So both fields carry the same current, and the iron losses of the two machines are equal. They run at the same speed, so the friction losses are equal too.

**Calculation**

Let V be the supply voltage, I_{1} the motor current, V_{2} the generator voltage and I_{2} the load current.

Input to the set = VI_{1}, output of the set = V_{2}I_{2}

Total loss W_{t} = VI_{1} − V_{2}I_{2}

Total copper loss W_{cu} = I_{1}²(R_{a} + 2R_{se}) + I_{2}²R_{a}

Iron and friction loss of each machine **W_{0} = (W_{t} − W_{cu})/2**

- **Motor:** input = (V − I_{1}R_{se})I_{1}, losses = I_{1}²(R_{a} + R_{se}) + W_{0}
- **Generator:** output = V_{2}I_{2}, losses = I_{2}²R_{a} + I_{1}²R_{se} + W_{0}

**Merits:** the machines are tested on load, so heating and commutation can be seen. **Demerits:** two similar machines are needed, and all the input power is wasted. It is not a regenerative test.

### Example 10: Field's test

**Question.** In a Field's test the supply is 250 V, the motor current is 50 A, and the generator gives 38 A at 200 V. For each machine R_{a} = 0.25 Ω and R_{se} = 0.2 Ω. Find the efficiency of each machine.

**Solution.**

W_{t} = 250 × 50 − 200 × 38 = 12 500 − 7600 = 4900 W

W_{cu} = 50²(0.25 + 0.4) + 38² × 0.25 = 1625 + 361 = 1986 W, so W_{0} = (4900 − 1986)/2 = 1457 W

**Motor:** input = (250 − 50 × 0.2) × 50 = 12 000 W, losses = 50² × 0.45 + 1457 = 2582 W

**η = (12 000 − 2582)/12 000 = 78.5%**

**Generator:** output = 7600 W, losses = 361 + 50² × 0.2 + 1457 = 2318 W

**η = 7600/(7600 + 2318) = 76.6%**

:::note Common mistakes in this module
- Using the line current in place of the armature current of a shunt motor. I_{a} = I_{L} − I_{sh}.
- Taking A = P for a wave winding. A wave winding always has two parallel paths.
- Forgetting that the flux changes with the current in a series motor.
- Leaving out the field loss from the constant losses of a shunt motor.
- Mixing E_{b} = V − I_{a}R_{a} (motor) with E = V + I_{a}R_{a} (generator).
:::

# 1.6 Practice (with answers)

:::panel
1. A 200 V motor has R_{a} = 0.5 Ω and I_{a} = 30 A. Find the back EMF. **Answer:** 185 V
2. The armature power is 6 kW at 955 rpm. Find the torque. **Answer:** 60 N·m
3. A shunt motor has E_{b} = 210 V at 1000 rpm. Find the speed for E_{b} = 220.5 V at the same flux. **Answer:** 1050 rpm
4. The constant loss is 500 W and R_{a} = 0.2 Ω. Find I_{a} for maximum efficiency. **Answer:** 50 A
5. In a brake test the net pull is 150 N, r = 0.2 m and N = 1000 rpm. Find the output. **Answer:** 3142 W
6. A shunt motor takes 5 kW with losses of 750 W. Find the efficiency. **Answer:** 85%
:::

# Quick Revision

:::panel
- E_{b} = φZNP/(60A); V = E_{b} + I_{a}R_{a}; N ∝ E_{b}/φ.
- T_{a} = 0.159φZI_{a}(P/A); shunt T ∝ I_{a}; series T ∝ I_{a}² before saturation.
- Shunt: almost constant speed. Series: high starting torque, never start without load.
- Field control gives speeds above normal; armature resistance control gives speeds below normal.
- Maximum efficiency when I_{a}²R_{a} = constant losses.
- Brake test: direct. Swinburne: no-load, shunt machines only. Field: two similar series machines.
:::

# 1.7 Important Exam Questions

:::panel
1. Explain the construction and working principle of a DC motor.
2. What is back EMF? Explain its significance.
3. Derive the torque equation of a DC motor.
4. Draw and explain the characteristics of DC shunt, series and compound motors.
5. Explain the methods of speed control of a DC shunt motor.
6. Explain the losses in a DC motor and derive the condition for maximum efficiency.
7. Explain Swinburne's test and Field's test with their merits and demerits.
:::
