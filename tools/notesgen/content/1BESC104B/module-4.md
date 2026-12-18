---
code: 1BESC104B
subject: Introduction to Electrical Engineering
scheme: VTU 2025 Scheme
module: 4
title: Transformers and Three-Phase Induction Motors
syllabus: Transformers: introduction, necessity of transformers, principle of operation, constructional features of single-phase transformers, EMF equation, losses, variation of losses with respect to load, calculation of efficiency at different loads. Three-phase induction motors: definition of rotating magnetic field (without derivation), principle of operation, constructional features of squirrel-cage and wound-rotor induction motors, slip and its significance, problems, applications. (Text: B. L. Theraja; V. K. Mehta and Rohit Mehta; Ref: Kothari and Nagrath; Hughes, Electrical Technology)
---

# 4.1 Transformers: Introduction

A **transformer** is a **static** electrical device that **transfers electrical energy from one AC circuit to another by electromagnetic (mutual) induction, without a change of frequency**, usually changing the level of voltage and current.

- It has no moving parts, so its efficiency is very high (95 to 99%), and it needs little maintenance.
- A **step-up transformer** raises the voltage (secondary turns more than primary); a **step-down transformer** lowers it.
- It works only on **AC**: a DC supply produces a constant flux, which induces no EMF in the secondary, and the primary (having low resistance) would draw a huge current and burn out.

## 4.1.1 Necessity of transformers

- **Economical transmission:** alternators generate at about 11 kV; transformers step it up to 220 to 765 kV, reducing current and I^{2}R losses in transmission lines (Module 1), and then step it down in stages to 11 kV and 400/230 V for safe use.
- **Matching** each part of the system to its best voltage: generators, lines, motors and appliances each work best at different voltages.
- **Isolation:** the primary and secondary are electrically separate (only magnetically coupled), giving safety in isolation transformers.
- **Special uses:** current and potential transformers for measurement and protection; low-voltage supplies for electronic equipment, chargers, welding transformers, furnaces; impedance matching in audio circuits.

# 4.2 Principle of Operation

A single-phase transformer has two windings, the **primary** (connected to the supply) and the **secondary** (connected to the load), wound on a common **laminated iron core**.

1. When an alternating voltage V_{1} is applied to the primary, a small alternating current flows and sets up an **alternating flux φ** in the core.
2. The core carries almost all of this flux round to the secondary, so the **same changing flux links both windings**.
3. By **Faraday's law**, the changing flux induces an EMF **E_{1}** in the primary (self-induction; it nearly balances V_{1}) and an EMF **E_{2}** in the secondary (**mutual induction**).
4. When a load is connected, the secondary EMF drives a current I_{2} through it; power is transferred from primary to secondary through the magnetic field, at the same frequency.

:::fig Single-phase transformer: primary and secondary on a common core
type: draw
size: 150 72
poly 35 10 115 10 115 62 35 62 thick fill=grey
poly 47 22 103 22 103 50 47 50 thick
poly 28 24 54 24 54 48 28 48 thick fill=pink
poly 96 24 122 24 122 48 96 48 thick fill=green
line 28 30 8 30 navy
line 28 42 8 42 navy
line 122 30 142 30 navy
line 122 42 142 42 navy
text 5 36 "V1 (AC)" right size=6.2
text 145 36 "load" size=6.2
text 41 18 "N1" center bold size=6.4
text 109 18 "N2" center bold size=6.4
arrow 60 56 90 56 red
text 75 65 "mutual flux φ in the core" center size=6.2
text 41 54 "primary" center size=5.8
text 109 54 "secondary" center size=5.8
:::

# 4.3 Constructional Features of a Single-Phase Transformer

| Part | Construction | Function |
|---|---|---|
| **Core** | Thin **laminations** (about 0.35 mm) of **silicon steel** (cold-rolled grain-oriented, CRGO), insulated from each other by varnish | Provides a low-reluctance path for the flux; laminations reduce **eddy-current loss**, silicon steel reduces **hysteresis loss** |
| **Windings** | Insulated copper (or aluminium) conductors; LV winding placed nearer the core, HV winding outside | Primary receives energy; secondary delivers it |
| **Insulation** | Paper, pressboard, varnish | Insulates turns, layers and windings from each other and from the core |
| **Tank and transformer oil** | Steel tank filled with mineral oil (in larger units) | Oil insulates and **cools** the windings by convection; cooling tubes or radiators increase the surface |
| **Conservator and breather** | Small drum above the tank; breather with silica gel | Conservator allows oil to expand and contract; the breather removes moisture from the air drawn in |
| **Bushings** | Porcelain insulators | Bring the winding terminals out through the tank safely |

**Core-type and shell-type transformers:**

| Core type | Shell type |
|---|---|
| The windings **surround** the core (on two limbs) | The core **surrounds** the windings (windings on the central limb) |
| Single magnetic circuit | Double (divided) magnetic circuit |
| Cylindrical windings, easy to repair | Sandwich windings, better mechanical strength |
| Better natural cooling of windings; used for high voltages | Used for low voltages and high currents |

# 4.4 EMF Equation of a Transformer

Let the flux in the core be sinusoidal, **φ = φ_{m} sin ωt**, where φ_{m} is the maximum flux (Wb) and ω = 2πf. Let N_{1} and N_{2} be the primary and secondary turns.

The EMF induced in the primary is e_{1} = −N_{1} dφ/dt = −N_{1}ωφ_{m} cos ωt = N_{1}ωφ_{m} sin(ωt − 90°).

Its maximum value is E_{1m} = N_{1}ωφ_{m} = 2πfN_{1}φ_{m}, so its RMS value is

E_{1} = E_{1m}/√2 = 2πfN_{1}φ_{m}/√2 = **4.44 f N_{1} φ_{m}** volts

Similarly **E_{2} = 4.44 f N_{2} φ_{m}** volts. In terms of the maximum flux density B_{m} and core area A (φ_{m} = B_{m}A): **E = 4.44 f N B_{m} A**.

The EMF **per turn** is the same in both windings: E_{1}/N_{1} = E_{2}/N_{2} = 4.44 f φ_{m}.

**Transformation ratio:** **K = N_{2}/N_{1} = E_{2}/E_{1} ≈ V_{2}/V_{1} = I_{1}/I_{2}** (ideal transformer). K > 1: step-up; K < 1: step-down. In an ideal transformer the input and output volt-amperes are equal: V_{1}I_{1} = V_{2}I_{2}, so the **currents are inversely proportional to the turns**.

:::note Example 1 (EMF equation and currents)
A 10 kVA, single-phase, 50 Hz transformer has 500 primary turns and 100 secondary turns. The primary is connected to 2500 V. Find (a) the maximum core flux (b) the secondary voltage (c) the full-load currents.
(a) φ_{m} = E_{1}/(4.44fN_{1}) = 2500/(4.44 × 50 × 500) = **0.02252 Wb** (22.52 mWb).
(b) E_{2} = E_{1} × N_{2}/N_{1} = 2500 × 100/500 = **500 V** (step-down, K = 0.2).
(c) I_{1} = 10 000/2500 = **4 A**; I_{2} = 10 000/500 = **20 A** (I_{2}/I_{1} = N_{1}/N_{2} = 5).
:::

:::note Example 2 (number of turns from core data)
A 2200/220 V, 50 Hz transformer has a core of net area 0.04 m², and the maximum flux density is to be about 1.2 Wb/m². Find suitable numbers of turns.
EMF per turn = 4.44 f B_{m} A = 4.44 × 50 × 1.2 × 0.04 = 10.656 V.
N_{2} = 220/10.656 = 20.65; take **N_{2} = 21 turns**. N_{1} = N_{2} × 2200/220 = **210 turns**.
(With 21 turns, the actual B_{m} = 220/(4.44 × 50 × 21 × 0.04) = 1.18 Wb/m², just within the limit.)
:::

## 4.4.1 Transformer on no load and on load

- **On no load** (secondary open), the primary draws only a small **no-load current** (2 to 5% of full-load current). Most of it is the **magnetising current** that sets up the flux; a small part supplies the core loss. The primary EMF E_{1} nearly balances V_{1}, which is why so little current flows.
- **On load**, the secondary current I_{2} produces ampere-turns N_{2}I_{2} that tend to weaken the core flux. Immediately E_{1} falls slightly, and the primary draws an **extra current** whose ampere-turns N_{1}I_{1}' exactly cancel N_{2}I_{2}. The flux therefore stays practically constant from no load to full load, and **the primary automatically takes more power from the supply as the secondary load increases**. This is the self-adjusting action of a transformer.

| Ideal transformer | Practical transformer |
|---|---|
| Windings have zero resistance | Windings have resistance (copper loss, voltage drop) |
| All the flux links both windings (no leakage) | Some leakage flux links only one winding |
| Core has no losses and needs no magnetising current | Core loss and magnetising current exist |
| Efficiency 100%; V_{2}/V_{1} = N_{2}/N_{1} exactly | Efficiency 95 to 99%; V_{2} falls slightly on load |

**Types of transformers by use:** **power transformers** (generating stations and substations, high voltage, loaded near full load); **distribution transformers** (11 kV/415 V near consumers, loaded variably, designed for low core loss); **instrument transformers** (current transformers and potential transformers for meters and relays); **auto-transformers** (single winding, used for starting motors and as variacs); **isolation transformers** (1 : 1, for safety); **step-down transformers in adapters and chargers**.

# 4.5 Losses in a Transformer

A transformer has no moving parts, so there are **no mechanical losses**. Its losses are of two kinds:

## 4.5.1 Core (iron) losses, P_{i}

Caused by the alternating flux in the core:

- **Hysteresis loss:** energy used in repeatedly magnetising the core in opposite directions every cycle. W_{h} ∝ B_{m}^{1.6} f. Reduced by using **silicon steel** (narrow hysteresis loop).
- **Eddy-current loss:** the changing flux induces circulating (eddy) currents in the core itself, which heat it. W_{e} ∝ B_{m}^{2} f^{2} t^{2} (t = lamination thickness). Reduced by making the core of **thin insulated laminations**.

Since the supply voltage and frequency are constant, the flux is constant at all loads, so the **core loss is constant**, the same from no load to full load. It is measured by the **open-circuit test**.

## 4.5.2 Copper losses, P_{cu}

The I^{2}R loss in the primary and secondary windings: **P_{cu} = I_{1}^{2}R_{1} + I_{2}^{2}R_{2}**. It depends on the **square of the load current**, so it is a **variable loss**. It is measured by the **short-circuit test** at full-load current.

## 4.5.3 Variation of losses with load

If the full-load copper loss is P_{cu(FL)}, then at a fraction **x** of full load (x = actual load/full load):

**Copper loss = x^{2} P_{cu(FL)}**,   **Core loss = P_{i} (constant)**

At half load, the copper loss is only one-quarter of its full-load value; at no load it is practically zero, and the input is almost entirely the core loss.

:::fig Losses of a transformer
type: cards
cols: 2
Core (iron) loss Pi | hysteresis + eddy current; depends on voltage and frequency; constant at all loads; reduced by silicon steel and thin laminations | blue
Copper loss Pcu | I²R in the windings; varies as the square of the load: x² × full-load copper loss | cream
:::

# 4.6 Efficiency of a Transformer

**Efficiency η = output/input = output/(output + losses)**

At a fraction x of full load, with rated apparent power S (VA) and load power factor cos φ:

**η = (x S cos φ)/(x S cos φ + P_{i} + x^{2}P_{cu(FL)}) × 100%**

**Condition for maximum efficiency:** the efficiency is maximum when the **variable (copper) loss equals the constant (core) loss**: x^{2}P_{cu(FL)} = P_{i}, that is at a load fraction **x = √(P_{i}/P_{cu(FL)})**. Distribution transformers, which run lightly loaded for much of the day, are designed with low core loss so that maximum efficiency occurs at less than full load.

:::note Example 3 (efficiency at different loads)
A 25 kVA single-phase transformer has a core loss of 350 W and a full-load copper loss of 800 W. Find its efficiency at full load, 3/4 load, 1/2 load and 1/4 load at 0.8 pf, and the load at which efficiency is maximum.

| Load (x) | Output (W) | Core loss (W) | Copper loss x^{2} × 800 (W) | Efficiency |
|---|---|---|---|---|
| Full (1) | 20 000 | 350 | 800 | 20 000/21 150 = **94.56%** |
| 3/4 (0.75) | 15 000 | 350 | 450 | 15 000/15 800 = **94.94%** |
| 1/2 (0.5) | 10 000 | 350 | 200 | 10 000/10 550 = **94.79%** |
| 1/4 (0.25) | 5000 | 350 | 50 | 5000/5400 = **92.59%** |

Maximum efficiency: x = √(350/800) = 0.6614, that is at 0.6614 × 25 = **16.54 kVA**. Output = 16 536 × 0.8 = 13 229 W; losses = 350 + 350 = 700 W; η_{max} = 13 229/13 929 = **94.97%**.
:::

:::note Example 4 (efficiency at unity power factor)
For the same transformer, find the full-load efficiency at unity power factor.
Output = 25 000 W; η = 25 000/(25 000 + 350 + 800) = **95.60%**. (Efficiency is higher at higher power factor, because the same losses come with more useful output.)
:::

:::note Example 5 (losses from the maximum efficiency)
A 100 kVA transformer has its maximum efficiency of 98% at 80% of full load and unity power factor. Find its core loss, its full-load copper loss and its full-load efficiency at unity power factor.
At 80% load: output = 0.8 × 100 = 80 kW; input = 80/0.98 = 81.633 kW; total losses = 1.633 kW.
At maximum efficiency, core loss = copper loss = 1.633/2 = **0.816 kW**.
Copper loss at 80% load = 0.64 × P_{cu(FL)} ⇒ P_{cu(FL)} = 0.816/0.64 = **1.276 kW**.
Full-load efficiency = 100/(100 + 0.816 + 1.276) × 100 = **97.95%**.
:::

## 4.6.1 All-day (energy) efficiency

A **distribution transformer** is energised for 24 hours a day but its load varies; at night it may be almost unloaded. Its core loss continues all day, while copper loss occurs only when it is loaded. Its performance is therefore judged by the **all-day efficiency**:

**All-day efficiency = output energy in 24 h (kWh)/input energy in 24 h (kWh)**

Since the core loss is incurred for the full 24 hours, distribution transformers are designed with a **low core loss**.

:::note Example 6 (all-day efficiency)
The 25 kVA transformer of Example 3 (core loss 350 W, full-load copper loss 800 W) supplies full load at 0.8 pf for 6 hours, half load at 0.8 pf for 10 hours and no load for 8 hours each day. Find its all-day efficiency.
Output energy = 6 × 20 + 10 × 10 = 220 kWh.
Copper loss energy = 6 × 0.8 + 10 × (0.5^{2} × 0.8) = 4.8 + 2.0 = 6.8 kWh.
Core loss energy = 24 × 0.35 = 8.4 kWh.
All-day efficiency = 220/(220 + 6.8 + 8.4) × 100 = **93.54%** (lower than the full-load efficiency of 94.56%, because the core loss continues during the 8 hours of no load).
:::

# 4.7 Three-Phase Induction Motors

The **three-phase induction motor** is the **most widely used motor in industry** (about 80 to 90% of industrial drives): pumps, fans, compressors, conveyors, machine tools. It is simple, rugged, cheap, efficient and almost maintenance-free. It is called an induction motor because the rotor current is **induced** (by transformer action) and not supplied by any connection.

## 4.7.1 Rotating magnetic field (RMF)

When a **balanced three-phase supply** is connected to a **three-phase winding** whose phases are displaced by **120° in space**, the three fluxes (displaced 120° in time) combine to give a **resultant magnetic field of constant magnitude (1.5 φ_{m}) that rotates in space** at a constant speed, the **synchronous speed**:

**N_{s} = 120 f/P** rpm   (f = supply frequency, P = number of poles)

| Poles (P) | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| N_{s} at 50 Hz (rpm) | 3000 | 1500 | 1000 | 750 |

The direction of rotation of the field depends on the **phase sequence**: interchanging any **two** supply leads reverses the RMF and hence the motor.

## 4.7.2 Principle of operation

1. The three-phase stator winding produces an RMF rotating at N_{s}.
2. The RMF **cuts the stationary rotor conductors**, inducing an EMF in them (Faraday's law).
3. The rotor conductors form **closed circuits**, so currents flow in them.
4. The current-carrying rotor conductors in the magnetic field experience **forces**, producing a **torque**. By **Lenz's law** the rotor current opposes its cause, the relative motion between field and rotor, so the rotor **turns in the same direction as the field** to catch up with it.
5. The rotor **can never reach synchronous speed**: at N_{s} there would be no relative motion, no induced EMF, no current and no torque. It runs at a speed N slightly less than N_{s}.

:::fig How an induction motor develops torque
type: flow
3-phase supply | to the stator winding | grey
Rotating field | constant magnitude, speed Ns = 120f/P | blue
Rotor EMF | induced by relative motion (Ns − N) | cream
Rotor current | closed rotor circuit (bars and end rings) | green
Torque | rotor turns in the field's direction, N < Ns | pink
:::

## 4.7.3 Constructional features

**Stator:** a cast-iron or steel **frame**; a **stator core** of slotted silicon-steel laminations; a **three-phase winding** in the slots, connected in star or delta, wound for the required number of poles.

**Rotor:** a laminated slotted core on the shaft, of one of two types:

- **Squirrel-cage rotor:** **bars of copper or aluminium** placed in the rotor slots and **short-circuited at both ends by end rings**, forming a cage. The bars are usually **skewed** (slightly inclined) to reduce noise and magnetic locking and give smoother torque. In small motors the bars and end rings are die-cast in aluminium. There are no slip rings or brushes: the rotor is extremely simple and robust.
- **Wound (slip-ring or phase-wound) rotor:** a **three-phase insulated winding** (usually star connected) with the same number of poles as the stator. Its three ends are brought to **three slip rings** on the shaft; **brushes** on the slip rings connect the winding to an **external three-phase rheostat**. Added rotor resistance at starting gives **high starting torque with low starting current**; it is cut out as the motor speeds up, and the rings are then short-circuited.

| Squirrel-cage motor | Slip-ring (wound-rotor) motor |
|---|---|
| Rotor of bars short-circuited by end rings | Rotor with a three-phase winding, slip rings and brushes |
| Simple, rugged, cheap, almost no maintenance | More complex and costly; brushes need maintenance |
| No external resistance can be added | External resistance can be added to the rotor |
| Moderate starting torque, high starting current | High starting torque with lower starting current |
| Speed control from the rotor side not possible | Some speed control by rotor resistance |
| Higher efficiency, used in most drives | Lower efficiency; used where heavy starting is needed |

## 4.7.4 Slip and its significance

The difference between the synchronous speed and the rotor speed is the **slip speed** (N_{s} − N). Expressed as a fraction of N_{s}, it is the **slip**:

**s = (N_{s} − N)/N_{s}**,  or as a percentage, %s = (N_{s} − N)/N_{s} × 100

**Rotor speed N = N_{s}(1 − s)**. The slip is about **1% at no load** and **2 to 6% at full load** (more in small motors). At standstill (starting), N = 0 and **s = 1**.

**Significance of slip:**

- Slip is **essential for torque**: without slip (s = 0) there is no relative motion, no rotor EMF, no current and no torque.
- The **rotor EMF, rotor current and torque increase with slip** (over the normal working range). When the load increases, the motor slows a little, the slip rises, and more torque is produced to carry the load: the induction motor is a **nearly constant-speed motor**.
- The **frequency of the rotor EMF and current** is **f_{r} = s f** (50 Hz at standstill, only 1 to 3 Hz at full load).
- The **rotor copper loss = s × rotor input**: a large slip means a large loss and low efficiency.

:::note Example 7 (slip and rotor frequency)
A 4-pole, 50 Hz induction motor runs at 1440 rpm. Find the synchronous speed, slip and rotor frequency.
N_{s} = 120 × 50/4 = **1500 rpm**; s = (1500 − 1440)/1500 = **0.04 (4%)**; f_{r} = s f = 0.04 × 50 = **2 Hz**.
:::

:::note Example 8 (rotor speed from slip)
A 6-pole, 50 Hz induction motor runs with a full-load slip of 3%. Find its speed.
N_{s} = 120 × 50/6 = 1000 rpm; N = N_{s}(1 − s) = 1000 × 0.97 = **970 rpm**.
:::

:::note Example 9 (finding the number of poles)
An induction motor runs at 960 rpm on a 50 Hz supply. Find the number of poles and the slip.
The synchronous speed must be slightly above 960 rpm: the nearest value of 120f/P is 1000 rpm, so P = 120 × 50/1000 = **6 poles**. Slip s = (1000 − 960)/1000 = **4%**.
:::

:::note Example 10 (rotor frequency at different speeds)
A 4-pole, 50 Hz motor: find the rotor frequency (a) at standstill (b) at 1470 rpm.
(a) At standstill s = 1: f_{r} = **50 Hz**. (b) s = (1500 − 1470)/1500 = 0.02; f_{r} = 0.02 × 50 = **1 Hz**.
:::

:::note Example 11 (alternator feeding a motor)
A 12-pole alternator running at 500 rpm supplies a 4-pole induction motor that runs with a slip of 3%. Find the frequency of the supply and the speed of the motor.
f = PN/120 = 12 × 500/120 = **50 Hz**. Motor: N_{s} = 120 × 50/4 = 1500 rpm; N = 1500 × (1 − 0.03) = **1455 rpm**.
:::

**Comparison of the induction motor and the DC shunt motor:**

| Point | Three-phase induction motor | DC shunt motor |
|---|---|---|
| Supply | Three-phase AC (available everywhere) | DC (needs a rectifier or DC source) |
| Rotor current | Induced (no electrical connection in cage type) | Supplied through brushes and commutator |
| Commutator and brushes | None (cage type) | Needed; regular maintenance |
| Speed | Nearly constant; variable only with a frequency drive | Nearly constant; easily varied by field or armature control |
| Cost and robustness | Cheaper, very robust | Costlier, more delicate |
| Typical use | Most industrial drives | Drives needing fine speed control |

The induction motor is often called a **rotating transformer**: the stator acts as the primary and the rotor as a short-circuited secondary, with energy transferred across the air gap by induction; the difference is that the secondary rotates, so its frequency is sf.

**Rotor quantities and slip:** at standstill the rotor is like the short-circuited secondary of a transformer: its EMF per phase is E_{2} and its frequency is f. When running at slip s, the relative speed is only sN_{s}, so

| Rotor quantity | At standstill (s = 1) | Running at slip s |
|---|---|---|
| Rotor EMF per phase | E_{2} | sE_{2} |
| Rotor frequency | f | sf |
| Rotor reactance per phase | X_{2} = 2πfL_{2} | sX_{2} |

:::note Example 12 (rotor EMF while running)
The rotor EMF of a 4-pole, 50 Hz induction motor is 100 V per phase at standstill. Find the rotor EMF and frequency when it runs at 1440 rpm.
N_{s} = 1500 rpm; s = 60/1500 = 0.04. Rotor EMF = sE_{2} = 0.04 × 100 = **4 V** per phase; rotor frequency = 0.04 × 50 = **2 Hz**. (A small EMF is enough because the rotor resistance is very low.)
:::

## 4.7.5 Applications of induction motors

- **Squirrel-cage motors:** centrifugal pumps, fans and blowers, compressors, lathes, drilling and milling machines, conveyors, printing machines, agricultural pump sets, washing machines (single-phase versions), and most general industrial drives.
- **Slip-ring motors:** drives that need **high starting torque** or some speed control: cranes, hoists, lifts and elevators, large compressors, mills and crushers.

**Advantages:** simple and rugged construction, low cost, high efficiency, little maintenance (no commutator; no brushes in the cage type), self-starting, nearly constant speed. **Disadvantages:** speed cannot easily be varied without a variable-frequency drive; high starting current; poor power factor at light load.

## 4.7.6 Practice problems (with answers)

:::panel
1. A transformer has 400 primary and 1000 secondary turns; the primary is connected to 230 V, 50 Hz. Find the secondary voltage and the maximum flux. Answer: 575 V, 2.59 mWb.
2. A 5 kVA, 2000/200 V transformer: find the full-load currents. Answer: 2.5 A and 25 A.
3. A transformer has 200 W core loss and 500 W full-load copper loss. Find the copper loss at 60% load and the load fraction for maximum efficiency. Answer: 180 W; x = 0.632.
4. Find the synchronous speed of an 8-pole, 50 Hz motor and its speed at 5% slip. Answer: 750 rpm, 712.5 rpm.
5. A 4-pole, 60 Hz motor runs at 1728 rpm. Find the slip. Answer: N_{s} = 1800 rpm, s = 4%.
6. A 50 kVA transformer has 500 W core loss and 1200 W full-load copper loss. Find its efficiency at full load and at half load, both at 0.9 pf. Answer: 96.36%, 96.57%.
7. A 6-pole, 50 Hz motor has a rotor frequency of 1.5 Hz. Find the slip and speed. Answer: s = 3%, N = 970 rpm.
:::

# Quick Revision

:::panel
- Transformer: static, transfers power by mutual induction at the same frequency; works only on AC.
- Necessity: high-voltage transmission, low-voltage use, isolation, measurement.
- Construction: laminated silicon-steel (CRGO) core, LV winding near core, oil for cooling and insulation, conservator, breather, bushings; core type vs shell type.
- E = 4.44 f N φ_{m} = 4.44 f N B_{m} A; K = N_{2}/N_{1} = E_{2}/E_{1} = I_{1}/I_{2}.
- Losses: core (hysteresis + eddy, constant) and copper (I^{2}R, ∝ load^{2}: x^{2}P_{cu(FL)}).
- η = xS cos φ/(xS cos φ + P_{i} + x^{2}P_{cu(FL)}); maximum when copper loss = core loss, x = √(P_{i}/P_{cu(FL)}).
- RMF: 3-phase winding + 3-phase supply give a constant field rotating at N_{s} = 120f/P; swap two leads to reverse.
- Principle: RMF cuts rotor conductors → EMF → current → torque; rotor runs below N_{s}.
- Squirrel cage: bars + end rings, skewed, simple, robust. Slip ring: 3-phase rotor winding, slip rings, external resistance for high starting torque.
- Slip s = (N_{s} − N)/N_{s}; N = N_{s}(1 − s); f_{r} = sf; s = 1 at standstill, 2 to 6% at full load; slip is needed for torque.
:::

# 4.8 Important Exam Questions

:::panel
1. What is a transformer? Explain the necessity of transformers in a power system.
2. Explain the principle of operation of a single-phase transformer. Why does a transformer not work on DC?
3. Explain the constructional features of a single-phase transformer. Compare core-type and shell-type transformers.
4. Derive the EMF equation of a transformer and define the transformation ratio.
5. Explain the losses in a transformer and how they vary with load.
6. Derive the condition for maximum efficiency of a transformer.
7. What is a rotating magnetic field? Write the expression for synchronous speed.
8. Explain the principle of operation of a three-phase induction motor. Why can the rotor never run at synchronous speed?
9. Explain the construction of squirrel-cage and slip-ring induction motors and compare them.
10. Define slip. Explain its significance. Give the applications of induction motors.
11. Numerical: EMF equation and turns; full-load currents; efficiency at different loads and maximum efficiency; synchronous speed, slip, rotor speed and rotor frequency.
:::
