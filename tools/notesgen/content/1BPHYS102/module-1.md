---
code: 1BPHYS102
subject: Quantum Physics and Applications
scheme: VTU 2025 Scheme
module: 1
title: Quantum Mechanics
syllabus: de Broglie hypothesis, Heisenberg's uncertainty principle and its application (broadening of spectral lines), principle of complementarity, wave function, time-independent Schrödinger wave equation (derivation), physical significance of a wave function and Born interpretation, expectation value and its physical significance, eigenfunctions and eigenvalues, particle inside a one-dimensional infinite potential well, role of higher dimensions (qualitative), waveforms and probabilities, particle inside a finite potential well and quantum tunneling, numerical problems. (Text: Sharma and Sharma, Engineering Physics, Pearson; Kakani, Engineering Physics, CBS; Ref: Beiser, Concepts of Modern Physics; Griffiths, Introduction to Quantum Mechanics)
---

# 1.1 Introduction: Wave-Particle Duality

Classical physics treats **particles** (with definite position and momentum) and **waves** (spread out, showing interference and diffraction) as completely different things. Experiments in the early 1900s showed that nature does not respect this division:

- **Light behaves as particles** in the photoelectric effect and Compton scattering: it is absorbed and emitted in packets (photons) of energy E = hν and momentum p = h/λ.
- **Light behaves as a wave** in interference, diffraction and polarisation.
- **Electrons behave as waves:** Davisson and Germer (1927) observed diffraction of electrons by a nickel crystal, exactly as for X-rays.

This **wave-particle duality** is the starting point of quantum mechanics. The constants used in the numerical problems of this module are:

| Constant | Symbol | Value |
|---|---|---|
| Planck's constant | h | 6.626 × 10^{−34} J s  (ħ = h/2π = 1.055 × 10^{−34} J s) |
| Mass of electron | m_{e} | 9.11 × 10^{−31} kg |
| Mass of proton / neutron | m_{p} | 1.673 × 10^{−27} kg |
| Charge of electron | e | 1.602 × 10^{−19} C  (1 eV = 1.602 × 10^{−19} J) |
| Speed of light | c | 3 × 10^{8} m/s |
| Boltzmann constant | k | 1.38 × 10^{−23} J/K |

# 1.2 de Broglie Hypothesis

In 1924 Louis de Broglie proposed that, just as light has particle properties, **every moving material particle has a wave associated with it**. The wavelength of this **matter wave** (de Broglie wave) is

**λ = h/p = h/(mv)**

where p = mv is the momentum of the particle.

## 1.2.1 de Broglie wavelength in terms of energy

If the particle has kinetic energy E = (1/2)mv^{2} = p^{2}/2m, then p = √(2mE) and

**λ = h/√(2mE)**

For an **electron accelerated through a potential difference V**, E = eV, so

**λ = h/√(2m_{e}eV) = 1.226/√V nm**   (V in volts)

For a particle in thermal equilibrium at temperature T (such as a thermal neutron), E = (3/2)kT, so λ = h/√(3mkT).

## 1.2.2 Properties of matter waves

- The **lighter** the particle, the **longer** its de Broglie wavelength; the **faster** it moves, the **shorter** the wavelength.
- Matter waves are **not electromagnetic waves**: they are associated with any particle, charged or not (neutrons diffract too).
- A particle at rest (v = 0) would have an infinite wavelength: matter waves are produced only by **moving** particles.
- The **phase velocity** of a matter wave is c^{2}/v, greater than c; it carries no information. The **group velocity** of the wave packet equals the particle velocity v.
- Matter waves are significant only for **microscopic** particles; for everyday objects λ is far too small to observe.

## 1.2.3 Experimental verification: the Davisson-Germer experiment

In 1927 Davisson and Germer directed a beam of electrons, accelerated through 54 V, onto a nickel crystal and measured the intensity of electrons scattered at different angles. They found a sharp **maximum at a scattering angle of 50°**, exactly like the diffraction maximum of X-rays from the same crystal. Using the Bragg-type condition for the surface atoms (spacing d = 2.15 Å), the measured wavelength is λ = d sin 50° = 2.15 × 0.766 = **1.65 Å**, while de Broglie's formula predicts λ = 1.226/√54 nm = **1.67 Å**. The close agreement **confirmed the wave nature of electrons**. (G. P. Thomson obtained electron diffraction rings through thin metal foils in the same year.)

:::fig Davisson-Germer experiment
type: flow
Electron gun | electrons accelerated through 54 V | blue
Nickel crystal | regular array of atoms (d = 2.15 Å) | cream
Detector at angle φ | intensity peak at 50° | green
Result | λ = 1.65 Å matches h/p = 1.67 Å | pink
:::

:::note Example 1
Find the de Broglie wavelength of an electron accelerated through a potential difference of 100 V.
λ = 1.226/√V nm = 1.226/√100 nm = **0.1226 nm** (comparable to atomic spacings, which is why electrons diffract in crystals).
:::

:::note Example 2
Find the de Broglie wavelength of a cricket ball of mass 0.1 kg moving at 10 m/s.
λ = h/(mv) = 6.626 × 10^{−34}/(0.1 × 10) = **6.63 × 10^{−34} m**, far smaller than any measurable length. Wave nature of everyday objects is unobservable.
:::

:::note Example 3
Find the de Broglie wavelength of a proton with kinetic energy 1 MeV.
E = 1 × 10^{6} × 1.602 × 10^{−19} = 1.602 × 10^{−13} J
λ = h/√(2mE) = 6.626 × 10^{−34}/√(2 × 1.673 × 10^{−27} × 1.602 × 10^{−13}) = 6.626 × 10^{−34}/(2.315 × 10^{−20}) = **2.86 × 10^{−14} m**
:::

:::note Example 4 (thermal neutron)
Find the de Broglie wavelength of a thermal neutron at 300 K (mass 1.675 × 10^{−27} kg).
λ = h/√(3mkT) = 6.626 × 10^{−34}/√(3 × 1.675 × 10^{−27} × 1.38 × 10^{−23} × 300) = 6.626 × 10^{−34}/4.561 × 10^{−24} = **1.45 × 10^{−10} m = 1.45 Å**
(Comparable to interatomic spacing: thermal neutrons are used to study crystal structures.)
:::

:::note Example 5 (same kinetic energy)
An electron and a proton have the same kinetic energy. Find the ratio of their de Broglie wavelengths.
λ = h/√(2mE) ⇒ λ_{e}/λ_{p} = √(m_{p}/m_{e}) = √(1.673 × 10^{−27}/9.11 × 10^{−31}) = √1836 = **42.9**
The lighter electron has the much longer wavelength.
:::

# 1.3 Heisenberg's Uncertainty Principle

**Statement:** it is impossible to determine **simultaneously** and **exactly** both the position and the momentum of a particle. The product of the uncertainties is at least ħ/2:

**Δx · Δp ≥ ħ/2 = h/4π**

where Δx is the uncertainty in position and Δp the uncertainty in momentum (along the same direction). Similar relations hold for other pairs of quantities:

**ΔE · Δt ≥ ħ/2**   (energy and time)        **ΔL · Δθ ≥ ħ/2**   (angular momentum and angle)

The principle is **not** due to imperfect instruments: it is a fundamental property of matter waves. A wave packet that is sharply localised (small Δx) must be built from many wavelengths, i.e. a wide spread of momenta (large Δp).

:::fig Wave packet: the trade-off between position and momentum
type: cards
cols: 2
Localised wave packet | small Δx; many wavelengths combined; large Δp | blue
Long wave train | single wavelength; small Δp; position spread out, large Δx | cream
:::

## 1.3.1 Application: broadening of spectral lines

An atom stays in an excited state only for a short time, its **lifetime** Δt (typically about 10^{−8} s), before it emits a photon and returns to a lower state. Because the time available is finite, the **energy of the excited state is uncertain** by

ΔE ≥ ħ/(2Δt)

So the emitted photons do not all have exactly the same frequency. The spread in frequency is Δν = ΔE/h ≥ 1/(4πΔt). This gives every spectral line a **natural width**: spectral lines are not infinitely sharp but are **broadened**. Shorter lifetimes give broader lines; a ground state (infinite lifetime) has a perfectly sharp energy.

:::note Example 6 (natural line width)
An excited state has a lifetime of 10^{−8} s and emits light of wavelength 500 nm. Find the minimum uncertainty in frequency and in wavelength.
Δν ≥ 1/(4πΔt) = 1/(4π × 10^{−8}) = **7.96 × 10^{6} Hz** (about 8 MHz)
From ν = c/λ: Δλ = λ^{2}Δν/c = (500 × 10^{−9})^{2} × 7.96 × 10^{6}/(3 × 10^{8}) = **6.6 × 10^{−15} m**
:::

:::note Example 7
The speed of an electron is measured to be 300 m/s with an uncertainty of 0.01%. Find the minimum uncertainty in its position.
Δv = 0.01% of 300 = 0.03 m/s; Δp = mΔv = 9.11 × 10^{−31} × 0.03 = 2.733 × 10^{−32} kg m/s
Δx ≥ h/(4πΔp) = 6.626 × 10^{−34}/(4π × 2.733 × 10^{−32}) = **1.93 × 10^{−3} m ≈ 1.93 mm**
:::

**Another application (non-existence of electrons in the nucleus):** if an electron were confined in a nucleus (Δx ≈ 10^{−14} m), its momentum uncertainty would be Δp ≥ ħ/(2Δx) ≈ 5.3 × 10^{−21} kg m/s, corresponding to an energy of several MeV. Electrons emitted in β-decay have much less energy, so electrons cannot exist inside the nucleus.

# 1.4 Principle of Complementarity

Proposed by **Niels Bohr**, the principle of complementarity states that **the wave and particle aspects of a quantum object are complementary**: both are needed for a complete description, but **no single experiment can show both at the same time**.

- In a double-slit experiment with electrons, an **interference pattern** appears (wave behaviour) as long as we do not know which slit each electron passed through.
- If we place a detector to find **which slit** the electron went through (particle behaviour), the interference pattern **disappears**.

The experiment we choose decides which aspect we observe. Complementarity is closely related to the uncertainty principle.

# 1.5 The Wave Function and its Physical Significance

The state of a quantum particle is described by a **wave function** ψ(x, y, z, t), the amplitude of its matter wave. ψ is in general a **complex** quantity and by itself has **no direct physical meaning**.

**Born interpretation:** Max Born proposed that **|ψ|^{2} = ψ*ψ is the probability density**: the probability of finding the particle in a small volume dV around a point is |ψ|^{2} dV. In one dimension, the probability of finding the particle between x and x + dx is |ψ(x)|^{2} dx. Since the particle must be somewhere,

**∫ |ψ|^{2} dx = 1**   (over all space: the **normalisation condition**)

A wave function satisfying this is **normalised**.

**Conditions for an acceptable (well-behaved) wave function:**

- ψ must be **single-valued** (one probability at each point).
- ψ must be **finite** everywhere (including at infinity).
- ψ and its first derivative dψ/dx must be **continuous** (except where the potential is infinite).
- ψ must be **square-integrable** (normalisable): ∫|ψ|^{2} dx is finite.

# 1.6 Time-Independent Schrödinger Wave Equation

## 1.6.1 Derivation

Consider a particle of mass m moving along x with total energy E in a region where the potential energy is V(x). Its matter wave can be represented by

ψ(x, t) = A e^{i(kx − ωt)}

where k = 2π/λ is the wave number. Differentiating twice with respect to x:

**d^{2}ψ/dx^{2} = −k^{2}ψ = −(4π^{2}/λ^{2})ψ**   ... (1)

From de Broglie's relation λ = h/p, so 4π^{2}/λ^{2} = 4π^{2}p^{2}/h^{2} = p^{2}/ħ^{2}. The total energy is E = p^{2}/2m + V, so

**p^{2} = 2m(E − V)**   ... (2)

Substituting (2) in (1):

d^{2}ψ/dx^{2} = −(2m(E − V)/ħ^{2}) ψ

**d^{2}ψ/dx^{2} + (2m/ħ^{2})(E − V)ψ = 0**   (time-independent Schrödinger equation in one dimension)

Using h instead of ħ: d^{2}ψ/dx^{2} + (8π^{2}m/h^{2})(E − V)ψ = 0. In three dimensions, ∇^{2}ψ + (2m/ħ^{2})(E − V)ψ = 0.

:::fig Steps in deriving the time-independent Schrödinger equation
type: flow
Matter wave | ψ = A exp(i(kx − ωt)) | blue
Differentiate twice | d²ψ/dx² = −k²ψ | cream
de Broglie | k = p/ħ | green
Energy | p² = 2m(E − V) | pink
Result | d²ψ/dx² + (2m/ħ²)(E − V)ψ = 0 | lav
:::

## 1.6.2 Operators, eigenfunctions and eigenvalues

In quantum mechanics, every measurable quantity (observable) is represented by an **operator**. The main ones in one dimension are:

| Quantity | Operator |
|---|---|
| Position x | multiply by x |
| Momentum p | −iħ d/dx |
| Kinetic energy p^{2}/2m | −(ħ^{2}/2m) d^{2}/dx^{2} |
| Total energy (Hamiltonian) H | −(ħ^{2}/2m) d^{2}/dx^{2} + V(x) |

If an operator acting on a function gives a **constant times the same function**, the function is an **eigenfunction** of the operator and the constant is the corresponding **eigenvalue**:

**Operator(ψ) = (eigenvalue) × ψ**

The Schrödinger equation is itself an eigenvalue equation: **Hψ = Eψ**. The allowed energies E are the eigenvalues of H and the corresponding wave functions are the eigenfunctions. Measuring an observable always gives one of its eigenvalues.

:::note Example 8
Show that ψ = e^{ikx} is an eigenfunction of the momentum operator and find the eigenvalue.
(−iħ d/dx) e^{ikx} = −iħ(ik) e^{ikx} = ħk e^{ikx}
So ψ is an eigenfunction with eigenvalue **p = ħk = h/λ** (de Broglie's relation). By contrast, sin kx is not an eigenfunction of momentum, since d/dx(sin kx) = k cos kx is not a multiple of sin kx.
:::

## 1.6.3 Expectation value

The **expectation value** of a quantity is the **average** of the results of a large number of measurements made on identical systems in the same state ψ. For position and for any observable with operator A:

**⟨x⟩ = ∫ ψ* x ψ dx**,   **⟨A⟩ = ∫ ψ* (A ψ) dx**   (for a normalised ψ)

**Physical significance:** quantum mechanics predicts only probabilities for a single measurement, but the expectation value is a definite number that can be compared with experiment, playing the role of the classical value of the quantity.

# 1.7 Particle in a One-Dimensional Infinite Potential Well

## 1.7.1 Energy eigenvalues and eigenfunctions

Consider a particle of mass m confined to move along x between two infinitely high walls at x = 0 and x = a:

**V(x) = 0 for 0 < x < a;   V(x) = ∞ for x ≤ 0 and x ≥ a**

Since the walls are infinitely high, the particle cannot be outside: **ψ = 0 for x ≤ 0 and x ≥ a**. Inside, V = 0 and the Schrödinger equation is

d^{2}ψ/dx^{2} + k^{2}ψ = 0, where **k^{2} = 2mE/ħ^{2}**

Its general solution is **ψ(x) = A sin kx + B cos kx**. Applying the boundary conditions:

- At x = 0, ψ = 0 ⇒ 0 = A(0) + B(1) ⇒ **B = 0**, so ψ = A sin kx.
- At x = a, ψ = 0 ⇒ A sin ka = 0. A ≠ 0 (otherwise ψ = 0 everywhere), so sin ka = 0 ⇒ **ka = nπ**, n = 1, 2, 3, ...

Hence k = nπ/a, and from k^{2} = 2mE/ħ^{2}:

**E_{n} = n^{2}π^{2}ħ^{2}/(2ma^{2}) = n^{2}h^{2}/(8ma^{2})**,   n = 1, 2, 3, ...

**Normalisation:** ∫ from 0 to a of A^{2} sin^{2}(nπx/a) dx = A^{2}(a/2) = 1 ⇒ A = √(2/a). Therefore the normalised eigenfunctions are

**ψ_{n}(x) = √(2/a) sin(nπx/a)**

**Conclusions:** the energy is **quantised** (only discrete values allowed) and increases as n^{2}; E_{2} = 4E_{1}, E_{3} = 9E_{1}. n = 0 is not allowed (ψ would be zero everywhere), so the lowest energy E_{1} = h^{2}/8ma^{2} is **not zero**: this **zero-point energy** is a consequence of the uncertainty principle. The smaller the box, the larger the energies.

## 1.7.2 Waveforms and probabilities

| State | Wave function ψ_{n} | Probability density \|ψ_{n}\|^{2} | Most probable positions | Nodes inside |
|---|---|---|---|---|
| n = 1 (ground state) | √(2/a) sin(πx/a) | maximum at the centre | x = a/2 | none |
| n = 2 | √(2/a) sin(2πx/a) | zero at the centre | x = a/4, 3a/4 | x = a/2 |
| n = 3 | √(2/a) sin(3πx/a) | three peaks | x = a/6, a/2, 5a/6 | x = a/3, 2a/3 |

Classically, the particle would be equally likely to be found anywhere in the box. Quantum mechanically, the probability density varies with position and has **nodes** where the particle is never found. For very large n, the peaks crowd together and the average probability becomes uniform: the classical result (**correspondence principle**).

:::fig Energy levels and probability peaks in an infinite well
type: layers
labelw: 150
n = 3: E3 = 9E1 | three peaks; nodes at a/3, 2a/3 | pink
n = 2: E2 = 4E1 | two peaks at a/4, 3a/4; node at a/2 | cream
n = 1: E1 = h²/8ma² | one peak at a/2; zero-point energy | blue
:::

:::note Example 9
An electron is confined in a one-dimensional infinite well of width 1 Å (10^{−10} m). Find the first three energy levels in eV.
E_{1} = h^{2}/(8ma^{2}) = (6.626 × 10^{−34})^{2}/(8 × 9.11 × 10^{−31} × 10^{−20}) = 4.390 × 10^{−67}/7.288 × 10^{−50} = 6.02 × 10^{−18} J
E_{1} = 6.02 × 10^{−18}/1.602 × 10^{−19} = **37.6 eV**;   E_{2} = 4E_{1} = **150.4 eV**;   E_{3} = 9E_{1} = **338.4 eV**
:::

:::note Example 10 (probability)
For a particle in the ground state of an infinite well of width a, find the probability of finding it between x = 0.4a and x = 0.6a.
P = ∫ (2/a) sin^{2}(πx/a) dx = [x/a − (1/2π) sin(2πx/a)] from 0.4a to 0.6a
= (0.6 − 0.4) − (1/2π)[sin(1.2π) − sin(0.8π)] = 0.2 − (1/2π)(−0.5878 − 0.5878)
= 0.2 + 1.1756/6.2832 = 0.2 + 0.187 = **0.387** (about 39%, although the interval is only 20% of the box)
:::

:::note Example 11 (expectation value)
Find ⟨x⟩ for a particle in the ground state of the infinite well.
⟨x⟩ = ∫ from 0 to a of x (2/a) sin^{2}(πx/a) dx. Using sin^{2}θ = (1 − cos 2θ)/2:
⟨x⟩ = (1/a) ∫ x dx − (1/a) ∫ x cos(2πx/a) dx = (1/a)(a^{2}/2) − 0 = **a/2**
(The second integral is zero over a full period.) The average position is the centre of the box, as expected from symmetry.
:::

:::note Example 12 (photon from a transition)
An electron is confined in a box of width 2 nm. Find the wavelength of the photon emitted when it drops from n = 2 to n = 1.
E_{1} = h^{2}/(8ma^{2}) = 4.390 × 10^{−67}/(8 × 9.11 × 10^{−31} × 4 × 10^{−18}) = 1.506 × 10^{−20} J (0.094 eV)
ΔE = E_{2} − E_{1} = 3E_{1} = 4.518 × 10^{−20} J
λ = hc/ΔE = (6.626 × 10^{−34} × 3 × 10^{8})/4.518 × 10^{−20} = **4.4 × 10^{−6} m = 4.4 μm** (infrared)
:::

:::note Example 13 (normalising a wave function)
Normalise ψ(x) = A x(a − x) for 0 ≤ x ≤ a (ψ = 0 outside).
∫ from 0 to a of A^{2}x^{2}(a − x)^{2} dx = A^{2} a^{5}(1/3 − 2/4 + 1/5) = A^{2} a^{5}/30 = 1
⇒ **A = √(30/a^{5})**
:::

## 1.7.3 Role of higher dimensions (qualitative)

For a particle in a **three-dimensional box** with sides a, b, c, the Schrödinger equation separates and

**E = (h^{2}/8m)(n_{x}^{2}/a^{2} + n_{y}^{2}/b^{2} + n_{z}^{2}/c^{2})**,   n_{x}, n_{y}, n_{z} = 1, 2, 3, ...

For a **cubical box** (a = b = c), E = (h^{2}/8ma^{2})(n_{x}^{2} + n_{y}^{2} + n_{z}^{2}). Different combinations of quantum numbers can give the **same energy**: (1, 1, 2), (1, 2, 1) and (2, 1, 1) all have n_{x}^{2} + n_{y}^{2} + n_{z}^{2} = 6. Such levels are **degenerate** (here threefold degenerate). Extra dimensions bring more quantum numbers and degeneracy.

The **number of confined dimensions** controls the electronic properties of nanostructures: **quantum wells** (confinement in 1 dimension, used in laser diodes), **quantum wires** (2 dimensions) and **quantum dots** (all 3 dimensions, "artificial atoms" whose colour depends on their size, used in QLED displays).

# 1.8 Particle in a Finite Potential Well and Quantum Tunnelling

## 1.8.1 Finite potential well

Real potentials are finite. For a well of depth V_{0} (V = 0 inside the well of width a, V = V_{0} outside) and a particle with E < V_{0}:

- **Inside** the well the wave function is **oscillatory** (sine and cosine), as in the infinite well.
- **Outside** the well (E < V_{0}) the Schrödinger equation gives **exponentially decaying** solutions ψ ∝ e^{−αx}, with **α = √(2m(V_{0} − E))/ħ**. The wave function does **not** drop to zero at the walls: it **penetrates** a short distance (about 1/α) into the classically forbidden region.
- Because the wave "leaks" into the walls, the effective width is larger, so the energy levels are **lower** than for an infinite well of the same width, and there is only a **finite number** of bound states.

## 1.8.2 Quantum tunnelling

If the potential barrier has a **finite width** L, the decaying wave function may still be non-zero on the other side. The particle then has a **finite probability of passing through a barrier higher than its energy**: this is **quantum tunnelling**, impossible in classical physics. For a wide, high barrier the transmission probability is approximately

**T ≈ e^{−2αL}**,   with α = √(2m(V_{0} − E))/ħ

T decreases **exponentially** with barrier width L and with √(V_{0} − E), so tunnelling is important only for light particles and very thin barriers.

:::fig Quantum tunnelling through a barrier
type: flow
Incident wave | E less than V0; oscillatory | blue
Inside the barrier | exponential decay exp(−αx) | cream
Transmitted wave | smaller amplitude; T ≈ exp(−2αL) | green
:::

**Applications of tunnelling:** alpha decay of nuclei, the **tunnel diode**, the **scanning tunnelling microscope** (STM, which images individual atoms), **flash memory** (charge tunnels through thin oxide), Josephson junctions (Module 3) and nuclear fusion in the Sun.

:::note Example 14 (tunnelling probability)
An electron of energy 1 eV meets a barrier of height 5 eV. Estimate the transmission probability for barrier widths 1 nm and 0.5 nm.
V_{0} − E = 4 eV = 6.408 × 10^{−19} J
α = √(2mΔE)/ħ = √(2 × 9.11 × 10^{−31} × 6.408 × 10^{−19})/1.055 × 10^{−34} = 1.080 × 10^{−24}/1.055 × 10^{−34} = 1.02 × 10^{10} m^{−1}
L = 1 nm: 2αL = 20.5 ⇒ T ≈ e^{−20.5} ≈ **1.3 × 10^{−9}**
L = 0.5 nm: 2αL = 10.2 ⇒ T ≈ e^{−10.2} ≈ **3.6 × 10^{−5}**
Halving the width increases the probability about 28,000 times: tunnelling is extremely sensitive to barrier width (the principle of the STM).
:::

## 1.8.3 Practice problems (with answers)

:::panel
1. Find the de Broglie wavelength of an electron with kinetic energy 10 eV. Answer: 0.388 nm.
2. An electron is confined within 1 nm. Estimate its minimum kinetic energy using Δx Δp ≥ ħ/2. Answer: Δp ≈ 5.3 × 10^{−26} kg m/s, E ≈ 1.5 × 10^{−21} J ≈ 0.01 eV.
3. Find the energy of the third level of an electron in a 2 Å infinite well. Answer: E_{1} = 9.4 eV, E_{3} = 84.6 eV.
4. For the n = 2 state of a particle in a box, where is the probability density zero inside the box? Answer: at x = a/2.
5. A spectral line of wavelength 600 nm has a natural width corresponding to Δν = 10^{8} Hz. Estimate the lifetime of the excited state. Answer: Δt ≥ 1/(4πΔν) ≈ 8 × 10^{−10} s.
6. Show that for a cubical box the level (n_{x}, n_{y}, n_{z}) = (1, 2, 2) is threefold degenerate and find its energy. Answer: 9h^{2}/8ma^{2}, shared by (1, 2, 2), (2, 1, 2), (2, 2, 1).
:::

# Quick Revision

:::panel
- de Broglie: λ = h/p = h/mv = h/√(2mE); electron through V volts: λ = 1.226/√V nm; thermal particle λ = h/√(3mkT).
- Uncertainty: Δx Δp ≥ ħ/2, ΔE Δt ≥ ħ/2. Natural line width Δν ≥ 1/(4πΔt): finite lifetime broadens spectral lines. Electrons cannot exist in the nucleus.
- Complementarity: wave and particle aspects are both needed but never seen in the same experiment.
- Wave function ψ: complex; |ψ|^{2} = probability density (Born); normalised ∫|ψ|^{2}dx = 1; must be single-valued, finite, continuous (with continuous derivative), square-integrable.
- Schrödinger (time-independent): d^{2}ψ/dx^{2} + (2m/ħ^{2})(E − V)ψ = 0, from ψ = A e^{i(kx − ωt)}, k = p/ħ, p^{2} = 2m(E − V).
- Operators: p → −iħ d/dx; Hψ = Eψ. Eigenfunction: operator gives a constant times ψ. Expectation value ⟨A⟩ = ∫ψ*Aψ dx = average of many measurements.
- Infinite well: E_{n} = n^{2}h^{2}/8ma^{2}, ψ_{n} = √(2/a) sin(nπx/a); zero-point energy; (n − 1) nodes inside; ground-state peak at a/2.
- 3D box: E = (h^{2}/8ma^{2})(n_{x}^{2} + n_{y}^{2} + n_{z}^{2}); degeneracy; quantum wells, wires, dots.
- Finite well: wave penetrates walls (decay constant α = √(2m(V_{0} − E))/ħ); finite number of levels. Tunnelling T ≈ e^{−2αL}: STM, tunnel diode, alpha decay, flash memory.
:::

# 1.9 Important Exam Questions

:::panel
1. State de Broglie's hypothesis. Derive an expression for the de Broglie wavelength of an electron accelerated through a potential V. List the properties of matter waves.
2. State Heisenberg's uncertainty principle. Explain its application to the broadening of spectral lines.
3. Explain the principle of complementarity with an example.
4. What is a wave function? Give its physical significance (Born interpretation) and the conditions for a well-behaved wave function.
5. Derive the time-independent Schrödinger wave equation in one dimension.
6. Define eigenfunctions, eigenvalues and expectation value. Show that e^{ikx} is an eigenfunction of the momentum operator.
7. Solve the Schrödinger equation for a particle in a one-dimensional infinite potential well. Obtain the energy eigenvalues and normalised eigenfunctions.
8. Sketch and explain the wave functions and probability densities for the first three states of a particle in a box.
9. Explain the energy levels of a particle in a three-dimensional box and the idea of degeneracy.
10. Explain the particle in a finite potential well and quantum tunnelling. Give applications.
11. Numerical: find the first three energy levels of an electron in a 1 Å box; find the de Broglie wavelength of an electron accelerated through 100 V; find the uncertainty in position of an electron moving at 300 m/s with 0.01% uncertainty.
:::
