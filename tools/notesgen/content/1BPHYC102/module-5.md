---
code: 1BPHYC102
subject: Physics for Sustainable Structural Systems
scheme: VTU 2025 Scheme
module: 5
title: Smart Materials for Sustainable Structures
syllabus: Types of smart materials, piezoelectric, magnetostrictive, electrostrictive, electrorheological, magnetorheological materials, shape memory alloys, phase transformation in shape memory alloys, overview of sensor technology, uses of sensors in intelligent structures, classification of sensors, temperature sensor, vibration sensor, strain gauge sensors, basic concepts of structural health monitoring.
---

# 5.1 Smart Materials for Sustainable Structures

A **smart (intelligent) material** feels a change around it (stress, temperature, electric or magnetic field) and answers with a **useful, reversible change** of its own (shape, voltage, stiffness, viscosity).

**A smart structure** has three parts, like a living body: **sensor** (nerves) → **controller** (brain) → **actuator** (muscles).

| Material | Input | Output | Use in structures |
|---|---|---|---|
| **Piezoelectric** | Stress ↔ electric field | Charge ↔ strain | Sensors, actuators, energy from traffic |
| **Magnetostrictive** | Magnetic field ↔ stress | Strain ↔ magnetization | Sensors for cables, actuators |
| **Electrostrictive** | Electric field | Strain (∝ E^{2}) | Exact positioning |
| **Electrorheological** | Electric field | Viscosity | Dampers, clutches |
| **Magnetorheological** | Magnetic field | Viscosity | **Dampers of bridges and buildings** |
| **Shape memory alloy** | Temperature, stress | Shape, large elastic strain | Bracing, prestress, joints |
| **Others:** optical fibre, self-healing concrete, thermochromic glass | Strain, cracks, heat | Light signal, closed crack, colour | Monitoring, long life, saving of energy |

**Why sustainable?** Damage is found early, the structure lives longer, less material and energy is needed, and vibrations are reduced without massive walls.

# 5.2 Piezoelectric Materials

**Direct effect** (Curie brothers, 1880): pressure on certain crystals makes **electric charges** on their faces → **sensor**. **Inverse effect:** a voltage changes the **size** of the crystal → **actuator**.

:::panel
**Direct: q = dF** (d = piezoelectric constant, C/N). **Inverse: S = dE** (m/V, the same number)
Voltage of a disc: **V = q/C = dFt/(ε_{0}ε_{r}A)**
:::

:::fig Direct and inverse piezoelectric effect
type: draw
size: 460 123.6
poly 42 49.6 98 49.6 98 89.6 42 89.6 thin fill=cream
poly 42 89.6 98 89.6 98 92.6 42 92.6 thin fill=grey
poly 42 46.6 98 46.6 98 49.6 42 49.6 thin fill=grey
pline 98.0 91.1 118.0 91.1 118.0 77.6 navy
pline 98.0 48.1 118.0 48.1 118.0 61.6 navy
circle 118.0 69.6 8.0 thin fill=cream
text 118 67 "0" center bold size=7
text 78 7 "no force: no charge" center bold size=7
poly 160 53.6 220 53.6 220 85.6 160 85.6 thin fill=cream
poly 160 85.6 220 85.6 220 88.6 160 88.6 thin fill=grey
poly 160 50.6 220 50.6 220 53.6 160 53.6 thin fill=grey
pline 220.0 87.1 240.0 87.1 240.0 77.6 navy
pline 220.0 52.1 240.0 52.1 240.0 61.6 navy
circle 240.0 69.6 8.0 thin fill=cream
text 240 67 "V" center bold size=7
text 168 78 "+" center bold size=7.6
text 168 56 "−" center bold size=7.6
text 182.7 78 "+" center bold size=7.6
text 182.7 56 "−" center bold size=7.6
text 197.3 78 "+" center bold size=7.6
text 197.3 56 "−" center bold size=7.6
text 212 78 "+" center bold size=7.6
text 212 56 "−" center bold size=7.6
arrow 190 109.6 190 90.6 red
arrow 190 29.6 190 48.6 red
text 195 103 "F" left size=7
text 198 7 "pressed: + and −" center bold size=7
poly 283 45.6 337 45.6 337 93.6 283 93.6 thin fill=cream
poly 283 93.6 337 93.6 337 96.6 283 96.6 thin fill=grey
poly 283 42.6 337 42.6 337 45.6 283 45.6 thin fill=grey
pline 337.0 95.1 357.0 95.1 357.0 77.6 navy
pline 337.0 44.1 357.0 44.1 357.0 61.6 navy
circle 357.0 69.6 8.0 thin fill=cream
text 357 67 "V" center bold size=7
text 291 86 "−" center bold size=7.6
text 291 48 "+" center bold size=7.6
text 303.7 86 "−" center bold size=7.6
text 303.7 48 "+" center bold size=7.6
text 316.3 86 "−" center bold size=7.6
text 316.3 48 "+" center bold size=7.6
text 329 86 "−" center bold size=7.6
text 329 48 "+" center bold size=7.6
arrow 310 98.6 310 117.6 red
arrow 310 40.6 310 21.6 red
text 315 111 "F" left size=7
text 318 7 "pulled: signs change" center bold size=7
poly 400 43.6 440 43.6 440 95.6 400 95.6 thin fill=cream
pline 403.0 37.6 437.0 37.6 437.0 102.6 403.0 102.6 403.0 37.6 dash
arrow 448 95.6 448 105.6 red
arrow 448 43.6 448 33.6 red
text 420 67 "~ voltage" center size=6.4
text 420 7 "inverse effect" center bold size=7
:::

**Cause:** the crystal has **no centre of symmetry**. When it is pressed, the centres of the positive and negative ions move apart and make a dipole. Ceramics must first be **poled** in a strong field. Above the **Curie temperature** the effect is lost.

| Material | d_{33} (pC/N) | Remarks |
|---|---|---|
| Quartz | 2.3 | Very stable: clocks, force sensors |
| **PZT** (lead zirconate titanate) | 200 to 600 | Strong: actuators, ultrasound |
| BaTiO_{3} | 190 | Free from lead |
| PVDF (plastic film) | −33 | Flexible film sensors |

**In structures:** PZT patches in concrete ("smart aggregate") send and receive waves and show cracks; accelerometers; energy harvesting in floors and roads.

:::note Example 1 (piezoelectric sensor)
A PZT disc (d = 400 pC/N, ε_{r} = 1800, thickness 1.0 mm, area 1.0 cm^{2}) carries a force of 100 N. Find the charge and the voltage.
q = 400 × 10^{−12} × 100 = **40 nC**. C = ε_{0}ε_{r}A/t = 8.854 × 10^{−12} × 1800 × 10^{−4}/10^{−3} = 1.59 nF.
V = q/C = 40/1.59 = **25 V**.
:::

# 5.3 Magnetostrictive Materials

**Magnetostriction (Joule effect, 1842):** a ferromagnetic body changes its length when it is magnetised. The magnetic domains turn into the direction of the field. **Villari effect (inverse):** stress changes the magnetization → sensor.

:::panel
**λ = ΔL/L** (saturation value λ_{s}). The strain does not depend on the sign of the field (about H^{2} at small fields)
:::

| Material | λ_{s} (10^{−6}) |
|---|---|
| Nickel | −34 (becomes shorter) |
| Iron | −9 (polycrystal) |
| **Galfenol** (Fe-Ga) | 200 to 400 |
| **Terfenol-D** (Tb-Dy-Fe) | 1500 to 2000 |

**Uses:** sonar, ultrasonic cleaning, vibration control with large forces, stress sensors for **bridge cables** and prestressing steel (no contact needed), level sensors in tanks.

# 5.4 Electrostriction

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

:::note Example 2 (dielectric elastomer: artificial muscle)
A film of an elastomer has ε_{r} = 3.0 and Y = 1.0 MPa. The field is 50 MV/m. Find the stress and the strain. The film is 40 μm thick: which voltage is needed?
σ = ε_{0}ε_{r}E^{2} = 8.854 × 10^{−12} × 3.0 × (5.0 × 10^{7})^{2} = **66 kPa**.
S = σ/Y = 6.64 × 10^{4}/10^{6} = **0.066 = 6.6 %**. V = Ed = 5.0 × 10^{7} × 40 × 10^{−6} = **2.0 kV**.
:::

**Applications:** very exact **actuators** (nanometre steps) for deformable mirrors of telescopes and for optical benches, positioning in microscopes and chip production, sonar transducers, micro-pumps, valves.

:::note Example 3 (electrostrictive actuator)
A PMN layer has M = 1.5 × 10^{−16} m^{2}/V^{2}. The field is 1.0 MV/m. Find the strain and the change of length of a stack of 20 mm. What happens at 2.0 MV/m and at −1.0 MV/m?
S = ME^{2} = 1.5 × 10^{−16} × (10^{6})^{2} = **1.5 × 10^{−4}**. ΔL = 1.5 × 10^{−4} × 20 mm = **3.0 μm**.
At 2.0 MV/m the strain is **four times** larger (6.0 × 10^{−4}, before saturation). At −1.0 MV/m it is the same as at +1.0 MV/m.
:::

# 5.5 Electrorheological (ER) Materials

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

:::note Example 4 (ER fluid)
An ER fluid has η = 0.10 Pa s and τ_{y} = 1.0 kPa at 2 kV/mm. The gap is 1 mm and the shear rate is 500 s^{−1}. Find the voltage and the shear stress at 4 kV/mm, and compare it with the stress without a field.
Voltage = 4 kV/mm × 1 mm = **4 kV**. τ_{y} = 1.0 × (4/2)^{2} = 4.0 kPa.
τ = 4000 + 0.10 × 500 = **4050 Pa**. Without field: 50 Pa. The fluid is about **81 times** stiffer.
:::

**Applications:** clutches and brakes, shock absorbers, valves without moving parts, haptic gloves, polishing, robot grippers. **Limits:** high voltage, low yield stress (2 to 10 kPa), sensitive to water, particles settle.

# 5.6 Magnetorheological (MR) Materials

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

:::note Example 5 (MR brake)
A disc turns in an MR fluid with a yield stress of 40 kPa. The active ring has the radii 20 mm and 50 mm. Find the brake torque for both faces (viscous part neglected).
One face: T = (2π/3)τ_{y}(r_{o}^{3} − r_{i}^{3}) = 2.094 × 4 × 10^{4} × (1.25 × 10^{−4} − 8 × 10^{−6}) = 9.8 N m.
Both faces: **19.6 N m**. When the current is switched off, the torque almost disappears.
:::

# 5.7 Shape Memory Alloys (SMA)

A **shape memory alloy** is bent at low temperature and goes back to its **first shape when it is heated**. Best known: **Ni-Ti (Nitinol)**, about 55 % nickel by mass. Others: Cu-Zn-Al, Cu-Al-Ni, Fe-Mn-Si (cheaper, for structures).

## 5.7.1 Phase transformation

The alloy has two solid phases:

| | Austenite | Martensite |
|---|---|---|
| Stable at | **High** temperature, small stress | **Low** temperature, large stress |
| Crystal (Ni-Ti) | Cubic (B2) | Monoclinic |
| Young's modulus | About 70 GPa (stiff) | About 30 GPa (soft) |
| Forms | One | Twinned or detwinned |

The change is **diffusionless**: all atoms move a little together, like soldiers. It happens over a range of temperature:

- **Cooling:** austenite → martensite begins at **M_{s}** and ends at **M_{f}**.
- **Heating:** martensite → austenite begins at **A_{s}** and ends at **A_{f}**.
- Heating and cooling follow different ways: **hysteresis** of 20 to 40 °C. Order: M_{f} < M_{s} < A_{s} < A_{f}.

:::fig Phase transformation and shape memory effect
type: draw
size: 460 139
arrow 40 31.6 216 31.6 navy
arrow 40 31.6 40 115.6 navy
text 220 29 "T" left size=7.4
text 44 119 "% martensite" left size=6.6
pline 40.0 99.6 42.0 99.6 44.0 99.6 46.0 99.6 48.0 99.6 50.0 99.6 52.0 99.6 54.0 99.6 56.0 99.5 58.0 99.5 60.0 99.5 62.0 99.4 64.0 99.4 66.0 99.3 68.0 99.1 70.0 99 72.0 98.7 74.0 98.4 76.0 97.9 78.0 97.3 80.0 96.4 82.0 95.2 84.0 93.6 86.0 91.5 88.0 88.8 90.0 85.4 92.0 81.3 94.0 76.5 96.0 71.2 98.0 65.6 100.0 60 102.0 54.7 104.0 49.9 106.0 45.8 108.0 42.4 110.0 39.7 112.0 37.6 114.0 36 116.0 34.8 118.0 33.9 120.0 33.3 122.0 32.8 124.0 32.5 126.0 32.2 128.0 32.1 130.0 31.9 132.0 31.8 134.0 31.8 136.0 31.7 138.0 31.7 140.0 31.7 142.0 31.6 144.0 31.6 146.0 31.6 148.0 31.6 150.0 31.6 152.0 31.6 154.0 31.6 156.0 31.6 158.0 31.6 160.0 31.6 162.0 31.6 164.0 31.6 166.0 31.6 168.0 31.6 170.0 31.6 172.0 31.6 174.0 31.6 176.0 31.6 178.0 31.6 180.0 31.6 182.0 31.6 184.0 31.6 186.0 31.6 188.0 31.6 190.0 31.6 192.0 31.6 194.0 31.6 196.0 31.6 198.0 31.6 200.0 31.6 blue
pline 40.0 99.6 42.0 99.6 44.0 99.6 46.0 99.6 48.0 99.6 50.0 99.6 52.0 99.6 54.0 99.6 56.0 99.6 58.0 99.6 60.0 99.6 62.0 99.6 64.0 99.6 66.0 99.6 68.0 99.6 70.0 99.6 72.0 99.6 74.0 99.6 76.0 99.6 78.0 99.6 80.0 99.6 82.0 99.6 84.0 99.6 86.0 99.6 88.0 99.6 90.0 99.6 92.0 99.6 94.0 99.6 96.0 99.6 98.0 99.6 100.0 99.6 102.0 99.6 104.0 99.6 106.0 99.5 108.0 99.5 110.0 99.5 112.0 99.4 114.0 99.4 116.0 99.3 118.0 99.1 120.0 99 122.0 98.7 124.0 98.4 126.0 97.9 128.0 97.3 130.0 96.4 132.0 95.2 134.0 93.6 136.0 91.5 138.0 88.8 140.0 85.4 142.0 81.3 144.0 76.5 146.0 71.2 148.0 65.6 150.0 60 152.0 54.7 154.0 49.9 156.0 45.8 158.0 42.4 160.0 39.7 162.0 37.6 164.0 36 166.0 34.8 168.0 33.9 170.0 33.3 172.0 32.8 174.0 32.5 176.0 32.2 178.0 32.1 180.0 31.9 182.0 31.8 184.0 31.8 186.0 31.7 188.0 31.7 190.0 31.7 192.0 31.6 194.0 31.6 196.0 31.6 198.0 31.6 200.0 31.6 red
line 76 31.6 76 99.6 cons
text 76 20 "M_{f}" center size=7
line 120 31.6 120 35.6 cons
text 117 20 "M_{s}" center size=7
line 130 31.6 130 99.6 cons
text 134 20 "A_{s}" center size=7
line 170 31.6 170 35.6 cons
text 170 20 "A_{f}" center size=7
arrow 102 58.6 94 76.6 blue
text 70 63 "cooling" center size=6.4
arrow 144 75.6 152 55.6 red
text 175 67 "heating" center size=6.4
text 128 7 "hysteresis" center bold size=7
poly 300 95.6 311 95.6 311 104.6 300 104.6 thin fill=pink
poly 311 95.6 322 95.6 322 104.6 311 104.6 thin fill=pink
poly 322 95.6 333 95.6 333 104.6 322 104.6 thin fill=pink
poly 333 95.6 344 95.6 344 104.6 333 104.6 thin fill=pink
poly 300 104.6 311 104.6 311 113.6 300 113.6 thin fill=pink
poly 311 104.6 322 104.6 322 113.6 311 113.6 thin fill=pink
poly 322 104.6 333 104.6 333 113.6 322 113.6 thin fill=pink
poly 333 104.6 344 104.6 344 113.6 333 113.6 thin fill=pink
poly 300 113.6 311 113.6 311 122.6 300 122.6 thin fill=pink
poly 311 113.6 322 113.6 322 122.6 311 122.6 thin fill=pink
poly 322 113.6 333 113.6 333 122.6 322 122.6 thin fill=pink
poly 333 113.6 344 113.6 344 122.6 333 122.6 thin fill=pink
text 322 127 "austenite (first shape)" center bold size=6.6
poly 262 37.6 273 37.6 276.4 46.6 265.4 46.6 thin fill=blue
poly 273 37.6 284 37.6 287.4 46.6 276.4 46.6 thin fill=blue
poly 284 37.6 295 37.6 298.4 46.6 287.4 46.6 thin fill=blue
poly 295 37.6 306 37.6 309.4 46.6 298.4 46.6 thin fill=blue
poly 265.4 46.6 276.4 46.6 273 55.6 262 55.6 thin fill=blue
poly 276.4 46.6 287.4 46.6 284 55.6 273 55.6 thin fill=blue
poly 287.4 46.6 298.4 46.6 295 55.6 284 55.6 thin fill=blue
poly 298.4 46.6 309.4 46.6 306 55.6 295 55.6 thin fill=blue
poly 262 55.6 273 55.6 276.4 64.6 265.4 64.6 thin fill=blue
poly 273 55.6 284 55.6 287.4 64.6 276.4 64.6 thin fill=blue
poly 284 55.6 295 55.6 298.4 64.6 287.4 64.6 thin fill=blue
poly 295 55.6 306 55.6 309.4 64.6 298.4 64.6 thin fill=blue
text 285 25 "twinned martensite" center bold size=6.4
poly 376 37.6 387 37.6 390.6 46.6 379.6 46.6 thin fill=green
poly 387 37.6 398 37.6 401.6 46.6 390.6 46.6 thin fill=green
poly 398 37.6 409 37.6 412.6 46.6 401.6 46.6 thin fill=green
poly 409 37.6 420 37.6 423.6 46.6 412.6 46.6 thin fill=green
poly 379.6 46.6 390.6 46.6 394.2 55.6 383.2 55.6 thin fill=green
poly 390.6 46.6 401.6 46.6 405.2 55.6 394.2 55.6 thin fill=green
poly 401.6 46.6 412.6 46.6 416.2 55.6 405.2 55.6 thin fill=green
poly 412.6 46.6 423.6 46.6 427.2 55.6 416.2 55.6 thin fill=green
poly 383.2 55.6 394.2 55.6 397.8 64.6 386.8 64.6 thin fill=green
poly 394.2 55.6 405.2 55.6 408.8 64.6 397.8 64.6 thin fill=green
poly 405.2 55.6 416.2 55.6 419.8 64.6 408.8 64.6 thin fill=green
poly 416.2 55.6 427.2 55.6 430.8 64.6 419.8 64.6 thin fill=green
text 402 25 "detwinned martensite" center bold size=6.4
arrow 306 92.6 290 68.6 blue
text 292 81 "cool" right size=6.6
arrow 316 50.6 370 50.6 gold
text 343 54 "load" center size=6.6
arrow 398 67.6 350 93.6 red
text 384 81 "heat" left size=6.6
:::

## 5.7.2 Shape memory effect and superelasticity

**One-way shape memory effect:** 1. Austenite is cooled: **twinned martensite**, the shape does not change. 2. A load moves the twins: **detwinned martensite**, the body is deformed up to 8 %. 3. The load is removed: the deformation stays. 4. Heating above A_{f}: austenite, the **first shape comes back**. **Two-way effect:** after a training the alloy knows a shape for hot and one for cold.

**Superelasticity (above A_{f}):** a stress changes austenite into martensite. Strains of 6 to 8 % are possible, and when the stress is removed, the body springs back. The loop in the stress-strain curve **absorbs energy**: good for earthquakes.

**Uses in structures:** bracing and connections that bring the building back after an earthquake (**self-centring**), prestressing of concrete by heating Fe-SMA strips, restrainers for bridges, pipe couplings; also stents, spectacle frames, actuators.

:::note Example 6 (SMA wire as an actuator)
A Ni-Ti wire of diameter 1.0 mm and length 0.50 m shortens by 4.0 % when it is heated, at a stress of 200 MPa. Find the force, the movement and the work.
A = 7.85 × 10^{−7} m^{2}. F = 200 × 10^{6} × 7.85 × 10^{−7} = **157 N** (about 16 kg). Movement = 0.040 × 500 = **20 mm**.
Work = 157 × 0.020 = **3.1 J** per stroke, from a wire of only 2.5 g.
:::

# 5.8 Overview of Sensor Technology

A **sensor** changes a physical quantity (temperature, strain, vibration) into a signal, usually an electrical one.

:::panel
Quantity → **sensing element** → **transducer** → **signal conditioning** (amplifier, filter, A/D) → **display, computer**
:::

**Important properties:** sensitivity (output per unit input), range, accuracy, resolution, linearity, hysteresis, response time, long-time stability.

## 5.8.1 Classification of sensors

| Classified by | Classes and examples |
|---|---|
| **Need of power** | **Active** (makes its own signal: thermocouple, piezo) and **passive** (needs a supply: strain gauge, RTD) |
| **Output** | **Analog** (thermistor) and **digital** (encoder, digital temperature chip) |
| **Principle** | Resistive, capacitive, inductive, piezoelectric, optical, magnetic |
| **Quantity** | Temperature, strain, vibration, displacement, pressure, humidity, corrosion |
| **Contact** | Contact (thermocouple) and non-contact (infrared, laser) |

## 5.8.2 Uses of sensors in intelligent structures

- **Bridges:** strain, deflection, cable forces, vibration, wind.
- **High buildings:** accelerometers and GPS control the dampers in wind and earthquakes.
- **Dams and tunnels:** water pressure, inclination, movement of joints, seepage.
- **Concrete:** temperature during hardening, humidity, corrosion of the steel.
- **Smart homes:** light, temperature, movement and smoke sensors save energy and give safety.

# 5.9 Temperature Sensors

:::fig Temperature sensors
type: draw
size: 460 122
circle 34.0 89.6 6.0 thin fill=pink
line 38 93.6 110 93.6 red
line 38 85.6 110 85.6 blue
circle 118.0 89.6 8.0 thin fill=cream
text 118 87 "mV" center size=6
text 70 97 "metal A" center size=6.4
text 70 76 "metal B" center size=6.4
text 34 103 "hot" center size=6.6
text 118 101 "cold" center size=6.6
text 74 57 "thermocouple" center bold size=7
poly 34 25.6 92 25.6 92 43.6 34 43.6 thin fill=white
pline 40.0 29.6 44.0 39.6 48.0 29.6 52.0 39.6 56.0 29.6 60.0 39.6 64.0 29.6 68.0 39.6 72.0 29.6 76.0 39.6 80.0 29.6 84.0 39.6 red
line 92 38.6 110 38.6 navy
line 92 30.6 110 30.6 navy
text 114 32 "Pt100" left size=6.6
text 74 7 "RTD: platinum wire" center bold size=7
arrow 186 25.6 296 25.6 navy
arrow 186 25.6 186 105.6 navy
text 241 14 "temperature" center size=6.6
text 186 110 "R" center size=7
pline 186.0 45.6 188.0 46.2 190.0 46.8 192.0 47.5 194.0 48.1 196.0 48.7 198.0 49.3 200.0 49.9 202.0 50.6 204.0 51.2 206.0 51.8 208.0 52.4 210.0 53 212.0 53.7 214.0 54.3 216.0 54.9 218.0 55.5 220.0 56.1 222.0 56.8 224.0 57.4 226.0 58 228.0 58.6 230.0 59.2 232.0 59.9 234.0 60.5 236.0 61.1 238.0 61.7 240.0 62.3 242.0 63 244.0 63.6 246.0 64.2 248.0 64.8 250.0 65.4 252.0 66.1 254.0 66.7 256.0 67.3 258.0 67.9 260.0 68.5 262.0 69.2 264.0 69.8 266.0 70.4 268.0 71 270.0 71.6 272.0 72.3 274.0 72.9 276.0 73.5 278.0 74.1 280.0 74.7 282.0 75.4 284.0 76 286.0 76.6 blue
pline 190.0 101.6 192.0 96 194.0 90.8 196.0 85.9 198.0 81.5 200.0 77.3 202.0 73.5 204.0 70 206.0 66.7 208.0 63.6 210.0 60.8 212.0 58.2 214.0 55.8 216.0 53.6 218.0 51.5 220.0 49.6 222.0 47.8 224.0 46.2 226.0 44.6 228.0 43.2 230.0 41.9 232.0 40.7 234.0 39.6 236.0 38.6 238.0 37.6 240.0 36.7 242.0 35.9 244.0 35.1 246.0 34.4 248.0 33.8 250.0 33.2 252.0 32.6 254.0 32.1 256.0 31.6 258.0 31.2 260.0 30.7 262.0 30.4 264.0 30 266.0 29.7 268.0 29.4 270.0 29.1 272.0 28.8 274.0 28.6 276.0 28.4 278.0 28.2 280.0 28 282.0 27.8 284.0 27.6 286.0 27.5 red
text 272 81 "RTD" center size=6.6
line 200 77.3 216 95.6 thin
dot 200.0 77.3
text 219 93 "thermistor" left size=6.8
poly 330 85.6 448 85.6 448 95.6 330 95.6 thin fill=cream
poly 330 88.6 448 88.6 448 92.6 330 92.6 thin fill=blue
poly 378 88.6 380 88.6 380 92.6 378 92.6 thin fill=pink
poly 382 88.6 384 88.6 384 92.6 382 92.6 thin fill=pink
poly 386 88.6 388 88.6 388 92.6 386 92.6 thin fill=pink
poly 390 88.6 392 88.6 392 92.6 390 92.6 thin fill=pink
poly 394 88.6 396 88.6 396 92.6 394 92.6 thin fill=pink
poly 398 88.6 400 88.6 400 92.6 398 92.6 thin fill=pink
arrow 316 101.6 338 101.6 red
text 314 106 "light in" left size=6.4
arrow 430 101.6 456 101.6 navy
text 442 106 "passes" center size=6.4
arrow 350 79.6 324 79.6 gold
text 354 77 "reflected λ_{B}" left size=6.4
text 389 61 "fibre Bragg grating" center bold size=7
poly 360 21.6 418 21.6 418 45.6 360 45.6 thin fill=grey
text 389 31 "chip" center size=6.8
line 374 21.6 374 15.6 navy
line 389 21.6 389 15.6 navy
line 404 21.6 404 15.6 navy
text 422 31 "10 mV/°C" left size=6.4
text 389 47.5 "semiconductor" center size=6.4
:::

| Sensor | Principle | Range | Remarks |
|---|---|---|---|
| **Thermocouple** | Seebeck effect: E = SΔT | −200 to 1700 °C | Cheap, wide range, small voltage |
| **RTD (Pt100)** | R = R_{0}(1 + αt), α = 0.00385 /°C | −200 to 850 °C | Exact, stable |
| **Thermistor (NTC)** | R = R_{0} exp[β(1/T − 1/T_{0})] | −50 to 150 °C | Very sensitive, not linear |
| **Semiconductor chip** | Voltage of a pn-junction, 10 mV/°C | −55 to 150 °C | Linear, easy |
| **Fibre Bragg grating** | Wavelength of reflected light moves | −200 to 300 °C | Many points in one fibre, no electricity |

:::note Example 7 (thermistor and Pt100)
A Pt100 in fresh concrete shows 121.2 Ω. Find the temperature. A thermistor has 10 kΩ at 25 °C and β = 3950 K. What does it show at the same temperature?
t = (121.2/100 − 1)/0.00385 = 0.212/0.00385 = **55 °C** = 328 K.
R = 10 × e^{3950 × (1/328.2 − 1/298.2)} = 10 × e^{−1.211} = **2.98 kΩ**.
:::

# 5.10 Vibration Sensors

**Principle:** a small mass on a spring in a housing. The housing moves with the structure, and the relative movement or the force on the mass is measured.

:::fig Vibration sensors and spectrum
type: draw
size: 460 124
poly 30 25.6 110 25.6 110 33.6 30 33.6 thin fill=grey
pline 36.0 33.6 36.0 103.6 104.0 103.6 104.0 33.6 navy
poly 50 33.6 90 33.6 90 45.6 50 45.6 thin fill=cream
poly 53 45.6 87 45.6 87 69.6 53 69.6 thin fill=blue
pline 70.0 103.6 70.0 101.6 77.0 98.6 63.0 92.6 77.0 86.6 63.0 80.6 77.0 74.6 70.0 71.6 70.0 69.6 navy
text 70 55 "mass" center size=6.8
text 70 37 "crystal" center size=6.4
line 90 39.6 122 39.6 red
text 125 37 "q = dma" left size=6.6
text 70 7 "accelerometer" center bold size=7
poly 170 25.6 242 25.6 242 33.6 170 33.6 thin fill=grey
pline 176.0 33.6 176.0 103.6 236.0 103.6 236.0 33.6 navy
poly 198 33.6 214 33.6 214 63.6 198 63.6 thin fill=pink
text 206 51 "N" center bold size=6.8
text 206 39 "S" center bold size=6.8
pline 206.0 103.6 206.0 101.6 212.0 99.4 200.0 94.8 212.0 90.4 200.0 85.8 206.0 83.6 206.0 81.6 navy
line 190 81.6 222 81.6 thick
poly 188 51.6 194 51.6 194 81.6 188 81.6 thin fill=cream
poly 218 51.6 224 51.6 224 81.6 218 81.6 thin fill=cream
line 222 67.6 246 75.6 thin
dot 222.0 67.6
text 249 73 "coil" left size=6.8
line 212 37.6 246 45.6 thin
dot 212.0 37.6
text 249 43 "magnet" left size=6.8
text 206 7 "geophone" center bold size=7
arrow 310 31.6 440 31.6 navy
arrow 310 31.6 310 107.6 navy
text 375 20 "frequency (Hz)" center size=6.6
text 310 112 "amplitude" center size=6.6
pline 310.0 34.8 311.0 34.8 312.0 34.9 313.0 34.9 314.0 34.9 315.0 34.9 316.0 34.9 317.0 34.9 318.0 35 319.0 35 320.0 35 321.0 35 322.0 35.1 323.0 35.1 324.0 35.1 325.0 35.2 326.0 35.2 327.0 35.3 328.0 35.4 329.0 35.4 330.0 35.5 331.0 35.6 332.0 35.7 333.0 35.9 334.0 36.1 335.0 36.3 336.0 36.6 337.0 36.9 338.0 37.4 339.0 38 340.0 38.8 341.0 39.9 342.0 41.6 343.0 44.1 344.0 48.2 345.0 55 346.0 66.5 347.0 82.8 348.0 92.7 349.0 82.8 350.0 66.5 351.0 55 352.0 48.2 353.0 44.2 354.0 41.7 355.0 40 356.0 38.9 357.0 38.1 358.0 37.5 359.0 37.1 360.0 36.8 361.0 36.5 362.0 36.3 363.0 36.2 364.0 36 365.0 36 366.0 35.9 367.0 35.8 368.0 35.8 369.0 35.8 370.0 35.8 371.0 35.9 372.0 35.9 373.0 36 374.0 36.2 375.0 36.3 376.0 36.6 377.0 36.9 378.0 37.4 379.0 38 380.0 39 381.0 40.4 382.0 42.8 383.0 46.8 384.0 53.5 385.0 63.1 386.0 68.9 387.0 63 388.0 53.5 389.0 46.7 390.0 42.7 391.0 40.4 392.0 38.9 393.0 37.9 394.0 37.2 395.0 36.8 396.0 36.4 397.0 36.2 398.0 36 399.0 35.8 400.0 35.7 401.0 35.6 402.0 35.6 403.0 35.5 404.0 35.5 405.0 35.5 406.0 35.5 407.0 35.5 408.0 35.5 409.0 35.5 410.0 35.6 411.0 35.7 412.0 35.8 413.0 36 414.0 36.3 415.0 36.7 416.0 37.2 417.0 38.1 418.0 39.5 419.0 41.8 420.0 45.7 421.0 51.4 422.0 54.8 423.0 51.3 424.0 45.7 425.0 41.7 426.0 39.4 427.0 38 428.0 37.1 429.0 36.5 430.0 36.1 431.0 35.8 432.0 35.6 433.0 35.5 434.0 35.4 435.0 35.3 blue
pline 310.0 34.9 311.0 35 312.0 35 313.0 35 314.0 35 315.0 35.1 316.0 35.1 317.0 35.1 318.0 35.2 319.0 35.2 320.0 35.3 321.0 35.4 322.0 35.4 323.0 35.5 324.0 35.6 325.0 35.7 326.0 35.9 327.0 36.1 328.0 36.3 329.0 36.6 330.0 36.9 331.0 37.4 332.0 38 333.0 38.8 334.0 39.9 335.0 41.6 336.0 44.1 337.0 48.2 338.0 55 339.0 66.5 340.0 82.8 341.0 92.7 342.0 82.8 343.0 66.5 344.0 55 345.0 48.2 346.0 44.2 347.0 41.7 348.0 40 349.0 38.9 350.0 38.1 351.0 37.5 352.0 37.1 353.0 36.8 354.0 36.5 355.0 36.3 356.0 36.2 357.0 36 358.0 36 359.0 35.9 360.0 35.8 361.0 35.8 362.0 35.8 363.0 35.8 364.0 35.9 365.0 35.9 366.0 36 367.0 36.2 368.0 36.3 369.0 36.6 370.0 36.9 371.0 37.4 372.0 38 373.0 39 374.0 40.4 375.0 42.8 376.0 46.8 377.0 53.5 378.0 63.1 379.0 68.9 380.0 63 381.0 53.5 382.0 46.7 383.0 42.7 384.0 40.4 385.0 38.9 386.0 37.9 387.0 37.2 388.0 36.8 389.0 36.4 390.0 36.2 391.0 36 392.0 35.8 393.0 35.7 394.0 35.6 395.0 35.6 396.0 35.5 397.0 35.5 398.0 35.5 399.0 35.5 400.0 35.5 401.0 35.5 402.0 35.5 403.0 35.6 404.0 35.7 405.0 35.8 406.0 36 407.0 36.3 408.0 36.7 409.0 37.2 410.0 38.1 411.0 39.5 412.0 41.8 413.0 45.7 414.0 51.4 415.0 54.8 416.0 51.3 417.0 45.7 418.0 41.7 419.0 39.4 420.0 38 421.0 37.1 422.0 36.5 423.0 36.1 424.0 35.8 425.0 35.6 426.0 35.5 427.0 35.4 428.0 35.3 429.0 35.2 430.0 35.1 431.0 35.1 432.0 35 433.0 35 434.0 35 435.0 34.9 red
line 348 89.6 362 103.6 thin
dot 348.0 89.6
text 365 101 "healthy" left size=6.8
text 332 95 "damaged" center size=6.4
text 375 7 "spectrum" center bold size=7
:::

| Type | Output | Use |
|---|---|---|
| **Piezoelectric accelerometer** | Charge q = d × ma | Machines, 1 Hz to 10 kHz |
| **MEMS (capacitive)** | Change of capacitance | Buildings, bridges, phones; also 0 Hz |
| **Geophone** (coil and magnet) | Voltage ∝ velocity | Soil, trains, blasting |
| **Laser vibrometer** | Doppler shift | No contact |

The recorded signal is changed into a **spectrum** by the Fourier transform. The peaks are the **natural frequencies**. If a natural frequency becomes **smaller**, the stiffness has become smaller: there may be damage.

:::note Example 8 (damage from the frequency)
The first natural frequency of a bridge falls from 2.50 Hz to 2.35 Hz. By how much has the stiffness changed (same mass)?
f = (1/2π)√(k/m), so k_{2}/k_{1} = (2.35/2.50)^{2} = 0.884: the stiffness is **about 12 % smaller**. The bridge must be inspected.
:::

# 5.11 Strain Gauge Sensors

**Principle:** when a wire is stretched, it becomes longer and thinner, so its **resistance increases** (R = ρL/A).

:::panel
**Gauge factor: G = (ΔR/R)/(ΔL/L) = (ΔR/R)/ε**. Without a change of ρ: G = 1 + 2σ. Metal foil: **G ≈ 2**, semiconductor: 100 to 150
**Quarter bridge: V_{o} = V_{s}Gε/4**, half bridge ×2, full bridge ×4
:::

:::fig Foil strain gauge and its bridge
type: draw
size: 460 127.6
poly 26 41.6 156 41.6 156 101.6 26 101.6 thin fill=grey
poly 48 55.6 118 55.6 118 89.6 48 89.6 thin fill=cream
pline 118.0 61.6 110.0 61.6 58.0 61.6 58.0 66 110.0 66 110.0 70.4 58.0 70.4 58.0 74.8 110.0 74.8 110.0 79.2 58.0 79.2 58.0 83.6 110.0 83.6 118.0 83.6 red
poly 118 58.6 130 58.6 130 64.6 118 64.6 thin fill=pink
poly 118 80.6 130 80.6 130 86.6 118 86.6 thin fill=pink
arrow 154 71.6 176 71.6 gold
arrow 28 71.6 8 71.6 gold
text 172 77 "strain" center size=6.4
line 76 83.6 66 111.6 thin
dot 76.0 83.6
text 66 114 "foil grid" center size=6.8
line 124 83.6 136 111.6 thin
dot 124.0 83.6
text 136 114 "terminals" center size=6.8
text 91 19 "strain gauge" center bold size=7
line 244 71.6 262.4 85.4 navy
pline 262.4 85.4 262.6 91.8 271.8 86.2 269.0 96.6 278.2 91 275.4 101.4 281.6 99.8 red
line 281.6 99.8 300 113.6 navy
text 259 99 "gauge" right size=6.6
line 300 113.6 318.4 99.8 navy
pline 318.4 99.8 324.6 101.4 321.8 91 331.0 96.6 328.2 86.2 337.4 91.8 337.6 85.4 red
line 337.6 85.4 356 71.6 navy
text 341 99 "dummy gauge" left size=6.6
line 244 71.6 262.4 57.8 navy
pline 262.4 57.8 268.6 59.4 265.8 49 275.0 54.6 272.2 44.2 281.4 49.8 281.6 43.4 navy
line 281.6 43.4 300 29.6 navy
text 259 39 "R" right size=6.6
line 300 29.6 318.4 43.4 navy
pline 318.4 43.4 318.6 49.8 327.8 44.2 325.0 54.6 334.2 49 331.4 59.4 337.6 57.8 navy
line 337.6 57.8 356 71.6 navy
text 341 39 "R" left size=6.6
line 244 71.6 290 71.6 navy
line 310 71.6 356 71.6 navy
circle 300.0 71.6 10.0 thin fill=cream
text 300 69 "V_{o}" center bold size=7
pline 300.0 113.6 300.0 121.6 418.0 121.6 418.0 77.6 navy
pline 300.0 29.6 300.0 21.6 418.0 21.6 418.0 69.6 navy
line 410 77.6 426 77.6 thick
line 414 69.6 422 69.6 thick
text 430 71 "V_{s}" left size=7
text 300 7 "Wheatstone bridge" center bold size=7
:::

- **Construction:** a thin foil of constantan in the form of a grid (120 Ω or 350 Ω) on a plastic film. It is glued to the surface; the long wires lie in the direction of the strain.
- **Wheatstone bridge:** ΔR is very small, so a bridge changes it into a voltage. A second **dummy gauge** on an unloaded piece removes the influence of temperature.
- **Rosette:** three gauges at 0°, 45° and 90° for unknown directions.
- **Vibrating wire gauge:** a steel wire in concrete; its frequency changes with the strain: stable for many years (dams).
- **Fibre Bragg grating:** the reflected wavelength moves by about 1.2 pm per microstrain.

:::note Example 9 (strain gauge)
A gauge (120 Ω, G = 2.0) on a steel bar (Y = 200 GPa) changes by 0.096 Ω. Find strain and stress. Find the output of a quarter bridge with 5.0 V.
ε = (0.096/120)/2.0 = 4.0 × 10^{−4} = **400 microstrain**. Stress = Yε = 200 × 10^{9} × 4.0 × 10^{−4} = **80 MPa**.
V_{o} = 5.0 × 2.0 × 4.0 × 10^{−4}/4 = **1.0 mV**.
:::

# 5.12 Structural Health Monitoring (SHM)

**Structural health monitoring** watches a structure all the time or often with sensors, finds **damage early** and helps to decide about repair.

:::fig Structural health monitoring of a bridge
type: draw
size: 460 135
poly 20 63.6 216 63.6 216 71.6 20 71.6 thin fill=grey
poly 66 23.6 76 23.6 76 115.6 66 115.6 thin fill=grey
poly 160 23.6 170 23.6 170 115.6 160 115.6 thin fill=grey
line 20 23.6 216 23.6 thick
line 71 111.6 23 71.6 navy
line 71 111.6 39 71.6 navy
line 71 111.6 55 71.6 navy
line 71 111.6 87 71.6 navy
line 71 111.6 103 71.6 navy
line 71 111.6 119 71.6 navy
line 165 111.6 117 71.6 navy
line 165 111.6 133 71.6 navy
line 165 111.6 149 71.6 navy
line 165 111.6 181 71.6 navy
line 165 111.6 197 71.6 navy
line 165 111.6 213 71.6 navy
circle 118.0 61.6 3.0 thin fill=pink
circle 40.0 61.6 3.0 thin fill=pink
circle 198.0 61.6 3.0 thin fill=pink
circle 71.0 117.6 3.0 thin fill=pink
circle 165.0 117.6 3.0 thin fill=pink
circle 95.0 87.6 3.0 thin fill=pink
line 118 60.6 118 45.6 thin
dot 118.0 60.6
text 118 38 "strain, vibration sensors" center size=6.8
text 118 123 "wind, tilt and temperature sensors" center size=6.4
text 118 7 "bridge with sensors" center bold size=7
poly 248 84.6 332 84.6 332 114.6 248 114.6 thin fill=cream
text 290 102 "data logger" center bold size=7
text 290 91 "cable, wireless" center size=6.4
poly 362 84.6 446 84.6 446 114.6 362 114.6 thin fill=lav
text 404 102 "processing" center bold size=7
text 404 91 "filter, spectrum" center size=6.4
poly 362 32.6 446 32.6 446 62.6 362 62.6 thin fill=green
text 404 50 "compare" center bold size=7
text 404 39 "with healthy state" center size=6.4
poly 248 32.6 332 32.6 332 62.6 248 62.6 thin fill=pink
text 290 50 "decision" center bold size=7
text 290 39 "alarm, repair" center size=6.4
arrow 218 87.6 247 97.6 red
arrow 333 99.6 361 99.6 navy
arrow 404 83.6 404 63.6 navy
arrow 361 47.6 333 47.6 navy
arrow 247 45.6 218 59.6 gold
:::

**Steps:** 1. **Measure:** sensors for strain, vibration, displacement, temperature, corrosion. 2. **Collect** the data (cable or wireless). 3. **Process:** remove noise, find natural frequencies, correct for temperature. 4. **Compare** with the healthy state or a computer model. 5. **Decide:** alarm, inspection, repair.

:::panel
**Four levels of damage detection:** 1. Is there damage? 2. Where is it? 3. How large is it? 4. How long can the structure still be used?
:::

| | NDT inspection | Structural health monitoring |
|---|---|---|
| Time | Now and then | All the time, automatic |
| Area | One place, in detail | The whole structure (global) or chosen places (local) |
| Sensors | Brought by people | Stay on the structure |
| Result | Defect here and now | Change with time, warning |

**Global methods:** natural frequencies, mode shapes, deflection. **Local methods:** strain gauges, acoustic emission, guided waves of PZT patches.

**Benefits:** safety, repair only when it is needed, longer life (sustainable), data for better design. **Problems:** cost, very much data, influence of temperature, life of the sensors.

# 5.13 Practice (with answers)

:::panel
1. Name the three parts of a smart structure. (**sensor, controller, actuator**)
2. d = 300 pC/N, F = 50 N. Find the charge. (**15 nC**)
3. Which material has the largest magnetostriction? (**Terfenol-D**)
4. How does the electrostrictive strain depend on the field? (**∝ E^{2}**)
5. Which phase of an SMA is stable at high temperature? (**austenite**)
6. What is the best known shape memory alloy? (**Ni-Ti, Nitinol**)
7. Is a thermocouple an active or a passive sensor? (**active**)
8. G = 2, ε = 500 × 10^{−6}, R = 350 Ω. Find ΔR. (**0.35 Ω**)
9. Which gauge removes the influence of temperature? (**dummy gauge**)
10. What does a smaller natural frequency show? (**less stiffness, possible damage**)
:::

# 5.14 Quick Revision

:::panel
**Piezo:** q = dF, S = dE. **Magnetostrictive:** λ = ΔL/L, Terfenol-D. **Electrostrictive:** S = ME^{2}.
**ER, MR:** chains in a field, τ = τ_{y} + ηγ′; MR dampers in bridges.
**SMA:** austenite (hot), martensite (cold); M_{f} < M_{s} < A_{s} < A_{f}; memory and superelasticity.
**Sensors:** active, passive; analog, digital; contact, non-contact.
**Temperature:** thermocouple, RTD, thermistor. **Vibration:** accelerometer, geophone.
**Strain gauge:** G = (ΔR/R)/ε ≈ 2, V_{o} = V_{s}Gε/4. **Health monitoring:** measure, collect, process, compare, decide.
:::

# 5.15 Important Exam Questions

:::panel
1. What are smart materials? Explain the types and their use in structures.
2. Explain piezoelectric and magnetostrictive materials.
3. What is electrostriction? Compare it with the piezoelectric effect.
4. Explain electrorheological and magnetorheological materials.
5. What are shape memory alloys? Explain the phase transformation.
6. Explain the shape memory effect and superelasticity.
7. Give an overview of sensor technology. Classify the sensors.
8. Explain the uses of sensors in intelligent structures.
9. Explain temperature sensors and vibration sensors.
10. Explain the strain gauge and its bridge circuit.
11. Explain the basic concepts of structural health monitoring.
12. Numericals: piezoelectric charge, strain gauge, SMA force, natural frequency.
:::
