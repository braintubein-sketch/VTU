---
code: BEE401
subject: Electric Motors
scheme: VTU 2022 Scheme
module: 4
title: Starting and Speed Control, Single-Phase Induction Motor
syllabus: Necessity of starter, direct on line, star-delta and autotransformer starting, rotor resistance starting, speed control by frequency. Single-phase induction motor: double revolving field theory and principle of operation, construction and operation of split-phase, capacitor start and capacitor run and shaded pole motors, comparison of single-phase motors and applications. (Texts: D. P. Kothari and I. J. Nagrath, Electric Machines; Ashfaq Husain, Electric Machines)
---

# 4.1 Starting of Three-Phase Induction Motors

## 4.1.1 Necessity of a starter and DOL starting

**Necessity of a starter**

At starting s = 1, so the rotor EMF is maximum and the rotor is like a short-circuited secondary. The motor takes **5 to 7 times** the full-load current at a low power factor. This causes a large voltage drop in the supply line, which disturbs other loads, and it heats the windings. A starter reduces the starting current. It also gives **no-volt** and **overload** protection.

**Direct on line (DOL) starting**

The full supply voltage is applied through a contactor with an overload relay. It is used for small motors, up to about 5 hp (3.7 kW).

The torque is T ∝ I_{2}²R_{2}/s. At starting s = 1 and at full load s = s_{f}, so

**T_{st}/T_{f} = (I_{st}/I_{f})² s_{f}** = (I_{sc}/I_{f})² s_{f}

:::fig Direct on line starter
type: draw
size: 460 143.4
line 100 126 100 106 navy
pline 100 106 100 105
pline 100 87 100 86
pline 100 105 108 88 thick
circle 100 105 1.6 fill=white
circle 100 87 1.6 fill=white
line 100 86 100 68 navy
poly 95.5 56 104.5 56 104.5 68 95.5 68 thin fill=cream
pline 100.0 56 100.0 44 109.9 38
line 122 126 122 106 navy
pline 122 106 122 105
pline 122 87 122 86
pline 122 105 130 88 thick
circle 122 105 1.6 fill=white
circle 122 87 1.6 fill=white
line 122 86 122 68 navy
poly 117.5 56 126.5 56 126.5 68 117.5 68 thin fill=cream
pline 122.0 56 122.0 44 122.0 38
line 144 126 144 106 navy
pline 144 106 144 105
pline 144 87 144 86
pline 144 105 152 88 thick
circle 144 105 1.6 fill=white
circle 144 87 1.6 fill=white
line 144 86 144 68 navy
poly 139.5 56 148.5 56 148.5 68 139.5 68 thin fill=cream
pline 144.0 56 144.0 44 134.1 38
text 88 121.4 "R Y B" right bold size=7
text 88 93.4 "main contacts" right size=7
text 88 59.4 "overload relay" right size=7
circle 122 24 17 fill=blue
text 122 21.3 "M" center bold size=7.6
pline 144.0 118 250.0 118
pline 250 118 258 118
pline 276 118 284 118
pline 258 118 275 118 thick
circle 258 118 1.6 fill=white
circle 276 118 1.6 fill=white
text 267 127.4 "STOP" center bold size=7
pline 284.0 118 300.0 118
pline 300 118 308 118
pline 326 118 334 118
pline 308 118 325 126 thick
circle 308 118 1.6 fill=white
circle 326 118 1.6 fill=white
text 317 131.4 "START" center bold size=7
pline 300.0 118 300.0 96
pline 300 96 308 96
pline 326 96 334 96
pline 308 96 325 104 thick
circle 308 96 1.6 fill=white
circle 326 96 1.6 fill=white
pline 334.0 96 334.0 118 366.0 118 366.0 96
text 317 83.4 "auxiliary contact" center size=6.8
pline 366 96 366 94 366 94 368.2 93.5 369.8 92.2 370.4 90.5 369.8 88.8 368.2 87.5 366 87 366 87 368.2 86.5 369.8 85.2 370.4 83.5 369.8 81.8 368.2 80.5 366 80 366 80 368.2 79.5 369.8 78.2 370.4 76.5 369.8 74.8 368.2 73.5 366 73 366 73 368.2 72.5 369.8 71.2 370.4 69.5 369.8 67.8 368.2 66.5 366 66 366 64
text 376 77.4 "contactor coil" left size=7
pline 366.0 64 366.0 50
pline 366 50 366 49
pline 366 31 366 30
pline 366 49 366 32 thick
circle 366 49 1.6 fill=white
circle 366 31 1.6 fill=white
text 376 37.4 "OLR contact" left size=7
pline 366.0 30 366.0 18 190.0 18 190.0 112 122.0 112
dot 144 118
dot 122 112
dot 300 118
dot 334 118
:::

**Direct on line starter.** When the START button is pressed, the coil of the contactor is energised. It closes the three main contacts, and the motor gets the full voltage. A small auxiliary contact across the START button keeps the coil energised when the button is released. The STOP button breaks the coil circuit.

- **Overload relay (OLR):** if the current stays too large, a bimetal strip bends and opens the coil circuit.
- **No-volt protection:** if the supply fails, the contactor opens. The motor does not start again by itself when the supply returns.

DOL starting is simple and cheap and gives the full starting torque. The current is 5 to 7 times the rated value, so it is used only for small motors.

## 4.1.2 Star–delta starter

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

## 4.1.3 Autotransformer and rotor resistance starters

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

### Example 1: Problem on Starters

**Question.** A 15 kW, 400 V, 50 Hz, 1440 rpm, delta-connected induction motor has a full-load current of 29 A. Its starting current on direct switching is 6 times the full-load value, and the full-load slip is 4%. Find the line current and the starting torque for (a) DOL, (b) star–delta, (c) an autotransformer that limits the supply current to 3 times the full-load value.

**Solution.**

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

:::note Example 2 (Tapping of an autotransformer)
**Question.** The short-circuit current of a motor is 6 times its full-load current and the full-load slip is 4%. Find the tapping of the autotransformer that gives half the full-load torque at starting, and the supply current.

**Solution.** T_{st}/T_{f} = x²(I_{sc}/I_{f})²s_{f}

0.5 = x² × 36 × 0.04, so x² = 0.347 and **x = 0.589 (59% tapping)**

Supply current = x²I_{sc} = 0.347 × 6I_{f} = **2.08 times the full-load current**
:::

:::fig Starting current and torque: DOL and star–delta
type: draw
size: 460 122
arrow 70 17 218 17 navy
arrow 70 17 70 115 navy
pline 70.0 96.4 72.7 96.4 75.5 96.4 78.2 96.4 81.0 96.4 83.7 96.4 86.5 96.4 89.2 96.4 92.0 96.4 94.7 96.4 97.5 96.4 100.2 96.4 102.9 96.4 105.7 96.4 108.4 96.4 111.2 96.4 113.9 96.4 116.7 96.4 119.4 96.4 122.2 96.4 124.9 96.4 127.6 96.4 130.4 96.4 133.1 96.4 135.9 96.4 138.6 96.3 141.4 96.3 144.1 96.3 146.9 96.2 149.6 96.1 152.4 96 155.1 95.9 157.8 95.7 160.6 95.5 163.3 95.2 166.1 94.8 168.8 94.3 171.6 93.7 174.3 93 177.1 92 179.8 90.9 182.5 89.5 185.3 87.7 188.0 85.4 190.8 82.7 193.5 79.2 196.3 74.7 199.0 68.9 201.8 61 204.5 49.4 207.3 22.3 navy thick
pline 70.0 43.5 72.7 43.5 75.5 43.5 78.2 43.5 81.0 43.5 83.7 43.5 86.5 43.5 89.2 43.5 92.0 43.5 94.7 43.5 97.5 43.5 100.2 43.5 102.9 43.5 105.7 43.5 108.4 43.5 111.2 43.5 113.9 43.5 116.7 43.5 119.4 43.5 122.2 43.5 124.9 43.5 127.6 43.5 130.4 43.5 133.1 43.5 135.9 43.5 138.6 43.4 141.4 43.4 144.1 43.4 146.9 43.4 149.6 43.4 152.4 43.3 155.1 43.3 157.8 43.2 160.6 43.2 163.3 43.1 166.1 42.9 168.8 42.8 171.6 42.6 174.3 42.3 177.1 42 179.8 41.6 179.8 90.9 182.5 89.5 185.3 87.7 188.0 85.4 190.8 82.7 193.5 79.2 196.3 74.7 199.0 68.9 201.8 61 204.5 49.4 207.3 22.3 red thick
text 111.2 98.8 "DOL" center size=7
text 111.2 45.9 "star" center size=7
text 174.8 62 "change over" right size=7
text 216 7 "speed" right size=7.4
text 75 110 "I / I_{f}" left size=7.4
arrow 290 17 438 17 navy
arrow 290 17 290 115 navy
pline 290.0 50.7 292.3 51.2 294.6 51.8 296.9 52.3 299.2 52.9 301.4 53.5 303.7 54.1 306.0 54.7 308.3 55.3 310.6 56 312.9 56.7 315.2 57.4 317.5 58.1 319.7 58.8 322.0 59.6 324.3 60.4 326.6 61.2 328.9 62.1 331.2 63 333.5 63.9 335.8 64.8 338.0 65.8 340.3 66.8 342.6 67.9 344.9 68.9 347.2 70.1 349.5 71.2 351.8 72.4 354.1 73.7 356.3 74.9 358.6 76.2 360.9 77.6 363.2 79 365.5 80.4 367.8 81.9 370.1 83.4 372.4 84.9 374.6 86.4 376.9 87.9 379.2 89.4 381.5 90.9 383.8 92.3 386.1 93.6 388.4 94.9 390.7 95.9 392.9 96.7 395.2 97.2 397.5 97.3 399.8 97 402.1 96 404.4 94.4 406.7 91.8 409.0 88.2 411.2 83.5 413.5 77.5 415.8 70.2 418.1 61.6 420.4 51.7 422.7 40.8 425.0 29.1 427.3 17 navy thick
pline 290.0 28.2 292.3 28.4 294.6 28.6 296.9 28.8 299.2 29 301.4 29.2 303.7 29.4 306.0 29.6 308.3 29.8 310.6 30 312.9 30.2 315.2 30.5 317.5 30.7 319.7 30.9 322.0 31.2 324.3 31.5 326.6 31.7 328.9 32 331.2 32.3 333.5 32.6 335.8 32.9 338.0 33.3 340.3 33.6 342.6 34 344.9 34.3 347.2 34.7 349.5 35.1 351.8 35.5 354.1 35.9 356.3 36.3 358.6 36.7 360.9 37.2 363.2 37.7 365.5 38.1 367.8 38.6 370.1 39.1 372.4 39.6 374.6 40.1 376.9 40.6 379.2 41.1 381.5 41.6 383.8 42.1 386.1 42.5 388.4 43 390.7 43.3 392.9 43.6 395.2 43.7 397.5 43.8 399.8 43.7 399.8 97 402.1 96 404.4 94.4 406.7 91.8 409.0 88.2 411.2 83.5 413.5 77.5 415.8 70.2 418.1 61.6 420.4 51.7 422.7 40.8 425.0 29.1 427.3 17 red thick
text 338 82.7 "DOL" right size=7
text 338 39.1 "star" center size=7
text 436 7 "speed" right size=7.4
text 295 110 "T" left size=7.4
:::

# 4.2 Speed Control

N = N_{s}(1 − s) = (120f/P)(1 − s). So the speed can be changed through f, P or s.

| Method | How it works | Remark |
|---|---|---|
| Supply frequency (V/f) | N_{s} is changed by an inverter | Best method; wide range, high efficiency |
| Number of poles | The stator winding is reconnected, for example 4 and 8 poles | Only two or a few fixed speeds; cage motors |
| Supply voltage | T ∝ V², so the slip changes | Small range; small fans |
| Rotor resistance | The slip increases for the same torque | Slip-ring motors only; energy is lost in the resistance |

## 4.2.1 Speed control by frequency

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

### Example 3: V/f control

**Question.** A 415 V, 50 Hz, 4-pole motor is run at 40 Hz with V/f constant. Find the voltage and the speed if the slip speed is 60 rpm.

**Solution.**

V = 415 × 40/50 = **332 V**

N_{s} = 120 × 40/4 = 1200 rpm

N = 1200 − 60 = **1140 rpm** (slip 5%)

:::note Example 4 (Speed control by rotor resistance)
**Question.** A 4-pole, 50 Hz slip-ring motor has R_{2} = 0.05 Ω per phase and runs at a slip of 3%. Find the resistance to be added in each rotor phase to run at 1200 rpm with the same torque.

**Solution.** New slip = (1500 − 1200)/1500 = 0.2

For the same torque R_{2}/s must stay the same: 0.05/0.03 = (0.05 + R)/0.2

**R = 0.283 Ω**. Now 20% of the rotor input is lost as heat, against 3% before. This method wastes energy.
:::

# 4.3 Single-Phase Induction Motor

Homes and shops have only a single-phase supply. Most motors below 1 kW, in fans, pumps, mixers and refrigerators, are single-phase induction motors. They have a squirrel-cage rotor and a stator with a main winding and, usually, an auxiliary winding.

## 4.3.1 Double revolving field theory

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

:::note Example 5 (Forward and backward slip)
**Question.** A 4-pole, 50 Hz single-phase motor runs at 1420 rpm. Find the slip and the rotor frequency for the forward and the backward field.

**Solution.** N_{s} = 1500 rpm. Forward slip s = 80/1500 = **0.0533**, and the frequency = 0.0533 × 50 = **2.67 Hz**

Backward slip = 2 − s = **1.947**, and the frequency = 1.947 × 50 = **97.3 Hz**

The backward field induces a high-frequency current in the rotor, which causes extra loss, noise and a small torque in the wrong direction.
:::

# 4.4 Types of Single-Phase Motors

## 4.4.1 Split-phase and capacitor motors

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

### Example 6: Starting capacitor

**Question.** The main winding of a 230 V, 50 Hz motor is 4.5 + j3.7 Ω and the auxiliary winding is 9.5 + j3.5 Ω. Find the capacitor that makes the currents 90° apart at starting.

**Solution.**

Main winding: φ_{m} = tan^{−1}(3.7/4.5) = 39.4°, so I_{m} lags V by 39.4°.

I_{a} must lead V by 90° − 39.4° = 50.6°.

Net reactance of the auxiliary circuit: X_{C} − 3.5 = 9.5 tan 50.6° = 11.55 Ω

X_{C} = 15.05 Ω

**C = 1/(2π × 50 × 15.05) = 211 μF**

**Direction of rotation.** To reverse a split-phase or capacitor motor, interchange the two ends of either the main or the auxiliary winding, not of both.

:::fig Torque–speed curves of single-phase motors
type: draw
size: 460 124
arrow 120 17 358 17 navy
arrow 120 17 120 117 navy
pline 120.0 17 123.5 17.5 127.0 18.1 130.5 18.6 133.9 19.2 137.4 19.7 140.9 20.3 144.4 20.9 147.9 21.4 151.4 22 154.8 22.6 158.3 23.1 161.8 23.7 165.3 24.3 168.8 25 172.3 25.6 175.8 26.2 179.2 26.9 182.7 27.5 186.2 28.2 189.7 28.9 193.2 29.6 196.7 30.3 200.2 31.1 203.6 31.9 207.1 32.7 210.6 33.5 214.1 34.3 217.6 35.2 221.1 36.1 224.5 37 228.0 38 231.5 39 235.0 40 238.5 41.1 242.0 42.2 245.5 43.3 248.9 44.5 252.4 45.6 255.9 46.9 259.4 48.1 262.9 49.4 266.4 50.6 269.8 51.9 273.3 53.1 276.8 54.2 280.3 55.2 283.8 56.1 287.3 56.8 290.8 57.1 294.2 57.1 297.7 56.5 301.2 55.2 304.7 53.1 308.2 50 311.7 45.8 315.2 40.3 318.6 33.6 322.1 25.8 325.6 17.2 329.1 17 navy thick
pline 120.0 91.1 122.8 91.6 125.6 92 128.4 92.5 131.2 92.9 133.9 93.4 136.7 93.8 139.5 94.3 142.3 94.7 145.1 95.2 147.9 95.6 150.7 96 153.5 96.4 156.2 96.8 159.0 97.2 161.8 97.6 164.6 98 167.4 98.3 170.2 98.7 173.0 99 175.8 99.4 178.5 99.7 181.3 100 184.1 100.3 186.9 100.5 189.7 100.8 192.5 101 195.3 101.3 198.1 101.5 200.8 101.7 203.6 101.8 206.4 102 209.2 102.1 212.0 102.3 214.8 102.4 217.6 102.4 220.4 102.5 223.2 102.6 225.9 102.6 228.7 102.6 231.5 102.6 234.3 102.6 237.1 102.5 239.9 102.5 242.7 102.4 245.5 102.3 248.2 102.2 251.0 102.1 253.8 101.9 256.6 101.8 259.4 101.6 262.2 101.4 265.0 101.2 267.8 100.9 270.5 100.7 273.3 100.4 276.1 100.1 red thick
pline 120.0 54.1 122.8 54.6 125.6 55.1 128.4 55.6 131.2 56.2 133.9 56.7 136.7 57.2 139.5 57.7 142.3 58.3 145.1 58.8 147.9 59.3 150.7 59.8 153.5 60.3 156.2 60.7 159.0 61.2 161.8 61.7 164.6 62.1 167.4 62.6 170.2 63 173.0 63.4 175.8 63.9 178.5 64.3 181.3 64.6 184.1 65 186.9 65.4 189.7 65.7 192.5 66.1 195.3 66.4 198.1 66.7 200.8 67 203.6 67.3 206.4 67.5 209.2 67.8 212.0 68 214.8 68.2 217.6 68.4 220.4 68.6 223.2 68.8 225.9 68.9 228.7 69 231.5 69.1 234.3 69.2 237.1 69.3 239.9 69.3 242.7 69.4 245.5 69.4 248.2 69.4 251.0 69.4 253.8 69.3 256.6 69.3 259.4 69.2 262.2 69.1 265.0 69 267.8 68.8 270.5 68.7 273.3 68.5 276.1 68.3 blue thick
pline 120.0 27.7 123.5 28 127.0 28.2 130.5 28.5 133.9 28.7 137.4 28.9 140.9 29.2 144.4 29.4 147.9 29.7 151.4 29.9 154.8 30.1 158.3 30.4 161.8 30.6 165.3 30.9 168.8 31.1 172.3 31.4 175.8 31.6 179.2 31.8 182.7 32.1 186.2 32.3 189.7 32.6 193.2 32.8 196.7 33 200.2 33.3 203.6 33.5 207.1 33.8 210.6 34 214.1 34.3 217.6 34.5 221.1 34.7 224.5 35 228.0 35.2 231.5 35.5 235.0 35.7 238.5 35.9 242.0 36.2 245.5 36.4 248.9 36.6 252.4 36.9 255.9 37.1 259.4 37.3 262.9 37.5 266.4 37.7 269.8 37.9 273.3 38.1 276.8 38.2 280.3 38.3 283.8 38.4 287.3 38.3 290.8 38.2 294.2 38 297.7 37.7 301.2 37.1 304.7 36.4 308.2 35.3 311.7 33.9 315.2 32 318.6 29.6 322.1 26.3 325.6 22.2 329.1 17 hidden
text 114 89.8 "capacitor start" right size=7
text 114 52.7 "split phase" right size=7
text 114 25.1 "shaded pole" right size=7
text 284.9 102.2 "switch opens" left size=7
text 335.1 43.4 "main winding only" left size=7
text 356 7 "speed" right size=7.4
text 125 112 "T / T_{f}" left size=7.4
:::

## 4.4.2 Shaded pole motor and comparison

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

:::note Common mistakes in this module
- Using √3 in place of 3 for star–delta starting. Both the line current and the torque become one-third of the DOL values.
- Taking the supply current of an autotransformer starter as xI_{sc}. The motor current is xI_{sc}; the supply current is x²I_{sc}.
- Reducing the frequency without reducing the voltage. The core then saturates.
- Saying that a single-phase motor has no torque at any speed. It has no torque only at standstill.
- Leaving the starting capacitor in the circuit. It is made for a few seconds only and is cut out by the centrifugal switch.
:::

# 4.5 Practice (with answers)

:::panel
1. A motor takes 150 A with DOL starting. Find the line current with a star–delta starter. **Answer:** 50 A
2. The DOL starting torque is 90 N·m. Find it with a 60% autotransformer tapping. **Answer:** 32.4 N·m
3. Find the voltage at 30 Hz for a 400 V, 50 Hz motor with V/f constant. **Answer:** 240 V
4. A 6-pole motor is fed at 40 Hz and has a slip of 5%. Find the speed. **Answer:** 760 rpm
5. The forward slip of a single-phase motor is 0.04. Find the backward slip. **Answer:** 1.96
6. Which single-phase motor would you use for (a) a table fan, (b) a compressor? **Answer:** (a) shaded pole or permanent capacitor, (b) capacitor start
:::

# Quick Revision

:::panel
- Starting current is 5 to 7 times the full-load value, because the rotor EMF is greatest at standstill (s = 1).
- DOL: full current and torque. Star–delta: one-third of both. Autotransformer: x² times both.
- Rotor resistance starter: less current and more torque; slip-ring motors only.
- V/f constant keeps the flux constant. Above the rated frequency the voltage stays constant and the torque falls.
- Double revolving field: two fields of φ_{m}/2 in opposite directions, slips s and 2 − s.
- Capacitor-start: highest starting torque. Shaded pole: cheapest, lowest torque.
:::

# 4.6 Important Exam Questions

:::panel
1. Why is a starter necessary for a three-phase induction motor? Explain the star–delta starter.
2. Explain the autotransformer starter and the rotor resistance starter.
3. Compare the starting current and torque for DOL, star–delta and autotransformer starting.
4. Explain V/f control of an induction motor.
5. Explain the double revolving field theory. Why is a single-phase motor not self-starting?
6. Explain the split-phase, capacitor-start and capacitor-run motors.
7. Explain the shaded pole motor. Compare the single-phase motors and give their applications.
:::
