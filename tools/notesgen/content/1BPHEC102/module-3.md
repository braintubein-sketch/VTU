---
code: 1BPHEC102
subject: Quantum Physics and Electronic Sensors
scheme: VTU 2025 Scheme
module: 3
title: Superconductivity
syllabus: Zero resistance state, persistent current, Meissner effect, critical temperature, critical current (Silsbee effect) - derivation for a cylindrical wire using Ampere's law, critical field, formation of Cooper pairs - mediation of phonons, two-fluid model, BCS theory - phase coherent state, limitations of BCS theory, examples of systems with low and high electron-phonon coupling, Type-I and Type-II superconductors, formation of vortices, explanation for upper critical field, Josephson junction, flux quantization, DC and AC SQUID (qualitative), charge qubit, numerical problems.
---

# 3.1 Introduction

In 1911 **Heike Kamerlingh Onnes** found that the electrical resistance of **mercury** suddenly dropped to zero when it was cooled below **4.2 K** (using liquid helium). This phenomenon, the complete disappearance of electrical resistance below a certain temperature, is called **superconductivity**, and a material showing it is a **superconductor**. Superconductivity has since been found in many metals (Pb, Nb, Sn, Al), alloys and compounds (Nb-Ti, Nb_{3}Sn, MgB_{2}) and in the copper-oxide ceramics (YBa_{2}Cu_{3}O_{7}, the "high-temperature" superconductors).

# 3.2 Properties of Superconductors

## 3.2.1 Zero resistance and critical temperature

When a superconductor is cooled, its resistivity decreases like that of an ordinary metal until, at a sharply defined temperature called the **critical (transition) temperature T_{c}**, it **drops abruptly to zero**. Below T_{c} the material is in the **superconducting state**; above T_{c} it is in the **normal state**.

| Superconductor | T_{c} (K) | Type |
|---|---|---|
| Aluminium (Al) | 1.2 | Type I |
| Mercury (Hg) | 4.2 | Type I |
| Lead (Pb) | 7.2 | Type I |
| Niobium (Nb) | 9.2 | Type II |
| Nb-Ti alloy | about 10 | Type II |
| Nb_{3}Sn | 18 | Type II |
| MgB_{2} | 39 | Type II |
| YBa_{2}Cu_{3}O_{7} (YBCO) | 92 | Type II (high-T_{c}) |

## 3.2.2 Persistent current

Because the resistance is exactly zero, a current set up in a **closed superconducting ring** keeps flowing **without any decrease** and without any battery: a **persistent current** (supercurrent). Experiments have kept such currents flowing for years with no measurable decay, showing that the resistivity is less than about 10^{−26} Ω m. Persistent-mode superconducting magnets (in MRI scanners) use this property.

## 3.2.3 Meissner effect

When a superconductor is cooled below T_{c} **in a magnetic field**, the magnetic flux is **expelled** from its interior: **B = 0 inside the superconductor**. This is the **Meissner effect** (Meissner and Ochsenfeld, 1933).

- Since B = μ_{0}(H + M) = 0 inside, M = −H, and the susceptibility **χ = M/H = −1**: a superconductor is a **perfect diamagnet**.
- The field is excluded by **screening currents** flowing in a thin surface layer (penetration depth λ_{L} ≈ 10 to 100 nm).
- The Meissner effect shows that a superconductor is more than a perfect conductor: a perfect conductor would **trap** the flux present when it became perfectly conducting, but a superconductor **expels** it. Superconductivity is a new thermodynamic state.
- A magnet placed above a superconductor **levitates** (the basis of superconducting levitation).

:::fig Meissner effect
type: flow
Normal state (T greater than Tc) | magnetic flux passes through the material | blue
Cool below Tc | screening currents start at the surface | cream
Superconducting state | flux expelled, B = 0 inside, χ = −1 | green
:::

## 3.2.4 Critical field

Superconductivity is destroyed by a sufficiently strong magnetic field. The minimum field that destroys superconductivity at temperature T is the **critical field H_{c}**. It depends on temperature as

**H_{c}(T) = H_{c}(0)[1 − (T/T_{c})^{2}]**

where H_{c}(0) is the critical field at 0 K. H_{c} is maximum at 0 K and falls to zero at T = T_{c}. The curve H_{c}(T) separates the superconducting state (below the curve) from the normal state.

## 3.2.5 Critical current and the Silsbee effect

A current in a superconducting wire produces its own magnetic field at the surface. **Silsbee's rule:** superconductivity is destroyed when the current produces a field equal to the critical field at the surface of the wire. The corresponding current is the **critical current I_{c}**.

**Derivation for a cylindrical wire (Ampere's law):** for a long straight wire of radius r carrying current I, the magnetic field at its surface is found from Ampere's circuital law, ∮H · dl = I. Taking a circle of radius r around the wire, H is constant along it, so H(2πr) = I, i.e. H = I/(2πr). Superconductivity is destroyed when this field equals H_{c}:

**I_{c} = 2πr H_{c}**

The critical current density is J_{c} = I_{c}/(πr^{2}) = 2H_{c}/r. So the critical current falls with temperature in the same way as H_{c}, and thicker wires carry larger critical currents.

:::note Example 1 (critical field)
For lead, T_{c} = 7.2 K and H_{c}(0) = 6.5 × 10^{4} A/m. Find the critical field at 5 K.
H_{c}(5 K) = 6.5 × 10^{4}[1 − (5/7.2)^{2}] = 6.5 × 10^{4}(1 − 0.4823) = **3.37 × 10^{4} A/m**
:::

:::note Example 2 (critical current)
Find the critical current of a lead wire of diameter 1 mm at 5 K (use the result of Example 1).
r = 0.5 mm = 5 × 10^{−4} m.  I_{c} = 2πrH_{c} = 2π × 5 × 10^{−4} × 3.37 × 10^{4} = **106 A**
:::

:::note Example 3 (critical temperature)
A superconductor has a critical field of 1.4 × 10^{5} A/m at 4 K and 4.2 × 10^{5} A/m at 0 K. Find its critical temperature.
1.4 × 10^{5} = 4.2 × 10^{5}[1 − (4/T_{c})^{2}] ⇒ (4/T_{c})^{2} = 1 − 1/3 = 2/3 ⇒ T_{c} = 4/√(2/3) = **4.90 K**
:::

:::note Example 4
At what temperature does the critical field of a superconductor fall to half its value at 0 K?
H_{c}(0)/2 = H_{c}(0)[1 − (T/T_{c})^{2}] ⇒ (T/T_{c})^{2} = 1/2 ⇒ **T = T_{c}/√2 = 0.707 T_{c}**
:::

:::note Example 5 (critical current density)
A niobium wire of radius 0.2 mm has H_{c} = 1.6 × 10^{5} A/m at 4.2 K. Find its critical current and critical current density (use Silsbee's rule).
I_{c} = 2πrH_{c} = 2π × 2 × 10^{−4} × 1.6 × 10^{5} = **201 A**
J_{c} = I_{c}/(πr^{2}) = 201/(π × 4 × 10^{−8}) = **1.6 × 10^{9} A/m^{2}** (= 2H_{c}/r)
:::

# 3.3 Microscopic Theory of Superconductivity

## 3.3.1 Formation of Cooper pairs: mediation of phonons

In 1956 Leon Cooper showed that two electrons near the Fermi surface can attract each other and form a bound pair, even though electrons repel electrically, if the attraction is mediated by the **lattice** (phonons):

1. An electron moving through the lattice **attracts the positive ions** near its path, slightly distorting the lattice and creating a region of **excess positive charge**.
2. Because the ions are heavy, this distortion persists for a while after the electron has passed (the lattice "remembers").
3. A **second electron** is attracted to this positive region. The net effect is an **attraction between the two electrons via the lattice vibration** (exchange of a virtual phonon).
4. When this phonon-mediated attraction exceeds the screened Coulomb repulsion, the two electrons form a bound state: a **Cooper pair**.

Properties of Cooper pairs: the two electrons have **equal and opposite momenta and opposite spins** (k↑, −k↓), so the pair has zero total momentum and zero spin. A Cooper pair behaves as a **boson**, so all pairs can occupy the **same quantum state**. The binding energy is small (of the order of meV), so pairs exist only at low temperatures. The size of a pair, the **coherence length ξ**, is large (about 10^{−7} to 10^{−6} m in metals): millions of pairs overlap.

**Isotope effect:** T_{c} ∝ M^{−1/2} (M = isotopic mass of the ions). Heavier isotopes vibrate more slowly and have lower T_{c}. This was strong evidence that lattice vibrations (phonons) are responsible for superconductivity.

:::fig Formation of a Cooper pair through the lattice
type: flow
Electron 1 passes | attracts nearby positive ions | blue
Lattice distortion | local region of extra positive charge | cream
Electron 2 attracted | net attraction via a phonon | green
Cooper pair | opposite momenta and spins; boson | pink
:::

## 3.3.2 Two-fluid model

The **two-fluid model** (Gorter and Casimir, 1934) describes the superconducting state as a mixture of two "fluids" of electrons:

- **Superelectrons** (in later language, electrons bound in Cooper pairs), which carry current **without resistance**, and
- **Normal electrons**, which behave as in an ordinary metal.

The fraction of superelectrons depends on temperature: **n_{s}/n = 1 − (T/T_{c})^{4}**. At 0 K all electrons are superelectrons; at T_{c} all are normal. A DC current flows entirely through the superelectrons (they short-circuit the normal ones), so the DC resistance is zero below T_{c}. At high frequencies the normal electrons respond too, so there are AC losses.

:::note Example 6 (two-fluid model)
Find the fraction of superelectrons in a superconductor at T = T_{c}/2 and at T = 0.9 T_{c}.
n_{s}/n = 1 − (T/T_{c})^{4}.  At T_{c}/2: 1 − (1/2)^{4} = 1 − 1/16 = **0.9375**.  At 0.9T_{c}: 1 − 0.9^{4} = 1 − 0.6561 = **0.344**.
Most electrons are already "super" at half the critical temperature; the fraction falls steeply close to T_{c}.
:::

## 3.3.3 BCS theory

The complete microscopic theory was given in 1957 by **Bardeen, Cooper and Schrieffer (BCS theory**, Nobel Prize 1972):

- Below T_{c}, the electrons near the Fermi level form **Cooper pairs** through the phonon-mediated attraction.
- All Cooper pairs are described by a **single macroscopic wave function** with the **same phase** throughout the superconductor: a **phase-coherent state**. Because the pairs move together coherently, scattering of a single pair would require breaking it, which costs energy; small disturbances cannot scatter the condensate, so there is no resistance.
- Breaking a pair requires a minimum energy, the **energy gap 2Δ**. At 0 K, BCS theory gives **2Δ(0) ≈ 3.52 kT_{c}**. The gap decreases with temperature and vanishes at T_{c}.
- BCS theory explains zero resistance, the Meissner effect, the isotope effect, the energy gap and the specific-heat jump at T_{c}.

**Limitations of BCS theory:**

- It cannot explain the **high-T_{c} copper-oxide (cuprate) superconductors** (T_{c} up to about 135 K), whose pairing is believed not to be purely phonon-mediated.
- It predicts that phonon-mediated superconductivity cannot occur at very high temperatures (originally estimated at about 30 to 40 K), which the cuprates exceed.
- It does not explain superconductors with **unconventional pairing** (d-wave cuprates, heavy-fermion and iron-based superconductors).
- It is a weak-coupling theory; for strongly coupled metals (such as Pb and Hg) the measured gap ratio 2Δ/kT_{c} is larger than 3.52.

## 3.3.4 Systems with low and high electron-phonon coupling

Since Cooper pairs are formed through electron-phonon interaction, superconductivity depends on how strongly the electrons couple to the lattice:

| Coupling | Examples | Behaviour |
|---|---|---|
| Weak electron-phonon coupling | Copper, silver, gold | Electrons are scattered very little by phonons, so these are **excellent normal conductors**, but the coupling is too weak to form Cooper pairs: **no superconductivity** has been found in them down to the lowest temperatures tested |
| Strong electron-phonon coupling | Lead, mercury, niobium, Nb_{3}Sn, MgB_{2} | Electrons interact strongly with phonons, so these are **poorer normal conductors** at room temperature, but they become **superconductors** with relatively high T_{c} |

This explains the surprising observation that the **best ordinary conductors are not superconductors**, while metals with higher room-temperature resistivity often are.

:::note Example 7 (energy gap)
Niobium has T_{c} = 9.2 K. Estimate its energy gap at 0 K and the wavelength of the photon that can just break a Cooper pair.
2Δ = 3.52 kT_{c} = 3.52 × 1.38 × 10^{−23} × 9.2 = 4.47 × 10^{−22} J = **2.79 meV**
λ = hc/2Δ = (6.626 × 10^{−34} × 3 × 10^{8})/4.47 × 10^{−22} = **4.4 × 10^{−4} m = 0.44 mm** (microwave / far-infrared region)
:::

:::note Example 8 (isotope effect)
The critical temperature of mercury with isotopic mass 199.5 is 4.185 K. Find T_{c} for the isotope of mass 203.4.
T_{c} ∝ M^{−1/2} ⇒ T_{c2} = T_{c1} √(M_{1}/M_{2}) = 4.185 × √(199.5/203.4) = 4.185 × 0.9904 = **4.145 K**
:::

# 3.4 Type-I and Type-II Superconductors

| Feature | Type-I (soft) superconductors | Type-II (hard) superconductors |
|---|---|---|
| Critical fields | One critical field H_{c} | Two critical fields, H_{c1} (lower) and H_{c2} (upper) |
| Meissner effect | Complete flux expulsion up to H_{c}; abrupt change to the normal state | Complete expulsion only up to H_{c1}; partial penetration between H_{c1} and H_{c2} |
| States | Superconducting or normal | Superconducting (below H_{c1}), **mixed (vortex)** state (H_{c1} to H_{c2}), normal (above H_{c2}) |
| Magnetisation curve | M = −H up to H_{c}, then drops to zero sharply | M = −H up to H_{c1}, then decreases gradually to zero at H_{c2} |
| Critical field values | Low (H_{c} below about 0.1 T) | H_{c2} can be very high (tens of tesla) |
| Materials | Pure metals: Pb, Hg, Sn, Al | Alloys and compounds: Nb, Nb-Ti, Nb_{3}Sn, YBCO, MgB_{2} |
| Applications | Limited (low fields) | Superconducting magnets (MRI, accelerators), power cables |

## 3.4.1 Formation of vortices (the mixed state)

In a Type-II superconductor, between H_{c1} and H_{c2} it is energetically favourable for the magnetic field to enter the material **partly**, in the form of thin tubes called **vortices** (flux lines):

- Each vortex has a **normal (non-superconducting) core** of radius about the coherence length ξ, through which the magnetic field passes.
- Around the core, **supercurrents circulate** (like a whirlpool), confining the field to the vortex over a distance of about the penetration depth λ_{L}.
- Each vortex carries exactly **one flux quantum Φ_{0} = h/2e**.
- Vortices repel each other and arrange themselves in a regular triangular array, the **Abrikosov vortex lattice**. The rest of the material remains superconducting.

Type-II behaviour occurs when the penetration depth is larger than the coherence length (λ_{L}/ξ > 1/√2), which makes the boundary between normal and superconducting regions energetically favourable.

## 3.4.2 Explanation of the upper critical field

As the applied field increases above H_{c1}, more vortices enter and they come **closer together**. When the vortex spacing becomes comparable to the size of their normal cores (about ξ), the **cores overlap** and the whole material becomes normal. This happens at the **upper critical field**, which is given approximately by

**B_{c2} = Φ_{0}/(2πξ^{2})**

Materials with a **short coherence length** therefore have a **very high upper critical field**, which is why Nb_{3}Sn and the cuprates can stay superconducting in fields of tens of tesla.

:::note Example 9 (upper critical field)
A Type-II superconductor has a coherence length ξ = 5 nm. Estimate its upper critical field.
B_{c2} = Φ_{0}/(2πξ^{2}) = 2.07 × 10^{−15}/(2π × 25 × 10^{−18}) = **13 T**
:::

# 3.5 Tunnelling of Cooper Pairs: the Josephson Effect

## 3.5.1 Josephson junction

A **Josephson junction** consists of two superconductors separated by a very thin barrier (an insulator about 1 to 2 nm thick, a normal metal, or a narrow constriction). Brian Josephson (1962) predicted that **Cooper pairs can tunnel through the barrier** as a whole, keeping their phase coherence:

- **DC Josephson effect:** a **supercurrent flows through the junction with no applied voltage**. Its value depends on the phase difference δ between the two superconductors: **I = I_{c} sin δ**, where I_{c} is the critical current of the junction.
- **AC Josephson effect:** if a constant voltage V is applied across the junction, the phase difference increases steadily with time and the supercurrent **oscillates** at frequency **f = 2eV/h**, i.e. about **483.6 MHz per microvolt**. The junction emits or absorbs radiation at this frequency. This exact relation between voltage and frequency is used to define the **international voltage standard**.

:::fig Josephson junction
type: flow
Superconductor 1 | phase θ1 | blue
Thin insulating barrier | about 1-2 nm; Cooper pairs tunnel | cream
Superconductor 2 | phase θ2 | blue
Effects | DC: I = Ic sin δ at V = 0; AC: f = 2eV/h | pink
:::

## 3.5.2 Flux quantization

Because the Cooper pairs in a superconducting ring are described by a single-valued, phase-coherent wave function, the phase must change by an integer multiple of 2π around the ring. As a result, the **magnetic flux through a superconducting ring is quantised** in units of the **flux quantum**:

**Φ = nΦ_{0}**,   **Φ_{0} = h/2e = 2.07 × 10^{−15} Wb**

The factor **2e** (not e) in Φ_{0}, confirmed by experiment (Deaver and Fairbank; Doll and Näbauer, 1961), is direct evidence that the charge carriers in a superconductor are **pairs of electrons**.

## 3.5.3 SQUIDs (qualitative)

A **SQUID** (Superconducting QUantum Interference Device) is an extremely sensitive magnetometer based on Josephson junctions and flux quantization:

- **DC SQUID:** a superconducting ring interrupted by **two Josephson junctions in parallel**. A bias current divides between the two arms. The maximum supercurrent of the device depends on the magnetic flux through the ring and **oscillates periodically with a period of one flux quantum Φ_{0}** (an interference effect between the two junctions, like a double slit). By counting oscillations of the voltage across the SQUID, changes of flux much smaller than Φ_{0} can be measured.
- **AC (RF) SQUID:** a superconducting ring with **a single Josephson junction**, inductively coupled to a resonant (tank) circuit driven at radio frequency (about 20 MHz to 10 GHz). The flux through the ring changes the effective inductance and hence the amplitude of the RF voltage, which is read out.

SQUIDs can detect magnetic fields as small as about **10^{−15} T** (the field of the human brain is about 10^{−13} T). Uses: magnetoencephalography (MEG) and magnetocardiography, geophysical prospecting, non-destructive testing, and readout of superconducting quantum bits.

:::note Example 10 (AC Josephson frequency)
A DC voltage of 10 μV is applied across a Josephson junction. Find the frequency of the alternating supercurrent.
f = 2eV/h = (2 × 1.602 × 10^{−19} × 10 × 10^{−6})/6.626 × 10^{−34} = **4.84 × 10^{9} Hz ≈ 4.84 GHz**
:::

:::note Example 11 (flux quantum)
Calculate the flux quantum, and the number of flux quanta through a ring of area 1 mm^{2} in a field of 10^{−4} T.
Φ_{0} = h/2e = 6.626 × 10^{−34}/(2 × 1.602 × 10^{−19}) = **2.07 × 10^{−15} Wb**
Φ = BA = 10^{−4} × 10^{−6} = 10^{−10} Wb;  n = Φ/Φ_{0} = 10^{−10}/2.07 × 10^{−15} ≈ **4.8 × 10^{4} flux quanta**
:::

:::note Example 12 (SQUID sensitivity)
A DC SQUID has a loop area of 1 mm^{2} and can resolve a flux change of 10^{−6} Φ_{0}. Find the smallest magnetic field change it can detect.
ΔB = ΔΦ/A = 10^{−6} × 2.07 × 10^{−15}/10^{−6} = **2.1 × 10^{−15} T** (about a hundred-millionth of the Earth's field, smaller than the field of the brain)
:::

:::note Example 13 (Josephson voltage standard)
What DC voltage across a Josephson junction produces an AC supercurrent of 10 GHz?
V = hf/2e = 6.626 × 10^{−34} × 10^{10}/(2 × 1.602 × 10^{−19}) = **20.7 μV**. Arrays of thousands of junctions driven by microwaves give precise voltages of about 1 V or 10 V for voltage standards.
:::

## 3.5.4 Charge qubit

A **qubit** (quantum bit) is a two-level quantum system. It can be in the state |0⟩, in |1⟩, or in a superposition of both. Superconducting circuits with Josephson junctions are used to build qubits.

A simple superconducting **LC circuit** (inductor + capacitor) behaves as a **quantum harmonic oscillator**. Its energy levels are **equally spaced**:

**E_{n} = (n + 1/2) ħω**,   ω = 1/√(LC)

Because all spacings are equal, a microwave pulse of frequency ω that drives the transition |0⟩ → |1⟩ would equally drive |1⟩ → |2⟩, |2⟩ → |3⟩ and so on. We **cannot isolate two levels** to use as a qubit: the harmonic oscillator is not a qubit.

The solution is to make the levels **unequally spaced (anharmonic)**. Replacing the linear inductor with a **Josephson junction**, which acts as a **non-linear inductor**, makes the 0 → 1 transition frequency different from the 1 → 2 frequency. A pulse tuned to the 0 → 1 frequency then addresses only the two lowest levels, which form the qubit. **Anharmonicity** is therefore essential for superconducting qubits.

:::fig Why a qubit needs anharmonicity
type: cards
cols: 2
Harmonic oscillator (LC circuit) | equal level spacing ħω; one frequency drives all transitions; cannot isolate 2 levels | pink
Josephson junction circuit | non-linear inductance; unequal spacing; drive only 0 to 1: a usable qubit | green
:::

**Charge qubit (Cooper-pair box)**

The **charge qubit** (Cooper-pair box) is a small superconducting **island** connected to a superconducting reservoir through a **Josephson junction**, with a **gate electrode** (voltage V_{g}, capacitance C_{g}) that controls the charge on the island.

- The states are labelled by the **number of excess Cooper pairs** n on the island. The two states with n and n + 1 Cooper pairs form |0⟩ and |1⟩.
- Adding a Cooper pair costs the **charging energy** E_{C} = e^{2}/2C_{Σ} (C_{Σ} = total capacitance of the island). The gate voltage tunes the energies of the charge states.
- The Josephson junction lets Cooper pairs **tunnel** on and off the island with **Josephson energy E_{J}**, which mixes the two charge states and opens a gap between them, creating the anharmonic two-level system. A charge qubit operates with **E_{C} ≫ E_{J}**.
- At the "sweet spot" (gate charge of half a Cooper pair), the qubit is least sensitive to charge noise.
- Its main weakness is sensitivity to **charge noise**; the modern **transmon** qubit is a charge qubit with a large shunt capacitor (**E_{J}/E_{C} ≫ 1**), which makes it nearly immune to charge noise while keeping enough anharmonicity.

:::note Example 14 (charging energy of a charge qubit)
The total capacitance of the island of a charge qubit is 1 fF. Find the charging energy, the frequency that corresponds to it, and the temperature at which kT is equal to it.
E_{C} = e^{2}/2C_{Σ} = (1.602 × 10^{−19})^{2}/(2 × 10^{−15}) = **1.28 × 10^{−23} J** = 80 μeV
f = E_{C}/h = 1.28 × 10^{−23}/6.626 × 10^{−34} = **19.4 GHz**;  T = E_{C}/k = **0.93 K**
The qubit must be cooled far below 1 K (about 20 mK) so that heat does not excite it.
:::

## 3.5.5 Practice problems (with answers)

:::panel
1. For tin, T_{c} = 3.7 K and H_{c}(0) = 2.4 × 10^{4} A/m. Find H_{c} at 2 K. Answer: 1.7 × 10^{4} A/m.
2. Find the critical current of a tin wire of diameter 1 mm at 2 K. Answer: I_{c} = 2πrH_{c} ≈ 53 A.
3. Estimate the energy gap of lead (T_{c} = 7.2 K) using BCS theory. Answer: 2Δ ≈ 2.2 meV.
4. A Josephson junction carries an AC supercurrent at 483.6 MHz. Find the DC voltage. Answer: 1 μV.
5. How many flux quanta thread a 1 cm^{2} ring in the Earth's field (5 × 10^{−5} T)? Answer: about 2.4 × 10^{6}.
6. Explain why the flux quantum is h/2e and not h/e.
:::

# 3.6 Applications of Superconductors

| Application | How superconductivity is used |
|---|---|
| MRI scanners | Nb-Ti magnets in persistent mode give strong, very stable fields (1.5 to 3 T) |
| Particle accelerators (e.g. LHC) | Superconducting magnets bend and focus particle beams; superconducting RF cavities accelerate them |
| Maglev trains | Superconducting magnets levitate and propel the train with no friction |
| Power cables, transformers, fault-current limiters | Carry large currents with no resistive loss |
| SQUIDs | Ultra-sensitive magnetic-field measurement in medicine and geophysics |
| Quantum computers | Superconducting qubits built from Josephson junctions (Section 3.5.4) |
| Single-photon detectors | Superconducting nanowire single-photon detectors (Module 5) |

# Quick Revision

:::panel
- Superconductivity: zero resistance below T_{c} (Onnes, Hg, 4.2 K). Persistent currents flow for years in a ring.
- Meissner effect: flux expulsion below T_{c}; B = 0, χ = −1 (perfect diamagnet); more than perfect conductivity.
- Critical field H_{c}(T) = H_{c}(0)[1 − (T/T_{c})^{2}]. Silsbee: I_{c} = 2πrH_{c} from Ampere's law.
- Cooper pair: phonon-mediated attraction; (k↑, −k↓); boson; coherence length ξ; isotope effect T_{c} ∝ M^{−1/2}.
- Two-fluid model: n_{s}/n = 1 − (T/T_{c})^{4}; superelectrons short-circuit normal electrons.
- BCS: phase-coherent condensate of pairs; gap 2Δ(0) ≈ 3.52kT_{c}. Limitations: cuprates, unconventional pairing, strong coupling.
- Weak electron-phonon coupling (Cu, Ag, Au): good conductors, not superconductors. Strong coupling (Pb, Hg, Nb): superconductors.
- Type I: one H_{c}, complete Meissner, pure metals. Type II: H_{c1}, H_{c2}, vortex (mixed) state; vortices carry Φ_{0} with normal cores; B_{c2} = Φ_{0}/(2πξ^{2}).
- Josephson: DC I = I_{c} sin δ at V = 0; AC f = 2eV/h (483.6 MHz/μV). Flux quantum Φ_{0} = h/2e = 2.07 × 10^{−15} Wb.
- DC SQUID: two junctions in a loop, current oscillates with period Φ_{0}. RF SQUID: one junction + tank circuit. Detect about 10^{−15} T.
- Charge qubit: superconducting island + Josephson junction + gate; states n and n + 1 Cooper pairs; E_{C} = e^{2}/2C_{Σ} ≫ E_{J}; anharmonic levels.
:::

# 3.7 Important Exam Questions

:::panel
1. What is superconductivity? Explain zero resistance, critical temperature and persistent current.
2. Explain the Meissner effect. Show that a superconductor is a perfect diamagnet.
3. Explain critical field and its temperature dependence. Derive the expression for the critical current of a cylindrical superconducting wire using Ampere's law (Silsbee effect).
4. Explain the formation of Cooper pairs through phonon mediation.
5. Explain the two-fluid model of superconductivity.
6. Discuss the BCS theory of superconductivity and its limitations. What is meant by the phase-coherent state?
7. Why are good conductors like copper and silver not superconductors? Explain with electron-phonon coupling.
8. Distinguish between Type-I and Type-II superconductors. Explain the formation of vortices and the upper critical field.
9. What is a charge qubit? Why is anharmonicity necessary for a qubit?
10. What is a Josephson junction? Explain the DC and AC Josephson effects and flux quantization.
11. Explain the working of DC and RF SQUIDs and give their applications.
12. Numerical: critical field at a given temperature; critical current of a wire; AC Josephson frequency; energy gap from T_{c}.
:::
