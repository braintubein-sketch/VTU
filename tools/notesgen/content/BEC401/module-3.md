---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 3
title: Poisson's and Laplace's Equations, Steady Magnetic Field
syllabus: Derivation of Poisson's and Laplace's equations, examples of the solution of Laplace's equation, numerical problems. Steady magnetic field: Biot-Savart law, Ampere's circuital law, curl, Stokes' theorem, magnetic flux and magnetic flux density. (Text: W. H. Hayt and J. A. Buck, Engineering Electromagnetics)
---

# 3.1 Poisson's and Laplace's Equations

In most practical problems the charges are not known. What is known is the potential of the conductors, for example 0 V and 100 V on two plates. Poisson's and Laplace's equations give the potential between them directly.

**Derivation**

Start from the point form of Gauss's law: ∇·**D** = ρ_{v}

**D** = ε**E**, so ∇·(ε**E**) = ρ_{v}

The electric field is the negative gradient of the potential: **E** = −∇V. So

∇·(−ε∇V) = ρ_{v}

For a homogeneous medium ε is constant:

**∇²V = −ρ_{v}/ε**

This is **Poisson's equation**. The operator ∇² (del squared) is the Laplacian.

In a region with no volume charge, ρ_{v} = 0:

**∇²V = 0**

This is **Laplace's equation**. It holds for every electrostatic field in a charge-free region.

**In the three coordinate systems**

- Rectangular: ∂²V/∂x² + ∂²V/∂y² + ∂²V/∂z² = 0
- Cylindrical: (1/ρ) ∂/∂ρ(ρ ∂V/∂ρ) + (1/ρ²) ∂²V/∂φ² + ∂²V/∂z² = 0
- Spherical: (1/r²) ∂/∂r(r² ∂V/∂r) + [1/(r² sin θ)] ∂/∂θ(sin θ ∂V/∂θ) + [1/(r² sin²θ)] ∂²V/∂φ² = 0

**Use:** the potential is found from the boundary values on the conductors. Then **E** = −∇V, **D** = ε**E**, the surface charge ρ_{s} = D_{N}, Q = ∫ρ_{s}dS and C = Q/V. The solution that fits the boundary conditions is the only one (uniqueness theorem).

**Steps to solve a problem**

1. See on which one coordinate V depends and write Laplace's equation with that term only.
2. Integrate twice. This gives two constants A and B.
3. Find A and B from the two boundary potentials.
4. Find **E** = −∇V, then **D** = ε**E**, ρ_{s} = D_{N} on a conductor, Q = ρ_{s}S and C = Q/V_{0}.

:::note Example 1 (Checking Laplace's equation)
**Question.** Do these potentials satisfy Laplace's equation: (a) V = 2x² − 3y² + z², (b) V = 5ρ² cos 2φ, (c) V = x²y?

**Solution.** (a) ∇²V = 4 − 6 + 2 = **0. Yes.**

(b) (1/ρ) ∂(ρ × 10ρ cos 2φ)/∂ρ = 20 cos 2φ and (1/ρ²) × (−20ρ² cos 2φ) = −20 cos 2φ. The sum is **0. Yes.**

(c) ∇²V = 2y, which is not zero. **No.** There must be a charge density ρ_{v} = −2yε in the region, from Poisson's equation.
:::

# 3.2 Solutions of Laplace's Equation

## 3.2.1 Parallel plates

:::fig Parallel plate capacitor
type: draw
size: 460 88.4
poly 130 7 310 7 310 14 130 14 thin fill=grey
poly 130 67 310 67 310 74 130 74 thin fill=grey
arrow 146 66 146 16 thin
arrow 168 66 168 16 thin
arrow 274 66 274 16 thin
arrow 296 66 296 16 thin
text 104 7.4 "V = 0" right size=7.4
text 104 68.4 "V = V0" right size=7.4
dim 322 14 322 67 "d"
text 222 76.4 "plate area S" center size=7.4
text 220 38.4 "E, permittivity ε" center bold size=7.4
arrow 112 10 112 47 navy
text 112 52.4 "z" center italic size=7.6
:::

The plates are at z = 0 and z = d. The plate at z = 0 is at 0 V and the plate at z = d is at V_{0}. The potential changes only with z.

**Solution of Laplace's equation**

d²V/dz² = 0

Integrate twice: dV/dz = A and V = Az + B

**Boundary conditions**

- V = 0 at z = 0: B = 0
- V = V_{0} at z = d: A = V_{0}/d

**V = V_{0}z/d**

**Capacitance**

**E** = −∇V = −(V_{0}/d) **a**_{z}

**D** = ε**E** = −(εV_{0}/d) **a**_{z}

At the lower plate the outward normal is **a**_{z}, so ρ_{s} = D_{N} = −εV_{0}/d; the upper plate has +εV_{0}/d.

Q = ρ_{s}S = εV_{0}S/d

**C = Q/V_{0} = εS/d**

The capacitance depends only on the size, the gap and the dielectric, not on the voltage.

### Example 2: Parallel plate capacitor

**Question.** A parallel plate capacitor has plates of 100 cm², 2 mm apart, with ε_{r} = 4 and 200 V across them. Find C, E and the charge.

**Solution.**

S = 100 × 10^{−4} = 0.01 m², d = 0.002 m, ε = 4 × 8.854 × 10^{−12} F/m

C = 4 × 8.854 × 10^{−12} × 0.01/0.002 = **177.1 pF**

E = V_{0}/d = 200/0.002 = **100 kV/m**

ρ_{s} = εE = 3.54 μC/m²

Q = CV = 177.1 × 10^{−12} × 200 = **35.4 nC**

## 3.2.2 Coaxial cylinders and concentric spheres

:::fig Coaxial cylinders and concentric spheres (cross sections)
type: draw
size: 460 119.6
circle 140 67.6 46 thin fill=grey
circle 140 67.6 40 thin fill=white
circle 140 67.6 14 thin fill=pink
arrow 140 67.6 152 74.6 navy
text 146 59 "a" center bold size=7.4
arrow 140 67.6 112 95.6 navy
text 120 91 "b" left bold size=7.4
text 140 7 "coaxial cylinders, length L" center bold size=7.2
text 160 43 "ε" center bold size=7.6
circle 320 67.6 46 thin fill=grey
circle 320 67.6 40 thin fill=white
circle 320 67.6 16 thin fill=blue
arrow 320 67.6 334 75.6 navy
text 326 58 "a" center bold size=7.4
arrow 320 67.6 292 95.6 navy
text 300 91 "b" left bold size=7.4
text 320 7 "concentric spheres" center bold size=7.2
text 340 43 "ε" center bold size=7.6
text 220 95 "inner at V0" center size=7
text 220 85 "outer at 0" center size=7
:::

**(a) Coaxial cylinders**

V depends only on ρ, so (1/ρ) d/dρ(ρ dV/dρ) = 0

Integrate: ρ dV/dρ = A, then V = A ln ρ + B

Boundary conditions:

- V = 0 at ρ = b: B = −A ln b, so V = A ln(ρ/b)
- V = V_{0} at ρ = a: A = V_{0}/ln(a/b) = −V_{0}/ln(b/a)

**V = V_{0} ln(b/ρ)/ln(b/a)**

E_{ρ} = −dV/dρ = V_{0}/[ρ ln(b/a)]

At the inner conductor ρ_{s} = εE at ρ = a, so ρ_{s} = εV_{0}/[a ln(b/a)]

Q = ρ_{s} × 2πaL = 2πεLV_{0}/ln(b/a)

**C = 2πεL/ln(b/a)**

**(b) Concentric spheres**

V depends only on r, so (1/r²) d/dr(r² dV/dr) = 0

Integrate: r² dV/dr = A, then V = −A/r + B

Boundary conditions:

- V = 0 at r = b: B = A/b
- V = V_{0} at r = a: V_{0} = −A(1/a − 1/b), so A = −V_{0}/(1/a − 1/b)

**V = V_{0}(1/r − 1/b)/(1/a − 1/b)**

E_{r} = −dV/dr = V_{0}/[r²(1/a − 1/b)]

Q = εE_{r} × 4πr² = 4πεV_{0}/(1/a − 1/b)

**C = 4πε/(1/a − 1/b)**

For an isolated sphere b → ∞ and C = 4πεa.

:::note Example 3 (Coaxial cable)
**Question.** A coaxial cable has a = 1 mm, b = 4 mm and ε_{r} = 2.25. Find the capacitance per metre and the greatest field when 100 V is applied.

**Solution.** C/L = 2πε/ln(b/a) = 2π × 8.854 × 10^{−12} × 2.25/ln 4 = **90.3 pF/m**

The field is greatest at the inner conductor: E = V_{0}/[a ln(b/a)] = 100/(0.001 × 1.3863) = **72.1 kV/m**
:::

:::note Example 4 (Concentric spheres)
**Question.** Two concentric spheres have radii 5 cm (at 100 V) and 10 cm (at 0 V) with air between. Find V at r = 8 cm, E at the inner sphere and C.

**Solution.** 1/a − 1/b = 20 − 10 = 10 m^{−1}

V = 100(1/r − 10)/10 = 10/r − 100. At r = 0.08 m, V = 125 − 100 = **25 V**

E_{r} = −dV/dr = 10/r². At r = 0.05 m, E = **4000 V/m**

C = 4πε_{0}/(1/a − 1/b) = 4π × 8.854 × 10^{−12}/10 = **11.1 pF**
:::

## 3.2.3 Two planes at an angle

:::fig Two conducting planes at an angle
type: draw
size: 460 123.6
line 90 19.6 300 19.6 navy thick
line 94 21.6 282 117.6 navy thick
text 306 18 "φ = 0, V = 0" left bold size=7.4
text 288 109 "φ = α, V = V_{0}" left bold size=7.4
pline 150.0 19.6 150.0 21 149.9 22.4 149.8 23.8 149.7 25.3 149.6 26.7 149.4 28.1 149.2 29.5 148.9 30.9 148.7 32.2 148.3 33.6 148.0 35 147.6 36.4 147.2 37.7 146.8 39.1 146.3 40.4 145.8 41.7 145.2 43 144.7 44.3 144.1 45.6 143.4 46.9 red
pline 200.0 19.6 200.0 22.2 199.9 24.8 199.7 27.4 199.5 30 199.2 32.5 198.9 35.1 198.5 37.7 198.0 40.2 197.5 42.8 197.0 45.3 196.3 47.8 195.6 50.3 194.9 52.8 194.1 55.3 193.2 57.7 192.3 60.2 191.3 62.6 190.2 64.9 189.1 67.3 188.0 69.6 red
pline 250.0 19.6 250.0 23.4 249.8 27.1 249.6 30.9 249.3 34.7 248.9 38.4 248.4 42.2 247.8 45.9 247.2 49.6 246.4 53.3 245.6 57 244.6 60.7 243.6 64.3 242.5 67.9 241.3 71.5 240.1 75.1 238.7 78.6 237.3 82.1 235.8 85.5 234.2 89 232.5 92.3 red
arrow 250 25.6 250.4 20.6 red
arrow 200 24.6 200.4 20.6 red
arrow 150 23.6 150.2 20.6 red
text 206 43 "E" left bold size=7.6
text 76 7 "gap at the z axis" center size=7
dot 90 19.6
:::

Two conducting planes meet along the z axis with a small insulating gap. The plane φ = 0 is at 0 V and the plane φ = α is at V_{0}. The potential changes only with φ:

(1/ρ²) d²V/dφ² = 0, so V = Aφ + B

V = 0 at φ = 0 gives B = 0, and V = V_{0} at φ = α gives A = V_{0}/α.

**V = V_{0}φ/α** and **E = −∇V = −[V_{0}/(αρ)] a_{φ}**

The equipotential surfaces are planes through the z axis. The field lines are arcs of circles, and the field is strong near the edge where ρ is small.

:::note Example 5 (Inclined planes)
**Question.** The planes φ = 0 and φ = 30° are at 0 V and 100 V. Find V at φ = 12° and E at ρ = 0.2 m.

**Solution.** V = 100 × 12/30 = **40 V**. With α = π/6 = 0.5236 rad, E = 100/(0.5236 × 0.2) = **955 V/m**, along −**a**_{φ}.
:::

## 3.2.4 Parallel plates with a volume charge (Poisson's equation)

The plates x = 0 (0 V) and x = d (V_{0}) have a uniform charge ρ_{0} between them. Poisson's equation is d²V/dx² = −ρ_{0}/ε. Integrating twice,

V = −ρ_{0}x²/(2ε) + Ax + B

B = 0 and A = V_{0}/d + ρ_{0}d/(2ε), so

**V = V_{0}x/d + (ρ_{0}/2ε)(xd − x²)**

The first term is the ordinary capacitor and the second is the effect of the charge. When ρ_{0} = 0 the result of Laplace's equation comes back.

# 3.3 Biot–Savart Law

**Statement:** the magnetic field intensity dH produced at a point P by a differential current element I dL is proportional to the product of the current, the length and the sine of the angle between the element and the line to P, and is inversely proportional to the square of the distance. Its direction is normal to the plane containing the element and the line, by the right-hand rule.

**dH = I dL × a_{R}/(4πR²)** and **H = ∮ I dL × a_{R}/(4πR²)** A/m

For a surface current use **K** dS, and for a volume current **J** dv, in place of I d**L**.

:::fig Infinite straight filament on the z axis
type: draw
size: 460 139
line 160 7 160 133 navy thick
arrow 160 107 160 129 red
text 152 124.4 "I" center bold size=7.6
line 160 47 300 47 thin
poly 157 83 163 83 163 91 157 91 thin fill=pink
text 150 84.4 "I dL = I dz az" right size=7.4
arrow 160 87 288 48 navy
text 228 72.4 "R12" center bold size=7.6
dot 290 47
text 292 54.4 "P" left bold size=7.6
text 225 36.4 "ρ" center bold size=7.6
dim 150 47 150 83 "z"
circle 306 47 5 thin
line 302.5 43.5 309.5 50.5 thin
line 302.5 50.5 309.5 43.5 thin
text 316 44.4 "dH into the page" left size=7.4
:::

**Infinite straight filament**

The filament is on the z axis. Take P in the plane z = 0 at the distance ρ. For the element at z,

**R**_{12} = ρ **a**_{ρ} − z **a**_{z}, R = √(ρ² + z²), d**L** = dz **a**_{z}

d**L** × **R**_{12} = dz **a**_{z} × (ρ **a**_{ρ} − z **a**_{z}) = ρ dz **a**_{φ}

d**H** = Iρ dz **a**_{φ}/[4π(ρ² + z²)^{3/2}]

**H** = (Iρ/4π) **a**_{φ} ∫_{−∞}^{∞} dz/(ρ² + z²)^{3/2} = (Iρ/4π) × [z/(ρ²√(ρ² + z²))]_{−∞}^{∞} **a**_{φ} = (Iρ/4π)(2/ρ²) **a**_{φ}

**H = [I/(2πρ)] a_{φ}**

The lines of H are circles around the filament and H falls as 1/ρ.

**Filament of finite length**

If the ends of the filament make the angles α_{1} and α_{2} at P, measured from the normal,

**H = [I/(4πρ)](sin α_{2} − sin α_{1}) a_{φ}**

### Example 6: Square loop

**Question.** Find **H** at the centre of a square loop of side 2 m carrying 5 A.

**Solution.**

The centre of the square is at ρ = 1 m from each side, with α_{2} = 45° and α_{1} = −45°.

H for one side = [5/(4π × 1)] × (0.7071 + 0.7071) = 0.5627 A/m

All four sides give fields in the same direction (normal to the loop):

**H = 4 × 0.5627 = 2.25 A/m**

:::note Example 7 (Filament of finite length)
**Question.** A filament on the z axis from z = 0 to z = 4 m carries 6 A along +**a**_{z}. Find **H** at P(3, 0, 0) m.

**Solution.** ρ = 3 m. The lower end is level with P, so α_{1} = 0. For the upper end sin α_{2} = 4/√(3² + 4²) = 0.8.

H = [6/(4π × 3)](0.8 − 0) = 0.127 A/m. At P the direction **a**_{φ} is **a**_{y}, so **H = 0.127a_{y} A/m**.
:::

## 3.3.1 Field on the axis of a circular loop

:::fig Circular loop and the field on its axis
type: draw
size: 460 135.6
pline 262.0 33.6 261.7 35.2 260.6 36.7 259.0 38.2 256.6 39.7 253.7 41.1 250.2 42.4 246.1 43.6 241.5 44.7 236.4 45.7 231.0 46.6 225.2 47.3 219.2 47.9 212.9 48.3 206.5 48.5 200.0 48.6 193.5 48.5 187.1 48.3 180.8 47.9 174.8 47.3 169.0 46.6 163.6 45.7 158.5 44.7 153.9 43.6 149.8 42.4 146.3 41.1 143.4 39.7 141.0 38.2 139.4 36.7 138.3 35.2 138.0 33.6 138.3 32 139.4 30.5 141.0 29 143.4 27.5 146.3 26.1 149.8 24.8 153.9 23.6 158.5 22.5 163.6 21.5 169.0 20.6 174.8 19.9 180.8 19.3 187.1 18.9 193.5 18.7 200.0 18.6 206.5 18.7 212.9 18.9 219.2 19.3 225.2 19.9 231.0 20.6 236.4 21.5 241.5 22.5 246.1 23.6 250.2 24.8 253.7 26.1 256.6 27.5 259.0 29 260.6 30.5 261.7 32 262.0 33.6 red thick
arrow 196 18.6 206 18.6 red
text 200 7 "I" center bold size=7.6
line 200 23.6 200 129.6 center
dot 200 97.6
text 208 92 "P" left bold size=7.6
line 200 33.6 262 33.6 cons
text 232 37 "a" center bold size=7.6
arrow 262 33.6 202 96.1 thin
text 240 65 "R" left bold size=7.6
text 268 31 "I dL" left bold size=7.6
arrow 200 97.6 226 122.6 navy
text 230 120 "dH" left bold size=7.6
arrow 200 97.6 200 127.6 navy
text 194 119 "dH_{z}" right bold size=7.6
dim 126 33.6 126 97.6 "z"
:::

A loop of radius a in the plane z = 0 carries a current I. Take P on the axis at the height z. The element d**L** = a dφ **a**_{φ} is at right angles to **R**, and R = √(a² + z²). So

dH = Ia dφ/(4πR²)

The parts normal to the axis cancel in opposite pairs. The part along the axis is dH_{z} = dH × (a/R). Integrating over φ from 0 to 2π,

**H = [Ia²/(2(a² + z²)^{3/2})] a_{z}**

At the centre of the loop z = 0, so **H = I/(2a)**. For N turns multiply by N.

:::note Example 8 (Circular loop)
**Question.** A loop of radius 5 cm carries 10 A. Find H at its centre and on the axis 12 cm from the centre.

**Solution.** Centre: H = 10/(2 × 0.05) = **100 A/m**

Axis: a² + z² = 0.0025 + 0.0144 = 0.0169 = 0.13², so H = 10 × 0.0025/(2 × 0.13³) = **5.69 A/m**
:::

# 3.4 Ampere's Circuital Law

**Statement:** the line integral of **H** around any closed path is equal to the direct current enclosed by that path.

**∮ H·dL = I_{enclosed}**

The path should be chosen so that **H** is either tangential and constant, or normal to it.

**Coaxial cable**

The inner conductor carries +I and the outer conductor −I, each spread uniformly. By symmetry **H** has only the component H_{φ}, which depends on ρ. Take a circular path of radius ρ, so that ∮**H**·d**L** = 2πρH_{φ}.

:::fig Coaxial cable: cross section, and H against the radius
type: draw
size: 460 123
circle 120 63 54 thin fill=grey
circle 120 63 41 thin fill=white
circle 120 63 16 thin fill=pink
text 120 60.4 "I" center bold size=7.6
text 120 10.4 "−I" center bold size=7.2
arrow 120 63 134 71 navy
text 136 74.4 "a" left bold size=7.2
arrow 120 63 85 84 navy
text 98 82.4 "b" center bold size=7.2
arrow 120 63 70 42.7 navy
text 92 44.4 "c" center bold size=7.2
circle 120 63 28 hidden
text 146 44.4 "path" left size=6.4
arrow 230 17 408 17 navy
arrow 230 17 230 109 navy
pline 230.0 17 231.7 20 233.4 23 235.1 26 236.8 29 238.5 32 240.2 35 241.9 38 243.6 41 245.3 44 247.0 47 248.7 50 250.4 53 252.1 56 253.8 59 255.5 62 257.2 65 258.9 68 260.6 71 262.3 74 264.0 77 265.7 80 267.4 83 269.1 86 270.8 89 272.5 92 274.2 89.1 275.9 86.4 277.6 84 279.3 81.7 281.0 79.5 282.7 77.5 284.4 75.6 286.1 73.8 287.8 72.1 289.5 70.6 291.2 69.1 292.9 67.7 294.6 66.3 296.3 65.1 298.0 63.9 299.7 62.7 301.4 61.6 303.1 60.6 304.8 59.6 306.5 58.7 308.2 57.8 309.9 56.9 311.6 56.1 313.3 55.3 315.0 54.5 316.7 53.8 318.4 53.1 320.1 52.4 321.8 51.7 323.5 51.1 325.2 50.5 326.9 49.9 328.6 49.3 330.3 48.8 332.0 48.2 333.7 47.7 335.4 47.2 337.1 46.8 338.8 46.3 340.5 45.8 342.2 44.2 343.9 42.5 345.6 40.9 347.3 39.3 349.0 37.8 350.7 36.2 352.4 34.7 354.1 33.2 355.8 31.8 357.5 30.3 359.2 28.9 360.9 27.5 362.6 26.1 364.3 24.8 366.0 23.4 367.7 22.1 369.4 20.8 371.1 19.5 372.8 18.3 374.5 17 376.2 17 377.9 17 379.6 17 381.3 17 383.0 17 384.7 17 386.4 17 388.1 17 389.8 17 391.5 17 393.2 17 394.9 17 396.6 17 398.3 17 400.0 17 navy thick
pline 272.5 17 272.5 92 hidden
pline 340.5 17 340.5 45.8 hidden
dot 272.5 92
text 278.5 93.4 "I/2πa" left bold size=7.5
text 272.5 8.4 "a" center size=7
text 340.5 8.4 "b" center size=7
text 374.5 8.4 "c" center size=7
text 406 7 "ρ" right size=7.4
text 235 104 "H" left size=7.4
:::

**Region 1: inside the inner conductor (ρ < a)**

Current enclosed = I × πρ²/(πa²) = Iρ²/a²

2πρH_{φ} = Iρ²/a², so **H_{φ} = Iρ/(2πa²)**

**Region 2: between the conductors (a < ρ < b)**

Current enclosed = I, so **H_{φ} = I/(2πρ)**

**Region 3: inside the outer conductor (b < ρ < c)**

Current enclosed = I − I(ρ² − b²)/(c² − b²) = I(c² − ρ²)/(c² − b²)

**H_{φ} = [I/(2πρ)] × (c² − ρ²)/(c² − b²)**

**Region 4: outside the cable (ρ > c)**

Current enclosed = I − I = 0, so **H_{φ} = 0**. The cable has no external magnetic field; this is **shielding**.

**Example:** I = 10 A, a = 2 mm, b = 6 mm, c = 8 mm

- ρ = 1 mm: H = 10 × 0.001/(2π × 4 × 10^{−6}) = 397.9 A/m
- ρ = 5 mm: H = 10/(2π × 0.005) = 318.3 A/m
- ρ = 7 mm: H = [10/(2π × 0.007)] × (64 − 49)/(64 − 36) = 121.8 A/m

## 3.4.1 Infinite sheet of current, solenoid and toroid

:::fig Current sheet, solenoid and toroid
type: draw
size: 460 117.3
circle 30 63.6 3.2 thin fill=white
line 27.8 61.4 32.2 65.8 thin
line 27.8 65.8 32.2 61.4 thin
circle 42 63.6 3.2 thin fill=white
line 39.8 61.4 44.2 65.8 thin
line 39.8 65.8 44.2 61.4 thin
circle 54 63.6 3.2 thin fill=white
line 51.8 61.4 56.2 65.8 thin
line 51.8 65.8 56.2 61.4 thin
circle 66 63.6 3.2 thin fill=white
line 63.8 61.4 68.2 65.8 thin
line 63.8 65.8 68.2 61.4 thin
circle 78 63.6 3.2 thin fill=white
line 75.8 61.4 80.2 65.8 thin
line 75.8 65.8 80.2 61.4 thin
circle 90 63.6 3.2 thin fill=white
line 87.8 61.4 92.2 65.8 thin
line 87.8 65.8 92.2 61.4 thin
circle 102 63.6 3.2 thin fill=white
line 99.8 61.4 104.2 65.8 thin
line 99.8 65.8 104.2 61.4 thin
circle 114 63.6 3.2 thin fill=white
line 111.8 61.4 116.2 65.8 thin
line 111.8 65.8 116.2 61.4 thin
circle 126 63.6 3.2 thin fill=white
line 123.8 61.4 128.2 65.8 thin
line 123.8 65.8 128.2 61.4 thin
pline 52.0 35.6 106.0 35.6 106.0 91.6 52.0 91.6 52.0 35.6 hidden
arrow 60 91.6 98 91.6 red
arrow 98 35.6 60 35.6 red
text 79 97 "H" center bold size=7.6
text 79 23 "H" center bold size=7.6
text 78 7 "Sheet: H = K/2" center bold size=7.4
circle 180 89.6 3.2 thin fill=white
dot 180 89.6
circle 192 89.6 3.2 thin fill=white
dot 192 89.6
circle 204 89.6 3.2 thin fill=white
dot 204 89.6
circle 216 89.6 3.2 thin fill=white
dot 216 89.6
circle 228 89.6 3.2 thin fill=white
dot 228 89.6
circle 240 89.6 3.2 thin fill=white
dot 240 89.6
circle 252 89.6 3.2 thin fill=white
dot 252 89.6
circle 264 89.6 3.2 thin fill=white
dot 264 89.6
circle 276 89.6 3.2 thin fill=white
dot 276 89.6
circle 180 43.6 3.2 thin fill=white
line 177.8 41.4 182.2 45.8 thin
line 177.8 45.8 182.2 41.4 thin
circle 192 43.6 3.2 thin fill=white
line 189.8 41.4 194.2 45.8 thin
line 189.8 45.8 194.2 41.4 thin
circle 204 43.6 3.2 thin fill=white
line 201.8 41.4 206.2 45.8 thin
line 201.8 45.8 206.2 41.4 thin
circle 216 43.6 3.2 thin fill=white
line 213.8 41.4 218.2 45.8 thin
line 213.8 45.8 218.2 41.4 thin
circle 228 43.6 3.2 thin fill=white
line 225.8 41.4 230.2 45.8 thin
line 225.8 45.8 230.2 41.4 thin
circle 240 43.6 3.2 thin fill=white
line 237.8 41.4 242.2 45.8 thin
line 237.8 45.8 242.2 41.4 thin
circle 252 43.6 3.2 thin fill=white
line 249.8 41.4 254.2 45.8 thin
line 249.8 45.8 254.2 41.4 thin
circle 264 43.6 3.2 thin fill=white
line 261.8 41.4 266.2 45.8 thin
line 261.8 45.8 266.2 41.4 thin
circle 276 43.6 3.2 thin fill=white
line 273.8 41.4 278.2 45.8 thin
line 273.8 45.8 278.2 41.4 thin
arrow 190 66.6 268 66.6 red
text 228 71 "H = NI/d" center bold size=7.4
dim 176 29.6 280 29.6 "d"
text 228 7 "Long solenoid" center bold size=7.4
circle 378 65.6 44 thin fill=cream
circle 378 65.6 24 thin fill=white
circle 378 65.6 34 hidden
line 400 65.6 423.7 71.1 navy
line 398.9 72.4 419.7 84.9 navy
line 395.8 78.5 411.7 96.9 navy
line 390.9 83.4 400.4 105.8 navy
line 384.8 86.5 386.9 110.7 navy
line 378 87.6 372.5 111.3 navy
line 371.2 86.5 358.7 107.3 navy
line 365.1 83.4 346.7 99.3 navy
line 360.2 78.5 337.8 88 navy
line 357.1 72.4 332.9 74.5 navy
line 356 65.6 332.3 60.1 navy
line 357.1 58.8 336.3 46.3 navy
line 360.2 52.7 344.3 34.3 navy
line 365.1 47.8 355.6 25.4 navy
line 371.2 44.7 369.1 20.5 navy
line 378 43.6 383.5 19.9 navy
line 384.8 44.7 397.3 23.9 navy
line 390.9 47.8 409.3 31.9 navy
line 395.8 52.7 418.2 43.2 navy
line 398.9 58.8 423.1 56.7 navy
text 378 63 "path ρ" center size=7
text 378 7 "Toroid: H = NI/2πρ" center bold size=7.4
:::

**Infinite sheet.** A sheet in the plane z = 0 carries a surface current **K** = K_{y}**a**_{y} A/m. By symmetry H has only an x component, with opposite directions above and below. For a rectangular path of width L that cuts the sheet,

H L + H L = K_{y}L, so H = K_{y}/2

In vector form **H = ½ K × a_{N}**, where **a**_{N} is the normal pointing away from the sheet. The field does not depend on the distance.

**Long solenoid.** With N turns in the length d, take a rectangular path with one side of length l inside and the other outside, where the field is almost zero. It encloses Nl/d turns. So Hl = (Nl/d)I and **H = NI/d** inside.

**Toroid.** Take a circular path of radius ρ inside the core. It links all the N turns, so 2πρH = NI and **H = NI/(2πρ)**. Outside the toroid H = 0.

:::note Example 9 (Sheets, solenoid and toroid)
**Question.** Find H for (a) the space between a sheet **K** = 10**a**_{x} A/m at z = 0 and a sheet **K** = −10**a**_{x} A/m at z = 4 m, (b) a solenoid of 500 turns, 25 cm long, with 3 A, (c) a toroid of 200 turns and mean radius 10 cm with 2 A.

**Solution.** (a) Lower sheet: ½ × 10**a**_{x} × **a**_{z} = −5**a**_{y}. Upper sheet: ½ × (−10**a**_{x}) × (−**a**_{z}) = −5**a**_{y}. Between the sheets **H = −10a_{y} A/m**. Outside, the two fields cancel and H = 0.

(b) H = NI/d = 500 × 3/0.25 = **6000 A/m**, and B = μ_{0}H = 7.54 mT

(c) H = 200 × 2/(2π × 0.1) = **636.6 A/m**
:::

# 3.5 Curl and Stokes' Theorem

**Curl**

The curl of a vector is a vector. Its component in any direction is the limit of the closed line integral of the vector around a small path in the plane normal to that direction, divided by the area enclosed:

(curl **H**)_{N} = lim_{ΔS→0} [∮**H**·d**L**/ΔS_{N}]

:::fig Small closed path of sides Δy and Δz
type: draw
size: 460 92
poly 150 18.6 260 18.6 260 72.6 150 72.6 thin fill=cream
arrow 180 18.6 226 18.6 red
arrow 260 34.6 260 58.6 red
arrow 230 72.6 184 72.6 red
arrow 150 58.6 150 34.6 red
dot 205 45.6
text 210 47 "P" left bold size=7.6
text 205 7 "Hy − (∂Hy/∂z)Δz/2" center size=7
text 205 80 "Hy + (∂Hy/∂z)Δz/2" center size=7
text 268 44 "Hz + (∂Hz/∂y)Δy/2" left size=7
text 142 44 "Hz − (∂Hz/∂y)Δy/2" right size=7
:::

Take the small path of sides Δy and Δz normal to x. The line integral around it is

[H_{y} − (∂H_{y}/∂z)(Δz/2)]Δy + [H_{z} + (∂H_{z}/∂y)(Δy/2)]Δz − [H_{y} + (∂H_{y}/∂z)(Δz/2)]Δy − [H_{z} − (∂H_{z}/∂y)(Δy/2)]Δz

= (∂H_{z}/∂y − ∂H_{y}/∂z) ΔyΔz

By Ampere's law this is equal to the current J_{x}ΔyΔz. So ∂H_{z}/∂y − ∂H_{y}/∂z = J_{x}, and in the same way for the y and z components. Together

**∇×H = J**

This is the **point form of Ampere's circuital law** (Maxwell's equation for steady fields). For the static electric field ∇×**E** = 0.

**Stokes' theorem**

The line integral of a vector around a closed path is equal to the integral of the normal component of its curl over any open surface bounded by the path.

**∮_{C} H·dL = ∫_{S} (∇×H)·dS**

:::fig Open surface S divided into small areas, with its boundary C
type: draw
size: 460 103.1
poly 274 45.7 277.1 51 278 56.1 276.2 60.7 271.5 65 264 68.7 254.4 72.1 243.5 75 232 77.6 220.7 79.8 209.9 81.6 199.7 83 190 84 180.3 84.4 170.1 84.2 159.3 83.3 148 81.6 136.5 79.1 125.6 75.9 116 71.9 108.5 67.3 103.8 62.2 102 56.8 102.9 51.2 106 45.7 110.5 40.4 115.7 35.3 121 30.7 126 26.4 130.7 22.7 135.6 19.3 141.2 16.4 148 13.8 156.4 11.6 166.4 9.8 177.8 8.4 190 7.4 202.2 7 213.6 7.2 223.6 8.1 232 9.8 238.8 12.3 244.4 15.5 249.3 19.5 254 24.1 259 29.2 264.3 34.6 269.5 40.2 navy fill=blue
line 150 15.7 150 73.7 cons
line 180 7.7 180 81.7 cons
line 210 9.7 210 79.7 cons
line 236 15.7 236 73.7 cons
line 120 31.7 258 31.7 cons
line 112 53.7 268 53.7 cons
arc 195 42.7 7 20 320 red
arc 223 42.7 6 20 320 red
arrow 268 57.7 262 69.7 red
text 284 63.1 "boundary C" left size=7.4
arrow 165 43.7 165 81.7 navy
text 162 91.1 "dS" left bold size=7.4
:::

**Proof:** divide the surface S into small areas ΔS. For each one, from the definition of curl, ∮**H**·d**L** = (∇×**H**)·Δ**S**. Add for all the areas. Each inner side is covered twice in opposite directions, so its contributions cancel. Only the outer boundary C is left, which proves the theorem.

In cylindrical coordinates the z component of the curl is (1/ρ) ∂(ρH_{φ})/∂ρ − (1/ρ) ∂H_{ρ}/∂φ. It is the part needed for currents along the z axis.

### Example 10: Stokes' theorem for a rectangle

**Question.** Verify Stokes' theorem for **H** = −y² **a**_{x} + x² **a**_{y} over the rectangle 0 ≤ x ≤ 2, 0 ≤ y ≤ 3 in the plane z = 0.

**Solution.**

Right side: ∇×**H** = (∂H_{y}/∂x − ∂H_{x}/∂y)**a**_{z} = (2x + 2y)**a**_{z}

∫∫(2x + 2y) dx dy = [x²]_{0}^{2} × 3 + [y²]_{0}^{3} × 2 = 12 + 18 = **30**

Left side (anticlockwise):

- y = 0, x from 0 to 2: ∫−y² dx = 0
- x = 2, y from 0 to 3: ∫x² dy = 4 × 3 = 12
- y = 3, x from 2 to 0: ∫−9 dx = +18
- x = 0, y from 3 to 0: 0

Sum = 12 + 18 = **30**. Both sides are equal.

:::note Example 11 (Current density from H)
**Question.** (a) Find **J** at (1, 2, 3) if **H** = yz **a**_{x} + x²z **a**_{y} + xy² **a**_{z} A/m. (b) If **H** = 5ρ² **a**_{φ} A/m, find **J** and the current through the circle ρ = 2 m.

**Solution.** (a) **J** = ∇×**H** = (2xy − x²)**a**_{x} + (y − y²)**a**_{y} + (2xz − z)**a**_{z}

At (1, 2, 3): **J = 3a_{x} − 2a_{y} + 3a_{z} A/m²**

(b) J_{z} = (1/ρ) d(5ρ³)/dρ = **15ρ A/m²**

I = ∫_{0}^{2} 15ρ × 2πρ dρ = 10π × 2³ = **251.3 A**

Check by Ampere's law: I = 2πρH = 2π × 2 × 20 = 80π = 251.3 A.
:::

# 3.6 Magnetic Flux and Flux Density

**Magnetic flux density B** is related to the field intensity by

**B = μH**, and in free space **B = μ_{0}H**

Its unit is weber per square metre or tesla (T). μ_{0} = 4π × 10^{−7} H/m is the permeability of free space. For a medium μ = μ_{0}μ_{r}.

**Magnetic flux Φ** is the total flux through a surface:

**Φ = ∫_{S} B·dS** weber

**Gauss's law for the magnetic field**

Magnetic flux lines are closed loops. They have no beginning or end, because a single magnetic pole does not exist. So as many lines leave a closed surface as enter it:

**∮_{S} B·dS = 0**

Using the divergence theorem ∫(∇·**B**) dv = 0 for any volume, so

**∇·B = 0**

This is one of Maxwell's four equations. The magnetic field is solenoidal.

**Flux between the conductors of a coaxial line**

:::fig Flux between the conductors of a coaxial line
type: draw
size: 460 111
poly 90 51 350 51 350 61 90 61 thin fill=pink
poly 90 99 350 99 350 105 90 105 thin fill=grey
poly 90 7 350 7 350 13 90 13 thin fill=grey
poly 150 61 280 61 280 99 150 99 thin fill=blue
text 215 87.4 "B passes through the area d(b − a)" center size=7
arrow 300 56 340 56 red
text 296 53.4 "I" right bold size=7.4
dim 150 68 280 68 "d"
dim 366 56 366 99 "b"
text 70 53.4 "radius a" right size=7
:::

Between the conductors H_{φ} = I/(2πρ), so **B** = [μ_{0}I/(2πρ)] **a**_{φ}

The flux crosses the radial plane from ρ = a to ρ = b over the length d: d**S** = dρ dz **a**_{φ}

Φ = ∫_{0}^{d}∫_{a}^{b} [μ_{0}I/(2πρ)] dρ dz

**Φ = [μ_{0}Id/(2π)] ln(b/a)**

### Example 12: Flux in a coaxial line

**Question.** Find the flux between the conductors of an air coaxial line 10 m long with a = 1 mm and b = 5 mm when it carries 20 A.

**Solution.**

Φ = (4π × 10^{−7} × 20 × 10/2π) × ln 5 = 4 × 10^{−5} × 1.6094

**Φ = 64.4 μWb**

The inductance per metre follows from this: L = Φ/(Id) = (μ_{0}/2π) ln(b/a) = 0.322 μH/m.

:::note Example 13 (Flux through a loop near a wire)
**Question.** (a) A long straight wire carries 20 A. A rectangular loop 30 cm long lies in the same plane, with its long sides parallel to the wire at 5 cm and 15 cm. Find the flux through it. (b) Find c so that **B** = 2x **a**_{x} + 3y **a**_{y} + cz **a**_{z} can be a magnetic field.

**Solution.** (a) B = μ_{0}I/(2πρ) is normal to the loop.

Φ = (μ_{0}IL/2π) ln(15/5) = 2 × 10^{−7} × 20 × 0.3 × 1.0986 = **1.32 μWb**

(b) ∇·**B** must be zero: 2 + 3 + c = 0, so **c = −5**
:::

:::note Common mistakes in this module
- Leaving out the ρ or r² inside the derivative in Laplace's equation for cylinders and spheres.
- Forgetting the minus sign in **E** = −∇V.
- Using the total current for a path inside a conductor. Only the current inside the path counts.
- Using H = I/(2πρ) for a short wire. It is only for a very long one; use the sines of the end angles for a finite length.
- Going round the path in the wrong direction. The thumb of the right hand shows the current and the fingers show the path.
:::

# 3.7 Practice (with answers)

:::panel
1. Does V = 3x² − 3z² satisfy Laplace's equation? **Answer:** yes, 6 − 6 = 0
2. Find the capacitance of plates of 50 cm², 1 mm apart, in air. **Answer:** 44.3 pF
3. Find the capacitance per metre of an air coaxial line with b/a = e (2.718). **Answer:** 55.6 pF/m
4. Find H at 10 cm from a long wire carrying 25 A. **Answer:** 39.8 A/m
5. A loop of radius 10 cm has 50 turns and carries 2 A. Find H at the centre. **Answer:** 500 A/m
6. Find H on each side of a sheet with K = 30 A/m. **Answer:** 15 A/m
7. Find the flux density in air where H = 1000 A/m. **Answer:** 1.257 mT
:::

# Quick Revision

:::panel
- Poisson: ∇²V = −ρ_{v}/ε. Laplace: ∇²V = 0 in a charge-free region.
- Parallel plates: V linear, C = εS/d. Coaxial: C = 2πεL/ln(b/a). Spheres: C = 4πε/(1/a − 1/b).
- Biot–Savart: d**H** = I d**L** × **a**_{R}/(4πR²).
- Long wire I/(2πρ); loop centre I/(2a); solenoid NI/d; toroid NI/(2πρ); sheet K/2.
- Ampere: ∮**H**·d**L** = I enclosed; point form ∇×**H** = **J**.
- Stokes: ∮**H**·d**L** = ∫(∇×**H**)·d**S**.
- **B** = μ**H**, Φ = ∫**B**·d**S**, ∇·**B** = 0.
:::

# 3.8 Important Exam Questions

:::panel
1. Derive Poisson's and Laplace's equations and write Laplace's equation in the three coordinate systems.
2. Using Laplace's equation derive the capacitance of a parallel plate capacitor.
3. Using Laplace's equation find the potential and the capacitance of a coaxial cable and of concentric spheres.
4. State the Biot–Savart law and find **H** due to an infinitely long straight filament.
5. State Ampere's circuital law and find **H** in all the regions of a coaxial cable.
6. Explain curl. State and prove Stokes' theorem.
7. Define magnetic flux density and show that ∇·**B** = 0.
:::
