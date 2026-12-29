---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 1
title: Coulomb's Law, Electric Field Intensity and Flux Density
syllabus: Revision of vector calculus. Coulomb's law, electric field intensity and flux density: experimental law of Coulomb, electric field intensity, field due to continuous volume charge distribution, field of a line charge, field due to a sheet of charge, electric flux density, numerical problems. (Text: W. H. Hayt and J. A. Buck, Engineering Electromagnetics)
---

# 1.1 Revision of Vector Calculus

Electric and magnetic fields have a value and a direction at every point of space. **Vector analysis** is the short language used to write their laws.

- **Scalar:** a quantity with magnitude only. Examples: charge, potential, energy, temperature.
- **Vector:** a quantity with magnitude and direction. Examples: force, **E**, **D**, **H**, velocity.
- **Field:** a quantity that has a value at every point of a region. Potential is a scalar field and **E** is a vector field.
- **Unit vector:** a vector of magnitude 1. The unit vector along **A** is **a**_{A} = **A**/A, where A = √(A_{x}² + A_{y}² + A_{z}²).

## 1.1.1 Products of vectors

| Product | Formula | Meaning and use |
|---|---|---|
| Dot (scalar) **A**·**B** | AB cos θ = A_{x}B_{x} + A_{y}B_{y} + A_{z}B_{z} | A scalar. Zero when the vectors are at right angles. Used for work and flux |
| Cross (vector) **A** × **B** | AB sin θ **a**_{N} | A vector normal to both, by the right-hand rule. Zero when they are parallel. Used for magnetic force |
| Projection of **A** on **a**_{B} | **A**·**a**_{B} | Component of **A** in the direction of **B** |

In rectangular coordinates

**A × B = (A_{y}B_{z} − A_{z}B_{y})a_{x} + (A_{z}B_{x} − A_{x}B_{z})a_{y} + (A_{x}B_{y} − A_{y}B_{x})a_{z}**

The unit vectors follow the cycle x → y → z → x: **a**_{x} × **a**_{y} = **a**_{z}, **a**_{y} × **a**_{z} = **a**_{x} and **a**_{z} × **a**_{x} = **a**_{y}. The reverse order gives a minus sign.

:::note Example 1 (Dot and cross products)
**Question.** For **A** = 3**a**_{x} + 4**a**_{y} − 2**a**_{z} and **B** = 2**a**_{x} − **a**_{y} + 2**a**_{z} find **A**·**B**, **A** × **B** and the angle between them.

**Solution.** **A**·**B** = 6 − 4 − 4 = **−2**

**A** × **B** = (4 × 2 − (−2)(−1))**a**_{x} + ((−2) × 2 − 3 × 2)**a**_{y} + (3 × (−1) − 4 × 2)**a**_{z} = **6a_{x} − 10a_{y} − 11a_{z}**

A = √29 = 5.385 and B = √9 = 3, so cos θ = −2/(5.385 × 3) = −0.1238 and **θ = 97.1°**

Check: the cross product is normal to **A**, because 6 × 3 − 10 × 4 + (−11)(−2) = 18 − 40 + 22 = 0.
:::

## 1.1.2 Coordinate systems

:::fig The three coordinate systems
type: draw
size: 460 135
arrow 80 51.6 55.8 33.1 thin
text 50.8 26.5 "x" center size=7.4
arrow 80 51.6 130.6 51.6 thin
text 136.6 48 "y" center size=7.4
arrow 80 51.6 80 128.6 thin
text 74 123 "z" center size=7.4
line 80 51.6 116 37.6 cons
line 116 37.6 116 101.6 cons
dot 116 101.6
text 120 103 "P" left bold size=7.6
line 61.4 37.6 116 37.6 cons
line 133 51.6 116 37.6 cons
text 119 29 "(x, y, 0)" left size=6.8
text 120 69 "z" left bold size=7.4
arrow 224 51.6 199.8 33.1 thin
text 194.8 26.5 "x" center size=7.4
arrow 224 51.6 274.6 51.6 thin
text 280.6 48 "y" center size=7.4
arrow 224 51.6 224 128.6 thin
text 218 123 "z" center size=7.4
line 224 51.6 260 37.6 cons
line 260 37.6 260 101.6 cons
dot 260 101.6
text 264 103 "P" left bold size=7.6
text 244 34 "ρ" center bold size=7.6
text 264 69 "z" left bold size=7.4
pline 213.0 43.2 214.6 42.5 216.1 41.8 217.7 41.2 219.2 40.6 220.7 40 222.1 39.6 223.4 39.2 224.8 38.9 226.0 38.8 227.1 38.7 228.2 38.8 229.2 38.9 230.1 39.2 230.8 39.6 231.5 40 232.0 40.6 232.4 41.2 232.8 41.8 232.9 42.5 233.0 43.2 red
text 225 27 "φ" center bold size=7.4
arrow 366 51.6 341.8 33.1 thin
text 336.8 26.5 "x" center size=7.4
arrow 366 51.6 416.6 51.6 thin
text 422.6 48 "y" center size=7.4
arrow 366 51.6 366 128.6 thin
text 360 123 "z" center size=7.4
line 366 51.6 402 37.6 cons
line 402 37.6 402 101.6 cons
dot 402 101.6
text 406 103 "P" left bold size=7.6
arrow 366 51.6 401 100.6 navy
text 387 71 "r" center bold size=7.6
pline 366.0 71.6 367.2 71.6 368.5 71.4 369.7 71.2 370.9 71 372.1 70.6 373.3 70.2 374.5 69.7 375.6 69.2 376.7 68.5 377.7 67.8 red
text 374 77 "θ" center bold size=7.4
pline 355.0 43.2 356.6 42.5 358.1 41.8 359.7 41.2 361.2 40.6 362.7 40 364.1 39.6 365.4 39.2 366.8 38.9 368.0 38.8 369.1 38.7 370.2 38.8 371.2 38.9 372.1 39.2 372.8 39.6 373.5 40 374.0 40.6 374.4 41.2 374.8 41.8 374.9 42.5 375.0 43.2 red
text 367 27 "φ" center bold size=7.4
text 88 7 "Rectangular (x, y, z)" center bold size=7.6
text 232 7 "Cylindrical (ρ, φ, z)" center bold size=7.6
text 374 7 "Spherical (r, θ, φ)" center bold size=7.6
:::

The system is chosen to suit the shape of the charge: rectangular for sheets and boxes, cylindrical for wires and cables, and spherical for point charges and spheres.

| Item | Rectangular | Cylindrical | Spherical |
|---|---|---|---|
| Coordinates | x, y, z | ρ, φ, z | r, θ, φ |
| Unit vectors | **a**_{x}, **a**_{y}, **a**_{z} | **a**_{ρ}, **a**_{φ}, **a**_{z} | **a**_{r}, **a**_{θ}, **a**_{φ} |
| Length element d**L** | dx **a**_{x} + dy **a**_{y} + dz **a**_{z} | dρ **a**_{ρ} + ρ dφ **a**_{φ} + dz **a**_{z} | dr **a**_{r} + r dθ **a**_{θ} + r sin θ dφ **a**_{φ} |
| Common surface dS | dx dy | ρ dφ dz (curved side) | r² sin θ dθ dφ |
| Volume dv | dx dy dz | ρ dρ dφ dz | r² sin θ dr dθ dφ |

**Change of coordinates**

- Cylindrical to rectangular: x = ρ cos φ, y = ρ sin φ, z = z
- Rectangular to cylindrical: ρ = √(x² + y²), φ = tan^{−1}(y/x)
- Spherical to rectangular: x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ
- Rectangular to spherical: r = √(x² + y² + z²), θ = cos^{−1}(z/r), φ = tan^{−1}(y/x)

**Change of a vector.** The component in a new direction is the dot product of the vector with the new unit vector. For the cylindrical system

A_{ρ} = A_{x} cos φ + A_{y} sin φ and A_{φ} = −A_{x} sin φ + A_{y} cos φ, with A_{z} unchanged.

:::note Example 2 (Change of coordinates)
**Question.** (a) Give the point P(3, 4, 5) in cylindrical and spherical coordinates. (b) Write **G** = y **a**_{x} − x **a**_{y} in cylindrical coordinates.

**Solution.** (a) ρ = √(9 + 16) = 5, φ = tan^{−1}(4/3) = 53.13°, z = 5. So P is **(5, 53.13°, 5)** in cylindrical form.

r = √(9 + 16 + 25) = 7.071 and θ = cos^{−1}(5/7.071) = 45°. So P is **(7.071, 45°, 53.13°)** in spherical form.

(b) Put x = ρ cos φ and y = ρ sin φ.

G_{ρ} = y cos φ − x sin φ = ρ sin φ cos φ − ρ cos φ sin φ = 0

G_{φ} = −y sin φ − x cos φ = −ρ(sin²φ + cos²φ) = −ρ

**G = −ρ a_{φ}**. The field goes round the z axis in circles.
:::

## 1.1.3 Gradient, divergence and curl

**The operator del**

∇ = **a**_{x} ∂/∂x + **a**_{y} ∂/∂y + **a**_{z} ∂/∂z

| Operation | Formula in rectangular coordinates | Result | Physical meaning |
|---|---|---|---|
| Gradient ∇V | (∂V/∂x)**a**_{x} + (∂V/∂y)**a**_{y} + (∂V/∂z)**a**_{z} | Vector | Direction and value of the greatest rate of increase of a scalar |
| Divergence ∇·**A** | ∂A_{x}/∂x + ∂A_{y}/∂y + ∂A_{z}/∂z | Scalar | Net outward flux per unit volume; positive at a source, negative at a sink |
| Curl ∇×**A** | (∂A_{z}/∂y − ∂A_{y}/∂z)**a**_{x} + (∂A_{x}/∂z − ∂A_{z}/∂x)**a**_{y} + (∂A_{y}/∂x − ∂A_{x}/∂y)**a**_{z} | Vector | Circulation per unit area; shows rotation of the field |

A field with zero divergence is **solenoidal**; a field with zero curl is **irrotational** (conservative).

In the other two systems the scale factors of the coordinates enter the formulas:

- Gradient, cylindrical: ∇V = (∂V/∂ρ)**a**_{ρ} + (1/ρ)(∂V/∂φ)**a**_{φ} + (∂V/∂z)**a**_{z}
- Divergence, cylindrical: ∇·**A** = (1/ρ) ∂(ρA_{ρ})/∂ρ + (1/ρ) ∂A_{φ}/∂φ + ∂A_{z}/∂z
- Gradient, spherical: ∇V = (∂V/∂r)**a**_{r} + (1/r)(∂V/∂θ)**a**_{θ} + [1/(r sin θ)](∂V/∂φ)**a**_{φ}
- Divergence, spherical: ∇·**A** = (1/r²) ∂(r²A_{r})/∂r + [1/(r sin θ)] ∂(A_{θ} sin θ)/∂θ + [1/(r sin θ)] ∂A_{φ}/∂φ

**Two useful identities:** ∇ × (∇V) = 0 for any scalar V, and ∇·(∇ × **A**) = 0 for any vector **A**.

### Example 3: Gradient, divergence and curl

**Question.** For **A** = x²y **a**_{x} + y²z **a**_{y} + z²x **a**_{z} find the divergence and the curl at (1, 2, 3). Find the gradient of V = x²yz at the same point.

**Solution.**

**Divergence at (1, 2, 3)**

∇·**A** = 2xy + 2yz + 2zx = 4 + 12 + 6 = **22**

**Curl at (1, 2, 3)**

∇×**A** = (0 − y²)**a**_{x} + (0 − z²)**a**_{y} + (0 − x²)**a**_{z} = **−4a_{x} − 9a_{y} − a_{z}**

**Gradient at (1, 2, 3)**

∇V = 2xyz **a**_{x} + x²z **a**_{y} + x²y **a**_{z} = **12a_{x} + 3a_{y} + 2a_{z}**

# 1.2 Coulomb's Law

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

### Example 4: Force between two charges

**Question.** Q_{1} = 40 μC is at A(1, 1, 0) and Q_{2} = −60 μC is at B(3, 3, 1) m in free space. Find the force on Q_{2}.

**Solution.**

**R**_{12} = (3 − 1)**a**_{x} + (3 − 1)**a**_{y} + (1 − 0)**a**_{z} = 2**a**_{x} + 2**a**_{y} + **a**_{z}

R_{12} = √(4 + 4 + 1) = 3 m

**a**_{12} = (2**a**_{x} + 2**a**_{y} + **a**_{z})/3

**F**_{2} = [Q_{1}Q_{2}/(4πε_{0}R²)] **a**_{12} = 9 × 10⁹ × (40 × 10^{−6})(−60 × 10^{−6})/9 × **a**_{12} = −2.4 **a**_{12}

**F_{2} = −1.6a_{x} − 1.6a_{y} − 0.8a_{z} N**

The magnitude is **2.4 N**. The force on Q_{2} is towards Q_{1}, because the charges have opposite signs.

### Example 5: Four charges and symmetry

**Question.** Four charges of 20 μC each are at (±3, 0, 0) and (0, ±3, 0) m. Find the force on a 50 μC charge at (0, 0, 4) m.

**Solution.**

Distance from each charge to the point P(0, 0, 4): R = √(3² + 4²) = 5 m

Force due to one charge: F = 9 × 10⁹ × 20 × 10^{−6} × 50 × 10^{−6}/25 = 0.36 N

The four horizontal components cancel in pairs because of symmetry. Only the z components add:

F_{z} for one charge = 0.36 × (4/5) = 0.288 N

**F = 4 × 0.288 a_{z} = 1.152a_{z} N**

**Check with vectors for the charge at (3, 0, 0):** **R** = −3**a**_{x} + 4**a**_{z}; **F** = 0.36(−0.6**a**_{x} + 0.8**a**_{z}) = −0.216**a**_{x} + 0.288**a**_{z}. The charge at (−3, 0, 0) gives +0.216**a**_{x} + 0.288**a**_{z}, so the x components cancel.

:::note Example 6 (Three charges at the corners of a triangle)
**Question.** Three equal charges of 10 μC are at the corners of an equilateral triangle of side 0.5 m in air. Find the force on each.

**Solution.** The force between any two charges is F = 9 × 10⁹ × (10 × 10^{−6})²/0.5² = 3.6 N.

Two such forces act on each charge, with 60° between them. The resultant is

F_{R} = √(F² + F² + 2F² cos 60°) = √3 F = 1.732 × 3.6 = **6.24 N**, directed away from the centre of the triangle.
:::

# 1.3 Electric Field Intensity

**Electric field intensity E** at a point is the force per unit positive test charge placed at that point.

**E = F/Q_{t}** in V/m (or N/C)

**Field of a point charge Q**

**E = [Q/(4πε_{0}R²)] a_{R}**

It is directed away from a positive charge and falls as 1/R².

**Field of n point charges**

**E = Σ [Q_{m}/(4πε_{0}|r − r_{m}|²)] a_{m}**

:::note Example 7 (Field of two unlike charges)
**Question.** 10 nC is at the origin and −20 nC is at (0, 3, 0) m. Find **E** at (4, 0, 0) m, and the point where the field of 4 μC at x = 0 and 9 μC at x = 5 m is zero.

**Solution.** From the first charge, R = 4 m along **a**_{x}: E_{1} = 9 × 10⁹ × 10 × 10^{−9}/16 = 5.625, so **E**_{1} = 5.625**a**_{x} V/m.

From the second charge, **R** = 4**a**_{x} − 3**a**_{y} and R = 5 m: E = 9 × 10⁹ × (−20 × 10^{−9})/25 = −7.2 V/m, so **E**_{2} = −7.2(0.8**a**_{x} − 0.6**a**_{y}) = −5.76**a**_{x} + 4.32**a**_{y}.

**E = −0.135a_{x} + 4.32a_{y} V/m**

*Zero field:* between two like charges the fields oppose. At the distance x from the first, 4/x² = 9/(5 − x)², so 2(5 − x) = 3x and **x = 2 m**.
:::

## 1.3.1 Field of a continuous volume charge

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

### Example 8: Total charge in a volume

**Question.** Find the total charge in the cylinder 0 ≤ ρ ≤ 2 m, 0 ≤ z ≤ 3 m if ρ_{v} = 5ρ²z μC/m³.

**Solution.**

Q = ∫∫∫ 5ρ²z × ρ dρ dφ dz μC

= 5 × [ρ⁴/4]_{0}^{2} × [φ]_{0}^{2π} × [z²/2]_{0}^{3}

= 5 × 4 × 2π × 4.5 = 565.5 μC

**Q = 565.5 μC**

# 1.4 Field of a Line Charge

## 1.4.1 Infinite line charge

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

### Example 9: Field of a line charge

**Question.** A line charge of 20 nC/m lies along the z axis. Find **E** at (3, 4, 5) m.

**Solution.**

The perpendicular distance of (3, 4, 5) from the z axis is ρ = √(3² + 4²) = 5 m.

E = ρ_{L}/(2πε_{0}ρ) = 18 × 10⁹ × 20 × 10^{−9}/5 = **72 V/m**

**a**_{ρ} = (3**a**_{x} + 4**a**_{y})/5 = 0.6**a**_{x} + 0.8**a**_{y}

**E = 43.2a_{x} + 57.6a_{y} V/m**

:::note Example 10 (Two parallel line charges)
**Question.** Two infinite lines are parallel to the z axis. One carries +8 nC/m and passes through (2, 0), the other carries −8 nC/m and passes through (−2, 0). Find **E** at (0, 3, z).

**Solution.** From the positive line, **ρ**_{1} = −2**a**_{x} + 3**a**_{y} and ρ_{1}² = 13. Write E = ρ_{L}**ρ**/(2πε_{0}ρ²), with 1/(2πε_{0}) = 18 × 10⁹:

**E**_{1} = 18 × 8(−2**a**_{x} + 3**a**_{y})/13 = −22.15**a**_{x} + 33.23**a**_{y}

From the negative line, **ρ**_{2} = 2**a**_{x} + 3**a**_{y}: **E**_{2} = −22.15**a**_{x} − 33.23**a**_{y}

**E = −44.3a_{x} V/m**. The y parts cancel, and the field points from the positive line to the negative line.
:::

## 1.4.2 Ring of charge

:::fig Ring of charge and the field on its axis
type: draw
size: 460 124
pline 262.0 22 261.7 23.6 260.6 25.1 259.0 26.6 256.6 28.1 253.7 29.5 250.2 30.8 246.1 32 241.5 33.1 236.4 34.1 231.0 35 225.2 35.7 219.2 36.3 212.9 36.7 206.5 36.9 200.0 37 193.5 36.9 187.1 36.7 180.8 36.3 174.8 35.7 169.0 35 163.6 34.1 158.5 33.1 153.9 32 149.8 30.8 146.3 29.5 143.4 28.1 141.0 26.6 139.4 25.1 138.3 23.6 138.0 22 138.3 20.4 139.4 18.9 141.0 17.4 143.4 15.9 146.3 14.5 149.8 13.2 153.9 12 158.5 10.9 163.6 9.9 169.0 9 174.8 8.3 180.8 7.7 187.1 7.3 193.5 7.1 200.0 7 206.5 7.1 212.9 7.3 219.2 7.7 225.2 8.3 231.0 9 236.4 9.9 241.5 10.9 246.1 12 250.2 13.2 253.7 14.5 256.6 15.9 259.0 17.4 260.6 18.9 261.7 20.4 262.0 22 navy thick
line 200 8 200 118 center
dot 200 86
text 192 85.4 "P" right bold size=7.6
dot 200 22
line 200 22 262 22 cons
text 232 25.4 "a" center bold size=7.6
poly 258 18 266 18 266 27 258 27 thin fill=pink
text 271 19.4 "dQ = ρ_{L}a dφ" left size=7.4
arrow 260 26 202 84.5 thin
text 240 57.4 "R" left bold size=7.6
arrow 200 86 174 112 red
text 168 107.4 "dE" right bold size=7.6
arrow 200 86 200 112 red
text 206 105.4 "dE_{z}" left bold size=7.6
dim 126 22 126 86 "z"
:::

A ring of radius a in the plane z = 0 carries a uniform charge ρ_{L}. Take a point P on its axis at the height z. The element dQ = ρ_{L}a dφ is at the distance R = √(a² + z²) from P. The parts of d**E** normal to the axis cancel in opposite pairs. Along the axis

dE_{z} = [ρ_{L}a dφ/(4πε_{0}R²)] × (z/R)

Nothing changes with φ, so the integral from 0 to 2π gives

**E = [ρ_{L}az/(2ε_{0}(a² + z²)^{3/2})] a_{z}**

- At the centre (z = 0) the field is zero.
- Far away (z much greater than a) it becomes Q/(4πε_{0}z²), with Q = 2πaρ_{L}, like a point charge.
- The field is greatest at z = a/√2.

:::note Example 11 (Ring of charge)
**Question.** A ring of radius 0.3 m carries 10 nC/m. Find **E** on the axis 0.4 m from the centre.

**Solution.** a² + z² = 0.09 + 0.16 = 0.25, and 0.25^{3/2} = 0.125.

E = 10 × 10^{−9} × 0.3 × 0.4/(2 × 8.854 × 10^{−12} × 0.125) = **542 V/m** along the axis, away from the ring.
:::

# 1.5 Field of a Sheet of Charge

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

:::note Example 12 (Three parallel sheets)
**Question.** Infinite sheets of 4, −2 and 6 nC/m² are at z = 0, 3 and 6 m in free space. Find **E** at z = −1, 1, 4 and 8 m.

**Solution.** Each sheet gives ρ_{s}/(2ε_{0}) = 56.47 V/m for every nC/m². The direction is +**a**_{z} above the sheet and −**a**_{z} below it.

| Point | Sum of the sheets (nC/m²) | E (V/m) |
|---|---|---|
| z = −1 (below all) | −4 + 2 − 6 = −8 | **−451.8 a_{z}** |
| z = 1 | +4 + 2 − 6 = 0 | **0** |
| z = 4 | +4 − 2 − 6 = −4 | **−225.9 a_{z}** |
| z = 8 (above all) | +4 − 2 + 6 = 8 | **451.8 a_{z}** |
:::

## 1.5.1 Comparison of the fields

| Charge | E | Change with distance |
|---|---|---|
| Point charge Q | Q/(4πε_{0}r²) | 1/r² |
| Infinite line ρ_{L} | ρ_{L}/(2πε_{0}ρ) | 1/ρ |
| Infinite sheet ρ_{s} | ρ_{s}/(2ε_{0}) | Constant |
| Ring on its axis | ρ_{L}az/[2ε_{0}(a² + z²)^{3/2}] | Zero at the centre, 1/z² far away |

# 1.6 Electric Flux Density

**Electric flux (ψ):** the total number of lines of electric flux that leave a charge. By Faraday's experiment the flux from a closed surface is equal to the charge inside: **ψ = Q** coulomb. It does not depend on the medium.

**Electric flux density (D):** the flux per unit area through a surface normal to the flux lines, in C/m². It is a vector in the direction of the flux lines.

**Relation between D and E**

For a point charge Q at the centre of a sphere of radius r, the flux Q passes normally and uniformly through the area 4πr²:

**D** = [Q/(4πr²)] **a**_{r}

The electric field at the same distance is **E** = [Q/(4πε_{0}r²)] **a**_{r}. Comparing,

**D = ε_{0}E** in free space, and **D = ε_{0}ε_{r}E** in a dielectric.

This holds for any charge distribution. For an infinite line D = ρ_{L}/(2πρ), and for an infinite sheet D = ρ_{s}/2.

### Example 13: D and E of three charges

**Question.** A point charge of 50 nC is at the origin, a line charge of 6 nC/m lies along the x axis and a sheet of 2 nC/m² is at z = −2 m. Find **D** and **E** at P(0, 3, 4) m.

**Solution.**

Point charge: **R** = 3**a**_{y} + 4**a**_{z}, R = 5 m

**D**_{Q} = Q**R**/(4πR³) = 50(3**a**_{y} + 4**a**_{z})/(4π × 125) = 0.0955**a**_{y} + 0.1273**a**_{z} nC/m²

Line along x: the perpendicular vector from the line to P is 3**a**_{y} + 4**a**_{z}, ρ = 5 m

**D**_{L} = 6(3**a**_{y} + 4**a**_{z})/(2π × 25) = 0.1146**a**_{y} + 0.1528**a**_{z} nC/m²

Sheet at z = −2: P is above it, so **D**_{S} = (2/2)**a**_{z} = 1**a**_{z} nC/m²

**D = 0.210a_{y} + 1.280a_{z} nC/m²**

**E = D/ε_{0} = 23.7a_{y} + 144.6a_{z} V/m**

:::note Example 14 (Flux through a part of a sphere)
**Question.** A 40 μC point charge is at the origin. Find D at r = 0.5 m and the flux through (a) the plane z = 2 m, (b) the part 0 ≤ θ ≤ 60° of a sphere of radius 0.5 m.

**Solution.** D = Q/(4πr²) = 40/(4π × 0.25) = **12.73 μC/m²**, along **a**_{r}.

(a) Half of the lines go upwards and cross the plane: **20 μC**.

(b) Area of the cap = 2πr²(1 − cos 60°) = πr², which is one quarter of 4πr². Flux = 40/4 = **10 μC**. The radius does not matter.
:::

:::note Common mistakes in this module
- Using R in place of the unit vector. The direction is **R**/R, so with **R** in the numerator the denominator has R³.
- Taking the vector from the field point to the charge. **R** always goes from the source to the field point.
- Using the full distance r for a line charge. The distance ρ is measured normal to the line.
- Forgetting the factor ρ or r² sin θ in the volume element when the total charge is found.
- Adding the magnitudes of the fields. Fields add as vectors, component by component.
:::

# 1.7 Practice (with answers)

:::panel
1. Find the unit vector along 2**a**_{x} − **a**_{y} + 3**a**_{z}. **Answer:** 0.535**a**_{x} − 0.267**a**_{y} + 0.802**a**_{z}
2. Write the point (−2, 2, 1) in cylindrical coordinates. **Answer:** (2.83, 135°, 1)
3. Find the gradient of V = x²y + yz at (1, 2, 3). **Answer:** 4**a**_{x} + 4**a**_{y} + 2**a**_{z}
4. Two charges of 2 μC and 5 μC are 10 cm apart in air. Find the force. **Answer:** 9 N, repulsion
5. A line charge of 10 nC/m is along the z axis. Find E at ρ = 2 m. **Answer:** 90 V/m
6. Find E near an infinite sheet of 10 nC/m². **Answer:** 564.7 V/m
7. Find D at 3 m from a 90 nC point charge. **Answer:** 0.796 nC/m²
:::

# Quick Revision

:::panel
- **A**·**B** = AB cos θ is a scalar; **A** × **B** = AB sin θ **a**_{N} is a vector.
- Volume elements: dx dy dz; ρ dρ dφ dz; r² sin θ dr dθ dφ.
- Gradient: greatest rate of increase. Divergence: outward flux per unit volume. Curl: circulation per unit area.
- Coulomb's law: **F** = Q_{1}Q_{2}**a**_{12}/(4πε_{0}R²), with 1/(4πε_{0}) = 9 × 10⁹.
- **E** = **F**/Q. Point 1/r², line 1/ρ, sheet constant.
- Line: E = ρ_{L}/(2πε_{0}ρ). Sheet: E = ρ_{s}/(2ε_{0}). Between ±ρ_{s} sheets: E = ρ_{s}/ε_{0}.
- **D** = ε**E**. The flux from a charge Q is Q coulomb in any medium.
:::

# 1.8 Important Exam Questions

:::panel
1. Explain gradient, divergence and curl with their physical meaning.
2. State and explain Coulomb's law in vector form. Extend it to n point charges.
3. Define electric field intensity. Derive the field due to a continuous volume charge distribution.
4. Derive the expression for **E** due to an infinite line charge.
5. Derive the expression for **E** due to an infinite sheet of charge.
6. Define electric flux density and obtain the relation between **D** and **E**.
7. Find **E** or **D** at a point due to a point charge, a line charge and a sheet acting together.
:::
