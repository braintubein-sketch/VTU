---
code: BME301
subject: Mechanics of Materials
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Mechanics of Materials, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the figure, every step of the derivation and every step of the calculation. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so solve a few more problems of each type with different numbers as well.
---

# Module 1: Simple Stress and Strain

## Stress-Strain Diagram :: Draw the stress-strain diagram of mild steel (a ductile material) and explain its salient points. How does the diagram of a brittle material differ? [8 marks]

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

## Extension of a Tapering Circular Bar :: Derive an expression for the extension of a uniformly tapering circular bar under an axial load P. Use it for a steel bar 1.2 m long that tapers from 45 mm to 25 mm diameter and carries 80 kN. Take E = 200 GPa. [8 marks]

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

**Problem**

δ = 4 × 80 × 10^{3} × 1200/(π × 200 × 10^{3} × 45 × 25) = 384 × 10^{6}/(706.86 × 10^{6})

**δ = 0.543 mm**

## Relation Between Elastic Constants :: Define E, G, K and Poisson's ratio. Derive E = 2G(1 + μ) and E = 3K(1 − 2μ), and hence show that E = 9KG/(3K + G). [10 marks]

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

## Bar with Several Axial Forces :: State the principle of superposition. The steel bar ABCD shown is in equilibrium under the forces marked on it. Find the stress in each part and the total change in length. Take E = 200 GPa. [8 marks]
| Part | Length | Area |
|---|---|---|
| AB | 600 mm | 1000 mm² |
| BC | 1000 mm | 1500 mm² |
| CD | 1200 mm | 800 mm² |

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

## Compound Bar :: What is a compound bar? A steel rod of 30 mm diameter is placed inside a copper tube of 50 mm external and 35 mm internal diameter. Both are 500 mm long and together carry a compressive load of 100 kN. Find the stress and the load in each, and the shortening. E for steel is 200 GPa and for copper 100 GPa. [8 marks]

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

## Thermal Stress :: What is thermal stress? The steel bar shown is held between two rigid supports and its temperature rises by 50 °C. Find the stress in each part (a) if the supports do not yield, (b) if they yield by 0.2 mm. Take E = 200 GPa and α = 12 × 10⁻⁶ per °C. [8 marks]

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

## Resilience and Impact Load :: Define resilience, proof resilience and modulus of resilience. Derive the stress due to a load W that falls through a height h. A 500 N weight falls 40 mm on to a collar at the end of a vertical rod 20 mm in diameter and 2 m long. Find the maximum stress and the extension. Take E = 200 GPa. [10 marks]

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

**Problem**

A = π(20)^{2}/4 = 314.16 mm² and W/A = 500/314.16 = 1.592 N/mm²

2hAE/(WL) = 2 × 40 × 314.16 × 200 000/(500 × 2000) = 5026.5

σ = 1.592 [1 + √5027.5] = 1.592 × 71.905 = **114.4 N/mm²**

δ = σL/E = 114.4 × 2000/200 000 = **1.144 mm**

# Module 2: Bi-axial Stress System, Thick and Thin Cylinders

## Stresses on an Inclined Plane :: A rectangular element carries direct stresses σ_{x} and σ_{y} on two perpendicular planes together with a shear stress τ. Derive the normal and tangential stresses on a plane inclined at θ to the plane of σ_{x}. [10 marks]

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

## Principal Stresses and Principal Planes :: Define principal plane and principal stress and derive the expressions for them. At a point σ_{x} = 100 N/mm² (tensile), σ_{y} = 40 N/mm² (tensile) and τ = 40 N/mm². Find the principal stresses, the principal planes, the maximum shear stress, and the stresses on a plane at 30° to the plane of σ_{x}. [10 marks]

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

**Problem**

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

## Mohr's Circle :: Explain how Mohr's circle is drawn for a two-dimensional stress system. Use it to find the principal stresses, the principal planes and the maximum shear stress when σ_{x} = 90 N/mm² (tensile), σ_{y} = 30 N/mm² (compressive) and τ = 45 N/mm². [8 marks]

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

## Thin Cylinder: Hoop and Longitudinal Stress :: What is a thin cylinder? Derive the expressions for the hoop stress and the longitudinal stress in a thin cylinder under internal pressure p. [8 marks]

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

## Change in Volume of a Thin Cylinder :: Show that the volumetric strain of a thin cylinder is pd(5 − 4μ)/(4tE). A cylinder 2.5 m long, 800 mm in internal diameter and 12 mm thick carries a pressure of 2 N/mm². Find the maximum shear stress and the changes in diameter, length and volume. Take E = 200 GPa and μ = 0.3. [10 marks]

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

## Lame's Equations for a Thick Cylinder :: State the assumptions of Lame's theory and derive the expressions for the radial and hoop stresses in a thick cylinder. [10 marks]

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

## Problem on a Thick Cylinder :: A thick cylinder of 200 mm internal and 300 mm external diameter carries an internal pressure of 40 N/mm². Find the hoop stress at the inner, middle and outer surfaces and sketch the variation of the hoop and radial stresses across the wall. [8 marks]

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

# Module 3: Bending Moment and Shear Force in Beams

## Types of Beams, Supports and Loads :: Explain the types of supports, and with sketches the types of beams and loads. State the sign convention for shear force and bending moment. [10 marks]

A **beam** is a structural member that carries loads at right angles to its axis.

**Types of supports**

| Support | Movement allowed | Reactions |
|---|---|---|
| Roller | Rotation and movement along the surface | One (normal to the surface) |
| Hinge or pin | Rotation only | Two (vertical and horizontal) |
| Fixed | None | Three (vertical, horizontal and a moment) |

**Types of beams**

:::fig Common types of beams
type: draw
size: 460 134
line 28 106 128 106 navy
hatch 18 92 28 92 28 120 18 120
line 28 92 28 120
arrow 128 126 128 108 red
text 78 86 "Cantilever" center size=7.5
line 178 106 288 106 navy
poly 178 106 172 97 184 97 fill=cream
poly 288 106 282 97 294 97 fill=cream
arrow 233 126 233 108 red
text 233 86 "Simply supported" center size=7.5
line 330 106 442 106 navy
poly 342 106 336 97 348 97 fill=cream
poly 410 106 404 97 416 97 fill=cream
arrow 442 126 442 108 red
text 386 86 "Overhanging" center size=7.5
line 28 38 128 38 navy
hatch 18 24 28 24 28 52 18 52
line 28 24 28 52
hatch 128 24 138 24 138 52 128 52
line 128 24 128 52
arrow 78 58 78 40 red
text 78 12 "Fixed" center size=7.5
line 178 38 288 38 navy
hatch 168 24 178 24 178 52 168 52
line 178 24 178 52
poly 288 38 282 29 294 29 fill=cream
arrow 233 58 233 40 red
text 233 12 "Propped cantilever" center size=7.5
line 330 38 442 38 navy
poly 334 38 328 29 340 29 fill=cream
poly 386 38 380 29 392 29 fill=cream
poly 438 38 432 29 444 29 fill=cream
arrow 360 58 360 40 red
arrow 412 58 412 40 red
text 386 12 "Continuous" center size=7.5
:::

The first three are **statically determinate**: their reactions follow from equilibrium alone. The last three are statically indeterminate.

**Types of loads**

:::fig Types of loads
type: draw
size: 460 80
line 14 34 104 34 navy
arrow 59 64 59 36 red
text 59 67 "W" center size=7.5
text 59 14 "Point load" center size=7.5
line 126 34 216 34 navy
poly 126 36 216 36 216 50 126 50 thin fill=blue
arrow 126 50 126 36
arrow 144 50 144 36
arrow 162 50 162 36
arrow 180 50 180 36
arrow 198 50 198 36
arrow 216 50 216 36
text 171 54 "w per metre" center size=7.5
text 171 14 "UDL" center size=7.5
line 238 34 328 34 navy
poly 238 36 328 36 328 62 thin fill=blue
arrow 328 62 328 36
arrow 306 55 306 36
arrow 284 49 284 36
text 322 66 "w" right size=7.5
text 283 14 "UVL" center size=7.5
line 350 34 440 34 navy
arc 395 35 11 20 250 red
arrow 404 42 406.5 34 red
text 395 52 "M" center size=7.5
text 395 14 "Couple" center size=7.5
:::

- **Point load:** acts at one point; kN.
- **Uniformly distributed load (UDL):** the same intensity over a length; kN/m.
- **Uniformly varying load (UVL):** the intensity changes at a uniform rate, usually from zero to w; kN/m.
- **Couple:** a moment applied at a point; kN·m.

**Sign convention**

- **Shear force** at a section is the algebraic sum of the vertical forces on one side of it. It is positive when the left part tends to move up relative to the right part.
- **Bending moment** at a section is the algebraic sum of the moments of the forces on one side of it. It is positive when it is sagging (the beam bends concave upwards) and negative when it is hogging.

## Relation Between Load, Shear Force and Bending Moment :: Derive the relation between the intensity of load, the shear force and the bending moment, and state its uses. [6 marks]

:::fig Forces on a small length dx of a beam
type: draw
size: 460 116
poly 170 34 290 34 290 72 170 72 fill=cream
poly 170 74 290 74 290 86 170 86 thin fill=blue
arrow 170 86 170 74
arrow 194 86 194 74
arrow 218 86 218 74
arrow 242 86 242 74
arrow 266 86 266 74
arrow 290 86 290 74
text 230 91 "w per unit length" center size=7.5
arrow 160 38 160 70 red
text 155 50 "V" right bold size=8
arrow 300 70 300 38 red
text 306 50 "V + dV" left bold size=8
arc 170 53 34 125 235 navy
arrow 150.5 80.8 156 86.5 navy
text 130 50 "M" right bold size=8
arc 290 53 60 325 395 navy
arrow 339.1 87.4 333.5 94.5 navy
text 356 50 "M + dM" left bold size=8
dim 170 18 290 18 "dx"
:::

Consider a length dx of a beam that carries a load w per unit length. The shear force changes from V to V + dV and the bending moment from M to M + dM.

**Load and shear force**

Sum of the vertical forces is zero:

V − w dx − (V + dV) = 0, so **dV/dx = −w**

The slope of the shear force diagram at any section is equal to the intensity of the load there (negative for a downward load).

**Shear force and bending moment**

Take moments about the right-hand face:

M + V dx − w dx (dx/2) − (M + dM) = 0

The term with (dx)^{2} is very small and is neglected, so **dM/dx = V**

The slope of the bending moment diagram at any section is equal to the shear force there. Together, d^{2}M/dx^{2} = −w.

**Uses**

1. The bending moment is a maximum or a minimum where the shear force is zero or changes sign.
2. With no load, V is constant and M varies as a straight line. Under a UDL, V is a straight line and M is a parabola. Under a UVL, V is a parabola and M is a cubic curve.
3. The change in M between two sections is the area of the shear force diagram between them (if there is no couple between them).

## Cantilever with Point Loads and UDL :: A cantilever AB, 4 m long, is fixed at A. It carries a UDL of 5 kN/m on the 2 m next to A, a point load of 10 kN at C, 2 m from A, and 8 kN at the free end B. Draw the shear force and bending moment diagrams. [8 marks]

:::fig Loading, shear force and bending moment diagrams of the cantilever
type: draw
size: 460 236
line 78 176 78 68 cons
line 245 176 245 68 cons
line 412 176 412 68 cons
poly 78 194 245 194 245 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 93.2 205 93.2 194 thin
arrow 108.4 205 108.4 194 thin
arrow 123.5 205 123.5 194 thin
arrow 138.7 205 138.7 194 thin
arrow 153.9 205 153.9 194 thin
arrow 169.1 205 169.1 194 thin
arrow 184.3 205 184.3 194 thin
arrow 199.5 205 199.5 194 thin
arrow 214.6 205 214.6 194 thin
arrow 229.8 205 229.8 194 thin
arrow 245 205 245 194 thin
text 161.5 209 "5 kN/m" center size=7.2
arrow 245 222 245 194 red
text 245 225 "10 kN" center size=7.2
arrow 412 222 412 194 red
text 412 225 "8 kN" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
line 78 178 78 207
hatch 78 178 71 178 71 207 78 207
text 81 182 "A" left bold navy size=7.6
text 248 182 "C" left bold navy size=7.6
text 415 182 "B" left bold navy size=7.6
dim 78 162 245 162 "2 m"
dim 245 162 412 162 "2 m"
poly 78 96 78 140 245 124.3 245 108.6 412 108.6 412 96 navy fill=blue
line 72 96 418 96 thin
text 8 97 "SFD" bold navy size=7.6
text 8 88 "(kN)" size=6.4
text 74 136 "28" right size=7
text 249 122.3 "18" left size=7
text 416 105.6 "8" left size=7
text 212.1 109.1 "+" center bold size=8
poly 78 68 78 20 78 20 85 21.8 91.9 23.6 98.9 25.3 105.8 27 112.8 28.7 119.8 30.4 126.7 32 133.7 33.6 140.6 35.2 147.6 36.7 154.5 38.2 161.5 39.7 168.5 41.2 175.4 42.7 182.4 44.1 189.3 45.5 196.3 46.8 203.2 48.2 210.2 49.5 217.2 50.8 224.1 52 231.1 53.2 238 54.4 245 55.6 412 68 412 68 navy fill=pink
line 72 68 418 68 thin
text 8 69 "BMD" bold navy size=7.6
text 8 60 "(kN·m)" size=6.4
text 74 20 "62" right size=7
text 249 46.6 "16" left size=7
text 141.3 49.1 "−" center bold size=8
:::

**Shear force (working from the free end)**

- From B to C: V = **8 kN**
- Just left of C: V = 8 + 10 = **18 kN**
- At A: V = 18 + 5 × 2 = **28 kN**

The shear force is constant from B to C and rises as a straight line from C to A.

**Bending moment (hogging, so negative)**

- At B: M = 0
- At C: M = −8 × 2 = **−16 kN·m**
- At A: M = −(8 × 4 + 10 × 2 + 5 × 2 × 1) = −(32 + 20 + 10) = **−62 kN·m**

From B to C the diagram is a straight line, because there is no distributed load. From C to A it is a parabola, because of the UDL.

**Reactions at the fixed end**

Vertical reaction = **28 kN upwards** and fixing moment = **62 kN·m (hogging)**. The greatest shear force and bending moment of a cantilever are both at the fixed end.

**Check**

Area of the shear force diagram from C to A = (18 + 28)/2 × 2 = 46, and the change in bending moment is 62 − 16 = 46.

## Simply Supported Beam with UDL :: Draw the shear force and bending moment diagrams for (a) a simply supported beam and (b) a cantilever, each of span L and carrying a UDL of w per unit length over the whole length. Give the maximum values. [8 marks]

**(a) Simply supported beam**

:::fig Simply supported beam with a UDL
type: draw
size: 460 208
line 78 158 78 20 cons
line 412 158 412 20 cons
poly 78 176 412 176 412 187 78 187 thin fill=blue
arrow 78 187 78 176 thin
arrow 93.2 187 93.2 176 thin
arrow 108.4 187 108.4 176 thin
arrow 123.5 187 123.5 176 thin
arrow 138.7 187 138.7 176 thin
arrow 153.9 187 153.9 176 thin
arrow 169.1 187 169.1 176 thin
arrow 184.3 187 184.3 176 thin
arrow 199.5 187 199.5 176 thin
arrow 214.6 187 214.6 176 thin
arrow 229.8 187 229.8 176 thin
arrow 245 187 245 176 thin
arrow 260.2 187 260.2 176 thin
arrow 275.4 187 275.4 176 thin
arrow 290.5 187 290.5 176 thin
arrow 305.7 187 305.7 176 thin
arrow 320.9 187 320.9 176 thin
arrow 336.1 187 336.1 176 thin
arrow 351.3 187 351.3 176 thin
arrow 366.5 187 366.5 176 thin
arrow 381.6 187 381.6 176 thin
arrow 396.8 187 396.8 176 thin
arrow 412 187 412 176 thin
text 245 191 "w per unit length" center size=7.2
line 78 174 412 174 navy
line 78 175.4 412 175.4 navy
poly 78 174 72 165 84 165 thin fill=cream
poly 412 174 406 165 418 165 thin fill=cream
circle 409 163 1.8
circle 415 163 1.8
text 87 164 "A" left bold navy size=7.6
text 421 164 "B" left bold navy size=7.6
dim 78 144 412 144 "L"
poly 78 102 78 122 412 82 412 102 navy fill=blue
line 72 102 418 102 thin
text 8 103 "SFD" bold navy size=7.6
text 8 94 "(force)" size=6.4
text 74 116 "wL/2" right size=7
text 416 83 "wL/2" left size=7
text 128.1 106.4 "+" center bold size=8
text 361.9 92.4 "−" center bold size=8
poly 78 20 78 20 86.3 23.3 94.7 26.5 103 29.4 111.4 32.2 119.8 34.9 128.1 37.3 136.4 39.6 144.8 41.8 153.2 43.7 161.5 45.5 169.9 47.1 178.2 48.6 186.6 49.8 194.9 50.9 203.2 51.9 211.6 52.6 219.9 53.2 228.3 53.7 236.7 53.9 245 54 253.3 53.9 261.7 53.7 270 53.2 278.4 52.6 286.8 51.9 295.1 50.9 303.5 49.8 311.8 48.6 320.1 47.1 328.5 45.5 336.9 43.7 345.2 41.8 353.6 39.6 361.9 37.3 370.2 34.9 378.6 32.2 386.9 29.4 395.3 26.5 403.6 23.3 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 245 57 "wL²/8" center size=7
text 245 34.4 "+" center bold size=8
:::

By symmetry R_{A} = R_{B} = wL/2.

At a distance x from A:

V = wL/2 − wx. At A it is **+wL/2**, at mid-span it is 0 and at B it is **−wL/2**. The line is straight.

M = (wL/2)x − wx^{2}/2. It is zero at A and B, and the curve is a parabola.

V = 0 at x = L/2, so the maximum bending moment is there:

M_{max} = (wL/2)(L/2) − (w/2)(L/2)^{2} = **wL^{2}/8** (sagging)

**(b) Cantilever**

:::fig Cantilever with a UDL
type: draw
size: 460 200
line 78 150 78 54 cons
line 412 150 412 54 cons
poly 78 168 412 168 412 179 78 179 thin fill=blue
arrow 78 179 78 168 thin
arrow 93.2 179 93.2 168 thin
arrow 108.4 179 108.4 168 thin
arrow 123.5 179 123.5 168 thin
arrow 138.7 179 138.7 168 thin
arrow 153.9 179 153.9 168 thin
arrow 169.1 179 169.1 168 thin
arrow 184.3 179 184.3 168 thin
arrow 199.5 179 199.5 168 thin
arrow 214.6 179 214.6 168 thin
arrow 229.8 179 229.8 168 thin
arrow 245 179 245 168 thin
arrow 260.2 179 260.2 168 thin
arrow 275.4 179 275.4 168 thin
arrow 290.5 179 290.5 168 thin
arrow 305.7 179 305.7 168 thin
arrow 320.9 179 320.9 168 thin
arrow 336.1 179 336.1 168 thin
arrow 351.3 179 351.3 168 thin
arrow 366.5 179 366.5 168 thin
arrow 381.6 179 381.6 168 thin
arrow 396.8 179 396.8 168 thin
arrow 412 179 412 168 thin
text 245 183 "w per unit length" center size=7.2
line 78 166 412 166 navy
line 78 167.4 412 167.4 navy
line 78 152 78 181
hatch 78 152 71 152 71 181 78 181
text 81 156 "A" left bold navy size=7.6
text 415 156 "B" left bold navy size=7.6
dim 78 136 412 136 "L"
poly 78 82 78 114 412 82 412 82 navy fill=blue
line 72 82 418 82 thin
text 8 83 "SFD" bold navy size=7.6
text 8 74 "(force)" size=6.4
text 74 108 "wL" right size=7
text 183.8 90.6 "+" center bold size=8
poly 78 54 78 20 86.3 21.7 94.7 23.3 103 24.9 111.4 26.5 119.8 28 128.1 29.4 136.4 30.9 144.8 32.2 153.2 33.6 161.5 34.9 169.9 36.1 178.2 37.3 186.6 38.5 194.9 39.6 203.2 40.7 211.6 41.8 219.9 42.8 228.3 43.7 236.7 44.6 245 45.5 253.3 46.3 261.7 47.1 270 47.9 278.4 48.6 286.8 49.2 295.1 49.8 303.5 50.4 311.8 50.9 320.1 51.4 328.5 51.9 336.9 52.3 345.2 52.6 353.6 53 361.9 53.2 370.2 53.5 378.6 53.7 386.9 53.8 395.3 53.9 403.6 54 412 54 412 54 navy fill=pink
line 72 54 418 54 thin
text 8 55 "BMD" bold navy size=7.6
text 8 46 "(moment)" size=6.4
text 74 21 "wL²/2" right size=7
text 161.4 41.8 "−" center bold size=8
:::

Measure x from the free end B.

V = wx: zero at the free end and **wL at the fixed end A**. The line is straight.

M = −wx(x/2) = −wx^{2}/2: zero at the free end and **−wL^{2}/2 at the fixed end A**. The curve is a parabola and the moment is hogging everywhere.

**Comparison**

For the same span and load, the greatest moment of the cantilever is four times that of the simply supported beam.

## Overhanging Beam and Point of Contraflexure :: A beam ABC is supported at A and B, 6 m apart, and overhangs by BC = 2 m. It carries a UDL of 12 kN/m over AB and a point load of 12 kN at C. Draw the shear force and bending moment diagrams and locate the point of contraflexure. [10 marks]

:::fig Loading, shear force and bending moment diagrams of the overhanging beam
type: draw
size: 460 236
line 78 176 78 37.3 cons
line 328.5 176 328.5 37.3 cons
line 412 176 412 37.3 cons
poly 78 194 328.5 194 328.5 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 92.7 205 92.7 194 thin
arrow 107.5 205 107.5 194 thin
arrow 122.2 205 122.2 194 thin
arrow 136.9 205 136.9 194 thin
arrow 151.7 205 151.7 194 thin
arrow 166.4 205 166.4 194 thin
arrow 181.1 205 181.1 194 thin
arrow 195.9 205 195.9 194 thin
arrow 210.6 205 210.6 194 thin
arrow 225.4 205 225.4 194 thin
arrow 240.1 205 240.1 194 thin
arrow 254.8 205 254.8 194 thin
arrow 269.6 205 269.6 194 thin
arrow 284.3 205 284.3 194 thin
arrow 299 205 299 194 thin
arrow 313.8 205 313.8 194 thin
arrow 328.5 205 328.5 194 thin
text 203.2 209 "12 kN/m" center size=7.2
arrow 412 222 412 194 red
text 412 225 "12 kN" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 78 192 72 183 84 183 thin fill=cream
poly 328.5 192 322.5 183 334.5 183 thin fill=cream
circle 325.5 181 1.8
circle 331.5 181 1.8
text 87 182 "A" left bold navy size=7.6
text 337.5 182 "B" left bold navy size=7.6
text 415 182 "C" left bold navy size=7.6
dim 78 162 328.5 162 "6 m"
dim 328.5 162 412 162 "2 m"
poly 78 120.4 78 140 328.5 96 328.5 127.8 412 127.8 412 120.4 navy fill=blue
line 72 120.4 418 120.4 thin
text 8 121.4 "SFD" bold navy size=7.6
text 8 112.4 "(kN)" size=6.4
text 74 135 "32" right size=7
text 333.5 93 "40" left size=7
text 416 124.8 "12" left size=7
text 193.3 124.4 "2.667 m" left size=7
text 111 124.3 "+" center bold size=8
text 309.2 107.8 "−" center bold size=8
poly 78 37.3 78 37.3 84.3 40.6 90.5 43.8 96.8 46.8 103 49.6 109.3 52.1 115.6 54.5 121.8 56.7 128.1 58.7 134.4 60.5 140.6 62.1 146.9 63.5 153.2 64.8 159.4 65.8 165.7 66.6 171.9 67.3 178.2 67.7 184.5 67.9 190.7 68 197 67.9 203.2 67.5 209.5 67 215.8 66.3 222 65.4 228.3 64.2 234.6 62.9 240.8 61.4 247.1 59.7 253.3 57.8 259.6 55.8 265.9 53.5 272.1 51 278.4 48.3 284.7 45.5 290.9 42.4 297.2 39.2 303.5 35.7 309.7 32.1 316 28.3 322.2 24.2 328.5 20 412 37.3 412 37.3 navy fill=pink
line 72 37.3 418 37.3 thin
text 8 38.3 "BMD" bold navy size=7.6
text 8 29.3 "(kN·m)" size=6.4
text 193.3 71 "42.67" left size=7
text 330.5 11 "24" left size=7
text 296.7 27.3 "Point of contraflexure" right size=7
text 189.3 50 "+" center bold size=8
text 326.4 26.8 "−" center bold size=8
line 189.3 37.3 189.3 120.4 hidden
:::

**Reactions**

Moments about A: R_{B} × 6 = 12 × 6 × 3 + 12 × 8 = 216 + 96 = 312

**R_{B} = 52 kN** and R_{A} = 72 + 12 − 52 = **32 kN**

**Shear force**

- At A: +32 kN
- Just left of B: 32 − 12 × 6 = **−40 kN**
- Just right of B: −40 + 52 = **+12 kN**, constant up to C

V = 0 between A and B where 32 − 12x = 0, so x = **2.667 m** from A

**Bending moment**

Between A and B: M = 32x − 6x^{2}

- Maximum sagging moment at x = 2.667 m: M = 32 × 2.667 − 6 × 2.667^{2} = 85.33 − 42.67 = **42.67 kN·m**
- At B: M = 32 × 6 − 6 × 36 = **−24 kN·m** (check from the right: −12 × 2 = −24)
- At C: M = 0

**Point of contraflexure**

It is the point where the bending moment is zero and changes sign, so the beam changes from sagging to hogging.

32x − 6x^{2} = 0 gives x = 32/6 = **5.333 m from A**

It is 0.667 m to the left of B.

## Uniformly Varying Load :: Draw the shear force and bending moment diagrams for (a) a simply supported beam of span L with a UVL that increases from zero at A to w at B, and (b) a cantilever with a UVL of zero at the free end and w at the fixed end. [10 marks]

**(a) Simply supported beam**

:::fig Simply supported beam with a uniformly varying load
type: draw
size: 460 210
line 78 160 78 20 cons
line 412 160 412 20 cons
poly 78 178 412 178 412 202 78 178 thin fill=blue
arrow 182.4 185.5 182.4 178 thin
arrow 203.2 187 203.2 178 thin
arrow 224.1 188.5 224.1 178 thin
arrow 245 190 245 178 thin
arrow 265.9 191.5 265.9 178 thin
arrow 286.8 193 286.8 178 thin
arrow 307.6 194.5 307.6 178 thin
arrow 328.5 196 328.5 178 thin
arrow 349.4 197.5 349.4 178 thin
arrow 370.2 199 370.2 178 thin
arrow 391.1 200.5 391.1 178 thin
text 417 194 "w" left size=7.2
line 78 176 412 176 navy
line 78 177.4 412 177.4 navy
poly 78 176 72 167 84 167 thin fill=cream
poly 412 176 406 167 418 167 thin fill=cream
circle 409 165 1.8
circle 415 165 1.8
text 87 166 "A" left bold navy size=7.6
text 421 166 "B" left bold navy size=7.6
dim 78 146 412 146 "L"
poly 78 110 78 124 86.3 124 94.7 123.9 103 123.8 111.4 123.6 119.8 123.3 128.1 123.1 136.4 122.7 144.8 122.3 153.2 121.9 161.5 121.4 169.9 120.8 178.2 120.2 186.6 119.6 194.9 118.9 203.2 118.1 211.6 117.3 219.9 116.4 228.3 115.5 236.7 114.5 245 113.5 253.3 112.4 261.7 111.3 270 110.1 278.4 108.9 286.8 107.6 295.1 106.3 303.5 104.9 311.8 103.4 320.1 101.9 328.5 100.4 336.9 98.8 345.2 97.1 353.6 95.4 361.9 93.7 370.2 91.8 378.6 90 386.9 88.1 395.3 86.1 403.6 84.1 412 82 412 110 navy fill=blue
line 72 110 418 110 thin
text 8 111 "SFD" bold navy size=7.6
text 8 102 "(force)" size=6.4
text 74 119 "wL/6" right size=7
text 416 83 "wL/3" left size=7
text 274.8 114 "0.577L" left size=7
text 150.2 113.4 "+" center bold size=8
text 367.4 98.6 "−" center bold size=8
poly 78 20 78 20 86.3 22.2 94.7 24.4 103 26.6 111.4 28.7 119.8 30.9 128.1 33 136.4 35 144.8 37 153.2 38.9 161.5 40.7 169.9 42.5 178.2 44.1 186.6 45.7 194.9 47.1 203.2 48.5 211.6 49.7 219.9 50.8 228.3 51.7 236.7 52.5 245 53.1 253.3 53.6 261.7 53.9 270 54 278.4 53.9 286.8 53.6 295.1 53.2 303.5 52.5 311.8 51.5 320.1 50.4 328.5 49 336.9 47.3 345.2 45.4 353.6 43.3 361.9 40.8 370.2 38.1 378.6 35.1 386.9 31.8 395.3 28.2 403.6 24.3 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(moment)" size=6.4
text 274.8 57 "0.0642 wL²" left size=7
text 256.1 34.2 "+" center bold size=8
line 270.8 20 270.8 110 hidden
:::

Total load = wL/2, acting at 2L/3 from A.

Moments about A: R_{B}L = (wL/2)(2L/3), so **R_{B} = wL/3** and **R_{A} = wL/6**

At x from A the intensity is wx/L, and the load on the length x is wx^{2}/(2L), acting x/3 from the section.

V = wL/6 − wx^{2}/(2L) (a parabola). At B, V = wL/6 − wL/2 = **−wL/3**

M = (wL/6)x − wx^{3}/(6L) (a cubic curve), which is zero at A and B

For the maximum moment V = 0: x^{2} = L^{2}/3, so **x = L/√3 = 0.577L from A**

M_{max} = (wL/6)(L/√3) − [w/(6L)](L^{3}/(3√3)) = [wL^{2}/(6√3)](1 − 1/3) = **wL^{2}/(9√3) = 0.0642 wL^{2}**

**(b) Cantilever**

:::fig Cantilever with a uniformly varying load
type: draw
size: 460 200
line 78 150 78 54 cons
line 412 150 412 54 cons
poly 78 168 412 168 412 168 78 192 thin fill=blue
arrow 98.9 190.5 98.9 168 thin
arrow 119.8 189 119.8 168 thin
arrow 140.6 187.5 140.6 168 thin
arrow 161.5 186 161.5 168 thin
arrow 182.4 184.5 182.4 168 thin
arrow 203.2 183 203.2 168 thin
arrow 224.1 181.5 224.1 168 thin
arrow 245 180 245 168 thin
arrow 265.9 178.5 265.9 168 thin
arrow 286.8 177 286.8 168 thin
arrow 307.6 175.5 307.6 168 thin
text 73 184 "w" right size=7.2
line 78 166 412 166 navy
line 78 167.4 412 167.4 navy
line 78 152 78 181
hatch 78 152 71 152 71 181 78 181
text 81 156 "A" left bold navy size=7.6
text 415 156 "B" left bold navy size=7.6
dim 78 136 412 136 "L"
poly 78 82 78 114 86.3 112.4 94.7 110.9 103 109.4 111.4 107.9 119.8 106.5 128.1 105.1 136.4 103.8 144.8 102.5 153.2 101.2 161.5 100 169.9 98.8 178.2 97.7 186.6 96.6 194.9 95.5 203.2 94.5 211.6 93.5 219.9 92.6 228.3 91.7 236.7 90.8 245 90 253.3 89.2 261.7 88.5 270 87.8 278.4 87.1 286.8 86.5 295.1 85.9 303.5 85.4 311.8 84.9 320.1 84.4 328.5 84 336.9 83.6 345.2 83.3 353.6 83 361.9 82.7 370.2 82.5 378.6 82.3 386.9 82.2 395.3 82.1 403.6 82 412 82 412 82 navy fill=blue
line 72 82 418 82 thin
text 8 83 "SFD" bold navy size=7.6
text 8 74 "(force)" size=6.4
text 74 108 "wL/2" right size=7
text 161.4 88.4 "+" center bold size=8
poly 78 54 78 20 86.3 22.5 94.7 24.8 103 27.1 111.4 29.2 119.8 31.2 128.1 33.1 136.4 34.9 144.8 36.6 153.2 38.2 161.5 39.7 169.9 41 178.2 42.3 186.6 43.5 194.9 44.7 203.2 45.7 211.6 46.7 219.9 47.5 228.3 48.3 236.7 49.1 245 49.8 253.3 50.4 261.7 50.9 270 51.4 278.4 51.8 286.8 52.2 295.1 52.5 303.5 52.8 311.8 53.1 320.1 53.3 328.5 53.5 336.9 53.6 345.2 53.7 353.6 53.8 361.9 53.9 370.2 53.9 378.6 54 386.9 54 395.3 54 403.6 54 412 54 412 54 navy fill=pink
line 72 54 418 54 thin
text 8 55 "BMD" bold navy size=7.6
text 8 46 "(moment)" size=6.4
text 74 21 "wL²/6" right size=7
text 144.7 42.7 "−" center bold size=8
:::

Measure x from the free end B. The intensity at x is wx/L.

V = wx^{2}/(2L): zero at the free end and **wL/2 at the fixed end**

M = −[wx^{2}/(2L)](x/3) = −wx^{3}/(6L): zero at the free end and **−wL^{2}/6 at the fixed end**

The shear force diagram is a parabola and the bending moment diagram is a cubic curve.

## Beam with UDL, Point Load and Couple :: A simply supported beam AB of span 8 m carries a UDL of 10 kN/m over the first 4 m from A, a point load of 20 kN at C, 4 m from A, and a clockwise couple of 40 kN·m at D, 6 m from A. Draw the shear force and bending moment diagrams. [10 marks]

:::fig Loading, shear force and bending moment diagrams of the beam
type: draw
size: 460 236
line 78 176 78 20 cons
line 245 176 245 20 cons
line 328.5 176 328.5 20 cons
line 412 176 412 20 cons
poly 78 194 245 194 245 205 78 205 thin fill=blue
arrow 78 205 78 194 thin
arrow 93.2 205 93.2 194 thin
arrow 108.4 205 108.4 194 thin
arrow 123.5 205 123.5 194 thin
arrow 138.7 205 138.7 194 thin
arrow 153.9 205 153.9 194 thin
arrow 169.1 205 169.1 194 thin
arrow 184.3 205 184.3 194 thin
arrow 199.5 205 199.5 194 thin
arrow 214.6 205 214.6 194 thin
arrow 229.8 205 229.8 194 thin
arrow 245 205 245 194 thin
text 161.5 209 "10 kN/m" center size=7.2
arrow 245 222 245 194 red
text 245 225 "20 kN" center size=7.2
arc 328.5 192 11 20 250 red
arrow 337.5 199 340 191 red
text 328.5 207 "40 kN·m" center size=7.2
line 78 192 412 192 navy
line 78 193.4 412 193.4 navy
poly 78 192 72 183 84 183 thin fill=cream
poly 412 192 406 183 418 183 thin fill=cream
circle 409 181 1.8
circle 415 181 1.8
text 87 182 "A" left bold navy size=7.6
text 248 182 "C" left bold navy size=7.6
text 331.5 182 "D" left bold navy size=7.6
text 421 182 "B" left bold navy size=7.6
dim 78 162 245 162 "4 m"
dim 245 162 328.5 162 "2 m"
dim 328.5 162 412 162 "2 m"
poly 78 114.3 78 140 245 110.7 245 96 412 96 412 114.3 navy fill=blue
line 72 114.3 418 114.3 thin
text 8 115.3 "SFD" bold navy size=7.6
text 8 106.3 "(kN)" size=6.4
text 74 135 "35" right size=7
text 242 102.7 "5" right size=7
text 416 96 "25" left size=7
text 221.1 118.3 "3.5 m" right size=7
text 124 120.2 "+" center bold size=8
text 298.5 102.6 "−" center bold size=8
poly 78 20 78 20 82.2 22.7 86.3 25.3 90.5 27.9 94.7 30.3 98.9 32.7 103 35 107.2 37.3 111.4 39.4 115.6 41.5 119.8 43.5 123.9 45.4 128.1 47.3 132.3 49 136.4 50.7 140.6 52.3 144.8 53.9 149 55.3 153.2 56.7 157.3 58 161.5 59.2 165.7 60.3 169.9 61.4 174 62.4 178.2 63.3 182.4 64.1 186.6 64.8 190.7 65.5 194.9 66.1 199.1 66.6 203.2 67 207.4 67.4 211.6 67.6 215.8 67.8 219.9 68 224.1 68 228.3 68 232.5 67.8 236.7 67.6 240.8 67.4 245 67 328.5 27.8 328.5 59.2 412 20 412 20 navy fill=pink
line 72 20 418 20 thin
text 8 21 "BMD" bold navy size=7.6
text 8 12 "(kN·m)" size=6.4
text 221.1 71 "61.25" right size=7
text 249 69 "60" left size=7
text 324.5 21.8 "10" right size=7
text 332.5 60.2 "50" left size=7
text 187.5 39.9 "+" center bold size=8
line 224.1 20 224.1 114.3 hidden
:::

**Reactions**

Moments about A:

R_{B} × 8 = 10 × 4 × 2 + 20 × 4 + 40 = 80 + 80 + 40 = 200

**R_{B} = 25 kN** and R_{A} = 40 + 20 − 25 = **35 kN**

**Shear force**

- At A: +35 kN
- Just left of C: 35 − 40 = **−5 kN**
- Just right of C: −5 − 20 = **−25 kN**, constant up to B

The couple does not change the shear force. V = 0 where 35 − 10x = 0, so x = 3.5 m.

**Bending moment**

- At A: 0
- At x = 3.5 m (V = 0): 35 × 3.5 − 5 × 3.5^{2} = 122.5 − 61.25 = **61.25 kN·m** (the maximum)
- At C: 35 × 4 − 40 × 2 = **60 kN·m**
- Just left of D: 35 × 6 − 40 × 4 − 20 × 2 = 210 − 160 − 40 = **10 kN·m**
- Just right of D: 10 + 40 = **50 kN·m** (a clockwise couple raises the diagram suddenly)
- At B: 50 − 25 × 2 = 0, which checks the working

The diagram is a parabola from A to C and straight lines from C to D and from D to B, with a sudden vertical step of 40 kN·m at D.

# Module 4: Bending and Shear Stresses in Beams

## Theory of Simple Bending :: State the assumptions of simple bending and derive the bending equation M/I = σ/y = E/R. [10 marks]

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

## Section Modulus :: Define neutral axis, moment of resistance, section modulus, flexural rigidity and modulus of rupture. Derive the section modulus of rectangular, circular and hollow circular sections. [8 marks]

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

In a T or channel section the neutral axis is not at mid-depth, so there are two section moduli, Z_{t} = I/y_{t} and Z_{c} = I/y_{c}. The smaller safe moment decides the strength.

## Moment of Resistance of an I-Section :: A symmetrical I-section is 300 mm deep. Its flanges are 150 mm × 15 mm and its web is 10 mm thick. Find its moment of resistance if the stress must not exceed 150 N/mm², and compare it with a square section of the same area. [8 marks]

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

## Bending Stresses in a T-Section :: A T-section has a flange 150 mm × 20 mm and a web 20 mm × 180 mm. It is used as a simply supported beam of span 4 m with the flange at the top and carries a UDL of 8 kN/m. Find the maximum tensile and compressive bending stresses. [10 marks]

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

## Shear Stress Formula :: Derive the expression τ = VAȳ/(Ib) for the horizontal shear stress in a beam. [8 marks]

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

## Shear Stress in Rectangular and Circular Sections :: Show that the maximum shear stress is 1.5 times the average in a rectangular section and 4/3 times the average in a circular section. [10 marks]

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

## Shear Stress Distribution in an I-Section :: A beam of unsymmetrical I-section has a top flange 100 mm × 20 mm, a web 15 mm × 160 mm and a bottom flange 180 mm × 20 mm. The shear force at a section is 60 kN. Find the shear stress at the important points and draw the distribution over the depth. [10 marks]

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

# Module 5: Torsion of Circular Shafts and Columns

## Theory of Pure Torsion :: State the assumptions of pure torsion and derive the torsion equation T/J = τ/R = Gθ/L. [10 marks]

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

## Design of a Hollow Shaft :: A hollow shaft with an internal diameter 0.6 times its external diameter transmits 500 kW at 120 rpm. The maximum torque is 20% more than the mean. The shear stress must not exceed 70 N/mm² and the twist must not exceed 1° in a length of 3 m. Find the diameters. Take G = 80 GPa. [10 marks]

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

## Hollow and Solid Shafts Compared :: A solid shaft transmits 100 kW at 150 rpm with a maximum shear stress of 60 N/mm². Find its diameter. If it is replaced by a hollow shaft of the same material and strength with d = 0.6D, find the diameters and the percentage saving in weight. Why is a hollow shaft better? [8 marks]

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

## Power, Polar Modulus and Torsional Rigidity :: Define polar modulus and torsional rigidity, and derive the expression for the power transmitted by a shaft. Find the power transmitted by a solid shaft of 75 mm diameter at 200 rpm if the shear stress is 50 N/mm². [6 marks]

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

**Problem**

T = πτD^{3}/16 = π × 50 × 75^{3}/16 = 4.1417 × 10^{6} N·mm = 4141.7 N·m

P = 2π × 200 × 4141.7/60 = 86 745 W

**P = 86.7 kW**

## Euler's Crippling Load :: State the assumptions of Euler's theory and derive the crippling load for a long column with both ends hinged. Give the effective lengths for the other end conditions. [10 marks]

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

## Limitations of Euler's Formula and Rankine's Formula :: Explain the limitations of Euler's formula with a graph of critical stress against slenderness ratio. Derive Rankine's formula and explain how it removes the limitation. [8 marks]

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

## Column Problem by Euler and Rankine :: A hollow cast iron column has an external diameter of 200 mm and an internal diameter of 150 mm. It is 4.5 m long and fixed at both ends. Find the crippling load by Euler's and by Rankine's formula and say which one should be used. Hence find the safe load with a factor of safety of 4. Take E = 100 GPa, σ_{c} = 550 N/mm² and a = 1/1600. [8 marks]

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
