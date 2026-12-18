---
code: 1BESC104A
subject: Building Science and Mechanics
scheme: VTU 2025 Scheme
module: 4
title: Equilibrium and Support Reactions
syllabus: Free body diagram, equations of equilibrium, Lami's theorem, equilibrium of coplanar concurrent and non-concurrent force systems: numerical examples. Types of loadings, beams and supports, concept of statically determinate and indeterminate structures (definitions with examples only), support reactions: numerical examples on statically determinate beams. (Text: Bansal, Beohar and Khan, Basic Civil Engineering and Engineering Mechanics; Kolhapure, Elements of Civil Engineering and Engineering Mechanics; Ref: Bhavikatti, Engineering Mechanics; Hibbeler, Engineering Mechanics: Statics)
---

# 4.1 Equilibrium

A body is in **equilibrium** when it remains **at rest** (or moves with constant velocity) under the forces acting on it. This happens when the forces have **no resultant force and no resultant moment**: they neither push the body along nor turn it.

The **equilibrant** of a system of forces is the single force that, added to the system, keeps the body in equilibrium. It is **equal in magnitude, opposite in sense and collinear with the resultant**.

## 4.1.1 Equations (conditions) of equilibrium

For a body acted on by a **coplanar** system of forces:

**ΣF_{x} = 0,  ΣF_{y} = 0,  ΣM = 0**

- ΣF_{x} = 0 and ΣF_{y} = 0 ensure there is **no resultant force** (no translation).
- ΣM = 0 about **any** point ensures there is **no resultant couple** (no rotation).
- A coplanar system therefore gives **three independent equations**: at most **three unknowns** can be found by statics alone.

| Force system | Conditions of equilibrium | Unknowns that can be found |
|---|---|---|
| Collinear | ΣF = 0 | 1 |
| Concurrent | ΣF_{x} = 0, ΣF_{y} = 0 (moments are automatically zero about the point of concurrency) | 2 |
| Parallel | ΣF = 0, ΣM = 0 | 2 |
| Non-concurrent (general) | ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0 | 3 |

**Useful facts:**

- If **two forces** keep a body in equilibrium, they must be **equal, opposite and collinear** (a two-force member, such as a link or a strut, carries force only along its length).
- If **three non-parallel forces** keep a body in equilibrium, they must be **concurrent** (meet at one point) and **coplanar**. This lets us find the direction of an unknown reaction.
- Choosing the moment centre at the point where **two unknown forces meet** removes them from the moment equation and gives the third unknown directly.

# 4.2 Free Body Diagram

A **free body diagram (FBD)** is a sketch of a body (or part of a body) **isolated from its surroundings**, showing **all the external forces acting on it**: applied loads, weight, and the **reactions** that the removed supports and contacting bodies exert on it.

**Steps to draw an FBD:**

1. Decide which body (or joint, or part) is to be studied and draw it separately, free of its supports and neighbours.
2. Show its **weight** acting vertically down through its centre of gravity.
3. Show all **applied loads** with their magnitudes and directions.
4. At every point where the body touched a support or another body, show the **reaction** that was removed: at a **smooth surface** the reaction is **normal** to the surface; a **string or cable** pulls **along** itself (tension, away from the body); a **roller** gives a reaction perpendicular to its rolling surface; a **hinge** gives a force in any direction (shown by two components); a **fixed support** gives two force components and a moment.
5. Mark the known dimensions and angles, and choose the x-y axes.

**Common mistakes:** forgetting the weight; drawing forces that the body exerts on others instead of those acting on it; putting a reaction parallel to a smooth surface (there is no friction force on a smooth surface).

:::fig Sphere resting on a smooth inclined plane, held by a horizontal string: space diagram and free body diagram
type: draw
size: 195 75
line 5 8 85 54.19 thick
line 5 8 90 8 thin
circle 49 47.26 12 thick fill=blue
line 49 47.26 88 47.26 navy
line 88 30 88 66 thick
text 14 10.5 "30°" size=6.2
text 68 49 "string" size=6.2
text 20 66 "Space diagram" bold size=6.6
circle 140 40 12 thin fill=blue
arrow 140 40 140 14 red
arrow 140 40 170 40 red
arrow 157 10.56 146 29.61 red
text 142 18 "W" bold size=7
text 165 43 "T" bold size=7
text 158 16 "R (normal to plane)" size=6.2
text 128 66 "Free body diagram" bold size=6.6
:::

# 4.3 Lami's Theorem

**Statement:** *If three coplanar concurrent forces acting at a point are in equilibrium, each force is proportional to the sine of the angle between the other two forces.*

**P/sin α = Q/sin β = R/sin γ**

where α is the angle between Q and R (opposite P), β the angle between P and R (opposite Q) and γ the angle between P and Q (opposite R), all measured between the forces drawn **away from** (or all towards) the point.

**Proof:** since the three forces are in equilibrium, they form a closed triangle when drawn head to tail (triangle law). The interior angles of this triangle are (180° − α), (180° − β) and (180° − γ), and each side is opposite the angle that is the supplement of the angle between the other two forces. By the sine rule, P/sin(180° − α) = Q/sin(180° − β) = R/sin(180° − γ), and since sin(180° − x) = sin x, P/sin α = Q/sin β = R/sin γ.

**Conditions for use:** exactly **three** forces, **coplanar** and **concurrent**, in **equilibrium**. Draw all three forces pointing away from the point (or all towards it) when measuring the angles.

:::fig Lami's theorem: three concurrent forces in equilibrium
type: draw
size: 100 70
arrow 50 32 50 64 navy
arrow 50 32 24.02 17 navy
arrow 50 32 75.98 17 navy
arc 50 32 9 210 330 thin
arc 50 32 9 90 210 thin
arc 50 32 9 330 360 thin
arc 50 32 9 0 90 thin
text 53 60 "P" bold size=7
text 19 17 "Q" bold size=7
text 78 17 "R" bold size=7
text 50 18.5 "α" center size=7
text 38.5 37 "γ" size=7
text 58 37 "β" size=7
text 50 2 "P/sin α = Q/sin β = R/sin γ" center bold size=6.4
:::

:::note Example 1 (weight hung by two strings)
A weight of 1000 N hangs from two strings. One string makes 30° and the other 45° with the horizontal, on opposite sides. Find the tensions.
At the knot, the three forces are T_{1} (at 30° on the left), T_{2} (at 45° on the right) and W = 1000 N (down).
Angle between T_{2} and W = 90° + 45° = 135°; between T_{1} and W = 90° + 30° = 120°; between T_{1} and T_{2} = 180° − 30° − 45° = 105°.
By Lami's theorem: T_{1}/sin 135° = T_{2}/sin 120° = 1000/sin 105°.
T_{1} = 1000 × 0.7071/0.9659 = **732.05 N**;  T_{2} = 1000 × 0.8660/0.9659 = **896.58 N**.
Check (ΣF_{x} = 0): T_{1} cos 30° = 633.97 N and T_{2} cos 45° = 633.97 N.
:::

:::note Example 2 (sphere on a smooth inclined plane)
A sphere weighing 200 N rests on a smooth plane inclined at 30° to the horizontal and is kept from rolling down by a horizontal string attached to its centre (figure above). Find the tension in the string and the reaction of the plane.
Forces: W = 200 N (down), T (horizontal, towards the higher side) and R (normal to the plane, at 30° to the vertical).
ΣF_{y} = 0: R cos 30° = 200 ⇒ R = 200/0.866 = **230.94 N**.
ΣF_{x} = 0: T = R sin 30° = 230.94 × 0.5 = **115.47 N** (= W tan 30°).
(By Lami's theorem: angles W-to-T = 90°, T-to-R = 90° + 30° = 120°, R-to-W = 150°; T/sin 150° = R/sin 90° = 200/sin 120° gives the same answers.)
:::

# 4.4 Equilibrium of Coplanar Concurrent Forces

For a particle or joint in equilibrium under concurrent forces, use **ΣF_{x} = 0** and **ΣF_{y} = 0** (or Lami's theorem if there are exactly three forces). Two unknowns can be found.

:::note Example 3 (two cylinders in a channel)
Two identical smooth cylinders, each of weight 100 N and radius 100 mm, rest in a horizontal channel 360 mm wide. The lower cylinder touches the bottom and the left wall; the upper one touches the right wall. Find the reactions at all contact points.
Geometry: distance between centres = 100 + 100 = 200 mm; horizontal distance between centres = 360 − 100 − 100 = 160 mm, so the line of centres makes θ with the horizontal where cos θ = 160/200 = 0.8 and sin θ = 0.6 (θ = 36.87°).
**Upper cylinder** (forces: W = 100 N down, wall reaction R_{1} horizontal to the left, contact force P along the line of centres, up and to the right):
ΣF_{y} = 0: P sin θ = 100 ⇒ P = 100/0.6 = **166.67 N**.
ΣF_{x} = 0: R_{1} = P cos θ = 166.67 × 0.8 = **133.33 N**.
**Lower cylinder** (forces: W = 100 N down, P = 166.67 N down and to the left from the upper cylinder, bottom reaction R_{3} up, left-wall reaction R_{2} to the right):
ΣF_{y} = 0: R_{3} = 100 + P sin θ = 100 + 100 = **200 N** (the bottom carries both weights).
ΣF_{x} = 0: R_{2} = P cos θ = **133.33 N** (equal and opposite to R_{1}, as expected for the whole system).
:::

# 4.5 Equilibrium of Coplanar Non-Concurrent Forces

For a rigid body under a general coplanar system, use all three equations **ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0**. Three unknowns can be found. Take moments about a point through which as many unknowns as possible pass.

:::note Example 4 (ladder)
A uniform ladder 5 m long and weighing 200 N rests against a smooth vertical wall at B and on a smooth floor at A, making 60° with the floor. It is kept from slipping by a horizontal rope tied at A to the wall. Find the reactions and the tension in the rope.
Forces on the ladder: W = 200 N at its mid-point; R_{A} (floor, vertical); R_{B} (wall, horizontal, away from the wall); rope tension T at A (horizontal, towards the wall).
ΣF_{y} = 0: R_{A} = **200 N**.
ΣM_{A} = 0: R_{B} × (5 sin 60°) = 200 × (2.5 cos 60°) ⇒ R_{B} × 4.330 = 250 ⇒ R_{B} = **57.74 N**.
ΣF_{x} = 0: T = R_{B} = **57.74 N**.
:::

:::note Example 5 (beam held by a cable)
A horizontal beam AB, 4 m long and of negligible weight, is hinged to a wall at A and held by a cable from B to a point C on the wall 3 m vertically above A. It carries 6 kN at its mid-point and 4 kN at B. Find the tension in the cable and the reaction at the hinge.
Cable BC: horizontal 4 m, vertical 3 m, length 5 m, so sin θ = 0.6 and cos θ = 0.8 (θ = angle with the beam).
ΣM_{A} = 0: (T sin θ) × 4 = 6 × 2 + 4 × 4 = 28 ⇒ T = 28/(0.6 × 4) = **11.67 kN**.
ΣF_{x} = 0: H_{A} = T cos θ = 11.67 × 0.8 = **9.33 kN** (the beam pushes against the wall).
ΣF_{y} = 0: V_{A} = 10 − T sin θ = 10 − 7 = **3 kN** (upwards).
Hinge reaction R_{A} = √(9.33^{2} + 3^{2}) = **9.80 kN** at tan^{−1}(3/9.33) = 17.8° to the beam.
:::

# 4.6 Types of Loading

:::fig Types of loads on beams
type: draw
size: 185 45
line 5 15 50 15 thick
arrow 27.5 36 27.5 16 red
text 30 30 "W" bold size=7
text 27.5 4 "Point load" center bold size=6.4
line 65 15 115 15 thick
line 65 27 115 27 thin
arrow 67 27 67 16 red
arrow 75 27 75 16 red
arrow 83 27 83 16 red
arrow 91 27 91 16 red
arrow 99 27 99 16 red
arrow 107 27 107 16 red
arrow 114 27 114 16 red
text 90 31 "w per metre" center size=6.4
text 90 4 "Uniformly distributed load" center bold size=6.4
line 130 15 178 15 thick
line 130 16 178 36 thin
line 178 16 178 36 thin
arrow 142 21 142 16 red
arrow 154 26 154 16 red
arrow 166 31 166 16 red
arrow 177 35.5 177 16 red
text 154 4 "Uniformly varying load" center bold size=6.4
:::

- **Point (concentrated) load:** a load acting over a very small length, assumed to act at a point (a column on a beam, a wheel load). Unit: N or kN.
- **Uniformly distributed load (UDL):** a load spread evenly along the length, with intensity **w per unit length** (kN/m): the self-weight of a beam, a wall resting on a beam, a slab load. For calculating reactions, a UDL is replaced by its **resultant w × L acting at the middle of the loaded length**.
- **Uniformly varying load (UVL):** the intensity changes linearly along the length, for example from zero at one end to w at the other (**triangular load**): water or earth pressure on a wall, the load of a sloping heap. Its resultant is the **area of the load diagram, ½ w L**, acting at the **centroid of the triangle**, that is at **L/3 from the larger end** (2L/3 from the zero end). A trapezoidal load can be split into a UDL and a triangle.
- **Couple (moment) load:** a moment applied at a point of the beam, for example by a bracket carrying an eccentric load.
- **Inclined load:** a point load at an angle to the beam; resolve it into components along and perpendicular to the beam.

# 4.7 Types of Supports and Beams

## 4.7.1 Supports

A **support** holds a structure in place and provides **reactions** that balance the loads.

:::fig Idealised supports and their reactions
type: draw
size: 150 55
poly 20 32 14 22 26 22 thick fill=cream
circle 16 19.5 2.5 thin
circle 24 19.5 2.5 thin
line 9 17 31 17 thick
arrow 20 3 20 15 red
text 22 8 "R" bold size=6.6
text 20 48 "Roller" center bold size=6.4
text 20 42 "1 reaction (normal)" center size=5.8
poly 70 32 64 22 76 22 thick fill=cream
line 59 22 81 22 thick
hatch 59 22 81 22 81 18 59 18
arrow 70 6 70 20 red
arrow 52 26 66 26 red
text 72 10 "V" bold size=6.6
text 54 29 "H" bold size=6.6
text 70 48 "Hinged (pinned)" center bold size=6.4
text 70 42 "2 reactions (H, V)" center size=5.8
poly 106 8 111 8 111 36 106 36 thin fill=grey
hatch 106 8 111 8 111 36 106 36
poly 111 19 140 19 140 25 111 25 thick fill=blue
arrow 121 4 121 17 red
arrow 128 31 114 31 red
earc 116 22 6 8 120 240 red
text 123 8 "V" bold size=6.6
text 130 33 "H" bold size=6.6
text 99 29 "M" bold size=6.6
text 123 48 "Fixed" center bold size=6.4
text 123 42 "3 reactions (H, V, M)" center size=5.8
:::

| Support | What it prevents | Reactions | Unknowns |
|---|---|---|---|
| Simple support (knife edge) | Movement perpendicular to the supporting surface | One force, normal to the surface | 1 |
| Roller support | Movement perpendicular to the rolling surface; allows sliding and rotation | One force, normal to the rolling surface | 1 |
| Hinged (pinned) support | Movement in any direction; allows rotation | Force in any direction: components H and V | 2 |
| Fixed (built-in) support | Movement in any direction and rotation | H, V and a moment M | 3 |

A beam with a **hinge at one end and a roller at the other** can expand freely with temperature, and the hinge provides the horizontal reaction for inclined loads.

## 4.7.2 Types of beams

:::fig Types of beams by their supports
type: cards
cols: 3
Simply supported | supported at both ends (hinge and roller); 3 reactions | blue
Cantilever | fixed at one end, free at the other; 3 reactions | cream
Overhanging | one or both ends project beyond the supports; 3 reactions | green
Propped cantilever | fixed at one end, simply supported at the other; 4 reactions | lav
Fixed (built-in) | fixed at both ends; 6 reactions | pink
Continuous | more than two supports; more than 3 reactions | grey
:::

# 4.8 Statically Determinate and Indeterminate Structures

A structure is **statically determinate** when **all its support reactions (and internal forces) can be found from the equations of equilibrium alone**. For a beam loaded in its plane there are **three** equations (ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0), so a stable beam with **three** unknown reactions is determinate.

A structure is **statically indeterminate** when the number of unknown reactions is **more than the number of equilibrium equations**; extra equations from the deformation (compatibility) of the structure are needed. The **degree of static indeterminacy** = number of unknown reactions − number of equilibrium equations.

| Beam | Unknown reactions | Equations | Classification |
|---|---|---|---|
| Simply supported (hinge + roller) | 2 + 1 = 3 | 3 | Determinate |
| Cantilever (one fixed end) | 3 | 3 | Determinate |
| Overhanging (hinge + roller) | 3 | 3 | Determinate |
| Propped cantilever (fixed + roller) | 3 + 1 = 4 | 3 | Indeterminate, degree 1 |
| Fixed beam (both ends fixed) | 3 + 3 = 6 | 3 | Indeterminate, degree 3 |
| Continuous beam on three supports (hinge + 2 rollers) | 2 + 1 + 1 = 4 | 3 | Indeterminate, degree 1 |

Indeterminate structures are common in practice (RCC frames and continuous slabs are highly indeterminate): they are stiffer and have spare strength, but their analysis needs methods beyond statics. In this course, reactions are found only for **determinate** beams.

# 4.9 Support Reactions of Statically Determinate Beams

**Procedure:**

1. Draw the **FBD** of the beam: replace each support by its reactions (unknown directions assumed; a negative answer means the reaction acts the other way).
2. Replace each **UDL by its resultant** (w × loaded length at its middle) and each **UVL by its resultant** (½ w L at L/3 from the larger end). Resolve inclined loads into components.
3. Apply **ΣM = 0 about one support** to find the reaction at the other support.
4. Apply **ΣF_{y} = 0** to find the remaining vertical reaction, and **ΣF_{x} = 0** for the horizontal reaction at the hinge.
5. **Check:** take moments about the other support; the result must again be zero.

:::note Example 6 (point load)
A simply supported beam AB of span 6 m carries a point load of 30 kN at 2 m from A. Find the reactions.
ΣM_{A} = 0: R_{B} × 6 = 30 × 2 ⇒ R_{B} = **10 kN**.
ΣF_{y} = 0: R_{A} = 30 − 10 = **20 kN**.
Check, ΣM_{B}: R_{A} × 6 = 30 × 4 ⇒ R_{A} = 20 kN. The support nearer the load carries more of it.
:::

:::note Example 7 (UDL and point load)
A simply supported beam AB of span 8 m carries a UDL of 10 kN/m over its whole length and a point load of 20 kN at 6 m from A. Find the reactions.
UDL resultant = 10 × 8 = 80 kN at 4 m from A.
ΣM_{A} = 0: R_{B} × 8 = 80 × 4 + 20 × 6 = 320 + 120 = 440 ⇒ R_{B} = **55 kN**.
ΣF_{y} = 0: R_{A} = 80 + 20 − 55 = **45 kN**.
:::

:::note Example 8 (overhanging beam)
A beam ABC is supported at A and B, 6 m apart, and overhangs 2 m beyond B to C. It carries a UDL of 5 kN/m over AB and a point load of 10 kN at C. Find the reactions.
UDL resultant = 5 × 6 = 30 kN at 3 m from A.
ΣM_{A} = 0: R_{B} × 6 = 30 × 3 + 10 × 8 = 90 + 80 = 170 ⇒ R_{B} = **28.33 kN**.
ΣF_{y} = 0: R_{A} = 30 + 10 − 28.33 = **11.67 kN**.
(The load on the overhang reduces R_{A}; a large enough overhang load would make R_{A} negative, that is, A would have to hold the beam down.)
:::

:::fig Overhanging beam of Example 8
type: draw
size: 170 48
line 10 22 150 22 thick
poly 10 22 6 15 14 15 thick fill=cream
line 3 15 17 15 thick
poly 115 22 111 15 119 15 thick fill=cream
circle 112.5 13.5 1.5 thin
circle 117.5 13.5 1.5 thin
line 108 12 122 12 thick
line 10 30 115 30 thin
arrow 20 30 20 23 red
arrow 35 30 35 23 red
arrow 50 30 50 23 red
arrow 65 30 65 23 red
arrow 80 30 80 23 red
arrow 95 30 95 23 red
arrow 110 30 110 23 red
arrow 150 40 150 23 red
text 62.5 33 "5 kN/m" center size=6.4
text 152 36 "10 kN" size=6.4
dim 10 5 115 5 "6 m"
dim 115 5 150 5 "2 m"
text 8 25 "A" bold size=6.4
text 116 25 "B" bold size=6.4
text 151 25 "C" bold size=6.4
:::

:::note Example 9 (inclined load)
A beam AB of span 5 m is hinged at A and on rollers at B. A load of 20 kN acts at 2 m from A, inclined at 60° to the beam. Find the reactions.
Vertical component = 20 sin 60° = 17.32 kN; horizontal component = 20 cos 60° = 10 kN.
ΣM_{A} = 0: R_{B} × 5 = 17.32 × 2 ⇒ R_{B} = **6.93 kN** (vertical, since B is on rollers).
ΣF_{y} = 0: V_{A} = 17.32 − 6.93 = **10.39 kN**.
ΣF_{x} = 0: H_{A} = **10 kN** (opposite to the horizontal component of the load; only the hinge can resist it).
R_{A} = √(10.39^{2} + 10^{2}) = **14.42 kN**, inclined at tan^{−1}(10.39/10) = **46.1°** to the beam.
:::

:::note Example 10 (cantilever)
A cantilever AB, 3 m long, is fixed at A. It carries a UDL of 4 kN/m over 2 m from the fixed end and a point load of 6 kN at the free end B. Find the reactions at the fixed end.
UDL resultant = 4 × 2 = 8 kN at 1 m from A.
ΣF_{y} = 0: V_{A} = 8 + 6 = **14 kN** (upwards).
ΣM_{A} = 0: the loads give a clockwise moment 8 × 1 + 6 × 3 = 26 kN·m, so the fixing moment is **M_{A} = 26 kN·m anticlockwise**.
H_{A} = 0 (no horizontal loads).
:::

:::note Example 11 (uniformly varying load)
A simply supported beam AB of span 6 m carries a load that varies uniformly from zero at A to 12 kN/m at B. Find the reactions.
Total load = ½ × 6 × 12 = 36 kN, acting at 2/3 of the span from A (1/3 from the larger end B): 4 m from A.
ΣM_{A} = 0: R_{B} × 6 = 36 × 4 ⇒ R_{B} = **24 kN**.
ΣF_{y} = 0: R_{A} = 36 − 24 = **12 kN**.
:::

:::note Example 12 (couple on a beam)
A simply supported beam AB of span 6 m is loaded only by a clockwise couple of 18 kN·m applied at 2 m from A. Find the reactions.
ΣM_{A} = 0 (anticlockwise positive): R_{B} × 6 − 18 = 0 ⇒ R_{B} = **3 kN upwards**.
ΣF_{y} = 0: R_{A} + R_{B} = 0 ⇒ R_{A} = −3 kN, that is **3 kN downwards**.
The two reactions form an anticlockwise couple of 3 × 6 = 18 kN·m that balances the applied couple. The answer does not depend on where the couple is applied.
:::

:::note Example 13 (combined loading)
A beam AB of span 10 m is hinged at A and on rollers at B. It carries a point load of 20 kN at 2 m from A, a UDL of 10 kN/m from 4 m to 8 m from A, and a load of 30 kN at 9 m from A inclined at 45° to the beam. Find the reactions.
UDL resultant = 10 × 4 = 40 kN at 6 m from A. Inclined load: vertical = horizontal = 30 × 0.7071 = 21.21 kN.
ΣM_{A} = 0: R_{B} × 10 = 20 × 2 + 40 × 6 + 21.21 × 9 = 40 + 240 + 190.92 = 470.92 ⇒ R_{B} = **47.09 kN**.
ΣF_{y} = 0: V_{A} = 20 + 40 + 21.21 − 47.09 = **34.12 kN**.
ΣF_{x} = 0: H_{A} = **21.21 kN**.
R_{A} = √(34.12^{2} + 21.21^{2}) = **40.18 kN** at tan^{−1}(34.12/21.21) = **58.1°** to the beam.
:::

:::note Example 14 (trapezoidal load)
A simply supported beam AB of span 6 m carries a load varying uniformly from 10 kN/m at A to 20 kN/m at B. Find the reactions.
Split the trapezoidal load into a UDL of 10 kN/m over the whole span and a triangular load rising from 0 at A to 10 kN/m at B.
UDL: 10 × 6 = 60 kN at 3 m from A. Triangle: ½ × 6 × 10 = 30 kN at 2/3 × 6 = 4 m from A.
ΣM_{A} = 0: R_{B} × 6 = 60 × 3 + 30 × 4 = 180 + 120 = 300 ⇒ R_{B} = **50 kN**.
ΣF_{y} = 0: R_{A} = 60 + 30 − 50 = **40 kN** (the heavier end B carries more).
:::

:::note Example 15 (beam overhanging both supports, using symmetry)
A beam ABCD, 6 m long, rests on supports B and C, 4 m apart, with overhangs AB = CD = 1 m. It carries 10 kN at A, 20 kN at the middle of BC, 10 kN at D and a UDL of 5 kN/m over its whole length. Find the reactions.
Total load = 10 + 20 + 10 + 5 × 6 = 70 kN. The loading and supports are symmetrical about the middle of BC, so the reactions are equal: R_{B} = R_{C} = 70/2 = **35 kN**.
Check, ΣM_{B} = 0 (taking B as the origin, clockwise positive): −10 × 1 + 20 × 2 + 10 × 5 + 30 × 2 − R_{C} × 4 = −10 + 40 + 50 + 60 − 140 = 0. (The UDL resultant of 30 kN acts at the middle of the beam, 2 m from B.)
:::

## 4.9.1 Practice problems (with answers)

:::panel
1. A simply supported beam of 5 m span carries 10 kN at 1 m and 20 kN at 3 m from A. Answer: R_{A} = 16 kN, R_{B} = 14 kN.
2. A simply supported beam of 6 m span carries a UDL of 8 kN/m over 3 m from A. Answer: R_{A} = 18 kN, R_{B} = 6 kN.
3. A cantilever 2 m long carries a UDL of 5 kN/m over its full length and 10 kN at the free end. Answer: V = 20 kN, M = 30 kN·m.
4. A beam of 4 m span supported at the ends overhangs 1 m at the right and carries 12 kN at the tip of the overhang only. Answer: R_{A} = −3 kN (downwards), R_{B} = 15 kN.
5. Two strings at 60° and 30° to the horizontal hold a 500 N weight. Answer: 433.0 N and 250 N.
:::

# Quick Revision

:::panel
- Equilibrium: ΣF_{x} = 0, ΣF_{y} = 0, ΣM = 0 (three equations, three unknowns). Concurrent: two equations.
- Equilibrant = equal, opposite and collinear to the resultant. Two forces in equilibrium: equal, opposite, collinear. Three non-parallel forces in equilibrium: concurrent.
- FBD: isolate the body; show weight, loads and all reactions (smooth surface: normal; string: tension along it; roller: normal; hinge: H and V; fixed: H, V, M).
- Lami: P/sin α = Q/sin β = R/sin γ, for exactly three coplanar concurrent forces in equilibrium (angle opposite each force between the other two).
- Loads: point; UDL w kN/m (resultant wL at the middle); UVL triangular (½wL at L/3 from the larger end); couple; inclined (resolve).
- Supports: roller 1, hinge 2, fixed 3 reactions. Beams: simply supported, cantilever, overhanging (determinate); propped cantilever, fixed, continuous (indeterminate).
- Degree of indeterminacy = unknown reactions − 3 (propped cantilever 1, fixed beam 3, continuous on 3 supports 1).
- Reactions: moments about one support give the other reaction; ΣF_{y} gives the second; check with moments about the other support.
:::

# 4.10 Important Exam Questions

:::panel
1. State the conditions of equilibrium for coplanar concurrent and non-concurrent force systems. Define equilibrant.
2. What is a free body diagram? Explain the steps in drawing one with an example.
3. State and prove Lami's theorem. Mention its limitations.
4. Explain the types of loads acting on beams with sketches.
5. Explain the types of supports and the reactions developed at each, with sketches.
6. Explain the types of beams with neat sketches.
7. Define statically determinate and indeterminate structures with examples. What is the degree of indeterminacy?
8. Numerical: tensions in strings by Lami's theorem; reactions of a sphere on an inclined plane; cylinders in a channel; a ladder against a wall; a beam held by a cable.
9. Numerical: reactions of simply supported, overhanging and cantilever beams carrying point loads, UDL, UVL, inclined loads and couples.
:::
