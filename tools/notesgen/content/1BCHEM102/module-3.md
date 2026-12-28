---
code: 1BCHEM102
subject: Applied Chemistry for Advanced Metal Protection and Sustainable Energy Systems
scheme: VTU 2025 Scheme
module: 3
title: Materials for Energy Systems
syllabus: Nanomaterials: introduction, synthesis of TiO2 nanoparticles by the sol-gel method and its uses in the catalytic converter. Size-dependent properties: surface area, catalytic, electrical and thermal conductivity. Graphene: synthesis by the chemical vapour deposition method, properties and engineering applications. Role of carbon nanotubes in energy devices. Batteries: introduction, classification, characteristics (capacity, power density, shelf life and cycle life), construction, working and applications of the Li-ion battery. Fuel cells: introduction, construction and working of solid oxide fuel cells and their uses in auxiliary power units, differences between fuel cell and battery. Solar photovoltaic cells: construction, working, advantages and limitations.
---

# 3.1 Nanomaterials

**Nanomaterials** have at least one dimension between **1 and 100 nm** (1 nm = 10^{−9} m).

| Type | Dimensions below 100 nm | Examples |
|---|---|---|
| **0-D** | All three | Nanoparticles, quantum dots |
| **1-D** | Two | Nanowires, carbon nanotubes |
| **2-D** | One | Graphene, thin films |
| **3-D** | Built from nano units | Nanocomposites, porous solids |

**Two ways of making them:** **top-down** (a large piece is made small: ball milling, lithography) and **bottom-up** (atoms and molecules are put together: sol-gel, vapour deposition, hydrothermal method).

# 3.2 Synthesis of TiO_{2} Nanoparticles by the Sol-Gel Method

The **sol-gel method** builds an oxide network from molecular precursors in solution, at low temperature:

1. **Precursor solution:** titanium(IV) isopropoxide (TTIP), Ti(OCH(CH_{3})_{2})_{4}, is dissolved in an alcohol (ethanol or isopropanol). A small amount of acid (HNO_{3} or HCl) is added to control the reaction rate.
2. **Hydrolysis:** water (mixed with alcohol) is added **drop by drop** with constant stirring. The alkoxide groups are replaced by OH groups:
   Ti(OR)_{4} + 4H_{2}O → Ti(OH)_{4} + 4ROH   (R = isopropyl)
3. **Condensation (polymerisation):** the hydroxide units link through Ti-O-Ti bridges, releasing water, and a colloidal **sol** forms:
   Ti(OH)_{4} → TiO_{2} + 2H_{2}O
4. **Gelation and ageing:** on standing, the sol particles join into a three-dimensional network: a **gel**. Ageing for some hours strengthens the network.
5. **Drying:** the gel is dried at about 100 °C to remove solvent, giving a **xerogel**.
6. **Calcination:** heating at about **400-500 °C** removes organic residues and crystallises the oxide into **anatase TiO_{2} nanoparticles** (higher temperatures give the rutile phase).

:::fig Sol-gel synthesis of TiO2
type: steps
cols: 3
Precursor | TTIP in alcohol with acid | blue
Hydrolysis | add water dropwise; Ti(OH)4 | cream
Condensation | Ti-O-Ti links form a sol | green
Gel | 3D network; ageing | pink
Drying | about 100 °C; xerogel | lav
Calcination | 400-500 °C; anatase TiO2 nanoparticles | grey
:::

**Advantages of sol-gel:** low temperature, high purity and homogeneity, control of particle size and composition, easy coating of large areas, inexpensive equipment.

# 3.3 Uses of TiO_{2} in the Catalytic Converter

:::fig Catalytic converter with TiO_{2} support
type: draw
size: 460 114
poly 40 43.6 76 25.6 236 25.6 272 43.6 272 69.6 236 87.6 76 87.6 40 69.6 thin fill=grey
poly 84 31.6 228 31.6 228 81.6 84 81.6 thin fill=white
poly 84 37.6 228 37.6 228 40.6 84 40.6 thin fill=cream
poly 84 46.6 228 46.6 228 49.6 84 49.6 thin fill=cream
poly 84 55.6 228 55.6 228 58.6 84 58.6 thin fill=cream
poly 84 64.6 228 64.6 228 67.6 84 67.6 thin fill=cream
poly 84 73.6 228 73.6 228 76.6 84 76.6 thin fill=cream
arrow 6 56.6 38 56.6 red
arrow 274 56.6 306 56.6 navy
text 22 67 "CO, HC" center size=6.6
text 22 40 "NO_{x}" center size=6.6
text 290 67 "CO_{2}, H_{2}O" center size=6.6
text 290 40 "N_{2}" center size=6.6
text 156 7 "honeycomb in the exhaust pipe" center bold size=7
poly 334 27.6 454 27.6 454 37.6 334 37.6 thin fill=grey
text 394 30 "ceramic" center size=6.4
circle 342.0 44.6 7.0 thin fill=cream
circle 357.0 44.6 7.0 thin fill=cream
circle 372.0 44.6 7.0 thin fill=cream
circle 387.0 44.6 7.0 thin fill=cream
circle 402.0 44.6 7.0 thin fill=cream
circle 417.0 44.6 7.0 thin fill=cream
circle 432.0 44.6 7.0 thin fill=cream
circle 447.0 44.6 7.0 thin fill=cream
circle 349.0 55.6 7.0 thin fill=cream
circle 364.0 55.6 7.0 thin fill=cream
circle 379.0 55.6 7.0 thin fill=cream
circle 394.0 55.6 7.0 thin fill=cream
circle 409.0 55.6 7.0 thin fill=cream
circle 424.0 55.6 7.0 thin fill=cream
circle 439.0 55.6 7.0 thin fill=cream
circle 354.0 64.6 3.0 thin fill=pink
circle 384.0 64.6 3.0 thin fill=pink
circle 429.0 64.6 3.0 thin fill=pink
line 384 64.6 384 85.6 thin
dot 384.0 64.6
text 384 88 "Pt, Pd, Rh" center size=6.8
line 432 57.6 432 99.6 thin
dot 432.0 57.6
text 432 102 "TiO_{2} nanoparticles" center size=6.8
text 394 7 "wall of a channel" center bold size=7
:::

A **catalytic converter** cleans the exhaust gas of an engine. A ceramic honeycomb carries a thin layer (washcoat) of Al_{2}O_{3}, CeO_{2} and **TiO_{2} nanoparticles** with a little Pt, Pd and Rh.

- **Oxidation (Pt, Pd):** 2CO + O_{2} → 2CO_{2}; hydrocarbons + O_{2} → CO_{2} + H_{2}O
- **Reduction (Rh):** 2NO + 2CO → N_{2} + 2CO_{2}
- **Diesel (SCR):** V_{2}O_{5}-WO_{3} on **TiO_{2}** with ammonia: 4NO + 4NH_{3} + O_{2} → 4N_{2} + 6H_{2}O

**Task of TiO_{2}:** large surface for the metal particles, holds them apart (no sintering), not poisoned by sulphur, takes part in the reaction with oxygen vacancies.

# 3.4 Size-Dependent Properties

## 3.4.1 Surface Area

**Surface to volume ratio of a sphere: A/V = 4πr^{2}/(4πr^{3}/3) = 3/r.** When the size becomes 10 times smaller, the ratio becomes 10 times larger. Many atoms are at the surface: about 1 % at 100 nm, but about **50 % at 3 nm**. These atoms have free bonds and are very active.

:::fig Surface of one large and many small particles
type: draw
size: 460 122
poly 30 25.6 90 25.6 90 85.6 30 85.6 thin fill=blue
line 90 25.6 104 37.6 thin
line 104 37.6 104 97.6 thin
line 104 97.6 90 85.6 thin
line 104 97.6 44 97.6 thin
line 44 97.6 30 85.6 thin
text 66 7 "1 cube: 6 a^{2}" center bold size=7
poly 142 23.6 154 23.6 154 35.6 142 35.6 thin fill=blue
line 154 23.6 158 27.6 thin
line 158 27.6 158 39.6 thin
line 158 39.6 154 35.6 thin
line 158 39.6 146 39.6 thin
line 146 39.6 142 35.6 thin
poly 142 42.6 154 42.6 154 54.6 142 54.6 thin fill=blue
line 154 42.6 158 46.6 thin
line 158 46.6 158 58.6 thin
line 158 58.6 154 54.6 thin
line 158 58.6 146 58.6 thin
line 146 58.6 142 54.6 thin
poly 142 61.6 154 61.6 154 73.6 142 73.6 thin fill=blue
line 154 61.6 158 65.6 thin
line 158 65.6 158 77.6 thin
line 158 77.6 154 73.6 thin
line 158 77.6 146 77.6 thin
line 146 77.6 142 73.6 thin
poly 142 80.6 154 80.6 154 92.6 142 92.6 thin fill=blue
line 154 80.6 158 84.6 thin
line 158 84.6 158 96.6 thin
line 158 96.6 154 92.6 thin
line 158 96.6 146 96.6 thin
line 146 96.6 142 92.6 thin
poly 161 23.6 173 23.6 173 35.6 161 35.6 thin fill=blue
line 173 23.6 177 27.6 thin
line 177 27.6 177 39.6 thin
line 177 39.6 173 35.6 thin
line 177 39.6 165 39.6 thin
line 165 39.6 161 35.6 thin
poly 161 42.6 173 42.6 173 54.6 161 54.6 thin fill=blue
line 173 42.6 177 46.6 thin
line 177 46.6 177 58.6 thin
line 177 58.6 173 54.6 thin
line 177 58.6 165 58.6 thin
line 165 58.6 161 54.6 thin
poly 161 61.6 173 61.6 173 73.6 161 73.6 thin fill=blue
line 173 61.6 177 65.6 thin
line 177 65.6 177 77.6 thin
line 177 77.6 173 73.6 thin
line 177 77.6 165 77.6 thin
line 165 77.6 161 73.6 thin
poly 161 80.6 173 80.6 173 92.6 161 92.6 thin fill=blue
line 173 80.6 177 84.6 thin
line 177 84.6 177 96.6 thin
line 177 96.6 173 92.6 thin
line 177 96.6 165 96.6 thin
line 165 96.6 161 92.6 thin
poly 180 23.6 192 23.6 192 35.6 180 35.6 thin fill=blue
line 192 23.6 196 27.6 thin
line 196 27.6 196 39.6 thin
line 196 39.6 192 35.6 thin
line 196 39.6 184 39.6 thin
line 184 39.6 180 35.6 thin
poly 180 42.6 192 42.6 192 54.6 180 54.6 thin fill=blue
line 192 42.6 196 46.6 thin
line 196 46.6 196 58.6 thin
line 196 58.6 192 54.6 thin
line 196 58.6 184 58.6 thin
line 184 58.6 180 54.6 thin
poly 180 61.6 192 61.6 192 73.6 180 73.6 thin fill=blue
line 192 61.6 196 65.6 thin
line 196 65.6 196 77.6 thin
line 196 77.6 192 73.6 thin
line 196 77.6 184 77.6 thin
line 184 77.6 180 73.6 thin
poly 180 80.6 192 80.6 192 92.6 180 92.6 thin fill=blue
line 192 80.6 196 84.6 thin
line 196 84.6 196 96.6 thin
line 196 96.6 192 92.6 thin
line 196 96.6 184 96.6 thin
line 184 96.6 180 92.6 thin
poly 199 23.6 211 23.6 211 35.6 199 35.6 thin fill=blue
line 211 23.6 215 27.6 thin
line 215 27.6 215 39.6 thin
line 215 39.6 211 35.6 thin
line 215 39.6 203 39.6 thin
line 203 39.6 199 35.6 thin
poly 199 42.6 211 42.6 211 54.6 199 54.6 thin fill=blue
line 211 42.6 215 46.6 thin
line 215 46.6 215 58.6 thin
line 215 58.6 211 54.6 thin
line 215 58.6 203 58.6 thin
line 203 58.6 199 54.6 thin
poly 199 61.6 211 61.6 211 73.6 199 73.6 thin fill=blue
line 211 61.6 215 65.6 thin
line 215 65.6 215 77.6 thin
line 215 77.6 211 73.6 thin
line 215 77.6 203 77.6 thin
line 203 77.6 199 73.6 thin
poly 199 80.6 211 80.6 211 92.6 199 92.6 thin fill=blue
line 211 80.6 215 84.6 thin
line 215 84.6 215 96.6 thin
line 215 96.6 211 92.6 thin
line 215 96.6 203 96.6 thin
line 203 96.6 199 92.6 thin
text 178 7 "same volume: more surface" center bold size=7
arrow 112 61.6 134 61.6 red
arrow 280 25.6 440 25.6 navy
arrow 280 25.6 280 105.6 navy
text 360 14 "diameter (nm)" center size=6.8
text 280 110 "surface atoms (%)" center size=6.8
pline 284.5 97.6 286.0 97.6 287.5 97.6 289.0 89.1 290.5 82.4 292.0 77 293.5 72.6 295.0 68.8 296.5 65.6 298.0 62.8 299.5 60.4 301.0 58.3 302.5 56.5 304.0 54.8 305.5 53.3 307.0 51.9 308.5 50.7 310.0 49.6 311.5 48.6 313.0 47.6 314.5 46.8 316.0 46 317.5 45.2 319.0 44.5 320.5 43.9 322.0 43.3 323.5 42.7 325.0 42.2 326.5 41.7 328.0 41.3 329.5 40.8 331.0 40.4 332.5 40 334.0 39.6 335.5 39.3 337.0 38.9 338.5 38.6 340.0 38.3 341.5 38 343.0 37.7 344.5 37.5 346.0 37.2 347.5 37 349.0 36.7 350.5 36.5 352.0 36.3 353.5 36.1 355.0 35.9 356.5 35.7 358.0 35.5 359.5 35.3 361.0 35.2 362.5 35 364.0 34.8 365.5 34.7 367.0 34.5 368.5 34.4 370.0 34.2 371.5 34.1 373.0 34 374.5 33.8 376.0 33.7 377.5 33.6 379.0 33.5 380.5 33.4 382.0 33.3 383.5 33.2 385.0 33 386.5 32.9 388.0 32.8 389.5 32.8 391.0 32.7 392.5 32.6 394.0 32.5 395.5 32.4 397.0 32.3 398.5 32.2 400.0 32.1 401.5 32.1 403.0 32 404.5 31.9 406.0 31.8 407.5 31.8 409.0 31.7 410.5 31.6 412.0 31.6 413.5 31.5 415.0 31.4 416.5 31.4 418.0 31.3 419.5 31.3 421.0 31.2 422.5 31.1 424.0 31.1 425.5 31 427.0 31 428.5 30.9 red
text 340 63 "small particles: most" left size=6.4
text 340 55 "atoms are at the surface" left size=6.4
:::

:::note Example 1 (surface of nanoparticles)
Find the surface of 1.0 g TiO_{2} (density 4.0 g/cm^{3}) as particles of 20 nm diameter, and as one cube.
Particles: A/m = 6/(ρd) = 6/(4.0 × 10^{6} g/m^{3} × 20 × 10^{−9} m) = **75 m^{2}/g**.
Cube: V = 0.25 cm^{3}, edge 0.63 cm, A = 6 × 0.397 = 2.4 cm^{2}. The nanoparticles have about **300 000 times** more surface.
:::

## 3.4.2 Catalytic Properties

A catalyst works at its **surface**. Nanoparticles have more surface, more corners and edges, and so more **active sites** per gram. Less precious metal is needed. **Example:** a piece of gold does not react, but gold particles of **2 to 5 nm** on TiO_{2} change CO into CO_{2} at room temperature. Pt nanoparticles are used in fuel cells and in catalytic converters.

## 3.4.3 Electrical Conductivity

- **Metals:** the conductivity becomes **smaller** when the size is near the free path of the electrons (about 40 nm for copper), because the electrons hit surfaces and grain boundaries. Very small particles (below about 2 nm) have separate energy levels and behave like insulators.
- **Ceramics and semiconductors:** the conductivity can **increase**, because the grain boundaries have more charge carriers.
- **Carbon:** graphene and carbon nanotubes conduct better than copper (per mass).

## 3.4.4 Thermal Properties

- **Melting point** falls: gold melts at 1064 °C, but particles of 3 nm melt at about 600 to 700 °C. Surface atoms are held by fewer bonds. So nano-silver pastes are sintered at low temperature.
- **Thermal conductivity** of nano-grained solids is **smaller**, because the lattice waves (phonons) are scattered at the boundaries: good for heat insulation and thermoelectrics.
- **Carbon** is different: graphene and carbon nanotubes conduct heat very well (2000 to 5000 W/m K; copper 400). As fillers they carry heat away.

# 3.5 Graphene by Chemical Vapour Deposition (CVD)

**Graphene** is a single layer of carbon atoms in a honeycomb pattern. Each carbon is **sp^{2}** and has three neighbours; the fourth electron moves freely over the whole sheet.

:::fig Graphene growth by CVD
type: draw
size: 460 103
poly 24 33.6 214 33.6 214 69.6 24 69.6 thin fill=white
poly 60 71.6 174 71.6 174 79.6 60 79.6 thin fill=pink
poly 60 23.6 174 23.6 174 31.6 60 31.6 thin fill=pink
poly 84 39.6 152 39.6 152 44.6 84 44.6 thin fill=cream
arrow 10 51.6 38 51.6 blue
text 54 55 "CH_{4}, H_{2}" center size=6.6
arrow 200 51.6 228 51.6 navy
text 220 59 "H_{2}" center size=6.6
line 134 75.6 150 93.6 thin
dot 134.0 75.6
text 153 91 "furnace 1000 °C" left size=6.8
text 118 49 "copper foil" center size=6.6
text 119 7 "quartz tube" center size=6.8
poly 250 29.6 308 29.6 308 41.6 250 41.6 thin fill=cream
circle 262.0 63.6 3.4 thin fill=grey
circle 265.5 67.1 1.7 thin fill=white
circle 258.5 67.1 1.7 thin fill=white
circle 258.5 60.1 1.7 thin fill=white
circle 265.5 60.1 1.7 thin fill=white
arrow 262 56.6 262 46.6 red
circle 290.0 63.6 3.4 thin fill=grey
circle 293.5 67.1 1.7 thin fill=white
circle 286.5 67.1 1.7 thin fill=white
circle 286.5 60.1 1.7 thin fill=white
circle 293.5 60.1 1.7 thin fill=white
arrow 290 56.6 290 46.6 red
text 279 15 "CH_{4} splits" center size=6.6
poly 320 29.6 378 29.6 378 41.6 320 41.6 thin fill=cream
circle 324.0 44.1 2.0 thin fill=grey
circle 329.0 44.1 2.0 thin fill=grey
circle 334.0 44.1 2.0 thin fill=grey
circle 349.0 44.1 2.0 thin fill=grey
circle 354.0 44.1 2.0 thin fill=grey
circle 359.0 44.1 2.0 thin fill=grey
circle 374.0 44.1 2.0 thin fill=grey
text 349 15 "islands grow" center size=6.6
poly 390 29.6 448 29.6 448 41.6 390 41.6 thin fill=cream
circle 394.0 44.1 2.0 thin fill=grey
circle 399.0 44.1 2.0 thin fill=grey
circle 404.0 44.1 2.0 thin fill=grey
circle 409.0 44.1 2.0 thin fill=grey
circle 414.0 44.1 2.0 thin fill=grey
circle 419.0 44.1 2.0 thin fill=grey
circle 424.0 44.1 2.0 thin fill=grey
circle 429.0 44.1 2.0 thin fill=grey
circle 434.0 44.1 2.0 thin fill=grey
circle 439.0 44.1 2.0 thin fill=grey
circle 444.0 44.1 2.0 thin fill=grey
text 419 15 "one layer" center size=6.6
text 350 79 "on the copper surface" center bold size=6.8
:::

**Synthesis:**

1. A **copper foil** is cleaned with acetic acid and put into a quartz tube furnace.
2. The foil is heated to about **1000 °C in H_{2} and Ar**. The oxide is removed, and the copper grains grow.
3. **Methane** is let in. It splits on the hot copper: **CH_{4} → C + 2H_{2}**.
4. The carbon atoms move over the surface, form small islands, and grow together to a sheet. Copper dissolves almost no carbon, so the growth stops after **one layer**.
5. The gas is stopped, and the foil is cooled quickly.
6. **Transfer:** the graphene is covered with PMMA, the copper is dissolved in FeCl_{3} solution, the film is put on glass, silicon or plastic, and PMMA is removed with acetone.

| Property | Value |
|---|---|
| **Strength, stiffness** | 130 GPa, 1000 GPa: about 200 times stronger than steel |
| **Electrical** | Mobility up to 200 000 cm^{2}/V s, very low resistance |
| **Thermal conductivity** | 3000 to 5000 W/m K (copper 400) |
| **Surface** | 2630 m^{2}/g |
| **Optical** | 97.7 % of the light passes |
| **Others** | Flexible, no gas passes, chemically stable |

**Engineering applications:** touch panels and flexible displays, fast transistors, gas and strain sensors, electrodes of batteries and supercapacitors, composites for aircraft and cars, heat spreaders, anti-corrosion coatings, water filters, solar cells. **Advantages of CVD:** large sheets (metres), high quality, one layer. **Limits:** high temperature, the transfer can cause cracks.

:::note Example 2 (surface of graphene)
Each carbon atom of graphene needs 0.0262 nm^{2}. Find the surface of 1 g of graphene (both sides).
Atoms = 6.022 × 10^{23}/12 = 5.02 × 10^{22}. Area = 2 × 0.0262 × 10^{−18} × 5.02 × 10^{22} = **2630 m^{2}**, about one third of a football field.
:::

# 3.6 Role of Carbon Nanotubes in Energy Devices

A **carbon nanotube (CNT)** is a graphene sheet rolled into a tube. **SWCNT:** one wall, 0.4 to 2 nm wide. **MWCNT:** many walls, 2 to 100 nm wide. The length is some micrometres and more.

:::fig Carbon nanotubes and their role in an electrode
type: draw
size: 460 101.6
pline 30.0 41.6 23.1 37.6 23.1 29.6 30.0 25.6 36.9 29.6 36.9 37.6 30.0 41.6 navy
pline 43.9 41.6 36.9 37.6 36.9 29.6 43.9 25.6 50.8 29.6 50.8 37.6 43.9 41.6 navy
pline 57.7 41.6 50.8 37.6 50.8 29.6 57.7 25.6 64.6 29.6 64.6 37.6 57.7 41.6 navy
pline 71.6 41.6 64.6 37.6 64.6 29.6 71.6 25.6 78.5 29.6 78.5 37.6 71.6 41.6 navy
pline 85.4 41.6 78.5 37.6 78.5 29.6 85.4 25.6 92.4 29.6 92.4 37.6 85.4 41.6 navy
pline 36.9 53.6 30.0 49.6 30.0 41.6 36.9 37.6 43.9 41.6 43.9 49.6 36.9 53.6 navy
pline 50.8 53.6 43.9 49.6 43.9 41.6 50.8 37.6 57.7 41.6 57.7 49.6 50.8 53.6 navy
pline 64.6 53.6 57.7 49.6 57.7 41.6 64.6 37.6 71.6 41.6 71.6 49.6 64.6 53.6 navy
pline 78.5 53.6 71.6 49.6 71.6 41.6 78.5 37.6 85.4 41.6 85.4 49.6 78.5 53.6 navy
pline 92.4 53.6 85.4 49.6 85.4 41.6 92.4 37.6 99.3 41.6 99.3 49.6 92.4 53.6 navy
pline 30.0 65.6 23.1 61.6 23.1 53.6 30.0 49.6 36.9 53.6 36.9 61.6 30.0 65.6 navy
pline 43.9 65.6 36.9 61.6 36.9 53.6 43.9 49.6 50.8 53.6 50.8 61.6 43.9 65.6 navy
pline 57.7 65.6 50.8 61.6 50.8 53.6 57.7 49.6 64.6 53.6 64.6 61.6 57.7 65.6 navy
pline 71.6 65.6 64.6 61.6 64.6 53.6 71.6 49.6 78.5 53.6 78.5 61.6 71.6 65.6 navy
pline 85.4 65.6 78.5 61.6 78.5 53.6 85.4 49.6 92.4 53.6 92.4 61.6 85.4 65.6 navy
pline 36.9 77.6 30.0 73.6 30.0 65.6 36.9 61.6 43.9 65.6 43.9 73.6 36.9 77.6 navy
pline 50.8 77.6 43.9 73.6 43.9 65.6 50.8 61.6 57.7 65.6 57.7 73.6 50.8 77.6 navy
pline 64.6 77.6 57.7 73.6 57.7 65.6 64.6 61.6 71.6 65.6 71.6 73.6 64.6 77.6 navy
pline 78.5 77.6 71.6 73.6 71.6 65.6 78.5 61.6 85.4 65.6 85.4 73.6 78.5 77.6 navy
pline 92.4 77.6 85.4 73.6 85.4 65.6 92.4 61.6 99.3 65.6 99.3 73.6 92.4 77.6 navy
pline 30.0 89.6 23.1 85.6 23.1 77.6 30.0 73.6 36.9 77.6 36.9 85.6 30.0 89.6 navy
pline 43.9 89.6 36.9 85.6 36.9 77.6 43.9 73.6 50.8 77.6 50.8 85.6 43.9 89.6 navy
pline 57.7 89.6 50.8 85.6 50.8 77.6 57.7 73.6 64.6 77.6 64.6 85.6 57.7 89.6 navy
pline 71.6 89.6 64.6 85.6 64.6 77.6 71.6 73.6 78.5 77.6 78.5 85.6 71.6 89.6 navy
pline 85.4 89.6 78.5 85.6 78.5 77.6 85.4 73.6 92.4 77.6 92.4 85.6 85.4 89.6 navy
text 62 7 "graphene sheet" center bold size=6.8
arrow 112 57.6 140 57.6 red
text 126 63 "rolled" center size=6.6
poly 159 57.6 158.9 60.5 158.8 63.3 158.5 66 158.1 68.6 157.6 71 156.9 73.2 156.3 75.1 155.5 76.7 154.7 77.9 153.8 78.9 152.9 79.4 152 79.6 151.1 79.4 150.2 78.9 149.3 77.9 148.5 76.7 147.7 75.1 147.1 73.2 146.4 71 145.9 68.6 145.5 66 145.2 63.3 145.1 60.5 145 57.6 145.1 54.7 145.2 51.9 145.5 49.2 145.9 46.6 146.4 44.2 147.1 42 147.7 40.1 148.5 38.5 149.3 37.3 150.2 36.3 151.1 35.8 152 35.6 152.9 35.8 153.8 36.3 154.7 37.3 155.5 38.5 156.3 40.1 156.9 42 157.6 44.2 158.1 46.6 158.5 49.2 158.8 51.9 158.9 54.7 thin fill=white
line 152 79.6 244 79.6 navy
line 152 35.6 244 35.6 navy
poly 251 57.6 250.9 60.5 250.8 63.3 250.5 66 250.1 68.6 249.6 71 248.9 73.2 248.3 75.1 247.5 76.7 246.7 77.9 245.8 78.9 244.9 79.4 244 79.6 243.1 79.4 242.2 78.9 241.3 77.9 240.5 76.7 239.7 75.1 239.1 73.2 238.4 71 237.9 68.6 237.5 66 237.2 63.3 237.1 60.5 237 57.6 237.1 54.7 237.2 51.9 237.5 49.2 237.9 46.6 238.4 44.2 239.1 42 239.7 40.1 240.5 38.5 241.3 37.3 242.2 36.3 243.1 35.8 244 35.6 244.9 35.8 245.8 36.3 246.7 37.3 247.5 38.5 248.3 40.1 248.9 42 249.6 44.2 250.1 46.6 250.5 49.2 250.8 51.9 250.9 54.7 thin fill=white
pline 169.0 51.2 162.4 47.4 162.4 39.8 169.0 36 175.6 39.8 175.6 47.4 169.0 51.2 navy
pline 175.6 63.6 169.0 59.8 169.0 52.2 175.6 48.4 182.2 52.2 182.2 59.8 175.6 63.6 navy
pline 169.0 76 162.4 72.2 162.4 64.6 169.0 60.8 175.6 64.6 175.6 72.2 169.0 76 navy
pline 182.2 51.2 175.6 47.4 175.6 39.8 182.2 36 188.8 39.8 188.8 47.4 182.2 51.2 navy
pline 188.8 63.6 182.2 59.8 182.2 52.2 188.8 48.4 195.4 52.2 195.4 59.8 188.8 63.6 navy
pline 182.2 76 175.6 72.2 175.6 64.6 182.2 60.8 188.8 64.6 188.8 72.2 182.2 76 navy
pline 195.4 51.2 188.8 47.4 188.8 39.8 195.4 36 202.0 39.8 202.0 47.4 195.4 51.2 navy
pline 202.0 63.6 195.4 59.8 195.4 52.2 202.0 48.4 208.6 52.2 208.6 59.8 202.0 63.6 navy
pline 195.4 76 188.8 72.2 188.8 64.6 195.4 60.8 202.0 64.6 202.0 72.2 195.4 76 navy
pline 208.6 51.2 202.0 47.4 202.0 39.8 208.6 36 215.2 39.8 215.2 47.4 208.6 51.2 navy
pline 215.2 63.6 208.6 59.8 208.6 52.2 215.2 48.4 221.8 52.2 221.8 59.8 215.2 63.6 navy
pline 208.6 76 202.0 72.2 202.0 64.6 208.6 60.8 215.2 64.6 215.2 72.2 208.6 76 navy
pline 221.8 51.2 215.2 47.4 215.2 39.8 221.8 36 228.4 39.8 228.4 47.4 221.8 51.2 navy
pline 228.4 63.6 221.8 59.8 221.8 52.2 228.4 48.4 235.0 52.2 235.0 59.8 228.4 63.6 navy
pline 221.8 76 215.2 72.2 215.2 64.6 221.8 60.8 228.4 64.6 228.4 72.2 221.8 76 navy
pline 235.0 51.2 228.4 47.4 228.4 39.8 235.0 36 241.6 39.8 241.6 47.4 235.0 51.2 navy
pline 241.6 63.6 235.0 59.8 235.0 52.2 241.6 48.4 248.2 52.2 248.2 59.8 241.6 63.6 navy
pline 235.0 76 228.4 72.2 228.4 64.6 235.0 60.8 241.6 64.6 241.6 72.2 235.0 76 navy
text 198 7 "one wall: SWCNT" center bold size=6.8
circle 290.0 57.6 24.0 thin fill=white
circle 290.0 57.6 17.0 thin fill=white
circle 290.0 57.6 10.0 thin fill=white
text 290 7 "MWCNT" center bold size=6.8
circle 360.0 47.6 8.0 thin fill=grey
circle 384.0 71.6 8.0 thin fill=grey
circle 408.0 49.6 8.0 thin fill=grey
circle 430.0 73.6 8.0 thin fill=grey
circle 380.0 37.6 8.0 thin fill=grey
circle 422.0 35.6 8.0 thin fill=grey
circle 358.0 77.6 8.0 thin fill=grey
circle 406.0 87.6 8.0 thin fill=grey
pline 342.0 41.6 348.0 47.1 354.0 48.4 360.0 44.6 366.0 38.5 372.0 34.8 378.0 36.2 384.0 41.7 390.0 47.2 396.0 48.4 402.0 44.5 408.0 38.4 414.0 34.7 420.0 36.3 426.0 41.8 432.0 47.2 438.0 48.4 444.0 44.4 red
pline 342.0 66 348.0 61.3 354.0 55.3 360.0 52.6 366.0 55.2 372.0 61.1 378.0 65.9 384.0 65.9 390.0 61.2 396.0 55.2 402.0 52.6 408.0 55.3 414.0 61.2 420.0 65.9 426.0 65.9 432.0 61 438.0 55.1 444.0 52.6 red
pline 342.0 72.3 348.0 70.7 354.0 74.3 360.0 80.4 366.0 84.4 372.0 83.2 378.0 77.8 384.0 72.2 390.0 70.7 396.0 74.5 402.0 80.5 408.0 84.4 414.0 83.1 420.0 77.7 426.0 72.2 432.0 70.8 438.0 74.6 444.0 80.6 red
text 394 7 "in a battery electrode" center bold size=6.8
:::

**Properties:** strength about 100 GPa, Young's modulus 1000 GPa, density 1.3 to 1.4 g/cm^{3}, conducts electricity like a metal (armchair type) or like a semiconductor, thermal conductivity about 3000 W/m K, large surface (up to 1300 m^{2}/g).

| Device | Role of the CNTs |
|---|---|
| **Li-ion battery** | 0.5 to 2 % CNT forms a **conducting network** in the electrodes: fast charging, longer life. As anode they take up more Li than graphite |
| **Supercapacitor** | Large surface and open pores: high power, very long life |
| **Fuel cell** | Carrier for small **Pt particles**: less platinum, better flow of electrons |
| **Solar cell** | Transparent electrode, transport of holes |
| **Hydrogen storage** | H_{2} is held in and between the tubes (at low temperature) |
| **Thermoelectric device** | Flexible films that change body heat into electricity |

**Challenges:** price, separation of metallic and semiconducting tubes, even mixing, dust must not be breathed in.

# 3.7 Batteries: Classification and Characteristics

A **battery** consists of one or more electrochemical cells. It stores **chemical energy** and gives it back as **electrical energy**.

| Type | Description | Examples |
|---|---|---|
| **Primary** | Reaction cannot be reversed; used once | Zn-MnO_{2} dry cell, alkaline cell, Li-MnO_{2} coin cell |
| **Secondary** | Reaction is **reversible**: can be charged again (storage battery) | Lead-acid, Ni-MH, **Li-ion**, Na-ion |
| **Reserve** | One part (often the electrolyte) is kept separate and added before use: very long storage | Mg-AgCl (activated by sea water), Zn-Ag_{2}O; missiles, emergency lamps |

## 3.7.1 Characteristics

| Characteristic | Meaning |
|---|---|
| **Capacity** | Charge that the battery gives: **C = It** (A h). It depends on the mass of the active material: **C = wnF/(3600 M)** |
| **Power density** | Power per mass: **P = EI/m** (W/kg). Important for acceleration |
| **Energy density** | Energy per mass: E × C/m (W h/kg). Important for the range |
| **Shelf life** | Time that a battery can be stored without losing its capacity (self-discharge, corrosion) |
| **Cycle life** | Number of charge and discharge cycles until the capacity falls to **80 %** |

:::note Example 3 (theoretical capacity of graphite)
In a Li-ion cell graphite takes one Li for six C atoms (LiC_{6}). Find the capacity per gram of carbon.
M = 6 × 12 = 72 g/mol, n = 1. C = 1 × 1 × 96 485/(3600 × 72) = 0.372 A h/g = **372 mA h/g**.
:::

:::note Example 4 (power and energy density)
A cell of 45 g has 3.7 V and 2.5 A h. It gives a current of 5.0 A. Find the power density, the energy density and the time.
P/m = 3.7 × 5.0/0.045 = **411 W/kg**. E/m = 3.7 × 2.5/0.045 = **206 W h/kg**. t = 2.5/5.0 = **0.5 h**.
:::

# 3.8 Lithium-Ion Battery

:::fig Lithium-ion battery during discharge
type: draw
size: 460 140
poly 60 21.6 300 21.6 300 97.6 60 97.6 thin fill=blue
line 76 31.6 118 31.6 thick
circle 90.0 38.6 3.0 thin fill=pink
line 76 45.6 118 45.6 thick
circle 104.0 52.6 3.0 thin fill=pink
line 76 59.6 118 59.6 thick
circle 90.0 66.6 3.0 thin fill=pink
line 76 73.6 118 73.6 thick
circle 104.0 80.6 3.0 thin fill=pink
line 76 87.6 118 87.6 thick
poly 242 27.6 284 27.6 284 34.6 242 34.6 thin fill=lav
circle 256.0 38.2 3.0 thin fill=pink
poly 242 41.6 284 41.6 284 48.6 242 48.6 thin fill=lav
circle 268.0 52.2 3.0 thin fill=pink
poly 242 55.6 284 55.6 284 62.6 242 62.6 thin fill=lav
circle 256.0 66.2 3.0 thin fill=pink
poly 242 69.6 284 69.6 284 76.6 242 76.6 thin fill=lav
circle 268.0 80.2 3.0 thin fill=pink
poly 242 83.6 284 83.6 284 90.6 242 90.6 thin fill=lav
poly 62 25.6 70 25.6 70 93.6 62 93.6 thin fill=cream
poly 290 25.6 298 25.6 298 93.6 290 93.6 thin fill=grey
line 180 23.6 180 95.6 dash
line 184 23.6 184 95.6 dash
circle 140.0 45.6 4.4 thin fill=pink
text 140 43 "+" center bold size=6
arrow 147 45.6 172 45.6 red
arrow 190 45.6 222 45.6 red
circle 140.0 73.6 4.4 thin fill=pink
text 140 71 "+" center bold size=6
arrow 147 73.6 172 73.6 red
arrow 190 73.6 222 73.6 red
text 206 81 "Li^{+}" center bold size=7
pline 66.0 93.6 66.0 117.6 166.0 117.6 navy
pline 198.0 117.6 294.0 117.6 294.0 93.6 navy
poly 166 110.6 198 110.6 198 124.6 166 124.6 thin fill=cream
text 182 115 "load" center size=6.8
arrow 96 123.6 130 123.6 red
text 113 128 "electrons" center size=6.6
text 97 7 "anode: graphite" center bold size=6.8
text 263 7 "cathode: LiCoO_{2}" center bold size=6.8
text 182 7 "separator" center size=6.6
line 64 61.6 40 61.6 thin
dot 64.0 61.6
text 37 59 "Cu foil" right size=6.8
line 296 61.6 322 61.6 thin
dot 296.0 61.6
text 325 59 "Al foil" left size=6.8
line 210 31.6 322 31.6 thin
dot 210.0 31.6
text 325 29 "LiPF_{6} in organic solvent" left size=6.8
text 322 95 "Discharge: Li^{+} goes" left size=6.6
text 322 85 "from anode to cathode" left size=6.6
text 322 75 "Charge: back again" left size=6.6
:::

**Construction:**

- **Anode (negative):** **graphite** coated on a copper foil current collector; lithium atoms are stored (intercalated) between graphite layers as Li_{x}C_{6}.
- **Cathode (positive):** a lithium metal oxide, typically **lithium cobalt oxide LiCoO_{2}** (also LiFePO_{4}, LiMn_{2}O_{4} or NMC), coated on an aluminium foil current collector.
- **Electrolyte:** a lithium salt such as **LiPF_{6}** dissolved in organic carbonates (ethylene carbonate + dimethyl carbonate).
- **Separator:** a thin **microporous polyethylene/polypropylene** film that keeps the electrodes apart but lets Li^{+} ions pass.

**Working ("rocking-chair" battery):** Li^{+} ions shuttle between the two electrodes, while electrons flow through the external circuit.

**During discharge:**

- Anode: **Li_{x}C_{6} → x Li^{+} + x e^{−} + 6C**
- Cathode: **Li_{1−x}CoO_{2} + x Li^{+} + x e^{−} → LiCoO_{2}**
- Overall: **Li_{x}C_{6} + Li_{1−x}CoO_{2} → 6C + LiCoO_{2}**   (cell voltage about 3.7 V)

During **charging**, an external source drives the reactions in reverse: Li^{+} leaves LiCoO_{2} and is intercalated back into graphite.

**Advantages:** high voltage (3.6-3.7 V), **high energy density** (150-270 W h/kg), lightweight, no memory effect, low self-discharge, long cycle life. **Disadvantages:** cost, safety risk (overheating, **thermal runaway**) if overcharged or damaged, needs a battery management system, uses limited resources (lithium, cobalt). **Applications:** mobile phones, laptops, cameras, wearables, **electric vehicles**, e-bikes, power tools, grid energy storage.

# 3.9 Fuel Cell and Battery Compared

A **fuel cell** is an electrochemical device that **continuously converts the chemical energy of a fuel** (H_{2}, CH_{4}, methanol) and an **oxidant** (O_{2} or air) **directly into electricity**, as long as fuel and oxidant are supplied. For a hydrogen fuel cell:

**Anode: 2H_{2} → 4H^{+} + 4e^{−}   Cathode: O_{2} + 4H^{+} + 4e^{−} → 2H_{2}O   Overall: 2H_{2} + O_{2} → 2H_{2}O**

Fuel cells are efficient (they are not limited by the Carnot efficiency of heat engines) and the only product of a hydrogen fuel cell is water.

| Feature | Fuel cell | Battery |
|---|---|---|
| Source of reactants | Fuel and oxidant supplied **continuously from outside** | Reactants **stored inside** the cell |
| Operation | Works as long as fuel is supplied; never "runs down" | Delivers energy until reactants are used up |
| Recharging | Not recharged; refuelled | Secondary batteries are recharged electrically; primary ones discarded |
| Energy storage | Energy is stored in the fuel tank, separately from the device | Energy stored within the electrodes |
| Products | Water (H_{2}-O_{2}), CO_{2} for carbon fuels | Products remain inside the cell |
| Examples | H_{2}-O_{2}, SOFC, PEMFC, methanol fuel cell | Li-ion, lead-acid, Na-ion |

# 3.10 Solid Oxide Fuel Cell (SOFC)

:::fig Solid oxide fuel cell
type: draw
size: 460 137.6
poly 96 32.6 140 32.6 140 102.6 96 102.6 thin fill=pink
poly 140 32.6 180 32.6 180 102.6 140 102.6 thin fill=cream
poly 180 32.6 224 32.6 224 102.6 180 102.6 thin fill=blue
circle 104.0 40.6 3.2 thin fill=white
circle 188.0 40.6 3.2 thin fill=white
circle 118.0 40.6 3.2 thin fill=white
circle 202.0 40.6 3.2 thin fill=white
circle 132.0 40.6 3.2 thin fill=white
circle 216.0 40.6 3.2 thin fill=white
circle 104.0 57.6 3.2 thin fill=white
circle 188.0 57.6 3.2 thin fill=white
circle 118.0 57.6 3.2 thin fill=white
circle 202.0 57.6 3.2 thin fill=white
circle 132.0 57.6 3.2 thin fill=white
circle 216.0 57.6 3.2 thin fill=white
circle 104.0 74.6 3.2 thin fill=white
circle 188.0 74.6 3.2 thin fill=white
circle 118.0 74.6 3.2 thin fill=white
circle 202.0 74.6 3.2 thin fill=white
circle 132.0 74.6 3.2 thin fill=white
circle 216.0 74.6 3.2 thin fill=white
circle 104.0 91.6 3.2 thin fill=white
circle 188.0 91.6 3.2 thin fill=white
circle 118.0 91.6 3.2 thin fill=white
circle 202.0 91.6 3.2 thin fill=white
circle 132.0 91.6 3.2 thin fill=white
circle 216.0 91.6 3.2 thin fill=white
arrow 178 56.6 142 56.6 red
arrow 178 78.6 142 78.6 red
text 160 61 "O^{2−}" center bold size=7.2
text 160 83 "O^{2−}" center bold size=7.2
arrow 52 88.6 92 88.6 red
text 72 93 "H_{2}, CO" center size=6.8
arrow 92 46.6 52 46.6 navy
text 70 36 "H_{2}O, CO_{2}" center size=6.6
arrow 268 88.6 228 88.6 blue
text 250 93 "air (O_{2})" center size=6.8
pline 118.0 102.6 118.0 124.6 142.0 124.6 navy
pline 178.0 124.6 202.0 124.6 202.0 102.6 navy
poly 142 117.6 178 117.6 178 131.6 142 131.6 thin fill=green
text 160 122 "load" center size=6.6
arrow 122 110.6 140 110.6 red
text 148 108 "e^{−}" left size=6.8
text 118 18 "anode" center bold size=6.8
text 160 18 "electrolyte" center bold size=6.8
text 202 18 "cathode" center bold size=6.8
text 118 7 "Ni-YSZ" center size=6.4
text 160 7 "YSZ" center size=6.4
text 202 7 "LSM" center size=6.4
text 300 96 "cathode:" left bold size=6.8
text 300 86 "O_{2} + 4e^{−} gives 2O^{2−}" left size=7
text 300 68 "anode:" left bold size=6.8
text 300 58 "2H_{2} + 2O^{2−} gives 2H_{2}O + 4e^{−}" left size=7
text 300 38 "600 to 1000 °C" left size=7
:::

**Construction:**

- **Electrolyte:** a dense **solid ceramic oxide**, usually **yttria-stabilised zirconia (YSZ, ZrO_{2} with Y_{2}O_{3})**, which conducts **oxide ions (O^{2−})** at high temperature (about **600-1000 °C**).
- **Cathode (air electrode):** a porous perovskite such as **lanthanum strontium manganite (LSM)**.
- **Anode (fuel electrode):** a porous **nickel-YSZ cermet**.
- Cells are stacked with **interconnects** (ceramic or stainless steel) in planar or tubular designs.

**Working principle:**

- At the **cathode**, oxygen from air is reduced: **O_{2} + 4e^{−} → 2O^{2−}**
- The **O^{2−} ions move through the solid electrolyte** to the anode.
- At the **anode**, the fuel is oxidised: **2H_{2} + 2O^{2−} → 2H_{2}O + 4e^{−}** (with carbon monoxide: CO + O^{2−} → CO_{2} + 2e^{−})
- **Overall:** **2H_{2} + O_{2} → 2H_{2}O**. Electrons flow from the anode through the external load to the cathode.

**Applications:** stationary power generation for buildings, hospitals and **data centres**; **combined heat and power (CHP)** systems (the hot exhaust is reused, raising total efficiency to 80% or more); auxiliary power units in vehicles and ships; military and remote power. Because of the high temperature, SOFCs can use **natural gas, biogas, CO and other hydrocarbons** directly (internal reforming) and do not need expensive platinum catalysts.

**Limitations:** **high operating temperature** causes slow start-up and makes them unsuitable for frequent on-off use (portable devices, cars); thermal-expansion mismatch causes **cracking**; sealing problems; expensive heat-resistant materials; gradual degradation of electrodes.


:::note Example 5 (voltage and hydrogen of a fuel cell)
a) For H_{2} + ½O_{2} → H_{2}O, ΔG = −237 kJ/mol (25 °C). Find the voltage. b) A cell gives 100 A. How much hydrogen does it need per hour?
a) E = 237 000/(2 × 96 485) = **1.23 V**. b) n = 100 × 3600/(2 × 96 485) = 1.87 mol, mass = 1.87 × 2.016 = **3.8 g**.
:::

# 3.11 SOFC in Auxiliary Power Units (APUs)

An **auxiliary power unit** supplies electricity in a vehicle while the **main engine is off**: air conditioning, lights, computers, refrigerators.

- **Trucks:** the driver sleeps in the cabin; a 3 to 5 kW SOFC runs instead of the idling diesel engine. Up to 85 % less fuel is used for this time.
- **Aircraft:** electricity on the ground and in the air instead of a small gas turbine; the water formed can be used on board.
- **Ships, trains, military vehicles:** quiet power without exhaust smoke.

**Why SOFC?** It works with **diesel, natural gas or biogas** after a simple reforming step (CO is also a fuel for it), needs no platinum, has 50 to 60 % efficiency and its hot gas can heat the cabin. **Problem:** slow start (20 to 60 minutes) because of the high temperature.

# 3.12 Solar Photovoltaic Cell

:::fig Silicon solar cell
type: draw
size: 460 129
poly 70 17.6 250 17.6 250 25.6 70 25.6 thin fill=grey
poly 70 25.6 250 25.6 250 61.6 70 61.6 thin fill=pink
poly 70 61.6 250 61.6 250 75.6 70 75.6 thin fill=blue
poly 70 75.6 250 75.6 250 79.6 70 79.6 thin fill=lav
poly 84 79.6 92 79.6 92 86.6 84 86.6 thin fill=grey
poly 120 79.6 128 79.6 128 86.6 120 86.6 thin fill=grey
poly 156 79.6 164 79.6 164 86.6 156 86.6 thin fill=grey
poly 192 79.6 200 79.6 200 86.6 192 86.6 thin fill=grey
poly 228 79.6 236 79.6 236 86.6 228 86.6 thin fill=grey
line 70 61.6 250 61.6 dash
arrow 100 113.6 112 83.6 gold
arrow 136 113.6 148 83.6 gold
arrow 172 113.6 184 83.6 gold
arrow 208 113.6 220 83.6 gold
text 160 117 "sunlight" center size=6.8
circle 130.0 57.6 3.2 thin fill=blue
text 130 55 "−" center bold size=5.6
arrow 130 61.6 130 73.6 red
circle 146.0 57.6 3.0 thin fill=white
text 146 55 "+" center bold size=5.6
arrow 146 53.6 146 31.6 red
text 180 41 "p-type silicon" center size=6.8
text 190 66 "n-type silicon" center size=6.8
text 160 7 "back contact (Al)" center size=6.6
text 66 83 "metal grid" right size=6.6
text 66 73 "anti-reflection" right size=6.6
text 66 61 "junction" right size=6.6
pline 236.0 86.6 236.0 97.6 296.0 97.6 296.0 73.6 navy
poly 286 41.6 306 41.6 306 73.6 286 73.6 thin fill=cream
text 296 55 "load" center size=6.6
pline 296.0 41.6 296.0 21.6 250.0 21.6 navy
arrow 260 104.6 284 104.6 red
text 272 109 "electrons" center size=6.4
poly 356 79.6 444 79.6 444 95.6 356 95.6 thin fill=blue
poly 356 21.6 444 21.6 444 37.6 356 37.6 thin fill=pink
text 400 85 "conduction band" center size=6.4
text 400 27 "valence band" center size=6.4
arrow 386 37.6 386 79.6 red
text 392 56 "hν > E_{g} = 1.12 eV" left size=6.4
:::

**Construction (crystalline silicon cell):**

- A thin **n-type** silicon layer (phosphorus-doped emitter) on top of a thicker **p-type** silicon base (boron-doped), forming a **p-n junction** close to the surface.
- An **anti-reflection coating** (silicon nitride) and a textured surface to reduce reflection.
- A **front metal grid** (thin silver fingers) to collect current while letting light in, and a **back contact** (aluminium) covering the rear.
- Cells are connected in series and encapsulated (glass, EVA) to form **modules/panels**.

**Working principle:**

1. Photons with energy greater than the band gap of silicon (**1.12 eV**, i.e. λ < about 1100 nm) are absorbed and create **electron-hole pairs**.
2. The **built-in electric field** of the p-n junction separates them: electrons move to the n-side and holes to the p-side.
3. This charge separation produces a **photovoltage** (about 0.6 V per silicon cell); when an external load is connected, a **current** flows from the cell through the load.

**Applications:** rooftop and grid-scale solar power, solar water pumps, street lights, calculators and watches, satellites and space stations, and powering **remote IoT sensors**. **Limitations:** output depends on sunlight (night, clouds) so storage is needed; efficiency limited (commercial silicon about 20-24%; theoretical single-junction limit about 33%); efficiency falls at high temperature; large area needed; energy-intensive manufacture and end-of-life recycling.

:::note Example 6 (PV output)
A solar panel of area 1.6 m^{2} and efficiency 20% receives sunlight of intensity 1000 W/m^{2}. Find its power output and the energy produced in 5 hours of such sunlight.
Power = 0.20 × 1000 × 1.6 = **320 W**;  Energy = 320 W × 5 h = **1.6 kWh**
:::


**Advantages:** no fuel, no noise, no moving parts, no pollution during use; small and large systems are possible; life of 25 years and more.

# 3.13 Practice (with answers)

:::panel
1. What is the size of nanomaterials? (**1 to 100 nm**)
2. At which temperature is the TiO_{2} gel calcined? (**400 to 500 °C**)
3. Which gases does the converter remove? (**CO, hydrocarbons, NO_{x}**)
4. The radius of a particle becomes half. How does A/V change? (**it doubles**)
5. Why are nanoparticles good catalysts? (**large surface with many active sites**)
6. How does the melting point change for very small particles? (**it falls**)
7. Why does only one layer of graphene grow on copper? (**copper dissolves almost no carbon**)
8. Which gas gives the carbon in CVD? (**methane**)
9. What is the difference between SWCNT and MWCNT? (**one wall, many walls**)
10. A battery gives 2 A for 5 h. Find the capacity. (**10 A h**)
11. Which battery type is activated just before use? (**reserve battery**)
12. Which ion moves in a Li-ion battery? (**Li^{+}**)
13. What is the voltage of a Li-ion cell? (**about 3.7 V**)
14. Why does a fuel cell not need charging? (**fuel and oxygen are supplied from outside all the time**)
:::

# 3.14 Quick Revision

:::panel
**Nanomaterials:** 1 to 100 nm; 0-D, 1-D, 2-D; top-down and bottom-up.
**Sol-gel TiO_{2}:** Ti alkoxide → hydrolysis → condensation (sol) → gel → dry → calcine 400 to 500 °C.
**Catalytic converter:** TiO_{2} support with Pt, Pd, Rh: CO → CO_{2}, NO → N_{2}.
**Size effects:** A/V = 3/r, more surface atoms.
Nano catalyst: many active sites (Au 2 to 5 nm, Pt).
Conductivity: smaller in thin metals (surface scattering), very high in graphene and CNT.
Thermal: lower melting point, phonon scattering; graphene and CNT conduct heat very well.
**Graphene CVD:** Cu foil, 1000 °C, CH_{4} → C + 2H_{2}; PMMA transfer; 1000 GPa, 2630 m^{2}/g, 5000 W/m K.
**CNT:** rolled graphene; conducting network in Li-ion electrodes, Pt carrier in fuel cells, supercapacitors.
**Batteries:** primary, secondary, reserve. Capacity C = It = wnF/3600M, power density W/kg, shelf life, cycle life (to 80 %).
**Li-ion:** graphite anode, LiCoO_{2} cathode, LiPF_{6}; Li_{x}C_{6} + Li_{1−x}CoO_{2} → 6C + LiCoO_{2}; 3.7 V.
**Fuel cell:** reactants from outside; **battery:** reactants inside.
**SOFC:** Ni-YSZ | YSZ | LSM, 600 to 1000 °C; O_{2} + 4e^{−} → 2O^{2−}; 2H_{2} + 2O^{2−} → 2H_{2}O + 4e^{−}.
**APU:** electricity while the main engine is off: trucks, aircraft, ships.
**PV cell:** p-n junction, metal grid, anti-reflection layer, Al back contact; light → pair → field separates → 0.6 V.
:::

# 3.15 Important Exam Questions

:::panel
1. Describe the synthesis of TiO_{2} nanoparticles by the sol-gel method. Give its uses.
2. Describe the synthesis of graphene by the chemical vapour deposition method. Give its properties and engineering applications.
3. Explain the role of carbon nanotubes in energy devices.
4. Classify batteries. Explain capacity, power density, shelf life and cycle life.
5. Explain the construction and working of a lithium-ion battery with reactions. Give its advantages and applications.
6. What is a fuel cell? Give the differences between a fuel cell and a battery.
7. Explain the construction and working of a solid oxide fuel cell. Give its applications.
8. Explain the construction, working, advantages and limitations of a solar photovoltaic cell.
:::
