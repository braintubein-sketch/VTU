---
code: BCV301
subject: Strength of Materials
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Strength of Materials, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the figure, every step of the derivation and every step of the calculation. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so solve a few more problems of each type with different numbers as well.
---

# Module 1: Simple Stresses and Strains

@q BME301 1.1
@q BME301 1.2

## Extension of a Tapering Rectangular Bar :: A flat bar of uniform thickness t tapers in width from b_{1} to b_{2} over a length L and carries an axial load P. Derive the expression for its extension. Find the extension of a steel bar 900 mm long and 12 mm thick whose width tapers from 100 mm to 60 mm under a pull of 90 kN. Take E = 200 GPa. [8 marks]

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

**Problem**

log_{e}(b_{1}/b_{2}) = log_{e}(100/60) = 0.5108

PL/[Et(b_{1} − b_{2})] = 90 × 10^{3} × 900/(200 × 10^{3} × 12 × 40) = 81 × 10^{6}/(96 × 10^{6}) = 0.84375

δ = 0.84375 × 0.5108 = **0.431 mm**

**Check**

A uniform bar with the mean width of 80 mm would extend by PL/(AE) = 90 × 10^{3} × 900/(960 × 200 × 10^{3}) = 0.422 mm. The tapering bar extends slightly more, as expected.

@q BME301 1.3
@q BME301 1.4
@q BME301 1.5
@q BME301 1.6

# Module 2: Bending Moment and Shear Force Diagrams

@q BME301 3.1
@q BME301 3.2
@q BME301 3.3
@q BME301 3.4
@q BME301 3.5
@q BME301 3.6
@q BME301 3.7

# Module 3: Bending and Shear Stresses in Beams, Torsion

@q BME301 4.1
@q BME301 4.3
@q BME301 4.5
@q BME301 4.6
@q BME301 4.7
@q BME301 5.1
@q BME301 5.2

# Module 4: Deflection of Beams, Columns and Struts

## Differential Equation of the Elastic Curve :: Derive the differential equation EI d^{2}y/dx^{2} = M for the deflection of a beam, and state how slope, bending moment, shear force and load are obtained from the deflection. [8 marks]

:::fig Small length of the bent beam
type: draw
size: 460 146
arrow 60 14 60 134 navy
arrow 60 14 410 14 navy
text 66 128 "y" left size=8
text 408 4 "x" right size=8
earc 230 150 170 118 200 340 red
dot 257 33.4
dot 330 54.6
line 257 33.4 244 140 thin
line 330 54.6 256 140 thin
text 250 143 "O" center bold size=8
text 238 90 "R" right size=8
text 249 116 "dψ" left size=7.5
text 252 24 "A" center bold size=8
text 337 48 "B" left bold size=8
line 257 33.4 330 33.4 hidden
line 330 33.4 330 54.6 hidden
text 292 24 "dx" center size=7.5
text 336 38 "dy" left size=7.5
text 288 48 "ds" right size=7.5
:::

**Derivation**

Let AB be a small length ds of the bent axis of the beam. The tangents at A and B make angles ψ and ψ + dψ with the x-axis, and R is the radius of curvature. Then

ds = R dψ, so 1/R = dψ/ds

The slope of the curve is dy/dx = tan ψ. In real beams the slope is very small, so tan ψ = ψ and ds = dx. Therefore

ψ = dy/dx and 1/R = dψ/dx = **d^{2}y/dx^{2}**

From the bending equation M/I = E/R, so 1/R = M/(EI). Equating the two values of 1/R:

d^{2}y/dx^{2} = M/(EI)

**EI d^{2}y/dx^{2} = M**

EI is the flexural rigidity. With y measured upwards and sagging moments positive, a negative y means a downward deflection.

**Quantities obtained from the deflection**

| Quantity | Expression |
|---|---|
| Deflection | y |
| Slope | dy/dx |
| Bending moment | M = EI d²y/dx² |
| Shear force | V = EI d³y/dx³ |
| Load intensity | −w = EI d⁴y/dx⁴ |

**Assumptions**

- The beam is straight and has a constant EI, and the material obeys Hooke's law.
- Deflections and slopes are small.
- The deflection due to shear is neglected.

**Use of the equation**

Integrating the equation once gives the slope and integrating it twice gives the deflection. The two constants of integration come from the support conditions. This is the **double integration method**.

## Simply Supported Beam by Double Integration :: Derive the maximum slope and deflection of a simply supported beam of span L carrying (a) a point load W at mid-span and (b) a UDL of w per unit length over the whole span. [10 marks]

**(a) Point load W at mid-span**

:::fig Point load at mid-span and the deflected shape
type: draw
size: 460 94
arrow 245 90 245 62 red
text 245 93 "W" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 58.7 94.7 57.3 103 56 111.4 54.7 119.8 53.4 128.1 52.1 136.4 50.9 144.8 49.8 153.2 48.7 161.5 47.6 169.9 46.6 178.2 45.7 186.6 44.9 194.9 44.2 203.2 43.5 211.6 43 219.9 42.6 228.3 42.3 236.7 42.1 245 42 253.3 42.1 261.7 42.3 270 42.6 278.4 43 286.8 43.5 295.1 44.2 303.5 44.9 311.8 45.7 320.1 46.6 328.5 47.6 336.9 48.7 345.2 49.8 353.6 50.9 361.9 52.1 370.2 53.4 378.6 54.7 386.9 56 395.3 57.3 403.6 58.7 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

R_{A} = R_{B} = W/2. For x from 0 to L/2, M = Wx/2.

EI d^{2}y/dx^{2} = Wx/2

EI dy/dx = Wx^{2}/4 + C_{1}

By symmetry dy/dx = 0 at x = L/2, so C_{1} = −WL^{2}/16.

EI y = Wx^{3}/12 − WL^{2}x/16 + C_{2}, and y = 0 at x = 0 gives C_{2} = 0.

Slope at A (x = 0): dy/dx = **−WL^{2}/(16EI)**

Deflection at x = L/2: EI y = WL^{3}/96 − WL^{3}/32 = −WL^{3}/48

**y_{max} = WL^{3}/(48EI)**, downwards at mid-span

**(b) UDL of w per unit length**

:::fig UDL and the deflected shape
type: draw
size: 460 94
poly 78 62 412 62 412 73 78 73 thin fill=blue
arrow 78 73 78 62 thin
arrow 93.2 73 93.2 62 thin
arrow 108.4 73 108.4 62 thin
arrow 123.5 73 123.5 62 thin
arrow 138.7 73 138.7 62 thin
arrow 153.9 73 153.9 62 thin
arrow 169.1 73 169.1 62 thin
arrow 184.3 73 184.3 62 thin
arrow 199.5 73 199.5 62 thin
arrow 214.6 73 214.6 62 thin
arrow 229.8 73 229.8 62 thin
arrow 245 73 245 62 thin
arrow 260.2 73 260.2 62 thin
arrow 275.4 73 275.4 62 thin
arrow 290.5 73 290.5 62 thin
arrow 305.7 73 305.7 62 thin
arrow 320.9 73 320.9 62 thin
arrow 336.1 73 336.1 62 thin
arrow 351.3 73 351.3 62 thin
arrow 366.5 73 366.5 62 thin
arrow 381.6 73 381.6 62 thin
arrow 396.8 73 396.8 62 thin
arrow 412 73 412 62 thin
text 245 77 "w per unit length" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 58.6 94.7 57.1 103 55.7 111.4 54.3 119.8 53 128.1 51.7 136.4 50.5 144.8 49.3 153.2 48.2 161.5 47.2 169.9 46.2 178.2 45.4 186.6 44.6 194.9 43.9 203.2 43.3 211.6 42.9 219.9 42.5 228.3 42.2 236.7 42.1 245 42 253.3 42.1 261.7 42.2 270 42.5 278.4 42.9 286.8 43.3 295.1 43.9 303.5 44.6 311.8 45.4 320.1 46.2 328.5 47.2 336.9 48.2 345.2 49.3 353.6 50.5 361.9 51.7 370.2 53 378.6 54.3 386.9 55.7 395.3 57.1 403.6 58.6 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

R_{A} = R_{B} = wL/2, and M = wLx/2 − wx^{2}/2

EI dy/dx = wLx^{2}/4 − wx^{3}/6 + C_{1}

EI y = wLx^{3}/12 − wx^{4}/24 + C_{1}x + C_{2}

y = 0 at x = 0 gives C_{2} = 0. y = 0 at x = L gives C_{1} = −wL^{3}/12 + wL^{3}/24 = −wL^{3}/24.

Slope at A (x = 0): dy/dx = **−wL^{3}/(24EI)**

Deflection at x = L/2: EI y = wL^{4}/96 − wL^{4}/384 − wL^{4}/48 = −5wL^{4}/384

**y_{max} = 5wL^{4}/(384EI)**, downwards at mid-span

## Cantilever by Double Integration :: Derive the slope and deflection at the free end of a cantilever of length L carrying (a) a point load W at the free end and (b) a UDL of w per unit length. A cantilever 2 m long carries a UDL of 4 kN/m and a load of 10 kN at the free end. Find the slope and deflection at the free end if EI = 8000 kN·m². [10 marks]

**(a) Point load W at the free end**

:::fig Cantilever with a point load at the free end
type: draw
size: 460 94
arrow 412 90 412 62 red
text 412 93 "W" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 60 94.7 59.9 103 59.9 111.4 59.7 119.8 59.6 128.1 59.4 136.4 59.2 144.8 59 153.2 58.7 161.5 58.5 169.9 58.1 178.2 57.8 186.6 57.5 194.9 57.1 203.2 56.7 211.6 56.3 219.9 55.8 228.3 55.4 236.7 54.9 245 54.4 253.3 53.9 261.7 53.3 270 52.8 278.4 52.2 286.8 51.7 295.1 51.1 303.5 50.5 311.8 49.9 320.1 49.2 328.5 48.6 336.9 48 345.2 47.3 353.6 46.7 361.9 46 370.2 45.4 378.6 44.7 386.9 44 395.3 43.3 403.6 42.7 412 42 red
line 78 46 78 75
hatch 78 46 71 46 71 75 78 75
text 81 50 "A" left bold navy size=7.6
text 415 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

Measure x from the fixed end A, where dy/dx = 0 and y = 0.

EI d^{2}y/dx^{2} = −W(L − x)

EI dy/dx = −W(Lx − x^{2}/2) + C_{1}, with C_{1} = 0

EI y = −W(Lx^{2}/2 − x^{3}/6) + C_{2}, with C_{2} = 0

At the free end x = L:

**Slope = WL^{2}/(2EI)** and **deflection = WL^{3}/(3EI)**, downwards

**(b) UDL of w per unit length**

:::fig Cantilever with a UDL
type: draw
size: 460 94
poly 78 62 412 62 412 73 78 73 thin fill=blue
arrow 78 73 78 62 thin
arrow 93.2 73 93.2 62 thin
arrow 108.4 73 108.4 62 thin
arrow 123.5 73 123.5 62 thin
arrow 138.7 73 138.7 62 thin
arrow 153.9 73 153.9 62 thin
arrow 169.1 73 169.1 62 thin
arrow 184.3 73 184.3 62 thin
arrow 199.5 73 199.5 62 thin
arrow 214.6 73 214.6 62 thin
arrow 229.8 73 229.8 62 thin
arrow 245 73 245 62 thin
arrow 260.2 73 260.2 62 thin
arrow 275.4 73 275.4 62 thin
arrow 290.5 73 290.5 62 thin
arrow 305.7 73 305.7 62 thin
arrow 320.9 73 320.9 62 thin
arrow 336.1 73 336.1 62 thin
arrow 351.3 73 351.3 62 thin
arrow 366.5 73 366.5 62 thin
arrow 381.6 73 381.6 62 thin
arrow 396.8 73 396.8 62 thin
arrow 412 73 412 62 thin
text 245 77 "w per unit length" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 60 94.7 59.9 103 59.8 111.4 59.7 119.8 59.5 128.1 59.3 136.4 59 144.8 58.7 153.2 58.4 161.5 58.1 169.9 57.7 178.2 57.4 186.6 57 194.9 56.5 203.2 56.1 211.6 55.6 219.9 55.1 228.3 54.7 236.7 54.1 245 53.6 253.3 53.1 261.7 52.6 270 52 278.4 51.4 286.8 50.9 295.1 50.3 303.5 49.7 311.8 49.2 320.1 48.6 328.5 48 336.9 47.4 345.2 46.8 353.6 46.2 361.9 45.6 370.2 45 378.6 44.4 386.9 43.8 395.3 43.2 403.6 42.6 412 42 red
line 78 46 78 75
hatch 78 46 71 46 71 75 78 75
text 81 50 "A" left bold navy size=7.6
text 415 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

EI d^{2}y/dx^{2} = −w(L − x)^{2}/2

EI dy/dx = w(L − x)^{3}/6 + C_{1}. At x = 0 the slope is zero, so C_{1} = −wL^{3}/6.

EI y = −w(L − x)^{4}/24 − wL^{3}x/6 + C_{2}. At x = 0, y = 0, so C_{2} = wL^{4}/24.

At the free end x = L: EI dy/dx = −wL^{3}/6 and EI y = −wL^{4}/6 + wL^{4}/24 = −wL^{4}/8

**Slope = wL^{3}/(6EI)** and **deflection = wL^{4}/(8EI)**, downwards

**Problem**

By superposition, the effects of the two loads are added.

Slope = 10 × 2^{2}/(2 × 8000) + 4 × 2^{3}/(6 × 8000) = 0.002500 + 0.000667 = **0.00317 radian**

Deflection = 10 × 2^{3}/(3 × 8000) + 4 × 2^{4}/(8 × 8000) = 0.003333 + 0.001 = 0.004333 m = **4.33 mm downwards**

## Macaulay's Method :: A simply supported beam AB of span 6 m carries point loads of 30 kN at 2 m and 60 kN at 4 m from A. Using Macaulay's method find the deflection under each load, and the position and value of the maximum deflection. Take E = 200 GPa and I = 80 × 10⁶ mm⁴. [10 marks]

:::fig Loaded beam and its deflected shape
type: draw
size: 460 94
arrow 189.3 90 189.3 62 red
text 189.3 93 "30 kN" center size=7.2
arrow 300.7 90 300.7 62 red
text 300.7 93 "60 kN" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 85 58.9 91.9 57.7 98.9 56.6 105.8 55.5 112.8 54.4 119.8 53.4 126.7 52.3 133.7 51.3 140.6 50.3 147.6 49.4 154.5 48.5 161.5 47.6 168.5 46.8 175.4 46.1 182.4 45.4 189.3 44.7 196.3 44.1 203.2 43.6 210.2 43.2 217.2 42.8 224.1 42.5 231.1 42.3 238 42.1 245 42 252 42 258.9 42.1 265.9 42.2 272.8 42.4 279.8 42.7 286.8 43 293.7 43.5 300.7 44 307.6 44.6 314.6 45.3 321.5 46.1 328.5 46.9 335.5 47.8 342.4 48.7 349.4 49.7 356.3 50.7 363.3 51.8 370.2 52.9 377.2 54 384.2 55.2 391.1 56.4 398.1 57.6 405 58.8 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 192.3 50 "C" left bold navy size=7.6
text 303.7 50 "D" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 189.3 16 "2 m"
dim 189.3 16 300.7 16 "2 m"
dim 300.7 16 412 16 "2 m"
:::

**Reactions**

Moments about B: R_{A} × 6 = 30 × 4 + 60 × 2 = 240, so **R_{A} = 40 kN** and R_{B} = **50 kN**

EI = 200 × 10^{6} kN/m² × 80 × 10^{−6} m⁴ = **16 000 kN·m²**

**Macaulay's equation**

Take the section in the last part DB, at x from A. A term in ⟨ ⟩ is left out when it is negative, and it is integrated as a whole.

EI d^{2}y/dx^{2} = 40x − 30⟨x − 2⟩ − 60⟨x − 4⟩

EI dy/dx = 20x^{2} + C_{1} − 15⟨x − 2⟩^{2} − 30⟨x − 4⟩^{2}

EI y = (20/3)x^{3} + C_{1}x + C_{2} − 5⟨x − 2⟩^{3} − 10⟨x − 4⟩^{3}

**Constants**

- y = 0 at x = 0: both ⟨ ⟩ terms are left out, so C_{2} = 0
- y = 0 at x = 6: 1440 + 6C_{1} − 5 × 64 − 10 × 8 = 0, so 6C_{1} = −1040 and **C_{1} = −173.33**

**Deflection under the loads**

At C (x = 2): EI y = 53.33 − 346.67 = −293.33, so y = −293.33/16 000 = −0.01833 m = **18.33 mm downwards**

At D (x = 4): EI y = 426.67 − 693.33 − 5 × 8 = −306.67, so y = **19.17 mm downwards**

**Maximum deflection**

The slope is zero at the maximum. Assume that it lies between C and D:

20x^{2} − 173.33 − 15(x − 2)^{2} = 0

5x^{2} + 60x − 233.33 = 0, so x = [−60 + √(3600 + 4666.67)]/10 = **3.092 m from A**

This is between 2 m and 4 m, so the assumption is right.

EI y = (20/3)(3.092)^{3} − 173.33 × 3.092 − 5(1.092)^{3} = 197.09 − 535.96 − 6.51 = −345.38

**y_{max} = 345.38/16 000 = 0.02159 m = 21.59 mm downwards**

@q BME301 5.5
@q BME301 5.6
@q BME301 5.7

# Module 5: Compound Stresses, Thin and Thick Cylinders

@q BME301 2.1
@q BME301 2.2
@q BME301 2.3
@q BME301 2.4
@q BME301 2.5
@q BME301 2.6
@q BME301 2.7
