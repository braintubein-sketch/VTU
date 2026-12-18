---
code: 1BESC104C
subject: Introduction to Electronics and Communication Engineering
scheme: VTU 2025 Scheme
module: 4
title: Embedded Systems
syllabus: Embedded systems: definition, embedded systems vs general computing systems, classification of embedded systems, major application areas of embedded systems, purpose of an embedded system. Core of the embedded system: microprocessors, GPP vs ASIP, microcontrollers, microprocessor vs microcontroller, DSP, RISC vs CISC. Memory: ROM. Sensors, actuators, LED, 7-segment LED display. (Text: K. V. Shibu, Introduction to Embedded Systems, 2nd edition, McGraw Hill)
---

# 4.1 What is an Embedded System?

**Definition:** an **embedded system** is an **electronic or electro-mechanical system designed to perform a specific function**, and it is a **combination of both hardware and firmware (software)**. The software is **embedded** (stored permanently) in the hardware, usually in non-volatile memory, and the system is often part of a larger device.

Examples are everywhere: a washing machine controller, microwave oven, TV remote, digital camera, smartwatch, mobile phone, ATM, traffic-light controller, car engine control unit and airbag system, pacemaker, Wi-Fi router, printer, smart meter.

**Characteristics of embedded systems:**

- **Application specific:** designed for one dedicated task (or a few closely related tasks), not for general use.
- **Reactive and real-time:** they respond to events in the environment (inputs from sensors), often within strict time limits.
- **Operate in harsh environments:** heat, dust, vibration, moisture (cars, factories, outdoor equipment).
- **Distributed:** many small embedded systems may work together (a car has dozens of controllers).
- **Small size and low weight**, **low power** (often battery powered), **low cost** (made in millions).
- **High reliability:** they may run for years without being switched off or reset.

:::fig Elements of a typical embedded system
type: hub
lefttitle: Inputs
left: Sensors, Switches and keypads, Communication ports
center: Embedded system | processor core (microcontroller / microprocessor / DSP) + memory (firmware in ROM/Flash, data in RAM) + interfaces | blue
righttitle: Outputs
right: Actuators (motors, relays, valves), Displays (LED, 7-segment, LCD), Buzzers and communication
:::

# 4.2 Embedded Systems vs General Computing Systems

| General purpose computing system | Embedded system |
|---|---|
| Combination of general-purpose hardware and a general-purpose operating system for running many kinds of applications | Combination of special-purpose hardware and embedded firmware (with or without an OS) for a specific application |
| Contains a general-purpose operating system (Windows, Linux, macOS) | May or may not contain an operating system; often a real-time OS (RTOS) or bare-metal firmware |
| Applications can be installed and changed by the user | The firmware is fixed for the application and is not changed by the end user (except firmware updates) |
| Performance is the key factor | Application-specific requirements (performance, power, memory, cost) are the key factors |
| Response time is not critical | Response time is often critical (real-time) |
| Need not be deterministic in execution | Execution behaviour is deterministic in many systems (for example a flight controller) |
| Power consumption less important | Low power is very important (battery-operated) |
| Examples: desktop PC, laptop, server | Examples: washing machine controller, ECU, smartwatch, router |

# 4.3 Classification of Embedded Systems

Embedded systems can be classified on several bases.

**(a) Based on generation:**

| Generation | Processor | Features and examples |
|---|---|---|
| First | 8-bit microprocessors (8085, Z80) and 4-bit microcontrollers | Simple hardware, firmware in assembly; telephone keypads, stepper motor control |
| Second | 16-bit microprocessors and 8/16-bit microcontrollers | More instructions, more complex; data acquisition systems, SCADA |
| Third | 32-bit processors, DSPs, ASICs | Powerful, pipelining; robotics, media, industrial process control, networking |
| Fourth | Systems on chip (SoC), multicore processors, reconfigurable devices | Very high performance with real-time OS; smartphones, mobile internet devices |

**(b) Based on complexity and performance:**

- **Small-scale embedded systems:** simple applications, low performance; built around a low-cost **8- or 16-bit microcontroller**; may not contain an OS. Examples: an electronic toy, a remote control, a digital thermometer.
- **Medium-scale embedded systems:** slightly complex; built around a **16- or 32-bit microcontroller, RISC processor or DSP**; usually contain an embedded OS or RTOS. Examples: a router, a digital camera's control, industrial controllers.
- **Large-scale (complex) embedded systems:** highly complex, high performance; built around **32- or 64-bit RISC processors, SoCs, multicore processors** or programmable logic; contain a high-performance RTOS. Examples: smartphones, flight control systems, mission-critical medical equipment.

**(c) Based on deterministic behaviour (real-time systems):**

- **Hard real-time:** missing a deadline is **unacceptable** and may be catastrophic. Examples: airbag deployment, anti-lock braking, pacemaker, flight control.
- **Soft real-time:** deadlines are important but an occasional miss only degrades quality. Examples: video streaming, an ATM response, a set-top box.

**(d) Based on triggering:** **event-triggered** systems (activities start in response to events such as a key press or interrupt) and **time-triggered** systems (activities run at pre-defined, periodic times).

# 4.4 Major Application Areas of Embedded Systems

:::fig Major application areas of embedded systems
type: cards
cols: 4
Consumer electronics | cameras, TVs, set-top boxes, music players, game consoles | blue
Household appliances | washing machines, refrigerators, microwave ovens, air conditioners | cream
Home automation and security | smart lighting, intruder alarms, fire alarms, video door phones | green
Automotive | engine control unit, ABS, airbag, infotainment, parking sensors | pink
Telecommunication | mobile phones, base stations, network switches | lav
Computer peripherals and networking | printers, scanners, keyboards, routers, hubs, firewalls | grey
Healthcare | ECG and patient monitors, infusion pumps, pacemakers, glucometers | pink
Measurement and instrumentation | digital multimeters, oscilloscopes, data loggers, PLCs | blue
Banking and retail | ATMs, point-of-sale terminals, barcode readers, card readers | cream
Wearables and IoT | smartwatches, fitness bands, smart meters, connected sensors | green
Industrial and robotics | process controllers, robots, CNC machines, drives | lav
Aerospace and defence | flight controllers, navigation, missile guidance, drones | grey
:::

# 4.5 Purpose of an Embedded System

Each embedded system is designed for one or more of the following purposes:

1. **Data collection, storage and representation:** acquires data from the outside world through sensors, converts analog signals to digital, stores it and represents it (displays or records it). Example: a **digital camera** captures images and stores them; a data logger records temperature over time.
2. **Data communication:** transmits and receives data, by wire or wireless. Examples: **network hubs, routers, Bluetooth and Wi-Fi modules**, GPS tracking devices.
3. **Data (signal) processing:** processes the collected data to extract or improve information. Examples: **digital hearing aids** (filter and amplify speech), speech coders in mobile phones, audio and video codecs.
4. **Monitoring:** observes a quantity and reports it, without controlling it. Examples: **ECG machine**, digital multimeter, smoke and gas detectors.
5. **Control:** reads sensors and drives actuators to control a process according to a set condition (a closed-loop system). Examples: **air-conditioner temperature control**, cruise control in a car, washing-machine motor control.
6. **Application-specific user interface:** provides a dedicated interface for the user: buttons, switches, keypads, touch screens, LEDs and displays. Example: the keypad and display of a **mobile phone** or a microwave oven.

# 4.6 Core of the Embedded System

The **core** is the processing element that runs the firmware and controls everything. Cores fall into the following categories:

- **General-purpose and domain-specific processors:** microprocessors, microcontrollers and digital signal processors.
- **Application-specific integrated circuits (ASICs):** custom chips designed for one application (very fast and power-efficient in high volume).
- **Programmable logic devices (PLDs):** FPGAs and CPLDs, whose hardware logic can be configured by the user.
- **Commercial off-the-shelf (COTS) components:** ready-made modules (for example a Wi-Fi module) that save design time.

## 4.6.1 Microprocessors

A **microprocessor** is a **silicon chip representing a central processing unit (CPU)**: it contains the **arithmetic and logic unit (ALU)**, the **control unit** and **registers**, and executes instructions fetched from memory. On its own it cannot work: it needs **external memory (RAM and ROM), I/O ports, timers and other peripherals**, connected through its address, data and control buses. Examples: Intel 8085 (8-bit), Intel x86 family, Motorola 68000, ARM Cortex-A application processors (in smartphones).

## 4.6.2 General-purpose processor (GPP) vs application-specific instruction set processor (ASIP)

- A **general-purpose processor (GPP)** has a **general instruction set** designed to run a wide range of applications efficiently. It is mass-produced, so it is inexpensive for its performance, but it may not be optimal for any one application. Examples: Intel/AMD x86 processors in PCs, ARM Cortex-A processors.
- An **application-specific instruction set processor (ASIP)** has an **architecture and instruction set optimised for a particular domain**, with special hardware for the frequent operations of that domain. It is faster and more power-efficient for that domain. Examples: **microcontrollers** (instructions for bit-level I/O control), **digital signal processors** (multiply-accumulate for filtering), **network processors** (packet handling), graphics processors.

| GPP | ASIP |
|---|---|
| General instruction set for any application | Instruction set optimised for a specific domain |
| Flexible, easy to program | Higher performance and lower power in its domain |
| May waste resources on a given task | Special hardware (MAC units, bit-manipulation, peripherals) |
| Example: x86, ARM Cortex-A | Example: microcontroller, DSP, network processor |

## 4.6.3 Microcontrollers

A **microcontroller** is a **highly integrated chip that contains a CPU together with scratch-pad RAM, special- and general-purpose registers, on-chip ROM/Flash, timers, interrupt control, and dedicated I/O ports**, plus peripherals such as **ADC, serial ports (UART, SPI, I^{2}C), PWM** and watchdog timers. It is a complete small computer on one chip, designed for control applications, and is the most common core of embedded systems.

Examples: **Intel 8051** (8-bit, the classic), **Microchip PIC**, **Atmel/Microchip AVR** (the ATmega328 of the Arduino Uno), **ARM Cortex-M** (STM32, NXP), **Espressif ESP32** (with built-in Wi-Fi and Bluetooth), **TI MSP430** (ultra-low power).

## 4.6.4 Microprocessor vs microcontroller

| Microprocessor | Microcontroller |
|---|---|
| A CPU on a chip (ALU, control unit, registers) | A CPU + memory + I/O ports + timers + peripherals on one chip (a computer on a chip) |
| Needs external RAM, ROM, I/O and timers: larger, costlier system | Few external parts needed: compact, cheap system |
| General-purpose, high processing power and speed | Designed for dedicated control applications |
| Usually high power consumption | Low power; power-saving (sleep) modes |
| Few bit-manipulation instructions | Many bit-manipulation (I/O control) instructions |
| Used in PCs, laptops, servers, smartphones | Used in appliances, toys, cars, instruments, IoT devices |
| Examples: Intel 8085, x86, ARM Cortex-A | Examples: 8051, PIC, AVR, ARM Cortex-M, ESP32 |

## 4.6.5 Digital signal processors (DSP)

A **DSP** is a powerful **special-purpose 8/16/32-bit microprocessor designed to process digital signals in real time**: filtering, transforms (FFT), encoding and decoding, compression. It is typically **2 to 3 times faster** than a general-purpose processor for signal-processing tasks.

Features: hardware **multiply-accumulate (MAC)** units that perform a multiplication and addition in one cycle, **Harvard architecture** (separate program and data memories and buses), multiple data buses, fast addressing modes, zero-overhead loops, and sometimes floating-point units. A DSP system includes the program memory, data memory, computational engine and I/O.

**Applications:** audio and video signal processing (smart speakers, hearing aids, set-top boxes), telecommunication (modems, mobile base stations, echo cancellation), speech recognition, radar and sonar, image processing, motor control. Examples: Texas Instruments TMS320 family, Analog Devices SHARC and Blackfin.

## 4.6.6 RISC vs CISC processors

| RISC (reduced instruction set computing) | CISC (complex instruction set computing) |
|---|---|
| Small number of simple instructions | Large number of complex instructions |
| Most instructions execute in one clock cycle | Instructions take several clock cycles |
| Instruction pipelining is easy and efficient | Pipelining is harder |
| Large number of general-purpose registers | Fewer registers |
| Load/store architecture: only load and store instructions access memory; operations work on registers | Many instructions can operate directly on memory |
| Fixed-length instructions, simple decoding (hard-wired control) | Variable-length instructions, complex decoding (microprogrammed control) |
| Compiler does more work; programs are longer | Programs are shorter; hardware does more work |
| Often Harvard architecture | Often von Neumann architecture |
| Examples: ARM, AVR, PIC, RISC-V | Examples: Intel x86, 8051, Motorola 68000 |

**Harvard and von Neumann architectures:** in the **von Neumann** architecture, programs and data share one memory and one bus (simple, but instructions and data cannot be fetched together). In the **Harvard** architecture, program memory and data memory are **separate**, with separate buses, so an instruction and its data can be fetched **simultaneously**: faster, and common in microcontrollers and DSPs.

# 4.7 Memory: ROM

Embedded systems need **program storage memory**, which must be **non-volatile** (it keeps its contents without power) to hold the firmware, and **data memory (RAM)** for temporary variables and the stack. The program memory is a form of **ROM (read-only memory)**:

| Type | How it is programmed / erased | Features and use |
|---|---|---|
| **Masked ROM (MROM)** | Contents fixed by the chip manufacturer during fabrication (by a photo-mask) | Cheapest for very large volumes; cannot be changed; no correction possible after manufacture |
| **Programmable ROM (PROM / OTP)** | Programmed once by the user with a PROM programmer (fuses blown) | One-time programmable; used when the firmware is final and volumes are moderate |
| **Erasable PROM (EPROM)** | Programmed electrically; erased by exposing the chip to **ultraviolet light** through a quartz window (about 20 minutes) | Reusable during development; must be removed from the board to erase |
| **Electrically erasable PROM (EEPROM)** | Erased and reprogrammed **electrically, byte by byte**, in the circuit | Used to store configuration data and small user settings; limited write cycles |
| **Flash memory** | Electrically erased in **blocks (sectors)** and reprogrammed in-circuit | Most common program memory in modern microcontrollers; fast, dense, cheap; allows firmware updates |
| **NVRAM** | RAM with a battery back-up | Keeps data during power failures |

**RAM (data memory)** is volatile: **static RAM (SRAM)** (fast, no refresh; used inside microcontrollers) and **dynamic RAM (DRAM)** (dense, needs refreshing; used in large systems).

# 4.8 Sensors and Actuators

An embedded system interacts with the physical world through **sensors** (inputs) and **actuators** (outputs).

**Sensor:** a **transducer that converts energy from one form (a physical quantity) into an electrical signal** that the processor can read (often through an ADC).

| Physical quantity | Sensors |
|---|---|
| Temperature | Thermistor, thermocouple, LM35, DS18B20 |
| Light | Light-dependent resistor (LDR), photodiode, phototransistor |
| Motion and presence | PIR sensor, accelerometer, gyroscope, infrared and ultrasonic proximity sensors |
| Pressure, force | Strain gauge, piezoelectric sensor, barometric sensor |
| Humidity, gas, smoke | Humidity sensor (DHT11), gas sensor (MQ series), smoke detector |
| Sound | Microphone |

**Actuator:** a **transducer that converts an electrical signal into a physical action** (mechanical movement, heat, light or sound), driven by the processor's output, usually through a driver circuit.

Examples: **DC motors, stepper motors and servo motors** (movement), **relays** (switch high-power loads), **solenoids and valves**, **heaters**, **buzzers and speakers**, LEDs and displays.

:::fig Sensors, controller and actuators in an automatic room-temperature control
type: flow
Temperature sensor | LM35 gives 10 mV/°C | blue
ADC and microcontroller | compares with the set temperature | green
Driver (relay / transistor) | switches the high-power load | cream
Actuator | fan or heater on/off | pink
Display | shows temperature on 7-segment LEDs | lav
:::

# 4.9 LED and 7-Segment LED Display

## 4.9.1 Light emitting diode (LED)

An **LED** is a **p-n junction diode that emits light when forward biased**: electrons and holes recombine at the junction and release energy as light. The colour depends on the semiconductor material. LEDs are used as indicators, in displays and for lighting.

- **Forward voltage V_{F}:** about 1.8 to 2.2 V for red, yellow and green LEDs, about 3 to 3.3 V for blue and white LEDs. **Forward current I_{F}:** about 5 to 20 mA for indicator LEDs.
- An LED must always be driven through a **current-limiting resistor**: **R = (V_{CC} − V_{F})/I_{F}**.
- **Interfacing to a microcontroller:** the LED can be connected so that the port pin **sources** current (anode side to the pin, LED glows when the pin is high) or **sinks** current (cathode side to the pin, LED glows when the pin is low). Ports usually sink more current than they source.

:::note Example 1 (LED series resistor)
(a) A red LED (V_{F} = 2 V) is to be driven at 10 mA from a 5 V supply. Find the series resistor. (b) The same LED is driven at 5 mA from a 3.3 V microcontroller pin.
(a) R = (5 − 2)/0.010 = **300 Ω** (use the standard 330 Ω, giving about 9.1 mA).
(b) R = (3.3 − 2)/0.005 = **260 Ω** (use 270 Ω).
:::

## 4.9.2 7-segment LED display

A **7-segment display** shows the decimal digits 0 to 9 (and some letters) using **seven LED segments** named **a, b, c, d, e, f, g** arranged in a figure-of-eight, plus a decimal point (**dp**). Lighting the right combination of segments forms each digit.

:::fig 7-segment display: segment names (left) and digit 2 lit (right)
type: draw
size: 140 80
poly 25 64 45 64 45 68 25 68 thick fill=cream
poly 46 42 50 42 50 62 46 62 thick fill=cream
poly 46 16 50 16 50 36 46 36 thick fill=cream
poly 25 10 45 10 45 14 25 14 thick fill=cream
poly 20 16 24 16 24 36 20 36 thick fill=cream
poly 20 42 24 42 24 62 20 62 thick fill=cream
poly 25 37 45 37 45 41 25 41 thick fill=cream
circle 55 12 2 thick fill=cream
text 35 71 "a" center bold size=6.4
text 53 52 "b" bold size=6.4
text 53 26 "c" bold size=6.4
text 35 3 "d" center bold size=6.4
text 14 26 "e" bold size=6.4
text 14 52 "f" bold size=6.4
text 35 44 "g" center bold size=6.4
text 58 9 "dp" size=6
poly 95 64 115 64 115 68 95 68 thick fill=pink
poly 116 42 120 42 120 62 116 62 thick fill=pink
poly 116 16 120 16 120 36 116 36 thin fill=grey
poly 95 10 115 10 115 14 95 14 thick fill=pink
poly 90 16 94 16 94 36 90 36 thick fill=pink
poly 90 42 94 42 94 62 90 62 thin fill=grey
poly 95 37 115 37 115 41 95 41 thick fill=pink
text 105 75 "digit 2: a, b, g, e, d lit" center size=6
:::

**Types:**

- **Common cathode (CC):** the cathodes of all segments are joined to ground; a segment lights when its anode pin is driven **high (1)**.
- **Common anode (CA):** the anodes are joined to +V_{CC}; a segment lights when its cathode pin is driven **low (0)**.

Each segment needs its own current-limiting resistor. To show several digits with few port pins, displays are **multiplexed**: the segment lines are shared and the digits are switched on one at a time very quickly, so that persistence of vision makes all digits appear lit.

**Segment codes** (bit order dp g f e d c b a; for common anode, use the complement):

| Digit | Segments lit | Common cathode (hex) | Common anode (hex) |
|---|---|---|---|
| 0 | a b c d e f | 3F | C0 |
| 1 | b c | 06 | F9 |
| 2 | a b d e g | 5B | A4 |
| 3 | a b c d g | 4F | B0 |
| 4 | b c f g | 66 | 99 |
| 5 | a c d f g | 6D | 92 |
| 6 | a c d e f g | 7D | 82 |
| 7 | a b c | 07 | F8 |
| 8 | a b c d e f g | 7F | 80 |
| 9 | a b c d f g | 6F | 90 |

:::note Example 2 (segment code)
Find the code to display digit 3 on a common-cathode display connected with a to bit 0 and dp to bit 7.
Digit 3 needs segments a, b, c, d, g = bits 0, 1, 2, 3, 6: binary 0100 1111 = **4F (hex)**. For a common-anode display the code is the complement: 1011 0000 = **B0 (hex)**.
:::

## 4.9.3 Practice problems (with answers)

:::panel
1. Find the series resistor for a white LED (V_{F} = 3.2 V) at 15 mA from 5 V. Answer: 120 Ω.
2. Write the common-cathode code for digit 7. Answer: 07 (hex).
3. Write the common-anode code for digit 5. Answer: 92 (hex).
4. Which segments are lit for digit 4? Answer: b, c, f, g.
5. Classify a car airbag controller by deterministic behaviour. Answer: hard real-time.
:::

# Quick Revision

:::panel
- Embedded system: electronic/electro-mechanical system for a specific function; hardware + firmware; reactive, real-time, small, low power, reliable.
- vs general computing: dedicated firmware, often RTOS or no OS, response time and power critical, deterministic.
- Classification: generations (1st 8-bit to 4th SoC/multicore); small, medium, large scale; hard vs soft real-time; event- vs time-triggered.
- Purposes: data collection/storage/representation, communication, signal processing, monitoring, control, application-specific user interface.
- Core: microprocessor (CPU only, needs external memory and I/O), microcontroller (CPU + memory + I/O + timers + ADC on one chip), DSP (MAC, Harvard, real-time signal processing), ASIC, FPGA, COTS.
- GPP: general instruction set (x86). ASIP: domain-optimised (microcontroller, DSP, network processor).
- RISC: few simple one-cycle instructions, load/store, many registers, pipelining (ARM, AVR, PIC, RISC-V). CISC: many complex multi-cycle instructions (x86, 8051).
- ROM types: masked ROM, PROM (OTP), EPROM (UV erase), EEPROM (byte erase), Flash (block erase, most common), NVRAM.
- Sensors convert physical quantities to electrical signals; actuators convert electrical signals to action (motors, relays, valves).
- LED: forward-biased p-n junction emits light; R = (V_{CC} − V_{F})/I_{F}; source or sink drive.
- 7-segment: a to g + dp; common cathode (high lights) or common anode (low lights); codes 0 = 3F, 8 = 7F (CC); multiplexing.
:::

# 4.10 Important Exam Questions

:::panel
1. Define an embedded system. Explain its characteristics with examples.
2. Compare embedded systems and general computing systems.
3. Explain the classification of embedded systems.
4. Explain the major application areas of embedded systems.
5. Explain the purposes of an embedded system with an example of each.
6. Explain the core of an embedded system. What is a microprocessor?
7. Differentiate GPP and ASIP.
8. What is a microcontroller? Compare microprocessors and microcontrollers.
9. What is a DSP? Explain its features and applications.
10. Compare RISC and CISC processors. Explain Harvard and von Neumann architectures.
11. Explain the types of ROM used in embedded systems.
12. What are sensors and actuators? Give examples.
13. Explain how an LED is interfaced, and explain the 7-segment display with common anode and common cathode configurations.
:::
