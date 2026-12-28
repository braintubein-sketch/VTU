---
code: 1BPHEC102
subject: Quantum Physics and Electronic Sensors
scheme: VTU 2025 Scheme
module: 4
title: Photonics
syllabus: Interaction of radiation with matter - Einstein's A and B coefficients, prerequisites for lasing action, types of LASER - semiconductor diode LASER, use of attenuators for single photon sources, optical modulators - Pockels effect, Kerr effect, photodetectors - photomultiplier tube, single photon avalanche diode, optical fiber, derivation of numerical aperture, V-number, number of modes, losses in optical fiber, Mach-Zehnder interferometer, numerical problems.
---

# 4.1 Interaction of Radiation with Matter

Consider atoms with two energy levels E_{1} (lower) and E_{2} (upper), with N_{1} and N_{2} atoms per unit volume in them, in a radiation field of energy density ρ(ν) per unit frequency. Radiation of frequency **ν = (E_{2} − E_{1})/h** interacts with the atoms in three ways:

| Process | What happens | Rate (per unit volume) |
|---|---|---|
| **Induced (stimulated) absorption** | An atom in E_{1} absorbs a photon hν and goes to E_{2} | B_{12} ρ(ν) N_{1} |
| **Spontaneous emission** | An atom in E_{2} drops to E_{1} on its own (after its lifetime), emitting a photon in a random direction and phase | A_{21} N_{2} |
| **Stimulated emission** | An incoming photon hν makes an atom in E_{2} drop to E_{1}, emitting a second photon **identical** to the first (same frequency, phase, direction and polarisation) | B_{21} ρ(ν) N_{2} |

A_{21}, B_{12} and B_{21} are the **Einstein coefficients**. Stimulated emission **amplifies** light coherently: one photon becomes two identical photons. It is the basis of the LASER (**L**ight **A**mplification by **S**timulated **E**mission of **R**adiation).

:::fig Three processes of interaction of radiation with matter
type: cards
cols: 3
Absorption | photon in; atom E1 to E2; rate B12 ρ N1 | blue
Spontaneous emission | atom E2 to E1 by itself; random photon; rate A21 N2 | cream
Stimulated emission | photon in, two identical photons out; rate B21 ρ N2 | green
:::

## 4.1.1 Einstein's A and B coefficients: expression for energy density

At **thermal equilibrium**, the rate of upward transitions equals the rate of downward transitions:

B_{12} ρ N_{1} = A_{21} N_{2} + B_{21} ρ N_{2}

Solving for ρ: ρ(B_{12}N_{1} − B_{21}N_{2}) = A_{21}N_{2}, so

**ρ = A_{21} / [B_{12}(N_{1}/N_{2}) − B_{21}]**   ... (1)

At equilibrium the populations follow the **Boltzmann distribution**: N_{1}/N_{2} = e^{(E_{2} − E_{1})/kT} = e^{hν/kT}. Substituting in (1):

**ρ = (A_{21}/B_{21}) · 1/[(B_{12}/B_{21}) e^{hν/kT} − 1]**   ... (2)

**Planck's radiation law** for the energy density of black-body radiation is

**ρ = (8πhν^{3}/c^{3}) · 1/(e^{hν/kT} − 1)**   ... (3)

Comparing (2) and (3), for them to agree at all temperatures:

**B_{12} = B_{21}**   (the probabilities of stimulated absorption and stimulated emission are equal)

**A_{21}/B_{21} = 8πhν^{3}/c^{3}**

**Conclusions:** (i) stimulated emission and absorption are equally likely per atom, so to get more emission than absorption we need **N_{2} > N_{1}** (population inversion). (ii) A_{21}/B_{21} ∝ ν^{3}: at high frequencies spontaneous emission dominates, which makes X-ray lasers difficult. (iii) At thermal equilibrium N_{2} < N_{1}, so stimulated emission is always weaker than absorption: lasing needs a non-equilibrium condition.

:::note Example 1 (ratio of spontaneous to stimulated emission)
Find the ratio of the rates of spontaneous and stimulated emission in a body at 300 K for light of wavelength 500 nm.
Ratio = A_{21}N_{2}/(B_{21}ρN_{2}) = A_{21}/(B_{21}ρ) = e^{hν/kT} − 1
hν/kT = hc/(λkT) = (6.626 × 10^{−34} × 3 × 10^{8})/(500 × 10^{−9} × 1.38 × 10^{−23} × 300) = 96.0
Ratio = e^{96} − 1 ≈ **5 × 10^{41}**: at room temperature, visible light is emitted almost entirely spontaneously. Stimulated emission needs population inversion.
:::

:::note Example 2 (population ratio)
Find the ratio N_{2}/N_{1} at 300 K for two levels whose energy difference corresponds to 694.3 nm (ruby laser wavelength).
E_{2} − E_{1} = hc/λ = 1.9878 × 10^{−25}/694.3 × 10^{−9} = 2.863 × 10^{−19} J;  (E_{2} − E_{1})/kT = 2.863 × 10^{−19}/(4.14 × 10^{−21}) = 69.16
N_{2}/N_{1} = e^{−69.16} ≈ **9.2 × 10^{−31}**: the upper level is practically empty at room temperature.
:::

# 4.2 Prerequisites for Lasing Action

- **Population inversion:** more atoms must be in the upper (excited) level than in the lower level, N_{2} > N_{1}, so that stimulated emission exceeds absorption and light is amplified.
- **Pumping:** energy must be supplied continuously to create and maintain the inversion: **optical pumping** (flash lamp, another laser), **electrical discharge** (gas lasers), **current injection** (semiconductor lasers), or chemical reactions.
- **Metastable state:** the upper laser level must have a **long lifetime** (about 10^{−3} s instead of the usual 10^{−8} s) so that atoms accumulate there and the inversion can build up. This is why practical lasers use **three-level or four-level** schemes.
- **Optical resonator (cavity):** the active medium is placed between **two mirrors** (one fully reflecting, one partially transmitting). Photons travelling along the axis are reflected back and forth, stimulating more emission at each pass. This provides **feedback**, selects the direction and frequency of the beam, and lets part of the light out as the laser beam.
- **Gain must exceed losses:** the amplification per round trip must be larger than losses (mirror transmission, scattering, absorption): the **threshold condition**.

:::fig Essential parts of a laser
type: flow
Pumping source | creates population inversion | blue
Active medium | atoms with a metastable level; stimulated emission | cream
Optical resonator | two mirrors give feedback | green
Laser beam | coherent, monochromatic, directional, intense | pink
:::

**Properties of laser light:** **monochromatic** (very narrow linewidth), **coherent** (fixed phase relation in time and space), **highly directional** (very small divergence) and **highly intense** (power concentrated in a narrow beam).

# 4.3 Types of LASER

| Type (active medium) | Examples | Wavelength | Typical uses |
|---|---|---|---|
| Solid-state | Ruby (Cr^{3+} in Al_{2}O_{3}), Nd:YAG | 694.3 nm; 1064 nm | Holography, cutting, range finding, surgery |
| Gas | He-Ne, CO_{2}, argon ion | 632.8 nm; 10.6 μm; 488 nm | Alignment, barcode scanners; cutting and welding |
| Liquid (dye) | Rhodamine 6G | Tunable over visible | Spectroscopy |
| Semiconductor (diode) | GaAs, InGaAsP, GaN | 850 nm; 1310/1550 nm; 405 nm | Fibre-optic communication, CD/DVD/Blu-ray, laser pointers, LiDAR |
| Fibre lasers | Erbium- or ytterbium-doped fibre | 1550 nm; 1060 nm | Telecom amplifiers, industrial cutting |

Lasers are also classed by operation as **continuous-wave (CW)** or **pulsed** (Q-switched or mode-locked, giving very short, high-power pulses).

# 4.4 Semiconductor Diode Laser

**Principle:** in a forward-biased p-n junction of a **direct band-gap** semiconductor, electrons from the n-side and holes from the p-side are injected into the junction region, where they **recombine and emit photons** of energy approximately equal to the band gap: hν ≈ E_{g}, so **λ = hc/E_{g}**.

**Construction and working (GaAs homojunction laser):**

- Both the p and n regions are **heavily doped** (degenerate), so that a forward bias injects a large density of electrons and holes into the thin junction (active) region.
- The two end faces perpendicular to the junction are **cleaved** to be optically flat and parallel; they act as the mirrors of the **optical resonator** (the semiconductor-air interface reflects about 32%). The other faces are roughened to suppress unwanted modes.
- At low currents the device behaves as an LED (spontaneous emission). When the current exceeds the **threshold current**, **population inversion** is achieved in the active region (more electrons in the conduction band than in the valence band at the same energies), stimulated emission dominates, and a **coherent laser beam** emerges from the junction.
- **Heterojunction lasers** (for example GaAs between AlGaAs layers) confine both carriers and light to the active layer, greatly reducing the threshold current and allowing continuous operation at room temperature.

**Advantages:** very small size, high efficiency, direct modulation by the drive current (up to tens of GHz), low cost, wavelength chosen by the material. **Applications:** optical-fibre communication, laser printers, barcode readers, optical disc drives, laser pointers, LiDAR and pumping of solid-state lasers.

:::note Example 3
Find the wavelength of light emitted by a GaAs laser diode with band gap 1.43 eV.
λ = hc/E_{g} = (6.626 × 10^{−34} × 3 × 10^{8})/(1.43 × 1.602 × 10^{−19}) = **8.68 × 10^{−7} m = 868 nm** (near infrared). (Shortcut: λ in nm ≈ 1240/E_{g} in eV.)
:::

# 4.5 Single-Photon Sources Using Attenuators

Quantum technologies such as **quantum key distribution (QKD)** need light pulses containing a **single photon**. True single-photon sources (quantum dots, NV centres) are complex, so a common practical method is to **strongly attenuate** an ordinary pulsed laser:

- A laser pulse is in a **coherent state**: the number of photons in a pulse is random and follows a **Poisson distribution** with mean μ: **P(n) = e^{−μ} μ^{n}/n!**
- Using calibrated **optical attenuators** (neutral-density filters, variable fibre attenuators), the mean photon number per pulse is reduced to **μ ≪ 1** (typically 0.1 to 0.5). Such pulses are called **weak coherent pulses**.
- For μ = 0.1: P(0) = 0.905, P(1) = 0.090, P(n ≥ 2) ≈ 0.005. Most pulses are empty, but **non-empty pulses almost always contain exactly one photon** (multi-photon pulses are about 5% of non-empty ones).
- The **attenuation** in decibels is 10 log_{10}(P_{in}/P_{out}).

Limitation: a few pulses still contain two or more photons, which an eavesdropper could exploit; protocols such as **decoy-state QKD** handle this.

:::note Example 4 (required attenuation)
A 1 mW laser at 1550 nm emits pulses at 1 MHz. How much attenuation (in dB) is needed to give a mean of 0.1 photon per pulse?
Photon energy = hc/λ = 1.9878 × 10^{−25}/1.55 × 10^{−6} = 1.282 × 10^{−19} J
Photons per second at 1 mW: 10^{−3}/1.282 × 10^{−19} = 7.8 × 10^{15}
Required: 0.1 photon/pulse × 10^{6} pulses/s = 10^{5} photons/s
Attenuation = 10 log_{10}(7.8 × 10^{15}/10^{5}) = 10 log_{10}(7.8 × 10^{10}) = **108.9 dB**
:::

# 4.6 Optical Modulators: Pockels and Kerr Effects

An **optical modulator** changes the intensity, phase or polarisation of light by an applied electric signal; it is how data is written onto light in fibre-optic links. Most fast modulators use the **electro-optic effect**: a change in the refractive index of a material caused by an electric field E.

| Feature | Pockels effect (linear electro-optic) | Kerr effect (quadratic electro-optic) |
|---|---|---|
| Change in refractive index | Δn ∝ E (proportional to the field) | Δn ∝ E^{2} (proportional to the square of the field) |
| Materials | Crystals without a centre of symmetry: lithium niobate (LiNbO_{3}), KDP, GaAs | All materials, including isotropic liquids and glasses (nitrobenzene, Kerr cell) |
| Typical relation | Δn = (1/2) n^{3} r E (r = electro-optic coefficient) | Δn = λ K E^{2} (K = Kerr constant) |
| Speed and voltage | Very fast (tens of GHz), moderate voltages | Fast, but needs high fields |
| Uses | Telecom intensity and phase modulators, Q-switching, Pockels cells | Kerr cell shutters, ultrafast optical switching, mode-locking (optical Kerr effect) |

**Working of an electro-optic intensity modulator:** a Pockels crystal is placed between crossed polarisers. The applied voltage makes the crystal birefringent, so the light passing through it acquires a phase difference between two polarisation components and its polarisation changes. The second polariser converts this into a change in intensity. The voltage that gives a phase difference of π (light fully transmitted) is the **half-wave voltage V_{π}**. In integrated optics the same effect is used in one arm of a **Mach-Zehnder interferometer** (Section 4.9) to make a high-speed modulator.

# 4.7 Photodetectors

A **photodetector** changes light into an electrical signal. An ordinary photodiode cannot register a single photon, because one photon produces only one electron-hole pair, far below the electronic noise. Detectors with a **large internal gain** are needed for very weak light.

## 4.7.1 Photomultiplier tube (PMT)

**Principle:** the **photoelectric effect** followed by **secondary electron emission**. One photon gives one electron, and this electron is multiplied about a million times.

:::fig Photomultiplier tube with six dynodes
type: draw
size: 460 135
poly 360.0 90.6 358.4 96.6 354.0 101 348.0 102.6 72.0 102.6 66.0 101 61.6 96.6 60.0 90.6 60.0 50.6 61.6 44.6 66.0 40.2 72.0 38.6 348.0 38.6 354.0 40.2 358.4 44.6 360.0 50.6 thin fill=white
line 76.0 46.6 76.0 94.6 thick
poly 344.0 50.6 349.0 50.6 349.0 90.6 344.0 90.6 thin fill=grey
pline 105.0 57.6 118.0 52.6 131.0 57.6 thick
pline 139.0 83.6 152.0 88.6 165.0 83.6 thick
pline 173.0 57.6 186.0 52.6 199.0 57.6 thick
pline 207.0 83.6 220.0 88.6 233.0 83.6 thick
pline 241.0 57.6 254.0 52.6 267.0 57.6 thick
pline 275.0 83.6 288.0 88.6 301.0 83.6 thick
line 76.0 70.6 118.0 54.6 red
line 117.0 54.6 149.9 86.6 red
line 119.0 54.6 154.1 86.6 red
line 150.1 86.6 181.8 54.6 red
line 152.0 86.6 186.0 54.6 red
line 153.9 86.6 190.2 54.6 red
line 183.1 54.6 213.8 86.6 red
line 185.0 54.6 217.9 86.6 red
line 187.0 54.6 222.1 86.6 red
line 188.9 54.6 226.2 86.6 red
line 217.1 86.6 247.8 54.6 red
line 219.0 86.6 251.9 54.6 red
line 221.0 86.6 256.1 54.6 red
line 222.9 86.6 260.2 54.6 red
line 251.1 54.6 281.8 86.6 red
line 253.0 54.6 285.9 86.6 red
line 255.0 54.6 290.1 86.6 red
line 256.9 54.6 294.2 86.6 red
line 284.2 86.6 343.0 61 red
line 286.7 86.6 343.0 67.4 red
line 289.3 86.6 343.0 73.8 red
line 291.8 86.6 343.0 80.2 red
arrow 26.0 70.6 70.0 70.6 gold
text 24.0 76 "photon" left size=6.8
pline 76.0 22.6 88.0 22.6 89.5 25.2 92.5 20 95.5 25.2 98.5 20 101.5 25.2 104.5 20 106.0 22.6 118.0 22.6 navy
pline 118.0 22.6 126.0 22.6 127.5 25.2 130.5 20 133.5 25.2 136.5 20 139.5 25.2 142.5 20 144.0 22.6 152.0 22.6 navy
pline 152.0 22.6 160.0 22.6 161.5 25.2 164.5 20 167.5 25.2 170.5 20 173.5 25.2 176.5 20 178.0 22.6 186.0 22.6 navy
pline 186.0 22.6 194.0 22.6 195.5 25.2 198.5 20 201.5 25.2 204.5 20 207.5 25.2 210.5 20 212.0 22.6 220.0 22.6 navy
pline 220.0 22.6 228.0 22.6 229.5 25.2 232.5 20 235.5 25.2 238.5 20 241.5 25.2 244.5 20 246.0 22.6 254.0 22.6 navy
pline 254.0 22.6 262.0 22.6 263.5 25.2 266.5 20 269.5 25.2 272.5 20 275.5 25.2 278.5 20 280.0 22.6 288.0 22.6 navy
pline 288.0 22.6 308.0 22.6 309.5 25.2 312.5 20 315.5 25.2 318.5 20 321.5 25.2 324.5 20 326.0 22.6 346.0 22.6 navy
line 76.0 38.6 76.0 22.6 thin
line 76.0 46.6 76.0 38.6 thin
line 346.0 50.6 346.0 38.6 thin
line 346.0 38.6 346.0 22.6 thin
line 118.0 22.6 118.0 38.6 thin
line 118.0 38.6 118.0 52.6 cons
line 152.0 22.6 152.0 38.6 thin
line 152.0 38.6 152.0 88.6 cons
line 186.0 22.6 186.0 38.6 thin
line 186.0 38.6 186.0 52.6 cons
line 220.0 22.6 220.0 38.6 thin
line 220.0 38.6 220.0 88.6 cons
line 254.0 22.6 254.0 38.6 thin
line 254.0 38.6 254.0 52.6 cons
line 288.0 22.6 288.0 38.6 thin
line 288.0 38.6 288.0 88.6 cons
line 346.0 22.6 372.0 22.6 navy
text 376.0 20 "to +HV" left size=6.8
line 76.0 22.6 56.0 22.6 navy
text 52.0 20 "−HV" right size=6.8
line 349.0 78.6 392.0 78.6 navy
text 396.0 76 "output pulse" left size=6.8
line 76.0 86.6 50.0 114.6 thin
dot 76.0 86.6
text 50.0 117 "photocathode" center size=6.8
line 152.0 90.6 170.0 120.6 thin
dot 152.0 90.6
text 170.0 123 "dynodes D_{1} to D_{6}" center size=6.8
line 346.5 86.6 330.0 120.6 thin
dot 346.5 86.6
text 330.0 123 "anode" center size=6.8
line 290.0 102.6 262.0 120.6 thin
dot 290.0 102.6
text 262.0 123 "evacuated tube" center size=6.8
text 211.0 7 "voltage divider: each dynode about 100 V higher" center size=6.6
:::

**Construction:** an evacuated glass tube with a **photocathode** (a thin layer of an alkali compound such as Cs-Sb or a bialkali with a low work function), a chain of 8 to 14 **dynodes** and an **anode**. A resistor chain (voltage divider) keeps each dynode about 100 V more positive than the one before it.

**Working:**

1. A photon hits the photocathode and sets free a **photoelectron** (only if hν is larger than the work function φ).
2. The electric field accelerates the electron to the first dynode. It hits it with about 100 eV and knocks out δ = 3 to 6 **secondary electrons**.
3. These electrons go to the next dynode and are multiplied again, and so on.
4. The anode collects the electron avalanche and gives a short current pulse (a few nanoseconds).

**Gain: G = δ^{n}** (δ = secondary electrons per incident electron, n = number of dynodes)

**Quantum efficiency:** η = (number of photoelectrons)/(number of incident photons), usually 20 to 35 %.

:::note Example 5 (gain of a photomultiplier)
A PMT has 10 dynodes, and each electron sets free 4 secondary electrons. Find the gain. One photoelectron gives a pulse of 5 ns. Find the charge and the mean current of the pulse.
G = δ^{n} = 4^{10} = **1.05 × 10^{6}**
Q = Ge = 1.05 × 10^{6} × 1.602 × 10^{−19} = **1.68 × 10^{−13} C**;  I = Q/t = 1.68 × 10^{−13}/5 × 10^{−9} = **33.6 μA**
Such a current is easily measured, so single photons can be counted.
:::

**Uses:** scintillation counters, gamma cameras in hospitals, spectrometers, astronomy. **Limitations:** high voltage (about 1000 V), glass tube breaks easily, large, disturbed by magnetic fields, dark current.

## 4.7.2 Single-Photon Avalanche Diode (SPAD)

- A SPAD is an **avalanche photodiode biased above its breakdown voltage** (**Geiger mode**).
- In this state, a **single absorbed photon** creates an electron-hole pair that triggers a **self-sustaining avalanche** of impact ionisation, producing a large, easily detected current pulse (milliamperes).
- A **quenching circuit** (passive resistor or active circuit) then lowers the bias below breakdown to stop the avalanche and resets the diode. During this **dead time** (tens of nanoseconds) the SPAD cannot detect another photon.
- Silicon SPADs work well in the visible (detection efficiency up to about 70%); InGaAs SPADs work at telecom wavelengths. Limitations: **dark counts** (thermally generated avalanches) and **afterpulsing**.

| Feature | Photomultiplier tube | SPAD |
|---|---|---|
| Principle | Photoelectric effect + secondary emission | Avalanche in a p-n junction (Geiger mode) |
| Construction | Vacuum tube with dynodes | Small semiconductor chip |
| Voltage | About 1000 V | About 20 to 200 V |
| Gain | 10^{6} to 10^{7} (output is proportional to the number of photons) | One large pulse for one or more photons |
| Efficiency | 20 to 35 % | 50 to 70 % (silicon, visible light) |
| Sensitive area | Large (some cm^{2}) | Very small (μm to mm) |
| Magnetic field | Disturbs it | No influence |

# 4.8 Optical Fibres

## 4.8.1 Structure and principle

An optical fibre is a thin, flexible strand of glass or plastic that guides light by **total internal reflection (TIR)**. It has three parts:

- **Core:** the central region (refractive index n_{1}) that carries the light.
- **Cladding:** surrounds the core, with a slightly **lower** refractive index n_{2} < n_{1}, so that light striking the core-cladding boundary at more than the critical angle is totally internally reflected.
- **Buffer jacket:** a plastic coating that protects the fibre from moisture and mechanical damage.

:::fig Structure of an optical fibre
type: layers
labelw: 120
Buffer jacket | protective plastic coating | grey
Cladding (n2) | lower refractive index; confines light by TIR | cream
Core (n1 greater than n2) | carries the light | blue
:::

## 4.8.2 Derivation of numerical aperture

Let a ray enter the core from a medium of index n_{0} (air, n_{0} = 1) at angle θ_{0} to the fibre axis, refract into the core at angle θ_{r}, and strike the core-cladding interface at angle (90° − θ_{r}).

At the entrance face (Snell's law):  n_{0} sin θ_{0} = n_{1} sin θ_{r}   ... (1)

For the ray to be totally internally reflected, the angle at the core-cladding boundary must be at least the critical angle θ_{c}, where sin θ_{c} = n_{2}/n_{1}. The **largest** entrance angle θ_{0} (the **acceptance angle**) corresponds to (90° − θ_{r}) = θ_{c}, i.e. sin θ_{r} = cos θ_{c}. Then from (1):

n_{0} sin θ_{0} = n_{1} cos θ_{c} = n_{1} √(1 − sin^{2}θ_{c}) = n_{1} √(1 − n_{2}^{2}/n_{1}^{2}) = √(n_{1}^{2} − n_{2}^{2})

The **numerical aperture** is defined as NA = n_{0} sin θ_{0}. For a fibre in air (n_{0} = 1):

**NA = sin θ_{0} = √(n_{1}^{2} − n_{2}^{2})**

Using the **relative refractive index difference Δ = (n_{1} − n_{2})/n_{1}**, for small Δ: **NA ≈ n_{1}√(2Δ)**. The **acceptance cone** has half-angle θ_{0}: only light entering within this cone is guided. NA measures the **light-gathering ability** of the fibre.

## 4.8.3 V-number and number of modes

A **mode** is a particular pattern (path) in which light can propagate in the fibre. The number of modes is determined by the **normalised frequency (V-number)**:

**V = (2πa/λ) NA = (2πa/λ) √(n_{1}^{2} − n_{2}^{2})**

where a is the core radius and λ the wavelength in vacuum.

- If **V < 2.405**, only one mode propagates: a **single-mode fibre** (small core, about 8-10 μm diameter; used for long-distance, high-bandwidth links).
- If V > 2.405 the fibre is **multimode**. The approximate number of modes is **N ≈ V^{2}/2** for a **step-index** fibre and **N ≈ V^{2}/4** for a **graded-index** fibre.

## 4.8.4 Losses in optical fibres (attenuation)

The power in a fibre decreases with distance. The **attenuation** is expressed in decibels per kilometre:

**α = (10/L) log_{10}(P_{in}/P_{out})**   dB/km

| Loss mechanism | Cause | Remedy |
|---|---|---|
| Absorption | Intrinsic absorption by silica (UV and IR); impurities such as OH^{−} ions and transition-metal ions | Ultra-pure glass; operate in low-loss windows (1310 and 1550 nm) |
| Rayleigh scattering | Microscopic density fluctuations in the glass; loss ∝ 1/λ^{4} | Use longer wavelengths |
| Bending losses | Macrobends (sharp bends, light escapes when TIR fails) and microbends (tiny kinks) | Careful laying and good cabling |
| Connector and splice losses | Misalignment, gaps, end-face reflections | Fusion splicing, precision connectors |

Modern silica fibre has a minimum loss of about **0.2 dB/km at 1550 nm**.

:::note Example 6 (NA, acceptance angle, V-number)
A step-index fibre has n_{1} = 1.50, n_{2} = 1.47 and core radius 25 μm. Find NA, acceptance angle, Δ, V-number at 1.3 μm and the approximate number of modes.
NA = √(1.50^{2} − 1.47^{2}) = √(2.2500 − 2.1609) = √0.0891 = **0.2985**
θ_{0} = sin^{−1}(0.2985) = **17.37°**;  Δ = (1.50 − 1.47)/1.50 = **0.02**
V = (2π × 25 × 10^{−6}/1.3 × 10^{−6}) × 0.2985 = 120.8 × 0.2985 = **36.1**
Number of modes ≈ V^{2}/2 = 36.1^{2}/2 ≈ **650** (multimode)
:::

:::note Example 7 (single-mode condition)
For the fibre of Example 6, what is the largest core radius that keeps it single-mode at 1.3 μm?
V < 2.405 ⇒ a < 2.405 λ/(2π NA) = 2.405 × 1.3 × 10^{−6}/(2π × 0.2985) = **1.67 μm**
(This is why single-mode fibres use a smaller index difference: with a lower NA, a larger core of about 4-5 μm radius is possible.)
:::

:::note Example 8 (attenuation)
A signal of 10 mW is launched into a fibre and 6 mW comes out after 5 km. Find the attenuation in dB/km.
α = (10/5) log_{10}(10/6) = 2 × 0.2218 = **0.44 dB/km**
:::

# 4.9 Mach-Zehnder Interferometer

**Construction:** a **Mach-Zehnder interferometer (MZI)** uses two **beam splitters** (BS1, BS2) and two **mirrors** (M1, M2). BS1 divides the input beam into two arms; the mirrors redirect the beams so that they meet again at BS2, where they interfere; two detectors D1 and D2 record the two outputs.

:::fig Mach-Zehnder interferometer
type: hub
lefttitle: Input
righttitle: Outputs
left: Laser or single photon
center: Beam splitter BS1 | splits light into two arms | cream
center: Arms via mirrors M1, M2 | phase difference Δφ between arms | green
center: Beam splitter BS2 | recombines; interference | cream
right: Detector D1, Detector D2
:::

**Working:** if the two arms differ in optical path by ΔL, the phase difference is Δφ = (2π/λ)ΔL (or it is changed by a phase shifter in one arm). With 50:50 beam splitters the output intensities are

**I_{1} = I_{0} cos^{2}(Δφ/2),   I_{2} = I_{0} sin^{2}(Δφ/2)**

so the light switches between the two outputs as Δφ changes, and the total I_{1} + I_{2} = I_{0} is conserved.

**Applications:**

- **Electro-optic (Mach-Zehnder) modulators:** a Pockels crystal (LiNbO_{3}) in one arm changes Δφ with voltage, switching the output on and off at tens of GHz: the standard modulator in fibre-optic communication.
- **Sensors:** changes in temperature, pressure, gas concentration or strain in one arm shift the fringes (refractive-index and flow measurements).
- **Quantum optics:** a single photon sent into an MZI still produces interference: it behaves as if it travelled both arms (wave-particle duality and complementarity, Module 1). MZIs are building blocks of photonic quantum circuits and QKD systems.

:::note Example 9
In a Mach-Zehnder interferometer with λ = 633 nm, the path difference between the arms is increased by 158 nm. Find the change in phase difference and the fraction of light at output D1 (initially all at D1).
Δφ = (2π/λ)ΔL = 2π × 158/633 = 1.568 rad ≈ π/2
I_{1}/I_{0} = cos^{2}(Δφ/2) = cos^{2}(π/4) = **0.5**: the light is now shared equally between the two outputs.
:::

# Quick Revision

:::panel
- Three processes: absorption B_{12}ρN_{1}, spontaneous emission A_{21}N_{2}, stimulated emission B_{21}ρN_{2} (identical photon).
- Equilibrium + Boltzmann + Planck ⇒ B_{12} = B_{21}, A_{21}/B_{21} = 8πhν^{3}/c^{3}; ρ = (A_{21}/B_{21})/(e^{hν/kT} − 1).
- Lasing needs population inversion, pumping, metastable state, optical resonator, gain greater than loss.
- Laser types: solid (ruby, Nd:YAG), gas (He-Ne, CO_{2}), dye, semiconductor, fibre.
- Diode laser: heavily doped p-n junction, forward bias, recombination, cleaved facets as mirrors, threshold current; λ = hc/E_{g} (GaAs ≈ 868 nm).
- Weak coherent pulses: attenuate a laser to μ ≪ 1 photon per pulse; Poisson P(n) = e^{−μ}μ^{n}/n!.
- Pockels: Δn ∝ E (LiNbO_{3}, KDP). Kerr: Δn ∝ E^{2} (liquids, glasses). Used in modulators, Q-switches.
- PMT: photoelectric effect + secondary emission, gain G = δ^{n} (about 10^{6}). SPAD: Geiger-mode avalanche, quenching, dead time, dark counts.
- Fibre: NA = √(n_{1}^{2} − n_{2}^{2}) = sin θ_{0} ≈ n_{1}√(2Δ); V = (2πa/λ)NA; single-mode if V < 2.405; modes ≈ V^{2}/2 (step), V^{2}/4 (graded). Loss α = (10/L) log(P_{in}/P_{out}); absorption, scattering (∝ 1/λ^{4}), bending, connectors.
- MZI: two beam splitters + mirrors; I_{1} = I_{0}cos^{2}(Δφ/2); modulators, sensors, single-photon interference.
:::

# 4.10 Important Exam Questions

:::panel
1. Explain the three processes of interaction of radiation with matter. Derive the expression for energy density in terms of Einstein's coefficients.
2. What are the prerequisites for lasing action? Explain population inversion, pumping, metastable state and optical resonator.
3. Classify lasers by active medium with examples.
4. Explain the construction and working of a semiconductor diode laser.
5. How are attenuators used to make single-photon sources? Explain weak coherent pulses.
6. Explain the Pockels and Kerr effects and their use in optical modulators.
7. Explain the construction and working of a photomultiplier tube and of a single-photon avalanche diode. Compare them.
8. Derive an expression for the numerical aperture of an optical fibre. Define V-number and number of modes.
9. Discuss the losses in optical fibres.
10. Explain the Mach-Zehnder interferometer and its applications.
11. Numerical: NA and acceptance angle from n_{1}, n_{2}; V-number and number of modes; attenuation in dB/km; wavelength of a diode laser from E_{g}.
:::
