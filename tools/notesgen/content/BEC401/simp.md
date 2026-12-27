---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Electromagnetics Theory, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the derivation step by step, the diagram and a worked problem where one is usually asked. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other numbers. In this book bold letters are vectors and a with a suffix is a unit vector.
---

# Module 1: Coulomb's Law, Electric Field Intensity and Flux Density

## Gradient, Divergence and Curl :: Explain gradient, divergence and curl and their physical meaning. For **A** = x²y **a**_{x} + y²z **a**_{y} + z²x **a**_{z} find the divergence and curl at (1, 2, 3). Find the gradient of V = x²yz at the same point. [8 marks]

**The operator del**

∇ = **a**_{x} ∂/∂x + **a**_{y} ∂/∂y + **a**_{z} ∂/∂z

| Operation | Formula in rectangular coordinates | Result | Physical meaning |
|---|---|---|---|
| Gradient ∇V | (∂V/∂x)**a**_{x} + (∂V/∂y)**a**_{y} + (∂V/∂z)**a**_{z} | Vector | Direction and value of the greatest rate of increase of a scalar |
| Divergence ∇·**A** | ∂A_{x}/∂x + ∂A_{y}/∂y + ∂A_{z}/∂z | Scalar | Net outward flux per unit volume; positive at a source, negative at a sink |
| Curl ∇×**A** | (∂A_{z}/∂y − ∂A_{y}/∂z)**a**_{x} + (∂A_{x}/∂z − ∂A_{z}/∂x)**a**_{y} + (∂A_{y}/∂x − ∂A_{x}/∂y)**a**_{z} | Vector | Circulation per unit area; shows rotation of the field |

A field with zero divergence is **solenoidal**; a field with zero curl is **irrotational** (conservative).

**Coordinate systems**

| System | Coordinates | Volume element |
|---|---|---|
| Rectangular | x, y, z | dx dy dz |
| Cylindrical | ρ, φ, z | ρ dρ dφ dz |
| Spherical | r, θ, φ | r² sin θ dr dθ dφ |

**Divergence at (1, 2, 3)**

∇·**A** = 2xy + 2yz + 2zx = 4 + 12 + 6 = **22**

**Curl at (1, 2, 3)**

∇×**A** = (0 − y²)**a**_{x} + (0 − z²)**a**_{y} + (0 − x²)**a**_{z} = **−4a_{x} − 9a_{y} − a_{z}**

**Gradient at (1, 2, 3)**

∇V = 2xyz **a**_{x} + x²z **a**_{y} + x²y **a**_{z} = **12a_{x} + 3a_{y} + 2a_{z}**

## Coulomb's Law :: State and explain Coulomb's law in vector form. Extend it to n point charges. [7 marks]

**Statement:** the force between two very small charged objects separated by a distance that is large compared with their size is directly proportional to the product of the charges and inversely proportional to the square of the distance between them. It acts along the line joining them.

F = k Q_{1}Q_{2}/R², with k = 1/(4πε_{0}) = 9 × 10⁹ m/F

ε_{0} = 8.854 × 10^{−12} F/m is the permittivity of free space.

:::fig Two point charges and the vector from Q1 to Q2
type: draw
size: 460 121.4
arrow 150 39 115.9 13 thin
text 110.9 7 "x" center italic size=7.6
arrow 150 39 227.5 39 thin
text 233.5 36 "y" center italic size=7.6
arrow 150 39 150 113.4 thin
text 144 109.4 "z" center italic size=7.6
dot 186 61
text 180 65.4 "Q1" right bold size=7.6
dot 300 91
text 304 96.4 "Q2" left bold size=7.6
arrow 186 61 298 90.5 navy
arrow 150 39 185 60 thin
arrow 150 39 298 89 thin
text 226 88.4 "R12 = r2 − r1" center bold size=7.4
text 166 55.4 "r1" center size=7.4
text 246 60.4 "r2" center size=7.4
arrow 300 91 334 99.7 red
text 340 99.4 "F2 (like charges)" left size=7.4
:::

**Vector form**

Let **r**_{1} and **r**_{2} be the position vectors of Q_{1} and Q_{2}. Then **R**_{12} = **r**_{2} − **r**_{1} and the unit vector is **a**_{12} = **R**_{12}/|**R**_{12}|.

The force on Q_{2} due to Q_{1} is

**F_{2} = [Q_{1}Q_{2}/(4πε_{0}R_{12}²)] a_{12}**

- If the charges have the same sign the force is along +**a**_{12} (repulsion). If the signs are opposite it is along −**a**_{12} (attraction).
- The force on Q_{1} is equal and opposite: **F**_{1} = −**F**_{2}.
- In a medium of relative permittivity ε_{r}, replace ε_{0} by ε_{0}ε_{r}. The force becomes smaller.
- The law is linear: if one charge is doubled, the force is doubled.

**Force due to n charges (superposition)**

The force on a charge Q at **r** is the vector sum of the forces due to each charge acting alone:

**F = (Q/4πε_{0}) Σ Q_{m}(r − r_{m})/|r − r_{m}|³**, m = 1 to n

**Conditions:** the charges must be point charges and at rest.

## Problems on Coulomb's Law :: (a) Q_{1} = 40 μC is at A(1, 1, 0) and Q_{2} = −60 μC is at B(3, 3, 1) m in free space. Find the force on Q_{2}. (b) Four charges of 20 μC each are at (±3, 0, 0) and (0, ±3, 0) m. Find the force on a 50 μC charge at (0, 0, 4) m. [10 marks]

**(a) Two charges**

**R**_{12} = (3 − 1)**a**_{x} + (3 − 1)**a**_{y} + (1 − 0)**a**_{z} = 2**a**_{x} + 2**a**_{y} + **a**_{z}

R_{12} = √(4 + 4 + 1) = 3 m

**a**_{12} = (2**a**_{x} + 2**a**_{y} + **a**_{z})/3

**F**_{2} = [Q_{1}Q_{2}/(4πε_{0}R²)] **a**_{12} = 9 × 10⁹ × (40 × 10^{−6})(−60 × 10^{−6})/9 × **a**_{12} = −2.4 **a**_{12}

**F_{2} = −1.6a_{x} − 1.6a_{y} − 0.8a_{z} N**

The magnitude is **2.4 N**. The force on Q_{2} is towards Q_{1}, because the charges have opposite signs.

**(b) Four charges on a ring**

Distance from each charge to the point P(0, 0, 4): R = √(3² + 4²) = 5 m

Force due to one charge: F = 9 × 10⁹ × 20 × 10^{−6} × 50 × 10^{−6}/25 = 0.36 N

The four horizontal components cancel in pairs because of symmetry. Only the z components add:

F_{z} for one charge = 0.36 × (4/5) = 0.288 N

**F = 4 × 0.288 a_{z} = 1.152a_{z} N**

**Check with vectors for the charge at (3, 0, 0):** **R** = −3**a**_{x} + 4**a**_{z}; **F** = 0.36(−0.6**a**_{x} + 0.8**a**_{z}) = −0.216**a**_{x} + 0.288**a**_{z}. The charge at (−3, 0, 0) gives +0.216**a**_{x} + 0.288**a**_{z}, so the x components cancel.

## Electric Field Intensity and Volume Charge :: Define electric field intensity. Find the field due to n point charges and due to a continuous volume charge distribution. Find the total charge in the cylinder 0 ≤ ρ ≤ 2 m, 0 ≤ z ≤ 3 m if ρ_{v} = 5ρ²z μC/m³. [9 marks]

**Electric field intensity E** at a point is the force per unit positive test charge placed at that point.

**E = F/Q_{t}** in V/m (or N/C)

**Field of a point charge Q**

**E = [Q/(4πε_{0}R²)] a_{R}**

It is directed away from a positive charge and falls as 1/R².

**Field of n point charges**

**E = Σ [Q_{m}/(4πε_{0}|r − r_{m}|²)] a_{m}**

**Continuous volume charge**

When charge is spread through a volume, its density is ρ_{v} = lim ΔQ/Δv in C/m³.

The charge in a small volume is dQ = ρ_{v} dv, and the total charge is **Q = ∫_{vol} ρ_{v} dv**.

Each element behaves as a point charge, so the field at **r** due to the elements at **r**′ is

**E(r) = ∫_{vol} [ρ_{v}(r′) dv′/(4πε_{0}|r − r′|²)] × (r − r′)/|r − r′|**

| Distribution | Density | Element |
|---|---|---|
| Line | ρ_{L} (C/m) | dQ = ρ_{L} dL |
| Surface | ρ_{s} (C/m²) | dQ = ρ_{s} dS |
| Volume | ρ_{v} (C/m³) | dQ = ρ_{v} dv |

**Problem: total charge**

Q = ∫∫∫ 5ρ²z × ρ dρ dφ dz μC

= 5 × [ρ⁴/4]_{0}^{2} × [φ]_{0}^{2π} × [z²/2]_{0}^{3}

= 5 × 4 × 2π × 4.5 = 565.5 μC

**Q = 565.5 μC**

**Problem: two point charges**

+5 nC is at (3, 0, 0) m and −5 nC at (−3, 0, 0) m. At P(0, 4, 0) each is 5 m away and gives 9 × 10⁹ × 5 × 10^{−9}/25 = 1.8 V/m. The y components cancel and the x components add:

**E** = −2 × 1.8 × (3/5) **a**_{x} = **−2.16a_{x} V/m**

## Field of an Infinite Line Charge :: Derive an expression for the electric field intensity due to an infinite line charge of density ρ_{L}. A line charge of 20 nC/m lies along the z axis. Find E at (3, 4, 5) m. [10 marks]

:::fig Infinite line charge on the z axis and the field of an element dz
type: draw
size: 460 139
line 160 7 160 133 navy thick
text 152 126.4 "z" center italic size=7.6
text 152 10.4 "ρL" center bold size=7.6
line 160 53 330 53 thin
dot 290 53
text 292 41.4 "P" left bold size=7.6
poly 157 105 163 105 163 113 157 113 thin fill=pink
text 150 106.4 "dQ = ρL dz" right size=7.4
arrow 160 109 289 54 navy
text 232 85.4 "R" center bold size=7.6
dim 150 53 150 105 "z"
text 225 42.4 "ρ" center bold size=7.6
arrow 290 53 336 33.4 red
text 342 28.4 "dE" left bold size=7.6
arrow 290 53 336 53 red
text 342 52.4 "dE along ρ" left size=7.4
arrow 290 53 290 33.4 red
text 287 26.4 "dEz" right size=7.4
text 172 60.4 "O" center size=7.4
:::

**Symmetry**

The charge is on the z axis from −∞ to +∞. The field does not change with φ or z. For every element at +z there is another at −z, and their z components cancel. So only the component E_{ρ} is left, and it depends only on ρ.

**Derivation**

Take the point P at (0, ρ, 0) and an element dQ = ρ_{L} dz at (0, 0, z).

**R** = ρ **a**_{ρ} − z **a**_{z}, R = √(ρ² + z²)

d**E** = [ρ_{L} dz/(4πε_{0}(ρ² + z²))] × (ρ **a**_{ρ} − z **a**_{z})/√(ρ² + z²)

Keeping only the ρ component,

dE_{ρ} = ρ_{L}ρ dz/[4πε_{0}(ρ² + z²)^{3/2}]

E_{ρ} = ∫_{−∞}^{∞} ρ_{L}ρ dz/[4πε_{0}(ρ² + z²)^{3/2}]

Put z = ρ tan θ, dz = ρ sec²θ dθ; the limits become −π/2 to π/2, and (ρ² + z²)^{3/2} = ρ³ sec³θ.

E_{ρ} = [ρ_{L}/(4πε_{0}ρ)] ∫ cos θ dθ = [ρ_{L}/(4πε_{0}ρ)] [sin θ]_{−π/2}^{π/2} = [ρ_{L}/(4πε_{0}ρ)] × 2

**E = [ρ_{L}/(2πε_{0}ρ)] a_{ρ}**

The field is radial and falls as **1/ρ** (not 1/ρ² as for a point charge). ρ is the perpendicular distance from the line.

**Problem**

The perpendicular distance of (3, 4, 5) from the z axis is ρ = √(3² + 4²) = 5 m.

E = ρ_{L}/(2πε_{0}ρ) = 18 × 10⁹ × 20 × 10^{−9}/5 = **72 V/m**

**a**_{ρ} = (3**a**_{x} + 4**a**_{y})/5 = 0.6**a**_{x} + 0.8**a**_{y}

**E = 43.2a_{x} + 57.6a_{y} V/m**

## Field of an Infinite Sheet of Charge :: Derive an expression for the electric field intensity due to an infinite sheet of uniform charge density ρ_{s}. Extend it to two parallel sheets of equal and opposite charge. [10 marks]

:::fig Infinite sheet of charge in the y–z plane made of strips of width dy
type: draw
size: 460 133
poly 150 7 210 37 210 127 150 97 thin fill=blue
poly 174 19 180 22 180 112 174 109 thin fill=pink
text 146 108.4 "strip dy" right size=7.4
line 148 111 176 105 thin
text 197 106.4 "ρs" center bold size=7.6
line 180 67 330 67 thin
dot 300 67
text 303 72.4 "P" left bold size=7.6
arrow 177 47 299 66.5 navy
text 236 46.4 "R = √(x² + y²)" left size=7.4
text 245 70.4 "x" center bold size=7.6
arrow 300 67 342 73.6 red
text 347 74.4 "dE" left bold size=7.6
arrow 300 67 342 67 red
text 347 62.4 "dEx" left size=7.4
dim 186 47 186 67 "y"
:::

**Symmetry**

The sheet is in the y–z plane. The field cannot change with y or z, and the components along the sheet cancel. So only E_{x} is present.

**Derivation**

Divide the sheet into strips of width dy, each parallel to the z axis. A strip is an infinite line charge of density

ρ_{L} = ρ_{s} dy

The distance of the strip from P(x, 0, 0) is R = √(x² + y²). Using the result for a line charge,

dE = ρ_{s} dy/[2πε_{0}√(x² + y²)]

Component along x: dE_{x} = dE cos θ, with cos θ = x/√(x² + y²)

dE_{x} = [ρ_{s}/(2πε_{0})] × x dy/(x² + y²)

E_{x} = [ρ_{s}/(2πε_{0})] ∫_{−∞}^{∞} x dy/(x² + y²) = [ρ_{s}/(2πε_{0})] [tan^{−1}(y/x)]_{−∞}^{∞} = [ρ_{s}/(2πε_{0})] × π

E_{x} = ρ_{s}/(2ε_{0})

For x < 0 the field is along −x. In general, with **a**_{N} the unit vector normal to the sheet and pointing away from it,

**E = [ρ_{s}/(2ε_{0})] a_{N}**

The field is constant. It does not depend on the distance from the sheet.

**Two parallel sheets with +ρ_{s} and −ρ_{s}**

:::fig Field of two parallel sheets with charges +ρs and −ρs
type: draw
size: 460 96.4
line 200 7 200 79 navy thick
line 260 7 260 79 navy thick
text 200 84.4 "+ρs" center bold size=7.6
text 260 84.4 "−ρs" center bold size=7.6
arrow 212 53 248 53 red
text 230 58.4 "E = ρs/ε0" center size=6.6
text 160 40.4 "E = 0" center size=7.4
text 300 40.4 "E = 0" center size=7.4
arrow 212 29 248 29 red
:::

- Outside: the fields are equal and opposite, so **E = 0**.
- Between the sheets: the fields add, ρ_{s}/(2ε_{0}) + ρ_{s}/(2ε_{0}), so **E = ρ_{s}/ε_{0}** from the positive to the negative sheet.

This is the field in an air capacitor. **Example:** for a sheet of 5 nC/m², E = 5 × 10^{−9}/(2 × 8.854 × 10^{−12}) = **282.4 V/m** on each side. Between two such sheets of opposite charge E = 564.7 V/m.

## Electric Flux Density :: Define electric flux and electric flux density. Derive the relation between D and E. A point charge of 50 nC is at the origin, a line charge of 6 nC/m lies along the x axis and a sheet of 2 nC/m² is at z = −2 m. Find D and E at P(0, 3, 4) m. [10 marks]

**Electric flux (ψ):** the total number of lines of electric flux that leave a charge. By Faraday's experiment the flux from a closed surface is equal to the charge inside: **ψ = Q** coulomb. It does not depend on the medium.

**Electric flux density (D):** the flux per unit area through a surface normal to the flux lines, in C/m². It is a vector in the direction of the flux lines.

**Relation between D and E**

For a point charge Q at the centre of a sphere of radius r, the flux Q passes normally and uniformly through the area 4πr²:

**D** = [Q/(4πr²)] **a**_{r}

The electric field at the same distance is **E** = [Q/(4πε_{0}r²)] **a**_{r}. Comparing,

**D = ε_{0}E** in free space, and **D = ε_{0}ε_{r}E** in a dielectric.

This holds for any charge distribution. For an infinite line D = ρ_{L}/(2πρ), and for an infinite sheet D = ρ_{s}/2.

**Problem**

Point charge: **R** = 3**a**_{y} + 4**a**_{z}, R = 5 m

**D**_{Q} = Q**R**/(4πR³) = 50(3**a**_{y} + 4**a**_{z})/(4π × 125) = 0.0955**a**_{y} + 0.1273**a**_{z} nC/m²

Line along x: the perpendicular vector from the line to P is 3**a**_{y} + 4**a**_{z}, ρ = 5 m

**D**_{L} = 6(3**a**_{y} + 4**a**_{z})/(2π × 25) = 0.1146**a**_{y} + 0.1528**a**_{z} nC/m²

Sheet at z = −2: P is above it, so **D**_{S} = (2/2)**a**_{z} = 1**a**_{z} nC/m²

**D = 0.210a_{y} + 1.280a_{z} nC/m²**

**E = D/ε_{0} = 23.7a_{y} + 144.6a_{z} V/m**

# Module 2: Gauss's Law, Divergence, Work and Current

## Gauss's Law :: State and prove Gauss's law. [7 marks]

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

## Applications of Gauss's Law :: Using Gauss's law find the electric field due to (a) a point charge, (b) an infinite line charge, (c) an infinite sheet of charge. [10 marks]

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

## Sphere of Volume Charge :: A sphere of radius a has a uniform volume charge density ρ_{v}. Using Gauss's law find D and E inside and outside the sphere and draw the variation. Find D at r = 5 cm and 20 cm if a = 10 cm and ρ_{v} = 3 μC/m³. [8 marks]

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

**Problem**

- At r = 0.05 m (inside): D = 3 × 10^{−6} × 0.05/3 = **50 nC/m²**
- At r = 0.10 m (surface): D = 3 × 10^{−6} × 0.10/3 = 100 nC/m²
- At r = 0.20 m (outside): D = 3 × 10^{−6} × 0.001/(3 × 0.04) = **25 nC/m²**

Total charge Q = (4/3)π(0.1)³ × 3 × 10^{−6} = 12.57 nC. Check: 12.57/(4π × 0.04) = 25 nC/m².

**Spherical shell:** if the charge Q is only on the surface of the sphere, the charge enclosed for r < a is zero, so D = 0 inside and Q/(4πr²) outside.

## Point Form of Gauss's Law :: Derive the point (differential) form of Gauss's law. Hence obtain Maxwell's first equation and define divergence. If D = 3x²y **a**_{x} + (x³ + 2yz) **a**_{y} + y² **a**_{z} nC/m², find ρ_{v} at (2, 1, 3). [9 marks]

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

**Problem**

ρ_{v} = ∇·**D** = ∂(3x²y)/∂x + ∂(x³ + 2yz)/∂y + ∂(y²)/∂z = 6xy + 2z + 0

At (2, 1, 3): ρ_{v} = 12 + 6 = **18 nC/m³**

## Divergence Theorem :: State and prove the divergence theorem. Verify it for D = 2xy **a**_{x} + yz **a**_{y} + xz **a**_{z} over the box 0 ≤ x ≤ 1, 0 ≤ y ≤ 2, 0 ≤ z ≤ 3. [12 marks]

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

## Work Done in Moving a Charge :: Derive the expression for the work done in moving a point charge in an electric field. Find the work done in moving 4 C from B(1, 0, 0) to A(2, 3, 1) in the field E = 2xy **a**_{x} + x² **a**_{y} + 3 **a**_{z} V/m along straight lines parallel to the axes. [9 marks]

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

**Problem**

Path: (1, 0, 0) → (2, 0, 0) → (2, 3, 0) → (2, 3, 1)

- Along x (y = 0, z = 0): ∫_{1}^{2} 2xy dx = 0
- Along y (x = 2): ∫_{0}^{3} x² dy = 4 × 3 = 12
- Along z: ∫_{0}^{1} 3 dz = 3

∫**E**·d**L** = 15 V

**W = −4 × 15 = −60 J**

The negative sign shows that the field does the work.

**Check with another path** (1, 0, 0) → (1, 3, 0) → (2, 3, 0) → (2, 3, 1): along y (x = 1) 3; along x (y = 3) ∫6x dx = 9; along z 3. The sum is again 15 V.

## Current Density and Continuity Equation :: Define current and current density. Derive the continuity equation. If J = 10ρz **a**_{ρ} A/m², find the current leaving the cylinder ρ = 2 m, 0 ≤ z ≤ 5 m, and ∂ρ_{v}/∂t at z = 2 m. [9 marks]

**Current** is the rate of flow of charge through a surface: I = dQ/dt ampere.

**Current density J** is the current per unit area normal to the flow, in A/m². For a surface that is not normal to the flow,

ΔI = **J**·Δ**S** and **I = ∫_{S} J·dS**

**Convection current:** charge of density ρ_{v} moving with velocity **v** gives **J = ρ_{v}v**.

**Conduction current:** in a conductor **J = σE** (point form of Ohm's law).

**Continuity equation**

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

**Problem**

d**S** = ρ dφ dz **a**_{ρ} on the curved surface ρ = 2 m

I = ∫_{0}^{5}∫_{0}^{2π} (10 × 2 × z)(2 dφ dz) = 40 × 2π × [z²/2]_{0}^{5} = 40 × 2π × 12.5 = 3141.6 A

**I = 3.14 kA**

∇·**J** = (1/ρ) ∂(ρJ_{ρ})/∂ρ = (1/ρ) ∂(10ρ²z)/∂ρ = 20z

∂ρ_{v}/∂t = −20z = **−40 C/m³ per second** at z = 2 m

# Module 3: Laplace's Equation and Steady Magnetic Field

## Poisson's and Laplace's Equations :: Derive Poisson's and Laplace's equations. Write Laplace's equation in the three coordinate systems. Show whether V = 2x² − 3y² + z² satisfies Laplace's equation. [7 marks]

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

**Problem**

∂²V/∂x² = 4, ∂²V/∂y² = −6, ∂²V/∂z² = 2

∇²V = 4 − 6 + 2 = **0**, so V **satisfies** Laplace's equation and can be the potential in a charge-free region.

## Parallel Plate Capacitor by Laplace's Equation :: Using Laplace's equation derive the capacitance of a parallel plate capacitor. Find C, E and the charge if the plates are 100 cm² in area and 2 mm apart with ε_{r} = 4 and 200 V across them. [8 marks]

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

**Problem**

S = 100 × 10^{−4} = 0.01 m², d = 0.002 m, ε = 4 × 8.854 × 10^{−12} F/m

C = 4 × 8.854 × 10^{−12} × 0.01/0.002 = **177.1 pF**

E = V_{0}/d = 200/0.002 = **100 kV/m**

ρ_{s} = εE = 3.54 μC/m²

Q = CV = 177.1 × 10^{−12} × 200 = **35.4 nC**

## Coaxial Cylinders and Concentric Spheres :: Using Laplace's equation find the potential and the capacitance of (a) a coaxial cable of radii a and b, (b) two concentric spheres of radii a and b. The inner conductor is at V_{0} and the outer one at zero. [12 marks]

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

**Problem:** a coaxial cable has a = 1 mm, b = 4 mm and ε_{r} = 2.25.

C/L = 2π × 8.854 × 10^{−12} × 2.25/ln 4 = **90.3 pF/m**

With V_{0} = 100 V the greatest field is at ρ = a: E = 100/(0.001 × 1.3863) = **72.1 kV/m**

## Biot–Savart Law :: State and explain the Biot–Savart law. Derive the magnetic field intensity due to an infinitely long straight filament carrying a current I. Find H at the centre of a square loop of side 2 m carrying 5 A. [12 marks]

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

**Problem**

The centre of the square is at ρ = 1 m from each side, with α_{2} = 45° and α_{1} = −45°.

H for one side = [5/(4π × 1)] × (0.7071 + 0.7071) = 0.5627 A/m

All four sides give fields in the same direction (normal to the loop):

**H = 4 × 0.5627 = 2.25 A/m**

## Ampere's Circuital Law :: State Ampere's circuital law. Use it to find the magnetic field intensity in all the regions of a coaxial cable with inner radius a, outer conductor between b and c, and current I. Draw the variation of H. [10 marks]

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

**Other results by the same law:** infinite sheet with surface current K: H = K/2; long solenoid: H = NI/d; toroid: H = NI/(2πρ).

## Curl and Stokes' Theorem :: Explain curl and obtain the point form of Ampere's circuital law. State and prove Stokes' theorem. Verify it for H = −y² **a**_{x} + x² **a**_{y} over the rectangle 0 ≤ x ≤ 2, 0 ≤ y ≤ 3 in the plane z = 0. [12 marks]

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

**Verification**

Right side: ∇×**H** = (∂H_{y}/∂x − ∂H_{x}/∂y)**a**_{z} = (2x + 2y)**a**_{z}

∫∫(2x + 2y) dx dy = [x²]_{0}^{2} × 3 + [y²]_{0}^{3} × 2 = 12 + 18 = **30**

Left side (anticlockwise):

- y = 0, x from 0 to 2: ∫−y² dx = 0
- x = 2, y from 0 to 3: ∫x² dy = 4 × 3 = 12
- y = 3, x from 2 to 0: ∫−9 dx = +18
- x = 0, y from 3 to 0: 0

Sum = 12 + 18 = **30**. Both sides are equal.

## Magnetic Flux and Flux Density :: Define magnetic flux and magnetic flux density. Show that ∇·B = 0. Find the flux between the conductors of a coaxial line of length d, and its value for I = 20 A, a = 1 mm, b = 5 mm and d = 10 m in air. [8 marks]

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

**Problem**

Φ = (4π × 10^{−7} × 20 × 10/2π) × ln 5 = 4 × 10^{−5} × 1.6094

**Φ = 64.4 μWb**

The inductance per metre follows from this: L = Φ/(Id) = (μ_{0}/2π) ln(b/a) = 0.322 μH/m.

# Module 4: Magnetic Forces and Magnetic Materials

## Force on a Moving Charge :: Derive the Lorentz force equation. A charge of 20 nC moves with v = (3 **a**_{x} + 4 **a**_{y}) × 10⁶ m/s in the fields B = 2 **a**_{z} mT and E = 3 **a**_{z} kV/m. Find the force. [8 marks]

**Force due to an electric field:** **F**_{E} = Q**E**

It acts along **E** (for a positive charge), whether the charge moves or not. It can change the speed and the energy of the charge.

**Force due to a magnetic field:** experiments show that a charge moving with velocity **v** in a field **B** has a force proportional to Q, v, B and the sine of the angle between **v** and **B**. It is normal to both.

**F_{M} = Q(v × B)**, with magnitude F = QvB sin θ

:::fig Force on a positive charge moving across a magnetic field
type: draw
size: 460 82.4
circle 130 11 4 thin
line 127.4 8.4 132.6 13.6 thin
line 127.4 13.6 132.6 8.4 thin
circle 130 37 4 thin
line 127.4 34.4 132.6 39.6 thin
line 127.4 39.6 132.6 34.4 thin
circle 130 63 4 thin
line 127.4 60.4 132.6 65.6 thin
line 127.4 65.6 132.6 60.4 thin
circle 170 11 4 thin
line 167.4 8.4 172.6 13.6 thin
line 167.4 13.6 172.6 8.4 thin
circle 170 37 4 thin
line 167.4 34.4 172.6 39.6 thin
line 167.4 39.6 172.6 34.4 thin
circle 170 63 4 thin
line 167.4 60.4 172.6 65.6 thin
line 167.4 65.6 172.6 60.4 thin
circle 210 11 4 thin
line 207.4 8.4 212.6 13.6 thin
line 207.4 13.6 212.6 8.4 thin
circle 210 37 4 thin
line 207.4 34.4 212.6 39.6 thin
line 207.4 39.6 212.6 34.4 thin
circle 210 63 4 thin
line 207.4 60.4 212.6 65.6 thin
line 207.4 65.6 212.6 60.4 thin
circle 250 11 4 thin
line 247.4 8.4 252.6 13.6 thin
line 247.4 13.6 252.6 8.4 thin
circle 250 37 4 thin
line 247.4 34.4 252.6 39.6 thin
line 247.4 39.6 252.6 34.4 thin
circle 250 63 4 thin
line 247.4 60.4 252.6 65.6 thin
line 247.4 65.6 252.6 60.4 thin
circle 290 11 4 thin
line 287.4 8.4 292.6 13.6 thin
line 287.4 13.6 292.6 8.4 thin
circle 290 37 4 thin
line 287.4 34.4 292.6 39.6 thin
line 287.4 39.6 292.6 34.4 thin
circle 290 63 4 thin
line 287.4 60.4 292.6 65.6 thin
line 287.4 65.6 292.6 60.4 thin
circle 330 11 4 thin
line 327.4 8.4 332.6 13.6 thin
line 327.4 13.6 332.6 8.4 thin
circle 330 37 4 thin
line 327.4 34.4 332.6 39.6 thin
line 327.4 39.6 332.6 34.4 thin
circle 330 63 4 thin
line 327.4 60.4 332.6 65.6 thin
line 327.4 65.6 332.6 60.4 thin
circle 230 24 5 fill=pink thin
text 230 21.4 "+" center bold size=7
arrow 236 24 282 24 navy
text 286 21.4 "v" left bold size=7.6
arrow 230 30 230 75 red
text 235 70.4 "F = Q(v × B)" left bold size=7.4
text 104 34.4 "B into the page" right size=7
:::

**Lorentz force equation**

When both fields are present the forces add:

**F = Q(E + v × B)**

- No magnetic force acts on a charge at rest, or on one moving parallel to **B**.
- The magnetic force is always normal to **v**, so it changes the direction but not the speed. It does **no work**.
- A charge that enters a uniform **B** at right angles moves in a circle of radius r = mv/(QB).

| Electric force | Magnetic force |
|---|---|
| Along the field | Normal to the field and the velocity |
| Acts on a charge at rest or moving | Acts only on a moving charge |
| Does work on the charge | Does no work |

**Uses:** motors, cathode ray tubes, cyclotron, mass spectrometer, Hall effect sensors.

**Problem**

**v** × **B** = (3**a**_{x} + 4**a**_{y}) × 10⁶ × 2 × 10^{−3} **a**_{z}

With **a**_{x} × **a**_{z} = −**a**_{y} and **a**_{y} × **a**_{z} = **a**_{x}:

**v** × **B** = 8000**a**_{x} − 6000**a**_{y} V/m

**E** + **v** × **B** = 8000**a**_{x} − 6000**a**_{y} + 3000**a**_{z} V/m

**F** = 20 × 10^{−9} × (8000**a**_{x} − 6000**a**_{y} + 3000**a**_{z})

**F = 160a_{x} − 120a_{y} + 60a_{z} μN**, magnitude **208.8 μN**

## Force on a Current Element :: Derive the force on a differential current element in a magnetic field. Obtain the force on a straight conductor. A conductor 2 m long carries 5 A along **a**_{z} in the field B = 0.2 **a**_{x} + 0.3 **a**_{y} T. Find the force on it. [8 marks]

**Derivation**

The force on a small charge dQ moving with velocity **v** is

d**F** = dQ **v** × **B**

In a conductor the charge in a volume dv is dQ = ρ_{v} dv, so

d**F** = ρ_{v} dv **v** × **B**

The current density is **J** = ρ_{v}**v**, so

**dF = J × B dv**

The current element can be written in three ways: **J** dv = **K** dS = I d**L**. So

- Volume current: **F** = ∫_{vol} **J** × **B** dv
- Surface current: **F** = ∫_{S} **K** × **B** dS
- Filament: **dF = I dL × B**, and for a closed circuit **F** = ∮ I d**L** × **B** = −I ∮ **B** × d**L**

**Straight conductor in a uniform field**

B is constant along the conductor, so it comes out of the integral:

**F = I L × B**, with magnitude **F = BIL sin θ**

θ is the angle between the conductor and the field. The force is greatest when they are at right angles and zero when they are parallel. Its direction is given by Fleming's left-hand rule.

**Closed loop in a uniform field**

**F** = −I**B** × ∮d**L** = 0, because ∮d**L** = 0. So the total force on a closed loop in a uniform field is zero. But there is a torque **T** = I**S** × **B** = **m** × **B**, which turns the loop. This is the principle of the motor and the moving-coil meter.

**Problem**

**L** = 2**a**_{z} m, I = 5 A

**F** = 5 × 2**a**_{z} × (0.2**a**_{x} + 0.3**a**_{y})

**a**_{z} × **a**_{x} = **a**_{y} and **a**_{z} × **a**_{y} = −**a**_{x}

**F = −3a_{x} + 2a_{y} N**

Magnitude = √(9 + 4) = **3.61 N**

**Check:** B = √(0.04 + 0.09) = 0.3606 T and θ = 90°, so F = BIL = 0.3606 × 5 × 2 = 3.61 N.

## Force between Two Current Elements :: Obtain the force between two differential current elements. Derive the force per metre between two long parallel conductors. Find it for 50 A and 30 A in opposite directions, 20 cm apart in air. [10 marks]

**Differential current elements**

The element I_{1}d**L**_{1} at point 1 produces at point 2 the field (Biot–Savart law)

d**H**_{2} = I_{1}d**L**_{1} × **a**_{R12}/(4πR_{12}²)

d**B**_{2} = μ_{0} d**H**_{2}

The force on the second element I_{2}d**L**_{2} due to this small field is

d(d**F**_{2}) = I_{2}d**L**_{2} × d**B**_{2}

**d(dF_{2}) = [μ_{0}I_{1}I_{2}/(4πR_{12}²)] dL_{2} × (dL_{1} × a_{R12})**

For two complete circuits, integrate around both:

**F**_{2} = (μ_{0}I_{1}I_{2}/4π) ∮[∮(**a**_{R12} × d**L**_{1})/R_{12}²] × d**L**_{2}

The force on circuit 1 is equal and opposite, **F**_{1} = −**F**_{2}, for complete circuits. For two single elements this may not be true, because a separate current element cannot exist.

**Two long parallel conductors**

:::fig Two long parallel conductors: attraction and repulsion
type: draw
size: 460 117.6
line 110 21.6 110 111.6 navy thick
arrow 110 46.6 110 86.6 red
text 102 103 "I1" center bold size=7.6
line 180 21.6 180 111.6 navy thick
arrow 180 46.6 180 86.6 red
text 172 103 "I2" center bold size=7.6
arrow 112 41.6 138 41.6 red
arrow 178 41.6 152 41.6 red
text 145 27 "F" center bold size=7.6
dim 110 89.6 180 89.6 "d"
text 145 7 "same direction: attract" center bold size=7.2
line 300 21.6 300 111.6 navy thick
arrow 300 46.6 300 86.6 red
text 292 103 "I1" center bold size=7.6
line 370 21.6 370 111.6 navy thick
arrow 370 86.6 370 46.6 red
text 362 103 "I2" center bold size=7.6
arrow 298 41.6 272 41.6 red
arrow 372 41.6 398 41.6 red
text 270 29 "F" center bold size=7.6
text 400 29 "F" center bold size=7.6
dim 300 89.6 370 89.6 "d"
text 335 7 "opposite directions: repel" center bold size=7.2
:::

The field of conductor 1 at the distance d is

H = I_{1}/(2πd) and B = μ_{0}I_{1}/(2πd)

It is at right angles to conductor 2. The force on a length L of conductor 2 is F = BI_{2}L, so

**F/L = μ_{0}I_{1}I_{2}/(2πd)** N/m

- Currents in the **same direction: attraction**.
- Currents in **opposite directions: repulsion**.

**Definition of the ampere (older form):** the current which, flowing in each of two long parallel conductors 1 m apart in vacuum, gives a force of 2 × 10^{−7} N on each metre.

**Problem**

F/L = 4π × 10^{−7} × 50 × 30/(2π × 0.20) = 2 × 10^{−7} × 1500/0.20

**F/L = 1.5 mN per metre**, and it is a **repulsion** because the currents are opposite.

**Practical importance:** short-circuit currents in bus bars can be thousands of amperes. The force grows with the product of the currents, so the bus bars must be firmly supported.

## Magnetisation and Permeability :: Explain magnetisation in magnetic materials. Derive the relation B = μ_{0}μ_{r}H. A material with μ_{r} = 50 has B = 0.05 T. Find H, the susceptibility and the magnetisation. [9 marks]

**Magnetic dipoles**

Electrons moving in their orbits, electron spin and nuclear spin act like very small current loops. The current in them is called the **bound current** I_{b}. Each loop has a magnetic dipole moment

**m** = I_{b} d**S** A·m²

:::fig Magnetic dipoles without and with an applied field
type: draw
size: 460 87.6
poly 80 21.6 200 21.6 200 81.6 80 81.6 thin fill=blue
ellipse 100 37.6 7 4 thin
arrow 100 37.6 101.3 52.5 red
ellipse 100 65.6 7 4 thin
arrow 100 65.6 112 74.7 red
ellipse 128 37.6 7 4 thin
arrow 128 37.6 116.1 46.7 red
ellipse 128 65.6 7 4 thin
arrow 128 65.6 136.4 78 red
ellipse 156 37.6 7 4 thin
arrow 156 37.6 169.7 43.7 red
ellipse 156 65.6 7 4 thin
arrow 156 65.6 143.8 74.3 red
ellipse 184 37.6 7 4 thin
arrow 184 37.6 197 30.2 red
ellipse 184 65.6 7 4 thin
arrow 184 65.6 188.6 51.3 red
poly 260 21.6 380 21.6 380 81.6 260 81.6 thin fill=cream
ellipse 272 37.6 7 4 thin
arrow 272 37.6 287 38.8 red
ellipse 272 65.6 7 4 thin
arrow 272 65.6 286.9 64.4 red
ellipse 300 37.6 7 4 thin
arrow 300 37.6 315 37.8 red
ellipse 300 65.6 7 4 thin
arrow 300 65.6 315 64.6 red
ellipse 328 37.6 7 4 thin
arrow 328 37.6 342.9 36.1 red
ellipse 328 65.6 7 4 thin
arrow 328 65.6 342.9 63.8 red
ellipse 356 37.6 7 4 thin
arrow 356 37.6 370.9 36.3 red
ellipse 356 65.6 7 4 thin
arrow 356 65.6 370.9 67.5 red
arrow 384 51.6 420 51.6 navy
text 424 49 "H" left bold size=7.6
text 140 7 "M = 0" center bold size=7.2
text 320 7 "M along H" center bold size=7.2
:::

Without an applied field the dipoles point in random directions and the net effect is zero. When a field is applied, the dipoles turn towards it.

**Magnetisation M** is the magnetic dipole moment per unit volume:

**M = lim_{Δv→0} (1/Δv) Σ m_{i}** A/m

**Derivation**

If there are n dipoles per unit volume, the bound current that crosses a closed path changes by

dI_{b} = nI_{b} d**S**·d**L** = **M**·d**L**, so I_{b} = ∮**M**·d**L**

The total current I_{T} = I_{b} + I, where I is the free current. Ampere's law written with the total current is

∮(**B**/μ_{0})·d**L** = I_{T}

So the free current is I = I_{T} − I_{b} = ∮(**B**/μ_{0} − **M**)·d**L**

We define **H** = **B**/μ_{0} − **M**, so that ∮**H**·d**L** = I still holds. Then

**B = μ_{0}(H + M)**

In a linear, isotropic material **M** is proportional to **H**: **M = χ_{m}H**, where χ_{m} is the magnetic susceptibility.

**B** = μ_{0}(1 + χ_{m})**H** = μ_{0}μ_{r}**H**

**B = μH**, with **μ_{r} = 1 + χ_{m}** and μ = μ_{0}μ_{r}

| Material | μ_{r} | Example |
|---|---|---|
| Diamagnetic | Slightly less than 1 | Copper, bismuth |
| Paramagnetic | Slightly more than 1 | Aluminium, oxygen |
| Ferromagnetic | Much more than 1, not constant | Iron, nickel, cobalt |

**Problem**

H = B/(μ_{0}μ_{r}) = 0.05/(4π × 10^{−7} × 50) = **795.8 A/m**

χ_{m} = μ_{r} − 1 = **49**

M = χ_{m}H = 49 × 795.8 = **39.0 kA/m**

## Magnetic Boundary Conditions :: Derive the magnetic boundary conditions at the interface between two different magnetic materials. Obtain the law of refraction. [10 marks]

:::fig Closed cylinder and closed path at the boundary of two materials
type: draw
size: 460 121
poly 50 7 420 7 420 59 50 59 thin fill=cream
poly 50 59 420 59 420 115 50 115 thin fill=blue
text 66 102.4 "medium 1, μ1" left bold size=7.2
text 66 12.4 "medium 2, μ2" left bold size=7.2
ellipse 160 75 24 6 thin fill=white
ellipse 160 43 24 6 thin
line 136 75 136 43 thin
line 184 75 184 43 thin
arrow 160 75 160 101 red
text 166 94.4 "BN1" left bold size=7.4
arrow 160 13 160 36 red
text 166 20.4 "BN2" left bold size=7.4
text 192 64.4 "ΔS" left size=7
pline 290.0 43 370.0 43 370.0 75 290.0 75 290.0 43 navy
arrow 310 75 350 75 red
text 330 82.4 "Ht1" center bold size=7.4
arrow 310 43 350 43 red
text 330 28.4 "Ht2" center bold size=7.4
dim 378 43 378 75 "Δh"
:::

**Normal components**

Apply Gauss's law for the magnetic field, ∮**B**·d**S** = 0, to a small cylinder with one face in each medium. Let its height Δh → 0, so no flux passes through the curved surface.

B_{N1} ΔS − B_{N2} ΔS = 0

**B_{N1} = B_{N2}**

The normal component of **B** is continuous. Since B = μH,

**H_{N2} = (μ_{1}/μ_{2}) H_{N1}**

So the normal component of **H** is not continuous. For the magnetisation, M_{N2} = χ_{m2}(μ_{1}/μ_{2})H_{N1} = (χ_{m2}μ_{1}/χ_{m1}μ_{2})M_{N1}.

**Tangential components**

Apply Ampere's law ∮**H**·d**L** = I to a small closed path of length ΔL along the boundary and height Δh → 0. Go along H_{t1} in medium 1 and back against H_{t2} in medium 2. Let the boundary carry a surface current K normal to the path.

H_{t1} ΔL − H_{t2} ΔL = K ΔL

**H_{t1} − H_{t2} = K**

In vector form (**H**_{1} − **H**_{2}) × **a**_{N12} = **K**, where **a**_{N12} is the unit normal from medium 1 to medium 2.

If there is no surface current (K = 0),

**H_{t1} = H_{t2}** and **B_{t1}/μ_{1} = B_{t2}/μ_{2}**

The tangential component of **H** is continuous, and that of **B** is not.

**Law of refraction**

Let the field make the angles θ_{1} and θ_{2} with the normal. With K = 0:

- B_{1} cos θ_{1} = B_{2} cos θ_{2}
- (B_{1}/μ_{1}) sin θ_{1} = (B_{2}/μ_{2}) sin θ_{2}

Dividing the second by the first,

**tan θ_{1}/tan θ_{2} = μ_{1}/μ_{2} = μ_{r1}/μ_{r2}**

When flux passes from iron (μ_{r} large) to air, tan θ_{2} is very small, so the flux leaves the iron almost normal to its surface.

| Quantity | Normal component | Tangential component (K = 0) |
|---|---|---|
| **B** | Continuous | B_{t2} = (μ_{2}/μ_{1})B_{t1} |
| **H** | H_{N2} = (μ_{1}/μ_{2})H_{N1} | Continuous |

## Problem on Boundary Conditions :: The plane z = 0 separates medium 1 (z < 0, μ_{r1} = 2) from medium 2 (z > 0, μ_{r2} = 5). There is no surface current. If B_{1} = 4 **a**_{x} + 6 **a**_{y} + 10 **a**_{z} mT, find B_{2}, H_{1}, H_{2} and the angles made with the normal. [8 marks]

The normal to the boundary is **a**_{z}, so the z component is normal and the x and y components are tangential.

**Normal component**

B_{N2} = B_{N1} = 10**a**_{z} mT

**Tangential component**

B_{t1} = 4**a**_{x} + 6**a**_{y} mT and H_{t2} = H_{t1}, so

B_{t2} = (μ_{r2}/μ_{r1})B_{t1} = (5/2)(4**a**_{x} + 6**a**_{y}) = 10**a**_{x} + 15**a**_{y} mT

**Flux density in medium 2**

**B_{2} = 10a_{x} + 15a_{y} + 10a_{z} mT**

**Field intensities**

**H**_{1} = **B**_{1}/(2μ_{0}) = (4**a**_{x} + 6**a**_{y} + 10**a**_{z}) × 10^{−3}/(2 × 4π × 10^{−7})

**H_{1} = 1592a_{x} + 2387a_{y} + 3979a_{z} A/m**

**H**_{2} = **B**_{2}/(5μ_{0})

**H_{2} = 1592a_{x} + 2387a_{y} + 1592a_{z} A/m**

The tangential parts of H_{1} and H_{2} are equal, as they should be.

**Angles with the normal**

tan θ_{1} = B_{t1}/B_{N1} = √(4² + 6²)/10 = 0.7211, so **θ_{1} = 35.8°**

tan θ_{2} = B_{t2}/B_{N2} = √(10² + 15²)/10 = 1.8028, so **θ_{2} = 61.0°**

**Check:** tan θ_{1}/tan θ_{2} = 0.7211/1.8028 = 0.4 = μ_{r1}/μ_{r2} = 2/5

**If a surface current were present:** for example K = 1000**a**_{x} A/m gives (**H**_{1} − **H**_{2}) × **a**_{z} = 1000**a**_{x}. The y component then changes, H_{y1} − H_{y2} = 1000, so H_{y2} = 1387 A/m, and the x component stays the same.

## Magnetic Circuit :: Explain the magnetic circuit and compare it with the electric circuit. An iron ring has a mean length of 50 cm including an air gap of 1 mm, an area of 4 cm², μ_{r} = 1000 and 500 turns. Find the current needed for a flux of 0.4 mWb. [10 marks]

A **magnetic circuit** is the closed path followed by magnetic flux. The equations of magnetic circuits are similar to those of electric circuits.

:::fig Magnetic circuit with an air gap and its electrical analogy
type: draw
size: 460 113.4
poly 70 7 200 7 200 103 70 103 thin fill=grey
poly 92 29 178 29 178 81 92 81 thin fill=white
poly 176 49 202 49 202 59 176 59 thin fill=white
line 68 37 94 41 red
line 68 43 94 47 red
line 68 49 94 53 red
line 68 55 94 59 red
line 68 61 94 65 red
line 68 67 94 71 red
text 60 52.4 "NI" right bold size=7.6
text 210 51.4 "air gap lg" left size=7
arrow 110 18 160 18 navy
text 135 89.4 "Φ, iron length li" center size=7.2
pline 300.0 17 300.0 95 400.0 95 400.0 77 navy
pline 400.0 49 400.0 41 navy
pline 400.0 17 300.0 17 navy
circle 300 55 11 thin fill=white
text 300 52.4 "NI" center bold size=7
poly 392 49 408 49 408 77 392 77 thin fill=cream
poly 392 17 408 17 408 41 392 41 thin fill=pink
text 414 60.4 "Ri" left bold size=7.4
text 414 26.4 "Rg" left bold size=7.4
arrow 330 95 366 95 red
text 348 101.4 "Φ" center bold size=7.6
:::

**Magnetomotive force (mmf):** V_{m} = ∮**H**·d**L** = **NI** ampere-turns

**Reluctance:** the opposition to the flux, ℛ = l/(μS) = l/(μ_{0}μ_{r}S) A·t/Wb

**Ohm's law for the magnetic circuit: V_{m} = Φℛ**, that is NI = Φℛ

| Electric circuit | Magnetic circuit |
|---|---|
| EMF V (volt) | MMF NI (ampere-turn) |
| Current I (ampere) | Flux Φ (weber) |
| Resistance R = l/(σS) | Reluctance ℛ = l/(μS) |
| Conductivity σ | Permeability μ |
| Current density J = I/S | Flux density B = Φ/S |
| E field: ∮**E**·d**L** = V | H field: ∮**H**·d**L** = NI |
| V = IR | NI = Φℛ |
| Series resistances add | Series reluctances add |

**Differences:** current really flows, but flux does not. Energy is lost as long as current flows, but no energy is needed to maintain a flux. There are good electric insulators, but no perfect magnetic insulator, so some flux leaks. Reluctance of iron is not constant because of saturation and hysteresis.

**Problem**

Area S = 4 × 10^{−4} m²; iron length = 0.499 m; gap = 0.001 m

Reluctance of iron ℛ_{i} = 0.499/(4π × 10^{−7} × 1000 × 4 × 10^{−4}) = 0.993 × 10⁶ A·t/Wb

Reluctance of the gap ℛ_{g} = 0.001/(4π × 10^{−7} × 4 × 10^{−4}) = 1.989 × 10⁶ A·t/Wb

Total ℛ = 2.982 × 10⁶ A·t/Wb

NI = Φℛ = 0.4 × 10^{−3} × 2.982 × 10⁶ = 1192.9 A·t

**I = 1192.9/500 = 2.39 A**

Flux density B = Φ/S = 0.4 × 10^{−3}/(4 × 10^{−4}) = **1 T**. The 1 mm gap needs two-thirds of the ampere-turns.

# Module 5: Faraday's Law, Maxwell's Equations and Plane Waves

## Faraday's Law :: State Faraday's law. Derive its integral and point forms. Explain transformer and motional emf. A 100-turn coil of area 200 cm² is normal to B = 0.1 sin 100πt T. Find the induced emf. [10 marks]

**Statement:** the electromotive force induced in a closed path is equal to the rate of decrease of the magnetic flux linking the path.

**emf = −dΦ/dt**, and for N turns emf = −N dΦ/dt volt

The minus sign is **Lenz's law**: the induced emf opposes the change that produces it.

A changing flux can come from (1) a changing field and a path at rest, (2) a steady field and a moving path, or (3) both together.

**Integral form**

emf = ∮**E**·d**L** and Φ = ∫_{S}**B**·d**S**, so

**∮E·dL = −(d/dt)∫_{S} B·dS**

For static fields the right side is zero. For changing fields the electric field is not conservative.

**Point form (stationary path)**

∮**E**·d**L** = −∫_{S}(∂**B**/∂t)·d**S**

By Stokes' theorem ∫_{S}(∇×**E**)·d**S** = −∫_{S}(∂**B**/∂t)·d**S**. This holds for any surface, so

**∇×E = −∂B/∂t**

This is one of Maxwell's equations. A changing magnetic field produces an electric field. The emf found this way is the **transformer emf**.

**Motional emf**

:::fig Moving conductor on rails in a magnetic field
type: draw
size: 460 110.4
circle 130 25 3.4 thin
dot 130 25
circle 130 51 3.4 thin
dot 130 51
circle 130 77 3.4 thin
dot 130 77
circle 170 25 3.4 thin
dot 170 25
circle 170 51 3.4 thin
dot 170 51
circle 170 77 3.4 thin
dot 170 77
circle 210 25 3.4 thin
dot 210 25
circle 210 51 3.4 thin
dot 210 51
circle 210 77 3.4 thin
dot 210 77
circle 250 25 3.4 thin
dot 250 25
circle 250 51 3.4 thin
dot 250 51
circle 250 77 3.4 thin
dot 250 77
circle 290 25 3.4 thin
dot 290 25
circle 290 51 3.4 thin
dot 290 51
circle 290 77 3.4 thin
dot 290 77
circle 330 25 3.4 thin
dot 330 25
circle 330 51 3.4 thin
dot 330 51
circle 330 77 3.4 thin
dot 330 77
line 110 91 350 91 navy
line 110 11 350 11 navy
line 110 91 110 61 navy
line 110 41 110 11 navy
poly 105 41 115 41 115 61 105 61 thin fill=cream
text 100 48.4 "R" right bold size=7.4
line 270 7 270 95 red thick
arrow 274 51 312 51 navy
text 318 48.4 "v" left bold size=7.6
dim 362 11 362 91 "l"
text 230 98.4 "B out of the page" center size=7
:::

A conductor of length l slides with velocity v on two rails in a steady field B. The force on a charge in it is **F** = Q(**v** × **B**), so the motional electric field is **E**_{m} = **v** × **B** and

**emf = ∮(v × B)·dL**. Its magnitude is **Blv** when the three are at right angles.

When both effects are present, emf = −∫_{S}(∂**B**/∂t)·d**S** + ∮(**v** × **B**)·d**L**

**Problem**

Φ = BS = 0.1 × 0.02 sin 100πt = 0.002 sin 100πt Wb

emf = −N dΦ/dt = −100 × 0.002 × 100π cos 100πt

**emf = −62.8 cos 100πt V** (peak 62.8 V)

**Example of motional emf:** B = 0.3 T, l = 0.5 m and v = 10 m/s give Blv = 1.5 V.

## Displacement Current :: Show that Ampere's circuital law is not consistent with the continuity equation for time-varying fields. Explain how Maxwell corrected it. Define displacement current density. A capacitor with plates of 20 cm², 2 mm apart and ε_{r} = 5 has v = 100 sin 10⁴t V across it. Find the displacement current. [10 marks]

**Inconsistency**

Ampere's circuital law for steady fields in point form is ∇×**H** = **J**. Take the divergence of both sides:

∇·(∇×**H**) = ∇·**J**

The divergence of any curl is zero, so ∇·**J** = 0. But the equation of continuity says

∇·**J** = −∂ρ_{v}/∂t

The two agree only when ∂ρ_{v}/∂t = 0. So Ampere's law in this form is **not correct for time-varying fields**.

**Correction**

Add an unknown term **G** to the equation: ∇×**H** = **J** + **G**

Take the divergence: 0 = ∇·**J** + ∇·**G**, so ∇·**G** = ∂ρ_{v}/∂t

By Gauss's law ρ_{v} = ∇·**D**, so

∇·**G** = ∂(∇·**D**)/∂t = ∇·(∂**D**/∂t), which gives **G** = ∂**D**/∂t

**∇×H = J + ∂D/∂t**

The term **J_{d} = ∂D/∂t** is the **displacement current density** (A/m²). The displacement current is

**I_{d} = ∫_{S} (∂D/∂t)·dS**

:::fig Capacitor in a circuit: surfaces S1 and S2 have the same boundary C
type: draw
size: 460 105
line 90 51.6 200 51.6 navy thick
line 260 51.6 370 51.6 navy thick
poly 198 21.6 203 21.6 203 81.6 198 81.6 thin fill=grey
poly 257 21.6 262 21.6 262 81.6 257 81.6 thin fill=grey
arrow 206 31.6 254 31.6 red
arrow 206 51.6 254 51.6 red
arrow 206 71.6 254 71.6 red
text 214 93 "D, displacement current" left size=7
arrow 110 51.6 140 51.6 red
text 124 59 "I" center bold size=7.6
ellipse 158 51.6 6 26 navy
text 158 15 "C, S1" center bold size=7.2
pline 158.0 77.6 190.0 93.6 196.0 93.6 228.0 65.6 228.0 37.6 196.0 9.6 158.0 25.6 hidden
text 236 7 "S2 passes between the plates" left size=7
text 330 59 "I" center bold size=7.6
arrow 312 51.6 346 51.6 red
:::

**Meaning:** in the circuit of a capacitor the conduction current I passes through the surface S_{1}, but no charge crosses the dielectric through S_{2}. Both surfaces have the same boundary C, so ∮**H**·d**L** must be the same. The displacement current between the plates makes this true: I_{d} = C dV/dt = I.

| Conduction current | Displacement current |
|---|---|
| Due to the motion of free charges | Due to a changing electric field |
| J = σE | J_{d} = ∂D/∂t = jωεE |
| In phase with E | Leads E by 90° |
| Large in conductors | Large in dielectrics and at high frequency |

**Ratio of the two:** |J_{c}|/|J_{d}| = **σ/(ωε)**. If this is much more than 1, the medium is a good conductor. If it is much less than 1, it is a good dielectric.

**Problem**

E = v/d and D = εv/d, so I_{d} = (εS/d) dv/dt

εS/d = 8.854 × 10^{−12} × 5 × 20 × 10^{−4}/(2 × 10^{−3}) = 44.27 pF

dv/dt = 100 × 10⁴ cos 10⁴t = 10⁶ cos 10⁴t V/s

**I_{d} = 44.3 cos 10⁴t μA**

## Maxwell's Equations :: Write Maxwell's equations in point form and integral form for time-varying fields, with their physical meaning. Write them for static fields, free space, a good conductor and time-harmonic fields. [10 marks]

**General equations for time-varying fields**

| Law | Point form | Integral form |
|---|---|---|
| Faraday's law | ∇×**E** = −∂**B**/∂t | ∮**E**·d**L** = −∫_{S}(∂**B**/∂t)·d**S** |
| Ampere's law (corrected) | ∇×**H** = **J** + ∂**D**/∂t | ∮**H**·d**L** = ∫_{S}(**J** + ∂**D**/∂t)·d**S** |
| Gauss's law (electric) | ∇·**D** = ρ_{v} | ∮_{S}**D**·d**S** = ∫_{vol}ρ_{v} dv |
| Gauss's law (magnetic) | ∇·**B** = 0 | ∮_{S}**B**·d**S** = 0 |

**Getting the integral forms:** integrate the first two equations over a surface and use **Stokes' theorem**; integrate the last two over a volume and use the **divergence theorem**.

**Physical meaning**

1. The emf around a closed path is equal to the rate of decrease of the magnetic flux through it.
2. The mmf around a closed path is equal to the conduction current plus the displacement current through it.
3. The electric flux leaving a closed surface is equal to the charge inside.
4. The net magnetic flux leaving any closed surface is zero; there is no single magnetic pole.

**Auxiliary equations:** **D** = ε**E**, **B** = μ**H**, **J** = σ**E**, **J** = ρ_{v}**v**

**For different media**

| Case | Condition | Faraday | Ampere | Gauss (electric) | Gauss (magnetic) |
|---|---|---|---|---|---|
| Static fields | ∂/∂t = 0 | ∇×**E** = 0 | ∇×**H** = **J** | ∇·**D** = ρ_{v} | ∇·**B** = 0 |
| Free space | ρ_{v} = 0, **J** = 0 | ∇×**E** = −∂**B**/∂t | ∇×**H** = ∂**D**/∂t | ∇·**D** = 0 | ∇·**B** = 0 |
| Good conductor | ρ_{v} = 0, J much larger than ∂D/∂t | ∇×**E** = −∂**B**/∂t | ∇×**H** = **J** | ∇·**D** = 0 | ∇·**B** = 0 |
| Time-harmonic (e^{jωt}) | ∂/∂t = jω | ∇×**E** = −jωμ**H** | ∇×**H** = (σ + jωε)**E** | ∇·**D** = ρ_{v} | ∇·**B** = 0 |

**Example:** in sea water σ = 4 S/m and ε_{r} = 81. At 1 MHz σ/(ωε) = 4/(2π × 10⁶ × 81 × 8.854 × 10^{−12}) = 888, so it behaves as a good conductor. The two currents are equal at 888 MHz.

## Wave Equation and Uniform Plane Wave :: What is a uniform plane wave? Derive the wave equations for E and H in free space from Maxwell's equations and obtain the velocity of propagation. [10 marks]

A **uniform plane wave** is a wave in which **E** and **H** lie in a plane normal to the direction of travel and have the same magnitude and phase at every point of that plane. **E**, **H** and the direction of travel are at right angles to each other (TEM wave).

:::fig Uniform plane wave travelling along z: E along x, H along y
type: draw
size: 460 118.4
arrow 70 53 384 53 navy
text 390 50.4 "z" left italic size=7.6
arrow 70 53 70 111 navy
text 62 106.4 "x" center italic size=7.6
arrow 70 53 44 31 navy
text 38 26.4 "y" center italic size=7.6
pline 70.0 53 72.6 58.2 75.2 63.4 77.8 68.5 80.4 73.3 83.0 77.9 85.6 82.1 88.2 86 90.8 89.4 93.4 92.4 96.0 94.8 98.6 96.7 101.2 98.1 103.8 98.8 106.4 99 109.0 98.5 111.6 97.5 114.2 95.9 116.8 93.7 119.4 91 122.0 87.8 124.6 84.1 127.2 80 129.8 75.6 132.4 70.9 135.0 66 137.6 60.8 140.2 55.6 142.8 50.4 145.4 45.2 148.0 40 150.6 35.1 153.2 30.4 155.8 26 158.4 21.9 161.0 18.2 163.6 15 166.2 12.3 168.8 10.1 171.4 8.5 174.0 7.5 176.6 7 179.2 7.2 181.8 7.9 184.4 9.3 187.0 11.2 189.6 13.6 192.2 16.6 194.8 20 197.4 23.9 200.0 28.1 202.6 32.7 205.2 37.5 207.8 42.6 210.4 47.8 213.0 53 215.6 58.2 218.2 63.4 220.8 68.5 223.4 73.3 226.0 77.9 228.6 82.1 231.2 86 233.8 89.4 236.4 92.4 239.0 94.8 241.6 96.7 244.2 98.1 246.8 98.8 249.4 99 252.0 98.5 254.6 97.5 257.2 95.9 259.8 93.7 262.4 91 265.0 87.8 267.6 84.1 270.2 80 272.8 75.6 275.4 70.9 278.0 66 280.6 60.8 283.2 55.6 285.8 50.4 288.4 45.2 291.0 40 293.6 35.1 296.2 30.4 298.8 26 301.4 21.9 304.0 18.2 306.6 15 309.2 12.3 311.8 10.1 314.4 8.5 317.0 7.5 319.6 7 322.2 7.2 324.8 7.9 327.4 9.3 330.0 11.2 332.6 13.6 335.2 16.6 337.8 20 340.4 23.9 343.0 28.1 345.6 32.7 348.2 37.5 350.8 42.6 353.4 47.8 356.0 53 navy thick
arrow 85.6 53 85.6 82.1 thin
arrow 114.2 53 114.2 95.9 thin
arrow 171.4 53 171.4 8.5 thin
arrow 200 53 200 28.1 thin
arrow 228.6 53 228.6 82.1 thin
arrow 257.2 53 257.2 95.9 thin
arrow 314.4 53 314.4 8.5 thin
arrow 343 53 343 28.1 thin
pline 70.0 53 70.3 51.1 70.7 49.1 71.1 47.3 71.6 45.5 72.2 43.8 72.9 42.2 73.9 40.8 75.0 39.5 76.3 38.4 77.8 37.5 79.6 36.8 81.6 36.3 83.9 36.1 86.4 36 89.2 36.2 92.3 36.6 95.6 37.2 99.1 38 102.9 39 106.9 40.2 111.1 41.5 115.4 43 120.0 44.6 124.6 46.4 129.4 48.2 134.2 50.1 139.1 52 143.9 54 148.8 55.9 153.6 57.8 158.4 59.6 163.0 61.4 167.6 63 171.9 64.5 176.1 65.8 180.1 67 183.9 68 187.4 68.8 190.7 69.4 193.8 69.8 196.6 70 199.1 69.9 201.4 69.7 203.4 69.2 205.2 68.5 206.7 67.6 208.0 66.5 209.1 65.2 210.1 63.8 210.8 62.2 211.4 60.5 211.9 58.7 212.3 56.9 212.7 54.9 213.0 53 213.3 51.1 213.7 49.1 214.1 47.3 214.6 45.5 215.2 43.8 215.9 42.2 216.9 40.8 218.0 39.5 219.3 38.4 220.8 37.5 222.6 36.8 224.6 36.3 226.9 36.1 229.4 36 232.2 36.2 235.3 36.6 238.6 37.2 242.1 38 245.9 39 249.9 40.2 254.1 41.5 258.4 43 263.0 44.6 267.6 46.4 272.4 48.2 277.2 50.1 282.1 52 286.9 54 291.8 55.9 296.6 57.8 301.4 59.6 306.0 61.4 310.6 63 314.9 64.5 319.1 65.8 323.1 67 326.9 68 330.4 68.8 333.7 69.4 336.8 69.8 339.6 70 342.1 69.9 344.4 69.7 346.4 69.2 348.2 68.5 349.7 67.6 351.0 66.5 352.1 65.2 353.1 63.8 353.8 62.2 354.4 60.5 354.9 58.7 355.3 56.9 355.7 54.9 356.0 53 red thick
text 112 104.4 "E" center bold size=7.6
text 80 22.4 "H" center bold size=7.6
:::

**Wave equation**

In free space ρ_{v} = 0 and **J** = 0. Maxwell's equations are

∇×**E** = −μ_{0} ∂**H**/∂t … (1)

∇×**H** = ε_{0} ∂**E**/∂t … (2)

∇·**E** = 0 and ∇·**H** = 0 … (3)

Take the curl of (1):

∇×∇×**E** = −μ_{0} ∂(∇×**H**)/∂t

Use the identity ∇×∇×**E** = ∇(∇·**E**) − ∇²**E** on the left, and (2) on the right:

∇(∇·**E**) − ∇²**E** = −μ_{0}ε_{0} ∂²**E**/∂t²

Since ∇·**E** = 0,

**∇²E = μ_{0}ε_{0} ∂²E/∂t²**

In the same way, taking the curl of (2),

**∇²H = μ_{0}ε_{0} ∂²H/∂t²**

These are the **wave equations** (Helmholtz equations) in free space.

**Uniform plane wave along z**

If **E** has only the component E_{x} and it changes only with z and t,

∂²E_{x}/∂z² = μ_{0}ε_{0} ∂²E_{x}/∂t²

A solution is E_{x} = E_{0} cos(ωt − βz) for a wave travelling in the +z direction, and E_{0} cos(ωt + βz) for one in the −z direction.

Substituting: β² = ω²μ_{0}ε_{0}, so **β = ω√(μ_{0}ε_{0})** rad/m (phase constant)

**Velocity:** a point of constant phase has ωt − βz = constant, so

v = dz/dt = ω/β = **1/√(μ_{0}ε_{0}) = 3 × 10⁸ m/s = c**

Wavelength λ = 2π/β = c/f.

**Magnetic field:** from (1), ∂E_{x}/∂z = −μ_{0} ∂H_{y}/∂t, which gives

H_{y} = E_{0}√(ε_{0}/μ_{0}) cos(ωt − βz)

**E_{x}/H_{y} = √(μ_{0}/ε_{0}) = 377 Ω**, the intrinsic impedance of free space. E and H are in phase.

## Problem on a Plane Wave :: A uniform plane wave in free space has E = 50 cos(10⁸t − βz) **a**_{x} V/m. Find the frequency, phase constant, wavelength, velocity, intrinsic impedance, H and the average power density. What changes in a lossless medium with ε_{r} = 4? [8 marks]

**In free space**

ω = 10⁸ rad/s

**Frequency** f = ω/2π = 10⁸/6.283 = **15.92 MHz**

**Velocity** v = c = **3 × 10⁸ m/s**

**Phase constant** β = ω/c = 10⁸/(3 × 10⁸) = **0.333 rad/m**

**Wavelength** λ = 2π/β = **18.85 m**

**Intrinsic impedance** η_{0} = √(μ_{0}/ε_{0}) = **377 Ω** (120π)

**Magnetic field:** the wave travels along +z and **E** is along x, so **H** is along y, because **a**_{x} × **a**_{y} = **a**_{z}.

H_{0} = E_{0}/η_{0} = 50/377 = 0.1326 A/m

**H = 0.133 cos(10⁸t − 0.333z) a_{y} A/m**

**Average power density**

P_{av} = E_{0}²/(2η_{0}) = 2500/(2 × 377) = **3.32 W/m²** along **a**_{z}

Power through an area of 2 m² normal to the wave = 6.63 W

**In a lossless medium with ε_{r} = 4 and μ_{r} = 1** (same frequency and E_{0})

| Quantity | Formula | Free space | ε_{r} = 4 |
|---|---|---|---|
| Velocity | c/√(μ_{r}ε_{r}) | 3 × 10⁸ m/s | 1.5 × 10⁸ m/s |
| β | ω√(με) | 0.333 rad/m | 0.667 rad/m |
| λ | 2π/β | 18.85 m | 9.42 m |
| η | 377√(μ_{r}/ε_{r}) | 377 Ω | 188.5 Ω |
| H_{0} | E_{0}/η | 0.133 A/m | 0.265 A/m |
| P_{av} | E_{0}²/2η | 3.32 W/m² | 6.63 W/m² |

The wave becomes slower and shorter in the dielectric, and **E** and **H** stay in phase because there is no loss.

## Poynting's Theorem :: State and prove Poynting's theorem. Define the Poynting vector and the average power density of a wave. [10 marks]

**Statement:** the net power flowing out of a given volume is equal to the rate of decrease of the energy stored in the electric and magnetic fields inside it, minus the ohmic power lost in it.

**Poynting vector**

**P = E × H** W/m²

It gives the instantaneous power density and the direction of power flow at a point. It is normal to both **E** and **H**.

:::fig Power balance in a volume v
type: draw
size: 460 100.4
poly 274 57.6 276.7 62.7 277.5 67.5 275.9 71.9 271.8 75.9 265.2 79.5 256.8 82.7 247.1 85.4 237 87.9 227 90 217.5 91.7 208.6 93 200 94 191.4 94.4 182.5 94.2 173 93.3 163 91.7 152.9 89.4 143.2 86.3 134.8 82.5 128.2 78.1 124.1 73.3 122.5 68.1 123.3 62.9 126 57.6 130 52.5 134.6 47.7 139.2 43.3 143.6 39.3 147.8 35.7 152.1 32.5 157 29.8 163 27.3 170.4 25.2 179.2 23.5 189.3 22.2 200 21.2 210.7 20.8 220.8 21 229.6 21.9 237 23.5 243 25.8 247.9 28.9 252.2 32.7 256.4 37.1 260.8 41.9 265.4 47.1 270 52.3 thin fill=blue
text 200 65 "stored electric and magnetic energy" center size=6.6
text 200 51 "ohmic loss J·E" center size=6.6
arrow 275.2 71.9 307.2 78 red
arrow 275.2 43.3 307.2 37.2 red
arrow 124.8 71.9 92.8 78 red
arrow 124.8 43.3 92.8 37.2 red
text 316 79 "P = E × H" left bold size=7.6
text 200 7 "surface S" center size=7
:::

**Proof**

Start with Maxwell's equation ∇×**H** = **J** + ∂**D**/∂t. Take the dot product with **E**:

**E**·(∇×**H**) = **E**·**J** + **E**·∂**D**/∂t … (1)

Use the vector identity ∇·(**E** × **H**) = **H**·(∇×**E**) − **E**·(∇×**H**), so

**E**·(∇×**H**) = **H**·(∇×**E**) − ∇·(**E** × **H**) … (2)

By Faraday's law ∇×**E** = −∂**B**/∂t. Putting this and (2) in (1),

−**H**·∂**B**/∂t − ∇·(**E** × **H**) = **J**·**E** + **E**·∂**D**/∂t

−∇·(**E** × **H**) = **J**·**E** + ε**E**·∂**E**/∂t + μ**H**·∂**H**/∂t

But ε**E**·∂**E**/∂t = ∂(½εE²)/∂t and μ**H**·∂**H**/∂t = ∂(½μH²)/∂t. So

−∇·(**E** × **H**) = **J**·**E** + ∂/∂t(½εE² + ½μH²)

Integrate over the volume and use the divergence theorem on the left side:

**−∮_{S} (E × H)·dS = ∫_{vol} J·E dv + (d/dt)∫_{vol} (½εE² + ½μH²) dv**

**Meaning of the terms**

- −∮(**E** × **H**)·d**S**: total power flowing **into** the volume
- ∫**J**·**E** dv: ohmic power lost as heat (or given by a source if negative)
- (d/dt)∫(½εE² + ½μH²) dv: rate of increase of the stored electric and magnetic energy

So power entering = power lost + rate of increase of stored energy. This is the law of conservation of energy for fields.

**Average power density**

For E_{x} = E_{0} cos(ωt − βz) and H_{y} = (E_{0}/η) cos(ωt − βz),

P_{z} = (E_{0}²/η) cos²(ωt − βz). The average of cos² over a cycle is ½:

**P_{av} = E_{0}²/(2η)** W/m²

With phasors, **P**_{av} = ½ Re(**E** × **H***). In a lossy medium P_{av} = [E_{0}²/(2|η|)] e^{−2αz} cos θ_{η}.

## Skin Effect :: What is skin effect? Derive an expression for the depth of penetration in a good conductor. Find the skin depth of copper (σ = 5.8 × 10⁷ S/m) at 50 Hz, 1 MHz and 10 GHz. [8 marks]

**Skin effect:** at high frequency the fields and the current in a conductor are crowded into a thin layer near its surface. The field falls very quickly with depth.

**Skin depth (δ)**, or depth of penetration, is the depth at which the field falls to 1/e, or 36.8%, of its value at the surface.

:::fig Field inside a good conductor: skin depth
type: draw
size: 460 105
poly 150 13 380 13 380 99 150 99 thin fill=cream
text 110 86.4 "air" center bold size=7.2
text 360 86.4 "conductor σ, μ" right bold size=7.2
arrow 100 19 392 19 navy
text 396 16.4 "z" left italic size=7.6
pline 150.0 83 152.1 80.4 154.2 77.8 156.3 75.4 158.4 73.1 160.5 70.9 162.6 68.7 164.7 66.7 166.8 64.7 168.9 62.9 171.0 61.1 173.1 59.3 175.2 57.7 177.3 56.1 179.4 54.5 181.5 53.1 183.6 51.7 185.7 50.3 187.8 49.1 189.9 47.8 192.0 46.6 194.1 45.5 196.2 44.4 198.3 43.4 200.4 42.4 202.5 41.4 204.6 40.5 206.7 39.6 208.8 38.7 210.9 37.9 213.0 37.2 215.1 36.4 217.2 35.7 219.3 35 221.4 34.3 223.5 33.7 225.6 33.1 227.7 32.5 229.8 32 231.9 31.4 234.0 30.9 236.1 30.4 238.2 30 240.3 29.5 242.4 29.1 244.5 28.7 246.6 28.3 248.7 27.9 250.8 27.5 252.9 27.2 255.0 26.8 257.1 26.5 259.2 26.2 261.3 25.9 263.4 25.6 265.5 25.4 267.6 25.1 269.7 24.8 271.8 24.6 273.9 24.4 276.0 24.1 278.1 23.9 280.2 23.7 282.3 23.5 284.4 23.4 286.5 23.2 288.6 23 290.7 22.8 292.8 22.7 294.9 22.5 297.0 22.4 299.1 22.2 301.2 22.1 303.3 22 305.4 21.9 307.5 21.7 309.6 21.6 311.7 21.5 313.8 21.4 315.9 21.3 318.0 21.2 320.1 21.1 322.2 21 324.3 21 326.4 20.9 328.5 20.8 330.6 20.7 332.7 20.7 334.8 20.6 336.9 20.5 339.0 20.5 341.1 20.4 343.2 20.3 345.3 20.3 347.4 20.2 349.5 20.2 351.6 20.1 353.7 20.1 355.8 20 357.9 20 360.0 20 362.1 19.9 364.2 19.9 366.3 19.8 368.4 19.8 370.5 19.8 navy thick
line 200 19 200 42.5 hidden
text 146 80.4 "E0" right bold size=7.6
text 205 42.4 "0.368 E0" left size=7.2
dim 150 7 200 7 "δ"
arrow 108 53 140 53 red
text 122 58.4 "wave" center size=7
:::

**Derivation**

For a wave in a conducting medium the propagation constant is

γ = α + jβ = √[jωμ(σ + jωε)]

In a good conductor σ is much larger than ωε, so jωε can be neglected:

γ = √(jωμσ)

√j = 1∠45° = (1 + j)/√2, so

γ = (1 + j)√(ωμσ/2) = (1 + j)√(πfμσ)

**α = β = √(πfμσ)**

The field inside the conductor is

E_{x} = E_{0} e^{−αz} cos(ωt − βz) = E_{0} e^{−z√(πfμσ)} cos(ωt − z√(πfμσ))

It falls to e^{−1}E_{0} when αz = 1, that is at z = δ:

**δ = 1/α = 1/√(πfμσ)**

- δ becomes smaller when the frequency, the permeability or the conductivity increases.
- At z = δ the power density, which goes as E², has fallen to e^{−2} = 13.5%. After 4 to 5 skin depths the field is less than 1–2%.
- In the conductor λ = 2πδ and the velocity v = ωδ, both very small.
- The intrinsic impedance is η = (1 + j)/(σδ), so **H** lags **E** by 45°.

**Problem (copper, μ = μ_{0})**

δ = 1/√(π × 4π × 10^{−7} × 5.8 × 10⁷ × f) = 0.0661/√f m

| Frequency | Skin depth |
|---|---|
| 50 Hz | **9.35 mm** |
| 1 MHz | **66.1 μm** |
| 10 GHz | **0.661 μm** |

**Practical results**

- High-frequency conductors are made hollow or are silver plated, because the inside carries almost no current.
- Stranded (litz) wire is used to reduce the AC resistance.
- A thin metal sheet is a good shield at radio frequencies.
