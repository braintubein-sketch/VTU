---
code: 1BPHEC102
subject: Quantum Physics and Electronic Sensors
scheme: VTU 2025 Scheme
module: 2
title: Electrical Properties of Metals and Semiconductors
syllabus: Failures of classical free electron theory, mechanisms of electron scattering in solids, Matthiessen's rule, assumptions of quantum free electron theory, density of states, Fermi-Dirac statistics, Fermi energy, variation of Fermi factor with temperature and energy, expression for carrier concentration in a conductor, mention of expression for electrical conductivity, success of quantum free electron theory of metals, derivation of electron concentration in an intrinsic semiconductor, expression for electron and hole concentration in extrinsic semiconductor (qualitative), Fermi level for intrinsic (with derivation) and extrinsic semiconductor (no derivation), Hall effect, numerical problems. (Text: Sharma and Sharma, Engineering Physics; S. O. Pillai, Solid State Physics; Ref: Beiser; Dekker, Solid State Physics)
---

# 2.1 Classical Free Electron Theory and its Failures

## 2.1.1 The classical (Drude-Lorentz) theory

The **classical free electron theory** (Drude, 1900; extended by Lorentz) explained electrical and thermal conduction in metals with these assumptions:

- A metal contains a large number of **free (valence) electrons** that move freely through the lattice of positive ions, like the molecules of a gas (**electron gas**).
- The electrons obey **classical (Maxwell-Boltzmann) statistics** and the laws of kinetic theory: their average kinetic energy is (3/2)kT.
- The electrons move in a **uniform potential** (the attraction of the ions and repulsion between electrons are neglected).
- Under an electric field E, the electrons acquire a **drift velocity** v_{d} opposite to E, limited by **collisions** with the ions; the average time between collisions is the **relaxation time** τ.

The theory gives Ohm's law with conductivity **σ = ne^{2}τ/m** (n = number of free electrons per m^{3}), and correctly predicts the Wiedemann-Franz law (the ratio of thermal to electrical conductivity is proportional to T).

## 2.1.2 Failures of the classical free electron theory

| Property | Classical prediction | Experimental fact |
|---|---|---|
| Electronic specific heat | Each electron contributes (3/2)k, so the electronic specific heat is (3/2)R per mole | Observed electronic specific heat is only about 1% of this |
| Temperature dependence of resistivity | ρ ∝ √T (since σ depends on the thermal speed of electrons) | ρ ∝ T for metals at ordinary temperatures |
| Dependence on electron concentration | σ ∝ n, so metals with more valence electrons should conduct better | Zinc (divalent) and aluminium (trivalent) conduct less well than copper and silver (monovalent) |
| Mean free path | A few ångströms (about the ion spacing) | Hundreds of ångströms at room temperature, much more at low temperature |
| Paramagnetic susceptibility | χ ∝ 1/T (Curie's law) | Nearly independent of temperature and much smaller |
| Other phenomena | No explanation | Cannot explain superconductivity, semiconductors, insulators, or positive Hall coefficients |

These failures show that electrons in a metal do **not** behave like classical gas molecules. The quantum free electron theory (Section 2.3) removes most of them.

# 2.2 Mechanisms of Electron Scattering; Matthiessen's Rule

In a **perfect, static lattice** an electron wave would move through the crystal without any scattering: a perfect crystal at 0 K would have zero resistance. Resistance arises because electrons are **scattered** by anything that disturbs the perfect periodicity of the lattice:

- **Phonon (lattice-vibration) scattering:** the ions vibrate about their mean positions; the amplitude of vibration increases with temperature. Scattering by these vibrations (phonons) gives a resistivity **ρ_{ph}(T)** that is **proportional to T** at ordinary temperatures and falls towards zero as T → 0.
- **Impurity and defect scattering:** impurity atoms, vacancies, dislocations and grain boundaries also scatter electrons. This gives a resistivity **ρ_{i}** that is essentially **independent of temperature**; it depends only on the purity and perfection of the sample.

The two mechanisms act independently, so their scattering rates add: 1/τ = 1/τ_{ph} + 1/τ_{i}. Since ρ = m/(ne^{2}τ), the resistivities add too:

**Matthiessen's rule:   ρ = ρ_{ph}(T) + ρ_{i}**

The temperature-independent part ρ_{i} is called the **residual resistivity**: it is the resistivity that remains as T → 0. The ratio ρ(300 K)/ρ(4 K) (the residual resistance ratio) is used to judge the purity of a metal.

:::fig Contributions to the resistivity of a metal (Matthiessen's rule)
type: cards
cols: 3
Phonon scattering | ρ_ph proportional to T; zero at 0 K | blue
Impurity / defect scattering | ρ_i constant; residual resistivity | cream
Total resistivity | ρ = ρ_ph(T) + ρ_i | green
:::

:::note Example 1
The resistivity of a copper sample is 1.70 × 10^{−8} Ω m at 300 K and 0.02 × 10^{−8} Ω m at 4 K. Find the residual resistivity, the phonon contribution at 300 K, and the resistivity at 400 K (assume ρ_{ph} ∝ T).
At 4 K the phonon part is negligible: ρ_{i} = **0.02 × 10^{−8} Ω m**.
At 300 K: ρ_{ph} = 1.70 × 10^{−8} − 0.02 × 10^{−8} = **1.68 × 10^{−8} Ω m**.
At 400 K: ρ_{ph} = 1.68 × 10^{−8} × (400/300) = 2.24 × 10^{−8}; ρ = 2.24 × 10^{−8} + 0.02 × 10^{−8} = **2.26 × 10^{−8} Ω m**.
:::

# 2.3 Quantum Free Electron Theory

## 2.3.1 Assumptions (Sommerfeld, 1928)

- The **energy levels** of the free electrons are **quantised** (the electrons are like particles in a three-dimensional box the size of the metal).
- The electrons obey the **Pauli exclusion principle**: each energy state can hold at most two electrons (with opposite spins).
- The distribution of electrons among the energy levels follows **Fermi-Dirac statistics**, not classical statistics.
- The free electrons move in a **constant (uniform) potential** inside the metal and are held in by the potential barrier at the surface.
- The attraction between electrons and ions and the repulsion between electrons are **neglected** (the electrons are "free").

## 2.3.2 Density of states

Because the energy levels are very closely spaced, we describe them by the **density of states g(E)**: the number of available states per unit energy range per unit volume. Counting the states of an electron in a three-dimensional box (including two spin orientations) gives

**g(E) dE = (8√2 π m^{3/2}/h^{3}) E^{1/2} dE**

The density of states **increases as √E**: there are more states available at higher energies.

## 2.3.3 Fermi-Dirac statistics and the Fermi factor

The probability that an energy state E is **occupied** by an electron at temperature T is given by the **Fermi factor** (Fermi-Dirac distribution function):

**f(E) = 1 / [e^{(E − E_{F})/kT} + 1]**

where **E_{F}** is the **Fermi energy**.

**Variation of f(E) with energy and temperature:**

| Condition | Value of f(E) | Meaning |
|---|---|---|
| T = 0 K, E < E_{F} | f(E) = 1 | all states below E_{F} are full |
| T = 0 K, E > E_{F} | f(E) = 0 | all states above E_{F} are empty |
| T > 0 K, E = E_{F} | f(E) = 1/2 | E_{F} is the level with 50% occupation probability |
| T > 0 K, E < E_{F} by a few kT | f(E) slightly less than 1 | a few electrons just below E_{F} are excited |
| T > 0 K, E > E_{F} by a few kT | f(E) small but non-zero | they occupy states just above E_{F} |

At 0 K the Fermi function is a **step**; at higher temperatures the step is **smeared out** over a range of a few kT around E_{F} (kT ≈ 0.026 eV at 300 K, small compared with E_{F} ≈ several eV). Only electrons within about kT of E_{F} can gain thermal energy.

**Fermi energy:** at 0 K, the Fermi energy E_{F} is the **energy of the highest occupied level**. At any temperature, it is the energy at which the occupation probability is 1/2. Related quantities: Fermi velocity v_{F} = √(2E_{F}/m) and **Fermi temperature T_{F} = E_{F}/k**.

## 2.3.4 Carrier concentration in a conductor and Fermi energy

The number of electrons per unit volume is found by adding up the occupied states. At 0 K all states up to E_{F} are full (f = 1):

n = ∫ from 0 to E_{F} of g(E) dE = (8√2 π m^{3/2}/h^{3}) ∫ E^{1/2} dE = (8√2 π m^{3/2}/h^{3}) (2/3) E_{F}^{3/2}

**n = (16√2 π m^{3/2}/3h^{3}) E_{F}^{3/2}**

Solving for E_{F}:

**E_{F} = (h^{2}/8m)(3n/π)^{2/3}**

So the Fermi energy depends only on the free-electron concentration n: metals with more free electrons per unit volume have a higher Fermi energy.

## 2.3.5 Electrical conductivity (expression only)

In the quantum theory only the electrons near the Fermi level take part in conduction. The conductivity is

**σ = ne^{2}τ/m***   (equivalently σ = ne^{2}λ_{F}/(m* v_{F}))

where m* is the **effective mass** of the electron, τ the relaxation time and λ_{F} = v_{F}τ the mean free path of electrons at the Fermi level.

## 2.3.6 Success of the quantum free electron theory

- **Specific heat:** only electrons within about kT of E_{F} can absorb thermal energy, a fraction of roughly kT/E_{F} (about 1% at room temperature). This explains the very small electronic specific heat.
- **Temperature dependence of resistivity:** the Fermi velocity v_{F} does not depend on T, while scattering by phonons increases in proportion to T, so ρ ∝ T, as observed.
- **Electron concentration:** σ depends on n/m* and on τ (through the mean free path λ_{F}), not on n alone. Divalent and trivalent metals can have smaller τ or larger m*, explaining why they conduct less well than copper.
- **Mean free path:** using v_{F} (about 10^{6} m/s) in place of the classical thermal speed gives mean free paths of hundreds of ångströms, as measured.
- **Paramagnetism:** only electrons near E_{F} can flip their spin direction, giving a small, temperature-independent susceptibility.

:::note Example 2 (Fermi energy of copper)
Calculate the Fermi energy and Fermi temperature of copper, which has 8.5 × 10^{28} free electrons per m^{3}.
3n/π = 3 × 8.5 × 10^{28}/3.1416 = 8.117 × 10^{28};   (8.117 × 10^{28})^{2/3} = 1.873 × 10^{19}
h^{2}/8m = (6.626 × 10^{−34})^{2}/(8 × 9.11 × 10^{−31}) = 6.024 × 10^{−38}
E_{F} = 6.024 × 10^{−38} × 1.873 × 10^{19} = 1.128 × 10^{−18} J = **7.04 eV**
T_{F} = E_{F}/k = 1.128 × 10^{−18}/1.38 × 10^{−23} = **8.17 × 10^{4} K**
:::

:::note Example 3 (Fermi factor)
Find the probability that a state 0.1 eV above the Fermi level is occupied at 300 K. What is it for a state 0.1 eV below E_{F}?
kT = 1.38 × 10^{−23} × 300/1.602 × 10^{−19} = 0.02585 eV;   (E − E_{F})/kT = 0.1/0.02585 = 3.868
f = 1/(e^{3.868} + 1) = 1/(47.85 + 1) = **0.0205** (about 2%)
For E = E_{F} − 0.1 eV: f = 1/(e^{−3.868} + 1) = **0.9795** (= 1 − 0.0205)
:::

:::note Example 4
At what temperature is there a 1% probability that a state 0.5 eV above the Fermi energy is occupied?
0.01 = 1/(e^{x} + 1) ⇒ e^{x} = 99 ⇒ x = ln 99 = 4.595
x = (E − E_{F})/kT ⇒ T = 0.5 × 1.602 × 10^{−19}/(4.595 × 1.38 × 10^{−23}) = **1263 K**
:::

:::note Example 5 (relaxation time, mobility, mean free path)
For copper, ρ = 1.7 × 10^{−8} Ω m, n = 8.5 × 10^{28} m^{−3} and E_{F} = 7.04 eV. Find the relaxation time, mobility, Fermi velocity and mean free path.
τ = m/(ne^{2}ρ) = 9.11 × 10^{−31}/(8.5 × 10^{28} × (1.602 × 10^{−19})^{2} × 1.7 × 10^{−8}) = **2.46 × 10^{−14} s**
μ = eτ/m = 1.602 × 10^{−19} × 2.46 × 10^{−14}/9.11 × 10^{−31} = **4.3 × 10^{−3} m^{2}/(V s)**
v_{F} = √(2E_{F}/m) = √(2 × 1.128 × 10^{−18}/9.11 × 10^{−31}) = **1.57 × 10^{6} m/s**
λ = v_{F}τ = 1.57 × 10^{6} × 2.46 × 10^{−14} = **3.9 × 10^{−8} m ≈ 390 Å**: hundreds of ångströms, as the quantum theory explains.
:::

:::note Example 6 (density of states at the Fermi level)
Show that the density of states at the Fermi level is g(E_{F}) = 3n/(2E_{F}), and evaluate it for copper.
From n = (2/3) C E_{F}^{3/2} and g(E) = C E^{1/2} (C = 8√2πm^{3/2}/h^{3}): g(E_{F}) = C E_{F}^{1/2} = (3n/2E_{F}^{3/2}) E_{F}^{1/2} = 3n/(2E_{F}).
For copper: g(E_{F}) = 3 × 8.5 × 10^{28}/(2 × 7.04 eV) = **1.81 × 10^{28} states per eV per m^{3}**.
:::

| Feature | Classical free electron theory | Quantum free electron theory |
|---|---|---|
| Statistics | Maxwell-Boltzmann | Fermi-Dirac (Pauli exclusion principle) |
| Electron energies | Continuous; average (3/2)kT | Quantised levels filled up to E_{F} (several eV) |
| Electrons taking part | All free electrons | Only those within about kT of E_{F} |
| Speed used | Thermal speed √(3kT/m) (about 10^{5} m/s) | Fermi velocity v_{F} (about 10^{6} m/s, independent of T) |
| Specific heat, ρ(T), mean free path | Wrong | Correct |

# 2.4 Semiconductors: Carrier Concentration and Fermi Level

## 2.4.1 Intrinsic semiconductors

A pure semiconductor (Si, Ge) is **intrinsic**. At 0 K the valence band is full and the conduction band empty; at room temperature, thermal energy breaks some covalent bonds, lifting electrons across the **energy gap E_{g} = E_{c} − E_{v}** into the conduction band and leaving the same number of **holes** in the valence band. So in an intrinsic semiconductor **n = p = n_{i}**.

## 2.4.2 Derivation of electron concentration in the conduction band

The number of electrons per unit volume in the conduction band (energies from E_{c} upwards) is

n = ∫ from E_{c} to ∞ of g_{c}(E) f(E) dE

For electrons in the conduction band the density of states is g_{c}(E) = (8√2 π m_{e}*^{3/2}/h^{3}) (E − E_{c})^{1/2}, measured from the bottom of the band. For energies in the conduction band, E − E_{F} ≫ kT, so the Fermi factor reduces to the **Boltzmann form**: f(E) ≈ e^{−(E − E_{F})/kT}. Then

n = (8√2 π m_{e}*^{3/2}/h^{3}) ∫ (E − E_{c})^{1/2} e^{−(E − E_{F})/kT} dE

Put x = (E − E_{c})/kT. Then E − E_{F} = (E_{c} − E_{F}) + xkT and dE = kT dx:

n = (8√2 π m_{e}*^{3/2}/h^{3}) (kT)^{3/2} e^{−(E_{c} − E_{F})/kT} ∫ from 0 to ∞ of x^{1/2} e^{−x} dx

The integral equals √π/2. Simplifying:

**n = N_{c} e^{−(E_{c} − E_{F})/kT}**,   where **N_{c} = 2(2π m_{e}* kT/h^{2})^{3/2}**

N_{c} is the **effective density of states** in the conduction band. Similarly, the hole concentration in the valence band is

**p = N_{v} e^{−(E_{F} − E_{v})/kT}**,   where **N_{v} = 2(2π m_{h}* kT/h^{2})^{3/2}**

## 2.4.3 Fermi level in an intrinsic semiconductor (derivation)

In an intrinsic semiconductor n = p:

N_{c} e^{−(E_{c} − E_{F})/kT} = N_{v} e^{−(E_{F} − E_{v})/kT}

Taking logarithms: −(E_{c} − E_{F})/kT + ln N_{c} = −(E_{F} − E_{v})/kT + ln N_{v}

2E_{F}/kT = (E_{c} + E_{v})/kT + ln(N_{v}/N_{c}), and N_{v}/N_{c} = (m_{h}*/m_{e}*)^{3/2}, so

**E_{F} = (E_{c} + E_{v})/2 + (3/4) kT ln(m_{h}*/m_{e}*)**

If the effective masses of electrons and holes are equal (m_{h}* = m_{e}*), the logarithm is zero and **E_{F} = (E_{c} + E_{v})/2**: the **Fermi level lies exactly in the middle of the energy gap**. In practice it is very close to the middle and shifts only slightly with temperature.

**Intrinsic carrier concentration:** n_{i}^{2} = np = N_{c}N_{v} e^{−(E_{c} − E_{v})/kT}, so **n_{i} = √(N_{c}N_{v}) e^{−E_{g}/2kT}**. n_{i} rises very rapidly with temperature and falls rapidly with increasing band gap.

:::note Example 7 (effect of band gap on n_{i})
Compare the intrinsic carrier concentrations of germanium (E_{g} = 0.67 eV) and silicon (E_{g} = 1.1 eV) at 300 K, assuming equal N_{c}N_{v}.
n_{i}(Ge)/n_{i}(Si) = e^{−0.67/2kT}/e^{−1.1/2kT} = e^{(1.1 − 0.67)/(2 × 0.02585)} = e^{8.32} ≈ **4.1 × 10^{3}**
The small reduction in band gap increases n_{i} several thousand times, which is why Ge devices are more temperature-sensitive than Si devices.
:::

## 2.4.4 Extrinsic semiconductors (qualitative)

Adding a small amount of impurity (**doping**) makes an **extrinsic** semiconductor:

| Type | Dopant | Majority carriers | Carrier concentrations (all impurities ionised) | Fermi level |
|---|---|---|---|---|
| n-type | Pentavalent (P, As, Sb): **donors**, level just below E_{c} | Electrons | n ≈ N_{D}, p ≈ n_{i}^{2}/N_{D} | Close to the conduction band, between the donor level and E_{c} |
| p-type | Trivalent (B, Al, Ga): **acceptors**, level just above E_{v} | Holes | p ≈ N_{A}, n ≈ n_{i}^{2}/N_{A} | Close to the valence band, between E_{v} and the acceptor level |

For both types the **mass-action law np = n_{i}^{2}** holds. As temperature increases, intrinsic carriers become important and the Fermi level of both n-type and p-type material **moves towards the middle of the gap**; with heavier doping it moves closer to the respective band edge.

:::fig Position of the Fermi level
type: layers
labelw: 120
Conduction band E_c | electrons; n-type Fermi level just below here | blue
Mid-gap | intrinsic Fermi level (E_c + E_v)/2 | cream
Valence band E_v | holes; p-type Fermi level just above here | pink
:::

## 2.4.5 Conductivity of semiconductors

Both electrons and holes carry current, so the conductivity of a semiconductor is

**σ = e(n μ_{e} + p μ_{h})**

where μ_{e} and μ_{h} are the electron and hole mobilities. For an intrinsic semiconductor, **σ_{i} = n_{i} e(μ_{e} + μ_{h})**. Since n_{i} ∝ e^{−E_{g}/2kT}, the conductivity **increases rapidly with temperature** (the opposite of metals): σ ∝ e^{−E_{g}/2kT}, so ln σ plotted against 1/T is a straight line of slope −E_{g}/2k. This is how the **energy gap is measured** in the laboratory.

:::note Example 8 (conductivity of intrinsic silicon)
For intrinsic Si at 300 K, n_{i} = 1.5 × 10^{16} m^{−3}, μ_{e} = 0.135 m^{2}/(V s), μ_{h} = 0.048 m^{2}/(V s). Find its conductivity and resistivity.
σ = n_{i}e(μ_{e} + μ_{h}) = 1.5 × 10^{16} × 1.602 × 10^{−19} × 0.183 = **4.4 × 10^{−4} S/m**;  ρ = 1/σ ≈ **2.3 × 10^{3} Ω m**
:::

:::note Example 9 (doped silicon)
Silicon is doped with 10^{22} donor atoms per m^{3} (n_{i} = 1.5 × 10^{16} m^{−3}). Find the electron and hole concentrations and the conductivity (μ_{e} = 0.135 m^{2}/(V s)).
n ≈ N_{D} = **10^{22} m^{−3}**;  p = n_{i}^{2}/N_{D} = (1.5 × 10^{16})^{2}/10^{22} = **2.25 × 10^{10} m^{−3}**
σ ≈ neμ_{e} = 10^{22} × 1.602 × 10^{−19} × 0.135 = **216 S/m**: about 500,000 times the intrinsic value.
:::

:::note Example 10 (band gap from resistance)
The resistance of a semiconductor sample falls from 1000 Ω at 300 K to 100 Ω at 360 K. Estimate its band gap.
R ∝ e^{E_{g}/2kT} ⇒ ln(R_{1}/R_{2}) = (E_{g}/2k)(1/T_{1} − 1/T_{2})
ln 10 = (E_{g}/2k)(1/300 − 1/360) = (E_{g}/2k)(5.556 × 10^{−4})
E_{g} = 2 × 8.617 × 10^{−5} eV/K × 2.3026/5.556 × 10^{−4} = **0.71 eV** (close to germanium)
:::

# 2.5 Hall Effect

## 2.5.1 Principle and derivation

**Hall effect:** when a **magnetic field B** is applied **perpendicular** to the direction of a **current I** in a conductor or semiconductor, a **voltage V_{H}** (the **Hall voltage**) develops across the specimen in the direction **perpendicular to both** I and B.

Consider a rectangular slab of width w (along y) and thickness t (along z), carrying current I along x, with B along z. The charge carriers (charge q, drift velocity v along x) experience the Lorentz force qvB along y and drift to one face. Charge builds up until the electric field E_{H} it creates balances the magnetic force:

**qE_{H} = qvB ⇒ E_{H} = vB**

The current density is J = nqv (n = carrier concentration), so v = J/(nq) and

**E_{H} = JB/(nq) = R_{H} J B**,   where the **Hall coefficient R_{H} = 1/(nq)**

For electrons q = −e, so **R_{H} = −1/(ne)**; for holes **R_{H} = +1/(pe)**. Since E_{H} = V_{H}/w and J = I/(wt):

**V_{H} = R_{H} I B/t = IB/(nqt)**

:::fig Hall effect set-up
type: flow
Current I along x | carriers drift with velocity v | blue
Magnetic field B along z | Lorentz force qvB along y | cream
Charges pile up on one face | transverse field E_H | green
Equilibrium qE_H = qvB | Hall voltage V_H = IB/(nqt) | pink
:::

## 2.5.2 Uses of the Hall effect

- The **sign** of V_{H} (or R_{H}) tells whether the majority carriers are **electrons (n-type)** or **holes (p-type)**.
- The **carrier concentration**: n = 1/(|R_{H}| e) = IB/(e V_{H} t).
- The **mobility** of carriers: μ = σ|R_{H}| (σ from a resistivity measurement).
- **Hall sensors** measure magnetic fields and are used as contactless position/speed sensors (car wheels, brushless motors, phone compasses, current sensors).

:::note Example 11 (Hall voltage)
A semiconductor slab 1 mm thick carries a current of 10 mA in a magnetic field of 0.5 T. The carrier concentration is 10^{21} m^{−3}. Find the Hall voltage.
V_{H} = IB/(net) = (10 × 10^{−3} × 0.5)/(10^{21} × 1.602 × 10^{−19} × 10^{−3}) = 5 × 10^{−3}/0.1602 = **31.2 mV**
:::

:::note Example 12 (concentration and mobility)
The Hall coefficient of a specimen is 3.66 × 10^{−4} m^{3}/C and its conductivity is 112 S/m. Find the carrier concentration and mobility.
n = 1/(R_{H}e) = 1/(3.66 × 10^{−4} × 1.602 × 10^{−19}) = **1.71 × 10^{22} m^{−3}**
μ = σR_{H} = 112 × 3.66 × 10^{−4} = **0.041 m^{2}/(V s)**
:::

:::note Example 13 (Hall effect in a metal)
Find the Hall coefficient of copper (n = 8.5 × 10^{28} m^{−3}) and the Hall voltage across a strip 0.1 mm thick carrying 10 A in a field of 1 T.
R_{H} = −1/(ne) = −1/(8.5 × 10^{28} × 1.602 × 10^{−19}) = **−7.3 × 10^{−11} m^{3}/C** (negative: electrons)
V_{H} = IB/(net) = (10 × 1)/(8.5 × 10^{28} × 1.602 × 10^{−19} × 10^{−4}) = **7.3 μV**
Metals have huge n, so their Hall voltage is tiny. Semiconductors (much smaller n) give millivolts, which is why Hall sensors are made from semiconductors (InSb, GaAs, Si).
:::

:::note Example 14 (intrinsic Fermi level)
In a semiconductor the effective mass of holes is 4 times that of electrons. By how much is the Fermi level displaced from the middle of the gap at 300 K?
ΔE = (3/4) kT ln(m_{h}*/m_{e}*) = (3/4)(0.02585 eV) ln 4 = 0.75 × 0.02585 × 1.386 = **0.0269 eV**, i.e. about 27 meV **above** the mid-gap (towards the conduction band).
:::

## 2.5.3 Practice problems (with answers)

:::panel
1. Silver has 5.86 × 10^{28} free electrons per m^{3}. Find its Fermi energy. Answer: about 5.5 eV.
2. Find the Fermi factor for a state 0.2 eV above E_{F} at 500 K. Answer: kT = 0.0431 eV, f = 1/(e^{4.64} + 1) ≈ 0.0096.
3. At what energy (relative to E_{F}) is the occupation probability 0.9 at 300 K? Answer: E − E_{F} = kT ln(1/9) = −0.057 eV (57 meV below E_{F}).
4. The resistivity of a metal is 2.0 × 10^{−8} Ω m at 300 K and 0.05 × 10^{−8} Ω m at 4 K. Find the phonon resistivity at 300 K. Answer: 1.95 × 10^{−8} Ω m.
5. A p-type sample has Hall coefficient 3.0 × 10^{−4} m^{3}/C. Find the hole concentration. Answer: p = 1/(R_{H}e) = 2.1 × 10^{22} m^{−3}.
6. Show that the Fermi level of an intrinsic semiconductor with m_{h}* = m_{e}* lies at the centre of the band gap at all temperatures.
:::

# Quick Revision

:::panel
- Classical free electron theory: σ = ne^{2}τ/m; fails for specific heat (predicts (3/2)R), ρ ∝ √T (observed ∝ T), σ vs valency, mean free path, susceptibility, Hall coefficient sign.
- Scattering: phonons (ρ_{ph} ∝ T) and impurities/defects (ρ_{i} constant). Matthiessen's rule ρ = ρ_{ph}(T) + ρ_{i}; residual resistivity as T → 0.
- Quantum free electron theory: quantised levels, Pauli principle, Fermi-Dirac statistics, constant potential.
- Density of states g(E) = (8√2πm^{3/2}/h^{3}) E^{1/2}. Fermi factor f(E) = 1/(e^{(E − E_{F})/kT} + 1): step at 0 K; f(E_{F}) = 1/2 at any T; smeared over a few kT.
- n = (16√2πm^{3/2}/3h^{3}) E_{F}^{3/2}; E_{F} = (h^{2}/8m)(3n/π)^{2/3}; T_{F} = E_{F}/k. Copper: E_{F} ≈ 7 eV.
- Conductivity σ = ne^{2}τ/m*. Success: small electronic specific heat, ρ ∝ T, large mean free path.
- Intrinsic: n = N_{c} e^{−(E_{c} − E_{F})/kT}, N_{c} = 2(2πm_{e}*kT/h^{2})^{3/2}; E_{F} = (E_{c} + E_{v})/2 + (3/4)kT ln(m_{h}*/m_{e}*) ≈ mid-gap; n_{i} = √(N_{c}N_{v}) e^{−E_{g}/2kT}.
- Extrinsic: n-type n ≈ N_{D}, E_{F} near E_{c}; p-type p ≈ N_{A}, E_{F} near E_{v}; np = n_{i}^{2}.
- Hall effect: E_{H} = vB; R_{H} = 1/(nq) (negative for electrons); V_{H} = IB/(nqt); gives carrier type, n = 1/(R_{H}e), μ = σR_{H}.
:::

# 2.6 Important Exam Questions

:::panel
1. State the assumptions of the classical free electron theory and discuss its failures.
2. Explain the mechanisms of electron scattering in solids and state Matthiessen's rule.
3. State the assumptions of the quantum free electron theory. Define density of states.
4. Explain the Fermi-Dirac distribution and the variation of the Fermi factor with temperature and energy. Define Fermi energy.
5. Derive an expression for the concentration of free electrons in a metal in terms of the Fermi energy.
6. Discuss the success of the quantum free electron theory.
7. Derive an expression for the electron concentration in the conduction band of an intrinsic semiconductor.
8. Show that the Fermi level of an intrinsic semiconductor lies in the middle of the energy gap.
9. Explain qualitatively the carrier concentrations and Fermi level in n-type and p-type semiconductors.
10. What is the Hall effect? Derive an expression for the Hall voltage and Hall coefficient, and explain how the Hall effect is used.
11. Numerical: Fermi energy of copper (n = 8.5 × 10^{28} m^{−3}); probability of occupation 0.1 eV above E_{F} at 300 K; Hall voltage in a semiconductor slab.
:::
