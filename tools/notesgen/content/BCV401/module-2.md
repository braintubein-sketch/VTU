---
code: BCV401
subject: Analysis of Structures
scheme: VTU 2022 Scheme
module: 2
title: Deflection of Beams and Strain Energy
syllabus: Moment area method: derivation, Mohr's theorems, sign convention; application to determinate prismatic beams and beams of varying cross section; use of moment diagram by parts. Strain energy: principle of virtual displacements, principle of virtual forces, strain energy and complementary energy, strain energy due to axial force, bending, shear and torsion. Castigliano's theorems and their application to the deflection of beams, trusses and frames. (Texts: C. S. Reddy, Basic Structural Analysis; R. C. Hibbeler, Structural Analysis)
---

# 2.1 Moment Area Method

The moment area method finds the slope and the deflection of a beam from the area of its M/EI diagram. It was developed by Otto Mohr, so its two rules are called Mohr's theorems.

## 2.1.1 Mohr's theorems, sign convention and moment diagram by parts

:::fig Elastic curve, tangents at A and B, and the M/EI diagram
type: draw
size: 460 122
pline 70 112 370 112 thin
pline 70 112 77.5 110.6 85 109.2 92.5 107.9 100 106.5 107.5 105.1 115 103.8 122.5 102.5 130 101.2 137.5 99.9 145 98.7 152.5 97.5 160 96.3 167.5 95.1 175 94 182.5 93 190 92 197.5 91 205 90.1 212.5 89.2 220 88.4 227.5 87.7 235 87 242.5 86.3 250 85.8 257.5 85.3 265 84.8 272.5 84.4 280 84.1 287.5 83.9 295 83.7 302.5 83.6 310 83.5 317.5 83.5 325 83.6 332.5 83.8 340 84 347.5 84.3 355 84.6 362.5 85 370 85.5 navy
pline 130 101.2 340 65.2 dash
pline 178 88 340 81.8 dash
text 130 106.6 "A" center bold size=7.4
text 282 89.5 "B" center bold size=7.4
dot 130 101.2
dot 280 84.1
line 130 101.2 130 16 cons
line 280 84.1 280 16 cons
dim 283 75.5 283 84.1 ""
text 294 77.2 "δ" center bold size=7.4
poly 130 16 130 35.6 137.5 36.7 145 37.7 152.5 38.7 160 39.6 167.5 40.3 175 41 182.5 41.6 190 42.1 197.5 42.5 205 42.8 212.5 42.9 220 43 227.5 42.9 235 42.8 242.5 42.5 250 42.1 257.5 41.6 265 41 272.5 40.3 280 39.6 280 16 thin fill=blue
line 70 16 370 16 navy
text 205 28 "area of the M/EI diagram" center size=7
text 376 14 "M/EI" left size=7.2
text 376 110 "beam axis" left size=7.2
poly 233 16 236 16 236 38.6 233 38.7 thin fill=pink
dim 236 7 280 7 "x"
text 234 44 "dx" center size=7
:::

**Theorem 1 (slope):** the change of slope between two points A and B of an elastic curve is equal to the **area of the M/EI diagram** between the two points.

**Theorem 2 (deflection):** the vertical deviation of point B from the tangent drawn at A is equal to the **moment of the area of the M/EI diagram** between A and B, taken about B.

**Proof**

Take a small length dx of the beam between A and B at a distance x from B. From the theory of bending, 1/R = M/EI. The angle between the tangents at the ends of dx is

dθ = dx/R = (M/EI) dx

Adding all such angles from A to B,

**θ_{B} − θ_{A} = ∫(M/EI) dx = area of the M/EI diagram between A and B**

The two tangents of the length dx cut the vertical through B at points separated by

dδ = x dθ = (M/EI) x dx

Adding from A to B,

**δ = ∫(M/EI) x dx = A x̄**

where A is the area of the M/EI diagram and x̄ is the distance of its centroid from B.

**Sign convention**

- Sagging moment is positive, so its M/EI area is positive.
- Positive area means the tangent at the right point is turned anticlockwise from the tangent at the left point.
- Positive deviation means the point lies above the reference tangent.

**Moment diagram by parts:** instead of one combined diagram, draw a separate diagram for each load and reaction. Each part is then a simple triangle or parabola whose area and centroid are known.

| Shape (base b, height h) | Area | Centroid from the vertical side |
|---|---|---|
| Rectangle | bh | b/2 |
| Triangle | bh/2 | b/3 |
| Parabola (UDL on a cantilever) | bh/3 | b/4 |
| Half parabola (UDL, simply supported) | 2bh/3 | 3b/8 |

**When to use it:** the method is quick when the tangent at one point is known to be horizontal, as in a cantilever or a symmetrical beam.

:::note Example 1 (Use of the moment diagram by parts)
**Question.** A simply supported beam AB of span 6 m carries 60 kN at C, 2 m from A. EI = 20 000 kN·m². Find the slopes at A and B, the deflection under the load and the greatest deflection.

**Solution.** R_{A} = 60 × 4/6 = 40 kN and R_{B} = 20 kN

At a distance x from A the moment has two parts: 40x (sagging) and −60(x − 2) for x > 2 m (hogging). At B the parts are +240 and −240 kN·m.

Area 1 = ½ × 6 × 240 = 720, centroid 2 m from B. Area 2 = −½ × 4 × 240 = −480, centroid 4/3 m from B.

**Slope at A:** deviation of B from the tangent at A = (720 × 2 − 480 × 4/3)/EI = 800/EI

θ_{A} = (800/EI)/6 = 133.33/EI = **0.00667 rad**

**Slope at B:** change of slope from A to B = (720 − 480)/EI = 240/EI, so θ_{B} = (240 − 133.33)/EI = 106.67/EI = **0.00533 rad**

**Deflection at C:** drop of the tangent at A = 2 × 133.33/EI = 266.67/EI. Deviation of C from it = ½ × 2 × 80 × (2/3)/EI = 53.33/EI

δ_{C} = (266.67 − 53.33)/EI = 213.33/EI = **10.67 mm**

**Greatest deflection:** the slope is zero where the area from A is 133.33. The area up to C is 80. Beyond C the moment is 120 − 20x, so

120(x − 2) − 10(x² − 4) = 53.33, which gives x = 2.734 m from A

δ_{max} = moment of this area about A = 232.25/EI = **11.61 mm**
:::

:::fig Moment diagram by parts for a beam with one point load
type: draw
size: 460 151.4
line 110 115 380 115 navy
poly 110 113.5 104 104.5 116 104.5 thin fill=cream
poly 380 113.5 374 104.5 386 104.5 thin fill=cream
circle 377 102.5 1.8
circle 383 102.5 1.8
arrow 200 135 200 117 red
text 200 139.4 "60 kN" center size=7.2
text 98 112.4 "A" center bold navy size=7.2
text 392 112.4 "B" center bold navy size=7.2
text 200 104.4 "C" center bold navy size=7.2
dim 110 93 200 93 "2 m"
dim 200 93 380 93 "4 m"
line 110 43 380 43 thin
poly 110 43 380 43 380 79 thin fill=blue
poly 200 43 380 43 380 7 thin fill=pink
text 385 72.4 "+240" left size=7.2
text 385 8.4 "−240" left size=7.2
text 308 50.4 "part 1: 40x" center size=7.2
text 330.5 30.4 "part 2: 60(x − 2)" center size=7.2
text 100 42.4 "M (kN·m)" right size=7.2
:::

## 2.1.2 Application to prismatic beams

### Example 2: Standard cases of a simply supported beam

**Question.** Using the moment area method find the maximum slope and deflection of a simply supported beam of span L carrying (a) a central point load W, (b) a UDL w over the whole span.

**Solution.**

The loads are symmetrical, so the slope at mid-span C is zero. Use the tangent at C as the reference.

**(a) Central point load W**

:::fig Simply supported beam with a central load
type: draw
size: 460 142
line 78 92 78 20 cons
line 245 92 245 20 cons
line 412 92 412 20 cons
arrow 245 138 245 110 red
text 245 141 "W" center size=7.2
line 78 108 412 108 navy
line 78 109.4 412 109.4 navy
poly 78 108 72 99 84 99 thin fill=cream
poly 412 108 406 99 418 99 thin fill=cream
circle 409 97 1.8
circle 415 97 1.8
text 87 98 "A" left bold navy size=7.6
text 248 98 "C" left bold navy size=7.6
text 421 98 "B" left bold navy size=7.6
dim 78 78 245 78 "L/2"
dim 245 78 412 78 "L/2"
poly 78 20 78 20 245 54 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "" bold navy size=7.6
text 8 12 "(M/EI)" size=6.4
text 245 57 "WL/4EI" center size=7
text 245 34.4 "+" center bold size=8
:::

Area of the M/EI diagram between A and C:

A_{1} = ½ × (L/2) × WL/(4EI) = WL²/(16EI)

Since θ_{C} = 0, the slope at A is

**θ_{A} = WL²/(16EI)**

The deviation of A from the horizontal tangent at C is equal to the deflection at C. The centroid of the triangle is at (2/3)(L/2) = L/3 from A.

δ_{C} = A_{1} × L/3 = [WL²/(16EI)] × (L/3)

**δ_{C} = WL³/(48EI)**

**(b) UDL over the whole span**

:::fig Simply supported beam with a UDL
type: draw
size: 460 142
line 78 92 78 20 cons
line 245 92 245 20 cons
line 412 92 412 20 cons
poly 78 110 412 110 412 121 78 121 thin fill=blue
arrow 78 121 78 110 thin
arrow 93.2 121 93.2 110 thin
arrow 108.4 121 108.4 110 thin
arrow 123.5 121 123.5 110 thin
arrow 138.7 121 138.7 110 thin
arrow 153.9 121 153.9 110 thin
arrow 169.1 121 169.1 110 thin
arrow 184.3 121 184.3 110 thin
arrow 199.5 121 199.5 110 thin
arrow 214.6 121 214.6 110 thin
arrow 229.8 121 229.8 110 thin
arrow 245 121 245 110 thin
arrow 260.2 121 260.2 110 thin
arrow 275.4 121 275.4 110 thin
arrow 290.5 121 290.5 110 thin
arrow 305.7 121 305.7 110 thin
arrow 320.9 121 320.9 110 thin
arrow 336.1 121 336.1 110 thin
arrow 351.3 121 351.3 110 thin
arrow 366.5 121 366.5 110 thin
arrow 381.6 121 381.6 110 thin
arrow 396.8 121 396.8 110 thin
arrow 412 121 412 110 thin
text 245 125 "w per unit length" center size=7.2
line 78 108 412 108 navy
line 78 109.4 412 109.4 navy
poly 78 108 72 99 84 99 thin fill=cream
poly 412 108 406 99 418 99 thin fill=cream
circle 409 97 1.8
circle 415 97 1.8
text 87 98 "A" left bold navy size=7.6
text 248 98 "C" left bold navy size=7.6
text 421 98 "B" left bold navy size=7.6
dim 78 78 412 78 "L"
poly 78 20 78 20 91.9 25.4 105.8 30.4 119.8 34.9 133.7 38.9 147.6 42.4 161.5 45.5 175.4 48.1 189.3 50.2 203.2 51.9 217.2 53.1 231.1 53.8 245 54 258.9 53.8 272.8 53.1 286.8 51.9 300.7 50.2 314.6 48.1 328.5 45.5 342.4 42.4 356.3 38.9 370.2 34.9 384.2 30.4 398.1 25.4 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "" bold navy size=7.6
text 8 12 "(M/EI)" size=6.4
text 245 57 "wL²/8EI" center size=7
text 245 34.4 "+" center bold size=8
:::

The M/EI diagram is a parabola with the ordinate wL²/(8EI) at C.

Area between A and C: A_{2} = (2/3) × (L/2) × wL²/(8EI) = wL³/(24EI)

**θ_{A} = wL³/(24EI)**

The centroid of the half parabola is at (5/8)(L/2) = 5L/16 from A.

δ_{C} = A_{2} × 5L/16 = [wL³/(24EI)] × (5L/16)

**δ_{C} = 5wL⁴/(384EI)**

**Example:** for L = 6 m, w = 20 kN/m and EI = 30 000 kN·m²

θ_{A} = 20 × 216/(24 × 30 000) = 0.006 rad; δ_{C} = 5 × 20 × 1296/(384 × 30 000) = 0.01125 m = 11.25 mm

:::note Example 3 (Cantilever: standard cases)
**Question.** Find the slope and deflection at the free end of a cantilever of span L with (a) a load W at the free end, (b) a UDL w over the whole span.

**Solution.** The tangent at the fixed end is horizontal, so the slope at the free end is the whole area of the M/EI diagram. The deflection is the moment of this area about the free end.

(a) Triangle of height WL/(EI): area = WL²/(2EI), centroid 2L/3 from the free end

**θ = WL²/(2EI)** and **δ = WL³/(3EI)**

(b) Parabola of height wL²/(2EI): area = (1/3) × L × wL²/(2EI) = wL³/(6EI), centroid 3L/4 from the free end

**θ = wL³/(6EI)** and **δ = wL⁴/(8EI)**
:::

**Standard results**

| Beam and load | Maximum slope | Maximum deflection |
|---|---|---|
| Cantilever, W at the free end | WL²/(2EI) | WL³/(3EI) |
| Cantilever, UDL w | wL³/(6EI) | wL⁴/(8EI) |
| Cantilever, moment M at the free end | ML/(EI) | ML²/(2EI) |
| Simply supported, W at the middle | WL²/(16EI) | WL³/(48EI) |
| Simply supported, UDL w | wL³/(24EI) | 5wL⁴/(384EI) |

## 2.1.3 Beams of varying cross section

When I changes along the beam, divide each ordinate of the bending moment diagram by its own EI. The M/EI diagram then has a step at every change of section. The two theorems are used in the same way.

### Example 4: Cantilever of varying section

**Question.** A cantilever AB of length 4 m is fixed at A. The moment of inertia is 2I for the first 2 m from the fixed end and I for the rest. It carries 30 kN at the middle and 20 kN at the free end. Find the slope and deflection at the free end and at the middle by the moment area method. Take EI = 20 000 kN·m².

**Solution.**

**Bending moments**

M_{B} = 0; M_{C} = 20 × 2 = 40 kN·m (hogging); M_{A} = 20 × 4 + 30 × 2 = 140 kN·m (hogging)

**M/EI diagram**

- Part AC has 2I: 140/2EI = 70/EI at A and 40/2EI = 20/EI at C
- Part CB has I: 40/EI at C and 0 at B

:::fig Cantilever of varying section: loads and M/EI diagram (in terms of 1/EI)
type: draw
size: 460 152
line 78 102 78 64 cons
line 245 102 245 64 cons
line 412 102 412 64 cons
arrow 245 148 245 120 red
text 245 151 "30 kN" center size=7.2
arrow 412 148 412 120 red
text 412 151 "20 kN" center size=7.2
line 78 118 412 118 navy
line 78 119.4 412 119.4 navy
line 78 104 78 133
hatch 78 104 71 104 71 133 78 133
text 81 108 "A" left bold navy size=7.6
text 248 108 "C" left bold navy size=7.6
text 415 108 "B" left bold navy size=7.6
dim 78 88 245 88 "2 m (2I)"
dim 245 88 412 88 "2 m (I)"
poly 78 64 78 20 245 51.4 245 38.9 412 64 412 64 navy fill=pink
line 72 64 418 64 thin
text 8 65 "" bold navy size=7.6
text 8 56 "(M/EI)" size=6.4
text 82 12 "70" left size=7
text 242 42.4 "20" right size=7
text 249 32.9 "40" left size=7
text 207.4 51.2 "−" center bold size=8
:::

The slope at A is zero, so the tangent at A is the reference.

**Areas**

- Area 1 (rectangle in AC) = 20 × 2/EI = 40/EI, centroid 1 m from A
- Area 2 (triangle in AC) = ½ × 2 × 50/EI = 50/EI, centroid 2/3 m from A
- Area 3 (triangle in CB) = ½ × 2 × 40/EI = 40/EI, centroid 2/3 m from C

**Slope at the free end**

θ_{B} = (40 + 50 + 40)/EI = 130/EI = 130/20 000 = **0.0065 rad**

**Deflection at the free end** (moments of the areas about B)

δ_{B} = [40 × 3 + 50 × (4 − 2/3) + 40 × (2 − 2/3)]/EI

= (120 + 166.67 + 53.33)/EI = 340/EI = 340/20 000 = 0.017 m = **17 mm downwards**

**Slope at the middle**

θ_{C} = (40 + 50)/EI = 90/20 000 = **0.0045 rad**

**Deflection at the middle** (moments of areas 1 and 2 about C)

δ_{C} = [40 × 1 + 50 × (2 − 2/3)]/EI = 106.67/EI = 0.00533 m = **5.33 mm downwards**

:::note Example 5 (Simply supported beam of varying section)
**Question.** A simply supported beam of span 8 m carries 80 kN at the middle. The moment of inertia is I for 2 m at each end and 2I for the middle 4 m. EI = 32 000 kN·m². Find the slope at the supports and the deflection at the middle.

**Solution.** R_{A} = 40 kN, so M = 40x: 80 kN·m at 2 m and 160 kN·m at the middle

M/EI ordinates: 80/EI just before D, 80/2EI = 40/EI just after D, and 160/2EI = 80/EI at C

By symmetry the slope at C is zero.

Area AD = ½ × 2 × 80 = 80. Area DC = ½ × (40 + 80) × 2 = 120

**θ_{A}** = (80 + 120)/EI = 200/32 000 = **0.00625 rad**

δ_{C} is the moment of these areas about A. Split DC into a rectangle 40 × 2 = 80 (centroid 3 m from A) and a triangle ½ × 2 × 40 = 40 (centroid 3.333 m from A).

δ_{C} = [80 × 1.333 + 80 × 3 + 40 × 3.333]/EI = 480/32 000 = 0.015 m = **15 mm**
:::

:::fig Beam of varying section and its M/EI diagram (in terms of 1/EI)
type: draw
size: 460 148
line 78 98 78 20 cons
line 161.5 98 161.5 20 cons
line 245 98 245 20 cons
line 328.5 98 328.5 20 cons
line 412 98 412 20 cons
arrow 245 144 245 116 red
text 245 147 "80 kN" center size=7.2
line 78 114 412 114 navy
line 78 115.4 412 115.4 navy
poly 78 114 72 105 84 105 thin fill=cream
poly 412 114 406 105 418 105 thin fill=cream
circle 409 103 1.8
circle 415 103 1.8
text 87 104 "A" left bold navy size=7.6
text 164.5 104 "D" left bold navy size=7.6
text 248 104 "C" left bold navy size=7.6
text 331.5 104 "E" left bold navy size=7.6
text 421 104 "B" left bold navy size=7.6
dim 78 84 161.5 84 "2 m (I)"
dim 161.5 84 245 84 "2 m (2I)"
dim 245 84 328.5 84 "2 m (2I)"
dim 328.5 84 412 84 "2 m (I)"
poly 78 20 78 20 161.5 60 161.5 40 245 60 328.5 40 328.5 60 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "" bold navy size=7.6
text 8 12 "(M/EI)" size=6.4
text 158.5 60 "80" right size=7
text 165.5 34 "40" left size=7
text 245 63 "80" center size=7
text 245 37.4 "+" center bold size=8
:::

# 2.2 Principle of Virtual Work

- **Virtual displacements:** if a body in equilibrium is given a small virtual displacement, the total work done by all the forces is zero for a rigid body. For an elastic body, external virtual work = internal virtual work.
- **Virtual forces:** the external work done by virtual forces moving through the real displacements is equal to the internal work of the virtual stresses moving through the real strains.

**Unit load method:** apply a unit virtual load at the point in the direction of the required deflection.

- Beam or frame: **1 × δ = ∫(Mm/EI) dx**, where M is due to the real loads and m due to the unit load
- Truss: **1 × δ = Σ(PkL/AE)**, where P is due to the real loads and k due to the unit load

A **virtual** displacement or force is an imaginary, very small one. It is given only for the calculation and does not change the real loads.

# 2.3 Strain Energy and Complementary Energy

**Strain energy** is the energy stored in a body when it is deformed by loads. For an elastic body it is equal to the work done by the loads.

:::fig Work done by a gradually applied load; strain energy and complementary energy
type: draw
size: 460 113
poly 70.0 28 172.0 87.5 172.0 28 thin fill=blue
arrow 70 28 198 28 navy
arrow 70 28 70 106 navy
pline 70.0 28 172.0 87.5 navy thick
dot 172.0 87.5
text 172 84.9 "" left bold size=7.5
text 140 39.4 "U = Pδ/2" center size=7
text 196 18 "Deformation δ" right size=7.4
text 75 101 "Load P" left size=7.4
text 130 7 "Linear material" center bold size=7.5
poly 270.0 28 275.1 43.5 280.2 49.1 285.3 53.3 290.4 56.8 295.5 59.9 300.6 62.6 305.7 65.1 310.8 67.4 315.9 69.5 321.0 71.6 326.1 73.5 331.2 75.3 336.3 77 341.4 78.7 346.5 80.3 351.6 81.8 356.7 83.3 361.8 84.7 366.9 86.1 372.0 87.5 372.0 28 thin fill=blue
poly 270.0 28 275.1 43.5 280.2 49.1 285.3 53.3 290.4 56.8 295.5 59.9 300.6 62.6 305.7 65.1 310.8 67.4 315.9 69.5 321.0 71.6 326.1 73.5 331.2 75.3 336.3 77 341.4 78.7 346.5 80.3 351.6 81.8 356.7 83.3 361.8 84.7 366.9 86.1 372.0 87.5 270.0 87.5 thin fill=cream
arrow 270 28 398 28 navy
arrow 270 28 270 106 navy
pline 270.0 28 275.1 43.5 280.2 49.1 285.3 53.3 290.4 56.8 295.5 59.9 300.6 62.6 305.7 65.1 310.8 67.4 315.9 69.5 321.0 71.6 326.1 73.5 331.2 75.3 336.3 77 341.4 78.7 346.5 80.3 351.6 81.8 356.7 83.3 361.8 84.7 366.9 86.1 372.0 87.5 navy thick
dot 372.0 87.5
text 372 84.9 "" left bold size=7.5
text 334 42.9 "strain energy" center size=7
text 300.4 75.8 "complementary" center size=7
text 396 18 "Deformation δ" right size=7.4
text 275 101 "Load P" left size=7.4
text 330 7 "Nonlinear material" center bold size=7.5
:::

The area under the load–deformation curve is the **strain energy U**. The area above the curve, between it and the load axis, is the **complementary energy U***. For a linear elastic material the two are equal. A gradually applied load does the work U = ½ × load × deformation.

**Axial load P**

Extension δ = PL/(AE)

U = ½ P δ, so **U = P²L/(2AE)**

For a truss, U = ΣP²L/(2AE).

**Bending moment M**

A length dx bends through dθ = M dx/(EI). Work done on it dU = ½ M dθ = M² dx/(2EI)

**U = ∫M² dx/(2EI)**

**Shear force V**

For a small block of area dA, shear stress τ and shear strain φ = τ/G, energy per unit volume is τ²/(2G). For a uniform shear stress τ = V/A over the length dx

dU = τ²/(2G) × A dx = V² dx/(2GA). For the real, non-uniform distribution a shape factor k is used:

**U = ∫kV² dx/(2GA)**, with k = 6/5 for a rectangular section.

**Torsion T**

Angle of twist θ = TL/(GJ)

U = ½ T θ, so **U = T²L/(2GJ)**, or ∫T² dx/(2GJ)

**Example:** a cantilever of length L with a load W at the free end has M = Wx measured from the free end.

U = ∫_{0}^{L} W²x² dx/(2EI) = W²L³/(6EI)

Equating it to the work done ½Wδ gives δ = WL³/(3EI).

**Remember**

| Action | Strain energy | Stiffness that resists it |
|---|---|---|
| Axial force P | P²L/(2AE) | AE |
| Bending moment M | ∫M² dx/(2EI) | EI |
| Shear force V | ∫kV² dx/(2GA) | GA |
| Torsion T | T²L/(2GJ) | GJ |

# 2.4 Castigliano's Theorems

**Castigliano's first theorem:** in a linearly elastic structure with unyielding supports and constant temperature, the partial derivative of the total strain energy with respect to any load is equal to the **displacement of the point of application of that load in its direction**.

∂U/∂P_{i} = δ_{i} and ∂U/∂M_{i} = θ_{i}

**Proof**

Let loads P_{1}, P_{2}, …, P_{n} act gradually on a body and produce displacements δ_{1}, δ_{2}, …, δ_{n} in their directions. The strain energy is U.

(i) Increase P_{1} by a small amount dP_{1}. The strain energy becomes U + (∂U/∂P_{1})dP_{1}.

(ii) Now apply the loads in the reverse order: first dP_{1}, then P_{1}, …, P_{n}. The work of dP_{1} alone is ½dP_{1}dδ_{1}, which is very small. When the other loads are applied, dP_{1} is already acting and moves through δ_{1}, so it does the work dP_{1}δ_{1}. The total is U + dP_{1}δ_{1}.

The final energy does not depend on the order of loading, so

U + (∂U/∂P_{1})dP_{1} = U + dP_{1}δ_{1}, giving **∂U/∂P_{1} = δ_{1}**

**For bending:** U = ∫M²dx/(2EI), so **δ = ∫(M/EI)(∂M/∂P) dx**. For a truss δ = Σ(PL/AE)(∂P/∂W). If no load acts at the point, add a dummy load Q and put Q = 0 after differentiation.

**Castigliano's second theorem (least work):** the redundant forces of an indeterminate structure have values that make the total strain energy a minimum: ∂U/∂R = 0.

**How to use the first theorem**

1. To find a deflection, a load must act at that point in that direction. If there is none, add a dummy load Q.
2. To find a slope, a couple must act at the point. If there is none, add a dummy couple M_{0}.
3. Write M (or P for a truss) in terms of the loads and differentiate it.
4. Put the dummy load equal to zero before integrating. This saves work.

## 2.4.1 Deflection of beams

:::note Example 6 (Cantilever with a UDL by Castigliano's theorem)
**Question.** A cantilever of span 3 m carries a UDL of 20 kN/m. EI = 15 000 kN·m². Find the deflection and slope at the free end by Castigliano's theorem.

**Solution.** Measure x from the free end B.

**Deflection:** add a dummy load Q at B, downwards.

M = −(Qx + 10x²) and ∂M/∂Q = −x. With Q = 0:

δ_{B} = ∫_{0}^{3} (10x²)(x) dx/EI = (10 × 3⁴/4)/EI = 202.5/15 000 = 0.0135 m = **13.5 mm**

**Slope:** add a dummy clockwise couple M_{0} at B.

M = −(M_{0} + 10x²) and ∂M/∂M_{0} = −1. With M_{0} = 0:

θ_{B} = ∫_{0}^{3} 10x² dx/EI = 90/15 000 = **0.006 rad**

**Check:** wL⁴/(8EI) = 13.5 mm and wL³/(6EI) = 0.006 rad
:::

:::fig Cantilever with a UDL and a dummy load Q at the free end
type: draw
size: 460 152
line 78 92 78 54 cons
line 412 92 412 54 cons
poly 78 110 412 110 412 121 78 121 thin fill=blue
arrow 78 121 78 110 thin
arrow 93.2 121 93.2 110 thin
arrow 108.4 121 108.4 110 thin
arrow 123.5 121 123.5 110 thin
arrow 138.7 121 138.7 110 thin
arrow 153.9 121 153.9 110 thin
arrow 169.1 121 169.1 110 thin
arrow 184.3 121 184.3 110 thin
arrow 199.5 121 199.5 110 thin
arrow 214.6 121 214.6 110 thin
arrow 229.8 121 229.8 110 thin
arrow 245 121 245 110 thin
arrow 260.2 121 260.2 110 thin
arrow 275.4 121 275.4 110 thin
arrow 290.5 121 290.5 110 thin
arrow 305.7 121 305.7 110 thin
arrow 320.9 121 320.9 110 thin
arrow 336.1 121 336.1 110 thin
arrow 351.3 121 351.3 110 thin
arrow 366.5 121 366.5 110 thin
arrow 381.6 121 381.6 110 thin
arrow 396.8 121 396.8 110 thin
arrow 412 121 412 110 thin
text 245 125 "20 kN/m" center size=7.2
arrow 412 138 412 110 red
text 412 141 "Q" center size=7.2
line 78 108 412 108 navy
line 78 109.4 412 109.4 navy
line 78 94 78 123
hatch 78 94 71 94 71 123 78 123
text 81 98 "A" left bold navy size=7.6
text 415 98 "B" left bold navy size=7.6
dim 78 78 412 78 "3 m"
poly 78 54 78 20 91.9 22.8 105.8 25.4 119.8 28 133.7 30.4 147.6 32.7 161.5 34.9 175.4 36.9 189.3 38.9 203.2 40.7 217.2 42.4 231.1 44 245 45.5 258.9 46.9 272.8 48.1 286.8 49.2 300.7 50.2 314.6 51.1 328.5 51.9 342.4 52.5 356.3 53.1 370.2 53.5 384.2 53.8 398.1 53.9 412 54 412 54 navy fill=pink
line 72 54 418 54 thin
text 8 55 "BMD" bold navy size=7.6
text 8 46 "(kN·m)" size=6.4
text 82 13 "90" left size=7
text 161.3 41.8 "−" center bold size=8
:::

:::note Example 7 (Simply supported beam with a central load)
**Question.** Find the central deflection of a simply supported beam of span L with a load W at the middle by Castigliano's theorem.

**Solution.** R_{A} = W/2, so M = Wx/2 and ∂M/∂W = x/2 for x from 0 to L/2. The two halves are the same.

δ = 2∫_{0}^{L/2} (Wx/2)(x/2) dx/EI = (W/2EI) × (L/2)³/3 = **WL³/(48EI)**
:::

## 2.4.2 Deflection of trusses

For a truss U = ΣP²L/(2AE), so **δ = ΣP(∂P/∂W)L/(AE)**. Here P is the force in a member due to all the loads, and ∂P/∂W is the change of this force for a unit increase of the load W.

:::note Example 8 (Bracket with two members)
**Question.** A bracket has a tie AC and a horizontal strut BC. A is 3 m above B on a wall and C is 4 m from the wall. A load W = 60 kN hangs from C. The areas are 1000 mm² for AC and 2000 mm² for BC, and E = 200 kN/mm². Find the vertical deflection of C.

**Solution.** AC = 5 m, sin θ = 0.6, cos θ = 0.8

F_{AC} = W/0.6 = 1.667W = +100 kN and F_{BC} = −0.8 × 1.667W = −1.333W = −80 kN

| Member | L (mm) | A (mm²) | P (kN) | ∂P/∂W | P(∂P/∂W)L/(AE) (mm) |
|---|---|---|---|---|---|
| AC | 5000 | 1000 | +100 | 1.667 | 4.167 |
| BC | 4000 | 2000 | −80 | −1.333 | 1.067 |

δ_{C} = 4.167 + 1.067 = **5.23 mm downwards**
:::

:::fig Two-member bracket; forces in kN
type: draw
size: 460 135.9
line 150 117.5 254 39.5 navy
line 150 39.5 254 39.5 navy
circle 150 117.5 2 fill=white thin
circle 150 39.5 2 fill=white thin
circle 254 39.5 2 fill=white thin
poly 148.5 117.5 140 111.5 140 123.5 thin fill=cream
line 140 105.5 140 129.5
hatch 140 105.5 133 105.5 133 129.5 140 129.5
poly 148.5 39.5 140 33.5 140 45.5 thin fill=cream
line 140 27.5 140 51.5
hatch 140 27.5 133 27.5 133 51.5 140 51.5
text 284 19.9 "W = 60 kN" center bold size=7.4
arrow 254 36.5 254 17.5 red
text 207.4 83.1 "+100" center red size=7.4
text 202 27.9 "−80" center red size=7.4
text 156 123.9 "A" center bold navy size=7.6
text 155 45.9 "B" center bold navy size=7.6
text 263 41.9 "C" center bold navy size=7.6
dim 116.2 39.5 116.2 117.5 "3 m"
dim 150 7 254 7 "4 m"
text 277.4 104.5 "AC: A = 1000 mm²" left size=7.2
text 277.4 91.5 "BC: A = 2000 mm²" left size=7.2
:::

### Example 9: Deflections of a truss

**Question.** A truss ACB has a span of 8 m. The joint C is 3 m above the middle D of the bottom chord, and the members are AD, DB, AC, CB and CD. A load of 90 kN acts at D. The area is 1500 mm² for AC and CB and 1000 mm² for the other members. E = 200 kN/mm². Find the vertical deflection of D and the horizontal movement of the roller B.

**Solution.**

:::fig Truss with the forces P in kN due to the load
type: draw
size: 460 139.8
line 120 43.4 224 43.4 navy
line 224 43.4 328 43.4 navy
line 120 43.4 224 121.4 navy
line 224 121.4 328 43.4 navy
line 224 121.4 224 43.4 navy
circle 120 43.4 2 fill=white thin
circle 328 43.4 2 fill=white thin
circle 224 121.4 2 fill=white thin
circle 224 43.4 2 fill=white thin
text 172 32.8 "+60" center red size=7
text 276 32.8 "+60" center red size=7
text 167.2 86.2 "−75" center red size=7
text 280.8 86.2 "−75" center red size=7
text 236 75.9 "+90" center red size=7
poly 120 41.9 114 32.9 126 32.9 thin fill=cream
poly 328 41.9 322 32.9 334 32.9 thin fill=cream
circle 325 30.9 1.8
circle 331 30.9 1.8
dim 120 7 224 7 "4 m"
dim 224 7 328 7 "4 m"
dim 359.2 43.4 359.2 121.4 "3 m"
arrow 224 40.4 224 23.4 red
text 224 15.8 "90 kN" center bold size=7.4
text 111 44.8 "A" center bold navy size=7.6
text 337 44.8 "B" center bold navy size=7.6
text 224 127.8 "C" center bold navy size=7.6
text 232 46.8 "D" center bold navy size=7.6
:::

**Forces P due to the 90 kN load**

R_{A} = R_{B} = 45 kN; for the inclined members sin θ = 0.6 and cos θ = 0.8

F_{AC} = F_{CB} = −45/0.6 = −75 kN; F_{AD} = F_{DB} = 75 × 0.8 = +60 kN; F_{CD} = +90 kN

**Unit vertical load at D**

All the forces are 1/90 of the forces P: k_{AC} = k_{CB} = −0.8333; k_{AD} = k_{DB} = +0.6667; k_{CD} = +1

**Unit horizontal load at B (outwards)**

It passes straight along the bottom chord: k′_{AD} = k′_{DB} = +1; the other members have zero force.

**Table** (L in mm, A in mm², forces in kN)

| Member | L | A | P | k | PkL/A | k′ | Pk′L/A |
|---|---|---|---|---|---|---|---|
| AC | 5000 | 1500 | −75 | −0.8333 | 208.3 | 0 | 0 |
| CB | 5000 | 1500 | −75 | −0.8333 | 208.3 | 0 | 0 |
| AD | 4000 | 1000 | 60 | 0.6667 | 160.0 | 1 | 240.0 |
| DB | 4000 | 1000 | 60 | 0.6667 | 160.0 | 1 | 240.0 |
| CD | 3000 | 1000 | 90 | 1 | 270.0 | 0 | 0 |
| Total | | | | | **1006.7** | | **480.0** |

**Vertical deflection of D**

δ_{D} = ΣPkL/(AE) = 1006.7/200 = **5.03 mm downwards**

**Horizontal movement of B**

δ_{B} = ΣPk′L/(AE) = 480/200 = **2.40 mm to the right (outwards)**

The same result comes from Castigliano's theorem, because ∂P/∂W is the force due to a unit load.

## 2.4.3 Deflection of frames

### Example 10: Deflections of a bent frame

**Question.** A bracket ABC is fixed at A. AB is vertical and 4 m high, and BC is horizontal and 3 m long. A vertical load of 20 kN acts downwards at C. Find the vertical and horizontal deflections of C using Castigliano's theorem. EI = 30 000 kN·m² for both members.

**Solution.**

:::fig Bracket ABC and its bending moment diagram (kN·m, drawn on the tension side)
type: draw
size: 460 149.4
line 110 14 110 102 navy
line 110 102 176 102 navy
line 98 14 122 14
hatch 98 14 98 7 122 7 122 14
arrow 176 128 176 104 red
text 176 131 "20 kN" center size=7.2
arrow 198 102 178 102 navy
text 202 99.4 "Q = 0" left size=7
dim 81.4 14 81.4 102 "4 m"
dim 110 84.4 176 84.4 "3 m"
text 100 19.4 "A" center bold navy size=7.6
text 104 107.4 "B" center bold navy size=7.6
text 182 90.4 "C" center bold navy size=7.6
poly 300 14 267 14 267 102 300 102 thin fill=pink
poly 300 102 300 135 366 102 366 102 thin fill=pink
line 300 14 300 102 navy
line 300 102 366 102 navy
line 288 14 312 14
hatch 288 14 288 7 312 7 312 14
text 308 137.4 "60" center bold size=7.4
text 274 19.4 "60" center bold size=7.4
:::

Let the vertical load at C be W. Add a dummy horizontal load Q at C, acting towards the left. It bends the column to the opposite side from W, so its moment is subtracted.

**Bending moments**

| Member | Origin | Limits | M | ∂M/∂W | ∂M/∂Q |
|---|---|---|---|---|---|
| CB | C, x along CB | 0 to 3 m | −Wx | −x | 0 |
| BA | B, y downwards | 0 to 4 m | −3W + Qy | −3 | +y |

**Vertical deflection of C** (put Q = 0)

δ_{V} = ∫(M/EI)(∂M/∂W) dx

= (1/EI)[∫_{0}^{3} Wx² dx + ∫_{0}^{4} 9W dy]

= (1/EI)[9W + 36W] = 45W/EI

With W = 20 kN: δ_{V} = 900/30 000 = 0.030 m = **30 mm downwards**

**Horizontal deflection of C** (put Q = 0)

δ_{H} = ∫(M/EI)(∂M/∂Q) dx

= (1/EI)∫_{0}^{4} (−3W)(y) dy = −(3W/EI)(16/2) = −24W/EI

With W = 20 kN: δ_{H} = −480/30 000 = −0.016 m

The negative sign shows that C moves opposite to Q, that is **16 mm to the right**.

**Resultant deflection** = √(30² + 16²) = **34 mm**

**Remark:** the energy due to axial force and shear is neglected, because it is very small compared with the energy due to bending. Most of the vertical deflection (36W of the 45W) comes from the bending of the column.

:::note Common mistakes in this module
- Taking moments of the area about the wrong point. Take them about the point where the deviation is needed.
- Taking the deviation from the tangent as the deflection. They are equal only when the reference tangent is horizontal.
- Forgetting to divide by 2I where the section is 2I.
- Leaving out the dummy load when there is no load at the point.
- Integrating before differentiating. Differentiate M first; the integration is then short.
:::

# 2.5 Practice (with answers)

:::panel
1. A cantilever of 2 m carries 15 kN at its free end. EI = 10 000 kN·m². Find the deflection. **Answer:** 4 mm
2. A simply supported beam of 4 m carries 15 kN/m. EI = 10 000 kN·m². Find the central deflection. **Answer:** 5 mm
3. Find the slope at the ends of the same beam. **Answer:** 0.004 rad
4. A bar 2 m long with A = 500 mm² carries 50 kN. E = 200 kN/mm². Find the strain energy. **Answer:** 25 J
5. A cantilever of 3 m carries 12 kN at the free end. EI = 9000 kN·m². Find the strain energy in bending. **Answer:** 72 J
6. A cantilever of 2 m carries 6 kN/m. EI = 4000 kN·m². Find the slope at the free end. **Answer:** 0.002 rad
:::

# Quick Revision

:::panel
- Mohr 1: change of slope = area of the M/EI diagram between the two points.
- Mohr 2: deviation from the tangent = moment of the area of the M/EI diagram about the point where the deviation is measured.
- Strain energy: axial P²L/(2AE); bending ∫M²dx/(2EI); shear ∫kV²dx/(2GA); torsion T²L/(2GJ)
- Linear material: strain energy = complementary energy.
- Castigliano 1: δ = ∂U/∂P and θ = ∂U/∂M. Castigliano 2: ∂U/∂R = 0
- Beam: δ = ∫(M/EI)(∂M/∂P)dx. Truss: δ = ΣP(∂P/∂W)L/(AE)
:::

# 2.6 Important Exam Questions

:::panel
1. State and prove the moment area theorems.
2. Derive the slope and deflection of a simply supported beam with a central load and with a UDL by the moment area method.
3. Find the slope and deflection of a beam of varying cross section by the moment area method.
4. Explain the use of the moment diagram by parts with an example.
5. Explain the principle of virtual displacements and the principle of virtual forces.
6. Define strain energy and complementary energy. Derive the strain energy due to axial force, bending, shear and torsion.
7. State and prove Castigliano's first theorem.
8. Find the deflection of a given beam, truss or frame using Castigliano's theorem.
:::
