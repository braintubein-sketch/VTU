---
code: BCV301
subject: Strength of Materials
scheme: VTU 2022 Scheme
module: 3
title: Bending and Shear Stresses in Beams, Torsion
syllabus: Pure bending theory, assumptions, derivation, modulus of rupture, section modulus, flexural rigidity, transverse shear stress in beams, shear stress distribution diagrams for circular, rectangular, I and T sections. Torsion in circular shafts: pure torsion, assumptions, derivation of the torsion equation, torsional rigidity and polar modulus, power transmitted by a shaft. (Texts: B. C. Punmia, Strength of Materials; R. K. Bansal, A Textbook of Strength of Materials; B. S. Basavarajaiah and P. Mahadevappa, Strength of Materials)
---

# 3.1 Pure Bending

A beam bends when loads act on it. In general every section carries a bending moment and a shear force. If a part of the beam carries a **constant bending moment and no shear force**, that part is in **pure (simple) bending**.

:::fig Part CD of the beam is in pure bending
type: draw
size: 460 202
line 78 152 78 20 cons
line 161.5 152 161.5 20 cons
line 328.5 152 328.5 20 cons
line 412 152 412 20 cons
arrow 161.5 198 161.5 170 red
text 161.5 201 "W" center size=7.2
arrow 328.5 198 328.5 170 red
text 328.5 201 "W" center size=7.2
line 78 168 412 168 navy
line 78 169.4 412 169.4 navy
poly 78 168 72 159 84 159 thin fill=cream
poly 412 168 406 159 418 159 thin fill=cream
circle 409 157 1.8
circle 415 157 1.8
text 87 158 "A" left bold navy size=7.6
text 164.5 158 "C" left bold navy size=7.6
text 331.5 158 "D" left bold navy size=7.6
text 421 158 "B" left bold navy size=7.6
dim 78 138 161.5 138 "a"
dim 328.5 138 412 138 "a"
poly 78 96 78 116 161.5 116 161.5 96 328.5 96 328.5 76 412 76 412 96 navy fill=blue
line 72 96 418 96 thin
text 8 97 "SFD" bold navy size=7.6
text 8 88 "(force)" size=6.4
text 74 111 "W" right size=7
text 416 77 "W" left size=7
text 132.8 103.4 "+" center bold size=8
text 357.2 83.4 "−" center bold size=8
poly 78 20 78 20 161.5 48 328.5 48 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 245 51 "Wa" center size=7
text 245 31.4 "+" center bold size=8
:::

Between C and D the bending moment is Wa everywhere and the shear force is zero. So only bending stresses act there: compression in the upper layers and tension in the lower layers. Between them is the **neutral layer**, which is neither stretched nor shortened. Its line in the cross-section is the **neutral axis (NA)**.

# 3.2 Theory of Simple Bending

**Assumptions**

1. The material is homogeneous, isotropic and obeys Hooke's law, and E is the same in tension and compression.
2. Transverse sections that are plane before bending remain plane after bending.
3. The beam is initially straight and has a uniform cross-section with an axis of symmetry in the plane of bending.
4. Each layer is free to expand or contract independently of the layers above and below it.
5. The radius of curvature is large compared with the depth, and there is no resultant axial force.

:::fig Beam before and after bending, with the stress distribution
type: draw
size: 460 138
poly 30 40 130 40 130 100 30 100 fill=blue
line 30 70 130 70 center
line 30 52 130 52 red
text 80 73 "N layer" center size=7
text 80 55 "EF layer" center size=7
dim 138 52 138 70 "y"
text 80 24 "Before bending" center size=7.5
arc 230 200 160 249 291
arc 230 200 100 249 291
arc 230 200 130 249 291 center
arc 230 200 148 249 291 red
line 172.7 50.6 194.2 106.6
line 287.3 50.6 265.8 106.6
line 194.2 106.6 205.5 136 cons
line 265.8 106.6 254.5 136 cons
text 230 128 "R, θ" center size=8
text 230 24 "After bending" center size=7.5
line 390 40 390 104 navy
poly 390 40 424 40 390 72 thin fill=pink
poly 390 72 390 104 356 104 thin fill=blue
line 350 72 430 72 center
text 430 42 "σt" left size=8
text 350 100 "σc" right size=8
text 434 69 "NA" left size=7.5
text 390 24 "Stress distribution" center size=7.5
:::

**Relation between stress and radius**

A short length of the beam bends into an arc that subtends an angle θ. R is the radius of the neutral layer, whose length does not change: original length = Rθ.

A layer EF at a distance y from the neutral layer has the new length (R + y)θ.

Strain of EF = [(R + y)θ − Rθ]/(Rθ) = y/R

By Hooke's law, strain = σ/E. Therefore

**σ/y = E/R**   … (1)

The stress is proportional to the distance from the neutral axis: zero at the axis and greatest at the outer surfaces.

**Position of the neutral axis**

There is no resultant axial force, so ∫σ dA = (E/R) ∫y dA = 0. Hence ∫y dA = 0, which means that the neutral axis passes through the **centroid** of the section.

**Moment of resistance**

Force on a small area dA = σ dA = (E/R) y dA

Its moment about the neutral axis = (E/R) y^{2} dA

Total moment M = (E/R) ∫y^{2} dA = (E/R) I, so

**M/I = E/R**   … (2)

From (1) and (2): **M/I = σ/y = E/R**

Here M is the bending moment, I the second moment of area about the neutral axis, σ the stress at the distance y, E Young's modulus and R the radius of curvature.

:::note Example 1 (a strip bent over a drum)
A steel strip 3 mm thick is wound on a drum of 3 m diameter. Find the maximum bending stress. E = 200 GPa.
y = 1.5 mm and R = 1500 + 1.5 = 1501.5 mm.
σ = Ey/R = 200 000 × 1.5/1501.5 = **199.8 N/mm^{2}**.
A thinner strip or a larger drum gives a smaller stress.
:::

# 3.3 Section Modulus and Flexural Rigidity

**Definitions**

- **Neutral axis:** the line in the cross-section where the bending stress is zero. It passes through the centroid.
- **Moment of resistance:** the moment of the internal bending stresses about the neutral axis. It is equal to the bending moment that the section can carry safely, M = σZ.
- **Section modulus Z:** the second moment of area about the neutral axis divided by the distance of the outermost layer from it, Z = I/y_{max}. A larger Z means a stronger section.
- **Flexural rigidity:** the product EI. It measures the resistance of the beam to bending, since M = EI/R.
- **Modulus of rupture:** the bending stress My/I calculated from the bending moment at which the beam breaks. The bending formula is not exact at failure, so this is a nominal strength.

**Section moduli**

| Section | I about NA | y_{max} | Z = I/y_{max} |
|---|---|---|---|
| Rectangle b × d | bd³/12 | d/2 | **bd²/6** |
| Hollow rectangle (B × D outside, b × d inside) | (BD³ − bd³)/12 | D/2 | **(BD³ − bd³)/(6D)** |
| Solid circle, diameter D | πD⁴/64 | D/2 | **πD³/32** |
| Hollow circle (D outside, d inside) | π(D⁴ − d⁴)/64 | D/2 | **π(D⁴ − d⁴)/(32D)** |

**Working for the rectangle and the hollow circle**

Z = (bd^{3}/12) ÷ (d/2) = bd^{2}/6

Z = [π(D^{4} − d^{4})/64] ÷ (D/2) = π(D^{4} − d^{4})/(32D)

**Unsymmetrical sections**

In a T-section, or a channel laid flat, the neutral axis is not at mid-depth, so there are two section moduli, Z_{t} = I/y_{t} and Z_{c} = I/y_{c}. The smaller safe moment decides the strength.

:::note Example 2 (design of a timber beam)
A timber beam of rectangular section, with the depth twice the width, carries a UDL of 6 kN/m over a simply supported span of 5 m. The safe bending stress is 8 N/mm^{2}. Find the section.
M = wL^{2}/8 = 6 × 25/8 = 18.75 kN·m = 18.75 × 10^{6} N·mm.
Z needed = M/σ = 18.75 × 10^{6}/8 = 2.344 × 10^{6} mm^{3}.
Z = bd^{2}/6 = b(2b)^{2}/6 = 2b^{3}/3, so b^{3} = 3.516 × 10^{6} and b = 152 mm, d = 304 mm.
Use a beam of **155 mm × 310 mm**.
:::

**Steps for the design of a beam section**

1. Find the maximum bending moment M.
2. Find the section modulus needed: Z = M/σ, where σ is the safe stress.
3. Choose a section with this Z or a little more.
4. Check the maximum shear stress with the formula of this module.

# 3.4 Bending Stresses in I and T Sections

### Example 3: Moment of Resistance of an I-Section

**Question.** A symmetrical I-section is 300 mm deep. Its flanges are 150 mm × 15 mm and its web is 10 mm thick. Find its moment of resistance if the stress must not exceed 150 N/mm², and compare it with a square section of the same area.

**Solution.**

:::fig I-section and the square section of equal area
type: draw
size: 460 152
poly 90 14 150 14 150 20 122 20 122 128 150 128 150 134 90 134 90 128 118 128 118 20 90 20 fill=blue
line 78 74 164 74 center
dim 90 140 150 140 "150"
dim 74 14 74 134 "300"
arrow 158 98 123 98
text 161 95 "web 10" left size=7.5
arrow 178 131 151 131
text 181 128 "flange 15" left size=7.5
text 168 71 "NA" left size=7.5
poly 330 57 364 57 364 91 330 91 fill=cream
dim 330 97 364 97 "84.85"
line 322 74 372 74 center
text 347 40 "Square, same area" center size=7.5
text 347 30 "(all sizes in mm)" center size=7
:::

**I-section**

I = [150 × 300^{3} − (150 − 10) × 270^{3}]/12

= (4050 × 10^{6} − 2755.62 × 10^{6})/12 = **107.865 × 10^{6} mm⁴**

Z = I/y_{max} = 107.865 × 10^{6}/150 = **719.1 × 10^{3} mm³**

Moment of resistance M = σZ = 150 × 719.1 × 10^{3} = 107.865 × 10^{6} N·mm = **107.87 kN·m**

**Square section of the same area**

Area = 2 × 150 × 15 + 270 × 10 = 4500 + 2700 = 7200 mm²

Side a = √7200 = 84.85 mm

Z = a^{3}/6 = 84.85^{3}/6 = 101.82 × 10^{3} mm³

M = 150 × 101.82 × 10^{3} = **15.27 kN·m**

**Comparison**

Ratio = 107.87/15.27 = **7.06**

With the same amount of material the I-section carries about seven times the moment. Most of its area is in the flanges, far from the neutral axis, where the bending stress is greatest.

### Example 4: Bending Stresses in a T-Section

**Question.** A T-section has a flange 150 mm × 20 mm and a web 20 mm × 180 mm. It is used as a simply supported beam of span 4 m with the flange at the top and carries a UDL of 8 kN/m. Find the maximum tensile and compressive bending stresses.

**Solution.**

:::fig T-section and its bending stresses
type: draw
size: 460 142
poly 90 112 180 112 180 124 90 124 fill=blue
poly 129 4 141 4 141 112 129 112 fill=blue
line 78 85.3 196 85.3 center
text 200 82 "NA" left size=7.5
dim 90 130 180 130 "150"
dim 72 4 72 124 "200"
arrow 160 40 142 40
text 163 37 "web 20" left size=7.5
arrow 200 118 181 118
text 203 115 "flange 20" left size=7.5
dim 58 85.3 58 124 "64.55"
line 340 4 340 124 navy
poly 340 85.3 340 124 316.3 124 thin fill=pink
poly 340 85.3 340 4 389.7 4 thin fill=blue
line 304 85.3 400 85.3 center
text 346 117 "39.44 (compression)" left size=7.5
text 392 8 "82.77 (tension)" left size=7.5
:::

**Centroid (from the top)**

A_{1} = 150 × 20 = 3000 mm² at 10 mm; A_{2} = 20 × 180 = 3600 mm² at 20 + 90 = 110 mm

ȳ = (3000 × 10 + 3600 × 110)/6600 = 426 000/6600 = **64.55 mm from the top**

Distance to the bottom = 200 − 64.55 = 135.45 mm

**Second moment of area about the neutral axis**

| Part | bd³/12 (mm⁴) | A × (distance)² (mm⁴) |
|---|---|---|
| Flange | 150 × 20³/12 = 0.100 × 10⁶ | 3000 × 54.55² = 8.926 × 10⁶ |
| Web | 20 × 180³/12 = 9.720 × 10⁶ | 3600 × 45.45² = 7.438 × 10⁶ |

I = (0.100 + 8.926 + 9.720 + 7.438) × 10^{6} = **26.184 × 10^{6} mm⁴**

**Maximum bending moment**

M = wL^{2}/8 = 8 × 4^{2}/8 = 16 kN·m = 16 × 10^{6} N·mm (sagging)

**Bending stresses**

A sagging moment puts the top in compression and the bottom in tension.

Top: σ_{c} = My/I = 16 × 10^{6} × 64.55/(26.184 × 10^{6}) = **39.44 N/mm² (compressive)**

Bottom: σ_{t} = 16 × 10^{6} × 135.45/(26.184 × 10^{6}) = **82.77 N/mm² (tensile)**

# 3.5 Shear Stresses in Beams

:::fig Forces on the part of the beam above the layer EF
type: draw
size: 460 122
poly 60 20 190 20 190 104 60 104 fill=cream
poly 60 74 190 74 190 104 60 104 fill=blue
line 50 62 200 62 center
arrow 30 98 60 98 red
arrow 40 88 60 88 red
arrow 48 79 60 79 red
arrow 226 98 190 98 red
arrow 214 88 190 88 red
arrow 204 79 190 79 red
text 26 95 "σ" right size=8
text 230 95 "σ + dσ" left size=8
text 66 78 "E" left bold size=7.5
text 184 78 "F" right bold size=7.5
arrow 100 70 150 70 navy
text 156 66.5 "τ" left size=8
dim 60 12 190 12 "dx"
text 66 24 "M" left size=8
text 184 24 "M + dM" right size=8
poly 330 20 390 20 390 104 330 104 fill=cream
poly 330 74 390 74 390 104 330 104 fill=blue
line 318 62 402 62 center
text 406 58 "NA" left size=7.5
text 360 86 "Area A" center size=7.5
dim 330 12 390 12 "b"
dim 312 62 312 89 ""
text 306 73 "y" right size=8
line 301 81 306 81 thin
text 394 72 "layer EF" left size=7
:::

**Setting up**

Consider two sections of a beam at a distance dx apart. The bending moments are M and M + dM, and the shear force is V. We need the shear stress τ on the horizontal layer EF, where the width is b. Let A be the area of the section above EF and ȳ the distance of its centroid from the neutral axis.

**Forces on the part above EF**

The bending stress at a distance y from the neutral axis is σ = My/I on the left face and (M + dM)y/I on the right face.

Force on the left = ∫(M/I) y dA = (M/I) Aȳ

Force on the right = [(M + dM)/I] Aȳ

Unbalanced force = (dM/I) Aȳ

**Shear on the layer EF**

This force is resisted by the shear stress τ on the area b dx of the layer EF:

τ b dx = (dM/I) Aȳ

τ = (dM/dx) × Aȳ/(Ib)

Since dM/dx = V,

**τ = VAȳ/(Ib)**

**Notes**

- By complementary shear, the vertical shear stress at the same point has the same value.
- At the top and bottom surfaces Aȳ = 0, so τ = 0.
- V and I are constant for a section, so τ depends on Aȳ/b. It is usually greatest at the neutral axis, and it jumps where the width b changes suddenly.

# 3.6 Shear Stress Distribution

**Rectangular section b × d**

:::fig Shear stress distribution in rectangular and circular sections
type: draw
size: 460 124
poly 40 14 90 14 90 108 40 108 fill=blue
line 30 61 200 61 center
dim 40 114 90 114 "b"
dim 24 14 24 108 "d"
line 130 14 130 108 navy
pline 130.0 14.0 137.7 17.9 144.7 21.8 151.0 25.8 156.7 29.7 161.7 33.6 166.0 37.5 169.7 41.4 172.7 45.3 175.0 49.2 176.7 53.2 177.7 57.1 178.0 61.0 177.7 64.9 176.7 68.8 175.0 72.8 172.7 76.7 169.7 80.6 166.0 84.5 161.7 88.4 156.7 92.3 151.0 96.2 144.7 100.2 137.7 104.1 130.0 108.0 red
text 182 64 "1.5 τav" left size=7.5
circle 290 61 45 fill=cream
line 236 61 410 61 center
dim 245 6 335 6 "D"
line 355 16 355 106 navy
pline 355.0 16.0 361.9 19.8 368.1 23.5 373.8 27.2 378.9 31.0 383.4 34.8 387.2 38.5 390.5 42.2 393.2 46.0 395.3 49.8 396.8 53.5 397.7 57.2 398.0 61.0 397.7 64.8 396.8 68.5 395.3 72.2 393.2 76.0 390.5 79.8 387.2 83.5 383.4 87.2 378.9 91.0 373.8 94.8 368.1 98.5 361.9 102.2 355.0 106.0 red
text 402 65 "(4/3) τav" left size=7.5
:::

At a layer y above the neutral axis:

A = b(d/2 − y) and ȳ = y + (d/2 − y)/2 = (d/2 + y)/2

Aȳ = (b/2)(d^{2}/4 − y^{2}), and I = bd^{3}/12

τ = VAȳ/(Ib) = V(b/2)(d^{2}/4 − y^{2})/[(bd^{3}/12) b]

**τ = [6V/(bd^{3})](d^{2}/4 − y^{2})**

This is a parabola: τ = 0 at y = ±d/2, and the maximum is at the neutral axis (y = 0):

τ_{max} = 6Vd^{2}/(4bd^{3}) = 1.5V/(bd)

The average stress is τ_{av} = V/(bd), so **τ_{max} = 1.5 τ_{av}**

**Circular section of radius r**

At a layer y from the neutral axis the width is b = 2√(r^{2} − y^{2}).

For the area above the layer: Aȳ = ∫_{y}^{r} 2y√(r^{2} − y^{2}) dy = (2/3)(r^{2} − y^{2})^{3/2}

I = πr^{4}/4

τ = VAȳ/(Ib) = V(2/3)(r^{2} − y^{2})^{3/2}/[(πr^{4}/4) × 2(r^{2} − y^{2})^{1/2}]

**τ = [4V/(3πr^{4})](r^{2} − y^{2})**

At the neutral axis y = 0: τ_{max} = 4V/(3πr^{2})

The average stress is τ_{av} = V/(πr^{2}), so **τ_{max} = (4/3) τ_{av}**

Both distributions are parabolic, with zero stress at the top and bottom.

## 3.6.1 I-section and T-section

In a section with flanges the web carries almost the whole shear force. The stress jumps where the width changes.

### Example 5: Shear Stress Distribution in an I-Section

**Question.** A beam of unsymmetrical I-section has a top flange 100 mm × 20 mm, a web 15 mm × 160 mm and a bottom flange 180 mm × 20 mm. The shear force at a section is 60 kN. Find the shear stress at the important points and draw the distribution over the depth.

**Solution.**

**Neutral axis (from the top)**

| Part | Area (mm²) | Centroid from top (mm) | Moment (mm³) |
|---|---|---|---|
| Top flange | 2000 | 10 | 20 000 |
| Web | 2400 | 100 | 240 000 |
| Bottom flange | 3600 | 190 | 684 000 |
| Total | 8000 | | 944 000 |

ȳ = 944 000/8000 = **118 mm from the top**

**Second moment of area**

I = [100 × 20^{3}/12 + 2000 × 108^{2}] + [15 × 160^{3}/12 + 2400 × 18^{2}] + [180 × 20^{3}/12 + 3600 × 72^{2}]

= (23.395 + 5.898 + 18.782) × 10^{6} = **48.075 × 10^{6} mm⁴**

**Shear stresses, using τ = VAȳ/(Ib)**

V/I = 60 000/(48.075 × 10^{6}) = 1.24806 × 10^{−3} N/mm⁴

| Point | Aȳ (mm³) | b (mm) | τ (N/mm²) |
|---|---|---|---|
| Top and bottom surfaces | 0 | | 0 |
| Top junction, in the flange | 2000 × 108 = 216 000 | 100 | **2.70** |
| Top junction, in the web | 216 000 | 15 | **17.97** |
| Neutral axis | 216 000 + 15 × 98²/2 = 288 030 | 15 | **23.97** |
| Bottom junction, in the web | 3600 × 72 = 259 200 | 15 | **21.57** |
| Bottom junction, in the flange | 259 200 | 180 | **1.80** |

:::fig Unsymmetrical I-section and its shear stress distribution
type: draw
size: 460 152
poly 120 134 180 134 180 122 154.5 122 154.5 26 204 26 204 14 96 14 96 26 145.5 26 145.5 122 120 122 fill=blue
line 84 63.2 440 63.2 center
dim 120 139 180 139 "100"
dim 96 6 204 6 "180"
dim 72 14 72 134 "200"
arrow 192 92 156 92
text 195 89 "web 15" left size=7.5
line 330 14 330 134 navy
pline 330 134 330 134 331.7 131.6 333.4 129.2 335 126.8 336.6 124.4 338.1 122 383.9 122 385.4 119.6 386.7 117.2 388 114.8 389.3 112.4 390.5 110 391.6 107.6 392.7 105.2 393.7 102.8 394.7 100.4 395.6 98 396.4 95.6 397.2 93.2 397.9 90.8 398.6 88.4 399.2 86 399.7 83.6 400.2 81.2 400.6 78.8 401 76.4 401.3 74 401.5 71.6 401.7 69.2 401.8 66.8 401.9 64.4 401.9 62 401.8 59.6 401.7 57.2 401.5 54.8 401.3 52.4 401 50 400.6 47.6 400.2 45.2 399.7 42.8 399.2 40.4 398.6 38 397.9 35.6 397.2 33.2 396.4 30.8 395.6 28.4 394.7 26 335.4 26 334.4 23.6 333.4 21.2 332.3 18.8 331.2 16.4 330 14 330 14 red
line 154.5 122 330 122 cons
line 204 26 330 26 cons
text 342 128 "2.70" left size=7.5
text 388 117 "17.97" left size=7.5
text 406 66.2 "23.97" left size=7.5
text 398 26 "21.57" left size=7.5
text 340 14 "1.80" left size=7.5
text 224 66.2 "NA, 118 mm from the top" left size=7.2
text 372 142 "Shear stress (N/mm²)" center size=7.5
:::

The maximum shear stress is **23.97 N/mm² at the neutral axis**. The web carries almost all the shear force, and the stress jumps at each junction because the width changes suddenly.

### Example 6: Shear stresses in a T-section

**Question.** The T-section of the bending example has a flange of 150 mm × 20 mm, a web of 20 mm × 180 mm and I = 26.184 × 10^{6} mm^{4}, with the neutral axis 64.55 mm below the top. Find the shear stresses for the greatest shear force of the beam (UDL of 8 kN/m, span 4 m).

:::fig T-section and its shear stress distribution (N/mm²)
type: draw
size: 460 145
poly 73.5 118.6 113.8 118.6 113.8 7 126.2 7 126.2 118.6 166.5 118.6 166.5 131 73.5 131 thin fill=blue
line 60 91 372 91 center
text 376 88.4 "NA" left size=7.2
dim 73.5 139 166.5 139 "150"
dim 57.5 7 57.5 131 "200"
text 132.2 26.4 "web 20 thick" left size=7.2
poly 300 131 300 131 300.7 129.8 301.4 128.5 302 127.3 302.7 126 303.3 124.8 303.9 123.6 304.4 122.3 305 121.1 305.5 119.8 306 118.6 345 118.6 346.4 114.9 347.5 111.2 348.5 107.4 349.3 103.7 349.9 100 350.2 96.3 350.4 92.6 350.4 88.8 350.2 85.1 349.8 81.4 349.2 77.7 348.4 74 347.4 70.2 346.2 66.5 344.8 62.8 343.2 59.1 341.4 55.4 339.4 51.6 337.2 47.9 334.8 44.2 332.2 40.5 329.4 36.8 326.4 33 323.3 29.3 319.9 25.6 316.3 21.9 312.5 18.2 308.5 14.4 304.4 10.7 300 7 300 7 thin fill=pink
line 300 7 300 131 navy
text 312 123.4 "0.67" left size=7.2
text 350 115 "5.00" left size=7.2
text 356 79.4 "5.61" left size=7.2
:::

**Solution.** V = wL/2 = 8 × 4/2 = 16 kN

**Junction of the flange and the web:** Aȳ = 150 × 20 × (64.55 − 10) = 163 650 mm^{3}

In the flange (b = 150): τ = 16 000 × 163 650/(26.184 × 10^{6} × 150) = **0.67 N/mm^{2}**

In the web (b = 20): τ = 0.667 × 150/20 = **5.00 N/mm^{2}**

**Neutral axis** (use the part below it): Aȳ = 20 × 135.45 × 135.45/2 = 183 467 mm^{3}

τ = 16 000 × 183 467/(26.184 × 10^{6} × 20) = **5.61 N/mm^{2}** (maximum)

The average stress is 16 000/6600 = 2.42 N/mm^{2}.

:::note Example 7 (bending or shear?)
A timber beam 100 mm wide and 200 mm deep is simply supported over 3 m and carries a point load W at mid-span. The safe stresses are 10 N/mm^{2} in bending and 2 N/mm^{2} in shear. Find the safe load.
Bending: M = σbd^{2}/6 = 10 × 100 × 200^{2}/6 = 6.667 × 10^{6} N·mm = WL/4, so W = 8889 N.
Shear: V = 2bdτ/3 = 2 × 100 × 200 × 2/3 = 26 667 N = W/2, so W = 53 333 N.
The smaller value decides: **W = 8.89 kN**. Bending governs in long beams, shear in short and deep beams.
:::

# 3.7 Torsion of Circular Shafts

A shaft is in **torsion** when equal and opposite moments act about its axis at the two ends. The moment is called the **torque** or twisting moment T. A shaft that carries only a torque, and no bending moment or axial force, is in **pure torsion**. Curved beams and the edge beams of slabs also carry torsion.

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

# 3.8 Polar Modulus, Torsional Rigidity and Power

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

:::note Example 8 (power of a solid shaft)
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

# 3.9 Problems on Shafts

### Example 9: Design of a Hollow Shaft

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

### Example 10: Hollow and Solid Shafts Compared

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

### Example 11: Stepped shaft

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

:::note Common mistakes in this module
Using I about the base in the bending formula. It must be about the neutral axis.
Taking the neutral axis of a T-section at mid-depth. It passes through the centroid.
Using kN·m for M with mm^{4} for I. Change M to N·mm (multiply by 10^{6}).
Taking the width of the flange for b at a point in the web.
Measuring ȳ from the top. It is the distance of the centroid of the area from the neutral axis.
Using the angle of twist in degrees in T/J = Gθ/L. It must be in radians.
Using the mean torque for the strength when the maximum torque is given or asked.
Putting T in N·m with the stress in N/mm^{2}. Change T to N·mm.
Using I = πD^{4}/64 in place of J = πD^{4}/32.
:::

# 3.10 Practice (with answers)

:::panel
1. **Find Z of a rectangle 100 mm × 240 mm.** 100 × 240^{2}/6 = 960 × 10^{3} mm^{3}.
2. **A beam with Z = 500 × 10^{3} mm^{3} has a safe stress of 160 N/mm^{2}. Find its moment of resistance.** 80 kN·m.
3. **A circular section of 100 mm diameter carries V = 30 kN. Find the maximum shear stress.** Average 3.82, maximum 5.09 N/mm^{2}.
4. **A rectangle 150 mm × 300 mm carries V = 45 kN. Find the maximum shear stress.** 1.5 × 45 000/45 000 = 1.5 N/mm^{2}.
5. **Where is the bending stress zero?** At the neutral axis.
6. **A 4 mm steel wire is bent round a drum of 2 m diameter. Find the stress.** 200 000 × 2/1002 = 399 N/mm^{2}.
7. **Find the torque of a shaft that transmits 60 kW at 300 rpm.** T = 60 × 60 000/(2π × 300) = 1910 N·m.
8. **A solid shaft of 40 mm diameter has τ = 60 N/mm^{2}. Find the torque.** π × 60 × 40^{3}/16 = 754 N·m.
9. **Find the diameter of a solid shaft for 40 kW at 250 rpm with τ = 50 N/mm^{2}.** T = 1527.9 N·m, D = 53.8 mm.
10. **Where is the shear stress of a shaft greatest?** At the outer surface.
:::

# Quick Revision

:::panel
- M/I = σ/y = E/R. The neutral axis passes through the centroid.
- Z = I/y_{max}: rectangle bd^{2}/6, circle πD^{3}/32, hollow circle π(D^{4} − d^{4})/(32D). M = σZ.
- Flexural rigidity = EI. Modulus of rupture = My/I at failure.
- τ = VAȳ/(Ib): zero at the top and the bottom, usually greatest at the neutral axis.
- Rectangle: τ_{max} = 1.5τ_{av}. Circle: τ_{max} = (4/3)τ_{av}.
- I-section: the flanges carry the bending moment and the web carries the shear force.
- T/J = τ/R = Gθ/L. J = πD^{4}/32 (solid), π(D^{4} − d^{4})/32 (hollow).
- T = πτD^{3}/16 (solid) and πτ(D^{4} − d^{4})/(16D) (hollow). P = 2πNT/60.
- Design for strength and for stiffness, and take the larger diameter.
- Shafts in series: the same torque, add the angles. In parallel: the same angle, add the torques.
- A hollow shaft is stronger and stiffer than a solid shaft of the same weight.
:::

# 3.11 Important Exam Questions

:::panel
1. State the assumptions of simple bending and derive M/I = σ/y = E/R.
2. Define section modulus, moment of resistance, flexural rigidity and modulus of rupture. Derive the section modulus of rectangular and circular sections.
3. Find the moment of resistance of a symmetrical I-section and compare it with a square section of equal area.
4. Find the maximum tensile and compressive stresses in a T-section beam.
5. Derive τ = VAȳ/(Ib).
6. Show that the maximum shear stress is 1.5 times the average in a rectangle and 4/3 times in a circle.
7. Draw the shear stress distribution over an unsymmetrical I-section and over a T-section.
8. State the assumptions of pure torsion and derive T/J = τ/R = Gθ/L.
9. Define polar modulus, torsional rigidity and torsional stiffness. Derive the expression for the power transmitted by a shaft.
10. Design a hollow shaft for a given power, speed, shear stress and angle of twist.
11. Compare a hollow and a solid shaft of the same material and strength. Find the saving in weight.
12. Find the maximum shear stress and the angle of twist of a stepped shaft.
:::
