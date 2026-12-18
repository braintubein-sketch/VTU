---
code: 1BESC104B
subject: Introduction to Electrical Engineering
scheme: VTU 2025 Scheme
module: 1
title: Power Generation and DC Circuits
syllabus: Power generation: conventional and non-conventional energy sources. Single-line diagram of the power supply system showing power station, transmission system and distribution system. Definition of power grid. DC circuits: Ohm's law and Kirchhoff's laws, analysis of series, parallel and series-parallel circuits. Power and energy. Problems. (Text: B. L. Theraja, A Textbook of Electrical Technology; V. K. Mehta and Rohit Mehta, Principles of Electrical Engineering and Electronics; Ref: Kothari and Nagrath, Basic Electrical Engineering)
---

# 1.1 Introduction

Electrical energy is the most convenient form of energy: it can be **generated** in large central stations, **transmitted** over long distances with small losses, **distributed** to millions of consumers, **controlled** easily with a switch, and **converted** into light, heat, motion and signals. Every branch of engineering uses it, from data centres and electric vehicles to pumps and machine tools.

## 1.1.1 Basic electrical quantities

| Quantity | Symbol | Unit | Meaning |
|---|---|---|---|
| Charge | Q | coulomb (C) | Charge of 6.24 × 10^{18} electrons = 1 C |
| Current | I | ampere (A) | Rate of flow of charge: I = Q/t (1 A = 1 C/s) |
| Potential difference (voltage) | V | volt (V) | Work done per unit charge in moving it between two points (1 V = 1 J/C) |
| Electromotive force (EMF) | E | volt (V) | Energy per coulomb supplied by a source (cell, generator) |
| Resistance | R | ohm (Ω) | Opposition to current; R = ρL/A |
| Conductance | G | siemens (S) | G = 1/R |
| Power | P | watt (W) | Rate of doing work or using energy (1 W = 1 J/s) |
| Energy | W | joule (J), kWh | Work done: W = P t; 1 kWh = 3.6 × 10^{6} J |

The **resistance** of a conductor is directly proportional to its length L and inversely proportional to its cross-sectional area A: **R = ρL/A**, where ρ is the **resistivity** of the material (copper 1.72 × 10^{−8} Ω·m, aluminium 2.8 × 10^{−8} Ω·m).

# 1.2 Power Generation

**Generation** of electricity means converting some other form of energy (chemical energy of fuel, potential energy of water, nuclear energy, energy of the sun or wind) into electrical energy. In most power stations a **prime mover** (turbine) drives an **alternator** (AC generator), which produces three-phase AC at about 11 kV.

## 1.2.1 Conventional energy sources

**Conventional sources** have been used for a long time on a large scale. Most are **non-renewable** (coal, oil, gas, nuclear fuel are limited), except large hydro.

- **Thermal (steam) power station:** coal is burnt in a **boiler** to convert water into high-pressure steam; the steam drives a **steam turbine** coupled to an alternator; the exhaust steam is condensed and the water returned to the boiler. *Merits:* can be built near load centres or coal mines, reliable, low initial cost per MW. *Demerits:* overall efficiency only about 30 to 40%; air pollution (CO_{2}, SO_{2}, fly ash); needs large amounts of coal and cooling water. Thermal stations produce the largest share of India's electricity.
- **Hydro-electric power station:** water stored behind a **dam** at a height (head) flows through a **penstock** to a **water turbine** that drives the alternator. *Merits:* renewable, no fuel cost, no pollution, very low running cost, quick starting (useful for peak loads), long life; dams also give irrigation and flood control. *Demerits:* high initial cost, depends on rainfall, site-specific (usually far from load centres), submerges land and forests. Example: the Sharavathi and Kali hydro projects in Karnataka.
- **Nuclear power station:** heat from **nuclear fission** of uranium-235 in a **reactor** produces steam that drives a turbine and alternator. *Merits:* huge energy from small fuel quantity, no CO_{2} emission, can run continuously as base load. *Demerits:* very high initial cost, radioactive waste disposal, risk of radiation accidents, needs highly skilled staff. Example: Kaiga Generating Station in Karnataka.
- **Diesel and gas turbine stations:** used for small loads, standby supply and peak loads.

| Feature | Thermal (coal) | Hydro-electric | Nuclear |
|---|---|---|---|
| Energy source | Chemical energy of coal | Potential energy of stored water | Fission of uranium-235 |
| Site | Near coal mines or load centres; needs water | Hilly areas with rivers and rainfall | Away from populated areas; needs cooling water |
| Initial cost | Moderate | High (dam) | Very high |
| Running cost | High (fuel) | Very low | Low (small fuel quantity) |
| Efficiency | About 30 to 40% | About 85 to 90% (turbine-generator) | About 30 to 35% |
| Pollution | Smoke, CO_{2}, fly ash | None while running | Radioactive waste |
| Starting time | Several hours | A few minutes | Long |
| Best use | Base load | Peak load and base load | Base load |

## 1.2.2 Non-conventional energy sources

**Non-conventional (renewable) sources** are naturally replenished, clean and inexhaustible, but are often variable and need large areas or storage.

:::fig Non-conventional (renewable) energy sources
type: cards
cols: 3
Solar | photovoltaic (PV) cells convert sunlight directly into DC; solar thermal plants use mirrors to make steam | cream
Wind | wind turns the blades of a turbine coupled to a generator; wind farms in coastal and hilly areas | blue
Biomass and biogas | agricultural waste, wood, cow dung burnt or digested to produce gas and power | green
Geothermal | heat from inside the earth produces steam | pink
Tidal and wave | rise and fall of sea level or wave motion drives turbines | lav
Small hydro and fuel cells | mini/micro hydro on small streams; fuel cells convert hydrogen directly into electricity | grey
:::

| Feature | Conventional | Non-conventional |
|---|---|---|
| Availability | Limited reserves (except hydro) | Inexhaustible, renewable |
| Pollution | High (thermal), radioactive waste (nuclear) | Very low |
| Output | Large, steady, controllable | Small to medium; varies with sun, wind and season |
| Cost | Low cost per kWh, fuel cost continues | High initial cost, almost no fuel cost |
| Examples | Coal, oil, gas, nuclear, large hydro | Solar, wind, biomass, geothermal, tidal |

:::note Example 1 (rooftop solar)
A house installs a 3 kW rooftop solar PV system. In Karnataka such a system produces on average about 4 kWh per kW of panels per day. Estimate the monthly generation (30 days) and the saving at ₹7 per unit.
Energy per day = 3 kW × 4 kWh/kW = 12 kWh; per month = 12 × 30 = **360 units**. Saving = 360 × 7 = **₹2520 per month** (more than the use of a typical small home).
:::

India is rapidly adding solar and wind capacity (for example the large Pavagada solar park in Tumakuru district of Karnataka) to reduce pollution and dependence on imported fuel.

## 1.2.3 Single-line diagram of the power supply system

A **single-line diagram** represents a three-phase power system by a **single line** for the three conductors, with standard symbols for generators, transformers and lines. It shows how electricity travels from the **power station** through the **transmission system** to the **distribution system** and the consumer.

:::fig Single-line diagram of a typical AC power supply system (voltage levels used in India)
type: steps
cols: 4
Generating station | alternators generate 3-phase AC at about 11 kV | pink
Step-up transformer | raises the voltage to 220 kV or 400 kV (765 kV for very long lines) | cream
Primary transmission | 3-phase, 3-wire overhead lines to the load area | blue
Receiving station | steps the voltage down to 66 kV or 33 kV | cream
Secondary transmission | 66/33 kV lines to substations near towns | blue
Substation | steps down to 11 kV | cream
Primary distribution | 11 kV feeders through the town | green
Distribution transformer | 11 kV/415 V; secondary distribution 3-phase 4-wire 400/230 V to consumers | green
:::

- **Transmission system:** carries large blocks of power at very high voltage over long distances. **Primary transmission** (220 to 765 kV) and **secondary transmission** (66, 33 kV).
- **Distribution system:** delivers power to consumers. **Primary distribution** at 11 kV to large consumers and distribution transformers; **secondary distribution** at **400 V (three-phase, between lines) and 230 V (single-phase, line to neutral)** through a 3-phase 4-wire system to houses, shops and small industries.

**Why transmit at high voltage?** For a given power P = VI, a higher voltage means a **smaller current**. The power lost in the line resistance is I^{2}R, so it falls as the **square** of the current. High voltage also allows thinner conductors (less copper or aluminium) and a smaller voltage drop.

:::note Example 2 (why high voltage)
A power of 10 MW is to be sent over a line of total resistance 5 Ω (treat the system as a simple two-wire system at unity power factor). Compare the line loss when the power is sent at 11 kV and at 132 kV.
At 11 kV: I = 10 × 10^{6}/11 000 = 909.1 A; loss = I^{2}R = 909.1^{2} × 5 = **4.13 MW** (41% of the power!).
At 132 kV: I = 10 × 10^{6}/132 000 = 75.76 A; loss = 75.76^{2} × 5 = **28.7 kW** (only 0.29%).
Raising the voltage 12 times reduces the loss 144 times. This is why power is generated at about 11 kV but transmitted at hundreds of kV.
:::

## 1.2.4 Power grid

A **power grid** is an **interconnected network of generating stations, transmission lines and substations** that carries electricity from where it is produced to where it is consumed, operating together at a common frequency (50 Hz in India).

- Regional grids (Northern, Western, Southern, Eastern and North-Eastern in India) have been linked into a single **national grid** ("One Nation, One Grid, One Frequency"), operated by grid controllers who balance generation and demand every moment.
- **Advantages:** greater **reliability** (if one station fails, others supply the load); **sharing of power** between surplus and deficit regions; **economy** (cheapest stations run first; peak loads shared); fewer reserve plants needed; easy **integration of renewables** (solar in the day, wind in the monsoon, hydro for peaks).
- **Disadvantages:** a major fault can spread and cause a wide-area blackout if not isolated quickly; complex control and protection are needed.

# 1.3 DC Circuits

A **DC circuit** contains sources of constant EMF (batteries, DC generators) and resistances. An **electric circuit** is a closed path through which current can flow. Terms used: a **node** (junction) is a point where two or more elements meet; a **branch** is the part of a circuit between two nodes; a **loop** is any closed path; a **mesh** is a loop that contains no other loop.

## 1.3.1 Ohm's law

**Statement:** *the current flowing through a conductor is directly proportional to the potential difference across its ends, provided its temperature and other physical conditions remain constant.*

**V ∝ I  ⇒  V = IR**, so I = V/R and R = V/I.

The V-I graph of a conductor obeying Ohm's law (a **linear** or **ohmic** element) is a straight line through the origin, with slope R.

**Limitations:** Ohm's law does not apply to **non-linear** devices such as diodes, transistors, arc lamps, electrolytes and vacuum tubes; it holds only at constant temperature (the resistance of a filament lamp rises a lot as it heats up); it does not apply to unilateral networks.

:::note Example 3 (Ohm's law)
An electric heater takes 5 A from a 230 V supply. Find its resistance. What current would it take from a 115 V supply?
R = V/I = 230/5 = **46 Ω**. At 115 V: I = 115/46 = **2.5 A** (assuming R stays constant).
:::

## 1.3.2 Series circuits

Resistors are in **series** when they are connected end to end so that the **same current** flows through all of them.

- **Current** is the same in every resistor: I.
- **Voltages add:** V = V_{1} + V_{2} + V_{3} = IR_{1} + IR_{2} + IR_{3}.
- **Equivalent resistance:** **R = R_{1} + R_{2} + R_{3}** (larger than the largest resistor).
- **Voltage divider rule:** the voltage across R_{k} is **V_{k} = V × R_{k}/R** (the largest resistor takes the largest share).
- **Power:** P = P_{1} + P_{2} + P_{3}.
- **Disadvantage:** if one element opens (a lamp fuses), the whole circuit stops. Series connection is used in decorative lamp strings, fuses in series with loads, and voltage dividers.

:::note Example 4 (series circuit)
Resistors of 10 Ω, 20 Ω and 30 Ω are connected in series across a 120 V DC supply. Find the current, the voltage across each resistor and the total power.
R = 10 + 20 + 30 = 60 Ω; I = 120/60 = **2 A**.
V_{1} = 2 × 10 = **20 V**, V_{2} = 2 × 20 = **40 V**, V_{3} = 2 × 30 = **60 V** (sum 120 V).
P = VI = 120 × 2 = **240 W** (= 40 + 80 + 120 W in the three resistors).
:::

## 1.3.3 Parallel circuits

Resistors are in **parallel** when they are connected between the **same two nodes**, so that they have the **same voltage** across them.

- **Voltage** is the same across every branch: V.
- **Currents add:** I = I_{1} + I_{2} + I_{3} = V/R_{1} + V/R_{2} + V/R_{3}.
- **Equivalent resistance:** **1/R = 1/R_{1} + 1/R_{2} + 1/R_{3}** (smaller than the smallest resistor). For two resistors, **R = R_{1}R_{2}/(R_{1} + R_{2})** (product over sum).
- **Current divider rule** (two branches): **I_{1} = I R_{2}/(R_{1} + R_{2})** and I_{2} = I R_{1}/(R_{1} + R_{2}) (the smaller resistance takes the larger current).
- **Advantage:** each load works independently at full voltage and can be switched on or off without affecting the others. **All domestic loads are connected in parallel.**

:::note Example 5 (parallel circuit)
Resistors of 10 Ω, 20 Ω and 30 Ω are connected in parallel across 60 V. Find the branch currents, the total current and the equivalent resistance.
I_{1} = 60/10 = **6 A**, I_{2} = 60/20 = **3 A**, I_{3} = 60/30 = **2 A**; I = 6 + 3 + 2 = **11 A**.
R = V/I = 60/11 = **5.45 Ω** (check: 1/R = 1/10 + 1/20 + 1/30 = 0.1833, R = 5.45 Ω). Total power = 60 × 11 = 660 W.
:::

## 1.3.4 Series-parallel circuits

A **series-parallel (compound) circuit** has some elements in series and some in parallel. **Method:** reduce each group of parallel resistors and each group of series resistors step by step to a single equivalent resistance; find the total current from Ohm's law; then work backwards, using the voltage and current divider rules, to find the current and voltage of each element.

:::note Example 6 (series-parallel)
A 4 Ω resistor is connected in series with a parallel combination of 6 Ω and 12 Ω across a 24 V supply. Find the current in each resistor and the power taken by each.
6 Ω ∥ 12 Ω = (6 × 12)/(6 + 12) = 4 Ω. Total R = 4 + 4 = 8 Ω. Supply current I = 24/8 = **3 A** (through the 4 Ω).
Voltage across the parallel part = 3 × 4 = 12 V. I_{6} = 12/6 = **2 A**; I_{12} = 12/12 = **1 A** (check: 2 + 1 = 3 A).
Powers: 4 Ω: 3^{2} × 4 = 36 W; 6 Ω: 2^{2} × 6 = 24 W; 12 Ω: 1^{2} × 12 = 12 W; total **72 W** = 24 × 3.
:::

:::note Example 7 (series-parallel)
A 2 Ω resistor is in series with two parallel branches: one branch has 3 Ω and 5 Ω in series, the other has 8 Ω. The circuit is connected to 30 V. Find all the currents and voltages.
Branch 1 = 3 + 5 = 8 Ω; 8 Ω ∥ 8 Ω = 4 Ω. Total R = 2 + 4 = 6 Ω; I = 30/6 = **5 A**.
Voltage across the 2 Ω = 10 V; across the parallel part = 5 × 4 = 20 V.
Each branch takes 20/8 = **2.5 A**. In branch 1, V_{3Ω} = 2.5 × 3 = **7.5 V** and V_{5Ω} = 2.5 × 5 = **12.5 V**.
:::

## 1.3.5 Kirchhoff's laws

Complex networks with several sources cannot be reduced to series and parallel combinations. Kirchhoff's two laws (1845) solve any network.

**Kirchhoff's current law (KCL):** *the algebraic sum of the currents meeting at a node (junction) is zero*, that is, **the total current entering a node equals the total current leaving it**: **ΣI = 0** (currents entering positive, leaving negative). It follows from the **conservation of charge**: charge cannot accumulate at a node.

**Kirchhoff's voltage law (KVL):** *in any closed loop of a network, the algebraic sum of the EMFs is equal to the algebraic sum of the voltage drops (IR products)*: **ΣE = ΣIR**, or **ΣV = 0** around the loop. It follows from the **conservation of energy**: a unit charge taken round a closed path returns to the same potential.

**Sign convention for KVL:** go round the loop in a chosen direction. A **rise** in potential (going from − to + through a source, or against the current through a resistor) is positive; a **drop** (going from + to − through a source, or along the current through a resistor) is negative.

**Steps (branch-current method):** (1) mark an assumed direction of current in every branch, using KCL at the nodes to reduce the number of unknowns; (2) write KVL for enough independent loops; (3) solve the simultaneous equations; (4) a negative answer means the actual current flows opposite to the assumed direction.

:::note Example 8 (KCL)
At a node, currents of 10 A and 2 A enter, and currents of 4 A and 5 A leave. A fifth wire is also connected. Find its current.
Total entering = 10 + 2 = 12 A; total leaving = 4 + 5 = 9 A. The fifth wire must carry **3 A leaving** the node.
:::

:::fig Network of Example 9: two batteries feeding a common load
type: draw
size: 150 72
line 15 10 135 10 thick
line 15 58 135 58 thick
line 15 10 15 26 thick
line 9 30 21 30 thick
line 12 26.5 18 26.5 thick
line 15 30 15 38 thick
poly 11 38 19 38 19 48 11 48 thick fill=cream
line 15 48 15 58 thick
line 75 10 75 26 thick
poly 71 26 79 26 79 42 71 42 thick fill=cream
line 75 42 75 58 thick
line 135 10 135 26 thick
line 129 30 141 30 thick
line 132 26.5 138 26.5 thick
line 135 30 135 38 thick
poly 131 38 139 38 139 48 131 48 thick fill=cream
line 135 48 135 58 thick
text 23 28 "E1 = 12 V" size=6.2
text 22 43 "R1 = 2 Ω" size=6.2
text 82 34 "R3 = 6 Ω" size=6.2
text 127 28 "E2 = 6 V" right size=6.2
text 128 43 "R2 = 3 Ω" right size=6.2
arrow 30 62 50 62 red
text 37 65 "I1" bold size=6.4
arrow 120 62 100 62 red
text 107 65 "I2" bold size=6.4
arrow 84 50 84 44 red
text 86 50 "I1 + I2" size=6.2
text 9 31.5 "+" size=6.4
text 129 31.5 "+" size=6.4
text 72 63 "A" bold size=6.4
text 72 3 "B" bold size=6.4
:::

:::note Example 9 (Kirchhoff's laws)
Two batteries, E_{1} = 12 V with a series resistance R_{1} = 2 Ω and E_{2} = 6 V with R_{2} = 3 Ω, feed a common load R_{3} = 6 Ω connected between the same two nodes A (top) and B (bottom), both positive terminals towards A (figure above). Find the current in each branch.
Let I_{1} flow up through battery 1 towards A and I_{2} up through battery 2 towards A; by KCL the load current is I_{1} + I_{2} (from A to B).
Loop 1 (battery 1 and load): 12 = 2I_{1} + 6(I_{1} + I_{2}) ⇒ 8I_{1} + 6I_{2} = 12 ... (1)
Loop 2 (battery 2 and load): 6 = 3I_{2} + 6(I_{1} + I_{2}) ⇒ 6I_{1} + 9I_{2} = 6 ... (2)
From (1) × 3 − (2) × 2: 24I_{1} − 12I_{1} = 36 − 12 ⇒ I_{1} = **2 A**. From (1): 6I_{2} = 12 − 16 ⇒ I_{2} = **−0.667 A**.
Load current = 2 − 0.667 = **1.333 A**; voltage across the load = 1.333 × 6 = **8 V**.
The negative sign shows that 0.667 A actually flows **into** battery 2 (battery 1 is charging battery 2).
Check with the node voltage: (12 − 8)/2 = 2 A; (6 − 8)/3 = −0.667 A; 8/6 = 1.333 A.
:::

**Loop (mesh) current method:** instead of branch currents, assign a **circulating current** to each mesh (I_{1}, I_{2}, ...). A resistor shared by two meshes carries the difference of their currents. Writing KVL once for each mesh gives as many equations as meshes.

:::note Example 10 (mesh currents)
Two meshes share a 4 Ω resistor. Mesh 1 has an 8 V source and a 2 Ω resistor; mesh 2 has a 2 Ω resistor and a 2 V source whose polarity opposes the clockwise mesh current. Taking both mesh currents clockwise, find them and the current in the shared resistor.
Mesh 1: 8 = 2I_{1} + 4(I_{1} − I_{2}) ⇒ 6I_{1} − 4I_{2} = 8 ... (1)
Mesh 2: −2 = 2I_{2} + 4(I_{2} − I_{1}) ⇒ −4I_{1} + 6I_{2} = −2 ... (2)
(1) × 3 + (2) × 2: 18I_{1} − 8I_{1} = 24 − 4 ⇒ I_{1} = **2 A**; then from (1): 4I_{2} = 12 − 8 ⇒ I_{2} = **1 A**.
Current in the shared 4 Ω resistor = I_{1} − I_{2} = **1 A** (in the direction of I_{1}).
:::

## 1.3.6 Comparison of series and parallel circuits

| Series circuit | Parallel circuit |
|---|---|
| Same current through all elements | Same voltage across all elements |
| Total voltage = sum of individual voltages | Total current = sum of branch currents |
| R = R_{1} + R_{2} + ... (increases) | 1/R = 1/R_{1} + 1/R_{2} + ... (decreases) |
| One open element stops the whole circuit | Other branches keep working if one opens |
| Voltage divides in proportion to resistance | Current divides in inverse proportion to resistance |
| Used for fuses, voltage dividers, series lamp strings | Used for all household loads and sockets |

:::note Example 11 (finding an unknown resistance)
What resistance must be connected in parallel with 20 Ω to give an equivalent resistance of 12 Ω?
1/R_{x} = 1/12 − 1/20 = (5 − 3)/60 = 2/60 ⇒ R_{x} = **30 Ω**. (Check: 20 × 30/(20 + 30) = 12 Ω.)
:::

## 1.3.7 Internal resistance of a source

A practical battery or generator has an **internal resistance** r. When it supplies current I, part of its EMF is lost inside it, and the **terminal voltage** is **V = E − Ir**. On open circuit (I = 0), V = E.

:::note Example 12 (internal resistance)
A battery of EMF 12 V and internal resistance 0.5 Ω supplies a 5.5 Ω load. Find the current, the terminal voltage and the power wasted inside the battery.
I = E/(R + r) = 12/(5.5 + 0.5) = **2 A**; V = E − Ir = 12 − 2 × 0.5 = **11 V**.
Power to the load = 11 × 2 = 22 W; power wasted in the battery = I^{2}r = 4 × 0.5 = **2 W**.
:::

## 1.3.8 Electrical power and energy

**Electrical power** is the rate at which electrical energy is converted into another form:

**P = VI = I^{2}R = V^{2}/R** watts

**Electrical energy** is power multiplied by time: **W = P t**. The joule (watt-second) is very small, so the commercial unit is the **kilowatt-hour (kWh)**, also called the **Board of Trade (BOT) unit**: the energy used by a 1 kW load in 1 hour. **1 kWh = 1000 W × 3600 s = 3.6 × 10^{6} J.**

:::note Example 13 (heater)
A heater is rated 1000 W, 230 V. Find its resistance and current. What power does it take if the supply falls to 200 V?
R = V^{2}/P = 230^{2}/1000 = **52.9 Ω**; I = P/V = 1000/230 = **4.35 A**.
At 200 V: P = 200^{2}/52.9 = **756 W** (power varies as the square of the voltage).
:::

:::note Example 14 (energy and cost)
A 2 kW water heater is used for 2 hours every day. Find the energy used in a 30-day month and its cost at ₹7 per unit.
Energy per day = 2 kW × 2 h = 4 kWh; per month = 4 × 30 = **120 kWh (120 units)**.
Cost = 120 × 7 = **₹840**.
:::

## 1.3.9 Practice problems (with answers)

:::panel
1. Three resistors of 5, 10 and 15 Ω are in series across 60 V. Find the current and the voltage across the 10 Ω resistor. Answer: 2 A, 20 V.
2. Two resistors of 6 Ω and 3 Ω are in parallel across 12 V. Find the total current and the equivalent resistance. Answer: 6 A, 2 Ω.
3. A 60 W, 230 V lamp: find its resistance and current. Answer: 881.7 Ω, 0.261 A.
4. A 3 Ω resistor in series with (4 Ω ∥ 12 Ω) is connected to 18 V. Find the current in the 4 Ω resistor. Answer: total 3 A, 2.25 A in 4 Ω.
5. Find the monthly energy (30 days) of five 10 W LED lamps used 6 hours a day and two 60 W fans used 10 hours a day. Answer: 9 + 36 = 45 kWh.
:::

# Quick Revision

:::panel
- Units: I = Q/t (A), V (J/C), R = ρL/A (Ω), P (W), energy in kWh (1 kWh = 3.6 MJ).
- Conventional sources: thermal (coal, 30 to 40% efficient, polluting), hydro (renewable, site-specific), nuclear (fission, waste), diesel/gas. Non-conventional: solar, wind, biomass, geothermal, tidal, small hydro, fuel cells.
- Supply system: generation 11 kV → step-up → transmission 220/400/765 kV → 66/33 kV → substation 11 kV → distribution transformer 11 kV/415 V → consumers 400 V (3-phase) / 230 V (1-phase).
- High-voltage transmission reduces current and I^{2}R loss (loss ∝ 1/V^{2} for a given power).
- Power grid: interconnected network of stations, lines and substations at one frequency; reliability, sharing, economy, renewables.
- Ohm's law V = IR (constant temperature; not for non-linear devices).
- Series: same I, R = ΣR, V_{k} = VR_{k}/R. Parallel: same V, 1/R = Σ1/R, two resistors R_{1}R_{2}/(R_{1} + R_{2}), I_{1} = IR_{2}/(R_{1} + R_{2}).
- KCL: ΣI = 0 at a node (charge conservation). KVL: ΣE = ΣIR round a loop (energy conservation). A negative answer means the opposite direction.
- Terminal voltage V = E − Ir. Power P = VI = I^{2}R = V^{2}/R; energy W = Pt.
:::

# 1.4 Important Exam Questions

:::panel
1. Explain the conventional sources of energy: thermal, hydro and nuclear power stations, with their merits and demerits.
2. Explain the non-conventional energy sources. Compare conventional and non-conventional sources.
3. Draw the single-line diagram of a power supply system and explain the transmission and distribution system with typical voltages.
4. Why is power transmitted at high voltage? Explain with an example.
5. Define a power grid. State its advantages.
6. State and explain Ohm's law. Mention its limitations.
7. Derive the equivalent resistance of resistors in series and in parallel. State the voltage and current divider rules.
8. State and explain Kirchhoff's current and voltage laws with sign conventions.
9. Define power and energy. What is a kWh (unit)?
10. Numerical: series, parallel and series-parallel circuits; two-source networks by Kirchhoff's laws; power, energy and cost problems.
:::
