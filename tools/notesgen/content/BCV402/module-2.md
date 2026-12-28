---
code: BCV402
subject: Fluid Mechanics and Hydraulics
scheme: VTU 2022 Scheme
module: 2
title: Kinematics and Dynamics of Flow
syllabus: Kinematics - types of flow, continuity equation in Cartesian coordinates, velocity potential, stream function, flow nets. Dynamics - Euler's equation of motion, Bernoulli's equation, applications - venturimeter, orifice meter, pitot tube.
---

# 2.1 Fluid Kinematics

**Kinematics** describes the motion of a fluid (velocity, acceleration, flow pattern) **without** the forces that cause it.

**Two methods of description**

| Lagrangian method | Eulerian method |
|---|---|
| One particle is followed during its motion | A fixed point in space is watched |
| Velocity and acceleration of this particle are found | Velocity and pressure at this point are found |
| Like following one car through a town | Like watching the traffic at one crossing |
| Difficult, seldom used | Used in fluid mechanics |

## 2.1.1 Lines that show the flow

- **Path line:** the path of **one particle** over a period of time.
- **Streamline:** an imaginary line whose **tangent** at every point gives the direction of the velocity at one instant. No fluid crosses a streamline, and two streamlines never cross. Its equation is **dx/u = dy/v = dz/w**.
- **Stream tube:** a bundle of streamlines that forms a tube. Fluid enters and leaves only at its ends.
- **Streak line:** the line of all particles that have passed through **one fixed point**, for example smoke from a chimney.

In steady flow the path line, the streamline and the streak line are the same.

:::fig Lines of flow
type: draw
size: 460 102.6
pline 30.0 29.6 35.4 30.9 40.8 32.2 46.2 33.4 51.7 34.6 57.1 35.7 62.5 36.7 67.9 37.5 73.3 38.3 78.8 38.8 84.2 39.3 89.6 39.5 95.0 39.6 100.4 39.5 105.8 39.3 111.2 38.8 116.7 38.3 122.1 37.5 127.5 36.7 132.9 35.7 138.3 34.6 143.8 33.4 149.2 32.2 154.6 30.9 160.0 29.6 navy
pline 30.0 45.6 35.4 47.3 40.8 49 46.2 50.6 51.7 52.1 57.1 53.5 62.5 54.8 67.9 55.9 73.3 56.9 78.8 57.6 84.2 58.2 89.6 58.5 95.0 58.6 100.4 58.5 105.8 58.2 111.2 57.6 116.7 56.9 122.1 55.9 127.5 54.8 132.9 53.5 138.3 52.1 143.8 50.6 149.2 49 154.6 47.3 160.0 45.6 navy
pline 30.0 61.6 35.4 63.7 40.8 65.7 46.2 67.7 51.7 69.6 57.1 71.3 62.5 72.9 67.9 74.3 73.3 75.5 78.8 76.4 84.2 77.1 89.6 77.5 95.0 77.6 100.4 77.5 105.8 77.1 111.2 76.4 116.7 75.5 122.1 74.3 127.5 72.9 132.9 71.3 138.3 69.6 143.8 67.7 149.2 65.7 154.6 63.7 160.0 61.6 red
pline 30.0 77.6 35.4 80.1 40.8 82.5 46.2 84.9 51.7 87.1 57.1 89.2 62.5 91 67.9 92.7 73.3 94.1 78.8 95.2 84.2 96 89.6 96.4 95.0 96.6 100.4 96.4 105.8 96 111.2 95.2 116.7 94.1 122.1 92.7 127.5 91 132.9 89.2 138.3 87.1 143.8 84.9 149.2 82.5 154.6 80.1 160.0 77.6 navy
arrow 78.8 76.4 122.3 82.8 gold
dot 78.8 76.4
text 125.3 81.2 "V" left bold size=7.2
text 95 7 "(a) streamlines" center bold size=7
poly 205 71.6 210.5 71.9 216 72.2 221.5 72.4 227 72.5 232.5 72.6 238 72.6 243.5 72.4 249 72.1 254.5 71.7 260 71.1 265.5 70.4 271 69.5 276.5 68.5 282 67.4 287.5 66.1 293 64.7 298.5 63.3 304 61.8 309.5 60.2 315 58.6 315 32.6 309.5 32.9 304 33.2 298.5 33.4 293 33.5 287.5 33.6 282 33.6 276.5 33.4 271 33.1 265.5 32.7 260 32.1 254.5 31.4 249 30.5 243.5 29.5 238 28.4 232.5 27.1 227 25.7 221.5 24.3 216 22.8 210.5 21.2 205 19.6 thin fill=blue
pline 205.0 71.6 210.5 71.9 216.0 72.2 221.5 72.4 227.0 72.5 232.5 72.6 238.0 72.6 243.5 72.4 249.0 72.1 254.5 71.7 260.0 71.1 265.5 70.4 271.0 69.5 276.5 68.5 282.0 67.4 287.5 66.1 293.0 64.7 298.5 63.3 304.0 61.8 309.5 60.2 315.0 58.6 navy
pline 205.0 58.6 210.5 59.2 216.0 59.8 221.5 60.3 227.0 60.8 232.5 61.2 238.0 61.5 243.5 61.7 249.0 61.7 254.5 61.6 260.0 61.4 265.5 61 271.0 60.4 276.5 59.7 282.0 58.9 287.5 58 293.0 56.9 298.5 55.8 304.0 54.6 309.5 53.4 315.0 52.1 navy
pline 205.0 45.6 210.5 46.5 216.0 47.5 221.5 48.3 227.0 49.1 232.5 49.8 238.0 50.5 243.5 50.9 249.0 51.3 254.5 51.5 260.0 51.6 265.5 51.5 271.0 51.3 276.5 50.9 282.0 50.5 287.5 49.8 293.0 49.1 298.5 48.3 304.0 47.5 309.5 46.5 315.0 45.6 navy
pline 205.0 32.6 210.5 33.9 216.0 35.1 221.5 36.3 227.0 37.4 232.5 38.5 238.0 39.4 243.5 40.2 249.0 40.9 254.5 41.5 260.0 41.8 265.5 42.1 271.0 42.2 276.5 42.2 282.0 42 287.5 41.7 293.0 41.3 298.5 40.8 304.0 40.3 309.5 39.7 315.0 39.1 navy
pline 205.0 19.6 210.5 21.2 216.0 22.8 221.5 24.3 227.0 25.7 232.5 27.1 238.0 28.4 243.5 29.5 249.0 30.5 254.5 31.4 260.0 32.1 265.5 32.7 271.0 33.1 276.5 33.4 282.0 33.6 287.5 33.6 293.0 33.5 298.5 33.4 304.0 33.2 309.5 32.9 315.0 32.6 navy
ellipse 205 45.6 5 26 thin fill=cream
ellipse 315 45.6 3 13 thin fill=cream
text 260 7 "(b) stream tube" center bold size=7
poly 354 15.6 366 15.6 366 59.6 354 59.6 thin fill=grey
pline 360.0 61.6 366.0 73.6 378.0 79.6 396.0 77.6 414.0 85.6 434.0 83.6 452.0 91.6 red
text 406 7 "(c) streak line" center bold size=7
text 380 57 "smoke of a chimney" left size=6.6
:::

# 2.2 Types of Flow

| Types | Meaning | Examples |
|---|---|---|
| **Steady** | Velocity, pressure and density at a point do not change with **time**: ∂V/∂t = 0 | Constant discharge in a pipe |
| **Unsteady** | They change with time: ∂V/∂t ≠ 0 | A tank that is being emptied, a flood wave |
| **Uniform** | At a given time the velocity does not change along the **distance**: ∂V/∂s = 0 | Flow in a pipe of constant diameter |
| **Non-uniform** | The velocity changes along the distance: ∂V/∂s ≠ 0 | Flow in a tapering pipe |
| **Laminar** | Particles move in smooth layers, no mixing across the layers. Pipe: Reynolds number **below 2000** | Oil in a thin tube, blood in small vessels |
| **Turbulent** | Particles move in a zigzag way, with eddies. Pipe: Reynolds number **above 4000** | Water in supply pipes, rivers |
| **Compressible** | Density changes: ρ is not constant | Gas at high speed |
| **Incompressible** | Density is constant | Liquids, air at low speed |
| **Rotational** | Particles also rotate about their own axes | Liquid in a rotating tank (forced vortex) |
| **Irrotational** | Particles do not rotate about their own axes | Flow above the outlet of a wash basin (free vortex) |
| **One-dimensional** | Velocity depends on one coordinate: u = f(x) | Mean velocity in a pipe |
| **Two-dimensional** | u = f(x, y), v = f(x, y) | Flow over a long weir |
| **Three-dimensional** | u, v, w = f(x, y, z) | Flow in a river bend |

**Reynolds number** Re = ρVd/μ = Vd/ν. Between 2000 and 4000 the flow in a pipe is in **transition**.

**Combinations:** a constant discharge through a tapering pipe is *steady non-uniform* flow. A changing discharge in a pipe of constant diameter is *unsteady uniform* flow.

# 2.3 Discharge and Continuity Equation

**Discharge** Q is the volume of fluid that passes a section per second: **Q = A V**. Unit: m^{3}/s (cumec), or litres per second (1 m^{3}/s = 1000 l/s).

The **continuity equation** is the law of **conservation of mass**: the mass that enters is equal to the mass that leaves.

:::panel
One-dimensional flow: ρ_{1} A_{1} V_{1} = ρ_{2} A_{2} V_{2}
Incompressible fluid: A_{1} V_{1} = A_{2} V_{2} = Q
:::

:::note Example 1 (branching pipe)
A pipe of 300 mm diameter carries water at 2.5 m/s. It branches into pipes of 200 mm and 150 mm. The velocity in the 150 mm pipe is 2 m/s. Find the discharge and the velocity in the 200 mm pipe.
Q = π/4 × 0.3^{2} × 2.5 = **0.1767 m^{3}/s**. Q_{3} = π/4 × 0.15^{2} × 2 = 0.0353 m^{3}/s.
Q_{2} = 0.1767 − 0.0353 = 0.1414 m^{3}/s. V_{2} = 0.1414/(π/4 × 0.2^{2}) = **4.5 m/s**.
:::

## 2.3.1 Continuity equation in Cartesian coordinates

:::fig Mass flow through a small box of fluid in the direction x
type: draw
size: 460 118.6
poly 150 24.6 270 24.6 270 86.6 150 86.6 thin fill=blue
poly 150 86.6 270 86.6 312 112.6 192 112.6 thin fill=cream
poly 270 24.6 312 50.6 312 112.6 270 86.6 thin fill=lav
arrow 94 61.6 147 61.6 red
text 90 59 "ρu dy dz" right size=7.2
arrow 291 70.6 349 70.6 red
text 353 72 "ρu dy dz" left size=7.2
text 353 62 "+ ∂/∂x (ρu dy dz) dx" left size=7.2
dim 150.0 16.6 270.0 16.6 ""
text 210 19 "" center size=7
text 210 7 "dx" center size=7
text 156 39 "dy" left size=7
text 295 29 "dz" left size=7
arrow 60 14.6 94 14.6 navy
arrow 60 14.6 60 48.6 navy
arrow 60 14.6 80 27.6 navy
text 97 12 "x (u)" left size=6.8
text 57 49 "y (v)" right size=6.8
text 82 28 "z (w)" left size=6.8
:::

Take a small box of fluid with the sides dx, dy and dz. The velocity components are u, v and w in the directions x, y and z.

**Direction x.** Mass that enters the left face per second = ρu × dy dz.

Mass that leaves the right face per second = ρu dy dz + ∂/∂x (ρu dy dz) dx

Gain of mass in the direction x = entering − leaving = −∂(ρu)/∂x × dx dy dz

**Directions y and z.** In the same way: −∂(ρv)/∂y dx dy dz and −∂(ρw)/∂z dx dy dz.

**Total gain per second** = −[∂(ρu)/∂x + ∂(ρv)/∂y + ∂(ρw)/∂z] dx dy dz

The mass in the box is ρ dx dy dz, so its rate of increase is also (∂ρ/∂t) dx dy dz. Both are equal:

:::panel
General: ∂ρ/∂t + ∂(ρu)/∂x + ∂(ρv)/∂y + ∂(ρw)/∂z = 0
Steady flow: ∂(ρu)/∂x + ∂(ρv)/∂y + ∂(ρw)/∂z = 0
Steady, incompressible: ∂u/∂x + ∂v/∂y + ∂w/∂z = 0
Two-dimensional: ∂u/∂x + ∂v/∂y = 0
:::

:::note Example 2 (find the third component)
For an incompressible fluid u = 2x^{2} and v = xyz. Find w.
∂u/∂x = 4x, ∂v/∂y = xz. Continuity: ∂w/∂z = −4x − xz.
Integrate with respect to z: **w = −4xz − xz^{2}/2 + f(x, y)**.
:::

## 2.3.2 Velocity and acceleration of a particle

Velocity: V = u**i** + v**j** + w**k**, with the magnitude √(u^{2} + v^{2} + w^{2}).

The **total acceleration** has two parts:

:::panel
a_{x} = u ∂u/∂x + v ∂u/∂y + w ∂u/∂z + ∂u/∂t
a_{y} = u ∂v/∂x + v ∂v/∂y + w ∂v/∂z + ∂v/∂t
a_{z} = u ∂w/∂x + v ∂w/∂y + w ∂w/∂z + ∂w/∂t
:::

- **Local acceleration** (∂u/∂t, ...): change of velocity with time at the point. It is zero in steady flow.
- **Convective acceleration** (the other terms): change of velocity because the particle moves to another place. It is zero in uniform flow.

:::note Example 3 (velocity and acceleration at a point)
A steady flow has u = x^{2}y, v = y^{2}z, w = −(2xyz + yz^{2}). Show that it is a possible flow. Find the velocity and the acceleration at the point (2, 1, 3).
∂u/∂x = 2xy, ∂v/∂y = 2yz, ∂w/∂z = −(2xy + 2yz). The sum is 0, so the flow is **possible**.
u = 4, v = 3, w = −(12 + 9) = −21. V = √(16 + 9 + 441) = **21.59 units**.
a_{x} = u(2xy) + v(x^{2}) = 4 × 4 + 3 × 4 = 28.
a_{y} = v(2yz) + w(y^{2}) = 3 × 6 − 21 × 1 = −3.
a_{z} = u(−2yz) + v(−2xz − z^{2}) + w(−2xy − 2yz) = 4(−6) + 3(−21) − 21(−10) = 123.
a = √(28^{2} + 3^{2} + 123^{2}) = **126.2 units**.
:::

# 2.4 Velocity Potential and Stream Function

## 2.4.1 Velocity potential

The **velocity potential** φ is a scalar function of space and time. Its **negative derivative** in any direction gives the velocity in that direction:

:::panel
u = −∂φ/∂x, v = −∂φ/∂y, w = −∂φ/∂z
:::

The minus sign shows that the flow goes in the direction of decreasing φ.

**Properties**

- Put these into the continuity equation: ∂^{2}φ/∂x^{2} + ∂^{2}φ/∂y^{2} + ∂^{2}φ/∂z^{2} = 0. This is the **Laplace equation**. If φ satisfies it, the flow is a possible steady incompressible flow.
- The rotation about the z axis is ω_{z} = ½(∂v/∂x − ∂u/∂y). With φ: ω_{z} = ½(−∂^{2}φ/∂x∂y + ∂^{2}φ/∂y∂x) = 0. So **if φ exists, the flow is irrotational**.

## 2.4.2 Stream function

The **stream function** ψ is a scalar function of space and time for **two-dimensional** flow. Its derivative in any direction gives the velocity at **right angles** (anticlockwise) to that direction:

:::panel
∂ψ/∂x = v, ∂ψ/∂y = −u
:::

**Properties**

- ∂u/∂x + ∂v/∂y = −∂^{2}ψ/∂x∂y + ∂^{2}ψ/∂y∂x = 0. So **if ψ exists, the flow is possible** (it satisfies continuity). It may be rotational or irrotational.
- ω_{z} = ½(∂^{2}ψ/∂x^{2} + ∂^{2}ψ/∂y^{2}). If ψ satisfies the Laplace equation, the flow is irrotational.
- ψ is **constant along a streamline**. The difference ψ_{2} − ψ_{1} is the discharge per unit width between two streamlines.

## 2.4.3 Relation between φ and ψ

From the definitions: u = −∂φ/∂x = −∂ψ/∂y and v = −∂φ/∂y = ∂ψ/∂x. So:

:::panel
∂φ/∂x = ∂ψ/∂y and ∂φ/∂y = −∂ψ/∂x (Cauchy-Riemann equations)
:::

**Equipotential lines and streamlines cross at right angles.**

- Along an equipotential line dφ = 0: (∂φ/∂x) dx + (∂φ/∂y) dy = −u dx − v dy = 0, so the slope is dy/dx = −u/v.
- Along a streamline dψ = 0: v dx − u dy = 0, so the slope is dy/dx = v/u.
- Product of the slopes = (−u/v) × (v/u) = **−1**. So they are perpendicular.

:::note Example 4 (from the velocity potential)
The velocity potential is φ = 5(x^{2} − y^{2}). Find the velocity at (4, 5) and the stream function.
u = −∂φ/∂x = −10x = −40; v = −∂φ/∂y = 10y = 50. V = √(40^{2} + 50^{2}) = **64.03 units**.
∂ψ/∂y = −u = 10x, so ψ = 10xy + f(x). ∂ψ/∂x = v = 10y gives 10y + f′(x) = 10y, so f is a constant. **ψ = 10xy**.
Check: ∂^{2}φ/∂x^{2} + ∂^{2}φ/∂y^{2} = 10 − 10 = 0, a possible flow.
:::

:::note Example 5 (from the stream function)
The stream function is ψ = 5x − 6y. Find the velocity components and the size and direction of the resultant velocity.
u = −∂ψ/∂y = 6, v = ∂ψ/∂x = 5. V = √(36 + 25) = **7.81 units**. tan θ = 5/6, θ = **39.8°** with the x axis. The velocity is the same at every point.
:::

# 2.5 Flow Net

A **flow net** is a grid of **streamlines** and **equipotential lines**. It is a picture of two-dimensional irrotational flow.

:::fig Flow net in a channel that becomes narrower
type: draw
size: 460 116.4
pline 20.0 7 25.0 7 30.0 7 35.0 7 40.0 7 45.0 7 50.0 7 55.0 7.1 60.0 7.1 65.0 7.1 70.0 7.1 75.0 7.2 80.0 7.3 85.0 7.4 90.0 7.5 95.0 7.7 100.0 7.9 105.0 8.2 110.0 8.7 115.0 9.2 120.0 9.9 125.0 10.8 130.0 11.9 135.0 13.2 140.0 14.7 145.0 16.3 150.0 18 155.0 19.7 160.0 21.3 165.0 22.8 170.0 24.1 175.0 25.2 180.0 26.1 185.0 26.8 190.0 27.3 195.0 27.8 200.0 28.1 205.0 28.3 210.0 28.5 215.0 28.6 220.0 28.7 225.0 28.8 230.0 28.9 235.0 28.9 240.0 28.9 245.0 28.9 250.0 29 255.0 29 260.0 29 265.0 29 270.0 29 275.0 29 280.0 29 thick
pline 20.0 25.4 25.0 25.4 30.0 25.4 35.0 25.4 40.0 25.4 45.0 25.4 50.0 25.4 55.0 25.4 60.0 25.4 65.0 25.5 70.0 25.5 75.0 25.5 80.0 25.6 85.0 25.6 90.0 25.7 95.0 25.8 100.0 26 105.0 26.1 110.0 26.4 115.0 26.7 120.0 27.2 125.0 27.7 130.0 28.3 135.0 29.1 140.0 30 145.0 31 150.0 32 155.0 33 160.0 34 165.0 34.9 170.0 35.7 175.0 36.3 180.0 36.8 185.0 37.3 190.0 37.6 195.0 37.9 200.0 38 205.0 38.2 210.0 38.3 215.0 38.4 220.0 38.4 225.0 38.5 230.0 38.5 235.0 38.5 240.0 38.6 245.0 38.6 250.0 38.6 255.0 38.6 260.0 38.6 265.0 38.6 270.0 38.6 275.0 38.6 280.0 38.6 navy
pline 20.0 43.8 25.0 43.8 30.0 43.8 35.0 43.8 40.0 43.8 45.0 43.8 50.0 43.8 55.0 43.8 60.0 43.8 65.0 43.8 70.0 43.8 75.0 43.8 80.0 43.9 85.0 43.9 90.0 43.9 95.0 43.9 100.0 44 105.0 44 110.0 44.1 115.0 44.2 120.0 44.4 125.0 44.6 130.0 44.8 135.0 45 140.0 45.3 145.0 45.7 150.0 46 155.0 46.3 160.0 46.7 165.0 47 170.0 47.2 175.0 47.4 180.0 47.6 185.0 47.8 190.0 47.9 195.0 48 200.0 48 205.0 48.1 210.0 48.1 215.0 48.1 220.0 48.1 225.0 48.2 230.0 48.2 235.0 48.2 240.0 48.2 245.0 48.2 250.0 48.2 255.0 48.2 260.0 48.2 265.0 48.2 270.0 48.2 275.0 48.2 280.0 48.2 navy
pline 20.0 62.2 25.0 62.2 30.0 62.2 35.0 62.2 40.0 62.2 45.0 62.2 50.0 62.2 55.0 62.2 60.0 62.2 65.0 62.2 70.0 62.2 75.0 62.2 80.0 62.1 85.0 62.1 90.0 62.1 95.0 62.1 100.0 62 105.0 62 110.0 61.9 115.0 61.8 120.0 61.6 125.0 61.4 130.0 61.2 135.0 61 140.0 60.7 145.0 60.3 150.0 60 155.0 59.7 160.0 59.3 165.0 59 170.0 58.8 175.0 58.6 180.0 58.4 185.0 58.2 190.0 58.1 195.0 58 200.0 58 205.0 57.9 210.0 57.9 215.0 57.9 220.0 57.9 225.0 57.8 230.0 57.8 235.0 57.8 240.0 57.8 245.0 57.8 250.0 57.8 255.0 57.8 260.0 57.8 265.0 57.8 270.0 57.8 275.0 57.8 280.0 57.8 navy
pline 20.0 80.6 25.0 80.6 30.0 80.6 35.0 80.6 40.0 80.6 45.0 80.6 50.0 80.6 55.0 80.6 60.0 80.6 65.0 80.5 70.0 80.5 75.0 80.5 80.0 80.4 85.0 80.4 90.0 80.3 95.0 80.2 100.0 80 105.0 79.9 110.0 79.6 115.0 79.3 120.0 78.8 125.0 78.3 130.0 77.7 135.0 76.9 140.0 76 145.0 75 150.0 74 155.0 73 160.0 72 165.0 71.1 170.0 70.3 175.0 69.7 180.0 69.2 185.0 68.7 190.0 68.4 195.0 68.1 200.0 68 205.0 67.8 210.0 67.7 215.0 67.6 220.0 67.6 225.0 67.5 230.0 67.5 235.0 67.5 240.0 67.4 245.0 67.4 250.0 67.4 255.0 67.4 260.0 67.4 265.0 67.4 270.0 67.4 275.0 67.4 280.0 67.4 navy
pline 20.0 99 25.0 99 30.0 99 35.0 99 40.0 99 45.0 99 50.0 99 55.0 98.9 60.0 98.9 65.0 98.9 70.0 98.9 75.0 98.8 80.0 98.7 85.0 98.6 90.0 98.5 95.0 98.3 100.0 98.1 105.0 97.8 110.0 97.3 115.0 96.8 120.0 96.1 125.0 95.2 130.0 94.1 135.0 92.8 140.0 91.3 145.0 89.7 150.0 88 155.0 86.3 160.0 84.7 165.0 83.2 170.0 81.9 175.0 80.8 180.0 79.9 185.0 79.2 190.0 78.7 195.0 78.2 200.0 77.9 205.0 77.7 210.0 77.5 215.0 77.4 220.0 77.3 225.0 77.2 230.0 77.1 235.0 77.1 240.0 77.1 245.0 77.1 250.0 77 255.0 77 260.0 77 265.0 77 270.0 77 275.0 77 280.0 77 thick
pline 26.0 7 26.0 12.8 26.0 18.5 26.0 24.3 26.0 30 26.0 35.8 26.0 41.5 26.0 47.3 26.0 53 26.0 58.7 26.0 64.5 26.0 70.2 26.0 76 26.0 81.7 26.0 87.5 26.0 93.2 26.0 99 gold
pline 44.4 7 44.4 12.8 44.4 18.5 44.4 24.3 44.4 30 44.4 35.8 44.4 41.5 44.4 47.3 44.4 53 44.4 58.7 44.4 64.5 44.4 70.2 44.4 76 44.4 81.7 44.4 87.5 44.4 93.2 44.4 99 gold
pline 62.8 7.1 62.8 12.8 62.7 18.6 62.7 24.3 62.7 30 62.7 35.8 62.7 41.5 62.7 47.3 62.6 53 62.7 58.7 62.7 64.5 62.7 70.2 62.7 76 62.7 81.7 62.7 87.4 62.8 93.2 62.8 98.9 gold
pline 81.1 7.3 81.0 13 81.0 18.7 80.9 24.4 80.8 30.1 80.8 35.9 80.8 41.6 80.7 47.3 80.7 53 80.7 58.7 80.8 64.4 80.8 70.1 80.8 75.9 80.9 81.6 81.0 87.3 81.0 93 81.1 98.7 gold
pline 99.4 7.9 99.1 13.5 98.9 19.2 98.7 24.8 98.5 30.4 98.4 36.1 98.3 41.7 98.2 47.4 98.2 53 98.2 58.6 98.3 64.3 98.4 69.9 98.5 75.6 98.7 81.2 98.9 86.8 99.1 92.5 99.4 98.1 gold
pline 117.5 9.5 116.8 15 116.1 20.4 115.6 25.8 115.2 31.3 114.8 36.7 114.6 42.1 114.5 47.6 114.4 53 114.5 58.4 114.6 63.9 114.8 69.3 115.2 74.7 115.6 80.2 116.1 85.6 116.8 91 117.5 96.5 gold
pline 134.9 13.1 133.6 18.1 132.4 23.1 131.5 28.1 130.7 33.1 130.1 38.1 129.7 43 129.4 48 129.3 53 129.4 58 129.7 63 130.1 67.9 130.7 72.9 131.5 77.9 132.4 82.9 133.6 87.9 134.9 92.9 gold
pline 150.8 18.3 149.4 22.6 148.2 27 147.2 31.3 146.3 35.6 145.7 40 145.2 44.3 144.9 48.7 144.8 53 144.9 57.3 145.2 61.7 145.7 66 146.3 70.4 147.2 74.7 148.2 79 149.4 83.4 150.8 87.7 gold
pline 164.7 22.7 163.7 26.5 162.8 30.3 162.1 34.1 161.5 37.9 161.0 41.6 160.7 45.4 160.5 49.2 160.4 53 160.5 56.8 160.7 60.6 161.0 64.4 161.5 68.1 162.1 71.9 162.8 75.7 163.7 79.5 164.7 83.3 gold
pline 176.8 25.5 176.2 29 175.7 32.4 175.3 35.8 174.9 39.3 174.6 42.7 174.4 46.1 174.3 49.6 174.3 53 174.3 56.4 174.4 59.9 174.6 63.3 174.9 66.7 175.3 70.2 175.7 73.6 176.2 77 176.8 80.5 gold
pline 187.8 27.1 187.5 30.3 187.2 33.6 186.9 36.8 186.7 40.1 186.6 43.3 186.5 46.5 186.4 49.8 186.4 53 186.4 56.2 186.5 59.5 186.6 62.7 186.7 65.9 186.9 69.2 187.2 72.4 187.5 75.7 187.8 78.9 gold
pline 198.1 28 198.0 31.1 197.8 34.2 197.7 37.4 197.6 40.5 197.5 43.6 197.4 46.7 197.4 49.9 197.4 53 197.4 56.1 197.4 59.3 197.5 62.4 197.6 65.5 197.7 68.6 197.8 71.8 198.0 74.9 198.1 78 gold
pline 208.2 28.4 208.1 31.5 208.0 34.6 207.9 37.6 207.8 40.7 207.8 43.8 207.8 46.9 207.7 49.9 207.7 53 207.7 56.1 207.8 59.1 207.8 62.2 207.8 65.3 207.9 68.4 208.0 71.4 208.1 74.5 208.2 77.6 gold
pline 218.0 28.7 217.9 31.7 217.9 34.8 217.8 37.8 217.8 40.8 217.8 43.9 217.8 46.9 217.8 50 217.8 53 217.8 56 217.8 59.1 217.8 62.1 217.8 65.2 217.8 68.2 217.9 71.2 217.9 74.3 218.0 77.3 gold
pline 227.7 28.8 227.7 31.9 227.7 34.9 227.6 37.9 227.6 40.9 227.6 43.9 227.6 47 227.6 50 227.6 53 227.6 56 227.6 59 227.6 62.1 227.6 65.1 227.6 68.1 227.7 71.1 227.7 74.1 227.7 77.2 gold
pline 237.4 28.9 237.4 31.9 237.3 34.9 237.3 37.9 237.3 41 237.3 44 237.3 47 237.3 50 237.3 53 237.3 56 237.3 59 237.3 62 237.3 65 237.3 68.1 237.3 71.1 237.4 74.1 237.4 77.1 gold
pline 247.0 28.9 247.0 32 247.0 35 247.0 38 247.0 41 247.0 44 247.0 47 247.0 50 247.0 53 247.0 56 247.0 59 247.0 62 247.0 65 247.0 68 247.0 71 247.0 74 247.0 77.1 gold
pline 256.6 29 256.6 32 256.6 35 256.6 38 256.6 41 256.6 44 256.6 47 256.6 50 256.6 53 256.6 56 256.6 59 256.6 62 256.6 65 256.6 68 256.6 71 256.6 74 256.6 77 gold
pline 266.2 29 266.2 32 266.2 35 266.2 38 266.2 41 266.2 44 266.2 47 266.2 50 266.2 53 266.2 56 266.2 59 266.2 62 266.2 65 266.2 68 266.2 71 266.2 74 266.2 77 gold
pline 275.8 29 275.8 32 275.8 35 275.8 38 275.8 41 275.8 44 275.8 47 275.8 50 275.8 53 275.8 56 275.8 59 275.8 62 275.8 65 275.8 68 275.8 71 275.8 74 275.8 77 gold
arrow 24 53 44 53 red
text 284 59.4 "streamlines" left size=6.8
text 284 49.4 "(constant stream function)" left size=6.8
text 110 104.4 "equipotential lines (gold)" center size=6.8
text 284 30.4 "close lines: high velocity," left size=6.8
text 284 20.4 "low pressure" left size=6.8
:::

**Properties**

- Streamlines and equipotential lines cross at **right angles**.
- The meshes are nearly **squares**: Δs = Δn. (The velocity is Δφ/Δs = Δψ/Δn, and the lines are drawn with equal steps Δφ = Δψ.)
- The same discharge flows between every two neighbouring streamlines.
- Where the streamlines come **closer**, the velocity is higher and the pressure is lower.
- For given boundaries there is only one flow net.

**Methods to draw a flow net:** by sketching (trial and error), by calculation, by the electrical analogy, with a flow model (Hele-Shaw apparatus).

**Uses**

- Velocity at any point, if it is known at one point: V_{1} Δn_{1} = V_{2} Δn_{2}.
- Pressure distribution with Bernoulli's equation.
- Seepage below dams, uplift pressure and exit gradient: q = k H (N_{f}/N_{d}), where N_{f} is the number of flow channels and N_{d} the number of potential drops.
- Design of streamlined shapes of outlets and spillways.

**Limitations:** it cannot be used near a boundary where viscosity is important, or in the wake behind a body.

# 2.6 Fluid Dynamics: Euler's Equation of Motion

**Dynamics** studies the motion together with the forces. Newton's second law: F = m a. The forces on a fluid can be gravity F_{g}, pressure F_{p}, viscosity F_{v}, turbulence F_{t} and compressibility F_{c}.

| Equation of motion | Forces considered |
|---|---|
| **Reynolds' equation** | gravity, pressure, viscosity, turbulence |
| **Navier-Stokes equation** | gravity, pressure, viscosity |
| **Euler's equation** | gravity, pressure |

:::fig Forces on a small cylinder of fluid along a streamline
type: draw
size: 460 142.3
pline 102.0 7 106.1 9.8 110.1 12.8 114.2 15.7 118.2 18.7 122.2 21.7 126.2 24.7 130.2 27.7 134.2 30.7 138.1 33.8 142.1 36.9 146.0 39.9 150.0 43 154.0 46.1 157.9 49.1 161.9 52.2 165.8 55.3 169.8 58.3 173.8 61.3 177.8 64.3 181.8 67.3 185.8 70.3 189.9 73.2 193.9 76.2 198.0 79 202.1 81.9 206.2 84.8 210.3 87.6 214.5 90.4 218.7 93.1 222.8 95.9 227.0 98.6 231.2 101.3 235.4 104 239.7 106.7 243.9 109.4 248.1 112.1 252.4 114.7 256.6 117.4 260.9 120.1 265.1 122.7 269.3 125.4 273.5 128.1 277.7 130.8 281.9 133.5 286.1 136.3 cons
poly 157.5 32.4 229.5 82.8 214.6 104.1 142.5 53.6 thin fill=blue
arrow 112.3 16.6 148.4 41.9 red
text 108.3 8 "p dA" right size=7.2
arrow 261.4 121 223.7 94.6 red
text 265.4 118.4 "(p + (∂p/∂s) ds) dA" left size=7.2
arrow 186 68.2 186 22.2 gold
text 191 23.6 "weight ρg dA ds" left size=7.2
line 186 68.2 186 112.2 center
pline 207.3 83.2 206.3 84.6 205.1 85.9 203.8 87.2 202.5 88.4 201.1 89.4 199.6 90.4 198.0 91.3 196.4 92.1 194.8 92.7 193.1 93.3 191.4 93.7 189.6 94 187.8 94.2 186.0 94.2 thin
text 201.3 94.9 "θ" center size=6.8
dim 138.0 60.2 210.0 110.7 ""
text 165.6 87.9 "ds" center size=7.2
arrow 244 79.6 271.9 99.1 navy
text 275.9 94.5 "direction of flow s" left size=6.8
line 157.5 32.4 255.5 32.4 cons
dim 251.5 32.4 251.5 82.8 ""
text 256.5 49.8 "dz" left size=7.2
:::

**Derivation.** Take a small cylinder of fluid along a streamline, with the area dA and the length ds. θ is the angle between the direction of flow and the vertical. The forces in the direction of flow are:

- pressure p dA in the direction of flow
- pressure (p + (∂p/∂s) ds) dA against the flow
- the component of the weight, ρg dA ds cos θ, against the flow

Newton's second law along s, with a_{s} = V ∂V/∂s for steady flow:

p dA − (p + (∂p/∂s) ds) dA − ρg dA ds cos θ = ρ dA ds × V (∂V/∂s)

Divide by ρ dA ds: −(1/ρ)(∂p/∂s) − g cos θ = V (∂V/∂s). From the figure, cos θ = dz/ds. So:

:::panel
dp/ρ + g dz + V dV = 0 (Euler's equation of motion)
:::

# 2.7 Bernoulli's Equation

Integrate Euler's equation along the streamline. For an incompressible fluid ρ is constant:

∫ dp/ρ + ∫ g dz + ∫ V dV = constant, so p/ρ + gz + V^{2}/2 = constant. Divide by g:

:::panel
p/(ρg) + V^{2}/(2g) + z = constant
p_{1}/(ρg) + V_{1}^{2}/(2g) + z_{1} = p_{2}/(ρg) + V_{2}^{2}/(2g) + z_{2}
:::

**Statement:** in a steady, ideal, incompressible flow the total energy per unit weight is the same at every point of a streamline.

| Term | Name | Meaning (energy per unit weight of the fluid, in metres) |
|---|---|---|
| p/(ρg) | **Pressure head** | Pressure energy |
| V^{2}/(2g) | **Velocity head** (kinetic head) | Kinetic energy |
| z | **Datum head** (potential head) | Potential energy |
| p/(ρg) + z | **Piezometric head** | Height to which the liquid rises in a piezometer above the datum |

**Assumptions:** the fluid is ideal (no viscosity); the flow is steady; the fluid is incompressible; the flow is along a streamline (irrotational flow: between any two points); only gravity and pressure act.

**Bernoulli's equation for a real fluid.** Energy is lost because of friction. With the loss of head h_{L} between the sections 1 and 2:

:::panel
p_{1}/(ρg) + V_{1}^{2}/(2g) + z_{1} = p_{2}/(ρg) + V_{2}^{2}/(2g) + z_{2} + h_{L}
:::

The flow always goes from the point of **higher total head** to the point of lower total head.

:::fig Pressure head, velocity head and datum head at two sections
type: draw
size: 460 147.6
line 40 9.6 400 9.6 center
text 404 7 "datum" left size=6.8
poly 50 61.6 150 57.6 250 38.6 370 34.6 370 20.6 250 24.6 150 27.6 50 31.6 thin fill=blue
pline 50.0 61.6 150.0 57.6 250.0 38.6 370.0 34.6 thick
pline 50.0 31.6 150.0 27.6 250.0 24.6 370.0 20.6 thick
arrow 60 46.6 90 45.1 red
line 50 131.6 400 131.6 dash
text 404 131 "total head," left size=6.8
text 404 122 "no loss" left size=6.8
poly 107 57.6 113 57.6 113 119.6 107 119.6 thin fill=blue
line 107 57.6 107 141.6 thin
line 113 57.6 113 141.6 thin
dim 128.0 9.6 128.0 43.6 ""
text 133 15 "z1" left size=7
dim 128.0 43.6 128.0 119.6 ""
text 133 91 "p1/ρg" left size=7
dim 128.0 119.6 128.0 131.6 ""
text 133 123 "V1²/2g" left size=7
line 113 119.6 132 119.6 cons
poly 317 35.6 323 35.6 323 77.6 317 77.6 thin fill=blue
line 317 35.6 317 141.6 thin
line 323 35.6 323 141.6 thin
dim 338.0 9.6 338.0 29.6 ""
text 343 15 "z2" left size=7
dim 338.0 29.6 338.0 77.6 ""
text 343 63 "p2/ρg" left size=7
dim 338.0 77.6 338.0 131.6 ""
text 343 102 "V2²/2g" left size=7
line 323 77.6 342 77.6 cons
:::

**Limitations:** the velocity is taken as uniform over the section; the friction loss must be added separately; it is not valid for unsteady flow; a part of the kinetic energy can become heat.

:::note Example 6 (total head)
Water flows in a pipe at 6 m above the datum with 2.5 m/s and a pressure of 250 kN/m^{2}. Find the total head.
p/(ρg) = 250/9.81 = 25.48 m. V^{2}/(2g) = 2.5^{2}/19.62 = 0.32 m. H = 25.48 + 0.32 + 6 = **31.80 m**.
:::

:::note Example 7 (tapering pipe)
A pipe tapers from 200 mm at section 1 (6 m above the datum) to 100 mm at section 2 (4 m above the datum). It carries 35 litres of water per second. The pressure at section 1 is 350 kN/m^{2}. Find the pressure at section 2 without losses.
V_{1} = 0.035/(π/4 × 0.2^{2}) = 1.114 m/s; V_{2} = 4.456 m/s.
350/9.81 + 1.114^{2}/19.62 + 6 = p_{2}/(ρg) + 4.456^{2}/19.62 + 4
p_{2}/(ρg) = 35.678 + 0.063 + 6 − 1.012 − 4 = 36.73 m. p_{2} = 9.81 × 36.73 = **360.3 kN/m^{2}**.
:::

:::note Example 8 (loss of head and direction of flow)
Oil of S = 0.87 flows at 200 litres per second. At A the diameter is 200 mm and the pressure 98.1 kN/m^{2}. At B, which is 4 m higher, the diameter is 500 mm and the pressure 58.86 kN/m^{2}. Find the loss of head and the direction of flow.
V_{A} = 6.366 m/s, V_{B} = 1.019 m/s. ρg = 0.87 × 9.81 = 8.535 kN/m^{3}.
E_{A} = 98.1/8.535 + 6.366^{2}/19.62 + 0 = 11.494 + 2.066 = 13.56 m.
E_{B} = 58.86/8.535 + 1.019^{2}/19.62 + 4 = 6.897 + 0.053 + 4 = 10.95 m.
E_{A} is greater, so the flow is **from A to B**. h_{L} = 13.56 − 10.95 = **2.61 m**.
:::

# 2.8 Venturimeter

A **venturimeter** measures the **discharge** in a pipe. It works on Bernoulli's equation: when the area becomes smaller, the velocity rises and the pressure falls. The difference of pressure gives the discharge.

:::fig Venturimeter with a mercury manometer
type: draw
size: 460 152.4
poly 20 127 92 127 142 117 172 117 300 127 360 127 360 91 300 91 172 101 142 101 92 91 20 91 thin fill=blue
pline 20.0 127 92.0 127 142.0 117 172.0 117 300.0 127 360.0 127 thick
pline 20.0 91 92.0 91 142.0 101 172.0 101 300.0 91 360.0 91 thick
arrow 28 109 62 109 red
text 76 106.4 "1" center bold size=7.4
text 157 106.4 "2" center bold size=7.4
text 104 130.4 "converging cone" center size=6.8
text 157 140.4 "throat" center size=6.8
line 157 139 157 118 thin
text 236 130.4 "diverging cone" center size=6.8
poly 72.5 55 72.5 51 73.3 42.4 75.8 34.2 79.9 26.6 85.4 19.9 92.1 14.4 99.7 10.3 107.9 7.8 116.5 7 125.1 7.8 133.3 10.3 140.9 14.4 147.6 19.9 153.1 26.6 157.2 34.2 159.7 42.4 160.5 51 160.5 77 153.5 77 153.5 51 152.8 43.8 150.7 36.8 147.3 30.4 142.7 24.8 137.1 20.2 130.7 16.8 123.7 14.7 116.5 14 109.3 14.7 102.3 16.8 95.9 20.2 90.3 24.8 85.7 30.4 82.3 36.8 80.2 43.8 79.5 51 79.5 55 thin fill=grey
pline 72.5 91 72.5 51 73.3 42.4 75.8 34.2 79.9 26.6 85.4 19.9 92.1 14.4 99.7 10.3 107.9 7.8 116.5 7 125.1 7.8 133.3 10.3 140.9 14.4 147.6 19.9 153.1 26.6 157.2 34.2 159.7 42.4 160.5 51 160.5 101 thick
pline 79.5 91 79.5 51 80.2 43.8 82.3 36.8 85.7 30.4 90.3 24.8 95.9 20.2 102.3 16.8 109.3 14.7 116.5 14 123.7 14.7 130.7 16.8 137.1 20.2 142.7 24.8 147.3 30.4 150.7 36.8 152.8 43.8 153.5 51 153.5 101 thick
poly 72.5 91 79.5 91 79.5 55 72.5 55 thin fill=blue
poly 153.5 101 160.5 101 160.5 77 153.5 77 thin fill=blue
line 79.5 55 192 55 cons
line 160.5 77 192 77 cons
dim 186.0 55 186.0 77 ""
text 190 63.4 "x" left size=7
text 214 62.4 "mercury manometer" left size=6.8
pline 72.5 91 72.5 55 navy
pline 79.5 91 79.5 55 navy
pline 153.5 101 153.5 77 navy
pline 160.5 101 160.5 77 navy
:::

**Parts:** (1) a short **converging cone** (angle about 21°), (2) the **throat** with a diameter of ¼ to ¾ of the pipe, usually ½, (3) a long **diverging cone** (angle 5° to 15°). The diverging cone is long so that the flow does not separate from the wall and little energy is lost.

**Derivation of the discharge.** Take section 1 at the inlet and section 2 at the throat of a horizontal venturimeter (z_{1} = z_{2}).

Bernoulli: p_{1}/(ρg) + V_{1}^{2}/(2g) = p_{2}/(ρg) + V_{2}^{2}/(2g)

(p_{1} − p_{2})/(ρg) = h, so h = (V_{2}^{2} − V_{1}^{2})/(2g)

Continuity: a_{1}V_{1} = a_{2}V_{2}, so V_{1} = a_{2}V_{2}/a_{1}

h = (V_{2}^{2}/(2g)) × (1 − a_{2}^{2}/a_{1}^{2}) = (V_{2}^{2}/(2g)) × (a_{1}^{2} − a_{2}^{2})/a_{1}^{2}

V_{2} = (a_{1}/√(a_{1}^{2} − a_{2}^{2})) √(2gh), and Q = a_{2}V_{2}:

:::panel
Q_{th} = a_{1} a_{2} √(2gh)/√(a_{1}^{2} − a_{2}^{2})
Q_{act} = C_{d} × a_{1} a_{2} √(2gh)/√(a_{1}^{2} − a_{2}^{2})
C_{d} = Q_{act}/Q_{th} = 0.96 to 0.99 (usually 0.98)
:::

**Value of h** (metres of the flowing liquid), with the manometer reading x:

- heavy liquid S_{h} in the manometer: **h = x (S_{h}/S_{o} − 1)**
- light liquid S_{l} in an inverted manometer: **h = x (1 − S_{l}/S_{o})**
- inclined or vertical venturimeter: h = (p_{1}/(ρg) + z_{1}) − (p_{2}/(ρg) + z_{2}), and the manometer gives **the same formula**: h = x (S_{h}/S_{o} − 1).

:::note Example 9 (horizontal venturimeter)
A horizontal venturimeter has an inlet of 300 mm and a throat of 150 mm. The mercury manometer reads 200 mm for water. C_{d} = 0.98. Find the discharge.
a_{1} = 0.07069 m^{2}, a_{2} = 0.01767 m^{2}. h = 0.2 × (13.6 − 1) = 2.52 m of water.
Q = 0.98 × 0.07069 × 0.01767 × √(19.62 × 2.52)/√(0.07069^{2} − 0.01767^{2}) = **0.1258 m^{3}/s** = 125.8 l/s.
:::

:::note Example 10 (vacuum at the throat)
Water flows through a horizontal venturimeter 200 mm × 100 mm. The pressure at the inlet is 135 kN/m^{2} and the vacuum at the throat is 350 mm of mercury. 4% of the head is lost between inlet and throat. Find the discharge.
p_{1}/(ρg) = 135/9.81 = 13.76 m; p_{2}/(ρg) = −0.35 × 13.6 = −4.76 m. h = 18.52 m.
h_{L} = 0.04h, so C_{d} = √((h − h_{L})/h) = √0.96 = 0.98.
Q = 0.98 × 0.03142 × 0.007854 × √(19.62 × 18.52)/√(0.03142^{2} − 0.007854^{2}) = **0.1515 m^{3}/s**.
:::

:::note Example 11 (vertical venturimeter)
Oil of S = 0.8 flows upwards through a vertical venturimeter 200 mm × 100 mm at 60 litres per second. The throat is 400 mm above the inlet. C_{d} = 0.98. Find the reading of the mercury manometer and the difference of pressure.
0.06 = 0.98 × [a_{1}a_{2}/√(a_{1}^{2} − a_{2}^{2})] × √(2gh) = 0.03521 √h. h = 2.904 m of oil.
h = x (13.6/0.8 − 1) = 16x, so x = 0.1815 m = **181.5 mm of mercury**.
h = (p_{1} − p_{2})/(ρg) + (z_{1} − z_{2}), so (p_{1} − p_{2})/(ρg) = 2.904 + 0.4 = 3.304 m. p_{1} − p_{2} = 0.8 × 9.81 × 3.304 = **25.93 kN/m^{2}**.
:::

# 2.9 Orifice Meter

An **orifice meter** (orifice plate) also measures the discharge in a pipe. It is a thin circular **plate with a round, sharp-edged hole** in the middle. The diameter of the hole is about half of the pipe diameter. It is cheap and needs little space, but it loses more head.

:::fig Orifice meter
type: draw
size: 460 160.4
poly 30 95 370 95 370 139 30 139 thin fill=blue
line 30 139 370 139 thick
line 30 95 370 95 thick
poly 180 128 192 125.6 206 124.6 222 125.2 250 129 290 135 312 139 312 95 290 99 250 105 222 108.8 206 109.4 192 108.4 180 106 thin fill=cream
pline 180.0 128 192.0 125.6 206.0 124.6 222.0 125.2 250.0 129 290.0 135 312.0 139 navy
pline 180.0 106 192.0 108.4 206.0 109.4 222.0 108.8 250.0 105 290.0 99 312.0 95 navy
poly 176 139 182 139 182 131 176 128 thin fill=grey
poly 176 95 182 95 182 103 176 106 thin fill=grey
arrow 40 117 76 117 red
text 110 114.4 "1" center bold size=7.4
text 207 114.4 "2" center bold size=7.4
line 206 124.6 226 151 thin
dot 206.0 124.6
text 229 148.4 "vena contracta" left size=6.8
line 179 134 160 151 thin
dot 179.0 134
text 157 148.4 "orifice plate" right size=6.8
poly 106.5 63 106.5 59 107.5 48.9 110.5 39.1 115.3 30.1 121.7 22.2 129.6 15.8 138.6 11 148.4 8 158.5 7 168.6 8 178.4 11 187.4 15.8 195.3 22.2 201.7 30.1 206.5 39.1 209.5 48.9 210.5 59 210.5 81 203.5 81 203.5 59 202.6 50.2 200.1 41.8 195.9 34 190.3 27.2 183.5 21.6 175.7 17.4 167.3 14.9 158.5 14 149.7 14.9 141.3 17.4 133.5 21.6 126.7 27.2 121.1 34 116.9 41.8 114.4 50.2 113.5 59 113.5 63 thin fill=grey
pline 106.5 95 106.5 59 107.5 48.9 110.5 39.1 115.3 30.1 121.7 22.2 129.6 15.8 138.6 11 148.4 8 158.5 7 168.6 8 178.4 11 187.4 15.8 195.3 22.2 201.7 30.1 206.5 39.1 209.5 48.9 210.5 59 210.5 95 thick
pline 113.5 95 113.5 59 114.4 50.2 116.9 41.8 121.1 34 126.7 27.2 133.5 21.6 141.3 17.4 149.7 14.9 158.5 14 167.3 14.9 175.7 17.4 183.5 21.6 190.3 27.2 195.9 34 200.1 41.8 202.6 50.2 203.5 59 203.5 95 thick
poly 106.5 95 113.5 95 113.5 63 106.5 63 thin fill=blue
pline 106.5 95 106.5 63 navy
pline 113.5 95 113.5 63 navy
poly 203.5 95 210.5 95 210.5 81 203.5 81 thin fill=blue
pline 203.5 95 203.5 81 navy
pline 210.5 95 210.5 81 navy
line 113.5 63 240 63 cons
line 210.5 81 240 81 cons
dim 234.0 63 234.0 81 ""
text 238 69.4 "x" left size=7
text 256 69.4 "mercury manometer" left size=6.8
:::

The jet behind the plate becomes narrower until the **vena contracta** (section 2). There a_{2} = C_{c} a_{0}, where a_{0} is the area of the hole and C_{c} the coefficient of contraction.

Bernoulli between 1 and 2: h = (V_{2}^{2} − V_{1}^{2})/(2g). Continuity: V_{1} = a_{2}V_{2}/a_{1} = C_{c}a_{0}V_{2}/a_{1}. This gives:

V_{2} = √(2gh)/√(1 − C_{c}^{2}a_{0}^{2}/a_{1}^{2}), and Q = C_{c}a_{0}V_{2}

It is written with one coefficient C_{d} in the same form as for the venturimeter:

:::panel
Q = C_{d} × a_{0} a_{1} √(2gh)/√(a_{1}^{2} − a_{0}^{2})
C_{d} = 0.60 to 0.65
:::

| Point | Venturimeter | Orifice meter |
|---|---|---|
| Shape | Converging cone, throat, diverging cone | Plate with a sharp-edged hole |
| C_{d} | 0.96 to 0.99 | 0.60 to 0.65 |
| Loss of head | Small | Large |
| Length and cost | Long, costly | Very short, cheap |
| Installation | Difficult in an existing pipe | Easy, between two flanges |
| Wear | Little | The sharp edge wears out |

:::note Example 12 (orifice meter)
An orifice meter with a hole of 100 mm is in a pipe of 200 mm. The mercury manometer reads 500 mm. The oil has S = 0.9 and C_{d} = 0.64. Find the discharge.
h = 0.5 × (13.6/0.9 − 1) = 7.056 m of oil. a_{0} = 0.007854 m^{2}, a_{1} = 0.03142 m^{2}.
Q = 0.64 × 0.007854 × 0.03142 × √(19.62 × 7.056)/√(0.03142^{2} − 0.007854^{2}) = **0.0611 m^{3}/s** = 61.1 l/s.
:::

# 2.10 Pitot Tube

A **pitot tube** measures the **velocity at a point**. In the simplest form it is a glass tube bent at a right angle. The open end faces the flow. The liquid in front of the opening comes to rest (**stagnation point**), its kinetic energy changes into pressure energy, and the liquid rises in the tube.

:::fig Pitot tubes
type: draw
size: 460 155
poly 5 21.6 195 21.6 195 93.6 5 93.6 thin fill=blue
line 5 93.6 195 93.6 navy
line 5 21.6 195 21.6 thick
line 10 21.6 5 16.6 cons
line 17 21.6 12 16.6 cons
line 24 21.6 19 16.6 cons
line 31 21.6 26 16.6 cons
line 38 21.6 33 16.6 cons
line 45 21.6 40 16.6 cons
line 52 21.6 47 16.6 cons
line 59 21.6 54 16.6 cons
line 66 21.6 61 16.6 cons
line 73 21.6 68 16.6 cons
line 80 21.6 75 16.6 cons
line 87 21.6 82 16.6 cons
line 94 21.6 89 16.6 cons
line 101 21.6 96 16.6 cons
line 108 21.6 103 16.6 cons
line 115 21.6 110 16.6 cons
line 122 21.6 117 16.6 cons
line 129 21.6 124 16.6 cons
line 136 21.6 131 16.6 cons
line 143 21.6 138 16.6 cons
line 150 21.6 145 16.6 cons
line 157 21.6 152 16.6 cons
line 164 21.6 159 16.6 cons
line 171 21.6 166 16.6 cons
line 178 21.6 173 16.6 cons
line 185 21.6 180 16.6 cons
line 192 21.6 187 16.6 cons
poly 26.6 99.4 33.4 99.4 30 93.6 thin fill=white
line 26.9 91.4 33.1 91.4 thin
line 28.5 89.8 31.5 89.8 thin
poly 92 53.6 124 53.6 124 113.6 116 113.6 116 61.6 92 61.6 thin fill=cream
pline 92.0 53.6 124.0 53.6 124.0 133.6 thick
pline 92.0 61.6 116.0 61.6 116.0 133.6 thick
arrow 20 69.6 56 69.6 red
arrow 20 57.6 74 57.6 red
arrow 20 45.6 56 45.6 red
text 64 45 "1" center bold size=7
text 85 47 "2" center bold size=7
dim 142.0 93.6 142.0 113.6 ""
text 146 101 "h" left size=7
line 124 113.6 146 113.6 cons
dim 142.0 57.6 142.0 93.6 ""
text 146 73 "H" left size=7
line 124 57.6 146 57.6 cons
text 100 7 "(a) in an open channel" center bold size=7
poly 250 91.6 450 91.6 450 131.6 250 131.6 thin fill=blue
line 250 131.6 450 131.6 thick
line 250 91.6 450 91.6 thick
poly 300 116.6 372 116.6 372 106.6 372 91.6 360 91.6 360 106.6 300 106.6 294 111.6 thin fill=grey
line 294 111.6 366 111.6 red
line 366 111.6 366 91.6 red
circle 330.0 116.6 1.2 thin fill=white
circle 330.0 106.6 1.2 thin fill=white
arrow 256 111.6 288 111.6 red
line 330 117.1 312 145.6 thin
dot 330.0 117.1
text 315 143 "holes: static pressure" left size=6.8
line 295 111.6 280 75.6 thin
dot 295.0 111.6
text 280 68 "nose: stagnation" center size=6.8
text 280 59 "pressure" center size=6.8
poly 360 51.6 360 43.6 360.5 38.7 361.9 34 364.2 29.7 367.3 25.9 371.1 22.8 375.4 20.5 380.1 19.1 385 18.6 389.9 19.1 394.6 20.5 398.9 22.8 402.7 25.9 405.8 29.7 408.1 34 409.5 38.7 410 43.6 410 69.6 404 69.6 404 43.6 403.6 39.9 402.6 36.3 400.8 33 398.4 30.2 395.6 27.8 392.3 26 388.7 25 385 24.6 381.3 25 377.7 26 374.4 27.8 371.6 30.2 369.2 33 367.4 36.3 366.4 39.9 366 43.6 366 51.6 thin fill=grey
pline 360.0 91.6 360.0 43.6 360.5 38.7 361.9 34 364.2 29.7 367.3 25.9 371.1 22.8 375.4 20.5 380.1 19.1 385.0 18.6 389.9 19.1 394.6 20.5 398.9 22.8 402.7 25.9 405.8 29.7 408.1 34 409.5 38.7 410.0 43.6 410.0 91.6 thick
pline 366.0 91.6 366.0 43.6 366.4 39.9 367.4 36.3 369.2 33 371.6 30.2 374.4 27.8 377.7 26 381.3 25 385.0 24.6 388.7 25 392.3 26 395.6 27.8 398.4 30.2 400.8 33 402.6 36.3 403.6 39.9 404.0 43.6 404.0 91.6 thick
poly 360 91.6 366 91.6 366 51.6 360 51.6 thin fill=blue
pline 360.0 91.6 360.0 51.6 navy
pline 366.0 91.6 366.0 51.6 navy
poly 404 91.6 410 91.6 410 69.6 404 69.6 thin fill=blue
pline 404.0 85.6 404.0 69.6 navy
pline 410.0 91.6 410.0 69.6 navy
pline 372.0 91.6 410.0 91.6 thick
pline 372.0 85.6 404.0 85.6 thick
dim 430.0 51.6 430.0 69.6 ""
text 434 58 "x" left size=7
line 366 51.6 434 51.6 cons
line 410 69.6 434 69.6 cons
text 360 7 "(b) pitot-static tube in a pipe" center bold size=7
:::

Bernoulli between point 1 (in the free flow) and point 2 (at the opening, V_{2} = 0), at the same level:

H + V^{2}/(2g) = (h + H), so **h = V^{2}/(2g)**

:::panel
V_{th} = √(2gh), V_{act} = C_{v} √(2gh)
C_{v} = coefficient of the pitot tube, 0.98 to 1.0
:::

**In a pipe** two readings are needed: the stagnation pressure with the pitot tube and the static pressure with a hole in the wall. A **pitot-static tube** has both in one instrument: an inner tube with an opening at the nose, and an outer tube with small holes at the side. The difference h is read on a differential manometer.

:::note Example 13 (velocity in a pipe)
A pitot-static tube is in the centre of a water pipe of 300 mm diameter. The mercury manometer reads 60 mm. C_{v} = 0.98. The mean velocity is 0.8 of the velocity in the centre. Find the discharge.
h = 0.06 × 12.6 = 0.756 m. V = 0.98 × √(19.62 × 0.756) = 3.774 m/s.
Mean velocity = 0.8 × 3.774 = 3.02 m/s. Q = π/4 × 0.3^{2} × 3.02 = **0.2134 m^{3}/s**.
:::

:::note Example 14 (submarine)
A submarine moves under water in the sea. Its pitot-static tube is connected to a mercury U-tube that reads 170 mm. Sea water has S = 1.026. Find the speed.
h = 0.17 × (13.6/1.026 − 1) = 2.083 m of sea water. V = √(19.62 × 2.083) = 6.39 m/s = **23.0 km/h**.
:::

# 2.11 Laboratory Experiments

**Experiment 1: verification of Bernoulli's equation**

A tapering perspex duct carries water from an inlet tank to an outlet tank. Piezometer tubes along the duct show the piezometric head.

1. Open the inlet valve and adjust the outlet until the level in the inlet tank is constant.
2. Read the piezometric head p/(ρg) + z at every tube.
3. Find the discharge Q by collecting water in the measuring tank for a time t.
4. Calculate V = Q/a and V^{2}/(2g) at every section.
5. Add the heads. The total head must be nearly constant; it falls a little along the flow because of friction.

Specimen calculation with Q = 0.0006 m^{3}/s:

| Tube | Area (cm^{2}) | V (m/s) | V^{2}/(2g) (m) | Piezometric head (m) | Total head (m) |
|---|---|---|---|---|---|
| 1 | 6 | 1.0 | 0.051 | 0.349 | 0.400 |
| 2 | 4 | 1.5 | 0.115 | 0.283 | 0.398 |
| 3 | 3 | 2.0 | 0.204 | 0.191 | 0.395 |
| 4 | 4 | 1.5 | 0.115 | 0.274 | 0.389 |
| 5 | 6 | 1.0 | 0.051 | 0.333 | 0.384 |

**Experiment 2: calibration of a venturimeter or an orifice meter**

1. Note the diameters of the pipe and of the throat (or hole), and the size of the measuring tank.
2. Open the valve, remove the air from the manometer and read x.
3. Find the time t for a rise R of the water in the measuring tank of area A: Q_{act} = AR/t.
4. Repeat for other openings of the valve.
5. Calculate h = 12.6x, Q_{th} and C_{d} = Q_{act}/Q_{th}. Draw Q_{act} against √h; it is a straight line.

Specimen calculation: venturimeter 40 mm × 20 mm, tank 0.6 m × 0.6 m, rise 100 mm:

| x (mm of Hg) | h (m of water) | t (s) | Q_{act} (l/s) | Q_{th} (l/s) | C_{d} |
|---|---|---|---|---|---|
| 100 | 1.26 | 23.0 | 1.565 | 1.613 | 0.970 |
| 150 | 1.89 | 18.8 | 1.915 | 1.976 | 0.969 |
| 200 | 2.52 | 16.3 | 2.209 | 2.281 | 0.968 |

# 2.12 Practice (with answers)

:::panel
1. Water flows at 2 m/s in a pipe of 250 mm, which reduces to 150 mm. Find Q and the velocity in the smaller pipe. (**0.0982 m^{3}/s; 5.56 m/s**)
2. Is u = 3x, v = −3y a possible incompressible flow? (**Yes, the sum of the derivatives is 0**)
3. For φ = 3xy find the velocity components. (**u = −3y, v = −3x**)
4. For ψ = 2xy find the velocity at (1, 2). (**u = −2, v = 4; V = 4.47 units**)
5. A venturimeter 150 mm × 75 mm carries water; the mercury manometer reads 150 mm, C_{d} = 0.98. Find Q. (**27.2 l/s**)
6. A pitot tube in a canal shows a rise of 100 mm, C_{v} = 0.98. Find the velocity. (**1.37 m/s**)
7. The total head of water in a pipe at the datum is 20 m and V = 1.5 m/s. Find the pressure. (**195.1 kN/m^{2}**)
8. Water at 1.2 m/s flows in a 50 mm pipe, ν = 10^{−6} m^{2}/s. Find Re and the type of flow. (**60 000, turbulent**)
9. Which acceleration is zero in steady flow, and which in uniform flow? (**Local; convective**)
10. Why is C_{d} of an orifice meter smaller than that of a venturimeter? (**The jet contracts and the losses are larger**)
:::

# 2.13 Quick Revision

:::panel
**Types of flow:** steady (time), uniform (distance), laminar (Re below 2000), rotational, compressible, one- to three-dimensional.
**Continuity:** A_{1}V_{1} = A_{2}V_{2}; ∂u/∂x + ∂v/∂y + ∂w/∂z = 0.
**Velocity potential:** u = −∂φ/∂x, v = −∂φ/∂y; exists only for irrotational flow.
**Stream function:** ∂ψ/∂x = v, ∂ψ/∂y = −u; constant on a streamline.
**Flow net:** streamlines and equipotential lines at right angles, meshes nearly square.
**Euler:** dp/ρ + g dz + V dV = 0. **Bernoulli:** p/(ρg) + V^{2}/(2g) + z = constant.
**Venturimeter and orifice meter:** Q = C_{d} a_{1}a_{2}√(2gh)/√(a_{1}^{2} − a_{2}^{2}), h = x(S_{h}/S_{o} − 1). C_{d}: 0.98 and 0.62.
**Pitot tube:** V = C_{v}√(2gh).
:::

# 2.14 Important Exam Questions

:::panel
1. Explain the Lagrangian and Eulerian methods. Define path line, streamline, streak line and stream tube.
2. Explain the types of fluid flow with examples.
3. Derive the continuity equation in Cartesian coordinates for three-dimensional flow.
4. Explain local and convective acceleration. Solve a problem on velocity and acceleration.
5. Define velocity potential and stream function. State their properties and the relation between them.
6. Show that streamlines and equipotential lines cross at right angles.
7. What is a flow net? Explain its properties, uses and limitations.
8. Derive Euler's equation of motion and obtain Bernoulli's equation from it. State the assumptions.
9. State Bernoulli's equation for a real fluid. Solve problems on tapering pipes.
10. Derive the expression for the discharge through a venturimeter.
11. Derive the expression for the discharge through an orifice meter. Compare it with a venturimeter.
12. Explain the pitot tube and derive the expression for the velocity.
13. Describe the experiment to verify Bernoulli's equation and to calibrate a venturimeter.
:::
