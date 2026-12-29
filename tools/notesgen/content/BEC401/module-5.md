---
code: BEC401
subject: Electromagnetics Theory
scheme: VTU 2022 Scheme
module: 5
title: Faraday's Law, Maxwell's Equations and Uniform Plane Wave
syllabus: Faraday's law of electromagnetic induction, integral form and point form, numerical problems. Inconsistency of Ampere's law with the continuity equation, displacement current, conduction current, derivation of Maxwell's equations in point form and integral form, Maxwell's equations for different media. Uniform plane wave: wave propagation in free space, derivation of plane wave equations from Maxwell's equations, Poynting's theorem and wave power, skin effect or depth of penetration, numerical problems. (Text: W. H. Hayt and J. A. Buck, Engineering Electromagnetics)
---

# 5.1 Faraday's Law of Electromagnetic Induction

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

### Example 1: Transformer emf

**Question.** A 100-turn coil of area 200 cm² is normal to B = 0.1 sin 100πt T. Find the induced emf.

**Solution.**

Φ = BS = 0.1 × 0.02 sin 100πt = 0.002 sin 100πt Wb

emf = −N dΦ/dt = −100 × 0.002 × 100π cos 100πt

**emf = −62.8 cos 100πt V** (peak 62.8 V)

:::note Example 2 (Bar sliding on rails)
**Question.** A bar slides at 5 m/s on two rails 20 cm apart in a steady field of 0.3 T normal to the rails. The circuit has a resistance of 0.5 Ω. Find the emf, the current, the force needed and the power.

**Solution.** emf = Blv = 0.3 × 0.2 × 5 = **0.3 V** and I = 0.3/0.5 = **0.6 A**

Force needed: F = BIl = 0.3 × 0.6 × 0.2 = **0.036 N**, against the motion

Mechanical power Fv = 0.036 × 5 = **0.18 W**, which is equal to the heat I²R = 0.36 × 0.5 = 0.18 W. Energy is conserved.
:::

:::note Example 3 (Rotating coil)
**Question.** A coil of 50 turns and area 100 cm² rotates at 1500 rpm in a field of 0.5 T. Find the emf.

**Solution.** ω = 2π × 1500/60 = 157.1 rad/s. The flux is Φ = BS cos ωt, so

emf = −N dΦ/dt = NBSω sin ωt = 50 × 0.5 × 0.01 × 157.1 sin ωt = **39.3 sin 157.1t V**. This is the principle of the AC generator.
:::

# 5.2 Displacement Current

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

### Example 4: Displacement current in a capacitor

**Question.** A capacitor with plates of 20 cm², 2 mm apart and ε_{r} = 5 has v = 100 sin 10⁴t V across it. Find the displacement current.

**Solution.**

E = v/d and D = εv/d, so I_{d} = (εS/d) dv/dt

εS/d = 8.854 × 10^{−12} × 5 × 20 × 10^{−4}/(2 × 10^{−3}) = 44.27 pF

dv/dt = 100 × 10⁴ cos 10⁴t = 10⁶ cos 10⁴t V/s

**I_{d} = 44.3 cos 10⁴t μA**

:::note Example 5 (Conduction and displacement current)
**Question.** Wet soil has σ = 0.01 S/m and ε_{r} = 10. At what frequency are the two current densities equal? What is it at 1 kHz and at 1 GHz?

**Solution.** The two are equal when σ = ωε: f = σ/(2πε) = 0.01/(2π × 10 × 8.854 × 10^{−12}) = **18.0 MHz**

At 1 kHz σ/(ωε) = 18 000, so the soil behaves as a conductor. At 1 GHz it is 0.018, so it behaves as a dielectric. The same material can be either one; it depends on the frequency.
:::

# 5.3 Maxwell's Equations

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

## 5.3.1 Derivation of each equation

| Equation | Start from | Step that gives the point form |
|---|---|---|
| ∇·**D** = ρ_{v} | Gauss's law ∮**D**·d**S** = ∫ρ_{v} dv | Divergence theorem on the left side |
| ∇·**B** = 0 | No single magnetic pole: ∮**B**·d**S** = 0 | Divergence theorem |
| ∇×**E** = −∂**B**/∂t | Faraday's law ∮**E**·d**L** = −dΦ/dt | Stokes' theorem on the left side |
| ∇×**H** = **J** + ∂**D**/∂t | Ampere's law with displacement current | Stokes' theorem on the left side |

In each case the two integrals are equal for **any** surface or volume, so the quantities inside them must be equal.

## 5.3.2 Maxwell's equations for different media

| Case | Condition | Faraday | Ampere | Gauss (electric) | Gauss (magnetic) |
|---|---|---|---|---|---|
| Static fields | ∂/∂t = 0 | ∇×**E** = 0 | ∇×**H** = **J** | ∇·**D** = ρ_{v} | ∇·**B** = 0 |
| Free space | ρ_{v} = 0, **J** = 0 | ∇×**E** = −∂**B**/∂t | ∇×**H** = ∂**D**/∂t | ∇·**D** = 0 | ∇·**B** = 0 |
| Good conductor | ρ_{v} = 0, J much larger than ∂D/∂t | ∇×**E** = −∂**B**/∂t | ∇×**H** = **J** | ∇·**D** = 0 | ∇·**B** = 0 |
| Time-harmonic (e^{jωt}) | ∂/∂t = jω | ∇×**E** = −jωμ**H** | ∇×**H** = (σ + jωε)**E** | ∇·**D** = ρ_{v} | ∇·**B** = 0 |

**Example:** in sea water σ = 4 S/m and ε_{r} = 81. At 1 MHz σ/(ωε) = 4/(2π × 10⁶ × 81 × 8.854 × 10^{−12}) = 888, so it behaves as a good conductor. The two currents are equal at 888 MHz.

:::note Example 6 (Finding H from E)
**Question.** In free space **E** = 20 cos(ωt − βz) **a**_{x} V/m. Use Maxwell's equations to find **H** and the displacement current density.

**Solution.** ∇×**E** = (∂E_{x}/∂z)**a**_{y} = 20β sin(ωt − βz) **a**_{y} = −μ_{0} ∂**H**/∂t

Integrate with time: H_{y} = (20β/ωμ_{0}) cos(ωt − βz). Since β/(ωμ_{0}) = √(ε_{0}/μ_{0}) = 1/377,

**H = 0.0531 cos(ωt − βz) a_{y} A/m**

**J**_{d} = ε_{0} ∂**E**/∂t = **−20ωε_{0} sin(ωt − βz) a_{x} A/m²**
:::

# 5.4 Uniform Plane Wave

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

### Example 7: Problem on a Plane Wave

**Question.** A uniform plane wave in free space has E = 50 cos(10⁸t − βz) **a**_{x} V/m. Find the frequency, phase constant, wavelength, velocity, intrinsic impedance, H and the average power density. What changes in a lossless medium with ε_{r} = 4?

**Solution.**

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

## 5.4.1 Wave in a lossy medium

When the medium has a conductivity σ, the wave loses energy as it travels. The propagation constant is

γ = α + jβ = √[jωμ(σ + jωε)]

:::fig Electric field of a wave in a lossy medium
type: draw
size: 460 119
arrow 90 57 392 57 thin
text 398 54.4 "z" left size=7.6
arrow 90 7 90 113 thin
text 82 106.4 "E_{x}" right bold size=7.6
pline 90.0 103 92.4 101.1 94.8 97.4 97.2 92.1 99.6 85.5 102.0 77.9 104.4 69.7 106.8 61.2 109.2 52.9 111.6 45 114.0 38 116.4 32.1 118.8 27.4 121.2 24.2 123.6 22.6 126.0 22.5 128.4 23.9 130.8 26.7 133.2 30.6 135.6 35.6 138.0 41.3 140.4 47.5 142.8 53.8 145.2 60.1 147.6 66 150.0 71.2 152.4 75.7 154.8 79.2 157.2 81.6 159.6 82.8 162.0 82.9 164.4 81.8 166.8 79.8 169.2 76.8 171.6 73 174.0 68.8 176.4 64.1 178.8 59.4 181.2 54.7 183.6 50.3 186.0 46.3 188.4 43 190.8 40.4 193.2 38.6 195.6 37.6 198.0 37.6 200.4 38.4 202.8 39.9 205.2 42.2 207.6 45 210.0 48.2 212.4 51.7 214.8 55.2 217.2 58.7 219.6 62 222.0 65 224.4 67.5 226.8 69.5 229.2 70.8 231.6 71.5 234.0 71.6 236.4 71 238.8 69.8 241.2 68.1 243.6 66 246.0 63.6 248.4 61 250.8 58.3 253.2 55.7 255.6 53.2 258.0 51 260.4 49.1 262.8 47.6 265.2 46.6 267.6 46.1 270.0 46.1 272.4 46.5 274.8 47.4 277.2 48.7 279.6 50.2 282.0 52 284.4 54 286.8 56 289.2 58 291.6 59.8 294.0 61.5 296.4 62.9 298.8 64 301.2 64.8 303.6 65.2 306.0 65.2 308.4 64.9 310.8 64.2 313.2 63.3 315.6 62.1 318.0 60.7 320.4 59.3 322.8 57.7 325.2 56.3 327.6 54.9 330.0 53.6 332.4 52.6 334.8 51.7 337.2 51.2 339.6 50.9 342.0 50.9 344.4 51.1 346.8 51.6 349.2 52.3 351.6 53.2 354.0 54.2 356.4 55.3 358.8 56.4 361.2 57.6 363.6 58.6 366.0 59.5 368.4 60.3 370.8 61 373.2 61.4 375.6 61.6 378.0 61.6 navy thick
pline 90.0 103 92.4 102.1 94.8 101.3 97.2 100.4 99.6 99.6 102.0 98.8 104.4 98 106.8 97.2 109.2 96.5 111.6 95.7 114.0 95 116.4 94.3 118.8 93.5 121.2 92.9 123.6 92.2 126.0 91.5 128.4 90.9 130.8 90.2 133.2 89.6 135.6 89 138.0 88.4 140.4 87.8 142.8 87.2 145.2 86.6 147.6 86 150.0 85.5 152.4 84.9 154.8 84.4 157.2 83.9 159.6 83.4 162.0 82.9 164.4 82.4 166.8 81.9 169.2 81.4 171.6 81 174.0 80.5 176.4 80.1 178.8 79.6 181.2 79.2 183.6 78.8 186.0 78.4 188.4 78 190.8 77.6 193.2 77.2 195.6 76.8 198.0 76.4 200.4 76 202.8 75.7 205.2 75.3 207.6 75 210.0 74.6 212.4 74.3 214.8 74 217.2 73.7 219.6 73.3 222.0 73 224.4 72.7 226.8 72.4 229.2 72.1 231.6 71.8 234.0 71.6 236.4 71.3 238.8 71 241.2 70.8 243.6 70.5 246.0 70.2 248.4 70 250.8 69.7 253.2 69.5 255.6 69.3 258.0 69 260.4 68.8 262.8 68.6 265.2 68.4 267.6 68.1 270.0 67.9 272.4 67.7 274.8 67.5 277.2 67.3 279.6 67.1 282.0 66.9 284.4 66.7 286.8 66.6 289.2 66.4 291.6 66.2 294.0 66 296.4 65.8 298.8 65.7 301.2 65.5 303.6 65.4 306.0 65.2 308.4 65 310.8 64.9 313.2 64.7 315.6 64.6 318.0 64.4 320.4 64.3 322.8 64.2 325.2 64 327.6 63.9 330.0 63.8 332.4 63.6 334.8 63.5 337.2 63.4 339.6 63.3 342.0 63.1 344.4 63 346.8 62.9 349.2 62.8 351.6 62.7 354.0 62.6 356.4 62.5 358.8 62.4 361.2 62.3 363.6 62.2 366.0 62.1 368.4 62 370.8 61.9 373.2 61.8 375.6 61.7 378.0 61.6 hidden
pline 90.0 11 92.4 11.9 94.8 12.7 97.2 13.6 99.6 14.4 102.0 15.2 104.4 16 106.8 16.8 109.2 17.5 111.6 18.3 114.0 19 116.4 19.7 118.8 20.5 121.2 21.1 123.6 21.8 126.0 22.5 128.4 23.1 130.8 23.8 133.2 24.4 135.6 25 138.0 25.6 140.4 26.2 142.8 26.8 145.2 27.4 147.6 28 150.0 28.5 152.4 29.1 154.8 29.6 157.2 30.1 159.6 30.6 162.0 31.1 164.4 31.6 166.8 32.1 169.2 32.6 171.6 33 174.0 33.5 176.4 33.9 178.8 34.4 181.2 34.8 183.6 35.2 186.0 35.6 188.4 36 190.8 36.4 193.2 36.8 195.6 37.2 198.0 37.6 200.4 38 202.8 38.3 205.2 38.7 207.6 39 210.0 39.4 212.4 39.7 214.8 40 217.2 40.3 219.6 40.7 222.0 41 224.4 41.3 226.8 41.6 229.2 41.9 231.6 42.2 234.0 42.4 236.4 42.7 238.8 43 241.2 43.2 243.6 43.5 246.0 43.8 248.4 44 250.8 44.3 253.2 44.5 255.6 44.7 258.0 45 260.4 45.2 262.8 45.4 265.2 45.6 267.6 45.9 270.0 46.1 272.4 46.3 274.8 46.5 277.2 46.7 279.6 46.9 282.0 47.1 284.4 47.3 286.8 47.4 289.2 47.6 291.6 47.8 294.0 48 296.4 48.2 298.8 48.3 301.2 48.5 303.6 48.6 306.0 48.8 308.4 49 310.8 49.1 313.2 49.3 315.6 49.4 318.0 49.6 320.4 49.7 322.8 49.8 325.2 50 327.6 50.1 330.0 50.2 332.4 50.4 334.8 50.5 337.2 50.6 339.6 50.7 342.0 50.9 344.4 51 346.8 51.1 349.2 51.2 351.6 51.3 354.0 51.4 356.4 51.5 358.8 51.6 361.2 51.7 363.6 51.8 366.0 51.9 368.4 52 370.8 52.1 373.2 52.2 375.6 52.3 378.0 52.4 hidden
text 150 92.4 "envelope E_{0}e^{−αz}" left size=7.4
dim 162 13 234 13 "λ = 2π/β"
:::

**E_{x} = E_{0}e^{−αz} cos(ωt − βz)**

- **α (attenuation constant, Np/m)** shows how fast the wave becomes weak. 1 Np = 8.686 dB.
- **β (phase constant, rad/m)** shows how fast its phase changes. v = ω/β and λ = 2π/β.

Squaring γ and comparing the real and imaginary parts gives

**α = ω√(με/2) × [√(1 + (σ/ωε)²) − 1]^{1/2}**

**β = ω√(με/2) × [√(1 + (σ/ωε)²) + 1]^{1/2}**

The ratio **σ/(ωε) = tan θ** is the **loss tangent**.

| Quantity | Lossless dielectric (σ = 0) | Good dielectric (σ/ωε much less than 1) | Good conductor (σ/ωε much more than 1) |
|---|---|---|---|
| α | 0 | (σ/2)√(μ/ε) | √(πfμσ) |
| β | ω√(με) | about ω√(με) | √(πfμσ) |
| η | √(μ/ε) | about √(μ/ε) | (1 + j)√(πfμ/σ) |
| v | 1/√(με) | about 1/√(με) | ω/β |

:::note Example 8 (Wave in a lossy medium)
**Question.** A 100 MHz wave travels in a medium with ε_{r} = 4, μ_{r} = 1 and σ = 0.02 S/m. Find the loss tangent, α, β, the wavelength and the velocity. How much of the field is left after 1 m?

**Solution.** ω = 6.283 × 10⁸ rad/s, ωε = 6.283 × 10⁸ × 4 × 8.854 × 10^{−12} = 0.02225 S/m

Loss tangent = 0.02/0.02225 = **0.899**, and √(1 + 0.899²) = 1.3446

ω√(με/2) = 2.964 rad/m

α = 2.964 × √0.3446 = **1.74 Np/m** and β = 2.964 × √2.3446 = **4.54 rad/m**

λ = 2π/4.54 = **1.38 m** and v = ω/β = **1.38 × 10⁸ m/s**

After 1 m the field is e^{−1.74} = 0.176, so **17.6%** is left.
:::

# 5.5 Poynting's Theorem and Wave Power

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

:::note Example 9 (Power of a wave)
**Question.** At a point far from a transmitter in free space the peak electric field is 6 V/m. Find the average power density, and the power received by an antenna of effective area 0.5 m².

**Solution.** P_{av} = E_{0}²/(2η_{0}) = 36/(2 × 377) = **47.7 mW/m²**

Power = 47.7 × 0.5 = **23.9 mW**
:::

# 5.6 Skin Effect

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

### Example 10: Skin depth of copper

**Question.** Find the skin depth of copper (σ = 5.8 × 10⁷ S/m, μ = μ_{0}) at 50 Hz, 1 MHz and 10 GHz.

**Solution.**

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

:::note Example 11 (Sea water and a copper wire)
**Question.** (a) Sea water has σ = 4 S/m. Find the skin depth at 1 MHz and the depth where only 1% of the field is left. (b) Find the resistance per metre of a copper wire of 1 mm radius at DC and at 1 MHz.

**Solution.** (a) δ = 1/√(π × 10⁶ × 4π × 10^{−7} × 4) = **0.252 m**

e^{−z/δ} = 0.01 gives z = 4.605δ = **1.16 m**. So submarines use very low frequencies.

(b) DC: R = 1/(σπa²) = 1/(5.8 × 10⁷ × π × 10^{−6}) = **5.49 mΩ/m**

At 1 MHz the current flows in a layer of depth δ = 66.1 μm near the surface, with the area 2πaδ:

R = 1/(σ × 2πaδ) = 1/(5.8 × 10⁷ × 2π × 0.001 × 66.1 × 10^{−6}) = **41.5 mΩ/m**, about 7.6 times the DC value.
:::

:::note Common mistakes in this module
- Leaving out the minus sign in Faraday's law. It is Lenz's law.
- Forgetting the number of turns N in the emf of a coil.
- Taking peak values as average power. P_{av} = E_{0}²/(2η) already has the factor ½ for a peak value.
- Using 377 Ω in a dielectric. There η = 377√(μ_{r}/ε_{r}).
- Using δ = 1/√(πfμσ) for a poor conductor. First check that σ/(ωε) is much more than 1.
:::

# 5.7 Practice (with answers)

:::panel
1. A 200-turn coil has a flux of 5 mWb that falls to zero in 0.1 s. Find the average emf. **Answer:** 10 V
2. Find the displacement current density if D = 3 sin 10⁶t μC/m². **Answer:** 3 cos 10⁶t A/m²
3. A wave of 300 MHz travels in free space. Find λ and β. **Answer:** 1 m, 6.28 rad/m
4. Find η and v for a lossless medium with ε_{r} = 9. **Answer:** 125.7 Ω, 10⁸ m/s
5. Find the average power density in free space for E_{0} = 100 V/m. **Answer:** 13.3 W/m²
6. The skin depth is 66 μm at 1 MHz. Find it at 4 MHz. **Answer:** 33 μm
:::

# Quick Revision

:::panel
- Faraday: emf = −N dΦ/dt; point form ∇×**E** = −∂**B**/∂t; motional emf = Blv.
- Displacement current density: **J**_{d} = ∂**D**/∂t; the ratio J_{c}/J_{d} = σ/(ωε).
- Four Maxwell equations: ∇·**D** = ρ_{v}, ∇·**B** = 0, ∇×**E** = −∂**B**/∂t, ∇×**H** = **J** + ∂**D**/∂t.
- Free space: v = 1/√(μ_{0}ε_{0}) = 3 × 10⁸ m/s, η_{0} = 377 Ω, β = ω/c.
- **E**, **H** and the direction of travel are at right angles to each other.
- Poynting vector: **P** = **E** × **H**; P_{av} = E_{0}²/(2η).
- Skin depth: δ = 1/√(πfμσ).
:::

# 5.8 Important Exam Questions

:::panel
1. State Faraday's law and derive its integral and point forms.
2. Show that Ampere's circuital law is not consistent with the continuity equation. Explain displacement current.
3. Write Maxwell's equations in point form and integral form for time-varying fields.
4. Derive the wave equations for a uniform plane wave in free space.
5. State and prove Poynting's theorem.
6. Explain skin effect and derive the expression for the depth of penetration.
7. Find β, λ, η, v and **H** for a given plane wave.
:::
