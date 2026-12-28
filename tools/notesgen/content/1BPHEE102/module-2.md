---
code: 1BPHEE102
subject: Physics of Electrical Engineering Materials
scheme: VTU 2025 Scheme
module: 2
title: Thermoelectric Materials and Devices
syllabus: Thermo emf and thermo current, Seebeck effect, Peltier effect, Seebeck and Peltier coefficients, figure of merit (mention expression), laws of thermoelectricity, expression for thermo emf in terms of T1 and T2, thermocouples, thermopile, construction and working of thermoelectric generators (TEG) and thermoelectric coolers (TEC), low, mid and high temperature thermoelectric materials, applications: exhaust of automobiles, refrigerator, space program (radioisotope thermoelectric generator), numerical problems.
---

# 2.1 Thermo EMF and Thermo Current

**Thermoelectricity** is the direct conversion of **heat into electricity** and of electricity into heat (or cold), without moving parts.

When two different metals are joined at both ends and the two junctions have **different temperatures**, a voltage appears in the circuit. It is the **thermo emf**. The current that it drives in the closed circuit is the **thermo current**.

**Reason:** the electrons at the hot end have more energy and move to the cold end. Each metal gets a voltage between its ends. In two different metals these voltages are different, so a net emf stays in the loop. (Also the number of free electrons in the two metals is different, so electrons cross the junction, and this contact voltage depends on the temperature.)

If both junctions have the same temperature, or if both wires are of the same metal, the net emf is zero.

# 2.2 Seebeck Effect

**Seebeck effect (1821):** when the junctions of two different conductors are kept at different temperatures, an emf is produced in the circuit.

:::fig Seebeck effect
type: draw
size: 460 110
pline 80.0 54.6 80.0 92.6 300.0 92.6 300.0 54.6 red
pline 80.0 54.6 80.0 18.6 300.0 18.6 300.0 54.6 blue
circle 190.0 18.6 11.0 thin fill=white
text 190 16 "V" center bold size=7.4
poly 97 54.6 96.9 56.8 96.4 59 95.7 61.1 94.7 63.1 93.5 64.9 92 66.6 90.3 68.1 88.5 69.3 86.5 70.3 84.4 71 82.2 71.5 80 71.6 77.8 71.5 75.6 71 73.5 70.3 71.5 69.3 69.7 68.1 68 66.6 66.5 64.9 65.3 63.1 64.3 61.1 63.6 59 63.1 56.8 63 54.6 63.1 52.4 63.6 50.2 64.3 48.1 65.3 46.1 66.5 44.3 68 42.6 69.7 41.1 71.5 39.9 73.5 38.9 75.6 38.2 77.8 37.7 80 37.6 82.2 37.7 84.4 38.2 86.5 38.9 88.5 39.9 90.3 41.1 92 42.6 93.5 44.3 94.7 46.1 95.7 48.1 96.4 50.2 96.9 52.4 thin fill=pink
poly 317 54.6 316.9 56.8 316.4 59 315.7 61.1 314.7 63.1 313.5 64.9 312 66.6 310.3 68.1 308.5 69.3 306.5 70.3 304.4 71 302.2 71.5 300 71.6 297.8 71.5 295.6 71 293.5 70.3 291.5 69.3 289.7 68.1 288 66.6 286.5 64.9 285.3 63.1 284.3 61.1 283.6 59 283.1 56.8 283 54.6 283.1 52.4 283.6 50.2 284.3 48.1 285.3 46.1 286.5 44.3 288 42.6 289.7 41.1 291.5 39.9 293.5 38.9 295.6 38.2 297.8 37.7 300 37.6 302.2 37.7 304.4 38.2 306.5 38.9 308.5 39.9 310.3 41.1 312 42.6 313.5 44.3 314.7 46.1 315.7 48.1 316.4 50.2 316.9 52.4 thin fill=blue
pline 80.0 37.6 80.0 71.6 thick
pline 300.0 37.6 300.0 71.6 thick
circle 80.0 54.6 3.0 thin fill=grey
circle 300.0 54.6 3.0 thin fill=grey
text 190 98 "metal A" center size=7
text 130 7 "metal B" center size=7
text 58 52 "T_{2} hot" right bold size=7.2
text 322 52 "T_{1} cold" left bold size=7.2
arrow 170 82.6 214 82.6 gold
text 192 70 "thermo current" center size=6.8
text 192 44 "E = S_{AB}(T_{2} − T_{1})" center bold size=7.4
:::

:::panel
**Seebeck coefficient: S = dE/dT**, for a small range **E = S_{AB}(T_{2} − T_{1})**, S_{AB} = S_{A} − S_{B} (unit V/K, usually μV/K)
:::

| Material | S at 300 K (μV/K, approximate) |
|---|---|
| Copper | +1.8 |
| Iron | +19 |
| Constantan | −35 |
| p-type Bi_{2}Te_{3} | +200 |
| n-type Bi_{2}Te_{3} | −200 |

Metals give only some μV/K. **Semiconductors give 100 to 300 μV/K**, so they are used in thermoelectric devices. The sign shows the type of carriers: positive for holes, negative for electrons.

:::note Example 1 (thermocouple voltage)
A copper-constantan couple has a mean Seebeck coefficient of 41 μV/K. The cold junction is at 0 °C and the hot junction at 100 °C. Find the emf. What is the current in a circuit of 20 Ω?
E = S(T_{2} − T_{1}) = 41 × 10^{−6} × 100 = **4.1 mV**. I = E/R = 4.1 × 10^{−3}/20 = **0.205 mA**.
:::

# 2.3 Peltier Effect

**Peltier effect (1834):** when a current flows through the junction of two different conductors, **heat is absorbed or given out at the junction**. When the current is reversed, the hot and the cold junction change places.

:::fig Peltier effect
type: draw
size: 460 112
pline 80.0 52.6 80.0 94.6 300.0 94.6 300.0 52.6 red
pline 80.0 52.6 80.0 18.6 172.0 18.6 blue
pline 208.0 18.6 300.0 18.6 300.0 52.6 blue
pline 172 18.6 181 18.6 navy
pline 199 18.6 208 18.6 navy
circle 190 18.6 9 fill=white
text 185.6 16 "+" center bold size=8
text 194.6 16 "−" center bold size=8
circle 80.0 52.6 3.4 thin fill=grey
circle 300.0 52.6 3.4 thin fill=grey
arrow 44 64.6 72 55.6 gold
arrow 308 55.6 336 64.6 gold
arrow 44 52.6 72 52.6 gold
arrow 308 52.6 336 52.6 gold
arrow 44 40.6 72 49.6 gold
arrow 308 49.6 336 40.6 gold
text 40 54 "cold" right bold size=7.2
text 40 44 "heat in" right size=6.6
text 342 54 "hot" left bold size=7.2
text 342 44 "heat out" left size=6.6
text 190 100 "material A" center size=7
text 118 7 "material B" center size=7
arrow 168 84.6 212 84.6 navy
text 190 72 "current I" center size=6.8
:::

:::panel
**Q = Π_{AB}It** or heat per second **Π_{AB}I** (Π = Peltier coefficient in volt)
Kelvin relation: **Π = ST** (T in kelvin)
:::

**Reason:** the electrons have a different energy in the two materials. When they go into the material with the higher energy, they take the missing energy from the lattice, and the junction becomes cold.

| Property | Peltier heat | Joule heat |
|---|---|---|
| Relation | Proportional to I | Proportional to I^{2} |
| Direction of current | Heating or cooling | Always heating |
| Place | Only at the junctions | In the whole conductor |
| Reversible | Yes | No |

**Thomson effect:** when a current flows in **one** conductor with a temperature gradient, heat is absorbed or given out along the conductor. It is small.

| Seebeck effect | Peltier effect |
|---|---|
| Temperature difference gives an emf | Current gives a temperature difference |
| Used in thermocouples and generators (TEG) | Used in thermoelectric coolers (TEC) |

:::note Example 2 (Peltier cooling)
A module has 127 couples. Each couple has S = 400 μV/K (p and n together). The cold side is at 300 K and the current is 4 A. Find the Peltier coefficient of one couple and the Peltier cooling of the module.
Π = ST = 400 × 10^{−6} × 300 = **0.12 V**. Q = 127 × 0.12 × 4 = **61 W** (before Joule heat and heat conduction are subtracted).
:::

# 2.4 Expression for Thermo EMF in Terms of T_{1} and T_{2}

The Seebeck coefficient changes slowly with temperature. For most couples it is a straight line:

S = dE/dT = a + bT, where a and b are constants of the two metals.

The total emf between the cold junction T_{1} and the hot junction T_{2} is the integral:

E = ∫ (a + bT) dT from T_{1} to T_{2}

:::panel
**E = a(T_{2} − T_{1}) + (b/2)(T_{2}^{2} − T_{1}^{2})**
:::

This can be written as E = (T_{2} − T_{1})[a + b(T_{1} + T_{2})/2]. The bracket is the Seebeck coefficient at the **mean temperature**. If b is very small, E = a(T_{2} − T_{1}) = S(T_{2} − T_{1}).

When the cold junction is at 0 °C and the hot one at t °C: **E = at + ½bt^{2}**, a **parabola**.

:::fig Thermo emf against the temperature of the hot junction
type: draw
size: 460 120.8
arrow 80 27.4 380 27.4 navy
arrow 90 9.4 90 111.4 navy
text 384 24.8 "t of hot junction (°C)" left size=6.8
text 95 108.8 "E" left size=7.4
pline 90.0 27.4 94.4 32.1 98.8 36.6 103.2 40.9 107.6 45.1 112.0 49.1 116.4 52.9 120.8 56.6 125.2 60 129.6 63.4 134.0 66.5 138.4 69.5 142.8 72.3 147.2 74.9 151.6 77.4 156.0 79.7 160.4 81.8 164.8 83.8 169.2 85.5 173.6 87.2 178.0 88.6 182.4 89.9 186.8 91 191.2 91.9 195.6 92.7 200.0 93.3 204.4 93.7 208.8 94 213.2 94 217.6 94 222.0 93.7 226.4 93.3 230.8 92.7 235.2 91.9 239.6 91 244.0 89.9 248.4 88.6 252.8 87.2 257.2 85.5 261.6 83.8 266.0 81.8 270.4 79.7 274.8 77.4 279.2 74.9 283.6 72.3 288.0 69.5 292.4 66.5 296.8 63.4 301.2 60 305.6 56.6 310.0 52.9 314.4 49.1 318.8 45.1 323.2 40.9 327.6 36.6 332.0 32.1 336.4 27.4 340.8 22.6 345.2 17.5 349.6 12.4 354.0 7 red
line 213.2 27.4 213.2 94 cons
text 213.2 14.8 "t_{n} = 280" center size=7
line 336.4 27.4 358.4 51.4 thin
dot 336.4 27.4
text 361.4 48.8 "t_{i} = 560" left size=6.8
line 213.2 94 253.2 102 thin
dot 213.2 94
text 256.2 99.4 "E_{max} = 1960 μV" left size=6.8
text 85 14.8 "0" right size=7
:::

- **Neutral temperature t_{n}:** the emf is largest. dE/dt = a + bt_{n} = 0, so **t_{n} = −a/b**. It does not depend on the cold junction.
- **Inversion temperature t_{i}:** the emf becomes zero and changes its sign. For t_{1} = 0 °C: **t_{i} = −2a/b**. In general: **t_{i} − t_{n} = t_{n} − t_{1}**.

:::note Example 3 (neutral and inversion temperature)
A couple has a = 14 μV/°C and b = −0.050 μV/(°C)^{2}. The cold junction is at 0 °C. Find the emf at 100 °C, the neutral temperature, the largest emf and the inversion temperature.
E = 14 × 100 − ½ × 0.050 × 100^{2} = 1400 − 250 = **1150 μV**.
t_{n} = 14/0.050 = **280 °C**. E_{max} = 14 × 280 − 0.025 × 280^{2} = **1960 μV**. t_{i} = 2 × 280 = **560 °C**.
:::

:::note Example 4 (both junctions warm)
For the same couple find the emf when the junctions are at 40 °C and 200 °C.
E = 14(200 − 40) − 0.025(200^{2} − 40^{2}) = 2240 − 960 = **1280 μV = 1.28 mV**.
:::

# 2.5 Laws of Thermoelectricity

:::fig Laws of thermoelectricity
type: draw
size: 460 99
pline 30.0 35.6 30.0 75.6 110.0 75.6 110.0 35.6 30.0 35.6 red
poly 39 55.6 38.9 56.8 38.7 57.9 38.3 59 37.8 60.1 37.1 61.1 36.4 62 35.5 62.7 34.5 63.4 33.4 63.9 32.3 64.3 31.2 64.5 30 64.6 28.8 64.5 27.7 64.3 26.6 63.9 25.5 63.4 24.5 62.7 23.6 62 22.9 61.1 22.2 60.1 21.7 59 21.3 57.9 21.1 56.8 21 55.6 21.1 54.4 21.3 53.3 21.7 52.2 22.2 51.1 22.9 50.1 23.6 49.2 24.5 48.5 25.5 47.8 26.6 47.3 27.7 46.9 28.8 46.7 30 46.6 31.2 46.7 32.3 46.9 33.4 47.3 34.5 47.8 35.5 48.5 36.4 49.2 37.1 50.1 37.8 51.1 38.3 52.2 38.7 53.3 38.9 54.4 thin fill=pink
text 70 53 "E = 0" center bold size=7.6
text 70 83 "only metal A" center size=6.8
text 70 7 "1. one metal" center bold size=7
text 16 53 "hot" right size=6.6
pline 171.0 35.6 171.0 75.6 259.0 75.6 259.0 35.6 red
pline 171.0 35.6 199.0 35.6 blue
pline 231.0 35.6 259.0 35.6 blue
pline 199.0 35.6 231.0 35.6 gold
circle 199.0 35.6 2.4 thin fill=grey
circle 231.0 35.6 2.4 thin fill=grey
circle 171.0 35.6 2.4 thin fill=grey
circle 259.0 35.6 2.4 thin fill=grey
text 215 83 "A" center size=7
text 185 24 "B" center size=7
text 245 24 "B" center size=7
text 215 24 "C" center size=7
text 215 53 "E is not changed" center bold size=6.8
text 167 40 "T_{2}" right size=7
text 263 40 "T_{1}" left size=7
text 215 7 "2. third metal C" center bold size=7
poly 330 61.6 380 61.6 380 79.6 330 79.6 thin fill=cream
text 355 68 "E_{12}" center size=7.2
poly 380 61.6 430 61.6 430 79.6 380 79.6 thin fill=pink
text 405 68 "E_{23}" center size=7.2
poly 330 31.6 430 31.6 430 49.6 330 49.6 thin fill=blue
text 380 38 "E_{13} = E_{12} + E_{23}" center size=7
text 330 87 "T_{1}" center size=7
text 380 87 "T_{2}" center size=7
text 430 87 "T_{3}" center size=7
text 380 7 "3. the emfs add" center bold size=7
:::

1. **Law of homogeneous circuit:** a circuit of **one** metal gives no thermo emf, whatever the temperatures along the wire are. Two different metals are necessary.
2. **Law of intermediate metals:** a third metal in the circuit does **not change the emf** if its two ends have the same temperature. So a voltmeter with copper wires can be connected, and the junction can be soldered. It also follows: E_{AC} = E_{AB} + E_{BC}.
3. **Law of intermediate temperatures:** the emf between T_{1} and T_{3} is the sum of the emfs between T_{1} and T_{2} and between T_{2} and T_{3}:

:::panel
**E(T_{1}, T_{3}) = E(T_{1}, T_{2}) + E(T_{2}, T_{3})**
:::

This law is used for the **cold junction correction**, because the tables are made for a cold junction at 0 °C.

:::note Example 5 (cold junction correction)
A type K thermocouple shows 7.336 mV. Its cold junction is at 30 °C. The table gives E(0, 30 °C) = 1.203 mV, E(0, 200 °C) = 8.138 mV and E(0, 210 °C) = 8.539 mV. Find the temperature.
E(0, T) = E(0, 30) + E(30, T) = 1.203 + 7.336 = 8.539 mV, so T = **210 °C**. (Without the correction the answer would be wrong by about 30 °C.)
:::

# 2.6 Figure of Merit

A good thermoelectric material needs a **large Seebeck coefficient** (high voltage), a **high electrical conductivity σ** (small Joule heat) and a **low thermal conductivity κ** (keeps the temperature difference).

:::panel
**Z = S^{2}σ/κ** (unit 1/K), without unit: **ZT = S^{2}σT/κ**
S^{2}σ is the **power factor**. Good materials have ZT of about 1 or more.
:::

Highest efficiency of a generator (T_{h} hot side, T_{c} cold side, T mean temperature):

**η = [(T_{h} − T_{c})/T_{h}] × [√(1 + ZT) − 1]/[√(1 + ZT) + T_{c}/T_{h}]**

The first bracket is the Carnot efficiency. In metals σ and κ are both large (Wiedemann-Franz law), so ZT is small. **Heavily doped semiconductors** (about 10^{25} carriers per m^{3}) are best. Methods to lower κ without lowering σ: heavy atoms, alloys, "rattling" atoms in cages, nanostructures that scatter the phonons.

:::note Example 6 (figure of merit and efficiency)
Bi_{2}Te_{3} has S = 220 μV/K, σ = 1.0 × 10^{5} S/m and κ = 1.6 W/(m K). a) Find Z and ZT at 300 K. b) Find the largest efficiency for ZT = 1, T_{h} = 450 K, T_{c} = 300 K.
a) Z = (220 × 10^{−6})^{2} × 10^{5}/1.6 = **3.03 × 10^{−3} K^{−1}**, ZT = **0.91**.
b) η = (150/450) × (1.414 − 1)/(1.414 + 0.667) = 0.333 × 0.199 = **6.6 %** (Carnot: 33 %).
:::

# 2.7 Thermocouple and Thermopile

A **thermocouple** is a pair of different wires that are welded at one end, the measuring junction. The emf shows the temperature.

| Type | Materials | Range (°C) | About μV/K |
|---|---|---|---|
| T | Copper - constantan | −200 to 350 | 41 |
| J | Iron - constantan | 0 to 750 | 52 |
| K | Chromel - alumel | −200 to 1250 | 41 |
| S | Pt with 10 % Rh - Pt | 0 to 1450 | 10 |

**Advantages:** cheap, small, quick, wide range, needs no battery. **Limits:** small voltage, needs a cold junction correction, not fully linear.

A **thermopile** is **many thermocouples in series**. All hot junctions are on one side, all cold junctions on the other. The emf is n times larger: **E = nS(T_{2} − T_{1})**.

:::fig Thermopile: thermocouples in series
type: draw
size: 460 101
poly 60 79 330 79 330 95 60 95 thin fill=pink
poly 60 7 330 7 330 23 60 23 thin fill=blue
text 195 84.4 "hot side T_{2}" center size=7
text 195 12.4 "cold side T_{1}" center size=7
line 80 25 100 77 red
line 100 77 120 25 navy
circle 100.0 77 2.4 thin fill=grey
line 120 25 140 77 red
line 140 77 160 25 navy
circle 140.0 77 2.4 thin fill=grey
circle 120.0 25 2.4 thin fill=grey
line 160 25 180 77 red
line 180 77 200 25 navy
circle 180.0 77 2.4 thin fill=grey
circle 160.0 25 2.4 thin fill=grey
line 200 25 220 77 red
line 220 77 240 25 navy
circle 220.0 77 2.4 thin fill=grey
circle 200.0 25 2.4 thin fill=grey
line 240 25 260 77 red
line 260 77 280 25 navy
circle 260.0 77 2.4 thin fill=grey
circle 240.0 25 2.4 thin fill=grey
line 280 25 300 77 red
line 300 77 320 25 navy
circle 300.0 77 2.4 thin fill=grey
circle 280.0 25 2.4 thin fill=grey
pline 80.0 25 46.0 25 navy
pline 320.0 25 356.0 25 navy
circle 44.0 25 2.2 thin fill=white
circle 358.0 25 2.2 thin fill=white
text 38 22.4 "−" right bold size=8
text 364 22.4 "+" left bold size=8
text 380 54.4 "metal A" left size=6.8
line 356 57 376 57 red
text 380 42.4 "metal B" left size=6.8
line 356 45 376 45 navy
:::

**Uses:** infrared thermometers (fever thermometer), heat radiation meters, flame safety in gas heaters.

:::note Example 7 (thermopile)
A thermopile of 40 couples (each 52 μV/K) has its hot junctions 0.5 K warmer than the cold ones. Find the output.
E = 40 × 52 × 10^{−6} × 0.5 = **1.04 mV**. One couple alone would give only 26 μV.
:::

# 2.8 Thermoelectric Generator (TEG)

**Principle:** Seebeck effect. A TEG changes heat directly into electrical power.

:::fig Thermoelectric generator: p- and n-legs in series
type: draw
size: 460 141
poly 60.0 97 330.0 97 330.0 107 60.0 107 thin fill=pink
poly 60.0 23 330.0 23 330.0 33 60.0 33 thin fill=blue
poly 70.0 39 100.0 39 100.0 91 70.0 91 thin fill=pink
text 85.0 68.4 "p" center bold size=8
poly 114.0 39 144.0 39 144.0 91 114.0 91 thin fill=blue
text 129.0 68.4 "n" center bold size=8
poly 158.0 39 188.0 39 188.0 91 158.0 91 thin fill=pink
text 173.0 68.4 "p" center bold size=8
poly 202.0 39 232.0 39 232.0 91 202.0 91 thin fill=blue
text 217.0 68.4 "n" center bold size=8
poly 246.0 39 276.0 39 276.0 91 246.0 91 thin fill=pink
text 261.0 68.4 "p" center bold size=8
poly 290.0 39 320.0 39 320.0 91 290.0 91 thin fill=blue
text 305.0 68.4 "n" center bold size=8
poly 67.0 91 147.0 91 147.0 97 67.0 97 thin fill=cream
poly 155.0 91 235.0 91 235.0 97 155.0 97 thin fill=cream
poly 243.0 91 323.0 91 323.0 97 243.0 97 thin fill=cream
poly 46.0 33 103.0 33 103.0 39 46.0 39 thin fill=cream
poly 111.0 33 191.0 33 191.0 39 111.0 39 thin fill=cream
poly 199.0 33 279.0 33 279.0 39 199.0 39 thin fill=cream
poly 287.0 33 344.0 33 344.0 39 287.0 39 thin fill=cream
circle 85.0 59 2.8 thin fill=white
arrow 85.0 55 85.0 42 red
circle 129.0 59 2.8 thin fill=grey
arrow 129.0 55 129.0 42 navy
circle 173.0 59 2.8 thin fill=white
arrow 173.0 55 173.0 42 red
circle 217.0 59 2.8 thin fill=grey
arrow 217.0 55 217.0 42 navy
circle 261.0 59 2.8 thin fill=white
arrow 261.0 55 261.0 42 red
circle 305.0 59 2.8 thin fill=grey
arrow 305.0 55 305.0 42 navy
text 195.0 99.4 "ceramic plate, hot" center size=6.6
text 195.0 25.4 "ceramic plate, cold" center size=6.6
arrow 100.0 127 100.0 109 gold
arrow 100.0 21 100.0 7 gold
arrow 195.0 127 195.0 109 gold
arrow 195.0 21 195.0 7 gold
arrow 290.0 127 290.0 109 gold
arrow 290.0 21 290.0 7 gold
text 306.0 116.4 "heat in" left size=6.8
text 306.0 10.4 "heat out" left size=6.8
pline 344.0 36 400.0 36 400.0 49 navy
pline 400.0 49 400.0 56 396.4 58.2 403.6 62.5 396.4 66.8 403.6 71.2 396.4 75.5 403.6 79.8 400.0 82 400.0 89 navy
text 412.0 66.4 "load" left size=7.2
pline 400.0 89 400.0 135 34.0 135 34.0 36 46.0 36 navy
text 40.0 42.4 "+" left bold size=8
text 352.0 42.4 "−" center bold size=8
text 62.0 10.4 "" left size=6
:::

**Construction**

- Many **p-type and n-type legs** (heavily doped semiconductor) stand between two **ceramic plates** (Al_{2}O_{3} or AlN).
- **Copper strips** connect p and n legs. The legs are **electrically in series** and **thermally in parallel**.
- One plate touches the heat source, the other a heat sink.

**Working**

1. At the hot side the holes in the p-leg and the electrons in the n-leg get more energy.
2. Both types move to the **cold side**. The holes make the cold end of the p-leg positive, the electrons make the cold end of the n-leg negative.
3. The voltages of the legs add up. A load at the terminals gets a direct current.

:::panel
Open-circuit voltage: V_{oc} = nS(T_{h} − T_{c}); I = V_{oc}/(R + R_{L})
Largest power for R_{L} = R: **P_{max} = V_{oc}^{2}/(4R)**
:::

:::note Example 8 (power of a TEG)
A TEG has 100 couples with S = 400 μV/K per couple and an internal resistance of 3.0 Ω. The sides are at 200 °C and 50 °C. Find the open-circuit voltage, the largest power and the current.
V_{oc} = 100 × 400 × 10^{−6} × 150 = **6.0 V**. P_{max} = 6.0^{2}/(4 × 3.0) = **3.0 W**. I = 6.0/(3.0 + 3.0) = **1.0 A**.
:::

**Advantages:** no moving parts, silent, long life, works with waste heat, any size. **Limits:** low efficiency (about 5 to 8 %), expensive materials.

# 2.9 Thermoelectric Cooler (TEC)

**Principle:** Peltier effect. The construction is the same as in a TEG, but a **DC source** drives a current through the legs.

:::fig Thermoelectric cooler
type: draw
size: 460 148.6
poly 60.0 106.6 330.0 106.6 330.0 116.6 60.0 116.6 thin fill=blue
poly 60.0 32.6 330.0 32.6 330.0 42.6 60.0 42.6 thin fill=pink
poly 70.0 48.6 100.0 48.6 100.0 100.6 70.0 100.6 thin fill=pink
text 85.0 78 "p" center bold size=8
poly 114.0 48.6 144.0 48.6 144.0 100.6 114.0 100.6 thin fill=blue
text 129.0 78 "n" center bold size=8
poly 158.0 48.6 188.0 48.6 188.0 100.6 158.0 100.6 thin fill=pink
text 173.0 78 "p" center bold size=8
poly 202.0 48.6 232.0 48.6 232.0 100.6 202.0 100.6 thin fill=blue
text 217.0 78 "n" center bold size=8
poly 246.0 48.6 276.0 48.6 276.0 100.6 246.0 100.6 thin fill=pink
text 261.0 78 "p" center bold size=8
poly 290.0 48.6 320.0 48.6 320.0 100.6 290.0 100.6 thin fill=blue
text 305.0 78 "n" center bold size=8
poly 67.0 100.6 147.0 100.6 147.0 106.6 67.0 106.6 thin fill=cream
poly 155.0 100.6 235.0 100.6 235.0 106.6 155.0 106.6 thin fill=cream
poly 243.0 100.6 323.0 100.6 323.0 106.6 243.0 106.6 thin fill=cream
poly 46.0 42.6 103.0 42.6 103.0 48.6 46.0 48.6 thin fill=cream
poly 111.0 42.6 191.0 42.6 191.0 48.6 111.0 48.6 thin fill=cream
poly 199.0 42.6 279.0 42.6 279.0 48.6 199.0 48.6 thin fill=cream
poly 287.0 42.6 344.0 42.6 344.0 48.6 287.0 48.6 thin fill=cream
circle 85.0 68.6 2.8 thin fill=white
arrow 85.0 64.6 85.0 51.6 red
circle 129.0 68.6 2.8 thin fill=grey
arrow 129.0 64.6 129.0 51.6 navy
circle 173.0 68.6 2.8 thin fill=white
arrow 173.0 64.6 173.0 51.6 red
circle 217.0 68.6 2.8 thin fill=grey
arrow 217.0 64.6 217.0 51.6 navy
circle 261.0 68.6 2.8 thin fill=white
arrow 261.0 64.6 261.0 51.6 red
circle 305.0 68.6 2.8 thin fill=grey
arrow 305.0 64.6 305.0 51.6 navy
text 195.0 109 "cold side" center size=6.6
text 195.0 35 "hot side" center size=6.6
poly 120.0 116.6 270.0 116.6 270.0 130.6 120.0 130.6 thin fill=white
text 195.0 121 "object to be cooled" center size=6.6
poly 66.0 18.6 69.0 18.6 69.0 32.6 66.0 32.6 thin fill=grey
poly 81.0 18.6 84.0 18.6 84.0 32.6 81.0 32.6 thin fill=grey
poly 96.0 18.6 99.0 18.6 99.0 32.6 96.0 32.6 thin fill=grey
poly 111.0 18.6 114.0 18.6 114.0 32.6 111.0 32.6 thin fill=grey
poly 126.0 18.6 129.0 18.6 129.0 32.6 126.0 32.6 thin fill=grey
poly 141.0 18.6 144.0 18.6 144.0 32.6 141.0 32.6 thin fill=grey
poly 156.0 18.6 159.0 18.6 159.0 32.6 156.0 32.6 thin fill=grey
poly 171.0 18.6 174.0 18.6 174.0 32.6 171.0 32.6 thin fill=grey
poly 186.0 18.6 189.0 18.6 189.0 32.6 186.0 32.6 thin fill=grey
poly 201.0 18.6 204.0 18.6 204.0 32.6 201.0 32.6 thin fill=grey
poly 216.0 18.6 219.0 18.6 219.0 32.6 216.0 32.6 thin fill=grey
poly 231.0 18.6 234.0 18.6 234.0 32.6 231.0 32.6 thin fill=grey
poly 246.0 18.6 249.0 18.6 249.0 32.6 246.0 32.6 thin fill=grey
poly 261.0 18.6 264.0 18.6 264.0 32.6 261.0 32.6 thin fill=grey
poly 276.0 18.6 279.0 18.6 279.0 32.6 276.0 32.6 thin fill=grey
poly 291.0 18.6 294.0 18.6 294.0 32.6 291.0 32.6 thin fill=grey
poly 306.0 18.6 309.0 18.6 309.0 32.6 306.0 32.6 thin fill=grey
poly 321.0 18.6 324.0 18.6 324.0 32.6 321.0 32.6 thin fill=grey
text 195.0 7 "heat sink with fan" center size=6.8
pline 344.0 45.6 396.0 45.6 396.0 62.6 navy
pline 396.0 62.6 396.0 71.6 navy
pline 396.0 89.6 396.0 98.6 navy
circle 396.0 80.6 9 fill=white
text 396.0 73.6 "+" center bold size=8
text 396.0 82.6 "−" center bold size=8
text 409.0 78 "DC" left size=7.2
pline 396.0 98.6 396.0 142.6 34.0 142.6 34.0 45.6 46.0 45.6 navy
arrow 374.0 45.6 352.0 45.6 red
text 363.0 52 "I" center bold size=7.4
:::

**Working**

1. The current enters the n-leg and leaves by the p-leg. In both legs the carriers (electrons in n, holes in p) move from the top to the bottom.
2. At the top junction they absorb heat from the object: the **cold side**.
3. They carry the heat to the bottom junction and give it out there: the **hot side** with heat sink and fan.
4. Reversed current: the device heats instead of cools.

:::panel
Heat taken from the cold side: **Q_{c} = SIT_{c} − ½I^{2}R − K(T_{h} − T_{c})**
Electrical power: P = SI(T_{h} − T_{c}) + I^{2}R; **COP = Q_{c}/P**
:::

:::note Example 9 (cooler)
A Peltier module has S = 0.050 V/K, R = 2.0 Ω and K = 0.50 W/K. T_{c} = 280 K, T_{h} = 310 K, I = 3.0 A. Find the cooling power, the electrical power and the COP.
Q_{c} = 0.050 × 3 × 280 − ½ × 9 × 2 − 0.50 × 30 = 42 − 9 − 15 = **18 W**.
P = 0.050 × 3 × 30 + 9 × 2 = 4.5 + 18 = **22.5 W**. COP = 18/22.5 = **0.80**.
:::

# 2.10 Low, Mid and High Temperature Materials

:::fig Useful temperature range of thermoelectric materials
type: draw
size: 460 101.6
arrow 96 18.6 426 18.6 navy
text 430 16 "T (K)" left size=6.8
line 119.5 18.6 119.5 15.6 thin
text 119.5 7 "300" center size=6.6
line 166.5 18.6 166.5 15.6 thin
text 166.5 7 "500" center size=6.6
line 213.5 18.6 213.5 15.6 thin
text 213.5 7 "700" center size=6.6
line 260.5 18.6 260.5 15.6 thin
text 260.5 7 "900" center size=6.6
line 307.5 18.6 307.5 15.6 thin
text 307.5 7 "1100" center size=6.6
line 354.5 18.6 354.5 15.6 thin
text 354.5 7 "1300" center size=6.6
poly 100.7 26.6 166.5 26.6 166.5 38.6 100.7 38.6 thin fill=blue
text 90 30 "Bi_{2}Te_{3}" right size=7
poly 154.8 45.6 248.8 45.6 248.8 57.6 154.8 57.6 thin fill=cream
text 90 49 "PbTe, TAGS" right size=7
poly 166.5 64.6 255.8 64.6 255.8 76.6 166.5 76.6 thin fill=cream
text 90 68 "skutterudites" right size=7
poly 260.5 83.6 354.5 83.6 354.5 95.6 260.5 95.6 thin fill=pink
text 90 87 "SiGe" right size=7
:::

| Range | Material | Typical ZT | Use |
|---|---|---|---|
| **Low** (up to about 500 K) | Bi_{2}Te_{3}, Sb_{2}Te_{3}, Bi_{2}Se_{3} alloys | About 1 | Coolers, wearable devices, small waste heat |
| **Mid** (500 to 900 K) | PbTe, TAGS, skutterudites (CoSb_{3}), Mg_{2}Si, half-Heusler | 1 to 1.5 | Car exhaust, industry |
| **High** (above 900 K) | SiGe, La_{3−x}Te_{4}, Yb_{14}MnSb_{11}, oxides | About 1 | Space generators |

In a **segmented leg** two materials are joined: the high temperature material on the hot side, Bi_{2}Te_{3} on the cold side.

# 2.11 Applications

:::fig Applications of thermoelectric devices
type: draw
size: 460 124
poly 20 45.6 150 45.6 150 73.6 20 73.6 thin fill=pink
text 85 57 "hot exhaust gas" center size=6.8
poly 38 73.6 52 73.6 52 81.6 38 81.6 thin fill=cream
poly 38 37.6 52 37.6 52 45.6 38 45.6 thin fill=cream
poly 58 73.6 72 73.6 72 81.6 58 81.6 thin fill=cream
poly 58 37.6 72 37.6 72 45.6 58 45.6 thin fill=cream
poly 78 73.6 92 73.6 92 81.6 78 81.6 thin fill=cream
poly 78 37.6 92 37.6 92 45.6 78 45.6 thin fill=cream
poly 98 73.6 112 73.6 112 81.6 98 81.6 thin fill=cream
poly 98 37.6 112 37.6 112 45.6 98 45.6 thin fill=cream
poly 118 73.6 132 73.6 132 81.6 118 81.6 thin fill=cream
poly 118 37.6 132 37.6 132 45.6 118 45.6 thin fill=cream
poly 30 81.6 140 81.6 140 93.6 30 93.6 thin fill=blue
poly 30 25.6 140 25.6 140 37.6 30 37.6 thin fill=blue
text 85 85 "cooling water" center size=6.4
text 85 29 "cooling water" center size=6.4
line 45 77.6 38 107.6 thin
dot 45.0 77.6
text 38 110 "TEG module" center size=6.8
arrow 6 59.6 20 59.6 red
arrow 150 59.6 168 59.6 red
text 85 7 "car exhaust" center bold size=7
poly 206 25.6 290 25.6 290 97.6 206 97.6 thin fill=grey
poly 214 33.6 268 33.6 268 89.6 214 89.6 thin fill=white
poly 268 51.6 276 51.6 276 71.6 268 71.6 thin fill=cream
poly 290 47.6 304 47.6 304 50.6 290 50.6 thin fill=grey
poly 290 53.6 304 53.6 304 56.6 290 56.6 thin fill=grey
poly 290 59.6 304 59.6 304 62.6 290 62.6 thin fill=grey
poly 290 65.6 304 65.6 304 68.6 290 68.6 thin fill=grey
poly 290 71.6 304 71.6 304 74.6 290 74.6 thin fill=grey
poly 276 47.6 290 47.6 290 75.6 276 75.6 thin fill=pink
text 241 59 "cold box" center size=6.8
line 272 67.6 276 109.6 thin
dot 272.0 67.6
text 276 112 "TEC" center size=6.8
text 248 7 "refrigerator" center bold size=7
circle 385.0 61.6 14.0 thin fill=pink
poly 399 57.6 410 57.6 410 65.6 399 65.6 thin fill=cream
line 410 61.6 427 61.6 thick
poly 397.7 68.7 405.5 76.4 399.8 82.1 392.1 74.3 thin fill=cream
line 402.7 79.3 414.7 91.3 thick
poly 389 75.6 389 86.6 381 86.6 381 75.6 thin fill=cream
line 385 86.6 385 103.6 thick
poly 377.9 74.3 370.2 82.1 364.5 76.4 372.3 68.7 thin fill=cream
line 367.3 79.3 355.3 91.3 thick
poly 371 65.6 360 65.6 360 57.6 371 57.6 thin fill=cream
line 360 61.6 343 61.6 thick
poly 372.3 54.5 364.5 46.8 370.2 41.1 377.9 48.9 thin fill=cream
line 367.3 43.9 355.3 31.9 thick
poly 381 47.6 381 36.6 389 36.6 389 47.6 thin fill=cream
line 385 36.6 385 19.6 thick
poly 392.1 48.9 399.8 41.1 405.5 46.8 397.7 54.5 thin fill=cream
line 402.7 43.9 414.7 31.9 thick
circle 385.0 61.6 25.0 thin
text 385 59 "PuO_{2}" center size=6.6
line 399.1 75.7 421 107.6 thin
dot 399.1 75.7
text 424 105 "legs" left size=6.8
text 385 7 "RTG with fins" center bold size=7
:::

**1. Exhaust of automobiles.** Only about one third of the fuel energy moves the car; a large part leaves with the **exhaust gas at 300 to 700 °C**. TEG modules (skutterudite or half-Heusler) are put between the exhaust pipe and the cooling water. They charge the battery with some 100 W, so the alternator works less and the car uses about 2 to 5 % less fuel. Difficulties: cost, weight, resistance to the flow of the gas, changing temperature.

**2. Thermoelectric refrigerator.** A TEC cools a small box. There is no compressor and no cooling gas, no noise and no vibration, and the temperature can be controlled exactly. Uses: car and hotel refrigerators, vaccine boxes, cooling of laser diodes, CPUs and infrared detectors. Limit: COP of about 0.5 to 1, so it is only good for small powers.

**3. Space programme: Radioisotope Thermoelectric Generator (RTG).** Far from the Sun solar cells do not work. An RTG uses the heat of **radioactive decay** of **plutonium-238** (half-life 87.7 years, about 0.57 W/g). The fuel (PuO_{2}) is the hot side at about 1000 °C; fins radiate the heat into space. The legs are SiGe or PbTe/TAGS. RTGs worked for decades without service: Voyager 1 and 2, Cassini, New Horizons, the Mars rovers Curiosity and Perseverance.

:::note Example 10 (power of an RTG)
An RTG has a heat power of 2000 W at the start and an efficiency of 5.5 %. Find the electrical power at the start and the heat power after 14 years (half-life 87.7 years).
P = 0.055 × 2000 = **110 W**. Heat after 14 years = 2000 × (1/2)^{14/87.7} = 2000 × 0.895 = **1790 W**. So the power falls only very slowly.
:::

# 2.12 Practice (with answers)

:::panel
1. What is the emf when both junctions have the same temperature? (**zero**)
2. Which effect is used in a TEC? (**Peltier effect**)
3. S = 52 μV/K, ΔT = 250 K. Find the emf. (**13 mV**)
4. S = 200 μV/K at 300 K. Find the Peltier coefficient. (**0.060 V**)
5. a = 16 μV/°C, b = −0.040 μV/(°C)^{2}. Find the neutral temperature. (**400 °C**)
6. The neutral temperature is 270 °C and the cold junction is at 20 °C. Find the inversion temperature. (**520 °C**)
7. Which law allows a voltmeter in the circuit? (**law of intermediate metals**)
8. V_{oc} = 4 V and R = 2 Ω. Find the largest power of the TEG. (**2 W**)
9. Why are semiconductors better than metals? (**large S and low κ**)
10. Which fuel is used in an RTG? (**plutonium-238**)
:::

# 2.13 Quick Revision

:::panel
**Seebeck:** temperature difference → emf, E = S(T_{2} − T_{1}). **Peltier:** current → heating or cooling, Q = ΠIt, Π = ST.
**Thermo emf:** E = a(T_{2} − T_{1}) + (b/2)(T_{2}^{2} − T_{1}^{2}); t_{n} = −a/b, t_{i} = 2t_{n} − t_{1}.
**Laws:** homogeneous circuit, intermediate metals, intermediate temperatures.
**Figure of merit:** Z = S^{2}σ/κ. **Thermopile:** many couples in series.
**TEG:** legs in series electrically, in parallel thermally; P_{max} = V_{oc}^{2}/4R. **TEC:** Q_{c} = SIT_{c} − ½I^{2}R − KΔT.
**Materials:** low Bi_{2}Te_{3}, mid PbTe and skutterudites, high SiGe.
**Uses:** car exhaust, refrigerator, RTG with Pu-238.
:::

# 2.14 Important Exam Questions

:::panel
1. Explain thermo emf and thermo current. Explain the Seebeck effect.
2. Explain the Peltier effect. Distinguish between Peltier heat and Joule heat.
3. Derive the expression for the thermo emf in terms of T_{1} and T_{2}. Define neutral and inversion temperature.
4. State and explain the laws of thermoelectricity.
5. Define the Seebeck coefficient, the Peltier coefficient and the figure of merit. What makes a good thermoelectric material?
6. Explain thermocouples and the thermopile.
7. Explain the construction and working of a thermoelectric generator.
8. Explain the construction and working of a thermoelectric cooler.
9. Explain low, mid and high temperature thermoelectric materials.
10. Explain the use of thermoelectric devices in automobiles, refrigerators and space (RTG).
11. Numericals: thermo emf, Peltier heat, figure of merit, power of a TEG, COP of a TEC.
:::
