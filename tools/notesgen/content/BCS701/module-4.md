---
code: BCS701
subject: Internet of Things
scheme: VTU 2022 Scheme
module: 4
title: IoT Physical Devices and Endpoints; Case Studies
syllabus: IoT Physical Devices and End points: What is an IoT device, Raspberry Pi, About the board, Linux on Raspberry Pi, Raspberry Pi interfaces, Programming Raspberry Pi with Python. Case studies illustrating IoT design: Home automation, Cities, Agriculture. (Textbook: Arshdeep Bahga and Vijay Madisetti, Internet of Things: A Hands-On Approach: Ch. 7.1-7.6, 9.2, 9.3, 9.5)
---

# 4.1 What is an IoT Device

A "thing" in the Internet of Things can be any object that has a **unique identifier** and that can **send and receive data** (including user data) over a network: a smartphone, a smart TV, a computer, a refrigerator, a car, and so on. IoT devices are connected to the Internet and send information about themselves or their surroundings (information sensed by the connected sensors) over a network (to other devices or servers), or allow actuation upon the physical entities and environment around them remotely.

**Examples of IoT devices:** a home-automation device that lets users remotely control the lights, a smart door lock, a wearable fitness band, a soil-moisture node in a farm, a parking-slot sensor, an industrial machine that reports its vibration and temperature.

## 4.1.1 Basic building blocks of an IoT device

An IoT device can consist of a number of modules based on functional attributes:

:::fig Basic building blocks of an IoT device
type: cards
cols: 4
Sensing | sensors on-board or attached; temperature, light, motion, moisture | blue
Actuation | relays, motors, valves, displays act on the environment | pink
Communication | wired / wireless; send data to other devices or the cloud | green
Analysis and processing | make sense of the data; local decisions | cream
:::

- **Sensing:** sensors can be either on-board the IoT device or attached to it. IoT devices can collect various types of information from the on-board or attached sensors, such as temperature, humidity, light intensity, motion and soil moisture.
- **Actuation:** IoT devices can have various types of actuators attached that allow taking actions upon the physical entities in the vicinity of the device. For example, a relay switch connected to an IoT device can turn an appliance on or off based on the commands sent to the device.
- **Communication:** communication modules are responsible for sending the collected data to other devices or cloud-based servers or storage, and for receiving data from them.
- **Analysis and processing:** analysis and processing modules are responsible for making sense of the collected data (for example averaging, thresholding, filtering) and taking local decisions.

## 4.1.2 Exemplary device: Raspberry Pi

The **Raspberry Pi** is a **low-cost, credit-card-sized single-board computer**. It performs almost all the functions of a normal desktop computer: spreadsheets, word processing, Internet browsing, programming and games. Raspberry Pi also has **GPIO (general-purpose input/output) pins** that make it easy to connect sensors and actuators, which is why it is widely used as an IoT device. It runs a full **Linux** operating system and supports **Python** as the main programming language, so all the Python topics from Module 3 apply directly.

# 4.2 About the Board

The textbook describes the **Raspberry Pi Model B**. Its main components are:

:::fig Main components on a Raspberry Pi board
type: cards
cols: 4
Processor and RAM | Broadcom SoC (ARM CPU + GPU); SDRAM | blue
USB ports | keyboard, mouse, Wi-Fi dongle | cream
Ethernet port | wired network (10/100 Mb/s) | green
HDMI output | digital video + audio | pink
Composite video | RCA jack (analogue TV) | lav
Audio output | 3.5 mm jack | grey
GPIO pins | sensors, actuators; UART, SPI, I2C | green
DSI / CSI | LCD display / camera module | blue
Status LEDs | ACT, PWR, FDX, LNK, 100 | cream
SD card slot | boots the OS from SD card | pink
Power input | 5 V micro-USB | lav
:::

- **Processor and RAM:** Raspberry Pi is based on an **ARM processor**. The latest version of Raspberry Pi at the time of the textbook (Model B, Revision 2) comes with a **700 MHz low-power ARM1176JZ-F processor** and **512 MB SDRAM**, on a Broadcom BCM2835 system-on-chip that also contains the VideoCore IV GPU.
- **USB ports:** Raspberry Pi Model B comes with **two USB 2.0 ports**. The USB ports on the Raspberry Pi can provide a current of up to 100 mA. For connecting devices that draw more current (such as Wi-Fi adapters or external hard disks), a **powered USB hub** is required.
- **Ethernet port:** a standard RJ45 **Ethernet port** to connect a network cable (10/100 Mb/s). A USB Wi-Fi adapter can be used for wireless connectivity.
- **HDMI output:** the HDMI port provides both **video and audio output**. A monitor or TV can be connected to it, or an HDMI-to-DVI adapter can be used for DVI monitors.
- **Composite video output:** an **RCA jack** for composite video, for connecting older televisions (PAL and NTSC).
- **Audio output:** a **3.5 mm audio jack** for audio output (speakers or headphones).
- **GPIO pins:** Model B has a **26-pin header** with GPIO pins (newer boards have 40 pins). These can be configured as digital inputs or outputs, and some pins support the **UART, I2C and SPI** interfaces. Note: Raspberry Pi GPIO pins work at **3.3 V** and have **no analogue inputs** (no ADC).
- **Display Serial Interface (DSI):** used to connect an **LCD panel** to the Raspberry Pi.
- **Camera Serial Interface (CSI):** used to connect the **Raspberry Pi camera module**.
- **Status LEDs:** five status LEDs, described in the table below.
- **SD card slot:** Raspberry Pi has **no built-in storage**. The operating system is installed on an SD card, from which the board boots.
- **Power input:** a **micro-USB connector** for the 5 V power supply.

| Status LED | Colour | Meaning |
|---|---|---|
| ACT | Green | Lights when the SD card is accessed |
| PWR | Red | 3.3 V power is present |
| FDX | Green | Full-duplex LAN connected |
| LNK | Green | Link / network activity |
| 100 | Yellow | 100 Mbit LAN connected |

Raspberry Pi boards have improved a lot since the textbook. For reference, a current board compares with the textbook board as follows:

| Feature | Model B (textbook) | Raspberry Pi 4 Model B (later board) |
|---|---|---|
| Processor | BCM2835, single-core ARM1176 at 700 MHz | BCM2711, quad-core Cortex-A72 (64-bit) at 1.5 GHz |
| RAM | 512 MB SDRAM | 1, 2, 4 or 8 GB LPDDR4 |
| Networking | 10/100 Ethernet | Gigabit Ethernet, dual-band Wi-Fi, Bluetooth 5.0 |
| USB | 2 × USB 2.0 | 2 × USB 3.0 + 2 × USB 2.0 |
| Video | HDMI + composite (RCA) | 2 × micro-HDMI (up to 4K) |
| GPIO header | 26 pins | 40 pins |
| Storage | SD card | microSD card |
| Power | 5 V micro-USB | 5 V USB-C |

# 4.3 Linux on Raspberry Pi

Raspberry Pi supports various flavours of Linux. The textbook lists the following:

| Operating system | Description |
|---|---|
| Raspbian | Linux based on Debian, optimised for Raspberry Pi; the recommended OS (now called Raspberry Pi OS) |
| Arch | An Arch Linux port for ARM devices |
| Pidora | Fedora Linux optimised for Raspberry Pi |
| RaspBMC | An XBMC media-centre distribution for Raspberry Pi |
| OpenELEC | A fast and user-friendly XBMC media-centre distribution |
| RISC OS | A very fast and compact operating system (not Linux) |

The OS image is written to an SD card from a PC (using a tool such as the Raspberry Pi Imager). On the first boot, the **raspi-config** tool is used to configure the Pi: expand the file system to use the full SD card, change the password, set the locale and time zone, enable the camera, and enable interfaces such as **SSH, SPI, I2C and serial**. The desktop environment can be started with `startx`, or the Pi can be used "headless" over SSH.

Some commonly used Linux commands on Raspberry Pi:

```
sudo raspi-config                     # configuration tool
sudo apt-get update                   # refresh package lists
sudo apt-get install python3-rpi.gpio # install a package
ls, cd, pwd, mkdir, cp, mv, rm        # file and folder commands
ifconfig  (or: ip addr)               # network interfaces and IP address
sudo reboot / sudo shutdown -h now    # restart / power off safely
```

# 4.4 Raspberry Pi Interfaces

Raspberry Pi has **serial, SPI and I2C** interfaces for data transfer, all available on the GPIO header.

:::fig Raspberry Pi interfaces on the GPIO header
type: cards
cols: 3
Serial (UART) | Rx and Tx pins; asynchronous; GPIO14 = TXD, GPIO15 = RXD | blue
SPI | MOSI, MISO, SCK, CE0, CE1; synchronous, full duplex, master-slave | cream
I2C | SDA (data), SCL (clock); two-wire bus; 7-bit device addresses | green
:::

## 4.4.1 Serial

The serial interface on Raspberry Pi has **receive (Rx) and transmit (Tx)** pins for communication with serial peripherals. It is an asynchronous interface (UART): there is no shared clock, and both sides must use the same **baud rate**. It is used to talk to GPS modules, GSM modems, Arduino boards and for a serial console.

## 4.4.2 SPI

**Serial Peripheral Interface (SPI)** is a **synchronous serial data protocol** used for communicating with one or more peripheral devices. In an SPI connection there is **one master device and one or more peripheral (slave) devices**. There are five pins on Raspberry Pi for the SPI interface:

- **MISO (Master In Slave Out):** master line for receiving data from the peripherals.
- **MOSI (Master Out Slave In):** master line for sending data to the peripherals.
- **SCK (Serial Clock):** clock generated by the master to synchronise the data transmission.
- **CE0 (Chip Enable 0):** to enable or disable the first device.
- **CE1 (Chip Enable 1):** to enable or disable the second device.

SPI is **full duplex** and fast, so it is used for ADC chips (such as the MCP3008, which gives the Pi analogue inputs), displays and SD cards.

## 4.4.3 I2C

The **I2C** interface pins on Raspberry Pi allow connecting hardware modules. I2C is a **synchronous, two-wire** bus: **SDA** (serial data line) and **SCL** (serial clock line). Many devices can share the same two wires; each device has a unique **address** (usually 7-bit), and the master selects a device by its address. I2C is slower than SPI but needs fewer wires. Typical I2C devices: BMP180 pressure sensor, real-time clock, OLED displays, port expanders.

| Feature | Serial (UART) | SPI | I2C |
|---|---|---|---|
| Wires | 2 (Tx, Rx) + ground | 4 + one chip-enable per device | 2 (SDA, SCL) |
| Clock | None (asynchronous, agreed baud rate) | Shared clock (SCK) | Shared clock (SCL) |
| Devices | Point to point (one device) | One master, several slaves (CE0, CE1) | Many devices on one bus (by address) |
| Duplex | Full duplex | Full duplex | Half duplex |
| Speed | Low to medium | High (several MHz) | Medium (100 kHz to 400 kHz typical) |
| Typical use | GPS, GSM modem, Arduino, console | ADC (MCP3008), displays, SD cards | Sensors (BMP180), RTC, OLED |

# 4.5 Programming Raspberry Pi with Python

The **RPi.GPIO** Python module is used to control the GPIO pins. The basic steps are: import the module, choose a pin numbering mode (`GPIO.BCM` for Broadcom GPIO numbers or `GPIO.BOARD` for physical pin numbers), set each pin up as input or output, then read or write the pins. At the end, `GPIO.cleanup()` resets the pins.

| Function | Purpose |
|---|---|
| GPIO.setmode(GPIO.BCM) | Use Broadcom (GPIO) pin numbers; GPIO.BOARD uses physical pin numbers |
| GPIO.setup(pin, GPIO.OUT) | Make a pin an output (for LEDs, relays) |
| GPIO.setup(pin, GPIO.IN, pull_up_down=GPIO.PUD_DOWN) | Make a pin an input with an internal pull-down resistor |
| GPIO.output(pin, True / False) | Drive an output pin high (3.3 V) or low (0 V) |
| GPIO.input(pin) | Read an input pin (True = high, False = low) |
| GPIO.cleanup() | Release the pins used by the program |

## 4.5.1 Controlling an LED with Raspberry Pi

An LED is connected to GPIO pin 18 through a current-limiting resistor (about 330 Ω), with the other end to ground. The program blinks the LED every second.

:::fig Circuit: LED on a GPIO pin
type: flow
GPIO 18 | output pin (3.3 V when high) | blue
Resistor | about 330 ohm; limits current | cream
LED | anode to resistor, cathode to ground | pink
Ground (GND) | completes the circuit | grey
:::

```
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.OUT)

try:
    while True:
        GPIO.output(18, True)     # LED on
        time.sleep(1)
        GPIO.output(18, False)    # LED off
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()                # reset the pins when Ctrl+C is pressed
```

## 4.5.2 Interfacing an LED and a switch with Raspberry Pi

A push-button switch is connected to GPIO pin 25 (input) and an LED to GPIO pin 18 (output). Each time the switch is pressed, the LED toggles between on and off. The short sleep after each press is a simple **debounce** so that one press is not counted many times.

```
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(25, GPIO.IN, pull_up_down=GPIO.PUD_DOWN)   # switch input
GPIO.setup(18, GPIO.OUT)                              # LED output

state = False
try:
    while True:
        if GPIO.input(25):            # switch pressed
            state = not state         # toggle the LED state
            GPIO.output(18, state)
            time.sleep(0.3)           # debounce
except KeyboardInterrupt:
    GPIO.cleanup()
```

## 4.5.3 Interfacing a light sensor (LDR) with Raspberry Pi

A **light-dependent resistor (LDR)** changes its resistance with light: its resistance is **low in bright light and high in darkness**. Because Raspberry Pi has **no analogue-to-digital converter**, the LDR is read with a simple **RC (resistor-capacitor) timing circuit**: the LDR is connected in series with a capacitor to a GPIO pin. The program first makes the pin an output and drives it low to discharge the capacitor, then makes it an input and counts how long the capacitor takes to charge until the pin reads high. **Darker light → higher LDR resistance → slower charging → larger count.** The program switches an LED (or a lamp through a relay) on when it is dark.

```
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
LDR_PIN, LED_PIN, THRESHOLD = 4, 18, 1000
GPIO.setup(LED_PIN, GPIO.OUT)

def read_ldr(pin):
    count = 0
    GPIO.setup(pin, GPIO.OUT)
    GPIO.output(pin, False)        # discharge the capacitor
    time.sleep(0.1)
    GPIO.setup(pin, GPIO.IN)
    while GPIO.input(pin) == False:
        count += 1                 # count until the capacitor charges
    return count

try:
    while True:
        level = read_ldr(LDR_PIN)
        GPIO.output(LED_PIN, level > THRESHOLD)   # dark -> light on
        print("light reading:", level)
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
```

:::note Exam tip
- Draw the circuit (LDR + capacitor to a GPIO pin, LED + resistor to another pin) and explain why the RC method is needed: Raspberry Pi has no ADC.
:::

# 4.6 Case Studies Illustrating IoT Design

The following case studies apply the IoT design methodology (Module 3) to real applications in the **home, cities and agriculture**. Each uses a Raspberry Pi based device, a controller service written in Python, REST web services, and a web or cloud application.

## 4.6.1 Home automation: smart lighting

**Purpose:** let users control the lights in a home remotely through a web application, with an automatic mode. **Design (summary of the Module 3 example):**

- **Modes:** in **auto** mode the controller service reads the LDR and switches the light on when it is dark; in **manual** mode the user sets the light state from the web application.
- **Services:** a **mode service** (REST) to set or get the mode, a **state service** (REST) to set or get the light state, and a **controller service** (native Python service on the device) that reads the sensor and switches the relay.
- **Deployment:** **IoT Level-1**: the Raspberry Pi hosts the database (MySQL), the REST services (Django REST framework), the controller service and the web application.
- **Hardware:** Raspberry Pi, LDR (light sensor) with capacitor, relay module connected to the lamp.

:::fig Smart lighting system (IoT Level-1)
type: flow
Web application | user sets mode and state | pink
REST services | mode service; state service | cream
Local database | mode, state | green
Controller service | reads LDR; switches relay | blue
Light (relay) | on / off | lav
:::

## 4.6.2 Home automation: home intrusion detection

**Purpose:** detect intrusions in a home using sensors and raise alerts. The system uses **PIR (passive infrared) motion sensors** to detect motion inside rooms and **door sensors** (magnetic reed switches) to detect doors being opened.

- **Process:** the controller service on the device continuously monitors the PIR and door sensors of each room. When motion is detected or a door is opened while the system is armed, the controller updates the room state and an **alert** is raised (for example an **e-mail or SMS** to the owner).
- **Domain and information model:** the physical entities are the rooms and doors; each room's virtual entity has attributes such as *motion detected* and *door open*.
- **Services:** a **state service** (REST) to get the current state of each room, an **alert service** that sends notifications, and the **controller service** on the device.
- **Deployment:** it fits **IoT Level-2**: the device does the sensing and the local analysis (detecting an intrusion), while the data (room states, event history) is stored in the **cloud**, and a cloud-based application shows the status and history.

| Component | Choice in intrusion detection |
|---|---|
| Sensors | PIR motion sensor per room; door sensor (reed switch) per door |
| Device | Raspberry Pi running the controller service (Python) |
| Communication | Wi-Fi, HTTP/REST to the cloud |
| Storage | Cloud database (room states and event log) |
| Application | Web / mobile app showing room status; alerts by e-mail or SMS (smtplib, SMS gateway) |

## 4.6.3 Cities: smart parking

Finding a parking space in a busy city wastes time and fuel and adds to traffic. **Purpose:** a smart parking system **detects the number of empty parking slots** and sends the information over the Internet to a smart parking application, which drivers can open on their phones or see on display boards.

- **Sensing:** each parking slot has a node with an **ultrasonic sensor** (or a magnetometer or infrared sensor) that detects whether a car is present by measuring the distance to the nearest object.
- **Process:** the controller service on each node periodically checks the slot (occupied or free) and updates the status in the database through the REST service when it changes.
- **Services:** a **state service** that returns the occupancy of each slot and the count of free slots; the controller service on each node.
- **Deployment:** many independent nodes send their data to the **cloud**, where the database and the application are hosted. This matches the multi-node, cloud-based levels (Level-6 when a central controller monitors all nodes).
- **Application:** a web/mobile app showing a map of the parking area with free slots highlighted, and the total number of free slots.

:::fig Smart parking system
type: hub
lefttitle: Parking-slot nodes
righttitle: Drivers
left: Slot 1: ultrasonic sensor, Slot 2: ultrasonic sensor, Slot 3: ultrasonic sensor, Slot 4: ultrasonic sensor
center: REST state service | slot occupied / free | cream
center: Cloud database | status of all slots | green
right: Mobile app, Display boards, Free-slot count
:::

## 4.6.4 Agriculture: smart irrigation

**Purpose:** smart irrigation systems use IoT devices with **soil moisture sensors** to determine the amount of moisture in the soil, and **release the flow of water through the irrigation pipes only when the moisture levels go below a predefined threshold**. This saves water and keeps crops healthy.

- **Process:** the controller service reads the soil moisture sensor at regular intervals. If moisture is below the threshold, it opens a **solenoid valve** (through a relay) to start irrigation, and closes it when the moisture is back above the threshold.
- **Data:** the moisture readings are also sent to the **cloud**, where they can be visualised and analysed to plan watering schedules (for example, based on soil type and weather).
- **Deployment:** a single field node with local decision-making and cloud storage is the **Level-2** design from Module 1. A large farm with many nodes and a gateway follows the multi-node levels (Level-5).
- **Hardware:** Raspberry Pi (or a microcontroller board) with a soil moisture sensor (through an ADC such as the MCP3008 on SPI), a relay and a solenoid valve.

## 4.6.5 Agriculture: greenhouse control

**Purpose:** greenhouses grow crops under **controlled climatic conditions**. A greenhouse control system **monitors and controls the climate inside the greenhouse** so that it stays at the right level for the crop, and does this automatically.

- **Sensors:** temperature, humidity, soil moisture, light and CO2 sensors inside the greenhouse.
- **Actuators:** fans or coolers, heaters, sprinklers or drip irrigation, grow lights, and vents.
- **Process:** the controller service compares the sensor readings with the desired ranges for the crop and switches the actuators (for example, start the fans when it is too hot, the sprinklers when the soil is dry).
- **Data:** readings and actuator states are sent to the **cloud** for monitoring and analysis, and the farmer can adjust the set points from a web or mobile app.

| Case study | Sensors | Actuators | Typical IoT level |
|---|---|---|---|
| Smart lighting | LDR (light) | Relay to the lamp | Level-1 |
| Home intrusion detection | PIR motion, door sensors | Alarm, alerts (e-mail/SMS) | Level-2 |
| Smart parking | Ultrasonic per slot | None (information only) | Multi-node cloud (Level-6) |
| Smart irrigation | Soil moisture | Solenoid valve (relay) | Level-2 (Level-5 for many nodes) |
| Greenhouse control | Temperature, humidity, moisture, light, CO2 | Fans, heaters, sprinklers, lights | Multi-node with cloud |

# Quick Revision

:::panel
- IoT device: thing with a unique identifier that can send/receive data; building blocks: sensing, actuation, communication, analysis and processing.
- Raspberry Pi: low-cost credit-card-sized computer running Linux with GPIO pins; programmed in Python.
- Board (Model B): 700 MHz ARM1176 (BCM2835), 512 MB SDRAM, 2 USB (100 mA), Ethernet, HDMI (video + audio), composite RCA, 3.5 mm audio, 26-pin GPIO (3.3 V, no ADC), DSI (display), CSI (camera), status LEDs ACT/PWR/FDX/LNK/100, SD card slot (boots OS), 5 V micro-USB power.
- Linux on Pi: Raspbian, Arch, Pidora, RaspBMC, OpenELEC, RISC OS; raspi-config to set up SSH, SPI, I2C, serial.
- Interfaces: serial (Rx, Tx); SPI (MISO, MOSI, SCK, CE0, CE1; master-slave, full duplex); I2C (SDA, SCL; addressed devices on two wires).
- RPi.GPIO: setmode, setup, output, input, cleanup. Programs: blink LED, LED + switch toggle (debounce), LDR with RC timing (no ADC; darker = larger count).
- Case studies: smart lighting (Level-1, mode/state/controller services), intrusion detection (PIR + door sensors, alerts, Level-2), smart parking (ultrasonic per slot, cloud app), smart irrigation (moisture threshold opens valve, cloud data), greenhouse control (climate sensors and actuators).
:::

# 4.7 Important Exam Questions

:::panel
1. What is an IoT device? Explain the basic building blocks of an IoT device.
2. With a neat diagram, explain the components of the Raspberry Pi board.
3. Explain the status LEDs on the Raspberry Pi board.
4. List the Linux distributions available for Raspberry Pi. What is raspi-config used for?
5. Explain the serial, SPI and I2C interfaces of Raspberry Pi. Compare them.
6. Write a Python program to blink an LED connected to a Raspberry Pi GPIO pin.
7. Write a Python program to toggle an LED using a switch connected to Raspberry Pi.
8. Explain how a light-dependent resistor is interfaced with Raspberry Pi and write the program to switch on a light when it is dark.
9. Explain the design of a smart lighting system for home automation.
10. Explain the home intrusion detection case study.
11. Explain the smart parking system for smart cities with a neat diagram.
12. Explain smart irrigation and greenhouse control as IoT applications in agriculture.
:::
