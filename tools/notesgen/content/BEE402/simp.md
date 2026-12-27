---
code: BEE402
subject: Transmission and Distribution
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Transmission and Distribution, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the derivation step by step, the figure or phasor diagram and a worked problem where one is usually asked. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other numbers.
---

# Module 1: Power System, Overhead Lines and Insulators

## Structure of the Power System :: With a neat single line diagram, explain the structure of an electric power system. Define feeder, distributor and service main. What are the advantages of interconnection? [8 marks]

An electric power system has three main parts: **generation, transmission and distribution**.

:::fig Single line diagram of a power system
type: draw
size: 460 101.6
circle 22 70 11 fill=blue
text 22 67.3 "G" center bold size=7.6
line 33 70 50 70 navy
circle 55.6 70 8 fill=white
circle 64.4 70 8
line 72 70 142 70 red thick
circle 149.6 70 8 fill=white
circle 158.4 70 8
line 166 70 230 70 thick
circle 237.6 70 8 fill=white
circle 246.4 70 8
line 254 70 330 70 navy
circle 337.6 70 8 fill=white
circle 346.4 70 8
line 354 70 384 70 navy
poly 385 58 443 58 443 82 385 82 thin fill=green
text 414 67.5 "consumers" center size=7
text 22 47.6 "generating" center size=6.8
text 22 39.6 "station" center size=6.8
text 22 89.5 "11–25 kV" center bold size=7
text 60 89.6 "step-up" center size=6.8
text 108 87.7 "220 or" center bold size=7
text 108 79.3 "400 kV" center bold size=7
text 108 53.6 "primary" center size=6.8
text 108 45.6 "transmission" center size=6.8
text 154 47.6 "receiving" center size=6.8
text 154 39.6 "station" center size=6.8
text 198 87.7 "66 or" center bold size=7
text 198 79.3 "33 kV" center bold size=7
text 198 53.6 "secondary" center size=6.8
text 198 45.6 "transmission" center size=6.8
text 241 43.6 "substation" center size=6.8
text 292 79.5 "11 kV" center bold size=7
text 287 53.6 "primary" center size=6.8
text 287 45.6 "distribution" center size=6.8
text 342 47.6 "distribution" center size=6.8
text 342 39.6 "transformer" center size=6.8
text 367 87.7 "400/" center bold size=7
text 367 79.3 "230 V" center bold size=7
text 414 49.6 "secondary" center size=6.8
text 414 41.6 "distribution" center size=6.8
dot 312 70
arrow 312 70 312 26 navy
poly 281 7 343 7 343 25 281 25 thin fill=green
text 312 13.6 "large consumers" center size=6.6
:::

**Generation**

Three-phase power is generated at 11 to 25 kV in thermal, hydro and nuclear stations. A step-up transformer raises it to 132, 220, 400 or 765 kV for transmission.

**Primary transmission**

The power is carried over long distances by three-phase, three-wire overhead lines at 132 kV and above, up to a receiving station near the load centre.

**Secondary transmission**

The receiving station steps the voltage down to 33 or 66 kV. Lines at this voltage feed the substations around the city.

**Primary distribution**

At the substations the voltage is reduced to 11 kV. The 11 kV lines run along the main roads. Large consumers are supplied directly at 11 kV.

**Secondary distribution**

Distribution transformers reduce 11 kV to 400 V, three-phase, four-wire. Motors are connected across the lines (400 V) and lamps between a line and the neutral (230 V).

**Parts of a distribution system**

| Part | Meaning | Designed on the basis of |
|---|---|---|
| Feeder | Conductor that joins the substation to the area to be supplied. No tappings are taken, so its current is the same throughout | Current-carrying capacity |
| Distributor | Conductor from which tappings are taken for the consumers. Its current changes along its length | Voltage drop (within ±6% at the consumer) |
| Service main | Small cable that joins the distributor to the consumer's meter | Load of the consumer |

**Interconnection**

When several generating stations are connected in parallel, the network is called a **grid**. Its advantages are:

1. Peak loads can be exchanged between areas.
2. Old, less efficient plants can be used for the peaks only.
3. The most economical stations supply the base load.
4. The diversity factor of the whole system improves.
5. The reserve plant needed at each station is smaller.
6. Supply continues when one station fails, so the reliability is higher.

## Advantages of High Voltage Transmission :: Explain the advantages of high voltage transmission. Prove that the conductor volume varies inversely as the square of the voltage. Compare HVAC, EHVAC, UHVAC and HVDC. 50 MW at 0.8 power factor is sent over 100 km with a loss of 10%. Compare the conductor volume at 132 kV and 220 kV (ρ = 2.85 × 10^{−8} Ω·m). [10 marks]

Let P be the power sent, V the line voltage, cos φ the power factor, l the length, a the area of each conductor and ρ the resistivity.

**1. Smaller volume of conductor**

Current I = P/(√3 V cos φ), and resistance R = ρl/a

Loss W = 3I²R = P²ρl/(V² cos² φ a)

So a = P²ρl/(W V² cos² φ)

**Volume of three conductors = 3al = 3P²ρl²/(W V² cos² φ)**

For the same power, distance and loss, the volume is inversely proportional to **V² cos² φ**.

**2. Higher efficiency**

With a constant current density J, a = I/J and W = 3I²R = 3IJρl = √3 PJρl/(V cos φ)

**Efficiency = P/(P + W) ≈ 1 − √3 Jρl/(V cos φ)**, which rises with V.

**3. Smaller percentage voltage drop**

Drop per phase = IR = Jρl, which is constant. As a percentage of a higher voltage it is smaller.

**4.** A line can carry more power, since the power limit rises as V².

**Limits:** insulation, transformers, switchgear and towers cost more at a higher voltage. So there is an **economical voltage** for every line.

**Voltage classes**

| Class | Voltage | Use |
|---|---|---|
| HVAC | 33 to 220 kV | State networks |
| EHVAC | 400 and 765 kV | Bulk power, national grid |
| UHVAC | Above 765 kV (1200 kV) | Very large power over long distances |
| HVDC | ±500, ±800 kV | Very long lines, sea cables, joining two grids |

**HVDC transmission**

:::fig HVDC transmission link
type: draw
size: 460 81
poly 6 27.4 46 27.4 46 51.4 6 51.4 thin fill=blue
text 26 36.9 "ac grid 1" center size=7
line 46 39.4 58 39.4 navy
circle 63.6 39.4 8 fill=white
circle 72.4 39.4 8
line 80 39.4 97 39.4 navy
poly 97 22.4 131 22.4 131 56.4 97 56.4 thin fill=cream
pline 101 39.4 109 39.4
poly 109 34.4 109 44.4 119 39.4 navy fill=pink
pline 119 34.4 119 44.4 thick
pline 119 39.4 127 39.4
line 131 49.4 145 49.4 navy
pline 145 49.4 150 49.4 150 49.4 150.3 51 151.2 52.1 152.5 52.5 153.8 52.1 154.7 51 155 49.4 155 49.4 155.3 51 156.2 52.1 157.5 52.5 158.8 52.1 159.7 51 160 49.4 160 49.4 160.3 51 161.2 52.1 162.5 52.5 163.8 52.1 164.7 51 165 49.4 165 49.4 165.3 51 166.2 52.1 167.5 52.5 168.8 52.1 169.7 51 170 49.4 175 49.4
line 175 49.4 285 49.4 red thick
line 131 29.4 285 29.4 thick
line 285 49.4 299 49.4 navy
line 285 29.4 299 29.4 navy
poly 299 22.4 333 22.4 333 56.4 299 56.4 thin fill=cream
pline 303 39.4 311 39.4
poly 311 34.4 311 44.4 321 39.4 navy fill=pink
pline 321 34.4 321 44.4 thick
pline 321 39.4 329 39.4
line 333 39.4 350 39.4 navy
circle 357.6 39.4 8 fill=white
circle 366.4 39.4 8
line 374 39.4 384 39.4 navy
poly 384 27.4 424 27.4 424 51.4 384 51.4 thin fill=blue
text 404 36.9 "ac grid 2" center size=7
text 230 55.8 "+ pole" center bold size=7
text 230 16.8 "− pole" center bold size=7
text 114 7 "rectifier" center size=6.8
text 316 7 "inverter" center size=6.8
text 160 69 "smoothing" center size=6.8
text 160 61 "reactor" center size=6.8
text 68 15 "transformer" center size=6.8
text 362 15 "transformer" center size=6.8
text 230 36.8 "dc line (two conductors)" center italic size=7
:::

**Advantages:** only two conductors (or one with earth return); no reactance, charging current or skin effect; no stability limit; it can join two systems of different frequency; less corona.

**Disadvantages:** converters are costly and produce harmonics; dc circuit breaking is difficult; the voltage cannot be changed by a transformer. HVDC is cheaper only beyond about 500 to 800 km for overhead lines.

**Problem**

Loss W = 5 MW

| Quantity | 132 kV | 220 kV |
|---|---|---|
| I = P/(√3 V cos φ) | 273.4 A | 164.0 A |
| a = 3I²ρl/W | 127.8 mm² | 46.0 mm² |
| Volume = 3al | **38.3 m³** | **13.8 m³** |

The ratio is 2.78 = (220/132)². So 220 kV saves 64% of the conductor.

## Supports, Line Conductors and Bundled Conductors :: Explain briefly the types of line supports. Describe AAC, AAAC and ACSR conductors and the high temperature conductors. What is a bundled conductor? State its advantages. [10 marks]

**Line supports**

They hold the conductors at a safe height above the ground. They must be strong, light, cheap and long lasting.

:::fig Types of line supports
type: draw
size: 460 159
line 10 21.6 450 21.6 thin
poly 57 21.6 63 21.6 62 93.6 58 93.6 thin fill=cream
line 42 86.4 78 86.4 thick
line 45 86.4 45 91.4 navy
circle 45 93.4 2.2 fill=cream
line 75 86.4 75 91.4 navy
circle 75 93.4 2.2 fill=cream
poly 162.5 21.6 167.5 21.6 166.7 103.6 163.3 103.6 thin fill=grey
line 147 92.1 183 92.1 thick
line 150 92.1 150 97.1 navy
circle 150 99.1 2.2 fill=cream
line 180 92.1 180 97.1 navy
circle 180 99.1 2.2 fill=cream
poly 265.5 21.6 274.5 21.6 273 113.6 267 113.6 thin fill=grey
line 248 104.4 292 104.4 thick
line 251 104.4 251 109.4 navy
circle 251 111.4 2.2 fill=cream
line 289 104.4 289 109.4 navy
circle 289 111.4 2.2 fill=cream
line 248 89.7 292 89.7 thick
line 251 89.7 251 94.7 navy
circle 251 96.7 2.2 fill=cream
line 289 89.7 289 94.7 navy
circle 289 96.7 2.2 fill=cream
line 366 21.6 382.5 145.6 navy
line 404 21.6 387.5 145.6 navy
line 366 21.6 401.2 42.3 thin
line 404 21.6 368.8 42.3 thin
line 368.8 42.3 398.5 62.9 thin
line 401.2 42.3 371.5 62.9 thin
line 371.5 62.9 395.8 83.6 thin
line 398.5 62.9 374.2 83.6 thin
line 374.2 83.6 393 104.3 thin
line 395.8 83.6 377 104.3 thin
line 377 104.3 390.2 124.9 thin
line 393 104.3 379.8 124.9 thin
line 379.8 124.9 387.5 145.6 thin
line 390.2 124.9 382.5 145.6 thin
line 361 98.5 409 98.5 navy
line 361 98.5 376.2 104.5 thin
line 409 98.5 393.8 104.5 thin
ellipse 361 95.5 3 1.6 thin
ellipse 361 91.5 3 1.6 thin
dot 361 89
ellipse 409 95.5 3 1.6 thin
ellipse 409 91.5 3 1.6 thin
dot 409 89
line 365 118.3 405 118.3 navy
line 365 118.3 378.9 124.3 thin
line 405 118.3 391.1 124.3 thin
ellipse 365 115.3 3 1.6 thin
ellipse 365 111.3 3 1.6 thin
dot 365 108.8
ellipse 405 115.3 3 1.6 thin
ellipse 405 111.3 3 1.6 thin
dot 405 108.8
line 369 135.7 401 135.7 navy
line 369 135.7 381.2 141.7 thin
line 401 135.7 388.8 141.7 thin
ellipse 369 132.7 3 1.6 thin
ellipse 369 128.7 3 1.6 thin
dot 369 126.2
ellipse 401 132.7 3 1.6 thin
ellipse 401 128.7 3 1.6 thin
dot 401 126.2
text 60 7 "wooden pole" center bold size=7.4
text 165 7 "steel tubular pole" center bold size=7.4
text 270 7 "RCC pole" center bold size=7.4
text 385 7 "steel lattice tower" center bold size=7.4
line 388 145.6 412 149.6 thin
text 415 147 "ground wire" left size=7
line 364 92.1 340 81.6 thin
text 337 79 "conductor" right size=7
line 361 95.1 338 99.6 thin
text 335 97 "insulator" right size=7
:::

| Support | Span | Use |
|---|---|---|
| Wooden pole | 40 to 50 m | Rural lines up to 20 kV; the base decays |
| Steel tubular pole | 50 to 80 m | Distribution in cities |
| RCC or PSC pole | 80 to 200 m | Lines of 11 and 33 kV; long life |
| Steel lattice tower | 200 to 400 m | 66 kV and above; longest life |

**Conventional conductors**

A conductor needs high conductivity, high tensile strength and low weight. It is **stranded** to make it flexible. With n layers round one central wire the number of strands is 3n(n + 1) + 1: 7, 19, 37, 61.

:::fig Cross-sections of AAC, ACSR and gap type conductors
type: draw
size: 460 117
circle 70 61.6 8.2 thin fill=blue
circle 86.4 61.6 8.2 thin fill=blue
circle 78.2 75.8 8.2 thin fill=blue
circle 61.8 75.8 8.2 thin fill=blue
circle 53.6 61.6 8.2 thin fill=blue
circle 61.8 47.4 8.2 thin fill=blue
circle 78.2 47.4 8.2 thin fill=blue
circle 215 61.6 5.2 thin fill=grey
circle 225.4 61.6 5.2 thin fill=grey
circle 220.2 70.6 5.2 thin fill=grey
circle 209.8 70.6 5.2 thin fill=grey
circle 204.6 61.6 5.2 thin fill=grey
circle 209.8 52.6 5.2 thin fill=grey
circle 220.2 52.6 5.2 thin fill=grey
circle 235.8 61.6 5.2 thin fill=blue
circle 233 72 5.2 thin fill=blue
circle 225.4 79.6 5.2 thin fill=blue
circle 215 82.4 5.2 thin fill=blue
circle 204.6 79.6 5.2 thin fill=blue
circle 197 72 5.2 thin fill=blue
circle 194.2 61.6 5.2 thin fill=blue
circle 197 51.2 5.2 thin fill=blue
circle 204.6 43.6 5.2 thin fill=blue
circle 215 40.8 5.2 thin fill=blue
circle 225.4 43.6 5.2 thin fill=blue
circle 233 51.2 5.2 thin fill=blue
circle 246.2 61.6 5.2 thin fill=blue
circle 244.3 72.3 5.2 thin fill=blue
circle 238.9 81.7 5.2 thin fill=blue
circle 230.6 88.6 5.2 thin fill=blue
circle 220.4 92.3 5.2 thin fill=blue
circle 209.6 92.3 5.2 thin fill=blue
circle 199.4 88.6 5.2 thin fill=blue
circle 191.1 81.7 5.2 thin fill=blue
circle 185.7 72.3 5.2 thin fill=blue
circle 183.8 61.6 5.2 thin fill=blue
circle 185.7 50.9 5.2 thin fill=blue
circle 191.1 41.5 5.2 thin fill=blue
circle 199.4 34.6 5.2 thin fill=blue
circle 209.6 30.9 5.2 thin fill=blue
circle 220.4 30.9 5.2 thin fill=blue
circle 230.6 34.6 5.2 thin fill=blue
circle 238.9 41.5 5.2 thin fill=blue
circle 244.3 50.9 5.2 thin fill=blue
circle 370 61.6 4.2 thin fill=grey
circle 378.4 61.6 4.2 thin fill=grey
circle 374.2 68.9 4.2 thin fill=grey
circle 365.8 68.9 4.2 thin fill=grey
circle 361.6 61.6 4.2 thin fill=grey
circle 365.8 54.3 4.2 thin fill=grey
circle 374.2 54.3 4.2 thin fill=grey
circle 370 61.6 13 hidden
circle 370 61.6 16
circle 370 61.6 24
line 386 61.6 394 61.6 navy
line 382.9 71 389.4 75.7 navy
line 374.9 76.8 377.4 84.4 navy
line 365.1 76.8 362.6 84.4 navy
line 357.1 71 350.6 75.7 navy
line 354 61.6 346 61.6 navy
line 357.1 52.2 350.6 47.5 navy
line 365.1 46.4 362.6 38.8 navy
line 374.9 46.4 377.4 38.8 navy
line 382.9 52.2 389.4 47.5 navy
circle 398.6 61.6 4.6 thin fill=blue
circle 396.9 71.4 4.6 thin fill=blue
circle 391.9 80 4.6 thin fill=blue
circle 384.3 86.4 4.6 thin fill=blue
circle 375 89.8 4.6 thin fill=blue
circle 365 89.8 4.6 thin fill=blue
circle 355.7 86.4 4.6 thin fill=blue
circle 348.1 80 4.6 thin fill=blue
circle 343.1 71.4 4.6 thin fill=blue
circle 341.4 61.6 4.6 thin fill=blue
circle 343.1 51.8 4.6 thin fill=blue
circle 348.1 43.2 4.6 thin fill=blue
circle 355.7 36.8 4.6 thin fill=blue
circle 365 33.4 4.6 thin fill=blue
circle 375 33.4 4.6 thin fill=blue
circle 384.3 36.8 4.6 thin fill=blue
circle 391.9 43.2 4.6 thin fill=blue
circle 396.9 51.8 4.6 thin fill=blue
text 70 7 "AAC or AAAC (7 strands)" center bold size=7.4
text 215 7 "ACSR" center bold size=7.4
text 370 7 "gap type (GTACSR)" center bold size=7.4
line 80 73.6 98 89.6 thin
text 101 87 "aluminium" left size=7
line 218 63.6 262 85.6 thin
text 265 83 "steel core" left size=7
line 243 53.6 262 41.6 thin
text 265 39 "aluminium" left size=7
line 372 63.6 408 101.6 thin
text 411 99 "steel core" left size=7
line 379 72.6 322 107.6 thin
text 319 105 "greased gap" right size=7
line 392 61.6 412 61.6 thin
text 415 59 "TAl alloy" left size=7
:::

- **AAC (all-aluminium conductor):** hard-drawn aluminium strands. It has the best conductivity for its weight but low strength, so it is used for short spans in cities.
- **AAAC (all-aluminium alloy conductor):** strands of aluminium–magnesium–silicon alloy. It is stronger than AAC, has less sag, and does not rust, so it suits coastal areas.
- **ACSR (aluminium conductor, steel reinforced):** a core of galvanised steel strands with aluminium strands around it. Steel takes most of the tension and aluminium carries the current. It is strong and light, so spans can be long and sag small. It is the common choice for transmission.

**High temperature conductors**

Ordinary aluminium loses strength above about 90 °C. A little zirconium in the aluminium prevents this, so more current can be carried on the same towers.

| Conductor | Construction | Temperature |
|---|---|---|
| TAl (ATI) | Thermal resistant aluminium alloy | 150 °C |
| ZTAl | Super thermal resistant aluminium alloy | 210 °C |
| GTACSR | TAl over a steel core with a small greased gap | 150 °C |
| GZTACSR | ZTAl over a steel core with a greased gap | 210 °C |

In the **gap type** the tension is given to the steel core alone. The core slides freely, so the sag follows the small expansion of steel. About 1.5 to 2 times the current of ACSR can be carried.

**Bundled conductors**

A **bundled conductor** has two or more sub-conductors per phase, held 30 to 50 cm apart by spacers. It is used at 220 kV and above. Its advantages are:

1. The voltage gradient at the surface is lower, so **corona loss and radio interference are reduced**.
2. The **inductance is lower** by 25 to 30%, so the voltage regulation improves.
3. The capacitance is higher.
4. The surge impedance is lower, so the line can carry **more power**.
5. Cooling is better and the skin effect smaller.

## Sag with Supports at the Same Level :: What is sag and why is it important? Derive the expression for sag when the supports are at the same level. How are wind and ice taken into account? A line has a span of 250 m, conductor diameter 1.95 cm, weight 0.85 kg/m and breaking strength 5200 kg. The factor of safety is 2. Find the sag in still air, and with ice 1 cm thick (910 kg/m³) and a wind pressure of 40 kg/m². [10 marks]

**Sag** is the vertical distance between the point of support and the lowest point of the conductor.

**Importance**

- A small sag means a high tension, and the conductor may break.
- A large sag needs taller towers and more conductor, and the wires may swing and touch.
- So the sag is chosen to keep the tension within the safe limit and the ground clearance above the legal minimum.

**Derivation**

:::fig Conductor between supports at the same level
type: draw
size: 460 115
line 40 7 420 7 thin
poly 76 7 84 7 82.5 99 77.5 99 thin fill=grey
poly 376 7 384 7 382.5 99 377.5 99 thin fill=grey
pline 80.0 93 85.0 90 90.0 87.1 95.0 84.3 100.0 81.6 105.0 78.9 110.0 76.4 115.0 74 120.0 71.7 125.0 69.5 130.0 67.4 135.0 65.5 140.0 63.6 145.0 61.8 150.0 60.1 155.0 58.5 160.0 57 165.0 55.6 170.0 54.4 175.0 53.2 180.0 52.1 185.0 51.1 190.0 50.3 195.0 49.5 200.0 48.8 205.0 48.3 210.0 47.8 215.0 47.5 220.0 47.2 225.0 47.1 230.0 47 235.0 47.1 240.0 47.2 245.0 47.5 250.0 47.8 255.0 48.3 260.0 48.8 265.0 49.5 270.0 50.3 275.0 51.1 280.0 52.1 285.0 53.2 290.0 54.4 295.0 55.6 300.0 57 305.0 58.5 310.0 60.1 315.0 61.8 320.0 63.6 325.0 65.5 330.0 67.4 335.0 69.5 340.0 71.7 345.0 74 350.0 76.4 355.0 78.9 360.0 81.6 365.0 84.3 370.0 87.1 375.0 90 380.0 93 navy thick
line 80 93 380 93 hidden
dim 230 47 230 93 "S"
dot 230 47
dot 320 63.6
text 224 36.4 "O" center bold size=7.6
text 326 54.4 "P(x, y)" left bold size=7.6
arrow 230 47 196 47 red
text 204 35.4 "T" center bold size=7.6
arrow 275 59 275 31 red
text 279 30.4 "wx" left bold size=7.6
line 230 47 320 47 thin
dim 230 21 320 21 "x"
arrow 320 63.6 342 71.7 red
dim 80 109 380 109 "l"
:::

Let l = span, w = weight per metre, T = tension and O = lowest point. Take a point P(x, y) on the wire. Since the curve is flat, OP ≈ x. The forces on OP are:

- the weight wx acting at x/2 from O;
- the tension T at O.

Taking moments about P: Ty = wx × x/2

**y = wx²/(2T)**

At the support x = l/2 and y = S:

**S = wl²/(8T)**

**Effect of ice and wind**

:::fig Conductor with ice and wind, and the forces per metre
type: draw
size: 460 109.4
circle 120 53 34 fill=blue thin
circle 120 53 20 fill=cream
text 120 50.4 "conductor" center size=6.8
line 145 73 164 91 thin
text 167 88.4 "ice" left size=7
arrow 20 53 82 53 red
arrow 20 69 82 69 red
arrow 20 37 82 37 red
text 46 76.4 "wind" center bold size=7.4
line 100 53 100 7 cons
line 140 53 140 7 cons
dim 100 11 140 11 "d"
line 154 53 154 7 cons
dim 140 11 154 11 "t"
arrow 300 93 300 27 navy thick
arrow 300 27 362 27 red thick
arrow 300 93 361 28 thick
text 294 58.4 "w + wi" right bold size=7.6
text 331 14.4 "ww (wind)" center bold size=7.6
text 342 60.4 "wt" left bold size=7.6
text 307 72.4 "θ" left bold size=7.6
text 300 97.4 "conductor" center size=6.8
:::

For a conductor of diameter d with ice of thickness t:

Weight of ice per metre w_{i} = density × πt(d + t)

Wind force per metre w_{w} = pressure × (d + 2t)

Total force **w_{t} = √[(w + w_{i})² + w_{w}²]**

**Slant sag S = w_{t}l²/(8T)**, at an angle θ to the vertical, where tan θ = w_{w}/(w + w_{i}). The vertical sag is S cos θ.

**Problem**

T = 5200/2 = 2600 kg

Still air: S = 0.85 × 250²/(8 × 2600) = **2.55 m**

w_{i} = 910 × π × 0.01 × 0.0295 = 0.843 kg/m

w_{w} = 40 × (0.0195 + 0.02) = 1.58 kg/m

w_{t} = √[(0.85 + 0.843)² + 1.58²] = 2.316 kg/m

Slant sag = 2.316 × 250²/(8 × 2600) = **6.96 m**

tan θ = 1.58/1.693, so θ = 43°. Vertical sag = 6.96 cos 43° = **5.09 m**

## Sag at Unequal Levels and Vibration Dampers :: Derive the sag when the supports are at different levels. A line crosses a river from towers whose conductor supports are 40 m and 52 m above the water. The span is 400 m, the weight 0.9 kg/m and the tension 1800 kg. Find the clearance at the lowest point and at mid-span. Explain line vibration and vibration dampers. [10 marks]

**Derivation**

In hilly areas and at river crossings the supports are at different levels. Let h be the difference in level, and x_{1}, x_{2} the distances of the lowest point O from the lower support A and the higher support B.

:::fig Conductor between supports at different levels
type: draw
size: 460 101.4
line 40 7 430 7 thin
poly 66 7 74 7 72.5 64.3 67.5 64.3 thin fill=grey
poly 386 7 394 7 392.5 95 387.5 95 thin fill=grey
pline 70.0 58.3 75.3 56.8 80.7 55.3 86.0 54 91.3 52.7 96.7 51.5 102.0 50.3 107.3 49.2 112.7 48.2 118.0 47.2 123.3 46.3 128.7 45.5 134.0 44.8 139.3 44.1 144.7 43.5 150.0 42.9 155.3 42.4 160.7 42 166.0 41.7 171.3 41.4 176.7 41.2 182.0 41.1 187.3 41 192.7 41 198.0 41.1 203.3 41.2 208.7 41.4 214.0 41.7 219.3 42 224.7 42.4 230.0 42.9 235.3 43.5 240.7 44.1 246.0 44.8 251.3 45.5 256.7 46.3 262.0 47.2 267.3 48.2 272.7 49.2 278.0 50.3 283.3 51.5 288.7 52.7 294.0 54 299.3 55.3 304.7 56.8 310.0 58.3 315.3 59.9 320.7 61.5 326.0 63.2 331.3 65 336.7 66.8 342.0 68.7 347.3 70.7 352.7 72.8 358.0 74.9 363.3 77.1 368.7 79.3 374.0 81.6 379.3 84 384.7 86.5 390.0 89 navy thick
dot 190 41
text 190 29.4 "O" center bold size=7.6
text 62 58.7 "A" right bold size=7.6
text 398 89.4 "B" left bold size=7.6
line 190 41 408 41 cons
line 70 58.3 300 58.3 hidden
dim 190 41 190 58.3 "S1"
dim 376 41 376 89 "S2"
line 300 89 390 89 hidden
dim 306 58.3 306 89 "h"
dim 70 17 190 17 "x1"
dim 190 17 390 17 "x2"
:::

S_{1} = wx_{1}²/(2T) and S_{2} = wx_{2}²/(2T)

x_{1} + x_{2} = l … (1)

h = S_{2} − S_{1} = (w/2T)(x_{2} + x_{1})(x_{2} − x_{1}) = (wl/2T)(x_{2} − x_{1})

x_{2} − x_{1} = 2Th/(wl) … (2)

From (1) and (2):

**x_{1} = l/2 − Th/(wl)** and **x_{2} = l/2 + Th/(wl)**

These values give S_{1} and S_{2}. If x_{1} is negative, the lowest point is outside the span.

**Problem**

h = 52 − 40 = 12 m

Th/(wl) = 1800 × 12/(0.9 × 400) = 60 m

x_{1} = 200 − 60 = **140 m** and x_{2} = 200 + 60 = **260 m**

S_{1} = 0.9 × 140²/(2 × 1800) = 4.9 m; S_{2} = 0.9 × 260²/(2 × 1800) = 16.9 m

Check: S_{2} − S_{1} = 12 m

**Clearance of the lowest point = 40 − 4.9 = 35.1 m**

The middle of the span is 200 − 140 = 60 m from O. The conductor there is higher than O by 0.9 × 60²/(2 × 1800) = 0.9 m.

**Clearance at mid-span = 35.1 + 0.9 = 36.0 m**

**Line vibration**

| Type | Cause | Nature |
|---|---|---|
| Aeolian (resonant) | Eddies behind the conductor in a steady light wind | About 5 to 50 Hz, amplitude of a few centimetres or less; the strands break by fatigue at the clamps |
| Galloping (dancing) | Strong wind on a conductor with uneven ice | About 1 Hz, amplitude up to several metres; the phases may touch |

**Vibration dampers**

:::fig Stockbridge vibration damper on the conductor
type: draw
size: 460 107.6
line 90 101.6 150 101.6 thick
line 120 101.6 120 55.6 navy
poly 108 84.6 111.6 89.6 117 91.6 117 94.6 123 94.6 123 91.6 128.4 89.6 132 84.6 127.2 86.1 120 83.6 112.8 86.1 thin fill=cream
poly 108 73.6 111.6 78.6 117 80.6 117 83.6 123 83.6 123 80.6 128.4 78.6 132 73.6 127.2 75.1 120 72.6 112.8 75.1 thin fill=cream
poly 108 62.6 111.6 67.6 117 69.6 117 72.6 123 72.6 123 69.6 128.4 67.6 132 62.6 127.2 64.1 120 61.6 112.8 64.1 thin fill=cream
poly 103 48.1 137 48.1 137 55.1 103 55.1 thin fill=grey
pline 60.0 48.2 63.6 48.3 67.2 48.4 70.8 48.5 74.4 48.7 78.0 48.8 81.6 48.9 85.2 49 88.8 49.1 92.4 49.2 96.0 49.2 99.6 49.3 103.2 49.4 106.8 49.5 110.4 49.5 114.0 49.6 117.6 49.6 121.2 49.6 124.8 49.6 128.4 49.5 132.0 49.5 135.6 49.4 139.2 49.3 142.8 49.3 146.4 49.2 150.0 49.1 153.6 49 157.2 48.9 160.8 48.8 164.4 48.7 168.0 48.6 171.6 48.5 175.2 48.3 178.8 48.2 182.4 48.1 186.0 47.9 189.6 47.8 193.2 47.7 196.8 47.5 200.4 47.4 204.0 47.2 207.6 47.1 211.2 46.9 214.8 46.8 218.4 46.6 222.0 46.4 225.6 46.3 229.2 46.1 232.8 45.9 236.4 45.7 240.0 45.6 243.6 45.4 247.2 45.2 250.8 45 254.4 44.8 258.0 44.6 261.6 44.4 265.2 44.2 268.8 44 272.4 43.8 276.0 43.6 279.6 43.4 283.2 43.2 286.8 43 290.4 42.8 294.0 42.5 297.6 42.3 301.2 42.1 304.8 41.9 308.4 41.6 312.0 41.4 315.6 41.2 319.2 40.9 322.8 40.7 326.4 40.5 330.0 40.2 333.6 40 337.2 39.7 340.8 39.5 344.4 39.2 348.0 39 351.6 38.7 355.2 38.5 358.8 38.2 362.4 38 366.0 37.7 369.6 37.5 373.2 37.2 376.8 36.9 380.4 36.7 384.0 36.4 387.6 36.1 391.2 35.8 394.8 35.6 398.4 35.3 402.0 35 405.6 34.7 409.2 34.5 412.8 34.2 416.4 33.9 420.0 33.6 navy thick
line 134 52.6 160 73.6 thin
text 163 71 "suspension clamp" left size=7
line 390 41.6 398 57.6 thin
text 401 55 "conductor" left size=7
poly 265 35.1 275 35.1 275 48.1 265 48.1 thin fill=grey
line 275 46.6 292 63.6 thin
text 295 61 "clamp" left size=7
pline 226.0 27.6 240.0 31.6 270.0 35.1 300.0 31.6 314.0 27.6 thick
poly 206 19.6 230 19.6 234 27.6 230 35.6 206 35.6 thin fill=cream
poly 334 19.6 310 19.6 306 27.6 310 35.6 334 35.6 thin fill=cream
text 206 7 "weight" center size=7.2
text 334 7 "weight" center size=7.2
line 270 34.6 270 17.6 thin
text 270 9 "steel cable" center size=7.2
:::

The **Stockbridge damper** has two weights fixed at the ends of a short stranded steel cable. The cable is clamped to the conductor close to the support. When the conductor vibrates the weights swing and the steel cable bends. Friction between its strands changes the energy of vibration into heat.

**Armour rods** wound over the conductor at the clamp also strengthen it and reduce the bending stress. Galloping is reduced by horizontal conductor spacing and by melting the ice with a heavy current.

## Insulators, Ground Wires and Arcing Horns :: Explain, with sketches, the types of overhead line insulators. Compare porcelain, toughened glass and polymer insulators. Explain how ground wires and arcing horns protect a line. [10 marks]

An **insulator** holds the conductor and stops current from leaking to the earthed support. It needs high mechanical strength, high insulation resistance, high permittivity and a high ratio of puncture strength to flashover voltage. It must be free from pores and cracks.

**Types of insulators**

:::fig Types of line insulators
type: draw
size: 460 127
line 30 39.6 100 39.6 thick
line 65 25.6 65 61.6 thick
poly 59 31.1 71 31.1 71 36.1 59 36.1 thin fill=grey
poly 41 55.6 49 67.6 56 73.6 56 83.6 60 89.6 70 89.6 74 83.6 74 73.6 81 67.6 89 55.6 80 60.6 76 55.6 70 61.6 60 61.6 54 55.6 50 60.6 thin fill=cream
circle 65 92.6 3 fill=blue
line 68 94.6 82 103.6 thin
text 85 101 "conductor" left size=7
text 65 7 "pin type" center bold size=7.4
line 66 47.6 86 47.6 thin
text 89 45 "pin" left size=7
line 130 111.6 200 111.6 thick
line 165 111.6 165 98.6 navy
poly 152 88.6 155.9 93.6 162 95.6 162 98.6 168 98.6 168 95.6 174.1 93.6 178 88.6 172.8 90.1 165 87.6 157.2 90.1 thin fill=cream
poly 152 73.6 155.9 78.6 162 80.6 162 83.6 168 83.6 168 80.6 174.1 78.6 178 73.6 172.8 75.1 165 72.6 157.2 75.1 thin fill=cream
poly 152 58.6 155.9 63.6 162 65.6 162 68.6 168 68.6 168 65.6 174.1 63.6 178 58.6 172.8 60.1 165 57.6 157.2 60.1 thin fill=cream
poly 152 43.6 155.9 48.6 162 50.6 162 53.6 168 53.6 168 50.6 174.1 48.6 178 43.6 172.8 45.1 165 42.6 157.2 45.1 thin fill=cream
line 165 87.6 165 83.6 navy
line 165 72.6 165 68.6 navy
line 165 57.6 165 53.6 navy
line 165 42.6 165 38.6 navy
circle 165 35.6 3.4 fill=blue
text 172 27 "conductor" left size=7.2
text 165 7 "suspension type" center bold size=7.4
text 140 115 "cross-arm" center size=7.2
line 236 35.6 236 99.6 thick
line 236 67.6 246 67.6 navy
poly 246 54.6 251 58.5 253 64.6 256 64.6 256 70.6 253 70.6 251 76.7 246 80.6 247.5 75.4 245 67.6 247.5 59.8 thin fill=cream
poly 261 54.6 266 58.5 268 64.6 271 64.6 271 70.6 268 70.6 266 76.7 261 80.6 262.5 75.4 260 67.6 262.5 59.8 thin fill=cream
poly 276 54.6 281 58.5 283 64.6 286 64.6 286 70.6 283 70.6 281 76.7 276 80.6 277.5 75.4 275 67.6 277.5 59.8 thin fill=cream
poly 291 54.6 296 58.5 298 64.6 301 64.6 301 70.6 298 70.6 296 76.7 291 80.6 292.5 75.4 290 67.6 292.5 59.8 thin fill=cream
line 256 67.6 261 67.6 navy
line 271 67.6 276 67.6 navy
line 286 67.6 291 67.6 navy
line 301 67.6 312 67.6 navy
line 312 67.6 344 65.6 navy thick
text 326 73 "line" center size=7.2
text 290 7 "strain type" center bold size=7.4
text 240 101 "pole" left size=7.2
poly 398 45.6 424 45.6 418 53.6 418 59.6 424 67.6 424 75.6 418 83.6 418 89.6 424 97.6 398 97.6 404 89.6 404 83.6 398 75.6 398 67.6 404 59.6 404 53.6 thin fill=cream
line 411 35.6 411 107.6 thick
poly 404 33.1 418 33.1 418 38.1 404 38.1 thin fill=grey
poly 404 105.1 418 105.1 418 110.1 404 110.1 thin fill=grey
circle 429 71.6 3 fill=blue
text 429 57 "line" left size=7.2
text 411 7 "shackle type" center bold size=7.4
:::

1. **Pin type:** it is screwed on a steel pin on the cross-arm, and the conductor is tied in the groove at the top. The petticoats (rain sheds) keep part of the surface dry. It is used up to 33 kV; above this it is too heavy and costly.
2. **Suspension type:** porcelain or glass discs are connected in series by metal links, and the conductor hangs from the lowest disc. Each disc is rated 11 kV, so the number of discs is chosen to suit the voltage. If one disc fails, only that disc is changed. The string can swing, so the mechanical stress is low. It is used above 33 kV.
3. **Strain type:** the discs are horizontal and take the pull of the line at dead ends, sharp bends and river crossings. Two or more strings may be used in parallel.
4. **Shackle type:** a small insulator bolted to the pole. It is used on low voltage lines and at the ends of distributors.

**Materials**

| Point | Porcelain | Toughened glass | Polymer (composite) |
|---|---|---|---|
| Made of | China clay, quartz, feldspar, glazed | Heat-treated glass | Fibreglass rod with silicone rubber sheds |
| Weight | Heavy | Heavy | About one-tenth |
| Dielectric strength | About 6 kV/mm | About 14 kV/mm | High |
| Fault detection | Cracks cannot be seen | Shell shatters and is seen from the ground | Difficult |
| In pollution | Needs cleaning | Needs cleaning | Very good, sheds water |
| Drawback | Brittle | Moisture collects on it | Ages in sunlight |

**Ground wire**

:::fig Ground wire with its shielding angle, and arcing horns on an insulator string
type: draw
size: 460 163.4
line 40 21 220 21 thin
line 112 21 128 141 navy
line 148 21 132 141 navy
line 112 21 145.3 41 thin
line 148 21 114.7 41 thin
line 114.7 41 142.7 61 thin
line 145.3 41 117.3 61 thin
line 117.3 61 140 81 thin
line 142.7 61 120 81 thin
line 120 81 137.3 101 thin
line 140 81 122.7 101 thin
line 122.7 101 134.7 121 thin
line 137.3 101 125.3 121 thin
line 125.3 121 132 141 thin
line 134.7 121 128 141 thin
line 90 93 170 93 navy
line 90 93 121.6 99 thin
line 170 93 138.4 99 thin
ellipse 90 90 3 1.6 thin
ellipse 90 86 3 1.6 thin
ellipse 90 82 3 1.6 thin
dot 90 79.5
ellipse 170 90 3 1.6 thin
ellipse 170 86 3 1.6 thin
ellipse 170 82 3 1.6 thin
dot 170 79.5
line 100 112.2 160 112.2 navy
line 100 112.2 124.2 118.2 thin
line 160 112.2 135.8 118.2 thin
ellipse 100 109.2 3 1.6 thin
ellipse 100 105.2 3 1.6 thin
ellipse 100 101.2 3 1.6 thin
dot 100 98.7
ellipse 160 109.2 3 1.6 thin
ellipse 160 105.2 3 1.6 thin
ellipse 160 101.2 3 1.6 thin
dot 160 98.7
dot 130 143
text 124 144.4 "ground wire" right bold size=7.4
line 130 141 78 51 red hidden
line 130 141 182 51 red hidden
line 134 124 158 129 thin
text 161 126.4 "30°" left size=7
line 130 141 130 111 cons
text 196 54.4 "protected zone" left size=7.2
arrow 170 153 134 144.5 red
text 174 151.4 "lightning" left size=7.2
line 148 21 148 13 navy
line 141 13 155 13 navy
line 143.5 10 152.5 10 navy
line 146 7 150 7 navy
line 320 139 400 139 thick
line 360 139 360 129 navy
poly 347 119 350.9 124 357 126 357 129 363 129 363 126 369.1 124 373 119 367.8 120.5 360 118 352.2 120.5 thin fill=cream
poly 347 104 350.9 109 357 111 357 114 363 114 363 111 369.1 109 373 104 367.8 105.5 360 103 352.2 105.5 thin fill=cream
poly 347 89 350.9 94 357 96 357 99 363 99 363 96 369.1 94 373 89 367.8 90.5 360 88 352.2 90.5 thin fill=cream
poly 347 74 350.9 79 357 81 357 84 363 84 363 81 369.1 79 373 74 367.8 75.5 360 73 352.2 75.5 thin fill=cream
poly 347 59 350.9 64 357 66 357 69 363 69 363 66 369.1 64 373 59 367.8 60.5 360 58 352.2 60.5 thin fill=cream
line 360 118 360 114 navy
line 360 103 360 99 navy
line 360 88 360 84 navy
line 360 73 360 69 navy
line 360 58 360 54 navy
circle 360 50 3.6 fill=blue
pline 360.0 131 384.0 131 392.0 121 thick
pline 360.0 54 384.0 54 392.0 64 thick
pline 392.0 121 396.0 111 389.0 102 396.0 91 390.0 81 392.0 64 red
text 402 96.4 "arc" left bold size=7
text 398 122.4 "arcing horn" left size=7.2
text 398 58.4 "arcing horn" left size=7.2
text 352 42.4 "conductor" right size=7.2
:::

A **ground wire** is a galvanised steel wire strung above the line conductors and earthed at every tower.

- A direct lightning stroke hits the ground wire, and the current goes to earth through the towers.
- It shields the conductors within an angle of about 30° on each side.
- It also lowers the voltage induced by a nearby stroke.
- The tower footing resistance must be low. If it is high, the tower potential rises and a **back flashover** to the conductor occurs.

**Arcing horns**

They are metal rods fixed at the two ends of the insulator string. When an overvoltage comes, the arc strikes between the horns and stays away from the discs, so the discs are not cracked by the heat.

## Potential Distribution and String Efficiency :: Why is the voltage across the discs of a suspension string not equal? Derive the voltage distribution across a string of three discs and define string efficiency. Explain the methods of improving it. A three-disc string is used on a 33 kV line. The capacitance to earth of each link is 0.125 of the disc capacitance. Find the voltage across each disc and the string efficiency. [10 marks]

**Reason**

Each disc acts as a capacitor C (self-capacitance). Each metal link also has a capacitance mC to the earthed tower (shunt capacitance). The shunt currents make the charging current different in each disc. The disc **nearest the conductor carries the largest current** and so has the largest voltage.

**Derivation**

:::fig String of three discs with its self and shunt capacitances
type: draw
size: 460 149.4
line 70 133 190 133 thick
line 78 133 78 7 thick
text 130 137.4 "cross-arm (earthed)" center size=7.2
text 72 50.4 "tower" right size=7.2
text 365 8.4 "disc number from the top" center size=7.2
pline 150 133 150 117
pline 150 113 150 97
pline 142 117 158 117 thick
pline 142 113 158 113 thick
text 163 112.4 "C" left size=7.2
text 182 112.4 "V1" left bold size=7.6
pline 150 97 150 81
pline 150 77 150 61
pline 142 81 158 81 thick
pline 142 77 158 77 thick
text 163 76.4 "C" left size=7.2
text 182 76.4 "V2" left bold size=7.6
pline 150 61 150 45
pline 150 41 150 25
pline 142 45 158 45 thick
pline 142 41 158 41 thick
text 163 40.4 "C" left size=7.2
text 182 40.4 "V3" left bold size=7.6
dot 150 97
pline 150 97 116 97
pline 112 97 78 97
pline 116 105 116 89 thick
pline 112 105 112 89 thick
text 114 81.4 "mC" center size=7.2
text 156 96.4 "A" left bold size=7.6
arrow 100 97 90 97 red
text 95 85.4 "i1" center bold size=7
dot 150 61
pline 150 61 116 61
pline 112 61 78 61
pline 116 69 116 53 thick
pline 112 69 112 53 thick
text 114 45.4 "mC" center size=7.2
text 156 60.4 "B" left bold size=7.6
arrow 100 61 90 61 red
text 95 49.4 "i2" center bold size=7
arrow 150 98 150 106 red
text 145 101.4 "I1" right bold size=7
arrow 150 62 150 70 red
text 145 65.4 "I2" right bold size=7
arrow 150 26 150 34 red
text 145 29.4 "I3" right bold size=7
circle 150 21 4 fill=blue
text 158 14.4 "line conductor" left size=7.2
line 226 133 238 133 cons
line 226 25 238 25 cons
dim 232 25 232 133 "V"
poly 319.5 27 319.5 77.6 339.0 77.6 339.0 27 thin fill=blue
poly 352.0 27 352.0 83.9 371.5 83.9 371.5 27 thin fill=cream
poly 384.5 27 384.5 97.4 404.0 97.4 404.0 27 thin fill=pink
arrow 300 27 438 27 navy
arrow 300 27 300 119 navy
text 329.2 81 "5.42" center size=7
text 361.8 87.3 "6.10" center size=7
text 394.2 100.8 "7.54" center size=7
text 329.2 17.4 "1" center size=7
text 361.8 17.4 "2" center size=7
text 394.2 17.4 "3" center size=7
text 410.5 110.7 "m = 0.125" center size=7
text 305 114 "kV" left size=7.4
:::

Let V_{1}, V_{2}, V_{3} be the voltages across the discs from the top (cross-arm).

At node A: I_{2} = I_{1} + i_{1}

ωCV_{2} = ωCV_{1} + ωmCV_{1}

**V_{2} = V_{1}(1 + m)**

At node B: I_{3} = I_{2} + i_{2}, where i_{2} flows under the voltage V_{1} + V_{2}

ωCV_{3} = ωCV_{2} + ωmC(V_{1} + V_{2})

V_{3} = V_{1}(1 + m) + mV_{1}(2 + m)

**V_{3} = V_{1}(1 + 3m + m²)**

Voltage of the conductor to earth: V = V_{1} + V_{2} + V_{3} = V_{1}(3 + 4m + m²)

**String efficiency = V/(n × voltage across the disc nearest the conductor) × 100**

For direct voltage there is no capacitive current, so the efficiency is 100%.

**Methods of improving string efficiency**

:::fig Guard ring on a string, and the capacitances C1, C2 between the ring and the links
type: draw
size: 460 139
line 50 129 160 129 thick
line 56 129 56 7 thick
poly 96 111 100.2 116 107 118 107 121 113 121 113 118 119.8 116 124 111 118.4 112.5 110 110 101.6 112.5 thin fill=cream
line 110 110 110 99 navy
poly 96 89 100.2 94 107 96 107 99 113 99 113 96 119.8 94 124 89 118.4 90.5 110 88 101.6 90.5 thin fill=cream
line 110 88 110 77 navy
poly 96 67 100.2 72 107 74 107 77 113 77 113 74 119.8 72 124 67 118.4 68.5 110 66 101.6 68.5 thin fill=cream
line 110 66 110 55 navy
poly 96 45 100.2 50 107 52 107 55 113 55 113 52 119.8 50 124 45 118.4 46.5 110 44 101.6 46.5 thin fill=cream
line 110 44 110 33 navy
line 110 129 110 121 navy
circle 110 27 4 fill=blue
ellipse 110 43 42 9
line 110 31 80 37 thin
line 110 31 140 37 thin
line 151 45 168 51 thin
text 171 48.4 "guard ring" left size=7
text 118 20.4 "conductor" left size=7.2
line 250 133 320 133 thick
line 250 133 250 13 thick
pline 310 133 310 117
pline 310 113 310 97
pline 302 117 318 117 thick
pline 302 113 318 113 thick
pline 310 97 310 81
pline 310 77 310 61
pline 302 81 318 81 thick
pline 302 77 318 77 thick
pline 310 61 310 45
pline 310 41 310 25
pline 302 45 318 45 thick
pline 302 41 318 41 thick
dot 310 97
pline 310 97 282 97
pline 278 97 250 97
pline 282 105 282 89 thick
pline 278 105 278 89 thick
text 280 80.4 "mC" center size=7.2
pline 310 97 343 97
pline 347 97 380 97
pline 343 89 343 105 thick
pline 347 89 347 105 thick
text 345 108.4 "C1" center size=7.2
dot 310 61
pline 310 61 282 61
pline 278 61 250 61
pline 282 69 282 53 thick
pline 278 69 278 53 thick
text 280 44.4 "mC" center size=7.2
pline 310 61 343 61
pline 347 61 380 61
pline 343 53 343 69 thick
pline 347 53 347 69 thick
text 345 72.4 "C2" center size=7.2
line 380 97 380 25 navy
line 380 25 310 25 navy
dot 310 25
dot 380 61
text 310 12.4 "line conductor" center size=7.2
text 388 76.4 "guard ring" left size=7.2
text 244 50.4 "tower" right size=7.2
:::

1. **Longer cross-arms:** the link is farther from the tower, so m is smaller. The cost of the tower limits m to about 0.1.
2. **Grading of the insulators:** discs of larger capacitance are used near the conductor, so that the voltage is equal. Different sizes of disc have to be kept in stock, so it is used only for very high voltages.
3. **Guard ring:** a metal ring joined to the conductor surrounds the lowest discs. The currents through the ring-to-link capacitances cancel the currents to the tower. For equal voltages the xth link from the top of a string of n discs needs a capacitance C_{x} = x mC/(n − x) to the ring.

**Problem**

m = 0.125, V = 33/√3 = 19.05 kV

V_{2} = 1.125V_{1}; V_{3} = (1 + 0.375 + 0.0156)V_{1} = 1.3906V_{1}

19.05 = 3.5156V_{1}

**V_{1} = 5.42 kV, V_{2} = 6.10 kV, V_{3} = 7.54 kV**

String efficiency = 19.05/(3 × 7.536) × 100 = **84.3%**

# Module 2: Line Parameters

## Line Parameters and Flux Linkages of a Conductor :: What are the parameters of a transmission line? Explain the resistance of a line and the skin effect. Derive the inductance of a conductor due to internal and external flux. [10 marks]

A line has four parameters, spread uniformly along its length: **resistance R** and **inductance L** in series, and **capacitance C** and **conductance G** in shunt. G is due to leakage over the insulators and is so small that it is neglected.

**Resistance**

R = ρl/a

- It rises with temperature: R_{2} = R_{1}[1 + α(t_{2} − t_{1})]
- Stranded wires are spirals, so their real length is 1 to 2% more.

**Example:** aluminium, 400 mm², 100 km, ρ = 2.83 × 10^{−8} Ω·m at 20 °C, α = 0.00403: R = 7.08 Ω at 20 °C and 7.08(1 + 0.00403 × 40) = **8.22 Ω at 60 °C**.

**Skin effect:** alternating current crowds near the surface of a conductor. The centre is linked by more flux, so it has a higher inductance and carries less current. The effective area falls and the ac resistance is higher than the dc resistance. It increases with frequency, diameter and permeability, and it is small in stranded conductors.

**Inductance due to internal flux**

:::fig Flux inside and outside a round conductor
type: draw
size: 460 117
circle 150 61.6 44 fill=blue thin
circle 150 61.6 26 thin
circle 150 61.6 31 thin
dot 150 61.6
arrow 150 61.6 134.5 82.1 navy
text 148 75 "x" center bold size=7.4
arrow 150 61.6 188 39.6 navy
text 178 34 "r" center bold size=7.4
line 171.5 80.6 214 107.6 thin
text 217 105 "ring of thickness dx" left size=7
text 150 7 "inside: flux links part of the current" center bold size=7.2
circle 320 61.6 10 fill=blue
circle 320 61.6 26 thin
circle 320 61.6 40 thin
dot 346 61.6
dot 280 61.6
arrow 320 61.6 345 61.6 navy
text 337 66 "D1" center bold size=6.4
arrow 320 61.6 281 61.6 navy
text 288 66 "D2" center bold size=6.4
text 320 7 "outside: flux links the whole current" center bold size=7.2
:::

Let a round conductor of radius r carry a current I, uniformly spread. The current inside radius x is Ix²/r². By Ampere's law

H_{x} = (Ix²/r²)/(2πx) = Ix/(2πr²)

B_{x} = μ_{0}Ix/(2πr²)

The flux in a ring of thickness dx and length 1 m is B_{x} dx. It links only the fraction x²/r² of the current:

dψ = (x²/r²) × μ_{0}Ix/(2πr²) dx

ψ_{int} = [μ_{0}I/(2πr^{4})] ∫_{0}^{r} x³ dx = μ_{0}I/(8π)

**L_{int} = μ_{0}/(8π) = ½ × 10^{−7} H/m**, which does not depend on the radius.

**Inductance due to external flux**

At a distance x outside, H_{x} = I/(2πx). This flux links the whole current. Between the distances D_{1} and D_{2}:

ψ = ∫_{D1}^{D2} μ_{0}I/(2πx) dx

**L_{ext} = 2 × 10^{−7} ln(D_{2}/D_{1}) H/m**

**Total up to a distance D**

L = 10^{−7}[½ + 2 ln(D/r)] = 2 × 10^{−7}[ln e^{1/4} + ln(D/r)]

**L = 2 × 10^{−7} ln(D/r′) H/m, with r′ = re^{−1/4} = 0.7788r**

r′ is the radius of an imaginary conductor without internal flux that has the same inductance. It is called the **geometric mean radius** of the round wire.

**Conductor in a group**

If the currents of the group add up to zero, the flux linkage of conductor a is

**ψ_{a} = 2 × 10^{−7}[I_{a} ln(1/r_{a}′) + I_{b} ln(1/D_{ab}) + I_{c} ln(1/D_{ac}) + …]**

This equation is used for all types of lines.

## Inductance of a Single Phase Line :: Derive the expression for the inductance of a single phase two-wire line. The conductors of a single phase line are 1.2 cm in diameter and 3 m apart. Find the loop inductance per km, and the inductance and reactance of 25 km of the line at 50 Hz. [8 marks]

Let the two conductors have radii r_{1} and r_{2} and be D metres apart, with D much larger than the radii. One is the return of the other, so I_{1} = −I_{2} = I.

:::fig Single phase two-wire line
type: draw
size: 460 136.5
circle 150 69 10 fill=cream
circle 310 69 10 fill=cream
ellipse 150 69 22 20.2 thin
ellipse 147 69 36 33.1 thin
ellipse 142 69 52 47.8 thin
ellipse 310 69 22 20.2 thin
ellipse 313 69 36 33.1 thin
ellipse 318 69 52 47.8 thin
text 150 66.4 "×" center bold size=11
dot 310 69
dim 150 11 310 11 "D"
line 150 69 150 7 cons
line 310 69 310 7 cons
text 150 124.5 "conductor 1 (r1), current I" center size=7
text 310 124.5 "conductor 2 (r2), current −I" center size=7
text 230 66.4 "fluxes add here" center italic size=7
:::

**Flux linking conductor 1**

- **Internal flux:** ψ_{int} = ½ × 10^{−7} I.
- **External flux** from the surface up to conductor 2: ψ_{ext} = 2 × 10^{−7} I ln(D/r_{1}).
- **Beyond conductor 2** the flux links both currents. Their sum is zero, so there is no net linkage.

ψ_{1} = 10^{−7} I[½ + 2 ln(D/r_{1})]

**L_{1} = 2 × 10^{−7} ln(D/r_{1}′) H/m**

In the same way, **L_{2} = 2 × 10^{−7} ln(D/r_{2}′) H/m**

**Loop inductance**

The currents flow in opposite directions, so the two fluxes add in the space between the wires:

L = L_{1} + L_{2} = 2 × 10^{−7} ln[D²/(r_{1}′r_{2}′)]

L = 4 × 10^{−7} ln[D/√(r_{1}′r_{2}′)]

For equal conductors, r_{1}′ = r_{2}′ = r′:

**L = 4 × 10^{−7} ln(D/r′) H/m = 0.4 ln(D/r′) mH/km**

**What the formula shows**

1. L increases with the spacing. High voltage lines need a large spacing, so their inductance is higher.
2. L falls when the radius is larger.
3. The change is slow, because it follows a logarithm.
4. In a cable the cores are very close together, so L is much smaller than for an overhead line.

**Problem**

r = 0.6 cm; r′ = 0.7788 × 0.6 = 0.4673 cm

L = 0.4 ln(300/0.4673) = 0.4 × 6.465 = **2.586 mH/km**

For 25 km: L = 2.586 × 25 = **64.6 mH**

X = 2πfL = 314.16 × 0.0646 = **20.3 Ω**

## Inductance of a Three Phase Line and Transposition :: Derive the inductance per phase of a three phase line with equilateral spacing, and with unsymmetrical spacing when the line is transposed. What is transposition? Find the inductance and reactance per km of a transposed line whose conductors are 2.5 cm in diameter and spaced 3 m, 4 m and 5 m. [10 marks]

For a balanced three-wire line, I_{a} + I_{b} + I_{c} = 0.

**Equilateral spacing**

:::fig Equilateral and unsymmetrical spacing
type: draw
size: 460 137
line 70 35.6 160 35.6 thin
line 70 35.6 115 113.6 thin
line 160 35.6 115 113.6 thin
circle 115 113.6 7 fill=pink
circle 70 35.6 7 fill=cream
circle 160 35.6 7 fill=blue
text 115 125 "a" center bold size=7.6
text 56 33 "b" center bold size=7.6
text 174 33 "c" center bold size=7.6
text 84 75 "D" center bold size=7.6
text 146 75 "D" center bold size=7.6
text 115 25 "D" center bold size=7.6
text 115 7 "equilateral" center bold size=7.4
line 280 35.6 400 35.6 thin
line 280 35.6 326 107.6 thin
line 326 107.6 400 35.6 thin
circle 326 107.6 7 fill=pink
circle 280 35.6 7 fill=cream
circle 400 35.6 7 fill=blue
text 326 119 "1" center bold size=7.6
text 266 33 "2" center bold size=7.6
text 414 33 "3" center bold size=7.6
text 290 73 "D12" center bold size=7.6
text 378 73 "D31" center bold size=7.6
text 340 25 "D23" center bold size=7.6
text 340 7 "unsymmetrical" center bold size=7.4
:::

ψ_{a} = 2 × 10^{−7}[I_{a} ln(1/r′) + I_{b} ln(1/D) + I_{c} ln(1/D)]

Since I_{b} + I_{c} = −I_{a},

ψ_{a} = 2 × 10^{−7}[I_{a} ln(1/r′) − I_{a} ln(1/D)]

**L_{a} = 2 × 10^{−7} ln(D/r′) H/m per phase**

By symmetry L_{b} = L_{c} = L_{a}.

**Unsymmetrical spacing**

The distances D_{12}, D_{23} and D_{31} are different, so the flux linkages and voltage drops of the three phases are unequal even with balanced currents. The receiving end voltages become unbalanced. This is avoided by transposition.

**Transposition**

It is the changing of the positions of the conductors at equal intervals, so that every phase occupies every position for one-third of the length.

:::fig Transposition cycle of a three phase line
type: draw
size: 460 109.4
line 60 93 162 93 red thick
text 111 97.4 "a" center bold size=7.6
line 162 93 178 59 red thick
line 178 59 272 59 red thick
text 225 63.4 "a" center bold size=7.6
line 272 59 288 25 red thick
line 288 25 382 25 red thick
text 335 29.4 "a" center bold size=7.6
line 60 59 162 59 thick
text 111 63.4 "b" center bold size=7.6
line 162 59 178 25 thick
line 178 25 272 25 thick
text 225 29.4 "b" center bold size=7.6
line 272 25 288 93 thick
line 288 93 382 93 thick
text 335 97.4 "b" center bold size=7.6
line 60 25 162 25 navy thick
text 111 29.4 "c" center bold size=7.6
line 162 25 178 93 navy thick
line 178 93 272 93 navy thick
text 225 97.4 "c" center bold size=7.6
line 272 93 288 59 navy thick
line 288 59 382 59 navy thick
text 335 63.4 "c" center bold size=7.6
text 44 90.4 "position 1" right size=7
text 44 56.4 "position 2" right size=7
text 44 22.4 "position 3" right size=7
dim 60 7 170 7 "l/3"
dim 170 7 280 7 "l/3"
dim 280 7 390 7 "l/3"
:::

It makes the inductance and capacitance of the three phases equal, balances the voltages, and reduces interference with telephone lines.

**Inductance of a transposed line**

Section 1 (a in position 1): ψ_{a1} = 2 × 10^{−7}[I_{a} ln(1/r′) + I_{b} ln(1/D_{12}) + I_{c} ln(1/D_{31})]

Section 2 (a in position 2): ψ_{a2} = 2 × 10^{−7}[I_{a} ln(1/r′) + I_{b} ln(1/D_{23}) + I_{c} ln(1/D_{12})]

Section 3 (a in position 3): ψ_{a3} = 2 × 10^{−7}[I_{a} ln(1/r′) + I_{b} ln(1/D_{31}) + I_{c} ln(1/D_{23})]

Average ψ_{a} = (ψ_{a1} + ψ_{a2} + ψ_{a3})/3

= (2 × 10^{−7}/3)[3I_{a} ln(1/r′) + (I_{b} + I_{c}) ln(1/(D_{12}D_{23}D_{31}))]

Putting I_{b} + I_{c} = −I_{a}:

**L_{a} = 2 × 10^{−7} ln(D_{eq}/r′) H/m, with D_{eq} = (D_{12}D_{23}D_{31})^{1/3}**

D_{eq} is the **equivalent equilateral spacing**.

**Problem**

r′ = 0.7788 × 1.25 = 0.9735 cm

D_{eq} = (3 × 4 × 5)^{1/3} = 3.915 m

L = 0.2 ln(391.5/0.9735) = 0.2 × 5.997 = **1.199 mH/km per phase**

X = 314.16 × 1.199 × 10^{−3} = **0.377 Ω/km per phase**

## Composite Conductors: GMR and GMD :: Derive the inductance of a line with composite conductors and define GMR and GMD. Find the GMR of a seven-strand conductor in terms of the strand radius. A 400 kV line has two sub-conductors per phase of radius 1.5 cm, 40 cm apart, and the phases are in a horizontal plane 10 m apart. Find the inductance per km and compare it with a single conductor per phase. [10 marks]

A composite conductor is made of several wires in parallel. Stranded and bundled conductors are examples.

**Derivation**

Let conductor A have n equal wires and carry the current I, so each wire carries I/n. Let the return conductor B have m wires, each with −I/m.

:::fig Composite conductors A and B, and a seven-strand conductor
type: draw
size: 460 111
circle 60 89.6 6 fill=pink
text 49 87 "1" right bold size=7.4
circle 84 57.6 6 fill=pink
text 73 55 "2" right bold size=7.4
circle 56 33.6 6 fill=pink
text 45 31 "n" right bold size=7.4
circle 100 97.6 6 fill=pink
text 89 95 "3" right bold size=7.4
circle 220 93.6 6 fill=blue
text 231 91 "a" left bold size=7.4
circle 250 61.6 6 fill=blue
text 261 59 "b" left bold size=7.4
circle 214 37.6 6 fill=blue
text 225 35 "m" left bold size=7.4
line 66 89.6 214 93.6 thin
text 150 96 "D1a" center bold size=7
line 66 88.6 244 62.6 thin
text 168 64 "D1b" center bold size=7
line 65 85.6 208 39.6 thin
text 130 53 "D1m" center bold size=7
text 76 7 "conductor A (n wires)" center bold size=7.2
text 232 7 "conductor B (m wires)" center bold size=7.2
circle 398 63.6 14 thin fill=cream
circle 384 87.8 14 thin fill=cream
circle 356 87.8 14 thin fill=cream
circle 342 63.6 14 thin fill=cream
circle 356 39.4 14 thin fill=cream
circle 384 39.4 14 thin fill=cream
circle 370 63.6 14 thin fill=cream
line 342 63.6 398 63.6 navy
line 342 63.6 384 87.8 red
line 342 63.6 356 87.8 thin
line 392 62.6 420 45.6 thin
text 423 43 "4r" left size=7.4
line 362 78.1 336 101.6 thin
text 333 99 "2√3 r" right size=7.4
line 349 75.6 330 81.6 thin
text 327 79 "2r" right size=7.4
text 370 7 "seven strands of radius r" center bold size=7.2
:::

Flux linkage of wire 1 of A:

ψ_{1} = 2 × 10^{−7}(I/n)[ln(1/r′) + ln(1/D_{12}) + … + ln(1/D_{1n})] − 2 × 10^{−7}(I/m)[ln(1/D_{1a}) + … + ln(1/D_{1m})]

ψ_{1} = 2 × 10^{−7} I ln[(D_{1a}D_{1b} … D_{1m})^{1/m}/(r′D_{12} … D_{1n})^{1/n}]

L_{1} = ψ_{1}/(I/n) = n × 2 × 10^{−7} ln[…]

The n wires are in parallel, so L_{A} = (average inductance of the wires)/n. This gives

**L_{A} = 2 × 10^{−7} ln(D_{m}/D_{s}) H/m**

- **GMD (mutual), D_{m}:** the mnth root of the product of all the mn distances from the wires of A to the wires of B.
- **GMR (self GMD), D_{s}:** the n²th root of the product of the n² distances between the wires of A, where the distance of a wire to itself is r′ = 0.7788r.

**GMR of a seven-strand conductor**

For each of the 6 outer strands the distances are r′, 2r (three times), 2√3 r (twice) and 4r. For the centre strand they are r′ and 2r (six times).

D_{s} = {[r′(2r)³(2√3 r)²(4r)]^{6} × r′(2r)^{6}}^{1/49}

**D_{s} = 2.177r**

**GMR of bundled conductors** (d = spacing)

:::fig Bundled conductors with two, three and four sub-conductors
type: draw
size: 460 93.6
circle 70 55.6 8 fill=blue
circle 118 55.6 8 fill=blue
dim 70 37.6 118 37.6 "d"
text 94 7 "two" center bold size=7.4
circle 200 35.6 8 fill=blue
circle 248 35.6 8 fill=blue
circle 224 77.6 8 fill=blue
line 200 35.6 248 35.6 thin
line 200 35.6 224 77.6 thin
line 248 35.6 224 77.6 thin
text 224 25 "d" center bold size=7.4
text 208 57 "d" right bold size=7.4
text 240 57 "d" left bold size=7.4
text 224 7 "three" center bold size=7.4
circle 330 33.6 8 fill=blue
circle 330 79.6 8 fill=blue
circle 376 33.6 8 fill=blue
circle 376 79.6 8 fill=blue
line 330 33.6 376 33.6 thin
line 330 33.6 330 79.6 thin
line 376 33.6 376 79.6 thin
line 330 79.6 376 79.6 thin
text 353 23 "d" center bold size=7.4
text 353 7 "four" center bold size=7.4
line 376 56.6 396 61.6 thin
text 399 59 "spacer" left size=7
:::

- Two sub-conductors: D_{s} = √(r′d)
- Three: D_{s} = (r′d²)^{1/3}
- Four: D_{s} = 1.09(r′d³)^{1/4}

**Problem**

r′ = 0.7788 × 1.5 = 1.168 cm

D_{s} = √(1.168 × 40) = 6.836 cm

D_{m} = (10 × 10 × 20)^{1/3} = 12.6 m

L = 0.2 ln(1260/6.836) = **1.043 mH/km per phase**

With a single conductor: L = 0.2 ln(1260/1.168) = **1.397 mH/km per phase**

The bundle reduces the inductance by **25%**.

## Inductance of a Double Circuit Line :: Derive the inductance per phase of a transposed double circuit three phase line. The conductors are arranged vertically as a, b, c on one side and c′, b′, a′ on the other, 4 m apart vertically, with 6 m between the two sides. The radius is 1 cm. Find the inductance per phase per km. Compare single circuit and double circuit lines. [10 marks]

A **double circuit line** has two three-phase circuits on the same towers. They are in parallel, so each phase has two conductors, for example a and a′.

:::fig Double circuit line with vertical spacing
type: draw
size: 460 146.4
line 230 15 230 133 thick
line 160 25 300 25 cons
line 160 73 300 73 cons
line 160 121 300 121 cons
circle 160 25 7 fill=pink
text 146 22.4 "c" center bold size=8
circle 160 73 7 fill=pink
text 146 70.4 "b" center bold size=8
circle 160 121 7 fill=pink
text 146 118.4 "a" center bold size=8
circle 300 25 7 fill=blue
text 314 22.4 "a′" center bold size=8
circle 300 73 7 fill=blue
text 314 70.4 "b′" center bold size=8
circle 300 121 7 fill=blue
text 314 118.4 "c′" center bold size=8
dim 128 25 128 73 "4 m"
dim 128 73 128 121 "4 m"
dim 160 7 300 7 "6 m"
line 160 121 300 25 red
text 270 51.4 "Daa′ = 10 m" left bold size=7
line 160 121 300 73 thin
text 196 111.4 "Dab′" left bold size=7
text 160 134.4 "circuit 1" center size=7
text 300 134.4 "circuit 2" center size=7
:::

**Derivation**

The two conductors of a phase form a composite conductor. So

**L = 2 × 10^{−7} ln(D_{m}/D_{s}) H/m per phase**

**Mutual GMD between the phases**

D_{AB} = (D_{ab}D_{ab′}D_{a′b}D_{a′b′})^{1/4}, and D_{BC}, D_{CA} in the same way

**D_{m} = (D_{AB}D_{BC}D_{CA})^{1/3}**

**Self GMD of the phases**

D_{sA} = √(r′D_{aa′}), D_{sB} = √(r′D_{bb′}), D_{sC} = √(r′D_{cc′})

**D_{s} = (D_{sA}D_{sB}D_{sC})^{1/3}**

The cube roots give the average over the three transposed sections.

**How to get a low inductance:** D_{m} should be small and D_{s} large. So the conductors of the **same phase are placed far apart**, at opposite corners, and those of different phases close together.

**Problem**

D_{ab} = 4 m; D_{ab′} = √(6² + 4²) = 7.211 m

D_{AB} = D_{BC} = √(4 × 7.211) = 5.371 m

D_{ca} = 8 m; D_{ca′} = 6 m, so D_{CA} = √(8 × 6) = 6.928 m

D_{m} = (5.371 × 5.371 × 6.928)^{1/3} = **5.846 m**

r′ = 0.7788 × 10^{−2} m; D_{aa′} = D_{cc′} = √(6² + 8²) = 10 m; D_{bb′} = 6 m

D_{sA} = D_{sC} = √(0.007788 × 10) = 0.2791 m

D_{sB} = √(0.007788 × 6) = 0.2162 m

D_{s} = (0.2791 × 0.2162 × 0.2791)^{1/3} = **0.2563 m**

L = 0.2 ln(5.846/0.2563) = **0.625 mH/km per phase**

One circuit alone has D_{eq} = (4 × 4 × 8)^{1/3} = 5.04 m and L = 1.294 mH/km. Two such circuits, treated as separate, would give 0.647 mH/km.

**Comparison**

| Point | Single circuit | Double circuit |
|---|---|---|
| Towers | Lighter and shorter | Heavier and taller |
| First cost | Lower | Higher, but less for each MW |
| Power on one right of way | Smaller | About double |
| Reactance per phase | Higher | About half |
| Voltage regulation, stability | Poorer | Better |
| Continuity of supply | Lost when the line fails | One circuit can still work |
| Maintenance | Line must be shut down | One circuit at a time |
| Lightning | One stroke affects one circuit | One stroke may affect both |

## Capacitance of Single Phase and Three Phase Lines :: Derive the capacitance of a single phase two-wire line and of a three phase line with equilateral spacing. A 66 kV, 50 Hz three phase line, 100 km long, has conductors 1.5 cm in diameter at the corners of an equilateral triangle of side 3 m. Find the capacitance to neutral and the charging current. [10 marks]

**Potential difference due to a charged conductor**

A long conductor has a charge of q C/m. At a distance x the field is E = q/(2πε_{0}x). Between two points at distances D_{1} and D_{2}

**V_{12} = ∫ E dx = [q/(2πε_{0})] ln(D_{2}/D_{1})**

**Single phase line**

:::fig Charged two-wire line and its capacitance to neutral
type: draw
size: 460 89.6
circle 70 53.6 8 fill=pink
circle 190 53.6 8 fill=blue
text 70 51 "+" center bold size=9
text 190 51 "−" center bold size=9
text 70 67 "a: +q C/m" center bold size=7.4
text 190 67 "b: −q C/m" center bold size=7.4
dim 70 33.6 190 33.6 ""
text 160 37 "D" center bold size=7.4
line 130 17.6 130 83.6 red hidden
text 130 7 "neutral plane, zero potential" center size=7
line 270 53.6 290 53.6 navy
pline 290 53.6 313 53.6
pline 317 53.6 340 53.6
pline 313 45.6 313 61.6 thick
pline 317 45.6 317 61.6 thick
text 315 66 "2Cab" center size=7.2
pline 340 53.6 363 53.6
pline 367 53.6 390 53.6
pline 363 45.6 363 61.6 thick
pline 367 45.6 367 61.6 thick
text 365 66 "2Cab" center size=7.2
line 390 53.6 410 53.6 navy
dot 270 53.6
dot 340 53.6
dot 410 53.6
text 262 51 "a" right bold size=7.6
text 418 51 "b" left bold size=7.6
text 340 37 "n" center bold size=7.6
text 340 15 "Cn = 2Cab" center bold size=7.6
:::

Conductors a and b have charges q_{a} = q and q_{b} = −q. The voltage between them is due to both charges:

V_{ab} = [1/(2πε_{0})][q_{a} ln(D/r) + q_{b} ln(r/D)]

V_{ab} = [q/(πε_{0})] ln(D/r)

**C_{ab} = q/V_{ab} = πε_{0}/ln(D/r) F/m**

The plane midway between the wires is at zero potential, so each wire is at V_{ab}/2 to neutral:

**C_{n} = 2C_{ab} = 2πε_{0}/ln(D/r) F/m**

The actual radius r is used here and not r′, because the charge stays on the surface of the conductor.

**Three phase line, equilateral spacing D**

With q_{a} + q_{b} + q_{c} = 0:

V_{ab} = [1/(2πε_{0})][q_{a} ln(D/r) + q_{b} ln(r/D) + q_{c} ln(D/D)]

V_{ac} = [1/(2πε_{0})][q_{a} ln(D/r) + q_{b} ln(D/D) + q_{c} ln(r/D)]

Adding, with q_{b} + q_{c} = −q_{a}:

V_{ab} + V_{ac} = [1/(2πε_{0})][2q_{a} ln(D/r) − q_{a} ln(r/D)] = [3q_{a}/(2πε_{0})] ln(D/r)

For balanced voltages V_{ab} + V_{ac} = 3V_{an}. So

V_{an} = [q_{a}/(2πε_{0})] ln(D/r)

**C_{n} = 2πε_{0}/ln(D/r) F/m = 0.0556/ln(D/r) μF/km to neutral**

**Charging current:** I_{C} = 2πfC_{n}V_{ph} per phase

**Problem**

r = 0.75 cm; ln(300/0.75) = 5.991

C_{n} = 0.05563/5.991 = **0.00929 μF/km**; for 100 km, C_{n} = **0.929 μF**

V_{ph} = 66/√3 = 38.1 kV

I_{C} = 314.16 × 0.929 × 10^{−6} × 38 105 = **11.1 A**

Charging power = 3V_{ph}I_{C} = 3 × 38.1 × 11.1 = 1270 kVAr = **1.27 MVAr**

## Capacitance with Unsymmetrical Spacing :: Derive the capacitance to neutral of a three phase transposed line with unsymmetrical spacing. Extend it to double circuit and bundled conductor lines. A 132 kV, 50 Hz line, 50 km long, has conductors of radius 1 cm in a horizontal plane 4 m apart. Find the capacitance to neutral and the charging current. [10 marks]

**Derivation**

:::fig Line with horizontal spacing and its equivalent equilateral line
type: draw
size: 460 124.6
circle 50 71.6 7 fill=pink
circle 120 71.6 7 fill=cream
circle 190 71.6 7 fill=blue
text 50 85 "1" center bold size=7.6
text 120 85 "2" center bold size=7.6
text 190 85 "3" center bold size=7.6
dim 50 51.6 120 51.6 "4 m"
dim 120 51.6 190 51.6 "4 m"
dim 50 33.6 190 33.6 "8 m"
text 120 7 "actual spacing, transposed" center bold size=7.2
arrow 228 67.6 270 67.6 red
line 320 35.6 408 35.6 thin
line 320 35.6 364 111.6 thin
line 408 35.6 364 111.6 thin
circle 320 35.6 7 fill=cream
circle 408 35.6 7 fill=blue
circle 364 111.6 7 fill=pink
text 364 25 "Deq = 5.04 m" center bold size=7.2
text 364 7 "equivalent spacing" center bold size=7.2
:::

When the spacing is unsymmetrical the three capacitances are unequal. The line is transposed to make them equal. It is assumed that the charge per metre on a phase is the same in all three sections.

V_{ab} in section 1: [1/(2πε_{0})][q_{a} ln(D_{12}/r) + q_{b} ln(r/D_{12}) + q_{c} ln(D_{23}/D_{31})]

Section 2: [1/(2πε_{0})][q_{a} ln(D_{23}/r) + q_{b} ln(r/D_{23}) + q_{c} ln(D_{31}/D_{12})]

Section 3: [1/(2πε_{0})][q_{a} ln(D_{31}/r) + q_{b} ln(r/D_{31}) + q_{c} ln(D_{12}/D_{23})]

The average of the three is

V_{ab} = [1/(6πε_{0})][q_{a} ln(D_{12}D_{23}D_{31}/r³) + q_{b} ln(r³/(D_{12}D_{23}D_{31})) + q_{c} ln 1]

With D_{eq} = (D_{12}D_{23}D_{31})^{1/3}:

V_{ab} = [1/(2πε_{0})][q_{a} ln(D_{eq}/r) + q_{b} ln(r/D_{eq})]

Similarly V_{ac} = [1/(2πε_{0})][q_{a} ln(D_{eq}/r) + q_{c} ln(r/D_{eq})]

Adding and using V_{ab} + V_{ac} = 3V_{an} and q_{b} + q_{c} = −q_{a}:

3V_{an} = [3q_{a}/(2πε_{0})] ln(D_{eq}/r)

**C_{n} = 2πε_{0}/ln(D_{eq}/r) F/m to neutral**

It has the same form as for equilateral spacing, with D_{eq} in place of D.

**Double circuit and bundled lines**

**C_{n} = 2πε_{0}/ln(D_{m}/D_{sc}) F/m to neutral**

- D_{m} is the mutual GMD, the same as in the inductance formula.
- D_{sc} is the self GMD found with the **actual radius r** in place of r′. For a two-conductor bundle D_{sc} = √(rd). For a double circuit line D_{sA} = √(rD_{aa′}), and so on.

Bundling makes D_{sc} larger, so the capacitance rises.

**Example:** r = 1.5 cm, d = 40 cm, phases 10 m apart in a horizontal plane: D_{sc} = √(1.5 × 40) = 7.746 cm and D_{m} = 12.6 m. C_{n} = 0.05563/ln(1260/7.746) = **0.0109 μF/km**. A single conductor gives 0.0083 μF/km, so the bundle has 32% more.

**Problem**

D_{eq} = (4 × 4 × 8)^{1/3} = 5.04 m

ln(504/1) = 6.223

C_{n} = 0.05563/6.223 = **0.00894 μF/km**; for 50 km, C_{n} = **0.447 μF**

V_{ph} = 132/√3 = 76.21 kV

I_{C} = 314.16 × 0.447 × 10^{−6} × 76 210 = **10.7 A**

Charging power = √3 × 132 × 10.7 = 2447 kVAr = **2.45 MVAr**

# Module 3: Performance of Transmission Lines

## Classification of Lines and the Short Line :: Classify transmission lines. Derive the voltage regulation, efficiency and ABCD constants of a short line with a phasor diagram. A three phase line delivers 6 MW at 33 kV and 0.8 power factor lagging. The resistance is 5 Ω and the reactance 8 Ω per phase. Find the sending end voltage, regulation and efficiency. [10 marks]

**Classification**

| Line | Length | Voltage | Capacitance |
|---|---|---|---|
| Short | Up to about 80 km | Below 20 to 33 kV | Neglected |
| Medium | About 80 to 250 km | Up to 100 or 132 kV | Taken as lumped at one or two points |
| Long | Above 250 km | Above 100 kV | Taken as spread uniformly along the line |

**Two important terms**

**Voltage regulation** is the rise of the receiving end voltage when full load is removed, with the sending end voltage constant, as a percentage of the full load voltage.

**% regulation = (V_{R0} − V_{R})/V_{R} × 100**

**Efficiency = power delivered/power sent × 100**

**Short line**

:::fig Short line: circuit and phasor diagram for lagging power factor
type: draw
size: 460 103
line 20 23.6 180 23.6 navy
circle 20 83.6 2 fill=white
circle 20 23.6 2 fill=white
circle 180 83.6 2 fill=white
circle 180 23.6 2 fill=white
pline 22 83.6 43 83.6
pline 65 83.6 86 83.6
poly 43 79.6 65 79.6 65 87.6 43 87.6 thin fill=cream
text 54 91 "R" center size=7.2
pline 86 83.6 104 83.6 104 83.6 104.5 85.8 105.8 87.4 107.5 88 109.2 87.4 110.5 85.8 111 83.6 111 83.6 111.5 85.8 112.8 87.4 114.5 88 116.2 87.4 117.5 85.8 118 83.6 118 83.6 118.5 85.8 119.8 87.4 121.5 88 123.2 87.4 124.5 85.8 125 83.6 125 83.6 125.5 85.8 126.8 87.4 128.5 88 130.2 87.4 131.5 85.8 132 83.6 150 83.6
text 118 91 "X" center size=7.2
line 150 83.6 178 83.6 navy
text 30 51 "VS" center bold size=7.6
text 172 51 "VR" center bold size=7.6
arrow 155 83.6 168 83.6 red
text 160 90 "I" center bold size=7.6
poly 192 38.6 216 38.6 216 68.6 192 68.6 thin fill=cream
text 204 51.2 "load" center size=6.8
line 182 83.6 204 83.6 navy
line 204 83.6 204 68.6 navy
line 204 38.6 204 23.6 navy
line 182 23.6 204 23.6 navy
arrow 246 57.6 396 57.6 navy thick
text 331 47 "VR" left bold size=7.2
arrow 246 57.6 302 15.6 red thick
text 306 7 "I" left bold size=7.2
arrow 396 57.6 410.4 46.8 navy
text 401.2 40.6 "IR" center bold size=7.2
arrow 410.4 46.8 430.8 74 navy
text 428.6 57.8 "IX" left bold size=7.2
arrow 246 57.6 430.8 74 thick
text 332.4 72.2 "VS" right bold size=7.2
arc 246 57.6 24 -36.87 0
text 276 47 "φR" left size=7
:::

Capacitance is neglected, so I_{S} = I_{R} = I. The impedance per phase is Z = R + jX.

**V_{S} = V_{R} + IZ** (phasor sum)

From the phasor diagram, with load power factor cos φ_{R} lagging:

**V_{S} = √[(V_{R} cos φ_{R} + IR)² + (V_{R} sin φ_{R} + IX)²]**

cos φ_{S} = (V_{R} cos φ_{R} + IR)/V_{S}

Approximately, **V_{S} = V_{R} + IR cos φ_{R} + IX sin φ_{R}**

At no load V_{R0} = V_{S}, so

**% regulation = (IR cos φ_{R} ± IX sin φ_{R})/V_{R} × 100**, with + for lagging and − for leading power factor.

With a leading power factor the regulation can be zero (when tan φ_{R} = R/X) or negative.

**ABCD constants**

Comparing V_{S} = V_{R} + ZI_{R} and I_{S} = I_{R} with V_{S} = AV_{R} + BI_{R} and I_{S} = CV_{R} + DI_{R}:

**A = 1, B = Z, C = 0, D = 1**, and AD − BC = 1.

**Problem**

V_{R} = 33 000/√3 = 19 053 V per phase

I = 6 × 10⁶/(√3 × 33 000 × 0.8) = 131.2 A

V_{R} cos φ_{R} + IR = 15 242 + 656 = 15 898 V

V_{R} sin φ_{R} + IX = 11 432 + 1050 = 12 481 V

V_{S} = √(15 898² + 12 481²) = 20 212 V, or √3 × 20.21 = **35.0 kV line voltage**

Regulation = (20 212 − 19 053)/19 053 × 100 = **6.09%**

Loss = 3I²R = 3 × 131.2² × 5 = 258 kW

Efficiency = 6000/6258 × 100 = **95.9%**

## Medium Line: Nominal T Method :: Derive the sending end voltage and current of a medium transmission line by the nominal T method, with circuit and phasor diagram. Find the ABCD constants and show that AD − BC = 1. [10 marks]

In a medium line the charging current cannot be neglected. In the **nominal T method** the whole shunt admittance Y is placed at the middle of the line, and half of the series impedance on each side.

**Circuit**

:::fig Nominal T circuit
type: draw
size: 460 100.4
line 20 9 440 9 navy
circle 20 81 2 fill=white
circle 20 9 2 fill=white
circle 440 81 2 fill=white
circle 440 9 2 fill=white
pline 22 81 40 81
pline 62 81 80 81
poly 40 77 62 77 62 85 40 85 thin fill=cream
text 51 88.4 "R/2" center size=7.2
pline 80 81 95 81 95 81 95.5 83.2 96.8 84.8 98.5 85.4 100.2 84.8 101.5 83.2 102 81 102 81 102.5 83.2 103.8 84.8 105.5 85.4 107.2 84.8 108.5 83.2 109 81 109 81 109.5 83.2 110.8 84.8 112.5 85.4 114.2 84.8 115.5 83.2 116 81 116 81 116.5 83.2 117.8 84.8 119.5 85.4 121.2 84.8 122.5 83.2 123 81 138 81
text 109 88.4 "X/2" center size=7.2
line 138 81 230 81 navy
line 230 81 300 81 navy
pline 300 81 318 81
pline 340 81 358 81
poly 318 77 340 77 340 85 318 85 thin fill=cream
text 329 88.4 "R/2" center size=7.2
pline 358 81 373 81 373 81 373.5 83.2 374.8 84.8 376.5 85.4 378.2 84.8 379.5 83.2 380 81 380 81 380.5 83.2 381.8 84.8 383.5 85.4 385.2 84.8 386.5 83.2 387 81 387 81 387.5 83.2 388.8 84.8 390.5 85.4 392.2 84.8 393.5 83.2 394 81 394 81 394.5 83.2 395.8 84.8 397.5 85.4 399.2 84.8 400.5 83.2 401 81 416 81
text 387 88.4 "X/2" center size=7.2
line 416 81 438 81 navy
dot 230 81
dot 230 9
pline 230 81 230 47
pline 230 43 230 9
pline 222 47 238 47 thick
pline 222 43 238 43 thick
text 244 42.4 "Y = jωC" left size=7.2
text 32 42.4 "VS" center bold size=7.8
text 428 42.4 "VR" center bold size=7.8
arrow 150 81 176 81 red
text 163 87.4 "IS" center bold size=7.6
arrow 256 81 282 81 red
text 269 87.4 "IR" center bold size=7.6
arrow 230 77 230 59 red
text 224 64.4 "IC" right bold size=7.6
text 230 88.4 "V1" center bold size=7.6
:::

Let Z = R + jX be the total series impedance and Y = jωC the total shunt admittance, per phase.

**Derivation**

Voltage at the middle of the line:

V_{1} = V_{R} + I_{R}Z/2

Current in the capacitance:

I_{C} = YV_{1} = YV_{R} + I_{R}YZ/2

Sending end current:

I_{S} = I_{R} + I_{C}

**I_{S} = YV_{R} + (1 + YZ/2)I_{R}** … (1)

Sending end voltage:

V_{S} = V_{1} + I_{S}Z/2

V_{S} = V_{R} + I_{R}Z/2 + (Z/2)[YV_{R} + (1 + YZ/2)I_{R}]

**V_{S} = (1 + YZ/2)V_{R} + Z(1 + YZ/4)I_{R}** … (2)

**ABCD constants**

Comparing with V_{S} = AV_{R} + BI_{R} and I_{S} = CV_{R} + DI_{R}:

- **A = D = 1 + YZ/2**
- **B = Z(1 + YZ/4)**
- **C = Y**

A and D have no unit, B is in ohms and C in siemens.

**Proof of AD − BC = 1**

AD = (1 + YZ/2)² = 1 + YZ + Y²Z²/4

BC = YZ(1 + YZ/4) = YZ + Y²Z²/4

**AD − BC = 1**, so the line is a reciprocal network. A = D shows that it is symmetrical.

**Phasor diagram**

:::fig Phasor diagram of the nominal T method
type: draw
size: 460 177.4
arrow 60 106.6 310 106.6 navy thick
text 241 96 "VR" left bold size=7.2
arrow 310 106.6 323.6 96.4 navy
arrow 323.6 96.4 346.9 127.4 navy
arrow 60 106.6 346.9 127.4 thick
text 269.4 115.4 "V1" left bold size=7.2
arrow 346.9 127.4 359.3 134.5 red
arrow 359.3 134.5 343.1 162.6 red
arrow 60 106.6 343.1 162.6 navy thick
text 257.5 154 "VS" left bold size=7.2
arrow 60 106.6 184 13.6 red thick
text 190 7 "IR" left bold size=7.2
arrow 184 13.6 172.6 171.4 red
text 186.3 55.9 "IC" left bold size=7.2
arrow 60 106.6 172.6 171.4 red thick
text 116.3 127.4 "IS" center bold size=7.2
line 335.3 111.9 362 118.6 thin
text 365 116 "IR X/2" left size=7
line 316.8 101.5 344 90.6 thin
text 347 88 "IR R/2" left size=7
line 353.1 130.9 362 136.6 thin
text 365 134 "IS R/2" left size=7
line 351.2 148.6 362 162.6 thin
text 365 160 "IS X/2" left size=7
text 52 104 "O" right bold size=7.4
text 100 94 "φR" left size=7
:::

1. V_{R} is the reference. I_{R} lags it by φ_{R}.
2. I_{R}R/2 (parallel to I_{R}) and I_{R}X/2 (at 90° ahead of I_{R}) are added to V_{R}. This gives V_{1}.
3. I_{C} leads V_{1} by 90°. The sum of I_{R} and I_{C} is I_{S}.
4. I_{S}R/2 (parallel to I_{S}) and I_{S}X/2 (at 90° ahead of I_{S}) are added to V_{1}. This gives V_{S}.
5. The angle between V_{S} and I_{S} is φ_{S}.

**Regulation and efficiency**

At no load I_{R} = 0, so V_{R0} = V_{S}/A.

**% regulation = (|V_{S}|/|A| − |V_{R}|)/|V_{R}| × 100**

**Efficiency = 3V_{R}I_{R} cos φ_{R}/(3V_{S}I_{S} cos φ_{S}) × 100**

## Medium Line: Nominal π Method :: Derive the sending end voltage and current of a medium transmission line by the nominal π method, with circuit and phasor diagram, and find the ABCD constants. Compare it with the nominal T method. [10 marks]

In the **nominal π method** the shunt admittance is divided into two halves, Y/2 at the sending end and Y/2 at the receiving end. The whole series impedance Z is between them.

**Circuit**

:::fig Nominal π circuit
type: draw
size: 460 100.4
line 20 9 440 9 navy
circle 20 81 2 fill=white
circle 20 9 2 fill=white
circle 440 81 2 fill=white
circle 440 9 2 fill=white
line 22 81 160 81 navy
pline 160 81 184 81
pline 206 81 230 81
poly 184 77 206 77 206 85 184 85 thin fill=cream
text 195 88.4 "R" center size=7.2
pline 230 81 251 81 251 81 251.5 83.2 252.8 84.8 254.5 85.4 256.2 84.8 257.5 83.2 258 81 258 81 258.5 83.2 259.8 84.8 261.5 85.4 263.2 84.8 264.5 83.2 265 81 265 81 265.5 83.2 266.8 84.8 268.5 85.4 270.2 84.8 271.5 83.2 272 81 272 81 272.5 83.2 273.8 84.8 275.5 85.4 277.2 84.8 278.5 83.2 279 81 300 81
text 265 88.4 "X" center size=7.2
line 300 81 438 81 navy
dot 110 81
dot 110 9
dot 360 81
dot 360 9
pline 110 81 110 47
pline 110 43 110 9
pline 102 47 118 47 thick
pline 102 43 118 43 thick
text 124 42.4 "Y/2" left size=7.2
pline 360 81 360 47
pline 360 43 360 9
pline 352 47 368 47 thick
pline 352 43 368 43 thick
text 346 42.4 "Y/2" right size=7.2
text 32 42.4 "VS" center bold size=7.8
text 428 42.4 "VR" center bold size=7.8
arrow 50 81 76 81 red
text 63 87.4 "IS" center bold size=7.6
arrow 128 81 152 81 red
text 140 87.4 "IL" center bold size=7.6
arrow 390 81 416 81 red
text 403 87.4 "IR" center bold size=7.6
arrow 110 77 110 59 red
text 104 64.4 "IC2" right bold size=7.6
arrow 360 77 360 59 red
text 366 64.4 "IC1" left bold size=7.6
:::

**Derivation**

Current in the admittance at the receiving end:

I_{C1} = (Y/2)V_{R}

Current in the line:

I_{L} = I_{R} + I_{C1} = I_{R} + (Y/2)V_{R}

Sending end voltage:

V_{S} = V_{R} + I_{L}Z = V_{R} + Z[I_{R} + (Y/2)V_{R}]

**V_{S} = (1 + YZ/2)V_{R} + ZI_{R}** … (1)

Current in the admittance at the sending end:

I_{C2} = (Y/2)V_{S}

Sending end current:

I_{S} = I_{L} + I_{C2} = I_{R} + (Y/2)V_{R} + (Y/2)[(1 + YZ/2)V_{R} + ZI_{R}]

**I_{S} = Y(1 + YZ/4)V_{R} + (1 + YZ/2)I_{R}** … (2)

**ABCD constants**

- **A = D = 1 + YZ/2**
- **B = Z**
- **C = Y(1 + YZ/4)**

AD − BC = (1 + YZ/2)² − YZ(1 + YZ/4) = **1**

**Phasor diagram**

:::fig Phasor diagram of the nominal π method
type: draw
size: 460 169.3
arrow 60 106.6 310 106.6 navy thick
text 241 96 "VR" left bold size=7.2
arrow 310 106.6 337.3 101.3 navy
arrow 337.3 101.3 349.4 163.3 navy
arrow 60 106.6 349.4 163.3 navy thick
text 204.7 141.3 "VS" center bold size=7.2
arrow 60 106.6 184 13.6 red thick
text 190 7 "IR" left bold size=7.2
arrow 184 13.6 184 82.3 red
text 196 45.4 "IC1" left bold size=7.2
arrow 60 106.6 184 82.3 red thick
arrow 184 82.3 168.4 161.9 red
text 188.2 121.5 "IC2" left bold size=7.2
arrow 60 106.6 168.4 161.9 red thick
line 323.6 103.9 346 90.6 thin
text 349 88 "IL R" left size=7
line 343.3 132.3 352 136.6 thin
text 355 134 "IL X" left size=7
text 52 104 "O" right bold size=7.4
text 147.3 79.5 "IL" center bold size=7.2
text 120.7 154.3 "IS" center bold size=7.2
:::

1. V_{R} is the reference and I_{R} lags it by φ_{R}.
2. I_{C1} leads V_{R} by 90°. The sum of I_{R} and I_{C1} is I_{L}.
3. I_{L}R (parallel to I_{L}) and I_{L}X (at 90° ahead of I_{L}) added to V_{R} give V_{S}.
4. I_{C2} leads V_{S} by 90°. The sum of I_{L} and I_{C2} is I_{S}.

**Comparison**

| Point | Nominal T | Nominal π |
|---|---|---|
| Capacitance | Whole at the middle | Half at each end |
| Series impedance | Half on each side | Whole between the two halves |
| A = D | 1 + YZ/2 | 1 + YZ/2 |
| B | Z(1 + YZ/4) | Z |
| C | Y | Y(1 + YZ/4) |
| Extra node | Yes, at the middle | No |
| Use | Hand calculation | Preferred for load flow studies |

The two circuits are **approximate** and are not exactly equal to each other. Both give good results up to about 250 km.

## Problem on a Medium Line :: A 132 kV, 50 Hz, 120 km three phase line delivers 40 MW at 0.8 power factor lagging. Per phase per km the resistance is 0.15 Ω, the reactance 0.5 Ω and the shunt admittance j3 × 10^{−6} S. Find the sending end voltage, current and power factor, the regulation and the efficiency by the nominal T method. Check it by the nominal π method. [10 marks]

**Data per phase**

Z = 120(0.15 + j0.5) = 18 + j60 = 62.64∠73.3° Ω

Y = 120 × j3 × 10^{−6} = 3.6 × 10^{−4}∠90° S

V_{R} = 132 000/√3 = 76 210∠0° V

I_{R} = 40 × 10⁶/(√3 × 132 000 × 0.8) = 218.7 A

With the lagging power factor, I_{R} = 218.7∠−36.87° = 174.95 − j131.22 A

**Nominal T method**

:::fig Nominal T circuit of the line (values per phase)
type: draw
size: 460 98.4
line 20 9 440 9 navy
circle 20 71 2 fill=white
circle 20 9 2 fill=white
circle 440 71 2 fill=white
circle 440 9 2 fill=white
line 22 71 70 71 navy
poly 70 61 146 61 146 81 70 81 thin fill=cream
text 108 68.3 "9 + j30 Ω" center size=7.4
line 146 71 314 71 navy
poly 314 61 390 61 390 81 314 81 thin fill=cream
text 352 68.3 "9 + j30 Ω" center size=7.4
line 390 71 438 71 navy
dot 230 71
dot 230 9
pline 230 71 230 42
pline 230 38 230 9
pline 222 42 238 42 thick
pline 222 38 238 38 thick
text 244 37.4 "j0.00036 S" left size=7.2
text 30 37.4 "VS = ?" left bold size=7.4
text 430 37.4 "VR = 76 210 V" right bold size=7.4
arrow 400 71 424 71 red
text 408 86.4 "IR = 218.7 A" center bold size=7.2
text 230 78.4 "V1" center bold size=7.6
:::

V_{1} = V_{R} + I_{R}Z/2 = 76 210 + (174.95 − j131.22)(9 + j30)

V_{1} = 81 721 + j4068 = 81 823∠2.85° V

I_{C} = YV_{1} = j3.6 × 10^{−4}(81 721 + j4068) = −1.46 + j29.42 A

I_{S} = I_{R} + I_{C} = 173.49 − j101.80 = **201.2∠−30.4° A**

V_{S} = V_{1} + I_{S}Z/2 = 81 721 + j4068 + (173.49 − j101.80)(9 + j30)

V_{S} = 86 337 + j8356 = 86 740∠5.53° V per phase

**Line voltage = √3 × 86.74 = 150.2 kV**

φ_{S} = 5.53° + 30.40° = 35.93°

**Sending end power factor = cos 35.93° = 0.81 lagging**

**Regulation**

A = 1 + YZ/2 = 1 + j3.6 × 10^{−4}(18 + j60)/2 = 0.9892 + j0.0032

Magnitude of A = 0.9892

V_{R0} = 86 740/0.9892 = 87 687 V

Regulation = (87 687 − 76 210)/76 210 × 100 = **15.1%**

**Efficiency**

Sending end power = 3 × 86 740 × 201.15 × 0.8097 = 42.38 MW

Efficiency = 40/42.38 × 100 = **94.4%**

**Check by the nominal π method**

I_{C1} = (Y/2)V_{R} = j1.8 × 10^{−4} × 76 210 = j13.72 A

I_{L} = 174.95 − j117.50 A

V_{S} = 76 210 + (174.95 − j117.50)(18 + j60) = 86 409 + j8382 = 86 815∠5.54° V

I_{C2} = (Y/2)V_{S} = −1.51 + j15.55 A

I_{S} = 173.45 − j101.94 = 201.2∠−30.4° A

| Quantity | Nominal T | Nominal π |
|---|---|---|
| Sending end line voltage | 150.2 kV | 150.4 kV |
| Sending end current | 201.2 A | 201.2 A |
| Sending end power | 42.38 MW | 42.40 MW |
| Regulation | 15.1% | 15.2% |
| Efficiency | 94.4% | 94.3% |

The voltages found by the two methods agree within 0.1%.

## Long Line: Rigorous Solution :: Derive the voltage and current equations of a long transmission line by the rigorous method and express them in hyperbolic form. What are the propagation constant, surge impedance and surge impedance loading? [10 marks]

In a long line the resistance, inductance and capacitance are spread uniformly, so lumped circuits give large errors. The line is divided into small elements.

:::fig Element dx of a long line
type: draw
size: 460 125
circle 20 93 2 fill=white
circle 20 21 2 fill=white
line 22 93 170 93 navy
poly 170 85 230 85 230 101 170 101 thin fill=cream
text 200 90.3 "z dx" center size=7.4
line 230 93 438 93 navy
line 22 21 438 21 navy
circle 440 93 2 fill=white
circle 440 21 2 fill=white
dot 250 93
dot 250 21
line 250 93 250 69 navy
poly 233 45 267 45 267 69 233 69 thin fill=blue
text 250 54.3 "y dx" center size=7.4
line 250 45 250 21 navy
text 30 54.4 "VS" center bold size=7.8
text 430 54.4 "VR" center bold size=7.8
arrow 48 93 74 93 red
text 61 99.4 "IS" center bold size=7.6
arrow 396 93 420 93 red
text 408 99.4 "IR" center bold size=7.6
text 148 70.4 "V + dV" center bold size=7.4
text 292 70.4 "V" center bold size=7.6
arrow 140 93 162 93 red
text 150 99.4 "I + dI" center bold size=7.4
arrow 268 93 290 93 red
text 279 99.4 "I" center bold size=7.6
dim 165 115 256 115 "dx"
dim 256 7 440 7 "x"
line 256 93 256 119 cons
line 165 93 165 119 cons
:::

Let z = r + jωL be the series impedance and y = g + jωC the shunt admittance, per phase per metre. Take an element dx at a distance x from the **receiving end**. V and I are the voltage and current there.

**Differential equations**

Voltage across the element: dV = Iz dx, so dV/dx = zI … (1)

Current in the shunt path: dI = Vy dx, so dI/dx = yV … (2)

Differentiating (1) and using (2):

**d²V/dx² = zyV**

**Solution**

V = K_{1}e^{γx} + K_{2}e^{−γx}, where γ = √(zy) … (3)

From (1), I = (1/z) dV/dx = (1/Z_{c})[K_{1}e^{γx} − K_{2}e^{−γx}], where Z_{c} = √(z/y) … (4)

**Constants**

At x = 0, V = V_{R} and I = I_{R}:

V_{R} = K_{1} + K_{2} and I_{R}Z_{c} = K_{1} − K_{2}

K_{1} = (V_{R} + I_{R}Z_{c})/2 and K_{2} = (V_{R} − I_{R}Z_{c})/2

Putting these in (3) and (4):

V = V_{R}(e^{γx} + e^{−γx})/2 + I_{R}Z_{c}(e^{γx} − e^{−γx})/2

**V = V_{R} cosh γx + I_{R}Z_{c} sinh γx**

**I = I_{R} cosh γx + (V_{R}/Z_{c}) sinh γx**

At the sending end x = l:

**V_{S} = V_{R} cosh γl + I_{R}Z_{c} sinh γl**

**I_{S} = (V_{R}/Z_{c}) sinh γl + I_{R} cosh γl**

The first term of (3) is the **incident wave** and the second is the **reflected wave**.

**Propagation constant**

**γ = √(zy) = α + jβ** per metre

α is the **attenuation constant** (loss of amplitude) and β the **phase constant** (change of phase). The wavelength is λ = 2π/β, about 6000 km at 50 Hz.

**Surge impedance**

Z_{c} = √(z/y) is the characteristic impedance. For a line without losses it is the **surge impedance**

**Z_{0} = √(L/C)**, a pure resistance: about 400 Ω for an overhead line and 40 to 60 Ω for a cable.

**Surge impedance loading (SIL)**

It is the power delivered to a load equal to Z_{0}:

**SIL = (kV)²/Z_{0} MW**, where kV is the line voltage

At this load there is no reflected wave, and the reactive power produced by C equals that absorbed by L. So the voltage is the same all along the line. For 220 kV and 400 Ω, SIL = 220²/400 = **121 MW**.

## ABCD Constants and Equivalent Circuit of a Long Line :: Write the ABCD constants of short, medium and long lines. Obtain the equivalent π and T circuits of a long line. A 220 kV, 50 Hz line, 300 km long, has Z = 15 + j120 Ω and Y = j1.2 × 10^{−3} S per phase. It delivers 120 MW at 0.9 power factor lagging. Find the ABCD constants and the sending end voltage. [10 marks]

**ABCD constants**

Any line can be treated as a two-port network:

V_{S} = AV_{R} + BI_{R} and I_{S} = CV_{R} + DI_{R}

| Line | A = D | B | C |
|---|---|---|---|
| Short | 1 | Z | 0 |
| Medium, nominal T | 1 + YZ/2 | Z(1 + YZ/4) | Y |
| Medium, nominal π | 1 + YZ/2 | Z | Y(1 + YZ/4) |
| Long | cosh γl | Z_{c} sinh γl | (sinh γl)/Z_{c} |

In all cases **AD − BC = 1**. For the long line, cosh² γl − sinh² γl = 1.

**To calculate cosh and sinh**

γl = √(YZ) = αl + jβl

cosh γl = cosh αl cos βl + j sinh αl sin βl

sinh γl = sinh αl cos βl + j cosh αl sin βl

Or by series: A ≈ 1 + YZ/2 + (YZ)²/24, B ≈ Z(1 + YZ/6), C ≈ Y(1 + YZ/6)

**Equivalent circuits**

A nominal circuit is only approximate. An **equivalent circuit** gives exactly the same V_{S} and I_{S} as the long line.

:::fig Equivalent π and equivalent T circuits of a long line
type: draw
size: 460 100.6
circle 16 85.6 2 fill=white
circle 16 25.6 2 fill=white
circle 214 85.6 2 fill=white
circle 214 25.6 2 fill=white
line 18 85.6 82 85.6 navy
poly 82 76.6 148 76.6 148 94.6 82 94.6 thin fill=cream
text 115 83.1 "Zc sinh γl" center size=7
line 148 85.6 212 85.6 navy
line 18 25.6 212 25.6 navy
dot 48 85.6
dot 48 25.6
line 48 85.6 48 67.6 navy
poly 23 43.6 73 43.6 73 67.6 23 67.6 thin fill=blue
text 48 57.5 "(1/Zc)" center size=6.6
text 48 48.9 "tanh(γl/2)" center size=6.6
line 48 43.6 48 25.6 navy
dot 182 85.6
dot 182 25.6
line 182 85.6 182 67.6 navy
poly 157 43.6 207 43.6 207 67.6 157 67.6 thin fill=blue
text 182 57.5 "(1/Zc)" center size=6.6
text 182 48.9 "tanh(γl/2)" center size=6.6
line 182 43.6 182 25.6 navy
text 115 7 "equivalent π" center bold size=7.4
circle 246 85.6 2 fill=white
circle 246 25.6 2 fill=white
circle 444 85.6 2 fill=white
circle 444 25.6 2 fill=white
line 248 85.6 262 85.6 navy
poly 262 76.6 326 76.6 326 94.6 262 94.6 thin fill=cream
text 294 83.2 "Zc tanh(γl/2)" center size=6.8
line 326 85.6 364 85.6 navy
poly 364 76.6 428 76.6 428 94.6 364 94.6 thin fill=cream
text 396 83.2 "Zc tanh(γl/2)" center size=6.8
line 428 85.6 442 85.6 navy
line 248 25.6 442 25.6 navy
dot 345 85.6
dot 345 25.6
line 345 85.6 345 67.6 navy
poly 316 44.6 374 44.6 374 66.6 316 66.6 thin fill=blue
text 345 53.2 "(sinh γl)/Zc" center size=6.8
line 345 44.6 345 25.6 navy
text 345 7 "equivalent T" center bold size=7.4
:::

**Equivalent π:** let its series impedance be Z′ and each shunt admittance Y′/2. For a π circuit B = Z′ and A = 1 + Z′Y′/2. Equating these to the constants of the long line:

**Z′ = Z_{c} sinh γl = Z (sinh γl)/(γl)**

Y′/2 = (cosh γl − 1)/(Z_{c} sinh γl)

**Y′/2 = (1/Z_{c}) tanh(γl/2) = (Y/2) tanh(γl/2)/(γl/2)**

**Equivalent T:** in the same way

**Z′/2 = Z_{c} tanh(γl/2) and Y′ = (sinh γl)/Z_{c}**

For a short length the correction factors are nearly 1, and the equivalent circuit becomes the nominal circuit.

**Problem**

Z = 120.93∠82.88° Ω; Y = 1.2 × 10^{−3}∠90° S

γl = √(YZ) = 0.3809∠86.44° = 0.0237 + j0.3802

Z_{c} = √(Z/Y) = 317.5∠−3.56° Ω

βl = 0.3802 rad = 21.78°

cosh γl = 1.0003 × 0.9286 + j0.0237 × 0.3711 = 0.9289 + j0.0088

sinh γl = 0.0237 × 0.9286 + j1.0003 × 0.3711 = 0.0220 + j0.3712 = 0.3719∠86.6°

**A = D = 0.9289∠0.54°**

**B = 317.5∠−3.56° × 0.3719∠86.6° = 118.1∠83.05° Ω**

**C = 0.3719∠86.6°/(317.5∠−3.56°) = 1.171 × 10^{−3}∠90.17° S**

V_{R} = 220/√3 = 127.02 kV

I_{R} = 120 × 10⁶/(√3 × 220 000 × 0.9) = 349.9∠−25.84° A

AV_{R} = 117.98 + j1.12 kV

BI_{R} = 41.31∠57.21° = 22.37 + j34.72 kV

V_{S} = 140.35 + j35.84 = 144.9∠14.3° kV per phase

**Sending end line voltage = √3 × 144.9 = 250.9 kV**

## Ferranti Effect :: What is the Ferranti effect? Explain it with a phasor diagram and derive an expression for the rise in voltage. Why is it not seen in short lines? Find the receiving end voltage at no load of a 300 km, 50 Hz line without losses, if the sending end voltage is 220 kV. How is the effect controlled? [8 marks]

**Definition**

When a long or medium line is at **no load or a very light load**, the receiving end voltage becomes **higher than the sending end voltage**. This is the **Ferranti effect**.

**Reason**

At no load the only current is the charging current of the line capacitance. It leads the voltage by 90°. When it flows through the line reactance, the drop jI_{C}X is directly opposite to V_{R}. So V_{S} is nearly V_{R} − I_{C}X, which is smaller than V_{R}. The voltage therefore rises towards the receiving end.

**Phasor diagram** (nominal π circuit, I_{R} = 0)

:::fig Ferranti effect: phasor diagram at no load, and voltage along a 300 km line
type: draw
size: 460 126.6
arrow 50 31.6 220 31.6 navy thick
text 135 19 "VR (reference)" center bold size=7.4
arrow 50 31.6 50 101.6 red thick
text 44 97 "IC" right bold size=7.4
arrow 220 31.6 220 57.6 navy
text 226 43 "IC R" left bold size=7.2
arrow 220 57.6 158 57.6 navy
text 190 63 "IC X" center bold size=7.2
arrow 50 31.6 158 57.6 thick
text 98 53 "VS" center bold size=7.6
text 44 25 "O" right bold size=7.4
text 226 25 "A" left bold size=7.4
text 226 59 "B" left bold size=7.4
text 154 63 "D" center bold size=7.4
text 370 7 "km from the sending end" center size=7.2
arrow 310 31.6 438 31.6 navy
arrow 310 31.6 310 119.6 navy
pline 310.0 51.6 315.6 56 321.2 60.1 326.9 64.1 332.5 67.8 338.1 71.3 343.8 74.6 349.4 77.7 355.0 80.5 360.6 83.1 366.2 85.5 371.9 87.7 377.5 89.6 383.1 91.3 388.8 92.8 394.4 94 400.0 95.1 405.6 95.9 411.2 96.4 416.9 96.8 422.5 96.9 navy thick
pline 422.5 31.6 422.5 96.8 hidden
pline 310.0 96.8 422.5 96.8 hidden
dot 310.0 51.6
text 310 49 "" left bold size=7.5
text 304 49 "220" right size=7
text 304 94.2 "231.3" right size=7
text 422.5 22 "300" center size=7
text 315 114.6 "kV" left size=7.4
:::

- OA = V_{R}, the reference.
- I_{C}, the charging current, leads V_{R} by 90°.
- AB = I_{C}R, in phase with I_{C}.
- BD = I_{C}X, 90° ahead of I_{C}, so it is opposite to V_{R}.
- OD = V_{S}, which is **smaller than V_{R}**.

**Expression**

For the nominal π circuit at no load

V_{S} = (1 + YZ/2)V_{R}

Neglecting the resistance, Z = jωLl and Y = jωCl, where L and C are per km. So YZ = −ω²LCl².

V_{S} = (1 − ω²LCl²/2)V_{R}

V_{R} − V_{S} = (ω²l²/2)LC V_{R}

For an overhead line 1/√(LC) is nearly the velocity of light, v = 3 × 10⁵ km/s. So

**Rise in voltage = V_{R} − V_{S} = [ω²l²/(2v²)]V_{R}**

The rise is proportional to the **square of the length** and the square of the frequency.

By the exact method with no losses, V_{R} = V_{S}/cos βl, where β = ω/v.

**Why it is not seen in short lines**

The capacitance of a short line is very small, so the charging current is negligible. With l = 50 km the rise is only 0.14%. In cables the capacitance is large, so the effect is seen at shorter lengths.

**Problem**

β = ω/v = 314.16/(3 × 10⁵) = 1.047 × 10^{−3} rad/km

βl = 0.3142 rad = 18°

V_{R} = 220/cos 18° = 220/0.9511 = **231.3 kV**, a rise of **5.1%**

By the approximate formula, ω²l²/(2v²) = 0.3142²/2 = 0.049, or 4.9% of V_{R}.

**Bad effects and control**

The high voltage strains the insulation of the line, transformers and switchgear at the receiving end, and causes corona.

1. **Shunt reactors** are connected at the receiving end and at points on the line. They absorb the reactive power of the capacitance at light load.
2. Synchronous condensers are run under-excited, or static VAR compensators are used.
3. One of two parallel lines is switched off at light load.

# Module 4: Corona and Underground Cables

## Corona and Critical Voltages :: Explain corona and the factors that affect it. Derive the critical disruptive voltage and define the visual critical voltage. A 220 kV three phase line has conductors of radius 1 cm with a spacing of 5 m. The temperature is 30 °C and the pressure 74 cm of mercury. Take m_{0} = 0.85 and m_{v} = 0.75. Find the two critical voltages. [10 marks]

**Phenomenon**

Air always has a few free electrons. When the voltage between the conductors is raised, the field at the conductor surface becomes strong and these electrons move fast. When the gradient reaches about **30 kV/cm (peak)** they knock out other electrons from the air molecules. The air near the conductor is ionised and conducts.

**Corona** is the ionisation of the air round a conductor. It is seen as a **faint violet glow**, with a **hissing noise**, the smell of **ozone**, power loss and radio interference.

:::fig Corona round two conductors, and the gradient near one conductor
type: draw
size: 460 116
circle 70 57 29 thin fill=lav
line 83 57 92 57 red
line 82.4 61 95.7 65.3 red
line 80.5 64.6 87.8 69.9 red
line 77.6 67.5 85.9 78.8 red
line 74 69.4 76.8 77.9 red
line 70 70 70 84 red
line 66 69.4 63.2 77.9 red
line 62.4 67.5 54.1 78.8 red
line 59.5 64.6 52.2 69.9 red
line 57.6 61 44.3 65.3 red
line 57 57 48 57 red
line 57.6 53 44.3 48.7 red
line 59.5 49.4 52.2 44.1 red
line 62.4 46.5 54.1 35.2 red
line 66 44.6 63.2 36.1 red
line 70 44 70 30 red
line 74 44.6 76.8 36.1 red
line 77.6 46.5 85.9 35.2 red
line 80.5 49.4 87.8 44.1 red
line 82.4 53 95.7 48.7 red
circle 70 57 11 fill=blue
circle 190 57 29 thin fill=lav
line 203 57 212 57 red
line 202.4 61 215.7 65.3 red
line 200.5 64.6 207.8 69.9 red
line 197.6 67.5 205.9 78.8 red
line 194 69.4 196.8 77.9 red
line 190 70 190 84 red
line 186 69.4 183.2 77.9 red
line 182.4 67.5 174.1 78.8 red
line 179.5 64.6 172.2 69.9 red
line 177.6 61 164.3 65.3 red
line 177 57 168 57 red
line 177.6 53 164.3 48.7 red
line 179.5 49.4 172.2 44.1 red
line 182.4 46.5 174.1 35.2 red
line 186 44.6 183.2 36.1 red
line 190 44 190 30 red
line 194 44.6 196.8 36.1 red
line 197.6 46.5 205.9 35.2 red
line 200.5 49.4 207.8 44.1 red
line 202.4 53 215.7 48.7 red
circle 190 57 11 fill=blue
dim 70 11 190 11 "d"
text 70 54.4 "r" center bold size=7.6
text 130 54.4 "air" center italic size=7
text 130 98.4 "ionised air (violet glow)" center size=7
line 108 97 88 77 thin
line 152 97 172 77 thin
arrow 290 17 438 17 navy
arrow 290 17 290 109 navy
pline 318.0 84.2 320.8 78.1 323.6 73 326.4 68.7 329.2 65 332.0 61.8 334.8 59 337.6 56.5 340.4 54.3 343.2 52.4 346.0 50.6 348.8 49 351.6 47.5 354.4 46.2 357.2 45 360.0 43.9 362.8 42.8 365.6 41.9 368.4 41 371.2 40.2 374.0 39.4 376.8 38.7 379.6 38 382.4 37.4 385.2 36.8 388.0 36.2 390.8 35.7 393.6 35.2 396.4 34.7 399.2 34.2 402.0 33.8 404.8 33.4 407.6 33 410.4 32.6 413.2 32.3 416.0 31.9 418.8 31.6 421.6 31.3 navy thick
pline 318.0 17 318.0 84.2 hidden
pline 290.0 84.2 318.0 84.2 hidden
pline 290.0 65.4 418.8 65.4 red
text 318 7.4 "r" center size=7
text 385.2 69.8 "21.2 kV/cm (rms)" center size=7
text 436 7 "distance from the centre" right size=7.4
text 295 104 "gradient" left size=7.4
:::

**Factors that affect corona**

1. **Atmosphere:** in stormy and wet weather there are more ions, so corona starts at a lower voltage. Low pressure (hills) has the same effect.
2. **Conductor:** a larger diameter reduces corona. A rough, dirty or stranded surface increases it.
3. **Spacing:** a larger spacing reduces the gradient.
4. **Line voltage:** corona starts only when the voltage exceeds the critical value, and then rises fast.

**Critical disruptive voltage V_{d}**

It is the minimum phase voltage at which the air at the conductor surface breaks down.

For a phase voltage V, radius r and spacing d, the charge is q = 2πε_{0}V/ln(d/r). The gradient at the surface is

g = q/(2πε_{0}r) = V/[r ln(d/r)]

Breakdown occurs when g = g_{0} = 30 kV/cm peak = **21.2 kV/cm (rms)** at 76 cm of mercury and 25 °C. So V_{d} = g_{0}r ln(d/r).

**Corrections:** g_{0} is proportional to the air density factor

**δ = 3.92b/(273 + t)**, with b in cm of mercury and t in °C

The surface factor is m_{0} = 1 for a polished wire, 0.92 to 0.98 for a dirty wire and 0.80 to 0.87 for a stranded conductor.

**V_{d} = m_{0}g_{0}δr ln(d/r) kV per phase**

**Visual critical voltage V_{v}**

It is the minimum phase voltage at which the glow is seen all along the conductor. The glow needs energy, so the breakdown must reach a distance 0.3√(r/δ) cm from the surface. V_{v} is therefore higher than V_{d}:

**V_{v} = m_{v}g_{0}δr[1 + 0.3/√(δr)] ln(d/r) kV per phase**

m_{v} = 1 for a polished wire and 0.72 to 0.82 for a stranded conductor.

**Problem**

δ = 3.92 × 74/(273 + 30) = 0.957

ln(d/r) = ln(500/1) = 6.215

V_{d} = 0.85 × 21.2 × 0.957 × 1 × 6.215 = **107.2 kV per phase** (185.7 kV line)

V_{v} = 0.75 × 21.2 × 0.957 × 1 × [1 + 0.3/√0.957] × 6.215 = **123.6 kV per phase** (214.1 kV line)

The working voltage is 220/√3 = 127.0 kV per phase. It is above both values, so corona is present and visible.

## Corona Loss, Effects and Methods of Reducing Corona :: Write Peek's formula for corona loss. List the advantages and disadvantages of corona and the methods of reducing it. A 220 kV, 50 Hz line, 100 km long, has conductors of radius 1 cm spaced 5 m apart. The air density factor is 0.957 and the critical disruptive voltage is 107.2 kV per phase. Find the corona loss in fair weather and in foul weather. [10 marks]

**Corona loss**

Ions near the conductor move back and forth in the alternating field. The energy for this comes from the line and is lost as heat, light, sound and chemical action. For a voltage well above V_{d}, **Peek's formula** gives

**P = (242.2/δ)(f + 25)√(r/d) (V_{ph} − V_{d})² × 10^{−5} kW/km per phase**

f = frequency in Hz; V_{ph} = phase voltage and V_{d} = critical disruptive voltage, in kV; r and d in the same unit; δ = air density factor.

:::fig Corona loss against phase voltage for the 220 kV line of the problem
type: draw
size: 460 116
arrow 110 17 368 17 navy
arrow 110 17 110 109 navy
pline 110.0 17 115.6 17 121.1 17 126.7 17 132.2 17 137.8 17 143.3 17 148.9 17 154.4 17 160.0 17 165.6 17 171.1 17 176.7 17 182.2 17 187.8 17 193.3 17 198.9 17 204.4 17 210.0 17 215.6 17 221.1 17 226.7 17 232.2 17 237.8 17 243.3 17 248.9 17.3 254.4 18 260.0 18.9 265.6 20.2 271.1 21.9 276.7 23.9 282.2 26.2 287.8 28.8 293.3 31.8 298.9 35.1 304.4 38.8 310.0 42.8 315.6 47.1 321.1 51.8 326.7 56.8 332.2 62.1 337.8 67.8 343.3 73.8 348.9 80.1 354.4 86.8 360.0 93.8 navy thick
pline 110.0 17 115.6 17 121.1 17 126.7 17 132.2 17 137.8 17 143.3 17 148.9 17 154.4 17 160.0 17 165.6 17 171.1 17 176.7 17 182.2 17 187.8 17.2 193.3 17.7 198.9 18.6 204.4 19.8 210.0 21.4 215.6 23.2 221.1 25.5 226.7 28 232.2 30.9 237.8 34.1 243.3 37.7 248.9 41.6 254.4 45.8 260.0 50.3 265.6 55.2 271.1 60.5 276.7 66 red thick
text 181.7 7.4 "85.8" center size=7
text 241.1 7.4 "107.2" center size=7
text 325.6 32.2 "fair weather" left size=7
text 243.7 61.9 "foul weather" right size=7
text 366 7 "phase voltage (kV)" right size=7.4
text 115 104 "loss (kW/km per phase)" left size=7.4
:::

- The loss rises as the square of (V_{ph} − V_{d}).
- In **foul weather** V_{d} is taken as 0.8 of the fair weather value.
- The formula is good when V_{ph}/V_{d} is more than about 1.8. Near the critical voltage it gives too high a value, and **Peterson's formula** is more accurate.

**Advantages of corona**

1. The ionised air acts as a larger conductor. The virtual diameter rises and the electrostatic stress falls.
2. It works as a **safety valve**: the energy of a lightning or switching surge is used up as corona loss.

**Disadvantages**

1. Loss of power, so the efficiency falls.
2. **Ozone** is formed, which corrodes the conductor.
3. The charging current is not sinusoidal, and its **third harmonic** causes voltage drop and **interference** with communication lines.
4. Radio and television noise.

**Methods of reducing corona**

1. **Larger conductors:** use ACSR or hollow conductors, which have a large diameter for the same metal.
2. **Bundled conductors:** two to four sub-conductors per phase lower the surface gradient. This is the usual method at 400 kV and above.
3. **Larger spacing** between the conductors. The cost of the towers limits this.
4. **Smooth surfaces:** avoid scratches, and use rounded fittings and corona rings at the insulators.
5. In design, V_{d} is kept about 10% above the working voltage in fair weather.

**Problem**

V_{ph} = 220/√3 = 127.0 kV; √(r/d) = √(1/500) = 0.0447

**Fair weather**

P = (242.2/0.957) × 75 × 0.0447 × (127.0 − 107.2)² × 10^{−5} = 3.33 kW/km per phase

For three phases and 100 km: 3 × 100 × 3.33 = **998 kW**. Here V_{ph}/V_{d} is only 1.18, so the real loss will be lower than this.

**Foul weather**

V_{d} = 0.8 × 107.2 = 85.8 kV

P = (242.2/0.957) × 75 × 0.0447 × (127.0 − 85.8)² × 10^{−5} = 14.44 kW/km per phase

Total = 300 × 14.44 = **4331 kW**, more than four times the fair weather loss.

## Construction and Types of Underground Cables :: With a neat sketch, explain the construction of an underground cable. How are cables classified? Explain belted, screened and pressure cables. [10 marks]

An **underground cable** has one or more insulated conductors inside protecting covers. Cables are used in crowded cities, near airports, for crossing roads and rivers, and where appearance matters.

**Construction**

:::fig Cross-section of a three-core cable
type: draw
size: 460 161
circle 200 81 74 thin fill=green
circle 200 81 67 thin fill=white
circle 263.6 81 3 thin fill=grey
circle 263.3 87.6 3 thin fill=grey
circle 262.2 94.2 3 thin fill=grey
circle 260.5 100.7 3 thin fill=grey
circle 258.1 106.9 3 thin fill=grey
circle 255.1 112.8 3 thin fill=grey
circle 251.5 118.4 3 thin fill=grey
circle 247.3 123.6 3 thin fill=grey
circle 242.6 128.3 3 thin fill=grey
circle 237.4 132.5 3 thin fill=grey
circle 231.8 136.1 3 thin fill=grey
circle 225.9 139.1 3 thin fill=grey
circle 219.7 141.5 3 thin fill=grey
circle 213.2 143.2 3 thin fill=grey
circle 206.6 144.3 3 thin fill=grey
circle 200 144.6 3 thin fill=grey
circle 193.4 144.3 3 thin fill=grey
circle 186.8 143.2 3 thin fill=grey
circle 180.3 141.5 3 thin fill=grey
circle 174.1 139.1 3 thin fill=grey
circle 168.2 136.1 3 thin fill=grey
circle 162.6 132.5 3 thin fill=grey
circle 157.4 128.3 3 thin fill=grey
circle 152.7 123.6 3 thin fill=grey
circle 148.5 118.4 3 thin fill=grey
circle 144.9 112.8 3 thin fill=grey
circle 141.9 106.9 3 thin fill=grey
circle 139.5 100.7 3 thin fill=grey
circle 137.8 94.2 3 thin fill=grey
circle 136.7 87.6 3 thin fill=grey
circle 136.4 81 3 thin fill=grey
circle 136.7 74.4 3 thin fill=grey
circle 137.8 67.8 3 thin fill=grey
circle 139.5 61.3 3 thin fill=grey
circle 141.9 55.1 3 thin fill=grey
circle 144.9 49.2 3 thin fill=grey
circle 148.5 43.6 3 thin fill=grey
circle 152.7 38.4 3 thin fill=grey
circle 157.4 33.7 3 thin fill=grey
circle 162.6 29.5 3 thin fill=grey
circle 168.2 25.9 3 thin fill=grey
circle 174.1 22.9 3 thin fill=grey
circle 180.3 20.5 3 thin fill=grey
circle 186.8 18.8 3 thin fill=grey
circle 193.4 17.7 3 thin fill=grey
circle 200 17.4 3 thin fill=grey
circle 206.6 17.7 3 thin fill=grey
circle 213.2 18.8 3 thin fill=grey
circle 219.7 20.5 3 thin fill=grey
circle 225.9 22.9 3 thin fill=grey
circle 231.8 25.9 3 thin fill=grey
circle 237.4 29.5 3 thin fill=grey
circle 242.6 33.7 3 thin fill=grey
circle 247.3 38.4 3 thin fill=grey
circle 251.5 43.6 3 thin fill=grey
circle 255.1 49.2 3 thin fill=grey
circle 258.1 55.1 3 thin fill=grey
circle 260.5 61.3 3 thin fill=grey
circle 262.2 67.8 3 thin fill=grey
circle 263.3 74.4 3 thin fill=grey
circle 200 81 60 thin fill=cream
circle 200 81 54 thin fill=grey
circle 200 81 49 thin fill=white
circle 200 107 20 thin fill=cream
circle 200 107 12 thin fill=blue
circle 177.5 68 20 thin fill=cream
circle 177.5 68 12 thin fill=blue
circle 222.5 68 20 thin fill=cream
circle 222.5 68 12 thin fill=blue
line 200 107 300 146 thin
text 303 143.4 "core (conductor)" left size=7
line 216 116 300 130 thin
text 303 127.4 "insulation" left size=7
line 248 99 300 112 thin
text 303 109.4 "lead sheath" left size=7
line 256 92 300 94 thin
text 303 91.4 "bedding" left size=7
line 263.6 82 300 76 thin
text 303 73.4 "steel wire armouring" left size=7
line 269 62 300 56 thin
text 303 53.4 "serving" left size=7
line 196 81 104 126 thin
text 101 123.4 "jute filler" right size=7
:::

1. **Core (conductor):** stranded copper or aluminium, so that the cable is flexible.
2. **Insulation:** impregnated paper, PVC or XLPE. Its thickness depends on the voltage.
3. **Metallic sheath:** lead or aluminium. It keeps out moisture, gases and acids.
4. **Bedding:** jute or tape. It protects the sheath from corrosion and from injury by the armour.
5. **Armouring:** one or two layers of galvanised steel wire or tape. It protects the cable from mechanical injury.
6. **Serving:** jute or a PVC outer sheath. It protects the armour from the soil.

**Requirements:** high conductivity core, high insulation resistance and dielectric strength, moisture proof, strong, and flexible.

**Classification by voltage**

| Type | Voltage |
|---|---|
| Low tension (LT) | Up to 1 kV |
| High tension (HT) | Up to 11 kV |
| Super tension (ST) | 22 to 33 kV |
| Extra high tension (EHT) | 33 to 66 kV |
| Extra super voltage | 132 kV and above |

**Types of three-core cables**

:::fig Belted, H type and SL type three-core cables
type: draw
size: 460 149
circle 80 77.6 54 thin fill=grey
circle 80 77.6 49 thin fill=cream
circle 80 77.6 43 thin fill=white
circle 80 100.1 19 thin fill=cream
circle 80 100.1 11 thin fill=blue
circle 60.5 66.4 19 thin fill=cream
circle 60.5 66.4 11 thin fill=blue
circle 99.5 66.3 19 thin fill=cream
circle 99.5 66.3 11 thin fill=blue
text 80 7 "belted" center bold size=7.4
line 112 110.6 122 133.6 thin
text 122 137 "paper belt" center size=7
line 43 114.6 36 133.6 thin
text 40 137 "lead sheath" center size=7
circle 230 77.6 54 thin fill=grey
circle 230 77.6 49 thin fill=white
circle 230 101.1 21 thin fill=grey
circle 230 101.1 19 thin fill=cream
circle 230 101.1 11 thin fill=blue
circle 209.6 65.8 21 thin fill=grey
circle 209.6 65.8 19 thin fill=cream
circle 209.6 65.8 11 thin fill=blue
circle 250.4 65.8 21 thin fill=grey
circle 250.4 65.8 19 thin fill=cream
circle 250.4 65.8 11 thin fill=blue
text 230 7 "H type (screened)" center bold size=7.4
line 247 113.6 264 133.6 thin
text 264 137 "metallised paper screen" center size=7
circle 380 77.6 54 thin fill=green
circle 380 77.6 49 thin fill=white
circle 380 101.6 22.5 thin fill=grey
circle 380 101.6 17 thin fill=cream
circle 380 101.6 10.5 thin fill=blue
circle 359.2 65.6 22.5 thin fill=grey
circle 359.2 65.6 17 thin fill=cream
circle 359.2 65.6 10.5 thin fill=blue
circle 400.8 65.6 22.5 thin fill=grey
circle 400.8 65.6 17 thin fill=cream
circle 400.8 65.6 10.5 thin fill=blue
text 380 7 "SL type" center bold size=7.4
line 396 116.6 410 133.6 thin
text 404 137 "lead sheath on each core" center size=7
:::

**1. Belted cable (up to 11 kV, at most 22 kV)**

Each core is insulated with paper. A paper belt is wrapped round all three, and the gaps are filled with jute. The sheath covers the belt. The field is not radial, so **tangential stresses** act along the paper layers, where the paper is weak. Leakage currents heat the paper and form empty spaces (voids).

**2. Screened cable (22 to 66 kV)**

- **H type:** each core is covered with a metallised paper screen. The screens touch each other and the sheath, so all are at earth potential. The stress is purely radial, and the screens help to remove heat.
- **SL type:** each core has its own lead sheath, and there is no overall sheath. A fault between cores is less likely.

**3. Pressure cable (above 66 kV)**

In solid cables voids form in the paper when the cable is heated and cooled. The void breaks down by ionisation. In pressure cables this is prevented:

- **Oil-filled cable:** thin oil under pressure from reservoirs fills ducts in the core or the sheath. No voids can form. Used up to 400 kV.
- **Gas pressure cable:** dry nitrogen at 12 to 15 atmospheres surrounds the cable. The pressure closes the voids, so a higher voltage can be used.

**XLPE cables** have replaced most paper cables. They work at 90 °C, need no oil and no lead sheath, and are light and easy to joint.

## Insulation Resistance, Capacitance and Charging Current of a Cable :: Derive the insulation resistance and capacitance of a single-core cable. A 33 kV, 50 Hz three phase circuit uses three 2 km long single-core cables. The core diameter is 2 cm and the inner diameter of the sheath 5 cm. The resistivity of the insulation is 5 × 10^{12} Ω·m and its relative permittivity 3.5. Find the insulation resistance, capacitance and charging current. Explain the capacitance of a three-core cable. [10 marks]

**Insulation resistance**

The leakage current flows **radially** from the core to the sheath.

:::fig Radial leakage current in a single-core cable
type: draw
size: 460 125
circle 170 63 56 thin fill=grey
circle 170 63 50 thin fill=cream
circle 170 63 33 thin
circle 170 63 38 thin
circle 170 63 20 fill=blue thin
arrow 190.7 70.5 215.1 79.4 red
arrow 179.3 82.9 190.3 106.5 red
arrow 162.5 83.7 153.6 108.1 red
arrow 150.1 72.3 126.5 83.3 red
arrow 149.3 55.5 124.9 46.6 red
arrow 160.7 43.1 149.7 19.5 red
arrow 177.5 42.3 186.4 17.9 red
arrow 189.9 53.7 213.5 42.7 red
text 170 60.4 "core" center bold size=7.2
line 204 78 262 101 thin
text 265 98.4 "ring of radius x, thickness dx" left size=7
line 213 44 262 59 thin
text 265 56.4 "insulation of resistivity ρ" left size=7
line 222 79 262 81 thin
text 265 78.4 "sheath" left size=7
text 262 34.4 "red arrows: leakage current" left italic size=7
:::

Let r_{1} = core radius, r_{2} = inner radius of the sheath, l = length and ρ = resistivity of the insulation. A ring of radius x and thickness dx has the area 2πxl, so

dR = ρ dx/(2πxl)

R = [ρ/(2πl)] ∫_{r1}^{r2} dx/x

**R = [ρ/(2πl)] ln(r_{2}/r_{1})**

The insulation resistance is **inversely proportional to the length**: a longer cable has a smaller insulation resistance.

**Capacitance**

Let the charge on the core be q C/m. At a radius x the field is E = q/(2πε_{0}ε_{r}x).

V = ∫_{r1}^{r2} E dx = [q/(2πε_{0}ε_{r})] ln(r_{2}/r_{1})

**C = q/V = 2πε_{0}ε_{r}/ln(r_{2}/r_{1}) F/m = 0.0556ε_{r}/ln(r_{2}/r_{1}) μF/km**

**Charging current per phase: I_{C} = 2πfCV_{ph}**

**Problem**

r_{1} = 1 cm, r_{2} = 2.5 cm, ln 2.5 = 0.9163

R = [5 × 10^{12}/(2π × 2000)] × 0.9163 = **365 MΩ**

C = 0.05563 × 3.5/0.9163 = 0.2125 μF/km; for 2 km, C = **0.425 μF**

V_{ph} = 33/√3 = 19.05 kV

I_{C} = 314.16 × 0.425 × 10^{−6} × 19 053 = **2.54 A**

Charging power = 3 × 19.05 × 2.54 = **145 kVAr**

**Three-core cable**

:::fig Capacitances of a three-core cable and the equivalent star
type: draw
size: 460 153.6
circle 120 83.6 64 fill=grey
circle 120 83.6 59 thin fill=white
pline 120 113.6 120 126.9
pline 120 130.3 120 143.6
pline 125.5 126.9 114.5 126.9 thick
pline 125.5 130.3 114.5 130.3 thick
pline 120 113.6 107.9 92.6
pline 106.2 89.6 94 68.6
pline 103.1 95.3 112.6 89.8 thick
pline 101.4 92.4 110.9 86.9 thick
pline 94 68.6 82.5 62
pline 79.6 60.3 68 53.6
pline 79.8 66.7 85.3 57.2 thick
pline 76.8 65 82.3 55.5 thick
pline 94 68.6 118.3 68.6
pline 121.7 68.6 146 68.6
pline 118.3 63.1 118.3 74.1 thick
pline 121.7 63.1 121.7 74.1 thick
pline 146 68.6 157.5 61.9
pline 160.4 60.2 172 53.6
pline 154.7 57.2 160.2 66.7 thick
pline 157.7 55.5 163.2 65 thick
pline 146 68.6 133.8 89.6
pline 132.1 92.6 120 113.6
pline 138.6 92.4 129.1 86.9 thick
pline 136.9 95.3 127.4 89.8 thick
circle 120 113.6 7 thin fill=blue
circle 94 68.6 7 thin fill=blue
circle 146 68.6 7 thin fill=blue
text 130 131 "Cs" left bold size=7.2
text 96 95 "Cc" right bold size=7.2
text 144 95 "Cc" left bold size=7.2
text 120 54 "Cc" center bold size=7.2
arrow 200 83.6 246 83.6 red
pline 350 81.6 350 104.6
pline 350 108.6 350 131.6
pline 358 104.6 342 104.6 thick
pline 358 108.6 342 108.6 thick
circle 350 134.6 4 thin fill=blue
pline 350 81.6 330.1 70.1
pline 326.6 68.1 306.7 56.6
pline 326.1 77 334.1 63.2 thick
pline 322.6 75 330.6 61.2 thick
circle 304.1 55.1 4 thin fill=blue
pline 350 81.6 369.9 70.1
pline 373.4 68.1 393.3 56.6
pline 365.9 63.2 373.9 77 thick
pline 369.4 61.2 377.4 75 thick
circle 395.9 55.1 4 thin fill=blue
dot 350 81.6
text 362 81 "N" left bold size=7.6
text 364 106 "Cn = Cs + 3Cc" left bold size=7.4
text 120 7 "cores and sheath" center bold size=7.2
text 350 23 "per phase to neutral" center bold size=7.2
:::

There is a capacitance C_{c} between each pair of cores and C_{s} between each core and the sheath. The three C_{c} in delta are equal to 3C_{c} per phase in star. So the capacitance to neutral is

**C_{n} = C_{s} + 3C_{c}**

**Measurement**

1. Join the three cores together and measure to the sheath: C_{1} = 3C_{s}.
2. Join two cores to the sheath and measure to the third: C_{2} = C_{s} + 2C_{c}.

**C_{n} = 3C_{2}/2 − C_{1}/6**

**Example:** C_{1} = 0.9 μF and C_{2} = 0.5 μF give C_{s} = 0.3 μF, C_{c} = 0.1 μF and C_{n} = 0.75 − 0.15 = **0.6 μF**. At 11 kV, I_{C} = 314.16 × 0.6 × 10^{−6} × 6351 = **1.20 A**.

## Dielectric Stress and Capacitance Grading :: Derive the expressions for maximum and minimum dielectric stress in a single-core cable and the most economical core diameter. What is grading? Explain capacitance grading. A cable has a core of 2 cm diameter and a sheath of 6 cm inner diameter. It is graded with three dielectrics of relative permittivity 5, 4 and 3, all worked at a peak stress of 40 kV/cm. Find the working voltage. [10 marks]

**Dielectric stress**

Let d = core diameter, D = inner diameter of the sheath and V = voltage of the core to the sheath. At a radius x

g = q/(2πε_{0}ε_{r}x) and V = [q/(2πε_{0}ε_{r})] ln(D/d)

**g = V/[x ln(D/d)]**

:::fig Single-core cable and the stress in its insulation
type: draw
size: 460 139.6
circle 100 77.6 56 thin fill=grey
circle 100 77.6 51 thin fill=cream
circle 100 77.6 20 thin fill=blue
arrow 100 77.6 118 85.6 thin
text 104 69 "d/2" center bold size=7
arrow 100 77.6 62 111.6 thin
text 68 93 "D/2" center bold size=7
text 100 7 "cable cross-section" center bold size=7.2
arrow 230 37.6 428 37.6 navy
arrow 230 37.6 230 131.6 navy
pline 285.9 106.4 291.1 100.5 296.4 95.5 301.6 91.3 306.8 87.6 312.1 84.4 317.3 81.6 322.6 79.1 327.8 76.9 333.0 74.9 338.3 73.1 343.5 71.5 348.8 70 354.0 68.6 359.2 67.3 364.5 66.2 369.7 65.1 navy thick
pline 285.9 37.6 285.9 106.4 hidden
pline 369.7 37.6 369.7 65.1 hidden
dot 285.9 106.4
text 290.9 106.8 "gmax = 20.8" left bold size=7.5
dot 369.7 65.1
text 374.7 64.5 "gmin = 8.3" left bold size=7.5
text 285.9 28 "d/2" center size=7
text 369.7 28 "D/2" center size=7
text 426 27.6 "x (cm)" right size=7.4
text 235 126.6 "g (kV/cm)" left size=7.4
:::

The stress is greatest at the core surface (x = d/2) and least at the sheath (x = D/2):

**g_{max} = 2V/[d ln(D/d)] and g_{min} = 2V/[D ln(D/d)]**

g_{max}/g_{min} = D/d

**Most economical core diameter**

For fixed V and D, g_{max} is least when d ln(D/d) is greatest:

d/dd [d ln(D/d)] = ln(D/d) − 1 = 0

**ln(D/d) = 1, or D/d = e = 2.718**, and then g_{max} = 2V/d

**Grading of cables**

The outer layers of the insulation carry a small stress and are not well used. **Grading** is the method of making the stress more uniform. There are two methods: **capacitance grading and intersheath grading**.

**Capacitance grading**

Layers of different permittivity are used. The material with the **highest permittivity is placed next to the core**.

:::fig Cable graded with three dielectrics, and the stress in the layers
type: draw
size: 460 139
circle 100 70 63 thin fill=grey
circle 100 70 58 thin fill=cream
circle 100 70 38 thin fill=green
circle 100 70 29 thin fill=pink
circle 100 70 20 thin fill=blue
text 100 67.4 "core" center bold size=7
line 125 70 172 100 thin
text 175 97.4 "ε1 = 5" left size=7
line 133 64 172 78 thin
text 175 75.4 "ε2 = 4" left size=7
line 147 50 172 56 thin
text 175 53.4 "ε3 = 3" left size=7
arrow 250 30 438 30 navy
arrow 250 30 250 128 navy
pline 295.0 30 295.0 105 295.0 105 296.9 102 298.8 99.2 300.6 96.7 302.5 94.3 304.4 92.1 306.2 90 306.2 105 309.4 101.1 312.5 97.5 315.6 94.3 318.8 91.4 321.9 88.7 325.0 86.2 325.0 105 328.8 101.4 332.5 98.2 336.3 95.2 340.0 92.5 343.8 90 347.5 87.7 351.3 85.6 355.0 83.6 358.8 81.7 362.5 80 366.3 78.4 370.0 76.9 373.8 75.5 377.5 74.1 381.3 72.9 385.0 71.7 385.0 30 navy thick
pline 250.0 105 412.0 105 hidden
text 295 20.4 "1" center size=7
text 308.2 20.4 "1.25" center size=7
text 329 20.4 "1.67" center size=7
text 385 20.4 "3" center size=7
text 244 102.4 "40" right size=7
text 436 20 "x (cm)" right size=7.4
text 255 123 "g (kV/cm)" left size=7.4
:::

Let the layers have ε_{1} > ε_{2} > ε_{3} and outer diameters d_{1}, d_{2} and D. The maximum stress in each layer is at its inner surface:

g_{1} = q/(πε_{0}ε_{1}d), g_{2} = q/(πε_{0}ε_{2}d_{1}), g_{3} = q/(πε_{0}ε_{3}d_{2})

If all the layers are worked at the same maximum stress,

**ε_{1}d = ε_{2}d_{1} = ε_{3}d_{2}**

The total voltage is

**V = (g_{max}/2)[d ln(d_{1}/d) + d_{1} ln(d_{2}/d_{1}) + d_{2} ln(D/d_{2})]**

**Drawback:** only a few suitable materials are available, and their permittivity may change with time.

**Problem**

d_{1} = 5 × 2/4 = **2.5 cm**; d_{2} = 5 × 2/3 = **3.33 cm**

V_{1} = 20 × 2 × ln(2.5/2) = 8.93 kV

V_{2} = 20 × 2.5 × ln(3.33/2.5) = 14.38 kV

V_{3} = 20 × 3.33 × ln(6/3.33) = 39.19 kV

V = 62.5 kV peak = **44.2 kV (rms) per phase**, or 76.5 kV line voltage

Without grading, V = 20 × 2 × ln(6/2) = 43.9 kV peak = 31.1 kV rms. Grading raises the working voltage by **42%** for the same size.

## Intersheath Grading :: Explain intersheath grading of cables and its drawbacks. A single-core cable for a 66 kV three phase system has a 2 cm core, a 3.2 cm intersheath and a sheath of 5 cm inner diameter. The maximum stress is the same in both layers. Find the maximum stress and the voltage of the intersheath. Compare with a cable without an intersheath. [8 marks]

**Principle**

One uniform dielectric is used, but thin **metal intersheaths** are placed in it between the core and the sheath. Each intersheath is kept at a fixed voltage by connecting it to a tapping of an auxiliary transformer. So the voltage is divided between the layers as wanted, and the stress is more uniform.

:::fig Cable with one intersheath fed from an auxiliary transformer, and the stress
type: draw
size: 460 145
circle 90 69 61 thin fill=grey
circle 90 69 56 thin fill=cream
circle 90 69 37 thin fill=grey
circle 90 69 34 thin fill=cream
circle 90 69 20 thin fill=blue
text 90 66.4 "core" center bold size=7
line 90 89 90 139 navy
line 90 139 196 139 navy
line 196 139 196 127 navy
pline 196 127 196 110 196 110 201.5 108.8 205.5 105.6 206.9 101.2 205.5 96.9 201.5 93.7 196 92.5 196 92.5 201.5 91.3 205.5 88.1 206.9 83.8 205.5 79.4 201.5 76.2 196 75 196 75 201.5 73.8 205.5 70.6 206.9 66.2 205.5 61.9 201.5 58.7 196 57.5 196 57.5 201.5 56.3 205.5 53.1 206.9 48.8 205.5 44.4 201.5 41.2 196 40 196 23
line 196 23 196 13 navy
line 189 13 203 13 navy
line 191.5 10 200.5 10 navy
line 194 7 198 7 navy
pline 116.0 95 130.0 111 170.0 111 170.0 77 196.0 77 navy
dot 90 89
dot 116 95
dot 196 77
dot 196 77
line 151 69 170 29 navy
line 170 29 196 29 navy
text 213 104.4 "V1" left bold size=7.6
text 213 46.4 "V2" left bold size=7.6
text 152 115.4 "intersheath" center size=6.8
arrow 270 29 438 29 navy
arrow 270 29 270 127 navy
pline 315.7 29 315.7 91 315.7 91 319.1 86.7 322.6 83 326.0 79.6 329.4 76.7 332.9 74.1 336.3 71.8 339.7 69.7 343.1 67.8 343.1 91 348.3 87 353.4 83.4 358.6 80.2 363.7 77.4 368.9 74.9 374.0 72.6 379.1 70.6 384.3 68.7 384.3 29 navy thick
pline 315.7 109.2 320.0 102.3 324.3 96.5 328.6 91.6 332.9 87.3 337.1 83.6 341.4 80.3 345.7 77.4 350.0 74.8 354.3 72.5 358.6 70.4 362.9 68.5 367.1 66.7 371.4 65.1 375.7 63.7 380.0 62.3 384.3 61.1 red thick
text 315.7 19.4 "1" center size=7
text 343.1 19.4 "1.6" center size=7
text 384.3 19.4 "2.5" center size=7
text 311.7 88.4 "45.5" right size=7
text 311.7 106.6 "58.8" right size=7
text 326.9 106.8 "red: without intersheath" left size=7
text 436 19 "x (cm)" right size=7.4
text 275 122 "g (kV/cm)" left size=7.4
:::

**Derivation**

Let d = core diameter, d_{1} = intersheath diameter and D = sheath diameter.

V_{1} = voltage between the core and the intersheath, V_{2} = voltage between the intersheath and the sheath. The maximum stress in each layer is

g_{1max} = 2V_{1}/[d ln(d_{1}/d)] and g_{2max} = 2V_{2}/[d_{1} ln(D/d_{1})]

The dielectric is the same, so both are made equal to g_{max}:

V_{1} = (g_{max}/2) d ln(d_{1}/d) and V_{2} = (g_{max}/2) d_{1} ln(D/d_{1})

The voltages are in phase, so

**V = V_{1} + V_{2} = (g_{max}/2)[d ln(d_{1}/d) + d_{1} ln(D/d_{1})]**

**Drawbacks**

1. The intersheaths are thin and may be damaged when the cable is laid.
2. The charging current flows in the intersheaths and may overheat them.
3. An auxiliary transformer with tappings is needed.
4. The construction is costly and complicated.

So intersheath grading is seldom used. Oil-filled, gas pressure and XLPE cables are preferred.

**Problem**

Peak phase voltage V = 66 × √2/√3 = 53.9 kV

d = 2 cm, d_{1} = 3.2 cm, D = 5 cm

V_{1} = (g_{max}/2) × 2 × ln(3.2/2) = 0.470g_{max}

V_{2} = (g_{max}/2) × 3.2 × ln(5/3.2) = 0.714g_{max}

53.9 = 1.184g_{max}

**g_{max} = 45.5 kV/cm (peak)**

V_{1} = 0.470 × 45.5 = 21.4 kV

**V_{2} = 0.714 × 45.5 = 32.5 kV peak = 23.0 kV rms**, which is the voltage of the intersheath to earth.

Without the intersheath: g_{max} = 2 × 53.9/(2 × ln 2.5) = 58.8 kV/cm

The intersheath reduces the maximum stress by **22.6%**.

**Comparison of the two methods**

| Point | Capacitance grading | Intersheath grading |
|---|---|---|
| Dielectric | Two or more materials | One material |
| Metal layers | None | One or more |
| Stress made even by | Difference in permittivity | Fixed voltages of the intersheaths |
| Auxiliary transformer | Not needed | Needed |
| Main difficulty | Few suitable materials | Damage and heating of intersheaths |

## Dielectric Loss, Thermal Rating and Specification of Cables :: Explain dielectric loss and thermal rating of a cable. The cable circuit of 33 kV, 50 Hz has a capacitance of 0.425 μF per phase and a loss tangent of 0.01. Find the dielectric loss. Compare ac and dc cables. State the limitations and the specification of power cables. [10 marks]

**Dielectric loss**

A cable is a capacitor with an imperfect dielectric. So the current leads the voltage by a little less than 90°. The difference is the **loss angle δ**.

:::fig Equivalent circuit of the cable insulation and its phasor diagram
type: draw
size: 460 122.4
circle 30 101 2 fill=white
circle 30 25 2 fill=white
line 32 101 180 101 navy
line 32 25 180 25 navy
pline 110 101 110 65
pline 110 61 110 25
pline 102 65 118 65 thick
pline 102 61 118 61 thick
text 123 60.4 "C" left size=7.2
pline 180 101 180 74
pline 180 52 180 25
poly 176 74 176 52 184 52 184 74 thin fill=cream
text 190 60.4 "R" left size=7.2
dot 110 101
dot 110 25
arrow 46 101 70 101 red
text 58 107.4 "I" center bold size=7.6
arrow 110 93 110 77 red
text 104 82.4 "IC" right bold size=7.4
arrow 180 97 180 81 red
text 174 85.4 "IR" right bold size=7.4
text 38 60.4 "V" left bold size=7.8
arrow 280 25 420 25 navy thick
text 426 22.4 "V" left bold size=7.8
arrow 280 25 280 115 thick
text 274 108.4 "IC" right bold size=7.6
arrow 280 25 308 115 red thick
text 314 110.4 "I" left bold size=7.8
arrow 280 25 308 25 red thick
text 296 12.4 "IR" center bold size=7.4
line 308 25 308 115 hidden
text 289 80.4 "δ" center bold size=7.6
arc 280 25 18 0 72.7
text 291 29.4 "φ" center bold size=7.4
:::

The current has two parts: the charging current I_{C} = ωCV and a small loss current I_{R} = V/R in phase with V.

tan δ = I_{R}/I_{C} = 1/(ωCR)

Power loss = VI_{R} = VI_{C} tan δ

**P = ωCV² tan δ watts per phase**

It depends on the square of the voltage, so it is important above about 33 kV. It is present even at no load.

**Problem:** P = 314.16 × 0.425 × 10^{−6} × 19 053² × 0.01 = 485 W per phase, or **1454 W** for three phases.

**Thermal rating**

The current rating of a cable is limited by the temperature its insulation can bear: about 70 °C for PVC and 90 °C for XLPE. Heat is produced by the **core loss I²R, the dielectric loss, and the sheath and armour losses**. It passes through the thermal resistance of the insulation, the covers and the soil.

In steady state, heat produced = temperature rise/thermal resistance. Neglecting the small losses, for n cores

nI²R = θ/S

**I = √[θ/(nRS)]**

θ = temperature rise above the soil, R = conductor resistance per metre at the working temperature, S = total thermal resistance for one metre (thermal ohm metre).

**Example:** θ = 70 − 25 = 45 °C, n = 3, R = 0.12 × 10^{−3} Ω/m, S = 1.25: I = √[45/(3 × 0.12 × 10^{−3} × 1.25)] = **316 A**

**Comparison of ac and dc cables**

| Point | AC cable | DC cable |
|---|---|---|
| Charging current | Large, limits the length | None in steady state |
| Dielectric loss | Present | Practically none |
| Sheath loss, skin effect | Present | Absent |
| Working stress | Lower | Higher for the same insulation |
| Stress distribution | Set by permittivity | Set by resistivity, changes with temperature |
| Length | About 50 km without compensation | Very long, as in sea cables |

**Limitations of cables**

1. Cost is several times that of an overhead line, and rises fast with voltage.
2. Heat escapes slowly, so the current rating is lower.
3. The large charging current limits the length of ac cables.
4. Faults are difficult to find and repair.
5. Jointing and tapping need skilled work.

**Specification of a power cable**

It should state: rated voltage and earthing of the system, number of cores and their area, conductor material, insulation, screen, armour, outer sheath, length, and the standard.

**Example:** 11 kV (earthed), 3 core × 240 mm², aluminium conductor, XLPE insulated, steel strip armoured, PVC sheathed cable (A2XFY), to IS 7098 Part 2.

# Module 5: Distribution Systems, Reliability and Power Quality

## Primary AC Distribution Systems :: Explain, with single line diagrams, the radial, parallel, loop and interconnected primary distribution systems. Compare them. [10 marks]

The **primary distribution system** carries power from the substation to the distribution transformers. It is a three-phase, three-wire system at 11 kV in India (3.3, 6.6 or 33 kV are also used).

**1. Radial feeder**

:::fig Radial feeders, and parallel feeders to one load
type: draw
size: 460 159.4
text 110 147.4 "radial" center bold size=7.6
poly 9 67 63 67 63 89 9 89 thin fill=cream
text 36 75.5 "substation" center size=7
line 63 78 72 78 navy
line 72 34 72 126 thick
line 72 122 206 122 navy
dot 106 122
line 106 122 106 115 navy
circle 106 111 4.6 fill=white
circle 106 106 4.6
arrow 106 101.4 106 91 navy
dot 150 122
line 150 122 150 115 navy
circle 150 111 4.6 fill=white
circle 150 106 4.6
arrow 150 101.4 150 91 navy
dot 194 122
line 194 122 194 115 navy
circle 194 111 4.6 fill=white
circle 194 106 4.6
arrow 194 101.4 194 91 navy
line 72 38 206 38 navy
dot 106 38
line 106 38 106 31 navy
circle 106 27 4.6 fill=white
circle 106 22 4.6
arrow 106 17.4 106 7 navy
dot 150 38
line 150 38 150 31 navy
circle 150 27 4.6 fill=white
circle 150 22 4.6
arrow 150 17.4 150 7 navy
dot 194 38
line 194 38 194 31 navy
circle 194 27 4.6 fill=white
circle 194 22 4.6
arrow 194 17.4 194 7 navy
text 140 126.4 "feeder 1" center size=7
text 140 42.4 "feeder 2" center size=7
text 66 75.4 "" left size=7.2
text 350 147.4 "parallel" center bold size=7.6
poly 235 67 289 67 289 89 235 89 thin fill=cream
text 262 75.5 "substation" center size=7
line 289 78 298 78 navy
line 298 50 298 106 thick
line 298 100 390 100 navy
poly 306.5 96.5 313.5 96.5 313.5 103.5 306.5 103.5 thin fill=white
poly 374.5 96.5 381.5 96.5 381.5 103.5 374.5 103.5 thin fill=white
line 298 56 390 56 navy
poly 306.5 52.5 313.5 52.5 313.5 59.5 306.5 59.5 thin fill=white
poly 374.5 52.5 381.5 52.5 381.5 59.5 374.5 59.5 thin fill=white
line 390 50 390 106 thick
arrow 390 78 412 78 navy
poly 413 66 455 66 455 90 413 90 thin fill=green
text 434 75.5 "load" center size=7
text 344 104.4 "feeder 1" center size=7
text 344 60.4 "feeder 2" center size=7
text 344 35.4 "circuit breaker at each end" center italic size=6.8
:::

Separate feeders go out from the substation, and each feeds its transformers from **one end only**.

- **Advantages:** it is the simplest system, with the lowest first cost. Protection is easy, since power flows one way.
- **Disadvantages:** the part near the substation is heavily loaded. A fault on the feeder cuts off all consumers beyond it. The voltage at the far end changes much with the load.
- **Use:** short distances, rural areas and light loads.

**2. Parallel feeders**

Two or more feeders run from the same substation to the load, and each normally shares the load. When one fails it is switched off at both ends, and the other carries the whole load. The reliability is higher than for one radial feeder, but the cost is nearly double. It is used for hospitals, water works and important industries.

**3. Loop (ring main) feeder**

:::fig Loop (ring main) feeder, and an interconnected system with two substations
type: draw
size: 460 171
text 110 159 "loop feeder" center bold size=7.6
pline 60.0 49.6 190.0 49.6 190.0 129.6 60.0 129.6 60.0 49.6 navy thick
poly 40 77.6 80 77.6 80 101.6 40 101.6 thin fill=cream
text 60 91.5 "sub-" center size=6.8
text 60 82.9 "station" center size=6.8
dot 100 129.6
dot 100 49.6
line 100 129.6 100 122.6 navy
circle 100 118.6 4.6 fill=white
circle 100 113.6 4.6
arrow 100 109 100 98.6 navy
line 100 49.6 100 42.6 navy
circle 100 38.6 4.6 fill=white
circle 100 33.6 4.6
arrow 100 29 100 18.6 navy
dot 150 129.6
dot 150 49.6
line 150 129.6 150 122.6 navy
circle 150 118.6 4.6 fill=white
circle 150 113.6 4.6
arrow 150 109 150 98.6 navy
line 150 49.6 150 42.6 navy
circle 150 38.6 4.6 fill=white
circle 150 33.6 4.6
arrow 150 29 150 18.6 navy
poly 77 126.6 83 126.6 83 132.6 77 132.6 thin fill=white
poly 122 126.6 128 126.6 128 132.6 122 132.6 thin fill=white
poly 169 126.6 175 126.6 175 132.6 169 132.6 thin fill=white
poly 77 46.6 83 46.6 83 52.6 77 52.6 thin fill=white
poly 122 46.6 128 46.6 128 52.6 122 52.6 thin fill=white
poly 169 46.6 175 46.6 175 52.6 169 52.6 thin fill=white
text 350 159 "interconnected" center bold size=7.6
pline 290.0 49.6 410.0 49.6 410.0 129.6 290.0 129.6 290.0 49.6 navy thick
poly 270 77.6 310 77.6 310 101.6 270 101.6 thin fill=cream
text 290 91.5 "sub-" center size=6.8
text 290 82.9 "station 1" center size=6.8
poly 390 77.6 430 77.6 430 101.6 390 101.6 thin fill=cream
text 410 91.5 "sub-" center size=6.8
text 410 82.9 "station 2" center size=6.8
dot 328 129.6
dot 328 49.6
line 328 129.6 328 122.6 navy
circle 328 118.6 4.6 fill=white
circle 328 113.6 4.6
arrow 328 109 328 98.6 navy
line 328 49.6 328 42.6 navy
circle 328 38.6 4.6 fill=white
circle 328 33.6 4.6
arrow 328 29 328 18.6 navy
dot 372 129.6
dot 372 49.6
line 372 129.6 372 122.6 navy
circle 372 118.6 4.6 fill=white
circle 372 113.6 4.6
arrow 372 109 372 98.6 navy
line 372 49.6 372 42.6 navy
circle 372 38.6 4.6 fill=white
circle 372 33.6 4.6
arrow 372 29 372 18.6 navy
poly 305 126.6 311 126.6 311 132.6 305 132.6 thin fill=white
poly 347 126.6 353 126.6 353 132.6 347 132.6 thin fill=white
poly 389 126.6 395 126.6 395 132.6 389 132.6 thin fill=white
poly 305 46.6 311 46.6 311 52.6 305 52.6 thin fill=white
poly 347 46.6 353 46.6 353 52.6 347 52.6 thin fill=white
poly 389 46.6 395 46.6 395 52.6 389 52.6 thin fill=white
text 230 7 "white squares: switches that isolate a faulty section" center italic size=6.8
:::

The feeder starts at the substation, goes round the area and **returns to the substation**. Every transformer can be fed from two sides.

- A faulty section is isolated by opening the switches at its two ends, and all the other loads keep their supply.
- The voltage variation is smaller, because the current divides into two paths.
- The conductor must be able to carry the whole load of the ring.
- It is the common system in cities.

**4. Interconnected (network) system**

The feeder ring is supplied by **two or more substations**.

- The supply continues even if a whole substation fails, so the reliability is the highest.
- Any area can be fed from another substation in peak hours, so the reserve capacity needed is less and the losses fall.
- The fault current is large, and the protection is complicated and costly.

**Comparison**

| Point | Radial | Parallel | Loop | Interconnected |
|---|---|---|---|---|
| Paths to a load | One | Two, from one bus | Two, round the ring | Many |
| First cost | Lowest | High | Medium | Highest |
| Reliability | Lowest | Good | High | Highest |
| Voltage at the far end | Poor | Good | Good | Best |
| Protection | Simple | Needs directional relays | Needs directional relays | Complicated |
| Use | Villages, small towns | Important single loads | Cities | Large cities |

## Secondary AC Distribution Systems :: Explain the three phase four wire and the single phase two wire secondary distribution systems with circuit diagrams. State the function of the neutral and compare the two systems. [8 marks]

The **secondary distribution system** takes power from the distribution transformer to the consumers. It works at 400/230 V, 50 Hz.

**Three phase, four wire system**

:::fig Three phase four wire secondary distribution
type: draw
size: 460 143.6
line 118 127.6 440 127.6 navy thick
text 446 125 "R" left bold size=7.6
line 118 103.6 440 103.6 navy thick
text 446 101 "Y" left bold size=7.6
line 118 79.6 440 79.6 navy thick
text 446 77 "B" left bold size=7.6
line 118 55.6 440 55.6 thick
text 446 53 "N" left bold size=7.6
poly 50 45.6 110 45.6 110 137.6 50 137.6 thin fill=cream
text 80 97.8 "11 kV/400 V" center size=6.8
text 80 89.2 "transformer" center size=6.8
text 80 80.6 "delta–star" center size=6.8
line 110 127.6 118 127.6 navy
line 110 103.6 118 103.6 navy
line 110 79.6 118 79.6 navy
line 110 55.6 118 55.6 navy
line 124 55.6 124 43.6 navy
line 117 43.6 131 43.6 navy
line 119.5 40.6 128.5 40.6 navy
line 122 37.6 126 37.6 navy
dot 168 127.6
line 168 127.6 168 29.6 navy
dot 180 103.6
line 180 103.6 180 41.6 navy
dot 192 79.6
line 192 79.6 192 29.6 navy
circle 180 29.6 12 fill=blue
text 180 27 "M" center bold size=8
text 180 7 "400 V motor" center size=7
dot 250 127.6
dot 268 55.6
line 250 127.6 250 35.6 navy
line 268 55.6 268 35.6 navy
circle 259 29.6 7 fill=cream
line 250 35.6 253 32.6 navy
line 268 35.6 265 32.6 navy
text 259 27 "×" center bold size=9
dot 300 103.6
dot 318 55.6
line 300 103.6 300 35.6 navy
line 318 55.6 318 35.6 navy
circle 309 29.6 7 fill=cream
line 300 35.6 303 32.6 navy
line 318 35.6 315 32.6 navy
text 309 27 "×" center bold size=9
dot 350 79.6
dot 368 55.6
line 350 79.6 350 35.6 navy
line 368 55.6 368 35.6 navy
circle 359 29.6 7 fill=cream
line 350 35.6 353 32.6 navy
line 368 35.6 365 32.6 navy
text 359 27 "×" center bold size=9
text 309 7 "230 V lamps, one phase and neutral" center size=7
dim 400 103.6 400 127.6 "400 V"
dim 424 55.6 424 79.6 "230 V"
:::

The secondary of the 11 kV/400 V delta–star transformer has its star point earthed. Four wires are taken out: R, Y, B and the neutral N.

- Between any two lines: **400 V**, for three-phase motors.
- Between a line and the neutral: 400/√3 = **230 V**, for lamps, fans and other single-phase loads.
- The single-phase loads are shared as equally as possible among the three phases.

**Function of the neutral**

1. It gives two voltages from one system.
2. It carries the out-of-balance current I_{N} = I_{R} + I_{Y} + I_{B} (phasor sum).
3. It keeps the voltage of each phase at 230 V, even when the loads are unequal.
4. It is earthed, so the voltage to earth is limited and a fault to earth is cleared quickly.

If the loads are balanced the neutral carries no current. So it is usually made half the size of a line conductor. No fuse or single-pole switch is put in the neutral.

**Single phase, two wire system**

One line and the neutral are taken from the four-wire distributor, or from a small single-phase transformer. It gives 230 V only. It is used for houses, shops and street lights, for loads up to about 5 kW, and in villages with small loads.

**Conductor needed**

Let the same power P be sent the same distance with the same loss W, the same voltage V to neutral and unity power factor.

Single phase: I_{1} = P/V and W = 2I_{1}²R_{1}

Three phase: I_{3} = P/(3V) and W = 3I_{3}²R_{3} (balanced load)

2P²R_{1}/V² = 3P²R_{3}/(9V²), so R_{3} = 6R_{1} and a_{3} = a_{1}/6

Volume ratio with a half-size neutral = 3.5a_{3}/(2a_{1}) = 3.5/12 = **0.29**

So the three phase four wire system needs only about 29% of the conductor of the single phase system.

**Comparison**

| Point | Three phase, four wire | Single phase, two wire |
|---|---|---|
| Wires | R, Y, B, N | One phase and N |
| Voltages | 400 V and 230 V | 230 V only |
| Loads | Motors, lighting and mixed loads | Small single-phase loads |
| Conductor for the same power | About 29% | 100% |
| Power | Constant with time | Pulsates at 100 Hz |
| Use | Streets, factories, large buildings | Houses and shops |

## AC Distributors with Concentrated Loads :: Explain how to solve ac distributors with concentrated loads when the power factors are referred (i) to the receiving end voltage and (ii) to the load voltages. A single phase distributor AB, 350 m long and fed at A, supplies 100 A at 0.9 power factor lagging at C, 200 m from A, and 120 A at 0.8 lagging at B. The go and return impedance is 0.25 + j0.12 Ω per km and V_{B} = 230 V. Find the voltage at A, with the power factors referred to V_{B}. [10 marks]

**Difference from dc distributors**

1. The voltage drops are due to resistance **and** reactance.
2. Currents and voltages are added as **phasors**.
3. The power factor of a load may be given with respect to the voltage at the far end, or to the voltage at its own point.

:::fig AC distributor with two concentrated loads, and its phasor diagram
type: draw
size: 460 118.2
line 30 92.2 220 92.2 navy thick
dot 30 92.2
dot 130 92.2
dot 220 92.2
text 30 99.6 "A" center bold size=7.8
text 130 99.6 "C" center bold size=7.8
text 220 99.6 "B" center bold size=7.8
arrow 130 92.2 130 58.2 red
arrow 220 92.2 220 58.2 red
text 130 45.6 "I1 at cos φ1" center bold size=7.2
text 214 45.6 "I2 at cos φ2" center bold size=7.2
text 80 80.6 "R1 + jX1" center size=7
text 176 80.6 "R2 + jX2" center size=7
text 80 98.6 "I1 + I2" center bold size=7.2
text 176 98.6 "I2" center bold size=7.2
arrow 262 82.2 382 82.2 navy thick
text 322 71.6 "VB" center bold size=7.2
arrow 382 82.2 402 91.2 navy
text 402 79.1 "VCB" left bold size=7.2
arrow 402 91.2 434 112.2 navy
text 432 95.1 "VAC" left bold size=7.2
arrow 262 82.2 434 112.2 navy thick
text 348 104.6 "VA" center bold size=7.2
arrow 262 82.2 309.1 60.2 red
text 321.1 59.6 "I1" left bold size=7.2
arrow 262 82.2 302.1 37.6 red
text 296.1 28 "I2" right bold size=7.2
arrow 262 82.2 349.3 15.6 red thick
text 357.3 7 "I1 + I2" left bold size=7.2
:::

Let the distributor AB be fed at A, with loads I_{1} at cos φ_{1} at C and I_{2} at cos φ_{2} at B. Let the impedances be Z_{AC} = R_{1} + jX_{1} and Z_{CB} = R_{2} + jX_{2}.

**(i) Power factors referred to the receiving end voltage V_{B}**

V_{B} is the reference phasor, V_{B} = V_{B} + j0.

I_{2} = I_{2}(cos φ_{2} − j sin φ_{2}) and I_{1} = I_{1}(cos φ_{1} − j sin φ_{1})

Current in CB = I_{2}; current in AC = I_{1} + I_{2}

Drop in CB: V_{CB} = I_{2}(R_{2} + jX_{2})

Drop in AC: V_{AC} = (I_{1} + I_{2})(R_{1} + jX_{1})

**V_{A} = V_{B} + V_{CB} + V_{AC}**

**(ii) Power factors referred to the respective load voltages**

Now φ_{1} is the angle between I_{1} and V_{C}, not V_{B}.

1. Find V_{C} = V_{B} + I_{2}Z_{CB} = V_{C}∠α.
2. The angle of I_{1} from the reference V_{B} is −φ_{1} + α, so I_{1} = I_{1}∠(α − φ_{1}).
3. Find I_{AC} = I_{1} + I_{2} (phasor sum) and V_{A} = V_{C} + I_{AC}Z_{AC}.

**Problem**

Z_{AC} = 0.2(0.25 + j0.12) = 0.05 + j0.024 Ω

Z_{CB} = 0.15(0.25 + j0.12) = 0.0375 + j0.018 Ω

I_{2} = 120(0.8 − j0.6) = 96 − j72 A

I_{1} = 100(0.9 − j0.436) = 90 − j43.6 A

I_{AC} = 186 − j115.6 = 219∠−31.9° A

V_{CB} = (96 − j72)(0.0375 + j0.018) = 4.90 − j0.97 V

V_{AC} = (186 − j115.6)(0.05 + j0.024) = 12.07 − j1.32 V

V_{A} = 230 + 4.90 + 12.07 − j2.29 = 246.97 − j2.29

**V_{A} = 247.0∠−0.53° V**

The total drop is **17 V**, or 6.9% of 247 V.

**With the power factors referred to the load voltages:** V_{C} = 234.9 − j0.97 = 234.9∠−0.24° V. So I_{1} = 100∠−(25.84° + 0.24°) = 89.8 − j44.0 A and V_{A} = 246.97 − j2.31 V. The result is almost the same, because the angle α is very small in a short distributor.

## Unbalanced Loads and Disconnection of the Neutral :: What is the effect of disconnecting the neutral in a three phase four wire system? Resistances of 20 Ω, 40 Ω and 80 Ω are connected between the R, Y and B phases and the neutral of a 400/230 V system. Find the neutral current. Then find the voltage across each load if the neutral wire breaks. [10 marks]

**With the neutral connected**

Each load is directly across its phase and the neutral. So it gets 230 V whatever the other loads are. The neutral carries the phasor sum of the three currents.

**With the neutral disconnected**

:::fig Loads with the neutral broken, and the shift of the star point from N to N′
type: draw
size: 460 135
circle 30 115.6 2 fill=white
text 25 113 "R" right size=7.2
line 32 115.6 90 115.6 navy
pline 90 115.6 114 115.6
pline 136 115.6 160 115.6
poly 114 111.6 136 111.6 136 119.6 114 119.6 thin fill=cream
text 125 123 "20 Ω" center size=7.2
line 160 115.6 180 115.6 navy
circle 30 83.6 2 fill=white
text 25 81 "Y" right size=7.2
line 32 83.6 90 83.6 navy
pline 90 83.6 114 83.6
pline 136 83.6 160 83.6
poly 114 79.6 136 79.6 136 87.6 114 87.6 thin fill=cream
text 125 91 "40 Ω" center size=7.2
line 160 83.6 180 83.6 navy
circle 30 51.6 2 fill=white
text 25 49 "B" right size=7.2
line 32 51.6 90 51.6 navy
pline 90 51.6 114 51.6
pline 136 51.6 160 51.6
poly 114 47.6 136 47.6 136 55.6 114 55.6 thin fill=cream
text 125 59 "80 Ω" center size=7.2
line 160 51.6 180 51.6 navy
line 180 115.6 180 21.6 navy
dot 180 83.6
dot 180 51.6
text 188 81 "N′" left bold size=7.8
circle 30 21.6 2 fill=white
text 25 19 "N" right size=7.2
line 32 21.6 90 21.6 navy
line 120 21.6 180 21.6 navy
text 105 19 "×" center bold size=12
text 105 7 "neutral broken" center size=7
line 350 103.9 391.8 31.5 cons
line 350 55.6 350 103.9 hidden
arrow 356 72.8 350 103.9 red thick
line 391.8 31.5 308.2 31.4 cons
line 350 55.6 391.8 31.5 hidden
arrow 356 72.8 391.8 31.5 navy thick
line 308.2 31.4 350 103.9 cons
line 350 55.6 308.2 31.4 hidden
arrow 356 72.8 308.2 31.4 thick
dot 350 55.6
dot 356 72.8
text 347 44 "N" center bold size=7.6
text 363 74.3 "N′" left bold size=7.6
text 350 110.3 "R 150.6 V" center bold size=7.2
text 396.8 28.9 "Y 260.8 V" left bold size=7.2
text 303.2 28.8 "B 301.1 V" right bold size=7.2
:::

- The sum of the three currents must now be zero, because there is no return path.
- The loads become an unbalanced star without neutral. The star point moves away from the potential of the supply neutral (**neutral shift**).
- The voltage across each load now depends on its resistance. The phase with the **light load (high resistance) gets a voltage higher than 230 V**, and lamps and appliances there may burn out. The phase with the heavy load gets a low voltage.
- If only two phases are loaded, the two loads are **in series across 400 V**.
- If the three loads are exactly equal, nothing changes.
- The metal body of an appliance connected to the neutral can reach a dangerous voltage.

So the neutral must never have a fuse or a single-pole switch. It must be strong, well jointed, and earthed at several points.

**Problem: neutral connected**

Take V_{R} = 230∠0°, V_{Y} = 230∠−120°, V_{B} = 230∠120° V.

I_{R} = 230/20 = 11.5 A; I_{Y} = 230/40 = 5.75 A; I_{B} = 230/80 = 2.875 A

I_{N} = 11.5∠0° + 5.75∠−120° + 2.875∠120°

= 11.5 − (2.875 + j4.98) − (1.4375 − j2.49) = 7.19 − j2.49

**I_{N} = 7.61 A**

**Neutral broken**

By Millman's theorem, the voltage of the load star point N′ above the supply neutral is

V_{N′N} = (V_{R}/20 + V_{Y}/40 + V_{B}/80)/(1/20 + 1/40 + 1/80)

= (7.19 − j2.49)/0.0875 = 82.1 − j28.5 = 86.9∠−19.1° V

Voltages across the loads:

V_{R}′ = 230 − 82.1 + j28.5 = 147.9 + j28.5, so **|V_{R}′| = 150.6 V**

V_{Y}′ = −115 − j199.2 − 82.1 + j28.5 = −197.1 − j170.7, so **|V_{Y}′| = 260.8 V**

V_{B}′ = −115 + j199.2 − 82.1 + j28.5 = −197.1 + j227.6, so **|V_{B}′| = 301.1 V**

| Phase | Load | Voltage before | Voltage after | Power before | Power after |
|---|---|---|---|---|---|
| R | 20 Ω | 230 V | 150.6 V | 2645 W | 1134 W |
| Y | 40 Ω | 230 V | 260.8 V | 1323 W | 1700 W |
| B | 80 Ω | 230 V | 301.1 V | 661 W | 1134 W |

The lightly loaded phase B has 31% overvoltage, and its load takes 71% more power, so it is likely to burn out.

**If phase B is also open:** 20 Ω and 40 Ω are in series across 400 V. The voltages are 400 × 20/60 = 133 V and 400 × 40/60 = 267 V.

## Reliability: Definition, Failure and Probability Concepts :: Define reliability, failure, failure rate, MTBF and availability. Explain the bathtub curve and the probability concepts used in reliability. Derive the reliability of components in series and in parallel. A supply consists of a transformer (0.98), a line (0.95) and a breaker (0.99) in series. Find the reliability, and its value when a second equal line is added in parallel. [10 marks]

**Definitions**

- **Reliability** is the probability that a device or system performs its function adequately, for the period intended, under the given operating conditions.
- **Failure** is the end of the ability of a component to perform its function. It may be sudden or gradual, and partial or complete.
- **Failure rate λ** is the number of failures per unit time.
- **MTBF** (mean time between failures) = 1/λ
- **Outage** is the state when a component is not available. It may be forced or scheduled.
- **Availability** = MTBF/(MTBF + MTTR), where MTTR is the mean time to repair.

**Failure rate and age**

:::fig Bathtub curve: failure rate against age
type: draw
size: 460 112
arrow 90 17 388 17 navy
arrow 90 17 90 105 navy
pline 92.9 76.8 95.8 70.2 98.7 64.6 101.6 59.8 104.5 55.7 107.4 52.3 110.3 49.3 113.2 46.8 116.1 44.7 119.0 42.8 121.9 41.3 124.8 40 127.7 38.8 130.6 37.9 133.5 37 136.4 36.3 139.3 35.7 142.2 35.2 145.1 34.8 148.0 34.4 150.9 34.1 153.8 33.8 156.7 33.6 159.6 33.4 162.5 33.3 165.4 33.1 171.2 33.1 177.0 33.1 182.8 33.1 188.6 33.1 194.4 33.1 200.2 33.1 206.0 33.1 211.8 33.1 217.6 33.1 223.4 33.1 229.2 33.1 235.0 33.1 240.8 33.1 246.6 33.1 252.4 33.1 258.2 33.1 264.0 33.1 269.8 33.1 275.6 33.1 281.4 33.1 287.2 33.1 293.0 33.1 298.8 33.1 301.7 33.1 304.6 33.2 307.5 33.4 310.4 33.8 313.3 34.3 316.2 35 319.1 35.9 322.0 36.9 324.9 38 327.8 39.3 330.7 40.8 333.6 42.4 336.5 44.1 339.4 46 342.3 48.1 345.2 50.3 348.1 52.7 351.0 55.2 353.9 57.9 356.8 60.7 359.7 63.7 362.6 66.9 365.5 70.1 368.4 73.6 371.3 77.2 374.2 80.9 377.1 84.8 navy thick
pline 162.5 17 162.5 86.6 hidden
pline 301.7 17 301.7 86.6 hidden
text 133.2 80.2 "early failures" center size=7
text 232.1 49.7 "useful life, λ constant" center size=7
text 332.1 83 "wear-out" center size=7
text 386 7 "age" right size=7.4
text 95 100 "failure rate λ" left size=7.4
:::

1. **Early failures (infant mortality):** due to defects in material and workmanship. They are removed by testing.
2. **Useful life:** the failure rate is low and constant. Failures are by chance, such as lightning.
3. **Wear-out:** the rate rises because of ageing. It is delayed by maintenance and replacement.

In the useful life the reliability for a time t is

**R(t) = e^{−λt}**

**Example:** λ = 0.05 failure per year. MTBF = 20 years, and for 5 years R = e^{−0.25} = **0.779**.

**Probability concepts**

Let R be the probability of success and Q the probability of failure.

1. R + Q = 1
2. Independent events: P(A and B) = P(A) × P(B)
3. Mutually exclusive events: P(A or B) = P(A) + P(B)
4. For any two events: P(A or B) = P(A) + P(B) − P(A and B)
5. For n equal components the terms of **(R + Q)^{n} = 1** give the probability of 0, 1, 2, … failures (binomial distribution).

**Series and parallel systems**

:::fig Series and parallel systems
type: draw
size: 460 111.6
arrow 10 63.6 30 63.6 navy
poly 32 48.6 72 48.6 72 78.6 32 78.6 thin fill=blue
text 52 61.1 "R1" center size=7
poly 92 48.6 132 48.6 132 78.6 92 78.6 thin fill=blue
text 112 61.1 "R2" center size=7
arrow 72 63.6 92 63.6 navy
poly 152 48.6 192 48.6 192 78.6 152 78.6 thin fill=blue
text 172 61.1 "Rn" center size=7
arrow 132 63.6 152 63.6 navy
arrow 192 63.6 214 63.6 navy
text 112 27 "series: all must work" center bold size=7.4
line 250 63.6 270 63.6 navy
line 270 31.6 270 95.6 navy
line 270 95.6 310 95.6 navy
poly 310 85.6 350 85.6 350 105.6 310 105.6 thin fill=green
text 330 92.9 "R1" center size=7.4
line 350 95.6 390 95.6 navy
line 270 63.6 310 63.6 navy
poly 310 53.6 350 53.6 350 73.6 310 73.6 thin fill=green
text 330 60.9 "R2" center size=7.4
line 350 63.6 390 63.6 navy
line 270 31.6 310 31.6 navy
poly 310 21.6 350 21.6 350 41.6 310 41.6 thin fill=green
text 330 28.9 "Rn" center size=7.4
line 350 31.6 390 31.6 navy
line 390 31.6 390 95.6 navy
arrow 390 63.6 414 63.6 navy
text 330 7 "parallel: one must work" center bold size=7.4
dot 270 63.6
dot 390 63.6
:::

**Series:** the system works only if **all** the components work.

**R_{s} = R_{1} × R_{2} × … × R_{n}**

It is lower than the reliability of the weakest component. A radial feeder is an example.

**Parallel:** the system fails only if **all** the components fail.

Q_{p} = Q_{1} × Q_{2} × … × Q_{n}

**R_{p} = 1 − (1 − R_{1})(1 − R_{2}) … (1 − R_{n})**

It is higher than the reliability of the best component. This is why duplicate lines are used (redundancy).

**Problem**

One line: R = 0.98 × 0.95 × 0.99 = **0.922**

Two lines in parallel: R_{p} = 1 − (1 − 0.95)² = 0.9975

R = 0.98 × 0.9975 × 0.99 = **0.968**

The probability of failure falls from 7.8% to 3.2%.

## Limitations of Distribution Systems and Reliability Aids :: State the limitations of distribution systems. Explain the reliability aids used to improve the supply. Define SAIFI, SAIDI, CAIDI and ASAI. A feeder with 2000 consumers has three interruptions in a year: 400 consumers for 1.5 h, 1000 for 0.5 h and 150 for 4 h. Find the indices. [10 marks]

Most of the interruptions felt by consumers begin in the distribution system, because it is long, mostly radial and close to people and trees.

**Limitations of distribution systems**

1. **Radial layout:** there is only one path, so one fault cuts off many consumers.
2. **Long low voltage lines:** they cause high I²R loss and low voltage at the far end.
3. **Small conductors and overloaded transformers:** the load grows faster than the network.
4. **Low power factor** of motors and pumps, which raises the current and the loss.
5. **Unbalanced loads** on the three phases, with a heavy neutral current.
6. **Exposure** to lightning, wind, trees, birds, animals and vehicles.
7. **Poor maintenance** and old equipment, loose joints and poor earthing.
8. **Little automatic control**, so faults are found late and the supply is restored slowly.

**Reliability aids**

:::fig Radial feeder improved with a recloser, sectionaliser, fuses and a tie switch
type: draw
size: 460 95
poly 13 55.6 63 55.6 63 79.6 13 79.6 thin fill=cream
text 38 65.2 "substation 1" center size=6.8
line 63 67.6 84 67.6 navy
poly 84 58.6 112 58.6 112 76.6 84 76.6 thin fill=pink
text 98 64.9 "AR" center bold size=7.4
line 112 67.6 196 67.6 navy thick
poly 196 58.6 224 58.6 224 76.6 196 76.6 thin fill=blue
text 210 64.9 "S" center bold size=7.4
line 224 67.6 300 67.6 navy thick
pline 300 67.6 319 67.6
pline 337 67.6 356 67.6
pline 319 67.6 336 75.6 thick
circle 319 67.6 1.6 fill=white
circle 337 67.6 1.6 fill=white
text 328 83 "tie switch, normally open" center size=7.2
line 356 67.6 394 67.6 navy thick
poly 395 55.6 445 55.6 445 79.6 395 79.6 thin fill=cream
text 420 65.2 "substation 2" center size=6.8
dot 140 67.6
line 140 67.6 140 51.6 navy
poly 137 39.6 143 39.6 143 51.6 137 51.6 thin fill=cream
arrow 140 39.6 140 21.6 navy
dot 176 67.6
line 176 67.6 176 51.6 navy
poly 173 39.6 179 39.6 179 51.6 173 51.6 thin fill=cream
arrow 176 39.6 176 21.6 navy
dot 250 67.6
line 250 67.6 250 51.6 navy
poly 247 39.6 253 39.6 253 51.6 247 51.6 thin fill=cream
arrow 250 39.6 250 21.6 navy
dot 284 67.6
line 284 67.6 284 51.6 navy
poly 281 39.6 287 39.6 287 51.6 281 51.6 thin fill=cream
arrow 284 39.6 284 21.6 navy
dot 376 67.6
line 376 67.6 376 51.6 navy
poly 373 39.6 379 39.6 379 51.6 373 51.6 thin fill=cream
arrow 376 39.6 376 21.6 navy
text 212 7 "branch lines to transformers, each with a fuse" center size=7
text 98 83 "auto-recloser" center size=7
text 210 83 "sectionaliser" center size=7
:::

1. **Better layout:** ring mains, parallel feeders and tie lines with normally open switches, so that a healthy part can be fed from another side.
2. **Sectionalising switches and auto-reclosers:** most faults on overhead lines are temporary. A recloser opens and closes again in a short time, and a sectionaliser cuts off only the faulty part.
3. **Fuses on the branch lines,** so that a fault on a branch does not trip the main feeder.
4. **Lightning arresters,** ground wires and good earthing.
5. **Preventive maintenance:** tree cutting, testing of transformer oil, tightening of joints, live-line work.
6. **Spare equipment:** mobile substations, standby transformers and trained repair crews.
7. **Automation:** SCADA, fault indicators and remote-controlled switches.
8. **Covered conductors and underground cables** in crowded or wooded places.

**Reliability indices**

- **SAIFI** (average interruptions per consumer) = total consumer interruptions/total consumers
- **SAIDI** (average hours of interruption per consumer) = total consumer-hours of interruption/total consumers
- **CAIDI** (average length of one interruption) = SAIDI/SAIFI
- **ASAI** (average service availability) = (8760 − SAIDI)/8760

**Problem**

Consumer interruptions = 400 + 1000 + 150 = 1550

Consumer-hours = 400 × 1.5 + 1000 × 0.5 + 150 × 4 = 600 + 500 + 600 = 1700

SAIFI = 1550/2000 = **0.775 interruptions per consumer per year**

SAIDI = 1700/2000 = **0.85 h per consumer per year**

CAIDI = 0.85/0.775 = **1.10 h per interruption**

ASAI = (8760 − 0.85)/8760 = **0.9999, or 99.99%**

## Power Quality :: What is power quality? Explain the main problems with their waveforms, causes, effects and remedies. [8 marks]

**Definition**

**Power quality** is the degree to which the supply keeps a **pure sine wave** of constant voltage and frequency, balanced in the three phases and without interruption. A power quality problem is any change in the voltage, current or frequency that makes the consumer's equipment fail or work wrongly.

It has become important because computers, electronic drives and digital controls are sensitive to small disturbances, and because electronic loads themselves distort the supply.

**Main problems**

:::fig Common disturbances of the supply voltage
type: draw
size: 460 152.8
line 16 121.6 142 121.6 thin
pline 16.0 121.6 16.8 125.1 17.5 128.5 18.3 131.6 19.1 134.3 19.8 136.6 20.6 138.2 21.3 139.3 22.1 139.6 22.9 139.3 23.6 138.2 24.4 136.6 25.1 134.3 25.9 131.6 26.7 128.5 27.4 125.1 28.2 121.6 29.0 118.1 29.7 114.7 30.5 111.6 31.2 108.9 32.0 106.6 32.8 105 33.5 103.9 34.3 103.6 35.1 103.9 35.8 105 36.6 106.6 37.4 108.9 38.1 111.6 38.9 114.7 39.6 118.1 40.4 121.6 41.2 125.1 41.9 128.5 42.7 131.6 43.5 134.3 44.2 136.6 45.0 138.2 45.7 139.3 46.5 139.6 47.3 139.3 48.0 138.2 48.8 136.6 49.5 134.3 50.3 131.6 51.1 128.5 51.8 125.1 52.6 121.6 53.4 118.1 54.1 114.7 54.9 111.6 55.6 108.9 56.4 106.6 57.2 105 57.9 103.9 58.7 103.6 59.5 103.9 60.2 105 61.0 106.6 61.8 108.9 62.5 111.6 63.3 114.7 64.0 118.1 64.8 121.6 65.6 123.4 66.3 125 67.1 126.6 67.8 128 68.6 129.1 69.4 129.9 70.1 130.4 70.9 130.6 71.7 130.4 72.4 129.9 73.2 129.1 74.0 128 74.7 126.6 75.5 125 76.2 123.4 77.0 121.6 77.8 119.8 78.5 118.2 79.3 116.6 80.0 115.2 80.8 114.1 81.6 113.3 82.3 112.8 83.1 112.6 83.9 112.8 84.6 113.3 85.4 114.1 86.2 115.2 86.9 116.6 87.7 118.2 88.4 119.8 89.2 121.6 90.0 123.4 90.7 125 91.5 126.6 92.2 128 93.0 129.1 93.8 129.9 94.5 130.4 95.3 130.6 96.1 130.4 96.8 129.9 97.6 129.1 98.3 128 99.1 126.6 99.9 125 100.6 123.4 101.4 121.6 102.2 119.8 102.9 118.2 103.7 116.6 104.5 115.2 105.2 114.1 106.0 113.3 106.7 112.8 107.5 112.6 108.3 112.8 109.0 113.3 109.8 114.1 110.5 115.2 111.3 116.6 112.1 118.2 112.8 119.8 113.6 121.6 114.4 125.1 115.1 128.5 115.9 131.6 116.7 134.3 117.4 136.6 118.2 138.2 118.9 139.3 119.7 139.6 120.5 139.3 121.2 138.2 122.0 136.6 122.8 134.3 123.5 131.6 124.3 128.5 125.0 125.1 125.8 121.6 126.6 118.1 127.3 114.7 128.1 111.6 128.8 108.9 129.6 106.6 130.4 105 131.1 103.9 131.9 103.6 132.7 103.9 133.4 105 134.2 106.6 134.9 108.9 135.7 111.6 136.5 114.7 137.2 118.1 138.0 121.6 navy
text 77 85 "sag" center bold size=7.4
line 166 121.6 292 121.6 thin
pline 166.0 121.6 166.8 125.1 167.5 128.5 168.3 131.6 169.1 134.3 169.8 136.6 170.6 138.2 171.3 139.3 172.1 139.6 172.9 139.3 173.6 138.2 174.4 136.6 175.2 134.3 175.9 131.6 176.7 128.5 177.4 125.1 178.2 121.6 179.0 118.1 179.7 114.7 180.5 111.6 181.2 108.9 182.0 106.6 182.8 105 183.5 103.9 184.3 103.6 185.1 103.9 185.8 105 186.6 106.6 187.3 108.9 188.1 111.6 188.9 114.7 189.6 118.1 190.4 121.6 191.2 125.1 191.9 128.5 192.7 131.6 193.4 134.3 194.2 136.6 195.0 138.2 195.7 139.3 196.5 139.6 197.3 139.3 198.0 138.2 198.8 136.6 199.6 134.3 200.3 131.6 201.1 128.5 201.8 125.1 202.6 121.6 203.4 118.1 204.1 114.7 204.9 111.6 205.7 108.9 206.4 106.6 207.2 105 207.9 103.9 208.7 103.6 209.5 103.9 210.2 105 211.0 106.6 211.8 108.9 212.5 111.6 213.3 114.7 214.0 118.1 214.8 121.6 215.6 126.5 216.3 131.2 217.1 135.6 217.8 139.4 218.6 142.6 219.4 144.9 220.1 146.3 220.9 146.8 221.7 146.3 222.4 144.9 223.2 142.6 223.9 139.4 224.7 135.6 225.5 131.2 226.2 126.5 227.0 121.6 227.8 116.7 228.5 112 229.3 107.6 230.1 103.8 230.8 100.6 231.6 98.3 232.3 96.9 233.1 96.4 233.9 96.9 234.6 98.3 235.4 100.6 236.2 103.8 236.9 107.6 237.7 112 238.4 116.7 239.2 121.6 240.0 126.5 240.7 131.2 241.5 135.6 242.2 139.4 243.0 142.6 243.8 144.9 244.5 146.3 245.3 146.8 246.1 146.3 246.8 144.9 247.6 142.6 248.3 139.4 249.1 135.6 249.9 131.2 250.6 126.5 251.4 121.6 252.2 116.7 252.9 112 253.7 107.6 254.4 103.8 255.2 100.6 256.0 98.3 256.7 96.9 257.5 96.4 258.3 96.9 259.0 98.3 259.8 100.6 260.6 103.8 261.3 107.6 262.1 112 262.8 116.7 263.6 121.6 264.4 125.1 265.1 128.5 265.9 131.6 266.6 134.3 267.4 136.6 268.2 138.2 268.9 139.3 269.7 139.6 270.5 139.3 271.2 138.2 272.0 136.6 272.8 134.3 273.5 131.6 274.3 128.5 275.0 125.1 275.8 121.6 276.6 118.1 277.3 114.7 278.1 111.6 278.9 108.9 279.6 106.6 280.4 105 281.1 103.9 281.9 103.6 282.7 103.9 283.4 105 284.2 106.6 284.9 108.9 285.7 111.6 286.5 114.7 287.2 118.1 288.0 121.6 navy
text 227 85 "swell" center bold size=7.4
line 316 121.6 442 121.6 thin
pline 316.0 121.6 316.8 125.1 317.5 128.5 318.3 131.6 319.1 134.3 319.8 136.6 320.6 138.2 321.3 139.3 322.1 139.6 322.9 139.3 323.6 138.2 324.4 136.6 325.1 134.3 325.9 131.6 326.7 128.5 327.4 125.1 328.2 121.6 329.0 118.1 329.7 114.7 330.5 111.6 331.2 108.9 332.0 106.6 332.8 105 333.5 103.9 334.3 103.6 335.1 103.9 335.8 105 336.6 106.6 337.4 108.9 338.1 111.6 338.9 114.7 339.6 118.1 340.4 121.6 341.2 125.1 341.9 128.5 342.7 131.6 343.4 134.3 344.2 136.6 345.0 138.2 345.7 139.3 346.5 139.6 347.3 139.3 348.0 138.2 348.8 136.6 349.6 134.3 350.3 131.6 351.1 128.5 351.8 125.1 352.6 121.6 353.4 118.1 354.1 114.7 354.9 111.6 355.6 108.9 356.4 106.6 357.2 105 357.9 103.9 358.7 103.6 359.5 103.9 360.2 105 361.0 106.6 361.8 108.9 362.5 111.6 363.3 114.7 364.0 118.1 364.8 121.6 365.6 121.6 366.3 121.6 367.1 121.6 367.9 121.6 368.6 121.6 369.4 121.6 370.1 121.6 370.9 121.6 371.7 121.6 372.4 121.6 373.2 121.6 373.9 121.6 374.7 121.6 375.5 121.6 376.2 121.6 377.0 121.6 377.8 121.6 378.5 121.6 379.3 121.6 380.1 121.6 380.8 121.6 381.6 121.6 382.3 121.6 383.1 121.6 383.9 121.6 384.6 121.6 385.4 121.6 386.1 121.6 386.9 121.6 387.7 121.6 388.4 121.6 389.2 121.6 390.0 121.6 390.7 121.6 391.5 121.6 392.2 121.6 393.0 121.6 393.8 121.6 394.5 121.6 395.3 121.6 396.1 121.6 396.8 121.6 397.6 121.6 398.4 121.6 399.1 121.6 399.9 121.6 400.6 121.6 401.4 121.6 402.2 121.6 402.9 121.6 403.7 121.6 404.4 121.6 405.2 121.6 406.0 121.6 406.7 121.6 407.5 121.6 408.3 121.6 409.0 121.6 409.8 121.6 410.6 121.6 411.3 121.6 412.1 121.6 412.8 121.6 413.6 121.6 414.4 125.1 415.1 128.5 415.9 131.6 416.6 134.3 417.4 136.6 418.2 138.2 418.9 139.3 419.7 139.6 420.5 139.3 421.2 138.2 422.0 136.6 422.8 134.3 423.5 131.6 424.3 128.5 425.0 125.1 425.8 121.6 426.6 118.1 427.3 114.7 428.1 111.6 428.9 108.9 429.6 106.6 430.4 105 431.1 103.9 431.9 103.6 432.7 103.9 433.4 105 434.2 106.6 434.9 108.9 435.7 111.6 436.5 114.7 437.2 118.1 438.0 121.6 navy
text 377 85 "interruption" center bold size=7.4
line 16 43.6 142 43.6 thin
pline 16.0 43.6 16.3 44.9 16.6 46.3 16.9 47.6 17.2 48.9 17.5 50.2 17.7 51.4 18.0 52.6 18.3 53.7 18.6 54.8 18.9 55.8 19.2 56.8 19.5 57.7 19.8 58.5 20.1 59.2 20.4 59.8 20.6 60.4 20.9 60.8 21.2 61.1 21.5 61.4 21.8 61.5 22.1 61.6 22.4 61.5 22.7 61.4 23.0 61.1 23.3 60.8 23.6 60.4 23.8 59.8 24.1 59.2 24.4 58.5 24.7 57.7 25.0 56.8 25.3 55.8 25.6 54.8 25.9 53.7 26.2 52.6 26.5 51.4 26.7 50.2 27.0 48.9 27.3 47.6 27.6 46.3 27.9 44.9 28.2 43.6 28.5 42.3 28.8 40.9 29.1 39.6 29.4 38.3 29.7 37 29.9 35.8 30.2 34.6 30.5 33.5 30.8 32.4 31.1 31.4 31.4 30.4 31.7 29.5 32.0 28.7 32.3 28 32.6 27.4 32.8 26.8 33.1 26.4 33.4 26.1 33.7 25.8 34.0 25.7 34.3 25.6 34.6 25.7 34.9 25.8 35.2 26.1 35.5 26.4 35.8 26.8 36.0 27.4 36.3 28 36.6 28.7 36.9 29.5 37.2 30.4 37.5 31.4 37.8 32.4 38.1 33.5 38.4 34.6 38.7 35.8 38.9 37 39.2 38.3 39.5 39.6 39.8 40.9 40.1 42.3 40.4 43.6 40.7 44.9 41.0 46.3 41.3 47.6 41.6 48.9 41.9 50.2 42.1 51.4 42.4 52.6 42.7 53.7 43.0 54.8 43.3 55.8 43.6 56.8 43.9 57.7 44.2 58.5 44.5 59.2 44.8 59.8 45.0 60.4 45.3 60.8 45.6 61.1 45.9 61.4 46.2 61.5 46.5 61.6 46.8 61.5 47.1 61.4 47.4 61.1 47.7 60.8 48.0 60.4 48.2 59.8 48.5 59.2 48.8 58.5 49.1 57.7 49.4 56.8 49.7 55.8 50.0 54.8 50.3 53.7 50.6 52.6 50.9 51.4 51.1 50.2 51.4 48.9 51.7 47.6 52.0 46.3 52.3 44.9 52.6 43.6 52.9 42.3 53.2 40.9 53.5 39.6 53.8 38.3 54.1 37 54.3 35.8 54.6 34.6 54.9 33.5 55.2 32.4 55.5 31.4 55.8 30.4 56.1 29.5 56.4 28.7 56.7 28 57.0 27.4 57.2 26.8 57.5 26.4 57.8 26.1 58.1 25.8 58.4 25.7 58.7 25.6 59.0 25.7 59.3 25.8 59.6 26.1 59.9 26.4 60.2 26.8 60.4 27.4 60.7 28 61.0 28.7 61.3 29.5 61.6 30.4 61.9 31.4 62.2 32.4 62.5 33.5 62.8 34.6 63.1 35.8 63.3 37 63.6 38.3 63.9 39.6 64.2 40.9 64.5 42.3 64.8 43.6 65.1 44.9 65.4 46.3 65.7 47.6 66.0 48.9 66.3 50.2 66.5 51.4 66.8 52.6 67.1 53.7 67.4 54.8 67.7 55.8 68.0 56.8 68.3 57.7 68.6 58.5 68.9 59.2 69.2 59.8 69.4 60.4 69.7 60.8 70.0 61.1 70.3 61.4 70.6 61.5 70.9 80.5 71.2 70.2 71.5 55.8 71.8 49.8 72.1 54.5 72.4 62.7 72.6 66.5 72.9 63.6 73.2 57.7 73.5 53.8 73.8 53.8 74.1 55.9 74.4 57 74.7 55.7 75.0 52.9 75.3 50.2 75.5 48.9 75.8 48.6 76.1 48.2 76.4 47.1 76.7 45.2 77.0 43.3 77.3 41.8 77.6 40.7 77.9 39.7 78.2 38.6 78.5 37.2 78.7 35.7 79.0 34.4 79.3 33.3 79.6 32.4 79.9 31.5 80.2 30.5 80.5 29.5 80.8 28.7 81.1 28 81.4 27.4 81.6 26.9 81.9 26.4 82.2 26.1 82.5 25.8 82.8 25.6 83.1 25.6 83.4 25.7 83.7 25.8 84.0 26.1 84.3 26.4 84.6 26.8 84.8 27.4 85.1 28 85.4 28.7 85.7 29.5 86.0 30.4 86.3 31.4 86.6 32.4 86.9 33.5 87.2 34.6 87.5 35.8 87.7 37 88.0 38.3 88.3 39.6 88.6 40.9 88.9 42.3 89.2 43.6 89.5 44.9 89.8 46.3 90.1 47.6 90.4 48.9 90.7 50.2 90.9 51.4 91.2 52.6 91.5 53.7 91.8 54.8 92.1 55.8 92.4 56.8 92.7 57.7 93.0 58.5 93.3 59.2 93.6 59.8 93.8 60.4 94.1 60.8 94.4 61.1 94.7 61.4 95.0 61.5 95.3 61.6 95.6 61.5 95.9 61.4 96.2 61.1 96.5 60.8 96.8 60.4 97.0 59.8 97.3 59.2 97.6 58.5 97.9 57.7 98.2 56.8 98.5 55.8 98.8 54.8 99.1 53.7 99.4 52.6 99.7 51.4 99.9 50.2 100.2 48.9 100.5 47.6 100.8 46.3 101.1 44.9 101.4 43.6 101.7 42.3 102.0 40.9 102.3 39.6 102.6 38.3 102.9 37 103.1 35.8 103.4 34.6 103.7 33.5 104.0 32.4 104.3 31.4 104.6 30.4 104.9 29.5 105.2 28.7 105.5 28 105.8 27.4 106.0 26.8 106.3 26.4 106.6 26.1 106.9 25.8 107.2 25.7 107.5 25.6 107.8 25.7 108.1 25.8 108.4 26.1 108.7 26.4 109.0 26.8 109.2 27.4 109.5 28 109.8 28.7 110.1 29.5 110.4 30.4 110.7 31.4 111.0 32.4 111.3 33.5 111.6 34.6 111.9 35.8 112.1 37 112.4 38.3 112.7 39.6 113.0 40.9 113.3 42.3 113.6 43.6 113.9 44.9 114.2 46.3 114.5 47.6 114.8 48.9 115.1 50.2 115.3 51.4 115.6 52.6 115.9 53.7 116.2 54.8 116.5 55.8 116.8 56.8 117.1 57.7 117.4 58.5 117.7 59.2 118.0 59.8 118.2 60.4 118.5 60.8 118.8 61.1 119.1 61.4 119.4 61.5 119.7 61.6 120.0 61.5 120.3 61.4 120.6 61.1 120.9 60.8 121.2 60.4 121.4 59.8 121.7 59.2 122.0 58.5 122.3 57.7 122.6 56.8 122.9 55.8 123.2 54.8 123.5 53.7 123.8 52.6 124.1 51.4 124.3 50.2 124.6 48.9 124.9 47.6 125.2 46.3 125.5 44.9 125.8 43.6 126.1 42.3 126.4 40.9 126.7 39.6 127.0 38.3 127.3 37 127.5 35.8 127.8 34.6 128.1 33.5 128.4 32.4 128.7 31.4 129.0 30.4 129.3 29.5 129.6 28.7 129.9 28 130.2 27.4 130.4 26.8 130.7 26.4 131.0 26.1 131.3 25.8 131.6 25.7 131.9 25.6 132.2 25.7 132.5 25.8 132.8 26.1 133.1 26.4 133.4 26.8 133.6 27.4 133.9 28 134.2 28.7 134.5 29.5 134.8 30.4 135.1 31.4 135.4 32.4 135.7 33.5 136.0 34.6 136.3 35.8 136.5 37 136.8 38.3 137.1 39.6 137.4 40.9 137.7 42.3 138.0 43.6 navy
text 77 7 "transient" center bold size=7.4
line 166 43.6 292 43.6 thin
pline 166.0 43.6 166.3 46.2 166.6 48.7 166.9 50.9 167.2 52.7 167.5 54.1 167.8 55 168.1 55.5 168.4 55.5 168.7 55.2 169.1 54.6 169.4 53.9 169.7 53.1 170.0 52.3 170.3 51.8 170.6 51.5 170.9 51.5 171.2 51.8 171.5 52.4 171.8 53.2 172.1 54.3 172.4 55.6 172.7 56.9 173.0 58.2 173.3 59.4 173.6 60.5 173.9 61.5 174.2 62.2 174.5 62.8 174.8 63.3 175.2 63.6 175.5 63.8 175.8 63.9 176.1 63.9 176.4 63.9 176.7 63.9 177.0 63.7 177.3 63.5 177.6 63.1 177.9 62.6 178.2 62 178.5 61.2 178.8 60.2 179.1 59 179.4 57.7 179.7 56.4 180.0 55.1 180.3 53.9 180.6 52.9 180.9 52.1 181.2 51.6 181.6 51.4 181.9 51.5 182.2 51.9 182.5 52.6 182.8 53.3 183.1 54.1 183.4 54.8 183.7 55.4 184.0 55.6 184.3 55.4 184.6 54.8 184.9 53.7 185.2 52.1 185.5 50.2 185.8 47.9 186.1 45.3 186.4 42.7 186.7 40.2 187.0 37.8 187.3 35.7 187.7 34 188.0 32.7 188.3 31.9 188.6 31.6 188.9 31.7 189.2 32.2 189.5 32.8 189.8 33.6 190.1 34.4 190.4 35.1 190.7 35.6 191.0 35.8 191.3 35.7 191.6 35.3 191.9 34.6 192.2 33.6 192.5 32.5 192.8 31.2 193.1 29.9 193.4 28.6 193.8 27.4 194.1 26.4 194.4 25.5 194.7 24.8 195.0 24.2 195.3 23.8 195.6 23.5 195.9 23.4 196.2 23.3 196.5 23.3 196.8 23.3 197.1 23.4 197.4 23.5 197.7 23.8 198.0 24.2 198.3 24.8 198.6 25.5 198.9 26.4 199.2 27.4 199.6 28.6 199.9 29.9 200.2 31.2 200.5 32.5 200.8 33.6 201.1 34.6 201.4 35.3 201.7 35.7 202.0 35.8 202.3 35.6 202.6 35.1 202.9 34.4 203.2 33.6 203.5 32.8 203.8 32.2 204.1 31.7 204.4 31.6 204.7 31.9 205.0 32.7 205.3 34 205.7 35.7 206.0 37.8 206.3 40.2 206.6 42.7 206.9 45.3 207.2 47.9 207.5 50.2 207.8 52.1 208.1 53.7 208.4 54.8 208.7 55.4 209.0 55.6 209.3 55.4 209.6 54.8 209.9 54.1 210.2 53.3 210.5 52.6 210.8 51.9 211.1 51.5 211.4 51.4 211.8 51.6 212.1 52.1 212.4 52.9 212.7 53.9 213.0 55.1 213.3 56.4 213.6 57.7 213.9 59 214.2 60.2 214.5 61.2 214.8 62 215.1 62.6 215.4 63.1 215.7 63.5 216.0 63.7 216.3 63.9 216.6 63.9 216.9 63.9 217.2 63.9 217.5 63.8 217.8 63.6 218.2 63.3 218.5 62.8 218.8 62.2 219.1 61.5 219.4 60.5 219.7 59.4 220.0 58.2 220.3 56.9 220.6 55.6 220.9 54.3 221.2 53.2 221.5 52.4 221.8 51.8 222.1 51.5 222.4 51.5 222.7 51.8 223.0 52.3 223.3 53.1 223.6 53.9 223.9 54.6 224.3 55.2 224.6 55.5 224.9 55.5 225.2 55 225.5 54.1 225.8 52.7 226.1 50.9 226.4 48.7 226.7 46.2 227.0 43.6 227.3 41 227.6 38.5 227.9 36.3 228.2 34.5 228.5 33.1 228.8 32.2 229.1 31.7 229.4 31.7 229.7 32 230.1 32.6 230.4 33.3 230.7 34.1 231.0 34.9 231.3 35.4 231.6 35.7 231.9 35.7 232.2 35.4 232.5 34.8 232.8 34 233.1 32.9 233.4 31.6 233.7 30.3 234.0 29 234.3 27.8 234.6 26.7 234.9 25.7 235.2 25 235.5 24.4 235.8 23.9 236.2 23.6 236.5 23.4 236.8 23.3 237.1 23.3 237.4 23.3 237.7 23.3 238.0 23.5 238.3 23.7 238.6 24.1 238.9 24.6 239.2 25.2 239.5 26 239.8 27 240.1 28.2 240.4 29.5 240.7 30.8 241.0 32.1 241.3 33.3 241.6 34.3 241.9 35.1 242.2 35.6 242.6 35.8 242.9 35.7 243.2 35.3 243.5 34.6 243.8 33.9 244.1 33.1 244.4 32.4 244.7 31.8 245.0 31.6 245.3 31.8 245.6 32.4 245.9 33.5 246.2 35.1 246.5 37 246.8 39.3 247.1 41.9 247.4 44.5 247.7 47 248.0 49.4 248.3 51.5 248.7 53.2 249.0 54.5 249.3 55.3 249.6 55.6 249.9 55.5 250.2 55 250.5 54.4 250.8 53.6 251.1 52.8 251.4 52.1 251.7 51.6 252.0 51.4 252.3 51.5 252.6 51.9 252.9 52.6 253.2 53.6 253.5 54.7 253.8 56 254.1 57.3 254.4 58.6 254.8 59.8 255.1 60.8 255.4 61.7 255.7 62.4 256.0 63 256.3 63.4 256.6 63.7 256.9 63.8 257.2 63.9 257.5 63.9 257.8 63.9 258.1 63.8 258.4 63.7 258.7 63.4 259.0 63 259.3 62.4 259.6 61.7 259.9 60.8 260.2 59.8 260.6 58.6 260.9 57.3 261.2 56 261.5 54.7 261.8 53.6 262.1 52.6 262.4 51.9 262.7 51.5 263.0 51.4 263.3 51.6 263.6 52.1 263.9 52.8 264.2 53.6 264.5 54.4 264.8 55 265.1 55.5 265.4 55.6 265.7 55.3 266.0 54.5 266.3 53.2 266.6 51.5 267.0 49.4 267.3 47 267.6 44.5 267.9 41.9 268.2 39.3 268.5 37 268.8 35.1 269.1 33.5 269.4 32.4 269.7 31.8 270.0 31.6 270.3 31.8 270.6 32.4 270.9 33.1 271.2 33.9 271.5 34.6 271.8 35.3 272.1 35.7 272.4 35.8 272.8 35.6 273.1 35.1 273.4 34.3 273.7 33.3 274.0 32.1 274.3 30.8 274.6 29.5 274.9 28.2 275.2 27 275.5 26 275.8 25.2 276.1 24.6 276.4 24.1 276.7 23.7 277.0 23.5 277.3 23.3 277.6 23.3 277.9 23.3 278.2 23.3 278.5 23.4 278.9 23.6 279.2 23.9 279.5 24.4 279.8 25 280.1 25.7 280.4 26.7 280.7 27.8 281.0 29 281.3 30.3 281.6 31.6 281.9 32.9 282.2 34 282.5 34.8 282.8 35.4 283.1 35.7 283.4 35.7 283.7 35.4 284.0 34.9 284.3 34.1 284.6 33.3 284.9 32.6 285.3 32 285.6 31.7 285.9 31.7 286.2 32.2 286.5 33.1 286.8 34.5 287.1 36.3 287.4 38.5 287.7 41 288.0 43.6 navy
text 227 7 "harmonics" center bold size=7.4
line 316 43.6 442 43.6 thin
pline 316.0 43.6 316.3 46.4 316.7 49.3 317.0 52 317.4 54.7 317.7 57 318.0 59.1 318.4 60.9 318.7 62.2 319.1 63.1 319.4 63.6 319.7 63.5 320.1 62.9 320.4 61.9 320.7 60.4 321.1 58.4 321.4 56 321.8 53.2 322.1 50.2 322.4 47 322.8 43.6 323.1 40.2 323.5 36.8 323.8 33.5 324.1 30.5 324.5 27.8 324.8 25.4 325.1 23.4 325.5 21.9 325.8 21 326.2 20.6 326.5 20.8 326.8 21.6 327.2 22.9 327.5 24.7 327.9 27 328.2 29.8 328.5 32.9 328.9 36.3 329.2 39.9 329.6 43.6 329.9 47.3 330.2 50.9 330.6 54.4 330.9 57.6 331.2 60.4 331.6 62.8 331.9 64.8 332.3 66.2 332.6 67 332.9 67.3 333.3 66.9 333.6 66 334.0 64.6 334.3 62.6 334.6 60.2 335.0 57.3 335.3 54.2 335.7 50.8 336.0 47.2 336.3 43.6 336.7 40 337.0 36.6 337.4 33.3 337.7 30.4 338.0 27.8 338.4 25.6 338.7 23.9 339.0 22.7 339.4 22 339.7 21.9 340.1 22.3 340.4 23.3 340.7 24.7 341.1 26.6 341.4 28.8 341.8 31.4 342.1 34.3 342.4 37.3 342.8 40.4 343.1 43.6 343.4 46.7 343.8 49.7 344.1 52.4 344.5 54.9 344.8 57 345.1 58.8 345.5 60.2 345.8 61.1 346.2 61.6 346.5 61.6 346.8 61.2 347.2 60.3 347.5 59.1 347.9 57.5 348.2 55.6 348.5 53.5 348.9 51.1 349.2 48.7 349.6 46.1 349.9 43.6 350.2 41.1 350.6 38.8 350.9 36.6 351.2 34.6 351.6 32.9 351.9 31.5 352.3 30.4 352.6 29.7 352.9 29.3 353.3 29.3 353.6 29.6 354.0 30.3 354.3 31.3 354.6 32.5 355.0 34 355.3 35.7 355.6 37.5 356.0 39.5 356.3 41.5 356.7 43.6 357.0 45.6 357.3 47.6 357.7 49.4 358.0 51 358.4 52.5 358.7 53.7 359.0 54.7 359.4 55.4 359.7 55.8 360.1 55.9 360.4 55.7 360.7 55.3 361.1 54.5 361.4 53.5 361.8 52.3 362.1 50.8 362.4 49.2 362.8 47.4 363.1 45.5 363.4 43.6 363.8 41.7 364.1 39.8 364.5 37.9 364.8 36.2 365.1 34.7 365.5 33.4 365.8 32.3 366.2 31.4 366.5 30.8 366.8 30.6 367.2 30.6 367.5 31 367.9 31.7 368.2 32.7 368.5 34 368.9 35.5 369.2 37.3 369.5 39.3 369.9 41.4 370.2 43.6 370.6 45.9 370.9 48.1 371.2 50.3 371.6 52.4 371.9 54.3 372.3 56 372.6 57.4 372.9 58.5 373.3 59.2 373.6 59.6 373.9 59.6 374.3 59.2 374.6 58.4 375.0 57.2 375.3 55.6 375.6 53.7 376.0 51.5 376.3 49 376.7 46.4 377.0 43.6 377.3 40.8 377.7 37.9 378.0 35.2 378.4 32.5 378.7 30.2 379.0 28.1 379.4 26.3 379.7 25 380.1 24.1 380.4 23.6 380.7 23.7 381.1 24.3 381.4 25.3 381.7 26.8 382.1 28.8 382.4 31.2 382.8 34 383.1 37 383.4 40.2 383.8 43.6 384.1 47 384.5 50.4 384.8 53.7 385.1 56.7 385.5 59.4 385.8 61.8 386.1 63.8 386.5 65.3 386.8 66.2 387.2 66.6 387.5 66.4 387.8 65.6 388.2 64.3 388.5 62.5 388.9 60.2 389.2 57.4 389.5 54.3 389.9 50.9 390.2 47.3 390.6 43.6 390.9 39.9 391.2 36.3 391.6 32.8 391.9 29.6 392.2 26.8 392.6 24.4 392.9 22.4 393.3 21 393.6 20.2 393.9 19.9 394.3 20.3 394.6 21.2 395.0 22.6 395.3 24.6 395.6 27 396.0 29.9 396.3 33 396.7 36.4 397.0 40 397.3 43.6 397.7 47.2 398.0 50.6 398.4 53.9 398.7 56.8 399.0 59.4 399.4 61.6 399.7 63.3 400.0 64.5 400.4 65.2 400.7 65.3 401.1 64.9 401.4 63.9 401.7 62.5 402.1 60.6 402.4 58.4 402.8 55.8 403.1 52.9 403.4 49.9 403.8 46.8 404.1 43.6 404.4 40.5 404.8 37.5 405.1 34.8 405.5 32.3 405.8 30.2 406.1 28.4 406.5 27 406.8 26.1 407.2 25.6 407.5 25.6 407.8 26 408.2 26.9 408.5 28.1 408.9 29.7 409.2 31.6 409.5 33.7 409.9 36.1 410.2 38.5 410.6 41.1 410.9 43.6 411.2 46.1 411.6 48.4 411.9 50.6 412.2 52.6 412.6 54.3 412.9 55.7 413.3 56.8 413.6 57.5 413.9 57.9 414.3 57.9 414.6 57.6 415.0 56.9 415.3 55.9 415.6 54.7 416.0 53.2 416.3 51.5 416.6 49.7 417.0 47.7 417.3 45.7 417.7 43.6 418.0 41.6 418.3 39.6 418.7 37.8 419.0 36.2 419.4 34.7 419.7 33.5 420.0 32.5 420.4 31.8 420.7 31.4 421.1 31.3 421.4 31.5 421.7 31.9 422.1 32.7 422.4 33.7 422.8 34.9 423.1 36.4 423.4 38 423.8 39.8 424.1 41.7 424.4 43.6 424.8 45.5 425.1 47.4 425.5 49.3 425.8 51 426.1 52.5 426.5 53.8 426.8 54.9 427.2 55.8 427.5 56.4 427.8 56.6 428.2 56.6 428.5 56.2 428.9 55.5 429.2 54.5 429.5 53.2 429.9 51.7 430.2 49.9 430.5 47.9 430.9 45.8 431.2 43.6 431.6 41.3 431.9 39.1 432.2 36.9 432.6 34.8 432.9 32.9 433.3 31.2 433.6 29.8 433.9 28.7 434.3 28 434.6 27.6 434.9 27.6 435.3 28 435.6 28.8 436.0 30 436.3 31.6 436.6 33.5 437.0 35.7 437.3 38.2 437.7 40.8 438.0 43.6 navy
text 377 7 "flicker" center bold size=7.4
:::

| Problem | Nature | Cause |
|---|---|---|
| Voltage sag (dip) | Voltage falls to 10 to 90% for half a cycle to 1 minute | Faults, starting of large motors |
| Voltage swell | Voltage rises to 110 to 180% for a short time | Switching off large loads, earth fault on another phase |
| Interruption | Voltage below 10% | Faults, failure of equipment |
| Transient (spike, surge) | Very short, high voltage pulse | Lightning, switching of capacitors |
| Harmonics | Extra frequencies that are multiples of 50 Hz | Rectifiers, drives, LED drivers, computers |
| Flicker | Quick repeated changes of voltage | Arc furnaces, welding sets |
| Unbalance | Unequal phase voltages | Large single-phase loads |
| Under and overvoltage | Lasts longer than 1 minute | Overloaded lines, wrong transformer tap |

**Effects**

1. Computers and controllers reset, and data is lost.
2. Motors overheat, lose torque or stop.
3. Harmonics overheat transformers, capacitors and the **neutral wire**, where the third harmonics of the three phases add.
4. Lamps flicker and have a shorter life.
5. Meters and relays read or act wrongly.
6. Production stops, which costs money.

**Total harmonic distortion**

**THD = √(V_{2}² + V_{3}² + V_{4}² + …)/V_{1} × 100%**

**Example:** a 5th harmonic of 4% and a 7th of 3% give THD = √(4² + 3²) = **5%**.

**Remedies**

| Remedy | Problem solved |
|---|---|
| UPS (uninterruptible power supply) | Interruption, sag |
| Dynamic voltage restorer (DVR), voltage stabiliser | Sag, swell |
| Surge arresters, isolation transformers | Transients |
| Passive and active harmonic filters | Harmonics |
| STATCOM, static VAR compensator | Flicker, unbalance, low power factor |
| Good earthing and wiring, balanced loads | Noise, unbalance |
