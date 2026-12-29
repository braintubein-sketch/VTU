---
code: BCV301
subject: Strength of Materials
scheme: VTU 2022 Scheme
module: 4
title: Deflection of Beams, Columns and Struts
syllabus: Definitions of slope, deflection and curvature, sign conventions, derivation of the moment-curvature equation, double integration method and Macaulay's method for point loads, UDL, UVL and couple. Columns and struts: short and long columns, Euler's theory, assumptions, derivation of Euler's buckling load for different end conditions, limitations of Euler's theory, Rankine-Gordon's formula. (Texts: B. C. Punmia, Strength of Materials; R. K. Bansal, A Textbook of Strength of Materials; B. S. Basavarajaiah and P. Mahadevappa, Strength of Materials)
---

# 4.1 Slope, Deflection and Curvature

A loaded beam bends. The bent axis is called the **elastic curve**.

- **Deflection y:** the vertical movement of a point of the axis.
- **Slope dy/dx:** the angle (in radian) between the tangent to the elastic curve and the original axis.
- **Curvature 1/R:** the rate of change of the slope along the beam.

**Why it matters:** a beam can be strong enough and still bend too much. Large deflections crack the plaster and the floor finish, and doors and windows jam. So codes limit the deflection, for example to span/300 for ordinary steel floor beams and span/360 if they carry brittle finishes.

**Sign convention:** x is positive to the right and y is positive upwards. Sagging moments are positive. So a downward deflection comes out negative.

# 4.2 Moment-Curvature Equation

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

**Boundary conditions**

| Support | Deflection | Slope |
|---|---|---|
| Fixed end | y = 0 | dy/dx = 0 |
| Pin or roller | y = 0 | not zero |
| Middle of a symmetrical beam | greatest | dy/dx = 0 |
| Free end | not zero | not zero |

# 4.3 Double Integration Method

## 4.3.1 Simply supported beams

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

## 4.3.2 Simply supported beam with a uniformly varying load

:::fig Uniformly varying load and the deflected shape
type: draw
size: 460 94
poly 78 62 412 62 412 86 78 62 thin fill=blue
arrow 182.4 69.5 182.4 62 thin
arrow 203.2 71 203.2 62 thin
arrow 224.1 72.5 224.1 62 thin
arrow 245 74 245 62 thin
arrow 265.9 75.5 265.9 62 thin
arrow 286.8 77 286.8 62 thin
arrow 307.6 78.5 307.6 62 thin
arrow 328.5 80 328.5 62 thin
arrow 349.4 81.5 349.4 62 thin
arrow 370.2 83 370.2 62 thin
arrow 391.1 84.5 391.1 62 thin
text 417 78 "w" left size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 58.7 94.7 57.3 103 56 111.4 54.7 119.8 53.4 128.1 52.2 136.4 51 144.8 49.9 153.2 48.8 161.5 47.8 169.9 46.8 178.2 45.9 186.6 45.1 194.9 44.4 203.2 43.7 211.6 43.2 219.9 42.8 228.3 42.4 236.7 42.2 245 42 253.3 42 261.7 42.1 270 42.3 278.4 42.6 286.8 43 295.1 43.5 303.5 44.1 311.8 44.9 320.1 45.7 328.5 46.6 336.9 47.7 345.2 48.8 353.6 50 361.9 51.3 370.2 52.6 378.6 54 386.9 55.5 395.3 57 403.6 58.5 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

The load grows from zero at A to w at B. From Module 2, R_{A} = wL/6 and M = wLx/6 − wx^{3}/(6L).

EI dy/dx = wLx^{2}/12 − wx^{4}/(24L) + C_{1}

EI y = wLx^{3}/36 − wx^{5}/(120L) + C_{1}x + C_{2}

y = 0 at x = 0 gives C_{2} = 0. y = 0 at x = L gives C_{1} = −wL^{3}/36 + wL^{3}/120 = −7wL^{3}/360.

**Slope at A = −7wL^{3}/(360EI)** and **slope at B = +wL^{3}/(45EI)**

The slope is zero at x = 0.519L. The maximum deflection there is **0.00652 wL^{4}/(EI)**, downwards.

## 4.3.3 Cantilevers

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

**(c) UVL from zero at the free end to w at the fixed end**

:::fig Cantilever with a UVL and its deflected shape
type: draw
size: 460 94
poly 78 62 412 62 412 62 78 86 thin fill=blue
arrow 98.9 84.5 98.9 62 thin
arrow 119.8 83 119.8 62 thin
arrow 140.6 81.5 140.6 62 thin
arrow 161.5 80 161.5 62 thin
arrow 182.4 78.5 182.4 62 thin
arrow 203.2 77 203.2 62 thin
arrow 224.1 75.5 224.1 62 thin
arrow 245 74 245 62 thin
arrow 265.9 72.5 265.9 62 thin
arrow 286.8 71 286.8 62 thin
arrow 307.6 69.5 307.6 62 thin
text 73 78 "w" right size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 86.3 60 94.7 59.9 103 59.8 111.4 59.6 119.8 59.4 128.1 59.1 136.4 58.8 144.8 58.5 153.2 58.2 161.5 57.8 169.9 57.4 178.2 57 186.6 56.6 194.9 56.1 203.2 55.6 211.6 55.2 219.9 54.7 228.3 54.1 236.7 53.6 245 53.1 253.3 52.6 261.7 52 270 51.5 278.4 51 286.8 50.4 295.1 49.9 303.5 49.3 311.8 48.7 320.1 48.2 328.5 47.6 336.9 47.1 345.2 46.5 353.6 45.9 361.9 45.4 370.2 44.8 378.6 44.2 386.9 43.7 395.3 43.1 403.6 42.6 412 42 red
line 78 46 78 75
hatch 78 46 71 46 71 75 78 75
text 81 50 "A" left bold navy size=7.6
text 415 50 "B" left bold navy size=7.6
dim 78 16 412 16 "L"
:::

Now measure x from the free end B. The moment is M = −wx^{3}/(6L).

EI dy/dx = −wx^{4}/(24L) + C_{1}. The slope is zero at the fixed end x = L, so C_{1} = wL^{3}/24.

EI y = −wx^{5}/(120L) + wL^{3}x/24 + C_{2}. y = 0 at x = L, so C_{2} = wL^{4}/120 − wL^{4}/24 = −wL^{4}/30.

At the free end x = 0: **slope = wL^{3}/(24EI)** and **deflection = wL^{4}/(30EI)**, downwards

:::note Example 1 (cantilever with two loads)
A cantilever 2 m long carries a UDL of 4 kN/m and a load of 10 kN at the free end. EI = 8000 kN·m^{2}. Find the slope and the deflection at the free end.
Slope = WL^{2}/(2EI) + wL^{3}/(6EI) = 0.002500 + 0.000667 = **0.00317 rad**.
Deflection = WL^{3}/(3EI) + wL^{4}/(8EI) = 3.333 + 1.000 = **4.33 mm**, downwards.
:::

# 4.4 Macaulay's Method

With several loads the bending moment has a different expression in each part of the beam, and double integration needs two constants for every part. **Macaulay's method** uses one equation for the whole beam.

**Rules**

1. Take the section in the last part of the beam, near the right end, and write M for it.
2. Write each term as W⟨x − a⟩. A bracket is left out when it is negative.
3. Integrate the bracket as a whole: ∫⟨x − a⟩ dx = ⟨x − a⟩^{2}/2. Do not open it.
4. A UDL must run to the right end of the beam. If it stops earlier, extend it to the end and add an equal upward UDL on the extra part.
5. A couple M_{0} at x = a is written as M_{0}⟨x − a⟩^{0}. It becomes M_{0}⟨x − a⟩ and then M_{0}⟨x − a⟩^{2}/2.
6. Only two constants of integration are needed. Find them from the supports.

### Example 2: Macaulay's Method

**Question.** A simply supported beam AB of span 6 m carries point loads of 30 kN at 2 m and 60 kN at 4 m from A. Using Macaulay's method find the deflection under each load, and the position and value of the maximum deflection. Take E = 200 GPa and I = 80 × 10⁶ mm⁴.

**Solution.**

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


### Example 3: UDL on half of the span

**Question.** A simply supported beam AB of span 6 m carries a UDL of 10 kN/m on the right half only. Find the deflection at mid-span and the maximum deflection. EI = 10 000 kN·m^{2}.

:::fig UDL on the right half and the deflected shape
type: draw
size: 460 94
poly 245 62 412 62 412 73 245 73 thin fill=blue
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
text 328.5 77 "10 kN/m" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 85 59 91.9 57.9 98.9 56.9 105.8 55.9 112.8 54.9 119.8 53.9 126.7 52.9 133.7 51.9 140.6 51 147.6 50.1 154.5 49.2 161.5 48.4 168.5 47.6 175.4 46.8 182.4 46.1 189.3 45.5 196.3 44.8 203.2 44.3 210.2 43.8 217.2 43.3 224.1 42.9 231.1 42.6 238 42.3 245 42.1 252 42 258.9 42 265.9 42 272.8 42.2 279.8 42.4 286.8 42.7 293.7 43.1 300.7 43.5 307.6 44.1 314.6 44.7 321.5 45.4 328.5 46.2 335.5 47 342.4 47.9 349.4 48.9 356.3 50 363.3 51.1 370.2 52.3 377.2 53.5 384.2 54.7 391.1 56 398.1 57.3 405 58.7 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 248 50 "C" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 245 16 "3 m"
dim 245 16 412 16 "3 m"
:::

**Solution.** Moments about B: R_{A} × 6 = 10 × 3 × 1.5 = 45, so **R_{A} = 7.5 kN**

EI d^{2}y/dx^{2} = 7.5x − 5⟨x − 3⟩^{2}

EI dy/dx = 3.75x^{2} + C_{1} − (5/3)⟨x − 3⟩^{3}

EI y = 1.25x^{3} + C_{1}x + C_{2} − (5/12)⟨x − 3⟩^{4}

y = 0 at x = 0: C_{2} = 0. y = 0 at x = 6: 270 + 6C_{1} − 33.75 = 0, so **C_{1} = −39.375**

**At mid-span** (x = 3): EI y = 33.75 − 118.125 = −84.375, so y = **8.44 mm downwards**

**Maximum:** 3.75x^{2} − 39.375 − (5/3)(x − 3)^{3} = 0 gives x = 3.241 m by trial. There EI y = −85.06 and **y_{max} = 8.51 mm downwards**

### Example 4: Beam with a couple

**Question.** A simply supported beam AB of span 6 m carries a clockwise couple of 24 kN·m at C, 2 m from A. Find the slope at A and the maximum deflection. EI = 10 000 kN·m^{2}.

:::fig Couple at C and the deflected shape
type: draw
size: 460 94
arc 189.3 60 11 20 250 red
arrow 198.3 67 200.8 59 red
text 189.3 75 "24 kN·m" center size=7.2
line 78 60 412 60 navy
line 78 61.4 412 61.4 navy
pline 78 60 85 59.4 91.9 58.8 98.9 58.2 105.8 57.6 112.8 56.9 119.8 56.3 126.7 55.6 133.7 54.8 140.6 54.1 147.6 53.3 154.5 52.4 161.5 51.5 168.5 50.5 175.4 49.5 182.4 48.4 189.3 47.3 196.3 46.1 203.2 45.2 210.2 44.3 217.2 43.6 224.1 43.1 231.1 42.6 238 42.3 245 42.1 252 42 258.9 42 265.9 42.1 272.8 42.3 279.8 42.6 286.8 43 293.7 43.5 300.7 44.1 307.6 44.7 314.6 45.4 321.5 46.2 328.5 47 335.5 47.9 342.4 48.8 349.4 49.8 356.3 50.8 363.3 51.9 370.2 53 377.2 54.1 384.2 55.3 391.1 56.4 398.1 57.6 405 58.8 412 60 red
poly 78 60 72 51 84 51 thin fill=cream
poly 412 60 406 51 418 51 thin fill=cream
circle 409 49 1.8
circle 415 49 1.8
text 87 50 "A" left bold navy size=7.6
text 192.3 50 "C" left bold navy size=7.6
text 421 50 "B" left bold navy size=7.6
dim 78 16 189.3 16 "2 m"
dim 189.3 16 412 16 "4 m"
:::

**Solution.** R_{B} = 24/6 = 4 kN upwards and R_{A} = 4 kN downwards.

EI d^{2}y/dx^{2} = −4x + 24⟨x − 2⟩^{0}

EI dy/dx = −2x^{2} + C_{1} + 24⟨x − 2⟩

EI y = −(2/3)x^{3} + C_{1}x + C_{2} + 12⟨x − 2⟩^{2}

y = 0 at x = 0: C_{2} = 0. y = 0 at x = 6: −144 + 6C_{1} + 192 = 0, so **C_{1} = −8**

**Slope at A** = −8/10 000 = **−0.0008 rad**

**Maximum:** in CB the slope is −2x^{2} − 8 + 24(x − 2) = 0, so x^{2} − 12x + 28 = 0 and x = 6 − √8 = 3.172 m

EI y = −21.27 − 25.37 + 16.47 = −30.17, so **y_{max} = 3.02 mm downwards**

# 4.5 Standard Results for Slope and Deflection

| Beam and load | Maximum slope | Maximum deflection |
|---|---|---|
| Cantilever, W at the free end | WL²/(2EI) | WL³/(3EI) |
| Cantilever, UDL w | wL³/(6EI) | wL⁴/(8EI) |
| Cantilever, UVL (w at the fixed end) | wL³/(24EI) | wL⁴/(30EI) |
| Cantilever, couple M at the free end | ML/(EI) | ML²/(2EI) |
| Simply supported, W at mid-span | WL²/(16EI) | WL³/(48EI) |
| Simply supported, UDL w | wL³/(24EI) | 5wL⁴/(384EI) |
| Simply supported, UVL (0 to w) | wL³/(45EI) | 0.00652wL⁴/(EI) |

:::note Example 5 (choosing the section for stiffness)
A steel beam of 6 m simply supported span carries a UDL of 12 kN/m. The deflection must not exceed span/300. Find the least I. E = 200 GPa.
Allowed deflection = 6000/300 = 20 mm. w = 12 N/mm.
5wL^{4}/(384EI) = 20, so I = 5 × 12 × 6000^{4}/(384 × 200 000 × 20) = **50.6 × 10^{6} mm^{4}**.
:::

# 4.6 Columns and Struts

A **column** is a vertical member that carries an axial compressive load. A **strut** is any member in compression, for example in a truss or a machine.

| Point | Short column | Long column |
|---|---|---|
| Failure | Crushing | Buckling (sudden sideways bending) |
| Slenderness ratio (mild steel) | Small, below about 80 | Large, above about 80 |
| Load at failure | σ_{c}A | Euler's load π²EI/L_{e}² |
| Depends on | Strength σ_{c} of the material | Stiffness E and the least I |

- **Radius of gyration:** k = √(I/A). The least value is used.
- **Slenderness ratio:** λ = L_{e}/k.
- **Effective length L_{e}:** the length of an equal column with hinged ends that has the same crippling load.
- **Crippling (critical, buckling) load:** the load at which a long column just begins to buckle.

:::fig Buckled shapes and effective lengths for the four end conditions
type: draw
size: 460 173.6
line 60 40.6 60 136.6 hidden
pline 60.0 40.6 61.3 43 62.5 45.4 63.7 47.8 64.9 50.2 66.1 52.6 67.3 55 68.4 57.4 69.4 59.8 70.4 62.2 71.3 64.6 72.2 67 72.9 69.4 73.6 71.8 74.3 74.2 74.8 76.6 75.2 79 75.6 81.4 75.8 83.8 76.0 86.2 76.0 88.6 76.0 91 75.8 93.4 75.6 95.8 75.2 98.2 74.8 100.6 74.3 103 73.6 105.4 72.9 107.8 72.2 110.2 71.3 112.6 70.4 115 69.4 117.4 68.4 119.8 67.3 122.2 66.1 124.6 64.9 127 63.7 129.4 62.5 131.8 61.3 134.2 60.0 136.6 thick
circle 60 38.1 2.5 thin fill=white
line 50 35.6 70 35.6 navy
hatch 50 35.6 70 35.6 70 30.6 50 30.6
circle 60 139.1 2.5 thin fill=white
arrow 60 166.6 60 142.6 red
text 65 155 "P" left size=7.2
text 60 18 "Both ends hinged" center bold size=7.2
text 60 7 "L_{e} = L" center size=7.2
line 170 40.6 170 136.6 hidden
pline 170.0 40.6 170.0 43 170.1 45.4 170.1 47.8 170.3 50.2 170.4 52.6 170.6 55 170.8 57.4 171.0 59.8 171.3 62.2 171.6 64.6 171.9 67 172.3 69.4 172.7 71.8 173.1 74.2 173.5 76.6 174.0 79 174.5 81.4 175.0 83.8 175.5 86.2 176.1 88.6 176.7 91 177.3 93.4 177.9 95.8 178.6 98.2 179.2 100.6 179.9 103 180.6 105.4 181.4 107.8 182.1 110.2 182.8 112.6 183.6 115 184.4 117.4 185.2 119.8 185.9 122.2 186.7 124.6 187.5 127 188.4 129.4 189.2 131.8 190.0 134.2 190.8 136.6 thick
line 158 40.6 182 40.6 navy
hatch 158 40.6 182 40.6 182 34.6 158 34.6
arrow 190.8 161.6 190.8 137.6 red
text 195.8 150 "P" left size=7.2
text 170 18 "Fixed and free" center bold size=7.2
text 170 7 "L_{e} = 2L" center size=7.2
line 290 40.6 290 136.6 hidden
pline 290.0 40.6 290.1 43 290.4 45.4 291.0 47.8 291.7 50.2 292.6 52.6 293.6 55 294.8 57.4 296.1 59.8 297.4 62.2 298.8 64.6 300.2 67 301.5 69.4 302.8 71.8 304.0 74.2 305.0 76.6 305.9 79 306.6 81.4 307.2 83.8 307.5 86.2 307.6 88.6 307.5 91 307.2 93.4 306.6 95.8 305.9 98.2 305.0 100.6 304.0 103 302.8 105.4 301.5 107.8 300.2 110.2 298.8 112.6 297.4 115 296.1 117.4 294.8 119.8 293.6 122.2 292.6 124.6 291.7 127 291.0 129.4 290.4 131.8 290.1 134.2 290.0 136.6 thick
line 278 40.6 302 40.6 navy
hatch 278 40.6 302 40.6 302 34.6 278 34.6
line 278 136.6 302 136.6 navy
hatch 278 136.6 302 136.6 302 142.6 278 142.6
arrow 290 167.6 290 143.6 red
text 295 156 "P" left size=7.2
text 290 18 "Both ends fixed" center bold size=7.2
text 290 7 "L_{e} = L/2" center size=7.2
line 400 40.6 400 136.6 hidden
pline 400.0 40.6 400.1 43 400.2 45.4 400.5 47.8 401.0 50.2 401.5 52.6 402.1 55 402.7 57.4 403.5 59.8 404.3 62.2 405.1 64.6 406.0 67 406.9 69.4 407.8 71.8 408.7 74.2 409.5 76.6 410.3 79 411.1 81.4 411.8 83.8 412.4 86.2 412.9 88.6 413.3 91 413.6 93.4 413.8 95.8 413.9 98.2 413.8 100.6 413.6 103 413.3 105.4 412.9 107.8 412.3 110.2 411.6 112.6 410.8 115 409.9 117.4 408.9 119.8 407.8 122.2 406.7 124.6 405.4 127 404.1 129.4 402.8 131.8 401.4 134.2 400.0 136.6 thick
line 388 40.6 412 40.6 navy
hatch 388 40.6 412 40.6 412 34.6 388 34.6
circle 400 139.1 2.5 thin fill=white
arrow 400 166.6 400 142.6 red
text 405 155 "P" left size=7.2
text 400 18 "Fixed and hinged" center bold size=7.2
text 400 7 "L_{e} = L/√2" center size=7.2
:::

# 4.7 Euler's Theory of Long Columns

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

## 4.7.1 One end fixed and the other end free

Let the free end move sideways by a. At a height x from the fixed end the deflection is y and the moment is P(a − y).

EI d^{2}y/dx^{2} = P(a − y). Put k^{2} = P/(EI). The solution with y = 0 and dy/dx = 0 at x = 0 is

y = a(1 − cos kx)

At x = L, y = a, so cos kL = 0 and kL = π/2. Hence **P = π^{2}EI/(4L^{2})**

## 4.7.2 Both ends fixed

Each fixed end gives a moment M_{0}. EI d^{2}y/dx^{2} = M_{0} − Py. With y = 0 and dy/dx = 0 at x = 0:

y = (M_{0}/P)(1 − cos kx)

At x = L, y = 0, so cos kL = 1 and kL = 2π. Hence **P = 4π^{2}EI/L^{2}**

## 4.7.3 One end fixed and the other end hinged

The hinge must give a horizontal force H. EI d^{2}y/dx^{2} = H(L − x) − Py. The solution is

y = C_{1} cos kx + C_{2} sin kx + (H/P)(L − x)

y = 0 at x = 0 gives C_{1} = −HL/P. dy/dx = 0 at x = 0 gives C_{2} = H/(Pk).

y = 0 at x = L gives **tan kL = kL**. The smallest root is kL = 4.493, so P = 20.2EI/L^{2}, which is taken as **P = 2π^{2}EI/L^{2}**

:::note Example 6 (timber column)
A timber column 150 mm × 100 mm is 3 m long and hinged at both ends. Find the safe load by Euler's formula with a factor of safety of 5. E = 12 GPa.
Least I = 150 × 100^{3}/12 = 12.5 × 10^{6} mm^{4}.
P = π^{2} × 12 000 × 12.5 × 10^{6}/3000^{2} = 164 493 N = 164.5 kN.
Safe load = 164.5/5 = **32.9 kN**.
:::

:::note Example 7 (steel strut)
A solid steel strut of 40 mm diameter is 1.5 m long, fixed at one end and hinged at the other. Find the crippling load. E = 200 GPa.
I = π × 40^{4}/64 = 125 664 mm^{4}, k = d/4 = 10 mm, L_{e} = 1500/√2 = 1060.7 mm, λ = 106 (a long column).
P = π^{2} × 200 000 × 125 664/1060.7^{2} = 220 490 N = **220.5 kN**.
:::

# 4.8 Limitations of Euler's Formula and Rankine's Formula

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

**Rankine's constants**

| Material | σ_{c} (N/mm²) | a |
|---|---|---|
| Mild steel | 320 | 1/7500 |
| Wrought iron | 250 | 1/9000 |
| Cast iron | 550 | 1/1600 |
| Timber | 35 to 50 | 1/750 |

The formula is also called the **Rankine-Gordon formula**.

### Example 8: Column Problem by Euler and Rankine

**Question.** A hollow cast iron column has an external diameter of 200 mm and an internal diameter of 150 mm. It is 4.5 m long and fixed at both ends. Find the crippling load by Euler's and by Rankine's formula and say which one should be used. Hence find the safe load with a factor of safety of 4. Take E = 100 GPa, σ_{c} = 550 N/mm² and a = 1/1600.

**Solution.**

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

### Example 9: Design of a strut by Rankine's formula

**Question.** A solid round mild steel strut is 3 m long and hinged at both ends. It must carry a safe load of 200 kN with a factor of safety of 3. Find the diameter. σ_{c} = 320 N/mm^{2} and a = 1/7500.

**Solution.** Crippling load P = 3 × 200 = 600 kN

A = πd^{2}/4 and k = d/4, so λ^{2} = (4L_{e}/d)^{2} = 16 × 3000^{2}/d^{2}

aλ^{2} = 16 × 9 × 10^{6}/(7500d^{2}) = 19 200/d^{2}

600 000 = 320 × (πd^{2}/4)/(1 + 19 200/d^{2})

d^{4} = 2387.3(d^{2} + 19 200), so d^{4} − 2387.3d^{2} − 45.84 × 10^{6} = 0

d^{2} = [2387.3 + √(2387.3^{2} + 4 × 45.84 × 10^{6})]/2 = 8068

**d = 89.8 mm, say 90 mm**

:::note Common mistakes in this module
Mixing units. With kN and m use EI in kN·m^{2}: 1 GPa × 10^{6} mm^{4} = 1 kN·m^{2}.
Opening a Macaulay bracket before the integration.
Keeping a negative bracket when a boundary condition is used.
Taking the maximum deflection under the heaviest load. It is where the slope is zero.
Using the condition dy/dx = 0 at a hinged support. The slope is not zero there.
Using the larger I of a rectangular column. A column buckles about its weakest axis.
Using the actual length in place of the effective length.
Using Euler's formula for a short column. Check the slenderness ratio first.
Dividing the load by the factor of safety twice.
:::

# 4.9 Practice (with answers)

:::panel
1. **A cantilever of 3 m carries 5 kN at the free end. EI = 9000 kN·m^{2}. Find the deflection.** 5 × 27/27 000 = 5 mm.
2. **A simply supported beam of 4 m span carries 30 kN at mid-span. EI = 8000 kN·m^{2}. Find the deflection.** 30 × 64/384 000 = 5 mm.
3. **The span of a beam with a UDL is doubled. How does the deflection change?** 16 times.
4. **Write the relation between the deflection and the bending moment.** EI d^{2}y/dx^{2} = M.
5. **A column of 4 m length is fixed at both ends. Find its effective length.** 2 m.
6. **Find k of a solid round bar of 60 mm diameter.** d/4 = 15 mm.
7. **A strut has L_{e} = 2 m and k = 20 mm. Find λ.** 100.
8. **One end of a hinged column is made fixed and the other free. How does the load change?** It falls to one quarter.
9. **What is the crippling load?** The load at which a long column begins to buckle.
:::

# Quick Revision

:::panel
- EI d^{2}y/dx^{2} = M, EI d^{3}y/dx^{3} = V, 1/R = M/(EI).
- Integrate once for the slope and twice for the deflection. Find C_{1} and C_{2} from the supports.
- Macaulay: one equation for the whole beam, brackets ⟨ ⟩ left out when negative and integrated as a whole.
- Cantilever: WL^{3}/(3EI) and wL^{4}/(8EI). Simply supported: WL^{3}/(48EI) and 5wL^{4}/(384EI).
- Euler: P = π^{2}EI/L_{e}^{2}, with the least I.
- L_{e} = L (hinged-hinged), 2L (fixed-free), L/2 (fixed-fixed), L/√2 (fixed-hinged).
- λ = L_{e}/k and k = √(I/A). Euler is valid only for λ ≥ π√(E/σ_{c}), about 80 for mild steel.
- Rankine: P = σ_{c}A/(1 + aλ^{2}). It holds for short, medium and long columns.
:::

# 4.10 Important Exam Questions

:::panel
1. Derive the moment-curvature equation EI d^{2}y/dx^{2} = M.
2. Derive the slope and the deflection of a simply supported beam with a point load at mid-span and with a UDL.
3. Derive the slope and the deflection of a cantilever with a point load at the free end, a UDL and a UVL.
4. Explain Macaulay's method. Find the deflection under the loads and the maximum deflection of a beam with two point loads.
5. Find the maximum deflection of a simply supported beam with a UDL on a part of the span.
6. Find the slope and the deflection of a simply supported beam with a couple.
7. Distinguish between short and long columns. Define slenderness ratio, effective length and crippling load.
8. State the assumptions of Euler's theory and derive the crippling load of a column with both ends hinged.
9. Derive Euler's load for a column with one end fixed and the other free, and with both ends fixed.
10. Explain the limitations of Euler's formula with a graph.
11. Derive Rankine's formula and explain why it holds for all columns.
12. Find the crippling load of a hollow cast iron column by Euler's and Rankine's formulas.
:::
