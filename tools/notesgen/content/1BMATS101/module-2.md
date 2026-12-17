---
code: 1BMATS101
subject: Calculus and Linear Algebra
scheme: VTU 2025 Scheme
module: 2
title: Vector Calculus
syllabus: Scalar and vector fields, gradient, directional derivatives, divergence and curl - physical interpretation, solenoidal vector fields, irrotational vector fields and scalar potential. Introduction to polar coordinates and polar curves. Curvilinear coordinates: scale factors, base vectors, cylindrical polar coordinates, spherical polar coordinates, transformation between cartesian and curvilinear systems, orthogonality.
---

# 2.1 Scalar and Vector Fields

**Scalar point function (scalar field):** if to each point (x, y, z) of a region R there corresponds a **scalar** φ(x, y, z), then φ is called a scalar point function and the region is a **scalar field**. Examples: the temperature at each point of a room, the pressure in the atmosphere, the potential φ = x^{2}y + z.

**Vector point function (vector field):** if to each point (x, y, z) of a region there corresponds a **vector** F(x, y, z), then F is a vector point function and the region is a **vector field**. Examples: the velocity of a flowing fluid at each point, the gravitational or electric field, F = x^{2} i + yz j + xy k.

A vector field in three dimensions is written F = F_{1} i + F_{2} j + F_{3} k, where F_{1}, F_{2}, F_{3} are scalar functions of x, y, z and i, j, k are the unit vectors along the coordinate axes. (In these notes, F, i, j, k, a and n denote vectors.)

## 2.1.1 The vector differential operator ∇

The operator **∇ (del or nabla)** is defined as

**∇ = i ∂/∂x + j ∂/∂y + k ∂/∂z**

It acts on scalar and vector fields in three ways, giving the **gradient**, **divergence** and **curl**:

| Operation | Acts on | Result | Formula |
|---|---|---|---|
| Gradient ∇φ | Scalar field φ | Vector | (∂φ/∂x) i + (∂φ/∂y) j + (∂φ/∂z) k |
| Divergence ∇ · F | Vector field F | Scalar | ∂F_{1}/∂x + ∂F_{2}/∂y + ∂F_{3}/∂z |
| Curl ∇ × F | Vector field F | Vector | determinant of (i, j, k ; ∂/∂x, ∂/∂y, ∂/∂z ; F_{1}, F_{2}, F_{3}) |

# 2.2 Gradient and Directional Derivative

## 2.2.1 Gradient

The **gradient** of a scalar field φ(x, y, z) is the vector

**grad φ = ∇φ = (∂φ/∂x) i + (∂φ/∂y) j + (∂φ/∂z) k**

**Physical interpretation:**

- ∇φ points in the direction in which φ **increases most rapidly**, and its magnitude |∇φ| is the **maximum rate of increase** of φ.
- ∇φ is **normal (perpendicular) to the level surface** φ(x, y, z) = c through the point. So the **unit normal** to a surface φ = c is **n = ∇φ / |∇φ|**.
- Example: if φ is temperature, heat flows in the direction of −∇φ (from hot to cold).

## 2.2.2 Directional derivative

The **directional derivative** of φ at a point in the direction of a vector a is the rate of change of φ in that direction:

**D_{a}φ = ∇φ · (a / |a|)**

It is greatest in the direction of ∇φ, and the **maximum directional derivative = |∇φ|**.

:::fig Meaning of the gradient
type: cards
cols: 3
Direction | grad φ points where φ increases fastest | blue
Magnitude | length of grad φ = maximum rate of increase | cream
Normal | grad φ is perpendicular to the level surface φ = c | green
:::

:::note Example 1
If φ = x^{2}y + 2xz − 4, find ∇φ and |∇φ| at (2, −2, 3).
∇φ = (2xy + 2z) i + x^{2} j + 2x k
At (2, −2, 3): ∇φ = (−8 + 6) i + 4 j + 4 k = −2i + 4j + 4k
|∇φ| = √(4 + 16 + 16) = √36 = 6
:::

:::note Example 2 (unit normal)
Find the unit normal to the surface x^{2}y + 2xz = 4 at (2, −2, 3).
Take φ = x^{2}y + 2xz − 4. From Example 1, ∇φ = −2i + 4j + 4k and |∇φ| = 6.
n = ∇φ/|∇φ| = (−2i + 4j + 4k)/6 = **(−i + 2j + 2k)/3**
:::

:::note Example 3
Find the directional derivative of φ = xy + yz + zx at (1, 2, 0) in the direction of i + 2j + 2k.
∇φ = (y + z) i + (x + z) j + (x + y) k = 2i + j + 3k at (1, 2, 0)
Unit vector: (i + 2j + 2k)/3
D = (2 + 2 + 6)/3 = **10/3**
:::

:::note Example 4 (directional derivative)
Find the directional derivative of φ = x^{2}yz + 4xz^{2} at (1, −2, −1) in the direction of 2i − j − 2k.
∇φ = (2xyz + 4z^{2}) i + x^{2}z j + (x^{2}y + 8xz) k
At (1, −2, −1): ∇φ = (4 + 4) i + (−1) j + (−2 − 8) k = 8i − j − 10k
Unit vector: a/|a| = (2i − j − 2k)/√(4 + 1 + 4) = (2i − j − 2k)/3
D = (8)(2/3) + (−1)(−1/3) + (−10)(−2/3) = (16 + 1 + 20)/3 = **37/3**
:::

:::note Example 5 (maximum directional derivative)
Find the greatest value of the directional derivative of φ = x^{2}yz^{3} at (2, 1, −1), and its direction.
∇φ = 2xyz^{3} i + x^{2}z^{3} j + 3x^{2}yz^{2} k
At (2, 1, −1): ∇φ = −4i − 4j + 12k
Greatest value = |∇φ| = √(16 + 16 + 144) = √176 = **4√11**, in the direction of −4i − 4j + 12k.
:::

:::note Example 6 (angle between surfaces)
Find the angle between the surfaces x^{2} + y^{2} + z^{2} = 9 and z = x^{2} + y^{2} − 3 at (2, −1, 2).
The angle between surfaces is the angle between their normals.
φ_{1} = x^{2} + y^{2} + z^{2} − 9: ∇φ_{1} = 2x i + 2y j + 2z k = 4i − 2j + 4k, |∇φ_{1}| = 6
φ_{2} = x^{2} + y^{2} − z − 3: ∇φ_{2} = 2x i + 2y j − k = 4i − 2j − k, |∇φ_{2}| = √21
cos θ = (∇φ_{1} · ∇φ_{2})/(|∇φ_{1}| |∇φ_{2}|) = (16 + 4 − 4)/(6√21) = 8/(3√21)
θ = **cos^{−1}(8/(3√21))**
:::

# 2.3 Divergence and Curl

## 2.3.1 Divergence

The **divergence** of a vector field F = F_{1} i + F_{2} j + F_{3} k is the scalar

**div F = ∇ · F = ∂F_{1}/∂x + ∂F_{2}/∂y + ∂F_{3}/∂z**

**Physical interpretation:** if F is the velocity of a fluid, div F at a point is the **net rate of outflow of fluid per unit volume** at that point. div F > 0 means the point is a **source** (fluid flows out), div F < 0 means a **sink**. If div F = 0 everywhere, as much fluid flows in as out: the fluid is **incompressible**.

## 2.3.2 Curl

The **curl** of F is the vector

**curl F = ∇ × F = (∂F_{3}/∂y − ∂F_{2}/∂z) i − (∂F_{3}/∂x − ∂F_{1}/∂z) j + (∂F_{2}/∂x − ∂F_{1}/∂y) k**

which is easiest to compute as the determinant:

```
          |   i       j       k    |
curl F =  | ∂/∂x    ∂/∂y    ∂/∂z  |
          |  F1      F2      F3    |
```

**Physical interpretation:** curl F measures the **rotation** (circulation per unit area) of the field at a point. For a rigid body rotating with angular velocity ω, the velocity field v = ω × r has **curl v = 2ω**, so the curl is twice the angular velocity. If curl F = 0, the field has no rotation: it is **irrotational**.

:::note Example 7
If F = xy^{2} i + 2x^{2}yz j − 3yz^{2} k, find div F and curl F at (1, −1, 1).
div F = ∂(xy^{2})/∂x + ∂(2x^{2}yz)/∂y + ∂(−3yz^{2})/∂z = y^{2} + 2x^{2}z − 6yz
At (1, −1, 1): div F = 1 + 2 + 6 = **9**
curl F = i[∂(−3yz^{2})/∂y − ∂(2x^{2}yz)/∂z] − j[∂(−3yz^{2})/∂x − ∂(xy^{2})/∂z] + k[∂(2x^{2}yz)/∂x − ∂(xy^{2})/∂y]
= (−3z^{2} − 2x^{2}y) i − (0 − 0) j + (4xyz − 2xy) k
At (1, −1, 1): curl F = (−3 + 2) i + (−4 + 2) k = **−i − 2k**
:::

:::note Example 8
If F = x^{2}y i + y^{2}z j + z^{2}x k, find div F and curl F.
div F = 2xy + 2yz + 2zx
curl F = i(∂(z^{2}x)/∂y − ∂(y^{2}z)/∂z) − j(∂(z^{2}x)/∂x − ∂(x^{2}y)/∂z) + k(∂(y^{2}z)/∂x − ∂(x^{2}y)/∂y)
= (0 − y^{2}) i − (z^{2} − 0) j + (0 − x^{2}) k = **−y^{2} i − z^{2} j − x^{2} k**
:::

:::note Example 9 (physical meaning of curl)
A rigid body rotates about the z-axis with constant angular velocity ω k. The velocity of a point at r = x i + y j + z k is v = ω k × r = −ωy i + ωx j. Find div v and curl v.
div v = ∂(−ωy)/∂x + ∂(ωx)/∂y + 0 = 0 (no compression)
curl v = i(0 − 0) − j(0 − 0) + k(ω − (−ω)) = **2ω k**, which is twice the angular velocity.
:::

## 2.3.3 Solenoidal and irrotational fields

| Field | Condition | Meaning |
|---|---|---|
| Solenoidal | div F = 0 | No sources or sinks; flow of an incompressible fluid; magnetic field B |
| Irrotational | curl F = 0 | No rotation; F is the gradient of a scalar: F = ∇φ |
| Scalar potential | F = ∇φ | φ is called the scalar potential of the irrotational field F |

Useful identities: **curl (grad φ) = 0** (every gradient field is irrotational) and **div (curl F) = 0** (every curl field is solenoidal).

:::note Example 10 (solenoidal)
Find p if F = (x + 3y) i + (y − 2z) j + (x + pz) k is solenoidal.
div F = 1 + 1 + p = 0 ⇒ **p = −2**
:::

:::note Example 11 (irrotational: find constants)
Find a, b, c so that F = (x + 2y + az) i + (bx − 3y − z) j + (4x + cy + 2z) k is irrotational.
curl F = i[∂(4x + cy + 2z)/∂y − ∂(bx − 3y − z)/∂z] − j[∂(4x + cy + 2z)/∂x − ∂(x + 2y + az)/∂z] + k[∂(bx − 3y − z)/∂x − ∂(x + 2y + az)/∂y]
= (c + 1) i − (4 − a) j + (b − 2) k = 0
⇒ **a = 4, b = 2, c = −1**
:::

:::note Example 12 (scalar potential)
Show that F = (2xy + z^{3}) i + x^{2} j + 3xz^{2} k is irrotational and find its scalar potential φ.
curl F = i(0 − 0) − j(3z^{2} − 3z^{2}) + k(2x − 2x) = 0, so F is irrotational.
Let F = ∇φ: ∂φ/∂x = 2xy + z^{3}, ∂φ/∂y = x^{2}, ∂φ/∂z = 3xz^{2}.
Integrating the first w.r.t. x: φ = x^{2}y + xz^{3} + f(y, z).
Then ∂φ/∂y = x^{2} + f_{y} = x^{2} ⇒ f_{y} = 0, and ∂φ/∂z = 3xz^{2} + f_{z} = 3xz^{2} ⇒ f_{z} = 0, so f is a constant.
**φ = x^{2}y + xz^{3} + c**
:::

:::note Example 13
Show that F = (y^{2} − z^{2} + 3yz − 2x) i + (3xz + 2xy) j + (3xy − 2xz + 2z) k is both solenoidal and irrotational.
div F = −2 + 2x + (−2x + 2) = 0 ⇒ solenoidal.
curl F: i-component ∂F_{3}/∂y − ∂F_{2}/∂z = 3x − 3x = 0; j-component −(∂F_{3}/∂x − ∂F_{1}/∂z) = −[(3y − 2z) − (−2z + 3y)] = 0; k-component ∂F_{2}/∂x − ∂F_{1}/∂y = (3z + 2y) − (2y + 3z) = 0
curl F = 0 ⇒ irrotational.
:::

## 2.3.4 The Laplacian and vector identities

The **Laplacian** of a scalar field φ is div (grad φ):

**∇^{2}φ = ∇ · ∇φ = ∂^{2}φ/∂x^{2} + ∂^{2}φ/∂y^{2} + ∂^{2}φ/∂z^{2}**

φ is **harmonic** if ∇^{2}φ = 0 (Laplace's equation). Some standard identities (φ a scalar field, F a vector field):

| Identity | Meaning |
|---|---|
| ∇ · (φF) = φ(∇ · F) + F · ∇φ | Divergence of a scalar times a vector |
| ∇ × (φF) = φ(∇ × F) + ∇φ × F | Curl of a scalar times a vector |
| ∇ × (∇φ) = 0 | Curl of a gradient is zero |
| ∇ · (∇ × F) = 0 | Divergence of a curl is zero |
| ∇ · (∇φ) = ∇^{2}φ | Divergence of a gradient is the Laplacian |

In the examples below, **r = x i + y j + z k** is the position vector and r = |r| = √(x^{2} + y^{2} + z^{2}), so ∂r/∂x = x/r, ∂r/∂y = y/r, ∂r/∂z = z/r.

:::note Example 14
Show that ∇(r^{n}) = n r^{n−2} r.
∂(r^{n})/∂x = n r^{n−1} (x/r) = n r^{n−2} x, and similarly for y and z.
∇(r^{n}) = n r^{n−2}(x i + y j + z k) = **n r^{n−2} r**
:::

:::note Example 15
Show that div(r^{n} r) = (n + 3) r^{n} and curl(r^{n} r) = 0.
Using ∇ · (φF) = φ(∇ · F) + F · ∇φ with φ = r^{n}, F = r:
∇ · r = 1 + 1 + 1 = 3 and ∇r^{n} = n r^{n−2} r, so r · ∇r^{n} = n r^{n−2}(r · r) = n r^{n−2} r^{2} = n r^{n}
div(r^{n} r) = 3r^{n} + n r^{n} = **(n + 3) r^{n}**
Using ∇ × (φF) = φ(∇ × r) + ∇φ × r: ∇ × r = 0 and ∇r^{n} × r = n r^{n−2}(r × r) = 0, so **curl(r^{n} r) = 0**.
:::

:::note Example 16
Show that ∇^{2}(r^{n}) = n(n + 1) r^{n−2}. Hence show that 1/r is harmonic.
∇^{2}(r^{n}) = ∇ · ∇(r^{n}) = ∇ · (n r^{n−2} r) = n (n − 2 + 3) r^{n−2} (by Example 15 with n − 2 in place of n)
= **n(n + 1) r^{n−2}**
For n = −1: ∇^{2}(1/r) = (−1)(0) r^{−3} = 0, so 1/r satisfies Laplace's equation (it is harmonic).
:::

# 2.4 Polar Coordinates and Polar Curves

## 2.4.1 Polar coordinates

A point P in a plane can be located by its distance r from a fixed point O (the **pole**) and the angle θ that OP makes with a fixed line (the **initial line**, usually the positive x-axis). (r, θ) are the **polar coordinates** of P. The relations with cartesian coordinates (x, y) are:

| Polar → Cartesian | Cartesian → Polar |
|---|---|
| x = r cos θ | r = √(x^{2} + y^{2}) |
| y = r sin θ | θ = tan^{−1}(y/x) (with the quadrant chosen from the signs of x and y) |

**Example:** the point with cartesian coordinates (1, √3) has r = √(1 + 3) = 2 and θ = tan^{−1}(√3) = π/3, so its polar coordinates are (2, π/3). The point (r, θ) = (4, π/6) has x = 4 cos(π/6) = 2√3 and y = 4 sin(π/6) = 2.

## 2.4.2 Polar curves

An equation r = f(θ) describes a **polar curve**. Many curves have much simpler equations in polar form than in cartesian form:

| Curve | Polar equation | Cartesian form / remark |
|---|---|---|
| Circle centred at the pole | r = a | x^{2} + y^{2} = a^{2} |
| Circle through the pole | r = 2a cos θ | x^{2} + y^{2} = 2ax |
| Cardioid | r = a(1 + cos θ) or r = a(1 − cos θ) | heart-shaped, symmetric about the initial line |
| Lemniscate of Bernoulli | r^{2} = a^{2} cos 2θ | (x^{2} + y^{2})^{2} = a^{2}(x^{2} − y^{2}) |
| Rose (four petals) | r = a cos 2θ | petals at θ = 0, π/2, π, 3π/2 |
| Spiral of Archimedes | r = aθ | r increases uniformly with θ |
| Straight line | r cos θ = p | x = p |

**Angle between the radius vector and the tangent:** if ψ is the angle between the radius vector OP and the tangent to the polar curve r = f(θ) at P, then

**tan ψ = r (dθ/dr)**

:::note Example 17
Find the angle ψ between the radius vector and the tangent for the cardioid r = a(1 − cos θ).
dr/dθ = a sin θ
tan ψ = r (dθ/dr) = a(1 − cos θ)/(a sin θ) = 2 sin^{2}(θ/2) / (2 sin(θ/2) cos(θ/2)) = tan(θ/2)
⇒ **ψ = θ/2**
:::

:::note Example 18
Find ψ for the cardioid r = a(1 + cos θ), and show that the cardioids r = a(1 + cos θ) and r = b(1 − cos θ) cut each other at right angles.
For r = a(1 + cos θ): dr/dθ = −a sin θ
tan ψ_{1} = r (dθ/dr) = a(1 + cos θ)/(−a sin θ) = −(2cos^{2}(θ/2))/(2 sin(θ/2) cos(θ/2)) = −cot(θ/2) = tan(π/2 + θ/2) ⇒ ψ_{1} = π/2 + θ/2
For r = b(1 − cos θ): ψ_{2} = θ/2 (Example 17)
Angle between the curves = |ψ_{1} − ψ_{2}| = **π/2**, so they intersect orthogonally.
:::

:::note Example 19
Convert r = 2a cos θ and r^{2} = a^{2} cos 2θ to cartesian form.
r = 2a cos θ ⇒ r^{2} = 2a (r cos θ) ⇒ **x^{2} + y^{2} = 2ax** (a circle through the origin, centre (a, 0)).
r^{2} = a^{2} cos 2θ = a^{2}(cos^{2}θ − sin^{2}θ) ⇒ r^{4} = a^{2}(r^{2}cos^{2}θ − r^{2}sin^{2}θ) ⇒ **(x^{2} + y^{2})^{2} = a^{2}(x^{2} − y^{2})** (lemniscate).
:::

# 2.5 Curvilinear Coordinates

## 2.5.1 Orthogonal curvilinear coordinates

Cartesian coordinates (x, y, z) are not always the most convenient. For problems with **cylindrical** symmetry (pipes, wires) or **spherical** symmetry (planets, atoms, antennas) we use **curvilinear coordinates** (u_{1}, u_{2}, u_{3}), related to x, y, z by

**x = x(u_{1}, u_{2}, u_{3}),  y = y(u_{1}, u_{2}, u_{3}),  z = z(u_{1}, u_{2}, u_{3})**

with a unique inverse u_{i} = u_{i}(x, y, z). The surfaces u_{1} = c_{1}, u_{2} = c_{2}, u_{3} = c_{3} are the **coordinate surfaces**, and their intersections are the **coordinate curves**.

Let r = x i + y j + z k be the position vector of a point. Then:

- **Tangent vectors** to the coordinate curves: ∂r/∂u_{1}, ∂r/∂u_{2}, ∂r/∂u_{3}.
- **Scale factors:** h_{1} = |∂r/∂u_{1}|, h_{2} = |∂r/∂u_{2}|, h_{3} = |∂r/∂u_{3}|. They convert a change du_{i} in a coordinate into an actual distance h_{i} du_{i}.
- **Unit base vectors:** e_{1} = (1/h_{1}) ∂r/∂u_{1}, e_{2} = (1/h_{2}) ∂r/∂u_{2}, e_{3} = (1/h_{3}) ∂r/∂u_{3}.
- **Orthogonality:** the system is **orthogonal** if the base vectors are mutually perpendicular: e_{1} · e_{2} = e_{2} · e_{3} = e_{3} · e_{1} = 0.
- **Arc length:** ds^{2} = h_{1}^{2} du_{1}^{2} + h_{2}^{2} du_{2}^{2} + h_{3}^{2} du_{3}^{2}.
- **Volume element:** dV = h_{1} h_{2} h_{3} du_{1} du_{2} du_{3} (h_{1}h_{2}h_{3} equals the Jacobian ∂(x, y, z)/∂(u_{1}, u_{2}, u_{3})).
- **Gradient:** ∇f = (1/h_{1})(∂f/∂u_{1}) e_{1} + (1/h_{2})(∂f/∂u_{2}) e_{2} + (1/h_{3})(∂f/∂u_{3}) e_{3}.

:::fig From coordinates to scale factors and base vectors
type: flow
Coordinates | x, y, z in terms of u1, u2, u3 | blue
Tangent vectors | ∂r/∂u1, ∂r/∂u2, ∂r/∂u3 | cream
Scale factors | h_i = length of ∂r/∂u_i | green
Unit base vectors | e_i = (1/h_i) ∂r/∂u_i | pink
Check orthogonality | e_i · e_j = 0 for i ≠ j | lav
:::

## 2.5.2 Cylindrical polar coordinates (ρ, φ, z)

**x = ρ cos φ,  y = ρ sin φ,  z = z**,  where ρ ≥ 0, 0 ≤ φ < 2π.

r = ρ cos φ i + ρ sin φ j + z k

- ∂r/∂ρ = cos φ i + sin φ j ⇒ h_{ρ} = 1
- ∂r/∂φ = −ρ sin φ i + ρ cos φ j ⇒ h_{φ} = ρ
- ∂r/∂z = k ⇒ h_{z} = 1

**Scale factors: h_{ρ} = 1, h_{φ} = ρ, h_{z} = 1.** Unit base vectors:

**e_{ρ} = cos φ i + sin φ j,  e_{φ} = −sin φ i + cos φ j,  e_{z} = k**

**Orthogonality:** e_{ρ} · e_{φ} = −cos φ sin φ + sin φ cos φ = 0, e_{ρ} · e_{z} = 0, e_{φ} · e_{z} = 0. So cylindrical coordinates are **orthogonal**.

ds^{2} = dρ^{2} + ρ^{2} dφ^{2} + dz^{2},   dV = ρ dρ dφ dz

## 2.5.3 Spherical polar coordinates (r, θ, φ)

**x = r sin θ cos φ,  y = r sin θ sin φ,  z = r cos θ**,  where r ≥ 0, 0 ≤ θ ≤ π, 0 ≤ φ < 2π.

- ∂r/∂r = sin θ cos φ i + sin θ sin φ j + cos θ k ⇒ h_{r} = 1
- ∂r/∂θ = r cos θ cos φ i + r cos θ sin φ j − r sin θ k ⇒ h_{θ} = r
- ∂r/∂φ = −r sin θ sin φ i + r sin θ cos φ j ⇒ h_{φ} = r sin θ

**Scale factors: h_{r} = 1, h_{θ} = r, h_{φ} = r sin θ.** Unit base vectors:

**e_{r} = sin θ cos φ i + sin θ sin φ j + cos θ k**
**e_{θ} = cos θ cos φ i + cos θ sin φ j − sin θ k**
**e_{φ} = −sin φ i + cos φ j**

**Orthogonality:** e_{r} · e_{θ} = sin θ cos θ cos^{2}φ + sin θ cos θ sin^{2}φ − sin θ cos θ = 0; e_{r} · e_{φ} = −sin θ cos φ sin φ + sin θ sin φ cos φ = 0; e_{θ} · e_{φ} = −cos θ cos φ sin φ + cos θ sin φ cos φ = 0. So spherical coordinates are **orthogonal**.

ds^{2} = dr^{2} + r^{2} dθ^{2} + r^{2} sin^{2}θ dφ^{2},   dV = r^{2} sin θ dr dθ dφ

| Quantity | Cartesian (x, y, z) | Cylindrical (ρ, φ, z) | Spherical (r, θ, φ) |
|---|---|---|---|
| Scale factors | 1, 1, 1 | 1, ρ, 1 | 1, r, r sin θ |
| Volume element dV | dx dy dz | ρ dρ dφ dz | r^{2} sin θ dr dθ dφ |
| Arc length ds^{2} | dx^{2} + dy^{2} + dz^{2} | dρ^{2} + ρ^{2}dφ^{2} + dz^{2} | dr^{2} + r^{2}dθ^{2} + r^{2}sin^{2}θ dφ^{2} |
| Typical use | Boxes, plates | Pipes, cables, cylinders | Spheres, planets, radiation |

## 2.5.4 Transformation between cartesian and curvilinear systems

| From cartesian (x, y, z) | Formula |
|---|---|
| To cylindrical | ρ = √(x^{2} + y^{2}),  φ = tan^{−1}(y/x),  z = z |
| To spherical | r = √(x^{2} + y^{2} + z^{2}),  θ = cos^{−1}(z/r),  φ = tan^{−1}(y/x) |

The base vectors transform as well. For cylindrical coordinates, solving e_{ρ} and e_{φ} for i and j gives **i = cos φ e_{ρ} − sin φ e_{φ}** and **j = sin φ e_{ρ} + cos φ e_{φ}**.

:::note Example 20
Express the point P(1, 1, √2) in cylindrical and spherical coordinates.
Cylindrical: ρ = √(1 + 1) = √2, φ = tan^{−1}(1/1) = π/4, z = √2 ⇒ (√2, π/4, √2)
Spherical: r = √(1 + 1 + 2) = 2, θ = cos^{−1}(√2/2) = π/4, φ = π/4 ⇒ (2, π/4, π/4)
:::

:::note Example 21
Convert the cylindrical point (ρ, φ, z) = (2, π/3, 1) and the spherical point (r, θ, φ) = (4, π/2, π) to cartesian coordinates.
Cylindrical: x = 2 cos(π/3) = 1, y = 2 sin(π/3) = √3, z = 1 ⇒ (1, √3, 1)
Spherical: x = 4 sin(π/2) cos π = −4, y = 4 sin(π/2) sin π = 0, z = 4 cos(π/2) = 0 ⇒ (−4, 0, 0)
:::

:::note Example 22
Express the vector field F = y i − x j in cylindrical coordinates.
x = ρ cos φ, y = ρ sin φ, i = cos φ e_{ρ} − sin φ e_{φ}, j = sin φ e_{ρ} + cos φ e_{φ}
F = ρ sin φ (cos φ e_{ρ} − sin φ e_{φ}) − ρ cos φ (sin φ e_{ρ} + cos φ e_{φ})
= ρ(sin φ cos φ − cos φ sin φ) e_{ρ} − ρ(sin^{2}φ + cos^{2}φ) e_{φ} = **−ρ e_{φ}**
(a rotation about the z-axis, clockwise when seen from above)
:::

:::note Example 23
Find the gradient of f = ρ^{2} sin 2φ + z in cylindrical coordinates.
∇f = (∂f/∂ρ) e_{ρ} + (1/ρ)(∂f/∂φ) e_{φ} + (∂f/∂z) e_{z}
= 2ρ sin 2φ e_{ρ} + (1/ρ)(2ρ^{2} cos 2φ) e_{φ} + e_{z} = **2ρ sin 2φ e_{ρ} + 2ρ cos 2φ e_{φ} + e_{z}**
:::

:::note Example 24 (using volume elements)
Use spherical and cylindrical volume elements to find the volume of a sphere of radius a and of a cylinder of radius a and height h.
Sphere: V = ∫∫∫ r^{2} sin θ dr dθ dφ over 0 ≤ r ≤ a, 0 ≤ θ ≤ π, 0 ≤ φ ≤ 2π = (a^{3}/3)(2)(2π) = **4πa^{3}/3**
Cylinder: V = ∫∫∫ ρ dρ dφ dz over 0 ≤ ρ ≤ a, 0 ≤ φ ≤ 2π, 0 ≤ z ≤ h = (a^{2}/2)(2π)(h) = **πa^{2}h**
The scale factors are what make these integrals give the correct volumes.
:::

## 2.5.5 Practice problems (with answers)

:::panel
1. Find ∇φ at (1, 1, 1) if φ = x^{2}y + y^{2}z + z^{2}x. Answer: 3i + 3j + 3k.
2. Find the unit normal to x^{2} + y^{2} + z^{2} = 9 at (2, −1, 2). Answer: (2i − j + 2k)/3.
3. Find div F and curl F for F = x^{2} i + y^{2} j + z^{2} k. Answer: div F = 2(x + y + z), curl F = 0.
4. Show that F = yz i + zx j + xy k is irrotational and find φ with F = ∇φ. Answer: φ = xyz + c.
5. Find p so that F = (2x + 3y) i + (py − 4z) j + (x − 7z) k is solenoidal. Answer: p = 5.
6. Show that ∇^{2}(log r) = 1/r^{2}.
7. Express the cartesian point (0, 2, 0) in cylindrical and spherical coordinates. Answer: (2, π/2, 0); (2, π/2, π/2).
8. Show that the unit vectors e_{ρ}, e_{φ}, e_{z} of cylindrical coordinates form a right-handed orthonormal set (e_{ρ} × e_{φ} = e_{z}).
:::

# Quick Revision

:::panel
- ∇ = i ∂/∂x + j ∂/∂y + k ∂/∂z. grad φ = ∇φ (vector); div F = ∇ · F (scalar); curl F = ∇ × F (vector).
- ∇φ points in the direction of fastest increase; |∇φ| = maximum directional derivative; ∇φ is normal to φ = c; unit normal n = ∇φ/|∇φ|.
- Directional derivative D_{a}φ = ∇φ · a/|a|. Angle between surfaces: cos θ = ∇φ_{1} · ∇φ_{2} / (|∇φ_{1}| |∇φ_{2}|).
- div F = net outflow per unit volume (source/sink); div F = 0 ⇒ solenoidal (incompressible).
- curl F = rotation; curl v = 2ω for rigid rotation; curl F = 0 ⇒ irrotational ⇒ F = ∇φ (scalar potential). curl grad φ = 0; div curl F = 0.
- Polar: x = r cos θ, y = r sin θ; r = √(x^{2} + y^{2}), θ = tan^{−1}(y/x). Curves: circle, cardioid, lemniscate, rose, spiral. tan ψ = r dθ/dr; cardioid r = a(1 − cos θ) gives ψ = θ/2.
- Curvilinear: h_{i} = |∂r/∂u_{i}|, e_{i} = (1/h_{i}) ∂r/∂u_{i}, orthogonal if e_{i} · e_{j} = 0; dV = h_{1}h_{2}h_{3} du_{1}du_{2}du_{3}.
- Cylindrical (ρ, φ, z): h = 1, ρ, 1; dV = ρ dρ dφ dz. Spherical (r, θ, φ): h = 1, r, r sin θ; dV = r^{2} sin θ dr dθ dφ. Both orthogonal.
:::

# 2.6 Important Exam Questions

:::panel
1. Define gradient, divergence and curl. Give their physical interpretation.
2. Find the directional derivative of φ = x^{2}yz + 4xz^{2} at (1, −2, −1) in the direction 2i − j − 2k.
3. Find the unit normal to the surface x^{2}y + 2xz = 4 at (2, −2, 3).
4. Find the angle between the surfaces x^{2} + y^{2} + z^{2} = 9 and z = x^{2} + y^{2} − 3 at (2, −1, 2).
5. Find the greatest value of the directional derivative of φ = x^{2}yz^{3} at (2, 1, −1).
6. If F = xy^{2} i + 2x^{2}yz j − 3yz^{2} k, find div F and curl F at (1, −1, 1).
7. Define solenoidal and irrotational fields. Find p so that F = (x + 3y) i + (y − 2z) j + (x + pz) k is solenoidal.
8. Find a, b, c so that F = (x + 2y + az) i + (bx − 3y − z) j + (4x + cy + 2z) k is irrotational.
9. Show that F = (2xy + z^{3}) i + x^{2} j + 3xz^{2} k is irrotational and find its scalar potential.
10. Explain polar coordinates and sketch/describe standard polar curves. Find ψ for the cardioid r = a(1 − cos θ).
11. Define scale factors and base vectors in curvilinear coordinates. Find them for cylindrical coordinates and show that the system is orthogonal.
12. Find the scale factors and unit base vectors for spherical polar coordinates and prove orthogonality.
13. Express P(1, 1, √2) in cylindrical and spherical coordinates.
:::
