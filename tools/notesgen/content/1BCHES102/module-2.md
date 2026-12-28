---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 2
title: Quantum Materials and Polymers
syllabus: Quantum dots: introduction, size-dependent properties - quantum confinement effect, surface-to-volume ratio and band gap; synthesis of CdSe quantum dots by wet chemical method and applications; construction, working principle and applications of quantum dot sensitized solar cells (QDSSCs). Polymers: introduction, number average and weight average molecular weight and numerical problems; structure-property relationship (crystallinity, strength, elasticity, chemical resistivity); synthesis and properties of nylon-6,6 and its advantages in 3D printing; synthesis and properties of CPVC and PMMA and their uses in device applications. Conducting polymers: introduction, synthesis of polyaniline, conduction mechanism and engineering applications. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 2.1 Quantum Dots

## 2.1.1 Introduction

**Quantum dots (QDs)** are **semiconductor nanocrystals**, typically **2 to 10 nm** in diameter (a few hundred to a few thousand atoms), such as CdSe, CdS, PbS, InP and perovskite (CsPbBr_{3}) nanocrystals. They are so small that their electrons are **confined in all three dimensions**, and their optical and electronic properties depend on their **size** rather than only on the material. Because their colour can be tuned simply by changing their size, they are often called **"artificial atoms"**.

## 2.1.2 Size-dependent properties

**(a) Quantum confinement effect.** In a bulk semiconductor, the energy levels form continuous **bands**. When the crystal becomes smaller than about the **exciton Bohr radius** (the natural size of an electron-hole pair, about 5.6 nm for CdSe), the electrons and holes are squeezed into a tiny space. Like a particle in a box (Physics Module 1), their energy levels become **discrete** and **move apart** as the size decreases.

**(b) Band gap.** As a result, the **band gap increases as the size decreases**. The effective band gap of a dot of radius R is approximately (Brus equation):

**E_{g}(dot) ≈ E_{g}(bulk) + (h^{2}/8R^{2})(1/m_{e}* + 1/m_{h}*) − 1.8e^{2}/(4πε_{0}εR)**

The second term (confinement) varies as 1/R^{2} and dominates for small dots. So smaller dots absorb and emit **shorter wavelengths**: CdSe dots of about 2 nm emit **blue**, about 3 nm green, about 4-5 nm yellow-orange and about 6 nm **red** light, although bulk CdSe (E_{g} = 1.74 eV) emits in the near infrared.

:::fig CdSe dots: the smaller the dot, the larger the gap
type: draw
size: 460 137.6
circle 44.0 111.6 5.0 thin fill=blue
line 26.0 79.6 62.0 79.6 navy
line 26.0 27.6 62.0 27.6 navy
arrow 44.0 79.6 44.0 27.6 red
text 48.0 51 "" left size=6.2
text 44.0 7 "2 nm: blue" center bold size=6.4
line 26.0 83.6 62.0 83.6 thin
line 26.0 23.6 62.0 23.6 thin
line 26.0 87.6 62.0 87.6 thin
line 26.0 19.6 62.0 19.6 thin
circle 98.0 111.6 8.0 thin fill=green
line 80.0 74.6 116.0 74.6 navy
line 80.0 32.6 116.0 32.6 navy
arrow 98.0 74.6 98.0 32.6 red
text 102.0 51 "" left size=6.2
text 98.0 7 "3 nm: green" center bold size=6.4
line 80.0 78.6 116.0 78.6 thin
line 80.0 28.6 116.0 28.6 thin
line 80.0 82.6 116.0 82.6 thin
line 80.0 24.6 116.0 24.6 thin
circle 152.0 111.6 12.0 thin fill=cream
line 134.0 70.6 170.0 70.6 navy
line 134.0 36.6 170.0 36.6 navy
arrow 152.0 70.6 152.0 36.6 red
text 156.0 51 "" left size=6.2
text 152.0 7 "4.5 nm: yellow" center bold size=6.4
line 134.0 74.6 170.0 74.6 thin
line 134.0 32.6 170.0 32.6 thin
line 134.0 78.6 170.0 78.6 thin
line 134.0 28.6 170.0 28.6 thin
circle 206.0 111.6 16.0 thin fill=pink
line 188.0 66.6 224.0 66.6 navy
line 188.0 40.6 224.0 40.6 navy
arrow 206.0 66.6 206.0 40.6 red
text 210.0 51 "" left size=6.2
text 206.0 7 "6 nm: red" center bold size=6.4
line 188.0 70.6 224.0 70.6 thin
line 188.0 36.6 224.0 36.6 thin
line 188.0 74.6 224.0 74.6 thin
line 188.0 32.6 224.0 32.6 thin
circle 260.0 111.6 20.0 thin fill=grey
line 242.0 62.6 278.0 62.6 navy
line 242.0 44.6 278.0 44.6 navy
arrow 260.0 62.6 260.0 44.6 red
text 264.0 51 "" left size=6.2
text 260.0 7 "bulk" center bold size=6.4
poly 242.0 62.6 278.0 62.6 278.0 78.6 242.0 78.6 thin fill=blue
poly 242.0 28.6 278.0 28.6 278.0 44.6 242.0 44.6 thin fill=cream
arrow 322.0 35.6 450.0 35.6 navy
arrow 322.0 35.6 322.0 109.6 navy
text 386.0 24 "wavelength" center size=6.8
text 322.0 114 "light" center size=6.8
pline 326.0 37.7 327.0 37.8 328.0 37.9 329.0 38.2 330.0 38.7 331.0 39.6 332.0 40.9 333.0 42.8 334.0 45.7 335.0 49.5 336.0 54.4 337.0 60.4 338.0 67.3 339.0 74.8 340.0 82.3 341.0 89.2 342.0 94.7 343.0 98.3 344.0 99.6 345.0 98.3 346.0 94.7 347.0 89.2 348.0 82.3 349.0 74.8 350.0 67.3 351.0 60.4 352.0 54.4 353.0 49.5 354.0 45.7 355.0 42.8 356.0 40.9 357.0 39.6 358.0 38.7 359.0 38.2 360.0 37.9 361.0 37.8 362.0 37.7 blue
pline 354.0 37.7 355.0 37.8 356.0 37.9 357.0 38.2 358.0 38.7 359.0 39.6 360.0 40.9 361.0 42.8 362.0 45.7 363.0 49.5 364.0 54.4 365.0 60.4 366.0 67.3 367.0 74.8 368.0 82.3 369.0 89.2 370.0 94.7 371.0 98.3 372.0 99.6 373.0 98.3 374.0 94.7 375.0 89.2 376.0 82.3 377.0 74.8 378.0 67.3 379.0 60.4 380.0 54.4 381.0 49.5 382.0 45.7 383.0 42.8 384.0 40.9 385.0 39.6 386.0 38.7 387.0 38.2 388.0 37.9 389.0 37.8 390.0 37.7 navy
pline 382.0 37.7 383.0 37.8 384.0 37.9 385.0 38.2 386.0 38.7 387.0 39.6 388.0 40.9 389.0 42.8 390.0 45.7 391.0 49.5 392.0 54.4 393.0 60.4 394.0 67.3 395.0 74.8 396.0 82.3 397.0 89.2 398.0 94.7 399.0 98.3 400.0 99.6 401.0 98.3 402.0 94.7 403.0 89.2 404.0 82.3 405.0 74.8 406.0 67.3 407.0 60.4 408.0 54.4 409.0 49.5 410.0 45.7 411.0 42.8 412.0 40.9 413.0 39.6 414.0 38.7 415.0 38.2 416.0 37.9 417.0 37.8 418.0 37.7 gold
pline 410.0 37.7 411.0 37.8 412.0 37.9 413.0 38.2 414.0 38.7 415.0 39.6 416.0 40.9 417.0 42.8 418.0 45.7 419.0 49.5 420.0 54.4 421.0 60.4 422.0 67.3 423.0 74.8 424.0 82.3 425.0 89.2 426.0 94.7 427.0 98.3 428.0 99.6 429.0 98.3 430.0 94.7 431.0 89.2 432.0 82.3 433.0 74.8 434.0 67.3 435.0 60.4 436.0 54.4 437.0 49.5 438.0 45.7 439.0 42.8 440.0 40.9 441.0 39.6 442.0 38.7 443.0 38.2 444.0 37.9 445.0 37.8 446.0 37.7 red
text 344.0 103 "2" center size=6.4
text 372.0 103 "3" center size=6.4
text 400.0 103 "4.5" center size=6.4
text 428.0 103 "6 nm" center size=6.4
:::

**(c) Surface-to-volume ratio.** For a spherical particle of radius r, **surface area / volume = 4πr^{2}/((4/3)πr^{3}) = 3/r**. As the particle gets smaller, a much larger fraction of its atoms lie on the **surface**: in a 2 nm dot roughly half the atoms are surface atoms. Consequences:

- Much higher **chemical reactivity** and catalytic activity.
- **Surface defects (dangling bonds)** trap electrons and holes and reduce light emission, so dots are coated with a shell of a wider-gap material (**core-shell CdSe/ZnS**) and with organic **ligands** (oleic acid, TOPO), which also keep them dispersed.
- Lower melting point than the bulk solid.

:::note Example 1 (surface-to-volume ratio)
Compare the surface-to-volume ratio of spherical particles of diameter 2 nm and 20 nm.
S/V = 3/r = 6/d.  d = 2 nm: S/V = **3 nm^{−1}**;  d = 20 nm: S/V = **0.3 nm^{−1}**.
The smaller particle has **10 times** more surface per unit volume.
:::

| Property | Bulk semiconductor | Quantum dot |
|---|---|---|
| Size | Much larger than the exciton Bohr radius | 2-10 nm, comparable to or smaller than the exciton Bohr radius |
| Energy levels | Continuous bands | Discrete, atom-like levels |
| Band gap | Fixed for the material | Increases as size decreases (tunable) |
| Emission colour | Fixed by the material | Tuned by size (same material, many colours) |
| Fraction of surface atoms | Negligible | Very large; surface chemistry dominates |
| Melting point | Bulk value | Lower |

## 2.1.3 Synthesis of CdSe quantum dots by the wet chemical (hot-injection) method

The most common wet chemical route is the **hot-injection method**, which separates the **nucleation** and **growth** of the crystals to give dots of uniform size:

1. **Cadmium precursor:** cadmium oxide (CdO) is heated with **oleic acid** in a high-boiling solvent, **1-octadecene**, under nitrogen at about 250-300 °C. CdO dissolves forming a clear solution of cadmium oleate:
   CdO + 2 RCOOH → Cd(RCOO)_{2} + H_{2}O   (RCOOH = oleic acid)
2. **Selenium precursor:** selenium powder is dissolved in **trioctylphosphine (TOP)** to give TOP-Se (TOP=Se).
3. **Injection and nucleation:** the TOP-Se solution is **rapidly injected** into the hot cadmium solution. The sudden supersaturation causes a **burst of nucleation**: many tiny CdSe nuclei form at once.
   Cd(RCOO)_{2} + TOP=Se → CdSe + by-products
4. **Growth:** the temperature is lowered slightly (about 220-250 °C) and the nuclei **grow**. Samples taken at intervals change colour from **yellow-green to orange to red** as the dots grow larger; growth time controls the size.
5. **Quenching:** the reaction is stopped by cooling quickly to room temperature.
6. **Purification:** the dots are precipitated by adding methanol or acetone, separated by **centrifugation**, and re-dispersed in a non-polar solvent such as toluene or hexane. The oleate/TOP molecules remain bound to the surface as **capping ligands**.

:::fig Hot-injection synthesis of CdSe quantum dots
type: steps
cols: 3
Cd precursor | CdO + oleic acid in octadecene, 250-300 °C, N2 | blue
Se precursor | Se dissolved in trioctylphosphine | cream
Fast injection | burst of nucleation of CdSe | green
Growth | 220-250 °C; colour shifts green to red | pink
Quench | cool rapidly to stop growth | lav
Purify | precipitate, centrifuge, redisperse | grey
:::

**Applications of quantum dots:** QLED and QD-enhanced displays (pure colours), **quantum dot solar cells**, LEDs and lasers, photodetectors and infrared cameras, **biological imaging and labelling** (bright, stable fluorescent tags), sensors, and anti-counterfeiting inks.

## 2.1.4 Quantum dot sensitised solar cells (QDSSCs)

**Construction:**

- **Photoanode:** a transparent conducting glass (**FTO**, fluorine-doped tin oxide) coated with a **mesoporous TiO_{2}** film (TiO_{2} nanoparticles with a very large surface area). The TiO_{2} is **sensitised** by growing or attaching **quantum dots (CdS, CdSe, PbS)** on its surface.
- **Electrolyte:** a **polysulfide redox couple** (S^{2−}/S_{n}^{2−}) in water/methanol fills the pores.
- **Counter electrode:** a catalytic electrode such as **Cu_{2}S** (or Pt, carbon) on glass.

**Working principle:**

1. **Light absorption:** sunlight is absorbed by the quantum dots; electrons are excited from the valence band to the conduction band of the QDs (QD + hν → QD(e^{−} + h^{+})).
2. **Electron injection:** the excited electrons are injected into the **conduction band of TiO_{2}**, which lies at a lower energy.
3. **Transport:** the electrons move through the TiO_{2} network to the FTO and flow through the **external circuit** (doing work in the load) to the counter electrode.
4. **Reduction at the counter electrode:** the electrons reduce the oxidised polysulfide: S_{n}^{2−} + 2e^{−} → S_{n−1}^{2−} + S^{2−}.
5. **Regeneration of the QD:** the holes left in the QDs are filled by oxidising sulfide ions: S^{2−} + 2h^{+} → S, which joins polysulfide. The QDs are regenerated and the cycle repeats.

:::fig Quantum dot sensitised solar cell
type: draw
size: 460 124
poly 60 27.6 74 27.6 74 97.6 60 97.6 thin fill=blue
poly 190 27.6 204 27.6 204 97.6 190 97.6 thin fill=grey
poly 74 27.6 190 27.6 190 97.6 74 97.6 thin fill=white
circle 82.0 35.6 6.4 thin fill=cream
circle 95.0 35.6 6.4 thin fill=cream
circle 108.0 35.6 6.4 thin fill=cream
circle 121.0 35.6 6.4 thin fill=cream
circle 86.0 49 6.4 thin fill=cream
circle 99.0 49 6.4 thin fill=cream
circle 112.0 49 6.4 thin fill=cream
circle 125.0 49 6.4 thin fill=cream
circle 82.0 62.4 6.4 thin fill=cream
circle 95.0 62.4 6.4 thin fill=cream
circle 108.0 62.4 6.4 thin fill=cream
circle 121.0 62.4 6.4 thin fill=cream
circle 86.0 75.8 6.4 thin fill=cream
circle 99.0 75.8 6.4 thin fill=cream
circle 112.0 75.8 6.4 thin fill=cream
circle 125.0 75.8 6.4 thin fill=cream
circle 82.0 89.2 6.4 thin fill=cream
circle 95.0 89.2 6.4 thin fill=cream
circle 108.0 89.2 6.4 thin fill=cream
circle 121.0 89.2 6.4 thin fill=cream
circle 126.0 39.6 2.6 thin fill=pink
circle 130.0 53.6 2.6 thin fill=pink
circle 128.0 66.6 2.6 thin fill=pink
circle 130.0 80.6 2.6 thin fill=pink
circle 126.0 91.6 2.6 thin fill=pink
circle 96.0 95.6 2.6 thin fill=pink
circle 112.0 31.6 2.6 thin fill=pink
line 96 62.6 90 109.6 thin
dot 96.0 62.6
text 90 112 "TiO_{2}" center size=6.8
line 130 80.6 148 109.6 thin
dot 130.0 80.6
text 148 112 "quantum dot" center size=6.8
text 162 59 "S^{2−}/S_{n}^{2−}" center size=6.8
text 67 13 "FTO" center size=6.6
text 197 13 "Cu_{2}S" center size=6.6
text 132 13 "electrolyte" center size=6.6
arrow 22 47.6 56 47.6 gold
arrow 22 62.6 56 62.6 gold
arrow 22 77.6 56 77.6 gold
text 38 83 "sunlight" center size=6.6
line 268 73.6 312 73.6 navy
text 290 60 "TiO_{2} CB" center size=6.4
line 330 87.6 366 87.6 navy
line 330 33.6 366 33.6 navy
text 348 94 "QD: CB" center size=6.4
text 348 21 "QD: VB" center size=6.4
arrow 348 36.6 348 84.6 gold
text 352 47 "hν" left size=7
arrow 330 86.6 312 75.6 red
text 318 87 "e^{−}" center size=7
line 390 51.6 428 51.6 navy
text 409 39 "S^{2−}/S_{n}^{2−}" center size=6.4
arrow 390 49.6 367 35.6 red
text 384 31 "e^{−}" center size=7
text 338 7 "energy levels" center bold size=6.8
:::

**Advantages:** band gap (and hence absorbed light) **tunable by dot size**; very high light absorption; possibility of **multiple exciton generation** (one high-energy photon creating more than one electron-hole pair), which raises the theoretical efficiency limit; low-cost solution processing. Laboratory efficiencies above 15% have been reported. **Limitations:** stability of the electrolyte and QDs, toxicity of cadmium and lead. **Applications:** low-cost and flexible photovoltaics, building-integrated PV, power for portable electronics and sensors.

# 2.2 Polymers

## 2.2.1 Introduction

A **polymer** is a giant molecule (**macromolecule**) formed by the repeated linking of many small molecules called **monomers**. The number of repeating units in a chain is the **degree of polymerisation (n)**, and the molecular weight of the chain is n × (mass of the repeat unit). For example, ethylene CH_{2}=CH_{2} polymerises to polyethylene −(CH_{2}−CH_{2})_{n}−.

Polymerisation is of two main kinds: **addition (chain-growth)** polymerisation, where monomers with double bonds add on without losing any atoms (polyethylene, PVC, PMMA), and **condensation (step-growth)** polymerisation, where monomers with two functional groups join with the loss of a small molecule such as water (nylon-6,6, polyesters).

## 2.2.2 Number-average and weight-average molecular weight

A polymer sample contains chains of **different lengths**, so its molecular weight is an **average**.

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

**Number-average molecular weight** (each molecule counts equally; measured by osmometry and end-group analysis):

**M_{n} = Σ n_{i}M_{i} / Σ n_{i}**

**Weight-average molecular weight** (heavier molecules count more; measured by light scattering):

**M_{w} = Σ n_{i}M_{i}^{2} / Σ n_{i}M_{i} = Σ w_{i}M_{i} / Σ w_{i}**

where n_{i} is the number of molecules (or moles) of molecular weight M_{i} and w_{i} = n_{i}M_{i} their weight. Always **M_{w} ≥ M_{n}**. The ratio **PDI = M_{w}/M_{n}** (polydispersity index) measures the spread of chain lengths: PDI = 1 for a perfectly uniform polymer, about 1.5-2 or more for typical commercial polymers.

:::note Example 2
A polymer sample contains 100 molecules of molecular weight 10^{3}, 200 molecules of 10^{4} and 200 molecules of 10^{5}. Find M_{n}, M_{w} and PDI.
Σn_{i} = 500;  Σn_{i}M_{i} = 100(10^{3}) + 200(10^{4}) + 200(10^{5}) = 10^{5} + 2 × 10^{6} + 2 × 10^{7} = 2.21 × 10^{7}
M_{n} = 2.21 × 10^{7}/500 = **44,200**
Σn_{i}M_{i}^{2} = 100(10^{6}) + 200(10^{8}) + 200(10^{10}) = 10^{8} + 2 × 10^{10} + 2 × 10^{12} = 2.0201 × 10^{12}
M_{w} = 2.0201 × 10^{12}/2.21 × 10^{7} = **91,400**;  PDI = 91,400/44,200 = **2.07**
:::

:::note Example 3 (mole fractions)
In a sample, 20% of the molecules have molecular weight 15,000, 35% have 25,000 and 45% have 20,000. Find M_{n} and M_{w}.
M_{n} = Σx_{i}M_{i} = 0.20(15,000) + 0.35(25,000) + 0.45(20,000) = 3,000 + 8,750 + 9,000 = **20,750**
Σx_{i}M_{i}^{2} = 0.20(2.25 × 10^{8}) + 0.35(6.25 × 10^{8}) + 0.45(4 × 10^{8}) = 4.4375 × 10^{8}
M_{w} = 4.4375 × 10^{8}/20,750 = **21,386**;  PDI = 1.03 (nearly uniform)
:::

:::note Example 4 (weight fractions)
A polymer contains 30% by weight of chains of molecular weight 20,000 and 70% by weight of chains of 40,000. Find M_{w} and M_{n}.
M_{w} = Σw_{i}M_{i} = 0.3(20,000) + 0.7(40,000) = **34,000**
M_{n} = 1/Σ(w_{i}/M_{i}) = 1/(0.3/20,000 + 0.7/40,000) = 1/(3.25 × 10^{−5}) = **30,769**
:::

:::note Example 5 (degree of polymerisation)
Find the degree of polymerisation of a polyethylene sample of number-average molecular weight 28,000, and of PVC of M_{n} = 62,500.
Repeat unit of polyethylene −CH_{2}−CH_{2}− = 28 g/mol ⇒ n = 28,000/28 = **1000**
Repeat unit of PVC −CH_{2}−CHCl− = 62.5 g/mol ⇒ n = 62,500/62.5 = **1000**
:::

:::note Example 6
A polymer sample contains equal numbers of molecules of molecular weights 10,000 and 30,000. Find M_{n}, M_{w} and PDI.
M_{n} = (10,000 + 30,000)/2 = **20,000**
M_{w} = (10,000^{2} + 30,000^{2})/(10,000 + 30,000) = (1 × 10^{8} + 9 × 10^{8})/40,000 = **25,000**;  PDI = **1.25**
:::

:::note Example 7 (from masses)
A polymer blend contains 10 g of chains of molecular weight 10,000 and 5 g of chains of molecular weight 100,000. Find M_{n}, M_{w} and PDI.
M_{w} = Σw_{i}M_{i}/Σw_{i} = (10 × 10,000 + 5 × 100,000)/15 = 6 × 10^{5}/15 = **40,000**
M_{n} = total mass/total moles = 15/(10/10,000 + 5/100,000) = 15/(1.05 × 10^{−3}) = **14,286**;  PDI = **2.8**
A small mass of very long chains raises M_{w} much more than M_{n}.
:::

| Feature | Addition (chain-growth) polymerisation | Condensation (step-growth) polymerisation |
|---|---|---|
| Monomers | Contain a double bond (C=C) | Contain two (or more) reactive functional groups |
| By-product | None: polymer has the same composition as the monomer | Small molecule (H_{2}O, HCl, CH_{3}OH) eliminated |
| Mechanism | Free-radical, cationic or anionic chain reaction | Stepwise reaction between functional groups |
| Molecular weight build-up | High polymer forms quickly | Molecular weight increases slowly; high only at high conversion |
| Examples | Polyethylene, PVC, PMMA, polystyrene | Nylon-6,6, polyesters (PET), Bakelite |

## 2.2.3 Structure-property relationship of polymers

| Property | Structural factors that increase it | Examples |
|---|---|---|
| **Crystallinity** | Linear, regular chains (no bulky side groups or branches), stereoregular (isotactic) structure, strong intermolecular forces (H-bonds), slow cooling | HDPE (linear) is more crystalline than LDPE (branched); nylon is crystalline due to H-bonding; atactic polystyrene and PMMA are amorphous and transparent |
| **Strength** | High molecular weight (more chain entanglement), strong intermolecular forces (H-bonds, dipoles), high crystallinity, cross-linking, rigid aromatic rings in the chain | Nylon-6,6 and Kevlar are very strong; cross-linked Bakelite is hard and rigid |
| **Elasticity** | Long, flexible, coiled chains; weak interchain forces; amorphous structure; use above the glass transition temperature; **light** cross-linking to prevent chains slipping | Natural rubber after vulcanisation (sulphur cross-links), elastomers, spandex |
| **Chemical resistance** | High crystallinity (solvents cannot penetrate), non-polar or inert chains, strong C-F bonds, cross-linking, absence of reactive groups; polar polymers resist non-polar solvents and vice versa ("like dissolves like") | PTFE (Teflon) resists almost all chemicals; polyethylene resists acids; polyesters are attacked by alkalis |

**Glass transition temperature (T_{g}):** below T_{g} an amorphous polymer is hard and glassy; above T_{g} it is soft and rubbery. Rigid chains, bulky side groups and strong forces raise T_{g}; plasticisers lower it.

## 2.2.4 Nylon-6,6: synthesis, properties and 3D printing

**Synthesis:** nylon-6,6 is made by **condensation polymerisation** of **hexamethylenediamine** (6 carbon atoms) with **adipic acid** (6 carbon atoms). The two are first combined into a 1:1 salt (nylon salt), which is heated to about 270-280 °C under pressure; water is eliminated as amide bonds form:

**n H_{2}N−(CH_{2})_{6}−NH_{2} + n HOOC−(CH_{2})_{4}−COOH → [−NH−(CH_{2})_{6}−NH−CO−(CH_{2})_{4}−CO−]_{n} + 2n H_{2}O**

**Properties:** high tensile strength and toughness; excellent **abrasion resistance**; high melting point (about 265 °C); semi-crystalline due to **hydrogen bonding** between amide groups of neighbouring chains; good resistance to oils and many solvents; low friction; absorbs some moisture (which can change dimensions).

**Advantages in 3D printing:** nylon (polyamide) powders and filaments are used in **selective laser sintering (SLS)** and **fused deposition modelling (FDM)** to print **strong, tough, durable functional parts** — gears, hinges, snap-fits, brackets, drone and robot parts, enclosures and jigs — because of its strength, impact resistance, flexibility without cracking, wear and heat resistance, and good layer adhesion. Its main drawback in printing is moisture absorption, so filaments are kept dry.

## 2.2.5 Chlorinated polyvinyl chloride (CPVC)

**Synthesis:** CPVC is made by the **post-chlorination of PVC**. PVC resin, suspended in water, is treated with chlorine gas under **UV light** (free-radical chlorination); some hydrogen atoms in the chain are replaced by chlorine, raising the chlorine content from about 57% (PVC) to about **63-69%**:

**−(CH_{2}−CHCl)_{n}− + n Cl_{2} → −(CHCl−CHCl)_{n}− + n HCl**   (idealised)

**Properties:** higher glass transition temperature than PVC (about 110 °C vs about 80 °C), so it can be used with **hot water** up to about 90 °C; **flame retardant** and self-extinguishing; excellent resistance to acids, alkalis and salts; rigid, strong and a good electrical insulator; resistant to bacterial growth.

**Uses in device applications:** hot- and cold-water piping, cooling-water lines (including data-centre cooling), electrical **conduits** and cable trays, fire-safe enclosures and panels, sprinkler systems, and chemical-handling equipment in electronics manufacturing.

## 2.2.6 Polymethyl methacrylate (PMMA)

**Synthesis:** PMMA (acrylic, Plexiglas) is made by **free-radical addition polymerisation** of **methyl methacrylate** using an initiator such as benzoyl peroxide or AIBN at about 60-80 °C:

**n CH_{2}=C(CH_{3})COOCH_{3} → [−CH_{2}−C(CH_{3})(COOCH_{3})−]_{n}**

**Properties:** highly **transparent** (about 92% light transmission, better than glass), amorphous, lightweight (half the density of glass), shatter-resistant, good weather and UV resistance, T_{g} about 105 °C, good electrical insulator; scratches more easily than glass.

**Uses in device applications:** display covers and protective screens, **light-guide plates** in LCD backlights, lenses for LEDs and cameras, **plastic optical fibres**, touch-panel covers, instrument dials, and as a **resist** in electron-beam and photo-lithography for making microchips.

## 2.2.7 Polymers in smart devices (summary)

| Polymer | Key property | Use in devices |
|---|---|---|
| Polyimide (Kapton) | Heat-resistant (above 300 °C), flexible, insulating | Flexible printed circuits, substrates for foldable displays |
| PET | Transparent, flexible, cheap | Substrates for flexible electronics and touch films |
| PDMS (silicone) | Stretchable, transparent, biocompatible | Wearable sensors, microfluidic chips, soft robotics |
| Epoxy resins | Strong adhesion, insulating, cross-linked | Encapsulation of chips, PCB laminates (FR-4) |
| PTFE | Chemically inert, low dielectric loss | High-frequency cable insulation, RF circuit boards |
| PMMA | Transparent | Light guides, lenses, lithography resist |
| Nylon-6,6 | Strong, tough, wear-resistant | Connectors, cable ties, 3D-printed parts |
| PEDOT:PSS, polyaniline | Electrically conducting | Transparent electrodes, anti-static coatings, sensors |

# 2.3 Conducting Polymers

## 2.3.1 Introduction

Most polymers are insulators, but polymers with a **conjugated backbone** (alternating single and double bonds) can be made **electrically conducting** by **doping**: partial oxidation (p-doping) or reduction (n-doping) of the chain. Shirakawa, MacDiarmid and Heeger showed that doped polyacetylene conducts almost like a metal (**Nobel Prize in Chemistry, 2000**). Important conducting polymers: **polyacetylene, polyaniline (PANI), polypyrrole, polythiophene and PEDOT:PSS**.

## 2.3.2 Synthesis of polyaniline

Polyaniline is prepared by **chemical oxidative polymerisation** of aniline:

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

## 2.3.3 Conduction mechanism

- The **emeraldine base** form of polyaniline (half oxidised, containing amine −NH− and imine =N− nitrogens) is an **insulator**.
- When treated with a **protonic acid** (HCl), the imine nitrogens are **protonated** (**protonic acid doping**). The positive charges rearrange to form **radical cations** called **polarons** delocalised over several rings of the chain; Cl^{−} ions act as counter-ions.
- **Polarons (and bipolarons)** are the **charge carriers**. They move along the conjugated chain and **hop** between neighbouring chains, giving conductivity up to about 1-100 S/cm.
- The process is **reversible**: treating with a base (NH_{3}) removes the protons and the polymer becomes insulating again. This acid-base switching is used in sensors.

:::fig Conduction in polyaniline
type: flow
Emeraldine base | insulating; imine and amine nitrogens | blue
Protonic acid doping (HCl) | imine nitrogens protonated | cream
Polarons formed | radical cations delocalised on the chain | green
Conduction | polarons move along and hop between chains | pink
:::

## 2.3.4 Engineering applications of conducting polymers

- **Anti-static coatings** and packaging for electronic components; **EMI shielding** of electronic housings.
- **Corrosion protection** coatings for metals (polyaniline passivates steel).
- **Sensors:** gas sensors (NH_{3}, HCl), pH and humidity sensors, biosensors (conductivity changes with the environment).
- **Energy storage:** electrodes for rechargeable batteries and **supercapacitors**.
- **Electrochromic devices** (smart windows, displays) since the colour changes with oxidation state.
- **Organic electronics:** hole-injection layers in OLEDs (PEDOT:PSS), transparent electrodes, flexible circuits, artificial muscles (actuators).

## 2.3.5 Practice problems (with answers)

:::panel
1. A polymer sample has 30% molecules of MW 20,000, 40% of 30,000 and 30% of 60,000 (by number). Find M_{n} and M_{w}. Answer: M_{n} = 36,000; M_{w} = 1.56 × 10^{9}/36,000 = 43,333.
2. A quantum dot emits at 520 nm. What is its effective band gap? Answer: 1240/520 = 2.38 eV.
3. Why do smaller quantum dots emit bluer light? Answer: stronger confinement raises the band gap (term ∝ 1/R^{2}), so the emitted photons have higher energy.
4. Find the surface-to-volume ratio of a 4 nm (diameter) quantum dot. Answer: 6/d = 1.5 nm^{−1}.
5. Why is nylon-6,6 stronger and higher melting than polyethylene? Answer: hydrogen bonds between amide groups of neighbouring chains and high crystallinity.
6. Why is CPVC preferred over PVC for hot-water lines? Answer: its higher chlorine content raises T_{g} (about 110 °C vs 80 °C), giving heat resistance and flame retardancy.
7. Why does polyaniline lose its conductivity when treated with ammonia? Answer: ammonia removes the protons (de-doping), converting the emeraldine salt back to the insulating emeraldine base.
:::

# Quick Revision

:::panel
- Quantum dots: 2-10 nm semiconductor nanocrystals; quantum confinement when size is below the exciton Bohr radius; discrete levels; band gap increases as size decreases (smaller = bluer).
- Surface-to-volume ratio = 3/r: large in QDs; high reactivity; surface defects passivated by shells (CdSe/ZnS) and ligands.
- CdSe hot-injection: CdO + oleic acid in octadecene (250-300 °C) + fast injection of TOP-Se → nucleation → growth (colour green to red) → quench → purify.
- QDSSC: FTO / mesoporous TiO_{2} + QDs / polysulfide electrolyte / Cu_{2}S counter electrode; QD absorbs light, electron to TiO_{2}, external circuit, polysulfide regenerates the QD.
- M_{n} = Σn_{i}M_{i}/Σn_{i}; M_{w} = Σn_{i}M_{i}^{2}/Σn_{i}M_{i}; PDI = M_{w}/M_{n} ≥ 1.
- Crystallinity (linear, regular, H-bonds), strength (high MW, forces, cross-links), elasticity (flexible chains, light cross-links), chemical resistance (crystallinity, inert groups).
- Nylon-6,6: hexamethylenediamine + adipic acid, condensation; strong, tough, H-bonded; 3D printing of functional parts (SLS, FDM).
- CPVC: chlorination of PVC under UV; heat- and flame-resistant; hot-water pipes, conduits. PMMA: free-radical polymerisation of MMA; transparent; light guides, lenses, optical fibres, resists.
- Conducting polymers: conjugated + doping. Polyaniline: aniline + (NH_{4})_{2}S_{2}O_{8} in 1 M HCl at 0-5 °C → green emeraldine salt; protonic acid doping → polarons; sensors, anti-static, corrosion protection, batteries, supercapacitors.
:::

# 2.4 Important Exam Questions

:::panel
1. What are quantum dots? Explain their size-dependent properties: quantum confinement, surface-to-volume ratio and band gap.
2. Describe the synthesis of CdSe quantum dots by the wet chemical (hot-injection) method. Give applications of quantum dots.
3. Explain the construction, working and applications of a quantum dot sensitised solar cell.
4. Define number-average and weight-average molecular weight. A sample has 100 molecules of MW 10^{3}, 200 of 10^{4} and 200 of 10^{5}: calculate M_{n}, M_{w} and PDI.
5. Explain the structure-property relationship of polymers with respect to crystallinity, strength, elasticity and chemical resistance.
6. Give the synthesis and properties of nylon-6,6 and explain its advantages in 3D printing.
7. Give the synthesis, properties and device applications of CPVC and PMMA.
8. What are conducting polymers? Explain the synthesis and conduction mechanism of polyaniline.
9. Give the engineering applications of conducting polymers.
:::
