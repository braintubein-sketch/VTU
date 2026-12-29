---
code: BCV301
subject: Strength of Materials
scheme: VTU 2022 Scheme
module: 5
title: Compound Stresses, Thin and Thick Cylinders
syllabus: State of stress at a point, general two-dimensional stress system, principal stresses and principal planes, Mohr's circle of stresses. Thin cylinders: hoop stress, longitudinal stress and change in volume. Thick cylinders subjected to internal and external pressure, Lame's equation, radial and hoop stress distribution. (Texts: B. C. Punmia, Strength of Materials; R. K. Bansal, A Textbook of Strength of Materials; B. S. Basavarajaiah and P. Mahadevappa, Strength of Materials)
---

# 5.1 State of Stress at a Point

A load on a body causes different stresses on different planes through the same point. The stresses on all the planes together are the **state of stress** at the point. In a thin plate or on a free surface there is no stress in the third direction. This is **plane stress** or the **two-dimensional (biaxial) stress system**: σ_{x}, σ_{y} and τ.

**Why it matters:** a brittle material breaks where the tensile stress is greatest and a ductile material yields where the shear stress is greatest. These planes are often inclined to the load.

## 5.1.1 Bar with an axial stress only

:::fig Bar with an axial pull and an inclined plane AC
type: draw
size: 460 90
poly 110 19.6 240 19.6 214 71.6 110 71.6 thin fill=blue
poly 246 19.6 350 19.6 350 71.6 220 71.6 thin fill=cream
arrow 110 45.6 70 45.6 red
arrow 350 45.6 390 45.6 red
text 66 43 "P" right size=8
text 394 43 "P" left size=8
line 214 11.6 214 79.6 hidden
arrow 227 45.6 262 63.1 blue
text 264 63 "σ_{n}" left size=8
arrow 227 45.6 240 20.1 navy
text 243 25 "σ_{t}" left size=8
text 222 7 "θ" center size=8
text 244 7 "C" center bold size=7.2
text 210 78 "A" center bold size=7.2
:::

A bar of the area A carries a pull P, so σ = P/A. A plane AC is inclined at θ to the cross-section. Its area is A/cos θ. Resolve P normal to the plane and along it:

Normal stress: σ_{n} = P cos θ/(A/cos θ) = **σ cos^{2}θ**

Tangential stress: σ_{t} = P sin θ/(A/cos θ) = σ sin θ cos θ = **(σ/2) sin 2θ**

The normal stress is greatest at θ = 0. The shear stress is greatest at **θ = 45°**, where it is **σ/2**. For this reason a ductile bar yields along lines at 45°.

:::note Example 1 (axial stress only)
A bar has an axial tensile stress of 60 N/mm^{2}. Find the stresses on a plane at 30° to the cross-section and the maximum shear stress.
σ_{n} = 60 cos^{2}30° = **45 N/mm^{2}** and σ_{t} = 30 sin 60° = **25.98 N/mm^{2}**.
τ_{max} = 60/2 = **30 N/mm^{2}** at 45°.
:::

# 5.2 General Two-Dimensional Stress System

:::fig Element and the wedge cut from it
type: draw
size: 460 140
poly 70 34 150 34 150 104 70 104 fill=blue
line 150 34 100 104 red
arrow 150 69 184 69 red
arrow 70 69 36 69 red
arrow 110 104 110 134 red
arrow 110 34 110 6 red
text 188 66 "σx" left size=8
text 32 66 "σx" right size=8
text 116 127 "σy" left size=8
text 116 9 "σy" left size=8
arrow 156 44 156 94 navy
arrow 64 94 64 44 navy
arrow 80 110 102 110 navy
arrow 140 28 118 28 navy
text 162 88 "τ" left size=8
poly 390 30 390 114 330 114 fill=cream
arrow 390 72 424 72 red
text 428 69 "σx" left size=8
arrow 360 114 360 136 red
text 366 130 "σy" left size=8
arrow 396 84 396 108 navy
text 402 95 "τ" left size=8
arrow 340 120 354 120 navy
text 334 122 "τ" right size=8
arrow 360 72 326 48 red
text 320 42 "σn" right size=8
arrow 346.5 80.5 332.5 100.5 navy
text 333 84 "σt" right size=8
earc 390 30 20 20 90 125
text 380 56 "θ" center size=8
text 397 24 "C" left bold size=8
text 397 114 "B" left bold size=8
text 322 112 "A" right bold size=8
:::

**Setting up**

Take unit thickness. Cut the element along the plane AC, which makes an angle θ with the plane BC on which σ_{x} acts. Then

BC = AC cos θ and AB = AC sin θ

The wedge ABC is in equilibrium. The forces on it are σ_{x}·BC and τ·BC on the face BC, σ_{y}·AB and τ·AB on the face AB, and σ_{n}·AC and σ_{t}·AC on the inclined face AC.

**Normal stress**

Resolve all forces along the normal to AC:

σ_{n}·AC = σ_{x}·BC cos θ + σ_{y}·AB sin θ + τ·BC sin θ + τ·AB cos θ

Divide by AC:

σ_{n} = σ_{x} cos^{2}θ + σ_{y} sin^{2}θ + 2τ sin θ cos θ

Use cos^{2}θ = (1 + cos 2θ)/2, sin^{2}θ = (1 − cos 2θ)/2 and 2 sin θ cos θ = sin 2θ:

**σ_{n} = (σ_{x} + σ_{y})/2 + [(σ_{x} − σ_{y})/2] cos 2θ + τ sin 2θ**

**Tangential stress**

Resolve all forces along AC:

σ_{t}·AC = σ_{x}·BC sin θ − σ_{y}·AB cos θ − τ·BC cos θ + τ·AB sin θ

σ_{t} = (σ_{x} − σ_{y}) sin θ cos θ − τ(cos^{2}θ − sin^{2}θ)

**σ_{t} = [(σ_{x} − σ_{y})/2] sin 2θ − τ cos 2θ**

**Resultant stress and obliquity**

σ_{r} = √(σ_{n}^{2} + σ_{t}^{2}), and its angle φ with the normal is given by tan φ = σ_{t}/σ_{n}.

**Special case**

If there is no shear stress (τ = 0), σ_{t} = [(σ_{x} − σ_{y})/2] sin 2θ. It is greatest at θ = 45° and equals (σ_{x} − σ_{y})/2. Compressive stresses are entered with a negative sign.

# 5.3 Principal Stresses and Principal Planes

**Definitions**

A **principal plane** is a plane on which there is no shear stress. The normal stress on it is a **principal stress**. One principal stress is the greatest normal stress at the point and the other is the least.

**Derivation**

On a plane at θ the tangential stress is σ_{t} = [(σ_{x} − σ_{y})/2] sin 2θ − τ cos 2θ. For a principal plane σ_{t} = 0:

**tan 2θ_{p} = 2τ/(σ_{x} − σ_{y})**

This has two solutions, θ_{p} and θ_{p} + 90°, so the principal planes are perpendicular. From this,

cos 2θ_{p} = ±[(σ_{x} − σ_{y})/2]/R and sin 2θ_{p} = ±τ/R, where R = √{[(σ_{x} − σ_{y})/2]^{2} + τ^{2}}

Put these in the expression for σ_{n}:

**σ_{1}, σ_{2} = (σ_{x} + σ_{y})/2 ± √{[(σ_{x} − σ_{y})/2]^{2} + τ^{2}}**

Maximum shear stress: **τ_{max} = (σ_{1} − σ_{2})/2 = R**, on planes at 45° to the principal planes.

**Special case: pure shear.** With σ_{x} = σ_{y} = 0 the principal stresses are +τ and −τ on planes at 45°. A brittle shaft in torsion (chalk, cast iron) breaks along a 45° spiral for this reason.

### Example 2: Two tensile stresses and a shear stress

**Question.** At a point σ_{x} = 100 N/mm² (tensile), σ_{y} = 40 N/mm² (tensile) and τ = 40 N/mm². Find the principal stresses, the principal planes, the maximum shear stress, and the stresses on a plane at 30° to the plane of σ_{x}.

**Solution.**

(σ_{x} + σ_{y})/2 = 70 and (σ_{x} − σ_{y})/2 = 30

R = √(30^{2} + 40^{2}) = 50

σ_{1} = 70 + 50 = **120 N/mm²** and σ_{2} = 70 − 50 = **20 N/mm²** (both tensile)

tan 2θ_{p} = 80/60 = 1.333, so 2θ_{p} = 53.13°

**θ_{p} = 26.57° and 116.57°**

τ_{max} = **50 N/mm²**, on planes at 26.57° + 45° = 71.57° and at 161.57°

**Plane at 30°**

σ_{n} = 70 + 30 cos 60° + 40 sin 60° = 70 + 15 + 34.64 = **119.64 N/mm²**

σ_{t} = 30 sin 60° − 40 cos 60° = 25.98 − 20 = **5.98 N/mm²**

σ_{r} = √(119.64^{2} + 5.98^{2}) = **119.79 N/mm²**

### Example 3: Tension, compression and shear

**Question.** At a point σ_{x} = 60 N/mm^{2} (tensile), σ_{y} = 40 N/mm^{2} (compressive) and τ = 30 N/mm^{2}. Find the principal stresses and planes, the maximum shear stress and the normal stress on a plane at 20°.

**Solution.** Compression is negative: σ_{y} = −40.

(σ_{x} + σ_{y})/2 = 10 and (σ_{x} − σ_{y})/2 = 50

R = √(50^{2} + 30^{2}) = 58.31

σ_{1} = 10 + 58.31 = **68.31 N/mm^{2} (tensile)** and σ_{2} = 10 − 58.31 = **−48.31 N/mm^{2} (compressive)**

tan 2θ_{p} = 30/50 = 0.6, so 2θ_{p} = 30.96° and **θ_{p} = 15.48° and 105.48°**

τ_{max} = **58.31 N/mm^{2}** at 15.48° + 45° = 60.48°

At θ = 20°: σ_{n} = 10 + 50 cos 40° + 30 sin 40° = 10 + 38.30 + 19.28 = **67.59 N/mm^{2}**

# 5.4 Mohr's Circle

### Example 4: Mohr's Circle

**Question.** Explain how Mohr's circle is drawn for a two-dimensional stress system. Use it to find the principal stresses, the principal planes and the maximum shear stress when σ_{x} = 90 N/mm² (tensile), σ_{y} = 30 N/mm² (compressive) and τ = 45 N/mm².

**Solution.**

Mohr's circle is a graph in which every point on the circle gives the normal stress (horizontal) and the shear stress (vertical) on one plane through the point.

**Construction**

1. Draw the axes σ (horizontal) and τ (vertical) to the same scale. Tension is plotted to the right.
2. Plot X(σ_{x}, τ) and Y(σ_{y}, −τ). Here X is (90, 45) and Y is (−30, −45).
3. Join XY. It cuts the σ axis at the centre C.
4. With centre C and radius CX, draw the circle. It cuts the σ axis at P (σ_{1}) and Q (σ_{2}).
5. Angle XCP = 2θ_{p}. For a plane at θ, turn CX through 2θ towards CP and read the coordinates of the new point.

:::fig Mohr's circle (drawn to scale)
type: draw
size: 460 172
circle 233 84 75 fill=blue
arrow 120 84 345 84 navy
arrow 203 2 203 168 navy
line 293 129 173 39 red
line 293 84 293 129 hidden
line 173 84 173 39 hidden
line 233 84 233 159 hidden
dot 293 129
dot 173 39
dot 233 84
dot 308 84
dot 158 84
text 298 131 "X (90, 45)" left size=7.5
text 168 31 "Y (−30, −45)" right size=7.5
text 233 74 "C (30)" left size=7.5
text 312 74 "P (105)" left size=7.5
text 154 74 "Q (−45)" right size=7.5
text 237 163 "τmax = 75" left size=7.5
text 258 89 "2θp" left size=7.5
text 349 81 "σ" left size=8.5
text 196 162 "τ" right size=8.5
text 200 75 "O" right size=7.5
:::

**Reading the circle**

Centre: OC = (σ_{x} + σ_{y})/2 = (90 − 30)/2 = 30

Radius: CX = √(60^{2} + 45^{2}) = 75

- Major principal stress σ_{1} = OP = 30 + 75 = **105 N/mm² (tensile)**
- Minor principal stress σ_{2} = OQ = 30 − 75 = **−45 N/mm² (compressive)**
- Maximum shear stress = radius = **75 N/mm²**
- tan 2θ_{p} = 45/60 = 0.75, so 2θ_{p} = 36.87° and **θ_{p} = 18.43°** (the other principal plane is at 108.43°)

The values agree with the formula σ_{1,2} = 30 ± 75.

| State of stress | Mohr's circle |
|---|---|
| Axial tension σ | Centre (σ/2, 0), radius σ/2; it passes through the origin |
| Pure shear τ | Centre at the origin, radius τ |
| Equal tension σ in both directions | A point; no shear stress on any plane |

# 5.5 Thin Cylinders

A cylinder is **thin** when its wall thickness t is less than about 1/10 to 1/20 of its internal diameter d. The stress may then be taken as uniform across the thickness, and the radial stress is neglected. Boilers, water pipes and gas cylinders are examples.

:::fig Two ways in which a thin cylinder can burst
type: draw
size: 460 116
arc 110 34 52 0 180
arc 110 34 44 0 180
line 58 34 66 34
line 154 34 162 34
arrow 110 40 110 70 thin
arrow 96 40 84 66 thin
arrow 124 40 136 66 thin
arrow 62 34 62 10 red
arrow 158 34 158 10 red
text 56 14 "σh" right size=8
text 166 14 "σh" left size=8
text 117 50 "p" center size=8
dim 66 20 154 20 "d"
text 110 94 "Cut along the length L" center size=7.5
poly 280 26 390 26 390 86 280 86 fill=blue
poly 280 26 390 26 390 32 280 32 fill=cream
poly 280 80 390 80 390 86 280 86 fill=cream
arrow 390 83 424 83 red
arrow 390 29 424 29 red
text 428 80 "σl" left size=8
text 428 26 "σl" left size=8
arrow 330 56 284 56 thin
arrow 330 68 284 68 thin
arrow 330 44 284 44 thin
text 338 53 "p" left size=8
text 335 94 "Cut across the length" center size=7.5
:::

**Hoop (circumferential) stress**

Cut the cylinder by a plane through its axis. Consider a length L.

Bursting force = pressure × projected area = p × d × L

Resisting force = stress × area of the two cut walls = σ_{h} × 2tL

For equilibrium σ_{h} × 2tL = pdL, so

**σ_{h} = pd/(2t)**

**Longitudinal stress**

Now cut the cylinder by a plane at right angles to its axis.

Bursting force on the closed end = p × πd^{2}/4

Resisting force = σ_{l} × πdt

For equilibrium σ_{l} × πdt = pπd^{2}/4, so

**σ_{l} = pd/(4t)**

**What the results show**

- The hoop stress is twice the longitudinal stress. A cylinder therefore tends to split along its length, and the longitudinal joint must be the stronger one.
- Both are principal stresses, so the maximum shear stress in the plane of the wall is (σ_{h} − σ_{l})/2 = **pd/(8t)**.
- With joint efficiencies, σ_{h} = pd/(2tη_{l}) and σ_{l} = pd/(4tη_{c}).

:::note Example 5 (thickness of a boiler shell)
A boiler of 1.2 m internal diameter carries steam at 1.5 N/mm^{2}. The safe tensile stress is 100 N/mm^{2} and the efficiency of the longitudinal joint is 80%. Find the thickness.
t = pd/(2ση_{l}) = 1.5 × 1200/(2 × 100 × 0.8) = 11.25 mm. Use **12 mm**.
The ratio d/t is 100, so the thin cylinder formula may be used.
:::

# 5.6 Changes in the Dimensions of a Thin Cylinder

### Example 6: Change in Volume of a Thin Cylinder

**Question.** Show that the volumetric strain of a thin cylinder is pd(5 − 4μ)/(4tE). A cylinder 2.5 m long, 800 mm in internal diameter and 12 mm thick carries a pressure of 2 N/mm². Find the maximum shear stress and the changes in diameter, length and volume. Take E = 200 GPa and μ = 0.3.

**Solution.**

**Derivation**

The wall carries σ_{h} = pd/(2t) and σ_{l} = pd/(4t), both tensile.

Hoop strain (also the strain of the diameter):

ε_{h} = δd/d = σ_{h}/E − μσ_{l}/E = [pd/(4tE)](2 − μ)

Longitudinal strain:

ε_{l} = δL/L = σ_{l}/E − μσ_{h}/E = [pd/(4tE)](1 − 2μ)

Volume V = πd^{2}L/4. Taking small changes, δV/V = 2(δd/d) + δL/L

δV/V = 2ε_{h} + ε_{l} = [pd/(4tE)](4 − 2μ + 1 − 2μ)

**δV/V = [pd/(4tE)](5 − 4μ)**

**Stresses in the given cylinder**

σ_{h} = 2 × 800/(2 × 12) = 66.67 N/mm² and σ_{l} = 33.33 N/mm²

τ_{max} = (66.67 − 33.33)/2 = **16.67 N/mm²**

**Changes in dimensions**

pd/(4tE) = 33.33/200 000 = 1.6667 × 10^{−4}

- ε_{h} = 1.6667 × 10^{−4} × (2 − 0.3) = 2.833 × 10^{−4}, so δd = 2.833 × 10^{−4} × 800 = **0.227 mm**
- ε_{l} = 1.6667 × 10^{−4} × (1 − 0.6) = 6.667 × 10^{−5}, so δL = 6.667 × 10^{−5} × 2500 = **0.167 mm**
- δV/V = 1.6667 × 10^{−4} × (5 − 1.2) = 6.333 × 10^{−4}

V = π(800)^{2}(2500)/4 = 1.2566 × 10^{9} mm³

δV = 6.333 × 10^{−4} × 1.2566 × 10^{9} = **795.9 × 10^{3} mm³**, an increase

# 5.7 Thick Cylinders: Lame's Equations

A cylinder is **thick** when its wall is thicker than about 1/10 to 1/20 of the internal diameter. The hoop stress then varies across the wall, and the radial stress cannot be neglected.

**Assumptions**

1. The material is homogeneous, isotropic and obeys Hooke's law.
2. Plane sections at right angles to the axis remain plane, so the longitudinal strain is the same at every radius.
3. E and μ are the same in tension and compression.

**Derivation**

:::fig Thin ring of radius r and thickness dr
type: draw
size: 460 116
arc 140 16 88 0 180
arc 140 16 36 0 180
arc 140 16 58 0 180 red
arc 140 16 68 0 180 red
line 52 16 104 16
line 176 16 228 16
arrow 140 20 172 65 thin
text 162 36 "r" left size=8
arrow 262 58 210 58
text 266 55 "Ring of thickness dr" left size=7.5
arrow 140 104 140 86 red
text 146 107 "p + dp" left size=8
arrow 140 60 140 73 red
text 134 62 "p" right size=8
arrow 77 16 77 2 red
arrow 203 16 203 2 red
text 71 3 "σh" right size=8
text 209 3 "σh" left size=8
:::

Let p be the radial pressure (compressive) at radius r and p + dp at radius r + dr. Let σ_{h} be the hoop tension. For half of the ring, of unit length:

Bursting force − outside force = resisting force

p(2r) − (p + dp) 2(r + dr) = σ_{h} × 2dr

Neglecting the product dp·dr and dividing by 2dr:

σ_{h} = −p − r(dp/dr)   … (1)

The longitudinal strain is constant: ε_{l} = [σ_{l} − μ(σ_{h} − p)]/E. As σ_{l}, μ and E are constant, σ_{h} − p must also be constant. Call it 2a:

σ_{h} = p + 2a   … (2)

From (1) and (2): p + 2a = −p − r(dp/dr), so

dp/(p + a) = −2 dr/r

Integrating: log(p + a) = −2 log r + log b, so p + a = b/r^{2}

**Radial stress: p = b/r^{2} − a** (compressive)

**Hoop stress: σ_{h} = b/r^{2} + a** (tensile)

**Finding a and b**

The constants come from the pressures at the two surfaces. For internal pressure p_{i} at r_{i} and no pressure at r_{o}:

a = p_{i}r_{i}^{2}/(r_{o}^{2} − r_{i}^{2}) and b = p_{i}r_{i}^{2}r_{o}^{2}/(r_{o}^{2} − r_{i}^{2})

The hoop stress is greatest at the inner surface: σ_{h,max} = p_{i}(r_{o}^{2} + r_{i}^{2})/(r_{o}^{2} − r_{i}^{2}).

| Thin cylinder | Thick cylinder |
|---|---|
| d/t is more than about 20 | d/t is less than about 20 |
| Hoop stress is taken as uniform | Hoop stress varies, greatest at the inner surface |
| Radial stress is neglected | Radial stress varies from p_{i} to p_{o} |
| Formulas pd/(2t) and pd/(4t) | Lame's equations |
| Boilers, pipes, gas cylinders | Hydraulic presses, gun barrels |

## 5.7.1 Internal and external pressure together

With p = p_{i} at r_{i} and p = p_{o} at r_{o}, the two equations b/r_{i}^{2} − a = p_{i} and b/r_{o}^{2} − a = p_{o} give

**b = (p_{i} − p_{o}) r_{i}^{2}r_{o}^{2}/(r_{o}^{2} − r_{i}^{2})**

**a = (p_{i}r_{i}^{2} − p_{o}r_{o}^{2})/(r_{o}^{2} − r_{i}^{2})**

If only an external pressure acts (p_{i} = 0), both constants are negative and the hoop stress is compressive everywhere. Its greatest value, 2p_{o}r_{o}^{2}/(r_{o}^{2} − r_{i}^{2}), is again at the **inner** surface.

# 5.8 Problems on Thick Cylinders

### Example 7: Problem on a Thick Cylinder

**Question.** A thick cylinder of 200 mm internal and 300 mm external diameter carries an internal pressure of 40 N/mm². Find the hoop stress at the inner, middle and outer surfaces and sketch the variation of the hoop and radial stresses across the wall.

**Solution.**

**Lame's constants**

Radial stress p = b/r^{2} − a and hoop stress σ_{h} = b/r^{2} + a, with r_{i} = 100 mm and r_{o} = 150 mm.

At r = 100: p = 40, so b/10 000 − a = 40   … (1)

At r = 150: p = 0, so b/22 500 − a = 0   … (2)

(1) − (2): b(1/10 000 − 1/22 500) = 40, so b × 5.5556 × 10^{−5} = 40

**b = 720 000** and a = 720 000/22 500 = **32**

**Stresses across the wall**

| Radius r (mm) | b/r² | Hoop stress b/r² + 32 (tensile) | Radial stress b/r² − 32 (compressive) |
|---|---|---|---|
| 100 (inner) | 72.00 | **104.00 N/mm²** | 40.00 N/mm² |
| 125 (middle) | 46.08 | **78.08 N/mm²** | 14.08 N/mm² |
| 150 (outer) | 32.00 | **64.00 N/mm²** | 0 |

:::fig Variation of the stresses across the wall
type: draw
size: 460 146
arrow 130 24 385 24 navy
arrow 130 24 130 142 navy
line 350 24 350 100 hidden
line 240 24 240 110 hidden
pline 130 128 138.8 125.2 147.6 122.6 156.4 120.1 165.2 117.7 174 115.5 182.8 113.4 191.6 111.4 200.4 109.5 209.2 107.7 218 106 226.8 104.4 235.6 102.8 244.4 101.4 253.2 99.9 262 98.6 270.8 97.3 279.6 96.1 288.4 94.9 297.2 93.8 306 92.7 314.8 91.7 323.6 90.7 332.4 89.8 341.2 88.9 350 88 red
pline 130 64 138.8 61.2 147.6 58.6 156.4 56.1 165.2 53.7 174 51.5 182.8 49.4 191.6 47.4 200.4 45.5 209.2 43.7 218 42 226.8 40.4 235.6 38.8 244.4 37.4 253.2 35.9 262 34.6 270.8 33.3 279.6 32.1 288.4 30.9 297.2 29.8 306 28.7 314.8 27.7 323.6 26.7 332.4 25.8 341.2 24.9 350 24 blue
dot 130 128
dot 240 102.1
dot 350 88
dot 130 64
dot 240 38.1
text 124 126 "104" right size=7.5
text 124 62 "40" right size=7.5
text 244 105 "78.08" left size=7.5
text 356 86 "64" left size=7.5
text 244 41 "14.08" left size=7.5
text 176 126 "Hoop stress (tensile)" left size=7.5
text 262 50 "Radial stress (compressive)" left size=7.5
text 130 12 "r = 100" center size=7.5
text 240 12 "r = 125" center size=7.5
text 350 12 "r = 150" center size=7.5
text 392 20 "mm" left size=7.5
text 136 138 "N/mm²" left size=7
:::

**Conclusion**

The maximum hoop stress is **104 N/mm² at the inner surface** and the minimum is **64 N/mm² at the outer surface**. The difference between the hoop stress and the radial pressure is the same at every radius (2a = 64), which is a quick check of the working.

### Example 8: Internal and external pressure

**Question.** A thick cylinder of 200 mm internal and 400 mm external diameter has an internal pressure of 60 N/mm^{2} and an external pressure of 20 N/mm^{2}. Find the hoop stresses at the two surfaces.

:::fig Variation of the stresses across the wall (N/mm²)
type: draw
size: 460 127.6
arrow 130 19.6 385 19.6 navy
arrow 130 19.6 130 121.6 navy
pline 130.0 89.6 138.8 83.6 147.6 78.2 156.4 73.4 165.2 69.1 174.0 65.2 182.8 61.6 191.6 58.4 200.4 55.5 209.2 52.9 218.0 50.4 226.8 48.2 235.6 46.1 244.4 44.2 253.2 42.5 262.0 40.8 270.8 39.3 279.6 37.9 288.4 36.6 297.2 35.4 306.0 34.3 314.8 33.2 323.6 32.2 332.4 31.3 341.2 30.4 350.0 29.6 red
pline 130.0 109.6 138.8 103.6 147.6 98.2 156.4 93.4 165.2 89.1 174.0 85.2 182.8 81.6 191.6 78.4 200.4 75.5 209.2 72.9 218.0 70.4 226.8 68.2 235.6 66.1 244.4 64.2 253.2 62.5 262.0 60.9 270.8 59.3 279.6 57.9 288.4 56.6 297.2 55.4 306.0 54.3 314.8 53.2 323.6 52.2 332.4 51.3 341.2 50.4 350.0 49.6 blue
line 350 19.6 350 55.6 hidden
text 125 107 "60" right size=7.4
text 125 87 "46.67" right size=7.4
text 355 48 "20" left size=7.4
text 355 27 "6.67" left size=7.4
text 185 93 "Radial stress (compressive)" left size=7.4
text 150 29 "Hoop stress (tensile)" left size=7.4
text 130 7 "r = 100" center size=7.4
text 350 7 "r = 200" center size=7.4
text 390 17 "mm" left size=7.4
:::

**Solution.** r_{i} = 100 mm and r_{o} = 200 mm.

b/10 000 − a = 60 and b/40 000 − a = 20

Subtract: b(1/10 000 − 1/40 000) = 40, so 7.5 × 10^{−5} b = 40 and **b = 533 333**

a = 533 333/40 000 − 20 = 13.33 − 20 = **−6.67**

Inner surface: σ_{h} = 53.33 − 6.67 = **46.67 N/mm^{2} (tensile)**

Outer surface: σ_{h} = 13.33 − 6.67 = **6.67 N/mm^{2} (tensile)**

:::note Example 9 (thickness of a thick cylinder)
A cylinder of 160 mm internal diameter carries 30 N/mm^{2}. The hoop stress must not exceed 80 N/mm^{2}. Find the thickness.
At r = 80 mm: b/6400 − a = 30 and b/6400 + a = 80, so a = 25 and b = 55 × 6400 = 352 000.
At the outer surface the pressure is zero: b/r_{o}^{2} = a, so r_{o}^{2} = 352 000/25 = 14 080 and r_{o} = 118.7 mm.
Thickness = 118.7 − 80 = **38.7 mm**, say 40 mm.
:::

:::note Common mistakes in this module
Entering a compressive stress without its negative sign.
Mixing θ and 2θ. An angle θ in the body is 2θ in Mohr's circle.
Giving only one principal plane. The second is at θ_{p} + 90°.
Taking half the difference of σ_{x} and σ_{y} as the maximum shear stress when τ is not zero.
Using the radius in place of the diameter in pd/(2t).
Taking the longitudinal stress as the larger one. The hoop stress is twice as large.
Mixing the signs of Lame's equations: p = b/r^{2} − a and σ_{h} = b/r^{2} + a.
Using diameters in Lame's equations. They need radii.
:::

# 5.9 Practice (with answers)

:::panel
1. **σ_{1} = 90 and σ_{2} = 30 N/mm^{2}. Find the maximum shear stress.** 30 N/mm^{2}.
2. **A bar has an axial stress of 100 N/mm^{2}. Find σ_{n} at 45°.** 50 N/mm^{2}.
3. **In pure shear τ = 40 N/mm^{2}. Find the principal stresses.** +40 and −40 N/mm^{2}.
4. **σ_{x} = 80, σ_{y} = 20 and τ = 40 N/mm^{2}. Find the principal stresses.** 50 ± 50: 100 and 0 N/mm^{2}.
5. **What is the shear stress on a principal plane?** Zero.
6. **A pipe of 500 mm diameter and 10 mm thickness carries 2 N/mm^{2}. Find the hoop and longitudinal stresses.** 50 and 25 N/mm^{2}.
7. **Find the volumetric strain of this pipe if E = 200 GPa and μ = 0.3.** pd(5 − 4μ)/(4tE) = 4.75 × 10^{−4}.
8. **Where is the hoop stress of a thick cylinder greatest?** At the inner surface.
9. **In a thick cylinder a = 20 and b = 500 000. Find the hoop stress at r = 100 mm.** 50 + 20 = 70 N/mm^{2}.
:::

# Quick Revision

:::panel
- σ_{n} = (σ_{x} + σ_{y})/2 + [(σ_{x} − σ_{y})/2] cos 2θ + τ sin 2θ and σ_{t} = [(σ_{x} − σ_{y})/2] sin 2θ − τ cos 2θ.
- σ_{1,2} = (σ_{x} + σ_{y})/2 ± R, R = √{[(σ_{x} − σ_{y})/2]^{2} + τ^{2}}, tan 2θ_{p} = 2τ/(σ_{x} − σ_{y}).
- τ_{max} = R = (σ_{1} − σ_{2})/2, on planes at 45° to the principal planes.
- Mohr's circle: centre ((σ_{x} + σ_{y})/2, 0) and radius R.
- Thin cylinder: σ_{h} = pd/(2t), σ_{l} = pd/(4t), τ_{max} = pd/(8t).
- δd/d = [pd/(4tE)](2 − μ), δL/L = [pd/(4tE)](1 − 2μ), δV/V = [pd/(4tE)](5 − 4μ).
- Thick cylinder (Lame): p = b/r^{2} − a (radial, compressive) and σ_{h} = b/r^{2} + a (hoop, tensile).
- Internal pressure only: σ_{h,max} = p_{i}(r_{o}^{2} + r_{i}^{2})/(r_{o}^{2} − r_{i}^{2}) at the inner surface.
:::

# 5.10 Important Exam Questions

:::panel
1. Derive the normal and tangential stresses on an inclined plane of a general two-dimensional stress system.
2. Define principal plane and principal stress. Derive the expressions for the principal stresses and the maximum shear stress.
3. Find the principal stresses, the principal planes and the maximum shear stress for given σ_{x}, σ_{y} and τ.
4. Explain the construction of Mohr's circle and use it to find the principal stresses.
5. Derive the hoop stress and the longitudinal stress of a thin cylinder.
6. Derive the volumetric strain of a thin cylinder. Find the changes in diameter, length and volume for given data.
7. State the assumptions of Lame's theory and derive Lame's equations.
8. Find and sketch the hoop and radial stresses across the wall of a thick cylinder.
9. Find the hoop stresses of a thick cylinder with internal and external pressure.
10. Find the thickness of a thick cylinder for a given pressure and safe stress.
:::
