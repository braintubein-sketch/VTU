---
code: BCS701
subject: Internet of Things
scheme: VTU 2022 Scheme
module: 2
title: IoT and M2M; IoT System Management with NETCONF-YANG
syllabus: IoT and M2M: Introduction, M2M, Difference between IoT and M2M, SDN and NFV for IoT. IoT System Management with NETCONF-YANG: Need for IoT systems management, Simple Network Management Protocol (SNMP), Network operator requirements, NETCONF, YANG, IoT systems management with NETCONF-YANG. (Textbook: Arshdeep Bahga and Vijay Madisetti, Internet of Things: A Hands-On Approach: Ch. 3.1-3.4, 4.1-4.6)
---

# 2.1 Introduction

The terms **Internet of Things (IoT)** and **Machine-to-Machine (M2M)** are often used interchangeably, but they are not the same. M2M is an older idea focused on machines that talk to each other, usually inside one company's solution, using industry-specific (often non-IP) protocols. IoT is broader: it connects heterogeneous things to the Internet using standard IP-based protocols, collects their data in the cloud and makes it available to many applications.

This module first explains M2M and compares it with IoT. It then describes two networking technologies that make large IoT deployments easier to run, **Software-Defined Networking (SDN)** and **Network Function Virtualization (NFV)**. The second half covers **IoT system management**: why it is needed, why the classic SNMP protocol is not enough, and how **NETCONF** and **YANG** are used to configure and manage IoT devices.

# 2.2 M2M

**Machine-to-Machine (M2M)** refers to networking of machines (or devices) for the purpose of **remote monitoring and control, and data exchange**. Typical M2M applications are smart metering, vending machine monitoring, fleet tracking, industrial automation, and smart grids.

An end-to-end M2M system architecture has four parts: the M2M area network, the communication network, the M2M gateway and the M2M application domain.

:::fig M2M system architecture
type: hub
lefttitle: M2M area network
righttitle: M2M application domain
left: M2M node (sensor), M2M node (actuator), M2M node (meter), M2M node (machine)
center: M2M gateway | protocol translation; connects area network to the outside | cream
center: Communication network | Ethernet, Wi-Fi, WiMAX, 2G/3G/4G, satellite | green
right: M2M servers, Analytics, M2M applications
:::

- **M2M area network:** consists of machines (M2M nodes) that have embedded hardware modules for sensing, actuation and communication. Various communication protocols are used inside M2M area networks, such as **ZigBee, Bluetooth, ModBus, M-Bus, Wireless M-Bus, Power Line Communication (PLC), 6LoWPAN and IEEE 802.15.4**. These protocols provide connectivity between M2M nodes *within* an area network.
- **Communication network:** provides connectivity to remote M2M area networks. It can use wired or wireless networks (IP-based). While the M2M area networks use either proprietary or non-IP-based protocols, the communication network uses IP-based networks.
- **M2M gateway:** since non-IP-based protocols are used within M2M area networks, M2M nodes in one network cannot communicate with nodes in an external network. To enable communication between remote M2M area networks, M2M gateways are used. The gateway performs **protocol translations** so that the M2M area network can talk to the IP-based communication network. Gateways can also do data aggregation and local processing.
- **M2M application domain:** contains the M2M applications, application servers and data storage. The data collected from M2M nodes is used here by applications for diagnosis, service management and other business purposes.

:::fig Role of the M2M gateway: protocol translation
type: flow
M2M nodes | ZigBee, ModBus, M-Bus (non-IP) | blue
M2M gateway | translates non-IP to IP; aggregates data | cream
IP network | Ethernet, cellular, Internet | green
M2M server | stores and processes data | pink
:::

# 2.3 Difference between IoT and M2M

Although both IoT and M2M involve networking of machines or devices, they differ in the protocols used, the nature of the things, the emphasis on hardware or software, and how data is collected, analysed and used.

- **Communication protocols:** M2M and IoT can differ in how the communication between machines or devices happens. M2M uses either proprietary or non-IP-based communication protocols within the M2M area networks (ZigBee, Bluetooth, ModBus, M-Bus, Wireless M-Bus). The focus of IoT is on protocols **above the network layer**, such as HTTP, CoAP, WebSockets, MQTT, XMPP, DDS and AMQP, all of which work over IP.
- **Machines in M2M vs things in IoT:** the "things" in IoT are physical objects that have unique identifiers and can sense and communicate with their external environment (user interfaces) or their internal physical states. M2M systems, in contrast, typically have **homogeneous machine types** within an M2M area network. IoT things can be heterogeneous: a home IoT system can include a fire alarm, door alarm, lighting control, and so on, from different makers.
- **Hardware vs software emphasis:** the emphasis of M2M is more on **hardware with embedded modules**, whereas the emphasis of IoT is more on **software**. IoT devices run specialised software for sensor data collection, data analysis and interfacing with the cloud through IP-based communication.
- **Data collection and analysis:** M2M data is collected in **point solutions**, often in **on-premises storage** infrastructure. In IoT, the data is collected **in the cloud** (public, private or hybrid). The analytics component analyses the data and stores the results in the cloud database, and IoT data and analysis results are visualised with cloud-based applications.
- **Applications:** M2M data is collected in point solutions and can be accessed by **on-premises applications** such as diagnosis applications, service management applications and on-premises enterprise applications. IoT data is collected in the cloud and can be accessed by **cloud applications** such as analytics applications, enterprise applications, remote diagnosis and management applications. Since the scale of data collected in IoT is so massive, cloud-based real-time and batch data analysis frameworks are used for the analysis.

| Basis | M2M | IoT |
|---|---|---|
| Protocols | Proprietary or non-IP protocols in area networks (ZigBee, ModBus, M-Bus, PLC) | IP-based; focus on protocols above the network layer (HTTP, CoAP, MQTT, XMPP, AMQP) |
| Devices | Homogeneous machines of one type in an area network | Heterogeneous things with unique identities, physical or virtual |
| Emphasis | Hardware with embedded modules | Software (data collection, analytics, cloud interfaces) |
| Data collection | Point solutions, on-premises storage | Cloud (public, private or hybrid) |
| Data analysis | Local, within the point solution | Cloud-based real-time and batch analytics frameworks |
| Applications | On-premises: diagnosis, service management, enterprise apps | Cloud apps: analytics, enterprise, remote diagnosis and management |
| Scale and scope | Limited to one company or one solution | Internet scale; data shared across many applications |
| Example | Remote monitoring of a factory's machines over ModBus | Smart city with parking, lighting and traffic data in the cloud |

:::note Easy way to remember
- M2M answers "how do my machines talk to my server?" IoT answers "how do all kinds of things share data over the Internet so many apps can use it?"
:::

# 2.4 SDN and NFV for IoT

## 2.4.1 Software-Defined Networking (SDN)

**Software-Defined Networking (SDN)** is a networking architecture that **separates the control plane from the data plane** and **centralises the network controller**.

In a **conventional network architecture**, each network device (switch or router) contains both the **control plane** (which decides where traffic should go, by running routing protocols) and the **data plane** (which actually forwards the packets). The control logic is distributed across all devices, which talk to each other with distributed protocols. This creates several limitations:

- **Complex network devices:** conventional networks are getting complex with more and more protocols being implemented to improve link speeds and reliability. Interoperability is limited because of the lack of standard and open interfaces; network devices use proprietary hardware and software and have slow product life-cycles that limit innovation.
- **Management overhead:** conventional networks involve significant management overhead. Network managers find it increasingly difficult to manage multiple network devices and interfaces from multiple vendors. An upgrade of the network requires configuration changes in multiple devices (switches, routers, firewalls).
- **Limited scalability:** the virtualisation technologies used in cloud computing environments have increased the number of virtual hosts that need network connectivity. IoT applications hosted in the cloud are distributed across multiple virtual machines that need to exchange traffic. The analytics components of IoT applications run distributed algorithms on large clusters, which need high-speed, flexible networks. Such dynamic demands are hard to meet with conventional networks.

SDN attempts to create network architectures that are simpler, inexpensive, scalable, agile and easy to manage. In SDN, the underlying infrastructure is **abstracted from the applications**. Network devices become **simple packet-forwarding devices** (the data plane), while the control logic is implemented in a **software-based centralised controller** that has a global, unified view of the network.

:::fig SDN architecture
type: layers
labelw: 115
Application layer | SDN applications; IoT apps; load balancing; firewall; QoS | pink
Northbound open APIs | programmable interface between applications and the controller | grey
Control layer | centralised network controller; network services; global view of network | cream
Southbound interface | OpenFlow protocol (standard communication interface) | grey
Infrastructure layer | simple packet-forwarding switches (data plane only) | blue
:::

The key elements of SDN are:

- **Centralised network controller:** with decoupled control and data planes and a centralised network controller, network administrators can rapidly configure the network. SDN applications can be deployed through programmable open APIs, which speeds up innovation because network administrators no longer need to wait for device vendors to embed new features in their proprietary hardware.
- **Programmable open APIs:** the SDN architecture supports programmable open APIs for the interface between the SDN applications and the control layer (the **northbound interface**). These open APIs let network services such as routing, quality of service (QoS) and access control be implemented as applications.
- **Standard communication interface (OpenFlow):** the SDN architecture uses a standard communication interface between the control and infrastructure layers (the **southbound interface**). **OpenFlow**, defined by the Open Networking Foundation (ONF), is the broadly accepted SDN protocol for the southbound interface. With OpenFlow, the forwarding plane of the network devices can be directly accessed and manipulated. OpenFlow uses the concept of **flows** to identify network traffic based on pre-defined match rules.

### OpenFlow switch and flow table

An OpenFlow switch has one or more **flow tables** and a **group table**, which perform packet look-ups and forwarding, and an **OpenFlow channel** to an external controller. The controller manages the switch through the OpenFlow protocol: it can add, update and delete flow entries in the flow tables, both reactively (in response to packets) and proactively. Each flow entry has three parts:

| Flow-entry field | Meaning | Example |
|---|---|---|
| Match fields | Fields compared with the incoming packet: ingress port, source/destination MAC, IP addresses, TCP/UDP ports, VLAN ID | dst IP = 10.0.0.5, TCP port 80 |
| Counters | Statistics updated for matching packets: packets and bytes matched, duration of the flow | 1,250 packets, 980 KB |
| Instructions / actions | What to do with a matching packet: forward to a port, drop, send to controller, modify header fields, go to the next table | output to port 3 |

When a packet arrives, the switch looks it up in the flow table. If an entry matches, the actions are carried out and the counters are updated. If no entry matches (a **table miss**), the packet is usually sent to the controller, which decides what to do and may install a new flow entry so later packets are handled in the switch itself.

:::fig OpenFlow: controller, switch and flow table
type: seq
lanes: Host | sends packet | blue, OpenFlow switch | flow table | cream, SDN controller | central logic | green
Host -> OpenFlow switch : packet arrives (no matching entry)
OpenFlow switch -> SDN controller : packet-in (table miss)
SDN controller -> OpenFlow switch : flow-mod (install match + action)
OpenFlow switch -> Host : later packets forwarded at line rate
:::

## 2.4.2 Network Function Virtualization (NFV)

**Network Function Virtualization (NFV)** is a technology that uses **virtualisation** to **consolidate the heterogeneous network devices onto industry-standard high-volume servers, switches and storage**. Functions that used to need dedicated hardware boxes (firewalls, load balancers, NAT, DHCP, intrusion detection, routers) are implemented as software that runs on ordinary servers. NFV is **complementary to SDN**: NFV can provide the infrastructure on which SDN can run. NFV and SDN are mutually beneficial but not dependent on each other. Network functions can be virtualised without SDN, and SDN can run without NFV.

:::fig NFV architecture
type: layers
labelw: 125
Virtualized Network Functions (VNF) | firewall; NAT; DHCP; load balancer; IoT gateway functions | pink
NFV Infrastructure (NFVI) | virtual compute; virtual storage; virtual network; virtualisation layer (hypervisor) | cream
Hardware resources | industry-standard servers; storage; switches | blue
NFV Management and Orchestration | orchestration; VNF life-cycle management; infrastructure management | green
:::

The key elements of the NFV architecture are:

- **Virtualized Network Function (VNF):** a software implementation of a network function that is capable of running over the NFV Infrastructure (NFVI).
- **NFV Infrastructure (NFVI):** includes the compute, network and storage resources that are virtualised. The virtualisation layer (hypervisor) sits between the hardware and the VNFs.
- **NFV Management and Orchestration:** focuses on all virtualisation-specific management tasks. It covers the orchestration and life-cycle management of the physical and/or software resources that support the infrastructure virtualisation, and the life-cycle management of VNFs.

**Example: virtualising the home gateway.** A home network usually has a residential gateway box that provides DHCP, NAT, firewall, and routing. With NFV, these functions run as **VNFs in the service provider's data centre**, and the box at home becomes a simple, cheap bridge. The provider can upgrade, scale or add services (parental control, IoT device management) in software, without visiting the home.

## 2.4.3 How SDN and NFV help IoT

| IoT need | How SDN helps | How NFV helps |
|---|---|---|
| Huge number of devices and traffic flows | Central controller programs flows for many devices from one place | Network functions scale out on standard servers as load grows |
| Dynamic, changing deployments | Network can be reprogrammed through open APIs without touching each switch | New functions (firewall, gateway) are deployed as software in minutes |
| Different traffic priorities (alarms vs routine data) | QoS and routing applications run on the controller | Dedicated VNFs (e.g. a filtering or caching function) per application |
| Lower cost | Simple, cheap forwarding devices | No dedicated hardware appliances; IoT gateway functions run as VNFs |

# 2.5 Need for IoT Systems Management

Managing multiple devices within a single system requires advanced management capabilities. IoT systems may have complex software, hardware and deployment designs, including sensors, actuators, software and network resources, data collection and analysis services, and user interfaces. They can have distributed deployments with many devices in different places. The need for management capabilities for IoT systems comes from the following:

- **Automating configuration:** IoT system management capabilities can help in automating the system configuration. Automation becomes necessary when the system has a large number of devices of the same type that need the same configuration.
- **Monitoring operational and statistical data:** operational data is related to the system's operating parameters and is collected by the system at runtime. Statistical data describes the system's performance (for example CPU and memory usage). Management systems can help in monitoring both.
- **Improved reliability:** a management system that allows validating the system configurations before they are put into effect can help in improving the system reliability.
- **System-wide configuration:** for IoT systems that consist of multiple devices or nodes, ensuring system-wide configuration can be critical for correct functioning. Management approaches in which each device is configured separately (for example through a web interface) can lead to partial or inconsistent configuration. **Transactional** changes, which are committed on all devices or rolled back on all devices, avoid this.
- **Multiple system configurations:** for some systems it may be desirable to have multiple valid configurations that are applied at different times or in certain conditions.
- **Retrieving and reusing configurations:** management systems that can retrieve configurations from devices help in reusing them for other devices of the same type. For example, for an IoT system with multiple devices and requirements, the configuration of one device can be retrieved and applied to others.

# 2.6 Simple Network Management Protocol (SNMP)

**SNMP** is a well-known and widely used network management protocol that allows **monitoring and configuring network devices** such as routers, switches, servers and printers. SNMP components include:

- **Network Management Station (NMS):** the management application that executes SNMP commands to monitor and configure the managed device.
- **Managed device:** the device being managed. It contains the **Management Information Base (MIB)**, which holds all the information about the device attributes to be managed. MIBs use the **Structure of Management Information (SMI)** notation to define the managed objects. A MIB is a collection of managed objects organised in a tree and identified by **object identifiers (OIDs)**.
- **SNMP agent:** runs on the managed device and responds to requests from the NMS. It can also send **traps** (unsolicited notifications) to the NMS when something important happens.

:::fig SNMP: manager, agent and MIB
type: seq
lanes: NMS (manager) | management application | blue, SNMP agent | on managed device | cream, MIB | managed objects (OIDs) | green
NMS (manager) -> SNMP agent : GetRequest (OID)
SNMP agent -> MIB : read object
SNMP agent --> NMS (manager) : GetResponse (value)
NMS (manager) -> SNMP agent : SetRequest (OID = value)
SNMP agent -> MIB : write object
SNMP agent --> NMS (manager) : Trap (event notification)
:::

| SNMP operation | Sent by | Purpose |
|---|---|---|
| GetRequest / GetNextRequest | Manager | Read the value of one object / the next object in the MIB tree |
| GetBulkRequest | Manager (SNMPv2 and later) | Read large tables of data efficiently |
| SetRequest | Manager | Change the value of a writable object (configuration) |
| Response | Agent | Return the requested values or the result of a set |
| Trap / Inform | Agent | Notify the manager of an event (Inform is acknowledged) |

## 2.6.1 Limitations of SNMP

SNMP was designed mainly for **monitoring**, and it has limitations that make it unsuitable for configuring modern IoT systems:

- **Stateless:** SNMP is stateless in nature, and each SNMP request contains all the information to process the request. The application needs to be intelligent to manage the device.
- **Connectionless (UDP):** SNMP is a connectionless protocol that uses UDP as the transport protocol, making it unreliable because there is no support for acknowledgement of requests.
- **Few writable objects:** MIBs often lack writable objects, without which device configuration is not possible using SNMP.
- **Configuration vs state data:** it is difficult to differentiate between configuration and state data in MIBs.
- **Retrieving configuration:** retrieving the current configuration from a device can be difficult with SNMP.
- **Weak security in early versions:** earlier versions of SNMP (v1 and v2c) did not have strong security features (community strings are sent in clear text). SNMPv3 added authentication and encryption.

# 2.7 Network Operator Requirements

To address the limitations of SNMP, network operators listed the requirements that a better management protocol should meet (documented by the IETF in RFC 3535):

| Requirement | Meaning |
|---|---|
| Ease of use | Management should be easy for operators to use |
| Distinction between configuration and state data | The protocol must clearly separate configuration data (set by the operator) from state data (operational status, statistics) |
| Fetch configuration and state data separately | It should be possible to fetch only configuration, only state, or both, and to compare across devices |
| Configuration of the network as a whole | Operators should be able to configure the whole network, not device by device |
| Configuration transactions across devices | Changes across multiple devices must be applied as a transaction: all succeed or all are rolled back |
| Configuration deltas | It should be possible to generate the operations needed to go from one configuration to another; devices should apply only the changes |
| Dump and restore configurations | Configurations can be saved and restored easily |
| Configuration validation | Configurations can be validated before they are applied |
| Configuration database schemas | Standardised database schemas for configuration data across devices |
| Comparing configurations | Devices should not re-arrange data, so that text tools like diff can compare configurations |
| Role-based access control | Access is granted to users based on their roles |
| Consistency of access control lists | Access control lists across devices stay consistent |
| Multiple configuration sets | Support for multiple configurations (e.g. running and startup) and switching between them |
| Data-oriented and task-oriented access control | Access control should cover both specific data items and specific tasks |

# 2.8 NETCONF

**Network Configuration Protocol (NETCONF)** is a **session-based network management protocol**. NETCONF allows **retrieving state or configuration data** and **manipulating configuration data** on network devices. NETCONF works on **SSH** as the secure transport protocol, and all messages are encoded in **XML**. It uses a client-server model: the **NETCONF client** is the management application and the **NETCONF server** runs on the managed (IoT) device.

NETCONF is conceptually partitioned into four layers:

:::fig NETCONF protocol layers
type: layers
labelw: 120
Content layer | configuration data; notification data (modelled with YANG) | pink
Operations layer | get; get-config; edit-config; copy-config; delete-config; lock; unlock; close-session; kill-session | cream
RPC (messages) layer | rpc; rpc-reply; notification (XML-encoded) | green
Transport layer | SSH (secure, connection-oriented, reliable) | blue
:::

- **Transport layer:** NETCONF is designed to run over a secure, connection-oriented transport protocol (SSH). This provides authentication, data integrity, confidentiality and reliable, in-order delivery, which SNMP over UDP could not offer.
- **RPC layer:** provides a simple, transport-independent framing mechanism for encoding remote procedure calls. Requests are sent in `<rpc>` elements and responses come back in `<rpc-reply>` elements.
- **Operations layer:** defines a set of base protocol operations invoked as RPC methods with XML-encoded parameters.
- **Content layer:** the configuration and notification data itself. NETCONF does not define the content; it is defined by **data models written in YANG**.

## 2.8.1 NETCONF datastores and operations

NETCONF works with **configuration datastores**. A datastore is a complete set of configuration data needed to bring a device from its initial default state to a desired operational state. The **running** datastore holds the configuration currently active on the device. Devices may also support a **startup** datastore (loaded at boot) and a **candidate** datastore (a scratch-pad where changes are prepared and then committed to running).

| Operation | Description |
|---|---|
| connect | Connect to a NETCONF server (opens a session) |
| get | Retrieve the running configuration **and** device state information |
| get-config | Retrieve all or part of a specified configuration datastore |
| edit-config | Load all or part of a configuration into the specified datastore (merge, replace, create, delete) |
| copy-config | Create or replace an entire configuration datastore with another |
| delete-config | Delete a configuration datastore (the running datastore cannot be deleted) |
| lock / unlock | Lock (or unlock) an entire datastore so that no other client can change it during a transaction |
| close-session | Gracefully terminate the NETCONF session |
| kill-session | Forcefully terminate another NETCONF session |

NETCONF supports **transactions**: a set of changes is applied completely or not at all, and changes across several devices can be coordinated (lock, edit candidate, validate, commit, unlock). This meets the operator requirements that SNMP could not.

An example NETCONF exchange that reads the running configuration of an interface:

```
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <get-config>
    <source><running/></source>
    <filter type="subtree">
      <interfaces><interface><name>eth0</name></interface></interfaces>
    </filter>
  </get-config>
</rpc>

<rpc-reply message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <data>
    <interfaces><interface><name>eth0</name><mtu>1500</mtu></interface></interfaces>
  </data>
</rpc-reply>
```

# 2.9 YANG

**YANG** is a **data modelling language** used to model the **configuration and state data** manipulated by the NETCONF protocol. YANG modules contain the definitions of the configuration data, state data, RPC calls that can be issued, and the format of the notifications. YANG modules define the data exchanged between the NETCONF client and server. A YANG module can be translated into an equivalent XML syntax called **YIN**.

A module comprises a number of **leaf nodes** organised into a hierarchical tree structure. The main node types are:

| YANG node | Description |
|---|---|
| leaf | A single value of a particular type; has no child nodes |
| leaf-list | A sequence of leaf nodes (a list of values of the same type) |
| container | Groups related nodes in a subtree; has only child nodes and no value of its own |
| list | A sequence of list entries; each entry is like a container and is uniquely identified by its **key** |

YANG has **built-in data types** such as binary, bits, boolean, decimal64, empty, enumeration, int8 to int64, uint8 to uint64, string, union, leafref and identityref, and allows **derived types** using `typedef`. Data nodes are marked `config true` (configuration data, which can be written) or `config false` (state data, read-only). Constraints such as ranges, patterns and `must` expressions let the server validate configurations.

An example YANG module for a simple IoT light controller (configuration: mode and brightness; state: current light level):

```
module smart-light {
  namespace "http://example.com/ns/smart-light";
  prefix sl;

  typedef mode-type {
    type enumeration { enum auto; enum manual; }
  }

  container light {
    leaf mode       { type mode-type; default auto; }        // configuration
    leaf brightness { type uint8 { range "0..100"; } }        // configuration
    leaf state      { type boolean; config false; }           // state data
    leaf lux-level  { type uint16; config false; }            // state data
  }

  rpc toggle {
    description "Switch the light on or off.";
  }

  notification dark-detected {
    leaf lux-level { type uint16; }
  }
}
```

# 2.10 IoT Systems Management with NETCONF-YANG

The generic approach of IoT device management with NETCONF-YANG has the following components:

:::fig IoT device management with NETCONF-YANG
type: hub
lefttitle: Management side
righttitle: IoT device side
left: Management system, Management API, NETCONF client
center: NETCONF server | transaction manager; rollback manager | cream
center: Data model manager | YANG models; configuration validator | green
center: Configuration database | configuration + operational data | lav
right: Configuration API, Data provider API, Device applications
:::

- **Management system:** the operator uses a management system to send NETCONF messages to configure the IoT device, and receives state information and notifications from the device as NETCONF messages.
- **Management API:** allows management applications to start NETCONF sessions.
- **Transaction manager:** executes all the NETCONF transactions and ensures that the **ACID properties** (atomicity, consistency, isolation, durability) hold for the transactions.
- **Rollback manager:** responsible for generating all the transactions necessary to roll back a current configuration to its original state.
- **Data model manager:** keeps track of all the YANG data models and the corresponding managed objects. It also keeps track of the applications that provide data for each part of a data model.
- **Configuration validator:** checks whether the resulting configuration after applying a transaction would be a valid configuration.
- **Configuration database:** contains both the configuration and the operational data.
- **Configuration API:** applications on the IoT device use it to read configuration data from the configuration datastore and write operational data to the operational datastore.
- **Data provider API:** applications on the IoT device can register for callbacks for various events using the data provider API. Through it, the applications can report statistics and operational data.

## 2.10.1 Netopeer tools

**Netopeer** is a set of open-source NETCONF tools built on the **libnetconf** library. It includes **Netopeer-server** (a NETCONF server), **Netopeer-agent** (the NETCONF protocol agent running as an SSH/TLS subsystem), **Netopeer-cli** (a command-line NETCONF client), **Netopeer-manager** (used to manage the YANG and libnetconf transAPI modules on the server) and **Netopeer-configurator** (used to configure the server).

## 2.10.2 Steps for IoT device management with NETCONF-YANG

:::fig Steps for IoT device management with NETCONF-YANG (Netopeer)
type: steps
cols: 3
Create YANG model | define configuration and state data of the device | blue
Generate TransAPI module | compile the YANG model with lnctool (Netopeer) | cream
Fill in device code | write management code in the TransAPI callbacks | green
Build callbacks | compile the callbacks C file into a library (.so) | green
Load into server | load YANG + TransAPI modules with Netopeer-manager | cream
Manage with CLI | operator sends NETCONF commands with Netopeer-cli | pink
:::

1. Create a **YANG model** of the system that defines the configuration and state data of the system.
2. Compile the YANG model with the **lnctool** (which comes with libnetconf) to generate the **TransAPI module**.
3. Fill in the IoT device management code in the TransAPI module (callbacks that run when configuration changes).
4. Build the callbacks C file to generate the **library file** (.so).
5. Load the YANG module and the TransAPI module into the **Netopeer server** using the Netopeer-manager tool.
6. The operator can now connect from the management system to the Netopeer server using **Netopeer-cli** and send NETCONF commands (get, get-config, edit-config) to manage the device.

| Feature | SNMP | NETCONF-YANG |
|---|---|---|
| Transport | UDP (connectionless, unreliable) | SSH over TCP (secure, reliable) |
| Encoding | ASN.1 / BER | XML |
| Data model | MIB (SMI) | YANG modules |
| Configuration vs state | Hard to tell apart | Clearly separated (config true / false) |
| Transactions | No | Yes: lock, edit, validate, commit, rollback |
| Validation before applying | No | Yes (configuration validator, candidate datastore) |
| Main use | Monitoring (reads, traps) | Configuration management of devices and whole systems |

# Quick Revision

:::panel
- M2M: networking of machines for remote monitoring, control and data exchange. Architecture: M2M area network (ZigBee, ModBus, M-Bus, PLC, 6LoWPAN), communication network (IP), M2M gateway (protocol translation), application domain.
- IoT vs M2M: IP protocols above network layer vs proprietary/non-IP; heterogeneous things vs homogeneous machines; software vs hardware emphasis; cloud vs on-premises data; cloud apps vs on-premises apps.
- Conventional networks: control + data plane in every device, complex, high management overhead, limited scalability.
- SDN: separate control and data planes; centralised controller; northbound open APIs; southbound OpenFlow. Flow entry = match fields + counters + actions; table miss → controller.
- NFV: virtualise network functions on standard servers. VNF, NFVI, NFV management and orchestration. Example: virtualised home gateway. Complementary to SDN.
- Need for management: automating configuration, monitoring operational and statistical data, reliability, system-wide configuration, multiple configurations, retrieve and reuse.
- SNMP: NMS, managed device with MIB, agent; limitations: stateless, UDP, few writable objects, config vs state unclear, hard to retrieve config, weak early security.
- NETCONF: session-based, SSH, XML; layers transport / RPC / operations / content; datastores running, startup, candidate; operations get, get-config, edit-config, copy-config, delete-config, lock, unlock, close-session, kill-session; transactions.
- YANG: data modelling language for NETCONF; leaf, leaf-list, container, list; config true/false; YIN = XML form.
- NETCONF-YANG management: management system and API, transaction manager (ACID), rollback manager, data model manager, configuration validator, configuration database, configuration API, data provider API. Netopeer steps: YANG model → lnctool TransAPI → fill code → build .so → load with Netopeer-manager → manage with Netopeer-cli.
:::

# 2.11 Important Exam Questions

:::panel
1. What is M2M? With a neat diagram, explain the M2M system architecture.
2. Differentiate between IoT and M2M with respect to protocols, devices, emphasis, data collection and applications.
3. What are the limitations of conventional network architecture? Explain the SDN architecture and its key elements.
4. Explain the OpenFlow switch and the structure of a flow table entry.
5. What is NFV? Explain the NFV architecture with an example. How are SDN and NFV useful for IoT?
6. Explain the need for IoT systems management.
7. Explain SNMP with its components. What are the limitations of SNMP for IoT system management?
8. List and explain the network operator requirements for a management protocol.
9. Explain the NETCONF protocol: its layers, datastores and operations.
10. What is YANG? Explain the YANG node types with an example module.
11. With a neat diagram, explain IoT systems management with NETCONF-YANG.
12. List the steps for IoT device management using NETCONF-YANG with the Netopeer tools.
:::
