---
code: BCV401
subject: Analysis of Structures
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Analysis of Structures, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the derivation or the complete worked problem and the diagrams. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other loads and spans.
---

# Module 1: Structural Systems and Plane Trusses

## Structural Forms and Determinacy :: Explain the common structural forms. Distinguish between statically determinate and indeterminate structures, and between linear and nonlinear analysis. [10 marks]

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

**Determinate and indeterminate structures**

| Statically determinate | Statically indeterminate |
|---|---|
| Equilibrium equations are enough to find all forces | Compatibility conditions are also needed |
| Forces do not depend on the material or the cross section | Forces depend on EI and the relative stiffness |
| Settlement and temperature change cause no stress | Settlement and temperature change cause stress |
| Larger bending moments for the same load | Smaller bending moments, more economical section |
| Failure of one member causes collapse | Load can be shared by other members |
| Simply supported beam, cantilever, three-hinged arch | Fixed beam, continuous beam, portal frame |

**Linear and nonlinear analysis**

- **Linear analysis:** the material follows Hooke's law and the deflections are small, so the load and the deflection are proportional. The **principle of superposition** can be used.
- **Material nonlinearity:** stress is not proportional to strain (yielding of steel, cracked concrete).
- **Geometric nonlinearity:** the deflections are large enough to change the geometry and the moments (cables, slender columns with the P–Δ effect).
- In nonlinear analysis superposition is not valid and the solution needs iteration.

## Equilibrium, Compatibility and Degrees of Freedom :: State the conditions of equilibrium and compatibility. What is degree of freedom? List the degrees of freedom and reactions of different supports. [6 marks]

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

**Degree of freedom (DOF)**

It is the number of independent displacements (translations and rotations) that a joint can have. A free joint has three DOF in a plane frame (two translations and one rotation) and two in a plane truss.

| Support | Reactions | Free displacements |
|---|---|---|
| Free end | None | Two translations and a rotation |
| Roller | One, normal to the surface | One translation and a rotation |
| Hinge (pin) | Two | Rotation |
| Fixed | Three (two forces and a moment) | None |
| Guided roller | Two (a force and a moment) | One translation |

## Static and Kinematic Indeterminacy :: Define static and kinematic indeterminacy. Find both for (a) a fixed beam, (b) a propped cantilever, (c) a two-span continuous beam with one end fixed, (d) a portal frame with fixed bases, (e) a two-panel truss with crossed diagonals. [10 marks]

**Static indeterminacy (SI)** is the number of unknown forces in excess of the equations of equilibrium. It is the number of redundants to be removed to make the structure determinate.

- Plane frame or beam: **SI = 3m + r − 3j** (less one for each internal hinge)
- Plane truss: **SI = m + r − 2j**

**Kinematic indeterminacy (KI)** is the number of independent joint displacements that are not known. It is also called the degree of freedom of the structure.

- Plane frame or beam: **KI = 3j − r**. If the members are taken as inextensible, subtract the number of members: KI = 3j − r − m.
- Plane truss: **KI = 2j − r**

Here m = number of members, r = number of reactions, j = number of joints including the supports.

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

## Trusses: Types and Assumptions :: What is a truss? Explain perfect, deficient and redundant trusses with sketches of common trusses. List the assumptions made in the analysis. Compare the methods of joints and sections. [8 marks]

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

| Point | Method of joints | Method of sections |
|---|---|---|
| Free body | One joint at a time | Part of the truss on one side of a cut |
| Equations | ΣF_{x} = 0, ΣF_{y} = 0 | ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0 |
| Limit | Not more than two unknowns at a joint | Not more than three unknown members cut |
| Best for | Forces in all members | Forces in a few members |

**Members with zero force:** if two members meet at a joint with no load and are not in one line, both are zero. If three members meet at an unloaded joint and two are in one line, the third is zero.

## Method of Joints :: A truss ABCDEF of span 12 m has three bottom panels AB, BC and CD of 4 m each. The top joints E and F are 3 m above B and C. The members are AB, BC, CD, AE, EF, FD, BE, CF and EC. It is hinged at A and has a roller at D. Loads of 60 kN and 30 kN act downwards at B and C. Find the forces in all the members by the method of joints. [12 marks]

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

## Method of Sections :: A Pratt truss of span 12 m has four panels of 3 m and a height of 4 m. The bottom joints A, B, C, D and E carry loads of 24 kN at B, 48 kN at C and 72 kN at D. F, G and H are the top joints above B, C and D. Find the forces in FG, FC and BC by the method of sections. [8 marks]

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

## Cantilever Truss :: A cantilever truss is hinged to a wall at P and Q, with P 3 m above Q. The bottom chord is QST with QS = ST = 4 m, and R is 3 m above S. The members are PR, RT, QS, ST, RS and PS. Loads of 30 kN and 20 kN act downwards at S and T. Find the forces in all the members and the reactions. [10 marks]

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

# Module 2: Deflection of Beams and Energy Methods

## Moment Area Theorems :: State and prove Mohr's theorems (the moment area theorems). Explain the sign convention and the use of moment diagrams by parts. [8 marks]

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

## Simply Supported Beam by Moment Area :: Using the moment area method find the maximum slope and deflection of a simply supported beam of span L carrying (a) a central point load W, (b) a UDL w over the whole span. [10 marks]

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

## Cantilever of Varying Section :: A cantilever AB of length 4 m is fixed at A. The moment of inertia is 2I for the first 2 m from the fixed end and I for the rest. It carries 30 kN at the middle and 20 kN at the free end. Find the slope and deflection at the free end and at the middle by the moment area method. Take EI = 20 000 kN·m². [12 marks]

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

## Strain Energy :: Define strain energy and complementary energy. Derive expressions for the strain energy stored due to axial load, bending, shear and torsion. [10 marks]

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

## Castigliano's Theorems and Virtual Work :: State and prove Castigliano's first theorem. State the second theorem. Explain the principle of virtual work and the unit load method. [8 marks]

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

**Principle of virtual work**

- **Virtual displacements:** if a body in equilibrium is given a small virtual displacement, the total work done by all the forces is zero for a rigid body. For an elastic body, external virtual work = internal virtual work.
- **Virtual forces:** the external work done by virtual forces moving through the real displacements is equal to the internal work of the virtual stresses moving through the real strains.

**Unit load method:** apply a unit virtual load at the point in the direction of the required deflection.

- Beam or frame: **1 × δ = ∫(Mm/EI) dx**, where M is due to the real loads and m due to the unit load
- Truss: **1 × δ = Σ(PkL/AE)**, where P is due to the real loads and k due to the unit load

## Deflection of a Truss :: A truss ACB has a span of 8 m. The joint C is 3 m above the middle D of the bottom chord, and the members are AD, DB, AC, CB and CD. A load of 90 kN acts at D. The area is 1500 mm² for AC and CB and 1000 mm² for the other members. E = 200 kN/mm². Find the vertical deflection of D and the horizontal movement of the roller B. [12 marks]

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

## Deflection of a Bracket by Castigliano's Theorem :: A bracket ABC is fixed at A. AB is vertical and 4 m high, and BC is horizontal and 3 m long. A vertical load of 20 kN acts downwards at C. Find the vertical and horizontal deflections of C using Castigliano's theorem. EI = 30 000 kN·m² for both members. [12 marks]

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

# Module 3: Arches and Cables

## Three-Hinged Arch :: What is an arch? Explain how a three-hinged arch is analysed for normal thrust, radial shear and bending moment. Show that a parabolic arch is the funicular shape for a UDL. [10 marks]

An **arch** is a curved structure whose ends cannot spread. The supports give a **horizontal thrust** H, which reduces the bending moment, so the arch mainly carries compression. Arches are suitable for long spans.

:::fig Three-hinged arch: reactions and the forces at a section X
type: draw
size: 460 151.7
pline 110 47.7 116 54.1 122 60.2 128 66 134 71.5 140 76.6 146 81.4 152 85.8 158 89.9 164 93.7 170 97.2 176 100.3 182 103.1 188 105.6 194 107.8 200 109.6 206 111.1 212 112.2 218 113 224 113.5 230 113.7 236 113.5 242 113 248 112.2 254 111.1 260 109.6 266 107.8 272 105.6 278 103.1 284 100.3 290 97.2 296 93.7 302 89.9 308 85.8 314 81.4 320 76.6 326 71.5 332 66 338 60.2 344 54.1 350 47.7 navy
poly 110 46.2 104 37.2 116 37.2 thin fill=cream
poly 350 46.2 344 37.2 356 37.2 thin fill=cream
circle 230 113.7 2.4 fill=white
circle 110 47.7 2.4 fill=white
circle 350 47.7 2.4 fill=white
poly 110 124.7 350 124.7 350 135.7 110 135.7 thin fill=blue
arrow 110 135.7 110 124.7 thin
arrow 124.1 135.7 124.1 124.7 thin
arrow 138.2 135.7 138.2 124.7 thin
arrow 152.4 135.7 152.4 124.7 thin
arrow 166.5 135.7 166.5 124.7 thin
arrow 180.6 135.7 180.6 124.7 thin
arrow 194.7 135.7 194.7 124.7 thin
arrow 208.8 135.7 208.8 124.7 thin
arrow 222.9 135.7 222.9 124.7 thin
arrow 237.1 135.7 237.1 124.7 thin
arrow 251.2 135.7 251.2 124.7 thin
arrow 265.3 135.7 265.3 124.7 thin
arrow 279.4 135.7 279.4 124.7 thin
arrow 293.5 135.7 293.5 124.7 thin
arrow 307.6 135.7 307.6 124.7 thin
arrow 321.8 135.7 321.8 124.7 thin
arrow 335.9 135.7 335.9 124.7 thin
arrow 350 135.7 350 124.7 thin
text 230 139.7 "w per unit length" center size=7.2
arrow 79 47.7 101 47.7 red
text 73 45.1 "H" center bold size=7.4
arrow 381 47.7 359 47.7 red
text 387 45.1 "H" center bold size=7.4
arrow 110 15.7 110 34.7 red
arrow 350 15.7 350 34.7 red
text 122 19.1 "VA" center bold size=7.4
text 338 19.1 "VB" center bold size=7.4
text 230 101.1 "C" center bold size=7.4
text 122 47.1 "A" center bold size=7.4
text 338 47.1 "B" center bold size=7.4
dot 158 89.9
line 158 47.7 158 89.9 hidden
line 110 47.7 350 47.7 cons
text 164 63.1 "y" center bold size=7.4
text 136 51.1 "x" center bold size=7.4
text 150 91.3 "X" center bold size=7.4
line 230 47.7 230 99.7 hidden
text 236 67.1 "h" center bold size=7.4
dim 110 7 350 7 "L"
:::

**Reactions**

A three-hinged arch has hinges at both supports and at the crown. There are four unknown reactions. The three equations of equilibrium and the condition **M_{C} = 0** at the crown hinge give all of them, so it is statically determinate.

- V_{A} and V_{B} are found by moments about the supports, as in a simply supported beam.
- H is found from the moment at C of the loads on one side: **H = M⁰_{C}/h**, where M⁰_{C} is the moment at C in a simply supported beam of the same span.

**Forces at a section X (x, y)**

- **Bending moment** M_{x} = M⁰_{x} − Hy (beam moment minus the thrust moment)
- V = net vertical force on the left of the section
- Slope of the axis tan θ = dy/dx
- **Normal thrust N = V sin θ + H cos θ**
- **Radial shear S = V cos θ − H sin θ**

For a parabolic arch **y = 4hx(L − x)/L²** and **tan θ = 4h(L − 2x)/L²**.

**Parabolic arch with a UDL over the whole span**

V_{A} = V_{B} = wL/2

H = (wL/2 × L/2 − wL²/8)/h = **wL²/(8h)**

M_{x} = (wL/2)x − wx²/2 − Hy

= wx(L − x)/2 − [wL²/(8h)][4hx(L − x)/L²]

= wx(L − x)/2 − wx(L − x)/2 = **0**

The bending moment is zero at every section. So the parabola is the **funicular shape** for a UDL. The radial shear is also zero:

V = w(L − 2x)/2 and H tan θ = [wL²/(8h)] × 4h(L − 2x)/L² = w(L − 2x)/2 = V

So S = cos θ (V − H tan θ) = 0. The arch carries only normal thrust, N = √(V² + H²).

## Three-Hinged Arch with a Point Load :: A three-hinged parabolic arch has a span of 20 m and a central rise of 4 m. It carries a point load of 60 kN at 5 m from the left support. Find the reactions, and the normal thrust and radial shear just to the left and right of the load. Draw the bending moment diagram. [12 marks]

:::fig Arch with a point load, reactions in kN and the BMD
type: draw
size: 460 201.3
line 80 113.3 80 27.3 cons
line 155 158.3 155 27.3 cons
line 230 173.3 230 27.3 cons
line 380 113.3 380 27.3 cons
poly 80.0 27.3 83.8 28.5 87.5 29.7 91.2 31 95.0 32.3 98.8 33.7 102.5 35.2 106.2 36.7 110.0 38.2 113.8 39.8 117.5 41.5 121.2 43.2 125.0 45 128.8 46.9 132.5 48.8 136.2 50.7 140.0 52.7 143.8 54.8 147.5 56.9 151.2 59.1 155.0 61.3 158.8 59.1 162.5 56.9 166.2 54.8 170.0 52.7 173.8 50.7 177.5 48.8 181.2 46.9 185.0 45 188.8 43.2 192.5 41.5 196.2 39.8 200.0 38.2 203.8 36.7 207.5 35.2 211.2 33.7 215.0 32.3 218.8 31 222.5 29.7 226.2 28.5 230.0 27.3 233.8 26.2 237.5 25.2 241.2 24.2 245.0 23.3 248.8 22.4 252.5 21.6 256.2 20.8 260.0 20.1 263.8 19.4 267.5 18.8 271.2 18.3 275.0 17.8 278.8 17.4 282.5 17 286.2 16.7 290.0 16.5 293.8 16.3 297.5 16.1 301.2 16 305.0 16 308.8 16 312.5 16.1 316.2 16.3 320.0 16.5 323.8 16.7 327.5 17 331.2 17.4 335.0 17.8 338.8 18.3 342.5 18.8 346.2 19.4 350.0 20.1 353.8 20.8 357.5 21.6 361.2 22.4 365.0 23.3 368.8 24.2 372.5 25.2 376.2 26.2 380.0 27.3 navy fill=pink
line 74 27.3 386 27.3 thin
text 8 29.3 "BMD" left bold navy size=7.6
text 8 20.3 "(kN·m)" left size=6.4
text 155 64.3 "112.5" center size=7
text 305 7 "37.5" center size=7
pline 80 113.3 83.8 116.3 87.5 119.2 91.2 122 95 124.7 98.8 127.4 102.5 130 106.2 132.5 110 134.9 113.8 137.3 117.5 139.6 121.2 141.8 125 143.9 128.8 146 132.5 148 136.2 149.9 140 151.7 143.8 153.5 147.5 155.2 151.2 156.8 155 158.3 158.8 159.8 162.5 161.2 166.2 162.5 170 163.7 173.8 164.9 177.5 166 181.2 167 185 167.9 188.8 168.8 192.5 169.6 196.2 170.3 200 170.9 203.8 171.5 207.5 172 211.2 172.4 215 172.7 218.8 173 222.5 173.2 226.2 173.3 230 173.3 233.8 173.3 237.5 173.2 241.2 173 245 172.7 248.8 172.4 252.5 172 256.2 171.5 260 170.9 263.8 170.3 267.5 169.6 271.2 168.8 275 167.9 278.8 167 282.5 166 286.2 164.9 290 163.7 293.8 162.5 297.5 161.2 301.2 159.8 305 158.3 308.8 156.8 312.5 155.2 316.2 153.5 320 151.7 323.8 149.9 327.5 148 331.2 146 335 143.9 338.8 141.8 342.5 139.6 346.2 137.3 350 134.9 353.8 132.5 357.5 130 361.2 127.4 365 124.7 368.8 122 372.5 119.2 376.2 116.3 380 113.3 navy
poly 80 111.8 74 102.8 86 102.8 thin fill=cream
poly 380 111.8 374 102.8 386 102.8 thin fill=cream
circle 230 173.3 2.4 fill=white
arrow 53 113.3 71 113.3 red
text 50 110.7 "37.5" right size=7.2
arrow 407 113.3 389 113.3 red
text 410 110.7 "37.5" left size=7.2
text 94 96.7 "45" center bold red size=7.4
text 366 96.7 "15" center bold red size=7.4
text 92 113.7 "A" center bold size=7.4
text 368 113.7 "B" center bold size=7.4
text 230 160.7 "C" center bold size=7.4
arrow 155 186.3 155 160.3 red
text 155 189.3 "60 kN" center size=7.2
dim 80 84.8 155 84.8 "5 m"
dim 155 84.8 380 84.8 "15 m"
dim 230 113.3 230 159.8 "4 m"
:::

**Reactions**

ΣM about B: V_{A} × 20 = 60 × 15, V_{A} = **45 kN**; V_{B} = **15 kN**

M_{C} = 0 (right part): V_{B} × 10 = H × 4, H = 150/4 = **37.5 kN**

R_{A} = √(45² + 37.5²) = 58.6 kN at tan⁻¹(45/37.5) = 50.2° to the horizontal

R_{B} = √(15² + 37.5²) = 40.4 kN at 21.8° to the horizontal

**Geometry at the load (x = 5 m)**

y = 4hx(L − x)/L² = 4 × 4 × 5 × 15/400 = 3 m

tan θ = 4h(L − 2x)/L² = 16 × 10/400 = 0.4; θ = 21.80°; sin θ = 0.3714; cos θ = 0.9285

**Bending moments**

Under the load: M = 45 × 5 − 37.5 × 3 = **+112.5 kN·m** (maximum sagging)

In the right half, at a distance x from B: y = 0.04x(20 − x)

M = 15x − 37.5 × 0.04x(20 − x) = −15x + 1.5x²

dM/dx = −15 + 3x = 0 at x = 5 m; M = −75 + 37.5 = **−37.5 kN·m** (maximum hogging)

**Just to the left of the load:** V = +45 kN

N = V sin θ + H cos θ = 45 × 0.3714 + 37.5 × 0.9285 = **51.5 kN**

S = V cos θ − H sin θ = 45 × 0.9285 − 37.5 × 0.3714 = **27.9 kN**

**Just to the right of the load:** V = 45 − 60 = −15 kN

N = −15 × 0.3714 + 37.5 × 0.9285 = **29.2 kN**

S = −15 × 0.9285 − 37.5 × 0.3714 = **−27.9 kN**

## Three-Hinged Arch with a UDL on Half the Span :: A three-hinged parabolic arch of span 40 m and rise 8 m carries a UDL of 30 kN/m over the left half of the span. Find the reactions, the maximum positive and negative bending moments, and the normal thrust and radial shear at 10 m from the left support. [12 marks]

:::fig Arch with a UDL on the left half, reactions in kN and the BMD
type: draw
size: 460 230.5
line 80 136 80 50 cons
line 155 181 155 50 cons
line 230 196 230 50 cons
line 305 181 305 50 cons
line 380 136 380 50 cons
poly 80.0 50 83.8 53.3 87.5 56.5 91.2 59.4 95.0 62.2 98.8 64.9 102.5 67.3 106.2 69.6 110.0 71.8 113.8 73.7 117.5 75.5 121.2 77.1 125.0 78.6 128.8 79.8 132.5 80.9 136.2 81.9 140.0 82.6 143.8 83.2 147.5 83.7 151.2 83.9 155.0 84 158.8 83.9 162.5 83.7 166.2 83.2 170.0 82.6 173.8 81.9 177.5 80.9 181.2 79.8 185.0 78.6 188.8 77.1 192.5 75.5 196.2 73.7 200.0 71.8 203.8 69.6 207.5 67.3 211.2 64.9 215.0 62.2 218.8 59.4 222.5 56.5 226.2 53.3 230.0 50 233.8 46.7 237.5 43.5 241.2 40.6 245.0 37.8 248.8 35.1 252.5 32.7 256.2 30.4 260.0 28.2 263.8 26.3 267.5 24.5 271.2 22.9 275.0 21.4 278.8 20.2 282.5 19.1 286.2 18.1 290.0 17.4 293.8 16.8 297.5 16.3 301.2 16.1 305.0 16 308.8 16.1 312.5 16.3 316.2 16.8 320.0 17.4 323.8 18.1 327.5 19.1 331.2 20.2 335.0 21.4 338.8 22.9 342.5 24.5 346.2 26.3 350.0 28.2 353.8 30.4 357.5 32.7 361.2 35.1 365.0 37.8 368.8 40.6 372.5 43.5 376.2 46.7 380.0 50 navy fill=pink
line 74 50 386 50 thin
text 8 52 "BMD" left bold navy size=7.6
text 8 43 "(kN·m)" left size=6.4
text 155 87 "750" center size=7
text 305 7 "750" center size=7
pline 80 136 83.8 139 87.5 141.8 91.2 144.7 95 147.4 98.8 150.1 102.5 152.7 106.2 155.2 110 157.6 113.8 160 117.5 162.2 121.2 164.5 125 166.6 128.8 168.7 132.5 170.7 136.2 172.6 140 174.4 143.8 176.2 147.5 177.8 151.2 179.5 155 181 158.8 182.5 162.5 183.8 166.2 185.2 170 186.4 173.8 187.6 177.5 188.7 181.2 189.7 185 190.6 188.8 191.5 192.5 192.2 196.2 193 200 193.6 203.8 194.2 207.5 194.7 211.2 195.1 215 195.4 218.8 195.7 222.5 195.8 226.2 196 230 196 233.8 196 237.5 195.8 241.2 195.7 245 195.4 248.8 195.1 252.5 194.7 256.2 194.2 260 193.6 263.8 193 267.5 192.2 271.2 191.5 275 190.6 278.8 189.7 282.5 188.7 286.2 187.6 290 186.4 293.8 185.2 297.5 183.8 301.2 182.5 305 181 308.8 179.5 312.5 177.8 316.2 176.2 320 174.4 323.8 172.6 327.5 170.7 331.2 168.7 335 166.6 338.8 164.5 342.5 162.2 346.2 160 350 157.6 353.8 155.2 357.5 152.7 361.2 150.1 365 147.4 368.8 144.7 372.5 141.8 376.2 139 380 136 navy
poly 80 134.5 74 125.5 86 125.5 thin fill=cream
poly 380 134.5 374 125.5 386 125.5 thin fill=cream
circle 230 196 2.4 fill=white
arrow 53 136 71 136 red
text 50 133.4 "375" right size=7.2
arrow 407 136 389 136 red
text 410 133.4 "375" left size=7.2
text 94 119.4 "450" center bold red size=7.4
text 366 119.4 "150" center bold red size=7.4
text 92 136.4 "A" center bold size=7.4
text 368 136.4 "B" center bold size=7.4
text 230 183.4 "C" center bold size=7.4
poly 80 203.5 230 203.5 230 214.5 80 214.5 thin fill=blue
arrow 80 214.5 80 203.5 thin
arrow 93.6 214.5 93.6 203.5 thin
arrow 107.3 214.5 107.3 203.5 thin
arrow 120.9 214.5 120.9 203.5 thin
arrow 134.5 214.5 134.5 203.5 thin
arrow 148.2 214.5 148.2 203.5 thin
arrow 161.8 214.5 161.8 203.5 thin
arrow 175.5 214.5 175.5 203.5 thin
arrow 189.1 214.5 189.1 203.5 thin
arrow 202.7 214.5 202.7 203.5 thin
arrow 216.4 214.5 216.4 203.5 thin
arrow 230 214.5 230 203.5 thin
text 155 218.5 "30 kN/m" center size=7.2
dim 80 109 230 109 "20 m"
dim 230 109 380 109 "20 m"
dim 230 136 230 182.5 "8 m"
:::

**Reactions**

Total load = 30 × 20 = 600 kN, acting at 10 m from A

ΣM about B: V_{A} × 40 = 600 × 30, V_{A} = **450 kN**; V_{B} = **150 kN**

M_{C} = 0 (right part): 150 × 20 = H × 8, H = **375 kN**

**Shape of the arch**

y = 4 × 8 × x(40 − x)/1600 = 0.02x(40 − x) = 0.8x − 0.02x²

**Bending moment in the left half**

M = 450x − 15x² − 375(0.8x − 0.02x²) = 150x − 7.5x²

dM/dx = 150 − 15x = 0, x = 10 m

M_{max} = 1500 − 750 = **+750 kN·m** at 10 m from A

**Bending moment in the right half** (x from B)

M = 150x − 375(0.8x − 0.02x²) = −150x + 7.5x²

It is greatest at x = 10 m from B: M = −1500 + 750 = **−750 kN·m**

**Normal thrust and radial shear at 10 m from A**

y = 8 − 2 = 6 m; tan θ = 0.8 − 0.04x = 0.4; sin θ = 0.3714; cos θ = 0.9285

V = 450 − 30 × 10 = 150 kN

N = 150 × 0.3714 + 375 × 0.9285 = 55.7 + 348.2 = **403.9 kN**

S = 150 × 0.9285 − 375 × 0.3714 = 139.3 − 139.3 = **0**

The radial shear is zero at the section of maximum bending moment, as in a beam.

**Remark:** with the UDL on the whole span the two halves together give M = 750 − 750 = 0, which agrees with the funicular property of a parabolic arch.

## Three-Hinged Arch with Supports at Different Levels :: A three-hinged parabolic arch has a horizontal span of 25 m. Its crown is 9 m above the left support A and 4 m above the right support B. A UDL of 20 kN/m acts from A to the crown and a load of 50 kN acts at 5 m from B. Find the reactions, the maximum bending moment in AC and the moment under the 50 kN load. [12 marks]

:::fig Arch with supports at different levels, reactions in kN and the BMD
type: draw
size: 460 227.3
line 80 112.1 80 26.1 cons
line 170 172.8 170 26.1 cons
line 260 193.1 260 26.1 cons
line 320 184.1 320 26.1 cons
line 380 157.1 380 26.1 cons
poly 80.0 26.1 83.8 28.8 87.5 31.5 91.2 34 95.0 36.4 98.8 38.8 102.5 40.9 106.2 43 110.0 44.9 113.8 46.8 117.5 48.5 121.2 50.1 125.0 51.6 128.8 52.9 132.5 54.2 136.2 55.3 140.0 56.3 143.8 57.2 147.5 57.9 151.2 58.6 155.0 59.1 158.8 59.5 162.5 59.8 166.2 60 170.0 60.1 173.8 60 177.5 59.8 181.2 59.5 185.0 59.1 188.8 58.6 192.5 57.9 196.2 57.2 200.0 56.3 203.8 55.3 207.5 54.2 211.2 52.9 215.0 51.6 218.8 50.1 222.5 48.5 226.2 46.8 230.0 44.9 233.8 43 237.5 40.9 241.2 38.8 245.0 36.4 248.8 34 252.5 31.5 256.2 28.8 260.0 26.1 263.8 23.4 267.5 20.9 271.2 18.8 275.0 16.9 278.8 15.3 282.5 14 286.2 13 290.0 12.2 293.8 11.7 297.5 11.5 301.2 11.6 305.0 11.9 308.8 12.5 312.5 13.4 316.2 14.5 320.0 16 323.8 14.5 327.5 13.4 331.2 12.5 335.0 11.9 338.8 11.6 342.5 11.5 346.2 11.7 350.0 12.2 353.8 13 357.5 14 361.2 15.3 365.0 16.9 368.8 18.8 372.5 20.9 376.2 23.4 380.0 26.1 navy fill=pink
line 74 26.1 386 26.1 thin
text 8 28.1 "BMD" left bold navy size=7.6
text 8 19.1 "(kN·m)" left size=6.4
text 170 63.1 "168.8" center size=7
text 320 7 "50" center size=7
pline 80 112.1 83.8 115.4 87.5 118.7 91.2 121.9 95 125 98.8 128.1 102.5 131 106.2 134 110 136.8 113.8 139.6 117.5 142.3 121.2 144.9 125 147.5 128.8 150 132.5 152.4 136.2 154.8 140 157.1 143.8 159.3 147.5 161.4 151.2 163.5 155 165.5 158.8 167.4 162.5 169.3 166.2 171.1 170 172.8 173.8 174.5 177.5 176 181.2 177.6 185 179 188.8 180.4 192.5 181.7 196.2 182.9 200 184.1 203.8 185.2 207.5 186.2 211.2 187.1 215 188 218.8 188.8 222.5 189.5 226.2 190.2 230 190.8 233.8 191.3 237.5 191.8 241.2 192.2 245 192.5 248.8 192.7 252.5 192.9 256.2 193 260 193.1 263.8 193 267.5 192.9 271.2 192.7 275 192.5 278.8 192.2 282.5 191.8 286.2 191.3 290 190.8 293.8 190.2 297.5 189.5 301.2 188.8 305 188 308.8 187.1 312.5 186.2 316.2 185.2 320 184.1 323.8 182.9 327.5 181.7 331.2 180.4 335 179 338.8 177.6 342.5 176 346.2 174.5 350 172.8 353.8 171.1 357.5 169.3 361.2 167.4 365 165.5 368.8 163.5 372.5 161.4 376.2 159.3 380 157.1 navy
poly 80 110.6 74 101.6 86 101.6 thin fill=cream
poly 380 155.6 374 146.6 386 146.6 thin fill=cream
circle 260 193.1 2.4 fill=white
arrow 53 112.1 71 112.1 red
text 50 109.5 "175" right size=7.2
arrow 407 157.1 389 157.1 red
text 410 154.5 "175" left size=7.2
text 94 95.5 "255" center bold red size=7.4
text 366 140.5 "95" center bold red size=7.4
text 92 112.5 "A" center bold size=7.4
text 368 157.5 "B" center bold size=7.4
text 260 180.5 "C" center bold size=7.4
poly 80 200.3 260 200.3 260 211.3 80 211.3 thin fill=blue
arrow 80 211.3 80 200.3 thin
arrow 93.8 211.3 93.8 200.3 thin
arrow 107.7 211.3 107.7 200.3 thin
arrow 121.5 211.3 121.5 200.3 thin
arrow 135.4 211.3 135.4 200.3 thin
arrow 149.2 211.3 149.2 200.3 thin
arrow 163.1 211.3 163.1 200.3 thin
arrow 176.9 211.3 176.9 200.3 thin
arrow 190.8 211.3 190.8 200.3 thin
arrow 204.6 211.3 204.6 200.3 thin
arrow 218.5 211.3 218.5 200.3 thin
arrow 232.3 211.3 232.3 200.3 thin
arrow 246.2 211.3 246.2 200.3 thin
arrow 260 211.3 260 200.3 thin
text 170 215.3 "20 kN/m" center size=7.2
arrow 320 208.1 320 186.1 red
text 320 211.1 "50 kN" center size=7.2
dim 80 90.5 260 90.5 "15 m"
dim 260 90.5 320 90.5 "5 m"
dim 320 90.5 380 90.5 "5 m"
dim 260 112.1 260 182.3 "9 m"
dim 411.2 157.1 411.2 193.1 "4 m"
pline 264.8 193.1 414.8 193.1 cons
:::

**Position of the crown**

For a parabola with its origin at the crown the horizontal distance is proportional to the square root of the drop:

l_{1}/l_{2} = √(h_{1}/h_{2}) = √(9/4) = 1.5 and l_{1} + l_{2} = 25 m

l_{1} = **15 m** and l_{2} = **10 m**

**Reactions**

M_{C} = 0 (left part): 15V_{A} − 9H − 20 × 15 × 7.5 = 0, so V_{A} = 0.6H + 150

M_{C} = 0 (right part): 10V_{B} − 4H − 50 × 5 = 0, so V_{B} = 0.4H + 25

ΣF_{y}: V_{A} + V_{B} = 300 + 50 = 350

0.6H + 150 + 0.4H + 25 = 350, so H = **175 kN**

V_{A} = 105 + 150 = **255 kN**; V_{B} = 70 + 25 = **95 kN**

**Maximum bending moment in AC**

Height of the arch above A at a distance x from A: y = 9 − 9[(15 − x)/15]² = 1.2x − 0.04x²

M = 255x − 10x² − 175(1.2x − 0.04x²) = 45x − 3x²

dM/dx = 45 − 6x = 0, x = 7.5 m

M_{max} = 337.5 − 168.75 = **+168.75 kN·m** at 7.5 m from A

**Moment under the 50 kN load**

At 5 m from the crown the drop is 4 × (5/10)² = 1 m, so the arch is 3 m above B.

M = 95 × 5 − 175 × 3 = 475 − 525 = **−50 kN·m** (hogging)

**Normal thrust and radial shear at 5 m from A**

tan θ = dy/dx = 1.2 − 0.08 × 5 = 0.8; sin θ = 0.6247; cos θ = 0.7809; V = 255 − 100 = 155 kN

N = 155 × 0.6247 + 175 × 0.7809 = **233.5 kN**; S = 155 × 0.7809 − 175 × 0.6247 = **11.7 kN**

## Cable under a Uniform Load :: Show that a cable carrying a UDL over its horizontal span takes the shape of a parabola. Derive expressions for the horizontal tension, the maximum tension and the length. Why are stiffening trusses used in suspension bridges? [12 marks]

A **cable** is flexible, so the bending moment is zero at every point. It carries only tension, which acts along its tangent.

:::fig Cable under a UDL on the horizontal span, and the free body of the part CX
type: draw
size: 460 132.8
pline 90 104.4 97 98.9 104 93.8 111 88.9 118 84.2 125 79.9 132 75.8 139 72.1 146 68.6 153 65.3 160 62.4 167 59.7 174 57.4 181 55.3 188 53.4 195 51.9 202 50.6 209 49.7 216 49 223 48.5 230 48.4 237 48.5 244 49 251 49.7 258 50.6 265 51.9 272 53.4 279 55.3 286 57.4 293 59.7 300 62.4 307 65.3 314 68.6 321 72.1 328 75.8 335 79.9 342 84.2 349 88.9 356 93.8 363 98.9 370 104.4 navy
line 81 96.4 81 112.4
line 90 104.4 81 104.4
line 379 96.4 379 112.4
line 370 104.4 379 104.4
text 88 110.8 "A" center bold size=7.4
text 372 110.8 "B" center bold size=7.4
text 230 53.8 "C" center bold size=7.4
poly 90 17.6 370 17.6 370 26.6 90 26.6 thin fill=blue
arrow 90 26.6 90 17.6 thin
arrow 104 26.6 104 17.6 thin
arrow 118 26.6 118 17.6 thin
arrow 132 26.6 132 17.6 thin
arrow 146 26.6 146 17.6 thin
arrow 160 26.6 160 17.6 thin
arrow 174 26.6 174 17.6 thin
arrow 188 26.6 188 17.6 thin
arrow 202 26.6 202 17.6 thin
arrow 216 26.6 216 17.6 thin
arrow 230 26.6 230 17.6 thin
arrow 244 26.6 244 17.6 thin
arrow 258 26.6 258 17.6 thin
arrow 272 26.6 272 17.6 thin
arrow 286 26.6 286 17.6 thin
arrow 300 26.6 300 17.6 thin
arrow 314 26.6 314 17.6 thin
arrow 328 26.6 328 17.6 thin
arrow 342 26.6 342 17.6 thin
arrow 356 26.6 356 17.6 thin
arrow 370 26.6 370 17.6 thin
text 230 7 "w per unit length" center size=7.2
dim 230 104.4 230 68 "h"
pline 90 104.4 370 104.4 cons
dim 90 126.8 370 126.8 "L"
dot 300 62.4
arrow 300 62.4 328 73.6 red
text 334 68.8 "T" center bold size=7.4
text 298 67.8 "X" center bold size=7.4
:::

**Horizontal tension**

By symmetry V_{A} = V_{B} = wL/2. The moment at the lowest point C is zero:

(wL/2)(L/2) − (wL/2)(L/4) − Hh = 0

**H = wL²/(8h)**

**Shape of the cable**

Take the origin at A with y measured downwards. The moment at any point is zero:

(wL/2)x − wx²/2 − Hy = 0

y = wx(L − x)/(2H). Putting H = wL²/(8h),

**y = 4hx(L − x)/L²**, which is a **parabola**.

**Tension**

At any point the horizontal component is H and the vertical component is V, so T = √(H² + V²).

- Minimum at the lowest point, where V = 0: **T_{min} = H = wL²/(8h)**
- Maximum at the supports, where V = wL/2:

**T_{max} = √[(wL/2)² + (wL²/8h)²] = H√(1 + 16h²/L²)**

**Length of the cable**

With the origin at the lowest point y = 4hx²/L² and dy/dx = 8hx/L².

ds = √[1 + (dy/dx)²] dx ≈ [1 + ½(8hx/L²)²] dx

S = 2∫_{0}^{L/2}[1 + 32h²x²/L⁴] dx = 2[L/2 + (32h²/L⁴)(L³/24)]

**S = L + 8h²/(3L)**

**Supports at different levels:** if the lowest point is h_{1} and h_{2} below the supports, l_{1}/l_{2} = √(h_{1}/h_{2}), H = wl_{1}²/(2h_{1}) and **S = l_{1} + l_{2} + (2/3)(h_{1}²/l_{1} + h_{2}²/l_{2})**.

**Stiffening truss**

A cable changes its shape whenever a load moves over it. In a suspension bridge this would make the deck move up and down. A **stiffening truss or girder** is hung from the cable by closely spaced hangers. It spreads a concentrated load over a long length, so the cable gets a nearly uniform load and keeps its parabolic shape. The truss itself carries the bending moment and shear caused by the uneven load. It may have three hinges (determinate) or two hinges.

## Problem on a Suspension Cable :: A cable of span 100 m and central dip 10 m carries a UDL of 12 kN/m of horizontal length. The supports are at the same level. Find the maximum and minimum tension, the slope at the supports, the length of the cable and its diameter if the permissible stress is 200 N/mm². [10 marks]

(Figure as for a cable under a UDL with L = 100 m, h = 10 m and w = 12 kN/m.)

**Reactions**

V_{A} = V_{B} = wL/2 = 12 × 100/2 = **600 kN**

H = wL²/(8h) = 12 × 100²/(8 × 10) = **1500 kN**

**Minimum tension** (at the lowest point)

T_{min} = H = **1500 kN**

**Maximum tension** (at the supports)

T_{max} = √(V² + H²) = √(600² + 1500²) = **1615.5 kN**

**Slope at the supports**

tan θ = V/H = 600/1500 = 0.4, so θ = **21.8°** to the horizontal

Check: tan θ = 4h/L = 40/100 = 0.4

**Length of the cable**

S = L + 8h²/(3L) = 100 + 8 × 100/300 = **102.67 m**

**Diameter of the cable**

Area needed = T_{max}/stress = 1615.5 × 10³/200 = 8077.6 mm²

d = √(4 × 8077.6/π) = **101.4 mm**, say 102 mm (or several cables of the same total area)

**Tension at the quarter point** (25 m from a support)

V = 600 − 12 × 25 = 300 kN; T = √(300² + 1500²) = **1529.7 kN**

**Effect of the dip:** if the dip is halved to 5 m, H becomes 3000 kN. A flat cable therefore has a much larger tension. The usual dip is 1/10 to 1/15 of the span.

## Cable with Point Loads :: A cable is hung between supports A and D at the same level, 16 m apart. It carries 40 kN at B, 4 m from A, and 60 kN at C, 10 m from A. The dip at C is 3 m. Find the reactions, the dip at B, the tension in each part and the length of the cable. [10 marks]

:::fig Cable with two point loads; tensions in kN
type: draw
size: 460 120
pline 90 90.6 162 50.8 270 36.6 378 90.6 navy
pline 90 90.6 378 90.6 cons
line 81 82.6 81 98.6
line 90 90.6 81 90.6
line 387 82.6 387 98.6
line 378 90.6 387 90.6
arrow 162 48.8 162 28.8 red
arrow 270 34.6 270 14.6 red
text 162 21.2 "40 kN" center bold size=7.4
text 270 7 "60 kN" center bold size=7.4
text 88 97 "A" center bold size=7.4
text 380 97 "D" center bold size=7.4
text 164 57.2 "B" center bold size=7.4
text 258 42 "C" center bold size=7.4
text 128.8 56.2 "108.5" center red size=7
text 211.6 49.7 "95.8" center red size=7
text 333.9 54.8 "106.2" center red size=7
dim 270 90.6 270 38.4 "3 m"
dim 90 114 162 114 "4 m"
dim 162 114 270 114 "6 m"
dim 270 114 378 114 "6 m"
:::

A cable with point loads takes the shape of straight lines between the loads. The moment at every point is zero, and the horizontal component H of the tension is the same everywhere.

**Vertical reactions**

ΣM about D: V_{A} × 16 = 40 × 12 + 60 × 6 = 840, V_{A} = **52.5 kN**

V_{D} = 100 − 52.5 = **47.5 kN**

**Horizontal reaction** (M_{C} = 0, right part)

H × 3 = 47.5 × 6, H = **95 kN**

**Dip at B** (M_{B} = 0, left part)

95 × y_{B} = 52.5 × 4, y_{B} = **2.21 m**

**Tension in each part** (T = √(H² + V²))

- AB: V = 52.5 kN, T_{AB} = √(95² + 52.5²) = **108.5 kN** (maximum)
- BC: V = 52.5 − 40 = 12.5 kN, T_{BC} = √(95² + 12.5²) = **95.8 kN**
- CD: V = 47.5 kN, T_{CD} = √(95² + 47.5²) = **106.2 kN**

**Length of the cable**

AB = √(4² + 2.21²) = 4.57 m; BC = √(6² + 0.79²) = 6.05 m; CD = √(6² + 3²) = 6.71 m

Total length = 4.57 + 6.05 + 6.71 = **17.33 m**

# Module 4: Slope Deflection Method

## Slope Deflection Equation :: Derive the slope deflection equations for a member with end rotations and settlement of a support. State the sign convention. [10 marks]

The slope deflection method is a **displacement method**. The joint rotations and translations are the unknowns. Each end moment is written in terms of them, and the equilibrium equations of the joints are solved.

**Assumptions:** the joints are rigid; axial and shear deformations are neglected; the member is prismatic (EI constant).

**Sign convention:** clockwise end moments and clockwise rotations are positive. The settlement Δ is positive when it turns the chord of the member clockwise (right end down).

:::fig Member AB with end moments, end rotations and settlement Δ
type: draw
size: 460 119.8
pline 100 64.2 360 64.2 hidden
pline 100 64.2 106.5 62.7 113 61.2 119.5 59.7 126 58.1 132.5 56.5 139 54.9 145.5 53.3 152 51.6 158.5 50 165 48.4 171.5 46.7 178 45.1 184.5 43.5 191 42 197.5 40.4 204 38.9 210.5 37.5 217 36.1 223.5 34.8 230 33.5 236.5 32.3 243 31.2 249.5 30.2 256 29.2 262.5 28.4 269 27.7 275.5 27 282 26.5 288.5 26.1 295 25.8 301.5 25.7 308 25.7 314.5 25.8 321 26.1 327.5 26.6 334 27.2 340.5 28 347 29 353.5 30.1 360 31.4 navy
pline 100 64.2 360 31.4 dash
text 90 61.6 "A" center bold size=7.4
text 370 28.8 "B" center bold size=7.4
dim 383.4 64.2 383.4 31.4 "Δ"
pline 360 64.2 391.2 64.2 cons
arc 100 64.2 15 95 250 red
arrow 97 78.9 103 79.2 red
arc 360 31.4 15 -70 85 red
arrow 364 16.8 358 16.4 red
text 82 84.2 "MAB" center bold red size=7.4
text 378 14.2 "MBA" center bold red size=7.4
text 150 43.2 "θA" center bold size=7.4
text 318 44.2 "θB" center bold size=7.4
poly 100 92.8 360 92.8 360 103.8 100 103.8 thin fill=blue
arrow 100 103.8 100 92.8 thin
arrow 113.7 103.8 113.7 92.8 thin
arrow 127.4 103.8 127.4 92.8 thin
arrow 141.1 103.8 141.1 92.8 thin
arrow 154.7 103.8 154.7 92.8 thin
arrow 168.4 103.8 168.4 92.8 thin
arrow 182.1 103.8 182.1 92.8 thin
arrow 195.8 103.8 195.8 92.8 thin
arrow 209.5 103.8 209.5 92.8 thin
arrow 223.2 103.8 223.2 92.8 thin
arrow 236.8 103.8 236.8 92.8 thin
arrow 250.5 103.8 250.5 92.8 thin
arrow 264.2 103.8 264.2 92.8 thin
arrow 277.9 103.8 277.9 92.8 thin
arrow 291.6 103.8 291.6 92.8 thin
arrow 305.3 103.8 305.3 92.8 thin
arrow 318.9 103.8 318.9 92.8 thin
arrow 332.6 103.8 332.6 92.8 thin
arrow 346.3 103.8 346.3 92.8 thin
arrow 360 103.8 360 92.8 thin
text 230 107.8 "any load" center size=7.2
text 266 67.8 "ψ = Δ/L" center size=7
dim 100 7 360 7 "L"
:::

The final end moments are the sum of three effects.

**1. Loads, with both ends fixed:** the fixed end moments M_{FAB} and M_{FBA}.

**2. End rotations θ_{A} and θ_{B}**

Remove the loads and let M′_{AB} and M′_{BA} act at the ends of a simply supported beam. By the moment area method (or conjugate beam), the slopes are

θ_{A} = M′_{AB}L/(3EI) − M′_{BA}L/(6EI)

θ_{B} = M′_{BA}L/(3EI) − M′_{AB}L/(6EI)

Solving these two equations,

M′_{AB} = (2EI/L)(2θ_{A} + θ_{B})

M′_{BA} = (2EI/L)(2θ_{B} + θ_{A})

**3. Settlement Δ**

The chord turns through the angle ψ = Δ/L. The ends keep their directions, so relative to the chord both ends have turned through −Δ/L. Putting θ_{A} = θ_{B} = −Δ/L in these results,

M″_{AB} = M″_{BA} = (2EI/L)(−3Δ/L) = −6EIΔ/L²

**Final equations**

**M_{AB} = M_{FAB} + (2EI/L)(2θ_{A} + θ_{B} − 3Δ/L)**

**M_{BA} = M_{FBA} + (2EI/L)(2θ_{B} + θ_{A} − 3Δ/L)**

**Steps of the method**

1. Find the fixed end moments.
2. Write the slope deflection equations for all members.
3. Write the equilibrium equations: ΣM = 0 at each joint, and a shear equation for each sway.
4. Solve for the unknown θ and Δ.
5. Put them back to get the end moments, then find the reactions and draw the SFD and BMD.

## Fixed End Moments :: Derive the fixed end moments of a fixed beam carrying (a) a point load at a distance a from the left end, (b) a UDL over the whole span. Tabulate the common cases. [8 marks]

:::fig Fixed beam with a load: free and fixing bending moment diagrams
type: draw
size: 460 152
line 78 102 78 43 cons
line 412 102 412 43 cons
arrow 211.6 148 211.6 120 red
text 211.6 151 "W" center size=7.2
line 78 118 412 118 navy
line 78 119.4 412 119.4 navy
line 78 104 78 133
hatch 78 104 71 104 71 133 78 133
line 412 104 412 133
hatch 412 104 419 104 419 133 412 133
text 81 108 "A" left bold navy size=7.6
text 401 108 "B" left bold navy size=7.6
dim 78 88 211.6 88 "a"
dim 211.6 88 412 88 "b"
poly 78 43 78 20 211.6 64 412 26.3 412 43 navy fill=pink
line 72 43 418 43 thin
text 8 44 "BMD" bold navy size=7.6
text 8 35 "" size=6.4
text 75 22 "MA" right size=7
text 415 28.3 "MB" left size=7
text 211.6 68 "free moment Wab/L minus fixing moment" center size=7
text 99.2 32.2 "−" center bold size=8
text 221.7 50 "+" center bold size=8
text 385.6 34.9 "−" center bold size=8
:::

The slope at both ends is zero and the ends are at the same level. By the moment area theorems

- area of the free moment diagram = area of the fixing moment diagram
- moments of the two areas about A are also equal

**(a) Point load W at a from A and b from B**

Free moment diagram: triangle of height Wab/L, area = ½ × L × Wab/L = Wab/2, centroid at (L + a)/3 from A

Fixing moment diagram: trapezium with M_{A} and M_{B}, area = (M_{A} + M_{B})L/2

Equal areas: M_{A} + M_{B} = Wab/L … (1)

Equal moments about A: (M_{A}L/2)(L/3) + (M_{B}L/2)(2L/3) = (Wab/2)(L + a)/3

M_{A} + 2M_{B} = Wab(L + a)/L² … (2)

(2) − (1): M_{B} = Wab(L + a − L)/L², so **M_{B} = Wa²b/L²**

From (1): M_{A} = Wab(L − a)/L², so **M_{A} = Wab²/L²**

For a central load a = b = L/2 and **M_{A} = M_{B} = WL/8**.

**(b) UDL w over the whole span**

By symmetry M_{A} = M_{B} = M. The free moment diagram is a parabola of height wL²/8.

(2/3) × L × wL²/8 = M × L, so **M = wL²/12**

**Common cases** (magnitudes; the left moment is anticlockwise and so negative, the right one is positive)

| Loading | M_{FAB} | M_{FBA} |
|---|---|---|
| Central point load W | WL/8 | WL/8 |
| Point load W at a from A | Wab²/L² | Wa²b/L² |
| UDL w on the whole span | wL²/12 | wL²/12 |
| UDL on the left half | 11wL²/192 | 5wL²/192 |
| Triangular load, zero at A and w at B | wL²/30 | wL²/20 |
| Settlement Δ of the right end | 6EIΔ/L² | 6EIΔ/L² (same sense) |

## Continuous Beam with Fixed Ends :: A continuous beam ABC is fixed at A and C and rests on a roller at B. AB = 6 m carries a UDL of 20 kN/m and BC = 4 m carries 60 kN at its middle. EI is constant. Analyse it by the slope deflection method and draw the SFD and BMD. [12 marks]

**Fixed end moments**

M_{FAB} = −20 × 6²/12 = −60 kN·m; M_{FBA} = +60 kN·m

M_{FBC} = −60 × 4/8 = −30 kN·m; M_{FCB} = +30 kN·m

**Slope deflection equations** (θ_{A} = θ_{C} = 0, no settlement)

M_{AB} = −60 + (2EI/6)θ_{B} = −60 + 0.333EIθ_{B}

M_{BA} = 60 + (2EI/6)(2θ_{B}) = 60 + 0.667EIθ_{B}

M_{BC} = −30 + (2EI/4)(2θ_{B}) = −30 + EIθ_{B}

M_{CB} = 30 + (2EI/4)θ_{B} = 30 + 0.5EIθ_{B}

**Equilibrium of joint B**

M_{BA} + M_{BC} = 0: 30 + 1.667EIθ_{B} = 0, so EIθ_{B} = **−18**

**Final moments**

M_{AB} = −60 − 6 = **−66 kN·m**; M_{BA} = 60 − 12 = **+48 kN·m**

M_{BC} = −30 − 18 = **−48 kN·m**; M_{CB} = 30 − 9 = **+21 kN·m**

**Reactions**

Span AB: R_{A} = (20 × 6)/2 + (66 − 48)/6 = 63 kN; R_{B1} = 120 − 63 = 57 kN

Span BC: R_{B2} = 30 + (48 − 21)/4 = 36.75 kN; R_{C} = 60 − 36.75 = 23.25 kN

R_{B} = 57 + 36.75 = **93.75 kN**

**Maximum sagging moments**

AB: shear is zero at x = 63/20 = 3.15 m; M = 63 × 3.15 − 66 − 10 × 3.15² = **33.2 kN·m**

BC: under the load M = 36.75 × 2 − 48 = **25.5 kN·m**

:::fig Beam, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 50.6 cons
line 278.4 170 278.4 50.6 cons
line 412 170 412 50.6 cons
poly 78 188 278.4 188 278.4 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 93.4 199 93.4 188 thin
arrow 108.8 199 108.8 188 thin
arrow 124.2 199 124.2 188 thin
arrow 139.7 199 139.7 188 thin
arrow 155.1 199 155.1 188 thin
arrow 170.5 199 170.5 188 thin
arrow 185.9 199 185.9 188 thin
arrow 201.3 199 201.3 188 thin
arrow 216.7 199 216.7 188 thin
arrow 232.2 199 232.2 188 thin
arrow 247.6 199 247.6 188 thin
arrow 263 199 263 188 thin
arrow 278.4 199 278.4 188 thin
text 178.2 203 "20 kN/m" center size=7.2
arrow 345.2 216 345.2 188 red
text 345.2 219 "60 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
line 78 172 78 201
hatch 78 172 71 172 71 201 78 201
poly 278.4 186 272.4 177 284.4 177 thin fill=cream
circle 275.4 175 1.8
circle 281.4 175 1.8
line 412 172 412 201
hatch 412 172 419 172 419 201 412 201
text 81 176 "A" left bold navy size=7.6
text 287.4 176 "B" left bold navy size=7.6
text 401 176 "C" left bold navy size=7.6
dim 78 156 278.4 156 "6 m"
dim 278.4 156 345.2 156 "2 m"
dim 345.2 156 412 156 "2 m"
poly 78 113 78 134 278.4 94 278.4 125.3 345.2 125.3 345.2 105.3 412 105.3 412 113 navy fill=blue
line 72 113 418 113 thin
text 8 114 "SFD" bold navy size=7.6
text 8 105 "(kN)" size=6.4
text 81 137 "63" left size=7
text 275.4 85 "57" right size=7
text 281.4 128.3 "36.8" left size=7
text 409 96.3 "23.2" right size=7
text 109.9 117.9 "+" center bold size=8
text 264.5 101.9 "−" center bold size=8
text 314.2 116.5 "+" center bold size=8
text 374 106.5 "−" center bold size=8
poly 78 50.6 78 20 78.8 20.7 79.7 21.4 80.5 22.2 81.3 22.9 82.2 23.6 83 24.3 83.8 25 84.7 25.7 85.5 26.3 86.3 27 87.2 27.7 88 28.3 88.9 29 89.7 29.7 90.5 30.3 91.4 30.9 92.2 31.6 93 32.2 93.9 32.8 94.7 33.4 95.5 34.1 96.4 34.7 97.2 35.3 98 35.9 98.9 36.4 99.7 37 100.5 37.6 101.4 38.2 102.2 38.7 103 39.3 103.9 39.9 104.7 40.4 105.6 40.9 106.4 41.5 107.2 42 108.1 42.5 108.9 43 109.7 43.6 110.6 44.1 111.4 44.6 112.2 45.1 113.1 45.6 113.9 46 114.7 46.5 115.6 47 116.4 47.5 117.2 47.9 118.1 48.4 118.9 48.8 119.8 49.3 120.6 49.7 121.4 50.1 122.3 50.6 123.1 51 123.9 51.4 124.8 51.8 125.6 52.2 126.4 52.6 127.3 53 128.1 53.4 128.9 53.8 129.8 54.1 130.6 54.5 131.4 54.9 132.3 55.2 133.1 55.6 133.9 55.9 134.8 56.3 135.6 56.6 136.4 56.9 137.3 57.2 138.1 57.6 139 57.9 139.8 58.2 140.6 58.5 141.5 58.8 142.3 59 143.1 59.3 144 59.6 144.8 59.9 145.6 60.1 146.5 60.4 147.3 60.6 148.1 60.9 149 61.1 149.8 61.4 150.6 61.6 151.5 61.8 152.3 62 153.2 62.2 154 62.5 154.8 62.7 155.7 62.8 156.5 63 157.3 63.2 158.2 63.4 159 63.6 159.8 63.7 160.7 63.9 161.5 64 162.3 64.2 163.2 64.3 164 64.5 164.8 64.6 165.7 64.7 166.5 64.8 167.3 65 168.2 65.1 169 65.2 169.8 65.3 170.7 65.3 171.5 65.4 172.4 65.5 173.2 65.6 174 65.6 174.9 65.7 175.7 65.8 176.5 65.8 177.4 65.9 178.2 65.9 179 65.9 179.9 66 180.7 66 181.5 66 182.4 66 183.2 66 184 66 184.9 66 185.7 66 186.6 66 187.4 65.9 188.2 65.9 189.1 65.9 189.9 65.8 190.7 65.8 191.6 65.7 192.4 65.6 193.2 65.6 194.1 65.5 194.9 65.4 195.7 65.3 196.6 65.3 197.4 65.2 198.2 65.1 199.1 65 199.9 64.8 200.7 64.7 201.6 64.6 202.4 64.5 203.2 64.3 204.1 64.2 204.9 64 205.8 63.9 206.6 63.7 207.4 63.6 208.3 63.4 209.1 63.2 209.9 63 210.8 62.8 211.6 62.7 212.4 62.5 213.3 62.2 214.1 62 214.9 61.8 215.8 61.6 216.6 61.4 217.4 61.1 218.3 60.9 219.1 60.6 219.9 60.4 220.8 60.1 221.6 59.9 222.5 59.6 223.3 59.3 224.1 59 225 58.8 225.8 58.5 226.6 58.2 227.5 57.9 228.3 57.6 229.1 57.2 230 56.9 230.8 56.6 231.6 56.3 232.5 55.9 233.3 55.6 234.1 55.2 235 54.9 235.8 54.5 236.7 54.1 237.5 53.8 238.3 53.4 239.2 53 240 52.6 240.8 52.2 241.7 51.8 242.5 51.4 243.3 51 244.2 50.6 245 50.1 245.8 49.7 246.7 49.3 247.5 48.8 248.3 48.4 249.2 47.9 250 47.5 250.8 47 251.7 46.5 252.5 46 253.3 45.6 254.2 45.1 255 44.6 255.9 44.1 256.7 43.6 257.5 43 258.4 42.5 259.2 42 260 41.5 260.9 40.9 261.7 40.4 262.5 39.9 263.4 39.3 264.2 38.7 265 38.2 265.9 37.6 266.7 37 267.5 36.4 268.4 35.9 269.2 35.3 270.1 34.7 270.9 34.1 271.7 33.4 272.6 32.8 273.4 32.2 274.2 31.6 275.1 30.9 275.9 30.3 276.7 29.7 277.6 29 278.4 28.3 278.4 28.3 279 28.6 279.5 28.9 280.1 29.2 280.6 29.5 281.2 29.8 281.7 30 282.3 30.3 282.9 30.6 283.4 30.9 284 31.2 284.5 31.5 285.1 31.8 285.6 32 286.2 32.3 286.8 32.6 287.3 32.9 287.9 33.2 288.4 33.5 289 33.7 289.5 34 290.1 34.3 290.6 34.6 291.2 34.9 291.8 35.2 292.3 35.4 292.9 35.7 293.4 36 294 36.3 294.5 36.6 295.1 36.9 295.7 37.1 296.2 37.4 296.8 37.7 297.3 38 297.9 38.3 298.4 38.6 299 38.9 299.6 39.1 300.1 39.4 300.7 39.7 301.2 40 301.8 40.3 302.3 40.6 302.9 40.8 303.4 41.1 304 41.4 304.6 41.7 305.1 42 305.7 42.3 306.2 42.5 306.8 42.8 307.3 43.1 307.9 43.4 308.5 43.7 309 44 309.6 44.2 310.1 44.5 310.7 44.8 311.2 45.1 311.8 45.4 312.4 45.7 312.9 45.9 313.5 46.2 314 46.5 314.6 46.8 315.1 47.1 315.7 47.4 316.3 47.7 316.8 47.9 317.4 48.2 317.9 48.5 318.5 48.8 319 49.1 319.6 49.4 320.1 49.6 320.7 49.9 321.3 50.2 321.8 50.5 322.4 50.8 322.9 51.1 323.5 51.3 324 51.6 324.6 51.9 325.2 52.2 325.7 52.5 326.3 52.8 326.8 53 327.4 53.3 327.9 53.6 328.5 53.9 329.1 54.2 329.6 54.5 330.2 54.8 330.7 55 331.3 55.3 331.8 55.6 332.4 55.9 333 56.2 333.5 56.5 334.1 56.7 334.6 57 335.2 57.3 335.7 57.6 336.3 57.9 336.9 58.2 337.4 58.4 338 58.7 338.5 59 339.1 59.3 339.6 59.6 340.2 59.9 340.7 60.1 341.3 60.4 341.9 60.7 342.4 61 343 61.3 343.5 61.6 344.1 61.9 344.6 62.1 345.2 62.4 345.8 62.2 346.3 62.1 346.9 61.9 347.4 61.7 348 61.5 348.5 61.3 349.1 61.2 349.7 61 350.2 60.8 350.8 60.6 351.3 60.4 351.9 60.3 352.4 60.1 353 59.9 353.6 59.7 354.1 59.5 354.7 59.4 355.2 59.2 355.8 59 356.3 58.8 356.9 58.6 357.4 58.5 358 58.3 358.6 58.1 359.1 57.9 359.7 57.7 360.2 57.6 360.8 57.4 361.3 57.2 361.9 57 362.5 56.8 363 56.7 363.6 56.5 364.1 56.3 364.7 56.1 365.2 56 365.8 55.8 366.4 55.6 366.9 55.4 367.5 55.2 368 55.1 368.6 54.9 369.1 54.7 369.7 54.5 370.2 54.3 370.8 54.2 371.4 54 371.9 53.8 372.5 53.6 373 53.4 373.6 53.3 374.1 53.1 374.7 52.9 375.3 52.7 375.8 52.5 376.4 52.4 376.9 52.2 377.5 52 378 51.8 378.6 51.6 379.2 51.5 379.7 51.3 380.3 51.1 380.8 50.9 381.4 50.7 381.9 50.6 382.5 50.4 383.1 50.2 383.6 50 384.2 49.8 384.7 49.7 385.3 49.5 385.8 49.3 386.4 49.1 386.9 48.9 387.5 48.8 388.1 48.6 388.6 48.4 389.2 48.2 389.7 48 390.3 47.9 390.8 47.7 391.4 47.5 392 47.3 392.5 47.1 393.1 47 393.6 46.8 394.2 46.6 394.7 46.4 395.3 46.3 395.9 46.1 396.4 45.9 397 45.7 397.5 45.5 398.1 45.4 398.6 45.2 399.2 45 399.8 44.8 400.3 44.6 400.9 44.5 401.4 44.3 402 44.1 402.5 43.9 403.1 43.7 403.6 43.6 404.2 43.4 404.8 43.2 405.3 43 405.9 42.8 406.4 42.7 407 42.5 407.5 42.3 408.1 42.1 408.7 41.9 409.2 41.8 409.8 41.6 410.3 41.4 410.9 41.2 411.4 41 412 40.9 412 50.6 navy fill=pink
line 72 50.6 418 50.6 thin
text 8 51.6 "BMD" bold navy size=7.6
text 8 42.6 "(kN·m)" size=6.4
text 183.2 69 "33.2" center size=7
text 78 11 "66" center size=7
text 345.2 65.4 "25.5" center size=7
text 278.4 19.3 "48" center size=7
text 412 31.9 "21" center size=7
text 92 38.4 "−" center bold size=8
text 183.2 55.7 "+" center bold size=8
text 284.5 38.4 "−" center bold size=8
text 349.7 53.2 "+" center bold size=8
text 402 44.8 "−" center bold size=8
:::

## Continuous Beam with an Overhang :: A beam ABCD is fixed at A and rests on rollers at B and C, with a free end D. AB = 4 m carries a UDL of 30 kN/m, BC = 6 m carries 72 kN at its middle, and the overhang CD = 2 m carries 20 kN at D. The moment of inertia is I for AB and CD and 1.5I for BC. Analyse it by the slope deflection method and draw the SFD and BMD. [14 marks]

**Fixed end moments**

M_{FAB} = −30 × 4²/12 = −40; M_{FBA} = +40 kN·m

M_{FBC} = −72 × 6/8 = −54; M_{FCB} = +54 kN·m

M_{CD} = −20 × 2 = −40 kN·m (cantilever, known)

**Slope deflection equations** (θ_{A} = 0)

M_{AB} = −40 + (2EI/4)θ_{B} = −40 + 0.5EIθ_{B}

M_{BA} = 40 + (2EI/4)(2θ_{B}) = 40 + EIθ_{B}

M_{BC} = −54 + (2E × 1.5I/6)(2θ_{B} + θ_{C}) = −54 + EIθ_{B} + 0.5EIθ_{C}

M_{CB} = 54 + (2E × 1.5I/6)(2θ_{C} + θ_{B}) = 54 + EIθ_{C} + 0.5EIθ_{B}

**Equilibrium equations**

Joint B: M_{BA} + M_{BC} = 0: 2EIθ_{B} + 0.5EIθ_{C} = 14 … (1)

Joint C: M_{CB} + M_{CD} = 0: 0.5EIθ_{B} + EIθ_{C} = −14 … (2)

From (2) EIθ_{C} = −14 − 0.5EIθ_{B}. In (1): 1.75EIθ_{B} = 21

**EIθ_{B} = 12** and **EIθ_{C} = −20**

**Final moments**

M_{AB} = −40 + 6 = **−34 kN·m**; M_{BA} = 40 + 12 = **+52 kN·m**

M_{BC} = −54 + 12 − 10 = **−52 kN·m**; M_{CB} = 54 − 20 + 6 = **+40 kN·m**; M_{CD} = **−40 kN·m**

**Reactions**

AB: R_{A} = 60 + (34 − 52)/4 = 55.5 kN; R_{B1} = 64.5 kN

BC: R_{B2} = 36 + (52 − 40)/6 = 38 kN; R_{C1} = 34 kN; CD: R_{C2} = 20 kN

R_{B} = **102.5 kN**; R_{C} = **54 kN**

**Maximum sagging moments**

AB: at x = 55.5/30 = 1.85 m, M = 55.5 × 1.85 − 34 − 15 × 1.85² = **17.3 kN·m**

BC: M = 38 × 3 − 52 = **62 kN·m**

:::fig Beam with an overhang, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 41 cons
line 189.3 170 189.3 41 cons
line 356.3 170 356.3 41 cons
line 412 170 412 41 cons
poly 78 188 189.3 188 189.3 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 93.9 199 93.9 188 thin
arrow 109.8 199 109.8 188 thin
arrow 125.7 199 125.7 188 thin
arrow 141.6 199 141.6 188 thin
arrow 157.5 199 157.5 188 thin
arrow 173.4 199 173.4 188 thin
arrow 189.3 199 189.3 188 thin
text 133.7 203 "30 kN/m" center size=7.2
arrow 272.8 216 272.8 188 red
text 272.8 219 "72 kN" center size=7.2
arrow 412 216 412 188 red
text 412 219 "20 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
line 78 172 78 201
hatch 78 172 71 172 71 201 78 201
poly 189.3 186 183.3 177 195.3 177 thin fill=cream
circle 186.3 175 1.8
circle 192.3 175 1.8
poly 356.3 186 350.3 177 362.3 177 thin fill=cream
circle 353.3 175 1.8
circle 359.3 175 1.8
text 81 176 "A" left bold navy size=7.6
text 198.3 176 "B" left bold navy size=7.6
text 365.3 176 "C" left bold navy size=7.6
text 415 176 "D" left bold navy size=7.6
dim 78 156 189.3 156 "4 m"
dim 189.3 156 272.8 156 "3 m"
dim 272.8 156 356.3 156 "3 m"
dim 356.3 156 412 156 "2 m"
poly 78 115.5 78 134 189.3 94 189.3 128.2 272.8 128.2 272.8 104.2 356.3 104.2 356.3 122.2 412 122.2 412 115.5 412 115.5 412 115.5 navy fill=blue
line 72 115.5 418 115.5 thin
text 8 116.5 "SFD" bold navy size=7.6
text 8 107.5 "(kN)" size=6.4
text 81 137 "55.5" left size=7
text 186.3 85 "64.5" right size=7
text 192.3 131.2 "38" left size=7
text 353.3 95.2 "34" right size=7
text 359.3 125.2 "20" left size=7
text 93.4 119.1 "+" center bold size=8
text 180.2 104.1 "−" center bold size=8
text 233.3 119.2 "+" center bold size=8
text 316.7 107.2 "−" center bold size=8
text 389.4 116.2 "+" center bold size=8
poly 78 41 78 27.3 78.5 27.6 78.9 28 79.4 28.4 79.9 28.7 80.3 29.1 80.8 29.4 81.2 29.8 81.7 30.1 82.2 30.5 82.6 30.8 83.1 31.2 83.6 31.5 84 31.8 84.5 32.2 85 32.5 85.4 32.8 85.9 33.1 86.3 33.4 86.8 33.7 87.3 34.1 87.7 34.4 88.2 34.7 88.7 35 89.1 35.3 89.6 35.5 90.1 35.8 90.5 36.1 91 36.4 91.5 36.7 91.9 36.9 92.4 37.2 92.8 37.5 93.3 37.7 93.8 38 94.2 38.3 94.7 38.5 95.2 38.8 95.6 39 96.1 39.3 96.6 39.5 97 39.7 97.5 40 97.9 40.2 98.4 40.4 98.9 40.7 99.3 40.9 99.8 41.1 100.3 41.3 100.7 41.5 101.2 41.7 101.7 41.9 102.1 42.1 102.6 42.3 103 42.5 103.5 42.7 104 42.9 104.4 43.1 104.9 43.3 105.4 43.4 105.8 43.6 106.3 43.8 106.8 43.9 107.2 44.1 107.7 44.3 108.2 44.4 108.6 44.6 109.1 44.7 109.5 44.9 110 45 110.5 45.2 110.9 45.3 111.4 45.4 111.9 45.6 112.3 45.7 112.8 45.8 113.3 45.9 113.7 46 114.2 46.1 114.6 46.3 115.1 46.4 115.6 46.5 116 46.6 116.5 46.7 117 46.8 117.4 46.8 117.9 46.9 118.4 47 118.8 47.1 119.3 47.2 119.8 47.2 120.2 47.3 120.7 47.4 121.1 47.4 121.6 47.5 122.1 47.5 122.5 47.6 123 47.6 123.5 47.7 123.9 47.7 124.4 47.8 124.9 47.8 125.3 47.8 125.8 47.9 126.2 47.9 126.7 47.9 127.2 47.9 127.6 48 128.1 48 128.6 48 129 48 129.5 48 130 48 130.4 48 130.9 48 131.3 48 131.8 47.9 132.3 47.9 132.7 47.9 133.2 47.9 133.7 47.8 134.1 47.8 134.6 47.8 135.1 47.7 135.5 47.7 136 47.6 136.4 47.6 136.9 47.5 137.4 47.5 137.8 47.4 138.3 47.4 138.8 47.3 139.2 47.2 139.7 47.2 140.2 47.1 140.6 47 141.1 46.9 141.6 46.8 142 46.8 142.5 46.7 142.9 46.6 143.4 46.5 143.9 46.4 144.3 46.3 144.8 46.1 145.3 46 145.7 45.9 146.2 45.8 146.7 45.7 147.1 45.6 147.6 45.4 148 45.3 148.5 45.2 149 45 149.4 44.9 149.9 44.7 150.4 44.6 150.8 44.4 151.3 44.3 151.8 44.1 152.2 43.9 152.7 43.8 153.2 43.6 153.6 43.4 154.1 43.3 154.5 43.1 155 42.9 155.5 42.7 155.9 42.5 156.4 42.3 156.9 42.1 157.3 41.9 157.8 41.7 158.3 41.5 158.7 41.3 159.2 41.1 159.6 40.9 160.1 40.7 160.6 40.4 161 40.2 161.5 40 162 39.7 162.4 39.5 162.9 39.3 163.4 39 163.8 38.8 164.3 38.5 164.7 38.3 165.2 38 165.7 37.7 166.1 37.5 166.6 37.2 167.1 36.9 167.5 36.7 168 36.4 168.5 36.1 168.9 35.8 169.4 35.5 169.9 35.3 170.3 35 170.8 34.7 171.2 34.4 171.7 34.1 172.2 33.7 172.6 33.4 173.1 33.1 173.6 32.8 174 32.5 174.5 32.2 175 31.8 175.4 31.5 175.9 31.2 176.3 30.8 176.8 30.5 177.3 30.1 177.7 29.8 178.2 29.4 178.7 29.1 179.1 28.7 179.6 28.4 180.1 28 180.5 27.6 181 27.3 181.4 26.9 181.9 26.5 182.4 26.1 182.8 25.7 183.3 25.4 183.8 25 184.2 24.6 184.7 24.2 185.2 23.8 185.6 23.4 186.1 23 186.6 22.5 187 22.1 187.5 21.7 187.9 21.3 188.4 20.9 188.9 20.4 189.3 20 189.3 20 190 20.4 190.7 20.8 191.4 21.2 192.1 21.5 192.8 21.9 193.5 22.3 194.2 22.7 194.9 23.1 195.6 23.5 196.3 23.8 197 24.2 197.7 24.6 198.4 25 199.1 25.4 199.8 25.8 200.5 26.1 201.2 26.5 201.9 26.9 202.6 27.3 203.2 27.7 203.9 28.1 204.6 28.4 205.3 28.8 206 29.2 206.7 29.6 207.4 30 208.1 30.4 208.8 30.7 209.5 31.1 210.2 31.5 210.9 31.9 211.6 32.3 212.3 32.7 213 33 213.7 33.4 214.4 33.8 215.1 34.2 215.8 34.6 216.5 35 217.2 35.3 217.9 35.7 218.6 36.1 219.3 36.5 219.9 36.9 220.6 37.3 221.3 37.6 222 38 222.7 38.4 223.4 38.8 224.1 39.2 224.8 39.6 225.5 39.9 226.2 40.3 226.9 40.7 227.6 41.1 228.3 41.5 229 41.9 229.7 42.2 230.4 42.6 231.1 43 231.8 43.4 232.5 43.8 233.2 44.2 233.9 44.5 234.6 44.9 235.3 45.3 236 45.7 236.7 46.1 237.3 46.5 238 46.8 238.7 47.2 239.4 47.6 240.1 48 240.8 48.4 241.5 48.8 242.2 49.1 242.9 49.5 243.6 49.9 244.3 50.3 245 50.7 245.7 51.1 246.4 51.4 247.1 51.8 247.8 52.2 248.5 52.6 249.2 53 249.9 53.4 250.6 53.7 251.3 54.1 252 54.5 252.7 54.9 253.3 55.3 254 55.7 254.7 56 255.4 56.4 256.1 56.8 256.8 57.2 257.5 57.6 258.2 58 258.9 58.3 259.6 58.7 260.3 59.1 261 59.5 261.7 59.9 262.4 60.3 263.1 60.6 263.8 61 264.5 61.4 265.2 61.8 265.9 62.2 266.6 62.5 267.3 62.9 268 63.3 268.7 63.7 269.4 64.1 270 64.5 270.7 64.8 271.4 65.2 272.1 65.6 272.8 66 273.5 65.7 274.2 65.3 274.9 65 275.6 64.6 276.3 64.3 277 63.9 277.7 63.6 278.4 63.3 279.1 62.9 279.8 62.6 280.5 62.2 281.2 61.9 281.9 61.5 282.6 61.2 283.3 60.9 284 60.5 284.7 60.2 285.4 59.8 286.1 59.5 286.8 59.1 287.4 58.8 288.1 58.5 288.8 58.1 289.5 57.8 290.2 57.4 290.9 57.1 291.6 56.7 292.3 56.4 293 56.1 293.7 55.7 294.4 55.4 295.1 55 295.8 54.7 296.5 54.3 297.2 54 297.9 53.7 298.6 53.3 299.3 53 300 52.6 300.7 52.3 301.4 51.9 302.1 51.6 302.8 51.3 303.5 50.9 304.1 50.6 304.8 50.2 305.5 49.9 306.2 49.5 306.9 49.2 307.6 48.9 308.3 48.5 309 48.2 309.7 47.8 310.4 47.5 311.1 47.1 311.8 46.8 312.5 46.5 313.2 46.1 313.9 45.8 314.6 45.4 315.3 45.1 316 44.7 316.7 44.4 317.4 44 318.1 43.7 318.8 43.4 319.5 43 320.1 42.7 320.8 42.3 321.5 42 322.2 41.6 322.9 41.3 323.6 41 324.3 40.6 325 40.3 325.7 39.9 326.4 39.6 327.1 39.2 327.8 38.9 328.5 38.6 329.2 38.2 329.9 37.9 330.6 37.5 331.3 37.2 332 36.8 332.7 36.5 333.4 36.2 334.1 35.8 334.8 35.5 335.5 35.1 336.2 34.8 336.9 34.4 337.5 34.1 338.2 33.8 338.9 33.4 339.6 33.1 340.3 32.7 341 32.4 341.7 32 342.4 31.7 343.1 31.4 343.8 31 344.5 30.7 345.2 30.3 345.9 30 346.6 29.6 347.3 29.3 348 29 348.7 28.6 349.4 28.3 350.1 27.9 350.8 27.6 351.5 27.2 352.2 26.9 352.9 26.6 353.6 26.2 354.2 25.9 354.9 25.5 355.6 25.2 356.3 24.8 356.3 24.8 356.6 24.9 356.8 25 357 25 357.3 25.1 357.5 25.2 357.7 25.2 358 25.3 358.2 25.4 358.4 25.4 358.7 25.5 358.9 25.6 359.1 25.6 359.3 25.7 359.6 25.8 359.8 25.9 360 25.9 360.3 26 360.5 26.1 360.7 26.1 361 26.2 361.2 26.3 361.4 26.3 361.7 26.4 361.9 26.5 362.1 26.5 362.4 26.6 362.6 26.7 362.8 26.7 363.1 26.8 363.3 26.9 363.5 26.9 363.8 27 364 27.1 364.2 27.1 364.5 27.2 364.7 27.3 364.9 27.3 365.1 27.4 365.4 27.5 365.6 27.5 365.8 27.6 366.1 27.7 366.3 27.7 366.5 27.8 366.8 27.9 367 27.9 367.2 28 367.5 28.1 367.7 28.1 367.9 28.2 368.2 28.3 368.4 28.3 368.6 28.4 368.9 28.5 369.1 28.5 369.3 28.6 369.6 28.7 369.8 28.7 370 28.8 370.2 28.9 370.5 28.9 370.7 29 370.9 29.1 371.2 29.1 371.4 29.2 371.6 29.3 371.9 29.3 372.1 29.4 372.3 29.5 372.6 29.5 372.8 29.6 373 29.7 373.3 29.8 373.5 29.8 373.7 29.9 374 30 374.2 30 374.4 30.1 374.7 30.2 374.9 30.2 375.1 30.3 375.4 30.4 375.6 30.4 375.8 30.5 376 30.6 376.3 30.6 376.5 30.7 376.7 30.8 377 30.8 377.2 30.9 377.4 31 377.7 31 377.9 31.1 378.1 31.2 378.4 31.2 378.6 31.3 378.8 31.4 379.1 31.4 379.3 31.5 379.5 31.6 379.8 31.6 380 31.7 380.2 31.8 380.5 31.8 380.7 31.9 380.9 32 381.2 32 381.4 32.1 381.6 32.2 381.8 32.2 382.1 32.3 382.3 32.4 382.5 32.4 382.8 32.5 383 32.6 383.2 32.6 383.5 32.7 383.7 32.8 383.9 32.8 384.2 32.9 384.4 33 384.6 33 384.9 33.1 385.1 33.2 385.3 33.2 385.6 33.3 385.8 33.4 386 33.5 386.3 33.5 386.5 33.6 386.7 33.7 386.9 33.7 387.2 33.8 387.4 33.9 387.6 33.9 387.9 34 388.1 34.1 388.3 34.1 388.6 34.2 388.8 34.3 389 34.3 389.3 34.4 389.5 34.5 389.7 34.5 390 34.6 390.2 34.7 390.4 34.7 390.7 34.8 390.9 34.9 391.1 34.9 391.4 35 391.6 35.1 391.8 35.1 392.1 35.2 392.3 35.3 392.5 35.3 392.7 35.4 393 35.5 393.2 35.5 393.4 35.6 393.7 35.7 393.9 35.7 394.1 35.8 394.4 35.9 394.6 35.9 394.8 36 395.1 36.1 395.3 36.1 395.5 36.2 395.8 36.3 396 36.3 396.2 36.4 396.5 36.5 396.7 36.5 396.9 36.6 397.2 36.7 397.4 36.7 397.6 36.8 397.9 36.9 398.1 36.9 398.3 37 398.5 37.1 398.8 37.1 399 37.2 399.2 37.3 399.5 37.4 399.7 37.4 399.9 37.5 400.2 37.6 400.4 37.6 400.6 37.7 400.9 37.8 401.1 37.8 401.3 37.9 401.6 38 401.8 38 402 38.1 402.3 38.2 402.5 38.2 402.7 38.3 403 38.4 403.2 38.4 403.4 38.5 403.6 38.6 403.9 38.6 404.1 38.7 404.3 38.8 404.6 38.8 404.8 38.9 405 39 405.3 39 405.5 39.1 405.7 39.2 406 39.2 406.2 39.3 406.4 39.4 406.7 39.4 406.9 39.5 407.1 39.6 407.4 39.6 407.6 39.7 407.8 39.8 408.1 39.8 408.3 39.9 408.5 40 408.8 40 409 40.1 409.2 40.2 409.4 40.2 409.7 40.3 409.9 40.4 410.1 40.4 410.4 40.5 410.6 40.6 410.8 40.6 411.1 40.7 411.3 40.8 411.5 40.8 411.8 40.9 412 41 412 41 navy fill=pink
line 72 41 418 41 thin
text 8 42 "BMD" bold navy size=7.6
text 8 33 "(kN·m)" size=6.4
text 129.5 51 "17.3" center size=7
text 78 18.3 "34" center size=7
text 272.8 69 "62" center size=7
text 189.3 11 "52" center size=7
text 356.3 15.8 "40" center size=7
text 84.8 34.1 "−" center bold size=8
text 190.7 28.3 "−" center bold size=8
text 274.6 50.5 "+" center bold size=8
text 370 32.3 "−" center bold size=8
:::

## Continuous Beam with Settlement of a Support :: A beam ABC is fixed at A and simply supported at B and C. AB = 6 m carries a UDL of 12 kN/m and BC = 4 m carries 40 kN at its middle. The support B sinks by 5 mm. EI = 24 000 kN·m². Find the support moments by the slope deflection method and draw the BMD. [14 marks]

**Fixed end moments due to loads**

M_{FAB} = −12 × 36/12 = −36; M_{FBA} = +36 kN·m

M_{FBC} = −40 × 4/8 = −20; M_{FCB} = +20 kN·m

**Effect of settlement** (Δ = 0.005 m)

Span AB: B is the right end and goes down, so Δ is positive: −6EIΔ/L² = −6 × 24 000 × 0.005/36 = −20 kN·m

Span BC: B is the left end and goes down, so Δ is negative: +6EIΔ/L² = 6 × 24 000 × 0.005/16 = +45 kN·m

**Slope deflection equations** (θ_{A} = 0)

M_{AB} = −36 − 20 + (2EI/6)θ_{B} = −56 + 0.333EIθ_{B}

M_{BA} = 36 − 20 + (4EI/6)θ_{B} = 16 + 0.667EIθ_{B}

M_{BC} = −20 + 45 + (2EI/4)(2θ_{B} + θ_{C}) = 25 + EIθ_{B} + 0.5EIθ_{C}

M_{CB} = 20 + 45 + (2EI/4)(2θ_{C} + θ_{B}) = 65 + EIθ_{C} + 0.5EIθ_{B}

**Equilibrium equations**

Joint C: M_{CB} = 0: EIθ_{C} = −65 − 0.5EIθ_{B} … (1)

Joint B: M_{BA} + M_{BC} = 0: 41 + 1.667EIθ_{B} + 0.5EIθ_{C} = 0 … (2)

Using (1) in (2): 8.5 + 1.417EIθ_{B} = 0

**EIθ_{B} = −6** and **EIθ_{C} = −62**

**Final moments**

M_{AB} = −56 − 2 = **−58 kN·m**; M_{BA} = 16 − 4 = **+12 kN·m**

M_{BC} = 25 − 6 − 31 = **−12 kN·m**; M_{CB} = 65 − 62 − 3 = **0**

**Reactions**

AB: R_{A} = 36 + (58 − 12)/6 = 43.67 kN; R_{B1} = 28.33 kN

BC: R_{B2} = 20 + 12/4 = 23 kN; R_{C} = 17 kN

Maximum sagging moment in AB at x = 43.67/12 = 3.64 m: M = 43.67²/(2 × 12) − 58 = **21.4 kN·m**; under the 40 kN load M = 17 × 2 = **34 kN·m**

:::fig Beam with sinking support B, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 49 cons
line 278.4 170 278.4 49 cons
line 412 170 412 49 cons
poly 78 188 278.4 188 278.4 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 93.4 199 93.4 188 thin
arrow 108.8 199 108.8 188 thin
arrow 124.2 199 124.2 188 thin
arrow 139.7 199 139.7 188 thin
arrow 155.1 199 155.1 188 thin
arrow 170.5 199 170.5 188 thin
arrow 185.9 199 185.9 188 thin
arrow 201.3 199 201.3 188 thin
arrow 216.7 199 216.7 188 thin
arrow 232.2 199 232.2 188 thin
arrow 247.6 199 247.6 188 thin
arrow 263 199 263 188 thin
arrow 278.4 199 278.4 188 thin
text 178.2 203 "12 kN/m" center size=7.2
arrow 345.2 216 345.2 188 red
text 345.2 219 "40 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
line 78 172 78 201
hatch 78 172 71 172 71 201 78 201
poly 278.4 186 272.4 177 284.4 177 thin fill=cream
circle 275.4 175 1.8
circle 281.4 175 1.8
poly 412 186 406 177 418 177 thin fill=cream
circle 409 175 1.8
circle 415 175 1.8
text 81 176 "A" left bold navy size=7.6
text 287.4 176 "B" left bold navy size=7.6
text 421 176 "C" left bold navy size=7.6
dim 78 156 278.4 156 "6 m"
dim 278.4 156 345.2 156 "2 m"
dim 345.2 156 412 156 "2 m"
poly 78 109.7 78 134 278.4 94 278.4 122.5 345.2 122.5 345.2 100.3 412 100.3 412 109.7 navy fill=blue
line 72 109.7 418 109.7 thin
text 8 110.7 "SFD" bold navy size=7.6
text 8 101.7 "(kN)" size=6.4
text 81 137 "43.7" left size=7
text 275.4 85 "28.3" right size=7
text 281.4 125.5 "23" left size=7
text 409 91.3 "17" right size=7
text 115.2 115.3 "+" center bold size=8
text 267.6 100.3 "−" center bold size=8
text 313.2 113.5 "+" center bold size=8
text 373.5 102.4 "−" center bold size=8
poly 78 49 78 20 78.8 20.5 79.7 21.1 80.5 21.6 81.3 22.2 82.2 22.7 83 23.2 83.8 23.7 84.7 24.2 85.5 24.8 86.3 25.3 87.2 25.8 88 26.3 88.9 26.8 89.7 27.3 90.5 27.8 91.4 28.3 92.2 28.7 93 29.2 93.9 29.7 94.7 30.2 95.5 30.6 96.4 31.1 97.2 31.6 98 32 98.9 32.5 99.7 32.9 100.5 33.4 101.4 33.8 102.2 34.3 103 34.7 103.9 35.1 104.7 35.5 105.6 36 106.4 36.4 107.2 36.8 108.1 37.2 108.9 37.6 109.7 38 110.6 38.4 111.4 38.8 112.2 39.2 113.1 39.6 113.9 40 114.7 40.4 115.6 40.8 116.4 41.1 117.2 41.5 118.1 41.9 118.9 42.2 119.8 42.6 120.6 43 121.4 43.3 122.3 43.7 123.1 44 123.9 44.3 124.8 44.7 125.6 45 126.4 45.4 127.3 45.7 128.1 46 128.9 46.3 129.8 46.6 130.6 46.9 131.4 47.3 132.3 47.6 133.1 47.9 133.9 48.2 134.8 48.4 135.6 48.7 136.4 49 137.3 49.3 138.1 49.6 139 49.9 139.8 50.1 140.6 50.4 141.5 50.7 142.3 50.9 143.1 51.2 144 51.4 144.8 51.7 145.6 51.9 146.5 52.2 147.3 52.4 148.1 52.6 149 52.8 149.8 53.1 150.6 53.3 151.5 53.5 152.3 53.7 153.2 53.9 154 54.1 154.8 54.3 155.7 54.5 156.5 54.7 157.3 54.9 158.2 55.1 159 55.3 159.8 55.5 160.7 55.7 161.5 55.8 162.3 56 163.2 56.2 164 56.3 164.8 56.5 165.7 56.6 166.5 56.8 167.3 56.9 168.2 57.1 169 57.2 169.8 57.4 170.7 57.5 171.5 57.6 172.4 57.7 173.2 57.9 174 58 174.9 58.1 175.7 58.2 176.5 58.3 177.4 58.4 178.2 58.5 179 58.6 179.9 58.7 180.7 58.8 181.5 58.9 182.4 58.9 183.2 59 184 59.1 184.9 59.1 185.7 59.2 186.6 59.3 187.4 59.3 188.2 59.4 189.1 59.4 189.9 59.5 190.7 59.5 191.6 59.6 192.4 59.6 193.2 59.6 194.1 59.6 194.9 59.7 195.7 59.7 196.6 59.7 197.4 59.7 198.2 59.7 199.1 59.7 199.9 59.7 200.7 59.7 201.6 59.7 202.4 59.7 203.2 59.7 204.1 59.7 204.9 59.6 205.8 59.6 206.6 59.6 207.4 59.6 208.3 59.5 209.1 59.5 209.9 59.4 210.8 59.4 211.6 59.3 212.4 59.3 213.3 59.2 214.1 59.2 214.9 59.1 215.8 59 216.6 58.9 217.4 58.9 218.3 58.8 219.1 58.7 219.9 58.6 220.8 58.5 221.6 58.4 222.5 58.3 223.3 58.2 224.1 58.1 225 58 225.8 57.9 226.6 57.8 227.5 57.6 228.3 57.5 229.1 57.4 230 57.2 230.8 57.1 231.6 57 232.5 56.8 233.3 56.7 234.1 56.5 235 56.3 235.8 56.2 236.7 56 237.5 55.9 238.3 55.7 239.2 55.5 240 55.3 240.8 55.1 241.7 55 242.5 54.8 243.3 54.6 244.2 54.4 245 54.2 245.8 54 246.7 53.8 247.5 53.5 248.3 53.3 249.2 53.1 250 52.9 250.8 52.6 251.7 52.4 252.5 52.2 253.3 51.9 254.2 51.7 255 51.4 255.9 51.2 256.7 50.9 257.5 50.7 258.4 50.4 259.2 50.2 260 49.9 260.9 49.6 261.7 49.3 262.5 49.1 263.4 48.8 264.2 48.5 265 48.2 265.9 47.9 266.7 47.6 267.5 47.3 268.4 47 269.2 46.7 270.1 46.4 270.9 46 271.7 45.7 272.6 45.4 273.4 45.1 274.2 44.7 275.1 44.4 275.9 44 276.7 43.7 277.6 43.4 278.4 43 278.4 43 279 43.2 279.5 43.4 280.1 43.6 280.6 43.8 281.2 44 281.7 44.2 282.3 44.3 282.9 44.5 283.4 44.7 284 44.9 284.5 45.1 285.1 45.3 285.6 45.5 286.2 45.7 286.8 45.9 287.3 46.1 287.9 46.3 288.4 46.5 289 46.6 289.5 46.8 290.1 47 290.6 47.2 291.2 47.4 291.8 47.6 292.3 47.8 292.9 48 293.4 48.2 294 48.4 294.5 48.6 295.1 48.8 295.7 48.9 296.2 49.1 296.8 49.3 297.3 49.5 297.9 49.7 298.4 49.9 299 50.1 299.6 50.3 300.1 50.5 300.7 50.7 301.2 50.9 301.8 51.1 302.3 51.2 302.9 51.4 303.4 51.6 304 51.8 304.6 52 305.1 52.2 305.7 52.4 306.2 52.6 306.8 52.8 307.3 53 307.9 53.2 308.5 53.4 309 53.5 309.6 53.7 310.1 53.9 310.7 54.1 311.2 54.3 311.8 54.5 312.4 54.7 312.9 54.9 313.5 55.1 314 55.3 314.6 55.5 315.1 55.7 315.7 55.8 316.3 56 316.8 56.2 317.4 56.4 317.9 56.6 318.5 56.8 319 57 319.6 57.2 320.1 57.4 320.7 57.6 321.3 57.8 321.8 58 322.4 58.1 322.9 58.3 323.5 58.5 324 58.7 324.6 58.9 325.2 59.1 325.7 59.3 326.3 59.5 326.8 59.7 327.4 59.9 327.9 60.1 328.5 60.3 329.1 60.4 329.6 60.6 330.2 60.8 330.7 61 331.3 61.2 331.8 61.4 332.4 61.6 333 61.8 333.5 62 334.1 62.2 334.6 62.4 335.2 62.6 335.7 62.7 336.3 62.9 336.9 63.1 337.4 63.3 338 63.5 338.5 63.7 339.1 63.9 339.6 64.1 340.2 64.3 340.7 64.5 341.3 64.7 341.9 64.9 342.4 65 343 65.2 343.5 65.4 344.1 65.6 344.6 65.8 345.2 66 345.8 65.9 346.3 65.7 346.9 65.6 347.4 65.4 348 65.3 348.5 65.2 349.1 65 349.7 64.9 350.2 64.7 350.8 64.6 351.3 64.4 351.9 64.3 352.4 64.2 353 64 353.6 63.9 354.1 63.7 354.7 63.6 355.2 63.5 355.8 63.3 356.3 63.2 356.9 63 357.4 62.9 358 62.7 358.6 62.6 359.1 62.5 359.7 62.3 360.2 62.2 360.8 62 361.3 61.9 361.9 61.8 362.5 61.6 363 61.5 363.6 61.3 364.1 61.2 364.7 61 365.2 60.9 365.8 60.8 366.4 60.6 366.9 60.5 367.5 60.3 368 60.2 368.6 60.1 369.1 59.9 369.7 59.8 370.2 59.6 370.8 59.5 371.4 59.3 371.9 59.2 372.5 59.1 373 58.9 373.6 58.8 374.1 58.6 374.7 58.5 375.3 58.4 375.8 58.2 376.4 58.1 376.9 57.9 377.5 57.8 378 57.6 378.6 57.5 379.2 57.4 379.7 57.2 380.3 57.1 380.8 56.9 381.4 56.8 381.9 56.7 382.5 56.5 383.1 56.4 383.6 56.2 384.2 56.1 384.7 55.9 385.3 55.8 385.8 55.7 386.4 55.5 386.9 55.4 387.5 55.2 388.1 55.1 388.6 55 389.2 54.8 389.7 54.7 390.3 54.5 390.8 54.4 391.4 54.2 392 54.1 392.5 54 393.1 53.8 393.6 53.7 394.2 53.5 394.7 53.4 395.3 53.3 395.9 53.1 396.4 53 397 52.8 397.5 52.7 398.1 52.5 398.6 52.4 399.2 52.3 399.8 52.1 400.3 52 400.9 51.8 401.4 51.7 402 51.6 402.5 51.4 403.1 51.3 403.6 51.1 404.2 51 404.8 50.8 405.3 50.7 405.9 50.6 406.4 50.4 407 50.3 407.5 50.1 408.1 50 408.7 49.9 409.2 49.7 409.8 49.6 410.3 49.4 410.9 49.3 411.4 49.1 412 49 412 49 navy fill=pink
line 72 49 418 49 thin
text 8 50 "BMD" bold navy size=7.6
text 8 41 "(kN·m)" size=6.4
text 199.9 62.7 "21.4" center size=7
text 78 11 "58" center size=7
text 345.2 69 "34" center size=7
text 278.4 34 "12" center size=7
text 96.3 37.4 "−" center bold size=8
text 199.5 51.8 "+" center bold size=8
text 351 54.2 "+" center bold size=8
:::

**Remark:** the settlement of B has reduced the hogging moment at B and increased the fixing moment at A.

## Portal Frame without Sway :: Analyse the portal frame ABCD by the slope deflection method and draw the bending moment diagram. The bases A and D are fixed. The columns AB and CD are 4 m high with moment of inertia I. The beam BC is 6 m long with 2I and carries a UDL of 20 kN/m. [12 marks]

The frame and the loading are symmetrical, so there is no side sway and θ_{C} = −θ_{B}. The fixed bases give θ_{A} = θ_{D} = 0.

**Fixed end moments**

M_{FBC} = −20 × 6²/12 = −60 kN·m; M_{FCB} = +60 kN·m. The columns carry no load.

**Slope deflection equations**

M_{AB} = (2EI/4)θ_{B} = 0.5EIθ_{B}

M_{BA} = (2EI/4)(2θ_{B}) = EIθ_{B}

M_{BC} = −60 + (2E × 2I/6)(2θ_{B} + θ_{C}) = −60 + 0.667EI(2θ_{B} − θ_{B}) = −60 + 0.667EIθ_{B}

**Equilibrium of joint B**

M_{BA} + M_{BC} = 0: 1.667EIθ_{B} = 60, so **EIθ_{B} = 36** and EIθ_{C} = −36

**Final moments**

M_{AB} = **+18 kN·m**; M_{BA} = **+36 kN·m**; M_{BC} = −60 + 24 = **−36 kN·m**

By symmetry M_{CB} = **+36**, M_{CD} = **−36** and M_{DC} = **−18 kN·m**

**Reactions**

Vertical: V_{A} = V_{D} = 20 × 6/2 = **60 kN**

Horizontal: H_{A} = (M_{AB} + M_{BA})/4 = (18 + 36)/4 = **13.5 kN** acting inwards at A; H_{D} = 13.5 kN inwards at D

**Bending moment at the middle of the beam**

Free moment = 20 × 6²/8 = 90 kN·m; net moment = 90 − 36 = **54 kN·m** (sagging)

:::fig Portal frame and its bending moment diagram (kN·m, on the tension side)
type: draw
size: 460 127.8
line 70 26.8 70 98.8 navy
line 70 98.8 178 98.8 navy
line 178 98.8 178 26.8 navy
line 58 26.8 82 26.8
hatch 58 26.8 58 19.8 82 19.8 82 26.8
line 166 26.8 190 26.8
hatch 166 26.8 166 19.8 190 19.8 190 26.8
poly 300 26.8 307.6 26.8 306.8 29.2 306 31.6 305.3 34 304.5 36.4 303.8 38.8 303 41.2 302.3 43.6 301.5 46 300.8 48.4 300 50.8 299.2 53.2 298.5 55.6 297.7 58 297 60.4 296.2 62.8 295.5 65.2 294.7 67.6 294 70 293.2 72.4 292.4 74.8 291.7 77.2 290.9 79.6 290.2 82 289.4 84.4 288.7 86.8 287.9 89.2 287.1 91.6 286.4 94 285.6 96.4 284.9 98.8 300 98.8 thin fill=pink
poly 300 98.8 300 113.9 303.6 109 307.2 104.5 310.8 100.3 314.4 96.4 318 92.9 321.6 89.7 325.2 86.9 328.8 84.4 332.4 82.2 336 80.3 339.6 78.8 343.2 77.6 346.8 76.8 350.4 76.3 354 76.1 357.6 76.3 361.2 76.8 364.8 77.6 368.4 78.8 372 80.3 375.6 82.2 379.2 84.4 382.8 86.9 386.4 89.7 390 92.9 393.6 96.4 397.2 100.3 400.8 104.5 404.4 109 408 113.9 408 98.8 thin fill=pink
poly 408 98.8 423.1 98.8 422.4 96.4 421.6 94 420.9 91.6 420.1 89.2 419.3 86.8 418.6 84.4 417.8 82 417.1 79.6 416.3 77.2 415.6 74.8 414.8 72.4 414 70 413.3 67.6 412.5 65.2 411.8 62.8 411 60.4 410.3 58 409.5 55.6 408.8 53.2 408 50.8 407.2 48.4 406.5 46 405.7 43.6 405 41.2 404.2 38.8 403.5 36.4 402.7 34 402 31.6 401.2 29.2 400.4 26.8 408 26.8 thin fill=pink
line 300 26.8 300 98.8 navy
line 300 98.8 408 98.8 navy
line 408 98.8 408 26.8 navy
line 288 26.8 312 26.8
hatch 288 26.8 288 19.8 312 19.8 312 26.8
line 396 26.8 420 26.8
hatch 396 26.8 396 19.8 420 19.8 420 26.8
poly 70 100.8 178 100.8 178 111.8 70 111.8 thin fill=blue
arrow 70 111.8 70 100.8 thin
arrow 83.5 111.8 83.5 100.8 thin
arrow 97 111.8 97 100.8 thin
arrow 110.5 111.8 110.5 100.8 thin
arrow 124 111.8 124 100.8 thin
arrow 137.5 111.8 137.5 100.8 thin
arrow 151 111.8 151 100.8 thin
arrow 164.5 111.8 164.5 100.8 thin
arrow 178 111.8 178 100.8 thin
text 124 115.8 "20 kN/m" center size=7.2
text 77 60.2 "I" center size=7
text 124 88.2 "2I" center size=7
text 171 60.2 "I" center size=7
dim 46.6 26.8 46.6 98.8 "4 m"
dim 70 7 178 7 "6 m"
text 61 30.2 "A" center bold navy size=7.6
text 61 98.2 "B" center bold navy size=7.6
text 187 98.2 "C" center bold navy size=7.6
text 187 30.2 "D" center bold navy size=7.6
text 276 102.2 "36" center bold size=7.2
text 432 102.2 "36" center bold size=7.2
text 354 64.2 "54" center bold size=7.2
text 316 32.2 "18" center bold size=7.2
text 392 32.2 "18" center bold size=7.2
:::

## Portal Frame with Sway :: A portal frame ABCD has columns AB and CD 4 m high and a beam BC 4 m long, all with the same EI. The bases A and D are fixed. A horizontal load of 42 kN acts at B towards the right. Analyse it by the slope deflection method and draw the bending moment diagram. [14 marks]

The horizontal load makes the frame sway to the right by Δ. The unknowns are θ_{B}, θ_{C} and Δ. There is no load between the joints, so all the fixed end moments are zero. A sway to the right turns both columns clockwise, so Δ is positive in both.

**Slope deflection equations** (θ_{A} = θ_{D} = 0)

M_{AB} = (2EI/4)(θ_{B} − 3Δ/4) = 0.5EIθ_{B} − 0.375EIΔ

M_{BA} = (2EI/4)(2θ_{B} − 3Δ/4) = EIθ_{B} − 0.375EIΔ

M_{BC} = (2EI/4)(2θ_{B} + θ_{C}) = EIθ_{B} + 0.5EIθ_{C}

M_{CB} = EIθ_{C} + 0.5EIθ_{B}

M_{CD} = EIθ_{C} − 0.375EIΔ; M_{DC} = 0.5EIθ_{C} − 0.375EIΔ

**Joint equations**

Joint B: 2EIθ_{B} + 0.5EIθ_{C} − 0.375EIΔ = 0 … (1)

Joint C: 0.5EIθ_{B} + 2EIθ_{C} − 0.375EIΔ = 0 … (2)

(1) − (2) gives θ_{B} = θ_{C}. Then 2.5EIθ_{B} = 0.375EIΔ, so EIθ_{B} = 0.15EIΔ … (3)

**Shear equation**

The horizontal reaction at the base of a column is (sum of its end moments)/height. For the whole frame ΣF_{x} = 0:

(M_{AB} + M_{BA})/4 + (M_{CD} + M_{DC})/4 + 42 = 0

3EIθ_{B} − 1.5EIΔ = −168 … (4)

Using (3): 0.45EIΔ − 1.5EIΔ = −168, so **EIΔ = 160** and **EIθ_{B} = EIθ_{C} = 24**

**Final moments**

M_{AB} = 12 − 60 = **−48 kN·m**; M_{BA} = 24 − 60 = **−36 kN·m**

M_{BC} = 24 + 12 = **+36 kN·m**; M_{CB} = **+36 kN·m**

M_{CD} = **−36 kN·m**; M_{DC} = **−48 kN·m**

**Reactions**

Horizontal at each base = (48 + 36)/4 = **21 kN** towards the left; total 42 kN

Vertical = (36 + 36)/4 = **18 kN**, downwards at A and upwards at D

:::fig Frame with side sway and its bending moment diagram (kN·m, on the tension side)
type: draw
size: 460 150.6
line 100 31.2 100 119.2 navy
line 100 119.2 188 119.2 navy
line 188 119.2 188 31.2 navy
line 88 31.2 112 31.2
hatch 88 31.2 88 24.2 112 24.2 112 31.2
line 176 31.2 200 31.2
hatch 176 31.2 176 24.2 200 24.2 200 31.2
poly 310 31.2 289.8 31.2 291 34.1 292.2 37.1 293.4 40 294.5 42.9 295.7 45.9 296.9 48.8 298.1 51.7 299.2 54.7 300.4 57.6 301.6 60.5 302.8 63.5 304 66.4 305.1 69.3 306.3 72.3 307.5 75.2 308.7 78.1 309.8 81.1 311 84 312.2 86.9 313.4 89.9 314.5 92.8 315.7 95.7 316.9 98.7 318.1 101.6 319.2 104.5 320.4 107.5 321.6 110.4 322.8 113.3 323.9 116.3 325.1 119.2 310 119.2 thin fill=pink
poly 310 119.2 310 104.1 312.9 105.1 315.9 106.1 318.8 107.1 321.7 108.1 324.7 109.1 327.6 110.1 330.5 111.1 333.5 112.1 336.4 113.2 339.3 114.2 342.3 115.2 345.2 116.2 348.1 117.2 351.1 118.2 354 119.2 356.9 120.2 359.9 121.2 362.8 122.2 365.7 123.2 368.7 124.2 371.6 125.2 374.5 126.3 377.5 127.3 380.4 128.3 383.3 129.3 386.3 130.3 389.2 131.3 392.1 132.3 395.1 133.3 398 134.3 398 119.2 thin fill=pink
poly 398 119.2 413.1 119.2 411.9 116.3 410.8 113.3 409.6 110.4 408.4 107.5 407.2 104.5 406.1 101.6 404.9 98.7 403.7 95.7 402.5 92.8 401.4 89.9 400.2 86.9 399 84 397.8 81.1 396.7 78.1 395.5 75.2 394.3 72.3 393.1 69.3 392 66.4 390.8 63.5 389.6 60.5 388.4 57.6 387.2 54.7 386.1 51.7 384.9 48.8 383.7 45.9 382.5 42.9 381.4 40 380.2 37.1 379 34.1 377.8 31.2 398 31.2 thin fill=pink
line 310 31.2 310 119.2 navy
line 310 119.2 398 119.2 navy
line 398 119.2 398 31.2 navy
line 298 31.2 322 31.2
hatch 298 31.2 298 24.2 322 24.2 322 31.2
line 386 31.2 410 31.2
hatch 386 31.2 386 24.2 410 24.2 410 31.2
arrow 72 119.2 98 119.2 red
text 69 116.6 "42 kN" right size=7.2
dim 71.4 31.2 71.4 119.2 "4 m"
dim 100 7 188 7 "4 m"
text 91 34.6 "A" center bold navy size=7.6
text 106 124.6 "B" center bold navy size=7.6
text 196 122.6 "C" center bold navy size=7.6
text 197 34.6 "D" center bold navy size=7.6
text 320 92.6 "36" center bold size=7.2
text 336 109.6 "36" center bold size=7.2
text 390 138.6 "36" center bold size=7.2
text 422 110.6 "36" center bold size=7.2
text 280 34.6 "48" center bold size=7.2
text 368 34.6 "48" center bold size=7.2
:::

# Module 5: Moment Distribution Method

## Terms in Moment Distribution :: Define stiffness, carry-over factor, relative stiffness and distribution factor. Show that the stiffness of a member is 4EI/L when the far end is fixed and 3EI/L when it is hinged, and that the carry-over factor is 1/2. [8 marks]

The **moment distribution method** (Hardy Cross, 1930) finds the end moments by successive approximation, without solving simultaneous equations.

:::fig Stiffness of a member with the far end fixed and hinged
type: draw
size: 460 68.4
pline 40 35 190 35 hidden
pline 40 35 43.8 32.1 47.5 29.6 51.2 27.3 55 25.3 58.8 23.5 62.5 22 66.2 20.7 70 19.6 73.8 18.8 77.5 18.1 81.2 17.7 85 17.4 88.8 17.2 92.5 17.3 96.2 17.4 100 17.7 103.8 18.1 107.5 18.7 111.2 19.3 115 20 118.8 20.8 122.5 21.6 126.2 22.5 130 23.5 133.8 24.5 137.5 25.4 141.2 26.4 145 27.4 148.8 28.4 152.5 29.4 156.2 30.3 160 31.2 163.8 32 167.5 32.7 171.2 33.4 175 33.9 178.8 34.4 182.5 34.7 186.2 34.9 190 35 navy
poly 40 33.5 34 24.5 46 24.5 thin fill=cream
circle 37 22.5 1.8
circle 43 22.5 1.8
line 190 23 190 47
hatch 190 23 197 23 197 47 190 47
arc 40 35 12 60 270 red
arrow 42 47 49 43.5 red
text 24 44.4 "M" center bold red size=7.4
text 52 40.4 "A" center bold size=7.4
text 182 42.4 "B" center bold size=7.4
text 115 7 "Far end fixed: k = 4EI/L, carry-over 1/2" center bold size=7.2
text 186 56.4 "M/2" center bold red size=7.4
pline 260 35 410 35 hidden
pline 260 35 263.8 32.7 267.5 30.7 271.2 28.7 275 27 278.8 25.4 282.5 23.9 286.2 22.6 290 21.5 293.8 20.5 297.5 19.6 301.2 18.9 305 18.3 308.8 17.8 312.5 17.4 316.2 17.1 320 17 323.8 17 327.5 17 331.2 17.2 335 17.4 338.8 17.8 342.5 18.2 346.2 18.7 350 19.2 353.8 19.9 357.5 20.6 361.2 21.4 365 22.2 368.8 23.1 372.5 24 376.2 25 380 26 383.8 27 387.5 28.1 391.2 29.2 395 30.4 398.8 31.5 402.5 32.7 406.2 33.8 410 35 navy
poly 260 33.5 254 24.5 266 24.5 thin fill=cream
circle 257 22.5 1.8
circle 263 22.5 1.8
poly 411.5 35 420 29 420 41 thin fill=cream
line 420 23 420 47
hatch 420 23 427 23 427 47 420 47
arc 260 35 12 60 270 red
arrow 262 47 269 43.5 red
text 244 44.4 "M" center bold red size=7.4
text 272 40.4 "A" center bold size=7.4
text 402 42.4 "B" center bold size=7.4
text 335 7 "Far end hinged: k = 3EI/L, no carry-over" center bold size=7.2
:::

**Stiffness (k):** the moment needed at one end of a member to turn that end through a unit angle, with no translation.

**Far end fixed**

Slope deflection equations with θ_{B} = 0:

M_{AB} = (2EI/L)(2θ_{A}) = (4EI/L)θ_{A} and M_{BA} = (2EI/L)θ_{A}

For θ_{A} = 1: **k = 4EI/L**

**Carry-over factor** = moment developed at the fixed far end/moment applied at the near end = M_{BA}/M_{AB} = **1/2**. It has the same sign.

**Far end hinged**

M_{BA} = 0 = (2EI/L)(2θ_{B} + θ_{A}), so θ_{B} = −θ_{A}/2

M_{AB} = (2EI/L)(2θ_{A} − θ_{A}/2) = (3EI/L)θ_{A}

So **k = 3EI/L**, which is 3/4 of the stiffness with the far end fixed. Nothing is carried over.

**Relative stiffness:** only ratios matter, so use I/L for a far end that is fixed or continuous, and (3/4)(I/L) for a far end that is hinged or simply supported.

**Distribution factor (DF)**

If a moment M acts at a rigid joint, all the members turn through the same angle θ. Each takes M_{i} = k_{i}θ, and M = θΣk. So

**DF_{i} = k_{i}/Σk** and M_{i} = DF_{i} × M

- The distribution factors at a joint add up to 1.
- DF is 0 at a fixed support and 1 at an end that is simply supported.
- A free (overhanging) end has zero stiffness.

**Sign convention:** clockwise end moments are positive.

## Continuous Beam by Moment Distribution :: A continuous beam ABC is fixed at A and simply supported at B and C. AB = 4 m carries a UDL of 24 kN/m and has moment of inertia I. BC = 6 m carries 48 kN at its middle and has 2I. Analyse it by the moment distribution method and draw the SFD and BMD. [12 marks]

**Fixed end moments**

M_{FAB} = −24 × 4²/12 = −32; M_{FBA} = +32 kN·m

M_{FBC} = −48 × 6/8 = −36; M_{FCB} = +36 kN·m

**Distribution factors at B**

| Member | Relative stiffness | Sum | DF |
|---|---|---|---|
| BA (far end fixed) | I/4 = 0.25I | 0.5I | 0.5 |
| BC (far end hinged) | (3/4)(2I/6) = 0.25I | 0.5I | 0.5 |

**Moment distribution** (kN·m)

C is simply supported, so its moment is released first and half of it is carried to B. After that C needs no more balancing.

| Step | AB | BA | BC | CB |
|---|---|---|---|---|
| Distribution factor | – | 0.5 | 0.5 | – |
| Fixed end moment | −32.0 | 32.0 | −36.0 | 36.0 |
| Release C, carry over |  |  | −18.0 | −36.0 |
| Initial moment | −32.0 | 32.0 | −54.0 | 0 |
| Balance |  | 11.0 | 11.0 |  |
| Carry-over | 5.5 |  |  |  |
| **Final moment** | **−26.5** | **43.0** | **−43.0** | **0** |

**Final moments:** M_{A} = **26.5 kN·m** (hogging), M_{B} = **43 kN·m** (hogging), M_{C} = 0

**Reactions**

AB: R_{A} = 48 + (26.5 − 43)/4 = **43.9 kN**; R_{B1} = 96 − 43.9 = 52.1 kN

BC: R_{B2} = 24 + 43/6 = 31.2 kN; R_{C} = 48 − 31.2 = **16.8 kN**

R_{B} = 52.1 + 31.2 = **83.3 kN**

**Maximum sagging moments**

AB: at x = 43.875/24 = 1.83 m, M = 43.875²/(2 × 24) − 26.5 = **13.6 kN·m**

BC: under the load M = 16.83 × 3 = **50.5 kN·m**

:::fig Beam, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 41.2 cons
line 211.6 170 211.6 41.2 cons
line 412 170 412 41.2 cons
poly 78 188 211.6 188 211.6 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 92.8 199 92.8 188 thin
arrow 107.7 199 107.7 188 thin
arrow 122.5 199 122.5 188 thin
arrow 137.4 199 137.4 188 thin
arrow 152.2 199 152.2 188 thin
arrow 167.1 199 167.1 188 thin
arrow 181.9 199 181.9 188 thin
arrow 196.8 199 196.8 188 thin
arrow 211.6 199 211.6 188 thin
text 144.8 203 "24 kN/m" center size=7.2
arrow 311.8 216 311.8 188 red
text 311.8 219 "48 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
line 78 172 78 201
hatch 78 172 71 172 71 201 78 201
poly 211.6 186 205.6 177 217.6 177 thin fill=cream
circle 208.6 175 1.8
circle 214.6 175 1.8
poly 412 186 406 177 418 177 thin fill=cream
circle 409 175 1.8
circle 415 175 1.8
text 81 176 "A" left bold navy size=7.6
text 220.6 176 "B" left bold navy size=7.6
text 421 176 "C" left bold navy size=7.6
dim 78 156 211.6 156 "4 m"
dim 211.6 156 311.8 156 "3 m"
dim 311.8 156 412 156 "3 m"
poly 78 115.7 78 134 211.6 94 211.6 128.7 311.8 128.7 311.8 108.7 412 108.7 412 115.7 navy fill=blue
line 72 115.7 418 115.7 thin
text 8 116.7 "SFD" bold navy size=7.6
text 8 107.7 "(kN)" size=6.4
text 81 137 "43.9" left size=7
text 208.6 85 "52.1" right size=7
text 214.6 131.7 "31.2" left size=7
text 409 99.7 "16.8" right size=7
text 96.2 119.3 "+" center bold size=8
text 200.4 104.3 "−" center bold size=8
text 266.2 119.6 "+" center bold size=8
text 355.6 109.6 "−" center bold size=8
poly 78 41.2 78 28.1 78.6 28.5 79.1 28.8 79.7 29.2 80.2 29.5 80.8 29.9 81.3 30.2 81.9 30.6 82.5 30.9 83 31.2 83.6 31.6 84.1 31.9 84.7 32.2 85.2 32.5 85.8 32.8 86.3 33.1 86.9 33.5 87.5 33.8 88 34.1 88.6 34.4 89.1 34.7 89.7 34.9 90.2 35.2 90.8 35.5 91.4 35.8 91.9 36.1 92.5 36.4 93 36.6 93.6 36.9 94.1 37.2 94.7 37.4 95.3 37.7 95.8 38 96.4 38.2 96.9 38.5 97.5 38.7 98 38.9 98.6 39.2 99.2 39.4 99.7 39.7 100.3 39.9 100.8 40.1 101.4 40.3 101.9 40.6 102.5 40.8 103 41 103.6 41.2 104.2 41.4 104.7 41.6 105.3 41.8 105.8 42 106.4 42.2 106.9 42.4 107.5 42.6 108.1 42.8 108.6 42.9 109.2 43.1 109.7 43.3 110.3 43.5 110.8 43.6 111.4 43.8 112 44 112.5 44.1 113.1 44.3 113.6 44.4 114.2 44.6 114.7 44.7 115.3 44.9 115.9 45 116.4 45.1 117 45.3 117.5 45.4 118.1 45.5 118.6 45.6 119.2 45.8 119.8 45.9 120.3 46 120.9 46.1 121.4 46.2 122 46.3 122.5 46.4 123.1 46.5 123.6 46.6 124.2 46.7 124.8 46.8 125.3 46.8 125.9 46.9 126.4 47 127 47.1 127.5 47.1 128.1 47.2 128.7 47.3 129.2 47.3 129.8 47.4 130.3 47.4 130.9 47.5 131.4 47.5 132 47.6 132.6 47.6 133.1 47.7 133.7 47.7 134.2 47.7 134.8 47.8 135.3 47.8 135.9 47.8 136.4 47.8 137 47.8 137.6 47.8 138.1 47.8 138.7 47.8 139.2 47.8 139.8 47.8 140.3 47.8 140.9 47.8 141.5 47.8 142 47.8 142.6 47.8 143.1 47.8 143.7 47.7 144.2 47.7 144.8 47.7 145.4 47.6 145.9 47.6 146.5 47.6 147 47.5 147.6 47.5 148.1 47.4 148.7 47.4 149.3 47.3 149.8 47.2 150.4 47.2 150.9 47.1 151.5 47 152 47 152.6 46.9 153.2 46.8 153.7 46.7 154.3 46.6 154.8 46.5 155.4 46.4 155.9 46.3 156.5 46.2 157 46.1 157.6 46 158.2 45.9 158.7 45.8 159.3 45.7 159.8 45.6 160.4 45.4 160.9 45.3 161.5 45.2 162.1 45 162.6 44.9 163.2 44.8 163.7 44.6 164.3 44.5 164.8 44.3 165.4 44.2 166 44 166.5 43.9 167.1 43.7 167.6 43.5 168.2 43.4 168.7 43.2 169.3 43 169.8 42.8 170.4 42.6 171 42.5 171.5 42.3 172.1 42.1 172.6 41.9 173.2 41.7 173.7 41.5 174.3 41.3 174.9 41.1 175.4 40.9 176 40.6 176.5 40.4 177.1 40.2 177.6 40 178.2 39.7 178.8 39.5 179.3 39.3 179.9 39 180.4 38.8 181 38.5 181.5 38.3 182.1 38 182.7 37.8 183.2 37.5 183.8 37.3 184.3 37 184.9 36.7 185.4 36.5 186 36.2 186.6 35.9 187.1 35.6 187.7 35.3 188.2 35.1 188.8 34.8 189.3 34.5 189.9 34.2 190.4 33.9 191 33.6 191.6 33.3 192.1 33 192.7 32.6 193.2 32.3 193.8 32 194.3 31.7 194.9 31.3 195.5 31 196 30.7 196.6 30.3 197.1 30 197.7 29.7 198.2 29.3 198.8 29 199.4 28.6 199.9 28.3 200.5 27.9 201 27.5 201.6 27.2 202.1 26.8 202.7 26.4 203.2 26 203.8 25.7 204.4 25.3 204.9 24.9 205.5 24.5 206 24.1 206.6 23.7 207.1 23.3 207.7 22.9 208.3 22.5 208.8 22.1 209.4 21.7 209.9 21.3 210.5 20.8 211 20.4 211.6 20 211.6 20 212.4 20.4 213.3 20.8 214.1 21.2 214.9 21.5 215.8 21.9 216.6 22.3 217.4 22.7 218.3 23.1 219.1 23.5 219.9 23.8 220.8 24.2 221.6 24.6 222.5 25 223.3 25.4 224.1 25.8 225 26.1 225.8 26.5 226.6 26.9 227.5 27.3 228.3 27.7 229.1 28.1 230 28.4 230.8 28.8 231.6 29.2 232.5 29.6 233.3 30 234.1 30.4 235 30.7 235.8 31.1 236.7 31.5 237.5 31.9 238.3 32.3 239.2 32.7 240 33 240.8 33.4 241.7 33.8 242.5 34.2 243.3 34.6 244.2 35 245 35.3 245.8 35.7 246.7 36.1 247.5 36.5 248.3 36.9 249.2 37.3 250 37.6 250.8 38 251.7 38.4 252.5 38.8 253.3 39.2 254.2 39.6 255 39.9 255.9 40.3 256.7 40.7 257.5 41.1 258.4 41.5 259.2 41.9 260 42.2 260.9 42.6 261.7 43 262.5 43.4 263.4 43.8 264.2 44.2 265 44.5 265.9 44.9 266.7 45.3 267.5 45.7 268.4 46.1 269.2 46.5 270.1 46.8 270.9 47.2 271.7 47.6 272.6 48 273.4 48.4 274.2 48.8 275.1 49.1 275.9 49.5 276.7 49.9 277.6 50.3 278.4 50.7 279.2 51 280.1 51.4 280.9 51.8 281.7 52.2 282.6 52.6 283.4 53 284.2 53.3 285.1 53.7 285.9 54.1 286.8 54.5 287.6 54.9 288.4 55.3 289.3 55.7 290.1 56 290.9 56.4 291.8 56.8 292.6 57.2 293.4 57.6 294.3 58 295.1 58.3 295.9 58.7 296.8 59.1 297.6 59.5 298.4 59.9 299.3 60.2 300.1 60.6 300.9 61 301.8 61.4 302.6 61.8 303.4 62.2 304.3 62.5 305.1 62.9 306 63.3 306.8 63.7 307.6 64.1 308.5 64.5 309.3 64.8 310.1 65.2 311 65.6 311.8 66 312.6 65.8 313.5 65.6 314.3 65.4 315.1 65.2 316 65 316.8 64.8 317.6 64.6 318.5 64.3 319.3 64.1 320.1 63.9 321 63.7 321.8 63.5 322.7 63.3 323.5 63.1 324.3 62.9 325.2 62.7 326 62.5 326.8 62.3 327.7 62.1 328.5 61.9 329.3 61.7 330.2 61.4 331 61.2 331.8 61 332.7 60.8 333.5 60.6 334.3 60.4 335.2 60.2 336 60 336.9 59.8 337.7 59.6 338.5 59.4 339.4 59.2 340.2 59 341 58.8 341.9 58.5 342.7 58.3 343.5 58.1 344.4 57.9 345.2 57.7 346 57.5 346.9 57.3 347.7 57.1 348.5 56.9 349.4 56.7 350.2 56.5 351 56.3 351.9 56.1 352.7 55.9 353.6 55.6 354.4 55.4 355.2 55.2 356.1 55 356.9 54.8 357.7 54.6 358.6 54.4 359.4 54.2 360.2 54 361.1 53.8 361.9 53.6 362.7 53.4 363.6 53.2 364.4 53 365.2 52.7 366.1 52.5 366.9 52.3 367.7 52.1 368.6 51.9 369.4 51.7 370.2 51.5 371.1 51.3 371.9 51.1 372.8 50.9 373.6 50.7 374.4 50.5 375.3 50.3 376.1 50.1 376.9 49.9 377.8 49.6 378.6 49.4 379.4 49.2 380.3 49 381.1 48.8 381.9 48.6 382.8 48.4 383.6 48.2 384.4 48 385.3 47.8 386.1 47.6 386.9 47.4 387.8 47.2 388.6 47 389.5 46.7 390.3 46.5 391.1 46.3 392 46.1 392.8 45.9 393.6 45.7 394.5 45.5 395.3 45.3 396.1 45.1 397 44.9 397.8 44.7 398.6 44.5 399.5 44.3 400.3 44.1 401.1 43.8 402 43.6 402.8 43.4 403.6 43.2 404.5 43 405.3 42.8 406.2 42.6 407 42.4 407.8 42.2 408.7 42 409.5 41.8 410.3 41.6 411.2 41.4 412 41.2 412 41.2 navy fill=pink
line 72 41.2 418 41.2 thin
text 8 42.2 "BMD" bold navy size=7.6
text 8 33.2 "(kN·m)" size=6.4
text 139.2 50.8 "13.6" center size=7
text 78 19.1 "26.5" center size=7
text 311.8 69 "50.5" center size=7
text 211.6 11 "43" center size=7
text 86.1 34.5 "−" center bold size=8
text 213.1 28.3 "−" center bold size=8
text 327.2 49.1 "+" center bold size=8
:::

## Three-Span Continuous Beam :: A beam ABCD is simply supported at A, continuous over B and C and fixed at D. AB = 4 m with a UDL of 24 kN/m, BC = 6 m with a UDL of 20 kN/m, and CD = 4 m with 50 kN at its middle. The moments of inertia are I, 2I and I. Find the support moments by moment distribution and draw the SFD and BMD. [14 marks]

**Fixed end moments**

AB: 24 × 16/12 = 32; BC: 20 × 36/12 = 60; CD: 50 × 4/8 = 25 kN·m

**Distribution factors**

| Joint | Member | Relative stiffness | DF |
|---|---|---|---|
| B | BA | (3/4)(I/4) = 0.1875I | 0.36 |
| B | BC | 2I/6 = 0.3333I | 0.64 |
| C | CB | 2I/6 = 0.3333I | 0.571 |
| C | CD | I/4 = 0.25I | 0.429 |

**Moment distribution** (kN·m)

| Step | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Distribution factor | – | 0.36 | 0.64 | 0.571 | 0.429 | – |
| Fixed end moment | −32.00 | 32.00 | −60.00 | 60.00 | −25.00 | 25.00 |
| Release A, carry over | 32.00 | 16.00 |  |  |  |  |
| Initial moment | 0 | 48.00 | −60.00 | 60.00 | −25.00 | 25.00 |
| Balance |  | 4.32 | 7.68 | −20.00 | −15.00 |  |
| Carry-over |  |  | −10.00 | 3.84 |  | −7.50 |
| Balance |  | 3.60 | 6.40 | −2.19 | −1.65 |  |
| Carry-over |  |  | −1.09 | 3.20 |  | −0.82 |
| Balance |  | 0.39 | 0.70 | −1.83 | −1.37 |  |
| Carry-over |  |  | −0.92 | 0.35 |  | −0.69 |
| Balance |  | 0.33 | 0.59 | −0.20 | −0.15 |  |
| Carry-over |  |  | −0.10 | 0.29 |  | −0.07 |
| Balance |  | 0.04 | 0.06 | −0.17 | −0.12 |  |
| Carry-over |  |  |  |  |  | −0.06 |
| **Final moment** | **0** | **56.68** | **−56.68** | **43.29** | **−43.29** | **15.86** |

**Support moments:** M_{A} = 0, M_{B} = **56.7 kN·m**, M_{C} = **43.3 kN·m**, M_{D} = **15.9 kN·m**. M_{A} is zero because the end is simply supported; the moments at B, C and D are hogging.

**Shear forces**

AB: R_{A} = 48 − 56.7/4 = 33.8 kN; at B 96 − 33.8 = 62.2 kN

BC: at B 60 + (56.7 − 43.3)/6 = 62.2 kN; at C 57.8 kN

CD: at C 25 + (43.3 − 15.9)/4 = 31.9 kN; R_{D} = 18.1 kN

**Reactions:** R_{A} = 33.8, R_{B} = 124.4, R_{C} = 89.7, R_{D} = 18.1 kN (total 266 kN = 96 + 120 + 50)

:::fig Three-span beam, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 46.9 cons
line 173.4 170 173.4 46.9 cons
line 316.6 170 316.6 46.9 cons
line 412 170 412 46.9 cons
poly 78 188 173.4 188 173.4 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 93.9 199 93.9 188 thin
arrow 109.8 199 109.8 188 thin
arrow 125.7 199 125.7 188 thin
arrow 141.6 199 141.6 188 thin
arrow 157.5 199 157.5 188 thin
arrow 173.4 199 173.4 188 thin
text 125.7 203 "24 kN/m" center size=7.2
poly 173.4 188 316.6 188 316.6 199 173.4 199 thin fill=blue
arrow 173.4 199 173.4 188 thin
arrow 187.7 199 187.7 188 thin
arrow 202.1 199 202.1 188 thin
arrow 216.4 199 216.4 188 thin
arrow 230.7 199 230.7 188 thin
arrow 245 199 245 188 thin
arrow 259.3 199 259.3 188 thin
arrow 273.6 199 273.6 188 thin
arrow 287.9 199 287.9 188 thin
arrow 302.3 199 302.3 188 thin
arrow 316.6 199 316.6 188 thin
text 245 203 "20 kN/m" center size=7.2
arrow 364.3 216 364.3 188 red
text 364.3 219 "50 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
poly 78 186 72 177 84 177 thin fill=cream
poly 173.4 186 167.4 177 179.4 177 thin fill=cream
circle 170.4 175 1.8
circle 176.4 175 1.8
poly 316.6 186 310.6 177 322.6 177 thin fill=cream
circle 313.6 175 1.8
circle 319.6 175 1.8
line 412 172 412 201
hatch 412 172 419 172 419 201 412 201
text 87 176 "A" left bold navy size=7.6
text 182.4 176 "B" left bold navy size=7.6
text 325.6 176 "C" left bold navy size=7.6
text 401 176 "D" left bold navy size=7.6
dim 78 156 173.4 156 "4 m"
dim 173.4 156 316.6 156 "6 m"
dim 316.6 156 364.3 156 "2 m"
dim 364.3 156 412 156 "2 m"
poly 78 114 78 124.9 173.4 94 173.4 134 316.6 95.4 316.6 124.2 364.3 124.2 364.3 108.2 412 108.2 412 114 navy fill=blue
line 72 114 418 114 thin
text 8 115 "SFD" bold navy size=7.6
text 8 106 "(kN)" size=6.4
text 81 127.9 "33.8" left size=7
text 170.4 85 "62.2" right size=7
text 176.4 137 "62.2" left size=7
text 313.6 86.4 "57.8" right size=7
text 319.6 127.2 "31.9" left size=7
text 409 99.2 "18.1" right size=7
text 87.6 115.3 "+" center bold size=8
text 161.9 102.9 "−" center bold size=8
text 186 119.5 "+" center bold size=8
text 306.8 103.1 "−" center bold size=8
text 342.7 116.5 "+" center bold size=8
poly 78 46.9 78 46.9 78.4 47.2 78.8 47.5 79.2 47.7 79.6 48 80 48.2 80.4 48.5 80.8 48.7 81.2 49 81.6 49.2 82 49.5 82.4 49.7 82.8 49.9 83.2 50.2 83.6 50.4 84 50.6 84.4 50.8 84.8 51 85.2 51.3 85.6 51.5 86 51.7 86.3 51.9 86.7 52.1 87.1 52.3 87.5 52.5 87.9 52.7 88.3 52.8 88.7 53 89.1 53.2 89.5 53.4 89.9 53.6 90.3 53.7 90.7 53.9 91.1 54.1 91.5 54.2 91.9 54.4 92.3 54.5 92.7 54.7 93.1 54.8 93.5 55 93.9 55.1 94.3 55.3 94.7 55.4 95.1 55.5 95.5 55.7 95.9 55.8 96.3 55.9 96.7 56 97.1 56.2 97.5 56.3 97.9 56.4 98.3 56.5 98.7 56.6 99.1 56.7 99.5 56.8 99.9 56.9 100.3 57 100.7 57.1 101.1 57.2 101.5 57.2 101.9 57.3 102.3 57.4 102.7 57.5 103 57.5 103.4 57.6 103.8 57.7 104.2 57.7 104.6 57.8 105 57.8 105.4 57.9 105.8 57.9 106.2 58 106.6 58 107 58.1 107.4 58.1 107.8 58.1 108.2 58.2 108.6 58.2 109 58.2 109.4 58.2 109.8 58.2 110.2 58.2 110.6 58.3 111 58.3 111.4 58.3 111.8 58.3 112.2 58.3 112.6 58.3 113 58.2 113.4 58.2 113.8 58.2 114.2 58.2 114.6 58.2 115 58.2 115.4 58.1 115.8 58.1 116.2 58.1 116.6 58 117 58 117.4 57.9 117.8 57.9 118.2 57.8 118.6 57.8 119 57.7 119.4 57.7 119.8 57.6 120.1 57.5 120.5 57.5 120.9 57.4 121.3 57.3 121.7 57.2 122.1 57.2 122.5 57.1 122.9 57 123.3 56.9 123.7 56.8 124.1 56.7 124.5 56.6 124.9 56.5 125.3 56.4 125.7 56.3 126.1 56.2 126.5 56 126.9 55.9 127.3 55.8 127.7 55.7 128.1 55.5 128.5 55.4 128.9 55.3 129.3 55.1 129.7 55 130.1 54.9 130.5 54.7 130.9 54.6 131.3 54.4 131.7 54.2 132.1 54.1 132.5 53.9 132.9 53.7 133.3 53.6 133.7 53.4 134.1 53.2 134.5 53 134.9 52.9 135.3 52.7 135.7 52.5 136.1 52.3 136.4 52.1 136.8 51.9 137.2 51.7 137.6 51.5 138 51.3 138.4 51.1 138.8 50.8 139.2 50.6 139.6 50.4 140 50.2 140.4 50 140.8 49.7 141.2 49.5 141.6 49.3 142 49 142.4 48.8 142.8 48.5 143.2 48.3 143.6 48 144 47.8 144.4 47.5 144.8 47.2 145.2 47 145.6 46.7 146 46.4 146.4 46.2 146.8 45.9 147.2 45.6 147.6 45.3 148 45 148.4 44.7 148.8 44.4 149.2 44.1 149.6 43.8 150 43.5 150.4 43.2 150.8 42.9 151.2 42.6 151.6 42.3 152 42 152.4 41.6 152.8 41.3 153.1 41 153.5 40.7 153.9 40.3 154.3 40 154.7 39.6 155.1 39.3 155.5 38.9 155.9 38.6 156.3 38.2 156.7 37.9 157.1 37.5 157.5 37.2 157.9 36.8 158.3 36.4 158.7 36 159.1 35.7 159.5 35.3 159.9 34.9 160.3 34.5 160.7 34.1 161.1 33.7 161.5 33.3 161.9 32.9 162.3 32.5 162.7 32.1 163.1 31.7 163.5 31.3 163.9 30.9 164.3 30.5 164.7 30.1 165.1 29.6 165.5 29.2 165.9 28.8 166.3 28.3 166.7 27.9 167.1 27.5 167.5 27 167.9 26.6 168.3 26.1 168.7 25.7 169.1 25.2 169.5 24.8 169.9 24.3 170.2 23.8 170.6 23.4 171 22.9 171.4 22.4 171.8 21.9 172.2 21.5 172.6 21 173 20.5 173.4 20 173.4 20 174 20.7 174.6 21.5 175.2 22.2 175.8 22.9 176.4 23.6 177 24.3 177.6 25 178.2 25.7 178.8 26.4 179.4 27.1 180 27.8 180.6 28.4 181.2 29.1 181.8 29.8 182.4 30.4 183 31.1 183.6 31.7 184.2 32.3 184.8 33 185.4 33.6 186 34.2 186.6 34.8 187.1 35.4 187.7 36 188.3 36.6 188.9 37.2 189.5 37.8 190.1 38.4 190.7 38.9 191.3 39.5 191.9 40.1 192.5 40.6 193.1 41.2 193.7 41.7 194.3 42.2 194.9 42.8 195.5 43.3 196.1 43.8 196.7 44.3 197.3 44.8 197.9 45.3 198.5 45.8 199.1 46.3 199.7 46.8 200.3 47.2 200.9 47.7 201.5 48.2 202.1 48.6 202.7 49.1 203.2 49.5 203.8 50 204.4 50.4 205 50.8 205.6 51.3 206.2 51.7 206.8 52.1 207.4 52.5 208 52.9 208.6 53.3 209.2 53.7 209.8 54 210.4 54.4 211 54.8 211.6 55.1 212.2 55.5 212.8 55.9 213.4 56.2 214 56.5 214.6 56.9 215.2 57.2 215.8 57.5 216.4 57.8 217 58.1 217.6 58.4 218.2 58.7 218.8 59 219.4 59.3 219.9 59.6 220.5 59.9 221.1 60.1 221.7 60.4 222.3 60.6 222.9 60.9 223.5 61.1 224.1 61.4 224.7 61.6 225.3 61.8 225.9 62.1 226.5 62.3 227.1 62.5 227.7 62.7 228.3 62.9 228.9 63.1 229.5 63.2 230.1 63.4 230.7 63.6 231.3 63.8 231.9 63.9 232.5 64.1 233.1 64.2 233.7 64.4 234.3 64.5 234.9 64.6 235.5 64.8 236.1 64.9 236.7 65 237.2 65.1 237.8 65.2 238.4 65.3 239 65.4 239.6 65.5 240.2 65.5 240.8 65.6 241.4 65.7 242 65.7 242.6 65.8 243.2 65.8 243.8 65.9 244.4 65.9 245 65.9 245.6 66 246.2 66 246.8 66 247.4 66 248 66 248.6 66 249.2 66 249.8 66 250.4 65.9 251 65.9 251.6 65.9 252.2 65.8 252.8 65.8 253.3 65.7 253.9 65.7 254.5 65.6 255.1 65.5 255.7 65.5 256.3 65.4 256.9 65.3 257.5 65.2 258.1 65.1 258.7 65 259.3 64.9 259.9 64.7 260.5 64.6 261.1 64.5 261.7 64.4 262.3 64.2 262.9 64.1 263.5 63.9 264.1 63.7 264.7 63.6 265.3 63.4 265.9 63.2 266.5 63 267.1 62.9 267.7 62.7 268.3 62.5 268.9 62.3 269.5 62 270.1 61.8 270.6 61.6 271.2 61.4 271.8 61.1 272.4 60.9 273 60.6 273.6 60.4 274.2 60.1 274.8 59.8 275.4 59.6 276 59.3 276.6 59 277.2 58.7 277.8 58.4 278.4 58.1 279 57.8 279.6 57.5 280.2 57.2 280.8 56.8 281.4 56.5 282 56.2 282.6 55.8 283.2 55.5 283.8 55.1 284.4 54.8 285 54.4 285.6 54 286.2 53.6 286.8 53.2 287.3 52.9 287.9 52.5 288.5 52.1 289.1 51.6 289.7 51.2 290.3 50.8 290.9 50.4 291.5 49.9 292.1 49.5 292.7 49.1 293.3 48.6 293.9 48.1 294.5 47.7 295.1 47.2 295.7 46.7 296.3 46.3 296.9 45.8 297.5 45.3 298.1 44.8 298.7 44.3 299.3 43.8 299.9 43.2 300.5 42.7 301.1 42.2 301.7 41.7 302.3 41.1 302.9 40.6 303.4 40 304 39.5 304.6 38.9 305.2 38.3 305.8 37.8 306.4 37.2 307 36.6 307.6 36 308.2 35.4 308.8 34.8 309.4 34.2 310 33.6 310.6 32.9 311.2 32.3 311.8 31.7 312.4 31 313 30.4 313.6 29.7 314.2 29.1 314.8 28.4 315.4 27.7 316 27 316.6 26.4 316.6 26.4 317 26.6 317.4 26.9 317.8 27.1 318.2 27.4 318.6 27.6 319 27.9 319.4 28.1 319.8 28.4 320.1 28.6 320.5 28.9 320.9 29.1 321.3 29.4 321.7 29.6 322.1 29.9 322.5 30.2 322.9 30.4 323.3 30.7 323.7 30.9 324.1 31.2 324.5 31.4 324.9 31.7 325.3 31.9 325.7 32.2 326.1 32.4 326.5 32.7 326.9 32.9 327.3 33.2 327.7 33.4 328.1 33.7 328.5 33.9 328.9 34.2 329.3 34.4 329.7 34.7 330.1 34.9 330.5 35.2 330.9 35.4 331.3 35.7 331.7 36 332.1 36.2 332.5 36.5 332.9 36.7 333.3 37 333.7 37.2 334.1 37.5 334.5 37.7 334.9 38 335.3 38.2 335.7 38.5 336.1 38.7 336.5 39 336.9 39.2 337.2 39.5 337.6 39.7 338 40 338.4 40.2 338.8 40.5 339.2 40.7 339.6 41 340 41.3 340.4 41.5 340.8 41.8 341.2 42 341.6 42.3 342 42.5 342.4 42.8 342.8 43 343.2 43.3 343.6 43.5 344 43.8 344.4 44 344.8 44.3 345.2 44.5 345.6 44.8 346 45 346.4 45.3 346.8 45.5 347.2 45.8 347.6 46 348 46.3 348.4 46.6 348.8 46.8 349.2 47.1 349.6 47.3 350 47.6 350.4 47.8 350.8 48.1 351.2 48.3 351.6 48.6 352 48.8 352.4 49.1 352.8 49.3 353.2 49.6 353.6 49.8 353.9 50.1 354.3 50.3 354.7 50.6 355.1 50.8 355.5 51.1 355.9 51.3 356.3 51.6 356.7 51.9 357.1 52.1 357.5 52.4 357.9 52.6 358.3 52.9 358.7 53.1 359.1 53.4 359.5 53.6 359.9 53.9 360.3 54.1 360.7 54.4 361.1 54.6 361.5 54.9 361.9 55.1 362.3 55.4 362.7 55.6 363.1 55.9 363.5 56.1 363.9 56.4 364.3 56.6 364.7 56.5 365.1 56.4 365.5 56.2 365.9 56.1 366.3 55.9 366.7 55.8 367.1 55.6 367.5 55.5 367.9 55.4 368.3 55.2 368.7 55.1 369.1 54.9 369.5 54.8 369.9 54.6 370.2 54.5 370.6 54.4 371 54.2 371.4 54.1 371.8 53.9 372.2 53.8 372.6 53.6 373 53.5 373.4 53.3 373.8 53.2 374.2 53.1 374.6 52.9 375 52.8 375.4 52.6 375.8 52.5 376.2 52.3 376.6 52.2 377 52.1 377.4 51.9 377.8 51.8 378.2 51.6 378.6 51.5 379 51.3 379.4 51.2 379.8 51 380.2 50.9 380.6 50.8 381 50.6 381.4 50.5 381.8 50.3 382.2 50.2 382.6 50 383 49.9 383.4 49.8 383.8 49.6 384.2 49.5 384.6 49.3 385 49.2 385.4 49 385.8 48.9 386.2 48.8 386.6 48.6 386.9 48.5 387.3 48.3 387.7 48.2 388.1 48 388.5 47.9 388.9 47.7 389.3 47.6 389.7 47.5 390.1 47.3 390.5 47.2 390.9 47 391.3 46.9 391.7 46.7 392.1 46.6 392.5 46.5 392.9 46.3 393.3 46.2 393.7 46 394.1 45.9 394.5 45.7 394.9 45.6 395.3 45.5 395.7 45.3 396.1 45.2 396.5 45 396.9 44.9 397.3 44.7 397.7 44.6 398.1 44.4 398.5 44.3 398.9 44.2 399.3 44 399.7 43.9 400.1 43.7 400.5 43.6 400.9 43.4 401.3 43.3 401.7 43.2 402.1 43 402.5 42.9 402.9 42.7 403.3 42.6 403.7 42.4 404 42.3 404.4 42.1 404.8 42 405.2 41.9 405.6 41.7 406 41.6 406.4 41.4 406.8 41.3 407.2 41.1 407.6 41 408 40.9 408.4 40.7 408.8 40.6 409.2 40.4 409.6 40.3 410 40.1 410.4 40 410.8 39.9 411.2 39.7 411.6 39.6 412 39.4 412 46.9 navy fill=pink
line 72 46.9 418 46.9 thin
text 8 47.9 "BMD" bold navy size=7.6
text 8 38.9 "(kN·m)" size=6.4
text 111.8 61.3 "23.8" center size=7
text 247.4 69 "40.1" center size=7
text 173.4 11 "56.7" center size=7
text 364.3 59.6 "20.4" center size=7
text 316.6 17.4 "43.3" center size=7
text 412 30.4 "15.8" center size=7
text 111.6 50 "+" center bold size=8
text 171.4 32.1 "−" center bold size=8
text 247.7 53.9 "+" center bold size=8
text 322.2 35.8 "−" center bold size=8
text 368.1 48.5 "+" center bold size=8
:::

## Continuous Beam with Sinking Support :: A beam ABCD is fixed at A and D and continuous over B and C. AB = 6 m carries a UDL of 15 kN/m, BC = 6 m carries 60 kN at its middle and CD = 4 m carries a UDL of 18 kN/m. The support B sinks by 10 mm. EI = 18 000 kN·m². Analyse it by the moment distribution method and draw the BMD. [14 marks]

**Fixed end moments due to loads**

AB: 15 × 36/12 = 45; BC: 60 × 6/8 = 45; CD: 18 × 16/12 = 24 kN·m

**Fixed end moments due to sinking of B**

6EIΔ/L² = 6 × 18 000 × 0.010/36 = 30 kN·m in AB and BC

- AB: the right end goes down, so both end moments are anticlockwise: −30
- BC: the left end goes down, so both end moments are clockwise: +30

**Total fixed end moments**

| End | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Load | −45 | +45 | −45 | +45 | −24 | +24 |
| Sinking | −30 | −30 | +30 | +30 | 0 | 0 |
| Total | −75 | +15 | −15 | +75 | −24 | +24 |

**Distribution factors**

B: k_{BA} = I/6, k_{BC} = I/6, so 0.5 and 0.5. C: k_{CB} = I/6, k_{CD} = I/4, so 0.4 and 0.6.

**Moment distribution** (kN·m)

| Step | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Distribution factor | – | 0.5 | 0.5 | 0.4 | 0.6 | – |
| Fixed end moment | −75.00 | 15.00 | −15.00 | 75.00 | −24.00 | 24.00 |
| Balance |  | 0 | 0 | −20.40 | −30.60 |  |
| Carry-over | 0 |  | −10.20 | 0 |  | −15.30 |
| Balance |  | 5.10 | 5.10 | 0 | 0 |  |
| Carry-over | 2.55 |  | 0 | 2.55 |  | 0 |
| Balance |  | 0 | 0 | −1.02 | −1.53 |  |
| Carry-over | 0 |  | −0.51 | 0 |  | −0.77 |
| Balance |  | 0.26 | 0.25 | 0 | 0 |  |
| Carry-over | 0.13 |  | 0 | 0.12 |  | 0 |
| Balance |  | 0 | 0 | −0.05 | −0.07 |  |
| Carry-over | 0 |  |  |  |  | −0.04 |
| **Final moment** | **−72.32** | **20.36** | **−20.36** | **56.20** | **−56.20** | **7.89** |

**Support moments:** M_{A} = **72.3**, M_{B} = **20.4**, M_{C} = **56.2**, M_{D} = **7.9 kN·m** (all hogging)

**Shear forces**

AB: R_{A} = 45 + (72.3 − 20.4)/6 = 53.7 kN; at B 36.3 kN

BC: at B 30 + (20.4 − 56.2)/6 = 24.0 kN; at C 36.0 kN

CD: at C 36 + (56.2 − 7.9)/4 = 48.1 kN; R_{D} = 23.9 kN

R_{B} = 60.4 kN and R_{C} = 84.1 kN

:::fig Beam with sinking support B, shear force and bending moment diagrams
type: draw
size: 460 230
line 78 170 78 46.8 cons
line 203.2 170 203.2 46.8 cons
line 328.5 170 328.5 46.8 cons
line 412 170 412 46.8 cons
poly 78 188 203.2 188 203.2 199 78 199 thin fill=blue
arrow 78 199 78 188 thin
arrow 93.7 199 93.7 188 thin
arrow 109.3 199 109.3 188 thin
arrow 125 199 125 188 thin
arrow 140.6 199 140.6 188 thin
arrow 156.3 199 156.3 188 thin
arrow 171.9 199 171.9 188 thin
arrow 187.6 199 187.6 188 thin
arrow 203.2 199 203.2 188 thin
text 140.6 203 "15 kN/m" center size=7.2
poly 328.5 188 412 188 412 199 328.5 199 thin fill=blue
arrow 328.5 199 328.5 188 thin
arrow 342.4 199 342.4 188 thin
arrow 356.3 199 356.3 188 thin
arrow 370.2 199 370.2 188 thin
arrow 384.2 199 384.2 188 thin
arrow 398.1 199 398.1 188 thin
arrow 412 199 412 188 thin
text 370.2 203 "18 kN/m" center size=7.2
arrow 265.9 216 265.9 188 red
text 265.9 219 "60 kN" center size=7.2
line 78 186 412 186 navy
line 78 187.4 412 187.4 navy
line 78 172 78 201
hatch 78 172 71 172 71 201 78 201
poly 203.2 186 197.2 177 209.2 177 thin fill=cream
circle 200.2 175 1.8
circle 206.2 175 1.8
poly 328.5 186 322.5 177 334.5 177 thin fill=cream
circle 325.5 175 1.8
circle 331.5 175 1.8
line 412 172 412 201
hatch 412 172 419 172 419 201 412 201
text 81 176 "A" left bold navy size=7.6
text 212.2 176 "B" left bold navy size=7.6
text 337.5 176 "C" left bold navy size=7.6
text 401 176 "D" left bold navy size=7.6
dim 78 156 203.2 156 "6 m"
dim 203.2 156 265.9 156 "3 m"
dim 265.9 156 328.5 156 "3 m"
dim 328.5 156 412 156 "4 m"
poly 78 110.2 78 134 203.2 94 203.2 120.8 265.9 120.8 265.9 94.2 328.5 94.2 328.5 131.5 412 99.5 412 110.2 navy fill=blue
line 72 110.2 418 110.2 thin
text 8 111.2 "SFD" bold navy size=7.6
text 8 102.2 "(kN)" size=6.4
text 81 137 "53.7" left size=7
text 200.2 85 "36.3" right size=7
text 206.2 123.8 "24" left size=7
text 325.5 85.2 "36" right size=7
text 331.5 134.5 "48.1" left size=7
text 409 90.5 "23.9" right size=7
text 100.8 115.5 "+" center bold size=8
text 196.6 100.5 "−" center bold size=8
text 234.6 112.9 "+" center bold size=8
text 295.4 99.6 "−" center bold size=8
text 338.5 116.6 "+" center bold size=8
text 404.1 103.8 "−" center bold size=8
poly 78 46.8 78 20 78.5 20.5 79 21 79.6 21.5 80.1 22 80.6 22.4 81.1 22.9 81.7 23.4 82.2 23.9 82.7 24.3 83.2 24.8 83.7 25.3 84.3 25.7 84.8 26.2 85.3 26.6 85.8 27.1 86.3 27.5 86.9 28 87.4 28.4 87.9 28.8 88.4 29.3 89 29.7 89.5 30.1 90 30.5 90.5 30.9 91 31.4 91.6 31.8 92.1 32.2 92.6 32.6 93.1 33 93.7 33.4 94.2 33.8 94.7 34.1 95.2 34.5 95.7 34.9 96.3 35.3 96.8 35.7 97.3 36 97.8 36.4 98.4 36.8 98.9 37.1 99.4 37.5 99.9 37.8 100.4 38.2 101 38.5 101.5 38.9 102 39.2 102.5 39.5 103 39.9 103.6 40.2 104.1 40.5 104.6 40.9 105.1 41.2 105.7 41.5 106.2 41.8 106.7 42.1 107.2 42.4 107.7 42.7 108.3 43 108.8 43.3 109.3 43.6 109.8 43.9 110.4 44.2 110.9 44.4 111.4 44.7 111.9 45 112.4 45.3 113 45.5 113.5 45.8 114 46.1 114.5 46.3 115.1 46.6 115.6 46.8 116.1 47.1 116.6 47.3 117.1 47.5 117.7 47.8 118.2 48 118.7 48.2 119.2 48.5 119.8 48.7 120.3 48.9 120.8 49.1 121.3 49.3 121.8 49.5 122.4 49.7 122.9 49.9 123.4 50.1 123.9 50.3 124.4 50.5 125 50.7 125.5 50.9 126 51.1 126.5 51.2 127.1 51.4 127.6 51.6 128.1 51.7 128.6 51.9 129.1 52.1 129.7 52.2 130.2 52.4 130.7 52.5 131.2 52.7 131.8 52.8 132.3 52.9 132.8 53.1 133.3 53.2 133.8 53.3 134.4 53.5 134.9 53.6 135.4 53.7 135.9 53.8 136.4 53.9 137 54 137.5 54.1 138 54.2 138.5 54.3 139.1 54.4 139.6 54.5 140.1 54.6 140.6 54.7 141.1 54.7 141.7 54.8 142.2 54.9 142.7 55 143.2 55 143.8 55.1 144.3 55.1 144.8 55.2 145.3 55.3 145.8 55.3 146.4 55.3 146.9 55.4 147.4 55.4 147.9 55.5 148.5 55.5 149 55.5 149.5 55.5 150 55.6 150.5 55.6 151.1 55.6 151.6 55.6 152.1 55.6 152.6 55.6 153.2 55.6 153.7 55.6 154.2 55.6 154.7 55.6 155.2 55.6 155.8 55.5 156.3 55.5 156.8 55.5 157.3 55.5 157.8 55.4 158.4 55.4 158.9 55.3 159.4 55.3 159.9 55.3 160.5 55.2 161 55.2 161.5 55.1 162 55 162.5 55 163.1 54.9 163.6 54.8 164.1 54.8 164.6 54.7 165.2 54.6 165.7 54.5 166.2 54.4 166.7 54.3 167.2 54.2 167.8 54.1 168.3 54 168.8 53.9 169.3 53.8 169.9 53.7 170.4 53.6 170.9 53.5 171.4 53.4 171.9 53.2 172.5 53.1 173 53 173.5 52.8 174 52.7 174.5 52.5 175.1 52.4 175.6 52.2 176.1 52.1 176.6 51.9 177.2 51.8 177.7 51.6 178.2 51.4 178.7 51.3 179.2 51.1 179.8 50.9 180.3 50.7 180.8 50.5 181.3 50.4 181.9 50.2 182.4 50 182.9 49.8 183.4 49.6 183.9 49.4 184.5 49.1 185 48.9 185.5 48.7 186 48.5 186.6 48.3 187.1 48 187.6 47.8 188.1 47.6 188.6 47.3 189.2 47.1 189.7 46.9 190.2 46.6 190.7 46.4 191.2 46.1 191.8 45.8 192.3 45.6 192.8 45.3 193.3 45 193.9 44.8 194.4 44.5 194.9 44.2 195.4 43.9 195.9 43.6 196.5 43.4 197 43.1 197.5 42.8 198 42.5 198.6 42.2 199.1 41.9 199.6 41.5 200.1 41.2 200.6 40.9 201.2 40.6 201.7 40.3 202.2 39.9 202.7 39.6 203.2 39.3 203.2 39.3 203.8 39.5 204.3 39.7 204.8 39.9 205.3 40.2 205.9 40.4 206.4 40.6 206.9 40.8 207.4 41 207.9 41.3 208.5 41.5 209 41.7 209.5 41.9 210 42.2 210.6 42.4 211.1 42.6 211.6 42.8 212.1 43.1 212.6 43.3 213.2 43.5 213.7 43.7 214.2 43.9 214.7 44.2 215.3 44.4 215.8 44.6 216.3 44.8 216.8 45.1 217.3 45.3 217.9 45.5 218.4 45.7 218.9 46 219.4 46.2 219.9 46.4 220.5 46.6 221 46.8 221.5 47.1 222 47.3 222.6 47.5 223.1 47.7 223.6 48 224.1 48.2 224.6 48.4 225.2 48.6 225.7 48.8 226.2 49.1 226.7 49.3 227.3 49.5 227.8 49.7 228.3 50 228.8 50.2 229.3 50.4 229.9 50.6 230.4 50.9 230.9 51.1 231.4 51.3 232 51.5 232.5 51.7 233 52 233.5 52.2 234 52.4 234.6 52.6 235.1 52.9 235.6 53.1 236.1 53.3 236.7 53.5 237.2 53.7 237.7 54 238.2 54.2 238.7 54.4 239.3 54.6 239.8 54.9 240.3 55.1 240.8 55.3 241.3 55.5 241.9 55.8 242.4 56 242.9 56.2 243.4 56.4 244 56.6 244.5 56.9 245 57.1 245.5 57.3 246 57.5 246.6 57.8 247.1 58 247.6 58.2 248.1 58.4 248.7 58.6 249.2 58.9 249.7 59.1 250.2 59.3 250.7 59.5 251.3 59.8 251.8 60 252.3 60.2 252.8 60.4 253.3 60.7 253.9 60.9 254.4 61.1 254.9 61.3 255.4 61.5 256 61.8 256.5 62 257 62.2 257.5 62.4 258 62.7 258.6 62.9 259.1 63.1 259.6 63.3 260.1 63.5 260.7 63.8 261.2 64 261.7 64.2 262.2 64.4 262.7 64.7 263.3 64.9 263.8 65.1 264.3 65.3 264.8 65.6 265.4 65.8 265.9 66 266.4 65.7 266.9 65.3 267.4 65 268 64.7 268.5 64.3 269 64 269.5 63.7 270 63.3 270.6 63 271.1 62.7 271.6 62.3 272.1 62 272.7 61.7 273.2 61.3 273.7 61 274.2 60.7 274.7 60.3 275.3 60 275.8 59.7 276.3 59.3 276.8 59 277.4 58.7 277.9 58.3 278.4 58 278.9 57.7 279.4 57.3 280 57 280.5 56.7 281 56.3 281.5 56 282.1 55.7 282.6 55.3 283.1 55 283.6 54.7 284.1 54.3 284.7 54 285.2 53.7 285.7 53.3 286.2 53 286.8 52.7 287.3 52.3 287.8 52 288.3 51.7 288.8 51.3 289.4 51 289.9 50.7 290.4 50.3 290.9 50 291.4 49.7 292 49.3 292.5 49 293 48.7 293.5 48.3 294.1 48 294.6 47.7 295.1 47.3 295.6 47 296.1 46.7 296.7 46.3 297.2 46 297.7 45.7 298.2 45.3 298.8 45 299.3 44.7 299.8 44.3 300.3 44 300.8 43.7 301.4 43.3 301.9 43 302.4 42.7 302.9 42.3 303.5 42 304 41.7 304.5 41.3 305 41 305.5 40.6 306.1 40.3 306.6 40 307.1 39.6 307.6 39.3 308.1 39 308.7 38.6 309.2 38.3 309.7 38 310.2 37.6 310.8 37.3 311.3 37 311.8 36.6 312.3 36.3 312.8 36 313.4 35.6 313.9 35.3 314.4 35 314.9 34.6 315.5 34.3 316 34 316.5 33.6 317 33.3 317.5 33 318.1 32.6 318.6 32.3 319.1 32 319.6 31.6 320.1 31.3 320.7 31 321.2 30.6 321.7 30.3 322.2 30 322.8 29.6 323.3 29.3 323.8 29 324.3 28.6 324.8 28.3 325.4 28 325.9 27.6 326.4 27.3 326.9 27 327.5 26.6 328 26.3 328.5 26 328.5 26 328.8 26.3 329.2 26.6 329.5 26.9 329.9 27.1 330.2 27.4 330.6 27.7 330.9 28 331.3 28.3 331.6 28.6 332 28.9 332.3 29.1 332.7 29.4 333 29.7 333.4 30 333.7 30.2 334.1 30.5 334.4 30.8 334.8 31 335.1 31.3 335.5 31.5 335.8 31.8 336.2 32.1 336.5 32.3 336.9 32.6 337.2 32.8 337.5 33.1 337.9 33.3 338.2 33.6 338.6 33.8 338.9 34.1 339.3 34.3 339.6 34.5 340 34.8 340.3 35 340.7 35.2 341 35.5 341.4 35.7 341.7 35.9 342.1 36.2 342.4 36.4 342.8 36.6 343.1 36.8 343.5 37 343.8 37.3 344.2 37.5 344.5 37.7 344.9 37.9 345.2 38.1 345.5 38.3 345.9 38.5 346.2 38.7 346.6 38.9 346.9 39.1 347.3 39.3 347.6 39.5 348 39.7 348.3 39.9 348.7 40.1 349 40.3 349.4 40.5 349.7 40.7 350.1 40.8 350.4 41 350.8 41.2 351.1 41.4 351.5 41.5 351.8 41.7 352.2 41.9 352.5 42.1 352.9 42.2 353.2 42.4 353.6 42.6 353.9 42.7 354.2 42.9 354.6 43 354.9 43.2 355.3 43.4 355.6 43.5 356 43.7 356.3 43.8 356.7 44 357 44.1 357.4 44.3 357.7 44.4 358.1 44.5 358.4 44.7 358.8 44.8 359.1 44.9 359.5 45.1 359.8 45.2 360.2 45.3 360.5 45.5 360.9 45.6 361.2 45.7 361.6 45.8 361.9 46 362.2 46.1 362.6 46.2 362.9 46.3 363.3 46.4 363.6 46.5 364 46.6 364.3 46.7 364.7 46.9 365 47 365.4 47.1 365.7 47.2 366.1 47.3 366.4 47.4 366.8 47.4 367.1 47.5 367.5 47.6 367.8 47.7 368.2 47.8 368.5 47.9 368.9 48 369.2 48.1 369.6 48.1 369.9 48.2 370.2 48.3 370.6 48.4 370.9 48.4 371.3 48.5 371.6 48.6 372 48.6 372.3 48.7 372.7 48.8 373 48.8 373.4 48.9 373.7 48.9 374.1 49 374.4 49 374.8 49.1 375.1 49.1 375.5 49.2 375.8 49.2 376.2 49.3 376.5 49.3 376.9 49.4 377.2 49.4 377.6 49.4 377.9 49.5 378.3 49.5 378.6 49.5 378.9 49.6 379.3 49.6 379.6 49.6 380 49.6 380.3 49.7 380.7 49.7 381 49.7 381.4 49.7 381.7 49.7 382.1 49.8 382.4 49.8 382.8 49.8 383.1 49.8 383.5 49.8 383.8 49.8 384.2 49.8 384.5 49.8 384.9 49.8 385.2 49.8 385.6 49.8 385.9 49.8 386.3 49.8 386.6 49.7 386.9 49.7 387.3 49.7 387.6 49.7 388 49.7 388.3 49.7 388.7 49.6 389 49.6 389.4 49.6 389.7 49.6 390.1 49.5 390.4 49.5 390.8 49.5 391.1 49.4 391.5 49.4 391.8 49.4 392.2 49.3 392.5 49.3 392.9 49.2 393.2 49.2 393.6 49.1 393.9 49.1 394.3 49 394.6 49 395 48.9 395.3 48.9 395.6 48.8 396 48.7 396.3 48.7 396.7 48.6 397 48.5 397.4 48.5 397.7 48.4 398.1 48.3 398.4 48.2 398.8 48.2 399.1 48.1 399.5 48 399.8 47.9 400.2 47.8 400.5 47.8 400.9 47.7 401.2 47.6 401.6 47.5 401.9 47.4 402.3 47.3 402.6 47.2 403 47.1 403.3 47 403.6 46.9 404 46.8 404.3 46.7 404.7 46.6 405 46.5 405.4 46.4 405.7 46.3 406.1 46.1 406.4 46 406.8 45.9 407.1 45.8 407.5 45.7 407.8 45.5 408.2 45.4 408.5 45.3 408.9 45.1 409.2 45 409.6 44.9 409.9 44.7 410.3 44.6 410.6 44.5 411 44.3 411.3 44.2 411.7 44 412 43.9 412 46.8 navy fill=pink
line 72 46.8 418 46.8 thin
text 8 47.8 "BMD" bold navy size=7.6
text 8 38.8 "(kN·m)" size=6.4
text 152.6 58.6 "23.7" center size=7
text 78 11 "72.3" center size=7
text 265.9 69 "51.7" center size=7
text 203.2 30.3 "20.4" center size=7
text 384.2 52.8 "8" center size=7
text 328.5 17 "56.2" center size=7
text 412 34.9 "7.9" center size=7
text 89.7 36 "−" center bold size=8
text 152.7 48.6 "+" center bold size=8
text 260.9 52.7 "+" center bold size=8
text 330.3 34.5 "−" center bold size=8
:::

## Frame without Sway :: A beam ABC is fixed at A and C and is rigidly joined at B to a column BD, which is fixed at D. AB = 4 m carries a UDL of 24 kN/m, BC = 6 m carries 96 kN at its middle, and BD is 4 m high. The moment of inertia is I for AB and BD and 2I for BC. Analyse the frame by moment distribution and draw the BMD. [12 marks]

The ends A and C are fixed, so joint B cannot move sideways and there is no sway.

**Fixed end moments**

AB: 24 × 16/12 = 32 kN·m; BC: 96 × 6/8 = 72 kN·m; BD: 0

**Distribution factors at B**

| Member | Relative stiffness | DF |
|---|---|---|
| BA | I/4 = 0.25I | 0.3 |
| BD | I/4 = 0.25I | 0.3 |
| BC | 2I/6 = 0.333I | 0.4 |

**Moment distribution** (kN·m)

Only joint B has to be balanced, so one distribution gives the exact answer. The unbalanced moment is 32 − 72 = −40, so +40 is distributed.

| Step | AB | BA | BD | DB | BC | CB |
|---|---|---|---|---|---|---|
| Distribution factor | – | 0.3 | 0.3 | – | 0.4 | – |
| Fixed end moment | −32.0 | 32.0 | 0 | 0 | −72.0 | 72.0 |
| Balance |  | 12.0 | 12.0 |  | 16.0 |  |
| Carry-over | 6.0 |  |  | 6.0 |  | 8.0 |
| **Final moment** | **−26.0** | **44.0** | **12.0** | **6.0** | **−56.0** | **80.0** |

**Check at joint B:** 44 + 12 − 56 = 0

**Bending moments in the spans**

AB: R_{A} = 48 + (26 − 44)/4 = 43.5 kN; zero shear at 43.5/24 = 1.81 m; M = 43.5²/48 − 26 = **13.4 kN·m**

BC: at the middle, free moment 96 × 6/4 = 144; M = 144 − (56 + 80)/2 = **76 kN·m**

**Reactions**

R_{C} = 48 + (80 − 56)/6 = 52 kN; column BD carries 52.5 + 44 = 96.5 kN; horizontal force at D = (12 + 6)/4 = 4.5 kN

:::fig Frame with a column and its bending moment diagram (kN·m, on the tension side)
type: draw
size: 460 125.4
line 40 82 108 82 navy
line 108 82 210 82 navy
line 108 14 108 82 navy
line 40 70 40 94
hatch 40 70 33 70 33 94 40 94
line 210 70 210 94
hatch 210 70 217 70 217 94 210 94
line 96 14 120 14
hatch 96 14 96 7 120 7 120 14
poly 265 82 265 91.9 267.3 89.8 269.5 87.8 271.8 86 274.1 84.4 276.3 82.9 278.6 81.6 280.9 80.4 283.1 79.4 285.4 78.6 287.7 77.9 289.9 77.4 292.2 77.1 294.5 76.9 296.7 76.9 299 77.1 301.3 77.4 303.5 77.8 305.8 78.5 308.1 79.3 310.3 80.2 312.6 81.3 314.9 82.6 317.1 84.1 319.4 85.7 321.7 87.4 323.9 89.4 326.2 91.5 328.5 93.7 330.7 96.1 333 98.7 333 82 thin fill=pink
poly 333 82 333 103.3 336.4 99.9 339.8 96.6 343.2 93.2 346.6 89.9 350 86.6 353.4 83.2 356.8 79.9 360.2 76.5 363.6 73.2 367 69.8 370.4 66.5 373.8 63.2 377.2 59.8 380.6 56.5 384 53.1 387.4 57.1 390.8 61 394.2 65 397.6 68.9 401 72.9 404.4 76.8 407.8 80.8 411.2 84.7 414.6 88.7 418 92.6 421.4 96.6 424.8 100.5 428.2 104.5 431.6 108.4 435 112.4 435 82 thin fill=pink
poly 333 14 335.3 14 335.1 16.3 334.8 18.5 334.6 20.8 334.4 23.1 334.1 25.3 333.9 27.6 333.7 29.9 333.5 32.1 333.2 34.4 333 36.7 332.8 38.9 332.5 41.2 332.3 43.5 332.1 45.7 331.9 48 331.6 50.3 331.4 52.5 331.2 54.8 330.9 57.1 330.7 59.3 330.5 61.6 330.3 63.9 330 66.1 329.8 68.4 329.6 70.7 329.4 72.9 329.1 75.2 328.9 77.5 328.7 79.7 328.4 82 333 82 thin fill=pink
line 265 82 333 82 navy
line 333 82 435 82 navy
line 333 14 333 82 navy
line 265 70 265 94
hatch 265 70 258 70 258 94 265 94
line 435 70 435 94
hatch 435 70 442 70 442 94 435 94
line 321 14 345 14
hatch 321 14 321 7 345 7 345 14
poly 40 84 108 84 108 95 40 95 thin fill=blue
arrow 40 95 40 84 thin
arrow 53.6 95 53.6 84 thin
arrow 67.2 95 67.2 84 thin
arrow 80.8 95 80.8 84 thin
arrow 94.4 95 94.4 84 thin
arrow 108 95 108 84 thin
text 74 99 "24 kN/m" center size=7.2
arrow 159 108 159 84 red
text 159 111 "96 kN" center size=7.2
dim 84.2 14 84.2 82 "4 m"
dim 40 66.7 108 66.7 "4 m"
dim 108 66.7 159 66.7 "3 m"
dim 159 66.7 210 66.7 "3 m"
text 45 70.4 "A" center bold navy size=7.6
text 117 87.4 "B" center bold navy size=7.6
text 204 87.4 "C" center bold navy size=7.6
text 124 19.4 "D" center bold navy size=7.6
text 274 95.4 "26" center bold size=7.2
text 324 101.4 "44" center bold size=7.2
text 347 105.4 "56" center bold size=7.2
text 425 113.4 "80" center bold size=7.2
text 384 43.4 "76" center bold size=7.2
text 293.9 66.4 "13.4" center bold size=7.2
text 321 67.4 "12" center bold size=7.2
text 325 19.4 "6" center bold size=7.2
:::

## Frame with Sway :: A portal frame ABCD is fixed at A and D. The columns AB and CD are 4 m high with moment of inertia I. The beam BC is 6 m long with 1.5I and carries 90 kN at 2 m from B. Analyse it by the moment distribution method and draw the BMD. [14 marks]

The load is not at the centre, so the frame sways. The analysis has two parts: (1) sway prevented by a force at the beam level, and (2) sway only.

**Distribution factors:** k_{BA} = I/4 and k_{BC} = 1.5I/6 = I/4, so all the factors at B and C are 0.5.

**Part 1: non-sway analysis**

M_{FBC} = −Wab²/L² = −90 × 2 × 4²/6² = −80; M_{FCB} = +Wa²b/L² = 90 × 2² × 4/6² = +40 kN·m

| Step | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Distribution factor | – | 0.5 | 0.5 | 0.5 | 0.5 | – |
| Fixed end moment | 0 | 0 | −80.00 | 40.00 | 0 | 0 |
| Balance |  | 40.00 | 40.00 | −20.00 | −20.00 |  |
| Carry-over | 20.00 |  | −10.00 | 20.00 |  | −10.00 |
| Balance |  | 5.00 | 5.00 | −10.00 | −10.00 |  |
| Carry-over | 2.50 |  | −5.00 | 2.50 |  | −5.00 |
| Balance |  | 2.50 | 2.50 | −1.25 | −1.25 |  |
| Carry-over | 1.25 |  | −0.62 | 1.25 |  | −0.62 |
| Balance |  | 0.31 | 0.31 | −0.63 | −0.62 |  |
| Carry-over | 0.15 |  | −0.32 | 0.15 |  | −0.31 |
| Balance |  | 0.16 | 0.16 | −0.08 | −0.07 |  |
| Carry-over | 0.08 |  |  |  |  | −0.04 |
| **Final moment** | **23.98** | **47.97** | **−47.97** | **31.94** | **−31.94** | **−15.97** |

Horizontal force needed to stop the sway = (ΣM of column AB + ΣM of column CD)/4

= (23.98 + 47.97 − 31.94 − 15.97)/4 = **6.01 kN**

**Part 2: sway analysis**

Let the frame sway to the right. Both columns have the same height and I, so they get equal fixed end moments. Assume −10 kN·m at each column end.

| Step | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Distribution factor | – | 0.5 | 0.5 | 0.5 | 0.5 | – |
| Fixed end moment | −10.00 | −10.00 | 0 | 0 | −10.00 | −10.00 |
| Balance |  | 5.00 | 5.00 | 5.00 | 5.00 |  |
| Carry-over | 2.50 |  | 2.50 | 2.50 |  | 2.50 |
| Balance |  | −1.25 | −1.25 | −1.25 | −1.25 |  |
| Carry-over | −0.62 |  | −0.62 | −0.62 |  | −0.62 |
| Balance |  | 0.31 | 0.31 | 0.31 | 0.31 |  |
| Carry-over | 0.15 |  | 0.15 | 0.15 |  | 0.15 |
| Balance |  | −0.08 | −0.07 | −0.08 | −0.07 |  |
| Carry-over | −0.04 |  |  |  |  | −0.04 |
| **Final moment** | **−8.01** | **−6.02** | **6.02** | **6.01** | **−6.01** | **−8.01** |

Horizontal force = (−8.01 − 6.02 − 6.01 − 8.01)/4 = **−7.01 kN**

**Correction factor**

The real frame has no force at the beam level: 6.01 − 7.01c = 0, so c = **0.857**

**Final moments** = non-sway moments + 0.857 × sway moments

| End | AB | BA | BC | CB | CD | DC |
|---|---|---|---|---|---|---|
| Non-sway | 23.98 | 47.97 | −47.97 | 31.94 | −31.94 | −15.97 |
| 0.857 × sway | −6.86 | −5.16 | 5.16 | 5.15 | −5.15 | −6.86 |
| Final (kN·m) | **17.1** | **42.8** | **−42.8** | **37.1** | **−37.1** | **−22.8** |

With more cycles the values are 17.1, 42.9, 37.1 and 22.9 kN·m.

**Moment under the load:** free moment = 90 × 2 × 4/6 = 120; fixing moment there = 42.9 − (42.9 − 37.1)/3 = 41.0; M = **79 kN·m** (sagging)

**Horizontal reaction** at each base = (17.1 + 42.9)/4 = 15 kN, inwards

:::fig Frame with side sway and its bending moment diagram (kN·m, on the tension side)
type: draw
size: 460 139.8
line 70 26.8 70 98.8 navy
line 70 98.8 178 98.8 navy
line 178 98.8 178 26.8 navy
line 58 26.8 82 26.8
hatch 58 26.8 58 19.8 82 19.8 82 26.8
line 166 26.8 190 26.8
hatch 166 26.8 166 19.8 190 19.8 190 26.8
poly 300 26.8 306.2 26.8 305.5 29.2 304.7 31.6 304 34 303.3 36.4 302.6 38.8 301.9 41.2 301.1 43.6 300.4 46 299.7 48.4 299 50.8 298.3 53.2 297.5 55.6 296.8 58 296.1 60.4 295.4 62.8 294.7 65.2 293.9 67.6 293.2 70 292.5 72.4 291.8 74.8 291.1 77.2 290.3 79.6 289.6 82 288.9 84.4 288.2 86.8 287.5 89.2 286.7 91.6 286 94 285.3 96.4 284.6 98.8 300 98.8 thin fill=pink
poly 300 98.8 300 114.2 303.6 109.8 307.2 105.5 310.8 101.1 314.4 96.7 318 92.3 321.6 87.9 325.2 83.5 328.8 79.1 332.4 74.7 336 70.3 339.6 72.4 343.2 74.5 346.8 76.6 350.4 78.7 354 80.8 357.6 82.9 361.2 85 364.8 87.1 368.4 89.2 372 91.3 375.6 93.3 379.2 95.4 382.8 97.5 386.4 99.6 390 101.7 393.6 103.8 397.2 105.9 400.8 108 404.4 110.1 408 112.2 408 98.8 thin fill=pink
poly 408 98.8 421.4 98.8 420.7 96.4 419.9 94 419.2 91.6 418.5 89.2 417.8 86.8 417.1 84.4 416.3 82 415.6 79.6 414.9 77.2 414.2 74.8 413.5 72.4 412.7 70 412 67.6 411.3 65.2 410.6 62.8 409.9 60.4 409.1 58 408.4 55.6 407.7 53.2 407 50.8 406.3 48.4 405.5 46 404.8 43.6 404.1 41.2 403.4 38.8 402.7 36.4 401.9 34 401.2 31.6 400.5 29.2 399.8 26.8 408 26.8 thin fill=pink
line 300 26.8 300 98.8 navy
line 300 98.8 408 98.8 navy
line 408 98.8 408 26.8 navy
line 288 26.8 312 26.8
hatch 288 26.8 288 19.8 312 19.8 312 26.8
line 396 26.8 420 26.8
hatch 396 26.8 396 19.8 420 19.8 420 26.8
arrow 106 124.8 106 100.8 red
text 106 127.8 "90 kN" center size=7.2
text 77 60.2 "I" center size=7
text 140.2 88.2 "1.5I" center size=7
text 171 60.2 "I" center size=7
dim 46.6 26.8 46.6 98.8 "4 m"
dim 70 7 106 7 "2 m"
dim 106 7 178 7 "4 m"
text 61 30.2 "A" center bold navy size=7.6
text 62 102.2 "B" center bold navy size=7.6
text 186 102.2 "C" center bold navy size=7.6
text 187 30.2 "D" center bold navy size=7.6
text 276 100.2 "42.9" center bold size=7.2
text 434 102.2 "37.1" center bold size=7.2
text 336 60.2 "79" center bold size=7.2
text 320 32.2 "17.1" center bold size=7.2
text 387 32.2 "22.9" center bold size=7.2
:::

## Procedure and Comparison of Methods :: Write the steps of the moment distribution method for beams and for frames with sway. Give its advantages and compare it with the slope deflection method. [8 marks]

**Steps for beams and frames without sway**

1. Assume all joints are locked. Find the fixed end moments due to loads and settlement.
2. Find the stiffness of each member and the distribution factors at each joint.
3. Release one joint at a time (or all together). Find the **unbalanced moment** and distribute it with the opposite sign in the ratio of the distribution factors.
4. Carry over half of each distributed moment to the far end.
5. Repeat the balancing and carry-over until the moments become very small. Stop after a balance.
6. Add each column to get the final moments. At every joint their sum must be zero.
7. Find the shear forces, reactions and span moments, and draw the SFD and BMD.

**Extra steps for frames with sway**

1. Prevent the sway with an imaginary force and carry out a normal distribution. Find this force R from the column shears.
2. Remove the loads and give the frame an assumed sway. The column fixed end moments are in the ratio **I/L²** (fixed bases). Distribute them and find the corresponding force S.
3. Correction factor c = R/S (with sign). Final moment = non-sway moment + c × sway moment.

**When does a frame sway?** When the frame, the loading or the supports are not symmetrical, or when a horizontal load acts, and nothing holds the beam level.

**Short cuts**

- Use 3/4 of the stiffness for an end that is hinged; it needs no carry-over.
- For a symmetrical frame with symmetrical loads use half the stiffness for the middle beam and analyse only half the frame.
- An overhang has a known moment and zero stiffness.

**Advantages:** no simultaneous equations; only simple arithmetic; any accuracy can be reached; errors are corrected in later cycles; it is quick for beams and small frames by hand.

| Point | Slope deflection method | Moment distribution method |
|---|---|---|
| Unknowns | Rotations and translations of the joints | End moments found directly |
| Solution | Simultaneous equations | Successive approximation |
| Accuracy | Exact | As close as needed |
| Many joints | Many equations, difficult by hand | Longer table, but still simple |
| Sway | One more equation for each sway | A separate distribution for each sway |
| Computer use | Basis of the stiffness matrix method | Mainly a hand method |

Both are displacement methods and give the same result.
