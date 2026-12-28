---
code: BME302
subject: Manufacturing Process
scheme: VTU 2022 Scheme
module: 3
title: Metal Forming Processes
syllabus: Mechanical behaviour of metals in elastic and plastic deformation, stress-strain relationships, yield criteria, application to tensile testing, strain rate and temperature. Hot deformation, cold working and annealing. Analysis of forging, rolling, extrusion and wire drawing by the slab method. Sheet metal processes: die and punch assembly, blanking, piercing, bending, compound and progressive die. High energy rate forming.
---

# 3.1 Behaviour of Metals in Deformation

**Metal forming** changes the shape of a metal by **plastic deformation**. The volume stays constant and no chips are produced.

| Elastic deformation | Plastic deformation |
|---|---|
| The shape comes back when the load is removed | The change of shape stays |
| Atoms move a little from their places | Layers of atoms slip over each other (dislocations move) |
| Stress is proportional to strain: σ = Eε | Stress grows slowly: σ = Kε^{n} |
| Small strain, below about 0.2 % | Large strain is possible |
| Volume changes a little | Volume stays constant |

**Advantages of forming:** good use of the material, high strength (grain flow follows the shape), quick production, good surface in cold work. **Limits:** large forces, expensive tools and machines.

## 3.1.1 Stress-strain relationships

:::fig Engineering and true stress-strain curves
type: draw
size: 460 141
arrow 64 18.6 370 18.6 navy
arrow 70 14.6 70 134.6 navy
text 368 7 "strain" right size=7.2
text 75 129 "stress" left size=7.2
pline 70.0 18.6 84.0 68.6 106.4 70.2 112.0 72 117.6 73.5 123.2 74.7 128.8 75.7 134.4 76.5 140.0 77.2 145.6 77.8 151.2 78.3 156.8 78.7 162.4 79.1 168.0 79.4 173.6 79.7 179.2 79.9 184.8 80.1 190.4 80.2 196.0 80.3 201.6 80.4 207.2 80.4 212.8 80.5 218.4 80.5 224.0 80.5 235.2 79.4 246.4 76.1 257.6 70.6 268.8 62.9 280.0 53 291.2 40.9 navy
pline 84.0 68.6 100.8 69.4 106.4 72.3 112.0 74.7 117.6 76.8 123.2 78.6 128.8 80.2 134.4 81.7 140.0 83.1 145.6 84.3 151.2 85.5 156.8 86.6 162.4 87.6 168.0 88.5 173.6 89.4 179.2 90.3 184.8 91.1 190.4 91.9 196.0 92.6 201.6 93.4 207.2 94 212.8 94.7 218.4 95.3 224.0 95.9 229.6 96.5 235.2 97.1 240.8 97.6 246.4 98.2 252.0 98.7 257.6 99.2 263.2 99.7 268.8 100.2 274.4 100.6 280.0 101.1 285.6 101.5 291.2 101.9 296.8 102.3 302.4 102.7 308.0 103.1 313.6 103.5 319.2 103.9 324.8 104.3 330.4 104.6 red
dot 221.8 80.5
dot 291.2 40.9
dot 84.0 68.6
line 221.8 18.6 221.8 80.5 cons
text 90 60 "yield point" left size=6.8
text 219.8 7 "necking starts" center size=6.6
text 296.2 36.3 "fracture" left size=6.8
text 334.4 102 "true" left bold size=7
text 269.6 70 "engineering" left bold size=7
text 64 42 "elastic" right size=6.6
:::

In a **tensile test** a bar with area A_{0} and gauge length L_{0} is pulled.

| Quantity | Engineering | True |
|---|---|---|
| **Stress** | S = F/A_{0} | σ = F/A (actual area) |
| **Strain** | e = (L − L_{0})/L_{0} | ε = ln(L/L_{0}) |

With constant volume A_{0}L_{0} = AL:

:::panel
σ = S(1 + e), ε = ln(1 + e) (valid up to the start of necking)
Flow curve (Hollomon): σ = Kε^{n}, K = strength coefficient, n = strain hardening exponent
:::

**Necking** starts at the maximum load. There dF = 0. With F = σA and dA/A = −dε we get dσ/dε = σ. For σ = Kε^{n} this gives **ε = n**. A metal with a large n can be stretched more before it necks.

**Constant volume** also means ε_{1} + ε_{2} + ε_{3} = 0.

:::note Example 1 (true stress and true strain)
A bar of 10 mm diameter and 50 mm gauge length carries 40 kN when the gauge length is 60 mm. There is no neck. Find the engineering and the true values.
A_{0} = 78.54 mm^{2}. S = 40 000/78.54 = **509 MPa**, e = 10/50 = **0.20**.
σ = 509.3 × 1.2 = **611 MPa**, ε = ln 1.2 = **0.182**.
:::

## 3.1.2 Yield criteria

A **yield criterion** tells when plastic flow begins under a combined state of stress σ_{1} ≥ σ_{2} ≥ σ_{3}. Y = yield stress in simple tension, k = yield stress in shear.

**1. Tresca (maximum shear stress).** Yielding begins when the largest shear stress reaches a critical value:

σ_{1} − σ_{3} = Y = 2k

**2. von Mises (distortion energy).** Yielding begins when the distortion energy reaches a critical value:

(σ_{1} − σ_{2})^{2} + (σ_{2} − σ_{3})^{2} + (σ_{3} − σ_{1})^{2} = 2Y^{2} = 6k^{2}

:::fig Yield curves for plane stress (third stress = 0)
type: draw
size: 460 158.4
arrow 74 77 234 77 navy
arrow 150 7 150 149 navy
text 240 74.4 "σ_{1}" left size=7
text 156 146.4 "σ_{2}" left size=7
pline 196.0 123 193.0 125.5 189.5 127.5 185.5 129 181.2 129.8 176.6 130.1 171.6 129.8 166.4 129 161.0 127.5 155.6 125.5 150.0 123 144.4 120 139.0 116.5 133.6 112.5 128.4 108.2 123.4 103.6 118.8 98.6 114.5 93.4 110.5 88 107.0 82.6 104.0 77 101.5 71.4 99.5 66 98.0 60.6 97.2 55.4 96.9 50.4 97.2 45.8 98.0 41.5 99.5 37.5 101.5 34 104.0 31 107.0 28.5 110.5 26.5 114.5 25 118.8 24.2 123.4 23.9 128.4 24.2 133.6 25 139.0 26.5 144.4 28.5 150.0 31 155.6 34 161.0 37.5 166.4 41.5 171.6 45.8 176.6 50.4 181.2 55.4 185.5 60.6 189.5 66 193.0 71.4 196.0 77 198.5 82.6 200.5 88 202.0 93.4 202.8 98.6 203.1 103.6 202.8 108.2 202.0 112.5 200.5 116.5 198.5 120 196.0 123 red
poly 196 77 196 123 150 123 104 77 104 31 150 31 navy
text 199 66.4 "Y" left size=6.8
text 146 127.4 "Y" right size=6.8
text 102 81.4 "−Y" right size=6.8
text 154 22.4 "−Y" left size=6.8
line 268 103 290 103 navy
text 296 100.4 "Tresca: hexagon" left size=7
line 268 87 290 87 red
text 296 84.4 "von Mises: ellipse" left size=7
text 268 62.4 "inside: elastic" left size=7
text 268 49.4 "on the curve: plastic flow" left size=7
:::

| Point | Tresca | von Mises |
|---|---|---|
| Middle stress σ_{2} | Not used | Used |
| Shape for plane stress | Hexagon | Ellipse |
| Shear yield stress | k = 0.5 Y | k = 0.577 Y |
| Agreement with tests | Safe side | Better for ductile metals |
| Plane strain | σ_{1} − σ_{3} = Y | σ_{1} − σ_{3} = 1.155 Y |

**Application to the tensile test.** In simple tension σ_{1} = F/A, σ_{2} = σ_{3} = 0. Tresca gives σ_{1} = Y. Mises gives 2σ_{1}^{2} = 2Y^{2}, so again σ_{1} = Y. Both agree in simple tension, because Y is measured in this test. The largest difference (15 %) appears in pure shear and plane strain.

:::note Example 2 (yield or not)
The principal stresses are 180, 60 and −40 MPa. The yield stress is 215 MPa. Does the metal yield?
**Tresca:** 180 − (−40) = 220 MPa > 215 MPa: it **yields**.
**Mises:** effective stress = √{½[(120)^{2} + (100)^{2} + (220)^{2}]} = √36 400 = 190.8 MPa < 215 MPa: it does **not** yield.
The Tresca criterion is on the safe side.
:::

## 3.1.3 Influence of strain rate and temperature

- **Strain rate** ε′ = dε/dt = v/h (speed of the tool ÷ height of the work). A higher rate gives a higher flow stress: σ = Cε′^{m}. The effect is small in cold work (m up to 0.05) and large in hot work (m = 0.05 to 0.4).
- **Temperature:** the flow stress falls and the ductility grows when the temperature is higher.

:::note Example 3 (strain rate)
A hot billet of 100 mm height is pressed with 0.5 m/s. C = 80 MPa, m = 0.15 (rate in s^{−1}). Find the strain rate and the flow stress. What is the stress at a speed ten times as high?
ε′ = 0.5/0.1 = 5 s^{−1}. σ = 80 × 5^{0.15} = **102 MPa**. Ten times the rate: factor 10^{0.15} = 1.41, so **144 MPa**.
:::

# 3.2 Hot Working, Cold Working and Annealing

The **recrystallization temperature** is the temperature at which new, strain-free grains form (about 0.4 to 0.5 of the melting temperature in kelvin). Hot working is done above it, cold working below it.

| Point | Hot working | Cold working |
|---|---|---|
| Temperature | Above recrystallization | Below, often room temperature |
| Strain hardening | None | Yes, stronger and harder metal |
| Force and energy | Small | Large |
| Ductility | High, large changes of shape | Lower, annealing is necessary |
| Surface | Scale, rough | Smooth, bright |
| Accuracy | Low (contraction) | High |
| Residual stress | Nearly none | Present |
| Structure | Fine grains, pores are closed | Long, deformed grains |

**Warm working** is done between the two.

**Annealing** gives a cold worked metal its ductility back. It has three stages:

:::fig Changes during annealing after cold work
type: draw
size: 460 130
arrow 56 18.6 400 18.6 navy
arrow 60 14.6 60 122.6 navy
text 398 7 "temperature" right size=7.2
pline 60.0 104.6 62.7 104.6 65.3 104.5 68.0 104.4 70.7 104.4 73.3 104.4 76.0 104.3 78.7 104.3 81.3 104.2 84.0 104.1 86.7 104.1 89.3 104.1 92.0 104 94.7 103.9 97.3 103.9 100.0 103.8 102.7 103.8 105.3 103.8 108.0 103.7 110.7 103.6 113.3 103.6 116.0 103.6 118.7 103.5 121.3 103.4 124.0 103.4 126.7 103.4 129.3 103.3 132.0 103.3 134.7 103.2 137.3 103.1 140.0 103.1 142.7 103.1 145.3 103 148.0 102.9 150.7 102.9 153.3 102.8 156.0 102.8 158.7 102.8 161.3 102.7 164.0 102.6 166.7 102 169.3 101.9 172.0 101.7 174.7 101.5 177.3 101.2 180.0 100.8 182.7 100.4 185.3 99.8 188.0 99.2 190.7 98.3 193.3 97.3 196.0 96.1 198.7 94.6 201.3 92.8 204.0 90.7 206.7 88.4 209.3 85.7 212.0 82.7 214.7 79.5 217.3 76.1 220.0 72.6 222.7 69.1 225.3 65.7 228.0 62.5 230.7 59.5 233.3 56.8 236.0 54.5 238.7 52.4 241.3 50.6 244.0 49.1 246.7 47.9 249.3 46.9 252.0 46 254.7 45.4 257.3 44.8 260.0 44.4 262.7 44 265.3 43.7 268.0 43.5 270.7 43.3 273.3 43.2 276.0 42.6 278.7 42.5 281.3 42.4 284.0 42.3 286.7 42.2 289.3 42.1 292.0 42.1 294.7 42 297.3 41.9 300.0 41.8 302.7 41.7 305.3 41.6 308.0 41.6 310.7 41.5 313.3 41.4 316.0 41.3 318.7 41.2 321.3 41.1 324.0 41.1 326.7 41 329.3 40.9 332.0 40.8 334.7 40.7 337.3 40.6 340.0 40.6 342.7 40.5 345.3 40.4 348.0 40.3 350.7 40.2 353.3 40.1 356.0 40.1 358.7 40 361.3 39.9 364.0 39.8 366.7 39.7 369.3 39.6 372.0 39.6 374.7 39.5 377.3 39.4 380.0 39.3 navy
pline 60.0 36.6 62.7 36.6 65.3 36.7 68.0 36.7 70.7 36.7 73.3 36.8 76.0 36.8 78.7 36.8 81.3 36.9 84.0 36.9 86.7 36.9 89.3 37 92.0 37 94.7 37 97.3 37.1 100.0 37.1 102.7 37.1 105.3 37.2 108.0 37.2 110.7 37.2 113.3 37.3 116.0 37.3 118.7 37.3 121.3 37.4 124.0 37.4 126.7 37.4 129.3 37.5 132.0 37.5 134.7 37.5 137.3 37.6 140.0 37.6 142.7 37.6 145.3 37.7 148.0 37.7 150.7 37.7 153.3 37.8 156.0 37.8 158.7 37.8 161.3 37.9 164.0 37.9 166.7 38.5 169.3 38.7 172.0 38.9 174.7 39.1 177.3 39.4 180.0 39.7 182.7 40.1 185.3 40.7 188.0 41.3 190.7 42.1 193.3 43.1 196.0 44.3 198.7 45.8 201.3 47.5 204.0 49.5 206.7 51.8 209.3 54.4 212.0 57.2 214.7 60.4 217.3 63.6 220.0 67 222.7 70.4 225.3 73.6 228.0 76.8 230.7 79.6 233.3 82.2 236.0 84.5 238.7 86.5 241.3 88.2 244.0 89.7 246.7 90.9 249.3 91.9 252.0 92.7 254.7 93.3 257.3 93.9 260.0 94.3 262.7 94.6 265.3 94.9 268.0 95.1 270.7 95.3 273.3 95.5 276.0 95.9 278.7 95.7 281.3 95.4 284.0 95.2 286.7 95 289.3 94.8 292.0 94.6 294.7 94.4 297.3 94.1 300.0 93.9 302.7 93.7 305.3 93.5 308.0 93.3 310.7 93.1 313.3 92.8 316.0 92.6 318.7 92.4 321.3 92.2 324.0 92 326.7 91.8 329.3 91.5 332.0 91.3 334.7 91.1 337.3 90.9 340.0 90.7 342.7 90.5 345.3 90.2 348.0 90 350.7 89.8 353.3 89.6 356.0 89.4 358.7 89.2 361.3 88.9 364.0 88.7 366.7 88.5 369.3 88.3 372.0 88.1 374.7 87.9 377.3 87.6 380.0 87.4 red
pline 180.0 26.6 188.0 26.6 196.0 26.6 204.0 26.6 212.0 27.1 220.0 27.9 228.0 28.7 236.0 29.5 244.0 30.4 252.0 31.3 260.0 32.3 268.0 33.3 276.0 34.3 284.0 35.3 292.0 36.4 300.0 37.4 308.0 38.5 316.0 39.7 324.0 40.8 332.0 41.9 340.0 43.1 348.0 44.2 356.0 45.4 364.0 46.6 372.0 47.8 380.0 49 gold
line 175.2 18.6 175.2 118.6 dash
line 271.2 18.6 271.2 118.6 dash
text 118 118 "recovery" center bold size=7
text 223 118 "recrystallization" center bold size=7
text 326 118 "grain growth" center bold size=7
text 66 92 "strength" left size=7
text 66 43 "ductility" left size=7
text 312 59 "grain size" left size=7
:::

1. **Recovery:** residual stresses disappear; strength and hardness stay nearly the same.
2. **Recrystallization:** new small grains grow; strength falls, ductility rises.
3. **Grain growth:** the grains become larger; the metal becomes weak and its surface rough (orange peel). It must be avoided.

# 3.3 Forging

**Forging** is the shaping of metal by hammering or pressing.

:::fig Open die and closed die forging
type: draw
size: 460 125.6
poly 46.0 23.6 178.0 23.6 178.0 39.6 46.0 39.6 thin fill=blue
poly 46.0 85.6 178.0 85.6 178.0 101.6 46.0 101.6 thin fill=blue
poly 78.0 39.6 146.0 39.6 154.0 51.6 156.0 62.6 154.0 73.6 146.0 85.6 78.0 85.6 70.0 73.6 68.0 62.6 70.0 51.6 thin fill=pink
arrow 112.0 119.6 112.0 103.6 red
arrow 160.0 62.6 176.0 62.6 navy
arrow 64.0 62.6 48.0 62.6 navy
text 112.0 7 "open die" center bold size=7
text 112.0 60 "work" center size=7.2
poly 254.0 23.6 406.0 23.6 406.0 60.6 380.0 60.6 372.0 60.6 364.0 45.6 296.0 45.6 288.0 60.6 254.0 60.6 thin fill=blue
poly 254.0 101.6 406.0 101.6 406.0 64.6 372.0 64.6 364.0 79.6 342.0 79.6 339.0 89.6 321.0 89.6 318.0 79.6 296.0 79.6 288.0 64.6 254.0 64.6 thin fill=blue
poly 296.0 45.6 364.0 45.6 372.0 60.6 390.0 60.6 390.0 64.6 372.0 64.6 364.0 79.6 342.0 79.6 339.0 89.6 321.0 89.6 318.0 79.6 296.0 79.6 288.0 64.6 270.0 64.6 270.0 60.6 288.0 60.6 thin fill=pink
arrow 330.0 119.6 330.0 103.6 red
text 330.0 7 "closed die" center bold size=7
text 330.0 60 "work" center size=7.2
line 385.0 62.6 418.0 81.6 thin
dot 385.0 62.6
text 421.0 79 "flash" left size=6.8
:::

| Type | Description | Use |
|---|---|---|
| **Open die forging** | Flat dies, metal flows freely to the sides; upsetting, drawing out | Shafts, rings, large parts |
| **Closed (impression) die** | The dies have the shape of the part; extra metal forms a **flash** | Connecting rods, spanners, crankshafts |
| **Drop forging** | Hammer falls on the metal, many blows | Medium parts |
| **Press forging** | Slow pressing, deep deformation | Large parts |
| **Upset forging** | The end of a bar is made thicker | Bolts, valves |

## 3.3.1 Slab method: plane strain forging

The **slab method** cuts a thin slab from the metal and writes the balance of forces on it.

**Assumptions:** plane strain; the stress is even over the height; Coulomb friction τ = μp; the metal is rigid and perfectly plastic; vertical and horizontal stresses are principal stresses.

A strip has the height h and the width 2a. x is measured from the centre.

:::fig Slab method in plane strain forging
type: draw
size: 460 147.6
poly 42.0 41.6 214.0 41.6 214.0 53.6 42.0 53.6 thin fill=blue
poly 42.0 105.6 214.0 105.6 214.0 117.6 42.0 117.6 thin fill=blue
poly 66.0 53.6 190.0 53.6 190.0 105.6 66.0 105.6 thin fill=pink
poly 150.0 53.6 162.0 53.6 162.0 105.6 150.0 105.6 thin fill=cream
line 128.0 35.6 128.0 127.6 center
arrow 128.0 141.6 128.0 119.6 red
text 52.0 77 "h" center size=7.2
line 58.0 53.6 58.0 105.6 thin
text 156.0 109 "dx" center size=6.6
text 138.0 61 "x" center size=7
arrow 128.0 57.6 150.0 57.6 navy
poly 322.0 53.6 358.0 53.6 358.0 105.6 322.0 105.6 thin fill=cream
arrow 340.0 133.6 340.0 107.6 red
arrow 340.0 25.6 340.0 51.6 red
text 345.0 125 "p" left size=7.4
text 345.0 31 "p" left size=7.4
arrow 354.0 109.6 326.0 109.6 gold
arrow 354.0 49.6 326.0 49.6 gold
text 320.0 109 "μp" right size=7
text 320.0 45 "μp" right size=7
arrow 294.0 79.6 320.0 79.6 navy
arrow 386.0 79.6 360.0 79.6 navy
text 291.0 77 "σ_{x}" right size=7.2
text 389.0 77 "σ_{x} + dσ_{x}" left size=7.2
text 128.0 13 "strip between the dies" center bold size=7
text 340.0 7 "forces on the slab" center bold size=7
:::

**Balance of the slab** (width dx, unit length), horizontal stress σ_{x} (compression):

(σ_{x} + dσ_{x})h + 2μp dx − σ_{x}h = 0, so dσ_{x} + (2μp/h)dx = 0

**Yield criterion** (plane strain): p − σ_{x} = 2k = 1.155Y = Y′, so dσ_{x} = dp.

dp/p = −(2μ/h)dx

Integrate. At the free edge x = a: σ_{x} = 0 and p = Y′.

:::panel
p = Y′ e^{2μ(a − x)/h}
Average pressure (small friction): p_{av} ≈ Y′(1 + μa/h)
Force per unit length: F = 2a p_{av}
:::

The pressure is largest at the centre. The curve is called the **friction hill**. A large ratio a/h (thin, wide work) and high friction give a very high pressure.

:::fig Friction hill in forging
type: draw
size: 460 121
arrow 105 18.6 351 18.6 navy
arrow 225 14.6 225 114.6 navy
text 349 7 "x" right size=7.2
text 230 109 "p" left size=7.2
pline 135.0 52.6 138.0 52.9 141.0 53.3 144.0 53.6 147.0 54 150.0 54.3 153.0 54.7 156.0 55.1 159.0 55.4 162.0 55.8 165.0 56.2 168.0 56.6 171.0 56.9 174.0 57.3 177.0 57.7 180.0 58.1 183.0 58.5 186.0 58.9 189.0 59.3 192.0 59.7 195.0 60.1 198.0 60.5 201.0 61 204.0 61.4 207.0 61.8 210.0 62.3 213.0 62.7 216.0 63.1 219.0 63.6 222.0 64 225.0 64.5 228.0 64 231.0 63.6 234.0 63.1 237.0 62.7 240.0 62.3 243.0 61.8 246.0 61.4 249.0 61 252.0 60.5 255.0 60.1 258.0 59.7 261.0 59.3 264.0 58.9 267.0 58.5 270.0 58.1 273.0 57.7 276.0 57.3 279.0 56.9 282.0 56.6 285.0 56.2 288.0 55.8 291.0 55.4 294.0 55.1 297.0 54.7 300.0 54.3 303.0 54 306.0 53.6 309.0 53.3 312.0 52.9 315.0 52.6 blue
pline 135.0 52.6 138.0 53.6 141.0 54.7 144.0 55.8 147.0 56.9 150.0 58.1 153.0 59.3 156.0 60.5 159.0 61.8 162.0 63.1 165.0 64.5 168.0 65.9 171.0 67.3 174.0 68.8 177.0 70.3 180.0 71.9 183.0 73.5 186.0 75.2 189.0 76.9 192.0 78.7 195.0 80.6 198.0 82.4 201.0 84.4 204.0 86.4 207.0 88.5 210.0 90.6 213.0 92.8 216.0 95 219.0 97.4 222.0 99.8 225.0 102.2 228.0 99.8 231.0 97.4 234.0 95 237.0 92.8 240.0 90.6 243.0 88.5 246.0 86.4 249.0 84.4 252.0 82.4 255.0 80.6 258.0 78.7 261.0 76.9 264.0 75.2 267.0 73.5 270.0 71.9 273.0 70.3 276.0 68.8 279.0 67.3 282.0 65.9 285.0 64.5 288.0 63.1 291.0 61.8 294.0 60.5 297.0 59.3 300.0 58.1 303.0 56.9 306.0 55.8 309.0 54.7 312.0 53.6 315.0 52.6 red
line 135 52.6 315 52.6 dash
line 135 18.6 135 52.6 thin
line 315 18.6 315 52.6 thin
text 135 7 "−a" center size=6.8
text 315 7 "a" center size=6.8
text 130 50 "Y′" right size=7
text 265 90 "high friction" left size=7
line 255 60.1 325 72.6 thin
dot 255.0 60.1
text 328 70 "low friction" left size=6.8
:::

**Sticking friction** (τ = k, hot work without lubricant): dp = −(2k/h)dx, so p = Y′[1 + (a − x)/h].

**Round disc** (radius R): p = Y e^{2μ(R − r)/h}, and p_{av} ≈ Y(1 + 2μR/3h).

:::note Example 4 (forging a disc)
A disc has 200 mm diameter and 40 mm height at the end of forging. Y = 60 MPa, μ = 0.2. Find the largest pressure and the force.
Largest pressure (r = 0): p = 60 e^{2 × 0.2 × 100/40} = 60 e^{1} = **163 MPa**.
p_{av} ≈ 60(1 + 2 × 0.2 × 100/(3 × 40)) = 60 × 1.333 = 80 MPa.
F = 80 × π × 100^{2} = 2.51 × 10^{6} N = **2.51 MN**.
:::

:::note Example 5 (height after upsetting)
The disc of the last example was forged from a billet of 100 mm diameter. Find the height of the billet and the true strain.
Constant volume: h_{0} = 40 × (200/100)^{2} = **160 mm**. ε = ln(160/40) = **1.39**.
:::

**Defects in forging:** unfilled die, cold shut (lap), cracks at the flash or surface, scale pits, die shift, wrong grain flow.

# 3.4 Rolling

In **rolling** the metal passes between two rolls that turn in opposite directions. The thickness becomes smaller, the length larger. The width stays nearly the same.

:::fig Flat rolling
type: draw
size: 460 120.6
poly 100 84.8 194.7 84.8 197.9 82.8 201.2 80.9 204.5 79.3 208 77.8 211.5 76.6 215.1 75.6 218.8 74.8 222.5 74.3 226.3 73.9 230 73.8 360 73.8 360 47.8 230 47.8 226.3 47.7 222.5 47.3 218.8 46.8 215.1 46 211.5 45 208 43.8 204.5 42.3 201.2 40.7 197.9 38.8 194.7 36.8 100 36.8 thin fill=pink
poly 171.7 114.6 174.8 107.7 178.6 101.1 183.2 95.1 188.5 89.7 194.4 85 200.9 81.1 207.8 77.9 215 75.6 222.4 74.3 230 73.8 237.6 74.3 245 75.6 252.2 77.9 259.1 81.1 265.6 85 271.5 89.7 276.8 95.1 281.4 101.1 285.2 107.7 288.3 114.6 thin fill=blue
poly 288.3 7 285.2 13.9 281.4 20.5 276.8 26.5 271.5 31.9 265.6 36.6 259.1 40.5 252.2 43.7 245 46 237.6 47.3 230 47.8 222.4 47.3 215 46 207.8 43.7 200.9 40.5 194.4 36.6 188.5 31.9 183.2 26.5 178.6 20.5 174.8 13.9 171.7 7 thin fill=blue
line 230 111.8 230 9.8 center
arrow 104 60.8 134 60.8 red
text 138 58.2 "v_{0}" left size=7
arrow 310 60.8 346 60.8 red
text 306 58.2 "v_{f}" right size=7
arrow 92 60.8 92 84.8 thin
arrow 92 60.8 92 36.8 thin
text 87 58.2 "h_{0}" right size=7.2
arrow 368 60.8 368 73.8 thin
arrow 368 60.8 368 47.8 thin
text 373 58.2 "h_{f}" left size=7.2
arrow 212.4 60.8 194.7 60.8 thin
arrow 212.4 60.8 230 60.8 thin
text 212.4 65.2 "L" center size=7
pline 198.0 94.8 201.6 92.3 205.4 90 209.3 88.1 213.4 86.5 217.7 85.3 222.0 84.4 226.4 83.9 230.8 83.8 235.2 84.1 239.5 84.7 243.8 85.7 248.0 87 252.1 88.7 256.0 90.8 red
arrow 252.8 89.1 256.8 91.2 red
pline 198.0 26.8 201.6 29.3 205.4 31.6 209.3 33.5 213.4 35.1 217.7 36.3 222.0 37.2 226.4 37.7 230.8 37.8 235.2 37.5 239.5 36.9 243.8 35.9 248.0 34.6 252.1 32.9 256.0 30.8 red
arrow 252.8 32.5 256.8 30.4 red
text 296 107.2 "roll, radius R" left size=7
:::

| Term | Formula |
|---|---|
| **Draft** | Δh = h_{0} − h_{f} |
| **Reduction** | r = Δh/h_{0} |
| **Contact length** | L = √(RΔh) |
| **Angle of bite** | cos α = 1 − Δh/2R |
| **Condition for biting** | tan α ≤ μ |
| **Largest draft** | Δh_{max} = μ^{2}R |

The volume per second is constant: h_{0}v_{0} = h_{f}v_{f}. The strip becomes faster. At the **neutral point** the strip and the roll have the same speed. Before it the strip is slower, after it the strip is faster (**forward slip** = (v_{f} − v_{r})/v_{r}).

## 3.4.1 Slab method for rolling

**Assumptions:** plane strain, homogeneous deformation, constant μ, rolls stay round.

For a slab at the angle φ with the height h, the pressure p, the horizontal stress σ_{x}, for small angles:

d(σ_{x}h)/dφ = 2pR(φ ∓ μ)

Minus is valid on the exit side, plus on the entry side. The yield criterion is p − σ_{x} = Y′. With h = h_{f} + Rφ^{2} the solution is

:::panel
Exit side: p = Y′(h/h_{f}) e^{μH}
Entry side: p = Y′(h/h_{0}) e^{μ(H_{0} − H)}
H = 2√(R/h_{f}) tan^{−1}[√(R/h_{f}) φ]
:::

The two curves meet at the neutral point, where the pressure is largest. **Back tension** and **front tension** make the pressure smaller.

:::fig Pressure along the contact length in rolling
type: draw
size: 460 121
arrow 104 18.6 380 18.6 navy
arrow 110 14.6 110 114.6 navy
text 378 7 "" right size=7.2
text 115 109 "p" left size=7.2
pline 278.7 74.1 274.8 72.9 271.0 71.7 267.2 70.5 263.3 69.4 259.5 68.4 255.7 67.3 251.8 66.3 248.0 65.3 244.2 64.4 240.3 63.4 236.5 62.5 232.7 61.7 228.8 60.8 225.0 60 221.2 59.2 217.3 58.5 213.5 57.8 209.7 57.1 205.8 56.4 202.0 55.7 198.2 55.1 194.3 54.5 190.5 53.9 186.7 53.3 182.8 52.8 179.0 52.3 175.2 51.8 171.3 51.4 167.5 50.9 163.7 50.5 159.8 50.1 156.0 49.7 152.2 49.3 148.3 49 144.5 48.7 140.7 48.4 136.8 48.1 133.0 47.8 129.2 47.6 125.3 47.3 121.5 47.1 117.7 46.9 113.8 46.8 110.0 46.6 navy
pline 340.0 46.6 336.2 48 332.3 49.4 328.5 50.8 324.7 52.3 320.8 53.8 317.0 55.3 313.2 56.9 309.3 58.5 305.5 60.2 301.7 61.9 297.8 63.6 294.0 65.4 290.2 67.2 286.3 69 282.5 70.9 278.7 72.8 red
line 340 18.6 340 46.6 thin
line 110 46.6 340 46.6 dash
line 278.7 18.6 278.7 72.8 dash
text 110 7 "entry" center size=6.8
text 340 7 "exit" center size=6.8
text 278.7 7 "neutral point" center size=6.8
text 105 44 "Y′" right size=7
line 174.4 51.7 168.4 81.7 thin
dot 174.4 51.7
text 168.4 84.1 "entry side" center size=6.8
line 298.6 63.2 332.6 89.2 thin
dot 298.6 63.2
text 332.6 91.6 "exit side" center size=6.8
:::

**Practical formulas**

:::panel
Roll force: F = L w Y′(1 + μL/2h_{av}), h_{av} = (h_{0} + h_{f})/2
Torque per roll: T = F L/2
Power for two rolls: P = 2πF L N/60 (N in rpm)
:::

:::note Example 6 (roll force and power)
A strip of 300 mm width is rolled from 25 mm to 20 mm with rolls of 600 mm diameter at 60 rpm. The average yield stress is 180 MPa, μ = 0.15. Find whether the rolls bite, the force and the power.
Δh = 5 mm. Δh_{max} = 0.15^{2} × 300 = 6.75 mm > 5 mm: the rolls **bite**.
L = √(300 × 5) = 38.7 mm, h_{av} = 22.5 mm, Y′ = 1.155 × 180 = 207.9 MPa.
F = 38.73 × 300 × 207.9 × (1 + 0.15 × 38.73/45) = 2.416 × 1.129 = **2.73 MN**.
P = 2π × 2.728 × 10^{6} × 0.03873 × 60/60 = 664 × 10^{3} W = **664 kW**.
:::

## 3.4.2 Rolling mills

:::fig Types of rolling mills
type: draw
size: 460 143.6
circle 56.0 99.6 19.0 thin fill=blue
dot 56.0 99.6
circle 56.0 57.6 19.0 thin fill=blue
dot 56.0 57.6
poly 12.0 76.6 100.0 76.6 100.0 80.6 12.0 80.6 thin fill=pink
text 56.0 21 "two-high" center bold size=7
circle 170.0 115.6 15.0 thin fill=blue
dot 170.0 115.6
circle 170.0 81.6 15.0 thin fill=blue
dot 170.0 81.6
circle 170.0 47.6 15.0 thin fill=blue
dot 170.0 47.6
poly 126.0 97.1 214.0 97.1 214.0 100.1 126.0 100.1 thin fill=pink
poly 126.0 63.1 214.0 63.1 214.0 66.1 126.0 66.1 thin fill=pink
arrow 128.0 56.6 146.0 56.6 red
arrow 212.0 107.6 194.0 107.6 red
text 170.0 21 "three-high" center bold size=7
circle 284.0 117.6 20.0 thin fill=blue
dot 284.0 117.6
circle 284.0 88.1 8.0 thin fill=blue
dot 284.0 88.1
circle 284.0 69.1 8.0 thin fill=blue
dot 284.0 69.1
circle 284.0 39.6 20.0 thin fill=blue
dot 284.0 39.6
poly 240.0 77.1 328.0 77.1 328.0 80.1 240.0 80.1 thin fill=pink
text 284.0 7 "four-high" center bold size=7
circle 398.0 84.1 4.5 thin fill=blue
dot 398.0 84.1
circle 398.0 73.1 4.5 thin fill=blue
dot 398.0 73.1
poly 354.0 77.6 442.0 77.6 442.0 79.6 354.0 79.6 thin fill=pink
circle 390.0 95.1 7.2 thin fill=blue
dot 390.0 95.1
circle 406.0 95.1 7.2 thin fill=blue
dot 406.0 95.1
circle 379.0 114.1 10.0 thin fill=blue
dot 379.0 114.1
circle 398.0 114.1 10.0 thin fill=blue
dot 398.0 114.1
circle 417.0 114.1 10.0 thin fill=blue
dot 417.0 114.1
circle 390.0 62.1 7.2 thin fill=blue
dot 390.0 62.1
circle 406.0 62.1 7.2 thin fill=blue
dot 406.0 62.1
circle 379.0 43.1 10.0 thin fill=blue
dot 379.0 43.1
circle 398.0 43.1 10.0 thin fill=blue
dot 398.0 43.1
circle 417.0 43.1 10.0 thin fill=blue
dot 417.0 43.1
text 398.0 7 "cluster" center bold size=7
:::

| Mill | Feature | Use |
|---|---|---|
| **Two-high** | Two rolls; can be reversing | First passes, blooms |
| **Three-high** | Three rolls, strip goes back through the upper gap | Billets, rails |
| **Four-high** | Small working rolls, large back-up rolls | Wide plates and sheets |
| **Cluster (Sendzimir)** | Many back-up rolls | Very thin, hard foil |
| **Tandem** | Several stands in one line | Mass production of strip |

**Reasons for small working rolls:** short contact length, small force. **Back-up rolls** prevent bending.

**Defects in rolling:** wavy edges and centre buckles (bending of the rolls), edge cracks, alligatoring (the sheet splits at the end), scale, different thickness.

# 3.5 Extrusion

In **extrusion** a billet is pressed out of a container through the opening of a **die**. The product has the shape of the opening, for example rods, tubes and window profiles.

:::fig Direct and indirect extrusion
type: draw
size: 460 116
poly 56.0 79.6 186.0 79.6 186.0 89.6 56.0 89.6 thin fill=grey
poly 56.0 27.6 186.0 27.6 186.0 37.6 56.0 37.6 thin fill=grey
poly 186.0 89.6 208.0 89.6 208.0 65.6 194.0 65.6 186.0 79.6 thin fill=blue
poly 186.0 27.6 208.0 27.6 208.0 51.6 194.0 51.6 186.0 37.6 thin fill=blue
poly 96.0 37.6 186.0 37.6 194.0 51.6 238.0 51.6 238.0 65.6 194.0 65.6 186.0 79.6 96.0 79.6 thin fill=pink
poly 84.0 37.6 96.0 37.6 96.0 79.6 84.0 79.6 thin fill=cream
poly 32.0 49.6 84.0 49.6 84.0 67.6 32.0 67.6 thin fill=cream
arrow 14.0 58.6 31.0 58.6 red
arrow 240.0 58.6 256.0 58.6 navy
text 132.0 7 "direct" center bold size=7
text 134.0 56 "billet" center size=7.2
text 58.0 56 "ram" center size=7.2
line 201.0 79.6 216.0 101.6 thin
dot 201.0 79.6
text 216.0 104 "die" center size=6.8
line 126.0 84.6 126.0 101.6 thin
dot 126.0 84.6
text 126.0 104 "container" center size=6.8
poly 272.0 27.6 282.0 27.6 282.0 89.6 272.0 89.6 thin fill=grey
poly 282.0 79.6 388.0 79.6 388.0 89.6 282.0 89.6 thin fill=grey
poly 282.0 27.6 388.0 27.6 388.0 37.6 282.0 37.6 thin fill=grey
poly 282.0 37.6 344.0 37.6 352.0 51.6 444.0 51.6 444.0 65.6 352.0 65.6 344.0 79.6 282.0 79.6 thin fill=pink
poly 344.0 79.6 364.0 79.6 364.0 65.6 352.0 65.6 thin fill=blue
poly 344.0 37.6 364.0 37.6 364.0 51.6 352.0 51.6 thin fill=blue
poly 364.0 68.6 432.0 68.6 432.0 78.6 364.0 78.6 thin fill=cream
poly 364.0 38.6 432.0 38.6 432.0 48.6 364.0 48.6 thin fill=cream
arrow 454.0 73.6 434.0 73.6 red
arrow 454.0 43.6 434.0 43.6 red
arrow 446.0 58.6 462.0 58.6 navy
text 360.0 7 "indirect" center bold size=7
text 312.0 56 "billet" center size=7.2
line 356.0 73.6 356.0 101.6 thin
dot 356.0 73.6
text 356.0 104 "die" center size=6.8
line 408.0 73.6 416.0 101.6 thin
dot 408.0 73.6
text 416.0 104 "hollow ram" center size=6.8
:::

| Point | Direct (forward) | Indirect (backward) |
|---|---|---|
| Movement | Ram and product move in the same direction | Product moves against the ram |
| Billet in the container | Slides, great friction | No sliding, little friction |
| Force | Large at the start, falls with the billet length | 25 to 30 % lower, constant |
| Ram | Solid, strong | Hollow, weaker |
| Product | Any length | Length is limited by the ram |

**Other types:** *hydrostatic extrusion* (a liquid presses the billet, no wall friction), *impact extrusion* (quick stroke, for toothpaste tubes and cans).

## 3.5.1 Analysis

**Extrusion ratio** R = A_{0}/A_{f}. **Ideal** work without friction: p = Y ln R.

**Slab method** (round billet, half die angle α, Coulomb friction). Balance of a conical slab of diameter D:

D dσ + 2[σ + p(1 + μ cot α)]dD = 0 with the yield criterion σ + p = Y

(σ = axial stress, tension positive; p = die pressure). With B = μ cot α:

dσ/(Bσ − Y(1 + B)) = 2 dD/D

Extrusion: σ = 0 at the exit (D = D_{f}). At the entry σ = −p_{e}:

:::panel
Extrusion pressure: p_{e} = Y[(1 + B)/B](R^{B} − 1), B = μ cot α
Direct extrusion, extra pressure by the container (sticking): 2Y L/D_{0}
Force: F = p A_{0}
:::

:::note Example 7 (extrusion force)
An aluminium billet of 150 mm diameter is extruded to a rod of 50 mm. Y = 40 MPa, μ = 0.1, α = 45°. Find the ideal force and the force with friction at the die.
R = (150/50)^{2} = 9. Ideal: p = 40 ln 9 = 87.9 MPa; F = 87.9 × 17 671 = **1.55 MN**.
B = 0.1 × cot 45° = 0.1. p_{e} = 40 × (1.1/0.1) × (9^{0.1} − 1) = 440 × 0.2457 = 108.1 MPa; F = **1.91 MN**.
:::

**Defects in extrusion:** surface cracks (too fast or too hot), pipe (oxide is drawn into the centre), centre cracks (chevron cracks).

# 3.6 Wire Drawing

In **wire drawing** the wire is **pulled** through a conical die of tungsten carbide or diamond. It is a cold process. Before drawing the wire is cleaned (pickling) and lubricated (soap, oil). For large reductions several dies follow one after another.

:::fig Wire drawing and the forces on a slab
type: draw
size: 460 114.4
poly 110 103 214 103 214 77 204 71 184 71 136 85 110 94 thin fill=blue
poly 110 11 214 11 214 37 204 43 184 43 136 29 110 20 thin fill=blue
poly 50 85 136 85 184 71 280 71 280 43 184 43 136 29 50 29 thin fill=pink
poly 156 79.2 166 76.2 166 37.8 156 34.8 thin fill=cream
line 44 57 286 57 center
arrow 282 57 310 57 red
text 314 54.4 "F" left bold size=7.6
text 66 65.4 "D_{0}" center size=7.2
text 244 32.4 "D_{f}" center size=7.2
text 192 88.4 "die" center size=7
poly 370 87 402 78 402 36 370 27 thin fill=cream
arrow 404 57 428 57 navy
text 416 62.4 "σ + dσ" center size=6.8
arrow 368 57 344 57 navy
text 352 62.4 "σ" center size=7
arrow 394 107 387 84.5 red
arrow 394 7 387 29.5 red
text 398 102.4 "p" left size=7.2
text 398 8.4 "p" left size=7.2
arrow 399 82 373 89.4 gold
arrow 399 32 373 24.6 gold
text 370 92.4 "μp" right size=7
text 370 16.4 "μp" right size=7
:::

The balance equation is the same as in extrusion, but now σ = 0 at the entry and σ = σ_{d} at the exit:

:::panel
Drawing stress: σ_{d} = Y[(1 + B)/B][1 − (D_{f}/D_{0})^{2B}]
Ideal: σ_{d} = Y ln(A_{0}/A_{f})
Force: F = σ_{d}A_{f}, power: P = F v
:::

**Largest reduction.** The drawing stress must be smaller than the yield stress of the wire that comes out. Ideal case: ln(A_{0}/A_{f}) = 1, so A_{0}/A_{f} = 2.718 and the reduction is 1 − 1/2.718 = **63 %** per pass. In practice 20 to 45 % is used.

:::note Example 8 (drawing a wire)
A wire is drawn from 6 mm to 5 mm with a speed of 2 m/s. Y = 350 MPa, μ = 0.06, half die angle 6°. Find the reduction, the drawing stress and the power.
Reduction = 1 − (5/6)^{2} = **30.6 %**. B = 0.06 × cot 6° = 0.571.
σ_{d} = 350 × (1.571/0.571) × [1 − (5/6)^{1.142}] = 350 × 2.752 × 0.188 = **181 MPa** < 350 MPa, possible.
F = 181 × π × 5^{2}/4 = 3.55 kN. P = 3.55 × 2 = **7.1 kW**.
:::

**Tube drawing** is similar: without a mandrel (sinking), with a fixed plug, or with a moving mandrel.

# 3.7 Sheet Metal Processes

**Sheet metal** is thinner than about 6 mm. Parts are made with a **punch** and a **die** in a press.

## 3.7.1 Die and punch assembly

:::fig Die and punch assembly
type: draw
size: 460 137
poly 108 7 292 7 292 19 108 19 thin fill=grey
poly 154 19 190 19 186 41 186 51 154 51 thin fill=blue
poly 246 19 210 19 214 41 214 51 246 51 thin fill=blue
poly 148 51 266 51 266 55 148 55 thin fill=pink
poly 154 61 186 61 186 68 154 68 thin fill=green
poly 214 61 246 61 246 68 214 68 thin fill=green
poly 154 55 162 55 162 61 154 61 thin fill=green
poly 238 55 246 55 246 61 238 61 thin fill=green
poly 187.5 59 212.5 59 212.5 101 187.5 101 thin fill=cream
poly 174 95 226 95 226 105 174 105 thin fill=cream
poly 108 105 292 105 292 117 108 117 thin fill=grey
poly 188 117 212 117 212 131 188 131 thin fill=grey
poly 121 19 131 19 131 105 121 105 thin fill=white
poly 117 91 135 91 135 105 117 105 thin fill=grey
poly 269 19 279 19 279 105 269 105 thin fill=white
poly 265 91 283 91 283 105 265 105 thin fill=grey
poly 187.5 23 212.5 23 212.5 27 187.5 27 thin fill=pink
line 280 111 320 123 thin
dot 280.0 111
text 323 120.4 "punch holder" left size=6.8
line 209 83 320 103 thin
dot 209.0 83
text 323 100.4 "punch" left size=6.8
line 278 77 320 77 thin
dot 278.0 77
text 323 74.4 "guide post and bush" left size=6.8
line 240 65 320 59 thin
dot 240.0 65
text 323 56.4 "stripper" left size=6.8
line 260 53 320 43 thin
dot 260.0 53
text 323 40.4 "sheet" left size=6.8
line 238 33 320 27 thin
dot 238.0 33
text 323 24.4 "die block" left size=6.8
line 284 13 320 11 thin
dot 284.0 13
text 323 8.4 "die shoe" left size=6.8
line 192 25 86 39 thin
dot 192.0 25
text 83 36.4 "blank or slug" right size=6.8
line 194 125 86 125 thin
dot 194.0 125
text 83 122.4 "to the ram" right size=6.8
:::

| Part | Function |
|---|---|
| **Punch** | Upper tool, moves with the ram and cuts or shapes |
| **Die block** | Lower tool with the opening |
| **Punch holder, die shoe** | Upper and lower plates of the die set |
| **Guide posts and bushes** | Keep punch and die in line |
| **Stripper** | Takes the sheet off the punch |
| **Stop (pilot)** | Fixes the position of the strip |

## 3.7.2 Blanking and piercing

| Blanking | Piercing (punching) |
|---|---|
| The piece that is cut out is the **product** | The hole is wanted, the piece is **waste** |
| Size of the part = size of the **die** | Size of the hole = size of the **punch** |
| Clearance is taken from the **punch** | Clearance is added to the **die** |

**Clearance** is the gap between punch and die on each side, usually 3 to 8 % of the thickness. Too little: high force and wear. Too much: burr and bent edges.

:::panel
Cutting force: F = L t τ (L = length of the cut, t = thickness, τ = shear strength)
:::

A **shear angle** on the punch or die makes the force smaller, because the cut is done step by step.

:::note Example 9 (washer)
A washer with 60 mm outer and 20 mm inner diameter is made from steel of 2 mm thickness, τ = 300 MPa, clearance 6 % of t per side. Find the forces and the tool sizes.
Blanking: F = π × 60 × 2 × 300 = **113.1 kN**. Piercing: F = π × 20 × 2 × 300 = **37.7 kN**.
Clearance = 0.12 mm per side.
Blanking: die **60.00 mm**, punch 60 − 0.24 = **59.76 mm**. Piercing: punch **20.00 mm**, die **20.24 mm**.
:::

**Other cutting operations:** notching, trimming, shearing, nibbling, slitting, lancing.

## 3.7.3 Bending

:::fig Two methods of bending
type: draw
size: 460 121.6
poly 50.0 23.6 170.0 23.6 170.0 53.6 150.0 53.6 110.0 29.6 70.0 53.6 50.0 53.6 thin fill=blue
poly 50.0 71.6 110.0 36 170.0 71.6 166.9 76.8 110.0 43 53.1 76.8 thin fill=pink
poly 86.0 59.6 110.0 45.1 134.0 59.6 134.0 97.6 86.0 97.6 thin fill=cream
arrow 110.0 115.6 110.0 99.6 red
text 110.0 75 "punch" center size=7.2
text 110.0 7 "V-bending" center bold size=7
text 62.0 31 "die" center size=6.8
poly 258.0 23.6 332.0 23.6 332.0 65.6 258.0 65.6 thin fill=blue
poly 258.0 65.6 328.0 65.6 338.0 60.6 338.0 27.6 344.0 27.6 344.0 63.6 331.0 71.6 258.0 71.6 thin fill=pink
poly 258.0 71.6 320.0 71.6 320.0 97.6 258.0 97.6 thin fill=green
poly 345.0 43.6 376.0 43.6 376.0 97.6 345.0 97.6 thin fill=cream
arrow 360.0 115.6 360.0 99.6 red
arrow 288.0 115.6 288.0 99.6 red
text 290.0 82 "pad" center size=7.2
text 294.0 43 "die" center size=7.2
text 360.0 71 "punch" center size=6.8
text 318.0 7 "edge bending (wiping)" center bold size=7
:::

The outer side is stretched, the inner side is pressed. The **neutral axis** keeps its length.

- **Bend allowance:** length of the neutral axis in the bend = θ(R + k_{b}t), θ in radian, k_{b} = 0.33 for R < 2t, otherwise 0.5.
- **Springback:** the sheet opens a little after the load is removed (elastic part). Remedies: overbending, pressing at the bottom (coining), stretching.
- **Smallest bend radius** depends on the ductility.

:::panel
Bending force: F = K_{b} S_{u} w t^{2}/W (K_{b} = 1.33 for a V die, 0.33 for a wiping die, W = die opening)
:::

:::note Example 10 (V-bending)
A sheet of 200 mm width and 3 mm thickness is bent to 90° with an inner radius of 6 mm in a V die with W = 24 mm. S_{u} = 400 MPa. Find the force and the bend allowance.
F = 1.33 × 400 × 200 × 3^{2}/24 = 39 900 N = **39.9 kN**.
R = 2t, so k_{b} = 0.5: length = (π/2)(6 + 1.5) = **11.8 mm**.
:::

## 3.7.4 Compound and progressive dies

:::fig Compound die for a washer: both cuts at one station
type: draw
size: 460 129
poly 120 7 300 7 300 17 120 17 thin fill=grey
poly 180 17 202 17 202 53 180 53 thin fill=blue
poly 218 17 240 17 240 53 218 53 thin fill=blue
poly 140 53 280 53 280 57 140 57 thin fill=pink
poly 148 61 178.5 61 178.5 95 148 95 thin fill=cream
poly 241.5 61 272 61 272 95 241.5 95 thin fill=cream
poly 203 61 217 61 217 95 203 95 thin fill=lav
poly 120 95 300 95 300 105 120 105 thin fill=grey
poly 182 73 201 73 201 81 182 81 thin fill=green
poly 219 73 238 73 238 81 219 81 thin fill=green
arrow 210 123 210 107 red
line 260 79 320 93 thin
dot 260.0 79
text 323 90.4 "blanking die (upper)" left size=6.8
line 214 85 320 77 thin
dot 214.0 85
text 323 74.4 "piercing punch" left size=6.8
line 230 77 320 61 thin
dot 230.0 77
text 323 58.4 "knock-out" left size=6.8
line 270 55 320 45 thin
dot 270.0 55
text 323 42.4 "sheet" left size=6.8
line 232 31 320 27 thin
dot 232.0 31
text 323 24.4 "blanking punch = piercing die" left size=6.8
line 130 100 96 105 thin
dot 130.0 100
text 93 102.4 "upper plate" right size=6.8
line 130 12 96 21 thin
dot 130.0 12
text 93 18.4 "lower plate" right size=6.8
:::

:::fig Progressive die for a washer: two stations
type: draw
size: 460 136.6
poly 90.0 20.6 360.0 20.6 360.0 30.6 90.0 30.6 thin fill=grey
poly 100.0 30.6 142.0 30.6 146.0 58.6 100.0 58.6 thin fill=blue
poly 158.0 30.6 246.0 30.6 242.0 58.6 154.0 58.6 thin fill=blue
poly 286.0 30.6 350.0 30.6 350.0 58.6 290.0 58.6 thin fill=blue
poly 70.0 58.6 146.0 58.6 146.0 62.6 70.0 62.6 thin fill=pink
poly 154.0 58.6 242.0 58.6 242.0 62.6 154.0 62.6 thin fill=pink
poly 290.0 58.6 372.0 58.6 372.0 62.6 290.0 62.6 thin fill=pink
poly 143.8 68.6 156.2 68.6 156.2 102.6 143.8 102.6 thin fill=lav
poly 243.5 68.6 288.5 68.6 288.5 102.6 243.5 102.6 thin fill=cream
poly 260.0 62.6 272.0 62.6 272.0 68.6 260.0 68.6 thin fill=lav
poly 90.0 102.6 360.0 102.6 360.0 112.6 90.0 112.6 thin fill=grey
arrow 200.0 130.6 200.0 114.6 red
arrow 48.0 60.6 68.0 60.6 navy
poly 146.0 36.6 154.0 36.6 154.0 40.6 146.0 40.6 thin fill=pink
poly 248.0 40.6 260.0 40.6 260.0 44.6 248.0 44.6 thin fill=pink
poly 272.0 40.6 284.0 40.6 284.0 44.6 272.0 44.6 thin fill=pink
text 150.0 7 "station 1: piercing" center size=6.8
text 266.0 7 "station 2: blanking" center size=6.8
text 44.0 58 "strip" right size=6.8
line 269.0 65.6 384.0 78.6 thin
dot 269.0 65.6
text 387.0 76 "pilot" left size=6.8
line 266.0 88.6 384.0 96.6 thin
dot 266.0 88.6
text 387.0 94 "blanking punch" left size=6.8
line 150.0 90.6 96.0 84.6 thin
dot 150.0 90.6
text 93.0 82 "piercing punch" right size=6.8
line 280.0 42.6 384.0 40.6 thin
dot 280.0 42.6
text 387.0 38 "washer" left size=6.8
:::

| Point | Compound die | Progressive die | Combination die |
|---|---|---|---|
| Work | Two or more **cutting** operations in one stroke at **one station** | Different operations at **several stations**; the strip moves on at each stroke | Cutting and **forming** at one station |
| Accuracy | Very high (hole and edge are concentric) | Depends on the feed | High |
| Rate | Medium | Very high | Medium |
| Cost of the die | Medium | High | High |
| Example | Washer | Washer, electrical contacts | Cup: blanking and drawing |

# 3.8 High Energy Rate Forming (HERF)

The metal is formed by a **very high energy in a very short time** (micro- to milliseconds). The speed is 30 to 300 m/s. Metals with low ductility can be formed, springback is small, and only one die half is needed.

:::fig Explosive forming under water
type: draw
size: 460 131
poly 116 7 284 7 284 111 116 111 thin fill=grey
poly 124 15 276 15 276 111 124 111 thin fill=blue
poly 144 15 256 15 256 45 238 45 226 27 174 27 162 45 144 45 thin fill=cream
poly 162 45 238 45 226 27 174 27 thin fill=white
poly 148 45 252 45 252 49 148 49 thin fill=pink
poly 148 49 158 49 158 57 148 57 thin fill=green
poly 242 49 252 49 252 57 242 57 thin fill=green
circle 200.0 83 6.0 thin fill=pink
line 200 89 200 125 thick
arrow 192.3 76.6 180.1 66.3 red
arrow 195.8 73.9 189 59.4 red
arrow 200 73 200 57 red
arrow 204.2 73.9 211 59.4 red
arrow 207.7 76.6 219.9 66.3 red
line 196 27 196 11 navy
line 196 11 90 11 navy
line 204 83 320 85 thin
dot 204.0 83
text 323 82.4 "explosive charge" left size=6.8
line 264 99 320 105 thin
dot 264.0 99
text 323 102.4 "water" left size=6.8
line 248 54 320 65 thin
dot 248.0 54
text 323 62.4 "holding ring" left size=6.8
line 240 47 320 47 thin
dot 240.0 47
text 323 44.4 "sheet" left size=6.8
line 246 27 320 29 thin
dot 246.0 27
text 323 26.4 "die" left size=6.8
line 280 39 320 13 thin
dot 280.0 39
text 323 10.4 "tank" left size=6.8
text 86 8.4 "vacuum" right size=6.8
:::

**1. Explosive forming.** The sheet lies on a die in a water tank. The space below the sheet is evacuated. An explosive charge above the sheet is fired. The pressure wave in the water presses the sheet into the die. *Use:* large parts in small numbers, for example domes and rocket parts.

**2. Electrohydraulic forming.** Capacitors are discharged between two electrodes in water. The spark makes a shock wave. The energy is smaller, but it is easy to control: E = ½CV^{2}. *Use:* small and medium parts, bulging of tubes.

**3. Electromagnetic forming.** A capacitor bank is discharged through a **coil** near the work. The changing magnetic field induces eddy currents in the work. The two fields repel each other and the metal is thrown against the die. *Use:* joining tubes with fittings; only for good conductors (Al, Cu).

:::fig Electromagnetic forming of a tube
type: draw
size: 460 118.4
line 60 91 60 63 navy
line 50 63 70 63 thick
line 50 57 70 57 thick
line 60 57 60 25 navy
line 60 91 110 91 navy
line 110 91 130 101 navy
dot 110 91
dot 132 91
pline 132.0 91 204.0 91 204.0 69 222.0 69 navy
pline 60.0 25 204.0 25 204.0 47 222.0 47 navy
text 46 57.4 "C" right size=7.4
text 120 104.4 "switch" center size=6.8
circle 226.0 69 4.0 thin fill=cream
circle 226.0 47 4.0 thin fill=cream
circle 240.0 69 4.0 thin fill=cream
circle 240.0 47 4.0 thin fill=cream
circle 254.0 69 4.0 thin fill=cream
circle 254.0 47 4.0 thin fill=cream
circle 268.0 69 4.0 thin fill=cream
circle 268.0 47 4.0 thin fill=cream
circle 282.0 69 4.0 thin fill=cream
circle 282.0 47 4.0 thin fill=cream
circle 296.0 69 4.0 thin fill=cream
circle 296.0 47 4.0 thin fill=cream
circle 310.0 69 4.0 thin fill=cream
circle 310.0 47 4.0 thin fill=cream
poly 216 77 324 77 324 81 216 81 thin fill=pink
poly 216 35 324 35 324 39 216 39 thin fill=pink
poly 230 91 262 91 262 97 278 97 278 91 312 91 312 109 230 109 thin fill=blue
poly 230 25 262 25 262 19 278 19 278 25 312 25 312 7 230 7 thin fill=blue
arrow 250 82 250 90 red
arrow 250 34 250 26 red
arrow 270 82 270 90 red
arrow 270 34 270 26 red
arrow 290 82 290 90 red
arrow 290 34 290 26 red
line 318 79 350 87 thin
dot 318.0 79
text 353 84.4 "tube (work)" left size=6.8
line 306 69 350 63 thin
dot 306.0 69
text 353 60.4 "coil" left size=6.8
line 306 101 350 109 thin
dot 306.0 101
text 353 106.4 "die" left size=6.8
:::

| Advantages of HERF | Limits |
|---|---|
| Large and complicated parts | Safety rules, noise |
| One die, cheap for few parts | Skilled workers are necessary |
| Hard metals can be formed | Low production rate (explosive) |
| Good accuracy, little springback | Dies must resist shocks |

:::note Example 11 (energy of a capacitor bank)
A bank of 100 μF is charged to 10 kV. Find the energy and the average power, if it is discharged in 20 μs.
E = ½ × 100 × 10^{−6} × (10^{4})^{2} = **5 kJ**. P = 5000/(20 × 10^{−6}) = 250 × 10^{6} W = **250 MW**.
:::

# 3.9 Practice (with answers)

:::panel
1. e = 0.25, S = 400 MPa. Find σ and ε. (**500 MPa, 0.223**)
2. At which true strain does a metal with σ = 600ε^{0.22} begin to neck? (**0.22**)
3. Y = 300 MPa. Find k after Tresca and after Mises. (**150 MPa, 173 MPa**)
4. R = 250 mm, μ = 0.2. Find the largest draft. (**10 mm**)
5. h: 10 → 8 mm, entry speed 2 m/s, constant width. Find the exit speed. (**2.5 m/s**)
6. Extrusion ratio 16, Y = 50 MPa, ideal. Find the pressure. (**139 MPa**)
7. Find the ideal largest reduction in one wire drawing pass. (**63 %**)
8. A square blank 40 × 40 mm, t = 1.5 mm, τ = 250 MPa. Find the force. (**60 kN**)
9. Which stage of annealing lowers the hardness? (**recrystallization**)
10. Which HERF process uses a coil? (**electromagnetic forming**)
:::

# 3.10 Quick Revision

:::panel
**True values:** σ = S(1 + e), ε = ln(1 + e); σ = Kε^{n}; neck at ε = n.
**Tresca:** σ_{1} − σ_{3} = Y. **Mises:** sum of squares = 2Y^{2}; plane strain 1.155Y.
**Annealing:** recovery, recrystallization, grain growth.
**Forging:** p = Y′e^{2μ(a − x)/h}; disc p_{av} = Y(1 + 2μR/3h).
**Rolling:** L = √(RΔh), Δh_{max} = μ^{2}R, F = LwY′(1 + μL/2h_{av}).
**Extrusion:** p = Y ln R, with friction Y[(1 + B)/B](R^{B} − 1).
**Drawing:** σ_{d} = Y[(1 + B)/B][1 − (D_{f}/D_{0})^{2B}], 63 % at most.
**Cutting:** F = Ltτ; blanking: die = size; piercing: punch = size.
**HERF:** explosive, electrohydraulic, electromagnetic.
:::

# 3.11 Important Exam Questions

:::panel
1. Compare elastic and plastic deformation. Derive the relation between engineering and true values.
2. Explain the Tresca and von Mises criteria. Apply them to the tensile test.
3. Explain the influence of strain rate and temperature on the flow stress.
4. Compare hot and cold working. Explain the stages of annealing.
5. Derive the pressure distribution in plane strain forging by the slab method. Draw the friction hill.
6. Explain open die and closed die forging with sketches.
7. Explain the terms in rolling. Derive the condition for biting and the largest draft.
8. Find the roll force and the power for given data.
9. Compare direct and indirect extrusion. Derive the extrusion pressure.
10. Derive the drawing stress by the slab method. Find the largest reduction per pass.
11. Draw a die and punch assembly and explain its parts. Compare blanking and piercing.
12. Explain bending and springback. Compare compound and progressive dies with sketches.
13. Explain explosive, electrohydraulic and electromagnetic forming.
:::
