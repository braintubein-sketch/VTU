---
code: 1BCHEE102
subject: Applied Chemistry for Emerging Electronics and Futuristic Devices
scheme: VTU 2025 Scheme
module: 3
title: Functional Polymers and Hybrid Composites in Flexible Electronics
syllabus: Stretchable and wearable microelectronics: introduction, basic principle and working of lithography for micro-patterned copper deposition. Synthesis, properties and applications of PDMS and its uses in e-skin and RFID. Polymers: introduction, synthesis and conduction mechanism of polyaniline and its electronic device applications. Number average and weight average molecular weight, numerical problems. Synthesis and properties of PVDF and its applications in E-nose devices. Polymer composites: epoxy resin-magnetite composite by ultrasonication for sensors, Kevlar fibre reinforced polymer (KFRP) for smart electronic devices.
---

# 3.1 Stretchable and Wearable Microelectronics

**Stretchable electronics** can be bent, twisted and stretched (10 to 100 %) and still work. **Wearable electronics** are worn on the body: smart watches, skin patches, smart textiles.

| Part | Material |
|---|---|
| **Substrate** (carrier) | PDMS, polyimide, PET, textile |
| **Conductors** | Thin copper or gold lines in **wave form**, silver nanowires, liquid metal, conducting polymers |
| **Active parts** | Thin silicon chips, organic transistors, sensors |
| **Cover** | PDMS, parylene |

**How can stiff copper be stretched?** 1. Lines as **waves (serpentine)**: they open like a spring. 2. **Island structure:** stiff chips on small islands, joined by wave lines. 3. Very thin metal on a stretched rubber: it folds when the rubber is released.

# 3.2 Lithography for Micro-Patterned Copper Deposition

**Photolithography** copies a pattern from a **mask** to a light-sensitive layer (**photoresist**). Then copper is deposited only in the open parts. Lines of some micrometres are possible.

:::fig Lithography with a positive resist and copper deposition
type: draw
size: 460 101
poly 8 21.6 72 21.6 72 33.6 8 33.6 thin fill=grey
poly 8 33.6 72 33.6 72 37.6 8 37.6 thin fill=cream
text 40 7 "1. seed layer" center bold size=6.8
poly 84 21.6 148 21.6 148 33.6 84 33.6 thin fill=grey
poly 84 33.6 148 33.6 148 37.6 84 37.6 thin fill=cream
poly 84 37.6 148 37.6 148 53.6 84 53.6 thin fill=green
text 116 7 "2. resist" center bold size=6.8
poly 160 21.6 224 21.6 224 33.6 160 33.6 thin fill=grey
poly 160 33.6 224 33.6 224 37.6 160 37.6 thin fill=cream
poly 160 37.6 224 37.6 224 53.6 160 53.6 thin fill=green
poly 174 37.6 184 37.6 184 53.6 174 53.6 thin fill=pink
arrow 179 85.6 179 55.6 gold
poly 200 37.6 210 37.6 210 53.6 200 53.6 thin fill=pink
arrow 205 85.6 205 55.6 gold
poly 160 65.6 174 65.6 174 69.6 160 69.6 thin fill=lav
poly 184 65.6 200 65.6 200 69.6 184 69.6 thin fill=lav
poly 210 65.6 224 65.6 224 69.6 210 69.6 thin fill=lav
text 192 7 "3. UV light" center bold size=6.8
poly 236 21.6 300 21.6 300 33.6 236 33.6 thin fill=grey
poly 236 33.6 300 33.6 300 37.6 236 37.6 thin fill=cream
poly 236 37.6 250 37.6 250 53.6 236 53.6 thin fill=green
poly 260 37.6 276 37.6 276 53.6 260 53.6 thin fill=green
poly 286 37.6 300 37.6 300 53.6 286 53.6 thin fill=green
text 268 7 "4. developed" center bold size=6.8
poly 312 21.6 376 21.6 376 33.6 312 33.6 thin fill=grey
poly 312 33.6 376 33.6 376 37.6 312 37.6 thin fill=cream
poly 312 37.6 326 37.6 326 53.6 312 53.6 thin fill=green
poly 336 37.6 352 37.6 352 53.6 336 53.6 thin fill=green
poly 362 37.6 376 37.6 376 53.6 362 53.6 thin fill=green
poly 326 37.6 336 37.6 336 49.6 326 49.6 thin fill=cream
poly 352 37.6 362 37.6 362 49.6 352 49.6 thin fill=cream
text 344 7 "5. copper" center bold size=6.8
poly 388 21.6 452 21.6 452 33.6 388 33.6 thin fill=grey
poly 402 33.6 412 33.6 412 49.6 402 49.6 thin fill=cream
poly 428 33.6 438 33.6 438 49.6 428 49.6 thin fill=cream
text 420 7 "6. pattern" center bold size=6.8
text 192 89 "mask" center size=6.6
line 192 87.6 170 70.6 thin
text 346 63 "Cu^{2+} ions become Cu" center size=6.4
:::

1. **Cleaning** of the substrate, then a thin **seed layer** (10 nm Ti for adhesion, 100 nm Cu) is sputtered.
2. **Coating:** photoresist is spin coated (1 to 10 μm) and dried at about 100 °C (soft bake).
3. **Exposure:** UV light (365 nm) shines through the mask.
   - **Positive resist:** the exposed part becomes **soluble**.
   - **Negative resist:** the exposed part becomes cross-linked and **insoluble**.
4. **Development:** the soluble part is washed away. The copper seed is free in the openings.
5. **Copper deposition (electroplating):** bath of CuSO_{4} and H_{2}SO_{4}; the substrate is the cathode: **Cu^{2+} + 2e^{−} → Cu**. Copper grows only in the openings.
6. **Removing** the resist (acetone) and etching the thin seed layer. The copper pattern remains.

**Smallest line width: R = k_{1}λ/NA** (λ = wavelength, NA = numerical aperture, k_{1} about 0.3 to 0.8).

**Uses:** wave-shaped connections, antennas of RFID tags, micro-coils, electrodes of sensors, printed circuits.

:::note Example 1 (line width and copper thickness)
a) Find the smallest line for λ = 365 nm, NA = 0.50, k_{1} = 0.70. b) Copper is deposited with 20 mA/cm^{2} for 10 minutes. Find the thickness (M = 63.55, ρ = 8.96 g/cm^{3}).
a) R = 0.70 × 365/0.50 = **511 nm**.
b) Q = 0.020 × 600 = 12 C/cm^{2}. m = 12 × 63.55/(2 × 96 485) = 3.95 × 10^{−3} g/cm^{2}. Thickness = 3.95 × 10^{−3}/8.96 = 4.4 × 10^{−4} cm = **4.4 μm**.
:::

# 3.3 Polydimethylsiloxane (PDMS)

**PDMS** is a **silicone rubber**. The chain consists of Si and O atoms, and each Si carries two methyl groups: **[−Si(CH_{3})_{2}−O−]_{n}**.

**Synthesis:**

1. **Hydrolysis** of dichlorodimethylsilane: **(CH_{3})_{2}SiCl_{2} + 2H_{2}O → (CH_{3})_{2}Si(OH)_{2} + 2HCl**
2. **Condensation:** the silanol molecules join and lose water: **n(CH_{3})_{2}Si(OH)_{2} → [−Si(CH_{3})_{2}−O−]_{n} + nH_{2}O**. Ring molecules are also formed; they are opened with KOH to long chains.
3. **Curing:** the liquid polymer with vinyl groups is mixed **10 : 1** with a cross-linker (Si-H groups) and a Pt catalyst and heated at about 70 °C for 1 to 2 hours: −CH=CH_{2} + H−Si → −CH_{2}−CH_{2}−Si. A clear rubber is formed.

| Property | Value or effect |
|---|---|
| **Elastic** | Stretches 100 to 150 %; Young's modulus 1 to 3 MPa, as soft as skin |
| **Flexible Si-O chain** | T_{g} = −125 °C: soft also in the cold; stable up to about 200 °C |
| **Transparent** | From 240 to 1100 nm |
| **Insulating** | ε_{r} = 2.7; good for capacitors |
| **Hydrophobic, biocompatible** | Not harmful to the skin, lets gases pass |

:::fig PDMS in an e-skin, an RFID tag and a stretchable line
type: draw
size: 460 102
poly 20 25.6 116 25.6 116 32.6 20 32.6 thin fill=grey
poly 20 62.6 116 62.6 116 69.6 20 69.6 thin fill=grey
poly 20 32.6 116 32.6 116 37.6 20 37.6 thin fill=cream
poly 22 37.6 34 37.6 28.6 62.6 27.4 62.6 thin fill=cream
poly 38 37.6 50 37.6 44.6 62.6 43.4 62.6 thin fill=cream
poly 54 37.6 66 37.6 60.6 62.6 59.4 62.6 thin fill=cream
poly 70 37.6 82 37.6 76.6 62.6 75.4 62.6 thin fill=cream
poly 86 37.6 98 37.6 92.6 62.6 91.4 62.6 thin fill=cream
poly 102 37.6 114 37.6 108.6 62.6 107.4 62.6 thin fill=cream
text 68 7 "not pressed" center bold size=7
poly 136 25.6 232 25.6 232 32.6 136 32.6 thin fill=grey
poly 136 50.6 232 50.6 232 57.6 136 57.6 thin fill=grey
poly 136 32.6 232 32.6 232 37.6 136 37.6 thin fill=cream
poly 138 37.6 150 37.6 147 50.6 141 50.6 thin fill=cream
poly 154 37.6 166 37.6 163 50.6 157 50.6 thin fill=cream
poly 170 37.6 182 37.6 179 50.6 173 50.6 thin fill=cream
poly 186 37.6 198 37.6 195 50.6 189 50.6 thin fill=cream
poly 202 37.6 214 37.6 211 50.6 205 50.6 thin fill=cream
poly 218 37.6 230 37.6 227 50.6 221 50.6 thin fill=cream
arrow 184 79.6 184 59.6 red
text 190 71 "F" left size=7
text 184 7 "pressed: C increases" center bold size=7
line 30 65.6 40 87.6 thin
dot 30.0 65.6
text 40 90 "electrode" center size=6.8
line 84 41.6 100 87.6 thin
dot 84.0 41.6
text 100 90 "PDMS pyramids" center size=6.8
poly 262 25.6 354 25.6 354 79.6 262 79.6 thin fill=cream
poly 300 45.6 316 45.6 316 59.6 300 59.6 thin fill=blue
text 308 50 "chip" center size=5.8
pline 300.0 52.6 290.0 52.6 290.0 37.6 328.0 37.6 328.0 69.6 280.0 69.6 280.0 30.6 340.0 30.6 340.0 73.6 red
pline 316.0 52.6 322.0 52.6 red
text 308 7 "RFID tag on PDMS" center bold size=7
pline 374.0 67.6 375.0 72.1 376.0 75.4 377.0 76.6 378.0 75.4 379.0 72.1 380.0 67.6 381.0 63.1 382.0 59.8 383.0 58.6 384.0 59.8 385.0 63.1 386.0 67.6 387.0 72.1 388.0 75.4 389.0 76.6 390.0 75.4 391.0 72.1 392.0 67.6 393.0 63.1 394.0 59.8 395.0 58.6 396.0 59.8 397.0 63.1 398.0 67.6 399.0 72.1 400.0 75.4 401.0 76.6 402.0 75.4 403.0 72.1 404.0 67.6 405.0 63.1 406.0 59.8 407.0 58.6 408.0 59.8 409.0 63.1 410.0 67.6 411.0 72.1 412.0 75.4 413.0 76.6 414.0 75.4 415.0 72.1 416.0 67.6 417.0 63.1 418.0 59.8 419.0 58.6 420.0 59.8 421.0 63.1 422.0 67.6 red
text 414 80 "copper wave" center size=6.4
pline 374.0 37.6 375.5 39.6 377.0 41.1 378.5 41.6 380.0 41.1 381.5 39.6 383.0 37.6 384.5 35.6 386.0 34.1 387.5 33.6 389.0 34.1 390.5 35.6 392.0 37.6 393.5 39.6 395.0 41.1 396.5 41.6 398.0 41.1 399.5 39.6 401.0 37.6 402.5 35.6 404.0 34.1 405.5 33.6 407.0 34.1 408.5 35.6 410.0 37.6 411.5 39.6 413.0 41.1 414.5 41.6 416.0 41.1 417.5 39.6 419.0 37.6 420.5 35.6 422.0 34.1 423.5 33.6 425.0 34.1 426.5 35.6 428.0 37.6 429.5 39.6 431.0 41.1 432.5 41.6 434.0 41.1 435.5 39.6 437.0 37.6 438.5 35.6 440.0 34.1 441.5 33.6 443.0 34.1 444.5 35.6 446.0 37.6 red
text 410 21 "stretched" center size=6.4
text 410 7 "wave line" center bold size=7
:::

**Use in e-skin (electronic skin):** e-skin feels pressure, stretching and temperature like human skin. A PDMS layer with small pyramids lies between two electrodes. When it is pressed, it becomes thinner and the capacitance **C = ε_{0}ε_{r}A/d** increases. PDMS with silver nanowires or carbon nanotubes changes its resistance when it is stretched. **Uses:** artificial hands, robots, pulse measurement.

**Use in RFID:** a flexible tag has a chip and an antenna of copper or silver on PDMS. The PDMS carries and covers the antenna, so the tag can be put on skin, clothes, tyres and curved bottles. When the tag is stretched, its resonance frequency changes: a **wireless strain sensor**.

**Other uses:** micro-channels (lab on a chip), stamps for soft lithography, covers of LEDs, contact layers.

:::note Example 2 (pressure sensor of an e-skin)
A PDMS layer (ε_{r} = 2.7) of 100 μm lies between electrodes of 1.0 cm^{2}. Find the capacitance, and its change when the layer becomes 10 % thinner.
C = 8.854 × 10^{−12} × 2.7 × 10^{−4}/10^{−4} = **23.9 pF**. At 90 μm: 23.9/0.90 = 26.6 pF, an increase of **2.7 pF (11 %)**.
:::

# 3.4 Polymers

A **polymer** is a large molecule made of many small units (**monomers**). The number of units is the **degree of polymerisation** n.

| | Addition polymerisation | Condensation polymerisation |
|---|---|---|
| Monomer | Has a C=C double bond | Has two reactive groups (−OH, −COOH, −NH_{2}) |
| By-product | None | Small molecule (H_{2}O, HCl) |
| Way | Chain reaction: start, growth, end | Step by step |
| Examples | PVC, **PMMA, PVDF**, polyethylene | **Kevlar**, nylon-6,6, PET, epoxy |

**Conducting polymers** have a chain with alternating single and double bonds. After **doping** they conduct electricity: polyacetylene, **polyaniline**, polypyrrole, PEDOT.

# 3.5 Polyaniline: Synthesis and Conduction Mechanism

## 3.5.1 Synthesis of polyaniline

Polyaniline is prepared by **chemical oxidative polymerisation** of aniline:

1. Aniline is dissolved in **1 M hydrochloric acid** (which also acts as the dopant) and cooled to **0-5 °C** in an ice bath.
2. An oxidant, **ammonium persulfate (NH_{4})_{2}S_{2}O_{8}**, dissolved in 1 M HCl, is added slowly with stirring.
3. The solution turns blue and then **dark green** as polyaniline precipitates. Stirring continues for a few hours to complete polymerisation.
4. The green precipitate (**emeraldine salt**, the conducting form) is filtered, washed with dilute HCl and acetone, and dried.

Polyaniline can also be made **electrochemically** by oxidising aniline at an electrode in acid solution, giving a thin film directly on the electrode.

**Forms of polyaniline:** polyaniline exists in three oxidation states, which have different colours and conductivities:

| Form | Oxidation state | Colour | Conductivity |
|---|---|---|---|
| Leucoemeraldine | Fully reduced (all amine −NH−) | Colourless/pale yellow | Insulating |
| Emeraldine base / emeraldine salt | Half oxidised (equal amine and imine); salt when protonated | Blue (base) / **green (salt)** | Base insulating; **salt conducting** |
| Pernigraniline | Fully oxidised (all imine =N−) | Violet | Insulating |

## 3.5.2 Conduction mechanism

- The **emeraldine base** form of polyaniline (half oxidised, containing amine −NH− and imine =N− nitrogens) is an **insulator**.
- When treated with a **protonic acid** (HCl), the imine nitrogens are **protonated** (**protonic acid doping**). The positive charges rearrange to form **radical cations** called **polarons** delocalised over several rings of the chain; Cl^{−} ions act as counter-ions.
- **Polarons (and bipolarons)** are the **charge carriers**. They move along the conjugated chain and **hop** between neighbouring chains, giving conductivity up to about 1-100 S/cm.
- The process is **reversible**: treating with a base (NH_{3}) removes the protons and the polymer becomes insulating again. This acid-base switching is used in sensors.


:::fig Doping of polyaniline with acid (simplified)
type: draw
size: 460 116
pline 63.0 90.6 57.5 100.1 46.5 100.1 41.0 90.6 46.5 81.1 57.5 81.1 63.0 90.6 navy
line 60.4 91.2 56.8 97.6 navy
line 47.2 97.6 43.6 91.2 navy
line 48.3 83 55.7 83 navy
line 63 90.6 77 90.6 navy
text 83 88 "N" center bold size=7.4
line 89 90.6 103 90.6 navy
line 83 95.6 83 101.6 navy
text 83 104 "H" center size=6.8
pline 125.0 90.6 119.5 100.1 108.5 100.1 103.0 90.6 108.5 81.1 119.5 81.1 125.0 90.6 navy
line 122.4 91.2 118.8 97.6 navy
line 109.2 97.6 105.6 91.2 navy
line 110.3 83 117.7 83 navy
line 125 90.6 139 90.6 navy
text 145 88 "N" center bold size=7.4
line 151 90.6 165 90.6 navy
pline 187.0 90.6 181.5 100.1 170.5 100.1 165.0 90.6 170.5 81.1 181.5 81.1 187.0 90.6 navy
line 184.4 91.2 180.8 97.6 navy
line 171.2 97.6 167.6 91.2 navy
line 172.3 83 179.7 83 navy
line 187 90.6 201 90.6 navy
text 207 88 "N" center bold size=7.4
line 213 90.6 227 90.6 navy
line 207 95.6 207 101.6 navy
text 207 104 "H" center size=6.8
pline 249.0 90.6 243.5 100.1 232.5 100.1 227.0 90.6 232.5 81.1 243.5 81.1 249.0 90.6 navy
line 246.4 91.2 242.8 97.6 navy
line 233.2 97.6 229.6 91.2 navy
line 234.3 83 241.7 83 navy
pline 63.0 40.6 57.5 50.1 46.5 50.1 41.0 40.6 46.5 31.1 57.5 31.1 63.0 40.6 navy
line 60.4 41.2 56.8 47.6 navy
line 47.2 47.6 43.6 41.2 navy
line 48.3 33 55.7 33 navy
line 63 40.6 77 40.6 navy
text 83 38 "N" center bold size=7.4
line 89 40.6 103 40.6 navy
line 83 45.6 83 51.6 navy
text 83 54 "H" center size=6.8
pline 125.0 40.6 119.5 50.1 108.5 50.1 103.0 40.6 108.5 31.1 119.5 31.1 125.0 40.6 navy
line 122.4 41.2 118.8 47.6 navy
line 109.2 47.6 105.6 41.2 navy
line 110.3 33 117.7 33 navy
line 125 40.6 139 40.6 navy
text 145 38 "N" center bold size=7.4
line 151 40.6 165 40.6 navy
line 145 45.6 145 51.6 navy
text 145 54 "H" center size=6.8
pline 187.0 40.6 181.5 50.1 170.5 50.1 165.0 40.6 170.5 31.1 181.5 31.1 187.0 40.6 navy
line 184.4 41.2 180.8 47.6 navy
line 171.2 47.6 167.6 41.2 navy
line 172.3 33 179.7 33 navy
line 187 40.6 201 40.6 navy
text 207 38 "N" center bold size=7.4
line 213 40.6 227 40.6 navy
line 207 45.6 207 51.6 navy
text 207 54 "H" center size=6.8
pline 249.0 40.6 243.5 50.1 232.5 50.1 227.0 40.6 232.5 31.1 243.5 31.1 249.0 40.6 navy
line 246.4 41.2 242.8 47.6 navy
line 233.2 47.6 229.6 41.2 navy
line 234.3 33 241.7 33 navy
text 91 46 "+" center bold size=7.4
text 83 25 "Cl^{−}" center bold size=7
text 215 46 "+" center bold size=7.4
text 207 25 "Cl^{−}" center bold size=7
text 290 88 "emeraldine base (blue): insulator" left size=6.8
text 290 42 "emeraldine salt (green): conductor" left size=6.8
text 290 32 "positive charge moves along the chain" left size=6.8
arrow 146 72.6 146 60.6 red
text 152 64 "HCl" left size=7
arrow 60 16.6 220 16.6 red
text 140 7 "movement of the polaron" center size=6.6
:::

## 3.5.3 Applications in electronic devices

- **Sensors:** gas sensors (NH_{3}, H_{2}S), pH, humidity and biosensors.
- **Energy:** electrodes of supercapacitors and batteries, counter electrode of solar cells.
- **Displays:** electrochromic windows (the colour changes with the voltage), hole layer of OLEDs.
- **Electronics:** printed circuits, organic transistors, antistatic layers, shielding against electromagnetic waves (EMI).
- **Protection** of steel against corrosion.

# 3.6 Molecular Weight of Polymers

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

:::note Example 3
A polymer sample contains 100 molecules of molecular weight 10^{3}, 200 molecules of 10^{4} and 200 molecules of 10^{5}. Find M_{n}, M_{w} and PDI.
Σn_{i} = 500;  Σn_{i}M_{i} = 100(10^{3}) + 200(10^{4}) + 200(10^{5}) = 10^{5} + 2 × 10^{6} + 2 × 10^{7} = 2.21 × 10^{7}
M_{n} = 2.21 × 10^{7}/500 = **44,200**
Σn_{i}M_{i}^{2} = 100(10^{6}) + 200(10^{8}) + 200(10^{10}) = 10^{8} + 2 × 10^{10} + 2 × 10^{12} = 2.0201 × 10^{12}
M_{w} = 2.0201 × 10^{12}/2.21 × 10^{7} = **91,400**;  PDI = 91,400/44,200 = **2.07**
:::

:::note Example 4 (mole fractions)
In a sample, 20% of the molecules have molecular weight 15,000, 35% have 25,000 and 45% have 20,000. Find M_{n} and M_{w}.
M_{n} = Σx_{i}M_{i} = 0.20(15,000) + 0.35(25,000) + 0.45(20,000) = 3,000 + 8,750 + 9,000 = **20,750**
Σx_{i}M_{i}^{2} = 0.20(2.25 × 10^{8}) + 0.35(6.25 × 10^{8}) + 0.45(4 × 10^{8}) = 4.4375 × 10^{8}
M_{w} = 4.4375 × 10^{8}/20,750 = **21,386**;  PDI = 1.03 (nearly uniform)
:::

:::note Example 5 (weight fractions)
A polymer contains 30% by weight of chains of molecular weight 20,000 and 70% by weight of chains of 40,000. Find M_{w} and M_{n}.
M_{w} = Σw_{i}M_{i} = 0.3(20,000) + 0.7(40,000) = **34,000**
M_{n} = 1/Σ(w_{i}/M_{i}) = 1/(0.3/20,000 + 0.7/40,000) = 1/(3.25 × 10^{−5}) = **30,769**
:::

:::note Example 6 (from masses)
A polymer blend contains 10 g of chains of molecular weight 10,000 and 5 g of chains of molecular weight 100,000. Find M_{n}, M_{w} and PDI.
M_{w} = Σw_{i}M_{i}/Σw_{i} = (10 × 10,000 + 5 × 100,000)/15 = 6 × 10^{5}/15 = **40,000**
M_{n} = total mass/total moles = 15/(10/10,000 + 5/100,000) = 15/(1.05 × 10^{−3}) = **14,286**;  PDI = **2.8**
A small mass of very long chains raises M_{w} much more than M_{n}.
:::

# 3.7 Polyvinylidene Fluoride (PVDF) and the E-Nose

**Synthesis:** **free radical polymerisation** of vinylidene fluoride gas in water (suspension or emulsion) with a peroxide as starter at 10 to 130 °C and 10 to 200 bar:

**n CH_{2}=CF_{2} → [−CH_{2}−CF_{2}−]_{n}**

**Properties:**

- Half crystalline (50 to 60 %), melts at about **170 °C**, T_{g} about −35 °C, density 1.78 g/cm^{3}.
- Strong C-F bonds: resists acids, solvents, UV light and fire.
- **Large dipole** (F negative, H positive): ε_{r} = 8 to 12.
- In the **β-form** all dipoles point in the same direction: **piezoelectric, pyroelectric and ferroelectric**. The β-form is made by stretching the film 4 to 5 times and putting it into a strong electric field (poling).
- Light, flexible, easily made as film, fibre or membrane.

:::fig E-nose and the sensor film of PVDF with carbon
type: draw
size: 460 107.6
poly 8 71.6 84 71.6 84 101.6 8 101.6 thin fill=white
text 46 88 "smell" center bold size=7
text 46 77 "gas mixture" center size=6.4
arrow 85 86.6 99 86.6 red
poly 100 71.6 176 71.6 176 101.6 100 101.6 thin fill=cream
text 138 88 "sampling" center bold size=7
text 138 77 "small pump" center size=6.4
arrow 177 86.6 191 86.6 red
poly 192 71.6 268 71.6 268 101.6 192 101.6 thin fill=pink
text 230 88 "sensor array" center bold size=7
text 230 77 "PVDF films" center size=6.4
arrow 269 86.6 283 86.6 red
poly 284 71.6 360 71.6 360 101.6 284 101.6 thin fill=lav
text 322 88 "electronics" center bold size=7
text 322 77 "amplifier, A/D" center size=6.4
arrow 361 86.6 375 86.6 red
poly 376 71.6 452 71.6 452 101.6 376 101.6 thin fill=green
text 414 88 "software" center bold size=7
text 414 77 "pattern: “coffee”" center size=6.4
poly 60 21.6 160 21.6 160 45.6 60 45.6 thin fill=cream
circle 68.0 28.6 5.2 thin fill=grey
circle 68.0 39.6 5.2 thin fill=grey
circle 79.9 30.6 5.2 thin fill=grey
circle 79.9 41.6 5.2 thin fill=grey
circle 91.8 28.6 5.2 thin fill=grey
circle 91.8 39.6 5.2 thin fill=grey
circle 103.7 30.6 5.2 thin fill=grey
circle 103.7 41.6 5.2 thin fill=grey
circle 115.6 28.6 5.2 thin fill=grey
circle 115.6 39.6 5.2 thin fill=grey
circle 127.5 30.6 5.2 thin fill=grey
circle 127.5 41.6 5.2 thin fill=grey
circle 139.4 28.6 5.2 thin fill=grey
circle 139.4 39.6 5.2 thin fill=grey
circle 151.2 30.6 5.2 thin fill=grey
circle 151.2 41.6 5.2 thin fill=grey
text 110 7 "without vapour: low resistance" center bold size=6.6
poly 230 21.6 344 21.6 344 52.6 230 52.6 thin fill=cream
circle 238.0 28.6 5.2 thin fill=grey
circle 238.0 46.6 5.2 thin fill=grey
circle 251.8 28.6 5.2 thin fill=grey
circle 251.8 46.6 5.2 thin fill=grey
circle 265.6 28.6 5.2 thin fill=grey
circle 265.6 46.6 5.2 thin fill=grey
circle 279.4 28.6 5.2 thin fill=grey
circle 279.4 46.6 5.2 thin fill=grey
circle 293.1 28.6 5.2 thin fill=grey
circle 293.1 46.6 5.2 thin fill=grey
circle 306.9 28.6 5.2 thin fill=grey
circle 306.9 46.6 5.2 thin fill=grey
circle 320.7 28.6 5.2 thin fill=grey
circle 320.7 46.6 5.2 thin fill=grey
circle 334.5 28.6 5.2 thin fill=grey
circle 334.5 46.6 5.2 thin fill=grey
circle 245.0 36.6 1.8 thin fill=pink
circle 259.5 36.6 1.8 thin fill=pink
circle 274.0 36.6 1.8 thin fill=pink
circle 288.5 36.6 1.8 thin fill=pink
circle 303.0 36.6 1.8 thin fill=pink
circle 317.5 36.6 1.8 thin fill=pink
circle 332.0 36.6 1.8 thin fill=pink
text 287 7 "with vapour: film swells" center bold size=6.6
line 330 36.6 366 49.6 thin
dot 330.0 36.6
text 369 47 "vapour molecules" left size=6.8
line 338 28.6 366 29.6 thin
dot 338.0 28.6
text 369 27 "carbon particles" left size=6.8
:::

**E-nose (electronic nose):** a device that recognises smells like the human nose. **Parts:** 1. **sampling** (small pump), 2. **sensor array** (several different sensors), 3. **electronics**, 4. **pattern recognition** by software (neural network).

**Use of PVDF in the E-nose:**

- PVDF mixed with **carbon black, carbon nanotubes or polyaniline** is a sensor film. Vapour molecules enter the film, it **swells**, the conducting particles move apart and the **resistance increases**. Films with different fillers react differently: every smell gives its own pattern.
- PVDF nanofibres with metal oxides have a large surface: ppm of NH_{3}, H_{2}S, acetone and ethanol are found.
- Piezoelectric PVDF film shows the heat or mass of the gas that is taken up.

**Applications:** freshness of food, gas leaks, air quality, breath tests (acetone in diabetes), explosives.

# 3.8 Polymer Composites

A **polymer composite** has two or more parts with a clear boundary: the **matrix** (polymer: epoxy, polyester; holds and protects) and the **reinforcement or filler** (fibres, particles; gives strength or a new property).

**Advantages:** light and strong, no corrosion, properties can be designed (magnetic, conducting, heat-carrying), any shape. **Types:** particle composites, fibre composites, layer composites.

# 3.9 Epoxy Resin-Magnetite (Fe_{3}O_{4}) Composite by Ultrasonication

**Epoxy resin** is made from **bisphenol A and epichlorohydrin** (with NaOH). It has reactive epoxy rings at the ends. **Magnetite Fe_{3}O_{4}** is a black magnetic iron oxide (FeO·Fe_{2}O_{3}).

:::fig Ultrasonication spreads the magnetite particles
type: draw
size: 460 109
poly 24 13.6 116 13.6 116 43.6 24 43.6 thin fill=blue
poly 39 20.6 101 20.6 101 59.6 39 59.6 thin fill=cream
pline 35.0 79.6 38.0 77.6 38.0 19.6 102.0 19.6 102.0 77.6 105.0 79.6 navy
poly 64 41.6 76 41.6 76 101.6 64 101.6 thin fill=grey
line 76 93.6 90 99.6 thin
dot 76.0 93.6
text 93 97 "vibrating probe, 20 to 40 kHz" left size=6.8
line 112 23.6 130 23.6 thin
dot 112.0 23.6
text 133 21 "ice water" left size=6.8
circle 50.0 29.6 2.0 thin fill=grey
circle 56.0 47.6 2.0 thin fill=grey
circle 88.0 35.6 2.0 thin fill=grey
circle 92.0 51.6 2.0 thin fill=grey
circle 60.0 37.6 2.0 thin fill=grey
circle 84.0 25.6 2.0 thin fill=grey
circle 46.0 41.6 2.0 thin fill=grey
line 94 35.6 130 47.6 thin
dot 94.0 35.6
text 133 45 "epoxy + Fe_{3}O_{4}" left size=6.8
circle 230.0 53.6 5.0 thin fill=white
text 230 27 "bubble" center size=6.6
arrow 244 53.6 260 53.6 red
circle 274.0 53.6 11.0 thin fill=white
text 274 27 "grows" center size=6.6
arrow 288 53.6 304 53.6 red
circle 318.0 53.6 4.0 thin fill=white
text 318 27 "collapses" center size=6.6
arrow 325 53.6 334 53.6 red
arrow 321.5 59.7 326 67.5 red
arrow 314.5 59.7 310 67.5 red
arrow 311 53.6 302 53.6 red
arrow 314.5 47.5 310 39.7 red
arrow 321.5 47.5 326 39.7 red
text 274 7 "cavitation" center bold size=7
circle 376.0 53.6 4.0 thin fill=grey
circle 383.0 56.6 4.0 thin fill=grey
circle 379.0 61.6 4.0 thin fill=grey
circle 386.0 62.6 4.0 thin fill=grey
circle 373.0 58.6 4.0 thin fill=grey
arrow 394 55.6 410 55.6 red
circle 422.0 41.6 4.0 thin fill=grey
circle 422.0 54.6 4.0 thin fill=grey
circle 422.0 67.6 4.0 thin fill=grey
circle 435.0 41.6 4.0 thin fill=grey
circle 435.0 54.6 4.0 thin fill=grey
circle 435.0 67.6 4.0 thin fill=grey
circle 448.0 41.6 4.0 thin fill=grey
circle 448.0 54.6 4.0 thin fill=grey
circle 448.0 67.6 4.0 thin fill=grey
text 408 7 "lumps are broken" center bold size=7
:::

**Synthesis:**

1. **Fe_{3}O_{4} nanoparticles** by precipitation at about 80 °C under nitrogen: **Fe^{2+} + 2Fe^{3+} + 8OH^{−} → Fe_{3}O_{4} + 4H_{2}O**. The black powder is washed and dried (10 to 20 nm).
2. **Mixing:** 1 to 10 % of the powder is put into the epoxy resin (thinned with a little acetone).
3. **Ultrasonication:** a probe vibrates at **20 to 40 kHz** for 30 to 60 minutes. Small bubbles form and collapse (**cavitation**). They break the lumps, and the particles are spread evenly. The vessel is cooled with ice.
4. **Removing** acetone and air in vacuum.
5. **Hardener** (amine, about 10 : 1) is added. The NH_{2} groups open the epoxy rings and join the chains.
6. **Casting and curing:** 24 h at room temperature, then about 80 °C for 2 to 3 h.

**Properties:** magnetic (particles below about 20 nm are **superparamagnetic**: no magnetism without a field), stronger and harder than pure epoxy, good adhesion, stable to heat and chemicals, absorbs electromagnetic waves, higher permittivity.

**Applications in sensors:** magnetic field and position sensors, strain and pressure sensors (the magnetic property changes), proximity switches, biosensors (magnetic separation), gas and humidity sensors; also **EMI shielding**, inductors on circuit boards, magnetic actuators.

# 3.10 Kevlar Fibre Reinforced Polymer (KFRP)

**KFRP** = Kevlar fibres or fabric in a polymer matrix, usually **epoxy**.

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

**Making of KFRP:** 1. Kevlar fabric is cleaned and its surface is made rough (plasma) for better adhesion. 2. Epoxy and hardener are mixed. 3. Layers of fabric are put into a mould and wetted with the resin (**hand lay-up**) or used as prepregs. 4. Vacuum and pressure remove air. 5. Curing at 80 to 120 °C.

**Properties of KFRP:** very light and strong, takes up shocks, **electrically insulating**, **radio waves pass** (low ε_{r} about 3.5), small thermal expansion, holds its shape when bent many times.

**Applications in smart electronic devices:** back covers and hinges of phones and foldable devices, cases of laptops and drones, thin circuit boards with small thermal expansion, **covers of antennas** (5G, radar), smart textiles and straps with sensors, protection of batteries, cables for headphones and optical fibres.

:::note Example 7 (specific strength)
Compare the strength per density of Kevlar (3600 MPa, 1.44 g/cm^{3}) and steel wire (1000 MPa, 7.85 g/cm^{3}).
Kevlar: 3600/1.44 = **2500**. Steel: 1000/7.85 = **127** (MPa cm^{3}/g). For the same mass Kevlar is about 20 times stronger than this steel, and about 5 times stronger than the best steel wires.
:::

# 3.11 Practice (with answers)

:::panel
1. Why are the copper lines made as waves? (**they open like a spring when the device is stretched**)
2. What happens to a positive resist in UV light? (**it becomes soluble**)
3. Write the reaction of copper deposition. (**Cu^{2+} + 2e^{−} → Cu**)
4. What is the chain of PDMS made of? (**Si and O atoms**)
5. Why is PDMS soft also at low temperature? (**flexible Si-O chain, T_{g} = −125 °C**)
6. Which form of polyaniline conducts? (**emeraldine salt, green**)
7. What are the charge carriers in polyaniline? (**polarons**)
8. Which average is larger: M_{n} or M_{w}? (**M_{w}**)
9. Equal numbers of chains have M = 20 000 and 40 000. Find M_{n} and M_{w}. (**30 000 and 33 333**)
10. Which form of PVDF is piezoelectric? (**β-form**)
11. Name the parts of an E-nose. (**sampling, sensor array, electronics, pattern recognition**)
12. Why is ultrasound used? (**cavitation breaks the lumps and spreads the particles**)
13. Write the formation of magnetite. (**Fe^{2+} + 2Fe^{3+} + 8OH^{−} → Fe_{3}O_{4} + 4H_{2}O**)
14. Why is KFRP used for antenna covers? (**it does not conduct, and radio waves pass**)
:::

# 3.12 Quick Revision

:::panel
**Stretchable electronics:** PDMS carrier, wave-shaped copper, islands.
**Lithography:** seed layer, resist, UV through mask, development, Cu deposition, removal. R = k_{1}λ/NA.
**PDMS:** (CH_{3})_{2}SiCl_{2} + water, condensation, curing 10 : 1; elastic, clear, biocompatible; e-skin, RFID.
**Polymers:** addition (C=C, no by-product), condensation (by-product).
**Polyaniline:** aniline + (NH_{4})_{2}S_{2}O_{8} in HCl at 0 to 5 °C; acid doping → polarons; sensors, EMI shield.
**Molecular weight:** M_{n} = Σn_{i}M_{i}/Σn_{i}; M_{w} = Σn_{i}M_{i}^{2}/Σn_{i}M_{i}; PDI = M_{w}/M_{n} ≥ 1.
**PVDF:** n CH_{2}=CF_{2}; β-form piezoelectric; film with carbon swells in vapour: E-nose.
**Composite:** matrix + filler or fibre.
**Epoxy-Fe_{3}O_{4}:** precipitation, ultrasonication 20 to 40 kHz (cavitation), hardener, curing; magnetic sensors, EMI shield.
**KFRP:** fabric + epoxy, lay-up, curing; light, shock-proof, insulating; phone covers, antennas.
**Kevlar:** p-phenylenediamine + terephthaloyl chloride (− HCl); hydrogen bonds; 5 times stronger than steel by mass.
:::

# 3.13 Important Exam Questions

:::panel
1. Explain the basic principle and working of lithography for micro-patterned copper deposition.
2. Describe the synthesis, properties and applications of PDMS. Explain its use in e-skin and RFID.
3. Describe the synthesis and the conduction mechanism of polyaniline. Give its electronic applications.
4. Define number average and weight average molecular weight. Solve problems on M_{n}, M_{w} and PDI.
5. Describe the synthesis and properties of PVDF and its applications in E-nose devices.
6. Describe the synthesis of the epoxy resin-magnetite composite by ultrasonication. Give its properties and sensor applications.
7. Describe the synthesis and properties of Kevlar fibre reinforced polymer and its applications in smart electronic devices.
:::
