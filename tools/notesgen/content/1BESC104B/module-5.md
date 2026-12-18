---
code: 1BESC104B
subject: Introduction to Electrical Engineering
scheme: VTU 2025 Scheme
module: 5
title: Domestic Wiring, Electricity Bill and Electrical Safety
syllabus: Domestic wiring: two-way and three-way control of loads. Electricity bill: definition of the unit used for consumption of electrical energy, power rating of common household appliances, two-part electricity tariff. Equipment safety measures: working principle of fuse and miniature circuit breaker (MCB), merits and demerits. Personal safety measures: electric shock, safety precautions to avoid shock; earthing and its types: plate earthing and pipe earthing. (Text: B. L. Theraja; V. K. Mehta and Rohit Mehta; Ref: Kothari and Nagrath; IS 732 and IS 3043 practice)
---

# 5.1 Domestic Wiring

**Domestic (house) wiring** is the network of conductors, switches, sockets and protective devices that carries electricity safely from the supply company's service line to the lamps, fans and appliances in a building.

**Path of supply in a house:** service line (single-phase 230 V, or three-phase 400 V for larger loads) → **energy meter** (owned by the supply company) → **main switch** or main MCB/RCCB → **distribution board (DB)** with one MCB for each circuit → separate **lighting circuits** (lamps, fans) and **power circuits** (sockets, water heaters, air conditioners) → loads.

**Important rules:**

- All loads are connected in **parallel** across the supply, so each gets the full voltage and can be switched independently.
- **Switches and fuses/MCBs are always placed in the phase (live) wire**, never in the neutral, so that a switched-off appliance is not live.
- Every metal body of an appliance and every three-pin socket is connected to **earth**.
- Standard colours (IS 732): **phase red (or brown), neutral black (or blue), earth green (or green-yellow)**.
- Wiring systems: PVC **conduit** wiring (surface or **concealed** in walls, the most common today), casing-capping and batten wiring (older).

## 5.1.1 Two-way control of a lamp (staircase wiring)

**Two-way control** allows **one lamp to be switched ON or OFF from two different places**, for example from the bottom and the top of a staircase, or from both ends of a long room.

It uses **two two-way switches** (single-pole double-throw, SPDT). Each has a **common terminal** and **two other terminals**; the lever connects the common terminal to one or the other. The phase wire goes to the common terminal of S_{1}; two **traveller wires** connect the two other terminals of S_{1} to the two terminals of S_{2}; the common terminal of S_{2} goes to the lamp, and the other end of the lamp goes to the neutral.

The lamp glows when both switches connect to the **same** traveller (a complete path), and is off when they connect to **different** travellers. Operating **either** switch therefore changes the state of the lamp.

:::fig Two-way (staircase) control: two SPDT switches and two traveller wires
type: draw
size: 165 62
line 4 30 20 30 navy
dot 20 30
dot 36 42
dot 36 18
line 20 30 36 42 thick
line 36 42 108 42 navy
line 36 18 108 18 navy
dot 108 42
dot 108 18
dot 124 30
line 124 30 108 18 thick
line 124 30 134 30 navy
circle 140 30 6 thick fill=cream
line 135.8 25.8 144.2 34.2 thin
line 135.8 34.2 144.2 25.8 thin
line 146 30 160 30 navy
text 2 33 "L" bold size=6.4
text 161 33 "N" bold size=6.4
text 28 52 "S1 (2-way)" center size=6.2
text 116 52 "S2 (2-way)" center size=6.2
text 72 45 "traveller 1" center size=6
text 72 13 "traveller 2" center size=6
text 140 41 "Lamp" center size=6.2
text 82 3 "S1 on traveller 1, S2 on traveller 2: lamp OFF; operate either switch to turn it ON" center size=6
:::

| S_{1} position | S_{2} position | Lamp |
|---|---|---|
| Traveller 1 | Traveller 1 | **ON** |
| Traveller 1 | Traveller 2 | OFF |
| Traveller 2 | Traveller 1 | OFF |
| Traveller 2 | Traveller 2 | **ON** |

## 5.1.2 Three-way control of a lamp (corridor wiring)

**Three-way control** allows a lamp to be controlled from **three places**, for example a long corridor with three doors, a hall with three entrances, or a three-storey staircase.

It uses **two two-way switches** (S_{1} and S_{3}, at the ends) and **one intermediate switch** (S_{2}, in the middle). The **intermediate switch** is a double-pole double-throw switch with four terminals: in one position it connects the two travellers **straight through**; in the other it **crosses** them over. Two travellers run from S_{1} to S_{2} and two more from S_{2} to S_{3}.

Changing **any one** of the three switches changes the traveller on which the current arrives at S_{3}, and so toggles the lamp. (For four or more control points, more intermediate switches are added between the two two-way switches.)

:::fig Three-way (corridor) control: 2-way, intermediate and 2-way switches
type: draw
size: 165 62
line 4 30 16 30 navy
dot 16 30
dot 30 42
dot 30 18
line 16 30 30 42 thick
line 30 42 64 42 navy
line 30 18 64 18 navy
dot 64 42
dot 64 18
dot 88 42
dot 88 18
line 64 42 88 42 thick
line 64 18 88 18 thick
line 64 42 88 18 hidden
line 64 18 88 42 hidden
line 88 42 122 42 navy
line 88 18 122 18 navy
dot 122 42
dot 122 18
dot 136 30
line 136 30 122 42 thick
line 136 30 142 30 navy
circle 148 30 5.5 thick fill=cream
line 144.1 26.1 151.9 33.9 thin
line 144.1 33.9 151.9 26.1 thin
line 153.5 30 162 30 navy
text 2 33 "L" bold size=6.4
text 162 37 "N" bold size=6.4
text 23 52 "S1 (2-way)" center size=6
text 76 52 "S2 (intermediate)" center size=6
text 129 52 "S3 (2-way)" center size=6
text 76 5 "solid: straight position; dashed: crossed position" center size=6
:::

| S_{1} | S_{2} (intermediate) | S_{3} | Lamp |
|---|---|---|---|
| T1 | Straight | T1 | **ON** |
| T1 | Straight | T2 | OFF |
| T1 | Crossed | T1 | OFF |
| T1 | Crossed | T2 | **ON** |
| T2 | Straight | T1 | OFF |
| T2 | Straight | T2 | **ON** |
| T2 | Crossed | T1 | **ON** |
| T2 | Crossed | T2 | OFF |

(T1, T2 = the traveller to which the two-way switch is set.) Each row differs from its neighbour in one switch, and the lamp state changes every time.

# 5.2 Electricity Bill

## 5.2.1 The unit of electrical energy

Electrical energy consumed = power × time. The commercial unit used by supply companies is the **kilowatt-hour (kWh)**, called **one unit**:

**1 unit = 1 kWh** = the energy consumed by a load of **1 kW** working for **1 hour** = 1000 W × 3600 s = **3.6 × 10^{6} J**.

For example, a 100 W lamp used for 10 hours, or a 2 kW heater used for 30 minutes, consumes 1 unit. The **energy meter** (now usually an electronic or smart meter) records the units consumed.

**Units consumed = Σ (power in kW × number of appliances × hours of use)**

## 5.2.2 Power ratings of common household appliances

| Appliance | Typical rating (W) |
|---|---|
| LED lamp | 7 to 12 |
| CFL | 11 to 20 |
| Tube light (LED / fluorescent) | 18 to 20 / 36 to 40 |
| Ceiling fan (ordinary / BLDC) | 60 to 75 / 28 to 35 |
| Television (LED) | 60 to 150 |
| Refrigerator (runs in cycles) | 100 to 250 |
| Laptop / desktop computer | 45 to 65 / 150 to 250 |
| Mobile phone charger | 5 to 25 |
| Mixer grinder | 500 to 750 |
| Washing machine | 400 to 2000 (with heater) |
| Electric iron | 750 to 1000 |
| Microwave oven | 1000 to 1200 |
| Electric kettle | 1500 to 2000 |
| Water heater (geyser) | 2000 to 3000 |
| Air conditioner (1.5 ton) | 1500 to 2000 |
| Induction cooker | 1200 to 2000 |

Heating appliances (heaters, irons, kettles, geysers, ACs) have the highest ratings and usually dominate the bill.

## 5.2.3 Two-part electricity tariff

A **tariff** is the rate (schedule of charges) at which electrical energy is sold to consumers. In a **two-part tariff**, the bill has two parts:

**Total bill = fixed (demand) charge + energy (running) charge**

- **Fixed charge (demand charge):** depends on the **maximum demand** or the **connected/sanctioned load** (₹ per kW per month), **independent of the energy used**. It recovers the supply company's **fixed costs**: interest and depreciation on the power station, lines and transformers kept ready to meet the consumer's maximum demand, and the cost of meter reading and billing.
- **Energy charge (running charge):** a rate per unit (₹ per kWh) for the **energy actually consumed**, often in increasing slabs. It recovers the **running costs**: fuel, operation and maintenance.
- Taxes (electricity duty) and adjustments (fuel cost adjustment) are added on top.

**Merits:** simple to understand; fair, because consumers pay for the capacity reserved for them and for the energy they use; the supply company recovers its fixed costs even when consumption is low. **Demerits:** a consumer pays the fixed charge even if little or no energy is used; estimating the maximum demand of small consumers is difficult, so connected load is used instead.

:::note Example 1 (monthly energy consumption of a house)
Find the monthly (30-day) energy consumption of the following household:

| Appliance | Number | Rating (W) | Hours/day | Wh/day |
|---|---|---|---|---|
| LED lamps | 6 | 10 | 6 | 360 |
| Ceiling fans | 3 | 60 | 10 | 1800 |
| Refrigerator (average running) | 1 | 150 | 8 | 1200 |
| Television | 1 | 100 | 4 | 400 |
| Water heater | 1 | 2000 | 1 | 2000 |
| Electric iron | 1 | 1000 | 0.5 | 500 |
| Mixer grinder | 1 | 500 | 0.5 | 250 |
| Laptop | 1 | 60 | 5 | 300 |
| **Total** | | | | **6810** |

Energy per day = 6.81 kWh; per month = 6.81 × 30 = **204.3 units**.
:::

:::note Example 2 (two-part tariff bill)
The house of Example 1 has a sanctioned load of 4 kW. The (assumed) tariff is: fixed charge ₹120 per kW per month; energy charge ₹4 per unit for the first 50 units, ₹5.50 per unit for the next 50 units and ₹7 per unit beyond 100 units. Find the monthly bill (excluding taxes).
Fixed charge = 4 × 120 = **₹480**.
Energy charge = 50 × 4 + 50 × 5.50 + (204.3 − 100) × 7 = 200 + 275 + 730.10 = **₹1205.10**.
Total = 480 + 1205.10 = **₹1685.10**.
:::

:::note Example 3 (saving with LED lamps)
A 60 W incandescent lamp used 6 hours a day is replaced by a 9 W LED lamp of the same light output. Find the monthly saving at ₹7 per unit.
Power saved = 60 − 9 = 51 W; energy saved = 51 × 6 × 30/1000 = **9.18 units** per month; saving = 9.18 × 7 = **₹64.26** per lamp per month.
:::

# 5.3 Equipment Safety Measures

Faults such as **overloads** (too many appliances on one circuit) and **short circuits** (phase touching neutral or earth through very low resistance) cause very large currents that can overheat cables, damage equipment and start fires. **Protective devices** automatically disconnect the circuit.

## 5.3.1 Fuse

A **fuse** is the simplest protective device: a **short piece of wire (fuse element) of low melting point**, connected **in series** with the circuit (in the phase wire) it protects.

**Working principle:** the fuse works on the **heating effect of current (I^{2}Rt)**. Under normal conditions the current produces only a small amount of heat, which is dissipated. When the current exceeds a safe value (overload or short circuit), the heat produced melts the fuse element, breaking the circuit before the cables or equipment are damaged. The larger the fault current, the faster the fuse blows.

- **Fuse element materials:** tin-lead alloy (low melting point), copper, silver (for HRC fuses), aluminium.
- **Rated (current) rating:** the current the fuse carries continuously without melting. **Fusing current:** the minimum current at which it melts. **Fusing factor** = fusing current/rated current (always more than 1; about 1.4 to 2 for rewirable fuses).
- **Types:** **rewirable (kit-kat) fuses** for houses (the element can be replaced) and **HRC (high rupturing capacity) cartridge fuses** (silver element in a ceramic body filled with quartz sand) for heavy currents and industry.

**Merits of fuse:** cheapest form of protection; simple, needs no maintenance; interrupts heavy short-circuit currents quickly and silently (HRC); inverse time characteristic (fast on large faults).

**Demerits of fuse:** must be **replaced or rewired after every operation** (time consuming; a wrong, thicker wire may be fitted, defeating protection); cannot be tested; does not protect against small overloads accurately; rewirable fuses can cause fire if the arc is not contained; cannot be used as a switch; not a protection against electric shock.

:::note Example 4 (choosing a fuse or MCB)
A 2 kW water heater works on 230 V. Find its current and choose a suitable fuse or MCB rating. If a rewirable fuse has a fusing factor of 1.5, at what current will its 10 A element melt?
I = 2000/230 = **8.7 A**; the next standard rating above it is **10 A**.
Fusing current = 1.5 × 10 = **15 A**.
:::

## 5.3.2 Miniature circuit breaker (MCB)

An **MCB** is an **electromechanical switch that automatically opens the circuit on overload or short circuit** and can be **reset** by hand after the fault is cleared. MCBs have replaced fuses in modern houses.

**Working principle (two trip mechanisms in series with the circuit):**

- **Thermal trip (overload protection):** the current flows through a **bimetallic strip**. On a sustained overload the strip heats up and **bends** (the two metals expand differently), releasing the latch so that a spring opens the contacts. The delay is longer for small overloads and shorter for larger ones (inverse time).
- **Magnetic trip (short-circuit protection):** the current also flows through a **solenoid (coil)**. A short-circuit current produces a strong magnetic force that instantly pulls a plunger, **tripping the latch in a few milliseconds**.
- The arc formed between the opening contacts is drawn into an **arc chute** of metal plates where it is split, cooled and extinguished. The operating **knob** goes to the OFF position, showing that the MCB has tripped.

:::fig Working of a miniature circuit breaker
type: hub
lefttitle: Fault
left: Overload (sustained), Short circuit (very high current)
center: MCB | bimetal strip bends on overload; solenoid pulls the plunger on short circuit; latch releases; spring opens the contacts; arc chute quenches the arc | blue
righttitle: Result
right: Circuit opened, Knob shows OFF, Reset after fault cleared
:::

Common MCB ratings are 6, 10, 16, 20, 25 and 32 A (lighting circuits 6 to 10 A; power sockets and heaters 16 to 20 A). **Type B, C and D** MCBs trip at about 3 to 5, 5 to 10 and 10 to 20 times their rating respectively (B for homes, C for motors and lighting with high inrush, D for transformers and heavy motors).

**Merits of MCB over fuse:** can be **reset** (no replacement after tripping); **faster and more reliable**, with accurate trip characteristics; the faulty circuit is easily identified (knob in OFF position); can also be used as a **switch** to isolate a circuit; safer (no exposed molten metal or rewiring); tamper-proof.

**Demerits of MCB:** costlier than a fuse; contains moving parts that may wear out or stick; limited breaking capacity (very large fault currents need HRC fuses or bigger breakers); does not protect against earth leakage or shock by itself (an **RCCB/ELCB** is used for that).

| Fuse | MCB |
|---|---|
| Works on melting of a wire by I^{2}Rt heating | Works on thermal (bimetal) and magnetic (solenoid) tripping |
| Must be replaced or rewired after operation | Is simply reset after operation |
| Cheap | Costlier |
| Less accurate; may be wrongly rewired | Accurate and tamper-proof |
| Cannot be used as a switch | Can be used as a switch |
| Faulty circuit hard to identify | Tripped knob shows the faulty circuit |

# 5.4 Personal Safety Measures

## 5.4.1 Electric shock

An **electric shock** is the physical effect of an electric current passing through the human body, when the body becomes part of a circuit, for example by touching a live wire and the earth at the same time, or a faulty appliance whose metal body has become live.

The effect depends mainly on the **current** through the body (not the voltage alone), its **path** (hand to hand or hand to foot across the heart is the most dangerous), its **duration** and its **frequency** (50 Hz AC is more dangerous than DC of the same value). The current depends on the **body resistance**: about 100 kΩ or more for dry skin, but only about 1 kΩ for wet skin.

| Current (50 Hz, through the body) | Effect |
|---|---|
| About 1 mA | Just perceptible (tingling) |
| 5 to 10 mA | Painful shock; muscles still controllable |
| 10 to 20 mA | Muscles contract: the person **cannot let go** of the conductor |
| 20 to 50 mA | Severe pain; breathing difficult |
| 50 to 100 mA and above | **Ventricular fibrillation** of the heart: usually **fatal** unless treated at once |
| Several amperes | Heart stops; severe burns |

:::note Example 5 (why wet hands are dangerous)
Find the current through a person touching a 230 V live wire while standing on the ground, if the body resistance is (a) 100 kΩ (dry skin) (b) 1 kΩ (wet skin).
(a) I = 230/100 000 = **2.3 mA**: a painful but usually non-fatal shock.
(b) I = 230/1000 = **230 mA**: far above the fibrillation level, likely **fatal**.
:::

**Safety precautions to avoid electric shock:**

1. **Switch off the supply** (main switch or MCB) before repairing any wiring or appliance; remove the fuse and keep it with you, or lock the DB, so that no one switches it on.
2. Never touch electrical equipment with **wet hands** or while standing on a wet floor; wear **rubber-soled footwear** and use **insulated tools** and rubber gloves.
3. **Earth** all metal-bodied appliances properly; use **three-pin plugs and sockets**.
4. Install an **RCCB/ELCB** (residual current circuit breaker) of 30 mA sensitivity: it trips within a fraction of a second when current leaks to earth through a person.
5. Use wires, switches and appliances of **proper rating and ISI mark**; replace damaged insulation, cracked plugs and loose connections immediately.
6. **Never overload** sockets with multi-plug adapters; never use a thicker wire in place of a blown fuse.
7. Keep appliances away from water; do not touch an appliance whose body gives a tingle; get it checked.
8. Never pull a plug by its cord; never climb electric poles or touch fallen wires.
9. Keep children away from sockets (use shuttered sockets).

**First aid for a shock victim:** switch off the supply at once; if that is not possible, **separate the victim from the conductor using a dry insulating object** (dry wood, plastic, rubber), never with bare hands; check breathing and pulse; if breathing has stopped, start **cardiopulmonary resuscitation (CPR)** and call for medical help; treat burns.

## 5.4.2 Earthing

**Earthing (grounding)** is the connection of the **non-current-carrying metal parts** of electrical equipment (bodies of appliances, motor frames, metal conduits, the earth pin of sockets) to the **general mass of the earth through a low-resistance conductor**.

**Necessity of earthing:**

- If the insulation fails and the phase wire touches the metal body, the body would become live and give a dangerous shock to anyone touching it. With earthing, the body stays at **earth (zero) potential**, and the fault current flows **safely to earth** instead of through the person.
- The large fault current through the low-resistance earth path **blows the fuse or trips the MCB/RCCB**, disconnecting the faulty equipment.
- It protects buildings and equipment from **lightning** and high-voltage surges, and keeps the voltage of the system steady with respect to earth.

The **earth resistance** must be **low**, a few ohms for houses (lower for substations). It is reduced by a large electrode area, by moist soil, and by **charcoal and salt** around the electrode, which keep the soil moist and conductive. The earth pit must be **watered regularly**, especially in dry weather.

**Plate earthing:** a **copper plate (about 60 cm × 60 cm × 3.18 mm) or GI plate (60 cm × 60 cm × 6.35 mm)** is buried **vertically** in a pit at a depth of about **1.5 to 3 m**, in moist earth.

- The plate is surrounded by alternate layers of **charcoal and salt** (about 15 cm thick) to keep the surrounding soil moist and of low resistance.
- The **earth wire** (GI or copper wire or strip) is bolted to the plate and taken up to the surface through a **GI pipe** for protection.
- A separate **watering pipe with a funnel** at the top lets water be poured to keep the pit moist; a small masonry chamber with a cover protects the top.
- Gives very low resistance and is used for substations, transformers and large installations, but it is costlier and needs a large pit.

**Pipe earthing:** a **galvanised iron (GI) pipe**, about **38 mm in diameter and 2 m or more long**, with small holes along its length and a tapered (pointed) lower end, is buried **vertically** in the ground (the length depends on the soil and moisture).

- The pipe is surrounded by alternate layers of **charcoal and salt** to reduce the earth resistance.
- The **earth wire** is connected to the top of the pipe with a clamp (bolted connection) and taken through a protective pipe.
- A **funnel** at the top of the pipe allows water to be poured in; it reaches the surrounding soil through the holes and keeps it moist.
- A masonry chamber with a cover is built at the top for inspection and watering.
- **Pipe earthing is the most common method for domestic installations**: it is cheaper than plate earthing, easy to install, and the moisture can be maintained easily.

:::fig Plate earthing and pipe earthing (schematic, not to scale)
type: draw
size: 180 92
line 2 80 88 80 thick
text 3 83 "GL" bold size=6
poly 22 12 68 12 68 40 22 40 thin fill=grey
poly 30 18 60 18 60 34 30 34 thick fill=cream
hatch 30 18 60 18 60 34 30 34
line 45 34 45 80 navy
line 55 34 55 84 thin
line 52 84 58 84 thin
text 62 86 "funnel / water pipe" size=5.6
text 72 28 "plate (Cu 60 × 60 cm)" size=5.8
text 72 21 "charcoal and salt layers" size=5.8
text 47 70 "earth wire in GI pipe" size=5.8
text 45 4 "Plate earthing: depth about 1.5 to 3 m" center bold size=6.2
line 100 80 178 80 thick
poly 121 26 143 26 143 72 121 72 thin fill=grey
poly 128 22 136 22 136 80 128 80 thick fill=blue
poly 128 22 132 14 136 22 thick fill=blue
dot 132 34
dot 132 44
dot 132 54
dot 132 64
line 126 80 126 86 thin
line 138 80 138 86 thin
line 126 86 122 90 thin
line 138 86 142 90 thin
line 136 76 160 76 navy
text 146 72 "earth wire" size=5.8
text 146 60 "GI pipe 38 mm dia." size=5.8
text 146 52 "with holes" size=5.8
text 146 42 "charcoal and salt" size=5.8
text 132 92 "funnel" center size=5.6
text 139 4 "Pipe earthing: pipe about 2 m or longer" center bold size=6.2
:::

| Plate earthing | Pipe earthing |
|---|---|
| Copper or GI plate buried vertically | Perforated GI pipe buried vertically |
| Larger electrode area; lower earth resistance | Slightly higher resistance |
| Costlier; needs a large pit | Cheaper; easier to install |
| Used for substations, transformers, large installations | Used for houses and small installations |
| Watering through a separate pipe | Watering through the funnel and the holes of the pipe itself |

## 5.4.3 Practice problems (with answers)

:::panel
1. How many units do a 1.5 kW air conditioner (8 h/day) and a 2 kW geyser (1 h/day) consume in 30 days? Answer: 360 + 60 = 420 units.
2. A 100 W lamp is used for how many hours to consume 1 unit? Answer: 10 hours.
3. A consumer with a 3 kW sanctioned load uses 150 units. Fixed charge ₹100/kW, energy ₹6/unit. Find the bill. Answer: 300 + 900 = ₹1200.
4. Find the current taken by a 1 kW iron at 230 V and choose an MCB. Answer: 4.35 A; 6 A MCB.
5. Find the body current at 230 V for a body resistance of 5 kΩ. Answer: 46 mA (dangerous).
:::

# Quick Revision

:::panel
- House supply: service line → energy meter → main switch/MCB/RCCB → distribution board → lighting and power circuits; loads in parallel; switches and fuses in the phase wire; earth all metal bodies.
- Two-way control: two SPDT switches + two travellers; lamp ON when both switches are on the same traveller; staircase lighting.
- Three-way control: two 2-way switches + one intermediate (straight/crossed) switch; corridor lighting; any switch toggles the lamp.
- 1 unit = 1 kWh = 3.6 × 10^{6} J; units = Σ kW × hours.
- Two-part tariff: fixed (demand) charge per kW + energy charge per kWh (often in slabs) + taxes.
- Fuse: series element melts by I^{2}Rt heating; fusing factor = fusing current/rated current > 1; cheap but must be replaced.
- MCB: bimetal (thermal) trip for overload, solenoid (magnetic) trip for short circuit, arc chute; resettable, accurate, acts as a switch; costlier.
- Shock depends on current, path, duration; about 10 to 20 mA cannot let go, 50 to 100 mA fatal; wet skin about 1 kΩ.
- Precautions: switch off and lock out, dry hands, insulated tools, earthing, 30 mA RCCB, rated ISI materials, no overloading.
- Earthing: connect metal parts to earth through low resistance; keeps bodies at zero potential and operates protection.
- Plate earthing: Cu/GI plate 60 × 60 cm, 1.5 to 3 m deep, charcoal and salt, watering pipe. Pipe earthing: perforated GI pipe 38 mm, 2 m or more, charcoal and salt, funnel; common for houses.
:::

# 5.5 Important Exam Questions

:::panel
1. With a neat wiring diagram and truth table, explain two-way control of a lamp. Where is it used?
2. Explain three-way control of a lamp with a wiring diagram and truth table.
3. Define "unit" of electrical energy. List the power ratings of common household appliances.
4. Explain the two-part tariff. Give its merits and demerits.
5. Explain the working principle of a fuse. Define fusing current and fusing factor. Give its merits and demerits.
6. Explain the construction and working of an MCB with a neat sketch. Compare a fuse and an MCB.
7. What is electric shock? Explain the factors affecting its severity and the safety precautions to avoid it.
8. What is earthing? Explain its necessity.
9. Explain plate earthing and pipe earthing with neat sketches. Compare them.
10. Numerical: monthly energy consumption and electricity bill with a two-part tariff; current and fuse/MCB rating of appliances; body current in a shock.
:::
