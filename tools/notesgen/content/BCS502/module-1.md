---
code: BCS502
subject: Computer Networks
scheme: VTU 2022 Scheme
module: 1
title: Introduction, Network Models, Transmission Media and Packet Switching
syllabus: Introduction: data communications, networks, network types. Network models: protocol layering, TCP/IP protocol suite, the OSI model. Introduction to the physical layer: transmission media, guided media, unguided media: wireless. Switching: packet switching and its types. (Text: Behrouz A. Forouzan, Data Communications and Networking, 5th edition, chapters 1.1 to 1.3, 2.1 to 2.3, 7.1 to 7.3, 8.3) 
---

# 1.1 Data Communications

**Data communications** is the exchange of data between two devices through a transmission medium, such as a wire cable. **Telecommunication** means communication at a distance.

The effectiveness of a data communication system depends on **four characteristics**:

1. **Delivery:** the data must reach the correct destination, and only that device or user.
2. **Accuracy:** the data must arrive without changes. Data that were altered on the way and not corrected are useless.
3. **Timeliness:** the data must arrive in time. Late audio and video are useless. Delivery in the order of production without a significant delay is **real-time** transmission.
4. **Jitter:** the variation in the arrival time of the packets. Example: some video packets arrive with a delay of 30 ms and others with 40 ms. The result is uneven video quality.

## 1.1.1 The five components

:::fig The five components of data communication
type: draw
size: 460 101.6
poly 35 14.6 105 14.6 105 40.6 35 40.6 thin fill=blue
text 70 24.8 "Sender" center bold size=7.8
poly 24 55.6 116 55.6 116 95.6 24 95.6 thin fill=lav
text 70 77.4 "Protocol" center size=7
text 70 68.8 "rule 1, rule 2, ..." center size=7
line 70 40.6 70 55.6 thin
poly 355 14.6 425 14.6 425 40.6 355 40.6 thin fill=blue
text 390 24.8 "Receiver" center bold size=7.8
poly 344 55.6 436 55.6 436 95.6 344 95.6 thin fill=lav
text 390 77.4 "Protocol" center size=7
text 390 68.8 "rule 1, rule 2, ..." center size=7
line 390 40.6 390 55.6 thin
line 105 27.6 355 27.6 thick
poly 195 32.6 265 32.6 265 50.6 195 50.6 thin fill=cream
text 230 38.9 "Message" center bold size=7.4
arrow 268 41.6 300 41.6 navy
text 230 7 "Transmission medium" center size=7.4
:::

| Component | Meaning | Example |
|---|---|---|
| **Message** | The information (data) to be communicated | Text, numbers, pictures, audio, video |
| **Sender** | The device that sends the message | Computer, phone, camera |
| **Receiver** | The device that receives the message | Computer, television |
| **Transmission medium** | The physical path from sender to receiver | Twisted pair, coaxial cable, fibre, radio waves |
| **Protocol** | The set of rules that govern the communication. Without a protocol two devices may be connected but cannot communicate, like two people who speak different languages | TCP, IP, HTTP |

**Key elements of a protocol:** **syntax** (the format of the data), **semantics** (the meaning of each part) and **timing** (when to send and how fast).

## 1.1.2 Data representation

- **Text:** a bit pattern for each symbol. **Unicode** uses up to 32 bits for every character of every language. **ASCII** is the first 128 characters of Unicode.
- **Numbers:** converted directly to binary, which makes calculations simple.
- **Images:** a matrix of **pixels** (picture elements). The size depends on the **resolution**. Black and white needs 1 bit per pixel, four levels of grey need 2 bits. Colours are given as **RGB** (red, green, blue) or **YCM**.
- **Audio:** the recording of sound or music. It is continuous, not discrete.
- **Video:** a picture or movie, either continuous (TV camera) or a combination of discrete images.

## 1.1.3 Data flow

:::fig Data flow
type: draw
size: 460 111
text 14 88.9 "(a) simplex" left bold size=7.4
poly 109 83 171 83 171 105 109 105 thin fill=blue
text 140 91.4 "Keyboard" center size=7.2
poly 359 83 421 83 421 105 359 105 thin fill=green
text 390 91.4 "Computer" center size=7.2
arrow 173 94 357 94 navy
text 265 98.9 "data" center size=6.8
text 14 50.9 "(b) half-duplex" left bold size=7.4
poly 109 45 171 45 171 67 109 67 thin fill=blue
text 140 53.4 "Station A" center size=7.2
poly 359 45 421 45 421 67 359 67 thin fill=green
text 390 53.4 "Station B" center size=7.2
arrow 173 61 357 61 navy
text 265 65.4 "at time 1" center size=6.8
arrow 357 50 173 50 red
text 265 38.4 "at time 2" center size=6.8
text 14 12.9 "(c) full-duplex" left bold size=7.4
poly 109 7 171 7 171 29 109 29 thin fill=blue
text 140 15.4 "Station A" center size=7.2
poly 359 7 421 7 421 29 359 29 thin fill=green
text 390 15.4 "Station B" center size=7.2
arrow 173 23 357 23 navy
arrow 357 12 173 12 red
text 265 27.4 "both directions all the time" center size=6.8
:::

| Mode | Direction | Capacity of the channel | Example |
|---|---|---|---|
| **Simplex** | One direction only | Used completely for one direction | Keyboard, monitor |
| **Half-duplex** | Both, but not at the same time | Used completely by the device that is sending | Walkie-talkie |
| **Full-duplex** | Both at the same time | Shared between the two directions | Telephone |

# 1.2 Networks

A **network** is the interconnection of a set of devices that can communicate. A device can be a **host** (computer, phone) or a **connecting device**: a **router** connects networks, a **switch** connects devices, and a **modem** changes the form of the data.

## 1.2.1 Network criteria

- **Performance:** measured by the **transit time** (time for a message to travel from one device to another) and the **response time** (time between an inquiry and the answer). It is evaluated by two metrics: **throughput** and **delay**. More throughput and less delay are wanted, but these two contradict each other: more data sent can cause congestion and a larger delay.
- **Reliability:** the frequency of failures, the time to recover from a failure, and the robustness in a catastrophe.
- **Security:** protecting the data from unauthorized access and from damage, and having policies to recover from losses.

## 1.2.2 Type of connection

- **Point-to-point:** a dedicated link between two devices. The entire capacity is reserved for them. Example: a remote control and a television.
- **Multipoint (multidrop):** more than two devices share one link. The capacity is shared in **space** (used at the same time) or in **time** (the users take turns).

## 1.2.3 Physical topology

The **physical topology** is the geometric arrangement of the links and the devices (**nodes**).

:::fig Physical topologies: bus, ring, star and mesh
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

| Point | Mesh | Star | Bus | Ring |
|---|---|---|---|---|
| Connection | Dedicated link between every two devices | Each device to a central **hub** | One long cable (**backbone**) with drop lines and taps | Each device to its two neighbours, with a repeater in each device |
| Links for n devices | n(n − 1)/2 | n | 1 backbone and n drop lines | n |
| Ports per device | n − 1 | 1 | 1 | 2 |
| Advantages | No traffic problems; robust; private and secure; faults are found easily | Less expensive than mesh; easy to install; only one link fails at a time | Easy to install; least cabling | Easy to install and reconfigure; faults are isolated by an alarm |
| Disadvantages | Much cabling and many ports; expensive | If the hub fails, the whole network fails | Difficult to add devices; a break in the cable stops everything | One-way traffic; a break can disable the whole ring (solved by a dual ring) |
| Use | Connection of telephone regional offices | LANs today | Early Ethernet | IBM token ring |

:::note Example 1 (number of links)
Six devices must be connected. How many cables and ports are needed for a mesh, a star and a ring?
Mesh: 6 × 5/2 = **15 cables** and 6 × 5 = **30 ports** (5 in each device).
Star: **6 cables** and one port in each device (and 6 ports in the hub). Ring: **6 cables** and 2 ports in each device.
:::

# 1.3 Network Types

Networks are classified by their size, the area they cover and their ownership.

## 1.3.1 LAN and WAN

- **Local area network (LAN):** usually privately owned. It connects hosts in one office, building or campus. Each host has an **address** that identifies it in the LAN. In the past all the hosts were connected by a common cable, and every host received every packet. Today a **switch** sends a packet only to its destination.
- **Wide area network (WAN):** covers a town, a state, a country or the world. It connects switches, routers or modems. It is normally created and run by communication companies and is **leased**.

There are two kinds of WAN:

- **Point-to-point WAN:** connects two devices through a medium.
- **Switched WAN:** has more than two ends. It is used in the backbone of global communication. It is a combination of several point-to-point WANs connected by switches.

| Point | LAN | WAN |
|---|---|---|
| Size | Limited: office, building, campus | Large: town, country, world |
| Connects | Hosts | Connecting devices (switches, routers, modems) |
| Owner | The organization that uses it | A communication company; leased |
| Speed and delay | High speed, small delay | Lower speed, larger delay |
| Example | Ethernet of a college, Wi-Fi | Optical network of a telephone company |

**Internetwork (internet):** when two or more networks are connected, they make an internetwork. Example: a company has LANs in Bengaluru and Mysuru. A leased point-to-point WAN connects them through two **routers**.

:::fig An internetwork of two LANs and one WAN
type: draw
size: 460 105
poly 55 33.6 95 33.6 95 49.6 55 49.6 thin fill=cream
text 75 39.2 "switch" center size=6.6
line 59.6 49.6 31 69.6 thin
poly 16 70.1 46 70.1 46 85.1 16 85.1 thin fill=blue
text 31 75.3 "host" center size=6.4
line 75 49.6 75 69.6 thin
poly 60 70.1 90 70.1 90 85.1 60 85.1 thin fill=blue
text 75 75.3 "host" center size=6.4
line 90.4 49.6 119 69.6 thin
poly 104 70.1 134 70.1 134 85.1 104 85.1 thin fill=blue
text 119 75.3 "host" center size=6.4
text 75 93 "LAN, Bengaluru" center bold size=7.2
poly 365 33.6 405 33.6 405 49.6 365 49.6 thin fill=cream
text 385 39.2 "switch" center size=6.6
line 369.6 49.6 341 69.6 thin
poly 326 70.1 356 70.1 356 85.1 326 85.1 thin fill=blue
text 341 75.3 "host" center size=6.4
line 385 49.6 385 69.6 thin
poly 370 70.1 400 70.1 400 85.1 370 85.1 thin fill=blue
text 385 75.3 "host" center size=6.4
line 400.4 49.6 429 69.6 thin
poly 414 70.1 444 70.1 444 85.1 414 85.1 thin fill=blue
text 429 75.3 "host" center size=6.4
text 385 93 "LAN, Mysuru" center bold size=7.2
circle 160 41.6 12 thin fill=cream
text 160 36.4 "R1" center bold size=7
circle 300 41.6 12 thin fill=cream
text 300 36.4 "R2" center bold size=7
line 95 41.6 148 41.6 thin
line 312 41.6 365 41.6 thin
line 172 41.6 288 41.6 thick
text 230 46 "point-to-point WAN" center size=7
text 230 7 "R1, R2: routers" center size=6.8
:::

## 1.3.2 Switching

An internet is a **switched network**: a switch connects at least two links and forwards data between them when required.

- **Circuit-switched network:** a dedicated connection, called a **circuit**, is always available between the two end systems. The switch only makes it active or inactive. Example: the old telephone network. It is efficient only when it works at its full capacity.
- **Packet-switched network:** the computers exchange blocks of data called **packets**. Switches (routers) can **store and forward** the packets. So the capacity of a line can be smaller, but packets may be delayed in a **queue** when the line is busy.

:::note Example 2 (circuit and packet switching)
Four telephones at each of two offices are connected by a line that can carry the data of two phones at a time. Each phone needs 64 kbps. What happens if four people want to talk in a circuit-switched network? And what happens to the packets of four computers in a packet-switched network?
The line has a capacity of 2 × 64 = **128 kbps**. Circuit switching: only **two** calls are possible; the other two people must wait. If only one person talks, half of the line is wasted.
Packet switching: all four computers can send. If the sum is more than 128 kbps, the packets wait in the **queue of the router**: a longer delay, but nobody is refused.
:::

## 1.3.3 The Internet

The most important internet is **the Internet** (capital I): thousands of interconnected networks.

- **Backbones** at the top level are large networks owned by communication companies. They are connected through **peering points**.
- **Provider networks** at the second level use the services of the backbones for a fee.
- **Customer networks** at the edge use the Internet and pay the provider networks.
- Backbones and provider networks are also called **Internet Service Providers (ISPs)**: international, and national or regional ISPs.

**Accessing the Internet:** (1) through **telephone networks**: dial-up service or **DSL** (voice and data at the same time, higher speed); (2) through **cable networks**; (3) through **wireless networks**; (4) by a **direct connection**: a large organization leases a high-speed WAN and becomes a local ISP.

# 1.4 Protocol Layering

If communication is simple, one protocol is enough. If it is complex, the task is divided between different **layers**, and each layer needs its own protocol.

**Scenario 1.** Asha and Ravi are neighbours. They talk face to face in the same language. One layer is enough. Rules: greet first, use the proper words, do not speak while the other person is speaking, say goodbye.

**Scenario 2.** One of them moves to another city. They write letters, and they want to keep their ideas secret. Now three layers are needed on each side:

| Layer | Asha sends | Ravi receives |
|---|---|---|
| 3 | Writes the **plaintext** of the letter | Reads the plaintext |
| 2 | **Encrypts** it into ciphertext | **Decrypts** it into plaintext |
| 1 | Puts it into an envelope with the addresses and **mails** it | Takes the letter from the mailbox and removes the envelope |

**Advantages of protocol layering:**

1. A complex task is divided into several **smaller and simpler** tasks.
2. **Modularity:** a layer is a black box with inputs and outputs. It can be replaced by another one that gives the same output for the same input.
3. The **services are separated from the implementation.**
4. Intermediate systems need only some of the layers, so they are cheaper.

**Principles of protocol layering:**

- **First principle:** for bidirectional communication, each layer must perform **two opposite tasks**, one in each direction (listen and talk, encrypt and decrypt, send mail and receive mail).
- **Second principle:** the two objects under each layer at both sites must be **identical** (for example the same plaintext under layer 3, and the same ciphertext letter under layer 2).

**Logical connections:** between each pair of equal layers there is an imaginary (logical) connection. The layer can think that it sends its object directly to the same layer at the other site.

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

# 1.5 The TCP/IP Protocol Suite

**TCP/IP** is the protocol suite (a set of protocols organized in layers) that is used in the Internet today. It is a **hierarchical** protocol: each upper-level protocol is supported by the services of one or more lower-level protocols. The original suite had four software layers; today it is seen as a **five-layer** model.

:::fig The layers in the hosts and in a router; dashed: logical connections
type: draw
size: 460 160
poly 22 125.1 98 125.1 98 144.1 22 144.1 thin fill=blue
text 60 132.1 "Application" center size=7
poly 22 103.1 98 103.1 98 122.1 22 122.1 thin fill=green
text 60 110.1 "Transport" center size=7
poly 22 81.1 98 81.1 98 100.1 22 100.1 thin fill=cream
text 60 88.1 "Network" center size=7
poly 22 59.1 98 59.1 98 78.1 22 78.1 thin fill=pink
text 60 66.1 "Data link" center size=7
poly 22 37.1 98 37.1 98 56.1 22 56.1 thin fill=lav
text 60 44.1 "Physical" center size=7
poly 362 125.1 438 125.1 438 144.1 362 144.1 thin fill=blue
text 400 132.1 "Application" center size=7
poly 362 103.1 438 103.1 438 122.1 362 122.1 thin fill=green
text 400 110.1 "Transport" center size=7
poly 362 81.1 438 81.1 438 100.1 362 100.1 thin fill=cream
text 400 88.1 "Network" center size=7
poly 362 59.1 438 59.1 438 78.1 362 78.1 thin fill=pink
text 400 66.1 "Data link" center size=7
poly 362 37.1 438 37.1 438 56.1 362 56.1 thin fill=lav
text 400 44.1 "Physical" center size=7
poly 170 59.1 228 59.1 228 78.1 170 78.1 thin fill=pink
text 199 66.2 "Data link" center size=6.6
poly 170 37.1 228 37.1 228 56.1 170 56.1 thin fill=lav
text 199 44.2 "Physical" center size=6.6
poly 232 59.1 290 59.1 290 78.1 232 78.1 thin fill=pink
text 261 66.2 "Data link" center size=6.6
poly 232 37.1 290 37.1 290 56.1 232 56.1 thin fill=lav
text 261 44.2 "Physical" center size=6.6
poly 170 81.1 290 81.1 290 100.1 170 100.1 thin fill=cream
text 230 88.1 "Network" center size=7
line 99 134.6 361 134.6 dash
text 230 138.5 "message" center size=6.6
line 99 112.6 361 112.6 dash
text 230 116.5 "segment or user datagram" center size=6.6
line 99 90.6 169 90.6 dash
text 134 94 "datagram" center size=6.6
line 291 90.6 361 90.6 dash
text 326 94 "datagram" center size=6.6
line 99 68.6 169 68.6 dash
text 134 72 "frame" center size=6.6
line 291 68.6 361 68.6 dash
text 326 72 "frame" center size=6.6
line 99 46.6 169 46.6 dash
text 134 50 "bits" center size=6.6
line 291 46.6 361 46.6 dash
text 326 50 "bits" center size=6.6
line 60 36.6 60 20.6 navy
line 60 20.6 199 20.6 navy
line 199 20.6 199 36.6 navy
line 261 36.6 261 20.6 navy
line 261 20.6 400 20.6 navy
line 400 20.6 400 36.6 navy
text 130 7 "link 1" center size=7
text 330 7 "link 2" center size=7
text 60 148 "Source host" center bold size=7.4
text 400 148 "Destination host" center bold size=7.4
text 230 148 "Router" center bold size=7.4
:::

- The **hosts** use all five layers.
- A **router** uses only three layers, because it is involved in the **network layer**. For each link it has one combination of a link-layer and a physical-layer protocol.
- A **link-layer switch** uses only two layers.
- The logical connections of the application, transport and network layers are **end-to-end**. Those of the data-link and physical layers are **hop-to-hop**, where a hop is a host or a router.

## 1.5.1 Description of each layer

| Layer | Data unit | Duty | Protocols |
|---|---|---|---|
| **5 Application** | Message | Communication between two **processes** (programs) | HTTP, SMTP, FTP, TELNET, SSH, SNMP, DNS |
| **4 Transport** | Segment or user datagram | Takes the message from the application layer and delivers it to the application program at the other host (**process-to-process**) | **TCP** (connection-oriented; flow, error and congestion control), **UDP** (connectionless, simple), SCTP |
| **3 Network** | Datagram | **Host-to-host** delivery and **routing**: choosing the best route | **IP** (no flow, error or congestion control), ICMP, IGMP, DHCP, ARP; routing protocols |
| **2 Data link** | Frame | Takes the datagram and moves it across **one link** | Any standard: Ethernet, Wi-Fi, PPP |
| **1 Physical** | Bit | Carries the single bits of the frame across the link, as electrical or optical signals | Transmission media |

## 1.5.2 Encapsulation and decapsulation

:::fig Encapsulation (blue arrows) and decapsulation (red arrows)
type: draw
size: 460 140.4
poly 88 107.5 138 107.5 138 122.5 88 122.5 thin fill=blue
text 113 112.6 "message" center size=6.6
poly 402 107.5 452 107.5 452 122.5 402 122.5 thin fill=blue
text 427 112.6 "message" center size=6.6
text 145 110 "Application" left size=6.6
text 346 110 "Application" right size=6.6
arrow 113 107 113 95 navy
arrow 427 95 427 107 red
poly 72 79.5 88 79.5 88 94.5 72 94.5 thin fill=green
text 80 84.6 "H4" center size=6.6
poly 88 79.5 138 79.5 138 94.5 88 94.5 thin fill=blue
text 113 84.6 "message" center size=6.6
poly 386 79.5 402 79.5 402 94.5 386 94.5 thin fill=green
text 394 84.6 "H4" center size=6.6
poly 402 79.5 452 79.5 452 94.5 402 94.5 thin fill=blue
text 427 84.6 "message" center size=6.6
text 145 82 "Transport" left size=6.6
text 346 82 "Transport" right size=6.6
arrow 113 79 113 67 navy
arrow 427 67 427 79 red
poly 56 51.5 72 51.5 72 66.5 56 66.5 thin fill=cream
text 64 56.6 "H3" center size=6.6
poly 72 51.5 88 51.5 88 66.5 72 66.5 thin fill=green
text 80 56.6 "H4" center size=6.6
poly 88 51.5 138 51.5 138 66.5 88 66.5 thin fill=blue
text 113 56.6 "message" center size=6.6
poly 370 51.5 386 51.5 386 66.5 370 66.5 thin fill=cream
text 378 56.6 "H3" center size=6.6
poly 386 51.5 402 51.5 402 66.5 386 66.5 thin fill=green
text 394 56.6 "H4" center size=6.6
poly 402 51.5 452 51.5 452 66.5 402 66.5 thin fill=blue
text 427 56.6 "message" center size=6.6
text 145 54 "Network" left size=6.6
text 346 54 "Network" right size=6.6
arrow 113 51 113 39 navy
arrow 427 39 427 51 red
poly 40 23.5 56 23.5 56 38.5 40 38.5 thin fill=pink
text 48 28.6 "H2" center size=6.6
poly 56 23.5 72 23.5 72 38.5 56 38.5 thin fill=cream
text 64 28.6 "H3" center size=6.6
poly 72 23.5 88 23.5 88 38.5 72 38.5 thin fill=green
text 80 28.6 "H4" center size=6.6
poly 88 23.5 138 23.5 138 38.5 88 38.5 thin fill=blue
text 113 28.6 "message" center size=6.6
poly 354 23.5 370 23.5 370 38.5 354 38.5 thin fill=pink
text 362 28.6 "H2" center size=6.6
poly 370 23.5 386 23.5 386 38.5 370 38.5 thin fill=cream
text 378 28.6 "H3" center size=6.6
poly 386 23.5 402 23.5 402 38.5 386 38.5 thin fill=green
text 394 28.6 "H4" center size=6.6
poly 402 23.5 452 23.5 452 38.5 402 38.5 thin fill=blue
text 427 28.6 "message" center size=6.6
text 145 26 "Data link" left size=6.6
text 346 26 "Data link" right size=6.6
poly 213 48 279 48 279 70 213 70 thin fill=cream
text 246 56.6 "datagram" center size=6.8
poly 196 23 236 23 236 39 196 39 thin fill=pink
text 216 28.6 "frame" center size=6.6
poly 256 23 296 23 296 39 256 39 thin fill=pink
text 276 28.6 "frame" center size=6.6
arrow 216 39 228 48 red
arrow 264 48 276 39 navy
line 90 23 90 7 navy
line 90 7 216 7 navy
arrow 216 7 216 23 thin
line 276 23 276 7 navy
line 276 7 404 7 navy
arrow 404 7 404 23 thin
text 90 128.4 "Source host: encapsulation" center bold size=7
text 246 128.4 "Router: both" center bold size=7
text 396 128.4 "Destination host" center bold size=7
:::

**At the source host** there is only encapsulation:

1. **Application layer:** the data are the **message**. It normally has no header.
2. **Transport layer:** takes the message as its **payload** and adds a header with the identifiers of the source and destination programs and information for flow, error or congestion control. Result: **segment** (TCP) or **user datagram** (UDP).
3. **Network layer:** adds a header with the addresses of the source and destination hosts, and more. Result: **datagram**.
4. **Data-link layer:** adds a header with the link-layer addresses of the host or the next hop. Result: **frame**, which is given to the physical layer.

**At the router** there are both, because it is connected to two or more links: the datagram is **decapsulated** from the frame, its destination address is looked up in the forwarding table, and it is **encapsulated** in a new frame for the next link. The datagram is not changed (except when it must be fragmented).

**At the destination host** there is only decapsulation: each layer removes its header, checks for errors and gives the payload to the next-higher layer.

## 1.5.3 Addressing, multiplexing and demultiplexing

Logical communication needs a source and a destination address. There are four levels:

| Layer | Packet name | Address | Example |
|---|---|---|---|
| Application | Message | **Name** | vtustar.com, somebody@college.example |
| Transport | Segment, user datagram | **Port number** (local) | 80, 25 |
| Network | Datagram | **Logical address** (global, IP address) | 192.168.10.5 |
| Data link | Frame | **Link-layer address** (MAC address, local) | 4A:30:10:21:10:1A |
| Physical | Bits | No address | |

- **Multiplexing:** a protocol of one layer can encapsulate packets from **several** next-higher protocols, one at a time. Example: IP takes packets from TCP, UDP, ICMP and OSPF.
- **Demultiplexing:** a protocol decapsulates a packet and delivers it to the **right** next-higher protocol.
- For this, the header needs a **field** that identifies the protocol of the encapsulated packet.

:::fig Multiplexing and demultiplexing
type: draw
size: 460 114.6
poly 9 92.6 41 92.6 41 108.6 9 108.6 thin fill=blue
text 25 98.2 "FTP" center size=6.6
arrow 25 92.6 38 75.6 navy
poly 45 92.6 77 92.6 77 108.6 45 108.6 thin fill=blue
text 61 98.2 "HTTP" center size=6.6
arrow 61 92.6 48 75.6 navy
poly 153 92.6 185 92.6 185 108.6 153 108.6 thin fill=blue
text 169 98.2 "DNS" center size=6.6
arrow 169 92.6 182 75.6 navy
poly 189 92.6 221 92.6 221 108.6 189 108.6 thin fill=blue
text 205 98.2 "SNMP" center size=6.6
arrow 205 92.6 192 75.6 navy
poly 21 58.1 65 58.1 65 75.1 21 75.1 thin fill=green
text 43 64.1 "TCP" center bold size=7
arrow 43 57.6 109 41.6 navy
poly 165 58.1 209 58.1 209 75.1 165 75.1 thin fill=green
text 187 64.1 "UDP" center bold size=7
arrow 187 57.6 121 41.6 navy
poly 93 24.1 137 24.1 137 41.1 93 41.1 thin fill=cream
text 115 30.1 "IP" center bold size=7
text 115 7 "(a) multiplexing at the source" center bold size=7
poly 239 92.6 271 92.6 271 108.6 239 108.6 thin fill=blue
text 255 98.2 "FTP" center size=6.6
arrow 268 75.6 255 92.6 red
poly 275 92.6 307 92.6 307 108.6 275 108.6 thin fill=blue
text 291 98.2 "HTTP" center size=6.6
arrow 278 75.6 291 92.6 red
poly 383 92.6 415 92.6 415 108.6 383 108.6 thin fill=blue
text 399 98.2 "DNS" center size=6.6
arrow 412 75.6 399 92.6 red
poly 419 92.6 451 92.6 451 108.6 419 108.6 thin fill=blue
text 435 98.2 "SNMP" center size=6.6
arrow 422 75.6 435 92.6 red
poly 251 58.1 295 58.1 295 75.1 251 75.1 thin fill=green
text 273 64.1 "TCP" center bold size=7
arrow 339 41.6 273 57.6 red
poly 395 58.1 439 58.1 439 75.1 395 75.1 thin fill=green
text 417 64.1 "UDP" center bold size=7
arrow 351 41.6 417 57.6 red
poly 323 24.1 367 24.1 367 41.1 323 41.1 thin fill=cream
text 345 30.1 "IP" center bold size=7
text 345 7 "(b) demultiplexing at the destination" center bold size=7
:::

:::note Example 3 (header overhead)
An application sends a message of 1000 bytes. Each of the 5 layers adds a header of 20 bytes, except the physical layer. What fraction of the line capacity is used for headers?
Headers: 4 × 20 = 80 bytes. Total: 1080 bytes. Overhead = 80/1080 = **7.4%**. For a message of 100 bytes it is 80/180 = 44%: short messages are inefficient.
:::

# 1.6 The OSI Model

The **International Organization for Standardization (ISO)**, established in 1947, introduced the **Open Systems Interconnection (OSI)** model in the late 1970s. An **open system** is a set of protocols that allows any two different systems to communicate, regardless of their architecture. The OSI model is **not a protocol**; it is a model for understanding and designing a flexible and robust network architecture. It has **seven layers**.

:::fig The layers of the OSI model and of TCP/IP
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

| Layer | Duty |
|---|---|
| **7 Application** | Gives the user access to the network: mail, file transfer, remote login, web |
| **6 Presentation** | Syntax and semantics of the information: **translation**, **encryption**, **compression** |
| **5 Session** | Network dialogue controller: **dialogue control** (half or full duplex) and **synchronization** (checkpoints in a stream) |
| **4 Transport** | Process-to-process delivery of the entire message: port addressing, segmentation and reassembly, connection, flow and error control |
| **3 Network** | Delivery of a packet from the source host to the destination host: logical addressing, routing |
| **2 Data link** | Moving frames from one hop to the next: framing, physical addressing, flow, error and access control |
| **1 Physical** | Moving bits: representation of bits, data rate, synchronization, line configuration, topology, transmission mode |

## 1.6.1 OSI versus TCP/IP

Two layers, **session** and **presentation**, are missing in TCP/IP. The application layer of TCP/IP is considered to be the combination of the three upper OSI layers. Two reasons: (1) TCP/IP has more than one transport-layer protocol, and some functions of the session layer are available there; (2) many applications can be developed at the application layer, and a function that is needed can be included in the program.

| Point | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 5 (originally 4) |
| Kind | Theoretical model | Protocol suite in practical use |
| Developed | Model first, then the protocols | Protocols first, then the model |
| Session and presentation layer | Present | Included in the application layer |
| Structure | Each layer has fixed functions | Modules can be mixed according to the needs |
| Transport layer | Connection-oriented | TCP and UDP (and SCTP) |

**Lack of success of OSI.** It appeared **after** TCP/IP, but did not replace it:

1. TCP/IP was fully in place, and much time and money had been spent on it. Changing would cost a lot.
2. Some layers of OSI were never fully defined, for example the session and presentation layers.
3. Its first implementations did not show a performance that was high enough to make people switch.

# 1.7 Introduction to the Physical Layer: Transmission Media

A **transmission medium** is anything that can carry information from a source to a destination. It lies below the physical layer and is directly controlled by it (so it is sometimes called "layer zero").

:::fig Classes of transmission media
type: draw
size: 460 113
poly 165 87 295 87 295 107 165 107 thin fill=lav
text 230 94.2 "Transmission media" center bold size=7.8
line 230 87 120 67 navy
poly 65 47 175 47 175 67 65 67 thin fill=blue
text 120 54.3 "Guided (wired)" center bold size=7.4
line 120 47 44 27 navy
poly 11 7 77 7 77 27 11 27 thin fill=cream
text 44 14.5 "Twisted pair" center size=7
line 120 47 120 27 navy
poly 87 7 153 7 153 27 87 27 thin fill=cream
text 120 14.5 "Coaxial" center size=7
line 120 47 196 27 navy
poly 163 7 229 7 229 27 163 27 thin fill=cream
text 196 14.5 "Fibre-optic" center size=7
line 230 87 345 67 navy
poly 290 47 400 47 400 67 290 67 thin fill=green
text 345 54.3 "Unguided (wireless)" center bold size=7.4
line 345 47 276 27 navy
poly 243 7 309 7 309 27 243 27 thin fill=cream
text 276 14.5 "Radio wave" center size=7
line 345 47 345 27 navy
poly 312 7 378 7 378 27 312 27 thin fill=cream
text 345 14.5 "Microwave" center size=7
line 345 47 414 27 navy
poly 381 7 447 7 447 27 381 27 thin fill=cream
text 414 14.5 "Infrared" center size=7
:::

# 1.8 Guided Media

**Guided media** provide a conduit from one device to another. Twisted-pair and coaxial cable use metallic (copper) conductors that carry signals as **electric current**. Optical fibre carries signals as **light**.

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

## 1.8.1 Twisted-pair cable

It has **two copper conductors**, each with its own plastic insulation, twisted together. One wire carries the signal and the other is a ground reference. The receiver uses the **difference** between the two.

**Why are they twisted?** Interference (noise) and crosstalk would affect two parallel wires differently, because one is nearer to the source of the noise. With twisting, in one twist one wire is nearer, and in the next twist the other. So both wires are affected **equally**, and the unwanted signals cancel in the difference. More twists per metre mean better quality.

| Point | UTP (unshielded) | STP (shielded) |
|---|---|---|
| Construction | No metal cover | Metal foil or braided mesh around each pair |
| Noise and crosstalk | More | Less, better quality |
| Cost | Cheap | Bulkier and more expensive |
| Use | Most LANs and telephones | Mainly IBM networks |

| Category | Data rate (Mbps) | Use |
|---|---|---|
| **1** | less than 0.1 | Telephone |
| **3** | 10 | LANs (10Base-T) |
| **5** | 100 | LANs |
| **5E** | 125 | LANs with less crosstalk |
| **6** | 200 | LANs |
| **7** | 600 | Each pair is shielded (SSTP) |

These are the values of the textbook. With all four pairs, the categories 5E and 6 are used for Ethernet at 1000 Mbps.

- **Connector:** **RJ45** (registered jack), a keyed connector that can be inserted in only one way.
- **Performance:** it can pass a wide range of frequencies, but the **attenuation** (in dB/km) increases sharply above 100 kHz.
- **Applications:** telephone lines (local loop), DSL lines, LANs such as 10Base-T and 100Base-T.

## 1.8.2 Coaxial cable

A central **core conductor** of solid or stranded copper is enclosed in an insulating sheath. Around it is an **outer conductor** of metal foil or braid, which is a shield against noise and the second conductor that completes the circuit. It carries signals of **higher frequency** ranges than twisted pair.

| Category | Impedance | Use |
|---|---|---|
| **RG-59** | 75 Ω | Cable TV |
| **RG-58** | 50 Ω | Thin Ethernet (10Base2) |
| **RG-11** | 50 Ω | Thick Ethernet (10Base5) |

- **Connectors (BNC):** the **BNC connector** connects the end of a cable to a device, the **BNC T** makes a branch, and the **BNC terminator** at the end prevents the reflection of the signal.
- **Performance:** the bandwidth is much higher than with twisted pair, but the signal weakens rapidly, so **repeaters** are needed frequently.
- **Applications:** analog and digital telephone networks (up to 600 Mbps), cable TV, traditional Ethernet. It was largely replaced by fibre.

## 1.8.3 Fibre-optic cable

It is made of glass or plastic and transmits signals in the form of **light**. Light travels in a straight line in a uniform substance. At the border to a less dense substance:

- angle of incidence **less than** the critical angle: the ray **refracts** and leaves the dense substance;
- **equal to** the critical angle: it bends along the border;
- **greater than** the critical angle: it is **reflected** back into the dense substance.

A glass or plastic **core** is surrounded by a **cladding** of less dense glass or plastic, so that the beam is reflected off the cladding and stays in the core.

:::fig Propagation modes of light in a fibre
type: draw
size: 460 146.6
poly 110 102.6 360 102.6 360 140.6 110 140.6 thin fill=grey
poly 110 109.6 360 109.6 360 133.6 110 133.6 thin fill=white
poly 73 114.6 103 114.6 103 128.6 73 128.6 thin fill=cream
text 88 119.4 "source" center size=6.2
poly 366 114.6 404 114.6 404 128.6 366 128.6 thin fill=green
text 385 119.4 "receiver" center size=6.2
text 8 123 "multimode" left bold size=7
text 8 114 "step-index" left bold size=7
pline 110.0 121.6 135.0 133.6 185.0 109.6 235.0 133.6 285.0 109.6 335.0 133.6 360.0 121.6 red
pline 110.0 121.6 123.9 133.6 151.7 109.6 179.4 133.6 207.2 109.6 235.0 133.6 262.8 109.6 290.6 133.6 318.3 109.6 346.1 133.6 360.0 121.6 navy
pline 110.0 121.6 360.0 121.6 thin
poly 110 56.6 360 56.6 360 94.6 110 94.6 thin fill=grey
poly 110 63.6 360 63.6 360 87.6 110 87.6 thin fill=white
poly 73 68.6 103 68.6 103 82.6 73 82.6 thin fill=cream
text 88 73.4 "source" center size=6.2
poly 366 68.6 404 68.6 404 82.6 366 82.6 thin fill=green
text 385 73.4 "receiver" center size=6.2
text 8 77 "multimode" left bold size=7
text 8 68 "graded-index" left bold size=7
pline 110.0 75.6 112.1 76.7 114.2 77.8 116.2 78.8 118.3 79.9 120.4 80.8 122.5 81.8 124.6 82.6 126.7 83.4 128.8 84.1 130.8 84.7 132.9 85.2 135.0 85.6 137.1 85.9 139.2 86 141.2 86.1 143.3 86 145.4 85.9 147.5 85.6 149.6 85.2 151.7 84.7 153.8 84.1 155.8 83.4 157.9 82.6 160.0 81.8 162.1 80.8 164.2 79.9 166.2 78.8 168.3 77.8 170.4 76.7 172.5 75.6 174.6 74.5 176.7 73.4 178.8 72.4 180.8 71.3 182.9 70.4 185.0 69.4 187.1 68.6 189.2 67.8 191.2 67.1 193.3 66.5 195.4 66 197.5 65.6 199.6 65.3 201.7 65.2 203.8 65.1 205.8 65.2 207.9 65.3 210.0 65.6 212.1 66 214.2 66.5 216.2 67.1 218.3 67.8 220.4 68.6 222.5 69.4 224.6 70.4 226.7 71.3 228.8 72.4 230.8 73.4 232.9 74.5 235.0 75.6 237.1 76.7 239.2 77.8 241.2 78.8 243.3 79.9 245.4 80.8 247.5 81.8 249.6 82.6 251.7 83.4 253.8 84.1 255.8 84.7 257.9 85.2 260.0 85.6 262.1 85.9 264.2 86 266.2 86.1 268.3 86 270.4 85.9 272.5 85.6 274.6 85.2 276.7 84.7 278.8 84.1 280.8 83.4 282.9 82.6 285.0 81.8 287.1 80.8 289.2 79.9 291.2 78.8 293.3 77.8 295.4 76.7 297.5 75.6 299.6 74.5 301.7 73.4 303.8 72.4 305.8 71.3 307.9 70.4 310.0 69.4 312.1 68.6 314.2 67.8 316.2 67.1 318.3 66.5 320.4 66 322.5 65.6 324.6 65.3 326.7 65.2 328.8 65.1 330.8 65.2 332.9 65.3 335.0 65.6 337.1 66 339.2 66.5 341.2 67.1 343.3 67.8 345.4 68.6 347.5 69.4 349.6 70.4 351.7 71.3 353.8 72.4 355.8 73.4 357.9 74.5 360.0 75.6 red
pline 110.0 75.6 112.1 76.2 114.2 76.8 116.2 77.5 118.3 78 120.4 78.6 122.5 79.1 124.6 79.6 126.7 80.1 128.8 80.5 130.8 80.8 132.9 81.1 135.0 81.3 137.1 81.5 139.2 81.6 141.2 81.6 143.3 81.6 145.4 81.5 147.5 81.3 149.6 81.1 151.7 80.8 153.8 80.5 155.8 80.1 157.9 79.6 160.0 79.1 162.1 78.6 164.2 78 166.2 77.5 168.3 76.8 170.4 76.2 172.5 75.6 174.6 75 176.7 74.4 178.8 73.7 180.8 73.2 182.9 72.6 185.0 72.1 187.1 71.6 189.2 71.1 191.2 70.7 193.3 70.4 195.4 70.1 197.5 69.9 199.6 69.7 201.7 69.6 203.8 69.6 205.8 69.6 207.9 69.7 210.0 69.9 212.1 70.1 214.2 70.4 216.2 70.7 218.3 71.1 220.4 71.6 222.5 72.1 224.6 72.6 226.7 73.2 228.8 73.7 230.8 74.4 232.9 75 235.0 75.6 237.1 76.2 239.2 76.8 241.2 77.5 243.3 78 245.4 78.6 247.5 79.1 249.6 79.6 251.7 80.1 253.8 80.5 255.8 80.8 257.9 81.1 260.0 81.3 262.1 81.5 264.2 81.6 266.2 81.6 268.3 81.6 270.4 81.5 272.5 81.3 274.6 81.1 276.7 80.8 278.8 80.5 280.8 80.1 282.9 79.6 285.0 79.1 287.1 78.6 289.2 78 291.2 77.5 293.3 76.8 295.4 76.2 297.5 75.6 299.6 75 301.7 74.4 303.8 73.7 305.8 73.2 307.9 72.6 310.0 72.1 312.1 71.6 314.2 71.1 316.2 70.7 318.3 70.4 320.4 70.1 322.5 69.9 324.6 69.7 326.7 69.6 328.8 69.6 330.8 69.6 332.9 69.7 335.0 69.9 337.1 70.1 339.2 70.4 341.2 70.7 343.3 71.1 345.4 71.6 347.5 72.1 349.6 72.6 351.7 73.2 353.8 73.7 355.8 74.4 357.9 75 360.0 75.6 navy
pline 110.0 75.6 360.0 75.6 thin
poly 110 21.6 360 21.6 360 41.6 110 41.6 thin fill=grey
poly 110 28.6 360 28.6 360 34.6 110 34.6 thin fill=white
poly 73 24.6 103 24.6 103 38.6 73 38.6 thin fill=cream
text 88 29.4 "source" center size=6.2
poly 366 24.6 404 24.6 404 38.6 366 38.6 thin fill=green
text 385 29.4 "receiver" center size=6.2
text 8 33 "single" left bold size=7
text 8 24 "mode" left bold size=7
pline 110.0 31.6 360.0 31.6 red
text 235 7 "grey: cladding, white: core" center italic size=6.6
:::

| Mode | Core | Path of the light |
|---|---|---|
| **Multimode step-index** | Constant density | Rays move in straight lines and are reflected sharply at the cladding; different delays **distort** the signal |
| **Multimode graded-index** | Density is highest at the centre and decreases to the edge | Rays bend smoothly; less distortion |
| **Single-mode** | Very small diameter and low density; highly focused source | Beams travel almost horizontally; the delays are negligible |

- **Connectors:** **SC** (subscriber channel; cable TV; push/pull), **ST** (straight tip; networking; bayonet) and **MT-RJ** (same size as RJ45).
- **Performance:** the attenuation is flatter than in copper, so **10 times fewer repeaters** are needed.
- **Applications:** backbone networks (1600 Gbps with WDM), the backbone of cable TV, LANs such as 100Base-FX and 1000Base-X.

| Advantages of fibre | Disadvantages of fibre |
|---|---|
| Higher bandwidth | Installation and maintenance need expertise |
| Less attenuation: 50 km without a repeater (copper: 5 km) | Light travels in one direction: two fibres for both directions |
| No electromagnetic interference | Cable and interfaces are more expensive |
| Resistant to corrosive materials | |
| Light weight | |
| Greater immunity to tapping | |

:::note Example 4 (bandwidth of a van)
A van carries 500 disks of 4 TB each from Mysuru to Bengaluru in 4 hours. Find the data rate.
Data: 500 × 4 × 10^{12} × 8 = 1.6 × 10^{16} bits. Time: 4 × 3600 = 14 400 s. Rate = 1.11 × 10^{12} bps = **1.1 Tbps**. The rate is enormous, but the delay is 4 hours.
:::

# 1.9 Unguided Media: Wireless

**Unguided media** transport electromagnetic waves without a physical conductor. The signals are broadcast through free space and are available to anyone who has a device to receive them.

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

**Three ways of propagation:**

:::fig Ways of propagation
type: draw
size: 460 123
pline 17.0 29.6 19.9 30.7 22.8 31.8 25.7 32.9 28.6 33.9 31.5 35 34.4 36 37.3 36.9 40.2 37.8 43.1 38.7 46.0 39.5 48.9 40.2 51.8 40.9 54.7 41.5 57.6 42.1 60.5 42.5 63.4 42.9 66.3 43.2 69.2 43.4 72.1 43.6 75.0 43.6 77.9 43.6 80.8 43.4 83.7 43.2 86.6 42.9 89.5 42.5 92.4 42.1 95.3 41.5 98.2 40.9 101.1 40.2 104.0 39.5 106.9 38.7 109.8 37.8 112.7 36.9 115.6 36 118.5 35 121.4 33.9 124.3 32.9 127.2 31.8 130.1 30.7 133.0 29.6 thick
line 39 40.6 39 56.6 navy
line 39 56.6 35 61.6 navy
line 39 56.6 43 61.6 navy
line 111 40.6 111 56.6 navy
line 111 56.6 107 61.6 navy
line 111 56.6 115 61.6 navy
text 75 17 "ground propagation" center bold size=7
text 75 7 "below 2 MHz" center size=6.6
pline 17.0 93.6 19.9 94.7 22.8 95.8 25.7 96.9 28.6 97.9 31.5 99 34.4 100 37.3 100.9 40.2 101.8 43.1 102.7 46.0 103.5 48.9 104.2 51.8 104.9 54.7 105.5 57.6 106.1 60.5 106.5 63.4 106.9 66.3 107.2 69.2 107.4 72.1 107.6 75.0 107.6 77.9 107.6 80.8 107.4 83.7 107.2 86.6 106.9 89.5 106.5 92.4 106.1 95.3 105.5 98.2 104.9 101.1 104.2 104.0 103.5 106.9 102.7 109.8 101.8 112.7 100.9 115.6 100 118.5 99 121.4 97.9 124.3 96.9 127.2 95.8 130.1 94.7 133.0 93.6 dash
pline 172.0 29.6 174.9 30.7 177.8 31.8 180.7 32.9 183.6 33.9 186.5 35 189.4 36 192.3 36.9 195.2 37.8 198.1 38.7 201.0 39.5 203.9 40.2 206.8 40.9 209.7 41.5 212.6 42.1 215.5 42.5 218.4 42.9 221.3 43.2 224.2 43.4 227.1 43.6 230.0 43.6 232.9 43.6 235.8 43.4 238.7 43.2 241.6 42.9 244.5 42.5 247.4 42.1 250.3 41.5 253.2 40.9 256.1 40.2 259.0 39.5 261.9 38.7 264.8 37.8 267.7 36.9 270.6 36 273.5 35 276.4 33.9 279.3 32.9 282.2 31.8 285.1 30.7 288.0 29.6 thick
line 194 40.6 194 56.6 navy
line 194 56.6 190 61.6 navy
line 194 56.6 198 61.6 navy
line 266 40.6 266 56.6 navy
line 266 56.6 262 61.6 navy
line 266 56.6 270 61.6 navy
text 230 17 "sky propagation" center bold size=7
text 230 7 "2 to 30 MHz" center size=6.6
pline 172.0 93.6 174.9 94.7 177.8 95.8 180.7 96.9 183.6 97.9 186.5 99 189.4 100 192.3 100.9 195.2 101.8 198.1 102.7 201.0 103.5 203.9 104.2 206.8 104.9 209.7 105.5 212.6 106.1 215.5 106.5 218.4 106.9 221.3 107.2 224.2 107.4 227.1 107.6 230.0 107.6 232.9 107.6 235.8 107.4 238.7 107.2 241.6 106.9 244.5 106.5 247.4 106.1 250.3 105.5 253.2 104.9 256.1 104.2 259.0 103.5 261.9 102.7 264.8 101.8 267.7 100.9 270.6 100 273.5 99 276.4 97.9 279.3 96.9 282.2 95.8 285.1 94.7 288.0 93.6 dash
pline 327.0 29.6 329.9 30.7 332.8 31.8 335.7 32.9 338.6 33.9 341.5 35 344.4 36 347.3 36.9 350.2 37.8 353.1 38.7 356.0 39.5 358.9 40.2 361.8 40.9 364.7 41.5 367.6 42.1 370.5 42.5 373.4 42.9 376.3 43.2 379.2 43.4 382.1 43.6 385.0 43.6 387.9 43.6 390.8 43.4 393.7 43.2 396.6 42.9 399.5 42.5 402.4 42.1 405.3 41.5 408.2 40.9 411.1 40.2 414.0 39.5 416.9 38.7 419.8 37.8 422.7 36.9 425.6 36 428.5 35 431.4 33.9 434.3 32.9 437.2 31.8 440.1 30.7 443.0 29.6 thick
line 349 40.6 349 56.6 navy
line 349 56.6 345 61.6 navy
line 349 56.6 353 61.6 navy
line 421 40.6 421 56.6 navy
line 421 56.6 417 61.6 navy
line 421 56.6 425 61.6 navy
text 385 17 "line-of-sight propagation" center bold size=7
text 385 7 "above 30 MHz" center size=6.6
pline 327.0 93.6 329.9 94.7 332.8 95.8 335.7 96.9 338.6 97.9 341.5 99 344.4 100 347.3 100.9 350.2 101.8 353.1 102.7 356.0 103.5 358.9 104.2 361.8 104.9 364.7 105.5 367.6 106.1 370.5 106.5 373.4 106.9 376.3 107.2 379.2 107.4 382.1 107.6 385.0 107.6 387.9 107.6 390.8 107.4 393.7 107.2 396.6 106.9 399.5 106.5 402.4 106.1 405.3 105.5 408.2 104.9 411.1 104.2 414.0 103.5 416.9 102.7 419.8 101.8 422.7 100.9 425.6 100 428.5 99 431.4 97.9 434.3 96.9 437.2 95.8 440.1 94.7 443.0 93.6 dash
text 75 111 "ionosphere" center italic size=6.6
text 230 111 "ionosphere" center italic size=6.6
text 385 111 "ionosphere" center italic size=6.6
pline 39.0 61.6 40.8 62.2 42.6 62.9 44.4 63.5 46.2 64.1 48.0 64.7 49.8 65.2 51.6 65.8 53.4 66.3 55.2 66.8 57.0 67.3 58.8 67.7 60.6 68.1 62.4 68.4 64.2 68.7 66.0 69 67.8 69.2 69.6 69.4 71.4 69.5 73.2 69.6 75.0 69.6 76.8 69.6 78.6 69.5 80.4 69.4 82.2 69.2 84.0 69 85.8 68.7 87.6 68.4 89.4 68.1 91.2 67.7 93.0 67.3 94.8 66.8 96.6 66.3 98.4 65.8 100.2 65.2 102.0 64.7 103.8 64.1 105.6 63.5 107.4 62.9 109.2 62.2 111.0 61.6 red
arrow 109 63.1 111 61.6 red
line 194 62.6 230 104.6 red
arrow 230 104.6 266 62.6 red
arrow 350 61.6 420 61.6 red
:::

| Propagation | Frequency | How it travels |
|---|---|---|
| **Ground** | below 2 MHz | Through the lowest part of the atmosphere, hugging the earth. The distance depends on the power |
| **Sky** | 2 to 30 MHz | Radiated upward into the **ionosphere** and reflected back to the earth. Large distances with low power |
| **Line-of-sight** | above 30 MHz | In straight lines from antenna to antenna. The antennas must face each other and be tall enough |

| Band | Range | Propagation | Application |
|---|---|---|---|
| VLF | 3 to 30 kHz | Ground | Long-range radio navigation |
| LF | 30 to 300 kHz | Ground | Radio beacons |
| MF | 300 kHz to 3 MHz | Sky | AM radio |
| HF | 3 to 30 MHz | Sky | Citizens band, ships and aircraft |
| VHF | 30 to 300 MHz | Sky and line-of-sight | VHF TV, FM radio |
| UHF | 300 MHz to 3 GHz | Line-of-sight | UHF TV, mobile phones, paging, satellite |
| SHF | 3 to 30 GHz | Line-of-sight | Satellite, Wi-Fi |
| EHF | 30 to 300 GHz | Line-of-sight | Radar, satellite |

## 1.9.1 Radio waves, microwaves and infrared

| Point | Radio waves | Microwaves | Infrared |
|---|---|---|---|
| **Frequency** | 3 kHz to 1 GHz | 1 to 300 GHz | 300 GHz to 400 THz |
| **Direction** | **Omnidirectional**: in all directions | **Unidirectional**: narrowly focused | Line-of-sight, short range |
| **Antenna** | Omnidirectional antenna | **Parabolic dish**, **horn** antenna | LED and photodiode |
| **Walls** | Low and medium frequencies pass through walls | Very high frequencies cannot pass | Cannot pass through walls |
| **Advantage** | Sender and receiver need not be aligned; good for **multicasting** | High data rate; two aligned antennas do not disturb others | No interference with the next room; large bandwidth; no permission needed |
| **Disadvantage** | Interference from other antennas; narrow band, low data rate | Towers with direct sight are needed; repeaters; permission needed | Not outdoors: the sun also radiates infrared |
| **Applications** | AM and FM radio, television, maritime radio, cordless phones, paging | Mobile phones, satellite networks, wireless LANs (unicasting) | Remote control, keyboard, mouse, printer |

:::note Example 5 (wavelength)
Find the wavelength of (a) an FM station at 100 MHz and (b) Wi-Fi at 2.4 GHz. (c) Which frequency has a wavelength of 1.5 micrometres?
(a) 3 × 10^{8}/10^{8} = **3 m**. (b) 3 × 10^{8}/(2.4 × 10^{9}) = **12.5 cm**. (c) 3 × 10^{8}/(1.5 × 10^{-6}) = **2 × 10^{14} Hz** (infrared, used in fibres).
:::

# 1.10 Packet Switching

If a message passes through a packet-switched network, it is divided into **packets** of fixed or variable size. There is **no resource reservation**: no bandwidth and no processing time is reserved for a packet. Resources are allocated **on demand**, first come, first served. So a packet may have to wait.

There are two types: **datagram networks** and **virtual-circuit networks**.

:::fig Packets in a datagram network and in a virtual-circuit network
type: draw
size: 460 142
line 69.8 79.1 106.2 100.1 cons
line 69.8 70.1 106.2 49.1 cons
line 121.8 100.1 158.2 79.1 cons
line 121.8 49.1 158.2 70.1 cons
line 38 74.6 53 74.6 navy
line 175 74.6 190 74.6 navy
poly 7 66.6 37 66.6 37 82.6 7 82.6 thin fill=blue
text 22 72.2 "H1" center bold size=6.8
poly 190 66.6 220 66.6 220 82.6 190 82.6 thin fill=green
text 205 72.2 "H2" center bold size=6.8
circle 62 74.6 9 thin fill=cream
text 62 72 "A" center bold size=7
circle 114 104.6 9 thin fill=cream
text 114 102 "B" center bold size=7
circle 114 44.6 9 thin fill=cream
text 114 42 "C" center bold size=7
circle 166 74.6 9 thin fill=cream
text 166 72 "D" center bold size=7
text 114 130 "(a) datagram network" center bold size=7.2
line 305.8 79.1 342.2 100.1 cons
line 305.8 70.1 342.2 49.1 cons
line 357.8 100.1 394.2 79.1 cons
line 357.8 49.1 394.2 70.1 cons
line 274 74.6 289 74.6 navy
line 411 74.6 426 74.6 navy
poly 243 66.6 273 66.6 273 82.6 243 82.6 thin fill=blue
text 258 72.2 "H1" center bold size=6.8
poly 426 66.6 456 66.6 456 82.6 426 82.6 thin fill=green
text 441 72.2 "H2" center bold size=6.8
circle 298 74.6 9 thin fill=cream
text 298 72 "A" center bold size=7
circle 350 104.6 9 thin fill=cream
text 350 102 "B" center bold size=7
circle 350 44.6 9 thin fill=cream
text 350 42 "C" center bold size=7
circle 402 74.6 9 thin fill=cream
text 402 72 "D" center bold size=7
text 350 130 "(b) virtual-circuit network" center bold size=7.2
arrow 65 83.6 103 105.6 navy
text 76 99 "1, 3" center size=6.4
arrow 66 67.6 103 41.6 red
text 76 44 "2" center size=6.4
arrow 123 104.6 160 83.6 navy
arrow 123 42.6 160 65.6 red
arrow 301 83.6 339 105.6 navy
text 312 99 "1, 2, 3" center size=6.4
arrow 359 104.6 396 83.6 navy
text 114 16 "each packet has the full address" center italic size=6.6
text 114 7 "and is routed on its own" center italic size=6.6
text 350 16 "all packets follow the route" center italic size=6.6
text 350 7 "of the connection" center italic size=6.6
:::

## 1.10.1 Datagram networks

Each packet, called a **datagram**, is treated **independently** of all others, even if it belongs to the same message. Datagram switching is normally done at the **network layer**. The switches are called **routers**.

- The packets of one message may take **different paths**, arrive **out of order** with different delays, or be lost. An upper-layer protocol must put them in order and ask for lost datagrams.
- The network is **connectionless**: the switch keeps no information about the state of a connection. There is no setup and no teardown phase.
- **Routing table:** each switch has a table based on the **destination address**. It is dynamic and is updated from time to time.
- **Destination address:** every packet carries it in the header. It stays the **same** during the whole journey.
- **Efficiency:** better than circuit switching, because resources are allocated only when there are packets to send.
- **Delay:** there is no setup, but each packet may wait at a switch. The waiting time is not the same for all packets.

| Destination | Output port |
|---|---|
| 1105 | 1 |
| 2340 | 2 |
| 6072 | 3 |
| 8815 | 4 |

A packet with the destination 6072 leaves this switch through the port 3.

**Delay of a datagram** that crosses two switches, with the transmission time T, the propagation delay τ for each link, and the waiting times w_{1} and w_{2}:

:::panel
**Total delay = 3T + 3τ + w_{1} + w_{2}**
:::

## 1.10.2 Virtual-circuit networks

A **virtual-circuit network** is a cross between a circuit-switched and a datagram network:

1. As in a circuit-switched network, there are **setup** and **teardown** phases in addition to the data transfer phase.
2. Resources can be allocated in the setup phase, or on demand.
3. As in a datagram network, the data are divided into packets and each packet carries an address. But the address is **local**: it says what the next switch should be, not the end-to-end destination.
4. As in a circuit-switched network, all packets follow the **same path**.
5. It is normally implemented in the **data-link layer**, while a circuit-switched network is in the physical layer and a datagram network in the network layer.

**Addressing.** There are two types:

- **Global address:** unique in the whole network. It is used only to create the virtual circuit.
- **Virtual-circuit identifier (VCI):** a small number with a meaning only between two switches. It is used by the frame during the data transfer. A frame arrives with one VCI and leaves with **another** one. Each switch has its own set of VCIs.

:::fig The VCI changes at every switch (the small numbers are the ports)
type: draw
size: 460 105.4
poly 4 58 56 58 56 80 4 80 thin fill=blue
text 30 66.4 "A" center bold size=7.2
poly 404 58 456 58 456 80 404 80 thin fill=green
text 430 66.4 "B" center bold size=7.2
line 56 69 120 69 navy
line 150 69 310 69 navy
line 340 69 404 69 navy
circle 135 69 15 thin fill=cream
text 135 63.8 "S1" center bold size=7
circle 325 69 15 thin fill=cream
text 325 63.8 "S2" center bold size=7
text 88 72.4 "VCI 12" center size=7
text 230 72.4 "VCI 45" center size=7
text 372 72.4 "VCI 30" center size=7
text 112 54.4 "1" center size=6.6
text 158 54.4 "3" center size=6.6
text 302 54.4 "2" center size=6.6
text 348 54.4 "4" center size=6.6
poly 75 19 105 19 105 31 75 31 thin fill=grey
text 90 22.8 "port" center size=6.2
poly 75 7 105 7 105 19 75 19 thin fill=white
text 90 10.6 "1" center size=6.8
poly 105 19 135 19 135 31 105 31 thin fill=grey
text 120 22.8 "VCI" center size=6.2
poly 105 7 135 7 135 19 105 19 thin fill=white
text 120 10.6 "12" center size=6.8
poly 135 19 165 19 165 31 135 31 thin fill=grey
text 150 22.8 "port" center size=6.2
poly 135 7 165 7 165 19 135 19 thin fill=white
text 150 10.6 "3" center size=6.8
poly 165 19 195 19 195 31 165 31 thin fill=grey
text 180 22.8 "VCI" center size=6.2
poly 165 7 195 7 195 19 165 19 thin fill=white
text 180 10.6 "45" center size=6.8
text 105 33.9 "incoming" center bold size=6.6
text 165 33.9 "outgoing" center bold size=6.6
poly 265 19 295 19 295 31 265 31 thin fill=grey
text 280 22.8 "port" center size=6.2
poly 265 7 295 7 295 19 265 19 thin fill=white
text 280 10.6 "2" center size=6.8
poly 295 19 325 19 325 31 295 31 thin fill=grey
text 310 22.8 "VCI" center size=6.2
poly 295 7 325 7 325 19 295 19 thin fill=white
text 310 10.6 "45" center size=6.8
poly 325 19 355 19 355 31 325 31 thin fill=grey
text 340 22.8 "port" center size=6.2
poly 325 7 355 7 355 19 325 19 thin fill=white
text 340 10.6 "4" center size=6.8
poly 355 19 385 19 385 31 355 31 thin fill=grey
text 370 22.8 "VCI" center size=6.2
poly 355 7 385 7 385 19 355 19 thin fill=white
text 370 10.6 "30" center size=6.8
text 295 33.9 "incoming" center bold size=6.6
text 355 33.9 "outgoing" center bold size=6.6
arrow 175 91 285 91 navy
text 230 93.4 "direction of the data" center size=6.8
:::

**Three phases:**

1. **Setup phase:** a switch makes an entry in its table for the virtual circuit. Two steps:
   **Setup request:** the source sends a setup frame that travels to the destination. Each switch fills in the incoming port, the incoming VCI and the outgoing port; the outgoing VCI is not yet known.
   **Acknowledgement:** the destination sends an acknowledgement frame back. It carries the VCI that each switch must write into the last column, the outgoing VCI.
2. **Data-transfer phase:** every switch has the complete entry. It finds the incoming port and VCI in the table, **changes the VCI** of the frame and sends it out through the outgoing port.
3. **Teardown phase:** the source sends a **teardown request** and the destination answers with a **teardown confirmation**. All switches delete the entry.

**Efficiency:** the resources can be reserved in the setup phase (then the delay of every packet is the same) or allocated on demand. The source can check the availability of the resources before it sends.

**Delay:** there is a one-time delay for the setup and for the teardown. If the resources are allocated in the setup phase, there is no waiting time for the packets:

:::panel
**Total delay = 3T + 3τ + setup delay + teardown delay** (two switches, three links)
:::

:::fig Delay in a datagram network and in a virtual-circuit network (two switches)
type: draw
size: 460 157
text 60 145 "A" center bold size=7.2
line 60 141.6 60 17.6 thin
text 110 145 "S1" center bold size=7.2
line 110 141.6 110 17.6 thin
text 160 145 "S2" center bold size=7.2
line 160 141.6 160 17.6 thin
text 210 145 "B" center bold size=7.2
line 210 141.6 210 17.6 thin
poly 60 131.6 110 124.6 110 108.6 60 115.6 thin fill=blue
poly 110 98.6 160 91.6 160 75.6 110 82.6 thin fill=blue
text 106 97 "w1" right size=6.6
poly 160 69.6 210 62.6 210 46.6 160 53.6 thin fill=blue
text 156 66 "w2" right size=6.6
text 135 7 "(a) datagram" center bold size=7.2
text 270 145 "A" center bold size=7.2
line 270 141.6 270 17.6 thin
text 320 145 "S1" center bold size=7.2
line 320 141.6 320 17.6 thin
text 370 145 "S2" center bold size=7.2
line 370 141.6 370 17.6 thin
text 420 145 "B" center bold size=7.2
line 420 141.6 420 17.6 thin
arrow 270 135.6 420 123.6 red
arrow 420 121.6 270 109.6 red
text 430 117 "setup" left size=6.6
poly 270 101.6 320 96.6 320 84.6 270 89.6 thin fill=blue
poly 320 84.6 370 79.6 370 67.6 320 72.6 thin fill=blue
poly 370 67.6 420 62.6 420 50.6 370 55.6 thin fill=blue
arrow 270 49.6 420 37.6 red
arrow 420 35.6 270 23.6 red
text 345 49 "" center size=6.6
text 430 31 "teardown" left size=6.6
text 345 7 "(b) virtual circuit" center bold size=7.2
text 40 67 "time" right italic size=6.8
arrow 44 79.6 44 53.6 thin
:::

:::note Example 6 (total delay)
A packet of 1000 bytes crosses two switches. Each of the three links has 1 Mbps and a propagation delay of 2 ms. (a) In a datagram network it waits 3 ms in the first and 1 ms in the second switch. (b) In a virtual-circuit network the setup needs 14 ms and the teardown 14 ms. Find the total delay.
T = 8000/10^{6} = 8 ms. (a) 3 × 8 + 3 × 2 + 3 + 1 = **34 ms**.
(b) 3 × 8 + 3 × 2 + 14 + 14 = **58 ms**. For one packet the datagram network is faster. For a long message the setup delay counts only once.
:::

| Point | Circuit-switched | Datagram | Virtual-circuit |
|---|---|---|---|
| Path | Dedicated, physical | None; each packet on its own | Logical path, the same for all packets |
| Phases | Setup, data transfer, teardown | Only data transfer | Setup, data transfer, teardown |
| Resources | Reserved for the whole time | On demand | Reserved or on demand |
| Address | Not needed during the data transfer | Global, in each packet | VCI, local |
| Order of arrival | In order | May be out of order | In order |
| Layer | Physical | Network | Data link |
| Example | Telephone network | Internet | Frame relay, ATM |

:::note Common mistakes in this module
- Mixing throughput and delay. Throughput says how much data pass per second; delay says how long a message needs.
- Writing n(n − 1) for the cables of a full-duplex mesh. That is the number of ports; the cables are n(n − 1)/2.
- Saying that a router uses all five layers. It uses three: physical, data link and network.
- Confusing port numbers, IP addresses and link-layer addresses.
- Saying that the VCI stays the same along the whole path. It changes at every switch; the address of a datagram does not change.
- Writing that OSI is a protocol. It is a model.
:::

# 1.11 Practice (with answers)

:::panel
1. **How many cables does a full-duplex mesh of 8 devices need?** 8 × 7/2 = 28.
2. **Which topology stops completely if its backbone breaks?** The bus.
3. **Is a walkie-talkie simplex, half-duplex or full-duplex?** Half-duplex.
4. **How many layers does a link-layer switch use?** Two: physical and data link.
5. **What is the unit of data at the transport layer?** Segment (TCP) or user datagram (UDP).
6. **Which two OSI layers are missing in TCP/IP?** Session and presentation.
7. **Which connector does a UTP cable use?** RJ45.
8. **Which propagation uses the ionosphere?** Sky propagation (2 to 30 MHz).
9. **Ten datagrams of one message arrive in the order 1, 3, 2, ... Is this an error?** No. In a datagram network packets can take different paths; the upper layer puts them in order.
:::

# Quick Revision

:::panel
- Characteristics: delivery, accuracy, timeliness, jitter. Components: message, sender, receiver, medium, protocol.
- Simplex, half-duplex, full-duplex. Mesh n(n − 1)/2 links; star, bus, ring.
- LAN: private, small; WAN: leased, large. Circuit switching reserves; packet switching stores and forwards.
- Layering: modularity; two opposite tasks in each layer; identical objects under each layer.
- TCP/IP: physical, data link, network, transport, application. Units: bit, frame, datagram, segment, message.
- Addresses: name, port number, IP address, link-layer address.
- OSI: physical, data link, network, transport, session, presentation, application.
- Guided: twisted pair (RJ45), coaxial (BNC), fibre (SC, ST, MT-RJ). Unguided: radio, microwave, infrared.
- Datagram: connectionless, global address. Virtual circuit: setup, data transfer, teardown; VCI is local.
:::

# 1.12 Important Exam Questions

:::panel
1. What is data communication? Explain its four characteristics and its five components.
2. Explain simplex, half-duplex and full-duplex transmission.
3. Explain the network criteria.
4. Explain the physical topologies with diagrams, advantages and disadvantages.
5. Compare LAN and WAN. Explain circuit-switched and packet-switched networks.
6. Explain the principles of protocol layering with an example.
7. Explain the layers of the TCP/IP protocol suite with a diagram.
8. Explain encapsulation and decapsulation with a diagram.
9. Explain the addressing in TCP/IP. What are multiplexing and demultiplexing?
10. Explain the OSI model. Compare OSI and TCP/IP. Why was OSI not successful?
11. Explain twisted-pair, coaxial and fibre-optic cable with diagrams and applications.
12. Explain the propagation modes of light in optical fibre.
13. Explain radio waves, microwaves and infrared waves. What are the three ways of propagation?
14. Explain datagram networks, with the routing table and the delay.
15. Explain virtual-circuit networks: addressing, the three phases and the delay.
:::
