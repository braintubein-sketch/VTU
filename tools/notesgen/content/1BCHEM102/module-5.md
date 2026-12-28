---
code: 1BCHEM102
subject: Applied Chemistry for Advanced Metal Protection and Sustainable Energy Systems
scheme: VTU 2025 Scheme
module: 5
title: Fluid Technology and Smart Sensors
syllabus: Lubricants: introduction, classification, ideal properties and applications. Lubricant testing: determination of viscosity using Ostwald's viscometer. Industrial coolants: introduction, water-based and oil-based coolants, properties and industrial applications. Industrial effluents: introduction, determination of COD and numerical problems. Sensors: introduction, potentiometric sensor and estimation of iron in steel industry effluent, conductometric sensor and estimation of acid mixture in electrochemical bath effluent, pH sensor and estimation of pKa of an acid electrolyte.
---

# 5.1 Lubricants

A **lubricant** is a substance between two moving surfaces that reduces **friction, wear and heat**.

:::fig How lubricants work
type: draw
size: 460 116
poly 20 23.6 20 49.6 28 53.6 36 49.6 44 53.6 52 49.6 60 53.6 68 49.6 76 53.6 84 49.6 92 53.6 100 49.6 108 53.6 116 49.6 124 53.6 132 49.6 140 53.6 140 23.6 thin fill=grey
poly 20 79.6 20 53.6 28 49.6 36 53.6 44 49.6 52 53.6 60 49.6 68 53.6 76 49.6 84 53.6 92 49.6 100 53.6 108 49.6 116 53.6 124 49.6 132 53.6 140 49.6 140 79.6 thin fill=grey
arrow 60 87.6 100 87.6 red
text 80 7 "without lubricant" center bold size=6.8
line 92 51.6 110 101.6 thin
dot 92.0 51.6
text 110 104 "contact: wear and heat" center size=6.8
poly 170 23.6 170 45.6 178 49.6 186 45.6 194 49.6 202 45.6 210 49.6 218 45.6 226 49.6 234 45.6 242 49.6 250 45.6 258 49.6 266 45.6 274 49.6 282 45.6 290 49.6 290 23.6 thin fill=grey
poly 170 45.6 178 49.6 186 45.6 194 49.6 202 45.6 210 49.6 218 45.6 226 49.6 234 45.6 242 49.6 250 45.6 258 49.6 266 45.6 274 49.6 282 45.6 290 49.6 290 63.6 282 67.6 274 63.6 266 67.6 258 63.6 250 67.6 242 63.6 234 67.6 226 63.6 218 67.6 210 63.6 202 67.6 194 63.6 186 67.6 178 63.6 170 67.6 thin fill=cream
poly 170 93.6 170 67.6 178 63.6 186 67.6 194 63.6 202 67.6 210 63.6 218 67.6 226 63.6 234 67.6 242 63.6 250 67.6 258 63.6 266 67.6 274 63.6 282 67.6 290 63.6 290 93.6 thin fill=grey
arrow 210 101.6 250 101.6 red
text 230 7 "with lubricant" center bold size=6.8
line 282 57.6 296 57.6 thin
dot 282.0 57.6
text 299 55 "oil film" left size=6.8
line 338 37.6 422 37.6 navy
circle 342.0 37.6 2.6 thin fill=grey
circle 354.6 37.6 2.6 thin fill=grey
circle 367.2 37.6 2.6 thin fill=grey
circle 379.8 37.6 2.6 thin fill=grey
circle 392.4 37.6 2.6 thin fill=grey
circle 405.0 37.6 2.6 thin fill=grey
circle 417.6 37.6 2.6 thin fill=grey
line 338 55.6 422 55.6 navy
circle 342.0 55.6 2.6 thin fill=grey
circle 354.6 55.6 2.6 thin fill=grey
circle 367.2 55.6 2.6 thin fill=grey
circle 379.8 55.6 2.6 thin fill=grey
circle 392.4 55.6 2.6 thin fill=grey
circle 405.0 55.6 2.6 thin fill=grey
circle 417.6 55.6 2.6 thin fill=grey
line 338 73.6 422 73.6 navy
circle 342.0 73.6 2.6 thin fill=grey
circle 354.6 73.6 2.6 thin fill=grey
circle 367.2 73.6 2.6 thin fill=grey
circle 379.8 73.6 2.6 thin fill=grey
circle 392.4 73.6 2.6 thin fill=grey
circle 405.0 73.6 2.6 thin fill=grey
circle 417.6 73.6 2.6 thin fill=grey
arrow 430 73.6 450 73.6 red
arrow 334 37.6 318 37.6 red
text 382 21 "weak forces between layers" center size=6.4
text 380 7 "graphite: layers slide" center bold size=6.8
:::

**Functions:** less friction and wear, carries heat away, protects against corrosion, seals (piston rings), carries away dirt, reduces noise.

## 5.1.1 Classification

| Type | Examples | Uses |
|---|---|---|
| **Liquid (oils)** | Mineral oils; vegetable oils (castor oil); **synthetic oils** (polyalphaolefins, silicones, esters) | Engines, gears, turbines, bearings |
| **Semi-solid (greases)** | Oil + soap of Li, Ca or Na | Wheel bearings, open gears, places where oil would run away |
| **Solid** | **Graphite, MoS_{2}**, PTFE, BN | High temperature, vacuum, heavy load |
| **Emulsions** | Oil in water | Cutting of metals |
| **Gas** | Air, nitrogen | Very fast bearings |

**Why are graphite and MoS_{2} lubricants?** They consist of layers with strong bonds inside, but only weak van der Waals forces between the layers: the layers slide over each other. Graphite works up to about 370 °C in air, MoS_{2} up to about 400 °C and also in vacuum.

## 5.1.2 Ideal properties

| Property | What is needed |
|---|---|
| **Viscosity** | Suitable: thick enough to keep the film, thin enough to flow |
| **Viscosity index** | High: viscosity changes little with temperature |
| **Flash and fire point** | High, above the working temperature |
| **Cloud and pour point** | Low, so that it flows in the cold |
| **Oiliness** | High: sticks to the metal surface |
| **Neutralisation number** | Low (below 0.1): no acids, no corrosion |
| **Stability** | No oxidation, no foam, little carbon residue, low volatility |

**Viscosity index: VI = (L − U)/(L − H) × 100** (U = viscosity of the oil at 40 °C; L and H = viscosities of reference oils with VI 0 and 100).

:::note Example 1 (viscosity index)
At 40 °C an oil has 52 cSt. The reference oils with the same viscosity at 100 °C have L = 82 cSt and H = 46 cSt. Find the VI.
VI = (82 − 52)/(82 − 46) × 100 = **83**.
:::

# 5.2 Viscosity by Ostwald's Viscometer

**Viscosity** is the resistance of a liquid to flow. Unit: N s/m^{2} = Pa s (1 poise = 0.1 Pa s). It is the most important property of a lubricant.

:::fig Ostwald's viscometer
type: draw
size: 460 135.6
pline 70.0 129.6 70.0 105.6 navy
pline 78.0 129.6 78.0 105.6 navy
circle 74.0 95.6 12.0 thin fill=blue
pline 72.0 83.6 72.0 31.6 navy
pline 76.0 83.6 76.0 31.6 navy
pline 72.0 31.6 74.0 21.6 86.0 13.6 110.0 13.6 122.0 21.6 124.0 31.6 navy
pline 76.0 31.6 78.0 25.6 88.0 18.6 108.0 18.6 117.0 24.6 118.0 31.6 navy
circle 121.0 45.6 16.0 thin fill=blue
pline 117.0 61.6 117.0 121.6 navy
pline 125.0 61.6 125.0 121.6 navy
line 64 108.6 84 108.6 red
line 64 82.6 84 82.6 red
text 60 106 "mark A" right bold size=7
text 60 80 "mark B" right bold size=7
line 74 57.6 58 53.6 thin
dot 74.0 57.6
text 55 51 "capillary" right size=6.8
line 128 47.6 154 57.6 thin
dot 128.0 47.6
text 157 55 "large bulb" left size=6.8
line 122 111.6 154 113.6 thin
dot 122.0 111.6
text 157 111 "filling" left size=6.8
arrow 74 76.6 74 65.6 gold
poly 251 22.6 329 22.6 329 93.6 251 93.6 thin fill=blue
pline 247.0 111.6 250.0 109.6 250.0 21.6 330.0 21.6 330.0 109.6 333.0 111.6 navy
pline 282.0 121.6 282.0 41.6 navy
pline 298.0 117.6 298.0 45.6 navy
circle 282.0 83.6 8.0 thin fill=cream
circle 298.0 45.6 9.0 thin fill=cream
line 316 35.6 316 119.6 red
line 316 101.6 342 105.6 thin
dot 316.0 101.6
text 345 103 "thermometer" left size=6.8
line 322 51.6 342 61.6 thin
dot 322.0 51.6
text 345 59 "water bath" left size=6.8
text 290 7 "constant temperature" center bold size=6.8
:::

**Principle (Poiseuille's law):** η = πpr^{4}t/(8Vl). In the same viscometer V, l and r are equal, and the pressure is hdg. So **η ∝ d × t**:

:::panel
**η_{1}/η_{2} = d_{1}t_{1}/(d_{2}t_{2})** (d = density, t = time of flow; 2 = water)
:::

**Procedure:**

1. The viscometer is cleaned with chromic acid and water, dried and fixed vertically in a **water bath** of constant temperature.
2. A fixed volume (for example 10 mL) of the liquid is put into the large bulb.
3. The liquid is sucked up above the **upper mark A**.
4. The time t_{1} is measured in which the liquid flows from **mark A to mark B**. It is repeated three times.
5. The same is done with the same volume of **water** (t_{2}).
6. The densities are found with a specific gravity bottle.

**Precautions:** clean and dry apparatus, no air bubbles, constant temperature, vertical position, same volume.

:::note Example 2 (viscosity of a light oil)
A light oil of density 0.880 g/cm^{3} needs 1250 s in a viscometer. Water (0.998 g/cm^{3}, 1.002 mPa s) needs 60 s. Find the viscosity of the oil.
η = 1.002 × (0.880 × 1250)/(0.998 × 60) = **18.4 mPa s** (0.184 poise).
:::

# 5.3 Industrial Coolants

A **coolant** takes up heat from a machine, tool or process and carries it away. **Q = mcΔT**: a large specific heat c is good.

:::fig Coolants at work
type: draw
size: 460 109
circle 80.0 57.6 34.0 thin fill=grey
circle 80.0 57.6 4.0 thin fill=white
poly 114 49.6 156 37.6 156 51.6 118 57.6 thin fill=cream
text 138 29 "tool" center size=6.6
poly 122 95.6 134 95.6 130 81.6 126 81.6 thin fill=blue
arrow 128 79.6 120 63.6 blue
arrow 129 79.6 127 61.6 blue
line 129 91.6 146 99.6 thin
dot 129.0 91.6
text 149 97 "coolant" left size=6.8
text 80 35 "workpiece" center size=6.6
text 90 7 "cutting of metal" center bold size=6.8
poly 226 31.6 290 31.6 290 85.6 226 85.6 thin fill=pink
text 258 56 "engine" center bold size=7
poly 356 31.6 412 31.6 412 85.6 356 85.6 thin fill=blue
line 362 33.6 362 83.6 navy
line 371 33.6 371 83.6 navy
line 380 33.6 380 83.6 navy
line 389 33.6 389 83.6 navy
line 398 33.6 398 83.6 navy
line 407 33.6 407 83.6 navy
pline 290.0 75.6 356.0 75.6 red
arrow 314 75.6 332 75.6 red
pline 356.0 41.6 290.0 41.6 blue
arrow 332 41.6 314 41.6 blue
text 323 81 "hot" center size=6.6
text 323 31 "cold, pump" center size=6.6
text 384 91 "radiator" center size=6.8
arrow 416 58.6 438 58.6 navy
text 430 64 "air" center size=6.6
text 323 7 "closed cooling circuit" center bold size=6.8
:::

## 5.3.1 Water-based coolants

| Type | Content | Uses |
|---|---|---|
| **Water with inhibitors** | Demineralised water + corrosion inhibitor | Power stations, compressors |
| **Water and glycol** | 30 to 50 % ethylene or propylene glycol (freezes at about −37 °C for 50 %) | Car engines, batteries of electric cars, solar plants |
| **Soluble oil (emulsion)** | 3 to 10 % oil + emulsifier in water | Turning, milling, drilling, grinding |
| **Synthetic coolant** | Salts and polymers in water, no oil | Grinding, fast cutting |

## 5.3.2 Oil-based coolants

| Type | Uses |
|---|---|
| **Neat cutting oil** (mineral oil with S or Cl additives) | Heavy cutting: threads, gears, broaching |
| **Transformer oil** | Cools and insulates transformers |
| **Quenching oil** | Hardening of steel without cracks |
| **Silicone and ester oils** | High temperature, cooling of electronics |

| Property | Water-based | Oil-based |
|---|---|---|
| **Specific heat** | High (about 4.2 kJ/kg K) | Low (about 1.9 kJ/kg K) |
| **Cooling** | Very good | Medium |
| **Lubrication** | Small to medium | **Very good** |
| **Corrosion** | Inhibitor is needed | Protects the metal |
| **Fire** | No danger | Can burn, smoke |
| **Problems** | Bacteria, freezing, scale | Price, disposal, slippery floor |

**Properties of a good coolant:** high specific heat and thermal conductivity, low viscosity, high boiling and low freezing point, no corrosion, stable, not toxic, does not burn, easy to dispose of.

:::note Example 3 (heat carried away)
0.50 kg of coolant flows per second and becomes 10 K warmer. How much heat is carried away by water (4.18 kJ/kg K) and by oil (1.9 kJ/kg K)?
Water: 0.50 × 4.18 × 10 = **20.9 kW**. Oil: 0.50 × 1.9 × 10 = **9.5 kW**.
:::

# 5.4 Industrial Effluents

An **industrial effluent** is the waste water of a factory. It can contain organic substances, acids, alkalis, oil, dyes and heavy metals (Fe, Cr, Ni, Cu, Pb). It must be **tested and treated** before it goes into a river.

| Industry | Main substances in the effluent |
|---|---|
| **Steel** | Fe^{2+}, acids, oil, cyanide |
| **Electroplating** | Cr(VI), Ni^{2+}, Cu^{2+}, acids |
| **Textile** | Dyes, salts, organic substances |
| **Food, paper** | Much organic matter (high COD) |

# 5.5 Chemical Oxygen Demand (COD)

**COD** is the amount of oxygen (mg/L) that is needed to oxidise **all oxidisable substances** in 1 litre of waste water with a strong oxidising agent (**acidified K_{2}Cr_{2}O_{7}**).

:::fig Determination of COD
type: draw
size: 460 141.6
poly 37 35.6 83 35.6 74 54.3 46 54.3 thin fill=cream
pline 55.0 87.6 55.0 73 37.0 35.6 83.0 35.6 65.0 73 65.0 87.6 navy
pline 51.0 21.6 52.9 23.8 52.0 26 49.6 28.2 49.2 30.4 51.4 32.6 red
pline 60.0 21.6 61.9 23.8 61.0 26 58.6 28.2 58.2 30.4 60.4 32.6 red
pline 69.0 21.6 70.9 23.8 70.0 26 67.6 28.2 67.2 30.4 69.4 32.6 red
poly 54 89.6 66 89.6 66 129.6 54 129.6 thin fill=blue
poly 57 85.6 63 85.6 63 133.6 57 133.6 thin fill=white
arrow 34 97.6 52 97.6 blue
arrow 68 121.6 86 121.6 blue
line 64 111.6 94 105.6 thin
dot 64.0 111.6
text 97 103 "reflux condenser" left size=6.8
line 72 45.6 94 59.6 thin
dot 72.0 45.6
text 97 57 "sample + K_{2}Cr_{2}O_{7}" left size=6.8
text 94 45 "+ H_{2}SO_{4}, Ag_{2}SO_{4}, HgSO_{4}" left size=6.4
text 64 7 "2 hours" center bold size=6.8
arrow 188 71.6 216 71.6 red
poly 246.5 99.6 253.5 99.6 253.5 125.6 246.5 125.6 thin fill=green
pline 246.5 135.6 246.5 99.6 248.6 95.6 248.6 87.6 navy
pline 253.5 135.6 253.5 99.6 251.4 95.6 251.4 87.6 navy
line 244 94.6 256 94.6 thick
poly 228 35.6 272 35.6 263.5 52.9 236.5 52.9 thin fill=lav
pline 245.0 83.6 245.0 70.2 228.0 35.6 272.0 35.6 255.0 70.2 255.0 83.6 navy
line 252 115.6 266 121.6 thin
dot 252.0 115.6
text 269 119 "FAS" left size=6.8
line 260 45.6 280 57.6 thin
dot 260.0 45.6
text 283 55 "+ ferroin" left size=6.8
text 250 19 "titration" center bold size=6.8
arrow 302 71.6 326 71.6 red
poly 340 49.6 368 49.6 362.6 64.3 345.4 64.3 thin fill=cream
pline 349.0 83.6 349.0 74.1 340.0 49.6 368.0 49.6 359.0 74.1 359.0 83.6 navy
text 354 37 "start" center size=5.8
poly 378 49.6 406 49.6 400.6 64.3 383.4 64.3 thin fill=green
pline 387.0 83.6 387.0 74.1 378.0 49.6 406.0 49.6 397.0 74.1 397.0 83.6 navy
text 392 37 "near the end" center size=5.8
poly 416 49.6 444 49.6 438.6 64.3 421.4 64.3 thin fill=pink
pline 425.0 83.6 425.0 74.1 416.0 49.6 444.0 49.6 435.0 74.1 435.0 83.6 navy
text 430 37 "end point" center size=5.8
text 392 95 "colour with ferroin" center size=6.8
text 392 25 "blue-green, then red-brown" center size=6.4
:::

**Principle:** a known surplus of K_{2}Cr_{2}O_{7} oxidises the organic matter to CO_{2} and H_{2}O. The rest of the dichromate is titrated with **ferrous ammonium sulphate (FAS)**.

- 2Cr_{2}O_{7}^{2−} + 16H^{+} + 3C (organic) → 4Cr^{3+} + 3CO_{2} + 8H_{2}O
- Cr_{2}O_{7}^{2−} + 14H^{+} + 6Fe^{2+} → 2Cr^{3+} + 6Fe^{3+} + 7H_{2}O

**Procedure:**

1. V mL of the waste water is put into a flask with a measured amount of standard K_{2}Cr_{2}O_{7}.
2. Concentrated **H_{2}SO_{4} with Ag_{2}SO_{4}** (catalyst) and **HgSO_{4}** (binds chloride) are added.
3. The mixture is boiled under a reflux condenser for **2 hours**.
4. After cooling, 2 to 3 drops of **ferroin** are added. The rest of the dichromate is titrated with FAS. The colour changes from **blue-green to red-brown**. Reading: b mL.
5. A **blank** with distilled water is made in the same way: a mL.

:::panel
**COD = (a − b) × N × 8000/V mg/L** (N = normality of FAS, V = volume of the sample in mL)
:::

**Meaning:** a high COD shows strong pollution; the oxygen in the river is used up and fish die. In India waste water for rivers may have at most **250 mg/L**. COD is larger than BOD, because also substances that bacteria cannot break down are oxidised. The test needs only about 3 hours (BOD: 5 days).

:::note Example 4 (COD of an effluent)
25 mL of an effluent is refluxed with K_{2}Cr_{2}O_{7}. The rest needs 18.5 mL of 0.10 N FAS, the blank 30.0 mL. Find the COD. May the water go into a river?
COD = (30.0 − 18.5) × 0.10 × 8000/25 = **368 mg/L**. It is above 250 mg/L: treatment is necessary.
:::

:::note Example 5 (COD of a glucose solution)
Find the COD of a solution with 300 mg glucose (M = 180) per litre.
C_{6}H_{12}O_{6} + 6O_{2} → 6CO_{2} + 6H_{2}O. 180 g needs 192 g of O_{2}. COD = 300 × 192/180 = **320 mg/L**.
:::

# 5.6 Sensing Methods

A **chemical sensor** gives a signal that depends on the concentration of a substance. It has a **receptor** (reacts with the substance) and a **transducer** (changes the reaction into an electrical signal).

| Sensor | Measured quantity | Example |
|---|---|---|
| **Colorimetric (optical)** | Absorbed light | Copper in PCBs |
| **Potentiometric** | Voltage (no current) | Iron, pH |
| **Conductometric** | Conductance | Acid mixture |
| **Amperometric** | Current at a fixed voltage | Glucose, gases |

**Good sensors** are sensitive, selective, quick, stable and cheap.

# 5.7 Potentiometric Sensor: Estimation of Iron

## 5.7.1 Principle

The **voltage** between an **indicator electrode** and a **reference electrode** is measured without current. The potential of the indicator electrode depends on the concentration (**Nernst equation**). In a titration the voltage changes slowly at first and **jumps at the equivalence point**. No colour indicator is needed.

:::fig Potentiometric titration of iron
type: draw
size: 460 137.6
poly 41 22.6 131 22.6 131 59.6 41 59.6 thin fill=cream
pline 37.0 81.6 40.0 79.6 40.0 21.6 132.0 21.6 132.0 79.6 135.0 81.6 navy
poly 57.5 31.6 62.5 31.6 62.5 97.6 57.5 97.6 thin fill=grey
poly 104 29.6 116 29.6 116 97.6 104 97.6 thin fill=white
poly 104 29.6 116 29.6 116 41.6 104 41.6 thin fill=grey
poly 79.5 79.6 86.5 79.6 86.5 121.6 79.5 121.6 thin fill=pink
pline 79.5 131.6 79.5 79.6 81.6 75.6 81.6 67.6 navy
pline 86.5 131.6 86.5 79.6 84.4 75.6 84.4 67.6 navy
line 77 74.6 89 74.6 thick
pline 60.0 97.6 60.0 105.6 152.0 105.6 152.0 91.6 navy
pline 110.0 97.6 172.0 97.6 172.0 91.6 navy
poly 144 67.6 180 67.6 180 91.6 144 91.6 thin fill=green
text 162 77 "mV" center bold size=7
line 60 61.6 36 73.6 thin
dot 60.0 61.6
text 33 71 "Pt" right size=6.8
line 114 61.6 144 55.6 thin
dot 114.0 61.6
text 147 53 "calomel" left size=6.8
line 84 113.6 104 121.6 thin
dot 84.0 113.6
text 107 119 "K_{2}Cr_{2}O_{7}" left size=6.8
text 86 7 "Fe^{2+} solution with acid" center size=6.6
arrow 222 27.6 318 27.6 navy
arrow 222 27.6 222 109.6 navy
text 270 16 "volume (mL)" center size=6.8
text 222 114 "E (mV)" center size=6.8
pline 222.0 45.6 224.0 45.8 226.0 46.1 228.0 46.3 230.0 46.6 232.0 46.8 234.0 47 236.0 47.3 238.0 47.5 240.0 47.8 242.0 48 244.0 48.2 246.0 48.5 248.0 48.7 250.0 49 252.0 49.2 254.0 49.4 256.0 49.7 258.0 49.9 260.0 50.2 262.0 50.4 264.0 50.7 266.0 51.1 268.0 52 270.0 54.4 272.0 60.5 274.0 71.8 276.0 83.2 278.0 89.3 280.0 91.6 282.0 92.5 284.0 93 286.0 93.3 288.0 93.5 290.0 93.8 292.0 94 294.0 94.2 296.0 94.5 298.0 94.7 300.0 95 302.0 95.2 304.0 95.4 306.0 95.7 308.0 95.9 310.0 96.2 312.0 96.4 red
line 274 27.6 274 73.6 dash
text 278 33 "V" left bold size=7
arrow 352 27.6 448 27.6 navy
arrow 352 27.6 352 109.6 navy
text 400 16 "volume (mL)" center size=6.8
text 352 114 "ΔE/ΔV" center size=6.8
pline 352.0 30.6 353.0 30.6 354.0 30.6 355.0 30.6 356.0 30.6 357.0 30.6 358.0 30.6 359.0 30.6 360.0 30.6 361.0 30.6 362.0 30.6 363.0 30.6 364.0 30.6 365.0 30.6 366.0 30.6 367.0 30.6 368.0 30.6 369.0 30.6 370.0 30.6 371.0 30.6 372.0 30.6 373.0 30.6 374.0 30.6 375.0 30.6 376.0 30.6 377.0 30.6 378.0 30.6 379.0 30.6 380.0 30.6 381.0 30.6 382.0 30.6 383.0 30.6 384.0 30.6 385.0 30.6 386.0 30.6 387.0 30.6 388.0 30.6 389.0 30.6 390.0 30.6 391.0 30.7 392.0 30.8 393.0 31.2 394.0 31.9 395.0 33.3 396.0 36 397.0 40.5 398.0 47.2 399.0 56.4 400.0 67.5 401.0 79.4 402.0 90.3 403.0 97.9 404.0 100.6 405.0 97.9 406.0 90.3 407.0 79.4 408.0 67.5 409.0 56.4 410.0 47.2 411.0 40.5 412.0 36 413.0 33.3 414.0 31.9 415.0 31.2 416.0 30.8 417.0 30.7 418.0 30.6 419.0 30.6 420.0 30.6 421.0 30.6 422.0 30.6 423.0 30.6 424.0 30.6 425.0 30.6 426.0 30.6 427.0 30.6 428.0 30.6 429.0 30.6 430.0 30.6 431.0 30.6 432.0 30.6 433.0 30.6 434.0 30.6 435.0 30.6 436.0 30.6 437.0 30.6 438.0 30.6 439.0 30.6 440.0 30.6 441.0 30.6 442.0 30.6 navy
line 404 27.6 404 99.6 dash
text 410 91 "end point" left size=6.4
:::

## 5.7.2 Instrumentation

**Platinum electrode** (indicator), **saturated calomel electrode** (reference), burette, stirrer and a **potentiometer** or digital voltmeter with high resistance.

## 5.7.3 Estimation of iron

1. The sample (steel dissolved in dilute H_{2}SO_{4}, or an effluent) contains Fe^{2+}. 25 mL of it is put into a beaker with dilute H_{2}SO_{4}.
2. The Pt and the calomel electrode are dipped in and joined to the meter.
3. Standard **K_{2}Cr_{2}O_{7}** solution is added in steps of 0.5 mL from the burette. The solution is stirred, and the voltage is noted: **Cr_{2}O_{7}^{2−} + 14H^{+} + 6Fe^{2+} → 2Cr^{3+} + 6Fe^{3+} + 7H_{2}O**
4. The potential of the Pt electrode is **E = E° + 0.0591 log([Fe^{3+}]/[Fe^{2+}])**. Before the end point the ratio changes slowly. At the equivalence point Fe^{2+} disappears and E jumps to the value of the chromium system.
5. **ΔE/ΔV** is plotted against the volume. The **peak** gives the equivalence volume V.

:::panel
**N_{Fe} = (N_{dichromate} × V)/V_{sample}**. Iron = N_{Fe} × 55.85 g/L
:::

**Advantages:** coloured and turbid solutions, very dilute solutions, exact, can be automatic.

:::note Example 6 (iron by potentiometry)
25 mL of a solution with Fe^{2+} needs 8.4 mL of 0.050 N K_{2}Cr_{2}O_{7}. Find the amount of iron in 1 litre and in the sample.
N = 0.050 × 8.4/25 = 0.0168 N. Iron = 0.0168 × 55.85 = **0.938 g/L**. In 25 mL: 0.938 × 0.025 = **23.5 mg**.
:::

# 5.8 Conductometric Sensor: Estimation of an Acid Mixture

:::fig Conductometric titration of an acid mixture
type: draw
size: 460 137.6
poly 41 22.6 131 22.6 131 59.6 41 59.6 thin fill=blue
pline 37.0 81.6 40.0 79.6 40.0 21.6 132.0 21.6 132.0 79.6 135.0 81.6 navy
poly 64.5 79.6 71.5 79.6 71.5 121.6 64.5 121.6 thin fill=pink
pline 64.5 131.6 64.5 79.6 66.6 75.6 66.6 67.6 navy
pline 71.5 131.6 71.5 79.6 69.4 75.6 69.4 67.6 navy
line 62 74.6 74 74.6 thick
poly 92 27.6 118 27.6 118 93.6 92 93.6 thin fill=white
poly 97 33.6 100 33.6 100 47.6 97 47.6 thin fill=grey
poly 110 33.6 113 33.6 113 47.6 110 47.6 thin fill=grey
line 98.5 47.6 98.5 105.6 navy
line 111.5 47.6 111.5 99.6 navy
pline 98.5 105.6 162.0 105.6 162.0 93.6 navy
pline 111.5 99.6 152.0 99.6 152.0 93.6 navy
poly 142 67.6 182 67.6 182 93.6 142 93.6 thin fill=green
text 162 78 "meter" center bold size=6.8
line 98 37.6 34 45.6 thin
dot 98.0 37.6
text 31 43 "Pt plates" right size=6.8
line 68 113.6 48 121.6 thin
dot 68.0 113.6
text 45 119 "NaOH" right size=6.8
text 86 7 "HCl + CH_{3}COOH" center size=6.6
arrow 250 27.6 446 27.6 navy
arrow 250 27.6 250 115.6 navy
text 348 16 "volume of NaOH (mL)" center size=6.8
text 250 120 "conductance" center size=6.8
line 258 103.6 320 53.6 red
line 320 53.6 378 63.6 navy
line 378 63.6 428 107.6 gold
line 320 27.6 320 53.6 dash
line 378 27.6 378 63.6 dash
text 324 32 "V_{1}" left bold size=7
text 382 32 "V_{2}" left bold size=7
text 298 87 "HCl" left size=6.8
text 348 67 "CH_{3}COOH" center size=6.8
text 396 91 "extra OH^{−}" right size=6.8
:::

## 5.8.1 Principle

The **conductance** of an electrolyte solution depends on the **number of ions** present and their **mobility** (ionic conductance). When a titration replaces ions of one mobility with ions of a different mobility, the conductance changes, and the **equivalence point** appears as a sharp change in the **slope** of the conductance-volume graph. H^{+} (349.8 S cm^{2}/mol) and OH^{−} (198.6 S cm^{2}/mol) have much higher ionic conductances than other ions (Na^{+} 50.1, CH_{3}COO^{−} 40.9), which makes acid-base titrations easy to follow.

## 5.8.2 Construction

A **conductivity cell** consists of **two platinum electrodes** (platinised, of fixed area and separation) sealed in a glass tube, dipped in the solution and connected to a **conductivity meter** (an AC Wheatstone-bridge circuit that avoids electrolysis). The solution is stirred after each addition of titrant.

## 5.8.3 Estimation of an acid mixture (HCl + CH_{3}COOH)

A known volume of the mixture of a **strong acid (HCl)** and a **weak acid (CH_{3}COOH)** is titrated against standard **NaOH**, recording the conductance after each addition:

- **Region 1 (conductance falls):** NaOH first neutralises the strong acid. Highly mobile H^{+} ions are replaced by slow Na^{+} ions: HCl + NaOH → NaCl + H_{2}O. Conductance **decreases** until all HCl is neutralised (first break, volume V_{1}).
- **Region 2 (conductance rises slowly):** NaOH now neutralises the weak acid, converting poorly ionised CH_{3}COOH into fully ionised sodium acetate: CH_{3}COOH + NaOH → CH_{3}COONa + H_{2}O. Conductance **increases slowly** until all acetic acid is neutralised (second break, volume V_{2}).
- **Region 3 (conductance rises steeply):** excess NaOH adds highly mobile OH^{−} ions; conductance **increases sharply**.

**Calculations:** volume of NaOH for HCl = V_{1}; for CH_{3}COOH = (V_{2} − V_{1}).

**N_{HCl} = (N_{NaOH} × V_{1})/V_{acid}**,   **N_{CH3COOH} = (N_{NaOH} × (V_{2} − V_{1}))/V_{acid}**

Amount (g/L) = normality × equivalent weight (HCl 36.5, CH_{3}COOH 60).

**Advantages:** works for coloured, turbid or very dilute solutions and for weak acids where indicators fail; no indicator is needed; both acids are found in one titration.

:::note Example 7
25 mL of an acid mixture was titrated conductometrically with 0.1 N NaOH. The breaks occurred at 4.5 mL and 9.0 mL. Find the amounts of HCl and CH_{3}COOH in g/L.
N_{HCl} = 0.1 × 4.5/25 = 0.018 N;  HCl = 0.018 × 36.5 = **0.657 g/L**
N_{CH3COOH} = 0.1 × (9.0 − 4.5)/25 = 0.018 N;  CH_{3}COOH = 0.018 × 60 = **1.08 g/L**
:::

# 5.9 pH Sensor: Estimation of the pK_{a} of an Acid Electrolyte

**Principle:** the pH sensor is a **glass electrode combined with a reference electrode** (Ag/AgCl or calomel). The voltage changes by **0.0591 V per pH unit** at 298 K: E = E° − 0.0591 pH. The meter shows the pH directly.

**pK_{a} of a weak acid:** HA ⇌ H^{+} + A^{−}, K_{a} = [H^{+}][A^{−}]/[HA], pK_{a} = −log K_{a}. The **Henderson equation** is

:::panel
**pH = pK_{a} + log([salt]/[acid])**
:::

When **half of the acid is neutralised**, [salt] = [acid], and **pH = pK_{a}**.

:::fig Titration of a weak acid with the pH sensor
type: draw
size: 460 127
arrow 60 18.6 250 18.6 navy
arrow 60 18.6 60 110.6 navy
text 155 7 "volume of NaOH (mL)" center size=6.8
text 60 115 "pH" center size=6.8
pline 61.3 38.2 62.6 40.4 63.9 41.6 65.2 42.5 66.5 43.2 67.8 43.8 69.1 44.3 70.4 44.8 71.7 45.2 73.0 45.5 74.3 45.8 75.6 46.1 76.9 46.4 78.2 46.7 79.5 46.9 80.8 47.2 82.1 47.4 83.4 47.6 84.7 47.8 86.0 48 87.3 48.2 88.6 48.4 89.9 48.5 91.2 48.7 92.5 48.9 93.8 49 95.1 49.2 96.4 49.3 97.7 49.5 99.0 49.6 100.3 49.8 101.6 49.9 102.9 50 104.2 50.2 105.5 50.3 106.8 50.5 108.1 50.6 109.4 50.7 110.7 50.8 112.0 51 113.3 51.1 114.6 51.2 115.9 51.3 117.2 51.5 118.5 51.6 119.8 51.7 121.1 51.8 122.4 52 123.7 52.1 125.0 52.2 126.3 52.3 127.6 52.4 128.9 52.6 130.2 52.7 131.5 52.8 132.8 52.9 134.1 53.1 135.4 53.2 136.7 53.3 138.0 53.4 139.3 53.6 140.6 53.7 141.9 53.8 143.2 53.9 144.5 54.1 145.8 54.2 147.1 54.4 148.4 54.5 149.7 54.6 151.0 54.8 152.3 54.9 153.6 55.1 154.9 55.2 156.2 55.4 157.5 55.5 158.8 55.7 160.1 55.9 161.4 56 162.7 56.2 164.0 56.4 165.3 56.6 166.6 56.8 167.9 57 169.2 57.2 170.5 57.5 171.8 57.7 173.1 58 174.4 58.3 175.7 58.6 177.0 58.9 178.3 59.2 179.6 59.6 180.9 60.1 182.2 60.6 183.5 61.2 184.8 61.9 186.1 62.8 187.4 64 188.7 66.2 189.7 71.1 190.0 80.2 191.3 96.2 192.6 97.6 193.9 98.5 195.2 99.1 196.5 99.7 197.8 100.1 199.1 100.4 200.4 100.7 201.7 101 203.0 101.3 204.3 101.5 205.6 101.7 206.9 101.9 208.2 102.1 209.5 102.2 210.8 102.4 212.1 102.5 213.4 102.7 214.7 102.8 216.0 102.9 217.3 103 218.6 103.2 219.9 103.3 221.2 103.4 222.5 103.5 223.8 103.6 225.1 103.6 226.4 103.7 227.7 103.8 229.0 103.9 red
line 190 18.6 190 80.2 dash
text 194 24 "V" left bold size=7
line 125 18.6 125 52.2 dash
line 60 52.2 125 52.2 dash
text 129 24 "V/2" left bold size=7
text 55 49.6 "pK_{a}" right bold size=7
arrow 316 18.6 436 18.6 navy
arrow 316 18.6 316 110.6 navy
text 376 7 "volume (mL)" center size=6.8
text 316 115 "ΔpH/ΔV" center size=6.8
pline 316.0 21.6 317.0 21.6 318.0 21.6 319.0 21.6 320.0 21.6 321.0 21.6 322.0 21.6 323.0 21.6 324.0 21.6 325.0 21.6 326.0 21.6 327.0 21.6 328.0 21.6 329.0 21.6 330.0 21.6 331.0 21.6 332.0 21.6 333.0 21.6 334.0 21.6 335.0 21.6 336.0 21.6 337.0 21.6 338.0 21.6 339.0 21.6 340.0 21.6 341.0 21.6 342.0 21.6 343.0 21.6 344.0 21.6 345.0 21.6 346.0 21.6 347.0 21.6 348.0 21.6 349.0 21.6 350.0 21.6 351.0 21.6 352.0 21.6 353.0 21.6 354.0 21.6 355.0 21.6 356.0 21.6 357.0 21.6 358.0 21.6 359.0 21.6 360.0 21.6 361.0 21.6 362.0 21.6 363.0 21.6 364.0 21.6 365.0 21.6 366.0 21.6 367.0 21.6 368.0 21.6 369.0 21.6 370.0 21.6 371.0 21.6 372.0 21.6 373.0 21.6 374.0 21.6 375.0 21.6 376.0 21.6 377.0 21.6 378.0 21.6 379.0 21.7 380.0 21.8 381.0 22.2 382.0 23 383.0 24.6 384.0 27.5 385.0 32.3 386.0 39.6 387.0 49.6 388.0 61.7 389.0 74.6 390.0 86.4 391.0 94.6 392.0 97.6 393.0 94.6 394.0 86.4 395.0 74.6 396.0 61.7 397.0 49.6 398.0 39.6 399.0 32.3 400.0 27.5 401.0 24.6 402.0 23 403.0 22.2 404.0 21.8 405.0 21.7 406.0 21.6 407.0 21.6 408.0 21.6 409.0 21.6 410.0 21.6 411.0 21.6 412.0 21.6 413.0 21.6 414.0 21.6 415.0 21.6 416.0 21.6 417.0 21.6 418.0 21.6 419.0 21.6 420.0 21.6 421.0 21.6 422.0 21.6 423.0 21.6 424.0 21.6 425.0 21.6 426.0 21.6 427.0 21.6 428.0 21.6 429.0 21.6 430.0 21.6 431.0 21.6 navy
line 392 18.6 392 97.6 dash
text 408 86 "V" left bold size=7
:::

**Procedure:**

1. The meter is set with buffer solutions of pH 4.0 and 9.2.
2. 50 mL of the weak acid electrolyte (for example acetic or formic acid) is put into a beaker. The electrode is dipped in, and the pH is read.
3. **Standard NaOH** is added in steps of 0.5 mL. After stirring the pH is read. Near the end point the steps are smaller.
4. The graph of **ΔpH/ΔV** against V has its peak at the equivalence volume V_{e}.
5. In the graph of pH against V the pH at **V_{e}/2** is read: this is the pK_{a}.

**Meaning:** a small pK_{a} means a strong acid with many H^{+} ions, which conducts well: important for electrolytes in batteries, fuel cells and plating baths.

:::note Example 8 (pK_{a} from a titration)
A weak acid needs 9.6 mL of NaOH up to the equivalence point. At 4.8 mL the pH is 4.76. Find pK_{a} and K_{a}. What is the pH when 80 % of the acid is neutralised?
pK_{a} = **4.76**, K_{a} = 10^{−4.76} = **1.7 × 10^{−5}** (acetic acid). At 80 %: pH = 4.76 + log(80/20) = **5.36**.
:::

# 5.10 Practice (with answers)

:::panel
1. Name two solid lubricants. (**graphite and MoS_{2}**)
2. What does a high viscosity index mean? (**the viscosity changes little with temperature**)
3. Which liquid is used as reference in Ostwald's method? (**water**)
4. Why must the temperature be constant? (**viscosity changes strongly with temperature**)
5. Which coolant has the better lubrication: water-based or oil-based? (**oil-based**)
6. Why is glycol added to cooling water? (**it lowers the freezing point**)
7. Which indicator is used in the COD test? (**ferroin**)
8. Why is HgSO_{4} added? (**it binds the chloride ions**)
9. Which electrode is the indicator electrode in the iron titration? (**platinum**)
10. Which curve shows the end point best? (**ΔE/ΔV against volume: peak**)
11. Why does the conductance fall at the beginning? (**fast H^{+} ions are replaced by slow Na^{+} ions**)
12. At which point is pH = pK_{a}? (**when half of the acid is neutralised**)
13. How much does the voltage change per pH unit at 298 K? (**0.0591 V**)
:::

# 5.11 Quick Revision

:::panel
**Lubricants:** liquid, semi-solid, solid; high VI and flash point, low pour point; graphite and MoS_{2}: layers slide.
**Ostwald:** η_{1}/η_{2} = d_{1}t_{1}/(d_{2}t_{2}); same volume, constant temperature.
**Coolants:** Q = mcΔT; water-based: cools well (glycol, emulsion); oil-based: lubricates well, insulates.
**Effluent:** waste water of factories; COD, pH, metals are tested.
**COD** = (a − b)N × 8000/V mg/L; K_{2}Cr_{2}O_{7}, Ag_{2}SO_{4}, HgSO_{4}, reflux 2 h, FAS, ferroin.
**Sensors:** receptor + transducer; colorimetric, potentiometric, conductometric, amperometric.
**Potentiometry:** Pt + calomel, Fe^{2+} with K_{2}Cr_{2}O_{7}; E = E° + 0.0591 log([Fe^{3+}]/[Fe^{2+}]); peak of ΔE/ΔV.
**Conductometry:** falls (HCl, to V_{1}), rises slowly (CH_{3}COOH, to V_{2}), rises steeply (OH^{−}).
**pH sensor:** glass electrode; pH = pK_{a} + log([salt]/[acid]); at V_{e}/2: pH = pK_{a}.
:::

# 5.12 Important Exam Questions

:::panel
1. What are lubricants? Give their classification, ideal properties and applications.
2. Describe the determination of the viscosity of a lubricant with Ostwald's viscometer.
3. What are industrial coolants? Explain water-based and oil-based coolants with properties and applications.
4. Define COD. Explain the determination of the COD of an industrial effluent. Solve numericals.
5. Explain the principle and instrumentation of potentiometric sensors and the estimation of iron.
6. Explain the principle of a conductometric sensor and the estimation of an acid mixture with the graph.
7. Explain the principle of a pH sensor and the estimation of the pK_{a} of an acid electrolyte.
:::
