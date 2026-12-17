---
code: BCS701
subject: Internet of Things
scheme: VTU 2022 Scheme
module: 1
title: Introduction to Internet of Things
syllabus: Introduction to Internet of Things: Introduction, Physical design of IoT, Logical design of IoT, IoT enabling technologies, IoT levels and deployment templates. (Textbook: Arshdeep Bahga and Vijay Madisetti, Internet of Things: A Hands-On Approach, Universities Press: Ch. 1)
---

# 1.1 Introduction to Internet of Things

The **Internet of Things (IoT)** is a network of physical objects ("things") such as sensors, actuators, appliances, vehicles and machines that have a unique identity, can sense or act on their surroundings, and can exchange data over the Internet without a person having to type it in. The data they produce is collected, stored and analysed (locally or in the cloud), and the results are used to monitor and control the things, or to make better decisions.

Put simply, IoT is a **dynamic global network infrastructure** with **self-configuring** capabilities, built on **standard and interoperable communication protocols**, in which physical and virtual things have **identities**, physical attributes and virtual personalities, use **intelligent interfaces**, and are **seamlessly integrated into the information network**.

IoT turns raw data into value in four stages: things **sense** the physical world and produce **data**; the data is processed into **information**; analysis of the information gives **insight** (knowledge); and the insight is used to **act**, either automatically (an actuator switches on) or by a person (a decision is taken).

:::fig From sensing to action in an IoT system
type: flow
Things | sensors and actuators; unique identity | blue
Connectivity | Wi-Fi, ZigBee, cellular; gateways | cream
Data processing | cloud or local storage; analytics | green
Application | dashboards, alerts; mobile/web apps | pink
Action | control commands; decisions | lav
:::

**Example:** a smart thermostat senses room temperature and occupancy, sends readings to a cloud service, learns the household's routine from the data, and switches the air conditioner on just before people come home. The user can also see the temperature and override the settings from a mobile app.

## 1.1.1 Characteristics of IoT

- **Dynamic and self-adapting:** IoT devices and systems can adapt to changing contexts and take actions based on their operating conditions, the user's context or the sensed environment. A surveillance camera can switch from normal to infrared night mode when it gets dark, or raise its resolution when motion is detected.
- **Self-configuring:** devices can configure themselves (in association with the IoT infrastructure), set up networking, and fetch the latest software upgrades with minimal manual intervention. A weather station with several sensor nodes can join the network and start reporting on its own.
- **Interoperable communication protocols:** devices support a number of interoperable protocols so they can talk to other devices and to the infrastructure, regardless of the manufacturer.
- **Unique identity:** every device has a unique identity and a unique identifier (an IP address or a URI). IoT systems can expose interfaces that let users query a device, monitor its status and control it remotely.
- **Integrated into the information network:** devices are integrated into the information network so they can communicate and exchange data with other devices and systems. They can be discovered dynamically, describe themselves (their characteristics) to other devices or user applications, and their data can be combined with other data for richer analysis.

:::note Remember
- Five characteristics (exam favourite): dynamic and self-adapting, self-configuring, interoperable protocols, unique identity, integrated into the information network.
:::

## 1.1.2 Applications of IoT

IoT applications cover almost every domain of daily life. The table lists the domains and typical applications described in the textbook.

| Domain | Typical IoT applications |
|---|---|
| Home | Smart lighting, smart appliances, intrusion detection, smoke and gas detectors |
| Cities | Smart parking, smart street lighting, smart roads, structural health monitoring, surveillance, emergency response |
| Environment | Weather monitoring, air and noise pollution monitoring, forest fire detection, river flood detection |
| Energy | Smart grids, renewable energy systems, prognostics of energy equipment |
| Retail | Inventory management, smart payments, smart vending machines |
| Logistics | Route generation and scheduling, fleet tracking, shipment monitoring, remote vehicle diagnostics |
| Agriculture | Smart irrigation, greenhouse control |
| Industry | Machine diagnosis and prognosis, indoor air-quality monitoring |
| Health and lifestyle | Health and fitness monitoring, wearable electronics |

# 1.2 Physical Design of IoT

The physical design of an IoT system refers to the **IoT devices (things)** and the **IoT protocols** that are used to build it. Both are described below.

## 1.2.1 Things in IoT

The "things" in IoT are IoT devices that have unique identities and can perform **remote sensing, actuating and monitoring**. IoT devices can exchange data with other connected devices and applications directly or indirectly, collect data from other devices and process it locally, or send the data to centralised servers or cloud-based application back-ends for processing. Some tasks are done locally on the device and others inside the infrastructure, depending on temporal and space constraints such as memory, processing power, communication latency and speed, and deadlines.

An IoT device has several interfaces for connections to other devices, both wired and wireless. These are grouped as: (i) **I/O interfaces for sensors**, (ii) **interfaces for Internet connectivity**, (iii) **memory and storage interfaces**, and (iv) **audio/video interfaces**. A device can collect many kinds of data from its on-board or attached sensors (temperature, humidity, light intensity, and so on). The sensed data is communicated to other devices or a cloud-based server or storage. Devices can also be connected to actuators that act on the physical environment (relays, motors, valves, displays).

:::fig Generic block diagram of an IoT device
type: cards
cols: 3
Connectivity | USB host; RJ45 / Ethernet; Wi-Fi, Bluetooth | blue
Processor | CPU; GPU | cream
Audio / video interfaces | HDMI; 3.5 mm audio; RCA video | pink
I/O interfaces (sensors, actuators) | UART; SPI; I2C; CAN | green
Storage interfaces | SD; MMC; SDIO | lav
Memory interfaces | NAND / NOR flash; DDR1 / DDR2 / DDR3 | grey
:::

**Example:** a Raspberry Pi used as an IoT device has a processor, RAM, an SD-card slot for storage, USB and Ethernet ports for connectivity, an HDMI port for video, and GPIO pins (with UART, SPI and I2C) for connecting sensors and actuators.

## 1.2.2 IoT Protocols

IoT protocols are arranged in layers, like the protocols of the Internet. Each layer offers services to the layer above it.

:::fig IoT protocol stack
type: layers
labelw: 110
Application layer | HTTP; CoAP; WebSockets; MQTT; XMPP; DDS; AMQP | pink
Transport layer | TCP; UDP | cream
Network / Internet layer | IPv4; IPv6; 6LoWPAN | green
Link layer | 802.3 Ethernet; 802.11 Wi-Fi; 802.16 WiMAX; 802.15.4 LR-WPAN; 2G / 3G / 4G mobile | blue
:::

### (a) Link layer

The link layer protocols decide how data is physically sent over the network's physical layer or medium (copper wire, coaxial cable or radio wave). The scope of the link layer is the **local network** to which the host is connected. Hosts on the same link exchange data packets over the link layer using link-layer protocols. The link layer also detects errors in the data sent over the physical medium and, where possible, corrects them.

- **802.3 Ethernet:** a collection of wired Ethernet standards. 802.3 is the standard for 10BASE5 Ethernet over thick coaxial cable; 802.3i is 10BASE-T over copper twisted pair; 802.3j is 10BASE-F over fibre; 802.3ae is 10 Gbit/s Ethernet over fibre. These standards give data rates from **10 Mb/s up to 40 Gb/s** and higher. The shared medium (cable) carries the communication, so all devices on it receive all the data, although each device takes only the data addressed to it.
- **802.11 Wi-Fi:** a collection of wireless LAN standards. 802.11a operates in the 5 GHz band, 802.11b and 802.11g in the 2.4 GHz band, 802.11n in the 2.4/5 GHz bands, 802.11ac in the 5 GHz band and 802.11ad in the 60 GHz band. Data rates range from **1 Mb/s to 6.75 Gb/s**.
- **802.16 WiMAX:** a collection of wireless broadband standards, with data rates from **1.5 Mb/s to 1 Gb/s**. The recent 802.16m (WiMAX Advanced) gives 100 Mb/s for mobile stations and 1 Gb/s for fixed stations.
- **802.15.4 LR-WPAN:** a collection of standards for **low-rate wireless personal area networks**. They form the basis of high-level protocols such as **ZigBee**. Data rates are **40 kb/s to 250 kb/s**. These standards give low-cost, low-speed communication for power-constrained devices.
- **2G/3G/4G mobile communication:** cellular standards: 2G (GSM and CDMA), 3G (UMTS and CDMA2000) and 4G (LTE). IoT devices based on these standards can communicate over cellular networks. Data rates range from **9.6 kb/s (2G) up to 100 Mb/s (4G)**.

| Standard | Type | Typical data rate | Typical IoT use |
|---|---|---|---|
| 802.3 Ethernet | Wired LAN | 10 Mb/s to 40 Gb/s | Gateways, fixed industrial devices |
| 802.11 Wi-Fi | Wireless LAN | 1 Mb/s to 6.75 Gb/s | Home devices, cameras, Raspberry Pi |
| 802.16 WiMAX | Wireless broadband (MAN) | 1.5 Mb/s to 1 Gb/s | Last-mile city-wide connectivity |
| 802.15.4 LR-WPAN | Low-power PAN | 40 kb/s to 250 kb/s | ZigBee sensor networks, battery nodes |
| 2G / 3G / 4G | Cellular | 9.6 kb/s to 100 Mb/s | Vehicles, remote and mobile devices |

### (b) Network / Internet layer

The network layer is responsible for sending IP datagrams from the source network to the destination network. It performs **host addressing and packet routing**. Datagrams contain the source and destination addresses, which are used to route them from the source host to the destination host across multiple networks. Host identification is done using hierarchical IP addressing schemes such as IPv4 and IPv6.

- **IPv4:** the most deployed Internet protocol. It uses a **32-bit** address scheme that allows 2^{32} (about 4.3 billion) addresses. With the growing number of connected devices, IPv4 addresses ran out in 2011. IPv4 is a connectionless protocol that makes a best-effort delivery: it does not guarantee delivery, order, or avoidance of duplicates. Those are handled by upper-layer protocols such as TCP.
- **IPv6:** the newest version of the Internet protocol and the successor to IPv4. It uses a **128-bit** address scheme that allows 2^{128} (about 3.4 × 10^{38}) addresses, enough to give every IoT device its own address.
- **6LoWPAN (IPv6 over Low-power Wireless Personal Area Networks):** brings IP to the smallest devices with limited processing ability. It is used by devices that run on 802.15.4 LR-WPAN radios in the 2.4 GHz band with data rates of 250 kb/s. 6LoWPAN works with the 802.15.4 link layer and provides **header compression** (to fit IPv6 packets into small 127-byte 802.15.4 frames) and **fragmentation and reassembly**.

### (c) Transport layer

The transport layer protocols provide **end-to-end message transfer** independent of the underlying network. Message transfer can be connection-oriented (with handshakes, as in TCP) or connectionless (as in UDP). The transport layer also provides reliability, flow control and congestion control.

- **TCP (Transmission Control Protocol):** the most widely used transport protocol, used by web browsers (with HTTP and HTTPS), e-mail (SMTP) and file transfer (FTP). TCP is **connection-oriented and stateful**. It ensures reliable transmission of packets in order, detects errors so duplicate packets can be discarded and lost packets re-sent, provides **flow control** (sender does not overwhelm receiver) and **congestion control** (avoids network collapse).
- **UDP (User Datagram Protocol):** a **connectionless** protocol, useful for time-sensitive applications that have very small data units to exchange and do not want the overhead of connection set-up. UDP is transaction-oriented and stateless. It does not give guaranteed delivery, ordering or duplicate elimination. Higher-level protocols can add reliability if required.

| Feature | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Guaranteed, in-order delivery; retransmission | Best effort; no ordering or retransmission |
| Overhead | Higher (20-byte header, acknowledgements) | Low (8-byte header) |
| Flow and congestion control | Yes | No |
| IoT protocols that use it | HTTP, WebSocket, MQTT, XMPP, AMQP | CoAP, DDS (often), DNS |

### (d) Application layer

Application layer protocols define how applications interface with the lower-layer protocols to send data over the network. Application data, usually in files, is encoded by the application layer and encapsulated in the transport layer protocol. Application layer protocols enable **process-to-process connections using ports**.

- **HTTP (Hypertext Transfer Protocol):** the protocol that forms the foundation of the World Wide Web. It includes commands such as **GET, PUT, POST, DELETE, HEAD, TRACE and OPTIONS**. HTTP follows a **request-response** model in which a client sends requests to a server using these commands. HTTP is stateless, and each request is independent of the others. An HTTP client can be a browser or an application running on an IoT device (such as a mobile app). HTTP uses Uniform Resource Identifiers (URIs) to identify resources, and runs over TCP.
- **CoAP (Constrained Application Protocol):** an application-layer protocol for **machine-to-machine (M2M) applications**, meant for **constrained environments with constrained devices and networks**. Like HTTP, it is a web transfer protocol and uses a request-response model, but it runs on top of **UDP** instead of TCP. CoAP uses a client-server architecture where clients communicate with servers using connectionless datagrams. It is designed to interface easily with HTTP. Like HTTP it supports GET, PUT, POST and DELETE.
- **WebSocket:** allows **full-duplex communication over a single socket connection** for sending messages between client and server. WebSocket is based on TCP and allows streams of messages to be sent back and forth between the client and server while keeping the TCP connection open. The client can be a browser, a mobile application or an IoT device.
- **MQTT (Message Queue Telemetry Transport):** a lightweight messaging protocol based on the **publish-subscribe** model. MQTT uses a client-server architecture where the client (such as an IoT device) connects to the server (also called the **MQTT broker**) and publishes messages to **topics** on the server. The broker forwards the messages to the clients subscribed to those topics. MQTT is well suited for constrained environments where devices have limited processing and memory and the network bandwidth is low.
- **XMPP (Extensible Messaging and Presence Protocol):** a protocol for **real-time communication** and streaming **XML data** between network entities. XMPP powers applications such as messaging, presence, data syndication, gaming, multi-party chat and voice/video calls. It allows sending small chunks of XML data from one entity to another in near real time. XMPP is a decentralised protocol and uses a client-server architecture; it supports both client-to-server and server-to-server communication paths.
- **DDS (Data Distribution Service):** a **data-centric middleware standard** for device-to-device or machine-to-machine communication. DDS uses a **publish-subscribe** model where publishers (devices that generate data) create topics to which subscribers (devices that want the data) can subscribe. A publisher is an object responsible for data distribution, and a subscriber is responsible for receiving published data. DDS provides **Quality-of-Service (QoS) control** and configurable reliability.
- **AMQP (Advanced Message Queuing Protocol):** an open application-layer protocol for **business messaging**. AMQP supports both **point-to-point and publish-subscribe** models, routing and queuing. AMQP brokers receive messages from publishers (such as devices or applications that generate data) and route them over connections to consumers (applications that process data). Publishers publish messages to **exchanges**, which then distribute copies of the messages to **queues**. Messages are either delivered by the broker to consumers that have subscribed to the queues, or consumers pull them from the queues.

| Protocol | Transport | Model | Best suited for |
|---|---|---|---|
| HTTP | TCP | Request-response | Web APIs, REST services, dashboards |
| CoAP | UDP | Request-response | Constrained devices and networks, M2M |
| WebSocket | TCP | Full-duplex (exclusive pair) | Low-latency, two-way streaming to browsers/apps |
| MQTT | TCP | Publish-subscribe (broker) | Low-bandwidth telemetry from many devices |
| XMPP | TCP | Client-server, XML streaming | Real-time messaging, presence, chat |
| DDS | UDP / TCP | Publish-subscribe (broker-less) with QoS | Real-time M2M, industrial and defence systems |
| AMQP | TCP | Point-to-point and publish-subscribe (exchanges, queues) | Reliable business messaging, enterprise integration |

# 1.3 Logical Design of IoT

The logical design of an IoT system is an **abstract representation of the entities and processes** without going into the low-level details of the implementation. It covers the IoT functional blocks, the IoT communication models and the IoT communication APIs.

## 1.3.1 IoT functional blocks

An IoT system consists of a number of functional blocks that provide the system the capabilities for identification, sensing, actuation, communication and management.

:::fig IoT functional blocks
type: layers
labelw: 110
Application | user interface to control and monitor the system; view status and processed data | pink
Management | govern and manage the IoT system | lav
Services | device monitoring; device control; data publishing; device discovery | cream
Communication | communication between devices and remote servers (IoT protocols) | green
Device | sensing; actuation; monitoring; control | blue
Security | authentication; authorization; message and content integrity; data security | grey
:::

- **Device:** an IoT system comprises devices that provide sensing, actuation, monitoring and control functions.
- **Communication:** handles the communication for the IoT system, using the protocols described in Section 1.2.2.
- **Services:** an IoT system uses various types of IoT services, such as services for **device monitoring, device control, data publishing and device discovery**.
- **Management:** functional blocks that provide various functions to **govern** the IoT system.
- **Security:** functional blocks that secure the IoT system by providing functions such as **authentication, authorization, message and content integrity, and data security**.
- **Application:** the interface that users use to control and monitor various aspects of the IoT system. Applications also let users view the system status and view or analyse the processed data.

## 1.3.2 IoT communication models

### (a) Request-response model

Request-response is a communication model in which the **client sends requests to the server and the server responds** to the requests. When the server receives a request, it decides how to respond, fetches the data, retrieves resource representations, prepares the response and then sends it to the client. Request-response is a **stateless** communication model, and each request-response pair is independent of the others. HTTP and CoAP follow this model.

:::fig Request-response communication model
type: seq
lanes: Client | e.g. mobile app | blue, Server | e.g. IoT device or web service | green
Client -> Server : request (GET /temperature)
Server --> Client : response (200 OK, {"temp": 28.5})
Client -> Server : request (PUT /led, {"state": "on"})
Server --> Client : response (200 OK)
:::

### (b) Publish-subscribe model

Publish-subscribe is a communication model that involves **publishers, brokers and consumers**. Publishers are the source of data. Publishers send the data to topics, which are managed by the broker. **Publishers are not aware of the consumers.** Consumers subscribe to the topics, which are managed by the broker. When the broker receives data for a topic from the publisher, it sends the data to all the subscribed consumers. MQTT, DDS and AMQP support this model.

:::fig Publish-subscribe communication model
type: seq
lanes: Publisher | sensor node | blue, Broker | manages topics | cream, Consumer | app / service | pink
Consumer -> Broker : subscribe (topic: home/temperature)
Publisher -> Broker : publish (home/temperature = 28.5)
Broker -> Consumer : deliver (28.5)
Publisher -> Broker : publish (home/temperature = 29.1)
Broker -> Consumer : deliver (29.1)
:::

### (c) Push-pull model

Push-pull is a communication model in which **data producers push the data to queues** and **consumers pull the data from the queues**. Producers do not need to be aware of the consumers. Queues help in **decoupling** the messaging between producers and consumers. Queues also act as a **buffer**, which helps in situations where there is a mismatch between the rate at which producers push data and the rate at which consumers pull data.

:::fig Push-pull communication model
type: flow
Producers | sensor nodes push data | blue
Queue | buffers messages; decouples producers and consumers | cream
Consumers | applications pull data at their own rate | pink
:::

### (d) Exclusive pair model

Exclusive pair is a **bidirectional, fully duplex** communication model that uses a **persistent connection** between the client and the server. Once the connection is set up, it remains open until the client sends a request to close the connection. The client and server can send messages to each other after connection set-up. Exclusive pair is a **stateful** communication model, and the server is aware of all the open connections. WebSocket-based APIs follow this model.

:::fig Exclusive pair communication model
type: seq
lanes: Client | blue, Server | green
Client -> Server : request to set up connection
Server --> Client : accept (connection stays open)
Client <-> Server : messages in both directions at any time
Client -> Server : request to close connection
:::

| Model | Who starts communication | State | Typical protocol |
|---|---|---|---|
| Request-response | Client, for every exchange | Stateless | HTTP, CoAP |
| Publish-subscribe | Publisher (data to broker); broker to consumers | Broker keeps subscriptions | MQTT, DDS, AMQP |
| Push-pull | Producer pushes; consumer pulls | Queue holds messages | AMQP queues, message queues |
| Exclusive pair | Either side, over one open connection | Stateful | WebSocket |

## 1.3.3 IoT communication APIs

### (a) REST-based communication APIs

**Representational State Transfer (REST)** is a set of architectural principles by which you can design web services and web APIs that focus on a system's **resources** and how resource states are addressed and transferred. REST APIs follow the **request-response** communication model. The REST architectural constraints apply to the components, connectors and data elements within a distributed hypermedia system:

- **Client-server:** separation of concerns. The client should not be concerned with storage of data (a concern of the server), and the server should not be concerned with the user interface (a concern of the client). This lets the client and server be developed and updated independently.
- **Stateless:** each request from the client to the server must contain all the information needed to understand the request, and cannot take advantage of any stored context on the server. Session state is kept entirely on the client.
- **Cache-able:** the data within a response must be implicitly or explicitly labelled as cache-able or non-cache-able. If a response is cache-able, the client cache can reuse it for later equivalent requests, which partly or completely removes some interactions and improves efficiency and scalability.
- **Layered system:** constrains the behaviour of components so that each component cannot see beyond the immediate layer with which it is interacting. A client cannot tell whether it is connected directly to the end server or to an intermediary (load balancer, proxy, cache).
- **Uniform interface:** the method of communication between client and server must be uniform. Resources are identified in the requests (by URIs) and are separate from the representations returned to the client (such as JSON or XML). When a client holds a representation of a resource it has enough information to modify or delete it. Each message has enough information to describe how to process it.
- **Code on demand (optional):** servers can provide executable code or scripts for clients to run in their context.

A RESTful web service is a collection of resources, each identified by a URI. Clients use HTTP methods on those URIs:

| HTTP method | Resource type | Action | Example |
|---|---|---|---|
| GET | Collection URI | List all the resources in the collection | GET /api/sensors/ |
| GET | Element URI | Get information about one resource | GET /api/sensors/7/ |
| POST | Collection URI | Create a new resource in the collection | POST /api/sensors/ |
| PUT | Element URI | Update (replace) the resource | PUT /api/sensors/7/ |
| DELETE | Element URI | Delete the resource | DELETE /api/sensors/7/ |

### (b) WebSocket-based communication APIs

WebSocket APIs allow **bidirectional, full-duplex** communication between clients and servers. They follow the **exclusive pair** communication model. Unlike request-response APIs, WebSocket APIs do not require a new connection to be set up for each message. Communication begins with a **connection set-up request** (the WebSocket handshake) sent by the client to the server: an HTTP request asking the server to **upgrade** the connection to WebSocket. If the server supports the protocol, it responds to the handshake. After the connection is set up, the client and server can send data or messages to each other in full-duplex mode.

WebSocket APIs **reduce network traffic and latency** because there is no overhead of setting up and terminating a connection for each message, and no repeated headers. They are suitable for IoT applications with **low-latency or high-throughput** requirements, such as live dashboards and streaming sensor data.

| Feature | REST (HTTP) | WebSocket |
|---|---|---|
| Communication model | Request-response | Exclusive pair (full duplex) |
| State | Stateless | Stateful |
| Direction | Unidirectional (client asks, server answers) | Bidirectional (either side can send) |
| Connection | New TCP connection per request (or short keep-alive) | One TCP connection kept open |
| Header overhead | Headers sent with every request | Small frame header after handshake |
| Scalability | Easy to scale horizontally (no session state) | Harder (server tracks open connections) |
| Best for | CRUD operations, occasional data | Real-time streaming, live control |

# 1.4 IoT Enabling Technologies

IoT is enabled by several technologies, including wireless sensor networks, cloud computing, big data analytics, embedded systems, security protocols and architectures, communication protocols, web services, mobile Internet and semantic search engines. The key ones are described below.

:::fig Key IoT enabling technologies
type: cards
cols: 5
Wireless sensor networks | sense and relay data | blue
Cloud computing | IaaS, PaaS, SaaS | cream
Big data analytics | volume, velocity, variety | pink
Communication protocols | addressing, formats, routing | green
Embedded systems | hardware + software for a task | lav
:::

## 1.4.1 Wireless sensor networks (WSN)

A wireless sensor network comprises **distributed devices with sensors** that are used to monitor environmental and physical conditions. A WSN consists of a number of **end-nodes and routers and a coordinator**. End nodes have several sensors attached to them. End nodes can also act as routers; routers are responsible for routing the data packets from end-nodes to the coordinator. The **coordinator** collects the data from all the nodes and also acts as a **gateway** that connects the WSN to the Internet. WSNs are self-organising (nodes join and route automatically) and use multi-hop communication. ZigBee, based on IEEE 802.15.4, is one of the most popular WSN protocols.

:::fig Structure of a wireless sensor network
type: hub
lefttitle: End nodes (sensors)
righttitle: Internet side
left: End node 1, End node 2, End node 3, End node 4
center: Routers | forward packets towards the coordinator | cream
center: Coordinator | collects data; gateway to the Internet | green
right: Cloud storage, Analytics, Applications
:::

Examples of WSN-based IoT systems: **weather monitoring** (temperature, humidity and pressure nodes), **indoor air-quality monitoring** (gas sensors in a building), **soil moisture monitoring** for irrigation, **surveillance systems** (motion sensors), **health monitoring** (body-worn sensors), and **structural health monitoring** of bridges and buildings.

## 1.4.2 Cloud computing

Cloud computing is a transformative computing paradigm that involves delivering **applications and services over the Internet**. It provides **on-demand, metered** access to computing and storage resources: users pay only for what they use, and resources can be scaled up or down quickly. IoT systems use the cloud to store huge amounts of sensor data, run analytics and host the applications. Cloud services are offered in three models:

| Service model | What the provider gives | What the user manages | Examples |
|---|---|---|---|
| Infrastructure as a Service (IaaS) | Virtual machines, virtual storage, networking | Operating system, runtime, applications | Amazon EC2, Google Compute Engine |
| Platform as a Service (PaaS) | Development tools, APIs, runtime, databases | Only the application and its data | Google App Engine, Azure App Service |
| Software as a Service (SaaS) | Complete software applications | Only usage and settings | Gmail, Salesforce, cloud IoT dashboards |

## 1.4.3 Big data analytics

Big data is defined as collections of data sets whose **volume, velocity or variety** is so large that it is difficult to store, manage, process and analyse the data using traditional databases and data-processing tools. IoT is one of the biggest sources of big data: sensor data from millions of devices, machine logs, health-care data, location and vehicle data.

- **Volume:** the amount of data generated by IoT devices is huge (terabytes to petabytes).
- **Velocity:** data is generated at very high rates (a smart-city traffic system may receive thousands of readings every second).
- **Variety:** data comes in different forms: structured readings, text logs, images and video.

Big data analytics involves several steps: **data cleansing, data munging (wrangling), data processing and visualisation**. Typical operations are de-duplication, normalisation, sampling, filtering and transformation, followed by statistical analysis or machine learning. Module 5 covers the Hadoop, Spark and Storm frameworks used for IoT data analytics.

## 1.4.4 Communication protocols

Communication protocols form the **backbone of IoT systems** and enable network connectivity and coupling to applications. They allow devices to exchange data over the network. Protocols define the **data exchange formats, data encoding, addressing schemes for devices, and routing of packets** from source to destination. Other functions include sequence control (ordering packets), flow control and retransmission of lost packets. The link, network, transport and application layer protocols of Section 1.2.2 are all examples.

## 1.4.5 Embedded systems

An embedded system is a computer system that has **computer hardware and software embedded to perform specific tasks**. Unlike general-purpose computers or PCs, which can perform many types of tasks, embedded systems are designed for a specific task or set of tasks. Key components of an embedded system include a **microprocessor or microcontroller**, memory (RAM, ROM, cache), **networking units** (Ethernet, Wi-Fi adapters), **input/output units** (display, keyboard) and **storage** (flash memory). Some embedded systems have specialised processors such as digital signal processors (DSPs), graphics processors and application-specific processors. Embedded systems often run a **real-time operating system (RTOS)**.

Examples: digital watches, digital cameras, point-of-sale terminals, vending machines, appliances (washing machines), and IoT boards such as Arduino and Raspberry Pi.

# 1.5 IoT Levels and Deployment Templates

An IoT system is built from the following components. The **IoT level** of a system tells us where each of these components runs (on the device, locally or in the cloud) and how many devices are involved.

| Component | Role in the IoT system |
|---|---|
| Device | An IoT device that allows identification, remote sensing, actuating and remote monitoring |
| Resource | Software components on the device for accessing, processing and storing sensor information, or for controlling actuators; also software that enables network access |
| Controller service | A native service that runs on the device and interacts with the web services. It sends data from the device to the web service and receives commands from the application (via the web services) to control the device |
| Database | Local or in the cloud; stores the data generated by the device |
| Web service | The link between the device, application, database and analysis components. Implemented using HTTP and REST principles (REST service) or the WebSocket protocol (WebSocket service) |
| Analysis component | Analyses the data and produces results in a form that is easy for the user to understand. Can be done locally or in the cloud |
| Application | The interface users use to control and monitor the system, and to view the system status and the processed data |

## 1.5.1 IoT Level-1

A level-1 IoT system has a **single node/device** that performs sensing and/or actuation, **stores data, performs analysis and hosts the application**, all locally. Level-1 systems are suitable for modelling **low-cost and low-complexity** solutions where the data involved is **not big** and the analysis requirements are **not computationally intensive**.

**Example: home automation.** A single node lets the user remotely control the lights and appliances in a home. The device has relay switches connected to the lights and appliances. The status information of each light or appliance is kept in a **local database**. REST services on the device let the application read and update the status in the database. The controller service continuously monitors the database and switches the relays when the status changes. The application runs locally on the device and has a simple user interface.

:::fig IoT Level-1: everything runs on one local device (home automation)
type: flow
Device | sensors / relays; resource + controller service | blue
REST / WebSocket service | local web service | cream
Local database | stores status data | green
Local analysis | simple processing | pink
Local application | user interface on the device | lav
:::

## 1.5.2 IoT Level-2

A level-2 IoT system has a **single node** that performs sensing and/or actuation and **local analysis**. **Data is stored in the cloud**, and the application is usually cloud-based. Level-2 systems are suitable where the **data involved is big** but the primary analysis requirement is **not computationally intensive** and can be done locally.

**Example: smart irrigation.** A single node monitors the **soil moisture level** in a field. The device has a soil moisture sensor, and the controller service reads the moisture value and sends it to the **cloud database** using REST APIs. When the moisture level falls below a threshold, the controller service also opens the irrigation valve (local analysis and actuation). A cloud-based application lets the user visualise the moisture levels over time, which helps in planning the irrigation schedule.

## 1.5.3 IoT Level-3

A level-3 IoT system has a **single node**. **Data is stored and analysed in the cloud**, and the application is cloud-based. Level-3 systems are suitable where the **data involved is big** and the **analysis requirements are computationally intensive**.

**Example: tracking package handling.** The system consists of a single node attached to a package. The device has an **accelerometer and a gyroscope** to sense movement and orientation. The data is sent to the cloud in real time using a **WebSocket service**, stored in the cloud database, and analysed in the cloud to detect whether the package is being handled roughly (by comparing the readings with thresholds). A cloud application shows the handling history of each package.

:::fig IoT Level-3: single node, cloud storage and cloud analysis (package tracking)
type: flow
Device | accelerometer, gyroscope; controller service | blue
WebSocket service | real-time data to cloud | cream
Cloud database | stores readings | green
Cloud analysis | detects rough handling | pink
Cloud application | user views results | lav
:::

## 1.5.4 IoT Level-4

A level-4 IoT system has **multiple nodes that perform local analysis**. Data is stored in the cloud, and the application is cloud-based. Level-4 contains **local and cloud-based observer nodes** that can subscribe to and receive information collected in the cloud from the IoT devices. Observer nodes can process the information and use it for various applications, but they **do not perform any control functions**. Level-4 systems are suitable where **multiple nodes are required**, the data involved is big and the analysis requirements are computationally intensive.

**Example: noise monitoring.** Multiple nodes are placed at different locations in an area to monitor noise. Each node has a **sound sensor**. The nodes are independent of each other and send the sound levels to the cloud. Analysis is done in the cloud to aggregate the data and produce a **noise map** of the area, which observer nodes (for example a pollution-control office) can view.

## 1.5.5 IoT Level-5

A level-5 IoT system has **multiple end nodes and one coordinator node**. The end nodes perform sensing and/or actuation. The **coordinator node collects data from the end nodes and sends it to the cloud**. Data is stored and analysed in the cloud, and the application is cloud-based. Level-5 systems are suitable for solutions based on **wireless sensor networks** in which the data involved is big and the analysis requirements are computationally intensive.

**Example: forest fire detection.** Nodes are placed at different locations in a forest. Each node measures **temperature, humidity and carbon dioxide (CO2) levels**. The end nodes send their readings to the coordinator node, which acts as a **gateway** and forwards the data to the cloud. Cloud-based analysis (for example a trained model) detects a forest fire from the combined readings, and the cloud application raises an alert.

:::fig IoT Level-5: end nodes, a coordinator node and the cloud (forest fire detection)
type: hub
lefttitle: End nodes (sensing)
righttitle: Cloud
left: Node: temperature, Node: humidity, Node: CO2, Node: temperature
center: Coordinator node | collects data; gateway to cloud | cream
center: Cloud storage + analysis | REST / WebSocket services | green
right: Cloud database, Fire detection analysis, Alert application
:::

## 1.5.6 IoT Level-6

A level-6 IoT system has **multiple independent end nodes** that perform sensing and/or actuation and **send data to the cloud**. Data is stored in the cloud, and the application is cloud-based. The **analytics component** analyses the data and stores the results in the cloud database. The results are visualised with the cloud-based application. A **centralised controller** is aware of the status of all the end nodes and sends control commands to the nodes.

**Example: weather monitoring.** The system has multiple nodes placed at different locations to monitor **temperature, humidity and pressure** in an area. The end nodes have the sensors and send their readings directly to the cloud in real time using a WebSocket service. Data is stored in a cloud database, and analysis is done in the cloud to aggregate the data and make predictions. A cloud-based application visualises the data, and the centralised controller can change node settings (such as the reporting interval).

:::fig IoT Level-6: independent end nodes, centralised controller in the cloud (weather monitoring)
type: hub
lefttitle: Independent end nodes
righttitle: Users
left: Node 1: temperature, Node 2: humidity, Node 3: pressure, Node 4: light
center: Cloud database | stores all readings | green
center: Analytics component | aggregates; predicts | cream
center: Centralised controller | knows node status; sends commands | pink
right: Cloud application, Dashboards, Alerts
:::

| Level | Nodes | Data storage | Analysis | Application | Textbook example |
|---|---|---|---|---|---|
| Level-1 | Single | Local | Local | Local | Home automation |
| Level-2 | Single | Cloud | Local | Cloud | Smart irrigation |
| Level-3 | Single | Cloud | Cloud | Cloud | Tracking package handling |
| Level-4 | Multiple (local analysis) + observer nodes | Cloud | Local + cloud | Cloud | Noise monitoring |
| Level-5 | Multiple end nodes + one coordinator | Cloud | Cloud | Cloud | Forest fire detection |
| Level-6 | Multiple independent end nodes + centralised controller | Cloud | Cloud | Cloud | Weather monitoring |

# Quick Revision

:::panel
- IoT: network of uniquely identified things that sense, act and exchange data over the Internet; data → information → insight → action.
- Characteristics: dynamic and self-adapting, self-configuring, interoperable protocols, unique identity, integrated into the information network.
- Physical design = things (devices with connectivity, processor, I/O, memory, storage, audio/video interfaces) + protocols.
- Link layer: 802.3 Ethernet, 802.11 Wi-Fi, 802.16 WiMAX, 802.15.4 LR-WPAN (ZigBee, 40-250 kb/s), 2G/3G/4G.
- Network layer: IPv4 (32-bit), IPv6 (128-bit), 6LoWPAN (IPv6 over 802.15.4 with header compression).
- Transport: TCP (connection-oriented, reliable) vs UDP (connectionless, light). Application: HTTP, CoAP (UDP), WebSocket, MQTT (pub-sub broker), XMPP (XML, real time), DDS (data-centric, QoS), AMQP (exchanges and queues).
- Logical design: functional blocks (device, communication, services, management, security, application), communication models (request-response, publish-subscribe, push-pull, exclusive pair), APIs (REST: client-server, stateless, cache-able, layered, uniform interface, code on demand; WebSocket: full-duplex, stateful).
- Enabling technologies: WSN (end nodes, routers, coordinator), cloud (IaaS, PaaS, SaaS), big data analytics, communication protocols, embedded systems.
- Levels: L1 all local (home automation); L2 cloud storage, local analysis (irrigation); L3 cloud storage + analysis (package tracking); L4 multiple nodes + observers (noise); L5 end nodes + coordinator (forest fire); L6 independent nodes + centralised controller (weather).
:::

# 1.6 Important Exam Questions

:::panel
1. Define Internet of Things. Explain the characteristics of IoT with examples.
2. With a neat block diagram, explain the physical design of an IoT device (things in IoT).
3. Explain the IoT protocol stack. Describe the link layer and network layer protocols used in IoT.
4. Compare TCP and UDP. Why is UDP preferred for CoAP?
5. Explain the application layer protocols HTTP, CoAP, WebSocket, MQTT, XMPP, DDS and AMQP.
6. What is the logical design of IoT? Explain the IoT functional blocks with a diagram.
7. Explain the four IoT communication models with neat diagrams.
8. What is REST? Explain the REST architectural constraints. Compare REST-based and WebSocket-based communication APIs.
9. Explain the IoT enabling technologies: wireless sensor networks, cloud computing, big data analytics, communication protocols and embedded systems.
10. List and explain the components of an IoT system used in deployment templates.
11. Explain IoT levels 1 to 6 with a deployment diagram and an example for each.
12. Differentiate between IoT Level-5 and Level-6 with the forest fire detection and weather monitoring examples.
:::
