---
code: BCV402
subject: Fluid Mechanics and Hydraulics
scheme: VTU 2022 Scheme
module: 3
title: Orifices, Notches and Flow through Pipes
syllabus: Classification of orifice and mouthpiece, hydraulic coefficients, discharge over rectangular, triangular and Cipoletti notch. Flow through pipes - major and minor losses, pipes in series and parallel, equivalent pipe, concept of water hammer and surge tanks.
---

# 3.1 Orifices and Their Classification

An **orifice** is a small opening of any shape in the side or the bottom of a tank, through which a liquid flows. It is used to measure the discharge.

| Classified by | Types |
|---|---|
| **Size** | **Small** (head H greater than 5 times the depth of the orifice), **large** (head less than 5 times the depth) |
| **Shape** | Circular, rectangular, triangular, square |
| **Upstream edge** | Sharp-edged, bell-mouthed (rounded) |
| **Condition of discharge** | **Free** (jet goes into the air), **submerged** or drowned (jet goes into the liquid): fully or partly |

# 3.2 Flow through an Orifice and Hydraulic Coefficients

:::fig Flow through an orifice (left) and the vena contracta (right)
type: draw
size: 460 139
poly 40 23 130 23 130 115 40 115 thin fill=blue
pline 40.0 133 40.0 23 130.0 23 130.0 57 thick
pline 130.0 69 130.0 133 thick
poly 58.6 120.8 65.4 120.8 62 115 thin fill=white
line 58.9 112.8 65.1 112.8 thin
line 60.5 111.2 63.5 111.2 thin
text 82 118.4 "1" center bold size=7.4
poly 130 69 135 67.6 142 67.2 150 67 158 66.5 166 65.5 174 64.2 182 62.5 190 60.4 198 57.9 206 55 214 51.8 222 48.1 230 44.1 238 39.6 246 34.8 246 25.6 238 30.5 230 35 222 39.1 214 42.8 206 46.1 198 49.1 190 51.6 182 53.8 174 55.6 166 57 158 58 150 58.6 142 58.8 135 58.4 130 57 thin fill=blue
line 140 75 140 55 dash
line 140 65 166 95 thin
dot 140.0 65
text 169 92.4 "vena contracta, section 2" left size=6.8
dim 28.0 63 28.0 115 ""
text 24 86.4 "H" right size=7
line 24 63 130 63 cons
line 130 63 242 63 center
dim 214.0 47.3 214.0 63 ""
text 218 52.5 "y" left size=7.2
dim 142.0 35.3 214.0 35.3 ""
text 178 25.7 "x" center size=7.2
line 142 57 142 32.3 cons
arrow 74 96.6 118 74.2 navy
arrow 74 63 118 63 navy
arrow 74 29.4 118 51.8 navy
poly 326 79 334 79 334 119 326 119 thin fill=grey
poly 326 7 334 7 334 47 326 47 thin fill=grey
pline 284.0 95 310.0 85 330.0 79 344.0 75 358.0 74 400.0 74 navy
pline 284.0 31 310.0 41 330.0 47 344.0 51 358.0 52 400.0 52 navy
arrow 286 63 320 63 red
line 358 83 358 33 dash
text 364 60.4 "area of the jet = Cc × a" left size=6.8
dim 334.0 29 358.0 29 ""
text 346 19.4 "d/2" center size=7
text 328 124.4 "orifice, area a, diameter d" center size=6.8
:::

The particles come from all sides and cannot turn suddenly at the edge. So the jet becomes narrower outside the tank. The section where the jet is narrowest and the streamlines are parallel is the **vena contracta**. For a circular orifice it is at a distance of about **half the diameter** from the orifice.

**Velocity (Torricelli's theorem).** Bernoulli between the point 1 at the free surface and the point 2 at the vena contracta, both at the pressure of the atmosphere, with V_{1} nearly zero: H = V_{2}^{2}/(2g). So the **theoretical velocity** is

:::panel
V_{th} = √(2gH)
:::

**Hydraulic coefficients**

| Coefficient | Definition | Value for a sharp-edged orifice |
|---|---|---|
| **Velocity** C_{v} | Actual velocity at the vena contracta/theoretical velocity = V/√(2gH) | 0.95 to 0.99, usually 0.98 |
| **Contraction** C_{c} | Area of the jet at the vena contracta/area of the orifice = a_{c}/a | 0.61 to 0.69, usually 0.64 |
| **Discharge** C_{d} | Actual discharge/theoretical discharge = Q/(a√(2gH)) | 0.61 to 0.65, usually 0.62 |

Actual discharge = actual area × actual velocity = C_{c}a × C_{v}√(2gH). Therefore:

:::panel
C_{d} = C_{c} × C_{v}
Q = C_{d} a √(2gH)
:::

**Coefficient of resistance** C_{r} = loss of head in the orifice/head available as kinetic energy = 1/C_{v}^{2} − 1. Loss of head = H (1 − C_{v}^{2}).

## 3.2.1 Experimental determination of the coefficients

- **C_{d}:** measure the time t for a rise R in a measuring tank of area A. Q = AR/t, C_{d} = Q/(a√(2gH)).
- **C_{v}:** measure the horizontal distance x and the vertical distance y of a point of the jet from the vena contracta. A particle needs the time t: x = Vt and y = ½gt^{2}. Without t: y = gx^{2}/(2V^{2}), so V = √(gx^{2}/(2y)). Then:

:::panel
C_{v} = V/√(2gH) = x/√(4yH)
:::

- **C_{c}:** from C_{c} = C_{d}/C_{v}, or by measuring the diameter of the jet with a micrometer contraction gauge.

:::note Example 1 (hydraulic coefficients)
A circular orifice of 40 mm diameter works under a head of 1.6 m. The discharge is 4.3 litres per second. The jet falls 370 mm in a horizontal distance of 1.5 m. Find C_{v}, C_{d} and C_{c}.
C_{v} = x/√(4yH) = 1.5/√(4 × 0.37 × 1.6) = **0.975**.
V_{th} = √(19.62 × 1.6) = 5.603 m/s; a = 1.2566 × 10^{−3} m^{2}. C_{d} = 0.0043/(1.2566 × 10^{−3} × 5.603) = **0.611**.
C_{c} = 0.611/0.975 = **0.627**.
:::

## 3.2.2 Large and submerged orifices

**Large rectangular orifice.** The velocity is not the same over the depth of the opening. Take a strip of the thickness dh at the depth h below the surface: dQ = C_{d} b dh √(2gh). Integrate from the top edge (H_{1}) to the bottom edge (H_{2}):

:::panel
Q = (2/3) C_{d} b √(2g) (H_{2}^{3/2} − H_{1}^{3/2})
:::

**Fully submerged orifice.** The downstream water stands above the opening. The head is the difference of the levels H everywhere: **Q = C_{d} b (H_{2} − H_{1}) √(2gH)**.

:::note Example 2 (large orifice)
A rectangular orifice is 1.5 m wide and 1 m deep. Its upper edge is 2 m below the water surface. C_{d} = 0.62. Find the discharge.
Q = (2/3) × 0.62 × 1.5 × √19.62 × (3^{1.5} − 2^{1.5}) = 2.746 × (5.196 − 2.828) = **6.50 m^{3}/s**.
As a small orifice (head 2.5 m at the centre): 0.62 × 1.5 × √(19.62 × 2.5) = 6.51 m^{3}/s, nearly the same.
:::

# 3.3 Mouthpieces

A **mouthpiece** is a short pipe attached to an orifice, with a length of **two to three times** its diameter. It increases the discharge.

**Classification:** by position: **external** or **internal** (re-entrant); by shape: **cylindrical, convergent, convergent-divergent**; by the condition at the outlet: **running full** or **running free**.

:::fig Mouthpieces
type: draw
size: 460 117.6
poly 8 25.6 60 25.6 60 99.6 8 99.6 thin fill=blue
poly 23.4 104 28.6 104 26 99.6 thin fill=white
line 23.7 97.4 28.3 97.4 thin
line 24.8 95.8 27.2 95.8 thin
poly 60 65.6 106 65.6 106 45.6 60 45.6 thin fill=blue
pline 60.0 111.6 60.0 65.6 106.0 65.6 thick
pline 60.0 19.6 60.0 45.6 106.0 45.6 thick
pline 60.0 65.6 68.0 62.6 76.0 61.8 86.0 63.2 96.0 65.6 navy
pline 60.0 45.6 68.0 48.6 76.0 49.4 86.0 48 96.0 45.6 navy
text 64 7 "(a) external cylindrical" center bold size=6.8
line 76 61.6 82 81.6 thin
text 84 83 "vena contracta" center size=6.4
poly 130 25.6 182 25.6 182 99.6 130 99.6 thin fill=blue
poly 145.4 104 150.6 104 148 99.6 thin fill=white
line 145.7 97.4 150.3 97.4 thin
line 146.8 95.8 149.2 95.8 thin
poly 182 71.6 188 65.6 194 63.6 202 63.6 238 69.6 238 41.6 202 47.6 194 47.6 188 45.6 182 39.6 thin fill=blue
pline 182.0 111.6 182.0 71.6 182.0 71.6 188.0 65.6 194.0 63.6 202.0 63.6 238.0 69.6 thick
pline 182.0 19.6 182.0 39.6 182.0 39.6 188.0 45.6 194.0 47.6 202.0 47.6 238.0 41.6 thick
text 186 7 "(b) convergent-divergent" center bold size=6.8
poly 254 25.6 306 25.6 306 99.6 254 99.6 thin fill=blue
poly 269.4 104 274.6 104 272 99.6 thin fill=white
line 269.7 97.4 274.3 97.4 thin
line 270.8 95.8 273.2 95.8 thin
poly 288 45.6 306 45.6 306 65.6 288 65.6 thin fill=white
pline 306.0 111.6 306.0 65.6 288.0 65.6 thick
pline 306.0 19.6 306.0 45.6 288.0 45.6 thick
poly 288 65.6 298 61.6 330 61.6 330 49.6 298 49.6 288 45.6 thin fill=blue
text 294 7 "(c) Borda, free" center bold size=6.8
poly 362 25.6 414 25.6 414 99.6 362 99.6 thin fill=blue
poly 377.4 104 382.6 104 380 99.6 thin fill=white
line 377.7 97.4 382.3 97.4 thin
line 378.8 95.8 381.2 95.8 thin
poly 380 45.6 414 45.6 414 65.6 380 65.6 thin fill=white
pline 414.0 111.6 414.0 65.6 380.0 65.6 thick
pline 414.0 19.6 414.0 45.6 380.0 45.6 thick
poly 380 65.6 414 65.6 434 65.6 434 45.6 414 45.6 380 45.6 thin fill=blue
pline 380.0 65.6 388.0 62.1 395.0 62.6 408.0 65.6 navy
pline 380.0 45.6 388.0 49.1 395.0 48.6 408.0 45.6 navy
text 402 7 "(d) Borda, full" center bold size=6.8
:::

**External cylindrical mouthpiece.** The jet contracts to a_{c} = 0.62a and then expands and fills the pipe. The loss at the sudden expansion is

h_{L} = (V_{c} − V_{1})^{2}/(2g), with V_{c} = V_{1}/0.62: h_{L} = 0.375 V_{1}^{2}/(2g)

Bernoulli between the free surface and the outlet: H = V_{1}^{2}/(2g) + 0.375 V_{1}^{2}/(2g) = 1.375 V_{1}^{2}/(2g). So **V_{1} = 0.855√(2gH)**. C_{c} is 1 at the outlet, and C_{d} = 0.855 (in practice about 0.82).

**Pressure at the vena contracta** (absolute head): H_{c} = H_{a} − 0.89H. It is below the atmosphere, so more liquid is sucked in. This is why the discharge is greater than that of an orifice with the same area. If H is too large, the pressure falls to the vapour pressure and the jet separates.

| Mouthpiece | C_{d} | Remark |
|---|---|---|
| Sharp-edged orifice (for comparison) | 0.62 | – |
| **External cylindrical** | 0.855 | Small vacuum at the vena contracta |
| **Convergent** (angle about 13.5°) | 0.95 | Used for fire hoses |
| **Convergent-divergent** | nearly 1.0 (on the throat area) | Largest discharge, no loss by sudden expansion |
| **Internal (Borda), running free** | 0.50 | Length equal to the diameter; the jet does not touch the wall |
| **Internal, running full** | 0.707 | Length about 3 times the diameter |

**Borda's mouthpiece running free.** Force on the opening = change of momentum per second: ρgH × a = ρ a_{c} V^{2}, with V^{2} = 2gH. So a_{c} = a/2 and **C_{c} = 0.5**.

:::note Example 3 (comparison)
An opening of 100 mm diameter works under a head of 4 m. Find the discharge with (a) an external cylindrical mouthpiece, (b) an internal mouthpiece running free, (c) running full. (d) Find the absolute pressure head at the vena contracta in (a), if the atmosphere is 10.3 m of water.
a√(2gH) = 0.007854 × 8.859 = 0.06958 m^{3}/s.
(a) 0.855 × 0.06958 = **0.0595 m^{3}/s**. (b) 0.5 × 0.06958 = **0.0348 m^{3}/s**. (c) 0.707 × 0.06958 = **0.0492 m^{3}/s**.
(d) H_{c} = 10.3 − 0.89 × 4 = **6.74 m of water**.
:::

# 3.4 Notches and Weirs

A **notch** is an opening in the side of a tank or a small channel, so that the liquid surface is **below the top edge** of the opening. It is usually a metal plate. A **weir** is a structure of concrete or masonry across a river, over which the water flows. The sheet of water is the **nappe** (vein), and the edge over which it flows is the **crest** (sill).

| Classified by | Types |
|---|---|
| **Shape** | Rectangular, triangular (V-notch), trapezoidal (Cipolletti), stepped |
| **Effect of the sides** | With end contractions, without end contractions (suppressed) |
| **Crest** | Sharp-crested, broad-crested, narrow-crested, ogee-shaped |
| **Discharge condition** | Free, submerged (drowned) |

## 3.4.1 Rectangular notch

:::fig Rectangular notch
type: draw
size: 460 123.6
poly 15 17.6 205 17.6 205 117.6 15 117.6 thin fill=grey
poly 60 57.6 160 57.6 160 117.6 60 117.6 thin fill=white
poly 60 57.6 160 57.6 160 99.6 60 99.6 thin fill=blue
poly 60 79.6 160 79.6 160 84.6 60 84.6 thin fill=pink
poly 69.4 104 74.6 104 72 99.6 thin fill=white
line 69.7 97.4 74.3 97.4 thin
line 70.8 95.8 73.2 95.8 thin
dim 60.0 47.6 160.0 47.6 ""
text 110 38 "L" center size=7
dim 174.0 57.6 174.0 99.6 ""
text 178 76 "H" left size=7
line 160 99.6 178 99.6 cons
line 160 57.6 178 57.6 cons
dim 120.0 84.6 120.0 99.6 ""
text 124 90 "h" left size=7
text 100 71 "dh" center size=6.6
text 110 7 "(a) front view" center bold size=7
poly 250 17.6 330 17.6 330 57.6 340 53.6 352 41.6 360 19.6 374 19.6 364 45.6 352 67.6 334 83.6 314 93.6 250 99.6 thin fill=blue
poly 330 17.6 335 17.6 335 57.6 330 57.6 thin fill=grey
text 378 55 "nappe" left size=6.8
line 333 56.6 300 35.6 thin
dot 333.0 56.6
text 297 33 "crest" right size=6.8
line 240 99.6 360 99.6 dash
dim 296.0 57.6 296.0 99.6 ""
text 292 76 "H" right size=7
line 292 57.6 332 57.6 cons
poly 263.4 104 268.6 104 266 99.6 thin fill=white
line 263.7 97.4 268.3 97.4 thin
line 264.8 95.8 267.2 95.8 thin
text 310 7 "(b) section" center bold size=7
:::

L is the length of the crest, H the head over the crest. Take a strip of the thickness dh at the depth h below the water surface.

Area of the strip = L dh. Theoretical velocity = √(2gh). dQ = C_{d} L dh √(2gh)

Q = C_{d} L √(2g) ∫ h^{1/2} dh, from 0 to H

:::panel
Q = (2/3) C_{d} L √(2g) H^{3/2}
:::

**Corrections**

- **End contractions** (Francis): each end contraction makes the crest shorter by 0.1H. With n end contractions: Q = (2/3) C_{d} √(2g) (L − 0.1nH) H^{3/2}. With C_{d} = 0.623: **Q = 1.84 (L − 0.1nH) H^{3/2}**.
- **Velocity of approach** V_{a} = Q/(area of the channel). It adds the head h_{a} = V_{a}^{2}/(2g). H^{3/2} is replaced by ((H + h_{a})^{3/2} − h_{a}^{3/2}).
- **Bazin's formula:** Q = m L √(2g) H^{3/2} with m = 0.405 + 0.003/H.

:::note Example 4 (rectangular notch and weir)
(a) Find the discharge over a rectangular notch 2 m long under a head of 300 mm, C_{d} = 0.62. (b) A weir 6 m long with two end contractions works under a head of 0.4 m. Find the discharge with Francis' formula.
(a) Q = (2/3) × 0.62 × 2 × √19.62 × 0.3^{1.5} = **0.602 m^{3}/s**.
(b) Q = 1.84 × (6 − 0.1 × 2 × 0.4) × 0.4^{1.5} = 1.84 × 5.92 × 0.253 = **2.756 m^{3}/s**.
:::

## 3.4.2 Triangular notch (V-notch)

:::fig Triangular notch
type: draw
size: 460 117
poly 10 7 210 7 210 111 10 111 thin fill=grey
poly 110 21 176 111 44 111 thin fill=white
poly 110 21 161.3 91 58.7 91 thin fill=blue
poly 79.2 63 140.8 63 144.5 68 75.5 68 thin fill=pink
poly 77.4 95.4 82.6 95.4 80 91 thin fill=white
line 77.7 88.8 82.3 88.8 thin
line 78.8 87.2 81.2 87.2 thin
pline 121.8 37.2 120.3 38.2 118.7 39 117.0 39.7 115.3 40.3 113.6 40.7 111.8 40.9 110.0 41 108.2 40.9 106.4 40.7 104.7 40.3 103.0 39.7 101.3 39 99.7 38.2 98.2 37.2 thin
text 110 46.4 "θ" center size=6.8
dim 222.0 21 222.0 91 ""
text 226 32.4 "H" left size=7
line 110 21 226 21 cons
line 161 91 226 91 cons
dim 110.0 68 110.0 91 ""
text 114 77.4 "h" left size=7
line 136.8 65.5 250 57 thin
dot 136.8 65.5
text 253 54.4 "width of the strip = 2(H − h) tan(θ/2)" left size=6.8
text 250 43.4 "thickness dh" left size=6.8
:::

θ is the angle of the notch. At the depth h the width of the strip is 2(H − h) tan(θ/2).

dQ = C_{d} × 2(H − h) tan(θ/2) dh × √(2gh)

Q = 2C_{d} tan(θ/2) √(2g) ∫ (H h^{1/2} − h^{3/2}) dh = 2C_{d} tan(θ/2) √(2g) × (2/3 − 2/5) H^{5/2}

:::panel
Q = (8/15) C_{d} tan(θ/2) √(2g) H^{5/2}
For θ = 90° and C_{d} = 0.6: Q = 1.417 H^{5/2}
:::

**Advantages over a rectangular notch**

- The formula for a right-angled notch is simple: only one reading H.
- For small discharges the head is larger, so the reading is more accurate.
- C_{d} is nearly constant for all heads.
- Ventilation of the nappe is not necessary.

**Effect of an error in H.** From Q = K H^{3/2}: dQ/Q = 1.5 dH/H for the rectangular notch. From Q = K H^{5/2}: dQ/Q = 2.5 dH/H for the triangular notch. So an error of 1% in H gives an error of 1.5% or 2.5% in Q.

:::note Example 5 (triangular notch)
Water flows over a rectangular notch 1 m long with a head of 150 mm (C_{d} = 0.62). The same discharge then passes a right-angled triangular notch (C_{d} = 0.59). Find the head over the triangular notch.
Q = (2/3) × 0.62 × 1 × √19.62 × 0.15^{1.5} = 0.10636 m^{3}/s.
0.10636 = (8/15) × 0.59 × 1 × √19.62 × H^{5/2} = 1.3938 H^{5/2}. H^{5/2} = 0.07631, H = **0.357 m**.
:::

## 3.4.3 Cipolletti notch

A **Cipolletti notch** is a trapezoidal notch with side slopes of **1 horizontal to 4 vertical**. The two triangular parts at the sides give just the discharge that is lost by the two end contractions. So the simple formula without a correction can be used:

:::panel
Q = (2/3) C_{d} L √(2g) H^{3/2} (C_{d} = 0.63: Q = 1.86 L H^{3/2})
:::

:::fig Cipolletti notch
type: draw
size: 460 123.4
poly 10 7 230 7 230 105 10 105 thin fill=grey
poly 70 35 170 35 187.5 105 52.5 105 thin fill=white
poly 70 35 170 35 183.5 89 56.5 89 thin fill=blue
poly 81.4 93.4 86.6 93.4 84 89 thin fill=white
line 81.7 86.8 86.3 86.8 thin
line 82.8 85.2 85.2 85.2 thin
line 170 35 170 89 dash
line 70 35 70 89 dash
dim 70.0 27 170.0 27 ""
text 120 17.4 "L" center size=7
dim 242.0 35 242.0 89 ""
text 246 59.4 "H" left size=7
line 170 35 246 35 cons
line 183 89 246 89 cons
poly 310 35 328 107 310 107 thin fill=cream
text 319 111.4 "1" center size=7
text 305 68.4 "4" right size=7
text 334 68.4 "side slope 1 horizontal" left size=6.8
text 334 59.4 "to 4 vertical" left size=6.8
:::

**Why 1 to 4?** Loss by two end contractions = (2/3) C_{d} (0.2H) √(2g) H^{3/2}. Gain by the triangular parts = (8/15) C_{d} tan(θ/2) √(2g) H^{5/2}. When both are equal: tan(θ/2) = (2/3) × 0.2 × (15/8) = **1/4**, θ/2 = 14°2′.

:::note Example 6 (Cipolletti notch)
A Cipolletti notch has a crest of 0.6 m and a head of 250 mm. C_{d} = 0.63. Find the discharge.
Q = (2/3) × 0.63 × 0.6 × √19.62 × 0.25^{1.5} = **0.1395 m^{3}/s**.
:::

## 3.4.4 Broad-crested weir

The crest is wide (more than half of the head H). The discharge is greatest when the depth over the crest is h = (2/3)H, the critical depth:

:::panel
Q_{max} = 1.705 C_{d} L H^{3/2}
:::

:::note Example 7 (broad-crested weir)
A broad-crested weir is 20 m long with a head of 0.6 m, C_{d} = 0.95. Find the maximum discharge.
Q = 1.705 × 0.95 × 20 × 0.6^{1.5} = **15.06 m^{3}/s**. The depth over the crest is (2/3) × 0.6 = 0.4 m.
:::

# 3.5 Flow through Pipes: Losses of Energy

| Major loss | Minor losses |
|---|---|
| Loss by **friction** along the whole length | Losses where the **velocity changes** in size or direction |
| Darcy-Weisbach formula, Chezy's formula | Sudden enlargement, sudden contraction, entrance, exit, bends, valves and fittings, obstruction |
| Large in long pipes | Small in long pipes, important in short pipes |

## 3.5.1 Major loss: Darcy-Weisbach formula

:::fig Forces on the fluid between two sections of a pipe
type: draw
size: 460 92.6
poly 60 44.6 360 44.6 360 80.6 60 80.6 thin fill=blue
line 60 80.6 360 80.6 thick
line 60 44.6 360 44.6 thick
line 110 86.6 110 38.6 dash
text 110 28 "1" center bold size=7.4
line 310 86.6 310 38.6 dash
text 310 28 "2" center bold size=7.4
arrow 70 62.6 106 62.6 red
text 88 67 "p1 A" center size=7
arrow 350 62.6 314 62.6 red
text 334 67 "p2 A" center size=7
arrow 150 62.6 196 62.6 navy
text 173 67 "V" center size=7.2
arrow 270 49.6 214 49.6 gold
arrow 270 75.6 214 75.6 gold
text 240 60 "friction F" center size=6.8
dim 110.0 16.6 310.0 16.6 ""
text 210 7 "L" center size=7
dim 384.0 44.6 384.0 80.6 ""
text 388 60 "d" left size=7
:::

**Derivation.** Take a horizontal pipe of the diameter d with steady flow. Between the sections 1 and 2 at the distance L the pressure falls from p_{1} to p_{2}. Bernoulli with V_{1} = V_{2} and z_{1} = z_{2} gives h_{f} = (p_{1} − p_{2})/(ρg).

Frictional resistance F = f′ × wetted area × V^{2} = f′ × πdL × V^{2}, with f′ = resistance per unit area at unit velocity (Froude).

Equilibrium: (p_{1} − p_{2}) × πd^{2}/4 = f′ πdL V^{2}, so p_{1} − p_{2} = 4f′LV^{2}/d

h_{f} = (4f′/(ρg)) × LV^{2}/d. Put f′/ρ = f/2:

:::panel
h_{f} = 4 f L V^{2}/(2 g d)
f = coefficient of friction: 16/Re for laminar flow (Re below 2000), 0.0791/Re^{1/4} for turbulent flow in smooth pipes
:::

Many books write h_{f} = f L V^{2}/(2gd) with the **friction factor** 4f. Always check which of the two is given.

**Chezy's formula:** V = C √(m i), with C = Chezy's constant, m = A/P = d/4 the hydraulic mean depth, and i = h_{f}/L the loss of head per unit length.

:::note Example 8 (loss by friction)
Water flows at 3 m/s in a pipe of 300 mm diameter and 50 m length. Find the loss of head with (a) the Darcy formula, ν = 0.01 stoke, (b) Chezy's formula, C = 60.
(a) Re = 3 × 0.3/10^{−6} = 9 × 10^{5}. f = 0.0791/(9 × 10^{5})^{0.25} = 0.00257. h_{f} = 4 × 0.00257 × 50 × 9/(19.62 × 0.3) = **0.785 m**.
(b) m = 0.075 m. 3 = 60√(0.075i), so i = 0.0333. h_{f} = 0.0333 × 50 = **1.667 m** (an old, rough pipe).
:::

## 3.5.2 Minor losses

:::fig Sudden enlargement and sudden contraction
type: draw
size: 460 117
poly 20 79.6 90 79.6 90 95.6 200 95.6 200 39.6 90 39.6 90 55.6 20 55.6 thin fill=blue
pline 20.0 79.6 90.0 79.6 90.0 95.6 200.0 95.6 thick
pline 20.0 55.6 90.0 55.6 90.0 39.6 200.0 39.6 thick
pline 90.0 79.6 110.0 82.6 130.0 89.6 150.0 95.6 navy
ellipse 103 88.6 9 4 thin
pline 90.0 55.6 110.0 52.6 130.0 45.6 150.0 39.6 navy
ellipse 103 46.6 9 4 thin
arrow 26 67.6 56 67.6 red
text 70 65 "V1" center size=7.2
arrow 156 67.6 180 67.6 red
text 190 65 "V2" center size=7.2
line 82 87.6 82 47.6 dash
text 82 38 "1" center bold size=7
line 152 101.6 152 33.6 dash
text 152 24 "2" center bold size=7
text 104 105 "eddies: loss of energy" center size=6.6
text 110 7 "(a) sudden enlargement" center bold size=7
poly 260 95.6 340 95.6 340 79.6 440 79.6 440 55.6 340 55.6 340 39.6 260 39.6 thin fill=blue
pline 260.0 95.6 340.0 95.6 340.0 79.6 440.0 79.6 thick
pline 260.0 39.6 340.0 39.6 340.0 55.6 440.0 55.6 thick
pline 320.0 89.6 340.0 79.6 352.0 75.2 362.0 74.6 376.0 76.1 392.0 79.6 navy
pline 320.0 45.6 340.0 55.6 352.0 60 362.0 60.6 376.0 59.1 392.0 55.6 navy
arrow 270 67.6 294 67.6 red
text 306 65 "V1" center size=7.2
arrow 396 67.6 420 67.6 red
text 430 65 "V2" center size=7.2
line 362 74.6 372 101.6 thin
dot 362.0 74.6
text 375 99 "vena contracta" left size=6.8
text 350 7 "(b) sudden contraction" center bold size=7
:::

**Sudden enlargement.** Take the sections 1 (just before) and 2 (after the eddies). The pressure p_{1} also acts on the ring area A_{2} − A_{1}.

Net force = p_{1}A_{1} + p_{1}(A_{2} − A_{1}) − p_{2}A_{2} = (p_{1} − p_{2})A_{2}

Change of momentum per second = ρA_{2}V_{2}(V_{2} − V_{1})

So (p_{1} − p_{2})/(ρg) = (V_{2}^{2} − V_{1}V_{2})/g. Bernoulli: h_{e} = (p_{1} − p_{2})/(ρg) + (V_{1}^{2} − V_{2}^{2})/(2g). Together:

:::panel
h_{e} = (V_{1} − V_{2})^{2}/(2g) (Borda-Carnot)
:::

**Sudden contraction.** The jet first contracts to C_{c}A_{2} and then expands. The loss is due to this expansion: h_{c} = (V_{2}^{2}/(2g)) × (1/C_{c} − 1)^{2}. With C_{c} = 0.62 this is 0.375 V_{2}^{2}/(2g). When C_{c} is not given, use 0.5 V_{2}^{2}/(2g).

| Minor loss | Formula |
|---|---|
| **Sudden enlargement** | (V_{1} − V_{2})^{2}/(2g) |
| **Sudden contraction** | 0.5 V_{2}^{2}/(2g) |
| **Entrance** of a pipe from a tank | 0.5 V^{2}/(2g) |
| **Exit** of a pipe | V^{2}/(2g) |
| **Bend** or **fitting** | k V^{2}/(2g), k depends on the angle, the radius or the type of valve |
| **Obstruction** of the area a in a pipe of the area A | (V^{2}/(2g)) × (A/(C_{c}(A − a)) − 1)^{2} |
| **Gradual** enlargement or contraction | k (V_{1} − V_{2})^{2}/(2g), small |

:::note Example 9 (sudden enlargement)
A horizontal pipe carries 0.25 m^{3}/s of water. Its diameter is suddenly enlarged from 200 mm to 400 mm. The pressure in the smaller pipe is 118 kN/m^{2}. Find the loss of head and the pressure in the larger pipe.
V_{1} = 0.25/0.031416 = 7.958 m/s, V_{2} = 1.989 m/s. h_{e} = (7.958 − 1.989)^{2}/19.62 = **1.816 m**.
p_{2}/(ρg) = 118/9.81 + 7.958^{2}/19.62 − 1.989^{2}/19.62 − 1.816 = 12.03 + 3.228 − 0.202 − 1.816 = 13.24 m.
p_{2} = 9.81 × 13.24 = **129.9 kN/m^{2}**. The pressure rises although energy is lost.
:::

# 3.6 Hydraulic Gradient Line and Total Energy Line

- **Hydraulic gradient line (HGL):** the line that joins the piezometric heads p/(ρg) + z along the pipe.
- **Total energy line (TEL):** the line that joins the total heads p/(ρg) + V^{2}/(2g) + z. It is above the HGL by the velocity head.

:::fig Energy line and hydraulic gradient line of a pipe from a tank
type: draw
size: 460 140.4
poly 20 33 80 33 80 115 20 115 thin fill=blue
pline 20.0 127 20.0 33 80.0 33 thick
poly 36.6 120.8 43.4 120.8 40 115 thin fill=white
line 36.9 112.8 43.1 112.8 thin
line 38.5 111.2 41.5 111.2 thin
poly 80 51 330 29 330 17 80 39 thin fill=blue
line 80 51 330 29 thick
line 80 39 330 17 thick
line 80 51 80 127 thick
arrow 296 26 328 23.2 red
pline 330.0 29 346.0 24 358.0 13 blue
pline 330.0 17 338.0 14 344.0 7 blue
pline 20.0 115 80.0 115 red
pline 80.0 115 80.0 110 330.0 32 red
pline 80.0 101 330.0 23 navy
line 80 115 400 115 dash
text 404 112.4 "level of the tank" left size=6.8
line 200 72.6 232 95 thin
dot 200.0 72.6
text 235 92.4 "total energy line (TEL)" left size=6.8
line 236 52.3 262 77 thin
dot 236.0 52.3
text 265 74.4 "hydraulic gradient line (HGL)" left size=6.8
dim 374.0 32 374.0 115 ""
text 378 72.4 "losses" left size=6.8
line 330 32 378 32 cons
line 80 112 98 131 thin
dot 80.0 112
text 101 128.4 "loss at the entrance" left size=6.8
dim 388.0 23 388.0 32 ""
text 392 24.4 "V²/2g" left size=6.8
line 330 23 392 23 cons
:::

The TEL always falls in the direction of flow (except at a pump). It drops suddenly at every minor loss. The HGL can rise, for example at a sudden enlargement.

:::note Example 10 (pipe from a tank)
A pipe of 200 mm diameter and 50 m length is connected to a tank and discharges freely into the air 6 m below the water level. f = 0.009. Find the discharge with all losses.
H = 0.5V^{2}/(2g) + 4fLV^{2}/(2gd) + V^{2}/(2g). 4fL/d = 4 × 0.009 × 50/0.2 = 9.
6 = (0.5 + 9 + 1) V^{2}/19.62 = 10.5V^{2}/19.62. V = 3.348 m/s.
Q = 0.031416 × 3.348 = **0.1052 m^{3}/s**. Heads: entrance loss 0.286 m, friction 5.143 m, velocity head 0.571 m, sum 6.0 m.
:::

# 3.7 Pipes in Series and Equivalent Pipe

**Pipes in series** (compound pipe): pipes of different lengths and diameters are joined **end to end**.

:::fig Three pipes in series between two tanks
type: draw
size: 460 131
poly 14 39 64 39 64 115 14 115 thin fill=blue
pline 14.0 125 14.0 39 64.0 39 thick
poly 30.6 120.8 37.4 120.8 34 115 thin fill=white
line 30.9 112.8 37.1 112.8 thin
line 32.5 111.2 35.5 111.2 thin
poly 376 7 426 7 426 61 376 61 thin fill=blue
pline 376.0 7 426.0 7 426.0 75 thick
poly 402.6 66.8 409.4 66.8 406 61 thin fill=white
line 402.9 58.8 409.1 58.8 thin
line 404.5 57.2 407.5 57.2 thin
poly 64 58 170 49.8 170 47.3 262 40.3 262 45.8 376 37 376 17 262 25.8 262 31.3 170 38.3 170 35.8 64 44 thin fill=blue
pline 64.0 58 170.0 49.8 170.0 47.3 262.0 40.3 262.0 45.8 376.0 37 thick
pline 64.0 44 170.0 35.8 170.0 38.3 262.0 31.3 262.0 25.8 376.0 17 thick
line 64 58 64 125 thick
line 376 37 376 75 thick
text 117 60.3 "L1, d1, V1" center size=7
text 216 50.2 "L2, d2, V2" center size=7
text 319 47.8 "L3, d3, V3" center size=7
line 64 115 440 115 dash
dim 440.0 61 440.0 115 ""
text 444 85.4 "H" left size=7
line 426 61 444 61 cons
:::

:::panel
Discharge is the same: Q = A_{1}V_{1} = A_{2}V_{2} = A_{3}V_{3}
Losses are added: H = 4f_{1}L_{1}V_{1}^{2}/(2gd_{1}) + 4f_{2}L_{2}V_{2}^{2}/(2gd_{2}) + 4f_{3}L_{3}V_{3}^{2}/(2gd_{3}) (+ minor losses)
:::

**Equivalent pipe:** a pipe of **uniform diameter** d that has the **same loss of head and the same discharge** as a compound pipe. Its length is L = L_{1} + L_{2} + L_{3}.

With V = 4Q/(πd^{2}), each loss is h_{f} = 4f × 16Q^{2}L/(π^{2} × 2g × d^{5}). When f is the same everywhere, the common factors cancel:

:::panel
L/d^{5} = L_{1}/d_{1}^{5} + L_{2}/d_{2}^{5} + L_{3}/d_{3}^{5} (Dupuit's equation)
:::

:::note Example 11 (three pipes in series)
Two tanks with a difference of level of 12 m are connected by three pipes in series: 300 m of 300 mm, 170 m of 200 mm and 210 m of 400 mm diameter, with f = 0.005, 0.0052 and 0.0048. Find the discharge without minor losses.
V_{2} = V_{1}(0.3/0.2)^{2} = 2.25V_{1}; V_{3} = V_{1}(0.3/0.4)^{2} = 0.5625V_{1}.
12 = (V_{1}^{2}/19.62) × [20 + 17.68 × 2.25^{2} + 10.08 × 0.5625^{2}] = (V_{1}^{2}/19.62) × [20 + 89.5 + 3.19] = 112.7V_{1}^{2}/19.62.
V_{1} = 1.445 m/s. Q = 0.07069 × 1.445 = **0.1022 m^{3}/s**. (With all minor losses the factor is 118.9 and Q = 0.0995 m^{3}/s.)
:::

:::note Example 12 (equivalent pipe)
Three pipes in series: 800 m of 500 mm, 500 m of 400 mm and 400 m of 300 mm. Find the diameter of one pipe of 1700 m that replaces them.
1700/d^{5} = 800/0.5^{5} + 500/0.4^{5} + 400/0.3^{5} = 25 600 + 48 828 + 164 609 = 239 037.
d^{5} = 0.007112, d = 0.3719 m = **372 mm**.
:::

# 3.8 Pipes in Parallel

A main pipe divides into two or more branches, which join again. This increases the discharge.

:::fig Pipes in parallel
type: draw
size: 460 85
poly 100 51 134 79 296 79 330 51 322 43 312 43 286 65 144 65 118 43 108 43 thin fill=blue
poly 100 35 134 7 296 7 330 35 322 43 312 43 286 17 144 17 118 43 108 43 thin fill=blue
poly 40 51 100 51 112 43 100 35 40 35 thin fill=blue
poly 390 51 330 51 318 43 330 35 390 35 thin fill=blue
arrow 46 43 82 43 red
text 62 55.4 "Q" center bold size=7.4
arrow 344 43 380 43 red
text 362 55.4 "Q" center bold size=7.4
text 215 69.4 "Q1, L1, d1, V1" center size=7
text 215 9.4 "Q2, L2, d2, V2" center size=6.6
text 215 40.4 "the same loss of head" center size=6.8
:::

:::panel
Discharge is added: Q = Q_{1} + Q_{2}
Loss of head is the same in each branch: 4f_{1}L_{1}V_{1}^{2}/(2gd_{1}) = 4f_{2}L_{2}V_{2}^{2}/(2gd_{2})
:::

:::note Example 13 (parallel pipes)
Two parallel pipes, both 1500 m long, have the diameters 600 mm and 400 mm. The total discharge is 0.5 m^{3}/s, f = 0.005 for both. Find the discharge in each pipe and the loss of head.
Equal losses with equal f and L: Q_{1}^{2}/d_{1}^{5} = Q_{2}^{2}/d_{2}^{5}. Q_{1}/Q_{2} = (0.6/0.4)^{2.5} = 2.756.
Q_{2} = 0.5/3.756 = **0.133 m^{3}/s**, Q_{1} = **0.367 m^{3}/s**.
V_{1} = 0.367/0.2827 = 1.298 m/s. h_{f} = 4 × 0.005 × 1500 × 1.298^{2}/(19.62 × 0.6) = **4.29 m**.
:::

# 3.9 Water Hammer

When a valve at the end of a long pipe is closed **suddenly**, the moving water is stopped. Its momentum is destroyed and the pressure rises strongly. A **wave of high pressure** runs back along the pipe with the speed of sound C and gives a knocking noise. This is **water hammer**. It can burst the pipe.

:::fig Water hammer in a long pipe
type: draw
size: 460 106.6
poly 20 16.6 80 16.6 80 86.6 20 86.6 thin fill=blue
pline 20.0 100.6 20.0 16.6 80.0 16.6 80.0 30.6 thick
line 80 46.6 80 100.6 thick
poly 40.6 92.4 47.4 92.4 44 86.6 thin fill=white
line 40.9 84.4 47.1 84.4 thin
line 42.5 82.8 45.5 82.8 thin
poly 80 30.6 360 30.6 360 46.6 80 46.6 thin fill=blue
line 80 46.6 360 46.6 thick
line 80 30.6 360 30.6 thick
poly 297 30.6 339 30.6 339 46.6 297 46.6 thin fill=pink
line 297 30.6 297 46.6 red
arrow 292 58.6 240 58.6 red
text 266 63 "pressure wave, velocity C" center size=6.8
arrow 110 38.6 160 38.6 navy
text 170 36 "V" left size=7.2
poly 344 28.6 352 28.6 352 48.6 344 48.6 thin fill=grey
line 348 48.6 348 62.6 navy
line 340 62.6 356 62.6 navy
text 362 60 "valve, closed suddenly" left size=6.8
dim 80.0 16.6 340.0 16.6 ""
text 210 7 "L" center size=7
line 320 36.6 372 30.6 thin
dot 320.0 36.6
text 375 28 "water at high pressure" left size=6.8
:::

The rise of pressure depends on the **velocity** of flow, the **length** of the pipe, the **time** of closing, and the **elasticity** of the pipe and of the water.

**Critical time:** the wave needs the time 2L/C to travel to the tank and back.

- Closing time T greater than 2L/C: **gradual** closure.
- T smaller than 2L/C: **sudden** closure.

:::panel
C = √(K/ρ), about 1450 m/s in water
(a) Gradual closure: p = ρLV/T
(b) Sudden closure, rigid pipe: p = V√(Kρ) = ρVC
(c) Sudden closure, elastic pipe: p = V √(ρ/(1/K + D/(Et)))
:::

*Derivation of (a):* force = mass × retardation: pA = ρAL × V/T.

*Derivation of (b):* the kinetic energy of the water changes into strain energy of the water: ½ρAL V^{2} = ½(p^{2}/K) × AL. So p = V√(Kρ).

*For (c)* the strain energy of the pipe wall is added; D is the diameter, t the thickness and E Young's modulus of the pipe.

:::note Example 14 (water hammer)
Water flows at 2 m/s in a steel pipe of 500 mm diameter, 10 mm thickness and 2000 m length. K = 2.1 × 10^{9} N/m^{2}, E = 2.1 × 10^{11} N/m^{2}. Find the rise of pressure when the valve is closed (a) in 20 s, (b) suddenly, for a rigid pipe, (c) suddenly, for the elastic pipe. Find the hoop stress in (c).
C = √(2.1 × 10^{9}/1000) = 1449 m/s. 2L/C = 4000/1449 = 2.76 s; 20 s is a gradual closure.
(a) p = 1000 × 2000 × 2/20 = **200 kN/m^{2}**.
(b) p = ρVC = 1000 × 2 × 1449 = **2.90 MN/m^{2}**.
(c) p = 2√(1000/(1/(2.1 × 10^{9}) + 0.5/(2.1 × 10^{11} × 0.01))) = **2.37 MN/m^{2}**. Hoop stress = pD/(2t) = 2.37 × 0.5/0.02 = **59.2 MN/m^{2}**.
:::

# 3.10 Surge Tanks

A **surge tank** is a tank, open at the top, that is connected to a long pipe or tunnel **near the turbine or the valve**. It protects the long pipe against water hammer.

:::fig Surge tank between the tunnel and the penstock
type: draw
size: 460 145
poly 10 63 78 63 70 117 10 117 thin fill=blue
poly 70 117 66 125 76 125 96 45 78 45 thin fill=grey
poly 26.6 122.8 33.4 122.8 30 117 thin fill=white
line 26.9 114.8 33.1 114.8 thin
line 28.5 113.2 31.5 113.2 thin
text 40 86.4 "reservoir" center size=6.8
text 82 128.4 "dam" center size=6.8
poly 74 75 240 69 268 67 350 25 350 19 264 59 240 61 76 67 thin fill=blue
pline 74.0 75 238.0 69 thick
pline 76.0 67 240.0 61 264.0 59 350.0 19 thick
pline 256.0 68 268.0 67 350.0 25 thick
poly 238 69 256 68 256 109 238 109 thin fill=blue
pline 238.0 69 238.0 139 thick
pline 256.0 68 256.0 139 thick
poly 244.4 113.4 249.6 113.4 247 109 thin fill=white
line 244.7 106.8 249.3 106.8 thin
line 245.8 105.2 248.2 105.2 thin
line 70 117 300 117 dash
text 304 114.4 "static level" left size=6.8
text 262 132.4 "surge tank" left bold size=7
arrow 110 71 150 69.4 red
text 150 52.4 "tunnel (low pressure)" center size=6.8
text 296 30.4 "penstock" right size=6.8
poly 350 7 402 7 402 43 350 43 thin fill=cream
circle 362.0 22 8.0 thin fill=lav
text 376 48.4 "power house, turbine" center size=6.8
pline 362.0 14 362.0 7 430.0 7 blue
text 410 10.4 "tail race" left size=6.6
arrow 232 101 232 117 gold
arrow 232 101 232 87 gold
:::

**How it works**

- When the turbine needs **less** water, the gates close. The water of the tunnel flows into the surge tank, the level rises and slows down the flow. Only the short penstock has the high pressure.
- When the turbine suddenly needs **more** water, the surge tank supplies it until the water in the tunnel is faster.

**Functions:** reduces water hammer; stores water when it is rejected; supplies water when the demand rises; makes the length of pipe under high pressure shorter.

**Location:** as close to the power house as possible, usually where the slope becomes steep. The top must be above the highest level of the reservoir.

**Types:** (1) **simple** surge tank: a vertical pipe; (2) **restricted orifice** (throttled) tank; (3) **differential** surge tank with a riser inside; (4) tank with expansion chambers (**gallery** type); (5) inclined surge tank.

**Other protection against water hammer:** slow closing of valves, pressure relief valves, air vessels, stronger pipes.

# 3.11 Laboratory Experiments

**(1) Coefficients of a small vertical orifice.** Keep the head H constant. Measure the discharge with the measuring tank, and x and y of the jet with the sliding hook gauge. Calculate C_{d}, C_{v} = x/√(4yH) and C_{c} = C_{d}/C_{v}.

**(2) Calibration of a triangular notch.** Read the level of the sill and the level of the water with a hook gauge about 4H upstream. H is the difference. Specimen values for a 90° notch:

| H (m) | Q_{act} (l/s) | Q_{th} = 2.362 H^{5/2} (l/s) | C_{d} |
|---|---|---|---|
| 0.06 | 1.26 | 2.08 | 0.605 |
| 0.08 | 2.58 | 4.28 | 0.603 |
| 0.10 | 4.52 | 7.47 | 0.605 |

**(3) C_{d} of a Cipolletti notch.** The same procedure, with Q_{th} = (2/3)L√(2g)H^{3/2} = 2.953 L H^{3/2}.

**(4) Major losses in pipes.** Connect a mercury manometer to two points at the distance L. Measure the discharge and the reading x; h_{f} = 12.6x. Then f = h_{f} × 2gd/(4LV^{2}). Specimen values for d = 25 mm, L = 3 m:

| h_{f} (m) | Q (l/s) | V (m/s) | f |
|---|---|---|---|
| 0.30 | 0.742 | 1.512 | 0.00536 |
| 0.60 | 1.053 | 2.144 | 0.00533 |
| 0.90 | 1.286 | 2.619 | 0.00536 |

**(5) Broad-crested or ogee weir.** Read the head H above the crest and the discharge from a venturimeter in the supply pipe. C_{d} = Q/(1.705 L H^{3/2}).

# 3.12 Practice (with answers)

:::panel
1. An orifice of 50 mm works under a head of 3 m, C_{d} = 0.62. Find the discharge. (**9.34 l/s**)
2. A 60° triangular notch has a head of 0.3 m, C_{d} = 0.6. Find the discharge. (**40.3 l/s**)
3. A pipe of 150 mm and 200 m length carries water at 2.5 m/s, f = 0.006. Find h_{f}. (**10.2 m**)
4. The velocity falls from 4 m/s to 1.5 m/s at a sudden enlargement. Find the loss. (**0.319 m**)
5. A rectangular notch 3 m long has a head of 0.5 m, C_{d} = 0.6. Find Q. (**1.88 m^{3}/s**)
6. C_{d} = 0.61 and C_{v} = 0.97. Find C_{c}. (**0.629**)
7. Water at 2 m/s in a pipe of 1000 m is stopped in 10 s. Find the rise of pressure. (**200 kN/m^{2}**)
8. A Cipolletti notch, L = 1.2 m, H = 0.2 m, C_{d} = 0.63. Find Q. (**0.1997 m^{3}/s**)
9. An error of 2% is made in reading H on a triangular notch. Find the error in Q. (**5%**)
10. Two equal pipes in parallel replace one pipe of the same diameter and length. How does Q change for the same head? (**It is doubled**)
:::

# 3.13 Quick Revision

:::panel
**Orifice:** V = C_{v}√(2gH), Q = C_{d}a√(2gH), C_{d} = C_{c}C_{v}, C_{v} = x/√(4yH).
**Mouthpiece C_{d}:** external 0.855, Borda free 0.5, Borda full 0.707, convergent-divergent about 1.
**Rectangular notch:** (2/3)C_{d}L√(2g)H^{3/2}. **Triangular:** (8/15)C_{d}tan(θ/2)√(2g)H^{5/2}. **Cipolletti:** slopes 1 to 4.
**Friction:** h_{f} = 4fLV^{2}/(2gd). **Enlargement:** (V_{1} − V_{2})^{2}/(2g). **Entrance** 0.5V^{2}/(2g), **exit** V^{2}/(2g).
**Series:** Q the same, losses added. **Parallel:** losses the same, Q added. **Equivalent pipe:** L/d^{5} = ΣL_{i}/d_{i}^{5}.
**Water hammer:** gradual p = ρLV/T, sudden p = ρVC; critical time 2L/C. **Surge tank** protects the long pipe.
:::

# 3.14 Important Exam Questions

:::panel
1. Define an orifice. Classify orifices and mouthpieces.
2. Define the hydraulic coefficients and derive the relation between them.
3. Explain the experimental determination of the hydraulic coefficients of an orifice.
4. Derive the discharge through an external cylindrical mouthpiece. Why is it greater than that of an orifice?
5. Derive the discharge over a rectangular notch.
6. Derive the discharge over a triangular notch. State its advantages over a rectangular notch.
7. What is a Cipolletti notch? Show that the side slope is 1 to 4.
8. Derive the Darcy-Weisbach formula for the loss of head by friction.
9. Derive the loss of head due to a sudden enlargement. List the other minor losses.
10. Explain the hydraulic gradient line and the total energy line.
11. Explain pipes in series and in parallel. Derive Dupuit's equation for an equivalent pipe.
12. What is water hammer? Derive the rise of pressure for gradual and sudden closure.
13. What is a surge tank? Explain its functions and types with a diagram.
:::
