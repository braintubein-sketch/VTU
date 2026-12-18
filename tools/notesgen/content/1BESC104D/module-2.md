---
code: 1BESC104D
subject: Introduction to Mechanical Engineering
scheme: VTU 2025 Scheme
module: 2
title: Engines, Future Mobility and Power Transmission
syllabus: Engines: introduction, petrol engines, diesel engines, working of four-stroke engines, applications. Insight into future mobility: electric and hybrid vehicles, components of electric and hybrid vehicles, advantages and disadvantages of EVs and hybrid vehicles. Power transmission systems: classification of gears, simple and compound gear trains, concepts of automatic and CVT transmission. (Text: K. R. Gopala Krishna, Elements of Mechanical Engineering; Ref: V. Ganesan, Internal Combustion Engines)
---

# 2.1 Internal Combustion Engines: Introduction

A **heat engine** converts the chemical energy of a fuel into **heat** by combustion and then into **mechanical work**.

- In an **external combustion engine**, the fuel burns **outside** the engine cylinder and the heat is transferred to a working fluid (steam engines, steam turbines).
- In an **internal combustion (IC) engine**, the fuel burns **inside** the engine cylinder, and the hot, high-pressure gases directly push a **piston**. IC engines are compact, efficient for their size, quick to start and are used in cars, motorcycles, trucks, tractors, generators, ships and locomotives.

**Classification of IC engines:**

| Basis | Types |
|---|---|
| Fuel | Petrol (gasoline), diesel, gas (CNG, LPG), bio-fuels |
| Ignition | **Spark ignition (SI)**: petrol, CNG; **compression ignition (CI)**: diesel |
| Working cycle | **Four-stroke** (one power stroke in two revolutions), **two-stroke** (one power stroke every revolution) |
| Thermodynamic cycle | **Otto cycle** (constant-volume combustion): SI engines; **Diesel cycle** (constant-pressure combustion): CI engines |
| Cooling | Air cooled (motorcycles), water cooled (cars) |
| Number and arrangement of cylinders | Single cylinder, multi-cylinder: in-line, V, opposed (boxer), radial |

## 2.1.1 Main parts and terms

**Main parts:** **cylinder** and **cylinder head**, **piston** with **piston rings** (seal the gas), **connecting rod**, **crankshaft** (converts the reciprocating motion of the piston into rotation), **flywheel** (smooths the speed), **inlet and exhaust valves** operated by a **camshaft**, **spark plug** (petrol) or **fuel injector** (diesel), crankcase and sump (oil).

| Term | Meaning |
|---|---|
| Top dead centre (TDC) | Extreme position of the piston nearest the cylinder head |
| Bottom dead centre (BDC) | Extreme position of the piston farthest from the head |
| Bore (d) | Inner diameter of the cylinder |
| Stroke (L) | Distance moved by the piston between TDC and BDC (= 2 × crank radius) |
| Swept (stroke) volume V_{s} | Volume swept by the piston in one stroke: V_{s} = (π/4)d^{2}L |
| Clearance volume V_{c} | Volume above the piston at TDC |
| Compression ratio r | (V_{s} + V_{c})/V_{c}: about 8 to 12 for petrol, 16 to 22 for diesel engines |
| Engine displacement | Swept volume × number of cylinders (for example 1200 cc) |

:::note Example 1 (displacement and compression ratio)
A 4-cylinder engine has a bore of 80 mm and a stroke of 90 mm. Each cylinder has a clearance volume of 50 cc. Find the swept volume per cylinder, the engine displacement and the compression ratio.
V_{s} = (π/4) × 8^{2} × 9 = **452.4 cc** (using cm). Displacement = 4 × 452.4 = **1809.6 cc ≈ 1.8 litre**.
r = (452.4 + 50)/50 = **10.05** (typical of a petrol engine).
:::

# 2.2 Working of a Four-Stroke Petrol (SI) Engine

In a **four-stroke engine**, one **working cycle** (suction, compression, power and exhaust) is completed in **four strokes of the piston**, that is in **two revolutions of the crankshaft**. A petrol engine works on the **Otto cycle**: combustion takes place almost at constant volume.

:::fig The four strokes of a four-stroke engine
type: cards
cols: 4
1. Suction (intake) | piston TDC to BDC; inlet valve open, exhaust closed; petrol engine draws air-fuel mixture (diesel: air only) | blue
2. Compression | both valves closed; piston BDC to TDC compresses the charge; pressure and temperature rise | cream
3. Power (expansion) | spark ignites the mixture (diesel: fuel injected, self-ignites); hot gases push piston down | pink
4. Exhaust | exhaust valve open; piston BDC to TDC pushes out burnt gases | grey
:::

1. **Suction stroke:** the piston moves from TDC to BDC. The **inlet valve is open** and the exhaust valve is closed. The downward motion creates a partial vacuum, and a fresh **air-petrol mixture** (prepared by fuel injection or a carburettor) is drawn into the cylinder.
2. **Compression stroke:** both valves are **closed**. The piston moves from BDC to TDC and **compresses the mixture** (compression ratio about 8 to 12), raising its pressure and temperature.
3. **Power (expansion) stroke:** just before the end of compression, the **spark plug produces a spark** that ignites the mixture. Combustion is very rapid (almost at constant volume); the pressure rises sharply and the hot gases **push the piston down** from TDC to BDC. This is the **only stroke that produces work**; the flywheel stores energy to carry the engine through the other three strokes.
4. **Exhaust stroke:** the **exhaust valve opens** and the piston moves from BDC to TDC, pushing the **burnt gases** out through the exhaust pipe. The cycle then repeats.

| Stroke | Piston movement | Inlet valve | Exhaust valve | Crank rotation |
|---|---|---|---|---|
| Suction | TDC → BDC | Open | Closed | 0° to 180° |
| Compression | BDC → TDC | Closed | Closed | 180° to 360° |
| Power | TDC → BDC | Closed | Closed | 360° to 540° |
| Exhaust | BDC → TDC | Closed | Open | 540° to 720° |

# 2.3 Working of a Four-Stroke Diesel (CI) Engine

A **diesel engine** works on the **Diesel cycle**: there is **no spark plug**; the fuel ignites by itself in very hot, highly compressed air.

1. **Suction stroke:** with the inlet valve open, **only air** is drawn into the cylinder as the piston moves from TDC to BDC.
2. **Compression stroke:** both valves closed; the air is compressed to a **very high compression ratio (16 to 22)**, raising its pressure to about 35 to 45 bar and its temperature to about **600 to 700 °C**, well above the self-ignition temperature of diesel.
3. **Power stroke:** near the end of compression, **diesel fuel is sprayed (injected)** into the hot air by a **fuel injector** at very high pressure (common-rail systems use over 1000 bar). The fuel **ignites spontaneously** (compression ignition) and burns at nearly constant pressure while the piston moves down, producing work.
4. **Exhaust stroke:** the exhaust valve opens and the piston pushes out the burnt gases.

## 2.3.1 Comparison of petrol and diesel engines

| Point | Petrol (SI) engine | Diesel (CI) engine |
|---|---|---|
| Cycle | Otto (constant-volume combustion) | Diesel (constant-pressure combustion) |
| Charge in suction | Air-fuel mixture | Air only |
| Ignition | Spark plug | Self-ignition due to compression |
| Fuel supply | Fuel injection into the inlet port / carburettor | Fuel injector into the cylinder (high pressure) |
| Compression ratio | 8 to 12 | 16 to 22 |
| Thermal efficiency | Lower (about 25 to 30%) | Higher (about 30 to 40%) |
| Weight and cost | Lighter, cheaper | Heavier (higher pressures), costlier |
| Speed | High speed | Lower speed, high torque |
| Noise and vibration | Smooth, quiet | Noisier |
| Emissions | More CO and HC | More NO_{x} and particulates (soot) |

## 2.3.2 Applications

- **Petrol engines:** motorcycles and scooters, cars, small portable generators, lawn mowers, chain saws, outboard motors and light aircraft.
- **Diesel engines:** buses and trucks, tractors and agricultural pump sets, earth-moving equipment, diesel locomotives, ships, stand-by generators (DG sets) in hospitals and buildings, and heavy industrial drives.

## 2.3.3 Engine power and efficiency

- **Indicated power (IP):** power developed by the gases inside the cylinders: **IP = p_{m} L A n k/60** watts, where p_{m} is the mean effective pressure (Pa), L the stroke (m), A the piston area (m²), k the number of cylinders, and n the number of power strokes per minute per cylinder (**N/2 for a four-stroke engine**, N for a two-stroke engine).
- **Brake power (BP):** useful power at the crankshaft (measured with a dynamometer): BP = 2πNT/60.
- **Mechanical efficiency** = BP/IP; **brake thermal efficiency** = BP/(fuel mass flow × calorific value).

:::note Example 2 (engine power and efficiency)
The engine of Example 1 is a four-stroke engine running at 3000 rpm with a mean effective pressure of 8 bar. It develops a brake power of 30 kW and uses 9 kg of fuel per hour (calorific value 44 000 kJ/kg). Find the indicated power, mechanical efficiency and brake thermal efficiency.
A = (π/4) × 0.08^{2} = 5.027 × 10^{−3} m²; n = 3000/2 = 1500 power strokes/min.
IP = (8 × 10^{5} × 0.09 × 5.027 × 10^{−3} × 1500 × 4)/60 = **36.19 kW**.
Mechanical efficiency = 30/36.19 = **82.9%**.
Heat input = 9 × 44 000/3600 = 110 kW; brake thermal efficiency = 30/110 = **27.3%**.
:::

# 2.4 Insight into Future Mobility: Electric and Hybrid Vehicles

Concern about **air pollution, climate change and oil imports** is driving a shift from IC-engine vehicles to **electric** and **hybrid** vehicles. India's schemes (FAME, PM E-DRIVE) and state EV policies encourage electric two-wheelers, three-wheelers, buses and cars.

## 2.4.1 Electric vehicles (EVs)

A **battery electric vehicle (BEV)** is driven entirely by an **electric motor** powered by a **rechargeable battery pack**; it has no IC engine and no tail-pipe emissions.

:::fig Main components of a battery electric vehicle
type: cards
cols: 3
Battery pack | lithium-ion cells (NMC or LFP); stores electrical energy (kWh) | blue
Battery management system (BMS) | monitors cell voltage, current, temperature; protects and balances cells | cream
Electric traction motor | PMSM, BLDC or induction motor; high torque from zero speed | green
Inverter / motor controller | converts battery DC to variable-frequency AC; controls speed and torque | pink
On-board charger and charging port | converts AC mains to DC for charging; DC fast charging bypasses it | lav
DC-DC converter | supplies 12 V for lights, wipers, infotainment | grey
Transmission | usually a single-speed reduction gear and differential | blue
Regenerative braking | motor works as a generator while braking, recharging the battery | green
Thermal management and VCU | keeps battery and motor at safe temperature; vehicle control unit coordinates all | cream
:::

**Advantages of EVs:** **zero tail-pipe emissions** (cleaner city air); **high efficiency** (about 85 to 90% from battery to wheels, against 25 to 35% for IC engines); **low running cost** (electricity is cheaper than petrol per km); **fewer moving parts**, so lower maintenance (no oil changes, clutch or spark plugs); **instant torque** and smooth, quiet operation; regenerative braking recovers energy; can be charged from renewable sources.

**Disadvantages of EVs:** **high initial cost** (mainly the battery); **limited driving range** and **long charging time** compared with refuelling; **charging infrastructure** still developing; battery degradation over years and high replacement cost; battery manufacturing needs lithium, cobalt and nickel (mining impact) and recycling is essential; performance falls in very hot or cold weather; if the electricity comes from coal, the overall emissions are not zero.

:::note Example 3 (EV range and running cost)
An electric car has a usable battery capacity of 30 kWh and consumes 150 Wh per km. Find its range and the cost of a full charge at ₹8 per unit. Compare with a petrol car that gives 15 km per litre for the same distance at ₹103 per litre.
Range = 30 000/150 = **200 km**. Charging cost = 30 × 8 = **₹240**.
Petrol for 200 km = 200/15 = 13.33 litres; cost = 13.33 × 103 = **₹1373**: the EV costs less than one-fifth as much per km.
:::

## 2.4.2 Hybrid electric vehicles (HEVs)

A **hybrid vehicle** uses **two power sources**: a conventional **IC engine** and one or more **electric motors** with a battery, combining the long range of the engine with the efficiency of electric drive.

**Components:** IC engine (often an efficient Atkinson-cycle petrol engine), electric motor/generator(s), battery pack (smaller than in an EV), power-split device or coupling, inverter and power electronics, transmission, and a hybrid control unit that decides how to share power.

**Types of hybrids:**

- **Series hybrid:** the engine only drives a **generator**; the **wheels are driven only by the electric motor**. The engine runs at its most efficient speed (range-extended EVs, diesel-electric locomotives).
- **Parallel hybrid:** both the engine and the motor are **mechanically connected to the wheels** and can drive them **separately or together**.
- **Series-parallel (power-split) hybrid:** a **planetary gear set** splits engine power between the wheels and a generator; it can work in series or parallel modes (Toyota Prius-type systems).
- **Mild hybrid:** a small motor-generator only assists the engine (start-stop, torque boost, regeneration); it cannot drive the car alone.
- **Plug-in hybrid (PHEV):** a larger battery that can be **charged from the mains**, giving a useful all-electric range before the engine starts.

**Advantages of hybrids:** better fuel economy (often 30 to 50% better in city driving) and lower emissions than IC vehicles; **no range anxiety** (refuel with petrol); regenerative braking; the engine can be smaller and runs in its efficient zone; engine switches off at stops.

**Disadvantages of hybrids:** **more complex** (two power systems) and costlier than conventional cars; heavier; still burn fossil fuel and emit CO_{2}; battery replacement cost; savings are smaller on highways.

| Feature | IC engine vehicle | Hybrid vehicle | Battery electric vehicle |
|---|---|---|---|
| Energy source | Petrol/diesel | Petrol + battery | Battery (electricity) |
| Tail-pipe emissions | High | Lower | Zero |
| Range and refuelling | Long, quick | Long, quick | Limited; charging takes time |
| Running cost | High | Moderate | Low |
| Maintenance | High | Moderate | Low |
| Initial cost | Low | Higher | Highest (battery) |

# 2.5 Power Transmission Systems

**Power transmission** is the transfer of mechanical power from a **driving shaft** (engine or motor) to a **driven shaft** (wheels, machine spindle), usually with a change of speed and torque. Methods: **belt drives** (flat and V-belts), **rope drives**, **chain drives** and **gear drives**.

**Gears** are toothed wheels that transmit motion and power by the **meshing of their teeth**. They give a **positive drive** (no slip, exact velocity ratio), are compact and efficient (up to 98 to 99%), and can transmit large powers; but they are costlier and need accurate manufacture and lubrication, and are used for short centre distances.

**Velocity ratio:** for two meshing gears with T_{1} and T_{2} teeth and speeds N_{1} and N_{2} rpm, the pitch-line velocities are equal, so **N_{1}/N_{2} = T_{2}/T_{1} = D_{2}/D_{1}** (the speed is inversely proportional to the number of teeth). Two external gears rotate in **opposite** directions.

## 2.5.1 Classification of gears

| Relative position of shafts | Gear types | Features and uses |
|---|---|---|
| **Parallel shafts** | **Spur gear** | Straight teeth parallel to the axis; simple, cheap, noisy at high speed; gearboxes, clocks, machine tools |
| | **Helical gear** | Teeth inclined to the axis; gradual engagement, smooth and quiet, higher load; axial thrust; car gearboxes |
| | **Double helical (herringbone)** | Two opposite helices cancel the axial thrust; heavy power transmission, turbines |
| | **Rack and pinion** | Rack = gear of infinite radius; converts rotary to linear motion; steering, lathe carriage |
| **Intersecting shafts** | **Bevel gears** (straight, spiral; **mitre** gears when 1:1 at 90°) | Conical gears; differential of vehicles, hand drills |
| **Non-parallel, non-intersecting shafts** | **Worm and worm wheel** | Very high reduction in one step (for example 40:1), self-locking; lifts, hoists, steering, tuning pegs |
| | **Spiral (crossed helical) and hypoid gears** | Light loads (crossed helical); hypoid gears in vehicle rear axles |

Gears are also classified as **external** (teeth on the outside: the two gears rotate in opposite directions) and **internal** (teeth on the inside of a ring: same direction), and by pitch-line velocity (low, medium, high speed).

## 2.5.2 Gear trains

A **gear train** is a combination of two or more gears used to transmit motion between shafts.

**(a) Simple gear train:** **each shaft carries only one gear**. The intermediate gears are called **idlers**.

**Speed ratio = N_{1}/N_{n} = T_{n}/T_{1}** (driven/driver teeth only)

**Idler gears do not change the speed ratio**; they only **change the direction** of rotation of the driven gear and bridge a larger centre distance. With an **odd number of idlers** (for example one), the driver and the driven gear rotate in the **same direction**; with an even number of idlers (or none), they rotate in **opposite directions**.

:::fig Simple gear train: driver, idler and driven gear (pitch circles)
type: draw
size: 140 72
circle 20 36 10 thick fill=blue
circle 45 36 15 thick fill=cream
circle 90 36 30 thick fill=green
dot 20 36
dot 45 36
dot 90 36
text 20 22 "Driver A" center size=6
text 20 17 "20 T, CW" center size=6
text 45 16 "Idler B" center size=6
text 45 11 "30 T, CCW" center size=6
text 90 2 "Driven C: 60 T, CW" center size=6
text 20 50 "N = 1000 rpm" center size=6
text 90 70 "N = 333.3 rpm" center size=6
:::

**(b) Compound gear train:** **one or more intermediate shafts carry two gears** fixed together (rotating at the same speed). A large speed reduction (or increase) can be obtained in a small space.

**Speed ratio = N_{first}/N_{last} = (product of teeth on driven gears)/(product of teeth on driving gears)**

For gears A (driver) → B, and C (on B's shaft) → D: **N_{A}/N_{D} = (T_{B} × T_{D})/(T_{A} × T_{C})**

:::fig Compound gear train: B and C are fixed on the same intermediate shaft (D lies in a second plane)
type: draw
size: 140 76
circle 20 40 8 thick fill=blue
circle 52 40 24 thick fill=cream
circle 52 40 10 thick fill=pink
circle 92 40 30 hidden
dot 20 40
dot 52 40
dot 92 40
text 20 28 "A (driver), 20 T" center size=6
text 52 71 "B, 60 T" center size=6
text 52 52.5 "C, 25 T" center size=6
text 110 6 "D (driven), 75 T" center size=6
:::

:::note Example 4 (simple gear train)
A driver gear with 20 teeth runs at 1000 rpm and drives a 60-tooth gear through a 30-tooth idler. Find the speed and direction of the driven gear.
N_{driven} = 1000 × 20/60 = **333.3 rpm**. The idler does not affect the speed; with one idler the driven gear turns in the **same direction** as the driver.
:::

:::note Example 5 (compound gear train)
In a compound gear train, gear A (20 teeth) drives gear B (60 teeth); gear C (25 teeth), fixed on the same shaft as B, drives gear D (75 teeth). If A runs at 1800 rpm, find the speed of D.
Speed ratio = (60 × 75)/(20 × 25) = 4500/500 = **9**; N_{D} = 1800/9 = **200 rpm**. (A simple train with the same ratio would need a 180-tooth gear on D.)
:::

:::note Example 6 (motor speed reduction)
A 1440 rpm motor drives a machine through a compound train: 20 T drives 80 T, and 25 T (on the 80 T shaft) drives 50 T. Find the machine speed.
N = 1440 × (20/80) × (25/50) = **180 rpm**.
:::

## 2.5.3 Automatic transmission

In a **manual transmission** the driver selects gears with a clutch pedal and gear lever. An **automatic transmission (AT)** changes the gear ratios **automatically** according to vehicle speed, load and throttle position, without a clutch pedal.

- **Torque converter** (in place of a clutch): a **fluid coupling** with an **impeller (pump)** driven by the engine, a **turbine** connected to the gearbox and a **stator** between them. Oil thrown by the impeller drives the turbine; the stator redirects the oil so that the torque is **multiplied** at low speeds (up to about 2 to 2.5 times). It allows the car to stand still in gear with the engine running and gives very smooth starts. A **lock-up clutch** connects the impeller and turbine directly at cruising speed to avoid slip losses.
- **Planetary (epicyclic) gear sets:** each set has a **sun gear**, **planet gears** on a carrier and an outer **ring (annulus) gear**. By holding one member and driving another, different ratios (and reverse) are obtained. **Multi-plate clutches and brake bands**, operated hydraulically, select the ratios.
- **Transmission control unit (TCU):** an electronic unit that decides when to shift, using signals of speed, throttle and engine load.
- Other automatics: **automated manual transmission (AMT)** (a manual gearbox with electro-hydraulic actuators for clutch and shifting, cheap, common in small Indian cars) and **dual-clutch transmission (DCT)** (two clutches for odd and even gears: very fast shifts).

**Advantages:** easy driving in traffic (no clutch), smooth shifts, reduced driver fatigue. **Disadvantages:** costlier, heavier, slightly lower efficiency (torque-converter slip), more complex repairs.

## 2.5.4 Continuously variable transmission (CVT)

A **CVT** provides an **infinite (continuous) number of gear ratios** between a minimum and a maximum, instead of a few fixed steps.

- **Construction (pulley type):** two **variable-diameter pulleys**, each made of two **cone-shaped halves (sheaves)**, connected by a **steel push belt or chain** (or a rubber V-belt in scooters). One pulley is on the input (engine) shaft and one on the output shaft.
- **Working:** when the halves of a pulley are moved **closer together**, the belt is forced to ride on a **larger diameter**; when they move apart, it rides on a smaller diameter. Moving the halves of the two pulleys in opposite directions changes the ratio smoothly. At start, the driving pulley is small and the driven pulley large (high torque); at speed, the driving pulley is large and the driven pulley small (high speed).
- The CVT can keep the **engine at its most efficient speed** for any vehicle speed.
- **Scooters** use a simple **centrifugal-weight CVT** with a rubber V-belt.

**Advantages:** **smooth, step-less acceleration** with no shift shocks; better fuel economy (engine kept in its best range); simple to drive; lighter and simpler than a multi-speed automatic. **Disadvantages:** limited torque capacity (belt slip); "rubber-band" feel and engine drone during hard acceleration; belt wear; costly repairs.

| Feature | Manual | Automatic (torque converter) | CVT |
|---|---|---|---|
| Ratios | Fixed steps (5 or 6) | Fixed steps, auto-selected | Infinite, step-less |
| Clutch pedal | Yes | No | No |
| Smoothness | Depends on driver | Smooth | Smoothest |
| Efficiency | Highest | Lower (converter slip) | Good (engine at best speed) |
| Cost | Lowest | High | Moderate to high |

## 2.5.5 Practice problems (with answers)

:::panel
1. Find the swept volume of a single-cylinder engine with 100 mm bore and 120 mm stroke. Answer: 942.5 cc.
2. A diesel engine has a swept volume of 500 cc and a clearance volume of 30 cc. Find the compression ratio. Answer: 17.67.
3. A 25-tooth pinion at 900 rpm drives a 75-tooth gear. Find the gear speed. Answer: 300 rpm.
4. A compound train has drivers of 15 and 20 teeth and driven gears of 45 and 60 teeth. Find the speed ratio. Answer: 9.
5. An EV uses 120 Wh/km and has a 40 kWh battery. Find its range. Answer: 333 km.
:::

# Quick Revision

:::panel
- IC engine: fuel burns inside the cylinder; SI (petrol, Otto cycle, spark plug, CR 8 to 12) and CI (diesel, Diesel cycle, injector, CR 16 to 22).
- Terms: TDC, BDC, bore, stroke, V_{s} = (π/4)d^{2}L, r = (V_{s} + V_{c})/V_{c}, displacement.
- Four strokes: suction, compression, power, exhaust; one power stroke per two revolutions; flywheel carries the engine through the idle strokes.
- Diesel: air only in suction; fuel injected near TDC; self-ignition; more efficient, heavier, more torque.
- IP = p_{m}LAnk/60 (n = N/2 for four-stroke); mechanical efficiency = BP/IP; brake thermal efficiency = BP/fuel energy.
- EV: battery, BMS, motor, inverter, charger, DC-DC converter, single-speed gear, regenerative braking; zero tail-pipe emissions, efficient, cheap to run; but cost, range, charging time.
- Hybrid: engine + motor + battery; series, parallel, series-parallel (power split), mild, plug-in; better economy, no range anxiety, but complex and costlier.
- Gears: positive drive; N_{1}/N_{2} = T_{2}/T_{1}. Parallel shafts: spur, helical, herringbone, rack and pinion. Intersecting: bevel, mitre. Non-intersecting: worm and wheel, spiral, hypoid.
- Simple train: speed ratio = T_{last}/T_{first}; idlers change direction only. Compound train: ratio = product of driven teeth/product of driver teeth.
- Automatic: torque converter (impeller, turbine, stator) + planetary gear sets + clutches/bands + TCU; AMT, DCT.
- CVT: variable-diameter pulleys and belt; infinite ratios; smooth, efficient; limited torque.
:::

# 2.6 Important Exam Questions

:::panel
1. Classify IC engines. Explain the main parts and the terms TDC, BDC, bore, stroke, swept volume and compression ratio.
2. With neat sketches, explain the working of a four-stroke petrol engine.
3. With neat sketches, explain the working of a four-stroke diesel engine.
4. Compare petrol and diesel engines. Give their applications.
5. Explain the components of an electric vehicle with a block diagram. State its advantages and disadvantages.
6. Explain the types of hybrid vehicles and their components. State the advantages and disadvantages of hybrids.
7. Classify gears with neat sketches and give their applications.
8. Explain simple and compound gear trains with sketches. Derive the expressions for their speed ratios.
9. Explain the concept of automatic transmission with a torque converter and planetary gears.
10. Explain the working of a continuously variable transmission (CVT).
11. Numerical: engine displacement and compression ratio; engine power and efficiencies; EV range and cost; speeds in simple and compound gear trains.
:::
