---
code: BCV401
subject: Analysis of Structures
scheme: VTU 2022 Scheme
module: 1
title: Introduction and Analysis of Plane Trusses
syllabus: Structural forms, conditions of equilibrium, compatibility conditions, degree of freedom, linear and nonlinear analysis, static and kinematic indeterminacies of structural systems, types of trusses, assumptions in analysis, analysis of determinate trusses by method of joints and method of sections. (Texts: C. S. Reddy, Basic Structural Analysis; R. C. Hibbeler, Structural Analysis)
---

# 1.1 Structural Systems

Structural analysis finds the reactions, the forces inside the members and the deflections of a structure under its loads. These values are needed before the members can be designed.

## 1.1.1 Structural forms

A **structure** is an arrangement of members that carries loads safely to the ground.

:::fig Common structural forms
type: cards
Beam | carries load by bending and shear | blue
Truss | straight members with pinned joints; only axial force | cream
Rigid frame | beams and columns with rigid joints; bending, shear and axial force | pink
Arch | curved member; mostly compression with a horizontal thrust | green
Cable | flexible member; only tension | lav
Plate and shell | thin surface; slabs, tanks, domes | grey
:::

**One-, two- and three-dimensional structures**

- One-dimensional: length is much larger than the other two dimensions (beam, column, cable).
- Two-dimensional (surface): thickness is small (slab, plate, shell).
- Three-dimensional: all dimensions are comparable (gravity dam, footing).

| Form | How it carries the load | Where it is used |
|---|---|---|
| Tie | Axial tension | Hangers, bottom chord of a roof truss |
| Strut, column | Axial compression | Columns, piers |
| Beam | Bending moment and shear | Floors, bridges of short span |
| Truss | Axial tension and compression in its members | Roofs, bridges, towers |
| Rigid frame | Bending, shear and axial force together | Buildings |
| Arch | Mainly axial compression | Bridges, large halls |
| Cable | Only axial tension | Suspension bridges, ropeways |
| Slab, plate, shell | Bending or membrane action in two directions | Floors, domes, tanks |

## 1.1.2 Determinate and indeterminate structures

| Statically determinate | Statically indeterminate |
|---|---|
| Equilibrium equations are enough to find all forces | Compatibility conditions are also needed |
| Forces do not depend on the material or the cross section | Forces depend on EI and the relative stiffness |
| Settlement and temperature change cause no stress | Settlement and temperature change cause stress |
| Larger bending moments for the same load | Smaller bending moments, more economical section |
| Failure of one member causes collapse | Load can be shared by other members |
| Simply supported beam, cantilever, three-hinged arch | Fixed beam, continuous beam, portal frame |

# 1.2 Conditions of Equilibrium and Compatibility

**Conditions of equilibrium**

A body is in equilibrium when the resultant force and the resultant moment on it are zero.

- Plane structure: ΣF_{x} = 0, ΣF_{y} = 0, ΣM_{z} = 0 (three equations)
- Space structure: ΣF_{x} = ΣF_{y} = ΣF_{z} = 0 and ΣM_{x} = ΣM_{y} = ΣM_{z} = 0 (six equations)

The equations must hold for the whole structure, for every member and for every joint.

**Conditions of compatibility**

The displacements must be **continuous** and must agree with the supports.

- The deflection at a rigid support is zero, and the slope at a fixed support is zero.
- All members that meet at a rigid joint rotate through the same angle.
- The members must fit together after deformation, without gaps or overlaps.

These conditions give the extra equations needed for indeterminate structures.

**Three things every analysis must satisfy:** (1) equilibrium of the forces, (2) compatibility of the displacements, (3) the force–displacement relation of the material (Hooke's law). In a determinate structure the first one alone gives all the forces.

## 1.2.1 Degree of freedom

It is the number of independent displacements (translations and rotations) that a joint can have. A free joint has three DOF in a plane frame (two translations and one rotation) and two in a plane truss.

| Support | Reactions | Free displacements |
|---|---|---|
| Free end | None | Two translations and a rotation |
| Roller | One, normal to the surface | One translation and a rotation |
| Hinge (pin) | Two | Rotation |
| Fixed | Three (two forces and a moment) | None |
| Guided roller | Two (a force and a moment) | One translation |

# 1.3 Linear and Nonlinear Analysis

:::fig Load–deflection curves: linear and nonlinear behaviour
type: draw
size: 460 109
arrow 40 28 144 28 navy
arrow 40 28 40 102 navy
pline 40.0 28 126.4 87.4 navy thick
text 103.5 38.6 "load ∝ deflection" center size=7
text 142 18 "Deflection" right size=7.4
text 45 97 "Load" left size=7.4
text 88 7 "Linear" center bold size=7.5
arrow 190 28 294 28 navy
arrow 190 28 190 102 navy
pline 190.0 28 218.8 68.9 218.8 68.9 221.4 70.7 224.0 72.3 226.6 73.7 229.2 75 231.8 76.1 234.4 77.1 237.0 78 239.6 78.9 242.2 79.6 244.8 80.3 247.4 80.9 250.0 81.4 252.6 81.9 255.2 82.3 257.8 82.7 260.4 83 263.0 83.4 265.6 83.6 268.2 83.9 270.8 84.1 273.4 84.3 276.0 84.5 278.6 84.7 281.2 84.8 red thick
text 246.8 45.2 "the steel yields" center size=7
text 292 18 "Deflection" right size=7.4
text 195 97 "Load" left size=7.4
text 238 7 "Material nonlinearity" center bold size=7.5
arrow 340 28 444 28 navy
arrow 340 28 340 102 navy
pline 340.0 28 344.0 28.4 348.0 28.9 352.0 29.5 356.0 30.1 360.0 30.9 364.0 31.8 368.0 32.9 372.0 34.1 376.0 35.6 380.0 37.2 384.0 39 388.0 41.1 392.0 43.4 396.0 46 400.0 48.8 404.0 51.8 408.0 55.2 412.0 58.9 416.0 62.8 420.0 67.1 424.0 71.6 428.0 76.6 432.0 81.8 436.0 87.4 red thick
text 380.4 69 "a cable gets stiffer" center size=7
text 442 18 "Deflection" right size=7.4
text 345 97 "Load" left size=7.4
text 388 7 "Geometric nonlinearity" center bold size=7.5
:::

- **Linear analysis:** the material follows Hooke's law and the deflections are small, so the load and the deflection are proportional. The **principle of superposition** can be used.
- **Material nonlinearity:** stress is not proportional to strain (yielding of steel, cracked concrete).
- **Geometric nonlinearity:** the deflections are large enough to change the geometry and the moments (cables, slender columns with the P–Δ effect).
- In nonlinear analysis superposition is not valid and the solution needs iteration.

**Principle of superposition:** in a linear structure the total effect of several loads is the sum of the effects of each load acting alone. For example, the moment in a beam with a UDL and a point load is the sum of the two separate moments.

# 1.4 Static and Kinematic Indeterminacy

**Static indeterminacy (SI)** is the number of unknown forces in excess of the equations of equilibrium. It is the number of redundants to be removed to make the structure determinate.

- Plane frame or beam: **SI = 3m + r − 3j** (less one for each internal hinge)
- Plane truss: **SI = m + r − 2j**

**Kinematic indeterminacy (KI)** is the number of independent joint displacements that are not known. It is also called the degree of freedom of the structure.

- Plane frame or beam: **KI = 3j − r**. If the members are taken as inextensible, subtract the number of members: KI = 3j − r − m.
- Plane truss: **KI = 2j − r**

Here m = number of members, r = number of reactions, j = number of joints including the supports.

**External and internal indeterminacy of a truss**

- External: r − 3
- Internal: m − (2j − 3)
- The total is m + r − 2j.

### Example 1: Indeterminacy of common structures

**Question.** Find the static and kinematic indeterminacy of (a) a fixed beam, (b) a propped cantilever, (c) a two-span continuous beam with one end fixed, (d) a portal frame with fixed bases, (e) a two-panel truss with crossed diagonals.

**Solution.**

:::fig Structures for finding the indeterminacies
type: draw
size: 460 78
line 16 51 86 51 navy
line 16 39 16 63
hatch 16 39 9 39 9 63 16 63
line 86 39 86 63
hatch 86 39 93 39 93 63 86 63
text 51 7 "(a) fixed beam" center bold size=6.8
line 108 51 178 51 navy
line 108 39 108 63
hatch 108 39 101 39 101 63 108 63
poly 178 49.5 172 40.5 184 40.5 thin fill=cream
circle 175 38.5 1.8
circle 181 38.5 1.8
text 143 7 "(b) propped cantilever" center bold size=6.8
line 200 51 244 51 navy
line 244 51 288 51 navy
line 200 39 200 63
hatch 200 39 193 39 193 63 200 63
poly 244 49.5 238 40.5 250 40.5 thin fill=cream
circle 241 38.5 1.8
circle 247 38.5 1.8
poly 288 49.5 282 40.5 294 40.5 thin fill=cream
circle 285 38.5 1.8
circle 291 38.5 1.8
text 244 7 "(c) continuous beam" center bold size=6.8
line 312 33 312 72 navy
line 312 72 358.8 72 navy
line 358.8 72 358.8 33 navy
line 300 33 324 33
hatch 300 33 300 26 324 26 324 33
line 346.8 33 370.8 33
hatch 346.8 33 346.8 26 370.8 26 370.8 33
text 335 7 "(d) portal frame" center bold size=6.8
line 392 39 418.4 39 navy
line 418.4 39 444.8 39 navy
line 392 67.6 418.4 67.6 navy
line 418.4 67.6 444.8 67.6 navy
line 392 39 392 67.6 navy
line 418.4 39 418.4 67.6 navy
line 444.8 39 444.8 67.6 navy
line 392 39 418.4 67.6 navy
line 418.4 39 392 67.6 navy
line 418.4 39 444.8 67.6 navy
line 444.8 39 418.4 67.6 navy
circle 392 39 2 fill=white thin
circle 418.4 39 2 fill=white thin
circle 444.8 39 2 fill=white thin
circle 392 67.6 2 fill=white thin
circle 418.4 67.6 2 fill=white thin
circle 444.8 67.6 2 fill=white thin
poly 392 37.5 386 28.5 398 28.5 thin fill=cream
poly 444.8 37.5 438.8 28.5 450.8 28.5 thin fill=cream
circle 441.8 26.5 1.8
circle 447.8 26.5 1.8
text 418 7 "(e) truss" center bold size=6.8
:::

| Structure | m | r | j | SI | KI | KI, axial deformation neglected |
|---|---|---|---|---|---|---|
| (a) Fixed beam | 1 | 6 | 2 | 3 + 6 − 6 = **3** | 6 − 6 = **0** | 0 |
| (b) Propped cantilever | 1 | 4 | 2 | 3 + 4 − 6 = **1** | 6 − 4 = **2** | 1 (rotation at the prop) |
| (c) Continuous beam | 2 | 5 | 3 | 6 + 5 − 9 = **2** | 9 − 5 = **4** | 2 (rotations at the two rollers) |
| (d) Portal frame | 3 | 6 | 4 | 9 + 6 − 12 = **3** | 12 − 6 = **6** | 3 (two rotations and one sway) |
| (e) Truss | 11 | 3 | 6 | 11 + 3 − 12 = **2** | 12 − 3 = **9** | – |

**Remarks**

- For a beam with only vertical loads there is no horizontal reaction, so the fixed beam is then taken as indeterminate to the second degree.
- In the truss the supports give three reactions, so it is externally determinate. The two extra members make it **internally** indeterminate.
- Force methods use SI and displacement methods (slope deflection, moment distribution) use KI.

:::note Example 2 (Frames, a three-span beam and a truss)
**Question.** Find the static and kinematic indeterminacy of the structures in the figure below.

**Solution.** Count m, r and j, then use the formulas.

(a) Two-storey frame with fixed bases: m = 6, r = 6, j = 6. SI = 18 + 6 − 18 = **6**. KI = 18 − 6 = **12**; with inextensible members 12 − 6 = 6 (four rotations and two sways).

(b) Portal frame, one base fixed and one hinged: m = 3, r = 5, j = 4. SI = 9 + 5 − 12 = **2**. KI = 12 − 5 = **7**; with inextensible members 7 − 3 = 4 (three rotations and one sway).

(c) Three-span beam on a hinge and three rollers: m = 3, r = 5, j = 4. SI = 9 + 5 − 12 = **2**. KI = 12 − 5 = **7**; with inextensible members 7 − 3 = 4 (the rotations at the four supports).

(d) Truss with two hinged supports: m = 7, r = 4, j = 5. SI = 7 + 4 − 10 = **1**. It is external (r − 3 = 1), because m = 2j − 3 = 7. KI = 10 − 4 = **6**.
:::

:::fig More structures for finding the indeterminacies
type: draw
size: 460 106.6
line 26 33 26 66.8 navy
line 26 66.8 26 100.6 navy
line 26 100.6 70.2 100.6 navy
line 70.2 100.6 70.2 66.8 navy
line 70.2 66.8 70.2 33 navy
line 26 66.8 70.2 66.8 navy
line 14 33 38 33
hatch 14 33 14 26 38 26 38 33
line 58.2 33 82.2 33
hatch 58.2 33 58.2 26 82.2 26 82.2 33
text 50 7 "(a) two-storey frame" center bold size=6.8
line 112 33 112 80.6 navy
line 112 80.6 165.2 80.6 navy
line 165.2 80.6 165.2 33 navy
line 100 33 124 33
hatch 100 33 100 26 124 26 124 33
poly 165.2 31.5 159.2 22.5 171.2 22.5 thin fill=cream
text 138 7 "(b) portal frame" center bold size=6.8
line 208 59 245.4 59 navy
line 245.4 59 282.8 59 navy
line 282.8 59 320.2 59 navy
poly 208 57.5 202 48.5 214 48.5 thin fill=cream
poly 245.4 57.5 239.4 48.5 251.4 48.5 thin fill=cream
circle 242.4 46.5 1.8
circle 248.4 46.5 1.8
poly 282.8 57.5 276.8 48.5 288.8 48.5 thin fill=cream
circle 279.8 46.5 1.8
circle 285.8 46.5 1.8
poly 320.2 57.5 314.2 48.5 326.2 48.5 thin fill=cream
circle 317.2 46.5 1.8
circle 323.2 46.5 1.8
text 264 7 "(c) three-span beam" center bold size=6.8
line 358 43 398 43 navy
line 398 43 438 43 navy
line 378 77 418 77 navy
line 358 43 378 77 navy
line 378 77 398 43 navy
line 398 43 418 77 navy
line 418 77 438 43 navy
circle 358 43 2 fill=white thin
circle 398 43 2 fill=white thin
circle 438 43 2 fill=white thin
circle 378 77 2 fill=white thin
circle 418 77 2 fill=white thin
poly 358 41.5 352 32.5 364 32.5 thin fill=cream
poly 438 41.5 432 32.5 444 32.5 thin fill=cream
text 398 7 "(d) truss with two hinges" center bold size=6.8
:::

# 1.5 Plane Trusses

A **truss** is a framework of straight members joined at their ends and loaded only at the joints, so that each member carries only axial tension or compression.

:::fig Common trusses
type: draw
size: 460 73
line 14 35 44 35 navy
line 44 35 74 35 navy
line 74 35 104 35 navy
line 14 35 44 53 navy
line 44 53 59 63.5 navy
line 59 63.5 74 53 navy
line 74 53 104 35 navy
line 44 35 44 53 navy
line 74 35 74 53 navy
line 44 35 59 63.5 navy
line 74 35 59 63.5 navy
circle 14 35 2 fill=white thin
circle 44 35 2 fill=white thin
circle 74 35 2 fill=white thin
circle 104 35 2 fill=white thin
circle 44 53 2 fill=white thin
circle 74 53 2 fill=white thin
circle 59 63.5 2 fill=white thin
poly 14 33.5 8 24.5 20 24.5 thin fill=cream
poly 104 33.5 98 24.5 110 24.5 thin fill=cream
circle 101 22.5 1.8
circle 107 22.5 1.8
text 59 7 "Fink type roof truss" center bold size=7
line 126 35 148.5 35 navy
line 148.5 35 171 35 navy
line 171 35 193.5 35 navy
line 193.5 35 216 35 navy
line 126 35 148.5 65 navy
line 148.5 65 171 65 navy
line 171 65 193.5 65 navy
line 193.5 65 216 35 navy
line 148.5 35 148.5 65 navy
line 171 35 171 65 navy
line 193.5 35 193.5 65 navy
line 148.5 65 171 35 navy
line 193.5 65 171 35 navy
circle 126 35 2 fill=white thin
circle 148.5 35 2 fill=white thin
circle 171 35 2 fill=white thin
circle 193.5 35 2 fill=white thin
circle 216 35 2 fill=white thin
circle 148.5 65 2 fill=white thin
circle 171 65 2 fill=white thin
circle 193.5 65 2 fill=white thin
poly 126 33.5 120 24.5 132 24.5 thin fill=cream
poly 216 33.5 210 24.5 222 24.5 thin fill=cream
circle 213 22.5 1.8
circle 219 22.5 1.8
text 171 7 "Pratt truss" center bold size=7
line 238 35 260.5 35 navy
line 260.5 35 283 35 navy
line 283 35 305.5 35 navy
line 305.5 35 328 35 navy
line 238 35 260.5 65 navy
line 260.5 65 283 65 navy
line 283 65 305.5 65 navy
line 305.5 65 328 35 navy
line 260.5 35 260.5 65 navy
line 283 35 283 65 navy
line 305.5 35 305.5 65 navy
line 260.5 35 283 65 navy
line 305.5 35 283 65 navy
circle 238 35 2 fill=white thin
circle 260.5 35 2 fill=white thin
circle 283 35 2 fill=white thin
circle 305.5 35 2 fill=white thin
circle 328 35 2 fill=white thin
circle 260.5 65 2 fill=white thin
circle 283 65 2 fill=white thin
circle 305.5 65 2 fill=white thin
poly 238 33.5 232 24.5 244 24.5 thin fill=cream
poly 328 33.5 322 24.5 334 24.5 thin fill=cream
circle 325 22.5 1.8
circle 331 22.5 1.8
text 283 7 "Howe truss" center bold size=7
line 350 35 380 35 navy
line 380 35 410 35 navy
line 410 35 440 35 navy
line 350 35 365 62 navy
line 365 62 380 35 navy
line 380 35 395 62 navy
line 395 62 410 35 navy
line 410 35 425 62 navy
line 425 62 440 35 navy
line 365 62 395 62 navy
line 395 62 425 62 navy
circle 350 35 2 fill=white thin
circle 380 35 2 fill=white thin
circle 410 35 2 fill=white thin
circle 440 35 2 fill=white thin
circle 365 62 2 fill=white thin
circle 395 62 2 fill=white thin
circle 425 62 2 fill=white thin
poly 350 33.5 344 24.5 356 24.5 thin fill=cream
poly 440 33.5 434 24.5 446 24.5 thin fill=cream
circle 437 22.5 1.8
circle 443 22.5 1.8
text 395 7 "Warren truss" center bold size=7
:::

**Classification**

- **Perfect truss:** has just enough members to keep its shape. **m = 2j − 3**. It is statically determinate.
- **Deficient truss:** m < 2j − 3. It is unstable and changes its shape under load.
- **Redundant truss:** m > 2j − 3. It is statically indeterminate.

Trusses are also called **simple** (built up from one triangle by adding two members and a joint each time), **compound** (two or more simple trusses joined together) and **complex** (neither of these).

**Assumptions**

1. The members are straight and joined by frictionless pins.
2. The loads and reactions act only at the joints.
3. The centroidal axes of the members meeting at a joint pass through one point.
4. The self-weight of the members is neglected or shared by the joints.
5. The members are uniform and the deformations are small.

So each member is a two-force member. A member that pulls the joint is in **tension**; a member that pushes the joint is in **compression**.

**Sign convention:** tension is positive and compression is negative. In the calculation every unknown member is taken as tensile, with its force acting away from the joint. If the answer is negative, the member is in compression.

# 1.6 Method of Joints

Every joint of a truss is in equilibrium under the load on it and the forces of the members that meet there. The forces pass through one point, so there are only two equations: ΣF_{x} = 0 and ΣF_{y} = 0.

**Steps**

1. Find the reactions from the equilibrium of the whole truss.
2. Start at a joint with not more than two unknown forces.
3. Resolve the forces horizontally and vertically and solve the two equations.
4. Go to the next joint with not more than two unknowns, and repeat.
5. Use the last joint as a check.

:::fig Finding member forces at a joint J by inspection
type: draw
size: 460 100.6
line 87 82.2 60 42.6 navy
line 87 82.2 114 42.6 navy
circle 60 42.6 2 fill=white thin
circle 114 42.6 2 fill=white thin
circle 87 82.2 2 fill=white thin
text 87 88.6 "J" center bold size=7.4
text 67.7 63.7 "0" center bold red size=8
text 106.3 63.7 "0" center bold red size=8
text 87 16 "two members, not in one line:" center size=7.2
text 87 7 "both are zero" center size=7.2
line 200 42.6 236 42.6 navy
line 236 42.6 272 42.6 navy
circle 200 42.6 2 fill=white thin
circle 236 42.6 2 fill=white thin
circle 272 42.6 2 fill=white thin
line 236 42.6 261.2 85.8 navy
circle 236 42.6 2 fill=white thin
circle 261.2 85.8 2 fill=white thin
text 236 31 "J" center bold size=7.4
text 241.7 65.6 "0" center bold red size=8
text 236 16 "three members, two in one line:" center size=7.2
text 236 7 "the third is zero" center size=7.2
line 330 42.6 373.2 42.6 navy
line 373.2 42.6 416.4 42.6 navy
circle 330 42.6 2 fill=white thin
circle 373.2 42.6 2 fill=white thin
circle 416.4 42.6 2 fill=white thin
line 373.2 42.6 373.2 89.4 navy
circle 373.2 42.6 2 fill=white thin
circle 373.2 89.4 2 fill=white thin
text 383.2 48 "J" center bold size=7.4
arrow 373.2 40.6 373.2 22.6 red
text 382.2 27 "W" center bold red size=7.4
text 389.2 63.4 "F = W" center bold size=7.4
text 373 16 "" center size=7.2
text 385 7 "load W in line with it: F = W (tension)" center size=7.2
:::

**Members with zero force** can be found just by looking at the joints, as shown in the figure. They are still needed in the truss: they keep it stable and carry load when the loading changes.

:::note Example 3 (Triangular truss with a horizontal load)
**Question.** A truss ABC has a hinge at A and a roller at B, 6 m apart. The joint C is 4 m above the middle of AB. At C a load of 60 kN acts downwards and 30 kN acts horizontally towards the right. Find the forces in the three members.

**Solution.** AC = BC = √(3² + 4²) = 5 m, so sin θ = 0.8 and cos θ = 0.6.

**Reactions:** ΣM about A: R_{B} × 6 = 60 × 3 + 30 × 4 = 300, so R_{B} = **50 kN**

V_{A} = 60 − 50 = **10 kN** upwards; H_{A} = **30 kN** towards the left

**Joint B:** 50 + 0.8F_{BC} = 0, so F_{BC} = **−62.5 kN**; F_{AB} = −0.6F_{BC} = **+37.5 kN**

**Joint A:** 10 + 0.8F_{AC} = 0, so F_{AC} = **−12.5 kN**

**Check at A:** ΣF_{x} = −30 + 37.5 + 0.6 × (−12.5) = 0
:::

:::fig Triangular truss with a horizontal load; member forces in kN
type: draw
size: 460 140.9
line 150 35.9 252 35.9 navy
line 150 35.9 201 103.9 navy
line 201 103.9 252 35.9 navy
circle 150 35.9 2 fill=white thin
circle 252 35.9 2 fill=white thin
circle 201 103.9 2 fill=white thin
poly 150 34.4 144 25.4 156 25.4 thin fill=cream
poly 252 34.4 246 25.4 258 25.4 thin fill=cream
circle 249 23.4 1.8
circle 255 23.4 1.8
arrow 201 125.9 201 105.9 red
text 201 128.9 "60 kN" center size=7.2
arrow 177 103.9 199 103.9 red
text 174 101.3 "30 kN" right size=7.2
text 201 41.3 "+37.5" center red size=7.2
text 165.1 75.1 "−12.5" center red size=7.2
text 236.9 75.1 "−62.5" center red size=7.2
text 141 38.3 "A" center bold navy size=7.6
text 261 38.3 "B" center bold navy size=7.6
text 210 108.3 "C" center bold navy size=7.6
dim 150 7 201 7 "3 m"
dim 201 7 252 7 "3 m"
dim 279.2 35.9 279.2 103.9 "4 m"
arrow 140 35.9 122 35.9 red
text 112 33.3 "30" center bold red size=7.4
text 134 18.3 "10 ↑" center bold red size=7.4
text 270 19.3 "50 ↑" center bold red size=7.4
:::

### Example 4: Truss with three panels

**Question.** A truss ABCDEF of span 12 m has three bottom panels AB, BC and CD of 4 m each. The top joints E and F are 3 m above B and C. The members are AB, BC, CD, AE, EF, FD, BE, CF and EC. It is hinged at A and has a roller at D. Loads of 60 kN and 30 kN act downwards at B and C. Find the forces in all the members by the method of joints.

**Solution.**

:::fig Truss with its loads and the member forces in kN (+ tension, − compression)
type: draw
size: 460 130.4
line 110 53 190 53 navy
line 190 53 270 53 navy
line 270 53 350 53 navy
line 110 53 190 113 navy
line 190 113 270 113 navy
line 270 113 350 53 navy
line 190 53 190 113 navy
line 270 53 270 113 navy
line 190 113 270 53 navy
circle 110 53 2 fill=white thin
circle 190 53 2 fill=white thin
circle 270 53 2 fill=white thin
circle 350 53 2 fill=white thin
circle 190 113 2 fill=white thin
circle 270 113 2 fill=white thin
text 154 42.4 "+66.7" center red size=7
text 230 42.4 "+66.7" center red size=7
text 306 42.4 "+53.3" center red size=7
text 145.2 86.8 "−83.3" center red size=7
text 230 118.4 "−53.3" center red size=7
text 314.8 86.8 "−66.7" center red size=7
text 201 77.4 "+60" center red size=7
text 279 80.4 "+40" center red size=7
text 234.8 86.8 "−16.7" center red size=7
poly 110 51.5 104 42.5 116 42.5 thin fill=cream
poly 350 51.5 344 42.5 356 42.5 thin fill=cream
circle 347 40.5 1.8
circle 353 40.5 1.8
dim 110 7 190 7 "4 m"
dim 190 7 270 7 "4 m"
dim 270 7 350 7 "4 m"
dim 370 53 370 113 "3 m"
text 190 19.4 "60 kN" center bold size=7.4
text 270 19.4 "30 kN" center bold size=7.4
arrow 190 43 190 28 red
arrow 270 43 270 28 red
text 102 54.4 "A" center bold navy size=7.6
text 183 55.4 "B" center bold navy size=7.6
text 277 55.4 "C" center bold navy size=7.6
text 358 54.4 "D" center bold navy size=7.6
text 187 118.4 "E" center bold navy size=7.6
text 273 118.4 "F" center bold navy size=7.6
:::

**Reactions**

ΣM about D: R_{A} × 12 = 60 × 8 + 30 × 4 = 600, so R_{A} = **50 kN** and R_{D} = 90 − 50 = **40 kN**

The inclined members have length 5 m: sin θ = 3/5 = 0.6 and cos θ = 4/5 = 0.8.

Assume every member is in tension, so a negative answer means compression.

**Joint A**

ΣF_{y}: 50 + 0.6F_{AE} = 0, F_{AE} = **−83.33 kN**

ΣF_{x}: F_{AB} + 0.8F_{AE} = 0, F_{AB} = **+66.67 kN**

**Joint B**

ΣF_{y}: F_{BE} = **+60 kN**; ΣF_{x}: F_{BC} = F_{AB} = **+66.67 kN**

**Joint D**

ΣF_{y}: 40 + 0.6F_{FD} = 0, F_{FD} = **−66.67 kN**

ΣF_{x}: F_{CD} = −0.8F_{FD} = **+53.33 kN**

**Joint F**

ΣF_{x}: F_{EF} = 0.8F_{FD} = **−53.33 kN**

ΣF_{y}: −F_{CF} − 0.6F_{FD} = 0, F_{CF} = **+40 kN**

**Joint C**

ΣF_{y}: F_{CF} + 0.6F_{EC} = 30, F_{EC} = (30 − 40)/0.6 = **−16.67 kN**

**Check at joint E**

ΣF_{y}: −0.6F_{AE} − F_{BE} − 0.6F_{EC} = 50 − 60 + 10 = 0

ΣF_{x}: −0.8F_{AE} + F_{EF} + 0.8F_{EC} = 66.67 − 53.33 − 13.33 = 0

| Member | Force (kN) | Nature | Member | Force (kN) | Nature |
|---|---|---|---|---|---|
| AB | 66.67 | Tension | FD | 66.67 | Compression |
| BC | 66.67 | Tension | BE | 60.00 | Tension |
| CD | 53.33 | Tension | CF | 40.00 | Tension |
| AE | 83.33 | Compression | EC | 16.67 | Compression |
| EF | 53.33 | Compression | | | |

### Example 5: Cantilever truss

**Question.** A cantilever truss is hinged to a wall at P and Q, with P 3 m above Q. The bottom chord is QST with QS = ST = 4 m, and R is 3 m above S. The members are PR, RT, QS, ST, RS and PS. Loads of 30 kN and 20 kN act downwards at S and T. Find the forces in all the members and the reactions.

**Solution.**

:::fig Cantilever truss and its member forces in kN (+ tension, − compression)
type: draw
size: 460 126.6
line 140 108.2 228 108.2 navy
line 228 108.2 316 42.2 navy
line 140 42.2 228 42.2 navy
line 228 42.2 316 42.2 navy
line 228 108.2 228 42.2 navy
line 140 108.2 228 42.2 navy
circle 140 108.2 2 fill=white thin
circle 140 42.2 2 fill=white thin
circle 228 108.2 2 fill=white thin
circle 228 42.2 2 fill=white thin
circle 316 42.2 2 fill=white thin
text 184 113.6 "+26.7" center red size=7
text 276.8 79 "+33.3" center red size=7
text 184 31.6 "−93.3" center red size=7
text 263.2 31.6 "−26.7" center red size=7
text 217 72.6 "−20" center red size=7
text 188.8 79 "+83.3" center red size=7
poly 138.5 108.2 130 102.2 130 114.2 thin fill=cream
line 130 96.2 130 120.2
hatch 130 96.2 123 96.2 123 120.2 130 120.2
poly 138.5 42.2 130 36.2 130 48.2 thin fill=cream
line 130 30.2 130 54.2
hatch 130 30.2 123 30.2 123 54.2 130 54.2
dim 140 7 228 7 "4 m"
dim 228 7 316 7 "4 m"
dim 104.8 42.2 104.8 108.2 "3 m"
arrow 228 39.2 228 23.2 red
arrow 316 39.2 316 23.2 red
text 228 15.6 "30 kN" center bold size=7.4
text 316 15.6 "20 kN" center bold size=7.4
text 142 114.6 "P" center bold navy size=7.6
text 144 48.6 "Q" center bold navy size=7.6
text 232 113.6 "R" center bold navy size=7.6
text 219 30.6 "S" center bold navy size=7.6
text 324 43.6 "T" center bold navy size=7.6
:::

In a cantilever truss start from the free end; the reactions are not needed first. The inclined members PS and RT have length 5 m, so sin θ = 0.6 and cos θ = 0.8. Assume tension in all members.

**Joint T**

ΣF_{y}: 0.6F_{RT} = 20, F_{RT} = **+33.33 kN**

ΣF_{x}: F_{ST} = −0.8F_{RT} = **−26.67 kN**

**Joint R**

ΣF_{x}: F_{PR} = 0.8F_{RT} = **+26.67 kN**

ΣF_{y}: −F_{RS} − 0.6F_{RT} = 0, F_{RS} = **−20 kN**

**Joint S**

ΣF_{y}: 0.6F_{PS} + F_{RS} = 30, F_{PS} = (30 + 20)/0.6 = **+83.33 kN**

ΣF_{x}: F_{ST} − F_{QS} − 0.8F_{PS} = 0, F_{QS} = −26.67 − 66.67 = **−93.33 kN**

**Reactions**

At P: horizontal = F_{PR} + 0.8F_{PS} = 26.67 + 66.67 = **93.33 kN to the left**; vertical = 0.6F_{PS} = **50 kN upwards**

At Q: horizontal = **93.33 kN to the right**; vertical = 0, because only the horizontal member QS meets there.

**Check:** moment of the loads about Q = 30 × 4 + 20 × 8 = 280 kN·m, and 93.33 × 3 = 280 kN·m.

| Member | PR | RT | QS | ST | RS | PS |
|---|---|---|---|---|---|---|
| Force (kN) | 26.67 | 33.33 | 93.33 | 26.67 | 20.00 | 83.33 |
| Nature | Tension | Tension | Compression | Compression | Compression | Tension |

# 1.7 Method of Sections

The truss is cut into two parts by an imaginary section. Each part is in equilibrium under its loads, its reactions and the forces of the members that are cut. There are three equations, so the section should not cut more than three members with unknown forces.

**Steps**

1. Find the reactions.
2. Cut the truss through the member whose force is wanted.
3. Take the part with fewer loads as the free body. Show the unknown forces as tension.
4. To find one force, take moments about the point where the other two cut members meet. If those two are parallel, use ΣF_{y} = 0.

### Example 6: Pratt truss

**Question.** A Pratt truss of span 12 m has four panels of 3 m and a height of 4 m. The bottom joints A, B, C, D and E carry loads of 24 kN at B, 48 kN at C and 72 kN at D. F, G and H are the top joints above B, C and D. Find the forces in FG, FC and BC by the method of sections.

**Solution.**

:::fig Truss with the section 1–1 through FG, FC and BC
type: draw
size: 460 154.4
line 110 47 170 47 navy
line 170 47 230 47 navy
line 230 47 290 47 navy
line 290 47 350 47 navy
line 110 47 170 127 navy
line 170 127 230 127 navy
line 230 127 290 127 navy
line 290 127 350 47 navy
line 170 47 170 127 navy
line 230 47 230 127 navy
line 290 47 290 127 navy
line 170 127 230 47 navy
line 290 127 230 47 navy
circle 110 47 2 fill=white thin
circle 170 47 2 fill=white thin
circle 230 47 2 fill=white thin
circle 290 47 2 fill=white thin
circle 350 47 2 fill=white thin
circle 170 127 2 fill=white thin
circle 230 127 2 fill=white thin
circle 290 127 2 fill=white thin
poly 110 45.5 104 36.5 116 36.5 thin fill=cream
poly 350 45.5 344 36.5 356 36.5 thin fill=cream
circle 347 34.5 1.8
circle 353 34.5 1.8
arrow 170 43 170 27 red
text 170 18.4 "24 kN" center bold size=7.4
arrow 230 43 230 27 red
text 230 18.4 "48 kN" center bold size=7.4
arrow 290 43 290 27 red
text 290 18.4 "72 kN" center bold size=7.4
line 202 35 202 145 hidden
text 196 34.4 "1" center bold size=7.4
text 196 142.4 "1" center bold size=7.4
dim 110 7 170 7 "3 m"
dim 170 7 230 7 "3 m"
dim 230 7 290 7 "3 m"
dim 290 7 350 7 "3 m"
dim 370 47 370 127 "4 m"
text 96 58.4 "60" center red size=7.4
text 364 58.4 "84" center red size=7.4
arrow 96 37 96 55 red
arrow 364 37 364 55 red
text 107 52.4 "A" center bold navy size=7.6
text 163 49.4 "B" center bold navy size=7.6
text 221 36.4 "C" center bold navy size=7.6
text 297 49.4 "D" center bold navy size=7.6
text 353 52.4 "E" center bold navy size=7.6
text 167 132.4 "F" center bold navy size=7.6
text 230 132.4 "G" center bold navy size=7.6
text 293 132.4 "H" center bold navy size=7.6
:::

**Reactions**

ΣM about E: R_{A} × 12 = 24 × 9 + 48 × 6 + 72 × 3 = 720, so R_{A} = **60 kN**

R_{E} = 144 − 60 = **84 kN**

**Section 1–1** cuts FG, FC and BC. Take the part on the left of the section and assume all three forces are tensile (acting away from the cut part).

**Force in FG:** take moments about C, where FC and BC meet.

60 × 6 − 24 × 3 + F_{FG} × 4 = 0

F_{FG} = −(360 − 72)/4 = **−72 kN (compression)**

**Force in BC:** take moments about F, where FG and FC meet.

60 × 3 − F_{BC} × 4 = 0

F_{BC} = 180/4 = **+45 kN (tension)**

**Force in FC:** the length of FC is √(3² + 4²) = 5 m, so its vertical component is 0.8F_{FC}.

ΣF_{y}: 60 − 24 − 0.8F_{FC} = 0

F_{FC} = 36/0.8 = **+45 kN (tension)**

**Check**

ΣF_{x} on the left part: F_{FG} + F_{BC} + 0.6F_{FC} = −72 + 45 + 27 = 0

| Member | Force (kN) | Nature |
|---|---|---|
| FG | 72 | Compression |
| BC | 45 | Tension |
| FC | 45 | Tension |

:::note Example 7 (Warren truss)
**Question.** A Warren truss is made of equilateral triangles of side 3 m and has a span of 9 m. Loads of 30 kN and 60 kN act at the bottom joints B and C. Find the forces in EF, BF and BC.

**Solution.** Height of the truss = 3 sin 60° = 2.598 m

**Reactions:** R_{A} × 9 = 30 × 6 + 60 × 3 = 360, so R_{A} = **40 kN** and R_{D} = **50 kN**

Take the part on the left of the section 1–1.

**Moments about B** (BF and BC meet there): 40 × 3 + F_{EF} × 2.598 = 0, so F_{EF} = **−46.19 kN** (compression)

**Moments about F** (EF and BF meet there): 40 × 4.5 − 30 × 1.5 − F_{BC} × 2.598 = 0, so F_{BC} = 135/2.598 = **+51.96 kN** (tension)

**ΣF_{y} = 0:** 40 − 30 + F_{BF} sin 60° = 0, so F_{BF} = **−11.55 kN** (compression)

**Check:** ΣF_{x} = −46.19 + 51.96 − 11.55 cos 60° = 0
:::

:::fig Warren truss with the section 1–1 through EF, BF and BC
type: draw
size: 460 131.9
line 120 45.5 186 45.5 navy
line 186 45.5 252 45.5 navy
line 252 45.5 318 45.5 navy
line 120 45.5 153 102.7 navy
line 153 102.7 186 45.5 navy
line 186 45.5 219 102.7 navy
line 219 102.7 252 45.5 navy
line 252 45.5 285 102.7 navy
line 285 102.7 318 45.5 navy
line 153 102.7 219 102.7 navy
line 219 102.7 285 102.7 navy
circle 120 45.5 2 fill=white thin
circle 186 45.5 2 fill=white thin
circle 252 45.5 2 fill=white thin
circle 318 45.5 2 fill=white thin
circle 153 102.7 2 fill=white thin
circle 219 102.7 2 fill=white thin
circle 285 102.7 2 fill=white thin
poly 120 44 114 35 126 35 thin fill=cream
poly 318 44 312 35 324 35 thin fill=cream
circle 315 33 1.8
circle 321 33 1.8
arrow 186 42.5 186 26.5 red
arrow 252 42.5 252 26.5 red
text 186 18.9 "30 kN" center bold size=7.4
text 252 18.9 "60 kN" center bold size=7.4
line 204.7 29 204.7 122.5 hidden
text 210.7 28.4 "1" center bold size=7.4
text 210.7 119.9 "1" center bold size=7.4
text 111 47.9 "A" center bold navy size=7.6
text 178 35.9 "B" center bold navy size=7.6
text 261 35.9 "C" center bold navy size=7.6
text 327 47.9 "D" center bold navy size=7.6
text 150 108.1 "E" center bold navy size=7.6
text 223 108.1 "F" center bold navy size=7.6
text 288 108.1 "G" center bold navy size=7.6
dim 120 7 186 7 "3 m"
dim 186 7 252 7 "3 m"
dim 252 7 318 7 "3 m"
dim 340 45.5 340 102.7 "2.598 m"
text 100 32.9 "40 ↑" center bold red size=7.4
text 338 30.9 "50 ↑" center bold red size=7.4
:::

| Point | Method of joints | Method of sections |
|---|---|---|
| Free body | One joint at a time | Part of the truss on one side of a cut |
| Equations | ΣF_{x} = 0, ΣF_{y} = 0 | ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0 |
| Limit | Not more than two unknowns at a joint | Not more than three unknown members cut |
| Best for | Forces in all members | Forces in a few members |

:::note Common mistakes in this module
- Using the frame formula 3m + r − 3j for a truss. A truss needs m + r − 2j.
- Counting only the free joints. In these formulas j includes the supports.
- Forgetting the horizontal reaction at the hinge when there is a horizontal load.
- Starting at a joint with three unknown forces.
- Changing the assumed direction in the middle of a problem. Keep all unknown forces as tension.
:::

# 1.8 Practice (with answers)

:::panel
1. Find the static indeterminacy of a propped cantilever with an internal hinge. **Answer:** 0 (determinate)
2. A plane truss has m = 9, j = 6 and r = 3. Is it determinate? **Answer:** Yes, m + r − 2j = 0
3. Find SI of a one-bay, two-storey frame with hinged bases. **Answer:** 4
4. Find KI of a two-span beam on three simple supports, neglecting axial deformation. **Answer:** 3
5. Two bars at 45° to the horizontal meet at a joint that carries a hanging load of 20 kN. Find the force in each. **Answer:** 14.14 kN, tension
6. The bending moment about a top joint is 180 kN·m and the truss is 3 m high. Find the force in the bottom chord opposite to it. **Answer:** 60 kN, tension
:::

# Quick Revision

:::panel
- Plane structure: three equations of equilibrium. Space structure: six.
- Frame or beam: SI = 3m + r − 3j; KI = 3j − r. Truss: SI = m + r − 2j; KI = 2j − r
- Perfect truss: m = 2j − 3; deficient: m < 2j − 3; redundant: m > 2j − 3
- Linear analysis: Hooke's law, small deflections, superposition is valid.
- Method of joints: two equations at each joint. Method of sections: three equations, not more than three cut members.
- Positive force = tension; negative force = compression.
:::

# 1.9 Important Exam Questions

:::panel
1. Explain the different structural forms with sketches.
2. Distinguish between statically determinate and indeterminate structures.
3. Explain the conditions of equilibrium and compatibility. What is degree of freedom?
4. Distinguish between linear and nonlinear analysis.
5. Define static and kinematic indeterminacy and find them for the given structures.
6. What are perfect, deficient and redundant trusses? List the assumptions made in the analysis of trusses.
7. Find the forces in all the members of a truss by the method of joints.
8. Find the forces in the marked members of a truss by the method of sections.
:::
