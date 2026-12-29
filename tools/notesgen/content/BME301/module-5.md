---
code: BME301
subject: Mechanics of Materials
scheme: VTU 2022 Scheme
module: 5
title: Torsion of Circular Shafts and Columns
syllabus: Introduction, pure torsion, assumptions, derivation of the torsional equation, polar modulus, torsional rigidity and torsional stiffness, power transmitted by solid and hollow circular shafts. Columns: buckling and stability, long and short columns, critical load, Euler's formula for different end conditions, Rankine's formula. (Texts: F. Beer and R. Johnston, Mechanics of Materials; R. K. Bansal, Strength of Materials)
---

# 5.1 Torsion of Circular Shafts

A shaft is in **torsion** when equal and opposite moments act about its axis at the two ends. The moment is called the **torque** or twisting moment T. A shaft that carries only a torque, and no bending moment or axial force, is in **pure torsion**. Motor shafts, propeller shafts and screwdrivers are examples.

**Assumptions**

1. The material is homogeneous, isotropic and obeys Hooke's law.
2. The shaft is straight and has a uniform circular section.
3. Sections that are plane and circular before twisting remain plane and circular after it.
4. The twist is uniform along the length, and radii remain straight.
5. The shear stress does not exceed the elastic limit.

:::fig Shaft fixed at one end and twisted at the other
type: draw
size: 460 124
line 80 30 80 100
hatch 70 24 80 24 80 106 70 106
line 80 100 300 100
line 80 30 300 30
ellipse 300 65 16 35
line 80 65 332 65 center
line 80 82 316 82 thin
line 80 82 314 50 red
line 300 65 316 82 thin
line 300 65 314 50 red
text 120 84.5 "A" center bold size=7.5
text 322 84 "B" left bold size=7.5
text 320 45 "B'" left bold size=7.5
text 292 62 "O" right bold size=7.5
text 154 73.5 "φ" center size=8
text 318 63 "θ" left size=8
dim 80 14 300 14 "L"
earc 350 65 12 24 -60 240 navy
arrow 345 87 341 84 navy
text 368 62 "T" left bold size=8
:::

**Relation between shear stress and twist**

A shaft of radius R and length L is fixed at one end, and a torque T twists the other end through an angle θ. A line AB on the surface moves to AB'.

Shear strain φ = BB'/L = Rθ/L

Also φ = τ/G, where τ is the shear stress at the surface. Therefore τ/G = Rθ/L, so

**τ/R = Gθ/L**   … (1)

G, θ and L are constant for the shaft, so the shear stress at any radius r is q = τr/R. It is zero at the centre and greatest at the surface.

**Relation between torque and shear stress**

:::fig Elementary ring and the stress distribution
type: draw
size: 460 100
circle 150 50 42 fill=blue
circle 150 50 28 
circle 150 50 23
dot 150 50
line 150 50 174.2 64
text 160 61 "r" center size=7.5
arrow 215 74 173 66
text 219 71 "ring dA = 2πr dr" left size=7.5
line 340 50 424 50 center
line 340 50 382 50 navy
poly 382 50 424 50 424 86 thin fill=pink
poly 382 50 340 50 340 14 thin fill=pink
text 428 74 "τ" left size=8
text 382 4 "Stress across a diameter" center size=7.5
:::

Take a ring of radius r and thickness dr. Its area is dA = 2πr dr.

Force on the ring = q dA = (τ/R) r dA

Its moment about the axis = (τ/R) r^{2} dA

Total torque T = (τ/R) ∫r^{2} dA = (τ/R) J, where J = ∫r^{2} dA is the polar moment of inertia

**T/J = τ/R**   … (2)

From (1) and (2): **T/J = τ/R = Gθ/L**

J = πD^{4}/32 for a solid shaft and π(D^{4} − d^{4})/32 for a hollow shaft. In this equation θ is in radians.

# 5.2 Polar Modulus, Torsional Rigidity and Power

**Polar modulus**

Polar modulus Z_{p} is the polar moment of inertia divided by the outer radius, Z_{p} = J/R. Then T = τZ_{p}, so Z_{p} measures the torsional strength.

- Solid shaft: Z_{p} = (πD^{4}/32)/(D/2) = **πD^{3}/16**
- Hollow shaft: Z_{p} = **π(D^{4} − d^{4})/(16D)**

**Torsional rigidity**

Torsional rigidity is the product GJ. From T/J = Gθ/L, GJ = TL/θ, so it is the torque needed to produce a twist of one radian in a unit length of the shaft.

**Power transmitted**

Work done by a torque T in one revolution = T × 2π

At N revolutions per minute, the work done per second is 2πNT/60. So

**P = 2πNT/60** watts, with T in N·m

**Torsional stiffness** is the torque per unit angle of twist: k = T/θ = GJ/L.

:::note Example 1 (power of a solid shaft)
Find the power that a solid shaft of 75 mm diameter can transmit at 200 rpm if the shear stress is 50 N/mm^{2}.
T = πτD^{3}/16 = π × 50 × 75^{3}/16 = 4.142 × 10^{6} N·mm = 4142 N·m.
P = 2πNT/60 = 2π × 200 × 4141.7/60 = 86 745 W = **86.7 kW**.
:::

| Bending | Torsion |
|---|---|
| M/I = σ/y = E/R | T/J = τ/R = Gθ/L |
| I = second moment of area about the NA | J = polar moment of area about the axis |
| Section modulus Z = I/y_{max} | Polar modulus Z_{p} = J/R |
| Flexural rigidity EI | Torsional rigidity GJ |
| Direct stress, zero at the neutral axis | Shear stress, zero at the centre |

# 5.3 Problems on Shafts

### Example 2: Design of a Hollow Shaft

**Question.** A hollow shaft with an internal diameter 0.6 times its external diameter transmits 500 kW at 120 rpm. The maximum torque is 20% more than the mean. The shear stress must not exceed 70 N/mm² and the twist must not exceed 1° in a length of 3 m. Find the diameters. Take G = 80 GPa.

**Solution.**

**Torque**

P = 2πNT/60, so the mean torque is

T_{mean} = 60 × 500 × 10^{3}/(2π × 120) = 39 789 N·m

T_{max} = 1.2 × 39 789 = 47 746 N·m = **47.746 × 10^{6} N·mm**

**Section properties**

J = π(D^{4} − d^{4})/32 = π D^{4}(1 − 0.6^{4})/32 = π × 0.8704 D^{4}/32 = 0.08545 D^{4}

**(i) Strength**

T/J = τ/R, so T = τ × J/(D/2) = 70 × 0.1709 D^{3}

47.746 × 10^{6} = 11.963 D^{3}

D^{3} = 3.991 × 10^{6}, so D = **158.6 mm**

**(ii) Stiffness**

θ = 1° = π/180 = 0.017453 rad

T/J = Gθ/L, so J = TL/(Gθ) = 47.746 × 10^{6} × 3000/(80 × 10^{3} × 0.017453) = 102.59 × 10^{6} mm⁴

0.08545 D^{4} = 102.59 × 10^{6}

D^{4} = 1200.6 × 10^{6}, so D = **186.1 mm**

**Diameters**

The larger value satisfies both conditions:

External diameter **D = 186.1 mm, say 190 mm**

Internal diameter **d = 0.6 × 190 = 114 mm**

Here the stiffness, not the strength, decides the size.

### Example 3: Hollow and Solid Shafts Compared

**Question.** A solid shaft transmits 100 kW at 150 rpm with a maximum shear stress of 60 N/mm². Find its diameter. If it is replaced by a hollow shaft of the same material and strength with d = 0.6D, find the diameters and the percentage saving in weight. Why is a hollow shaft better?

**Solution.**

**Solid shaft**

T = 60P/(2πN) = 60 × 100 × 10^{3}/(2π × 150) = 6366.2 N·m = 6.3662 × 10^{6} N·mm

T = πτd_{s}^{3}/16, so d_{s}^{3} = 16 × 6.3662 × 10^{6}/(π × 60) = 540 380

**d_{s} = 81.45 mm**

**Hollow shaft**

T = πτ(D^{4} − d^{4})/(16D) = πτD^{3}(1 − 0.6^{4})/16

D^{3} = 540 380/0.8704 = 620 840

**D = 85.31 mm** and **d = 0.6 × 85.31 = 51.19 mm**

**Saving in weight**

The weight is proportional to the area, because the length and the material are the same.

Area of the solid shaft = π(81.45)^{2}/4 = 5210.6 mm²

Area of the hollow shaft = π(85.31^{2} − 51.19^{2})/4 = 3658.1 mm²

Saving = (5210.6 − 3658.1)/5210.6 × 100 = **29.8%**

**Why a hollow shaft is better**

- In torsion the stress is zero at the centre and greatest at the surface, so the material near the centre of a solid shaft does little work.
- For the same weight, a hollow shaft has a larger J. It carries more torque and is stiffer.
- For the same torque it is lighter, and the hole can carry oil, wires or a control rod.

### Example 4: Stepped shaft

**Question.** A steel shaft is 1.8 m long. It is 60 mm in diameter for 1 m and 50 mm for the other 0.8 m. It carries a torque of 2 kN·m. Find the maximum shear stress and the total angle of twist. G = 80 GPa.

:::fig Stepped shaft (two shafts in series)
type: draw
size: 460 67
poly 110 19 270 19 270 55 110 55 thin fill=blue
poly 270 23 398 23 398 51 270 51 thin fill=cream
line 110 15 110 61 thick
hatch 110 15 102 15 102 61 110 61
line 100 37 412 37 center
text 190 42.4 "60 mm diameter" center size=7.2
text 334 42.4 "50 mm diameter" center size=7.2
dim 110 7 270 7 "1 m"
dim 270 7 398 7 "0.8 m"
earc 406 37 6 20 -70 200 red
arrow 404 56 409 55 red
text 418 42.4 "2 kN·m" left size=7.4
:::

**Solution.** Both parts carry the same torque (shafts in series), and the angles of twist are added.

J_{1} = π × 60^{4}/32 = 1.2723 × 10^{6} mm^{4} and J_{2} = π × 50^{4}/32 = 0.6136 × 10^{6} mm^{4}

The stress is greatest in the thin part: τ = 16T/(πd^{3}) = 16 × 2 × 10^{6}/(π × 50^{3}) = **81.5 N/mm^{2}**

In the thick part: τ = 16 × 2 × 10^{6}/(π × 60^{3}) = 47.2 N/mm^{2}

θ = (T/G)(L_{1}/J_{1} + L_{2}/J_{2}) = [2 × 10^{6}/(80 × 10^{3})](1000/(1.2723 × 10^{6}) + 800/(0.6136 × 10^{6}))

= 0.01965 + 0.03259 = 0.05224 rad = **2.99°**

If two shafts are joined side by side (**in parallel**), the angle of twist is the same and the torques are added: T = T_{1} + T_{2}.

# 5.4 Columns and Struts

A **column** is a vertical member that carries an axial compressive load. A **strut** is any member in compression, for example in a truss or a machine.

| Point | Short column | Long column |
|---|---|---|
| Failure | Crushing | Buckling (sudden sideways bending) |
| Slenderness ratio (mild steel) | Small, below about 80 | Large, above about 80 |
| Load at failure | σ_{c}A | Euler's load π²EI/L_{e}² |
| Depends on | Strength σ_{c} of the material | Stiffness E and the least I |

- **Radius of gyration:** k = √(I/A). The least value is used.
- **Slenderness ratio:** λ = L_{e}/k.
- **Effective length L_{e}:** the length of an equal column with hinged ends that has the same crippling load.
- **Crippling (critical, buckling) load:** the load at which a long column just begins to buckle.

:::fig Buckled shapes and effective lengths for the four end conditions
type: draw
size: 460 173.6
line 60 40.6 60 136.6 hidden
pline 60.0 40.6 61.3 43 62.5 45.4 63.7 47.8 64.9 50.2 66.1 52.6 67.3 55 68.4 57.4 69.4 59.8 70.4 62.2 71.3 64.6 72.2 67 72.9 69.4 73.6 71.8 74.3 74.2 74.8 76.6 75.2 79 75.6 81.4 75.8 83.8 76.0 86.2 76.0 88.6 76.0 91 75.8 93.4 75.6 95.8 75.2 98.2 74.8 100.6 74.3 103 73.6 105.4 72.9 107.8 72.2 110.2 71.3 112.6 70.4 115 69.4 117.4 68.4 119.8 67.3 122.2 66.1 124.6 64.9 127 63.7 129.4 62.5 131.8 61.3 134.2 60.0 136.6 thick
circle 60 38.1 2.5 thin fill=white
line 50 35.6 70 35.6 navy
hatch 50 35.6 70 35.6 70 30.6 50 30.6
circle 60 139.1 2.5 thin fill=white
arrow 60 166.6 60 142.6 red
text 65 155 "P" left size=7.2
text 60 18 "Both ends hinged" center bold size=7.2
text 60 7 "L_{e} = L" center size=7.2
line 170 40.6 170 136.6 hidden
pline 170.0 40.6 170.0 43 170.1 45.4 170.1 47.8 170.3 50.2 170.4 52.6 170.6 55 170.8 57.4 171.0 59.8 171.3 62.2 171.6 64.6 171.9 67 172.3 69.4 172.7 71.8 173.1 74.2 173.5 76.6 174.0 79 174.5 81.4 175.0 83.8 175.5 86.2 176.1 88.6 176.7 91 177.3 93.4 177.9 95.8 178.6 98.2 179.2 100.6 179.9 103 180.6 105.4 181.4 107.8 182.1 110.2 182.8 112.6 183.6 115 184.4 117.4 185.2 119.8 185.9 122.2 186.7 124.6 187.5 127 188.4 129.4 189.2 131.8 190.0 134.2 190.8 136.6 thick
line 158 40.6 182 40.6 navy
hatch 158 40.6 182 40.6 182 34.6 158 34.6
arrow 190.8 161.6 190.8 137.6 red
text 195.8 150 "P" left size=7.2
text 170 18 "Fixed and free" center bold size=7.2
text 170 7 "L_{e} = 2L" center size=7.2
line 290 40.6 290 136.6 hidden
pline 290.0 40.6 290.1 43 290.4 45.4 291.0 47.8 291.7 50.2 292.6 52.6 293.6 55 294.8 57.4 296.1 59.8 297.4 62.2 298.8 64.6 300.2 67 301.5 69.4 302.8 71.8 304.0 74.2 305.0 76.6 305.9 79 306.6 81.4 307.2 83.8 307.5 86.2 307.6 88.6 307.5 91 307.2 93.4 306.6 95.8 305.9 98.2 305.0 100.6 304.0 103 302.8 105.4 301.5 107.8 300.2 110.2 298.8 112.6 297.4 115 296.1 117.4 294.8 119.8 293.6 122.2 292.6 124.6 291.7 127 291.0 129.4 290.4 131.8 290.1 134.2 290.0 136.6 thick
line 278 40.6 302 40.6 navy
hatch 278 40.6 302 40.6 302 34.6 278 34.6
line 278 136.6 302 136.6 navy
hatch 278 136.6 302 136.6 302 142.6 278 142.6
arrow 290 167.6 290 143.6 red
text 295 156 "P" left size=7.2
text 290 18 "Both ends fixed" center bold size=7.2
text 290 7 "L_{e} = L/2" center size=7.2
line 400 40.6 400 136.6 hidden
pline 400.0 40.6 400.1 43 400.2 45.4 400.5 47.8 401.0 50.2 401.5 52.6 402.1 55 402.7 57.4 403.5 59.8 404.3 62.2 405.1 64.6 406.0 67 406.9 69.4 407.8 71.8 408.7 74.2 409.5 76.6 410.3 79 411.1 81.4 411.8 83.8 412.4 86.2 412.9 88.6 413.3 91 413.6 93.4 413.8 95.8 413.9 98.2 413.8 100.6 413.6 103 413.3 105.4 412.9 107.8 412.3 110.2 411.6 112.6 410.8 115 409.9 117.4 408.9 119.8 407.8 122.2 406.7 124.6 405.4 127 404.1 129.4 402.8 131.8 401.4 134.2 400.0 136.6 thick
line 388 40.6 412 40.6 navy
hatch 388 40.6 412 40.6 412 34.6 388 34.6
circle 400 139.1 2.5 thin fill=white
arrow 400 166.6 400 142.6 red
text 405 155 "P" left size=7.2
text 400 18 "Fixed and hinged" center bold size=7.2
text 400 7 "L_{e} = L/√2" center size=7.2
:::

# 5.5 Euler's Theory of Long Columns

**Assumptions**

1. The column is initially straight and has a uniform section, and the load is truly axial.
2. The material is homogeneous, isotropic and obeys Hooke's law.
3. The column is long and fails by buckling alone. The direct stress is very small compared with the bending stress.
4. The self-weight is neglected, and hinged ends have no friction.

:::fig Column with both ends hinged
type: draw
size: 460 134
line 230 16 230 118 center
earc 230 67 30 51 -90 90 red
arrow 230 134 230 119 red
arrow 230 0 230 15 red
text 238 125 "P" left bold size=8
text 238 4 "P" left bold size=8
text 222 113 "B" right bold size=8
text 222 14 "A" right bold size=8
line 230 47 257.6 47 thin
text 262 44 "y" left size=8
dim 196 16 196 47 "x"
dim 172 16 172 118 "L"
:::

**Derivation**

At a distance x from A let the sideways deflection be y. The bending moment is M = −Py.

EI d^{2}y/dx^{2} = −Py, so d^{2}y/dx^{2} + (P/EI) y = 0

The solution is y = C_{1} cos(x√(P/EI)) + C_{2} sin(x√(P/EI))

At A, x = 0 and y = 0, so C_{1} = 0.

At B, x = L and y = 0, so C_{2} sin(L√(P/EI)) = 0.

If C_{2} = 0 the column has not bent at all. So sin(L√(P/EI)) = 0, which gives

L√(P/EI) = 0, π, 2π, …

The smallest useful value is π, and it gives the crippling load:

**P = π^{2}EI/L^{2}**

I is the least second moment of area, because a column buckles about its weakest axis.

**Other end conditions**

In general P = π^{2}EI/L_{e}^{2}, where L_{e} is the effective length.

| End condition | Effective length L_{e} | Crippling load |
|---|---|---|
| Both ends hinged | L | π²EI/L² |
| One end fixed, other end free | 2L | π²EI/(4L²) |
| Both ends fixed | L/2 | 4π²EI/L² |
| One end fixed, other end hinged | L/√2 | 2π²EI/L² |

## 5.5.1 One end fixed and the other end free

Let the free end move sideways by a. At a height x from the fixed end the deflection is y and the moment is P(a − y).

EI d^{2}y/dx^{2} = P(a − y). Put k^{2} = P/(EI). The solution with y = 0 and dy/dx = 0 at x = 0 is

y = a(1 − cos kx)

At x = L, y = a, so cos kL = 0 and kL = π/2. Hence **P = π^{2}EI/(4L^{2})**

## 5.5.2 Both ends fixed

Each fixed end gives a moment M_{0}. EI d^{2}y/dx^{2} = M_{0} − Py. With y = 0 and dy/dx = 0 at x = 0:

y = (M_{0}/P)(1 − cos kx)

At x = L, y = 0, so cos kL = 1 and kL = 2π. Hence **P = 4π^{2}EI/L^{2}**

## 5.5.3 One end fixed and the other end hinged

The hinge must give a horizontal force H. EI d^{2}y/dx^{2} = H(L − x) − Py. The solution is

y = C_{1} cos kx + C_{2} sin kx + (H/P)(L − x)

y = 0 at x = 0 gives C_{1} = −HL/P. dy/dx = 0 at x = 0 gives C_{2} = H/(Pk).

y = 0 at x = L gives **tan kL = kL**. The smallest root is kL = 4.493, so P = 20.2EI/L^{2}, which is taken as **P = 2π^{2}EI/L^{2}**

:::note Example 5 (timber column)
A timber column 150 mm × 100 mm is 3 m long and hinged at both ends. Find the safe load by Euler's formula with a factor of safety of 5. E = 12 GPa.
Least I = 150 × 100^{3}/12 = 12.5 × 10^{6} mm^{4}.
P = π^{2} × 12 000 × 12.5 × 10^{6}/3000^{2} = 164 493 N = 164.5 kN.
Safe load = 164.5/5 = **32.9 kN**.
:::

:::note Example 6 (steel strut)
A solid steel strut of 40 mm diameter is 1.5 m long, fixed at one end and hinged at the other. Find the crippling load. E = 200 GPa.
I = π × 40^{4}/64 = 125 664 mm^{4}, k = d/4 = 10 mm, L_{e} = 1500/√2 = 1060.7 mm, λ = 106 (a long column).
P = π^{2} × 200 000 × 125 664/1060.7^{2} = 220 490 N = **220.5 kN**.
:::

# 5.6 Limitations of Euler's Formula and Rankine's Formula

**Slenderness ratio**

With I = Ak^{2}, where k is the least radius of gyration, Euler's load becomes P = π^{2}EA/(L_{e}/k)^{2}. The critical stress is

σ_{cr} = P/A = **π^{2}E/λ^{2}**, where λ = L_{e}/k is the slenderness ratio

:::fig Critical stress and slenderness ratio
type: draw
size: 460 154
arrow 90 22 425 22 navy
arrow 90 22 90 150 navy
line 90 108.4 188.1 108.4 thick
pline 173.8 140.7 177.5 130.8 181.2 122 185 114.3 188.8 107.4 192.5 101.3 196.2 95.8 200 90.8 203.8 86.4 207.5 82.3 211.2 78.6 215 75.3 218.8 72.2 222.5 69.4 226.2 66.9 230 64.5 233.8 62.3 237.5 60.3 241.2 58.4 245 56.7 248.8 55 252.5 53.5 256.2 52.1 260 50.8 263.8 49.6 267.5 48.4 271.2 47.3 275 46.3 278.8 45.4 282.5 44.5 286.2 43.6 290 42.8 293.8 42.1 297.5 41.3 301.2 40.7 305 40 308.8 39.4 312.5 38.8 316.2 38.3 320 37.7 323.8 37.2 327.5 36.8 331.2 36.3 335 35.9 338.8 35.5 342.5 35.1 346.2 34.7 350 34.3 353.8 34 357.5 33.6 361.2 33.3 365 33 368.8 32.7 372.5 32.4 376.2 32.2 380 31.9 383.8 31.7 387.5 31.4 391.2 31.2 395 31 398.8 30.7 402.5 30.5 red
pline 90 108.4 96.2 108.1 102.5 107 108.8 105.4 115 103.1 121.2 100.5 127.5 97.4 133.8 94.1 140 90.6 146.2 87 152.5 83.5 158.8 80 165 76.6 171.2 73.3 177.5 70.2 183.8 67.2 190 64.4 196.2 61.8 202.5 59.4 208.8 57.1 215 55 221.2 53 227.5 51.2 233.8 49.5 240 47.9 246.2 46.5 252.5 45.1 258.8 43.8 265 42.7 271.2 41.6 277.5 40.6 283.8 39.7 290 38.8 296.2 38 302.5 37.2 308.8 36.5 315 35.8 321.2 35.2 327.5 34.6 333.8 34.1 340 33.5 346.2 33.1 352.5 32.6 358.8 32.2 365 31.8 371.2 31.4 377.5 31 383.8 30.7 390 30.4 396.2 30.1 402.5 29.8 blue
line 188.1 22 188.1 108.4 hidden
text 84 105.4 "σc" right size=8
text 188.1 11 "λ = π√(E/σc)" center size=7.5
text 425 11 "Slenderness ratio λ" right size=7.5
text 96 145 "Critical stress" left size=7.5
text 205 125 "Euler: σ = π²E/λ²" left size=7.5
text 112 60 "Rankine" left size=7.5
text 126 112 "Crushing" center size=7.5
:::

**Limitations of Euler's formula**

- As λ becomes small, Euler's stress rises without limit. In fact the stress can never exceed the crushing stress σ_{c}.
- So the formula is valid only when π^{2}E/λ^{2} ≤ σ_{c}, that is, **λ ≥ π√(E/σ_{c})**. For mild steel with E = 200 GPa and σ_{c} = 320 N/mm² the limit is about 79.
- It neglects direct compression, so it gives too high a load for short and medium columns.
- Real columns are never perfectly straight or perfectly axially loaded.

**Rankine's formula**

Rankine combined the crushing load P_{c} = σ_{c}A of a short column with Euler's load P_{e} = π^{2}EI/L_{e}^{2} of a long column:

1/P = 1/P_{c} + 1/P_{e}, so P = P_{c}/(1 + P_{c}/P_{e})

P_{c}/P_{e} = σ_{c}A L_{e}^{2}/(π^{2}EAk^{2}) = [σ_{c}/(π^{2}E)] λ^{2}

**P = σ_{c}A/(1 + aλ^{2})**, where a = σ_{c}/(π^{2}E) is Rankine's constant

**How it removes the limitation**

- For a short column λ is small, aλ^{2} is negligible and P is nearly σ_{c}A, the crushing load.
- For a long column 1/P_{c} is small compared with 1/P_{e}, and P is nearly Euler's load.

So one formula serves for short, medium and long columns. Usual values of a are 1/7500 for mild steel and 1/1600 for cast iron.

**Rankine's constants**

| Material | σ_{c} (N/mm²) | a |
|---|---|---|
| Mild steel | 320 | 1/7500 |
| Wrought iron | 250 | 1/9000 |
| Cast iron | 550 | 1/1600 |
| Timber | 35 to 50 | 1/750 |

The formula is also called the **Rankine-Gordon formula**.

### Example 7: Column Problem by Euler and Rankine

**Question.** A hollow cast iron column has an external diameter of 200 mm and an internal diameter of 150 mm. It is 4.5 m long and fixed at both ends. Find the crippling load by Euler's and by Rankine's formula and say which one should be used. Hence find the safe load with a factor of safety of 4. Take E = 100 GPa, σ_{c} = 550 N/mm² and a = 1/1600.

**Solution.**

**Section properties**

A = π(200^{2} − 150^{2})/4 = **13 744.5 mm²**

I = π(200^{4} − 150^{4})/64 = **53.689 × 10^{6} mm⁴**

k = √(I/A) = √(53.689 × 10^{6}/13 744.5) = **62.5 mm**

**Effective length and slenderness ratio**

Both ends are fixed, so L_{e} = L/2 = 2250 mm

λ = L_{e}/k = 2250/62.5 = **36**

**Euler's load**

P = π^{2}EI/L_{e}^{2} = π^{2} × 100 × 10^{3} × 53.689 × 10^{6}/2250^{2}

= 10.467 × 10^{6} N = **10 467 kN**

**Rankine's load**

P = σ_{c}A/(1 + aλ^{2}) = 550 × 13 744.5/(1 + 36^{2}/1600)

= 7.5595 × 10^{6}/1.81 = 4.1765 × 10^{6} N = **4176.5 kN**

**Which formula to use**

Euler's formula is valid only if λ ≥ π√(E/σ_{c}) = π√(100 000/550) = 42.4. Here λ = 36, so the column is not long enough for it. Euler's load is even more than the crushing load, σ_{c}A = 7559.5 kN, which is impossible. **Rankine's formula decides the crippling load.**

**Safe load**

Safe load = 4176.5/4 = **1044 kN**

### Example 8: Design of a strut by Rankine's formula

**Question.** A solid round mild steel strut is 3 m long and hinged at both ends. It must carry a safe load of 200 kN with a factor of safety of 3. Find the diameter. σ_{c} = 320 N/mm^{2} and a = 1/7500.

**Solution.** Crippling load P = 3 × 200 = 600 kN

A = πd^{2}/4 and k = d/4, so λ^{2} = (4L_{e}/d)^{2} = 16 × 3000^{2}/d^{2}

aλ^{2} = 16 × 9 × 10^{6}/(7500d^{2}) = 19 200/d^{2}

600 000 = 320 × (πd^{2}/4)/(1 + 19 200/d^{2})

d^{4} = 2387.3(d^{2} + 19 200), so d^{4} − 2387.3d^{2} − 45.84 × 10^{6} = 0

d^{2} = [2387.3 + √(2387.3^{2} + 4 × 45.84 × 10^{6})]/2 = 8068

**d = 89.8 mm, say 90 mm**

:::note Common mistakes in this module
Using the angle of twist in degrees in T/J = Gθ/L. It must be in radians.
Using the mean torque for the strength when the maximum torque is given or asked.
Putting T in N·m with the stress in N/mm^{2}. Change T to N·mm.
Using I = πD^{4}/64 in place of J = πD^{4}/32.
Using the larger I of a rectangular column. A column buckles about its weakest axis.
Using the actual length in place of the effective length.
Using Euler's formula for a short column. Check the slenderness ratio first.
Dividing the load by the factor of safety twice.
:::

# 5.7 Practice (with answers)

:::panel
1. **Find the torque of a shaft that transmits 60 kW at 300 rpm.** T = 60 × 60 000/(2π × 300) = 1910 N·m.
2. **A solid shaft of 40 mm diameter has τ = 60 N/mm^{2}. Find the torque.** π × 60 × 40^{3}/16 = 754 N·m.
3. **Find the diameter of a solid shaft for 40 kW at 250 rpm with τ = 50 N/mm^{2}.** T = 1527.9 N·m, D = 53.8 mm.
4. **Where is the shear stress of a shaft greatest?** At the outer surface.
5. **A column of 4 m length is fixed at both ends. Find its effective length.** 2 m.
6. **Find k of a solid round bar of 60 mm diameter.** d/4 = 15 mm.
7. **A strut has L_{e} = 2 m and k = 20 mm. Find λ.** 100.
8. **One end of a hinged column is made fixed and the other free. How does the load change?** It falls to one quarter.
9. **What is the crippling load?** The load at which a long column begins to buckle.
:::

# Quick Revision

:::panel
- T/J = τ/R = Gθ/L. J = πD^{4}/32 (solid), π(D^{4} − d^{4})/32 (hollow).
- T = πτD^{3}/16 (solid) and πτ(D^{4} − d^{4})/(16D) (hollow). P = 2πNT/60.
- Design for strength and for stiffness, and take the larger diameter.
- Shafts in series: the same torque, add the angles. In parallel: the same angle, add the torques.
- A hollow shaft is stronger and stiffer than a solid shaft of the same weight.
- Euler: P = π^{2}EI/L_{e}^{2}, with the least I.
- L_{e} = L (hinged-hinged), 2L (fixed-free), L/2 (fixed-fixed), L/√2 (fixed-hinged).
- λ = L_{e}/k and k = √(I/A). Euler is valid only for λ ≥ π√(E/σ_{c}), about 80 for mild steel.
- Rankine: P = σ_{c}A/(1 + aλ^{2}). It holds for short, medium and long columns.
:::

# 5.8 Important Exam Questions

:::panel
1. State the assumptions of pure torsion and derive T/J = τ/R = Gθ/L.
2. Define polar modulus, torsional rigidity and torsional stiffness. Derive the expression for the power transmitted by a shaft.
3. Design a hollow shaft for a given power, speed, shear stress and angle of twist.
4. Compare a hollow and a solid shaft of the same material and strength. Find the saving in weight.
5. Find the maximum shear stress and the angle of twist of a stepped shaft.
6. Distinguish between short and long columns. Define slenderness ratio, effective length and crippling load.
7. State the assumptions of Euler's theory and derive the crippling load of a column with both ends hinged.
8. Derive Euler's load for a column with one end fixed and the other free, and with both ends fixed.
9. Explain the limitations of Euler's formula with a graph.
10. Derive Rankine's formula and explain why it holds for all columns.
11. Find the crippling load of a hollow cast iron column by Euler's and Rankine's formulas.
:::
