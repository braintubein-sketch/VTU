---
code: 1BESC104D
subject: Introduction to Mechanical Engineering
scheme: VTU 2025 Scheme
module: 1
title: Mechanical Engineering and its Applications
syllabus: Introduction: streams in mechanical engineering and their relevance; role of mechanical engineers in solving real problems (with examples); careers in mechanical engineering. Realisation of engineering solutions through mechanical engineering principles (with schematic diagrams): energy conversion: basic working principles of the Pelton turbine and centrifugal pump; vehicle systems: steering, brake and gear systems, working principle of power steering; flying machines: classification, basic parts of a drone, working principle of drones; refrigeration and air-conditioning principles. (Text: K. R. Gopala Krishna, Elements of Mechanical Engineering; Wickert and Lewis, An Introduction to Mechanical Engineering)
---

# 1.1 Introduction to Mechanical Engineering

**Mechanical engineering** is the branch of engineering that deals with the **design, analysis, manufacture and maintenance of machines and mechanical systems**: anything that **moves, produces or uses energy, or converts energy from one form to another**. It is one of the oldest and broadest branches of engineering, built on mechanics, thermodynamics, fluid mechanics, materials science and manufacturing.

From the bicycle and the ceiling fan to cars, aircraft, power plants, refrigerators, robots and medical devices, mechanical engineers create the products and systems that society depends on. Today the field overlaps strongly with electronics and computing (mechatronics, robotics, electric vehicles, 3D printing).

## 1.1.1 Streams of mechanical engineering and their relevance

| Stream | What it covers | Relevance / examples |
|---|---|---|
| **Thermal and energy engineering** | Thermodynamics, heat transfer, IC engines, turbines, power plants, renewable energy | Electricity generation, vehicle engines, solar and wind energy, energy efficiency |
| **Design engineering** | Mechanics, strength of materials, machine design, vibrations, CAD and CAE | Designing safe, light, reliable parts and machines: gears, shafts, chassis, prosthetics |
| **Manufacturing and production** | Casting, forming, welding, machining, CNC, additive manufacturing | Turning designs into products economically and accurately |
| **Fluid mechanics and hydraulics** | Flow of liquids and gases, pumps, turbines, hydraulic systems | Water supply, irrigation pumps, hydraulic presses, aircraft aerodynamics |
| **Automobile engineering** | Vehicle engines, transmissions, steering, brakes, EVs | Safer, cleaner and more efficient transport |
| **Aerospace engineering** | Aircraft, rockets, drones, propulsion | Aviation, space missions (ISRO), defence, drone services |
| **Refrigeration and air conditioning (RAC)** | Cooling, heating and ventilation systems | Food preservation, cold chains for vaccines, comfortable buildings |
| **Materials engineering** | Metals, polymers, composites, smart materials | Lighter vehicles, stronger structures, new functional devices |
| **Industrial engineering and management** | Productivity, quality, supply chain, operations research | Efficient factories, lower costs, lean manufacturing |
| **Mechatronics and robotics** | Mechanics + electronics + control + computing | Industrial robots, automation, autonomous vehicles |

## 1.1.2 Role of mechanical engineers in solving real problems

Mechanical engineers apply scientific principles to solve practical problems of society. Some examples:

| Problem | Mechanical engineering solution |
|---|---|
| Farmers need water for crops | Efficient centrifugal and solar-powered irrigation pumps, drip-irrigation equipment |
| Shortage of electricity in villages | Micro-hydro turbines, biomass gasifiers, solar photovoltaic and solar-thermal systems |
| Food spoils after harvest | Cold storage, refrigerated transport, solar dryers |
| Road accidents and injuries | Better brakes (ABS), crumple zones, airbags, seat belts, ADAS |
| Air pollution from vehicles | Cleaner engines (BS-VI), catalytic converters, electric and hybrid vehicles |
| Amputees need affordable limbs | The low-cost **Jaipur Foot** prosthesis, 3D-printed custom prosthetics |
| Shortage of ventilators in emergencies (COVID-19) | Rapidly designed low-cost ventilators made with local manufacturing |
| Pesticide spraying is slow and harmful | Agricultural drones that spray crops uniformly and safely |
| Vaccines need to be kept cold | Cold-chain refrigerators and ice-lined refrigerators powered by solar energy |
| Heavy, repetitive and dangerous factory work | Robots and automation for welding, painting and assembly |

## 1.1.3 Careers in mechanical engineering

- **Core industries:** automobile (Tata Motors, Mahindra, Toyota Kirloskar, Bosch), aerospace and defence (HAL, ISRO, DRDO, BEL), energy and power (NTPC, BHEL), heavy engineering (L&T), manufacturing, HVAC and RAC companies, steel and process industries.
- **Roles:** design engineer (CAD/CAE), production and manufacturing engineer, quality engineer, maintenance engineer, R&D engineer, project engineer, sales and service engineer, supply-chain and operations manager.
- **Emerging areas:** electric vehicles and batteries, robotics and automation, additive manufacturing, renewable energy, drones, mechatronics, data-driven manufacturing (Industry 4.0).
- **Public sector and government:** PSU jobs through **GATE**, the Indian Engineering Services (ESE), Indian Railways, state boards.
- **Higher studies and research:** M.Tech/MS, PhD, management (MBA).
- **Entrepreneurship:** start-ups in EVs, drones, agri-machinery and product design.

# 1.2 Energy Conversion: Pelton Turbine and Centrifugal Pump

**Hydraulic machines** convert energy between a fluid and a rotating shaft. A **turbine** converts the energy of a fluid into mechanical work (shaft power); a **pump** converts mechanical work into energy of a fluid (pressure and flow).

## 1.2.1 Pelton turbine

The **Pelton wheel** is an **impulse turbine** used for **high heads** (about 250 m to over 1000 m) and relatively low flow rates. It was invented by Lester Pelton (1870s).

:::fig Working of a Pelton turbine
type: steps
cols: 3
Reservoir at height H | water stored at a high level (high head) | blue
Penstock | large pipe carrying water down to the power house | grey
Nozzle with spear | converts pressure energy into a high-velocity jet (kinetic energy) | cream
Buckets on the runner | the jet strikes double-cup buckets; its momentum turns the wheel | green
Shaft and generator | the rotating shaft drives an alternator to produce electricity | pink
Tail race | water falls freely from the buckets into the tail race | blue
:::

**Main parts:** **nozzle and spear** (the spear moves inside the nozzle to control the flow rate, and so the power, according to the load); **runner with buckets** (a circular disc with many **double hemispherical (spoon-shaped) buckets** fixed round its rim; a **splitter** in the middle of each bucket divides the jet into two equal parts, which are turned back through about 165°); **casing** (prevents splashing; no pressure function); **breaking jet** (a small jet on the back of the buckets to stop the runner quickly); **governor** (keeps the speed constant).

**Working principle:** all the available head is converted into **kinetic energy** in the nozzle; the high-velocity jet strikes the buckets at **atmospheric pressure** (an **impulse** turbine), and the **change of momentum** of the water as it is deflected by the buckets produces a force that rotates the runner. The best efficiency occurs when the bucket speed is about **0.46 times the jet velocity**.

**Formulas:** jet velocity **V = C_{v}√(2gH)** (C_{v} ≈ 0.97 to 0.99); power available from the water **P = ρgQH**; shaft power = η × ρgQH.

:::note Example 1 (Pelton turbine)
A Pelton turbine works under a head of 300 m with a flow of 2 m³/s and an overall efficiency of 85%. Find the power developed, the jet velocity (C_{v} = 0.98) and a suitable bucket speed.
P = ηρgQH = 0.85 × 1000 × 9.81 × 2 × 300 = **5.003 × 10^{6} W ≈ 5 MW**.
V = 0.98 × √(2 × 9.81 × 300) = 0.98 × 76.72 = **75.19 m/s**; bucket speed ≈ 0.46 × 75.19 = **34.6 m/s**.
:::

**Applications:** hydro-electric power stations in hilly regions with high heads (for example several stations in the Western Ghats).

## 1.2.2 Centrifugal pump

A **centrifugal pump** raises liquids from a lower level to a higher level by **centrifugal action**: it converts the mechanical energy of a rotating impeller into **pressure energy** of the liquid. It is the most widely used pump (domestic water supply, irrigation, industry, fire fighting).

**Main parts:** **impeller** (a wheel with backward-curved vanes, mounted on a shaft driven by an electric motor or engine); **casing** (a **volute** or spiral casing whose area gradually increases, converting the kinetic energy of the water leaving the impeller into pressure energy); **suction pipe** with a **foot valve and strainer** (the foot valve is a non-return valve that keeps the pipe full of water; the strainer keeps out debris); **delivery pipe** with a **delivery valve** (controls the flow).

**Working principle:**

1. **Priming:** before starting, the suction pipe, casing and impeller are filled completely with water so that no air is present (a centrifugal pump cannot pump air).
2. The impeller rotates at high speed; the water in the impeller is thrown **radially outwards** by centrifugal force, creating a **low pressure (partial vacuum) at the eye** (centre) of the impeller.
3. Atmospheric pressure on the sump water pushes more water **up the suction pipe** into the eye.
4. The water leaves the impeller with high velocity; the volute casing slows it down and converts the velocity into **pressure**, which forces the water up the delivery pipe to the required height.

**Power required:** **P = ρgQH/η**, where H is the total head (suction + delivery + losses) and η the pump efficiency.

:::fig Working of a centrifugal pump
type: flow
Sump and foot valve | water enters through the strainer | blue
Suction pipe | water pushed up by atmospheric pressure | cream
Rotating impeller | centrifugal action; low pressure at the eye | green
Volute casing | kinetic energy converted into pressure | pink
Delivery pipe | water raised to the tank | blue
:::

:::note Example 2 (pump power)
(a) A centrifugal pump delivers 50 litres/s against a total head of 20 m with an efficiency of 70%. Find the power required. (b) A house tank of 1000 litres is to be filled in 10 minutes to a height of 15 m. Find the water power and the motor power at 70% efficiency.
(a) P = ρgQH/η = 1000 × 9.81 × 0.05 × 20/0.7 = **14.01 kW**.
(b) Q = 1 m³/600 s; water power = 1000 × 9.81 × (1/600) × 15 = **245 W**; motor power = 245/0.7 ≈ **350 W** (a 0.5 HP pump is suitable).
:::

# 1.3 Vehicle Systems

A motor vehicle is built from several systems: the engine (or electric motor), transmission, **steering system**, **brake system**, suspension, wheels and tyres, electrical system and body.

## 1.3.1 Steering system

The **steering system** allows the driver to **change the direction of the vehicle** by turning the front wheels. It must be precise, easy to operate, stable (self-centring after a turn) and must transmit road feel without shocks.

**Parts:** **steering wheel** → **steering column (shaft)** → **steering gearbox** (converts rotary motion into linear motion and gives a mechanical advantage) → **linkages: tie rods** → **steering arms and stub axles (knuckles)** → front wheels.

- **Rack and pinion steering:** a **pinion** on the end of the steering column meshes with a **rack** (a toothed bar); turning the pinion moves the rack sideways, pushing and pulling the tie rods. Simple, light and precise: used in almost all modern cars.
- **Recirculating ball steering:** used in heavy vehicles and trucks.
- **Steering ratio:** the ratio of the steering-wheel angle to the road-wheel angle, typically 12:1 to 20:1. For example, 540° of steering-wheel rotation turning the wheels through 36° gives a ratio of 540/36 = **15:1**.
- **Ackermann principle:** during a turn, the inner wheel turns through a larger angle than the outer wheel so that both roll about a common centre without slipping.

## 1.3.2 Power steering: working principle

At low speeds and when parking, turning the wheels of a heavy vehicle needs a large effort. **Power steering** uses an external power source to **assist** the driver.

- **Hydraulic power steering (HPS):** an engine-driven **hydraulic pump** supplies pressurised oil. When the driver turns the steering wheel, a **rotary control valve** (sensing the torque in the steering shaft) directs high-pressure oil to one side of a **double-acting piston (power cylinder)** attached to the rack, which pushes the rack in the required direction. When the wheel is not being turned, the valve is in neutral and oil circulates back to the reservoir with no assistance.
- **Electric power steering (EPS):** a **torque sensor** on the steering column measures the driver's effort and direction; an **electronic control unit (ECU)** uses this, along with vehicle speed, to drive an **electric motor** that applies assisting torque to the column or the rack. EPS gives more assistance at low speed and less at high speed, saves fuel (no continuously running pump) and is used in most modern cars.

:::fig Electric power steering: working principle
type: flow
Driver turns the wheel | steering effort applied | grey
Torque sensor | measures effort and direction | blue
ECU | calculates assistance using torque and vehicle speed | cream
Electric motor | applies assisting torque to column or rack | green
Rack and pinion | front wheels turn with little driver effort | pink
:::

## 1.3.3 Brake system

The **brake system** **slows down or stops a moving vehicle** (and holds it stationary) by converting its kinetic energy into heat through **friction**.

- **Drum brake:** two curved **brake shoes** lined with friction material are pressed outwards against the inside of a rotating **drum** by a wheel cylinder (or cam). Cheaper; used on rear wheels of many cars and on two-wheelers.
- **Disc brake:** a **caliper** squeezes two **brake pads** against both faces of a rotating **disc (rotor)**. Better cooling, less fade, works well when wet; used on front wheels of cars and on motorcycles.
- **Hydraulic brake system** (Pascal's law): pressing the brake pedal pushes a piston in the **master cylinder**; the pressure is transmitted equally through **brake fluid** in the **brake lines** to the **wheel cylinders or caliper pistons**, which apply the shoes or pads. A **vacuum (brake) booster** reduces the pedal effort.
- **Other types:** **mechanical brakes** (hand/parking brake with cables), **air brakes** (buses and trucks, using compressed air), and **anti-lock braking system (ABS)**, which uses wheel-speed sensors and an ECU to prevent the wheels from locking during hard braking so that the driver can still steer. **Regenerative braking** in electric vehicles uses the motor as a generator to recover energy.

## 1.3.4 Gear system (gearbox)

The **gearbox (transmission)** provides **different speed ratios** between the engine and the wheels, because the engine gives useful power only over a limited speed range, while the vehicle needs **high torque at low speed** (starting, climbing) and **high speed at low torque** (cruising). It also provides **reverse** and **neutral**.

- **Clutch:** connects and disconnects the engine from the gearbox for smooth starting and gear changing.
- **Manual gearbox types:** **sliding mesh** (gears slide into mesh; old), **constant mesh** (gears always in mesh, engaged by dog clutches), **synchromesh** (synchronisers equalise speeds before engagement: smooth and quiet, used in modern cars).
- First gear gives the highest reduction (highest torque, lowest speed); top gear gives the lowest reduction. Automatic and CVT transmissions are studied in Module 2.

# 1.4 Flying Machines: Drones

## 1.4.1 Classification of flying machines

- **Lighter-than-air:** balloons and airships (lift from buoyancy).
- **Heavier-than-air:** **fixed-wing aircraft** (aeroplanes, gliders: lift from wings moving through the air), **rotary-wing aircraft** (helicopters and multirotor drones: lift from rotating blades), **flapping-wing** (ornithopters) and **hybrid VTOL** aircraft.

A **drone** (unmanned aerial vehicle, **UAV**) is an aircraft **without a pilot on board**, flown by remote control or autonomously by an on-board computer.

**Classification of drones:**

| Basis | Types |
|---|---|
| Structure | **Multirotor** (tricopter, **quadcopter**, hexacopter, octocopter), **fixed-wing** (long range and endurance), **single-rotor (helicopter)**, **hybrid fixed-wing VTOL** |
| Weight (Indian Drone Rules, 2021) | **Nano** (up to 250 g), **micro** (250 g to 2 kg), **small** (2 to 25 kg), **medium** (25 to 150 kg), **large** (above 150 kg) |
| Application | Photography and surveying, agriculture (spraying), delivery, surveillance and defence, disaster management, inspection of power lines and bridges, racing |

## 1.4.2 Basic parts of a drone

:::fig Basic parts of a quadcopter drone
type: cards
cols: 3
Frame | light, rigid body (carbon fibre or plastic) holding all parts | grey
Brushless DC motors | four BLDC motors, two clockwise and two anticlockwise | blue
Propellers | produce thrust; CW and CCW pairs | cream
Electronic speed controllers (ESC) | control the speed of each motor | green
Flight controller | the brain: IMU (gyroscope + accelerometer), barometer, compass; keeps the drone stable | pink
Battery (LiPo) | lithium-polymer battery; high energy for its weight | lav
GPS module | position hold, return-to-home, waypoint navigation | blue
Radio transmitter and receiver | pilot's commands to the drone; telemetry back | cream
Payload | camera and gimbal, sprayer tank, sensors or parcel | green
:::

## 1.4.3 Working principle of a quadcopter

- Each propeller pushes air downwards and produces an upward **thrust** (Newton's third law). The drone **hovers** when the total thrust equals its weight, **climbs** when the thrust is greater and **descends** when it is less (**throttle**: all four motors speed up or slow down together).
- **Two diagonally opposite propellers rotate clockwise and the other two anticlockwise**, so the reaction torques cancel and the drone does not spin.
- **Yaw (turning about the vertical axis):** speeding up the clockwise pair and slowing the anticlockwise pair (or vice versa) creates a net torque that turns the drone.
- **Pitch (forward/backward) and roll (sideways):** increasing the speed of the rear (or left) motors and reducing the front (or right) motors tilts the drone, so part of the thrust pushes it horizontally.
- The **flight controller** reads the IMU hundreds of times a second and continuously adjusts the motor speeds through the ESCs to keep the drone stable and to follow the pilot's or the autopilot's commands.

:::note Example 3 (thrust required)
A quadcopter has a total mass of 1.2 kg. For good control, the total maximum thrust should be at least twice the weight. Find the thrust needed from each motor.
Weight = 1.2 × 9.81 = 11.77 N; total thrust ≥ 2 × 11.77 = **23.54 N**; per motor ≥ 23.54/4 = **5.89 N** (about **600 g** of thrust each).
:::

# 1.5 Refrigeration and Air-Conditioning Principles

**Refrigeration** is the process of **removing heat from a space or substance and maintaining its temperature below that of the surroundings**. Since heat naturally flows from hot to cold, external work (or energy) is needed to pump heat from a cold space to the warmer surroundings: a refrigerator is a **heat pump** working in reverse (second law of thermodynamics).

**Unit of refrigeration:** the **tonne of refrigeration (TR)**, the rate of heat removal needed to freeze 1 ton of water at 0 °C in 24 hours: **1 TR ≈ 3.5 kW (211 kJ/min)**.

**Coefficient of performance (COP)** = refrigerating effect (heat removed)/work input. For an ideal (Carnot) refrigerator, COP = T_{L}/(T_{H} − T_{L}) (absolute temperatures). Real COPs are typically 2 to 4.

## 1.5.1 Vapour compression refrigeration cycle

Almost all refrigerators and air conditioners use the **vapour compression cycle** with a **refrigerant**, a fluid that evaporates at low temperature (R-134a, R-600a (isobutane), R-32, R-290; older R-12 and R-22 have been phased out because they damage the ozone layer).

:::fig Vapour compression refrigeration cycle
type: steps
cols: 4
Evaporator | low-pressure liquid refrigerant absorbs heat from the space and evaporates (cooling effect) | blue
Compressor | compresses the vapour to high pressure and temperature (needs work input) | pink
Condenser | hot vapour rejects heat to the surroundings and condenses into liquid | cream
Expansion valve | throttles the liquid to low pressure and low temperature; back to the evaporator | green
:::

1. **Compressor:** draws low-pressure, low-temperature refrigerant vapour from the evaporator and compresses it to a high pressure and temperature (driven by an electric motor: this is the work input).
2. **Condenser:** the hot, high-pressure vapour flows through tubes (the black coils at the back of a refrigerator, or the outdoor unit of an AC), rejects its heat to the surrounding air and **condenses** into a liquid.
3. **Expansion valve (or capillary tube):** the high-pressure liquid passes through a narrow restriction, its **pressure and temperature drop** sharply, and some of it flashes into vapour.
4. **Evaporator:** the cold, low-pressure liquid flows through the evaporator coils inside the cold space; it **absorbs heat** from the space (food, air) and **evaporates**. The vapour returns to the compressor, and the cycle repeats.

## 1.5.2 Air conditioning

**Air conditioning** is the **simultaneous control of temperature, humidity, air movement (distribution) and purity (cleanliness)** of the air in a space, for human comfort or for industrial processes.

- **Comfort conditions:** about **22 to 26 °C** dry-bulb temperature and **40 to 60% relative humidity**, with gentle air movement and fresh, filtered air.
- **Summer air conditioning:** cooling and **dehumidification** (moisture condenses on the cold evaporator coil and is drained). **Winter air conditioning:** heating and humidification.
- **Window AC:** all parts (compressor, condenser, evaporator, fans) in one unit fitted in a window or wall opening. **Split AC:** the **indoor unit** (evaporator, blower, filter) and the **outdoor unit** (compressor, condenser, fan) connected by refrigerant pipes: quieter and more flexible. **Inverter ACs** vary the compressor speed to match the load, saving energy. **Central AC** systems serve large buildings through ducts.
- **Applications:** homes, offices, hospitals (operation theatres), data centres, vehicles, textile and pharmaceutical industries, cold rooms.

:::note Example 4 (COP and AC power)
(a) A refrigerator removes 300 W of heat from its cabinet while its compressor uses 100 W. Find its COP. (b) Find the ideal COP of a refrigerator working between −10 °C and 35 °C. (c) A 1.5 TR split AC has a COP of 3.5. Find its cooling capacity and power input.
(a) COP = 300/100 = **3**.
(b) T_{L} = 263.15 K, T_{H} = 308.15 K; COP_{Carnot} = 263.15/(308.15 − 263.15) = **5.85** (real machines achieve much less).
(c) Cooling = 1.5 × 3.517 = **5.28 kW**; power input = 5.28/3.5 = **1.51 kW**.
:::

## 1.5.3 Practice problems (with answers)

:::panel
1. Find the jet velocity of a Pelton turbine under a head of 500 m (C_{v} = 0.98). Answer: 97.06 m/s.
2. Find the water power needed to lift 30 litres/s through 25 m. Answer: 7.36 kW.
3. A steering wheel turns 720° from lock to lock while the road wheels turn through 45°. Find the steering ratio. Answer: 16:1.
4. A drone of mass 2 kg needs a thrust-to-weight ratio of 2. Find the thrust per motor of a hexacopter. Answer: 6.54 N.
5. Find the power input of a 2 TR air conditioner with COP 3. Answer: 2.34 kW.
:::

# Quick Revision

:::panel
- Mechanical engineering: design, manufacture and maintenance of machines and energy systems; streams: thermal, design, manufacturing, fluids, automobile, aerospace, RAC, materials, industrial, mechatronics.
- Pelton turbine: impulse turbine for high heads; nozzle and spear, double-cup buckets with splitter; V = C_{v}√(2gH); bucket speed ≈ 0.46V; P = ηρgQH.
- Centrifugal pump: impeller + volute casing; priming needed; low pressure at the eye; kinetic energy converted to pressure; P = ρgQH/η.
- Steering: wheel → column → rack and pinion → tie rods → stub axles; ratio 12 to 20:1; Ackermann principle.
- Power steering: hydraulic (pump, rotary valve, power cylinder) or electric (torque sensor, ECU, motor).
- Brakes: drum (shoes) and disc (caliper and pads); hydraulic (master cylinder, Pascal's law); ABS, regenerative braking.
- Gearbox: different ratios for torque and speed; clutch; sliding mesh, constant mesh, synchromesh.
- Drones (UAVs): multirotor, fixed wing, single rotor, hybrid; nano to large classes; parts: frame, BLDC motors, propellers, ESCs, flight controller (IMU), LiPo battery, GPS, radio. Quadcopter: CW/CCW pairs; throttle, yaw, pitch, roll by motor-speed changes.
- Refrigeration: 1 TR ≈ 3.5 kW; COP = heat removed/work; vapour compression: compressor → condenser → expansion valve → evaporator.
- Air conditioning: control of temperature, humidity, air movement and purity; comfort 22 to 26 °C, 40 to 60% RH; window, split, inverter, central AC.
:::

# 1.6 Important Exam Questions

:::panel
1. Explain the various streams of mechanical engineering and their relevance.
2. Explain the role of mechanical engineers in solving real-life problems, with examples. Mention career opportunities.
3. With a neat sketch, explain the construction and working of a Pelton turbine.
4. With a neat sketch, explain the working of a centrifugal pump. Why is priming necessary?
5. Explain the parts of a steering system and the working of rack-and-pinion steering.
6. Explain the working principle of hydraulic and electric power steering.
7. Explain drum and disc brakes and the hydraulic brake system.
8. Why is a gearbox needed in a vehicle? Explain the types of gearboxes.
9. Classify flying machines and drones. Explain the basic parts of a drone and the working principle of a quadcopter.
10. Explain the vapour compression refrigeration cycle with a schematic diagram. Define TR and COP.
11. What is air conditioning? Explain comfort conditions and window and split air conditioners.
:::
