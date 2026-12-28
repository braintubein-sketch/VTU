---
code: 1BPHYM102
subject: Physics of Materials
scheme: VTU 2025 Scheme
module: 5
title: Material Characterization and Instrumentation Techniques
syllabus: Materials properties: wave-particle dualism, Schrödinger equation, interpretation of wave function, particle in an infinite 1D potential well, quantum confinement in 0, 1, 2 and 3 dimensions (qualitative), density of states expressions and graphical representation, optical properties due to quantum confinement, blue shift, absorption, fluorescence, quantum tunnelling. Instrumentation techniques: X-ray diffractometer (XRD), Scherrer equation, atomic force microscope (AFM), X-ray photoelectron spectroscopy (XPS), scanning electron microscope (SEM), numerical problems.
---

# 5.1 Wave-Particle Dualism

Light shows **interference and diffraction** (wave) and also the **photoelectric and Compton effects** (particle). In 1924 **de Broglie** said that moving particles also have a wave: the **matter wave**.

:::panel
**λ = h/p = h/(mv) = h/√(2mE)**
Electron accelerated by V volts: **λ = 1.226/√V nm**
:::

- h = 6.626 × 10^{−34} J s. A large mass gives a very small wavelength, so a cricket ball shows no wave behaviour.
- Davisson and Germer (1927) proved it: electrons are diffracted by a nickel crystal like X-rays.
- **Use:** in an electron microscope the short wavelength of fast electrons shows details that light cannot show.

:::note Example 1 (electron wavelength)
Find the de Broglie wavelength of electrons that are accelerated by 100 V and by 10 kV. Compare with green light (550 nm).
100 V: λ = 1.226/10 = **0.123 nm**. 10 kV: λ = 1.226/100 = **0.0123 nm**.
The wavelength at 10 kV is about **45 000 times smaller** than that of green light.
:::

# 5.2 Schrödinger Wave Equation

The **wave function ψ** describes the matter wave. **Schrödinger's equation** (1926) tells how ψ depends on the place.

**Derivation (time-independent, one dimension)**

1. A wave that does not move is ψ = A sin(2πx/λ). Differentiate twice: d^{2}ψ/dx^{2} = −(4π^{2}/λ^{2})ψ.
2. Use de Broglie: 1/λ = p/h. So d^{2}ψ/dx^{2} = −(4π^{2}p^{2}/h^{2})ψ.
3. Total energy E = p^{2}/(2m) + V, so p^{2} = 2m(E − V).
4. Put this in:

:::panel
**d^{2}ψ/dx^{2} + (8π^{2}m/h^{2})(E − V)ψ = 0**
With ħ = h/2π: d^{2}ψ/dx^{2} + (2m/ħ^{2})(E − V)ψ = 0. In three dimensions d^{2}/dx^{2} is replaced by ∇^{2}.
:::

# 5.3 Interpretation of the Wave Function

ψ itself cannot be measured. **Max Born (1926):** the square of its magnitude gives the **probability density**.

:::panel
Probability to find the particle between x and x + dx: **|ψ|^{2} dx = ψ*ψ dx**
**Normalisation: ∫|ψ|^{2} dx = 1** (from −∞ to +∞): the particle is certainly somewhere
:::

**Conditions for an acceptable wave function:** 1. ψ is **finite** everywhere. 2. ψ is **single-valued**. 3. ψ and dψ/dx are **continuous**. 4. ψ can be **normalised** (it goes to zero at infinity).

# 5.4 Particle in an Infinite One-Dimensional Potential Well

A particle of mass m moves between x = 0 and x = L. Inside V = 0, outside V = ∞. It can never leave the well, so ψ = 0 at both walls.

:::fig Particle in an infinite potential well
type: draw
size: 460 139.6
poly 90.0 27.6 100.0 27.6 100.0 133.6 90.0 133.6 thin fill=grey
poly 190.0 27.6 200.0 27.6 200.0 133.6 190.0 133.6 thin fill=grey
line 100.0 27.6 190.0 27.6 thick
line 100.0 39.6 190.0 39.6 cons
pline 100.0 39.6 102.2 40.5 104.5 41.5 106.8 42.4 109.0 43.3 111.2 44.2 113.5 45 115.8 45.9 118.0 46.7 120.2 47.4 122.5 48.1 124.8 48.7 127.0 49.3 129.2 49.8 131.5 50.3 133.8 50.7 136.0 51 138.2 51.3 140.5 51.5 142.8 51.6 145.0 51.6 147.2 51.6 149.5 51.5 151.8 51.3 154.0 51 156.2 50.7 158.5 50.3 160.8 49.8 163.0 49.3 165.2 48.7 167.5 48.1 169.8 47.4 172.0 46.7 174.2 45.9 176.5 45 178.8 44.2 181.0 43.3 183.2 42.4 185.5 41.5 187.8 40.5 190.0 39.6 red
text 86.0 37 "n = 1" right size=7
line 100.0 67.6 190.0 67.6 cons
pline 100.0 67.6 102.2 69.5 104.5 71.3 106.8 73 109.0 74.7 111.2 76.1 113.5 77.3 115.8 78.3 118.0 79 120.2 79.5 122.5 79.6 124.8 79.5 127.0 79 129.2 78.3 131.5 77.3 133.8 76.1 136.0 74.7 138.2 73 140.5 71.3 142.8 69.5 145.0 67.6 147.2 65.7 149.5 63.9 151.8 62.2 154.0 60.5 156.2 59.1 158.5 57.9 160.8 56.9 163.0 56.2 165.2 55.7 167.5 55.6 169.8 55.7 172.0 56.2 174.2 56.9 176.5 57.9 178.8 59.1 181.0 60.5 183.2 62.2 185.5 63.9 187.8 65.7 190.0 67.6 blue
text 86.0 65 "n = 2" right size=7
line 100.0 101.6 190.0 101.6 cons
pline 100.0 101.6 102.2 104.4 104.5 107 106.8 109.4 109.0 111.3 111.2 112.7 113.5 113.5 115.8 113.6 118.0 113 120.2 111.8 122.5 110.1 124.8 107.9 127.0 105.3 129.2 102.5 131.5 99.7 133.8 97 136.0 94.5 138.2 92.5 140.5 90.9 142.8 89.9 145.0 89.6 147.2 89.9 149.5 90.9 151.8 92.5 154.0 94.5 156.2 97 158.5 99.7 160.8 102.5 163.0 105.3 165.2 107.9 167.5 110.1 169.8 111.8 172.0 113 174.2 113.6 176.5 113.5 178.8 112.7 181.0 111.3 183.2 109.4 185.5 107 187.8 104.4 190.0 101.6 gold
text 86.0 99 "n = 3" right size=7
text 100.0 18 "0" center size=7
text 190.0 18 "L" center size=7
text 145.0 7 "wave function ψ_{n}" center bold size=7
poly 260.0 27.6 270.0 27.6 270.0 133.6 260.0 133.6 thin fill=grey
poly 360.0 27.6 370.0 27.6 370.0 133.6 360.0 133.6 thin fill=grey
line 270.0 27.6 360.0 27.6 thick
line 270.0 39.6 360.0 39.6 cons
pline 270.0 39.6 272.2 39.7 274.5 40.1 276.8 40.8 279.0 41.7 281.2 42.8 283.5 44.1 285.8 45.6 288.0 47.2 290.2 48.9 292.5 50.6 294.8 52.3 297.0 54 299.2 55.6 301.5 57.1 303.8 58.4 306.0 59.5 308.2 60.4 310.5 61.1 312.8 61.5 315.0 61.6 317.2 61.5 319.5 61.1 321.8 60.4 324.0 59.5 326.2 58.4 328.5 57.1 330.8 55.6 333.0 54 335.2 52.3 337.5 50.6 339.8 48.9 342.0 47.2 344.2 45.6 346.5 44.1 348.8 42.8 351.0 41.7 353.2 40.8 355.5 40.1 357.8 39.7 360.0 39.6 red
line 270.0 67.6 360.0 67.6 cons
pline 270.0 67.6 272.2 68.1 274.5 69.7 276.8 72.1 279.0 75.2 281.2 78.6 283.5 82 285.8 85.1 288.0 87.5 290.2 89.1 292.5 89.6 294.8 89.1 297.0 87.5 299.2 85.1 301.5 82 303.8 78.6 306.0 75.2 308.2 72.1 310.5 69.7 312.8 68.1 315.0 67.6 317.2 68.1 319.5 69.7 321.8 72.1 324.0 75.2 326.2 78.6 328.5 82 330.8 85.1 333.0 87.5 335.2 89.1 337.5 89.6 339.8 89.1 342.0 87.5 344.2 85.1 346.5 82 348.8 78.6 351.0 75.2 353.2 72.1 355.5 69.7 357.8 68.1 360.0 67.6 blue
line 270.0 101.6 360.0 101.6 cons
pline 270.0 101.6 272.2 102.8 274.5 106.1 276.8 110.9 279.0 116 281.2 120.4 283.5 123.1 285.8 123.5 288.0 121.5 290.2 117.6 292.5 112.6 294.8 107.6 297.0 103.7 299.2 101.7 301.5 102.1 303.8 104.8 306.0 109.2 308.2 114.3 310.5 119.1 312.8 122.4 315.0 123.6 317.2 122.4 319.5 119.1 321.8 114.3 324.0 109.2 326.2 104.8 328.5 102.1 330.8 101.7 333.0 103.7 335.2 107.6 337.5 112.6 339.8 117.6 342.0 121.5 344.2 123.5 346.5 123.1 348.8 120.4 351.0 116 353.2 110.9 355.5 106.1 357.8 102.8 360.0 101.6 gold
text 270.0 18 "0" center size=7
text 360.0 18 "L" center size=7
text 315.0 7 "probability |ψ_{n}|^{2}" center bold size=7
line 400.0 27.6 400.0 133.6 navy
line 400.0 38.6 426.0 38.6 red
text 430.0 36 "E_{1}" left size=7
line 400.0 71.6 426.0 71.6 red
text 430.0 69 "4E_{1}" left size=7
line 400.0 126.6 426.0 126.6 red
text 430.0 124 "9E_{1}" left size=7
text 416.0 7 "energy" center bold size=7
:::

**Derivation**

1. Inside the well: d^{2}ψ/dx^{2} + k^{2}ψ = 0 with k^{2} = 8π^{2}mE/h^{2}. Solution: ψ = A sin kx + B cos kx.
2. ψ = 0 at x = 0: B = 0.
3. ψ = 0 at x = L: sin kL = 0, so **kL = nπ** (n = 1, 2, 3 …). n = 0 is not allowed, because then ψ = 0 everywhere.
4. From k = nπ/L:

:::panel
**E_{n} = n^{2}h^{2}/(8mL^{2})**: the energy is **quantised**. Zero-point energy E_{1} = h^{2}/(8mL^{2}) is not zero.
Normalisation gives A = √(2/L): **ψ_{n} = √(2/L) sin(nπx/L)**
:::

- E_{1}, E_{2}, E_{3} … are in the ratio 1 : 4 : 9.
- The distance of the levels grows when **L becomes small**. This is the reason for **quantum confinement**.
- ψ_{n} has (n − 1) nodes inside the well.

:::note Example 2 (electron in a well)
An electron is in a well of width 2.0 nm. Find the first two energies and the wavelength of the light for the transition from n = 2 to n = 1.
E_{1} = h^{2}/(8mL^{2}) = (6.626 × 10^{−34})^{2}/(8 × 9.11 × 10^{−31} × 4.0 × 10^{−18}) = 1.506 × 10^{−20} J = **0.094 eV**. E_{2} = 4E_{1} = **0.376 eV**.
ΔE = 0.282 eV. λ = 1240/0.282 = **4.4 μm** (infrared).
:::

# 5.5 Quantum Confinement in 0, 1, 2 and 3 Dimensions

When the size of a crystal becomes as small as the de Broglie wavelength of the electron or the **exciton Bohr radius** (some nm), the electron feels the walls. Its energy in this direction becomes **quantised**. This is **quantum confinement**.

:::fig Bulk crystal, quantum well, wire and dot
type: draw
size: 460 121.1
poly 40 42.6 90 42.6 90 92.6 40 92.6 thin fill=blue
poly 40 92.6 90 92.6 112.5 115.1 62.5 115.1 thin fill=blue
poly 90 42.6 112.5 65.1 112.5 115.1 90 92.6 thin fill=blue
text 69 18 "bulk (3D)" center bold size=7
text 69 7 "free in 3 directions" center size=6.6
poly 150 42.6 210 42.6 210 50.6 150 50.6 thin fill=green
poly 150 50.6 210 50.6 237 77.6 177 77.6 thin fill=green
poly 210 42.6 237 69.6 237 77.6 210 50.6 thin fill=green
text 184 18 "quantum well (2D)" center bold size=7
text 184 7 "free in 2" center size=6.6
poly 280 42.6 340 42.6 340 50.6 280 50.6 thin fill=cream
poly 280 50.6 340 50.6 343.6 54.2 283.6 54.2 thin fill=cream
poly 340 42.6 343.6 46.2 343.6 54.2 340 50.6 thin fill=cream
text 314 18 "quantum wire (1D)" center bold size=7
text 314 7 "free in 1" center size=6.6
poly 400 42.6 409 42.6 409 51.6 400 51.6 thin fill=pink
poly 400 51.6 409 51.6 413.1 55.6 404.1 55.6 thin fill=pink
poly 409 42.6 413.1 46.6 413.1 55.6 409 51.6 thin fill=pink
text 408.5 18 "quantum dot (0D)" center bold size=7
text 408.5 7 "free in 0" center size=6.6
:::

| Structure | Free directions | Confined directions | Example |
|---|---|---|---|
| **Bulk (3D)** | 3 | 0 | Normal crystal |
| **Quantum well (2D)** | 2 | 1 | GaAs layer in AlGaAs, graphene |
| **Quantum wire (1D)** | 1 | 2 | Nanowire, carbon nanotube |
| **Quantum dot (0D)** | 0 | 3 | CdSe nanocrystal, "artificial atom" |

# 5.6 Density of States

The **density of states g(E)** is the number of allowed electron states per unit energy range (and per unit volume, area or length).

:::panel
**3D: g(E) = (8√2 π m^{3/2}/h^{3}) √E**: grows with √E
**2D: g(E) = 4πm/h^{2}** for each sub-band: constant, a **staircase**
**1D: g(E) = (2/h)√(2m/E)** for each sub-band: falls as 1/√E, sharp peaks
**0D: g(E) = 2 Σ δ(E − E_{i})**: separate **lines** like in an atom
:::

(E is counted from the bottom of the band or sub-band; spin is included.)

:::fig Density of states for 3, 2, 1 and 0 dimensions
type: draw
size: 460 130
arrow 50 29.6 132 29.6 navy
arrow 50 29.6 50 113.6 navy
text 134 19 "E" center size=7
text 50 118 "g(E)" center size=7
text 88 7 "3D" center bold size=7
pline 60.0 29.6 62.0 42.6 64.0 48 66.0 52.1 68.0 55.6 70.0 58.7 72.0 61.5 74.0 64 76.0 66.4 78.0 68.6 80.0 70.7 82.0 72.8 84.0 74.7 86.0 76.5 88.0 78.3 90.0 80 92.0 81.6 94.0 83.2 96.0 84.8 98.0 86.3 100.0 87.8 102.0 89.2 104.0 90.6 106.0 92 108.0 93.3 110.0 94.7 112.0 95.9 114.0 97.2 116.0 98.4 118.0 99.7 120.0 100.9 122.0 102 124.0 103.2 red
arrow 156 29.6 238 29.6 navy
arrow 156 29.6 156 113.6 navy
text 240 19 "E" center size=7
text 156 118 "g(E)" center size=7
text 194 7 "2D" center bold size=7
pline 170.0 29.6 170.0 51.6 192.0 51.6 192.0 73.6 214.0 73.6 214.0 95.6 232.0 95.6 red
arrow 262 29.6 344 29.6 navy
arrow 262 29.6 262 113.6 navy
text 346 19 "E" center size=7
text 262 118 "g(E)" center size=7
text 300 7 "1D" center bold size=7
pline 276.0 29.6 276.0 102.4 276.8 60.1 277.6 52.1 278.4 48.3 279.2 45.9 280.0 44.3 280.8 43.1 281.6 42.1 282.4 41.3 283.2 40.7 284.0 40.1 284.8 39.6 285.6 39.2 286.4 38.8 287.2 38.5 288.0 38.2 288.8 37.9 289.6 37.7 290.4 37.5 291.2 37.3 292.0 37.1 292.8 36.9 293.6 36.7 294.4 36.6 295.2 36.4 296.0 36.3 296.8 36.2 298.0 29.6 red
pline 298.0 29.6 298.0 105.6 298.8 64.1 299.6 56.1 300.4 52.3 301.2 49.9 302.0 48.3 302.8 47.1 303.6 46.1 304.4 45.3 305.2 44.7 306.0 44.1 306.8 43.6 307.6 43.2 308.4 42.8 309.2 42.5 310.0 42.2 310.8 41.9 311.6 41.7 312.4 41.5 313.2 41.3 314.0 41.1 314.8 40.9 315.6 40.7 316.4 40.6 317.2 40.4 318.0 40.3 318.8 40.2 320.0 29.6 red
pline 320.0 29.6 320.0 105.6 320.8 68.1 321.6 60.1 322.4 56.3 323.2 53.9 324.0 52.3 324.8 51.1 325.6 50.1 326.4 49.3 327.2 48.7 328.0 48.1 328.8 47.6 329.6 47.2 330.4 46.8 331.2 46.5 332.0 46.2 332.8 45.9 333.6 45.7 334.4 45.5 335.2 45.3 336.0 45.1 336.8 44.9 337.6 44.7 338.4 44.6 339.2 44.4 340.0 44.3 340.8 44.2 red
arrow 368 29.6 450 29.6 navy
arrow 368 29.6 368 113.6 navy
text 452 19 "E" center size=7
text 368 118 "g(E)" center size=7
text 406 7 "0D" center bold size=7
line 384 29.6 384 101.6 red
line 400 29.6 400 101.6 red
line 420 29.6 420 101.6 red
line 434 29.6 434 101.6 red
:::

**Meaning:** with every confined direction the states are pressed into a smaller energy range. So lasers with quantum wells and dots need less current and have sharper lines.

# 5.7 Optical Properties due to Quantum Confinement

## 5.7.1 Blue shift

In a small crystal the lowest electron level goes up and the highest hole level goes down. The **energy gap becomes larger**, so the absorbed and emitted light has a **shorter wavelength**: this is the **blue shift**.

:::panel
**Brus equation: E = E_{g} + (h^{2}/8R^{2})(1/m_{e} + 1/m_{h}) − 1.8e^{2}/(4πε_{0}ε_{r}R)**
(R = radius of the dot, m_{e}, m_{h} = effective masses). The confinement term grows as 1/R^{2}.
:::

:::fig The gap grows when the crystal becomes smaller
type: draw
size: 460 128
poly 36 79.6 84 79.6 84 99.6 36 99.6 thin fill=pink
poly 36 35.6 84 35.6 84 55.6 36 55.6 thin fill=pink
arrow 60 78.6 60 56.6 red
text 60 7 "bulk" center bold size=7
text 64 65 "E_{g}" left size=6.8
line 122 84.6 158 84.6 navy
line 122 50.6 158 50.6 navy
line 122 91.6 158 91.6 navy
line 122 45.6 158 45.6 navy
line 122 98.6 158 98.6 navy
line 122 40.6 158 40.6 navy
circle 170.0 67.6 13.0 thin fill=cream
arrow 140 83.6 140 51.6 red
text 140 7 "large dot" center bold size=7
text 144 65 "E_{g}" left size=6.8
line 197 91.6 233 91.6 navy
line 197 43.6 233 43.6 navy
line 197 98.6 233 98.6 navy
line 197 38.6 233 38.6 navy
line 197 105.6 233 105.6 navy
line 197 33.6 233 33.6 navy
circle 245.0 67.6 9.0 thin fill=green
arrow 215 90.6 215 44.6 red
text 215 7 "medium dot" center bold size=7
text 219 65 "E_{g}" left size=6.8
line 272 100.6 308 100.6 navy
line 272 34.6 308 34.6 navy
line 272 107.6 308 107.6 navy
line 272 29.6 308 29.6 navy
line 272 114.6 308 114.6 navy
line 272 24.6 308 24.6 navy
circle 320.0 67.6 6.0 thin fill=blue
arrow 290 99.6 290 35.6 red
text 290 7 "small dot" center bold size=7
text 294 65 "E_{g}" left size=6.8
arrow 372 27.6 456 27.6 navy
arrow 372 27.6 372 111.6 navy
text 414 16 "wavelength" center size=6.8
text 372 116 "intensity" center size=6.8
pline 376.0 27.6 378.0 27.7 380.0 28 382.0 28.7 384.0 30.5 386.0 34.1 388.0 40.6 390.0 50.4 392.0 62.9 394.0 75.9 396.0 85.8 398.0 89.6 400.0 85.8 402.0 75.9 404.0 62.9 406.0 50.4 408.0 40.6 410.0 34.1 412.0 30.5 414.0 28.7 416.0 28 418.0 27.7 420.0 27.6 422.0 27.6 424.0 27.6 426.0 27.6 428.0 27.6 430.0 27.6 432.0 27.6 434.0 27.6 436.0 27.6 438.0 27.6 440.0 27.6 442.0 27.6 444.0 27.6 446.0 27.6 448.0 27.6 450.0 27.6 blue
pline 376.0 27.6 378.0 27.6 380.0 27.6 382.0 27.6 384.0 27.6 386.0 27.6 388.0 27.6 390.0 27.6 392.0 27.6 394.0 27.6 396.0 27.6 398.0 27.6 400.0 27.6 402.0 27.6 404.0 27.6 406.0 27.6 408.0 27.6 410.0 27.7 412.0 28 414.0 28.7 416.0 30.5 418.0 34.1 420.0 40.6 422.0 50.4 424.0 62.9 426.0 75.9 428.0 85.8 430.0 89.6 432.0 85.8 434.0 75.9 436.0 62.9 438.0 50.4 440.0 40.6 442.0 34.1 444.0 30.5 446.0 28.7 448.0 28 450.0 27.7 red
arrow 428 97.6 402 97.6 gold
text 415 102 "blue shift" center size=6.8
text 398 71 "" center size=6
:::

| CdSe dot, diameter (approximate) | 2 nm | 3 nm | 4 nm | 6 nm |
|---|---|---|---|---|
| Colour of the emitted light | Blue | Green | Yellow-orange | Red |

## 5.7.2 Absorption and fluorescence

- **Absorption:** a photon with an energy larger than the gap lifts an electron from the valence levels to the conduction levels. In dots the spectrum shows **separate peaks**. The edge moves to the blue when the dot becomes smaller.
- **Fluorescence:** the electron gives a little energy to the lattice and falls back within some nanoseconds. A photon with a **smaller energy** is emitted. The difference between the absorption peak and the emission peak is the **Stokes shift**.
- **Advantages of quantum dots:** the colour is set by the size, narrow lines, bright, stable. **Uses:** QLED displays, medical images, solar cells, sensors.

:::note Example 3 (energy gap of a quantum dot)
CdSe has E_{g} = 1.74 eV, m_{e} = 0.13 m, m_{h} = 0.45 m and ε_{r} = 10.6. Find the gap and the wavelength for R = 2.5 nm.
h^{2}/(8mR^{2}) = 0.0602 eV for a free electron at R = 2.5 nm. Factor (1/0.13 + 1/0.45) = 9.91: confinement energy = 0.596 eV.
Coulomb term = 1.8 × 1.44/(10.6 × 2.5) = 0.098 eV. E = 1.74 + 0.596 − 0.098 = **2.24 eV**.
λ = 1240/2.24 = **554 nm** (green). The bulk crystal emits at 713 nm (deep red): a clear **blue shift**.
:::

# 5.8 Quantum Tunnelling

A classical particle with E < V_{0} always turns back at a barrier. In quantum mechanics ψ does not stop at the wall but falls **exponentially** in the barrier. If the barrier is thin, ψ is still not zero behind it: the particle can **pass through**. This is **tunnelling**.

:::panel
**Transmission T ≈ e^{−2κa}**, **κ = (2π/h)√(2m(V_{0} − E))** (a = thickness of the barrier)
:::

The probability is larger for a **thin** barrier, a **low** barrier and a **light** particle.

**Examples:** scanning tunnelling microscope, tunnel diode, flash memory, alpha decay, fusion in the Sun.

:::note Example 4 (tunnelling)
Electrons meet a barrier that is 4.0 eV higher than their energy. Find T for a thickness of 0.50 nm and 0.60 nm.
κ = 5.123 × √4.0 = 10.25 nm^{−1} (κ in nm^{−1} = 5.123 × √(V_{0} − E in eV)).
a = 0.50 nm: T = e^{−10.25} = **3.5 × 10^{−5}**. a = 0.60 nm: T = e^{−12.3} = **4.6 × 10^{−6}**.
Only 0.1 nm more makes the current about **8 times smaller**. So the STM can see single atoms.
:::

# 5.9 X-Ray Diffractometer (XRD)

**Principle:** the planes of a crystal reflect X-rays. The reflected waves are in phase only at certain angles (**Bragg's law**).

:::panel
**2d sin θ = nλ** (d = distance of the planes, θ = glancing angle, n = order)
Cubic crystal: **d = a/√(h^{2} + k^{2} + l^{2})**
:::

:::fig Bragg reflection, diffractometer and pattern
type: draw
size: 460 126
line 48 63.6 172 63.6 cons
circle 56.0 63.6 2.6 thin fill=blue
circle 74.0 63.6 2.6 thin fill=blue
circle 92.0 63.6 2.6 thin fill=blue
circle 110.0 63.6 2.6 thin fill=blue
circle 128.0 63.6 2.6 thin fill=blue
circle 146.0 63.6 2.6 thin fill=blue
circle 164.0 63.6 2.6 thin fill=blue
line 48 43.6 172 43.6 cons
circle 56.0 43.6 2.6 thin fill=blue
circle 74.0 43.6 2.6 thin fill=blue
circle 92.0 43.6 2.6 thin fill=blue
circle 110.0 43.6 2.6 thin fill=blue
circle 128.0 43.6 2.6 thin fill=blue
circle 146.0 43.6 2.6 thin fill=blue
circle 164.0 43.6 2.6 thin fill=blue
line 48 23.6 172 23.6 cons
circle 56.0 23.6 2.6 thin fill=blue
circle 74.0 23.6 2.6 thin fill=blue
circle 92.0 23.6 2.6 thin fill=blue
circle 110.0 23.6 2.6 thin fill=blue
circle 128.0 23.6 2.6 thin fill=blue
circle 146.0 23.6 2.6 thin fill=blue
circle 164.0 23.6 2.6 thin fill=blue
arrow 48 107.6 109 64.3 red
arrow 110 63.6 172 107.6 red
arrow 48 87.6 109 44.3 red
arrow 110 43.6 172 87.6 red
pline 90.3 77.4 89.8 76.5 89.2 75.6 88.7 74.7 88.2 73.7 87.8 72.8 87.4 71.8 87.1 70.8 86.8 69.8 86.6 68.8 86.4 67.8 86.2 66.7 86.1 65.7 86.0 64.6 86.0 63.6 thin
text 79 70 "θ" center size=7.2
pline 134.0 63.6 134.0 64.6 133.9 65.7 133.8 66.7 133.6 67.8 133.4 68.8 133.2 69.8 132.9 70.8 132.6 71.8 132.2 72.8 131.8 73.7 131.3 74.7 130.8 75.6 130.2 76.5 129.7 77.4 thin
text 141 70 "θ" center size=7.2
dim 180 43.6 180 63.6 "d"
text 110 7 "Bragg reflection" center bold size=7
pline 338.0 61.6 336.8 72.3 333.2 82.4 327.5 91.5 319.9 99.1 310.8 104.8 300.7 108.4 290.0 109.6 279.3 108.4 269.2 104.8 260.1 99.1 252.5 91.5 246.8 82.4 243.2 72.3 242.0 61.6 cons
poly 268 56.6 312 56.6 312 61.6 268 61.6 thin fill=cream
text 290 47 "sample turns by θ" center size=6.6
circle 248.4 85.6 7.0 thin fill=pink
circle 326.8 92.5 7.0 thin fill=green
arrow 255.4 81.6 288.3 62.6 red
arrow 290 61.6 320.6 87.3 red
text 244 97 "X-ray tube" center size=6.6
text 340 105 "detector (2θ)" center size=6.6
text 290 7 "diffractometer" center bold size=7
arrow 378 29.6 458 29.6 navy
arrow 378 29.6 378 109.6 navy
text 418 18 "2θ" center size=7
text 378 114 "intensity" center size=6.8
pline 378.0 33.6 379.0 33.6 380.0 33.6 381.0 33.6 382.0 33.6 383.0 33.6 384.0 33.6 385.0 33.6 386.0 33.6 387.0 33.6 388.0 33.6 389.0 33.6 390.0 33.6 391.0 33.6 392.0 33.6 393.0 33.9 394.0 39.8 395.0 70.1 396.0 99.6 397.0 70.1 398.0 39.8 399.0 33.9 400.0 33.6 401.0 33.6 402.0 33.6 403.0 33.6 404.0 33.6 405.0 33.8 406.0 36.8 407.0 52.4 408.0 67.6 409.0 52.4 410.0 36.8 411.0 33.8 412.0 33.6 413.0 33.6 414.0 33.6 415.0 33.6 416.0 33.6 417.0 33.6 418.0 33.6 419.0 33.6 420.0 33.6 421.0 33.6 422.0 33.6 423.0 33.6 424.0 33.6 425.0 33.8 426.0 37.7 427.0 57.9 428.0 77.6 429.0 57.9 430.0 37.7 431.0 33.8 432.0 33.6 433.0 33.6 434.0 33.6 435.0 33.6 436.0 33.6 437.0 33.6 438.0 33.6 439.0 33.7 440.0 35.5 441.0 44.7 442.0 53.6 443.0 44.7 444.0 35.5 445.0 33.8 446.0 34.9 447.0 41.3 448.0 47.6 449.0 41.3 450.0 34.9 451.0 33.7 452.0 33.6 453.0 33.6 454.0 33.6 red
text 418 7 "pattern" center bold size=7
:::

**Construction and working**

1. An X-ray tube with a **copper** target gives Cu Kα radiation (**λ = 0.1541 nm**). A filter or monochromator takes away the other wavelengths, and slits make a narrow beam.
2. The powder sample is in the centre of the **goniometer**. It turns by **θ** while the detector turns by **2θ**.
3. In a powder some crystals always have the right position. A peak appears at every angle that fulfils Bragg's law.
4. The computer plots intensity against 2θ.

**What the pattern tells:** the positions give d and the lattice constant; the whole pattern shows which substance it is (like a fingerprint, ICDD data base); the width gives the crystal size; shifts show stress.

## 5.9.1 Scherrer equation

Very small crystals have only few planes, so the peak becomes **broad**.

:::panel
**D = Kλ/(β cos θ)** (D = crystallite size, K = 0.9, β = full width at half maximum in **radian**, θ = Bragg angle)
:::

The width of the instrument must be subtracted. The equation holds below about 100 to 200 nm.

:::note Example 5 (lattice constant and crystal size)
With Cu Kα radiation (0.1541 nm) the (111) peak of a cubic powder is at 2θ = 38.2° with a width of 0.42°. Find d, the lattice constant and the crystallite size.
θ = 19.1°. d = λ/(2 sin θ) = 0.1541/(2 × 0.3272) = **0.2355 nm**. a = d√3 = **0.408 nm** (gold: 0.408 nm).
β = 0.42 × π/180 = 7.33 × 10^{−3} rad. D = 0.9 × 0.1541/(7.33 × 10^{−3} × 0.9449) = **20 nm**.
:::

# 5.10 Atomic Force Microscope (AFM)

**Principle:** a very sharp tip (radius about 10 nm) on a small **cantilever** comes near the surface. The **force between the atoms** of tip and sample bends the cantilever. The force is attractive at some nm and repulsive at contact.

:::fig Atomic force microscope and force curve
type: draw
size: 460 143.6
poly 56 19.6 206 19.6 206 31.6 56 31.6 thin fill=grey
text 131 23 "piezo scanner x, y, z" center size=6.8
poly 56 31.6 56 41.6 61 46.5 66 44 71 43.7 76 45.4 81 40 86 35.8 91 39.3 96 40.3 101 39.2 106 44.6 111 47.8 116 43.2 121 41.8 126 42.6 131 37.5 136 35.6 141 41.1 146 42.6 151 41.8 156 46.3 161 47 166 40.8 171 39.4 176 40.5 181 36.8 186 37.3 191 44 196 44.8 201 43.1 206 46 206 31.6 thin fill=blue
poly 40 75.6 62 75.6 62 91.6 40 91.6 thin fill=grey
poly 62 81.6 134 77.6 134 73.6 62 77.6 thin fill=cream
poly 122 74.6 134 73.6 129 45.6 thin fill=cream
line 129 49.6 160 59.6 thin
dot 129.0 49.6
text 163 57 "tip" left size=6.8
line 90 78.6 84 59.6 thin
dot 90.0 78.6
text 84 52 "cantilever" center size=6.8
poly 150 115.6 186 115.6 186 127.6 150 127.6 thin fill=pink
text 168 119 "laser" center size=6.6
arrow 152 116.6 128 78.6 red
arrow 127 78.6 88 115.6 red
poly 66 111.6 90 111.6 90 127.6 66 127.6 thin fill=green
line 78 111.6 78 127.6 navy
line 66 119.6 90 119.6 navy
text 62 117 "photodiode" right size=6.8
poly 230 65.6 296 65.6 296 91.6 230 91.6 thin fill=lav
text 263 79 "feedback" center size=6.8
text 263 70 "and computer" center size=6.8
pline 90.0 123.6 108.0 123.6 108.0 137.6 263.0 137.6 dash
arrow 263 137.6 263 92.6 navy
pline 263.0 65.6 263.0 25.6 dash
arrow 263 25.6 207 25.6 navy
arrow 335 67.6 427 67.6 navy
arrow 335 23.6 335 127.6 navy
text 419 56 "distance" center size=6.6
text 339 125 "force" left size=6.8
pline 347.0 119.6 348.0 93.6 349.0 67.6 350.0 54.5 351.0 48.3 352.0 45.8 353.0 45.2 354.0 45.8 355.0 46.8 356.0 48.1 357.0 49.5 358.0 50.8 359.0 52.1 360.0 53.3 361.0 54.5 362.0 55.5 363.0 56.4 364.0 57.3 365.0 58.1 366.0 58.8 367.0 59.4 368.0 60 369.0 60.5 370.0 61 371.0 61.4 372.0 61.8 373.0 62.2 374.0 62.5 375.0 62.9 376.0 63.1 377.0 63.4 378.0 63.6 379.0 63.9 380.0 64.1 381.0 64.3 382.0 64.4 383.0 64.6 384.0 64.8 385.0 64.9 386.0 65 387.0 65.2 388.0 65.3 389.0 65.4 390.0 65.5 391.0 65.6 392.0 65.7 393.0 65.8 394.0 65.8 395.0 65.9 396.0 66 397.0 66 398.0 66.1 399.0 66.2 400.0 66.2 401.0 66.3 402.0 66.3 403.0 66.4 404.0 66.4 405.0 66.5 406.0 66.5 407.0 66.5 408.0 66.6 409.0 66.6 410.0 66.7 411.0 66.7 412.0 66.7 413.0 66.7 414.0 66.8 415.0 66.8 416.0 66.8 417.0 66.8 418.0 66.9 419.0 66.9 420.0 66.9 421.0 66.9 422.0 67 423.0 67 424.0 67 red
text 387 99 "repulsive: contact" center size=6.6
text 391 29 "attractive: non-contact" center size=6.6
text 131 7 "sample on the scanner" center size=6.6
:::

**Construction and working**

1. A **laser beam** is reflected from the back of the cantilever to a **photodiode with four parts**. A very small bending moves the light spot.
2. A **piezoelectric scanner** moves the sample or the tip in x, y and z.
3. A **feedback circuit** keeps the bending (force) constant by moving z.
4. The z-movement at every point (x, y) gives a **three-dimensional image** of the surface.

:::panel
**F = kz** (Hooke's law, k = stiffness of the cantilever, 0.01 to 100 N/m). Forces: 10^{−11} to 10^{−6} N
:::

| Mode | Distance | Force | Use |
|---|---|---|---|
| **Contact** | Below 0.5 nm | Repulsive | Hard samples, highest detail, can scratch |
| **Non-contact** | 1 to 10 nm | Attractive | Soft samples, no damage |
| **Tapping** | Touches for a short time | Both | Polymers, cells: most used |

**Advantages:** works in air, vacuum and liquid; also for **insulators** and living cells; height detail below 0.1 nm. **Limits:** small picture area (about 100 μm), slow, the shape of the tip changes the picture.

# 5.11 X-Ray Photoelectron Spectroscopy (XPS)

**Principle: photoelectric effect.** X-rays of known energy knock electrons out of the inner shells. The kinetic energy of the electrons is measured. It gives the **binding energy**, which is typical for every element.

:::panel
**E_{B} = hν − E_{K} − φ** (E_{B} = binding energy, E_{K} = kinetic energy, φ = work function of the spectrometer)
:::

:::fig X-ray photoelectron spectrometer and spectrum
type: draw
size: 460 145.6
poly 40 17.6 112 17.6 112 27.6 40 27.6 thin fill=blue
text 76 7 "sample" center size=6.8
poly 22 85.6 40 95.6 50 79.6 32 69.6 thin fill=pink
text 30 101 "X-ray source" center size=6.8
arrow 43 75.6 72 30.6 red
arrow 78 29.6 100 61.6 navy
poly 92 61.6 118 61.6 118 71.6 92 71.6 thin fill=cream
line 116 66.6 136 47.6 thin
dot 116.0 66.6
text 139 45 "lens" left size=6.8
pline 234.0 75.6 232.4 89.8 227.7 103.4 220.0 115.5 209.9 125.6 197.8 133.3 184.2 138 170.0 139.6 155.8 138 142.2 133.3 130.1 125.6 120.0 115.5 112.3 103.4 107.6 89.8 106.0 75.6 thick
pline 212.0 75.6 210.9 84.9 207.8 93.8 202.8 101.8 196.2 108.4 188.2 113.4 179.3 116.5 170.0 117.6 160.7 116.5 151.8 113.4 143.8 108.4 137.2 101.8 132.2 93.8 129.1 84.9 128.0 75.6 thick
pline 222.5 83 219.7 94 214.7 104.1 207.6 113 198.8 120.1 188.6 125.2 177.6 128 166.3 128.5 155.1 126.5 144.7 122.1 135.3 115.7 127.6 107.4 121.8 97.6 118.2 86.9 117.0 75.6 red
pline 105.0 71.6 112.0 75.6 117.0 75.6 red
line 102 75.6 130 75.6 navy
line 210 75.6 238 75.6 navy
text 170 93 "hemispherical" center size=6.6
text 170 84 "analyser" center size=6.6
poly 212 61.6 236 61.6 236 72.6 212 72.6 thin fill=green
text 224 51 "detector" center size=6.8
text 200 15 "ultra-high vacuum" center size=6.8
arrow 440 21.6 300 21.6 navy
arrow 440 21.6 440 117.6 navy
text 370 10 "binding energy (eV)" center size=6.8
text 436 121 "counts" center size=6.8
pline 306.0 41.7 307.0 41.6 308.0 41.5 309.0 41.4 310.0 41.3 311.0 41.2 312.0 41.1 313.0 41 314.0 40.9 315.0 40.8 316.0 40.8 317.0 40.7 318.0 40.6 319.0 40.5 320.0 40.4 321.0 40.3 322.0 40.2 323.0 40.1 324.0 40 325.0 40 326.0 39.9 327.0 39.8 328.0 39.8 329.0 40.5 330.0 43.9 331.0 54.1 332.0 74.3 333.0 98.1 334.0 109.1 335.0 97.9 336.0 73.9 337.0 53.5 338.0 43.1 339.0 39.6 340.0 38.7 341.0 38.5 342.0 38.4 343.0 38.3 344.0 38.2 345.0 38.2 346.0 38.1 347.0 38 348.0 37.9 349.0 37.8 350.0 37.7 351.0 37.6 352.0 37.5 353.0 37.4 354.0 37.3 355.0 37.2 356.0 37.2 357.0 37.1 358.0 37 359.0 36.9 360.0 36.8 361.0 36.7 362.0 36.6 363.0 36.5 364.0 36.4 365.0 36.4 366.0 36.4 367.0 36.8 368.0 39.2 369.0 46.5 370.0 60.9 371.0 77.8 372.0 85.7 373.0 77.7 374.0 60.5 375.0 45.9 376.0 38.5 377.0 35.9 378.0 35.3 379.0 35.1 380.0 35 381.0 34.9 382.0 34.8 383.0 34.7 384.0 34.6 385.0 34.6 386.0 34.5 387.0 34.4 388.0 34.3 389.0 34.2 390.0 34.1 391.0 34 392.0 33.9 393.0 33.8 394.0 33.8 395.0 34 396.0 35.4 397.0 39.8 398.0 48.4 399.0 58.5 400.0 63.2 401.0 58.3 402.0 48 403.0 39.2 404.0 34.7 405.0 33.1 406.0 32.7 407.0 32.6 408.0 32.5 409.0 32.4 410.0 32.3 411.0 32.2 412.0 32.1 413.0 32 414.0 31.9 415.0 31.8 416.0 31.8 417.0 31.7 418.0 31.6 419.0 31.5 420.0 31.4 421.0 31.3 422.0 31.2 423.0 31.1 424.0 31 425.0 31 426.0 30.9 427.0 30.8 428.0 30.7 429.0 30.6 430.0 30.5 431.0 30.4 432.0 30.3 433.0 30.2 434.0 30.1 435.0 30.1 436.0 30 red
text 334 113 "O 1s" center size=6.8
text 372 93 "C 1s" center size=6.8
text 400 73 "Si 2p" center size=6.8
:::

**Construction and working**

1. An **X-ray source** (Al Kα, **1486.6 eV**, or Mg Kα, 1253.6 eV) shines on the sample in **ultra-high vacuum** (10^{−9} mbar), so that the electrons are not stopped and the surface stays clean.
2. The electrons go through a lens into the **hemispherical analyser**. The voltage between its two shells lets only one energy pass.
3. The detector counts the electrons. The spectrum shows the number of electrons against the binding energy.

**What the spectrum tells:** which **elements** are on the surface (all except H and He), **how much** of each (peak area), and the **chemical state**: the peaks move by some eV when the atom is oxidised (**chemical shift**). Only the uppermost **5 to 10 nm** are seen.

**Uses:** corrosion layers, thin films, catalysts, semiconductor chips, polymers.

:::note Example 6 (XPS)
Al Kα radiation (1486.6 eV) gives photoelectrons with a kinetic energy of 1197.6 eV. The work function of the spectrometer is 4.5 eV. Find the binding energy. Which element is it?
E_{B} = 1486.6 − 1197.6 − 4.5 = **284.5 eV**: the 1s level of **carbon** (C 1s).
:::

# 5.12 Scanning Electron Microscope (SEM)

**Principle:** a fine beam of fast electrons scans the surface point by point. The electrons that come out of each point give the brightness of this point on the screen.

:::fig Scanning electron microscope
type: draw
size: 460 155.6
poly 100 137.6 120 137.6 120 149.6 100 149.6 thin fill=pink
line 118 143.6 154 143.6 thin
dot 118.0 143.6
text 157 141 "electron gun" left size=6.8
poly 84 129.6 103 129.6 103 132.6 84 132.6 thin fill=grey
poly 117 129.6 136 129.6 136 132.6 117 132.6 thin fill=grey
line 132 130.6 154 129.6 thin
dot 132.0 130.6
text 157 127 "anode, 1 to 30 kV" left size=6.8
poly 80 101.6 100 101.6 100 115.6 80 115.6 thin fill=blue
poly 120 101.6 140 101.6 140 115.6 120 115.6 thin fill=blue
line 80 101.6 100 115.6 thin
line 120 101.6 140 115.6 thin
line 136 108.6 154 108.6 thin
dot 136.0 108.6
text 157 106 "condenser lens" left size=6.8
poly 80 55.6 100 55.6 100 69.6 80 69.6 thin fill=blue
poly 120 55.6 140 55.6 140 69.6 120 69.6 thin fill=blue
line 80 55.6 100 69.6 thin
line 120 55.6 140 69.6 thin
line 136 62.6 154 62.6 thin
dot 136.0 62.6
text 157 60 "objective lens" left size=6.8
poly 86 81.6 98 81.6 98 91.6 86 91.6 thin fill=cream
poly 122 81.6 134 81.6 134 91.6 122 91.6 thin fill=cream
line 130 86.6 154 86.6 thin
dot 130.0 86.6
text 157 84 "scan coils" left size=6.8
poly 109 137.6 111 137.6 117 109.6 112 87.6 117 63.6 110.6 29.6 109.4 29.6 103 63.6 108 87.6 103 109.6 thin fill=cream
poly 84 17.6 136 17.6 136 29.6 84 29.6 thin fill=grey
text 110 7 "sample" center size=6.8
arrow 113 31.6 148 45.6 red
poly 150 41.6 172 41.6 172 53.6 150 53.6 thin fill=green
text 176 45 "detector" left size=6.8
pline 161.0 41.6 161.0 21.6 230.0 21.6 dash
poly 232 9.6 278 9.6 278 37.6 232 37.6 thin fill=lav
text 255 21 "screen" center size=6.8
line 310 105.6 450 105.6 thick
pline 374.0 105.6 368.0 91.6 354.0 71.6 350.0 49.6 366.0 31.6 394.0 31.6 410.0 49.6 406.0 71.6 392.0 91.6 386.0 105.6 gold
arrow 380 141.6 380 106.6 red
text 384 135 "beam" left size=6.8
arrow 384 102.6 410 123.6 red
text 413 121 "secondary" left size=6.6
arrow 372 87.6 346 121.6 blue
text 340 127 "backscattered" center size=6.6
arrow 394 61.6 432 83.6 navy
text 438 88 "X-rays" center size=6.6
text 380 11 "signals from the sample" center bold size=7
:::

**Construction and working**

1. The **electron gun** (tungsten, LaB_{6} or field emission) sends electrons, accelerated by **1 to 30 kV**.
2. **Condenser lenses** and the **objective lens** (magnetic) make a spot of 1 to 10 nm on the sample. **Scan coils** move the spot line by line.
3. The electrons hit the sample and make several signals.
4. Detectors collect the signals. The screen is scanned at the same time as the sample.

:::panel
**Magnification = width of the picture on the screen/width of the scanned area**
:::

| Signal | Comes from | Tells |
|---|---|---|
| **Secondary electrons** (below 50 eV) | Some nm deep | **Shape of the surface** |
| **Backscattered electrons** | Up to 1 μm deep | Heavy atoms look brighter |
| **Characteristic X-rays** (EDS) | Up to some μm deep | **Which elements** |

**Preparation:** the sample must be dry and conducting. Insulators get a thin layer (10 nm) of gold or carbon, so that they are not charged. The column has a vacuum.

**Advantages:** magnification 10 to 300 000 or more, large depth of focus: pictures look three-dimensional; chemical analysis. **Limits:** vacuum, no inner structure, no colour, no direct height values.

:::note Example 7 (magnification of an SEM)
The picture on the screen is 30 cm wide. The beam scans a line of 15 μm. Find the magnification. How wide is a particle of 200 nm on the screen?
M = 0.30/15 × 10^{−6} = **20 000**. Width = 200 × 10^{−9} × 20 000 = **4 mm**.
:::

| Property | XRD | AFM | XPS | SEM |
|---|---|---|---|---|
| Probe | X-rays | Sharp tip | X-rays | Electrons |
| Signal | Diffracted X-rays | Bending of the lever | Photoelectrons | Secondary electrons |
| Information | Crystal structure, size | Height, roughness, forces | Elements, chemical state | Shape, elements |
| Detail | Mean value | 0.1 nm height | 5 to 10 nm deep | 1 to 10 nm |
| Vacuum | No | No | Ultra-high | Yes |

# 5.13 Practice (with answers)

:::panel
1. Find the wavelength of electrons at 400 V. (**0.0613 nm**)
2. What does |ψ|^{2} mean? (**probability density**)
3. The width of a well is halved. How do the energies change? (**4 times larger**)
4. In how many directions is a quantum wire confined? (**2**)
5. Which density of states looks like a staircase? (**2D**)
6. A quantum dot becomes smaller. Which way does the colour move? (**to the blue**)
7. A peak becomes broader. What does this say about the crystals? (**they are smaller**)
8. Which law gives the force in an AFM? (**Hooke's law**)
9. Which effect is used in XPS? (**photoelectric effect**)
10. Which signal of an SEM shows the shape? (**secondary electrons**)
:::

# 5.14 Quick Revision

:::panel
**Waves:** λ = h/p = 1.226/√V nm. **Schrödinger:** d^{2}ψ/dx^{2} + (8π^{2}m/h^{2})(E − V)ψ = 0.
**Well:** E_{n} = n^{2}h^{2}/(8mL^{2}), ψ_{n} = √(2/L) sin(nπx/L).
**Density of states:** 3D √E, 2D steps, 1D 1/√E, 0D lines.
**Blue shift:** smaller dot, larger gap (1/R^{2}). **Tunnelling:** T = e^{−2κa}.
**XRD:** 2d sin θ = nλ, D = 0.9λ/(β cos θ). **AFM:** F = kz, laser and photodiode.
**XPS:** E_{B} = hν − E_{K} − φ. **SEM:** scanned electron beam, secondary electrons.
:::

# 5.15 Important Exam Questions

:::panel
1. Explain the wave-particle dualism. Set up the time-independent Schrödinger equation.
2. Give the physical interpretation of the wave function and its properties.
3. Derive the energy values and wave functions of a particle in an infinite potential well.
4. Explain quantum confinement in 0, 1, 2 and 3 dimensions.
5. Write the expressions for the density of states and draw the graphs.
6. Explain the optical properties due to quantum confinement: blue shift, absorption, fluorescence.
7. Explain quantum tunnelling.
8. Describe the X-ray diffractometer. State the Scherrer equation.
9. Describe the principle, construction and working of the AFM.
10. Describe XPS with its principle and applications.
11. Describe the construction and working of the SEM.
12. Numericals: de Broglie wavelength, potential well, Bragg's law, crystallite size, binding energy.
:::
