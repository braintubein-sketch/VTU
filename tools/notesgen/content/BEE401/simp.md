---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Electric Motors, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the diagram, the derivation and a worked problem where one is usually asked. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other numbers.
---

# Module 1: DC Motors

## Construction and Back EMF :: Explain the construction and working principle of a DC motor. What is back EMF? Explain its significance. [10 marks]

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

## Torque Equation :: Derive the torque equation of a DC motor. A 4-pole, 220 V motor with a wave winding has 540 conductors, a flux of 10 mWb per pole and R_{a} = 0.4 Ω. Find the speed, the armature torque and the shaft torque when it takes an armature current of 40 A. The rotational losses are 600 W. [9 marks]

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

**Problem**

For a wave winding A = 2.

E_{b} = V − I_{a}R_{a} = 220 − 40 × 0.4 = 204 V

N = E_{b} × 60A/(φZP) = 204 × 60 × 2/(0.01 × 540 × 4) = **1133 rpm**

T_{a} = 0.159 × 0.01 × 540 × 40 × (4/2) = **68.7 N·m**

Power developed = E_{b}I_{a} = 204 × 40 = 8160 W

Output = 8160 − 600 = 7560 W

T_{sh} = 9.55 × 7560/1133 = **63.7 N·m**

## Characteristics of DC Motors :: Draw and explain the characteristics of DC shunt, series and compound motors. Give their applications. [10 marks]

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

## Speed Control of DC Shunt Motor :: Explain the methods of speed control of a DC shunt motor. A 250 V shunt motor with R_{a} = 0.5 Ω runs at 1000 rpm with an armature current of 40 A. For the same torque find (a) the resistance in the armature circuit for 700 rpm, (b) the speed if the flux is reduced to 80%. [10 marks]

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

**Problem**

E_{b1} = 250 − 40 × 0.5 = 230 V

**(a)** The flux and the torque are the same, so I_{a} = 40 A.

E_{b2} = E_{b1} × 700/1000 = 161 V

R + R_{a} = (250 − 161)/40 = 2.225 Ω

**R = 2.225 − 0.5 = 1.725 Ω**

**(b)** T ∝ φI_{a} is the same, so I_{a2} = 40/0.8 = 50 A.

E_{b2} = 250 − 50 × 0.5 = 225 V

N_{2} = N_{1} × (E_{b2}/E_{b1}) × (φ_{1}/φ_{2}) = 1000 × (225/230) × (1/0.8) = **1223 rpm**

## Losses and Maximum Efficiency :: Explain the losses in a DC motor with the power flow diagram. Derive the condition for maximum efficiency. A 250 V shunt motor takes 62 A. R_{a} = 0.2 Ω, R_{sh} = 125 Ω and the iron and friction losses are 800 W. Find the efficiency and the armature current for maximum efficiency. [10 marks]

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

**Problem**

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

## Swinburne's Test :: Explain Swinburne's test on a DC shunt motor with a circuit diagram. Give its merits and demerits. A 500 V shunt motor takes 5 A on no load. R_{a} = 0.5 Ω and R_{sh} = 250 Ω. Find the efficiency as a motor and as a generator at a line current of 50 A. [10 marks]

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

**Problem**

I_{sh} = 500/250 = 2 A, I_{a0} = 5 − 2 = 3 A

W_{c} = 500 × 5 − 3² × 0.5 = 2500 − 4.5 = 2495.5 W

**As a motor:** I_{a} = 50 − 2 = 48 A, copper loss = 48² × 0.5 = 1152 W

Total loss = 1152 + 2495.5 = 3647.5 W, input = 500 × 50 = 25 000 W

**η = (25 000 − 3647.5)/25 000 = 85.4%**

**As a generator:** I_{a} = 50 + 2 = 52 A, copper loss = 52² × 0.5 = 1352 W

Total loss = 1352 + 2495.5 = 3847.5 W, output = 25 000 W

**η = 25 000/28 847.5 = 86.7%**

## Field's Test :: Explain Field's test on two similar DC series motors with a circuit diagram. In such a test the supply is 250 V, the motor current is 50 A, and the generator gives 38 A at 200 V. For each machine R_{a} = 0.25 Ω and R_{se} = 0.2 Ω. Find the efficiency of each machine. [10 marks]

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

**Problem**

W_{t} = 250 × 50 − 200 × 38 = 12 500 − 7600 = 4900 W

W_{cu} = 50²(0.25 + 0.4) + 38² × 0.25 = 1625 + 361 = 1986 W, so W_{0} = (4900 − 1986)/2 = 1457 W

**Motor:** input = (250 − 50 × 0.2) × 50 = 12 000 W, losses = 50² × 0.45 + 1457 = 2582 W

**η = (12 000 − 2582)/12 000 = 78.5%**

**Generator:** output = 7600 W, losses = 361 + 50² × 0.2 + 1457 = 2318 W

**η = 7600/(7600 + 2318) = 76.6%**

# Module 2: Three-Phase Induction Motors

## Rotating Magnetic Field :: Show that a three-phase supply given to a three-phase winding produces a rotating magnetic field of constant value 1.5 φ_{m}. [10 marks]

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

## Construction of Induction Motor :: Explain the construction of a three-phase induction motor. Compare the squirrel-cage and slip-ring rotors. [8 marks]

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

## Principle of Operation :: Explain the principle of operation of a three-phase induction motor. Why can it never run at synchronous speed? Why is it called a rotating transformer? [7 marks]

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

## Slip and Rotor Quantities :: Define slip and explain its significance. How do the rotor frequency, EMF, reactance, current and power factor change with slip? A 6-pole, 50 Hz motor has a star-connected rotor with 100 V between slip rings at standstill, R_{2} = 0.08 Ω and X_{2} = 0.5 Ω per phase. Find the rotor current and power factor at standstill and at 960 rpm. [9 marks]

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

**Problem**

N_{s} = 120 × 50/6 = 1000 rpm, s = (1000 − 960)/1000 = 0.04

E_{2} = 100/√3 = 57.7 V per phase

**At standstill:** Z_{2} = √(0.08² + 0.5²) = 0.506 Ω

I_{2} = 57.7/0.506 = **114 A**, cos φ_{2} = 0.08/0.506 = **0.158 lagging**

**At 960 rpm:** f_{r} = 0.04 × 50 = 2 Hz, sE_{2} = 2.31 V, sX_{2} = 0.02 Ω

Z_{2} = √(0.08² + 0.02²) = 0.0825 Ω

I_{2} = 2.31/0.0825 = **28.0 A**, cos φ_{2} = 0.08/0.0825 = **0.970 lagging**

At starting the current is large but the power factor is very poor, so the starting torque is low.

## Torque Equation and Maximum Torque :: Derive the torque equation of a three-phase induction motor under running conditions. Obtain the condition for maximum torque and show that the maximum torque does not depend on the rotor resistance. [10 marks]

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

## Torque-Slip Characteristic :: Draw and explain the complete torque–slip characteristic of an induction machine, covering the motoring, generating and braking regions. Show the effect of rotor resistance. [10 marks]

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

## Problem on Torque :: For a 6-pole, 50 Hz induction motor with E_{2} = 57.7 V, R_{2} = 0.08 Ω and X_{2} = 0.5 Ω per phase, find (a) the torque at 960 rpm, (b) the starting torque, (c) the maximum torque and its speed, (d) the external resistance per phase for maximum torque at starting. [8 marks]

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

# Module 3: Performance of Three-Phase Induction Motor

## Phasor Diagram :: Draw and explain the phasor diagrams of a three-phase induction motor on no load and on load. [8 marks]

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

## Equivalent Circuit :: Develop the equivalent circuit of a three-phase induction motor referred to the stator. How is the performance found from it? [9 marks]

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

## Power Flow and Losses :: Explain the losses and the power flow in a three-phase induction motor. Show that P_{2} : P_{cu} : P_{m} = 1 : s : (1 − s). A 415 V, 4-pole, 50 Hz motor takes 40 kW at a slip of 4%. The stator losses are 1.6 kW and the friction loss is 1.2 kW. Find the rotor copper loss, output, efficiency and shaft torque. [10 marks]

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

**Problem**

Rotor input P_{2} = 40 − 1.6 = 38.4 kW

**Rotor copper loss** = sP_{2} = 0.04 × 38.4 = **1.536 kW**

P_{m} = 38.4 − 1.536 = 36.864 kW

**Shaft output** P_{o} = 36.864 − 1.2 = **35.66 kW**

**Efficiency** = 35.66/40 = **89.2%**

N_{s} = 120 × 50/4 = 1500 rpm, N = 1500 × 0.96 = 1440 rpm

**Shaft torque** = 35 664/(2π × 1440/60) = **236.5 N·m**

## No-Load and Blocked Rotor Tests :: Explain the no-load and blocked rotor tests on a three-phase induction motor and show how the equivalent circuit is found. A 400 V, star-connected motor gives: no-load test 400 V, 9 A, 690 W; blocked rotor test 100 V, 30 A, 1755 W. The stator resistance is 0.3 Ω per phase. Find the constants. [12 marks]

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

## Cogging and Crawling :: Explain cogging and crawling in a three-phase induction motor and how they are reduced. [7 marks]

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

## High Torque Rotors :: Explain the construction and working of double-cage and deep-bar induction motors. Why do they have a high starting torque? [10 marks]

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

## Induction Generator and DFIG :: Explain how an induction motor works as an induction generator. Describe the construction and working of a doubly fed induction generator. [10 marks]

**Induction generator**

When a prime mover drives an induction machine **above its synchronous speed**, the slip becomes negative. The rotor conductors cut the field in the opposite direction. So the rotor EMF, the rotor current and the torque reverse. The machine now takes mechanical power and gives active power to the supply.

It has no DC field of its own. It must take **reactive power** for its magnetic field in one of two ways:

1. **Grid-connected:** the reactive power comes from the supply. The voltage and frequency are fixed by the grid.
2. **Self-excited:** a bank of capacitors is connected across the terminals. The residual magnetism gives a small EMF, which drives a capacitor current and builds up the voltage, as in a DC shunt generator. It is used in remote places.

**Advantages:** simple, strong, no DC excitation, no synchronising. **Drawbacks:** it needs reactive power, and it works well only in a narrow range of speed just above N_{s}.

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

# Module 4: Starting, Speed Control and Single-Phase Motors

## Need of a Starter and Star-Delta Starter :: Why is a starter necessary for a three-phase induction motor? Explain direct on line starting and the star–delta starter. Derive the relation for the starting torque. [10 marks]

**Necessity of a starter**

At starting s = 1, so the rotor EMF is maximum and the rotor is like a short-circuited secondary. The motor takes **5 to 7 times** the full-load current at a low power factor. This causes a large voltage drop in the supply line, which disturbs other loads, and it heats the windings. A starter reduces the starting current. It also gives **no-volt** and **overload** protection.

**Direct on line (DOL) starting**

The full supply voltage is applied through a contactor with an overload relay. It is used for small motors, up to about 5 hp (3.7 kW).

The torque is T ∝ I_{2}²R_{2}/s. At starting s = 1 and at full load s = s_{f}, so

**T_{st}/T_{f} = (I_{st}/I_{f})² s_{f}** = (I_{sc}/I_{f})² s_{f}

**Star–delta starter**

It is used for motors that normally run with the stator in **delta**. All six ends of the winding are brought out to a two-way switch.

:::fig Star-delta starting: the stator winding is in star at starting and in delta when running
type: draw
size: 460 103
pline 110 55 110 62 110 62 108.1 62.4 106.8 63.5 106.2 65 106.8 66.5 108.1 67.6 110 68 110 68 108.1 68.4 106.8 69.5 106.2 71 106.8 72.5 108.1 73.6 110 74 110 74 108.1 74.4 106.8 75.5 106.2 77 106.8 78.5 108.1 79.6 110 80 110 80 108.1 80.4 106.8 81.5 106.2 83 106.8 84.5 108.1 85.6 110 86 110 93
circle 110 93 2 fill=white
text 119 91 "R" left bold size=7.4
pline 110 55 103.9 51.5 103.9 51.5 104.5 49.7 104.3 47.9 103.2 46.8 101.7 46.4 100 47.1 98.7 48.5 98.7 48.5 99.3 46.7 99.1 44.9 98 43.8 96.5 43.4 94.8 44.1 93.5 45.5 93.5 45.5 94.1 43.7 93.9 41.9 92.8 40.8 91.3 40.4 89.6 41.1 88.3 42.5 88.3 42.5 88.9 40.7 88.7 38.9 87.6 37.8 86.1 37.4 84.4 38.1 83.2 39.5 77.1 36
circle 77.1 36 2 fill=white
text 68.1 33 "Y" right bold size=7.4
pline 110 55 116.1 51.5 116.1 51.5 117.3 52.9 119 53.6 120.5 53.2 121.6 52.1 121.8 50.3 121.3 48.5 121.3 48.5 122.5 49.9 124.2 50.6 125.7 50.2 126.8 49.1 127 47.3 126.5 45.5 126.5 45.5 127.7 46.9 129.4 47.6 130.9 47.2 132 46.1 132.2 44.3 131.7 42.5 131.7 42.5 132.9 43.9 134.6 44.6 136.1 44.2 137.2 43.1 137.4 41.3 136.8 39.5 142.9 36
circle 142.9 36 2 fill=white
text 151.9 33 "B" left bold size=7.4
dot 110 55
text 110 7 "Start: star" center bold size=7.6
text 148 63 "VL/√3 across each phase" left size=7
pline 330 91 320.2 74 320.2 74 318.4 74.6 316.6 74.3 315.4 73.3 315.1 71.7 315.8 70.1 317.2 68.8 317.2 68.8 315.4 69.4 313.6 69.1 312.4 68.1 312.1 66.5 312.8 64.9 314.2 63.6 314.2 63.6 312.4 64.2 310.6 63.9 309.4 62.9 309.1 61.3 309.8 59.7 311.2 58.4 311.2 58.4 309.4 59 307.6 58.7 306.4 57.7 306.1 56.1 306.8 54.5 308.2 53.2 308.2 53.2 306.4 53.8 304.6 53.5 303.4 52.5 303.1 50.9 303.8 49.3 305.2 48 295.4 31
pline 295.4 31 315 31 315 31 315.4 29.1 316.5 27.8 318 27.2 319.5 27.8 320.6 29.1 321 31 321 31 321.4 29.1 322.5 27.8 324 27.2 325.5 27.8 326.6 29.1 327 31 327 31 327.4 29.1 328.5 27.8 330 27.2 331.5 27.8 332.6 29.1 333 31 333 31 333.4 29.1 334.5 27.8 336 27.2 337.5 27.8 338.6 29.1 339 31 339 31 339.4 29.1 340.5 27.8 342 27.2 343.5 27.8 344.6 29.1 345 31 364.6 31
pline 364.6 31 354.8 48 354.8 48 356.2 49.3 356.9 50.9 356.6 52.5 355.4 53.5 353.6 53.8 351.8 53.2 351.8 53.2 353.2 54.5 353.9 56.1 353.6 57.7 352.4 58.7 350.6 59 348.8 58.4 348.8 58.4 350.2 59.7 350.9 61.3 350.6 62.9 349.4 63.9 347.6 64.2 345.8 63.6 345.8 63.6 347.2 64.9 347.9 66.5 347.6 68.1 346.4 69.1 344.6 69.4 342.8 68.8 342.8 68.8 344.2 70.1 344.9 71.7 344.6 73.3 343.4 74.3 341.6 74.6 339.8 74 330 91
circle 330 91 2 fill=white
text 338 91 "R" left bold size=7.4
circle 295.4 31 2 fill=white
text 287.4 28 "Y" right bold size=7.4
circle 364.6 31 2 fill=white
text 372.6 28 "B" left bold size=7.4
text 330 7 "Run: delta" center bold size=7.6
text 362 59 "VL across each phase" left size=7
arrow 216 33 262 33 navy
text 239 38 "switch over" center size=7.2
:::

- **Start:** the winding is connected in **star**. The voltage across each phase is only V_{L}/√3.
- **Run:** when the motor has reached about 80% of its speed, the switch is moved to **delta**, and each phase gets the full voltage V_{L}.

**Line current**

Let Z be the impedance per phase at standstill.

In star: line current I_{Y} = (V_{L}/√3)/Z

In delta: line current I_{Δ} = √3 × V_{L}/Z

**I_{Y}/I_{Δ} = 1/3**

**Starting torque**

T ∝ V_{ph}², so T_{Y}/T_{Δ} = (1/√3)² = **1/3**

**T_{st}/T_{f} = (1/3)(I_{sc}/I_{f})² s_{f}**

So both the starting current and the starting torque fall to one-third of the DOL values.

**Advantages:** simple, cheap, no power loss in the starter. **Drawbacks:** the torque is low, so it suits only light loads at starting (fans, lathes, pumps); six leads are needed; and there is a jump of current at the moment of change over.

## Autotransformer and Rotor Resistance Starters :: Explain with diagrams (a) the autotransformer starter and (b) the rotor resistance starter for three-phase induction motors. [10 marks]

**(a) Autotransformer starter**

A three-phase star-connected autotransformer with taps (usually 50%, 65% and 80%) reduces the voltage given to the stator at starting.

:::fig Autotransformer starter (one phase shown)
type: draw
size: 460 108.4
circle 110 87 2 fill=white
text 105 84.4 "supply, VL" right size=7.2
pline 112 87 180 87
pline 180 87 180 83 180 83 177.5 82.5 175.7 81 175 79 175.7 77 177.5 75.5 180 75 180 75 177.5 74.5 175.7 73 175 71 175.7 69 177.5 67.5 180 67 180 67 177.5 66.5 175.7 65 175 63 175.7 61 177.5 59.5 180 59 180 59 177.5 58.5 175.7 57 175 55 175.7 53 177.5 51.5 180 51 180 51 177.5 50.5 175.7 49 175 47 175.7 45 177.5 43.5 180 43 180 43 177.5 42.5 175.7 41 175 39 175.7 37 177.5 35.5 180 35 180 35 177.5 34.5 175.7 33 175 31 175.7 29 177.5 27.5 180 27 180 27 177.5 26.5 175.7 25 175 23 175.7 21 177.5 19.5 180 19 180 19 177.5 18.5 175.7 17 175 15 175.7 13 177.5 11.5 180 11 180 7
pline 180 7 330 7
dot 180 47
pline 180 47 222 47
pline 222 47 233 47
pline 251 47 262 47
pline 233 47 250 55 thick
circle 233 47 1.6 fill=white
circle 251 47 1.6 fill=white
text 242 56.4 "start" center size=7.2
pline 262 47 302 47
pline 180 87 222 87
pline 222 87 233 87
pline 251 87 262 87
pline 233 87 250 95 thick
circle 233 87 1.6 fill=white
circle 251 87 1.6 fill=white
text 242 96.4 "run" center size=7.2
pline 262 87 290 87 290 47
dot 290 47
dot 180 87
circle 320 47 18 fill=blue
circle 320 47 11 fill=white
text 320 44.4 "IM" center bold size=7.2
pline 320 29 320 7
text 172 25 "x VL" right bold size=7.2
text 168 65 "taps" right size=7.2
:::

**Working**

1. At starting the switch is in the START position. The motor gets the reduced voltage xV_{L} from the tap.
2. When the motor reaches about 80% of its speed, the switch is moved to RUN. The autotransformer is cut out and the motor gets the full voltage.

**Current and torque:** if I_{sc} is the starting current at the full voltage,

Motor current = xI_{sc}

The transformer reduces the current on the supply side again by x:

**Supply current = x²I_{sc}**

T ∝ V², so the torque falls to x² of the DOL value:

**T_{st}/T_{f} = x²(I_{sc}/I_{f})² s_{f}**

It is the same as star–delta starting when x = 1/√3 = 0.58.

**Advantages:** the starting voltage can be chosen; it can be used for star and delta motors; there is little loss. **Drawbacks:** it is costly and large. It is used for motors above 20 hp.

**(b) Rotor resistance starter**

It is used only for **slip-ring** motors. The stator gets the full voltage. A variable star-connected resistance is put in the rotor circuit through the slip rings.

:::fig Rotor resistance starter for a slip-ring induction motor
type: draw
size: 460 101
circle 90 53 30 fill=blue
circle 90 53 18 fill=white
text 90 50 "rotor" center size=7
text 90 9 "Slip-ring motor" center bold size=7.4
pline 108 77 170 77
pline 170 77 185 77
pline 211 77 226 77
poly 185 73 211 73 211 81 185 81 thin fill=cream
dot 226 77
pline 226 77 241 77
pline 267 77 282 77
poly 241 73 267 73 267 81 241 81 thin fill=cream
dot 282 77
pline 282 77 297 77
pline 323 77 338 77
poly 297 73 323 73 323 81 297 81 thin fill=cream
dot 338 77
pline 338 77 364 77
pline 120 53 170 53
pline 170 53 185 53
pline 211 53 226 53
poly 185 49 211 49 211 57 185 57 thin fill=cream
dot 226 53
pline 226 53 241 53
pline 267 53 282 53
poly 241 49 267 49 267 57 241 57 thin fill=cream
dot 282 53
pline 282 53 297 53
pline 323 53 338 53
poly 297 49 323 49 323 57 297 57 thin fill=cream
dot 338 53
pline 338 53 364 53
pline 108 29 170 29
pline 170 29 185 29
pline 211 29 226 29
poly 185 25 211 25 211 33 185 33 thin fill=cream
dot 226 29
pline 226 29 241 29
pline 267 29 282 29
poly 241 25 267 25 267 33 241 33 thin fill=cream
dot 282 29
pline 282 29 297 29
pline 323 29 338 29
poly 297 25 323 25 323 33 297 33 thin fill=cream
dot 338 29
pline 338 29 364 29
pline 364 77 364 29
dot 364 53
line 226 83 226 23 hidden
line 282 83 282 23 hidden
line 338 83 338 23 hidden
text 226 89 "step 1" center size=7.2
text 282 89 "step 2" center size=7.2
text 338 89 "step 3" center size=7.2
text 368 50 "star point" left size=7.2
text 270 7 "the resistance is cut out step by step as the speed rises" center size=7.2
:::

**Working**

1. At starting the whole resistance is in the circuit.
2. As the speed rises, it is cut out step by step.
3. At normal speed the slip rings are short-circuited, and the brushes may be lifted.

**Effect:** the rotor current is I_{2} = E_{2}/√((R_{2} + R)² + X_{2}²), so the starting current **falls**. The power factor improves, and the starting torque **rises**. If R_{2} + R = X_{2}, the starting torque is equal to the maximum torque.

This is the only starter that reduces the current and increases the torque at the same time. So it is used when the motor starts on **full load**, as in cranes, hoists, lifts and compressors.

## Problem on Starters :: A 15 kW, 400 V, 50 Hz, 1440 rpm, delta-connected induction motor has a full-load current of 29 A. Its starting current on direct switching is 6 times the full-load value, and the full-load slip is 4%. Find the line current and the starting torque for (a) DOL, (b) star–delta, (c) an autotransformer that limits the supply current to 3 times the full-load value. [8 marks]

**Full-load torque**

T_{f} = 15 000/(2π × 1440/60) = 99.5 N·m

**(a) DOL starting**

I_{st} = 6 × 29 = **174 A**

T_{st}/T_{f} = (I_{sc}/I_{f})² s_{f} = 6² × 0.04 = 1.44

**T_{st} = 1.44 × 99.5 = 143 N·m**

**(b) Star–delta starting**

I_{st} = 174/3 = **58 A** (2 times the full-load current)

T_{st}/T_{f} = (1/3) × 6² × 0.04 = 0.48

**T_{st} = 0.48 × 99.5 = 47.7 N·m**

**(c) Autotransformer starting**

Supply current = x²I_{sc}

3I_{f} = x² × 6I_{f}, so x² = 0.5 and **x = 0.707** (a tap of 70.7%)

Supply current = 3 × 29 = **87 A**

Motor current = xI_{sc} = 0.707 × 174 = 123 A

T_{st}/T_{f} = x² × 6² × 0.04 = 0.5 × 1.44 = 0.72

**T_{st} = 0.72 × 99.5 = 71.6 N·m**

**Comparison**

| Starter | Supply current | Starting torque | Remark |
|---|---|---|---|
| DOL | 6 I_{f} | 1.44 T_{f} | Can start on full load, but the current is very large |
| Star–delta | 2 I_{f} | 0.48 T_{f} | Load must be less than half of full load |
| Autotransformer, 70.7% | 3 I_{f} | 0.72 T_{f} | Suits about 70% of full load |

To start on full load with a small current, a slip-ring motor with a rotor resistance starter is the right choice.

## V/f Speed Control :: Explain the speed control of a three-phase induction motor by varying the supply frequency. Why must the ratio V/f be kept constant? A 415 V, 50 Hz, 4-pole motor is run at 40 Hz. Find the voltage and the speed if the slip speed is 60 rpm. [8 marks]

The speed is N = N_{s}(1 − s) = (120f/P)(1 − s). So the speed can be changed smoothly by changing the frequency f.

**Why V/f must be constant**

The EMF per phase of the stator is

V ≈ E_{1} = 4.44K_{w}φfT, so the air-gap flux is **φ ∝ V/f**

- If f is reduced and V is not, the flux rises. The core **saturates**, the magnetising current becomes very large, and the losses and heating increase.
- If f is raised and V is not, the flux falls and the torque falls.

So V is changed in the same ratio as f. The flux and the maximum torque then stay nearly constant. This is called **V/f control**.

:::fig V/f control: drive and torque-speed curves
type: draw
size: 460 122
circle 20 73 2 fill=white
text 14 92 "AC supply" left size=7
pline 22 73 34 73
poly 34 59 78 59 78 87 34 87 thin fill=cream
text 56 70.4 "Rectifier" center size=7.2
line 78 80 118 80
line 78 66 118 66
pline 98 80 98 74.5
pline 98 71.5 98 66
pline 91 74.5 105 74.5 thick
pline 91 71.5 105 71.5 thick
text 98 91 "DC link" center size=7.2
poly 118 59 170 59 170 87 118 87 thin fill=pink
text 144 74.7 "PWM" center size=7.2
text 144 66.1 "inverter" center size=7.2
arrow 170 73 196 73 navy
circle 212 73 15 fill=blue
text 212 70.4 "IM" center bold size=7.4
poly 41 15 167 15 167 35 41 35 thin fill=cream
text 104 22.6 "V/f control: V is proportional to f" center size=6.6
arrow 144 35 144 59 red
arrow 272 27 440 27 navy
arrow 272 27 272 115 navy
pline 272.0 48.7 274.5 49.1 277.0 49.4 279.5 49.8 282.1 50.2 284.6 50.6 287.1 51 289.6 51.4 292.1 51.8 294.6 52.3 297.2 52.8 299.7 53.3 302.2 53.8 304.7 54.3 307.2 54.8 309.7 55.4 312.3 56 314.8 56.6 317.3 57.2 319.8 57.9 322.3 58.6 324.8 59.3 327.3 60 329.9 60.8 332.4 61.6 334.9 62.5 337.4 63.4 339.9 64.3 342.4 65.3 345.0 66.3 347.5 67.4 350.0 68.5 352.5 69.7 355.0 70.9 357.5 72.2 360.1 73.6 362.6 75 365.1 76.5 367.6 78 370.1 79.6 372.6 81.3 375.1 83 377.7 84.8 380.2 86.6 382.7 88.4 385.2 90.2 387.7 91.9 390.2 93.5 392.8 94.9 395.3 95.9 397.8 96.5 400.3 96.4 402.8 95.4 405.3 93.2 407.8 89.5 410.4 84 412.9 76.4 415.4 66.6 417.9 54.8 420.4 41.3 422.9 27 blue thick
pline 272.0 55 273.9 55.5 275.8 55.9 277.7 56.4 279.6 56.9 281.6 57.4 283.5 57.9 285.4 58.4 287.3 58.9 289.2 59.5 291.1 60 293.0 60.6 294.9 61.2 296.9 61.9 298.8 62.5 300.7 63.2 302.6 63.9 304.5 64.6 306.4 65.4 308.3 66.1 310.2 67 312.2 67.8 314.1 68.6 316.0 69.5 317.9 70.5 319.8 71.4 321.7 72.4 323.6 73.4 325.5 74.5 327.4 75.6 329.4 76.8 331.3 77.9 333.2 79.2 335.1 80.4 337.0 81.7 338.9 83 340.8 84.3 342.7 85.7 344.7 87.1 346.6 88.5 348.5 89.8 350.4 91.1 352.3 92.4 354.2 93.6 356.1 94.7 358.0 95.6 359.9 96.2 361.9 96.5 363.8 96.5 365.7 95.9 367.6 94.7 369.5 92.8 371.4 89.9 373.3 86 375.2 80.9 377.2 74.6 379.1 67 381.0 58.3 382.9 48.5 384.8 37.9 386.7 27 red thick
pline 272.0 67.4 273.3 67.9 274.5 68.5 275.8 69.1 277.0 69.7 278.3 70.3 279.5 70.9 280.8 71.6 282.1 72.2 283.3 72.9 284.6 73.6 285.8 74.3 287.1 75 288.4 75.7 289.6 76.5 290.9 77.2 292.1 78 293.4 78.8 294.6 79.6 295.9 80.4 297.2 81.3 298.4 82.1 299.7 83 300.9 83.9 302.2 84.8 303.4 85.7 304.7 86.6 306.0 87.5 307.2 88.4 308.5 89.3 309.7 90.2 311.0 91 312.3 91.9 313.5 92.7 314.8 93.5 316.0 94.2 317.3 94.9 318.5 95.4 319.8 95.9 321.1 96.3 322.3 96.5 323.6 96.6 324.8 96.4 326.1 96.1 327.3 95.4 328.6 94.5 329.9 93.2 331.1 91.6 332.4 89.5 333.6 87 334.9 84 336.2 80.5 337.4 76.4 338.7 71.8 339.9 66.6 341.2 60.9 342.4 54.8 343.7 48.2 345.0 41.3 346.2 34.2 347.5 27 gold thick
pline 272.0 61.8 426.0 61.8 hidden
text 420.9 16.4 "50 Hz" center size=7
text 386.7 16.4 "38 Hz" center size=7
text 347.5 16.4 "25 Hz" center size=7
text 287.1 65.2 "load" center size=7
text 277 110 "Torque" left size=7.4
text 352 7 "speed" center size=7.2
:::

**Drive**

1. The AC supply is changed to DC by a rectifier.
2. The DC link capacitor makes it smooth.
3. A PWM inverter changes the DC into three-phase AC with variable voltage and variable frequency (VVVF).

**Regions**

- **Below the rated frequency:** V/f is constant, so the flux is constant. It is a **constant torque** region. At very low frequency the voltage is raised a little to make up for the drop in the stator resistance.
- **Above the rated frequency:** the voltage cannot be raised above its rated value. The flux and the torque fall as f rises. It is a **constant power** region.

**Advantages:** smooth control over a wide range, both above and below normal speed; low slip and high efficiency; the motor can also be started softly with a low current. **Drawbacks:** the inverter is costly and its harmonics heat the motor.

**Problem**

V = 415 × 40/50 = **332 V**

N_{s} = 120 × 40/4 = 1200 rpm

N = 1200 − 60 = **1140 rpm** (slip 5%)

## Double Revolving Field Theory :: Explain the double revolving field theory. Show that a single-phase induction motor is not self-starting. [10 marks]

**Statement:** a pulsating flux (one that changes in value but not in direction) can be replaced by **two rotating fluxes**, each of half the maximum value, that turn at synchronous speed in **opposite directions**.

When a single-phase winding is supplied with AC, its flux is φ = φ_{m} cos ωt along a fixed axis at the angle θ = 0. At a point at the angle θ,

φ = φ_{m} cos ωt cos θ = (φ_{m}/2) cos(θ − ωt) + (φ_{m}/2) cos(θ + ωt)

- The first term is a flux φ_{m}/2 that rotates **forward** (φ_{f}).
- The second term is a flux φ_{m}/2 that rotates **backward** (φ_{b}).

:::fig Double revolving field theory: two rotating fields and their torques
type: draw
size: 460 130
circle 40 61 25 thin fill=blue
arrow 38.5 61 38.5 81 navy
arrow 41.5 61 41.5 81 gold
arrow 40 61 40 97 red
text 40 23 "t = 0" center bold size=7.2
circle 102 61 25 thin fill=blue
arrow 102 61 116.1 75.1 navy
arrow 102 61 87.9 75.1 gold
arrow 102 61 102 89.3 red
text 102 23 "45°" center bold size=7.2
circle 164 61 25 thin fill=blue
arrow 164 61 184 61 navy
arrow 164 61 144 61 gold
text 164 23 "90°" center bold size=7.2
text 102 7 "forward and backward fields, each half of the main flux" center size=7
pline 248.0 67 249.9 76.6 251.8 85.5 253.7 93.2 255.6 99.4 257.5 104 259.4 107.3 261.3 109.3 263.2 110.3 265.1 110.6 267.0 110.4 268.9 109.8 270.8 108.9 272.7 107.8 274.6 106.7 276.5 105.5 278.4 104.3 280.3 103.1 282.2 101.9 284.1 100.8 286.0 99.7 287.9 98.6 289.8 97.6 291.7 96.6 293.6 95.7 295.5 94.8 297.4 94 299.3 93.2 301.2 92.4 303.1 91.7 305.0 91 306.9 90.4 308.8 89.7 310.7 89.2 312.6 88.6 314.5 88 316.4 87.5 318.3 87 320.2 86.6 322.1 86.1 324.0 85.7 325.9 85.3 327.8 84.9 329.7 84.5 331.6 84.1 333.5 83.8 335.4 83.4 337.3 83.1 339.2 82.8 341.1 82.5 343.0 82.2 344.9 81.9 346.8 81.7 348.7 81.4 350.6 81.2 352.5 80.9 354.4 80.7 356.3 80.4 358.2 80.2 360.1 80 362.0 79.8 363.9 79.6 365.8 79.4 367.7 79.2 369.6 79 371.5 78.9 373.4 78.7 375.3 78.5 377.2 78.4 379.1 78.2 381.0 78 382.9 77.9 384.8 77.7 386.7 77.6 388.6 77.5 390.5 77.3 392.4 77.2 394.3 77.1 396.2 76.9 398.1 76.8 400.0 76.7 401.9 76.6 403.8 76.5 405.7 76.4 407.6 76.2 409.5 76.1 411.4 76 413.3 75.9 415.2 75.8 417.1 75.7 419.0 75.6 420.9 75.5 422.8 75.5 424.7 75.4 426.6 75.3 428.5 75.2 430.4 75.1 432.3 75 434.2 74.9 436.1 74.9 438.0 74.8 navy
pline 248.0 59.2 249.9 59.1 251.8 59.1 253.7 59 255.6 58.9 257.5 58.8 259.4 58.7 261.3 58.6 263.2 58.5 265.1 58.5 267.0 58.4 268.9 58.3 270.8 58.2 272.7 58.1 274.6 58 276.5 57.9 278.4 57.8 280.3 57.6 282.2 57.5 284.1 57.4 286.0 57.3 287.9 57.2 289.8 57.1 291.7 56.9 293.6 56.8 295.5 56.7 297.4 56.5 299.3 56.4 301.2 56.3 303.1 56.1 305.0 56 306.9 55.8 308.8 55.6 310.7 55.5 312.6 55.3 314.5 55.1 316.4 55 318.3 54.8 320.2 54.6 322.1 54.4 324.0 54.2 325.9 54 327.8 53.8 329.7 53.6 331.6 53.3 333.5 53.1 335.4 52.8 337.3 52.6 339.2 52.3 341.1 52.1 343.0 51.8 344.9 51.5 346.8 51.2 348.7 50.9 350.6 50.6 352.5 50.2 354.4 49.9 356.3 49.5 358.2 49.1 360.1 48.7 362.0 48.3 363.9 47.9 365.8 47.4 367.7 47 369.6 46.5 371.5 46 373.4 45.4 375.3 44.8 377.2 44.3 379.1 43.6 381.0 43 382.9 42.3 384.8 41.6 386.7 40.8 388.6 40 390.5 39.2 392.4 38.3 394.3 37.4 396.2 36.4 398.1 35.4 400.0 34.3 401.9 33.2 403.8 32.1 405.7 30.9 407.6 29.7 409.5 28.5 411.4 27.3 413.3 26.2 415.2 25.1 417.1 24.2 419.0 23.6 420.9 23.4 422.8 23.7 424.7 24.7 426.6 26.7 428.5 30 430.4 34.6 432.3 40.8 434.2 48.5 436.1 57.4 438.0 67 gold
pline 248.0 59.2 249.9 68.7 251.8 77.5 253.7 85.2 255.6 91.3 257.5 95.9 259.4 99 261.3 100.9 263.2 101.9 265.1 102.1 267.0 101.8 268.9 101 270.8 100.1 272.7 98.9 274.6 97.7 276.5 96.4 278.4 95 280.3 93.7 282.2 92.4 284.1 91.2 286.0 90 287.9 88.8 289.8 87.6 291.7 86.6 293.6 85.5 295.5 84.5 297.4 83.5 299.3 82.6 301.2 81.7 303.1 80.8 305.0 80 306.9 79.2 308.8 78.4 310.7 77.6 312.6 76.9 314.5 76.2 316.4 75.5 318.3 74.8 320.2 74.2 322.1 73.5 324.0 72.9 325.9 72.3 327.8 71.7 329.7 71.1 331.6 70.5 333.5 69.9 335.4 69.3 337.3 68.7 339.2 68.1 341.1 67.6 343.0 67 344.9 66.4 346.8 65.9 348.7 65.3 350.6 64.7 352.5 64.1 354.4 63.5 356.3 62.9 358.2 62.3 360.1 61.7 362.0 61.1 363.9 60.5 365.8 59.8 367.7 59.2 369.6 58.5 371.5 57.8 373.4 57.1 375.3 56.4 377.2 55.6 379.1 54.8 381.0 54 382.9 53.2 384.8 52.3 386.7 51.4 388.6 50.5 390.5 49.5 392.4 48.5 394.3 47.4 396.2 46.4 398.1 45.2 400.0 44 401.9 42.8 403.8 41.6 405.7 40.3 407.6 39 409.5 37.6 411.4 36.3 413.3 35.1 415.2 33.9 417.1 33 419.0 32.2 420.9 31.9 422.8 32.1 424.7 33.1 426.6 35 428.5 38.1 430.4 42.7 432.3 48.8 434.2 56.5 436.1 65.3 438.0 74.8 red thick
dot 343.0 67
text 348 70.4 "zero at s = 1" left bold size=7.5
text 286.5 111.2 "forward" left size=7
text 399.5 17.6 "backward" right size=7
text 371.2 41.3 "resultant" right size=7
text 253 118 "Torque" left size=7.4
line 248 67 444 67 thin
arrow 248 17 248 123 navy
text 248 7 "s = 0" center size=7.2
text 343 7 "s = 1" center size=7.2
text 438 7 "s = 2" center size=7.2
:::

**Check:** at t = 0 both are along the axis and the total is φ_{m}. After a quarter cycle they are opposite to each other and the total is zero. After half a cycle the total is −φ_{m}. This is the pulsating flux.

**Slip with each field**

If the rotor turns at the speed N in the forward direction,

Forward slip s_{f} = (N_{s} − N)/N_{s} = s

Backward slip s_{b} = (N_{s} + N)/N_{s} = **2 − s**

**Why it is not self-starting**

Each field produces its own torque, like a three-phase motor. The two torques act in opposite directions. At standstill s_{f} = s_{b} = 1, so the two torques are **equal and opposite** and the net torque is **zero**. The motor hums but does not start.

**If the rotor is given a push**

If it is turned in either direction, the slip with that field falls and its torque becomes larger than the other one. The net torque keeps the rotor turning in that direction. So a single-phase motor needs only an **auxiliary means of starting**. The backward field remains, and it causes extra copper loss, noise and a lower efficiency.

**Example:** a 4-pole, 50 Hz motor runs at 1440 rpm. N_{s} = 1500 rpm, s_{f} = 0.04 and s_{b} = 1.96. The rotor currents have frequencies 2 Hz and 98 Hz.

**Making it self-starting:** an auxiliary winding is placed at 90° to the main one, and its current is given a phase difference. Then a rotating field is produced, as in a two-phase motor.

## Split-Phase and Capacitor Motors :: Explain the construction and operation of (a) split-phase, (b) capacitor-start, and (c) capacitor-start capacitor-run induction motors. The main winding of a 230 V, 50 Hz motor is 4.5 + j3.7 Ω and the auxiliary winding is 9.5 + j3.5 Ω. Find the capacitor that makes the currents 90° apart at starting. [10 marks]

All these motors have a squirrel-cage rotor and **two stator windings** 90° apart in space: the main (running) winding and the auxiliary (starting) winding. The currents in them must have a phase difference α. The starting torque is T ∝ I_{m}I_{a} sin α.

:::fig Split-phase, capacitor-start and capacitor-start capacitor-run motors (S is the centrifugal switch)
type: draw
size: 460 103
circle 24 95 2 fill=white
circle 24 29 2 fill=white
pline 26 95 100 95
pline 26 29 100 29
pline 58 95 58 77 58 77 60.3 76.5 62.1 75.1 62.7 73.2 62.1 71.4 60.3 70 58 69.5 58 69.5 60.3 69 62.1 67.6 62.7 65.8 62.1 63.9 60.3 62.5 58 62 58 62 60.3 61.5 62.1 60.1 62.7 58.2 62.1 56.4 60.3 55 58 54.5 58 54.5 60.3 54 62.1 52.6 62.7 50.8 62.1 48.9 60.3 47.5 58 47 58 29
text 49 59.4 "main" right size=7.2
dot 58 95
dot 58 29
pline 100 69 100 63 100 63 102.2 62.5 103.8 61.2 104.4 59.5 103.8 57.8 102.2 56.5 100 56 100 56 102.2 55.5 103.8 54.2 104.4 52.5 103.8 50.8 102.2 49.5 100 49 100 49 102.2 48.5 103.8 47.2 104.4 45.5 103.8 43.8 102.2 42.5 100 42 100 42 102.2 41.5 103.8 40.2 104.4 38.5 103.8 36.8 102.2 35.5 100 35 100 29
text 110 46.4 "aux." left size=7.2
pline 100 95 100 89
pline 100 75 100 69
pline 100 89 108 76 thick
circle 100 89 1.6 fill=white
circle 100 75 1.6 fill=white
text 112 79.4 "S" left size=7.2
text 70 7 "(a) Split phase" center bold size=7.4
circle 168 95 2 fill=white
circle 168 29 2 fill=white
pline 170 95 244 95
pline 170 29 244 29
pline 202 95 202 77 202 77 204.3 76.5 206.1 75.1 206.7 73.2 206.1 71.4 204.3 70 202 69.5 202 69.5 204.3 69 206.1 67.6 206.7 65.8 206.1 63.9 204.3 62.5 202 62 202 62 204.3 61.5 206.1 60.1 206.7 58.2 206.1 56.4 204.3 55 202 54.5 202 54.5 204.3 54 206.1 52.6 206.7 50.8 206.1 48.9 204.3 47.5 202 47 202 29
text 193 59.4 "main" right size=7.2
dot 202 95
dot 202 29
pline 244 59 244 55 244 55 245.7 54.6 247 53.6 247.4 52.2 247 50.9 245.7 49.9 244 49.5 244 49.5 245.7 49.1 247 48.1 247.4 46.8 247 45.4 245.7 44.4 244 44 244 44 245.7 43.6 247 42.6 247.4 41.2 247 39.9 245.7 38.9 244 38.5 244 38.5 245.7 38.1 247 37.1 247.4 35.8 247 34.4 245.7 33.4 244 33 244 29
text 254 41.4 "aux." left size=7.2
pline 244 95 244 91
pline 244 79 244 75
pline 244 91 252 80 thick
circle 244 91 1.6 fill=white
circle 244 79 1.6 fill=white
text 256 82.4 "S" left size=7.2
pline 244 75 244 68.5
pline 244 65.5 244 59
pline 237 68.5 251 68.5 thick
pline 237 65.5 251 65.5 thick
text 256 64.4 "Cs" left size=7.2
text 214 7 "(b) Capacitor start" center bold size=7.4
circle 308 95 2 fill=white
circle 308 29 2 fill=white
pline 310 95 384 95
pline 310 29 384 29
pline 342 95 342 77 342 77 344.3 76.5 346.1 75.1 346.7 73.2 346.1 71.4 344.3 70 342 69.5 342 69.5 344.3 69 346.1 67.6 346.7 65.8 346.1 63.9 344.3 62.5 342 62 342 62 344.3 61.5 346.1 60.1 346.7 58.2 346.1 56.4 344.3 55 342 54.5 342 54.5 344.3 54 346.1 52.6 346.7 50.8 346.1 48.9 344.3 47.5 342 47 342 29
text 333 59.4 "main" right size=7.2
dot 342 95
dot 342 29
pline 384 59 384 55 384 55 385.7 54.6 387 53.6 387.4 52.2 387 50.9 385.7 49.9 384 49.5 384 49.5 385.7 49.1 387 48.1 387.4 46.8 387 45.4 385.7 44.4 384 44 384 44 385.7 43.6 387 42.6 387.4 41.2 387 39.9 385.7 38.9 384 38.5 384 38.5 385.7 38.1 387 37.1 387.4 35.8 387 34.4 385.7 33.4 384 33 384 29
text 394 41.4 "aux." left size=7.2
pline 384 95 384 89 372 89
pline 384 89 400 89
pline 372 89 372 75.5
pline 372 72.5 372 59
pline 365 75.5 379 75.5 thick
pline 365 72.5 379 72.5 thick
text 362 71.4 "Cr" right size=7.2
pline 400 89 400 86
pline 400 76 400 73
pline 400 86 408 77 thick
circle 400 86 1.6 fill=white
circle 400 76 1.6 fill=white
text 412 78.4 "S" left size=7.2
pline 400 73 400 67.5
pline 400 64.5 400 59
pline 393 67.5 407 67.5 thick
pline 393 64.5 407 64.5 thick
text 412 63.4 "Cs" left size=7.2
pline 372 59 400 59
text 354 7 "(c) Start and run capacitors" center bold size=7.4
:::

**(a) Split-phase motor**

- The main winding has a low R and a high X. The auxiliary winding is of thin wire, with a **high R** and a low X.
- So I_{a} is nearly in phase with V and I_{m} lags more. α is only about 30°.
- A **centrifugal switch S** cuts out the auxiliary winding at 70–80% of the speed.
- The starting torque is 1.5 to 2 times the full-load torque, with a high starting current. Uses: fans, blowers, small pumps.

**(b) Capacitor-start motor**

- An electrolytic capacitor C_{s} is in series with the auxiliary winding. I_{a} **leads** V, so α can be made nearly 90°.
- The switch cuts out both the capacitor and the winding after starting.
- The starting torque is high, 3 to 4.5 times the full-load torque. Uses: compressors, refrigerators, conveyors.

**(c) Capacitor-start capacitor-run motor**

- It has two capacitors. C_{s} is large and works for a short time. C_{r} is small (oil or paper type) and stays in the circuit.
- The motor runs like a two-phase motor. So it is quiet, with a better power factor and efficiency, and with a high starting torque. Uses: air conditioners, refrigerators, compressors.
- In a **permanent capacitor motor** one capacitor is always in the circuit and there is no switch. Its starting torque is low. It is used in ceiling fans.

**Problem**

Main winding: φ_{m} = tan^{−1}(3.7/4.5) = 39.4°, so I_{m} lags V by 39.4°.

I_{a} must lead V by 90° − 39.4° = 50.6°.

Net reactance of the auxiliary circuit: X_{C} − 3.5 = 9.5 tan 50.6° = 11.55 Ω

X_{C} = 15.05 Ω

**C = 1/(2π × 50 × 15.05) = 211 μF**

## Shaded Pole Motor and Comparison :: Explain the construction and operation of a shaded pole motor. Compare the single-phase motors with their applications. [9 marks]

**Construction**

The stator has **salient (projecting) poles** with a single-phase winding on them. Each pole has a slot at about one-third of its width. A thick copper ring, the **shading ring**, is fitted around the smaller part. This part is called the shaded part. The rotor is a squirrel cage.

:::fig Shaded pole motor
type: draw
size: 460 117
poly 40 7 260 7 260 111 40 111 40 7 thin fill=grey
poly 56 23 244 23 244 95 56 95 thin fill=white
poly 55 45 94 45 94 37 107 37 103.7 44.3 100.3 51.7 97 59 100.3 66.3 103.7 73.7 107 81 94 81 94 73 55 73 thin fill=cream
poly 68 41 80 41 80 77 68 77 thin fill=pink
line 92 69 104 69 thick red
line 92 82 104 82 thick red
poly 245 45 206 45 206 37 193 37 196.3 44.3 199.7 51.7 203 59 199.7 66.3 196.3 73.7 193 81 206 81 206 73 245 73 thin fill=cream
poly 232 41 220 41 220 77 232 77 thin fill=pink
line 208 49 196 49 thick red
line 208 36 196 36 thick red
circle 150 59 44 thin fill=blue
circle 150 59 6 thin fill=grey
text 150 75 "squirrel-cage" center size=7
text 150 39 "rotor" center size=7
pline 122.3 75 124.3 78 126.5 80.8 129.1 83.3 132 85.4 135 87.3 138.3 88.8 141.7 89.9 145.2 90.6 148.8 91 152.4 90.9 155.9 90.4 159.4 89.6 162.8 88.3 red
arrow 162.8 88.3 166 86.7 red
line 226 75 284 99 thin
text 287 96.4 "main winding on the pole" left size=7.2
line 200 41 284 61 thin
text 287 58.4 "copper shading ring on part of the pole" left size=7.2
line 180 51 284 81 thin
text 287 78.4 "cage rotor" left size=7.2
line 256 15 284 41 thin
text 287 38.4 "laminated stator core" left size=7.2
:::

**Operation**

The alternating flux of the pole induces a current in the shading ring. By Lenz's law this current opposes the change of flux in the shaded part.

1. **Flux rising quickly:** the ring current opposes the rise. The flux in the shaded part is weak, and most of the flux is in the **unshaded** part.
2. **Flux near its maximum:** the rate of change is nearly zero, so there is no ring current. The flux is even, and its axis is at the **centre** of the pole.
3. **Flux falling:** the ring current now tries to maintain the flux. The flux is stronger in the **shaded** part.

So the magnetic axis **shifts** across the pole from the unshaded to the shaded part. This acts like a weak rotating field. It gives a small starting torque and the rotor turns towards the shaded part.

**Merits:** very simple, cheap and strong; no switch and no capacitor. **Demerits:** low starting torque, very low efficiency (5 to 30%) and low power factor; the direction cannot be reversed. It is made up to about 50 W.

**Comparison**

| Motor | Starting torque (times full load) | Power factor | Rating | Applications |
|---|---|---|---|---|
| Split phase | 1.5–2 | 0.55–0.65 | 40–250 W | Fans, blowers, washing machines |
| Capacitor start | 3–4.5 | 0.65 | 100 W–1 kW | Pumps, compressors, conveyors |
| Permanent capacitor | 0.5–1 | 0.8–0.95 | 20–200 W | Ceiling fans, room coolers |
| Start and run capacitors | 2–3 | 0.8–0.95 | 100 W–2 kW | Air conditioners, refrigerators |
| Shaded pole | 0.4–0.5 | 0.4–0.6 | Up to 50 W | Table fans, hair dryers, toys, record players |

# Module 5: Synchronous Motor and Other Motors

## Principle of Synchronous Motor :: Explain the principle of operation of a synchronous motor. Why is it not self-starting? Describe the methods of starting. [9 marks]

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

## Phasor Diagrams and Torque Angle :: Draw the phasor diagrams of a synchronous motor at lagging, unity and leading power factors. Define the torque angle and derive the power equation. A 400 V, star-connected, 4-pole, 50 Hz motor has X_{s} = 4 Ω per phase and an excitation EMF of 250 V per phase. Find the torque angle for 20 kW and the maximum power and torque. [10 marks]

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

**Problem**

V = 400/√3 = 230.9 V, P_{max} = 3 × 230.9 × 250/4 = **43.3 kW**

sin δ = 20/43.3 = 0.462, so **δ = 27.5° electrical** (13.75° mechanical for 4 poles)

ω_{s} = 2π × 1500/60 = 157.1 rad/s

Torque at 20 kW = 20 000/157.1 = 127 N·m

**Maximum torque = 43 300/157.1 = 276 N·m**

## Effect of Load and Excitation, V Curves :: Explain the effect of a change of load at constant excitation, and of a change of excitation at constant load, on a synchronous motor. Draw the V curves and inverted V curves. [12 marks]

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

## Synchronous Condenser :: What is a synchronous condenser? Explain how it improves the power factor and give its advantages. A factory takes 600 kW at 0.7 lagging. Find the kVAR of the condenser that raises the power factor to 0.95 lagging. [8 marks]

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

**Problem**

cos φ_{1} = 0.7, tan φ_{1} = 1.0202, so Q_{1} = 600 × 1.0202 = 612.1 kVAR

cos φ_{2} = 0.95, tan φ_{2} = 0.3287, so Q_{2} = 600 × 0.3287 = 197.2 kVAR

**Q_{c} = 612.1 − 197.2 = 415 kVAR** (losses of the condenser neglected)

The supply falls from 600/0.7 = 857 kVA to 600/0.95 = **632 kVA**, a drop of 26%.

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

## Universal Motor and AC Servomotor :: Explain the construction and operation of (a) the universal motor and (b) the AC servomotor. Give their applications. [10 marks]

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

## Linear Induction Motor and PMSM :: Explain the construction, operation and applications of (a) the linear induction motor and (b) the permanent magnet synchronous motor. [10 marks]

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

## Switched Reluctance and BLDC Motors :: Explain the construction, operation and applications of (a) the switched reluctance motor and (b) the brushless DC motor. [10 marks]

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
