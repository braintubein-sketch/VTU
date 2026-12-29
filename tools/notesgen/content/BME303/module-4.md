---
code: BME303
subject: Material Science and Engineering
scheme: VTU 2022 Scheme
module: 4
title: Surface Coating and Powder Metallurgy
syllabus: electroplating, chemical and physical vapour deposition, high velocity oxy-fuel coating, production and characterization of metal powders, particle packing, lubricants and binders, compaction, sintering, applications
---

# 4.1 Surface Coating and Its Advantages

**Surface coating** puts a thin layer of another material on a part. The core gives the strength, and the layer gives the surface properties.

**Why parts are coated:** to stop corrosion, to resist wear and heat, to reduce friction, to give a good appearance, and to build up worn parts.

**Advantages:**

- An expensive material is used only where it is needed, on the surface.
- A cheap, strong steel can be used for the core.
- The life of tools and machine parts becomes much longer.
- Worn parts can be repaired instead of replaced.
- Special electrical or optical properties can be given to the surface.

**Disadvantages:**

- An extra process adds cost and time.
- The coating may crack or peel off if the surface is not clean or the expansion is different.
- The size of the part changes by the thickness of the layer.
- Some processes use poisonous chemicals or need expensive vacuum equipment.
- It is difficult to coat deep holes and hidden surfaces with some processes.

**Preparation of the surface** decides how well the coating holds: removing oil (degreasing), removing rust (acid pickling), and roughening by blasting with grit.

# 4.2 Electroplating

**Electroplating** covers a conducting part with a thin layer of metal by passing a direct current through a solution of a salt of this metal.

:::fig Electroplating with nickel
type: draw
size: 460 156
poly 130.0 28.0 310.0 28.0 310.0 102.0 130.0 102.0 thin fill=white
poly 131.0 29.0 309.0 29.0 309.0 84.0 131.0 84.0 thin fill=blue
poly 164.0 40.0 176.0 40.0 176.0 118.0 164.0 118.0 thin fill=pink
poly 264.0 40.0 276.0 40.0 276.0 118.0 264.0 118.0 thin fill=grey
poly 261.0 40.0 264.0 40.0 264.0 84.0 261.0 84.0 thin fill=cream
pline 170.0 118.0 170.0 136.0 210.0 136.0 navy
pline 230.0 136.0 270.0 136.0 270.0 118.0 navy
poly 210.0 128.0 230.0 128.0 230.0 144.0 210.0 144.0 thin fill=white
text 214.0 130.4 "+" center bold size=9
text 226.0 130.4 "−" center bold size=9
text 220.0 146.4 "d.c. supply" center size=7
arrow 186.0 60.0 212.0 60.0 red
arrow 222.0 60.0 254.0 60.0 red
text 218.0 63.4 "Ni^{2+}" center bold size=7
text 160.0 103.4 "anode (nickel)" right size=7
text 280.0 103.4 "cathode (part)" left size=7
line 262.0 52.0 320.0 44.0 thin
dot 262.0 52.0
text 323.0 41.4 "nickel coating" left size=6.8
text 218.0 33.4 "nickel salt solution" center size=7
:::

**Process:**

1. Clean the part and hang it as the **cathode** (negative) in the bath.
2. The coating metal is the **anode** (positive).
3. The bath (electrolyte) contains a salt of the metal, such as nickel sulphate.
4. When the current flows, metal dissolves at the anode: Ni → Ni^{2+} + 2e^{−}.
5. At the cathode the ions take up electrons and form the layer: Ni^{2+} + 2e^{−} → Ni.

**Faraday's law gives the mass of the coating: m = I t M/(n F)**, with I the current, t the time, M the atomic weight, n the valency and F = 96 500 C/mol.

:::note Example 1 (mass and thickness of nickel)
A current of 5 A flows for 1 hour. The part has a surface of 200 cm^{2}. Find the mass and the thickness of the nickel (M = 58.7 g/mol, n = 2, density 8.9 g/cm^{3}).
m = 5 × 3600 × 58.7/(2 × 96 500) = **5.47 g**.
Thickness = 5.47/(8.9 × 200) = 0.00307 cm = **31 µm**.
:::

| Metal | Purpose |
|---|---|
| Nickel, chromium | Bright, hard, resistant to wear and corrosion |
| Zinc, cadmium | Protection of steel against rust |
| Copper | Under-layer, electrical conductivity |
| Gold, silver | Contacts, jewellery |

**Advantages:** low temperature (below 100 °C), low cost, good control of the thickness, bright finish.

**Limits:** the part must conduct, the layer is thicker at the edges than in corners, hydrogen can make strong steels brittle, and the used baths must be cleaned before disposal.

# 4.3 Chemical Vapour Deposition

In **chemical vapour deposition (CVD)** gases react or break up on the hot surface of the part, and a solid layer is left on it.

:::fig Chemical vapour deposition
type: draw
size: 460 122
poly 94.0 34.0 334.0 34.0 334.0 96.0 94.0 96.0 thin fill=white
poly 154.0 48.0 274.0 48.0 274.0 54.0 154.0 54.0 thin fill=grey
poly 154.0 54.0 274.0 54.0 274.0 58.0 154.0 58.0 thin fill=pink
circle 164.0 101.0 3.4 thin fill=cream
circle 164.0 29.0 3.4 thin fill=cream
circle 182.0 101.0 3.4 thin fill=cream
circle 182.0 29.0 3.4 thin fill=cream
circle 200.0 101.0 3.4 thin fill=cream
circle 200.0 29.0 3.4 thin fill=cream
circle 218.0 101.0 3.4 thin fill=cream
circle 218.0 29.0 3.4 thin fill=cream
circle 236.0 101.0 3.4 thin fill=cream
circle 236.0 29.0 3.4 thin fill=cream
circle 254.0 101.0 3.4 thin fill=cream
circle 254.0 29.0 3.4 thin fill=cream
circle 272.0 101.0 3.4 thin fill=cream
circle 272.0 29.0 3.4 thin fill=cream
arrow 54.0 80.0 110.0 80.0 red
arrow 316.0 80.0 370.0 80.0 red
text 52.0 83.4 "reactive gases" left size=7
text 338.0 83.4 "waste gases" left size=7
arrow 170.0 80.0 174.0 61.0 blue
arrow 198.0 80.0 202.0 61.0 blue
arrow 226.0 80.0 230.0 61.0 blue
arrow 254.0 80.0 258.0 61.0 blue
line 264.0 56.0 348.0 52.0 thin
dot 264.0 56.0
text 351.0 49.4 "solid coating" left size=6.8
text 214.0 36.4 "heated part" center size=7
line 272.0 101.0 300.0 118.0 thin
dot 272.0 101.0
text 303.0 115.4 "heating coil" left size=6.8
:::

**Steps:**

1. The part is heated in a closed chamber to **800 to 1100 °C**.
2. Reactive gases, carried by hydrogen or argon, flow over it.
3. The gas molecules stick to the hot surface and react.
4. A solid coating grows atom by atom, and the waste gases are pumped out.

**Example (titanium nitride on cutting tools):** 2TiCl_{4} + N_{2} + 4H_{2} → 2TiN + 8HCl

**Other examples:** TiC, Al_{2}O_{3}, diamond films, silicon layers for electronic chips (SiH_{4} → Si + 2H_{2}).

**Types:** thermal CVD, low pressure CVD, and plasma CVD, in which a plasma supplies the energy so that 300 to 500 °C is enough.

**Advantages:** the gas reaches all sides, so holes and complex shapes are coated evenly. The layer is dense, pure and holds very well.

**Limits:** the high temperature can soften or distort steel. The gases are poisonous and corrosive, and the waste gases need treatment.

# 4.4 Physical Vapour Deposition

In **physical vapour deposition (PVD)** a solid material is changed into vapour by a physical method in vacuum. The vapour travels to the part and condenses on it as a thin film of 1 to 10 µm. No chemical reaction is needed.

:::fig Physical vapour deposition
type: draw
size: 460 142
poly 36.0 34.0 166.0 34.0 166.0 130.0 36.0 130.0 thin fill=white
poly 66.0 112.0 136.0 112.0 136.0 118.0 66.0 118.0 thin fill=grey
poly 66.0 109.0 136.0 109.0 136.0 112.0 66.0 112.0 thin fill=pink
poly 82.0 56.0 120.0 56.0 114.0 42.0 88.0 42.0 thin fill=cream
arrow 89.0 60.0 77.0 104.0 red
arrow 95.0 60.0 89.0 104.0 red
arrow 101.0 60.0 101.0 104.0 red
arrow 107.0 60.0 113.0 104.0 red
arrow 113.0 60.0 125.0 104.0 red
line 128.0 115.0 176.0 122.0 thin
dot 128.0 115.0
text 179.0 119.4 "part" left size=6.8
line 116.0 48.0 176.0 56.0 thin
dot 116.0 48.0
text 179.0 53.4 "melted metal" left size=6.8
text 172.0 87.4 "vacuum" left size=7
text 101.0 17.4 "evaporation" center bold size=7
poly 262.0 34.0 392.0 34.0 392.0 130.0 262.0 130.0 thin fill=white
poly 286.0 116.0 368.0 116.0 368.0 124.0 286.0 124.0 thin fill=cream
poly 286.0 42.0 368.0 42.0 368.0 48.0 286.0 48.0 thin fill=grey
poly 286.0 48.0 368.0 48.0 368.0 51.0 286.0 51.0 thin fill=pink
circle 300.0 90.0 5.4 thin fill=blue
text 300.0 85.2 "+" center bold size=7
arrow 300.0 97.0 300.0 114.0 blue
arrow 313.0 114.0 315.0 54.0 red
circle 326.0 90.0 5.4 thin fill=blue
text 326.0 85.2 "+" center bold size=7
arrow 326.0 97.0 326.0 114.0 blue
arrow 335.0 114.0 335.0 54.0 red
circle 352.0 90.0 5.4 thin fill=blue
text 352.0 85.2 "+" center bold size=7
arrow 352.0 97.0 352.0 114.0 blue
arrow 357.0 114.0 355.0 54.0 red
line 362.0 120.0 400.0 126.0 thin
dot 362.0 120.0
text 403.0 123.4 "target (metal)" left size=6.8
line 362.0 45.0 400.0 42.0 thin
dot 362.0 45.0
text 403.0 39.4 "part" left size=6.8
text 397.0 83.4 "argon ions" left size=7
text 327.0 17.4 "sputtering" center bold size=7
:::

**1. Evaporation:** the coating metal is heated in vacuum by a resistance coil or an electron beam until it evaporates. The atoms move in straight lines to the part.

**2. Sputtering:** argon gas is changed into ions by a high voltage. The ions hit the **target** made of the coating material and knock out atoms, which settle on the part. High melting metals and alloys can be coated.

**3. Ion plating:** like evaporation, but the part has a negative voltage. Ions of the vapour hit it with high speed, so the coating holds much better. If nitrogen is added, TiN forms.

**Uses:** TiN and TiAlN on drills and milling cutters, aluminium films on reflectors and packing foils, decorative gold-coloured layers, coatings on lenses.

| Point | PVD | CVD |
|---|---|---|
| Source of the layer | Solid turned into vapour | Reacting gases |
| Temperature of the part | 200 to 500 °C | 800 to 1100 °C |
| Pressure | High vacuum | Low to normal pressure |
| Coverage | Line of sight, part must be turned | All sides evenly |
| Thickness | 1 to 5 µm | 5 to 20 µm |
| Environment | Clean | Poisonous gases |
| Steel tools | Stay hard | May soften |

# 4.5 High Velocity Oxy-Fuel Coating

**High velocity oxy-fuel (HVOF)** coating is a thermal spraying process. A very fast hot gas jet throws powder particles on the part. They flatten on impact and build a dense layer.

:::fig High velocity oxy-fuel (HVOF) spraying
type: draw
size: 460 118
poly 56.0 40.0 126.0 40.0 142.0 53.0 224.0 53.0 224.0 71.0 142.0 71.0 126.0 84.0 56.0 84.0 thin fill=grey
poly 70.0 49.0 122.0 49.0 136.0 57.0 224.0 57.0 224.0 67.0 136.0 67.0 122.0 75.0 70.0 75.0 thin fill=pink
arrow 24.0 69.0 68.0 69.0 red
arrow 24.0 55.0 68.0 55.0 blue
text 22.0 71.4 "fuel gas" left size=7
text 22.0 41.4 "oxygen" left size=7
arrow 156.0 98.0 156.0 68.0 navy
text 156.0 100.4 "powder" center size=7
poly 224.0 67.0 346.0 75.0 346.0 49.0 224.0 57.0 thin fill=cream
dot 254.7 62.4
dot 269.4 63.2
dot 298.1 55.6
dot 229.5 64.1
dot 257.0 59.4
dot 339.5 61.4
dot 321.7 61.6
dot 299.6 56.8
dot 299.1 67.5
dot 286.6 65.2
dot 303.2 55.3
dot 312.9 63.5
dot 261.7 57.2
dot 324.9 61.5
dot 308.5 68.1
dot 308.0 68.7
poly 350.0 26.0 364.0 26.0 364.0 98.0 350.0 98.0 thin fill=grey
poly 346.0 34.0 350.0 34.0 350.0 90.0 346.0 90.0 thin fill=pink
text 286.0 81.4 "hot fast jet" center size=7
text 368.0 79.4 "part" left size=7
text 340.0 29.4 "coating" right size=7
text 96.0 27.4 "combustion" center size=7
text 184.0 39.4 "nozzle" center size=7
:::

**Process:**

1. Fuel (hydrogen, propane or kerosene) and oxygen burn in a chamber at high pressure.
2. The gas at 2500 to 3000 °C flows through a nozzle and reaches a speed above that of sound (up to 2000 m/s).
3. The powder is fed into the jet, becomes soft and reaches 500 to 1000 m/s.
4. The particles hit the grit-blasted surface, flatten and lock into it.
5. Many passes build a layer of 0.1 to 0.5 mm or more.

**Materials:** tungsten carbide with cobalt (WC-Co), chromium carbide with nickel-chromium, stainless steel, nickel alloys.

**Advantages:** very dense layer (porosity below 1 %), strong bond (above 70 MPa), high hardness, little change of the powder, because it stays in the flame only for a short time. The part stays below 150 °C.

**Limits:** loud noise, high cost of powder and gas, only surfaces that the jet can reach, thin parts can be damaged.

**Uses:** landing gear of aircraft (in place of hard chromium), pump shafts, turbine blades, rolls of paper mills, valve gates.

# 4.6 Production of Metal Powders

**Powder metallurgy (PM)** makes parts from metal powder. The powder is mixed, pressed to shape in a die and heated below its melting point (**sintered**) so that the particles join.

:::fig Steps of powder metallurgy
type: draw
size: 460 66
poly 12.0 32.0 88.0 32.0 88.0 58.0 12.0 58.0 thin fill=blue
text 50.0 39.9 "metal powder" center bold size=7.4
poly 102.0 32.0 178.0 32.0 178.0 58.0 102.0 58.0 thin fill=cream
text 140.0 39.9 "mixing" center bold size=7.4
poly 192.0 32.0 268.0 32.0 268.0 58.0 192.0 58.0 thin fill=pink
text 230.0 39.9 "compaction" center bold size=7.4
poly 282.0 32.0 358.0 32.0 358.0 58.0 282.0 58.0 thin fill=green
text 320.0 39.9 "sintering" center bold size=7.4
poly 372.0 32.0 448.0 32.0 448.0 58.0 372.0 58.0 thin fill=lav
text 410.0 39.9 "finishing" center bold size=7.4
arrow 89.0 45.0 101.0 45.0 red
arrow 179.0 45.0 191.0 45.0 red
arrow 269.0 45.0 281.0 45.0 red
arrow 359.0 45.0 371.0 45.0 red
text 140.0 17.4 "+ lubricant, binder" center size=6.6
text 230.0 17.4 "150 to 800 MPa" center size=6.6
text 320.0 17.4 "0.7 to 0.9 T_{m}" center size=6.6
text 410.0 17.4 "sizing, oil filling" center size=6.6
text 50.0 17.4 "milling, reduction" center size=6.6
:::

The size, shape and purity of the powder depend on how it is made. The methods are **mechanical** (chopping, abrasion, machining, milling) and **chemical**.

## 4.6.1 Chopping or cutting

Metal wire is cut into short pieces, which are then rounded by tumbling. The size is that of the wire (above about 100 µm). Used for steel, aluminium and zinc shot. The method is simple, but slow and costly for fine powder.

## 4.6.2 Abrasion methods

Metal is rubbed off by an abrasive or by rubbing two metal surfaces. The powder is fine, but it has irregular shape and contains particles of the abrasive. It is used only in small quantities.

## 4.6.3 Machining methods

Chips and filings are cut from a block on a lathe or milling machine and then broken further in a mill. The particles are coarse and irregular. It is used for reactive metals such as magnesium, and for beryllium. Scrap chips can also be used, but they carry oil and oxide.

## 4.6.4 Ball milling
:::fig Ball milling and what happens to the particles
type: draw
size: 460 134
circle 104.0 72.0 44.0 thin fill=grey
circle 104.0 72.0 39.0 thin fill=white
circle 80.0 52.0 5.4 thin fill=blue
circle 94.0 44.0 5.4 thin fill=blue
circle 108.0 43.0 5.4 thin fill=blue
circle 122.0 48.0 5.4 thin fill=blue
circle 132.0 58.0 5.4 thin fill=blue
circle 88.0 60.0 5.4 thin fill=blue
circle 102.0 55.0 5.4 thin fill=blue
circle 116.0 58.0 5.4 thin fill=blue
circle 128.0 70.0 5.4 thin fill=blue
circle 137.0 74.0 5.4 thin fill=blue
circle 135.0 86.0 5.4 thin fill=blue
circle 118.0 98.0 5.4 thin fill=blue
circle 98.0 88.0 5.4 thin fill=blue
arrow 96.0 82.0 91.0 68.0 red
dot 109.1 55.4
dot 117.8 59.0
dot 115.0 58.6
dot 79.5 50.4
dot 125.2 53.7
dot 123.0 44.0
dot 101.5 46.4
dot 105.2 52.3
dot 78.7 45.9
dot 92.0 58.5
dot 116.3 44.9
dot 117.9 44.5
dot 108.9 44.3
dot 78.1 57.7
dot 88.5 45.9
dot 127.1 57.7
dot 92.5 59.3
dot 105.0 54.2
dot 88.2 58.9
dot 112.5 59.4
pline 149.0 46.0 151.5 50.8 153.5 55.9 154.9 61.2 155.7 66.6 156.0 72.0 155.7 77.4 154.9 82.8 153.5 88.1 151.5 93.2 149.0 98.0 red
arrow 151.5 93.2 146.1 102.6 red
line 137.0 74.0 176.0 48.0 thin
dot 137.0 74.0
text 179.0 45.4 "steel balls" left size=6.8
text 54.0 103.4 "drum" right size=7
text 58.0 35.4 "powder" right size=7
line 60.0 41.0 82.0 48.0 thin
circle 276.0 90.0 12.0 thin fill=blue
circle 276.0 54.0 12.0 thin fill=blue
poly 260.0 75.0 292.0 75.0 292.0 69.0 260.0 69.0 thin fill=pink
text 276.0 23.4 "flattening" center bold size=6.8
circle 332.0 90.0 12.0 thin fill=blue
circle 332.0 52.0 12.0 thin fill=blue
poly 318.0 72.0 346.0 72.0 346.0 77.0 318.0 77.0 thin fill=pink
poly 318.0 67.0 346.0 67.0 346.0 72.0 318.0 72.0 thin fill=cream
text 332.0 23.4 "cold welding" center bold size=6.8
poly 370.0 66.0 379.0 68.0 375.0 76.0 thin fill=pink
poly 386.0 78.0 395.0 80.0 391.0 88.0 thin fill=pink
poly 394.0 60.0 403.0 62.0 399.0 70.0 thin fill=pink
poly 376.0 50.0 385.0 52.0 381.0 60.0 thin fill=pink
poly 392.0 92.0 401.0 94.0 397.0 102.0 thin fill=pink
text 388.0 23.4 "fracture" center bold size=6.8
:::

A drum partly filled with hard steel or carbide balls and the metal turns slowly. The balls are lifted and fall on the powder.

- **Brittle materials** (carbides, oxides, hydrides, ferro-alloys) break into fine powder.
- **Ductile metals** first become flat flakes, then weld together, become hard and finally break.
- The best speed is 70 to 80 % of the **critical speed**, at which the balls stick to the drum wall: **n_{c} = 42.3/√(D − d)** rev/min, with D the drum diameter and d the ball diameter in metres.
- A liquid (alcohol) or a protective gas stops oxidation and sticking.
- **High energy mills** (planetary mill, attritor) make alloys from mixed powders: **mechanical alloying**.

:::note Example 2 (speed of a ball mill)
A drum has 1.0 m diameter and the balls 50 mm. Find the critical speed and the best working speed.
n_{c} = 42.3/√(1.0 − 0.05) = 42.3/0.975 = 43.4 rev/min. Working speed at 75 % = **33 rev/min**.
:::

## 4.6.5 Chemical reduction

The oxide of the metal is reduced by a gas or by carbon below the melting point.

- Iron: Fe_{2}O_{3} + 3H_{2} → 2Fe + 3H_{2}O, or with carbon monoxide: Fe_{2}O_{3} + 3CO → 2Fe + 3CO_{2}
- Tungsten: WO_{3} + 3H_{2} → W + 3H_{2}O at about 850 °C
- Copper: CuO + H_{2} → Cu + H_{2}O

The oxide loses its oxygen, so the particles are **spongy and porous**. They press well and give strong green compacts. The method is cheap and used in large quantities for iron, tungsten, molybdenum and copper.

**Other methods:** atomization (a jet of water or gas breaks a stream of liquid metal, the most used method today), electrolysis (very pure copper and iron) and the carbonyl process (round, very pure nickel and iron).

# 4.7 Characterization of Powders

The behaviour of a powder in the die and in the furnace depends on its **size, shape and size distribution**.

## 4.7.1 Particle size and size distribution

| Method | Range | Principle |
|---|---|---|
| **Sieve analysis** | Above 40 µm | Powder is shaken through a set of sieves with smaller and smaller openings |
| **Microscope** | 0.01 to 100 µm | Particles are measured on a picture |
| **Sedimentation** | 1 to 100 µm | Large particles sink faster in a liquid (Stokes' law) |
| **Laser diffraction** | 0.1 to 1000 µm | Small particles scatter light at larger angles |

The **mesh number** of a sieve is the number of openings per inch: 200 mesh has openings of 74 µm. "−100 + 200 mesh" means that the powder passes 100 mesh and stays on 200 mesh.

The result is drawn as a distribution curve. The **median size D_{50}** is the size with half of the powder (by weight) below it.

:::note Example 3 (sieve analysis)
100 g of iron powder leaves on the sieves: 150 µm 5 g, 106 µm 20 g, 75 µm 35 g, 45 µm 30 g, pan 10 g. How much is finer than 75 µm, and where is D_{50}?
Finer than 75 µm: 30 + 10 = **40 %**. Finer than 106 µm: 75 %.
D_{50} = 75 + (50 − 40)/(75 − 40) × (106 − 75) = 75 + 8.9 = **84 µm**.
:::

## 4.7.2 Particle shape

| Shape | Method of production | Effect |
|---|---|---|
| Spherical | Gas atomization, carbonyl | Flows well, packs well, low green strength |
| Irregular | Water atomization, reduction | Good green strength, poor flow |
| Flaky | Ball milling of ductile metals | Poor flow and packing |
| Dendritic | Electrolysis | High green strength, low apparent density |

**Aspect ratio** = longest dimension/shortest dimension. It is 1 for a sphere.

## 4.7.3 Other properties

- **Apparent density:** mass per volume of loosely filled powder. **Tap density:** the same after tapping.
- **Flow rate:** time for 50 g of powder to flow through a standard funnel (Hall flowmeter).
- **Specific surface:** surface per gram. For balls it is **6/(ρd)**: fine powders have a large surface and sinter faster.
- **Compressibility and green strength**, and the chemical purity.

# 4.8 Particle Packing, Lubricants and Binders

**Particle packing** is the part of the volume filled by the particles. A high packing means less shrinkage in sintering and a stronger part.

:::fig Packing of powder particles
type: draw
size: 460 118
poly 50.0 32.0 134.0 32.0 134.0 104.0 50.0 104.0 thin fill=white
circle 58.6 40.6 8.0 thin fill=blue
circle 75.3 40.6 8.0 thin fill=blue
circle 92.0 40.6 8.0 thin fill=blue
circle 108.7 40.6 8.0 thin fill=blue
circle 125.4 40.6 8.0 thin fill=blue
circle 58.6 57.3 8.0 thin fill=blue
circle 75.3 57.3 8.0 thin fill=blue
circle 92.0 57.3 8.0 thin fill=blue
circle 108.7 57.3 8.0 thin fill=blue
circle 125.4 57.3 8.0 thin fill=blue
circle 58.6 74.0 8.0 thin fill=blue
circle 75.3 74.0 8.0 thin fill=blue
circle 92.0 74.0 8.0 thin fill=blue
circle 108.7 74.0 8.0 thin fill=blue
circle 125.4 74.0 8.0 thin fill=blue
circle 58.6 90.7 8.0 thin fill=blue
circle 75.3 90.7 8.0 thin fill=blue
circle 92.0 90.7 8.0 thin fill=blue
circle 108.7 90.7 8.0 thin fill=blue
circle 125.4 90.7 8.0 thin fill=blue
text 92.0 15.4 "loose, one size" center bold size=7
poly 190.0 32.0 274.0 32.0 274.0 104.0 190.0 104.0 thin fill=white
circle 198.6 40.6 8.0 thin fill=blue
circle 215.3 40.6 8.0 thin fill=blue
circle 232.0 40.6 8.0 thin fill=blue
circle 248.7 40.6 8.0 thin fill=blue
circle 265.4 40.6 8.0 thin fill=blue
circle 198.6 57.3 8.0 thin fill=blue
circle 215.3 57.3 8.0 thin fill=blue
circle 232.0 57.3 8.0 thin fill=blue
circle 248.7 57.3 8.0 thin fill=blue
circle 265.4 57.3 8.0 thin fill=blue
circle 198.6 74.0 8.0 thin fill=blue
circle 215.3 74.0 8.0 thin fill=blue
circle 232.0 74.0 8.0 thin fill=blue
circle 248.7 74.0 8.0 thin fill=blue
circle 265.4 74.0 8.0 thin fill=blue
circle 198.6 90.7 8.0 thin fill=blue
circle 215.3 90.7 8.0 thin fill=blue
circle 232.0 90.7 8.0 thin fill=blue
circle 248.7 90.7 8.0 thin fill=blue
circle 265.4 90.7 8.0 thin fill=blue
circle 207.0 49.0 3.2 thin fill=pink
circle 207.0 65.7 3.2 thin fill=pink
circle 207.0 82.4 3.2 thin fill=pink
circle 223.7 49.0 3.2 thin fill=pink
circle 223.7 65.7 3.2 thin fill=pink
circle 223.7 82.4 3.2 thin fill=pink
circle 240.4 49.0 3.2 thin fill=pink
circle 240.4 65.7 3.2 thin fill=pink
circle 240.4 82.4 3.2 thin fill=pink
circle 257.1 49.0 3.2 thin fill=pink
circle 257.1 65.7 3.2 thin fill=pink
circle 257.1 82.4 3.2 thin fill=pink
text 232.0 15.4 "two sizes" center bold size=7
poly 330.0 32.0 414.0 32.0 414.0 104.0 330.0 104.0 thin fill=white
poly 330.6 32.6 346.0 32.6 346.0 46.6 330.6 46.6 thin fill=blue
poly 347.2 32.6 362.6 32.6 362.6 46.6 347.2 46.6 thin fill=blue
poly 363.8 32.6 379.2 32.6 379.2 46.6 363.8 46.6 thin fill=blue
poly 380.4 32.6 395.8 32.6 395.8 46.6 380.4 46.6 thin fill=blue
poly 397.0 32.6 412.4 32.6 412.4 46.6 397.0 46.6 thin fill=blue
poly 330.6 47.6 346.0 47.6 346.0 61.6 330.6 61.6 thin fill=blue
poly 347.2 47.6 362.6 47.6 362.6 61.6 347.2 61.6 thin fill=blue
poly 363.8 47.6 379.2 47.6 379.2 61.6 363.8 61.6 thin fill=blue
poly 380.4 47.6 395.8 47.6 395.8 61.6 380.4 61.6 thin fill=blue
poly 397.0 47.6 412.4 47.6 412.4 61.6 397.0 61.6 thin fill=blue
poly 330.6 62.6 346.0 62.6 346.0 76.6 330.6 76.6 thin fill=blue
poly 347.2 62.6 362.6 62.6 362.6 76.6 347.2 76.6 thin fill=blue
poly 363.8 62.6 379.2 62.6 379.2 76.6 363.8 76.6 thin fill=blue
poly 380.4 62.6 395.8 62.6 395.8 76.6 380.4 76.6 thin fill=blue
poly 397.0 62.6 412.4 62.6 412.4 76.6 397.0 76.6 thin fill=blue
poly 330.6 77.6 346.0 77.6 346.0 91.6 330.6 91.6 thin fill=blue
poly 347.2 77.6 362.6 77.6 362.6 91.6 347.2 91.6 thin fill=blue
poly 363.8 77.6 379.2 77.6 379.2 91.6 363.8 91.6 thin fill=blue
poly 380.4 77.6 395.8 77.6 395.8 91.6 380.4 91.6 thin fill=blue
poly 397.0 77.6 412.4 77.6 412.4 91.6 397.0 91.6 thin fill=blue
arrow 372.0 124.0 372.0 98.0 red
text 372.0 15.4 "pressed" center bold size=7
:::

**Ways to improve (modify) the packing:**

- **Mix two or more sizes.** Small particles fill the gaps between the large ones. Equal balls fill about 60 to 64 %. A mixture of about 73 % large and 27 % small balls (7 times smaller) fills up to about 85 %.
- **Use round particles with a smooth surface.** Irregular particles hold each other and leave gaps.
- **Vibrate or tap** the die during filling.
- **Coat the particles** with a lubricant, so that they slide.
- **Join fine particles into granules**, because very fine powder sticks together and does not flow.

## 4.8.1 Lubricants

**Lubricants** reduce the friction between the particles and the die wall. Examples: zinc stearate, stearic acid, wax, 0.5 to 1.5 % by weight.

- The pressure spreads more evenly, so the density is more uniform.
- The compact is pushed out easily, and the die lasts longer.
- Too much lubricant lowers the green density and strength.

## 4.8.2 Binders

**Binders** hold the particles together until sintering. Examples: polyvinyl alcohol, wax, polyethylene. They are needed for hard powders (carbides, ceramics), which do not deform, and for metal injection moulding (up to 40 % by volume).

Both are **burnt out at 400 to 600 °C** before the high temperature stage of sintering. If they are heated too fast, the gas makes blisters and cracks.

# 4.9 Powder Compaction and Process Variables

**Compaction** presses the loose powder in a die into a shape that can be handled. The pressed part is the **green compact**.

:::fig Compaction of the powder in a die
type: draw
size: 460 146
poly 20.0 40.0 42.0 40.0 42.0 96.0 20.0 96.0 thin fill=grey
poly 70.0 40.0 92.0 40.0 92.0 96.0 70.0 96.0 thin fill=grey
poly 43.0 54.0 69.0 54.0 69.0 96.0 43.0 96.0 thin fill=cream
poly 43.0 34.0 69.0 34.0 69.0 53.0 43.0 53.0 thin fill=blue
poly 43.0 112.0 69.0 112.0 69.0 132.0 43.0 132.0 thin fill=blue
text 56.0 3.4 "1 fill" center bold size=7
poly 148.0 40.0 170.0 40.0 170.0 96.0 148.0 96.0 thin fill=grey
poly 198.0 40.0 220.0 40.0 220.0 96.0 198.0 96.0 thin fill=grey
poly 171.0 58.0 197.0 58.0 197.0 78.0 171.0 78.0 thin fill=pink
poly 171.0 34.0 197.0 34.0 197.0 57.0 171.0 57.0 thin fill=blue
poly 171.0 79.0 197.0 79.0 197.0 116.0 171.0 116.0 thin fill=blue
arrow 184.0 136.0 184.0 119.0 red
arrow 184.0 18.0 184.0 32.0 red
text 184.0 3.4 "2 press" center bold size=7
poly 276.0 40.0 298.0 40.0 298.0 96.0 276.0 96.0 thin fill=grey
poly 326.0 40.0 348.0 40.0 348.0 96.0 326.0 96.0 thin fill=grey
poly 299.0 97.0 325.0 97.0 325.0 117.0 299.0 117.0 thin fill=pink
poly 299.0 44.0 325.0 44.0 325.0 96.0 299.0 96.0 thin fill=blue
poly 299.0 124.0 325.0 124.0 325.0 136.0 299.0 136.0 thin fill=blue
arrow 312.0 26.0 312.0 42.0 red
text 312.0 3.4 "3 eject" center bold size=7
line 322.0 130.0 362.0 132.0 thin
dot 322.0 130.0
text 365.0 129.4 "upper punch" left size=6.8
line 320.0 107.0 362.0 110.0 thin
dot 320.0 107.0
text 365.0 107.4 "green compact" left size=6.8
line 338.0 80.0 362.0 84.0 thin
dot 338.0 80.0
text 365.0 81.4 "die" left size=6.8
line 320.0 60.0 362.0 60.0 thin
dot 320.0 60.0
text 365.0 57.4 "lower punch" left size=6.8
:::

**Steps:** fill the die, press with the upper and lower punches (150 to 800 MPa), eject the compact, fill again.

**What happens during pressing:**

1. The particles move and fill the large gaps.
2. They deform, first elastically and then plastically. The contact areas grow, and cold welds form.
3. The particles become hard, and a further rise of pressure gives little gain in density.

**Green density** = mass of the compact/its volume. It is 75 to 90 % of the density of the solid metal.

**Process variables:**

- **Pressure:** a higher pressure gives a higher density and strength, but more wear of the die.
- **Direction of pressing:** single action pressing gives a dense top and a weak bottom, because of friction on the wall. **Double action** pressing gives a more even density.
- **Height to diameter ratio:** should be below about 2.5 to 3. Long parts have a weak middle zone.
- **Powder:** size, shape, hardness and lubricant.
- **Speed and holding time:** too fast pressing traps air and leads to cracks.
- **Temperature:** warm compaction at 100 to 150 °C gives a higher density.

**Other methods:** cold isostatic pressing (powder in a rubber mould, equal liquid pressure from all sides), hot isostatic pressing (heat and gas pressure together, full density), powder rolling, extrusion, metal injection moulding.

:::note Example 4 (press force and green density)
A round iron part has 20 mm diameter. The pressure is 600 MPa. The compact weighs 30 g and has a volume of 4.8 cm^{3}. Find the force and the green density as a part of the solid density 7.87 g/cm^{3}.
F = 600 × π × 20^{2}/4 = 188 500 N = **188.5 kN**.
Green density = 30/4.8 = 6.25 g/cm^{3} = **79 %** of the solid density.
:::

# 4.10 Sintering

**Sintering** is heating the green compact below the melting point of the main metal (0.7 to 0.9 T_{m}) in a protective atmosphere, so that the particles join by **diffusion**. The driving force is the reduction of the surface energy of the powder.

:::fig Stages of sintering
type: draw
size: 460 110
circle 70.0 70.0 26.0 thin fill=blue
circle 122.0 70.0 26.0 thin fill=blue
text 96.0 13.4 "contact" center bold size=7
circle 196.0 70.0 26.0 thin fill=blue
circle 243.0 70.0 26.0 thin fill=blue
poly 215.0 58.0 224.0 58.0 224.0 82.0 215.0 82.0 thin fill=pink
arrow 219.5 106.0 219.5 85.0 red
text 219.5 108.4 "neck" center size=7
text 220.0 13.4 "neck growth" center bold size=7
poly 310.0 44.0 402.0 44.0 402.0 98.0 310.0 98.0 thin fill=blue
line 340.0 44.0 344.0 74.0 navy
line 344.0 74.0 310.0 84.0 navy
line 344.0 74.0 372.0 82.0 navy
line 372.0 82.0 368.0 98.0 navy
line 372.0 82.0 402.0 66.0 navy
circle 344.0 74.0 3.4 thin fill=white
circle 372.0 82.0 2.6 thin fill=white
text 356.0 13.4 "dense, few round pores" center bold size=7
:::

**Stages:**

1. **Neck formation:** the contact points grow into necks. The strength rises quickly, the size hardly changes.
2. **Neck growth:** the necks become wide, the pores shrink into channels, and the part becomes smaller and denser.
3. **Final stage:** the pores are closed and round. They disappear slowly, and the grains grow.

**Zones of the furnace:** burn-off zone (lubricant leaves), high temperature zone, cooling zone.

| Metal | Temperature | Time |
|---|---|---|
| Iron and steel | 1100 to 1150 °C | 20 to 40 min |
| Bronze | 760 to 860 °C | 10 to 20 min |
| Stainless steel | 1100 to 1290 °C | 30 to 60 min |
| Tungsten carbide with cobalt | 1350 to 1500 °C | 60 min |

**Variables:** temperature (the strongest effect), time, particle size (fine powder sinters faster), green density, and atmosphere (hydrogen, nitrogen, dissociated ammonia or vacuum, to stop oxidation).

**Liquid phase sintering:** one component melts and fills the pores, as cobalt does in tungsten carbide tools. It is fast and gives nearly full density.

:::note Example 5 (shrinkage in sintering)
The density of a compact rises from 6.25 to 7.10 g/cm^{3} in sintering. The green length is 40 mm. Find the length after sintering if the mass is unchanged and the shrinkage is equal in all directions.
L/L_{0} = (6.25/7.10)^{1/3} = 0.958. L = 0.958 × 40 = **38.3 mm**: a shrinkage of 4.2 %.
:::

**Finishing operations:** sizing (pressing again for accurate size), infiltration (filling the pores with copper), oil impregnation (self-lubricating bearings), heat treatment and machining.

# 4.11 Applications, Advantages and Limits of Powder Metallurgy

**Applications:**

- **Self-lubricating bearings:** porous bronze (15 to 30 % pores) filled with oil. The oil comes out when the shaft turns and the bearing gets warm.
- **Cutting tools:** tungsten carbide with cobalt, high speed steel.
- **Filters** of bronze and stainless steel with controlled pores.
- **Machine parts:** gears, cams, connecting rods, valve seats.
- **Tungsten wires** of lamps, which are too hard to make by melting.
- **Friction materials:** clutch and brake linings of metal with ceramic and graphite.
- **Electrical contacts:** silver-tungsten, copper-graphite brushes. **Magnets:** Alnico, Nd-Fe-B.
- **Medical implants and aircraft parts** by powder based 3D printing.

**Advantages:**

- Almost no waste: more than 95 % of the metal is used.
- Accurate size and good surface, so little or no machining is needed.
- Metals that do not mix as liquids (copper and tungsten) and metals with ceramics can be combined.
- The porosity can be controlled.
- High production rate and easy automation.

**Limits:**

- Powder and dies are expensive, so small numbers are not economical.
- The size is limited by the press force.
- Undercuts and holes across the press direction are not possible.
- Lower ductility and strength than forged parts, because of the pores.
- Fine powders of aluminium, magnesium and titanium can burn or explode.

# 4.12 Practice (with answers)

:::panel
1. Why is a part degreased before coating? (**So that the coating holds firmly on the surface**)
2. Which electrode is the part in electroplating? (**The cathode**)
3. Write Faraday's law of the deposited mass. (**m = ItM/(nF)**)
4. At which temperature does thermal CVD work? (**800 to 1100 °C**)
5. Name two CVD coatings of cutting tools. (**TiN and Al_{2}O_{3}**)
6. What is sputtering? (**Ions knock atoms out of a target, and the atoms coat the part**)
7. Why is PVD preferred for high speed steel tools? (**Its low temperature does not soften the steel**)
8. Which material is most often sprayed by HVOF? (**Tungsten carbide with cobalt**)
9. Why is an HVOF layer dense? (**The particles hit the surface at very high speed**)
10. Which powders have spongy particles? (**Powders made by chemical reduction**)
11. For which materials is ball milling best? (**Brittle materials**)
12. What does 200 mesh mean? (**A sieve with 200 openings per inch, 74 µm wide**)
13. Which particle shape flows best? (**Spherical**)
14. Name a common lubricant for metal powder. (**Zinc stearate**)
:::

# 4.13 Quick Revision

:::panel
**Coating:** the core gives strength, the layer gives resistance to corrosion, wear and heat.
**Electroplating:** part = cathode, coating metal = anode; m = ItM/(nF).
**CVD:** gases react on the hot surface (800 to 1100 °C); covers all sides evenly.
**PVD:** evaporation, sputtering, ion plating in vacuum at 200 to 500 °C; line of sight.
**HVOF:** oxygen and fuel burn, supersonic jet, dense WC-Co layers with a strong bond.
**Powder production:** chopping, abrasion, machining, ball milling (brittle materials), chemical reduction (spongy particles), atomization.
**Powder tests:** size (sieve, microscope, laser), shape, apparent density, flow rate (Hall flowmeter), specific surface 6/(ρd).
**Packing:** two sizes fill better than one. **Lubricant** reduces friction, **binder** holds particles; both are burnt out at 400 to 600 °C.
**Compaction:** 150 to 800 MPa, green density 75 to 90 %; variables: pressure, direction, shape ratio, powder, lubricant.
**Sintering:** 0.7 to 0.9 T_{m}, diffusion, necks grow, pores shrink; protective atmosphere.
**Uses of PM:** porous bearings, filters, carbide tools, gears, tungsten wires, magnets.
:::

# 4.14 Important Exam Questions

:::panel
1. What is surface coating? Give its advantages and disadvantages.
2. Explain the electroplating process with a neat sketch. List its uses.
3. Explain chemical vapour deposition with a neat sketch, an example, advantages and limits.
4. Explain physical vapour deposition with neat sketches. Compare PVD and CVD.
5. Explain the HVOF coating process with a neat sketch. List its advantages and uses.
6. Explain the mechanical methods of producing metal powders with a neat sketch of the ball mill.
7. Explain the production of metal powder by chemical reduction. What are the properties of this powder?
8. Explain the methods of finding the size and shape of powder particles.
9. Explain the methods of improving particle packing. What is the role of lubricants and binders?
10. Explain powder compaction with a neat sketch. What are the variables that affect it?
11. What is sintering? Explain its stages with neat sketches and the variables that affect it.
12. List the applications, advantages and limits of powder metallurgy.
:::
