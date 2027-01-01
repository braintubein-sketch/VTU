---
code: 1BESC104D
subject: Introduction to Mechanical Engineering
scheme: VTU 2025 Scheme
module: 5
title: Advances in Mechanical Engineering
syllabus: Advances in mechanical engineering. Automation technology: definition of automation, types of automation, basic elements of automation. Mechatronic systems: definition of mechatronics, elements of mechatronic systems, examples. Elementary sensors: working principle and applications of potentiometer, capacitive sensor and optical encoders. Integrated systems: need for integration of technologies, ADAS (advanced driver assistance systems). (Text: Wickert and Lewis, An Introduction to Mechanical Engineering; Ref: Groover, Automation, Production Systems and Computer-Integrated Manufacturing)
---

# 5.1 Introduction: Advances in Mechanical Engineering

Modern mechanical systems are no longer purely mechanical. A car, a washing machine, a CNC machine or a drone combines **mechanical parts with sensors, electronics, microcontrollers, software and communication**. This integration, often called **Industry 4.0** in manufacturing, has made machines **automatic, intelligent, connected, safer and more efficient**. This module introduces **automation**, **mechatronics**, simple **sensors** and **integrated systems** such as **ADAS** in vehicles.

# 5.2 Automation Technology

## 5.2.1 Definition of automation

**Automation** is the **technology by which a process or procedure is accomplished without human assistance**. It is implemented using a **program of instructions combined with a control system** that executes the instructions, with **power** to drive the process (M. P. Groover).

Examples: automatic washing machines, traffic-signal controllers, bottling and packaging lines, car-body welding robots, automatic teller machines, autopilots, CNC machines, automated storage and retrieval systems.

**Reasons for (advantages of) automation:**

- **Higher productivity** and production rate; machines can work 24 hours a day.
- **Better and consistent quality**; fewer errors and less scrap.
- **Lower labour cost** per unit and reduced effect of labour shortages.
- **Improved safety:** machines do dangerous, heavy, hot or repetitive jobs (welding, painting, forging, handling toxic materials).
- Shorter manufacturing lead times, better use of materials, and tasks that cannot be done manually (very high precision or speed).

**Disadvantages:** **high initial investment**; displacement of some workers (need for re-skilling); higher maintenance and skill requirements; less flexibility for some types (fixed automation); dependence on power and software reliability.

## 5.2.2 Types of automation

| Point | Fixed (hard) automation | Programmable automation | Flexible (soft) automation |
|---|---|---|---|
| Idea | Sequence of operations fixed by the equipment configuration | Sequence can be changed by a new program | Can produce a variety of products with virtually no time lost for changeover |
| Production volume | Very high (mass production) | Low to medium (batches) | Medium |
| Product variety | One product (or very little variety) | Different products in batches | Mix of different products continuously |
| Changeover | Very difficult and costly | Needs reprogramming and re-tooling: time lost between batches | Quick, automatic (no lost production time) |
| Initial investment | Very high (custom-engineered) | High (general-purpose equipment) | Very high (custom system) |
| Examples | Automobile engine transfer lines, bottling plants, automated assembly machines | CNC machine tools, industrial robots, PLC-controlled machines | Flexible manufacturing systems (FMS), robotic cells with automatic tool and part changing |

**Integrated automation (computer-integrated manufacturing, CIM)** goes further, linking design (CAD), planning, manufacturing (CAM), material handling and business functions through computers.

## 5.2.3 Basic elements of an automated system

:::fig Basic elements of an automated system
type: hub
lefttitle: Inputs
left: Power (mostly electrical), Program of instructions (work cycle)
center: Process | the operation performed on the product (machining, assembly, packaging) | blue
righttitle: Control
right: Control system executes the program, Feedback sensors measure the output, Actuators drive the process
:::

1. **Power to accomplish the process:** automated systems need power to drive the process and the controls, mostly **electrical** power (sometimes pneumatic or hydraulic), because it is easily converted to mechanical, thermal and other forms, is easily controlled, and can be stored (batteries).
2. **Program of instructions:** the steps (**work cycle**) to be performed: for example a CNC part program, a robot program, or the sequence of a washing machine (fill, wash, rinse, spin). The program defines the actions, their sequence and the process parameters.
3. **Control system:** executes the program and makes the process do what it should. It may be:
   - **Closed-loop (feedback) control:** the **output is measured by a sensor** and compared with the **desired value (set point)**; the **controller** acts through an **actuator** to correct any error. Accurate and adapts to disturbances (for example a CNC axis with an encoder, an air-conditioner thermostat, cruise control).
   - **Open-loop control:** no measurement of the output; the controller simply follows the program (for example a stepper-motor drive, a simple timer-based toaster). Cheaper but cannot correct errors.

:::fig Closed-loop (feedback) control system
type: flow
Set point (desired value) | compared with the measured output | grey
Controller | computes the correction from the error | blue
Actuator | motor, valve or heater drives the process | cream
Process | output variable (position, speed, temperature) | green
Feedback sensor | measures the output and sends it back | pink
:::

# 5.3 Mechatronic Systems

## 5.3.1 Definition of mechatronics

**Mechatronics** is the **synergistic integration of mechanical engineering, electronics, control engineering and computer (software) engineering** in the design of products and processes. The term was coined in 1969 by Tetsuro Mori of the Japanese company Yaskawa Electric, combining the words "mechanics" and "electronics".

A mechatronic product is designed as a **whole system** from the start, rather than adding electronics to a finished mechanical design. The result is **smarter, more flexible, more precise and often cheaper** products: many mechanical functions (cams, linkages, governors) are replaced by sensors, microcontrollers and software.

## 5.3.2 Elements of a mechatronic system

:::fig Elements of a mechatronic system
type: steps
cols: 3
Mechanical system | structure, mechanisms, moving parts and loads | grey
Sensors | measure the physical quantities (position, speed, force, temperature) | blue
Signal conditioning | amplify, filter and convert signals (ADC) | cream
Controller | microcontroller, PLC or computer running the control software | pink
Actuators | electric motors, solenoids, hydraulic and pneumatic cylinders produce motion | green
Output and interface | displays, indicators, communication with users and other systems | lav
:::

- **Sensors and transducers:** convert physical variables into electrical signals (potentiometers, encoders, strain gauges, thermocouples, proximity sensors, cameras).
- **Signal conditioning and interfacing:** amplifiers, filters, analogue-to-digital and digital-to-analogue converters, isolation and power electronics (motor drivers) between the controller and the real world.
- **Control and digital electronics:** the "brain": a **microcontroller**, PLC or embedded computer that reads the sensors, runs the control algorithm and commands the actuators.
- **Actuators:** produce the required action: DC, stepper and servo motors, solenoids, relays, hydraulic and pneumatic cylinders.
- **Mechanical system:** gears, belts, linkages, structures and the load being moved.
- **Software:** the program and control logic, often the most valuable part of the product.

## 5.3.3 Examples of mechatronic systems

| System | Sensors | Controller and actuators |
|---|---|---|
| **Automatic washing machine** | Water-level, temperature, door, drum-speed and load sensors | Microcontroller runs wash programs; drives the motor, valves, heater and pump |
| **Anti-lock braking system (ABS)** | Wheel-speed sensors | ECU modulates the brake pressure through solenoid valves |
| **Digital camera (autofocus, image stabilisation)** | Image sensor, gyroscope | Processor drives lens motors |
| **Industrial robot** | Joint encoders, force and vision sensors | Controller drives servo motors at each joint |
| **CNC machine and 3D printer** | Encoders, limit switches, temperature sensors | Controller drives axis motors, spindle and heaters |
| **Drone** | IMU (gyroscope, accelerometer), GPS, barometer | Flight controller drives the motors through ESCs |
| **Engine management system** | Oxygen, air-flow, throttle-position, temperature, knock sensors | ECU controls fuel injection and ignition timing |
| Others | Automatic doors, lifts, vending machines, ATMs, printers, autonomous vehicles | |

| Traditional mechanical design | Mechatronic design |
|---|---|
| Functions performed by mechanisms (cams, linkages, governors) | Functions performed by sensors, electronics and software |
| Bulky, many moving parts | Compact, fewer moving parts |
| Fixed behaviour; changes need redesign | Flexible: behaviour changed by software |
| Limited accuracy and no self-diagnosis | High precision, self-diagnosis, communication |

# 5.4 Elementary Sensors

A **sensor** is a device that **detects a physical quantity (displacement, position, speed, force, temperature, light, level) and converts it into a measurable signal**, usually electrical. A **transducer** is any device that converts energy from one form to another; many sensors are transducers. Sensors may be **contact** or **non-contact**, **analog** or **digital**, **active** (need no external power) or **passive** (need an excitation supply).

## 5.4.1 Potentiometer

**Working principle:** a **potentiometer** is a **resistive position (displacement) sensor**. It consists of a **resistive element** (wire-wound, carbon film or conductive plastic) and a **sliding contact (wiper)** that moves along it, attached to the object whose position is to be measured. A constant supply voltage V_{s} is applied across the whole element, and the wiper picks off a fraction of it: the potentiometer works as a **voltage divider**.

- **Linear potentiometer** (straight track): **V_{out} = V_{s} × (x/L)**, where x is the wiper displacement and L the full length.
- **Rotary potentiometer** (circular track): **V_{out} = V_{s} × (θ/θ_{max})**, where θ is the shaft angle and θ_{max} the full rotation (typically 270° to 300° for single-turn, or multi-turn).
- The output is directly proportional to position, so it is an **absolute** position sensor (the position is known immediately at switch-on).

**Applications:** **throttle-position sensor** in vehicles, fuel-level gauge (with a float arm), joint-angle sensing in robots and servo motors, joysticks, volume and tuning controls, linear displacement measurement in machines and test rigs.

**Advantages:** simple, cheap, easy to use, large output signal (no amplifier needed), absolute position. **Disadvantages:** **wear** of the track and wiper (limited life), friction and contact noise, limited resolution (especially wire-wound), loading error if the measuring circuit draws current, not suitable for very fast or very small movements.

:::note Example 1 (potentiometer output)
(a) A 300° rotary potentiometer is supplied with 5 V. Find the output when the shaft has turned 90°. (b) A 100 mm linear potentiometer on 5 V gives 3.2 V. Find the displacement.
(a) V_{out} = 5 × 90/300 = **1.5 V**. (b) x = (3.2/5) × 100 = **64 mm**.
:::

## 5.4.2 Capacitive sensor

**Working principle:** a **parallel-plate capacitor** has a capacitance

**C = ε_{0}ε_{r}A/d**

where A is the plate overlap area, d the gap between the plates, ε_{0} = 8.854 × 10^{−12} F/m and ε_{r} the relative permittivity of the material between them. A **capacitive sensor** detects a physical quantity by the **change of capacitance** it produces, by changing:

- the **gap d** (displacement, pressure acting on a diaphragm, vibration);
- the **overlap area A** (rotary or linear displacement);
- the **dielectric ε_{r}** (liquid level, presence of an object, humidity, material thickness).

The change in C is measured by an AC bridge, an oscillator (whose frequency changes) or a charge amplifier. **Capacitive proximity sensors** create an electric field in front of their face; when any object (metal or non-metal, such as plastic, wood, water, a human finger) comes near, the capacitance changes and the sensor switches.

**Applications:** **touch screens** and touch buttons (smartphones, appliances), **proximity sensors** for detecting objects on conveyors (including non-metals), **liquid level** sensing in tanks, **humidity sensors**, pressure sensors and microphones (diaphragm type), **MEMS accelerometers** in phones and airbags, precision displacement and thickness measurement.

**Advantages:** **non-contact**, very **high sensitivity** and resolution, low power, no wear, can detect non-metallic materials, simple construction. **Disadvantages:** sensitive to **humidity, temperature, dust and stray capacitance** (needs shielding), output is non-linear with gap (C ∝ 1/d), short sensing range, needs more complex electronics.

:::note Example 2 (capacitive sensor)
A capacitive displacement sensor has plates of area 1 cm² separated by 0.1 mm of air. Find the capacitance, and its value when the gap increases to 0.2 mm.
C = (8.854 × 10^{−12} × 1 × 10^{−4})/(0.1 × 10^{−3}) = **8.854 pF**. With d = 0.2 mm, C = **4.427 pF**: doubling the gap halves the capacitance (C ∝ 1/d).
:::

## 5.4.3 Optical encoders

An **optical encoder** converts **angular (rotary) or linear position into digital pulses or codes** using light. It consists of a **light source (LED)**, a **code disc** (glass or metal) with a pattern of **transparent and opaque segments (slots)** mounted on the rotating shaft, a fixed **mask (grating)** and **photodetectors** (phototransistors) on the other side, plus signal-conditioning electronics. As the disc rotates, the light beam is alternately passed and interrupted, and the photodetector produces a train of **square pulses**.

:::fig Incremental optical encoder: slotted disc (left) and quadrature outputs A and B (right)
type: draw
size: 175 76
circle 45 38 25 thick fill=blue
circle 45 38 18 thin fill=cream
circle 45 38 4 thick fill=grey
line 63.0 38.0 70.0 38.0 thin
line 62.4 42.7 69.1 44.5 thin
line 60.6 47.0 66.7 50.5 thin
line 57.7 50.7 62.7 55.7 thin
line 54.0 53.6 57.5 59.7 thin
line 49.7 55.4 51.5 62.1 thin
line 45.0 56.0 45.0 63.0 thin
line 40.3 55.4 38.5 62.1 thin
line 36.0 53.6 32.5 59.7 thin
line 32.3 50.7 27.3 55.7 thin
line 29.4 47.0 23.3 50.5 thin
line 27.6 42.7 20.9 44.5 thin
line 27.0 38.0 20.0 38.0 thin
line 27.6 33.3 20.9 31.5 thin
line 29.4 29.0 23.3 25.5 thin
line 32.3 25.3 27.3 20.3 thin
line 36.0 22.4 32.5 16.3 thin
line 40.3 20.6 38.5 13.9 thin
line 45.0 20.0 45.0 13.0 thin
line 49.7 20.6 51.5 13.9 thin
line 54.0 22.4 57.5 16.3 thin
line 57.7 25.3 62.7 20.3 thin
line 60.6 29.0 66.7 25.5 thin
line 62.4 33.3 69.1 31.5 thin
poly 64 34 76 34 76 42 64 42 thick fill=pink
text 45 6 "slotted code disc on the shaft" center size=6
text 70 46 "LED / sensor" center size=5.6
pline 90 56 98 56 98 48 106 48 106 56 114 56 114 48 122 48 122 56 130 56 130 48 138 48 138 56 146 56 146 48 154 48 154 56 162 56 162 48 170 48 red
pline 90 28 94 28 94 36 102 36 102 28 110 28 110 36 118 36 118 28 126 28 126 36 134 36 134 28 142 28 142 36 150 36 150 28 158 28 158 36 166 36 166 28 170 28 blue
text 90 60 "Channel A" size=6
text 90 40 "Channel B (90° phase shift)" size=6
text 130 18 "count pulses for position; A leads or lags B for direction" center size=5.6
:::

**(a) Incremental encoder:** the disc has a single track of equally spaced slots and produces a **pulse for each slot** that passes. Counting pulses gives the **change in position**; the pulse rate gives the **speed**. Two outputs, **A and B**, are produced by detectors placed **90° (a quarter of a slot pitch) apart** (**quadrature**): whether A leads or lags B tells the **direction of rotation**, and counting all edges of A and B gives **4 counts per slot**. A third **index (Z) pulse** occurs once per revolution as a reference. Position is lost if power fails (a reference "home" position is needed at start-up).

Resolution = 360°/(pulses per revolution × 4) with quadrature counting.

**(b) Absolute encoder:** the disc has **several concentric tracks** (one per bit), usually in **Gray code** (only one bit changes between adjacent positions, avoiding reading errors), read by a row of photodetectors. **Each shaft position has a unique digital code**, so the exact position is known immediately at switch-on, even after a power failure. An n-track encoder gives 2^{n} positions: resolution = 360°/2^{n}.

**Applications:** position and speed feedback in **CNC machine tools** and **robots**, **servo motors**, printers and plotters, elevators, camera lenses, antennas and telescopes, steering-angle sensors, linear scales in measuring machines.

**Advantages:** **digital output** (direct to microcontrollers, noise-immune), **high resolution and accuracy**, non-contact (no wear between disc and sensor), suitable for high speeds. **Disadvantages:** costlier than potentiometers; sensitive to dust, oil, condensation and shock (needs sealing); incremental type loses position on power failure; absolute type is more complex and costly.

:::note Example 3 (encoder resolution)
(a) An incremental encoder has 500 slots (pulses per revolution) and quadrature (×4) counting. Find its resolution and the angle turned when the counter reads 750. (b) Find the resolution of a 12-bit absolute encoder.
(a) Counts per revolution = 500 × 4 = 2000; resolution = 360/2000 = **0.18°**; angle = 750 × 0.18 = **135°**.
(b) 2^{12} = 4096 positions; resolution = 360/4096 = **0.088°**.
:::

| Sensor | Measures | Output | Contact | Typical use |
|---|---|---|---|---|
| Potentiometer | Linear or angular position | Analog voltage | Yes (wiper) | Throttle position, fuel level, joysticks |
| Capacitive sensor | Displacement, proximity, level, touch | Change in capacitance | No | Touch screens, proximity switches, level sensing |
| Optical encoder | Angular/linear position and speed | Digital pulses or code | No | CNC machines, robots, servo motors |

# 5.5 Integrated Systems

## 5.5.1 Need for integration of technologies

Modern products integrate **mechanical, electrical, electronic, software, communication and data technologies** into one system. This integration is needed because:

- **Better performance and precision:** closed-loop electronic control gives accuracy and speed impossible with mechanisms alone.
- **Efficiency and lower emissions:** engine management, hybrid drives and smart HVAC save energy.
- **Safety:** systems can sense dangers and react faster than humans (ABS, airbags, ADAS).
- **Comfort and convenience:** automatic climate control, power steering, smart appliances.
- **Flexibility:** behaviour changed by software updates, even over the air.
- **Compactness and lower cost:** fewer mechanical parts, mass-produced electronics.
- **Connectivity (IoT):** remote monitoring, diagnostics and data-driven maintenance.
- **Reliability and self-diagnosis:** faults are detected and reported automatically.

A modern car is a good example: it contains **dozens of electronic control units (ECUs)** connected by networks such as CAN, controlling the engine, transmission, brakes, steering, airbags, lights, infotainment and driver-assistance functions.

## 5.5.2 Advanced driver assistance systems (ADAS)

**ADAS** are **electronic systems in a vehicle that use sensors, processors and actuators to monitor the surroundings and assist the driver in driving and parking**, to **increase safety and comfort**. Most road accidents are caused by human error; ADAS warn the driver or act automatically to avoid or reduce collisions.

:::fig Structure of an ADAS: sense, decide, act
type: flow
Sensors | cameras, radar, LiDAR, ultrasonic sensors, GPS and maps | blue
Sensor fusion and processing | ECU combines data, detects vehicles, lanes, pedestrians, signs (AI and image processing) | cream
Decision | assess risk: warn, assist or intervene | pink
Actuators | brakes, steering, throttle | green
Driver interface | visual, audible and haptic warnings (seat or steering vibration) | lav
:::

**ADAS sensors:** **cameras** (lane markings, traffic signs, pedestrians), **radar** (distance and relative speed of vehicles, works in rain and fog; long-range for cruise control, short-range for blind spots), **LiDAR** (laser scanning for a precise 3D map), **ultrasonic sensors** (short-distance parking), GPS and digital maps.

**Common ADAS features:**

| Feature | What it does |
|---|---|
| **Adaptive cruise control (ACC)** | Keeps a set speed and automatically maintains a safe distance from the vehicle ahead |
| **Forward collision warning and automatic emergency braking (AEB)** | Warns of an imminent collision and applies the brakes if the driver does not react |
| **Lane departure warning and lane keeping assist** | Warns when the car drifts out of its lane and gently steers it back |
| **Blind spot detection** | Warns of vehicles in the blind spots when changing lanes |
| **Parking assistance and 360° camera** | Ultrasonic sensors and cameras help parking; some systems park automatically |
| **Traffic sign recognition** | Reads speed limits and signs and displays them |
| **Driver drowsiness and attention monitoring** | Detects fatigue or distraction and alerts the driver |
| **Adaptive headlights and high-beam assist** | Turn headlights with the steering and dip high beams for oncoming traffic |
| **Rear cross-traffic alert, hill-start assist** | Help while reversing and starting on slopes |

**Levels of driving automation (SAE):** **Level 0** (no automation, warnings only), **Level 1** (driver assistance: steering *or* speed, for example ACC), **Level 2** (partial automation: steering *and* speed, driver supervises: most current ADAS cars), **Level 3** (conditional automation: car drives in some conditions, driver must take over when asked), **Level 4** (high automation in defined areas), **Level 5** (full automation everywhere).

**Advantages of ADAS:** fewer accidents and injuries (faster reaction than humans), reduced driver fatigue, smoother traffic and better fuel economy (ACC), easier parking. **Limitations:** higher vehicle cost; sensors affected by bad weather, dirt or poor road markings (especially on many Indian roads); false alarms; risk of drivers becoming over-reliant; costly repairs and calibration after accidents.

:::note Example 4 (why automatic emergency braking helps)
A car travels at 72 km/h (20 m/s) towards a stopped vehicle 40 m ahead. The maximum braking deceleration is 8 m/s². Compare a human driver (reaction time 1.5 s) with AEB (reaction time 0.2 s).
Braking distance = v^{2}/(2a) = 20^{2}/(2 × 8) = 25 m.
Human: reaction distance = 20 × 1.5 = 30 m; total = 30 + 25 = **55 m** > 40 m: **collision**.
AEB: reaction distance = 20 × 0.2 = 4 m; total = 4 + 25 = **29 m** < 40 m: **the car stops 11 m short**.
:::

## 5.5.3 Practice problems (with answers)

:::panel
1. A 270° rotary potentiometer on 10 V gives 6 V. Find the shaft angle. Answer: 162°.
2. Find the capacitance of plates of area 4 cm² separated by 0.5 mm of air. Answer: 7.08 pF.
3. An incremental encoder has 1000 slots with quadrature counting. Find the resolution. Answer: 0.09°.
4. How many positions does an 8-bit absolute encoder have, and what is its resolution? Answer: 256; 1.41°.
5. Classify a CNC machine and an automobile engine transfer line by type of automation. Answer: programmable; fixed.
:::

# Quick Revision

:::panel
- Automation: process accomplished without human assistance by a program of instructions + control system + power.
- Types: fixed (mass production, inflexible: transfer lines), programmable (batches, reprogrammable: CNC, robots), flexible (variety with no changeover loss: FMS).
- Elements: power, program (work cycle), control system (closed loop with feedback sensor and actuator; or open loop).
- Mechatronics: synergistic integration of mechanical, electronics, control and computer engineering (Mori, Yaskawa, 1969). Elements: mechanical system, sensors, signal conditioning, controller, actuators, interface, software.
- Examples: washing machine, ABS, robots, CNC machines, cameras, drones, engine management.
- Potentiometer: voltage divider with wiper; V_{out} = V_{s}x/L or V_{s}θ/θ_{max}; cheap, absolute; wears.
- Capacitive sensor: C = ε_{0}ε_{r}A/d; changes in d, A or ε_{r}; non-contact, sensitive; touch screens, proximity, level.
- Optical encoder: LED + slotted disc + photodetector; incremental (pulses, A/B quadrature for direction, index Z; resolution 360/(4 × PPR)) and absolute (Gray-code tracks, 360/2^{n}).
- Integration of technologies: performance, efficiency, safety, comfort, flexibility, compactness, connectivity, diagnostics.
- ADAS: sensors (camera, radar, LiDAR, ultrasonic) → fusion and decision (ECU) → actuators and warnings; ACC, AEB, lane keeping, blind spot, parking, sign recognition, drowsiness alert; SAE levels 0 to 5.
:::

# 5.6 Important Exam Questions

:::panel
1. Define automation. State its advantages and disadvantages.
2. Explain the types of automation and compare them.
3. Explain the basic elements of an automated system with a block diagram. Distinguish open-loop and closed-loop control.
4. Define mechatronics. Explain the elements of a mechatronic system with a block diagram and give examples.
5. Explain the working principle and applications of a potentiometer as a position sensor.
6. Explain the working principle and applications of capacitive sensors.
7. Explain incremental and absolute optical encoders with sketches. Give their applications.
8. Explain the need for integration of technologies in modern engineering systems.
9. What is ADAS? Explain its sensors and features. State its advantages and limitations.
10. Numerical: potentiometer output, capacitance, encoder resolution, stopping distance with and without AEB.
:::
