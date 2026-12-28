---
code: BCV402
subject: Fluid Mechanics and Hydraulics
scheme: VTU 2022 Scheme
module: 4
title: Open Channel Hydraulics
syllabus: Open channel hydraulics - classification of flow, most economical channel sections - rectangular, triangular, trapezoidal, circular, uniform flow, specific energy - rectangular channels, non-uniform flow, hydraulic jump - equation and applications, GVF equation - types.
---

# 4.1 Open Channel Flow

In an **open channel** a liquid flows with a **free surface**, which is at the pressure of the atmosphere. The flow is caused by **gravity**, that is by the slope of the bed. Rivers, canals, drains, and sewers that are not full are open channels.

| Point | Open channel flow | Pipe flow |
|---|---|---|
| Free surface | Yes | No, the pipe runs full |
| Cause of flow | Gravity (slope of the bed) | Difference of pressure |
| Pressure at the surface | Atmosphere | Above or below the atmosphere |
| Hydraulic gradient line | The water surface | The level in piezometers |
| Area of flow | Changes with the depth | Fixed by the pipe |
| Shape | Rectangular, trapezoidal, circular, any other | Mostly circular |
| Roughness | Changes with the depth, earth to concrete | Depends on the material of the pipe |

**Types of channels:** natural (river) and artificial (canal); **prismatic** (same section and slope everywhere) and non-prismatic; rigid (concrete) and mobile boundary (sand); exponential (rectangle, triangle, parabola) and others.

## 4.1.1 Geometric elements of a channel section

:::fig Sections of open channels
type: draw
size: 460 128
poly 20 39.6 110 39.6 110 89.6 20 89.6 thin fill=blue
pline 20.0 107.6 20.0 39.6 110.0 39.6 110.0 107.6 thick
poly 33.2 94.4 38.8 94.4 36 89.6 thin fill=white
line 33.5 87.4 38.5 87.4 thin
line 34.7 85.8 37.3 85.8 thin
dim 20.0 29.6 110.0 29.6 ""
text 65 20 "b" center size=7
dim 124.0 39.6 124.0 89.6 ""
text 128 62 "y" left size=7
line 110 89.6 128 89.6 cons
dim 20.0 113.6 110.0 113.6 ""
text 65 116 "T = b" center size=7
text 65 7 "(a) rectangular" center bold size=7
text 65 59 "A" center bold size=8
poly 206 39.6 266 39.6 298 89.6 174 89.6 thin fill=blue
pline 163.0 107.6 206.0 39.6 266.0 39.6 309.0 107.6 thick
poly 191.2 94.4 196.8 94.4 194 89.6 thin fill=white
line 191.5 87.4 196.5 87.4 thin
line 192.7 85.8 195.3 85.8 thin
dim 206.0 29.6 266.0 29.6 ""
text 236 20 "b" center size=7
dim 174.0 113.6 298.0 113.6 ""
text 236 116 "T = b + 2ny" center size=7
line 206 39.6 206 89.6 cons
text 192 80 "ny" center size=6.8
text 236 59 "A" center bold size=8
dim 320.0 39.6 320.0 89.6 ""
text 324 62 "y" left size=7
line 298 89.6 324 89.6 cons
text 236 7 "(b) trapezoidal" center bold size=7
poly 374 95.5 371 91.3 368.6 86.7 367 81.8 366.1 76.8 366.1 71.6 366.7 66.5 368.2 61.6 370.4 56.9 373.2 52.7 376.7 48.9 380.7 45.6 385.1 43 389.9 41.1 394.9 40 400 39.6 405.1 40 410.1 41.1 414.9 43 419.3 45.6 423.3 48.9 426.8 52.7 429.6 56.9 431.8 61.6 433.3 66.5 433.9 71.6 433.9 76.8 433 81.8 431.4 86.7 429 91.3 426 95.5 thin fill=blue
circle 400 73.6 34 thick
poly 387.2 100.2 392.8 100.2 390 95.5 thin fill=white
line 387.5 93.3 392.5 93.3 thin
line 388.7 91.7 391.3 91.7 thin
dim 444.0 39.6 444.0 95.5 ""
text 448 64.9 "y" left size=7
line 426 95.5 448 95.5 cons
text 400 7 "(c) circular" center bold size=7
text 400 65 "A" center bold size=8
:::

| Element | Meaning | Rectangle | Trapezium (side slope n horizontal to 1 vertical) |
|---|---|---|---|
| **Depth** y | Depth of the lowest point | y | y |
| **Wetted area** A | Area of the section of flow | by | (b + ny) y |
| **Wetted perimeter** P | Length of the boundary in contact with the water | b + 2y | b + 2y√(1 + n^{2}) |
| **Top width** T | Width of the free surface | b | b + 2ny |
| **Hydraulic mean depth** m (radius) | m = A/P | by/(b + 2y) | (b + ny)y/(b + 2y√(1 + n^{2})) |
| **Hydraulic depth** D | D = A/T | y | (b + ny)y/(b + 2ny) |

# 4.2 Classification of Flow in Open Channels

| Classified by | Types |
|---|---|
| **Time** | **Steady:** depth, velocity and discharge at a section do not change with time. **Unsteady:** they change (flood, tide) |
| **Distance** | **Uniform:** depth and velocity are the same at every section (∂y/∂s = 0). **Non-uniform (varied):** they change |
| **Rate of change of the depth** | **Gradually varied flow (GVF):** changes over a long distance, for example behind a dam. **Rapidly varied flow (RVF):** changes suddenly, for example a hydraulic jump |
| **Viscosity**: Re = Vm/ν | **Laminar:** Re below 500. **Transitional:** 500 to 2000. **Turbulent:** above 2000 |
| **Gravity**: Froude number F = V/√(gD) | **Sub-critical** (tranquil, streaming): F below 1. **Critical:** F = 1. **Super-critical** (shooting, torrential): F above 1 |

In sub-critical flow the depth is large and the velocity small, and small waves can travel upstream. In super-critical flow the depth is small and the velocity large, and waves cannot travel upstream.

# 4.3 Uniform Flow

In uniform flow the depth is constant. So the **slope of the bed, the slope of the water surface and the slope of the total energy line are equal**.

:::fig Forces on the water between two sections in uniform flow
type: draw
size: 460 103.3
poly 40 62.8 370 16.4 370 50.4 40 96.8 thin fill=blue
line 40 62.8 370 16.4 thick
line 40 96.8 370 50.4 navy
poly 67.2 97.3 72.8 97.3 70 92.6 thin fill=white
line 67.5 90.4 72.5 90.4 thin
line 68.7 88.8 71.3 88.8 thin
poly 130 50.2 290 27.7 290 61.7 130 84.2 thin fill=cream
arrow 100 69.4 127 65.6 red
text 97 68.2 "P1" right size=7.2
arrow 322 38.2 293 42.2 red
text 326 35 "P2 = P1" left size=7.2
arrow 210 55.9 210 11.9 gold
text 215 13.3 "weight W" left size=7
arrow 210 55.9 254 49.7 navy
text 240 57.3 "W sin i" center size=6.8
arrow 270 24.5 222 31.2 red
text 262 7 "friction at the wetted surface" left size=6.8
line 40 62.8 100 62.8 cons
text 104 57.2 "i" left size=7.4
dim 130.0 92.2 290.0 69.7 ""
text 210 86.3 "L" center size=7.2
:::

**Chezy's formula (derivation).** Take the water between two sections at the distance L. The flow is steady and uniform, so there is no acceleration. The pressure forces on both sections are equal and cancel. The component of the weight along the slope is balanced by the friction at the wetted surface:

ρgAL sin i = f′ × (P × L) × V^{2}

V^{2} = (ρg/f′) × (A/P) × sin i. Because the slope is small, sin i = i. With C = √(ρg/f′) and m = A/P:

:::panel
V = C √(m i), Q = A C √(m i)
C is Chezy's constant (unit m^{1/2}/s).
:::

**Formulas for C**

| Formula | Expression | Constant |
|---|---|---|
| **Bazin** | C = 157.6/(1.81 + K/√m) | K = 0.11 (smooth cement) to 2.36 (earth in bad condition) |
| **Kutter** | C = (23 + 0.00155/i + 1/N)/(1 + (23 + 0.00155/i) N/√m) | N = Kutter's constant |
| **Manning** | C = (1/N) m^{1/6} | N = Manning's constant: 0.011 smooth cement, 0.015 concrete, 0.017 brick, 0.025 earth, 0.03 and more for rivers |

:::panel
Manning's formula: V = (1/N) m^{2/3} i^{1/2}
:::

:::note Example 1 (rectangular channel)
A rectangular channel is 4 m wide with water 1.5 m deep. The slope of the bed is 1 in 1000 and C = 55. Find the discharge.
A = 6 m^{2}, P = 4 + 3 = 7 m, m = 0.857 m. V = 55√(0.857/1000) = 1.610 m/s. Q = 6 × 1.610 = **9.66 m^{3}/s**.
:::

:::note Example 2 (trapezoidal channel, Manning)
A trapezoidal channel has a bottom width of 6 m, side slopes of 1.5 horizontal to 1 vertical, a depth of 2 m and a bed slope of 1 in 2500. N = 0.02. Find the discharge.
A = (6 + 1.5 × 2) × 2 = 18 m^{2}. P = 6 + 2 × 2 × √(1 + 2.25) = 13.21 m. m = 1.3625 m.
V = (1/0.02) × 1.3625^{2/3} × √(1/2500) = 50 × 1.229 × 0.02 = 1.229 m/s. Q = 18 × 1.229 = **22.12 m^{3}/s**.
:::

:::note Example 3 (value of C)
Find C for a channel with m = 0.8 m and a bed slope of 1 in 1000 with (a) Bazin's formula, K = 1.30, (b) Kutter's formula, N = 0.03.
(a) C = 157.6/(1.81 + 1.30/√0.8) = 157.6/3.263 = **48.3**.
(b) 23 + 0.00155 × 1000 = 24.55. C = (24.55 + 33.33)/(1 + 24.55 × 0.03/0.8944) = 57.88/1.8235 = **31.7**.
:::

# 4.4 Most Economical Channel Sections

A channel section is **most economical** when the cost of construction is a minimum for a given discharge. The cost depends on the excavation and the lining. From Q = AC√(Ai/P): for a given area, slope and roughness the discharge is **greatest when the wetted perimeter P is smallest**. So the condition is: **P is a minimum for constant A**. Such a section is also called the **best section** or section of maximum discharge. The half circle is the best of all shapes.

## 4.4.1 Rectangular section

A = by, so b = A/y, and P = b + 2y = A/y + 2y.

For a minimum: dP/dy = −A/y^{2} + 2 = 0, so A = 2y^{2} = by.

:::panel
b = 2y (the width is two times the depth)
m = A/P = 2y^{2}/(4y) = y/2
:::

:::note Example 4 (discharge of the best rectangular section)
A rectangular channel has an area of 8 m^{2}, a slope of 1 in 2000 and C = 50. Find the best dimensions and the discharge.
2y^{2} = 8, **y = 2 m, b = 4 m**. m = 1 m. V = 50√(1/2000) = 1.118 m/s. Q = 8 × 1.118 = **8.94 m^{3}/s**.
:::

:::note Example 5 (design of a rectangular channel)
Design the most economical rectangular channel for 5 m^{3}/s with a slope of 1 in 1500 and C = 60.
Q = 2y^{2} × 60√(y/(2 × 1500)) = 2.191 y^{5/2}. y^{5/2} = 2.282, **y = 1.391 m, b = 2.782 m**.
:::

## 4.4.2 Trapezoidal section

:::fig Most economical trapezoidal section
type: draw
size: 460 124
poly 119 25.6 181 25.6 227.5 87.6 72.5 87.6 thin fill=blue
pline 62.0 101.6 119.0 25.6 181.0 25.6 238.0 101.6 thick
pline 88.0 87.6 88.3 81.1 89.4 74.7 91.0 68.4 93.4 62.4 96.3 56.6 99.8 51.2 103.9 46.1 108.5 41.5 113.6 37.4 119.0 33.9 124.8 31 130.8 28.6 137.1 27 143.5 25.9 150.0 25.6 156.5 25.9 162.9 27 169.2 28.6 175.2 31 181.0 33.9 186.4 37.4 191.5 41.5 196.1 46.1 200.2 51.2 203.7 56.6 206.6 62.4 209.0 68.4 210.6 74.7 211.7 81.1 212.0 87.6 red
line 150 87.6 199.6 50.4 gold
text 204.6 44.8 "F" left bold size=7.2
text 150 92 "O" center bold size=7.2
text 172.8 58.4 "y" center size=7.2
line 150 87.6 150 25.6 dash
text 146 54 "y" right size=7.2
dim 119.0 16.6 181.0 16.6 ""
text 150 7 "b" center size=7
dim 72.5 109.6 227.5 109.6 ""
text 150 112 "top width = b + 2ny" center size=7
text 270 75 "radius of the semicircle = depth y" left size=7
text 270 59 "half of the top width = sloping side" left size=7
text 270 43 "hydraulic mean depth m = y/2" left size=7
:::

A = (b + ny)y, so b = A/y − ny. P = b + 2y√(1 + n^{2}) = A/y − ny + 2y√(1 + n^{2}).

dP/dy = −A/y^{2} − n + 2√(1 + n^{2}) = 0. Put A = (b + ny)y: (b + ny)/y + n = 2√(1 + n^{2}):

:::panel
(b + 2ny)/2 = y√(1 + n^{2}): half of the top width = one of the sloping sides
m = y/2
:::

**Proof of m = y/2:** P = b + 2y√(1 + n^{2}) = b + (b + 2ny) = 2(b + ny). m = (b + ny)y/(2(b + ny)) = y/2.

**Third condition:** a **semicircle** with its centre O at the middle of the top width and the radius y touches the bottom and both sides. (The perpendicular from O to the sloping side is OF = y.)

**Best side slope.** When n can also be chosen: b = 2y(√(1 + n^{2}) − n), P = 2y(2√(1 + n^{2}) − n) and A = y^{2}(2√(1 + n^{2}) − n). So P = 2√A × √(2√(1 + n^{2}) − n). dP/dn = 0 gives 2n = √(1 + n^{2}), so **n = 1/√3: the sides are at 60° to the horizontal**. Then b = 2y/√3 = the length of the sloping side: the best trapezium is **half of a regular hexagon**, A = √3 y^{2}.

:::note Example 6 (design of a trapezoidal channel)
Design the most economical trapezoidal channel for 20 m^{3}/s, with side slopes of 1.5 horizontal to 1 vertical, a bed slope of 1 in 2000 and C = 60.
Half of the top width = sloping side: (b + 3y)/2 = y√(1 + 2.25) = 1.8028y, so b = 0.6056y.
A = (0.6056y + 1.5y)y = 2.1056y^{2}, m = y/2.
20 = 2.1056y^{2} × 60√(y/4000) = 1.9975y^{5/2}. **y = 2.513 m, b = 1.522 m**. (V = 20/13.3 = 1.50 m/s.)
:::

## 4.4.3 Triangular section

:::fig Triangular and circular sections
type: draw
size: 460 115.6
poly 110 23.6 176 89.6 44 89.6 thin fill=blue
pline 32.0 101.6 110.0 23.6 188.0 101.6 thick
line 110 23.6 110 89.6 dash
pline 128.4 42 127.3 43 126.2 43.9 125.0 44.8 123.8 45.6 122.6 46.4 121.3 47 119.9 47.6 118.6 48.1 117.2 48.6 115.8 48.9 114.4 49.2 112.9 49.4 111.5 49.6 110.0 49.6 thin
text 122.6 51.5 "θ" center size=6.8
pline 110.0 49.6 108.5 49.6 107.1 49.4 105.6 49.2 104.2 48.9 102.8 48.6 101.4 48.1 100.1 47.6 98.7 47 97.4 46.4 96.2 45.6 95.0 44.8 93.8 43.9 92.7 43 91.6 42 thin
text 97.4 51.5 "θ" center size=6.8
poly 71.2 94.4 76.8 94.4 74 89.6 thin fill=white
line 71.5 87.4 76.5 87.4 thin
line 72.7 85.8 75.3 85.8 thin
dim 198.0 23.6 198.0 89.6 ""
text 202 54 "y" left size=7
text 110 7 "(a) triangular: θ = 45°" center bold size=7
poly 297.2 93.9 294.2 89.6 291.8 85 289.9 80.1 288.7 75 288.1 69.8 288.1 64.5 288.8 59.4 290.2 54.3 292.1 49.4 294.7 44.9 297.8 40.6 301.4 36.8 305.5 33.5 309.9 30.7 314.6 28.5 319.6 26.9 324.8 25.9 330 25.6 335.2 25.9 340.4 26.9 345.4 28.5 350.1 30.7 354.5 33.5 358.6 36.8 362.2 40.6 365.3 44.9 367.9 49.4 369.8 54.3 371.2 59.4 371.9 64.5 371.9 69.8 371.3 75 370.1 80.1 368.2 85 365.8 89.6 362.8 93.9 thin fill=blue
circle 330 67.6 42 thick
line 330 67.6 297.2 93.9 gold
line 330 67.6 362.8 93.9 gold
line 330 67.6 330 25.6 dash
pline 330.0 54.6 332.1 54.8 334.1 55.3 336.0 56.1 337.8 57.2 339.3 58.6 340.7 60.2 341.7 62 342.5 63.9 342.9 66 343.0 68 342.8 70.1 342.2 72.1 341.3 74 340.1 75.7 thin
text 348 56.4 "θ" center size=6.8
pline 319.9 75.7 318.7 74 317.8 72.1 317.2 70.1 317.0 68 317.1 66 317.5 63.9 318.3 62 319.3 60.2 320.7 58.6 322.2 57.2 324.0 56.1 325.9 55.3 327.9 54.8 330.0 54.6 thin
text 312 56.4 "θ" center size=6.8
text 310 86 "R" center size=7.2
poly 331.2 98.6 336.8 98.6 334 93.9 thin fill=white
line 331.5 91.7 336.5 91.7 thin
line 332.7 90.1 335.3 90.1 thin
dim 386.0 25.6 386.0 93.9 ""
text 390 57.1 "y" left size=7
line 362.8 93.9 390 93.9 cons
text 330 7 "(b) circular" center bold size=7
:::

Each side makes the angle θ with the vertical. A = y × y tan θ = y^{2} tan θ, and P = 2y sec θ. With y = √(A/tan θ):

P = 2√A × sec θ/√(tan θ). For a minimum dP/dθ = 0: sec θ tan θ × √(tan θ) − sec^{3} θ/(2√(tan θ)) = 0

2 tan^{2} θ = sec^{2} θ = 1 + tan^{2} θ, so tan θ = 1:

:::panel
θ = 45°: each side slopes at 45°, the angle at the bottom is 90°
A = y^{2}, P = 2√2 y, m = y/(2√2)
:::

## 4.4.4 Circular section

The area of a circular channel changes with the depth, so there are **two** conditions. R is the radius, D the diameter and 2θ the angle at the centre of the wetted part (θ in radians).

A = R^{2}(θ − ½ sin 2θ), P = 2Rθ

**(1) Maximum velocity:** V = C√(mi) is greatest when m = A/P is greatest: d(A/P)/dθ = 0. This gives **tan 2θ = 2θ**, 2θ = 257.5°, θ = 128.75°. Depth y = R − R cos θ.

**(2) Maximum discharge:** Q = AC√(mi) = C√(A^{3}i/P) is greatest when d(A^{3}/P)/dθ = 0. This gives 4θ − 6θ cos 2θ + sin 2θ = 0, 2θ = 308°, θ = 154°.

:::panel
Maximum velocity: y = 0.81D, m = 0.3D
Maximum discharge: y = 0.95D, m = 0.29D
:::

A pipe that is nearly full carries a little more than a full pipe, because the last part of the depth adds much wetted perimeter but little area.

:::note Example 7 (circular sewer)
A circular channel of 1.2 m diameter has a slope of 1 in 1000 and C = 60. Find the maximum velocity and the maximum discharge.
Maximum velocity: y = 0.81 × 1.2 = 0.972 m, m = 0.3043 × 1.2 = 0.3652 m. V = 60√(0.3652/1000) = **1.147 m/s**.
Maximum discharge: y = 0.95 × 1.2 = 1.14 m, θ = 154° = 2.691 rad. A = 0.36 × (2.691 − ½ sin 308°) = 0.36 × 3.085 = 1.110 m^{2}. P = 1.2 × 2.691 = 3.229 m. m = 0.3437 m.
Q = 1.110 × 60√(0.3437/1000) = **1.235 m^{3}/s**.
:::

# 4.5 Specific Energy (Rectangular Channels)

The total energy per unit weight above the datum is z + y + V^{2}/(2g). When the **bed of the channel is the datum**, it is called the **specific energy**:

:::panel
E = y + V^{2}/(2g)
With the discharge per unit width q = Q/b = Vy: E = y + q^{2}/(2g y^{2})
:::

:::fig Specific energy curve for a constant discharge per unit width
type: draw
size: 460 141.6
arrow 76 19.6 310 19.6 navy
arrow 80 15.6 80 135.6 navy
text 306 7 "specific energy E" right size=7.2
text 74 129 "depth y" right size=7.2
pline 236.1 29.2 215.2 30 198.8 30.8 185.8 31.6 175.2 32.4 166.6 33.2 159.5 34 153.6 34.8 148.7 35.6 144.6 36.4 141.2 37.2 138.3 38 135.8 38.8 133.8 39.6 132.0 40.4 130.5 41.2 129.3 42 128.3 42.8 127.4 43.6 126.7 44.4 126.2 45.2 125.8 46 125.4 46.8 125.2 47.6 125.1 48.4 125.0 49.2 125.0 50 125.1 50.8 125.2 51.6 125.3 52.4 125.6 53.2 125.8 54 126.1 54.8 126.4 55.6 126.8 56.4 127.1 57.2 127.6 58 128.0 58.8 128.4 59.6 128.9 60.4 129.4 61.2 129.9 62 130.4 62.8 131.0 63.6 131.5 64.4 132.1 65.2 132.7 66 133.3 66.8 133.9 67.6 134.5 68.4 135.1 69.2 135.7 70 136.3 70.8 137.0 71.6 137.6 72.4 138.3 73.2 139.0 74 139.6 74.8 140.3 75.6 141.0 76.4 141.7 77.2 142.4 78 143.1 78.8 143.8 79.6 144.5 80.4 145.2 81.2 145.9 82 146.6 82.8 147.3 83.6 148.0 84.4 148.7 85.2 149.5 86 150.2 86.8 150.9 87.6 151.7 88.4 152.4 89.2 153.1 90 153.9 90.8 154.6 91.6 155.3 92.4 156.1 93.2 156.8 94 157.6 94.8 158.3 95.6 159.1 96.4 159.8 97.2 160.6 98 161.4 98.8 162.1 99.6 162.9 100.4 163.6 101.2 164.4 102 165.2 102.8 165.9 103.6 166.7 104.4 167.4 105.2 168.2 106 169.0 106.8 169.7 107.6 170.5 108.4 171.3 109.2 172.1 110 172.8 110.8 173.6 111.6 174.4 112.4 175.1 113.2 175.9 114 176.7 114.8 177.5 115.6 178.2 116.4 179.0 117.2 179.8 118 180.6 118.8 181.4 119.6 182.1 120.4 182.9 121.2 183.7 122 184.5 122.8 185.2 123.6 186.0 124.4 186.8 125.2 red
line 80 19.6 184 123.6 navy
pline 226.5 29.2 189.6 30.7 165.0 32.2 147.9 33.7 135.5 35.2 126.2 36.7 119.0 38.2 113.4 39.7 108.9 41.2 105.3 42.7 102.3 44.2 99.8 45.7 97.7 47.2 95.9 48.7 94.4 50.2 93.1 51.7 92.0 53.2 91.0 54.7 90.1 56.2 89.3 57.7 88.6 59.2 88.0 60.7 87.4 62.2 86.9 63.7 86.5 65.2 86.1 66.7 85.7 68.2 85.4 69.7 85.1 71.2 84.8 72.7 84.5 74.2 84.3 75.7 84.1 77.2 83.9 78.7 83.7 80.2 83.5 81.7 83.3 83.2 83.2 84.7 83.0 86.2 82.9 87.7 82.8 89.2 82.7 90.7 82.6 92.2 82.5 93.7 82.4 95.2 82.3 96.7 82.2 98.2 82.1 99.7 82.0 101.2 82.0 102.7 81.9 104.2 81.8 105.7 81.8 107.2 81.7 108.7 81.6 110.2 81.6 111.7 81.5 113.2 81.5 114.7 81.4 116.2 81.4 117.7 81.4 119.2 81.3 120.7 81.3 122.2 81.2 123.7 81.2 125.2 81.2 126.7 blue
line 158 19.6 158 125.6 dash
dot 158.0 34.2
dot 158.0 95.2
dot 125.0 49.6
line 80 49.6 125 49.6 cons
text 75 47 "yc" right size=7.2
line 125 49.6 125 19.6 cons
text 125 8 "E min" center size=6.6
text 130 48 "C" left bold size=7.2
line 80 95.2 158 95.2 cons
text 75 92.6 "y2" right size=7.2
line 80 34.2 158 34.2 cons
text 75 31.6 "y1" right size=7.2
text 198 111 "sub-critical flow" left size=6.8
text 198 41 "super-critical flow" left size=6.8
text 320 87 "red: E = y + q²/(2gy²)" left size=7
text 320 73 "dark blue: potential energy y" left size=7
text 320 59 "light blue: kinetic energy" left size=7
:::

**Specific energy curve** (constant q). The curve is the sum of the potential energy E_{p} = y (a straight line at 45°) and the kinetic energy E_{k} = q^{2}/(2gy^{2}).

- For one value of E there are **two depths** y_{1} and y_{2}: the **alternate depths**. One belongs to super-critical, the other to sub-critical flow.
- At the point C the specific energy is a **minimum**. The depth is the **critical depth** y_{c}. Both alternate depths become equal.

**Critical depth.** dE/dy = 1 − q^{2}/(g y^{3}) = 0:

:::panel
y_{c} = (q^{2}/g)^{1/3}
Critical velocity: V_{c} = q/y_{c} = √(g y_{c}), so F = 1
Minimum specific energy: E_{min} = y_{c} + y_{c}/2 = 1.5 y_{c}
:::

**Maximum discharge for a given specific energy.** q = y√(2g(E − y)). dq/dy = 0 gives y = 2E/3, which is the critical depth. So at the critical depth E is a minimum for a given q, and q is a maximum for a given E.

| Flow | Depth | Velocity | Froude number | Bed slope for uniform flow |
|---|---|---|---|---|
| **Sub-critical** | y greater than y_{c} | V less than V_{c} | F less than 1 | Mild |
| **Critical** | y = y_{c} | V = V_{c} | F = 1 | Critical |
| **Super-critical** | y less than y_{c} | V greater than V_{c} | F greater than 1 | Steep |

:::note Example 8 (specific energy)
A rectangular channel, 5 m wide, carries 15 m^{3}/s at a depth of 1.5 m. Find the specific energy, the critical depth, the minimum specific energy, the type of flow and the alternate depth.
q = 15/5 = 3 m^{2}/s, V = 2 m/s. E = 1.5 + 4/19.62 = **1.704 m**.
y_{c} = (9/9.81)^{1/3} = **0.972 m**. E_{min} = 1.5 × 0.972 = **1.458 m**. V_{c} = √(9.81 × 0.972) = 3.09 m/s.
F = 2/√(9.81 × 1.5) = 0.52, so the flow is **sub-critical**.
Alternate depth: y + 9/(19.62y^{2}) = 1.704. Trial gives **y = 0.664 m** (V = 4.52 m/s, F = 1.77).
:::

# 4.6 Hydraulic Jump

When a **super-critical** flow meets a slow, deep flow, the depth **rises suddenly**. This is the **hydraulic jump** (standing wave). It happens at the foot of a spillway, below a sluice gate, or where a steep slope changes to a mild slope. The surface is rough, with rollers, and much energy is lost in eddies. It is a **rapidly varied flow**.

:::fig Hydraulic jump
type: draw
size: 460 149
poly 30.0 29.6 390.0 29.6 390.0 99.6 250.0 99.6 232.0 97.6 218.0 95.6 206.0 87.6 194.0 85.6 184.0 73.6 174.0 71.6 166.0 57.6 158.0 59.6 150.0 49.6 30.0 49.6 thin fill=blue
line 30.0 29.6 390.0 29.6 thick
line 35.0 29.6 30.0 24.6 cons
line 42.0 29.6 37.0 24.6 cons
line 49.0 29.6 44.0 24.6 cons
line 56.0 29.6 51.0 24.6 cons
line 63.0 29.6 58.0 24.6 cons
line 70.0 29.6 65.0 24.6 cons
line 77.0 29.6 72.0 24.6 cons
line 84.0 29.6 79.0 24.6 cons
line 91.0 29.6 86.0 24.6 cons
line 98.0 29.6 93.0 24.6 cons
line 105.0 29.6 100.0 24.6 cons
line 112.0 29.6 107.0 24.6 cons
line 119.0 29.6 114.0 24.6 cons
line 126.0 29.6 121.0 24.6 cons
line 133.0 29.6 128.0 24.6 cons
line 140.0 29.6 135.0 24.6 cons
line 147.0 29.6 142.0 24.6 cons
line 154.0 29.6 149.0 24.6 cons
line 161.0 29.6 156.0 24.6 cons
line 168.0 29.6 163.0 24.6 cons
line 175.0 29.6 170.0 24.6 cons
line 182.0 29.6 177.0 24.6 cons
line 189.0 29.6 184.0 24.6 cons
line 196.0 29.6 191.0 24.6 cons
line 203.0 29.6 198.0 24.6 cons
line 210.0 29.6 205.0 24.6 cons
line 217.0 29.6 212.0 24.6 cons
line 224.0 29.6 219.0 24.6 cons
line 231.0 29.6 226.0 24.6 cons
line 238.0 29.6 233.0 24.6 cons
line 245.0 29.6 240.0 24.6 cons
line 252.0 29.6 247.0 24.6 cons
line 259.0 29.6 254.0 24.6 cons
line 266.0 29.6 261.0 24.6 cons
line 273.0 29.6 268.0 24.6 cons
line 280.0 29.6 275.0 24.6 cons
line 287.0 29.6 282.0 24.6 cons
line 294.0 29.6 289.0 24.6 cons
line 301.0 29.6 296.0 24.6 cons
line 308.0 29.6 303.0 24.6 cons
line 315.0 29.6 310.0 24.6 cons
line 322.0 29.6 317.0 24.6 cons
line 329.0 29.6 324.0 24.6 cons
line 336.0 29.6 331.0 24.6 cons
line 343.0 29.6 338.0 24.6 cons
line 350.0 29.6 345.0 24.6 cons
line 357.0 29.6 352.0 24.6 cons
line 364.0 29.6 359.0 24.6 cons
line 371.0 29.6 366.0 24.6 cons
line 378.0 29.6 373.0 24.6 cons
line 385.0 29.6 380.0 24.6 cons
pline 30.0 49.6 150.0 49.6 158.0 59.6 166.0 57.6 174.0 71.6 184.0 73.6 194.0 85.6 206.0 87.6 218.0 95.6 232.0 97.6 250.0 99.6 390.0 99.6 navy
ellipse 178.0 61.6 7 4 thin
ellipse 200.0 74.6 7 4 thin
ellipse 222.0 84.6 7 4 thin
arrow 60.0 39.6 104.0 39.6 red
text 110.0 37 "V1" left size=7.2
arrow 300.0 63.6 326.0 63.6 red
text 332.0 61 "V2" left size=7.2
dim 46.0 29.6 46.0 49.6 ""
text 42.0 37 "y1" right size=7
line 42.0 49.6 50.0 49.6 cons
dim 280.0 29.6 280.0 99.6 ""
text 284.0 62 "y2" left size=7
poly 347.2 104.4 352.8 104.4 350.0 99.6 thin fill=white
line 347.5 97.4 352.5 97.4 thin
line 348.7 95.8 351.3 95.8 thin
line 30.0 133.6 150.0 130.6 dash
pline 150.0 130.6 200.0 119.6 250.0 109.6 dash
line 250.0 109.6 390.0 106.6 dash
text 130.0 137 "total energy line" center size=6.8
dim 400.0 106.6 400.0 130.6 ""
text 404.0 116 "loss" left size=6.8
line 150.0 130.6 404.0 130.6 cons
line 390.0 106.6 404.0 106.6 cons
dim 150.0 16.6 250.0 16.6 ""
text 200.0 7 "length of the jump, 5 to 7 (y2 − y1)" center size=7
text 90.0 61 "super-critical" center size=6.8
text 320.0 85 "sub-critical" center size=6.8
:::

The depths y_{1} (before) and y_{2} (after) are the **conjugate** (sequent) **depths**.

**Assumptions:** the flow is uniform and the pressure is hydrostatic before and after the jump; the jump is short, so friction at the bed is neglected; the bed is horizontal (or the slope is small).

**Derivation of the depth after the jump.** Take the unit width of a rectangular channel.

Pressure forces: P_{1} = ρgy_{1}^{2}/2, P_{2} = ρgy_{2}^{2}/2

Force = change of momentum per second: ρg(y_{1}^{2} − y_{2}^{2})/2 = ρq(V_{2} − V_{1}), with V_{1} = q/y_{1} and V_{2} = q/y_{2}

(g/2)(y_{1} − y_{2})(y_{1} + y_{2}) = q^{2}(y_{1} − y_{2})/(y_{1}y_{2})

y_{1}y_{2}(y_{1} + y_{2}) = 2q^{2}/g, or y_{2}^{2} + y_{1}y_{2} − 2q^{2}/(gy_{1}) = 0. The positive root is:

:::panel
y_{2} = −y_{1}/2 + √(y_{1}^{2}/4 + 2q^{2}/(g y_{1}))
In terms of the Froude number: y_{2} = (y_{1}/2) (√(1 + 8F_{1}^{2}) − 1)
:::

**Loss of energy:** h_{L} = E_{1} − E_{2} = (y_{1} − y_{2}) + (q^{2}/(2g))(1/y_{1}^{2} − 1/y_{2}^{2}). Put q^{2} = gy_{1}y_{2}(y_{1} + y_{2})/2:

:::panel
h_{L} = (y_{2} − y_{1})^{3}/(4 y_{1} y_{2})
Power lost = ρ g Q h_{L}
Height of the jump = y_{2} − y_{1}. Length of the jump = 5 to 7 times the height.
:::

**Types of jump** (by the Froude number F_{1})

| F_{1} | Type | Energy lost |
|---|---|---|
| 1 to 1.7 | **Undular:** small waves on the surface | Very small |
| 1.7 to 2.5 | **Weak** | Up to about 20% |
| 2.5 to 4.5 | **Oscillating:** the jet moves up and down, waves travel far | 20 to 45% |
| 4.5 to 9 | **Steady:** best for the design of stilling basins | 45 to 70% |
| above 9 | **Strong:** very rough | Up to 85% |

**Applications**

- To **destroy the energy** of the water below spillways, weirs and gates, and so to prevent scour.
- To raise the water level in canals for irrigation.
- To mix chemicals with water in treatment plants, and to add air to water.
- To increase the weight on an apron, so that the uplift pressure is balanced.
- To increase the discharge of a sluice gate by keeping the tail water away.
- To remove air pockets from water supply lines.

:::note Example 9 (hydraulic jump below a spillway)
At the foot of a spillway water flows with a depth of 0.5 m and a velocity of 9 m/s in a rectangular channel 6 m wide. Find the depth after the jump, the loss of head and the power lost.
F_{1} = 9/√(9.81 × 0.5) = 4.064. y_{2} = 0.25 × (√(1 + 8 × 16.51) − 1) = **2.634 m**. The jump is oscillating.
Height = 2.134 m. h_{L} = 2.134^{3}/(4 × 0.5 × 2.634) = **1.845 m**.
Q = 6 × 0.5 × 9 = 27 m^{3}/s. Power = 9.81 × 27 × 1.845 = **488.8 kW**.
Check: E_{1} = 0.5 + 81/19.62 = 4.628 m; V_{2} = 1.708 m/s, E_{2} = 2.634 + 0.149 = 2.783 m; difference 1.845 m.
:::

:::note Example 10 (depth before the jump)
The discharge per metre width is 5 m^{3}/s and the depth after the jump is 2.2 m. Find the depth before the jump and the loss of head.
F_{2} = (5/2.2)/√(9.81 × 2.2) = 0.489. y_{1} = (2.2/2)(√(1 + 8 × 0.489^{2}) − 1) = **0.778 m**.
h_{L} = (2.2 − 0.778)^{3}/(4 × 0.778 × 2.2) = **0.420 m**.
:::

# 4.7 Gradually Varied Flow

In **gradually varied flow** the depth changes slowly over a long length, for example behind a weir or before a fall. The friction loss cannot be neglected.

**Assumptions:** the flow is steady; the pressure is hydrostatic; the slope of the bed is small; the channel is prismatic; the loss of energy is the same as in uniform flow with the same depth and velocity (so Chezy's or Manning's formula gives S_{e}); the kinetic energy correction factor is 1.

## 4.7.1 Equation of gradually varied flow

:::fig Two sections of a gradually varied flow
type: draw
size: 460 131.8
line 30.0 23.6 400.0 23.6 center
text 404.0 21 "datum" left size=6.8
poly 50.0 53.6 370.0 37.6 370.0 91.6 50.0 87.6 thin fill=blue
line 50.0 53.6 370.0 37.6 thick
line 50.0 87.6 370.0 91.6 navy
line 50.0 109.6 370.0 101.6 red
text 376.0 101 "energy line, slope Se" left size=6.8
text 376.0 89 "water surface" left size=6.8
text 376.0 36 "bed, slope So" left size=6.8
line 100.0 23.6 100.0 116.4 cons
dim 108.0 23.6 108.0 51.1 ""
text 112.0 34.7 "z" left size=6.8
dim 108.0 51.1 108.0 88.2 ""
text 112.0 67.1 "y" left size=6.8
dim 108.0 88.2 108.0 108.4 ""
text 112.0 95.7 "V²/2g" left size=6.6
text 100.0 119.8 "1" center bold size=7.2
line 310.0 23.6 310.0 111.1 cons
dim 318.0 23.6 318.0 40.6 ""
text 322.0 29.5 "z + dz" left size=6.8
dim 318.0 40.6 318.0 90.8 ""
text 322.0 63.1 "y + dy" left size=6.8
dim 318.0 90.8 318.0 103.1 ""
text 310.0 114.5 "2" center bold size=7.2
dim 100.0 16.6 310.0 16.6 ""
text 205.0 7 "dx" center size=7
arrow 200.0 63.6 240.0 62.1 red
text 246.0 59 "V" left size=7.2
:::

Total energy at a section: H = z + y + V^{2}/(2g). Differentiate with respect to x along the bed:

dH/dx = dz/dx + dy/dx + d/dx (V^{2}/(2g))

For a rectangular channel V = q/y: d/dx (q^{2}/(2gy^{2})) = −(q^{2}/(gy^{3})) dy/dx = −(V^{2}/(gy)) dy/dx

The energy line falls, so dH/dx = −S_{e} (slope of the energy line). The bed falls, so dz/dx = −S_{o} (slope of the bed). Then −S_{e} = −S_{o} + (dy/dx)(1 − V^{2}/(gy)):

:::panel
dy/dx = (S_{o} − S_{e})/(1 − V^{2}/(g y)) = (S_{o} − S_{e})/(1 − F^{2})
:::

This is the **equation of gradually varied flow**. dy/dx is the slope of the water surface with respect to the bed.

- dy/dx = 0: uniform flow, the surface is parallel to the bed.
- dy/dx positive: the depth increases in the direction of flow (**backwater curve**).
- dy/dx negative: the depth decreases (**drawdown curve**).

:::note Example 11 (slope of the water surface)
A wide channel has a depth of 2.5 m and a velocity of 1 m/s. The bed slope is 1 in 5000 and the slope of the energy line is 0.00005. Find the rate of change of the depth.
dy/dx = (0.0002 − 0.00005)/(1 − 1/(9.81 × 2.5)) = 0.00015/0.9592 = **1.564 × 10^{−4}**, a rise of 1 m in 6395 m.
:::

## 4.7.2 Types of slopes and surface profiles

y_{n} is the normal depth (depth of uniform flow) and y_{c} the critical depth.

| Slope of the channel | Condition | Profiles |
|---|---|---|
| **Mild (M)** | y_{n} greater than y_{c} | M1, M2, M3 |
| **Steep (S)** | y_{n} less than y_{c} | S1, S2, S3 |
| **Critical (C)** | y_{n} = y_{c} | C1, C3 |
| **Horizontal (H)** | S_{o} = 0, no normal depth | H2, H3 |
| **Adverse (A)** | The bed rises in the direction of flow | A2, A3 |

The lines of the normal depth and the critical depth divide the space above the bed into **three zones**: zone 1 above both lines, zone 2 between them, zone 3 below both.

:::fig Surface profiles of gradually varied flow on a mild and a steep slope
type: draw
size: 460 121.8
poly 20 36.1 190 27.6 190 20.6 20 29.1 thin fill=grey
line 20 92.1 190 83.6 dash
line 20 70.1 190 61.6 center
text 193 81 "yn" left size=7
text 193 59 "yc" left size=7
pline 28.0 92.7 32.0 92.8 36.0 92.9 40.0 93.1 44.0 93.4 48.0 93.7 52.0 94.1 56.0 94.5 60.0 95 64.0 95.5 68.0 96.2 72.0 96.8 76.0 97.6 80.0 98.3 84.0 99.2 88.0 100.1 92.0 101.1 96.0 102.1 100.0 103.2 104.0 104.3 108.0 105.5 112.0 106.8 116.0 108.1 120.0 109.5 124.0 110.9 red
text 112 108.9 "M1" right bold size=7.2
pline 112.0 86.5 115.0 86.3 118.0 86.2 121.0 86 124.0 85.9 127.0 85.7 130.0 85.5 133.0 85.3 136.0 85 139.0 84.7 142.0 84.4 145.0 83.9 148.0 83.4 151.0 82.7 154.0 82 157.0 81 160.0 80 163.0 78.7 166.0 77.2 169.0 75.4 172.0 73.4 175.0 71 178.0 68.4 181.0 65.3 184.0 61.9 blue
text 146 71.2 "M2" center bold size=7.2
pline 34.0 43.4 37.0 43.7 40.0 44.1 43.0 44.6 46.0 45.2 49.0 45.9 52.0 46.6 55.0 47.4 58.0 48.2 61.0 49 64.0 49.9 67.0 50.8 70.0 51.8 73.0 52.7 76.0 53.7 79.0 54.7 82.0 55.8 85.0 56.8 88.0 57.9 91.0 59 94.0 60.1 97.0 61.3 100.0 62.4 103.0 63.6 106.0 64.8 gold
text 70 43 "M3" left bold size=7.2
text 105 7 "mild slope: M1, M2, M3" center bold size=7
poly 250 36.1 420 27.6 420 20.6 250 29.1 thin fill=grey
line 250 70.1 420 61.6 dash
line 250 92.1 420 83.6 center
text 423 59 "yn" left size=7
text 423 81 "yc" left size=7
pline 270.0 91.1 273.5 94.1 277.0 95.4 280.5 96.5 284.0 97.4 287.5 98.2 291.0 99 294.5 99.7 298.0 100.3 301.5 100.9 305.0 101.5 308.5 102.1 312.0 102.6 315.5 103.1 319.0 103.6 322.5 104.1 326.0 104.6 329.5 105 333.0 105.5 336.5 105.9 340.0 106.3 343.5 106.7 347.0 107.1 350.5 107.5 354.0 107.9 red
text 284 109.8 "S1" right bold size=7.2
pline 322.0 88.5 325.8 85.8 329.7 83.3 333.5 81 337.3 78.9 341.2 77 345.0 75.2 348.8 73.6 352.7 72.2 356.5 70.9 360.3 69.8 364.2 68.7 368.0 67.8 371.8 67 375.7 66.3 379.5 65.7 383.3 65.2 387.2 64.8 391.0 64.4 394.8 64 398.7 63.8 402.5 63.5 406.3 63.3 410.2 63.1 414.0 62.9 blue
text 366 72.7 "S2" center bold size=7.2
pline 264.0 43.4 267.6 44.9 271.2 46.3 274.8 47.7 278.3 49 281.9 50.3 285.5 51.5 289.1 52.7 292.7 53.9 296.2 55 299.8 56.1 303.4 57.1 307.0 58 310.6 58.9 314.2 59.7 317.8 60.5 321.3 61.2 324.9 61.9 328.5 62.5 332.1 63 335.7 63.4 339.2 63.7 342.8 64 346.4 64.1 350.0 64.1 gold
text 306 43.7 "S3" left bold size=7.2
text 335 7 "steep slope: S1, S2, S3" center bold size=7
:::

| Profile | Depth | Type | Example |
|---|---|---|---|
| **M1** | y above y_{n} above y_{c} | Backwater, y increases | Behind a dam or weir on a mild slope |
| **M2** | y_{n} above y above y_{c} | Drawdown, y decreases | Before a free fall |
| **M3** | y below y_{c} | Backwater, y increases | Below a sluice gate, before the jump |
| **S1** | y above y_{c} above y_{n} | Backwater | Behind a dam on a steep slope, after a jump |
| **S2** | y_{c} above y above y_{n} | Drawdown | Where a mild slope changes to a steep slope |
| **S3** | y below y_{n} | Backwater | Below a gate on a steep slope |
| **C1, C3** | above or below the critical depth | Backwater | Behind a dam, below a gate, on a critical slope |
| **H2, A2** | above y_{c} | Drawdown | Before a fall on a level or rising bed |
| **H3, A3** | below y_{c} | Backwater | Below a gate on a level or rising bed |

The sign of dy/dx follows from the equation. *Example M1:* y is greater than y_{n}, so the velocity is smaller than in uniform flow and S_{e} is less than S_{o}: the numerator is positive. F is less than 1: the denominator is positive. So dy/dx is positive.

## 4.7.3 Backwater curve and afflux

When a dam or weir is built across a river, the water rises behind it. The increase of the depth is the **afflux**: h_{2} − h_{1}. The curved water surface is the **backwater curve**. The distance from the obstruction to the place where the depth becomes normal is the **length of the backwater curve**.

:::fig Backwater curve behind a weir
type: draw
size: 460 106.6
poly 30 68.6 338 31.6 338 86.2 331 86.2 324 86.2 317 86.2 310 86.2 303 86.2 296 86.2 289 86.2 282 86.2 275 86.2 268 86.2 261 86.2 254 86.2 247 86.3 240 86.3 233 86.3 226 86.3 219 86.4 212 86.4 205 86.5 198 86.6 191 86.7 184 86.8 177 87 170 87.2 163 87.5 156 87.9 149 88.3 142 88.7 135 89.2 128 89.8 121 90.4 114 91.1 107 91.8 100 92.5 93 93.3 86 94.1 79 94.9 72 95.7 65 96.5 58 97.3 51 98.1 44 99 37 99.8 30 100.6 thin fill=blue
pline 30.0 100.6 37.0 99.8 44.0 99 51.0 98.1 58.0 97.3 65.0 96.5 72.0 95.7 79.0 94.9 86.0 94.1 93.0 93.3 100.0 92.5 107.0 91.8 114.0 91.1 121.0 90.4 128.0 89.8 135.0 89.2 142.0 88.7 149.0 88.3 156.0 87.9 163.0 87.5 170.0 87.2 177.0 87 184.0 86.8 191.0 86.7 198.0 86.6 205.0 86.5 212.0 86.4 219.0 86.4 226.0 86.3 233.0 86.3 240.0 86.3 247.0 86.3 254.0 86.2 261.0 86.2 268.0 86.2 275.0 86.2 282.0 86.2 289.0 86.2 296.0 86.2 303.0 86.2 310.0 86.2 317.0 86.2 324.0 86.2 331.0 86.2 338.0 86.2 navy
line 30 68.6 420 21.8 thick
line 72 95.6 420 53.8 dash
text 424 55.2 "normal depth" left size=6.8
text 424 46.2 "" left size=6.8
poly 338 31.6 362 28.8 350 83.2 338 83.2 thin fill=grey
text 368 73.6 "weir" left size=6.8
dim 326.0 65.1 326.0 86.2 ""
text 322 73 "afflux" right size=7
dim 72.0 63.6 72.0 95.6 ""
text 68 77 "h1" right size=7
dim 302.0 36 302.0 86.2 ""
text 298 45.4 "h2" right size=7
dim 72.0 16.6 338.0 16.6 ""
text 205 7 "length L of the backwater curve" center size=7
text 200 94 "backwater curve" center size=6.8
arrow 100 76.2 140 71.4 red
:::

Bernoulli between the sections 1 and 2 with E = y + V^{2}/(2g):

:::panel
L = (E_{2} − E_{1})/(S_{o} − S_{e})
:::

S_{e} is calculated with the mean depth and the mean velocity between the two sections.

:::note Example 12 (length of the backwater curve)
A river, 30 m wide and 2 m deep, flows at 1.5 m/s. The bed slope is 1 in 3000. A weir raises the water by 1 m. Find the approximate length of the backwater curve.
E_{1} = 2 + 1.5^{2}/19.62 = 2.1147 m. At the weir: V_{2} = 1.5 × 2/3 = 1 m/s, E_{2} = 3 + 1/19.62 = 3.0510 m.
C from uniform flow: m_{1} = 60/34 = 1.765 m; C^{2} = V^{2}/(m i) = 2.25/(1.765/3000) = 3825.
Mean depth 2.5 m: V = 1.2 m/s, m = 75/35 = 2.143 m. S_{e} = 1.44/(3825 × 2.143) = 0.0001757.
L = (3.0510 − 2.1147)/(0.0003333 − 0.0001757) = 0.9363/0.0001577 = **5.94 km** (nearly 6 km).
:::

# 4.8 Laboratory Experiment: Venturiflume

A **venturiflume** is a channel with a throat, that is a short part with a smaller width. It measures the discharge of an open channel like a venturimeter measures the discharge of a pipe. There is no weir, so sand does not collect in front of it and the loss of head is small.

:::fig Venturiflume with a standing wave
type: draw
size: 460 117
poly 20 111 110 111 170 100 230 100 330 111 390 111 390 67 330 67 230 78 170 78 110 67 20 67 thin fill=blue
pline 20.0 111 110.0 111 170.0 100 230.0 100 330.0 111 390.0 111 thick
pline 20.0 67 110.0 67 170.0 78 230.0 78 330.0 67 390.0 67 thick
arrow 30 89 64 89 red
dim 90.0 67 90.0 111 ""
text 94 86.4 "b1" left size=7
dim 200.0 78 200.0 100 ""
text 204 86.4 "b2" left size=7
text 396 86.4 "plan" left bold size=7
poly 20 7 390 7 390 33 320 32 292 29 276 23 262 15 230 19 190 27 150 35 110 40 20 41 thin fill=blue
line 20 7 390 7 thick
pline 20.0 41 110.0 40 150.0 35 190.0 27 230.0 19 262.0 15 276.0 23 292.0 29 320.0 32 390.0 33 navy
dim 80.0 7 80.0 40.4 ""
text 76 21.1 "H" right size=7
poly 41.4 45.2 46.6 45.2 44 40.8 thin fill=white
line 41.7 38.6 46.3 38.6 thin
line 42.8 37 45.2 37 thin
text 286 42.4 "standing wave" center size=6.8
text 396 18.4 "section" left bold size=7
text 200 32.4 "critical flow" center size=6.6
:::

**Not-modular** (drowned) flume: the depths at the inlet and at the throat are both measured: Q = C_{d} A_{1}A_{2}√(2gh)/√(A_{1}^{2} − A_{2}^{2}), h = difference of the levels.

**Standing wave (modular) flume:** the flow in the throat is critical and a jump forms after it. Only the depth H at the inlet is measured: **Q = 1.705 C_{d} b_{2} H^{3/2}**.

**Procedure:** note the width b_{2} of the throat; open the valve; read the bed level and the water level with a point gauge; measure Q with the measuring tank or a venturimeter; repeat for five discharges; calculate C_{d}.

Specimen values for b_{2} = 100 mm:

| H (m) | Q_{act} (l/s) | Q_{th} = 1.705 b_{2} H^{3/2} (l/s) | C_{d} |
|---|---|---|---|
| 0.12 | 6.86 | 7.09 | 0.968 |
| 0.16 | 10.60 | 10.91 | 0.971 |
| 0.20 | 14.90 | 15.25 | 0.977 |

# 4.9 Practice (with answers)

:::panel
1. A rectangular channel is 4 m wide and 1.5 m deep. Find the hydraulic mean depth. (**0.857 m**)
2. The most economical rectangular section has y = 1.8 m, i = 1 in 1600, C = 50. Find V. (**1.186 m/s**)
3. q = 2 m^{2}/s. Find the critical depth and the minimum specific energy. (**0.742 m; 1.112 m**)
4. A circular sewer has D = 1.5 m. Find the depths for maximum velocity and for maximum discharge. (**1.215 m; 1.425 m**)
5. V_{1} = 5 m/s and y_{1} = 0.4 m. Find F_{1} and the depth after the jump. (**2.52; 1.242 m**)
6. Water flows at 3 m/s with a depth of 0.8 m. Which type of flow is it? (**F = 1.07, super-critical**)
7. Give the width of the best rectangular section with a depth of 0.9 m. (**1.8 m**)
8. The conjugate depths are 0.3 m and 1.8 m. Find the loss of head. (**1.5625 m**)
9. What is the best side angle of a trapezoidal section? (**60° to the horizontal**)
10. Which profile forms behind a dam on a mild slope? (**M1, a backwater curve**)
:::

# 4.10 Quick Revision

:::panel
**Uniform flow:** V = C√(mi); Manning: V = m^{2/3}i^{1/2}/N; m = A/P.
**Best sections:** rectangle b = 2y, m = y/2; trapezium half top width = sloping side, m = y/2, best angle 60°; triangle 45°, m = y/(2√2); circle y = 0.81D (velocity), 0.95D (discharge).
**Specific energy:** E = y + q^{2}/(2gy^{2}); y_{c} = (q^{2}/g)^{1/3}; E_{min} = 1.5y_{c}; V_{c} = √(gy_{c}).
**Froude number:** F = V/√(gy); below 1 sub-critical, above 1 super-critical.
**Hydraulic jump:** y_{2} = (y_{1}/2)(√(1 + 8F_{1}^{2}) − 1), h_{L} = (y_{2} − y_{1})^{3}/(4y_{1}y_{2}).
**GVF:** dy/dx = (S_{o} − S_{e})/(1 − F^{2}); L = (E_{2} − E_{1})/(S_{o} − S_{e}).
**Profiles:** M1, M2, M3, S1, S2, S3, C1, C3, H2, H3, A2, A3.
:::

# 4.11 Important Exam Questions

:::panel
1. Differentiate between open channel flow and pipe flow. Classify the flow in open channels.
2. Derive Chezy's formula for uniform flow. State the formulas of Bazin, Kutter and Manning.
3. What is a most economical section? Derive the conditions for a rectangular channel.
4. Derive the conditions for the most economical trapezoidal channel. Show that the best side slope is 60°.
5. Derive the condition for the most economical triangular channel.
6. Derive the conditions for the maximum velocity and the maximum discharge in a circular channel.
7. Define specific energy. Draw the specific energy curve and explain alternate depths and critical depth.
8. Derive the expressions for the critical depth, the critical velocity and the minimum specific energy.
9. What is a hydraulic jump? Derive the expression for the conjugate depth.
10. Derive the loss of energy in a hydraulic jump. State the types and the applications of the jump.
11. Derive the dynamic equation of gradually varied flow with its assumptions.
12. Explain the classification of the surface profiles of gradually varied flow with sketches.
13. What is afflux? Explain the backwater curve and its length.
:::
