---
code: 1BPHYS102
subject: Quantum Physics and Applications
scheme: VTU 2025 Scheme
module: 5
title: Quantum Computing
syllabus: Moore's law - limitation of VLSI, classical vs quantum computation, bit, qubit and its properties, Bloch sphere, Dirac notation, brief discussion on types of qubit, superconducting qubits, harmonic oscillator (qualitative) - need for anharmonicity, charge qubit, operators and operations (matrix form), quantum gates - Pauli gates, phase gate (S, T), Hadamard gate, two qubit gates - CNOT gate, entanglement, Bell states, predicting the outputs of various combinations of single and two-qubit gates, numerical problems. (Text: Parag K. Lala, Quantum Computing, McGraw Hill; Ref: Nielsen and Chuang, Quantum Computation and Quantum Information)
---

# 5.1 Moore's Law and the Limits of VLSI

**Moore's law:** in 1965 Gordon Moore (co-founder of Intel) observed that the **number of transistors on an integrated circuit doubles about every two years** (he first said every year, revised in 1975). For decades this exponential growth, achieved by shrinking transistors (VLSI scaling), made computers faster, cheaper and more power-efficient.

**Limitations of VLSI (why scaling is slowing down):**

- **Atomic limits:** transistor features are now only a few nanometres, a few tens of atoms across. Devices cannot shrink below the size of atoms.
- **Quantum tunnelling:** when the gate oxide and channel become very thin, electrons **tunnel** through barriers (Module 1), causing **leakage currents** that waste power and make transistors unreliable.
- **Power density and heat:** packing more transistors into the same area produces more heat than can be removed; clock speeds have stopped rising since about 2005.
- **Lithography and variability:** printing ever-smaller features is extremely difficult, and random variations between atoms-sized devices become significant.
- **Cost:** each new fabrication generation costs many billions of dollars.

These limits motivate **new computing paradigms**. **Quantum computing** does not just shrink classical transistors: it uses quantum effects (superposition, entanglement, interference) to process information in a fundamentally different way, offering huge speed-ups for certain problems (factoring, searching, simulating molecules and materials).

# 5.2 Classical vs Quantum Computation

| Feature | Classical computation | Quantum computation |
|---|---|---|
| Basic unit | **Bit**: either 0 or 1 | **Qubit**: a superposition α\|0⟩ + β\|1⟩ |
| State of n units | One of 2^{n} values at a time | A superposition of all 2^{n} basis states at once |
| Operations | Logic gates (AND, OR, NOT), mostly irreversible | Quantum gates: unitary matrices, always reversible |
| Reading the result | Reading does not disturb the bits | Measurement gives 0 or 1 with probabilities \|α\|^{2}, \|β\|^{2}, and collapses the state |
| Correlations | Bits are independent | Qubits can be **entangled** |
| Copying | Bits can be copied freely | Unknown quantum states cannot be copied (**no-cloning theorem**) |
| Parallelism | Sequential or parallel hardware | **Quantum parallelism** + interference |
| Physical realisation | Transistors (CMOS) | Superconducting circuits, trapped ions, photons, spins |
| Errors | Very low error rates | Fragile: decoherence and noise; need error correction |

# 5.3 Bit and Qubit

## 5.3.1 Bit and qubit

A classical **bit** has two possible states, 0 and 1, and at any time is in exactly one of them. A **quantum bit (qubit)** is a two-level quantum system (for example the two lowest energy levels of an atom or a circuit, two spin states or two polarisations of a photon). Its two basis states are written **|0⟩ and |1⟩**, and its general state is a **superposition**

**|ψ⟩ = α|0⟩ + β|1⟩**,  with α, β complex numbers and **|α|^{2} + |β|^{2} = 1**

## 5.3.2 Properties of a qubit

- **Superposition:** a qubit can be in a combination of |0⟩ and |1⟩ at the same time.
- **Measurement and collapse:** measuring the qubit gives 0 with probability |α|^{2} and 1 with probability |β|^{2}; after the measurement the qubit **collapses** into the state that was observed. We cannot read α and β directly from one qubit.
- **Normalisation:** |α|^{2} + |β|^{2} = 1 (probabilities add to 1).
- **Global phase does not matter:** |ψ⟩ and e^{iγ}|ψ⟩ describe the same physical state, but the **relative phase** between α and β does matter (it affects interference).
- **Entanglement:** two or more qubits can be correlated in ways impossible classically (Section 5.8).
- **No-cloning:** an unknown qubit state cannot be copied exactly.
- **Decoherence:** interaction with the environment destroys superpositions, so qubits must be isolated and operated quickly.

:::note Example 1 (normalisation and probabilities)
Normalise |ψ⟩ = 3|0⟩ + 4i|1⟩ and find the probabilities of measuring 0 and 1.
|3|^{2} + |4i|^{2} = 9 + 16 = 25, so the normalised state is |ψ⟩ = (3/5)|0⟩ + (4i/5)|1⟩.
P(0) = (3/5)^{2} = **0.36**;  P(1) = |4i/5|^{2} = 16/25 = **0.64**
:::

## 5.3.3 The no-cloning theorem

**Statement:** it is impossible to build a device that makes an exact copy of an **arbitrary unknown** quantum state, i.e. there is no unitary U with U|ψ⟩|0⟩ = |ψ⟩|ψ⟩ for every |ψ⟩.

**Idea of the proof:** suppose U copies |0⟩ and |1⟩: U|0⟩|0⟩ = |00⟩ and U|1⟩|0⟩ = |11⟩. Because U is linear, for |ψ⟩ = α|0⟩ + β|1⟩ it must give U|ψ⟩|0⟩ = α|00⟩ + β|11⟩. But a true copy would be |ψ⟩|ψ⟩ = α^{2}|00⟩ + αβ|01⟩ + αβ|10⟩ + β^{2}|11⟩, which is different unless α or β is zero. So no device can clone all states.

**Consequences:** quantum information cannot be backed up by copying (error correction must use entanglement instead), and an eavesdropper cannot copy the photons in **quantum key distribution** without disturbing them, which makes QKD secure.

# 5.4 Dirac Notation

Quantum states are written in **Dirac (bra-ket) notation**:

- A **ket** |ψ⟩ is a **column vector**. The computational basis states are |0⟩ = (1, 0)^{T} and |1⟩ = (0, 1)^{T}, so α|0⟩ + β|1⟩ = (α, β)^{T}.
- A **bra** ⟨ψ| is the **conjugate transpose** of the ket: a **row vector** (α*, β*).
- The **inner product** ⟨φ|ψ⟩ is a number (row times column). It gives the overlap of two states: ⟨0|0⟩ = ⟨1|1⟩ = 1 (normalised) and ⟨0|1⟩ = 0 (orthogonal). The probability of finding |ψ⟩ in state |φ⟩ is |⟨φ|ψ⟩|^{2}.
- The **outer product** |ψ⟩⟨φ| is a matrix (an operator). For example |0⟩⟨0| = [ 1 0 ; 0 0 ].
- **Two-qubit states** are tensor products: |00⟩ = |0⟩⊗|0⟩ = (1, 0, 0, 0)^{T}, |01⟩ = (0, 1, 0, 0)^{T}, |10⟩ = (0, 0, 1, 0)^{T}, |11⟩ = (0, 0, 0, 1)^{T}. An n-qubit state is a vector of 2^{n} complex amplitudes.

Two other important single-qubit states are **|+⟩ = (|0⟩ + |1⟩)/√2** and **|−⟩ = (|0⟩ − |1⟩)/√2**, which are orthogonal: ⟨+|−⟩ = (1 − 1)/2 = 0.

:::note Example 2 (inner product)
Find ⟨+|ψ⟩ and the probability of finding |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩ in the state |+⟩.
⟨+|ψ⟩ = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2)
P = |⟨+|ψ⟩|^{2} = (√3 + 1)^{2}/8 = (4 + 2√3)/8 = (2 + √3)/4 = **0.933**
:::

# 5.5 Bloch Sphere

Any single-qubit state can be written (ignoring the global phase) as

**|ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩**,   0 ≤ θ ≤ π, 0 ≤ φ < 2π

The angles θ and φ define a **point on the surface of a unit sphere**, the **Bloch sphere**: θ is the polar angle from the z-axis and φ the azimuthal angle from the x-axis.

| State | θ, φ | Position on the Bloch sphere |
|---|---|---|
| \|0⟩ | θ = 0 | North pole (+z) |
| \|1⟩ | θ = π | South pole (−z) |
| \|+⟩ = (\|0⟩ + \|1⟩)/√2 | θ = π/2, φ = 0 | +x axis (equator) |
| \|−⟩ = (\|0⟩ − \|1⟩)/√2 | θ = π/2, φ = π | −x axis |
| (\|0⟩ + i\|1⟩)/√2 | θ = π/2, φ = π/2 | +y axis |
| (\|0⟩ − i\|1⟩)/√2 | θ = π/2, φ = 3π/2 | −y axis |

Orthogonal states are at **opposite ends** of a diameter. **Single-qubit gates are rotations** of the Bloch sphere (for example X is a rotation by π about the x-axis), and measurement in the computational basis projects the point onto the z-axis: P(0) = cos^{2}(θ/2).

:::note Example 3 (Bloch angles)
Find θ and φ for |ψ⟩ = (1/2)|0⟩ + (√3/2)i|1⟩, and P(0).
cos(θ/2) = 1/2 ⇒ θ/2 = 60° ⇒ **θ = 120° (2π/3)**;  e^{iφ} sin(θ/2) = i(√3/2) ⇒ e^{iφ} = i ⇒ **φ = 90° (π/2)**
P(0) = cos^{2}(60°) = **0.25**
:::

# 5.6 Types of Qubits

| Qubit type | Two levels used | Strengths | Challenges |
|---|---|---|---|
| **Superconducting** (transmon, charge, flux qubits) | Lowest energy levels of a superconducting circuit with Josephson junctions | Fast gates (ns), made with chip fabrication, scalable layouts (IBM, Google) | Need about 10 mK cooling; short coherence (about 100 μs) |
| **Trapped ions** | Two electronic levels of an ion held in an electromagnetic trap, controlled by lasers | Very long coherence, very high gate fidelity, identical qubits | Slow gates, hard to scale to many ions |
| **Photonic** | Polarisation (H/V) or path of a single photon | Room temperature, travel long distances (communication) | Photons interact weakly; two-qubit gates are hard; photon loss |
| **Spin qubits** (quantum dots, donors in Si) | Spin up / down of an electron or nucleus | Very small, compatible with silicon technology | Fabrication uniformity, control wiring |
| **NV centres in diamond** | Spin states of a nitrogen-vacancy defect | Work at room temperature; good sensors | Hard to couple many qubits |
| **Neutral atoms** | Atomic levels of atoms held in optical tweezers | Large, reconfigurable arrays | Atom loss, gate speed |
| **Topological** (proposed) | Non-local states of exotic quasiparticles | Expected to be naturally protected from errors | Still at an early research stage |

# 5.7 Superconducting Qubits

## 5.7.1 Harmonic oscillator and the need for anharmonicity (qualitative)

A simple superconducting **LC circuit** (inductor + capacitor) behaves as a **quantum harmonic oscillator**. Its energy levels are **equally spaced**:

**E_{n} = (n + 1/2) ħω**,   ω = 1/√(LC)

Because all spacings are equal, a microwave pulse of frequency ω that drives the transition |0⟩ → |1⟩ would equally drive |1⟩ → |2⟩, |2⟩ → |3⟩ and so on. We **cannot isolate two levels** to use as a qubit: the harmonic oscillator is not a qubit.

The solution is to make the levels **unequally spaced (anharmonic)**. Replacing the linear inductor with a **Josephson junction** (Module 3), which acts as a **non-linear inductor**, makes the 0 → 1 transition frequency different from the 1 → 2 frequency. A pulse tuned to the 0 → 1 frequency then addresses only the two lowest levels, which form the qubit. **Anharmonicity** is therefore essential for superconducting qubits.

:::fig Why a qubit needs anharmonicity
type: cards
cols: 2
Harmonic oscillator (LC circuit) | equal level spacing ħω; one frequency drives all transitions; cannot isolate 2 levels | pink
Josephson junction circuit | non-linear inductance; unequal spacing; drive only 0 to 1: a usable qubit | green
:::

## 5.7.2 Charge qubit (Cooper-pair box)

The **charge qubit** (Cooper-pair box) is a small superconducting **island** connected to a superconducting reservoir through a **Josephson junction**, with a **gate electrode** (voltage V_{g}, capacitance C_{g}) that controls the charge on the island.

- The states are labelled by the **number of excess Cooper pairs** n on the island. The two states with n and n + 1 Cooper pairs form |0⟩ and |1⟩.
- Adding a Cooper pair costs the **charging energy** E_{C} = e^{2}/2C_{Σ} (C_{Σ} = total capacitance of the island). The gate voltage tunes the energies of the charge states.
- The Josephson junction lets Cooper pairs **tunnel** on and off the island with **Josephson energy E_{J}**, which mixes the two charge states and opens a gap between them, creating the anharmonic two-level system. A charge qubit operates with **E_{C} ≫ E_{J}**.
- At the "sweet spot" (gate charge of half a Cooper pair), the qubit is least sensitive to charge noise.
- Its main weakness is sensitivity to **charge noise**; the modern **transmon** qubit is a charge qubit with a large shunt capacitor (**E_{J}/E_{C} ≫ 1**), which makes it nearly immune to charge noise while keeping enough anharmonicity.

# 5.8 Operators, Quantum Gates and Circuits

## 5.8.1 Operators in matrix form

A quantum **gate** is an operation on qubits represented by a **unitary matrix** U (U^{†}U = I, where U^{†} is the conjugate transpose). Unitarity preserves normalisation and makes every gate **reversible**. A single-qubit gate is a 2 × 2 matrix acting on the column vector (α, β)^{T}; a two-qubit gate is a 4 × 4 matrix.

## 5.8.2 Single-qubit gates

| Gate | Matrix | Action on basis states |
|---|---|---|
| Pauli-X (NOT) | [ 0 1 ; 1 0 ] | X\|0⟩ = \|1⟩, X\|1⟩ = \|0⟩ (bit flip) |
| Pauli-Y | [ 0 −i ; i 0 ] | Y\|0⟩ = i\|1⟩, Y\|1⟩ = −i\|0⟩ |
| Pauli-Z | [ 1 0 ; 0 −1 ] | Z\|0⟩ = \|0⟩, Z\|1⟩ = −\|1⟩ (phase flip) |
| Phase gate S | [ 1 0 ; 0 i ] | S\|0⟩ = \|0⟩, S\|1⟩ = i\|1⟩ (phase of π/2) |
| T gate (π/8 gate) | [ 1 0 ; 0 e^{iπ/4} ] | T\|0⟩ = \|0⟩, T\|1⟩ = e^{iπ/4}\|1⟩ (phase of π/4) |
| Hadamard H | (1/√2)[ 1 1 ; 1 −1 ] | H\|0⟩ = \|+⟩, H\|1⟩ = \|−⟩ (creates superposition) |

Useful relations: X^{2} = Y^{2} = Z^{2} = H^{2} = I; **T^{2} = S**, **S^{2} = Z**; **HXH = Z** and **HZH = X**; XZ = −iY.

:::note Example 4 (Hadamard on a general state)
Apply H to |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩ and find the measurement probabilities.
H|ψ⟩ = (1/√2)[(√3/2 + 1/2)|0⟩ + (√3/2 − 1/2)|1⟩]
P(0) = (√3 + 1)^{2}/8 = (2 + √3)/4 = **0.933**;  P(1) = (√3 − 1)^{2}/8 = (2 − √3)/4 = **0.067**
:::

:::note Example 5 (verify T^{2} = S and HZH = X)
T^{2} = [ 1 0 ; 0 e^{iπ/4} ][ 1 0 ; 0 e^{iπ/4} ] = [ 1 0 ; 0 e^{iπ/2} ] = [ 1 0 ; 0 i ] = S.
HZ = (1/√2)[ 1 −1 ; 1 1 ];  HZH = (1/2)[ 1 −1 ; 1 1 ][ 1 1 ; 1 −1 ] = (1/2)[ 0 2 ; 2 0 ] = [ 0 1 ; 1 0 ] = X.
:::

## 5.8.3 Two-qubit gate: CNOT

The **controlled-NOT (CNOT)** gate acts on a **control** qubit and a **target** qubit: it **flips the target if and only if the control is |1⟩**: |c, t⟩ → |c, t ⊕ c⟩ (⊕ = addition mod 2). In the basis |00⟩, |01⟩, |10⟩, |11⟩ (first qubit = control):

**CNOT = [ 1 0 0 0 ; 0 1 0 0 ; 0 0 0 1 ; 0 0 1 0 ]**

| Input | Output |
|---|---|
| \|00⟩ | \|00⟩ |
| \|01⟩ | \|01⟩ |
| \|10⟩ | \|11⟩ |
| \|11⟩ | \|10⟩ |

CNOT, together with single-qubit gates (such as H and T), forms a **universal set**: any quantum computation can be built from them.

# 5.9 Entanglement and Bell States

A two-qubit state is **entangled** if it **cannot be written as a product** of separate single-qubit states (a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩). For entangled qubits, the result of measuring one qubit instantly determines the result for the other, however far apart they are, even though each result on its own is random.

**Test:** a state a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩ is a product state if and only if **ad = bc**; otherwise it is entangled.

The four maximally entangled **Bell states** are:

| Bell state | Expression |
|---|---|
| \|Φ^{+}⟩ | (\|00⟩ + \|11⟩)/√2 |
| \|Φ^{−}⟩ | (\|00⟩ − \|11⟩)/√2 |
| \|Ψ^{+}⟩ | (\|01⟩ + \|10⟩)/√2 |
| \|Ψ^{−}⟩ | (\|01⟩ − \|10⟩)/√2 |

**Generating Bell states:** apply **H to the first qubit, then CNOT** (first qubit as control). Starting from |00⟩: H gives (|0⟩ + |1⟩)|0⟩/√2 = (|00⟩ + |10⟩)/√2; CNOT flips the second qubit in the |10⟩ term, giving **(|00⟩ + |11⟩)/√2 = |Φ^{+}⟩**. Similarly |01⟩ → |Ψ^{+}⟩, |10⟩ → |Φ^{−}⟩, |11⟩ → |Ψ^{−}⟩.

:::fig Circuit that creates a Bell state
type: flow
Input \|00⟩ | two qubits in \|0⟩ | blue
Hadamard on qubit 1 | (\|00⟩ + \|10⟩)/√2 | cream
CNOT (control 1, target 2) | flips qubit 2 when qubit 1 is \|1⟩ | green
Bell state | (\|00⟩ + \|11⟩)/√2 | pink
:::

Entanglement is the key resource for **quantum teleportation**, **superdense coding**, **quantum key distribution** (E91 protocol) and the speed-up of quantum algorithms.

# 5.10 Predicting Outputs of Gate Combinations

To predict the output of a circuit, apply the gates **in order** (left to right in the circuit diagram) to the input state, using the matrices or the action on basis states, then read off the probabilities.

:::note Example 6 (X then H)
Find the output when the gates X and then H act on |0⟩.
X|0⟩ = |1⟩;  H|1⟩ = (|0⟩ − |1⟩)/√2 = **|−⟩**.  On measurement: P(0) = P(1) = 1/2.
:::

:::note Example 7 (H, Z, H)
Find the output of H, then Z, then H on |0⟩.
H|0⟩ = |+⟩ = (|0⟩ + |1⟩)/√2;  Z|+⟩ = (|0⟩ − |1⟩)/√2 = |−⟩;  H|−⟩ = **|1⟩**.
So HZH|0⟩ = |1⟩ = X|0⟩, confirming HZH = X. Measurement gives 1 with certainty.
:::

:::note Example 8 (H, S, H)
Find the output of H, S, H on |0⟩ and the measurement probabilities.
H|0⟩ = (|0⟩ + |1⟩)/√2;  S gives (|0⟩ + i|1⟩)/√2
H: (1/2)[(|0⟩ + |1⟩) + i(|0⟩ − |1⟩)] = ((1 + i)/2)|0⟩ + ((1 − i)/2)|1⟩
P(0) = |1 + i|^{2}/4 = 2/4 = **0.5**;  P(1) = |1 − i|^{2}/4 = **0.5**
:::

:::note Example 9 (two-qubit circuit)
Find the output of CNOT acting on (H|0⟩) ⊗ |1⟩ and decide whether it is entangled.
(H|0⟩)|1⟩ = (|0⟩ + |1⟩)|1⟩/√2 = (|01⟩ + |11⟩)/√2
CNOT: |01⟩ → |01⟩, |11⟩ → |10⟩ ⇒ output **(|01⟩ + |10⟩)/√2 = |Ψ^{+}⟩**
Coefficients a = 0, b = 1/√2, c = 1/√2, d = 0: ad = 0 ≠ bc = 1/2, so the state is **entangled**.
:::

:::note Example 10 (product or entangled?)
Is (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 entangled?
a = b = c = d = 1/2: ad = 1/4 = bc, so it is a **product state**: it equals |+⟩ ⊗ |+⟩ = ((|0⟩ + |1⟩)/√2) ⊗ ((|0⟩ + |1⟩)/√2).
:::

:::note Example 11 (X on the first qubit of a Bell state)
Apply X to the first qubit of |Φ^{+}⟩ = (|00⟩ + |11⟩)/√2.
X ⊗ I: |00⟩ → |10⟩, |11⟩ → |01⟩ ⇒ (|10⟩ + |01⟩)/√2 = **|Ψ^{+}⟩**. A local gate on one qubit converts one Bell state into another (the basis of superdense coding).
:::

:::note Example 12 (CNOT on a superposed target)
Find CNOT|1⟩|+⟩ and CNOT|0⟩|+⟩.
CNOT|1⟩|+⟩ = |1⟩ ⊗ X|+⟩ = |1⟩|+⟩ (X|+⟩ = |+⟩): unchanged.
CNOT|0⟩|+⟩ = |0⟩|+⟩: unchanged. Both outputs are product states: CNOT creates entanglement only when the control is in a superposition.
:::

:::note Example 13 (matrix calculation of a Bell state)
Using matrices, show that CNOT(H ⊗ I)|00⟩ = (|00⟩ + |11⟩)/√2.
H ⊗ I acting on |00⟩ = (1, 0, 0, 0)^{T} gives (1/√2)(1, 0, 1, 0)^{T} = (|00⟩ + |10⟩)/√2.
CNOT × (1, 0, 1, 0)^{T}: rows of CNOT [1 0 0 0], [0 1 0 0], [0 0 0 1], [0 0 1 0] give (1, 0, 0, 1)^{T}.
Result: (1/√2)(1, 0, 0, 1)^{T} = **(|00⟩ + |11⟩)/√2 = |Φ^{+}⟩**.
:::

:::note Example 14 (measuring a Bell state)
Two qubits are in |Φ^{+}⟩ = (|00⟩ + |11⟩)/√2. Qubit 1 is measured. Find the outcome probabilities and the state of qubit 2 afterwards.
P(qubit 1 = 0) = |1/√2|^{2} = 1/2, and then the state collapses to |00⟩: qubit 2 is certainly 0.
P(qubit 1 = 1) = 1/2, and then the state collapses to |11⟩: qubit 2 is certainly 1.
Each result alone is random, but the two results are **always equal**: perfect correlation, the signature of entanglement.
:::

:::note Example 15 (phase gate on the Bloch sphere)
Find the state T|+⟩ and its position on the Bloch sphere.
T|+⟩ = (|0⟩ + e^{iπ/4}|1⟩)/√2 ⇒ θ = π/2, **φ = π/4**: the T gate rotates the state by 45° about the z-axis (S rotates by 90°, Z by 180°). The measurement probabilities stay 1/2 each.
:::

# 5.12 Applications of Quantum Computing

| Application | Quantum method | Advantage |
|---|---|---|
| Factoring large numbers (breaking RSA encryption) | Shor's algorithm | Exponential speed-up over the best known classical method |
| Searching an unsorted database of N items | Grover's algorithm | About √N steps instead of N |
| Simulating molecules and materials (drug design, catalysts, batteries) | Quantum simulation | Natural for quantum systems that classical computers find exponentially hard |
| Optimisation (logistics, finance, scheduling) | Quantum approximate optimisation, annealing | Possible speed-ups for hard problems |
| Secure communication | Quantum key distribution (BB84, E91) | Eavesdropping is detectable (no-cloning) |
| Machine learning | Quantum machine-learning algorithms | Research area; possible speed-ups for some tasks |

## 5.12.1 Practice problems (with answers)

:::panel
1. Normalise |ψ⟩ = |0⟩ + 2|1⟩ and find P(1). Answer: (|0⟩ + 2|1⟩)/√5, P(1) = 4/5.
2. Find X(α|0⟩ + β|1⟩) and Z(α|0⟩ + β|1⟩). Answer: β|0⟩ + α|1⟩; α|0⟩ − β|1⟩.
3. Show that H^{2} = I. Answer: (1/2)[ 1 1 ; 1 −1 ][ 1 1 ; 1 −1 ] = (1/2)[ 2 0 ; 0 2 ] = I.
4. Find the output of CNOT on |1⟩|0⟩ and on |1⟩|1⟩. Answer: |11⟩ and |10⟩.
5. Is (|00⟩ + |01⟩)/√2 entangled? Answer: no; it equals |0⟩ ⊗ |+⟩ (ad = 0 = bc).
6. Find the Bloch angles of |−⟩. Answer: θ = π/2, φ = π.
:::

# Quick Revision

:::panel
- Moore's law: transistor count doubles about every 2 years; VLSI limits: atomic size, tunnelling leakage, heat, lithography, cost.
- Bit: 0 or 1. Qubit: α|0⟩ + β|1⟩, |α|^{2} + |β|^{2} = 1; measurement gives 0 or 1 with probabilities |α|^{2}, |β|^{2} and collapses the state. No-cloning; decoherence.
- Dirac notation: ket = column, bra = conjugate row, ⟨φ|ψ⟩ = overlap; |0⟩ = (1, 0)^{T}, |1⟩ = (0, 1)^{T}; |00⟩ ... |11⟩ are 4-vectors.
- Bloch sphere: |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩; |0⟩ north, |1⟩ south, |±⟩ on ±x; gates are rotations.
- Qubit types: superconducting, trapped ion, photonic, spin, NV centre, neutral atom, topological.
- LC oscillator: equal spacing ħω, cannot isolate 2 levels; Josephson junction gives anharmonicity. Charge qubit: Cooper-pair box, E_{C} ≫ E_{J}, gate voltage; transmon E_{J}/E_{C} ≫ 1.
- Gates are unitary: X = [0 1; 1 0], Y = [0 −i; i 0], Z = [1 0; 0 −1], S = diag(1, i), T = diag(1, e^{iπ/4}), H = (1/√2)[1 1; 1 −1]. T^{2} = S, S^{2} = Z, HZH = X, HXH = Z.
- CNOT flips target when control is |1⟩. Entangled if not a product (ad ≠ bc). Bell states (|00⟩ ± |11⟩)/√2, (|01⟩ ± |10⟩)/√2; made by H then CNOT.
:::

# 5.11 Important Exam Questions

:::panel
1. State Moore's law. Discuss the limitations of VLSI that motivate quantum computing.
2. Compare classical and quantum computation.
3. What is a qubit? Explain its properties. Normalise 3|0⟩ + 4i|1⟩ and find the measurement probabilities.
4. Explain Dirac notation with examples of kets, bras, inner and outer products.
5. Explain the Bloch sphere representation of a qubit. Locate |0⟩, |1⟩, |+⟩ and |−⟩ on it.
6. Briefly discuss different types of qubits.
7. Why is a harmonic oscillator not suitable as a qubit? Explain the need for anharmonicity and the charge qubit.
8. Write the matrices of the Pauli gates, S, T and Hadamard gates and their action on |0⟩ and |1⟩.
9. Explain the CNOT gate with its truth table and matrix.
10. What is entanglement? Write the four Bell states and show how a Bell state is produced using H and CNOT gates.
11. Predict the output of the circuits: (a) X then H on |0⟩; (b) H, Z, H on |0⟩; (c) CNOT on (H|0⟩)|1⟩.
:::
