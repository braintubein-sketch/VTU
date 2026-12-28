---
code: 1BCHEE102
subject: Applied Chemistry for Emerging Electronics and Futuristic Devices
scheme: VTU 2025 Scheme
module: 5
title: Corrosion Science and E-Waste Management
syllabus: Corrosion chemistry: introduction, electrochemical theory, differential metal corrosion in electronic circuits, differential aeration corrosion: waterline and pitting corrosion. Corrosion control: galvanization, anodization, cathodic protection and impressed current method. Corrosion penetration rate: definition, importance, weight loss method, numerical problems. Metal finishing: technological importance, difference between electroplating and electroless plating, electroplating of chromium (hard and decorative), electroless plating of copper on PCBs. E-waste: sources, need of management, effects on environment and human health, extraction of gold by bioleaching.
---

# 5.1 Corrosion and its Electrochemical Theory

**Corrosion** is the slow destruction of a metal by a chemical or electrochemical reaction with its surroundings. The metal goes back to a stable compound. Examples: brown **rust** on iron (Fe_{2}O_{3}·xH_{2}O), green layer on copper (CuCO_{3}·Cu(OH)_{2}), black layer on silver (Ag_{2}S).

**Damage:** about 3 to 4 % of the income of a country is lost each year; bridges, pipes, ships and machines fail; electronic circuits stop working.

:::fig Iron below a water drop: anode in the middle, cathode at the edge
type: draw
size: 460 113
poly 30 17.6 260 17.6 260 49.6 30 49.6 thin fill=grey
poly 60 49.6 68.5 57.8 77 62.8 85.5 66.9 94 70.3 102.5 73.1 111 75.5 119.5 77.3 128 78.6 136.5 79.3 145 79.6 153.5 79.3 162 78.6 170.5 77.3 179 75.5 187.5 73.1 196 70.3 204.5 66.9 213 62.8 221.5 57.8 230 49.6 thin fill=blue
poly 122 49.6 122 49.6 125.8 47.3 129.7 45.1 133.5 43.2 137.3 41.8 141.2 40.9 145 40.6 148.8 40.9 152.7 41.8 156.5 43.2 160.3 45.1 164.2 47.3 168 49.6 thin fill=white
text 145 29 "anode: Fe gives Fe^{2+} + 2e^{−}" center bold size=6.8
arrow 120 43.6 88 43.6 red
arrow 170 43.6 202 43.6 red
text 145 59 "Fe^{2+}" center bold size=7.2
text 88 58 "OH^{−}" center bold size=7
text 202 58 "OH^{−}" center bold size=7
arrow 70 97.6 78 73.6 blue
text 70 101 "O_{2}" center size=7
arrow 220 97.6 212 73.6 blue
text 220 101 "O_{2}" center size=7
poly 117 67.6 116.9 68 116.7 68.5 116.3 68.9 115.8 69.3 115.1 69.7 114.4 70 113.5 70.3 112.5 70.5 111.4 70.7 110.3 70.9 109.2 71 108 71 106.8 71 105.7 70.9 104.6 70.7 103.5 70.5 102.5 70.3 101.6 70 100.9 69.7 100.2 69.3 99.7 68.9 99.3 68.5 99.1 68 99 67.6 99.1 67.2 99.3 66.7 99.7 66.3 100.2 65.9 100.9 65.5 101.6 65.2 102.5 64.9 103.5 64.7 104.6 64.5 105.7 64.3 106.8 64.2 108 64.2 109.2 64.2 110.3 64.3 111.4 64.5 112.5 64.7 113.5 64.9 114.4 65.2 115.1 65.5 115.8 65.9 116.3 66.3 116.7 66.7 116.9 67.2 thin fill=pink
poly 191 67.6 190.9 68 190.7 68.5 190.3 68.9 189.8 69.3 189.1 69.7 188.4 70 187.5 70.3 186.5 70.5 185.4 70.7 184.3 70.9 183.2 71 182 71 180.8 71 179.7 70.9 178.6 70.7 177.5 70.5 176.5 70.3 175.6 70 174.9 69.7 174.2 69.3 173.7 68.9 173.3 68.5 173.1 68 173 67.6 173.1 67.2 173.3 66.7 173.7 66.3 174.2 65.9 174.9 65.5 175.6 65.2 176.5 64.9 177.5 64.7 178.6 64.5 179.7 64.3 180.8 64.2 182 64.2 183.2 64.2 184.3 64.3 185.4 64.5 186.5 64.7 187.5 64.9 188.4 65.2 189.1 65.5 189.8 65.9 190.3 66.3 190.7 66.7 190.9 67.2 thin fill=pink
line 108 68.6 122 99.6 thin
dot 108.0 68.6
text 125 97 "rust" left size=6.8
text 145 7 "iron" center size=6.8
line 214 51.6 270 69.6 thin
dot 214.0 51.6
text 273 67 "cathode: O_{2} + water + e^{−} gives OH^{−}" left size=6.8
line 158 45.6 270 47.6 thin
dot 158.0 45.6
text 273 45 "small anode: iron dissolves" left size=6.8
line 188 43.6 270 29.6 thin
dot 188.0 43.6
text 273 27 "electrons flow through the metal" left size=6.8
:::

## 5.1.1 Electrochemical theory (wet corrosion)

A metal with moisture on it has many small **galvanic cells**. Different spots (impurities, stress, different amounts of oxygen) become **anodes** and **cathodes**.

**Anode (metal dissolves): M → M^{n+} + ne^{−}**, for iron **Fe → Fe^{2+} + 2e^{−}**

The electrons flow through the metal to the cathode. **Cathode reactions:**

| Medium | Reaction | Name |
|---|---|---|
| Acid, no oxygen | **2H^{+} + 2e^{−} → H_{2}** | Hydrogen evolution |
| Acid with oxygen | O_{2} + 4H^{+} + 4e^{−} → 2H_{2}O | Oxygen reduction |
| Neutral or alkaline, no oxygen | 2H_{2}O + 2e^{−} → H_{2} + 2OH^{−} | Hydrogen evolution |
| Neutral or alkaline with oxygen | **O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}** | Oxygen absorption |

**Formation of rust:** Fe^{2+} + 2OH^{−} → Fe(OH)_{2}; with more oxygen: **4Fe(OH)_{2} + O_{2} + 2H_{2}O → 4Fe(OH)_{3}**, which becomes 2Fe_{2}O_{3}·3H_{2}O (rust). With little oxygen black Fe_{3}O_{4} is formed.

**Important:** corrosion always takes place at the **anode**; rust is deposited near the **cathode**. The corrosion is fast when the **anode is small and the cathode is large**.

:::note Example 1 (metal lost by a corrosion current)
A corrosion current of 2.0 mA flows for 30 days at a spot of an iron pipe. Find the mass of iron that dissolves (M = 55.85, n = 2).
Q = 2.0 × 10^{−3} × 30 × 86 400 = 5184 C. m = QM/(nF) = 5184 × 55.85/(2 × 96 485) = **1.50 g**.
:::

# 5.2 Differential Metal Corrosion in Electronic Circuits

:::fig Corrosion in an electronic circuit
type: draw
size: 460 112
poly 20 23.6 190 23.6 190 39.6 20 39.6 thin fill=cream
poly 30 39.6 180 39.6 180 53.6 30 53.6 thin fill=pink
poly 30 53.6 96 53.6 96 58.6 30 58.6 thin fill=cream
poly 112 53.6 180 53.6 180 58.6 112 58.6 thin fill=cream
poly 96 53.6 112 53.6 108 43.6 100 43.6 thin fill=white
poly 70 58.6 74.4 65 78.8 68.8 83.1 71.9 87.5 74.3 91.9 76.2 96.2 77.5 100.6 78.3 105 78.6 109.4 78.3 113.8 77.5 118.1 76.2 122.5 74.3 126.9 71.9 131.2 68.8 135.6 65 140 58.6 thin fill=blue
line 104 46.6 116 97.6 thin
dot 104.0 46.6
text 116 100 "pore: copper dissolves" center size=6.8
line 50 56.6 42 85.6 thin
dot 50.0 56.6
text 42 88 "gold (cathode)" center size=6.8
line 130 69.6 170 85.6 thin
dot 130.0 69.6
text 173 83 "moisture" left size=6.8
text 105 29 "board" center size=6.6
text 60 44 "copper" center size=6.6
text 105 7 "contact with thin gold" center bold size=7
poly 250 23.6 440 23.6 440 37.6 250 37.6 thin fill=cream
poly 260 37.6 310 37.6 310 47.6 260 47.6 thin fill=pink
poly 380 37.6 430 37.6 430 47.6 380 47.6 thin fill=pink
pline 380.0 42.6 368.0 40.6 348.0 39.6 red
pline 380.0 42.6 365.0 43.8 346.0 43.6 red
pline 380.0 42.6 362.0 47 344.0 47.6 red
pline 380.0 42.6 359.0 50.2 342.0 51.6 red
pline 380.0 42.6 356.0 53.4 340.0 55.6 red
text 285 40 "track +" center size=6.4
text 405 40 "track −" center size=6.4
line 356 49.6 344 79.6 thin
dot 356.0 49.6
text 344 82 "metal needles (dendrites)" center size=6.8
text 345 7 "short circuit between tracks" center bold size=7
:::

**Differential metal (galvanic) corrosion** takes place when **two different metals** touch each other and both are wet. The metal with the **lower electrode potential** becomes the **anode and corrodes**. The other one is the cathode and is protected.

**Conditions:** 1. two different metals, 2. electrical contact, 3. an electrolyte (moisture with salts). The attack is stronger when the potential difference is larger, the anode is smaller and the water contains more salt.

**Examples:** steel screws in a copper sheet, steel pipe joined to a copper pipe, zinc on iron (zinc corrodes, iron is protected).

**In electronic circuits** many metals lie close together: copper tracks, tin solder, nickel and gold on contacts, aluminium wires on chips.

| Metal | Al | Ni | Sn | Cu | Ag | Au |
|---|---|---|---|---|---|---|
| E° (V) | −1.66 | −0.25 | −0.14 | +0.34 | +0.80 | +1.50 |

- **Gold on copper:** when the thin gold has a pore, the copper below it is a **small anode** with a large gold cathode: it corrodes quickly.
- **Aluminium wire on a gold pad:** aluminium corrodes when moisture enters the package.
- **Solder on copper:** tin corrodes near the joint.

**Electrolyte:** moisture from the air together with dust, sweat and rests of soldering flux (Cl^{−}). **Results:** higher contact resistance, broken tracks, metal needles (**dendrites**) that cause short circuits, noise and failure.

**Prevention:** a **nickel layer** between copper and gold, metals with similar potentials, washing off the flux, **conformal coating** (acrylic, silicone, parylene), closed housings with silica gel, vapour corrosion inhibitors.

:::note Example 2 (which pair is worse?)
Compare the emf of the pairs Cu/Au and Ni/Au with the values of the table.
Cu/Au: 1.50 − 0.34 = **1.16 V**. Ni/Au: 1.50 − (−0.25) = 1.75 V. Nickel has the higher emf, but it covers itself with a dense oxide layer (**passive**) and stops the copper atoms: this is why it is used as a barrier.
:::

# 5.3 Differential Aeration Corrosion: Waterline and Pitting

**Differential aeration corrosion** takes place when parts of **one metal** get **different amounts of oxygen**. The part with **less oxygen is the anode and corrodes**. The part with more oxygen is the cathode: O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}.

:::fig Differential aeration: waterline and pitting corrosion
type: draw
size: 460 118
poly 36 25.6 146 25.6 146 77.6 36 77.6 thin fill=blue
pline 36.0 107.6 36.0 25.6 146.0 25.6 146.0 107.6 thick
poly 31 25.6 36 25.6 36 107.6 31 107.6 thin fill=grey
poly 146 25.6 151 25.6 151 107.6 146 107.6 thin fill=grey
poly 35 55.6 40 55.6 40 71.6 35 71.6 thin fill=pink
poly 142 55.6 147 55.6 147 71.6 142 71.6 thin fill=pink
line 148 77.6 166 91.6 thin
dot 148.0 77.6
text 169 89 "waterline: much O_{2}, cathode" left size=6.8
line 145 63.6 166 67.6 thin
dot 145.0 63.6
text 169 65 "just below: little O_{2}, anode" left size=6.8
text 91 43 "water" center size=6.8
arrow 76 99.6 76 79.6 blue
arrow 106 99.6 106 79.6 blue
text 91 103 "O_{2} from the air" center size=6.6
text 91 7 "steel tank" center bold size=7
poly 290 25.6 440 25.6 440 67.6 290 67.6 thin fill=grey
poly 352 67.6 348 53.6 356 39.6 370 37.6 380 49.6 378 67.6 thin fill=white
poly 344 67.6 386 67.6 382 75.6 365 79.6 348 75.6 thin fill=cream
arrow 316 91.6 316 69.6 blue
text 316 95 "O_{2}" center size=6.8
arrow 414 91.6 414 69.6 blue
text 414 95 "O_{2}" center size=6.8
text 364 47 "Fe^{2+}" center bold size=6.6
arrow 346 45.6 324 57.6 red
arrow 382 45.6 404 57.6 red
line 366 77.6 366 103.6 thin
dot 366.0 77.6
text 366 106 "dirt" center size=6.8
text 318 31 "electrons" center size=6.4
text 365 7 "pit under dirt: small anode" center bold size=7
:::

## 5.3.1 Waterline corrosion

A steel tank is partly filled with water. Near the surface the water has much oxygen: cathode. The metal **just below the waterline** has less oxygen: anode. A narrow band **below the waterline** corrodes strongly. **Examples:** water tanks, ships, steel poles in rivers. **Prevention:** paint around the waterline, completely filled tanks, inhibitors, sacrificial anodes.

## 5.3.2 Pitting corrosion

A small spot is covered by dust, sand, scale or a drop. Below it there is little oxygen: the spot is a **small anode**, and the large clean surface around it is the cathode. The metal dissolves quickly at one place and a deep, narrow **pit** is formed. Chloride ions (sea water) destroy the protective oxide layer and help the attack. The products cover the opening, so the pit goes on growing (**autocatalytic**).

**Pitting is very dangerous:** little metal is lost, but the wall gets a hole; it is difficult to see. **Prevention:** clean and smooth surfaces, stainless steel with **molybdenum** (316), moving water, no chlorides.

| | Waterline corrosion | Pitting corrosion |
|---|---|---|
| **Place** | Band just below the water surface | Small spots under dirt or drops |
| **Anode** | Metal below the waterline | Bottom of the pit |
| **Cathode** | Metal at the waterline | Large surface around |
| **Speed** | Medium | Very fast, goes into the depth |

# 5.4 Corrosion Control

## 5.4.1 Galvanization (Hot Dipping)

:::fig Hot-dip galvanising and protection by zinc
type: draw
size: 460 107
poly 15 33.6 69 33.6 69 60.6 15 60.6 thin fill=blue
pline 11.0 72.6 14.0 70.6 14.0 32.6 70.0 32.6 70.0 70.6 73.0 72.6 navy
poly 36 40.6 48 40.6 48 88.6 36 88.6 thin fill=grey
text 42 18 "degrease" center bold size=6.8
text 42 7 "NaOH" center size=6.4
arrow 74 52.6 90 52.6 red
poly 95 33.6 149 33.6 149 60.6 95 60.6 thin fill=cream
pline 91.0 72.6 94.0 70.6 94.0 32.6 150.0 32.6 150.0 70.6 153.0 72.6 navy
poly 116 40.6 128 40.6 128 88.6 116 88.6 thin fill=grey
text 122 18 "pickle" center bold size=6.8
text 122 7 "dilute acid" center size=6.4
arrow 154 52.6 170 52.6 red
poly 175 33.6 229 33.6 229 60.6 175 60.6 thin fill=lav
pline 171.0 72.6 174.0 70.6 174.0 32.6 230.0 32.6 230.0 70.6 233.0 72.6 navy
poly 196 40.6 208 40.6 208 88.6 196 88.6 thin fill=grey
text 202 18 "flux" center bold size=6.8
text 202 7 "ZnCl_{2} + NH_{4}Cl" center size=6.4
arrow 234 52.6 250 52.6 red
poly 255 33.6 309 33.6 309 60.6 255 60.6 thin fill=pink
pline 251.0 72.6 254.0 70.6 254.0 32.6 310.0 32.6 310.0 70.6 313.0 72.6 navy
poly 276 40.6 288 40.6 288 88.6 276 88.6 thin fill=grey
text 282 18 "molten zinc" center bold size=6.8
text 282 7 "450 °C" center size=6.4
arrow 314 52.6 330 52.6 red
poly 346 36.6 442 36.6 442 60.6 346 60.6 thin fill=grey
poly 346 60.6 386 60.6 386 68.6 346 68.6 thin fill=blue
poly 404 60.6 442 60.6 442 68.6 404 68.6 thin fill=blue
text 394 46 "steel (cathode)" center size=6.6
line 366 64.6 356 92.6 thin
dot 366.0 64.6
text 356 95 "zinc: anode" center size=6.8
line 395 62.6 414 86.6 thin
dot 395.0 62.6
text 414 89 "scratch" center size=6.8
text 394 18 "scratch is protected" center bold size=6.8
:::

**Galvanisation** is the coating of **iron or steel with a layer of zinc**. In **hot-dip galvanising**:

1. The article is **degreased** and **pickled** in dilute H_{2}SO_{4} or HCl to remove rust and scale, then washed.
2. It is dipped in a **flux** (ZnCl_{2} + NH_{4}Cl) to clean the surface and help zinc wet it.
3. It is **dipped in molten zinc** at about **430-450 °C**; zinc reacts with iron forming iron-zinc alloy layers covered with pure zinc.
4. Excess zinc is removed and the article is cooled.

**Protection:** zinc protects iron as a **barrier** and also **sacrificially**: zinc (E° = −0.76 V) is more active than iron (E° = −0.44 V), so even if the coating is scratched, **zinc corrodes in preference** and the exposed iron remains the cathode. **Uses:** roofing sheets, buckets, wires, pipes, nails, electricity transmission towers, car bodies. (Galvanised containers are not used for acidic foods, since zinc dissolves to form poisonous salts.)

## 5.4.2 Anodization of Aluminium

:::fig Anodising cell and the oxide layer
type: draw
size: 460 130
poly 31 22.6 139 22.6 139 67.6 31 67.6 thin fill=blue
pline 27.0 85.6 30.0 83.6 30.0 21.6 140.0 21.6 140.0 83.6 143.0 85.6 navy
poly 52 31.6 64 31.6 64 93.6 52 93.6 thin fill=grey
poly 107 31.6 117 31.6 117 93.6 107 93.6 thin fill=white
pline 58.0 93.6 58.0 113.6 80.0 113.6 navy
pline 112.0 93.6 112.0 113.6 90.0 113.6 navy
line 82.5 105.6 82.5 121.6 navy
line 87.5 109.1 87.5 118.1 thick
text 74 118 "+" center bold size=7.4
text 96 118 "−" center bold size=7.4
text 44 98 "Al article" right size=6.6
text 126 98 "Pb or steel" left size=6.6
text 85 7 "dilute H_{2}SO_{4}" center size=6.8
circle 102.0 55.6 1.8 thin fill=white
circle 122.0 55.6 1.8 thin fill=white
circle 106.0 51.6 1.8 thin fill=white
line 122 51.6 150 57.6 thin
dot 122.0 51.6
text 153 55 "H_{2}" left size=6.8
poly 250 25.6 400 25.6 400 47.6 250 47.6 thin fill=grey
poly 250 47.6 400 47.6 400 53.6 250 53.6 thin fill=lav
poly 252 53.6 267 53.6 267 91.6 252 91.6 thin fill=lav
poly 273.5 53.6 288.5 53.6 288.5 91.6 273.5 91.6 thin fill=lav
poly 295 53.6 310 53.6 310 91.6 295 91.6 thin fill=lav
poly 316.5 53.6 331.5 53.6 331.5 91.6 316.5 91.6 thin fill=lav
poly 338 53.6 353 53.6 353 91.6 338 91.6 thin fill=lav
poly 359.5 53.6 374.5 53.6 374.5 91.6 359.5 91.6 thin fill=lav
poly 381 53.6 396 53.6 396 91.6 381 91.6 thin fill=lav
text 325 34 "aluminium" center size=6.8
line 396 50.6 414 45.6 thin
dot 396.0 50.6
text 417 43 "dense layer" left size=6.8
line 390 75.6 414 77.6 thin
dot 390.0 75.6
text 417 75 "porous Al_{2}O_{3}" left size=6.8
line 290.5 87.6 302 105.6 thin
dot 290.5 87.6
text 305 103 "pores: colour, then sealed in hot water" left size=6.8
text 325 7 "oxide layer" center bold size=7
:::

**Anodisation** is the **electrolytic oxidation** of aluminium (and also Ti, Mg) to form a thick, hard, protective **oxide layer**:

1. The cleaned aluminium article is made the **anode** in an electrolytic bath of **dilute sulphuric acid** (or chromic or oxalic acid); lead or stainless steel is the cathode.
2. A DC voltage (about 10-20 V) is applied. At the anode, the aluminium is oxidised: **2Al + 3H_{2}O → Al_{2}O_{3} + 6H^{+} + 6e^{−}**; hydrogen is evolved at the cathode.
3. A **porous Al_{2}O_{3} layer** (several micrometres thick) grows on the surface. It can be **dyed** in attractive colours.
4. The pores are **sealed** by boiling in water (forming hydrated oxide), giving excellent corrosion and wear resistance.

**Uses:** aircraft and automobile parts, **laptop and smartphone bodies**, heat sinks for electronics, window frames, cookware, sports equipment.

## 5.4.3 Cathodic Protection and Impressed Current Method

**Cathodic protection:** the metal to be protected is made the **cathode**. No metal can dissolve at a cathode, so it does not corrode. There are two methods.

:::fig Two methods of cathodic protection
type: draw
size: 460 121
poly 12 21.6 208 21.6 208 87.6 12 87.6 thin fill=cream
poly 26 37.6 122 37.6 122 59.6 26 59.6 thin fill=grey
text 74 46 "steel pipe (cathode)" center size=6.6
poly 162 33.6 184 33.6 184 65.6 162 65.6 thin fill=pink
text 173 47 "Mg" center bold size=7.2
pline 74.0 59.6 74.0 99.6 173.0 99.6 173.0 65.6 navy
arrow 136 104.6 108 104.6 red
text 122 108 "electrons" center size=6.4
arrow 159 43.6 126 43.6 blue
text 142 33 "Mg^{2+}" center size=6.4
text 110 7 "sacrificial anode" center bold size=7
poly 238 21.6 442 21.6 442 87.6 238 87.6 thin fill=cream
poly 248 37.6 338 37.6 338 59.6 248 59.6 thin fill=grey
text 293 46 "steel pipe (cathode)" center size=6.6
poly 384 27.6 420 27.6 420 71.6 384 71.6 thin fill=grey
poly 396 31.6 408 31.6 408 65.6 396 65.6 thin fill=white
pline 293.0 59.6 293.0 105.6 330.0 105.6 navy
pline 366.0 105.6 402.0 105.6 402.0 65.6 navy
poly 330 97.6 366 97.6 366 113.6 330 113.6 thin fill=green
text 348 103 "DC" center bold size=7
text 322 109 "−" center bold size=7.6
text 374 109 "+" center bold size=7.6
line 400 39.6 388 81.6 thin
dot 400.0 39.6
text 385 79 "graphite" right size=6.8
line 416 61.6 426 95.6 thin
dot 416.0 61.6
text 426 98 "coke" center size=6.8
arrow 381 48.6 342 48.6 blue
text 361 38 "current" center size=6.4
text 340 7 "impressed current" center bold size=7
:::

**1. Sacrificial anode method:** the steel is joined by a wire to a **more active metal (Zn, Mg, Al)**. This metal is the anode and dissolves: **Mg → Mg^{2+} + 2e^{−}**. The electrons go to the steel. The block is replaced when it is used up. **Uses:** ships, underground pipes, water heaters.

**2. Impressed current method:** a **direct current** from an outer source is sent against the corrosion current.

- The **negative pole** of the DC supply is joined to the structure, the **positive pole** to an **inert anode**: graphite, high-silicon iron or platinised titanium.
- The anode lies in a bed of **coke powder, gypsum and salt**, which improves the contact with the soil.
- The supply (a transformer with rectifier, or solar cells) forces electrons into the structure. Its potential falls below about **−0.85 V** (against Cu/CuSO_{4}), and iron cannot dissolve.
- At the anode only water or chloride is oxidised: 2H_{2}O → O_{2} + 4H^{+} + 4e^{−}.

**Uses of impressed current:** long oil and water pipelines, large tanks, ships, harbour and offshore structures, bridges with steel in concrete.

| | Sacrificial anode | Impressed current |
|---|---|---|
| **Current source** | The active metal itself | Outer DC supply |
| **Anode** | Zn, Mg, Al: is used up | Graphite, Pt/Ti: lasts long |
| **Size of structure** | Small | Large, long pipelines |
| **Cost** | Low at the start, new anodes needed | Higher at the start, power needed |
| **Risk** | None | Too much current: coating comes off, hydrogen makes steel brittle |

:::note Example 3 (a pipeline and a magnesium block)
a) A pipeline of 500 m^{2} needs 10 mA/m^{2}. The circuit has a resistance of 2.0 Ω. Find the current, the voltage and the power. b) A Mg block of 8.0 kg gives 0.10 A (2200 A h/kg, half of it can be used). How long does it last?
a) I = 500 × 0.010 = **5.0 A**, V = IR = **10 V**, P = VI = **50 W**.
b) t = 8.0 × 2200 × 0.5/0.10 = 88 000 h = **10 years**.
:::

# 5.5 Corrosion Penetration Rate (CPR)

The **weight loss method** measures the speed of corrosion:

1. A clean metal piece (**coupon**) is weighed (W_{1}) and its area A is measured.
2. It is exposed to the corrosive medium for a time t.
3. The corrosion products are removed, and it is dried and weighed again (W_{2}). **W = W_{1} − W_{2}**.

**Importance of the CPR:** shows how long a part will last, helps to choose the material and the wall thickness, shows whether a protection works, plans the repairs.

The **corrosion penetration rate** is the **thickness of metal lost per unit time** due to corrosion. It is calculated from the weight loss of a sample:

**CPR = K W/(ρ A t)**

where W = weight loss, ρ = density, A = exposed area, t = exposure time, and K a constant that depends on the units:

| Units of CPR | W | ρ | A | t | K |
|---|---|---|---|---|---|
| mm/year (mm/y) | mg | g/cm^{3} | cm^{2} | hours | **87.6** |
| mils per year (mpy, 1 mil = 0.001 inch) | mg | g/cm^{3} | in^{2} | hours | **534** |

A CPR below about **0.02 mm/y** (about 1 mpy) is generally acceptable for most applications.

:::note Example 4
A steel sheet of area 400 cm^{2} is exposed to air near the ocean. After one year it has lost 375 g due to corrosion. Calculate the CPR in mm/y and mpy (density of steel 7.9 g/cm^{3}).
W = 375 g = 3.75 × 10^{5} mg;  t = 1 year = 8760 h
CPR = 87.6 × 3.75 × 10^{5}/(7.9 × 400 × 8760) = 3.285 × 10^{7}/2.768 × 10^{7} = **1.19 mm/y**
In mpy: A = 400/6.452 = 62.0 in^{2};  CPR = 534 × 3.75 × 10^{5}/(7.9 × 62.0 × 8760) = **46.7 mpy**
:::

:::note Example 5
A copper plate (density 8.96 g/cm^{3}) of area 50 cm^{2} loses 120 mg in 30 days in an industrial atmosphere. Find the CPR in mm/y.
t = 30 × 24 = 720 h
CPR = 87.6 × 120/(8.96 × 50 × 720) = 10,512/322,560 = **0.0326 mm/y**
:::

:::note Example 6 (estimating weight loss)
A zinc-coated steel sample of area 100 cm^{2} corrodes at a CPR of 0.05 mm/y (density of zinc 7.14 g/cm^{3}). Estimate its weight loss in 2 years.
W = CPR × ρ × A × t/K = 0.05 × 7.14 × 100 × (2 × 8760)/87.6 = **7140 mg ≈ 7.1 g**
:::


:::note Example 7 (life of a tank wall)
A tank wall of 8.0 mm may lose 3.0 mm before it must be replaced. Its CPR is 0.12 mm/y. How long can it be used? Which life is reached with an inhibitor that lowers the CPR to 0.02 mm/y?
3.0/0.12 = **25 years**. With the inhibitor: 3.0/0.02 = **150 years**.
:::

# 5.6 Metal Finishing and its Importance

**Metal finishing** changes the surface of a metal by covering it with another metal, a polymer or an oxide layer.

**Technological importance:** better **corrosion resistance**; **hardness and wear resistance**; attractive and bright look; **electrical and thermal conductivity**; reflection of light; good soldering; correct size of worn parts; making of printed circuits, contacts and mirrors.

**Methods:** electroplating, electroless plating, hot dipping, anodising, painting, vapour deposition.

# 5.7 Electroplating and Electroless Plating Compared

**Electroplating** covers an article with a metal by **electrolysis**: the article is the cathode. **Electroless plating** covers it by a **chemical reducing agent** on a catalytic surface, **without current**.

:::fig Electroplating and electroless plating
type: draw
size: 460 126
poly 31 26.6 125 26.6 125 67.6 31 67.6 thin fill=blue
pline 27.0 83.6 30.0 81.6 30.0 25.6 126.0 25.6 126.0 81.6 129.0 83.6 navy
poly 49.5 35.6 58.5 35.6 58.5 91.6 49.5 91.6 thin fill=pink
poly 97.5 35.6 106.5 35.6 106.5 91.6 97.5 91.6 thin fill=grey
pline 54.0 91.6 54.0 109.6 73.0 109.6 navy
pline 102.0 91.6 102.0 109.6 83.0 109.6 navy
line 75.5 101.6 75.5 117.6 navy
line 80.5 105.1 80.5 114.1 thick
text 67 114 "+" center bold size=7.4
text 90 114 "−" center bold size=7.4
arrow 62 51.6 94 51.6 red
text 78 56 "M^{n+}" center size=6.8
text 48 95 "anode" right size=6.6
text 108 95 "article" left size=6.6
text 78 7 "electroplating: with current" center bold size=7
poly 191 26.6 285 26.6 285 67.6 191 67.6 thin fill=green
pline 187.0 83.6 190.0 81.6 190.0 25.6 286.0 25.6 286.0 81.6 289.0 83.6 navy
poly 228 35.6 248 35.6 248 91.6 228 91.6 thin fill=cream
text 208 53 "M^{n+}" center size=6.8
line 269 51.6 294 67.6 thin
dot 269.0 51.6
text 297 65 "reducing agent" left size=6.8
text 238 96 "article" center size=6.6
text 238 7 "electroless: no current" center bold size=7
poly 366 71.6 386 71.6 386 91.6 366 91.6 thin fill=grey
poly 386 71.6 406 71.6 406 79.6 386 79.6 thin fill=grey
poly 406 71.6 426 71.6 426 91.6 406 91.6 thin fill=grey
poly 371 92.6 371 93.1 370.8 93.6 370.6 94.1 370.3 94.6 370 95 369.5 95.4 369 95.8 368.5 96.1 367.9 96.3 367.3 96.5 366.7 96.6 366 96.6 365.3 96.6 364.7 96.5 364.1 96.3 363.5 96.1 363 95.8 362.5 95.4 362 95 361.7 94.6 361.4 94.1 361.2 93.6 361 93.1 361 92.6 361 92.1 361.2 91.6 361.4 91.1 361.7 90.6 362 90.2 362.5 89.8 363 89.4 363.5 89.1 364.1 88.9 364.7 88.7 365.3 88.6 366 88.6 366.7 88.6 367.3 88.7 367.9 88.9 368.5 89.1 369 89.4 369.5 89.8 370 90.2 370.3 90.6 370.6 91.1 370.8 91.6 371 92.1 thin fill=pink
poly 391 92.6 391 93.1 390.8 93.6 390.6 94.1 390.3 94.6 390 95 389.5 95.4 389 95.8 388.5 96.1 387.9 96.3 387.3 96.5 386.7 96.6 386 96.6 385.3 96.6 384.7 96.5 384.1 96.3 383.5 96.1 383 95.8 382.5 95.4 382 95 381.7 94.6 381.4 94.1 381.2 93.6 381 93.1 381 92.6 381 92.1 381.2 91.6 381.4 91.1 381.7 90.6 382 90.2 382.5 89.8 383 89.4 383.5 89.1 384.1 88.9 384.7 88.7 385.3 88.6 386 88.6 386.7 88.6 387.3 88.7 387.9 88.9 388.5 89.1 389 89.4 389.5 89.8 390 90.2 390.3 90.6 390.6 91.1 390.8 91.6 391 92.1 thin fill=pink
poly 411 92.6 411 93.1 410.8 93.6 410.6 94.1 410.3 94.6 410 95 409.5 95.4 409 95.8 408.5 96.1 407.9 96.3 407.3 96.5 406.7 96.6 406 96.6 405.3 96.6 404.7 96.5 404.1 96.3 403.5 96.1 403 95.8 402.5 95.4 402 95 401.7 94.6 401.4 94.1 401.2 93.6 401 93.1 401 92.6 401 92.1 401.2 91.6 401.4 91.1 401.7 90.6 402 90.2 402.5 89.8 403 89.4 403.5 89.1 404.1 88.9 404.7 88.7 405.3 88.6 406 88.6 406.7 88.6 407.3 88.7 407.9 88.9 408.5 89.1 409 89.4 409.5 89.8 410 90.2 410.3 90.6 410.6 91.1 410.8 91.6 411 92.1 thin fill=pink
poly 431 92.6 431 93.1 430.8 93.6 430.6 94.1 430.3 94.6 430 95 429.5 95.4 429 95.8 428.5 96.1 427.9 96.3 427.3 96.5 426.7 96.6 426 96.6 425.3 96.6 424.7 96.5 424.1 96.3 423.5 96.1 423 95.8 422.5 95.4 422 95 421.7 94.6 421.4 94.1 421.2 93.6 421 93.1 421 92.6 421 92.1 421.2 91.6 421.4 91.1 421.7 90.6 422 90.2 422.5 89.8 423 89.4 423.5 89.1 424.1 88.9 424.7 88.7 425.3 88.6 426 88.6 426.7 88.6 427.3 88.7 427.9 88.9 428.5 89.1 429 89.4 429.5 89.8 430 90.2 430.3 90.6 430.6 91.1 430.8 91.6 431 92.1 thin fill=pink
poly 388 79.6 404 79.6 404 80.8 388 80.8 thin fill=pink
text 434 79 "uneven" left size=6.8
poly 366 29.6 386 29.6 386 49.6 366 49.6 thin fill=grey
poly 386 29.6 406 29.6 406 37.6 386 37.6 thin fill=grey
poly 406 29.6 426 29.6 426 49.6 406 49.6 thin fill=grey
poly 364 49.6 388 49.6 388 52.6 364 52.6 thin fill=pink
poly 404 49.6 428 49.6 428 52.6 404 52.6 thin fill=pink
poly 386 37.6 406 37.6 406 40.6 386 40.6 thin fill=pink
text 434 37 "even" left size=6.8
:::

| | Electroplating | Electroless plating |
|---|---|---|
| **Driving force** | Electric current (DC) | Reducing agent (HCHO, NaH_{2}PO_{2}) |
| **Anode** | Separate anode | Surface of the article itself |
| **Cathode** | The article | The article (after activation) |
| **Reducing agent** | Electrons of the current | Chemical in the bath |
| **Articles** | Only conductors | Also **plastics, glass, ceramics** |
| **Thickness** | More at edges, less in corners (low throwing power) | **The same everywhere**, also in holes |
| **Deposit** | Pure metal | Often with P or B: hard |
| **Speed and cost** | Fast, cheap bath | Slower, bath is more expensive |

**Reactions in general:** electroplating: M^{n+} + ne^{−} → M at the cathode. Electroless: **M^{n+} + reducing agent → M + oxidised product**.

# 5.8 Electroplating of Chromium (Decorative and Hard)

:::fig Chromium plating cell and the layers (not to scale)
type: draw
size: 460 132
poly 37 22.6 155 22.6 155 69.6 37 69.6 thin fill=cream
pline 33.0 87.6 36.0 85.6 36.0 21.6 156.0 21.6 156.0 85.6 159.0 87.6 navy
poly 59 31.6 69 31.6 69 97.6 59 97.6 thin fill=grey
poly 118 35.6 136 35.6 136 63.6 130 71.6 130 97.6 124 97.6 124 71.6 118 63.6 thin fill=white
pline 64.0 97.6 64.0 115.6 90.0 115.6 navy
pline 127.0 97.6 127.0 115.6 100.0 115.6 navy
line 92.5 107.6 92.5 123.6 navy
line 97.5 111.1 97.5 120.1 thick
text 83 120 "+" center bold size=7.4
text 107 120 "−" center bold size=7.4
line 62 79.6 32 93.6 thin
dot 62.0 79.6
text 29 91 "Pb-Sb" right size=6.8
line 128 83.6 170 95.6 thin
dot 128.0 83.6
text 173 93 "article (cathode)" left size=6.8
text 96 7 "CrO_{3} + H_{2}SO_{4}, 50 °C" center size=6.8
circle 76.0 45.6 1.8 thin fill=white
circle 74.0 57.6 1.8 thin fill=white
circle 112.0 51.6 1.8 thin fill=white
circle 110.0 41.6 1.8 thin fill=white
poly 250 29.6 308 29.6 308 51.6 250 51.6 thin fill=grey
line 306 40.6 316 40.6 thin
dot 306.0 40.6
text 319 38 "steel" left size=6.8
poly 250 51.6 308 51.6 308 60.6 250 60.6 thin fill=pink
line 306 56.1 316 56.1 thin
dot 306.0 56.1
text 319 53.5 "copper" left size=6.8
poly 250 60.6 308 60.6 308 74.6 250 74.6 thin fill=cream
line 306 67.6 316 67.6 thin
dot 306.0 67.6
text 319 65 "nickel" left size=6.8
poly 250 74.6 308 74.6 308 79.6 250 79.6 thin fill=blue
line 306 77.1 316 77.1 thin
dot 306.0 77.1
text 319 74.5 "chromium" left size=6.8
text 279 13 "decorative" center bold size=7
poly 358 29.6 416 29.6 416 51.6 358 51.6 thin fill=grey
line 414 40.6 424 40.6 thin
dot 414.0 40.6
text 427 38 "steel" left size=6.8
poly 358 51.6 416 51.6 416 77.6 358 77.6 thin fill=blue
line 414 64.6 424 64.6 thin
dot 414.0 64.6
text 427 62 "chromium" left size=6.8
text 387 13 "hard" center bold size=7
:::

| | Decorative chromium | Hard chromium |
|---|---|---|
| **Bath** | CrO_{3} 250 g/L + H_{2}SO_{4} 2.5 g/L (**100 : 1**) | The same, 100 : 1 |
| **Temperature** | 45 to 55 °C | 45 to 65 °C |
| **Current density** | 10 to 20 A/dm^{2} | 30 to 60 A/dm^{2} |
| **Current efficiency** | 10 to 15 % | 15 to 20 % |
| **Anode** | Insoluble: Pb-Sb or Pb-Sn covered with PbO_{2} | The same |
| **Layers below** | Copper and **nickel** (10 to 30 μm) | None: directly on steel |
| **Thickness** | 0.25 to 0.8 μm | 10 to 300 μm |
| **Uses** | Taps, car and bicycle parts, furniture | Piston rings, cylinders, dies, drills, shafts |

**Procedure:** the article is degreased, pickled and washed. It is made the **cathode** in the bath.

- **Cathode:** the Cr(VI) is first reduced to Cr^{3+} with the help of the SO_{4}^{2−} catalyst, and then to the metal. Overall: **CrO_{3} + 6H^{+} + 6e^{−} → Cr + 3H_{2}O**. Side reaction: 2H^{+} + 2e^{−} → H_{2}.
- **Anode:** 2H_{2}O → O_{2} + 4H^{+} + 4e^{−}, and some Cr^{3+} is oxidised back to Cr(VI) on the PbO_{2}.

**Why is no chromium anode used?** Chromium would dissolve with almost 100 % efficiency, but only 10 to 20 % is deposited. The bath would become too rich in Cr^{3+} and give black layers. So an insoluble anode is used, and CrO_{3} is added.

**Why is nickel below decorative chromium?** Thin chromium has fine cracks. Nickel protects the steel. **Safety:** Cr(VI) is very toxic and causes cancer. Good exhaust and waste-water treatment are needed; Cr(III) baths replace it.

:::note Example 8 (thickness of hard chromium)
Chromium is plated for 1 hour with 0.20 A/cm^{2} (20 A/dm^{2}) at 15 % efficiency. Find the thickness (M = 52.0, n = 6, ρ = 7.19 g/cm^{3}).
Q = 0.20 × 3600 = 720 C/cm^{2}. m = 0.15 × 720 × 52.0/(6 × 96 485) = 9.70 × 10^{−3} g/cm^{2}. Thickness = 9.70 × 10^{−3}/7.19 = 1.35 × 10^{−3} cm = **13.5 μm**.
:::

# 5.9 Electroless Plating of Copper on PCBs

A **printed circuit board (PCB)** is a plate of glass fibre and epoxy with copper tracks on both sides. The two sides are joined through **drilled holes**. The walls of the holes are plastic and do not conduct, so the first copper layer must be made **without current**.

:::fig Copper in the holes of a printed circuit board (section)
type: draw
size: 460 102
poly 12 33.6 46 33.6 46 63.6 12 63.6 thin fill=cream
poly 12 63.6 46 63.6 46 67.6 12 67.6 thin fill=pink
poly 12 29.6 46 29.6 46 33.6 12 33.6 thin fill=pink
poly 66 33.6 100 33.6 100 63.6 66 63.6 thin fill=cream
poly 66 63.6 100 63.6 100 67.6 66 67.6 thin fill=pink
poly 66 29.6 100 29.6 100 33.6 66 33.6 thin fill=pink
text 56 7 "1. drilled board" center bold size=6.8
arrow 105 48.6 119 48.6 red
poly 124 33.6 158 33.6 158 63.6 124 63.6 thin fill=cream
poly 124 63.6 158 63.6 158 67.6 124 67.6 thin fill=pink
poly 124 29.6 158 29.6 158 33.6 124 33.6 thin fill=pink
poly 178 33.6 212 33.6 212 63.6 178 63.6 thin fill=cream
poly 178 63.6 212 63.6 212 67.6 178 67.6 thin fill=pink
poly 178 29.6 212 29.6 212 33.6 178 33.6 thin fill=pink
circle 159.5 36.6 1.5 thin fill=grey
circle 176.5 36.6 1.5 thin fill=grey
circle 159.5 42.6 1.5 thin fill=grey
circle 176.5 42.6 1.5 thin fill=grey
circle 159.5 48.6 1.5 thin fill=grey
circle 176.5 48.6 1.5 thin fill=grey
circle 159.5 54.6 1.5 thin fill=grey
circle 176.5 54.6 1.5 thin fill=grey
circle 159.5 60.6 1.5 thin fill=grey
circle 176.5 60.6 1.5 thin fill=grey
text 168 7 "2. Sn, then Pd" center bold size=6.8
arrow 217 48.6 231 48.6 red
poly 236 33.6 270 33.6 270 63.6 236 63.6 thin fill=cream
poly 236 63.6 270 63.6 270 67.6 236 67.6 thin fill=pink
poly 236 29.6 270 29.6 270 33.6 236 33.6 thin fill=pink
poly 290 33.6 324 33.6 324 63.6 290 63.6 thin fill=cream
poly 290 63.6 324 63.6 324 67.6 290 67.6 thin fill=pink
poly 290 29.6 324 29.6 324 33.6 290 33.6 thin fill=pink
poly 236 67.6 270 67.6 270 69.6 236 69.6 thin fill=blue
poly 236 27.6 270 27.6 270 29.6 236 29.6 thin fill=blue
poly 290 67.6 324 67.6 324 69.6 290 69.6 thin fill=blue
poly 290 27.6 324 27.6 324 29.6 290 29.6 thin fill=blue
poly 270 27.6 273 27.6 273 69.6 270 69.6 thin fill=blue
poly 287 27.6 290 27.6 290 69.6 287 69.6 thin fill=blue
text 280 7 "3. electroless Cu" center bold size=6.8
arrow 329 48.6 343 48.6 red
poly 348 33.6 382 33.6 382 63.6 348 63.6 thin fill=cream
poly 402 33.6 436 33.6 436 63.6 402 63.6 thin fill=cream
poly 368 63.6 382 63.6 382 70.6 368 70.6 thin fill=pink
poly 368 26.6 382 26.6 382 33.6 368 33.6 thin fill=pink
poly 402 63.6 416 63.6 416 70.6 402 70.6 thin fill=pink
poly 402 26.6 416 26.6 416 33.6 402 33.6 thin fill=pink
poly 382 26.6 387 26.6 387 70.6 382 70.6 thin fill=pink
poly 397 26.6 402 26.6 402 70.6 397 70.6 thin fill=pink
text 392 7 "4. plated, etched" center bold size=6.8
line 32 65.6 34 87.6 thin
dot 32.0 65.6
text 34 90 "copper foil" center size=6.8
line 159.5 45.6 164 87.6 thin
dot 159.5 45.6
text 164 90 "Pd particles" center size=6.8
line 271.5 49.6 276 87.6 thin
dot 271.5 49.6
text 276 90 "thin copper on the wall" center size=6.8
line 384 49.6 400 87.6 thin
dot 384.0 49.6
text 400 90 "plated through-hole" center size=6.8
:::

**1. Preparation:** the board is drilled, cleaned and etched. **2. Activation:** it is dipped into **SnCl_{2}** and then into **PdCl_{2}**: Sn^{2+} + Pd^{2+} → Sn^{4+} + Pd. The small Pd particles are the **catalyst**. **3. Plating** in this bath:

| Part of the bath | Substance | Task |
|---|---|---|
| **Metal salt** | CuSO_{4}, 12 g/L | Gives Cu^{2+} |
| **Reducing agent** | Formaldehyde HCHO, 8 g/L | Gives the electrons |
| **Buffer** | NaOH and Rochelle salt | Keep the pH at **11** |
| **Complexing agent** | EDTA, 20 g/L | Keeps Cu^{2+} in solution (no Cu(OH)_{2}) |
| **Conditions** | About 25 °C | 1 to 5 μm per hour |

**Reactions:**

- Anode: 2HCHO + 4OH^{−} → 2HCOO^{−} + 2H_{2}O + H_{2} + 2e^{−}
- Cathode: Cu^{2+} + 2e^{−} → Cu
- **Overall: Cu^{2+} + 2HCHO + 4OH^{−} → Cu + 2HCOO^{−} + 2H_{2}O + H_{2}**

**4. Making the tracks:** the thin copper is made thicker by electroplating (about 25 μm). A resist covers the tracks and the holes, the rest of the copper is **etched** away, and the resist is removed. The upper and the lower side are now joined: **plated through-hole**.

**Other uses:** copper on plastics before other metals are plated, shielding of housings, antennas.

:::note Example 9 (time for the first layer)
A through-hole needs 2.5 μm electroless copper. The bath deposits 3.0 μm per hour. How long does it take? How much copper lies on 100 cm^{2} (ρ = 8.96 g/cm^{3})?
t = 2.5/3.0 h = **50 minutes**. m = 100 × 2.5 × 10^{−4} × 8.96 = **0.22 g**.
:::

# 5.10 E-Waste: Sources and Effects

## 5.10.1 Introduction and sources

**E-waste (electronic waste)** is discarded electrical and electronic equipment and its parts: computers, phones, TVs, refrigerators, batteries, cables and so on. It is the **fastest-growing waste stream** in the world: about **62 million tonnes** were generated globally in 2022, of which less than a quarter was formally collected and recycled. India is one of the largest generators.

**Sources:**

- **Households:** mobile phones, computers, TVs, refrigerators, washing machines, small appliances, chargers.
- **IT and telecom companies, offices and banks:** servers, desktops, printers, networking equipment, UPS batteries.
- **Manufacturing industries:** rejected components, scrap PCBs.
- **Healthcare:** medical equipment and devices.
- **Government and educational institutions;** imports of second-hand equipment.

## 5.10.2 Effects of e-waste on the environment and human health

| Substance | Source in e-waste | Effects |
|---|---|---|
| Lead | Solder, CRT glass, batteries | Damages nervous system, kidneys and blood; affects brain development in children |
| Mercury | Switches, old LCD backlights | Damages brain, nervous system and kidneys; bioaccumulates in fish |
| Cadmium | Ni-Cd batteries, old PCBs | Kidney damage, bone disease; carcinogenic |
| Hexavalent chromium | Anti-corrosion coatings | DNA damage, lung cancer, skin allergies |
| Brominated flame retardants (BFRs) | Plastic casings, PCBs | Hormone (endocrine) disruption; form toxic dioxins and furans when burnt |
| Beryllium | Connectors, motherboards | Lung disease (berylliosis), carcinogenic |

**Environmental effects:** informal recycling by **open burning** of cables and boards releases **dioxins, furans and heavy-metal fumes** into the air; **acid baths** used to recover metals pollute **soil, rivers and groundwater**; leaching from landfills contaminates water; plastics persist for centuries. Workers (often including children) in informal recycling suffer respiratory, skin and neurological problems.

# 5.11 Need of E-Waste Management

**Why is management needed?**

- The amount grows faster than any other waste (devices are used only 2 to 4 years).
- **Toxic substances** (Pb, Hg, Cd, Cr(VI), flame retardants) must not reach soil, water and air.
- **Valuable materials** can be won back: 1 tonne of phone boards has about 200 to 300 g of gold, much more than gold ore.
- Mining, energy and CO_{2} are saved; new jobs are created; data on old devices is destroyed safely.

**Strategy (the waste hierarchy):** **reduce** (longer-lasting, repairable designs), **reuse** and **refurbish** working devices, **recycle** materials, and only then **safe disposal** of residues. In India the **E-Waste (Management) Rules, 2022** (in force from April 2023) make producers responsible for collecting and recycling the products they sell (**extended producer responsibility, EPR**) through registered recyclers.

**Steps in formal recycling:**

1. **Collection** at authorised centres and take-back schemes.
2. **Manual dismantling and segregation:** removal of batteries, capacitors, mercury lamps and other hazardous parts; separation of PCBs, cables, plastics, metals and glass.
3. **Shredding** of the remaining material into small pieces.
4. **Physical separation:** magnets remove iron and steel; **eddy-current separators** remove aluminium and copper; air classification and density separation sort plastics and glass.
5. **Metal recovery** from PCBs and concentrates by metallurgical processes:

| Process | Principle | Merits | Demerits |
|---|---|---|---|
| Pyrometallurgy | Smelting at high temperature; metals collected in molten copper, then refined | Fast, handles mixed scrap | High energy; toxic fumes (dioxins) without good gas cleaning; plastics lost |
| Hydrometallurgy | Leaching with acids, cyanide or thiosulfate, then precipitation, solvent extraction or electrowinning | Selective, high purity, lower energy | Large volumes of chemicals and waste water |
| Biometallurgy (bioleaching) | Microorganisms dissolve metals | Eco-friendly, low cost and energy | Slow; needs controlled conditions |

# 5.12 Extraction of Gold from E-Waste by Bioleaching

**Bioleaching** uses **microorganisms** to dissolve metals from solid waste. It is a low-energy, low-chemical, eco-friendly alternative to smelting and to leaching with concentrated acids or cyanide.

**Process:**

1. **Collection and pre-processing:** PCBs are separated, dismantled, **shredded and ground** into a fine powder to increase surface area.
2. **Removal of base metals (two-step process):** the powder is first treated with **acidophilic bacteria** such as *Acidithiobacillus ferrooxidans*, which oxidise Fe^{2+} to Fe^{3+}. The Fe^{3+} dissolves copper and other base metals that would otherwise consume the leaching agent:
   **Cu + 2Fe^{3+} → Cu^{2+} + 2Fe^{2+}**   (bacteria re-oxidise Fe^{2+} to Fe^{3+})
3. **Gold leaching by cyanogenic bacteria:** the residue is mixed with a culture of **cyanide-producing bacteria** such as *Chromobacterium violaceum* or *Pseudomonas* species (pH about 9-10, about 30 °C). The bacteria produce small amounts of **biogenic cyanide** (HCN/CN^{−}), which dissolves gold as a soluble complex:
   **4Au + 8CN^{−} + O_{2} + 2H_{2}O → 4[Au(CN)_{2}]^{−} + 4OH^{−}**
4. **Recovery of gold:** gold is recovered from the solution by **adsorption on activated carbon**, by **electrowinning**, or by **cementation with zinc**:
   **2[Au(CN)_{2}]^{−} + Zn → 2Au + [Zn(CN)_{4}]^{2−}**
5. The gold is purified and refined.

:::fig Bioleaching of gold from printed circuit boards
type: steps
cols: 5
Dismantle and grind PCBs | fine powder | blue
Remove base metals | Acidithiobacillus; Fe3+ dissolves Cu | cream
Leach gold | cyanogenic bacteria; [Au(CN)2]− | green
Recover gold | carbon, electrowinning or Zn | pink
Refine | pure gold | lav
:::

**Advantages:** low energy and low cost; works at ordinary temperature and pressure; avoids toxic fumes of smelting and large amounts of concentrated chemicals; suitable for low-grade material. **Limitations:** slow (days to weeks), sensitive to conditions (pH, temperature, toxicity of the waste to bacteria), biogenic cyanide still needs careful handling.

:::note Example 10
A recycler processes 2 kg of mobile-phone PCBs containing 250 g of gold per tonne. If bioleaching recovers 80% of the gold, how much gold is obtained?
Gold present = 250 g/t × 0.002 t = 0.5 g;  recovered = 0.5 × 0.80 = **0.4 g**
(For comparison, about 400 kg of typical gold ore at 1 g/t would be needed to give the same 0.4 g.)
:::

# 5.13 Practice (with answers)

:::panel
1. Where does the metal dissolve: at the anode or at the cathode? (**anode**)
2. Write the cathode reaction in neutral water with oxygen. (**O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}**)
3. Why is a nickel layer put between copper and gold? (**it stops the copper and becomes passive**)
4. Iron and copper touch each other in water. Which one corrodes? (**iron: lower potential**)
5. Which part is the anode in waterline corrosion? (**the metal just below the waterline**)
6. Why is pitting so fast? (**small anode, large cathode**)
7. At which temperature is steel galvanised? (**about 450 °C**)
8. Why does zinc protect iron also at a scratch? (**zinc is the anode and dissolves instead of iron**)
9. Which electrode is the aluminium article in anodising? (**the anode**)
10. Which pole of the DC supply is joined to the pipeline? (**the negative pole**)
11. Name three metals used as sacrificial anodes. (**Zn, Mg, Al**)
12. What is the value of K for CPR in mm/y (W in mg, A in cm^{2}, t in h)? (**87.6**)
13. Give two technological uses of metal finishing. (**corrosion protection, hardness**)
14. Which plating method can cover plastics? (**electroless plating**)
:::

# 5.14 Quick Revision

:::panel
**Corrosion theory:** anode Fe → Fe^{2+} + 2e^{−}; cathode O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−} or 2H^{+} + 2e^{−} → H_{2}; rust Fe_{2}O_{3}·xH_{2}O.
**Circuits:** Cu below porous Au corrodes; flux and moisture; nickel barrier, conformal coating.
**Differential metal:** two metals + contact + electrolyte; lower E° = anode (Fe with Cu: Fe corrodes).
**Differential aeration:** less O_{2} = anode. Waterline: below the water surface; pitting: under dirt, small anode, deep hole.
**Galvanising:** cleaning, pickling, flux (ZnCl_{2} + NH_{4}Cl), molten zinc 450 °C; barrier and sacrificial protection.
**Anodising:** Al is the anode in dilute H_{2}SO_{4}; 2Al + 3H_{2}O → Al_{2}O_{3} + 6H^{+} + 6e^{−}; pores are dyed and sealed.
**Cathodic protection:** steel = cathode. Sacrificial: Zn, Mg, Al. Impressed current: negative pole to steel, inert graphite anode.
**CPR** = KW/(ρAt); K = 87.6 (mm/y), 534 (mpy).
**Metal finishing:** corrosion and wear resistance, look, conductivity, soldering, PCBs.
**Electroplating:** current, uneven; **electroless:** reducing agent, no current, even, also on plastics.
**Chromium plating:** CrO_{3} : H_{2}SO_{4} = 100 : 1, Pb-Sb anode, 45 to 55 °C; decorative on Ni, thin; hard on steel, thick.
**Electroless Cu:** Sn/Pd activation, CuSO_{4} + HCHO + EDTA, pH 11: Cu^{2+} + 2HCHO + 4OH^{−} → Cu + 2HCOO^{−} + 2H_{2}O + H_{2}.
**E-waste:** old devices; Pb, Hg, Cd, Cr(VI), BFR damage nerves, brain, kidneys, lungs; open burning gives dioxins.
**Management:** reduce, reuse, refurbish, recycle, safe disposal; E-Waste Rules 2022, EPR; pyro-, hydro- and biometallurgy.
**Bioleaching:** Fe^{3+} from bacteria removes Cu; cyanide from bacteria: 4Au + 8CN^{−} + O_{2} + 2H_{2}O → 4[Au(CN)_{2}]^{−} + 4OH^{−}; gold recovered with carbon or Zn.
:::

# 5.15 Important Exam Questions

:::panel
1. Define corrosion. Explain the electrochemical theory of corrosion, taking iron as an example.
2. Explain differential metal corrosion. How does it damage electronic circuits and how is it prevented?
3. Explain differential aeration corrosion with waterline and pitting corrosion as examples.
4. Explain galvanization with a figure. How does zinc protect iron?
5. Explain the anodization of aluminium with reactions and applications.
6. Explain cathodic protection by the sacrificial anode and the impressed current method. Compare the two.
7. Define corrosion penetration rate. Explain the weight loss method. Solve numericals.
8. Give the differences between electroplating and electroless plating.
9. Explain the electroplating of chromium. Compare decorative and hard chromium. Why is no chromium anode used?
10. Explain the electroless plating of copper in the preparation of a PCB with bath composition and reactions.
11. What is e-waste? Give its sources and its effects on the environment and human health.
12. Why is e-waste management necessary? Explain the steps of recycling.
13. Explain the extraction of gold from e-waste by the bioleaching method.
:::
