---
code: BEE302
subject: Electric Circuit Analysis
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with definitions, derivations, circuit diagrams and solved problems with checked answers. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so revise the complete notes too.
---

# Module 1: Basic Concepts

## Sources and Source Transformation :: Explain ideal, practical and dependent sources. Explain source transformation and find a current with it. [10 marks]

@1 sec 1.2.1

**Independent and dependent sources**

@1 sec 1.2.2

**Source transformation**

@1 sec 1.2.3

@sub Circuit of Example 1 and its last step => Given circuit and its last step

## Star-Delta Transformation :: Derive the equations for delta to star and star to delta transformation. Find the source current of a bridge circuit. [10 marks]

@1 sec 1.3.1

@sub Bridge circuit of Example 3: the delta => Bridge circuit: the delta

@sub This is the delta of the last example. ✓ => This is the delta of the bridge circuit. ✓

## Mesh Analysis :: Explain mesh analysis. Find the mesh currents of a network with three meshes and of a network with a dependent source. [10 marks]

@1 sec 1.4

**Mesh analysis with dependent sources**

@1 sec 1.4.1

@sub In Example 6: Δ => In this example: Δ

@sub Circuit of Example 6 with => Circuit with

@sub Circuit of Example 7 with => Circuit with

## Node Voltage Analysis :: Explain node voltage analysis. Find the node voltages of a network and of a network with a dependent source. [10 marks]

@1 sec 1.5

**Node analysis with dependent sources**

@1 sec 1.5.1

@sub Circuit of Example 10 => Given circuit

@sub Circuit of Example 11 with => Circuit with

## Super-Mesh and Super-Node :: Explain super-mesh and super-node analysis with an example for each. [10 marks]

@1 sec 1.4.3

**Super-node**

@1 sec 1.5.2

@sub Circuit of Example 9: the => Super-mesh: the

@sub Circuit of Example 12: nodes => Super-node: nodes

## Mesh and Node Analysis of AC Circuits :: Solve an AC network by mesh analysis and an AC network by node analysis. Compare both methods. [10 marks]

@1 sec 1.4.2

**Node analysis of AC circuits**

@1 sec 1.5.3

**Comparison**

@1 sec 1.5.4

@sub AC circuit of Example 8 => AC circuit for mesh analysis

@sub AC circuit of Example 13 => AC circuit for node analysis

## Duality :: Explain the principle of duality with a table of dual quantities. Draw the dual of a given network. [8 marks]

@1 sec 1.6

@sub Network of Example 14 and its dual => Given network and its dual

# Module 2: Network Theorems

## Superposition Theorem :: State and prove the superposition theorem. What are its limits? Find a branch current with it. [10 marks]

@2 sec 2.2

@no 3

@drop :::fig AC circuit of Example 3

@sub Circuit of Example 1 => Circuit with two voltage sources

@sub Circuit of Example 2 => Circuit with a voltage and a current source

## Superposition in AC Circuits :: Explain how sources are switched off. Find the voltage in an AC network with two sources by superposition. [8 marks]

@2 from **Switching off the sources.** .. :::fig

@2 fig Sources that are switched off

@2 ex 3

@2 fig AC circuit of Example 3

@sub AC circuit of Example 3 => AC circuit with two sources

@sub This is the same result as with node analysis in Module 1. => Node analysis gives the same result.

## Thevenin's Theorem :: State and explain Thevenin's theorem with its steps. Find the load current of a DC network for two loads. [10 marks]

@2 sec 2.3

@no 5

@no 6

@no 7

@drop :::fig Bridge circuit of Example 5

@drop :::fig AC circuit of Example 7

@sub Circuit of Example 4 and its => Given circuit and its

## Thevenin's Theorem: Bridge and AC Network :: Find the galvanometer current of an unbalanced bridge and the load current of an AC network with Thevenin's theorem. [10 marks]

@2 ex 5

@2 fig Bridge circuit of Example 5

@2 ex 7

@2 fig AC circuit of Example 7

@sub Bridge circuit of Example 5 => Unbalanced bridge

@sub AC circuit of Example 7 => AC network

## Norton's Theorem :: State and explain Norton's theorem. Show its relation to Thevenin's theorem and find a load current. [10 marks]

@2 sec 2.4

@sub Circuit of Example 8 => Given circuit

## Maximum Power Transfer in DC Circuits :: State and prove the maximum power transfer theorem for DC circuits. Show that the efficiency is 50 %. Solve a problem. [10 marks]

@2 sec 2.5.1

@sub Which load resistance at A–B in Figure 2.10 takes the maximum power? How great is it? => A network has V_{th} = 24 V and R_{th} = 8 Ω. Which load resistance takes the maximum power? How great is it?

## Maximum Power Transfer in AC Circuits :: Derive the condition for maximum power transfer in AC circuits for an impedance and for a pure resistance. Solve a problem. [10 marks]

@2 sec 2.5.2

@no 12

@sub AC circuit of Example 11 => AC network

# Module 3: Resonance and Transient Analysis

## Series Resonance and Quality Factor :: What is resonance? Derive the resonant frequency of a series RLC circuit and its quality factor. [10 marks]

@3 sec 3.1

**Quality factor**

@3 sec 3.1.1

## Bandwidth and Half-Power Frequencies :: Derive the bandwidth and the half-power frequencies of a series circuit. Show that f_{0} = √(f_{1}f_{2}). Solve a problem. [10 marks]

@3 sec 3.1.2

@no 3

## Parallel Resonance :: Derive the resonant frequency of an ideal parallel circuit and of a coil in parallel with a capacitor. Compare series and parallel resonance. [10 marks]

@3 sec 3.2.1

**Practical parallel circuit (tank circuit)**

@3 sec 3.2.2

@3 ex 5

@3 table | Point | Series

## Initial Conditions :: Explain the behaviour of L and C under switching. Find the current and its derivatives at t = 0^{+} for RL, RC and RLC circuits. [10 marks]

@3 sec 3.3

**Evaluation of initial conditions**

@3 sec 3.4

@no 10

@drop :::fig Circuit of Example 10

## Transients in RL Circuits :: Derive the growth and the decay of the current in an RL circuit with DC. Explain the time constant. Solve a problem. [10 marks]

@3 sec 3.5.1

**Decay of the current**

@3 sec 3.5.2

## Transients in RC Circuits :: Derive the voltage and the current of a capacitor during charging and discharging. Solve a problem. [10 marks]

@3 sec 3.6.1

**Discharging**

@3 sec 3.6.2

## General Solution and Switching Problems :: Write the general solution for a circuit with one storage element. Find i(t) and v(t) after a switch is operated. [10 marks]

@3 sec 3.7

@sub Circuit of Example 13 => Circuit with a switch across a resistor

@sub Circuit of Example 14 => RC circuit with two resistors

# Module 4: Laplace Transformation

## Transforms of Standard Functions :: Define the Laplace transform. Find the transforms of the step, ramp, impulse, exponential, sine and cosine functions. [10 marks]

@4 sec 4.1

**Step, ramp and impulse**

@4 sec 4.2.1

**Exponential and sinusoidal functions**

@4 sec 4.2.2

## Properties of the Laplace Transform :: List the properties of the Laplace transform. Prove the time-shift and the differentiation property. Find the transforms of given functions. [8 marks]

@4 sec 4.3

## Waveform Synthesis :: Write a rectangular pulse, a triangular pulse, a trapezoidal pulse and a half sine pulse with step and ramp functions. Find their transforms. [10 marks]

@4 sec 4.4

@sub Waveforms of Examples 2 to 5 => Waveforms (a) to (d)

@sub Figure 4.3 (a): => Waveform (a):

@sub Figure 4.3 (b): => Waveform (b):

@sub Figure 4.3 (c): => Waveform (c):

@sub Figure 4.3 (d): => Waveform (d):

## Periodic Waveforms :: Derive the transform of a periodic function. Find it for a square wave, a sawtooth wave and a rectified sine wave. [10 marks]

@4 sec 4.4.1

@sub Figure 4.4 (a): => Waveform (a):

@sub Figure 4.4 (b): => Waveform (b):

## Initial and Final Value Theorems, Inverse Transform :: State and prove the initial and final value theorems. Find inverse transforms with partial fractions. [10 marks]

@4 sec 4.5

**Inverse Laplace transform**

@4 sec 4.6

## RL and RC Circuits with the Laplace Transform :: Draw the transformed circuits of L and C with initial conditions. Solve RL and RC circuits with the Laplace transform. [10 marks]

@4 sec 4.7

**RL and RC circuits**

@4 sec 4.8.1

@sub Capacitor voltage of Example 16 => Capacitor voltage for a pulse of 1 s

@sub These are the results of Module 3. =>

@sub This is the result of Module 3. ✓ =>

## RLC and Two-Mesh Circuits :: Find the current of a series RLC circuit after a step for the three cases of damping. Solve a two-mesh circuit. [10 marks]

@4 sec 4.8.2

**Two-mesh circuit**

@4 sec 4.8.3

@sub Circuit of Example 19 => Two-mesh circuit

# Module 5: Unbalanced Three-Phase Systems and Two-Port Networks

## Unbalanced Delta Load :: What is an unbalanced load? Find the phase currents, line currents and power of an unbalanced delta load. [10 marks]

@5 from **Balanced load:** the three .. There are three types

@5 sec 5.2

@sub There are three types of unbalanced loads: =>

## Unbalanced Four-Wire Star Load :: Find the line currents, the neutral current and the power of an unbalanced 4-wire star load. What is the use of the neutral wire? [10 marks]

@5 sec 5.3

## Unbalanced Three-Wire Star Load :: Derive the displacement voltage of the neutral. Solve a 3-wire star load with node analysis and with mesh analysis. [10 marks]

@5 sec 5.4

**Neutral displacement method**

@5 sec 5.4.1

**Mesh analysis**

@5 sec 5.4.2

@sub Solve Example 3 with mesh analysis. => Solve the same circuit with mesh analysis.

@sub Displacement of the neutral in Example 3 => Displacement of the neutral

## Two-Wattmeter Method :: Show that two wattmeters measure the power of any three-wire load. Derive tan φ for a balanced load. Solve two problems. [10 marks]

@5 sec 5.5

**Two-wattmeter method**

@5 sec 5.5.1

@sub Find the readings for the load of Example 3 (W_{1} => A star load without neutral on 240 V per phase has Z_{R} = 20 Ω and Z_{Y} = Z_{B} = 10 Ω. Find the wattmeter readings (W_{1}

@sub Sum = 13 824 W = total power of Example 3 ✓ => Sum = 13 824 W = 14.4^{2} × 20 + 2 × 22^{2} × 10 ✓

## Two-Port Networks and Z Parameters :: Define a two-port network and its parameters. State the conditions of reciprocity and symmetry. Find the Z parameters of a T-network. [10 marks]

@5 sec 5.6

**Open-circuit impedance (Z) parameters**

@5 sec 5.7

## Y Parameters :: Define the Y parameters. Find them for a π-network. Express Y in terms of Z and find the Z parameters of the network. [10 marks]

@5 sec 5.8

@sub Find the Z parameters of the π-network of Example 10. => Find the Z parameters of the same π-network.

## Transmission (ABCD) Parameters :: Define the ABCD parameters. Show that AD − BC = 1. Find them for a T-network, alone and as a cascade. [10 marks]

@5 sec 5.9

**Connection of two-ports**

@5 sec 5.9.1

@no 15

@drop :::fig Lattice network of Example 15

@sub Find the ABCD parameters of the T-network of Example 8. => Find the ABCD parameters of a T-network with Z_{a} = 2 Ω, Z_{b} = 6 Ω, Z_{c} = 4 Ω.
