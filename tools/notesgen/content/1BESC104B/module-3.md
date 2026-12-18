---
code: 1BESC104B
subject: Introduction to Electrical Engineering
scheme: VTU 2025 Scheme
module: 3
title: DC Generators and DC Motors
syllabus: DC generator: principle of operation, constructional details, induced EMF expression, types of generators, relation between induced EMF and terminal voltage, simple problems. DC motor: principle of operation, back EMF and its significance, torque equation, types of motors, characteristics and speed control of DC shunt motor, applications of DC motors, simple problems. (Text: B. L. Theraja; V. K. Mehta and Rohit Mehta; Ref: Kothari and Nagrath, Basic Electrical Engineering)
---

# 3.1 Introduction to DC Machines

A **DC machine** converts energy between mechanical and electrical (DC) forms. The same machine works as a **generator** (mechanical → electrical) when driven by a prime mover, or as a **motor** (electrical → mechanical) when supplied with DC. Although most power is now AC, DC machines are still used where DC is needed or where **fine speed control and high starting torque** are required (traction, cranes, steel mills, laboratory drives), and they are the best way to understand all electrical machines.

# 3.2 DC Generator: Principle of Operation

A DC generator works on **Faraday's law of electromagnetic induction**: *whenever a conductor cuts magnetic flux, an EMF is induced in it.* For a conductor of length l moving with velocity v perpendicular to a field of flux density B, the **dynamically induced EMF** is **e = Blv** volts.

The direction of the induced EMF is given by **Fleming's right-hand rule**: stretch the thumb, forefinger and middle finger of the right hand mutually at right angles; if the **forefinger** points along the **field** (N to S) and the **thumb** along the **motion** of the conductor, the **middle finger** gives the direction of the **induced EMF (current)**.

In a single coil rotating between poles, the EMF induced in each coil side reverses every half revolution: the EMF in the coil is **alternating**. A **commutator** (a split ring of copper segments rotating with the coil, with stationary brushes) reverses the connections to the external circuit at the same instant the coil EMF reverses, so the **brushes deliver a unidirectional (DC) voltage**. With many coils and segments the output is a nearly steady DC.

:::fig Working of a DC generator
type: flow
Prime mover | turbine or engine rotates the armature | grey
Conductors cut flux | e = Blv induced in each conductor | blue
Alternating EMF in coils | reverses every half revolution | cream
Commutator and brushes | rectify: reverse connections at the right instant | green
DC output | unidirectional voltage at the terminals | pink
:::

# 3.3 Constructional Details

| Part | Material | Function |
|---|---|---|
| **Yoke (frame)** | Cast iron (small machines), cast or rolled steel (large) | Outer frame; mechanical support for poles; carries the magnetic flux between poles; protects the machine |
| **Pole core and pole shoe** | Laminated steel | Carries the field winding; the shoe spreads the flux over the air gap and holds the coils in place |
| **Field winding** | Copper wire | Carries the exciting current; magnetises the poles to produce the main flux |
| **Armature core** | Laminated silicon steel (0.35 to 0.5 mm thick), slotted | Houses the armature conductors; gives a low-reluctance path for flux; **laminations reduce eddy-current loss**, silicon steel reduces hysteresis loss |
| **Armature winding** | Insulated copper conductors in the slots | The conductors in which EMF is induced (generator) or force is produced (motor); lap or wave connected |
| **Commutator** | Hard-drawn copper segments insulated by mica | Converts the alternating EMF of the coils into DC at the brushes (generator), or keeps the torque in one direction (motor) |
| **Brushes** | Carbon or graphite | Collect current from (or supply current to) the rotating commutator; carbon is self-lubricating and wears instead of the commutator |
| **Bearings and shaft** | Ball or roller bearings, steel shaft | Support the rotating armature with low friction |

**Armature windings:** in a **lap winding** the number of parallel paths A equals the number of poles P (A = P): suitable for **large current, low voltage** machines. In a **wave winding** there are always **two parallel paths** (A = 2): suitable for **high voltage, small current** machines.

# 3.4 EMF Equation of a DC Generator

Let φ = flux per pole (Wb), P = number of poles, Z = total number of armature conductors, A = number of parallel paths and N = speed (rpm).

- In one revolution each conductor cuts the flux of all poles: flux cut per revolution = **Pφ** Wb.
- Time for one revolution = **60/N** seconds.
- EMF induced in one conductor = flux cut/time = Pφ/(60/N) = **PφN/60** volts.
- The conductors in each parallel path are in series: number in series = **Z/A**.

The generated EMF (EMF of one path) is therefore

**E_{g} = (PφZN)/(60A)** volts

For a lap winding (A = P): E_{g} = φZN/60. For a wave winding (A = 2): E_{g} = PφZN/120. For a given machine, **E_{g} ∝ φN**.

:::note Example 1 (EMF equation)
A 4-pole DC generator has 480 armature conductors and a flux of 25 mWb per pole, and runs at 1000 rpm. Find the generated EMF if the armature is (a) lap wound (b) wave wound.
(a) Lap, A = P = 4: E_{g} = (4 × 0.025 × 480 × 1000)/(60 × 4) = **200 V**.
(b) Wave, A = 2: E_{g} = (4 × 0.025 × 480 × 1000)/(60 × 2) = **400 V** (twice, because there are half as many paths, each with twice the conductors in series).
:::

:::note Example 2 (EMF at a different speed)
A shunt generator gives an open-circuit EMF of 220 V at 1000 rpm. What EMF will it give at 1200 rpm with the same field current (same flux)?
E ∝ N (φ constant): E_{2} = 220 × 1200/1000 = **264 V**.
:::

:::note Example 3 (speed for a required EMF)
A 6-pole, wave-wound generator has 300 conductors and a flux of 30 mWb per pole. At what speed must it run to generate 250 V?
N = 60A E_{g}/(PφZ) = (60 × 2 × 250)/(6 × 0.03 × 300) = 30 000/54 = **555.6 rpm**.
:::

# 3.5 Types of DC Generators

DC generators are classified by the way the **field winding is excited** (supplied with current).

:::fig Classification of DC generators
type: layers
labelw: 120
DC generators | Separately excited (field from an external DC source); Self-excited (field from its own armature) | blue
Self-excited | Shunt wound; Series wound; Compound wound | cream
Compound wound | Short shunt; Long shunt; (cumulative or differential) | green
:::

- **Separately excited:** the field winding is supplied by an independent DC source (a battery or another generator).
- **Shunt generator:** the field winding (many turns of thin wire, high resistance R_{sh}) is connected **in parallel** with the armature; it takes a small current.
- **Series generator:** the field winding (few turns of thick wire, low resistance R_{se}) is connected **in series** with the armature and load; it carries the full load current.
- **Compound generator:** has both a shunt field and a series field. In a **short shunt**, the shunt field is across the armature only; in a **long shunt**, it is across the armature and series field together. **Cumulative** compounding (series field aids the shunt field) is common; differential compounding (opposes) is rare.

# 3.6 Relation between Induced EMF and Terminal Voltage

The generated EMF E_{g} is larger than the terminal voltage V because of the voltage drop in the armature resistance R_{a} (and the series field, if any) and a small brush contact drop. Let I_{L} = load current, I_{a} = armature current, I_{sh} = shunt field current.

| Generator | Currents | EMF relation |
|---|---|---|
| Separately excited | I_{a} = I_{L} | E_{g} = V + I_{a}R_{a} |
| Shunt | I_{sh} = V/R_{sh}; I_{a} = I_{L} + I_{sh} | E_{g} = V + I_{a}R_{a} |
| Series | I_{a} = I_{se} = I_{L} | E_{g} = V + I_{a}(R_{a} + R_{se}) |
| Long-shunt compound | I_{sh} = V/R_{sh}; I_{a} = I_{se} = I_{L} + I_{sh} | E_{g} = V + I_{a}(R_{a} + R_{se}) |
| Short-shunt compound | I_{se} = I_{L}; I_{sh} = (V + I_{L}R_{se})/R_{sh}; I_{a} = I_{L} + I_{sh} | E_{g} = V + I_{a}R_{a} + I_{L}R_{se} |

(If a brush contact drop is given, add it to the right-hand side; for example 2 V for a pair of carbon brushes.)

:::note Example 4 (shunt generator)
A shunt generator supplies a load of 50 A at 220 V. The shunt field resistance is 110 Ω and the armature resistance is 0.1 Ω. Find the generated EMF.
I_{sh} = 220/110 = **2 A**; I_{a} = I_{L} + I_{sh} = 50 + 2 = **52 A**.
E_{g} = V + I_{a}R_{a} = 220 + 52 × 0.1 = **225.2 V**.
:::

:::note Example 5 (series generator)
A series generator delivers 40 A at 200 V. The armature and series field resistances are 0.2 Ω and 0.1 Ω. Find the generated EMF.
I_{a} = I_{L} = 40 A; E_{g} = 200 + 40 × (0.2 + 0.1) = **212 V**.
:::

:::note Example 6 (long-shunt compound generator)
A long-shunt compound generator delivers 100 A at 250 V. The shunt field, series field and armature resistances are 125 Ω, 0.03 Ω and 0.05 Ω. Find the generated EMF.
I_{sh} = 250/125 = 2 A; I_{a} = I_{se} = 100 + 2 = **102 A**.
E_{g} = 250 + 102 × (0.05 + 0.03) = **258.16 V**.
:::

:::note Example 7 (short-shunt compound generator)
A short-shunt compound generator delivers 50 A at 230 V. The series field, shunt field and armature resistances are 0.04 Ω, 100 Ω and 0.05 Ω. Find the generated EMF.
Voltage across the shunt field = V + I_{L}R_{se} = 230 + 50 × 0.04 = 232 V; I_{sh} = 232/100 = **2.32 A**.
I_{a} = 50 + 2.32 = **52.32 A**; E_{g} = 232 + 52.32 × 0.05 = **234.62 V**.
:::

# 3.7 DC Motor: Principle of Operation

A DC motor works on the principle that **a current-carrying conductor placed in a magnetic field experiences a mechanical force**: **F = BIl** newtons. The direction of the force is given by **Fleming's left-hand rule**: with the **forefinger** along the **field**, the **middle finger** along the **current**, the **thumb** gives the direction of the **force (motion)**.

When the armature conductors carry current under the poles, the forces on the conductors under a N pole and under a S pole act in opposite directions on opposite sides of the shaft, producing a **torque** that rotates the armature. The **commutator** reverses the current in each conductor as it passes from one pole to the next, so the **torque always acts in the same direction** and the rotation is continuous. A DC motor has the **same construction** as a DC generator.

## 3.7.1 Back EMF and its significance

When the armature rotates, its conductors cut the flux, so an EMF is induced in them (generator action). By Lenz's law this EMF **opposes the applied voltage**; it is called the **back EMF (counter EMF)** E_{b}:

**E_{b} = (PφZN)/(60A)**,   and   **V = E_{b} + I_{a}R_{a}**,  so  **I_{a} = (V − E_{b})/R_{a}**

**Significance of back EMF:**

- **Self-regulation of current with load:** when the load increases, the motor slows down slightly, E_{b} falls, so I_{a} = (V − E_{b})/R_{a} rises and the motor develops the extra torque needed. When the load falls, the speed rises, E_{b} rises and I_{a} falls. The motor draws just the power the load needs.
- **Power conversion:** multiplying V = E_{b} + I_{a}R_{a} by I_{a}: **VI_{a} = E_{b}I_{a} + I_{a}^{2}R_{a}**. Of the input VI_{a}, the part I_{a}^{2}R_{a} is lost as heat and **E_{b}I_{a} is the electrical power converted into mechanical power** (gross mechanical power developed).
- **Need for a starter:** at the instant of starting, N = 0, so E_{b} = 0 and the current I_{a} = V/R_{a} is dangerously large (R_{a} is very small). A **starter** (resistance in series with the armature, cut out in steps as the motor speeds up) limits the starting current.

:::note Example 8 (back EMF, power and torque)
A 230 V DC shunt motor has an armature resistance of 0.5 Ω and takes an armature current of 20 A at 1000 rpm. Find the back EMF, the gross mechanical power and the armature torque. What would the starting current be without a starter?
E_{b} = V − I_{a}R_{a} = 230 − 20 × 0.5 = **220 V**.
Mechanical power developed = E_{b}I_{a} = 220 × 20 = **4400 W**.
T_{a} = P/ω = 4400/(2π × 1000/60) = **42.02 N·m**.
Starting current without a starter = 230/0.5 = **460 A**, 23 times the running current. To limit it to twice the full-load current (40 A), the total resistance must be 230/40 = 5.75 Ω, so a starter of **5.25 Ω** is needed.
:::

## 3.7.2 Torque equation

The gross mechanical power developed is E_{b}I_{a} = T_{a} × ω, where ω = 2πN/60. Substituting E_{b} = PφZN/(60A):

T_{a} × 2πN/60 = (PφZN/60A) × I_{a}

**T_{a} = (PφZI_{a})/(2πA) = 0.159 PφZI_{a}/A** newton-metres

For a given motor, **T_{a} ∝ φI_{a}**. The useful **shaft torque** T_{sh} is slightly less than T_{a} because of iron and friction losses: T_{sh} = output power/ω.

The **speed** follows from E_{b} = PφZN/(60A): **N ∝ E_{b}/φ = (V − I_{a}R_{a})/φ**.

:::note Example 9 (torque equation)
A 4-pole, wave-wound DC motor has 500 conductors and a flux of 20 mWb per pole. Find the torque developed when the armature current is 50 A.
T_{a} = (PφZI_{a})/(2πA) = (4 × 0.02 × 500 × 50)/(2π × 2) = 2000/12.566 = **159.15 N·m**.
:::

:::note Example 10 (speed from the back EMF)
A 250 V, 4-pole, wave-wound DC shunt motor has 500 armature conductors, a flux of 20 mWb per pole and an armature resistance of 0.5 Ω. Find its speed when the armature current is 40 A.
E_{b} = 250 − 40 × 0.5 = 230 V. From E_{b} = PφZN/(60A): N = 60AE_{b}/(PφZ) = (60 × 2 × 230)/(4 × 0.02 × 500) = 27 600/40 = **690 rpm**.
:::

## 3.7.3 Power stages and comparison of generator and motor

:::fig Power stages in a DC motor
type: flow
Electrical input | V × IL from the supply | blue
Less field and armature copper losses | Ish² Rsh + Ia² Ra | cream
Gross mechanical power | Eb × Ia, develops torque Ta | green
Less iron and friction losses | rotational losses | cream
Mechanical output | shaft torque × ω | pink
:::

| Point | DC generator | DC motor |
|---|---|---|
| Energy conversion | Mechanical to electrical | Electrical to mechanical |
| Principle | Faraday's law (EMF induced in moving conductors) | Force on current-carrying conductors (F = BIl) |
| Rule for direction | Fleming's right-hand rule | Fleming's left-hand rule |
| EMF | Generated EMF E_{g} drives current | Back EMF E_{b} opposes the supply |
| Voltage equation | E_{g} = V + I_{a}R_{a} (E_{g} > V) | V = E_{b} + I_{a}R_{a} (V > E_{b}) |
| Role of commutator | Rectifies coil AC to DC at the brushes | Reverses coil current to keep torque in one direction |

# 3.8 Types of DC Motors

Like generators, DC motors are classified by their field connection:

- **Shunt motor:** field in parallel with the armature across the supply. I_{sh} = V/R_{sh}; I_{a} = I_{L} − I_{sh}; V = E_{b} + I_{a}R_{a}. Flux is practically constant.
- **Series motor:** field in series with the armature. I_{a} = I_{se} = I_{L}; V = E_{b} + I_{a}(R_{a} + R_{se}). Flux is proportional to the current (before saturation).
- **Compound motor:** both shunt and series fields (cumulative or differential; short or long shunt). V = E_{b} + I_{a}(R_{a} + R_{se}) for long shunt.

:::note Example 11 (shunt motor input and output)
A 220 V shunt motor takes 25 A from the supply and runs at 1000 rpm. The shunt field resistance is 110 Ω and the armature resistance 0.4 Ω. Find the armature current, back EMF, gross mechanical power and torque.
I_{sh} = 220/110 = 2 A; I_{a} = 25 − 2 = **23 A**; E_{b} = 220 − 23 × 0.4 = **210.8 V**.
Gross mechanical power = 210.8 × 23 = **4848.4 W** (input 220 × 25 = 5500 W).
T_{a} = 4848.4/(2π × 1000/60) = **46.30 N·m**.
:::

:::note Example 12 (efficiency of the motor)
If the iron and friction (rotational) losses of the motor in Example 11 are 400 W, find its output and efficiency.
Output = gross mechanical power − rotational losses = 4848.4 − 400 = **4448.4 W**.
Efficiency = output/input = 4448.4/5500 × 100 = **80.88%**.
:::

# 3.9 Characteristics of DC Shunt Motor

The performance of a motor is shown by three curves: **torque vs armature current (T-I_{a})**, **speed vs armature current (N-I_{a})** and **speed vs torque (N-T)**.

- **T-I_{a} characteristic:** in a shunt motor the field current, and hence φ, is practically constant, so **T_{a} ∝ I_{a}**: a **straight line through the origin**. A large starting torque needs a large current, so the shunt motor is used where the starting load is not heavy.
- **N-I_{a} characteristic:** N ∝ (V − I_{a}R_{a})/φ. As the load increases, I_{a}R_{a} increases slightly (it is only 2 to 5% of V), so the speed **falls only slightly** from no load to full load: the shunt motor is a **(practically) constant-speed motor**. (Armature reaction weakens φ slightly, which tends to keep the speed even more constant.)
- **N-T characteristic:** follows from the two above: speed falls slightly as torque increases.

:::fig Characteristics of a DC shunt motor (sketch)
type: draw
size: 175 66
line 15 10 75 10 thin
line 15 10 15 58 thin
line 15 10 70 52 red
text 72 53 "Ta" bold size=6.4
text 45 3 "Ia" center bold size=6.4
text 3 55 "T" bold size=6.4
text 45 62 "T-Ia: straight line" center size=6
line 105 10 165 10 thin
line 105 10 105 58 thin
line 105 46 162 41 red
line 105 46 165 46 hidden
text 140 49 "no-load speed" size=5.8
text 135 3 "Ia" center bold size=6.4
text 93 55 "N" bold size=6.4
text 135 62 "N-Ia: speed falls slightly" center size=6
:::

**For comparison, the series motor:** T ∝ φI_{a} ∝ I_{a}^{2} at light loads (a parabola), so it develops a **very high starting torque**; its speed varies inversely with the current, rising dangerously at light load. **A series motor must never be started or run without load** (it can race to destructive speeds); it is always coupled directly or through gears to its load.

# 3.10 Speed Control of DC Shunt Motor

From **N ∝ (V − I_{a}R_{a})/φ**, the speed of a shunt motor can be changed by changing φ, the armature circuit resistance, or the applied voltage.

:::fig Methods of speed control of a DC shunt motor
type: cards
cols: 3
Flux (field) control | rheostat in series with the shunt field; weaker field gives higher speed; speeds above rated; efficient (small field current) | green
Armature (rheostatic) control | resistance in series with the armature; larger drop gives lower speed; speeds below rated; wasteful (Ia² R loss), speed changes with load | cream
Armature voltage control | variable DC voltage to the armature (Ward-Leonard set, or a thyristor/chopper drive); smooth, wide range in both directions | blue
:::

1. **Flux control (field rheostat control):** a variable resistance in series with the shunt field reduces the field current and hence φ, so the speed **increases** (N ∝ 1/φ). It gives speeds **above** the normal (rated) speed, is simple and cheap, and wastes little power because the field current is small. The speed should not be raised too much (commutation becomes poor, and the motor may become unstable).
2. **Armature (rheostatic) control:** a variable resistance R in series with the armature reduces the voltage across it: N ∝ (V − I_{a}(R_{a} + R))/φ, so the speed **decreases**. It gives speeds **below** normal only, wastes much power in R, and the speed changes considerably with load. Used for short periods (cranes, hoists).
3. **Voltage control:** the armature is supplied with an adjustable voltage while the field is supplied separately at constant voltage. Gives a **wide, smooth and efficient** range of speed in both directions (Ward-Leonard system, or modern power-electronic DC drives).

:::note Example 13 (speed changes with load)
A 230 V shunt motor with R_{a} = 0.5 Ω runs at 1000 rpm taking an armature current of 20 A. Find its speed when the load increases and the armature current rises to 40 A (flux constant).
E_{b1} = 230 − 20 × 0.5 = 220 V; E_{b2} = 230 − 40 × 0.5 = 210 V.
N_{2} = N_{1} × E_{b2}/E_{b1} = 1000 × 210/220 = **954.5 rpm** (only a 4.5% fall: nearly constant speed).
:::

:::note Example 14 (field weakening)
The motor of Example 13 (running at 1000 rpm with I_{a} = 20 A) has its flux reduced to 80% by a field rheostat, the load torque remaining the same. Find the new armature current and speed.
Torque constant: φ_{1}I_{a1} = φ_{2}I_{a2} ⇒ I_{a2} = 20/0.8 = **25 A**.
E_{b2} = 230 − 25 × 0.5 = 217.5 V.
N_{2} = N_{1} × (E_{b2}/E_{b1}) × (φ_{1}/φ_{2}) = 1000 × (217.5/220) × (1/0.8) = **1235.8 rpm** (speed above rated).
:::

# 3.11 Applications of DC Machines

| Machine | Characteristic | Applications |
|---|---|---|
| Shunt motor | Nearly constant speed; moderate starting torque | Lathes, drilling and milling machines, centrifugal pumps, fans and blowers, conveyors, machine tools |
| Series motor | Very high starting torque; speed falls with load | Electric traction (trains, trams), cranes, hoists, lifts, trolley buses, starter motors of vehicles |
| Cumulative compound motor | High starting torque with a safe no-load speed | Presses, shears, punching machines, rolling mills, elevators, heavy planers |
| Shunt generator | Nearly constant voltage at light loads | Battery charging, excitation of alternators, lighting |
| Series generator | Voltage rises with load | Boosters in DC lines, arc welding (older), series arc lighting |
| Compound generator | Nearly constant (or rising) voltage with load | General DC supply, DC motor drives |

## 3.11.1 Practice problems (with answers)

:::panel
1. A 4-pole lap-wound generator has 600 conductors, 20 mWb flux per pole and runs at 1500 rpm. Find the EMF. Answer: 300 V.
2. A shunt generator delivers 100 A at 240 V; R_{sh} = 60 Ω, R_{a} = 0.05 Ω. Find E_{g}. Answer: I_{a} = 104 A, E_{g} = 245.2 V.
3. A 250 V motor with R_{a} = 0.25 Ω takes 40 A. Find the back EMF. Answer: 240 V.
4. A 6-pole lap-wound motor has 720 conductors, 30 mWb flux and takes 60 A. Find the torque. Answer: 206.3 N·m.
5. A 220 V shunt motor (R_{a} = 0.2 Ω) runs at 800 rpm taking 50 A armature current. Find the speed at 25 A, flux constant. Answer: E_{b} 210 V and 215 V, speed 819 rpm.
:::

# Quick Revision

:::panel
- Generator: Faraday's law, e = Blv; Fleming's right-hand rule; commutator converts the coil AC to DC at the brushes.
- Parts: yoke, poles (core and shoe), field winding, laminated silicon-steel armature core, armature winding (lap A = P, wave A = 2), commutator (copper and mica), carbon brushes, bearings.
- E_{g} = PφZN/(60A); E ∝ φN.
- Types: separately excited; self-excited shunt, series, compound (short/long shunt).
- Shunt gen: I_{a} = I_{L} + I_{sh}, E_{g} = V + I_{a}R_{a}. Series: E_{g} = V + I_{a}(R_{a} + R_{se}). Long shunt: E_{g} = V + I_{a}(R_{a} + R_{se}), I_{a} = I_{L} + I_{sh}.
- Motor: F = BIl; Fleming's left-hand rule. Back EMF E_{b} = PφZN/(60A); V = E_{b} + I_{a}R_{a}; E_{b}I_{a} = mechanical power; starter needed because E_{b} = 0 at start.
- Torque T_{a} = PφZI_{a}/(2πA) = 0.159PφZI_{a}/A; T ∝ φI_{a}; N ∝ (V − I_{a}R_{a})/φ.
- Shunt motor: T-I_{a} straight line; N-I_{a} slightly drooping (constant speed). Series motor: high starting torque; never run on no load.
- Speed control of shunt motor: field control (above rated), armature resistance control (below rated), voltage control (wide range).
- Applications: shunt motor (lathes, fans, pumps), series motor (traction, cranes), compound motor (presses, shears, rolling mills).
:::

# 3.12 Important Exam Questions

:::panel
1. Explain the principle of operation of a DC generator. What is the function of the commutator?
2. With a neat sketch, explain the constructional details of a DC machine, giving the material and function of each part.
3. Derive the EMF equation of a DC generator.
4. Classify DC generators. Give the relation between induced EMF and terminal voltage for each type.
5. Explain the principle of operation of a DC motor.
6. What is back EMF? Explain its significance. Derive the voltage equation of a DC motor.
7. Derive the torque equation of a DC motor.
8. Explain the T-I_{a}, N-I_{a} and N-T characteristics of a DC shunt motor.
9. Explain the methods of speed control of a DC shunt motor.
10. Give the applications of DC shunt, series and compound motors. Why should a series motor never be started on no load?
11. Numerical: generated EMF (lap and wave), EMF of shunt, series and compound generators, back EMF, torque and speed of DC motors.
:::
