---
code: BME301
subject: Mechanics of Materials
scheme: VTU 2022 Scheme
module: 1
title: Simple Stress and Strain
syllabus: Normal and shear stress and strain, stress-strain diagram for brittle and ductile materials, Poisson's ratio, volumetric strain, elastic constants and relations between them, generalised Hooke's law, deformation of simple and compound bars, resilience, gradual, sudden, impact and shock loadings, thermal stresses. (Texts: F. Beer and R. Johnston, Mechanics of Materials; R. K. Bansal, Strength of Materials)
---

# 1.1 Introduction

**Mechanics of materials** studies how solid bodies behave when loads act on them. It answers two questions: Is the part **strong** enough, so that it does not break? Is it **stiff** enough, so that it does not deform too much? Every bolt, shaft, spring and pressure vessel of a machine is designed with these ideas.

## 1.1.1 Properties of materials

| Property | Meaning | Example |
|---|---|---|
| **Elasticity** | The body returns to its shape when the load is removed | Steel within the elastic limit |
| **Plasticity** | The body keeps the changed shape | Lead, hot steel |
| **Ductility** | It can be drawn into a wire; it stretches a lot before it breaks | Mild steel, copper |
| **Brittleness** | It breaks suddenly with very little stretching | Cast iron, glass, concrete |
| **Malleability** | It can be beaten into thin sheets | Gold, aluminium |
| **Toughness** | It absorbs much energy before it breaks | Manganese steel |
| **Hardness** | It resists scratching and wear | Tool steel |
| **Stiffness** | It resists deformation | Steel is stiffer than aluminium |

A material is **homogeneous** if its properties are the same at every point, and **isotropic** if they are the same in every direction.

## 1.1.2 Stress

When a load acts on a body, internal forces resist it. The internal resisting force per unit area is the **stress**.

**σ = P/A**

The unit is N/mm^{2}, which is the same as MPa. 1 N/mm^{2} = 10^{6} N/m^{2} and 1 GPa = 1000 N/mm^{2}.

:::fig Tension, compression and shear
type: draw
size: 460 63
poly 43 27.6 107 27.6 107 47.6 43 47.6 thin fill=blue
arrow 43 37.6 14 37.6 red
arrow 107 37.6 136 37.6 red
text 28 44 "P" center size=7.2
text 122 44 "P" center size=7.2
text 75 35 "σ = P/A" center size=7.2
text 75 7 "Tension" center bold size=7.6
poly 197 24.6 253 24.6 253 50.6 197 50.6 thin fill=blue
arrow 164 37.6 196 37.6 red
arrow 286 37.6 254 37.6 red
text 178 44 "P" center size=7.2
text 272 44 "P" center size=7.2
text 225 35 "σ = P/A" center size=7.2
text 225 7 "Compression" center bold size=7.6
poly 330 39.6 400 39.6 400 49.6 330 49.6 thin fill=blue
poly 360 29.6 430 29.6 430 39.6 360 39.6 thin fill=cream
poly 374 23.6 388 23.6 388 55.6 374 55.6 thin fill=grey
line 366 39.6 396 39.6 red
arrow 330 44.6 306 44.6 red
arrow 430 34.6 454 34.6 red
text 318 51 "F" center size=7.2
text 442 41 "F" center size=7.2
text 381 7 "Shear in a rivet, τ = F/A" center bold size=7.6
:::

- **Tensile stress:** the forces pull, and the bar becomes longer.
- **Compressive stress:** the forces push, and the bar becomes shorter.
- **Shear stress:** the forces are parallel to the resisting area, **τ = F/A**. Rivets, bolts and pins carry shear.

## 1.1.3 Strain

**Strain** is the change in dimension divided by the original dimension. It has no unit.

| Strain | Formula |
|---|---|
| Linear (longitudinal) strain | ε = δ/L |
| Lateral strain | change in width/original width |
| Shear strain | φ = angle of distortion, in radian |
| Volumetric strain | ε_{v} = change in volume/original volume |

# 1.2 Hooke's Law and Poisson's Ratio

**Hooke's law:** within the limit of proportionality the stress is proportional to the strain.

**σ = Eε**, where E is **Young's modulus**. For steel E is about 200 GPa, for copper 100 to 120 GPa, for aluminium 70 GPa.

From σ = P/A and ε = δ/L we get the **extension of a uniform bar**:

**δ = PL/(AE)**

In the same way, for shear: **τ = Gφ**, where G is the **modulus of rigidity**.

**Poisson's ratio.** A bar that is pulled becomes longer and also thinner. Within the elastic limit the two strains have a constant ratio:

**μ = lateral strain/longitudinal strain**

It is 0.25 to 0.33 for most metals, about 0.3 for steel, 0.1 to 0.2 for concrete and nearly 0.5 for rubber.

:::note Example 1 (a hollow tube)
A steel tube of 100 mm external and 80 mm internal diameter, 2 m long, carries an axial pull of 200 kN. Find the stress and the extension. E = 200 GPa.
A = π(100^{2} − 80^{2})/4 = 2827.4 mm^{2}.
σ = 200 000/2827.4 = **70.74 N/mm^{2}**.
δ = σL/E = 70.74 × 2000/200 000 = **0.707 mm**.
:::

### Example 2: Elastic constants from a tension test

**Question.** A bar of 30 mm diameter carries a pull of 60 kN. The extension measured on a gauge length of 200 mm is 0.09 mm, and the diameter decreases by 0.0039 mm. Find Poisson's ratio and the three elastic constants.

**Solution.** A = π × 30^{2}/4 = 706.86 mm^{2} and σ = 60 000/706.86 = 84.88 N/mm^{2}

Longitudinal strain ε = 0.09/200 = 4.5 × 10^{−4}

Lateral strain = 0.0039/30 = 1.3 × 10^{−4}

**μ = 1.3/4.5 = 0.289**

**E = σ/ε** = 84.88/(4.5 × 10^{−4}) = 188 628 N/mm^{2} = **188.6 GPa**

**G = E/[2(1 + μ)]** = 188.6/2.578 = **73.2 GPa**

**K = E/[3(1 − 2μ)]** = 188.6/(3 × 0.4222) = **148.9 GPa**

(The formulas for G and K are derived later in this module.)

# 1.3 Stress-Strain Diagram

A standard specimen is pulled slowly in a testing machine. **Stress** σ = load/original area and **strain** ε = extension/original gauge length are plotted against each other.

:::fig Stress-strain diagram of mild steel and of cast iron
type: draw
size: 460 176
arrow 30 24 262 24 navy
arrow 30 24 30 168 navy
text 262 12 "Strain ε" right size=7.5
text 36 163 "Stress σ" left size=7.5
line 30 24 60 98 red
earc 66 96 7 12 160 60 red
line 69.5 106.4 74 97 red
line 74 97 96 98 red
earc 170 98 74 50 180 90 red
earc 170 118 62 30 90 12 red
dot 56 88
dot 60 98
dot 69.5 106.4
dot 74 97
dot 170 148
dot 230.6 124.2
text 52 86 "A" right bold size=7.5
text 55 98 "B" right bold size=7.5
text 69 111 "C" center bold size=7.5
text 77 88 "D" left bold size=7.5
text 170 153 "E" center bold size=7.5
text 236 122 "F" left bold size=7.5
text 150 66 "A limit of proportionality   B elastic limit" center size=7
text 150 56 "C upper yield point   D lower yield point" center size=7
text 150 46 "E ultimate stress   F breaking point" center size=7
arrow 300 24 440 24 navy
arrow 300 24 300 168 navy
text 440 12 "Strain ε" right size=7.5
text 306 163 "Stress σ" left size=7.5
earc 368 24 68 92 180 104 red
dot 351.5 113.3
text 358 113 "Fracture" left size=7.5
text 372 66 "Cast iron: no yield," center size=7
text 372 56 "very small strain" center size=7
:::

**Salient points of the mild steel diagram**

1. **Limit of proportionality (A):** from O to A the graph is a straight line. Stress is proportional to strain, so Hooke's law σ = Eε holds and the slope is Young's modulus E.
2. **Elastic limit (B):** up to B the bar returns fully to its original length when the load is removed. Beyond B some strain is permanent (plastic).
3. **Upper yield point (C):** the bar suddenly begins to stretch without any increase of load.
4. **Lower yield point (D):** the load falls slightly and stays nearly constant while the bar keeps stretching. This is taken as the yield stress.
5. **Ultimate stress (E):** after yielding, strain hardening lets the bar take more load. E is the highest stress on the diagram. After E a **neck** forms.
6. **Breaking point (F):** the bar breaks at the neck with a cup-and-cone fracture. The nominal stress falls because the load falls while the original area is still used.

**Brittle material**

A brittle material such as cast iron has no yield point and no neck. The curve bends slightly and the bar breaks suddenly at a very small strain, so its ultimate and breaking stresses are the same. Its strength is far greater in compression than in tension.

## 1.3.1 Results of the tension test

- **Percentage elongation** = (final length − original length)/original length × 100
- **Percentage reduction in area** = (original area − area at the neck)/original area × 100
- **Proof stress:** aluminium and high-tensile steel show no clear yield point. The stress that leaves a permanent strain of 0.2% is then used in its place.
- **Factor of safety** = yield stress (or ultimate stress)/working stress
- **Working stress (safe stress):** the stress allowed in design. It is always much less than the yield stress.

### Example 3: Tension test on mild steel

**Question.** A mild steel specimen of 12.5 mm diameter and 50 mm gauge length gave: yield load 35 kN, maximum load 55 kN, final gauge length 64 mm, diameter at the neck 7.5 mm. Find the yield stress, the ultimate stress, the percentage elongation, the percentage reduction in area and the safe stress for a factor of safety of 2 on the yield stress.

**Solution.** A = π × 12.5^{2}/4 = 122.72 mm^{2}

Yield stress = 35 000/122.72 = **285.2 N/mm^{2}**

Ultimate stress = 55 000/122.72 = **448.2 N/mm^{2}**

Elongation = (64 − 50)/50 × 100 = **28%**

Reduction in area = (12.5^{2} − 7.5^{2})/12.5^{2} × 100 = **64%**

Safe stress = 285.2/2 = **142.6 N/mm^{2}**

# 1.4 Extension of Bars

## 1.4.1 Principle of superposition and stepped bars

If the area, the load or the material changes along the bar, find the extension of each part and add them:

**δ = Σ PL/(AE)**

### Example 4: Bar with Several Axial Forces

**Question.** State the principle of superposition. The steel bar ABCD shown is in equilibrium under the forces marked on it. Find the stress in each part and the total change in length. Take E = 200 GPa.

| Part | Length | Area |
|---|---|---|
| AB | 600 mm | 1000 mm² |
| BC | 1000 mm | 1500 mm² |
| CD | 1200 mm | 800 mm² |

**Solution.**

:::fig Stepped bar with axial forces at A, B, C and D
type: draw
size: 460 96
poly 90 40 156 40 156 72 90 72 fill=blue
poly 156 32 266 32 266 80 156 80 fill=cream
poly 266 43 398 43 398 69 266 69 fill=green
arrow 90 56 50 56 red
arrow 156 56 196 56 red
arrow 266 56 226 56 red
arrow 398 56 436 56 red
text 46 60 "60 kN" center size=7.2
text 176 61 "100 kN" center size=7.2
text 246 61 "70 kN" center size=7.2
text 436 62 "30 kN" center size=7.2
text 90 78 "A" center bold size=8
text 156 85 "B" center bold size=8
text 266 85 "C" center bold size=8
text 398 76 "D" center bold size=8
dim 90 18 156 18 "600 mm"
dim 156 18 266 18 "1000 mm"
dim 266 18 398 18 "1200 mm"
:::

**Principle of superposition**

When several loads act on a body that obeys Hooke's law, the total deformation is the algebraic sum of the deformations caused by each load acting alone.

**Force in each part**

Check of equilibrium: forces to the right = 100 + 30 = 130 kN; forces to the left = 60 + 70 = 130 kN.

Cut each part and add the forces on its left side:

- AB: +60 kN (tension)
- BC: 60 − 100 = −40 kN (compression)
- CD: −40 + 70 = +30 kN (tension)

**Stress and change in length**

| Part | Stress P/A (N/mm²) | δ = PL/(AE) (mm) |
|---|---|---|
| AB | 60 000/1000 = 60 (tension) | 60 × 600/200 000 = +0.180 |
| BC | 40 000/1500 = 26.67 (compression) | −26.67 × 1000/200 000 = −0.133 |
| CD | 30 000/800 = 37.5 (tension) | 37.5 × 1200/200 000 = +0.225 |

Total change = 0.180 − 0.133 + 0.225 = **0.272 mm (extension)**

## 1.4.2 Tapering bar of circular section

:::fig Uniformly tapering circular bar
type: draw
size: 460 104
poly 110 24 110 88 350 72 350 40 fill=blue
line 90 56 375 56 center
line 220 31.3 220 80.7 thin
line 232 32.1 232 79.9 thin
arrow 110 56 66 56 red
arrow 350 56 394 56 red
text 60 53 "P" right bold size=8
text 400 53 "P" left bold size=8
line 96 24 108 24 cons
line 96 88 108 88 cons
line 352 40 372 40 cons
line 352 72 372 72 cons
arrow 100 40 100 24 thin
arrow 100 72 100 88 thin
arrow 366 48 366 40 thin
arrow 366 64 366 72 thin
text 96 76 "d₁" right size=7.5
text 371 66 "d₂" left size=7.5
dim 110 10 350 10 "L"
dim 110 94 220 94 "x"
text 226 86 "dx" center size=7
:::

**Derivation**

Let d_{1} be the larger diameter, d_{2} the smaller diameter and L the length. The diameter falls uniformly, so at a distance x from the larger end

d = d_{1} − kx, where k = (d_{1} − d_{2})/L

Area at x: A = π(d_{1} − kx)^{2}/4

Extension of a small length dx: dδ = P dx/(AE) = 4P dx/[πE(d_{1} − kx)^{2}]

Total extension:

δ = (4P/πE) ∫_{0}^{L} (d_{1} − kx)^{−2} dx = (4P/πE) [1/(k(d_{1} − kx))]_{0}^{L}

= (4P/πEk) [1/d_{2} − 1/d_{1}], since d_{1} − kL = d_{2}

= (4P/πEk) (d_{1} − d_{2})/(d_{1}d_{2})

Put (d_{1} − d_{2}) = kL:

**δ = 4PL/(πE d_{1}d_{2})**

If d_{1} = d_{2} = d, this becomes 4PL/(πEd^{2}) = PL/(AE), the result for a uniform bar.

:::note Example 5 (tapering circular bar)
A steel bar 1.2 m long tapers from 45 mm to 25 mm diameter and carries a pull of 80 kN. Find its extension. E = 200 GPa.
δ = 4PL/(πE d_{1}d_{2}) = 4 × 80 × 10^{3} × 1200/(π × 200 × 10^{3} × 45 × 25) = 384 × 10^{6}/(706.86 × 10^{6}) = **0.543 mm**.
A uniform bar with the mean diameter of 35 mm would extend by 0.499 mm, so the mean diameter must not be used.
:::

## 1.4.3 Tapering bar of rectangular section

:::fig Flat bar of uniform thickness with tapering width
type: draw
size: 460 104
poly 110 20 110 90 350 76 350 34 fill=cream
line 90 55 375 55 center
line 220 26.4 220 83.6 thin
line 232 27 232 83 thin
arrow 110 55 66 55 red
arrow 350 55 394 55 red
text 60 52 "P" right bold size=8
text 400 52 "P" left bold size=8
line 96 20 108 20 cons
line 96 90 108 90 cons
arrow 100 36 100 20 thin
arrow 100 74 100 90 thin
text 96 76 "b₁" right size=7.5
line 352 34 372 34 cons
line 352 76 372 76 cons
arrow 366 44 366 34 thin
arrow 366 66 366 76 thin
text 371 68 "b₂" left size=7.5
dim 110 8 350 8 "L"
dim 110 96 220 96 "x"
text 226 88 "dx" center size=7
:::

**Derivation**

The width falls uniformly, so at a distance x from the wider end

b = b_{1} − kx, where k = (b_{1} − b_{2})/L

Area at x: A = (b_{1} − kx)t

Extension of a small length dx: dδ = P dx/(AE) = P dx/[E t (b_{1} − kx)]

Total extension:

δ = [P/(Et)] ∫_{0}^{L} dx/(b_{1} − kx) = [P/(Et)] × (−1/k) [log_{e}(b_{1} − kx)]_{0}^{L}

At x = L, b_{1} − kL = b_{2}. So

δ = [P/(Etk)] (log_{e} b_{1} − log_{e} b_{2})

**δ = PL/[Et(b_{1} − b_{2})] × log_{e}(b_{1}/b_{2})**

:::note Example 6 (tapering flat bar)
A steel bar 900 mm long and 12 mm thick tapers in width from 100 mm to 60 mm. It carries a pull of 90 kN. Find the extension. E = 200 GPa.
PL/[Et(b_{1} − b_{2})] = 90 × 10^{3} × 900/(200 × 10^{3} × 12 × 40) = 0.84375 mm.
δ = 0.84375 × log_{e}(100/60) = 0.84375 × 0.5108 = **0.431 mm**.
:::

## 1.4.4 Extension of a bar due to its own weight

A bar of length L hangs from its upper end. Its weight per unit volume is γ. At a height x from the lower end the load is the weight below, γAx. The stress there is γx.

Extension of a small length: dδ = (γx/E) dx

**δ = ∫_{0}^{L} (γx/E) dx = γL^{2}/(2E)**

With the total weight W = γAL this is WL/(2AE), half of the extension that the same weight would cause as a load at the lower end.

:::note Example 7 (a long steel wire)
A steel wire 50 m long hangs vertically. Find the maximum stress and the extension due to its own weight. γ = 78.5 kN/m^{3}, E = 200 GPa.
γ = 78.5 × 10^{−6} N/mm^{3}. Maximum stress = γL = 78.5 × 10^{−6} × 50 000 = **3.93 N/mm^{2}**, at the top.
δ = 78.5 × 10^{−6} × (50 000)^{2}/(2 × 200 000) = **0.49 mm**.
:::

# 1.5 Compound Bars

### Example 8: Compound Bar

**Question.** What is a compound bar? A steel rod of 30 mm diameter is placed inside a copper tube of 50 mm external and 35 mm internal diameter. Both are 500 mm long and together carry a compressive load of 100 kN. Find the stress and the load in each, and the shortening. E for steel is 200 GPa and for copper 100 GPa.

**Solution.**

A **compound bar** is made of two or more materials joined so that they extend or shorten together. Two conditions solve every problem:

1. **Equilibrium:** the total load is the sum of the loads in the parts, P = σ_{s}A_{s} + σ_{c}A_{c}.
2. **Compatibility:** for equal lengths the strains are equal, σ_{s}/E_{s} = σ_{c}/E_{c}.

:::fig Steel rod inside a copper tube
type: draw
size: 460 110
poly 180 26 280 26 280 84 180 84 fill=cream
hatch 180 26 195 26 195 84 180 84
hatch 265 26 280 26 280 84 265 84
line 195 26 195 84
line 265 26 265 84
poly 200 26 260 26 260 84 200 84 fill=blue
poly 168 84 292 84 292 92 168 92 fill=lav
poly 168 18 292 18 292 26 168 26 fill=lav
arrow 230 108 230 93 red
arrow 230 3 230 17 red
text 238 100 "100 kN" left size=7.5
text 230 52 "Steel" center bold size=7.5
text 318 60 "Copper tube" left size=7.5
arrow 316 62 274 62
dim 160 26 160 84 "500 mm"
:::

**Areas**

A_{s} = π(30)^{2}/4 = 706.86 mm²

A_{c} = π(50^{2} − 35^{2})/4 = 1001.38 mm²

**Compatibility**

σ_{s} = σ_{c} (E_{s}/E_{c}) = σ_{c} (200/100) = 2σ_{c}

**Equilibrium**

2σ_{c} × 706.86 + σ_{c} × 1001.38 = 100 × 10^{3}

2415.10 σ_{c} = 100 × 10^{3}

**σ_{c} = 41.41 N/mm²** and **σ_{s} = 82.81 N/mm²** (both compressive)

**Loads**

P_{s} = 82.81 × 706.86 = 58 536 N = **58.54 kN**

P_{c} = 41.41 × 1001.38 = 41 463 N = **41.46 kN**. The sum is 100 kN, as it should be.

**Shortening**

δ = σ_{s}L/E_{s} = 82.81 × 500/(200 × 10^{3}) = **0.207 mm**

The ratio m = E_{s}/E_{c} is the **modular ratio**. The bolt with its sleeve and the steel wire with an aluminium cover are other compound bars.

# 1.6 Volumetric Strain and Generalised Hooke's Law

## 1.6.1 Volumetric strain of a rectangular bar

Let the sides be x, y, z, so V = xyz. For small changes δV = yz δx + zx δy + xy δz. Divide by V:

**ε_{v} = δV/V = ε_{x} + ε_{y} + ε_{z}**

The volumetric strain is the sum of the three linear strains. For a bar with an axial stress σ only, ε_{x} = σ/E and ε_{y} = ε_{z} = −μσ/E, so

**ε_{v} = (σ/E)(1 − 2μ)**

For a **cylindrical rod** V = πd^{2}L/4, so **ε_{v} = 2ε_{d} + ε_{L}**.

## 1.6.2 Generalised Hooke's law

:::fig Block with stresses in three directions
type: draw
size: 460 145
poly 195 37 251 37 251 93 195 93 thin fill=blue
poly 195 93 251 93 275 113 219 113 thin fill=cream
poly 251 37 275 57 275 113 251 93 thin fill=grey
arrow 264 75 306 75 red
text 310 72.4 "σ_{x}" left size=8
arrow 195 65 158 65 red
text 154 62.4 "σ_{x}" right size=8
arrow 235 104 235 139 red
text 240 132.4 "σ_{y}" left size=8
arrow 223 37 223 7 red
text 228 8.4 "σ_{y}" left size=8
arrow 212 57 184 33 red
text 180 28.4 "σ_{z}" right size=8
:::

Each stress causes a strain in its own direction and lateral strains in the other two. By superposition:

**ε_{x} = [σ_{x} − μ(σ_{y} + σ_{z})]/E**

**ε_{y} = [σ_{y} − μ(σ_{z} + σ_{x})]/E**

**ε_{z} = [σ_{z} − μ(σ_{x} + σ_{y})]/E**

Add the three: **ε_{v} = (σ_{x} + σ_{y} + σ_{z})(1 − 2μ)/E**

Tension is positive and compression is negative.

### Example 9: Block with forces in three directions

**Question.** A steel block is 250 mm long (x), 50 mm wide (y) and 100 mm deep (z). It carries a pull of 400 kN along x, a compression of 1000 kN along y and a pull of 500 kN along z. Find the strains and the change in volume. E = 200 GPa, μ = 0.25.

**Solution.**

σ_{x} = 400 000/(50 × 100) = **+80 N/mm^{2}**

σ_{y} = −1 000 000/(250 × 100) = **−40 N/mm^{2}**

σ_{z} = 500 000/(250 × 50) = **+40 N/mm^{2}**

ε_{x} = [80 − 0.25(−40 + 40)]/200 000 = 4.0 × 10^{−4}

ε_{y} = [−40 − 0.25(40 + 80)]/200 000 = −3.5 × 10^{−4}

ε_{z} = [40 − 0.25(80 − 40)]/200 000 = 1.5 × 10^{−4}

ε_{v} = (4.0 − 3.5 + 1.5) × 10^{−4} = **2.0 × 10^{−4}**

Check: (80 − 40 + 40)(1 − 0.5)/200 000 = 2.0 × 10^{−4}

V = 250 × 50 × 100 = 1.25 × 10^{6} mm^{3}

**δV = 2.0 × 10^{−4} × 1.25 × 10^{6} = 250 mm^{3}** (increase)

# 1.7 Shear and the Elastic Constants

## 1.7.1 Complementary shear stress

:::fig Simple shear and the stresses on the diagonal planes
type: draw
size: 460 125
poly 80 27.6 152 27.6 152 99.6 80 99.6 thin fill=blue
arrow 86 106.6 146 106.6 red
arrow 146 20.6 86 20.6 red
arrow 159 33.6 159 93.6 red
arrow 73 93.6 73 33.6 red
text 116 113 "τ" center size=8
text 116 7 "τ" center size=8
text 164 61 "τ'" left size=8
text 68 61 "τ'" right size=8
text 86 32 "A" center bold size=7.2
text 146 32 "B" center bold size=7.2
text 146 90 "C" center bold size=7.2
text 86 90 "D" center bold size=7.2
line 80 27.6 152 99.6 hidden
line 152 27.6 80 99.6 hidden
poly 290 25.6 328 63.6 290 101.6 252 63.6 thin fill=cream
arrow 310.5 84.1 329.6 103.2 red
arrow 269.5 43.1 250.4 24 red
arrow 250.4 103.2 269.5 84.1 red
arrow 329.6 24 310.5 43.1 red
text 334 101 "σ = τ (tension along AC)" left size=7.2
text 334 21 "σ = τ (compression along BD)" left size=7.2
text 290 61 "no shear" center size=6.8
:::

A shear stress τ acts on the top and the bottom faces of a small block. The two forces τ(AB × 1) form a couple of the moment τ(AB × 1) × BC. The block does not turn, so there must be an equal and opposite couple on the vertical faces, τ'(BC × 1) × AB. Therefore

**τ' = τ**

A shear stress on one plane is always accompanied by an equal shear stress on the plane at right angles to it. This is the **complementary shear stress**. A block with only these stresses on its faces is in a state of **simple (pure) shear**.

**Stresses on the diagonals.** Consider the part of a square block on one side of the diagonal. The two shear forces, each τa, have the resultant √2 τa at right angles to the diagonal. The area of the diagonal plane is √2 a. So a direct stress **equal to τ** acts on the diagonal planes: tension on one and compression on the other. This result is used in the next derivation.

## 1.7.2 Relations between the elastic constants

**Definitions**

| Constant | Meaning |
|---|---|
| Young's modulus E | Direct stress ÷ direct strain within the elastic limit |
| Rigidity modulus G | Shear stress ÷ shear strain within the elastic limit |
| Bulk modulus K | Equal direct stress on all faces ÷ volumetric strain |
| Poisson's ratio μ | Lateral strain ÷ longitudinal strain |

**Relation between E and G**

:::fig Square block under pure shear
type: draw
size: 460 118
poly 150 22 230 22 230 102 150 102 fill=blue
line 150 22 172 102 red
line 230 22 252 102 red
line 172 102 252 102 red
line 150 22 230 102 hidden
line 150 22 252 102 navy
line 230 102 238.5 91.4 thin
arrow 182 110 224 110 red
arrow 220 14 158 14 red
text 203 112 "τ" center size=8
text 189 5 "τ" center size=8
text 143 14 "A" center bold size=8
text 238 14 "B" center bold size=8
text 231 106 "C" center bold size=8
text 258 104 "C'" left bold size=8
text 144 100 "D" center bold size=8
text 172 105 "D'" center bold size=8
text 155 62 "φ" left size=8
text 243 86 "F" left bold size=8
text 300 78 "Diagonal AC stretches to AC'." left size=7.5
text 300 66 "CF is perpendicular to AC'," left size=7.5
text 300 54 "so FC' is the extension." left size=7.5
:::

A square block ABCD of side a is under shear stress τ. The top face moves by CC' = aφ, where φ = τ/G.

Strain of diagonal AC = FC'/AC = CC' cos 45°/(a√2) = aφ/(2a) = φ/2 = **τ/(2G)**   … (1)

Pure shear gives a tensile stress τ along AC and a compressive stress τ along BD. So the strain along AC is also

τ/E + μτ/E = **(τ/E)(1 + μ)**   … (2)

Equating (1) and (2): **E = 2G(1 + μ)**

**Relation between E and K**

Take a cube with equal tensile stress σ on all its faces. The strain in any one direction is

ε = σ/E − μσ/E − μσ/E = (σ/E)(1 − 2μ)

Volumetric strain ε_{v} = 3ε = (3σ/E)(1 − 2μ)

K = σ/ε_{v} = E/[3(1 − 2μ)], so **E = 3K(1 − 2μ)**

**Relation between E, G and K**

From the first result, μ = E/(2G) − 1. Put this in the second:

E = 3K[1 − E/G + 2] = 9K − 3KE/G

E(1 + 3K/G) = 9K, so **E = 9KG/(3K + G)**

:::note Example 10 (using the relations)
For a material E = 200 GPa and G = 80 GPa. Find Poisson's ratio and the bulk modulus.
E = 2G(1 + μ): 200 = 160(1 + μ), so **μ = 0.25**.
K = E/[3(1 − 2μ)] = 200/(3 × 0.5) = **133.3 GPa**.
Check with E = 9KG/(3K + G) = 9 × 133.3 × 80/(400 + 80) = 200 GPa.
:::

# 1.8 Thermal Stresses

### Example 11: Thermal Stress

**Question.** What is thermal stress? The steel bar shown is held between two rigid supports and its temperature rises by 50 °C. Find the stress in each part (a) if the supports do not yield, (b) if they yield by 0.2 mm. Take E = 200 GPa and α = 12 × 10⁻⁶ per °C.

**Solution.**

:::fig Stepped bar between rigid supports
type: draw
size: 460 92
line 90 22 90 84
hatch 80 22 90 22 90 84 80 84
line 380 22 380 84
hatch 380 22 390 22 390 84 380 84
poly 90 43 206 43 206 63 90 63 fill=blue
poly 206 33 380 33 380 73 206 73 fill=cream
text 148 50 "500 mm²" center size=7.2
text 293 50 "1000 mm²" center size=7.2
text 97 68 "A" left bold size=8
text 206 78 "C" center bold size=8
text 372 78 "B" right bold size=8
dim 90 16 206 16 "400 mm"
dim 206 16 380 16 "600 mm"
:::

**Thermal stress**

A bar of length L heated by T would expand freely by αTL. If the expansion is prevented, the supports push back and a compressive stress is set up, called thermal stress. For a uniform bar the strain prevented is αT, so **σ = αTE**. If the supports yield by a, then σ = (αTL − a)E/L.

**(a) Supports do not yield**

Free expansion = αT(L_{1} + L_{2}) = 12 × 10^{−6} × 50 × 1000 = 0.6 mm

The same force R acts in both parts and must shorten the bar by 0.6 mm:

(R/E)(L_{1}/A_{1} + L_{2}/A_{2}) = 0.6

(R/200 000)(400/500 + 600/1000) = 0.6, so R × 1.4 = 120 000 and R = **85 714 N = 85.71 kN**

Stress in AC = 85 714/500 = **171.4 N/mm² (compressive)**

Stress in CB = 85 714/1000 = **85.7 N/mm² (compressive)**

**(b) Supports yield by 0.2 mm**

Expansion prevented = 0.6 − 0.2 = 0.4 mm

R = 0.4 × 200 000/1.4 = 57 143 N

Stress in AC = **114.3 N/mm²** and in CB = **57.1 N/mm²**, both compressive.

## 1.8.1 Compound bars subjected to a change of temperature

:::fig Copper (upper bar) and steel (lower bar) when they are heated
type: draw
size: 460 142.4
poly 110 105 300 105 300 117 110 117 thin fill=pink
poly 110 93 300 93 300 105 110 105 thin fill=blue
text 102 102.4 "Cold" right size=7.2
line 110 90 110 120 thick
poly 110 65 350 65 350 77 110 77 thin fill=pink
poly 110 53 320 53 320 65 110 65 thin fill=blue
text 102 62.4 "Heated, if free" right size=7.2
line 110 50 110 80 thick
poly 110 25 334 25 334 37 110 37 thin fill=pink
poly 110 13 334 13 334 25 110 25 thin fill=blue
text 102 22.4 "Heated, joined" right size=7.2
line 110 10 110 40 thick
line 300 7 300 127 hidden
line 334 10 334 40 thick
text 205 108.4 "Copper" center size=7.2
text 205 96.4 "Steel" center size=7.2
text 356 68.4 "α_{c}TL" left size=7.2
text 326 56.4 "α_{s}TL" left size=7.2
text 342 28.4 "copper is pushed back" left size=7.2
text 342 16.4 "steel is pulled" left size=7.2
text 300 130.4 "L" center bold size=7.6
:::

Two bars of different materials are rigidly joined at the ends. When they are heated, copper wants to expand more than steel. Because they are joined, they must have the same length. The copper is held back (**compression**) and the steel is pulled (**tension**).

**1. Equilibrium:** there is no external load, so σ_{s}A_{s} = σ_{c}A_{c}

**2. Compatibility:** α_{s}TL + σ_{s}L/E_{s} = α_{c}TL − σ_{c}L/E_{c}, so

**σ_{s}/E_{s} + σ_{c}/E_{c} = (α_{c} − α_{s})T**

### Example 12: Steel rod in a copper tube, heated

**Question.** A steel rod of 20 mm diameter is inside a copper tube of 40 mm external and 30 mm internal diameter. The ends are rigidly joined and the length is 1 m. Find the stresses and the change in length when the temperature rises by 60 °C. E_{s} = 200 GPa, E_{c} = 100 GPa, α_{s} = 12 × 10^{−6} and α_{c} = 17.5 × 10^{−6} per °C.

**Solution.** A_{s} = π × 20^{2}/4 = 314.16 mm^{2} and A_{c} = π(40^{2} − 30^{2})/4 = 549.78 mm^{2}

Equilibrium: σ_{s} = σ_{c} × 549.78/314.16 = 1.75σ_{c}

Compatibility: 1.75σ_{c}/200 000 + σ_{c}/100 000 = (17.5 − 12) × 10^{−6} × 60

1.875 × 10^{−5} σ_{c} = 3.3 × 10^{−4}

**σ_{c} = 17.6 N/mm^{2} (compression)** and **σ_{s} = 1.75 × 17.6 = 30.8 N/mm^{2} (tension)**

Change in length = α_{s}TL + σ_{s}L/E_{s} = 0.72 + 0.154 = **0.874 mm**

Check with copper: 17.5 × 10^{−6} × 60 × 1000 − 17.6 × 1000/100 000 = 1.05 − 0.176 = 0.874 mm

# 1.9 Resilience and Impact Loading

**Definitions**

- **Resilience** is the strain energy stored in a body within the elastic limit, U = σ^{2}AL/(2E).
- **Proof resilience** is the largest strain energy that can be stored without permanent set, that is, up to the elastic limit.
- **Modulus of resilience** is the proof resilience per unit volume, σ_{e}^{2}/(2E).

**Gradual and sudden loads**

For a gradual load the work done is Pδ/2, which gives σ = P/A. For a sudden load the whole of P acts through δ, so Pδ = σAδ/2 and **σ = 2P/A**, which is twice the stress of a gradual load.

**Load falling through a height h**

:::fig Weight falling on a collar
type: draw
size: 460 112
line 190 104 270 104
hatch 190 104 270 104 270 111 190 111
poly 226 24 234 24 234 104 226 104 fill=blue
poly 206 16 254 16 254 24 206 24 fill=cream
poly 208 64 224 64 224 80 208 80 fill=pink
poly 236 64 252 64 252 80 236 80 fill=pink
arrow 216 62 216 27 red
arrow 244 62 244 27 red
text 262 69 "W" left bold size=8
dim 196 24 196 64 "h"
text 262 17 "Collar" left size=7.5
dim 290 24 290 104 "L"
:::

Work done by the weight = energy stored in the rod

W(h + δ) = σ^{2}AL/(2E), with δ = σL/E

Wh + WσL/E = σ^{2}AL/(2E)

Multiply by 2E/(AL): σ^{2} − (2W/A)σ − 2WhE/(AL) = 0

Taking the positive root of this quadratic:

**σ = (W/A) [1 + √(1 + 2hAE/(WL))]**

If h = 0, this gives σ = 2W/A, the sudden-load result.

**Shock load:** a load that acts for a very short time, for example an explosion or a hammer blow. The energy given to the body is known. It is put equal to the strain energy: U = σ^{2}AL/(2E), so **σ = √[2EU/(AL)]**.

| Kind of load | Stress |
|---|---|
| Gradual | P/A |
| Sudden | 2P/A |
| Impact (falls through h) | (W/A)[1 + √(1 + 2hAE/(WL))] |
| Shock (energy U) | √[2EU/(AL)] |

:::note Example 13 (gradual and sudden load)
A rod of 25 mm diameter and 1.5 m length carries 40 kN. Find the stress, the extension and the strain energy if the load is (a) gradual (b) sudden. E = 200 GPa.
A = 490.87 mm^{2} and the volume AL = 736 310 mm^{3}.
(a) σ = 40 000/490.87 = **81.49 N/mm^{2}**, δ = 81.49 × 1500/200 000 = **0.611 mm**, U = σ^{2}AL/(2E) = **12 223 N·mm**.
(b) σ = 2 × 81.49 = **162.97 N/mm^{2}**, δ = **1.222 mm**, U = 4 × 12 223 = **48 892 N·mm**.
:::

### Example 14: Weight falling on a collar

**Question.** A weight of 500 N falls 40 mm on to a collar at the end of a vertical rod 20 mm in diameter and 2 m long. Find the maximum stress and the extension. E = 200 GPa.

**Solution.**

A = π(20)^{2}/4 = 314.16 mm² and W/A = 500/314.16 = 1.592 N/mm²

2hAE/(WL) = 2 × 40 × 314.16 × 200 000/(500 × 2000) = 5026.5

σ = 1.592 [1 + √5027.5] = 1.592 × 71.905 = **114.4 N/mm²**

δ = σL/E = 114.4 × 2000/200 000 = **1.144 mm**

The weight is small, but the stress is 72 times the stress W/A of the same weight as a gradual load. Impact must always be avoided or cushioned.

:::note Common mistakes in this module
Using the diameter in mm and the load in kN together. Change kN to N first.
Taking the external diameter for the area of a hollow bar.
Using PL/(AE) with the mean diameter for a tapering bar.
Forgetting the sign of the force in one part of a stepped bar. Draw the free body of each part.
Writing equal stresses for the two materials of a compound bar. The strains are equal, not the stresses.
Adding the free expansions of a heated compound bar. Only the difference (α_{c} − α_{s})TL causes stress.
:::

# 1.10 Practice (with answers)

:::panel
1. **A rod of 20 mm diameter carries 31.4 kN. Find the stress.** A = 314.16 mm^{2}: 100 N/mm^{2}.
2. **A steel wire 3 m long has a stress of 120 N/mm^{2}. Find the extension.** 120 × 3000/200 000 = 1.8 mm.
3. **E = 210 GPa and μ = 0.3. Find G.** 210/2.6 = 80.8 GPa.
4. **Find the volumetric strain of a steel bar with σ = 100 N/mm^{2} and μ = 0.3.** 100 × 0.4/200 000 = 2 × 10^{−4}.
5. **A steel rail is fixed at both ends and heated by 40 °C. Find the stress. α = 12 × 10^{−6}.** 12 × 10^{−6} × 40 × 200 000 = 96 N/mm^{2}, compression.
6. **The yield stress is 250 N/mm^{2} and the factor of safety 1.67. Find the working stress.** 150 N/mm^{2}.
7. **A round bar tapers from 40 mm to 20 mm in 1 m and carries 50 kN. Find the extension.** 4 × 50 000 × 1000/(π × 200 000 × 800) = 0.398 mm.
8. **The elastic limit of a steel is 250 N/mm^{2}. Find the modulus of resilience.** 250^{2}/(2 × 200 000) = 0.156 N·mm/mm^{3}.
:::

# Quick Revision

:::panel
- σ = P/A, ε = δ/L, σ = Eε, δ = PL/(AE), τ = Gφ, μ = lateral strain/longitudinal strain.
- Mild steel: proportional limit, elastic limit, upper and lower yield, ultimate stress, fracture. A brittle material has no yield point.
- Tapering round bar: δ = 4PL/(πE d_{1}d_{2}). Tapering flat bar: δ = PL log_{e}(b_{1}/b_{2})/[Et(b_{1} − b_{2})]. Own weight: γL^{2}/(2E).
- Compound bar: P = σ_{1}A_{1} + σ_{2}A_{2} and σ_{1}/E_{1} = σ_{2}/E_{2}.
- ε_{v} = ε_{x} + ε_{y} + ε_{z} = (σ_{x} + σ_{y} + σ_{z})(1 − 2μ)/E.
- E = 2G(1 + μ) = 3K(1 − 2μ) = 9KG/(3K + G).
- Thermal stress of a held bar: αTE, or (αTL − a)E/L if the supports yield by a.
- Heated compound bar: σ_{1}A_{1} = σ_{2}A_{2} and σ_{1}/E_{1} + σ_{2}/E_{2} = (α_{2} − α_{1})T.
- Sudden load: twice the gradual stress. Impact: σ = (W/A)[1 + √(1 + 2hAE/(WL))]. Modulus of resilience: σ_{e}^{2}/(2E).
:::

# 1.11 Important Exam Questions

:::panel
1. Draw the stress-strain diagram of mild steel and explain the salient points.
2. Derive the extension of a uniformly tapering circular bar.
3. Derive the extension of a flat bar of uniform thickness with tapering width.
4. State the principle of superposition. Find the stresses and the change in length of a stepped bar with several axial forces.
5. Define the elastic constants. Derive E = 2G(1 + μ) and E = 3K(1 − 2μ), and show that E = 9KG/(3K + G).
6. Derive the volumetric strain of a rectangular bar with three direct stresses.
7. Find the stresses and the shortening of a steel rod in a copper tube that carry a load together.
8. Explain thermal stress. Find the stresses in a stepped bar between two supports when the temperature rises.
9. Find the stresses in a compound bar of steel and copper when the temperature rises.
10. Explain simple shear and complementary shear stress.
11. Define resilience, proof resilience and modulus of resilience. Derive the stress due to a falling weight.
:::
