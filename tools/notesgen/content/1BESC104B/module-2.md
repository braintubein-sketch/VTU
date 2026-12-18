---
code: 1BESC104B
subject: Introduction to Electrical Engineering
scheme: VTU 2025 Scheme
module: 2
title: Single-Phase and Three-Phase AC Circuits
syllabus: Single-phase circuits: generation of a single-phase system; equation of AC voltage and current, average value, RMS value, form factor, peak factor and their relation (no derivations); voltage and current relationships in R, L and C circuits; concept of power, reactive power, apparent power and power factor; analysis of R-L, R-C and R-L-C series circuits and parallel circuits, illustrative examples. Three-phase circuits: generation of three-phase systems, star and delta (mesh) connections, relation between phase and line values of voltages and currents in star and delta; balanced and unbalanced source and load; power, reactive power and power factor; problems with balanced loads. (Text: B. L. Theraja; V. K. Mehta and Rohit Mehta; Ref: Kothari and Nagrath; Hughes, Electrical Technology)
---

# 2.1 Alternating Current

An **alternating current (AC)** or voltage is one that **changes its magnitude continuously and reverses its direction periodically**. The AC supplied by power stations is **sinusoidal**. Almost all electricity is generated, transmitted and used as AC because:

- AC voltage can be **stepped up or down easily and efficiently by transformers**: high voltage for economical transmission, low voltage for safe use.
- AC generators (alternators) are simpler, cheaper and can be built in much larger sizes than DC generators.
- **Three-phase AC induction motors** are simple, rugged and cheap; they run industry.
- AC can be converted to DC easily by rectifiers wherever DC is needed (electronics, battery charging).

## 2.1.1 Generation of a single-phase alternating EMF

When a coil of N turns and area A **rotates with a uniform angular velocity ω in a uniform magnetic field** of flux density B, the flux linking the coil changes continuously and, by **Faraday's law of electromagnetic induction**, an EMF is induced in it.

If θ = ωt is the angle turned from the position where the plane of the coil is perpendicular to the field, the flux linkage is NBA cos ωt and the induced EMF is

**e = NBAω sin ωt = E_{m} sin ωt**,   where **E_{m} = NBAω** (the maximum value)

- At θ = 0° and 180° the coil sides move **parallel** to the field lines: no flux is cut, e = 0.
- At θ = 90° and 270° the coil sides cut the flux at the **maximum rate**: e = ±E_{m}.
- The direction of the EMF reverses every half revolution (Fleming's right-hand rule), giving a **sine wave**. Slip rings and brushes connect the rotating coil to the external circuit.

:::fig One cycle of a sinusoidal voltage v = V_{m} sin ωt
type: draw
size: 150 64
line 12 32 142 32 thin
line 15 6 15 58 thin
pline 15.0 32.0 18.3 35.8 21.7 39.5 25.0 43.0 28.3 46.1 31.7 48.9 35.0 51.1 38.3 52.7 41.7 53.7 45.0 54.0 48.3 53.7 51.7 52.7 55.0 51.1 58.3 48.9 61.7 46.1 65.0 43.0 68.3 39.5 71.7 35.8 75.0 32.0 78.3 28.2 81.7 24.5 85.0 21.0 88.3 17.9 91.7 15.1 95.0 12.9 98.3 11.3 101.7 10.3 105.0 10.0 108.3 10.3 111.7 11.3 115.0 12.9 118.3 15.1 121.7 17.9 125.0 21.0 128.3 24.5 131.7 28.2 135.0 32.0 red
line 45 32 45 54 cons
dim 49 32 49 54 "Vm"
line 15 32 15 32 thin
dim 15 3 135 3 "one cycle: time period T = 1/f"
text 41 29 "90°" size=6
text 72 35 "180°" size=6
text 101 35 "270°" size=6
text 131 35 "360°" size=6
text 143 33 "ωt" size=6.4
text 6 56 "v" bold size=6.4
:::

## 2.1.2 Important terms

- **Instantaneous value (v, i):** the value at any instant.
- **Cycle:** one complete set of positive and negative values (360° electrical).
- **Time period (T):** time for one cycle (seconds). **Frequency (f):** number of cycles per second (hertz, Hz): **f = 1/T**. The supply frequency in India is **50 Hz** (T = 20 ms).
- **Amplitude (peak or maximum value) V_{m}, I_{m}:** the maximum value in either direction.
- **Angular frequency:** **ω = 2πf** rad/s (314.16 rad/s at 50 Hz).
- **Phase and phase difference:** two quantities of the same frequency that reach their maxima at different instants have a **phase difference** φ. In i = I_{m} sin(ωt − φ), the current **lags** the voltage v = V_{m} sin ωt by φ; in i = I_{m} sin(ωt + φ), it **leads** by φ.

**Equations of AC voltage and current:** **v = V_{m} sin ωt = V_{m} sin 2πft**, and **i = I_{m} sin(ωt ± φ)**.

## 2.1.3 Average value, RMS value, form factor and peak factor

- **Average value:** the arithmetic mean of all instantaneous values over **half a cycle** (the average over a full cycle of a sine wave is zero). For a sine wave: **V_{av} = 2V_{m}/π = 0.637 V_{m}**.
- **RMS (effective) value:** the value of the **steady direct current that produces the same heat** in a given resistance in the same time as the alternating current. For a sine wave: **V_{rms} = V_{m}/√2 = 0.707 V_{m}**. All AC meters read RMS values, and ratings (230 V, 5 A) are RMS values.
- **Form factor** = RMS value/average value = 0.707 V_{m}/0.637 V_{m} = **1.11** (for a sine wave).
- **Peak (crest) factor** = maximum value/RMS value = V_{m}/(0.707 V_{m}) = **1.414**. Insulation must withstand the peak value, not the RMS value.

| Quantity | Sinusoidal wave |
|---|---|
| Average value (half cycle) | 0.637 × maximum value |
| RMS value | 0.707 × maximum value |
| Form factor | 1.11 |
| Peak factor | 1.414 |

:::note Example 1 (equation of the supply voltage)
The household supply is 230 V, 50 Hz. Write the equation of the voltage, find its value 2.5 ms after it passes through zero (going positive), and the time at which it first reaches 200 V.
V_{m} = √2 × 230 = 325.27 V; ω = 2π × 50 = 314.16 rad/s; **v = 325.27 sin 314.16t** volts.
At t = 2.5 ms: ωt = 314.16 × 0.0025 = 0.7854 rad (45°); v = 325.27 × sin 45° = **230 V**.
For v = 200 V: sin 314.16t = 200/325.27 = 0.6149 ⇒ 314.16t = 0.6623 rad ⇒ t = **2.108 ms**.
:::

:::note Example 2 (values of a current)
An alternating current is i = 14.14 sin 314.16t A. Find its maximum value, RMS value, average value, frequency and form factor.
I_{m} = **14.14 A**; I_{rms} = 14.14/√2 = **10 A**; I_{av} = 0.637 × 14.14 = **9.0 A**; f = 314.16/2π = **50 Hz**; form factor = 10/9.0 = **1.11**.
:::

## 2.1.4 Phasor representation

A sinusoidal quantity can be represented by a **phasor**: a line whose **length equals the RMS (or maximum) value** and which **rotates anticlockwise at ω rad/s**; its projection on the vertical axis gives the instantaneous value. Quantities of the same frequency keep the same angle between them, so they are drawn as stationary phasors with their **phase difference**. Phasors are added like vectors (parallelogram law), which makes AC circuit analysis simple.

# 2.2 Voltage and Current Relationships in R, L and C

## 2.2.1 Purely resistive circuit

With v = V_{m} sin ωt across R, i = v/R = I_{m} sin ωt. **Current and voltage are in phase** (φ = 0). Ohm's law holds for RMS values: I = V/R. Average power **P = VI** watts (power factor 1). Examples: heaters, filament lamps, electric irons.

## 2.2.2 Purely inductive circuit

An inductance L opposes any change of current by a self-induced EMF. The opposition to AC is the **inductive reactance**:

**X_{L} = ωL = 2πfL** ohms,   **I = V/X_{L}**

The current **lags the voltage by 90°**: i = I_{m} sin(ωt − 90°). X_{L} is proportional to frequency (zero for DC). The **average power is zero**: energy is stored in the magnetic field in one quarter cycle and returned to the supply in the next.

## 2.2.3 Purely capacitive circuit

A capacitor C charges and discharges as the voltage changes. Its opposition to AC is the **capacitive reactance**:

**X_{C} = 1/(ωC) = 1/(2πfC)** ohms,   **I = V/X_{C}**

The current **leads the voltage by 90°**: i = I_{m} sin(ωt + 90°). X_{C} is inversely proportional to frequency (infinite for DC: a capacitor blocks DC). The **average power is zero**: energy is stored in the electric field and returned.

:::fig Voltage-current relationships in pure R, L and C
type: cards
cols: 3
Pure R | I = V/R; current in phase with voltage; P = VI; pf = 1 | cream
Pure L | XL = 2πfL; current lags voltage by 90°; P = 0; pf = 0 lagging | blue
Pure C | XC = 1/(2πfC); current leads voltage by 90°; P = 0; pf = 0 leading | green
:::

:::note Example 3 (pure inductance and pure capacitance)
(a) A coil of inductance 0.1 H (negligible resistance) is connected to 230 V, 50 Hz. Find the current. (b) Repeat for a 100 μF capacitor.
(a) X_{L} = 2π × 50 × 0.1 = **31.42 Ω**; I = 230/31.42 = **7.32 A**, lagging by 90°.
(b) X_{C} = 1/(2π × 50 × 100 × 10^{−6}) = **31.83 Ω**; I = 230/31.83 = **7.23 A**, leading by 90°.
:::

# 2.3 Power in AC Circuits

When the current lags or leads the voltage by φ, the instantaneous power p = vi becomes negative for part of each cycle (energy flows back to the source). Three kinds of power are defined:

- **Active (true, real) power:** the average power actually consumed and converted into heat, light or work: **P = VI cos φ** watts (W, kW). Taken only by resistance: P = I^{2}R.
- **Reactive power:** the power that flows back and forth between the source and the inductance or capacitance, doing no useful work: **Q = VI sin φ** volt-ampere reactive (VAR, kVAR). Q = I^{2}X.
- **Apparent power:** the product of RMS voltage and current: **S = VI** volt-amperes (VA, kVA). S = I^{2}Z. Machines and transformers are rated in kVA.

**S^{2} = P^{2} + Q^{2}** (the power triangle).

**Power factor (pf)** = **cos φ = P/S = R/Z** = the cosine of the angle between voltage and current. It is **lagging** for inductive loads (motors, fans, tube-light chokes) and **leading** for capacitive loads.

:::fig Power triangle (inductive load)
type: draw
size: 110 54
arrow 15 10 85 10 blue
arrow 85 10 85 45 navy
arrow 15 10 85 45 red
arc 15 10 14 0 26.57 thin
text 32 13 "φ" size=7
text 50 4 "P = VI cos φ (W)" center size=6.4
text 87 28 "Q = VI sin φ (VAR)" size=6.4
text 30 33 "S = VI (VA)" size=6.4
:::

**Importance of power factor:** for a given power P at voltage V, the current is I = P/(V cos φ). A **low power factor** means a **larger current**, so larger cables, transformers and switchgear are needed, I^{2}R losses rise and the voltage drop increases. Supply companies therefore penalise industries with low power factor; it is improved by connecting **capacitors** in parallel with inductive loads.

:::note Example 4 (effect of power factor)
A 5 kW load is supplied at 230 V. Find the current at (a) unity power factor (b) 0.6 power factor.
(a) I = 5000/(230 × 1) = **21.74 A**. (b) I = 5000/(230 × 0.6) = **36.23 A**: 67% more current for the same useful power.
:::

# 2.4 Series AC Circuits

## 2.4.1 R-L series circuit

A resistance R in series with an inductance L (for example a coil, or a motor winding) carries a current I. The voltage across R, **V_{R} = IR**, is in phase with I; the voltage across L, **V_{L} = IX_{L}**, leads I by 90°. The supply voltage is their **phasor sum**:

**V = √(V_{R}^{2} + V_{L}^{2}) = I√(R^{2} + X_{L}^{2}) = IZ**

**Impedance Z = √(R^{2} + X_{L}^{2})** ohms; **I = V/Z**; **φ = tan^{−1}(X_{L}/R)**; the current **lags** the voltage by φ; **pf = cos φ = R/Z (lagging)**. Dividing the voltage triangle by I gives the **impedance triangle** (R, X_{L}, Z).

:::fig Phasor diagram of an R-L series circuit
type: draw
size: 110 58
arrow 15 10 95 10 gold
arrow 15 10 60 10 blue
arrow 60 10 60 50 navy
arrow 15 10 60 50 red
arc 15 10 13 0 41.63 thin
text 30 14 "φ" size=7
text 96 6 "I" bold size=7
text 37 4 "VR = IR" center size=6.4
text 62 30 "VL = I XL" size=6.4
text 22 36 "V = IZ" size=6.4
:::

:::note Example 5 (R-L series)
A coil of resistance 10 Ω and inductance 0.05 H is connected to a 230 V, 50 Hz supply. Find the impedance, current, power factor, phase angle and the active, reactive and apparent powers.
X_{L} = 2π × 50 × 0.05 = 15.71 Ω; Z = √(10^{2} + 15.71^{2}) = **18.62 Ω**.
I = 230/18.62 = **12.35 A**; pf = cos φ = R/Z = 10/18.62 = **0.537 lagging**; φ = **57.52°**.
P = I^{2}R = 12.35^{2} × 10 = **1525.6 W**; Q = I^{2}X_{L} = **2396.5 VAR**; S = VI = 230 × 12.35 = **2840.9 VA**.
Check: √(1525.6^{2} + 2396.5^{2}) = 2840.9 VA.
:::

## 2.4.2 R-C series circuit

V_{R} = IR is in phase with I; V_{C} = IX_{C} **lags** I by 90°. **Z = √(R^{2} + X_{C}^{2})**, I = V/Z, **φ = tan^{−1}(X_{C}/R)**; the current **leads** the voltage; **pf = R/Z (leading)**.

:::note Example 6 (R-C series)
A 30 Ω resistor and a 100 μF capacitor are connected in series to a 230 V, 50 Hz supply. Find the current, power factor and power.
X_{C} = 1/(2π × 50 × 100 × 10^{−6}) = 31.83 Ω; Z = √(30^{2} + 31.83^{2}) = **43.74 Ω**.
I = 230/43.74 = **5.26 A**; pf = 30/43.74 = **0.686 leading** (φ = 46.7°); P = I^{2}R = 5.258^{2} × 30 = **829.5 W**.
:::

## 2.4.3 R-L-C series circuit

The voltages across L and C are **180° apart** (V_{L} leads I by 90°, V_{C} lags by 90°), so they subtract:

**V = I√(R^{2} + (X_{L} − X_{C})^{2}) = IZ**,  **Z = √(R^{2} + (X_{L} − X_{C})^{2})**,  **φ = tan^{−1}((X_{L} − X_{C})/R)**

- **X_{L} > X_{C}:** the circuit is **inductive**; current lags.
- **X_{L} < X_{C}:** the circuit is **capacitive**; current leads.
- **X_{L} = X_{C}:** **series resonance**: Z = R (minimum), the current is **maximum** (V/R) and in phase with V (pf = 1). The resonant frequency is **f_{0} = 1/(2π√(LC))**. At resonance V_{L} and V_{C} can be many times the supply voltage.

:::note Example 7 (R-L-C series)
A series circuit has R = 10 Ω, L = 0.1 H and C = 150 μF, connected to 230 V, 50 Hz. Find the current, power factor, the voltage across each element and the power. Also find the resonant frequency.
X_{L} = 2π × 50 × 0.1 = 31.42 Ω; X_{C} = 1/(2π × 50 × 150 × 10^{−6}) = 21.22 Ω; X_{L} − X_{C} = 10.20 Ω (inductive).
Z = √(10^{2} + 10.20^{2}) = **14.28 Ω**; I = 230/14.28 = **16.11 A**; pf = 10/14.28 = **0.70 lagging** (φ = 45.55°).
V_{R} = 16.11 × 10 = **161.1 V**; V_{L} = 16.11 × 31.42 = **506.0 V**; V_{C} = 16.11 × 21.22 = **341.8 V**. (V_{L} and V_{C} exceed the supply voltage, but they partly cancel: √(161.1^{2} + (506.0 − 341.8)^{2}) = 230 V.)
P = I^{2}R = 16.11^{2} × 10 = **2594 W**.
f_{0} = 1/(2π√(0.1 × 150 × 10^{−6})) = **41.09 Hz**.
:::

# 2.5 Parallel AC Circuits

In a parallel circuit the **voltage is common** to all branches. **Method:** (1) find each branch current I_{k} = V/Z_{k} and its phase angle φ_{k} = tan^{−1}(X_{k}/R_{k}) (lagging for inductive, leading for capacitive branches); (2) resolve each into an **active component** I_{k} cos φ_{k} (in phase with V) and a **reactive component** I_{k} sin φ_{k} (lagging taken negative, leading positive); (3) add: **I = √((ΣI cos φ)^{2} + (ΣI sin φ)^{2})** and the overall **pf = ΣI cos φ/I**.

:::note Example 8 (R in parallel with L)
A 50 Ω resistor and a pure inductance of reactance 25 Ω are connected in parallel across 230 V, 50 Hz. Find the total current, power factor and power.
I_{R} = 230/50 = **4.6 A** (in phase); I_{L} = 230/25 = **9.2 A** (lagging 90°).
I = √(4.6^{2} + 9.2^{2}) = **10.29 A**; pf = 4.6/10.29 = **0.447 lagging**; P = V I_{R} = 230 × 4.6 = **1058 W**.
:::

:::note Example 9 (R-L branch in parallel with an R-C branch)
Branch 1 has R = 10 Ω and X_{L} = 10 Ω; branch 2 has R = 10 Ω and X_{C} = 10 Ω. They are connected in parallel across 200 V. Find the branch currents, the total current and the power factor.
Z_{1} = Z_{2} = √(10^{2} + 10^{2}) = 14.14 Ω; I_{1} = I_{2} = 200/14.14 = **14.14 A**; φ_{1} = 45° lagging, φ_{2} = 45° leading.
Active components: 14.14 cos 45° + 14.14 cos 45° = 10 + 10 = 20 A. Reactive components: −10 + 10 = 0.
Total current I = **20 A**, in phase with the voltage: **pf = 1**. (The capacitive branch exactly supplies the reactive current of the inductive branch: the principle of power-factor correction.)
:::

# 2.6 Three-Phase Circuits

## 2.6.1 Generation of three-phase EMFs

A **three-phase system** has three alternating EMFs of the **same magnitude and frequency**, displaced from one another by **120° electrical**. In a three-phase alternator, three identical windings (R, Y and B, or 1, 2, 3) are placed on the armature 120° apart. As the magnetic field rotates, each winding generates a sinusoidal EMF:

**e_{R} = E_{m} sin ωt,  e_{Y} = E_{m} sin(ωt − 120°),  e_{B} = E_{m} sin(ωt − 240°)**

The order in which the phases reach their maximum (R-Y-B) is the **phase sequence**. At every instant **e_{R} + e_{Y} + e_{B} = 0** for a balanced system.

:::fig Three-phase EMFs displaced by 120°
type: draw
size: 175 64
line 12 32 168 32 thin
line 15 6 15 58 thin
pline 15.0 32.0 18.1 34.9 21.3 37.7 24.4 40.4 27.5 43.0 30.6 45.4 33.8 47.6 36.9 49.5 40.0 51.1 43.1 52.3 46.3 53.3 49.4 53.8 52.5 54.0 55.6 53.8 58.8 53.3 61.9 52.3 65.0 51.1 68.1 49.5 71.3 47.6 74.4 45.4 77.5 43.0 80.6 40.4 83.8 37.7 86.9 34.9 90.0 32.0 93.1 29.1 96.3 26.3 99.4 23.6 102.5 21.0 105.6 18.6 108.8 16.4 111.9 14.5 115.0 12.9 118.1 11.7 121.3 10.7 124.4 10.2 127.5 10.0 130.6 10.2 133.8 10.7 136.9 11.7 140.0 12.9 143.1 14.5 146.3 16.4 149.4 18.6 152.5 21.0 155.6 23.6 158.8 26.3 161.9 29.1 165.0 32.0 red
pline 15.0 12.9 18.1 11.7 21.3 10.7 24.4 10.2 27.5 10.0 30.6 10.2 33.8 10.7 36.9 11.7 40.0 12.9 43.1 14.5 46.3 16.4 49.4 18.6 52.5 21.0 55.6 23.6 58.8 26.3 61.9 29.1 65.0 32.0 68.1 34.9 71.3 37.7 74.4 40.4 77.5 43.0 80.6 45.4 83.8 47.6 86.9 49.5 90.0 51.1 93.1 52.3 96.3 53.3 99.4 53.8 102.5 54.0 105.6 53.8 108.8 53.3 111.9 52.3 115.0 51.1 118.1 49.5 121.3 47.6 124.4 45.4 127.5 43.0 130.6 40.4 133.8 37.7 136.9 34.9 140.0 32.0 143.1 29.1 146.3 26.3 149.4 23.6 152.5 21.0 155.6 18.6 158.8 16.4 161.9 14.5 165.0 12.9 gold
pline 15.0 51.1 18.1 49.5 21.3 47.6 24.4 45.4 27.5 43.0 30.6 40.4 33.8 37.7 36.9 34.9 40.0 32.0 43.1 29.1 46.3 26.3 49.4 23.6 52.5 21.0 55.6 18.6 58.8 16.4 61.9 14.5 65.0 12.9 68.1 11.7 71.3 10.7 74.4 10.2 77.5 10.0 80.6 10.2 83.8 10.7 86.9 11.7 90.0 12.9 93.1 14.5 96.3 16.4 99.4 18.6 102.5 21.0 105.6 23.6 108.8 26.3 111.9 29.1 115.0 32.0 118.1 34.9 121.3 37.7 124.4 40.4 127.5 43.0 130.6 45.4 133.8 47.6 136.9 49.5 140.0 51.1 143.1 52.3 146.3 53.3 149.4 53.8 152.5 54.0 155.6 53.8 158.8 53.3 161.9 52.3 165.0 51.1 blue
text 50 57 "eR" bold size=6.4
text 98 57 "eY" bold size=6.4
text 146 57 "eB" bold size=6.4
text 169 33 "ωt" size=6.4
:::

**Advantages of three-phase over single-phase:**

- For the same power, voltage and losses, a three-phase line needs **less conductor material** (about 75%).
- **Three-phase power is constant** (not pulsating), so three-phase motors run smoothly with steady torque.
- Three-phase currents produce a **rotating magnetic field**: **induction motors are self-starting**; single-phase motors are not.
- Three-phase machines are smaller, lighter and more efficient than single-phase machines of the same rating; they can supply both three-phase and single-phase loads.

## 2.6.2 Star (Y) connection

The **similar ends** (say the finishing ends) of the three phase windings are joined to a common point, the **star point or neutral (N)**; the other three ends are brought out as the **lines** R, Y, B. With the neutral wire it forms a **three-phase four-wire** system (used in distribution: 400 V between lines, 230 V between line and neutral).

- **Phase voltage V_{ph}:** voltage across each winding (line to neutral). **Line voltage V_{L}:** voltage between any two lines.
- **V_{L} = √3 V_{ph}** (the line voltage is the phasor difference of two phase voltages 120° apart, and leads the corresponding phase voltage by 30°).
- **I_{L} = I_{ph}** (each line is in series with its phase winding).

## 2.6.3 Delta (Δ or mesh) connection

The **dissimilar ends** of the windings are joined to form a **closed triangle (mesh)**; the three lines are taken from the three junctions. There is no neutral (a three-phase three-wire system).

- **V_{L} = V_{ph}** (each winding is connected directly between two lines).
- **I_{L} = √3 I_{ph}** (each line current is the phasor difference of two phase currents, lagging the corresponding phase current by 30°).

:::fig Star and delta connections of a three-phase load or source
type: draw
size: 175 66
line 30 34 30 55 thick
line 30 34 11.8 23.5 thick
line 30 34 48.2 23.5 thick
dot 30 34
line 30 55 75 55 navy
line 48.2 23.5 75 23.5 navy
line 11.8 23.5 11.8 10 navy
line 11.8 10 75 10 navy
line 30 34 75 34 hidden
text 77 54 "R" bold size=6.4
text 77 33 "N" bold size=6.4
text 77 22.5 "Y" bold size=6.4
text 77 9 "B" bold size=6.4
text 32 39 "N" size=6
text 42 62 "Star: VL = √3 Vph, IL = Iph" center bold size=6.2
poly 115 55 101 27 129 27 thick
line 115 55 165 55 navy
line 129 27 165 27 navy
line 101 27 101 10 navy
line 101 10 165 10 navy
text 167 54 "R" bold size=6.4
text 167 26 "Y" bold size=6.4
text 167 9 "B" bold size=6.4
text 130 62 "Delta: VL = Vph, IL = √3 Iph" center bold size=6.2
:::

## 2.6.4 Balanced and unbalanced systems

- **Balanced source (supply):** the three phase voltages are **equal in magnitude and displaced by exactly 120°**. Otherwise it is **unbalanced**.
- **Balanced load:** the three phase impedances are **identical in magnitude and phase angle** (Z_{R} = Z_{Y} = Z_{B}), for example a three-phase motor. Then all phase currents are equal and 120° apart, and **the neutral current is zero** in a star system. An **unbalanced load** has unequal phase impedances, for example single-phase domestic loads spread over the three phases; it causes a neutral current.

## 2.6.5 Power in three-phase circuits

For a balanced load with phase angle φ (between phase voltage and phase current):

**P = 3 V_{ph} I_{ph} cos φ = √3 V_{L} I_{L} cos φ** watts (for both star and delta)

**Q = √3 V_{L} I_{L} sin φ** VAR,   **S = √3 V_{L} I_{L}** VA,   **pf = cos φ = P/S**

| Quantity | Star | Delta |
|---|---|---|
| Line voltage | √3 × phase voltage | = phase voltage |
| Line current | = phase current | √3 × phase current |
| Power | √3 V_{L} I_{L} cos φ | √3 V_{L} I_{L} cos φ |
| Neutral | available (4-wire) | not available (3-wire) |

:::note Example 10 (balanced star load)
Three identical impedances, each Z = 8 + j6 Ω (R = 8 Ω, X_{L} = 6 Ω), are connected in star to a 400 V, 50 Hz, three-phase supply. Find the line and phase currents, power factor and the active, reactive and apparent powers.
Z_{ph} = √(8^{2} + 6^{2}) = 10 Ω; V_{ph} = 400/√3 = **230.94 V**.
I_{ph} = I_{L} = 230.94/10 = **23.09 A**; pf = R/Z = 8/10 = **0.8 lagging**.
P = √3 × 400 × 23.09 × 0.8 = **12 800 W** (check: 3I^{2}R = 3 × 23.09^{2} × 8 = 12 800 W).
Q = √3 × 400 × 23.09 × 0.6 = **9600 VAR**; S = √3 × 400 × 23.09 = **16 000 VA**.
:::

:::note Example 11 (the same load in delta)
The three impedances of Example 10 are reconnected in delta to the same 400 V supply. Find the currents and power.
V_{ph} = V_{L} = 400 V; I_{ph} = 400/10 = **40 A**; I_{L} = √3 × 40 = **69.28 A**.
P = √3 × 400 × 69.28 × 0.8 = **38 400 W**: three times the power in star. (This is why motors are started in star and run in delta: star-delta starters.)
:::

:::note Example 12 (three-phase motor)
A three-phase induction motor takes 10 kW at 0.8 power factor from a 400 V supply. Find the line current.
I_{L} = P/(√3 V_{L} cos φ) = 10 000/(√3 × 400 × 0.8) = **18.04 A**.
:::

:::note Example 13 (finding the load from measurements)
A balanced delta-connected load takes a line current of 30 A from a 400 V three-phase supply and consumes 10 kW. Find the power factor, the phase current and the resistance and reactance of each phase.
pf = P/(√3 V_{L} I_{L}) = 10 000/(√3 × 400 × 30) = **0.481**.
I_{ph} = 30/√3 = **17.32 A**; Z_{ph} = V_{ph}/I_{ph} = 400/17.32 = **23.09 Ω**.
R = Z cos φ = 23.09 × 0.481 = **11.11 Ω**; X = Z sin φ = 23.09 × 0.877 = **20.25 Ω**.
:::

## 2.6.6 Practice problems (with answers)

:::panel
1. Find the RMS and average values of v = 100 sin 314t. Answer: 70.71 V, 63.66 V.
2. A 20 Ω resistor and 0.1 H inductor in series across 230 V, 50 Hz: find the current and pf. Answer: Z = 37.24 Ω, I = 6.18 A, pf = 0.537 lagging.
3. Find the reactance of a 50 μF capacitor at 50 Hz. Answer: 63.66 Ω.
4. A balanced star load of 20 Ω resistance per phase is connected to 400 V. Find the line current and power. Answer: 11.55 A, 8000 W.
5. A three-phase motor of 15 kW output, 90% efficiency and 0.85 pf runs on 415 V. Find the line current. Answer: input 16.67 kW, I_{L} = 27.28 A.
:::

# Quick Revision

:::panel
- e = E_{m} sin ωt; E_{m} = NBAω; ω = 2πf; f = 1/T (50 Hz, T = 20 ms in India).
- Sine wave: V_{av} = 0.637V_{m}, V_{rms} = 0.707V_{m}; form factor 1.11; peak factor 1.414. Meters and ratings give RMS values.
- Pure R: in phase, P = VI. Pure L: X_{L} = 2πfL, I lags 90°, P = 0. Pure C: X_{C} = 1/(2πfC), I leads 90°, P = 0.
- P = VI cos φ (W), Q = VI sin φ (VAR), S = VI (VA), S^{2} = P^{2} + Q^{2}; pf = cos φ = P/S = R/Z. Low pf means more current; correct with capacitors.
- R-L: Z = √(R^{2} + X_{L}^{2}), lagging. R-C: Z = √(R^{2} + X_{C}^{2}), leading. R-L-C: Z = √(R^{2} + (X_{L} − X_{C})^{2}); resonance f_{0} = 1/(2π√(LC)), Z = R, pf = 1.
- Parallel: add active (I cos φ) and reactive (I sin φ) components of branch currents.
- Three-phase: three EMFs 120° apart, sequence RYB, sum zero; less copper, constant power, rotating field.
- Star: V_{L} = √3V_{ph}, I_{L} = I_{ph}, neutral available. Delta: V_{L} = V_{ph}, I_{L} = √3I_{ph}.
- P = √3V_{L}I_{L} cos φ; Q = √3V_{L}I_{L} sin φ; S = √3V_{L}I_{L}. Balanced load: equal impedances, zero neutral current.
:::

# 2.7 Important Exam Questions

:::panel
1. Explain the generation of a single-phase alternating EMF and derive its equation.
2. Define cycle, time period, frequency, amplitude, phase and phase difference.
3. Define average value, RMS value, form factor and peak factor. Give their values for a sine wave.
4. Show that the current lags the voltage by 90° in a pure inductance and leads by 90° in a pure capacitance, and that the average power is zero in each.
5. Define active, reactive and apparent power and power factor. Draw the power triangle. Why is a low power factor undesirable?
6. Analyse R-L, R-C and R-L-C series circuits with phasor diagrams. What is series resonance?
7. Explain the method of solving parallel AC circuits.
8. Explain the generation of three-phase EMFs. State the advantages of a three-phase system.
9. Derive the relations between line and phase values of voltage and current in star and delta connections.
10. Define balanced and unbalanced sources and loads. Derive the expression for three-phase power.
11. Numerical: values of AC quantities; R-L, R-C and R-L-C series circuits; parallel circuits; balanced star and delta loads.
:::
