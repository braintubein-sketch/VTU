---
code: BCV402
subject: Fluid Mechanics and Hydraulics
scheme: VTU 2022 Scheme
module: 5
title: Impact of Jets, Turbines and Pumps
syllabus: Momentum equation, impact of jet on stationary and moving curved vanes. Turbines - types, Pelton wheel - working proportions, velocity triangles, Francis turbine - working proportions, velocity triangles. Centrifugal pumps - work done, efficiency, multi-stage pumps.
---

# 5.1 Momentum Equation

The **momentum equation** comes from Newton's second law: the net force on a fluid is equal to the **rate of change of its momentum** in the direction of the force. For steady flow with the discharge Q:

:::panel
F_{x} = ρQ (V_{1x} − V_{2x}): force of the fluid on the body in the direction x
F_{y} = ρQ (V_{1y} − V_{2y})
Impulse-momentum equation: F dt = d(mV)
:::

V_{1} is the velocity before and V_{2} the velocity after the body. The force of the body on the fluid has the same size and the opposite direction.

**Moment of momentum equation:** torque = rate of change of the moment of momentum: T = ρQ(V_{w1}r_{1} − V_{w2}r_{2}). It is used for turbines and pumps.

**Applications:** force on pipe bends and reducers, force of a jet on plates and vanes, propulsion of ships and aircraft, hydraulic jump, turbines and pumps.

## 5.1.1 Force on a pipe bend

:::fig Forces on a bend that turns the flow through the angle θ
type: draw
size: 460 117
poly 40 7 170 7 173.3 7.1 176.5 7.4 179.8 7.8 183 8.4 186.2 9.2 189.3 10.2 192.4 11.3 195.4 12.6 198.3 14.1 201.1 15.7 203.9 17.5 206.5 19.4 209.1 21.5 211.5 23.7 213.8 26 216 28.4 255.8 75.9 234.4 93.9 194.5 46.4 193.4 45.1 192.1 43.9 190.8 42.7 189.5 41.6 188.1 40.6 186.6 39.6 185.1 38.8 183.5 38 181.9 37.3 180.3 36.7 178.6 36.2 176.9 35.8 175.2 35.4 173.5 35.2 171.7 35 170 35 40 35 thin fill=blue
pline 40.0 7 170.0 7 173.3 7.1 176.5 7.4 179.8 7.8 183.0 8.4 186.2 9.2 189.3 10.2 192.4 11.3 195.4 12.6 198.3 14.1 201.1 15.7 203.9 17.5 206.5 19.4 209.1 21.5 211.5 23.7 213.8 26 216.0 28.4 255.8 75.9 thick
pline 40.0 35 170.0 35 171.7 35 173.5 35.2 175.2 35.4 176.9 35.8 178.6 36.2 180.3 36.7 181.9 37.3 183.5 38 185.1 38.8 186.6 39.6 188.1 40.6 189.5 41.6 190.8 42.7 192.1 43.9 193.4 45.1 194.5 46.4 234.4 93.9 thick
arrow 10 21 38 21 red
text 8 27.4 "p1 A1" left size=7
arrow 60 21 96 21 navy
text 101 18.4 "V1" left size=7.2
arrow 266.9 111 247 87.2 red
text 270.9 104.4 "p2 A2" left size=7
arrow 214.2 48.2 233.5 71.1 navy
text 236.4 70.8 "V2" left size=7.2
line 174 21 266 21 cons
line 174 21 206.1 59.3 cons
pline 214.0 21 213.9 23.5 213.7 26 213.3 28.4 212.8 30.9 212.1 33.3 211.2 35.6 210.3 37.9 209.1 40.1 207.9 42.3 206.5 44.3 205.0 46.3 203.3 48.2 201.6 50 199.7 51.6 thin
text 217.5 38.7 "θ" center size=6.8
arrow 326 43 372 43 navy
text 376 40.4 "x" left size=7.2
arrow 350 23 350 77 navy
text 355 72.4 "y" left size=7.2
:::

The pressure forces p_{1}A_{1} and p_{2}A_{2} act on the ends. θ is the angle through which the flow turns.

:::panel
F_{x} = ρQ(V_{1} − V_{2} cos θ) + p_{1}A_{1} − p_{2}A_{2} cos θ
F_{y} = −ρQV_{2} sin θ − p_{2}A_{2} sin θ
F = √(F_{x}^{2} + F_{y}^{2}), tan φ = F_{y}/F_{x}
:::

:::note Example 1 (horizontal bend)
A pipe of 300 mm diameter carries 0.2 m^{3}/s of water with a pressure of 90 kN/m^{2}. It has a horizontal bend of 60° with the same diameter. Find the force on the bend. Neglect the loss of head.
A = 0.07069 m^{2}, V = 2.829 m/s. pA = 6361.7 N, ρQV = 565.9 N.
F_{x} = (565.9 + 6361.7)(1 − cos 60°) = 3463.8 N. F_{y} = −(565.9 + 6361.7) sin 60° = −5999.5 N.
F = √(3463.8^{2} + 5999.5^{2}) = **6928 N**, at 60° below the first direction of flow.
:::

# 5.2 Impact of a Jet on Stationary Plates and Vanes

A jet of the area a and the velocity V strikes a body. The mass that strikes per second is ρaV.

:::fig Impact of a jet on stationary plates
type: draw
size: 460 112.6
poly 10 58.6 68 58.6 75 51.6 75 25.6 80 25.6 80 101.6 75 101.6 75 75.6 68 68.6 10 68.6 thin fill=blue
poly 80 20.6 85 20.6 85 106.6 80 106.6 thin fill=grey
arrow 16 63.6 48 63.6 red
text 32 73 "V" center size=7.2
arrow 88 63.6 114 63.6 gold
text 118 61 "F" left bold size=7.2
text 60 7 "(a) vertical plate" center bold size=7
poly 150 58.6 211.8 57.1 194.6 32.6 197.1 30.8 244.1 98 240.8 100.3 223.6 75.7 210 68.6 150 68.6 thin fill=blue
poly 193.6 25.9 246.4 101.3 250.5 98.4 197.7 23.1 thin fill=grey
arrow 156 63.6 190 63.6 red
text 172 73 "V" center size=7.2
arrow 224.9 60.2 247.9 44.1 gold
text 251.9 39.5 "Fn" left bold size=7.2
line 220 63.6 264 63.6 cons
pline 246.0 63.6 245.9 65.4 245.8 67.2 245.5 68.9 245.0 70.6 244.5 72.3 243.8 74 243.1 75.6 242.2 77.2 241.2 78.6 240.1 80.1 238.9 81.4 237.7 82.7 236.3 83.8 234.9 84.9 thin
text 249.3 76.2 "θ" center size=6.8
text 208 7 "(b) inclined plate" center bold size=7
pline 363.0 34.2 367.3 32.1 371.8 30.6 376.4 29.8 381.2 29.6 385.9 30.1 390.5 31.3 394.9 33 399.0 35.4 402.8 38.3 406.0 41.7 408.8 45.6 411.1 49.8 412.7 54.2 413.7 58.9 414.0 63.6 413.7 68.3 412.7 73 411.1 77.4 408.8 81.6 406.0 85.5 402.8 88.9 399.0 91.8 394.9 94.2 390.5 95.9 385.9 97.1 381.2 97.6 376.4 97.4 371.8 96.6 367.3 95.1 363.0 93 thick
pline 366.0 39.4 369.5 37.6 373.2 36.4 377.1 35.8 381.0 35.6 384.9 36 388.7 37 392.3 38.4 395.7 40.4 398.7 42.8 401.4 45.6 403.7 48.8 405.6 52.2 406.9 55.9 407.7 59.7 408.0 63.6 407.7 67.5 406.9 71.3 405.6 75 403.7 78.4 401.4 81.6 398.7 84.4 395.7 86.8 392.3 88.8 388.7 90.2 384.9 91.2 381.0 91.6 377.1 91.4 373.2 90.8 369.5 89.6 366.0 87.8 blue
poly 306 58.6 400 58.6 400 68.6 306 68.6 thin fill=blue
arrow 312 63.6 346 63.6 red
text 328 73 "V" center size=7.2
arrow 415 63.6 440 63.6 gold
text 444 61 "F" left bold size=7.2
arrow 364.5 90.4 338.5 77.4 red
text 334.5 74.8 "V" right size=7.2
line 364.5 90.4 320.5 90.4 cons
text 330.5 82.8 "θ" center size=6.8
arrow 364.5 36.8 338.5 49.8 red
text 368 7 "(c) curved plate" center bold size=7
:::

| Case | Force |
|---|---|
| **Vertical flat plate:** the jet moves off along the plate, V_{2x} = 0 | F = ρaV(V − 0) = **ρaV^{2}** |
| **Inclined flat plate**, angle θ between jet and plate | Normal to the plate: F_{n} = **ρaV^{2} sin θ**; in the direction of the jet: F_{x} = ρaV^{2} sin^{2} θ; perpendicular to the jet: F_{y} = ρaV^{2} sin θ cos θ |
| **Curved plate, jet at the centre:** the jet leaves with the angle θ to the axis, backwards | V_{2x} = −V cos θ: F = **ρaV^{2}(1 + cos θ)** |
| **Curved plate, jet tangential at one tip,** symmetrical, both tip angles θ | F_{x} = ρaV(V cos θ + V cos θ) = **2ρaV^{2} cos θ** |
| **Curved plate, tangential at one tip,** unsymmetrical, tip angles θ and φ | F_{x} = **ρaV^{2}(cos θ + cos φ)**, F_{y} = ρaV^{2}(sin θ − sin φ) |

For a **semicircular** plate θ = 0, so F = 2ρaV^{2}: twice the force on a flat plate. This is why the buckets of a Pelton wheel are curved.

**Division of the discharge on an inclined plate:** Q_{1} = (Q/2)(1 + cos θ), Q_{2} = (Q/2)(1 − cos θ).

:::note Example 2 (stationary plates)
A jet of water of 75 mm diameter moves at 20 m/s. Find the force on (a) a vertical plate, (b) a plate inclined at 60° to the jet (normal force), (c) a curved plate that turns the jet through 120° at its centre.
a = 0.004418 m^{2}. (a) F = 1000 × 0.004418 × 20^{2} = **1767 N**. (b) F_{n} = 1767 × sin 60° = **1530 N**.
(c) The jet leaves at θ = 180° − 120° = 60° to the axis. F = 1767 × (1 + cos 60°) = **2651 N**.
:::

# 5.3 Impact of a Jet on Moving Plates and Vanes

The plate moves with the velocity u in the direction of the jet. The jet strikes it with the **relative velocity** V − u, so the mass that strikes per second is ρa(V − u).

| Case | Force F_{x} | Work done per second = F_{x} u |
|---|---|---|
| **Vertical plate, moving** | ρa(V − u)^{2} | ρa(V − u)^{2} u |
| **Inclined plate, moving** | F_{n} = ρa(V − u)^{2} sin θ, F_{x} = ρa(V − u)^{2} sin^{2} θ | ρa(V − u)^{2} u sin^{2} θ |
| **Curved plate, moving, jet at the centre** | ρa(V − u)^{2}(1 + cos θ) | ρa(V − u)^{2}(1 + cos θ) u |
| **Series of flat plates on a wheel** | ρaV(V − u) | ρaV(V − u) u |

**Series of flat plates.** One plate moves away from the jet, so not all of the water strikes it. On a wheel with many plates, one plate always follows the other, so the **whole** mass ρaV strikes the plates.

Efficiency = work done/kinetic energy of the jet = ρaV(V − u)u/(½ρaV^{3}) = 2u(V − u)/V^{2}. For the maximum, dη/du = 0: u = V/2:

:::panel
Maximum efficiency of a series of flat plates = 50%, when u = V/2
:::

:::note Example 3 (moving plates)
The jet of Example 2 (75 mm, 20 m/s) strikes (a) one plate that moves at 8 m/s in the direction of the jet, (b) a series of plates on a wheel with u = 8 m/s. Find the force, the work done per second and the efficiency.
(a) F = 1000 × 0.004418 × 12^{2} = **636.2 N**. Work = 636.2 × 8 = 5089 W = **5.09 kW**. Energy of the jet = ½ × 1000 × 0.004418 × 20^{3} = 17 671 W. η = **28.8%**.
(b) F = 1000 × 0.004418 × 20 × 12 = **1060 N**. Work = **8.48 kW**. η = 8482/17 671 = **48%**.
:::

## 5.3.1 Moving curved vane, jet tangential at one tip

The jet enters the vane at one tip and leaves at the other. **Shockless entry:** the relative velocity V_{r1} is tangential to the vane at the inlet.

:::fig Moving curved vane with its velocity triangles
type: draw
size: 460 105.5
pline 42.2 44.2 45.4 42.2 48.8 40.8 52.4 39.9 56.0 39.6 59.6 39.9 63.2 40.8 66.6 42.2 69.8 44.2 72.7 46.6 75.3 49.5 77.6 52.8 79.4 56.4 80.7 60.3 81.6 64.4 82.0 68.6 81.9 72.7 81.2 76.9 80.1 80.8 78.5 84.6 76.5 88.1 74.1 91.2 71.3 93.9 68.2 96.1 64.9 97.8 61.4 98.9 57.8 99.5 54.2 99.5 50.6 98.9 47.1 97.8 43.8 96.1 thick
arrow 0.2 57.2 42.2 44.7 red
text 2.2 61.6 "jet V1" left size=6.8
arrow 43.8 96.1 9.8 86.1 red
text 7.8 90.5 "V2" center size=6.8
arrow 86 69.6 114 69.6 navy
text 117 67 "u" left size=7.2
text 60 7 "(a) moving vane" center bold size=7
arrow 170 51.6 207.2 51.6 navy
arrow 170 51.6 257.4 83.4 red
arrow 207.2 51.6 257.4 83.4 gold
line 257.4 83.4 257.4 51.6 dash
text 188.6 41 "u1" center size=7.2
text 206 75 "V1" center size=7.2
text 240.3 61 "Vr1" left size=7
pline 194.0 51.6 194.0 52.2 194.0 52.8 193.9 53.4 193.9 54 193.8 54.6 193.7 55.2 193.6 55.8 193.5 56.4 193.4 56.9 193.3 57.5 193.1 58.1 192.9 58.7 192.8 59.2 192.6 59.8 thin
text 200.5 54.4 "α" center size=6.8
pline 223.2 51.6 223.2 52.2 223.1 52.9 223.1 53.5 223.0 54.1 222.9 54.8 222.7 55.4 222.6 56 222.4 56.6 222.2 57.2 221.9 57.8 221.7 58.4 221.4 59 221.1 59.5 220.8 60.1 thin
text 229.3 55.3 "θ" center size=6.8
text 261.4 65 "Vf1" left size=7
dim 170.0 33.6 257.4 33.6 ""
text 213.7 24 "Vw1" center size=7
line 207.2 51.6 257.4 51.6 cons
text 214 7 "(b) triangle at the inlet" center bold size=7
arrow 352 51.6 391.1 51.6 navy
arrow 352 51.6 339.3 86.5 red
arrow 391.1 51.6 339.3 86.5 gold
line 339.3 86.5 339.3 51.6 dash
text 372 41 "u2" center size=7.2
text 335.3 71 "V2" right size=7
text 373.2 71 "Vr2" left size=7
pline 376.1 61.7 375.7 61 375.3 60.4 375.0 59.7 374.7 59 374.4 58.3 374.1 57.6 373.8 56.9 373.6 56.1 373.5 55.4 373.3 54.6 373.2 53.9 373.1 53.1 373.1 52.4 373.1 51.6 thin
text 367.2 56.3 "φ" center size=6.8
line 331.3 51.6 352 51.6 cons
pline 348.9 60.1 348.2 59.8 347.5 59.4 346.8 59 346.2 58.5 345.6 58 345.1 57.4 344.6 56.8 344.2 56.1 343.8 55.4 343.5 54.7 343.3 53.9 343.1 53.2 343.0 52.4 343.0 51.6 thin
text 333.3 54 "β" right size=7
dim 339.3 33.6 352.0 33.6 ""
text 345.7 24 "Vw2" center size=7
text 372 7 "(c) triangle at the outlet" center bold size=7
:::

| Symbol | Meaning (1 = inlet, 2 = outlet) |
|---|---|
| V_{1}, V_{2} | Absolute velocity of the jet |
| u_{1}, u_{2} | Velocity of the vane. For a vane that moves in a straight line u_{1} = u_{2} = u |
| V_{r1}, V_{r2} | Relative velocity. Smooth vane: V_{r1} = V_{r2} |
| V_{w1}, V_{w2} | **Velocity of whirl:** component of V in the direction of motion |
| V_{f1}, V_{f2} | **Velocity of flow:** component of V perpendicular to the motion |
| α, β | Angles of V_{1} and V_{2} with the direction of motion (guide blade angles) |
| θ, φ | Angles of V_{r1} and V_{r2} with the direction of motion = **vane angles** at inlet and outlet |

Mass that strikes the vane per second = ρaV_{r1}. Velocity component before = V_{r1} cos θ = V_{w1} − u_{1}. After = −V_{r2} cos φ = −(u_{2} + V_{w2}). So:

:::panel
F_{x} = ρ a V_{r1} (V_{w1} ± V_{w2})
Work done per second = ρ a V_{r1} (V_{w1} ± V_{w2}) u
Work per unit weight of water = (V_{w1} ± V_{w2}) u/g
Plus when β is acute, minus when β is obtuse, V_{w2} = 0 when β = 90°.
:::

For a **series of vanes** on a wheel the mass per second is ρaV_{1}. When the radius changes (**radial flow**): work done per second = ρaV_{1}(V_{w1}u_{1} ± V_{w2}u_{2}).

Efficiency = work done per second/kinetic energy supplied per second = **2(V_{w1} ± V_{w2})u/V_{1}^{2}** for a series of vanes.

:::note Example 4 (vane angles)
A jet of 30 m/s strikes a series of vanes that move at 12 m/s. The jet makes 20° with the direction of motion at the inlet and leaves at 110° to the direction of motion. Find the vane angles for shockless entry, the work done per second per newton of water, and the efficiency.
**Inlet:** V_{w1} = 30 cos 20° = 28.19 m/s, V_{f1} = 30 sin 20° = 10.26 m/s. tan θ = 10.26/(28.19 − 12), **θ = 32.4°**. V_{r1} = 10.26/sin 32.4° = 19.17 m/s = V_{r2}.
**Outlet:** the angle with the reverse direction is β = 70°. Sine rule: V_{r2}/sin 110° = u/sin(70° − φ), so sin(70° − φ) = 12 × 0.9397/19.17 = 0.588, 70° − φ = 36.0°, **φ = 34.0°**.
V_{w2} = V_{r2} cos φ − u = 15.90 − 12 = 3.90 m/s.
Work per newton = (28.19 + 3.90) × 12/9.81 = **39.25 N m/N**. η = 2 × 32.09 × 12/30^{2} = **85.6%**.
:::

# 5.4 Hydraulic Turbines

A **hydraulic turbine** changes the energy of water into mechanical energy of a rotating shaft. The shaft drives a generator, which gives electrical power.

:::fig Layout of a hydroelectric power plant
type: draw
size: 460 138.4
poly 10 69 70 69 62 121 10 121 thin fill=blue
poly 62 121 58 129 70 129 96 57 70 57 thin fill=grey
poly 28.6 126.8 35.4 126.8 32 121 thin fill=white
line 28.9 118.8 35.1 118.8 thin
line 30.5 117.2 33.5 117.2 thin
text 34 90.4 "reservoir" center size=6.6
text 84 126.4 "dam" left size=6.8
poly 66 83 120 75 268 35 268 26 118 66 68 74 thin fill=blue
pline 66.0 83 120.0 75 268.0 35 thick
pline 68.0 74 118.0 66 268.0 26 thick
text 196 64.4 "penstock" left size=6.8
poly 268 18 324 18 324 60 268 60 thin fill=cream
circle 281.0 30 10.0 thin fill=lav
text 296 49.4 "turbine" center size=6.8
poly 293 65 323 65 323 81 293 81 thin fill=green
text 327 70.4 "generator" left size=6.8
line 300 65 300 60 navy
poly 324 7 420 7 420 19 324 19 thin fill=blue
pline 281.0 20 281.0 11 324.0 11 blue
poly 389.4 23.4 394.6 23.4 392 19 thin fill=white
line 389.7 16.8 394.3 16.8 thin
line 390.8 15.2 393.2 15.2 thin
text 372 26.4 "tail race" center size=6.8
line 62 121 440 121 dash
dim 436.0 19 436.0 121 ""
text 440 70.4 "Hg" left size=7.4
line 420 19 440 19 cons
line 66 121 268 107 red
dim 268.0 107 268.0 121 ""
text 272 111.4 "hf" left size=7
dim 400.0 19 400.0 107 ""
text 396 70.4 "H" right size=7.4
line 268 107 404 107 cons
:::

**Heads**

- **Gross head** H_{g}: difference between the levels of the head race and the tail race when no water flows.
- **Net head** (effective head) H: head at the inlet of the turbine, **H = H_{g} − h_{f}**, where h_{f} is the loss of head by friction in the penstock.

**Efficiencies**

:::panel
Hydraulic: η_{h} = power given by the water to the runner/power of the water at the inlet (water power = ρgQH)
Mechanical: η_{m} = power at the shaft/power given to the runner
Volumetric: η_{v} = volume of water that strikes the runner/volume supplied
Overall: η_{o} = shaft power/water power = SP/(ρ g Q H) = η_{h} × η_{m} (× η_{v})
:::

**Classification**

| Classified by | Types |
|---|---|
| **Energy at the inlet** | **Impulse** (only kinetic energy): Pelton. **Reaction** (kinetic and pressure energy): Francis, Kaplan |
| **Direction of flow** through the runner | Tangential: Pelton. Radial: inward (old Francis), outward. Mixed: modern Francis. Axial: Kaplan, propeller |
| **Head** | High (above 250 m): Pelton. Medium (60 to 250 m): Francis. Low (below 60 m): Kaplan |
| **Specific speed** N_{s} | Low (10 to 35 single jet, up to 60 more jets): Pelton. Medium (60 to 300): Francis. High (300 to 1000): Kaplan |

**Specific speed** is the speed of a similar turbine that gives 1 kW under a head of 1 m: **N_{s} = N√P/H^{5/4}**. It is used to select the type of turbine.

| Impulse turbine | Reaction turbine |
|---|---|
| All the energy of the water is changed into kinetic energy before the runner | Only a part is changed |
| Pressure is that of the atmosphere from inlet to outlet | Pressure falls in the runner |
| Water strikes only a part of the wheel | Water enters over the whole circumference |
| The casing has no hydraulic function | A closed spiral casing is necessary |
| No draft tube, installed above the tail race | Draft tube is necessary |
| Flow is regulated without loss of efficiency by the spear | Flow is regulated by guide vanes |

# 5.5 Pelton Wheel

The **Pelton wheel** is a **tangential flow impulse** turbine for **high heads**.

:::fig Pelton wheel
type: draw
size: 460 170.6
circle 170.0 84.6 36.0 thin fill=cream
circle 170.0 84.6 6.0 thin fill=grey
poly 206.5 84.6 206.8 86.2 207.5 87.6 208.7 88.8 210.2 89.8 212.1 90.4 214 90.6 215.9 90.4 217.8 89.8 219.3 88.8 220.5 87.6 221.2 86.2 221.5 84.6 thin fill=blue
poly 203.3 99.4 202.9 101 203 102.6 203.6 104.2 204.7 105.7 206.1 107 207.8 108 209.6 108.6 211.5 108.8 213.3 108.5 214.9 107.9 216.2 106.9 217 105.5 thin fill=blue
poly 194.4 111.7 193.4 113 192.9 114.5 192.7 116.2 193.1 118 193.8 119.7 195 121.3 196.4 122.6 198.1 123.6 199.8 124.1 201.6 124.1 203.1 123.7 204.5 122.9 thin fill=blue
poly 181.3 119.3 179.9 120 178.7 121.2 177.9 122.7 177.5 124.5 177.5 126.4 177.9 128.3 178.7 130.1 179.8 131.6 181.2 132.8 182.8 133.6 184.4 133.8 185.9 133.6 thin fill=blue
poly 166.2 120.9 164.6 121 163.1 121.6 161.7 122.6 160.6 124.1 159.8 125.8 159.4 127.7 159.4 129.7 159.8 131.5 160.6 133.2 161.7 134.5 163.1 135.4 164.6 135.8 thin fill=blue
poly 151.8 116.2 150.3 115.7 148.6 115.6 147 116 145.4 116.9 144 118.1 142.8 119.7 142 121.5 141.6 123.4 141.7 125.2 142.2 126.8 143 128.2 144.2 129.2 thin fill=blue
poly 140.5 106.1 139.4 104.9 137.9 104.2 136.2 103.9 134.4 104.1 132.6 104.6 130.9 105.6 129.4 106.9 128.3 108.5 127.6 110.1 127.4 111.9 127.6 113.5 128.3 114.9 thin fill=blue
poly 134.3 92.2 133.7 90.7 132.7 89.5 131.3 88.5 129.5 87.9 127.7 87.7 125.7 87.9 123.9 88.5 122.2 89.4 120.9 90.7 120 92.2 119.6 93.7 119.6 95.3 thin fill=blue
poly 134.3 77 134.4 75.4 133.9 73.9 133 72.4 131.7 71.1 130.1 70.2 128.2 69.6 126.3 69.4 124.4 69.6 122.7 70.2 121.2 71.2 120.2 72.4 119.6 73.9 thin fill=blue
poly 140.5 63.1 141.2 61.7 141.4 60.1 141.2 58.4 140.5 56.7 139.4 55.2 137.9 53.9 136.2 52.9 134.4 52.3 132.6 52.2 130.9 52.5 129.5 53.2 128.3 54.3 thin fill=blue
poly 151.7 53 153 52 153.8 50.6 154.3 49 154.4 47.1 154 45.3 153.2 43.5 152 41.9 150.6 40.6 149 39.8 147.4 39.4 145.7 39.4 144.2 40 thin fill=blue
poly 166.2 48.3 167.7 47.9 169.1 47 170.2 45.7 171 44 171.4 42.2 171.4 40.2 171 38.3 170.2 36.6 169.1 35.1 167.7 34.1 166.2 33.5 164.6 33.4 thin fill=blue
poly 181.3 49.9 182.8 50.1 184.4 49.9 186 49.1 187.4 47.9 188.5 46.4 189.3 44.6 189.7 42.7 189.7 40.8 189.3 39 188.5 37.5 187.3 36.3 185.9 35.6 thin fill=blue
poly 194.4 57.5 195.7 58.3 197.3 58.7 199 58.7 200.8 58.2 202.4 57.2 203.9 55.9 205 54.3 205.8 52.6 206.1 50.8 206 49.1 205.4 47.6 204.5 46.3 thin fill=blue
poly 203.3 69.8 204.2 71.1 205.5 72.1 207.1 72.7 208.9 73 210.8 72.8 212.6 72.2 214.3 71.2 215.7 69.9 216.8 68.4 217.3 66.8 217.4 65.2 217 63.7 thin fill=blue
poly 20 53.6 88 53.6 112 44.6 112 36.6 88 27.6 20 27.6 thin fill=blue
pline 20.0 53.6 88.0 53.6 112.0 44.6 thick
pline 20.0 27.6 88.0 27.6 112.0 36.6 thick
poly 40 42.6 76 42.6 92 45.6 110 40.6 92 35.6 76 38.6 40 38.6 thin fill=grey
poly 112 43.6 166 43.6 166 37.6 112 37.6 thin fill=blue
arrow 118 40.6 150 40.6 red
pline 108.0 62.6 108.0 104.6 108.0 102.6 109.2 114.7 112.7 126.3 118.4 137 126.2 146.4 135.6 154.2 146.3 159.9 157.9 163.4 170.0 164.6 182.1 163.4 193.7 159.9 204.4 154.2 213.8 146.4 221.6 137 227.3 126.3 230.8 114.7 232.0 102.6 232.0 10.6 thick
pline 108.0 22.6 108.0 10.6 thick
pline 178.2 107.2 174.2 108.2 170.0 108.6 165.8 108.2 161.8 107.2 158.0 105.4 154.6 103 151.6 100 149.2 96.6 navy
line 218 88.6 262 114.6 thin
dot 218.0 88.6
text 265 112 "bucket" left size=6.8
line 190 70.6 262 92.6 thin
dot 190.0 70.6
text 265 90 "runner (wheel)" left size=6.8
line 232 60.6 262 68.6 thin
dot 232.0 60.6
text 265 66 "casing" left size=6.8
line 74 40.6 50 74.6 thin
dot 74.0 40.6
text 50 77 "spear" center size=6.8
line 100 32 96 14.6 thin
dot 100.0 32
text 96 7 "nozzle" center size=6.8
line 140 38.6 262 43.6 thin
dot 140.0 38.6
text 265 41 "jet" left size=6.8
:::

**Main parts**

1. **Nozzle and spear:** the nozzle changes the pressure head into a jet. The spear moves forwards or backwards and controls the quantity of water.
2. **Runner and buckets:** a disc with buckets at the rim. Each bucket has the shape of a double cup. The **splitter** divides the jet into two equal parts, which are turned through 160° to 170°.
3. **Casing:** prevents splashing and leads the water to the tail race. It has no hydraulic function.
4. **Breaking jet:** a small jet on the back of the buckets that stops the wheel.

## 5.5.1 Velocity triangles and work done

:::fig Bucket and velocity triangles of a Pelton wheel
type: draw
size: 460 105
pline 96.0 65.6 100.2 65.9 104.2 66.6 108.0 67.9 111.4 69.6 114.4 71.7 116.8 74.1 118.6 76.8 119.6 79.6 120.0 82.6 119.6 85.6 118.6 88.4 116.8 91.1 114.4 93.5 111.4 95.6 108.0 97.3 104.2 98.6 thick
pline 96.8 69.7 100.2 70.2 103.4 71.1 106.3 72.4 108.9 73.9 111.0 75.7 112.5 77.7 113.6 79.9 114.0 82.1 113.8 84.4 113.0 86.6 111.7 88.7 109.8 90.6 107.4 92.3 104.6 93.6 101.5 94.7 blue
arrow 101.5 94.7 67.5 85.7 red
pline 96.0 65.6 100.2 65.3 104.2 64.6 108.0 63.3 111.4 61.6 114.4 59.5 116.8 57.1 118.6 54.4 119.6 51.6 120.0 48.6 119.6 45.6 118.6 42.8 116.8 40.1 114.4 37.7 111.4 35.6 108.0 33.9 104.2 32.6 thick
pline 96.8 61.5 100.2 61 103.4 60.1 106.3 58.8 108.9 57.3 111.0 55.5 112.5 53.5 113.6 51.3 114.0 49.1 113.8 46.8 113.0 44.6 111.7 42.5 109.8 40.6 107.4 38.9 104.6 37.6 101.5 36.5 blue
arrow 101.5 36.5 67.5 45.5 red
poly 24 69.6 93 69.6 96 65.6 93 61.6 24 61.6 thin fill=blue
arrow 28 65.6 58 65.6 red
text 44 74 "V1" center size=7.2
text 126 93 "bucket (section)" left size=6.6
line 96 65.6 140 65.6 thin
dot 96.0 65.6
text 143 63 "splitter" left size=6.8
text 76 7 "(a) flow over a bucket" center bold size=7
arrow 214 77.6 319 77.6 red
text 266.5 82 "V1 = Vw1" center size=7
arrow 214 63.6 263.2 63.6 navy
text 238.6 53 "u" center size=7.2
arrow 263.2 63.6 319 63.6 gold
text 291.1 53 "Vr1" center size=7
text 266 7 "(b) inlet: a straight line" center bold size=7
arrow 376 49.6 430.7 49.6 navy
arrow 376 49.6 366.5 80 red
arrow 430.7 49.6 366.5 80 gold
line 366.5 80 366.5 49.6 dash
text 404 39 "u" center size=7.2
text 366 63 "V2" right size=7
text 406 71 "Vr2" left size=7
pline 412.6 58.1 412.3 57.5 412.1 56.9 411.9 56.3 411.7 55.7 411.5 55.1 411.3 54.5 411.2 53.9 411.1 53.3 411.0 52.7 410.9 52.1 410.8 51.5 410.8 50.8 410.7 50.2 410.7 49.6 thin
text 404.4 52.8 "φ" center size=6.8
line 366.5 80 366.5 49.6 dash
line 363.5 49.6 376 49.6 cons
dim 366.5 35.6 376.0 35.6 ""
text 380 31 "Vw2" left size=7
text 398 7 "(c) outlet" center bold size=7
:::

**Inlet:** the jet is in the direction of motion: α = 0, θ = 0. The triangle is a straight line: V_{w1} = V_{1} = C_{v}√(2gH), V_{r1} = V_{1} − u.

**Outlet:** V_{r2} = k V_{r1} (k is a friction factor, k = 1 for smooth buckets), V_{w2} = V_{r2} cos φ − u. u = πDN/60 at both points.

:::panel
Force: F_{x} = ρ a V_{1}(V_{w1} + V_{w2})
Work done per second (runner power) = ρ a V_{1}(V_{w1} + V_{w2}) u
Hydraulic efficiency: η_{h} = 2(V_{w1} + V_{w2})u/V_{1}^{2}
:::

**Maximum hydraulic efficiency.** With k = 1: V_{w1} + V_{w2} = V_{1} + (V_{1} − u) cos φ − u = (V_{1} − u)(1 + cos φ). So η_{h} = 2(V_{1} − u)(1 + cos φ)u/V_{1}^{2}. dη_{h}/du = 0 gives V_{1} − 2u = 0:

:::panel
u = V_{1}/2, maximum η_{h} = (1 + cos φ)/2
:::

## 5.5.2 Working proportions of a Pelton wheel

| Quantity | Value |
|---|---|
| Velocity of the jet | V_{1} = C_{v}√(2gH), C_{v} = 0.98 or 0.99 |
| Velocity of the wheel | u = K_{u}√(2gH), speed ratio K_{u} = 0.43 to 0.48 |
| Angle of deflection of the jet | 165° if not given, so φ = 15° |
| Mean (pitch) diameter | D = 60u/(πN) |
| **Jet ratio** m = D/d | 12 for most cases (d = diameter of the jet) |
| Number of buckets | Z = 15 + D/(2d) = 15 + 0.5m |
| Width and depth of a bucket | About 5d and 1.2d |
| Number of jets | Total discharge/discharge of one jet, up to 6 |

:::note Example 5 (work done by a Pelton wheel)
A Pelton wheel works under a net head of 200 m with 0.8 m^{3}/s. C_{v} = 0.98, K_{u} = 0.46. The buckets turn the jet through 165° and the relative velocity falls by 5%. The mechanical efficiency is 95%. Find the power given to the runner, the hydraulic efficiency and the overall efficiency.
V_{1} = 0.98√(19.62 × 200) = 61.39 m/s = V_{w1}. u = 0.46 × 62.64 = 28.82 m/s. V_{r1} = 32.57 m/s, V_{r2} = 0.95 × 32.57 = 30.95 m/s.
V_{w2} = 30.95 cos 15° − 28.82 = 29.89 − 28.82 = 1.075 m/s.
Runner power = ρQ(V_{w1} + V_{w2})u = 1000 × 0.8 × 62.46 × 28.82 = **1440 kW**.
η_{h} = 2 × 62.46 × 28.82/61.39^{2} = **95.5%** (of the energy of the jet).
Water power = 9.81 × 0.8 × 200 = 1569.6 kW. Shaft power = 0.95 × 1440 = 1368 kW. η_{o} = **87.2%**.
:::

:::note Example 6 (design of a Pelton wheel)
Design a Pelton wheel for a shaft power of 5000 kW, a head of 300 m and a speed of 500 rpm. η_{o} = 85%, C_{v} = 0.985, K_{u} = 0.45. The diameter of the jet must not be greater than 1/10 of the diameter of the wheel.
√(2gH) = 76.72 m/s. V_{1} = 75.57 m/s, u = 34.52 m/s. **D = 60 × 34.52/(π × 500) = 1.319 m**.
Q = 5000/(9.81 × 300 × 0.85) = 2.0 m^{3}/s. **d = D/10 = 0.132 m**.
Discharge of one jet = π/4 × 0.1319^{2} × 75.57 = 1.032 m^{3}/s. Number of jets = 2.0/1.032 = 1.94, so **2 jets**.
Number of buckets = 15 + 1.319/(2 × 0.1319) = **20**. Width = 5d = 660 mm, depth = 1.2d = 158 mm.
:::

# 5.6 Francis Turbine

The **Francis turbine** is an **inward flow reaction** turbine for **medium heads**. In the modern form the water enters radially and leaves axially (mixed flow).

:::fig Francis turbine: plan (left) and section (right)
type: draw
size: 460 151.4
poly 182.0 11 120.0 11 120.0 11 111.2 12.1 102.6 14.3 94.5 17.8 87.0 22.2 80.3 27.7 74.4 34 69.5 41 65.7 48.5 62.9 56.5 61.3 64.7 60.9 72.9 61.7 81.1 63.5 89.1 66.4 96.6 70.3 103.7 75.2 110 80.8 115.6 87.1 120.3 93.9 124.1 101.2 126.8 108.6 128.5 116.2 129.1 123.8 128.6 131.1 127.2 138.1 124.7 144.6 121.3 150.6 117.1 155.8 112.1 160.3 106.5 163.9 100.3 166.6 93.8 168.3 87 169.1 80.2 168.9 73.3 167.7 66.6 165.7 60.2 162.7 54.2 159.1 48.7 154.7 43.8 149.7 39.6 144.3 36.2 138.4 33.6 132.4 31.9 126.2 31 120.0 31 120.0 31 182.0 31 thin fill=blue
pline 182.0 11 120.0 11 111.2 12.1 102.6 14.3 94.5 17.8 87.0 22.2 80.3 27.7 74.4 34 69.5 41 65.7 48.5 62.9 56.5 61.3 64.7 60.9 72.9 61.7 81.1 63.5 89.1 66.4 96.6 70.3 103.7 75.2 110 80.8 115.6 87.1 120.3 93.9 124.1 101.2 126.8 108.6 128.5 116.2 129.1 123.8 128.6 131.1 127.2 138.1 124.7 144.6 121.3 150.6 117.1 155.8 112.1 160.3 106.5 163.9 100.3 166.6 93.8 168.3 87 169.1 80.2 168.9 73.3 167.7 66.6 165.7 60.2 162.7 54.2 159.1 48.7 154.7 43.8 149.7 39.6 144.3 36.2 138.4 33.6 132.4 31.9 126.2 31 120.0 31 thick
line 120.0 31 182.0 31 thick
circle 120.0 75 40.0 thin fill=white
circle 120.0 75 27.0 thin fill=cream
circle 120.0 75 12.0 thin fill=blue
line 159.0 75 146.5 86.8 thick
pline 129.3 82.6 132.8 82.8 136.5 82.1 140.2 80.6 143.8 78.3 147.0 75 navy
line 153.8 94.5 137.0 98.5 thick
pline 124.3 86.2 127.2 88.1 130.7 89.5 134.7 90 139.0 89.7 143.4 88.5 navy
line 139.5 108.8 123.0 103.8 thick
pline 118.1 86.9 119.7 90 122.1 92.9 125.2 95.3 129.1 97.2 133.5 98.4 navy
line 120.0 114 108.2 101.5 thick
pline 112.4 84.3 112.2 87.8 112.9 91.5 114.4 95.2 116.7 98.8 120.0 102 navy
line 100.5 108.8 96.5 92 thick
pline 108.8 79.3 106.9 82.2 105.5 85.7 105.0 89.7 105.3 94 106.5 98.4 navy
line 86.2 94.5 91.2 78 thick
pline 108.1 73.1 105.0 74.7 102.1 77.1 99.7 80.2 97.8 84.1 96.6 88.5 navy
line 81.0 75 93.5 63.2 thick
pline 110.7 67.4 107.2 67.2 103.5 67.9 99.8 69.4 96.2 71.7 93.0 75 navy
line 86.2 55.5 103.0 51.5 thick
pline 115.7 63.8 112.8 61.9 109.3 60.5 105.3 60 101.0 60.3 96.6 61.5 navy
line 100.5 41.2 117.0 46.2 thick
pline 121.9 63.1 120.3 60 117.9 57.1 114.8 54.7 110.9 52.8 106.5 51.6 navy
line 120.0 36 131.8 48.5 thick
pline 127.6 65.7 127.8 62.2 127.1 58.5 125.6 54.8 123.3 51.2 120.0 48 navy
line 139.5 41.2 143.5 58 thick
pline 131.2 70.7 133.1 67.8 134.5 64.3 135.0 60.3 134.7 56 133.5 51.6 navy
line 153.8 55.5 148.8 72 thick
pline 131.9 76.9 135.0 75.3 137.9 72.9 140.3 69.8 142.2 65.9 143.4 61.5 navy
arrow 178.0 21 146.0 21 red
line 86.0 113 62.0 137 thin
dot 86.0 113
text 62.0 139.4 "spiral casing" center size=6.8
line 149.8 91.3 192.0 119 thin
dot 149.8 91.3
text 195.0 116.4 "guide vanes" left size=6.8
line 140.0 77 192.0 97 thin
dot 140.0 77
text 195.0 94.4 "runner" left size=6.8
line 124.0 71 192.0 75 thin
dot 124.0 71
text 195.0 72.4 "outlet (eye)" left size=6.8
text 186.0 18.4 "water from the penstock" left size=6.8
poly 346.0 84 354.0 84 354.0 134 346.0 134 thin fill=grey
poly 328.0 89 372.0 89 363.0 71 337.0 71 thin fill=cream
circle 310.0 81 15.0 thin fill=blue
circle 388.0 81 12.0 thin fill=blue
text 408.0 80.4 "casing" left size=6.8
text 350.0 77.4 "runner" center size=6.4
text 358.0 122.4 "shaft" left size=6.8
poly 337.0 71 363.0 71 370.0 19 330.0 19 thin fill=blue
line 337.0 71 330.0 17 thick
line 363.0 71 370.0 17 thick
poly 275.0 7 425.0 7 425.0 27 275.0 27 thin fill=blue
poly 401.4 31.4 406.6 31.4 404.0 27 thin fill=white
line 401.7 24.8 406.3 24.8 thin
line 402.8 23.2 405.2 23.2 thin
line 330.0 17 330.0 27 thick
line 370.0 17 370.0 27 thick
text 374.0 46.4 "draft tube" left size=6.8
text 300.0 34.4 "tail race" center size=6.8
arrow 350.0 65 350.0 27 red
arrow 326.0 81 336.0 81 red
:::

**Main parts**

1. **Spiral (scroll) casing:** surrounds the runner. Its area becomes smaller along the circumference, so that the water enters with the same velocity everywhere.
2. **Guide wheel with guide vanes:** guide the water to the runner without shock and control the quantity of water (with the governor).
3. **Runner:** a wheel with curved vanes, where the energy is given to the shaft.
4. **Draft tube:** a pipe with increasing area from the runner to the tail race. It makes a negative head at the outlet of the runner, so the turbine can stand above the tail race, and it changes kinetic energy into pressure energy.

## 5.6.1 Velocity triangles and work done

:::fig Velocity triangles of a Francis turbine
type: draw
size: 460 96.6
arrow 40 49.6 105.7 49.6 navy
arrow 40 49.6 143.2 79.1 red
arrow 105.7 49.6 143.2 79.1 gold
line 143.2 79.1 143.2 49.6 dash
text 72 39 "u1" center size=7.2
text 84 71 "V1" center size=7.2
text 130.5 59 "Vr1" left size=7
pline 66.0 49.6 66.0 50.1 66.0 50.6 66.0 51.2 65.9 51.7 65.9 52.2 65.8 52.7 65.7 53.2 65.7 53.7 65.6 54.2 65.5 54.8 65.4 55.3 65.3 55.8 65.1 56.3 65.0 56.8 thin
text 72.7 51.6 "α" center size=6.8
pline 119.7 49.6 119.7 50.3 119.7 50.9 119.6 51.6 119.5 52.2 119.3 52.9 119.2 53.5 119.0 54.2 118.7 54.8 118.5 55.4 118.2 56 117.9 56.6 117.5 57.1 117.1 57.7 116.8 58.2 thin
text 125.6 53.8 "θ" center size=6.8
text 147.2 63 "Vf1" left size=7
line 105.7 49.6 143.2 49.6 cons
dim 40.0 31.6 143.2 31.6 ""
text 91.6 22 "Vw1" center size=7
text 96 7 "(a) inlet" center bold size=7
arrow 260 49.6 313 49.6 navy
arrow 260 49.6 260 90.6 red
arrow 313 49.6 260 90.6 gold
text 286 39 "u2" center size=7.2
text 255 69 "V2 = Vf2" right size=7
text 292 73 "Vr2" left size=7
pline 300.4 59.5 299.9 58.8 299.5 58.2 299.1 57.6 298.8 56.9 298.4 56.2 298.1 55.5 297.9 54.8 297.6 54.1 297.4 53.4 297.3 52.6 297.2 51.9 297.1 51.1 297.0 50.4 297.0 49.6 thin
text 291.3 54.5 "φ" center size=6.8
text 290 7 "(b) outlet: radial discharge, Vw2 = 0" center bold size=7
:::

Work done per second on the runner = ρQ(V_{w1}u_{1} ± V_{w2}u_{2}). The water usually leaves **radially**: β = 90°, V_{w2} = 0, V_{2} = V_{f2}.

:::panel
Work done per second = ρ Q V_{w1} u_{1}
Work per unit weight = V_{w1}u_{1}/g = H − V_{2}^{2}/(2g) (no losses)
η_{h} = V_{w1} u_{1}/(g H)
Inlet: tan α = V_{f1}/V_{w1}, tan θ = V_{f1}/(V_{w1} − u_{1}). Outlet: tan φ = V_{f2}/u_{2}
:::

## 5.6.2 Working proportions of a Francis turbine

| Quantity | Value |
|---|---|
| **Ratio of width to diameter** n = B_{1}/D_{1} | 0.10 to 0.40 |
| **Flow ratio** K_{f} = V_{f1}/√(2gH) | 0.15 to 0.30 |
| **Speed ratio** K_{u} = u_{1}/√(2gH) | 0.6 to 0.9 |
| **Discharge** | Q = πD_{1}B_{1}V_{f1} = πD_{2}B_{2}V_{f2}, with the thickness of the vanes: Q = K πD_{1}B_{1}V_{f1}, K = 0.95 |
| **Diameters** | D_{2} = D_{1}/2 usually; u_{1} = πD_{1}N/60, u_{2} = πD_{2}N/60 |
| **Head** | 60 to 250 m, N_{s} = 60 to 300 |

:::note Example 7 (inward flow reaction turbine)
A Francis turbine works under a head of 80 m at 450 rpm. D_{1} = 0.9 m, D_{2} = 0.45 m, B_{1} = 0.15D_{1}. The flow ratio is 0.18, the velocity of flow is constant, and the vanes take 5% of the circumferential area. η_{h} = 90%, mechanical efficiency 96%, radial discharge. Find the angles, the discharge and the shaft power.
V_{f1} = 0.18√(19.62 × 80) = 7.131 m/s. u_{1} = π × 0.9 × 450/60 = 21.21 m/s.
η_{h} = V_{w1}u_{1}/(gH): V_{w1} = 0.9 × 9.81 × 80/21.21 = 33.31 m/s.
Guide angle: tan α = 7.131/33.31, **α = 12.1°**. Vane angle at the inlet: tan θ = 7.131/(33.31 − 21.21), **θ = 30.5°**.
u_{2} = 10.60 m/s. Vane angle at the outlet: tan φ = 7.131/10.60, **φ = 33.9°**.
Q = 0.95 × π × 0.9 × 0.135 × 7.131 = **2.586 m^{3}/s**.
Runner power = 0.9 × 9.81 × 2.586 × 80 = 1826 kW. **Shaft power = 0.96 × 1826 = 1753 kW**. η_{o} = 86.4%.
:::

# 5.7 Centrifugal Pumps

A **pump** changes mechanical energy into hydraulic energy. A **centrifugal pump** does it by the **centrifugal action** of a rotating impeller. It works like an inward flow reaction turbine in the reverse direction.

:::fig Centrifugal pump: impeller and casing (left), installation (right)
type: draw
size: 460 153
poly 124 77 124.1 81.5 123.5 86 122.3 90.5 120.5 94.8 118 98.9 115 102.6 111.5 105.9 107.4 108.6 103 110.9 98.3 112.5 93.3 113.4 88.2 113.6 83 113.1 77.9 111.9 73 109.9 68.4 107.3 64.1 104 60.3 100 57 95.6 54.4 90.7 52.5 85.4 51.3 79.8 50.9 74.1 51.3 68.4 52.5 62.6 54.6 57.1 57.4 51.8 60.9 47 65.2 42.6 70 38.9 75.4 35.8 81.2 33.5 87.3 32 93.6 31.4 100 31.7 106.3 32.9 112.5 34.9 118.4 37.9 123.9 41.6 128.8 46.1 133 51.4 136.6 57.2 139.3 63.4 141.1 70.1 142 77 142 139 124 139 thin fill=blue
pline 124.0 139 124.0 77 124.1 81.5 123.5 86 122.3 90.5 120.5 94.8 118.0 98.9 115.0 102.6 111.5 105.9 107.4 108.6 103.0 110.9 98.3 112.5 93.3 113.4 88.2 113.6 83.0 113.1 77.9 111.9 73.0 109.9 68.4 107.3 64.1 104 60.3 100 57.0 95.6 54.4 90.7 52.5 85.4 51.3 79.8 50.9 74.1 51.3 68.4 52.5 62.6 54.6 57.1 57.4 51.8 60.9 47 65.2 42.6 70.0 38.9 75.4 35.8 81.2 33.5 87.3 32 93.6 31.4 100.0 31.7 106.3 32.9 112.5 34.9 118.4 37.9 123.9 41.6 128.8 46.1 133.0 51.4 136.6 57.2 139.3 63.4 141.1 70.1 142.0 77 142.0 139 thick
circle 92.0 77 28.0 thin fill=cream
circle 92.0 77 10.0 thin fill=blue
pline 102.0 77 104.8 74.8 107.1 71.7 108.6 67.8 109.2 63.3 108.7 58.4 107.0 53.4 thick
pline 97.0 85.7 100.3 87 104.1 87.5 108.3 86.8 112.5 85.1 116.5 82.2 120.0 78.2 thick
pline 87.0 85.7 87.5 89.2 89.0 92.7 91.6 96 95.2 98.8 99.7 100.8 105.0 101.8 thick
pline 82.0 77 79.2 79.2 76.9 82.3 75.4 86.2 74.8 90.7 75.3 95.6 77.0 100.6 thick
pline 87.0 68.3 83.7 67 79.9 66.5 75.7 67.2 71.5 68.9 67.5 71.8 64.0 75.8 thick
pline 97.0 68.3 96.5 64.8 95.0 61.3 92.4 58 88.8 55.2 84.3 53.2 79.0 52.2 thick
arrow 133 103 133 135 red
line 76 91 40 123 thin
dot 76.0 91
text 40 125.4 "impeller" center size=6.8
line 89 74 38 43 thin
dot 89.0 74
text 38 35.4 "eye" center size=6.8
line 56 55 52 27 thin
dot 56.0 55
text 52 19.4 "volute casing" center size=6.8
text 150 124.4 "delivery" left size=6.8
poly 235 7 345 7 345 39 235 39 thin fill=blue
poly 247.2 43.8 252.8 43.8 250 39 thin fill=white
line 247.5 36.8 252.5 36.8 thin
line 248.7 35.2 251.3 35.2 thin
pline 235.0 51 235.0 7 345.0 7 345.0 51 thick
poly 286 19 294 19 294 67 310 67 310 75 286 75 thin fill=blue
poly 283 19 297 19 294 25 286 25 thin fill=grey
circle 322.0 71 13.0 thin fill=cream
text 322 68.4 "pump" center size=6
poly 328 83 336 79 336 133 368 133 368 141 328 141 thin fill=blue
poly 324 100 340 100 340 106 324 106 thin fill=grey
poly 368 115 424 115 424 139 368 139 thin fill=blue
pline 368.0 147 368.0 115 424.0 115 424.0 147 thick
poly 399.2 143.8 404.8 143.8 402 139 thin fill=white
line 399.5 136.8 404.5 136.8 thin
line 400.7 135.2 403.3 135.2 thin
line 295 21 354 25 thin
dot 295.0 21
text 357 22.4 "foot valve and strainer" left size=6.8
text 282 56.4 "suction pipe" right size=6.8
line 340 103 356 99 thin
dot 340.0 103
text 359 96.4 "delivery valve" left size=6.8
dim 382.0 39 382.0 71 ""
text 386 50.4 "hs" left size=7
line 336 71 436 71 cons
line 346 39 386 39 cons
dim 432.0 71 432.0 139 ""
text 436 88.4 "hd" left size=7
:::

**Main parts:** (1) **impeller** with backward curved vanes (closed, semi-open or open); (2) **casing**: volute, vortex (whirlpool) or with guide blades (diffuser), in which the kinetic energy changes into pressure energy; (3) **suction pipe** with a **foot valve** (non-return valve) and a strainer; (4) **delivery pipe** with a delivery valve.

**Working**

1. **Priming:** the suction pipe, the casing and the pipe up to the delivery valve are filled with water, so that no air remains. Air is so light that the impeller cannot make enough suction with it.
2. The motor turns the impeller with the delivery valve closed. The water is thrown outwards and its pressure and velocity rise.
3. A vacuum forms at the centre (eye), and the pressure of the atmosphere pushes water from the sump into the pump.
4. The delivery valve is opened, and the water flows up the delivery pipe.

## 5.7.1 Work done by the impeller

:::fig Velocity triangles of a centrifugal pump
type: draw
size: 460 94
arrow 70 49.6 127.3 49.6 navy
arrow 70 49.6 70 81.1 red
arrow 127.3 49.6 70 81.1 gold
text 98 39 "u1" center size=7.2
text 65 65 "V1 = Vf1" right size=7
text 104 67 "Vr1" left size=7
pline 111.6 58.3 111.3 57.8 111.0 57.2 110.7 56.6 110.5 56 110.3 55.4 110.1 54.7 109.9 54.1 109.8 53.5 109.6 52.8 109.5 52.2 109.4 51.5 109.4 50.9 109.3 50.3 109.3 49.6 thin
text 103.1 53.3 "θ" center size=6.8
text 98 7 "(a) inlet: radial entry, Vw1 = 0" center bold size=7
arrow 230 49.6 355.4 49.6 navy
arrow 230 49.6 317 88 red
arrow 355.4 49.6 317 88 gold
line 317 88 317 49.6 dash
text 273.9 39 "u2" center size=7.2
text 262 67 "V2" center size=7.2
text 342.2 71 "Vr2" left size=7
text 313 63 "Vf2" right size=7
pline 342.7 62.3 342.0 61.6 341.3 60.8 340.7 60 340.2 59.2 339.6 58.3 339.2 57.4 338.8 56.5 338.4 55.5 338.1 54.6 337.9 53.6 337.7 52.6 337.5 51.6 337.4 50.6 337.4 49.6 thin
text 332.3 56.6 "φ" center size=6.8
pline 254.0 49.6 254.0 50.3 254.0 51 253.9 51.8 253.8 52.5 253.7 53.2 253.6 53.9 253.5 54.6 253.3 55.3 253.1 56 252.9 56.7 252.7 57.4 252.5 58 252.2 58.7 251.9 59.4 thin
text 260.3 53.4 "β" center size=6.8
dim 230.0 31.6 317.0 31.6 ""
text 273.5 22 "Vw2" center size=7
line 317 49.6 317 27.6 cons
text 296 7 "(b) outlet" center bold size=7
:::

The water enters **radially**: α = 90°, V_{w1} = 0, V_{1} = V_{f1}.

:::panel
Work done per second = ρ Q V_{w2} u_{2}
Work done per unit weight of water = V_{w2} u_{2}/g
Q = πD_{1}B_{1}V_{f1} = πD_{2}B_{2}V_{f2}
tan θ = V_{f1}/u_{1}, tan φ = V_{f2}/(u_{2} − V_{w2})
:::

**Heads**

- **Suction head** h_{s}: vertical distance from the water in the sump to the centre of the pump.
- **Delivery head** h_{d}: vertical distance from the centre of the pump to the water in the upper tank.
- **Static head** H_{s} = h_{s} + h_{d}.
- **Manometric head** H_{m}: the head against which the pump works:

:::panel
H_{m} = h_{s} + h_{d} + h_{fs} + h_{fd} + V_{d}^{2}/(2g)
H_{m} = V_{w2}u_{2}/g − loss of head in the impeller and the casing
:::

## 5.7.2 Efficiencies of a centrifugal pump

:::panel
Manometric: η_{man} = H_{m}/(V_{w2}u_{2}/g) = g H_{m}/(V_{w2} u_{2})
Mechanical: η_{m} = power of the impeller/shaft power = ρQV_{w2}u_{2}/SP
Overall: η_{o} = ρ g Q H_{m}/SP = η_{man} × η_{m}
:::

**Minimum starting speed.** The pump starts to deliver only when the centrifugal head is at least the manometric head: (u_{2}^{2} − u_{1}^{2})/(2g) = H_{m}. The minimum speed is

:::panel
N = (60/π) √(2gH_{m}/(D_{2}^{2} − D_{1}^{2}))
:::

**Cavitation in pumps** can occur at the eye of the impeller, where the pressure is lowest. It is prevented by a small suction height, a wide and short suction pipe, and a cooler liquid.

:::note Example 8 (centrifugal pump)
An impeller has D_{2} = 400 mm, D_{1} = 200 mm, B_{2} = 50 mm and runs at 1000 rpm. The vanes are set back at 40° at the outlet. The velocity of flow is constant at 2.5 m/s. The manometric head is 28 m and the overall efficiency 70%. Find the vane angle at the inlet, the work done per newton of water, the manometric efficiency, the discharge and the shaft power.
u_{2} = π × 0.4 × 1000/60 = 20.94 m/s, u_{1} = 10.47 m/s. tan θ = 2.5/10.47, **θ = 13.4°**.
V_{w2} = u_{2} − V_{f2}/tan φ = 20.94 − 2.5/0.8391 = 17.96 m/s. Work per newton = 17.96 × 20.94/9.81 = **38.35 N m/N**.
η_{man} = 28/38.35 = **73.0%**. Q = π × 0.4 × 0.05 × 2.5 = **0.157 m^{3}/s**.
Water power = 9.81 × 0.157 × 28 = 43.15 kW. Shaft power = 43.15/0.7 = **61.6 kW**.
:::

:::note Example 9 (minimum starting speed)
A pump has an impeller with D_{2} = 0.5 m and D_{1} = 0.25 m. The manometric head is 20 m. Find the minimum starting speed.
N = (60/π)√(2 × 9.81 × 20/(0.25 − 0.0625)) = 19.10 × √2092.8 = **874 rpm**.
:::

## 5.7.3 Multi-stage pumps

A pump with **two or more impellers** is a **multi-stage pump**.

:::fig Multi-stage pumps
type: draw
size: 460 126
poly 10 65.1 230 65.1 230 70.1 10 70.1 thin fill=grey
poly 58 71.6 66 71.6 69 99.6 55 99.6 thin fill=cream
poly 58 63.6 66 63.6 69 35.6 55 35.6 thin fill=cream
text 62 111 "1" center bold size=7.2
poly 108 71.6 116 71.6 119 99.6 105 99.6 thin fill=cream
poly 108 63.6 116 63.6 119 35.6 105 35.6 thin fill=cream
text 112 111 "2" center bold size=7.2
poly 158 71.6 166 71.6 169 99.6 155 99.6 thin fill=cream
poly 158 63.6 166 63.6 169 35.6 155 35.6 thin fill=cream
text 162 111 "3" center bold size=7.2
pline 10.0 79.6 56.0 79.6 58.0 103.6 70.0 108.6 86.0 103.6 92.0 79.6 106.0 79.6 108.0 103.6 120.0 108.6 136.0 103.6 142.0 79.6 156.0 79.6 158.0 103.6 170.0 108.6 196.0 108.6 228.0 108.6 blue
pline 10.0 55.6 56.0 55.6 58.0 31.6 70.0 26.6 86.0 31.6 92.0 55.6 106.0 55.6 108.0 31.6 120.0 26.6 136.0 31.6 142.0 55.6 156.0 55.6 158.0 31.6 170.0 26.6 182.0 26.6 blue
arrow 10 79.6 34 79.6 red
text 8 87 "suction" left size=6.6
arrow 196 108.6 226 108.6 red
text 206 114 "delivery" center size=6.6
text 218 73 "shaft" center size=6.6
text 110 7 "(a) impellers in series: head is added" center bold size=7
circle 320.0 47.6 12.0 thin fill=cream
text 320 45 "pump" center size=5.6
line 270 47.6 308 47.6 thick
arrow 270 47.6 294 47.6 red
line 332 47.6 370 47.6 thick
text 350 52 "Q" center size=7
circle 320.0 87.6 12.0 thin fill=cream
text 320 85 "pump" center size=5.6
line 270 87.6 308 87.6 thick
arrow 270 87.6 294 87.6 red
line 332 87.6 370 87.6 thick
text 350 92 "Q" center size=7
line 370 47.6 370 87.6 thick
line 370 67.6 424 67.6 thick
arrow 386 67.6 420 67.6 red
text 402 73 "2Q" center size=7.2
line 270 35.6 270 99.6 thick
text 265 65 "sump" right size=6.8
text 342 7 "(b) in parallel: discharge is added" center bold size=7
:::

**(a) Impellers in series: for a high head.** All impellers are on the **same shaft** in one casing. The water leaves the first impeller with a higher pressure and enters the second, and so on. The discharge is the same, the heads are added:

:::panel
Total head = n × H_{m} (n = number of identical impellers), discharge = Q
:::

**(b) Pumps in parallel: for a large discharge.** Several pumps lift water from the same sump into a common delivery pipe:

:::panel
Total discharge = n × Q, head = H_{m}
:::

:::note Example 10 (three-stage pump)
A three-stage centrifugal pump has impellers of 400 mm diameter and 20 mm width at the outlet. The vanes are at 45° at the outlet and take 10% of the area. The pump runs at 900 rpm and delivers 0.05 m^{3}/s. η_{man} = 80%, η_{o} = 72%. Find the total head and the shaft power.
Area = 0.9 × π × 0.4 × 0.02 = 0.02262 m^{2}. V_{f2} = 0.05/0.02262 = 2.21 m/s. u_{2} = π × 0.4 × 900/60 = 18.85 m/s.
V_{w2} = 18.85 − 2.21/tan 45° = 16.64 m/s. H_{m} per stage = 0.8 × 18.85 × 16.64/9.81 = 25.58 m.
Total head = 3 × 25.58 = **76.7 m**. Shaft power = 9.81 × 0.05 × 76.73/0.72 = **52.3 kW**.
:::

# 5.8 Laboratory Experiments

**(1) Efficiency of a jet on vanes.** A vertical jet strikes a flat or a curved vane that is fixed to a lever. Weights balance the force of the jet.

1. Balance the lever without the jet.
2. Let the jet strike the vane and add weights until the lever is level again. The actual force is F_{act} = W × (length ratio of the lever).
3. Measure the discharge Q. V = Q/a.
4. Theoretical force: flat vane F_{th} = ρaV^{2}, semicircular vane F_{th} = 2ρaV^{2}. Efficiency of the jet = F_{act}/F_{th}.

Specimen values for a jet of 8 mm diameter:

| Q (l/s) | V (m/s) | F_{th} flat (N) | F_{act} flat (N) | Efficiency | F_{th} semicircular (N) | F_{act} (N) | Efficiency |
|---|---|---|---|---|---|---|---|
| 0.60 | 11.94 | 7.16 | 6.6 | 92% | 14.32 | 13.1 | 91% |
| 0.75 | 14.92 | 11.19 | 10.3 | 92% | 22.38 | 20.3 | 91% |
| 0.90 | 17.90 | 16.11 | 14.8 | 92% | 32.23 | 29.4 | 91% |

**(2) Test on a Pelton wheel or a Francis turbine.** Keep the head constant. Load the brake drum in steps. Read the speed N, the brake load, the pressure and the manometer of the venturimeter. Brake power = 2πNT/60 000 kW, water power = ρgQH/1000 kW, η_{o} = brake power/water power.

**(3) Test on a centrifugal pump.** Prime and start the pump. For several openings of the delivery valve read the suction and delivery gauges, the time for the measuring tank and the energy meter. H_{m} = gauge difference in metres of water + height between the gauges. Draw H_{m}, power and efficiency against Q. The highest point of the efficiency curve gives the design discharge.

# 5.9 Practice (with answers)

:::panel
1. A jet of 50 mm diameter strikes a fixed vertical plate at 30 m/s. Find the force. (**1767 N**)
2. A jet (50 mm, 30 m/s) strikes one plate that moves at 10 m/s. Find the work done per second. (**7.85 kW**)
3. Find the efficiency of a series of flat plates with V = 30 m/s and u = 10 m/s. (**44.4%**)
4. Find the velocity of the jet for H = 250 m, C_{v} = 0.98. (**68.6 m/s**)
5. Find the bucket speed for H = 250 m, K_{u} = 0.45. (**31.5 m/s**)
6. A turbine gives 1600 kW at 300 rpm under a head of 100 m. Find the specific speed and the type. (**37.9; Pelton wheel with more than one jet**)
7. The jet ratio of a Pelton wheel is 12. Find the number of buckets. (**21**)
8. A pump lifts 0.1 m^{3}/s against 20 m with η_{o} = 75%. Find the shaft power. (**26.2 kW**)
9. H_{m} = 18 m and V_{w2}u_{2}/g = 25 m. Find the manometric efficiency. (**72%**)
10. Four identical impellers with 30 m head each are in series. Find the total head. (**120 m, the same discharge**)
:::

# 5.10 Quick Revision

:::panel
**Momentum:** F_{x} = ρQ(V_{1x} − V_{2x}).
**Fixed plates:** flat ρaV^{2}, inclined ρaV^{2} sin θ, curved ρaV^{2}(1 + cos θ). **Moving:** put (V − u). **Series:** ρaV(V − u), best efficiency 50%.
**Moving curved vane:** work per unit weight = (V_{w1} ± V_{w2})u/g; η = 2(V_{w1} ± V_{w2})u/V_{1}^{2}.
**Pelton:** V_{1} = C_{v}√(2gH), u = K_{u}√(2gH), best at u = V_{1}/2, η_{max} = (1 + cos φ)/2, Z = 15 + D/(2d).
**Francis:** work = ρQV_{w1}u_{1}, η_{h} = V_{w1}u_{1}/(gH), K_{f} = 0.15 to 0.30, K_{u} = 0.6 to 0.9.
**Pump:** work per unit weight = V_{w2}u_{2}/g, η_{man} = gH_{m}/(V_{w2}u_{2}), η_{o} = ρgQH_{m}/SP.
**Multi-stage:** series adds the head, parallel adds the discharge. **N_{s}** = N√P/H^{5/4}.
:::

# 5.11 Important Exam Questions

:::panel
1. State the momentum equation. Derive the force on a pipe bend.
2. Derive the force of a jet on a stationary vertical, inclined and curved plate.
3. Derive the force and the work done on a single moving plate and on a series of flat plates. Show that the maximum efficiency is 50%.
4. Derive the work done by a jet on a moving curved vane with velocity triangles.
5. Classify hydraulic turbines. Define gross head, net head and the efficiencies.
6. Explain the Pelton wheel with a neat diagram.
7. Derive the work done and the maximum hydraulic efficiency of a Pelton wheel.
8. State the working proportions of a Pelton wheel. Solve a design problem.
9. Explain the Francis turbine with a neat diagram and its velocity triangles.
10. State the working proportions of a Francis turbine. Solve a problem.
11. Explain the parts and the working of a centrifugal pump. What is priming?
12. Derive the work done by a centrifugal pump. Define the manometric, mechanical and overall efficiencies.
13. Derive the minimum starting speed of a centrifugal pump.
14. What is a multi-stage pump? Explain pumps in series and in parallel.
:::
