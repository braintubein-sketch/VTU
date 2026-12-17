---
code: 1BMATS101
subject: Calculus and Linear Algebra
scheme: VTU 2025 Scheme
module: 1
title: Calculus (Partial Differentiation)
syllabus: Partial differentiation, total derivative, differentiation of composite functions, Jacobian, statement of Taylor's and Maclaurin's series expansion for two variables. Maxima and minima for the function of two variables. (Textbook 1: B. S. Grewal, Higher Engineering Mathematics, Ch. 5: Sections 5.1-5.11)
---

# 1.1 Functions of Two or More Variables

In engineering, a quantity usually depends on **more than one** variable. The area of a rectangle depends on its length and breadth, the temperature at a point in a metal plate depends on the coordinates x and y, and the output of a machine-learning model depends on many weights.

If to each pair of values (x, y) in a region there corresponds a definite value of z, then z is called a **function of two variables** x and y, written **z = f(x, y)**. Here x and y are the **independent variables** and z is the **dependent variable**. Geometrically, z = f(x, y) represents a **surface** in three-dimensional space. Similarly u = f(x, y, z) is a function of three variables.

**Examples:** z = x^{2} + y^{2} (a paraboloid), u = x^{2}y + yz + e^{xz}, the area A = xy, the volume of a box V = xyz.

# 1.2 Partial Differentiation

## 1.2.1 Definition

Let z = f(x, y). The **partial derivative of z with respect to x** is the ordinary derivative of z with respect to x, treating y as a **constant**:

**∂z/∂x = lim (h → 0) [f(x + h, y) − f(x, y)] / h**

Similarly, the partial derivative with respect to y treats x as a constant:

**∂z/∂y = lim (k → 0) [f(x, y + k) − f(x, y)] / k**

Other notations: ∂z/∂x = f_{x} = z_{x} = ∂f/∂x, and ∂z/∂y = f_{y} = z_{y}.

**Geometrical meaning:** ∂z/∂x at a point is the **slope of the curve** cut on the surface z = f(x, y) by the plane y = constant, that is, the rate of change of z in the x-direction. ∂z/∂y is the slope in the y-direction.

## 1.2.2 Higher-order partial derivatives

Partial derivatives of ∂z/∂x and ∂z/∂y are the second-order partial derivatives:

| Notation | Meaning |
|---|---|
| ∂^{2}z/∂x^{2} = f_{xx} | Differentiate ∂z/∂x again with respect to x |
| ∂^{2}z/∂y^{2} = f_{yy} | Differentiate ∂z/∂y again with respect to y |
| ∂^{2}z/∂x∂y = f_{yx} | Differentiate ∂z/∂y with respect to x |
| ∂^{2}z/∂y∂x = f_{xy} | Differentiate ∂z/∂x with respect to y |

If f and its partial derivatives are **continuous**, the mixed partial derivatives are equal: **∂^{2}z/∂x∂y = ∂^{2}z/∂y∂x** (Schwarz's / Clairaut's theorem). This is a useful check in problems.

:::note Example 1
If u = x^{3} + y^{3} − 3axy, find all first and second order partial derivatives and verify u_{xy} = u_{yx}.
u_{x} = 3x^{2} − 3ay,   u_{y} = 3y^{2} − 3ax
u_{xx} = 6x,   u_{yy} = 6y
u_{xy} = ∂/∂y (3x^{2} − 3ay) = −3a,   u_{yx} = ∂/∂x (3y^{2} − 3ax) = −3a.   Hence u_{xy} = u_{yx}.
:::

:::note Example 2
If u = log(x^{2} + y^{2}), show that ∂^{2}u/∂x^{2} + ∂^{2}u/∂y^{2} = 0.
u_{x} = 2x / (x^{2} + y^{2})
u_{xx} = [2(x^{2} + y^{2}) − 2x · 2x] / (x^{2} + y^{2})^{2} = 2(y^{2} − x^{2}) / (x^{2} + y^{2})^{2}
By symmetry (interchange x and y): u_{yy} = 2(x^{2} − y^{2}) / (x^{2} + y^{2})^{2}
Adding: u_{xx} + u_{yy} = [2(y^{2} − x^{2}) + 2(x^{2} − y^{2})] / (x^{2} + y^{2})^{2} = 0.
:::

:::note Example 3
If z = x^{y}, verify that ∂^{2}z/∂x∂y = ∂^{2}z/∂y∂x.
z_{x} = y x^{y−1},   z_{y} = x^{y} log x
z_{xy} = ∂/∂y (y x^{y−1}) = x^{y−1} + y x^{y−1} log x
z_{yx} = ∂/∂x (x^{y} log x) = y x^{y−1} log x + x^{y} (1/x) = y x^{y−1} log x + x^{y−1}
Hence z_{xy} = z_{yx}.
:::

An equation of the form u_{xx} + u_{yy} = 0 is **Laplace's equation**, and functions that satisfy it are called **harmonic functions**. They describe steady-state temperature, electrostatic potential and ideal fluid flow.

:::note Example 4
If u = e^{x}(x cos y − y sin y), show that u_{xx} + u_{yy} = 0.
u_{x} = e^{x}(x cos y − y sin y) + e^{x} cos y = e^{x}(x cos y − y sin y + cos y)
u_{xx} = e^{x}(x cos y − y sin y + cos y) + e^{x} cos y = e^{x}(x cos y − y sin y + 2 cos y)
u_{y} = e^{x}(−x sin y − sin y − y cos y)
u_{yy} = e^{x}(−x cos y − cos y − cos y + y sin y) = e^{x}(−x cos y − 2 cos y + y sin y)
Adding: u_{xx} + u_{yy} = e^{x}[x cos y − y sin y + 2 cos y − x cos y − 2 cos y + y sin y] = 0.
:::

:::note Example 5
If u = (x^{2} + y^{2} + z^{2})^{−1/2}, show that u_{xx} + u_{yy} + u_{zz} = 0.
Let r^{2} = x^{2} + y^{2} + z^{2}, so u = r^{−1} and ∂r/∂x = x/r.
u_{x} = −r^{−2} · (x/r) = −x r^{−3}
u_{xx} = −r^{−3} + 3x r^{−4} · (x/r) = −r^{−3} + 3x^{2} r^{−5}
Similarly u_{yy} = −r^{−3} + 3y^{2} r^{−5} and u_{zz} = −r^{−3} + 3z^{2} r^{−5}.
Adding: −3r^{−3} + 3(x^{2} + y^{2} + z^{2}) r^{−5} = −3r^{−3} + 3r^{2} r^{−5} = 0.
:::

# 1.3 Total Derivative

## 1.3.1 Total differential

If u = f(x, y), a small change dx in x and dy in y produces a change in u given by the **total differential**:

**du = (∂u/∂x) dx + (∂u/∂y) dy**

For a function of three variables u = f(x, y, z): du = u_{x} dx + u_{y} dy + u_{z} dz. The total differential is used to estimate **errors and approximations**: if x and y are measured with small errors δx and δy, the error in u is approximately δu ≈ u_{x} δx + u_{y} δy.

:::note Example 6 (errors and approximations)
The sides of a rectangle are measured as 4 cm and 3 cm, each with a possible error of 0.01 cm. Find the approximate maximum error and percentage error in the area.
A = xy, so δA ≈ (∂A/∂x) δx + (∂A/∂y) δy = y δx + x δy
δA ≈ 3(0.01) + 4(0.01) = 0.07 sq. cm
Percentage error = (δA/A) × 100 = (0.07/12) × 100 ≈ **0.58%**
:::

:::note Example 7
The period of a simple pendulum is T = 2π√(l/g). Find the maximum percentage error in T if l is measured with an error of 2% and g with an error of 1%.
log T = log 2π + (1/2) log l − (1/2) log g
Differentiating: δT/T = (1/2)(δl/l) − (1/2)(δg/g)
Maximum error (errors adding up): (δT/T) × 100 = (1/2)(2) + (1/2)(1) = **1.5%**
:::

## 1.3.2 Total derivative

If u = f(x, y) where x = φ(t) and y = ψ(t) are functions of a single variable t, then u is a function of t alone, and its **total derivative** is

**du/dt = (∂u/∂x)(dx/dt) + (∂u/∂y)(dy/dt)**

For u = f(x, y, z) with x, y, z functions of t: du/dt = u_{x} (dx/dt) + u_{y} (dy/dt) + u_{z} (dz/dt).

:::fig Dependency diagram for the total derivative du/dt
type: flow
u = f(x, y) | depends on x and y | blue
x = φ(t), y = ψ(t) | both depend on t | cream
t | single independent variable | green
:::

:::note Example 8
If u = x^{2} + y^{2}, where x = at^{2} and y = 2at, find du/dt and verify by direct substitution.
∂u/∂x = 2x, ∂u/∂y = 2y, dx/dt = 2at, dy/dt = 2a
du/dt = 2x(2at) + 2y(2a) = 2(at^{2})(2at) + 2(2at)(2a) = 4a^{2}t^{3} + 8a^{2}t
Check: u = a^{2}t^{4} + 4a^{2}t^{2}, so du/dt = 4a^{2}t^{3} + 8a^{2}t.   Verified.
:::

## 1.3.3 Differentiation of implicit functions

If y is defined implicitly by f(x, y) = c (a constant), then df = f_{x} dx + f_{y} dy = 0, so

**dy/dx = − f_{x} / f_{y}**   (provided f_{y} ≠ 0)

:::note Example 9
Find dy/dx if x^{3} + y^{3} = 3axy.
f(x, y) = x^{3} + y^{3} − 3axy,   f_{x} = 3x^{2} − 3ay,   f_{y} = 3y^{2} − 3ax
dy/dx = −(3x^{2} − 3ay)/(3y^{2} − 3ax) = (ay − x^{2})/(y^{2} − ax)
:::

:::note Example 10
If x^{y} + y^{x} = c, find dy/dx.
f = x^{y} + y^{x} − c.   f_{x} = y x^{y−1} + y^{x} log y,   f_{y} = x^{y} log x + x y^{x−1}
dy/dx = −(y x^{y−1} + y^{x} log y) / (x^{y} log x + x y^{x−1})
:::

# 1.4 Differentiation of Composite Functions

If u = f(x, y) where x and y are themselves functions of two variables r and s, i.e. x = φ(r, s) and y = ψ(r, s), then u is a **composite function** of r and s. The **chain rule** gives

**∂u/∂r = (∂u/∂x)(∂x/∂r) + (∂u/∂y)(∂y/∂r)**

**∂u/∂s = (∂u/∂x)(∂x/∂s) + (∂u/∂y)(∂y/∂s)**

:::fig Chain rule for a composite function u = f(x, y), x = φ(r, s), y = ψ(r, s)
type: hub
lefttitle: Independent variables
righttitle: Function
left: r, s
center: Intermediate variables | x = φ(r, s); y = ψ(r, s) | cream
right: u = f(x, y)
:::

To write the chain rule, follow **every path** from u down to the variable you are differentiating with respect to, multiply the derivatives along each path, and add the results.

:::note Example 11
If u = f(x − y, y − z, z − x), show that ∂u/∂x + ∂u/∂y + ∂u/∂z = 0.
Let p = x − y, q = y − z, r = z − x, so u = f(p, q, r).
∂u/∂x = u_{p}(1) + u_{q}(0) + u_{r}(−1) = u_{p} − u_{r}
∂u/∂y = u_{p}(−1) + u_{q}(1) + u_{r}(0) = −u_{p} + u_{q}
∂u/∂z = u_{p}(0) + u_{q}(−1) + u_{r}(1) = −u_{q} + u_{r}
Adding: ∂u/∂x + ∂u/∂y + ∂u/∂z = 0.
:::

:::note Example 12
If z = f(x, y), x = r cos θ, y = r sin θ, show that (z_{x})^{2} + (z_{y})^{2} = (z_{r})^{2} + (1/r^{2})(z_{θ})^{2}.
∂x/∂r = cos θ, ∂y/∂r = sin θ, ∂x/∂θ = −r sin θ, ∂y/∂θ = r cos θ
z_{r} = z_{x} cos θ + z_{y} sin θ
z_{θ} = −z_{x} r sin θ + z_{y} r cos θ, so (1/r) z_{θ} = −z_{x} sin θ + z_{y} cos θ
Squaring and adding: (z_{r})^{2} + (1/r^{2})(z_{θ})^{2} = z_{x}^{2}(cos^{2}θ + sin^{2}θ) + z_{y}^{2}(sin^{2}θ + cos^{2}θ) + 2z_{x}z_{y}(sin θ cos θ − sin θ cos θ)
= (z_{x})^{2} + (z_{y})^{2}.
:::

:::note Example 13
If u = f(r) where r^{2} = x^{2} + y^{2}, show that u_{xx} + u_{yy} = f''(r) + (1/r) f'(r).
From r^{2} = x^{2} + y^{2}: ∂r/∂x = x/r, ∂r/∂y = y/r.
u_{x} = f'(r) (x/r)
u_{xx} = f''(r)(x/r)^{2} + f'(r) · ∂/∂x(x/r) = f''(r) x^{2}/r^{2} + f'(r)(r − x · x/r)/r^{2} = f''(r) x^{2}/r^{2} + f'(r) y^{2}/r^{3}
Similarly u_{yy} = f''(r) y^{2}/r^{2} + f'(r) x^{2}/r^{3}
Adding: u_{xx} + u_{yy} = f''(r)(x^{2} + y^{2})/r^{2} + f'(r)(x^{2} + y^{2})/r^{3} = f''(r) + (1/r) f'(r).
:::

:::note Example 14
If u = f(2x − 3y, 3y − 4z, 4z − 2x), show that (1/2) u_{x} + (1/3) u_{y} + (1/4) u_{z} = 0.
Let p = 2x − 3y, q = 3y − 4z, r = 4z − 2x.
u_{x} = 2u_{p} − 2u_{r},   u_{y} = −3u_{p} + 3u_{q},   u_{z} = −4u_{q} + 4u_{r}
(1/2)u_{x} + (1/3)u_{y} + (1/4)u_{z} = (u_{p} − u_{r}) + (−u_{p} + u_{q}) + (−u_{q} + u_{r}) = 0.
:::

# 1.5 Jacobians

## 1.5.1 Definition

If u and v are functions of two independent variables x and y, the **Jacobian** of u, v with respect to x, y is the determinant

**J = ∂(u, v)/∂(x, y) = | u_{x}  u_{y} ; v_{x}  v_{y} | = u_{x} v_{y} − u_{y} v_{x}**

For three functions u, v, w of x, y, z, the Jacobian ∂(u, v, w)/∂(x, y, z) is the 3 × 3 determinant whose rows are (u_{x}, u_{y}, u_{z}), (v_{x}, v_{y}, v_{z}) and (w_{x}, w_{y}, w_{z}).

```
                    | ∂u/∂x   ∂u/∂y   ∂u/∂z |
∂(u,v,w)/∂(x,y,z) = | ∂v/∂x   ∂v/∂y   ∂v/∂z |
                    | ∂w/∂x   ∂w/∂y   ∂w/∂z |
```

The Jacobian measures how a transformation **stretches or shrinks areas (or volumes)** locally. It is used when changing variables in double and triple integrals, for example dx dy = |J| dr dθ in polar coordinates.

## 1.5.2 Properties of Jacobians

| Property | Statement |
|---|---|
| Inverse | If J = ∂(u, v)/∂(x, y) and J' = ∂(x, y)/∂(u, v), then **J · J' = 1** |
| Chain rule | If u, v are functions of r, s and r, s are functions of x, y, then **∂(u, v)/∂(x, y) = ∂(u, v)/∂(r, s) · ∂(r, s)/∂(x, y)** |
| Functional dependence | If u and v are functionally dependent (a relation F(u, v) = 0 exists), then **∂(u, v)/∂(x, y) = 0**, and conversely |

:::note Example 15 (polar coordinates)
If x = r cos θ, y = r sin θ, find ∂(x, y)/∂(r, θ) and ∂(r, θ)/∂(x, y).
x_{r} = cos θ, x_{θ} = −r sin θ, y_{r} = sin θ, y_{θ} = r cos θ
∂(x, y)/∂(r, θ) = cos θ · r cos θ − (−r sin θ)(sin θ) = r(cos^{2}θ + sin^{2}θ) = r
By the inverse property, ∂(r, θ)/∂(x, y) = 1/r.
:::

:::note Example 16 (spherical polar coordinates)
If x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ, show that ∂(x, y, z)/∂(r, θ, φ) = r^{2} sin θ.
Rows: (sin θ cos φ, r cos θ cos φ, −r sin θ sin φ), (sin θ sin φ, r cos θ sin φ, r sin θ cos φ), (cos θ, −r sin θ, 0)
Expanding along the third row:
cos θ [r^{2} sin θ cos θ cos^{2}φ + r^{2} sin θ cos θ sin^{2}φ] + r sin θ [r sin^{2}θ cos^{2}φ + r sin^{2}θ sin^{2}φ]
= r^{2} sin θ cos^{2}θ + r^{2} sin^{3}θ = r^{2} sin θ (cos^{2}θ + sin^{2}θ) = r^{2} sin θ.
:::

:::note Example 17
If u = x^{2} − 2y^{2} and v = xy, find ∂(u, v)/∂(x, y).
u_{x} = 2x, u_{y} = −4y, v_{x} = y, v_{y} = x
J = (2x)(x) − (−4y)(y) = 2x^{2} + 4y^{2}
:::

:::note Example 18 (verify JJ' = 1)
If x = u(1 − v) and y = uv, find J = ∂(x, y)/∂(u, v) and J' = ∂(u, v)/∂(x, y), and verify JJ' = 1.
x_{u} = 1 − v, x_{v} = −u, y_{u} = v, y_{v} = u ⇒ J = (1 − v)u − (−u)(v) = u
Solving: x + y = u ⇒ u = x + y and v = y/(x + y).
u_{x} = 1, u_{y} = 1, v_{x} = −y/(x + y)^{2}, v_{y} = x/(x + y)^{2}
J' = (1)(x/(x + y)^{2}) − (1)(−y/(x + y)^{2}) = 1/(x + y) = 1/u
Hence JJ' = u · (1/u) = 1.
:::

:::note Example 19 (functional dependence)
Show that u = (x + y)/(1 − xy) and v = tan^{−1}x + tan^{−1}y are functionally dependent, and find the relation.
u_{x} = [(1 − xy) + y(x + y)]/(1 − xy)^{2} = (1 + y^{2})/(1 − xy)^{2},   u_{y} = (1 + x^{2})/(1 − xy)^{2}
v_{x} = 1/(1 + x^{2}),   v_{y} = 1/(1 + y^{2})
J = u_{x}v_{y} − u_{y}v_{x} = 1/(1 − xy)^{2} − 1/(1 − xy)^{2} = 0, so u and v are functionally dependent.
Relation: tan v = tan(tan^{−1}x + tan^{−1}y) = (x + y)/(1 − xy) = u, i.e. **u = tan v**.
:::

# 1.6 Taylor's and Maclaurin's Series for Two Variables

## 1.6.1 Taylor's series (statement)

If f(x, y) and all its partial derivatives up to the required order are continuous in a neighbourhood of the point (a, b), then

**f(a + h, b + k) = f(a, b) + [h f_{x} + k f_{y}] + (1/2!)[h^{2} f_{xx} + 2hk f_{xy} + k^{2} f_{yy}] + (1/3!)[h^{3} f_{xxx} + 3h^{2}k f_{xxy} + 3hk^{2} f_{xyy} + k^{3} f_{yyy}] + ...**

where all derivatives are evaluated at (a, b). Putting a + h = x and b + k = y (so h = x − a, k = y − b), the **Taylor series of f(x, y) about (a, b)** is

**f(x, y) = f(a, b) + [(x − a) f_{x} + (y − b) f_{y}] + (1/2!)[(x − a)^{2} f_{xx} + 2(x − a)(y − b) f_{xy} + (y − b)^{2} f_{yy}] + ...**

## 1.6.2 Maclaurin's series (statement)

Taking the point (a, b) = (0, 0) gives **Maclaurin's series**:

**f(x, y) = f(0, 0) + [x f_{x} + y f_{y}] + (1/2!)[x^{2} f_{xx} + 2xy f_{xy} + y^{2} f_{yy}] + (1/3!)[x^{3} f_{xxx} + 3x^{2}y f_{xxy} + 3xy^{2} f_{xyy} + y^{3} f_{yyy}] + ...**

with derivatives evaluated at (0, 0). These expansions give **polynomial approximations** of a function near a point, used in error analysis, numerical methods and optimisation.

:::note Example 20 (Taylor series)
Expand f(x, y) = x^{2}y + 3y − 2 in powers of (x − 1) and (y + 2).
Here (a, b) = (1, −2). f(1, −2) = (1)(−2) + 3(−2) − 2 = −10
f_{x} = 2xy → −4;   f_{y} = x^{2} + 3 → 4
f_{xx} = 2y → −4;   f_{xy} = 2x → 2;   f_{yy} = 0
f_{xxy} = 2; all other third-order derivatives are 0; fourth and higher are 0.
f(x, y) = −10 + [−4(x − 1) + 4(y + 2)] + (1/2)[−4(x − 1)^{2} + 2·2(x − 1)(y + 2)] + (1/6)[3·2(x − 1)^{2}(y + 2)]
= −10 − 4(x − 1) + 4(y + 2) − 2(x − 1)^{2} + 2(x − 1)(y + 2) + (x − 1)^{2}(y + 2)
Check at (2, 0): f = 4·0 + 0 − 2 = −2; series: −10 − 4 + 8 − 2 + 4 + 2 = −2.   Correct.
:::

:::note Example 21 (Maclaurin series)
Expand e^{x} log(1 + y) in powers of x and y up to terms of the third degree.
f(0, 0) = 0;  f_{x} = e^{x} log(1 + y) → 0;  f_{y} = e^{x}/(1 + y) → 1
f_{xx} = e^{x} log(1 + y) → 0;  f_{xy} = e^{x}/(1 + y) → 1;  f_{yy} = −e^{x}/(1 + y)^{2} → −1
f_{xxx} → 0;  f_{xxy} = e^{x}/(1 + y) → 1;  f_{xyy} = −e^{x}/(1 + y)^{2} → −1;  f_{yyy} = 2e^{x}/(1 + y)^{3} → 2
f(x, y) = y + (1/2)[2xy − y^{2}] + (1/6)[3x^{2}y − 3xy^{2} + 2y^{3}] + ...
= **y + xy − y^{2}/2 + x^{2}y/2 − xy^{2}/2 + y^{3}/3 + ...**
:::

:::note Example 22
Expand e^{x} cos y about (0, 0) up to second-degree terms.
f(0,0) = 1; f_{x} = e^{x}cos y → 1; f_{y} = −e^{x}sin y → 0; f_{xx} → 1; f_{xy} = −e^{x}sin y → 0; f_{yy} = −e^{x}cos y → −1
e^{x} cos y = 1 + x + (1/2)(x^{2} − y^{2}) + ...
:::

:::note Example 23
Expand e^{x} sin y in powers of x and y up to third-degree terms.
f(0, 0) = 0; f_{x} = e^{x} sin y → 0; f_{y} = e^{x} cos y → 1
f_{xx} → 0; f_{xy} = e^{x} cos y → 1; f_{yy} = −e^{x} sin y → 0
f_{xxx} → 0; f_{xxy} = e^{x} cos y → 1; f_{xyy} = −e^{x} sin y → 0; f_{yyy} = −e^{x} cos y → −1
e^{x} sin y = y + (1/2)(2xy) + (1/6)(3x^{2}y − y^{3}) + ... = **y + xy + x^{2}y/2 − y^{3}/6 + ...**
(Check: (1 + x + x^{2}/2)(y − y^{3}/6) gives the same terms up to degree 3.)
:::

# 1.7 Maxima and Minima of Functions of Two Variables

## 1.7.1 Definitions

A function f(x, y) has a **maximum** at (a, b) if f(a, b) > f(a + h, b + k) for all small positive or negative values of h and k; that is, f(a, b) is greater than the values of f at all nearby points. It has a **minimum** at (a, b) if f(a, b) < f(a + h, b + k) for all small h, k. Maximum and minimum values together are called **extreme values** (extrema).

A point where f_{x} = 0 and f_{y} = 0 is called a **stationary point** (or critical point). Every extreme value occurs at a stationary point, but a stationary point need not be an extreme point: it may be a **saddle point**, where f increases in some directions and decreases in others (like the middle of a horse's saddle).

## 1.7.2 Conditions for maxima and minima

- **Necessary conditions:** f_{x} = 0 and f_{y} = 0 at (a, b).
- **Sufficient conditions:** let r = f_{xx}, s = f_{xy}, t = f_{yy}, evaluated at the stationary point (a, b). Then:

| Condition at (a, b) | Conclusion |
|---|---|
| rt − s^{2} > 0 and r < 0 | f has a **maximum** at (a, b) |
| rt − s^{2} > 0 and r > 0 | f has a **minimum** at (a, b) |
| rt − s^{2} < 0 | (a, b) is a **saddle point** (no extreme value) |
| rt − s^{2} = 0 | **Doubtful**: further investigation is needed |

:::fig Working rule to find maxima and minima of f(x, y)
type: steps
cols: 5
Find f_x and f_y | first partial derivatives | blue
Solve f_x = 0, f_y = 0 | gives stationary points | cream
Find r, s, t | r = f_xx, s = f_xy, t = f_yy | green
Test rt − s² at each point | sign of rt − s² and r | pink
Conclude | max, min or saddle; find the value | lav
:::

:::note Example 24
Find the extreme values of f(x, y) = x^{3} + y^{3} − 3xy.
f_{x} = 3x^{2} − 3y = 0 ⇒ y = x^{2};   f_{y} = 3y^{2} − 3x = 0 ⇒ x = y^{2}
Substituting: x = x^{4} ⇒ x(x^{3} − 1) = 0 ⇒ x = 0 or x = 1. Stationary points: (0, 0) and (1, 1).
r = f_{xx} = 6x,   s = f_{xy} = −3,   t = f_{yy} = 6y
At (0, 0): rt − s^{2} = 0 − 9 = −9 < 0 ⇒ saddle point.
At (1, 1): rt − s^{2} = 36 − 9 = 27 > 0 and r = 6 > 0 ⇒ **minimum**. Minimum value f(1, 1) = 1 + 1 − 3 = **−1**.
:::

:::note Example 25
Find the maximum and minimum values of f(x, y) = x^{3} + 3xy^{2} − 15x^{2} − 15y^{2} + 72x.
f_{x} = 3x^{2} + 3y^{2} − 30x + 72 = 0 ⇒ x^{2} + y^{2} − 10x + 24 = 0 ... (1)
f_{y} = 6xy − 30y = 0 ⇒ 6y(x − 5) = 0 ⇒ y = 0 or x = 5
If y = 0: x^{2} − 10x + 24 = 0 ⇒ x = 4, 6.   If x = 5: 25 + y^{2} − 50 + 24 = 0 ⇒ y^{2} = 1 ⇒ y = ±1.
Stationary points: (4, 0), (6, 0), (5, 1), (5, −1).
r = 6x − 30,   s = 6y,   t = 6x − 30
(4, 0): r = −6, s = 0, t = −6, rt − s^{2} = 36 > 0, r < 0 ⇒ **maximum**, f(4, 0) = 64 − 240 + 288 = **112**
(6, 0): r = 6, s = 0, t = 6, rt − s^{2} = 36 > 0, r > 0 ⇒ **minimum**, f(6, 0) = 216 − 540 + 432 = **108**
(5, ±1): r = 0, s = ±6, t = 0, rt − s^{2} = −36 < 0 ⇒ saddle points.
:::

:::note Example 26 (application)
A rectangular box open at the top is to have a volume of 32 cubic units. Find its dimensions so that the total surface area is a minimum.
Let the length, breadth and height be x, y, z. Volume xyz = 32 ⇒ z = 32/(xy).
Surface area S = xy + 2yz + 2zx = xy + 64/x + 64/y
S_{x} = y − 64/x^{2} = 0 and S_{y} = x − 64/y^{2} = 0 ⇒ x^{2}y = 64 and xy^{2} = 64 ⇒ x = y = 4, and z = 32/16 = 2.
r = S_{xx} = 128/x^{3} = 2,   s = S_{xy} = 1,   t = S_{yy} = 128/y^{3} = 2
rt − s^{2} = 4 − 1 = 3 > 0 and r > 0 ⇒ minimum.
Dimensions: **4 × 4 × 2**, minimum surface area S = 16 + 16 + 16 = **48 square units**.
:::

:::note Example 27
Find the minimum value of x^{2} + y^{2} + 6x + 12.
f_{x} = 2x + 6 = 0 ⇒ x = −3;   f_{y} = 2y = 0 ⇒ y = 0.   r = 2, s = 0, t = 2, rt − s^{2} = 4 > 0, r > 0 ⇒ minimum.
Minimum value f(−3, 0) = 9 + 0 − 18 + 12 = **3**.
:::

:::note Example 28
Find the maximum value of f(x, y) = xy(a − x − y), where a > 0.
f = axy − x^{2}y − xy^{2}
f_{x} = ay − 2xy − y^{2} = y(a − 2x − y) = 0,   f_{y} = ax − x^{2} − 2xy = x(a − x − 2y) = 0
Stationary points: (0, 0), (0, a), (a, 0) and, solving a − 2x − y = 0 and a − x − 2y = 0, (a/3, a/3).
r = −2y,   s = a − 2x − 2y,   t = −2x
(0, 0): rt − s^{2} = −a^{2} < 0 ⇒ saddle. (0, a) and (a, 0): rt − s^{2} = −a^{2} < 0 ⇒ saddle.
(a/3, a/3): r = −2a/3, s = −a/3, t = −2a/3; rt − s^{2} = 4a^{2}/9 − a^{2}/9 = a^{2}/3 > 0 and r < 0 ⇒ **maximum**
Maximum value f(a/3, a/3) = (a/3)(a/3)(a − 2a/3) = **a^{3}/27**
:::

## 1.7.3 Practice problems (with answers)

:::panel
1. If u = x^{2}y + y^{2}z + z^{2}x, show that u_{x} + u_{y} + u_{z} = (x + y + z)^{2}.
2. If z = log(e^{x} + e^{y}), show that z_{xx} z_{yy} − (z_{xy})^{2} = 0.
3. If u = x^{2}y with x = cos t, y = sin t, find du/dt. Answer: cos^{3}t − 2 sin^{2}t cos t.
4. If x = u(1 − v), y = uv, find ∂(x, y)/∂(u, v). Answer: u.
5. If u = x + y + z, v = y + z, w = z, find ∂(u, v, w)/∂(x, y, z). Answer: 1.
6. Expand e^{x} cos y about (0, 0) up to second-degree terms. Answer: 1 + x + (x^{2} − y^{2})/2.
7. Find the extreme values of x^{4} + y^{4} − 2x^{2} + 4xy − 2y^{2}. Answer: minimum −8 at (√2, −√2) and (−√2, √2); (0, 0) needs further investigation (rt − s^{2} = 0).
8. Find the minimum of x^{2} + y^{2} + 6x + 12. Answer: 3 at (−3, 0).
:::

# Quick Revision

:::panel
- Partial derivative ∂z/∂x: differentiate with respect to x keeping y constant (slope of the surface in the x-direction). Mixed partials are equal when continuous: f_{xy} = f_{yx}.
- Laplace's equation u_{xx} + u_{yy} = 0: satisfied by log(x^{2} + y^{2}), e^{x}(x cos y − y sin y); in 3D by (x^{2} + y^{2} + z^{2})^{−1/2}.
- Total differential du = u_{x} dx + u_{y} dy (used for errors). Total derivative du/dt = u_{x} (dx/dt) + u_{y} (dy/dt).
- Implicit function f(x, y) = c: dy/dx = −f_{x}/f_{y}.
- Composite function: ∂u/∂r = u_{x} x_{r} + u_{y} y_{r}; follow every path in the dependency diagram. u = f(x − y, y − z, z − x) ⇒ u_{x} + u_{y} + u_{z} = 0.
- Jacobian ∂(u, v)/∂(x, y) = u_{x}v_{y} − u_{y}v_{x}. Polar: r. Spherical: r^{2} sin θ. JJ' = 1; chain rule; J = 0 ⇔ functional dependence.
- Taylor: f(a + h, b + k) = f + (hf_{x} + kf_{y}) + (1/2!)(h^{2}f_{xx} + 2hkf_{xy} + k^{2}f_{yy}) + ...; Maclaurin: about (0, 0).
- Maxima/minima: solve f_{x} = f_{y} = 0; r = f_{xx}, s = f_{xy}, t = f_{yy}. rt − s^{2} > 0: max if r < 0, min if r > 0. rt − s^{2} < 0: saddle. rt − s^{2} = 0: doubtful.
:::

# 1.8 Important Exam Questions

:::panel
1. If u = log(x^{2} + y^{2}), show that u_{xx} + u_{yy} = 0.
2. If u = e^{x}(x cos y − y sin y), show that u_{xx} + u_{yy} = 0.
3. If u = (x^{2} + y^{2} + z^{2})^{−1/2}, prove that u_{xx} + u_{yy} + u_{zz} = 0.
4. If u = x^{2} + y^{2}, x = at^{2}, y = 2at, find du/dt using the total derivative and verify.
5. If u = f(x − y, y − z, z − x), show that u_{x} + u_{y} + u_{z} = 0.
6. If z = f(x, y), x = r cos θ, y = r sin θ, prove that z_{x}^{2} + z_{y}^{2} = z_{r}^{2} + (1/r^{2}) z_{θ}^{2}.
7. Define the Jacobian. If x = r cos θ, y = r sin θ, show that JJ' = 1.
8. If x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ, show that ∂(x, y, z)/∂(r, θ, φ) = r^{2} sin θ.
9. Show that u = (x + y)/(1 − xy) and v = tan^{−1}x + tan^{−1}y are functionally dependent and find the relation.
10. Expand e^{x} log(1 + y) in powers of x and y up to the third degree.
11. Expand x^{2}y + 3y − 2 in powers of (x − 1) and (y + 2) using Taylor's theorem.
12. Find the extreme values of x^{3} + y^{3} − 3xy.
13. Find the maxima and minima of x^{3} + 3xy^{2} − 15x^{2} − 15y^{2} + 72x.
14. Find the dimensions of a rectangular box, open at the top, of volume 32 cc, for which the surface area is least.
:::
