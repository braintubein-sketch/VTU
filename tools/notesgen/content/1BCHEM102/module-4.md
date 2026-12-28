---
code: 1BCHEM102
subject: Applied Chemistry for Advanced Metal Protection and Sustainable Energy Systems
scheme: VTU 2025 Scheme
module: 4
title: Materials for Engineering Applications
syllabus: Engineering polymers: introduction, number average and weight average molecular weight, numerical problems. Synthesis, properties and engineering applications of CPVC and PMMA. Structure-property relationship of polymers (crystallinity, strength, elasticity and chemical resistivity). Glass transition temperature, factors affecting it and its significance. Polymer composites: fibre-reinforced polymers, Kevlar: synthesis, properties and industrial applications, carbon fibre: preparation from polyacrylonitrile, properties and industrial applications. 3D printing materials: synthesis, properties and applications of polylactic acid.
---

# 4.1 Polymers

A **polymer** is a large molecule made of many small units (**monomers**). The number of units is the **degree of polymerisation** n.

| | Addition polymerisation | Condensation polymerisation |
|---|---|---|
| Monomer | Has a C=C double bond | Has two reactive groups (−OH, −COOH, −NH_{2}) |
| By-product | None | Small molecule (H_{2}O, HCl) |
| Way | Chain reaction: start, growth, end | Step by step |
| Examples | PVC, **PMMA, PVDF**, polyethylene | **Kevlar**, nylon-6,6, PET, epoxy |

**Conducting polymers** have a chain with alternating single and double bonds. After **doping** they conduct electricity: polyacetylene, **polyaniline**, polypyrrole, PEDOT.

# 4.2 Molecular Weight of Polymers

:::fig Chains of different length in a polymer
type: draw
size: 460 123
arrow 90 18.6 360 18.6 navy
arrow 90 18.6 90 106.6 navy
text 225 7 "molecular weight M_{i}" center size=6.8
text 90 111 "number of chains" center size=6.8
poly 90 18.6 90 18.6 92.5 19.2 95 20.7 97.5 23.1 100 26 102.5 29.5 105 33.3 107.5 37.3 110 41.4 112.5 45.6 115 49.8 117.5 53.9 120 57.9 122.5 61.8 125 65.4 127.5 68.9 130 72.1 132.5 75.1 135 77.9 137.5 80.4 140 82.7 142.5 84.7 145 86.4 147.5 88 150 89.3 152.5 90.3 155 91.2 157.5 91.8 160 92.3 162.5 92.5 165 92.6 167.5 92.5 170 92.3 172.5 91.9 175 91.4 177.5 90.8 180 90 182.5 89.2 185 88.3 187.5 87.2 190 86.1 192.5 85 195 83.8 197.5 82.5 200 81.2 202.5 79.9 205 78.5 207.5 77.1 210 75.7 212.5 74.2 215 72.8 217.5 71.3 220 69.9 222.5 68.4 225 67 227.5 65.6 230 64.2 232.5 62.8 235 61.4 237.5 60 240 58.7 242.5 57.3 245 56 247.5 54.8 250 53.5 252.5 52.3 255 51.1 257.5 49.9 260 48.8 262.5 47.7 265 46.6 267.5 45.5 270 44.5 272.5 43.5 275 42.6 277.5 41.6 280 40.7 282.5 39.8 285 39 287.5 38.2 290 37.4 292.5 36.6 295 35.9 297.5 35.1 300 34.5 302.5 33.8 305 33.1 307.5 32.5 310 31.9 312.5 31.4 315 30.8 317.5 30.3 320 29.8 322.5 29.3 325 28.8 327.5 28.3 330 27.9 332.5 27.5 335 27.1 337.5 26.7 340 26.3 340 18.6 thin fill=blue
line 200 18.6 200 104.6 red
text 200 108 "M_{n}" center bold size=7.4
line 237.5 18.6 237.5 104.6 gold
text 237.5 108 "M_{w}" center bold size=7.4
text 286 82 "long chains count more in M_{w}" left size=6.8
text 286 70 "PDI = M_{w}/M_{n}" left size=6.8
:::

A polymer sample contains chains of **different lengths**, so its molecular weight is an **average**.

**Number-average molecular weight** (each molecule counts equally; measured by osmometry and end-group analysis):

**M_{n} = Σ n_{i}M_{i} / Σ n_{i}**

**Weight-average molecular weight** (heavier molecules count more; measured by light scattering):

**M_{w} = Σ n_{i}M_{i}^{2} / Σ n_{i}M_{i} = Σ w_{i}M_{i} / Σ w_{i}**

where n_{i} is the number of molecules (or moles) of molecular weight M_{i} and w_{i} = n_{i}M_{i} their weight. Always **M_{w} ≥ M_{n}**. The ratio **PDI = M_{w}/M_{n}** (polydispersity index) measures the spread of chain lengths: PDI = 1 for a perfectly uniform polymer, about 1.5-2 or more for typical commercial polymers.

:::note Example 1
A polymer sample contains 100 molecules of molecular weight 10^{3}, 200 molecules of 10^{4} and 200 molecules of 10^{5}. Find M_{n}, M_{w} and PDI.
Σn_{i} = 500;  Σn_{i}M_{i} = 100(10^{3}) + 200(10^{4}) + 200(10^{5}) = 10^{5} + 2 × 10^{6} + 2 × 10^{7} = 2.21 × 10^{7}
M_{n} = 2.21 × 10^{7}/500 = **44,200**
Σn_{i}M_{i}^{2} = 100(10^{6}) + 200(10^{8}) + 200(10^{10}) = 10^{8} + 2 × 10^{10} + 2 × 10^{12} = 2.0201 × 10^{12}
M_{w} = 2.0201 × 10^{12}/2.21 × 10^{7} = **91,400**;  PDI = 91,400/44,200 = **2.07**
:::

:::note Example 2 (mole fractions)
In a sample, 20% of the molecules have molecular weight 15,000, 35% have 25,000 and 45% have 20,000. Find M_{n} and M_{w}.
M_{n} = Σx_{i}M_{i} = 0.20(15,000) + 0.35(25,000) + 0.45(20,000) = 3,000 + 8,750 + 9,000 = **20,750**
Σx_{i}M_{i}^{2} = 0.20(2.25 × 10^{8}) + 0.35(6.25 × 10^{8}) + 0.45(4 × 10^{8}) = 4.4375 × 10^{8}
M_{w} = 4.4375 × 10^{8}/20,750 = **21,386**;  PDI = 1.03 (nearly uniform)
:::

:::note Example 3 (weight fractions)
A polymer contains 30% by weight of chains of molecular weight 20,000 and 70% by weight of chains of 40,000. Find M_{w} and M_{n}.
M_{w} = Σw_{i}M_{i} = 0.3(20,000) + 0.7(40,000) = **34,000**
M_{n} = 1/Σ(w_{i}/M_{i}) = 1/(0.3/20,000 + 0.7/40,000) = 1/(3.25 × 10^{−5}) = **30,769**
:::

:::note Example 4 (from masses)
A polymer blend contains 10 g of chains of molecular weight 10,000 and 5 g of chains of molecular weight 100,000. Find M_{n}, M_{w} and PDI.
M_{w} = Σw_{i}M_{i}/Σw_{i} = (10 × 10,000 + 5 × 100,000)/15 = 6 × 10^{5}/15 = **40,000**
M_{n} = total mass/total moles = 15/(10/10,000 + 5/100,000) = 15/(1.05 × 10^{−3}) = **14,286**;  PDI = **2.8**
A small mass of very long chains raises M_{w} much more than M_{n}.
:::

# 4.3 Chlorinated Polyvinyl Chloride (CPVC)

**Synthesis:** CPVC is made by the **post-chlorination of PVC**. PVC resin, suspended in water, is treated with chlorine gas under **UV light** (free-radical chlorination); some hydrogen atoms in the chain are replaced by chlorine, raising the chlorine content from about 57% (PVC) to about **63-69%**:

**−(CH_{2}−CHCl)_{n}− + n Cl_{2} → −(CHCl−CHCl)_{n}− + n HCl**   (idealised)

**Properties:** higher glass transition temperature than PVC (about 110 °C vs about 80 °C), so it can be used with **hot water** up to about 90 °C; **flame retardant** and self-extinguishing; excellent resistance to acids, alkalis and salts; rigid, strong and a good electrical insulator; resistant to bacterial growth.

**Engineering applications:** hot- and cold-water piping, cooling-water lines (including data-centre cooling), electrical **conduits** and cable trays, fire-safe enclosures and panels, sprinkler systems, and chemical-handling equipment in electronics manufacturing.

# 4.4 Polymethyl Methacrylate (PMMA)

**Synthesis:** PMMA (acrylic, Plexiglas) is made by **free-radical addition polymerisation** of **methyl methacrylate** using an initiator such as benzoyl peroxide or AIBN at about 60-80 °C:

**n CH_{2}=C(CH_{3})COOCH_{3} → [−CH_{2}−C(CH_{3})(COOCH_{3})−]_{n}**

**Properties:** highly **transparent** (about 92% light transmission, better than glass), amorphous, lightweight (half the density of glass), shatter-resistant, good weather and UV resistance, T_{g} about 105 °C, good electrical insulator; scratches more easily than glass.

**Engineering applications:** display covers and protective screens, **light-guide plates** in LCD backlights, lenses for LEDs and cameras, **plastic optical fibres**, touch-panel covers, instrument dials, and as a **resist** in electron-beam and photo-lithography for making microchips.

# 4.5 Structure-Property Relationship of Polymers

| Property | Structural factors that increase it | Examples |
|---|---|---|
| **Crystallinity** | Linear, regular chains (no bulky side groups or branches), stereoregular (isotactic) structure, strong intermolecular forces (H-bonds), slow cooling | HDPE (linear) is more crystalline than LDPE (branched); nylon is crystalline due to H-bonding; atactic polystyrene and PMMA are amorphous and transparent |
| **Strength** | High molecular weight (more chain entanglement), strong intermolecular forces (H-bonds, dipoles), high crystallinity, cross-linking, rigid aromatic rings in the chain | Nylon-6,6 and Kevlar are very strong; cross-linked Bakelite is hard and rigid |
| **Elasticity** | Long, flexible, coiled chains; weak interchain forces; amorphous structure; use above the glass transition temperature; **light** cross-linking to prevent chains slipping | Natural rubber after vulcanisation (sulphur cross-links), elastomers, spandex |
| **Chemical resistance** | High crystallinity (solvents cannot penetrate), non-polar or inert chains, strong C-F bonds, cross-linking, absence of reactive groups; polar polymers resist non-polar solvents and vice versa ("like dissolves like") | PTFE (Teflon) resists almost all chemicals; polyethylene resists acids; polyesters are attacked by alkalis |

# 4.6 Glass Transition Temperature (T_{g})

The **glass transition temperature T_{g}** is the temperature at which the **amorphous parts** of a polymer change from **hard and glassy** to **soft and rubbery**. Below T_{g} the parts of the chains are frozen. Above T_{g} they can turn and move.

:::fig Glass transition of an amorphous polymer
type: draw
size: 460 118.1
arrow 40 21.7 210 21.7 navy
arrow 40 21.7 40 101.7 navy
text 125 10.1 "temperature" center size=6.8
text 40 106.1 "specific volume" center size=6.8
pline 44.0 39.7 112.0 51.7 200.0 91.7 red
line 112 21.7 112 97.7 dash
text 112 101.1 "T_{g}" center bold size=7.4
text 76 71.1 "glassy, hard" center size=6.8
text 168 41.1 "rubbery, soft" center size=6.8
pline 276.0 79.7 285.0 83.3 294.0 82.9 303.0 79.1 312.0 75.9 321.0 76.9 330.0 80.9 339.0 83.7 348.0 82 357.0 77.9 366.0 75.7 375.0 77.9 384.0 82.1 393.0 83.6 402.0 80.9 411.0 76.9 navy
pline 276.0 74.2 285.0 70.5 294.0 67 303.0 67.6 312.0 71.6 321.0 74.6 330.0 73.4 339.0 69.2 348.0 66.7 357.0 68.6 366.0 72.7 375.0 74.7 384.0 72.3 393.0 68.1 402.0 66.8 411.0 69.7 navy
pline 276.0 58.2 285.0 58.4 294.0 62.2 303.0 65.5 312.0 64.6 321.0 60.6 330.0 57.8 339.0 59.2 348.0 63.4 357.0 65.7 366.0 63.6 375.0 59.5 384.0 57.7 393.0 60.3 402.0 64.4 411.0 65.5 navy
text 344 89.1 "below T_{g}: chains are frozen" center bold size=6.8
pline 276.0 31.7 285.0 36.7 294.0 38.7 303.0 36.4 312.0 31.3 321.0 26.4 330.0 24.7 339.0 27.3 348.0 32.5 357.0 37.3 366.0 38.6 375.0 35.8 384.0 30.5 393.0 25.9 402.0 24.8 411.0 27.9 navy
pline 276.0 28.7 285.0 24.4 294.0 19 303.0 15.9 312.0 16.9 321.0 21.4 330.0 26.7 339.0 29.6 348.0 28.3 357.0 23.6 366.0 18.3 375.0 15.7 384.0 17.4 393.0 22.2 402.0 27.4 411.0 29.7 navy
pline 276.0 7.6 285.0 7 294.0 10.4 303.0 15.9 312.0 20 321.0 20.3 330.0 16.6 339.0 11.1 348.0 7.2 357.0 7.3 366.0 11.2 375.0 16.6 384.0 20.3 393.0 20 402.0 15.8 411.0 10.4 navy
text 344 43.1 "above T_{g}: chains can move" center bold size=6.8
:::

| Polymer | Rubber | Polyethylene | Polypropylene | PLA | PVC | Polystyrene | PMMA |
|---|---|---|---|---|---|---|---|
| T_{g} (°C) | −70 | −120 | −10 | 60 | 80 | 100 | 105 |

**Factors that affect T_{g}:**

| Factor | Effect on T_{g} | Example |
|---|---|---|
| **Flexible chain** (C-O, Si-O) | Lower | Silicone rubber −125 °C |
| **Rigid rings in the chain** | Higher | Polycarbonate 150 °C, Kevlar above 300 °C |
| **Large side groups** | Higher | Polystyrene 100 °C, polyethylene −120 °C |
| **Strong forces** (dipoles, H-bonds) | Higher | PVC 80 °C, polypropylene −10 °C |
| **Molecular weight** | Rises, then constant | From about 20 000 g/mol |
| **Cross-links** | Higher | Bakelite, epoxy |
| **Plasticiser** | Lower | Soft PVC for cables |

**Significance:** it shows the **range of use** (rubber is used above T_{g}, hard plastics below), the temperature for **moulding**, the flexibility in the cold, and the quality of curing of a resin.

:::note Example 5 (effect of a plasticiser)
PVC (T_{g} = 354 K) contains 25 % by mass of a plasticiser (T_{g} = 190 K). Use 1/T_{g} = w_{1}/T_{1} + w_{2}/T_{2}.
1/T_{g} = 0.75/354 + 0.25/190 = 3.43 × 10^{−3}. T_{g} = 291 K = **18 °C**. At room temperature this PVC is soft and is used for cables and floor covers.
:::

# 4.7 Polymer Composites: Fibre-Reinforced Polymers (FRPs)

A **composite** has two or more materials that stay separate and work together. In a **fibre-reinforced polymer (FRP)** strong fibres lie in a polymer.

:::fig Fibre-reinforced polymer and arrangement of the fibres
type: draw
size: 460 108
poly 30 23.6 180 23.6 180 77.6 30 77.6 thin fill=cream
poly 30 29.6 180 29.6 180 32.6 30 32.6 thin fill=grey
poly 30 39.6 180 39.6 180 42.6 30 42.6 thin fill=grey
poly 30 49.6 180 49.6 180 52.6 30 52.6 thin fill=grey
poly 30 59.6 180 59.6 180 62.6 30 62.6 thin fill=grey
poly 30 69.6 180 69.6 180 72.6 30 72.6 thin fill=grey
arrow 28 50.6 6 50.6 red
arrow 182 50.6 204 50.6 red
line 140 71.1 156 93.6 thin
dot 140.0 71.1
text 159 91 "fibre: carries the load" left size=6.8
line 60 45.6 48 93.6 thin
dot 60.0 45.6
text 48 96 "matrix: holds the fibres" center size=6.8
text 105 7 "load along the fibres" center bold size=6.8
poly 272 29.6 324 29.6 324 81.6 272 81.6 thin fill=cream
line 278 31.6 278 79.6 navy
line 288 31.6 288 79.6 navy
line 298 31.6 298 79.6 navy
line 308 31.6 308 79.6 navy
line 318 31.6 318 79.6 navy
text 298 15 "one direction" center size=6.6
poly 336 29.6 388 29.6 388 81.6 336 81.6 thin fill=cream
line 342 31.6 342 79.6 navy
line 352 31.6 352 79.6 navy
line 362 31.6 362 79.6 navy
line 372 31.6 372 79.6 navy
line 382 31.6 382 79.6 navy
line 338 35.6 386 35.6 navy
line 338 45.6 386 45.6 navy
line 338 55.6 386 55.6 navy
line 338 65.6 386 65.6 navy
line 338 75.6 386 75.6 navy
text 362 15 "fabric" center size=6.6
poly 400 29.6 452 29.6 452 81.6 400 81.6 thin fill=cream
line 404 37.6 416 37.6 navy
line 424.7 55.1 429.3 66.1 navy
line 414.2 43.3 405.8 51.9 navy
line 432.6 72.8 421.4 68.4 navy
line 410.2 63.6 409.8 51.6 navy
line 421.6 47.1 432.4 42.1 navy
line 405.5 63.6 414.5 71.6 navy
line 429 48.9 425 60.3 navy
line 416 41.2 404 42 navy
line 429.7 69.9 424.3 59.3 navy
line 406.1 56.2 413.9 47 navy
line 421.3 36.8 432.7 40.4 navy
line 409.4 55.6 410.6 67.6 navy
line 432.2 45.7 421.8 51.5 navy
text 426 15 "short fibres" center size=6.6
:::

- **Fibres** (glass, carbon, Kevlar): carry the load, give strength and stiffness.
- **Matrix** (epoxy, polyester, vinyl ester): holds the fibres, passes the load to them, protects them against moisture and scratches.
- **Interface:** a good bond between fibre and matrix is necessary.

| Fibre | Density (g/cm^{3}) | Strength (GPa) | Young's modulus (GPa) |
|---|---|---|---|
| **Glass (E)** | 2.55 | 2.0 to 3.5 | 72 |
| **Kevlar 49** | 1.44 | 3.6 | 130 |
| **Carbon (HS)** | 1.80 | 3.5 to 5 | 230 |
| **Steel (for comparison)** | 7.85 | 0.4 to 1 | 200 |

**Advantages:** light, strong, no corrosion, any shape, good against fatigue. **Limits:** price, difficult to recycle, weak across the fibres. **Uses:** aircraft, wind-turbine blades, boats, cars, tanks, bridges, sports goods.

:::note Example 6 (rule of mixtures)
A composite has 60 % by volume of carbon fibre (230 GPa, 1.80 g/cm^{3}) in epoxy (3.5 GPa, 1.20 g/cm^{3}). Find its modulus along the fibres, its density and the ratio modulus/density. Compare with steel.
E = 0.60 × 230 + 0.40 × 3.5 = **139 GPa**. ρ = 0.60 × 1.80 + 0.40 × 1.20 = **1.56 g/cm^{3}**. E/ρ = **89**; steel: 200/7.85 = 25. The composite is 3.5 times better.
:::

# 4.8 Kevlar

## 4.8.1 Kevlar Fibre

**Kevlar** is an aromatic polyamide (**aramid**): poly(p-phenylene terephthalamide).

**Synthesis:** condensation of **p-phenylenediamine** with **terephthaloyl chloride** in a cold solvent (N-methylpyrrolidone with CaCl_{2}, 0 to 10 °C):

**n H_{2}N−C_{6}H_{4}−NH_{2} + n ClOC−C_{6}H_{4}−COCl → [−NH−C_{6}H_{4}−NH−CO−C_{6}H_{4}−CO−]_{n} + 2n HCl**

The polymer is dissolved in **concentrated H_{2}SO_{4}**, where the stiff chains lie parallel (liquid crystal), and is spun into fibres in cold water.

:::fig Kevlar chains with hydrogen bonds (dashed)
type: draw
size: 460 108
pline 69.0 86.1 63.5 95.6 52.5 95.6 47.0 86.1 52.5 76.6 63.5 76.6 69.0 86.1 navy
line 66.4 86.7 62.8 93.1 navy
line 53.2 93.1 49.6 86.7 navy
line 54.3 78.5 61.7 78.5 navy
line 69.0 86.1 76.0 86.1 navy
text 82.0 83.5 "N" center bold size=7.2
line 87.0 86.1 95.0 86.1 navy
text 101.0 83.5 "C" center bold size=7.2
line 106.0 86.1 113.0 86.1 navy
line 82.0 81.1 82.0 78.1 navy
text 82.0 71 "H" center size=6.4
line 99.4 91.1 99.4 94.1 navy
line 102.6 91.1 102.6 94.1 navy
text 101.0 96 "O" center size=6.4
pline 135.0 86.1 129.5 95.6 118.5 95.6 113.0 86.1 118.5 76.6 129.5 76.6 135.0 86.1 navy
line 132.4 86.7 128.8 93.1 navy
line 119.2 93.1 115.6 86.7 navy
line 120.3 78.5 127.7 78.5 navy
line 135.0 86.1 142.0 86.1 navy
text 148.0 83.5 "C" center bold size=7.2
line 153.0 86.1 161.0 86.1 navy
text 167.0 83.5 "N" center bold size=7.2
line 172.0 86.1 179.0 86.1 navy
line 167.0 81.1 167.0 78.1 navy
text 167.0 71 "H" center size=6.4
line 146.4 91.1 146.4 94.1 navy
line 149.6 91.1 149.6 94.1 navy
text 148.0 96 "O" center size=6.4
pline 201.0 86.1 195.5 95.6 184.5 95.6 179.0 86.1 184.5 76.6 195.5 76.6 201.0 86.1 navy
line 198.4 86.7 194.8 93.1 navy
line 185.2 93.1 181.6 86.7 navy
line 186.3 78.5 193.7 78.5 navy
line 201.0 86.1 208.0 86.1 navy
text 214.0 83.5 "N" center bold size=7.2
line 219.0 86.1 227.0 86.1 navy
text 233.0 83.5 "C" center bold size=7.2
line 238.0 86.1 245.0 86.1 navy
line 214.0 81.1 214.0 78.1 navy
text 214.0 71 "H" center size=6.4
line 231.4 91.1 231.4 94.1 navy
line 234.6 91.1 234.6 94.1 navy
text 233.0 96 "O" center size=6.4
pline 267.0 86.1 261.5 95.6 250.5 95.6 245.0 86.1 250.5 76.6 261.5 76.6 267.0 86.1 navy
line 264.4 86.7 260.8 93.1 navy
line 251.2 93.1 247.6 86.7 navy
line 252.3 78.5 259.7 78.5 navy
pline 69.0 54.1 63.5 63.6 52.5 63.6 47.0 54.1 52.5 44.6 63.5 44.6 69.0 54.1 navy
line 66.4 54.7 62.8 61.1 navy
line 53.2 61.1 49.6 54.7 navy
line 54.3 46.5 61.7 46.5 navy
line 69.0 54.1 76.0 54.1 navy
text 82.0 51.5 "N" center bold size=7.2
line 87.0 54.1 95.0 54.1 navy
text 101.0 51.5 "C" center bold size=7.2
line 106.0 54.1 113.0 54.1 navy
line 82.0 49.1 82.0 46.1 navy
text 82.0 39 "H" center size=6.4
line 99.4 59.1 99.4 62.1 navy
line 102.6 59.1 102.6 62.1 navy
text 101.0 64 "O" center size=6.4
pline 135.0 54.1 129.5 63.6 118.5 63.6 113.0 54.1 118.5 44.6 129.5 44.6 135.0 54.1 navy
line 132.4 54.7 128.8 61.1 navy
line 119.2 61.1 115.6 54.7 navy
line 120.3 46.5 127.7 46.5 navy
line 135.0 54.1 142.0 54.1 navy
text 148.0 51.5 "C" center bold size=7.2
line 153.0 54.1 161.0 54.1 navy
text 167.0 51.5 "N" center bold size=7.2
line 172.0 54.1 179.0 54.1 navy
line 167.0 49.1 167.0 46.1 navy
text 167.0 39 "H" center size=6.4
line 146.4 59.1 146.4 62.1 navy
line 149.6 59.1 149.6 62.1 navy
text 148.0 64 "O" center size=6.4
pline 201.0 54.1 195.5 63.6 184.5 63.6 179.0 54.1 184.5 44.6 195.5 44.6 201.0 54.1 navy
line 198.4 54.7 194.8 61.1 navy
line 185.2 61.1 181.6 54.7 navy
line 186.3 46.5 193.7 46.5 navy
line 201.0 54.1 208.0 54.1 navy
text 214.0 51.5 "N" center bold size=7.2
line 219.0 54.1 227.0 54.1 navy
text 233.0 51.5 "C" center bold size=7.2
line 238.0 54.1 245.0 54.1 navy
line 214.0 49.1 214.0 46.1 navy
text 214.0 39 "H" center size=6.4
line 231.4 59.1 231.4 62.1 navy
line 234.6 59.1 234.6 62.1 navy
text 233.0 64 "O" center size=6.4
pline 267.0 54.1 261.5 63.6 250.5 63.6 245.0 54.1 250.5 44.6 261.5 44.6 267.0 54.1 navy
line 264.4 54.7 260.8 61.1 navy
line 251.2 61.1 247.6 54.7 navy
line 252.3 46.5 259.7 46.5 navy
pline 69.0 22.1 63.5 31.6 52.5 31.6 47.0 22.1 52.5 12.6 63.5 12.6 69.0 22.1 navy
line 66.4 22.7 62.8 29.1 navy
line 53.2 29.1 49.6 22.7 navy
line 54.3 14.5 61.7 14.5 navy
line 69.0 22.1 76.0 22.1 navy
text 82.0 19.5 "N" center bold size=7.2
line 87.0 22.1 95.0 22.1 navy
text 101.0 19.5 "C" center bold size=7.2
line 106.0 22.1 113.0 22.1 navy
line 82.0 17.1 82.0 14.1 navy
text 82.0 7 "H" center size=6.4
line 99.4 27.1 99.4 30.1 navy
line 102.6 27.1 102.6 30.1 navy
text 101.0 32 "O" center size=6.4
pline 135.0 22.1 129.5 31.6 118.5 31.6 113.0 22.1 118.5 12.6 129.5 12.6 135.0 22.1 navy
line 132.4 22.7 128.8 29.1 navy
line 119.2 29.1 115.6 22.7 navy
line 120.3 14.5 127.7 14.5 navy
line 135.0 22.1 142.0 22.1 navy
text 148.0 19.5 "C" center bold size=7.2
line 153.0 22.1 161.0 22.1 navy
text 167.0 19.5 "N" center bold size=7.2
line 172.0 22.1 179.0 22.1 navy
line 167.0 17.1 167.0 14.1 navy
text 167.0 7 "H" center size=6.4
line 146.4 27.1 146.4 30.1 navy
line 149.6 27.1 149.6 30.1 navy
text 148.0 32 "O" center size=6.4
pline 201.0 22.1 195.5 31.6 184.5 31.6 179.0 22.1 184.5 12.6 195.5 12.6 201.0 22.1 navy
line 198.4 22.7 194.8 29.1 navy
line 185.2 29.1 181.6 22.7 navy
line 186.3 14.5 193.7 14.5 navy
line 201.0 22.1 208.0 22.1 navy
text 214.0 19.5 "N" center bold size=7.2
line 219.0 22.1 227.0 22.1 navy
text 233.0 19.5 "C" center bold size=7.2
line 238.0 22.1 245.0 22.1 navy
line 214.0 17.1 214.0 14.1 navy
text 214.0 7 "H" center size=6.4
line 231.4 27.1 231.4 30.1 navy
line 234.6 27.1 234.6 30.1 navy
text 233.0 32 "O" center size=6.4
pline 267.0 22.1 261.5 31.6 250.5 31.6 245.0 22.1 250.5 12.6 261.5 12.6 267.0 22.1 navy
line 264.4 22.7 260.8 29.1 navy
line 251.2 29.1 247.6 22.7 navy
line 252.3 14.5 259.7 14.5 navy
text 330.0 85.5 "chains lie parallel" left size=6.8
text 330.0 73.5 "N−H of one chain and O=C of" left size=6.8
text 330.0 63.5 "the next chain attract each other:" left size=6.8
text 330.0 51.5 "hydrogen bonds" left bold size=7
text 330.0 37.5 "stiff rings + H-bonds = strong fibre" left size=6.8
line 85.0 71.1 98.0 69.1 dash
line 170.0 71.1 151.0 69.1 dash
line 217.0 71.1 230.0 69.1 dash
line 85.0 39.1 98.0 37.1 dash
line 170.0 39.1 151.0 37.1 dash
line 217.0 39.1 230.0 37.1 dash
:::

**Properties:** tensile strength about **3600 MPa** (for the same mass **5 times stronger than steel**), Young's modulus 70 to 130 GPa, density only **1.44 g/cm^{3}**, very tough, does not melt (decomposes above about 450 °C), does not burn easily, does not conduct electricity, resists most chemicals. **Limits:** weak in compression, damaged by UV light and strong acids, takes up water.

**Reason for the strength:** stiff benzene rings in the chain, all chains parallel, and many **hydrogen bonds** (C=O···H−N) between the chains.

## 4.8.2 Industrial Applications of Kevlar

- **Protection:** bullet-proof vests, helmets, cut-resistant gloves, clothes of firemen.
- **Vehicles:** tyres, brake pads, hoses, belts, body parts of aircraft and racing cars.
- **Ropes and cables:** ropes for ships and bridges, reinforcement of optical cables.
- **Construction:** sheets that strengthen old columns and beams.
- **Sports:** boats, rackets, bicycle tyres.

# 4.9 Carbon Fibre from Polyacrylonitrile (PAN)

**Carbon fibre** has more than 92 % carbon. The fibres are 5 to 10 μm thin, and the graphite layers lie along the fibre. About 90 % of it is made from **polyacrylonitrile [−CH_{2}−CH(CN)−]_{n}**.

:::fig Carbon fibre from PAN
type: draw
size: 460 101.6
poly 8 69.6 84 69.6 84 95.6 8 95.6 thin fill=white
text 46 85 "PAN fibre" center bold size=6.8
text 46 74.5 "stretched" center size=6
arrow 85 82.6 98 82.6 red
poly 99 69.6 175 69.6 175 95.6 99 95.6 thin fill=cream
text 137 85 "stabilise" center bold size=6.8
text 137 74.5 "air, 200 to 300 °C" center size=6
arrow 176 82.6 189 82.6 red
poly 190 69.6 266 69.6 266 95.6 190 95.6 thin fill=grey
text 228 85 "carbonise" center bold size=6.8
text 228 74.5 "N_{2}, 1000 to 1500 °C" center size=6
arrow 267 82.6 280 82.6 red
poly 281 69.6 357 69.6 357 95.6 281 95.6 thin fill=lav
text 319 85 "graphitise" center bold size=6.8
text 319 74.5 "Ar, 2000 to 3000 °C" center size=6
arrow 358 82.6 371 82.6 red
poly 372 69.6 448 69.6 448 95.6 372 95.6 thin fill=green
text 410 85 "sizing" center bold size=6.8
text 410 74.5 "epoxy film" center size=6
line 14 25.6 21 32.6 navy
line 21 32.6 28 25.6 navy
line 21 32.6 21 41.6 navy
text 21 44 "CN" center size=6
line 28 25.6 35 32.6 navy
line 35 32.6 42 25.6 navy
line 35 32.6 35 41.6 navy
text 35 44 "CN" center size=6
line 42 25.6 49 32.6 navy
line 49 32.6 56 25.6 navy
line 49 32.6 49 41.6 navy
text 49 44 "CN" center size=6
line 56 25.6 63 32.6 navy
line 63 32.6 70 25.6 navy
line 63 32.6 63 41.6 navy
text 63 44 "CN" center size=6
text 44 7 "chain with CN groups" center size=6.6
arrow 80 33.6 104 33.6 red
pline 120.0 39.6 113.1 35.6 113.1 27.6 120.0 23.6 126.9 27.6 126.9 35.6 120.0 39.6 navy
line 114.5 34.3 114.5 28.9 navy
pline 133.8 39.6 126.9 35.6 126.9 27.6 133.8 23.6 140.7 27.6 140.7 35.6 133.8 39.6 navy
line 139.3 28.9 139.3 34.3 navy
pline 147.6 39.6 140.7 35.6 140.7 27.6 147.6 23.6 154.5 27.6 154.5 35.6 147.6 39.6 navy
line 142.1 34.3 142.1 28.9 navy
pline 161.4 39.6 154.5 35.6 154.5 27.6 161.4 23.6 168.3 27.6 168.3 35.6 161.4 39.6 navy
line 166.9 28.9 166.9 34.3 navy
pline 175.2 39.6 168.3 35.6 168.3 27.6 175.2 23.6 182.1 27.6 182.1 35.6 175.2 39.6 navy
line 169.7 34.3 169.7 28.9 navy
pline 189.0 39.6 182.1 35.6 182.1 27.6 189.0 23.6 195.9 27.6 195.9 35.6 189.0 39.6 navy
line 194.5 28.9 194.5 34.3 navy
text 156 7 "ladder of rings" center size=6.6
arrow 214 33.6 238 33.6 red
pline 252.0 31.2 245.4 27.4 245.4 19.8 252.0 16 258.6 19.8 258.6 27.4 252.0 31.2 navy
pline 265.2 31.2 258.6 27.4 258.6 19.8 265.2 16 271.7 19.8 271.7 27.4 265.2 31.2 navy
pline 278.3 31.2 271.7 27.4 271.7 19.8 278.3 16 284.9 19.8 284.9 27.4 278.3 31.2 navy
pline 291.5 31.2 284.9 27.4 284.9 19.8 291.5 16 298.1 19.8 298.1 27.4 291.5 31.2 navy
pline 304.7 31.2 298.1 27.4 298.1 19.8 304.7 16 311.2 19.8 311.2 27.4 304.7 31.2 navy
pline 317.8 31.2 311.2 27.4 311.2 19.8 317.8 16 324.4 19.8 324.4 27.4 317.8 31.2 navy
pline 258.6 42.6 252.0 38.8 252.0 31.2 258.6 27.4 265.2 31.2 265.2 38.8 258.6 42.6 navy
pline 271.7 42.6 265.2 38.8 265.2 31.2 271.7 27.4 278.3 31.2 278.3 38.8 271.7 42.6 navy
pline 284.9 42.6 278.3 38.8 278.3 31.2 284.9 27.4 291.5 31.2 291.5 38.8 284.9 42.6 navy
pline 298.1 42.6 291.5 38.8 291.5 31.2 298.1 27.4 304.7 31.2 304.7 38.8 298.1 42.6 navy
pline 311.2 42.6 304.7 38.8 304.7 31.2 311.2 27.4 317.8 31.2 317.8 38.8 311.2 42.6 navy
pline 324.4 42.6 317.8 38.8 317.8 31.2 324.4 27.4 331.0 31.2 331.0 38.8 324.4 42.6 navy
pline 252.0 54 245.4 50.2 245.4 42.6 252.0 38.8 258.6 42.6 258.6 50.2 252.0 54 navy
pline 265.2 54 258.6 50.2 258.6 42.6 265.2 38.8 271.7 42.6 271.7 50.2 265.2 54 navy
pline 278.3 54 271.7 50.2 271.7 42.6 278.3 38.8 284.9 42.6 284.9 50.2 278.3 54 navy
pline 291.5 54 284.9 50.2 284.9 42.6 291.5 38.8 298.1 42.6 298.1 50.2 291.5 54 navy
pline 304.7 54 298.1 50.2 298.1 42.6 304.7 38.8 311.2 42.6 311.2 50.2 304.7 54 navy
pline 317.8 54 311.2 50.2 311.2 42.6 317.8 38.8 324.4 42.6 324.4 50.2 317.8 54 navy
text 286 7 "graphite layers" center size=6.6
arrow 332 33.6 350 33.6 red
line 358 21.6 448 21.6 navy
line 358 27.6 448 27.6 navy
line 358 33.6 448 33.6 navy
line 358 39.6 448 39.6 navy
line 358 45.6 448 45.6 navy
text 403 7 "layers along the fibre" center size=6.6
:::

1. **Spinning:** PAN is dissolved and pressed through fine holes into a bath. The fibres are washed and stretched, so that the chains lie parallel.
2. **Stabilisation (oxidation):** heating in **air at 200 to 300 °C** under tension for 1 to 2 hours. The CN groups join and form a **ladder of rings**, which does not melt.
3. **Carbonisation:** heating in **nitrogen at 1000 to 1500 °C**. N, H and O leave as HCN, NH_{3}, N_{2} and H_{2}O. About 50 to 55 % of the mass remains.
4. **Graphitisation** (for high stiffness): **2000 to 3000 °C in argon**. Larger and better ordered graphite layers are formed.
5. **Surface treatment and sizing:** the surface is oxidised a little and coated with epoxy, so that it bonds well.

**Properties:** strength 3.5 to 7 GPa, modulus 230 to 600 GPa, density 1.75 to 1.9 g/cm^{3}, almost no thermal expansion, conducts electricity and heat, resists chemicals and fatigue. **Limits:** brittle, expensive, burns in air above about 400 °C, causes galvanic corrosion with aluminium.

**Industrial applications:** aircraft (Boeing 787: 50 % composites), racing and electric cars, **wind-turbine blades**, hydrogen tanks (700 bar), drones, robots, strengthening of bridges, bicycles, rackets, X-ray tables.

# 4.10 Polylactic Acid (PLA)

**PLA** is a **biodegradable polyester** made from plants (maize, sugar cane).

:::fig From the plant to PLA and 3D printing
type: draw
size: 460 113.6
poly 8 59.6 78 59.6 78 89.6 8 89.6 thin fill=green
text 43 77 "maize, sugar cane" center bold size=6.4
text 43 65.5 "starch, sugar" center size=6
arrow 79 74.6 89 74.6 red
poly 90 59.6 160 59.6 160 89.6 90 89.6 thin fill=cream
text 125 77 "lactic acid" center bold size=6.4
text 125 65.5 "fermentation" center size=6
arrow 161 74.6 171 74.6 red
poly 172 59.6 242 59.6 242 89.6 172 89.6 thin fill=lav
text 207 77 "lactide" center bold size=6.4
text 207 65.5 "ring, H_{2}O leaves" center size=6
arrow 243 74.6 253 74.6 red
poly 254 59.6 324 59.6 324 89.6 254 89.6 thin fill=pink
text 289 77 "PLA" center bold size=6.4
text 289 65.5 "tin octoate, 180 °C" center size=6
text 166 35 "[ − O − CH(CH_{3}) − CO − ]_{n}" center bold size=7.8
text 166 21 "repeating unit of PLA" center size=6.6
poly 348 19.6 448 19.6 448 25.6 348 25.6 thin fill=grey
poly 372 25.6 424 25.6 424 31.6 372 31.6 thin fill=cream
poly 372 31.6 424 31.6 424 37.6 372 37.6 thin fill=cream
poly 372 37.6 424 37.6 424 43.6 372 43.6 thin fill=cream
poly 372 43.6 424 43.6 424 49.6 372 49.6 thin fill=cream
poly 372 49.6 404 49.6 404 55.6 372 55.6 thin fill=cream
poly 398 67.6 410 67.6 406 57.6 402 57.6 thin fill=grey
poly 398 67.6 410 67.6 410 81.6 398 81.6 thin fill=pink
pline 404.0 81.6 404.0 99.6 428.0 107.6 gold
line 408 75.6 422 81.6 thin
dot 408.0 75.6
text 425 79 "nozzle" left size=6.8
line 426 106.6 432 98.6 thin
dot 426.0 106.6
text 435 96 "thread" left size=6.8
text 398 7 "layer by layer" center bold size=6.8
:::

**Synthesis:**

1. **Fermentation:** starch → glucose → **lactic acid CH_{3}−CH(OH)−COOH** with lactobacillus bacteria.
2. **Condensation:** lactic acid is heated in vacuum. Water leaves, and short chains are formed. They are split to the ring molecule **lactide**, which is cleaned.
3. **Ring-opening polymerisation:** lactide is heated to about 140 to 180 °C with **tin octoate** as catalyst. Long chains are formed: **n lactide → [−O−CH(CH_{3})−CO−]_{2n}**.

(Direct condensation of lactic acid gives only short, weak chains, because the water is difficult to remove.)

**Properties:** T_{g} about **60 °C**, melts at 150 to 180 °C, density 1.24 g/cm^{3}, tensile strength 50 to 70 MPa, stiff but brittle, clear, shrinks very little, no bad smell, biocompatible; breaks down to CO_{2} and water in industrial compost (about 58 °C) in some months. **Limits:** soft above 60 °C, brittle, takes up a little water.

# 4.11 PLA in 3D Printing

**3D printing (additive manufacturing)** builds a part **layer by layer** from a computer model. In the **fused deposition method (FDM)** a PLA thread of 1.75 mm is melted at **190 to 220 °C** in a nozzle and laid down in layers of 0.1 to 0.3 mm on a plate at about 60 °C.

**Why is PLA the most used printing material?** Low printing temperature, very little shrinking (no warping), sticks well to the plate, no harmful smell, cheap, many colours, biodegradable.

**Applications:** prototypes and models, jigs and fixtures, tools for the workshop, patterns for metal casting (burns away without rest), **screws, plates and threads for surgery** that dissolve in the body, packaging, cups, toys. **Improved PLA:** with carbon fibre (stiff), wood or metal powder (look), or copolymers (tough).

| | PLA | ABS |
|---|---|---|
| **Source** | Plants | Crude oil |
| **Printing temperature** | 190 to 220 °C | 230 to 260 °C |
| **Heat resistance** | Up to 60 °C | Up to 100 °C |
| **Shrinking** | Small | Large |
| **Biodegradable** | Yes | No |

:::note Example 7 (thread for a printed part)
A printed part of PLA has a mass of 30 g (density 1.24 g/cm^{3}). How many metres of 1.75 mm thread are needed?
V = 30/1.24 = 24.2 cm^{3}. Cross-section = π(0.175)^{2}/4 = 0.02405 cm^{2}. Length = 24.2/0.02405 = 1006 cm = **10 m**.
:::

# 4.12 Practice (with answers)

:::panel
1. Which average is larger: M_{n} or M_{w}? (**M_{w}**)
2. Equal numbers of chains have M = 20 000 and 40 000. Find M_{n} and M_{w}. (**30 000 and 33 333**)
3. How is CPVC made? (**by chlorination of PVC in UV light**)
4. Which catalyst starts the polymerisation of MMA? (**benzoyl peroxide or AIBN**)
5. Which polymer is more crystalline: HDPE or LDPE? (**HDPE: its chains have no branches**)
6. Is a polymer hard or soft below T_{g}? (**hard and glassy**)
7. How does a plasticiser change T_{g}? (**it lowers it**)
8. What is the task of the matrix? (**holds and protects the fibres and passes the load to them**)
9. Which bonds join the Kevlar chains? (**hydrogen bonds**)
10. Why is PAN heated in air first? (**ring ladder is formed that does not melt**)
11. At which temperature is the fibre carbonised? (**1000 to 1500 °C in nitrogen**)
12. Which substance is PLA made from? (**lactic acid (lactide)**)
13. Which catalyst opens the lactide ring? (**tin octoate**)
14. At which temperature is PLA printed? (**190 to 220 °C**)
:::

# 4.13 Quick Revision

:::panel
**Polymers:** addition (C=C, no by-product), condensation (by-product).
**Molecular weight:** M_{n} = Σn_{i}M_{i}/Σn_{i}; M_{w} = Σn_{i}M_{i}^{2}/Σn_{i}M_{i}; PDI = M_{w}/M_{n} ≥ 1.
**CPVC:** PVC + Cl_{2} (UV); 63 to 69 % Cl; hot-water pipes, flame retardant.
**PMMA:** n CH_{2}=C(CH_{3})COOCH_{3}, peroxide; 92 % light passes; lenses, panels.
**Structure and properties:** regular chains → crystalline; H-bonds, rings → strong; coiled, slightly cross-linked → elastic; C-F bonds → resistant.
**T_{g}:** glassy → rubbery; raised by rings, side groups, H-bonds, cross-links; lowered by plasticisers and flexible chains.
**FRP:** fibres carry the load, matrix holds them; E = V_{f}E_{f} + V_{m}E_{m}.
**Kevlar:** p-phenylenediamine + terephthaloyl chloride (− HCl); hydrogen bonds; 5 times stronger than steel by mass.
**Carbon fibre:** PAN → stabilise 200 to 300 °C (air) → carbonise 1000 to 1500 °C (N_{2}) → graphitise 2000 to 3000 °C → sizing.
**PLA:** sugar → lactic acid → lactide → PLA (tin octoate); T_{g} 60 °C, biodegradable.
**3D printing:** FDM, 190 to 220 °C, little shrinking.
:::

# 4.14 Important Exam Questions

:::panel
1. Define number average and weight average molecular weight. Solve problems on M_{n}, M_{w} and PDI.
2. Describe the synthesis, properties and applications of CPVC.
3. Describe the synthesis, properties and applications of PMMA.
4. Explain the structure-property relationship of polymers: crystallinity, strength, elasticity and chemical resistivity.
5. Define glass transition temperature. Explain the factors that affect it and its significance.
6. What are fibre-reinforced polymers? Explain the functions of the fibre and the matrix.
7. Describe the synthesis, properties and applications of Kevlar.
8. Explain the preparation of carbon fibre from PAN. Give its properties and industrial applications.
9. Describe the synthesis, properties and applications of polylactic acid (PLA).
:::
