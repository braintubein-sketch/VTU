---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 4
title: Magnetic Forces and Magnetic Materials
syllabus: Magnetic forces: force on a moving charge, differential current elements, force between differential current elements, numerical problems. Magnetic materials: magnetisation and permeability, magnetic boundary conditions, the magnetic circuit, problems. (Text: W. H. Hayt and J. A. Buck, Engineering Electromagnetics)
---

# 4.1 Force on a Moving Charge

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

### Example 1: Lorentz force

**Question.** A charge of 20 nC moves with **v** = (3 **a**_{x} + 4 **a**_{y}) × 10⁶ m/s in the fields **B** = 2 **a**_{z} mT and **E** = 3 **a**_{z} kV/m. Find the force.

**Solution.**

**v** × **B** = (3**a**_{x} + 4**a**_{y}) × 10⁶ × 2 × 10^{−3} **a**_{z}

With **a**_{x} × **a**_{z} = −**a**_{y} and **a**_{y} × **a**_{z} = **a**_{x}:

**v** × **B** = 8000**a**_{x} − 6000**a**_{y} V/m

**E** + **v** × **B** = 8000**a**_{x} − 6000**a**_{y} + 3000**a**_{z} V/m

**F** = 20 × 10^{−9} × (8000**a**_{x} − 6000**a**_{y} + 3000**a**_{z})

**F = 160a_{x} − 120a_{y} + 60a_{z} μN**, magnitude **208.8 μN**

## 4.1.1 Circular motion in a magnetic field

A particle of mass m and charge Q moves at right angles to a uniform **B**. The magnetic force is always normal to its velocity, so it is the centripetal force:

QvB = mv²/r, which gives **r = mv/(QB)**

The time for one turn is T = 2πr/v = 2πm/(QB), so the frequency is **f = QB/(2πm)**. It does not depend on the speed. This is used in the cyclotron.

**Velocity selector:** if **E** and **B** are at right angles and both normal to **v**, the forces cancel when QE = QvB. Only particles with **v = E/B** go straight.

:::note Example 2 (Electron in a magnetic field)
**Question.** An electron enters a field of 2 mT at right angles with a speed of 10⁷ m/s. Find the radius of its path and its frequency. What electric field would let it go straight?

**Solution.** r = mv/(QB) = 9.109 × 10^{−31} × 10⁷/(1.602 × 10^{−19} × 0.002) = **2.84 cm**

f = QB/(2πm) = 1.602 × 10^{−19} × 0.002/(2π × 9.109 × 10^{−31}) = **56.0 MHz**

E = vB = 10⁷ × 0.002 = **20 kV/m**
:::

# 4.2 Force on a Differential Current Element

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

### Example 3: Force on a straight conductor

**Question.** A conductor 2 m long carries 5 A along **a**_{z} in the field **B** = 0.2 **a**_{x} + 0.3 **a**_{y} T. Find the force on it.

**Solution.**

**L** = 2**a**_{z} m, I = 5 A

**F** = 5 × 2**a**_{z} × (0.2**a**_{x} + 0.3**a**_{y})

**a**_{z} × **a**_{x} = **a**_{y} and **a**_{z} × **a**_{y} = −**a**_{x}

**F = −3a_{x} + 2a_{y} N**

Magnitude = √(9 + 4) = **3.61 N**

**Check:** B = √(0.04 + 0.09) = 0.3606 T and θ = 90°, so F = BIL = 0.3606 × 5 × 2 = 3.61 N.

## 4.2.1 Hall effect

:::fig Hall effect in a thin strip
type: draw
size: 460 110
poly 110 31.6 300 31.6 340 59.6 150 59.6 thin fill=blue
poly 110 23.6 300 23.6 300 31.6 110 31.6 thin fill=cream
poly 300 23.6 340 51.6 340 59.6 300 31.6 thin fill=grey
arrow 70 43.6 126 43.6 navy
text 66 41 "I" right bold size=7.6
arrow 324 43.6 372 43.6 navy
arrow 190 93.6 190 55.6 red
arrow 230 93.6 230 55.6 red
arrow 270 93.6 270 55.6 red
text 230 98 "B (downwards)" center bold size=7.4
text 178 52 "edge 1" center size=6.8
text 160 33.5 "edge 2" center size=6.8
dim 100 23.6 100 31.6 "t"
text 230 7 "V_{H} is measured between edge 1 and edge 2, across the width w" center size=7.2
:::

A thin strip carries a current I, with a field **B** normal to its flat face. The magnetic force pushes the moving charges to one edge. They collect there and set up an electric field across the strip, until its force balances the magnetic force: QE_{H} = QvB. The voltage across the width w is

V_{H} = E_{H}w = vBw

The current is I = nQvwt, where n is the number of carriers per m³ and t is the thickness. So

**V_{H} = BI/(nQt)**

- The sign of V_{H} shows whether the carriers are electrons or holes.
- With a known strip, V_{H} measures B. This is the Hall sensor used in phones, motors and current clamps.

:::note Example 4 (Hall voltage)
**Question.** A semiconductor strip 0.2 mm thick has 5 × 10²¹ carriers per m³. It carries 20 mA in a field of 0.5 T. Find the Hall voltage.

**Solution.** V_{H} = 0.5 × 0.02/(5 × 10²¹ × 1.602 × 10^{−19} × 0.2 × 10^{−3}) = **62.4 mV**
:::

## 4.2.2 Torque on a current loop

:::fig Torque on a loop (seen from one end)
type: draw
size: 460 119
arrow 70 25 390 25 thin
arrow 70 93 390 93 thin
text 398 90.4 "B" left bold size=7.6
line 190 35 262 83 navy thick
circle 262 83 5 fill=pink
dot 262 83
circle 190 35 5 fill=pink
line 187 32 193 38 thin
line 187 38 193 32 thin
arrow 262 89 262 113 red
text 268 104.4 "F = BIl" left bold size=7.6
arrow 190 29 190 7 red
text 184 10.4 "F = BIl" right bold size=7.6
line 226 59 300 59 hidden
arrow 226 59 252 20 blue
text 256 14.4 "normal of the loop" left size=7.2
text 306 56.4 "θ is measured from B to the normal" left size=7
text 244 62.4 "w" center bold size=7.6
:::

A rectangular loop of sides l and w carries a current I in a uniform field B. The normal of the loop makes the angle θ with **B**. The two sides of length l have equal and opposite forces F = BIl. They are not in one line, so they form a couple with the arm w sin θ:

T = BIl × w sin θ = BIS sin θ, where S = lw is the area

For N turns **T = NBIS sin θ**. In vector form **T = m × B**, where **m** = NI**S** is the **magnetic dipole moment**. The torque is greatest when the plane of the loop is along the field, and zero when it is normal to the field.

:::note Example 5 (Torque on a coil)
**Question.** A coil of 100 turns, 4 cm × 5 cm, carries 2 A in a field of 0.3 T. Find its magnetic moment and the greatest torque.

**Solution.** S = 0.04 × 0.05 = 0.002 m², so m = NIS = 100 × 2 × 0.002 = **0.4 A·m²**

T_{max} = mB = 0.4 × 0.3 = **0.12 N·m**
:::

# 4.3 Force between Differential Current Elements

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

### Example 6: Force between two conductors

**Question.** Two long parallel conductors carry 50 A and 30 A in opposite directions, 20 cm apart in air. Find the force per metre.

**Solution.**

F/L = 4π × 10^{−7} × 50 × 30/(2π × 0.20) = 2 × 10^{−7} × 1500/0.20

**F/L = 1.5 mN per metre**, and it is a **repulsion** because the currents are opposite.

**Practical importance:** short-circuit currents in bus bars can be thousands of amperes. The force grows with the product of the currents, so the bus bars must be firmly supported.

:::note Example 7 (Force on a loop near a long wire)
**Question.** A long wire carries 20 A. A rectangular loop with 5 A lies in the same plane. Its sides parallel to the wire are 30 cm long, at 5 cm and 15 cm from the wire. The current in the near side has the same direction as the wire. Find the net force.

**Solution.** The near side is attracted and the far side, with the opposite current, is repelled:

F = (μ_{0}I_{1}I_{2}L/2π)(1/ρ_{1} − 1/ρ_{2}) = 2 × 10^{−7} × 20 × 5 × 0.3 × (1/0.05 − 1/0.15)

= 6 × 10^{−6} × 13.33 = **80 μN**, towards the wire. The forces on the other two sides cancel.
:::

# 4.4 Magnetisation and Permeability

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

### Example 8: Magnetisation

**Question.** A material with μ_{r} = 50 has B = 0.05 T. Find H, the susceptibility and the magnetisation.

**Solution.**

H = B/(μ_{0}μ_{r}) = 0.05/(4π × 10^{−7} × 50) = **795.8 A/m**

χ_{m} = μ_{r} − 1 = **49**

M = χ_{m}H = 49 × 795.8 = **39.0 kA/m**

:::note Example 9 (Permeability from B and M)
**Question.** In a material B = 0.3 T and M = 2 × 10⁵ A/m. Find H, χ_{m} and μ_{r}.

**Solution.** H = B/μ_{0} − M = 238 732 − 200 000 = **38 732 A/m**

χ_{m} = M/H = **5.16** and μ_{r} = 1 + χ_{m} = **6.16**
:::

## 4.4.1 Hysteresis in ferromagnetic materials

:::fig Hysteresis loop and magnetisation curve
type: draw
size: 460 129
arrow 110 63 352 63 thin
text 358 60.4 "H" left bold size=7.6
arrow 230 7 230 123 thin
text 236 116.4 "B" left bold size=7.6
pline 140.9 19 144.5 19 148.0 19 151.6 19 155.2 19.1 158.7 19.1 162.3 19.1 165.8 19.1 169.4 19.2 173.0 19.2 176.5 19.3 180.1 19.4 183.7 19.5 187.2 19.6 190.8 19.8 194.4 20.1 197.9 20.4 201.5 20.8 205.1 21.3 208.6 21.9 212.2 22.7 215.7 23.8 219.3 25.1 222.9 26.7 226.4 28.7 230.0 31.2 233.6 34.2 237.1 37.8 240.7 41.9 244.3 46.5 247.8 51.6 251.4 57.1 254.9 62.8 258.5 68.5 262.1 74 265.6 79.1 269.2 83.8 272.8 88 276.3 91.5 279.9 94.6 283.5 97.1 287.0 99.1 290.6 100.8 294.2 102.1 297.7 103.2 301.3 104 304.8 104.7 308.4 105.2 312.0 105.6 315.5 105.9 319.1 106.2 navy thick
pline 319.1 107 315.5 107 312.0 107 308.4 107 304.8 106.9 301.3 106.9 297.7 106.9 294.2 106.9 290.6 106.8 287.0 106.8 283.5 106.7 279.9 106.6 276.3 106.5 272.8 106.4 269.2 106.2 265.6 105.9 262.1 105.6 258.5 105.2 254.9 104.7 251.4 104.1 247.8 103.3 244.3 102.2 240.7 100.9 237.1 99.3 233.6 97.3 230.0 94.8 226.4 91.8 222.9 88.2 219.3 84.1 215.7 79.5 212.2 74.4 208.6 68.9 205.1 63.2 201.5 57.5 197.9 52 194.4 46.9 190.8 42.2 187.2 38 183.7 34.5 180.1 31.4 176.5 28.9 173.0 26.9 169.4 25.2 165.8 23.9 162.3 22.8 158.7 22 155.2 21.3 151.6 20.8 148.0 20.4 144.5 20.1 140.9 19.8 navy thick
pline 230.0 63 232.2 65.6 234.4 68.2 236.7 70.7 238.9 73.2 241.1 75.6 243.3 77.9 245.6 80.2 247.8 82.3 250.0 84.4 252.2 86.3 254.5 88.1 256.7 89.8 258.9 91.4 261.1 92.8 263.4 94.2 265.6 95.4 267.8 96.5 270.0 97.6 272.3 98.5 274.5 99.4 276.7 100.1 278.9 100.8 281.2 101.5 283.4 102.1 285.6 102.6 287.8 103 290.1 103.5 292.3 103.8 294.5 104.2 296.7 104.5 299.0 104.7 301.2 105 303.4 105.2 305.6 105.4 307.8 105.6 310.1 105.7 312.3 105.9 314.5 106 316.7 106.1 319.0 106.2 hidden
dot 230 94.8
text 224 97.4 "B_{r}" right bold size=7.6
dot 204.9 63
text 200 67.4 "−H_{c}" right bold size=7.6
text 322 108.4 "saturation" left size=7.2
text 300 82.4 "dashed: first magnetisation" left size=7
:::

A ferromagnetic material has small regions called **domains**. In each one all the dipoles point in the same direction. When H is increased from zero, the domains along the field grow and then turn, and B rises along the magnetisation curve to **saturation**.

When H is reduced to zero, B does not return to zero. The value left is the **remanence B_{r}**. A reverse field, the **coercive force H_{c}**, is needed to make B zero. For a full cycle of H the B–H curve is a closed loop. This lag of B behind H is **hysteresis**, and the area of the loop is the energy lost per m³ in each cycle.

| Soft magnetic material | Hard magnetic material |
|---|---|
| Narrow loop, small H_{c} | Wide loop, large H_{c} |
| Small hysteresis loss | Large loss, keeps its magnetism |
| Silicon steel, soft ferrite | Alnico, neodymium magnets |
| Transformers, motors, relays | Permanent magnets, loudspeakers |

# 4.5 Magnetic Boundary Conditions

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

### Example 10: Problem on Boundary Conditions

**Question.** The plane z = 0 separates medium 1 (z < 0, μ_{r1} = 2) from medium 2 (z > 0, μ_{r2} = 5). There is no surface current. If B_{1} = 4 **a**_{x} + 6 **a**_{y} + 10 **a**_{z} mT, find B_{2}, H_{1}, H_{2} and the angles made with the normal.

**Solution.**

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

:::note Example 11 (Flux leaving iron)
**Question.** In iron with μ_{r} = 500 the flux makes 85° with the normal at the surface. Find its angle in air.

**Solution.** tan θ_{2} = tan θ_{1} × μ_{r2}/μ_{r1} = 11.43 × 1/500 = 0.0229, so **θ_{2} = 1.31°**. The flux leaves the iron almost at right angles to the surface.
:::

# 4.6 Magnetic Circuit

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

### Example 12: Ring with an air gap

**Question.** An iron ring has a mean length of 50 cm including an air gap of 1 mm, an area of 4 cm², μ_{r} = 1000 and 500 turns. Find the current needed for a flux of 0.4 mWb.

**Solution.**

Area S = 4 × 10^{−4} m²; iron length = 0.499 m; gap = 0.001 m

Reluctance of iron ℛ_{i} = 0.499/(4π × 10^{−7} × 1000 × 4 × 10^{−4}) = 0.993 × 10⁶ A·t/Wb

Reluctance of the gap ℛ_{g} = 0.001/(4π × 10^{−7} × 4 × 10^{−4}) = 1.989 × 10⁶ A·t/Wb

Total ℛ = 2.982 × 10⁶ A·t/Wb

NI = Φℛ = 0.4 × 10^{−3} × 2.982 × 10⁶ = 1192.9 A·t

**I = 1192.9/500 = 2.39 A**

Flux density B = Φ/S = 0.4 × 10^{−3}/(4 × 10^{−4}) = **1 T**. The 1 mm gap needs two-thirds of the ampere-turns.

## 4.6.1 Core with parallel paths

:::fig Three-limb core and the magnetic circuit
type: draw
size: 460 128.4
poly 60 7 250 7 250 111 60 111 thin fill=grey
poly 80 27 134 27 134 91 80 91 thin fill=white
poly 176 27 230 27 230 91 176 91 thin fill=white
line 131 37 179 42 red
line 131 44 179 49 red
line 131 51 179 56 red
line 131 58 179 63 red
line 131 65 179 70 red
line 131 72 179 77 red
text 108 56.4 "N, I" center bold size=7.4
arrow 155 33 155 87 navy
text 163 90.4 "Φ" left bold size=7.6
arrow 140 101 80 101 navy
arrow 170 101 230 101 navy
text 110 116.4 "Φ/2" center bold size=7.4
text 200 116.4 "Φ/2" center bold size=7.4
pline 310.0 17 310.0 97 420.0 97 420.0 17 310.0 17 navy
line 365 17 365 97 navy
circle 365 37 10 thin fill=white
text 365 34.4 "NI" center bold size=6.8
poly 358 61 372 61 372 85 358 85 thin fill=pink
text 376 70.4 "ℛ_{c}" left bold size=7.4
poly 303 43 317 43 317 71 303 71 thin fill=cream
text 299 54.4 "ℛ_{o}" right bold size=7.4
poly 413 43 427 43 427 71 413 71 thin fill=cream
text 431 54.4 "ℛ_{o}" left bold size=7.4
:::

In a core with three limbs the coil is usually on the centre limb. The flux divides between the two outer limbs, as current divides between two parallel resistors. The ampere-turns are found by going round **one** closed path: the centre limb and one outer limb.

NI = (Hl)_{centre} + (Hl)_{one outer limb}

:::note Example 13 (Three-limb core)
**Question.** The centre limb is 15 cm long with an area of 8 cm². Each outer path is 40 cm long with an area of 4 cm². μ_{r} = 2000 and N = 400. Find the current for a flux of 0.8 mWb in the centre limb, without a gap and with a 1 mm gap in the centre limb.

**Solution.** B in the centre = 0.8 × 10^{−3}/(8 × 10^{−4}) = 1 T. Each outer limb has 0.4 mWb, so B = 1 T there too.

H = B/(μ_{0}μ_{r}) = 1/(4π × 10^{−7} × 2000) = 397.9 A/m in all the parts

NI = 397.9 × (0.15 + 0.40) = 218.8 A·t, so **I = 0.547 A**

The gap needs B l_{g}/μ_{0} = 0.001/(4π × 10^{−7}) = 795.8 A·t more. NI = 1014.6 A·t and **I = 2.54 A**

A gap of only 1 mm makes the current more than four times larger.
:::

:::note Common mistakes in this module
- Changing the order in **v** × **B**. **B** × **v** gives the opposite direction.
- Forgetting the sign of the charge. An electron moves the other way from a positive charge.
- Multiplying the tangential B by the wrong ratio. B_{t2} = (μ_{2}/μ_{1})B_{t1}, but H_{t} stays the same.
- Taking 1 cm² as 10^{−2} m². It is 10^{−4} m².
- Using the total length for the iron when there is an air gap. The gap has its own reluctance.
:::

# 4.7 Practice (with answers)

:::panel
1. A charge of 5 μC moves at 10⁵ m/s normal to B = 0.4 T. Find the force. **Answer:** 0.2 N
2. A 50 cm conductor carries 8 A at 30° to a field of 0.5 T. Find the force. **Answer:** 1 N
3. Two long wires 10 cm apart carry 100 A each. Find the force per metre. **Answer:** 20 mN
4. A material has χ_{m} = 199. Find μ_{r} and B for H = 100 A/m. **Answer:** 200, 25.1 mT
5. Medium 1 has μ_{r1} = 4 and B_{t1} = 2 mT. Find B_{t2} if μ_{r2} = 10 and K = 0. **Answer:** 5 mT
6. Find the reluctance of an air gap of 2 mm and 5 cm². **Answer:** 3.18 × 10⁶ A·t/Wb
7. A core with ℛ = 5 × 10⁵ A·t/Wb needs 1 mWb. Find NI. **Answer:** 500 A·t
:::

# Quick Revision

:::panel
- Lorentz force: **F** = Q(**E** + **v** × **B**). The magnetic force does no work.
- Path of a charge in B: r = mv/(QB), f = QB/(2πm).
- Conductor: **F** = I**L** × **B**. Loop: **T** = **m** × **B**, m = NIS.
- Parallel conductors: F/L = μ_{0}I_{1}I_{2}/(2πd); same direction attracts.
- **B** = μ_{0}(**H** + **M**), **M** = χ_{m}**H**, μ_{r} = 1 + χ_{m}.
- Boundary: B_{N} is continuous; H_{t} is continuous when K = 0; tan θ_{1}/tan θ_{2} = μ_{1}/μ_{2}.
- Magnetic circuit: NI = Φℛ, ℛ = l/(μS).
:::

# 4.8 Important Exam Questions

:::panel
1. Derive the Lorentz force equation and explain the difference between electric and magnetic force.
2. Derive the expression for the force on a differential current element.
3. Derive the force between two differential current elements. Obtain the force per metre between two long parallel conductors.
4. Explain magnetisation and derive **B** = μ_{0}μ_{r}**H**.
5. Derive the magnetic boundary conditions between two media.
6. Explain the magnetic circuit and compare it with the electric circuit.
7. Find the current needed to set up a given flux in a core with an air gap.
:::
