---
code: 1BPHEE102
subject: Physics of Electrical Engineering Materials
scheme: VTU 2025 Scheme
module: 4
title: Superconductivity
syllabus: Zero resistance state, persistent current, Meissner effect, critical temperature, critical current (Silsbee effect) - derivation for a cylindrical wire using Ampere's law, critical field, formation of Cooper pairs - mediation of phonons, two-fluid model, BCS theory - phase coherent state, limitations of BCS theory, Type-I and Type-II superconductors, high Tc superconductors, formation of vortices, explanation for upper critical field, Josephson junction, flux quantization, DC SQUID, superconducting magnet, MAGLEV, numerical problems.
---

# 4.1 Introduction

In 1911 **Heike Kamerlingh Onnes** found that the electrical resistance of **mercury** suddenly dropped to zero when it was cooled below **4.2 K** (using liquid helium). This phenomenon, the complete disappearance of electrical resistance below a certain temperature, is called **superconductivity**, and a material showing it is a **superconductor**. Superconductivity has since been found in many metals (Pb, Nb, Sn, Al), alloys and compounds (Nb-Ti, Nb_{3}Sn, MgB_{2}) and in the copper-oxide ceramics (YBa_{2}Cu_{3}O_{7}, the "high-temperature" superconductors).

# 4.2 Properties of Superconductors

## 4.2.1 Zero resistance and critical temperature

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

## 4.2.2 Persistent current

Because the resistance is exactly zero, a current set up in a **closed superconducting ring** keeps flowing **without any decrease** and without any battery: a **persistent current** (supercurrent). Experiments have kept such currents flowing for years with no measurable decay, showing that the resistivity is less than about 10^{−26} Ω m. Persistent-mode superconducting magnets (in MRI scanners) use this property.

## 4.2.3 Meissner effect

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

## 4.2.4 Critical field

Superconductivity is destroyed by a sufficiently strong magnetic field. The minimum field that destroys superconductivity at temperature T is the **critical field H_{c}**. It depends on temperature as

**H_{c}(T) = H_{c}(0)[1 − (T/T_{c})^{2}]**

where H_{c}(0) is the critical field at 0 K. H_{c} is maximum at 0 K and falls to zero at T = T_{c}. The curve H_{c}(T) separates the superconducting state (below the curve) from the normal state.

## 4.2.5 Critical current and the Silsbee effect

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

# 4.3 Microscopic Theory of Superconductivity

## 4.3.1 Formation of Cooper pairs: mediation of phonons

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

## 4.3.2 Two-fluid model

The **two-fluid model** (Gorter and Casimir, 1934) describes the superconducting state as a mixture of two "fluids" of electrons:

- **Superelectrons** (in later language, electrons bound in Cooper pairs), which carry current **without resistance**, and
- **Normal electrons**, which behave as in an ordinary metal.

The fraction of superelectrons depends on temperature: **n_{s}/n = 1 − (T/T_{c})^{4}**. At 0 K all electrons are superelectrons; at T_{c} all are normal. A DC current flows entirely through the superelectrons (they short-circuit the normal ones), so the DC resistance is zero below T_{c}. At high frequencies the normal electrons respond too, so there are AC losses.

:::note Example 6 (two-fluid model)
Find the fraction of superelectrons in a superconductor at T = T_{c}/2 and at T = 0.9 T_{c}.
n_{s}/n = 1 − (T/T_{c})^{4}.  At T_{c}/2: 1 − (1/2)^{4} = 1 − 1/16 = **0.9375**.  At 0.9T_{c}: 1 − 0.9^{4} = 1 − 0.6561 = **0.344**.
Most electrons are already "super" at half the critical temperature; the fraction falls steeply close to T_{c}.
:::

## 4.3.3 BCS theory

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

:::note Example 7 (energy gap)
Niobium has T_{c} = 9.2 K. Estimate its energy gap at 0 K and the wavelength of the photon that can just break a Cooper pair.
2Δ = 3.52 kT_{c} = 3.52 × 1.38 × 10^{−23} × 9.2 = 4.47 × 10^{−22} J = **2.79 meV**
λ = hc/2Δ = (6.626 × 10^{−34} × 3 × 10^{8})/4.47 × 10^{−22} = **4.4 × 10^{−4} m = 0.44 mm** (microwave / far-infrared region)
:::

:::note Example 8 (isotope effect)
The critical temperature of mercury with isotopic mass 199.5 is 4.185 K. Find T_{c} for the isotope of mass 203.4.
T_{c} ∝ M^{−1/2} ⇒ T_{c2} = T_{c1} √(M_{1}/M_{2}) = 4.185 × √(199.5/203.4) = 4.185 × 0.9904 = **4.145 K**
:::

# 4.4 Type-I and Type-II Superconductors

| Feature | Type-I (soft) superconductors | Type-II (hard) superconductors |
|---|---|---|
| Critical fields | One critical field H_{c} | Two critical fields, H_{c1} (lower) and H_{c2} (upper) |
| Meissner effect | Complete flux expulsion up to H_{c}; abrupt change to the normal state | Complete expulsion only up to H_{c1}; partial penetration between H_{c1} and H_{c2} |
| States | Superconducting or normal | Superconducting (below H_{c1}), **mixed (vortex)** state (H_{c1} to H_{c2}), normal (above H_{c2}) |
| Magnetisation curve | M = −H up to H_{c}, then drops to zero sharply | M = −H up to H_{c1}, then decreases gradually to zero at H_{c2} |
| Critical field values | Low (H_{c} below about 0.1 T) | H_{c2} can be very high (tens of tesla) |
| Materials | Pure metals: Pb, Hg, Sn, Al | Alloys and compounds: Nb, Nb-Ti, Nb_{3}Sn, YBCO, MgB_{2} |
| Applications | Limited (low fields) | Superconducting magnets (MRI, accelerators), power cables |

## 4.4.1 Formation of vortices (the mixed state)

In a Type-II superconductor, between H_{c1} and H_{c2} it is energetically favourable for the magnetic field to enter the material **partly**, in the form of thin tubes called **vortices** (flux lines):

- Each vortex has a **normal (non-superconducting) core** of radius about the coherence length ξ, through which the magnetic field passes.
- Around the core, **supercurrents circulate** (like a whirlpool), confining the field to the vortex over a distance of about the penetration depth λ_{L}.
- Each vortex carries exactly **one flux quantum Φ_{0} = h/2e**.
- Vortices repel each other and arrange themselves in a regular triangular array, the **Abrikosov vortex lattice**. The rest of the material remains superconducting.

Type-II behaviour occurs when the penetration depth is larger than the coherence length (λ_{L}/ξ > 1/√2), which makes the boundary between normal and superconducting regions energetically favourable.

## 4.4.2 Explanation of the upper critical field

As the applied field increases above H_{c1}, more vortices enter and they come **closer together**. When the vortex spacing becomes comparable to the size of their normal cores (about ξ), the **cores overlap** and the whole material becomes normal. This happens at the **upper critical field**, which is given approximately by

**B_{c2} = Φ_{0}/(2πξ^{2})**

Materials with a **short coherence length** therefore have a **very high upper critical field**, which is why Nb_{3}Sn and the cuprates can stay superconducting in fields of tens of tesla.

:::note Example 9 (upper critical field)
A Type-II superconductor has a coherence length ξ = 5 nm. Estimate its upper critical field.
B_{c2} = Φ_{0}/(2πξ^{2}) = 2.07 × 10^{−15}/(2π × 25 × 10^{−18}) = **13 T**
:::

## 4.4.3 High-T_{c} superconductors

In 1986 **Bednorz and Müller** found superconductivity in the ceramic La-Ba-Cu-O at about 35 K. One year later **YBa_{2}Cu_{3}O_{7}** (YBCO) with T_{c} = 92 K followed: it is superconducting in cheap **liquid nitrogen (77 K)**.

| Material | T_{c} (K) | Remark |
|---|---|---|
| La_{2−x}Ba_{x}CuO_{4} | 35 | First cuprate, Nobel Prize 1987 |
| YBa_{2}Cu_{3}O_{7} (YBCO) | 92 | Tapes for cables and strong magnets |
| Bi_{2}Sr_{2}Ca_{2}Cu_{3}O_{10} (Bi-2223) | 110 | Tapes, current leads |
| HgBa_{2}Ca_{2}Cu_{3}O_{8} | 134 | Highest T_{c} at normal pressure |
| Iron pnictides (SmFeAsO) | 55 | Found in 2008 |
| MgB_{2} | 39 | Cheap; explained by phonons |

**Properties of the cuprates**

- Structure of a layered **perovskite**; the supercurrent flows in the **CuO_{2} planes**.
- The number of carriers is set by **doping** with oxygen or other atoms. Without doping they are insulators.
- They are Type-II with a **very high H_{c2}** (above 100 T) and a very short coherence length (1 to 2 nm).
- They are **anisotropic**: the critical current along the planes is much larger than across them.
- Pairs are formed, but the pairing is probably not caused by phonons alone, so BCS theory does not explain them fully.

**Problems:** brittle ceramics, grain boundaries block the current, expensive tapes.

**Advantages:** cooling with liquid nitrogen is much cheaper than with helium. **Uses:** power cables in cities, fault current limiters, motors, very strong magnets (above 20 T), fusion machines, microwave filters.

:::note Example 10 (which coolant)
Which of these can work in liquid nitrogen (77 K): Nb-Ti (10 K), MgB_{2} (39 K), YBCO (92 K), Bi-2223 (110 K)? Find H_{c}(T)/H_{c}(0) for YBCO at 77 K from the parabolic law.
Only **YBCO and Bi-2223**, because their T_{c} is above 77 K.
H_{c}(77)/H_{c}(0) = 1 − (77/92)^{2} = 1 − 0.7005 = **0.30**. Cooling to 65 K gives 0.50, so a lower temperature allows more current.
:::

# 4.5 Tunnelling of Cooper Pairs: the Josephson Effect

## 4.5.1 Josephson junction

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

## 4.5.2 Flux quantization

Because the Cooper pairs in a superconducting ring are described by a single-valued, phase-coherent wave function, the phase must change by an integer multiple of 2π around the ring. As a result, the **magnetic flux through a superconducting ring is quantised** in units of the **flux quantum**:

**Φ = nΦ_{0}**,   **Φ_{0} = h/2e = 2.07 × 10^{−15} Wb**

The factor **2e** (not e) in Φ_{0}, confirmed by experiment (Deaver and Fairbank; Doll and Näbauer, 1961), is direct evidence that the charge carriers in a superconductor are **pairs of electrons**.

## 4.5.3 DC SQUID

A **SQUID** (Superconducting QUantum Interference Device) is an extremely sensitive magnetometer based on Josephson junctions and flux quantization.

- **DC SQUID:** a superconducting ring interrupted by **two Josephson junctions in parallel**. A bias current divides between the two arms. The maximum supercurrent of the device depends on the magnetic flux through the ring and **oscillates periodically with a period of one flux quantum Φ_{0}** (an interference effect between the two junctions, like a double slit). By counting oscillations of the voltage across the SQUID, changes of flux much smaller than Φ_{0} can be measured.

SQUIDs can detect magnetic fields as small as about **10^{−15} T** (the field of the human brain is about 10^{−13} T). Uses: magnetoencephalography (MEG) and magnetocardiography, geophysical prospecting, non-destructive testing, and readout of superconducting quantum bits.

:::note Example 11 (AC Josephson frequency)
A DC voltage of 10 μV is applied across a Josephson junction. Find the frequency of the alternating supercurrent.
f = 2eV/h = (2 × 1.602 × 10^{−19} × 10 × 10^{−6})/6.626 × 10^{−34} = **4.84 × 10^{9} Hz ≈ 4.84 GHz**
:::

:::note Example 12 (flux quantum)
Calculate the flux quantum, and the number of flux quanta through a ring of area 1 mm^{2} in a field of 10^{−4} T.
Φ_{0} = h/2e = 6.626 × 10^{−34}/(2 × 1.602 × 10^{−19}) = **2.07 × 10^{−15} Wb**
Φ = BA = 10^{−4} × 10^{−6} = 10^{−10} Wb;  n = Φ/Φ_{0} = 10^{−10}/2.07 × 10^{−15} ≈ **4.8 × 10^{4} flux quanta**
:::

:::note Example 13 (SQUID sensitivity)
A DC SQUID has a loop area of 1 mm^{2} and can resolve a flux change of 10^{−6} Φ_{0}. Find the smallest magnetic field change it can detect.
ΔB = ΔΦ/A = 10^{−6} × 2.07 × 10^{−15}/10^{−6} = **2.1 × 10^{−15} T** (about a hundred-millionth of the Earth's field, smaller than the field of the brain)
:::

:::note Example 14 (Josephson voltage standard)
What DC voltage across a Josephson junction produces an AC supercurrent of 10 GHz?
V = hf/2e = 6.626 × 10^{−34} × 10^{10}/(2 × 1.602 × 10^{−19}) = **20.7 μV**. Arrays of thousands of junctions driven by microwaves give precise voltages of about 1 V or 10 V for voltage standards.
:::

## 4.5.4 Practice problems (with answers)

:::panel
1. For tin, T_{c} = 3.7 K and H_{c}(0) = 2.4 × 10^{4} A/m. Find H_{c} at 2 K. Answer: 1.7 × 10^{4} A/m.
2. Find the critical current of a tin wire of diameter 1 mm at 2 K. Answer: I_{c} = 2πrH_{c} ≈ 53 A.
3. Estimate the energy gap of lead (T_{c} = 7.2 K) using BCS theory. Answer: 2Δ ≈ 2.2 meV.
4. A Josephson junction carries an AC supercurrent at 483.6 MHz. Find the DC voltage. Answer: 1 μV.
5. How many flux quanta thread a 1 cm^{2} ring in the Earth's field (5 × 10^{−5} T)? Answer: about 2.4 × 10^{6}.
6. Explain why the flux quantum is h/2e and not h/e.
:::

# 4.6 Applications of Superconductors

## 4.6.1 Superconducting magnet

A coil of superconducting wire carries a very large current **without any I^{2}R loss**. So it makes a **strong and very constant field** (1.5 to 20 T). A copper coil for the same field would need megawatts of power and cooling water.

:::fig Superconducting magnet
type: draw
size: 460 123
poly 60.0 21.6 200.0 21.6 200.0 109.6 60.0 109.6 thin fill=grey
poly 68.0 29.6 192.0 29.6 192.0 109.6 68.0 109.6 thin fill=white
poly 76.0 35.6 184.0 35.6 184.0 105.6 76.0 105.6 thin fill=grey
poly 82.0 41.6 178.0 41.6 178.0 105.6 82.0 105.6 thin fill=blue
text 130.0 91 "liquid He, 4.2 K" center size=6.6
poly 100.0 49.6 110.0 49.6 110.0 54.6 100.0 54.6 thin fill=cream
poly 100.0 56.6 110.0 56.6 110.0 61.6 100.0 61.6 thin fill=cream
poly 100.0 63.6 110.0 63.6 110.0 68.6 100.0 68.6 thin fill=cream
poly 100.0 70.6 110.0 70.6 110.0 75.6 100.0 75.6 thin fill=cream
poly 100.0 77.6 110.0 77.6 110.0 82.6 100.0 82.6 thin fill=cream
poly 150.0 49.6 160.0 49.6 160.0 54.6 150.0 54.6 thin fill=cream
poly 150.0 56.6 160.0 56.6 160.0 61.6 150.0 61.6 thin fill=cream
poly 150.0 63.6 160.0 63.6 160.0 68.6 150.0 68.6 thin fill=cream
poly 150.0 70.6 160.0 70.6 160.0 75.6 150.0 75.6 thin fill=cream
poly 150.0 77.6 160.0 77.6 160.0 82.6 150.0 82.6 thin fill=cream
arrow 122.0 47.6 122.0 87.6 red
arrow 130.0 47.6 130.0 87.6 red
arrow 138.0 47.6 138.0 87.6 red
line 105.0 65.6 40.0 65.6 thin
dot 105.0 65.6
text 37.0 63 "Nb-Ti coil" right size=6.8
text 134.0 37 "" center size=6
line 72.0 61.6 36.0 97.6 thin
dot 72.0 61.6
text 33.0 95 "vacuum" right size=6.8
line 188.0 51.6 214.0 41.6 thin
dot 188.0 51.6
text 217.0 39 "cryostat" left size=6.8
text 130.0 7 "magnet in a cryostat" center bold size=7
pline 290.0 31.6 290.0 53.6 navy
pline 290.0 71.6 290.0 93.6 navy
circle 290.0 62.6 9 fill=white
arrow 290.0 56.6 290.0 69.2 navy
pline 290.0 93.6 350.0 93.6 420.0 93.6 navy
pline 290.0 31.6 350.0 31.6 420.0 31.6 navy
pline 350.0 93.6 350.0 75.6 353.6 73.4 346.4 69.1 353.6 64.8 346.4 60.4 353.6 56.1 346.4 51.8 350.0 49.6 350.0 31.6 navy
pline 420.0 93.6 420.0 76.6 420.0 76.6 422.2 76.1 423.8 74.8 424.4 73.1 423.8 71.4 422.2 70.1 420.0 69.6 420.0 69.6 422.2 69.1 423.8 67.8 424.4 66.1 423.8 64.4 422.2 63.1 420.0 62.6 420.0 62.6 422.2 62.1 423.8 60.8 424.4 59.1 423.8 57.4 422.2 56.1 420.0 55.6 420.0 55.6 422.2 55.1 423.8 53.8 424.4 52.1 423.8 50.4 422.2 49.1 420.0 48.6 420.0 31.6 navy
text 434.0 60 "coil" left size=7.2
dot 350.0 93.6
dot 350.0 31.6
text 278.0 60 "supply" right size=6.8
text 338.0 60 "switch" right size=6.8
arrow 372.0 105.6 398.0 105.6 red
text 385.0 111 "persistent current" center size=6.6
text 354.0 7 "persistent switch" center bold size=7
:::

**Construction:** thin filaments of **Nb-Ti** (up to about 9 T at 4.2 K) or **Nb_{3}Sn** (up to about 20 T) lie in a copper wire. The coil is in **liquid helium** (4.2 K) in a cryostat with vacuum and radiation shields.

**Persistent mode:** the ends of the coil are joined by a short piece of superconductor, the **persistent switch**. While a heater keeps the switch normal, the supply raises the current in the coil. Then the heater is switched off, the switch becomes superconducting, and the current flows in the closed ring for years. The supply is removed.

**Quench:** if a small part becomes normal, it is heated by the current, and the whole coil quickly becomes normal. The stored energy boils off the helium. The copper around the filaments and a protection circuit carry the current in this case.

**Uses:** MRI and NMR, particle accelerators, fusion machines, magnetic separation, energy storage (SMES), MAGLEV.

:::note Example 15 (energy in a superconducting magnet)
An MRI magnet has an inductance of 30 H and carries 400 A. Find the stored energy. How many litres of liquid helium boil off in a quench if the heat of evaporation is 2.6 kJ per litre?
W = ½LI^{2} = ½ × 30 × 400^{2} = **2.4 MJ**. Volume = 2.4 × 10^{6}/2600 = **920 litres**. So a quench pipe to the outside is necessary.
:::

## 4.6.2 MAGLEV

**MAGLEV** (magnetic levitation) trains are lifted and moved by magnetic fields. They do not touch the track.

:::fig MAGLEV train with superconducting magnets
type: draw
size: 460 132
poly 50.0 23.6 190.0 23.6 190.0 69.6 176.0 69.6 176.0 37.6 64.0 37.6 64.0 69.6 50.0 69.6 thin fill=grey
poly 160.0 101.6 158.9 105.6 156.0 108.5 152.0 109.6 88.0 109.6 84.0 108.5 81.1 105.6 80.0 101.6 80.0 55.6 81.1 51.6 84.0 48.7 88.0 47.6 152.0 47.6 156.0 48.7 158.9 51.6 160.0 55.6 thin fill=blue
poly 70.0 49.6 78.0 49.6 78.0 63.6 70.0 63.6 thin fill=pink
poly 63.0 43.6 65.0 43.6 65.0 67.6 63.0 67.6 thin fill=cream
poly 162.0 49.6 170.0 49.6 170.0 63.6 162.0 63.6 thin fill=pink
poly 175.0 43.6 177.0 43.6 177.0 67.6 175.0 67.6 thin fill=cream
text 120.0 79 "train" center bold size=7.2
dim 130.0 37.6 130.0 47.6 ""
text 134.0 40 "gap 10 cm" left size=6.4
line 166.0 61.6 178.0 117.6 thin
dot 166.0 61.6
text 178.0 120 "superconducting magnet" center size=6.8
line 64.0 55.6 44.0 89.6 thin
dot 64.0 55.6
text 41.0 87 "wall coils" right size=6.8
text 120.0 27 "guideway" center size=6.8
text 120.0 7 "cross section" center bold size=7
poly 290.0 93.6 310.0 93.6 310.0 105.6 290.0 105.6 thin fill=pink
text 300.0 97 "N" center bold size=7
poly 290.0 45.6 310.0 45.6 310.0 57.6 290.0 57.6 thin fill=blue
text 300.0 49 "S" center bold size=7
poly 316.0 93.6 336.0 93.6 336.0 105.6 316.0 105.6 thin fill=blue
text 326.0 97 "S" center bold size=7
poly 316.0 45.6 336.0 45.6 336.0 57.6 316.0 57.6 thin fill=pink
text 326.0 49 "N" center bold size=7
poly 342.0 93.6 362.0 93.6 362.0 105.6 342.0 105.6 thin fill=pink
text 352.0 97 "N" center bold size=7
poly 342.0 45.6 362.0 45.6 362.0 57.6 342.0 57.6 thin fill=blue
text 352.0 49 "S" center bold size=7
poly 368.0 93.6 388.0 93.6 388.0 105.6 368.0 105.6 thin fill=blue
text 378.0 97 "S" center bold size=7
poly 368.0 45.6 388.0 45.6 388.0 57.6 368.0 57.6 thin fill=pink
text 378.0 49 "N" center bold size=7
poly 394.0 93.6 414.0 93.6 414.0 105.6 394.0 105.6 thin fill=pink
text 404.0 97 "N" center bold size=7
poly 394.0 45.6 414.0 45.6 414.0 57.6 394.0 57.6 thin fill=blue
text 404.0 49 "S" center bold size=7
poly 420.0 93.6 440.0 93.6 440.0 105.6 420.0 105.6 thin fill=blue
text 430.0 97 "S" center bold size=7
poly 420.0 45.6 440.0 45.6 440.0 57.6 420.0 57.6 thin fill=pink
text 430.0 49 "N" center bold size=7
poly 422.0 81.6 421.2 84.6 419.0 86.8 416.0 87.6 318.0 87.6 315.0 86.8 312.8 84.6 312.0 81.6 312.0 69.6 312.8 66.6 315.0 64.4 318.0 63.6 416.0 63.6 419.0 64.4 421.2 66.6 422.0 69.6 thin fill=white
text 326.0 73 "N" center bold size=7.4
text 352.0 73 "S" center bold size=7.4
text 378.0 73 "N" center bold size=7.4
text 404.0 73 "S" center bold size=7.4
arrow 426.0 75.6 454.0 75.6 red
text 440.0 81 "motion" center size=6.6
text 366.0 23 "propulsion: poles in the walls move forwards" center bold size=7
:::

- **Levitation:** the moving superconducting magnets of the train induce currents in the coils of the side walls (figure-of-eight coils). The fields **repel below and attract above**, so the train floats about 10 cm high. This works above about 150 km/h; below this speed the train runs on wheels.
- **Guidance:** if the train moves to one side, the coils push it back to the middle.
- **Propulsion:** an alternating current in the wall coils makes a **travelling magnetic field** (linear synchronous motor). It pulls the train forwards. The frequency sets the speed; reversed, it is a brake.

**Advantages:** no friction and wear of wheels, very high speed (the Japanese L0 train reached 603 km/h in 2015), quiet, safe against derailment. **Limits:** very expensive track, cooling system, cannot use the normal rails.

:::note Example 16 (lift by a magnetic field)
The magnetic pressure is B^{2}/(2μ_{0}). Find the area that is needed to lift a wagon of 25 000 kg with a field of 1.0 T.
p = 1.0^{2}/(2 × 4π × 10^{−7}) = 3.98 × 10^{5} N/m^{2}. Area = 25 000 × 9.81/3.98 × 10^{5} = **0.62 m^{2}**.
:::

## 4.6.3 Other applications

| Application | How superconductivity is used |
|---|---|
| MRI scanners | Nb-Ti magnets in persistent mode give strong, very stable fields (1.5 to 3 T) |
| Particle accelerators (e.g. LHC) | Superconducting magnets bend and focus particle beams; superconducting RF cavities accelerate them |
| Power cables, transformers, fault-current limiters | Carry large currents with no resistive loss |
| SQUIDs | Ultra-sensitive magnetic-field measurement in medicine and geophysics |
| Quantum computers | Superconducting qubits built from Josephson junctions |
| Single-photon detectors | Superconducting nanowire single-photon detectors count single photons |

# Quick Revision

:::panel
- Superconductivity: zero resistance below T_{c} (Onnes, Hg, 4.2 K). Persistent currents flow for years in a ring.
- Meissner effect: flux expulsion below T_{c}; B = 0, χ = −1 (perfect diamagnet); more than perfect conductivity.
- Critical field H_{c}(T) = H_{c}(0)[1 − (T/T_{c})^{2}]. Silsbee: I_{c} = 2πrH_{c} from Ampere's law.
- Cooper pair: phonon-mediated attraction; (k↑, −k↓); boson; coherence length ξ; isotope effect T_{c} ∝ M^{−1/2}.
- Two-fluid model: n_{s}/n = 1 − (T/T_{c})^{4}; superelectrons short-circuit normal electrons.
- BCS: phase-coherent condensate of pairs; gap 2Δ(0) ≈ 3.52kT_{c}. Limitations: cuprates, unconventional pairing, strong coupling.
- High-T_{c}: cuprates with CuO_{2} planes, YBCO 92 K, liquid nitrogen 77 K, very high H_{c2}, not fully explained by BCS.
- Type I: one H_{c}, complete Meissner, pure metals. Type II: H_{c1}, H_{c2}, vortex (mixed) state; vortices carry Φ_{0} with normal cores; B_{c2} = Φ_{0}/(2πξ^{2}).
- Josephson: DC I = I_{c} sin δ at V = 0; AC f = 2eV/h (483.6 MHz/μV). Flux quantum Φ_{0} = h/2e = 2.07 × 10^{−15} Wb.
- DC SQUID: two junctions in a loop, current oscillates with period Φ_{0}; detects about 10^{−15} T.
- Superconducting magnet: Nb-Ti or Nb_{3}Sn in liquid helium, persistent switch, quench. MAGLEV: levitation, guidance, propulsion.
:::

# 4.7 Important Exam Questions

:::panel
1. What is superconductivity? Explain zero resistance, critical temperature and persistent current.
2. Explain the Meissner effect. Show that a superconductor is a perfect diamagnet.
3. Explain critical field and its temperature dependence. Derive the expression for the critical current of a cylindrical superconducting wire using Ampere's law (Silsbee effect).
4. Explain the formation of Cooper pairs through phonon mediation.
5. Explain the two-fluid model of superconductivity.
6. Discuss the BCS theory of superconductivity and its limitations. What is meant by the phase-coherent state?
7. What are high-T_{c} superconductors? Explain their properties and uses.
8. Distinguish between Type-I and Type-II superconductors. Explain the formation of vortices and the upper critical field.
9. Explain the construction and working of a superconducting magnet.
10. What is a Josephson junction? Explain the DC and AC Josephson effects and flux quantization.
11. Explain the working of a DC SQUID. Explain the MAGLEV train with superconducting magnets.
12. Numerical: critical field at a given temperature; critical current of a wire; AC Josephson frequency; energy gap from T_{c}.
:::
