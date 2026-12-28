---
code: 1BCHEM102
subject: Applied Chemistry for Advanced Metal Protection and Sustainable Energy Systems
scheme: VTU 2025 Scheme
module: 2
title: Sustainable Fuels
syllabus: Fuels: introduction, calorific value, determination of calorific value using the bomb calorimeter, numerical problems on GCV and NCV. Knocking in internal combustion engines and its mechanism. Anti-knocking agents: MTBE and ETBE. Importance of octane and cetane rating of fuel. Green fuels: introduction, power alcohol: properties, applications and limitations; biodiesel: synthesis by transesterification, advantages and applications. Green hydrogen by photocatalytic water splitting and its advantages. Hydrogen storage: introduction, advantages and limitations of metal hydride and ammonia as chemical hydrogen carriers.
---

# 2.1 Fuels and Calorific Value

A **fuel** is a substance that gives a large amount of heat when it burns in air. It contains carbon and hydrogen: C + O_{2} → CO_{2} + heat, 2H_{2} + O_{2} → 2H_{2}O + heat.

| | Natural (primary) | Prepared (secondary) |
|---|---|---|
| **Solid** | Wood, coal | Charcoal, coke |
| **Liquid** | Crude oil | Petrol, diesel, alcohol, **biodiesel** |
| **Gas** | Natural gas | LPG, coal gas, biogas, **hydrogen** |

**A good fuel:** high calorific value, moderate ignition temperature, little ash and moisture, no harmful gases, safe to store, cheap.

**Calorific value (CV):** heat given by the complete burning of **unit mass (1 kg)** or unit volume of the fuel. Units: kJ/kg, MJ/kg, kJ/m^{3}.

| | Gross calorific value (GCV) | Net calorific value (NCV) |
|---|---|---|
| **Definition** | Heat when the products are **cooled to room temperature** (steam is condensed) | Heat when the products **escape as gases** (steam is not condensed) |
| **Other name** | Higher calorific value | Lower calorific value |
| **Contains the latent heat of steam** | Yes | No |
| **Used for** | Bomb calorimeter | Real engines and boilers |

**NCV = GCV − latent heat of the steam.** 1 part of hydrogen gives 9 parts of water, and the latent heat is 2454 kJ/kg:

:::panel
**NCV = GCV − 0.09 × %H × 2454 kJ/kg**
:::

| Fuel | Hydrogen | Petrol | Diesel | Biodiesel | Ethanol | Coal |
|---|---|---|---|---|---|---|
| GCV (MJ/kg) | 142 | 47 | 45 | 40 | 30 | 20 to 33 |

# 2.2 Bomb Calorimeter

The **bomb calorimeter** measures the calorific value of **solid and liquid fuels**.

:::fig Bomb calorimeter and the temperature curve
type: draw
size: 460 120.4
poly 56 7 204 7 204 93 56 93 thin fill=white
poly 70 13 190 13 190 81 70 81 thin fill=blue
pline 70.0 87 70.0 13 190.0 13 190.0 87 navy
poly 104 21 150 21 150 71 104 71 thin fill=grey
poly 110 27 144 27 144 63 110 63 thin fill=white
poly 100 69 154 69 154 76 100 76 thin fill=grey
line 120 76 120 43 navy
line 134 76 134 43 navy
poly 119 35 135 35 132 29 122 29 thin fill=cream
pline 120.0 43 124.0 38 130.0 38 134.0 43 red
pline 120.0 76 120.0 105 navy
pline 134.0 76 134.0 105 navy
text 127 108.4 "6 V" center size=6.6
poly 170 29 174 29 174 111 170 111 thin fill=white
line 172 31 172 79 red
line 86 23 86 107 navy
line 78 23 94 23 thick
line 78 39 94 39 thick
line 86 97 50 101 thin
dot 86.0 97
text 47 98.4 "stirrer" right size=6.8
line 106 49 50 73 thin
dot 106.0 49
text 47 70.4 "steel bomb" right size=6.8
line 76 31 50 45 thin
dot 76.0 31
text 47 42.4 "water" right size=6.8
line 62 17 50 17 thin
dot 62.0 17
text 47 14.4 "air jacket" right size=6.8
line 173 101 214 105 thin
dot 173.0 101
text 217 102.4 "thermometer" left size=6.8
line 114 59 214 83 thin
dot 114.0 59
text 217 80.4 "oxygen, 25 to 30 bar" left size=6.8
line 128 39 214 61 thin
dot 128.0 39
text 217 58.4 "fuse wire" left size=6.8
line 130 32 214 39 thin
dot 130.0 32
text 217 36.4 "fuel in the crucible" left size=6.8
arrow 330 19 440 19 navy
arrow 330 19 330 93 navy
text 385 7.4 "time" center size=6.8
text 330 97.4 "temperature" center size=6.8
pline 330.0 33 360.0 34 362.0 42.2 364.0 48.8 366.0 54.3 368.0 58.8 370.0 62.4 372.0 65.4 374.0 67.9 376.0 69.9 378.0 71.6 380.0 72.9 382.0 74 384.0 74.9 386.0 75.7 388.0 76.3 390.0 76.8 392.0 77.2 394.0 77.5 400.0 77.5 404.0 77 408.0 76.5 412.0 76 416.0 75.5 420.0 75 424.0 74.5 428.0 74 432.0 73.5 red
text 348 38.4 "t_{1}" center size=6.8
text 400 82.4 "t_{2}" center size=6.8
line 360 34 376 27 thin
dot 360.0 34
text 379 24.4 "ignition" left size=6.8
:::

**Principle:** a known mass of the fuel burns in oxygen in a closed steel vessel. The heat is taken up by the water and the calorimeter. **Heat given by the fuel = heat taken up.**

**Construction:** a strong **stainless steel bomb** with a gas-tight lid, two electrodes with a **fuse wire (Mg)** and a crucible; a **copper calorimeter** with water, stirrer and a thermometer that reads 0.01 °C; an air jacket and a water jacket against heat loss.

**Working:**

1. About 0.5 to 1 g of the fuel is weighed into the crucible (m kg).
2. The bomb is filled with **oxygen at 25 to 30 bar** and put into the calorimeter with W kg of water.
3. The stirrer runs. The first temperature t_{1} is noted.
4. A current (6 V) lights the fuse wire, and the fuel burns.
5. The highest temperature t_{2} is noted.

:::panel
**GCV = (W + w)(t_{2} − t_{1})S/m** (w = water equivalent of the calorimeter, S = 4.187 kJ/kg °C)
:::

**Corrections:** the heat of the fuse wire and of the acids (HNO_{3}, H_{2}SO_{4}) formed in the bomb is subtracted; the cooling correction is added to the temperature rise.

:::note Example 1 (GCV and NCV)
0.85 g of coal with 5 % hydrogen is burnt in a bomb calorimeter with 2000 g of water. The water equivalent is 450 g and the temperature rises by 2.6 °C. Find the GCV and the NCV.
GCV = (2.00 + 0.45) × 2.6 × 4.187/(0.85 × 10^{−3}) = **31 380 kJ/kg**.
NCV = 31 380 − 0.09 × 5 × 2454 = 31 380 − 1104 = **30 270 kJ/kg**.
:::

:::note Example 2 (temperature rise)
0.60 g of petrol (GCV 44 000 kJ/kg) burns in a calorimeter with 2.9 kg of water (with water equivalent). How much does the temperature rise?
Heat = 44 000 × 0.60 × 10^{−3} = 26.4 kJ. Δt = 26.4/(2.9 × 4.187) = **2.17 °C**.
:::

:::note Example 3 (with corrections)
1.0 g of a fuel gives a temperature rise of 2.42 °C with 2200 g of water and a water equivalent of 600 g. The cooling correction is 0.04 °C. Fuse wire and acids gave 0.12 kJ. Find the GCV.
Δt = 2.42 + 0.04 = 2.46 °C. Heat = 2.8 × 4.187 × 2.46 = 28.84 kJ. GCV = (28.84 − 0.12)/(1.0 × 10^{−3}) = **28 720 kJ/kg**.
:::

# 2.3 Knocking in Internal Combustion Engines

In a **petrol engine** the mixture of petrol vapour and air is compressed and lit by a **spark**. The flame should move smoothly through the cylinder.

**Knocking:** a part of the mixture explodes by itself **before the flame arrives**. A pressure wave hits the piston and the walls, and a metallic sound is heard.

:::fig Normal burning and knocking in a petrol engine
type: draw
size: 460 121
pline 40.0 21.6 40.0 97.6 124.0 97.6 124.0 21.6 thick
poly 42 25.6 122 25.6 122 41.6 42 41.6 thin fill=grey
poly 78 97.6 86 97.6 86 109.6 78 109.6 thin fill=white
line 82 97.6 82 91.6 navy
poly 119.4 96.6 118.6 89.5 116.2 82.8 112.3 76.6 107 71.3 100.7 67.2 93.6 64.3 85.9 62.8 78.1 62.8 70.4 64.3 63.3 67.2 57 71.3 51.7 76.6 47.8 82.8 45.4 89.5 44.6 96.6 thin fill=cream
text 82 77 "burnt" center size=6.4
arrow 49.6 79.6 40.1 74.6 red
arrow 63.3 67.2 57.8 58.5 red
arrow 82 62.6 82 52.6 red
arrow 100.7 67.2 106.2 58.5 red
arrow 114.4 79.6 123.9 74.6 red
text 82 31 "piston" center size=6.6
text 82 7 "normal burning" center bold size=7
pline 170.0 21.6 170.0 97.6 254.0 97.6 254.0 21.6 thick
poly 172 25.6 252 25.6 252 41.6 172 41.6 thin fill=grey
poly 208 97.6 216 97.6 216 109.6 208 109.6 thin fill=white
line 212 97.6 212 91.6 navy
poly 240.6 96.6 240 91.2 238.1 86 235.1 81.3 231.1 77.3 226.3 74.1 220.8 71.9 215 70.7 209 70.7 203.2 71.9 197.7 74.1 192.9 77.3 188.9 81.3 185.9 86 184 91.2 183.4 96.6 thin fill=cream
text 212 77 "burnt" center size=6.4
circle 186.0 51.6 5.0 thin fill=pink
line 192 51.6 196 51.6 red
line 189 56.8 191 60.3 red
line 183 56.8 181 60.3 red
line 180 51.6 176 51.6 red
line 183 46.4 181 42.9 red
line 189 46.4 191 42.9 red
circle 238.0 51.6 5.0 thin fill=pink
line 244 51.6 248 51.6 red
line 241 56.8 243 60.3 red
line 235 56.8 233 60.3 red
line 232 51.6 228 51.6 red
line 235 46.4 233 42.9 red
line 241 46.4 243 42.9 red
text 212 31 "piston" center size=6.6
text 212 7 "knocking" center bold size=7
line 82 103.6 112 111.6 thin
dot 82.0 103.6
text 115 109 "spark plug" left size=6.8
line 238 51.6 264 67.6 thin
dot 238.0 51.6
text 267 65 "end gas" left size=6.8
text 267 55 "explodes" left size=6.6
arrow 338 27.6 450 27.6 navy
arrow 338 27.6 338 101.6 navy
text 394 16 "crank angle" center size=6.8
text 338 106 "pressure" center size=6.8
pline 338.0 35.8 341.0 36 344.0 36.3 347.0 36.8 350.0 37.7 353.0 38.9 356.0 40.7 359.0 43.3 362.0 46.7 365.0 51 368.0 56.2 371.0 62.2 374.0 68.6 377.0 75.1 380.0 81.1 383.0 86.2 386.0 89.8 389.0 91.5 392.0 91.1 395.0 88.8 398.0 84.7 401.0 79.2 404.0 73 407.0 66.4 410.0 60.1 413.0 54.4 416.0 49.5 419.0 45.5 422.0 42.4 425.0 40.1 428.0 38.4 431.0 37.3 434.0 36.6 437.0 36.2 440.0 35.9 navy
pline 390.0 105.6 391.5 79 393.0 101.5 394.5 79.7 396.0 96.1 397.5 78 399.0 89.6 400.5 74.4 402.0 82.3 403.5 69.5 405.0 74.8 406.5 64 408.0 67.4 409.5 58.4 411.0 60.5 412.5 53.1 414.0 54.5 415.5 48.5 417.0 49.5 418.5 44.8 420.0 45.5 421.5 41.8 red
text 442 87 "knocking" right size=6.4
:::

**Compression ratio (CR) = volume at the start/volume at the end of compression.** A high CR gives a better efficiency: **η = 1 − 1/CR^{0.4}**. But a high CR also makes the mixture hotter, so knocking begins.

## 2.3.1 Mechanism

**Normal burning:** C_{2}H_{6} + 3½O_{2} → 2CO_{2} + 3H_{2}O (slow, smooth).

**Knocking:** above the critical compression ratio the hydrocarbon in the hot end gas forms unstable **peroxides**. They break up and start **chain reactions** that are very fast:

- C_{2}H_{6} + O_{2} → CH_{3}−O−O−CH_{3} (peroxide)
- CH_{3}−O−O−CH_{3} → CH_{3}CHO + H_{2}O
- CH_{3}CHO + 1½O_{2} → HCHO + H_{2}O + CO_{2}
- HCHO + O_{2} → H_{2}O + CO_{2}

The heat comes out in a very short time: explosion and pressure wave.

**Effects of knocking:** loss of power, more fuel used, overheating, damage of piston and bearings, noise. **Causes:** wrong fuel, CR too high, spark too early, hot engine, carbon deposits.

**Structure and knocking:** straight-chain alkanes knock most. The tendency falls in the order: **straight-chain alkanes > branched alkanes > alkenes > cycloalkanes > aromatics**.

:::note Example 4 (efficiency and compression ratio)
Find the ideal efficiency of a petrol engine with CR = 8 and with CR = 11.
CR 8: η = 1 − 1/8^{0.4} = 1 − 0.435 = **56.5 %**. CR 11: η = 1 − 0.383 = **61.7 %**. A better fuel allows a higher CR, so the same work needs about 8 % less fuel.
:::

# 2.4 Anti-Knocking Agents: MTBE and ETBE

**Anti-knocking agents** are added to petrol to reduce knocking. The old agent **tetraethyl lead** is poisonous and spoils the catalytic converter, so it is forbidden. Today **oxygen compounds (ethers, alcohols)** are used.

| | MTBE: methyl tertiary butyl ether | ETBE: ethyl tertiary butyl ether |
|---|---|---|
| **Formula** | (CH_{3})_{3}C−O−CH_{3} | (CH_{3})_{3}C−O−C_{2}H_{5} |
| **Made from** | Isobutene + **methanol** | Isobutene + **ethanol** (can be renewable) |
| **Octane number** | About 117 | About 118 |
| **Oxygen** | 18.2 % | 15.7 % |
| **Boiling point** | 55 °C | 73 °C |
| **Amount in petrol** | Up to 15 % | Up to 22 % |
| **Problem** | Dissolves in ground water, bad taste | More expensive, less soluble in water |

**Preparation** (acid ion-exchange resin as catalyst, 50 to 90 °C):

- (CH_{3})_{2}C=CH_{2} + CH_{3}OH → (CH_{3})_{3}C−O−CH_{3}
- (CH_{3})_{2}C=CH_{2} + C_{2}H_{5}OH → (CH_{3})_{3}C−O−C_{2}H_{5}

**How do they work?** Their radicals are stable and stop the chain reaction of the peroxides. Their **oxygen** helps the complete burning: less CO, soot and unburnt hydrocarbons.

# 2.5 Octane and Cetane Rating

:::fig Reference fuels for the octane and the cetane number
type: draw
size: 460 98.6
pline 40.0 79.6 49.0 84.6 58.0 79.6 67.0 84.6 76.0 79.6 85.0 84.6 94.0 79.6 navy
text 66 63 "n-heptane: octane number 0" center size=6.8
pline 200.0 77.6 209.0 82.6 218.0 77.6 227.0 82.6 236.0 77.6 navy
line 209 82.6 209 92.6 navy
line 209 82.6 202 90.6 navy
line 227 82.6 227 92.6 navy
text 218 63 "isooctane: 100" center size=6.8
text 320 81 "branched chain: no knocking" left size=6.8
text 320 71 "good for petrol" left size=6.8
pline 40.0 29.6 49.0 34.6 58.0 29.6 67.0 34.6 76.0 29.6 85.0 34.6 94.0 29.6 103.0 34.6 112.0 29.6 121.0 34.6 130.0 29.6 139.0 34.6 148.0 29.6 157.0 34.6 166.0 29.6 175.0 34.6 navy
text 108 13 "n-cetane (hexadecane): cetane number 100" center size=6.8
pline 259.5 35.1 250.0 40.6 240.5 35.1 240.5 24.1 250.0 18.6 259.5 24.1 259.5 35.1 navy
line 257 34.4 250.6 38 navy
line 242.4 33.3 242.4 25.9 navy
line 250.6 21.2 257 24.8 navy
pline 278.5 35.1 269.0 40.6 259.5 35.1 259.5 24.1 269.0 18.6 278.5 24.1 278.5 35.1 navy
line 276 34.4 269.6 38 navy
line 261.4 33.3 261.4 25.9 navy
line 269 40.6 269 50.6 navy
text 276 49 "CH_{3}" left size=6.8
text 260 7 "α-methylnaphthalene: 0" center size=6.8
text 340 31 "straight chain: quick ignition" left size=6.8
text 340 21 "good for diesel" left size=6.8
:::

| | Octane number (petrol) | Cetane number (diesel) |
|---|---|---|
| **Meaning** | Resistance of petrol to **knocking** | Speed of **self-ignition** of diesel |
| **100** | **Isooctane** (2,2,4-trimethylpentane) | **n-Cetane** (hexadecane C_{16}H_{34}) |
| **0** | **n-Heptane** | **α-Methylnaphthalene** |
| **Definition** | % by volume of isooctane in a mixture with n-heptane that knocks like the fuel | % by volume of cetane in a mixture with α-methylnaphthalene with the same ignition delay |
| **Good structure** | Branched, aromatic | Straight chain |
| **Usual values** | 91, 95, 98 | 48 to 55 |
| **Improved by** | MTBE, ETBE, ethanol, isomerisation | Ethyl nitrate, amyl nitrate |

**Importance of the octane number:** a high number allows a **high compression ratio**: more power, less fuel, no damage. Fuel with a too small number knocks. **Importance of the cetane number:** a high number gives a **short ignition delay**: easy cold start, quiet engine, less smoke. With a low number much fuel collects in the cylinder and explodes at once (**diesel knock**).

A good petrol is a bad diesel, because the two structures are opposite.

# 2.6 Green Fuels and Power Alcohol

**Green fuels** are made from plants, waste or water with renewable energy: ethanol, biodiesel, biogas, green hydrogen. They set free little or no extra CO_{2}, because the plants took up this CO_{2} before.

**Power alcohol** is a mixture of **petrol with 5 to 25 % absolute (water-free) ethanol**. In India **E20** (20 % ethanol) is sold. Ethanol is made by fermentation of sugar (molasses, sugar cane, maize): C_{6}H_{12}O_{6} → 2C_{2}H_{5}OH + 2CO_{2}. Water is removed with molecular sieves. A little benzene or ether helps the mixing.

**Properties:**

- Octane number of ethanol about **109**: the mixture knocks less.
- Contains **35 % oxygen**: burns more completely, less CO and soot.
- Lower calorific value (30 MJ/kg, petrol 47 MJ/kg).
- High heat of evaporation: cools the mixture and gives a better filling.

| Applications and advantages | Limitations |
|---|---|
| Fuel for cars and racing cars | Lower calorific value: more litres per km |
| Higher compression ratio is possible | Takes up water: the mixture separates |
| Renewable, less import of crude oil | Attacks rubber, aluminium and zinc parts |
| Less CO, hydrocarbons and lead-free | Cold start is difficult |
| Income for farmers | Land and water are needed for the plants |

:::note Example 5 (air for burning ethanol)
How much air is needed to burn 1 kg of ethanol (M = 46; air has 23.2 % oxygen by mass)?
C_{2}H_{5}OH + 3O_{2} → 2CO_{2} + 3H_{2}O. Oxygen = 96/46 = 2.09 kg. Air = 2.09/0.232 = **9.0 kg**. (Petrol needs about 14.7 kg.)
:::

# 2.7 Biodiesel by Transesterification

**Biodiesel** is a mixture of **methyl esters of fatty acids**. It is made from vegetable oils (jatropha, pongamia, sunflower, soya), used cooking oil or animal fat. Oils cannot be used directly in engines, because they are too thick and leave carbon.

**Transesterification:** the oil (a **triglyceride**) reacts with **methanol**, with NaOH or KOH as catalyst:

:::fig Transesterification of an oil and separation
type: draw
size: 460 87.6
text 24 71 "CH_{2}" left bold size=7.2
text 47 71 "− O − CO − R" left size=7.2
line 30 67.6 30 58.6 navy
text 24 49 "CH" left bold size=7.2
text 47 49 "− O − CO − R" left size=7.2
line 30 45.6 30 36.6 navy
text 24 27 "CH_{2}" left bold size=7.2
text 47 27 "− O − CO − R" left size=7.2
text 62 7 "oil (triglyceride)" center size=6.8
text 118 49 "+ 3 CH_{3}OH" left size=7.4
text 142 7 "methanol" center size=6.8
arrow 186 51.6 236 51.6 red
text 211 58 "NaOH" center size=6.8
text 211 39 "60 to 65 °C" center size=6.6
text 246 49 "3 R − CO − OCH_{3}" left bold size=7.4
text 284 7 "biodiesel" center bold size=6.8
text 332 49 "+" center size=7.4
text 346 71 "CH_{2} − OH" left size=7.2
line 352 67.6 352 58.6 navy
text 346 49 "CH − OH" left size=7.2
line 352 45.6 352 36.6 navy
text 346 27 "CH_{2} − OH" left size=7.2
text 366 7 "glycerol" center size=6.8
pline 410.0 81.6 410.0 15.6 446.0 15.6 446.0 81.6 navy
poly 411 16.6 445 16.6 445 31.6 411 31.6 thin fill=cream
poly 411 31.6 445 31.6 445 69.6 411 69.6 thin fill=green
text 428 21 "glycerol" center size=5.8
text 428 48 "biodiesel" center size=5.8
:::

**Procedure:**

1. The oil is filtered, and water is removed. Oils with more than about 2 % free acid are first treated with methanol and H_{2}SO_{4}.
2. **NaOH (about 1 %)** is dissolved in methanol (6 mol of methanol for 1 mol of oil, a surplus).
3. Oil and solution are stirred at **60 to 65 °C** for about 1 hour.
4. The mixture is left to stand. **Glycerol** sinks to the bottom, biodiesel is on top.
5. The biodiesel is washed with warm water and dried. The surplus methanol is distilled off.

| Advantages | Applications and limits |
|---|---|
| Renewable, breaks down in nature, not toxic | Fuel for diesel engines: B5, B20, B100 |
| Cetane number 48 to 65 | Tractors, trains, ships, generators |
| High flash point (above 130 °C): safe | Solvent, lubricant additive |
| No sulphur, less CO and soot | Limit: thick in the cold, a little more NO_{x} |
| 11 % oxygen: complete burning; good lubrication | Limit: energy content 10 % lower, oxidises on storage |

:::note Example 6 (materials for one tonne of oil)
How much methanol is used up and how much biodiesel and glycerol are formed from 1000 kg of oil (M = 885.4)? Methanol 32.04, methyl ester 296.5, glycerol 92.09.
n = 1000/885.4 = 1.129 kmol. Methanol = 3 × 1.129 × 32.04 = **109 kg**. Biodiesel = 3 × 1.129 × 296.5 = **1005 kg**. Glycerol = 1.129 × 92.09 = **104 kg**.
:::

# 2.8 Green Hydrogen by Photocatalytic Water Splitting

:::fig Photocatalytic water splitting with TiO_{2}
type: draw
size: 460 110
poly 188 61.6 187.4 67.1 185.5 72.5 182.5 77.7 178.4 82.6 173.1 87.2 166.9 91.3 159.8 94.9 152 98 143.6 100.4 134.6 102.2 125.4 103.2 116 103.6 106.6 103.2 97.4 102.2 88.4 100.4 80 98 72.2 94.9 65.1 91.3 58.9 87.2 53.6 82.6 49.5 77.7 46.5 72.5 44.6 67.1 44 61.6 44.6 56.1 46.5 50.7 49.5 45.5 53.6 40.6 58.9 36 65.1 31.9 72.2 28.3 80 25.2 88.4 22.8 97.4 21 106.6 20 116 19.6 125.4 20 134.6 21 143.6 22.8 152 25.2 159.8 28.3 166.9 31.9 173.1 36 178.4 40.6 182.5 45.5 185.5 50.7 187.4 56.1 thin fill=cream
poly 74 79.6 158 79.6 158 85.6 74 85.6 thin fill=blue
poly 74 35.6 158 35.6 158 41.6 74 41.6 thin fill=pink
text 116 91 "conduction band" center size=6.4
text 116 26 "valence band" center size=6.4
arrow 110 41.6 110 78.6 red
text 116 58 "3.2 eV" left size=6.8
circle 110.0 82.6 3.0 thin fill=white
circle 110.0 38.6 3.0 thin fill=white
text 122 80 "e^{−}" center size=6.6
text 122 36 "h^{+}" center size=6.6
arrow 16 93.6 56 73.6 gold
text 22 98 "UV light" center size=6.8
circle 188.0 75.6 8.0 thin fill=grey
text 188 73 "Pt" center size=6.2
pline 197.0 81.6 212.0 93.6 navy
text 216 95 "4H^{+} + 4e^{−}: 2H_{2}" left bold size=7
pline 184.0 47.6 212.0 35.6 navy
text 216 29 "2H_{2}O + 4h^{+}: O_{2} + 4H^{+}" left bold size=7
text 116 7 "TiO_{2} particle in water" center bold size=7
poly 362 83.6 398 83.6 398 89.6 362 89.6 thin fill=blue
poly 362 23.6 398 23.6 398 29.6 362 29.6 thin fill=pink
line 406 77.6 446 77.6 dash
line 406 47.6 446 47.6 dash
text 426 81 "H^{+}/H_{2} 0 V" center size=6.4
text 426 38 "O_{2}/H_{2}O 1.23 V" center size=6.4
text 380 94 "CB" center size=6.4
text 380 13 "VB" center size=6.4
dim 380.0 29.6 380.0 83.6 ""
:::

**Green hydrogen** is hydrogen produced from water using **renewable energy**, without CO_{2} emission. In **photocatalytic water splitting** (first shown by Fujishima and Honda in 1972 with TiO_{2}), a semiconductor uses sunlight to split water directly:

1. **Light absorption:** TiO_{2} (band gap about **3.2 eV**) absorbs **ultraviolet light** (λ < about 387 nm), exciting electrons from the valence band to the conduction band and leaving holes: TiO_{2} + hν → e^{−} + h^{+}.
2. **Oxidation by holes** (at the TiO_{2} surface): **2H_{2}O + 4h^{+} → O_{2} + 4H^{+}**
3. **Reduction by electrons** (usually on a **Pt co-catalyst** deposited on TiO_{2}): **4H^{+} + 4e^{−} → 2H_{2}**
4. **Overall:** **2H_{2}O → 2H_{2} + O_{2}** (requires at least 1.23 eV per electron; the free-energy change is +237 kJ per mole of water).

TiO_{2} works because its **conduction band** is more negative than the H^{+}/H_{2} level and its **valence band** is more positive than the O_{2}/H_{2}O level, so its electrons can reduce H^{+} and its holes can oxidise water.

**Advantages:** uses only **sunlight and water**, producing a clean fuel whose combustion or fuel-cell use gives only water; **no CO_{2} emission**; TiO_{2} is **cheap, abundant, non-toxic and very stable** (does not corrode in water); simple process at room temperature; hydrogen can store solar energy for later use. **Challenges:** TiO_{2} absorbs only UV light (about 4-5% of sunlight), so efficiency is low; electron-hole **recombination** wastes energy. Research uses **doping** (N, C), dye or quantum-dot sensitisation and **co-catalysts** to extend absorption into visible light and separate charges.

:::note Example 7
Calculate the longest wavelength of light that can excite TiO_{2} (E_{g} = 3.2 eV) and the minimum photon energy for water splitting expressed as a wavelength.
λ_{max} = 1240/3.2 = **387.5 nm** (ultraviolet).  For 1.23 eV: λ = 1240/1.23 = **1008 nm**. TiO_{2} is limited by its large band gap, not by the thermodynamics of water splitting.
:::

# 2.9 Hydrogen Storage: Metal Hydrides and Ammonia

1 kg of hydrogen has as much energy as 3 kg of petrol, but as a gas it needs a volume of **12 m^{3}** at room pressure. So it must be stored in a small space.

| Method | Condition | Problem |
|---|---|---|
| **Compressed gas** | 350 to 700 bar | Strong tanks, energy for compression |
| **Liquid hydrogen** | −253 °C | One third of the energy is used for cooling, evaporation |
| **Metal hydride** | 1 to 30 bar, solid | Heavy |
| **Ammonia** | Liquid at −33 °C or about 10 bar | Must be split again |

:::fig Two ways of storing hydrogen
type: draw
size: 460 110.6
circle 40.0 29.6 6.6 thin fill=grey
circle 40.0 47.6 6.6 thin fill=grey
circle 40.0 65.6 6.6 thin fill=grey
circle 40.0 83.6 6.6 thin fill=grey
circle 60.0 29.6 6.6 thin fill=grey
circle 60.0 47.6 6.6 thin fill=grey
circle 60.0 65.6 6.6 thin fill=grey
circle 60.0 83.6 6.6 thin fill=grey
circle 80.0 29.6 6.6 thin fill=grey
circle 80.0 47.6 6.6 thin fill=grey
circle 80.0 65.6 6.6 thin fill=grey
circle 80.0 83.6 6.6 thin fill=grey
circle 100.0 29.6 6.6 thin fill=grey
circle 100.0 47.6 6.6 thin fill=grey
circle 100.0 65.6 6.6 thin fill=grey
circle 100.0 83.6 6.6 thin fill=grey
circle 120.0 29.6 6.6 thin fill=grey
circle 120.0 47.6 6.6 thin fill=grey
circle 120.0 65.6 6.6 thin fill=grey
circle 120.0 83.6 6.6 thin fill=grey
circle 140.0 29.6 6.6 thin fill=grey
circle 140.0 47.6 6.6 thin fill=grey
circle 140.0 65.6 6.6 thin fill=grey
circle 140.0 83.6 6.6 thin fill=grey
circle 50.0 38.6 2.8 thin fill=pink
circle 50.0 56.6 2.8 thin fill=pink
circle 50.0 74.6 2.8 thin fill=pink
circle 70.0 38.6 2.8 thin fill=pink
circle 70.0 56.6 2.8 thin fill=pink
circle 90.0 38.6 2.8 thin fill=pink
circle 90.0 74.6 2.8 thin fill=pink
circle 110.0 56.6 2.8 thin fill=pink
circle 110.0 74.6 2.8 thin fill=pink
circle 130.0 38.6 2.8 thin fill=pink
circle 130.0 56.6 2.8 thin fill=pink
circle 130.0 74.6 2.8 thin fill=pink
circle 60.0 101.6 3.0 thin fill=pink
circle 66.0 101.6 3.0 thin fill=pink
arrow 63 96.6 63 89.6 red
circle 100.0 101.6 3.0 thin fill=pink
circle 106.0 101.6 3.0 thin fill=pink
arrow 103 96.6 103 89.6 red
line 140 83.6 160 93.6 thin
dot 140.0 83.6
text 163 91 "metal atoms" left size=6.8
line 130 56.6 160 65.6 thin
dot 130.0 56.6
text 163 63 "H atoms in the gaps" left size=6.8
text 158 39 "cool: takes up H_{2}" left size=6.8
text 158 29 "heat: gives off H_{2}" left size=6.8
text 90 7 "metal hydride" center bold size=7
poly 252 71.6 340 71.6 340 99.6 252 99.6 thin fill=green
text 296 87 "green H_{2} + N_{2}" center bold size=6.8
text 296 77 "400 °C, 200 bar" center size=6.2
poly 360 71.6 448 71.6 448 99.6 360 99.6 thin fill=blue
text 404 87 "liquid NH_{3}" center bold size=6.8
text 404 77 "−33 °C: ship, tank" center size=6.2
poly 360 29.6 448 29.6 448 57.6 360 57.6 thin fill=cream
text 404 45 "splitting" center bold size=6.8
text 404 35 "Ni or Ru catalyst" center size=6.2
poly 252 29.6 340 29.6 340 57.6 252 57.6 thin fill=pink
text 296 45 "H_{2}" center bold size=6.8
text 296 35 "fuel cell" center size=6.2
arrow 341 85.6 358 85.6 red
arrow 404 70.6 404 58.6 red
arrow 359 43.6 342 43.6 red
text 350 7 "ammonia as a carrier" center bold size=7
:::

## 2.9.1 Metal hydrides

Many metals and alloys take up hydrogen like a sponge: **M + (x/2)H_{2} ⇌ MH_{x} + heat**. H_{2} splits on the surface, and the atoms move into the gaps of the metal lattice. When the hydride is **heated** or the pressure is lowered, hydrogen comes out again. Examples: **LaNi_{5}H_{6}, FeTiH_{2}, MgH_{2}**.

**Advantages:** very safe, low pressure, small volume (more hydrogen per litre than liquid hydrogen), very pure hydrogen, can be used many times. **Limitations:** heavy, expensive, heat must be removed and supplied, slow, MgH_{2} needs about 300 °C, spoiled by O_{2}, CO and water.

## 2.9.2 Ammonia as a chemical hydrogen carrier

NH_{3} contains **17.6 % hydrogen**. It is made from green hydrogen and nitrogen (N_{2} + 3H_{2} → 2NH_{3}), transported as a liquid and split at the place of use: **2NH_{3} → N_{2} + 3H_{2}** (Ni or Ru catalyst, 400 to 700 °C).

**Advantages:** high hydrogen content, easily made liquid, ships, pipelines and tanks already exist, no carbon, can also be burnt directly. **Limitations:** **toxic** and with a strong smell, energy is needed for making and splitting, small rests of NH_{3} harm fuel cells, attacks copper alloys, NO_{x} when burnt.

:::note Example 8 (mass of the store for 5 kg of hydrogen)
A car needs 5.0 kg of hydrogen. Find the mass of MgH_{2} (7.66 % H), LaNi_{5}H_{6} (1.38 % H) and NH_{3} (17.8 % H) needed.
MgH_{2}: 5.0/0.0766 = **65 kg**. LaNi_{5}H_{6}: 5.0/0.0138 = **362 kg**. NH_{3}: 5.0/0.178 = **28 kg**.
:::

# 2.10 Practice (with answers)

:::panel
1. Which calorific value is larger, GCV or NCV? (**GCV**)
2. How many grams of water are formed from 1 g of hydrogen? (**9 g**)
3. Which gas is filled into the bomb? (**oxygen at 25 to 30 bar**)
4. Write the formula for the GCV. (**GCV = (W + w)(t_{2} − t_{1})S/m**)
5. Which substances start the chain reaction in knocking? (**peroxides**)
6. Which hydrocarbons knock most? (**straight-chain alkanes**)
7. Why is tetraethyl lead no longer used? (**poisonous, and it spoils the catalytic converter**)
8. From which alcohol is ETBE made? (**ethanol**)
9. A petrol knocks like a mixture of 91 % isooctane and 9 % n-heptane. What is its octane number? (**91**)
10. Which compound has the cetane number 100? (**n-cetane (hexadecane)**)
11. What is power alcohol? (**petrol with 5 to 25 % water-free ethanol**)
12. What is the by-product of biodiesel? (**glycerol**)
13. Which catalyst is used in transesterification? (**NaOH or KOH**)
14. What is the band gap of TiO_{2}? (**3.2 eV**)
:::

# 2.11 Quick Revision

:::panel
**Calorific value:** heat per kg. GCV: steam condensed; NCV = GCV − 0.09 × %H × 2454 kJ/kg.
**Bomb calorimeter:** fuel burns in O_{2} (25 to 30 bar); GCV = (W + w)ΔtS/m; S = 4.187 kJ/kg °C.
**Knocking:** end gas explodes before the flame arrives; peroxides → chain reaction; η = 1 − 1/CR^{0.4}.
**MTBE** = isobutene + methanol, **ETBE** = isobutene + ethanol; octane number about 117; oxygen → clean burning.
**Octane:** isooctane 100, n-heptane 0 (petrol). **Cetane:** hexadecane 100, α-methylnaphthalene 0 (diesel).
**Power alcohol:** petrol + ethanol (E20); octane number 109, 35 % O, lower CV, takes up water.
**Biodiesel:** oil + 3CH_{3}OH → 3RCOOCH_{3} + glycerol (NaOH, 60 to 65 °C); renewable, sulphur-free.
**Green H_{2}:** TiO_{2} + UV light: holes 2H_{2}O + 4h^{+} → O_{2} + 4H^{+}; electrons 4H^{+} + 4e^{−} → 2H_{2}.
**H_{2} storage:** M + (x/2)H_{2} ⇌ MH_{x} + heat (safe, heavy); 2NH_{3} → N_{2} + 3H_{2} (17.6 % H, toxic).
:::

# 2.12 Important Exam Questions

:::panel
1. Define calorific value, GCV and NCV. Give the relation between them.
2. Explain the determination of the calorific value of a fuel with a bomb calorimeter. Solve numericals on GCV and NCV.
3. What is knocking? Explain its mechanism in IC engines and its effects.
4. What are anti-knocking agents? Explain MTBE and ETBE.
5. Explain octane number and cetane number and their importance.
6. What is power alcohol? Give its properties, applications and limitations.
7. Explain the synthesis of biodiesel by transesterification. Give its advantages and applications.
8. Explain the production of green hydrogen by photocatalytic water splitting and its advantages.
9. Explain hydrogen storage. Give the advantages and limitations of metal hydrides and ammonia as hydrogen carriers.
:::
