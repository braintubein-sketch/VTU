---
code: 1BESC104A
subject: Building Science and Mechanics
scheme: VTU 2025 Scheme
module: 3
title: Force Systems
syllabus: Concept of idealisation, system of forces, principle of transmissibility of a force, resolution and composition of forces, law of parallelogram of forces, concurrent and non-concurrent coplanar force systems, moment of forces, couple, Varignon's theorem: numerical examples. (Text: Bansal, Beohar and Khan, Basic Civil Engineering and Engineering Mechanics; Kolhapure, Elements of Civil Engineering and Engineering Mechanics; Ref: Bhavikatti, Engineering Mechanics; Beer and Johnston, Mechanics for Engineers)
---

# 3.1 Introduction to Engineering Mechanics

**Mechanics** is the branch of physical science that deals with the **state of rest or motion of bodies under the action of forces**. **Engineering mechanics** applies these principles to solve engineering problems: finding the forces in the members of a roof truss, the reactions at the supports of a bridge, or the stability of a retaining wall.

:::fig Branches of engineering mechanics
type: layers
labelw: 110
Engineering mechanics | Mechanics of rigid bodies; Mechanics of deformable bodies; Mechanics of fluids | blue
Rigid bodies | Statics (bodies at rest); Dynamics (bodies in motion) | cream
Dynamics | Kinematics (motion without forces); Kinetics (motion with forces) | green
:::

This course deals with **statics**: bodies at rest (or moving with constant velocity) under forces in **equilibrium**.

## 3.1.1 Basic quantities and units

| Quantity | SI unit | Notes |
|---|---|---|
| Length | metre (m) | mm and km also used |
| Mass | kilogram (kg) | quantity of matter |
| Time | second (s) | |
| Force | newton (N) | 1 N = 1 kg·m/s²; also kN = 1000 N |
| Moment | newton metre (N·m) | also kN·m |
| Weight | newton | W = mg, g = 9.81 m/s² |

A **scalar** has magnitude only (mass, length, time, energy). A **vector** has magnitude **and direction** and adds by the parallelogram law (force, velocity, acceleration, moment).

## 3.1.2 Concept of idealisation

Real bodies and loads are complicated. To make analysis possible, engineers replace them by **simplified (idealised) models** that keep the important behaviour and ignore small effects.

- **Particle:** a body whose size is negligible compared with the distances involved; all forces act at a single point. Example: the earth moving round the sun; a small ring pulled by several strings.
- **Rigid body:** a body in which the distance between any two points **does not change** under load. Real bodies deform slightly, but for finding reactions and resultants the deformations are negligible. A beam, a truss or a ladder is treated as rigid in statics.
- **Deformable body:** a body whose deformation is considered (in strength of materials).
- **Continuum:** matter is assumed to be continuously distributed (no gaps between molecules), so properties vary smoothly from point to point.
- **Point (concentrated) load:** a load acting over a very small area is assumed to act at a point (a wheel on a rail, a column on a beam).
- **Supports and connections** are idealised as rollers, hinges and fixed supports (Module 4); **members** are idealised as lines (beams), and **cables** as perfectly flexible.

## 3.1.3 Force and its characteristics

A **force** is an external agent that changes or tends to change the state of rest or of uniform motion of a body. A force is completely specified by its four **characteristics**:

1. **Magnitude** (e.g. 50 kN).
2. **Direction** (the line of action: e.g. 30° to the horizontal).
3. **Sense** (which way along the line: away from or towards the point; shown by the arrowhead).
4. **Point of application** (where it acts on the body).

# 3.2 System of Forces

When two or more forces act on a body, they form a **system of forces**. Systems are classified by the arrangement of their lines of action.

:::fig Classification of force systems
type: cards
cols: 3
Coplanar | all forces lie in one plane | blue
Non-coplanar | forces lie in different planes (space forces) | grey
Collinear | all forces act along one line | cream
Concurrent | lines of action meet at one point | green
Parallel (like or unlike) | lines of action are parallel; same or opposite sense | lav
Non-concurrent, non-parallel | neither meet at one point nor are parallel (general system) | pink
:::

| System | Example |
|---|---|
| Coplanar collinear | Forces in a rope in a tug-of-war; forces along a single bar |
| Coplanar concurrent | Forces at a joint of a truss; strings tied to a ring; forces on a hook |
| Coplanar parallel | Loads and support reactions on a horizontal beam |
| Coplanar non-concurrent | Forces on a ladder resting against a wall; forces on a crane |
| Non-coplanar concurrent | Forces in the legs of a tripod; a transmission tower joint |
| Non-coplanar non-concurrent | Forces on a building in three dimensions |

# 3.3 Principle of Transmissibility of a Force

**Statement:** *The point of application of a force acting on a rigid body may be moved anywhere along its line of action without changing the external effect of the force on the body.*

For example, a block can be **pushed** by a force P at its back face or **pulled** by the same force P with a rope tied to its front face along the same line: the motion of the block (its external effect) is the same.

**Uses:** forces can be slid along their lines of action to a convenient point (for example to the intersection of lines of action when finding a resultant), and a force acting at any point on a line can be resolved there.

**Limitations:** the principle holds only for **rigid bodies** and for the **external effect**. The **internal effect** changes: pushing a bar puts it in compression, pulling it puts it in tension. It cannot be used when the deformation or the internal forces of the body are being studied.

# 3.4 Resolution of a Force

**Resolution** is the process of **splitting a single force into two or more components** that together have the same effect as the original force. It is the reverse of composition.

## 3.4.1 Rectangular components

A force F making an angle θ with the x-axis has

**F_{x} = F cos θ**  and  **F_{y} = F sin θ**

and conversely F = √(F_{x}^{2} + F_{y}^{2}), θ = tan^{−1}(F_{y}/F_{x}).

**Sign convention:** components to the right (+x) and upwards (+y) are positive; to the left and downwards are negative. Always find the quadrant of the force from the signs of its components.

:::fig Rectangular components of a force
type: draw
size: 100 52
arrow 25 8 74.15 42.41 red
arrow 25 8 74.15 8 blue
arrow 25 8 25 42.41 blue
line 74.15 42.41 74.15 8 cons
line 74.15 42.41 25 42.41 cons
arc 25 8 11 0 35 thin
text 38 11 "θ" size=7
text 46 31 "F" bold size=7
text 49.5 2.5 "Fx = F cos θ" center size=6.4
text 23 26 "Fy = F sin θ" right size=6.4
:::

:::note Example 1
Find the horizontal and vertical components of a force of 200 N acting at 30° above the horizontal, towards the right.
F_{x} = 200 cos 30° = **173.21 N** (→);  F_{y} = 200 sin 30° = **100 N** (↑).
:::

:::note Example 2 (block on an inclined plane)
A block weighing 1000 N rests on a plane inclined at 30° to the horizontal. Resolve the weight along and perpendicular to the plane.
The weight acts vertically down; the angle between the weight and the normal to the plane equals the angle of the plane (30°).
Component along the plane (down the slope) = W sin 30° = 1000 × 0.5 = **500 N**.
Component normal to the plane (into the plane) = W cos 30° = 1000 × 0.866 = **866.03 N**.
:::

## 3.4.2 Components along two oblique directions

A force F can be resolved along two directions making angles α and β with it (on either side). By the sine rule in the force triangle:

**F_{α} = F sin β / sin(α + β)**   and   **F_{β} = F sin α / sin(α + β)**

where F_{α} is the component along the direction at angle α.

:::note Example 3
Resolve a force of 100 N into two components along lines making 30° and 45° with it on either side.
α + β = 75°; sin 75° = 0.9659.
Component along the 30° line = 100 sin 45°/sin 75° = 70.71/0.9659 = **73.21 N**.
Component along the 45° line = 100 sin 30°/sin 75° = 50/0.9659 = **51.76 N**.
(The component closer to the force is the larger one.)
:::

# 3.5 Composition of Forces and the Resultant

**Composition** is the process of **combining** a system of forces into a single force, the **resultant**, which produces the **same effect** on the body as all the forces together. The force equal and opposite to the resultant (along the same line) is the **equilibrant**: it keeps the body in equilibrium.

## 3.5.1 Law of parallelogram of forces

**Statement:** *If two forces acting at a point are represented in magnitude and direction by the two adjacent sides of a parallelogram, their resultant is represented in magnitude and direction by the diagonal of the parallelogram passing through that point.*

For forces P and Q at an angle θ, with the resultant R making angle α with P:

**R = √(P^{2} + Q^{2} + 2PQ cos θ)**   and   **tan α = Q sin θ / (P + Q cos θ)**

**Derivation:** let OA = P and OB = Q with angle AOB = θ, and complete the parallelogram OACB. Drop CD perpendicular to OA produced. Then AC = Q, angle CAD = θ, so AD = Q cos θ and CD = Q sin θ. In the right triangle OCD: OC^{2} = (OA + AD)^{2} + CD^{2} = (P + Q cos θ)^{2} + (Q sin θ)^{2} = P^{2} + Q^{2} + 2PQ cos θ. Also tan α = CD/OD = Q sin θ/(P + Q cos θ).

**Special cases:** θ = 0 gives R = P + Q (forces in line, same sense); θ = 180° gives R = P − Q; θ = 90° gives R = √(P^{2} + Q^{2}); for two equal forces P at angle θ, R = 2P cos(θ/2), bisecting the angle.

:::fig Parallelogram of forces
type: draw
size: 120 60
arrow 10 8 80 8 navy
arrow 10 8 32.5 46.97 blue
line 80 8 102.5 46.97 cons
line 32.5 46.97 102.5 46.97 cons
arrow 10 8 102.5 46.97 red
arc 10 8 11 0 60 thin
arc 10 8 24 0 22.85 thin
text 18.5 17.5 "θ" size=7
text 36 11.5 "α" size=7
text 45 3 "P" bold size=7
text 16 32 "Q" bold size=7
text 60 34 "R" bold size=7
text 5 4 "O" bold size=6.4
text 82 4 "A" bold size=6.4
text 104 48 "C" bold size=6.4
text 28 50 "B" bold size=6.4
:::

**Triangle law of forces:** if two forces acting at a point are represented by two sides of a triangle taken in order, the resultant is represented by the third side taken in the opposite order. **Polygon law:** for more than two concurrent forces, draw the forces head to tail; the closing side from the start to the end of the polygon represents the resultant.

:::note Example 4
Two forces of 40 N and 60 N act at a point with an angle of 60° between them. Find the resultant.
R = √(40^{2} + 60^{2} + 2 × 40 × 60 × cos 60°) = √(1600 + 3600 + 2400) = √7600 = **87.18 N**
tan α = 60 sin 60°/(40 + 60 cos 60°) = 51.96/70 = 0.7423, so α = **36.59°** with the 40 N force.
:::

:::note Example 5
Two forces of 100 N and 150 N have a resultant of 200 N. Find the angle between them.
200^{2} = 100^{2} + 150^{2} + 2 × 100 × 150 cos θ ⇒ 40 000 = 32 500 + 30 000 cos θ
cos θ = 7500/30 000 = 0.25 ⇒ θ = **75.52°**
:::

:::note Example 6 (two equal forces)
Two equal forces P act at a point. Find the angle between them when the resultant is (a) equal to P (b) equal to √3 P.
R = 2P cos(θ/2).
(a) P = 2P cos(θ/2) ⇒ cos(θ/2) = 1/2 ⇒ θ/2 = 60° ⇒ θ = **120°**.
(b) √3 P = 2P cos(θ/2) ⇒ cos(θ/2) = √3/2 ⇒ θ/2 = 30° ⇒ θ = **60°**.
:::

# 3.6 Resultant of Coplanar Concurrent Forces

For any number of coplanar concurrent forces, use the **method of resolution**:

1. Resolve every force into x and y components (with signs).
2. Add them: **ΣF_{x}** and **ΣF_{y}**.
3. Resultant: **R = √((ΣF_{x})^{2} + (ΣF_{y})^{2})**.
4. Inclination: **θ = tan^{−1}(|ΣF_{y}|/|ΣF_{x}|)** with the x-axis; fix the quadrant from the signs of ΣF_{x} and ΣF_{y}.

:::fig Quadrant of the resultant from the signs of its components
type: cards
cols: 4
ΣFx +, ΣFy + | first quadrant: θ above +x | green
ΣFx −, ΣFy + | second quadrant: θ above −x | blue
ΣFx −, ΣFy − | third quadrant: θ below −x | cream
ΣFx +, ΣFy − | fourth quadrant: θ below +x | pink
:::

The resultant of a concurrent system passes through the **point of concurrency**.

:::note Example 7
Four coplanar forces act at a point: 50 N along +x (0°), 100 N at 45°, 150 N at 120° and 80 N at 210°, all angles measured anticlockwise from the +x axis. Find the resultant.

| Force (N) | Angle | F_{x} = F cos θ (N) | F_{y} = F sin θ (N) |
|---|---|---|---|
| 50 | 0° | 50.00 | 0.00 |
| 100 | 45° | 70.71 | 70.71 |
| 150 | 120° | −75.00 | 129.90 |
| 80 | 210° | −69.28 | −40.00 |
| **Sum** | | **−23.57** | **160.61** |

R = √(23.57^{2} + 160.61^{2}) = **162.33 N**
tan^{−1}(160.61/23.57) = 81.65°. ΣF_{x} is negative and ΣF_{y} positive: second quadrant. The resultant acts at **81.65° above the −x axis**, that is at **98.35°** from the +x axis.
:::

:::note Example 8 (forces on a hook)
Three forces act on a hook: 600 N horizontal (0°), 400 N at 60° and 300 N at 150° to the horizontal. Find the resultant.
ΣF_{x} = 600 + 400 cos 60° + 300 cos 150° = 600 + 200 − 259.81 = 540.19 N
ΣF_{y} = 0 + 400 sin 60° + 300 sin 150° = 346.41 + 150 = 496.41 N
R = √(540.19^{2} + 496.41^{2}) = **733.64 N**, θ = tan^{−1}(496.41/540.19) = **42.58°** above the horizontal (first quadrant).
:::

# 3.7 Moment of a Force

The **moment of a force** about a point is the **turning effect** of the force about that point. It equals the **product of the force and the perpendicular distance** from the point to the line of action of the force:

**M = F × d**

The point is the **moment centre** and d is the **moment arm**. Unit: N·m or kN·m.

- **Sign convention:** anticlockwise moments are taken as **positive** and clockwise moments as negative (any consistent convention may be used and must be stated).
- A force has **zero moment** about any point on its line of action (d = 0).
- **Examples:** opening a door (force at the handle, far from the hinges, needs less effort); a spanner turning a nut; a see-saw.
- The moment of a force about a point equals **twice the area of the triangle** formed by the point and the vector representing the force (geometrical meaning).

:::note Example 9 (spanner)
A force of 50 N is applied at the end of a spanner 0.3 m long at an angle of 60° to the spanner. Find the moment about the nut.
Perpendicular distance d = 0.3 sin 60° = 0.2598 m. M = 50 × 0.2598 = **12.99 N·m**.
(If the force were perpendicular to the spanner, M = 50 × 0.3 = 15 N·m, the maximum possible.)
:::

# 3.8 Couple

A **couple** is formed by **two equal, opposite and parallel forces** whose lines of action are separated by a distance (the **arm** of the couple, a). A couple produces **pure rotation** without translation.

**Moment of a couple = F × a**

:::fig A couple: equal, opposite, parallel forces
type: draw
size: 100 50
arrow 20 6 20 38 navy
arrow 80 38 80 6 navy
dim 20 44 80 44 "arm a"
text 23 22 "F" bold size=7
text 83 22 "F" bold size=7
text 50 22 "M = F × a" center bold size=6.6
:::

**Characteristics of a couple:**

1. The algebraic sum of the forces of a couple is **zero** (no resultant force).
2. The moment of a couple is the **same about every point** in its plane (it is a **free vector**).
3. A couple **cannot be balanced by a single force**; it can be balanced only by an equal and opposite couple.
4. Couples with the same moment and sense are **equivalent**, whatever the forces and arms (40 N with 0.5 m arm is equivalent to 20 N with 1 m arm).
5. Examples: turning a tap or a key, steering wheel, winding a clock, a tap-wrench cutting threads.

**Proof that the moment is the same about any point:** take the forces F (up) at A and F (down) at B with AB = a, and any point O at distance x from A on the line through A and B. Moment about O = F(x + a) − Fx = **Fa**, independent of x.

## 3.8.1 Resolution of a force into a force and a couple

A force F acting at a point A can be **moved to any other point B** if a **couple of moment F × d** is added, where d is the perpendicular distance between the original line of action and the new point. Apply two equal and opposite forces F at B (they cancel): the original force at A and the opposite force at B form a couple F·d, and a force F remains at B. This is used to transfer loads to the centre of a column or a footing.

:::note Example 10 (force-couple system)
A vertical force of 100 N acts at the free end A of a bracket. Replace it by a force and a couple at point B, 0.5 m horizontally from the line of the force.
Force at B: **100 N vertical** (same magnitude, direction and sense).
Couple: 100 × 0.5 = **50 N·m**, with the same turning sense that the 100 N force at A has about B.
:::

# 3.9 Varignon's Theorem (Principle of Moments)

**Statement:** *The algebraic sum of the moments of a system of coplanar forces about any point in their plane is equal to the moment of their resultant about the same point.*

**ΣM_{O} = R × d**

**Proof:** take the moment centre O as the origin of x-y axes, and let forces F_{1}, F_{2}, F_{3}, ... act at a common point A (x, y). The component F_{y} of a force has arm x about O (anticlockwise) and the component F_{x} has arm y (clockwise), so the moment of each force about O is x F_{y} − y F_{x}. Adding for all the forces:

ΣM_{O} = x ΣF_{y} − y ΣF_{x} = x R_{y} − y R_{x}

which is exactly the moment about O of the resultant R (components R_{x} = ΣF_{x}, R_{y} = ΣF_{y}) acting at A. For non-concurrent forces, combine the forces two at a time: slide two forces along their lines of action (transmissibility) to their point of intersection, apply the result above, and repeat until one resultant is left. Hence the theorem holds for any coplanar system.

**Uses:** (1) to find the moment of an inclined force easily from its components; (2) to **locate the line of action of the resultant** of a non-concurrent system: d = ΣM_{O}/R; (3) to find the centroid and centre of gravity (Module 5); (4) to find support reactions (Module 4).

:::note Example 11 (moment using components)
A force of 100 N acts at the point (3 m, 4 m) at 30° to the x-axis. Find its moment about the origin O.
F_{x} = 100 cos 30° = 86.60 N; F_{y} = 100 sin 30° = 50 N.
By Varignon's theorem: M_{O} = x F_{y} − y F_{x} = 3 × 50 − 4 × 86.60 = 150 − 346.41 = **−196.41 N·m**, that is **196.41 N·m clockwise**.
Check: the perpendicular distance from O to the line of action is |x sin 30° − y cos 30°| = |1.5 − 3.464| = 1.964 m, and 100 × 1.964 = 196.4 N·m.
:::

# 3.10 Resultant of Coplanar Non-Concurrent Forces

For a general coplanar system, the resultant has a **magnitude, direction and position**:

1. **ΣF_{x}** and **ΣF_{y}** as before; **R = √((ΣF_{x})^{2} + (ΣF_{y})^{2})**, θ = tan^{−1}(|ΣF_{y}|/|ΣF_{x}|) with the quadrant from the signs.
2. **ΣM_{O}**: the sum of the moments of all forces about a convenient point O.
3. **Position:** by Varignon's theorem, the perpendicular distance of R from O is **d = |ΣM_{O}|/R**, on the side that makes the moment of R about O have the same sense as ΣM_{O}. The **x-intercept** (where R cuts the x-axis through O) is **x = ΣM_{O}/ΣF_{y}** (with ΣM_{O} = x ΣF_{y} for a point on the x-axis).

**Special cases:** if R = 0 but ΣM_{O} ≠ 0, the system reduces to a **couple**; if R = 0 and ΣM_{O} = 0, the system is in **equilibrium**.

## 3.10.1 Parallel forces

For parallel forces (for example vertical loads on a beam), R = algebraic sum of the forces, and its position from a reference point is **x̄ = Σ(F x)/ΣF** (Varignon's theorem).

:::note Example 12 (parallel loads on a beam)
Vertical loads of 20 kN, 30 kN and 40 kN act downwards on a beam at 1 m, 3 m and 6 m from the left end A. Find the resultant and its position.
R = 20 + 30 + 40 = **90 kN** (downwards).
Moments about A: 20 × 1 + 30 × 3 + 40 × 6 = 20 + 90 + 240 = 350 kN·m (clockwise).
x̄ = 350/90 = **3.89 m from A**.
:::

:::note Example 13 (like and unlike parallel forces)
On a beam, 50 kN acts downwards at the left end O, 30 kN acts upwards at 2 m and 80 kN acts downwards at 5 m from O. Find the resultant.
Taking downward forces as positive: R = 50 − 30 + 80 = **100 kN downwards**.
Clockwise moments about O (downward loads to the right of O are clockwise): 50 × 0 − 30 × 2 + 80 × 5 = −60 + 400 = 340 kN·m.
x̄ = 340/100 = **3.4 m from O**.
:::

:::note Example 14 (forces along the sides of a square)
ABCD is a square plate of side 2 m (A at the origin, B at (2, 0), C at (2, 2), D at (0, 2)). Forces of 10 kN, 20 kN, 30 kN and 40 kN act along AB, BC, CD and DA respectively (in the sense of the letters). Find the magnitude, direction and position of the resultant.
Along AB: (+10, 0); BC: (0, +20); CD: (−30, 0); DA: (0, −40).
ΣF_{x} = 10 − 30 = −20 kN;  ΣF_{y} = 20 − 40 = −20 kN.
R = √(20^{2} + 20^{2}) = **28.28 kN**; both components negative, so R acts **45° below the −x axis** (towards the third quadrant, θ = 225° from +x).
Moments about A (anticlockwise positive): AB and DA pass through A (zero moment); BC: 20 × 2 = +40; CD: the 30 kN force acts towards −x along y = 2, moment = −y F_{x} = −2 × (−30) = +60. ΣM_{A} = **+100 kN·m (anticlockwise)**.
Perpendicular distance of R from A = 100/28.28 = **3.54 m**.
x-intercept on line AB: x = ΣM_{A}/ΣF_{y} = 100/(−20) = **−5 m**, that is, R cuts AB produced **5 m to the left of A**.
:::

:::fig Forces along the sides of the square plate (Example 14)
type: draw
size: 100 80
poly 30 15 70 15 70 55 30 55 thick fill=blue
arrow 35 9 65 9 navy
arrow 76 20 76 50 navy
arrow 65 61 35 61 navy
arrow 24 50 24 20 navy
text 50 3 "10 kN" center size=6.4
text 79 35 "20 kN" size=6.4
text 50 65 "30 kN" center size=6.4
text 21 35 "40 kN" right size=6.4
text 27 11 "A" bold size=6.4
text 71 11 "B" bold size=6.4
text 71 57 "C" bold size=6.4
text 27 57 "D" bold size=6.4
text 50 34 "2 m × 2 m" center size=6.4
:::

## 3.10.2 Practice problems (with answers)

:::panel
1. Find the components of a 500 N force at 210° from the +x axis. Answer: F_{x} = −433.0 N, F_{y} = −250 N.
2. Two forces of 30 N and 40 N act at right angles. Find the resultant. Answer: 50 N at 53.13° to the 30 N force.
3. The resultant of two forces P and 50 N at 90° is 130 N. Find P. Answer: 120 N.
4. Forces of 10, 20, 30 and 40 N act at 0°, 90°, 180° and 270° respectively. Find the resultant. Answer: 28.28 N at 225°.
5. A 200 N force acts at (2, 3) m along +y. Find its moment about the origin. Answer: 400 N·m anticlockwise.
6. Loads of 10, 20 and 30 kN act downwards at 2, 4 and 6 m from A on a beam. Find the position of the resultant. Answer: 60 kN at 4.67 m from A.
:::

# Quick Revision

:::panel
- Statics: bodies at rest under forces. Idealisations: particle, rigid body, continuum, point load, ideal supports.
- Force: magnitude, direction, sense, point of application. Systems: coplanar or not; collinear, concurrent, parallel, general.
- Transmissibility: a force may be moved along its line of action on a rigid body without changing its external effect (internal effect changes).
- Resolution: F_{x} = F cos θ, F_{y} = F sin θ. Oblique: F_{α} = F sin β/sin(α + β).
- Parallelogram law: R = √(P^{2} + Q^{2} + 2PQ cos θ), tan α = Q sin θ/(P + Q cos θ); equal forces R = 2P cos(θ/2).
- Concurrent system: R = √((ΣF_{x})^{2} + (ΣF_{y})^{2}); θ from tan^{−1}(|ΣF_{y}|/|ΣF_{x}|), quadrant from signs.
- Moment M = F × d (anticlockwise +). Couple: equal, opposite, parallel forces; moment F × a, same about every point; balanced only by a couple.
- A force at A = the same force at B + a couple F × d.
- Varignon: ΣM_{O} = R × d; M_{O} = x F_{y} − y F_{x}.
- Non-concurrent resultant: R from ΣF_{x}, ΣF_{y}; position d = |ΣM_{O}|/R; x-intercept = ΣM_{O}/ΣF_{y}. R = 0 with ΣM ≠ 0 gives a couple.
:::

# 3.11 Important Exam Questions

:::panel
1. Explain the concept of idealisation: particle, rigid body, continuum and point load.
2. Define force and state its characteristics. Classify force systems with examples and sketches.
3. State and explain the principle of transmissibility of forces. What are its limitations?
4. Explain resolution and composition of forces.
5. State and prove the parallelogram law of forces. Derive expressions for the magnitude and direction of the resultant.
6. Define moment of a force and couple. State the characteristics of a couple.
7. Show that a force acting at a point can be replaced by an equal force at another point and a couple.
8. State and prove Varignon's theorem. Give its applications.
9. Explain the method of finding the resultant of a coplanar non-concurrent force system.
10. Numerical: resultant of concurrent forces by the method of resolution; resultant of parallel loads on a beam; resultant of forces acting along the sides of a square or rectangle with its position.
:::
