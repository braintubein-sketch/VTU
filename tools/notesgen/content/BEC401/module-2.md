---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 2
title: Gauss's Law, Divergence, Work and Current
syllabus: Gauss's law, application of Gauss's law to point charge, line charge, surface charge and volume charge, point (differential) form of Gauss's law, divergence, Maxwell's first equation (electrostatics), vector operator del and divergence theorem, numerical problems. Energy expended or work done in moving a point charge in an electric field, the line integral. Current and current density, continuity of current. (Text: W. H. Hayt and J. A. Buck, Engineering Electromagnetics)
---

# 2.1 Gauss's Law

Faraday put a charged sphere inside a larger earthed sphere. He found that the charge induced on the outer sphere was equal and opposite to the charge on the inner one, whatever the dielectric between them. So something passes from the inner to the outer sphere and does not depend on the medium. This is the **electric flux**, and Gauss's law is the general form of this result.

**Statement:** the electric flux passing through any closed surface is equal to the total charge enclosed by that surface.

**ψ = ∮_{S} D·dS = Q_{enclosed}**

:::fig Charge Q inside a closed surface
type: draw
size: 460 137
poly 270 68.6 272.6 74.8 273.4 80.6 271.8 85.9 267.9 90.8 261.7 95.1 253.7 98.9 244.6 102.3 235 105.3 225.6 107.8 216.6 109.9 208.1 111.5 200 112.6 191.9 113.1 183.4 112.9 174.4 111.8 165 109.9 155.4 107.1 146.3 103.3 138.3 98.7 132.1 93.4 128.2 87.6 126.6 81.4 127.4 75 130 68.6 133.8 62.4 138.1 56.6 142.5 51.3 146.7 46.4 150.6 42.1 154.7 38.3 159.3 34.9 165 31.9 172 29.4 180.3 27.3 189.9 25.7 200 24.6 210.1 24.1 219.7 24.3 228 25.4 235 27.3 240.7 30.1 245.3 33.9 249.4 38.5 253.3 43.8 257.5 49.6 261.9 55.8 266.2 62.2 thin fill=blue
dot 190 63.6
text 182 61 "Q" right bold size=7.6
poly 243 95.6 252 100.6 258 91.6 249 86.6 thin fill=pink
arrow 190 63.6 249 93.1 navy
text 218 83 "r" center bold size=7.6
arrow 250 93.6 286 111.6 red
text 292 111 "D" left bold size=7.6
arrow 250 93.6 274 121.6 navy
text 277 125 "aN" left bold size=7.6
text 262 77 "dS" left bold size=7.6
text 196 7 "closed (Gaussian) surface S" center size=7.4
:::

**Proof**

Let a point charge Q be at a point inside a closed surface of any shape. Take a small area d**S** = dS **a**_{N} at a distance r from the charge. The normal makes an angle θ with **D**.

Flux through the small area:

dψ = **D**·d**S** = D dS cos θ

For a point charge D = Q/(4πr²), so

dψ = [Q/(4πr²)] dS cos θ

But dS cos θ/r² = dΩ, the **solid angle** that dS makes at the charge. So

dψ = (Q/4π) dΩ

The total solid angle of a closed surface about any point inside it is 4π. Therefore

ψ = ∮**D**·d**S** = (Q/4π) × 4π = **Q**

If there are several charges inside, the fluxes add and ψ = ΣQ. A charge outside the surface gives no net flux, because its lines that enter also leave.

**For continuous charge**

Q = Σ Q_{n}, or ∫ρ_{L} dL, or ∫_{S}ρ_{s} dS, or ∫_{vol}ρ_{v} dv, so

**∮_{S} D·dS = ∫_{vol} ρ_{v} dv** (integral form of Maxwell's first equation)

**Choice of the Gaussian surface**

1. The surface is closed and passes through the point.
2. **D** is everywhere normal or tangential to it.
3. Where **D** is normal, its magnitude is constant.

Then the integral becomes D × area and D is found easily. This is possible only for symmetrical charge distributions.

:::note Example 1 (Flux through a closed surface)
**Question.** A cube of side 2 m has its centre at the origin. Point charges of 5 μC at the origin, −3 μC at (0.5, 0.5, 0) and 8 μC at (3, 0, 0) m are present. Find the net flux leaving the cube.

**Solution.** The cube goes from −1 to +1 m on each axis. The first two charges are inside and the third is outside.

ψ = Q_{enclosed} = 5 − 3 = **2 μC**. The 8 μC charge changes the field on the faces, but its net flux through the cube is zero.
:::

# 2.2 Applications of Gauss's Law

## 2.2.1 Point charge, line charge and sheet

**(a) Point charge**

Take a sphere of radius r with the charge Q at its centre. By symmetry **D** is radial and has the same value over the sphere.

∮**D**·d**S** = D × 4πr² = Q

D = Q/(4πr²) and **E = [Q/(4πε_{0}r²)] a_{r}**

This agrees with Coulomb's law.

:::fig Gaussian surfaces for a line charge and a sheet of charge
type: draw
size: 460 151.6
line 110 17.6 110 145.6 navy thick
ellipse 110 121.6 34 8 thin
ellipse 110 41.6 34 8 thin
line 76 41.6 76 121.6 thin
line 144 41.6 144 121.6 thin
arrow 144 81.6 174 81.6 red
text 180 79 "D" left bold size=7.6
dim 62 41.6 62 121.6 "L"
arrow 110 121.6 143 122.6 thin
text 128 133 "ρ" center size=7.4
text 116 21 "ρL" left bold size=7.6
text 110 7 "line charge: cylinder" center bold size=7.2
poly 280 59.6 360 59.6 400 93.6 320 93.6 thin fill=blue
ellipse 340 105.6 18 5 thin fill=white
ellipse 340 47.6 18 5 thin
line 322 105.6 322 47.6 thin
line 358 105.6 358 47.6 thin
arrow 340 105.6 340 131.6 red
text 346 125 "D" left bold size=7.6
arrow 340 47.6 340 23.6 red
text 346 25 "D" left bold size=7.6
text 392 99 "ρs" center bold size=7.6
text 340 7 "sheet: pillbox of area A" center bold size=7.2
:::

**(b) Infinite line charge**

Take a cylinder of radius ρ and length L with the line charge on its axis. By symmetry **D** has only the component D_{ρ}, which depends only on ρ.

- Top and bottom faces: **D** is parallel to the surface, so the flux is zero.
- Curved surface: **D** is normal and constant, so the flux is D_{ρ} × 2πρL.

Charge enclosed = ρ_{L}L

D_{ρ} × 2πρL = ρ_{L}L, so D_{ρ} = ρ_{L}/(2πρ)

**E = [ρ_{L}/(2πε_{0}ρ)] a_{ρ}**

**(c) Infinite sheet of charge**

Take a small closed cylinder (pillbox) that cuts the sheet, with its two flat faces of area A parallel to the sheet and at equal distances from it. **D** is normal to the sheet and points away on both sides.

- Curved surface: no flux.
- Two flat faces: flux = DA + DA = 2DA

Charge enclosed = ρ_{s}A

2DA = ρ_{s}A, so D = ρ_{s}/2

**E = [ρ_{s}/(2ε_{0})] a_{N}**

**Advantage:** the results that needed integration with Coulomb's law are found here in a few steps, because the symmetry of the charge is used.

## 2.2.2 Coaxial cable

:::fig Coaxial cable with a Gaussian surface between the conductors
type: draw
size: 460 113
circle 130 57 50 thin fill=grey
circle 130 57 43 thin fill=white
circle 130 57 16 thin fill=pink
circle 130 57 30 hidden
arrow 145.7 63.6 167.8 73 red
arrow 136.4 72.8 145.4 95 red
arrow 123.4 72.7 114 94.8 red
arrow 114.2 63.4 92 72.4 red
arrow 114.3 50.4 92.2 41 red
arrow 123.6 41.2 114.6 19 red
arrow 136.6 41.3 146 19.2 red
arrow 145.8 50.6 168 41.6 red
text 130 54.4 "+ρ_{s}" center bold size=7.2
text 196 92.4 "Gaussian surface of radius ρ (dashed)" left size=7.4
line 194 94 151 78 thin
text 196 54.4 "D is radial and falls as 1/ρ" left size=7.4
text 196 16.4 "−ρ_{s}a/b on the inside of the outer conductor" left size=7.4
line 194 18 170 39 thin
text 196 36.4 "inner radius a, outer radius b" left size=7.4
:::

The inner conductor of radius a has a surface charge ρ_{s} on it, and the outer conductor has the inner radius b. Take a cylinder of radius ρ and length L as the Gaussian surface.

**Between the conductors (a < ρ < b):** charge enclosed = 2πaLρ_{s}

D × 2πρL = 2πaLρ_{s}, so **D = (aρ_{s}/ρ) a_{ρ}** and E = aρ_{s}/(ερ)

With the charge per metre ρ_{L} = 2πaρ_{s}, this is D = ρ_{L}/(2πρ), the same as for a line charge.

**Outer conductor:** every line from the inner conductor ends on the inside of the outer conductor. So its charge is equal and opposite, and its density is ρ_{s,outer} = −(a/b)ρ_{s}.

**Outside the cable:** the total charge enclosed is zero, so D = 0. **Inside the inner conductor** D = 0 as well. The cable has no external field, and outside charges do not disturb it. This is shielding.

:::note Example 2 (Coaxial cable)
**Question.** A 40 cm length of coaxial cable has a = 2 mm and b = 5 mm, with air between. The total charge on the inner conductor is 20 nC. Find the charge densities, and D and E at ρ = 1, 3 and 6 mm.

**Solution.** Inner: ρ_{s} = Q/(2πaL) = 20 × 10^{−9}/(2π × 0.002 × 0.4) = **3.98 μC/m²**

Outer: −Q/(2πbL) = **−1.59 μC/m²**

At ρ = 3 mm: D = aρ_{s}/ρ = 2 × 3.98/3 = **2.65 μC/m²** and E = D/ε_{0} = **299.6 kV/m**

At ρ = 1 mm and at ρ = 6 mm: **D = E = 0**
:::

## 2.2.3 Sphere of volume charge

:::fig Sphere of uniform volume charge density, and D against r
type: draw
size: 460 117
circle 120 61 34 fill=blue thin
circle 120 61 20 thin
circle 120 61 50 thin
dot 120 61
arrow 120 61 143 86 navy
text 136 68.4 "a" left bold size=7.4
text 120 43.4 "r < a" center size=6.8
text 120 14.4 "r > a" center size=6.8
arrow 250 17 388 17 navy
arrow 250 17 250 101 navy
pline 250.0 17 293.3 83.1 293.3 83.1 297.7 71.6 302.0 62.9 306.3 56.1 310.7 50.7 315.0 46.4 319.3 42.8 323.7 39.9 328.0 37.4 332.3 35.3 336.7 33.5 341.0 32 345.3 30.7 349.7 29.5 354.0 28.5 358.3 27.6 362.7 26.8 367.0 26.1 371.3 25.4 375.7 24.9 380.0 24.3 navy thick
pline 293.3 17 293.3 83.1 hidden
dot 293.3 83.1
text 299.3 86.5 "ρv a/3" left bold size=7.5
text 293.3 8.4 "a" center size=7
text 234.2 63.4 "rises with r" right size=7
text 359.3 45.5 "falls as 1/r²" center size=7
text 386 7 "r" right size=7.4
text 255 96 "D" left size=7.4
:::

By symmetry **D** is radial and depends only on r. Take a sphere of radius r as the Gaussian surface.

**Inside the sphere (r < a)**

Charge enclosed = ρ_{v} × (4/3)πr³

D × 4πr² = (4/3)πr³ρ_{v}

**D = (ρ_{v}r/3) a_{r}** and **E = (ρ_{v}r/3ε) a_{r}**

The field is zero at the centre and rises in proportion to r.

**Outside the sphere (r > a)**

Charge enclosed = whole charge Q = (4/3)πa³ρ_{v}

D × 4πr² = (4/3)πa³ρ_{v}

**D = [ρ_{v}a³/(3r²)] a_{r} = [Q/(4πr²)] a_{r}**

So outside the sphere the field is the same as that of a point charge Q at its centre.

**At the surface (r = a)** both expressions give D = ρ_{v}a/3, which is the maximum value.

### Example 3: Sphere of uniform charge

**Question.** A sphere of radius 10 cm has a uniform charge density of 3 μC/m³. Find D at r = 5 cm, 10 cm and 20 cm, and the total charge.

**Solution.**

- At r = 0.05 m (inside): D = 3 × 10^{−6} × 0.05/3 = **50 nC/m²**
- At r = 0.10 m (surface): D = 3 × 10^{−6} × 0.10/3 = 100 nC/m²
- At r = 0.20 m (outside): D = 3 × 10^{−6} × 0.001/(3 × 0.04) = **25 nC/m²**

Total charge Q = (4/3)π(0.1)³ × 3 × 10^{−6} = 12.57 nC. Check: 12.57/(4π × 0.04) = 25 nC/m².

**Spherical shell:** if the charge Q is only on the surface of the sphere, the charge enclosed for r < a is zero, so D = 0 inside and Q/(4πr²) outside.

:::note Example 4 (Charge density that changes with r)
**Question.** The charge density is ρ_{v} = 4r μC/m³ for r ≤ 2 m and zero outside. Find D at r = 1 m and r = 4 m.

**Solution.** The density is not uniform, so integrate: Q(r) = ∫_{0}^{r} 4r × 4πr² dr = 4πr⁴ μC.

Inside: D × 4πr² = 4πr⁴, so D = r² μC/m². At r = 1 m, **D = 1 μC/m²**.

Outside: Q = 4π × 2⁴ = 64π μC. At r = 4 m, D = 64π/(4π × 16) = **1 μC/m²**.
:::

## 2.2.4 Long cylinder of volume charge

A long cylinder of radius a has a uniform density ρ_{v}. Take a coaxial cylinder of radius ρ and length L.

- Inside (ρ < a): D × 2πρL = πρ²Lρ_{v}, so **D = ρ_{v}ρ/2**, which rises in proportion to ρ.
- Outside (ρ > a): D × 2πρL = πa²Lρ_{v}, so **D = ρ_{v}a²/(2ρ)**, which falls as 1/ρ.

At the surface both give ρ_{v}a/2.

# 2.3 Divergence and Maxwell's First Equation

Apply Gauss's law to a very small rectangular volume of sides Δx, Δy and Δz with the point P at its centre. Let **D** = D_{x}**a**_{x} + D_{y}**a**_{y} + D_{z}**a**_{z} at P.

:::fig Small rectangular volume at the point P(x, y, z)
type: draw
size: 460 115
poly 170 15 250 15 250 71 170 71 thin fill=blue
poly 170 71 200 95 280 95 250 71 thin fill=cream
poly 250 15 280 39 280 95 250 71 thin fill=pink
text 205 42.4 "P" left bold size=7.6
dot 200 43
dim 170 7 250 7 "Δy"
dim 162 15 162 71 "Δz"
text 276 16.4 "Δx" left size=7.4
arrow 265 55 310 55 red
text 314 52.4 "Dy + (∂Dy/∂y)Δy/2" left size=7.2
arrow 120 61 168 61 red
text 116 58.4 "Dy − (∂Dy/∂y)Δy/2" right size=7.2
arrow 225 83 225 109 navy
text 230 102.4 "Dz" left size=7.2
:::

**Flux through the right and left faces (normal to y)**

On the right face D_{y} becomes D_{y} + (∂D_{y}/∂y)(Δy/2), so the outward flux is [D_{y} + (∂D_{y}/∂y)(Δy/2)] ΔxΔz.

On the left face the outward normal is −**a**_{y}, so the outward flux is −[D_{y} − (∂D_{y}/∂y)(Δy/2)] ΔxΔz.

Sum = (∂D_{y}/∂y) ΔxΔyΔz

**Other faces**

In the same way the front and back faces give (∂D_{x}/∂x) ΔxΔyΔz, and the top and bottom faces give (∂D_{z}/∂z) ΔxΔyΔz.

**Total flux**

∮**D**·d**S** = (∂D_{x}/∂x + ∂D_{y}/∂y + ∂D_{z}/∂z) Δv = ΔQ

Divide by Δv and let Δv → 0:

∂D_{x}/∂x + ∂D_{y}/∂y + ∂D_{z}/∂z = lim ΔQ/Δv = ρ_{v}

**Divergence**

The divergence of **D** is the outward flux from a small closed surface per unit volume as the volume shrinks to zero:

div **D** = lim_{Δv→0} [∮**D**·d**S**/Δv] = ∇·**D**

**Maxwell's first equation**

**∇·D = ρ_{v}**

It says that the electric flux per unit volume leaving a very small volume is equal to the volume charge density there. It is the point form of Gauss's law. The integral form is ∮**D**·d**S** = Q.

**The operator ∇.** Written as ∇ = **a**_{x} ∂/∂x + **a**_{y} ∂/∂y + **a**_{z} ∂/∂z, its dot product with **D** gives the divergence. It is an operator, so it must be followed by the quantity it acts on.

| System | Divergence of D |
|---|---|
| Rectangular | ∂D_{x}/∂x + ∂D_{y}/∂y + ∂D_{z}/∂z |
| Cylindrical | (1/ρ) ∂(ρD_{ρ})/∂ρ + (1/ρ) ∂D_{φ}/∂φ + ∂D_{z}/∂z |
| Spherical | (1/r²) ∂(r²D_{r})/∂r + [1/(r sin θ)] ∂(D_{θ} sin θ)/∂θ + [1/(r sin θ)] ∂D_{φ}/∂φ |

### Example 5: Charge density from D

**Question.** If **D** = 3x²y **a**_{x} + (x³ + 2yz) **a**_{y} + y² **a**_{z} nC/m², find ρ_{v} at (2, 1, 3).

**Solution.**

ρ_{v} = ∇·**D** = ∂(3x²y)/∂x + ∂(x³ + 2yz)/∂y + ∂(y²)/∂z = 6xy + 2z + 0

At (2, 1, 3): ρ_{v} = 12 + 6 = **18 nC/m³**

:::note Example 6 (Divergence in cylindrical and spherical coordinates)
**Question.** Find ∇·**D** for (a) **D** = 3ρ²z **a**_{ρ} + ρ cos φ **a**_{φ} + ρz² **a**_{z} at (2, 30°, 1), (b) **D** = (r/3) **a**_{r}, (c) **D** = (5/r²) **a**_{r}.

**Solution.** (a) (1/ρ) ∂(3ρ³z)/∂ρ = 9ρz; (1/ρ) ∂(ρ cos φ)/∂φ = −sin φ; ∂(ρz²)/∂z = 2ρz

∇·**D** = 11ρz − sin φ = 22 − 0.5 = **21.5**

(b) (1/r²) ∂(r³/3)/∂r = **1**. The region has a uniform charge density of 1 unit.

(c) (1/r²) ∂(5)/∂r = **0** for r > 0. This is the field of a point charge, and there is no charge except at the origin.
:::

# 2.4 Divergence Theorem

**Statement:** the integral of the normal component of a vector field over a closed surface is equal to the integral of the divergence of the field through the volume enclosed.

**∮_{S} D·dS = ∫_{vol} ∇·D dv**

**Proof**

By Gauss's law ∮**D**·d**S** = Q. Also Q = ∫ρ_{v} dv and ρ_{v} = ∇·**D**. So

∮**D**·d**S** = Q = ∫ρ_{v} dv = ∫∇·**D** dv

:::fig Volume divided into small cells: the flux through common faces cancels
type: draw
size: 460 112.2
poly 274 63.6 277.1 69.5 278 75 276.2 80.2 271.5 84.8 264 88.9 254.4 92.6 243.5 95.8 232 98.7 220.7 101.1 209.9 103.1 199.7 104.6 190 105.7 180.3 106.2 170.1 105.9 159.3 104.9 148 103.1 136.5 100.4 125.6 96.8 116 92.4 108.5 87.4 103.8 81.8 102 75.8 102.9 69.7 106 63.6 110.5 57.7 115.7 52.2 121 47 126 42.4 130.7 38.3 135.6 34.6 141.2 31.4 148 28.5 156.4 26.1 166.4 24.1 177.8 22.6 190 21.5 202.2 21 213.6 21.3 223.6 22.3 232 24.1 238.8 26.8 244.4 30.4 249.3 34.8 254 39.8 259 45.4 264.3 51.4 269.5 57.5 thin fill=blue
line 150 33.6 150 93.6 cons
line 170 27.6 170 101.6 cons
line 190 23.6 190 103.6 cons
line 210 23.6 210 103.6 cons
line 230 29.6 230 97.6 cons
line 130 45.6 252 45.6 cons
line 108 63.6 272 63.6 cons
line 120 81.6 262 81.6 cons
arrow 190 72.6 208 72.6 red
arrow 210 54.6 192 54.6 red
arrow 270 79.6 304 91.6 red
text 310 91 "flux through the outer surface" left size=7.4
text 190 7 "volume v, surface S" center size=7.4
:::

**Physical proof:** divide the volume into many small cells. The flux that leaves one cell enters the next one through the common face, so it cancels in the sum. Only the flux through the outer surface S is left. The sum of ∇·**D** Δv for all cells is therefore the total flux through S. The theorem holds for any vector field and changes a surface integral into a volume integral.

### Example 7: Divergence theorem for a box

**Question.** Verify the divergence theorem for **D** = 2xy **a**_{x} + yz **a**_{y} + xz **a**_{z} over the box 0 ≤ x ≤ 1, 0 ≤ y ≤ 2, 0 ≤ z ≤ 3.

**Solution.**

**Verification: volume integral**

∇·**D** = 2y + z + x

∫∇·**D** dv = ∫_{0}^{3}∫_{0}^{2}∫_{0}^{1} (2y + z + x) dx dy dz

- ∫∫∫ 2y dv = [y²]_{0}^{2} × 1 × 3 = 12
- ∫∫∫ z dv = [z²/2]_{0}^{3} × 1 × 2 = 9
- ∫∫∫ x dv = [x²/2]_{0}^{1} × 2 × 3 = 3

Total = **24**

**Verification: surface integral**

| Face | D·dS | Integral |
|---|---|---|
| x = 1 | 2y dy dz | [y²]_{0}^{2} × 3 = 12 |
| x = 0 | 0 | 0 |
| y = 2 | 2z dx dz | [z²]_{0}^{3} × 1 = 9 |
| y = 0 | 0 | 0 |
| z = 3 | 3x dx dy | 3 × ½ × 2 = 3 |
| z = 0 | 0 | 0 |

Total = 12 + 9 + 3 = **24**

Both sides are equal, so the theorem is verified.

:::note Example 8 (Divergence theorem for a cylinder)
**Question.** Verify the theorem for **D** = 2ρ² **a**_{ρ} + 3z **a**_{z} and the cylinder ρ ≤ 2, 0 ≤ z ≤ 5.

**Solution.** ∇·**D** = (1/ρ) ∂(2ρ³)/∂ρ + 3 = 6ρ + 3

Volume integral = ∫_{0}^{5}∫_{0}^{2π}∫_{0}^{2} (6ρ + 3)ρ dρ dφ dz = 10π[2ρ³ + 1.5ρ²]_{0}^{2} = 10π × 22 = **220π**

Curved surface (ρ = 2): D_{ρ} = 8, area = 2π × 2 × 5 = 20π, flux = 160π

Top (z = 5): D_{z} = 15, area = 4π, flux = 60π. Bottom (z = 0): flux = 0

Total = 160π + 60π = **220π**. Both sides are equal.
:::

# 2.5 Energy Spent in Moving a Charge

:::fig Charge Q moved from B to A in the field E
type: draw
size: 460 100.4
arrow 80 7 350 17 thin
arrow 80 31 350 41 thin
arrow 80 55 350 65 thin
arrow 80 79 350 89 thin
text 358 88.4 "E" left bold size=7.6
pline 110.0 17 114.5 18.5 119.0 20.2 123.5 22 128.0 23.7 132.5 25.4 137.0 27 141.5 28.5 146.0 29.9 150.5 31.1 155.0 32.2 159.5 33.1 164.0 33.9 168.5 34.5 173.0 35 177.5 35.3 182.0 35.6 186.5 35.7 191.0 35.8 195.5 35.9 200.0 35.9 204.5 36 209.0 36.2 213.5 36.4 218.0 36.8 222.5 37.2 227.0 37.9 231.5 38.7 236.0 39.7 240.5 41 245.0 42.4 249.5 44.1 254.0 46 258.5 48.1 263.0 50.4 267.5 52.8 272.0 55.4 276.5 58.2 281.0 61.1 285.5 64 290.0 67 navy thick
dot 110 17
text 102 14.4 "B" right bold size=7.6
dot 290 67
text 296 68.4 "A" left bold size=7.6
arrow 196 42 226 43 red
text 214 50.4 "dL" center bold size=7.6
text 196 26.4 "Q" center bold size=7.6
:::

**Derivation**

The force on a charge Q in a field **E** is **F**_{E} = Q**E**. To move the charge slowly, an external source must apply an equal and opposite force. The component of the field force along the small displacement d**L** is Q**E**·d**L**, so the external work is

dW = −Q**E**·d**L**

For the whole path from B (initial) to A (final),

**W = −Q ∫_{B}^{A} E·dL** joule

**Line integral**

In rectangular coordinates d**L** = dx **a**_{x} + dy **a**_{y} + dz **a**_{z}, so

W = −Q[∫E_{x} dx + ∫E_{y} dy + ∫E_{z} dz]

- In cylindrical coordinates d**L** = dρ **a**_{ρ} + ρ dφ **a**_{φ} + dz **a**_{z}.
- In a static field the work depends only on the end points, **not on the path**. For a closed path ∮**E**·d**L** = 0, so the static electric field is conservative.
- If W is positive, the external source does work. If W is negative, the field does the work.
- The potential difference is the work per unit charge: V_{AB} = W/Q = −∫_{B}^{A} **E**·d**L**.

### Example 9: Work by the line integral

**Question.** Find the work done in moving 4 C from B(1, 0, 0) to A(2, 3, 1) in the field **E** = 2xy **a**_{x} + x² **a**_{y} + 3 **a**_{z} V/m along straight lines parallel to the axes.

**Solution.**

Path: (1, 0, 0) → (2, 0, 0) → (2, 3, 0) → (2, 3, 1)

- Along x (y = 0, z = 0): ∫_{1}^{2} 2xy dx = 0
- Along y (x = 2): ∫_{0}^{3} x² dy = 4 × 3 = 12
- Along z: ∫_{0}^{1} 3 dz = 3

∫**E**·d**L** = 15 V

**W = −4 × 15 = −60 J**

The negative sign shows that the field does the work.

**Check with another path** (1, 0, 0) → (1, 3, 0) → (2, 3, 0) → (2, 3, 1): along y (x = 1) 3; along x (y = 3) ∫6x dx = 9; along z 3. The sum is again 15 V.

:::note Example 10 (Work near a line charge)
**Question.** A line charge of 10 nC/m is on the z axis. Find the work done in moving a 3 μC charge (a) around a circle ρ = 4 m, (b) from ρ = 4 m to ρ = 2 m along a radius.

**Solution.** The field is E = ρ_{L}/(2πε_{0}ρ) = 180/ρ V/m along **a**_{ρ}.

(a) On the circle d**L** = ρ dφ **a**_{φ}, which is normal to **E**. So **E**·d**L** = 0 and **W = 0**.

(b) W = −Q ∫_{4}^{2} (180/ρ) dρ = −3 × 10^{−6} × 180 × ln(2/4) = **374 μJ**. It is positive: work must be done to push the charge towards the line.
:::

# 2.6 Current and Continuity

**Current** is the rate of flow of charge through a surface: I = dQ/dt ampere.

**Current density J** is the current per unit area normal to the flow, in A/m². For a surface that is not normal to the flow,

ΔI = **J**·Δ**S** and **I = ∫_{S} J·dS**

**Convection current:** charge of density ρ_{v} moving with velocity **v** gives **J = ρ_{v}v**.

**Conduction current:** in a conductor **J = σE** (point form of Ohm's law).

## 2.6.1 Continuity equation

:::fig Current leaving a closed surface
type: draw
size: 460 112.8
poly 260 56.5 262.2 60.8 262.9 64.8 261.6 68.5 258.2 71.9 252.9 74.9 246 77.6 238.2 80 230 82 221.9 83.8 214.2 85.2 207 86.3 200 87.1 193 87.5 185.8 87.3 178.1 86.6 170 85.2 161.8 83.3 154 80.7 147.1 77.5 141.8 73.8 138.4 69.7 137.1 65.4 137.8 60.9 140 56.5 143.2 52.2 147 48.2 150.7 44.5 154.3 41.1 157.7 38.1 161.2 35.4 165.2 33 170 31 176 29.2 183.2 27.8 191.3 26.7 200 25.9 208.7 25.5 216.8 25.7 224 26.4 230 27.8 234.8 29.7 238.8 32.3 242.3 35.5 245.7 39.2 249.3 43.3 253 47.6 256.8 52.1 thin fill=blue
arrow 262 68.8 290.2 75 red
arrow 223.9 90.1 234.8 106.8 red
arrow 156 83.3 136 96.8 red
arrow 136.2 47.3 107.2 42.7 red
arrow 173.5 23.5 161.5 7 red
arrow 241.9 28.7 260.9 14.8 red
text 200 56.9 "charge Q inside" center size=7.4
text 200 45.9 "volume v" center size=7.4
text 304 76.9 "J" left bold size=7.6
:::

Charge can neither be created nor destroyed. The current that leaves a closed surface is equal to the rate of decrease of the charge inside:

**I = ∮_{S} J·dS = −dQ_{i}/dt** (integral form)

Use the divergence theorem on the left side and write Q_{i} = ∫ρ_{v} dv:

∫_{vol}(∇·**J**) dv = −(d/dt)∫_{vol}ρ_{v} dv = ∫_{vol}(−∂ρ_{v}/∂t) dv

This is true for any volume, however small, so

**∇·J = −∂ρ_{v}/∂t** (point form)

The current that diverges from a small volume per unit volume is equal to the time rate of decrease of charge per unit volume. For **steady currents** ∂ρ_{v}/∂t = 0 and ∇·**J** = 0, which is Kirchhoff's current law.

### Example 11: Current from a current density

**Question.** If **J** = 10ρz **a**_{ρ} A/m², find the current leaving the cylinder ρ = 2 m, 0 ≤ z ≤ 5 m, and ∂ρ_{v}/∂t at z = 2 m.

**Solution.**

d**S** = ρ dφ dz **a**_{ρ} on the curved surface ρ = 2 m

I = ∫_{0}^{5}∫_{0}^{2π} (10 × 2 × z)(2 dφ dz) = 40 × 2π × [z²/2]_{0}^{5} = 40 × 2π × 12.5 = 3141.6 A

**I = 3.14 kA**

∇·**J** = (1/ρ) ∂(ρJ_{ρ})/∂ρ = (1/ρ) ∂(10ρ²z)/∂ρ = 20z

∂ρ_{v}/∂t = −20z = **−40 C/m³ per second** at z = 2 m

:::note Example 12 (Current that falls with time)
**Question.** **J** = 4r e^{−10t} **a**_{r} A/m² in a region. Find the total current leaving r = 0.5 m at t = 0, the charge density if it is zero after a long time, and the velocity of the charge.

**Solution.** I = J × 4πr² = 4 × 0.5 × 4π × 0.25 = **6.28 A**

∇·**J** = (1/r²) ∂(4r³ e^{−10t})/∂r = 12e^{−10t} = −∂ρ_{v}/∂t

Integrating with ρ_{v} = 0 at t = ∞: **ρ_{v} = 1.2e^{−10t} C/m³**

v = J/ρ_{v} = 4r/1.2 = **3.33r m/s**. The charge moves faster as it goes out.
:::

:::note Example 13 (Drift velocity in a copper wire)
**Question.** A copper wire of 2 mm diameter carries 5 A. Take σ = 5.8 × 10⁷ S/m and 8.5 × 10²⁸ free electrons per m³. Find J, E and the drift velocity.

**Solution.** J = I/S = 5/(π × 0.001²) = **1.59 × 10⁶ A/m²**

E = J/σ = 1.59 × 10⁶/(5.8 × 10⁷) = **0.0274 V/m**

ρ_{v} = 8.5 × 10²⁸ × 1.602 × 10^{−19} = 1.36 × 10¹⁰ C/m³, so v = J/ρ_{v} = **0.117 mm/s**. The electrons drift very slowly, although the signal travels almost at the speed of light.
:::

:::note Common mistakes in this module
- Counting a charge outside the closed surface. Only the charge inside gives a net flux.
- Using the whole charge of a sphere for a point inside it. Only the charge within the radius r counts.
- Forgetting the factor ρ or r² inside the derivative in cylindrical and spherical divergence.
- Leaving out the minus sign in W = −Q∫**E**·d**L**.
- Missing a face of the box when the divergence theorem is checked. The outward normal of the face x = 0 is −**a**_{x}.
:::

# 2.7 Practice (with answers)

:::panel
1. A closed surface contains 6 μC, −2 μC and 3 μC. Find the net flux. **Answer:** 7 μC
2. A long line charge of 12 nC/m lies on the axis of a cylinder 2 m long. Find the flux through the cylinder. **Answer:** 24 nC
3. A sphere of radius 5 cm has ρ_{v} = 6 μC/m³. Find D at the surface. **Answer:** 100 nC/m²
4. If **D** = x² **a**_{x} + xy **a**_{y} + 2z **a**_{z}, find ρ_{v} at (2, 1, 1). **Answer:** 3x + 2 = 8 C/m³
5. Find the work done in moving 2 C from (0, 0, 0) to (3, 0, 0) in **E** = 4x **a**_{x} V/m. **Answer:** −36 J
6. Charge of density 2 mC/m³ moves at 500 m/s. Find J. **Answer:** 1 A/m²
:::

# Quick Revision

:::panel
- Gauss's law: ψ = ∮**D**·d**S** = Q enclosed.
- Coaxial cable: D = aρ_{s}/ρ between the conductors, zero outside.
- Uniform sphere: D = ρ_{v}r/3 inside, ρ_{v}a³/(3r²) outside.
- Point form: ∇·**D** = ρ_{v}, Maxwell's first equation.
- Divergence theorem: ∮**D**·d**S** = ∫∇·**D** dv.
- Work: W = −Q∫**E**·d**L** from the start to the end; zero for a closed path.
- Continuity: ∇·**J** = −∂ρ_{v}/∂t; for steady current ∇·**J** = 0.
:::

# 2.8 Important Exam Questions

:::panel
1. State and prove Gauss's law.
2. Using Gauss's law find the field of an infinite line charge, a sheet of charge and a sphere of volume charge.
3. Derive the point form of Gauss's law and obtain Maxwell's first equation.
4. State and prove the divergence theorem. Verify it for a given field and closed surface.
5. Derive the expression for the work done in moving a point charge in an electric field.
6. Define current density and derive the equation of continuity of current.
7. For a coaxial cable find D and E in all the regions.
:::
