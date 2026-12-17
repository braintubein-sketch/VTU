---
code: BCS701
subject: Internet of Things
scheme: VTU 2022 Scheme
module: 3
title: IoT Platforms Design Methodology; Logical Design using Python
syllabus: IoT Platforms Design Methodology: Introduction, IoT design methodology, Case study on IoT system for weather monitoring. IoT Systems - Logical Design using Python: Introduction, Installing Python, Python data types and data structures, Control flow, Functions, Modules, Packages, File handling, Date/time operations, Classes, Python packages of interest for IoT. (Textbook: Arshdeep Bahga and Vijay Madisetti, Internet of Things: A Hands-On Approach: Ch. 5.1-5.3, 6.2-6.11)
---

# 3.1 Introduction to IoT Design Methodology

Designing IoT systems can be complex and challenging because they involve **interactions between various components** such as IoT devices and network resources, web services, analytics components, application and database servers. Because of this wide range of choices, IoT system designers tend to make designs that are **specific to a particular product or service**, which makes it hard to update or reuse the design when requirements change or when the product must use a different set of devices.

A **generic design methodology** that is **independent of specific product, service or programming language** solves this problem. The IoT design methodology described here gives a step-by-step process in which each step builds on the previous one. It reduces design, testing and maintenance time, gives better interoperability, and lowers cost. The methodology is explained with the example of a **smart home-automation (smart lighting) system**, and then applied to a **weather monitoring** case study.

# 3.2 IoT Design Methodology

The IoT design methodology has **ten steps**:

:::fig Steps in the IoT design methodology
type: steps
cols: 5
Purpose and requirements | define purpose, behaviour, requirements | blue
Process specification | use cases | blue
Domain model | entities, objects, concepts | cream
Information model | structure of information | cream
Service specifications | services, inputs, outputs | green
IoT level | choose deployment level | green
Functional view | functional groups | pink
Operational view | deployment and operation options | pink
Device and component integration | wire up the hardware | lav
Application development | build the application | lav
:::

## 3.2.1 Step 1: Purpose and requirements specification

The first step defines the **purpose** of the system, its **behaviour** and its **requirements** (data collection requirements, data analysis requirements, system management requirements, data privacy and security requirements, user interface requirements).

| Item | Smart lighting (home automation) example |
|---|---|
| Purpose | A home-automation system that allows controlling the lights in a home remotely using a web application |
| Behaviour | Two modes: **auto** and **manual**. In auto mode the system measures the light level in the room and switches on the light when it gets dark. In manual mode the user can remotely switch the light on or off |
| System management requirement | Remote monitoring and control functions |
| Data analysis requirement | Local analysis of data |
| Application deployment requirement | Deployed locally on the device, but accessible remotely |
| Security requirement | Basic user authentication |

## 3.2.2 Step 2: Process specification

The second step defines the **process specification**. The use cases of the IoT system are formally described based on and derived from the purpose and requirement specifications. For smart lighting, the process diagram shows two modes. In **auto** mode, the system monitors the light level: if it is night (dark), the light is switched on; otherwise it is switched off. In **manual** mode, the system checks the light state set by the user and switches the light on or off accordingly.

:::fig Process specification for smart lighting (auto mode)
type: flow
Start | mode = auto | blue
Read light level | LDR sensor | cream
Is it dark? | compare with threshold | green
Set light state | on if dark, off if not | pink
Repeat | after a fixed interval | lav
:::

## 3.2.3 Step 3: Domain model specification

The domain model describes the **main concepts, entities and objects** in the domain of the IoT system to be designed. It defines the attributes of the objects and the relationships between them. The domain model is **independent of any specific technology or platform**: it gives an abstract representation that the designers can share. The main entities are:

- **Physical entity:** a discrete and identifiable entity in the physical environment (a room, a light, an appliance, a car). The IoT system gives information about it (using sensors) or performs actuation on it (using actuators).
- **Virtual entity:** a representation of the physical entity in the digital world. For each physical entity there is a virtual entity.
- **Device:** provides a medium for interactions between physical entities and virtual entities. Devices are used to gather information about physical entities (sensors), perform actuation (actuators), or identify them (tags).
- **Resource:** a software component, either **on-device** (on the IoT device, e.g. software that reads the sensor or switches a relay) or **network resource** (available in the network, e.g. a database).
- **Service:** provides an interface for interacting with the physical entity. Services access resources hosted on the device or in the network to get information about the physical entity or to act on it.

For smart lighting: physical entities are the **room** and the **light** (appliance); the virtual entities are their digital representations; the device is a **single-board computer** with a light sensor and a relay; the resources are the software that reads the light sensor and the software that switches the relay; and the services are the mode, state and controller services.

## 3.2.4 Step 4: Information model specification

The information model defines the **structure of all the information** in the IoT system, such as the attributes of virtual entities and the relations between them. It **does not** describe how the information is represented or stored. To define the information model, first list the virtual entities from the domain model, then add their attributes and relations. For smart lighting there are two virtual entities: the **room**, with attribute *light level* (dark or light), and the **light**, with attribute *light state* (on or off).

## 3.2.5 Step 5: Service specifications

Service specifications define the **services in the IoT system**: service types, service inputs/outputs, service endpoints, service schedules, service preconditions and service effects. Services are derived from the process specification and the information model. Smart lighting has three services:

| Service | Type | What it does |
|---|---|---|
| Mode service | REST web service | Sets the mode to auto or manual, or retrieves the current mode |
| State service | REST web service | Sets the light state to on or off, or retrieves the current light state |
| Controller service | Native service on the device | In auto mode, monitors the light level and switches the light on/off and updates the status in the database. In manual mode, reads the state set by the user and switches the light accordingly |

## 3.2.6 Step 6: IoT level specification

The sixth step defines the **IoT level** for the system (Levels 1 to 6 from Module 1). Smart lighting uses **IoT Level-1**: a single device does the sensing, actuation, local storage and analysis, and hosts the application.

## 3.2.7 Step 7: Functional view specification

The functional view defines the **functions of the IoT system grouped into Functional Groups (FGs)**. Each functional group either provides functionalities for interacting with instances of concepts defined in the domain model or provides information related to these concepts. The functional groups are:

| Functional group | Smart-lighting mapping |
|---|---|
| Device | The single-board computer, light sensor (LDR) and relay switch (actuator) |
| Communication | Communication protocols that form the backbone of the system (Wi-Fi link layer, IPv4/IPv6, TCP, HTTP) |
| Services | Device monitoring, device control, data publishing and device discovery services (mode, state and controller services) |
| Management | Functions to configure and manage the system |
| Security | Authentication and authorisation, data security |
| Application | The interface the user uses to control and monitor the lights (web application) |

## 3.2.8 Step 8: Operational view specification

The operational view specification defines the **options for IoT system deployment and operation**, such as service hosting options, storage options, device options and application hosting options. For smart lighting:

| Aspect | Operational choice |
|---|---|
| Devices | Computing device (Raspberry Pi), light-dependent resistor (sensor), relay switch (actuator) |
| Communication APIs | REST APIs |
| Communication protocols | Link layer: 802.11 (Wi-Fi); network layer: IPv4/IPv6; transport: TCP; application: HTTP |
| Services | Controller service hosted on the device, implemented in Python and run as a native service; mode and state services are REST services implemented with the Django REST framework |
| Application | Web application (Django) and JavaScript/jQuery front end, hosted on the device |
| Database | MySQL |
| Security | Authentication through the web application (Django) and database user authentication |
| Management | Application management through Django; database management through MySQL; device management through the Raspberry Pi device management |

## 3.2.9 Step 9: Device and component integration

The ninth step is the **integration of the devices and components** and drawing a **schematic diagram** that shows how the sensors, actuators and computing device are connected. For smart lighting, the LDR (with a capacitor) is connected to a GPIO pin of the Raspberry Pi, and a relay module connected to another GPIO pin switches the light (Module 4 shows the wiring and code).

## 3.2.10 Step 10: Application development

The final step is to **develop the IoT application**: the web application through which the user sets the mode (auto/manual) and the light state (on/off) and sees the current status. The application calls the REST services (mode and state services), and the controller service on the device does the actual sensing and switching.

| Step | Question it answers |
|---|---|
| 1. Purpose and requirements | What should the system do, and under what requirements? |
| 2. Process specification | What are the use cases and process flow? |
| 3. Domain model | Which entities, devices, resources and services exist? |
| 4. Information model | What information (attributes, relations) does each virtual entity have? |
| 5. Service specifications | Which services exist, with what inputs, outputs and schedule? |
| 6. IoT level | Where do storage, analysis and application run? |
| 7. Functional view | Which functional groups provide each function? |
| 8. Operational view | Which concrete devices, protocols, services and hosting options are used? |
| 9. Device and component integration | How are the hardware components wired together? |
| 10. Application development | How does the user interact with the system? |

# 3.3 Case Study on IoT System for Weather Monitoring

Applying the methodology to a **weather monitoring system**:

- **Purpose and requirements:** the purpose is to collect data on environmental conditions such as **temperature, pressure, humidity and light** in an area using multiple end nodes. The end nodes send the data to the cloud, where it is aggregated and analysed. Requirements: data collection from multiple nodes at regular intervals; data analysis in the cloud (aggregation, trends); remote monitoring of the nodes; secure, authenticated data upload; a web dashboard to view the data.
- **Process specification:** each end node reads its sensors at a fixed interval (for example every 10 seconds), packages the readings with a timestamp and sends them to the cloud. The cloud stores the readings and an analysis process aggregates them (per hour, per day). The user opens the dashboard to view current values and trends.
- **Domain model:** physical entity: the **environment** (the area being monitored); virtual entity: its digital representation; devices: the end nodes; resources: the temperature, pressure, humidity and light sensor software on each node; service: the controller service.
- **Information model:** the virtual entity *environment* has attributes **temperature, pressure, humidity, light and timestamp** (plus the node location).
- **Service specification:** a **controller service** runs as a native service on each device. It monitors the sensor readings every few seconds and sends them to the cloud using a REST API (or WebSocket). In the cloud, a data storage service stores the readings and an analysis service computes aggregates.
- **IoT level:** **Level-6**: multiple independent end nodes send data to the cloud; storage, analysis and the application are in the cloud, and a centralised controller can monitor the nodes.
- **Functional view:** device FG (end node with sensors), communication FG (Wi-Fi, IP, TCP, HTTP/REST), services FG (controller service, cloud storage and analysis services), management FG (node and application management), security FG (authentication of nodes and users), application FG (web dashboard).
- **Operational view:** each end node is a **Raspberry Pi** with a **DHT22** (temperature and humidity), a **BMP180** (pressure) and an **LDR** (light) sensor; communication over Wi-Fi with REST APIs; a cloud storage platform (the textbook uses the Xively cloud; services such as AWS IoT or ThingSpeak are used today); a cloud-hosted web application with charts.
- **Device and component integration:** the sensors are wired to the Raspberry Pi: DHT22 data pin to a GPIO pin, BMP180 to the I2C pins (SDA, SCL), and the LDR with a capacitor to another GPIO pin.
- **Application development:** a web dashboard that shows the latest readings of each node and charts over time, and alerts when values cross thresholds.

:::fig Weather monitoring system (IoT Level-6)
type: hub
lefttitle: End nodes (Raspberry Pi)
righttitle: Users
left: Node 1: DHT22 + BMP180 + LDR, Node 2: DHT22 + BMP180 + LDR, Node 3: DHT22 + BMP180 + LDR
center: Cloud storage | REST API receives readings | green
center: Analysis service | hourly / daily aggregates | cream
right: Web dashboard, Charts and trends, Alerts
:::

A simplified **controller service** for one weather node (runs on the Raspberry Pi):

```
import time, json, datetime
import urllib.request

API_URL = "https://example-weather-cloud.com/api/nodes/node1/readings"

def read_sensors():
    # In a real node these come from the DHT22, BMP180 and LDR drivers
    return {"temperature": 28.4, "humidity": 61.0, "pressure": 1008.2, "light": 512}

while True:
    reading = read_sensors()
    reading["timestamp"] = datetime.datetime.now().isoformat()
    data = json.dumps(reading).encode("utf-8")
    req = urllib.request.Request(API_URL, data=data,
                                 headers={"Content-Type": "application/json"})
    urllib.request.urlopen(req)          # send to the cloud (REST POST)
    time.sleep(10)                       # read again after 10 seconds
```

# 3.4 Logical Design using Python: Introduction

**Python** is a general-purpose, high-level programming language and is well suited for IoT because of its simple syntax, large standard library and huge number of packages for networking, data handling and hardware access. The main characteristics of Python are:

- **Multi-paradigm:** supports object-oriented, procedural and functional programming styles.
- **Interpreted:** Python code is executed by the interpreter line by line; no separate compilation step is needed.
- **Interactive:** statements can be typed and run directly at the Python prompt, which makes testing easy.
- **Easy to learn, read and maintain:** a clean, readable syntax with indentation instead of braces, and a small set of keywords.
- **Object and procedure oriented:** allows structuring programs with classes and objects, or with functions.
- **Extendable:** code written in C or C++ can be called from Python (and vice versa), which is useful for hardware drivers.
- **Scalable:** works for small scripts as well as large applications.
- **Portable:** the same code runs on Windows, Linux and macOS, and on small boards such as the Raspberry Pi.
- **Broad library support:** a large standard library and thousands of external packages (for JSON, XML, HTTP, e-mail, GPIO).

## 3.4.1 Installing Python

On **Windows**, download the installer from python.org, run it and tick "Add Python to PATH". On **Linux** (including Raspberry Pi OS), Python is usually pre-installed; otherwise use the package manager. The `pip` tool installs extra packages.

```
$ sudo apt-get update
$ sudo apt-get install python3 python3-pip     # Debian / Ubuntu / Raspberry Pi OS
$ python3 --version
$ pip3 install requests                         # install a package
```

# 3.5 Python Data Types and Data Structures

## 3.5.1 Numbers

Python supports **int** (integers), **float** (decimal numbers) and **complex** numbers. The type of a value is found with `type()`.

```
>>> a = 5; b = 2.5; c = 2 + 3j
>>> type(a), type(b), type(c)
(<class 'int'>, <class 'float'>, <class 'complex'>)
>>> a + b, a * b, a / 2, a // 2, a % 2, a ** 2
(7.5, 12.5, 2.5, 2, 1, 25)
```

## 3.5.2 Strings

A string is a sequence of characters, written in single, double or triple quotes. Strings are **immutable**. They support indexing, slicing and many methods.

```
>>> s = "Internet of Things"
>>> len(s), s[0], s[-1], s[0:8]
(18, 'I', 's', 'Internet')
>>> s.upper(), s.lower(), s.split(" ")
('INTERNET OF THINGS', 'internet of things', ['Internet', 'of', 'Things'])
>>> "temp=" + str(28.5), s.find("of"), s.replace("Things", "Everything")
('temp=28.5', 9, 'Internet of Everything')
```

## 3.5.3 Lists

A list is an **ordered, mutable** collection of items, which can be of different types. Lists are written in square brackets.

```
>>> readings = [28.5, 29.0, 27.8]
>>> readings.append(30.1); readings.insert(0, 26.9)
>>> readings
[26.9, 28.5, 29.0, 27.8, 30.1]
>>> readings.remove(29.0); readings.pop()       # remove a value; remove the last item
30.1
>>> sorted(readings), max(readings), sum(readings) / len(readings)
([26.9, 27.8, 28.5], 28.5, 27.733333333333334)
```

## 3.5.4 Tuples

A tuple is an **ordered, immutable** sequence written in parentheses. Tuples are used for fixed data such as coordinates or a (sensor, value) pair, and can be used as dictionary keys.

```
>>> location = (12.97, 77.59)
>>> lat, lon = location          # tuple unpacking
>>> location[0], len(location)
(12.97, 2)
```

## 3.5.5 Dictionaries

A dictionary is a **mapping of keys to values**, written in curly braces. Keys must be unique and immutable. Dictionaries map naturally to JSON, which is why they are used everywhere in IoT code.

```
>>> node = {"id": "node1", "temp": 28.5, "humidity": 61}
>>> node["temp"], node.get("pressure", "n/a")
(28.5, 'n/a')
>>> node["pressure"] = 1008.2; del node["humidity"]
>>> node.keys(), node.values()
(dict_keys(['id', 'temp', 'pressure']), dict_values(['node1', 28.5, 1008.2]))
>>> for k, v in node.items(): print(k, v)
```

## 3.5.6 Type conversions

```
>>> int("42"), float("3.14"), str(100), int(3.99)
(42, 3.14, '100', 3)
>>> list("abc"), tuple([1, 2]), set([1, 1, 2]), dict([("a", 1)])
(['a', 'b', 'c'], (1, 2), {1, 2}, {'a': 1})
>>> hex(255), oct(8), bin(5), ord("A"), chr(66)
('0xff', '0o10', '0b101', 65, 'B')
```

| Type | Mutable? | Ordered? | Example |
|---|---|---|---|
| int, float, complex | No | n/a | 5, 2.5, 2+3j |
| str | No | Yes | "sensor" |
| list | Yes | Yes | [1, 2, 3] |
| tuple | No | Yes | (12.9, 77.5) |
| dict | Yes | Yes (insertion order, Python 3.7+) | {"temp": 28} |
| set | Yes | No | {1, 2, 3} |

# 3.6 Control Flow

## 3.6.1 if statement

```
temp = 31
if temp > 35:
    print("Very hot: switch on AC")
elif temp > 28:
    print("Warm: switch on fan")
else:
    print("Normal")
```

## 3.6.2 for and while loops, range

```
for i in range(0, 5):              # 0 1 2 3 4
    print(i)
for sensor in ["temp", "humidity", "light"]:
    print("reading", sensor)

count = 0
while count < 3:                    # repeats while the condition is true
    print("polling sensor", count)
    count += 1
```

## 3.6.3 break, continue and pass

- `break` ends the loop immediately.
- `continue` skips the rest of the current iteration and goes to the next one.
- `pass` does nothing; it is used where a statement is required syntactically.

```
for value in [25, -999, 27, 80, 26]:
    if value == -999:
        continue                    # skip a bad reading
    if value > 70:
        print("sensor fault, stopping")
        break
    print("valid:", value)
```

# 3.7 Functions

A function is a block of code that performs a specific task and runs only when called. Functions are defined with `def`, can take **parameters**, can have **default** values, can be called with **keyword arguments**, and can accept a **variable number** of arguments (`*args`, `**kwargs`). They return values with `return`.

```
def average(values):
    """Return the average of a list of readings."""
    return sum(values) / len(values)

def alert(msg, level="INFO", *tags, **extra):
    print(level, msg, tags, extra)

print(average([28, 30, 29]))                   # 29.0
alert("Door opened")                           # uses the default level
alert("Smoke!", "CRITICAL", "kitchen", "floor1", node="n7")
```

Python also supports small anonymous functions with `lambda`: `square = lambda x: x * x`.

# 3.8 Modules

A **module** is a Python file (`.py`) that contains definitions (functions, classes, variables) that can be reused in other programs with `import`. Modules help organise large programs into separate files.

```
# file: sensorutils.py
def c_to_f(c):
    return c * 9 / 5 + 32

# file: main.py
import sensorutils
from sensorutils import c_to_f
print(sensorutils.c_to_f(30), c_to_f(25))      # 86.0 77.0
```

Python has many built-in modules: `math`, `random`, `time`, `datetime`, `os`, `sys`, `json`, `socket` and so on. `dir(module)` lists what a module contains.

# 3.9 Packages

A **package** is a directory of Python modules that contains an `__init__.py` file (which may be empty). Packages organise related modules hierarchically and are imported with dotted names.

```
skylab/                      # package
    __init__.py
    sensors/                 # sub-package
        __init__.py
        dht.py
        light.py
    cloud/
        __init__.py
        upload.py

from skylab.sensors import dht
from skylab.cloud.upload import send_reading
```

# 3.10 File Handling

Python can read and write files with the built-in `open()` function. The **mode** says how the file is opened: `'r'` read (default), `'w'` write (overwrites), `'a'` append, `'b'` binary, `'+'` read and write. Using `with` closes the file automatically.

```
# write sensor readings to a log file
with open("readings.txt", "a") as f:
    f.write("2026-12-16 10:00, 28.5\n")

# read the whole file, line by line, or a few bytes
with open("readings.txt", "r") as f:
    content = f.read()
with open("readings.txt") as f:
    for line in f:
        print(line.strip())
f = open("readings.txt"); print(f.read(10)); print(f.tell()); f.seek(0); f.close()
```

# 3.11 Date/Time Operations

The `time` and `datetime` modules provide functions for working with dates and times, which are needed for timestamping sensor readings and scheduling tasks.

```
import time
from datetime import datetime, timedelta

print(time.time())                          # seconds since the epoch
time.sleep(2)                               # pause for 2 seconds
now = datetime.now()
print(now.strftime("%Y-%m-%d %H:%M:%S"))    # 2026-12-16 10:15:02
print(now.year, now.month, now.day, now.hour)
tomorrow = now + timedelta(days=1)
t = datetime.strptime("16/12/2026 10:30", "%d/%m/%Y %H:%M")
```

# 3.12 Classes

Python is an **object-oriented** language. A **class** is a blueprint for creating **objects** (instances). Key ideas:

- **Class and instance:** a class defines the structure and behaviour; an instance is an object created from the class.
- **Constructor:** the special method `__init__()` runs when an object is created and initialises its attributes.
- **Class variables vs instance variables:** class variables are shared by all instances; instance variables are unique to each instance.
- **Methods:** functions defined in a class; the first parameter `self` refers to the instance.
- **Inheritance:** a child class inherits attributes and methods from a parent class and can **override** them.
- **Destructor:** `__del__()` runs when an object is destroyed.

```
class Sensor:
    count = 0                                   # class variable
    def __init__(self, name, pin):
        self.name = name                        # instance variables
        self.pin = pin
        Sensor.count += 1
    def read(self):
        return 0
    def __str__(self):
        return "%s on pin %d" % (self.name, self.pin)

class TemperatureSensor(Sensor):                # inheritance
    def read(self):                             # method overriding
        return 28.5

t = TemperatureSensor("DHT22", 4)
print(t, t.read(), Sensor.count)                # DHT22 on pin 4  28.5  1
```

# 3.13 Python Packages of Interest for IoT

## 3.13.1 JSON

**JSON (JavaScript Object Notation)** is an easy-to-read and easy-to-write, lightweight **data-interchange format**. It is built on two structures: a collection of name-value pairs (like a Python dictionary) and an ordered list of values (like a Python list). JSON is the most common format for exchanging IoT data with web services. The `json` module encodes (`dumps`) and decodes (`loads`) JSON.

```
import json
reading = {"node": "node1", "temp": 28.5, "tags": ["indoor", "lab"]}
text = json.dumps(reading)               # dict -> JSON string
print(text)                              # {"node": "node1", "temp": 28.5, ...}
data = json.loads(text)                  # JSON string -> dict
print(data["temp"])                      # 28.5
```

## 3.13.2 XML

**XML (Extensible Markup Language)** is a markup language for encoding documents in a format that is both human-readable and machine-readable. Python's `xml.dom.minidom` and `xml.etree.ElementTree` modules parse and build XML (NETCONF messages in Module 2 are XML).

```
import xml.etree.ElementTree as ET
doc = ET.fromstring("<node id='n1'><temp>28.5</temp><hum>61</hum></node>")
print(doc.attrib["id"], doc.find("temp").text)     # n1 28.5
root = ET.Element("reading"); ET.SubElement(root, "temp").text = "29.0"
print(ET.tostring(root))                           # b'<reading><temp>29.0</temp></reading>'
```

## 3.13.3 HTTPLib and URLLib

**HTTPLib** (`http.client` in Python 3) and **URLLib** (`urllib.request`, `urllib.parse`) are Python libraries used in **network/Internet programming**. They send HTTP requests to web services and read the responses, which is how an IoT device talks to REST APIs.

```
import http.client, urllib.request, urllib.parse

conn = http.client.HTTPSConnection("api.example.com")
conn.request("GET", "/nodes/node1/latest")
resp = conn.getresponse(); print(resp.status, resp.read())

params = urllib.parse.urlencode({"temp": 28.5, "node": "node1"}).encode()
print(urllib.request.urlopen("https://api.example.com/readings", data=params).read())
```

## 3.13.4 SMTPLib

**SMTP (Simple Mail Transfer Protocol)** is a protocol that handles sending e-mail and routing e-mail between mail servers. The Python `smtplib` module provides an SMTP client session object that can be used to send e-mail. IoT systems use it to send **alerts** (for example, an intrusion or fire alert).

```
import smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["Subject"] = "ALERT: high temperature at node1"
msg["From"] = "iot-node@example.com"; msg["To"] = "owner@example.com"
msg.set_content("Temperature is 52 C. Please check the server room.")

with smtplib.SMTP("smtp.example.com", 587) as server:
    server.starttls()                     # secure the connection
    server.login("iot-node@example.com", "app-password")
    server.send_message(msg)
```

# Quick Revision

:::panel
- Need for a methodology: IoT designs involve many interacting components; a generic, product- and language-independent method reduces design, testing and maintenance effort.
- Ten steps: purpose and requirements → process specification → domain model → information model → service specifications → IoT level → functional view → operational view → device and component integration → application development.
- Domain model entities: physical entity, virtual entity, device, resource (on-device / network), service. Information model: attributes and relations of virtual entities.
- Smart lighting: auto/manual modes; mode, state and controller services; Level-1; Raspberry Pi + LDR + relay; Django REST, MySQL.
- Weather monitoring case study: temperature, pressure, humidity, light; multiple nodes; controller service sends readings to the cloud by REST; Level-6; Raspberry Pi with DHT22, BMP180, LDR.
- Python: interpreted, interactive, multi-paradigm, portable, extendable, large libraries.
- Data types: numbers, strings (immutable), lists (mutable), tuples (immutable), dictionaries (key-value), type conversions.
- Control flow: if/elif/else, for, while, range, break, continue, pass. Functions: def, default, keyword, *args, **kwargs, lambda.
- Modules = .py files; packages = folders with __init__.py. Files: open modes r, w, a, b, +; with statement. Date/time: time, datetime, strftime, timedelta.
- Classes: __init__, self, class vs instance variables, inheritance, overriding.
- IoT packages: json (dumps/loads), XML (ElementTree/minidom), http.client and urllib (REST calls), smtplib (e-mail alerts).
:::

# 3.14 Important Exam Questions

:::panel
1. Why is a design methodology needed for IoT systems? List the steps of the IoT design methodology.
2. Explain the purpose and requirements specification and process specification steps with the smart lighting example.
3. Explain the domain model specification. Describe physical entity, virtual entity, device, resource and service.
4. Explain the information model and service specifications steps with an example.
5. Explain the functional view and operational view specifications for a home-automation system.
6. Apply the IoT design methodology to a weather monitoring system (case study).
7. Explain the characteristics of Python that make it suitable for IoT.
8. Explain Python data types and data structures (numbers, strings, lists, tuples, dictionaries) with examples.
9. Explain control flow statements in Python with examples.
10. Explain functions, modules and packages in Python with examples.
11. Explain file handling and date/time operations in Python.
12. Explain classes, constructors and inheritance in Python with a program.
13. Explain the Python packages of interest for IoT: JSON, XML, HTTPLib/URLLib and SMTPLib, with examples.
:::
