---
code: 1BPHEE102
subject: Physics of Electrical Engineering Materials
scheme: VTU 2025 Scheme
module: 5
title: Electrical Engineering Materials
syllabus: Rare earth materials, role in energy systems, electrical and magnetic phase diagram, examples and high magnetic field applications, ceramics: types, materials, applications, electrostriction, strain proportional to square of the electric field, comparison with piezoelectric effect, materials, applications, electrorheological (ER) materials, principle, viscosity changes under applied electric field, ER fluids, applications, magnetorheological (MR) materials, principle, magnetic field-induced change in viscosity, MR fluids, applications, numerical problems.
---

# 5.1 Rare Earth Materials

**Rare earth elements** are the 15 **lanthanides** (La, Ce, Pr, Nd, Pm, Sm, Eu, Gd, Tb, Dy, Ho, Er, Tm, Yb, Lu) together with **scandium and yttrium**: 17 elements. They are not really rare in the crust, but they are thinly spread and difficult to separate from each other. Main ores: bastnaesite, monazite, xenotime.

**Special property:** the partly filled **4f shell** lies deep inside the atom and is shielded by outer electrons. Therefore:

- **Large magnetic moments** (Dy, Ho: about 10 μ_{B}) and strong **magnetic anisotropy**: strong permanent magnets.
- **Sharp optical lines** that hardly depend on the crystal: phosphors, lasers (Nd:YAG), fibre amplifiers (Er).
- **Similar chemistry**, usually ions with charge 3+; Ce can also be 4+, so it stores and releases oxygen.

| Element | Use |
|---|---|
| Nd, Pr, Dy, Tb | NdFeB magnets for motors and wind generators |
| Sm | SmCo magnets for high temperature |
| La, Ce | NiMH batteries, catalysts, glass polishing |
| Eu, Tb, Y | Phosphors for LEDs and displays |
| Er, Yb | Fibre amplifiers and fibre lasers |
| Gd | MRI contrast agent, magnetic cooling |
| Y, Gd | REBCO superconductors, solid electrolytes (YSZ) |

# 5.2 Role of Rare Earths in Energy Systems

:::fig Rare earth materials in energy systems
type: draw
size: 460 145
poly 182.0 56 278.0 56 278.0 90 182.0 90 thin fill=cream
text 230.0 75.4 "Rare earth" center bold size=7.4
text 230.0 64.4 "materials" center bold size=7.4
poly 14.0 97 106.0 97 106.0 125 14.0 125 thin fill=blue
text 60.0 113.4 "Wind generator" center bold size=6.8
text 60.0 103.4 "NdFeB" center size=6.6
arrow 182.0 81 106.0 107 navy
poly 184.0 111 276.0 111 276.0 139 184.0 139 thin fill=pink
text 230.0 127.4 "EV motor" center bold size=6.8
text 230.0 117.4 "NdFeB + Dy" center size=6.6
arrow 230.0 90 230.0 111 navy
poly 354.0 97 446.0 97 446.0 125 354.0 125 thin fill=green
text 400.0 113.4 "LED light" center bold size=6.8
text 400.0 103.4 "Ce:YAG" center size=6.6
arrow 278.0 81 354.0 107 navy
poly 14.0 21 106.0 21 106.0 49 14.0 49 thin fill=blue
text 60.0 37.4 "NiMH battery" center bold size=6.8
text 60.0 27.4 "La, Ce" center size=6.6
arrow 182.0 65 106.0 39 navy
poly 184.0 7 276.0 7 276.0 35 184.0 35 thin fill=pink
text 230.0 23.4 "Fuel cell" center bold size=6.8
text 230.0 13.4 "YSZ, ceria" center size=6.6
arrow 230.0 56 230.0 35 navy
poly 354.0 21 446.0 21 446.0 49 354.0 49 thin fill=green
text 400.0 37.4 "Power cable" center bold size=6.8
text 400.0 27.4 "REBCO" center size=6.6
arrow 278.0 65 354.0 39 navy
:::

- **Wind energy:** generators with NdFeB magnets need no gearbox and no exciting current. A direct-drive generator uses about 600 kg of magnets per MW.
- **Electric vehicles:** permanent magnet synchronous motors with 1 to 2 kg of NdFeB are light and have an efficiency of about 95 %. Dy or Tb is added so that they keep the coercivity when hot.
- **Batteries:** LaNi_{5} type alloys store hydrogen in NiMH batteries.
- **Fuel cells:** yttria-stabilised zirconia (YSZ) and doped ceria conduct oxygen ions.
- **Lighting:** Ce:YAG phosphor makes white light in LEDs.
- **Grids:** REBCO tapes for cables, fault current limiters and strong magnets.

**Problems:** few producing countries, pollution by mining (radioactive thorium in the ore), changing prices. **Solutions:** recycling, less Dy by grain boundary diffusion, magnets without rare earths.

# 5.3 Electrical and Magnetic Phase Diagrams

A **phase diagram** shows which state (phase) of a material is stable at a given temperature, field, pressure or composition.

:::fig Magnetic and electrical phase diagrams of rare earth materials
type: draw
size: 460 152
poly 54.0 39.6 106.7 39.6 123.4 69.6 152.0 123.6 54.0 123.6 thin fill=pink
poly 106.7 39.6 165.0 39.6 163.1 73.6 152.0 123.6 123.4 69.6 thin fill=cream
poly 165.0 39.6 215.2 39.6 215.2 123.6 152.0 123.6 163.1 73.6 thin fill=blue
arrow 54.0 39.6 227.6 39.6 navy
arrow 54.0 39.6 54.0 135.6 navy
text 230.1 37 "T (K)" left size=7
text 54.0 140 "field H" center size=7
text 106.7 27 "T_{C} = 85" center size=6.8
text 165.0 27 "T_{N} = 179" center size=6.8
text 80.0 89 "ferro-" center size=6.8
text 80.0 79 "magnetic" center size=6.8
text 138.3 57 "helical" center size=6.6
text 138.3 48 "antiferro" center size=6.6
text 187.9 89 "para-" center size=6.8
text 187.9 79 "magnetic" center size=6.8
arrow 290.0 39.6 450.0 39.6 navy
arrow 290.0 39.6 290.0 135.6 navy
text 454.0 37 "p" left size=7
text 290.0 140 "T (K)" center size=7
poly 290.0 39.6 290.0 123.6 292.9 119.6 296.2 97.6 299.6 39.6 thin fill=pink
poly 314.0 39.6 316.6 44 319.3 48.1 321.9 52 324.6 55.7 327.2 59.1 329.8 62.4 332.5 65.4 335.1 68.2 337.8 70.7 340.4 73.1 343.0 75.2 345.7 77.1 348.3 78.8 351.0 80.2 353.6 81.5 356.2 82.5 358.9 83.2 361.5 83.8 364.2 84.1 366.8 84.2 369.4 84.1 372.1 83.8 374.7 83.2 377.4 82.5 380.0 81.5 382.6 80.2 385.3 78.8 387.9 77.1 390.6 75.2 393.2 73.1 395.8 70.7 398.5 68.2 401.1 65.4 403.8 62.4 406.4 59.1 409.0 55.7 411.7 52 414.3 48.1 417.0 44 419.6 39.6 thin fill=blue
line 295.8 97.6 324.0 121.6 thin
dot 295.8 97.6
text 327.0 119 "antiferromagnetic insulator" left size=6.8
text 366.8 55 "superconductor" center size=6.6
text 429.2 71 "metal" center size=6.8
line 366.8 84.2 366.8 92.2 cons
text 366.8 95.6 "93 K" center size=6.6
line 314.0 39.6 314.0 36.6 thin
text 314.0 28 "0.05" center size=6.4
line 366.8 39.6 366.8 36.6 thin
text 366.8 28 "0.16" center size=6.4
line 419.6 39.6 419.6 36.6 thin
text 419.6 28 "0.27" center size=6.4
text 134.0 7 "magnetic: dysprosium" center bold size=7
text 366.0 7 "electrical: YBCO, doping p" center bold size=7
:::

**Magnetic phase diagram (dysprosium).** At high temperature the 4f moments are disordered: **paramagnetic**. Below the Néel temperature T_{N} = 179 K they are ordered layer by layer in a spiral: **helical antiferromagnetic**. Below T_{C} = 85 K all moments stand parallel: **ferromagnetic**. A magnetic field stretches the ferromagnetic region to higher temperatures.

**Electrical phase diagram (rare earth cuprate).** The number of holes in the CuO_{2} planes is changed by doping.

| Doping p (holes per Cu) | State |
|---|---|
| Below 0.02 | **Antiferromagnetic insulator** |
| 0.05 to 0.27 | **Superconductor** (dome); T_{c} is largest at p = 0.16 |
| Above 0.27 | **Normal metal** |

:::panel
Shape of the dome: **T_{c} = T_{c,max}[1 − 82.6(p − 0.16)^{2}]**
:::

**Use of the diagrams:** they show the limits of temperature, field and composition for a magnet, a switch or a superconducting cable.

:::note Example 1 (superconducting dome)
YBCO has T_{c,max} = 93 K. Find T_{c} at p = 0.10. Can it be used in liquid nitrogen (77 K)?
T_{c} = 93[1 − 82.6 × (0.10 − 0.16)^{2}] = 93(1 − 0.297) = **65 K**. This is below 77 K, so it **cannot** be used in liquid nitrogen. The doping must be near 0.16.
:::

# 5.4 Rare Earth Magnets and High Field Applications

| Material | B_{r} (T) | (BH)_{max} (kJ/m^{3}) | T_{C} (°C) | Remark |
|---|---|---|---|---|
| Ferrite magnet | 0.4 | 30 | 450 | Cheap |
| Alnico | 1.2 | 45 | 850 | Stable with temperature, low H_{c} |
| SmCo_{5}, Sm_{2}Co_{17} | 0.9 to 1.1 | 160 to 240 | 720 to 820 | Works up to 300 to 500 °C, expensive |
| **Nd_{2}Fe_{14}B** | 1.2 to 1.45 | **280 to 420** | 312 | Strongest; use below 80 to 200 °C; rusts, needs a coating |

**High field applications**

- **MRI:** open scanners with NdFeB (0.2 to 0.4 T); inserts of REBCO in superconducting magnets.
- **Research and fusion magnets:** REBCO tapes make fields above **20 T**.
- **Particle accelerators:** undulators with NdFeB or SmCo poles.
- **Holmium and dysprosium pole pieces:** highest saturation (about 3.8 T), so they concentrate the flux of strong magnets.
- **Magnetic refrigeration:** Gd becomes warm when it is magnetised and cold when the field is removed.
- Magnetic bearings, separators, couplings, loudspeakers, hard disk drives.

:::note Example 2 (volume and pulling force of a magnet)
a) How much smaller can an NdFeB magnet (400 kJ/m^{3}) be than a ferrite magnet (30 kJ/m^{3}) for the same energy? b) Find the pulling force of a pole of 1.0 cm^{2} with B = 1.2 T on iron.
a) Volume ratio = 400/30 = **13 times smaller**.
b) F = B^{2}A/(2μ_{0}) = 1.2^{2} × 10^{−4}/(2 × 4π × 10^{−7}) = **57 N** (about 5.8 kg).
:::

# 5.5 Ceramics

**Ceramics** are inorganic, non-metallic solids with **ionic and covalent bonds** (oxides, nitrides, carbides). They are made by pressing a powder and **sintering** it at 1000 to 1800 °C.

**Properties:** high melting point, hard, brittle, chemically stable, low thermal expansion, usually good insulators.

:::fig Uses of ceramics in electrical engineering
type: draw
size: 460 119.6
poly 104.0 41.6 103.7 42.8 102.8 43.9 101.4 45 99.4 46.1 97.0 47.1 94.0 48 90.7 48.7 87.0 49.4 83.0 49.9 78.8 50.3 74.4 50.5 70.0 50.6 65.6 50.5 61.2 50.3 57.0 49.9 53.0 49.4 49.3 48.7 46.0 48 43.0 47.1 40.6 46.1 38.6 45 37.2 43.9 36.3 42.8 36.0 41.6 36.3 40.4 37.2 39.3 38.6 38.2 40.6 37.1 43.0 36.1 46.0 35.2 49.3 34.5 53.0 33.8 57.0 33.3 61.2 32.9 65.6 32.7 70.0 32.6 74.4 32.7 78.8 32.9 83.0 33.3 87.0 33.8 90.7 34.5 94.0 35.2 97.0 36.1 99.4 37.1 101.4 38.2 102.8 39.3 103.7 40.4 thin fill=cream
poly 63.0 45.6 77.0 45.6 77.0 57.6 63.0 57.6 thin fill=cream
poly 104.0 63.6 103.7 64.8 102.8 65.9 101.4 67 99.4 68.1 97.0 69.1 94.0 70 90.7 70.7 87.0 71.4 83.0 71.9 78.8 72.3 74.4 72.5 70.0 72.6 65.6 72.5 61.2 72.3 57.0 71.9 53.0 71.4 49.3 70.7 46.0 70 43.0 69.1 40.6 68.1 38.6 67 37.2 65.9 36.3 64.8 36.0 63.6 36.3 62.4 37.2 61.3 38.6 60.2 40.6 59.1 43.0 58.1 46.0 57.2 49.3 56.5 53.0 55.8 57.0 55.3 61.2 54.9 65.6 54.7 70.0 54.6 74.4 54.7 78.8 54.9 83.0 55.3 87.0 55.8 90.7 56.5 94.0 57.2 97.0 58.1 99.4 59.1 101.4 60.2 102.8 61.3 103.7 62.4 thin fill=cream
poly 63.0 67.6 77.0 67.6 77.0 79.6 63.0 79.6 thin fill=cream
poly 104.0 85.6 103.7 86.8 102.8 87.9 101.4 89 99.4 90.1 97.0 91.1 94.0 92 90.7 92.7 87.0 93.4 83.0 93.9 78.8 94.3 74.4 94.5 70.0 94.6 65.6 94.5 61.2 94.3 57.0 93.9 53.0 93.4 49.3 92.7 46.0 92 43.0 91.1 40.6 90.1 38.6 89 37.2 87.9 36.3 86.8 36.0 85.6 36.3 84.4 37.2 83.3 38.6 82.2 40.6 81.1 43.0 80.1 46.0 79.2 49.3 78.5 53.0 77.8 57.0 77.3 61.2 76.9 65.6 76.7 70.0 76.6 74.4 76.7 78.8 76.9 83.0 77.3 87.0 77.8 90.7 78.5 94.0 79.2 97.0 80.1 99.4 81.1 101.4 82.2 102.8 83.3 103.7 84.4 thin fill=cream
poly 63.0 89.6 77.0 89.6 77.0 101.6 63.0 101.6 thin fill=cream
poly 65.0 100.6 75.0 100.6 75.0 113.6 65.0 113.6 thin fill=grey
poly 66.0 21.6 74.0 21.6 74.0 33.6 66.0 33.6 thin fill=grey
text 70.0 7 "line insulator" center bold size=7
poly 156.0 41.6 224.0 41.6 224.0 93.6 156.0 93.6 thin fill=cream
poly 150.0 41.6 156.0 41.6 156.0 93.6 150.0 93.6 thin fill=grey
poly 224.0 41.6 230.0 41.6 230.0 93.6 224.0 93.6 thin fill=grey
line 156.0 48.6 214.0 48.6 navy
line 166.0 56.2 224.0 56.2 navy
line 156.0 63.8 214.0 63.8 navy
line 166.0 71.4 224.0 71.4 navy
line 156.0 79 214.0 79 navy
line 166.0 86.6 224.0 86.6 navy
text 190.0 7 "multilayer capacitor" center bold size=7
text 190.0 101 "BaTiO_{3} layers" center size=6.6
circle 300.0 67.6 27.0 thin fill=grey
circle 300.0 67.6 15.0 thin fill=white
line 289.6 73.6 274.0 82.6 gold
line 288.2 69.7 270.5 72.8 gold
line 288.2 65.5 270.5 62.4 gold
line 289.6 61.6 274.0 52.6 gold
text 300.0 7 "ferrite ring core" center bold size=7
arrow 370.0 67.6 434.0 67.6 navy
arrow 400.0 31.6 400.0 107.6 navy
text 438.0 65 "V" left size=7
text 405.0 105 "I" left size=7
pline 374.0 35.6 375.3 47.4 376.6 55.2 377.9 60.2 379.2 63.3 380.5 65.2 381.8 66.3 383.1 66.9 384.4 67.3 385.7 67.5 387.0 67.5 388.3 67.6 389.6 67.6 390.9 67.6 392.2 67.6 393.5 67.6 394.8 67.6 396.1 67.6 397.4 67.6 398.7 67.6 400.0 67.6 401.3 67.6 402.6 67.6 403.9 67.6 405.2 67.6 406.5 67.6 407.8 67.6 409.1 67.6 410.4 67.6 411.7 67.6 413.0 67.7 414.3 67.7 415.6 67.9 416.9 68.3 418.2 68.9 419.5 70 420.8 71.9 422.1 75 423.4 80 424.7 87.8 426.0 99.6 red
text 400.0 7 "ZnO varistor" center bold size=7
:::

| Type | Materials | Application |
|---|---|---|
| **Insulating** | Porcelain, steatite, Al_{2}O_{3}, AlN | Line insulators, spark plugs, substrates of ICs |
| **Dielectric** | BaTiO_{3}, TiO_{2} | Multilayer capacitors |
| **Piezoelectric** | PZT, BaTiO_{3} | Sensors, actuators, ultrasound |
| **Magnetic (ferrites)** | Mn-Zn, Ni-Zn; Ba and Sr ferrite | Cores for high frequency; permanent magnets |
| **Semiconducting** | ZnO, doped BaTiO_{3}, Mn-Ni oxides | Varistors, PTC and NTC thermistors |
| **Ion conducting** | YSZ, β-alumina | Oxygen sensors, fuel cells, batteries |
| **Superconducting** | YBCO, Bi-2223 | Cables, magnets |
| **Structural** | SiC, Si_{3}N_{4}, ZrO_{2} | Bearings, cutting tools, turbine parts, heating rods |

**Zinc oxide varistor (surge arrester).** Its resistance falls strongly above a certain voltage: I = kV^{α} with α = 25 to 50. It protects lines and devices against lightning and switching surges.

:::note Example 3 (varistor)
A ZnO varistor has α = 30. The voltage rises by 10 %. By which factor does the current rise? Compare it with a normal resistor.
I_{2}/I_{1} = (1.10)^{30} = **17.4**. In a resistor the current would rise by a factor of only 1.10. So the varistor takes the surge away and limits the voltage.
:::

# 5.6 Electrostriction

**Electrostriction** is a small change of size of **every dielectric** in an electric field. The strain is proportional to the **square of the field**.

:::panel
**Strain S = ME^{2}** (M in m^{2}/V^{2}) or S = QP^{2} (Q in m^{4}/C^{2}, P = polarization)
:::

**Reason:** the field moves the positive and negative ions in opposite directions. The bonds are not perfectly elastic (anharmonic), so the mean distance of the ions changes. If the field is reversed, the ions move the other way, but the change of size has the **same sign**.

**Why the strain is proportional to E^{2}:** the field first makes a polarization P = ε_{0}(ε_{r} − 1)E, which is proportional to E. The same field then pulls at these polarised charges, so the mechanical stress is proportional to P × E, that is to **E^{2}**. For a soft dielectric between two electrodes the stress is σ = ε_{0}ε_{r}E^{2}, and with Hooke's law S = σ/Y:

:::panel
**S = ε_{0}ε_{r}E^{2}/Y = ME^{2}** (Y = Young's modulus). E^{2} is never negative, so the sign of the strain does not depend on the direction of the field.
:::

:::fig Strain against field
type: draw
size: 460 121
arrow 36.0 33.6 186.0 33.6 navy
arrow 110.0 29.6 110.0 111.6 navy
text 190.0 31 "E" left size=7.4
text 115.0 109 "S" left size=7.4
pline 48.0 99.6 51.1 93.2 54.2 87.1 57.3 81.3 60.4 75.8 63.5 70.7 66.6 65.9 69.7 61.5 72.8 57.4 75.9 53.6 79.0 50.1 82.1 47 85.2 44.2 88.3 41.7 91.4 39.5 94.5 37.7 97.6 36.2 100.7 35.1 103.8 34.3 106.9 33.8 110.0 33.6 113.1 33.8 116.2 34.3 119.3 35.1 122.4 36.2 125.5 37.7 128.6 39.5 131.7 41.7 134.8 44.2 137.9 47 141.0 50.1 144.1 53.6 147.2 57.4 150.3 61.5 153.4 65.9 156.5 70.7 159.6 75.8 162.7 81.3 165.8 87.1 168.9 93.2 172.0 99.6 red
text 110.0 7 "electrostriction: S = ME^{2}" center bold size=7
arrow 256.0 69.6 406.0 69.6 navy
arrow 330.0 25.6 330.0 111.6 navy
text 410.0 67 "E" left size=7.4
text 335.0 109 "S" left size=7.4
pline 268.0 35.6 271.1 37.3 274.2 39 277.3 40.7 280.4 42.4 283.5 44.1 286.6 45.8 289.7 47.5 292.8 49.2 295.9 50.9 299.0 52.6 302.1 54.3 305.2 56 308.3 57.7 311.4 59.4 314.5 61.1 317.6 62.8 320.7 64.5 323.8 66.2 326.9 67.9 330.0 69.6 333.1 71.3 336.2 73 339.3 74.7 342.4 76.4 345.5 78.1 348.6 79.8 351.7 81.5 354.8 83.2 357.9 84.9 361.0 86.6 364.1 88.3 367.2 90 370.3 91.7 373.4 93.4 376.5 95.1 379.6 96.8 382.7 98.5 385.8 100.2 388.9 101.9 392.0 103.6 red
text 330.0 7 "piezoelectric: S = dE" center bold size=7
:::

| Property | Electrostriction | Piezoelectric effect |
|---|---|---|
| Relation | S = ME^{2} (quadratic) | S = dE (linear) |
| Field reversed | Same strain | Strain changes sign |
| Inverse effect (force gives voltage) | No | Yes |
| Materials | All dielectrics; large in relaxors | Only crystals without a centre of symmetry |
| Poling | Not needed | Needed for ceramics |
| Hysteresis | Very small | 10 to 15 % |
| Ageing | Very small | Present |
| Temperature | Strong influence | Smaller influence |
| Examples | PMN, PMN-PT, polyurethane | Quartz, PZT, BaTiO_{3}, PVDF |

:::note Example 4 (dielectric elastomer: artificial muscle)
A film of an elastomer has ε_{r} = 3.0 and Y = 1.0 MPa. The field is 50 MV/m. Find the stress and the strain. The film is 40 μm thick: which voltage is needed?
σ = ε_{0}ε_{r}E^{2} = 8.854 × 10^{−12} × 3.0 × (5.0 × 10^{7})^{2} = **66 kPa**.
S = σ/Y = 6.64 × 10^{4}/10^{6} = **0.066 = 6.6 %**. V = Ed = 5.0 × 10^{7} × 40 × 10^{−6} = **2.0 kV**.
:::

**Applications:** very exact **actuators** (nanometre steps) for deformable mirrors of telescopes and for optical benches, positioning in microscopes and chip production, sonar transducers, micro-pumps, valves.

:::note Example 5 (electrostrictive actuator)
A PMN layer has M = 1.5 × 10^{−16} m^{2}/V^{2}. The field is 1.0 MV/m. Find the strain and the change of length of a stack of 20 mm. What happens at 2.0 MV/m and at −1.0 MV/m?
S = ME^{2} = 1.5 × 10^{−16} × (10^{6})^{2} = **1.5 × 10^{−4}**. ΔL = 1.5 × 10^{−4} × 20 mm = **3.0 μm**.
At 2.0 MV/m the strain is **four times** larger (6.0 × 10^{−4}, before saturation). At −1.0 MV/m it is the same as at +1.0 MV/m.
:::

# 5.7 Electrorheological (ER) Materials

An **ER fluid** is a suspension of small, **polarisable particles** (1 to 100 μm; starch, silica gel, zeolite, polyaniline, TiO_{2}) in an **insulating oil** (silicone oil, mineral oil). In an electric field its **viscosity rises** very strongly within milliseconds (**Winslow effect**, 1949).

:::fig Electrorheological fluid without and with an electric field
type: draw
size: 460 110
poly 50 97.6 200 97.6 200 103.6 50 103.6 thin fill=grey
poly 50 21.6 200 21.6 200 27.6 50 27.6 thin fill=grey
poly 50 27.6 200 27.6 200 97.6 50 97.6 thin fill=blue
circle 89.1 40.4 4.8 thin fill=cream
circle 110.9 43.3 4.8 thin fill=cream
circle 66.0 57.1 4.8 thin fill=cream
circle 181.8 79.4 4.8 thin fill=cream
circle 161.1 47 4.8 thin fill=cream
circle 130.0 50.1 4.8 thin fill=cream
circle 86.2 86.5 4.8 thin fill=cream
circle 169.7 79.8 4.8 thin fill=cream
circle 99.1 69.7 4.8 thin fill=cream
circle 156.5 82.5 4.8 thin fill=cream
circle 176.7 39.5 4.8 thin fill=cream
circle 139.4 72.2 4.8 thin fill=cream
circle 121.4 39.6 4.8 thin fill=cream
circle 180.6 66.7 4.8 thin fill=cream
circle 138.5 58.7 4.8 thin fill=cream
circle 78.9 51.7 4.8 thin fill=cream
circle 63.3 69.7 4.8 thin fill=cream
circle 192.6 45.6 4.8 thin fill=cream
circle 161.1 69.1 4.8 thin fill=cream
circle 112.8 87.4 4.8 thin fill=cream
circle 102.1 35.1 4.8 thin fill=cream
circle 63.1 44.1 4.8 thin fill=cream
circle 190.5 58.3 4.8 thin fill=cream
circle 149.0 43 4.8 thin fill=cream
circle 89.9 57.6 4.8 thin fill=cream
circle 170.0 62.5 4.8 thin fill=cream
circle 76.3 37.5 4.8 thin fill=cream
circle 189.1 88.5 4.8 thin fill=cream
circle 121.1 64.1 4.8 thin fill=cream
circle 58.4 81.5 4.8 thin fill=cream
circle 98.1 81.4 4.8 thin fill=cream
circle 130.7 85.2 4.8 thin fill=cream
circle 191.1 69.7 4.8 thin fill=cream
circle 179.7 55.4 4.8 thin fill=cream
text 125 7 "no field: thin fluid" center bold size=7
poly 260 97.6 410 97.6 410 103.6 260 103.6 thin fill=grey
poly 260 21.6 410 21.6 410 27.6 260 27.6 thin fill=grey
poly 260 27.6 410 27.6 410 97.6 260 97.6 thin fill=blue
circle 275.0 32.6 4.8 thin fill=cream
circle 275.0 42.6 4.8 thin fill=cream
circle 275.0 52.6 4.8 thin fill=cream
circle 275.0 62.6 4.8 thin fill=cream
circle 275.0 72.6 4.8 thin fill=cream
circle 275.0 82.6 4.8 thin fill=cream
circle 275.0 92.6 4.8 thin fill=cream
circle 299.0 32.6 4.8 thin fill=cream
circle 299.0 42.6 4.8 thin fill=cream
circle 299.0 52.6 4.8 thin fill=cream
circle 299.0 62.6 4.8 thin fill=cream
circle 299.0 72.6 4.8 thin fill=cream
circle 299.0 82.6 4.8 thin fill=cream
circle 299.0 92.6 4.8 thin fill=cream
circle 323.0 32.6 4.8 thin fill=cream
circle 323.0 42.6 4.8 thin fill=cream
circle 323.0 52.6 4.8 thin fill=cream
circle 323.0 62.6 4.8 thin fill=cream
circle 323.0 72.6 4.8 thin fill=cream
circle 323.0 82.6 4.8 thin fill=cream
circle 323.0 92.6 4.8 thin fill=cream
circle 347.0 32.6 4.8 thin fill=cream
circle 347.0 42.6 4.8 thin fill=cream
circle 347.0 52.6 4.8 thin fill=cream
circle 347.0 62.6 4.8 thin fill=cream
circle 347.0 72.6 4.8 thin fill=cream
circle 347.0 82.6 4.8 thin fill=cream
circle 347.0 92.6 4.8 thin fill=cream
circle 371.0 32.6 4.8 thin fill=cream
circle 371.0 42.6 4.8 thin fill=cream
circle 371.0 52.6 4.8 thin fill=cream
circle 371.0 62.6 4.8 thin fill=cream
circle 371.0 72.6 4.8 thin fill=cream
circle 371.0 82.6 4.8 thin fill=cream
circle 371.0 92.6 4.8 thin fill=cream
circle 395.0 32.6 4.8 thin fill=cream
circle 395.0 42.6 4.8 thin fill=cream
circle 395.0 52.6 4.8 thin fill=cream
circle 395.0 62.6 4.8 thin fill=cream
circle 395.0 72.6 4.8 thin fill=cream
circle 395.0 82.6 4.8 thin fill=cream
circle 395.0 92.6 4.8 thin fill=cream
text 416 98 "+" left bold size=8
text 416 22 "−" left bold size=8
text 335 7 "field on: chains, thick" center bold size=7
:::

**Principle**

1. Without a field the particles are spread evenly. The fluid flows like oil.
2. In a field of 1 to 5 kV/mm each particle becomes a **dipole**.
3. The dipoles attract each other and make **chains** from one electrode to the other.
4. To make the fluid flow, the chains must be broken. The fluid behaves like a soft solid up to the **yield stress τ_{y}**.
5. Field off: heat motion destroys the chains, and the fluid is thin again. The change is **reversible**.

:::panel
**Bingham model: τ = τ_{y}(E) + ηγ′** (γ′ = shear rate); flow only when τ > τ_{y}
**τ_{y} is proportional to E^{2}** (at not too high fields); apparent viscosity η_{a} = η + τ_{y}/γ′
:::

:::fig Flow curves of an ER fluid (Bingham model)
type: draw
size: 460 124
arrow 100 9.6 330 9.6 navy
arrow 100 9.6 100 107.6 navy
text 334 7 "shear rate γ′ (s^{−1})" left size=7
text 100 112 "shear stress τ" center size=7
line 100 9.6 300 23.6 red
text 306 21 "E = 0" left size=7
line 100 27.6 300 41.6 red
text 306 39 "2 kV/mm" left size=7
text 95 25 "τ_{y}" right size=7
line 100 81.6 300 95.6 red
text 306 93 "4 kV/mm" left size=7
text 95 79 "τ_{y}" right size=7
:::

**Reading the curves:** without a field the fluid is Newtonian (line through zero). With a field the line is moved up by τ_{y}. The slope η hardly changes. So the **apparent viscosity is largest at small shear rates**.

:::note Example 6 (ER fluid)
An ER fluid has η = 0.10 Pa s and τ_{y} = 1.0 kPa at 2 kV/mm. The gap is 1 mm and the shear rate is 500 s^{−1}. Find the voltage and the shear stress at 4 kV/mm, and compare it with the stress without a field.
Voltage = 4 kV/mm × 1 mm = **4 kV**. τ_{y} = 1.0 × (4/2)^{2} = 4.0 kPa.
τ = 4000 + 0.10 × 500 = **4050 Pa**. Without field: 50 Pa. The fluid is about **81 times** stiffer.
:::

**Applications:** clutches and brakes, shock absorbers, valves without moving parts, haptic gloves, polishing, robot grippers. **Limits:** high voltage, low yield stress (2 to 10 kPa), sensitive to water, particles settle.

# 5.8 Magnetorheological (MR) Materials

An **MR fluid** contains small **magnetic particles** (carbonyl iron, 1 to 10 μm, 20 to 40 % of the volume) in oil or water with additives against settling. In a **magnetic field** the particles become magnetic dipoles, make **chains along the field**, and the fluid becomes almost solid within milliseconds.

:::fig Magnetorheological damper
type: draw
size: 460 103
poly 40.0 20.6 290.0 20.6 290.0 68.6 40.0 68.6 thin fill=grey
poly 48.0 27.6 282.0 27.6 282.0 61.6 48.0 61.6 thin fill=blue
poly 160.0 31.6 198.0 31.6 198.0 57.6 160.0 57.6 thin fill=cream
poly 198.0 40.6 350.0 40.6 350.0 48.6 198.0 48.6 thin fill=grey
poly 172.0 51.6 186.0 51.6 186.0 57.6 172.0 57.6 thin fill=pink
poly 172.0 31.6 186.0 31.6 186.0 37.6 172.0 37.6 thin fill=pink
poly 48.0 27.6 74.0 27.6 74.0 61.6 48.0 61.6 thin fill=white
line 74.0 27.6 74.0 61.6 thick
circle 163.0 59.6 1.3 thin fill=grey
circle 163.0 29.6 1.3 thin fill=grey
circle 167.0 59.6 1.3 thin fill=grey
circle 167.0 29.6 1.3 thin fill=grey
circle 171.0 59.6 1.3 thin fill=grey
circle 171.0 29.6 1.3 thin fill=grey
circle 175.0 59.6 1.3 thin fill=grey
circle 175.0 29.6 1.3 thin fill=grey
circle 179.0 59.6 1.3 thin fill=grey
circle 179.0 29.6 1.3 thin fill=grey
circle 183.0 59.6 1.3 thin fill=grey
circle 183.0 29.6 1.3 thin fill=grey
circle 187.0 59.6 1.3 thin fill=grey
circle 187.0 29.6 1.3 thin fill=grey
circle 191.0 59.6 1.3 thin fill=grey
circle 191.0 29.6 1.3 thin fill=grey
circle 195.0 59.6 1.3 thin fill=grey
circle 195.0 29.6 1.3 thin fill=grey
arrow 358.0 44.6 384.0 44.6 red
arrow 384.0 44.6 358.0 44.6 red
text 390.0 42 "motion" left size=6.8
line 61.0 44.6 58.0 88.6 thin
dot 61.0 44.6
text 58.0 91 "gas" center size=6.8
line 110.0 48.6 120.0 88.6 thin
dot 110.0 48.6
text 120.0 91 "MR fluid" center size=6.8
line 179.0 54.6 190.0 88.6 thin
dot 179.0 54.6
text 190.0 91 "coil in the piston" center size=6.8
line 192.0 59.6 276.0 88.6 thin
dot 192.0 59.6
text 276.0 91 "narrow gap with chains" center size=6.8
line 320.0 44.6 330.0 14.6 thin
dot 320.0 44.6
text 330.0 7 "piston rod" center size=6.8
:::

**Principle:** the same as in an ER fluid, but the field is magnetic. The yield stress is controlled by the current of a coil: **τ = τ_{y}(B) + ηγ′**. It grows with B and reaches a limit when the iron particles are saturated.

**Three ways of working**

:::fig Working modes of an MR fluid
type: draw
size: 460 120.6
poly 24 82.6 116 82.6 116 98.6 24 98.6 thin fill=grey
poly 24 36.6 116 36.6 116 52.6 24 52.6 thin fill=grey
poly 24 52.6 116 52.6 116 82.6 24 82.6 thin fill=blue
circle 32.0 56.6 3.2 thin fill=cream
circle 32.0 63.8 3.2 thin fill=cream
circle 32.0 71 3.2 thin fill=cream
circle 32.0 78.2 3.2 thin fill=cream
circle 43.0 56.6 3.2 thin fill=cream
circle 43.0 63.8 3.2 thin fill=cream
circle 43.0 71 3.2 thin fill=cream
circle 43.0 78.2 3.2 thin fill=cream
circle 54.0 56.6 3.2 thin fill=cream
circle 54.0 63.8 3.2 thin fill=cream
circle 54.0 71 3.2 thin fill=cream
circle 54.0 78.2 3.2 thin fill=cream
circle 65.0 56.6 3.2 thin fill=cream
circle 65.0 63.8 3.2 thin fill=cream
circle 65.0 71 3.2 thin fill=cream
circle 65.0 78.2 3.2 thin fill=cream
circle 76.0 56.6 3.2 thin fill=cream
circle 76.0 63.8 3.2 thin fill=cream
circle 76.0 71 3.2 thin fill=cream
circle 76.0 78.2 3.2 thin fill=cream
circle 87.0 56.6 3.2 thin fill=cream
circle 87.0 63.8 3.2 thin fill=cream
circle 87.0 71 3.2 thin fill=cream
circle 87.0 78.2 3.2 thin fill=cream
circle 98.0 56.6 3.2 thin fill=cream
circle 98.0 63.8 3.2 thin fill=cream
circle 98.0 71 3.2 thin fill=cream
circle 98.0 78.2 3.2 thin fill=cream
circle 109.0 56.6 3.2 thin fill=cream
circle 109.0 63.8 3.2 thin fill=cream
circle 109.0 71 3.2 thin fill=cream
circle 109.0 78.2 3.2 thin fill=cream
arrow 4 67.6 22 67.6 red
arrow 118 67.6 136 67.6 red
text 70 7 "valve mode" center bold size=7
text 70 88 "N" center bold size=7.2
text 70 42 "S" center bold size=7.2
poly 169 82.6 261 82.6 261 98.6 169 98.6 thin fill=grey
poly 169 36.6 261 36.6 261 52.6 169 52.6 thin fill=grey
poly 169 52.6 261 52.6 261 82.6 169 82.6 thin fill=blue
circle 173.1 56.6 3.2 thin fill=cream
circle 175.7 63.8 3.2 thin fill=cream
circle 178.3 71 3.2 thin fill=cream
circle 180.9 78.2 3.2 thin fill=cream
circle 184.1 56.6 3.2 thin fill=cream
circle 186.7 63.8 3.2 thin fill=cream
circle 189.3 71 3.2 thin fill=cream
circle 191.9 78.2 3.2 thin fill=cream
circle 195.1 56.6 3.2 thin fill=cream
circle 197.7 63.8 3.2 thin fill=cream
circle 200.3 71 3.2 thin fill=cream
circle 202.9 78.2 3.2 thin fill=cream
circle 206.1 56.6 3.2 thin fill=cream
circle 208.7 63.8 3.2 thin fill=cream
circle 211.3 71 3.2 thin fill=cream
circle 213.9 78.2 3.2 thin fill=cream
circle 217.1 56.6 3.2 thin fill=cream
circle 219.7 63.8 3.2 thin fill=cream
circle 222.3 71 3.2 thin fill=cream
circle 224.9 78.2 3.2 thin fill=cream
circle 228.1 56.6 3.2 thin fill=cream
circle 230.7 63.8 3.2 thin fill=cream
circle 233.3 71 3.2 thin fill=cream
circle 235.9 78.2 3.2 thin fill=cream
circle 239.1 56.6 3.2 thin fill=cream
circle 241.7 63.8 3.2 thin fill=cream
circle 244.3 71 3.2 thin fill=cream
circle 246.9 78.2 3.2 thin fill=cream
circle 250.1 56.6 3.2 thin fill=cream
circle 252.7 63.8 3.2 thin fill=cream
circle 255.3 71 3.2 thin fill=cream
circle 257.9 78.2 3.2 thin fill=cream
arrow 201 105.6 233 105.6 red
text 215 7 "shear mode" center bold size=7
poly 314 76.6 406 76.6 406 92.6 314 92.6 thin fill=grey
poly 314 36.6 406 36.6 406 52.6 314 52.6 thin fill=grey
poly 314 52.6 406 52.6 406 76.6 314 76.6 thin fill=blue
circle 322.0 56.6 3.2 thin fill=cream
circle 322.0 63.8 3.2 thin fill=cream
circle 322.0 71 3.2 thin fill=cream
circle 333.0 56.6 3.2 thin fill=cream
circle 333.0 63.8 3.2 thin fill=cream
circle 333.0 71 3.2 thin fill=cream
circle 344.0 56.6 3.2 thin fill=cream
circle 344.0 63.8 3.2 thin fill=cream
circle 344.0 71 3.2 thin fill=cream
circle 355.0 56.6 3.2 thin fill=cream
circle 355.0 63.8 3.2 thin fill=cream
circle 355.0 71 3.2 thin fill=cream
circle 366.0 56.6 3.2 thin fill=cream
circle 366.0 63.8 3.2 thin fill=cream
circle 366.0 71 3.2 thin fill=cream
circle 377.0 56.6 3.2 thin fill=cream
circle 377.0 63.8 3.2 thin fill=cream
circle 377.0 71 3.2 thin fill=cream
circle 388.0 56.6 3.2 thin fill=cream
circle 388.0 63.8 3.2 thin fill=cream
circle 388.0 71 3.2 thin fill=cream
circle 399.0 56.6 3.2 thin fill=cream
circle 399.0 63.8 3.2 thin fill=cream
circle 399.0 71 3.2 thin fill=cream
arrow 360 114.6 360 94.6 red
arrow 360 18.6 360 35.6 red
text 360 7 "squeeze mode" center bold size=7
:::

- **Valve mode:** the fluid flows between two fixed poles. The field closes the gap like a valve: dampers.
- **Shear mode:** one pole moves parallel to the other: clutches and brakes.
- **Squeeze mode:** the poles move towards each other: large forces, small movements (some millimetres), vibration control.

**Change of viscosity with the field:** the yield stress grows about with B^{2} at small fields, then with B^{3/2}, and stays constant when the iron is saturated.

| B (T) | 0 | 0.2 | 0.4 | 0.6 | 0.8 |
|---|---|---|---|---|---|
| Yield stress of a typical MR fluid (kPa, approximate) | 0 | 13 | 30 | 42 | 48 |

**Applications:** adaptive **shock absorbers** of cars, dampers for bridges and high buildings against wind and earthquakes, washing machines, brakes and clutches, artificial knees, polishing of lenses.

**Working of the MR damper:** the piston pushes the fluid through a narrow ring gap. A coil in the piston makes a field across the gap. More current makes stronger chains, and a higher pressure is needed to press the fluid through. A computer changes the damping force about 500 times per second.

| Property | ER fluid | MR fluid |
|---|---|---|
| Field | Electric, 1 to 5 kV/mm | Magnetic, up to about 1 T |
| Particles | Polarisable, non-metallic | Iron |
| Yield stress | 2 to 10 kPa | **50 to 100 kPa** |
| Supply | High voltage, very small current | Low voltage (12 V), 1 to 2 A |
| Temperature range | +10 to 90 °C | −40 to 150 °C |
| Influence of dirt and water | Strong | Small |
| Density | Low (1000 to 2000 kg/m^{3}) | High (3000 to 4000 kg/m^{3}) |

**Other MR materials:** MR **elastomers** (iron particles in rubber: stiffness controlled by the field), MR foams and greases.

:::note Example 7 (MR brake)
A disc turns in an MR fluid with a yield stress of 40 kPa. The active ring has the radii 20 mm and 50 mm. Find the brake torque for both faces (viscous part neglected).
One face: T = (2π/3)τ_{y}(r_{o}^{3} − r_{i}^{3}) = 2.094 × 4 × 10^{4} × (1.25 × 10^{−4} − 8 × 10^{−6}) = 9.8 N m.
Both faces: **19.6 N m**. When the current is switched off, the torque almost disappears.
:::

# 5.9 Practice (with answers)

:::panel
1. How many rare earth elements are there? (**17**)
2. Which shell gives them their magnetic moment? (**4f**)
3. Which magnet is the strongest? (**Nd_{2}Fe_{14}B**)
4. Which magnet is better at 350 °C, SmCo or NdFeB? (**SmCo**)
5. At which doping is T_{c} of a cuprate largest? (**0.16**)
6. Which ceramic is used in a surge arrester? (**ZnO**)
7. The field is made three times larger. How does the electrostrictive strain change? (**9 times**)
8. d = 400 pm/V, E = 1 MV/m. Find the piezoelectric strain. (**4 × 10^{−4}**)
9. Which fluid needs a high voltage, ER or MR? (**ER**)
10. Which law describes ER and MR fluids? (**Bingham: τ = τ_{y} + ηγ′**)
:::

# 5.10 Quick Revision

:::panel
**Rare earths:** 15 lanthanides + Sc + Y; 4f electrons; magnets, phosphors, lasers, batteries.
**Energy systems:** wind generators, EV motors, NiMH, fuel cells, REBCO cables.
**Phase diagrams:** Dy: ferro below 85 K, helical antiferro up to 179 K, para above. Cuprate: insulator, dome, metal.
**Magnets:** NdFeB up to 420 kJ/m^{3}; SmCo for high temperature; F = B^{2}A/(2μ_{0}).
**Ceramics:** insulating, dielectric, piezo, ferrite, semiconducting (ZnO: I = kV^{α}), ion conducting, structural.
**Electrostriction:** S = ME^{2}, same sign for both field directions. **Piezo:** S = dE.
**ER:** electric field, polarised particles, chains, τ_{y} ∝ E^{2}. **MR:** iron particles, magnetic field, 50 to 100 kPa.
:::

# 5.11 Important Exam Questions

:::panel
1. What are rare earth materials? Explain their properties and uses.
2. Explain the role of rare earth materials in energy systems.
3. Explain the electrical and magnetic phase diagrams with examples.
4. Explain rare earth magnets and their high magnetic field applications.
5. What are ceramics? Classify them and give their applications.
6. What is electrostriction? Show that the strain is proportional to the square of the field.
7. Compare electrostriction with the piezoelectric effect. Give materials and applications.
8. Explain the principle of electrorheological materials and the change of viscosity in an electric field.
9. Explain magnetorheological materials. Describe an MR damper.
10. Compare ER and MR fluids.
11. Numericals: electrostrictive strain, shear stress of an ER fluid, torque of an MR brake, force of a magnet.
:::
