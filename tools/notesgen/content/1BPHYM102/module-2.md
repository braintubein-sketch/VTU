---
code: 1BPHYM102
subject: Physics of Materials
scheme: VTU 2025 Scheme
module: 2
title: Elasticity
syllabus: Review of stress-strain curve, strain hardening and softening, elastic moduli, Poisson's ratio, relation between Y, n and σ (with derivation), relation between K, Y and σ, limiting values of Poisson's ratio, static and dynamic loading, beams, bending moment and derivation of expression, cantilever, torsion and expression for couple per unit twist, elastic materials (qualitative), failures of engineering materials: ductile fracture, brittle fracture, stress concentration, fatigue and factors affecting fatigue, S-N curve (Wohler curve), numerical problems.
---

# 2.1 Stress, Strain and the Stress-Strain Curve

**Elasticity** is the property of a body to regain its shape and size when the deforming force is removed. **Plasticity** is the property to keep the new shape.

:::panel
**Stress = force/area = F/A** (N/m^{2} = Pa). **Strain = change in dimension/original dimension** (no unit)
**Hooke's law:** within the elastic limit stress is proportional to strain. Stress/strain = **modulus of elasticity**
:::

:::fig Stress-strain curve of mild steel and comparison of materials
type: draw
size: 460 144
arrow 50 16.6 290 16.6 navy
arrow 50 16.6 50 128.6 navy
text 294 14 "strain" left size=7.4
text 50 132 "stress" center size=7.2
pline 50.0 16.6 70.0 72.6 73.0 78.6 76.0 82.6 80.0 76.6 86.0 77.6 94.0 75.6 104.0 76.6 111.0 81.6 118.0 86.4 125.0 91.1 132.0 95.6 139.0 99.7 146.0 103.5 153.0 106.7 160.0 109.5 167.0 111.7 174.0 113.3 181.0 114.3 188.0 114.6 196.0 113.6 204.0 111.5 212.0 108.5 220.0 104.8 228.0 100.4 236.0 95.4 red
circle 50.0 16.6 1.6 thin fill=cream
text 44 7 "O" center bold size=7.4
circle 70.0 72.6 1.6 thin fill=cream
text 65 71 "A" right bold size=7.4
circle 73.0 78.6 1.6 thin fill=cream
text 68 79 "B" right bold size=7.4
circle 76.0 82.6 1.6 thin fill=cream
text 77 88 "C" center bold size=7.4
circle 80.0 76.6 1.6 thin fill=cream
text 83 66 "C′" left bold size=7.4
circle 188.0 114.6 1.6 thin fill=cream
text 188 120 "D" center bold size=7.4
circle 236.0 95.4 1.6 thin fill=cream
text 242 92.8 "E" left bold size=7.4
line 188 16.6 188 112.6 cons
line 104 16.6 104 74.6 cons
text 147 24 "strain hardening" center size=6.6
text 216 24 "necking" center size=6.6
arrow 345 16.6 440 16.6 navy
arrow 345 16.6 345 128.6 navy
text 444 14 "strain" left size=7
pline 345.0 16.6 359.0 100.6 363.0 110.6 blue
text 367 110 "brittle (cast iron)" left size=6.6
pline 345.0 16.6 355.0 66.6 359.0 70.6 365.0 74.1 371.0 77.5 377.0 80.6 383.0 83.3 389.0 85.6 395.0 87.2 401.0 88.3 407.0 88.6 411.0 86.6 417.0 80.6 red
text 387 94 "ductile" center size=6.6
pline 345.0 16.6 350.0 16.7 355.0 17.1 360.0 17.9 365.0 19.1 370.0 20.9 375.0 23.2 380.0 26.2 385.0 29.8 390.0 34.2 395.0 39.2 400.0 45 405.0 51.6 410.0 59 415.0 67.3 420.0 76.4 425.0 86.4 gold
text 427 56 "rubber" center size=6.6
:::

| Point or region | Meaning |
|---|---|
| O to A | **Proportional limit A:** straight line, Hooke's law holds |
| B | **Elastic limit:** up to here the wire returns to its length |
| C, C′ | **Upper and lower yield points:** the wire grows without more load |
| C′ to D | **Strain hardening:** the metal becomes stronger while it is stretched |
| D | **Ultimate tensile strength:** largest stress of the curve; the neck begins |
| D to E | **Necking**, the load falls; **E = fracture point** |

A **ductile** material (mild steel, copper) has a long plastic part. A **brittle** material (cast iron, glass) breaks soon after the elastic limit.

## 2.1.1 Strain hardening and strain softening

- **Strain hardening (work hardening):** plastic deformation makes many new dislocations. They block each other, so a **larger stress** is needed for more strain. Example: cold rolling, wire drawing, bending a copper wire again and again. The strength rises, the ductility falls. **Annealing** removes the effect.
- **Strain softening:** after the largest stress the material needs a **smaller stress** for more strain, because cracks, voids or shear bands grow. Examples: concrete, dense sand, some polymers, metals at high temperature.

:::panel
True stress-strain curve of a metal in the plastic part: **σ = Kε^{n}** (K = strength coefficient, n = strain hardening exponent, 0.1 to 0.5)
:::

# 2.2 Elastic Moduli and Poisson's Ratio

:::fig Three elastic moduli
type: draw
size: 460 142
poly 56.0 49.6 84.0 49.6 84.0 107.6 56.0 107.6 thin fill=grey
pline 59.0 39.6 81.0 39.6 81.0 117.6 59.0 117.6 59.0 39.6 red
arrow 70.0 117.6 70.0 135.6 red
arrow 70.0 39.6 70.0 23.6 red
text 75.0 130 "F" left size=7.2
text 75.0 25 "F" left size=7.2
text 100.0 76 "L" left size=7.2
dim 96.0 49.6 96.0 107.6 ""
text 70.0 7 "Young" center bold size=7
poly 202.0 51.6 258.0 51.6 258.0 107.6 202.0 107.6 thin fill=grey
pline 208.0 57.6 252.0 57.6 252.0 101.6 208.0 101.6 208.0 57.6 red
arrow 230.0 129.6 230.0 110.6 red
arrow 230.0 29.6 230.0 48.6 red
arrow 178.0 79.6 199.0 79.6 red
arrow 282.0 79.6 261.0 79.6 red
text 235.0 123 "P" left size=7.2
text 230.0 77 "V" center bold size=8
text 230.0 7 "bulk" center bold size=7
poly 342.0 51.6 398.0 51.6 414.0 107.6 358.0 107.6 thin fill=pink
pline 342.0 51.6 342.0 107.6 398.0 107.6 398.0 51.6 cons
arrow 366.0 115.6 410.0 115.6 red
text 415.0 114 "F" left size=7.2
pline 349.0 74.6 348.5 74.7 348.0 74.8 347.5 75 347.0 75.1 346.6 75.2 346.0 75.3 345.5 75.3 345.0 75.4 344.5 75.5 344.0 75.5 343.5 75.6 343.0 75.6 342.5 75.6 342.0 75.6 red
text 351.0 79 "θ" left size=7.2
line 326.0 51.6 414.0 51.6 thick
arrow 390.0 43.6 346.0 43.6 red
text 341.0 41 "F" right size=7.2
text 370.0 7 "rigidity" center bold size=7
:::

| Modulus | Stress | Strain | Formula |
|---|---|---|---|
| **Young's modulus Y** | Tensile F/A | Longitudinal ΔL/L | Y = FL/(AΔL) |
| **Bulk modulus K** | Pressure P on all sides | Volume ΔV/V | K = PV/ΔV |
| **Rigidity modulus n** | Tangential F/A | Shear angle θ = x/L | n = F/(Aθ) |

**Compressibility** = 1/K.

**Poisson's ratio:** a wire that becomes longer also becomes thinner.

:::panel
**σ = lateral strain/longitudinal strain = (Δd/d)/(ΔL/L) = β/α**
α = longitudinal strain per unit stress, β = lateral strain per unit stress. **Y = 1/α**
:::

| Material | Y (GPa) | n (GPa) | K (GPa) | σ |
|---|---|---|---|---|
| Steel | 200 | 79 | 160 | 0.29 |
| Copper | 120 | 45 | 140 | 0.34 |
| Aluminium | 70 | 26 | 76 | 0.33 |
| Glass | 70 | 28 | 40 | 0.22 |
| Rubber | 0.01 to 0.1 | about Y/3 | 2 | 0.49 |

(typical values)

:::note Example 1 (stretching a wire)
A steel wire of length 2.0 m and diameter 1.0 mm carries 10 kg. Y = 200 GPa, σ = 0.29. Find the extension and the change in diameter.
A = πd^{2}/4 = 7.854 × 10^{−7} m^{2}. Stress = 98.1/7.854 × 10^{−7} = 1.249 × 10^{8} Pa.
Strain = 1.249 × 10^{8}/2 × 10^{11} = 6.245 × 10^{−4}. ΔL = 6.245 × 10^{−4} × 2.0 = **1.25 mm**.
Lateral strain = 0.29 × 6.245 × 10^{−4} = 1.811 × 10^{−4}. Δd = **0.18 μm**.
:::

# 2.3 Relation between Y, n and σ

:::fig Shear of a cube = tension along DB and compression along AC
type: draw
size: 460 117
poly 150 17.6 222 17.6 240 89.6 168 89.6 thin fill=pink
pline 150.0 89.6 150.0 17.6 cons
pline 222.0 17.6 222.0 89.6 cons
pline 150.0 17.6 222.0 89.6 dash
pline 150.0 17.6 240.0 89.6 red
pline 168.0 89.6 222.0 17.6 blue
pline 150.0 89.6 222.0 17.6 dash
line 132 17.6 240 17.6 thick
line 136 17.6 132 12.6 thin
line 144 17.6 140 12.6 thin
line 152 17.6 148 12.6 thin
line 160 17.6 156 12.6 thin
line 168 17.6 164 12.6 thin
line 176 17.6 172 12.6 thin
line 184 17.6 180 12.6 thin
line 192 17.6 188 12.6 thin
line 200 17.6 196 12.6 thin
line 208 17.6 204 12.6 thin
line 216 17.6 212 12.6 thin
line 224 17.6 220 12.6 thin
line 232 17.6 228 12.6 thin
text 141 23 "D" center bold size=7.4
text 234 23 "C" center bold size=7.4
text 147 95 "A" center bold size=7.4
text 170 95 "A′" center bold size=7.4
text 219 95 "B" center bold size=7.4
text 246 95 "B′" center bold size=7.4
arrow 180 107.6 216 107.6 red
text 221 105 "F" left size=7.4
pline 159.7 56.4 159.0 56.6 158.3 56.7 157.6 56.9 156.9 57 156.3 57.1 155.6 57.2 154.9 57.3 154.2 57.4 153.5 57.4 152.8 57.5 152.1 57.5 151.4 57.6 150.7 57.6 150.0 57.6 red
text 157 63 "θ" center size=7.2
poly 324 27.6 376 27.6 376 79.6 324 79.6 thin fill=cream
pline 324.0 27.6 376.0 79.6 red
pline 324.0 79.6 376.0 27.6 blue
arrow 378 81.6 394 97.6 red
arrow 322 25.6 306 9.6 red
arrow 306 97.6 322 81.6 blue
arrow 394 9.6 378 25.6 blue
text 398 97 "tension T" left size=6.8
text 398 7 "compression T" left size=6.8
dim 126 17.6 126 89.6 "L"
:::

**Derivation.** A cube ABCD of side L is fixed at the lower face. A tangential force F acts on the upper face. The shearing stress is T = F/L^{2}. The face moves by x, so the shear angle is θ = x/L.

**Step 1.** A shearing stress T is the same as a **tensile stress T along the diagonal DB** and an equal **compressive stress T along the diagonal AC**, at right angles to each other.

**Step 2.** Strain along DB: the tension gives Tα, and the compression at right angles adds Tβ:

Strain along DB = T(α + β) ... (1)

**Step 3.** From the figure: DB = L√2. Draw BE at right angles to DB′. Then DE = DB, and the increase of the diagonal is EB′ = BB′ cos 45° = x/√2 (θ is very small).

Strain along DB = (x/√2)/(L√2) = x/(2L) = θ/2 ... (2)

**Step 4.** From (1) and (2): T(α + β) = θ/2, so T/θ = 1/[2(α + β)]. But T/θ = n:

n = 1/[2(α + β)] = 1/[2α(1 + β/α)]

With 1/α = Y and β/α = σ:

:::panel
**n = Y/[2(1 + σ)]**, that is **Y = 2n(1 + σ)**
:::

## 2.3.1 Other relations and the limiting values of Poisson's ratio

:::panel
**Y = 3K(1 − 2σ)** (relation between K, Y and σ)
**Y = 9Kn/(3K + n)** and **σ = (3K − 2n)/(6K + 2n)**
:::

**Limiting values.** From the two relations: 2n(1 + σ) = 3K(1 − 2σ). K and n are always positive.

- If σ is positive, the left side is positive. So 1 − 2σ must be positive: **σ < 0.5**.
- If σ is negative, the right side is positive. So 1 + σ must be positive: **σ > −1**.

:::panel
**−1 < σ < 0.5.** In practice 0 < σ < 0.5. At σ = 0.5 the volume does not change (rubber: 0.49). Materials with negative σ (**auxetic** foams) become thicker when they are stretched.
:::

:::note Example 2 (elastic constants)
A metal has Y = 120 GPa and n = 45 GPa. Find σ and K.
σ = Y/(2n) − 1 = 120/90 − 1 = **0.333**.
K = Y/[3(1 − 2σ)] = 120/(3 × 0.3333) = **120 GPa**.
:::

:::note Example 3 (change of volume)
Water has K = 2.2 GPa. By which part does its volume decrease at a depth of 1000 m (density 1030 kg/m^{3})?
P = ρgh = 1030 × 9.81 × 1000 = 1.010 × 10^{7} Pa. ΔV/V = P/K = 1.010 × 10^{7}/2.2 × 10^{9} = 4.6 × 10^{−3} = **0.46 %**.
:::

# 2.4 Static and Dynamic Loading

| | Static loading | Dynamic loading |
|---|---|---|
| Load | Applied slowly, constant | Changes quickly with time |
| Kinds | Dead load, slow tension test | **Impact** (hammer), **cyclic** (axle), **random** (wind, earthquake) |
| Inertia forces | Can be neglected | Important |
| Failure | Yielding, ductile fracture | **Fatigue**, brittle fracture |
| Test | Tension, compression test | Impact (Charpy) and fatigue test |

:::panel
**Suddenly applied load:** the largest stress is **two times** the static stress.
**Load W that falls from height h on a bar:** σ_{max} = (W/A)[1 + √(1 + 2hAY/(WL))]
:::

:::note Example 4 (impact load)
A load of 500 N falls 10 mm on the collar of a steel rod (A = 200 mm^{2}, L = 1.0 m, Y = 200 GPa). Compare the stress with the static stress.
Static stress = 500/200 = 2.5 MPa. 2hAY/(WL) = 2 × 0.010 × 2 × 10^{−4} × 2 × 10^{11}/(500 × 1.0) = 1600.
σ_{max} = 2.5 × (1 + √1601) = 2.5 × 41.0 = **102.5 MPa**: **41 times** the static stress.
:::

# 2.5 Beams and Bending Moment

A **beam** is a rod whose length is much larger than its thickness, so that shearing can be neglected. Under a load it bends.

:::fig Bending of a beam
type: draw
size: 460 127
poly 178 50.7 173.6 53.1 169 55.3 164.4 57.2 159.7 58.9 154.8 60.3 150 61.5 145 62.4 140 63.1 135 63.5 130 63.6 125 63.5 120 63.1 115 62.4 110 61.5 105.2 60.3 100.3 58.9 95.6 57.2 91 55.3 86.4 53.1 82 50.7 76 61.1 81 63.8 86.1 66.3 91.3 68.4 96.6 70.3 102 71.9 107.5 73.2 113.1 74.3 118.7 75 124.3 75.5 130 75.6 135.7 75.5 141.3 75 146.9 74.3 152.5 73.2 158 71.9 163.4 70.3 168.7 68.4 173.9 66.3 179 63.8 184 61.1 thin fill=blue
poly 184 61.1 179 63.8 173.9 66.3 168.7 68.4 163.4 70.3 158 71.9 152.5 73.2 146.9 74.3 141.3 75 135.7 75.5 130 75.6 124.3 75.5 118.7 75 113.1 74.3 107.5 73.2 102 71.9 96.6 70.3 91.3 68.4 86.1 66.3 81 63.8 76 61.1 70 71.5 75.5 74.5 81.2 77.2 87 79.6 92.9 81.7 98.9 83.5 105.1 85 111.2 86.1 117.5 86.9 123.7 87.4 130 87.6 136.3 87.4 142.5 86.9 148.8 86.1 154.9 85 161.1 83.5 167.1 81.7 173 79.6 178.8 77.2 184.5 74.5 190 71.5 thin fill=grey
poly 190 71.5 184.5 74.5 178.8 77.2 173 79.6 167.1 81.7 161.1 83.5 154.9 85 148.8 86.1 142.5 86.9 136.3 87.4 130 87.6 123.7 87.4 117.5 86.9 111.2 86.1 105.1 85 98.9 83.5 92.9 81.7 87 79.6 81.2 77.2 75.5 74.5 70 71.5 64 81.9 70.1 85.2 76.3 88.2 82.7 90.8 89.2 93.1 95.8 95.1 102.6 96.7 109.4 98 116.2 98.9 123.1 99.4 130 99.6 136.9 99.4 143.8 98.9 150.6 98 157.4 96.7 164.2 95.1 170.8 93.1 177.3 90.8 183.7 88.2 189.9 85.2 196 81.9 thin fill=grey
poly 196 81.9 189.9 85.2 183.7 88.2 177.3 90.8 170.8 93.1 164.2 95.1 157.4 96.7 150.6 98 143.8 98.9 136.9 99.4 130 99.6 123.1 99.4 116.2 98.9 109.4 98 102.6 96.7 95.8 95.1 89.2 93.1 82.7 90.8 76.3 88.2 70.1 85.2 64 81.9 58 92.3 64.6 95.9 71.4 99.2 78.4 102 85.5 104.6 92.7 106.7 100.1 108.5 107.5 109.8 114.9 110.8 122.5 111.4 130 111.6 137.5 111.4 145.1 110.8 152.5 109.8 159.9 108.5 167.3 106.7 174.5 104.6 181.6 102 188.6 99.2 195.4 95.9 202 92.3 thin fill=pink
pline 190.0 71.5 184.5 74.5 178.8 77.2 173.0 79.6 167.1 81.7 161.1 83.5 154.9 85 148.8 86.1 142.5 86.9 136.3 87.4 130.0 87.6 123.7 87.4 117.5 86.9 111.2 86.1 105.1 85 98.9 83.5 92.9 81.7 87.0 79.6 81.2 77.2 75.5 74.5 70.0 71.5 red
pline 197.0 83.6 190.8 87 184.5 90 178.0 92.7 171.4 95 164.7 97 157.9 98.7 151.0 100 144.0 100.9 137.0 101.4 130.0 101.6 123.0 101.4 116.0 100.9 109.0 100 102.1 98.7 95.3 97 88.6 95 82.0 92.7 75.5 90 69.2 87 63.0 83.6 dash
line 160.5 83.5 218 79.6 thin
dot 160.5 83.5
text 221 77 "neutral axis" left size=6.8
line 80 95.6 70 117.6 thin
dot 80.0 95.6
text 67 115 "longer" right size=6.8
line 90 57.6 64 45.6 thin
dot 90.0 57.6
text 61 43 "shorter" right size=6.8
text 130 21 "radius R to the neutral axis" center size=6.8
arrow 130 29.6 130 85.6 gold
poly 326 33.6 374 33.6 374 109.6 326 109.6 thin fill=grey
poly 326 91.6 374 91.6 374 97.6 326 97.6 thin fill=pink
line 316 71.6 384 71.6 red
text 388 69 "neutral axis" left size=6.8
text 388 92 "strip δA" left size=6.8
dim 318 71.6 318 94.6 "z"
dim 326 25.6 374 25.6 "b"
dim 302 33.6 302 109.6 "d"
text 130 7 "bent beam" center bold size=7
text 350 7 "cross-section" center bold size=7
:::

- The upper layers become longer, the lower layers shorter (for a cantilever loaded at its end).
- One layer between them keeps its length: the **neutral surface**. Its line in the plane of bending is the **neutral axis**.
- The forces above and below the neutral axis make a couple that resists bending. Its moment is the **bending moment**.

## 2.5.1 Expression for the bending moment

The beam is bent into an arc of radius R. The angle at the centre is φ.

1. Neutral layer: length = Rφ (not changed).
2. A layer at the distance z above it has the length (R + z)φ. Before bending it was Rφ.
3. Strain = [(R + z)φ − Rφ]/(Rφ) = **z/R**.
4. Stress = Y × strain = Yz/R. Force on a strip of area δA: Yz δA/R.
5. Moment of this force about the neutral axis: force × z = Yz^{2} δA/R.
6. Sum over the cross-section: M = (Y/R) Σ z^{2} δA.

Σ z^{2} δA = **I_{g}** is the **geometrical moment of inertia**:

:::panel
**Bending moment M = Y I_{g}/R**. The product Y I_{g} is the **flexural rigidity**.
Rectangle (width b, thickness d): **I_{g} = bd^{3}/12**. Circle (radius r): **I_{g} = πr^{4}/4**
:::

# 2.6 Cantilever

A **cantilever** is a beam that is fixed at one end and loaded at the other (balcony, diving board, crane arm, AFM tip).

:::fig Cantilever loaded at the free end
type: draw
size: 460 125
poly 74 51 90 51 90 113 74 113 thin fill=grey
hatch 74.0 51 90.0 51 90.0 113 74.0 113
pline 90.0 85 340.0 85 dash
poly 90 90 100 89.9 110 89.5 120 88.9 130 88.1 140 87.1 150 85.9 160 84.5 170 82.9 180 81.2 190 79.3 200 77.3 210 75.2 220 72.9 230 70.5 240 68 250 65.5 260 62.8 270 60.1 280 57.4 290 54.6 300 51.7 310 48.9 320 46 320 36 310 38.9 300 41.7 290 44.6 280 47.4 270 50.1 260 52.8 250 55.5 240 58 230 60.5 220 62.9 210 65.2 200 67.3 190 69.3 180 71.2 170 72.9 160 74.5 150 75.9 140 77.1 130 78.1 120 78.9 110 79.5 100 79.9 90 80 thin fill=cream
arrow 320 36 320 7 red
text 325 10.4 "W" left bold size=7.6
dim 334 41 334 85 ""
text 339 60.4 "y_{0}" left size=7.4
dim 90 103 200 103 "x"
dim 90 119 320 119 "L"
circle 200.0 72.3 2.4 thin fill=red
text 200 56.7 "P" center bold size=7.4
text 68 82.4 "fixed end" right size=7
:::

**Depression at the free end.** The load W acts at the free end. At a point P at the distance x from the fixed end the external moment is W(L − x). In equilibrium:

W(L − x) = Y I_{g}/R. For small bending 1/R = d^{2}y/dx^{2}:

d^{2}y/dx^{2} = W(L − x)/(Y I_{g})

Integrate (dy/dx = 0 at x = 0): dy/dx = [W/(Y I_{g})](Lx − x^{2}/2)

Integrate again (y = 0 at x = 0): y = [W/(Y I_{g})](Lx^{2}/2 − x^{3}/6)

At the free end x = L:

:::panel
**y_{0} = WL^{3}/(3Y I_{g})**
Rectangle: **y_{0} = 4WL^{3}/(Ybd^{3})**. Circle: **y_{0} = 4WL^{3}/(3πr^{4}Y)**
:::

**Meaning:** the depression grows with L^{3} and falls with d^{3}. So a beam is placed with the **longer side vertical**. **I-section girders** put the material far from the neutral axis, where the stress is large: strong and light.

:::note Example 5 (cantilever)
A steel cantilever is 50 cm long, 2.0 cm wide and 5.0 mm thick. Y = 200 GPa. Find the depression by 0.50 kg at the free end, and by the same load when the longer side is vertical.
W = 4.905 N. y_{0} = 4 × 4.905 × 0.50^{3}/(2 × 10^{11} × 0.020 × (5 × 10^{−3})^{3}) = 2.4525/500 = **4.9 mm**.
Longer side vertical: b and d are exchanged, the depression is (20/5)^{2} = **16 times smaller**: **0.31 mm**.
:::

# 2.7 Torsion and Couple per Unit Twist

When one end of a rod or wire is fixed and a couple turns the other end about the axis, the rod is under **torsion**. The strain is a pure shear.

:::fig Torsion of a cylinder
type: draw
size: 460 145
poly 56 131 124 131 124 139 56 139 thin fill=grey
hatch 56.0 131 124.0 131 124.0 139 56.0 139
poly 66 131 114 131 114 47 114 47 113.5 45.3 111.9 43.7 109.4 42.3 106.1 41.1 102 40.1 97.4 39.4 92.5 39 87.5 39 82.6 39.4 78 40.1 73.9 41.1 70.6 42.3 68.1 43.7 66.5 45.3 66 47 thin fill=cream
poly 114 47 113.8 48 113.2 49.1 112.2 50.1 110.8 51 109 51.9 107 52.7 104.6 53.3 102 53.9 99.2 54.4 96.2 54.7 93.1 54.9 90 55 86.9 54.9 83.8 54.7 80.8 54.4 78 53.9 75.4 53.3 73 52.7 71 51.9 69.2 51 67.8 50.1 66.8 49.1 66.2 48 66 47 66.2 46 66.8 44.9 67.8 43.9 69.2 43 71 42.1 73 41.3 75.4 40.7 78 40.1 80.8 39.6 83.8 39.3 86.9 39.1 90 39 93.1 39.1 96.2 39.3 99.2 39.6 102 40.1 104.6 40.7 107 41.3 109 42.1 110.8 43 112.2 43.9 113.2 44.9 113.8 46 thin fill=pink
line 90 131 90 47 cons
line 84 131 84 40 dash
line 84 131 104 41 red
text 88.5 102.4 "φ" center size=6.4
dim 50 47 50 131 "L"
pline 60.6 24 63.4 19.8 66.9 16.1 70.8 12.9 75.2 10.4 80.0 8.5 84.9 7.4 90.0 7 95.1 7.4 100.0 8.5 104.8 10.4 109.2 12.9 113.1 16.1 116.6 19.8 119.4 24 red
arrow 118 23 121 27 red
text 132 30.4 "couple" left size=6.8
poly 292 83 291.6 88.5 290.6 93.9 288.8 99.1 286.4 104 283.3 108.6 279.7 112.7 275.6 116.3 271 119.4 266.1 121.8 260.9 123.6 255.5 124.6 250 125 244.5 124.6 239.1 123.6 233.9 121.8 229 119.4 224.4 116.3 220.3 112.7 216.7 108.6 213.6 104 211.2 99.1 209.4 93.9 208.4 88.5 208 83 208.4 77.5 209.4 72.1 211.2 66.9 213.6 62 216.7 57.4 220.3 53.3 224.4 49.7 229 46.6 233.9 44.2 239.1 42.4 244.5 41.4 250 41 255.5 41.4 260.9 42.4 266.1 44.2 271 46.6 275.6 49.7 279.7 53.3 283.3 57.4 286.4 62 288.8 66.9 290.6 72.1 291.6 77.5 thin fill=cream
poly 277 83 276.8 86.5 276.1 90 274.9 93.3 273.4 96.5 271.4 99.4 269.1 102.1 266.4 104.4 263.5 106.4 260.3 107.9 257 109.1 253.5 109.8 250 110 246.5 109.8 243 109.1 239.7 107.9 236.5 106.4 233.6 104.4 230.9 102.1 228.6 99.4 226.6 96.5 225.1 93.3 223.9 90 223.2 86.5 223 83 223.2 79.5 223.9 76 225.1 72.7 226.6 69.5 228.6 66.6 230.9 63.9 233.6 61.6 236.5 59.6 239.7 58.1 243 56.9 246.5 56.2 250 56 253.5 56.2 257 56.9 260.3 58.1 263.5 59.6 266.4 61.6 269.1 63.9 271.4 66.6 273.4 69.5 274.9 72.7 276.1 76 276.8 79.5 thin fill=pink
poly 271 83 270.8 85.7 270.3 88.4 269.4 91 268.2 93.5 266.7 95.8 264.8 97.8 262.8 99.7 260.5 101.2 258 102.4 255.4 103.3 252.7 103.8 250 104 247.3 103.8 244.6 103.3 242 102.4 239.5 101.2 237.2 99.7 235.2 97.8 233.3 95.8 231.8 93.5 230.6 91 229.7 88.4 229.2 85.7 229 83 229.2 80.3 229.7 77.6 230.6 75 231.8 72.5 233.3 70.2 235.2 68.2 237.2 66.3 239.5 64.8 242 63.6 244.6 62.7 247.3 62.2 250 62 252.7 62.2 255.4 62.7 258 63.6 260.5 64.8 262.8 66.3 264.8 68.2 266.7 70.2 268.2 72.5 269.4 75 270.3 77.6 270.8 80.3 thin fill=cream
line 250 83 229.2 95 navy
text 237 81.4 "r" center size=7.2
line 250 83 284.4 107.1 navy
text 262 95.4 "a" center size=7.2
line 267 66 298 49 thin
dot 267.0 66
text 301 46.4 "tube dr" left size=6.8
text 250 22.4 "cross-section" center bold size=7
poly 432 83 431.7 87.2 430.9 91.3 429.6 95.2 427.7 99 425.4 102.5 422.6 105.6 419.5 108.4 416 110.7 412.2 112.6 408.3 113.9 404.2 114.7 400 115 395.8 114.7 391.7 113.9 387.8 112.6 384 110.7 380.5 108.4 377.4 105.6 374.6 102.5 372.3 99 370.4 95.2 369.1 91.3 368.3 87.2 368 83 368.3 78.8 369.1 74.7 370.4 70.8 372.3 67 374.6 63.5 377.4 60.4 380.5 57.6 384 55.3 387.8 53.4 391.7 52.1 395.8 51.3 400 51 404.2 51.3 408.3 52.1 412.2 53.4 416 55.3 419.5 57.6 422.6 60.4 425.4 63.5 427.7 67 429.6 70.8 430.9 74.7 431.7 78.8 thin fill=blue
poly 422 83 421.8 85.9 421.3 88.7 420.3 91.4 419.1 94 417.5 96.4 415.6 98.6 413.4 100.5 411 102.1 408.4 103.3 405.7 104.3 402.9 104.8 400 105 397.1 104.8 394.3 104.3 391.6 103.3 389 102.1 386.6 100.5 384.4 98.6 382.5 96.4 380.9 94 379.7 91.4 378.7 88.7 378.2 85.9 378 83 378.2 80.1 378.7 77.3 379.7 74.6 380.9 72 382.5 69.6 384.4 67.4 386.6 65.5 389 63.9 391.6 62.7 394.3 61.7 397.1 61.2 400 61 402.9 61.2 405.7 61.7 408.4 62.7 411 63.9 413.4 65.5 415.6 67.4 417.5 69.6 419.1 72 420.3 74.6 421.3 77.3 421.8 80.1 thin fill=white
text 400 80.4 "hollow" center size=6.6
text 400 22.4 "stronger shaft" center bold size=7
:::

**Derivation.** A cylinder has the length L and the radius a. The free end is twisted by θ.

1. Think of the cylinder as many thin hollow tubes. One tube has the radius r and the thickness dr.
2. A line on this tube turns by the shear angle φ. The arc at the end is **Lφ = rθ**, so φ = rθ/L.
3. Shearing stress = nφ = nrθ/L.
4. Face area of the tube = 2πr dr. Force = (nrθ/L) × 2πr dr = (2πnθ/L) r^{2} dr.
5. Moment about the axis = force × r = (2πnθ/L) r^{3} dr.
6. Whole cylinder: C_{t} = (2πnθ/L) ∫ r^{3} dr from 0 to a = πna^{4}θ/(2L).

:::panel
**Couple per unit twist: C = C_{t}/θ = πna^{4}/(2L)** (N m/rad), also called torsional rigidity
Hollow cylinder (radii a_{1}, a_{2}): C = πn(a_{2}^{4} − a_{1}^{4})/(2L)
Torsional pendulum: **T = 2π√(I/C)**
:::

A **hollow shaft** is stronger than a solid shaft of the same material, mass and length. So drive shafts are hollow.

:::note Example 6 (twisting a wire)
A steel wire of length 1.0 m and radius 1.0 mm has n = 80 GPa. Find the couple per unit twist and the couple for a twist of 30°. A disc of moment of inertia 2.0 × 10^{−3} kg m^{2} hangs on it. Find the period.
C = π × 8 × 10^{10} × (10^{−3})^{4}/(2 × 1.0) = **0.126 N m/rad**.
30° = 0.5236 rad: couple = 0.1257 × 0.5236 = **0.0658 N m**.
T = 2π√(2.0 × 10^{−3}/0.1257) = **0.79 s**.
:::

:::note Example 7 (hollow and solid shaft)
A hollow shaft has the radii 30 mm and 40 mm. Compare its couple per unit twist with a solid shaft of the same mass and length.
Equal area: a^{2} = 40^{2} − 30^{2} = 700, a = 26.5 mm.
C_{hollow}/C_{solid} = (40^{4} − 30^{4})/a^{4} = 1.75 × 10^{6}/4.9 × 10^{5} = **3.57**.
:::

# 2.8 Elastic Materials

| Class | Behaviour | Examples and use |
|---|---|---|
| **Metals** | Large Y, small elastic strain (below 1 %) | Spring steel, phosphor bronze: springs |
| **Elastomers** | Small Y, elastic strain of some 100 % (long coiled chains) | Rubber, neoprene, silicone: tyres, seals, bearings |
| **Thermoplastics** | Between both, creep under load | Nylon, polyethylene |
| **Ceramics, glass** | Large Y, brittle | Bearings, glass fibre |
| **Composites** | Large Y with small mass | Carbon fibre: aircraft, rotor blades |
| **Superelastic alloys** | Elastic strain up to 8 % | Ni-Ti: spectacle frames, stents |

**Factors that change the elasticity:** heating makes Y smaller; impurities and hammering make it usually larger; annealing makes it smaller.

# 2.9 Failures of Engineering Materials

**Fracture** is the separation of a body into two or more parts under stress. It has two steps: a crack **begins**, then it **grows**.

:::fig Fracture and stress concentration
type: draw
size: 460 147.6
poly 44.0 125.6 76.0 125.6 76.0 105.6 61.0 83.6 59.0 83.6 44.0 105.6 thin fill=grey
poly 44.0 37.6 76.0 37.6 76.0 57.6 61.0 79.6 59.0 79.6 44.0 57.6 thin fill=grey
arrow 60.0 127.6 60.0 141.6 red
arrow 60.0 35.6 60.0 21.6 red
text 60.0 7 "very ductile (pure Au, Pb)" center bold size=7
poly 154.0 125.6 186.0 125.6 186.0 105.6 179.0 90.6 178.0 84.6 174.0 88.6 166.0 88.6 162.0 84.6 161.0 90.6 154.0 105.6 thin fill=grey
poly 154.0 37.6 186.0 37.6 186.0 57.6 179.0 72.6 175.0 78.6 165.0 78.6 161.0 72.6 154.0 57.6 thin fill=grey
arrow 170.0 127.6 170.0 141.6 red
arrow 170.0 35.6 170.0 21.6 red
text 170.0 7 "ductile (cup and cone)" center bold size=7
poly 264.0 125.6 296.0 125.6 296.0 85.6 288.0 83.6 280.0 85.6 272.0 83.6 264.0 85.6 thin fill=blue
poly 264.0 37.6 296.0 37.6 296.0 77.6 288.0 79.6 280.0 77.6 272.0 79.6 264.0 77.6 thin fill=blue
arrow 280.0 127.6 280.0 141.6 red
arrow 280.0 35.6 280.0 21.6 red
text 280.0 7 "brittle" center bold size=7
poly 366.0 39.6 434.0 39.6 434.0 123.6 366.0 123.6 thin fill=cream
poly 414.0 81.6 413.9 82.3 413.5 82.9 412.9 83.5 412.1 84.1 411.1 84.6 409.9 85.1 408.5 85.6 407.0 85.9 405.4 86.2 403.6 86.4 401.8 86.6 400.0 86.6 398.2 86.6 396.4 86.4 394.6 86.2 393.0 85.9 391.5 85.6 390.1 85.1 388.9 84.6 387.9 84.1 387.1 83.5 386.5 82.9 386.1 82.3 386.0 81.6 386.1 80.9 386.5 80.3 387.1 79.7 387.9 79.1 388.9 78.6 390.1 78.1 391.5 77.6 393.0 77.3 394.6 77 396.4 76.8 398.2 76.6 400.0 76.6 401.8 76.6 403.6 76.8 405.4 77 407.0 77.3 408.5 77.6 409.9 78.1 411.1 78.6 412.1 79.1 412.9 79.7 413.5 80.3 413.9 80.9 thin fill=white
pline 370.0 123.6 370.0 99.6 370.0 81.6 370.0 63.6 370.0 39.6 red
pline 378.0 123.6 378.0 99.6 380.2 81.6 378.0 63.6 378.0 39.6 red
pline 385.0 123.6 385.0 99.6 384.7 81.6 385.0 63.6 385.0 39.6 red
pline 415.0 123.6 415.0 99.6 415.3 81.6 415.0 63.6 415.0 39.6 red
pline 422.0 123.6 422.0 99.6 419.8 81.6 422.0 63.6 422.0 39.6 red
pline 430.0 123.6 430.0 99.6 430.0 81.6 430.0 63.6 430.0 39.6 red
pline 393.0 123.6 393.0 107.6 383.2 85.6 383.2 77.6 393.0 55.6 393.0 39.6 red
pline 407.0 123.6 407.0 107.6 416.8 85.6 416.8 77.6 407.0 55.6 407.0 39.6 red
line 414.0 81.6 442.0 101.6 thin
dot 414.0 81.6
text 445.0 99 "high" left size=6.8
text 445.0 90 "stress" left size=6.8
text 400.0 7 "stress concentration" center bold size=7
:::

| | Ductile fracture | Brittle fracture |
|---|---|---|
| Plastic deformation | Large, neck forms | Very small or none |
| Warning | Yes | **No warning**, sudden |
| Crack | Slow, stable | Very fast, unstable |
| Surface | **Cup and cone**, dull, fibrous | Flat, shiny, grainy |
| Energy absorbed | Large | Small |
| Path | Through the grains (voids join) | Along crystal planes (cleavage) or grain boundaries |
| Favoured by | High temperature, slow load | Low temperature, fast load, notches |
| Examples | Copper, mild steel | Glass, cast iron, steel at low temperature |

**Steps of ductile fracture:** neck → small voids at inclusions → the voids join to a crack → the crack grows across → shear at 45° at the rim makes the cup and cone.

**Ductile-brittle transition:** some steels become brittle below a certain temperature. In the 1940s many welded Liberty ships broke in cold water.

## 2.9.1 Stress concentration

At a hole, notch, sharp corner or crack the lines of force are pressed together. The local stress is much larger than the mean stress.

:::panel
**Stress concentration factor K_{t} = largest stress/mean stress**
Elliptical hole (half length a, tip radius ρ): **K_{t} = 1 + 2√(a/ρ)**. Round hole: **K_{t} = 3**
Griffith (brittle crack): **σ_{f} = √(2Yγ/(πa))** (γ = surface energy per unit area)
:::

**How to reduce it:** rounded corners (fillets), no sharp notches, smooth surface, holes at the end of a crack, rounded windows in aircraft (the Comet aircraft failed in 1954 by cracks that began at corners of cut-outs).

:::note Example 8 (crack in glass)
A glass plate (Y = 70 GPa, γ = 0.30 J/m^{2}) has a crack with a = 1.0 μm. Find the fracture stress. The mean stress at a notch with a = 2.0 mm and ρ = 0.080 mm is 20 MPa. Find the largest stress.
σ_{f} = √(2 × 70 × 10^{9} × 0.30/(π × 10^{−6})) = √(1.337 × 10^{16}) = **116 MPa**.
Notch: K_{t} = 1 + 2√(2.0/0.080) = 1 + 2 × 5 = **11**. Largest stress = 11 × 20 = **220 MPa**.
:::

# 2.10 Fatigue and the S-N Curve

**Fatigue** is the failure of a material under a **repeated (cyclic) load**, at a stress far below its tensile strength. About 80 to 90 % of all failures of moving metal parts come from fatigue: axles, springs, turbine blades, aircraft wings.

**Three stages:** 1. A small crack **begins** at the surface (notch, scratch, slip band). 2. The crack **grows** a little in every cycle and leaves **beach marks**. 3. The rest of the section breaks **suddenly**.

**S-N curve (Wohler curve).** Many equal test pieces are loaded with different stress amplitudes S. The number of cycles N to failure is plotted on a logarithmic axis.

:::fig S-N curve (Wohler curve)
type: draw
size: 460 132
arrow 60 19.6 330 19.6 navy
arrow 60 19.6 60 115.6 navy
text 334 17 "cycles N (log scale)" left size=7
text 60 120 "stress amplitude S" center size=7
pline 64.0 106.3 220.0 55.6 322.0 55.6 red
pline 64.0 95.6 72.0 91 80.0 87.8 88.0 85.1 96.0 82.6 104.0 80.2 112.0 77.9 120.0 75.8 128.0 73.7 136.0 71.7 144.0 69.7 152.0 67.8 160.0 65.9 168.0 64.1 176.0 62.2 184.0 60.5 192.0 58.7 200.0 57 208.0 55.3 216.0 53.7 224.0 52 232.0 50.4 240.0 48.8 248.0 47.2 256.0 45.6 264.0 44.1 272.0 42.5 280.0 41 288.0 39.5 296.0 38 304.0 36.5 312.0 35.1 320.0 33.6 blue
line 60 55.6 220 55.6 cons
line 70 16.6 70 19.6 thin
text 70 7 "10^{3}" center size=7
line 118 16.6 118 19.6 thin
text 118 7 "10^{4}" center size=7
line 166 16.6 166 19.6 thin
text 166 7 "10^{5}" center size=7
line 214 16.6 214 19.6 thin
text 214 7 "10^{6}" center size=7
line 262 16.6 262 19.6 thin
text 262 7 "10^{7}" center size=7
line 310 16.6 310 19.6 thin
text 310 7 "10^{8}" center size=7
line 275 55.6 286 73.6 thin
dot 275.0 55.6
text 289 71 "steel: endurance limit" left size=6.8
line 296 38 336 39.6 thin
dot 296.0 38
text 339 37 "aluminium" left size=6.8
text 100 107 "finite life" center size=6.8
:::

- Large stress: failure after few cycles (**low cycle fatigue**, below about 10^{4}).
- **Ferrous metals and titanium:** the curve becomes horizontal near 10^{6} to 10^{7} cycles. This stress is the **endurance limit (fatigue limit)**. Below it the part does not fail by fatigue. For steel it is about half of the tensile strength.
- **Aluminium and copper alloys:** the curve falls all the time. So the **fatigue strength** at a given number of cycles (often 5 × 10^{8}) is stated.

:::panel
Basquin's equation for the sloping part: **S = A N^{−b}**. Stress ratio R = S_{min}/S_{max}, mean stress = (S_{max} + S_{min})/2
:::

**Factors that affect fatigue**

| Factor | Effect |
|---|---|
| Stress amplitude and mean stress | Larger values: shorter life |
| Surface | Rough surface: shorter life; polishing, **shot peening**, case hardening: longer life |
| Notches, holes, corners | Stress concentration: much shorter life |
| Size | Larger parts have more defects: shorter life |
| Temperature | High temperature: shorter life |
| Environment | Salt water, rust (**corrosion fatigue**): shorter life |
| Material | Fine grains and few inclusions: longer life |

:::note Example 9 (life of a part)
A steel follows S = A N^{−b}. It fails after 10^{4} cycles at 400 MPa and after 10^{6} cycles at 250 MPa. Find the life at 300 MPa. The endurance limit is 230 MPa: what happens at 220 MPa?
b = log(400/250)/log(100) = 0.2041/2 = 0.102. N = 10^{4} × (400/300)^{1/0.102} = 10^{4} × 16.8 = **1.7 × 10^{5} cycles**.
220 MPa is below the endurance limit, so the part **does not fail** by fatigue.
:::

# 2.11 Practice (with answers)

:::panel
1. Which modulus belongs to a change of shape? (**rigidity modulus**)
2. Y = 200 GPa, σ = 0.25. Find n. (**80 GPa**)
3. What are the theoretical limits of Poisson's ratio? (**−1 and 0.5**)
4. Which layer of a bent beam keeps its length? (**the neutral layer**)
5. The length of a cantilever is doubled. How does the depression change? (**8 times**)
6. The radius of a wire is doubled. How does the couple per unit twist change? (**16 times**)
7. What does a cup and cone surface show? (**ductile fracture**)
8. What is the stress concentration factor of a round hole? (**3**)
9. What is plotted in a Wohler curve? (**stress amplitude against number of cycles**)
10. A load is applied suddenly. How large is the stress? (**twice the static stress**)
:::

# 2.12 Quick Revision

:::panel
**Curve:** proportional limit, elastic limit, yield points, hardening, ultimate strength, neck, fracture.
**Relations:** Y = 2n(1 + σ), Y = 3K(1 − 2σ), Y = 9Kn/(3K + n); −1 < σ < 0.5.
**Bending:** strain z/R, M = Y I_{g}/R; I_{g} = bd^{3}/12 or πr^{4}/4. **Cantilever:** y_{0} = WL^{3}/(3Y I_{g}).
**Torsion:** C = πna^{4}/(2L), T = 2π√(I/C). Hollow shafts are stronger.
**Fracture:** ductile = neck, cup and cone; brittle = sudden, flat. K_{t} = 1 + 2√(a/ρ).
**Fatigue:** repeated load; begin, grow, sudden break; S-N curve; endurance limit for steel.
:::

# 2.13 Important Exam Questions

:::panel
1. Draw the stress-strain curve and explain the important points.
2. Explain strain hardening and strain softening.
3. Define the elastic moduli and Poisson's ratio.
4. Derive the relation between Y, n and σ.
5. State the relation between K, Y and σ. Obtain the limiting values of Poisson's ratio.
6. Distinguish between static and dynamic loading.
7. Derive the expression for the bending moment of a beam.
8. What is a cantilever? Derive the depression at the loaded end.
9. Derive the expression for the couple per unit twist of a cylinder.
10. Distinguish between ductile and brittle fracture. Explain stress concentration.
11. What is fatigue? Explain the factors that affect it and the S-N curve.
12. Numericals: moduli, bending, cantilever, torsion, stress concentration, fatigue life.
:::
