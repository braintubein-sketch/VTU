---
code: BDS402
subject: Computer Networks and Security
scheme: VTU 2022 Scheme
module: 1
title: Introduction, Physical Layer and Application Protocols
syllabus: Introduction: network applications, network hardware, network software, reference models: OSI, TCP/IP, Internet, connection-oriented networks: X.25, frame relay. The Physical Layer: theoretical basis for communication, guided transmission media, wireless transmission. The Web and HTTP: overview of HTTP, non-persistent and persistent connections, HTTP message format, user-server interaction: cookies, web caching, the conditional GET. File transfer: FTP commands and replies. Electronic mail in the Internet: SMTP.
---

# 1.1 Uses of Computer Networks

A **computer network** is a collection of autonomous computers interconnected by a single technology. Two computers are **interconnected** if they can exchange information. In a **distributed system**, on the other hand, a collection of independent computers appears to its users as one coherent system; it is software built on top of a network.

## 1.1.1 Business applications

- **Resource sharing:** programs, equipment and data are available to anyone on the network, whatever the place of the resource and of the user. Example: one laser printer for a whole office.
- **Information sharing:** customer records, stock and accounts are kept on powerful **servers**. The employees use simpler machines, the **clients**. A **VPN (virtual private network)** joins the networks of different sites into one extended network.
- **Communication:** e-mail, IP telephony (**VoIP**), video conferences and desktop sharing.
- **E-commerce:** buying from suppliers and selling to customers electronically.

:::fig The client-server model: a request and a reply
type: draw
size: 460 69
poly 305 35 304.6 37.9 303.4 40.8 301.3 43.7 298.5 46.4 295 49 290.7 51.5 285.7 53.7 280.2 55.8 274.1 57.7 267.5 59.2 260.5 60.6 253.2 61.6 245.6 62.4 237.8 62.8 230 63 222.2 62.8 214.4 62.4 206.8 61.6 199.5 60.6 192.5 59.2 185.9 57.7 179.8 55.8 174.3 53.7 169.3 51.5 165 49 161.5 46.4 158.7 43.7 156.6 40.8 155.4 37.9 155 35 155.4 32.1 156.6 29.2 158.7 26.3 161.5 23.6 165 21 169.3 18.5 174.3 16.3 179.8 14.2 185.9 12.3 192.5 10.8 199.5 9.4 206.8 8.4 214.4 7.6 222.2 7.2 230 7 237.8 7.2 245.6 7.6 253.2 8.4 260.5 9.4 267.5 10.8 274.1 12.3 280.2 14.2 285.7 16.3 290.7 18.5 295 21 298.5 23.6 301.3 26.3 303.4 29.2 304.6 32.1 thin fill=cream
text 230 32.4 "network" center bold size=7.6
poly 23 18 97 18 97 52 23 52 thin fill=blue
text 60 36.7 "client" center bold size=7.2
text 60 28.1 "process" center bold size=7.2
poly 363 18 437 18 437 52 363 52 thin fill=green
text 400 36.7 "server" center bold size=7.2
text 400 28.1 "process" center bold size=7.2
arrow 97.5 42 362 42 navy
arrow 362 28 97.5 28 red
text 126 47.4 "request" center size=6.8
text 334 16.4 "reply" center size=6.8
:::

## 1.1.2 Home, mobile and social aspects

- **Access to remote information:** web pages, newspapers, digital libraries.
- **Peer-to-peer communication:** every person can communicate with any other person; there is no fixed division into clients and servers (BitTorrent).
- **Person-to-person communication:** instant messages, social networks.
- **Electronic commerce:** the common forms have short names.

| Form | Meaning | Example |
|---|---|---|
| **B2C** | Business to consumer | Ordering books online |
| **B2B** | Business to business | A car maker orders tyres from a supplier |
| **G2C** | Government to consumer | Filing income tax returns online |
| **C2C** | Consumer to consumer | Selling a used cycle online |
| **P2P** | Peer to peer | Sharing music files |

- **Entertainment** (video on demand, games) and **ubiquitous computing** (smart meters, sensors in the home).
- **Mobile users:** notebooks and phones with wireless access, GPS, mobile payment (NFC), sensor networks. *Wireless* and *mobile* are not the same: a desktop PC with Wi-Fi is wireless but not mobile.
- **Social issues:** network neutrality, privacy (cookies, profiles), copyright, phishing and spam.

# 1.2 Network Hardware

Networks are classified by **transmission technology** and by **scale**.

- **Broadcast links:** one communication channel is shared by all the machines. A packet has an address field. Sending to all is **broadcasting**; sending to a group is **multicasting**.
- **Point-to-point links** connect individual pairs of machines. Transmission with exactly one sender and one receiver is **unicasting**.

| Distance between processors | Located in the same | Type of network |
|---|---|---|
| 1 m | Square metre | Personal area network (PAN) |
| 10 m to 1 km | Room, building, campus | Local area network (LAN) |
| 10 km | City | Metropolitan area network (MAN) |
| 100 km to 1000 km | Country, continent | Wide area network (WAN) |
| 10 000 km | Planet | The Internet |

## 1.2.1 PAN, LAN and MAN

- **PAN:** devices communicate over the range of a person. **Bluetooth** connects a phone (the **master**) with a headset or watch (the **slaves**).
- **LAN:** a private network in one building. **Wireless LAN (IEEE 802.11, Wi-Fi):** each computer talks to an **access point (AP)**. **Wired LAN (IEEE 802.3, Ethernet):** each computer has a point-to-point link to a **switch**; the speed is 100 Mbps to 10 Gbps, with low delay and few errors. A large LAN may be divided into **virtual LANs (VLANs)**.
- **MAN:** covers a city. The best example is the cable television network, which also gives Internet access. IEEE 802.16 (WiMAX) is a wireless MAN.

:::fig Four ways to connect the computers of a network
type: draw
size: 460 111.6
line 10 61.6 108 61.6 thick
line 20 61.6 20 85.6 thin
circle 20 85.6 8 thin fill=blue
text 20 83 "" center bold size=6.4
line 46 61.6 46 37.6 thin
circle 46 37.6 8 thin fill=blue
text 46 35 "" center bold size=6.4
line 72 61.6 72 85.6 thin
circle 72 85.6 8 thin fill=blue
text 72 83 "" center bold size=6.4
line 98 61.6 98 37.6 thin
circle 98 37.6 8 thin fill=blue
text 98 35 "" center bold size=6.4
arrow 165.5 90.9 146.1 76.8 navy
arrow 142.1 64.5 149.5 41.7 navy
arrow 160 34.1 184 34.1 navy
arrow 194.5 41.7 201.9 64.5 navy
arrow 197.9 76.8 178.5 90.9 navy
circle 172 95.6 8 thin fill=blue
text 172 93 "" center bold size=6.4
circle 139.664 72.1 8 thin fill=blue
text 139.7 69.5 "" center bold size=6.4
circle 152.015 34.1 8 thin fill=blue
text 152 31.5 "" center bold size=6.4
circle 191.985 34.1 8 thin fill=blue
text 192 31.5 "" center bold size=6.4
circle 204.336 72.1 8 thin fill=blue
text 204.3 69.5 "" center bold size=6.4
line 288 61.6 288 97.6 navy
circle 288 97.6 8 thin fill=blue
text 288 95 "" center bold size=6.4
line 288 61.6 253.8 72.7 navy
circle 253.762 72.7 8 thin fill=blue
text 253.8 70.1 "" center bold size=6.4
line 288 61.6 266.8 32.5 navy
circle 266.84 32.5 8 thin fill=blue
text 266.8 29.9 "" center bold size=6.4
line 288 61.6 309.2 32.5 navy
circle 309.16 32.5 8 thin fill=blue
text 309.2 29.9 "" center bold size=6.4
line 288 61.6 322.2 72.7 navy
circle 322.238 72.7 8 thin fill=blue
text 322.2 70.1 "" center bold size=6.4
poly 271 54.1 305 54.1 305 69.1 271 69.1 thin fill=cream
text 288 59.4 "switch" center bold size=6.2
line 367.8 72.7 402 97.6 thin
line 380.8 32.5 402 97.6 thin
line 380.8 32.5 367.8 72.7 thin
line 423.2 32.5 402 97.6 thin
line 423.2 32.5 367.8 72.7 thin
line 423.2 32.5 380.8 32.5 thin
line 436.2 72.7 402 97.6 thin
line 436.2 72.7 367.8 72.7 thin
line 436.2 72.7 380.8 32.5 thin
line 436.2 72.7 423.2 32.5 thin
circle 402 97.6 8 thin fill=blue
text 402 95 "" center bold size=6.4
circle 367.762 72.7 8 thin fill=blue
text 367.8 70.1 "" center bold size=6.4
circle 380.84 32.5 8 thin fill=blue
text 380.8 29.9 "" center bold size=6.4
circle 423.16 32.5 8 thin fill=blue
text 423.2 29.9 "" center bold size=6.4
circle 436.238 72.7 8 thin fill=blue
text 436.2 70.1 "" center bold size=6.4
text 59 7 "(a) bus" center bold size=7
text 172 7 "(b) ring" center bold size=7
text 288 7 "(c) star" center bold size=7
text 402 7 "(d) mesh" center bold size=7
:::

| Topology | Advantage | Disadvantage |
|---|---|---|
| **Bus** | Little cable, simple | One break stops the network; collisions |
| **Ring** | Equal access, no collisions | A failed node breaks the ring |
| **Star** | Easy to add and to repair | The central switch is a single point of failure |
| **Mesh** | Very reliable, private links | n(n − 1)/2 cables |

:::note Example 1 (cables of a mesh)
How many links are needed to connect 8 computers (a) in a full mesh and (b) in a star with a switch? How many ports has each computer in the mesh?
(a) n(n − 1)/2 = 8 × 7/2 = **28 links**, and each computer needs n − 1 = **7 ports**. (b) **8 links**.
:::

## 1.2.2 WAN and internetworks

A **WAN** spans a country or a continent. The machines that run user programs are the **hosts**. The rest of the network is the **communication subnet**, which carries messages from host to host. It has two parts:

- **transmission lines** move the bits between machines (copper, fibre, radio);
- **switching elements (routers)** connect two or more lines and choose the outgoing line for each packet.

:::fig A WAN: hosts, routers and transmission lines (the subnet)
type: draw
size: 460 143
poly 375 72 374.2 78.8 371.8 85.5 367.9 92.1 362.5 98.4 355.6 104.5 347.3 110.2 337.8 115.5 327 120.3 315.2 124.6 302.5 128.3 289 131.4 274.8 133.8 260.1 135.6 245.2 136.6 230 137 214.8 136.6 199.9 135.6 185.2 133.8 171 131.4 157.5 128.3 144.8 124.6 133 120.3 122.2 115.5 112.7 110.2 104.4 104.5 97.5 98.4 92.1 92.1 88.2 85.5 85.8 78.8 85 72 85.8 65.2 88.2 58.5 92.1 51.9 97.5 45.6 104.4 39.5 112.7 33.8 122.2 28.5 133 23.7 144.8 19.4 157.5 15.7 171 12.6 185.2 10.2 199.9 8.4 214.8 7.4 230 7 245.2 7.4 260.1 8.4 274.8 10.2 289 12.6 302.5 15.7 315.2 19.4 327 23.7 337.8 28.5 347.3 33.8 355.6 39.5 362.5 45.6 367.9 51.9 371.8 58.5 374.2 65.2 thin fill=grey
line 130 100 230 116 navy
line 230 116 330 100 navy
line 130 100 130 44 navy
line 130 44 230 28 navy
line 230 28 330 44 navy
line 330 100 330 44 navy
line 230 116 230 28 navy
circle 130 100 10 thin fill=cream
text 130 97.4 "A" center bold size=6.8
circle 230 116 10 thin fill=cream
text 230 113.4 "B" center bold size=6.8
circle 330 100 10 thin fill=cream
text 330 97.4 "C" center bold size=6.8
circle 130 44 10 thin fill=cream
text 130 41.4 "D" center bold size=6.8
circle 230 28 10 thin fill=cream
text 230 25.4 "E" center bold size=6.8
circle 330 44 10 thin fill=cream
text 330 41.4 "F" center bold size=6.8
line 75.5 100 119.5 100 navy
poly 15 91 75 91 75 109 15 109 thin fill=blue
text 45 97.6 "host H1" center bold size=6.8
line 340.5 44 384.5 44 navy
poly 385 35 445 35 445 53 385 53 thin fill=green
text 415 41.6 "host H2" center bold size=6.8
text 230 69.4 "" center size=7.2
text 160 69.4 "subnet" center italic size=7.2
text 400 111.4 "circles: routers" center size=6.8
:::

Hosts and routers are often owned by different people: an **Internet service provider (ISP)** operates the subnet for its customers. How the network chooses a path is the **routing algorithm**; how each router decides where to send a packet next is the **forwarding algorithm**.

An **internetwork (internet)** is a collection of interconnected networks. A machine that connects two or more networks and translates between them is a **gateway**. *The Internet* (capital I) is one specific worldwide internet.

# 1.3 Network Software

## 1.3.1 Protocol hierarchies

Networks are organized as a stack of **layers**. Each layer offers services to the layer above and hides the details of how they are implemented.

- **Protocol:** an agreement between the communicating parties on how communication is to proceed.
- **Peers:** the entities in the same layer on different machines.
- **Interface:** lies between each pair of adjacent layers. It defines which operations and services the lower layer makes available to the upper one.
- **Network architecture:** the set of layers and protocols.
- **Protocol stack:** the list of protocols used by a system, one protocol per layer.

:::fig Layers, protocols and interfaces
type: draw
size: 460 194.9
poly 70 158.5 150 158.5 150 176.5 70 176.5 thin fill=blue
text 110 164.9 "Layer 5" center bold size=7.2
poly 310 158.5 390 158.5 390 176.5 310 176.5 thin fill=blue
text 350 164.9 "Layer 5" center bold size=7.2
line 150.5 167.5 309.5 167.5 dash
text 230 171.4 "layer 5 protocol" center size=6.8
arrow 104 158 104 145 navy
arrow 356 145 356 158 navy
text 62 148.9 "layer 4/5 interface" center italic size=6.2
poly 70 126.5 150 126.5 150 144.5 70 144.5 thin fill=green
text 110 132.9 "Layer 4" center bold size=7.2
poly 310 126.5 390 126.5 390 144.5 310 144.5 thin fill=green
text 350 132.9 "Layer 4" center bold size=7.2
line 150.5 135.5 309.5 135.5 dash
text 230 139.4 "layer 4 protocol" center size=6.8
arrow 104 126 104 113 navy
arrow 356 113 356 126 navy
text 62 116.9 "layer 3/4 interface" center italic size=6.2
poly 70 94.5 150 94.5 150 112.5 70 112.5 thin fill=cream
text 110 100.9 "Layer 3" center bold size=7.2
poly 310 94.5 390 94.5 390 112.5 310 112.5 thin fill=cream
text 350 100.9 "Layer 3" center bold size=7.2
line 150.5 103.5 309.5 103.5 dash
text 230 107.4 "layer 3 protocol" center size=6.8
arrow 104 94 104 81 navy
arrow 356 81 356 94 navy
text 62 84.9 "layer 2/3 interface" center italic size=6.2
poly 70 62.5 150 62.5 150 80.5 70 80.5 thin fill=pink
text 110 68.9 "Layer 2" center bold size=7.2
poly 310 62.5 390 62.5 390 80.5 310 80.5 thin fill=pink
text 350 68.9 "Layer 2" center bold size=7.2
line 150.5 71.5 309.5 71.5 dash
text 230 75.4 "layer 2 protocol" center size=6.8
arrow 104 62 104 49 navy
arrow 356 49 356 62 navy
text 62 52.9 "layer 1/2 interface" center italic size=6.2
poly 70 30.5 150 30.5 150 48.5 70 48.5 thin fill=lav
text 110 36.9 "Layer 1" center bold size=7.2
poly 310 30.5 390 30.5 390 48.5 310 48.5 thin fill=lav
text 350 36.9 "Layer 1" center bold size=7.2
line 150.5 39.5 309.5 39.5 dash
text 230 43.4 "layer 1 protocol" center size=6.8
poly 70 7 390 7 390 20 70 20 thin fill=grey
text 230 11 "physical medium" center size=7
arrow 110 30 110 20.5 navy
arrow 350 20.5 350 30 navy
text 110 182.9 "host 1" center bold size=7.4
text 350 182.9 "host 2" center bold size=7.4
:::

No data are transferred directly from layer n on one machine to layer n on another. Each layer passes data and control information to the layer immediately below, until the **physical medium** is reached.

**An analogy.** The manager of a firm in Bengaluru writes to a manager in Tokyo. The text is given to a translator, who writes it in English; then to a secretary, who sends it by e-mail. In Tokyo the steps are done in the opposite order. The secretaries may change from e-mail to a courier without telling the managers: the layers are **independent**.

:::fig Each layer adds its own header (encapsulation)
type: draw
size: 460 123.6
text 20 107 "layer 5" left bold size=7
poly 105 101.6 195 101.6 195 117.6 105 117.6 thin fill=blue
text 150 107.2 "M" center bold size=6.8
arrow 140 100.6 140 88.6 thin
text 20 77 "layer 4" left bold size=7
poly 95 71.6 115 71.6 115 87.6 95 87.6 thin fill=green
text 105 77.2 "H4" center bold size=6.8
poly 115 71.6 205 71.6 205 87.6 115 87.6 thin fill=blue
text 160 77.2 "M" center bold size=6.8
arrow 140 70.6 140 58.6 thin
text 20 47 "layer 3" left bold size=7
poly 85 41.6 105 41.6 105 57.6 85 57.6 thin fill=cream
text 95 47.2 "H3" center bold size=6.8
poly 105 41.6 125 41.6 125 57.6 105 57.6 thin fill=green
text 115 47.2 "H4" center bold size=6.8
poly 125 41.6 175 41.6 175 57.6 125 57.6 thin fill=blue
text 150 47.2 "M1" center bold size=6.8
poly 255 41.6 275 41.6 275 57.6 255 57.6 thin fill=cream
text 265 47.2 "H3" center bold size=6.8
poly 275 41.6 315 41.6 315 57.6 275 57.6 thin fill=blue
text 295 47.2 "M2" center bold size=6.8
arrow 140 40.6 140 28.6 thin
text 20 17 "layer 2" left bold size=7
poly 65 11.6 85 11.6 85 27.6 65 27.6 thin fill=pink
text 75 17.2 "H2" center bold size=6.8
poly 85 11.6 105 11.6 105 27.6 85 27.6 thin fill=cream
text 95 17.2 "H3" center bold size=6.8
poly 105 11.6 125 11.6 125 27.6 105 27.6 thin fill=green
text 115 17.2 "H4" center bold size=6.8
poly 125 11.6 175 11.6 175 27.6 125 27.6 thin fill=blue
text 150 17.2 "M1" center bold size=6.8
poly 175 11.6 195 11.6 195 27.6 175 27.6 thin fill=pink
text 185 17.2 "T2" center bold size=6.8
poly 240 11.6 260 11.6 260 27.6 240 27.6 thin fill=pink
text 250 17.2 "H2" center bold size=6.8
poly 260 11.6 280 11.6 280 27.6 260 27.6 thin fill=cream
text 270 17.2 "H3" center bold size=6.8
poly 280 11.6 320 11.6 320 27.6 280 27.6 thin fill=blue
text 300 17.2 "M2" center bold size=6.8
poly 320 11.6 340 11.6 340 27.6 320 27.6 thin fill=pink
text 330 17.2 "T2" center bold size=6.8
arrow 286 40.6 286 28.6 thin
text 270 107 "message" left italic size=6.8
text 270 77 "one segment with a sequence number" left italic size=6.8
text 345 47 "two packets with addresses" left italic size=6.8
text 350 17 "two frames with" left italic size=6.8
text 350 7 "header and trailer" left italic size=6.8
:::

:::note Example 2 (header overhead)
An application sends a message of 1000 bytes. Each of the 5 layers adds a header of 20 bytes, except the physical layer. What fraction of the line capacity is used for headers?
Headers: 4 × 20 = 80 bytes. Total: 1080 bytes. Overhead = 80/1080 = **7.4%**. For a message of 100 bytes it is 80/180 = 44%: short messages are inefficient.
:::

## 1.3.2 Design issues for the layers

- **Reliability:** finding errors (**error detection**), correcting them (**error correction**), and finding a working path (**routing**).
- **Evolution of the network:** protocol layering, **addressing** or naming, internetworking, **scalability**.
- **Resource allocation:** **statistical multiplexing** (sharing according to demand), **flow control** (a fast sender must not swamp a slow receiver), **congestion control** (too many packets in the network), **quality of service** (real-time delivery).
- **Security:** confidentiality, authentication and integrity.

## 1.3.3 Connection-oriented and connectionless service

- **Connection-oriented service** is modelled after the telephone: establish a connection, use it, release it. The connection acts like a tube: the bits arrive in the order in which they were sent. The parties can **negotiate** parameters.
- **Connectionless service** is modelled after the postal system: each message (**datagram**) carries the full destination address and is routed independently. Messages may arrive out of order.

| Type | Service | Example |
|---|---|---|
| Connection-oriented | Reliable message stream | Pages sent to a printer, one by one |
| Connection-oriented | Reliable byte stream | Downloading a file |
| Connection-oriented | Unreliable connection | Internet phone call |
| Connectionless | Unreliable datagram | Advertisements by e-mail |
| Connectionless | Acknowledged datagram | SMS with a delivery report |
| Connectionless | Request-reply | Asking a server for a train time |

**Service primitives** are the operations available to user processes. For a simple connection-oriented service there are six: **LISTEN** (block, waiting for a connection), **CONNECT**, **ACCEPT**, **RECEIVE**, **SEND** and **DISCONNECT**.

:::fig A connection-oriented service has three phases
type: draw
size: 460 151
poly 85 125 155 125 155 145 85 145 thin fill=blue
text 120 132.4 "host 1 (client)" center bold size=7.2
line 120 125 120 7 thin
poly 305 125 375 125 375 145 305 145 thin fill=green
text 340 132.4 "host 2 (server)" center bold size=7.2
line 340 125 340 7 thin
arrow 120 111 340 105 navy
text 230 111.4 "connection request" center size=6.8
arrow 340 93 120 87 red
text 230 93.4 "accept" center size=6.8
arrow 120 73 340 67 navy
text 230 73.4 "request for data" center size=6.8
arrow 340 55 120 49 red
text 230 55.4 "reply" center size=6.8
arrow 120 35 340 29 navy
text 230 35.4 "disconnect" center size=6.8
arrow 340 19 120 13 red
text 230 19.4 "disconnect" center size=6.8
text 396 104.4 "1. set up" left bold size=7
text 396 60.4 "2. use" left bold size=7
text 396 22.4 "3. release" left bold size=7
:::

**Service and protocol are different.** A **service** is a set of primitives that a layer provides to the layer **above** it; it says nothing about the implementation. A **protocol** is a set of rules for the format and meaning of the packets exchanged by the **peers** within a layer. The protocol may be changed freely if the service stays the same.

# 1.4 Reference Models

## 1.4.1 The OSI reference model

The model was proposed by the ISO (**International Standards Organization**) and is called **OSI (Open Systems Interconnection)**. It has **seven layers**. The principles behind them: a new layer where a different abstraction is needed; each layer has a well-defined function; the boundaries keep the information flow across the interfaces small.

:::fig The OSI and the TCP/IP reference models
type: draw
size: 460 178.4
poly 45 139 155 139 155 159 45 159 thin fill=blue
text 100 146.3 "Application" center bold size=7.4
text 36 146.4 "7" center bold size=7.4
poly 45 117 155 117 155 137 45 137 thin fill=blue
text 100 124.3 "Presentation" center bold size=7.4
text 36 124.4 "6" center bold size=7.4
poly 45 95 155 95 155 115 45 115 thin fill=blue
text 100 102.3 "Session" center bold size=7.4
text 36 102.4 "5" center bold size=7.4
poly 45 73 155 73 155 93 45 93 thin fill=green
text 100 80.3 "Transport" center bold size=7.4
text 36 80.4 "4" center bold size=7.4
poly 45 51 155 51 155 71 45 71 thin fill=cream
text 100 58.3 "Network" center bold size=7.4
text 36 58.4 "3" center bold size=7.4
poly 45 29 155 29 155 49 45 49 thin fill=pink
text 100 36.3 "Data link" center bold size=7.4
text 36 36.4 "2" center bold size=7.4
poly 45 7 155 7 155 27 45 27 thin fill=pink
text 100 14.3 "Physical" center bold size=7.4
text 36 14.4 "1" center bold size=7.4
poly 195 139 305 139 305 159 195 159 thin fill=blue
text 250 146.3 "Application" center bold size=7.4
poly 195 73 305 73 305 93 195 93 thin fill=green
text 250 80.3 "Transport" center bold size=7.4
poly 195 51 305 51 305 71 195 71 thin fill=cream
text 250 58.3 "Internet" center bold size=7.4
poly 195 7 305 7 305 49 195 49 thin fill=pink
text 250 29.6 "Link" center bold size=7.4
text 250 21 "(host-to-network)" center bold size=7.4
poly 195 95 305 95 305 137 195 137 thin fill=white
text 250 113.5 "not present" center italic size=7
text 318 146.4 "HTTP, SMTP, FTP, DNS" left size=7
text 318 80.4 "TCP, UDP" left size=7
text 318 58.4 "IP, ICMP" left size=7
text 318 25.4 "Ethernet, 802.11, DSL" left size=7
text 100 166.4 "OSI model" center bold size=7.6
text 250 166.4 "TCP/IP model" center bold size=7.6
text 318 166.4 "protocols" left bold size=7.6
:::

| Layer | Function | Unit |
|---|---|---|
| **7 Application** | Protocols needed by users: web, e-mail, file transfer | Message |
| **6 Presentation** | Syntax and semantics of the information: encoding, compression, encryption | Message |
| **5 Session** | Sessions between users: dialogue control, token management, **synchronization** (checkpoints) | Message |
| **4 Transport** | Splits the data into smaller units; error-free point-to-point channel; a true **end-to-end** layer | Segment |
| **3 Network** | Controls the subnet: **routing**, congestion, connecting different networks | Packet |
| **2 Data link** | Makes a raw line appear free of transmission errors; framing, flow control; **medium access control** sublayer | Frame |
| **1 Physical** | Transmits raw bits: voltages, bit time, connectors, simplex or duplex | Bit |

Layers 1 to 3 are **chained**: they run between each machine and its immediate neighbours. Layers 4 to 7 are **end-to-end**.

## 1.4.2 The TCP/IP reference model

It was developed for the **ARPANET**. The goals were to connect multiple networks and to survive the loss of subnet hardware. It has four layers:

- **Link layer:** describes what links such as serial lines and Ethernet must do for the connectionless internet layer. It is an interface rather than a real layer.
- **Internet layer:** the hosts inject packets into any network and the packets travel independently to the destination. The protocol is **IP**, with the companion **ICMP**.
- **Transport layer:** **TCP** (reliable, connection-oriented byte stream with flow control) and **UDP** (unreliable, connectionless; for client-server queries, speech and video).
- **Application layer:** all the higher-level protocols: TELNET, FTP, SMTP, DNS, HTTP, RTP.

## 1.4.3 Comparison and critique

| Point | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 |
| Services, interfaces, protocols | Clearly separated | Not clearly separated |
| What came first | The model, then the protocols | The protocols, then the model |
| Network layer | Connectionless and connection-oriented | Only connectionless |
| Transport layer | Only connection-oriented | Both: TCP and UDP |
| Session and presentation | Present, nearly empty | Not present |
| Use today | The model is useful for teaching | The protocols are used everywhere |

- **Why OSI did not win:** bad timing (TCP/IP was already in use), bad technology (too complex), bad implementations (large and slow) and bad politics.
- **Problems of TCP/IP:** services and protocols are not distinguished; the model does not describe other networks; the link layer is not a layer; physical and data link layers are not mentioned.

# 1.5 The Internet and Connection-Oriented Networks

## 1.5.1 The Internet

- **ARPANET (1969):** a research network of the US Department of Defense. **Packet switching** without a central exchange. The subnet had minicomputers called **IMPs**, connected by 56-kbps lines. The first network had four nodes in December 1969.
- **NSFNET (1980s):** connected the universities, first with 56-kbps lines, and later 1.5 and 45 Mbps. It used TCP/IP from the start.
- **1983:** TCP/IP became the only official protocol of the ARPANET. **1990s:** the World Wide Web of Tim Berners-Lee brought millions of new users, and companies took over the backbone.

:::fig Overview of the Internet architecture
type: draw
size: 460 121
poly 8 97 72 97 72 115 8 115 thin fill=blue
text 40 103.6 "home (DSL)" center size=6.6
poly 8 67 72 67 72 85 8 85 thin fill=blue
text 40 73.6 "home (cable)" center size=6.6
poly 8 37 72 37 72 55 8 55 thin fill=blue
text 40 43.6 "office (fibre)" center size=6.6
poly 8 7 72 7 72 25 8 25 thin fill=blue
text 40 13.6 "mobile phone" center size=6.6
poly 202 61 201.8 64.3 201.1 67.7 199.9 70.9 198.4 74 196.4 77 194 79.8 191.2 82.4 188.1 84.8 184.7 86.9 181 88.7 177.1 90.2 173 91.4 168.7 92.3 164.4 92.8 160 93 155.6 92.8 151.3 92.3 147 91.4 142.9 90.2 139 88.7 135.3 86.9 131.9 84.8 128.8 82.4 126 79.8 123.6 77 121.6 74 120.1 70.9 118.9 67.7 118.2 64.3 118 61 118.2 57.7 118.9 54.3 120.1 51.1 121.6 48 123.6 45 126 42.2 128.8 39.6 131.9 37.2 135.3 35.1 139 33.3 142.9 31.8 147 30.6 151.3 29.7 155.6 29.2 160 29 164.4 29.2 168.7 29.7 173 30.6 177.1 31.8 181 33.3 184.7 35.1 188.1 37.2 191.2 39.6 194 42.2 196.4 45 198.4 48 199.9 51.1 201.1 54.3 201.8 57.7 thin fill=green
text 160 62.7 "regional" center bold size=7.2
text 160 54.1 "ISP" center bold size=7.2
poly 340 61 339.7 64.8 338.9 68.5 337.6 72.1 335.7 75.6 333.3 79 330.5 82.2 327.2 85.1 323.5 87.8 319.4 90.1 315 92.2 310.3 93.9 305.5 95.2 300.4 96.2 295.2 96.8 290 97 284.8 96.8 279.6 96.2 274.5 95.2 269.7 93.9 265 92.2 260.6 90.1 256.5 87.8 252.8 85.1 249.5 82.2 246.7 79 244.3 75.6 242.4 72.1 241.1 68.5 240.3 64.8 240 61 240.3 57.2 241.1 53.5 242.4 49.9 244.3 46.4 246.7 43 249.5 39.8 252.8 36.9 256.5 34.2 260.6 31.9 265 29.8 269.7 28.1 274.5 26.8 279.6 25.8 284.8 25.2 290 25 295.2 25.2 300.4 25.8 305.5 26.8 310.3 28.1 315 29.8 319.4 31.9 323.5 34.2 327.2 36.9 330.5 39.8 333.3 43 335.7 46.4 337.6 49.9 338.9 53.5 339.7 57.2 thin fill=cream
text 290 62.7 "backbone" center bold size=7.2
text 290 54.1 "(tier 1 ISP)" center bold size=7.2
line 72.5 106 123 80 navy
line 72.5 76 123 67 navy
line 72.5 46 123 55 navy
line 72.5 16 123 42 navy
line 202 61 240 61 navy
line 338 70 380 94 navy
line 338 52 380 28 navy
poly 381 89 449 89 449 111 381 111 thin fill=pink
text 415 97.6 "data centre" center bold size=6.8
poly 381 13 449 13 449 35 381 35 thin fill=grey
text 415 21.6 "other ISPs" center bold size=6.8
text 221 67.4 "POP" center size=6.4
text 372 61.4 "peering at an IXP" center italic size=6.6
:::

To join the Internet a computer is connected to an **ISP**: by DSL over the telephone line, by cable, by fibre to the home or by a mobile network. The place where the customers' packets enter the ISP network is the **POP (point of presence)**. ISPs exchange traffic at **IXPs (Internet exchange points)**; this is called **peering**. At the top are the **tier 1** backbone operators, who pay no one for transit. **Data centres** hold the servers of large content providers.

A machine is *on the Internet* if it runs the TCP/IP protocol stack, has an IP address and can send IP packets to all other machines on the Internet.

## 1.5.2 Why connection-oriented networks?

The telephone companies prefer connection-oriented networks for two reasons: **quality of service** (the resources can be reserved in advance) and **billing** (by connection time). In such a network all the packets of a connection follow the same route, the **virtual circuit (VC)**. Each packet carries only a short VC number, not the full address.

:::fig A virtual circuit in an X.25 or frame relay network
type: draw
size: 460 118.6
poly 350 64.6 349.3 69.6 347.4 74.6 344.1 79.4 339.6 84.1 333.9 88.6 327.1 92.8 319.2 96.7 310.3 100.3 300.5 103.4 290 106.2 278.8 108.5 267.1 110.3 254.9 111.6 242.5 112.3 230 112.6 217.5 112.3 205.1 111.6 192.9 110.3 181.2 108.5 170 106.2 159.5 103.4 149.7 100.3 140.8 96.7 132.9 92.8 126.1 88.6 120.4 84.1 115.9 79.4 112.6 74.6 110.7 69.6 110 64.6 110.7 59.6 112.6 54.6 115.9 49.8 120.4 45.1 126.1 40.6 132.9 36.4 140.8 32.5 149.7 28.9 159.5 25.8 170 23 181.2 20.7 192.9 18.9 205.1 17.6 217.5 16.9 230 16.6 242.5 16.9 254.9 17.6 267.1 18.9 278.8 20.7 290 23 300.5 25.8 310.3 28.9 319.2 32.5 327.1 36.4 333.9 40.6 339.6 45.1 344.1 49.8 347.4 54.6 349.3 59.6 thin fill=grey
line 140 64.6 230 34.6 navy
line 230 34.6 320 64.6 navy
line 140 64.6 230 92.6 red
line 230 92.6 320 64.6 red
line 66 64.6 140 64.6 red
line 320 64.6 394 64.6 red
circle 140 64.6 11 thin fill=cream
text 140 62 "S1" center bold size=6.8
circle 230 92.6 11 thin fill=cream
text 230 90 "S2" center bold size=6.8
circle 230 34.6 11 thin fill=cream
text 230 32 "S3" center bold size=6.8
circle 320 64.6 11 thin fill=cream
text 320 62 "S4" center bold size=6.8
poly 10 52.6 66 52.6 66 76.6 10 76.6 thin fill=blue
text 38 62 "DTE A" center bold size=7.2
poly 394 52.6 450 52.6 450 76.6 394 76.6 thin fill=green
text 422 62 "DTE B" center bold size=7.2
text 96 70 "VC 7" center size=6.6
text 182 86 "VC 12" center size=6.6
text 282 86 "VC 3" center size=6.6
text 368 70 "VC 9" center size=6.6
text 230 7 "red: virtual circuit; S1 to S4: switches (DCE)" center italic size=6.8
:::

## 1.5.3 X.25

**X.25** was the first public data network (1970s). The user's computer is the **DTE** (data terminal equipment), and the carrier's equipment is the **DCE** (data circuit-terminating equipment).

- The computer first establishes a connection, a sort of telephone call. The connection gets a **connection number** that is used in the packets; many connections can be open at the same time.
- A data packet has a **3-byte header** and up to **128 bytes** of data. The header has a **12-bit connection number**, a packet sequence number, an acknowledgement number and a few other bits.
- X.25 has three layers: the physical layer (**X.21**), the data link layer (**LAPB**) and the packet layer.
- Every switch checks the errors and does flow control. This was necessary because the old lines were unreliable, but it makes the network slow (typically up to 64 kbps).

## 1.5.4 Frame relay

In the 1980s X.25 was largely replaced by **frame relay**. It is a connection-oriented network with **no error control and no flow control**.

- Modern digital lines have few errors, so the switches only check the frame and **discard** a bad one. The end systems recover the losses.
- The packets are delivered **in order**, because it is connection-oriented.
- The properties of in-order delivery without error and flow control make it similar to a wide area LAN. The main use was to connect the LANs of the offices of a company.
- The virtual circuit is identified by the **DLCI** (data link connection identifier), usually 10 bits. The customer gets a **committed information rate (CIR)**. The frame has the bits **FECN** and **BECN** (congestion warnings) and **DE** (discard eligible).

| Point | X.25 | Frame relay |
|---|---|---|
| Layers | Physical, data link, network | Physical, data link |
| Error control | At each switch, with retransmission | None; bad frames are discarded |
| Flow control | At each switch | None |
| Data field | Up to 128 bytes (default) | Variable, up to 1600 bytes and more |
| Speed | Up to 64 kbps | 1.5 Mbps to 45 Mbps |
| Best for | Old lines with many errors | Reliable digital lines |

:::note Example 3 (header of X.25)
A file of 6400 bytes is sent in X.25 data packets of 128 bytes with 3-byte headers. Find the number of packets, the total number of bytes and the largest number of connections that one computer can have.
Packets: 6400/128 = **50**. Total: 50 × 131 = **6550 bytes**, so the overhead is 150/6550 = 2.3%. With 12 bits there are 2^{12} = **4096** connection numbers.
:::

# 1.6 The Physical Layer: Theoretical Basis

## 1.6.1 Fourier analysis

Any reasonably behaved periodic function g(t) with the period T can be written as a sum of sines and cosines:

**g(t) = c/2 + Σ a_{n} sin(2πnft) + Σ b_{n} cos(2πnft)**, for n = 1, 2, 3, ...

Here **f = 1/T** is the fundamental frequency, and a_{n} and b_{n} are the amplitudes of the n-th **harmonics**. The energy sent at the frequency nf is proportional to the sum of the squares of the two amplitudes.

## 1.6.2 Bandwidth-limited signals

Every transmission facility weakens the different Fourier components by different amounts, and so it **distorts** the signal. The range of frequencies transmitted without strong attenuation is the **bandwidth**. The amplitudes are transmitted mostly undiminished from 0 up to a **cutoff frequency**.

:::fig The more harmonics pass, the better the received signal
type: draw
size: 460 146
line 12 96.6 136 96.6 cons
pline 12.0 96.6 27.5 96.6 27.5 130.6 43.0 130.6 43.0 96.6 58.5 96.6 58.5 96.6 74.0 96.6 74.0 130.6 89.5 130.6 89.5 130.6 105.0 130.6 105.0 96.6 120.5 96.6 120.5 130.6 136.0 130.6 navy
text 19.8 101 "0" center size=6.4
text 35.2 134 "1" center size=6.4
text 50.8 101 "0" center size=6.4
text 66.2 101 "0" center size=6.4
text 81.8 134 "1" center size=6.4
text 97.2 134 "1" center size=6.4
text 112.8 101 "0" center size=6.4
text 128.2 134 "1" center size=6.4
text 74 77 "bits to send" center bold size=6.8
line 168 96.6 292 96.6 cons
pline 168.0 96.6 183.5 96.6 183.5 130.6 199.0 130.6 199.0 96.6 214.5 96.6 214.5 96.6 230.0 96.6 230.0 130.6 245.5 130.6 245.5 130.6 261.0 130.6 261.0 96.6 276.5 96.6 276.5 130.6 292.0 130.6 cons
pline 168.0 113.6 168.8 113.4 169.6 113.1 170.3 112.9 171.1 112.6 171.9 112.4 172.7 112.1 173.4 111.9 174.2 111.6 175.0 111.4 175.8 111.2 176.5 110.9 177.3 110.7 178.1 110.5 178.8 110.3 179.6 110.1 180.4 109.9 181.2 109.7 181.9 109.5 182.7 109.3 183.5 109.1 184.3 108.9 185.1 108.8 185.8 108.6 186.6 108.5 187.4 108.3 188.2 108.2 188.9 108.1 189.7 108 190.5 107.8 191.2 107.7 192.0 107.7 192.8 107.6 193.6 107.5 194.3 107.4 195.1 107.4 195.9 107.3 196.7 107.3 197.4 107.3 198.2 107.3 199.0 107.3 199.8 107.3 200.6 107.3 201.3 107.3 202.1 107.3 202.9 107.4 203.7 107.4 204.4 107.5 205.2 107.6 206.0 107.7 206.8 107.7 207.5 107.8 208.3 108 209.1 108.1 209.8 108.2 210.6 108.3 211.4 108.5 212.2 108.6 212.9 108.8 213.7 108.9 214.5 109.1 215.3 109.3 216.1 109.5 216.8 109.7 217.6 109.9 218.4 110.1 219.2 110.3 219.9 110.5 220.7 110.7 221.5 110.9 222.2 111.2 223.0 111.4 223.8 111.6 224.6 111.9 225.3 112.1 226.1 112.4 226.9 112.6 227.7 112.9 228.4 113.1 229.2 113.4 230.0 113.6 230.8 113.8 231.6 114.1 232.3 114.3 233.1 114.6 233.9 114.8 234.7 115.1 235.4 115.3 236.2 115.6 237.0 115.8 237.8 116 238.5 116.3 239.3 116.5 240.1 116.7 240.8 116.9 241.6 117.1 242.4 117.3 243.2 117.5 243.9 117.7 244.7 117.9 245.5 118.1 246.3 118.3 247.1 118.4 247.8 118.6 248.6 118.7 249.4 118.9 250.2 119 250.9 119.1 251.7 119.2 252.5 119.4 253.2 119.5 254.0 119.5 254.8 119.6 255.6 119.7 256.4 119.8 257.1 119.8 257.9 119.9 258.7 119.9 259.4 119.9 260.2 119.9 261.0 119.9 261.8 119.9 262.6 119.9 263.3 119.9 264.1 119.9 264.9 119.8 265.6 119.8 266.4 119.7 267.2 119.6 268.0 119.5 268.8 119.5 269.5 119.4 270.3 119.2 271.1 119.1 271.9 119 272.6 118.9 273.4 118.7 274.2 118.6 274.9 118.4 275.7 118.3 276.5 118.1 277.3 117.9 278.1 117.7 278.8 117.5 279.6 117.3 280.4 117.1 281.1 116.9 281.9 116.7 282.7 116.5 283.5 116.3 284.2 116 285.0 115.8 285.8 115.6 286.6 115.3 287.4 115.1 288.1 114.8 288.9 114.6 289.7 114.3 290.4 114.1 291.2 113.8 292.0 113.6 red
text 230 77 "1 harmonic" center bold size=6.8
line 324 96.6 448 96.6 cons
pline 324.0 96.6 339.5 96.6 339.5 130.6 355.0 130.6 355.0 96.6 370.5 96.6 370.5 96.6 386.0 96.6 386.0 130.6 401.5 130.6 401.5 130.6 417.0 130.6 417.0 96.6 432.5 96.6 432.5 130.6 448.0 130.6 cons
pline 324.0 113.6 324.8 114.2 325.6 114.8 326.3 115.4 327.1 116 327.9 116.5 328.6 117 329.4 117.5 330.2 118 331.0 118.4 331.8 118.8 332.5 119.2 333.3 119.5 334.1 119.7 334.9 119.9 335.6 120.1 336.4 120.2 337.2 120.2 337.9 120.2 338.7 120.1 339.5 119.9 340.3 119.7 341.1 119.5 341.8 119.1 342.6 118.8 343.4 118.3 344.1 117.8 344.9 117.3 345.7 116.7 346.5 116.1 347.2 115.4 348.0 114.7 348.8 113.9 349.6 113.2 350.4 112.3 351.1 111.5 351.9 110.7 352.7 109.8 353.4 109 354.2 108.1 355.0 107.3 355.8 106.4 356.6 105.6 357.3 104.8 358.1 104 358.9 103.2 359.6 102.5 360.4 101.8 361.2 101.2 362.0 100.6 362.8 100.1 363.5 99.6 364.3 99.2 365.1 98.8 365.9 98.6 366.6 98.3 367.4 98.2 368.2 98.1 368.9 98.1 369.7 98.2 370.5 98.3 371.3 98.5 372.1 98.8 372.8 99.2 373.6 99.6 374.4 100.1 375.1 100.6 375.9 101.3 376.7 102 377.5 102.7 378.2 103.5 379.0 104.4 379.8 105.3 380.6 106.2 381.4 107.2 382.1 108.2 382.9 109.3 383.7 110.3 384.4 111.4 385.2 112.5 386.0 113.6 386.8 114.7 387.6 115.8 388.3 116.9 389.1 117.9 389.9 119 390.6 120 391.4 121 392.2 121.9 393.0 122.8 393.8 123.7 394.5 124.5 395.3 125.2 396.1 125.9 396.9 126.6 397.6 127.1 398.4 127.6 399.2 128 399.9 128.4 400.7 128.7 401.5 128.9 402.3 129 403.1 129.1 403.8 129.1 404.6 129 405.4 128.9 406.1 128.6 406.9 128.4 407.7 128 408.5 127.6 409.2 127.1 410.0 126.6 410.8 126 411.6 125.4 412.4 124.7 413.1 124 413.9 123.2 414.7 122.4 415.4 121.6 416.2 120.8 417.0 119.9 417.8 119.1 418.6 118.2 419.3 117.4 420.1 116.5 420.9 115.7 421.6 114.9 422.4 114 423.2 113.3 424.0 112.5 424.8 111.8 425.5 111.1 426.3 110.5 427.1 109.9 427.9 109.4 428.6 108.9 429.4 108.4 430.2 108.1 430.9 107.7 431.7 107.5 432.5 107.3 433.3 107.1 434.1 107 434.8 107 435.6 107 436.4 107.1 437.1 107.3 437.9 107.5 438.7 107.7 439.5 108 440.2 108.4 441.0 108.8 441.8 109.2 442.6 109.7 443.4 110.2 444.1 110.7 444.9 111.2 445.7 111.8 446.4 112.4 447.2 113 448.0 113.6 red
text 386 77 "2 harmonics" center bold size=6.8
line 12 26.6 136 26.6 cons
pline 12.0 26.6 27.5 26.6 27.5 60.6 43.0 60.6 43.0 26.6 58.5 26.6 58.5 26.6 74.0 26.6 74.0 60.6 89.5 60.6 89.5 60.6 105.0 60.6 105.0 26.6 120.5 26.6 120.5 60.6 136.0 60.6 cons
pline 12.0 43.6 12.8 41.1 13.6 38.6 14.3 36.2 15.1 34 15.9 32 16.6 30.3 17.4 28.8 18.2 27.7 19.0 27 19.8 26.6 20.5 26.6 21.3 27 22.1 27.8 22.9 28.9 23.6 30.3 24.4 32.1 25.2 34.1 25.9 36.3 26.7 38.7 27.5 41.2 28.3 43.8 29.1 46.4 29.8 48.9 30.6 51.3 31.4 53.6 32.1 55.6 32.9 57.4 33.7 58.9 34.5 60.1 35.2 60.9 36.0 61.4 36.8 61.5 37.6 61.2 38.4 60.5 39.1 59.4 39.9 58 40.7 56.3 41.5 54.3 42.2 52 43.0 49.6 43.8 47 44.5 44.2 45.3 41.4 46.1 38.6 46.9 35.8 47.6 33.1 48.4 30.6 49.2 28.2 50.0 26 50.8 24 51.5 22.3 52.3 20.8 53.1 19.7 53.9 18.8 54.6 18.3 55.4 18 56.2 18 57.0 18.3 57.7 18.8 58.5 19.6 59.3 20.5 60.0 21.6 60.8 22.9 61.6 24.2 62.4 25.7 63.1 27.1 63.9 28.6 64.7 30.1 65.5 31.6 66.2 33 67.0 34.3 67.8 35.6 68.6 36.8 69.3 38 70.1 39 70.9 40 71.7 41 72.5 41.9 73.2 42.7 74.0 43.6 74.8 44.5 75.5 45.3 76.3 46.2 77.1 47.2 77.9 48.2 78.7 49.2 79.4 50.4 80.2 51.6 81.0 52.9 81.8 54.2 82.5 55.6 83.3 57.1 84.1 58.6 84.8 60.1 85.6 61.5 86.4 63 87.2 64.3 88.0 65.6 88.7 66.7 89.5 67.6 90.3 68.4 91.0 68.9 91.8 69.2 92.6 69.2 93.4 68.9 94.2 68.4 94.9 67.5 95.7 66.4 96.5 64.9 97.2 63.2 98.0 61.2 98.8 59 99.6 56.6 100.3 54.1 101.1 51.4 101.9 48.6 102.7 45.8 103.5 43 104.2 40.2 105.0 37.6 105.8 35.2 106.5 32.9 107.3 30.9 108.1 29.2 108.9 27.8 109.7 26.7 110.4 26 111.2 25.7 112.0 25.8 112.8 26.3 113.5 27.1 114.3 28.3 115.1 29.8 115.8 31.6 116.6 33.6 117.4 35.9 118.2 38.3 119.0 40.8 119.7 43.4 120.5 46 121.3 48.5 122.0 50.9 122.8 53.1 123.6 55.1 124.4 56.9 125.2 58.3 125.9 59.4 126.7 60.2 127.5 60.6 128.2 60.6 129.0 60.2 129.8 59.5 130.6 58.4 131.3 56.9 132.1 55.2 132.9 53.2 133.7 51 134.4 48.6 135.2 46.1 136.0 43.6 red
text 74 7 "4 harmonics" center bold size=6.8
line 168 26.6 292 26.6 cons
pline 168.0 26.6 183.5 26.6 183.5 60.6 199.0 60.6 199.0 26.6 214.5 26.6 214.5 26.6 230.0 26.6 230.0 60.6 245.5 60.6 245.5 60.6 261.0 60.6 261.0 26.6 276.5 26.6 276.5 60.6 292.0 60.6 cons
pline 168.0 43.6 168.8 40.2 169.6 36.9 170.3 33.8 171.1 30.9 171.9 28.3 172.7 26.1 173.4 24.3 174.2 23.1 175.0 22.3 175.8 22 176.5 22.3 177.3 23.1 178.1 24.3 178.8 26.1 179.6 28.3 180.4 30.8 181.2 33.7 181.9 36.8 182.7 40.1 183.5 43.5 184.3 46.9 185.1 50.2 185.8 53.4 186.6 56.3 187.4 58.9 188.2 61.2 188.9 63 189.7 64.4 190.5 65.2 191.2 65.5 192.0 65.2 192.8 64.4 193.6 63 194.3 61.1 195.1 58.8 195.9 56.1 196.7 53.1 197.4 49.9 198.2 46.5 199.0 43.1 199.8 39.7 200.6 36.5 201.3 33.5 202.1 30.9 202.9 28.6 203.7 26.7 204.4 25.2 205.2 24.2 206.0 23.6 206.8 23.4 207.5 23.6 208.3 24 209.1 24.7 209.8 25.5 210.6 26.4 211.4 27.2 212.2 28 212.9 28.6 213.7 28.9 214.5 29.1 215.3 28.9 216.1 28.6 216.8 28 217.6 27.2 218.4 26.3 219.2 25.4 219.9 24.6 220.7 23.9 221.5 23.4 222.2 23.2 223.0 23.4 223.8 24.1 224.6 25.1 225.3 26.7 226.1 28.7 226.9 31.1 227.7 33.9 228.4 36.9 229.2 40.2 230.0 43.6 230.8 47 231.6 50.3 232.3 53.3 233.1 56.1 233.9 58.5 234.7 60.5 235.4 62.1 236.2 63.1 237.0 63.8 237.8 64 238.5 63.8 239.3 63.3 240.1 62.6 240.8 61.8 241.6 60.9 242.4 60 243.2 59.2 243.9 58.6 244.7 58.3 245.5 58.1 246.3 58.3 247.1 58.6 247.8 59.2 248.6 60 249.4 60.8 250.2 61.7 250.9 62.5 251.7 63.2 252.5 63.6 253.2 63.8 254.0 63.6 254.8 63 255.6 62 256.4 60.5 257.1 58.6 257.9 56.3 258.7 53.7 259.4 50.7 260.2 47.5 261.0 44.1 261.8 40.7 262.6 37.3 263.3 34.1 264.1 31.1 264.9 28.4 265.6 26.1 266.4 24.2 267.2 22.8 268.0 22 268.8 21.7 269.5 22 270.3 22.8 271.1 24.2 271.9 26 272.6 28.3 273.4 30.9 274.2 33.8 274.9 37 275.7 40.3 276.5 43.7 277.3 47.1 278.1 50.4 278.8 53.5 279.6 56.4 280.4 58.9 281.1 61.1 281.9 62.9 282.7 64.1 283.5 64.9 284.2 65.2 285.0 64.9 285.8 64.1 286.6 62.9 287.4 61.1 288.1 58.9 288.9 56.3 289.7 53.4 290.4 50.3 291.2 47 292.0 43.6 red
text 230 7 "8 harmonics" center bold size=6.8
line 324 26.6 448 26.6 cons
pline 324.0 26.6 339.5 26.6 339.5 60.6 355.0 60.6 355.0 26.6 370.5 26.6 370.5 26.6 386.0 26.6 386.0 60.6 401.5 60.6 401.5 60.6 417.0 60.6 417.0 26.6 432.5 26.6 432.5 60.6 448.0 60.6 cons
pline 324.0 43.6 324.8 36.9 325.6 31.1 326.3 26.7 327.1 24 327.9 23.2 328.6 23.9 329.4 25.4 330.2 27.2 331.0 28.6 331.8 29.1 332.5 28.6 333.3 27.3 334.1 25.5 334.9 23.9 335.6 23.2 336.4 24 337.2 26.7 337.9 31.1 338.7 36.9 339.5 43.5 340.3 50.2 341.1 56.1 341.8 60.6 342.6 63.3 343.4 64.1 344.1 63.4 344.9 61.8 345.7 59.9 346.5 58.5 347.2 57.9 348.0 58.5 348.8 59.9 349.6 61.8 350.4 63.5 351.1 64.2 351.9 63.3 352.7 60.6 353.4 56 354.2 50 355.0 43.3 355.8 36.7 356.6 31 357.3 26.8 358.1 24.4 358.9 23.6 359.6 24.2 360.4 25.5 361.2 26.9 362.0 28 362.8 28.3 363.5 28 364.3 27.2 365.1 26.2 365.9 25.5 366.6 25.2 367.4 25.5 368.2 26.2 368.9 27 369.7 27.6 370.5 27.9 371.3 27.6 372.1 27 372.8 26.1 373.6 25.5 374.4 25.2 375.1 25.5 375.9 26.2 376.7 27.2 377.5 28.1 378.2 28.4 379.0 28 379.8 26.9 380.6 25.5 381.4 24.1 382.1 23.5 382.9 24.3 383.7 26.8 384.4 31.1 385.2 36.9 386.0 43.6 386.8 50.3 387.6 56.1 388.3 60.4 389.1 62.9 389.9 63.7 390.6 63.1 391.4 61.7 392.2 60.3 393.0 59.2 393.8 58.8 394.5 59.1 395.3 60 396.1 61 396.9 61.7 397.6 62 398.4 61.7 399.2 61.1 399.9 60.2 400.7 59.6 401.5 59.3 402.3 59.6 403.1 60.2 403.8 61 404.6 61.7 405.4 62 406.1 61.7 406.9 61 407.7 60 408.5 59.2 409.2 58.9 410.0 59.2 410.8 60.3 411.6 61.7 412.4 63 413.1 63.6 413.9 62.8 414.7 60.4 415.4 56.2 416.2 50.5 417.0 43.9 417.8 37.2 418.6 31.2 419.3 26.6 420.1 23.9 420.9 23 421.6 23.7 422.4 25.4 423.2 27.3 424.0 28.7 424.8 29.3 425.5 28.7 426.3 27.3 427.1 25.4 427.9 23.8 428.6 23.1 429.4 23.9 430.2 26.6 430.9 31.1 431.7 37 432.5 43.7 433.3 50.3 434.1 56.1 434.8 60.5 435.6 63.2 436.4 64 437.1 63.3 437.9 61.7 438.7 59.9 439.5 58.6 440.2 58.1 441.0 58.6 441.8 60 442.6 61.8 443.4 63.3 444.1 64 444.9 63.2 445.7 60.5 446.4 56.1 447.2 50.3 448.0 43.6 red
text 386 7 "16 harmonics" center bold size=6.8
:::

The figure shows the letter M (01001101). With one or two harmonics the bits cannot be recognized. With 8 harmonics the signal is good enough.

- A signal that runs from 0 to a maximum frequency is a **baseband** signal.
- A signal shifted to a higher range of frequencies, as in all wireless transmission, is a **passband** signal.
- For engineers bandwidth is measured in **Hz**; computer scientists also use the word for the maximum **data rate** in bps.

If the bit rate is b bps, the time for 8 bits is T = 8/b, the first harmonic is b/8 Hz, and the number of harmonics that pass a channel with the cutoff frequency f_{c} is about 8f_{c}/b.

## 1.6.3 The maximum data rate of a channel

:::panel
**Nyquist's theorem (noiseless channel):** maximum data rate = **2B log_{2}V** bits/s, for the bandwidth B and V discrete signal levels.
**Shannon's theorem (noisy channel):** maximum number of bits/s = **B log_{2}(1 + S/N)**, where S/N is the signal-to-noise ratio.
In decibels: **SNR in dB = 10 log_{10}(S/N)**. So 10 dB is a ratio of 10, 20 dB is 100, 30 dB is 1000.
:::

Shannon's limit holds whatever the number of signal levels and the sampling rate. Practical systems only come close to it.

**Python program: harmonics, Nyquist and Shannon**

```
from math import log2

def harmonics(cutoff, rate, bits=8):          # one character has 8 bits
    T = bits / rate                           # time for one character, s
    return T, 1 / T, int(cutoff * T)

print("cutoff 4000 Hz")
print(" bps   T (ms)   first harmonic (Hz)   harmonics sent")
for rate in (500, 1000, 2000, 4000, 8000, 16000, 32000):
    T, first, n = harmonics(4000, rate)
    print(f"{rate:5} {T * 1000:7.2f} {first:14.1f} {n:18}")

def nyquist(B, V): return 2 * B * log2(V)
def shannon(B, dB): return B * log2(1 + 10 ** (dB / 10))

print("Nyquist, 4 kHz, 2 levels  :", nyquist(4000, 2), "bps")
print("Nyquist, 4 kHz, 8 levels  :", nyquist(4000, 8), "bps")
print("Shannon, 4 kHz, 20 dB     :", round(shannon(4000, 20)), "bps")
print("Shannon, 1 MHz, 36 dB     :", round(shannon(1e6, 36) / 1e6, 2), "Mbps")
```

**Output:**

```
cutoff 4000 Hz
 bps   T (ms)   first harmonic (Hz)   harmonics sent
  500   16.00           62.5                 64
 1000    8.00          125.0                 32
 2000    4.00          250.0                 16
 4000    2.00          500.0                  8
 8000    1.00         1000.0                  4
16000    0.50         2000.0                  2
32000    0.25         4000.0                  1
Nyquist, 4 kHz, 2 levels  : 8000.0 bps
Nyquist, 4 kHz, 8 levels  : 24000.0 bps
Shannon, 4 kHz, 20 dB     : 26633 bps
Shannon, 1 MHz, 36 dB     : 11.96 Mbps
```

:::note Example 4 (Nyquist and Shannon)
A noisy channel has a bandwidth of 4 kHz and an SNR of 20 dB. (a) Find the capacity. (b) How many signal levels are needed to reach it?
(a) S/N = 10^{20/10} = 100. C = 4000 × log_{2}(101) = 4000 × 6.658 = **26.6 kbps**.
(b) 2B log_{2}V = 26 633, so log_{2}V = 26 633/8000 = 3.33 and V = 10.05. We need about 10 levels; in practice 8 levels are used, which gives **24 kbps**.
:::

:::note Example 5 (which limit applies?)
A radio channel is 5 MHz wide and the signals have 8 levels. Find the maximum data rate if the channel is noiseless. What is the limit if the SNR is 15 dB?
Nyquist: 2 × 5 × 10^{6} × log_{2}8 = **30 Mbps**. Shannon: S/N = 10^{1.5} = 31.6, so 5 × 10^{6} × log_{2}(32.6) = 5 × 5.03 = **25.1 Mbps**. With noise the smaller value, 25.1 Mbps, is the limit.
:::

# 1.7 Guided Transmission Media

:::fig Guided transmission media
type: draw
size: 460 121
pline 20.0 89 20.9 90.3 21.8 91.5 22.8 92.6 23.7 93.7 24.6 94.7 25.5 95.5 26.4 96.1 27.3 96.6 28.2 96.9 29.2 97 30.1 96.9 31.0 96.6 31.9 96.1 32.8 95.5 33.8 94.7 34.7 93.7 35.6 92.6 36.5 91.5 37.4 90.3 38.3 89 39.2 87.7 40.2 86.5 41.1 85.4 42.0 84.3 42.9 83.3 43.8 82.5 44.8 81.9 45.7 81.4 46.6 81.1 47.5 81 48.4 81.1 49.3 81.4 50.2 81.9 51.2 82.5 52.1 83.3 53.0 84.3 53.9 85.4 54.8 86.5 55.8 87.7 56.7 89 57.6 90.3 58.5 91.5 59.4 92.6 60.3 93.7 61.2 94.7 62.2 95.5 63.1 96.1 64.0 96.6 64.9 96.9 65.8 97 66.8 96.9 67.7 96.6 68.6 96.1 69.5 95.5 70.4 94.7 71.3 93.7 72.2 92.6 73.2 91.5 74.1 90.3 75.0 89 75.9 87.7 76.8 86.5 77.8 85.4 78.7 84.3 79.6 83.3 80.5 82.5 81.4 81.9 82.3 81.4 83.2 81.1 84.2 81 85.1 81.1 86.0 81.4 86.9 81.9 87.8 82.5 88.8 83.3 89.7 84.3 90.6 85.4 91.5 86.5 92.4 87.7 93.3 89 94.2 90.3 95.2 91.5 96.1 92.6 97.0 93.7 97.9 94.7 98.8 95.5 99.8 96.1 100.7 96.6 101.6 96.9 102.5 97 103.4 96.9 104.3 96.6 105.2 96.1 106.2 95.5 107.1 94.7 108.0 93.7 108.9 92.6 109.8 91.5 110.8 90.3 111.7 89 112.6 87.7 113.5 86.5 114.4 85.4 115.3 84.3 116.2 83.3 117.2 82.5 118.1 81.9 119.0 81.4 119.9 81.1 120.8 81 121.8 81.1 122.7 81.4 123.6 81.9 124.5 82.5 125.4 83.3 126.3 84.3 127.2 85.4 128.2 86.5 129.1 87.7 130.0 89 navy
pline 20.0 89 20.9 87.7 21.8 86.5 22.8 85.4 23.7 84.3 24.6 83.3 25.5 82.5 26.4 81.9 27.3 81.4 28.2 81.1 29.2 81 30.1 81.1 31.0 81.4 31.9 81.9 32.8 82.5 33.8 83.3 34.7 84.3 35.6 85.4 36.5 86.5 37.4 87.7 38.3 89 39.2 90.3 40.2 91.5 41.1 92.6 42.0 93.7 42.9 94.7 43.8 95.5 44.8 96.1 45.7 96.6 46.6 96.9 47.5 97 48.4 96.9 49.3 96.6 50.2 96.1 51.2 95.5 52.1 94.7 53.0 93.7 53.9 92.6 54.8 91.5 55.8 90.3 56.7 89 57.6 87.7 58.5 86.5 59.4 85.4 60.3 84.3 61.2 83.3 62.2 82.5 63.1 81.9 64.0 81.4 64.9 81.1 65.8 81 66.8 81.1 67.7 81.4 68.6 81.9 69.5 82.5 70.4 83.3 71.3 84.3 72.2 85.4 73.2 86.5 74.1 87.7 75.0 89 75.9 90.3 76.8 91.5 77.8 92.6 78.7 93.7 79.6 94.7 80.5 95.5 81.4 96.1 82.3 96.6 83.2 96.9 84.2 97 85.1 96.9 86.0 96.6 86.9 96.1 87.8 95.5 88.8 94.7 89.7 93.7 90.6 92.6 91.5 91.5 92.4 90.3 93.3 89 94.2 87.7 95.2 86.5 96.1 85.4 97.0 84.3 97.9 83.3 98.8 82.5 99.8 81.9 100.7 81.4 101.6 81.1 102.5 81 103.4 81.1 104.3 81.4 105.2 81.9 106.2 82.5 107.1 83.3 108.0 84.3 108.9 85.4 109.8 86.5 110.8 87.7 111.7 89 112.6 90.3 113.5 91.5 114.4 92.6 115.3 93.7 116.2 94.7 117.2 95.5 118.1 96.1 119.0 96.6 119.9 96.9 120.8 97 121.8 96.9 122.7 96.6 123.6 96.1 124.5 95.5 125.4 94.7 126.3 93.7 127.2 92.6 128.2 91.5 129.1 90.3 130.0 89 red
text 75 66.4 "two insulated copper wires" center size=6.6
text 75 56.4 "twisted together" center size=6.6
text 75 34.4 "(a) twisted pair" center bold size=7.2
circle 230 85 30 thin fill=grey
circle 230 85 24 thin fill=cream
circle 230 85 20 thin fill=white
circle 230 85 6 thin fill=pink
line 234 89 276 111 thin
text 278 108.4 "copper core" left size=6.4
line 246 85 276 93 thin
text 278 90.4 "insulation" left size=6.4
line 252 77 276 75 thin
text 278 72.4 "braided conductor" left size=6.4
line 254 67 276 59 thin
text 278 56.4 "plastic cover" left size=6.4
text 250 34.4 "(b) coaxial cable" center bold size=7.2
circle 388 85 30 thin fill=grey
circle 388 85 18 thin fill=blue
circle 388 85 7 thin fill=cream
line 392 89 414 111 thin
text 416 108.4 "glass core" left size=6.4
line 402 85 418 89 thin
text 420 86.4 "cladding" left size=6.4
line 414 73 424 67 thin
text 426 63.4 "jacket" left size=6.4
text 400 34.4 "(c) optical fibre" center bold size=7.2
poly 80 7 380 7 380 19 80 19 thin fill=cream
pline 80.0 11 110.0 18.5 150.0 7.5 190.0 18.5 230.0 7.5 270.0 18.5 310.0 7.5 350.0 18.5 380.0 11 red
text 76 10.4 "light" right size=6.6
text 384 10.4 "total internal reflection" left size=6
:::

- **Magnetic media:** writing the data to disks or tapes and transporting them. The bandwidth is excellent and the cost per bit is low, but the **delay** is hours or days.
- **Twisted pair:** two insulated copper wires, about 1 mm thick, twisted like a DNA molecule. The waves from the different twists cancel, so the pair radiates less and picks up less noise. The signal is the **difference in voltage** between the two wires. It is used for telephones, DSL and Ethernet. **Cat 5** has four pairs; more twists per metre give less crosstalk. Cat 5 to 6 are **UTP** (unshielded); Cat 7 has shielding.
- **Coaxial cable:** a stiff copper wire as the core, insulation, a braided outer conductor and a plastic sheath. It has better shielding and a greater bandwidth (up to a few GHz), so it can span longer distances at higher speeds. 50-ohm cable was meant for digital transmission, and 75-ohm cable for television and cable Internet.
- **Power lines:** the electrical wiring of the house carries the data signal as well. No new cables are needed, but the wiring is noisy.
- **Fibre optics:** a light source, a very thin glass fibre and a detector. A pulse of light means 1, no light means 0. The light stays in the core because of **total internal reflection**.

**Types of links by direction:** **full-duplex** (both directions at once), **half-duplex** (both directions, one at a time) and **simplex** (one direction only).

**More about fibre:**

- **Multimode fibre:** core of about 50 micrometres; many rays bounce at different angles. **Single-mode fibre:** core of 8 to 10 micrometres; the light travels in a straight line. It is more expensive but reaches 100 Gbps over 100 km without amplification.
- **Windows of low attenuation:** the wavelengths 0.85, 1.30 and 1.55 micrometres.
- **Chromatic dispersion:** the pulses spread out as they travel. Pulses with a special shape, **solitons**, keep their shape.
- **Light sources:** LEDs (cheap, long life, short distance) and semiconductor lasers (high data rate, long distance, costly).

| Point | Fibre | Copper wire |
|---|---|---|
| Bandwidth | Very high | Lower |
| Repeaters | About every 50 km | About every 5 km |
| Interference | None from power lines or corrosion | Affected |
| Weight | Light: two fibres have more capacity than 1000 twisted pairs | Heavy |
| Tapping | Difficult, so more secure | Easy |
| Skills and cost of interfaces | Special skills, costly interfaces | Well known, cheap |
| Direction | One way, so two fibres or two bands are needed | Both ways |

:::note Example 6 (bandwidth of a van)
A van carries 500 disks of 4 TB each from Mysuru to Bengaluru in 4 hours. Find the data rate.
Data: 500 × 4 × 10^{12} × 8 = 1.6 × 10^{16} bits. Time: 4 × 3600 = 14 400 s. Rate = 1.11 × 10^{12} bps = **1.1 Tbps**. The rate is enormous, but the delay is 4 hours.
:::

# 1.8 Wireless Transmission

## 1.8.1 The electromagnetic spectrum

Electrons in motion create electromagnetic waves. The number of oscillations per second is the **frequency f** (Hz), and the distance between two maxima is the **wavelength λ**. In vacuum all waves travel at the speed of light c = 3 × 10^{8} m/s:

**λ f = c**

:::fig The electromagnetic spectrum used for communication
type: draw
size: 460 102
poly 50 43.6 185 43.6 185 65.6 50 65.6 thin fill=blue
text 117.5 52.1 "radio" center bold size=7
poly 185 43.6 275 43.6 275 65.6 185 65.6 thin fill=green
text 230 52.1 "microwave" center bold size=7
poly 275 43.6 368 43.6 368 65.6 275 65.6 thin fill=pink
text 321.5 52.1 "infrared" center bold size=7
poly 368 43.6 377 43.6 377 65.6 368 65.6 thin fill=cream
poly 377 43.6 425 43.6 425 65.6 377 65.6 thin fill=lav
text 401 52.1 "ultraviolet" center bold size=7
line 372.5 66.1 372.5 74.6 thin
text 372.5 77 "visible light" center size=6.8
arrow 20 38.6 448 38.6 thin
line 50 36.1 50 41.1 thin
text 48 26 "10" center size=6.6
text 53 29 "4" left size=4.8
line 110 36.1 110 41.1 thin
text 108 26 "10" center size=6.6
text 113 29 "6" left size=4.8
line 170 36.1 170 41.1 thin
text 168 26 "10" center size=6.6
text 173 29 "8" left size=4.8
line 230 36.1 230 41.1 thin
text 228 26 "10" center size=6.6
text 233 29 "10" left size=4.8
line 290 36.1 290 41.1 thin
text 288 26 "10" center size=6.6
text 293 29 "12" left size=4.8
line 350 36.1 350 41.1 thin
text 348 26 "10" center size=6.6
text 353 29 "14" left size=4.8
line 410 36.1 410 41.1 thin
text 408 26 "10" center size=6.6
text 413 29 "16" left size=4.8
line 59 16.6 98 16.6 gold
text 78.5 7 "twisted pair" center size=6.4
line 110 16.6 191 16.6 gold
text 150.5 7 "coax, TV, FM" center size=6.4
line 200 16.6 242 16.6 gold
text 221 7 "satellite, Wi-Fi" center size=6.4
line 353 16.6 368 16.6 gold
text 360.5 7 "fibre" center size=6.4
text 230 90 "frequency in Hz" center italic size=6.8
:::

:::note Example 7 (wavelength)
Find the wavelength of (a) an FM station at 100 MHz and (b) Wi-Fi at 2.4 GHz. (c) Which frequency has a wavelength of 1.5 micrometres?
(a) 3 × 10^{8}/10^{8} = **3 m**. (b) 3 × 10^{8}/(2.4 × 10^{9}) = **12.5 cm**. (c) 3 × 10^{8}/(1.5 × 10^{-6}) = **2 × 10^{14} Hz** (infrared, used in fibres).
:::

Most transmissions use a relatively narrow frequency band. Three wide-band methods are also important:

- **Frequency hopping spread spectrum:** the transmitter jumps from frequency to frequency hundreds of times per second. It is hard to detect and to jam (military, Bluetooth).
- **Direct sequence spread spectrum:** a code sequence spreads the data over a wider band. With different codes several signals share the band (**CDMA**; 3G, GPS).
- **Ultra-wideband (UWB):** a series of rapid pulses, at least 500 MHz wide.

## 1.8.2 Kinds of wireless transmission

| Kind | Properties | Uses |
|---|---|---|
| **Radio** | Easy to generate, long distance, passes through buildings, **omnidirectional**. At low frequencies the waves follow the ground; HF waves are refracted by the ionosphere. Interference is a problem | AM/FM broadcast, amateur radio |
| **Microwave** (above 100 MHz) | Travels in nearly straight lines and can be **focused** by an antenna; repeaters are needed. **Multipath fading**; absorbed by rain above 4 GHz | Long-distance telephone, mobile phones, TV |
| **Infrared** | Short range, directional, cheap; does not pass through solid walls | Remote controls |
| **Light** (lasers) | Very high bandwidth, no licence; needs exact aim and suffers from fog and hot air | Connecting two buildings |

**Politics of the spectrum.** Governments allocate the spectrum: by a contest, a lottery or an **auction**. The **ISM bands** (industrial, scientific, medical), such as 2.4 GHz and 5 GHz, need no licence if the power is low. Wi-Fi, Bluetooth and cordless phones use them.

**Communication satellites** act as big microwave repeaters in the sky. A **transponder** listens to a part of the spectrum, amplifies the signal and sends it back at another frequency.

| Orbit | Altitude | One-way delay | Satellites for the whole earth | Example |
|---|---|---|---|---|
| **GEO** | 35 800 km | 270 ms | 3 | TV, VSAT |
| **MEO** | about 20 000 km | 35 to 85 ms | 10 | GPS |
| **LEO** | below 5000 km | 1 to 7 ms | 50 | Iridium |

:::note Example 8 (satellite delay)
How long does a signal need from one earth station straight up to a GEO satellite at 35 800 km and down to another station? Compare it with 6000 km of fibre, where the speed is 2 × 10^{8} m/s.
Satellite: 2 × 35.8 × 10^{6}/(3 × 10^{8}) = **239 ms** (270 ms in practice, because the path is slanted). Fibre: 6 × 10^{6}/(2 × 10^{8}) = **30 ms**.
:::

# 1.9 The Web and HTTP

## 1.9.1 Overview of HTTP

**HTTP (HyperText Transfer Protocol)** is the application-layer protocol of the Web. It is implemented in two programs: a **client** (the browser) and a **server** (Apache, nginx).

- A **web page** consists of **objects**: files that can be addressed by a single **URL**. Most pages have a **base HTML file** and several referenced objects. A page with text and five images has **six objects**.
- A URL has two main parts: the **host name** of the server and the **path name** of the object: *www.college.example/cse/timetable.pdf*.
- HTTP uses **TCP** as its transport protocol, normally on the server port **80**. TCP gives reliable data transfer, so HTTP need not worry about lost data.
- HTTP is a **stateless protocol**: the server keeps no information about the past requests of a client.

## 1.9.2 Non-persistent and persistent connections

- **Non-persistent connection:** each TCP connection transports **exactly one request and one response**, and then it is closed. (HTTP/1.0)
- **Persistent connection:** the server leaves the TCP connection open after sending a response. Several objects, and even several pages, are sent over the same connection. It is closed after a timeout. (Default in HTTP/1.1)

The **round-trip time (RTT)** is the time for a small packet to travel from the client to the server and back. Opening the connection takes one RTT (the **three-way handshake**), and the request and the start of the response take another:

**Time for one object = 2 RTT + transmission time of the object**

:::fig Non-persistent and persistent HTTP connections
type: draw
size: 460 204.6
poly 25 182.6 75 182.6 75 198.6 25 198.6 thin fill=blue
text 50 188.2 "browser" center bold size=6.8
line 50 182.6 50 16.6 thin
poly 155 182.6 205 182.6 205 198.6 155 198.6 thin fill=green
text 180 188.2 "server" center bold size=6.8
line 180 182.6 180 16.6 thin
text 115 7 "(a) non-persistent" center bold size=7
arrow 50 176.6 180 167.6 navy
text 115 175.5 "open connection" center size=6.2
arrow 180 164.6 50 155.6 navy
arrow 50 152.6 180 143.6 navy
text 115 151.5 "GET page" center size=6.2
arrow 180 140.6 50 131.6 red
text 115 139.5 "page, close" center size=6.2
arrow 50 116.6 180 107.6 navy
text 115 115.5 "open connection" center size=6.2
arrow 180 104.6 50 95.6 navy
arrow 50 92.6 180 83.6 navy
text 115 91.5 "GET image 1" center size=6.2
arrow 180 80.6 50 71.6 red
text 115 79.5 "image 1, close" center size=6.2
arrow 50 56.6 180 47.6 navy
text 115 55.5 "open again for image 2 ..." center size=6.2
poly 255 182.6 305 182.6 305 198.6 255 198.6 thin fill=blue
text 280 188.2 "browser" center bold size=6.8
line 280 182.6 280 16.6 thin
poly 385 182.6 435 182.6 435 198.6 385 198.6 thin fill=green
text 410 188.2 "server" center bold size=6.8
line 410 182.6 410 16.6 thin
text 345 7 "(b) persistent" center bold size=7
arrow 280 176.6 410 167.6 navy
text 345 175.5 "open connection" center size=6.2
arrow 410 164.6 280 155.6 navy
arrow 280 152.6 410 143.6 navy
text 345 151.5 "GET page" center size=6.2
arrow 410 140.6 280 131.6 red
text 345 139.5 "page" center size=6.2
arrow 280 122.6 410 113.6 navy
text 345 121.5 "GET image 1" center size=6.2
arrow 410 110.6 280 101.6 red
text 345 109.5 "image 1" center size=6.2
arrow 280 92.6 410 83.6 navy
text 345 91.5 "GET image 2" center size=6.2
arrow 410 80.6 280 71.6 red
text 345 79.5 "image 2" center size=6.2
text 420 54 "" left size=7.2
line 40 176.6 40 155.6 thin
text 34 164 "RTT" right size=6.6
line 40 152.6 40 131.6 thin
text 34 140 "RTT" right size=6.6
text 345 48 "connection stays open" center italic size=6.8
:::

**Drawbacks of non-persistent connections:** (1) a new connection must be established for **each** object, with buffers and variables in the client and in the server; (2) each object suffers a delay of **two RTTs**. Browsers reduce the time by opening 5 to 10 **parallel** connections.

With **pipelining** the client sends requests back-to-back, without waiting for the replies to earlier requests.

:::note Example 9 (time to load a page)
A page has a base HTML file and 8 small images on the same server. RTT = 50 ms and each object needs 10 ms of transmission time. Find the total time for (a) non-persistent, one after the other; (b) non-persistent with 4 parallel connections; (c) persistent without pipelining; (d) persistent with pipelining. Assume that parallel transfers do not slow each other down.
(a) 9 objects × (2 × 50 + 10) = **990 ms**.
(b) Base file 110 ms, then two rounds of four images: 110 + 2 × 110 = **330 ms**.
(c) Base file 110 ms, then 8 × (50 + 10) = 480 ms: **590 ms**.
(d) 110 + 50 + 8 × 10 = **240 ms**.
:::

## 1.9.3 HTTP message format

**Request message:**

```
GET /cse/timetable.html HTTP/1.1
Host: www.college.example
Connection: close
User-agent: Mozilla/5.0
Accept-language: en
```

The first line is the **request line**, with three fields: the **method**, the **URL** and the **HTTP version**. The following lines are **header lines**. *Connection: close* tells the server not to use a persistent connection.

| Method | Purpose |
|---|---|
| **GET** | Request an object; form data can be sent in the URL (?name=asha&sem=4) |
| **POST** | Send the data of a form in the entity body |
| **HEAD** | Like GET, but the server leaves out the object (for debugging) |
| **PUT** | Upload an object to a path on the server |
| **DELETE** | Delete an object on the server |

:::fig General format of HTTP messages (sp = space, cr lf = end of line)
type: draw
size: 460 127.4
text 114 115.4 "request message" center bold size=7.2
poly 14 94 60 94 60 110 14 110 thin fill=blue
text 37 99.7 "method" center size=6.4
poly 60 94 76 94 76 110 60 110 thin fill=blue
text 68 99.7 "sp" center size=6.4
poly 76 94 138 94 138 110 76 110 thin fill=blue
text 107 99.7 "URL" center size=6.4
poly 138 94 154 94 154 110 138 110 thin fill=blue
text 146 99.7 "sp" center size=6.4
poly 154 94 200 94 200 110 154 110 thin fill=blue
text 177 99.7 "version" center size=6.4
poly 200 94 218 94 218 110 200 110 thin fill=blue
text 209 99.7 "crlf" center size=6.4
poly 14 76 88 76 88 92 14 92 thin fill=cream
text 51 81.7 "field name" center size=6.4
poly 88 76 104 76 104 92 88 92 thin fill=cream
text 96 81.7 "sp" center size=6.4
poly 104 76 188 76 188 92 104 92 thin fill=cream
text 146 81.7 "value" center size=6.4
poly 188 76 218 76 218 92 188 92 thin fill=cream
text 203 81.7 "cr lf" center size=6.4
text 114 68.4 "..." center bold size=7
poly 14 50 88 50 88 66 14 66 thin fill=cream
text 51 55.7 "field name" center size=6.4
poly 88 50 104 50 104 66 88 66 thin fill=cream
text 96 55.7 "sp" center size=6.4
poly 104 50 188 50 188 66 104 66 thin fill=cream
text 146 55.7 "value" center size=6.4
poly 188 50 218 50 218 66 188 66 thin fill=cream
text 203 55.7 "cr lf" center size=6.4
poly 14 33 44 33 44 47 14 47 thin fill=grey
text 29 37.7 "cr lf" center size=6.4
poly 14 7 218 7 218 29 14 29 thin fill=green
text 116 15.5 "entity body (used by POST)" center size=7
text 340 115.4 "response message" center bold size=7.2
poly 240 94 286 94 286 110 240 110 thin fill=blue
text 263 99.7 "version" center size=6.4
poly 286 94 302 94 302 110 286 110 thin fill=blue
text 294 99.7 "sp" center size=6.4
poly 302 94 364 94 364 110 302 110 thin fill=blue
text 333 99.7 "status code" center size=6.4
poly 364 94 380 94 380 110 364 110 thin fill=blue
text 372 99.7 "sp" center size=6.4
poly 380 94 426 94 426 110 380 110 thin fill=blue
text 403 99.7 "phrase" center size=6.4
poly 426 94 444 94 444 110 426 110 thin fill=blue
text 435 99.7 "crlf" center size=6.4
poly 240 76 314 76 314 92 240 92 thin fill=cream
text 277 81.7 "field name" center size=6.4
poly 314 76 330 76 330 92 314 92 thin fill=cream
text 322 81.7 "sp" center size=6.4
poly 330 76 414 76 414 92 330 92 thin fill=cream
text 372 81.7 "value" center size=6.4
poly 414 76 444 76 444 92 414 92 thin fill=cream
text 429 81.7 "cr lf" center size=6.4
text 340 68.4 "..." center bold size=7
poly 240 50 314 50 314 66 240 66 thin fill=cream
text 277 55.7 "field name" center size=6.4
poly 314 50 330 50 330 66 314 66 thin fill=cream
text 322 55.7 "sp" center size=6.4
poly 330 50 414 50 414 66 330 66 thin fill=cream
text 372 55.7 "value" center size=6.4
poly 414 50 444 50 444 66 414 66 thin fill=cream
text 429 55.7 "cr lf" center size=6.4
poly 240 33 270 33 270 47 240 47 thin fill=grey
text 255 37.7 "cr lf" center size=6.4
poly 240 7 444 7 444 29 240 29 thin fill=green
text 342 15.5 "entity body (the object)" center size=7
text 230 99.4 "" center size=7.2
:::

**Response message:**

```
HTTP/1.1 200 OK
Connection: close
Date: Mon, 05 Jan 2026 15:44:04 GMT
Server: Apache/2.4 (Unix)
Last-Modified: Fri, 02 Jan 2026 15:11:03 GMT
Content-Length: 6821
Content-Type: text/html

(data data data ...)
```

It has a **status line** (version, status code, phrase), header lines and the **entity body** with the object. *Date* is the time when the response was sent, and *Last-Modified* is important for caching.

| Code | Phrase | Meaning |
|---|---|---|
| **200** | OK | The request succeeded, and the object is in the response |
| **301** | Moved Permanently | The new URL is in the *Location:* header line |
| **304** | Not Modified | The copy in the cache is still up to date |
| **400** | Bad Request | The server did not understand the request |
| **404** | Not Found | The object does not exist on this server |
| **505** | HTTP Version Not Supported | The server does not support this version |

## 1.9.4 User-server interaction: cookies

HTTP is stateless, but a site often wants to identify its users. **Cookies** allow this. The technology has **four components**:

1. a cookie header line in the HTTP **response** message (*Set-cookie:*);
2. a cookie header line in the HTTP **request** message (*Cookie:*);
3. a **cookie file** kept on the user's computer and managed by the browser;
4. a **back-end database** at the web site.

:::fig Cookies keep the state of the user
type: draw
size: 460 173
poly 45 147 115 147 115 167 45 167 thin fill=blue
text 80 154.4 "browser" center bold size=7.2
line 80 147 80 7 thin
poly 265 147 335 147 335 167 265 167 thin fill=green
text 300 154.4 "web server" center bold size=7.2
line 300 147 300 7 thin
poly 379 40 449 40 449 74 379 74 thin fill=cream
text 414 58.8 "database" center bold size=7
text 414 50.2 "of users" center bold size=7
arrow 80 135 300 129 navy
text 190 135.4 "request (no cookie)" center size=6.6
arrow 300 117 80 111 red
text 190 117.4 "response + Set-Cookie: 4021" center size=6.6
arrow 80 85 300 79 navy
text 190 85.4 "request + Cookie: 4021" center size=6.6
arrow 300 67 80 61 red
text 190 67.4 "response for this user" center size=6.6
arrow 80 35 300 29 navy
text 190 35.4 "one week later: request + Cookie: 4021" center size=6.6
arrow 300 17 80 11 red
text 190 17.4 "response for this user" center size=6.6
arrow 300.5 123 384 75 thin
text 352 108.4 "new entry 4021" left size=6.6
arrow 300.5 77 378 61 thin
arrow 300.5 27 378 47 thin
text 346 26.4 "access" left size=6.6
text 74 98.4 "cookie" right size=6.6
text 74 89.4 "file: 4021" right size=6.6
:::

**Uses:** shopping carts, recommendations, login sessions (web mail). **Criticism:** cookies can be used to collect information about a user and to sell it, so they are a threat to **privacy**.

## 1.9.5 Web caching

A **web cache (proxy server)** satisfies HTTP requests on behalf of an origin server. It has its own disk storage and keeps copies of recently requested objects.

:::fig A web cache answers requests on behalf of the origin server
type: draw
size: 460 103
poly 12 77 76 77 76 97 12 97 thin fill=blue
text 44 84.5 "browser 1" center size=7
poly 12 7 76 7 76 27 12 27 thin fill=blue
text 44 14.5 "browser 2" center size=7
poly 158 34 242 34 242 70 158 70 thin fill=cream
text 200 53.7 "web cache" center bold size=7.2
text 200 45.1 "(proxy server)" center bold size=7.2
poly 358 77 442 77 442 97 358 97 thin fill=green
text 400 84.5 "origin server" center size=7
poly 358 7 442 7 442 27 358 27 thin fill=green
text 400 14.5 "origin server" center size=7
arrow 76.5 90 157 64 navy
arrow 157 56 76.5 82 red
arrow 76.5 22 157 48 navy
arrow 157 40 76.5 14 red
arrow 242.5 62 357 90 navy
arrow 357 82 242.5 54 red
arrow 242.5 41 357 21 dash
text 122 85.4 "request" center size=6.6
text 110 52.4 "response" center size=6.6
text 296 85.4 "only if not in the cache" center size=6.6
text 200 22.4 "fast access inside the" center italic size=6.4
text 200 13.4 "institution" center italic size=6.4
:::

1. The browser opens a TCP connection to the cache and sends the request.
2. If the cache has a copy, it returns the object to the browser.
3. If not, the cache opens a connection to the **origin server** and asks for the object.
4. The cache stores a copy and sends another copy to the browser.

So a cache is **both a server and a client**. **Advantages:** (1) a shorter response time; (2) less traffic on the access link of the institution, so the upgrade can wait; (3) less web traffic in the whole Internet. **CDNs (content distribution networks)** install many caches all over the world.

:::note Example 10 (benefit of a cache)
A college LAN (1 Gbps) is connected to the Internet by a 15-Mbps access link. The browsers make 28 requests/s, and the average object has 500 000 bits. The delay on the Internet side is 2 s. (a) Find the traffic intensities. (b) A cache with a hit rate of 0.4 is installed. Find the new intensity of the access link and the average response time, if a hit takes 0.01 s and a miss 2.01 s.
(a) Traffic: 28 × 0.5 Mb = 14 Mbps. LAN: 14/1000 = **0.014**. Access link: 14/15 = **0.93**: the delays are very large.
(b) 0.6 × 0.93 = **0.56**, so the queues are short. Average time: 0.4 × 0.01 + 0.6 × 2.01 = **1.21 s**. An upgrade of the link to 150 Mbps would still give about 2 s and cost more.
:::

## 1.9.6 The conditional GET

The copy in a cache may be **stale**: the object may have changed on the server. The **conditional GET** lets the cache check it. A request is a conditional GET if (1) it uses the method GET and (2) it includes the header line **If-Modified-Since:**.

```
GET /cse/timetable.html HTTP/1.1
Host: www.college.example
If-Modified-Since: Fri, 02 Jan 2026 15:11:03 GMT

HTTP/1.1 304 Not Modified
Date: Sat, 10 Jan 2026 09:39:29 GMT
Server: Apache/2.4 (Unix)
```

If the object has not changed, the server answers **304 Not Modified** with an **empty entity body**. No bandwidth is wasted. If it has changed, the server sends the new object with 200 OK.

**Python program: a small web server with a cookie and the conditional GET**

```
import socket, threading

PAGE = "<h1>Module 1 notes</h1>"
CHANGED = "Mon, 05 Jan 2026 10:00:00 GMT"        # last change of the page

def server(sock):
    for _ in range(3):
        conn, _ = sock.accept()                  # one connection per object
        lines = conn.recv(2048).decode().split("\r\n")
        method, path, version = lines[0].split()
        head = dict(l.split(": ", 1) for l in lines[1:] if l)
        status, body, extra = "200 OK", PAGE, ""
        if path != "/notes.html":
            status, body = "404 Not Found", ""
        elif head.get("If-Modified-Since") == CHANGED:
            status, body = "304 Not Modified", ""     # conditional GET
        if "Cookie" not in head:
            extra = "Set-Cookie: id=4021\r\n"
        conn.sendall((f"HTTP/1.1 {status}\r\nLast-Modified: {CHANGED}\r\n{extra}"
                      f"Content-Length: {len(body)}\r\nConnection: close\r\n\r\n{body}").encode())
        conn.close()

def get(port, path, *headers):
    with socket.create_connection(("127.0.0.1", port)) as c:
        lines = [f"GET {path} HTTP/1.1", "Host: localhost", *headers, "", ""]
        c.sendall("\r\n".join(lines).encode())
        reply = b""
        while part := c.recv(2048): reply += part
    print(">", path, *headers)
    print("\n".join("  " + x for x in reply.decode().split("\r\n") if x))

s = socket.create_server(("127.0.0.1", 0))
threading.Thread(target=server, args=(s,), daemon=True).start()
port = s.getsockname()[1]
get(port, "/notes.html")
get(port, "/notes.html", "Cookie: id=4021", "If-Modified-Since: " + CHANGED)
get(port, "/old.html", "Cookie: id=4021")
```

**Output:**

```
> /notes.html
  HTTP/1.1 200 OK
  Last-Modified: Mon, 05 Jan 2026 10:00:00 GMT
  Set-Cookie: id=4021
  Content-Length: 23
  Connection: close
  <h1>Module 1 notes</h1>
> /notes.html Cookie: id=4021 If-Modified-Since: Mon, 05 Jan 2026 10:00:00 GMT
  HTTP/1.1 304 Not Modified
  Last-Modified: Mon, 05 Jan 2026 10:00:00 GMT
  Content-Length: 0
  Connection: close
> /old.html Cookie: id=4021
  HTTP/1.1 404 Not Found
  Last-Modified: Mon, 05 Jan 2026 10:00:00 GMT
  Content-Length: 0
  Connection: close
```

# 1.10 File Transfer: FTP

With **FTP (File Transfer Protocol)** a user transfers files to and from a remote host. The user gives an identification and a password first.

:::fig FTP uses two parallel TCP connections
type: draw
size: 460 69.6
poly 30 7.6 130 7.6 130 63.6 30 63.6 thin fill=blue
text 80 32.9 "FTP client" center bold size=7.4
poly 330 7.6 430 7.6 430 63.6 330 63.6 thin fill=green
text 380 32.9 "FTP server" center bold size=7.4
arrow 130.5 49.6 329.5 49.6 navy
arrow 329.5 49.6 130.5 49.6 navy
arrow 130.5 19.6 329.5 19.6 red
arrow 329.5 19.6 130.5 19.6 red
text 230 54 "control connection, TCP port 21" center size=7
text 230 24 "data connection, TCP port 20" center size=7
text 230 37 "commands and replies, open for the whole session" center italic size=6.2
text 230 7 "one connection for each file" center italic size=6.2
:::

- **Control connection** (port 21): identification, password, commands to change the directory, and commands to *put* and *get* files. It stays open during the whole session.
- **Data connection** (port 20): sends **exactly one file** and is then closed. It is opened again for the next file.
- Because of the separate control connection FTP sends its control information **out-of-band**. HTTP sends the header lines in the same connection as the file: **in-band**.
- The server must **maintain state** about the user: the account and the current directory. This limits the number of sessions.

## 1.10.1 FTP commands and replies

The commands are sent over the control connection in 7-bit ASCII. Each command has four capital letters, and some have arguments.

| Command | Meaning |
|---|---|
| **USER username** | Send the user identification |
| **PASS password** | Send the password |
| **LIST** | Ask for a list of the files in the current directory (sent over a data connection) |
| **RETR filename** | Retrieve (get) a file |
| **STOR filename** | Store (put) a file on the remote host |
| **QUIT** | End the session |

Each command is followed by a reply: a three-digit number with an optional message.

| Reply | Message |
|---|---|
| **331** | Username OK, password required |
| **125** | Data connection already open; transfer starting |
| **425** | Can't open data connection |
| **452** | Error writing file |

| Point | HTTP | FTP |
|---|---|---|
| Connections | One TCP connection | Two: control and data |
| Control information | In-band | Out-of-band |
| State | Stateless | Keeps the state of the user |
| Port | 80 | 21 and 20 |

# 1.11 Electronic Mail in the Internet: SMTP

E-mail is an **asynchronous** medium: people send and read messages when it is convenient. The mail system has three major components:

- **User agents:** let users read, reply to, forward, save and compose messages (Outlook, Gmail).
- **Mail servers:** each recipient has a **mailbox** on a server; outgoing messages wait in a **message queue**.
- **SMTP (Simple Mail Transfer Protocol):** transfers messages from the sender's mail server to the recipient's mail server.

:::fig The path of an e-mail message
type: draw
size: 460 83.6
poly 8 43.6 84 43.6 84 71.6 8 71.6 thin fill=blue
text 46 59.4 "Ravi's" center bold size=7
text 46 50.8 "user agent" center bold size=7
poly 126 37.6 214 37.6 214 77.6 126 77.6 thin fill=cream
text 170 67 "Ravi's mail server" center bold size=6.6
poly 140 43.6 155 43.6 155 55.6 140 55.6 thin fill=white
poly 155 43.6 170 43.6 170 55.6 155 55.6 thin fill=white
poly 170 43.6 185 43.6 185 55.6 170 55.6 thin fill=white
poly 185 43.6 200 43.6 200 55.6 185 55.6 thin fill=white
poly 262 37.6 350 37.6 350 77.6 262 77.6 thin fill=cream
text 306 67 "Meena's mail server" center bold size=6.6
poly 276 43.6 336 43.6 336 55.6 276 55.6 thin fill=white
text 306 47.3 "mailbox" center size=6.4
poly 390 43.6 458 43.6 458 71.6 390 71.6 thin fill=green
text 424 59.4 "Meena's" center bold size=7
text 424 50.8 "user agent" center bold size=7
arrow 84.5 57.6 125.5 57.6 navy
arrow 214.5 57.6 261.5 57.6 navy
arrow 350.5 57.6 389.5 57.6 navy
text 105 62 "SMTP" center bold size=6.6
text 238 62 "SMTP" center bold size=6.6
text 370 67 "POP3," center bold size=6.4
text 370 60.5 "IMAP" center bold size=6.4
text 170 27 "message queue" center italic size=6.6
text 105 7 "push" center size=6.8
text 238 7 "push (TCP port 25)" center size=6.8
text 370 7 "pull" center size=6.8
:::

**How Ravi sends a message to Meena:**

1. Ravi writes the message in his user agent, gives the address meena@science.example and sends it.
2. The user agent sends the message to Ravi's mail server, where it is placed in the message queue.
3. The client side of SMTP on Ravi's server sees the message and opens a TCP connection to the SMTP server on Meena's mail server (port **25**).
4. After the SMTP **handshake** the client sends the message over the TCP connection.
5. The server side of SMTP receives the message and places it in Meena's mailbox.
6. Meena reads the message with her user agent whenever she likes.

SMTP does **not** use intermediate mail servers. If Meena's server is down, the message stays on **Ravi's** server, which tries again, often every 30 minutes.

## 1.11.1 An SMTP dialogue

S is the server (science.example) and C is the client (college.example):

```
S: 220 science.example
C: HELO college.example
S: 250 Hello college.example, pleased to meet you
C: MAIL FROM: <ravi@college.example>
S: 250 ravi@college.example ... Sender ok
C: RCPT TO: <meena@science.example>
S: 250 meena@science.example ... Recipient ok
C: DATA
S: 354 Enter mail, end with "." on a line by itself
C: Shall we study networks on Sunday?
C: At 10 in the library?
C: .
S: 250 Message accepted for delivery
C: QUIT
S: 221 science.example closing connection
```

The client uses five commands: **HELO, MAIL FROM, RCPT TO, DATA** and **QUIT**. A line with a single period marks the end of the message. SMTP uses **persistent** connections: several messages for the same server go over one TCP connection.

| Point | HTTP | SMTP |
|---|---|---|
| Kind of protocol | **Pull**: the user pulls information from a server | **Push**: the sending server pushes the file |
| Who opens the connection | The machine that wants to receive | The machine that wants to send |
| Encoding | No restriction | Each message in 7-bit ASCII |
| Text and images | Each object in its own response | All the objects in one message |

## 1.11.2 Message format, MIME and access protocols

- A message has a **header** and a **body**, separated by a blank line. Every header must have *From:* and *To:* lines; *Subject:* is optional. They are different from the SMTP commands MAIL FROM and RCPT TO.
- **MIME** (Multipurpose Internet Mail Extensions) defines header lines for non-ASCII data, such as *Content-Type: image/jpeg* and *Content-Transfer-Encoding: base64*.
- SMTP cannot be used to *read* the mailbox, because it is a push protocol. For this there are **POP3** (port 110; simple, download and delete or download and keep), **IMAP** (port 143; folders on the server) and **HTTP** (web mail).

:::note Example 11 (base64)
An image of 3000 bytes is sent by e-mail with base64 encoding. How many characters are sent?
Base64 turns each group of 3 bytes (24 bits) into 4 characters of 6 bits. 3000/3 × 4 = **4000 characters**, an increase of 33%.
:::

# 1.12 Practice (with answers)

:::panel
1. **What is the difference between a protocol and a service?** A service is offered to the layer above; a protocol is used between peers.
2. **Which OSI layer finds the route?** The network layer.
3. **How many links has a full mesh of 10 nodes?** 10 × 9/2 = 45.
4. **Find the Nyquist rate for B = 3 kHz and V = 16.** 2 × 3000 × 4 = 24 kbps.
5. **Find the Shannon capacity for B = 1 MHz and S/N = 63.** 10^{6} × log_{2}64 = 6 Mbps.
6. **Which protocol has no error and flow control: X.25 or frame relay?** Frame relay.
7. **What is the wavelength at 1 GHz?** 30 cm.
8. **Which header line makes a GET conditional?** If-Modified-Since.
9. **Why is FTP called out-of-band?** It uses a separate control connection.
10. **How does SMTP mark the end of a message?** With a line that has only a period.
:::

# Quick Revision

:::panel
- PAN, LAN, MAN, WAN, Internet; bus, ring, star, mesh.
- Layers, peers, protocols, interfaces; each layer adds a header.
- OSI: physical, data link, network, transport, session, presentation, application. TCP/IP: link, internet, transport, application.
- X.25: virtual circuits with error control at each hop. Frame relay: no error or flow control.
- Nyquist: 2B log_{2}V. Shannon: B log_{2}(1 + S/N).
- Media: twisted pair, coax, power line, fibre. Wireless: radio, microwave, infrared, light, satellites.
- HTTP: stateless, TCP port 80; non-persistent 2 RTT per object; persistent keeps the connection open.
- Cookies: Set-cookie, Cookie, file, database. Cache = proxy. Conditional GET gives 304.
- FTP: control port 21, data port 20. USER, PASS, LIST, RETR, STOR.
- SMTP: port 25, push; HELO, MAIL FROM, RCPT TO, DATA, QUIT.
:::

# 1.13 Important Exam Questions

:::panel
1. Explain the uses of computer networks.
2. Classify networks by transmission technology and scale. Explain LAN, MAN and WAN.
3. Explain protocol hierarchies and the design issues for the layers.
4. Differentiate connection-oriented and connectionless services. Explain the service primitives.
5. Explain the OSI reference model with a diagram.
6. Explain the TCP/IP model and compare it with OSI.
7. Explain X.25 and frame relay. Compare them.
8. State the theorems of Nyquist and Shannon. Solve problems on the maximum data rate.
9. Explain guided transmission media. Compare fibre optics with copper wire.
10. Explain the electromagnetic spectrum and the kinds of wireless transmission.
11. Explain non-persistent and persistent HTTP connections with a diagram.
12. Explain the HTTP request and response message formats.
13. Explain cookies, web caching and the conditional GET.
14. Explain FTP with its commands and replies.
15. Explain how SMTP transfers e-mail. Compare SMTP with HTTP.
:::
